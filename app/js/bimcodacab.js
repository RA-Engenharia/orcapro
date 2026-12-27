/* =====================================================================
 * bimcodacab.js — CÓDIGO DE ACABAMENTO por especificação (motor PURO, ES5, Node-testável).
 *
 * Pedido de 20/12/2026 (caderno executivo): a etiqueta do ambiente leva [código do piso | código do teto] e cada face de parede com
 * acabamento leva um triângulo com o código do revestimento (PT1, RV1…). Os códigos têm de ser AUTOMÁTICOS e ESTÁVEIS por especificação —
 * a mesma especificação é o mesmo código em todos os ambientes e em todas as plantas — e o QUADRO DE REVESTIMENTOS da prancha (fase 2)
 * lê o mesmo motor: { codigo, especificacao, area } por acabamento.
 *
 * DE ONDE VEM A ESPECIFICAÇÃO (a mesma fonte do orçamento — não se inventa nada):
 *   piso   → ambiente.acabPiso          rodapé → ambiente.acabBase
 *   teto   → ambiente.acabForro         parede → a pintura da FACE (op "pintar", js/bimpintar.js: material) ou, sem ela, ambiente.acabParede
 * Sem texto, sem código (o desenho mostra "—" no piso/teto e não põe triângulo): nunca se chuta um acabamento.
 *
 * CLASSES (prefixo): PS piso · RP rodapé · PT pintura/textura de parede · RV revestimento de parede (cerâmica, porcelanato, pedra…) ·
 *                    FG forro de gesso · FR forro de outro material (PVC, madeira, metálico…).
 * NÚMERO: dentro da classe, as especificações DISTINTAS (texto normalizado, sem acento nem caixa) recebem 1, 2, 3… pela ORDEM EM QUE APARECEM
 * no projeto (a ordem dos ambientes do modelo, que só cresce): ambiente novo com especificação nova ganha o PRÓXIMO número e não mexe nos que já
 * estão nas pranchas (ordem alfabética renumerava tudo a cada especificação nova). Só apagar/reordenar ambientes desloca os números; para travar
 * um código no projeto, passe `opcoes.fixos = { "<texto normalizado>": "PT7" }` (ele vale e reserva o número).
 * ⚠ A mesma lista de ambientes, na mesma ordem, é entrada do desenho e do quadro de revestimentos: ela tem de ser a mesma nos dois.
 *
 * Teste: node tools/test-bimcodacab.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r4(v) { return Math.round(v * 10000) / 10000; }

  /* o texto de uma especificação reduzido à CHAVE: minúsculas, sem acento, espaços únicos */
  function chaveDe(t) {
    var s = txt(t).replace(/^\s+|\s+$/g, "").toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
    else s = s.replace(/[áàâãä]/g, "a").replace(/[éèêë]/g, "e").replace(/[íìîï]/g, "i").replace(/[óòôõö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c");
    return s.replace(/\s+/g, " ");
  }

  var RE_REVEST = /(ceram|azulej|porcelan|pastilha|pedra|granit|ardosi|marmor|mosaic|revestiment|cimenticia|tijolinho|ripado|pelicula|laminad)/;
  var RE_PINTURA = /(pintur|tint|acril|latex|textur|massa|verniz|stain|esmalte|reboco|epoxi|grafiato)/;
  var RE_GESSO = /(gesso|drywall)/;
  var ORDEM_CLASSES = ["PS", "RP", "PT", "RV", "FG", "FR"];
  var ROTULO_CLASSE = { PS: "Piso", RP: "Rodapé", PT: "Pintura de parede", RV: "Revestimento de parede", FG: "Forro de gesso", FR: "Forro" };

  /* classe de um acabamento: onde = "piso" | "base" | "parede" | "forro" */
  function classeDe(onde, chave) {
    if (onde === "piso") return "PS";
    if (onde === "base") return "RP";
    if (onde === "forro") return RE_GESSO.test(chave) ? "FG" : "FR";
    if (RE_REVEST.test(chave) && !/^pintur/.test(chave)) return "RV";
    if (RE_PINTURA.test(chave)) return "PT";
    return "RV";   /* parede com acabamento que não é tinta: tratado como revestimento */
  }

  /* ponto dentro de polígono [[x,y]…] */
  function dentro(P, x, y) {
    var d = false;
    for (var i = 0, j = P.length - 1; i < P.length; j = i++) {
      var a = P[i], b = P[j];
      if (((a[1] > y) !== (b[1] > y)) && (x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0])) d = !d;
    }
    return d;
  }
  function fmtNivel(m) { var v = Math.abs(m) < 0.0005 ? 0 : m, s = Math.abs(v).toFixed(2); return v > 0 ? "+" + s : v < 0 ? "-" + s : "0.00"; }
  function fmtArea(a) { var s = r2(a).toFixed(2).replace(".", ","); return s.replace(/,00$/, "").replace(/(,\d)0$/, "$1"); }

  /* a especificação da face de parede de um lado: a região pintada MAIOR (a pintura da face vale mais que o texto geral do ambiente) */
  function especDoLado(lado, amb) {
    var ps = arr(lado.pintura).filter(function (p) { return p && txt(p.material).replace(/\s/g, ""); });
    if (ps.length) {
      var m = ps.reduce(function (a, b) { return num(b.area, 0) > num(a.area, 0) ? b : a; });
      return txt(m.material).replace(/^\s+|\s+$/g, "");
    }
    return txt(amb.acabParede).replace(/^\s+|\s+$/g, "");
  }

  /* montar(ambientes, opcoes) → { porAmb, quadro, de }  (ver o cabeçalho) */
  function montar(ambientes, opcoes) {
    opcoes = opcoes || {};
    var fixos = opcoes.fixos || {}, acum = {}, porClasse = {};   /* acum: "CLASSE|chave" → { classe, chave, especificacao, area, un } */
    function reg(onde, texto, area, un) {
      var esp = txt(texto).replace(/^\s+|\s+$/g, ""); if (!esp) return null;
      var ch = chaveDe(esp), cl = classeDe(onde, ch), id = cl + "|" + ch, o = acum[id];
      if (!o) { o = acum[id] = { classe: cl, chave: ch, especificacao: esp, area: 0, un: un }; (porClasse[cl] = porClasse[cl] || []).push(o); }
      o.area += num(area, 0);
      return id;
    }
    var pegos = {};   /* os números reservados pelos códigos fixos */
    Object.keys(fixos).forEach(function (ch) { var c = txt(fixos[ch]).toUpperCase(), m = /^([A-Z]{2})(\d+)$/.exec(c); if (m) pegos[c] = ch; });
    var rotulos = {}, dados = arr(ambientes).filter(function (a) { return a && a.id != null; });
    /* 1) todas as especificações do projeto (a numeração é global) */
    dados.forEach(function (a) {
      /* PARTE DO PISO: o acabamento geral leva o que sobrou e cada parte entra com o material e a área dela */
      reg("piso", a.acabPiso, a.partesPiso && a.partesPiso.length ? a.areaPisoBase : a.areaPiso, "m2"); reg("forro", a.acabForro, a.areaTeto, "m2"); reg("base", a.acabBase, a.rodape, "m");
      arr(a.partesPiso).forEach(function (p) { if (p) reg("piso", p.material, p.area, "m2"); });
      arr(a.lados).forEach(function (l) {
        if (!l || l.tipo !== "parede") return;
        var ps = arr(l.pintura).filter(function (p) { return p && txt(p.material).replace(/\s/g, ""); });
        if (ps.length) { var tot = ps.reduce(function (s, p) { return s + num(p.area, 0); }, 0); ps.forEach(function (p) { reg("parede", p.material, tot > 0 ? num(l.area, 0) * num(p.area, 0) / tot : num(l.area, 0) / ps.length, "m2"); }); }
        else reg("parede", a.acabParede, l.area, "m2");
      });
    });
    /* 2) o número de cada especificação: pela ORDEM EM QUE APARECE no projeto (ambientes na ordem do modelo), pulando os reservados */
    var codigo = {};
    Object.keys(acum).forEach(function (id) { var o = acum[id], f = txt(fixos[o.chave]).toUpperCase(); if (/^[A-Z]{2}\d+$/.test(f) && f.slice(0, 2) === o.classe) codigo[id] = f; });
    Object.keys(porClasse).forEach(function (cl) {
      var n = 0;
      porClasse[cl].forEach(function (o) {
        var id = cl + "|" + o.chave; if (codigo[id]) return;
        do { n++; } while (pegos[cl + n] && pegos[cl + n] !== o.chave);
        codigo[id] = cl + n;
      });
    });
    function cod(onde, texto) {
      var esp = txt(texto).replace(/^\s+|\s+$/g, ""); if (!esp) return "";
      var ch = chaveDe(esp); return codigo[classeDe(onde, ch) + "|" + ch] || "";
    }
    /* 3) por ambiente: códigos, H, A, nível e os triângulos das faces */
    var porAmb = {};
    dados.forEach(function (a) {
      var r = { piso: cod("piso", a.acabPiso), teto: cod("forro", a.acabForro), base: cod("base", a.acabBase),
        h: a.altura != null && num(a.altura, 0) > 0 ? String(Math.round(num(a.altura, 0) * 100)) : "", a: a.areaPiso != null && num(a.areaPiso, -1) >= 0 ? fmtArea(num(a.areaPiso, 0)) : "",
        nivel: fmtNivel(num(a.deslocBase, 0)), triangulos: [] };
      var P = arr(a.contorno).filter(function (q) { return q && q.length >= 2; });
      if (P.length >= 3) {
        /* só as faces de PAREDE com acabamento e de 40 cm para cima; faces seguidas com o mesmo código viram UM triângulo (na maior delas) */
        var seq = [];
        arr(a.lados).forEach(function (l) {
          if (!l || l.tipo !== "parede") return;
          var L = num(l.comprimento, Math.sqrt(Math.pow(num(l.x1, 0) - num(l.x0, 0), 2) + Math.pow(num(l.z1, 0) - num(l.z0, 0), 2)));
          if (!(L >= 0.4)) return;
          var esp = especDoLado(l, a), c = cod("parede", esp); if (!c) return;
          seq.push({ l: l, L: L, cod: c, esp: esp });
        });
        var grupos = [];
        seq.forEach(function (s) { var g = grupos[grupos.length - 1]; if (g && g.cod === s.cod) g.itens.push(s); else grupos.push({ cod: s.cod, itens: [s] }); });
        grupos.forEach(function (g) {
          var m = g.itens.reduce(function (x, y) { return y.L > x.L ? y : x; }), l = m.l;
          var dx = (num(l.x1, 0) - num(l.x0, 0)) / m.L, dz = (num(l.z1, 0) - num(l.z0, 0)) / m.L;
          var mx = (num(l.x0, 0) + num(l.x1, 0)) / 2, mz = (num(l.z0, 0) + num(l.z1, 0)) / 2, nx = -dz, nz = dx;
          if (!dentro(P, mx + nx * 0.05, mz + nz * 0.05)) { nx = -nx; nz = -nz; if (!dentro(P, mx + nx * 0.05, mz + nz * 0.05)) return; }
          /* a ponta do triângulo aponta para o ambiente: gira o "▽" (ponta em +y) para a normal interna */
          r.triangulos.push({ x: r4(mx), y: r4(mz), nx: r4(nx), ny: r4(nz), ang: r2(Math.atan2(-nx, nz) * 180 / Math.PI), cod: m.cod, especificacao: m.esp, len: r4(m.L) });
        });
      }
      porAmb[String(a.id)] = r;
    });
    /* 4) o quadro (CÓDIGO | ESPECIFICAÇÃO | ÁREA): a ordem é a das classes e do número */
    var quadro = Object.keys(acum).map(function (id) { var o = acum[id]; return { codigo: codigo[id], especificacao: o.especificacao, area: r2(o.area), un: o.un, classe: o.classe, chave: o.chave }; });
    quadro.sort(function (x, y) {
      var cx = ORDEM_CLASSES.indexOf(x.classe), cy = ORDEM_CLASSES.indexOf(y.classe); if (cx !== cy) return cx - cy;
      return (parseInt(x.codigo.slice(2), 10) || 0) - (parseInt(y.codigo.slice(2), 10) || 0);
    });
    return { porAmb: porAmb, quadro: quadro, de: cod };
  }

  var BimCodAcab = { montar: montar, chaveDe: chaveDe, classeDe: classeDe, ROTULO_CLASSE: ROTULO_CLASSE, ORDEM_CLASSES: ORDEM_CLASSES, fmtArea: fmtArea, fmtNivel: fmtNivel };
  global.BimCodAcab = BimCodAcab;
  if (typeof module !== "undefined" && module.exports) module.exports = BimCodAcab;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
