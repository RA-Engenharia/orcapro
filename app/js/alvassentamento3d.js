/* =====================================================================
 * alvassentamento3d.js — A PAREDE CRUA NO 3D, COMO É ASSENTADA.
 *
 * Pedido do Rogério (20/10/2026): "para quando estivermos mostrando uma
 * parede crua, sem reboco" — os blocos com os furos na orientação real,
 * fiadas, juntas de 1 cm com a argamassa recuada, amarração nos cantos e
 * encontros, verga e contraverga nos vãos, peça cortada na ponta.
 *
 * QUANDO APARECE
 *   · sozinho, na parede de tipo CRU (sem camada de revestimento: os tipos
 *     "Crua · …" do js/alvtipos.js) cujo núcleo tem família de assentamento;
 *   · em TODAS as paredes de alvenaria com o comando "Alvenaria assentada"
 *     (Alvenaria › Paginação) — a vista da obra antes do reboco.
 *   O Blocok (painel EPS) é OUTRO sistema e tem o desenho dele
 *   (js/blocokexecui.js): aqui ele nunca entra.
 *
 * MEMÓRIA E TRIÂNGULOS (a lição do Out of Memory de 20/10/2026)
 *   · INSTANCING: cada TIPO de peça (unidade × comprimento × altura, em mm)
 *     tem UMA geometria (casca + septos, js/alvunidades.js geometria) e um
 *     InstancedMesh por parede; cada peça custa só a matriz (64 bytes).
 *     A argamassa e o graute são caixas unitárias instanciadas.
 *   · NÍVEL DE DETALHE: de longe (> TETO.distanciaDetalhe da caixa da parede),
 *     na planta, no corte e na câmera ortográfica, a parede volta ao desenho
 *     de sempre (com a textura de bloco corrigida); de perto, as peças.
 *   · TETO: a cena inteira não passa de TETO.triangulosCena; se passaria, a
 *     peça sai em caixa simples (12 triângulos) e a tela avisa. A parede de
 *     30 m × 3 m no 8 furos (o mais detalhado) é a prova — tools/test-alvassentamento.js.
 *
 * Gancho: js/bim.js S._alv = AlvAssentamento3D.montar3d({THREE, S, edit,
 * scene, vaos}) e S._alv.aposRebuild(st) no fim de cada reconstrução.
 * ===================================================================== */
