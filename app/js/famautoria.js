/* =====================================================================
 * famautoria.js — QUEM CRIOU A FAMÍLIA (motor puro, ES5, Node-testável). 27/12/2026.
 *
 * Pedido do Rogério: "a família deve sair como foi criada no NativBIM, criador Rogério Souza". A identificação sai igual em todo lugar por onde a
 * família sai: o cartão e o editor da biblioteca, os Dados de identidade da peça no modelo, o IFC e o arquivo .opfam (js/familiaui.js, js/bimparam.js).
 *
 * ⚠ Só a família DE FÁBRICA (a biblioteca que vem no programa) leva o nome do Rogério. A que o cliente desenha é do cliente; a cópia de uma de fábrica
 *   é do cliente e guarda de quem é o original; a importada do mercado fica com o autor que veio no arquivo, e sem autor no arquivo não se inventa um.
 * ⚠ Criador é quem fez o MODELO. O fabricante do produto (Tigre, Amanco…) é outro dado e continua no campo dele.
 *
 * ⚠ A biblioteca é da EMPRESA: a família sem criador gravado (feita antes desta versão) não recebe o nome de quem está olhando, porque pode ser de um
 *   colega. O nome entra quando a pessoa cria ou duplica (carimbarNova / aoDuplicar) e fica gravado na família.
 *
 *   de(familia)                   → { app, criador, original }   original = { app, criador } só na cópia
 *   texto(autoria)                → "Criada no NativBIM. Criador: Rogério Souza"
 *   aoDuplicar(copia, base, quem) → grava na cópia a autoria de quem copiou e o original
 *   carimbarNova(familia, quem)   → grava quem criou, se ainda não há
 *   paraArquivo(copia, f, quem)   → põe a autoria na cópia que vai para o arquivo e devolve o autor do cabeçalho
 * ===================================================================== */
(function (global) {
  "use strict";
  var APP = "NativBIM", FABRICA = { app: APP, criador: "Rogério Souza" };
  function txt(v) { return v == null ? "" : String(v).replace(/\s+/g, " ").trim().slice(0, 120); }
  function limpa(a) { return { app: txt(a && a.app), criador: txt(a && a.criador) }; }

  /* a lista de fábrica é marcada "ra" pela biblioteca (js/familiaui.js); lida direto do catálogo ela vem sem marca, e aí vale o prefixo do id do produto —
     família do cliente nasce com id "fam-…", e a guardada ou importada traz a marca dela */
  function deFabrica(f) { return !!f && (f._origem === "ra" || (!f._origem && !f.importada && /^(hid|ra|clim|marc|orc|ele|inc|acs)-/.test(txt(f.id)))); }
  function de(f) {
    var a, g = f && f.autoria;
    if (deFabrica(f)) return { app: FABRICA.app, criador: FABRICA.criador, original: null };   /* a de fábrica não se renomeia: o que vier gravado nela não vale */
    if (g && typeof g === "object" && (g.criador || g.app)) { a = limpa(g); a.original = g.original && (g.original.criador || g.original.app) ? limpa(g.original) : null; return a; }
    if (f && (f._origem === "importada" || f.importada)) return { app: "", criador: "", original: null };
    return { app: APP, criador: "", original: null };
  }
  function texto(a) {
    if (!a || (!a.app && !a.criador)) return "Criador não informado no arquivo";
    var s = a.app ? "Criada no " + a.app + (a.criador ? ". Criador: " + a.criador : "") : "Criador: " + a.criador;
    return s + (a.original && a.original.criador ? ". Original de " + a.original.criador : "");
  }
  function carimbarNova(f, quem) { if (!f.autoria || !(f.autoria.criador || f.autoria.app)) f.autoria = { app: APP, criador: txt(quem) }; return f; }
  function aoDuplicar(c, base, quem) {
    var b = de(base), raiz = b.original && b.original.criador ? b.original : (b.criador || b.app) ? { app: b.app, criador: b.criador } : null;
    c.autoria = { app: APP, criador: txt(quem) }; if (raiz) c.autoria.original = raiz;
    return c;
  }
  /* o arquivo leva a autoria no corpo (quem importar vê de quem é) e no cabeçalho. Família da pessoa sem criador gravado: o autor do arquivo é quem exporta, como sempre foi */
  function paraArquivo(c, f, quem) {
    var a = de(f); if (a.app || a.criador) { c.autoria = { app: a.app, criador: a.criador }; if (a.original) c.autoria.original = a.original; }
    return a.criador || (a.app ? txt(quem) : "");
  }

  var FamAutoria = { VERSAO: 1, APP: APP, FABRICA: FABRICA, de: de, deFabrica: deFabrica, texto: texto, aoDuplicar: aoDuplicar, carimbarNova: carimbarNova, paraArquivo: paraArquivo };
  global.FamAutoria = FamAutoria;
  if (typeof module !== "undefined" && module.exports) module.exports = FamAutoria;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
