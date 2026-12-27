/* alvmapa.js — OS RESULTADOS DA ALVENARIA ESTRUTURAL EM CORES (motor puro, ES5, sem DOM; 27/12/2026).
 *
 * Pedido do Rogério: "quero que no memorial de cálculo, na interface do sistema, tenha abas de simulação de deslocamento, esforços, momento, sobrecarga, vento,
 * mostrando em cores de acordo com os esforços". Este arquivo NÃO calcula parede: lê o resultado do js/alvestrutural.js e abre cada número ao longo da altura e do
 * comprimento. A única conta nova é a do DESLOCAMENTO.
 *
 *   AlvMapa.MODOS                                   → [{ id, nome, un, ops }]
 *   AlvMapa.mapa(E, r, { modo, op, pav, malha })    → { ok, un, min, max, quads, setas, linhas, maior, notas }      (E = entrada do cálculo, r = resultado)
 *   AlvMapa.cena(m, cam)                            → { polis, setas, linhas } já no papel, do fundo para a frente    (cam = { w, h, giro, incl, zoom })
 *   AlvMapa.svg(m, cam)                             → figura para o memorial
 *   AlvMapa.deslocamentos(E, r, caso)               → { niveis, max, limite … }
 *   AlvMapa.estabilidade(r)                         → { ok, gz, passa, casos … } estabilidade global (γz)
 *
 * COMO CADA NÚMERO VARIA
 *   · Carga: na base do trecho vale G + Q do cálculo; subindo, sai o peso da própria parede.
 *   · Momento: a força do vento e do desaprumo entra nas lajes; dentro do pavimento o cortante é constante e M(y) = M(base) − V·y.
 *   · Compressão e tração: valores de cálculo, iguais aos das verificações do memorial na base: N/A ± M·(s − g)/I. A redução por esbeltez não entra (ela é da resistência).
 *   · Deslocamento: as paredes trabalham à flexão (curvatura M/EI, compatível entre elas porque a força foi repartida pela inércia) mais o corte (1,2·V/GA). Laje rígida no plano
 *     dela, com a torção. E = 800 fpk (concreto) ou 600 fpk (cerâmico), Poisson 0,20 e 0,15: Tabela 1 da NBR 16868-1:2020. Seção sem fissura.
 *     ⚠ O limite é o da NBR 16868-1:2020, 10.3.3 (p. 28): H/1700 no topo e Hi/850 entre pavimentos, com o vento frequente (ψ1 = 0,30).
 * Teste: node tools/test-alvmapa.js
 */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function casasDe(v, c) { while (c < 4 && Math.abs(v) * Math.pow(10, c) < 10) c++; return c; }   /* número pequeno ganha casa: "0,01 a 0,01" na escala não diz nada */
  function mm(v) { return br(v * 1000, v > 0 ? casasDe(v * 1000, 1) : 0) + " mm"; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var GF_FAV = 0.9, PSI0V = 0.6, PSI1V = 0.30;

  var MODOS = [
    { id: "uso", nome: "Uso", un: "%", casas: 0, titulo: "Quanto cada parede usa do que resiste" },
    { id: "carga", nome: "Carga", un: "kN/m", casas: 1, titulo: "Carga vertical da parede, sem ponderar" },
    { id: "momento", nome: "Momento", un: "kN·m", casas: 1, titulo: "Momento do vento e do desaprumo na parede", vento: true },
    { id: "cortante", nome: "Cortante", un: "kN", casas: 1, titulo: "Força horizontal que cada parede segura", vento: true },
    { id: "compressao", nome: "Compressão", un: "MPa", casas: 2, titulo: "Compressão de cálculo: carga vertical com o vento", vento: true },
    { id: "tracao", nome: "Tração", un: "MPa", casas: 2, titulo: "Tração de cálculo: onde a parede precisa de ferro na ponta", vento: true },
    { id: "deslocamento", nome: "Deslocamento", un: "mm", casas: 2, titulo: "Quanto o prédio anda com o vento frequente", vento: true },
    { id: "sobrecarga", nome: "Sobrecarga", un: "kN/m²", casas: 1, titulo: "Carga de uso nas lajes" },
    { id: "vento", nome: "Vento", un: "kN/m²", casas: 2, titulo: "Pressão do vento na fachada e a força em cada laje", vento: true }
  ];
  function modo(id) { return MODOS.filter(function (m) { return m.id === id; })[0] || MODOS[0]; }

  function base(r, p) { var n = r.vento && r.vento.niveis; return p > 0 && n && n[p - 1] ? n[p - 1].z : 0; }
  function casoNome(r, i) { var c = r.vento.casos[i]; if (!c) return ""; return "Vento na direção " + c.rot + (r.vento.casos.length > 2 ? (c.sinal > 0 ? ", torção para um lado" : ", torção para o outro") : ""); }
  /* as escolhas do modo: cada caso de vento, ou o pior deles */
  function opcoes(r, id) {
    var m = modo(id), o = []; if (id === "sobrecarga") return [{ id: "laje", nome: "Nas lajes (kN/m²)" }, { id: "parede", nome: "O que chega nas paredes (kN/m)" }];
    if (!m.vento || !r || !r.vento) return o; if (id !== "vento" && id !== "deslocamento") o.push({ id: "pior", nome: "Pior caso" });
    if (id === "vento") arr(r.vento.direcoes).forEach(function (d, i) { o.push({ id: "d" + i, nome: "Direção " + d.rot }); }); else arr(r.vento.casos).forEach(function (c, i) { o.push({ id: "c" + i, nome: casoNome(r, i) }); });
    return o;
  }

  /* ================================================================ ESFORÇOS NUM PONTO DO TRECHO (s ao longo, y a partir do pé) */
  function casosDe(k, op) { if (op && /^c\d+$/.test(op)) return [+op.slice(1)]; return arr(k.Mw).map(function (x, i) { return i; }); }
  function carga(k, y) { return k.G + k.Q - num(k.pesoM2, 0) * y * k.L; }
  function momento(k, y, op) { var m = 0; casosDe(k, op).forEach(function (i) { m = Math.max(m, Math.abs(k.Mw[i] - k.Vw[i] * y) + Math.abs(k.Mdes[i] - k.Vdes[i] * y)); }); return m; }
  function cortante(k, op) { var m = 0; casosDe(k, op).forEach(function (i) { m = Math.max(m, Math.abs(k.Vw[i]) + Math.abs(k.Vdes[i])); }); return m; }
  /* tensões de cálculo em MPa. No pior caso os dois sentidos do vento contam; num caso só, o sentido dele (o momento comprime a ponta para onde a força empurra) */
  /* gm = os coeficientes do cálculo (R.gamas): 1,4 e 1,4, ou 1,35 e 1,5 quando a carga de uso passa de 5 kN/m² (NBR 16868-1, Tabela 7) */
  function tensoes(k, s, y, op, psi0, gm) {
    var GG = num(gm && gm.g, 1.4), GF = num(gm && gm.q, 1.4), A = k.t * k.L, dN = num(k.pesoM2, 0) * y * k.L, braco = (s - k.sec.g) / k.sec.I, um = /^c\d+$/.test(op || ""), c = -1e9, t = -1e9;
    var Nd = GG * (k.Gc - dN) + GF * k.Qc, N3 = GG * (k.Gc - dN) + GF * num(psi0, 0.5) * k.Qc, Nt = GF_FAV * (k.Gt - dN);
    casosDe(k, op).forEach(function (i) {
      var mw = k.Mw[i] - k.Vw[i] * y, md = k.Mdes[i] - k.Vdes[i] * y, aw = um ? mw * braco : Math.abs(mw * braco), ad = um ? (mw * md < 0 ? -md : md) * braco : Math.abs(md * braco);
      c = Math.max(c, Nd / A + GF * (PSI0V * aw + ad), N3 / A + GF * (aw + ad)); t = Math.max(t, (um ? -1 : 1) * GF * (aw + ad) - Nt / A);
    });
    if (c < -1e8) { c = Nd / A; t = -Nt / A; }
    return { c: c / 1000, t: t / 1000 };
  }

  /* ================================================================ DESLOCAMENTO */
  function resolver(K, f) { var M = K.map(function (l, i) { return l.concat([f[i]]); }), n = 3, i, j, k; for (i = 0; i < n; i++) { var p = i; for (j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; if (Math.abs(M[p][i]) < 1e-12) return null; var t = M[i]; M[i] = M[p]; M[p] = t; for (j = 0; j < n; j++) if (j !== i) { var q = M[j][i] / M[i][i]; for (k = i; k <= n; k++) M[j][k] -= q * M[i][k]; } } return M.map(function (l, i2) { return l[n] / l[i2]; }); }
  function elasticidade(mat, b) { var c = mat === "concreto", f = c ? (b.fbk <= 20 ? 800 : (b.fbk <= 24 ? 750 : 700)) : 600, E = f * b.fpk; return { E: E, G: E / (2 * (1 + (c ? 0.20 : 0.15))), coef: f }; }
  function deslocamentos(E, r, caso, fracao) {
    var V = r.vento, fr = fracao == null ? PSI1V : fracao, out = { ok: false, niveis: [], caso: caso, fracao: fr }, O = { x: 0, z: 0 }, n = 0; if (!V || !V.ativo || !V.casos[caso]) { out.motivo = "Vento desligado: não há deslocamento para mostrar."; return out; }
    r.trechos.forEach(function (k) { O.x += k.a.x + k.b.x; O.z += k.a.z + k.b.z; n += 2; }); O.x /= n || 1; O.z /= n || 1; out.O = O;
    var u = [0, 0, 0], g = [0, 0, 0], cs = V.casos[caso];   /* u = (x, z, giro) da laje; g = a inclinação dela, que continua no pavimento de cima */
    out.niveis.push({ z: 0, u: [0, 0, 0] }); out.pav = [];
    for (var p = 0; p < r.pavimentos.length; p++) {
      /* ⚠ 27/12/2026: entram TODAS as paredes de contraventamento. Filtradas pela força, a única parede da outra direção (força zero, no eixo) sumia, a conta não fechava e o caso era pulado */
      var ks = r.trechos.filter(function (k) { return k.pav === p && k.cv !== false; }), el = elasticidade(r.material, r.pavimentos[p].bloco), h = V.niveis[p].z - base(r, p), K = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], fM = [0, 0, 0], fV = [0, 0, 0], F = 0, corte = 0;
      ks.forEach(function (k) {
        var c = (k.b.x - k.a.x) / k.L, s = (k.b.z - k.a.z) / k.L, B = [c, s, ((k.a.x + k.b.x) / 2 - O.x) * s - ((k.a.z + k.b.z) / 2 - O.z) * c];
        for (var a = 0; a < 3; a++) { for (var b = 0; b < 3; b++) K[a][b] += k.sec.I * B[a] * B[b]; fM[a] += B[a] * k.Mw[caso]; fV[a] += B[a] * k.Vw[caso]; }
        corte += k.Vw[caso] * k.Vw[caso] / (k.t * k.L);
      });
      V.niveis.forEach(function (nv) { if (nv.pav >= p) F += nv.dir[cs.dir].F; });
      var EI = el.E * 1000, k0 = resolver(K, fM), kV = resolver(K, fV); if (!k0 || !kV || !(F > 0)) { out.motivo = "Faltam paredes de contraventamento para calcular o deslocamento."; return out; }
      /* corte: 1,2·V·h/(G·A). ⚠ 27/12/2026: faltava o h, e o andar saía até metade do que anda */
      var dc = 1.2 * corte * h / (el.G * 1000) / F * fr, d0 = [dc * cs.u.x, dc * cs.u.z, 0], u0 = u.slice(), g0 = g.slice(); k0 = k0.map(function (v) { return v / EI * fr; }); kV = kV.map(function (v) { return v / EI * fr; });
      out.pav.push({ u0: u0, g0: g0, k0: k0, kV: kV, d0: d0, h: h, E: el.E, coef: el.coef });
      u = u0.map(function (v, i) { return v + g0[i] * h + k0[i] * h * h / 2 - kV[i] * h * h * h / 6 + d0[i]; }); g = g0.map(function (v, i) { return v + k0[i] * h - kV[i] * h * h / 2; });
      out.niveis.push({ z: V.niveis[p].z, u: u.slice() });
    }
    out.em = function (pv, y, x, z) { var q = out.pav[pv], a = [0, 1, 2].map(function (i) { return q.u0[i] + q.g0[i] * y + q.k0[i] * y * y / 2 - q.kV[i] * y * y * y / 6 + q.d0[i] * Math.min(1, y / q.h); }); return { x: a[0] - (z - O.z) * a[2], z: a[1] + (x - O.x) * a[2] }; };
    /* o maior, medido nas pontas das paredes de cada laje; entre pavimentos, no mesmo ponto da planta */
    out.max = 0; out.entre = 0; out.usoEntre = 0;
    r.trechos.forEach(function (k) { [k.a, k.b].forEach(function (q) { var h2 = out.pav[k.pav].h, a = out.em(k.pav, 0, q.x, q.z), b = out.em(k.pav, h2, q.x, q.z), m = Math.sqrt(b.x * b.x + b.z * b.z), e = Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.z - a.z) * (b.z - a.z)); out.max = Math.max(out.max, m); if (e / (h2 / 850) > out.usoEntre) { out.usoEntre = e / (h2 / 850); out.entre = e; out.hEntre = h2; } }); });
    out.H = V.niveis[V.niveis.length - 1].z; out.limite = out.H / 1700; out.passa = out.max <= out.limite + 1e-12 && out.usoEntre <= 1 + 1e-9; out.ok = true; return out;
  }
  /* o caso de vento que mais desloca. Um caso que não deu para calcular nunca vira "passa": fica `incompleto`, com o motivo */
  function piorDesloc(E, r) {
    var m = null, falta = null; arr(r.vento && r.vento.casos).forEach(function (c, i) { var d = deslocamentos(E, r, i); if (!d.ok) { falta = falta || d.motivo; return; } if (!m || d.max > m.max) m = d; });
    if (m && falta) { m.passa = false; m.incompleto = falta; } return m;
  }

  /* ================================================================ ESTABILIDADE GLOBAL (NBR 16868-1:2020, 9.1.3, p. 25; γz da NBR 6118:2023, 15.5.3)
   * O prédio inclina com o vento, a carga vertical sai do lugar e cria um momento a mais (ΔM). A norma aceita efeito de 2ª ordem de até 10% do de 1ª. γz = 1/(1 − ΔM/M)
   * e o efeito de 2ª ordem é γz − 1, então o critério é γz ≤ 1,1, que dá ΔM/M ≤ 0,0909. ⚠ 27/12/2026: comparava ΔM/M com 0,10 e deixava passar γz de 1,111.
   * · rigidez de 0,8·E·I nas paredes (9.1.4 b), aplicada também ao corte: a favor da segurança;
   * · ΔM/M não depende da força do vento (as duas partes crescem juntas), então governa a combinação com mais carga: permanente e uso inteiros, majorados com os γ da combinação (r.gamas);
   * · o peso de cada pavimento, com as paredes dele, entra na laje de cima dele, que é a que mais anda: a favor da segurança;
   * · caso de vento que não deu para calcular = estabilidade não conferida, nunca "passa". */
  var RIG_GLOBAL = 0.8, GZ_LIM = 1.1;
  function estabilidade(r) {
    var V = r.vento, gm = r.gamas || {}, GG = num(gm.g, 1.4), GQ = num(gm.q, 1.4), nP = r.pavimentos.length, out = { ok: false, casos: [], limite: 1 - 1 / GZ_LIM, gzLimite: GZ_LIM, rigidez: RIG_GLOBAL, gamas: { g: GG, q: GQ }, pavimentos: nP };
    if (!V || !V.ativo) { out.motivo = "Vento desligado: ligue o vento para conferir a estabilidade global."; return out; }
    var N = [], i, falta = null; for (i = 0; i <= nP; i++) N.push(0); r.trechos.forEach(function (k) { N[k.pav] += GG * k.G + GQ * k.Q; });
    out.P = r.pavimentos.map(function (p, j) { return N[j] - N[j + 1]; });
    V.casos.forEach(function (cs, c) {
      var d = deslocamentos(null, r, c, 1); if (!d.ok) { falta = falta || d.motivo; return; }
      /* Mp = o da platibanda, que as paredes também recebem: sem ele o memorial mostrava dois momentos do vento */
      var M = 0, dM = 0; V.niveis.forEach(function (nv) { M += nv.dir[cs.dir].F * nv.z + num(nv.dir[cs.dir].Mp, 0); }); M *= GQ;
      for (var p = 0; p < nP; p++) {
        var s = 0, u = 0; r.trechos.forEach(function (k) { if (k.pav !== p) return; var q = d.em(p, d.pav[p].h, (k.a.x + k.b.x) / 2, (k.a.z + k.b.z) / 2), g = k.G + k.Q; u += g * Math.abs(q.x * cs.u.x + q.z * cs.u.z); s += g; });
        dM += out.P[p] * (s > 0 ? u / s : 0) * GQ / RIG_GLOBAL;
      }
      var x = M > 0 ? dM / M : 0; out.casos.push({ caso: c, dir: cs.dir, M: M, dM: dM, rel: x, gz: x < 1 ? 1 / (1 - x) : Infinity });
    });
    if (falta || !out.casos.length) { out.motivo = falta || "Nenhuma direção de vento para conferir."; return out; }
    out.pior = out.casos.reduce(function (a, b) { return b.rel > a.rel ? b : a; }); out.gz = out.pior.gz; out.rel = out.pior.rel; out.segunda = out.gz - 1; out.passa = out.gz <= GZ_LIM + 1e-9; out.ok = true; return out;
  }

  /* ================================================================ O MAPA */
  function mapa(E, r, o) {
    o = o || {}; var M = modo(o.modo), op = o.op || (opcoes(r, M.id)[0] || {}).id || "", passo = o.malha || 0.35, out = { ok: false, modo: M.id, nome: M.nome, titulo: M.titulo, un: M.un, casas: M.casas, op: op, quads: [], setas: [], linhas: [], notas: [], maior: null };
    if (!E || !r || !arr(r.trechos).length) { out.motivo = "Calcule primeiro."; return out; }
    if (M.vento && !r.vento.ativo && (M.id === "vento" || M.id === "deslocamento")) { out.motivo = "O vento está desligado nos dados. Ligue o vento, informe a velocidade V0 e calcule de novo."; return out; }
    var so = o.pav == null || o.pav === "" ? null : +o.pav, D = null, amp = 0, vmax = -1e9, vmin = 1e9;
    if (M.id === "deslocamento") { D = deslocamentos(E, r, /^c\d+$/.test(op) ? +op.slice(1) : 0); if (!D.ok) { out.motivo = D.motivo; return out; } amp = D.max > 0 ? 0.07 * Math.max(D.H, 3) / D.max : 0; out.desloc = D; out.amplia = amp; }
    function pt(pv, x, y, z) { var q = [x, base(r, pv) + y, z]; if (D) { var d = D.em(pv, y, x, z); q[0] += d.x * amp; q[2] += d.z * amp; } return q; }
    function quad(p, v, k) { if (v != null) { if (v > vmax) { vmax = v; } if (v < vmin) vmin = v; if (!out.maior || v > out.maior.v) out.maior = { v: v, nome: k.nome, pav: k.pav, parede: k.parede }; } out.quads.push({ p: p, v: v, nome: k.nome, pav: k.pav, parede: k.parede, laje: !!k.laje }); }
    /* vento: a fachada que ele encontra. Vem sempre do lado que a vista de abertura mostra (o vento age nos dois sentidos, e atrás da casa a cor não aparecia) */
    var vu = null, vf = 1e9; if (M.id === "vento") { vu = r.vento.direcoes[+String(op).slice(1) || 0].u; if (0.82 * vu.z - 0.57 * vu.x > 0) vu = { x: -vu.x, z: -vu.z }; r.trechos.forEach(function (k) { if ((so == null || k.pav === so) && noVento(k)) vf = Math.min(vf, fr(k)); }); }
    function fr(k) { return (k.a.x + k.b.x) / 2 * vu.x + (k.a.z + k.b.z) / 2 * vu.z; }
    function noVento(k) { return Math.abs((k.b.x - k.a.x) * vu.x + (k.b.z - k.a.z) * vu.z) < 0.3 * k.L; }
    var laje = M.id === "sobrecarga" && op !== "parede"; if (M.id === "sobrecarga" && !laje) { out.un = "kN/m"; out.titulo = "Carga de uso que chega em cada parede"; }
    r.trechos.forEach(function (k) {
      if (so != null && k.pav !== so) return; var c = (k.b.x - k.a.x) / k.L, s = (k.b.z - k.a.z) / k.L, varia = M.id === "compressao" || M.id === "tracao", nx = varia ? Math.max(2, Math.min(24, Math.round(k.L / passo))) : Math.max(1, Math.min(12, Math.round(k.L / 0.8))), ny = M.id === "uso" || M.id === "cortante" || M.id === "sobrecarga" || M.id === "vento" ? 1 : Math.max(3, Math.min(8, Math.round(k.H / passo))), i, j, hT = r.vento.niveis[k.pav] ? r.vento.niveis[k.pav].z - base(r, k.pav) : k.H;   /* a fileira de cima vai até o pé do andar seguinte: sem isso a espessura da laje abria uma fresta */
      if (laje) { out.linhas.push([pt(k.pav, k.a.x, 0, k.a.z), pt(k.pav, k.b.x, 0, k.b.z), pt(k.pav, k.b.x, hT, k.b.z), pt(k.pav, k.a.x, hT, k.a.z)]); return; }   /* nas lajes, a parede é só contorno: cheia, ela tampava as de baixo */
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
        var s0 = k.L * i / nx, s1 = k.L * (i + 1) / nx, y0 = k.H * j / ny, y1 = j === ny - 1 ? hT : k.H * (j + 1) / ny, sm = (s0 + s1) / 2, ym = (y0 + y1) / 2, v = null;
        /* na fileira do pé e nas pontas mostra o valor da borda, que é o maior e o que o memorial verifica */
        if (j === 0) ym = 0; if (i === 0) sm = 0; if (i === nx - 1) sm = k.L;
        if (M.id === "uso") v = 100 * (k.graute ? k.usoG : k.uso); else if (M.id === "carga") v = carga(k, ym) / k.L; else if (M.id === "momento") v = momento(k, ym, op); else if (M.id === "cortante") v = cortante(k, op);
        else if (varia) { var tt = tensoes(k, sm, ym, op, r.psi0, r.gamas); v = M.id === "compressao" ? Math.max(0, tt.c) : Math.max(0, tt.t); } else if (D) { var dd = D.em(k.pav, j === ny - 1 ? hT : (y0 + y1) / 2, k.a.x + c * sm, k.a.z + s * sm); v = 1000 * Math.sqrt(dd.x * dd.x + dd.z * dd.z); }
        else if (M.id === "sobrecarga") v = k.Q / k.L; else if (M.id === "vento") { var nv = r.vento.niveis[k.pav], dv = nv && nv.dir[+String(op).slice(1) || 0]; v = dv && noVento(k) && fr(k) < vf + 0.4 ? dv.q * r.vento.ca : null; }
        quad([pt(k.pav, k.a.x + c * s0, y0, k.a.z + s * s0), pt(k.pav, k.a.x + c * s1, y0, k.a.z + s * s1), pt(k.pav, k.a.x + c * s1, y1, k.a.z + s * s1), pt(k.pav, k.a.x + c * s0, y1, k.a.z + s * s0)], v, k);
      }
    });
    /* peitoril e verga: sem cor de resultado, só para a parede não parecer rasgada */
    arr(laje ? [] : E.paredes).forEach(function (w) {
      if (so != null && w.pav !== so || !r.pavimentos[w.pav]) return; var L = Math.sqrt((w.b.x - w.a.x) * (w.b.x - w.a.x) + (w.b.z - w.a.z) * (w.b.z - w.a.z)), c = (w.b.x - w.a.x) / L, s = (w.b.z - w.a.z) / L, H = r.vento.niveis[w.pav].z - base(r, w.pav);
      arr(w.vaos).forEach(function (v) { [[0, num(v.y0, 0)], [num(v.y1, 0), H]].forEach(function (f) { if (f[1] - f[0] < 0.02) return; quad([pt(w.pav, w.a.x + c * v.x0, f[0], w.a.z + s * v.x0), pt(w.pav, w.a.x + c * v.x1, f[0], w.a.z + s * v.x1), pt(w.pav, w.a.x + c * v.x1, f[1], w.a.z + s * v.x1), pt(w.pav, w.a.x + c * v.x0, f[1], w.a.z + s * v.x0)], null, { nome: w.nome || w.id, pav: w.pav, parede: w.id }); }); });
    });
    arr(E.lajes).forEach(function (l) {
      if (so != null && l.pav !== so || !r.vento.niveis[l.pav]) return; var h = r.vento.niveis[l.pav].z - base(r, l.pav), P = arr(l.contorno).map(function (q) { return pt(l.pav, q.x, h, q.z); }); if (P.length < 3) return;
      if (laje) quad(P, l.q, { nome: l.nome || l.id, pav: l.pav, parede: null, laje: true }); else out.linhas.push(P);
    });
    if (M.id === "vento") {
      var di = +String(op).slice(1) || 0, u = vu, tam = Math.max.apply(null, r.vento.niveis.map(function (n) { return n.dir[di].F; })) || 1;
      r.vento.niveis.forEach(function (n) { if (so != null && n.pav !== so) return; var d = n.dir[di], u0 = r.vento.direcoes[di].u, x = u0.x * d.f - u0.z * d.l, z = u0.z * d.f + u0.x * d.l, meio = r.vento.direcoes[di].profundidade / 2 + 0.3, L = 0.8 + 1.6 * d.F / tam; out.setas.push({ de: [x - u.x * (meio + L), n.z, z - u.z * (meio + L)], ate: [x - u.x * meio, n.z, z - u.z * meio], texto: br(d.F, 1) + " kN" }); });
    }
    if (vmax < -1e8) { out.motivo = laje ? "Não há laje com carga neste pavimento." : "Nada para mostrar."; return out; }
    out.min = 0;   /* sempre do zero: começar no menor valor pintava de azul e vermelho duas pressões quase iguais */ out.max = M.id === "uso" ? 100 : vmax; if (M.id === "tracao") out.max = Math.max(out.max, 0.1);   /* sem tração a escala não some: 0,1 MPa é a menor resistência de junta da tabela */ if (out.max < 1e-9) out.max = 1; out.vmax = vmax; out.vmin = vmin; if (M.casas) out.casas = casasDe(out.max, M.casas);
    var N = out.notas, pn = out.maior && r.pavimentos[out.maior.pav] ? r.pavimentos[out.maior.pav].nome : "";
    if (out.maior && vmax > 0) N.push("Maior: " + br(vmax, out.casas) + " " + out.un + (out.maior.nome ? ", " + (laje ? "laje " : "parede ") + out.maior.nome + ", " + pn : "") + ".");
    if (M.id === "tracao" && !(vmax > 0)) N.push("Nenhuma parede fica tracionada neste caso.");
    if (M.id === "tracao" && vmax > 0) { var fer = r.trechos.filter(function (k) { return k.tracao && k.tracao.As > 0; }).length; N.push(fer ? fer + (fer > 1 ? " trechos precisam" : " trecho precisa") + " de ferro na ponta: a bitola está na tabela de paredes." : "A junta aguenta essa tração: não precisa de ferro."); }
    if (D) { N.push("Topo: " + mm(D.max) + "; limite H/1700 = " + mm(D.limite) + ". Entre pavimentos: " + mm(D.entre) + "; limite Hi/850 = " + mm(D.hEntre / 850) + ". " + (D.passa ? "Passa." : "Não passa.")); N.push("Vento frequente, 30% do vento de projeto; limites da NBR 16868-1:2020, 10.3.3. Desenho deformado ampliado " + br(amp, 0) + " vezes. Parede sem fissura, E = " + D.pav[0].coef + " fpk.");
      var EG = r.estabilidade; if (EG && EG.ok) N.push("Estabilidade global: γz " + (isFinite(EG.gz) ? "= " + br(EG.gz, 3) : "sem valor, a estrutura tomba") + ", limite 1,10. A carga vertical fora do lugar soma " + (isFinite(EG.gz) ? br(EG.segunda * 100, 1) : "mais de 100") + "% ao efeito do vento; a norma aceita 10%. " + (EG.passa ? "Passa." : "Não passa.") + (EG.pavimentos < 4 ? " Com menos de quatro pavimentos o γz é só um indicador." : ""));
      else if (EG) N.push("Estabilidade global não conferida: " + (EG.motivo || "faltam dados")); }
    if (M.id === "vento") N.push("Pressão dinâmica vezes o coeficiente de arrasto " + br(r.vento.ca, 2) + ". A seta é a força que entra em cada laje. O vento age também pelo lado oposto, com a mesma força.");
    if (M.id === "compressao") N.push("Valor de cálculo, antes da redução por esbeltez.");
    out.ok = true; return out;
  }

  /* ================================================================ CORES E PAPEL */
  var RAMPA = [[0, 43, 95, 217], [0.25, 34, 184, 201], [0.5, 70, 190, 96], [0.75, 242, 194, 48], [1, 215, 48, 31]], NEUTRO = "#c9ced6", PASSOU = "#7a0f3c";
  function cor(v, m) { if (v == null) return NEUTRO; if (m.modo === "uso" && v > 100.0001) return PASSOU; var t = Math.max(0, Math.min(1, (v - m.min) / ((m.max - m.min) || 1))), i = 1; while (i < RAMPA.length - 1 && t > RAMPA[i][0]) i++; var a = RAMPA[i - 1], b = RAMPA[i], f = (t - a[0]) / (b[0] - a[0]); return "#" + [1, 2, 3].map(function (q) { return ("0" + Math.round(a[q] + (b[q] - a[q]) * f).toString(16)).slice(-2); }).join(""); }
  function sombra(c, f) { return "#" + [1, 3, 5].map(function (i) { return ("0" + Math.max(0, Math.min(255, Math.round(parseInt(c.substr(i, 2), 16) * f))).toString(16)).slice(-2); }).join(""); }
  function cena(m, cam) {
    var g = num(cam.giro, -35) * Math.PI / 180, e = num(cam.incl, 28) * Math.PI / 180, W = cam.w, H = cam.h, cg = Math.cos(g), sg = Math.sin(g), ce = Math.cos(e), se = Math.sin(e), x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    function P(q) { var a = q[0] * cg - q[2] * sg, b = q[0] * sg + q[2] * cg; return [a, -(q[1] * ce) + b * se, b * ce + q[1] * se]; }   /* x do papel, y do papel, perto (maior = mais na frente) */
    function cresce(p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    var qs = m.quads.map(function (q) { var l = q.p.map(P), s = 0; l.forEach(function (p) { cresce(p); s += p[2]; }); var dx = q.p[1][0] - q.p[0][0], dz = q.p[1][2] - q.p[0][2], n = Math.sqrt(dx * dx + dz * dz) || 1; return { l: l, d: s / l.length + (q.laje ? 0.01 : 0), q: q, luz: q.laje ? 1 : 0.86 + 0.14 * Math.abs((dx * cg - dz * sg) / n) }; });
    var ls = m.linhas.map(function (l) { return l.map(function (q) { var p = P(q); cresce(p); return p; }); }), st = m.setas.map(function (s) { var a = P(s.de), b = P(s.ate); cresce(a); cresce(b); return { a: a, b: b, texto: s.texto }; });
    var mg = num(cam.margem, 26), k = Math.min((W - 2 * mg) / Math.max(0.1, x1 - x0), (H - 2 * mg) / Math.max(0.1, y1 - y0)) * num(cam.zoom, 1), ox = W / 2 - (x0 + x1) / 2 * k + num(cam.dx, 0), oy = H / 2 - (y0 + y1) / 2 * k + num(cam.dy, 0);
    function T(p) { return [ox + p[0] * k, oy + p[1] * k]; }
    qs.sort(function (a, b) { return a.d - b.d; });
    return { k: k, polis: qs.map(function (q) { return { pts: q.l.map(T), cor: sombra(cor(q.q.v, m), q.luz), q: q.q }; }), linhas: ls.map(function (l) { return l.map(T); }), setas: st.map(function (s) { return { a: T(s.a), b: T(s.b), texto: s.texto }; }) };
  }
  function noPonto(c, x, y) { for (var i = c.polis.length - 1; i >= 0; i--) { var P = c.polis[i].pts, d = false; for (var a = 0, b = P.length - 1; a < P.length; b = a++) if ((P[a][1] > y) !== (P[b][1] > y) && x < (P[b][0] - P[a][0]) * (y - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0]) d = !d; if (d) return c.polis[i].q; } return null; }
  function marcas(m, n) { var o = []; for (var i = 0; i <= (n || 5); i++) o.push(m.min + (m.max - m.min) * i / (n || 5)); return o; }
  function svg(m, cam) {
    var W = cam.w, H = cam.h, c = cena(m, { w: W - 74, h: H, giro: cam.giro, incl: cam.incl, margem: cam.margem }), s = [], f = function (v) { return Math.round(v * 10) / 10; };
    c.linhas.forEach(function (l) { s.push('<polygon points="' + l.map(function (p) { return f(p[0]) + "," + f(p[1]); }).join(" ") + '" fill="none" stroke="#9aa3b0" stroke-width=".6"/>'); });
    c.polis.forEach(function (p) { s.push('<polygon points="' + p.pts.map(function (q) { return f(q[0]) + "," + f(q[1]); }).join(" ") + '" fill="' + p.cor + '" stroke="' + p.cor + '" stroke-width=".5"/>'); });
    c.setas.forEach(function (q) { var dx = q.b[0] - q.a[0], dy = q.b[1] - q.a[1], n = Math.sqrt(dx * dx + dy * dy) || 1; dx /= n; dy /= n; s.push('<path d="M' + f(q.a[0]) + " " + f(q.a[1]) + "L" + f(q.b[0]) + " " + f(q.b[1]) + "M" + f(q.b[0] - 7 * dx - 3.5 * dy) + " " + f(q.b[1] - 7 * dy + 3.5 * dx) + "L" + f(q.b[0]) + " " + f(q.b[1]) + "L" + f(q.b[0] - 7 * dx + 3.5 * dy) + " " + f(q.b[1] - 7 * dy - 3.5 * dx) + '" fill="none" stroke="#0D1420" stroke-width="1.6"/><text x="' + f(q.a[0]) + '" y="' + f(q.a[1] - 5) + '" font-size="10" text-anchor="middle" fill="#0D1420">' + esc(q.texto) + "</text>"); });
    var lx = W - 66, ly = 24, lh = H - 48, n = 24, i; for (i = 0; i < n; i++) s.push('<rect x="' + lx + '" y="' + f(ly + lh * i / n) + '" width="12" height="' + f(lh / n + 0.4) + '" fill="' + cor(m.max - (m.max - m.min) * (i + 0.5) / n, m) + '"/>');
    marcas(m).forEach(function (v, j) { s.push('<text x="' + (lx + 16) + '" y="' + f(ly + lh * (1 - j / 5) + 3) + '" font-size="9.5" fill="#0D1420">' + br(v, m.casas) + "</text>"); }); s.push('<text x="' + lx + '" y="14" font-size="9.5" fill="#0D1420">' + esc(m.un) + "</text>");
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="100%" font-family="Arial,Helvetica,sans-serif" data-alvmapa="' + m.modo + '">' + s.join("") + "</svg>";
  }

  var AlvMapa = { MODOS: MODOS, modo: modo, opcoes: opcoes, mapa: mapa, cena: cena, svg: svg, cor: cor, marcas: marcas, noPonto: noPonto, deslocamentos: deslocamentos, estabilidade: estabilidade, piorDesloc: piorDesloc, elasticidade: elasticidade, carga: carga, momento: momento, cortante: cortante, tensoes: tensoes, PSI1V: PSI1V };
  global.AlvMapa = AlvMapa;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvMapa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
