/* =====================================================================
 * infilumies.js — LEITOR FOTOMÉTRICO IES (IESNA LM-63) E LDT (EULUMDAT) (INF-11, NativBIM Infra). Motor PURO (ES5, Node-testável), sem tela.
 * A pessoa CARREGA o arquivo do fabricante; este módulo não traz nenhuma luminária pronta (luminária "genérica" inventada seria dado falso).
 *   parse(texto, nomeArquivo) -> { ok, formato:"IES"|"LDT", erro?, avisos[], fot }
 *   fot = { formato, nome, tipo:"C", angV:[γ...] (graus a partir do nadir), angH:[C...] (graus, o trecho GUARDADO do arquivo), cd:[...] (lista simples: uma linha por C, nV valores cada), lm (lúmens do arquivo), pot (W, se o arquivo traz), mult, absoluta, simetria }
 *   candela(fot, gama, c) -> cd  (interpolação bilinear, com a simetria do arquivo; fora do intervalo vertical = 0)
 * IES LM-63 (formato lido): linhas de palavra-chave [..]; "TILT=NONE" (ou INCLUDE, que é pulado); depois, em números:
 *   nLâmpadas, lúmens por lâmpada, FATOR MULTIPLICADOR de cd, nV, nH, tipo fotométrico (1 = C, 2 = B, 3 = A), unidades, largura, comprimento, altura,
 *   fator de reator, fator lâmpada-reator, potência de entrada (W); depois os nV ângulos verticais, os nH ângulos horizontais e, para cada ângulo horizontal, nV candelas.
 *   A candela guardada já é multiplicada pelo fator multiplicador. Lúmens por lâmpada = -1 → fotometria ABSOLUTA (cd reais); caso contrário o arquivo diz os lúmens da
 *   lâmpada com que foi medido. SÓ o tipo C (luminária de via) é aceito; B e A ficam recusados com mensagem (sem adaptação inventada).
 *   SIMETRIA pelo primeiro e o último ângulo horizontal: nH = 1 → de revolução; 0..90 → quatro quadrantes; 0..180 → plano 0-180; 90..270 → plano 90-270; 0..360 → sem simetria.
 * EULUMDAT (LDT): linha 2 Ityp, 3 Isym (0 nenhuma, 1 eixo vertical, 2 plano C0-C180, 3 plano C90-C270, 4 os dois), 4 Mc, 6 Ng, 24 fator de conversão, 26 nº de conjuntos de lâmpadas
 *   (6 linhas cada: nº, tipo, fluxo total, cor, IRC, potência), 10 razões diretas, os Mc ângulos C, os Ng ângulos G e as intensidades em cd/1000 lm (× fluxo total/1000 × fator de conversão).
 *   ⚠ O leitor LDT foi conferido com arquivo montado à mão no teste (não com arquivo de fabricante): confira o resultado contra a fotometria do fabricante.
 * CONVENÇÃO DO BIM (ver js/infilumcalc.js): C0 = sentido do eixo (poste do lado esquerdo), C90 = para a pista, γ = ângulo a partir do nadir.
 * Teste: node tools/test-infilumies.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  var MAX_NUM = 40000;

  function numeros(s) {
    var t = txt(s).replace(/[,;]/g, " ").split(/\s+/), out = [], i, v;
    for (i = 0; i < t.length; i++) { if (t[i] === "") continue; v = Number(t[i]); if (!isFinite(v)) return null; out.push(v); }
    return out;
  }
  function simetriaDe(h) {
    if (h.length <= 1) return "revolucao";
    var a = h[0], b = h[h.length - 1];
    if (a === 0 && b === 90) return "quadrantes";
    if (a === 0 && b === 180) return "plano0-180";
    if (a === 90 && b === 270) return "plano90-270";
    return "completa";
  }
  function crescente(v) { for (var i = 1; i < v.length; i++) if (!(v[i] > v[i - 1])) return false; return true; }

  /* ------------------------------------------------------------ IES */
  function parseIES(texto, nome) {
    var linhas = txt(texto).replace(/\r/g, "").split("\n"), i = 0, tilt = null, avisos = [], R = { ok: false, formato: "IES", avisos: avisos };
    for (; i < linhas.length; i++) { var L = linhas[i].trim(); if (/^TILT\s*=/i.test(L)) { tilt = L.replace(/^TILT\s*=\s*/i, "").trim().toUpperCase(); i++; break; } }
    if (tilt == null) { R.erro = "Não achei a linha TILT= (não parece um arquivo IES LM-63)."; return R; }
    var resto = linhas.slice(i).join(" "), N = numeros(resto);
    if (!N) { R.erro = "O arquivo tem texto onde deviam estar números (cabeçalho fotométrico)."; return R; }
    var p = 0;
    if (tilt === "INCLUDE") {
      /* geometria da lâmpada (1), nº de ângulos de tilt, os ângulos, os fatores: pulados (o tilt da lâmpada não entra no cálculo de via) */
      p = 1; var nt = Math.round(N[p++]); if (!(nt >= 0 && nt < 200)) { R.erro = "TILT=INCLUDE com contagem inválida."; return R; }
      p += nt * 2; avisos.push("TILT=INCLUDE: os fatores de tilt da lâmpada foram ignorados.");
    } else if (tilt !== "NONE") { avisos.push("TILT=" + tilt + " (arquivo de tilt externo) não é lido: tratado como NONE."); }
    if (N.length - p < 13) { R.erro = "Cabeçalho fotométrico incompleto."; return R; }
    var nLamp = N[p++], lmLamp = N[p++], mult = N[p++], nV = Math.round(N[p++]), nH = Math.round(N[p++]), tipo = Math.round(N[p++]), un = Math.round(N[p++]);
    p += 3; /* largura, comprimento, altura do luminoso */
    var fBal = N[p++]; p++; var pot = N[p++];
    if (tipo !== 1) { R.erro = "Tipo fotométrico " + tipo + " (" + (tipo === 2 ? "B" : tipo === 3 ? "A" : "?") + "): só o tipo C (luminária de via) é aceito. Peça ao fabricante o arquivo no tipo C."; return R; }
    if (!(nV >= 2 && nV <= 361 && nH >= 1 && nH <= 361)) { R.erro = "Número de ângulos fora do possível (" + nV + " verticais, " + nH + " horizontais)."; return R; }
    if (nV * nH > MAX_NUM) { R.erro = "Matriz grande demais (" + nV * nH + " valores)."; return R; }
    if (!(mult > 0)) { R.erro = "Fator multiplicador de candela inválido."; return R; }
    if (N.length - p < nV + nH + nV * nH) { R.erro = "O arquivo tem menos números que o cabeçalho promete (" + (N.length - p) + " em vez de " + (nV + nH + nV * nH) + ")."; return R; }
    var angV = N.slice(p, p + nV); p += nV; var angH = N.slice(p, p + nH); p += nH;
    if (!crescente(angV) || !crescente(angH)) { R.erro = "Os ângulos não estão em ordem crescente."; return R; }
    if (angV[0] < 0 || angV[nV - 1] > 180 || angH[0] < 0 || angH[nH - 1] > 360) { R.erro = "Ângulo fora de 0..180 (vertical) ou 0..360 (horizontal)."; return R; }
    var fb = fin(fBal) && fBal > 0 ? fBal : 1;
    if (fb !== 1) avisos.push("Fator de balastro " + fb + " do arquivo aplicado às candelas (LM-63): as intensidades já saem multiplicadas por ele.");
    var cd = [], k, v; for (k = 0; k < nV * nH; k++) { v = N[p + k] * mult * fb; if (!(v >= 0)) { R.erro = "Candela negativa ou inválida na posição " + k + "."; return R; } cd.push(r4(v)); }
    var absoluta = lmLamp < 0, lm = absoluta ? null : nLamp * lmLamp;
    if (un === 2) avisos.push("Dimensões do luminoso em metros (unidade 2); não entram no cálculo.");
    if (angV[0] > 0 && angV[0] < 90) avisos.push("O primeiro ângulo vertical é " + angV[0] + "° (não 0°): abaixo dele a intensidade é tomada como 0.");
    R.fot = { formato: "IES", nome: txt(nome).slice(0, 120), tipo: "C", angV: angV, angH: angH, cd: cd, lm: lm, pot: fin(pot) && pot > 0 ? pot : null, mult: mult, fBal: fin(fBal) ? fBal : null, absoluta: absoluta, simetria: simetriaDe(angH) };
    R.ok = true; return R;
  }

  /* ------------------------------------------------------------ LDT */
  function parseLDT(texto, nome) {
    var L = txt(texto).replace(/\r/g, "").split("\n"), avisos = [], R = { ok: false, formato: "LDT", avisos: avisos };
    if (L.length < 30) { R.erro = "Arquivo curto demais para ser EULUMDAT."; return R; }
    function lin(k) { return txt(L[k - 1]).trim(); }
    var ityp = Number(lin(2)), isym = Number(lin(3)), Mc = Math.round(Number(lin(4))), Ng = Math.round(Number(lin(6))), conv = Number(lin(24)), nSets = Math.round(Number(lin(26)));
    if (![ityp, isym, Mc, Ng, conv, nSets].every(fin) || Mc < 1 || Ng < 2 || nSets < 1 || nSets > 20) { R.erro = "Cabeçalho EULUMDAT inválido (linhas 2 a 26)."; return R; }
    var fluxo = 0, pot = 0, p = 26, s, lampadas = 0;
    for (s = 0; s < nSets; s++) { var n1 = Number(lin(p + 1)), fl = Number(lin(p + 3)), w = Number(lin(p + 6)); if (!fin(n1) || !fin(fl) || !fin(w)) { R.erro = "Conjunto de lâmpadas " + (s + 1) + " inválido."; return R; } if (s === 0) { fluxo = fl; pot = w; lampadas = Math.abs(n1); } p += 6; }
    if (nSets > 1) avisos.push("O arquivo tem " + nSets + " conjuntos de lâmpadas: foi usado o fluxo do 1º conjunto, como está no arquivo (sem somar nem multiplicar pelo número de lâmpadas).");
    var N = numeros(L.slice(p).join(" "));
    if (!N) { R.erro = "Texto onde deviam estar números (razões diretas, ângulos ou intensidades)."; return R; }
    var planos = isym === 0 ? Mc : isym === 1 ? 1 : isym === 4 ? Mc / 4 + 1 : Mc / 2 + 1;
    if (planos !== Math.floor(planos)) { R.erro = "Mc = " + Mc + " não combina com a simetria " + isym + "."; return R; }
    var q = 10; /* razões diretas */
    if (N.length < q + Mc + Ng + planos * Ng) { R.erro = "Há menos números que o cabeçalho promete."; return R; }
    var C = N.slice(q, q + Mc), G = N.slice(q + Mc, q + Mc + Ng), I = N.slice(q + Mc + Ng, q + Mc + Ng + planos * Ng);
    var ini = isym === 3 ? Mc / 4 : 0;
    if (isym === 3 && ini !== Math.floor(ini)) { R.erro = "Mc = " + Mc + " não combina com a simetria 3."; return R; }
    var angH = isym === 1 ? [0] : C.slice(ini, ini + planos);
    if (isym !== 1 && angH.length !== planos) { R.erro = "Faltam ângulos C para a simetria " + isym + "."; return R; }
    if (!crescente(G) || !crescente(angH)) { R.erro = "Ângulos fora de ordem."; return R; }
    if (!(fluxo > 0)) { R.erro = "Fluxo luminoso das lâmpadas zero: não dá para converter cd/klm em cd."; return R; }
    var f = fluxo / 1000 * (conv > 0 ? conv : 1), cd = [], k;
    for (k = 0; k < I.length; k++) { if (!(I[k] >= 0)) { R.erro = "Intensidade inválida."; return R; } cd.push(r4(I[k] * f)); }
    if (ityp === 0 || ityp > 3) avisos.push("Tipo de simetria Ityp = " + ityp + " fora de 1 a 3.");
    var ref = isym === 1 ? "revolucao" : isym === 4 ? "quadrantes" : isym === 2 ? "plano0-180" : isym === 3 ? "plano90-270" : "completa";
    R.fot = { formato: "LDT", nome: txt(nome).slice(0, 120), tipo: "C", angV: G, angH: angH, cd: cd, lm: fluxo, pot: pot > 0 ? pot : null, mult: conv > 0 ? conv : 1, fBal: null, absoluta: false, simetria: ref, isym: isym, lampadas: lampadas };
    R.ok = true; return R;
  }

  function parse(texto, nome) {
    var t = txt(texto), n = txt(nome).toLowerCase();
    if (/\.ldt$/.test(n)) return parseLDT(t, nome);
    if (/\.ies$/.test(n) || /^\s*IESNA/i.test(t) || /TILT\s*=/i.test(t)) return parseIES(t, nome);
    return { ok: false, avisos: [], erro: "Formato não reconhecido: use um arquivo .ies (IESNA LM-63) ou .ldt (EULUMDAT)." };
  }

  /* ------------------------------------------------------------ interpolação */
  function dobrar(h, c) {
    var a = h[0], b = h[h.length - 1];
    c = ((c % 360) + 360) % 360;
    if (h.length === 1) return 0;
    if (a === 0 && b === 90) { if (c > 180) c = 360 - c; if (c > 90) c = 180 - c; return c; }
    if (a === 0 && b === 180) { if (c > 180) c = 360 - c; return c; }
    if (a === 90 && b === 270) { if (c < 90 || c > 270) c = (((180 - c) % 360) + 360) % 360; return Math.min(270, Math.max(90, c)); }
    return c;
  }
  function posicao(v, x) {
    var n = v.length, lo = 0, hi = n - 1;
    if (x <= v[0]) return { i: 0, t: 0 };
    if (x >= v[n - 1]) return { i: n - 2 >= 0 ? n - 2 : 0, t: 1 };
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (v[m] <= x) lo = m; else hi = m; }
    return { i: lo, t: (x - v[lo]) / (v[lo + 1] - v[lo]) };
  }
  function candela(fot, gama, c) {
    if (!fot || !arr(fot.angV).length || !arr(fot.cd).length) return 0;
    var V = fot.angV, H = fot.angH, nV = V.length, nH = H.length;
    if (gama < V[0] - 1e-9 || gama > V[nV - 1] + 1e-9) return 0;
    var pv = posicao(V, gama), cc = dobrar(H, c, fot.isym), ph, h0, h1, th;
    function val(ih, iv) { return fot.cd[ih * nV + iv]; }
    if (nH === 1) { h0 = 0; h1 = 0; th = 0; }
    else if (fot.isym === 0 || (fot.isym === undefined && simetriaDe(H) === "completa")) {
      /* sem simetria: o ângulo horizontal é circular (entre o último e o primeiro + 360) */
      var ult = H[nH - 1];
      if (ult < 360 - 1e-9) { if (cc < H[0]) cc += 360; }
      if (ult < 360 - 1e-9 && cc >= ult) { h0 = nH - 1; h1 = 0; th = (cc - ult) / (H[0] + 360 - ult); }
      else { ph = posicao(H, cc); h0 = ph.i; h1 = Math.min(nH - 1, ph.i + 1); th = ph.t; }
    } else {
      ph = posicao(H, Math.min(H[nH - 1], Math.max(H[0], cc))); h0 = ph.i; h1 = Math.min(nH - 1, ph.i + 1); th = ph.t;
    }
    var v0 = val(h0, pv.i) * (1 - pv.t) + val(h0, Math.min(nV - 1, pv.i + 1)) * pv.t, v1 = val(h1, pv.i) * (1 - pv.t) + val(h1, Math.min(nV - 1, pv.i + 1)) * pv.t;
    return v0 * (1 - th) + v1 * th;
  }

  var InfIlumIES = { VERSAO: 1, parse: parse, parseIES: parseIES, parseLDT: parseLDT, candela: candela, dobrar: dobrar, simetriaDe: simetriaDe };
  global.InfIlumIES = InfIlumIES;
  if (typeof module !== "undefined" && module.exports) module.exports = InfIlumIES;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
