/* =====================================================================
 * bimcodacabui.js — A FIAÇÃO do código de acabamento na planta (js/bimcodacab.js é o motor).
 *
 * Gancho do ambiente (BimAmbienteUI.registrarExtra → anotarPlanta): quando a vista tem um estilo de desenho com ETIQUETA (Arquitetônica, Caderno
 * executivo, Projeto executivo — js/desenho2d.js ESTILOS_VISTA), acrescenta ao que a planta leva:
 *   · item.cod = { piso, teto, h (cm), a (m²), nivel } em cada ambiente delimitado — a etiqueta [piso | teto] / H / A / nível;
 *   · ambientes.acab = [{ x, y, nx, ny, ang, cod }] — o triângulo do revestimento em cada face de parede com acabamento.
 * Os dados são os MESMOS do orçamento: acabPiso/acabForro/acabBase/acabParede do ambiente (js/bimacabamento.js) e a pintura da face (op "pintar",
 * js/bimpintar.js). A numeração dos códigos é do PROJETO inteiro (todos os ambientes de todos os níveis), não só do nível desenhado.
 * Estilo sem etiqueta: nada é calculado (a planta de hidro, elétrica, estrutura… não paga o custo).
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function B() { return global.BIM || null; }

  var BimCodAcabUI = {
    /* a entrada do motor para todos os ambientes delimitados do estado (a fase 2, o quadro de revestimentos da prancha, usa o mesmo caminho) */
    entrada: function (st, niveis, comPortas) {
      var BA = global.BimAcabamento, BP = global.BimPintar, b = B(); if (!BA || !st) return [];
      var E = global.BimEdit, av = b && b.familiaAvaliar ? function (f, t, i) { return b.familiaAvaliar(f, t, i); } : null, vaos = {};
      try { vaos = E && E.vaosDasParedes && av ? E.vaosDasParedes(st, av) : {}; } catch (e0) { vaos = {}; }
      var Q = BA.quantidades(st, { avaliarFam: av, vaos: vaos, niveis: niveis }), caixas = {};
      arr(st.caixas).forEach(function (c) { if (c && c.id != null) caixas[String(c.id)] = c; });
      var out = [];
      arr(st.ambientes).forEach(function (a) {
        var q = a && Q.porId ? Q.porId[String(a.id)] : null; if (!q || q.estado !== "delimitado") return;
        var cont = arr(a.calc && a.calc.contorno).map(function (p) { return [p.x, p.z]; });
        out.push({ id: String(a.id), nome: q.nome, contorno: cont, acabPiso: a.acabPiso, acabForro: a.acabForro, acabBase: a.acabBase, acabParede: a.acabParede,
          altura: q.altura, areaPiso: q.areaPiso, areaPisoBase: q.areaPisoBase, partesPiso: q.partesPiso, areaTeto: q.areaTeto, rodape: q.rodape, deslocBase: a.deslocBase,
          portas: comPortas ? arr(q.lados).reduce(function (m, l) { arr(l.vaos).forEach(function (v) { if (v.piso && v.p0 && v.p1) m.push([v.p0[0], v.p0[1], v.p1[0], v.p1[1]]); }); return m; }, []) : [],
          lados: arr(q.lados).map(function (l) {
            var pint = [];
            if (BP && BP.regioes && l.tipo === "parede" && caixas[l.id] && (caixas[l.id].pinturas || caixas[l.id].revests)) {
              try { pint = BP.regioes(caixas[l.id], vaos[l.id] ? vaos[l.id].aceitos : null, st).filter(function (r) { return r.face === l.face; }).map(function (r) { return { material: r.material, area: r.area }; }); } catch (e1) { pint = []; }
            }
            return { tipo: l.tipo, id: l.id, face: l.face, x0: l.x0, z0: l.z0, x1: l.x1, z1: l.z1, comprimento: l.comprimento, area: l.area, pintura: pint };
          }) });
      });
      return out;
    },
    /* as soleiras de porta de cada ambiente, no plano: { ambId: [[x0,z0,x1,z1], …] } — o rodapé laranja do estilo Piso abre o vão nelas */
    portasDosAmbientes: function (st, niveis) {
      var out = {}; this.entrada(st, niveis, true).forEach(function (a) { out[a.id] = a.portas; }); return out;
    },
    /* gancho do ambiente na planta (BimAmbienteUI._chamarExtras) */
    anotarPlanta: function (r, st, d, estilo, niveis) {
      var D = global.Desenho2D, CA = global.BimCodAcab, ev = estilo && D && D.ESTILOS_VISTA ? D.ESTILOS_VISTA[estilo.estiloVista] : null;
      if (!r || !CA || !ev || !ev.etq) return;
      var m = CA.montar(this.entrada(st, niveis)), ac = [];
      arr(r.itens).forEach(function (it) {
        var x = m.porAmb[String(it.id)]; if (!x) return;
        it.cod = { piso: x.piso, teto: x.teto, h: x.h, a: x.a, nivel: x.nivel };
        x.triangulos.forEach(function (t) { ac.push(t); });
      });
      if (ac.length) r.acab = ac;
    },
    registrar: function () { var A = global.BimAmbienteUI; if (A && A.registrarExtra) A.registrarExtra(this); return true; }
  };

  global.BimCodAcabUI = BimCodAcabUI;
  try { BimCodAcabUI.registrar(); } catch (eR) {}
  if (typeof module !== "undefined" && module.exports) module.exports = BimCodAcabUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
