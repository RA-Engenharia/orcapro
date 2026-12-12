/* =====================================================================
 * infarvoresmodelo.js — AS ÁRVORES DO CERRADO (NativBIM Infra, INF-R2 rodada 3, 06/12/2026). ES module: gera, uma vez por espécie, a malha de tronco/galhos e os cartões de folha.
 *
 * O QUE É: o EZ-Tree (MIT, bim/vendor/jsm/ez-tree — o mesmo do render ao vivo, js/bimentorno.js) só como GERADOR DE GEOMETRIA: galhos recursivos com torção e afinamento e cartões de folha
 *   presos aos ramos finais. Aqui cada espécie ganha os seus parâmetros (porte, tronco, ângulo dos galhos, tamanho e quantidade de cartões); a textura de folha é desenhada em código
 *   (js/infarvorestex.js) e a casca é a Poly Haven bark_brown_02 (CC0) — ver img/arvores/LICENCAS.txt. O GLSL e o material do pacote NÃO entram: o material é de js/infvegetacaocena.js.
 * ⚠ O EZ-Tree traz o three r186 (three.core.js); a cena aérea roda no r150. Por isso este módulo devolve só ARRAYS (posições, normais, uvs, índices) e quem monta (a cena) copia para o BufferGeometry do r150.
 * ⚠ Tudo é NORMALIZADO para altura 1 e base em y = 0: a instância escala por h (m). Raio da copa, centro e meia-altura da copa saem da própria malha (percentis dos cartões de folha), não de palpite:
 *   são eles que dão o "mais escuro por dentro" (oclusão), a normal esférica da copa e o tamanho do impostor.
 * ⚠ Cada espécie tem 2 NÍVEIS de malha: 0 = completa; 1 = leve (sem os galhos do último nível e com metade dos cartões, 1,45× maiores) para a faixa média. Os cartões saem da MESMA árvore (mesma semente),
 *   então a silhueta de um nível para o outro não pula.
 * Testado em Node (import dinâmico) por tools/test-infvegetacao.js: contagem, altura normalizada, copa dentro da caixa, determinismo.
 * ===================================================================== */
import { Tree } from '../bim/vendor/jsm/ez-tree/tree.js';
import { loadPreset } from '../bim/vendor/jsm/ez-tree/presets.js';