(function (global) {
  "use strict";

  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function AU() { return global.AlvUnidades || null; }
  function AS() { return global.AlvAssentamento || null; }
  function dep(n, a) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(a); } catch (e) {} } return null; }
  function AT() { return global.AlvTipos || null; }

  var CORES = {
    ceramico_vedacao: 0xb4613d, ceramico_vedacao_v: 0xb4613d, ceramico_estrutural: 0xa8593a, tijolo_macico: 0xb5683f,
    tela: 0xb0127b, concreto: 0x85837e, argamassa: 0xbfb7a8, graute: 0x6f6c66, verga: 0xa7a49d, viga: 0xa7a49d,
    /* 30/11/2026: as unidades novas do catálogo (concreto celular, gesso, solo-cimento, vidro, cobogó) — mesmas cores do PC_MATS do bim.js */
    concreto_celular: 0xe7e4dc, gesso: 0xf2f0ea, solo_cimento: 0xb9845a, vidro: 0xcfe3e6, cobogo_ceramico: 0xb4613d, cobogo_concreto: 0x9c9a95
  };

  /* --------------------------------------------- a família de uma parede */
  function nucleoDe(c) {
    var tp = c && c.tipoParede; if (!tp) return null;
    return arr(tp.camadas).filter(function (k) { return k.face === "nucleo"; })[0] || null;
  }
  function ehBlocok(c) {
    var tp = c && c.tipoParede; if (!tp) return false;
    if (/^blk-/.test(String(tp.id || ""))) return true;
    var n = nucleoDe(c); return !!(n && /^blocok_/.test(String(n.id || "")));
  }
  function familiaDe(c, todas) {
    if (!c || c.tipo !== "parede" || ehBlocok(c)) return null;
    if (c.alvFamilia && AU() && AU().familia(c.alvFamilia)) return String(c.alvFamilia);
    /* ALVENARIA PARAMÉTRICA (29/11/2026): a unidade escolhida na parede/tipo (js/alvtipos.js `alv.familia`) vale sobre a do núcleo */
    var alvT = c.tipoParede && c.tipoParede.alv;
    if (alvT && alvT.familia && AU() && AU().familia(alvT.familia)) return String(alvT.familia);
    var T = AT(), n = nucleoDe(c);
    if (n && T && T.NUCLEOS[n.id]) {
      var nu = T.NUCLEOS[n.id];
      if (nu.alv) return nu.alv;
      if (nu.alvPorFuncao) {
        var tipo = T.TIPOS[String(c.tipoParede.id || "")], f = c.tipoParede.funcao || (tipo && tipo.funcao) || "vedacao";   /* a função da FOTO (parede editada) vence */
        return nu.alvPorFuncao[f] || nu.alvPorFuncao.vedacao || null;
      }
      return null;   /* núcleo conhecido sem bloco (concreto, drywall): não assenta */
    }
    if (!todas) return null;
    if (n && n.material && /concreto|drywall|seco/i.test(String(n.material))) return null;
    /* parede sem tipo: pela espessura, o cerâmico de vedação de mesma largura (a obra corrente) */
    var t = num(n ? n.e : c.espessura, 0);
    if (!(t > 0.05)) return null;
    return t <= 0.105 ? "cv-8f-9" : (t <= 0.13 ? "cv-8f-11" : (t <= 0.165 ? "cv-9f-14" : (t <= 0.21 ? "cv-9f-19" : null)));
  }
  function ehCrua(c) {
    var tp = c && c.tipoParede; if (!tp) return false;
    return !arr(tp.camadas).some(function (k) { return k.face !== "nucleo"; });
  }

  /* --------------------------------------------- as paredes do estado → entradas do motor */
  /* PAREDE EM CAMADAS (29/11/2026 — "quando eu fizer um corte no 3D eu quero ver o tijolo"): com a CAIXA DE CORTE ligada, a parede
     REVESTIDA também assenta os blocos — só na faixa do NÚCLEO (o reboco, a cerâmica e a pintura continuam desenhados pelo
     js/paredecamadas.js). wN = o centro do núcleo no referencial da parede; soNucleo = o material do núcleo (só ele some de perto). */
  function nucleoDaParede(c) {
    var PC = global.ParedeCamadas; if (!PC || !PC.ehCamadas(c) || c.arco) return null;   /* curva: as camadas não fatiam o arco — sem blocos na corda */
    var L = PC.layout(c), k = L.camadas[L.nucleo]; if (!k) return null;
    return { wN: (k.w0 + k.w1) / 2 * L.sgn, mat3d: k.mat3d };
  }
  /* a regra de "que laje apoia e de que lado" é a do cálculo (js/alvestrutural.js, grupo bim: só existe com o BIM na tela) */
  function apoiosDaLaje(st, c) {
    var E = global.AlvEstrutural;
    if (!E && typeof require === "function") { try { E = require("./alvestrutural.js"); } catch (e) { E = null; } }
    return E && E.apoiosDaLaje ? E.apoiosDaLaje(st, c) : [];
  }
  function paredesDoEstado(st, vaosMap, todas, frameDe, aMundo, corte) {
    var U = AU(), lista = [];
    arr(st && st.caixas).forEach(function (c) {
      if (!c || c.tipo !== "parede") return;
      var nuC = !todas && !ehCrua(c) && corte ? nucleoDaParede(c) : null;
      if (!todas && !ehCrua(c) && !nuC) return;
      var fam = familiaDe(c, todas); if (!fam) return;
      var F = U.familia(fam); if (!F) return;
      var f = frameDe(c), p1 = aMundo(f, -f.L / 2, 0), p2 = aMundo(f, f.L / 2, 0);
      var vr = vaosMap[c.id] || {}, ac = vr.aceitos || [];
      var uI = U.unidade(F.pecas.inteiro), VC = dep("AlvVergaConc", "./alvvergaconc.js"), esc = VC && c.graute && c.graute.vergas ? VC.lerEscolhas(c.graute.vergas) : {};
      var alvJ = c.tipoParede && c.tipoParede.alv && Number(c.tipoParede.alv.junta) > 0 ? Number(c.tipoParede.alv.junta) / 1000 : null;
      lista.push({ c: c, f: f, fam: fam, l: uI.l, id: String(c.id), p1: { x: p1[0], y: p1[1] }, p2: { x: p2[0], y: p2[1] }, wN: nuC ? nuC.wN : 0, soNucleo: nuC ? nuC.mat3d : null, junta: alvJ,
                   entrada: { id: String(c.id), L: f.L, H: f.H, familia: fam, ini: { tipo: "livre" }, fim: { tipo: "livre" }, interrupcoes: [], fixas: [],
                              vaos: ac.map(function (v) { return { tipo: num(v.y0, 0) < 0.05 ? "porta" : "janela", x0: num(v.x0, 0) + f.L / 2, x1: num(v.x1, 0) + f.L / 2, y0: num(v.y0, 0), y1: num(v.y1, 0), concreto: v.id != null && esc[v.id] ? esc[v.id] : null }; }),
                              /* onde a laje chega de um lado só no topo: ali a cinta vai em canaleta J (só na estrutural) */
                              apoios: F.funcao === "estrutural" ? apoiosDaLaje(st, c) : [] } });
    });
    encontrar(lista);
    return lista;
  }

  /* ENCONTROS (js/alvpaginador.js): canto, T, cruzamento e parede partida em duas, com a ponta no eixo OU na face da outra parede.
     Na estrutural, quem atravessa em cada fiada sai do menor custo da paginação; na vedação, a de id menor atravessa nas ímpares (1ª, 3ª…).
     A escolha fica guardada: a planta, o 3D e o caderno chamam isto a cada desenho e o custo só muda quando a parede muda. */
  var _par = { chaves: [], v: {} };
  /* a parede vista em planta, sem o pavimento: a do andar repetido tem a mesma chave (desenhada em qualquer sentido) */
  function chaveDaParede(w) {
    function p(q) { return Math.round(q.x * 200) + "_" + Math.round(q.y * 200); }
    function vs(inv) { return w.entrada.vaos.map(function (v) { return [inv ? w.entrada.L - v.x1 : v.x0, inv ? w.entrada.L - v.x0 : v.x1, v.y0, v.y1].map(function (n) { return Math.round(n * 200); }).join("_"); }).sort().join(","); }
    var a = p(w.p1), b = p(w.p2), inv = a > b;
    return [inv ? b : a, inv ? a : b, w.fam, w.junta || "", Math.round(num(w.f.H, 0) * 200), vs(inv)].join(";");
  }
  function encontrar(lista) {
    var P = global.AlvPaginador || (typeof require === "function" ? require("./alvpaginador.js") : null), U = AU(), A = AS();
    if (!P || lista.length < 2) return;
    var porId = {}, algumaEstr = false;
    var ps = lista.map(function (w) {
      var F = U.familia(w.fam), T = U.unidade(F.pecas["amarracao-t"] || F.pecas.inteiro); porId[w.id] = w; if (F.funcao === "estrutural") algumaEstr = true;
      return { id: w.id, p1: w.p1, p2: w.p2, l: w.l, T: T ? T.c : 0.39, junta: w.junta || U.JUNTA, solto: w.c && w.c.vinculoSolto ? { p1: !!w.c.vinculoSolto.a, p2: !!w.c.vinculoSolto.b } : null,
               chave: chaveDaParede(w), info: { est: F.funcao === "estrutural", a: U.unidade(F.pecas.inteiro).a, y0: num(w.f.y0, 0), H: num(w.f.H, 0) } };
    });
    var ns = P.nos(ps); if (!ns.length) return;
    var TE = global.AlvTela || (typeof require === "function" ? require("./alvtela.js") : null), inf = {}; ps.forEach(function (q) { inf[q.id] = q.info; });
    if (TE && algumaEstr) TE.marcar(ns, function (id) { return inf[id]; });
    ns.forEach(function (n) {
      var a = n.linhas[0], b = n.linhas[1];
      n.v = n.tipo === "T" ? 1 : (n.tipo === "L" && String(a.a.w.id) > String(b.a.w.id) ? 1 : 0);
    });
    if (!algumaEstr || !A || !A.custo) { P.aplicar(ns, porId); return; }
    var ch = lista.map(function (w) { return [w.id, w.fam, w.junta, w.p1.x.toFixed(4), w.p1.y.toFixed(4), w.p2.x.toFixed(4), w.p2.y.toFixed(4), num(w.f.y0, 0).toFixed(3), num(w.f.H, 0).toFixed(3), w.c && w.c.vinculoSolto ? (w.c.vinculoSolto.a ? "a" : "") + (w.c.vinculoSolto.b ? "b" : "") : "", w.entrada.vaos.map(function (v) { return v.x0.toFixed(4) + "_" + v.x1.toFixed(4); }).join(",")].join(";"); }).join("|");
    if (_par.v[ch]) { ns.forEach(function (n, i) { n.v = _par.v[ch][i]; }); P.aplicar(ns, porId); return; }
    P.acertarParidades(ns, porId, function (e) { return A.custo(e, { junta: porId[e.id].junta }); });
    _par.v[ch] = ns.map(function (n) { return n.v; }); _par.chaves.push(ch);
    if (_par.chaves.length > 12) delete _par.v[_par.chaves.shift()];
  }

  /* --------------------------------------------- geometria de uma peça (cache por tipo) */
  function geoDaPeca(T, cache, uid, c, a, simples, inv) {
    var k = uid + "|" + Math.round(c * 1000) + "|" + Math.round(a * 1000) + (simples ? "|s" : "") + (inv ? "|i" : "");
    if (cache[k]) return cache[k];
    var U = AU(), u = U.unidade(uid);
    var g = U.geometria(u, { c: c, a: a, simples: simples, inv: inv });
    var pos = [], nor = [];
    function face(p0, p1, p2, p3, n) {
      [p0, p1, p2, p0, p2, p3].forEach(function (p) { pos.push(p[0], p[1], p[2]); nor.push(n[0], n[1], n[2]); });
    }
    g.caixas.forEach(function (b) {
      var x0 = b.x, x1 = b.x + b.w, y0 = b.y, y1 = b.y + b.h, z0 = b.z, z1 = b.z + b.d;
      face([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1]);
      face([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1]);
      face([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0]);
      face([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0]);
      face([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0]);
      face([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0]);
    });
    var geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute("normal", new T.Float32BufferAttribute(nor, 3));
    geo.userData = { tri: pos.length / 9 };
    cache[k] = geo;
    return geo;
  }

  /* ===================================================================== */
  var estado = { ligado: false, api: null, grupos: [], cache: {}, escondidas: [], ultimo: null, quadro: 0, resumo: null, mats: null };

  function materiais(T) {
    if (estado.mats) return estado.mats;
    var m = {};
    Object.keys(CORES).forEach(function (k) {
      m[k] = new T.MeshStandardMaterial({ color: CORES[k], roughness: k === "graute" ? 0.95 : (k === "vidro" ? 0.15 : 0.88), metalness: 0, transparent: k === "vidro", opacity: k === "vidro" ? 0.55 : 1 });
    });
    estado.mats = m;
    if (estado.opViga < 1) { m.viga.opacity = estado.opViga; m.viga.transparent = true; m.viga.depthWrite = false; }
    return m;
  }

  /* a peça cortada numa medida que o desenho não usa mais sai da memória. ⚠ Sem isto, cada centímetro arrastado de uma parede deixava uma geometria para sempre na
     placa de vídeo (tools/test-alvassentamento3d-memoria.mjs). Só roda DEPOIS de montar a cena nova: antes, jogaria fora e refaria os blocos de sempre. */
  function varrerCache(usadas) {
    Object.keys(estado.cache).forEach(function (k) { var g = estado.cache[k]; if (usadas[g.uuid]) return; try { g.dispose(); } catch (e) {} delete estado.cache[k]; });
  }

  function limpar() {
    /* dispose() de CADA InstancedMesh: no three r150 é o evento "dispose" dele que libera o buffer da
       instanceMatrix na placa (WebGLObjects). Sem isso cada reconstrução deixava os buffers da anterior
       (revisão de 21/10/2026 — tools/test-alvassentamento3d-memoria.mjs). A geometria (cache por tipo de
       peça) e a caixa unitária são compartilhadas: não levam dispose aqui. */
    estado.grupos.forEach(function (g) {
      if (g.grupo.parent) g.grupo.parent.remove(g.grupo);
      var ims = []; g.grupo.traverse(function (o) { if (o.isInstancedMesh) ims.push(o); });
      ims.forEach(function (o) { try { o.dispose(); } catch (e) {} });
    });
    estado.grupos = [];
    estado.escondidas.forEach(function (m) { m.visible = !(m.userData && m.userData._p10oculta); if (m.userData) m.userData._alvOculta = false; }); estado.escondidas = [];
  }

  /* ARGAMASSA E GRAUTE DO 3D (26/12/2026). A argamassa é uma caixa por fiada atrás das peças (é o que aparece na junta). Na
     fiada de canaleta essa caixa enchia a peça até o topo: a canaleta J saía na tela como um bloco fechado (a aba baixa, o
     canal e o apoio da laje sumiam). Aqui ela para no pé da canaleta, a junta EM PÉ entre duas canaletas ganha a argamassa no
     perfil da própria peça, e o graute ocupa o canal (largura e posição do catálogo), corrido por cima da junta.
     Puro: z/d são em relação ao meio da parede; a J do lado z− vai espelhada, como a peça. */
  function preenchimento(pecas, argamassa, U) {
    var VAO = 0.03, cans = [], out = { argamassa: [], juntas: [], graute: [] };
    arr(pecas).forEach(function (p) {
      if (!p.graute && !/canaleta/.test(p.papel)) return;
      var g = U.geometria(p.u, { c: p.c, a: p.a }); if (!g || !g.furos.some(function (h) { return h.canal; })) return;
      cans.push({ p: p, g: g, z: p.lado === -1 ? -1 : 1 });
    });
    cans.sort(function (a, b) { return a.p.y - b.p.y || a.p.x - b.p.x; });
    cans.forEach(function (c, i) {
      var p = c.p, n = cans[i + 1], vizinha = n && Math.abs(n.p.y - p.y) < 1e-4 && n.p.x - (p.x + p.c) <= VAO ? n.p.x : null;
      c.g.furos.forEach(function (h) {
        if (!h.canal) return;
        var z = c.z * (h.z + h.d / 2);
        out.graute.push({ x0: p.x, x1: vizinha != null ? Math.max(vizinha, p.x + p.c) : p.x + p.c, y0: p.y + h.y, y1: p.y + h.y + h.h - 0.01, z: z, d: h.d });
      });
      if (vizinha != null && vizinha - (p.x + p.c) > 0.001) c.g.caixas.forEach(function (b) {
        out.juntas.push({ x0: p.x + p.c, x1: vizinha, y0: p.y + b.y, y1: p.y + b.y + b.h, z: c.z * (b.z + b.d / 2), d: b.d });
      });
    });
    /* a caixa de argamassa da fiada: onde há canaleta por cima dela, ela termina no pé da canaleta (a junta deitada fica) */
    arr(argamassa).forEach(function (a) {
      /* ⚠ a ponta da faixa que cai na ponta de um bloco entra 5 mm, como na face: no mesmo plano as duas brigavam e o canto da casa e o
         lado do vão tremiam em bege (27/12/2026). Onde a faixa encosta em outra parede ela continua até o fim */
      var naPonta0 = false, naPonta1 = false; arr(pecas).forEach(function (p) { if (!(p.y > a.y0 - 1e-4 && p.y < a.y1 - 0.02)) return; if (Math.abs(p.x - a.x0) < 1e-3) naPonta0 = true; if (Math.abs(p.x + p.c - a.x1) < 1e-3) naPonta1 = true; });
      if (a.x1 - a.x0 > 0.03) a = { x0: a.x0 + (naPonta0 ? 0.005 : 0), x1: a.x1 - (naPonta1 ? 0.005 : 0), y0: a.y0, y1: a.y1 };
      var seg = [];
      cans.forEach(function (c) {
        var p = c.p; if (!(p.y > a.y0 - 1e-4 && p.y < a.y1 - 0.02) || p.x + p.c < a.x0 + 1e-4 || p.x > a.x1 - 1e-4) return;
        seg.push({ x0: Math.max(a.x0, p.x), x1: Math.min(a.x1, p.x + p.c), y: p.y });
      });
      seg.sort(function (s, t) { return s.x0 - t.x0; });
      var junto = [];
      seg.forEach(function (s) { var u = junto[junto.length - 1]; if (u && s.x0 - u.x1 <= VAO) { u.x1 = Math.max(u.x1, s.x1); u.y = Math.min(u.y, s.y); } else junto.push({ x0: s.x0, x1: s.x1, y: s.y }); });
      var x = a.x0;
      function cheia(x0, x1) { if (x1 - x0 > 0.001) out.argamassa.push({ x0: x0, x1: x1, y0: a.y0, y1: a.y1 }); }
      junto.forEach(function (s) {
        cheia(x, s.x0);
        if (s.y - a.y0 > 0.001) out.argamassa.push({ x0: s.x0, x1: s.x1, y0: a.y0, y1: s.y });
        x = s.x1;
      });
      cheia(x, a.x1);
    });
    return out;
  }

  /* TELA DE AMARRAÇÃO EM DESTAQUE (27/12/2026): o botão "Ver no 3D" da tela leva à parede, mas a faixa fica dentro da junta e ninguém a via.
     Aqui ela sai por cima da parede enquanto a parede está escolhida; trocou a escolha ou o modelo, some. A altura é de 2 cm (e não os
     milímetros da peça) porque de lado a faixa real vira um fio. */
  function apagarTelas() {
    var g = estado.realce; if (!g) return; estado.realce = null;
    if (g.grupo.parent) g.grupo.parent.remove(g.grupo);
  }
  function chaveSel() { try { return (global.BIM.selecao().uids || []).slice().sort().join("|"); } catch (e) { return ""; } }
  function realcarTelas(st, ids) {
    apagarTelas();
    var api = estado.api, A = AS(); if (!api || !api.THREE || !A || !global.BimArq || !BimArq.frameDe) return 0;
    var T = api.THREE, S = api.S, root = (S && S.modelRoot) || api.scene || (S && S.scene), quer = {}, vaosMap = {}, n = 0;
    arr(ids).forEach(function (i) { quer[String(i)] = 1; });
    try { vaosMap = api.vaos ? api.vaos(st) : {}; } catch (e) { vaosMap = {}; }
    var unit = estado.unit || (estado.unit = new T.BoxGeometry(1, 1, 1)), g = new T.Group(); g.name = "alv-telas-realce";
    var mat = estado.matRealce || (estado.matRealce = new T.MeshBasicMaterial({ color: CORES.tela, depthTest: false, depthWrite: false, transparent: true, opacity: 0.9 }));
    paredesDoEstado(st, vaosMap, true, BimArq.frameDe, BimArq.aMundo, false).forEach(function (w) {
      if (!quer[w.id] || !arr(w.entrada.telas).length) return;
      var r = A.paginar(w.entrada, w.junta ? { junta: w.junta } : null), f = w.f; if (!r || !r.ok) return;
      arr(r.telas).forEach(function (t) {
        var x = (t.x0 + t.x1) / 2 - f.L / 2, z = w.wN || 0, m = new T.Mesh(unit, mat);
        m.position.set(f.cx + x * f.co + z * f.si, f.y0 + t.y, f.cz - x * f.si + z * f.co); m.rotation.y = Math.atan2(f.si, f.co);
        m.scale.set(Math.max(1e-4, t.x1 - t.x0), 0.02, t.larg); m.renderOrder = 990; m.raycast = function () {}; m.userData = { unitBox: true, alvTela: true };
        g.add(m); n++;
      });
    });
    if (!n || !root) return 0;
    root.add(g); estado.realce = { grupo: g, sel: chaveSel(), n: n };
    return n;
  }

  function desenhar(st) {
    var api = estado.api; if (!api || !api.THREE) return null;
    var T = api.THREE, S = api.S, U = AU(), A = AS();
    limpar(); apagarTelas();
    if (!U || !A || !global.BimArq || !BimArq.frameDe) return null;
    var vaosMap = {};
    try { vaosMap = api.vaos ? api.vaos(st) : {}; } catch (e) { vaosMap = {}; }
    var corte = !!(S && S._cxMain && S._cxMain.on); estado.corte = corte;
    var lista = paredesDoEstado(st, vaosMap, estado.ligado, BimArq.frameDe, BimArq.aMundo, corte);
    if (!lista.length) { varrerCache({}); estado.resumo = { paredes: 0, pecas: 0, triangulos: 0 }; return estado.resumo; }
    var M = materiais(T), unit = estado.unit || (estado.unit = new T.BoxGeometry(1, 1, 1));
    /* 1ª passada: paginar e somar triângulos para decidir o detalhe */
    var res = lista.map(function (w) { return A.paginar(w.entrada, w.junta ? { junta: w.junta } : null); });
    var triTot = 0, pecTot = 0;
    res.forEach(function (r) { if (r && r.ok) { triTot += r.triangulos; pecTot += r.pecas.length; } });
    var simples = triTot > A.TETO.triangulosCena || pecTot > A.TETO.pecasCena;
    /* dentro do modelRoot: as peças herdam a mesma transformação do modelo do editor (as coordenadas são as dele) */
    var root = (S && S.modelRoot) || api.scene || (S && S.scene);
    var triReal = 0, avisos = [], usadas = {};
    lista.forEach(function (w, iw) {
      var r = res[iw]; if (!r || !r.ok) { if (r && r.motivo) avisos.push(w.id + ": " + r.motivo); return; }
      var f = w.f, F = U.familia(w.fam);
      var co = f.co, si = f.si;
      /* referencial da parede: x ao longo (co, 0, −si), y para cima, z na espessura (si, 0, co); origem no centro do eixo, na base */
      var mw = new T.Matrix4().set(co, 0, si, f.cx, 0, 1, 0, f.y0, -si, 0, co, f.cz, 0, 0, 0, 1);
      var grupo = new T.Group(); grupo.name = "alv-assentada-" + w.id; grupo.userData = { alvParede: w.id };
      var porGeo = {};
      r.pecas.forEach(function (p) {
        var geo = geoDaPeca(T, estado.cache, p.u, p.c, p.a, simples, p.inv);
        var k = geo.uuid; usadas[k] = 1;
        /* a J nasce com a aba baixa em z+ (a face de dentro). Laje do lado z−: gira meia volta em pé, em torno da própria peça */
        var m = p.lado === -1 ? new T.Matrix4().makeRotationY(Math.PI).setPosition(p.x + p.c - f.L / 2, p.y, w.wN || 0) : new T.Matrix4().makeTranslation(p.x - f.L / 2, p.y, w.wN || 0);
        (porGeo[k] = porGeo[k] || { geo: geo, grupoCor: U.unidade(p.u).grupo, ms: [] }).ms.push(m.premultiply(mw));
      });
      Object.keys(porGeo).forEach(function (k) {
        var g = porGeo[k], im = new T.InstancedMesh(g.geo, M[g.grupoCor] || M.ceramico_vedacao, g.ms.length);
        g.ms.forEach(function (m, i) { im.setMatrixAt(i, m); });
        im.instanceMatrix.needsUpdate = true; im.raycast = function () {}; im.userData = { alvPecas: true };
        im.computeBoundingSphere && im.computeBoundingSphere();
        grupo.add(im); triReal += g.geo.userData.tri * g.ms.length;
      });
      /* argamassa: caixas recuadas 5 mm de cada face — a junta aparece */
      var lA = r.espessura - 2 * A.RECUO_JUNTA;
      function caixas(lst, mat, prof) {
        if (!lst.length) return;
        var im = new T.InstancedMesh(unit, mat, lst.length);
        lst.forEach(function (b, i) {
          var m = new T.Matrix4().compose(new T.Vector3((b.x0 + b.x1) / 2 - f.L / 2, (b.y0 + b.y1) / 2, (w.wN || 0) + (b.z || 0)), new T.Quaternion(), new T.Vector3(Math.max(1e-4, b.x1 - b.x0), Math.max(1e-4, b.y1 - b.y0), b.d || prof));
          im.setMatrixAt(i, m.premultiply(mw));
        });
        im.instanceMatrix.needsUpdate = true; im.raycast = function () {}; im.userData = { unitBox: true };
        grupo.add(im); triReal += 12 * lst.length;
      }
      var pre = preenchimento(r.pecas, r.argamassa, U);
      caixas(pre.argamassa, M.argamassa, lA);
      caixas(pre.juntas, M.argamassa);
      caixas(r.vergas.filter(function (v) { return v.modo !== "canaleta" && v.modo !== "concreto"; }), M.verga, r.espessura);
      /* viga de concreto do cálculo: material só dela, para o comando Armadura deixá-la translúcida (opaca, ela escondia o ferro do vão) */
      caixas(r.vergas.filter(function (v) { return v.modo === "concreto"; }), M.viga, r.espessura);
      caixas(r.enchimentos || [], M.verga, r.espessura);   /* o que sobra entre o vão e a fiada inteira da verga ou da contraverga */
      /* o graute dentro da canaleta (verga, contraverga, respaldo) */
      caixas(pre.graute, M.graute);
      /* tela de amarração: no comando "Alvenaria assentada" aparece através do bloco (dentro da massa ninguém a veria); fora dele fica na junta, como na obra */
      if ((r.telas || []).length) { M.tela.depthTest = !estado.ligado; M.tela.transparent = !!estado.ligado; M.tela.needsUpdate = true; r.telas.forEach(function (t) { caixas([{ x0: t.x0, x1: t.x1, y0: t.y - 0.002, y1: t.y + 0.002 }], M.tela, t.larg); }); }
      root.add(grupo);
      estado.grupos.push({ id: w.id, grupo: grupo, centro: new T.Vector3(f.cx, f.y0 + f.H / 2, f.cz), raio: Math.max(f.L, f.H) / 2, res: r, soNucleo: w.soNucleo });
    });
    varrerCache(usadas);
    estado.resumo = { paredes: estado.grupos.length, pecas: pecTot, triangulos: triReal, simples: simples, avisos: avisos,
                      porParede: estado.grupos.map(function (g) { return { id: g.id, familia: g.res.familia, pecas: g.res.pecas.length, porPapel: g.res.porPapel, avisos: g.res.avisos, triangulos: g.res.triangulos }; }) };
    if (simples) avisos.push("Cena grande: as peças saem em caixa simples (teto de " + A.TETO.triangulosCena + " triângulos).");
    lod(true);
    return estado.resumo;
  }

  /* --------------------------------------------- blocos × parede lisa (30/12/2026)
     Os blocos têm material próprio e ficavam de fora do estilo de vista: em Linha oculta a obra ia para o branco e a parede
     continuava com o desenho do tijolo, sem jeito de tirar. "estilo" (o padrão) = blocos nos estilos com cor de material, parede
     lisa em Linha oculta e nos modelos de vista de desenho; "sempre" e "nunca" são a escolha da pessoa (menu Blocos e ferragem). */
  var PREF_BLOCOS = "orcapro:bim:alv:blocos", _quer = null;
  function blocosQuer() {
    if (_quer == null) { try { _quer = global.localStorage.getItem(PREF_BLOCOS); } catch (e) {} if (_quer !== "sempre" && _quer !== "nunca") _quer = "estilo"; }
    return _quer;
  }
  function blocosCabem() {
    var q = blocosQuer(), S = estado.api && estado.api.S; if (q !== "estilo") return q === "sempre";
    return !(S && S._estiloClaro && S._estiloClaro());
  }
  function redesenharCena() { var S = estado.api && estado.api.S; if (S) S._cenaMudouEm = global.performance ? global.performance.now() : 0; }

  /* --------------------------------------------- nível de detalhe */
  var _v = null;
  function lod(forcar) {
    var api = estado.api; if (!api || !estado.grupos.length) return;
    var S = api.S, T = api.THREE, cam = S && S.camera; if (!cam) return;
    var desenho = !cam.isPerspectiveCamera || (S.planta && S.planta.on) || (S.corteL && S.corteL.on) || !blocosCabem();
    var D = AS().TETO.distanciaDetalhe;
    _v = _v || new T.Vector3();
    estado.grupos.forEach(function (g) {
      _v.copy(g.centro); if (S.modelRoot) { S.modelRoot.updateMatrixWorld(); _v.applyMatrix4(S.modelRoot.matrixWorld); }
      var perto = !desenho && (_v.distanceTo(cam.position) - g.raio) < D;
      var fora = !!(estado.modos && estado.modos[g.id] === "oculta"), ver = perto && !fora;
      if (g.grupo.visible !== ver || forcar) {
        g.grupo.visible = ver;
        mostrarOriginal(g.id, !perto && !fora, g.soNucleo);
      }
    });
    reocultar();
  }
  /* ⚠ aplicar um ponto de vista (ou "restaurar") escreve a visibilidade peça por peça, e uma reconstrução troca as malhas:
     a parede lisa volta a acender POR CIMA dos blocos e a tela fica chuviscada. Visto no link do celular em 27/12/2026; o
     nível de detalhe só agia quando o grupo mudava. Uma passada só pelo modelo. */
  function reocultar() {
    var api = estado.api, S = api && api.S; if (!S || !S.modelRoot) return;
    var cobre = {}, tem = false;
    estado.grupos.forEach(function (g) { if (g.grupo.visible) { cobre[String(g.id)] = g; tem = true; } });
    if (!tem) return;
    S.modelRoot.traverse(function (m) {
      if (!m.isMesh || !m.visible) return; var ud = m.userData || {}, g = ud.mid === "edit" ? cobre[String(ud.expressID)] : null;
      if (!g || (g.soNucleo && ud.pcCamada !== g.soNucleo)) return;
      m.visible = false; m.userData._alvOculta = true; if (estado.escondidas.indexOf(m) < 0) estado.escondidas.push(m);
    });
  }
  function mostrarOriginal(id, mostra, soNucleo) {
    var api = estado.api, S = api && api.S; if (!S || !S.modelRoot) return;
    S.modelRoot.traverse(function (m) {
      if (!m.isMesh) return; var ud = m.userData || {};
      if (ud.mid === "edit" && String(ud.expressID) === String(id) && (!soNucleo || ud.pcCamada === soNucleo)) {
        /* _alvOculta: a peça está escondida SÓ por causa dos blocos — o raio do clique ainda a acerta (js/bim.js visivelParaRaio) */
        if (!mostra) { if (m.visible) { m.visible = false; m.userData._alvOculta = true; estado.escondidas.push(m); } }
        else if (!m.visible && estado.escondidas.indexOf(m) >= 0) { m.visible = !(m.userData && m.userData._p10oculta); m.userData._alvOculta = false; estado.escondidas.splice(estado.escondidas.indexOf(m), 1); }
      }
    });
  }

  var timer = null;
  var AlvAssentamento3D = {
    familiaDe: familiaDe, ehCrua: ehCrua, paredesDoEstado: paredesDoEstado, apoiosDaLaje: apoiosDaLaje, preenchimento: preenchimento,
    /* A PAGINAÇÃO DE UMA PAREDE (30/11/2026 — a prancha de paginação, js/paredepaginacao.js): o MESMO assentamento que o corte
       desenha — com os cantos, os encontros em T/X e os vãos aceitos do modelo —, só que de uma parede e sem 3D. */
    paginacaoDe: function (st, id) {
      var A = AS(), api = estado.api; if (!A || !AU() || !global.BimArq || !BimArq.frameDe) return null;
      var vaosMap = {};
      try { vaosMap = api && api.vaos ? api.vaos(st) : {}; } catch (e) { vaosMap = {}; }
      var w = paredesDoEstado(st, vaosMap, true, BimArq.frameDe, BimArq.aMundo, false).filter(function (x) { return x.id === String(id); })[0];
      if (!w) return null;
      var r = A.paginar(w.entrada, w.junta ? { junta: w.junta } : null);
      return r && r.ok ? { res: r, familia: w.fam, entrada: w.entrada } : (r || null);
    },
    realcarTelas: function (st, ids) { return realcarTelas(st || estado.ultimo, ids); },
    telasEmDestaque: function () { return estado.realce ? estado.realce.n : 0; },
    montar3d: function (api) {
      estado.api = api || null;
      try {
        if (api && api.S && api.S._tickExtra) api.S._tickExtra.push(function () {
          /* em todo quadro: parado, o 3D desenha poucos quadros por segundo e esperar 15 deixava a faixa na tela por segundos depois de soltar */
          if (estado.realce && estado.realce.sel !== chaveSel()) apagarTelas();
          if (++estado.quadro % 15) return;
          /* a caixa de corte ligou/desligou: a parede revestida entra/sai do assentamento (sem esperar a próxima reconstrução) */
          var cOn = !!(api.S._cxMain && api.S._cxMain.on);
          if (estado.ultimo && cOn !== !!estado.corte) { try { desenhar(estado.ultimo); } catch (eC) {} return; }
          lod(false);
        });
      } catch (e) {}
      return {
        aposRebuild: function (st) {
          estado.ultimo = st || null;
          clearTimeout(timer);
          timer = setTimeout(function () { try { desenhar(estado.ultimo); } catch (e) { try { console.warn("[alvenaria assentada]", e); } catch (_) {} } }, 250);
        }
      };
    },
    /* o comando "Alvenaria assentada": todas as paredes de alvenaria cruas (sem o revestimento) */
    alternar: function (liga) {
      estado.ligado = liga == null ? !estado.ligado : !!liga;
      var st = estado.ultimo;
      if (!st) { try { var e = global.BIM && BIM.editarEstado ? BIM.editarEstado() : null; st = e && e.estado ? e.estado : null; } catch (e2) {} }
      var r = desenhar(st);
      return { ligado: estado.ligado, resumo: r };
    },
    ligado: function () { return estado.ligado; },
    /* blocos no 3D: sem valor, diz a escolha; "estilo" | "sempre" | "nunca" grava e aplica na hora */
    blocos: function (v) {
      if (v === "estilo" || v === "sempre" || v === "nunca") { _quer = v; try { global.localStorage.setItem(PREF_BLOCOS, v); } catch (e) {} lod(true); redesenharCena(); }
      return blocosQuer();
    },
    blocosNoEstilo: blocosCabem,
    /* o estilo de vista mudou (js/bim.js estiloVisual): sem isto a troca esperava o próximo passo do nível de detalhe */
    aoEstilo: function () { lod(true); redesenharCena(); },
    redesenhar: function () { return desenhar(estado.ultimo); },
    resumo: function () { return estado.resumo; },
    /* gancho de teste (e2e): põe a câmera num ponto olhando um alvo, e o nível de detalhe recalcula.
       pos/alvo em coordenadas do MODELO; mundo = true → já estão no MUNDO (as de BIM._caixaMalha e da caixa de corte).
       30/11/2026: os prints do bloco de gesso e da fachada ventilada saíam vazios ou de quina porque o e2e passava a caixa
       da malha (mundo) aqui e ela levava a transformação do modelo por cima. */
    _camera: function (pos, alvo, mundo) {
      var S = estado.api && estado.api.S; if (!S || !S.camera || !S.orbit) return false;
      var T = estado.api.THREE, P = new T.Vector3(pos[0], pos[1], pos[2]), A = new T.Vector3(alvo[0], alvo[1], alvo[2]);
      if (S.modelRoot && !mundo) { S.modelRoot.updateMatrixWorld(true); P.applyMatrix4(S.modelRoot.matrixWorld); A.applyMatrix4(S.modelRoot.matrixWorld); }
      S.camera.position.copy(P); S.orbit.target.copy(A); S.orbit.update(); lod(true); return true;
    },
    /* gancho de teste (e2e): onde a caixa min/max (MUNDO) cai na tela — os 8 cantos projetados pela câmera atual, em
       coordenadas de tela de -1 a 1 (x da esquerda para a direita, y de baixo para cima); atras = cantos atrás da câmera */
    _naTela: function (min, max) {
      var S = estado.api && estado.api.S; if (!S || !S.camera) return null;
      var T = estado.api.THREE, r = { x0: 9, x1: -9, y0: 9, y1: -9, atras: 0 }, i, v;
      S.camera.updateMatrixWorld(true);
      for (i = 0; i < 8; i++) {
        v = new T.Vector3(i & 1 ? max[0] : min[0], i & 2 ? max[1] : min[1], i & 4 ? max[2] : min[2]);
        if (v.clone().applyMatrix4(S.camera.matrixWorldInverse).z > 0) { r.atras++; continue; }
        v.project(S.camera);
        r.x0 = Math.min(r.x0, v.x); r.x1 = Math.max(r.x1, v.x); r.y0 = Math.min(r.y0, v.y); r.y1 = Math.max(r.y1, v.y);
      }
      return r;
    },
    /* ⚠ A VISTA 2D NÃO É O {3D} DE PERTO (26/10/2026, defeito da 1.2.182). O nível de detalhe acima troca a parede pelos
       blocos com a câmera a menos de TETO.distanciaDetalhe (18 m) — e troca ESCONDENDO a malha original (visible = false,
       _alvOculta) e pondo os grupos de blocos (InstancedMesh) dentro do modelRoot. A planta, o corte e a elevação
       (js/bim.js vista2d) leem a cena e respeitam a visibilidade: extraídas com o 3D de perto, as paredes cruas SUMIAM da
       planta (o Rogério: "volto para a planta baixa e as paredes somem ou aparecem só algumas" — só as que estavam a mais
       de 18 m da câmera ficavam) e um bloco e uma caixa de 1 m da argamassa (a geometria da instância sem a matriz dela)
       apareciam soltos na origem. Não era da fluidez: com o segundo plano desligado o mesmo acontecia na hora do clique
       (tools/e2e-bim-planta-paredes.js, PAREDES_CN_FILA=1).
       paraDesenho(fn) roda fn com a cena como o desenho técnico a vê — a parede original no lugar, os blocos fora — e
       devolve a visibilidade EXATA de antes (não recalcula o nível de detalhe: nada muda no 3D). Síncrono; aninhado vale. */
    paraDesenho: function (fn) {
      var trocas = [];
      estado.grupos.forEach(function (g) { if (g.grupo && g.grupo.visible !== false) { trocas.push([g.grupo, g.grupo.visible]); g.grupo.visible = false; } });
      estado.escondidas.forEach(function (m) { if (m && m.visible === false && m.userData && m.userData._alvOculta === true && !m.userData._p10oculta) { trocas.push([m, false]); m.visible = true; } });
      try { return fn(); } finally { for (var i = trocas.length - 1; i >= 0; i--) trocas[i][0].visible = trocas[i][1]; }
    },
    /* comando Armadura (js/bimarmadura3d.js): op = opacidade da viga de concreto; null devolve a opaca */
    verFerro: function (op) {
      estado.opViga = op == null ? 1 : op; if (!estado.mats) return;
      var v = estado.mats.viga, t = estado.opViga < 1; if (v.opacity === estado.opViga && v.transparent === t) return;
      v.opacity = estado.opViga; v.transparent = t; v.depthWrite = !t; v.needsUpdate = true;
    },
    /* "Ver como" do link (js/bim.js _aparencia3d): por parede, "oculta" | "transparente" | "fantasma"; {} devolve os blocos opacos */
    modos: function (mapa) {
      estado.modos = mapa || {};
      estado.grupos.forEach(function (g) {
        var md = estado.modos[g.id], op = md === "transparente" ? 0.22 : md === "fantasma" ? 0.1 : 0;
        g.grupo.traverse(function (o) {
          if (!o.isMesh) return;
          if (o.userData._matCheio) { if (o.material !== o.userData._matCheio && o.material.dispose) o.material.dispose(); o.material = o.userData._matCheio; delete o.userData._matCheio; }
          if (!op || Array.isArray(o.material)) return;
          var c = o.material.clone(); c.transparent = true; c.depthWrite = false; c.opacity = op;
          o.userData._matCheio = o.material; o.material = c;
        });
      });
      lod(true);
    },
    /* a RA nativa (arquivo) leva os blocos de TODAS as paredes que não estão ocultas, perto ou longe da câmera; depois o nível de detalhe volta */
    paraArquivo: function (fn) {
      if (!estado.grupos.length || blocosQuer() === "nunca") return fn();
      estado.grupos.forEach(function (g) {
        if (estado.modos && estado.modos[g.id] === "oculta") return;
        g.grupo.visible = true; mostrarOriginal(g.id, false, g.soNucleo);
      });
      try { return fn(); } finally { lod(true); }
    },
    reocultar: reocultar,
    gruposVisiveis: function () { return estado.grupos.filter(function (g) { return g.grupo.visible; }).length; },   /* e2e do link: os blocos não são malhas do modelRoot */
    /* para o e2e: força o detalhe (ou o longe) sem mexer na câmera */
    forcarDetalhe: function (perto) { estado.grupos.forEach(function (g) { g.grupo.visible = !!perto; mostrarOriginal(g.id, !perto, g.soNucleo); }); }
  };

  global.AlvAssentamento3D = AlvAssentamento3D;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvAssentamento3D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
