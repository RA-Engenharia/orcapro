/* =====================================================================
 * contgrampo.js — SOLO GRAMPEADO (NativBIM Contenção e geotecnia). Motor PURO (ES5, Node-testável).
 *   ContGrampo.calcular(e) → resultado NativCalc + { linhas, global, fases, geom, qt, ... }
 *
 * MÉTODO:
 *  - estabilidade global: círculos (Bishop simplificado) pelo mesmo motor dos muros (infcontestab.js), com a força de cada
 *    grampo que o círculo corta. Força no grampo = o menor entre: barra (As·fyk ÷ FS da barra), arrancamento atrás da
 *    superfície (qs·π·D·Le ÷ FS de arrancamento) e cabeça + arrancamento na frente (T0 + ... ÷ FS). A força, já admissível,
 *    é descontada do esforço que desliza e só o solo é dividido pelo FS global (FHWA NHI-17-068, tensões admissíveis);
 *  - trinca de tração no topo automática (js/infcontestab.js): o grampo que cruza a trinca segura a massa ali;
 *  - FASES: escava até a folga abaixo de cada linha, com as linhas de cima instaladas, e confere o FS temporário.
 *    É a fase que costuma romper solo grampeado, e o resultado final sozinho não mostra;
 *  - força em cada grampo: Tmáx = 0,75·Ka·(γ·H + q)·sh·sv (empírico, Clouterre/FHWA; aplicado em todas as linhas, a favor
 *    da segurança) e T0 = Tmáx·[0,6 + 0,2·(Smáx − 1)] na cabeça (FHWA GEC7);
 *  - FS padrão: arrancamento 2,0 e barra 1,8 (FHWA GEC7); global 1,5 permanente e 1,3 temporário (Cardoso e Fernandes,
 *    1994). A NBR 16920-2 não foi conferida: os valores ficam editáveis e o memorial diz isso.
 * ⚠ Não calcula o paramento (concreto projetado, tela, placa): só informa T0. Exige solo drenado.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function CC() { return dep("ContCortina", "./contcortina.js"); }
  function ES() { return dep("InfContEstab", "./infcontestab.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, n) { if (v == null || !isFinite(v)) return "-"; return v.toFixed(n == null ? 2 : n).replace(".", ","); }
  function rad(g) { return g * Math.PI / 180; }
  function esc(x) { return String(x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var CORES = ["#b08a5a", "#9c7450", "#c2a06e", "#8d6a48", "#a98f66", "#7f6043"];

  /* qs (kPa) a uma profundidade: informado na camada; senão pelo SPT da camada (Ortigão, 1997); senão o geral */
  function qsEm(G, z) {
    var k = 0, i; for (i = 1; i < G.cs.length; i++) if (z >= G.cs[i].topo - 1e-9) k = i;
    return G.qsCam[k];
  }

  /* arrancamento (kN) do trecho [s1, s2] de um grampo cuja cabeça está na profundidade z */
  function arranc(G, z, s1, s2) {
    var n = 12, i, soma = 0, ds = (s2 - s1) / n; if (!(ds > 0)) return 0;
    for (i = 0; i < n; i++) soma += qsEm(G, z + (s1 + (i + 0.5) * ds) * G.sn) * Math.PI * G.D * ds;
    return soma;
  }

  /* ⚠ G.T0 é a capacidade ADMISSÍVEL da cabeça: a informada pelo projetista (paramento) ou, sem ela, a própria força de serviço T0.
     Numa superfície rasa, junto da face, é ela que manda (o trecho do grampo na frente do corte é curto). */
  /* cabeça do grampo da linha na profundidade z (y para cima, 0 no topo; pé da face em x = 0) */
  function cabeca(G, z) { return [(G.H - z) * G.tg, -z]; }

  /* força disponível onde a superfície (círculo xc, yc, R e, no topo, a trinca vertical) corta o grampo; null se não corta */
  function noCirculo(G, z, xc, yc, R, trinca) {
    var h = cabeca(G, z), dx = G.cs_, dy = -G.sn, fx = h[0] - xc, fy = h[1] - yc;
    if (fx * fx + fy * fy >= R * R) return null;   /* cabeça fora da massa que desliza: não conta (a favor da segurança) */
    var b = fx * dx + fy * dy, c = fx * fx + fy * fy - R * R, s = -b + Math.sqrt(b * b - c);
    if (trinca) { var sT = (trinca.x - h[0]) / dx; if (sT <= 0) return null; if (sT < s) s = sT; }   /* ⚠ além da trinca o arco não existe: sem isto o grampo contava num ponto fora da massa e o FS subia */
    if (!(s < G.L)) return null;                    /* o grampo inteiro está dentro da massa: vai junto */
    var atras = arranc(G, z, s, G.L) / G.FSa, frente = G.T0 + arranc(G, z, 0, s) / G.FSa;
    var T = Math.min(G.Tbarra, atras, frente);
    return { s: s, T: T, x: h[0] + s * dx, y: h[1] + s * dy };
  }

  /* a função que o infcontestab chama em cada círculo (grampos em linhas 1..nLin; força por metro de parede) */
  function reforco(G, nLin) {
    return function (f, xc, yc, R) {
      var tv = [], M = 0, i, j;
      for (j = 0; j < f.fatias.length; j++) tv.push(0);
      if (f.dir !== -1) return { T: 0, tv: tv };
      for (i = 0; i < nLin; i++) {
        var c = noCirculo(G, G.z[i], xc, yc, R, f.trinca); if (!c) continue;
        var T = c.T / G.sh;
        /* momento resistente em relação ao centro de uma força T ao longo do grampo, aplicada no corte */
        M += T * ((yc - c.y) * G.cs_ - (c.x - xc) * G.sn);
        var k = 0, md = Infinity; for (j = 0; j < f.fatias.length; j++) { var d = Math.max(0, Math.abs(f.fatias[j].x - c.x) - f.fatias[j].b / 2); if (d < md) { md = d; k = j; } }
        tv[k] += T * G.sn;
      }
      return { T: M / R, tv: tv };
    };
  }

  /* ⚠ com linhas instaladas, a superfície tem de sair abaixo da PRIMEIRA delas: a lasca acima dela não cruza grampo nenhum e rasgaria o paramento já pronto (a fase 1 a confere
     com o trecho aberto). As que saem entre linhas continuam valendo, a favor da segurança. Sem isto, em solo sem coesão mandava uma lasca de 75 cm acima da 1ª linha (FS = 1,00 com qualquer grampo) e o resultado não dizia nada. */
  /* modelo do infcontestab para uma escavação de profundidade h (com nLin linhas instaladas) */
  function modeloFase(G, h, nLin) {
    var H = G.H, xpe = (H - h) * G.tg, xtopo = H * G.tg, lf = h + 6, lb = xtopo + G.L + 2 * H;
    var M = ES().modelo({ perfil: [-lf, -h, xpe, -h, xtopo, 0, lb, 0], camadas: CC().camadasEm(G.cs), agua: { modo: "nenhum" },
      sobrecarga: G.q > 0 ? [{ q: G.q, x0: xtopo, x1: lb }] : [], fundo: -(H + Math.max(H, G.L)), tamanhoMinCirculo: G.tamMin, saidaMax: nLin > 0 ? -G.z[0] : null, trinca: ES().opcaoTrinca(G.trinca).trinca, trincaAgua: ES().opcaoTrinca(G.trinca).trincaAgua });
    if (nLin > 0) M.reforco = reforco(G, nLin);
    return M;
  }
  function buscarFS(G, h, nLin, fino) {
    var M = modeloFase(G, h, nLin), xtopo = G.H * G.tg;
    var op = { fatias: fino ? 30 : 24, nRaios: fino ? 22 : 14, malha: { x0: -1.5 * h, x1: xtopo + 0.6 * h, nx: fino ? 24 : 14, ny: fino ? 20 : 12, y0: 0.001, y1: 2.2 * h } }, r = ES().buscar(M, "bishop", op);   /* y0 rente ao topo: com o centro proibido abaixo da saída, o mínimo costuma ficar nesse limite */
    /* ⚠ com grampos o círculo crítico inteiro pode ficar longe do crítico com trinca (a força do grampo muda com o ponto de corte): no resultado final as duas buscas são feitas e
       vale a menor. Só com a da trinca o FS saía 2,5% maior num caso medido */
    if (fino && M.trinca) { M.trinca = 0; var r0 = ES().buscar(M, "bishop", op); if (r0.ok && (!r.ok || r0.FS < r.FS)) r = r0; }
    return r.ok ? r : null;
  }

  function linhasZ(H, z1, sv) { var l = [], z; for (z = z1; z <= H - 0.3 + 1e-9 && l.length < 30; z += sv) l.push(Math.round(z * 1000) / 1000); return l; }

  function calcular(e) {
    e = e || {};
    var falha = function (m) { return { ok: false, motivo: m }; };
    var C = CC();
    if (!NC() || !C || !ES()) return falha("módulos de cálculo não carregados");
    var H = num(e.H, NaN), bat = num(e.bat, 0), q = num(e.q, 0), z1 = num(e.z1, NaN), sv = num(e.sv, NaN), sh = num(e.sh, NaN), L = num(e.L, NaN), incl = num(e.incl, NaN);
    var D = num(e.dfuro, NaN) / 100, phiBar = num(e.barra, NaN), sac = num(e.sacrificio, null), fyk = 500;
    var FSg = num(e.FSg, NaN), FSt = num(e.FSfase, NaN), FSa = num(e.FSa, NaN), FSb = num(e.FSb, NaN), Fcab = num(e.Fcab, null), folga = num(e.folga, 0.5), face = num(e.face, null);
    if (!(H >= 1.5 && H <= 30)) return falha("Informe a altura escavada H entre 1,5 e 30 m.");
    if (!(bat >= 0 && bat <= 30)) return falha("Informe a inclinação da face com a vertical (0 a 30°).");
    if (!(z1 > 0 && z1 < H)) return falha("Informe a profundidade da primeira linha de grampos.");
    if (!(sv >= 0.5 && sv <= 3)) return falha("Informe o espaçamento vertical entre grampos (0,5 a 3 m).");
    if (!(sh >= 0.5 && sh <= 3)) return falha("Informe o espaçamento horizontal entre grampos (0,5 a 3 m).");
    if (!(L >= 1)) return falha("Informe o comprimento dos grampos (m).");
    if (!(incl >= 0 && incl <= 30)) return falha("Informe a inclinação dos grampos (0 a 30°, para baixo).");
    if (!(D >= 0.04)) return falha("Informe o diâmetro do furo (cm).");
    if (!(phiBar >= 10)) return falha("Escolha a barra do grampo.");
    if (!(FSg >= 1) || !(FSt >= 1) || !(FSa >= 1) || !(FSb >= 1)) return falha("Informe os quatro fatores de segurança (≥ 1,0).");
    var pend = [], cs = C.lerCamadas(e.camadas, pend); if (pend.length) return falha(pend.join(" "));
    var na = num(e.na, null); if (na != null && na < H) return falha("Há água acima do fundo da escavação: solo grampeado precisa de solo drenado. Rebaixe o lençol antes (ferramenta de rebaixamento) ou escolha outra contenção.");
    var qsGeral = num(e.qs, null), usouSPT = false;
    var qsCam = cs.map(function (c, i) {
      var o = (e.camadas && e.camadas[i]) || {}, qs = num(o.qs, null), n = num(o.nspt, null);
      if (qs != null && qs > 0) return qs;
      if (n != null && n > 0) { usouSPT = true; return 50 + 7.5 * n; }
      return qsGeral;
    });
    if (qsCam.some(function (v, i) { return (i === 0 || cs[i].topo < H + L) && !(v > 0); })) return falha("Informe o atrito qs do grampo (do ensaio de arrancamento ou do laudo) ou o N do SPT das camadas, para a estimativa de Ortigão (1997).");

    var zl = linhasZ(H, z1, sv); if (!zl.length) return falha("Nenhuma linha de grampo cabe na altura: reduza a profundidade da primeira linha.");
    var smax = Math.max(sv, sh), phiMin = 90, gs = 0, i;
    cs.forEach(function (c, k) { var a = k ? c.topo : 0, b = k + 1 < cs.length ? Math.min(cs[k + 1].topo, H) : H; if (a < H) { phiMin = Math.min(phiMin, c.phi); gs += c.gamma * Math.max(0, b - a); } });
    var gm = gs / H, Ka = Math.pow(Math.tan(rad(45 - phiMin / 2)), 2);
    var Tmax = 0.75 * Ka * (gm * H + q) * sh * sv, T0 = Tmax * Math.min(1, 0.6 + 0.2 * (smax - 1));
    if (Fcab != null && !(Fcab > 0)) return falha("A capacidade da cabeça tem de ser maior que zero (deixe vazio para usar T0).");
    var phiNet = phiBar - 2 * (sac != null ? sac : 0); if (!(phiNet > 5)) return falha("A espessura de sacrifício consome a barra inteira.");
    var As = Math.PI * phiNet * phiNet / 4, Rbarra = As * fyk / 1000, Tbarra = Rbarra / FSb;

    var G = { H: H, tg: Math.tan(rad(bat)), L: L, cs_: Math.cos(rad(incl)), sn: Math.sin(rad(incl)), D: D, sh: sh, q: q, cs: cs, qsCam: qsCam, z: zl, Tbarra: Tbarra, T0: Fcab != null ? Fcab : T0, FSa: FSa, trinca: e.trinca, tamMin: Math.max(1, Math.min(sv, H / 3)) };

    var B = NC().novo("contgrampo");
    B.premissa("Parede", "H = " + br(H) + " m · face " + (bat > 0 ? "inclinada " + br(bat, 0) + "° da vertical" : "vertical") + (q > 0 ? " · sobrecarga " + br(q, 1) + " kPa" : ""), "projetista");
    B.premissa("Grampos", zl.length + " linha(s) a partir de " + br(z1) + " m, malha " + br(sh) + " × " + br(sv) + " m (h × v) · L = " + br(L) + " m (" + br(L / H, 2) + "·H) · " + br(incl, 0) + "° · furo Ø" + br(D * 100, 0) + " cm · barra CA-50 Ø" + br(phiBar, 1) + (sac > 0 ? " (− " + br(sac, 1) + " mm de sacrifício)" : ""), "projetista");
    cs.forEach(function (c, k) { B.premissa("Camada " + (k + 1) + " (" + c.nome + ")", (k ? "abaixo de " + br(c.topo) + " m · " : "") + "γ " + br(c.gamma, 1) + " kN/m³ · c' " + br(c.c, 1) + " kPa · φ' " + br(c.phi, 1) + "° · qs " + br(qsCam[k], 0) + " kPa", "sondagem / projetista"); });
    B.premissa("Força nos grampos", "Tmáx = 0,75·Ka·(γH + q)·sh·sv = " + br(Tmax, 1) + " kN (Ka = " + br(Ka, 3) + "); na cabeça T0 = " + br(T0, 1) + " kN", "Clouterre / FHWA GEC7");
    B.premissa("Capacidade admissível da cabeça", Fcab != null ? br(Fcab, 1) + " kN por grampo, garantida pelo paramento" : "não informada: usado T0 = " + br(T0, 1) + " kN, o mínimo que o paramento tem de resistir", Fcab != null ? "projetista" : "FHWA GEC7");
    if (Fcab != null) B.ver("Cabeça: T0 ≤ capacidade admissível informada", T0, Fcab, "kN", { fonte: "FHWA GEC7" });
    B.premissa("Ruptura global", "Bishop com os grampos: a força admissível de cada um é descontada do esforço que desliza e só o solo é dividido pelo FS global; ficam por conta do paramento as superfícies com menos de " + br(G.tamMin) + " m e as que saem na face acima da primeira linha", "Bishop (1955); FHWA NHI-17-068");
    B.premissa("Fatores de segurança", "global " + br(FSg) + " · fases de escavação " + br(FSt) + " · arrancamento " + br(FSa) + " · barra " + br(FSb), e.fonteFS || "FHWA GEC7; Cardoso e Fernandes (1994)");

    /* por linha */
    var psi = rad(45 + phiMin / 2), linhas = zl.map(function (z, k) {
      var h = cabeca(G, z), s0 = (h[1] + H - h[0] * Math.tan(psi)) / (G.cs_ * Math.tan(psi) + G.sn);
      s0 = Math.max(0, s0);
      var Le = Math.max(0, L - s0), Rpo = Le > 0 ? arranc(G, z, s0, L) : 0;
      return { n: k + 1, z: z, Tmax: Tmax, T0: T0, Le: Le, Rpo: Rpo, Radm: Rpo / FSa, Tbarra: Tbarra };
    });
    var pior = linhas.reduce(function (m, l) { return l.Radm < m.Radm ? l : m; }, linhas[0]);
    B.ver("Barra: Tmáx ≤ As·fyk ÷ " + br(FSb), Tmax, Tbarra, "kN", { fonte: "FHWA GEC7", obs: "Ø" + br(phiBar, 1) + " CA-50, resistência " + br(Rbarra, 0) + " kN" });
    B.ver("Arrancamento (linha " + pior.n + ", a pior): Tmáx ≤ qs·π·D·Le ÷ " + br(FSa), Tmax, pior.Radm, "kN", { fonte: "FHWA GEC7", obs: "Le = " + br(pior.Le) + " m além do plano a 45° + φ'/2" });

    /* ruptura global final, com e sem grampos */
    var fim = buscarFS(G, H, zl.length, true), sem = buscarFS(G, H, 0, false);
    if (!fim) return falha("Não foi possível achar um círculo de ruptura para este caso. Confira as camadas.");
    B.ver("Ruptura global com os grampos: FS mínimo ≤ FS calculado", FSg, fim.FS, "", { fonte: "Bishop (1955)", obs: sem ? "sem os grampos o FS seria " + br(sem.FS) : "" });

    /* fases: escava até z(j) + folga com as linhas 1..j−1; a última é a escavação completa com todas menos a última */
    var fases = [];
    zl.forEach(function (z, j) {
      var h = Math.min(H, z + folga), r = buscarFS(G, h, j, false);
      fases.push({ n: j + 1, prof: h, linhas: j, FS: r ? r.FS : null });
    });
    if (zl[zl.length - 1] + folga < H - 1e-9) { var r2 = buscarFS(G, H, zl.length - 1, false); fases.push({ n: fases.length + 1, prof: H, linhas: zl.length - 1, FS: r2 ? r2.FS : null }); }
    var piorFase = null; fases.forEach(function (f) { if (f.FS != null && (!piorFase || f.FS < piorFase.FS)) piorFase = f; });
    if (piorFase) B.ver("Fases de escavação: FS temporário ≤ menor FS das fases", FSt, piorFase.FS, "", { fonte: "Bishop (1955)", obs: "a pior é a fase " + piorFase.n + " (escavado " + br(piorFase.prof) + " m com " + piorFase.linhas + " linha(s))" });
    else B.pendencia("Fases de escavação sem círculo válido: conferir.");

    var ultima = H - zl[zl.length - 1];
    if (ultima > sv + 1e-9) B.aviso("A última linha fica a " + br(ultima) + " m do fundo, mais que o espaçamento vertical: considere outra linha.");
    if (smax > 2) B.aviso("Espaçamento acima de 2 m é pouco usual em solo grampeado.");
    if (L / H < 0.5) B.aviso("Grampos com menos de 0,5·H são curtos para o usual (0,7 a 1,0·H).");
    if (fim.xb - H * G.tg < 0.5 * L * G.cs_) B.aviso("A superfície crítica é rasa, junto da face: alongar os grampos pouco muda o FS. Quem segura é a cabeça (paramento) e o espaçamento" + (Fcab == null ? ": se o paramento resistir a mais que T0 = " + br(T0, 1) + " kN, informe a capacidade da cabeça." : "."));
    B.premissa("Trinca de tração no topo", ES().textoTrinca(e.trinca, fim), "Rankine");
    if (usouSPT) B.pendencia("qs estimado pelo SPT (Ortigão, 1997: qs = 50 + 7,5·N): confirme com ensaios de arrancamento na obra.");
    if (sac == null) B.pendencia("Informe a espessura de sacrifício da barra por corrosão (NBR 16920-2): calculado sem desconto.");
    B.pendencia("Paramento (concreto projetado, tela, placa de cabeça) não calculado: dimensionar para " + (Fcab > T0 ? "a capacidade informada, " + br(Fcab, 1) : "T0 = " + br(T0, 1)) + " kN por grampo.");
    B.pendencia("Os fatores de segurança da NBR 16920-2 não foram conferidos no texto da norma: confira antes de assinar.");
    B.aviso("Solo drenado: prever drenos na face. Ensaiar o arrancamento em grampos de teste antes de executar.");

    var res = B.fechar();
    var nPorM = zl.length / sh, comp = num(e.comprimento, 0) > 0 ? num(e.comprimento, 0) : 10, nCol = Math.max(1, Math.round(comp / sh));
    var kgm = 7850 * Math.PI * Math.pow(phiBar / 1000, 2) / 4;
    res.nome = "Solo grampeado"; res.H = H; res.bat = bat; res.q = q; res.z1 = z1; res.sv = sv; res.sh = sh; res.L = L; res.incl = incl; res.dfuro = D; res.barra = phiBar; res.face = face;
    res.camadas = cs; res.qsCam = qsCam; res.linhas = linhas; res.Tmax = Tmax; res.T0 = T0; res.Ka = Ka;
    res.global = { FS: fim.FS, sem: sem ? sem.FS : null, circulo: fim.circulo, xa: fim.xa, xb: fim.xb, trinca: fim.trinca || null };
    res.fases = fases; res.comprimento = comp;
    res.qt = { grampos: zl.length * nCol, furoM: zl.length * nCol * L, acoKg: zl.length * nCol * (L + 0.3) * kgm, faceM2: comp * H / Math.cos(rad(bat)), concretoM3: face > 0 ? comp * H / Math.cos(rad(bat)) * face / 100 : null, porM: nPorM };
    return res;
  }

  /* ---------- 3D (cm) ---------- */
  function haste(A, B, r, z, cor, grupo) {
    var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L * r, ny = dx / L * r;
    return { tipo: "perfil", pontos: [[A[0] + nx, A[1] + ny], [B[0] + nx, B[1] + ny], [B[0] - nx, B[1] - ny], [A[0] - nx, A[1] - ny]], z0: z - r, z1: z + r, grupo: grupo || "pilar", cor: cor, opacidade: 1 };
  }
  function cena(res) {
    var H = res.H * 100, tg = Math.tan(rad(res.bat)), L = res.L * 100, sh = res.sh * 100, cs = Math.cos(rad(res.incl)), sn = Math.sin(rad(res.incl));
    var nC = 3, z0 = -sh * nC / 2, z1 = sh * nC / 2, X1 = H * tg + L + 100, xf = function (y) { return (y + H) * tg; };
    var solidos = [], rotulos = [], cargas = [], i, k, fundo = -H - Math.max(100, 0.2 * H);
    res.camadas.forEach(function (c, ci) {
      var topo = ci ? -c.topo * 100 : 0, base = ci + 1 < res.camadas.length ? -res.camadas[ci + 1].topo * 100 : fundo, cor = CORES[ci % CORES.length];
      topo = Math.min(topo, 0); base = Math.max(base, fundo); if (topo - base < 1) return;
      /* acima do fundo, o solo começa na face; abaixo, segue para a frente */
      if (topo > -H) { var b1 = Math.max(base, -H); solidos.push({ tipo: "perfil", pontos: [[xf(b1), b1], [X1, b1], [X1, topo], [xf(topo), topo]], z0: z0, z1: z1, grupo: "solo", cor: cor, opacidade: 0.4 }); }
      if (base < -H) { var t2 = Math.min(topo, -H); solidos.push({ tipo: "perfil", pontos: [[-0.6 * H, base], [X1, base], [X1, t2], [-0.6 * H, t2]], z0: z0, z1: z1, grupo: "solo", cor: cor, opacidade: 0.4 }); }
    });
    var e = res.face > 0 ? res.face : 10;
    solidos.push({ tipo: "perfil", pontos: [[-e, -H], [0, -H], [xf(0), 0], [xf(0) - e, 0]], z0: z0, z1: z1, grupo: "concreto" });
    res.linhas.forEach(function (ln, j) {
      var y = -ln.z * 100, x = xf(y);
      for (i = 0; i < nC; i++) {
        var z = z0 + sh * (i + 0.5);
        solidos.push(haste([x - e, y + e * sn / cs], [x + L * cs, y - L * sn], 6, z, "#7a4e2d"));
        solidos.push({ tipo: "perfil", pontos: [[x - e - 8, y - 14], [x - e + 4, y - 14], [x - e + 4, y + 14], [x - e - 8, y + 14]], z0: z - 14, z1: z + 14, grupo: "pilar", cor: "#55606b", opacidade: 1 });
      }
      if (j === 0 || j === res.linhas.length - 1) rotulos.push({ x: x - 90, y: y, z: z1, texto: "linha " + ln.n });
    });
    /* superfície crítica na face da frente do bloco */
    var pts = ES().superficie(res.global, 36);
    for (k = 0; k + 1 < pts.length; k++) solidos.push(haste([pts[k][0] * 100, pts[k][1] * 100], [pts[k + 1][0] * 100, pts[k + 1][1] * 100], 4, z1 + 6, "#d9534f", "pressao"));
    var m = pts[Math.round(pts.length / 2)];
    rotulos.push({ x: m[0] * 100, y: m[1] * 100 - 30, z: z1 + 6, texto: "ruptura crítica FS " + br(res.global.FS) });
    if (res.q > 0) for (i = 0; i < 3; i++) cargas.push({ x: xf(0) + (X1 - xf(0)) * (0.2 + 0.3 * i), y: 0, z: 0, texto: i === 1 ? "q = " + br(res.q, 1) + " kPa" : "" });
    return { solidos: solidos, barras: [], cargas: cargas, rotulos: rotulos, alturaPeca: H };
  }

  /* ---------- corte SVG ---------- */
  function svgCorte(res) {
    var H = res.H, tg = Math.tan(rad(res.bat)), L = res.L, cs = Math.cos(rad(res.incl)), sn = Math.sin(rad(res.incl)), g = res.global;
    var pts = ES().superficie(g, 48), yMin = pts.reduce(function (m, p) { return Math.min(m, p[1]); }, -H), xMax = Math.max(H * tg + L, g.xb) + 0.5, xMin = Math.min(-0.35 * H, g.xa - 0.3);
    var W = 640, alt = 460, m = 30, zb = Math.max(H * 1.15, -yMin + 0.2), k = Math.min((W - 2 * m) / (xMax - xMin), (alt - 2 * m - 12) / zb);
    var X = function (x) { return m + (x - xMin) * k; }, Y = function (y) { return m - y * k; }, o = [], nomes = [];
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + alt + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
    var xf = function (y) { return (y + H) * tg; };
    res.camadas.forEach(function (c, i) {
      var topo = i ? -c.topo : 0, base = i + 1 < res.camadas.length ? -res.camadas[i + 1].topo : -zb, cor = CORES[i % CORES.length];
      base = Math.max(base, -zb); if (topo - base <= 0) return;
      if (topo > -H) { var b1 = Math.max(base, -H); o.push('<polygon points="' + [[xf(b1), b1], [xMax, b1], [xMax, topo], [xf(topo), topo]].map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" ") + '" fill="' + cor + '" opacity="0.3"/>'); }
      if (base < -H) { var t2 = Math.min(topo, -H); o.push('<rect x="' + X(xMin) + '" y="' + Y(t2) + '" width="' + (X(xMax) - X(xMin)) + '" height="' + (Y(base) - Y(t2)) + '" fill="' + cor + '" opacity="0.3"/>'); }
      nomes.push('<text x="' + (X(xMax) - 4) + '" y="' + (Y(topo) + 13) + '" text-anchor="end" stroke="#fff" stroke-width="3" paint-order="stroke">' + esc(c.nome) + "</text>");
    });
    o.push('<polyline points="' + X(xMin) + "," + Y(-H) + " " + X(0) + "," + Y(-H) + " " + X(H * tg) + "," + Y(0) + " " + X(xMax) + "," + Y(0) + '" fill="none" stroke="#5a4632"/>');
    o.push('<line x1="' + X(0) + '" y1="' + Y(-H) + '" x2="' + X(H * tg) + '" y2="' + Y(0) + '" stroke="#55606b" stroke-width="5"/>');
    res.linhas.forEach(function (ln) {
      var x = xf(-ln.z), x2 = x + L * cs, y2 = -ln.z - L * sn;
      o.push('<line x1="' + X(x) + '" y1="' + Y(-ln.z) + '" x2="' + X(x2) + '" y2="' + Y(y2) + '" stroke="#7a4e2d" stroke-width="3"/><circle cx="' + X(x) + '" cy="' + Y(-ln.z) + '" r="4" fill="#55606b"/>');
      o.push('<text x="' + (X(x) - 8) + '" y="' + (Y(-ln.z) + 4) + '" text-anchor="end">' + br(ln.z) + " m</text>");
    });
    o.push('<polyline points="' + pts.map(function (p) { return X(p[0]) + "," + Y(Math.min(0, p[1])); }).join(" ") + '" fill="none" stroke="#c0271d" stroke-width="2" stroke-dasharray="7 4"/>');
    o.push('<text x="' + m + '" y="' + (alt - 22) + '" fill="#c0271d">tracejado: superfície crítica, FS = ' + br(g.FS) + (g.sem != null ? " (sem grampos " + br(g.sem) + ")" : "") + "</text>");
    o.push('<text x="' + m + '" y="' + (alt - 8) + '">H = ' + br(H) + " m · grampos de " + br(L) + " m a " + br(res.incl, 0) + "° · malha " + br(res.sh) + " × " + br(res.sv) + " m</text>");
    if (res.q > 0) o.push('<text x="' + X((H * tg + xMax) / 2) + '" y="' + (Y(0) - 8) + '" text-anchor="middle">q = ' + br(res.q, 1) + " kPa</text>");
    o.push(nomes.join("") + "</svg>"); return o.join("");
  }
  function figuras(res) { return [{ titulo: "Corte com os grampos e a superfície de ruptura crítica", svg: svgCorte(res) }]; }

  var ContGrampo = { VERSAO: 1, calcular: calcular, reforco: reforco, noCirculo: noCirculo, arranc: arranc, linhasZ: linhasZ, modeloFase: modeloFase, cena: cena, figuras: figuras };
  global.ContGrampo = ContGrampo;
  if (typeof module !== "undefined" && module.exports) module.exports = ContGrampo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