function juntar(a, b) { for (const k in b) { if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') juntar(a[k], b[k]); else a[k] = b[k]; } return a; }

/* ---------------------------------------------------------------------
 * AS ESPÉCIES: base = preset do EZ-Tree, depois os ajustes. Unidades do gerador (a malha é normalizada depois).
 * porte = altura natural (m) só para o recado/relatório (o motor em js/infvegetacao.js é quem decide a altura de cada árvore).
 * --------------------------------------------------------------------- */
export const ESPECIES = {
  /* PEQUI (Caryocar brasiliense): 6–10 m, tronco curto, grosso e retorcido, copa larga e redonda, folha composta verde-oliva */
  pequi: { base: 'Oak Medium', ajuste: {
    seed: 4417, branch: { length: { 0: 24, 1: 13, 2: 12, 3: 8 }, radius: { 0: 2.0, 1: 0.8, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.30, 1: 0.34, 2: 0.36, 3: 0.04 }, angle: { 1: 78, 2: 66, 3: 58 }, children: { 0: 6, 1: 5, 2: 3 }, start: { 1: 0.30, 2: 0.3, 3: 0.3 }, taper: { 0: 0.62, 1: 0.7, 2: 0.7, 3: 0.7 } },
    leaves: { count: 9, size: 8.2, sizeVariance: 0.30, angle: 52, start: 0.12, alphaTest: 0.5 } } },
  /* IPÊ (Handroanthus): 8–14 m, tronco reto, copa em vaso aberto e espalhada, folha palmada; a flor (amarela) é só outra textura de cartão */
  ipe: { base: 'Ash Medium', ajuste: {
    seed: 9051, branch: { length: { 0: 34, 1: 15, 2: 13, 3: 7 }, radius: { 0: 1.5, 1: 0.7, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.10, 1: 0.20, 2: 0.26, 3: 0.03 }, angle: { 1: 54, 2: 58, 3: 56 }, children: { 0: 5, 1: 4, 2: 3 }, start: { 1: 0.42, 2: 0.3, 3: 0.3 } },
    leaves: { count: 10, size: 7.4, sizeVariance: 0.30, angle: 46, start: 0.10, alphaTest: 0.5 } } },
  /* JATOBÁ (Hymenaea courbaril): 13–22 m, tronco grosso e liso, copa ampla em guarda-chuva, folha de dois folíolos brilhante */
  jatoba: { base: 'Oak Large', ajuste: {
    seed: 6203, branch: { length: { 0: 38, 1: 17, 2: 14, 3: 8 }, radius: { 0: 2.4, 1: 0.9, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.12, 1: 0.22, 2: 0.28, 3: 0.03 }, angle: { 1: 66, 2: 60, 3: 56 }, children: { 0: 5, 1: 4, 2: 3 }, start: { 1: 0.40, 2: 0.3, 3: 0.3 } },
    leaves: { count: 9, size: 9.0, sizeVariance: 0.28, angle: 40, start: 0.10, alphaTest: 0.5 } } },
  /* MATA DE GALERIA (mistura de angico, ingá, tapirira...): 14–24 m, fuste alto, copa densa e escura, fechada com a vizinha */
  galeria: { base: 'Ash Medium', ajuste: {
    seed: 1789, branch: { length: { 0: 50, 1: 16, 2: 13, 3: 7 }, radius: { 0: 1.5, 1: 0.7, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.10, 1: 0.2, 2: 0.26, 3: 0.03 }, angle: { 1: 48, 2: 54, 3: 52 }, children: { 0: 6, 1: 4, 2: 3 }, start: { 1: 0.46, 2: 0.3, 3: 0.3 }, force: { direction: { x: 0, y: 1, z: 0 }, strength: 0.02 } },
    leaves: { count: 12, size: 6.2, sizeVariance: 0.30, angle: 42, start: 0.08, alphaTest: 0.5 } } },
  /* EUCALIPTO (talhão): 20–30 m, fuste reto e claro, copa pequena e rala no alto, folha estreita pendente */
  eucalipto: { base: 'Ash Small', ajuste: {
    seed: 7731, branch: { levels: 2, length: { 0: 62, 1: 13, 2: 8, 3: 4 }, radius: { 0: 1.1, 1: 0.6, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.03, 1: 0.12, 2: 0.16, 3: 0.03 }, angle: { 1: 36, 2: 40, 3: 40 }, children: { 0: 9, 1: 4, 2: 3 }, start: { 1: 0.58, 2: 0.3, 3: 0.3 }, taper: { 0: 0.8, 1: 0.7, 2: 0.7, 3: 0.7 }, force: { direction: { x: 0, y: 1, z: 0 }, strength: 0.03 } },
    leaves: { count: 8, size: 7.0, sizeVariance: 0.25, angle: 30, start: 0.06, alphaTest: 0.5 } } },
  /* CERRADO BAIXO (lixeira, barbatimão, pau-terra...): 3–6 m, tronco torto e ramificado desde a base, copa rala e irregular, folha coriácea cinza-oliva */
  cerrado: { base: 'Oak Small', ajuste: {
    seed: 3355, branch: { length: { 0: 15, 1: 11, 2: 9, 3: 6 }, radius: { 0: 1.6, 1: 0.8, 2: 0.7, 3: 0.7 }, gnarliness: { 0: 0.48, 1: 0.45, 2: 0.4, 3: 0.05 }, angle: { 1: 70, 2: 64, 3: 58 }, children: { 0: 6, 1: 4, 2: 3 }, start: { 1: 0.20, 2: 0.3, 3: 0.3 }, taper: { 0: 0.6, 1: 0.7, 2: 0.7, 3: 0.7 } },
    leaves: { count: 7, size: 5.6, sizeVariance: 0.35, angle: 58, start: 0.10, alphaTest: 0.5 } } }
};
export const IDS = ['pequi', 'ipe', 'jatoba', 'galeria', 'eucalipto', 'cerrado'];

function opcoes(id) {
  const e = ESPECIES[id]; if (!e) return null;
  const o = loadPreset(e.base);
  juntar(o, JSON.parse(JSON.stringify(e.ajuste)));
  /* ⚠ MAIS cartões, MENORES (rodada 3, depois do 1º print): com poucos cartões grandes a copa virava "espanador de penas" (cada folha composta aparecia inteira) e o céu furava a copa em pontinhos brancos.
     Cartão menor e mais denso lê como massa de folhas. O custo na placa foi medido (js/infvegetacaocena.js, tabela de fps). */
  if (o.leaves) { o.leaves.count = Math.max(1, Math.round(o.leaves.count * LEAF_K)); o.leaves.size = o.leaves.size * LEAF_S; }
  return o;
}
const LEAF_K = 1.5, LEAF_S = 0.84;

/* gera a árvore e devolve os arrays crus + o índice (em triângulos) onde cada nível de galho termina */
function gerarCru(id, extra) {
  const op = opcoes(id); if (!op) return null;
  if (extra) juntar(op, extra);
  const t = new Tree();
  /* registra a faixa de índices de cada galho: o nível leve joga fora os galhos do ÚLTIMO nível (os gravetos) */
  const faixas = [];
  const orig = t.generateBranch.bind(t);
  t.generateBranch = function (b) { const i0 = t.branches.indices.length; orig(b); faixas.push({ nivel: b.level, i0: i0, i1: t.branches.indices.length }); };
  t.options.copy(op);
  t.generate();
  const bg = t.branchesMesh.geometry, lg = t.leavesMesh.geometry;
  return {
    levels: op.branch.levels, faixas: faixas,
    b: { pos: bg.attributes.position.array, nor: bg.attributes.normal.array, uv: bg.attributes.uv.array, idx: bg.index.array },
    l: { pos: lg.attributes.position.array, nor: lg.attributes.normal.array, uv: lg.attributes.uv.array, idx: lg.index.array }
  };
}

function percentil(v, p) { const a = Array.from(v).sort((x, y) => x - y); return a.length ? a[Math.min(a.length - 1, Math.max(0, Math.round(p * (a.length - 1))))] : 0; }

/* seleciona um subconjunto de triângulos (reindexa vértices) */
function recortarBranch(m, manter) {
  const mapa = new Map(), pos = [], nor = [], uv = [], idx = [];
  function v(i) { let k = mapa.get(i); if (k === undefined) { k = pos.length / 3; mapa.set(i, k); pos.push(m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]); nor.push(m.nor[i * 3], m.nor[i * 3 + 1], m.nor[i * 3 + 2]); uv.push(m.uv[i * 2], m.uv[i * 2 + 1]); } return k; }
  for (let t = 0; t < m.idx.length; t += 3) { if (!manter(t)) continue; idx.push(v(m.idx[t]), v(m.idx[t + 1]), v(m.idx[t + 2])); }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), idx: new Uint32Array(idx) };
}

