/* =====================================================================
 * familiasalv.js — PEÇAS SOLTAS DE ALVENARIA ESTRUTURAL no acervo (26/12/2026)
 *
 * Pedido do Rogério: bloco inteiro, meio, canaleta U, meia canaleta, canaleta J e compensadora do bloco de 14 (e das
 * outras famílias estruturais) para colocar à mão. Uma família por FAMÍLIA DE BLOCO; cada TIPO é uma peça.
 *
 * A geometria e as medidas são as de js/alvunidades.js (a MESMA que assenta a parede): nada é desenhado de novo aqui.
 * Sem código de composição: a parede já conta blocos e canaletas pelo m², e peça solta não pode cobrar de novo.
 * Teste: node tools/test-familiasalv.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  var U = dep("AlvUnidades", "./alvunidades.js"), A = dep("AlvAssentamento", "./alvassentamento.js"), FR = dep("FamiliasRA", "./familiasra.js");
  if (!U || !FR || !FR.registrar) return;

  function r4(v) { return Math.round(v * 10000) / 10000; }
  function tx(v) { return String(r4(v)); }

  /* as peças da família: as que o assentamento usa e todas as canaletas J do mesmo material e largura */
  function pecasDe(fam) {
    var ids = [], visto = {};
    function por(id) { if (id && !visto[id] && U.unidade(id)) { visto[id] = 1; ids.push(id); } }
    Object.keys(fam.pecas).forEach(function (k) { por(fam.pecas[k]); });
    var inteiro = U.unidade(fam.pecas.inteiro);
    if (A && A.canaletasJ && inteiro) A.canaletasJ(U, fam, inteiro.l).forEach(function (u) { por(u.id); });
    return ids.map(function (id) { return U.unidade(id); });
  }

  function familiaDe(fam) {
    var pecas = pecasDe(fam), solidos = [], tipos = [], fontes = [];
    pecas.forEach(function (u, k) {
      var g = U.geometria(u);
      (u.fontes || []).forEach(function (f) { if (f.doc && fontes.indexOf(f.doc) < 0) fontes.push(f.doc); });
      /* as caixas do catálogo nascem no canto (x de 0 a c, z de -l/2 a l/2); a família pede o centro em x e z */
      ((g && g.caixas) || []).forEach(function (b, i) {
        solidos.push({ id: "p" + k + "_" + i, nome: u.nome, forma: "caixa", x: tx(b.x + b.w / 2 - u.c / 2), y: tx(b.y), z: tx(b.z + b.d / 2),
          dx: tx(b.w), dy: tx(b.h), dz: tx(b.d), material: "Material", visivel: "Peca = " + (k + 1) });
      });
      tipos.push({ id: u.id, nome: u.nome, valores: { Peca: k + 1, Comprimento: u.c, Profundidade: u.l, Altura: u.a, Massa: u.massa ? u.massa.kg : 0 } });
    });
    var u0 = pecas[0], ceramico = u0 && u0.grupo === "ceramico_estrutural";
    function P(nome, tipoDado, valor, grupo, descricao) { return { nome: nome, tipoDado: tipoDado, escopo: "tipo", valor: valor, grupo: grupo, descricao: descricao || "" }; }
    return {
      id: "ra-alv-" + fam.id.toLowerCase().replace(/[^a-z0-9]+/g, "-"), nome: "Peças soltas · " + fam.rotulo, categoria: "alvenaria", hospedagem: "livre",
      descricao: "Peças de alvenaria estrutural para colocar à mão (detalhe, amostra, arremate): inteiro, meio, amarração, canaletas e compensadoras. A parede paramétrica já assenta e conta as peças sozinha; estas não têm composição para não cobrar duas vezes. Medidas: " + (fontes.join("; ") || "catálogo de unidades do sistema") + ".",
      justificativaForma: "Cada peça é a casca, os septos e o fundo do catálogo de unidades: prismas retos, como no bloco real.",
      parametros: [
        P("Peca", "inteiro", 1, "Peça", "Qual peça do catálogo"),
        P("Comprimento", "comprimento", u0.c, "Dimensões"), P("Profundidade", "comprimento", u0.l, "Dimensões", "Largura do bloco (espessura da parede)"),
        P("Altura", "comprimento", u0.a, "Dimensões"), P("Massa", "numero", u0.massa ? u0.massa.kg : 0, "Dimensões", "kg por peça, quando o fabricante publica (0 = não publicada)"),
        P("Material", "material", ceramico ? "Cerâmica" : "Concreto", "Materiais")
      ],
      tipos: tipos, solidos: solidos,
      quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: fam.rotulo + " (peça solta)" }
    };
  }

  var LISTA = Object.keys(U.FAMILIAS).filter(function (id) { return U.FAMILIAS[id].funcao === "estrutural"; }).map(function (id) { return familiaDe(U.familia(id)); });
  FR.registrar(LISTA);

  var FamiliasAlv = { lista: function () { return JSON.parse(JSON.stringify(LISTA)); }, familiaDe: familiaDe, pecasDe: pecasDe };
  global.FamiliasAlv = FamiliasAlv;
  if (typeof module !== "undefined" && module.exports) module.exports = FamiliasAlv;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
