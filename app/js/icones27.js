/* =====================================================================
 * icones27.js — OS DESENHOS DA FAMÍLIA ÚNICA "NativBIM" (29/12/2026, pedido 263, docs/ICONES-BIM.md)
 *
 * Por que existe: a fita misturava três famílias (peça isométrica colorida sobre base azul em 32 px, miúdo de sete cores em 16 e o
 * traço v2), cada uma com um peso. O dono do produto: "o ícone está desproporcional à escrita; se exageramos nas cores, padronizar".
 * Agora é UMA família só: volume branco-azulado e UM destaque, na cor da disciplina, que mostra o que a ferramenta faz ou toca.
 *
 * Quem monta o <svg> e escolhe o desenho de cada comando é o js/iconesbim.js; as cores dos dois temas estão em css/bim-icones.css.
 *
 * COMO SE ESCREVE: "camada:caminhos;caminhos|camada:…", pintado na ordem. Caminho SVG começando por M, ou "c cx cy r".
 *   corpo (no tema claro ganha contorno grafite):  a cima · b principal · c sombra   e no acento  j claro · k principal · K sombra
 *   sem contorno:  v vão · s tinta · S tinta fraca · e tinta de acento · E acento forte · y amarelo · Y sua sombra · r vermelho · g verde
 *   linha:  l 2 px · t 1 px, seguida da cor (nada = tinta, S, e, E, r, y, g) e de "d" se tracejada
 *   "h" no fim (yh, eh, ah): abre um respiro da cor da fita em volta, para o selo não grudar no corpo.
 * ⚠ REGRAS (tools/test-iconesbim.js reprova quem quebrar): um destaque por ícone; verde só no que vai ser criado, no que o programa
 *   faz sozinho e em concluir; amarelo só em editar; vermelho só em apagar/cancelar/conflito; de 35 % a 60 % da caixa pintada; nada fora da grade.
 * ⚠ Na grade 32, reta em coordenada PAR: o desenho serve também ao de 16 (metade exata, continua nítido) quando não há um próprio.
 * Desenho próprio: nada copiado, recortado nem vetorizado de programa nenhum.
 * ===================================================================== */
