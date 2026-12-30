/* =====================================================================
 * iconesbim.js — MONTA OS ÍCONES DO MODELADOR (família única "NativBIM", 29/12/2026, pedido 263, docs/ICONES-BIM.md)
 *
 * Os desenhos moram em js/icones27.js (carrega antes); as cores dos dois temas, em css/bim-icones.css. Aqui se decide QUAL desenho cada
 * comando usa e se escreve o <svg>. O app fora do modelador continua com o js/icones.js.
 *
 * ⚠ O ícone é VETOR, não folha de imagem: a tela do cliente roda a 100, 125 e 150 % e a folha de 64 px borrava nas três.
 * ⚠ Todo caminho leva a cor escrita (fill/stroke) E uma classe nb-…: a classe troca a cor pelo tema; sem o CSS (exportação, impressão,
 *   arquivo antigo em cache) o ícone ainda aparece, na cor do tema escuro. Só com a classe ele sumiria.
 * ⚠ A classe ix27 no ícone de 24 px para cima é lida por BimShell._encolherPainel (troca o grande pelo miúdo quando o painel encolhe).
 * ===================================================================== */
(function (global) {
  "use strict";

  /* o que cada camada pinta: [classe, cor no escuro]. Corpo (contorno no tema claro) = nb-f */
  var COR = { a: "#ffffff", b: "#cbd8ea", c: "#7e97bc", v: "#5f7ca6", j: "#aeccfb", k: "#4c8df5", K: "#3a6cbe", s: "#eaf0f8", S: "#8fa6c8", e: "#4c8df5", E: "#4078d2", y: "#ffd21a", Y: "#d9ad00", r: "#ff7a72", g: "#2fd27a" };
  var CORPO = "abcjkK";

  /* camada maiúscula vira "k2" na classe: página sem doctype (janela de impressão) lê classe sem diferenciar K de k */
  function cl(c) { var m = c.toLowerCase(); return m === c ? c : m + "2"; }
  function circulos(t) {   /* "c 8 8 6" vira dois arcos: tudo é caminho, uma forma só por camada */
    var p = t.split(/\s+/), x = +p[1], y = +p[2], r = +p[3];
    return "M" + (x - r) + " " + y + "a" + r + " " + r + " 0 1 0 " + (2 * r) + " 0a" + r + " " + r + " 0 1 0 " + (-2 * r) + " 0z";
  }
  /* `meio`: o desenho de 32 servindo ao de 16. O traço de 1 px viraria meio pixel: sobe para 2 (1 px na tela) e o contorno dobra junto. */
  function corpo(def, meio) {
    var h = "", ls = def.split("|"), i, q, k, d, m, cor, c;
    for (i = 0; i < ls.length; i++) {
      q = ls[i].indexOf(":"); if (q < 0) continue;
      k = ls[i].slice(0, q);
      d = ls[i].slice(q + 1).split(";"); for (m = 0; m < d.length; m++) if (d[m].charAt(0) === "c") d[m] = circulos(d[m]);
      d = d.join("");
      if (/^[lt]/.test(k)) {
        cor = k.charAt(1) && k.charAt(1) !== "d" ? k.charAt(1) : "s"; if (!COR[cor]) continue;
        h += '<path class="nb-l nb-l' + cl(cor) + '" fill="none" stroke="' + COR[cor] + '" stroke-width="' + (k.charAt(0) === "t" && !meio ? 1 : 2) + '"' + (/d$/.test(k) ? ' stroke-dasharray="4 2"' : "") + ' d="' + d + '"/>';
        continue;
      }
      cor = k.charAt(0); if (!COR[cor]) continue;
      c = (CORPO.indexOf(cor) >= 0 ? "nb-f " : "nb-t ") + "nb-" + cl(cor) + (k.charAt(1) === "h" ? " nb-h" : "");
      h += '<path class="' + c + '" fill="' + COR[cor] + '" fill-rule="' + (cor === "e" ? "nonzero" : "evenodd") + '" d="' + d + '"/>';
    }
    return h;
  }
  function tem(o, k) { return !!k && Object.prototype.hasOwnProperty.call(o, k); }
  function fam() { return global.Icones27 || { G: {}, M: {}, D: {} }; }
  var CACHE = {}, CACHE_DE = null;
  /* o desenho certo para o tamanho: 32 tem o seu; 24 (a grade do Modificar) e 16 têm os seus; faltando, a metade ou o dobro exato */
  function escolher(n, t) {
    var F = fam(), g = t >= 28 ? ["G", "D", "M"] : t > 20 ? ["D", "G", "M"] : ["M", "G", "D"], i;
    for (i = 0; i < 3; i++) if (F[g[i]] && tem(F[g[i]], n)) return [g[i], g[i] === "G" ? 32 : g[i] === "D" ? 24 : 16, F[g[i]][n]];
    return null;
  }
  function desenhoDe(nome, comando) {
    var C = fam().CMD || {};
    if (tem(C, comando) && escolher(C[comando], 16)) return C[comando];
    if (escolher(nome, 16)) return nome;
    C = fam().NOME || {};   /* o nome do traço v2, que o resto do modelador ainda usa */
    return tem(C, nome) && escolher(C[nome], 16) ? C[nome] : "";
  }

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
    CORES: COR,
    /* o nome do desenho que o comando mostra ("" = a família não tem) */
    desenhoDe: desenhoDe,
    /* o svg da família; "" = não há desenho (quem chama cai no Icones.get) */
    svg: function (nome, tam, comando) {
      var t = tam || 16, n = desenhoDe(nome, comando); if (!n) return "";
      var F = fam(), e = escolher(n, t), meio = e[1] === 32 && t <= 20, sozinho = e[1] === 32 && tem(F.FAGULHO, comando), k = e[0] + n + (meio ? "m" : "") + (sozinho ? "+" : "");
      if (CACHE_DE !== global.Icones27) { CACHE = {}; CACHE_DE = global.Icones27; }
      if (!CACHE[k]) CACHE[k] = corpo(e[2] + (sozinho ? "|" + F.SELO_AUTO : ""), meio);   /* FAGULHO: o comando trabalha sozinho, o desenho não dizia */
      return '<svg class="ic-svg ix-svg nb-svg' + (meio ? " nb-meio" : "") + (t >= 24 ? " ix27" : "") + '" data-ic="' + nome + '" data-ix="' + n + '" viewBox="0 0 ' + e[1] + " " + e[1] + '" width="' + t + '" height="' + t + '" fill="none" aria-hidden="true" style="flex:0 0 auto;background:none">' + CACHE[k] + "</svg>";
    },
    /* o que a casca chama: o desenho da família; senão o traço v2 nas mesmas duas tintas (classe icx); "" = ícone desconhecido */
    get: function (nome, tam, comando) {
      var s = this.svg(nome, tam, comando); if (s) return s;
      if (!global.Icones || !global.Icones.solo) return "";
      s = global.Icones.solo(nome, tam || 16);
      return s ? s.replace('class="ic-svg"', 'class="ic-svg icx"') : "";
    },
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
