/* =====================================================================
 * bimguarda.js — A MODELAGEM APAGADA TEM VOLTA (26/12/2026).
 *
 * ⚠ Roteiro do defeito que este arquivo impede de custar trabalho: da 1.2.617 à 1.2.621 a marca de corte chamava a
 * LIXEIRA do editor (`BIM.limpar`) achando que só soltava a seleção. A cena zerava, o editor avisava "edição: []" e a
 * gravação punha a lista VAZIA por cima de 2.084 operações. O defeito foi corrigido; a porta continuava aberta para o
 * próximo. Aqui a regra vale para QUALQUER causa (defeito, lixeira, "Não salvar", projeto novo por cima): antes de a
 * lista vazia (ou muito menor) entrar no lugar da cheia, a cheia vai para o banco DESTE aparelho e a tela oferece trazê-la.
 *
 *  • Nunca impede a gravação: apagar de propósito continua funcionando. Só guarda antes.
 *  • Fica no IndexedDB, fora do Store: não sincroniza, não pesa na nuvem e não entra no backup.
 *  • Motor puro (sem tela). Quem chama: Gestao._bimEdGravarUma e BimProjetosUI (faixa e tela inicial).
 * ===================================================================== */
(function (global) {
  "use strict";
  var PREFIXO = "bimguarda:", MAX_OBRA = 4, MAX_TUDO = 12, MIN_APAGOU = 3, MIN_ENCOLHEU = 40;

  function txt(v) { return String(v == null ? "" : v); }
  function chaveIndice(emp) { return PREFIXO + txt(emp) + ":indice"; }
  function chaveCopia(emp, id) { return PREFIXO + txt(emp) + ":c:" + txt(id); }

  /* "apagou" | "encolheu" | "" — o que esta gravação faz com o que está guardado.
     ⚠ "encolheu" é a metade ou menos: o desfazer tira uma operação por vez e não pode encher o banco de cópias. */
  function julgar(antes, depois) {
    var a = Array.isArray(antes) ? antes.length : 0, d = Array.isArray(depois) ? depois.length : 0;
    if (a >= MIN_APAGOU && d === 0) return "apagou";
    if (a >= MIN_ENCOLHEU && d <= a / 2) return "encolheu";
    return "";
  }

  /* o índice com a entrada nova na frente e o que passou do limite; devolve { indice, sair: [ids] }.
     A mesma modelagem guardada de novo (apagou, trouxe de volta, apagou) troca a antiga em vez de empilhar. */
  function incluir(indice, entrada) {
    var l = (Array.isArray(indice) ? indice : []).filter(function (x) { return x && x.id; }), sair = [], fica = [], porObra = {};
    l = [entrada].concat(l);
    l.forEach(function (x, i) {
      var ob = txt(x.obraId), n = porObra[ob] || 0;
      var igual = i > 0 && ob === txt(entrada.obraId) && x.marca && x.marca === entrada.marca;
      if (igual || n >= MAX_OBRA || fica.length >= MAX_TUDO) { sair.push(x.id); return; }
      porObra[ob] = n + 1; fica.push(x);
    });
    return { indice: fica, sair: sair };
  }

  /* impressão digital barata da lista (tamanho + pontas): 2 mil operações não podem custar um JSON inteiro só para comparar */
  function marca(ops) {
    var l = Array.isArray(ops) ? ops : [], s = l.length + "|";
    [0, Math.floor(l.length / 2), l.length - 1].forEach(function (i) { if (l[i]) s += JSON.stringify(l[i]).slice(0, 400) + "|"; });
    var h = 5381;
    for (var k = 0; k < s.length; k++) h = ((h * 33) ^ s.charCodeAt(k)) >>> 0;
    return l.length + "-" + h.toString(36);
  }

  function banco() { var I = global.Idb; return (I && I.get && I.set) ? I : null; }

  var BimGuarda = {
    julgar: julgar, incluir: incluir, marca: marca, chaveIndice: chaveIndice, chaveCopia: chaveCopia,
    MAX_OBRA: MAX_OBRA, MAX_TUDO: MAX_TUDO,

    listar: function (emp) {
      var I = banco();
      if (!I) return Promise.resolve([]);
      return I.get(chaveIndice(emp)).then(function (l) { return Array.isArray(l) ? l : []; }, function () { return []; });
    },
    obter: function (emp, id) {
      var I = banco();
      if (!I) return Promise.resolve(null);
      return I.get(chaveCopia(emp, id)).then(function (v) { return v || null; }, function () { return null; });
    },

    /* guarda { ops, niveis, d2 }. A cópia entra ANTES do índice: índice sem cópia prometeria o que não existe.
       Em FILA: duas gravações seguidas liam o mesmo índice e uma apagava a entrada da outra.
       Devolve a entrada guardada, ou null quando o banco recusou (quem chama não pode dizer que guardou). */
    guardar: function (emp, dados) {
      var self = this, I = banco();
      if (!I || !dados || !dados.foto || !(dados.foto.ops || []).length) return Promise.resolve(null);
      var em = dados.em || new Date().toISOString();
      var ent = { id: "g" + Date.parse(em).toString(36) + Math.random().toString(36).slice(2, 7), obraId: txt(dados.obraId || "geral"), obraNome: txt(dados.obraNome), em: em, n: dados.foto.ops.length, motivo: txt(dados.motivo || "apagou"), marca: marca(dados.foto.ops) };
      this._fila = (this._fila || Promise.resolve()).then(function () {
        return I.set(chaveCopia(emp, ent.id), dados.foto).then(function () { return self.listar(emp); }).then(function (ix) {
          var r = incluir(ix, ent);
          return I.set(chaveIndice(emp), r.indice).then(function () {
            r.sair.forEach(function (x) { if (I.del) I.del(chaveCopia(emp, x))["catch"](function () {}); });
            return ent;
          });
        });
      }).then(null, function () { return null; });
      return this._fila;
    },
    tirar: function (emp, id) {
      var self = this, I = banco();
      if (!I) return Promise.resolve(false);
      this._fila = (this._fila || Promise.resolve()).then(function () {
        return self.listar(emp).then(function (ix) { return I.set(chaveIndice(emp), ix.filter(function (x) { return x && x.id !== id; })); })
          .then(function () { return I.del ? I.del(chaveCopia(emp, id)) : null; }).then(function () { return true; });
      }).then(null, function () { return false; });
      return this._fila;
    }
  };
  global.BimGuarda = BimGuarda;
  if (typeof module !== "undefined" && module.exports) module.exports = BimGuarda;
})(typeof window !== "undefined" ? window : globalThis);
