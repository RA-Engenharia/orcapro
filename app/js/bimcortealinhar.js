/* =====================================================================
 * bimcortealinhar.js — ALINHAR E ARRASTAR O TOPO/A BASE DA PAREDE NO CORTE
 * (motor PURO, ES5, sem DOM, Node-testável). 12/12/2026.
 *
 * Pedido do Rogério (num Corte, com uma parede alta selecionada, setas no
 * topo e na base e "AL" escrito à mão): "Quando eu selecionar uma parede, ter
 * a opção de alinhar o topo dela no topo de uma parede que eu selecionar
 * depois, clicando no comando AL. Clico na parede que eu quero primeiro como
 * referência, depois clico na outra que vai subir ou baixar. E tem a opção
 * também de clicar na parede e subir ou descer pelo próprio mouse — o topo
 * ou a parte de baixo dela."
 *
 * O QUE ACONTECIA: o Alinhar (js/bimprecisao.js opAlinhar) é de PLANTA — ele
 * encosta linhas em x/z. No corte o clique com o AL armado caía no vazio, e a
 * parede selecionada no corte não tinha alça nenhuma (as alças de
 * js/bimselecao.js só existem na planta, onde esticam a PONTA).
 *
 * AS LINHAS DE REFERÊNCIA DO CORTE (`linhas`): as horizontais que a vista
 * mostra — topo e base de cada parede, pilar, laje e viga do editor que
 * aparece no corte (a silhueta e a profundidade são as do
 * js/bimvistaplano.js, a MESMA conta do desenho) e cada nível, por toda a
 * largura. `pegar` acha a linha mais perto do clique (a horizontal; a
 * coordenada ao longo do corte só filtra a peça que está ali).
 *
 * A REGRA (`plano`) — reaproveita a op `elevar` (js/bimelevar.js), que já
 * conhece todas as restrições da parede:
 *   TOPO → {op:"elevar", ids:[id], dy, so:"topo"}: a base fica; restrição
 *          superior num NÍVEL mantém o nível e muda o Deslocamento superior;
 *          não conectada muda a Altura não conectada; sem nível, a altura.
 *   BASE → lote [{elevar dy}, {elevar −dy, so:"topo"}]: a parede inteira anda
 *          dy (Deslocamento da base + dy) e o topo volta para onde estava (a
 *          altura compensa). Ops que JÁ existem: uma instalação de versão
 *          anterior que receba o projeto pela nuvem lê igual — uma op nova
 *          (`so:"base"`) seria descartada pelo sanear dela e a parede ficaria
 *          diferente nas duas máquinas.
 *   Recusa (nada gravado, a mensagem diz por quê): altura final abaixo de
 *   0,10 m (o mínimo do BimArq.normRestr — abaixo disso a restrição seria
 *   descartada calada), parede fixada, topo ANEXADO (à laje/telhado: o topo é
 *   do anexo, mudar a altura não apareceria), peça que não é parede.
 *
 * O ARRASTE DA ALÇA (`arraste`): a cota do mouse vira a cota da face; perto de
 * uma linha de referência (dentro da tolerância da tela) ela agarra; longe,
 * vai no passo (1 cm, ou o passo da grade); nunca passa da outra face menos
 * 0,10 m.
 *
 * Um Ctrl+Z por alinhamento/arraste: a tela grava UM lote (BIM.editarLote).
 * Teste: node tools/test-bim-corte-alinhar.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) {} }
    return null;
  }
  function VP() { return dep("BimVistaPlano", "./bimvistaplano.js"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function br(v, casas) { var c = casas == null ? 2 : casas; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function sinal(v) { return (v > 0 ? "+" : v < 0 ? "−" : "") + br(Math.abs(v)); }

  /* ⚠ 0,10 m = o mínimo do BimArq.normRestr (alturaNaoConectada < 0,1 é descartada) e do elevar: abaixo disso a op
     gravaria e o replay devolveria a altura antiga, sem aviso */
  var MIN_ALTURA = 0.1;
  var CATS_REF = { parede: "parede", pilar: "pilar", laje: "laje", viga: "viga" };
  var NOME_FACE = { topo: "topo", base: "base", nivel: "nível" };

  /* a vista de corte/elevação (o def do js/bim2dui.js: { corte:{ax,az,bx,bz,inv,prof} }) → o quadro do js/bimvistaplano.js */
  function quadro(def) {
    var V = VP(); if (!V || !def) return null;
    var q = V.quadro(def.corte || def.linha ? { tipo: "corte", corte: def.corte || def.linha, p6: def.p6 } : def);
    return q && q.tipo === "corte" ? q : null;
  }
  function faixaV(c) {
    if (!c || !fin(c.cy) || !fin(c.altura) || !(c.altura > 0)) return null;
    return { base: r6(c.cy - c.altura / 2), topo: r6(c.cy + c.altura / 2) };
  }
  function caixaDe(estado, id) { var s = String(id); return arr(estado && estado.caixas).filter(function (c) { return c && String(c.id) === s; })[0] || null; }

  /* As linhas horizontais da vista. o = { niveis:[{id, nome, y}], visiveis:{id:1} (as peças que o desenho mostra; sem ele,
     a silhueta e a profundidade decidem) } → [{ id, tipo, face, y, u0, u1, prof, nome }] (y = cota do mundo; u = ao longo
     do corte, a mesma coordenada x do desenho) */
  function linhas(estado, def, o) {
    o = o || {};
    var q = quadro(def), V = VP(), out = [];
    if (!q || !V) return out;
    arr(estado && estado.caixas).forEach(function (c) {
      if (!c || !CATS_REF[c.tipo]) return;
      if (o.visiveis && !o.visiveis[String(c.id)]) return;
      var fv = faixaV(c); if (!fv) return;
      var pr = V.projetarCaixa(c, q); if (!pr || !V.naVista(pr, q)) return;
      var xs = pr.poli.map(function (v) { return v[0]; }), u0 = Math.min.apply(null, xs), u1 = Math.max.apply(null, xs);
      /* a profundidade: 0 = cortada pelo plano; senão a distância até ela (o desempate prefere a de frente) */
      var prof = pr.dmin <= 0 && pr.dmax >= 0 ? 0 : (pr.dmin > 0 ? pr.dmin : -pr.dmax);
      out.push({ id: String(c.id), tipo: c.tipo, face: "topo", y: fv.topo, u0: u0, u1: u1, prof: prof });
      out.push({ id: String(c.id), tipo: c.tipo, face: "base", y: fv.base, u0: u0, u1: u1, prof: prof });
    });
    arr(o.niveis).forEach(function (n, i) {
      if (!n || !fin(+n.y)) return;
      out.push({ id: "nivel:" + (n.id != null ? n.id : i), tipo: "nivel", face: "nivel", y: r6(+n.y), u0: -Infinity, u1: Infinity, prof: 1e6, nome: n.nome || "" });
    });
    return out;
  }

  /* A linha mais perto do clique (u ao longo do corte, y = cota do mundo do clique), dentro de tol (m).
     o = { soParede, excluir:id, preferir:id (a peça sob o cursor ganha o empate) } → a linha | null */
  function pegar(lista, u, y, tol, o) {
    o = o || {};
    if (!fin(u) || !fin(y) || !(tol > 0)) return null;
    var melhor = null, nota = Infinity, pref = o.preferir != null ? String(o.preferir) : null, fora = o.excluir != null ? String(o.excluir) : null;
    arr(lista).forEach(function (l) {
      if (!l || (o.soParede && l.tipo !== "parede") || (fora && l.id === fora)) return;
      if (u < l.u0 - tol || u > l.u1 + tol) return;
      var d = Math.abs(l.y - y); if (d > tol) return;
      /* a peça sob o cursor (a que o clique pegou) passa na frente da de trás com o topo na mesma altura */
      var n = d - (pref && l.id === pref ? tol * 0.5 : 0) + Math.min(l.prof || 0, 1e3) * 1e-6;
      if (n < nota) { nota = n; melhor = l; }
    });
    return melhor;
  }
  function rotulo(l) {
    if (!l) return "";
    if (l.tipo === "nivel") return "nível " + (l.nome || l.id.replace(/^nivel:/, "")) + " (" + br(l.y) + " m)";
    var nomes = { parede: "da parede", pilar: "do pilar", laje: "da laje", viga: "da viga" };
    return NOME_FACE[l.face] + " " + (nomes[l.tipo] || "da peça") + " (" + br(l.y) + " m)";
  }

  /* O PLANO: a face (topo|base) da parede `id` vai para a cota yNovo.
     → { ok, ops, dy, face, id, antes:{base, topo, altura}, depois:{…}, avisos:[], resumo } | { ok:false, erro, nada? } */
  function plano(estado, id, face, yNovo) {
    var c = caixaDe(estado, id);
    if (!c) return { ok: false, erro: "Peça não encontrada no modelo (só a parede criada no OrçaPRO se ajusta)." };
    if (c.tipo !== "parede") return { ok: false, erro: "Só a parede sobe ou desce o topo e a base por aqui: clique o topo ou a base de uma parede." };
    if (face !== "topo" && face !== "base") return { ok: false, erro: "Clique o topo ou a base da parede." };
    if (!fin(yNovo)) return { ok: false, erro: "Cota inválida." };
    if (c.fixo) return { ok: false, erro: "Parede fixada: use Desafixar antes (a peça fixada não muda)." };
    var fv = faixaV(c); if (!fv) return { ok: false, erro: "A parede não tem altura válida." };
    if (face === "topo" && (c.anexarTopo || c.anexarTelhado === "sim"))
      return { ok: false, erro: "O topo desta parede está ANEXADO (à laje ou ao telhado): a altura dele vem do anexo. Desmarque \"Anexar topo\" nas Propriedades para alinhar o topo." };
    var dy = r6(yNovo - fv[face]), H0 = r6(fv.topo - fv.base), H = r6(face === "topo" ? H0 + dy : H0 - dy);
    if (Math.abs(dy) < 1e-4) return { ok: false, nada: true, erro: (face === "topo" ? "O topo" : "A base") + " desta parede já está em " + br(yNovo) + " m." };
    if (Math.abs(dy) > 200) return { ok: false, erro: "Deslocamento fora do limite (200 m)." };
    if (!(H >= MIN_ALTURA - 1e-9))
      return { ok: false, erro: "A parede ficaria com " + br(H) + " m de altura (mínimo " + br(MIN_ALTURA) + " m): a referência está " + (face === "topo" ? "abaixo da base" : "acima do topo") + " desta parede. Nada foi alterado." };
    var ids = [String(c.id)], ops = face === "topo" ? [{ op: "elevar", ids: ids, dy: dy, so: "topo" }]
                                                : [{ op: "elevar", ids: ids, dy: dy }, { op: "elevar", ids: ids.slice(), dy: r6(-dy), so: "topo" }];
    var depois = face === "topo" ? { base: fv.base, topo: r6(fv.topo + dy), altura: H } : { base: r6(fv.base + dy), topo: fv.topo, altura: H };
    var avisos = [];
    if (face === "base") {
      var nh = arr(estado && estado.familias).filter(function (f) { return f && f.host && String(f.host.id) === String(c.id); }).length;
      if (nh) avisos.push(nh === 1 ? "A porta/janela desta parede acompanha a base (o peitoril conta da base)." : "As " + nh + " portas/janelas desta parede acompanham a base (o peitoril conta da base).");
    }
    var presa = (c.nivelBase != null || c.nivelId != null) && fin(c.deslocBase), nivelSup = presa && c.restricaoSuperior != null && c.restricaoSuperior !== "";
    var param = face === "topo" ? (nivelSup ? "Deslocamento superior " + sinal(dy) + " m (a restrição superior continua no nível)" : (presa ? "Altura não conectada " + br(H) + " m" : "altura " + br(H) + " m"))
                                : (presa ? "Deslocamento da base " + sinal(dy) + " m, altura " + br(H) + " m" : "base " + sinal(dy) + " m, altura " + br(H) + " m");
    return { ok: true, ops: ops, dy: dy, face: face, id: String(c.id), antes: { base: fv.base, topo: fv.topo, altura: H0 }, depois: depois, avisos: avisos,
             resumo: (face === "topo" ? "Topo" : "Base") + " da parede em " + br(face === "topo" ? depois.topo : depois.base) + " m (" + sinal(dy) + ") · " + param };
  }

  /* O ARRASTE da alça: a cota do mouse → a cota da face. o = { tol (m), passo (m, padrão 0,01) }. Agarra em QUALQUER linha
     da vista (a parede vizinha pode estar a metros de distância: é ela que se quer alcançar), menos as da própria parede
     → { y, linha|null, limitado } */
  function arraste(estado, id, face, yMouse, lista, o) {
    o = o || {};
    var c = caixaDe(estado, id), fv = faixaV(c); if (!fv || !fin(yMouse)) return null;
    var tol = o.tol > 0 ? o.tol : 0.05, passo = o.passo > 0 ? o.passo : 0.01, me = String(id);
    var l = null, d0 = Infinity;
    arr(lista).forEach(function (x) {
      if (!x || x.id === me) return;
      var d = Math.abs(x.y - yMouse); if (d <= tol && d < d0) { d0 = d; l = x; }
    });
    var y = l ? l.y : r6(Math.round(yMouse / passo) * passo), lim = false;
    if (face === "topo" && y < fv.base + MIN_ALTURA) { y = r6(fv.base + MIN_ALTURA); l = null; lim = true; }
    if (face === "base" && y > fv.topo - MIN_ALTURA) { y = r6(fv.topo - MIN_ALTURA); l = null; lim = true; }
    return { y: y, linha: l, limitado: lim };
  }

  /* as alças da parede na vista: o meio da silhueta, no topo e na base → [{ k:"topo"|"base", u, y }] */
  function alcas(estado, def, id) {
    var c = caixaDe(estado, id), q = quadro(def), V = VP();
    if (!c || c.tipo !== "parede" || !q || !V) return [];
    var fv = faixaV(c), pr = V.projetarCaixa(c, q); if (!fv || !pr || !V.naVista(pr, q)) return [];
    var xs = pr.poli.map(function (v) { return v[0]; }), u = r6((Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2);
    return [{ k: "topo", u: u, y: fv.topo, u0: Math.min.apply(null, xs), u1: Math.max.apply(null, xs) }, { k: "base", u: u, y: fv.base, u0: Math.min.apply(null, xs), u1: Math.max.apply(null, xs) }];
  }


  /* ================================================================ NO 3D (12/12/2026)
     O mesmo AL e as mesmas setas, com o mouse no 3D. As linhas de referência são as ARESTAS horizontais do topo e da base
     de cada parede, pilar, laje e viga (o contorno em planta da peça, na cota da face); a tela entrega a projeção
     (mundo → pixel) e o motor escolhe a aresta mais perto do cursor. O plano e o arraste são os de cima (`plano`, `arraste`). */
  /* o contorno em planta da peça: a laje por contorno, senão o retângulo da caixa (eixo X local = (cos r, −sin r)) */
  function cantosPlanta(c) {
    if (!c) return null;
    if (Array.isArray(c.contorno) && c.contorno.length >= 3) {
      var cp = c.contorno.map(function (q) { return Array.isArray(q) ? { x: +q[0], z: +q[1] } : { x: +q.x, z: +q.z }; });
      return cp.every(function (q) { return fin(q.x) && fin(q.z); }) ? cp : null;
    }
    if (!fin(c.cx) || !fin(c.cz) || !fin(c.comprimento) || !fin(c.espessura)) return null;
    var r = fin(c.rotY) ? c.rotY : 0, co = Math.cos(r), si = Math.sin(r), hx = c.comprimento / 2, hz = c.espessura / 2;
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (s) {
      var lx = s[0] * hx, lz = s[1] * hz;
      return { x: r6(c.cx + lx * co + lz * si), z: r6(c.cz - lx * si + lz * co) };
    });
  }
  /* as arestas horizontais do 3D. o = { visiveis:{id:1} (as peças que a cena mostra) } → [{ id, tipo, face, y, a:{x,z}, b:{x,z} }] */
  function arestas3d(estado, o) {
    o = o || {};
    var out = [];
    arr(estado && estado.caixas).forEach(function (c) {
      if (!c || !CATS_REF[c.tipo]) return;
      if (o.visiveis && !o.visiveis[String(c.id)]) return;
      var fv = faixaV(c), cp = fv && cantosPlanta(c); if (!cp) return;
      ["topo", "base"].forEach(function (face) {
        for (var i = 0; i < cp.length; i++) {
          var a = cp[i], b = cp[(i + 1) % cp.length];
          if (Math.abs(a.x - b.x) + Math.abs(a.z - b.z) < 1e-6) continue;
          out.push({ id: String(c.id), tipo: c.tipo, face: face, y: fv[face], a: a, b: b });
        }
      });
    });
    return out;
  }
  /* a aresta mais perto do cursor (mx, my em px), dentro de tolPx. proj(x, y, z) → { x, y (px), d (distância à câmera, m), atras }.
     o = { soParede, excluir:id, preferir:id (a peça sob o cursor ganha o empate), distHit (m: o que o raio acertou primeiro —
     aresta mais longe que isso está ESCONDIDA atrás da peça da frente e não vale) } → { linha, px, p:{x,y,z} } | null */
  function pegar3d(lista, proj, mx, my, tolPx, o) {
    o = o || {};
    if (typeof proj !== "function" || !fin(mx) || !fin(my) || !(tolPx > 0)) return null;
    var pref = o.preferir != null ? String(o.preferir) : null, fora = o.excluir != null ? String(o.excluir) : null, melhor = null, nota = Infinity;
    var folga = fin(o.distHit) ? Math.max(0.1, o.distHit * 0.03) : 0;
    arr(lista).forEach(function (l) {
      if (!l || (o.soParede && l.tipo !== "parede") || (fora && l.id === fora)) return;
      var pa = proj(l.a.x, l.y, l.a.z), pb = proj(l.b.x, l.y, l.b.z);
      if (!pa || !pb || pa.atras || pb.atras || !fin(pa.x) || !fin(pb.x)) return;
      var vx = pb.x - pa.x, vy = pb.y - pa.y, L2 = vx * vx + vy * vy, t = L2 > 1e-9 ? ((mx - pa.x) * vx + (my - pa.y) * vy) / L2 : 0;
      t = Math.max(0, Math.min(1, t));
      var qx = pa.x + vx * t, qy = pa.y + vy * t, d = Math.sqrt((mx - qx) * (mx - qx) + (my - qy) * (my - qy));
      if (d > tolPx) return;
      var prof = fin(pa.d) && fin(pb.d) ? pa.d + (pb.d - pa.d) * t : 0;
      if (fin(o.distHit) && prof > o.distHit + folga) return;   /* atrás da peça da frente: não se vê, não se pega */
      var n = d - (pref && l.id === pref ? tolPx * 0.5 : 0) + prof * 1e-6;
      if (n < nota) { nota = n; melhor = { linha: l, px: d, p: { x: r6(l.a.x + (l.b.x - l.a.x) * t), y: l.y, z: r6(l.a.z + (l.b.z - l.a.z) * t) } }; }
    });
    return melhor;
  }
  /* as setas da parede no 3D: no meio do eixo, na cota do topo e da base → [{ k, p:{x,y,z} }] */
  function alcas3d(estado, id) {
    var c = caixaDe(estado, id); if (!c || c.tipo !== "parede" || !fin(c.cx) || !fin(c.cz)) return [];
    var fv = faixaV(c); if (!fv) return [];
    return [{ k: "topo", p: { x: c.cx, y: fv.topo, z: c.cz } }, { k: "base", p: { x: c.cx, y: fv.base, z: c.cz } }];
  }
  /* o ARRASTE no 3D: a cota do ponto da VERTICAL que passa por p (x, z) mais perto do raio do mouse (origem, direção).
     Raio quase vertical (câmera olhando de cima) → null: a vertical some na tela e o mouse não diz altura nenhuma */
  function yNaVertical(origem, direcao, p) {
    if (!origem || !direcao || !p) return null;
    var ux = +direcao[0], uy = +direcao[1], uz = +direcao[2], wx = +origem[0] - p.x, wy = +origem[1], wz = +origem[2] - p.z;
    var a = ux * ux + uy * uy + uz * uz; if (!(a > 0)) return null;
    var den = a - uy * uy; if (den / a < 0.01) return null;   /* menos de ~6° da vertical */
    var d = ux * wx + uy * wy + uz * wz, y = (a * wy - uy * d) / den;
    return fin(y) ? r6(y) : null;
  }

  var BimCorteAlinhar = {
    MIN_ALTURA: MIN_ALTURA, quadro: quadro, faixaV: faixaV, linhas: linhas, pegar: pegar, rotulo: rotulo, plano: plano, arraste: arraste, alcas: alcas, br: br, sinal: sinal,
    cantosPlanta: cantosPlanta, arestas3d: arestas3d, pegar3d: pegar3d, alcas3d: alcas3d, yNaVertical: yNaVertical
  };
  global.BimCorteAlinhar = BimCorteAlinhar;
  if (typeof module !== "undefined" && module.exports) module.exports = BimCorteAlinhar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