/* cartões de folha: cada cartão é um quad (4 vértices, 6 índices); `Double` gera 2 por folha (cruzados). Mantém 1 de cada `passo` e amplia em torno da base do cartão (a folha se prende na borda de baixo) */
function recortarFolhas(l, passo, amplia) {
  const pos = [], nor = [], uv = [], idx = [], nq = l.pos.length / 12;
  for (let q = 0; q < nq; q++) {
    if (passo > 1 && ((q >> 1) % passo) !== 0) continue;   // pares cruzados ficam juntos (q >> 1)
    const o = q * 4, b0 = pos.length / 3;
    /* a base do cartão = o ponto médio dos vértices 1 e 2 (y = 0 no quad local) */
    const bx = (l.pos[(o + 1) * 3] + l.pos[(o + 2) * 3]) / 2, by = (l.pos[(o + 1) * 3 + 1] + l.pos[(o + 2) * 3 + 1]) / 2, bz = (l.pos[(o + 1) * 3 + 2] + l.pos[(o + 2) * 3 + 2]) / 2;
    for (let k = 0; k < 4; k++) {
      const i = o + k;
      pos.push(bx + (l.pos[i * 3] - bx) * amplia, by + (l.pos[i * 3 + 1] - by) * amplia, bz + (l.pos[i * 3 + 2] - bz) * amplia);
      nor.push(l.nor[i * 3], l.nor[i * 3 + 1], l.nor[i * 3 + 2]); uv.push(l.uv[i * 2], l.uv[i * 2 + 1]);
    }
    idx.push(b0, b0 + 1, b0 + 2, b0, b0 + 2, b0 + 3);
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), idx: new Uint32Array(idx) };
}
/* o índice original dos quads pode vir em outra ordem (0,1,2,0,2,3 ou 0,2,1...): reconstruímos sempre como quad 0-1-2-3 */

const _cache = {};
/* devolve { b, l (nivel 0), b1, l1 (nível leve), H0 (altura crua), R, cy, ch, cx, cz, nTri0, nTri1 } — tudo normalizado a altura 1 */
/* RODADA 4: a textura de folha de cada espécie traz NV_FOLHA variantes lado a lado (js/infarvorestex.js). Cada cartão (4 vértices) sorteia a sua, por um hash do índice do cartão e da espécie — sempre o mesmo
   resultado, sem Math.random — e o uv.x é remapeado para a metade correspondente. Cartões vizinhos deixam de ser cópia uma do outra. */