(function (global) {
  "use strict";
  function j() { return Array.prototype.join.call(arguments, "|"); }
  function n5(v) { return Math.round(v * 2) / 2; }
  /* dimétrica 2:1 (cada 2 px para o lado, 1 para baixo): a inclinação que a tela desenha sem serrilhado torto */
  function iso(ox, oy, s) { s = s || 2; return function (x, y, z) { return n5(ox + (x - y) * s) + " " + n5(oy + (x + y) * s / 2 - (z || 0) * s); }; }
  function pol(P, pts) { var d = "M", i; for (i = 0; i < pts.length; i++) d += (i ? "L" : "") + P(pts[i][0], pts[i][1], pts[i][2]); return d + "z"; }
  var N = ["a", "b", "c"], A = ["j", "k", "K"], W = ["b", "c", "v"];
  /* caixa de três faces: cima, esquerda (y maior), direita (x maior) */
  function bx(P, x, y, z, a, b, h, t) {
    var X = x + a, Y = y + b, Z = z + h; t = t || N;
    return j(t[1] + ":" + pol(P, [[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]]), t[2] + ":" + pol(P, [[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]]), t[0] + ":" + pol(P, [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]]));
  }
  function chao(P, x, y, z, a, b, cor) { return cor + ":" + pol(P, [[x, y, z], [x + a, y, z], [x + a, y + b, z], [x, y + b, z]]); }
  /* linhas numa face: lista de pares de pontos */
  function riscos(P, cor, ls) { var d = "", i; for (i = 0; i < ls.length; i++) d += "M" + P(ls[i][0], ls[i][1], ls[i][2]) + "L" + P(ls[i][3], ls[i][4], ls[i][5]); return cor + ":" + d; }
  function R(x, y, w, h) { return "M" + x + " " + y + "h" + w + "v" + h + "h" + (-w) + "z"; }
  function rs() { var d = "", i; for (i = 0; i < arguments.length; i++) d += R.apply(null, arguments[i]); return d; }
  function doc(x, y, w, h, f) { f = f || 6; return "a:M" + x + " " + y + "h" + (w - f) + "l" + f + " " + f + "v" + (h - f) + "h" + (-w) + "z|c:M" + (x + w - f) + " " + y + "l" + f + " " + f + "h" + (-f) + "z"; }
  function textoLinhas(x, y, w, n, p) { var a = [], i; for (i = 0; i < n; i++) a.push(R(x, y + i * (p || 4), i === n - 1 && n > 1 ? Math.round(w * .3) * 2 : w, 2)); return "v:" + a.join(""); }
  function folha(x, y, w, h) { return "a:" + R(x, y, w, h) + "|c:" + R(x + w - 10, y + h - 8, 8, 6); }

  /* ---- selos: sempre no canto de baixo à direita, do mesmo tamanho ---- */
  var S = {
    mais: "gh:M22 18h4v4h4v4h-4v4h-4v-4h-4v-4h4z",
    auto: "gh:M23 15l2.5 5.5 5.5 2.500-5.500 2.500-2.500 5.500-2.500-5.500-5.500-2.500 5.500-2.500z",
    visto: "eh:M16 23l3-3 3 3 6-6 3 3-9 9z",
    ok: "gh:M16 23l3-3 3 3 6-6 3 3-9 9z",
    xis: "rh:M18 20l2-2 4 4 4-4 2 2-4 4 4 4-2 2-4-4-4 4-2-2 4-4z",
    lapis: "yh:M26 14l4 4-9 9-5 2 1-6z|s:M16 29l1-4 3 3z",
    entra: "eh:M21 16h4v6h5l-7 8-7-8h5z",
    sai: "eh:M21 30h4v-6h5l-7-8-7 8h5z",
    dir: "eh:M16 21h6v-5l8 7-8 7v-5h-6z",
    lupa: "sh:M25 27l2-2 4 4-2 2z|kh:c 22 22 6",
    olho: "ah:M14 23c2-4 5-6 8-6s6 2 8 6c-2 4-5 6-8 6s-6-2-8-6z|e:c 22 23 3",
    raio: "eh:M25 14l-9 10h5l-2 7 9-10h-5z",
    calc: "ah:M17 14h13v16h-13z|e:M19 16h9v4h-9z|v:M19 22h2v2h-2zM22.500 22h2v2h-2zM26 22h2v2h-2zM19 26h2v2h-2zM22.500 26h2v2h-2zM26 26h2v2h-2z",
    ciclo: "eh:M23 15a7.500 7.500 0 1 1-7 5h3.500a4.500 4.500 0 1 0 3.500-2v3l-5-4.500 5-4.500z",
    regra: "sh:M17 17h13v2h-13zM17 22h13v2h-13zM17 27h13v2h-13z|eh:M19 15h4v6h-4zM25 20h4v6h-4zM20 25h4v6h-4z"
  };
  S.regra = "sh:M16 17h14v2h-14zM16 22h14v2h-14zM16 27h14v2h-14z|e:M18 16h4v4h-4zM24 21h4v4h-4zM19 26h4v4h-4z";

  /* ---- corpos que se repetem ---- */
  var DOC = doc(4, 2, 20, 28), DOCL = doc(4, 2, 18, 24), FOLHA = folha(2, 5, 28, 20), FOLHAL = folha(2, 4, 26, 18);
  var P1 = iso(9, 17), Pc = iso(16, 16), CUBO = bx(iso(16, 16), 0, 0, 0, 6, 6, 6), CUBOP = bx(iso(13, 13), 0, 0, 0, 5, 5, 5);
  function parede(P, L, e, h, t) { return bx(P, 0, 0, 0, L, e, h, t); }
  function juntas(P, L, e, h, cor) {   /* fiadas e juntas do bloco na face da frente */
    var d = [], z, x, k = 0; for (z = 2; z < h; z += 2) d.push([0, e, z, L, e, z]);
    for (z = 0; z < h; z += 2, k++) for (x = k % 2 ? 2 : 4; x < L; x += 4) d.push([x, e, z, x, e, z + 2]);
    return riscos(P, cor || "tS", d);
  }
  var JANELAP = "b:M2 4h20v18h-20z|k:M5 7h6v12h-6zM13 7h6v12h-6z|j:M5 7h5l-5 7zM13 7h5l-5 7z";
  var LISTA = "a:M4 3h24v26h-24z";
  function degraus(P, n, b, t, inv) { var o = [], i; for (i = 0; i < n; i++) o.push(bx(P, inv ? i * 2 : 0, 0, inv ? 0 : i * 2, inv ? 2 : (n - i) * 2, b, inv ? (i + 1) * 2 : 2, t)); return o.join("|"); }
  /* casa de duas águas vista de três quartos: empena clara, parede do lado em sombra, o pano do telhado em `t` ("a" cinza, "k" acento) */
  function casa(p, t) {
    return p ? "c:M12 13h11v9h-11z|b:M3 13l5-7 5 7v9h-10z|v:M6 16h4v6h-4z|" + t + ":M8 3h10l6 11h-10z|" + (t === "k" ? "K" : "c") + ":M8 3l2 3-6 8h-3z" :
      "c:M16 17h13v11h-13z|b:M4 17l6-9 6 9v11h-12z|v:M8 21h4v7h-4z|" + t + ":M10 3h13l8 15h-13z|" + (t === "k" ? "K" : "c") + ":M10 3l2 4-8 11h-3z";
  }
  function planta(k) { return "s:M2 4h28v22h-28zM5 7v16h8v-6h3v6h11v-8h-7v-3h7v-5h-11v4h-3v-4z" + (k ? "|" + k : ""); }
  var CAMINHO = { cubo: CUBO };

  var G = {};
  function g(o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) G[k] = o[k]; }

  /* ======================================================= ARQUITETURA */
  g({
    parede: j(parede(P1, 10, 3, 6, ["k", "b", "c"]), juntas(P1, 10, 3, 6)),
    laje: j(bx(iso(16, 11), 0, 0, 0, 7, 7, 3), bx(iso(16, 11), 0, 0, 3, 7, 4, 1.500, A)),
    rodape: j("b:M4 2h24v22h-24z", "k:M4 22h24v7h-24z", "K:M4 27h24v2h-24z", "tS:M4 9h24M4 16h24M12 2v7M20 9v7M12 16v6"),
    furo: j(bx(iso(16, 10), 0, 0, 0, 7, 7, 3), "v:" + pol(iso(16, 10), [[2, 2, 3], [5, 2, 3], [5, 5, 3], [2, 5, 3]]), "e:" + pol(iso(16, 10), [[2, 2, 3], [5, 2, 3], [5, 2, 1.500], [2, 2, 1.500]]), "E:" + pol(iso(16, 10), [[2, 2, 3], [2, 5, 3], [2, 5, 1.500], [2, 2, 1.500]])),
    componente: "b:M4 14h24v9h-24z|a:M7 5h18v12h-18z|k:M8 15h16v5h-16z|c:M3 12h4v13h-4zM25 12h4v13h-4z|s:M5 25h3v4h-3zM24 25h3v4h-3z",
    acervo: "b:M3 3h26v26h-26z|v:M6 6h20v8h-20zM6 17h20v9h-20z|a:M8 9h4v5h-4zM20 7h4v7h-4zM8 20h7v6h-7z|k:M14 8h4v6h-4zM18 19h6v7h-6z",
    comando: "b:M2 5h28v22h-28z|v:M4 9h24v16h-24z|s:M2 5h28v3h-28z|e:M7 12l2-2 6 6-6 6-2-2 4-4zM16 20h8v2h-8z",
    tiposParede: j(bx(iso(11, 14), 0, 0, 0, 7.500, 2, 5), bx(iso(11, 14), 0, 2, 0, 7.500, 1.500, 3.500, A), bx(iso(11, 14), 0, 3.500, 0, 7.500, 1.500, 2)),
    editarTipo: j("b:M3 3h10v10h-10zM15 3h10v10h-10zM3 15h10v10h-10z", "v:M5 5h6v6h-6z", S.lapis),
    igualarTipo: j("b:M3 4h11v11h-11z|k:M18 17h11v11h-11z", "e:M17 6h7v4h4l-6 6-6-6h4v-1h-3z", "S:M4 20h2v2h-2zM8 20h2v2h-2zM12 20h2v2h-2zM12 24h2v2h-2z"),
    escadaU: j(degraus(iso(17, 17), 3, 3, N), bx(iso(17, 17), -2, 0, 0, 2, 6.500, 6, A), bx(iso(17, 17), 0, 3.500, 0, 6, 3, 2, W)),
    escadaAuto: j(degraus(iso(9, 15), 3, 3.500, N), S.auto),
    escadaFolha: j(FOLHA, "e:M6 21h4v-4h4v-4h4v-4h4v3h-2v4h-4v4h-4v2h-6z"),
    esqAuto: j(JANELAP, S.auto), esqAuditar: j(JANELAP, S.visto), esqCriterios: j(JANELAP, S.regra),
    ambiente: j("b:" + pol(iso(16, 14), [[0, 0, 0], [7, 0, 0], [7, 0, 5.500], [0, 0, 5.500]]), "c:" + pol(iso(16, 14), [[0, 0, 0], [0, 7, 0], [0, 7, 5.500], [0, 0, 5.500]]), chao(iso(16, 14), 0, 0, 0, 7, 7, "k")),
    gerarAmbientes: j("b:" + pol(iso(14, 12), [[0, 0, 0], [5.500, 0, 0], [5.500, 0, 5], [0, 0, 5]]), "c:" + pol(iso(14, 12), [[0, 0, 0], [0, 5.500, 0], [0, 5.500, 5], [0, 0, 5]]), chao(iso(14, 12), 0, 0, 0, 5.500, 5.500, "a"), S.auto),
    separadorAmbiente: "s:M2 4h28v24h-28zM5 7v18h22v-18z|b:M5 7h10v18h-10z|S:M17 7h10v18h-10z|eh:M15 8h2v4h-2zM15 14h2v4h-2zM15 20h2v4h-2z",
    identificadorAmbiente: "s:M2 4h28v22h-28zM5 7v16h22v-16z|b:M5 7h22v16h-22z|kh:M10 13h12v8h-12z|s:M12 16h8v2h-8z",
    paleta: "b:M16 3c8 0 14 5 14 11 0 4-3 6-6 6h-3c-2 0-3 2-2 4 1 3-1 5-4 5-7 0-13-6-13-13s6-13 14-13z|e:c 10 11 2.500;c 18 8 2.500|v:c 24 12 2.500;c 8 18 2.500",
    demolir: j(parede(iso(8, 16), 6, 3, 6), juntas(iso(8, 16), 6, 3, 6), "r:M20 6l3 4-2 3 3 3-1 4h-3l2-4-3-3 2-3-2-3zM25 12h4v3h-4zM26 18h4v4h-4zM22 24h5v4h-5z")
  });
  G.escadaFolha = j(FOLHA, "e:M6 22v-4h4v-4h4v-4h4v2h-2v4h-4v4h-4v2z");

  /* ======================================================= COBERTURA */
  var CASA = casa(0, "k"), CASAP = casa(0, "k");
  var TES = "s:M2 24l14-17 14 17v3h-28zM7 24h7v-8.500zM18 24h7l-7-9z";
  g({
    telhado: CASA,
    casa: "b:M6 14h20v15h-20z|k:M16 3l14 12-2 3-12-10-12 10-2-3z|v:M13 20h6v9h-6z",
    estrutura: j("c:M4 24h24v4h-24z", TES),
    telhadoBorda: j("b:M7 16h18v13h-18z", "s:M16 5l13 11-2 2-11-9-11 9-2-2z", "k:M1 16h9v5h-9zM22 16h9v5h-9z"),
    telhadoUnir: "b:M2 20l8-9 8 9v8h-16z|c:M14 20l8-9 8 9v8h-16z|e:M10 7l6 5 6-5 2 3-8 7-8-7z",
    telhadoAuto: j(casa(1, "a"), S.auto),
    telhadoAmbientes: "k:M16 2l14 10v3h-28v-3z|s:M4 17h24v12h-24zM7 20v6h7v-6zM17 20v6h8v-6z|b:M7 20h7v6h-7zM17 20h8v6h-8z",
    telhadoParam: j(casa(1, "a"), S.regra),
    madeiraCob: j("s:M1 20l11-13 11 13v2h-22zM6 19h5v-6zM13 19h5l-5-6z", S.calc),
    tesoura: "b:M2 26l14-19 14 19v3h-28zM8 25h7v-9.500zM17 25h7l-7-9.500z|k:M1 25h7v5h-7zM24 25h7v5h-7z|k:M13 5h6v5h-6z",
    platibanda: j("b:M4 14h24v15h-24z", "k:M2 5h28v8h-28z", "K:M2 11h28v2h-28z", "v:M8 18h6v6h-6zM18 18h6v11h-6z"),
    cobQuant: j(casa(1, "a"), "ah:M16 17h14v13h-14z|e:M16 17h14v4h-14z|v:M18 23h4v2h-4zM24 23h4v2h-4zM18 26h4v2h-4zM24 26h4v2h-4z"),
    calha: "b:M2 4h14l6 7h-14z|k:M10 12h20v4a10 9 0 0 1-20 0z|v:M12 12h16v3h-16z|s:M18 25h4v5h-4z",
    calhaCalc: j("k:M2 6h20v5a10 9 0 0 1-20 0z|v:M4 6h16v3h-16z", S.calc),
    pluvial: "b:M2 4h24v8h-24z|v:M4 4h20v3h-20z|k:M17 11h7v9h6v8h-9l-4-4z|c:M15 11h11v3h-11z",
    descida: "b:M4 2h12v28h-12z|v:M16 4h2v24h-2z|k:M20 2h7v28h-7z|K:M18 8h11v3h-11zM18 20h11v3h-11z",
    contorno: "b:M7 7h12v7h7v12h-19z|kh:M4 4h6v6h-6zM16 4h6v6h-6zM16 11h6v6h-6zM23 11h6v6h-6zM23 23h6v6h-6zM4 23h6v6h-6z",
    ajustarParedes: "b:M4 20h7v10h-7zM21 20h7v10h-7z|a:M16 3l14 10v4l-14-10-14 10v-4z|e:M7.500 12l5 5h-3v3h-4v-3h-3zM24.500 12l5 5h-3v3h-4v-3h-3z|c:M13 20h6v10h-6z",
    ajustarTudo: "a:M16 2l14 9v4l-14-9-14 9v-4z|b:M4 22h5v8h-5zM11 22h4v8h-4zM17 22h4v8h-4zM23 22h5v8h-5z|e:M3 18h26v3h-26zM16 9l5 5h-3v4h-4v-4h-3z"
  });

  /* ======================================================= ALVENARIA */
  function bloco3(P, t) { return j(bx(P, 0, 0, 0, 8, 4, 4, t), "v:" + pol(P, [[1, 1, 4], [3.500, 1, 4], [3.500, 3, 4], [1, 3, 4]]) + pol(P, [[4.500, 1, 4], [7, 1, 4], [7, 3, 4], [4.500, 3, 4]])); }
  function muro(x, y, w, h, cor) { return cor + ":" + R(x, y, w, h) + "|tS:" + "M" + x + " " + (y + 6) + "h" + w + "M" + x + " " + (y + 12) + "h" + w; }
  g({
    bloco: bloco3(iso(11, 16, 2.500), ["j", "k", "K"]),
    alvPecas: j(bloco3(iso(12, 20), N), bx(iso(12, 20), 0, 0, 4, 4, 4, 3.500, A)),
    paredecebola: "b:M2 4h12v6h-12zM16 4h14v6h-14zM2 12h6v6h-6zM24 12h6v6h-6zM2 20h12v6h-12zM16 20h14v6h-14z|k:M10 12h12v6h-12z|c:M2 28h28v2h-28z",
    alvAssentada: "b:M2 20h12v7h-12zM16 20h14v7h-14zM2 11h6v7h-6zM10 11h12v7h-12z|k:M4 2h12v7h-12z|e:M24 3h4v7h-4z|e:M21 10h10l-5 6z",
    elevacoes: "b:M3 10h26v18h-26z|k:M7 14h7v6h-7z|v:M18 16h6v12h-6z|a:M2 6h28v4h-28z|c:M1 28h30v2h-30z",
    conferirModulacao: j("b:M2 4h10v6h-10zM14 4h12v6h-12zM2 12h5v6h-5zM9 12h10v6h-10zM21 12h5v6h-5zM2 20h10v6h-10z", S.visto),
    graute: j(bx(iso(12, 18), 0, 0, 0, 8, 4, 4), "v:" + pol(iso(12, 18), [[4.500, 1, 4], [7, 1, 4], [7, 3, 4], [4.500, 3, 4]]), bx(iso(12, 18), 1, 1, 4, 2.500, 2, 3.500, A)),
    alvCinta: "b:M2 4h28v8h-28zM2 18h28v10h-28z|k:M2 12h28v6h-28z|v:M4 14h2v2h-2zM10 14h2v2h-2zM16 14h2v2h-2zM22 14h2v2h-2zM11 4h2v8h-2zM21 4h2v8h-2zM6 18h2v10h-2zM16 18h2v10h-2zM26 18h2v10h-2z",
    alvEstrutural: j("b:M3 8h26v20h-26z", "tS:M3 14.500h26M3 21.500h26M12 8v6M21 15v6M12 22v6", "e:M7 1h4v5h3l-5 6-5-6h3zM21 1h4v5h3l-5 6-5-6h3z"),
    alvCaderno: j("a:M2 4h13v24h-13zM17 4h13v24h-13z", "c:M15 4h2v24h-2z", "e:M5 8h7v5h-7z|v:M5 16h7v2h-7zM5 20h7v2h-7zM20 8h7v2h-7zM20 12h7v2h-7zM20 16h7v2h-7zM20 20h7v2h-7z"),
    blocok: j(bx(iso(11, 17), 0, 0, 0, 8, 3.500, 5, ["a", "b", "c"]), "kh:" + pol(iso(11, 17), [[2, 1, 5], [6, 1, 5], [6, 2.500, 5], [2, 2.500, 5]])),
    blocokExec: j(folha(2, 5, 28, 20), "k:M6 9h6v5h-6zM13 9h6v5h-6zM6 15h6v5h-6z|S:M13 15h6v5h-6z"),
    blocokPecas: j(bx(iso(9, 9), 0, 0, 0, 5, 2.500, 2.500), bx(iso(19, 17), 0, 0, 0, 5, 2.500, 2.500, A), bx(iso(8, 23), 0, 0, 0, 4, 2, 2)),
    wfQuadro: "b:M2 3h28v4h-28zM2 25h28v4h-28zM2 7h4v18h-4zM26 7h4v18h-4zM18 7h4v18h-4z|k:M10 7h4v18h-4z",
    wfPranchas: j(folha(2, 5, 28, 20), "k:M5 8h12v2h-12zM5 18h12v2h-12zM5 10h2v8h-2zM10 10h2v8h-2zM15 10h2v8h-2z"),
    sfParede: "c:M2 3h28v3h-28zM2 26h28v3h-28z|b:M3 6h4v20h-4zM25 6h4v20h-4z|a:M4.500 6h1v20h-1z|k:M10 6h4v20h-4zM18 6h4v20h-4z|K:M13 6h1v20h-1zM21 6h1v20h-1z"
  });

  /* ======================================================= ESTRUTURA */
  function sap(t) { return j(bx(iso(16, 18), 0, 0, 0, 6.500, 6.500, 2.500, t || A), bx(iso(16, 18), 2, 2, 2.500, 2.500, 2.500, 5.500)); }
  g({
    viga: j(bx(iso(9, 11), 0, 0, -4, 2, 2, 6), bx(iso(9, 11), 8, 0, -4, 2, 2, 6), bx(iso(9, 11), -1, 0, 2, 11.500, 2, 3, A)),
    trelica: "b:M2 6h28v4h-28zM2 23h28v4h-28z|e:M4 23l7-13h3l-7 13zM11 10h3l7 13h-3zM18 23l7-13h3l-7 13z|s:M2 10h3v13h-3zM27 10h3v13h-3z",
    sondagem: "a:M2 10h12v4h-12zM19 10h11v4h-11z|b:M2 14h12v7h-12zM19 14h11v7h-11z|c:M2 21h12v8h-12zM19 21h11v8h-11z|e:M15 2h3v19h3l-4.500 8-4.500-8h3z",
    fundacao: sap(),
    concSugerir: j(bx(iso(13, 18), 0, 0, -.5, 5, 5, 1.500), bx(iso(13, 18), 1.500, 1.500, 1, 2.500, 2.500, 7), S.auto),
    prelancar: "b:M4 4h24v24h-24zM8 8v7h7v-7zM17 8v7h7v-7zM8 17v7h7v-7zM17 17v7h7v-7z|kh:M2 2h7v7h-7zM23 2h7v7h-7zM2 23h7v7h-7zM23 23h7v7h-7z",
    concAuditar: j(bx(iso(13, 18), 0, 0, -.5, 5, 5, 1.500), bx(iso(13, 18), 1.500, 1.500, 1, 2.500, 2.500, 7), S.visto),
    concQuant: j(bx(iso(13, 18), 0, 0, -.5, 5, 5, 1.500), bx(iso(13, 18), 1.500, 1.500, 1, 2.500, 2.500, 7), "ah:M16 17h14v13h-14z|e:M16 17h14v4h-14z|v:M18 23h10v2h-10zM18 26h10v2h-10z"),
    armadura: "b:M3 3h26v26h-26z|e:M7 7h18v18h-18zM9 9v14h14v-14z|s:M9 9h4v4h-4zM19 9h4v4h-4zM9 19h4v4h-4zM19 19h4v4h-4z",
    simDiag: "s:M2 8h28v3h-28z|k:M3 11h26c-4 12-8 16-13 16s-9-4-13-16z|tE:M9 11v10M16 11v16M23 11v10|b:M2 3h4v5h-4zM26 3h4v5h-4z",
    simUtil: j("c:M4 3h6v26h-6zM22 3h6v26h-6z", "k:M4 3h24v8h-24z", "e:M4 18h6v11h-6z|r:M22 14h6v15h-6z"),
    projetoEstrutural: (function () { var P = iso(16, 13, 2), o = [bx(P, 0, 0, -1, 1.500, 1.500, 5), bx(P, 5.500, 0, -1, 1.500, 1.500, 5), bx(P, 0, 5.500, -1, 1.500, 1.500, 5), bx(P, 5.500, 5.500, -1, 1.500, 1.500, 5)]; return o.join("|") + "|" + bx(P, 0, 0, 4, 7, 7, 1.500, A); })(),
    detalhePeca: "b:M2 14h14v14h-14z|v:M5 17h3v3h-3zM10 17h3v3h-3zM5 22h3v3h-3zM10 22h3v3h-3z|kh:c 21 11 8|s:M18 8h2v2h-2zM22 8h2v2h-2zM18 12h2v2h-2zM22 12h2v2h-2z",
    concCalcular: j(bx(iso(11, 16), 0, 0, -.5, 5, 5, 1.500), bx(iso(11, 16), 1.500, 1.500, 1, 2.500, 2.500, 6.500), S.calc),
    concCriterios: j(bx(iso(13, 18), 0, 0, -.5, 5, 5, 1.500), bx(iso(13, 18), 1.500, 1.500, 1, 2.500, 2.500, 7), S.regra),
    fundBloco: j("c:M7 18h5v12h-5zM20 18h5v12h-5z", bx(iso(13, 12), 0, 0, 0, 6.500, 4.500, 3.500, A), bx(iso(13, 12), 2.500, 1.500, 3.500, 1.800, 1.800, 3)),
    fundCorrida: j(bx(iso(9, 20), 0, 0, 0, 9, 3.500, 1.500, A), bx(iso(9, 20), 0, 1, 1.500, 9, 1.500, 5.500)),
    fundBaldrame: j(bx(iso(9, 20), 0, 0, 0, 9, 3, 3, A), bx(iso(9, 20), 0, .5, 3, 4.500, 2, 4)),
    fundTubulao: "b:M11 2h10v16h-10z|k:M11 18h10l7 9v3h-24v-3z|S:M2 6h7v2h-7zM23 6h7v2h-7z|c:M18 2h3v16h-3z",
    fundRadier: j(bx(iso(16, 14), 0, 0, 0, 7, 7, 1.500, A), bx(iso(16, 14), 1, 1, 1.500, 1.300, 1.300, 4), bx(iso(16, 14), 4.700, 1, 1.500, 1.300, 1.300, 4), bx(iso(16, 14), 1, 4.700, 1.500, 1.300, 1.300, 4), bx(iso(16, 14), 4.700, 4.700, 1.500, 1.300, 1.300, 4)),
    fundEstaca: "b:M4 3h24v7h-24z|k:M7 10h6v14l-3 6-3-6zM19 10h6v14l-3 6-3-6z|K:M11 10h2v14l-3 6zM23 10h2v14l-3 6z|S:M1 13h4v2h-4zM14 13h4v2h-4zM27 13h4v2h-4z",
    nativArmaduras: "b:M3 5h26v22h-26z|e:M5 8h22v2h-22zM5 22h22v2h-22zM8 8h2v16h-2zM13 8h2v16h-2zM18 8h2v16h-2zM23 8h2v16h-2z",
    concPuncao: "b:M2 12h28v7h-28z|b:M12 19h8v11h-8z|e:M9 19l4-7h6l4 7h-3l-3-5h-2l-3 5z|e:M14 2h4v4h4l-6 6-6-6h4z",
    concReservatorio: j("b:M4 8h24v21h-24z", "v:M7 8h18v4h-18z|k:M7 12h18v14h-18z|j:M7 12h18v3h-18z|a:M3 4h26v4h-26z"),
    concGamaz: "b:M8 10h16v20h-16z|v:M11 13h4v4h-4zM17 13h4v4h-4zM11 19h4v4h-4zM17 19h4v4h-4z|c:M8 26h16v4h-16z|e:M4 4h16v-3l8 5-8 5v-3h-16z",
    concConsolo: "b:M3 2h11v28h-11z|k:M14 10h14v7l-14 9z|K:M14 23l14-9v3l-14 9z|e:M19 1h4v3h3l-5 5-5-5h3z",
    concProtendido: "b:M2 9h28v14h-28z|le:M2 12c9 8 19 8 28 0|s:M1 9h4v6h-4zM27 9h4v6h-4z|S:M4 25h4v4h-4zM24 25h4v4h-4z",
    concFerros: "k:M3 4h4v20h20v-6h3v9h-27z|b:M12 3h3v14h-3zM18 3h3v14h-3zM24 3h3v12h-3z|a:M11 7h17v3h-17z"
  });

  /* ======================================================= METÁLICA */
  function perfI(P, L, z, t) { return j(bx(P, 0, 0, z, L, 4, 1, t), bx(P, 0, 1.5, z + 1, L, 1, 3, t), bx(P, 0, 0, z + 4, L, 4, 1, t)); }
  function secI(x, y, w, h, e) { var a = (w - e) / 2; return "M" + x + " " + y + "h" + w + "v" + e + "h" + (-a) + "v" + (h - 2 * e) + "h" + a + "v" + e + "h" + (-w) + "v" + (-e) + "h" + a + "v" + (-(h - 2 * e)) + "h" + (-a) + "z"; }
  var LIG = "b:M3 2h8v28h-8z|c:M7 2h4v28h-4z|b:M11 9h19v3h-19zM11 20h19v3h-19zM11 12h19v8h-19z|k:M11 6h4v20h-4z|v:M12 9h2v2h-2zM12 15h2v2h-2zM12 21h2v2h-2z";
  var LIGP = "b:M2 2h7v24h-7z|c:M6 2h3v24h-3z|b:M12 7h14v11h-14z|k:M9 4h4v18h-4z|v:M10 7h2v2h-2zM10 12h2v2h-2zM10 17h2v2h-2z";
  var PORT = "k:M2 28v-15l14-9 14 9v15h-4v-13l-10-6-10 6v13z", PORTP = "k:M2 24v-13l10-7 10 7v4h-3v-2l-7-5-7 5v11z";
  var ANDA = "s:M5 2h3v28h-3zM24 2h3v28h-3z|k:M3 9h26v3h-26zM3 20h26v3h-26z|tS:M8 12l16 8M24 12l-16 8|S:M3 28h7v2h-7zM22 28h7v2h-7z";
  var LIVRO = "k:M5 3h22v22h-22z|K:M5 3h5v22h-5z|a:M5 25h22v4h-22z|s:M13 8h11v2h-11zM13 12h8v2h-8z";
  var CALC = "b:M6 2h20v28h-20z|k:M9 5h14v6h-14z|v:M9 14h4v4h-4zM14 14h4v4h-4zM19 14h4v4h-4zM9 19h4v4h-4zM14 19h4v4h-4zM9 24h4v4h-4zM14 24h4v4h-4z|E:M19 19h4v9h-4z";
  var PASTA = "c:M2 6h11l3 4h12v5h-26z|b:M2 13h28v14h-28z";
  function tabela(x, y, w, h) { var c = w / 4; return "a:" + R(x, y, w, h) + "|e:" + R(x, y, w, 5) + "|v:" + rs([x, y + 10, w, 1], [x, y + 15, w, 1], [x, y + 20, w, 1], [x + 7, y + 5, 1, h - 5], [x + 15, y + 5, 1, h - 5]); }
  g({
    metPilar: j(bx(iso(15, 17), -1, -1, -1.5, 6.5, 6.5, 1), bx(iso(15, 17), 0, 0, -.5, 1, 4.5, 8.5, A), bx(iso(15, 17), 1, 1.7, -.5, 2.5, 1, 8.500, A), bx(iso(15, 17), 3.500, 0, -.5, 1, 4.5, 8.5, A)),
    metViga: perfI(iso(10, 15), 9.500, -1, A),
    metDiagonal: "b:M2 2h5v28h-5zM25 2h5v28h-5z|c:M7 4h18v4h-18zM7 24h18v4h-18z|k:M7 19l15-11h3v4l-15 12h-3z",
    terca: "c:M4 2h5v28h-5zM23 2h5v28h-5z|k:M2 5h28v4h-28zM2 14h28v4h-28zM2 23h28v4h-28z",
    chapaCliques: "k:M6 6h14l6 7v13h-20z|sh:M3 3h6v6h-6zM17 3h6v6h-6zM23 10h6v6h-6zM23 23h6v6h-6zM3 23h6v6h-6z",
    perfilCoord: j("b:" + secI(6, 3, 20, 26, 5), "eh:M15 1h2v30h-2zM1 15h30v2h-30z"),
    enrijecedor: "b:M2 6h28v5h-28zM2 22h28v5h-28z|c:M2 11h28v11h-28z|k:M8 11h4v11h-4zM20 11h4v11h-4z",
    vigasEntrePilares: "b:M2 2h8v8h-8zM22 2h8v8h-8zM2 22h8v8h-8zM22 22h8v8h-8z|k:M10 4h12v4h-12zM10 24h12v4h-12zM4 10h4v12h-4zM24 10h4v12h-4z",
    engrenagem: "b:M13 3h6v4h3l3-3 4 4-3 3v3h4v6h-4v3l3 3-4 4-3-3h-3v3h-6v-3h-3l-3 3-4-4 3-3v-3h-4v-6h4v-3l-3-3 4-4 3 3h3z|k:c 16 17 5|v:c 16 17 2",
    parafuso: "k:M3 6h26v9h-26z|K:M10 6h12v9h-12z|b:M10 15h12v15h-12z|v:M10 18h12v2h-12zM10 22h12v2h-12zM10 26h12v2h-12z|c:M5 3h22v3h-22z",
    ligacao: LIG, ligAuto: j(LIGP, S.auto), ligConfig: j(LIGP, S.regra), ligApagar: j(LIGP, S.xis), ligConferir: j(LIGP, S.visto),
    ligLote: "b:M2 2h13v13h-13zM17 2h13v13h-13zM2 17h13v13h-13zM17 17h13v13h-13z|k:M5 5h4v7h-4zM20 5h4v7h-4zM5 20h4v7h-4zM20 20h4v7h-4z|c:M9 7h6v3h-6zM24 7h6v3h-6zM9 22h6v3h-6zM24 22h6v3h-6z",
    ligTipos: "b:M2 4h4v24h-4zM6 14h8v5h-8z|k:M6 11h2v11h-2z|b:M18 4h12v4h-12zM18 14h12v4h-12zM18 24h12v4h-12z",
    placaBase: "c:M2 26h28v4h-28z|k:M4 22h24v4h-24z|b:M11 2h10v20h-10z|c:M17 2h4v20h-4z|s:M6 18h3v4h-3zM23 18h3v4h-3z",
    chapaExt: "b:M2 8h18v4h-18zM2 20h18v4h-18zM2 12h18v8h-18z|k:M20 2h6v28h-6z|v:M22 5h2v2h-2zM22 11h2v2h-2zM22 19h2v2h-2zM22 25h2v2h-2z",
    cantoneiraDupla: "b:M13 3h6v26h-6z|k:M4 3h5v19h4v5h-9zM28 3h-5v19h-4v5h9z",
    emenda: "b:M2 8h13v16h-13zM17 8h13v16h-13z|k:M8 11h16v10h-16z|v:M10 13h2v2h-2zM10 17h2v2h-2zM20 13h2v2h-2zM20 17h2v2h-2z",
    clipLig: "b:M2 4h16v8h-16zM10 12h8v18h-8z|k:M18 8h4v12h8v4h-12z|v:M19 11h2v2h-2zM25 21h2v2h-2z",
    contraventamento: "b:M2 2h4v28h-4zM26 2h4v28h-4zM6 2h20v4h-20z|e:M6 7l20 19v4l-20-19zM26 7l-20 19v4l20-19z",
    noTrelica: "b:M2 4h28v6h-28z|b:M13 12h6v18h-6z|b:M4 28l9-15 4 3-9 14zM28 28l-9-15-4 3 9 14z|k:M8 8h16v5l-5 7h-6l-5-7z|v:M11 10h2v2h-2zM19 10h2v2h-2zM15 15h2v2h-2z",
    furoConferir: j("b:M3 3h20v20h-20z|v:c 9 9 3;c 17 9 3;c 9 17 3", S.visto),
    prontas: j("s:M2 14l8-11 8 11v2h-16zM6 13h8l-4-6z", bx(iso(23, 7), 0, 0, 0, 3, 3, 3), "k:M3 20h11v10h-11z|v:M6 23h5v7h-5z", "b:M18 20h12v3h-12zM18 25h12v3h-12z"),
    rolamento: "b:M2 12h4v18h-4zM26 12h4v18h-4z|k:M2 5h28v6h-28z|c:M12 2h9v3h-9z|s:M16 11h2v9h-2z|b:M12 20h10v7h-10z",
    rack: "s:M3 2h3v28h-3zM26 2h3v28h-3z|k:M3 9h26v3h-26zM3 18h26v3h-26zM3 27h26v3h-26z|b:M8 3h7v6h-7zM17 3h7v6h-7zM8 13h8v5h-8zM18 13h6v5h-6zM8 22h7v5h-7z",
    skid: "b:M9 5h10v14h-10z|c:M19 9h7v10h-7z|k:M2 19h28v5h-28z|s:M4 24h4v5h-4zM24 24h4v5h-4z|k:M11 8h6v4h-6z",
    tanqueV: "b:M5 7a11 4 0 0 1 22 0v17a11 4 0 0 1-22 0z|c:M20 4c4 0 7 1 7 3v17c0 2-3 3-7 4z|a:M5 7a11 4 0 0 1 22 0a11 4 0 0 1-22 0z|k:M5 14c4 4 18 4 22 0v10a11 4 0 0 1-22 0z",
    andaime: ANDA,
    andaimeContorno: "b:M9 9h14v14h-14z|led:M4 4h24v24h-24z|k:M2 2h5v5h-5zM25 2h5v5h-5zM2 25h5v5h-5zM25 25h5v5h-5z",
    andaimePranchas: j(FOLHA, "v:M6 9h2v13h-2zM15 9h2v13h-2z", "e:M5 11h13v2h-13zM5 17h13v2h-13z"),
    andaimeMulti: "s:M2 6h2v24h-2zM9 6h2v24h-2zM16 2h2v28h-2zM23 2h2v28h-2zM28 2h2v28h-2z|k:M2 11h9v3h-9zM2 21h9v3h-9zM16 7h14v3h-14zM16 15h14v3h-14zM16 23h14v3h-14z",
    acessos: "s:M20 12h3v18h-3zM27 12h3v18h-3z|k:M12 9h18v4h-18z|b:M2 30v-5h4v-4h4v-4h4v-4h4v5h-2v4h-4v4h-4v4z|s:M14 2h2v7h-2zM21 2h2v7h-2zM28 2h2v7h-2zM14 2h16v2h-16z",
    escadaMarinheiro: "b:M8 2h4v28h-4zM20 2h4v28h-4z|k:M12 5h8v3h-8zM12 11h8v3h-8zM12 17h8v3h-8zM12 23h8v3h-8z|S:M4 4h4v2h-4zM4 24h4v2h-4z",
    plataformaMet: "k:M2 13h28v4h-28z|s:M2 4h28v2h-28zM2 6h2v7h-2zM11 6h2v7h-2zM20 6h2v7h-2zM28 6h2v7h-2z|b:M5 17h4v13h-4zM23 17h4v13h-4z|c:M9 24h14v3h-14z",
    plataformaAnelar: "k:M16 2a14 14 0 1 0 .01 0zM16 8a8 8 0 1 1-.01 0z|b:c 16 16 6",
    passarela: "k:M2 16h28v4h-28z|s:M2 7h28v2h-28zM2 9h2v7h-2zM9 9h2v7h-2zM15 9h2v7h-2zM21 9h2v7h-2zM28 9h2v7h-2z|b:M2 20h6v9h-6zM24 20h6v9h-6z",
    pisoGrade: "b:M2 6h28v20h-28zM5 9v14h22v-14z|e:M5 11h22v2h-22zM5 15h22v2h-22zM5 19h22v2h-22z|S:M9 9h1v14h-1zM15 9h1v14h-1zM21 9h1v14h-1z",
    portico: PORT + "|c:M1 28h6v2h-6zM25 28h6v2h-6z|b:M11 18h10v10h-10z", resultados: "b:M2 2h4v24h24v4h-28z|k:M9 15h5v11h-5zM16 9h5v17h-5zM23 4h5v22h-5z",
    dadosObra: j("b:M4 12h17v13h-17z|k:M12 2l11 10h-22z", S.regra),
    livro: LIVRO, calculadora: CALC,
    misto: "k:M7 13h18v17h-18z|b:" + secI(9, 15, 14, 13, 3) + "|b:M2 4h28v7h-28z|v:M5 7h2v2h-2zM11 7h2v2h-2zM17 7h2v2h-2zM23 7h2v2h-2z",
    incendio: "k:M16 0c1 6 10 9 10 19a10 10 0 0 1-20 1c0-5 2-8 4-11 1 3 2 4 4 4 1-5 0-9 2-13z|a:M16 16c1 4 5 5 5 9a5 5 0 0 1-10 0c0-4 4-5 5-9z",
    pranchaPortico: j(FOLHA, "e:M5 21v-8l7-5 7 5v8h-2v-7l-5-3-5 3v7z"),
    pranchasExecutivas: "c:M8 3h22v17h-22z|b:M5 7h22v17h-22z|a:M2 11h22v17h-22z|e:M5 14h9v7h-9z|v:M16 22h6v4h-6zM16 14h6v2h-6z",
    desenhoFabricacao: j(FOLHA, "e:M5 14h18v2h-7v3h7v2h-18v-2h7v-3h-7z|v:M5 9h18v1h-18zM5 8h1v3h-1zM22 8h1v3h-1z"),
    numerar: j("b:M2 6h22v5h-22zM2 21h22v5h-22zM10 11h6v10h-6z", "kh:M15 10h15v12h-15z|v:M21 12h3v8h-3zM19 13h2v2h-2z"),
    pacote: j(PASTA, "k:M9 16h14v3h-14zM14.500 19h3v5h-3zM9 23h14v3h-14z"),
    listaCorte: "b:M2 3h28v5h-28zM2 14h28v5h-28zM2 25h28v5h-28z|k:M2 3h12v5h-12zM2 14h20v5h-20zM2 25h8v5h-8z|eh:M14 1h2v9h-2zM22 12h2v9h-2zM10 23h2v8h-2z",
    nesting: "b:M4 4h24v24h-24z|k:M6 6h8v12h-8zM16 6h10v6h-10zM16 14h4v6h6v6h-10z|v:M6 20h8v6h-8z",
    dobrada: "k:M3 5h7v13h12v-13h7v5h-3v12h-20v-12h-3z|c:M2 25h28v4h-28z",
    planificacao: "b:M11 11h10v10h-10z|k:M11 2h10v8h-10zM11 22h10v8h-10zM2 11h8v10h-8zM22 11h8v10h-8z",
    planilha: j(tabela(2, 4, 28, 24), "k:M10 15h7v4h-7zM18 20h12v4h-12z"), excel: j(tabela(2, 3, 26, 21), S.sai),
    ifcFabricacao: j(DOCL, "kh:M23 15l7 3.500v8l-7 3.500-7-3.500v-8z|K:M23 22l7-3.500v8l-7 3.500z|j:M23 15l7 3.500-7 3.500-7-3.500z"),
    planoMontagem: "s:M5 4h3v24h-3zM5 4h22v3h-22zM22 7h2v6h-2z|c:M2 27h28v3h-28z|k:M16 13h14v5h-14z|b:M12 21h4v6h-4zM24 21h4v6h-4z",
    fabrica: "b:M2 14l8-5v5l8-5v5l8-5v20h-24z|k:M22 2h5v12h-5z|v:M5 19h5v4h-5zM13 19h5v4h-5zM5 25h5v4h-5zM21 19h4v10h-4z",
    qr: "s:M2 2h12v12h-12zM5 5v6h6v-6zM18 2h12v12h-12zM21 5v6h6v-6zM2 18h12v12h-12zM5 21v6h6v-6z|e:M18 18h4v4h-4zM24 18h6v3h-6zM22 22h4v4h-4zM18 26h4v4h-4zM27 24h3v6h-3z|s:M7 7h2v2h-2zM23 7h2v2h-2zM7 23h2v2h-2z",
    catalogo: "b:M3 3h26v26h-26z|k:M6 6h9v9h-9z|v:M17 7h10v2h-10zM17 11h7v2h-7zM17 19h10v2h-10zM17 23h7v2h-7z|K:M6 17h9v9h-9z"
  });

  /* ======================================================= IÇAMENTO */
  g({
    pesoPecas: j("s:M12 4a4 4 0 0 1 8 0v4h-3v-4h-2v4h-3z", "b:M8 8h16l6 21h-28z|k:M11 14h10v4h-10zM10 21h12v4h-12z"),
    pesoTipo: "b:M2 4h10v5h-10zM2 14h16v5h-16zM2 24h22v5h-22z|k:M14 4h16v5h-16zM20 14h10v5h-10zM26 24h4v5h-4z",
    pesoRelatorio: j(DOC, "v:M8 14h12v2h-12zM8 18h12v2h-12z|e:M8 22h4v5h-4zM14 20h4v7h-4z"),
    guindaste: "k:M4 22l18-21h6l-15 21z|s:M26 2h2v12h-2z|b:M21 14h10v8h-10z|b:M2 20h18v6h-18z|c:M3 26h6v5h-6zM13 26h6v5h-6z",
    caminhao: "k:M2 8h17v15h-17z|b:M19 12h6l5 6v5h-11z|v:M21 14h3l3 4h-6z|c:c 8 24 4;c 24 24 4|v:c 8 24 1.500;c 24 24 1.500",
    icarPontos: j(bx(iso(15, 17), 0, 0, 0, 7.500, 5.500, 3), "e:M15 2h2v5h-2z|le:M16 6l-9 8M16 6l9 8M16 6v11|E:M4 13h5v4h-5zM23 13h5v4h-5zM14 16h4v4h-4z"),});

  /* ======================================================= MARCENARIA E MADEIRA */
  var ARM = "b:M4 3h24v24h-24z|v:M7 6h8v18h-8zM17 6h8v18h-8z|s:M6 27h4v3h-4zM22 27h4v3h-4z";
  function tabua(P, x, y, z, L, t) { return bx(P, x, y, z, L, 2.500, 1.500, t); }
  g({
    inserirModulo: j("b:M3 3h20v22h-20z|k:M6 6h14v7h-14z|v:M6 15h6v7h-6zM14 15h6v7h-6z", S.mais),
    editarModulo: j("b:M3 3h20v22h-20z|c:M6 6h14v7h-14z|v:M6 15h6v7h-6zM14 15h6v7h-6z", S.lapis),
    explodirPecas: "b:M11 11h10v10h-10z|k:M12 2h8v6h-8zM12 24h8v6h-8zM2 12h6v8h-6zM24 12h6v8h-6z|S:M3 3h4v4h-4zM25 3h4v4h-4zM3 25h4v4h-4zM25 25h4v4h-4z",
    chapasFitas: j(bx(iso(13, 8), 0, 0, 0, 8, 5, 1.500), bx(iso(13, 15), 0, 0, 0, 8, 5, 1.500), "k:M22 20a5 5 0 1 0 .01 0zM22 23a2 2 0 1 1-.01 0z"),
    planoCorte: "b:M2 4h28v24h-28z|k:M4 6h13v11h-13z|v:M19 6h9v11h-9zM4 19h8v7h-8zM14 19h14v7h-14z",
    cortecloud: "k:M8 20a6 6 0 0 1-1-12 8 8 0 0 1 15-2 7 7 0 0 1 2 14z|s:M14 30v-9h-4l6-7 6 7h-4v9z",
    csv: j(DOC, "e:M8 14h12v3h-12z|v:M8 19h5v3h-5zM15 19h5v3h-5zM8 24h5v3h-5zM15 24h5v3h-5z"),
    dxf: j(DOC, "le:M8 24l5-9 5 5 3-6|v:M7 23h3v3h-3zM12 14h3v3h-3zM17 19h3v3h-3z"),
    ferragens: "b:M3 3h9v26h-9zM20 3h9v26h-9z|k:M12 6h8v7h-8zM12 19h8v7h-8z|v:M6 8h3v3h-3zM23 8h3v3h-3zM6 21h3v3h-3zM23 21h3v3h-3z",
    pergolado: "b:M4 10h4v20h-4zM24 10h4v20h-4z|a:M2 8h28v4h-28z|k:M5 2h3v8h-3zM11 2h3v8h-3zM17 2h3v8h-3zM24 2h3v8h-3z|c:M8 26h16v2h-16z",
    madEng: "k:M2 26c2-14 8-20 14-22 6 2 12 8 14 22h-5c-2-10-5-14-9-16-4 2-7 6-9 16z|b:M1 26h7v4h-7zM24 26h7v4h-7z|K:M14 3h4v7h-4z",
    madExemplo: j("s:M1 16l11-13 11 13v2h-22zM6 15h5v-7zM13 15h5l-5-7z", "k:M3 21h11v9h-11z|b:M17 21h13v9h-13z"),
    madMemorial: j(DOC, "e:M7 17l7-7 7 7v2h-14z|v:M8 21h12v2h-12zM8 25h8v2h-8z"),
    madPrancha: j(FOLHA, "e:M5 19l7-10 7 10v2h-14zM8 19h3v-5zM13 19h3l-3-5z"),
    exportarModelo: j(bx(iso(12, 11), 0, 0, 0, 5, 5, 5), S.dir),});

  /* ======================================================= HIDROSSANITÁRIO */
  function tuboH(x, y, w, h, t) { return t[0] + ":" + R(x, y, w, h / 4) + "|" + t[1] + ":" + R(x, y + h / 4, w, h / 2) + "|" + t[2] + ":" + R(x, y + h * 3 / 4, w, h / 4); }
  g({
    tee: "k:M2 9h28v8h-28zM12 17h8v13h-8z|j:M2 9h28v2h-28z|K:M2 15h10v2h-10zM20 15h10v2h-10zM18 17h2v13h-2z|b:M2 7h5v12h-5zM25 7h5v12h-5zM10 25h12v5h-12z",
    componentesHid: "k:M2 6h16v7h-16zM7 13h6v7h-6z|b:M2 4h3v11h-3zM15 4h3v11h-3zM5 19h10v4h-10z|k:M20 20h4a6 6 0 0 1 6 6v4h-5v-3a2 2 0 0 0-2-2h-3z|b:M22 4h8v11h-8z|v:M24 7h4v5h-4z",
    tubo: "k:M2 5h12a13 13 0 0 1 13 13v12h-9v-12a4 4 0 0 0-4-4h-12z|j:M2 5h12a13 13 0 0 1 13 13v12h-2v-12a11 11 0 0 0-11-11h-12z|b:M2 3h5v13h-5zM16 25h13v5h-13z",
    conexao: "k:M5 8h9a10 10 0 0 1 10 10v7h-8v-7a2 2 0 0 0-2-2h-9z|b:M2 5h7v14h-7zM13 22h14v7h-14z|c:M2 16h7v3h-7zM24 22h3v7h-3z",
    aparelho: "b:M7 2h18v9h-18z|c:M7 9h18v2h-18z|a:M6 12h20c0 6-3 9-7 10h-6c-4-1-7-4-7-10z|k:M9 13h14c-1 4-3 6-7 6s-6-2-7-6z|b:M12 22h8l1 8h-10z",
    linhaRef: "b:M2 6h8v20h-8zM22 6h8v20h-8z|v:M4 6h2v20h-2zM26 6h2v20h-2z|led:M2 16h28|e:M13 13h6v6h-6z",
    cotarIguais: "b:M2 19h28v8h-28z|s:M2 4h2v12h-2zM15 4h2v12h-2zM28 4h2v12h-2z|e:M4 7h11v2h-11zM17 7h11v2h-11z|e:M8 11h3v2h-3zM8 14h3v2h-3zM21 11h3v2h-3zM21 14h3v2h-3z",
    cotaPlanilha: j("a:M2 13h22v16h-22z|e:M2 13h22v4h-22z|v:M2 21h22v1h-22zM2 25h22v1h-22zM9 17h1v12h-1z|s:M2 2h2v8h-2zM28 2h2v8h-2z|e:M4 5h24v2h-24z"),
    exaustor: "b:M3 3h26v26h-26z|v:c 16 16 11|k:M16 16c-1-8 7-10 8-5s-4 5-8 5zM16 16c7 4 5 11 0 11s-3-6 0-11zM16 16c-8 4-13-1-10-5s6 1 10 5z|a:c 16 16 2.500",
    exaustorAuto: j("b:M2 2h22v22h-22z|v:c 13 13 9|c:M13 13c-1-7 6-8 7-4s-3 4-7 4zM13 13c6 3 4 9 0 9s-3-5 0-9zM13 13c-7 3-11-1-8-4s5 1 8 4z", S.auto),
    ventRenovacao: "b:M6 10h20v20h-20zM9 13v14h14v-14z|v:M9 13h14v14h-14z|e:M2 17h12v-4l7 6-7 6v-4h-12z|e:M12 2h8v5h3l-7 6-7-6h3z",
    ventCoifa: "k:M10 12h12l8 10h-28z|b:M12 2h8v10h-8z|c:M2 22h28v4h-28z|S:M8 28h3v2h-3zM15 28h3v2h-3zM22 28h3v2h-3z",
    ventDutos: j(bx(iso(9, 14), 0, 0, 0, 10, 3.500, 3.500, A), "v:" + pol(iso(9, 14), [[10, .500, .5], [10, 3, .5], [10, 3, 3], [10, .500, 3]]), "s:M6 3h2v6h-2zM18 8h2v5h-2z"),
    ventPiso: j(bx(iso(16, 13), 0, 0, 0, 7, 7, 2), "v:" + pol(iso(16, 13), [[2, 2, 2], [5, 2, 2], [5, 5, 2], [2, 5, 2]]), "e:M13 15v-8h-4l7-6 7 6h-4v8l-3 1z"),
    detalheAlvo: j("b:M2 3h22v18h-22z|v:M5 6h16v2h-16zM5 10h16v2h-16zM5 14h9v2h-9z", "kh:c 21 20 8|s:M20 14h2v12h-2zM15 19h12v2h-12z"),
    verificarSistemas: j("b:M2 6h15v7h-15zM11 13h6v11h-6z|c:M2 4h3v11h-3zM9 22h10v4h-10z", "eh:M15 21l3-3 4 4 6-7 3 3-9 10z"),
    legendaTubulacao: "b:M4 4h24v24h-24z|v:M7 8h6v2h-6zM7 15h6v2h-6zM7 22h6v2h-6z|e:M15 7h10v4h-10zM15 14h4v4h-4zM21 14h4v4h-4z|v:M15 21h10v4h-10z",
    tabela: tabela(2, 4, 28, 24),
    ifcImportar: j(DOC, "eh:M30 21h-6v-5l-8 7 8 7v-5h6z"),
    pia: "c:M2 13h28v3h-28z|k:M5 16h22c0 7-4 10-8 10h-6c-4 0-8-3-8-10z|s:M9 13v-6a5 5 0 0 1 10 0v2h-3v-2a2 2 0 0 0-4 0v6z|b:M14 26h4v4h-4z",});

  /* ======================================================= ELÉTRICA */
  var RAIO = "M19 1l-14 18h8l-3 12 15-18h-9z", QUADRO = "b:M4 2h24v28h-24z|v:M7 5h18v22h-18z|a:M9 8h6v4h-6zM9 14h6v4h-6zM9 20h6v4h-6z|k:M17 8h6v4h-6zM17 14h6v4h-6zM17 20h6v4h-6z";
  var QP = "b:M2 2h19v24h-19z|v:M5 5h13v18h-13z|a:M7 7h4v4h-4zM7 13h4v4h-4zM12 7h4v4h-4zM12 13h4v4h-4z";
  g({
    eletroduto: "b:M2 20h9a6 6 0 0 0 6-6v-12h9v12a15 15 0 0 1-15 15h-9z|k:M2 23h9a9 9 0 0 0 9-9v-12h3v12a12 12 0 0 1-12 12h-9z|c:M15 2h13v4h-13zM2 18h4v12h-4z",
    caixaPassagem: j(bx(iso(16, 16), 0, 0, 0, 6, 6, 5), "k:" + pol(iso(16, 16), [[1, 1, 5], [5, 1, 5], [5, 5, 5], [1, 5, 5]]), "v:" + pol(iso(16, 16), [[2, 6, 1.500], [4, 6, 1.500], [4, 6, 3.500], [2, 6, 3.500]]) + pol(iso(16, 16), [[6, 2, 1.500], [6, 4, 1.500], [6, 4, 3.500], [6, 2, 3.500]])),
    luminaria: "s:M15 2h2v7h-2zM10 2h12v2h-12z|b:M12 8h8l8 11h-24z|c:M4 19h24v3h-24z|k:M10 22h12a6 5 0 0 1-12 0z|S:M4 26h3v3h-3zM25 26h3v3h-3zM15 29h2v2h-2z",
    quadro: QUADRO,
    aparelhosEle: "b:M3 3h15v26h-15z|c:M3 12h15v2h-15z|v:M14 6h2v4h-2zM14 17h2v6h-2z|k:M20 12h10v17h-10z|s:M23 5h1v7h-1zM26 5h1v7h-1z|K:M22 15h6v5h-6z",
    eleProjeto: j(planta(), "eh:M23 8l-12 13h7l-3 10 14-14h-8z"),
    pontos: j("s:M2 3h26v20h-26zM5 6v14h9v-6h2v6h9v-14z|S:M8 9h3v3h-3zM19 9h3v3h-3zM8 15h3v3h-3z", S.auto),
    eleIlum: "b:M2 4h28v5h-28z|s:M15 9h2v5h-2z|k:M10 14h12l3 6h-18z|e:M8 23h3l-2 6h-3zM15 23h3v6h-3zM21 23h3l2 6h-3z",
    aparelhoPonto: j("b:M2 3h16v22h-16z|c:M2 11h16v2h-16z|v:M14 5h2v4h-2zM14 15h2v5h-2z", "kh:M17 15h13v14h-13z|s:M21 19h1v4h-1zM25 19h1v4h-1zM23 24h1v3h-1z"),
    circuitos: j("s:M15 2h2v6h-2zM4 13h24v2h-24zM15 8h2v5h-2z|k:M2 15h7v10h-7zM12.500 15h7v10h-7zM23 15h7v10h-7z|s:M5 25h2v5h-2zM15 25h2v5h-2zM25 25h2v5h-2z|b:M10 4h12v6h-12z"),
    circAuditar: j(QP, S.visto), eleAuditar: j(planta(), "eh:M15 21l3-3 4 4 6-7 3 3-9 10z"), eleCriterios: j("b:M3 2h20v26h-20z|e:M14 5l-8 10h5l-2 8 9-11h-5z", S.regra), circCriterios: j(QP, S.regra),
    alimentador: "b:M2 4h9v24h-9zM21 4h9v24h-9z|v:M4 8h5v6h-5zM23 8h5v6h-5z|k:M11 17h10v5h-10z|K:M11 20h10v2h-10z",
    quadroAlim: j(QP, S.raio), curto: "b:M2 6h10v6h-10zM20 6h10v6h-10zM2 21h10v6h-10zM20 21h10v6h-10z|r:M18 3l-8 13h5l-2 13 10-15h-6z",
    subestacao: "b:M4 10h24v18h-24z|k:c 13 19 6;c 19 19 6|E:c 16 19 3|s:M8 3h2v7h-2zM15 3h2v7h-2zM22 3h2v7h-2z|c:M2 28h28v2h-28z",
    spda: j("b:M4 18h24v12h-24z|s:M15 6h2v12h-2z|v:M8 22h5v8h-5zM18 22h6v4h-6z|e:M21 1l-6 8h4l-1 5 7-8h-4z|K:M2 16h28v2h-28zM27 18h2v12h-2z"),
    spdaRisco: j("b:M3 14h17v14h-17z|v:M7 18h4v10h-4zM14 18h4v4h-4z|k:M14 1l-7 9h4l-1 4 7-8h-4z", S.calc),
    fotovoltaica: "k:M6 8h20l4 18h-28z|s:M13 8h1l-1 18h-1zM19 8h1l1 18h-1zM4 14h23v1h-23zM3 20h26v1h-26z|b:M13 26h6v4h-6z|e:c 26 4 3",
    docEletrico: j(DOC, "e:M15 10l-7 8h4l-2 8 8-10h-4z"), pranchaEletrica: j(FOLHA, "e:M14 7l-7 8h4l-2 7 8-9h-4z"),});

  /* ======================================================= ACABAMENTOS */
  g({
    revestimento: j("b:M2 3h28v4h-28z", "k:M2 9h13v9h-13zM17 9h13v9h-13zM2 20h13v9h-13z|b:M17 20h13v9h-13z"),
    azulejo: "k:M3 3h12v12h-12zM17 17h12v12h-12z|b:M17 3h12v12h-12zM3 17h12v12h-12z",
    dividirFace: "b:M4 5h12v22h-12z|k:M16 5h12v22h-12z|sh:M15 1h2v5h-2zM15 9h2v5h-2zM15 17h2v5h-2zM15 25h2v6h-2z",
    cebola: j(bx(iso(11, 15), 0, 0, 0, 7.500, 1.500, 5.500), bx(iso(11, 15), 0, 1.500, 0, 7.500, 1, 4.500, W), bx(iso(11, 15), 0, 2.500, 0, 7.500, 1.500, 3, A), bx(iso(11, 15), 0, 4, 0, 7.500, 1, 1.500)),
    presets: "b:M2 3h13v12h-13zM17 3h13v12h-13zM2 17h13v12h-13z|k:M17 17h13v12h-13z|v:M2 9h13v2h-13zM22 3h2v12h-2z|c:M5 20h7v6h-7z",
    paginarParede: "b:M2 3h8v8h-8zM12 3h8v8h-8zM22 3h8v8h-8zM2 13h8v8h-8zM22 13h8v8h-8zM2 23h8v6h-8zM12 23h8v6h-8zM22 23h8v6h-8z|k:M12 13h8v8h-8z",
    forro: "s:M2 3h28v3h-28z|S:M7 6h2v9h-2zM15 6h2v9h-2zM23 6h2v9h-2z|k:M2 15h28v6h-28z|K:M2 19h28v2h-28z|c:M2 26h28v3h-28z",
    sanca: "b:M2 3h28v5h-28z|b:M2 8h6v21h-6z|k:M8 13h12v5h-12zM16 8h4v5h-4z|e:M22 10h3v2h-3zM24 13h3v2h-3zM22 16h3v2h-3z",
    forroEstrutura: "b:M2 3h28v4h-28z|s:M6 7h2v8h-2zM15 7h2v8h-2zM24 7h2v8h-2z|k:M2 15h28v4h-28z|k:M4 19h6v8h-6zM13 19h6v8h-6zM22 19h6v8h-6z",
    lampadaEmb: "b:M2 3h28v6h-28z|c:M8 9h16v4h-16z|k:M10 13h12l6 13h-24z|S:M2 28h28v2h-28z",
    mobAuto: j("b:M2 10h20v10h-20z|a:M5 5h14v8h-14z|c:M2 8h4v12h-4zM18 8h4v12h-4z|s:M3 20h3v4h-3zM18 20h3v4h-3z", S.auto),
    mobOpcoes: j("b:M2 10h20v10h-20z|a:M5 5h14v8h-14z|c:M2 8h4v12h-4zM18 8h4v12h-4z|s:M3 20h3v4h-3z", S.regra),
    mobAuditar: j("b:M2 10h20v10h-20z|a:M5 5h14v8h-14z|c:M2 8h4v12h-4zM18 8h4v12h-4z|s:M3 20h3v4h-3z", S.visto),
    marmAmbiente: j(bx(iso(10, 14), 0, 0, 0, 9, 4, 3.500), bx(iso(10, 14), -.5, 0, 3.500, 10, 4.500, 1, A)),
    marmBanho: "b:M4 2h24v11h-24z|k:M2 18h28v5h-28z|a:M9 13h14v5h-14z|c:M6 23h20v7h-20z|v:M15 25h2v3h-2z",
    marmCozinha: "k:M2 12h28v4h-28z|b:M3 16h26v14h-26z|v:M5 19h7v9h-7zM14 19h7v9h-7zM23 19h4v9h-4z|c:M18 9h9v3h-9z|s:M8 12v-7h6v3h-3v4z",
    marmExecutivo: j(FOLHA, "e:M5 9h18v3h-18z|v:M6 13h5v7h-5zM12 13h5v7h-5z"),
    marmOrcamento: j(DOC, "e:M8 13h12v3h-12z|v:M8 18h12v2h-12zM8 22h7v2h-7z|E:M17 22h4v5h-4z")
  });

  /* ======================================================= VOLUME */
  g({
    extrusao: j(bx(iso(16, 21), 0, 0, 0, 5.500, 5.500, 2), bx(iso(16, 21), 0, 0, 2, 5.500, 5.500, 3, A), "eh:M15 9v-2h-4l5-6 5 6h-4v2z"),
    revolucao: "b:M16 3c8 0 12 3 12 7s-3 5-6 6 6 3 6 8-4 6-12 6z|c:M16 3c-8 0-12 3-12 7s3 5 6 6-6 3-6 8 4 6 12 6z|eh:M15 1h2v6h-2zM15 9h2v6h-2zM15 17h2v6h-2zM15 25h2v6h-2z",
    varredura: "k:M4 21c8 0 7-14 15-14h9v9h-8c-5 0-5 14-13 14h-3z|b:M2 19h6v11h-6z|c:M26 5h4v13h-4z",
    unir: "b:M2 11h19v19h-19z|k:M11 2h19v19h-19z|j:M11 11h10v10h-10z",
    subtrair: "b:M2 2h19v9h-10v10h-9z|led:M12 12h17v17h-17z|k:M12 12h9v9h-9z",
    empurrar: j(bx(iso(13, 18), 0, 0, 0, 6, 6, 4.500), "k:" + pol(iso(13, 18), [[0, 0, 4.500], [6, 0, 4.500], [6, 6, 4.500], [0, 6, 4.500]]), "eh:M12 13v-7h-3l4-5 4 5h-3v7z")
  });

  /* ======================================================= TERRENO E VIAS */
  var MONTE = "M2 24c4-2 5-12 10-12s5 5 9 4 5-8 9-8v21h-28z";
  g({
    terreno: "b:" + MONTE + "|k:M2 24c4-2 5-12 10-12s5 5 9 4 5-8 9-8v5c-4 0-5 7-9 8s-5-4-9-4-6 11-10 12z",
    curvas: "k:M2 9c6-8 12 2 18-3 4-3 7-3 10 0v4c-4-3-6-2-9 1-6 5-12-5-19 3z|b:M2 18c6-8 12 2 18-3 4-3 7-3 10 0v4c-4-3-6-2-9 1-6 5-12-5-19 3z|k:M2 27c6-8 12 2 18-3 4-3 7-3 10 0v4c-4-3-6-2-9 1-6 5-12-5-19 3z",
    pontosLevantamento: "b:M2 25h28v5h-28z|k:M8 4a5 5 0 0 1 5 5c0 4-5 9-5 9s-5-5-5-9a5 5 0 0 1 5-5zM23 8a5 5 0 0 1 5 5c0 4-5 9-5 9s-5-5-5-9a5 5 0 0 1 5-5z|s:c 8 9 2;c 23 13 2",
    entorno: "c:M2 27h28v3h-28z|b:M2 13h8v14h-8zM22 9h8v18h-8z|k:M11 4h10v23h-10z|v:M4 16h4v2h-4zM4 20h4v2h-4zM24 12h4v2h-4zM24 16h4v2h-4zM24 20h4v2h-4z|s:M13 7h2v2h-2zM17 7h2v2h-2zM13 12h2v2h-2zM17 12h2v2h-2zM13 17h2v2h-2zM17 17h2v2h-2z",
    entornoVer: j("b:M2 11h7v13h-7zM18 7h6v13h-6z|k:M10 3h7v21h-7z", S.olho), entornoRemover: j("b:M2 11h7v15h-7zM19 7h8v12h-8z|c:M10 3h8v23h-8z", S.xis),
    plataforma: j("c:M2 30l7-10h14l7 10z", "k:M7 14h18v6h-18z", "b:M2 24l5-4h2l-7 10zM30 24l-5-4h-2l7 10z", "e:M14 2h4v5h4l-6 6-6-6h4z"),
    norte: "b:c 16 17 13|k:M16 1l7 22-7-5-7 5z|K:M16 1l7 22-7-5z",
    arvore: "k:c 16 11 9;c 9 16 6;c 23 16 6|b:M14 18h4v12h-4z|S:M6 28h20v2h-20z",
    cerca: "b:M3 7l3-4 3 4v23h-6zM13 7l3-4 3 4v23h-6zM23 7l3-4 3 4v23h-6z|k:M1 11h30v4h-30zM1 21h30v4h-30z",
    cercaDivisa: "b:M4 4h24v24h-24zM8 8v16h16v-16z|k:M2 2h6v6h-6zM13 2h6v6h-6zM24 2h6v6h-6zM2 13h6v6h-6zM24 13h6v6h-6zM2 24h6v6h-6zM13 24h6v6h-6zM24 24h6v6h-6z|S:M11 15h10v2h-10z",
    cercasLista: j("a:M2 13h28v16h-28z|v:M5 20h22v2h-22zM5 24h14v2h-14z|e:M2 13h28v4h-28z", "b:M4 3h4v9h-4zM12 3h4v9h-4zM20 3h4v9h-4z|s:M2 6h26v2h-26z"),
    superficies: "b:M2 20l9-6 10 5 9-6v9l-9 6-10-5-9 6z|k:M2 11l9-6 10 5 9-6v7l-9 6-10-5-9 6z",
    compararSup: "b:M2 8c8-6 18 8 28 0v8c-10 8-20-6-28 0z|k:M2 21c8-6 18 8 28 0v7c-10 6-20-6-28 0z|s:M7 13h2v7h-2zM23 14h2v7h-2z",
    supXml: j(DOCL, "v:M7 10h8v2h-8z|kh:M14 23c5-5 9 3 16-2v7c-7 5-11-3-16 2z"),
    terrenoMapa: j("b:M2 6l9-3 10 3 9-3v23l-9 3-10-3-9 3z|c:M11 3l10 3v23l-10-3z", "eh:M16 4a6 6 0 0 1 6 6c0 5-6 11-6 11s-6-6-6-11a6 6 0 0 1 6-6z|s:c 16 10 2.500"),
    secaoVia: "c:M2 22l6-6h16l6 6v7h-28z|k:M8 12h16v4h-16z|s:M15 9h2v3h-2zM8 9h2v3h-2zM22 9h2v3h-2z|b:M2 18h5v4h-5zM25 18h5v4h-5z",
    corredor: "c:M12 3h8l10 26h-28z|k:M12 3h2l-6 26h-6zM20 3h-2l6 26h6z|s:M15 5h2v4h-2zM15 12h2v5h-2zM14 20h4v8h-4z",
    intersecao: "c:M11 2h10v9h9v10h-9v9h-10v-9h-9v-10h9z|k:c 16 16 5|s:M15 3h2v5h-2zM15 24h2v5h-2zM3 15h5v2h-5zM24 15h5v2h-5z",
    eixoViaVer: j("c:M8 2h7l8 22h-22z|s:M11 4h2v4h-2zM11 11h2v5h-2z", S.olho),
    familiasVia: "c:M2 19h28v4h-28z|k:M4 23h4v7h-4zM24 23h4v7h-4z|b:M2 8h28v5h-28z|s:M5 13h2v6h-2zM15 13h2v6h-2zM25 13h2v6h-2z",
    eixoVia: "c:M2 30c0-14 14-12 14-28h13c0 20-14 16-14 28z|e:M8 27h2v3h-2zM10 21h2v4h-2zM15 15h2v4h-2zM19 9h2v4h-2zM21 3h2v4h-2z",
    greide: "s:M2 2h2v28h-2zM2 28h28v2h-28z|b:M6 26v-9l8-5 8 6 8-5v13z|k:M6 13l24-7v4l-24 7z",
    curvasVia: "c:M3 30v-6c0-12 9-19 21-19h6v9h-6c-8 0-12 4-12 10v6z|k:M7 30v-6c0-10 7-15 17-15h6v1h-6c-9 0-16 5-16 14v6z|e:M21 22h9v3h-9zM21 27h6v3h-6z",
    notasServico: j(DOC, "e:M8 12h3v3h-3zM8 18h3v3h-3zM8 24h3v3h-3z|v:M13 13h8v2h-8zM13 19h8v2h-8zM13 25h6v2h-6z"),
    pranchaVia: j(FOLHA, "e:M5 21c0-8 8-4 9-13h4c-1 12-9 8-9 13z|v:M5 8h5v2h-5z")
  });

  /* ======================================================= INFRAESTRUTURA */
  g({
    chuva: "b:M8 17a6 6 0 0 1-1-12 8 8 0 0 1 15-1 7 7 0 0 1 2 13z|k:M8 20h3l-3 10h-3zM15 20h3l-3 10h-3zM22 20h3l-3 10h-3z",
    quimica: "b:M12 2h8v9l9 16v3h-26v-3l9-16z|k:M9 19h14l5 9h-24z|s:M10 2h12v2h-12z",
    redeAgua: "k:M2 13h28v6h-28zM13 2h6v28h-6z|b:c 16 16 7|s:M15 11h2v10h-2zM11 15h10v2h-10z",
    tanque: "c:M2 9h5l4 16h10l4-16h5v3h-3l-4 17h-14l-4-17h-3z|k:M8 13h16l-3 12h-10z|j:M8 13h16l-1 3h-14z|b:M2 6h6v3h-6zM24 6h6v3h-6z",
    loteamento: "b:M2 3h8v10h-8zM12 3h8v10h-8zM22 3h8v10h-8zM2 19h8v10h-8zM22 19h8v10h-8z|k:M12 19h8v10h-8z|c:M2 15h28v2h-28z",
    bueiro: "c:M4 8h24v20h-24z|k:c 16 18 8|v:c 16 18 5|s:M2 4h28v4h-28z",
    poste: "s:M7 4h3v26h-3z|b:M7 2h18v4h-18z|k:M19 6h9v4h-9z|k:M20 12h7l3 14h-13z|c:M3 28h11v2h-11z",
    placaVia: "k:M16 2l13 13-13 9-13-9z|s:M15 6h2v7h-2zM15 15h2v2h-2z|b:M14 22h4v8h-4z|c:M9 28h14v2h-14z",
    contencao: "c:M14 6c6-2 11-2 16-2v26h-16z|k:M8 3h6v27h-6z|s:M14 10h12v2h-12zM14 18h12v2h-12z|b:M2 26h6v4h-6z|b:M25 8h4v6h-4zM25 16h4v6h-4z",
    contMuro: "c:M16 5c5-2 10-2 14-2v27h-14z|k:M10 3h6v21h-6zM4 24h22v6h-22z|b:M2 20h8v4h-8z",
    contCortina: "c:M16 6h14v24h-14z|k:M4 2h4v28h-4zM10 2h4v28h-4z|S:M18 10h10v2h-10zM18 16h10v2h-10zM18 22h10v2h-10z",
    contTirante: "c:M12 3h18v27h-18z|b:M7 2h5v28h-5z|k:M2 5h5v7h-5z|e:M7 7l19 10-1 3-19-10z|k:M22 15l8 4-2 6-8-4z",
    contGrampeado: "c:M12 3h18v27h-10z|b:M8 2h4l8 28h-5z|e:M11 7h16v2h-16zM13 14h15v2h-15zM15 21h14v2h-14z|k:M8 5h4v6h-4zM10 12h4v6h-4zM12 19h4v6h-4z",
    terraEquip: "k:M9 7h10v13h-13v-6z|v:M11 9h5v5h-6z|b:M2 21h20v6h-20z|v:M5 23h3v2h-3zM10 23h3v2h-3zM15 23h3v2h-3z|s:M19 10l7-5 3 2-1 12-3-1v-8l-6 4z|b:M22 18h8l-2 6h-6z",
    terraAterro: "c:M2 21h28v9h-28z|k:M10 9h12l8 12h-28z|K:M7 14h18l2 3h-22z|e:M14 1h4v3h4l-6 5-6-5h4z",
    barragem: "b:M13 7h6l11 21h-28z|c:M16 7h3l11 21h-14z|k:M2 12h9l-9 16z|S:M20 25h10v3h-10z",
    ferrovia: "e:M10 2h3v28h-3zM19 2h3v28h-3z|b:M4 4h6v4h-6zM13 4h6v4h-6zM22 4h6v4h-6zM4 12h6v4h-6zM13 12h6v4h-6zM22 12h6v4h-6zM4 20h6v4h-6zM13 20h6v4h-6zM22 20h6v4h-6z",
    tunel: "c:M3 29v-13a13 13 0 0 1 26 0v13h-4v-12a9 9 0 0 0-18 0v12z|k:M7 29v-12a9 9 0 0 1 18 0v12h-3v-11a6 6 0 0 0-12 0v11z|v:M10 29v-11a6 6 0 0 1 12 0v11z|s:M15 22h2v2h-2zM14 26h4v3h-4z",
    ponte: "k:M2 11h28v5h-28z|b:M6 16h5v14h-5zM21 16h5v14h-5z|s:M2 5h2v6h-2zM9 5h2v6h-2zM15 5h2v6h-2zM21 5h2v6h-2zM28 5h2v6h-2zM2 5h28v2h-28z|S:M12 26h8v2h-8z",
    pavimentacao: j(bx(iso(16, 19), 0, 0, 0, 6.500, 5.500, 2, W), bx(iso(16, 14), 0, 0, 0, 6.500, 5.500, 2, N), bx(iso(16, 9), 0, 0, 0, 6.500, 5.500, 2, A)),
    entorno3d: j(bx(iso(16, 16), 0, 0, 0, 7, 7, 1), bx(iso(16, 16), .5, .5, 1, 2.500, 2.500, 4), bx(iso(16, 16), 4, .5, 1, 2.500, 2.500, 2.500), bx(iso(16, 16), .5, 4, 1, 2.500, 2.500, 2), bx(iso(16, 16), 3.700, 3.700, 1, 2.800, 2.800, 6, A)),
    intercepta: "b:M2 2h4v4h-4z"
  });
  delete G.intercepta;

  /* ======================================================= ANOTAR */
  /* a linha de cota com setas cheias: o mesmo desenho em todas as cotas */
  function cotaH(x0, x1, y, h) { return "s:" + rs([x0, y - h, 2, h * 2], [x1 - 2, y - h, 2, h * 2]) + "|e:" + R(x0 + 2, y - 1, x1 - x0 - 4, 2) + "M" + (x0 + 2) + " " + y + "l5-4v8zM" + (x1 - 2) + " " + y + "l-5 4v-8z"; }
  var PECA = "b:M2 17h28v10h-28z|c:M2 24h28v3h-28z", TXT = "M12 3h8l10 26h-6l-2-6h-12l-2 6h-6zM16 9l-4 9h8z";
  g({
    area: "S:M4 4h24v24h-24zM6 6v20h20v-20z|b:M8 8h16v16h-16z|e:M9 7h2l14 14v4h-4l-14-14v-4zM25 7v4l-14 14h-4v-4l14-14z|s:M2 2h6v6h-6zM24 2h6v6h-6zM2 24h6v6h-6zM24 24h6v6h-6z",
    angulo: "b:M3 27l18-23a28 28 0 0 1 8 23z|k:M10 18a13 13 0 0 1 6 9h-13z|s:M2 26h28v3h-28zM2 26l18-23 3 2-17 21z",
    snap: "b:M4 3h8v14a4 4 0 0 0 8 0v-14h8v14a12 12 0 0 1-24 0z|k:M4 3h8v6h-8zM20 3h8v6h-8z",
    medirLongo: "b:M2 21h28v8h-28z|v:M6 21h1v4h-1zM11 21h1v4h-1zM16 21h1v4h-1zM21 21h1v4h-1zM26 21h1v4h-1z|le:M4 15l8-9 8 7 8-9|kh:c 5 14 2.500;c 12 6 2.500;c 20 13 2.500;c 27 5 2.500",
    cotaAlinhada: "b:M3 26l19-19 7 7-13 15h-13z|le:M3 19l16-16|e:M2 20l1-7 6 6zM20 2l-7 1 6 6z",
    cotaContinua: j("s:M2 3h2v12h-2zM12 3h2v12h-2zM28 3h2v12h-2z|e:M4 8h8v2h-8zM14 8h14v2h-14z|e:M4 9l4-3v6zM12 9l-4-3v6zM14 9l4-3v6zM28 9l-4-3v6z", PECA),
    cotaSelecao: j(cotaH(2, 24, 7, 5), "b:M2 15h22v11h-22z", "ah:M15 13l15 9-7 2-3 7z"),
    cotarVista: j("s:M9 9h21v20h-21zM12 12v14h7v-8h2v8h6v-14z", "s:M9 2h2v5h-2zM28 2h2v5h-2zM2 9h5v2h-5zM2 27h5v2h-5z|e:M11 4h17v2h-17zM4 11h2v16h-2z"),
    cotasAuto: j(cotaH(2, 24, 7, 5), "b:M2 15h22v11h-22z", S.auto),
    cotaDesloc: "s:M4 15v14h-2v-14zM30 15v14h-2v-14z|e:M4 21h24v2h-24zM4 22l6-5v10zM28 22l-6 5v-10z|b:M6 2h20v12h-20z|v:M9 5h3v6h-3zM14 5h3v6h-3zM19 5h3v6h-3z",
    cotaRadial: "b:c 15 17 13|le:M15 17l10-10|e:M29 3l-9 3 6 6z|s:c 15 17 2.500",
    cotaDiametro: "b:c 16 16 13|le:M8 24l16-16|e:M27 5l-9 3 6 6zM5 27l9-3-6-6z",
    cotaArco: "b:M3 28a16 16 0 0 1 26 0l-7 3a9 9 0 0 0-12 0z|le:M4 16a17 17 0 0 1 24 0|e:M1 20l1-10 7 5zM31 20l-1-10-7 5z",
    cotaNivel: "k:M4 6h16l-8 11z|s:M2 17h28v3h-28zM20 6h10v2h-10z|b:M2 21h28v8h-28z",
    cotaInclinacao: "b:M2 27l28-15v17h-28z|le:M4 17l19-10|e:M28 4l-9 1 4 7z",
    cotaCoordenada: "s:M15 12h2v18h-2zM2 19h28v2h-28z|k:c 16 20 6|b:M18 3h12v9h-12z|v:M20 6h8v1h-8zM20 9h6v1h-6z|s:c 16 20 1.500|b:M3 3h11v9h-11z",
    cotaFuracao: j(cotaH(4, 28, 6, 4), "b:M2 12h28v17h-28z|v:c 9 20 4;c 23 20 4|e:c 9 20 1.500;c 23 20 1.500"),
    cotasPadrao: j(cotaH(2, 24, 7, 5), "b:M2 15h22v11h-22z", S.regra),
    padraoCotas: "b:M4 4h24v24h-24z|v:M7 7h2v6h-2zM19 7h2v6h-2zM7 19h2v6h-2zM19 19h2v6h-2z|e:M9 9h10v2h-10zM9 21h10v2h-10z|v:M23 9h3v2h-3zM23 21h3v2h-3z",
    tiposTexto: "b:M2 6h20v5h-7v18h-6v-18h-7z|k:M18 15h12v4h-4v10h-4v-10h-4z",
    simbolo: "b:c 16 16 13|k:M16 5l7 19-7-4-7 4z",
    notaChave: "k:c 11 11 8|v:c 11 11 3|b:M18 14l12 12v4h-6v-4h-4v-4h-3l-3-4z",
    identificar: "kh:M10 2h20v15h-20z|v:M13 6h14v2h-14zM13 10h10v2h-10z|s:M10 16l3 2-6 9h-4z|b:c 6 26 5",
    identificarTodos: "k:M12 2h17v8h-17zM12 12h17v8h-17zM12 22h17v8h-17z|s:M3 5h9v2h-9zM3 15h9v2h-9zM3 25h9v2h-9zM3 5h2v22h-2z|v:M15 5h11v2h-11zM15 15h11v2h-11zM15 25h11v2h-11z"
  });

  /* ======================================================= DETALHAR E FOLHA */
  g({
    desLinha: "le:M6 26l20-20|sh:M2 24h6v6h-6zM24 2h6v6h-6z",
    linhaDetalhe: "b:M2 3h22v26h-22z|e:M6 23l13-15 2 2-13 15z|k:M20 14h10v10h-10z|v:M23 17h4v4h-4z",
    regiao: "k:M4 4h24v24h-24z|E:M4 12l8-8h4l-12 12zM4 24l20-20h4v0l-24 24zM12 28l16-16v4l-12 12z|S:M2 2h5v5h-5zM25 2h5v5h-5zM2 25h5v5h-5zM25 25h5v5h-5z",
    mascara: "b:M2 8h28v5h-28zM2 19h28v5h-28zM8 2h5v28h-5zM19 2h5v28h-5z|kh:M9 9h14v14h-14z",
    detalheComponente: "b:M4 4h24v24h-24z|k:M7 7h8v18h-8z|v:M18 7h7v7h-7zM18 17h7v8h-7z",
    estilosLinha: "s:M2 4h28v4h-28zM2 12h18v2h-18z|s:M2 18h5v2h-5zM9 18h5v2h-5zM2 24h3v2h-3zM7 24h3v2h-3zM12 24h3v2h-3z|eh:M26 12l4 4-12 12-6 2 2-6z",
    padroesLinha: "s:M2 4h28v4h-28z|e:M2 11h8v4h-8zM12 11h8v4h-8zM22 11h8v4h-8z|s:M2 18h12v4h-12zM16 18h4v4h-4zM22 18h8v4h-8z|e:M2 25h4v4h-4zM8 25h4v4h-4zM14 25h4v4h-4zM20 25h4v4h-4zM26 25h4v4h-4z",
    folhaRetangulo: "b:M4 7h24v18h-24z|k:M8 11h16v10h-16z|S:M2 5h5v5h-5zM25 22h5v5h-5z",
    folhaCirculo: "b:c 16 16 13|k:c 16 16 9|s:M15 11h2v10h-2zM11 15h10v2h-10z",
    folhaFormas: "k:c 10 10 8|b:M17 17h13v13h-13z|c:M23 3l7 11h-13z|b:M3 20h11v10h-11z",
    folhaPolilinha: "le:M4 26l7-16 9 9 8-14|sh:M2 23h5v5h-5zM9 7h5v5h-5zM18 17h5v5h-5zM25 3h5v5h-5z",
    folhaElipse: "b:M2 16a14 9 0 0 1 28 0a14 9 0 0 1-28 0z|k:M7 16a9 5 0 0 1 18 0a9 5 0 0 1-18 0z",
    folhaPoligono: "k:M16 2l13 10-5 16h-16l-5-16z",
    folhaSeta: "k:M2 11h14v-8l14 13-14 13v-8h-14z",
    folhaHachura: "b:M3 3h26v26h-26z|e:M5 13l8-8h4l-12 12zM5 24l19-19h3v1l-21 21h-1zM14 27l13-13v4l-9 9z",
    folhaCotar: j(cotaH(2, 30, 7, 5), folha(2, 14, 28, 16)),
    folhaChamada: "kh:M13 3h17v12h-17z|v:M16 7h11v2h-11zM16 11h7v2h-7z|s:M12 14l3 2-10 13h-3z",
    folhaTabelas: j(FOLHA, "e:M5 8h16v3h-16z|v:M5 13h16v1h-16zM5 17h16v1h-16zM10 11h1v9h-1zM15 11h1v9h-1z"),
    folhaEditar: j(folha(2, 4, 24, 18), S.lapis),
    folhaGirar: j(folha(2, 5, 20, 15), S.ciclo),
    folhaBiblioteca: "b:M3 3h26v26h-26z|v:M6 6h9v9h-9zM17 6h9v9h-9zM6 17h9v9h-9z|k:M17 17h9v9h-9z|s:M8 8h5v5h-5zM19 8h5v5h-5zM8 19h5v5h-5z",
    folhaSaida: j(folha(2, 4, 24, 18), S.dir),
    imagem: "b:M2 4h28v24h-28z|k:M5 7h22v18h-22z|a:c 21 12 3|E:M5 25l8-11 6 7 3-3 5 6v1z",
    folhaNorte: "b:c 16 18 12|k:M16 5l6 21-6-4-6 4z|s:M14 1h4v4h-4z",
    folhaEscala: "b:M2 8h28v9h-28z|k:M2 8h7v9h-7zM16 8h7v9h-7z|s:M2 21h2v4h-2zM9 21h2v4h-2zM16 21h2v4h-2zM23 21h2v4h-2zM28 21h2v4h-2zM2 25h28v2h-28z",
    folhaNuvem: "k:M8 27a6 6 0 0 1-4-10 6 6 0 0 1 4-10 6 6 0 0 1 9-3 6 6 0 0 1 9 5 6 6 0 0 1 2 10 6 6 0 0 1-7 8 7 7 0 0 1-13 0z|a:M10 12h12v8h-12z|v:M12 15h8v2h-8z",
    revisoes: "b:M4 4h24v24h-24z|e:M16 7l6 10h-12z|v:M7 20h18v2h-18zM7 24h12v2h-12z",
    nota: "a:M3 3h26v18h-13l-7 8v-8h-6z|e:M7 8h18v2h-18z|v:M7 12h18v2h-18zM7 16h10v2h-10z",
    camera: "b:M2 9h7l3-5h8l3 5h7v18h-28z|c:M2 9h28v3h-28z|k:c 16 18 6.500|K:c 16 18 3",
    pranchasProjeto: "c:M6 3h24v17h-24z|a:M2 8h24v20h-24z|e:M5 12h9v8h-9z|v:M16 12h7v2h-7zM16 16h7v2h-7z|c:M16 21h8v5h-8z"
  });

  /* ======================================================= VISTA E EXIBIR */
  g({
    visualPronto: j(CUBOP, "eh:M27 14l3 3-7 8-3-3zM19 23l3 3c0 3-3 5-7 5 2-2 1-6 4-8z"),
    modelosVista: "c:M9 2h21v17h-21z|b:M6 6h21v17h-21z|a:M2 10h22v19h-22z|e:M5 14h7v7h-7z|v:M14 14h7v2h-7zM14 18h7v2h-7zM5 24h16v2h-16z",
    visibilidade: j("b:M2 3h22v20h-22z|e:M5 6h4v4h-4zM5 12h4v4h-4z|v:M11 7h10v2h-10zM11 13h10v2h-10z", S.olho),
    categorias: j("b:M2 3h22v22h-22z|e:M5 6h4v4h-4zM5 12h4v4h-4zM5 18h4v4h-4z|v:M11 7h10v2h-10zM11 13h7v2h-7zM11 19h5v2h-5z", "kh:M14 14h16v3l-6 6v8l-4-3v-5l-6-6z"),
    linhasFinas: "s:M2 4h12v8h-12zM2 16h12v4h-12zM2 25h12v2h-12z|e:M18 7h12v2h-12zM18 17h12v2h-12zM18 25h12v2h-12z|S:M15 2h2v28h-2z",
    linhasOcultas: "led:M3 3h26v26h-26z|b:M8 8h16v16h-16z|k:M8 8h16v5h-16z",
    linhasOcultasTirar: j("ld:M3 3h20v20h-20z|b:M8 8h10v10h-10z", S.xis),
    estilosObjeto: j("b:M2 3h12v10h-12zM2 16h12v10h-12z|k:M17 3h12v10h-12z", S.lapis),
    apresentar: "b:M2 3h28v20h-28z|v:M5 6h22v14h-22z|k:M12 8l9 5-9 5z|c:M13 23h6v4h-6zM8 27h16v3h-16z",
    unreal: j("b:c 13 13 11|k:M9 7l10 6-10 6z", S.dir),
    renderFisico: "b:M2 9h7l3-5h8l3 5h7v18h-28z|c:M2 9h28v3h-28z|k:c 16 18 6.500|a:M16 12a6 6 0 0 1 6 6h-6z",
    renderIa: j("b:M2 7h6l2-4h6l2 4h6v15h-22z|k:c 13 14 5|K:c 13 14 2", S.auto),
    acabamentoIa: j("b:M2 3h10v10h-10zM14 3h10v10h-10zM2 15h10v10h-10z|k:M2 3h10v10h-10z", S.auto),
    galeriaRenders: "c:M8 4h22v18h-22z|b:M2 8h22v20h-22z|k:M5 11h16v14h-16z|E:M5 25l5-8 5 5 2-2 4 5z|a:c 17 14 2",
    construirDemolir: "b:M2 6h12v23h-12z|v:M5 10h2v3h-2zM9 10h2v3h-2zM5 16h2v3h-2zM9 16h2v3h-2zM5 22h6v7h-6z|k:M18 6h12v23h-12z|a:M21 10h2v3h-2zM25 10h2v3h-2zM21 16h2v3h-2zM25 16h2v3h-2zM21 22h6v7h-6z|s:M15 2h2v28h-2z",
    planta: j("s:M2 4h28v24h-28zM5 7v18h8v-7h3v7h11v-10h-6v-3h6v-5h-11v5h-3v-5z", "k:M5 7h8v18h-8z"),
    plantaNova: j("s:M2 3h24v20h-24zM5 6v14h7v-5h3v5h8v-14h-8v4h-3v-4z", S.mais),
    plantaForro: "s:M2 4h28v24h-28zM5 7v18h22v-18z|k:M7 9h5v5h-5zM14 9h5v5h-5zM21 9h4v5h-4zM7 16h5v7h-5zM14 16h5v7h-5zM21 16h4v7h-4z",
    plantaEstrutural: "s:M2 2h6v6h-6zM13 2h6v6h-6zM24 2h6v6h-6zM2 24h6v6h-6zM13 24h6v6h-6zM24 24h6v6h-6z|k:M8 3h5v4h-5zM19 3h5v4h-5zM8 25h5v4h-5zM19 25h5v4h-5zM3 8h4v16h-4zM14 8h4v16h-4zM25 8h4v16h-4z",
    corte: "led:M2 17h28|b:c 16 17 9|k:M1 5h10l-5 10zM21 5h10l-5 10z|s:M15 11h2v12h-2z",
    chamadaDetalhe: "ld:M3 3h18v18h-18z|b:M7 7h10v10h-10z|k:c 24 24 6|s:M19 19l2-2 2 3-2 2z|s:M21 23h6v2h-6z",
    chamadaCircular: "ld:c 12 12 9|b:M8 8h8v8h-8z|k:c 24 24 6|s:M21 23h6v2h-6z",
    vistaDesenho: "a:M2 4h28v24h-28z|e:M6 8h9v9h-9z|v:M18 8h8v2h-8zM18 12h8v2h-8zM6 21h20v2h-20z|c:M18 16h8v3h-8z",
    vistaDuplicar: "b:M3 3h17v19h-17z|c:M6 7h11v2h-11zM6 11h11v2h-11z|kh:M12 11h17v18h-17z|a:M15 15h11v3h-11z",
    vista3dSalvar: j(casa(1, "a"), S.entra),
    explodir: j(bx(iso(16, 18), 0, 0, 0, 6.500, 6.500, 1.500, W), bx(iso(16, 11), 0, 0, 0, 6.500, 6.500, 1.500, N), bx(iso(16, 4), 0, 0, 0, 6.500, 6.500, 1.500, A)),
    explodirMontar: j(bx(iso(16, 17), 0, 0, 0, 6.500, 6.500, 1.500, W), bx(iso(16, 14), 0, 0, 0, 6.500, 6.500, 1.500, N), "e:M14 1h4v7h4l-6 7-6-7h4z"),
    cotasVivas: j(cotaH(2, 30, 8, 5), "b:M6 16h20v13h-20z|k:M13 16h6v13h-6z"),
    recuperarVista: j(casa(1, "a"), S.ciclo),
    orbita: j(bx(iso(16, 13), 0, 0, 0, 3.500, 3.500, 3.500), "e:M4 11c-3 3-2 8 4 11 6 3 13 3 17 1v4l7-6-7-5v3c-5 2-10 1-14-1-5-2-6-5-4-7zM28 11c3 2 4 5 3 8l-3-2c0-2-1-3-3-4z"),
    voo: "k:M1 15l30-14-10 30-7-13z|K:M14 18l17-17-10 30z",
    mesa: "k:M2 8h28v6h-28z|b:M4 14h5v16h-5zM23 14h5v16h-5z|c:M9 18h14v5h-14z",
    vr: "b:M2 8h28v16h-9l-3-4h-4l-3 4h-9z|k:c 9.500 15 4;c 22.500 15 4|c:M4 5h24v3h-24z",
    pontosVista: j("b:M2 7h6l2-4h6l2 4h6v15h-22z|v:c 13 14 5|a:c 13 14 2", "kh:M18 16h12v15l-6-4-6 4z"),
    teclado: "b:M2 7h28v19h-28z|v:M5 10h4v4h-4zM11 10h4v4h-4zM17 10h4v4h-4zM23 10h4v4h-4zM5 16h4v4h-4zM23 16h4v4h-4z|e:M11 16h10v4h-10z|v:M8 22h16v2h-16z",
    cadeado: "s:M9 14v-4a7 7 0 0 1 14 0v4h-3v-4a4 4 0 0 0-8 0v4z|k:M5 14h22v15h-22z|v:M14 18h4v7h-4z",
    destravado: "s:M9 14v-4a7 7 0 0 1 13-3l-3 1a4 4 0 0 0-7 2v4z|b:M5 14h22v15h-22z|e:M14 18h4v7h-4z",
    olho: "b:M1 16c4-7 9-10 15-10s11 3 15 10c-4 7-9 10-15 10s-11-3-15-10z|k:c 16 16 6.500|E:c 16 16 3",
    olhoFechado: "S:M1 16c4-7 9-10 15-10s11 3 15 10c-4 7-9 10-15 10s-11-3-15-10zM16 10a6 6 0 1 0 .01 0z|v:c 16 16 3|eh:M5 3l3-2 20 27-3 2z",
    pavimentos: "b:M4 2h24v8h-24zM4 22h24v8h-24z|K:M2 11h28v10h-28z|k:M4 12h24v8h-24z|v:M7 4h4v4h-4zM14 4h4v4h-4zM21 4h4v4h-4zM7 24h4v4h-4zM14 24h4v6h-4zM21 24h4v4h-4z|a:M7 14h4v4h-4zM14 14h4v4h-4zM21 14h4v4h-4z",
    disciplinas: "b:M2 2h16v16h-16z|c:M18 7h5v16h-16v-5h11z|k:M23 12h7v18h-18v-7h11z",
    sistemas: "k:M2 6h13v5h-13zM10 11h5v10h-5zM15 21h15v5h-15z|b:c 6 8.500 5;c 25 23.500 5|c:M8 19h9v9h-9z",
    conjuntos: "led:M3 3h26v26h-26z|b:M7 7h8v8h-8z|k:M17 17h8v8h-8z|b:M17 7h8v8h-8zM7 17h8v8h-8z",
    coresCategoria: "b:M2 3h13v12h-13zM17 17h13v12h-13z|k:M17 3h13v12h-13z|c:M2 17h13v12h-13z",
    focoCategorias: "s:M15 1h2v7h-2zM15 24h2v7h-2zM1 15h7v2h-7zM24 15h7v2h-7z|b:c 16 16 10|k:c 16 16 5",
    cotaOculta: j("s:M2 4h2v12h-2zM28 4h2v12h-2z|S:M4 9h24v2h-24z|b:M2 19h28v9h-28z", "eh:M23 2l3 2-17 26-3-2z"),
    ambientes3d: j("b:" + pol(iso(16, 14), [[0, 0, 0], [7, 0, 0], [7, 0, 5.500], [0, 0, 5.500]]), "c:" + pol(iso(16, 14), [[0, 0, 0], [0, 7, 0], [0, 7, 5.500], [0, 0, 5.500]]), chao(iso(16, 14), 0, 0, 0, 7, 7, "v"), bx(iso(16, 14), 1.500, 1.500, 0, 4, 4, 3, A)),
    estiloVisual: "b:M16 3a13 13 0 0 1 0 26z|k:M16 3a13 13 0 0 0 0 26z|s:M15 1h2v30h-2z",
    ceu: "k:M4 4h24v18h-24z|a:M10 18a4 4 0 0 1 0-8 6 6 0 0 1 11-1 5 5 0 0 1 2 9z|c:M4 22h24v6h-24z",
    materiais: "k:c 11 11 9|j:c 8 8 3|b:M15 15h15v15h-15z|v:M15 19h15v1h-15zM15 24h15v1h-15zM22 15h1v4h-1zM19 20h1v4h-1zM26 20h1v4h-1zM22 25h1v5h-1z",
    diamante: "k:M9 3h14l7 9-14 18-14-18z|j:M9 3h14l7 9h-28z|K:M21 12h9l-14 18z",
    ortogonal: "b:M3 9h20v20h-20z|k:M3 9l6-6h20l-6 6z|c:M23 9l6-6v20l-6 6z",
    contornoLinhas: "s:M16 1l13 7v16l-13 7-13-7v-16zM16 4.500l-9 4.700 9 4.800 9-4.800zM6 12v10.500l8.500 4.500v-10.500zM26 12l-8.500 4.500v10.500l8.500-4.500z",
    caixaCorte: j("led:M3 3h26v26h-26z", bx(iso(16, 14), 0, 0, 0, 4.500, 4.500, 4.500, ["k", "b", "c"])),
    caixaSel: "led:M4 4h20v20h-20z|b:M8 8h10v10h-10z|S:M2 2h4v4h-4zM22 2h4v4h-4zM2 22h4v4h-4z|ah:M15 12l15 9-7 2-3 8z",
    /* os dois botões de tema: o da interface é a janela meio clara, meio escura; o da área de desenho é a folha de desenho com a lua */
    temaInterface: "s:M16 2a14 14 0 1 0 .01 0zM16 5v22a11 11 0 0 1 0-22z",
    temaTela: "s:M2 3h28v23h-28z|v:M5 6h11v17h-11z|k:M16 6h11v17h-11z|a:M8 9h5v2h-5zM8 13h5v2h-5zM8 17h5v2h-5z|E:M19 9h5v2h-5zM19 13h5v2h-5zM19 17h5v2h-5z|S:M12 28h8v2h-8z"
  });
  /* folha meio escura (risco claro) e meio clara (risco escuro): lê-se "o fundo do desenho", não "a janela" */
  G.temaTela = "c:M2 4h28v24h-28z|v:M4 6h12v20h-12z|a:M16 6h12v20h-12z|a:M7 10h9v2h-9zM7 10h2v12h-2zM7 20h9v2h-9z|e:M16 10h9v2h-9zM23 10h2v12h-2zM16 20h9v2h-9zM15 2h2v28h-2z";

  /* ======================================================= FOLHAS E JANELAS */
  g({
    prancha: j(FOLHA, "e:M5 9h9v8h-9z|v:M16 9h10v2h-10z"),
    novaFolha: j(folha(2, 4, 26, 18), S.mais),
    folhaDuplicar: "b:" + R(7, 3, 23, 17) + "|ah:" + R(2, 9, 23, 18) + "|e:M5 12h8v7h-8z|c:M15 21h8v4h-8z",
    folhaExcluir: j(folha(2, 4, 26, 18), S.xis),
    posicionar: j("a:M2 4h28v24h-28z", "c:M20 21h8v5h-8z|e:M6 8h12v10h-12z|v:M11 9h2v8h-2zM8 12h8v2h-8z"),
    tituloVista: "a:M2 4h28v24h-28z|c:M6 7h20v10h-20z|k:c 8 22.500 3|v:M13 20h13v2h-13zM13 23h8v2h-8z",
    carimbo: "a:M2 4h28v24h-28z|k:M15 15h13v11h-13z|v:M17 17h9v2h-9zM17 21h4v3h-4zM22 21h4v3h-4z|c:M5 7h8v2h-8z",
    gerarPranchas: j("c:M7 2h20v15h-20z|a:M2 6h20v16h-20z|v:M5 9h7v6h-7zM14 9h5v2h-5z", S.auto),
    revisoesFolha: j(folha(2, 4, 26, 18), "kh:M22 15l8 15h-16z|s:M21 20h2v5h-2zM21 26h2v2h-2z"),
    listaFolhas: "a:M2 3h8v7h-8zM2 13h8v7h-8zM2 23h8v7h-8z|e:M4 5h3v3h-3zM4 15h3v3h-3zM4 25h3v3h-3z|s:M13 5h17v3h-17zM13 15h17v3h-17zM13 25h12v3h-12z",
    listaVistas: "k:M2 3h8v7h-8zM2 13h8v7h-8zM2 23h8v7h-8z|s:M13 5h17v3h-17zM13 15h17v3h-17zM13 25h12v3h-12z",
    tabelaDemolicao: j(tabela(2, 3, 26, 22), S.xis), tabelaCobertura: j(tabela(2, 3, 26, 22), "kh:M14 26l8-9 8 9v4h-16z|v:M20 26h4v4h-4z"),
    tabelaConstrucao: j(tabela(2, 3, 26, 22), "bh:M14 17h16v13h-16z|v:M14 21h16v1h-16zM14 25h16v1h-16zM21 17h1v4h-1zM18 22h1v3h-1zM25 22h1v3h-1zM21 26h1v4h-1z"),
    tabelaEsquadrias: j(tabela(2, 3, 26, 22), "bh:M15 15h15v15h-15z|e:M17 17h5v11h-5zM23 17h5v11h-5z"),
    pranchaViva: j(folha(2, 4, 26, 18), "kh:M18 15l12 8-12 8z"),
    exportarDxf: j(DOCL, "v:M7 11h8v2h-8zM7 15h8v2h-8z", S.sai), exportarCad: j(DOCL, "le:M7 19l5-8 5 5", S.dir), exportarDwg: j(DOCL, "e:M7 10h8v7h-8z", S.dir),
    imprimir: "a:M8 2h16v8h-16z|b:M2 10h28v12h-28z|v:M5 13h3v2h-3z|k:M8 18h16v12h-16z|a:M11 21h10v2h-10zM11 25h7v2h-7z",
    janelas: "c:M8 2h22v17h-22z|s:M8 2h22v4h-22z|b:M2 11h22v18h-22z|e:M2 11h22v4h-22z",
    fecharInativas: j("c:M7 2h20v16h-20z|b:M2 7h20v16h-20z|s:M2 7h20v3h-20z", S.xis),
    guiaVistas: "b:M2 10h28v18h-28z|k:M2 4h12v6h-12z|c:M16 4h6v5h-6zM24 4h6v5h-6z|v:M5 14h22v2h-22zM5 19h14v2h-14z",
    ladoALado: "b:M2 4h13v24h-13zM17 4h13v24h-13z|S:M2 4h13v4h-13z|e:M17 4h13v4h-13z",
    novaVista: j("b:M2 3h23v20h-23z|s:M2 3h23v4h-23z", S.mais),
    expandir: "e:M2 2h10v3h-5l6 6-2 2-6-6v5h-3zM30 2v10h-3v-5l-6 6-2-2 6-6h-5v-3zM30 30h-10v-3h5l-6-6 2-2 6 6v-5h3zM2 30v-10h3v5l6-6 2 2-6 6h5v3z|b:M12 12h8v8h-8z",
    janelaNova: j("b:M2 9h19v20h-19z|s:M2 9h19v4h-19z", "eh:M16 2h14v14h-4v-7l-9 9-3-3 9-9h-7z"),
    navegadorOrg: "k:M2 3h9v6h-9z|b:M14 13h16v5h-16zM14 23h16v5h-16z|s:M5 9h2v18h-2zM7 14h7v2h-7zM7 25h7v2h-7z|c:M14 4h12v4h-12z",
    interfaceUi: "b:M2 4h28v24h-28z|s:M2 4h28v4h-28z|k:M4 10h7v16h-7z|c:M13 10h15v12h-15z|v:M13 24h15v2h-15z",
    organizarPaineis: "k:M2 4h9v24h-9z|b:M13 4h17v11h-17zM13 17h17v11h-17z",
    peleClassica: "b:M2 4h28v24h-28z|e:M2 4h28v3h-28z|v:M4 10h6v5h-6zM12 10h6v5h-6zM20 10h6v5h-6zM4 18h24v8h-24z"
  });

  /* ======================================================= ANALISAR, INCÊNDIO, QUANTITATIVOS, GERENCIAR */
  g({
    clash: "b:M2 2h18v18h-18z|k:M12 12h18v18h-18z|r:M12 12h8v8h-8z",
    checklist: "b:M4 4h24v26h-24z|c:M11 2h10v5h-10z|e:M7 11l2-2 2 2 3-4 2 2-5 6zM7 19l2-2 2 2 3-4 2 2-5 6zM7 26l2-2 2 2 3-3 2 1-5 5z|v:M18 11h7v2h-7zM18 18h7v2h-7zM18 25h7v2h-7z",
    plantaCorte: j("b:" + pol(iso(12, 18), [[0, 5, 0], [8, 5, 0], [8, 5, 5], [0, 5, 5]]) + "", "c:" + pol(iso(12, 18), [[8, 0, 0], [8, 5, 0], [8, 5, 5], [8, 0, 5]]), "k:" + pol(iso(12, 18), [[-1, -1, 5], [8.500, -1, 5], [8.500, 5, 5], [-1, 5, 5]]), "a:" + pol(iso(12, 18), [[1, 1, 5], [7, 1, 5], [7, 4, 5], [1, 4, 5]])),
    corte3d: j(bx(iso(12, 15), 0, 0, 0, 3.500, 6, 6), "k:" + pol(iso(12, 15), [[4.500, -1, -1], [4.500, 7, -1], [4.500, 7, 7], [4.500, -1, 7]]), bx(iso(12, 15), 5.500, 0, 0, 2.500, 6, 6)),
    cronograma: "b:M4 4h24v24h-24z|c:M4 4h24v5h-24z|e:M7 11h8v4h-8zM11 17h8v4h-8zM17 23h8v3h-8z",
    tarefas4d: "b:M3 5h26v24h-26z|c:M3 5h26v6h-26z|s:M8 2h3v6h-3zM21 2h3v6h-3z|v:M7 14h4v4h-4zM14 14h4v4h-4zM7 21h4v4h-4zM21 14h4v4h-4z|e:M14 21h4v4h-4zM21 21h4v4h-4z",
    curvaS: "s:M2 2h3v28h-3zM2 27h28v3h-28z|b:M8 21h4v6h-4zM14 16h4v11h-4zM20 9h4v18h-4zM26 6h4v21h-4z|le:M7 20c9 0 8-15 22-16",
    carbono: "k:M28 3c-14-1-22 4-22 13 0 3 1 6 3 8 9 4 19-1 19-21z|K:M28 3c-8 5-16 13-20 27l-3-1c3-12 11-21 23-26z",
    projLegal: j("b:M4 2h17v24h-17z|e:M13 5c0 4 4 5 4 9a5 5 0 0 1-10 0c0-3 3-3 3-6 1 1 2 1 3-3z", S.visto),
    incDados: j("b:M4 2h17v24h-17z|e:M13 5c0 4 4 5 4 9a5 5 0 0 1-10 0c0-3 3-3 3-6 1 1 2 1 3-3z", S.regra),
    extintor: "k:M9 14a6 6 0 0 1 12 0v16h-12z|b:M12 5h6v5h-6z|s:M6 2h14v3h-14zM4 5h3v14h-3zM18 4h9v4h-9z|a:M11 18h8v7h-8z",
    alarme: "b:M16 3a9 9 0 0 1 9 9c0 8 2 9 4 12h-26c2-3 4-4 4-12a9 9 0 0 1 9-9z|k:M12 25h8a4 4 0 0 1-8 0z|c:M14 1h4v3h-4z|e:M10 12a6 6 0 0 1 6-6v3a3 3 0 0 0-3 3z",
    incFolhas: j(FOLHA, "e:M12 7c0 4 4 5 4 9a5 5 0 0 1-10 0c0-3 3-3 3-6 1 1 2 1 3-3z"),
    incAuditar: j("k:M9 9a4 4 0 0 1 9 0v15h-9z|b:M11 3h5v3h-5z|s:M5 3h11v2h-11zM4 5h2v9h-2z|a:M11 12h5v5h-5z", S.visto),
    acsBanheiro: j("k:M3 3h19v19h-19z|a:c 11 6.500 2|a:M10 9h3v5h5v3h-8z|a:M8 13a5 5 0 1 0 7 6h-2a3 3 0 1 1-4-4z", S.auto),
    acsFolhas: j(FOLHA, "e:c 10 9 2|e:M9 12h3v4h5v2h-8zM7 14a4 4 0 1 0 7 6h-2a2 2 0 1 1-4-4z"),
    acsAuditar: j("k:M3 3h19v19h-19z|a:c 11 6.500 2|a:M10 9h3v5h5v3h-8z|a:M8 13a5 5 0 1 0 7 6h-2a3 3 0 1 1-4-4z", S.visto),
    insumosModelo: j(bx(iso(9, 17), 0, 0, 0, 3.500, 3.500, 3.500), bx(iso(23, 17), 0, 0, 0, 3.500, 3.500, 3.500), bx(iso(16, 9), 0, 0, 0, 3.500, 3.500, 3.500, A)),
    quantIlustrado: "b:M4 4h24v24h-24z|k:M7 7h8v8h-8z|v:M17 8h8v2h-8zM17 12h6v2h-6zM17 19h8v2h-8zM17 23h6v2h-6z|K:M7 17h8v8h-8z",
    pesoTotal: "s:M15 3h2v22h-2z|k:M2 15l5-9 5 9a5 5 0 0 1-10 0zM20 15l5-9 5 9a5 5 0 0 1-10 0z|b:M4 5h24v3h-24zM8 25h16v4h-16z",
    eap: "k:M11 2h10v7h-10z|s:M15 9h2v5h-2zM5 13h22v2h-22zM5 15h2v4h-2zM15 15h2v4h-2zM25 15h2v4h-2z|b:M2 19h8v9h-8zM12 19h8v9h-8zM22 19h8v9h-8z",
    rastrear: j(bx(iso(12, 11), 0, 0, 0, 5, 5, 5), S.lupa),
    reqBim: j(DOCL, "v:M7 10h8v2h-8zM7 14h10v2h-10zM7 18h6v2h-6z", "kh:M15 21h12l-1 5h-9zM12 17h3l1 4h-3z|s:c 18 29 1.500;c 25 29 1.500"),
    equipamentos: "b:M2 12h18v13h-18z|k:M20 9h10v16h-10z|v:M22 12h6v5h-6zM5 15h4v4h-4zM11 15h4v4h-4z|s:M4 6h3v6h-3z|c:M4 25h5v4h-5zM22 25h5v4h-5z",
    levantamento: j(tabela(2, 3, 26, 22), bx(iso(23, 20), 0, 0, 0, 3.500, 3.500, 3, A)),
    legendaMat: "k:M2 3h9v7h-9z|b:M2 13h9v7h-9z|c:M2 23h9v7h-9z|s:M14 5h16v3h-16zM14 15h16v3h-16zM14 25h11v3h-11z",
    parametros: "s:M2 6h28v3h-28zM2 15h28v3h-28zM2 24h28v3h-28z|kh:M6 3h6v9h-6zM19 12h6v9h-6zM10 21h6v9h-6z",
    familiasParam: j(CUBOP, S.regra), editorFamilia: j(CUBOP, S.mais), familiaIa: j(CUBOP, S.auto),
    familias: j("b:M2 2h13v13h-13z|k:M17 17h13v13h-13z|c:c 23.500 8.500 6.500|b:M8.500 17l6.500 13h-13z"),
    template: "a:M4 2h24v28h-24z|led:M8 6h16v10h-16z|v:M8 20h16v2h-16zM8 24h10v2h-10z",
    materiaisProj: "k:c 10 10 8|j:c 7 7 2.500|b:c 23 10 6.500|c:c 9 24 6|b:M17 18h13v12h-13z|v:M17 22h13v1h-13zM17 26h13v1h-13zM23 18h1v4h-1zM20 23h1v3h-1zM26 23h1v3h-1zM23 27h1v3h-1z",
    modelosAbertos: j(bx(iso(10, 9), 0, 0, 0, 4.200, 4.200, 3.500), bx(iso(20, 17), 0, 0, 0, 5, 5, 4, A)),
    removerModelos: j(CUBOP, S.xis),
    compartilhar: "s:M10 14l11-7 2 2-11 7zM10 18l11 7 2-2-11-7z|k:c 9 16 6|b:c 24 7 5.500;c 24 25 5.500",
    reuniao: "b:c 9 9 5|b:M1 27c0-7 3-11 8-11s8 4 8 11z|k:c 22 12 5|k:M14 30c0-7 3-11 8-11s8 4 8 11z",
    fases: "c:M2 3h8v26h-8z|b:M12 3h8v26h-8z|k:M22 3h8v26h-8z|v:M4 7h4v3h-4zM14 7h4v3h-4z|a:M24 7h4v3h-4z",
    filtroFase: "b:M3 3h26v4l-10 11v12l-6-4v-8l-10-11z|k:M3 3h26v4h-26z",
    opcoesProjeto: j("b:M3 14h11v15h-11z|k:M18 14h11v15h-11z", "s:M15 2h2v5h-2zM8 6h16v2h-16zM8 8h2v5h-2zM22 8h2v5h-2z|v:M6 18h5v3h-5zM6 23h5v3h-5z|a:M21 18h5v3h-5zM21 23h5v3h-5z"),
    selecionarId: j("b:M2 3h22v14h-22z|v:M5 7h2v6h-2zM9 7h2v6h-2zM11 7h3v2h-3zM11 11h3v2h-3zM14 9h2v2h-2z", S.lupa),
    localizarSubstituir: "b:M2 2h14v11h-14z|k:M16 19h14v11h-14z|v:M5 6h8v2h-8zM5 9h5v1h-5z|a:M19 23h8v2h-8zM19 26h5v1h-5z|e:M19 6h8v7h4l-6 5-6-5h4v-3h-4z|S:M13 27h-8v-7h-4l6-5 6 5h-4v3h4z",
    alerta: "b:M16 2l15 27h-30z|e:M14 11h4v9h-4zM14 22h4v4h-4z",
    vassoura: "s:M26 1l4 4-10 12-5-4z|b:M12 12l10 8-4 5-10-9z|k:M7 16l12 10-3 5h-15c4-4 4-9 6-15z",
    vistaInicial: "b:M6 14h20v15h-20z|k:M16 2l14 12-2 3-12-10-12 10-2-3z|v:M10 18h12v8h-12z|a:M12 20h8v4h-8z",
    estoque: "b:M2 12l14-9 14 9v18h-28z|v:M6 15h20v15h-20z|k:M8 22h7v7h-7zM17 22h7v7h-7zM12 15h8v6h-8z",
    fontes: "b:M2 4h13v24h-13zM17 4h13v24h-13z|c:M15 4h2v24h-2z|v:M5 9h7v2h-7zM5 13h7v2h-7zM5 17h7v2h-7z|k:M20 4h6v14l-3-3-3 3z"
  });

  /* ======================================================= ARQUIVO */
  g({
    obra: j(casa(1, "a"), S.mais),
    abrir: "c:M3 5h10l3 4h11v7h-24z|k:M7 14h23l-5 14h-23z",
    pasta: PASTA.replace("b:M2 13", "k:M2 13"),
    importar: "b:M12 2h18v28h-18z|v:M16 7h10v2h-10zM16 11h10v2h-10zM16 23h10v2h-10z|eh:M2 14h9v-5l9 8-9 8v-5h-9z",
    exportar: "b:M2 2h18v28h-18z|v:M6 7h10v2h-10zM6 11h10v2h-10zM6 23h8v2h-8z|eh:M12 14h9v-5l9 8-9 8v-5h-9z",
    importarOutros: j("c:M8 2h15l5 5v14h-20z|b:M3 7h14l5 5v17h-19z|c:M17 7l5 5h-5z", "eh:M30 18h-7v-5l-8 8 8 8v-5h7z"),
    baixar: "e:M12 2h8v10h6l-10 10-10-10h6z|b:M2 20h5v5h18v-5h5v10h-28z",
    enviar: "e:M12 22h8v-10h6l-10-10-10 10h6z|b:M2 20h5v5h18v-5h5v10h-28z",
    exportarIfc: j(DOCL, "v:M7 10h8v2h-8zM7 14h8v2h-8z", S.sai), exportarIfc4: j(DOCL, "v:M7 10h2v7h-2zM11 10h2v3h2v-3h2v7h-2v-2h-4z", S.sai),
    exportarParametrico: j(CUBOP, S.sai), exemplo: CUBO.replace(/^b:/, "k:").replace("|c:", "|K:").replace("|a:", "|j:"), cubo: CUBO,
    enviarEsboco: j(casa(1, "a"), S.dir),
    salvar: "b:M3 3h21l5 5v21h-26z|v:M9 3h12v9h-12z|a:M16 5h3v5h-3z|k:M8 17h16v12h-16z|a:M11 20h10v2h-10zM11 24h10v2h-10z"
  });

  /* ======================================================= MODIFICAR E SELEÇÃO */
  g({
    copiar: "b:M3 2h17v21h-17z|kh:M12 9h17v21h-17z|a:M15 14h11v2h-11zM15 18h11v2h-11zM15 22h7v2h-7z",
    colar: "c:M4 4h20v25h-20z|v:M10 2h8v5h-8z|ah:M12 12h17v18h-17z|e:M15 16h11v2h-11zM15 20h11v2h-11zM15 24h7v2h-7z",
    colarAlinhado: j("c:M3 4h18v24h-18z|v:M8 2h8v5h-8z", "ah:M11 9h19v6h-19z|kh:M11 18h19v6h-19z|s:M9 27h21v2h-21z"),
    desunir: "b:M2 8h12v16h-12z|k:M18 8h12v16h-12z|s:M15 3h2v5h-2zM15 11h2v4h-2zM15 18h2v4h-2zM15 25h2v5h-2z",
    juntasParede: "b:M2 11h17v8h-17z|k:M19 2h9v28h-9z|c:M15 11h4v8h-4z",
    fecharCantos: "b:M3 3h8v18h-8zM11 21h18v8h-18z|k:M3 21h8v8h-8z|e:M26 5l-8 8v-5h-3v10h10v-3h-5l8-8z",
    alternarUniao: "b:M2 3h9v26h-9z|b:M11 12h7v8h-7z|k:M18 12h12v8h-12z|e:M14 4h9v-3l7 5-7 5v-3h-9zM30 25h-9v-3l-7 4 7 4v-3h9z",
    converterIfc: j(bx(iso(11, 10), 0, 0, 0, 4.500, 4.500, 4.500), S.ciclo),
    lixeira: "b:M6 10h20l-2 20h-16z|r:M3 5h26v4h-26zM12 2h8v3h-8z|v:M11 13h2v14h-2zM15 13h2v14h-2zM19 13h2v14h-2z",
    elevar: "b:M4 17h14v8h-14z|s:M2 27h28v3h-28z|e:M22 25v-14h-4l6-9 6 9h-4v14z",
    apoiar: "c:M2 23h28v7h-28z|b:M4 5h14v8h-14z|e:M22 3h4v11h4l-6 8-6-8h4z",
    isolar: "S:M3 3h9v9h-9zM20 3h9v9h-9zM3 20h9v9h-9z|k:M16 16h14v14h-14z",
    colarNiveis: "s:M2 9h28v2h-28zM2 19h28v2h-28zM2 28h28v2h-28z|b:M5 21h10v7h-10z|k:M5 11h10v8h-10zM5 2h10v7h-10z|e:M21 25v-14h-4l6-7 6 7h-4v14z",
    ctxDn: "b:c 16 16 14|v:c 16 16 10|k:M4 15h24v2h-24z|k:M4 16l6-4v8zM28 16l-6-4v8z",
    ctxIsolamento: "k:c 16 16 14|b:c 16 16 9|v:c 16 16 6",
    ctxInclinacao: "k:M2 6l28 9v8l-28-9z|s:M2 27h28v3h-28zM2 16h3v11h-3z|b:M2 6v8l6 2v-8z",
    ctxDesvio: "k:M2 19h8l8-12h12v8h-8l-8 12h-12z|b:M2 16h5v14h-5zM25 4h5v14h-5z",
    ctxUnirTubos: "k:M2 12h28v8h-28z|b:M12 10h8v12h-8z|e:M2 5h7v-3l5 4-5 4v-3h-7zM30 5h-7v-3l-5 4 5 4v-3h7z",
    ctxPrumada: "b:M12 2h8v28h-8z|c:M10 8h12v4h-12zM10 22h12v4h-12z|k:M18 13h12v8h-12z|v:M20 16h8v2h-8z",
    ctxPavimentos: "s:M2 8h16v2h-16zM2 18h16v2h-16zM2 28h16v2h-16z|k:M8 2h5v28h-5z|e:M23 26v-14h-4l6-8 5 8h-3v14z",
    ctxTipo: "b:M2 3h12v12h-12z|k:M18 17h12v12h-12z|e:M18 5h7v5h4l-6 5-6-5h4v-2h-3z|S:M14 27h-7v-5h-4l6-5 6 5h-4v2h3z",
    ctxSelTipo: "k:M2 3h12v11h-12zM2 18h12v11h-12z|b:M18 3h12v11h-12z|ah:M16 14l14 9-6 2-3 6z",
    ctxInspecao: "k:M2 16h28v8h-28zM12 8h8v8h-8z|b:M10 4h12v5h-12zM2 14h4v12h-4zM26 14h4v12h-4z",
    ctxCaixaTubo: "b:M3 4h16v24h-16z|v:M6 7h10v18h-10z|k:M16 16h14v7h-14z|e:M9 9h4v7h3l-5 6-5-6h3z"
  });

  /* ======================================================= CORREÇÕES DA FOLHA DE PROVA (o segundo desenho vence o primeiro) */
  function topo(x, y, z, a, b, t, P) { return chao(P, x, y, z, a, b, t); }
  g({
    /* o telhado pronto é a casa; a vista 3D é a mesma casa vista de cima, com as quatro águas: vizinhas, não podem ser iguais */
    vista3d: (function () { var P = iso(16, 18); return j("b:" + pol(P, [[0, 6, 0], [6, 6, 0], [6, 6, 4.500], [0, 6, 4.500]]), "c:" + pol(P, [[6, 0, 0], [6, 6, 0], [6, 6, 4.500], [6, 0, 4.500]]), "v:" + pol(P, [[2, 6, 0], [4, 6, 0], [4, 6, 3], [2, 6, 3]]), "k:" + pol(P, [[-1, 7, 4], [7, 7, 4], [3, 3, 11]]), "K:" + pol(P, [[7, -1, 4], [7, 7, 4], [3, 3, 11]])); })(),
    eixoCota: j(cotaH(4, 28, 6, 4), "led:M5 18v12M27 18v12|kh:c 6 17 5;c 26 17 5|b:M11 22h10v8h-10z"),
    nivelAtual: "S:M2 6h18v2h-18zM2 27h28v2h-28z|e:M2 16h28v3h-28z|kh:M17 6h14l-7 9z|b:M4 8h10v8h-10zM4 19h14v8h-14z",
    telha: "b:M2 25l6-18h22l-6 18z|k:M5 24h5l5-16h-5zM13 24h5l5-16h-5zM20 24h4l5-16h-4z|K:M10 24h2l5-16h-2zM18 24h2l5-16h-2z|c:M2 25h22v4h-22z",
    chapa: j(bx(iso(16, 7), 0, 0, 0, 7, 7, 2, A), "v:M14 9h4v2h-4zM7 13h4v2h-4zM21 13h4v2h-4zM14 16h4v2h-4z"),
    capacitor: "k:M8 4h6v24h-6zM18 4h6v24h-6z|s:M1 15h7v2h-7zM24 15h7v2h-7z",
    raio: "k:M19 0l-15 18h9l-5 14 20-19h-10l7-13z",
    cotaLimpar: j(cotaH(2, 26, 7, 5), "b:M2 16h22v10h-22z", S.xis),
    cotaTodas: j(cotaH(2, 30, 5, 3), "e:M4 12h2v16h-2z|s:M2 11h6v2h-6zM2 27h6v2h-6z|b:M11 11h19v18h-19z|k:M11 17h7v6h-7zM18 11h6v18h-6z"),
    drenagem: "c:M1 8h11v5h-11zM20 8h11v5h-11z|b:M8 13h16v17h-16z|v:M11 13h10v14h-10z|e:M11 21h10v6h-10z|s:M12 8h2v5h-2zM15 8h2v5h-2zM18 8h2v5h-2z|k:M21 18h10v6h-10z|e:M5 1c2 3 3 4 3 5a3 3 0 0 1-6 0c0-1 1-2 3-5zM16 0c2 3 3 4 3 5a3 3 0 0 1-6 0c0-1 1-2 3-5zM27 1c2 3 3 4 3 5a3 3 0 0 1-6 0c0-1 1-2 3-5z",
    redeEsgoto: "k:M6 12h6v8h8v6h-14zM18 5h12v6h-12z|b:c 9 8 7;c 23 23 7|v:c 9 8 3.500;c 23 23 3.500|s:M5 7h8v2h-8zM8 4h2v8h-2zM19 22h8v2h-8zM22 19h2v8h-2z",
    contRebaixo: "c:M1 4h8v26h-8zM23 4h8v26h-8z|k:M9 21h14v9h-14z|S:M9 14h14v2h-14z|b:M14 2h4v26h-4z|e:M10 16h3v3h-3zM19 16h3v3h-3z",
    divisa: "b:M6 7l19-2 2 21-20 1z|led:M6 7l19-2 2 21-20 1z|kh:M2 3h8v8h-8zM21 1h8v8h-8zM23 22h8v8h-8zM3 23h8v8h-8z",
    pinturaRemover: j("k:M2 3h20v8h-20z|s:M22 6h5v9h-13v3h-2v-5h13v-5h-3z|b:M10 17h6v12h-6z", S.xis),
    alvArrimo: "c:M15 6h15v24h-15z|b:M7 2h8v22h-8zM2 24h19v6h-19z|v:M7 7h8v1h-8zM7 12h8v1h-8zM7 17h8v1h-8zM10 2h1v5h-1zM11 8h1v4h-1zM10 13h1v4h-1z|e:M28 12h-6v-3l-6 5 6 5v-3h6z",
    alvVergas: "b:M4 4h24v24h-24z|v:M10 14h12v14h-12z|k:M4 8h24v6h-24z|v:M4 20h6v2h-6zM22 20h6v2h-6z",
    cabeamento: "b:M4 2h24v18h-24z|v:M8 6h16v10h-16z|e:M10 6h2v5h-2zM14 6h2v5h-2zM18 6h2v5h-2z|k:M11 20h10v5h-3v6h-4v-6h-3z",
    marmPrecos: j(tabela(2, 3, 26, 21), "kh:c 23 22 8|a:c 23 22 4"),
    dinheiro: "k:c 16 16 14|j:c 16 16 11|K:M14 5h4v3h4v4h-9v2h7l3 3v5l-3 3h-2v3h-4v-3h-5v-4h10v-2h-7l-3-3v-5l3-3h2z",
    orcModelo: j(CUBOP, "kh:c 22 22 9|a:M21 15h2v2h3v2h-6v2h4l2 2v2l-2 2h-1v2h-2v-2h-3v-2h6v-2h-4l-2-2v-2l2-2h1z"),
    pesoColetar: j("b:M7 7h12l5 17h-22z|s:M8 2h10v5h-3v-3h-4v3h-3z", "kh:M14 12l17 10-8 2-4 7z"),
    calcular: j("k:M2 13l11-9 11 9v13h-5v-10l-6-5-6 5v10h-5z|b:M2 22h5v5h-5zM19 22h5v5h-5z", S.raio), madCalcular: j("b:M1 20l12-17 12 17v6h-24zM7 20h5v-8zM14 20h5l-5-8z", S.raio),
    dstv: j("b:M2 3h22v6h-8v9h8v6h-22v-6h8v-9h-8z", S.dir),
    elePerfil: "s:M2 2h3v28h-3zM2 27h28v3h-28z|b:M7 5h23v6h-23z|k:M7 15h8v-3h6v3h9v5h-9v3h-6v-3h-8z",
    hidPerfil: "s:M2 2h3v28h-3zM2 27h28v3h-28z|k:M7 10l23 6v7l-23-6z|b:M9 3h6v14h-6zM22 7h6v16h-6z",
    pincel: "s:M26 1l5 4-14 15-5-5z|b:M12 14l7 6-4 4-7-6z|k:M8 17l8 7c-1 5-6 7-14 7 3-3 3-5 3-8s1-5 3-6z",
    paginarPiso: (function () { var P = iso(16, 7), o = [bx(P, 0, 0, -1.500, 7.500, 7.500, 1.500, W)], i, k; for (i = 0; i < 3; i++) for (k = 0; k < 3; k++) o.push(chao(P, i * 2.500, k * 2.500, 0, 2.500, 2.500, (i + k) % 2 ? "k" : "a")); return o.join("|"); })(),
    torre: "k:M14 2h4l9 27h-6l-2-6h-6l-2 6h-6zM16 8l-2 6h4zM14 17l-1 4h6l-1-4z|s:M8 8h16v3h-16z|b:M2 28h28v3h-28z",
    galpao: "b:M2 12l14-9 14 9v17h-28z|v:M6 15h20v14h-20z|k:M8 17h16v12h-16z|v:M8 20h16v1h-16zM8 24h16v1h-16z",
    concEscada: "b:M2 30v-7h7v-7h7v-7h7v-7h7v9l-19 19z|e:M8 28l20-20v3l-17 17z",
    vento: "k:M2 10h17a3 3 0 1 0-3-3h-4a7 7 0 1 1 7 7h-17z|b:M2 15h22a6 6 0 1 1-6 6h4a2 2 0 1 0 2-2h-22z|c:M2 21h11a5 5 0 1 1-5 5h4a1 1 0 1 0 1-1h-11z",
    corrimao: "c:M2 2h12v28h-12z|k:M4 21l22-13 4 6-22 13z|s:M8 22h3v6h-3zM21 14h3v6h-3z|v:M2 9h12v1h-12zM2 23h12v1h-12z",
    simLaje: "S:M2 5h28v2h-28z|k:M2 9c9 9 19 9 28 0v7c-9 9-19 9-28 0z|b:M2 17h5v13h-5zM25 17h5v13h-5z",
    simDef: "b:M4 30v-24h6v24zM22 30v-24h6v24z|S:M2 3h28v2h-28z|k:M2 8c9 7 19 7 28 0v6c-9 7-19 7-28 0z",
    escadaHelicoidal: "b:M13 2h6v28h-6z|k:M19 4h11v4h-11zM2 10h11v4h-11zM19 16h11v4h-11zM2 22h11v4h-11z|c:M19 10h8v4h-8zM5 16h8v4h-8zM19 22h8v4h-8zM5 4h8v4h-8z",
    serradas: "b:M2 3h22v6h-22zM2 12h28v6h-28zM2 21h18v6h-18z|k:M24 3h6v6h-6zM20 21h10v6h-10z|v:M4 5h16v1h-16zM4 14h22v1h-22zM4 23h12v1h-12z",
    icarSimular: "b:M3 26h16v4h-16zM6 20h10v6h-10z|k:M8 20l16-19 4 3-14 16z|s:M25 5h2v10h-2z|b:M22 15h8v7h-8z",
    subregiao: j(chao(iso(16, 4), 0, 0, 0, 7.500, 7.500, "b"), "k:M9 17c0-5 6-6 9-4s7 1 6 5-6 4-9 3-6-1-6-4z", "c:M1 19l15 7.500 15-7.500v4l-15 7.500-15-7.500z"),
    cotaRede: j(cotaH(2, 24, 6, 4), "k:M2 13h22v6h-6v9h-6v-9h-10z", S.auto),
    desconexao: "k:M2 11h9v10h-9zM21 11h9v10h-9z|b:M9 8h4v16h-4zM19 8h4v16h-4z|r:M14 2h4v6h-4zM14 24h4v6h-4z",
    pintura: "k:M2 3h22v9h-22z|s:M24 6h6v11h-14v3h-3v-6h14v-5h-3z|b:M11 20h7v11h-7z",
    rotularCurvas: "S:M2 26c6-12 13-18 28-18v3c-13 0-20 6-25 16zM2 14c5-7 11-11 20-12v3c-8 1-13 5-17 10z|kh:M12 15h18v11h-18z|v:M15 19h12v3h-12z",
    deck: "k:M2 6h28v5h-28zM2 13h28v5h-28zM2 20h28v5h-28z|b:M5 25h5v5h-5zM22 25h5v5h-5z|c:M5 2h5v4h-5zM22 2h5v4h-5z",
    fiacao: "b:M2 11h8v10h-8zM22 11h8v10h-8z|le:M10 14c6-12 6 12 12 0M10 18c6-8 6 12 12 0|s:M4 14h4v4h-4zM24 14h4v4h-4z|k:M11 2h10v5h-10zM11 25h10v5h-10z",
    aterramento: "k:M13 2h6v12h-6zM3 14h26v5h-26zM8 21h16v4h-16zM13 27h6v4h-6z",
    mezanino: "k:M2 10h28v5h-28z|b:M4 15h4v15h-4zM24 15h4v15h-4z|s:M2 5h2v5h-2zM9 5h2v5h-2zM16 5h2v5h-2zM22 5h2v5h-2zM28 5h2v5h-2zM2 3h28v2h-28z|c:M12 26h9v4h-9zM15 22h6v4h-6zM18 18h3v4h-3z",
    acessorioTubo: "k:M2 14h28v9h-28z|b:M10 11h12v15h-12z|s:M15 5h2v6h-2z|b:M8 2h16v4h-16z",
    concOcultar: j("b:M3 2h7v24h-7zM18 2h7v24h-7zM10 5h8v6h-8z", S.olho + "|sh:M16 29l12-14 2 2-12 14z"),
    fundRecalque: "c:M2 14h28v4h-28z|b:M12 2h8v14h-8zM6 16h20v6h-20z|e:M14 23h4v3h4l-6 6-6-6h4z|S:M2 21h3v2h-3zM27 21h3v2h-3z",
    conectar: "k:M2 11h12v10h-12z|b:M18 11h12v10h-12z|s:M14 13h4v2h-4zM14 17h4v2h-4z|k:M5 6h6v5h-6zM5 21h6v5h-6z|c:M21 6h6v5h-6zM21 21h6v5h-6z",
    eletrocalha: "b:M2 8l20-5 8 4-20 6z|k:M2 8l8 5v14l-8-5z|c:M10 13l20-6v14l-20 6z|v:M14 15l3-1v6l-3 1zM20 13l3-1v6l-3 1z",
    /* pesados: menos massa */
    tomada: "b:M4 4h24v24h-24z|v:M8 8h16v16h-16z|k:c 16 16 6|s:c 13.500 16 1.500;c 18.500 16 1.500",
    grade: "S:M3 3h26v26h-26zM5 5v22h22v-22z|e:M3 9h26v2h-26zM3 15h26v2h-26zM3 21h26v2h-26zM9 3h2v26h-2zM15 3h2v26h-2zM21 3h2v26h-2z",
    gerarDeDesenho: j("a:M2 12h18v18h-18z|v:M5 15h12v2h-12zM5 15h2v12h-2zM15 15h2v12h-2zM5 25h12v2h-12z", bx(iso(23, 13), 0, 0, 0, 3.500, 3.500, 5, A)),
    pdf: "a:M5 2h16l6 6v22h-22z|c:M21 2l6 6h-6z|r:M2 14h28v11h-28z|a:M5 17h2v6h-2zM7 17h3v4h-3zM12 17h2v6h-2zM14 17h2l1 1v4l-1 1h-2zM19 17h2v6h-2zM21 17h4v2h-4zM21 20h3v1h-3z",
    folhaRenumerar: j(folha(2, 4, 26, 18), "kh:M14 17h16v13h-16z|s:M17 20h2v7h-2zM22 20h5v2h-3v1h3v4h-5v-2h3v-1h-3z"),
    ctxEstender: "k:M2 11h14v10h-14z|led:M17 12h7v8h-7z|b:M24 2h6v28h-6z",
    limparMedidas: j(cotaH(2, 26, 7, 5), "S:M2 17h16v2h-16zM2 22h12v2h-12z", S.xis),
    estruturaDesenhada: j("b:M3 3h22v22h-22z|v:M3 10h22v1h-22zM3 18h22v1h-22zM10 3h1v22h-1zM18 3h1v22h-1z|k:M5 21l9-14 9 14h-4l-5-8-5 8z", S.lapis)});

  g({ sapata: "b:M12 2h8v13h-8z|k:M12 15h8l9 7v6h-26v-6z|S:M2 8h8v2h-8zM22 8h8v2h-8z|c:M1 28h30v3h-30z|K:M3 22h26v6h-26z" });
  /* hidrossanitário: ligar, apagar, etiquetar e traçar (sete botões tinham só o elo, a lixeira e a varinha) */
  g({
    hidParede: "b:M2 4h28v24h-28z|v:M2 11h28v2h-28zM2 19h28v2h-28zM10 4h2v7h-2zM22 4h2v7h-2zM22 21h2v7h-2zM8 21h2v7h-2z|kh:M13 6h7v20h-7z|j:M13 6h3v20h-3z",
    hidCadTubo: j("a:M2 2h28v16h-28z|v:M6 6h2v8h-2zM8 6h12v2h-12zM18 8h2v6h-2zM22 12h6v4h-6z", "k:M2 22h9v6h-9zM21 22h9v6h-9z|b:M13 20h6v10h-6z"),
    hidLigar: "k:M2 4h8v7h-8zM22 21h8v7h-8z|b:M8 2h4v11h-4zM20 19h4v11h-4z|e:M12 6h6v11h4v3h-7v-11h-3z|S:M2 20h10v2h-10zM2 25h10v2h-10z",
    /* a curva que sai (atrás) e a caixa que entra no lugar dela */
    hidTrocarCaixa: "k:M2 3h13v7h-6v7h-7z|K:M2 3h3v7h-3z|b:M12 12h18v18h-18z|v:M15 15h12v12h-12z|k:M8 19h4v5h-4z|c:M12 12h18v3h-18z",
    /* o tubo que não chega na boca, e a ponta marcada */
    hidLigarPontasAuto: j("k:M1 5h9v9h-9zM22 5h9v9h-9z|b:M10 3h4v13h-4zM18 3h4v13h-4z", S.auto),
    hidApagarCaminho: j("k:M2 3h16v7h-16zM11 10h7v12h-7z|b:M2 1h4v11h-4z", S.xis), hidReligar: j("k:M2 4h20v7h-20z|b:M2 2h4v11h-4zM16 2h4v11h-4z|r:M4 17h8v3h-8z", S.ciclo),
    loucasPresas: "b:M3 4h26v6a13 9 0 0 1-26 0z|c:M12 18h8v5h-8z|s:M14 1h4v5h-4z|kh:M10 20h12v10h-12z|s:M12 20v-2a4 4 0 0 1 8 0v2h-2v-2a2 2 0 0 0-4 0v2z|v:M15 23h2v4h-2z",
    hidApagarTracado: j("k:M2 3h20v6h-20zM9 9h6v13h-6zM2 16h7v6h-7z", S.xis), etqTubos: "b:M2 20h28v8h-28z|c:M20 18h5v12h-5z|kh:M4 3h20v11h-20z|v:M7 6h14v2h-14zM7 10h9v2h-9z|s:M12 14h2v6h-2z",
    etqTodos: "b:M2 11h28v6h-28zM2 26h28v5h-28z|k:M4 2h16v7h-16zM12 19h16v6h-16z|v:M7 5h10v2h-10zM15 21h10v2h-10z", etqFaltam: "b:M2 20h28v8h-28z|c:M20 18h5v12h-5z|led:M5 4h18v10h-18z|S:M8 8h12v2h-12z|s:M12 15h2v5h-2z",
    etqArrumar: j("k:M2 3h14v6h-14zM2 12h14v6h-14zM2 21h14v6h-14z|v:M5 5h8v2h-8zM5 14h8v2h-8zM5 23h8v2h-8z|s:M19 2h2v14h-2z", S.lapis), etqSeta: "k:M2 18h28v9h-28z|j:M2 18h28v3h-28z|b:M2 16h4v13h-4zM26 16h4v13h-4z|e:M5 6h14v-4l9 6-9 6v-4h-14z",
    etqCf: "k:M4 4h24v9h-24z|j:M4 4h24v3h-24z|e:M10 23h12l-6-8z|s:M4 23h24v2h-24z|b:M8 26h16v5h-16z", hidVistaCalculo: j("b:M2 3h20v20h-20z|k:M5 7h11v4h-11zM11 11h5v9h-5z", "ah:M17 14h13v16h-13z|e:M19 16h9v4h-9z|v:M19 22h2v2h-2zM22 22h2v2h-2zM26 22h2v2h-2zM19 26h2v2h-2zM22 26h2v2h-2zM26 26h2v2h-2z"),
    tracarAuto: j("k:M2 3h22v7h-22zM8 10h7v14h-7z|b:M2 1h4v11h-4zM20 1h4v11h-4z", S.auto), tracarAmbiente: j("s:M2 3h26v24h-26zM5 6v18h20v-18z", "k:M8 9h12v5h-12zM8 14h5v7h-5z", S.auto), tracarProjeto: j("s:M2 4h28v22h-28zM5 7v16h22v-16zM14 7h3v7h-3z", "k:M7 16h18v4h-18zM8 9h4v7h-4zM20 9h4v7h-4z", S.auto),
    tracarZero: j("led:M3 4h22v8h-22zM9 12h8v14h-8z|b:M1 1h4v14h-4zM23 1h4v13h-4zM6 24h9v4h-9z", S.ciclo), barrilete: "b:M4 2h24v10h-24z|k:M6 4h20v6h-20z|b:M15 12h2v4h-2z|k:M2 16h28v5h-28zM4 21h4v9h-4zM14 21h4v9h-4zM24 21h4v9h-4z|s:M2 24h8v2h-8zM12 24h8v2h-8zM22 24h8v2h-8z",
    hidEquipar: j("b:M2 3h7v12h-7z|a:M9 9h13v5a8 7 0 0 1-8 7h-1v5h-7v-11h3z|k:M9 7h13v4h-13z", S.auto), hidEquiparAuditar: j("b:M2 3h7v12h-7z|a:M9 9h13v5a8 7 0 0 1-8 7h-1v5h-7v-11h3z|k:M9 7h13v4h-13z", S.visto)
  });

  /* ======================================================= 24 px: a grade do Modificar (dois andares, só o ícone) */
  var D = {
    filtroFase: "b:M2 3h20v3l-8 8v8l-4-3v-5l-8-8z|k:M2 3h20v3h-20z",
    caixaSel: "led:M3 3h15v15h-15z|b:M6 6h8v8h-8z|S:M1 1h4v4h-4zM16 1h4v4h-4zM1 16h4v4h-4z|ah:M11 9l12 7-6 1-2 6z",
    unir: "b:M2 6h12v12h-12z|k:M10 2h12v12h-12z|K:M10 6h4v8h-4z",
    desunir: "b:M1 6h9v12h-9z|k:M14 6h9v12h-9z|s:M11 2h2v4h-2zM11 8h2v3h-2zM11 13h2v3h-2zM11 18h2v4h-2z",
    juntasParede: "b:M1 8h14v7h-14z|k:M15 1h7v22h-7z|c:M12 8h3v7h-3z",
    fecharCantos: "b:M2 2h6v14h-6zM8 16h14v6h-14z|k:M2 16h6v6h-6z|e:M20 3l-6 6v-4h-3v9h9v-3h-4l6-6z",
    alternarUniao: "b:M1 2h7v20h-7zM8 9h5v6h-5z|k:M13 9h10v6h-10z|e:M11 3h6v-3l6 4.500-6 4v-3h-6zM23 18h-6v-2l-6 3.500 6 3.500v-2h6z",
    lixeira: "b:M4 8h16l-2 15h-12z|r:M2 4h20v3h-20zM9 1h6v3h-6z|v:M8 10h1v10h-1zM11 10h1v10h-1zM15 10h1v10h-1z",
    elevar: "b:M2 13h11v6h-11z|s:M1 21h22v2h-22z|e:M16 19v-10h-3l5-7 5 7h-3v10z",
    apoiar: "c:M1 17h22v6h-22z|b:M2 4h11v6h-11z|e:M16 2h4v8h3l-5 6-5-6h3z",
    snap: "b:M3 2h6v11a3 3 0 0 0 6 0v-11h6v11a9 9 0 0 1-18 0z|k:M3 2h6v5h-6zM15 2h6v5h-6z",
    olhoFechado: "S:M1 12c3-5 6-8 11-8s8 3 11 8c-3 5-6 8-11 8s-8-3-11-8zM12 7a5 5 0 1 0 .01 0z|v:c 12 12 2.500|eh:M3 3l2-2 16 20-2 2z",
    isolar: "S:M2 2h7v7h-7zM15 2h7v7h-7zM2 15h7v7h-7z|k:M12 12h11v11h-11z",
    paleta: "",
    medirLongo: "b:M2 16h20v6h-20z|v:M5 16h1v3h-1zM9 16h1v3h-1zM13 16h1v3h-1zM17 16h1v3h-1z|le:M4 11l5-6 6 5 5-6|kh:c 4 11 2;c 9 5 2;c 15 10 2;c 20 4 2"
  };
  delete D.paleta;

  /* ======================================================= 16 px: os sinais e o que a metade do desenho grande não resolve */
  var M = {
    /* ⚠ os dois de "Importar" ficam lado a lado SEM nome quando a fita aperta: folha de desenho × cubo do modelo (os dois eram folha + tubo, iguais a 16 px) */
    hidCadTubo: "a:M1 0h14v8h-14z|v:M3 2h6v1h-6zM3 3h1v3h-1zM8 3h1v3h-1zM11 5h3v2h-3z|k:M0 11h5v3h-5zM11 11h5v3h-5z|b:M6 10h4v5h-4z",
    tubosIfc: "a:M5 0l5 2.500-5 2.500-5-2.500z|b:M0 3.500l4.500 2.250v6l-4.500-2.250z|c:M10 3.500l-4.500 2.250v6l4.500-2.250z|kh:M11 5h4v11h-4z|bh:M10 9h6v3h-6z",
    voltar: "e:M7 1v3h3a5 5 0 0 1 0 10h-6v-2h6a3 3 0 0 0 0-6h-3v3l-6-4z", avancar: "e:M9 1v3h-3a5 5 0 0 0 0 10h6v-2h-6a3 3 0 0 1 0-6h3v3l6-4z",
    setaEsq: "s:M10 2l2 2-4 4 4 4-2 2-6-6z", setaDir: "s:M6 2l-2 2 4 4-4 4 2 2 6-6z",
    buscar: "s:M10 11l1-1 4 4-1 1zM9.500 10l.5-.5 1 1-1 1z|k:c 6.500 6.500 5|j:c 6.500 6.500 3",
    check: "e:M1 8l2-2 3 3 7-7 2 2-9 9z", fechar: "s:M2 4l2-2 4 4 4-4 2 2-4 4 4 4-2 2-4-4-4 4-2-2 4-4z", mais: "s:M7 2h2v5h5v2h-5v5h-2v-5h-5v-2h5z",
    camadas: "c:M1 11l7-3 7 3-7 4z|b:M1 8l7-3 7 3-7 4z|k:M1 5l7-4 7 4-7 4z", editar: "k:M11 1l4 4-8 8-4-4z|s:M2 10l4 4-5 1z",
    alvo: "s:M7 0h2v4h-2zM7 12h2v4h-2zM0 7h4v2h-4zM12 7h4v2h-4z|k:c 8 8 4.500|j:c 8 8 1.500", regua: "b:M1 4h14v8h-14z|v:M3 4h1v4h-1zM5 4h1v2h-1zM7 4h1v4h-1zM9 4h1v2h-1zM11 4h1v4h-1zM13 4h1v2h-1z",
    ajustes: "s:M1 3h14v1h-14zM1 8h14v1h-14zM1 12h14v1h-14z|kh:M3 1h3v5h-3zM10 6h3v5h-3zM5 10h3v5h-3z",
    lista: "e:M1 2h3v3h-3zM1 7h3v3h-3zM1 12h3v3h-3z|s:M6 3h9v1h-9zM6 8h9v1h-9zM6 13h9v1h-9z", estrela: "k:M8 1l2 5h5l-4 3.500 2 5.500-5-3-5 3 2-5.500-4-3.500h5z",
    mao: "b:M4 8v-4h2v-2h2v-1h2v1h2v2h2v7l-3 4h-5l-4-6 1-1z|v:M6 4h.5v4h-.5zM8.500 3h.5v5h-.5zM11 4h.5v4h-.5z",
    ciclo: "e:M8 2a6 6 0 1 1-6 6h2.500a3.500 3.500 0 1 0 3.500-3.500v2.500l-5-3.500 5-3.500z", ia: "g:M7 2l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM13 0l1 2 2 1-2 1-1 2-1-2-2-1 2-1z",
    link: "b:M1 6l3-3h4l2 2-2 1-1-1h-2l-2 2v2l2 2h2v2h-3l-3-3z|k:M15 10l-3 3h-4l-2-2 2-1 1 1h2l2-2v-2l-2-2h-2v-2h3l3 3z", quadrado: "k:M3 3h10v10h-10z",
    sol: "e:M7 0h2v3h-2zM7 13h2v3h-2zM0 7h3v2h-3zM13 7h3v2h-3zM2 3l1-1 2 2-1 1zM11 12l1-1 2 2-1 1zM13 2l1 1-2 2-1-1zM4 11l1 1-2 2-1-1zM8 4a4 4 0 1 0 .01 0z", lua: "k:M6 1a7 7 0 1 0 9 9 6 6 0 0 1-9-9z",
    celular: "b:M4 1h8v14h-8z|k:M5 3h6v9h-6z|v:M7 13h2v1h-2z", pessoa: "b:c 8 4 3|k:M2 15c0-4 2-7 6-7s6 3 6 7z", relogio: "b:c 8 8 7|e:M7 3h2v4h3v2h-5z", caminhar: "b:c 9 2.500 2|k:M6 5h4l1 3 3 1-1 1.500-3-1-1 2 3 2v2.500h-2v-1.500l-3-2-2 3.500h-2.500l2.500-5v-2.500l-1 1v2.500h-2v-3.500z",
    quebracabeca: "k:M1 5h4a2 2 0 1 1 4 0h5v4a2 2 0 1 0 0 3v3h-13z", proibido: "r:M8 1a7 7 0 1 0 .01 0zM8 3a5 5 0 1 1-.01 0zM3 4l1-1 9 9-1 1z", reciclar: "g:M8 2a6 6 0 1 1-6 6h2.500a3.500 3.500 0 1 0 3.500-3.500v2.500l-5-3.500 5-3.500z",
    mensagem: "k:M1 2h14v9h-7l-4 4v-4h-3z|a:M4 5h8v1h-8zM4 8h5v1h-5z", megafone: "k:M1 6h4l8-4v11l-8-3h-4z|b:M3 11h3v4h-3z|s:M14 6h1v4h-1z", foguete: "b:M8 0c3 2 4 5 4 9h-8c0-4 1-7 4-9z|k:M4 7l-3 4v2l3-2zM12 7l3 4v2l-3-2z|e:M6 11h4l-2 5z", microfone: "k:M5 1h6v8h-6z|s:M2 7h2v3h8v-3h2v5h-5v2h3v1h-8v-1h3v-2h-5z", capacete: "k:M2 10a6 6 0 0 1 12 0z|b:M1 10h14v3h-14z",
    /* as formas de desenho da barra de opções: a forma em acento e os pontos do clique em tinta */
    desLinha: "le:M3 13l10-10|s:M1 11h4v4h-4zM11 1h4v4h-4z", desRetangulo: "le:M3 4h10v8h-10z|s:M1 2h4v4h-4zM11 10h4v4h-4z", desPoligonoInscrito: "S:M8 1a7 7 0 1 0 .01 0zM8 2a6 6 0 1 1-.01 0z|le:M8 2l5 4-2 6h-6l-2-6z", desPoligonoCircunscrito: "le:M8 1l7 5-3 8h-8l-3-8z|S:M8 4a4 4 0 1 0 .01 0zM8 5a3 3 0 1 1-.01 0z",
    desCirculo: "le:M2 8a6 6 0 0 1 12 0a6 6 0 0 1-12 0z|s:M7 7h2v2h-2zM12 6h4v4h-4z", desArco3p: "le:M3 12c0-9 10-9 10 0|s:M1 11h4v4h-4zM11 11h4v4h-4zM6 3h4v4h-4z", desArcoCentro: "le:M3 4c6 0 9 3 9 9|s:M1 2h4v4h-4zM10 11h4v4h-4zM2 11h3v3h-3z", desArcoTangente: "S:M2 2h2v7h-2z|le:M3 8c0 5 4 5 9 5|s:M1 7h4v4h-4zM11 11h4v4h-4z", desArcoConcordancia: "S:M2 1h2v6h-2zM9 12h6v2h-6z|le:M3 6c0 5 2 7 7 7|s:M1 5h4v3h-4zM8 11h4v4h-4z",
    desElipse: "le:M2 8a6 4 0 0 1 12 0a6 4 0 0 1-12 0z|s:M7 7h2v2h-2zM12 6h4v4h-4z", desElipseParcial: "le:M2 11c0-8 12-8 12 0|s:M1 10h3v4h-3zM12 10h3v4h-3z|S:M4 12h1v1h-1zM7 12h1v1h-1zM10 12h1v1h-1z", desSpline: "le:M3 12c2-12 6 4 10-8|s:M1 11h4v4h-4zM11 1h4v4h-4z", desSelecionarLinhas: "le:M2 12l9-10|ah:M7 6l8 5-4 1-1 3z", desSelecionarParedes: "a:M3 1v12l4-3 2 5 3-1-2-5h5z",
    canto: "b:M1 2h4v9h-4zM5 11h9v4h-9z|k:M1 11h4v4h-4z", aparar: "s:M1 3h6v3h-6z|S:M10 12h3v4h-3z|k:M8 3h5v8h-3v-5h-2z", arredondar: "b:M1 9h14v5h-14z|v:M3 9h1v2h-1zM6 9h1v2h-1zM9 9h1v2h-1zM12 9h1v2h-1z|e:M2 2h2v5h-2zM5 5h2v2h-2zM8 2h5v5h-5zM10 4v1h1v-1z", perfil: "k:M2 2h12v3h-4v6h4v3h-12v-3h4v-6h-4z",
    varinha: "s:M9 6l2 2-8 8-2-2z|g:M11 0l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM4 1l.5 2 2 .5-2 .5-.5 2-.5-2-2-.5 2-.5z", clique: "a:M4 3l10 6-4 1-2 5z|e:M3 0h1v2h-1zM0 3h2v1h-2zM0 0l1 0 1 1-1 1z", seta: "k:M1 6h7v-4l7 6-7 6v-4h-7z", madeira: "b:M2 4h9v9h-9z|k:M2 4l3-2h9l-3 2z|c:M11 4l3-2v9l-3 2z|v:c 6.500 8.500 2.500", recorte: "s:M3 0h2v11h11v2h-13zM0 3h11v13h-2v-11h-9z|k:M6 6h3v4h-3z",
    grafico: "s:M1 1h1v13h13v1h-14z|b:M4 8h3v6h-3z|k:M8 5h3v9h-3z|b:M12 2h3v12h-3z", graficos: "s:M1 1h1v13h13v1h-14z|le:M3 11l4-4 3 3 5-7", relatorio: "a:M3 1h7l3 3v11h-10z|k:M5 9h2v4h-2zM8 7h2v6h-2z|v:M5 4h4v1h-4z", medicao: "b:M1 2h14v12h-14z|e:M3 8l2-1 2 2 4-5 1 1-5 7z",
    /* a metade do desenho de 32 embola: desenho próprio */
    temaInterface: "s:M8 1a7 7 0 1 0 .01 0zM8 3v10a5 5 0 0 1 0-10z", temaTela: "c:M1 2h14v12h-14z|v:M2 3h6v10h-6z|a:M8 3h6v10h-6z|a:M4 5h4v1h-4zM4 5h1v6h-1zM4 10h4v1h-4z|e:M8 5h4v1h-4zM11 5h1v6h-1zM8 10h4v1h-4z",
    pdf: "a:M3 1h7l3 3v11h-10z|c:M10 1l3 3h-3z|r:M1 8h14v5h-14z|a:M3 9h1v3h-1zM4 9h1v2h-1zM7 9h1v3h-1zM8 9h1v1h-1zM11 9h1v3h-1zM12 9h1v1h-1z",
    nota: "a:M1 2h14v9h-6l-4 4v-4h-4z|e:M3 4h10v1h-10z|v:M3 6h10v1h-10zM3 8h5v1h-5z",
    snap: "b:M2 1h4v7a2 2 0 0 0 4 0v-7h4v7a6 6 0 0 1-12 0z|k:M2 1h4v3h-4zM10 1h4v3h-4z",
    imprimir: "a:M4 1h8v4h-8z|b:M1 5h14v6h-14z|k:M4 9h8v6h-8z|a:M5 11h6v1h-6zM5 13h4v1h-4z", olho: "b:M0 8c2-3 5-5 8-5s6 2 8 5c-2 3-5 5-8 5s-6-2-8-5z|k:c 8 8 3|E:c 8 8 1.500", expandir: "e:M1 1h5v2h-2l3 3-1 1-3-3v2h-2zM15 15h-5v-2h2l-3-3 1-1 3 3v-2h2z",
    planta: "s:M1 2h14v12h-14zM3 4v8h3v-3h2v3h5v-4h-3v-2h3v-2h-5v2h-1v-2z|k:M3 4h3v8h-3z", grade: "e:M2 1h1v14h-1zM5 1h1v14h-1zM8 1h1v14h-1zM11 1h1v14h-1zM1 5h14v1h-14zM1 8h14v1h-14zM1 11h14v1h-14z|b:M2 1h12v1h-12zM2 14h12v1h-12z",
    casa: "b:M3 7h10v8h-10z|k:M8 1l7 6v2h-1l-6-5-6 5h-1v-2z|v:M6 10h4v5h-4z", angulo: "s:M1 13h14v2h-14zM1 13l9-12 2 1-9 12z|k:M6 8a8 8 0 0 1 3 5h-6z", tabela: "a:M1 2h14v12h-14z|k:M1 2h14v3h-14z|v:M1 8h14v1h-14zM1 11h14v1h-14zM5 5h1v9h-1zM10 5h1v9h-1z",
    corte: "led:M1 8h14|b:c 8 8 4|k:M0 3h5l-2.500 4zM11 3h5l-2.500 4z|s:M7 6h2v4h-2z", 
  };
  M.desfazer = M.voltar; M.refazer = M.avancar;

  /* ======================================================= QUEM USA O QUÊ */
  /* nome antigo do traço v2 → desenho da família (o resto do modelador chama pelo nome: Navegador, Propriedades, atalhos, menus) */
  var NOME = {
    familia: "familias", criterios: "parametros", auditar: "checklist", balanca: "pesoPecas", ima: "snap", calendario: "tarefas4d", insumo: "insumosModelo", revit: "peleClassica", tema: "temaInterface", pessoas: "reuniao", chave: "notaChave", nuvem: "folhaNuvem", sino: "alarme", lampada: "luminaria",
    assinar: "carimbo", etiqueta: "identificar", modelosProntos: "prontas", vistasLadoALado: "ladoALado", modular: "conferirModulacao", filtro: "filtroFase", familiaNova: "editorFamilia", clip: "clipLig", bancada: "marmBanho", via: "corredor", restaurar: "ciclo", relatorios: "relatorio", custoobra: "dinheiro", escopo: "checklist", quadroEletrico: "quadro",
    orcamento: "calculadora", laudo: "relatorio", dados: "tabela", cenarios: "opcoesProjeto", periodo: "tarefas4d", fluxo: "grafico", prevreal: "grafico", proposta: "marmOrcamento", execucao: "cronograma", sintetico: "tabela", bdi: "calculadora", reimportar: "ciclo"
  };

  D.sobrepor = "b:M2 2h13v13h-13z|k:M8 8h14v14h-14z|K:M8 8h7v7h-7z";
  g({
    sobrepor: "b:M2 2h18v18h-18z|k:M10 10h20v20h-20z|K:M10 10h10v10h-10z",
    orcFabrica: "b:M2 14l8-6v6l8-6v6l8-6v22h-24z|c:M26 2h4v28h-4z|kh:c 12 22 7|a:c 12 22 3", tubosIfc: j("a:M12 1l10 5-10 5-10-5z|b:M2 7l9 4.500v11l-9-4.500z|c:M22 7l-9 4.500v11l9-4.500z", "kh:M22 12h7v18h-7z|bh:M20 18h11v5h-11z"), qib: j("b:M2 3h22v18h-22z|k:M6 7h6v10h-6z|v:M14 7h7v2h-7zM14 11h7v2h-7zM14 15h7v2h-7z", S.entra), planoRigging: j(folha(2, 4, 26, 18), "e:M8 7h2v6h-2zM5 13h8v3h-8z"), listaCompra: "b:M2 4h5l2 5h21l-3 12h-17z|k:M9 9h21l-3 12h-15z|s:c 13 27 3;c 24 27 3",
    folhasAcab: j(FOLHA, "e:M6 9h5v4h-5zM12 14h5v4h-5z|c:M12 9h5v4h-5zM6 14h5v4h-5z"), conectarAltura: "k:M2 20h10v8h-10zM20 4h10v8h-10z|b:M12 18h8v12h-8zM12 2h8v12h-8z|e:M15 14h2v4h-2z",
    conectarUniao: "k:M2 12h10v9h-10zM20 12h10v9h-10z|b:M11 9h10v15h-10z|s:M15 2h2v5h-2zM15 26h2v5h-2z", selDn: j("k:c 12 12 10|v:c 12 12 6", "ah:M16 14l14 9-6 2-3 6z"), selTrecho: j("k:M2 4h20v8h-20z|b:M2 2h4v12h-4zM18 2h4v12h-4z", "ah:M12 14l16 9-7 2-3 6z"), selSistema: j("k:M9 2h6v24h-6zM15 6h9v6h-9zM2 15h7v6h-7z", "ah:M16 14l14 9-6 2-3 6z"), selCategoria: j("b:M2 2h9v9h-9zM13 2h9v9h-9zM2 13h9v9h-9z|k:M2 2h9v9h-9z", "ah:M14 13l16 10-7 2-3 6z"),
    isolarSistema: "S:M2 4h10v5h-10zM2 23h10v5h-10zM24 2h5v11h-5z|k:M2 13h12v6h-12zM14 9h6v20h-6z", trocarSistema: j("k:M2 4h20v7h-20z|b:M2 14h12v7h-12z", S.ciclo), alinharCota: "s:M2 15h28v2h-28z|k:M3 11h10v10h-10z|b:M19 2h9v8h-9z|k:M19 11h9v10h-9z|S:M19 24h9v2h-9z",
    mostrarDesconexao: j("k:M2 6h9v9h-9zM17 6h9v9h-9z|b:M9 4h3v13h-3zM16 4h3v13h-3z", S.olho)
  });

  /* comando → desenho. Só entra quem tem desenho próprio diferente do nome que o comando declara. Dois vizinhos do mesmo painel nunca
     mostram a mesma figura (tools/test-iconesbim.js confere com a lista tools/icones-nativbim/comandos.json). */
  var CMD = {};
  function usa(t) { var a = t.split(/\s+/), i, p; for (i = 0; i < a.length; i++) if (a[i]) { p = a[i].split(":"); CMD[p[0]] = p[1]; } }
  usa("novo-projeto:obra abrir-opbim:abrir abrir-ifc:importar arquivo-obra:pasta exemplo:exemplo importar-outros:importarOutros gerar-volumetria:gerarDeDesenho p3d:gerarDeDesenho salvar-opbim:baixar salvar-modelo:salvar exportar-ifc:exportarIfc exportar-ifc4:exportarIfc4 exportar-revit:exportarParametrico enviar-sketchup:enviarEsboco");
  usa("fx-modificar:modificar fx-propriedades:propriedades fx-filtro-selecao:filtroSel fx-caixa-selecao:caixaSel fx-copiar-area:copiar fx-colar:colar fx-colar-alinhado:colarAlinhado unir-geometria:unir desunir-geometria:desunir juntas-parede:juntasParede fechar-cantos:fecharCantos alternar-uniao:alternarUniao converter-ifc:converterIfc alinhar:alinhar deslocamento:deslocar espelhar:espelhar mover-preciso:mover copiar:copiarPeca girar:girar aparar-canto:apararCanto aparar-varios:apararVarios dividir-elemento:dividir matriz:matriz escala:escala fixar:fixar desafixar:desafixar fx-excluir:lixeira elevar:elevar apoiar:apoiar snaps-editor:snap fx-ocultar:olhoFechado fx-isolar:isolar fx-restaurar-temp:temporario fx-sobrepor:sobrepor criar-similar:similar criar-grupo:criarGrupo editar-grupo:editarGrupo desagrupar:desagrupar colar-niveis:colarNiveis desfazer:desfazer refazer:refazer");
  usa("piso:laje esc-auto:escadaAuto esc-folhas:escadaFolha esq-auto:esqAuto esq-auditar:esqAuditar esq-criterios:esqCriterios editar-tipo:editarTipo combinar:igualarTipo identificador-ambiente:identificadorAmbiente esquema-cores:paleta gerar-ambientes:gerarAmbientes componente:componente acervo:acervo modelar-ia:comando demolir:demolir");
  usa("cobertura:telhado telhado-modelo:estrutura telhado-unir:telhadoUnir mad-cob:madeiraCob mad-cob-calc:calculadora mad-cob-ver:resultados cob-estrutura:tesoura cob-estr-aco:metViga cob-estr-madeira:madEng cob-estr-verificar:checklist cob-quant:cobQuant cob-calha-calc:calhaCalc cob-pluvial:pluvial cob-descida:descida editar-contorno:contorno ajustar-paredes:ajustarParedes ajustar-tudo-paredes:ajustarTudo");
  usa("paginar-alvenaria:paredecebola alvenaria-assentada:alvAssentada alv-ver:olho alv-pecas:alvPecas alv-vergas:alvVergas alv-cinta:alvCinta alv-estrutural:alvEstrutural alv-arrimo:alvArrimo alv-caderno:alvCaderno blocok:blocok blocok-exec:blocokExec blocok-pecas:blocokPecas blocok-docs:livro wf-quadro:wfQuadro wf-aplicar:check wf-memorial:livro wf-pranchas:wfPranchas wf-pranchas-dxf:exportarDxf sf-parede:sfParede");
  usa("fundacao:fundacao conc-sugerir:concSugerir conc-auditar:concAuditar conc-quant:concQuant conc-ifc:exportarIfc conc-calcular:concCalcular conc-memorial:livro conc-criterios:concCriterios conc-opc:parametros ver-armadura:armadura conc-ocultar:concOcultar conc-sim-def:simDef conc-sim-diag:simDiag conc-sim-util:simUtil conc-sim-laje:simLaje conc-sim-limpar:lixeira conc-vista:portico conc-pranchas:pranchasExecutivas");
  usa("fund-sapata:fundacao fund-bloco:fundBloco fund-corrida:fundCorrida fund-baldrame:fundBaldrame fund-tubulao:fundTubulao fund-radier:fundRadier fund-recalque:fundRecalque fund-estaca:fundEstaca nativ-armaduras:nativArmaduras conc-puncao:concPuncao conc-escada:concEscada conc-reservatorio:concReservatorio conc-gamaz:concGamaz conc-consolo:concConsolo conc-protendido:concProtendido conc-ferros:concFerros");
  usa("met-pilar:metPilar met-viga:metViga met-diagonal:metDiagonal gm-met-pecas:chapaCliques met-chapa-cliques:chapaCliques met-mecanica:engrenagem gm-met-eixos:eixoGrade met-grade-eixos:eixoGrade met-cotas-eixos:eixoCota met-niveis-3d:niveis gm-met-ligacao:ligacao met-lig-inteligente:ligAuto met-lig-lote:ligLote met-lig-config:ligConfig met-lig-tipos:ligTipos met-lig-biblio:catalogo met-lig-memorial:livro met-conferir:ligConferir met-apagar-lig:ligApagar met-lig-catalogo:catalogo met-clip:clipLig");
  usa("met-galpao-portico:galpao gm-met-prontas:prontas met-pronta-escada:escada met-pronta-mezanino:mezanino met-pronta-rolamento:rolamento met-pronta-rack:rack met-pronta-skid:skid met-pronta-editar:editarModulo met-tq-novo:tanqueV met-tq-modelos:catalogo met-tq-calcular:livro met-andaime:andaime met-andaime-contorno:andaimeContorno met-andaime-pranchas:andaimePranchas ctx-andaime-pranchas:andaimePranchas met-andaime-ifc:ifcImportar met-andaime-multi:andaimeMulti");
  usa("gm-met-acessos:acessos met-ac-galeria:catalogo met-ac-escada:escada met-ac-escada-linha:linhaRef met-ac-marinheiro:escadaMarinheiro met-ac-helicoidal:escadaHelicoidal met-ac-rampa:rampa met-ac-plataforma:plataformaMet met-ac-anelar:plataformaAnelar met-ac-passarela:passarela met-ac-guarda:guardaCorpo met-ac-corrimao:corrimao met-ac-piso:pisoGrade met-ac-verificar:checklist");
  usa("met-calc-calcular:calcular met-calc-resultados:resultados met-dados-obra:dadosObra met-calc-normas:fontes gm-met-outros:calculadora met-lig-avulsa:parafuso met-misto:misto met-torre:torre met-incendio:incendio gm-met-pranchas:prancha met-calc-pranchas:prancha met-vista-portico:pranchaPortico met-calc-memorial:livro gm-met-pacote:pacote met-pacote:pacote met-dstv:dstv met-dxf:dxf met-dobrada:dobrada met-pintura:pintura met-listas:excel met-relacao:planilha met-lista-montagem:checklist gm-met-producao:qr met-etiquetas:identificar met-orcamento:dinheiro gm-met-montagem:planoMontagem met-orcfab:orcFabrica");
  usa("peso-pecas:pesoPecas peso-coletar:pesoColetar peso-tipo:pesoTipo peso-relatorio:pesoRelatorio icar-pontos:icarPontos icar-simular:icarSimular icar-plano:planoRigging");
  usa("marc-editar:editarModulo marc-planilha:excel marc-cortecloud:cortecloud marc-csv:csv marc-dxf:dxf marc-etiquetas:identificar marc-ferragens:ferragens marc-serradas:serradas mad-eng-abrir:madEng mad-eng-exemplo:madExemplo mad-eng-calcular:madCalcular mad-calc-abrir:estrutura mad-calc-exemplo:madExemplo mad-calc-calcular:madCalcular mad-calc-resultados:resultados mad-calc-memorial:madMemorial mad-calc-pranchas:madPrancha mad-calc-manual:livro mad-calc-cype:exportarModelo mad-calc-compra:listaCompra");
  usa("componentes:componentesHid tubo:tubo conexao:conexao aparelho:aparelho linha-ref:linhaRef hid-perfil:hidPerfil ifc-instalacoes-hid:tubosIfc cota:cota gm-cota-rede:cotaRede cota-todas:cotaTodas cota-planilha:cotaPlanilha cota-limpar:cotaLimpar exa-auto:exaustorAuto vent-renovacao:ventRenovacao vent-exaustao:exaustor vent-coifa:ventCoifa vent-dutos:ventDutos vent-piso:ventPiso hid-detalhe:detalheAlvo verificar-sistemas:verificarSistemas tabela-mep:tabela");
  usa("eletroduto:eletroduto ele-perfil:elePerfil ele-m-caixa:caixaPassagem luminaria-mep:luminaria ele-m-aparelhos:aparelhosEle ele-projeto:eleProjeto ele-auto:pontos ele-ilum:eleIlum ele-aparelho-ponto:aparelhoPonto qib-importar:qib ifc-instalacoes:tubosIfc ele-circ:circuitos ele-circ-auditar:circAuditar ele-auditar:eleAuditar ele-criterios:eleCriterios ele-circ-criterios:circCriterios ele-alim:alimentador ele-quadro-alim:quadroAlim ele-curto:curto ele-capacitor:capacitor ele-subestacao:subestacao ele-aterramento:aterramento ele-spda:spda ele-spda-risco:spdaRisco ele-fv:fotovoltaica ele-cab:cabeamento ele-fiacao:fiacao ele-circ-memorial:livro");
  usa("pintar-face:pintura dividir-face:dividirFace remover-pintura:pinturaRemover presets-acabamento:presets aplicar-ambiente:ambiente paginar-parede:paginarParede pranchas-paginacao:folhasAcab mob-auto:mobAuto mob-opcoes:mobOpcoes mob-auditar:mobAuditar marm-ambiente:marmAmbiente marm-banho:marmBanho marm-cozinha:marmCozinha marm-executivo:marmExecutivo marm-precos:marmPrecos marm-orcamento:marmOrcamento extrusao:extrusao empurrar:empurrar");
  usa("p11-rotular:rotularCurvas p11-entorno-ver:entornoVer p11-entorno-remover:entornoRemover p11-norte:norte p11-cerca:cerca p11-cerca-divisa:cercaDivisa p11-cercas:cercasLista inf-sup-abrir:superficies inf-sup-calor:compararSup inf-sup-xml:supXml inf-mapa-abrir:terrenoMapa inf-via-secao:secaoVia inf-via-corredor:corredor inf-via-intersecao:intersecao inf-via-eixo-ver:eixoViaVer inf-via-familias:familiasVia p11-eixo:eixoVia inf-greide:greide inf-curvas:curvasVia inf-notas:notasServico inf-prancha:pranchaVia");
  usa("inf-agua-abrir:chuva inf-quim-abrir:quimica inf-dren-abrir:drenagem inf-rede-abrir:redeAgua inf-esgoto-abrir:redeEsgoto inf-tanque-abrir:tanque inf-lote-abrir:loteamento inf-bueiro-abrir:bueiro inf-ilum-abrir:poste inf-sinal-abrir:placaVia inf-cont-abrir:contencao cont-muro:contMuro cont-cortina:contCortina cont-tirante:contTirante cont-grampeado:contGrampeado cont-rebaixo:contRebaixo terra-equip:terraEquip terra-aterro:terraAterro barragem-terra:barragem ferrovia-via:ferrovia tunel-ferradura:tunel inf-ponte-abrir:ponte inf-pav-abrir:pavimentacao inf-entorno-abrir:entorno3d");
  usa("fx-medir-longo:medirLongo limpar-medidas:limparMedidas p7-cota-alinhada:cotaAlinhada cotar-vista:cotarVista p7-cota-linear:cotaLinear p7-cota-angular:angulo p7-cota-arco:cotaArco p7-nivel-cota:niveis p7-cota-inclinacao:cotaInclinacao cota-coordenada:cotaCoordenada cota-furacao:cotaFuracao cotas-padrao:cotasPadrao padrao-cotas-projeto:padraoCotas p7-texto:texto p7-simbolo:simbolo p7-nota-chave:notaChave identificar-categoria:identificar identificar-todos:identificarTodos cotas-automaticas:cotasAuto cotas-auto:cotasAuto");
  usa("detalhe-area:chamadaDetalhe p7-linha-detalhe:linhaDetalhe p7-regiao:regiao p7-mascara:mascara p7-componente:detalheComponente p7-estilos-linha:estilosLinha p7-padroes-linha:padroesLinha folha-linha:desLinha folha-retangulo:folhaRetangulo folha-circulo:folhaCirculo folha-formas:folhaFormas folha-polilinha:folhaPolilinha folha-arco:desArco3p folha-elipse:folhaElipse folha-poligono:folhaPoligono folha-seta:folhaSeta folha-hachura:folhaHachura folha-cotar:folhaCotar folha-cota-linear:cotaLinear folha-cota-alinhada:cotaAlinhada folha-cota-cadeia:cotaContinua folha-chamada:folhaChamada folha-tabelas:folhaTabelas folha-tab-tubos:tubo folha-tab-conexoes:conexao folha-tab-acessorios:acessorioTubo folha-editar:folhaEditar folha-ed-girar:folhaGirar folha-ed-espelhar:espelhar folha-ed-repetir:matriz folha-ed-alinhar:alinhar folha-ed-distribuir:cotaDesloc folha-ed-agrupar:criarGrupo folha-ed-desagrupar:desagrupar folha-ed-soltar:destravado folha-ed-frente:sobrepor folha-ed-tras:vistaDuplicar folha-bib:folhaBiblioteca folha-biblioteca:folhaBiblioteca folha-legenda:legendaMat folha-saida:folhaSaida folha-renumerar:folhaRenumerar folha-png:imagem folha-imagem:imagem folha-norte:folhaNorte folha-escala:folhaEscala folha-nuvem:folhaNuvem p7-nuvem:folhaNuvem p7-revisoes:revisoes anotacao:nota foto:camera pranchas:pranchasProjeto");
  usa("visual-pronto:visualPronto modelos-vista:modelosVista vg-vista:visibilidade fx-filtros:categorias fx-linhas-finas:linhasFinas fx-linhas-ocultas-exibir:linhasOcultas fx-linhas-ocultas-remover:linhasOcultasTirar estilos-objeto:estilosObjeto cena:apresentar unreal:unreal render-fisico:renderFisico render-ia:renderIa acabamento-ia:acabamentoIa galeria-ia:galeriaRenders apresentar-reforma:construirDemolir planta-2d:planta planta-nova:plantaNova planta-forro:plantaForro planta-estrutural:plantaEstrutural corte-2d:corte chamada-detalhe:chamadaDetalhe chamada-circular:chamadaCircular elevacao-vista:elevacoes elevacao-interior:ambiente vista-desenho:vistaDesenho duplicar-vista:vistaDuplicar salvar-vista-3d:vista3dSalvar");
  usa("explodir:explodir explodir-geral:explodir explodir-paineis:prontas explodir-niveis:pavimentos explodir-coberturas:telhado explodir-montar:explodirMontar cotas-vivas:cotasVivas home:casa fx-recuperar-vista:recuperarVista imersivo:vr vistas:pontosVista atalhos:teclado travar-vista:cadeado visibilidade:olho sistemas:sistemas conjuntos:conjuntos cores-categoria:coresCategoria cores-categoria-paleta:paleta foco-categorias:focoCategorias cotas-ocultar:cotaOculta ambientes-3d:ambientes3d estilo:estiloVisual ceu:ceu ortogonal:ortogonal contorno-linhas:contornoLinhas caixa-corte:caixaCorte");
  usa("duplicar-folha:folhaDuplicar excluir-folha:folhaExcluir fx-titulo-folha:tituloVista fx-carimbo:carimbo revisoes-folha:revisoesFolha lista-folhas:listaFolhas lista-vistas:listaVistas tabela-demolicao:tabelaDemolicao tabela-cobertura:tabelaCobertura tabela-construcao:tabelaConstrucao tabela-esquadrias:tabelaEsquadrias prancha-viva:pranchaViva pranchaviva:pranchaViva exportar-dxf:exportarDxf exportar-cad:exportarCad exportar-dwg:exportarDwg pdf-lote:pacote plotar:imprimir pdf-folha:pdf fx-alternar-janelas:janelas fx-fechar-inativas:fecharInativas fx-guia-vistas:guiaVistas lado-a-lado:ladoALado nova-vista:novaVista max-3d:expandir janela-3d:janelaNova navegador-org:navegadorOrg fx-interface:interfaceUi tamanho-ui:expandir pele-revit:peleClassica paineis:organizarPaineis fx-tema-desenho:temaTela");
  usa("planta:plantaCorte corte:corte3d quatro-d:cronograma tarefas4d:tarefas4d curva-s:curvaS seis-d:carbono proj-legal:projLegal inc-dados:incDados inc-lancar:extintor inc-alarme:alarme inc-folhas:incFolhas inc-auditar:incAuditar acs-banheiro:acsBanheiro acs-folhas:acsFolhas acs-auditar:acsAuditar qto:calculadora insumos-modelo:insumosModelo peso-total:pesoTotal orc-modelo:orcModelo eap:eap rastrear:rastrear req-bim:reqBim equipamentos:equipamentos levantamento-material:levantamento p7-legenda:legendaMat");
  usa("familias-param:familiasParam editor-familia:editorFamilia familia-ia:familiaIa familias:familias materiais-proj:materiaisProj modelos:modelosAbertos remover-modelos:removerModelos compartilhar:compartilhar reuniao:reuniao filtro-fase:filtroFase opcoes-projeto:opcoesProjeto selecionar-id:selecionarId vista-inicial:vistaInicial gerenc-estilos-linha:estilosLinha gerenc-padroes-linha:padroesLinha met-calc-livre:estruturaDesenhada met-catalogo-br:estoque met-catalogo:catalogo met-fontes:fontes");
  usa("ctx-tipo:ctxTipo ctx-dn:ctxDn ctx-inclinacao:ctxInclinacao ctx-isolamento:ctxIsolamento ctx-ajustar-caixa:ctxCaixaTubo ctx-conectar:conectar ctx-conectar-altura:conectarAltura ctx-ed-dividir:dividir ctx-ed-unir:ctxUnirTubos ctx-ed-estender:ctxEstender ctx-ed-desvio:ctxDesvio ctx-ed-alinhar:alinharCota ctx-ed-unirconexao:conectarUniao ctx-ed-inspecao:ctxInspecao ctx-desconexoes:mostrarDesconexao ctx-inspetor:rastrear ctx-cotar-tubo:cota ctx-girar90:girar ctx-sel-tipo:ctxSelTipo ctx-sel-trecho:selTrecho ctx-sel-sistema:selSistema ctx-sel-dn:selDn ctx-isolar-sistema:isolarSistema ctx-trocar-sistema:trocarSistema ctx-nome-prumada:ctxPrumada ctx-hid-pavimentos:ctxPavimentos ctx-hid-atribuir-pav:niveis ctx-sel-cat:selCategoria");
  usa("fund-sapata:sapata hid-parede:hidParede hid-cad-tubo:hidCadTubo hid-desvio45:ctxDesvio hid-ligar-selecao:hidLigar hid-apagar-caminho:hidApagarCaminho hid-religar:hidReligar hid-ligar-pontas:hidLigarPontasAuto ctx-ligar-pontas:hidLigarPontasAuto hid-trocar-caixa:hidTrocarCaixa ctx-trocar-caixa:hidTrocarCaixa loucas-presas:loucasPresas hid-apagar-tracado:hidApagarTracado gm-etq-rede:etqTubos hid-etq-todos:etqTodos hid-etq-faltam:etqFaltam hid-etq-arrumar:etqArrumar hid-etq-seta:etqSeta hid-etq-cf:etqCf hid-vista-calculo:hidVistaCalculo tracar-auto:tracarAuto tracar-ambiente:tracarAmbiente tracar-projeto:tracarProjeto tracar-zero:tracarZero montar-barrilete:barrilete hid-equipar:hidEquipar hid-equipar-opcoes:parametros hid-equipar-auditar:hidEquiparAuditar");

  /* pedido 263, ferramentas novas: zoom por janela (a área tracejada e a lupa) e zoom anterior (a lupa e a seta que volta) */
  g({
    zoomJanela: "led:M2 2h22v18h-22z|b:c 19 19 9|v:c 19 19 6|s:M24 26l2-2 5 5-2 2z",
    zoomAnterior: "b:c 14 14 12|v:c 14 14 9|s:M21 23l2-2 8 8-2 2z|e:M7 14l7-6v4h7v4h-7v4z"
  });
  g({ aberturaParede: "b:M2 4h28v24h-28z|v:M9 11h14v17h-14z|t:M2 12h7M23 12h7M2 20h7M23 20h7|led:M9 11h14v17h-14z" });
  g({ vistaOcultos: "b:M2 16c4-7 8-9 14-9s10 2 14 9c-4 7-8 9-14 9S6 23 2 16z|j:c 16 16 6|e:c 16 16 2.500", vistaRecortar: "b:M7 1h4v20h20v4H7zM1 7h20v24h-4V11H1z|j:M13 13h10v10h-10z",
      vistaRegiao: "c:M7 7h18v18h-18z|led:M4 4h24v24h-24z|j:M2 2h6v6h-6zM24 2h6v6h-6zM2 24h6v6h-6zM24 24h6v6h-6z" });
  usa("zoom-janela:zoomJanela zoom-anterior:zoomAnterior abertura-parede:aberturaParede vista-ocultos:vistaOcultos vista-recortar:vistaRecortar vista-regiao:vistaRegiao unidades-projeto:unidadesProj vaga-estacionamento:vagaEstac");
  g({ unidadesProj: "b:M2 6h28v12H2z|t:M6 6v6M10 6v4M14 6v6M18 6v4M22 6v6M26 6v4|j:M2 22h12v8H2z|c:M18 22h12v8H18z" });
  g({ vagaEstac: "b:M3 3h4v26H3z|b:M25 3h4v26h-4z|b:M7 3h18v4H7z|j:M11 11h6a5 5 0 0 1 0 10h-2v7h-4zM15 14.5v3h2a1.5 1.5 0 0 0 0-3z" });

  /* SILHUETAS PRÓPRIAS (pedido 266, 30/12/2026): os comandos de editar e as peças que tinham a forma de sempre (cursor com cauda, alfinete, seta em cruz,
     quadrados em grade, funil liso). O significado continua óbvio à primeira vista; a figura é nossa e fala de obra: blocos alinhados por cima, muro em L deslocado,
     bloco furado copiado, meia-esquadria no canto, bandeja de grupo, cadeado na peça, cota com o tique da NBR. Os três tamanhos são desenhados à parte. */
  function por(t, o) { for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) t[k] = o[k]; }
  por(G, {
    modificar: "a:M1 1l11 30 6-13z|k:M1 1l30 11-13 6z",
    alinhar: "e:M1 3h30v3h-30z|b:M3 8h7v21h-7z|k:M13 8h7v12h-7z|b:M23 8h7v17h-7z",
    deslocar: "b:M2 2h6v22h22v6h-28z|k:M16 2h5v9h9v5h-14z|e:M9 6h2v-3l4 4-4 4v-3h-2zM22 23h2v-2h3l-4-4-4 4h3z",
    copiarPeca: "b:M2 2h16v12h-16z|v:M5 6h4v4h-4zM11 6h4v4h-4z|k:M12 17h18v13h-18z|K:M16 21h4v5h-4zM22 21h4v5h-4z|g:M23 3h3v4h4v3h-4v4h-3v-4h-4v-3h4z",
    espelhar: "led:M16 1v30|b:M2 3h6v18h6v8h-12z|k:M30 3h-6v18h-6v8h12z|a:M8 10l4-5v3h8v-3l4 5-4 5v-3h-8v3z",
    girar: "b:M4 24h26v6h-26z|k:M2 21l14-18 5 4-14 18z|v:c 7 27 1.500|le:M27 21a20 20 0 0 0-3-7|e:M19 14l3-7 6 5z",
    mover: "b:M10 10h12v5h-12z|k:M10 15h12v7h-12z|e:M16 1l6 7h-12zM16 31l6-7h-12zM1 16l7-6v12zM31 16l-7-6v12z",
    apararCanto: "b:M1 3h29l-9 9h-20z|k:M30 3v27h-9v-18z",
    apararVarios: "k:M1 2h30v6h-30z|b:M3 19h6v11h-6zM13 19h6v11h-6zM23 19h6v11h-6z|e:M6 9l4 5h-2v4h-4v-4h-2zM16 9l4 5h-2v4h-4v-4h-2zM26 9l4 5h-2v4h-4v-4h-2z",
    dividir: "b:M1 10h14l-5 12h-9z|k:M20 10h11v12h-16z|e:M20 2h3l-11 28h-3z",
    matriz: "k:M2 10h7v20h-7z|b:M13 10h7v20h-7zM24 10h7v20h-7z|e:M4 3h20v-2l6 4-6 4v-2h-20z",
    escala: "led:M3 3h26v26h-26z|b:M2 16h14v14h-14z|k:M16 8v-6h14v14h-6v-4l-6 6-4-4 6-6z",
    fixar: "b:M2 4h18v16h-18z|s:M15 17v-3a6 6 0 0 1 12 0v3h-3v-3a3 3 0 0 0-6 0v3z|k:M12 17h18v13h-18z|v:M19 21h4v5h-4z",
    desafixar: "b:M2 12h16v16h-16z|s:M16 17v-9a6 6 0 0 1 12 0v2h-3v-2a3 3 0 0 0-6 0v9z|k:M12 17h18v13h-18z|v:M19 21h4v5h-4z",
    similar: "b:M6 2h9l5 8-5 8h-9l-5-8z|led:M17 14h9l5 8-5 8h-9l-5-8z|g:M20 17h3v4h4v3h-4v4h-3v-4h-4v-3h4z",
    criarGrupo: "c:M1 15h4v11h22v-11h4v15h-30z|k:M7 12h9v12h-9z|b:M18 16h7v8h-7z|g:M22 1h3v4h4v3h-4v4h-3v-4h-4v-3h4z",
    editarGrupo: "c:M1 15h4v11h22v-11h4v15h-30z|k:M7 12h9v12h-9z|b:M18 18h7v6h-7z|yh:M27 1l4 4-9 9-5 2 1-6z|s:M17 16l1-4 3 3z",
    desagrupar: "c:M1 19h4v7h22v-7h4v11h-30z|k:M3 2h10v11h-10z|b:M19 2h10v11h-10z|e:M8 14l5 6h-3v4h-4v-4h-3zM24 14l5 6h-3v4h-4v-4h-3z",
    porta: "c:M1 24h9v7h-9zM26 24h5v7h-5z|k:M7 3h4v22h-4z|le:M11 4a19 19 0 0 1 17 20|led:M10 27h16",
    janela: "b:M3 4h26v20h-26z|v:M18 6h9v15h-9z|j:M5 6h12v15h-12z|k:M5 6h3v15h-3zM15 6h3v15h-3zM8 6h7v2h-7zM8 19h7v2h-7z|c:M1 26h30v4h-30z",
    pilar: "b:M9 5h14v22h-14z|k:M9 5h8v22h-8z|j:M6 1h20v5h-20z|c:M4 26h24v5h-24z|S:M19 9h2v15h-2z",
    escada: "k:M1 27h6v-5h6v-5h6v-5h6v-5h6v10h-4l-14 13h-12z|s:M2 20v-7l20-11h4v3h-3l-18 10v5z",
    rampa: "k:M1 24l22-16h8v7h-6l-17 14h-7z|s:M4 14l18-13h8v3h-7l-18 13z|S:M6 14h2v7h-2zM14 8h2v7h-2zM22 3h2v6h-2z",
    guardaCorpo: "c:M1 26h30v5h-30z|j:M6 11h9v11h-9zM18 11h9v11h-9z|k:M1 4h30v4h-30z|s:M2 7h3v19h-3zM15 7h3v19h-3zM28 7h3v19h-3z",
    eixo: "led:M12 7h19M7 12v19|S:M20 15h11v2h-11zM15 20h2v11h-2z|k:c 7 7 6|b:M12 12h10v10h-10z|s:M6 4h2v6h-2z",
    eixoGrade: "led:M9 1v30M23 1v30M1 10h30M1 24h30|b:M5 6h8v8h-8zM19 6h8v8h-8zM5 20h8v8h-8z|k:M19 20h8v8h-8z",
    niveis: "c:M1 2h21v4h-21zM1 26h21v4h-21z|k:M1 14h21v4h-21z|S:M3 6h2v8h-2zM18 6h2v8h-2zM3 18h2v8h-2zM18 18h2v8h-2z|b:M9 8h5v6h-5zM9 20h5v6h-5z|e:M31 10v12l-7-6z",
    planoTrabalho: "k:M16 14l15 8-15 8-15-8z|tE:M8.500 18l15 8M23.500 18l-15 8|c:M16 23v-13l7-3.500v13z|b:M16 23v-13l-7-3.500v13z|a:M9 6.500l7-3.500 7 3.500-7 3.500z",
    texto: "led:M3 3h26v26h-26z|a:M7 7h18v6h-6v13h-6v-13h-6z|e:M1 1h5v5h-5zM26 26h5v5h-5z",
    medir: "k:M1 20L20 1l11 11-19 19z|s:M5 18l2-2 4 4-2 2zM9 14l2-2 3 3-2 2zM13 10l2-2 4 4-2 2zM17 6l2-2 3 3-2 2z|e:M2 2h9v2h-7v7h-2zM30 30h-9v-2h7v-7h2z",
    cota: "b:M4 18h24v12h-24z|v:M8 22h4v4h-4zM20 22h4v4h-4z|s:M4 2h2v14h-2zM26 2h2v14h-2z|e:M1 8h30v2h-30z|e:M2 12l6-7 2 1-6 7zM24 12l6-7 2 1-6 7z",
    cotaLinear: "b:M2 21h28v9h-28z|s:M4 3h2v16h-2zM26 3h2v16h-2z|e:M1 10h30v3h-30z|e:M1 15l7-8 2 2-7 8zM23 15l7-8 2 2-7 8z",
    propriedades: "k:M2 3h10v10h-10zM2 18h10v10h-10z|b:M14 3h16v10h-16zM14 18h16v10h-16z|v:M17 7h10v2h-10zM17 22h7v2h-7z|j:M4 5h6v3h-6zM4 20h6v3h-6z",
    filtroSel: "S:M3 1h6v5h-6zM23 1h6v5h-6z|k:M12 0h8v6h-8z|b:M2 9h28l-10 10h-8z|c:M12 19h8v4h-8z|k:M12 25h8v7h-8z",
    temporario: "led:M2 2h28v28h-28z|b:M4 16c3-5 7-8 12-8s9 3 12 8c-3 5-7 8-12 8s-9-3-12-8z|k:c 16 16 5|a:c 16 16 2"
  });
  por(D, {
    modificar: "a:M1 1l8 22 5-9z|k:M1 1l22 8-9 5z",
    alinhar: "e:M1 2h22v2h-22z|b:M2 6h6v16h-6z|k:M10 6h5v9h-5z|b:M17 6h5v13h-5z",
    deslocar: "b:M1 1h5v17h17v5h-22z|k:M12 1h4v7h7v4h-11z|e:M7 5h1v-2l3 3-3 3v-2h-1zM17 17h2v-1h2l-3-3-3 3h2z",
    copiarPeca: "b:M1 1h12v9h-12z|v:M3 4h3v3h-3zM8 4h3v3h-3z|k:M9 13h14v10h-14z|K:M12 16h3v4h-3zM17 16h3v4h-3z|g:M17 2h2v3h3v2h-3v3h-2v-3h-3v-2h3z",
    espelhar: "led:M12 1v22|b:M1 2h5v14h5v6h-10z|k:M23 2h-5v14h-5v6h10z|a:M6 8l3-4v3h6v-3l3 4-3 4v-3h-6v3z",
    girar: "b:M2 18h21v5h-21z|k:M1 15l11-13 4 3-11 14z|v:c 5 20.500 1|le:M20 16a16 16 0 0 0-2-6|e:M14 11l2-6 5 4z",
    mover: "b:M8 8h8v3h-8z|k:M8 11h8v5h-8z|e:M12 1l4 5h-8zM12 23l4-5h-8zM1 12l5-4v8zM23 12l-5-4v8z",
    apararCanto: "b:M1 4h21l-6 6h-15z|k:M22 4v19h-6v-13z",
    apararVarios: "k:M1 1h22v5h-22z|b:M2 14h5v9h-5zM10 14h4v9h-4zM17 14h5v9h-5z|e:M4.500 7l3 4h-2v2h-2v-2h-2zM12 7l3 4h-2v2h-2v-2h-2zM19.500 7l3 4h-2v2h-2v-2h-2z",
    dividir: "b:M1 7h10l-4 10h-6z|k:M15 7h8v10h-12z|e:M15 1h2l-8 22h-2z",
    matriz: "k:M1 8h5v14h-5z|b:M9 8h5v14h-5zM17 8h5v14h-5z|e:M3 3h14v-2l5 3-5 3v-2h-14z",
    escala: "led:M2 2h20v20h-20z|b:M1 12h11v11h-11z|k:M12 6v-5h11v11h-5v-3l-4 4-3-3 4-4z",
    fixar: "b:M1 2h14v13h-14z|s:M11 13v-3a4.500 4.500 0 0 1 9 0v3h-2v-3a2.500 2.500 0 0 0-5 0v3z|k:M8 13h15v10h-15z|v:M14 16h3v4h-3z",
    desafixar: "b:M1 9h12v13h-12z|s:M12 13v-7a4.500 4.500 0 0 1 9 0v2h-2v-2a2.500 2.500 0 0 0-5 0v7z|k:M8 13h15v10h-15z|v:M14 16h3v4h-3z",
    similar: "b:M5 1h7l3 6-3 6h-7l-4-6z|led:M12 11h7l4 6-4 6h-7l-3-6z|g:M15 13h2v3h3v2h-3v3h-2v-3h-3v-2h3z",
    criarGrupo: "c:M1 11h3v9h16v-9h3v12h-22z|k:M5 9h7v10h-7z|b:M13 12h6v7h-6z|g:M16 1h2v3h3v2h-3v3h-2v-3h-3v-2h3z",
    editarGrupo: "c:M1 11h3v9h16v-9h3v12h-22z|k:M5 9h7v10h-7z|b:M13 13h6v6h-6z|yh:M20 1l3 3-7 7-4 1 1-4z",
    desagrupar: "c:M1 14h3v6h16v-6h3v9h-22z|k:M2 1h8v8h-8z|b:M14 1h8v8h-8z|e:M6 10l4 5h-2v3h-4v-3h-2zM18 10l4 5h-2v3h-4v-3h-2z",
    propriedades: "k:M1 2h7v8h-7zM1 14h7v8h-7z|b:M10 2h13v8h-13zM10 14h13v8h-13z|v:M12 5h9v2h-9zM12 17h6v2h-6z",
    filtroSel: "S:M2 1h5v4h-5zM17 1h5v4h-5z|k:M9 1h6v4h-6z|b:M1 7h22l-8 8h-6z|k:M9 17h6v6h-6z",
    temporario: "led:M1 1h22v22h-22z|b:M3 12c2-4 5-6 9-6s7 2 9 6c-2 4-5 6-9 6s-7-2-9-6z|k:c 12 12 4|a:c 12 12 1.500"
  });
  por(M, {
    modificar: "a:M1 1l5 14 2-7z|k:M1 1l14 5-7 2z",
    alinhar: "e:M0 1h16v2h-16z|b:M1 4h4v11h-4z|k:M6 4h4v7h-4z|b:M11 4h4v9h-4z",
    deslocar: "b:M1 1h3v11h11v3h-14z|k:M8 1h3v4h4v3h-7z|e:M4 3h1v-1l2 2-2 2v-1h-1zM11 12h1v-2h1l-1.500-2-1.500 2h1z",
    copiarPeca: "b:M1 1h8v6h-8z|v:M2 3h2v2h-2zM6 3h2v2h-2z|k:M5 9h10v6h-10z|K:M7 11h2v2h-2zM11 11h2v2h-2z|g:M12 1h1v2h2v1h-2v2h-1v-2h-2v-1h2z",
    espelhar: "led:M8 0v16|b:M1 2h4v8h2v4h-6z|k:M15 2h-4v8h-2v4h6z",
    girar: "b:M1 12h14v3h-14z|k:M1 10l7-9 3 2-7 9z|le:M13 11a11 11 0 0 0-1-3|e:M9 8l2-4 3 3z",
    mover: "b:M5 5h6v2h-6z|k:M5 7h6v4h-6z|e:M8 0l3 4h-6zM8 16l3-4h-6zM0 8l4-3v6zM16 8l-4-3v6z",
    apararCanto: "b:M0 3h15l-4 4h-11z|k:M15 3v13h-4v-9z",
    apararVarios: "k:M0 1h16v3h-16z|b:M1 10h4v5h-4zM6 10h4v5h-4zM11 10h4v5h-4z|e:M3 5l2 3h-1v1h-2v-1h-1zM8 5l2 3h-1v1h-2v-1h-1zM13 5l2 3h-1v1h-2v-1h-1z",
    dividir: "b:M0 5h7l-2 6h-5z|k:M10 5h6v6h-8z|e:M10 1h2l-6 14h-2z",
    matriz: "k:M1 6h4v9h-4z|b:M6 6h4v9h-4zM11 6h4v9h-4z|e:M2 2h8v-2l5 3-5 3v-2h-8z",
    escala: "led:M1 1h14v14h-14z|b:M0 8h8v8h-8z|k:M8 4v-4h8v8h-4v-2l-3 3-2-2 3-3z",
    fixar: "b:M1 1h9v9h-9z|s:M7 9v-2a3.500 3.500 0 0 1 7 0v2h-2v-2a1.500 1.500 0 0 0-3 0v2z|k:M6 9h9v6h-9z|v:M10 11h1v2h-1z",
    desafixar: "b:M1 5h8v9h-8z|s:M8 9v-5a3.500 3.500 0 0 1 7 0v2h-2v-2a1.500 1.500 0 0 0-3 0v5z|k:M6 9h9v6h-9z|v:M10 11h1v2h-1z",
    similar: "b:M3 1h5l3 4-3 4h-5l-3-4z|g:M10 7h3v3h3v3h-3v3h-3v-3h-3v-3h3z",
    criarGrupo: "c:M0 7h2v6h12v-6h2v8h-16z|k:M3 5h5v7h-5z|b:M9 8h4v4h-4z|g:M11 1h2v2h2v2h-2v2h-2v-2h-2v-2h2z",
    editarGrupo: "c:M0 7h2v6h12v-6h2v8h-16z|k:M3 5h5v7h-5z|b:M9 9h4v3h-4z|yh:M13 0l3 3-5 4-3 1 1-3z",
    desagrupar: "c:M0 9h2v4h12v-4h2v6h-16z|k:M1 1h6v5h-6z|b:M9 1h6v5h-6z|e:M4 7l2 3h-1v2h-2v-2h-1zM12 7l2 3h-1v2h-2v-2h-1z",
    porta: "c:M0 12h5v4h-5zM13 12h3v4h-3z|k:M3 1h2v11h-2z|le:M5 2a9 9 0 0 1 9 10",
    janela: "b:M2 1h12v10h-12z|v:M9 3h3v6h-3z|j:M4 3h4v6h-4z|k:M4 3h1v6h-1zM7 3h2v6h-2z|c:M1 13h14v2h-14z",
    pilar: "k:M4 3h5v10h-5z|b:M9 3h3v10h-3z|j:M3 1h10v2h-10z|c:M2 13h12v2h-12z",
    escada: "k:M0 13h3v-3h3v-3h3v-3h3v-3h4v5l-10 9h-6z",
    rampa: "k:M0 12l11-8h5v4h-3l-9 7h-4z|S:M1 6l9-6h5v2h-4l-9 6z",
    guardaCorpo: "c:M0 13h16v2h-16z|j:M3 5h4v6h-4zM9 5h4v6h-4z|k:M0 2h16v2h-16z|s:M1 4h2v9h-2zM7 4h2v9h-2zM13 4h2v9h-2z",
    eixo: "led:M7 4h9M4 7v9|k:c 4 4 3.500|b:M8 8h7v7h-7z",
    eixoGrade: "led:M4 0v16M12 0v16M0 4h16M0 12h16|b:M2 2h4v4h-4zM10 2h4v4h-4zM2 10h4v4h-4z|k:M10 10h4v4h-4z",
    niveis: "c:M0 1h11v2h-11zM0 13h11v2h-11z|k:M0 7h11v2h-11z|S:M1 3h1v4h-1zM9 3h1v4h-1zM1 9h1v4h-1zM9 9h1v4h-1z|e:M16 5v6l-4-3z",
    planoTrabalho: "k:M8 7l8 4-8 4-8-4z|c:M8 11v-6l4-2v6z|b:M8 11v-6l-4-2v6z|a:M4 3l4-2 4 2-4 2z",
    texto: "s:M2 2h12v4h-1l-1-1h-2v8h1v1h-6v-1h1v-8h-2l-1 1h-1z|e:M0 0h2v2h-2zM14 14h2v2h-2z",
    medir: "k:M0 10L10 0l6 6-10 10z|s:M3 9l1-1 2 2-1 1zM5 7l1-1 1.500 1.500-1 1zM7 5l1-1 2 2-1 1zM9 3l1-1 1.500 1.500-1 1z",
    cota: "b:M2 9h12v6h-12z|s:M2 1h1v7h-1zM13 1h1v7h-1z|e:M0 4h16v1h-16zM1 6l3-4 1 1-3 4zM12 6l3-4 1 1-3 4z",
    cotaLinear: "b:M1 11h14v4h-14z|s:M2 1h1v9h-1zM13 1h1v9h-1z|e:M0 5h16v1h-16zM1 7l3-4 1 1-3 4zM12 7l3-4 1 1-3 4z",
    propriedades: "k:M1 1h4v6h-4zM1 9h4v6h-4z|b:M6 1h9v6h-9zM6 9h9v6h-9z|v:M8 4h5v1h-5zM8 12h4v1h-4z",
    filtroSel: "S:M1 0h4v3h-4zM11 0h4v3h-4z|k:M6 0h4v3h-4z|b:M0 5h16l-6 6h-4z|k:M6 12h4v4h-4z",
    temporario: "led:M1 1h14v14h-14z|b:M2 8c1.500-3 3.500-4 6-4s4.500 1 6 4c-1.500 3-3.500 4-6 4s-4.500-1-6-4z|k:c 8 8 2.500"
  });

  /* AUTOMAÇÃO: os comandos que trabalham sozinhos e cujo desenho não trazia o fagulho verde; o js/iconesbim.js põe o selo por cima */
  var FAGULHO = { "gerar-volumetria": 1, "modelar-ia": 1, "montar-barrilete": 1, "ele-ilum": 1, "telhado-ambientes": 1, "paginar-alvenaria": 1, "met-galpao-portico": 1 };

  global.Icones27 = { G: G, M: M, D: D, CMD: CMD, NOME: NOME, FAGULHO: FAGULHO, SELO_AUTO: S.auto };
  if (typeof module !== "undefined" && module.exports) module.exports = global.Icones27;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
