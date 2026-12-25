/* =====================================================================
 * esquadriamodelos.js — OS MODELOS DE PORTA E JANELA MAIS USADOS (24/12/2026) — motor puro
 *
 * Pedido do RT da RA: "quando eu clicar na porta, ele já mostrar o desenho da porta mesmo, o mais real possível. As mais
 * utilizadas aí. Se tiver vidro, com o render do vidro; se for janela, também."
 *
 * Aqui mora só o DESENHO de cada modelo novo; as famílias (medidas, vão, partes que abrem, quantitativo) estão em
 * js/familiasesq.js. Cada função entra na tabela PECAS do js/esquadriareal.js e segue o contrato de lá: recebe os valores da
 * família e devolve as malhas FECHADAS, no sistema local (X na parede, Y para cima, Z para fora), com `parte` igual ao id da
 * parte móvel da família.
 *
 *   porta: pivotante · alumínio (com vidro, veneziana, lambril) · correr de 3 e de 4 folhas · correr com trilho aparente ·
 *          vidro temperado (1 e 2 folhas) · corta-fogo (1 e 2 folhas, com ou sem barra antipânico)
 *   janela: correr de 4 folhas · veneziana de 3 folhas · persiana integrada · maxim-ar · vidro fixo · abrir de madeira ·
 *          vidro temperado (2 e 4 folhas)
 *
 * ⚠ O LADO DE FORA. Em veneziana, persiana e peitoril a peça tem frente e fundo: o Espaço (Abre_para_fora) vira a peça inteira,
 *   com a palheta escorrendo para o lado certo. Com um lado só desenhado, a janela virada ficava com a veneziana para dentro.
 * Medida de perfil e ferragem: prática de modelagem, dita na `Fonte_cota` da família; nenhuma entra em conta.
 * Teste: node tools/test-esquadriamodelos.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var ER = global.EsquadriaReal || (typeof require === "function" ? require("./esquadriareal.js") : null);
  if (!ER) return;
  var I = ER._int, P = ER.PECAS;
  var nova = I.nova, caixa = I.caixa, quadro = I.quadro, prisma = I.prisma, torno = I.torno, tubo = I.tubo, solido = I.solido, n = I.n, sinal = I.sinal, txtMat = I.txtMat, simnao = I.simnao;
  var CROMADO = I.CROMADO, BORRACHA = I.BORRACHA, BORDA = "Borda do vidro";

  function linha(m, a, b) { m.l.push(a[0], a[1], a[2], b[0], b[1], b[2]); }
  function ret(x0, x1, y0, y1) { return { x0: x0, x1: x1, y0: y0, y1: y1 }; }
  /* perfil retangular com os cantos quebrados (u = para fora da abertura, w = z) */
  function barra(u0, u1, z0, z1, c) { c = c || 0.0008; return [[u0, z0 + c], [u0 + c, z0], [u1 - c, z0], [u1, z0 + c], [u1, z1 - c], [u1 - c, z1], [u0 + c, z1], [u0, z1 - c]]; }

  /* ------------------------------------------------- peças que se repetem */
  /* palhetas de alumínio na abertura `r` (d = o lado de fora) e o fundo delas, na sombra */
  function palhetas(m, fr, r, zc, esp, d) { I.palhetas(m, fr, r, zc, esp - 0.005, d, 0.036, 0.009); }
  function fundo(out, id, nome, mm, parte, fr) { if (fr.f.length) out.push(solido("s" + id, "Fundo " + nome, mm, parte, fr, { trato: "fresta" })); }
  function quadroFolha(m, r, pf, zc, esp) { quadro(m, ret(r.x0 + pf, r.x1 - pf, r.y0 + pf, r.y1 - pf), barra(0, pf, zc - esp / 2, zc + esp / 2, 0.0016), 4); }
  /* chapa de vidro temperado com a borda lapidada (é a borda verde que mostra que ali tem vidro) */
  function chapa(vi, bv, r, zc, ev) {
    var b = 0.0022;
    caixa(vi, r.x0 + b, r.x1 - b, r.y0 + b, r.y1 - b, zc - ev / 2, zc + ev / 2, 0, true);
    quadro(bv, ret(r.x0 + b, r.x1 - b, r.y0 + b, r.y1 - b), [[0, zc - ev / 2], [b, zc - ev / 2], [b, zc + ev / 2], [0, zc + ev / 2]], 4, { semLinha: true });
    [zc - ev / 2, zc + ev / 2].forEach(function (z) {
      linha(vi, [r.x0, r.y0, z], [r.x1, r.y0, z]); linha(vi, [r.x1, r.y0, z], [r.x1, r.y1, z]); linha(vi, [r.x1, r.y1, z], [r.x0, r.y1, z]); linha(vi, [r.x0, r.y1, z], [r.x0, r.y0, z]);
    });
  }
  /* puxador tubular em pé, nas duas faces: barra e dois apoios */
  function puxador(m, x, y0, y1, zA, zB, r, afast) {
    [[Math.max(zA, zB), 1], [Math.min(zA, zB), -1]].forEach(function (f) {
      var z = f[0] + f[1] * afast;
      torno(m, [x, y0, z], "y", 1, [[0, 0], [r - 0.0015, 0], [r, 0.0015], [r, y1 - y0 - 0.0015], [r - 0.0015, y1 - y0], [0, y1 - y0]], 14);
      linha(m, [x - r, y0, z], [x - r, y1, z]); linha(m, [x + r, y0, z], [x + r, y1, z]);
      [y0 + (y1 - y0) * 0.14, y1 - (y1 - y0) * 0.14].forEach(function (y) {
        torno(m, [x, y, f[0]], "z", f[1], [[r * 0.75, 0], [r * 0.75, afast]], 10);
        torno(m, [x, y, f[0]], "z", f[1], [[0, 0], [r * 1.25, 0], [r * 1.25, 0.003], [r * 0.75, 0.004]], 12);
      });
    });
  }
  /* dobradiças nas alturas pedidas (x da folha, face para onde ela abre, lado do batente) */
  function dobradicas(m, xh, ys, zf, s, lado, r, h) {
    ys.forEach(function (y) {
      torno(m, [xh, y - h / 2, zf + s * 0.004], "y", 1, [[0, 0], [r, 0], [r, h * 0.33], [r * 0.88, h * 0.33], [r * 0.88, h * 0.345], [r, h * 0.345], [r, h * 0.655], [r * 0.88, h * 0.655], [r * 0.88, h * 0.67], [r, h * 0.67], [r, h], [0, h]], 10);
      caixa(m, xh, xh + lado * 0.0022, y - h / 2, y + h / 2, zf - s * 0.030, zf + s * 0.002, 0, true);
    });
  }
  /* cilindro da fechadura nas duas faces */
  function miolo(m, x, y, zA, zB) {
    [[Math.max(zA, zB), 1], [Math.min(zA, zB), -1]].forEach(function (f) {
      torno(m, [x, y, f[0]], "z", f[1], [[0, 0], [0.026, 0], [0.026, 0.004], [0.023, 0.007], [0, 0.007]], 18, 2);
      torno(m, [x, y + 0.004, f[0] + f[1] * 0.007], "z", f[1], [[0.0082, 0], [0.0082, 0.002], [0, 0.002]], 10, 1);
      caixa(m, x - 0.0035, x + 0.0035, y - 0.015, y + 0.002, f[0] + f[1] * 0.0068, f[0] + f[1] * 0.009, 0, true);
    });
  }
  function peitoril(out, p, L, y, E, fora) {
    if (p.Com_pingadeira != null && !simnao(p.Com_pingadeira)) return;
    var g = nova(); I.peitoril(g, L, y, E, fora); out.push(solido("pi", "Peitoril com pingadeira", "Granito", "", g));
  }
  function folhaDeVidro(out, i, nome, parte, r, pf, zc, esp, ev, mm, mv, op) {
    var al = nova(), bo = nova(), vi = nova();
    I.folhaVidro(al, bo, vi, r, pf, zc, esp, ev, op);
    out.push(solido("v" + i, nome + " (vidro)", mv, parte, vi), solido("fe" + i, "Quadro: " + nome.toLowerCase(), mm, parte, al), solido("bo" + i, "Borracha: " + nome.toLowerCase(), BORRACHA, parte, bo));
  }

  /* --------------------------------------------- CORRER de 3 e de 4 folhas */
  /* 4 = as duas das pontas são fixas e as do meio correm para elas (2 trilhos); 3 = uma fixa e duas que recolhem sobre ela (3 trilhos) */
  function correr(p, janela, nf) {
    var L = n(p.Largura, janela ? 1.5 : 3), H = n(p.Altura, janela ? 1.2 : 2.1), y = janela ? n(p.Peitoril, 1.1) : 0, M = n(p.Marco, janela ? 0.045 : 0.05), E = n(p.Espessura_parede, 0.15);
    var s = sinal(p.Lado_folha), k = sinal(p.Sinal_mao), np = nf === 3 ? 3 : 2, w = janela ? 0.039 : 0.048, D = np * w, esp = janela ? 0.024 : 0.030, ev = janela ? 0.004 : 0.006;
    var pf = janela ? Math.max(0.025, n(p.Perfil_folha, 0.03)) + 0.006 : Math.max(0.03, n(p.Perfil_folha, 0.04)), li = L - 2 * M, wf = li / nf, F, out, a = nova();
    var mm = txtMat(p.Material_marco, "Alumínio"), mv = txtMat(janela ? p.Material_vidro : p.Material_folha, "Vidro"), y0 = janela ? y + M - 0.010 : 0.014, y1 = y + H - M + 0.010;
    I.marcoCanais(a, ret(-li / 2, li / 2, janela ? y + M : 0, y + H - M), M, D, np, janela ? 4 : 3);
    if (!janela) I.trilho(a, li, 0, D, np);
    out = [solido(janela ? "mi" : "me", janela ? "Marco com trilhos" : "Marco e trilho", mm, "", a)];
    if (nf === 4) F = [
      { x0: -li / 2 - 0.010, x1: -li / 4 + pf / 2, z: -s * w / 2 }, { x0: -li / 4 - pf / 2, x1: -0.0012, z: s * w / 2, parte: "folha2", pega: 1 },
      { x0: 0.0012, x1: li / 4 + pf / 2, z: s * w / 2, parte: "folha3", pega: -1 }, { x0: li / 4 - pf / 2, x1: li / 2 + 0.010, z: -s * w / 2 }];
    else F = [0, 1, 2].map(function (q) {
      var ini = li / 2 - wf * q + (q ? pf / 2 : 0.010), fim = li / 2 - wf * (q + 1) - (q < 2 ? pf / 2 : 0.010);
      return { x0: Math.min(k * ini, k * fim), x1: Math.max(k * ini, k * fim), z: (q - 1) * s * w, parte: q ? "folha" + (q + 1) : "", pega: q === 2 ? -k : 0 };
    });
    F.forEach(function (f, i) {
      folhaDeVidro(out, i + 1, "Folha " + (i + 1), f.parte || "", ret(f.x0, f.x1, y0, y1), pf, f.z, esp, ev, mm, mv, janela ? null : { baixo: pf + 0.035 });
      if (!f.pega) return;
      var fe = nova(), bo = nova(), xp = f.pega > 0 ? f.x1 - pf / 2 : f.x0 + pf / 2;
      if (janela) { if (f.pega > 0) I.fecho(fe, xp, y + H / 2, f.z + s * esp / 2, s); }
      else [1, -1].forEach(function (d) { I.concha(fe, bo, xp, 1.02, f.z + d * esp / 2, d, 0.17); });
      if (fe.f.length) out.push(solido((janela ? "fc" : "pu") + (i + 1), janela ? "Fecho" : "Puxador da folha " + (i + 1), CROMADO, f.parte, fe));
      if (bo.f.length) out.push(solido("pb" + (i + 1), "Cavidade do puxador " + (i + 1), BORRACHA, f.parte, bo));
    });
    if (janela) peitoril(out, p, L, y, E, -s);
    return out;
  }

  /* ------------------------------------------------------ PORTA PIVOTANTE */
  function pivotante(p) {
    var L = n(p.Largura, 1), H = n(p.Altura, 2.1), ef = n(p.Espessura_folha, 0.045), B = n(p.Batente, 0.05), E = n(p.Espessura_parede, 0.15), s = sinal(p.Lado_folha), k = sinal(p.Sinal_mao), dp = n(p.Pivo_dist, 0.15);
    var mb = txtMat(p.Material_batente, "Madeira"), mf = txtMat(p.Material_folha, "Madeira"), mp = txtMat(p.Material_puxador, "Metal preto"), b = nova(), a = nova(), pv = nova(), xp = -k * (L / 2 - dp), out;
    var r = ret(-L / 2, L / 2, 0, H), ge = n(p.Guarnicao_esp, 0.012), G = n(p.Guarnicao_larg, B);
    quadro(b, r, barra(0, B, -E / 2, E / 2, 0.001), 3, { semJunta: true });
    [1, -1].forEach(function (d) { quadro(b, r, barra(0.006, 0.006 + G - 0.006, d > 0 ? E / 2 : -E / 2 - ge, d > 0 ? E / 2 + ge : -E / 2, 0.002), 3); });
    /* o pivô de piso e o de cima */
    torno(pv, [xp, 0, 0], "y", 1, [[0, 0], [0.030, 0], [0.030, 0.003], [0.012, 0.004], [0.012, 0.010], [0, 0.010]], 18, 1);
    torno(pv, [xp, H - 0.005, 0], "y", 1, [[0, 0], [0.012, 0], [0.012, 0.005], [0, 0.005]], 14);
    var hp = Math.min(n(p.Puxador_alt, 1.2), H - 0.5), ym = Math.max(0.15 + hp / 2, 1.05), xq = k * (L / 2 - 0.10);
    puxador(a, xq, ym - hp / 2, ym + hp / 2, ef / 2, -ef / 2, 0.016, 0.055);
    miolo(a, k * (L / 2 - 0.045), 1.0, ef / 2, -ef / 2);
    out = [solido("be", "Batente e guarnição", mb, "", b)];
    I.folhaDePau(out, p, "fo", "Folha", mf, "folha", { x0: -L / 2 + 0.004, x1: L / 2 - 0.004, y0: 0.010, y1: H - 0.005, z0: -ef / 2, z1: ef / 2, fora: -s }, Math.round(n(p.Modelo_folha, 5)));
    return out.concat([solido("pv", "Pivô", CROMADO, "", pv), solido("ma", "Puxador e fechadura", mp, "folha", a)]);
  }

  /* ----------------------------------------------- PORTA DE ALUMÍNIO DE ABRIR */
  function portaAluminio(p, modelo) {
    var L = n(p.Largura, 0.8), H = n(p.Altura, 2.1), M = n(p.Marco, 0.04), E = n(p.Espessura_parede, 0.15), ef = n(p.Espessura_folha, 0.032), s = sinal(p.Lado_folha), k = sinal(p.Sinal_mao);
    var mm = txtMat(p.Material_marco, "Alumínio branco"), mv = txtMat(p.Material_vidro, "Vidro"), W = L - 2 * M, Hl = H - M, zA = s * E / 2, zB = s * (E / 2 - ef), zc = (zA + zB) / 2, enc = 0.012, zr = E / 2 - ef - 0.003;
    var b = nova(), al = nova(), bo = nova(), vi = nova(), fr = nova(), d = nova(), a = nova(), pf = 0.068, r = ret(-W / 2 + 0.003, W / 2 - 0.003, 0.008, Hl - 0.004), out, i, k2;
    var vao = ret(-W / 2, W / 2, 0, Hl);
    /* marco da espessura da parede, com o encosto da folha e a borracha; o alizar cobre a junta dos dois lados */
    quadro(b, vao, [[0, E / 2], [M, E / 2], [M, -E / 2], [-enc, -E / 2], [-enc, zr], [0, zr]].map(function (q) { return [q[0], q[1] * s]; }), 3, { semJunta: true });
    [1, -1].forEach(function (l) { quadro(b, vao, barra(0.004, M, l > 0 ? E / 2 : -E / 2 - 0.007, l > 0 ? E / 2 + 0.007 : -E / 2, 0.0012), 3); });
    quadro(bo, vao, [[-enc, zr], [-enc + 0.006, zr], [-enc + 0.006, zr + 0.0025], [-enc, zr + 0.0025]].map(function (q) { return [q[0], q[1] * s]; }), 3, { semLinha: true });
    if (modelo === "vidro") I.folhaVidro(al, bo, vi, r, pf, zc, ef, 0.006, { baixo: 0.14 });
    else {
      quadroFolha(al, r, pf, zc, ef);
      var ym = 0.98, x0 = r.x0 + pf, x1 = r.x1 - pf, vaos = [[r.y0 + pf + 0.055, ym - 0.05], [ym + 0.05, r.y1 - pf]];
      caixa(al, x0, x1, r.y0 + pf - 0.001, r.y0 + pf + 0.055, zc - ef / 2 + 0.001, zc + ef / 2 - 0.001, 0.0008); caixa(al, x0, x1, ym - 0.05, ym + 0.05, zc - ef / 2 + 0.001, zc + ef / 2 - 0.001, 0.0008);
      vaos.forEach(function (q) {
        if (modelo === "veneziana") { palhetas(al, fr, ret(x0, x1, q[0], q[1]), zc, ef, -s); return; }
        var nl = Math.max(3, Math.round((q[1] - q[0]) / 0.10)), hl = (q[1] - q[0]) / nl;   /* lambril: réguas deitadas com o friso em V entre elas */
        for (i = 0; i < nl; i++) caixa(al, x0, x1, q[0] + i * hl, q[0] + (i + 1) * hl, zc - 0.008, zc + 0.008, 0.0035);
      });
    }
    k2 = k * (W / 2 - 0.003);
    I.dobradicas(d, -k2, Hl, zA, s, -k);
    I.macaneta(a, k2 - k * pf / 2, 1.05, zA, zB, -k); I.testeira(a, k2, 1.05, zA, zB, k);
    out = [solido("be", "Marco e alizar", mm, "", b), solido("fo", "Folha", mm, "folha", al)];
    if (vi.f.length) out.push(solido("vf", "Vidro da folha", mv, "folha", vi));
    fundo(out, "fo", "da folha", mm, "folha", fr);
    /* a borracha do marco fica parada; a do vidro anda com a folha: aqui as duas moram na folha só quando há vidro */
    out.push(solido("bo", "Borracha de vedação", BORRACHA, "", bo.f.length && modelo === "vidro" ? soMarco(bo) : bo));
    if (modelo === "vidro") { var bf = nova(); I.folhaVidro(nova(), bf, nova(), r, pf, zc, ef, 0.006, { baixo: 0.14 }); out.push(solido("bv", "Borracha do vidro", BORRACHA, "folha", bf)); }
    return out.concat([solido("dob0", "Dobradiças", CROMADO, "", d), solido("ma", "Maçaneta e fechadura", CROMADO, "folha", a)]);

    function soMarco() { var m = nova(); quadro(m, vao, [[-enc, zr], [-enc + 0.006, zr], [-enc + 0.006, zr + 0.0025], [-enc, zr + 0.0025]].map(function (q) { return [q[0], q[1] * s]; }), 3, { semLinha: true }); return m; }
  }

  /* ------------------------------------------ CORRER COM TRILHO APARENTE */
  /* a folha corre por fora da parede, pendurada em duas roldanas na barra chata; cobre o vão com 5 cm de sobra de cada lado */
  function aparente(p) {
    var L = n(p.Largura, 0.9), H = n(p.Altura, 2.1), ef = n(p.Espessura_folha, 0.035), B = n(p.Batente, 0.05), E = n(p.Espessura_parede, 0.15), s = sinal(p.Lado_folha), k = sinal(p.Sinal_mao), sb = 0.05;
    var mb = txtMat(p.Material_batente, "Madeira"), mf = txtMat(p.Material_folha, "Madeira"), mt = txtMat(p.Material_trilho, "Metal preto"), b = nova(), t = nova(), ro = nova(), a = nova();
    var r = ret(-L / 2, L / 2, 0, H), ge = n(p.Guarnicao_esp, 0.012), G = n(p.Guarnicao_larg, B), z0 = E / 2 + ge + 0.010, z1 = z0 + ef, yt = H + B + 0.075, zt = z1 - ef / 2, Ht = H + 0.03;
    quadro(b, r, barra(0, B, -E / 2, E / 2, 0.001), 3, { semJunta: true });
    [1, -1].forEach(function (d) { quadro(b, r, barra(0.006, G, d > 0 ? E / 2 : -E / 2 - ge, d > 0 ? E / 2 + ge : -E / 2, 0.002), 3); });
    /* barra do trilho: do batente de chegada até onde a folha aberta para */
    var xa = k * (L / 2 + sb + 0.03), xb = -k * (1.5 * L + 2 * sb + 0.03), i, xs = [];
    caixa(t, xa, xb, yt - 0.020, yt + 0.020, s * (zt - 0.003), s * (zt + 0.003), 0.0008);
    for (i = 0; i < 5; i++) xs.push(xa + (xb - xa) * (0.04 + 0.23 * i));
    xs.forEach(function (x) { torno(t, [x, yt, s * E / 2], "z", s, [[0.011, 0], [0.011, zt - 0.003 - E / 2]], 12); torno(t, [x, yt, s * (zt + 0.003)], "z", s, [[0, 0], [0.012, 0], [0.012, 0.006], [0, 0.006]], 6, 2); });
    [xa - k * 0.012, xb + k * 0.012].forEach(function (x) { caixa(t, x - 0.012, x + 0.012, yt + 0.018, yt + 0.052, s * (zt - 0.010), s * (zt + 0.010), 0.002); });   /* fim de curso */
    /* roldana e a chapa que desce até a folha */
    [-1, 1].forEach(function (d) {
      var x = d * (L / 2 + sb - 0.12), R = 0.045, yc = yt + 0.020 + R - 0.006;
      torno(ro, [x, yc, s * (zt - 0.011)], "z", s, [[0, 0], [R + 0.006, 0], [R + 0.006, 0.006], [R, 0.007], [R, 0.015], [R + 0.006, 0.016], [R + 0.006, 0.022], [0, 0.022]], 26, 1);
      caixa(ro, x - 0.020, x + 0.020, Ht - 0.20, yc + 0.018, s * (z1 + 0.0004), s * (z1 + 0.0064), 0.0012);
      [Ht - 0.17, Ht - 0.07, yc].forEach(function (y) { torno(ro, [x, y, s * (z1 + 0.006)], "z", s, [[0, 0], [0.010, 0], [0.010, 0.006], [0, 0.006]], 6, 2); });
    });
    /* puxador na face de fora; na de dentro, a concha embutida (a folha passa rente à parede) */
    var xm = k * (L / 2 - 0.02), ch = nova(), za = s * z1;
    torno(a, [xm, 0.90, za + s * 0.040], "y", 1, [[0, 0], [0.009, 0], [0.010, 0.001], [0.010, 0.299], [0.009, 0.30], [0, 0.30]], 14);
    linha(a, [xm - 0.010, 0.90, za + s * 0.040], [xm - 0.010, 1.20, za + s * 0.040]); linha(a, [xm + 0.010, 0.90, za + s * 0.040], [xm + 0.010, 1.20, za + s * 0.040]);
    [0.94, 1.16].forEach(function (y) { torno(a, [xm, y, za], "z", s, [[0.0075, 0], [0.0075, 0.040]], 10); torno(a, [xm, y, za], "z", s, [[0, 0], [0.015, 0], [0.015, 0.003], [0.0075, 0.004]], 14, 1); });
    I.concha(a, ch, xm, 1.05, s * z0, -s, 0.17);
    var out = [solido("be", "Batente e guarnição", mb, "", b)];
    I.folhaDePau(out, p, "fo", "Folha", mf, "folha", { x0: -L / 2 - sb, x1: L / 2 + sb, y0: 0.012, y1: Ht, z0: s * z0, z1: s * z1, fora: s }, Math.round(n(p.Modelo_folha, 0)));
    return out.concat([solido("tr", "Trilho aparente", mt, "", t), solido("ro", "Roldanas", mt, "folha", ro), solido("ma", "Puxador", mt, "folha", a), solido("cb", "Cavidade do puxador", BORRACHA, "folha", ch)]);
  }

  /* --------------------------------------------- PORTA DE VIDRO TEMPERADO */
  /* sem quadro: a chapa com as ferragens de canto (dobradiça de cima e de baixo), a fechadura, o puxador tubular e a mola de piso */
  function portaTemperada(p, nf) {
    var L = n(p.Largura, 0.9), H = n(p.Altura, 2.1), ev = n(p.Espessura_folha, 0.010), k = sinal(p.Sinal_mao), dp = n(p.Pivo_dist, 0.055), fg = 0.004, out = [], mo = nova();
    var mv = txtMat(p.Material_vidro, "Vidro temperado"), mf = txtMat(p.Material_ferragem, CROMADO), y0 = 0.010, y1 = H - 0.006;
    var F = nf === 2 ? [{ h: -1, x0: -L / 2 + fg, x1: -0.002, parte: "folha_e", t: " esquerda" }, { h: 1, x0: 0.002, x1: L / 2 - fg, parte: "folha_d", t: " direita" }] : [{ h: -k, x0: -L / 2 + fg, x1: L / 2 - fg, parte: "folha", t: "" }];
    F.forEach(function (f, i) {
      var vi = nova(), bv = nova(), fe = nova(), a = nova(), xh = f.h < 0 ? f.x0 : f.x1, xl = f.h < 0 ? f.x1 : f.x0, d = -f.h;   /* d = da dobradiça para o fecho */
      chapa(vi, bv, ret(f.x0, f.x1, y0, y1), 0, ev);
      [[y0 - 0.004, y0 + 0.050], [y1 - 0.050, y1 + 0.004]].forEach(function (q) { caixa(fe, xh, xh + d * 0.165, q[0], q[1], -0.016, 0.016, 0.002); });
      torno(fe, [f.h * (L / 2 - dp), 0, 0], "y", 1, [[0, 0], [0.011, 0], [0.011, 0.008], [0, 0.008]], 12);
      caixa(fe, xl, xl - d * 0.085, 0.955, 1.045, -0.014, 0.014, 0.002);
      miolo(a, xl - d * 0.045, 1.0, 0.014, -0.014);
      puxador(a, xl - d * 0.150, 0.80, 1.25, ev / 2, -ev / 2, 0.0125, 0.045);
      caixa(mo, f.h * L / 2, f.h * L / 2 - f.h * 0.30, 0, 0.002, -0.052, 0.052, 0.0008);   /* a tampa da mola, rente ao piso */
      out.push(solido("v" + (i + 1), "Vidro da folha" + f.t, mv, f.parte, vi), solido("bv" + (i + 1), "Borda do vidro" + f.t, BORDA, f.parte, bv), solido("fg" + (i + 1), "Ferragens da folha" + f.t, mf, f.parte, fe), solido("ma" + (i + 1), "Puxador e fechadura" + f.t, mf, f.parte, a));
    });
    out.push(solido("mo", "Mola de piso", mf, "", mo));
    return out;
  }

  /* --------------------------------------------------- PORTA CORTA-FOGO */
  function cortaFogo(p, nf) {
    var L = n(p.Largura, 0.9), H = n(p.Altura, 2.1), ef = n(p.Espessura_folha, 0.05), B = n(p.Batente, 0.05), E = n(p.Espessura_parede, 0.15), s = nf === 2 ? (simnao(p.Abre_para_fora) ? 1 : -1) : sinal(p.Lado_folha), k = sinal(p.Sinal_mao);
    var mb = txtMat(p.Material_batente, "Aço pintado cinza"), mf = txtMat(p.Material_folha, "Aço pintado cinza"), zA = s * E / 2, zB = s * (E / 2 - ef), b = nova(), d = nova(), out, r = ret(-L / 2, L / 2, 0, H), enc = 0.018, zr = E / 2 - ef - 0.004;
    /* batente de chapa dobrada: a aba cobre a borda da parede e o rebaixo recebe a folha */
    quadro(b, r, [[0, E / 2 + 0.002], [B, E / 2 + 0.002], [B, -E / 2 - 0.002], [-enc, -E / 2 - 0.002], [-enc, zr], [0, zr]].map(function (q) { return [q[0], q[1] * s]; }), 3, { semJunta: true });
    out = [solido("be", "Batente de chapa", mb, "", b)];
    var F = nf === 2 ? [{ h: -1, x0: -L / 2 + 0.004, x1: -0.002, parte: "folha_e", t: " esquerda", i: "e" }, { h: 1, x0: 0.002, x1: L / 2 - 0.004, parte: "folha_d", t: " direita", i: "d" }] : [{ h: -k, x0: -L / 2 + 0.004, x1: L / 2 - 0.004, parte: "folha", t: "", i: "o" }];
    F.forEach(function (f) {
      var ch = nova(), a = nova(), xl = f.h < 0 ? f.x1 : f.x0, xh = f.h < 0 ? f.x0 : f.x1, q = -f.h, W = f.x1 - f.x0;
      caixa(ch, f.x0, f.x1, 0.008, H - 0.004, zA, zB, 0.0025);
      if (nf === 2 && f.h < 0) caixa(ch, -0.028, 0.028, 0.008, H - 0.004, zA, zA + s * 0.004, 0.001);   /* mata-junta */
      dobradicas(d, xh, [0.25, H / 2, H - 0.25], zA, s, f.h, 0.010, 0.13);
      if (simnao(p.Barra_antipanico)) {   /* do lado de quem EMPURRA (o oposto ao que a folha abre) */
        var z = zB - s * 0.052, yb = 1.0;
        caixa(a, xl - q * 0.03, xl - q * 0.075, yb - 0.10, yb + 0.10, zB, zB - s * 0.045, 0.004);
        caixa(a, xh + q * 0.05, xh + q * 0.095, yb - 0.045, yb + 0.045, zB, zB - s * 0.045, 0.004);
        tubo(a, [[xl - q * 0.052, yb, zB - s * 0.030], [xl - q * 0.060, yb, z], [xl - q * 0.085, yb, z - s * 0.012], [xh + q * 0.105, yb, z - s * 0.012], [xh + q * 0.082, yb, z], [xh + q * 0.072, yb, zB - s * 0.030]], 0.0125, 0.0125, 12);
        linha(a, [xl - q * 0.085, yb + 0.0125, z - s * 0.012], [xh + q * 0.105, yb + 0.0125, z - s * 0.012]); linha(a, [xl - q * 0.085, yb - 0.0125, z - s * 0.012], [xh + q * 0.105, yb - 0.0125, z - s * 0.012]);
        if (nf === 1 || f.h > 0) meiaMacaneta(a, xl - q * 0.075, 1.0, zA, s, -q);
      } else I.macaneta(a, xl - q * 0.075, 1.05, zA, zB, -q);
      out.push(solido("f" + f.i, "Folha" + f.t, mf, f.parte, ch), solido("ma" + f.i, (simnao(p.Barra_antipanico) ? "Barra antipânico" : "Maçaneta") + f.t, simnao(p.Barra_antipanico) ? "Metal cromado" : CROMADO, f.parte, a));
    });
    out.push(solido("dob0", "Dobradiças", CROMADO, "", d));
    return out;
  }
  /* alavanca só de um lado (a porta com barra tem maçaneta do lado de fora e barra do lado de quem sai) */
  function meiaMacaneta(m, xm, ym, z, d, dir) {
    var R = 0.026;
    torno(m, [xm, ym, z], "z", d, [[0, 0], [R, 0], [R, 0.005], [R - 0.003, 0.008], [0, 0.008]], 20, 2);
    torno(m, [xm, ym, z + d * 0.008], "z", d, [[0.0095, 0], [0.0085, 0.028]], 10);
    tubo(m, [[xm - dir * 0.010, ym, z + d * 0.044], [xm + dir * 0.004, ym, z + d * 0.045], [xm + dir * 0.060, ym, z + d * 0.047], [xm + dir * 0.112, ym, z + d * 0.045], [xm + dir * 0.124, ym, z + d * 0.041]], 0.0065, 0.0095, 8);
  }

  /* ----------------------------------------- JANELA VENEZIANA DE 3 FOLHAS */
  /* de fora para dentro: a veneziana parada, a veneziana que corre e a folha de vidro. Aberta, as duas que correm ficam atrás da parada */
  function janelaVeneziana(p) {
    var L = n(p.Largura, 1.2), H = n(p.Altura, 1), y = n(p.Peitoril, 1.1), M = n(p.Marco, 0.045), E = n(p.Espessura_parede, 0.15), pf = Math.max(0.025, n(p.Perfil_folha, 0.03)) + 0.008, fora = -sinal(p.Lado_folha), k = sinal(p.Sinal_mao);
    var w = 0.036, D = 3 * w, esp = 0.024, li = L - 2 * M, a = nova(), mm = txtMat(p.Material_marco, "Alumínio branco"), mv = txtMat(p.Material_vidro, "Vidro"), y0 = y + M - 0.010, y1 = y + H - M + 0.010, out;
    I.marcoCanais(a, ret(-li / 2, li / 2, y + M, y + H - M), M, D, 3, 4);
    out = [solido("mi", "Marco com trilhos", mm, "", a)];
    function meia(lado) { var xe = lado * (li / 2 + 0.010), xi = -lado * pf / 2; return ret(Math.min(xe, xi), Math.max(xe, xi), y0, y1); }
    folhaDeVidro(out, 1, "Folha 1", "folha1", meia(-k), pf, -fora * w, esp, 0.004, mm, mv);
    [[2, "Folha 2 (veneziana)", "folha2", meia(-k), 0], [3, "Folha 3 (veneziana parada)", "", meia(k), fora * w]].forEach(function (f) {
      var al = nova(), fr = nova(), r = f[3];
      quadroFolha(al, r, pf, f[4], esp); palhetas(al, fr, ret(r.x0 + pf, r.x1 - pf, r.y0 + pf, r.y1 - pf), f[4], esp, fora);
      out.push(solido("v" + f[0], f[1], mm, f[2], al)); fundo(out, "v" + f[0], "da folha " + f[0], mm, f[2], fr);
    });
    var fc = nova(); I.fecho(fc, -k * (li / 2 + 0.010 - pf / 2 - 0.004), y + H / 2, -fora * (w + esp / 2), -fora); out.push(solido("fc", "Fecho", CROMADO, "folha1", fc));
    peitoril(out, p, L, y, E, fora);
    return out;
  }

  /* --------------------------------------- JANELA COM PERSIANA INTEGRADA */
  /* a caixa da persiana em cima, no mesmo marco; as lâminas de alumínio descem por fora do vidro (Persiana_baixada: 0 recolhida, 1 fechada) */
  function janelaIntegrada(p) {
    var L = n(p.Largura, 1.2), H = n(p.Altura, 1.2), y = n(p.Peitoril, 1.1), M = n(p.Marco, 0.045), E = n(p.Espessura_parede, 0.15), pf = Math.max(0.025, n(p.Perfil_folha, 0.03)) + 0.006, s = sinal(p.Lado_folha), fora = -s, k = sinal(p.Sinal_mao), cxp = n(p.Caixa_persiana, 0.17);
    var w = 0.039, D = 3 * w, esp = 0.024, li = L - 2 * M, yt = y + H - cxp, a = nova(), mm = txtMat(p.Material_marco, "Alumínio branco"), mv = txtMat(p.Material_vidro, "Vidro"), mp = txtMat(p.Material_persiana, mm), out;
    I.marcoCanais(a, ret(-li / 2, li / 2, y + M, yt), M, D, 3, 4);
    var cp = nova(); caixa(cp, -L / 2, L / 2, yt + M - 0.001, y + H, -D / 2 - 0.010, D / 2 + 0.010, 0.004);
    [1, -1].forEach(function (d) { linha(cp, [-L / 2 + 0.02, yt + M + 0.018, d * (D / 2 + 0.0102)], [L / 2 - 0.02, yt + M + 0.018, d * (D / 2 + 0.0102)]); });   /* a junta da tampa da caixa */
    out = [solido("mi", "Marco com trilhos", mm, "", a), solido("cp", "Caixa da persiana", mm, "", cp)];
    /* as duas folhas de vidro nos trilhos de dentro; a persiana no de fora */
    [["folha1", -k, -fora * w], ["", k, 0]].forEach(function (c, i) {
      var xe = c[1] * (li / 2 + 0.010), xi = -c[1] * pf / 2;
      folhaDeVidro(out, i + 1, "Folha " + (i + 1), c[0], ret(Math.min(xe, xi), Math.max(xe, xi), y + M - 0.010, yt + 0.010), pf, c[2], esp, 0.004, mm, mv);
    });
    var fc = nova(); I.fecho(fc, 0, y + (H - cxp) / 2, -fora * (w + esp / 2), -fora); out.push(solido("fc", "Fecho", CROMADO, "folha1", fc));
    var fr = Math.max(0, Math.min(1, n(p.Persiana_baixada, 0.3))), hv = yt - y - M, desce = hv * fr;
    if (desce > 0.05) {
      var pe = nova(), zl = fora * w, h = 0.038, q = Math.floor((desce - 0.040) / h), i, yb = yt - desce;
      caixa(pe, -li / 2 + 0.002, li / 2 - 0.002, yb, yb + 0.042, zl - 0.006, zl + 0.006, 0.0015);   /* a terminal */
      for (i = 0; i < q + 1; i++) {
        var yl = yb + 0.042 + i * h, yf = Math.min(yl + h, yt + 0.004); if (yf - yl < 0.004) break;
        prisma(pe, [[yl + 0.0012, zl - fora * 0.004], [yl + 0.0012, zl + fora * 0.002], [yl + (yf - yl) * 0.3, zl + fora * 0.0050], [yl + (yf - yl) * 0.7, zl + fora * 0.0050], [yf, zl + fora * 0.002], [yf, zl - fora * 0.004]], "x", -li / 2 + 0.002, li / 2 - 0.002, { semLinha: true });
        linha(pe, [-li / 2, yl, zl + fora * 0.002], [li / 2, yl, zl + fora * 0.002]);
      }
      out.push(solido("ps", "Persiana", mp, "", pe));
    }
    peitoril(out, p, L, y, E, fora);
    return out;
  }

  /* ------------------------------------------- JANELA MAXIM-AR DE 1 FOLHA */
  function maximAr(p) {
    var L = n(p.Largura, 0.8), H = n(p.Altura, 0.6), y = n(p.Peitoril, 1.5), M = n(p.Marco, 0.035), E = n(p.Espessura_parede, 0.15), pf = Math.max(0.025, n(p.Perfil_folha, 0.035)), s = sinal(p.Lado_folha), D = 0.060, esp = 0.026, zc = s * 0.008;
    var mm = txtMat(p.Material_marco, "Alumínio branco"), mv = txtMat(p.Material_vidro, "Vidro"), a = nova(), bo = nova(), fc = nova(), out, v = ret(-L / 2 + M, L / 2 - M, y + M, y + H - M);
    quadro(a, v, [[0, D / 2], [M, D / 2], [M, -D / 2], [-0.010, -D / 2], [-0.010, -0.0085], [0, -0.0085]].map(function (q) { return [q[0], q[1] * s]; }), 4);
    quadro(bo, v, [[-0.010, -0.0085], [-0.004, -0.0085], [-0.004, -0.0055], [-0.010, -0.0055]].map(function (q) { return [q[0], q[1] * s]; }), 4, { semLinha: true });
    out = [solido("mi", "Marco", mm, "", a), solido("bm", "Borracha do marco", BORRACHA, "", bo)];
    folhaDeVidro(out, 1, "Folha", "folha", ret(v.x0 + 0.002, v.x1 - 0.002, v.y0 + 0.002, v.y1 - 0.002), pf, zc, esp, 0.004, mm, mv);
    /* o fecho de alavanca, no meio da travessa de baixo, do lado de dentro */
    var zi = zc - s * esp / 2, yf = v.y0 + 0.002 + pf / 2;
    caixa(fc, -0.030, 0.030, yf - 0.010, yf + 0.010, zi, zi - s * 0.012, 0.002);
    tubo(fc, [[0, yf, zi - s * 0.010], [0.012, yf + 0.004, zi - s * 0.026], [0.055, yf + 0.010, zi - s * 0.030], [0.080, yf + 0.012, zi - s * 0.028]], 0.0045, 0.007, 8);
    out.push(solido("fc", "Fecho", CROMADO, "folha", fc));
    peitoril(out, p, L, y, E, s);
    return out;
  }

  /* -------------------------------------------------- JANELA DE VIDRO FIXO */
  function vidroFixo(p) {
    var L = n(p.Largura, 1), H = n(p.Altura, 1), y = n(p.Peitoril, 1.1), M = n(p.Marco, 0.035), E = n(p.Espessura_parede, 0.15), D = 0.050, ev = 0.006, fora = -sinal(p.Lado_folha), mm = txtMat(p.Material_marco, "Alumínio preto"), a = nova(), bo = nova(), vi = nova(), out;
    var v = ret(-L / 2 + M, L / 2 - M, y + M, y + H - M), g = 0.0025, bg = 0.014;
    quadro(a, v, barra(0, M, -D / 2, D / 2, 0.0012), 4);
    [1, -1].forEach(function (d) {
      quadro(a, ret(v.x0 + bg, v.x1 - bg, v.y0 + bg, v.y1 - bg), [[0.001, d * (ev / 2 + 0.003)], [bg, d * (ev / 2 + 0.003)], [bg, d * 0.018], [0.004, d * 0.018], [0, d * 0.013]], 4);
      quadro(bo, ret(v.x0 + bg, v.x1 - bg, v.y0 + bg, v.y1 - bg), [[-g, d * ev / 2], [0.004, d * ev / 2], [0.004, d * (ev / 2 + 0.003)], [-g * 0.4, d * (ev / 2 + 0.003)]], 4, { semLinha: true });
    });
    caixa(vi, v.x0, v.x1, v.y0, v.y1, -ev / 2, ev / 2, 0, true);
    out = [solido("mi", "Marco", mm, "", a), solido("v1", "Vidro fixo", txtMat(p.Material_vidro, "Vidro"), "", vi), solido("bo", "Borracha do vidro", BORRACHA, "", bo)];
    if (y > 0.05) peitoril(out, p, L, y, E, fora);
    return out;
  }

  /* ---------------------------------------- JANELA DE ABRIR, DE MADEIRA */
  function abrirMadeira(p) {
    var L = n(p.Largura, 1.2), H = n(p.Altura, 1.2), y = n(p.Peitoril, 1), B = n(p.Batente, 0.045), E = n(p.Espessura_parede, 0.15), ef = n(p.Espessura_folha, 0.035), s = sinal(p.Lado_folha), mod = Math.round(n(p.Modelo_folha, 3));
    var mb = txtMat(p.Material_batente, "Madeira"), mf = txtMat(p.Material_folha, "Madeira"), mv = txtMat(p.Material_vidro, "Vidro"), W = L - 2 * B, zA = s * E / 2, zB = s * (E / 2 - ef), enc = 0.012, zr = E / 2 - ef - 0.003, b = nova(), d = nova(), out;
    var v = ret(-W / 2, W / 2, y + B, y + H - B);
    quadro(b, v, [[0, E / 2], [B, E / 2], [B, -E / 2], [-enc, -E / 2], [-enc, zr], [0, zr]].map(function (q) { return [q[0], q[1] * s]; }), 4, { semJunta: true });
    [1, -1].forEach(function (l) { quadro(b, v, [[0.006, E / 2], [B, E / 2], [B, E / 2 + 0.009], [B - 0.004, E / 2 + 0.012], [0.018, E / 2 + 0.012], [0.008, E / 2 + 0.006], [0.006, E / 2 + 0.004]].map(function (q) { return [q[0], q[1] * l]; }), 4); });
    out = [solido("mi", "Batente e guarnição", mb, "", b)];
    [["1", "esquerda", "folha_e", -1, -W / 2 + 0.003, -0.0015], ["2", "direita", "folha_d", 1, 0.0015, W / 2 - 0.003]].forEach(function (c) {
      var f = nova(), vi = nova(), fe = nova(), r = { x0: c[4], x1: c[5], y0: v.y0 + 0.003, y1: v.y1 - 0.003, z0: zA, z1: zB, fora: s };
      function junta(m) { if (c[3] < 0) caixa(m, -0.016, 0.016, r.y0, r.y1, zA, zA + s * 0.008, 0.002); }   /* mata-junta */
      dobradicas(d, c[3] * (W / 2 - 0.003), [r.y0 + 0.16, r.y1 - 0.16], zA, s, c[3], 0.006, 0.075);
      if (mod === 4) I.folhaDePau(out, p, "f" + c[0], "Folha " + c[1], mf, c[2], r, 4, junta);
      else { quadriculada(f, vi, r); junta(f); out.push(solido("f" + c[0], "Folha " + c[1], mf, c[2], f), solido("v" + c[0], "Vidro da folha " + c[1], mv, c[2], vi)); }
      if (c[3] > 0) {   /* a tarjeta, do lado de dentro */
        var ym = (r.y0 + r.y1) / 2;
        caixa(fe, 0.010, 0.034, ym - 0.045, ym + 0.045, zB, zB - s * 0.004, 0.001); torno(fe, [0.022, ym - 0.040, zB - s * 0.009], "y", 1, [[0, 0], [0.005, 0], [0.005, 0.080], [0, 0.080]], 10); torno(fe, [0.022, ym + 0.010, zB - s * 0.009], "z", -s, [[0.004, 0], [0.004, 0.016], [0.006, 0.017], [0.006, 0.022], [0, 0.022]], 10);
        out.push(solido("fc", "Tarjeta", CROMADO, c[2], fe));
      }
    });
    out.push(solido("dob0", "Dobradiças", CROMADO, "", d));
    peitoril(out, p, L, y, E, s);
    return out;
  }
  /* folha de vidro com travessas: 2 colunas (1 na folha estreita) e quadros de altura parecida com a largura */
  function quadriculada(m, vi, r) {
    var X0 = r.x0, X1 = r.x1, Z0 = Math.min(r.z0, r.z1), Z1 = Math.max(r.z0, r.z1), zc = (Z0 + Z1) / 2, mt = 0.055, tb = 0.075, x0 = X0 + mt, x1 = X1 - mt, y0 = r.y0 + tb, y1 = r.y1 - mt, c = 0.0015, i;
    caixa(m, X0, x0, r.y0, r.y1, Z0, Z1, c); caixa(m, x1, X1, r.y0, r.y1, Z0, Z1, c); caixa(m, x0, x1, r.y0, y0, Z0, Z1, c); caixa(m, x0, x1, y1, r.y1, Z0, Z1, c);
    var col = x1 - x0 > 0.30 ? 2 : 1, lin = Math.max(2, Math.round((y1 - y0) / ((x1 - x0) / col * 1.25))), t = 0.011;
    for (i = 1; i < col; i++) caixa(m, x0 + (x1 - x0) * i / col - t, x0 + (x1 - x0) * i / col + t, y0, y1, zc - 0.013, zc + 0.013, 0.003);
    for (i = 1; i < lin; i++) caixa(m, x0, x1, y0 + (y1 - y0) * i / lin - t, y0 + (y1 - y0) * i / lin + t, zc - 0.0128, zc + 0.0128, 0.003);
    caixa(vi, x0, x1, y0, y1, zc - 0.002, zc + 0.002, 0, true);
  }

  /* --------------------------------------- JANELA DE VIDRO TEMPERADO */
  function janelaTemperada(p, nf) {
    var L = n(p.Largura, 1.2), H = n(p.Altura, 1), y = n(p.Peitoril, 1.1), E = n(p.Espessura_parede, 0.15), ev = n(p.Espessura_vidro, 0.008), s = sinal(p.Lado_folha), k = sinal(p.Sinal_mao), D = 0.052, zt = 0.012, hs = 0.045, hi = 0.024, ul = 0.020;
    var mm = txtMat(p.Material_marco, "Alumínio"), mv = txtMat(p.Material_vidro, "Vidro temperado"), mf = txtMat(p.Material_ferragem, CROMADO), a = nova(), out, y0 = y + 0.012, y1 = y + H - hs + 0.018, F, li = L - 2 * ul;
    /* trilho de cima (capa), guia de baixo com dois canais e o U das laterais */
    prisma(a, [[y + H, -D / 2], [y + H, D / 2], [y + H - hs, D / 2], [y + H - hs, D / 2 - 0.003], [y + H - 0.008, D / 2 - 0.003], [y + H - 0.008, -D / 2 + 0.003], [y + H - hs, -D / 2 + 0.003], [y + H - hs, -D / 2]], "x", -L / 2, L / 2);
    prisma(a, [[y, D / 2], [y, -D / 2], [y + hi, -D / 2], [y + hi, -D / 2 + 0.003], [y + 0.006, -D / 2 + 0.003], [y + 0.006, -0.002], [y + hi, -0.002], [y + hi, 0.002], [y + 0.006, 0.002], [y + 0.006, D / 2 - 0.003], [y + hi, D / 2 - 0.003], [y + hi, D / 2]], "x", -L / 2, L / 2);
    [-1, 1].forEach(function (d) { caixa(a, d * L / 2, d * (L / 2 - 0.004), y + hi, y + H - hs, -D / 2, D / 2, 0.0008); [-1, 1].forEach(function (q) { caixa(a, d * (L / 2 - 0.004), d * (L / 2 - ul), y + hi, y + H - hs, q * D / 2, q * (D / 2 - 0.003), 0.0006); }); });
    out = [solido("mi", "Trilhos e perfis", mm, "", a)];
    if (nf === 4) F = [{ x0: -L / 2 + 0.006, x1: -li / 4 + 0.025, z: -s * zt }, { x0: -li / 4 - 0.025, x1: -0.0015, z: s * zt, parte: "folha2", pega: 1 }, { x0: 0.0015, x1: li / 4 + 0.025, z: s * zt, parte: "folha3", pega: -1 }, { x0: li / 4 - 0.025, x1: L / 2 - 0.006, z: -s * zt }];
    else F = [{ q: -k, z: s * zt, parte: "folha1", pega: -k }, { q: k, z: -s * zt }].map(function (f) { var xe = f.q * (L / 2 - 0.006), xi = -f.q * 0.025; f.x0 = Math.min(xe, xi); f.x1 = Math.max(xe, xi); return f; });
    F.forEach(function (f, i) {
      var vi = nova(), bv = nova(), fe = nova(), pt = f.parte || "";
      chapa(vi, bv, ret(f.x0, f.x1, y0, y1), f.z, ev);
      out.push(solido("v" + (i + 1), "Folha " + (i + 1) + " (vidro)", mv, pt, vi), solido("bv" + (i + 1), "Borda da folha " + (i + 1), BORDA, pt, bv));
      if (!f.pega) return;
      /* o fecho de bater, nas duas faces, na borda que encosta */
      var xb = f.pega > 0 ? f.x1 : f.x0, d = -f.pega, ym = y + H / 2;
      [1, -1].forEach(function (q) { var z = f.z + q * ev / 2; caixa(fe, xb + d * 0.002, xb + d * 0.042, ym - 0.030, ym + 0.030, z, z + q * 0.008, 0.002); torno(fe, [xb + d * 0.022, ym, z + q * 0.008], "z", q, [[0, 0], [0.008, 0], [0.008, 0.003], [0, 0.003]], 12, 1); });
      out.push(solido("fc" + (i + 1), "Fecho da folha " + (i + 1), mf, pt, fe));
    });
    peitoril(out, p, L, y, E, -s);
    return out;
  }

  /* ------------------------------------------------------- a tabela */
  P["ra-porta-pivotante"] = pivotante;
  P["ra-porta-aluminio-vidro"] = function (p) { return portaAluminio(p, "vidro"); };
  P["ra-porta-aluminio-veneziana"] = function (p) { return portaAluminio(p, "veneziana"); };
  P["ra-porta-aluminio-lambril"] = function (p) { return portaAluminio(p, "lambril"); };
  P["ra-porta-correr-3f"] = function (p) { return correr(p, false, 3); };
  P["ra-porta-correr-4f"] = function (p) { return correr(p, false, 4); };
  P["ra-porta-correr-aparente"] = aparente;
  P["ra-porta-vidro-temperado"] = function (p) { return portaTemperada(p, 1); };
  P["ra-porta-vidro-temperado-2f"] = function (p) { return portaTemperada(p, 2); };
  P["ra-porta-corta-fogo"] = function (p) { return cortaFogo(p, 1); };
  P["ra-porta-corta-fogo-2f"] = function (p) { return cortaFogo(p, 2); };
  P["ra-janela-correr-4f"] = function (p) { return correr(p, true, 4); };
  P["ra-janela-veneziana"] = janelaVeneziana;
  P["ra-janela-integrada"] = janelaIntegrada;
  P["ra-janela-maxim-ar"] = maximAr;
  P["ra-janela-vidro-fixo"] = vidroFixo;
  P["ra-janela-abrir-madeira"] = abrirMadeira;
  P["ra-janela-temperado-2f"] = function (p) { return janelaTemperada(p, 2); };
  P["ra-janela-temperado-4f"] = function (p) { return janelaTemperada(p, 4); };

  var EsquadriaModelos = { IDS: ["ra-porta-pivotante", "ra-porta-aluminio-vidro", "ra-porta-aluminio-veneziana", "ra-porta-aluminio-lambril", "ra-porta-correr-3f", "ra-porta-correr-4f", "ra-porta-correr-aparente", "ra-porta-vidro-temperado", "ra-porta-vidro-temperado-2f",
    "ra-porta-corta-fogo", "ra-porta-corta-fogo-2f", "ra-janela-correr-4f", "ra-janela-veneziana", "ra-janela-integrada", "ra-janela-maxim-ar", "ra-janela-vidro-fixo", "ra-janela-abrir-madeira", "ra-janela-temperado-2f", "ra-janela-temperado-4f"] };
  global.EsquadriaModelos = EsquadriaModelos;
  if (typeof module !== "undefined" && module.exports) module.exports = EsquadriaModelos;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
