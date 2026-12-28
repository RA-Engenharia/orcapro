/* =====================================================================
 * iconesbim.js — OS ÍCONES COLORIDOS DO MODELADOR (23/12/2026, docs/ICONES-BIM.md §9)
 *
 * Pedido do RT da RA: "alguns ícones você pode colocar outras cores, a gente está muito só numa cor só e tá feio" e "remodelar os
 * ícones, deixar eles mais profissionais e ir colocando essas cores". Os ícones v2 (js/icones.js, grade 16, traço único em duas
 * tintas) continuam sendo a base do app inteiro; aqui moram os DESENHOS NOVOS, só do modelador:
 *   GRANDES (grade 32): o botão grande da fita — corpo neutro com volume (faces em três tons) e UM elemento de cor que diz a ação;
 *   MIUDOS (grade 16): barra de acesso rápido, Navegador, caixa lateral e os botões pequenos mais usados;
 *   COR: a cor de significado de cada ícone que ainda usa o desenho v2 (o acento azul vira a cor do assunto).
 *
 * A PALETA É DE SIGNIFICADO, a mesma na fita inteira (os tons claro e escuro estão no css/bim-estudio.css, --icx-*):
 *   az azul      modelar, estrutura, vista, medir na planta      pe petróleo  água, vidro, sincronizar, vínculo, nuvem
 *   vd verde     adicionar, conferir, confirmar, terreno, ver    vm vermelho  excluir, demolir, conflito, PDF
 *   am âmbar     área, ambiente, sol, energia, pasta, atenção    rx roxo      anotação, cota, texto, identificador, variante
 *   ma marrom    madeira, cobertura, cerâmica, solo              neutros      o que já existe, papel, máquina (impressora)
 * ⚠ Um ícone tem UM assunto de cor (dois quando o objeto é assim: fio da elétrica, camadas da parede). Cor nova só com significado novo.
 * ⚠ Nenhuma cor escrita no desenho: só classe (ix-…). Cor escrita não acompanha o tema escuro nem o desabilitado.
 * Desenho próprio: nada copiado de biblioteca nem de programa comercial.
 *
 * O CONTORNO É PRETO e o cheio de cor é meio transparente desde 26/12/2026 (pedido do RT da RA): ver `corpo`. O traço de cor que fecha a figura
 * sai preto sozinho; o traço de cor solto (cota, fio, eixo) continua na cor. "ct" é o contorno escrito à mão (o selo redondo).
 *
 * Como se escreve: "camada:primitivas|camada:primitivas", pintadas NA ORDEM escrita. Primitiva: caminho "M…", "c cx cy r", "e cx cy rx ry".
 *   n traço neutro · nt traço neutro fraco · nd tracejado · a b c faces neutras (clara, média, escura) · s cinza sozinho (cabo, alça, parede de planta) · w papel · wl/wf branco sobre cor
 *   <cor> traço · <cor>d tracejado · <cor>1 cheio · <cor>2 claro · <cor>3 sombra      (cor = az pe vd vm am rx ma)
 * ===================================================================== */
