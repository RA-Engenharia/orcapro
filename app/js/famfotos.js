/* =====================================================================
 * famfotos.js (FamFotos) — a FOTO DE CATÁLOGO das famílias do modelador (motor PURO, ES5). 27/12/2026.
 *
 * Porta, janela, elétrica, climatização, incêndio, piscina, hidro e metálica mostram a foto do fabricante onde a família aparece com figura, como as
 * peças do hidrossanitário (js/hidfotos.js). A foto ILUSTRA: o 3D não muda. Origem de cada uma em js/famfotosdados.js.
 *
 *   de(famId, tipo)        → { id, foto, fabricante, produto, doc, url, pag, ambiente } ou null. Sem tipo = a família; tipo = { nome, valores }
 *   daPeca(q)              o que não é família: { tipo:"tubo", material } · { tipo, material } (conexão) · { tipo, variante } (acessório) · { aco, fabricante }
 *   naTela(famId, tipoId)  como de(), achando o tipo na biblioteca aberta na tela
 *   origem(r)              "Fabricante, documento, p. N"    dica(r) → "Foto: …"
 *   porSrc(src)            o registro a partir do endereço da imagem (para pôr a origem na dica de quem só tem o src)
 *
 * ⚠ FOTO SÓ NO PRODUTO DELA (a regra do js/hidgaleria.js): tipo de outro fabricante, de outra cor ou de outra forma devolve null e a tela
 *   segue com a figura do modelo. A foto "parecida" faria a pessoa comprar a peça errada.
 * Teste: node tools/test-famfotos.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var PASTA = "img/fam-fotos/";
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function dados() { return dep("FamFotosDados", "./famfotosdados.js") || { itens: [] }; }

  var IDX = null;
  function indice() {
    if (IDX) return IDX;
    IDX = { fam: {}, peca: {}, id: {} };
    arr(dados().itens).forEach(function (it) {
      IDX.id[it.id] = it;
      if (it.fam) IDX.fam[it.fam] = it; else if (it.peca) IDX.peca[it.peca] = it;
    });
    return IDX;
  }
  function reiniciar() { IDX = null; }

  function norm(s) { s = txt(s); return (s.normalize ? s.normalize("NFD").replace(/[̀-ͯ]/g, "") : s).toLowerCase(); }
  /* o tipo sem marca ("(sem produto no catálogo)", "(genérico, sem marca)") aceita a foto da família; o que nomeia outra marca, não */
  function mesmoFabricante(doTipo, daFoto) {
    var a = norm(doTipo), b = norm(daFoto);
    if (!a || /^\((sem|generico)/.test(a)) return true;
    return a.indexOf(b.split(" ")[0]) >= 0 || b.indexOf(a) >= 0;
  }
  function casa(it, tipo) {
    if (!tipo) return true;
    var v = tipo.valores || {}, nome = txt(tipo.nome);
    if (!mesmoFabricante(v.Fabricante, it.fabricante)) return false;
    if (!nome) return true;
    if (it.so && !new RegExp(it.so, "i").test(nome)) return false;
    return !(it.fora && new RegExp(it.fora, "i").test(nome));
  }
  function saida(it) {
    return { id: it.id, foto: PASTA + it.id + ".webp", fabricante: it.fabricante, produto: it.produto, doc: it.doc, url: it.url,
             pag: it.pag == null ? null : it.pag, ambiente: !!it.ambiente };
  }

  function de(famId, tipo) {
    var I = indice(), k = txt(famId);
    var it = Object.prototype.hasOwnProperty.call(I.fam, k) ? I.fam[k] : null;
    return it && casa(it, tipo) ? saida(it) : null;
  }

  function chavePeca(q) {
    if (q.aco) return "aco:" + q.aco;
    if (q.variante) return "acessorio:" + q.tipo + ":" + q.variante;
    if (!q.material) return "";
    return q.tipo === "tubo" ? "tubo:" + q.material : "conexao:" + q.tipo + ":" + q.material;
  }
  function daPeca(q) {
    if (!q) return null;
    var I = indice(), k = chavePeca(q);
    var it = k && Object.prototype.hasOwnProperty.call(I.peca, k) ? I.peca[k] : null;
    if (!it || (q.fabricante && !mesmoFabricante(q.fabricante, it.fabricante))) return null;
    return saida(it);
  }

  function naTela(famId, tipoId) {
    if (!de(famId)) return null;   /* barato: a biblioteca só é consultada para família que tem foto */
    var f = null, t = null, U = global.FamiliaUI;
    try { f = U && U.obter ? U.obter(famId) : null; } catch (e) { f = null; }
    if (!f) { var RA = global.FamiliasRA; try { f = RA && RA.obter ? RA.obter(famId, true) : null; } catch (e2) { f = null; } }
    arr(f && f.tipos).forEach(function (x) { if (x && txt(x.id) === txt(tipoId)) t = x; });
    return de(famId, t);
  }

  function origem(r) { return r ? r.fabricante + ", " + r.doc + (r.pag ? ", p. " + r.pag : "") + (r.ambiente ? " (foto em ambiente)" : "") : ""; }
  function dica(r) { return r ? "Foto: " + origem(r) : ""; }
  function porSrc(src) {
    var s = txt(src), i = s.indexOf(PASTA); if (i < 0) return null;
    var id = s.slice(i + PASTA.length).replace(/\.webp.*$/, ""), I = indice();
    return Object.prototype.hasOwnProperty.call(I.id, id) ? saida(I.id[id]) : null;
  }

  var API = { PASTA: PASTA, de: de, daPeca: daPeca, naTela: naTela, origem: origem, dica: dica, porSrc: porSrc, reiniciar: reiniciar,
              itens: function () { return arr(dados().itens); } };
  global.FamFotos = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
