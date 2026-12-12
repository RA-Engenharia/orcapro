/* =====================================================================
 * infpavsolido.js — AS CAMADAS DO PAVIMENTO NO CORTE DO CORREDOR, EM 3D (INF-9, NativBIM Infra). Motor PURO (ES5, Node-testável), sem DOM.
 *
 * O corredor (js/infviacorredor.js) desenha só a SUPERFÍCIE da via (pista, sarjeta, calçada, talude): por baixo é vazio. Aqui sai a FACE DE CORTE da seção-tipo nas pontas do
 * corredor (e em estaca pedida): cada camada do pavimento (revestimento, colchão, base, sub-base, reforço) vira uma faixa de cor própria, na espessura real, do topo da pista até a
 * formação — a mesma conta do perfil (js/infviasecao.js: yf = y − Σ espessuras), por isso o corte NUNCA diverge do volume do orçamento.
 * Cada trecho com camadas (pista, sarjeta, ciclovia) leva as faixas; o passeio (camadasCalcada) leva as suas. Saída no mesmo formato das malhas do corredor
 *   [{ id, cls: "pav_camada", material, pos, nor, uv, col, idx, pbr:{ cor, rug, metal } }] — o InfViaUI.desenhar3d só põe na cena.
 * CORES: por PAPEL da camada (id rev/col/base/sub/ref), nunca "por material" adivinhado: revestimento betuminoso escuro, bloco intertravado/permeável claro, colchão areia, base cinza,
 * sub-base ocre, reforço marrom. Cor de convenção de desenho, não de catálogo.
 * Teste: node tools/test-infpavsolido.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  var CORES = { rev: [0.13, 0.13, 0.14], revClaro: [0.62, 0.60, 0.56], col: [0.82, 0.72, 0.48], base: [0.52, 0.52, 0.50], sub: [0.66, 0.56, 0.40], ref: [0.50, 0.34, 0.22], outra: [0.45, 0.45, 0.45], calcada: [0.70, 0.68, 0.64] };
  var ROTULO_PAPEL = { rev: "Revestimento", col: "Colchão", base: "Base", sub: "Sub-base", ref: "Reforço do subleito" };
  function papel(c) { var id = txt(c.id).split("~")[0]; return CORES[id] ? id : "outra"; }
  function corDe(c, i, calcada) {
    if (calcada) return CORES.calcada;
    var p = papel(c);
    if (p === "rev" && !/CBUQ|BETUMIN|ASF|PR[ÉE]-?MIST|PENETRA/i.test(txt(c.material))) return CORES.revClaro;
    return CORES[p];
  }

  function malhaDe(R, opts) {
    opts = opts || {};
    var out = [], G = {}, E = arr(R && R.estacoes).filter(function (e) { return e && e.ok && e.perfil && arr(e.perfil.trechos).length; });
    if (!E.length) return out;
    var tipoR = R.def && R.def.tipos ? R.def.tipos[R.def.tipoPadrao] : null;
    function grupo(cor, chave) {
      if (!G[chave]) { G[chave] = { id: "pav_camada|" + chave, cls: "pav_camada", material: "pav_camada", pos: [], nor: [], uv: [], col: [], idx: [], pbr: { slug: null, cor: cor, rug: 0.95, metal: 0 } }; out.push(G[chave]); }
      return G[chave];
    }
    function quad(g, p00, p01, p11, p10, nx, ny, nz) {
      var n = g.pos.length / 3; [p00, p01, p11, p10].forEach(function (p) { g.pos.push(p[0], p[1], p[2]); g.nor.push(nx, ny, nz); g.col.push(1, 1, 1); });
      g.uv.push(0, 0, 1, 0, 1, 1, 0, 1); g.idx.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    function P3(st, off, y) { return [st.x + st.nn[0] * off, y, st.z + st.nn[1] * off]; }
    function face(st, sinal) {
      /* a normal da face é a direção do eixo (perpendicular a nn no plano); `sinal` aponta para fora do corredor */
      var tx = st.nn[1] * sinal, tz = -st.nn[0] * sinal, tipoE = (R.def && R.def.tipos && R.def.tipos[st.tipoId]) || tipoR;   /* a seção DA ESTACA (regiões podem trocar de tipo) */
      arr(st.perfil.trechos).forEach(function (t) {
        var lista = t.camadas ? arr(tipoE && tipoE.camadas) : (t.cls === "calcada" ? arr(tipoE && tipoE.camadasCalcada) : []), calc = t.cls === "calcada", cum = 0;
        if (!lista.length) return;
        lista.forEach(function (c, i) {
          var e = Number(c.espessura); if (!fin(e) || !(e > 1e-9)) return;
          var g = grupo(corDe(c, i, calc), (calc ? "calcada" : papel(c)) + "|" + corDe(c, i, calc).join(","));
          quad(g, P3(st, t.off0, t.y0 - cum), P3(st, t.off1, t.y1 - cum), P3(st, t.off1, t.y1 - cum - e), P3(st, t.off0, t.y0 - cum - e), tx, 0, tz);
          cum += e;
        });
      });
    }
    var alvo = [];
    if (fin(opts.s)) { var m = null, d = 1e18; E.forEach(function (e) { var dd = Math.abs(e.s - opts.s); if (dd < d) { d = dd; m = e; } }); alvo.push({ st: m, sinal: 1 }); alvo.push({ st: m, sinal: -1 }); }
    else { alvo.push({ st: E[0], sinal: -1 }); if (E.length > 1) alvo.push({ st: E[E.length - 1], sinal: 1 }); }
    alvo.forEach(function (a) { face(a.st, a.sinal); });
    return out;
  }
  /* quadro de cores (legenda da tela): papel → { rotulo, cor } só dos papéis presentes nas camadas do tipo */
  function legenda(camadas) {
    var seen = {}, out = [];
    arr(camadas).forEach(function (c, i) { var p = papel(c), cor = corDe(c, i, false), k = p + cor.join(","); if (seen[k]) return; seen[k] = 1; out.push({ id: txt(c.id), rotulo: txt(c.nome) || ROTULO_PAPEL[p] || p, material: txt(c.material), espessura: c.espessura, cor: cor }); });
    return out;
  }
  var InfPavSolido = { VERSAO: 1, CORES: CORES, malhaDe: malhaDe, legenda: legenda };
  global.InfPavSolido = InfPavSolido;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPavSolido;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