(function (global) {
  "use strict";

  function r1(v) { return Math.round(v * 10) / 10; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  /* ---- a perspectiva isométrica (2:1) dos volumes: x para a direita e para baixo, y para a esquerda e para baixo, z para cima ---- */
  function iso(ox, oy, s) { return function (x, y, z) { return r1(ox + (x - y) * s) + " " + r1(oy + (x + y) * s / 2 - z * s); }; }
  function pol(P, pts) { var d = "M", i; for (i = 0; i < pts.length; i++) d += (i ? "L" : "") + P(pts[i][0], pts[i][1], pts[i][2]); return d + "z"; }
  /* caixa com três faces visíveis: t = cores [de cima, da esquerda, da direita]; l = a cor da linha */
  function cx(P, x, y, z, a, b, h, t, l) {
    var X = x + a, Y = y + b, Z = z + h, cima = [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], esq = [[x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]], dir = [[X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z]];
    return t[0] + ":" + pol(P, cima) + "|" + t[1] + ":" + pol(P, esq) + "|" + t[2] + ":" + pol(P, dir) + "|" + (l || "n") + ":" + pol(P, cima) + pol(P, esq) + pol(P, dir);
  }
  function plano(P, x, y, z, a, b, cor, l) { var d = pol(P, [[x, y, z], [x + a, y, z], [x + a, y + b, z], [x, y + b, z]]); return cor + ":" + d + "|" + (l || "n") + ":" + d; }
  function lin(P, l, p, q) { return l + ":M" + P(p[0], p[1], p[2]) + "L" + P(q[0], q[1], q[2]); }
  var N = ["a", "b", "c"];
  function T(k) { return [k + "2", k + "1", k + "3"]; }
  function j() { return Array.prototype.join.call(arguments, "|"); }

  /* ---- peças que se repetem (grade 32) ---- */
  function folha(x, y, w, h) { var d = "M" + x + " " + y + "h" + (w - 5) + "l5 5v" + (h - 5) + "h-" + w + "z"; return "w:" + d + "|n:" + d + "M" + (x + w - 5) + " " + y + "v5h5"; }
  function papel(x, y, w, h) { var d = "M" + x + " " + y + "h" + w + "v" + h + "h-" + w + "z"; return "w:" + d + "|n:" + d; }
  function selo(k, dentro) { return k + "1:c 24.5 24.5 6|ct:c 24.5 24.5 6|wl:" + dentro; }
  var MAIS = selo("vd", "M24.5 21v7M21 24.5h7"), VISTO = selo("vd", "M21.5 24.5l2.3 2.5 4-5"), XIS = selo("vm", "M22 22l5 5M27 22l-5 5"), CICLO = selo("pe", "M21.8 24a2.8 2.8 0 0 1 5-1.2M27.2 25a2.8 2.8 0 0 1-5 1.2M27 20.8v2.2h-2.2M22 28.2v-2.2h2.2");
  var BRILHO = "am1:M24.5 17l1.7 5.3 5.3 1.7-5.3 1.7-1.7 5.3-1.7-5.3-5.3-1.7 5.3-1.7z|am:M24.5 17l1.7 5.3 5.3 1.7-5.3 1.7-1.7 5.3-1.7-5.3-5.3-1.7 5.3-1.7z";
  var RAIO = "am1:M25 14.5l-7.5 9h4.5l-2 7.5 8.5-10.5h-5z|am:M25 14.5l-7.5 9h4.5l-2 7.5 8.5-10.5h-5z";
  var LUPA = "w:c 20.5 19.5 6|pe:c 20.5 19.5 6|s:M24.6 25.4l1.8-1.8 4.6 4.6-1.8 1.8z|n:M24.6 25.4l1.8-1.8 4.6 4.6-1.8 1.8z";
  function tuboH(y, x0, x1, k) { var w = x1 - x0; return k + "2:M" + x0 + " " + y + "h" + w + "v3h-" + w + "z|" + k + "1:M" + x0 + " " + (y + 3) + "h" + w + "v3h-" + w + "z|" + k + "3:M" + x0 + " " + (y + 6) + "h" + w + "v2h-" + w + "z|" + k + ":M" + x0 + " " + y + "h" + w + "M" + x0 + " " + (y + 8) + "h" + w; }
  function tuboV(x, y0, y1, k) { var h = y1 - y0; return k + "2:M" + x + " " + y0 + "h3v" + h + "h-3z|" + k + "1:M" + (x + 3) + " " + y0 + "h3v" + h + "h-3z|" + k + "3:M" + (x + 6) + " " + y0 + "h2v" + h + "h-2z|" + k + ":M" + x + " " + y0 + "v" + h + "M" + (x + 8) + " " + y0 + "v" + h; }
  function anel(x, y, w, h) { var d = "M" + x + " " + y + "h" + w + "v" + h + "h-" + w + "z"; return "b:" + d + "|n:" + d; }
  function cota(x0, x1, y, k) { return k + ":M" + (x0 - 1.5) + " " + y + "h" + (x1 - x0 + 3) + "M" + x0 + " " + (y - 3) + "v9M" + x1 + " " + (y - 3) + "v9M" + (x0 - 2) + " " + (y + 2) + "l4-4M" + (x1 - 2) + " " + (y + 2) + "l4-4"; }
  function seta(k, x, y, d) { return k + "1:M" + x + " " + y + (d === "baixo" ? "h5v7h4l-6.5 7.5-6.5-7.5h4z" : d === "cima" ? "h5v-7h4l-6.5-7.5-6.5 7.5h4z" : "v5h7v4l7.5-6.5-7.5-6.5v4z") + "|" + k + ":M" + x + " " + y + (d === "baixo" ? "h5v7h4l-6.5 7.5-6.5-7.5h4z" : d === "cima" ? "h5v-7h4l-6.5-7.5-6.5 7.5h4z" : "v5h7v4l7.5-6.5-7.5-6.5v4z"); }
  function linhas(x, y, w, n, p) { var d = "", i; for (i = 0; i < n; i++) d += "M" + x + " " + (y + i * (p || 3)) + "h" + (i === n - 1 ? Math.round(w * 0.6) : w); return "nt:" + d; }
  function prancheta(dentro) { return "ma2:M6.5 5.5h17v24h-17z|ma:M6.5 5.5h17v24h-17z|w:M8.5 9.5h13v18h-13z|nt:M8.5 9.5h13v18h-13z|b:M11.5 3.5h7v4h-7z|n:M11.5 3.5h7v4h-7z" + (dentro ? "|" + dentro : ""); }

  /* ---- cenas isométricas de base ---- */
  var A = iso(16, 15.7, 3), PAREDE = cx(A, -3.6, -0.7, -1.8, 7.2, 1.4, 4.6, N), Q = iso(16, 16, 3);
  function casa(P, tel) {   /* volume com telhado de duas águas: a cumeeira corre no sentido x */
    var e = -2.6, d = 2.6, c = 3.4, b = 0.4, f = -2.4, g = 2.4;
    return j("b:" + pol(P, [[e, g, f], [d, g, f], [d, g, b], [e, g, b]]), "c:" + pol(P, [[d, -2.4, f], [d, g, f], [d, g, b], [d, 0, c], [d, -2.4, b]]),
      tel + "1:" + pol(P, [[e - .4, g + .5, b - .2], [d + .4, g + .5, b - .2], [d + .4, 0, c + .2], [e - .4, 0, c + .2]]), "n:" + pol(P, [[e, g, f], [d, g, f], [d, g, b], [e, g, b]]) + pol(P, [[d, -2.4, f], [d, g, f], [d, g, b], [d, 0, c], [d, -2.4, b]]),
      tel + ":" + pol(P, [[e - .4, g + .5, b - .2], [d + .4, g + .5, b - .2], [d + .4, 0, c + .2], [e - .4, 0, c + .2]]) + "M" + P(d + .4, 0, c + .2) + "L" + P(d + .4, -2.9, b - .2));
  }
  function pilha(k, n) {   /* folhas empilhadas em perspectiva; a de cima na cor */
    var o = [], i; for (i = 0; i < n; i++) o.push(plano(iso(16, 23.5 - i * (n > 3 ? 5 : 6.5), 1.8), -4, -4, 0, 8, 8, i === n - 1 ? k + "2" : (i % 2 ? "a" : "b"), i === n - 1 ? k : "n")); return o.join("|");
  }
  function sala(P, piso, linha) {   /* canto de um ambiente: duas paredes e o piso */
    return j(plano(P, -3.4, -3.4, -2, 6.8, 6.8, piso, linha), "az2:" + pol(P, [[-3.4, -3.4, -2], [3.4, -3.4, -2], [3.4, -3.4, 2.2], [-3.4, -3.4, 2.2]]), "az1:" + pol(P, [[-3.4, -3.4, -2], [-3.4, 3.4, -2], [-3.4, 3.4, 2.2], [-3.4, -3.4, 2.2]]),
      "az:" + pol(P, [[-3.4, -3.4, -2], [3.4, -3.4, -2], [3.4, -3.4, 2.2], [-3.4, -3.4, 2.2]]) + pol(P, [[-3.4, -3.4, -2], [-3.4, 3.4, -2], [-3.4, 3.4, 2.2], [-3.4, -3.4, 2.2]]));
  }
  function degraus(P, k, n, y, b, z0, inv) { var o = [], i; for (i = 0; i < n; i++) { var q = inv ? n - 1 - i : i; o.push(cx(P, inv ? q : n - 1 - i, y, z0, 1, b, (inv ? n - q : i + 1) * 0.9, [k + "1", "a", "c"])); } return (inv ? o.reverse() : o.reverse()).join("|"); }
  var PLANTA = "w:M3.5 5.5h25v21h-25z|n:M3.5 5.5h25v21h-25z|s:M6.5 8.5h19v2h-17v11h7v-5h2v5h6v-6h2v8h-19z|n:M6.5 8.5h19v2h-17v11h7v-5h2v5h6v-6h2v8h-19z";
  var P0 = iso(16, 16, 2.9), CUBO = cx(P0, -2.5, -2.5, -2.4, 5, 5, 5, N), CUBOP = cx(iso(13.5, 15, 2.5), -2.4, -2.4, -2.4, 4.8, 4.8, 4.8, N);
  var MONITOR = "c:M2.5 5.5h27v18h-27z|w:M4.5 7.5h23v14h-23z|n:M2.5 5.5h27v18h-27zM4.5 7.5h23v14h-23z|b:M12.5 23.5h7v3h-7z|n:M12.5 23.5h7v3h-7zM9 26.5h14";
  var PASTA = "am3:M3.5 7.5h9l3 3h12v4h-24z|am2:M6.5 14.5h23l-4 12h-22v-3z|am1:M7 13.5h22.5l-4 13h-22z|am:M3.5 26.5v-19h9l3 3h12v3M7 13.5h22.5l-4 13h-22z";
  var PESSOA = function (x, y, k) { var c = k ? k + "1" : "b", l = k || "n"; return c + ":M" + (x - 6) + " " + (y + 14) + "v-3c0-4 2.5-6 6-6s6 2 6 6v3z|" + l + ":M" + (x - 6) + " " + (y + 14) + "v-3c0-4 2.5-6 6-6s6 2 6 6v3z|" + (k ? k + "2" : "a") + ":c " + x + " " + y + " 3.8|" + l + ":c " + x + " " + y + " 3.8"; };
  var ETQ = function (x, y, k) { return k + "2:M" + x + " " + y + "h9l4 3.5-4 3.5h-9z|" + k + ":M" + x + " " + y + "h9l4 3.5-4 3.5h-9z|" + k + "1:c " + (x + 9) + " " + (y + 3.5) + " 1.2"; };
  var PIL = function (P, x, y, z, h, t) { return cx(P, x - .7, y - .7, z, 1.4, 1.4, h, t); };
  var ENG = "b:M14.3 8.5h3.4l.6 2.6 2.2 1 2.4-1.4 2.4 2.4-1.4 2.4 1 2.2 2.6.6v3.4l-2.6.6-1 2.2 1.4 2.4-2.4 2.4-2.4-1.4-2.2 1-.6 2.6h-3.4l-.6-2.6-2.2-1-2.4 1.4-2.4-2.4 1.4-2.4-1-2.2-2.6-.6v-3.4l2.6-.6 1-2.2-1.4-2.4 2.4-2.4 2.4 1.4 2.2-1z|n:M14.3 8.5h3.4l.6 2.6 2.2 1 2.4-1.4 2.4 2.4-1.4 2.4 1 2.2 2.6.6v3.4l-2.6.6-1 2.2 1.4 2.4-2.4 2.4-2.4-1.4-2.2 1-.6 2.6h-3.4l-.6-2.6-2.2-1-2.4 1.4-2.4-2.4 1.4-2.4-1-2.2-2.6-.6v-3.4l2.6-.6 1-2.2-1.4-2.4 2.4-2.4 2.4 1.4 2.2-1z|w:c 16 19.7 4|n:c 16 19.7 4";
  var CALC = "b:M6.5 3.5h17v25h-17z|n:M6.5 3.5h17v25h-17z|az2:M9.5 6.5h11v5h-11z|az:M9.5 6.5h11v5h-11z|w:M9.5 14.5h3v3h-3zM13.5 14.5h3v3h-3zM17.5 14.5h3v3h-3zM9.5 18.5h3v3h-3zM13.5 18.5h3v3h-3zM9.5 22.5h3v3h-3zM13.5 22.5h3v3h-3z|n:M9.5 14.5h3v3h-3zM13.5 14.5h3v3h-3zM17.5 14.5h3v3h-3zM9.5 18.5h3v3h-3zM13.5 18.5h3v3h-3zM9.5 22.5h3v3h-3zM13.5 22.5h3v3h-3z|am1:M17.5 18.5h3v7h-3z|am:M17.5 18.5h3v7h-3z";
  function grafico(k) { return "w:M4.5 4.5h23v23h-23z|n:M4.5 4.5v23h23|b:M8.5 18.5h4v9h-4z|a:M14.5 13.5h4v14h-4z|" + k + "1:M20.5 8.5h4v19h-4z|n:M8.5 27.5v-9h4v9M14.5 27.5v-14h4v14|" + k + ":M20.5 27.5v-19h4v19"; }

  var G = {
    /* ================= ARQUITETURA */
    parede: j(cx(A, -3.6, -0.8, -1.8, 7.2, 1.6, 4.4, ["az1", "a", "c"]), lin(A, "nt", [-3.6, .8, -.3], [3.6, .8, -.3]), lin(A, "nt", [-3.6, .8, 1.2], [3.6, .8, 1.2]), lin(A, "nt", [-1.2, .8, -1.8], [-1.2, .8, -.3]), lin(A, "nt", [1.4, .8, -1.8], [1.4, .8, -.3]), lin(A, "nt", [0, .8, -.3], [0, .8, 1.2]), lin(A, "nt", [-1.2, .8, 1.2], [-1.2, .8, 2.6]), lin(A, "nt", [1.4, .8, 1.2], [1.4, .8, 2.6])),
    laje: j(cx(iso(16, 15, 3.2), -2.1, -2.1, -.9, 4.2, 4.2, 1, ["az2", "b", "c"]), "az:M" + iso(16, 15, 3.2)(-.7, -2.1, .1) + "L" + iso(16, 15, 3.2)(-.7, 2.1, .1) + "M" + iso(16, 15, 3.2)(.7, -2.1, .1) + "L" + iso(16, 15, 3.2)(.7, 2.1, .1) + "M" + iso(16, 15, 3.2)(-2.1, -.7, .1) + "L" + iso(16, 15, 3.2)(2.1, -.7, .1) + "M" + iso(16, 15, 3.2)(-2.1, .7, .1) + "L" + iso(16, 15, 3.2)(2.1, .7, .1)),
    tiposParede: j(cx(A, -2.9, -2.4, -1.6, 5.6, 1.2, 4, ["ma1", "ma2", "ma3"]), cx(A, -2.9, -1.2, -1.6, 5.6, 1.7, 3.2, N), cx(A, -2.9, .5, -1.6, 5.6, .9, 2.4, T("az"))),
    niveis: j(plano(iso(13.5, 24, 1.6), -4, -4, 0, 8, 8, "b"), plano(iso(13.5, 17.5, 1.6), -4, -4, 0, 8, 8, "a"), plano(iso(13.5, 11, 1.6), -4, -4, 0, 8, 8, "az2", "az"), "az1:M27.5 10.5l3.5-5h-7z|az:M27.5 10.5l3.5-5h-7zM24 5.5h7"),
    eixo: "nd:M10.5 11v19M21.5 11v19M3 20.5h27|w:c 10.5 6.5 4.5;c 21.5 6.5 4.5|az:c 10.5 6.5 4.5;c 21.5 6.5 4.5|az:M10.5 4.5v4M9.3 5.5l1.2-1M20.2 5.3c.6-1 2.6-.9 2.6.4 0 1-2.6 2-2.6 3h2.8|s:M8.5 18.5h4v4h-4zM19.5 18.5h4v4h-4z|n:M8.5 18.5h4v4h-4zM19.5 18.5h4v4h-4z",
    escada: j(degraus(iso(8.5, 21, 3.6), "az", 4, -1.4, 2.8, 0)),
    escadaU: (function () { var P = iso(10.5, 22, 2.7), o = [], i; for (i = 0; i < 3; i++) o.push(cx(P, i, -2.6, 0, 1, 1.9, 5.4 - i * .9, ["az1", "a", "c"])); o.push(cx(P, 3, -2.6, 0, 1.5, 4.1, 2.7, ["az2", "a", "c"])); for (i = 0; i < 3; i++) o.splice(3 + i, 0, ""); o = o.filter(function (x) { return x; }); var f = []; for (i = 0; i < 3; i++) f.push(cx(P, i, -.4, 0, 1, 1.9, (i + 1) * .7, ["az1", "a", "c"])); return j(o.slice(0, 3).join("|"), o[3], f.reverse().join("|")); })(),
    porta: "b:M4.5 3.5h16v26h-16z|w:M7.5 6.5h10v23h-10z|n:M4.5 29.5v-26h16v26h-3v-23h-10v23z|az1:M7.5 6.5l11 4v20l-11-1z|az:M7.5 6.5l11 4v20l-11-1z|az2:M9.5 10l7 2.5v6l-7-1.6zM9.5 19l7 1.6v6.2l-7-1z|am1:c 16.8 20.4 1|azd:M27.5 29.5a16 16 0 0 0-5-11.5|n:M2 29.5h28",
    janela: "b:M3.5 5.5h25v21h-25z|n:M3.5 5.5h25v21h-25z|pe2:M6.5 8.5h8.5v15H6.5zM17 8.5h8.5v15H17z|pe:M6.5 8.5h8.5v15H6.5zM17 8.5h8.5v15H17z|wl:M8.5 16l5-5.5M8.5 19.5l5-5.5M19 16l5-5.5M19 19.5l5-5.5|a:M1.5 26.5h29v3h-29z|n:M1.5 26.5h29v3h-29z",
    ambiente: j(sala(iso(16, 16, 2.2), "am1", "am"), "w:M12.5 18.5h7v4h-7z|am:M12.5 18.5h7v4h-7zM14 20.5h4"),
    gerarAmbientes: j(sala(iso(13.5, 14, 1.85), "am1", "am"), BRILHO),
    demolir: j(cx(A, -3.6, -.8, -1.8, 3.2, 1.6, 4.4, N), "vmd:" + pol(A, [[-.4, .8, -1.8], [3.6, .8, -1.8], [3.6, .8, 2.6], [-.4, .8, 2.6]]) + "M" + A(-.4, -.8, 2.6) + "L" + A(3.6, -.8, 2.6) + "L" + A(3.6, .8, 2.6), "b:M" + A(-.4, .8, 2.6) + "l2.5 3-2 3 3 2.5-2 3.5z", XIS),
    /* ================= HIDRO */
    tee: j(tuboV(12.5, 14, 29, "az"), tuboH(8.5, 4, 29, "az"), anel(2.5, 6.5, 4, 12), anel(26.5, 6.5, 4, 12), anel(10.5, 26.5, 12, 4)),
    tubo: j("az1:M2 6.5h11a14 14 0 0 1 14 14v8.5h-8v-8.5a6 6 0 0 0-6-6H2z|az2:M2 6.5h11a14 14 0 0 1 14 14v8.5h-2.6v-8.5a11.4 11.4 0 0 0-11.4-11.4H2z|az:M2 6.5h11a14 14 0 0 1 14 14v8.5M2 14.5h11a6 6 0 0 1 6 6v8.5", anel(1.5, 4.5, 4, 12), anel(17, 26.5, 12, 4)),
    tracarAuto: j("nt:M3.5 3.5h22v20h-22z|az1:M3 8.5h8v7h9v4h-13v-7h-4z|az:M3 8.5h8v7h9v4h-13v-7h-4z", anel(1.5, 7, 3, 7), BRILHO),
    pia: "a:M2.5 15.5h27v3h-27z|b:M4.5 18.5h23l-2.5 8h-18z|n:M2.5 15.5h27v3h-27zM4.5 18.5h23l-2.5 8h-18z|c:M13.5 26.5h5v4h-5z|n:M13.5 26.5h5v4h-5z|c:M8.5 15.5v-8a4 4 0 0 1 8 0v1.5h-2.6v-1.5a1.4 1.4 0 0 0-2.8 0v8z|n:M8.5 15.5v-8a4 4 0 0 1 8 0v1.5h-2.6v-1.5a1.4 1.4 0 0 0-2.8 0v8z|pe1:M21.5 3.5c2 2.8 3.2 4.4 3.2 6a3.2 3.2 0 0 1-6.4 0c0-1.6 1.2-3.2 3.2-6z|pe:M21.5 3.5c2 2.8 3.2 4.4 3.2 6a3.2 3.2 0 0 1-6.4 0c0-1.6 1.2-3.2 3.2-6z",
    auditar: j(prancheta("vd1:M10 12.2l1.4 1.6 2.6-3.2-.8-.7-1.8 2.2-.7-.7zM10 17.7l1.4 1.6 2.6-3.2-.8-.7-1.8 2.2-.7-.7z|nt:M15.5 12.5h4.5M15.5 18h4.5M11 23.5h7"), VISTO),
    desconexao: j(tuboH(12, 1.5, 11, "az"), tuboH(12, 21, 30.5, "az"), anel(9.5, 10, 4, 12), anel(18.5, 10, 4, 12), "vm:M16 3v5M11 4.5l2.5 4M21 4.5l-2.5 4M16 29v-5M11 27.5l2.5-4M21 27.5l-2.5-4"),
    alvo: j(papel(2.5, 4.5, 20, 22), "nt:M5.5 8.5h14M5.5 12.5h14M9.5 4.5v22", LUPA, "az1:M18 18h5v3h-5z|az:M18 18h5v3h-5z"),
    /* ================= ELÉTRICA */
    eletroduto: j("b:M2 20.5h9a5 5 0 0 0 5-5v-12h7v12a12 12 0 0 1-12 12H2z|a:M2 20.5h9a5 5 0 0 0 5-5v-12h2.4v12a7.4 7.4 0 0 1-7.4 7.4H2z|n:M2 20.5h9a5 5 0 0 0 5-5v-12h7v12a12 12 0 0 1-12 12H2z", anel(14, 2, 11, 3.5), RAIO),
    eletrocalha: (function () { var P = iso(16, 17, 2.6); return j(cx(P, -4, -1.8, -1.2, 8, .3, 2, N), cx(P, -4, -1.6, -1.2, 8, 3.2, .3, ["a", "b", "c"]), lin(P, "vm", [-4, -.8, -.7], [4, -.8, -.7]), lin(P, "az", [-4, 0, -.7], [4, 0, -.7]), lin(P, "vd", [-4, .8, -.7], [4, .8, -.7]), cx(P, -4, 1.5, -1.2, 8, .3, 2, ["am1", "a", "c"])); })(),
    raio: j(PLANTA, RAIO),
    pontos: j("w:M3.5 5.5h25v21h-25z|n:M3.5 5.5h25v21h-25zM15.5 5.5v9M3.5 18.5h8|am1:c 9 11.5 2.6;c 22 10.5 2.6;c 8.5 23 2|am:c 9 11.5 2.6;c 22 10.5 2.6;c 8.5 23 2", BRILHO),
    quadro: "b:M4.5 2.5h23v27h-23z|w:M7.5 5.5h17v21h-17z|n:M4.5 2.5h23v27h-23zM7.5 5.5h17v21h-17z|a:M9.5 8.5h4v7h-4zM14.5 8.5h4v7h-4zM19.5 8.5h3v7h-3zM9.5 18.5h4v6h-4zM14.5 18.5h4v6h-4zM19.5 18.5h3v6h-3z|n:M9.5 8.5h4v7h-4zM14.5 8.5h4v7h-4zM19.5 8.5h3v7h-3zM9.5 18.5h4v6h-4zM14.5 18.5h4v6h-4zM19.5 18.5h3v6h-3z|am1:M10.5 9.5h2v3h-2zM15.5 9.5h2v3h-2zM20 9.5h2v3h-2zM10.5 19.5h2v2.5h-2zM20 19.5h2v2.5h-2z|vm1:M15.5 21.5h2v2.5h-2z",
    checklist: j(prancheta("nt:M11 12.5h8M11 16.5h8M11 20.5h5"), VISTO),
    circAuditar: j(prancheta("am1:M16 10.5l-4.5 6h3l-1.5 5 5.5-7h-3.2z|am:M16 10.5l-4.5 6h3l-1.5 5 5.5-7h-3.2z"), VISTO),
    docEletrico: j("b:M9.5 2.5h17v22h-17z|n:M9.5 2.5h17v22h-17z", folha(4.5, 5.5, 17, 24), linhas(7.5, 12.5, 11, 5), RAIO),
    pranchaEletrica: j(papel(2.5, 5.5, 27, 20), "nt:M5.5 8.5h21v14h-21z|a:M19.5 17.5h7v5h-7z|n:M19.5 17.5h7v5h-7z|az:M8 12.5h7v6h-5v-3", RAIO),
    fiacao: "vm:M3 7.5h7c6 0 5 5 11 5h2M3 6.5h7c6 0 5 5 11 5h2|az:M3 15.5h20M3 16.5h20|vd:M3 24.5h7c6 0 5-5 11-5h2M3 25.5h7c6 0 5-5 11-5h2|b:M23 8.5h7v15h-7z|n:M23 8.5h7v15h-7z|am1:c 26.5 12 1.4;c 26.5 16 1.4;c 26.5 20 1.4",
    /* ================= ANOTAR */
    medir: "am1:M3.5 9.5a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v13h-20z|am:M3.5 9.5a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v13h-20z|w:c 13.5 12.5 5|am:c 13.5 12.5 5|c:c 13.5 12.5 1.8|w:M13.5 22.5h17v5h-17z|n:M13.5 22.5h17v5h-17zM16.5 22.5v2.5M19.5 22.5v2M22.5 22.5v2.5M25.5 22.5v2M28.5 22.5v2.5",
    area: "am2:M4.5 4.5h23v23h-23z|am1:M4.5 4.5h23l-11.5 11.5zM4.5 27.5h23l-11.5-11.5z|am:M4.5 4.5h23v23h-23zM4.5 4.5l23 23M27.5 4.5l-23 23|s:M2.5 2.5h4v4h-4zM25.5 2.5h4v4h-4zM2.5 25.5h4v4h-4zM25.5 25.5h4v4h-4z",
    cotaLinear: j(cx(iso(16, 22, 3), -3.4, -.9, -1, 6.8, 1.8, 1.8, N), "rx:M3 14.5l0-9M29.3 14.5v-9M1.5 7.5h29M1 9.5l4-4M27.3 9.5l4-4|rx2:M11.5 4.5h9v6h-9z|rx:M11.5 4.5h9v6h-9zM14 7.5h4"),
    cotaSelecao: j("nd:M3.5 12.5h22v16h-22z|b:M7.5 16.5h14v8h-14z|n:M7.5 16.5h14v8h-14z", "az1:M2 11h3v3h-3zM24 11h3v3h-3zM2 27h3v3h-3zM24 27h3v3h-3z", cota(7.5, 21.5, 6, "rx")),
    ajustes: j(cota(5.5, 26.5, 6, "rx"), "n:M4 16.5h24M4 22.5h24M4 28.5h24|b:M8.5 14.5h4v4h-4zM19.5 20.5h4v4h-4zM12.5 26.5h4v4h-4z|n:M8.5 14.5h4v4h-4zM19.5 20.5h4v4h-4zM12.5 26.5h4v4h-4z"),
    texto: "rx1:M8.5 25.5l6.5-19h3l6.5 19h-3.6l-1.5-4.7h-6l-1.5 4.7zM14.3 17.8h4.4l-2.2-6.8z|rx:M8.5 25.5l6.5-19h3l6.5 19h-3.6l-1.5-4.7h-6l-1.5 4.7zM14.3 17.8h4.4l-2.2-6.8z|n:M3 29.5h26|nd:M3.5 3.5h25.5",
    nota: j(cx(iso(13, 22, 2.7), -3.4, -.8, -1.2, 6.8, 1.6, 3, N), "rx:M14 21.5l5-9h2|rx1:c 14 21.5 1.6|rx2:M17.5 3.5h13v9h-13z|rx:M17.5 3.5h13v9h-13zM20.5 6.5h7M20.5 9.5h4"),
    etiqueta: j(ETQ(12.5, 2.5, "rx"), ETQ(16.5, 12.5, "rx"), ETQ(12.5, 22.5, "rx"), "n:M12.5 6h-6.5v20h6.5M6 16h10.5|s:c 6 6 1.8;c 6 16 1.8;c 6 26 1.8"),
    /* ================= VISTA E EXIBIR */
    camadas: pilha("az", 3),
    modelosVista: j("b:M9.5 2.5h20v16h-20z|n:M9.5 2.5h20v16h-20z|a:M6.5 6.5h20v16h-20z|n:M6.5 6.5h20v16h-20z", papel(3.5, 10.5, 20, 16), "s:M6.5 13.5h14v2h-6v8h-2v-8h-6z|rx1:M19 20l9 0v9h-9z|rx:M19 20h9v9h-9z|wl:M21 23h5M21 26h3"),
    olho: j("w:M2.5 5.5h21v17h-21z|n:M2.5 5.5h21v17h-21z|az1:M4.5 7.5h5v4h-5z|am1:M4.5 12.5h5v4h-5z|vd1:M4.5 17.5h5v3h-5z|nt:M11.5 9.5h9M11.5 14.5h9M11.5 19h5", "w:M11.5 24c2.5-4 6-6 9.5-6s7 2 9.5 6c-2.5 4-6 6-9.5 6s-7-2-9.5-6z|n:M11.5 24c2.5-4 6-6 9.5-6s7 2 9.5 6c-2.5 4-6 6-9.5 6s-7-2-9.5-6z|vd1:c 21 24 3.6|vd:c 21 24 3.6|wf:c 22 23 1.1"),
    apresentar: j(MONITOR, "vd1:M12.5 9.5l8.5 5-8.5 5z|vd:M12.5 9.5l8.5 5-8.5 5z"),
    camera: "b:M2.5 9.5h6l2.5-4h10l2.5 4h6v17h-27z|a:M2.5 9.5h27v4h-27z|n:M2.5 9.5h6l2.5-4h10l2.5 4h6v17h-27zM2.5 13.5h27|c:c 16 18 6.5|n:c 16 18 6.5|pe1:c 16 18 4.2|pe:c 16 18 4.2|wf:c 14.5 16.5 1.3|am1:M24.5 10.5h3v2h-3z",
    vista3d: casa(iso(16, 17, 2.5), "az"),
    planta: PLANTA + "|az1:M8.5 10.5h7v4h-7z|azd:M23.5 15.5a6 6 0 0 0-6 6",
    casa: "b:M6.5 14.5l9.5-9 9.5 9v14h-19z|n:M6.5 14.5v14h19v-14|az1:M16 2.5l14 13-2.2 2.2-11.8-11-11.8 11-2.2-2.2z|az:M16 2.5l14 13-2.2 2.2-11.8-11-11.8 11-2.2-2.2z|w:M13.5 19.5h5v9h-5z|n:M13.5 19.5h5v9h-5z",
    orbita: j(cx(iso(16, 16.5, 2.6), -1.9, -1.9, -1.9, 3.8, 3.8, 3.8, N), "az:M4 10.5c-3 3-2 7 2.5 10 6 4 15 4.5 20 1.5M28 21.5c3-3.5 1.5-7.5-3-10.5|az1:M24.5 18.5l5 2.5-4.5 4z"),
    pincel: "ma1:M27.5 2.5l2 2-13 14.5-3.5-3.5z|ma:M27.5 2.5l2 2-13 14.5-3.5-3.5z|b:M13 15.5l3.5 3.5-2.5 2.5-3.5-3.5z|n:M13 15.5l3.5 3.5-2.5 2.5-3.5-3.5z|az1:M10.5 18l3.5 3.5c0 5-4 8-11.5 8 3-2 2-4 3-7 .8-2.6 2.6-4 5-4.5z|az:M10.5 18l3.5 3.5c0 5-4 8-11.5 8 3-2 2-4 3-7 .8-2.6 2.6-4 5-4.5z",
    corte: j(cx(iso(16, 17, 2.8), -3, -2.4, -2, 6, 2.4, 4.4, N), "az2:" + pol(iso(16, 17, 2.8), [[-4, .3, -2.8], [4, .3, -2.8], [4, .3, 3.2], [-4, .3, 3.2]]) + "|az:" + pol(iso(16, 17, 2.8), [[-4, .3, -2.8], [4, .3, -2.8], [4, .3, 3.2], [-4, .3, 3.2]]) + "|az1:M5 27l2.5-5 2.5 5zM25 30.5l2.5-5 2.5 5z"),
    /* ================= GERENCIAR */
    parametros: j(CUBOP, "w:M17.5 17.5h13v13h-13z|az:M17.5 17.5h13v13h-13z|n:M20 21.5h8M20 25h8M20 28.5h8|az1:M21 20h2.5v3H21zM25 23.5h2.5v3H25zM22 27h2.5v3H22z"),
    familiaNova: j(CUBOP, MAIS),
    pessoas: j(PESSOA(21.5, 9, ""), PESSOA(11.5, 13, "pe"), "vd1:c 26.5 25.5 4|wl:M24.5 25.5l1.5 1.8 2.7-3.3"),
    fases: j(cx(iso(16, 22.5, 2.6), -2.4, -2.4, -1, 4.8, 4.8, 2, N), cx(iso(16, 16, 2.6), -2.4, -2.4, -1, 4.8, 4.8, 2, T("am")), cx(iso(16, 9.5, 2.6), -2.4, -2.4, -1, 4.8, 4.8, 2, T("vd"))),
    filtro: "a:M4.5 4.5h23v3l-8.5 9.5v11l-6-3.5v-7.5l-8.5-9.5z|b:M16 17v-9.5h11.5l-8.5 9.5v11l-3-1.8z|n:M4.5 4.5h23v3l-8.5 9.5v11l-6-3.5v-7.5l-8.5-9.5zM4.5 7.5h23|rx1:c 10 11.5 1.6;c 15 11 1.6;c 20.5 11.5 1.6",
    opcoesProjeto: j(cx(iso(10, 13, 2), -2, -2, -2, 4, 4, 4, N), cx(iso(22.5, 20.5, 2.2), -2, -2, -2, 4, 4, 4, T("rx")), "n:M16 6.5h7v5M9 21v5h6|s:M20.8 10.5h4.4l-2.2 3.5zM14 23.8v4.4l3.5-2.2z"),
    buscar: j(papel(2.5, 3.5, 19, 24), linhas(5.5, 8.5, 13, 5), LUPA),
    selecionarId: j(cx(iso(12, 13, 2.5), -2.3, -2.3, -2.3, 4.6, 4.6, 4.6, N), "w:c 21.5 20.5 6.5|az:c 21.5 20.5 6.5|s:M26 26.8l1.8-1.8 3.7 3.7-1.8 1.8z|n:M26 26.8l1.8-1.8 3.7 3.7-1.8 1.8z|az:M18.5 17.5v6M21.5 17.5v6h1c3 0 3-6 0-6z"),
    localizarSubstituir: j(papel(2.5, 3.5, 17, 11), "az:M5.5 11.5l2.5-5.5 2.5 5.5M6.5 9.5h3|nt:M12.5 7.5h5M12.5 10.5h5", papel(12.5, 17.5, 17, 11), "vd:M15.5 25.5v-5.5h2.5a1.4 1.4 0 0 1 0 2.7h-2.5M18 22.7a1.4 1.4 0 0 1 0 2.8h-2.5|nt:M22.5 21.5h5M22.5 24.5h5", "pe:M24.5 6.5h2.5v6.5M7.5 25.5h-2.5v-6.5|pe1:M24 12.5h6l-3 4zM2 19.5h6l-3-4z"),
    estilosLinha: "n:M3 5.5h26M3 6.5h26M3 7.5h26|n:M3 13.5h16|nd:M3 19.5h13|n:M3 25.5h3M8 25.5h1M11 25.5h3|az1:M27.8 10.5l3 3-11.5 12-4 1 1-4z|az:M27.8 10.5l3 3-11.5 12-4 1 1-4zM25.5 13l3 3",
    estruturaDesenhada: j(papel(2.5, 2.5, 27, 27), "nt:M2.5 8.5h27M2.5 14.5h27M2.5 20.5h27M2.5 26.5h27M8.5 2.5v27M14.5 2.5v27M20.5 2.5v27M26.5 2.5v27|az:M5 23.5h22M5 23.5l5.5-13h11l5.5 13M10.5 10.5l5.5 13 5.5-13|az1:c 5 23.5 2;c 27 23.5 2;c 10.5 10.5 2;c 21.5 10.5 2;c 16 23.5 2"),
    estoque: j(cx(iso(10.5, 22, 2.4), -1.9, -1.9, -1.8, 3.8, 3.8, 3.2, T("ma")), cx(iso(22, 22, 2.4), -1.9, -1.9, -1.8, 3.8, 3.8, 3.2, N), cx(iso(16.2, 11, 2.4), -1.9, -1.9, -1.8, 3.8, 3.8, 3.2, N)),
    /* ================= ARQUIVO */
    obra: j(casa(iso(14, 15.5, 2.2), "ma"), MAIS),
    abrir: PASTA,
    pasta: "am3:M3.5 6.5h9l3 3h13v4h-25z|am1:M3.5 11.5h25v15h-25z|am:M3.5 26.5v-20h9l3 3h13v17zM3.5 11.5h25",
    importar: j(folha(4.5, 2.5, 18, 26), linhas(7.5, 9.5, 11, 3), seta("pe", 13.5, 19.5, "dir")),
    exportar: j(folha(4.5, 2.5, 18, 26), linhas(7.5, 9.5, 11, 3), seta("vd", 15.5, 19.5, "dir")),
    baixar: j("b:M4.5 19.5h6l2 3h7l2-3h6v9h-23z|n:M4.5 19.5h6l2 3h7l2-3h6v9h-23z", seta("pe", 13.5, 3.5, "baixo")),
    enviar: j("b:M4.5 19.5h6l2 3h7l2-3h6v9h-23z|n:M4.5 19.5h6l2 3h7l2-3h6v9h-23z", seta("vd", 13.5, 18, "cima")),
    gerarDeDesenho: j(papel(2.5, 12.5, 17, 16), "az:M5.5 15.5h11v10h-11zM11 15.5v10", "pe:M9 9.5c1-4 4-6 8-5.5|pe1:M16 1.5l4.5 2.7-4.5 2.8z", cx(iso(24, 17, 1.9), -2, -2, -2.2, 4, 4, 5, T("az"))),
    /* ================= MODIFICAR */
    desSelecionarParedes: "az1:M7.5 3.5l17 15h-8l4.5 9-4 2-4.5-9-5 5.5z|az:M7.5 3.5l17 15h-8l4.5 9-4 2-4.5-9-5 5.5z",
    caixaSel: j("nd:M3.5 3.5h22v22h-22z|az2:M3.5 3.5h22v22h-22z|b:M7.5 8.5h9v7h-9z|n:M7.5 8.5h9v7h-9z", "az1:M16.5 14.5l14 10h-6.5l-4 5.5z|az:M16.5 14.5l14 10h-6.5l-4 5.5z"),
    similar: j(cx(iso(11, 12, 2.3), -2, -2, -2, 4, 4, 4, N), cx(iso(21, 21, 2.3), -2, -2, -2, 4, 4, 4, T("az"))),
    criarGrupo: j("azd:M3.5 3.5h25v25h-25z", cx(iso(11.5, 13, 1.9), -2, -2, -2, 4, 4, 4, N), cx(iso(20.5, 20, 1.9), -2, -2, -2, 4, 4, 4, N), "az1:M2 2h3v3h-3zM27 2h3v3h-3zM2 27h3v3h-3zM27 27h3v3h-3z"),
    /* ================= COBERTURA */
    telhado: casa(iso(16, 17, 2.5), "ma"),
    telhadoAuto: j(casa(iso(13.5, 15.5, 2.1), "ma"), BRILHO),
    telhadoAmbientes: j(plano(iso(16, 23, 2.05), -3.6, -3.6, 0, 7.2, 7.2, "am2", "am"), "ma1:" + pol(iso(16, 14, 2.05), [[-3, 3, 0], [3, 3, 0], [3, 0, 2.8], [-3, 0, 2.8]]) + "|ma3:" + pol(iso(16, 14, 2.05), [[3, -3, 0], [3, 3, 0], [3, 0, 2.8]]) + "|ma:" + pol(iso(16, 14, 2.05), [[-3, 3, 0], [3, 3, 0], [3, 0, 2.8], [-3, 0, 2.8]]) + pol(iso(16, 14, 2.05), [[3, -3, 0], [3, 3, 0], [3, 0, 2.8]])),
    estrutura: j("b:M4.5 24.5h23v4h-23z|n:M4.5 24.5h23v4h-23z|ma1:M1.5 21.5l14.5-14 14.5 14v3H1.5zM7 21.5h18l-9-8.7z|ma:M1.5 21.5l14.5-14 14.5 14v3H1.5zM7 21.5h18l-9-8.7zM16 12.8v8.7"),
    tesoura: "ma1:M1.5 24.5l14.5-17 14.5 17zM6.5 22h19l-9.5-11.2z|ma:M1.5 24.5l14.5-17 14.5 17zM6.5 22h19l-9.5-11.2z|ma:M16 11v11M10.8 17l2.7 5M21.2 17l-2.7 5|b:M1.5 24.5h6v4h-6zM24.5 24.5h6v4h-6z|n:M1.5 24.5h6v4h-6zM24.5 24.5h6v4h-6z",
    telha: (function () {   /* pano inclinado de telhas: canais alternados e as fiadas */
      var P = iso(16, 15.5, 2.05), o = [], i, q = function (x, w, y, h) { var z = function (v) { return 1.6 - (v + 3.6) * 0.45; }; return pol(P, [[x, y, z(y)], [x + w, y, z(y)], [x + w, y + h, z(y + h)], [x, y + h, z(y + h)]]); };
      for (i = 0; i < 6; i++) o.push((i % 2 ? "ma1:" : "ma2:") + q(-3.6 + i * 1.2, 1.2, -3.6, 7.2));
      return o.join("|") + "|ma:" + q(-3.6, 7.2, -3.6, 2.4) + q(-3.6, 7.2, -1.2, 2.4) + q(-3.6, 7.2, 1.2, 2.4) + q(-3.6, 2.4, -3.6, 7.2) + q(-1.2, 2.4, -3.6, 7.2) + q(1.2, 2.4, -3.6, 7.2);
    })(),
    calha: j("ma1:M2.5 3.5h9l10 8h-9z|ma:M2.5 3.5h9l10 8h-9z", "a:M12.5 13.5h16v3a8 8 0 0 1-16 0z|b:M20.5 13.5h8v3a8 8 0 0 1-8 8z|n:M12.5 13.5h16v3a8 8 0 0 1-16 0zM10.5 13.5h20|pe2:M14.5 16.5h12a6 6 0 0 1-12 0z|pe:M14.5 16.5h12a6 6 0 0 1-12 0z|pe1:M20.5 25c1.4 2 2 2.7 2 3.7a2 2 0 0 1-4 0c0-1 .6-1.7 2-3.7z"),
    calculadora: CALC,
    contorno: "nt:M2.5 9.5h27M2.5 22.5h27M9.5 2.5v27M22.5 2.5v27|ma2:M6.5 6.5h12v7h7v12h-19z|ma:M6.5 6.5h12v7h7v12h-19z|az1:M5 5h3v3H5zM17 5h3v3h-3zM17 12h3v3h-3zM24 12h3v3h-3zM24 24h3v3h-3zM5 24h3v3H5z",
    ajustarParedes: j("ma1:M2.5 13.5l13.5-10 13.5 10v3l-13.5-10-13.5 10z|ma:M2.5 13.5l13.5-10 13.5 10v3l-13.5-10-13.5 10z|b:M6.5 21.5h5v8h-5zM20.5 21.5h5v8h-5z|n:M6.5 21.5h5v8h-5zM20.5 21.5h5v8h-5z|az1:M9 14l3.5 4.5h-2v3h-3v-3h-2zM23 14l3.5 4.5h-2v3h-3v-3h-2z|az:M9 14l3.5 4.5h-2v3h-3v-3h-2zM23 14l3.5 4.5h-2v3h-3v-3h-2z"),
    /* ================= ALVENARIA, ESTRUTURA E METÁLICA */
    conferirModulacao: j(cx(iso(12.5, 14, 2.5), -3.2, -.9, -2.4, 6.4, 1.8, 2, ["ma2", "ma1", "ma3"]), cx(iso(12.5, 14, 2.5), -1.8, -.9, -.4, 5, 1.8, 2, ["ma2", "ma1", "ma3"]), VISTO),
    paredecebola: "ma2:M2.5 5.5h27v21h-27z|ma1:M2.5 5.5h9v7h-9zM20.5 5.5h9v7h-9zM7 12.5h9v7h-9zM16 19.5h9v7h-9z|ma:M2.5 5.5h27v21h-27zM2.5 12.5h27M2.5 19.5h27M11.5 5.5v7M20.5 5.5v7M7 12.5v7M16 12.5v7M25 12.5v7M7.5 19.5v7M16 19.5v7M25 19.5v7",
    elevacoes: j("b:M4.5 10.5h23v16h-23z|n:M4.5 10.5h23v16h-23z|az1:M2.5 10.5l5-6h17l5 6z|az:M2.5 10.5l5-6h17l5 6z|pe2:M7.5 14.5h6v5h-6zM18.5 14.5h6v5h-6z|pe:M7.5 14.5h6v5h-6zM18.5 14.5h6v5h-6z|w:M14.5 19.5h3v7h-3z|n:M14.5 19.5h3v7h-3zM1.5 26.5h29"),
    bloco: (function () { var P = iso(16, 16, 3.1); return j(cx(P, -3, -1.6, -1.8, 6, 3.2, 3.4, T("ma")), "ma3:" + pol(P, [[-2.4, -.9, 1.6], [-.3, -.9, 1.6], [-.3, .9, 1.6], [-2.4, .9, 1.6]]) + pol(P, [[.4, -.9, 1.6], [2.5, -.9, 1.6], [2.5, .9, 1.6], [.4, .9, 1.6]]) + "|ma:" + pol(P, [[-2.4, -.9, 1.6], [-.3, -.9, 1.6], [-.3, .9, 1.6], [-2.4, .9, 1.6]]) + pol(P, [[.4, -.9, 1.6], [2.5, -.9, 1.6], [2.5, .9, 1.6], [.4, .9, 1.6]])); })(),
    prancha: j(papel(2.5, 5.5, 27, 21), "nt:M5.5 8.5h21v15h-21z|az:M8.5 11.5h9v8h-9zM13 11.5v4.5h4.5|a:M19.5 18.5h7v5h-7z|n:M19.5 18.5h7v5h-7z"),
    pilar: j(cx(iso(16, 22.5, 2.8), -2.4, -2.4, -.6, 4.8, 4.8, .9, N), cx(iso(16, 22.5, 2.8), -1, -1, .3, 2, 2, 6, T("az"))),
    viga: j(PIL(iso(16, 17.5, 3), -3, 0, -2.4, 4, N), PIL(iso(16, 17.5, 3), 3, 0, -2.4, 4, N), cx(iso(16, 17.5, 3), -4, -.8, 1.6, 8, 1.6, 1.5, T("az"))),
    varinha: "s:M4.5 26.5l15.5-15.5 2 2-15.5 15.5z|n:M4.5 26.5l15.5-15.5 2 2-15.5 15.5z|am1:M22.5 3l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5zM10 5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9zM25.5 18l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z|am:M22.5 3l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5zM10 5l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9zM25.5 18l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z",
    concSugerir: j(cx(iso(12.5, 22, 2.6), -2, -2, -.6, 4, 4, .8, N), cx(iso(12.5, 22, 2.6), -.9, -.9, .2, 1.8, 1.8, 5.6, T("az")), BRILHO),
    prelancar: j(papel(2.5, 4.5, 27, 23), "nt:M8.5 4.5v23M23.5 4.5v23M2.5 9.5h27M2.5 22.5h27|az1:M6 7h5v5H6zM21 7h5v5h-5zM6 20h5v5H6zM21 20h5v5h-5z|az:M6 7h5v5H6zM21 7h5v5h-5zM6 20h5v5H6zM21 20h5v5h-5zM11 8.5h10M11 10.5h10M11 21.5h10M11 23.5h10"),
    projetoEstrutural: (function () { var P = iso(16, 19, 1.85), o = [], k = [[-3, -3], [3, -3], [-3, 3], [3, 3]], i; for (i = 0; i < 4; i++) o.push(PIL(P, k[i][0], k[i][1], -2, 4.4, N)); return j(o.join("|"), cx(P, -4, -4, 2.4, 8, 8, 1.2, T("az"))); })(),
    portico: "az1:M3.5 29.5v-16l12.5-9 12.5 9v16h-4v-13.8l-8.5-6.2-8.5 6.2v13.8z|az:M3.5 29.5v-16l12.5-9 12.5 9v16h-4v-13.8l-8.5-6.2-8.5 6.2v13.8z|n:M1 29.5h30|b:M2.5 27.5h6v2h-6zM23.5 27.5h6v2h-6z|n:M2.5 27.5h6v2h-6zM23.5 27.5h6v2h-6z",
    grafico: grafico("az"),
    desenhoFabricacao: j(papel(2.5, 5.5, 27, 21), "az1:M6.5 13.5h19v2h-8.5v4h8.5v2h-19v-2h8.5v-4h-8.5z|az:M6.5 13.5h19v2h-8.5v4h8.5v2h-19v-2h8.5v-4h-8.5z", "rx:M6.5 10h19M6.5 8.5v3M25.5 8.5v3"),
    numerar: j(cx(iso(11.5, 20, 2.6), -3, -.8, -1.2, 6, 1.6, 2.4, N), "rx2:c 23 9.5 6.5|rx:c 23 9.5 6.5M17.5 13l-5 5|rx:M21.5 7.5l2-1.5v7M21.5 13h4"),
    dinheiro: "vd1:M2.5 8.5h27v15h-27z|vd2:M5.5 11.5h21v9h-21z|vd:M2.5 8.5h27v15h-27zM5.5 11.5h21v9h-21z|w:c 16 16 3.4|vd:c 16 16 3.4M16 13.8v4.4M8.5 16h2M21.5 16h2|n:M4.5 26.5h23M6.5 29h19",
    guindaste: "s:M4.5 26.5h13v3h-13z|n:M4.5 26.5h13v3h-13z|am1:M9 4.5h4v22h-4z|am:M9 4.5h4v22h-4zM9 9l4 4-4 4 4 4-4 4|am1:M2.5 6.5h27v3h-27z|am:M2.5 6.5h27v3h-27zM11 2v4.5M11 2l12 4.5M11 2l-7 4.5|n:M25.5 9.5v7|az1:M21.5 16.5h8v6h-8z|az:M21.5 16.5h8v6h-8z",
    /* ================= ACABAMENTOS E MARCENARIA */
    cebola: j(cx(iso(15, 16.2, 2.9), -2.6, -2.8, -1.6, 5.2, 1.4, 4, N), cx(iso(15, 16.2, 2.9), -2.6, -1.4, -1.6, 5.2, .7, 3.2, T("am")), cx(iso(15, 16.2, 2.9), -2.6, -.7, -1.6, 5.2, .7, 2.4, T("pe")), cx(iso(15, 16.2, 2.9), -2.6, 0, -1.6, 5.2, .7, 1.6, T("rx"))),
    paleta: "a:M16 3.5c7.5 0 13.5 5 13.5 11.5 0 4-3 6-6 6h-3c-2 0-2.5 2-1.5 3.5 1 2-.5 4-3 4-7.5 0-13.5-5.5-13.5-12.5s6-12.5 13.5-12.5z|n:M16 3.5c7.5 0 13.5 5 13.5 11.5 0 4-3 6-6 6h-3c-2 0-2.5 2-1.5 3.5 1 2-.5 4-3 4-7.5 0-13.5-5.5-13.5-12.5s6-12.5 13.5-12.5z|vm1:c 10 9.5 2.2|am1:c 17.5 7.5 2.2|vd1:c 24 12 2.2|az1:c 7.5 16.5 2.2|rx1:c 10.5 22.5 2.2",
    paginarPiso: (function () { var P = iso(16, 16, 1.65), o = [], i, k; for (i = 0; i < 3; i++) for (k = 0; k < 3; k++) o.push(plano(P, -4.5 + i * 3, -4.5 + k * 3, 0, 3, 3, (i + k) % 2 ? "az2" : "az1", "az")); return o.join("|"); })(),
    /* a bola de pedras da aba Revestimentos (js/bimrevestui.js) */
    revestimento: "a:M12.5 12.5L7.2 7.2A12.5 12.5 0 0 1 24 6.4L20.5 12z|b:M20.5 12L24 6.4A12.5 12.5 0 0 1 26.8 22.2L21.5 19.5z|c:M21.5 19.5L26.8 22.2A12.5 12.5 0 0 1 9.8 26.8L13.5 21z|ma2:M13.5 21L9.8 26.8A12.5 12.5 0 0 1 7.2 7.2L12.5 12.5z|ma1:M12.5 12.5L20.5 12L21.5 19.5L13.5 21z|n:c 16 16 12.5M12.5 12.5L7.2 7.2M20.5 12L24 6.4M21.5 19.5L26.8 22.2M13.5 21L9.8 26.8|ma:M12.5 12.5L20.5 12L21.5 19.5L13.5 21z",
    azulejo: "a:M3.5 3.5h25v25h-25z|az1:M3.5 3.5h8v8h-8zM20.5 3.5h8v8h-8zM12.5 12h7.5v8h-7.5zM3.5 20.5h8v8h-8zM20.5 20.5h8v8h-8z|az:M3.5 3.5h25v25h-25zM12 3.5v25M20 3.5v25M3.5 12h25M3.5 20h25",
    forro: j(cx(iso(16, 10, 2.15), -3.4, -3.4, -.4, 6.8, 6.8, .7, ["a", "az1", "az3"]), "n:M3.5 12.5v12M28.5 12.5v12M16 19v11|am1:c 16 9.5 1.8"),
    sanca: j("b:M3.5 3.5h25v5h-25z|n:M3.5 3.5h25v5h-25z|a:M3.5 8.5h7v8h9v-4h9v-4z|n:M3.5 8.5v8h11v-4h14v-4|am1:M15.5 13.5h4v2h-4z|am:M17.5 17.5v5M21 16.5l4 4M14 16.5l-4 6M24 14.5l5 1.5"),
    familia: j(cx(iso(10, 11, 2.1), -2, -2, -2, 4, 4, 4, N), cx(iso(22.5, 11, 2.1), -2, -2, -2, 4, 4, 4, T("az")), cx(iso(16.2, 22, 2.1), -2, -2, -2, 4, 4, 4, N)),
    engrenagem: ENG,
    mesa: j(cx(iso(16, 12, 2.5), -3.4, -2.4, 0, 6.8, 4.8, .7, T("ma")), "ma3:M2.5 12.5h2v11h-2zM17.5 20h2v9.5h-2zM27.5 15h2v11h-2z|ma:M2.5 12.5h2v11h-2zM17.5 20h2v9.5h-2zM27.5 15h2v11h-2z"),
    inserirModulo: j(cx(iso(13.5, 17, 2.8), -2.2, -1.6, -3, 4.4, 3.2, 6, T("ma")), lin(iso(13.5, 17, 2.8), "ma", [0, 1.6, -3], [0, 1.6, 3]), MAIS),
    editar: j(cx(iso(12.5, 18, 2.6), -2.2, -1.6, -2.6, 4.4, 3.2, 5.4, T("ma")), "am1:M27.5 11.5l3 3-9.5 10-4 1 1-4z|n:M27.5 11.5l3 3-9.5 10-4 1 1-4zM25.2 13.8l3 3"),
    explodirPecas: j(cx(iso(8, 17, 2.2), -.4, -2, -2.4, .8, 4, 5, T("ma")), cx(iso(16, 17, 2.2), -.4, -2, -2.4, .8, 4, 5, N), cx(iso(24, 17, 2.2), -.4, -2, -2.4, .8, 4, 5, T("ma")), "az:M7 27.5h18|az1:M3 27.5l4-2.5v5zM29 27.5l-4-2.500v5z"),
    chapasFitas: j(plano(iso(15, 21.5, 2), -3.4, -3.4, 0, 6.8, 6.8, "ma3", "ma"), plano(iso(15, 17, 2), -3.4, -3.4, 0, 6.8, 6.8, "ma1", "ma"), plano(iso(15, 12.5, 2), -3.4, -3.4, 0, 6.8, 6.8, "ma2", "ma"), "w:c 25.5 7 4.5|n:c 25.5 7 4.5;c 25.5 7 1.5"),
    planoCorte: j("ma2:M2.5 5.5h27v21h-27z|ma1:M2.5 5.5h11v12h-11zM13.5 5.5h9v7h-9zM2.5 17.500h17v9h-17z|ma:M2.5 5.5h27v21h-27zM13.5 5.5v12M2.5 17.500h17M22.5 5.5v7h-9M19.5 12.5v14|vmd:M1 17.500h30"),
    excel: j(folha(5.5, 2.5, 20, 27), "vd1:M8.5 11.500h14v4h-14z|vd:M8.5 11.500h14v14h-14zM8.5 15.500h14M8.5 20.500h14M13.5 11.500v14M18 11.500v14"),
    pergolado: j("ma3:M5 11h2.500v18.500H5zM24.5 11h2.500v18.500h-2.500z|ma1:M1.5 8.500h29v3h-29z|ma:M5 11.500v18h2.500v-18M24.5 11.500v18h2.500v-18M1.5 8.500h29v3h-29z|ma2:M4.5 4.500h3v4h-3zM10.5 4.500h3v4h-3zM16.5 4.500h3v4h-3zM22.5 4.500h3v4h-3z|ma:M4.5 4.500h3v4h-3zM10.5 4.500h3v4h-3zM16.5 4.500h3v4h-3zM22.5 4.500h3v4h-3z|vd:M1.5 29.500h29"),
    deck: (function () { var P = iso(16, 15, 2), o = [cx(P, -3.6, -3.6, -1, 7.2, 7.2, 1, T("ma"))], i; for (i = 1; i < 5; i++) o.push(lin(P, "ma", [-3.6 + i * 1.44, -3.6, 0], [-3.6 + i * 1.44, 3.6, 0])); return o.join("|"); })(),
    /* ================= VOLUME E TERRENO */
    revolucao: "nd:M16 1.500v29|az2:M8.5 9.500c-3 4-3 12 0 16h15c3-4 3-12 0-16z|az1:M16 9.500h7.500c3 4 3 12 0 16h-7.500z|a:e 16 9.5 7.5 2.8|az:M8.5 9.500c-3 4-3 12 0 16M23.5 9.500c3 4 3 12 0 16M8.5 25.500c2 3 13 3 15 0;e 16 9.5 7.5 2.8",
    varredura: "az2:M3.5 21.500c0-10 6-16 16-16v8c-5 0-8 3-8 8z|az3:M11.5 21.500c0-5 3-8 8-8l4 2c-5 0-8 3-8 8z|az:M3.5 21.500c0-10 6-16 16-16v8c-5 0-8 3-8 8zM11.5 21.500l4 2c0-5 3-8 8-8l-4-2|az1:M3.5 21.500h8l4 2v5h-8l-4-2z|az:M3.5 21.500h8l4 2v5h-8l-4-2z|am:M24 8l4-4M28.5 8v-4.500h-4.5",
    unir: j(cx(iso(12, 13, 2.5), -2, -2, -2, 4, 4, 4, T("vd")), cx(iso(20, 20, 2.5), -2, -2, -2, 4, 4, 4, T("vd"))),
    subtrair: j(cx(iso(13, 14, 2.8), -2.2, -2.2, -2.2, 4.4, 4.4, 4.4, N), "vmd:" + pol(iso(22, 21, 2.3), [[-2, -2, 2], [2, -2, 2], [2, 2, 2], [-2, 2, 2]]) + pol(iso(22, 21, 2.3), [[-2, 2, -2], [2, 2, -2], [2, 2, 2], [-2, 2, 2]]) + pol(iso(22, 21, 2.3), [[2, -2, -2], [2, 2, -2], [2, 2, 2], [2, -2, 2]])),
    expandir: j(cx(iso(14, 19.5, 2.8), -2.4, -2.4, -1.8, 4.8, 4.8, 2.4, N), "az1:M14 2.500l5 6h-3v7h-4v-7h-3z|az:M14 2.500l5 6h-3v7h-4v-7h-3z"),
    terreno: "vd2:M2.5 19.500l7-10 6 5 6-9 8 13v5l-13 6-14-6z|vd1:M2.5 19.500l14 6 13-7v5l-13 6-14-6z|ma1:M2.5 23l14 5.5 13-6v2l-13 6-14-5.500z|vd:M2.5 19.500l7-10 6 5 6-9 8 13-13 7zM9.5 9.500l3 13.500M15.5 14.500l1 11M21.5 5.500l1 16|ma:M2.5 19.500v5.500l14 5.5 13-6v-6",
    curvas: "vd2:M4.5 17c0-8 6-12.5 12-12.500s11.5 4 11.5 10-5 13-12.5 13-11-4-11-10.500z|vd1:M9.5 17c0-4.5 3.5-7.5 7-7.500s7 2.5 7 6-3 7.5-7.5 7.5-6.5-2.5-6.5-6z|ma1:M13.5 16.500c0-2 1.5-3.5 3-3.500s3 1 3 2.7-1.2 3-3 3-3-.7-3-2.200z|vd:M4.5 17c0-8 6-12.5 12-12.500s11.5 4 11.5 10-5 13-12.5 13-11-4-11-10.500zM9.5 17c0-4.5 3.5-7.5 7-7.500s7 2.5 7 6-3 7.5-7.5 7.5-6.5-2.5-6.5-6z",
    plataforma: j("vd1:M1.5 21.500l6-6h17l6 6v8h-29z|vd:M1.5 21.500l6-6h17l6 6v8h-29z", cx(iso(16, 11, 2.4), -3, -3, -1, 6, 6, 1, T("ma"))),
    divisa: "vd2:M5.5 8.500l18-4 4 18-19 4z|vd:M5.5 8.500l18-4 4 18-19 4z|vm1:c 5.5 8.5 2.4;c 23.5 4.5 2.4;c 27.5 22.5 2.4;c 8.5 26.5 2.4|vmd:M5.5 8.500l18-4 4 18-19 4z",
    sol: "am1:c 16 16 6|am:c 16 16 6M16 2v4.500M16 25.500v4.500M2 16h4.500M25.5 16h4.500M6 6l3.2 3.200M22.8 22.800l3.2 3.200M6 26l3.2-3.200M22.8 9.200l3.2-3.2",
    regua: "am2:M2.5 10.500h27v11h-27z|am:M2.5 10.500h27v11h-27zM6.5 10.500v6M10.5 10.500v4M14.5 10.500v6M18.5 10.500v4M22.5 10.500v6M26.5 10.500v4",
    tabela: "w:M3.5 5.500h25v21h-25z|az1:M3.5 5.500h25v5h-25z|a:M3.5 10.500h7v16h-7z|n:M3.5 5.500h25v21h-25zM3.5 10.500h25M3.5 15.500h25M3.5 21h25M10.5 5.500v21M19.5 5.500v21",
    /* ================= INFRAESTRUTURA: um desenho por assunto (na v2 doze comandos usavam a mesma planta) */
    chuva: "b:M8.5 15.5a4.5 4.5 0 0 1-.5-9 7 7 0 0 1 13.5-1 5 5 0 0 1 1.5 10z|n:M8.5 15.5a4.5 4.5 0 0 1-.5-9 7 7 0 0 1 13.5-1 5 5 0 0 1 1.5 10z|pe:M9.5 18l-2 4.500M9 18l-2 4.500M15.5 18l-2 4.500M15 18l-2 4.500M21.5 18l-2 4.500M21 18l-2 4.5|vd1:M2.5 29.500v-3l8-2 10 2 9-3v6z|vd:M2.5 29.500v-3l8-2 10 2 9-3v6z",
    quimica: "w:M12.5 3.500v9l-8.5 14a2 2 0 0 0 1.7 3h20.600a2 2 0 0 0 1.7-3l-8.5-14v-9z|pe2:M9 19.500h14l4.5 7.500a1.7 1.7 0 0 1-1.5 2.500h-20a1.7 1.7 0 0 1-1.5-2.500z|pe1:M7 23h18l2.5 4a1.7 1.7 0 0 1-1.5 2.500h-20a1.7 1.7 0 0 1-1.5-2.500z|n:M12.5 3.500v9l-8.5 14a2 2 0 0 0 1.7 3h20.600a2 2 0 0 0 1.7-3l-8.5-14v-9M10.5 3.500h11|wf:c 12 26 1.2;c 18.5 24.5 1;c 20.5 27 .8",
    drenagem: j("b:M2.5 3.500h27v5h-27z|a:M2.5 3.500h27v2h-27z|n:M2.5 3.500h27v5h-27z|c:M11.5 8.500h9v14h-9z|w:M13.5 8.500h5v14h-5z|n:M11.5 8.500h9v14h-9zM13.5 8.500v14M18.5 8.500v14M13.5 3.500v5M16 3.500v5M18.5 3.500v5|pe1:M16 11c1.2 1.7 1.8 2.5 1.8 3.500a1.8 1.8 0 0 1-3.6 0c0-1 .6-1.8 1.8-3.500z", tuboH(21, 2.5, 29.5, "pe")),
    redeAgua: j(tuboH(17, 2.5, 29.5, "az"), anel(8.5, 15, 4, 12), anel(19.5, 15, 4, 12), "b:M14.5 9.500h3v7.500h-3z|n:M14.5 9.500h3v7.500h-3z|vm1:M10.5 6.500h11v3h-11z|vm:M10.5 6.500h11v3h-11z|pe1:M26 3c1.5 2.2 2.5 3.5 2.5 4.800a2.5 2.5 0 0 1-5 0c0-1.3 1-2.6 2.5-4.800z|pe:M26 3c1.5 2.2 2.5 3.5 2.5 4.800a2.5 2.5 0 0 1-5 0c0-1.3 1-2.6 2.5-4.800z"),
    redeEsgoto: j(tuboH(20, 2.5, 29.5, "ma"), "b:M9.5 7.500h13v22h-13z|a:M9.5 7.500h5v22h-5z|n:M9.5 7.500v22h13v-22|c:e 16 7.5 6.5 3|n:e 16 7.5 6.5 3|s:e 16 7 4 1.6|w:c 16 24 3.5|ma:c 16 24 3.5"),
    tanque: "ma1:M1.5 12.500h29v16h-29z|ma3:M1.5 24.500h29v4h-29z|pe2:M4.5 12.500h23c-1.5 7-6 10-11.5 10s-10-3-11.5-10z|pe1:M5.5 15.500h21c-2 5-6 7-10.5 7s-8.5-2-10.5-7z|pe:M4.5 12.500h23c-1.5 7-6 10-11.5 10s-10-3-11.5-10zM10.5 18.500h4M17.5 17.500h5|ma:M1.5 12.500v16h29v-16h-3M1.5 12.500h3|vd:M2 11.500v-4M4 11.500v-6M28 11.500v-6M30 11.500v-4",
    loteamento: "c:M2.5 2.500h27v27h-27z|vd1:M2.5 2.500h11.500v11.500h-11.500zM18.5 2.500h11v11.500h-11zM2.5 18.500h11.500v11h-11.500zM18.5 18.500h11v11h-11z|vd2:M2.5 2.500h5.500v11.500h-5.500zM18.5 2.500h11v5.500h-11zM2.5 18.500h11.500v5.500h-11.500zM24 18.500h5.500v11h-5.500z|vd:M2.5 2.500h11.500v11.500h-11.500zM18.5 2.500h11v11.500h-11zM2.5 18.500h11.500v11h-11.500zM18.5 18.500h11v11h-11zM8 2.500v11.500M18.5 8h11M2.5 24h11.500M24 18.500v11|wl:M16.3 3v4M16.3 10v4M16.3 18v4M16.3 25v4",
    bueiro: j("vd1:M1.5 8.500l5-4h19l5 4v2h-29z|vd:M1.5 8.500l5-4h19l5 4", "b:M3.5 10.500h25v15h-25z|n:M3.5 10.500h25v15h-25z|c:M7.5 14.500h7v11h-7zM17.5 14.500h7v11h-7z|n:M7.5 14.500h7v11h-7zM17.5 14.500h7v11h-7z|pe1:M7.5 21.500h7v4h-7zM17.5 21.500h7v4h-7z|pe2:M3.5 25.500h25l2 4h-29z|pe:M3.5 25.500h25l2 4h-29zM9.5 27.500h5M18.5 27.500h4"),
    poste: "am2:M17.5 9l-6 17h18l-6-17z|s:M7 6.500h2.500v21H7z|n:M7 27.500v-20a4 4 0 0 1 4-4h7M9.5 27.500v-19a2.5 2.5 0 0 1 2.5-2.500h6|b:M17.5 3.500h7l2 4h-11z|n:M17.5 3.500h7l2 4h-11z|am1:M17 7.500h7.500a3.7 3 0 0 1-7.5 0z|am:M17 7.500h7.500a3.7 3 0 0 1-7.5 0z|c:M3.5 27.500h9v2h-9z|n:M3.5 27.500h9v2h-9zM12.5 29.500h18",
    placaVia: "s:M14.5 18.500h3v11h-3z|n:M14.5 18.500v11h3v-11M8 29.500h16|am1:M16 2.500l9.5 9.5-9.5 9.5-9.5-9.500z|am:M16 2.500l9.5 9.5-9.5 9.5-9.5-9.500zM16 4.800l7.2 7.2-7.2 7.2-7.2-7.200z|n:M13.5 15.500v-3a2 2 0 0 1 2-2h3M16.5 8l2.5 2.5-2.5 2.5",
    contencao: "ma1:M15.5 5.500l14-2v26h-14z|ma3:M15.5 20.500h14v9h-14z|ma:M15.5 5.500l14-2v26h-14M19 11l2 2M24 9l2 2M20 17l2 2M25 15l2 2M20 24l2 2M25 23l2 2|vd:M15.5 5l14-2M15.5 4.500l14-2|b:M10.5 4.500h5v21h-5z|a:M10.5 4.500h2.500v21h-2.500z|c:M5.5 25.500h16v4h-16z|n:M10.5 4.500h5v21h-5zM5.5 25.500h16v4h-16zM1 29.500h4.5",
    ponte: "pe2:M1.5 24.500h29v5h-29z|pe:M3 26.500h5M12 27.500h6M22 26.500h6|b:M7.5 15.500h4v11h-4zM20.5 15.500h4v11h-4z|n:M7.5 15.500h4v11h-4zM20.5 15.500h4v11h-4z|az1:M1.5 11.500h29v4h-29z|az:M1.5 11.500h29v4h-29zM1.5 7.500h29M4.5 7.500v4M9.5 7.500v4M14.5 7.500v4M19.5 7.500v4M24.5 7.500v4M28.5 7.500v4",
    pavimentacao: j(cx(iso(16, 21, 2), -3.6, -3.6, -1.2, 7.2, 7.2, 1.6, T("ma")), cx(iso(16, 17.5, 2), -3.6, -3.6, -1.2, 7.2, 7.2, 1.6, T("am")), cx(iso(16, 14, 2), -3.6, -3.6, -1.2, 7.2, 7.2, 1.6, ["s", "b", "c"]), lin(iso(16, 14, 2), "wl", [-2.6, 0, .4], [-1, 0, .4]), lin(iso(16, 14, 2), "wl", [.6, 0, .4], [2.4, 0, .4])),
    entorno3d: (function () { var P = iso(16, 20, 2.1); return j(plano(P, -3.5, -3.5, 0, 7, 7, "vd1", "vd"), cx(P, -2.8, -2.8, 0, 2.2, 2.2, 5.4, N), cx(P, .6, -2.8, 0, 2.2, 2.2, 3, N), cx(P, -2.8, .6, 0, 2.2, 2.2, 2.2, N), cx(P, .6, .6, 0, 2.2, 2.2, 1.6, T("az"))); })(),
    superficies: "vd2:M2.5 14.500l10-7 17 5-9 12z|vd1:M2.5 14.500l8 4.5 10 5.5 9-12-9.5 3z|vd:M2.5 14.500l10-7 17 5-9 12zM6.5 11.700l11 9.300M12.5 7.500l8 8-10 3.500M12.5 7.500l-2 11.500M20.5 9.900l-.5 5.6.5 9M2.5 14.500l18 1 9-3|ma:M2.5 18.500l18 10 9-12",
    terrenoMapa: "a:M2.5 8.500l9-3 9 3 9-3v20l-9 3-9-3-9 3z|vd2:M2.5 8.500l9-3v20l-9 3zM20.5 8.500l9-3v20l-9 3z|n:M2.5 8.500l9-3 9 3 9-3v20l-9 3-9-3-9 3zM11.5 5.500v20M20.5 8.500v20|pe:M3 21c5-1 6-5 9-5s6 6 17 2|vm1:M20 3a6 6 0 0 1 6 6c0 4-6 10.5-6 10.500s-6-6.5-6-10.500a6 6 0 0 1 6-6z|vm:M20 3a6 6 0 0 1 6 6c0 4-6 10.5-6 10.500s-6-6.5-6-10.500a6 6 0 0 1 6-6z|wf:c 20 9 2.3",
    corredor: "vd1:M2.5 6.500h27v23h-27z|s:M13.5 6.500h5l8 23h-21z|vd:M2.5 6.500h27v23h-27z|n:M13.5 6.500l-8 23M18.5 6.500l8 23|wl:M16 8v3M16 14v4M16 22v5",
    greide: "w:M3.5 3.500h26v25h-26z|nt:M9.5 3.500v25M15.5 3.500v25M21.5 3.500v25M3.5 9.500h26M3.5 15.500h26M3.5 21.500h26|n:M3.5 3.500v25h26|ma:M3.5 20l6-6 6 5 6-9 8 6|vm:M3.5 17.500c8-3 14-2 26-7M3.5 16.500c8-3 14-2 26-7",
    secaoVia: "ma1:M1.5 26.500v-8l6-3h17l6 3v8z|ma3:M1.5 22.500h29v4h-29z|ma:M1.5 26.500v-8l6-3h17l6 3v8z|s:M7.5 12.500h17v3h-17z|n:M7.5 12.500h17v3h-17z|vd:M1.5 18l6-3M24.5 15l6 3|az:M7.5 7.500h17M7.5 5v5M24.5 5v5M16 6v3",
    eixoVia: "s:M3 24.500c9 0 9-18 26-18v5c-13 0-12 18-26 18z|n:M3 24.500c9 0 9-18 26-18M3 29.500c14 0 13-18 26-18|wl:M4 27c11 0 11-18 24-18|az1:c 9 25.5 2;c 15 17 2;c 23 9.5 2|az:c 9 25.5 2;c 15 17 2;c 23 9.5 2",
    compararSup: j(plano(iso(16, 22, 2), -3.5, -3.5, 0, 7, 7, "ma1", "ma"), plano(iso(16, 13, 2), -3.5, -3.5, 0, 7, 7, "vd2", "vd"), "az:M16 15v5M14 18l2 2.5 2-2.500M7 15v5M25 15v5"),
    extrusao: j(cx(iso(14, 20.5, 2.7), -2.3, -2.3, -1.2, 4.6, 4.6, 3.4, T("az")), "n:M27.5 25.500v-14M25 14l2.5-3 2.5 3"),
    calcular: j(CALC, "vd1:c 24.5 24.5 6|wl:M21.5 24.500l2.3 2.5 4-5"),
    /* ================= DETALHAR, FOLHAS E EXTRAS */
    desLinha: "az:M6 26.500l20-20M5.3 25.800l20-20|az1:M3 24.500h5v5H3zM24 3.500h5v5h-5z",
    nuvem: "pe2:M8.5 24.500a5.5 5.5 0 0 1-.500-11 8 8 0 0 1 15.5-1.5 6.3 6.3 0 0 1 0 12.500z|pe:M8.5 24.500a5.5 5.5 0 0 1-.500-11 8 8 0 0 1 15.5-1.5 6.3 6.3 0 0 1 0 12.500z",
    pranchasProjeto: j("b:M9.5 3.500h20v14h-20z|n:M9.5 3.500h20v14h-20z|a:M6.5 7.500h20v14h-20z|n:M6.5 7.500h20v14h-20z", papel(2.5, 11.5, 21, 15), "az:M5.5 14.500h8v7h-8zM9.5 14.500v7|a:M16.5 20.500h7v6h-7z|n:M16.5 20.500h7v6h-7z"),
    novaFolha: j(papel(2.5, 4.5, 25, 19), "nt:M5.5 7.500h19v13h-19z|a:M17.5 15.500h7v5h-7z|n:M17.5 15.500h7v5h-7z", MAIS),
    posicionar: j(papel(2.5, 5.5, 27, 21), "nt:M5.5 8.500h21v15h-21z|az2:M8.5 11.500h11v8h-11z|az:M8.5 11.500h11v8h-11zM14 8.500v14M5.5 15.500h17"),
    janelas: j("b:M10.5 4.500h19v15h-19z|c:M10.5 4.500h19v4h-19z|n:M10.5 4.500h19v15h-19zM10.5 8.500h19|w:M2.5 11.500h20v16h-20z|az1:M2.5 11.500h20v4.500h-20z|az:M2.5 11.500h20v16h-20zM2.5 16h20"),
    fecharInativas: j("b:M8.5 3.500h20v15h-20z|n:M8.5 3.500h20v15h-20z|w:M3.5 8.500h20v16h-20z|a:M3.5 8.500h20v4h-20z|n:M3.5 8.500h20v16h-20zM3.5 12.500h20", XIS),
    clash: j(cx(iso(12, 18, 2.4), -3.6, -.8, -1, 7.2, 1.6, 1.6, N), tuboV(14, 4, 27, "az"), "vm1:M18 9.500l2 3.5 4-1.5-1.5 4 3.5 2-3.5 2 1.5 4-4-1.5-2 3.5-2-3.5-4 1.5 1.5-4-3.5-2 3.5-2-1.5-4 4 1.500z|vm:M18 9.500l2 3.5 4-1.5-1.5 4 3.5 2-3.5 2 1.5 4-4-1.5-2 3.5-2-3.5-4 1.5 1.5-4-3.5-2 3.5-2-1.5-4 4 1.500z"),
    cronograma: "w:M2.5 4.500h27v23h-27z|c:M2.5 4.500h27v5h-27z|n:M2.5 4.500h27v23h-27z|nt:M9.5 9.500v18M16.5 9.500v18M23.5 9.500v18|az1:M4.5 12h9v3h-9z|am1:M10.5 17h9v3h-9z|vd1:M17.5 22h10v3h-10z|az:M4.5 12h9v3h-9z|am:M10.5 17h9v3h-9z|vd:M17.5 22h10v3h-10z",
    ciclo: "pe1:M16 3.500a12.5 12.5 0 0 1 11.8 8.400l2.7-1-2.5 8-7.5-4 2.9-1a7.8 7.8 0 0 0-7.4-5.200c-3 0-5.5 1.6-6.9 4l-4.1-2.300a12.5 12.5 0 0 1 11-6.900zM16 28.500a12.5 12.5 0 0 1-11.8-8.400l-2.7 1 2.5-8 7.5 4-2.9 1a7.8 7.8 0 0 0 7.4 5.200c3 0 5.5-1.6 6.9-4l4.1 2.300a12.5 12.5 0 0 1-11 6.900z|pe:M16 3.500a12.5 12.5 0 0 1 11.8 8.400l2.7-1-2.5 8-7.5-4 2.9-1a7.8 7.8 0 0 0-7.4-5.200c-3 0-5.5 1.6-6.9 4l-4.1-2.300a12.5 12.5 0 0 1 11-6.900zM16 28.500a12.5 12.5 0 0 1-11.8-8.400l-2.7 1 2.5-8 7.5 4-2.9 1a7.8 7.8 0 0 0 7.4 5.200c3 0 5.5-1.6 6.9-4l4.1 2.300a12.5 12.5 0 0 1-11 6.900z",
    criterios: j(prancheta("am1:M9.5 11.500h3v3h-3zM9.5 16.500h3v3h-3zM9.5 21.500h3v3h-3z|am:M9.5 11.500h3v3h-3zM9.5 16.500h3v3h-3zM9.5 21.500h3v3h-3z|nt:M14.5 13h6M14.5 18h6M14.5 23h6")),
    extintor: "vm1:M9.5 13.500a5.5 5.5 0 0 1 11 0v16h-11z|vm:M9.5 13.500a5.5 5.5 0 0 1 11 0v16h-11z|w:M11.5 17.500h7v6h-7z|vm:M11.5 17.500h7v6h-7z|c:M13.5 4.500h3v3.500h-3z|n:M13.5 4.500h3v3.500h-3zM11 4.500l10-2M16.5 6.500h5c4 0 5 4 5 9|c:M24.5 15.500h4v4h-4z|n:M24.5 15.500h4v4h-4z",
    quantIlustrado: j(cx(iso(10.5, 12, 2.2), -2, -2, -2, 4, 4, 4, T("az")), papel(14.5, 12.5, 15, 17), "nt:M14.5 17.500h15M14.5 21.500h15M14.5 25.500h15M23.5 12.500v17"),
    ia: "a:M6.5 8.500h19v15h-19z|n:M6.5 8.500h19v15h-19zM10.5 8.500v-4M16 8.500v-4M21.5 8.500v-4M10.5 27.500v-4M16 27.500v-4M21.5 27.500v-4M6.5 12.500h-4M6.5 19.500h-4M29.5 12.500h-4M29.5 19.500h-4|rx1:M16 10.500l1.7 3.8 3.8 1.7-3.8 1.7-1.7 3.8-1.7-3.8-3.8-1.7 3.8-1.700z|rx:M16 10.500l1.7 3.8 3.8 1.7-3.8 1.7-1.7 3.8-1.7-3.8-3.8-1.7 3.8-1.700z",
    insumo: j(cx(iso(16, 17, 3), -2.4, -2.4, -2.4, 4.8, 4.8, 4.6, T("ma")), "am1:" + pol(iso(16, 17, 3), [[-.5, -2.4, 2.2], [.5, -2.4, 2.2], [.5, 2.4, 2.2], [-.5, 2.4, 2.2]]) + pol(iso(16, 17, 3), [[-.5, 2.4, 2.2], [.5, 2.4, 2.2], [.5, 2.4, .4], [-.5, 2.4, .4]])),
    cotasAuto: j("b:M4.5 12.500h16v12h-16z|n:M4.5 12.500h16v12h-16z", cota(4.5, 20.5, 6, "rx"), BRILHO),
    balanca: "c:M14.5 5.500h3v20h-3z|n:M14.5 5.500h3v20h-3zM4 7.500h24|b:M9.5 25.500h13v4h-13z|n:M9.5 25.500h13v4h-13zM6.5 7.500l-4 10M6.5 7.500l4 10M25.5 7.500l-4 10M25.5 7.500l4 10|am1:M2 17.500h9a4.5 4.5 0 0 1-9 0zM21 17.500h9a4.5 4.5 0 0 1-9 0z|am:M2 17.500h9a4.5 4.5 0 0 1-9 0zM21 17.500h9a4.5 4.5 0 0 1-9 0z",
    clique: j(cx(iso(13, 13, 2.5), -2.2, -2.2, -2.2, 4.4, 4.4, 4.4, N), "az1:M17.5 15.500l12 9h-6l-3 5.500z|az:M17.5 15.500l12 9h-6l-3 5.500z"),
    caminhao: "b:M2.5 9.500h17v13h-17z|n:M2.5 9.500h17v13h-17z|am1:M19.5 13.500h6l4 5v4h-10z|am:M19.5 13.500h6l4 5v4h-10z|pe2:M21.5 15h3.500l2.5 3.500h-6z|pe:M21.5 15h3.500l2.5 3.500h-6z|c:c 8 24 3;c 24.5 24 3|n:c 8 24 3;c 24.5 24 3|w:c 8 24 1;c 24.5 24 1",
    pavimentos: pilha("az", 4),
    imprimir: "w:M9.5 3.5h13v9h-13z|n:M9.5 12.5v-9h13v9|b:M3.5 12.5h25v12h-25z|a:M3.5 12.5h25v4h-25z|n:M3.5 12.5h25v12h-25zM3.5 16.5h25|w:M8.5 20.5h15v8h-15z|n:M8.5 20.5h15v8h-15z|nt:M11 23.5h10M11 26h6|vd1:M23.5 13.5h3v2h-3z",
    pdf: "w:M6.5 2.5h14l6 6v20h-20z|n:M6.5 12.5v-10h14l6 6v4M20.5 2.5v6h6M6.5 25.5v3h20v-3|vm1:M2.5 12.5h27v13h-27z|vm:M2.5 12.5h27v13h-27z|wl:M7 23v-7.5h2.5a2.3 2.3 0 0 1 0 4.5h-2.5M14 15.5v7h1.800c3.600 0 3.600-7 0-7zM22 23v-7.5h4.5M22 19h3.5",
    cubo: CUBO, quadrado: CUBO, revit: j(CUBOP, CICLO)
  };

  /* ================= MIÚDOS (grade 16): retas em x,5 e traço 1, como a v2 */
  var FL = "w:M3.5 1.5h6l3 3v10h-9z|n:M3.5 1.5h6l3 3v10h-9zM9.5 1.5v3h3";
  var C16 = "a:M8 1.500l6 3-6 3-6-3z|b:M2 4.500l6 3v7l-6-3z|c:M14 4.500l-6 3v7l6-3z";
  var MIUDOS = {
    abrir: "am3:M1.5 3.500h4l1.5 1.500h6v2h-11.500z|am1:M3.5 6.500h11.500l-2.5 7h-11z|am:M1.5 13.500v-10h4l1.5 1.500h6v1.500M3.5 6.500h11.500l-2.5 7h-11z",
    pasta: "am1:M1.5 3.500h4l1.5 2h7.500v8h-13z|am:M1.5 3.500h4l1.5 2h7.500v8h-13z",
    salvar: "az1:M1.5 1.500h11l2 2v11h-13z|az:M1.5 1.500h11l2 2v11h-13z|wf:M4 2h6v4h-6zM4 9h8v5h-8z|az3:M8 2.500h1.500v3h-1.500z|az:M5.5 11.500h5",
    desfazer: "az:M3 5.500h7a4 4 0 0 1 0 8h-4M3 5.500l3.5-3.500M3 5.500l3.5 3.5",
    refazer: "az:M13 5.500h-7a4 4 0 0 0 0 8h4M13 5.500l-3.5-3.500M13 5.500l-3.5 3.5",
    imprimir: "w:M4.5 1.500h7v4h-7z|n:M4.5 5.500v-4h7v4|c:M1.5 5.500h13v6h-13z|n:M1.5 5.500h13v6h-13z|w:M4.5 9.500h7v5h-7z|n:M4.5 9.500h7v5h-7z|nt:M6 11.500h4|vd1:M11.5 7h1.500v1h-1.500z",
    pdf: "w:M3.5 1.500h6l3 3v10h-9z|n:M3.5 7v-5.500h6l3 3v2.500M9.5 1.500v3h3M3.5 14.500h9|vm1:M1 7h14v6h-14z|wl:M3.5 12v-3.500h1.200a.8.8 0 0 1 0 1.700h-1.200M7.5 8.500v3h.8c1.7 0 1.7-3 0-3zM11.5 12v-3.500h2M11.5 10.200h1.7",
    medir: "am1:M1.5 5.500l4-4 9 9-4 4z|am:M1.5 5.500l4-4 9 9-4 4zM4 8l1.5-1.500M6 10l2.5-2.500M8.5 12l1.5-1.5",
    regua: "am1:M1.5 5.500h13v5h-13z|am:M1.5 5.500h13v5h-13zM4.5 5.500v2.500M7.5 5.500v2.500M10.5 5.500v2.5",
    cotaLinear: "b:M2.5 10.500h11v3h-11z|n:M2.5 10.500h11v3h-11z|rx:M1 4.500h14M2.5 2v7M13.5 2v7M1.5 5.500l2-2M12.5 5.500l2-2",
    nota: "rx2:M5.5 1.500h9v6h-9z|rx:M5.5 1.500h9v6h-9zM7.5 4.500h5M5.5 7.500l-4 6|rx1:M0.5 12h3v3h-3z",
    etiqueta: "rx2:M1.5 1.500h6l7 7-6 6-7-7z|rx:M1.5 1.500h6l7 7-6 6-7-7z|w:c 4.5 4.5 1.2|rx:c 4.5 4.5 1.2",
    texto: "rx1:M3 13.500l3.7-11h2.600l3.7 11h-2.300l-.8-2.600h-3.800l-.8 2.600zM6.7 9h2.600l-1.3-4.200z",
    vista3d: "b:M3.5 7.500h5v6h-5z|c:M8.5 7.500h4v6h-4z|az1:M1.5 7.500l3.5-5h5.500l4 5z|n:M3.5 7.500v6h9v-6M8.5 7.500v6|az:M1.5 7.500l3.5-5h5.500l4 5z",
    casa: "b:M3.5 7.500h9v6h-9z|n:M3.5 7.500v6h9v-6|az1:M8 1.500l7 6.500h-14z|az:M8 1.500l7 6.500h-14z|w:M6.5 9.500h3v4h-3z|n:M6.5 13.500v-4h3v4",
    corte: "nd:M1 5.500h14|az1:M1 7h5l-2.5 5zM10 7h5l-2.5 5z|az:M1 7h5l-2.5 5zM10 7h5l-2.5 5z|n:M3.5 2v3M12.5 2v3",
    desLinha: "n:M1.5 3.500h13|nt:M1.5 6.500h13|az:M1.5 10.500h13M1.5 11.500h13M1.5 12.500h13",
    linhasFinas: "s:M1.5 2h13v3h-13z|n:M1.5 8.500h13|az:M1.5 12.500h13",
    fecharInativas: "a:M4.5 1.500h10v8h-10z|n:M4.5 1.500h10v8h-10z|w:M1.5 4.500h10v8h-10z|n:M1.5 4.500h10v8h-10zM1.5 6.500h10|vm1:c 11.5 11.5 3.5|wl:M10 10l3 3M13 10l-3 3",
    janelas: "a:M5.5 1.500h9v7h-9z|n:M5.5 1.500h9v7h-9zM5.5 3.500h9|w:M1.5 6.500h9v7h-9z|az1:M1.5 6.500h9v2.500h-9z|az:M1.5 6.500h9v7h-9z",
    camadas: "b:M1.5 11l6.5-3 6.5 3-6.5 3zM1.5 8l6.5-3 6.5 3-6.5 3z|n:M1.5 11l6.5 3 6.5-3M1.5 8l6.5 3 6.5-3|az1:M1.5 5l6.5-3 6.5 3-6.5 3z|az:M1.5 5l6.5-3 6.5 3-6.5 3z",
    vistasLadoALado: "w:M1.5 2.500h13v11h-13z|az1:M1.5 2.500h13v2.500h-13z|n:M1.5 2.500h13v11h-13zM7.5 2.500v11M1.5 8.500h6",
    modificar: "az1:M3.5 1.500l9 8h-4l2 4-2 1-2-4-3 3z|az:M3.5 1.500l9 8h-4l2 4-2 1-2-4-3 3z",
    prancha: "w:M1.5 3.500h13v9h-13z|n:M1.5 3.500h13v9h-13z|az:M3.5 5.500h5v4h-5z|a:M9.5 9.500h5v3h-5z|n:M9.5 9.500h5v3h-5z",
    apresentar: "c:M1.5 2.500h13v9h-13z|w:M3 4h10v6h-10z|n:M1.5 2.500h13v9h-13zM5 14.500h6M8 11.500v3|vd1:M6.5 4.500l4 2.5-4 2.500z",
    pranchaViva: "w:M1.5 2.500h13v9h-13z|n:M1.5 2.500h13v9h-13z|nt:M3.5 5.500h5M3.5 8.500h3|pe1:M8 6l6.5 5h-3.500l-1.5 3.500z|pe:M8 6l6.5 5h-3.500l-1.5 3.500z",
    planta: "w:M1.5 2.500h13v11h-13z|s:M3 4h10v1.500h-8.500v5h3v-2h1.500v2h2.500v-3h1.500v4.500h-10z|n:M1.5 2.500h13v11h-13z|az1:M5 6h3v2h-3z",
    forro: "w:M1.5 2.500h13v11h-13z|az:M1.5 2.500h13v11h-13zM5.5 2.500v11M10.5 2.500v11M1.5 6.500h13M1.5 10.500h13|am1:M6 7h4v3h-4z",
    elevacoes: "b:M2.5 6.500h11v7h-11z|az1:M1 6.500l2.5-4h9l2.5 4z|n:M2.5 6.500v7h11v-7M0.5 13.500h15|az:M1 6.500l2.5-4h9l2.5 4z|pe1:M4 8.500h2.500v2h-2.500z|w:M8.5 8.500h3v5h-3z|n:M8.5 13.500v-5h3v5",
    projetoEstrutural: "b:M2 6h2v8h-2zM12 6h2v8h-2z|n:M2.5 5.500v8.500M4 5.500v8.500M12 5.500v8.500M13.5 5.500v8.5|az1:M0.5 2.500h15v3h-15z|az:M0.5 2.500h15v3h-15z",
    cubo: C16 + "|n:M8 1.500l6 3v7l-6 3-6-3v-7zM2 4.500l6 3 6-3M8 7.500v7",
    quadrado: C16 + "|n:M8 1.500l6 3v7l-6 3-6-3v-7zM2 4.500l6 3 6-3M8 7.500v7",
    familia: "a:M1.5 1.500h5v5h-5zM1.5 9.500h5v5h-5z|n:M1.5 1.500h5v5h-5zM1.5 9.500h5v5h-5zM9.5 9.500h5v5h-5z|az1:M9.5 1.500h5v5h-5z|az:M9.5 1.500h5v5h-5z",
    camera: "b:M1.5 4.500h3l1.5-2h4l1.5 2h3v9h-13z|n:M1.5 4.500h3l1.5-2h4l1.5 2h3v9h-13z|pe1:c 8 9 2.8|pe:c 8 9 2.8",
    olho: "w:M1 8c1.7-3 4-4.5 7-4.500s5.3 1.5 7 4.500c-1.7 3-4 4.5-7 4.500s-5.3-1.5-7-4.500z|n:M1 8c1.7-3 4-4.5 7-4.500s5.3 1.5 7 4.500c-1.7 3-4 4.5-7 4.500s-5.3-1.5-7-4.500z|vd1:c 8 8 2.5|vd:c 8 8 2.5",
    olhoFechado: "w:M1 8c1.7-3 4-4.5 7-4.500s5.3 1.5 7 4.500c-1.7 3-4 4.5-7 4.500s-5.3-1.5-7-4.500z|n:M1 8c1.7-3 4-4.5 7-4.500s5.3 1.5 7 4.500c-1.7 3-4 4.5-7 4.500s-5.3-1.5-7-4.500z|b:c 8 8 2.2|vm:M2.5 13.500l11-11M3 14l11-11",
    sol: "am1:c 8 8 3|am:c 8 8 3M8 1v2.500M8 12.500v2.500M1 8h2.500M12.5 8h2.500M3 3l1.8 1.800M11.2 11.200l1.8 1.800M3 13l1.8-1.800M11.2 4.800l1.8-1.8",
    pincel: "ma1:M13 1.500l1.5 1.5-6 6.5-1.8-1.800z|ma:M13 1.500l1.5 1.5-6 6.5-1.8-1.800z|az1:M6 8.500l2 2c0 2.5-2 4-6 4 1.5-1 1-2 1.5-3.5.4-1.5 1.3-2.2 2.5-2.500z|az:M6 8.500l2 2c0 2.5-2 4-6 4 1.5-1 1-2 1.5-3.5.4-1.5 1.3-2.2 2.5-2.500z",
    revestimento: "b:M6.2 6.3L1.8 9.9A6.5 6.5 0 0 1 7.4 1.5z|ma1:M6.2 6.3L7.4 1.5A6.5 6.5 0 0 1 14.2 6.1L10 9.3z|ma2:M10 9.3L14.2 6.1A6.5 6.5 0 0 1 8.6 14.5z|a:M10 9.3L8.6 14.5A6.5 6.5 0 0 1 1.8 9.9L6.2 6.3z|n:c 8 8 6.5M6.2 6.3L10 9.3M6.2 6.3L7.4 1.5M6.2 6.3L1.8 9.9M10 9.3L14.2 6.1M10 9.3L8.6 14.5",
    paleta: "a:M8 1.500c4 0 6.5 2.5 6.5 5.5 0 2-1.5 3-3 3h-1.500c-1 0-1.3 1-.8 1.8.6 1-.2 2.2-1.5 2.2-3.7 0-6.2-2.8-6.2-6.200s2.5-6.3 6.5-6.300z|n:M8 1.500c4 0 6.5 2.5 6.5 5.5 0 2-1.5 3-3 3h-1.500c-1 0-1.3 1-.8 1.8.6 1-.2 2.2-1.5 2.2-3.7 0-6.2-2.8-6.2-6.200s2.5-6.3 6.5-6.300z|vm1:c 5 5 1.2|am1:c 9 4.2 1.2|vd1:c 11.8 7 1.2|az1:c 4.3 8.8 1.2",
    caixaCorte: C16 + "|azd:M1.5 1.500h13v13h-13z|n:M8 1.500l6 3v7l-6 3-6-3v-7zM2 4.500l6 3 6-3M8 7.500v7",
    recorte: "az2:M4.5 4.500h7v7h-7z|n:M4.5 1v10.500h10.5|az:M1 4.500h10.500v10.5",
    caixaSel: "az2:M2.5 2.500h11v11h-11z|azd:M2.5 2.500h11v11h-11z|az1:M1 1h3v3h-3zM12 1h3v3h-3zM1 12h3v3h-3zM12 12h3v3h-3z",
    expandir: "n:M1.5 5.500v-4h4M10.5 1.500h4v4M14.5 10.500v4h-4M5.5 14.500h-4v-4",
    restaurar: "a:M5.5 1.500h9v8h-9z|n:M5.5 1.500h9v8h-9z|w:M1.5 5.500h9v8h-9z|n:M1.5 5.500h9v8h-9zM1.5 7.500h9",
    lixeira: "vm1:M3.5 4.500h9l-1 10h-7z|n:M3.5 4.500l1 10h7l1-10M1.5 4.500h13M6 4.500v-2.500h4v2.500|wl:M6.5 7v5M9.5 7v5",
    editar: "am1:M12 1.500l2.5 2.5-8.5 8.5-3.5 1 1-3.500z|am:M12 1.500l2.5 2.5-8.5 8.5-3.5 1 1-3.500zM10 3.500l2.5 2.5",
    copiar: "a:M1.5 1.500h8v10h-8z|n:M1.5 1.500h8v10h-8z|w:M5.5 4.500h9v10h-9z|az:M5.5 4.500h9v10h-9z|nt:M7.5 7.500h5M7.5 10.500h5",
    tabela: "w:M1.5 2.500h13v11h-13z|az1:M1.5 2.500h13v3h-13z|n:M1.5 2.500h13v11h-13zM1.5 5.500h13M1.5 9.500h13M6.5 2.500v11",
    lista: "w:M2.5 1.500h11v13h-11z|n:M2.5 1.500h11v13h-11z|az1:M4.5 4h2v2h-2zM4.5 7h2v2h-2zM4.5 10h2v2h-2z|nt:M8 5h4M8 8h4M8 11h4",
    auditar: FL + "|vd1:c 11 11 4|wl:M9 11l1.5 1.7 2.7-3.3",
    check: "vd1:c 8 8 6.5|wl:M4.8 8.200l2.2 2.3 4.2-5",
    criterios: "w:M2.5 2.500h11v12h-11z|n:M2.5 2.500h11v12h-11z|s:M5.5 1h5v3h-5z|am1:M4.5 6h2v2h-2zM4.5 10h2v2h-2z|nt:M8 7h4M8 11h4",
    varinha: "s:M1.5 13l7.5-7.5 1.5 1.5-7.5 7.500z|n:M1.5 13l7.5-7.5 1.5 1.5-7.5 7.500z|am1:M12 1l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1zM4.5 1.500l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z",
    ambiente: "am1:M2.5 2.500h11v11h-11z|az:M2.5 2.500h11v11h-11zM2 2h12v12h-12z|w:M4.5 6.500h7v3h-7z|am:M4.5 6.500h7v3h-7z",
    separadorAmbiente: "am2:M1.5 2.500h13v11h-13z|am1:M1.5 2.500h6v11h-6z|n:M1.5 2.500h13v11h-13z|vmd:M7.5 1v14",
    rodape: "a:M1.5 1.500h13v9h-13z|n:M1.5 1.500h13v9h-13z|ma1:M1.5 10.500h13v3.500h-13z|ma:M1.5 10.500h13v3.500h-13z",
    furo: "b:M1.5 6.500l6.5-3.5 6.5 3.500v3l-6.5 3.5-6.5-3.500z|a:M1.5 6.500l6.5-3.5 6.5 3.5-6.5 3.500z|n:M1.5 6.500l6.5-3.5 6.5 3.500v3l-6.5 3.5-6.5-3.500zM1.5 6.500l6.5 3.5 6.5-3.5|az1:M5 6.500l3-1.7 3 1.7-3 1.700z|az:M5 6.500l3-1.7 3 1.7-3 1.700z",
    comando: "c:M1.5 2.500h13v11h-13z|n:M1.5 2.500h13v11h-13z|vd:M3.5 5.500l2.5 2.5-2.5 2.5|wl:M7.5 10.500h4",
    nivelAtual: "nt:M1 12.500h14|n:M1 9.500h14|az1:M4 9l3.5-5h-7z|az:M4 9l3.5-5h-7zM4 4h10",
    planoTrabalho: "az2:M1 10l5-5h9l-5 5z|az:M1 10l5-5h9l-5 5z|n:M8 7.500v-6M6.5 3l1.5-1.5 1.5 1.5",
    rampa: "az1:M1.5 12.500l13-8v8z|az:M1.5 12.500l13-8v8z|n:M1 13.500h14",
    guardaCorpo: "az1:M1 2.500h14v2h-14z|az:M1 2.500h14v2h-14z|n:M2.5 4.500v9M5.5 4.500v9M8.5 4.500v9M11.5 4.500v9M13.5 4.500v9M1 13.500h14",
    ciclo: "pe:M13.5 6.500a6 6 0 0 0-10.5-1.500M2.5 9.500a6 6 0 0 0 10.5 1.500M12.9 5.500a5 5 0 0 0-9-0M3.1 10.500a5 5 0 0 0 9 0|pe1:M14.5 2.500v5h-5zM1.5 13.500v-5h5z",
    acessorioTubo: "a:M0.5 5.500h15v5h-15z|n:M0.5 5.500h15M0.5 10.500h15|az1:M4 3.500l4 4.5-4 4.500zM12 3.500l-4 4.5 4 4.500z|az:M4 3.500l4 4.5-4 4.500zM12 3.500l-4 4.5 4 4.500zM8 8v-5.500M6 2.500h4",
    eixo: "nd:M8 6v9.5|w:c 8 3.5 2.9|az:c 8 3.5 2.9|s:M6 9h4v3h-4z",
    grade: "nt:M1.5 1.500h13v13h-13z|az:M5.5 1.500v13M10.5 1.500v13M1.5 5.500h13M1.5 10.500h13",
    link: "pe:M6.5 9.500l3-3M7 4.500l2-2a3 3 0 0 1 4.5 4.500l-2 2M9 11.500l-2 2a3 3 0 0 1-4.5-4.500l2-2M7.7 5.200l2-2M8.3 10.800l-2 2",
    legendaTubulacao: "w:M1.5 2.500h13v11h-13z|n:M1.5 2.500h13v11h-13z|az1:M3 4.500h4v2h-4z|vd1:M3 7.200h4v2h-4z|ma1:M3 10h4v2h-4z|nt:M8.5 5.500h4.500M8.5 8.200h4.500M8.5 11h4.5",
    tomada: "w:M2.5 2.500h11v11h-11z|n:M2.5 2.500h11v11h-11z|am2:c 8 8 4|am:c 8 8 4|s:c 6 8 .9;c 10 8 .9;c 8 9.2 .9",
    lampada: "am1:M4.5 6.500a3.5 3.5 0 0 1 7 0c0 1.8-1.5 2.5-1.5 4h-4c0-1.5-1.5-2.2-1.5-4z|am:M4.5 6.500a3.5 3.5 0 0 1 7 0c0 1.8-1.5 2.5-1.5 4h-4c0-1.5-1.5-2.2-1.5-4z|c:M6 11.500h4v2.500h-4z|am:M8 1v1M2 6.500h1M13 6.500h1M3.5 2.500l.8.800M12.5 2.500l-.8.8",
    quadro: "b:M2.5 1.500h11v13h-11z|w:M4.5 3.500h7v9h-7z|n:M2.5 1.500h11v13h-11zM4.5 3.500h7v9h-7z|am1:M5.5 5h2v2h-2zM8.5 5h2v2h-2zM5.5 9h2v2h-2z|vm1:M8.5 9h2v2h-2z",
    ima: "vm1:M2.5 2.500h4v6a1.5 1.5 0 0 0 3 0v-6h4v6a5.5 5.5 0 0 1-11 0z|vm:M2.5 2.500h4v6a1.5 1.5 0 0 0 3 0v-6h4v6a5.5 5.5 0 0 1-11 0z|w:M2.5 2.500h4v2.500h-4zM9.5 2.500h4v2.500h-4z|n:M2.5 2.500h4v2.500h-4zM9.5 2.500h4v2.500h-4z",
    mais: "vd1:M6 1.500h4v4.500h4.500v4h-4.500v4.500h-4v-4.500h-4.500v-4h4.500z|vd:M6 1.500h4v4.500h4.500v4h-4.500v4.500h-4v-4.500h-4.500v-4h4.500z",
    parametros: "n:M1.5 3.500h13M1.5 8h13M1.5 12.500h13|az1:M4 2h3v3h-3zM9.5 6.500h3v3h-3zM5 11h3v3h-3z|az:M4 2h3v3h-3zM9.5 6.500h3v3h-3zM5 11h3v3h-3z",
    niveis: "nt:M1.5 13.500h13|n:M1.5 9.500h9|az:M1.5 5.500h9|az1:M12.5 5.500l3-3.500h-6z|b:M12.5 9.500l2-2.500h-4z",
    area: "am2:M2.5 2.500h11v11h-11z|am:M2.5 2.500h11v11h-11zM2.5 2.500l11 11M13.5 2.500l-11 11",
    angulo: "rx:M2.5 13.500h12M2.5 13.500l9-10M8.5 13.500a6 6 0 0 0-2-4.5",
    parede: "a:M1.5 5.500h13v5h-13z|az1:M1.5 5.500h13v5h-13z|az:M1.5 5.500h13v5h-13z|wl:M4 10l4-4M8 10l4-4",
    laje: "az2:M1.5 6.500l6.5-3.5 6.5 3.5-6.5 3.500z|b:M1.5 6.500l6.5 3.500v2.500l-6.5-3.500z|c:M14.5 6.500l-6.5 3.500v2.500l6.5-3.500z|n:M1.5 6.500v2.500l6.5 3.5 6.5-3.500v-2.500M8 10v2.5|az:M1.5 6.500l6.5-3.5 6.5 3.5-6.5 3.500z",
    porta: "a:M3.5 1.500h7v13h-7z|n:M3.5 14.500v-13h7v13|az1:M3.5 1.500l5.5 2v11.500l-5.5-.5z|az:M3.5 1.500l5.5 2v11.500l-5.5-.5z|am1:c 7.7 9 .8|n:M1.5 14.500h13",
    janela: "pe2:M2.5 3.500h11v9h-11z|n:M2.5 3.500h11v9h-11z|pe:M8 3.500v9M4 8l2.5-3M9.5 8l2.5-3|n:M1 13.500h14",
    escada: "az1:M1.5 13.500v-3h3v-3h3v-3h3v-3h4v12z|az:M1.5 13.500v-3h3v-3h3v-3h3v-3h4v12z",
    telhado: "ma1:M8 2.500l7 6h-14z|ma:M8 2.500l7 6h-14z|b:M3.5 8.500h9v5h-9z|n:M3.5 8.500v5h9v-5",
    pilar: "nt:M8 0.500v15M0.5 8h15|az1:M4.5 4.500h7v7h-7z|az:M4.5 4.500h7v7h-7z",
    viga: "b:M2 8h3v6h-3zM11 8h3v6h-3z|n:M2.5 8v6M5 8v6M11 8v6M13.5 8v6|az1:M0.5 3.500h15v4.500h-15z|az:M0.5 3.500h15v4.500h-15z",
    tubo: "az1:M1 3.500h6a6.5 6.5 0 0 1 6.5 6.500v5h-5v-5a1.5 1.5 0 0 0-1.5-1.500h-6z|az:M1 3.500h6a6.5 6.5 0 0 1 6.5 6.500v5M1 8.500h6a1.5 1.5 0 0 1 1.5 1.500v5|b:M7.5 12.500h7v2h-7z|n:M7.5 12.500h7v2h-7z",
    conexao: "az1:M1.5 3.5h13v5h-13zM5.5 8.5h5v5h-5z|az2:M1.5 3.5h13v1.5h-13z|az:M1.5 3.5h13M1.5 8.5h4v5M14.5 8.5h-4v5|b:M0.5 2.5h2v7h-2zM13.5 2.5h2v7h-2zM4.5 12.5h7v2h-7z|n:M0.5 2.5h2v7h-2zM13.5 2.5h2v7h-2zM4.5 12.5h7v2h-7z",
    raio: "am1:M9.5 1l-6.5 8h4l-1.5 6 7-8.500h-4z|am:M9.5 1l-6.5 8h4l-1.5 6 7-8.500h-4z",
    pia: "a:M1.5 7.500h13v2h-13z|b:M2.5 9.500h11l-1.5 4h-8z|n:M1.5 7.500h13v2h-13zM2.5 9.500l1.5 4h8l1.5-4M4.5 7.500v-3a2 2 0 0 1 4 0|pe1:M11.5 1.500c1 1.5 1.7 2.2 1.7 3.200a1.7 1.7 0 0 1-3.4 0c0-1 .7-1.7 1.7-3.200z",
    alvo: "w:c 7 7 5|az:c 7 7 5|s:M10.5 12l1.5-1.5 3 3-1.5 1.500z|az1:M5 6h4v2h-4z",
    buscar: "pe2:c 7 7 4.5|n:c 7 7 4.5|s:M10 11.500l1.5-1.5 3.5 3.5-1.5 1.500z",
    importar: FL + "|pe1:M0.5 9h5v-2.500l4.5 4-4.5 4v-2.500h-5z",
    exportar: FL + "|vd1:M6 9h4.500v-2.500l5 4-5 4v-2.500h-4.500z",
    baixar: "n:M1.5 9.500v5h13v-5|pe1:M6 1h4v5h3l-5 5.5-5-5.500h3z",
    enviar: "n:M1.5 9.500v5h13v-5|vd1:M6 11.500h4v-5h3l-5-5.5-5 5.500h3z",
    calculadora: "b:M3.5 1.500h9v13h-9z|n:M3.5 1.500h9v13h-9z|az2:M5 3h6v3h-6z|w:M5 7.500h2v2h-2zM8 7.500h2v2h-2zM5 11h2v2h-2z|am1:M8.5 11h2.500v2h-2.500z",
    planilha: FL + "|vd1:M5 7.500h6v2h-6z|vd:M4.5 7.500h7v5h-7zM8 7.500v5M4.5 9.500h7",
    demolir: "b:M1.5 4.500h5v7h-5z|n:M1.5 4.500h5v7h-5z|vmd:M6.5 4.500h8v7h-8z|vm:M8 5.500l5 5M13 5.500l-5 5",
    novaFolha: "w:M1.5 2.500h11v9h-11z|n:M1.5 2.500h11v9h-11z|vd1:c 11.5 11 4|wl:M11.5 8.800v4.400M9.3 11h4.4",
    gerarPranchas: "a:M4.5 1.500h10v8h-10z|n:M4.5 1.500h10v8h-10z|w:M1.5 4.500h10v8h-10z|az:M1.5 4.500h10v8h-10z|am1:M12 8l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z",
    alerta: "am1:M8 1.500l7 13h-14z|am:M8 1.500l7 13h-14z|n:M8 6v4.500M8 12v1.5",
    ajustes: "n:M1.5 3.500h13M1.5 8h13M1.5 12.500h13|rx1:M4 2h3v3h-3zM9.5 6.500h3v3h-3zM5 11h3v3h-3z",
    contorno: "ma2:M2.5 3.500h7v4h4v6h-11z|ma:M2.5 3.500h7v4h4v6h-11z|az1:M1 2h3v3h-3zM12 12h3v3h-3z",
    familiaNova: C16 + "|n:M8 1.500l6 3v7l-6 3-6-3v-7zM2 4.500l6 3 6-3M8 7.500v7|vd1:c 12 12 3.5|wl:M12 10v4M10 12h4",
    disciplinas: "ma1:M1.5 1.500h6v6h-6z|az1:M8.5 1.500h6v6h-6z|vd1:M1.5 8.500h6v6h-6z|am1:M8.5 8.500h6v6h-6z",
    /* a aba de delimitar o revestimento (js/bimdelimitaui.js): a forma em azul e, em papel, os pontos que se clicam. Colocar = cheio no vazio; Tirar = o buraco no cheio */
    dlRet: "az2:M2.5 3.5h11v9h-11z|az:M2.5 3.5h11v9h-11z|w:M1.5 2.5h3v3h-3zM11.5 10.5h3v3h-3z|n:M1.5 2.5h3v3h-3zM11.5 10.5h3v3h-3z",
    dlRetas: "az2:M2.5 12.5l2-9 5 3.5 4-4v9.5z|az:M2.5 12.5l2-9 5 3.5 4-4v9.5z|w:c 4.5 3.5 1.4;c 9.5 7 1.4;c 2.5 12.5 1.4|n:c 4.5 3.5 1.4;c 9.5 7 1.4;c 2.5 12.5 1.4",
    dlArco: "az2:M2.5 12.5a5.5 5.5 0 0 1 11 0z|az:M2.5 12.5a5.5 5.5 0 0 1 11 0|w:c 2.5 12.5 1.4;c 13.5 12.5 1.4;c 8 7 1.4|n:c 2.5 12.5 1.4;c 13.5 12.5 1.4;c 8 7 1.4",
    dlCurva: "az:M2 11c2-9 4-9 6-3s4 5 6-3.5|w:c 2 11 1.4;c 8 8 1.4;c 14 4.5 1.4|n:c 2 11 1.4;c 8 8 1.4;c 14 4.5 1.4",
    dlCirc: "az2:c 8 8 6|az:c 8 8 6|n:M8 8h6|s:c 8 8 1.3",
    dlElipse: "az2:e 8 8 6.5 4|az:e 8 8 6.5 4|s:c 8 8 1.3",
    dlAltura: "w:M1.5 1.5h8v13h-8z|az1:M1.5 7.5h8v7h-8z|n:M1.5 1.5h8v13h-8z|az:M0.5 7.5h10|n:M13.5 7.5v7M12 9l1.5-1.5 1.5 1.5M12 13l1.5 1.5 1.5-1.5",
    dlProntas: "w:M1.5 1.5h13v13h-13z|az1:M4.5 14.5v-5a3.5 3.5 0 0 1 7 0v5z|n:M1.5 1.5h13v13h-13z|az:M4.5 14.5v-5a3.5 3.5 0 0 1 7 0v5",
    dlPor: "w:M1.5 1.5h13v13h-13z|n:M1.5 1.5h13v13h-13z|az1:M4.5 4.5h7v7h-7z|az:M4.5 4.5h7v7h-7z",
    dlTirar: "az1:M1.5 1.5h13v13h-13z|az:M1.5 1.5h13v13h-13z|w:M4.5 4.5h7v7h-7z|vm:M4.5 4.5h7v7h-7z",
    /* Modificar */
    propriedades: "w:M2.5 1.5h11v13h-11z|a:M2.5 1.5h11v3h-11z|n:M2.5 1.5h11v13h-11zM2.5 4.5h11|az1:M4 6h3v2h-3zM4 9h3v2h-3zM4 12h3v1.5h-3z|nt:M8.5 7h3.5M8.5 10h3.5M8.5 12.5h3.5",
    categorias: "a:M1.5 2.5h13l-5 6v5l-3-1.5v-3.5z|n:M1.5 2.5h13l-5 6v5l-3-1.5v-3.5z|rx1:M4.5 4h2v2h-2zM8.5 4h2v2h-2z",
    colarAlinhado: "ma2:M2.5 2.5h9v11h-9z|ma:M2.5 2.5h9v11h-9z|b:M4.5 1.5h5v2h-5z|n:M4.5 1.5h5v2h-5z|w:M6.5 6.5h8v8h-8z|n:M6.5 6.5h8v8h-8z|az1:M8 9h5v1h-5zM8 11.5h3v1h-3z",
    unir: "a:M1.5 1.5h8v8h-8z|n:M1.5 1.5h8v8h-8z|vd2:M6.5 6.5h8v8h-8z|vd1:M6.5 6.5h3v3h-3z|vd:M6.5 6.5h8v8h-8z",
    canto: "a:M2.5 1.5h4v8h8v4h-12z|n:M2.5 9.5v-8h4v8h8v4h-8|az1:M2 9h5v5h-5z|az:M2.5 9.500h4v4h-4z",
    alinhar: "az:M1.5 1v14M2.5 1v14|b:M4.5 2.5h10v4h-10zM4.5 9.500h6v4h-6z|n:M4.5 2.5h10v4h-10zM4.5 9.500h6v4h-6z",
    espelhar: "b:M1.5 13.500v-9l5 9z|n:M1.5 13.500v-9l5 9z|azd:M8 1v14|az1:M14.5 13.500v-9l-5 9z|az:M14.5 13.500v-9l-5 9z",
    girar: "b:M5.5 6.500h6v6h-6z|n:M5.5 6.500h6v6h-6z|az:M2.5 11.500a6.5 6.5 0 0 1 9-9|az1:M10 0.500l5 2.5-4.5 3.500z",
    aparar: "n:M1.5 4.500h9v10M1.5 5.500h8v9|vmd:M10.5 4.500h4.500M10.5 4.500v-4|vm1:c 10.5 5 1.8",
    dividir: "b:M1.5 5.500h5v5h-5zM9.5 5.500h5v5h-5z|n:M6.5 5.500h-5v5h5M9.5 5.500h5v5h-5|az:M8 1.500v13|az1:M6 1h4l-2 2.500zM6 15h4l-2-2.500z",
    cadeado: "am1:M2.5 7.500h11v7h-11z|am:M2.5 7.500h11v7h-11z|n:M5.5 7.500v-3a2.5 2.5 0 0 1 5 0v3|wl:M8 9.500v3",
    destravado: "am2:M2.5 7.500h11v7h-11z|am:M2.5 7.500h11v7h-11zM8 9.500v3|n:M5.5 7.500v-3a2.5 2.5 0 0 1 5-.5",
    elevar: "b:M2.5 10.500h11v4h-11z|n:M2.5 10.500h11v4h-11z|az1:M6.5 9v-4h-2.500l4-4 4 4h-2.500v4z|az:M6.5 9v-4h-2.500l4-4 4 4h-2.500v4z",
    apoiar: "c:M1.5 12.500h13v2h-13z|n:M1.5 12.500h13v2h-13z|az1:M6.5 1.500v5h-2.500l4 4.5 4-4.500h-2.500v-5z|az:M6.5 1.500v5h-2.500l4 4.5 4-4.500h-2.500v-5z",
    desagrupar: "a:M1.5 1.500h6v6h-6z|n:M1.5 1.500h6v6h-6z|az2:M8.5 8.500h6v6h-6z|az:M8.5 8.500h6v6h-6z|vm:M10 6l3.5-3.500M10 2.500l3.5 3.5",
    mover: "az:M1.5 8h11M8 1.500v13|az1:M11 5l4 3-4 3zM5 5l-4 3 4 3zM5 4.500l3-3.5 3 3.500zM5 11.500l3 3.5 3-3.500z",
    fechar: "n:M3.5 3.500l9 9M12.5 3.500l-9 9",
    /* Anotar */
    cotaContinua: "rx:M1 6.500h14M2.5 3.500v9M8 3.500v9M13.5 3.500v9M1.5 7.500l2-2M7 7.500l2-2M12.5 7.500l2-2",
    cotasAuto: "rx:M1 9.500h10M2.5 6.500v7M9.5 6.500v7M1.5 10.500l2-2M8.5 10.500l2-2|am1:M12 1l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z",
    cotaRadial: "a:c 8 8 6.5|n:c 8 8 6.5|rx:M8 8l4.5-4.5|rx1:c 8 8 1.2;c 12.3 3.7 1.2",
    cotaDiametro: "a:c 8 8 6.5|n:c 8 8 6.5|rx:M3.5 12.500l9-9|rx1:c 3.7 12.3 1.2;c 12.3 3.7 1.2",
    cotaNivel: "n:M1 11.500h14|rx1:M3.5 7.500h7l-3.5 4z|rx:M3.5 7.500h7l-3.5 4zM7 7.500v-4h7",
    arredondar: "n:M2.5 14v-6a5.5 5.5 0 0 1 11 0v6|rx1:M1 12h3v3h-3zM12 12h3v3h-3z",
    tiposTexto: "rx1:M1 2.500h9v2.500h-3.200v8.500h-2.600v-8.500h-3.200z|n:M9.5 8.500h5.500M12.5 8.500v6",
    simbolo: "rx2:c 8 8 6.5|rx:c 8 8 6.500M5 11.500l3-7 3 7M6 9.500h4",
    chave: "am1:c 5 10.5 3.5|am:c 5 10.5 3.500M7.5 8l6-6M11 4.500l2.5 2.500M9 6.500l2 2|w:c 4.5 11 1.1",
    medirLongo: "am:M2 13l3.5-7 4 3.5 4.5-7|am1:M0.5 11.500h3v3h-3zM4 4.500h3v3h-3zM8 8h3v3h-3zM12.5 1h3v3h-3z",
    /* Vista e Gerenciar */
    renderIa: "b:M1.5 5.500h3l1-2h3v10h-7z|a:M1.5 5.500h13v8h-13z|n:M8.5 3.500h-3l-1 2h-3v8h13v-6|pe1:c 7.5 9.5 2.5|pe:c 7.5 9.5 2.5|rx1:M12 0.5l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z",
    galeriaRenders: "b:M4.5 1.500h10v8h-10z|n:M4.5 1.500h10v8h-10z|pe2:M1.5 5.500h10v8h-10z|vd1:M1.5 13.500l3-4 2.5 2.5 1.5-1.5 3 3z|am1:c 9 7.8 1|n:M1.5 5.500h10v8h-10z",
    construirDemolir: "vmd:M1.5 2.500h5v5h-5z|vd1:M9.5 8.500h5v5h-5z|vd:M9.5 8.500h5v5h-5z|az:M9 2.500h4.500v3.500M2.5 9.500v3.500h4.5|az1:M11.5 5.500h4l-2 2.500zM6.5 11v4l2.5-2z",
    desCirculo: "nd:c 7 9 5.5|az:c 7 9 5.500M11 5l3.5-3.5|az1:M12 1h3v3h-3z",
    ia: "a:M3.5 3.500h9v9h-9z|n:M3.5 3.500h9v9h-9zM6 3.500v-2M10 3.500v-2M6 14.500v-2M10 14.500v-2M3.5 6h-2M3.5 10h-2M14.5 6h-2M14.5 10h-2|rx1:M8 4.500l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z",
    template: FL + "|pe:M6 8l-2 2 2 2M9 8l2 2-2 2",
    modelosAbertos: "a:M1.5 1.500h8v8h-8z|n:M1.5 1.500h8v8h-8z|pe2:M5.5 5.500h9v9h-9z|pe1:M5.5 5.500h9v2.500h-9z|pe:M5.5 5.500h9v9h-9z",
    vassoura: "ma:M14 1.500l-6 7M14.5 2l-6 7|am1:M6 7l4 3.5-3.5 4h-5c2-1.5 3-4 4.5-7.500z|am:M6 7l4 3.5-3.5 4h-5c2-1.5 3-4 4.5-7.500zM5 14.500l2-3.5",
    livro: "az1:M2.5 1.500h11v11h-11z|az:M2.5 1.500h11v11h-11z|az3:M2.5 1.500h2.500v11h-2.500z|w:M2.5 12.500h11v2h-11z|n:M2.5 12.500h11v2h-11z|wl:M7 4.500h4.500M7 7h3",
    relatorio: FL + "|nt:M5 7.500h6M5 9.500h6|az1:M5 11h2v2.500h-2zM8 10h2v3.500h-2z",
    grafico: "n:M1.5 1.500v13h13|b:M3.5 9h2.500v5h-2.500z|az2:M7 6h2.500v8h-2.500z|az1:M10.5 3h2.500v11h-2.500z|n:M3.5 14.5v-5.500h2.500v5.500M7 14.5v-8.500h2.500v8.500M10.5 14.5v-11.500h2.500v11.500",
    pavimentos: "b:M2.5 11l5.5-2.5 5.5 2.5-5.5 2.500z|a:M2.5 8l5.5-2.5 5.5 2.5-5.5 2.500z|n:M2.5 11l5.5 2.5 5.5-2.500M2.5 8l5.5 2.5 5.5-2.5|az1:M2.5 5l5.5-2.5 5.5 2.5-5.5 2.500z|az:M2.5 5l5.5-2.5 5.5 2.5-5.5 2.500z",
    mao: "am2:M4.5 9v-4a1 1 0 0 1 2 0v-2a1 1 0 0 1 2 0v0a1 1 0 0 1 2 0v2a1 1 0 0 1 2 0v5c0 3-1.5 4.5-4 4.500s-3.5-1-4.5-3l-2-3.500a1 1 0 0 1 2.5-1z|n:M4.5 10v-5a1 1 0 0 1 2 0v3M6.5 8v-5a1 1 0 0 1 2 0v5M8.5 8v-4.500a1 1 0 0 1 2 0v4.500M10.5 8v-2.500a1 1 0 0 1 2 0v4.500c0 3-1.5 4.5-4 4.500s-3.5-1-4.5-3l-2-3.500a1 1 0 0 1 2.5-1"
  };

  /* o desenho é do COMANDO quando o mesmo ícone v2 serve a comandos de assunto diferente (só o desenho muda) */
  var CMD_G = { "gerar-ambientes": "gerarAmbientes", "tracar-auto": "tracarAuto", "eletroduto": "eletroduto", "ele-projeto": "raio", "ele-circ-auditar": "circAuditar", "ele-fiacao": "fiacao", "modelos-vista": "modelosVista", "conc-sugerir": "concSugerir",
    "selecionar-id": "selecionarId", "opcoes-projeto": "opcoesProjeto", "gerenc-estilos-linha": "estilosLinha", "fx-alternar-janelas": "janelas", "fx-fechar-inativas": "fecharInativas", "tubo": "tubo", "marm-ambiente": "parede", "met-calc-calcular": "calcular", "mad-eng-calcular": "calcular", "extrusao": "extrusao", "blocok-pecas": "explodirPecas",
    "inf-agua-abrir": "chuva", "inf-quim-abrir": "quimica", "inf-dren-abrir": "drenagem", "inf-rede-abrir": "redeAgua", "inf-esgoto-abrir": "redeEsgoto", "inf-tanque-abrir": "tanque", "inf-lote-abrir": "loteamento", "inf-bueiro-abrir": "bueiro",
    "inf-ilum-abrir": "poste", "inf-sinal-abrir": "placaVia", "inf-cont-abrir": "contencao", "cont-muro": "contencao", "cont-cortina": "contencao", "cont-tirante": "contencao", "cont-grampeado": "contencao", "cont-rebaixo": "contencao", "terra-equip": "superficies", "terra-aterro": "superficies", "barragem-terra": "superficies", "ferrovia-via": "superficies", "tunel-ferradura": "superficies", "inf-ponte-abrir": "ponte", "inf-pav-abrir": "pavimentacao", "inf-entorno-abrir": "entorno3d", "inf-sup-abrir": "superficies", "inf-mapa-abrir": "terrenoMapa",
    "inf-via-corredor": "corredor", "inf-greide": "greide", "inf-via-secao": "secaoVia", "p11-eixo": "eixoVia", "inf-sup-calor": "compararSup", "ajustar-tudo-paredes": "ajustarParedes" };
  var CMD_M = { "desfazer": "desfazer", "refazer": "refazer", "fx-modificar": "modificar", "fx-linhas-finas": "linhasFinas", "fx-alternar-janelas": "janelas", "fx-fechar-inativas": "fecharInativas", "plotar": "imprimir", "pdf-folha": "pdf", "pdf-lote": "pdf", "pranchaviva": "pranchaViva", "prancha-viva": "pranchaViva",
    "conexao": "conexao", "aparelho": "pia", "tracar-ambiente": "varinha", "tracar-projeto": "varinha", "ifc-instalacoes-hid": "importar", "ifc-instalacoes": "importar", "qib-importar": "importar", "ele-m-caixa": "tomada", "dispositivo-eletrico": "tomada",
    "p7-cota-arco": "angulo", "p7-cota-inclinacao": "angulo", "cota-coordenada": "cotaLinear", "cota-furacao": "cotaLinear", "elevacao-interior": "elevacoes", "cotar-vista": "cotaLinear", "tubo": "tubo", "mover-preciso": "mover", "p7-cota-linear": "cotaLinear", "planta-estrutural": "projetoEstrutural" };

  /* a cor de significado dos ícones que seguem no desenho v2 (sem nome aqui = azul, a cor de modelar) */
  var COR_NOMES = {
    vm: "fechar proibido clash demolir extintor subtrair desconexao placaBase aparar",
    am: "area sol lampada lampadaEmb raio abrir pasta alerta medir medirLongo regua tomada docEletrico pranchaEletrica quadro pontos estrela varinha balanca caminhao guindaste cadeado destravado chave fases eletrocalha galpao via editar",
    vd: "check terreno arvore subregiao plataforma divisa curvas entorno familiaNova janelaNova unir auditar conferirModulacao furoConferir excel planilha dinheiro checklist apresentar olho exportar enviar pontosLevantamento novaFolha similar",
    pe: "janela pia pluvial calha nuvem ciclo link importar baixar legendaTubulacao acessorioTubo buscar vento ifcFabricacao modelosAbertos camera vr voo pessoa pessoas template reciclar",
    rx: "nota etiqueta texto tiposTexto cotaLinear cotaContinua cotaSelecao cotasAuto cotaRadial cotaDiametro cotaNivel cotaOculta cotarIguais angulo simbolo numerar tabela lista paleta filtro ia renderIa materiais livro relatorio mascara assinar calendario localizarSubstituir perfilCoord arredondar criterios",
    ma: "telhado telhadoAuto telhadoAmbientes telhadoParam telhadoBorda tesoura terca telha platibanda madeira pergolado deck chapasFitas inserirModulo rodape paredecebola bloco planoCorte listaCorte forroEstrutura noTrelica mesa cebola sanca sondagem insumo estoque graute armadura"
  };
  var COR = {}; (function () { for (var k in COR_NOMES) { var l = COR_NOMES[k].split(" "); for (var i = 0; i < l.length; i++) COR[l[i]] = k; } })();

  function prim(t) {
    if (t.charAt(0) === "M") return '<path d="' + t + '"/>';
    var q = t.indexOf("M"), resto = q > 0 ? '<path d="' + t.slice(q) + '"/>' : "", p = (q > 0 ? t.slice(0, q) : t).split(/\s+/);   /* "c 8 8 6M1 2h3": círculo seguido de caminho */
    if (p[0] === "e") return '<ellipse cx="' + p[1] + '" cy="' + p[2] + '" rx="' + p[3] + '" ry="' + p[4] + '"/>' + resto;
    return '<circle cx="' + p[1] + '" cy="' + p[2] + '" r="' + p[3] + '"/>' + resto;
  }
  /* CONTORNO PRETO (26/12/2026, pedido do RT da RA: "as linhas que delimitam tem que ser linha preta... e as cores com um pouquinho de
     transparência"). O desenho continua escrito com a linha da cor; aqui se separa o que DELIMITA (preto, ix-ct) do que É a cor:
       - traço de cor que fecha a forma (termina em z, círculo, elipse) ou que acompanha a borda de um cheio do mesmo desenho → contorno;
       - traço de cor solto (a linha da cota, o fio, a seta de eixo) → continua na cor: ele não delimita nada, ele é o assunto.
     ⚠ Pintar todo traço de cor de preto apagava o significado: a cota roxa, os três fios e o eixo viravam o mesmo risco. */
  function pedacos(p) {   /* "M…zM…" e "c 8 8 6M1 2h3" em partes */
    var o = [], i = p.charAt(0) === "M" ? 0 : p.indexOf("M"); if (i < 0) return [p];
    if (i > 0) o.push(p.slice(0, i));
    return o.concat(p.slice(i).split(/(?=M)/));
  }
  function borda(p, cheios) {
    if (p.charAt(0) !== "M" || /z\s*$/.test(p)) return true;
    for (var i = 0; i < cheios.length; i++) if (cheios[i].indexOf(p) >= 0) return true;
    return false;
  }
  /* cheio de cor escrito SEM linha: nestes o cheio é a própria figura (a seta, a letra, o selo) e leva o contorno; nos outros é um detalhe
     dentro da figura (a faixa clara do tubo, o brilho) e contornar cada um viraria um borrão a 16 px */
  var CONTORNAR = {}; "baixar enviar importar exportar texto tiposTexto pdf mover disciplinas check niveis auditar novaFolha familiaNova fecharInativas".split(" ").forEach(function (n) { CONTORNAR[n] = 1; });
  function corpo(def, contornar) {
    var h = "", ls = def.split("|"), i, m, q, ps, s, k, cheios = [], ct, c2;
    for (i = 0; i < ls.length; i++) if (/^(?:az|pe|vd|vm|am|rx|ma)[123]:|^[abcsw]:/.test(ls[i])) cheios.push(ls[i]);
    for (i = 0; i < ls.length; i++) {
      q = ls[i].indexOf(":"); if (q < 0) continue;
      k = ls[i].slice(0, q); ps = ls[i].slice(q + 1).split(";"); s = ""; ct = ""; c2 = /^(?:az|pe|vd|vm|am|rx|ma)$/.test(k);
      for (m = 0; m < ps.length; m++) if (ps[m]) {
        if (!c2) { s += prim(ps[m]); continue; }
        pedacos(ps[m]).forEach(function (p) { if (borda(p, cheios)) ct += prim(p); else s += prim(p); });
      }
      if (s) h += '<g class="ix-' + k + '">' + s + "</g>";
      if (contornar && /^(?:az|pe|vd|vm|am|rx|ma)1$/.test(k)) for (m = 0; m < ps.length; m++) pedacos(ps[m]).forEach(function (p) {
        if (!p) return; for (var z = 0; z < ls.length; z++) if (z !== i && ls[z].indexOf(p) >= 0) return;   /* já tem linha */
        ct += prim(p);
      });
      if (ct) h += '<g class="ix-ct">' + ct + "</g>";
    }
    return h;
  }
  var CACHE = {};
  function montar(tab, nome, grade) { var k = grade + nome; if (!CACHE[k]) CACHE[k] = corpo(tab[nome], grade === 16 && CONTORNAR[nome]); return CACHE[k]; }
  function tem(o, k) { return !!k && Object.prototype.hasOwnProperty.call(o, k); }

  var MARCA = '<defs><linearGradient id="@a" gradientUnits="userSpaceOnUse" x1="317" y1="121.6" x2="317" y2="277.1"><stop offset="0" stop-color="#1d446f"/><stop offset="1" stop-color="#0b1d35"/></linearGradient><linearGradient id="@i" gradientUnits="userSpaceOnUse" x1="259.1" y1="92.6" x2="394.3" y2="83"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d9ec"/></linearGradient>' +
    '<linearGradient id="@j" gradientUnits="userSpaceOnUse" x1="162.5" y1="198.9" x2="120.7" y2="282.6"><stop offset="0" stop-color="#947c17"/><stop offset="0.16" stop-color="#927c1a"/><stop offset="0.28" stop-color="#717930"/><stop offset="0.47" stop-color="#20713f"/><stop offset="0.59" stop-color="#176c58"/><stop offset="0.81" stop-color="#25588c"/><stop offset="0.97" stop-color="#295394"/><stop offset="1" stop-color="#295394"/></linearGradient>' +
    '<linearGradient id="@k" gradientUnits="userSpaceOnUse" x1="278.4" y1="335.3" x2="220.5" y2="306.3"><stop offset="0" stop-color="#000a18" stop-opacity="0"/><stop offset="1" stop-color="#000a18" stop-opacity="0.72"/></linearGradient>' +
    '<linearGradient id="@l" gradientUnits="userSpaceOnUse" x1="162.5" y1="198.9" x2="162.5" y2="458"><stop offset="0" stop-color="#1d446f"/><stop offset="1" stop-color="#0b1d35"/></linearGradient><linearGradient id="@m" gradientUnits="userSpaceOnUse" x1="104.6" y1="169.9" x2="239.8" y2="160.2"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d9ec"/></linearGradient>' +
    '<linearGradient id="@n" gradientUnits="userSpaceOnUse" x1="201.2" y1="179.5" x2="201.2" y2="438.7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe8f3"/></linearGradient><linearGradient id="@o" gradientUnits="userSpaceOnUse" x1="355.7" y1="102.3" x2="355.7" y2="361.4"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe8f3"/></linearGradient>' +
    '<linearGradient id="@p" gradientUnits="userSpaceOnUse" x1="201.2" y1="244.3" x2="160" y2="295.6"><stop offset="0" stop-color="#071529" stop-opacity="0.62"/><stop offset="0.35" stop-color="#071529" stop-opacity="0.26"/><stop offset="1" stop-color="#071529" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="@b" gradientUnits="userSpaceOnUse" x1="201.2" y1="244.3" x2="149.7" y2="308.4"><stop offset="0" stop-color="#ffd528" stop-opacity="0.34"/><stop offset="1" stop-color="#ffd528" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="@c" gradientUnits="userSpaceOnUse" x1="355.7" y1="296.6" x2="391.7" y2="251.8"><stop offset="0" stop-color="#071529" stop-opacity="0.4"/><stop offset="0.4" stop-color="#071529" stop-opacity="0.12"/><stop offset="1" stop-color="#071529" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="@d" gradientUnits="userSpaceOnUse" x1="355.7" y1="296.6" x2="396.8" y2="245.4"><stop offset="0" stop-color="#468fff" stop-opacity="0.36"/><stop offset="1" stop-color="#468fff" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="@e" gradientUnits="userSpaceOnUse" x1="162.5" y1="198.9" x2="252.9" y2="166.8"><stop offset="0" stop-color="#ffec9e"/><stop offset="1" stop-color="#ffe268"/></linearGradient>' +
    '<linearGradient id="@f" gradientUnits="userSpaceOnUse" x1="175.7" y1="205.4" x2="133.8" y2="289.1"><stop offset="0" stop-color="#9e8419"/><stop offset="0.16" stop-color="#9c841b"/><stop offset="0.25" stop-color="#83822e"/><stop offset="0.44" stop-color="#327a42"/><stop offset="0.47" stop-color="#227944"/><stop offset="0.56" stop-color="#197556"/><stop offset="0.75" stop-color="#216488"/><stop offset="0.88" stop-color="#2b599d"/><stop offset="1" stop-color="#2b599e"/></linearGradient>' +
    '<linearGradient id="@g" gradientUnits="userSpaceOnUse" x1="175.7" y1="205.4" x2="279.3" y2="412.7"><stop offset="0" stop-color="#ffd528"/><stop offset="0.16" stop-color="#fbd52c"/><stop offset="0.22" stop-color="#e5d341"/><stop offset="0.34" stop-color="#98cb5f"/><stop offset="0.47" stop-color="#37c36d"/><stop offset="0.5" stop-color="#2cc272"/><stop offset="0.66" stop-color="#29b2b4"/><stop offset="0.81" stop-color="#3f98f1"/><stop offset="0.91" stop-color="#468fff"/><stop offset="1" stop-color="#468fff"/></linearGradient>' +
    '<linearGradient id="@h" gradientUnits="userSpaceOnUse" x1="214.3" y1="186.1" x2="182.3" y2="213.3"><stop offset="0" stop-color="#00101f" stop-opacity="0"/><stop offset="1" stop-color="#00101f" stop-opacity="0.17"/></linearGradient><linearGradient id="@q" x1=".1" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#1c4c80"/><stop offset="1" stop-color="#0a1d39"/></linearGradient>' +
    '<radialGradient id="@r" cx=".74" cy=".16" r=".75"><stop offset="0" stop-color="#5fa8ef" stop-opacity="0.42"/><stop offset="1" stop-color="#5fa8ef" stop-opacity="0"/></radialGradient></defs><rect x="6" y="6" width="500" height="500" rx="112" fill="url(#@q)"/><rect x="6" y="6" width="500" height="500" rx="112" fill="url(#@r)"/>' +
    '<polygon points="317,251.2 317,121.6 259.1,92.6 259.1,222.2" fill="url(#@a)" stroke="url(#@a)" stroke-width=".5" stroke-linejoin="round"/><polygon points="317,121.6 394.3,83 336.4,54 259.1,92.6" fill="url(#@i)" stroke="url(#@i)" stroke-width=".5" stroke-linejoin="round"/><polygon points="239.8,289.8 317,380.7 259.1,351.8 181.8,260.8" fill="url(#@j)" stroke="url(#@j)" stroke-width=".5" stroke-linejoin="round"/>' +
    '<polygon points="239.8,289.8 317,380.7 259.1,351.8 181.8,260.8" fill="url(#@k)"/><polygon points="162.5,458 162.5,198.9 104.6,169.9 104.6,429" fill="url(#@l)" stroke="url(#@l)" stroke-width=".5" stroke-linejoin="round"/><polygon points="162.5,198.9 239.8,160.2 181.8,131.3 104.6,169.9" fill="url(#@m)" stroke="url(#@m)" stroke-width=".5" stroke-linejoin="round"/>' +
    '<polygon points="162.5,458 239.8,419.4 239.8,289.8 162.5,198.9" fill="url(#@n)" stroke="url(#@n)" stroke-width=".5" stroke-linejoin="round"/><polygon points="317,251.2 394.3,342.1 394.3,83 317,121.6" fill="url(#@o)" stroke="url(#@o)" stroke-width=".5" stroke-linejoin="round"/><polygon points="162.5,198.9 239.8,289.8 239.8,400.4 162.5,309.4" fill="url(#@p)"/>' +
    '<polygon points="162.5,198.9 239.8,289.8 239.8,400.4 162.5,309.4" fill="url(#@b)"/><polygon points="317,251.2 394.3,342.1 394.3,252.3 317,161.3" fill="url(#@c)"/><polygon points="317,251.2 394.3,342.1 394.3,252.3 317,161.3" fill="url(#@d)"/><polygon points="175.7,205.4 252.9,166.8 239.8,160.2 162.5,198.9" fill="url(#@e)" stroke="url(#@e)" stroke-width=".5" stroke-linejoin="round"/>' +
    '<polygon points="175.7,205.4 330.2,387.3 317,380.7 162.5,198.9" fill="url(#@f)" stroke="url(#@f)" stroke-width=".5" stroke-linejoin="round"/><polygon points="175.7,205.4 252.9,166.8 407.4,348.7 330.2,387.3" fill="url(#@g)" stroke="url(#@g)" stroke-width=".5" stroke-linejoin="round"/><polygon points="175.7,205.4 252.9,166.8 407.4,348.7 330.2,387.3" fill="url(#@h)"/>';

  var IconesBim = {
    GRANDES: G, MIUDOS: MIUDOS, COR: COR, CORES: ["az", "pe", "vd", "vm", "am", "rx", "ma"],
    /* o svg do ícone no modelador; "" = não há desenho novo (quem chama usa o Icones.get, que já sai com a cor de significado) */
    svg: function (nome, tam, comando) {
      var t = tam || 16, grande = t >= 24, T2 = grande ? G : MIUDOS, C2 = grande ? CMD_G : CMD_M, n = tem(C2, comando) && tem(T2, C2[comando]) ? C2[comando] : nome;
      if (!tem(T2, n)) return "";
      var v = grande ? 32 : 16;
      return '<svg class="ic-svg ix-svg" data-ic="' + nome + '" data-ix="' + n + '" viewBox="0 0 ' + v + " " + v + '" width="' + t + '" height="' + t + '" fill="none" stroke-linecap="butt" stroke-linejoin="round" aria-hidden="true" style="flex:0 0 auto"><g stroke-width="1">' + montar(T2, n, v) + "</g></svg>";
    },
    /* O ÍCONE 2027 (pedido 168, 26/12/2026): o elemento real em isométrica sobre a base da disciplina. São uns cem traços por ícone; com uma
       centena de botões na tela isso pesaria na fita, então vêm prontos numa folha só (img/icones/nativbim-27-*.webp, feita por
       tools/icones-nativbim/entregar.js) e o css/bim-estudio.css escolhe a folha clara ou a escura (.ix27).
       ⚠ Só de 24 px para cima: em 16 a base some e o desenho vira mancha, e o miúdo de uma cor lê melhor.
       ⚠ Continua sendo um <svg> com ix-svg, data-ic e data-ix: a fita, o desabilitado e os testes procuram por eles. */
    foto: function (nome, tam, comando) {
      var t = tam || 16, F = global.Icones27, n = tem(CMD_G, comando) && F && F.ORDEM.indexOf(CMD_G[comando]) >= 0 ? CMD_G[comando] : nome, i = F && t >= 24 ? F.ORDEM.indexOf(n) : -1;
      if (i < 0) return "";
      return '<svg class="ic-svg ix-svg ix27" data-ic="' + nome + '" data-ix="' + n + '" viewBox="0 0 64 64" width="' + t + '" height="' + t + '" aria-hidden="true" style="flex:0 0 auto;background-position:' +
        r3(i % F.COLS / (F.COLS - 1) * 100) + "% " + r3(Math.floor(i / F.COLS) / (F.LINHAS - 1) * 100) + '%"></svg>';
    },
    /* o que a casca chama: o ícone 2027; senão o desenho novo quando existe; senão o v2 com o acento na cor do assunto (classe icx-…); "" = ícone desconhecido */
    get: function (nome, tam, comando) {
      var s = this.foto(nome, tam, comando) || this.svg(nome, tam, comando); if (s) return s;
      if (!global.Icones || !global.Icones.solo) return "";
      s = global.Icones.solo(nome, tam || 16);
      return s ? s.replace('class="ic-svg"', 'class="ic-svg icx' + (COR[nome] ? " icx-" + COR[nome] : "") + (s.indexOf("ic-kf") > 0 ? " icx-cheio" : "") + '"') : "";   /* icx-cheio: tem cheio de cor, então a linha dele vira contorno preto */
    },
    /* a cor de significado do ícone v2 ("" = azul, a de sempre) */
    corDe: function (nome) { return COR[nome] || ""; },
    /* a MARCA do NativBIM (aprovada em 23/12/2026: viga amarelo-verde-azul passando na frente dos pilares brancos). Cor fixa: é marca.
       O desenho vem de RA-Equipe/marketing/marca-nativbim/final/NativBIM/icone-pequeno.svg, sem a malha do piso (some a 20 px).
       ⚠ "@" vira um nome novo a cada chamada: duas marcas na tela com o mesmo id de gradiente, e a primeira escondida, apagam a segunda. */
    marca: function (t) {
      var id = "nbm" + (this._seq = (this._seq || 0) + 1);
      return '<svg class="nb-marca" viewBox="0 0 512 512" width="' + (t || 22) + '" height="' + (t || 22) + '" role="img" aria-label="NativBIM">' + MARCA.replace(/@/g, id) + "</svg>";
    }
  };

  global.IconesBim = IconesBim;
  if (typeof module !== "undefined" && module.exports) module.exports = IconesBim;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