export const NV_FOLHA = 2;
function uvVariantes(uv, id) {
  const o = new Float32Array(uv.length); let seed = 0; for (let i = 0; i < id.length; i++) seed = (Math.imul(seed, 31) + id.charCodeAt(i)) | 0;
  for (let q = 0; q * 8 < uv.length; q++) {
    let h = (Math.imul(q + 1, 2654435761) ^ seed) >>> 0; h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; h ^= h >>> 13;
    const v = (h >>> 0) % NV_FOLHA;
    for (let j = 0; j < 4; j++) { o[q * 8 + j * 2] = (uv[q * 8 + j * 2] + v) / NV_FOLHA; o[q * 8 + j * 2 + 1] = uv[q * 8 + j * 2 + 1]; }
  }
  return o;
}

export function gerar(id) {
  if (_cache[id]) return _cache[id];
  const g = gerarCru(id); if (!g) return null;
  /* normalização: altura = o maior y entre galhos e folhas; base = o menor y dos galhos (o tronco nasce em 0) */
  let ymax = 0, ymin = Infinity;
  for (let i = 1; i < g.b.pos.length; i += 3) { if (g.b.pos[i] > ymax) ymax = g.b.pos[i]; if (g.b.pos[i] < ymin) ymin = g.b.pos[i]; }
  for (let i = 1; i < g.l.pos.length; i += 3) if (g.l.pos[i] > ymax) ymax = g.l.pos[i];
  const H = ymax - ymin, k = 1 / H;
  function norm(m) { const p = new Float32Array(m.pos.length); for (let i = 0; i < p.length; i += 3) { p[i] = m.pos[i] * k; p[i + 1] = (m.pos[i + 1] - ymin) * k; p[i + 2] = m.pos[i + 2] * k; } return { pos: p, nor: m.nor, uv: m.uv, idx: m.idx }; }
  const bN = norm(g.b), lN = norm(g.l);
  lN.uv = uvVariantes(lN.uv, id);   // rodada 4: 2 variantes de folha por espécie, sorteadas por cartão pela semente da espécie
  /* normais dos cartões: o EZ-Tree as calcula por face; mantemos o que vier e a cena as ARREDONDA em direção ao centro da copa */
  /* a copa: percentis dos centros dos cartões */
  const xs = [], ys = [], zs = [], rs = [];
  for (let i = 0; i < lN.pos.length; i += 12) {
    let cx = 0, cy = 0, cz = 0; for (let j = 0; j < 4; j++) { cx += lN.pos[i + j * 3]; cy += lN.pos[i + j * 3 + 1]; cz += lN.pos[i + j * 3 + 2]; }
    xs.push(cx / 4); ys.push(cy / 4); zs.push(cz / 4);
  }
  const cx = percentil(xs, 0.5), cz = percentil(zs, 0.5), y10 = percentil(ys, 0.08), y90 = percentil(ys, 0.92);
  for (let i = 0; i < xs.length; i++) rs.push(Math.sqrt((xs[i] - cx) * (xs[i] - cx) + (zs[i] - cz) * (zs[i] - cz)));
  const R = Math.max(0.05, percentil(rs, 0.94)), cy = (y10 + y90) / 2, ch = Math.max(0.05, (y90 - y10) / 2);
  /* nível leve: galhos sem o último nível de galhos (os gravetos), folhas a cada 2 cartões, 1,45× maiores */
  const gravetos = new Set(); g.faixas.forEach(function (f) { if (f.nivel >= g.levels) for (let i = f.i0; i < f.i1; i++) gravetos.add(i); });
  const b1 = recortarBranch(bN, function (t) { return !gravetos.has(t); });
  const l1 = recortarFolhas(lN, 2, 1.45);
  const out = { id: id, b: bN, l: lN, b1: b1, l1: l1, R: R, cx: cx, cz: cz, cy: cy, ch: ch, H0: H, nTri0: (bN.idx.length + lN.idx.length) / 3, nTri1: (b1.idx.length + l1.idx.length) / 3 };
  _cache[id] = out; return out;
}

/* o gerador roda na página; este objeto é como a cena (ES5) o encontra */
const API = { ESPECIES: ESPECIES, IDS: IDS, gerar: gerar, versao: 1 };
if (typeof window !== 'undefined') { window.InfArvoresModelo = API; try { window.dispatchEvent(new Event('infarvoresmodelo')); } catch (e) {} }
export default API;
