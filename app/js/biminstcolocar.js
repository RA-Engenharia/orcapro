/* =====================================================================
 * biminstcolocar.js — COLOCAÇÃO DE PEÇAS no BIM de instalações (18/10/2026).
 *
 * Pedido do Rogério:
 *  1) "O modo mais fácil possível de colocar conexões em tubos que já estão no projeto. Quero colocar um registro de
 *     gaveta: aponto o cursor em cima do tubo e ele já identifica, acha certinho e coloca."
 *  2) "Sempre que eu clicar numa peça e apertar Espaço, ele rotaciona a peça. Serve para caixa sifonada, vaso etc."
 *  3) "Quando eu estiver colocando a peça, no 3D ou na planta, antes de clicar, com o mouse andando, ele já mostra a
 *     volumetria da peça, para eu posicionar certinho. Hoje só depois que eu clico ela aparece."
 *
 * O QUE FAZ
 *  · PRÉVIA ("fantasma"): com a ferramenta de família (louça, equipamento, família importada, seletor de tipos), de peça
 *    (caixa sifonada, ralo, caixa) ou de acessório/conexão no tubo armada, a MESMA malha da peça, translúcida, segue o
 *    cursor no 3D; na planta e no corte, o contorno dela. Encaixes: a louça encosta na FACE da parede pelo lado do
 *    cursor (de costas para a parede — Z local para fora, a convenção do js/familia.js); a caixa e o ralo vão para o
 *    PISO ACABADO pela regra do nível automático (js/hidnivel.js, HidNivel.em — se carregado); o acessório vai para o
 *    EIXO do tubo. Cota temporária do eixo da peça até a parede mais próxima. O clique confirma; Esc cancela.
 *  · INSERIR NO TUBO: acessório (registro de gaveta, de pressão, de esfera, válvula de retenção — op `acessorio`, que
 *    divide o tubo) ou conexão (luva, redução, tê, junção — o tubo é DIVIDIDO no ponto e a conexão sai da rede, como em
 *    qualquer nó; o tê/junção ganha um RAMAL na direção do cursor). O tubo sob o cursor é realçado; a prévia se alinha
 *    ao eixo no DN do tubo; a ficha da peça (js/hidpecas.js) é procurada nesse DN — sem ficha, o tipo que tem e o aviso.
 *    União e tê de inspeção NÃO estão no catálogo de conexões do motor: a ferramenta diz "pendente" e não inventa peça.
 *  · ESPAÇO GIRA: durante a colocação gira a prévia 90° (Shift+Espaço, no sentido contrário); no tubo, gira em torno do
 *    EIXO do tubo (o volante do registro para o lado/para cima; o ramal do tê para o lado/para cima). Com UMA peça
 *    colocada e selecionada (sem ferramenta), Espaço a gira no lugar: louça/equipamento 90° (a louça ENCOSTADA na parede
 *    passa para o outro lado dela), caixa/ralo 90°, acessório em torno do tubo. Os tubos que chegavam nos pontos de
 *    ligação da família vão junto (a ponta acompanha o ponto); o kit do aparelho se refaz sozinho (js/hidkitui.js lê a
 *    pose). Uma op (ou um lote) por giro: UM Ctrl+Z desfaz.
 *
 * PURO (Node, tools/test-hid-colocar.js): tuboSob, inserir, girar, poseFamilia, cotaParede, frenteAcessorio.
 * TELA: montar3d (gancho do js/bim.js: S._colocar), a planta/corte (embrulha BimPlantaModelar.mover2d) e os cliques
 *   (embrulha BimInstUI.clique/cliqueAcessorio e a Propriedades do acessório). Ganchos pequenos no js/bim.js
 *   (pointermove, fantasma e clique da família) e no js/biminstui.js (o volante gira com o `giro` do acessório).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, arq) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HP() { return dep("HidPecas", "./hidpecas.js"); }
  function HN() { return global.HidNivel || null; }
  function B() { return global.BIM || null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function d3(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); }
  function fmt(v, c) { var p = Math.pow(10, c == null ? 2 : c); return (Math.round(v * p) / p).toFixed(c == null ? 2 : c).replace(".", ","); }
  function un3(v) { var L = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z) || 1; return { x: v.x / L, y: v.y / L, z: v.z / L }; }
  function dot3(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function cross3(a, b) { return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x }; }
  function add3(a, b, s) { return { x: a.x + b.x * s, y: a.y + b.y * s, z: a.z + b.z * s }; }
  var TAU = Math.PI * 2;
  function normAng(a) { a = a % TAU; if (a < 0) a += TAU; return r4(a > TAU - 1e-4 ? 0 : a); }
  /* gira v em torno do eixo unitário k por th (Rodrigues) */
  function girarEm(v, k, th) {
    var c = Math.cos(th), s = Math.sin(th), kv = cross3(k, v), kd = dot3(k, v);
    return { x: v.x * c + kv.x * s + k.x * kd * (1 - c), y: v.y * c + kv.y * s + k.y * kd * (1 - c), z: v.z * c + kv.z * s + k.z * kd * (1 - c) };
  }

  /* folgas de TELA e de desenho (não é norma) */
  var GEO = {
    pxTubo: 10,          // hid:ok até isto (px) do eixo do tubo na tela, o cursor "está no tubo"
    encaixeParede: 0.80, // hid:ok a louça encosta na parede quando o cursor está a menos disto da face
    encostada: 0.03,     // hid:ok a louça já colocada está "encostada" quando a face de trás está a menos disto da face da parede
    cotaMax: 4.0,        // hid:ok a cota temporária procura parede até esta distância
    ramal: 0.30,         // hid:ok comprimento do ramal que nasce do tê/junção inserido (estica-se depois com a ferramenta Tubo)
    margemPonta: 0.05,   // hid:ok a conexão não entra a menos disto das pontas do tubo
    pontaSolta: 0.10,    // hid:ok ao girar a louça, a ponta SOLTA de tubo a até isto do ponto livre dela vai junto e liga (14/12/2026)
    quaseLigado: 0.30    // hid:ok ponta do mesmo sistema a até isto do ponto livre = o ponto está "quase ligado": o giro avisa que segue sem tubo
  };

  /* ================================================================ PURO */
  /* o que entra no tubo além dos acessórios do motor (BimInst.ACESSORIOS): as conexões que a REDE já sabe fazer num nó */
  var CONEXOES = {
    "cx:luva":        { tipo: "luva", nome: "Luva" },
    "cx:reducao":     { tipo: "reducao", nome: "Redução" },
    "cx:te":          { tipo: "te", nome: "Tê", ramal: 90 },
    "cx:juncao":      { tipo: "juncao", nome: "Junção", ramal: 45, so: ["esgoto", "pluvial", "ventilacao"] },
    /* PENDÊNCIAS FINAIS (18/10/2026): a UNIÃO (água) e o TÊ DE INSPEÇÃO (esgoto/pluvial/ventilação) são peças em linha do motor
       (BimInst.PECAS_LINHA): o tubo se divide e o nó do meio vira a peça (pecaFim no trecho de montante) — ficha, geometria e SINAPI */
    "cx:uniao":       { tipo: "uniao", nome: "União", so: ["agua_fria", "agua_quente"], pecaLinha: "uniao" },
    "cx:te_inspecao": { tipo: "te_inspecao", nome: "Tê de inspeção", so: ["esgoto", "pluvial", "ventilacao"], pecaLinha: "te_inspecao" },
    /* 06/11/2026: a CURVA DE TRANSPOSIÇÃO soldável (js/biminsttransp.js): peça em linha posta NO CRUZAMENTO com outro tubo de água (cfg.outro) — só se a regra de "cabe"
       passa. 26/12/2026 (pedido 161): na paleta; o tubo cruzado sai do ponto do mouse e o Espaço passa a peça para o outro tubo e vira o arco. */
    "cx:curva_transposicao": { tipo: "curva_transposicao", nome: "Curva de transposição", so: ["agua_fria", "agua_quente"], pecaLinha: "curva_transposicao", transposicao: true, semFicha: true }
  };
  var ORDEM_INLINE = ["ra-registro-gaveta", "ra-registro-pressao", "ra-registro-esfera", "ra-valvula-retencao", "cx:luva", "cx:reducao", "cx:te", "cx:juncao", "cx:uniao", "cx:te_inspecao", "cx:curva_transposicao"];
  function oQue(famId) { var I = BI(); if (I && I.ACESSORIO_DA_FAM && I.ACESSORIO_DA_FAM[famId]) return "acessorio"; if (CONEXOES[famId]) return "conexao"; return null; }
  function nomeInline(famId) { var I = BI(); if (oQue(famId) === "acessorio") return I.ACESSORIOS[I.ACESSORIO_DA_FAM[famId]].nome; return CONEXOES[famId] ? CONEXOES[famId].nome : famId; }

  /* a lista de ops achatada (lotes abertos) e os ids já usados (estado + ops) */
  function achatar(ops) { var out = []; (function rec(l) { arr(l).forEach(function (o) { if (!o) return; if (o.op === "lote") rec(o.ops); else out.push(o); }); })(ops); return out; }
  function idsUsados(estado, ops) {
    var u = {}, ins = (estado && estado.instalacoes) || {};
    arr(ins.trechos).concat(arr(ins.pecas), arr(ins.acessorios), arr(estado && estado.familias)).forEach(function (x) { if (x && x.id != null) u[String(x.id)] = 1; });
    (function rec(l) { arr(l).forEach(function (o) { if (!o) return; if (o.id != null) u[String(o.id)] = 1; if (o.novoId != null) u[String(o.novoId)] = 1; if (o.op === "lote") rec(o.ops); }); })(ops);
    return u;
  }
  function novoId(pref, usados) { for (var i = 1; i < 100000; i++) { var id = pref + i; if (!usados[id]) { usados[id] = 1; return id; } } return pref + Date.now(); }
  /* as MARCAS da op original do trecho (kit, amb, rede, kitParte…): o trecho regravado continua sendo do mesmo dono */
  var CAMPOS_GEO = { op: 1, id: 1, p1: 1, p2: 1, sistema: 1, material: 1, dn: 1, continua: 1 };
  function marcasDe(ops, id) {
    var o = null; achatar(ops).forEach(function (x) { if (x.op === "trecho" && String(x.id) === String(id)) o = x; });
    var m = {}; if (o) Object.keys(o).forEach(function (k) { if (!CAMPOS_GEO[k] && o[k] !== undefined) m[k] = JSON.parse(JSON.stringify(o[k])); });
    return m;
  }
  function trechoDe(estado, id) { return arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return String(t.id) === String(id); })[0] || null; }

  /* o TUBO sob o ponto. o.proj(p3) → {x,y} (tela ou desenho); sem proj, a planta (x, z). tol na mesma unidade.
     o.filtro(t) escolhe os sistemas. Devolve { trecho, s (0..1), q (ponto no eixo), u (direção p1→p2), d } */
  /* a fração s ∈ [0,1] do tubo t cuja PROJEÇÃO fica mais perto do ponto de tela `alvo` (amostra + seção áurea) */
  var AMOSTRAS_TELA = 32, PASSOS_REFINO = 24;
  function refinarNaTela(t, proj, alvo) {
    function ptS(s) { return { x: t.p1.x + (t.p2.x - t.p1.x) * s, y: t.p1.y + (t.p2.y - t.p1.y) * s, z: t.p1.z + (t.p2.z - t.p1.z) * s }; }
    function dist(s) { var q = proj(ptS(s)); return q ? Math.sqrt(Math.pow(alvo.x - q.x, 2) + Math.pow(alvo.y - q.y, 2)) : Infinity; }
    var mi = -1, md = Infinity, k;
    for (k = 0; k <= AMOSTRAS_TELA; k++) { var dk = dist(k / AMOSTRAS_TELA); if (dk < md) { md = dk; mi = k; } }
    if (mi < 0 || !isFinite(md)) return null;
    var lo = Math.max(0, (mi - 1) / AMOSTRAS_TELA), hi = Math.min(1, (mi + 1) / AMOSTRAS_TELA), g = (Math.sqrt(5) - 1) / 2;
    var c = hi - g * (hi - lo), e = lo + g * (hi - lo), fc = dist(c), fe = dist(e);
    for (k = 0; k < PASSOS_REFINO; k++) {
      if (fc < fe) { hi = e; e = c; fe = fc; c = hi - g * (hi - lo); fc = dist(c); }
      else { lo = c; c = e; fc = fe; e = lo + g * (hi - lo); fe = dist(e); }
    }
    var s = (lo + hi) / 2, ds = dist(s);
    return isFinite(ds) ? { s: s, d: ds } : null;
  }
  function tuboSob(estado, p, o) {
    o = o || {};
    var proj = o.proj || function (q) { return { x: q.x, y: q.z }; }, alvo = o.proj ? p : { x: p.x, y: p.z }, tol = num(o.tol, 0.25), melhor = null;
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      if (o.filtro && !o.filtro(t)) return;
      var a = proj(t.p1), b = proj(t.p2); if (!a || !b) return;
      var dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy, s, d;
      if (L2 < 1e-10) { s = o.yTrab != null ? Math.max(0, Math.min(1, (o.yTrab - t.p1.y) / ((t.p2.y - t.p1.y) || 1))) : 0.5; d = Math.sqrt(Math.pow(alvo.x - a.x, 2) + Math.pow(alvo.y - a.y, 2)); }
      else { s = Math.max(0, Math.min(1, ((alvo.x - a.x) * dx + (alvo.y - a.y) * dy) / L2)); d = Math.sqrt(Math.pow(alvo.x - (a.x + dx * s), 2) + Math.pow(alvo.y - (a.y + dy * s), 2)); }
      /* JUNÇÃO 18/10/2026: no 3D a tela é PERSPECTIVA — a fração linear na tela não é a fração no tubo (o registro caía
         0,4 m antes do cursor num tubo de 4 m em perspectiva; e2e-bim-p12). Refina a fração no ESPAÇO: o ponto do tubo
         cuja projeção é a mais perto do cursor. */
      if (o.proj && L2 >= 1e-10) { var rf = refinarNaTela(t, proj, alvo); if (rf) { s = rf.s; d = rf.d; } }
      if (d <= tol && (!melhor || d < melhor.d)) melhor = { trecho: t, s: s, d: d };
    });
    if (!melhor) return null;
    var t0 = melhor.trecho, u = un3({ x: t0.p2.x - t0.p1.x, y: t0.p2.y - t0.p1.y, z: t0.p2.z - t0.p1.z });
    melhor.q = { x: r4(t0.p1.x + (t0.p2.x - t0.p1.x) * melhor.s), y: r4(t0.p1.y + (t0.p2.y - t0.p1.y) * melhor.s), z: r4(t0.p1.z + (t0.p2.z - t0.p1.z) * melhor.s) };
    melhor.u = u;
    return melhor;
  }

  /* face a face do acessório = a distância entre os dois conectores da família avaliada no DN do tubo (o mesmo do biminstui) */
  function comprimentoAc(famAval, famId, tipoId, dn) {
    var I = BI(), av = typeof famAval === "function" ? famAval(famId, tipoId, { DN: dn }) : null;
    if (!av || !av.conectores || av.conectores.length < 2) return I.ACESSORIO_PADRAO;
    var a = av.conectores[0], b = av.conectores[1], L = Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2));
    return r4(Math.min(I.ACESSORIO_MAX, Math.max(I.ACESSORIO_MIN, L)));
  }
  /* o lado HORIZONTAL do tubo (para o volante e para o ramal): perpendicular ao eixo; tubo vertical → +X */
  function ladoBase(u) { var n = { x: u.z, y: 0, z: -u.x }, L = Math.sqrt(n.x * n.x + n.z * n.z); return L < 1e-6 ? { x: 1, y: 0, z: 0 } : { x: n.x / L, y: 0, z: n.z / L }; }
  /* a FRENTE do registro (para onde o castelo e o volante apontam) pelo giro do acessório; giro 0 → null (o padrão do HidGeo) */
  function frenteAcessorio(a) {
    var g = num(a && a.giro, 0); if (!a || !a.dir || Math.abs(g % 360) < 1e-6) return null;
    var d = un3(a.dir), f0 = Math.abs(d.y) > 0.9 ? { x: 0, y: 0, z: 1 } : ladoBase(d), f = girarEm(f0, d, g * Math.PI / 180);
    return [r4(f.x), r4(f.y), r4(f.z)];
  }
  /* FRENTE B (19/10/2026, D-01): o inverso de frenteAcessorio — o GIRO (graus, em torno do eixo `dir` do tubo, no mesmo sentido
     do girarEm) que leva a frente padrão do registro até `frente` (a direção para DENTRO do cômodo que ele serve: pedido do
     Rogério, "sempre para o sentido onde está o ambiente"). 0 = a frente padrão já serve. `frente` paralela ao eixo → 0. */
  function giroPara(dir, frente) {
    if (!dir || !frente) return 0;
    var d = un3(dir), f0 = Math.abs(d.y) > 0.9 ? { x: 0, y: 0, z: 1 } : ladoBase(d), fr = { x: num(frente.x, 0), y: num(frente.y, 0), z: num(frente.z, 0) };
    var k = dot3(fr, d), fp = { x: fr.x - d.x * k, y: fr.y - d.y * k, z: fr.z - d.z * k };
    if (Math.sqrt(dot3(fp, fp)) < 1e-6) return 0;
    fp = un3(fp);
    var g = Math.atan2(dot3(d, cross3(f0, fp)), dot3(f0, fp)) * 180 / Math.PI, gr = Math.round(((g % 360) + 360) % 360 * 100) / 100;   /* 0,01° basta */
    return gr >= 360 - 1e-9 ? 0 : gr;
  }

  /* FRENTE B (19/10/2026, D-01): para que lado da parede fica o CÔMODO do ponto `p` embutido nela — a normal (planta) da parede que o
     contém, virada para o ambiente delimitado com aparelho sanitário (sonda a SONDA_COMODO da face); sem ambiente, o lado do aparelho
     sanitário mais perto. null = o ponto não está numa parede (tubo aparente: fica a frente padrão). */
  var SONDA_COMODO = 0.40;   // m: sonda à frente da face da parede (a mesma do auditor do TA)
  function dentroPol(p, pol) { var c = false; for (var i = 0, j = pol.length - 1; i < pol.length; j = i++) { var a = pol[i], b = pol[j]; if (((a.z > p.z) !== (b.z > p.z)) && (p.x < (b.x - a.x) * (p.z - a.z) / (b.z - a.z) + a.x)) c = !c; } return c; }
  /* ⚠ REVISÃO ADVERSARIAL (20/10/2026): só PONTO DE ÁGUA diz qual cômodo o registro serve. Com "toda família hid-" contavam o
     ralo, as caixas (inspeção, gordura, sifonada), o extintor, o sprinkler e o hidrante: o registro do banheiro virava para o
     corredor do extintor, para a área de serviço do ralo e para o quintal da caixa de inspeção. Família importada (fora do
     catálogo hid-/ra-) vale pelo conector de água da própria família avaliada. */
  var PONTO_AGUA = /^hid-(bacia|lavatorio|cuba|chuveiro|pia|tanque-lavar|mictorio|torneira|misturador|ducha|valvula-descarga|caixa-descarga|bebedouro)|^ra-(bacia|lavatorio|chuveiro|tanque)/;
  function pontoDeAgua(f, famAval) {
    var id = String(f && f.famId);
    if (/registro|porta|janela/.test(id)) return false;
    if (PONTO_AGUA.test(id)) return true;
    if (/^hid-|^ra-/.test(id) || typeof famAval !== "function") return false;
    try { var av = famAval(f.famId, f.tipoId, f.inst || {}); return arr(av && av.conectores).some(function (c) { return c && (c.sistema === "agua_fria" || c.sistema === "agua_quente"); }); } catch (e) { return false; }
  }
  /* a parede (caixa do BimEdit) que CONTÉM o ponto p em planta — a de eixo mais perto; null = fora de parede (tubo aparente) */
  function paredeQueContem(estado, p) {
    var w = null;
    paredes(estado).forEach(function (c) {
      var E = eixoParede(c), dx = p.x - c.cx, dz = p.z - c.cz, uu = dx * E.a.x + dz * E.a.z, ww = dx * E.n.x + dz * E.n.z;
      if (Math.abs(uu) > c.comprimento / 2 + 1e-6 || Math.abs(ww) > num(c.espessura, 0) / 2 + 1e-6) return;
      if (!w || Math.abs(ww) < w.ww) w = { c: c, E: E, ww: Math.abs(ww) };
    });
    return w;
  }
  function ladoComodo(estado, p, famAval) {
    var w = paredeQueContem(estado, p);
    if (!w) return null;
    var san = arr(estado.familias).filter(function (f) { return pontoDeAgua(f, famAval); });
    var ambs = arr(estado.ambientes).filter(function (A) { return A && A.calc && arr(A.calc.contorno).length >= 3 && san.some(function (f) { return dentroPol(f, A.calc.contorno); }); });
    var off = num(w.c.espessura, 0) / 2 + SONDA_COMODO, lados = [1, -1].map(function (sg) { var q = { x: p.x + w.E.n.x * sg * off, z: p.z + w.E.n.z * sg * off }; return { sg: sg, amb: ambs.some(function (A) { return dentroPol(q, A.calc.contorno); }) }; });
    var sg = lados[0].amb !== lados[1].amb ? (lados[0].amb ? 1 : -1) : 0;
    if (!sg) { var best = null; san.forEach(function (f) { var d = Math.hypot(f.x - p.x, f.z - p.z), v = (f.x - p.x) * w.E.n.x + (f.z - p.z) * w.E.n.z; if (Math.abs(v) > 1e-6 && (!best || d < best.d)) best = { d: d, s: v > 0 ? 1 : -1 }; }); sg = best ? best.s : 0; }
    return sg ? { x: w.E.n.x * sg, y: 0, z: w.E.n.z * sg } : null;
  }

  /* FRENTE H2 (20/10/2026): o lado do volante do registro posto à mão é o do PONTO QUE ELE ALIMENTA. Antes o cômodo delimitado
     com ponto de água ganhava sempre: o registro da TORNEIRA DE JARDIM, na face externa da parede da cozinha, virava o volante
     para a cozinha (quem fecha a torneira do quintal entra na casa). Regra (critério RA, PADROES-PROJETO-RA R-C3/R-C9): segue
     o tubo A JUSANTE do registro até o(s) ponto(s) de utilização e vira para o lado deles (cômodo ou área externa); sem tubo a
     jusante que chegue a um ponto, o cômodo vizinho (ladoComodo). Jusante = o lado SEM a alimentação (espera "continua" de água
     ou saída de reservatório/cavalete); sem alimentação achada (ou nos dois lados), o lado da ponta p2 (o traçado desenha a
     água de p1 para p2); se só um lado chega a ponto, é ele. Grafo: HidGrafo.montar sobre BimInst.rede (o mesmo do cálculo). */
  var FONTE_AGUA = /caixa-dagua|reservatorio|cisterna|cavalete|hidrometro/;
  /* REVISÃO ADVERSARIAL H2 (20/10/2026): na ÁGUA QUENTE a alimentação é o AQUECEDOR (a saída "aq" dele). Sem isto a rede quente
     nunca tinha fonte e caía no sentido do desenho: ramal quente desenhado do lavatório para o aquecedor, com outro ponto do
     lado do aquecedor, virava o volante para fora (o master acertava pelo cômodo). Na água FRIA o aquecedor é consumidor. */
  var FONTE_AQ = /aquecedor|boiler|acumulador|coletor-solar/;
  var _grafoCache = { est: null, nOps: -1, aval: null, sis: null, val: null };
  function grafoAgua(estado, famAval, sis, nOps) {
    var C0 = _grafoCache;
    if (C0.est === estado && C0.nOps === nOps && C0.aval === famAval && C0.sis === sis) return C0.val;
    var I = BI(), Gr = dep("HidGrafo", "./hidgrafo.js"), val = null;
    if (I && Gr && I.rede && Gr.montar) {
      try { var R = I.rede(estado, famAval); val = { R: R, G: Gr.montar(R, estado, [sis]) }; } catch (eG) { val = null; }
    }
    _grafoCache = { est: estado, nOps: nOps, aval: famAval, sis: sis, val: val };
    return val;
  }
  function ladoJusante(estado, famAval, t, q, nOps) {
    if (!t || !q) return null;
    var w = paredeQueContem(estado, q); if (!w) return null;
    var I = BI(), RG = grafoAgua(estado, famAval, t.sistema, nOps); if (!I || !RG || !RG.G) return null;
    var G = RG.G, TOLr = I.TOL;
    /* a aresta do trecho em que o registro cai (o trecho pode estar partido por derivações) */
    var eSel = null, dSel = Infinity;
    arr(G.partes && G.partes[t.id]).forEach(function (eid) {
      var e = G.arestas[eid], ab = { x: e.pb.x - e.pa.x, y: e.pb.y - e.pa.y, z: e.pb.z - e.pa.z }, L2 = dot3(ab, ab); if (!(L2 > 0)) return;
      var s = Math.max(0, Math.min(1, dot3({ x: q.x - e.pa.x, y: q.y - e.pa.y, z: q.z - e.pa.z }, ab) / L2)), pp = add3(e.pa, ab, s);
      var d = Math.sqrt(Math.pow(pp.x - q.x, 2) + Math.pow(pp.y - q.y, 2) + Math.pow(pp.z - q.z, 2));
      if (d < dSel) { dSel = d; eSel = e; }
    });
    if (!eSel) return null;
    var famDe = {}; arr(estado.familias).forEach(function (f) { famDe[String(f.id)] = f; });
    var fonteNo = {};
    arr(RG.R && RG.R.continuacoes).forEach(function (c) {
      var tc = trechoDe(estado, c.trecho); if (!tc || tc.sistema !== t.sistema) return;
      G.ordemN.forEach(function (nid) { var n = G.nos[nid]; if (Math.sqrt(Math.pow(n.x - c.x, 2) + Math.pow(n.y - c.y, 2) + Math.pow(n.z - c.z, 2)) <= TOLr) fonteNo[nid] = 1; });
    });
    /* a busca de um lado do registro, sem atravessar a aresta onde ele está */
    function lado(no0) {
      var vis = {}, fila = [no0], out = { pontos: [], fonte: false }; vis[no0] = 1;
      while (fila.length) {
        var nid = fila.shift(), n = G.nos[nid];
        if (fonteNo[nid]) out.fonte = true;
        if (n.aparelho) {
          var f = famDe[String(n.aparelho.famInst)];
          if (f && (FONTE_AGUA.test(String(f.famId)) || (t.sistema === "agua_quente" && FONTE_AQ.test(String(f.famId))))) out.fonte = true;
          else if (f && pontoDeAgua(f, famAval)) out.pontos.push({ f: f, no: n });
        }
        arr(n.arestas).forEach(function (eid) { if (eid === eSel.id) return; var e = G.arestas[eid], o = G.outro(e, nid); if (!vis[o]) { vis[o] = 1; fila.push(o); } });
      }
      return out;
    }
    var A = lado(eSel.a), Bl = lado(eSel.b), jus = null;   /* eSel.a fica do lado de p1 do trecho, eSel.b do lado de p2 */
    if (A.fonte !== Bl.fonte) jus = A.fonte ? Bl : A;
    else jus = Bl.pontos.length || !A.pontos.length ? Bl : A;
    if (!jus.pontos.length) return null;
    /* o ponto a jusante mais perto do registro manda; o lado = a posição da família em relação ao eixo da parede (a louça e a
       torneira encostam na FACE dela); família no próprio eixo → a frente dela (Z local, convenção do js/familia.js) */
    var best = null;
    jus.pontos.forEach(function (P0) {
      var f = P0.f, v = (num(f.x, 0) - w.c.cx) * w.E.n.x + (num(f.z, 0) - w.c.cz) * w.E.n.z;
      if (Math.abs(v) < 1e-3) { var r = num(f.rotY, 0); v = Math.sin(r) * w.E.n.x + Math.cos(r) * w.E.n.z; }
      if (Math.abs(v) < 1e-6) return;
      var d = Math.sqrt(Math.pow(P0.no.x - q.x, 2) + Math.pow(P0.no.y - q.y, 2) + Math.pow(P0.no.z - q.z, 2));
      if (!best || d < best.d) best = { d: d, s: v > 0 ? 1 : -1 };
    });
    return best ? { x: w.E.n.x * best.s, y: 0, z: w.E.n.z * best.s } : null;
  }

  /* INSERIR NO TUBO: a op (ou o lote) que põe o acessório/conexão `cfg.famId` no ponto do trecho mais perto de alvo.q.
     cfg: { famId, tipoId, giro (graus, em torno do eixo), dnNovo (redução), dnRamal, ramal (m), cursor {x,y,z} (o lado do ramal) } */
  function inserir(estado, famAval, ops, alvo, cfg) {
    var I = BI(); cfg = cfg || {};
    function falha(m) { return { ok: false, motivo: m }; }
    if (!I) return falha("O motor de instalações não carregou.");
    var k = oQue(cfg.famId); if (!k) return falha("Escolha um acessório (registro, válvula) ou uma conexão (luva, redução, tê, junção).");
    var t = alvo && alvo.trecho ? (typeof alvo.trecho === "object" ? alvo.trecho : trechoDe(estado, alvo.trecho)) : null;
    if (!t) return falha("Passe o mouse EM CIMA de um tubo.");
    t = trechoDe(estado, t.id) || t;
    var M = I.MATERIAIS[t.material] || {};
    if (M.secao || M.flexivel) return falha("O trecho " + t.id + " é " + (M.secao ? "de seção retangular" : "flexível") + ": não leva acessório nem conexão no meio.");
    var u = un3({ x: t.p2.x - t.p1.x, y: t.p2.y - t.p1.y, z: t.p2.z - t.p1.z }), Lt = Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.y - t.p1.y, 2) + Math.pow(t.p2.z - t.p1.z, 2));
    var q0 = alvo.q || { x: (t.p1.x + t.p2.x) / 2, y: (t.p1.y + t.p2.y) / 2, z: (t.p1.z + t.p2.z) / 2 };
    var s = dot3({ x: q0.x - t.p1.x, y: q0.y - t.p1.y, z: q0.z - t.p1.z }, u);
    var usados = idsUsados(estado, ops), avisos = [], giro = num(cfg.giro, 0) % 360, Hp = HP();
    function ponto(sv) { return { x: r4(t.p1.x + u.x * sv), y: r4(t.p1.y + u.y * sv), z: r4(t.p1.z + u.z * sv) }; }
    if (k === "acessorio") {
      var chave = I.ACESSORIO_DA_FAM[cfg.famId], A = I.ACESSORIOS[chave];
      if (A.sistemas.indexOf(t.sistema) < 0) return falha(A.nome + " é de tubo de água (fria ou quente): o trecho " + t.id + " é de " + I.SISTEMAS[t.sistema].nome.toLowerCase() + ".");
      /* PENDÊNCIAS FINAIS (18/10/2026): sem tipo escolhido, o do LUGAR — embutido (ramal) = base de latão com acabamento;
         aparente = o bruto/PVC soldável (BimInst.varianteAuto) */
      var vars = Object.keys(A.variantes), tipo = cfg.tipoId && A.variantes[cfg.tipoId] ? cfg.tipoId : (I.varianteAuto ? I.varianteAuto(chave, t) : vars[0]);
      /* o TAMANHO pelo DN do tubo: a ficha do tipo nesse DN; sem ela, o 1º tipo da família que tem; sem nenhum, pendente */
      var fichaAc = null;
      if (Hp && Hp.acessorio) {
        try { fichaAc = Hp.acessorio(chave, tipo, t.dn); } catch (eF) { fichaAc = null; }
        if (!fichaAc) {
          var alt = vars.filter(function (v) { try { return !!Hp.acessorio(chave, v, t.dn); } catch (e2) { return false; } })[0];
          if (alt) { avisos.push(A.nome + " " + A.variantes[tipo].rot + " não tem DN " + t.dn + " no catálogo: usei " + A.variantes[alt].rot + "."); tipo = alt; fichaAc = Hp.acessorio(chave, alt, t.dn); }
          else avisos.push(A.nome + ": nenhum tipo do catálogo tem DN " + t.dn + " — a peça entra PENDENTE (sem ficha).");
        }
      }
      var Lff = comprimentoAc(famAval, cfg.famId, tipo, t.dn), folga = Lff / 2 + I.TOL + 0.005;
      if (Lt < 2 * folga) return falha("O trecho " + t.id + " (" + fmt(Lt, 3) + " m) é curto demais para o " + A.nome.toLowerCase() + " (" + fmt(Lff, 3) + " m de face a face).");
      s = Math.max(folga, Math.min(Lt - folga, s));
      /* C3 (13/11/2026): REGISTRO NA ALTURA PADRÃO — posto num tubo VERTICAL, o registro vai sozinho à altura de instalação da família
         (dados-fonte/hidro/kits/alturas-instalacao.json via HidKit.alturaInstalacao: RP/RG da tabela da Tigre p.40, com fonte), medida do piso
         do nível (cfg.piso); fora do tubo, fica onde o cursor está e avisa. Sem altura com fonte (esfera, retenção): onde o cursor está. A pessoa
         muda depois nas Propriedades. No tubo deitado, o clique manda (o registro do ramal). */
      var alturaP = null;
      if (Math.abs(u.y) > 0.9 && cfg.piso != null && isFinite(num(cfg.piso, NaN))) {   // hid:ok tubo vertical (cosseno com o eixo y)
        var famH = { registro_gaveta: "hid-registro-gaveta", registro_pressao: "hid-registro-pressao", registro_esfera: "hid-registro-esfera" }[chave];
        var HKc = global.HidKit || (typeof require === "function" ? (function () { try { return require("./hidkit.js"); } catch (eK) { return null; } })() : null);
        var hA = famH && HKc && HKc.alturaInstalacao ? HKc.alturaInstalacao(famH, "") : null;
        if (hA && hA.ok && !hA.piso) {
          var yA = num(cfg.piso, 0) + hA.valor, sA = (yA - t.p1.y) / u.y;
          if (sA >= folga - 1e-6 && sA <= Lt - folga + 1e-6) { s = sA; alturaP = { valor: hA.valor, texto: hA.texto }; }
          else avisos.push(A.nome + ": a altura padrão (" + fmt(hA.valor, 2) + " m do piso — " + hA.texto + ") fica fora deste tubo; ficou onde o cursor está.");
        }
      }
      var q = ponto(s);
      var op = { op: "acessorio", id: novoId("ac", usados), famId: cfg.famId, tipoId: tipo, trecho: t.id, novoId: novoId("t", usados), x: q.x, y: q.y, z: q.z, comprimento: Lff };
      if (cfg.tipoId && !A.variantes[cfg.tipoId]) op.produto = String(cfg.tipoId);   /* tipo do catálogo (hid-registro-*): identificação do produto */
      /* FRENTE B (19/10/2026, D-01): o REGISTRO posto à mão num tubo embutido nasce com o volante para o lado do cômodo (o giro do
         Espaço soma por cima). Pedido do Rogério: "sempre para o sentido onde está o ambiente" (critério RA, R-C9). */
      /* FRENTE H2 (20/10/2026): o lado do PONTO a jusante manda; sem tubo a jusante até um ponto, o cômodo vizinho */
      if (/registro/.test(String(chave))) { var fC = ladoJusante(estado, famAval, t, q, arr(ops).length) || ladoComodo(estado, q, famAval); if (fC) giro = ((giroPara(u, fC) + giro) % 360 + 360) % 360; }
      if (giro) op.giro = giro;
      if (alturaP) { op.alturaPiso = r4(alturaP.valor); avisos.push(A.nome + " na altura padrão: " + fmt(alturaP.valor, 2) + " m do piso (" + alturaP.texto + ")."); }
      return { ok: true, oQue: k, nome: A.nome, alturaPadrao: alturaP, op: op, trecho: t.id, dn: t.dn, tipoId: tipo, ficha: fichaAc ? fichaAc.id : null, avisos: avisos, q: q, u: u,
               previa: { centro: q, dir: u, comprimento: Lff, dn: t.dn, material: t.material, sistema: t.sistema, acessorio: chave, variante: tipo, giro: giro } };
    }
    /* CONEXÃO: divide o tubo; a rede põe a conexão do nó (luva, redução, tê, junção) */
    var C = CONEXOES[cfg.famId];
    if (C.pendente) return falha(C.nome + ": " + C.pendente + ".");
    if (C.so && C.so.indexOf(t.sistema) < 0) return falha(C.nome + " é de " + C.so.join("/") + ": o trecho " + t.id + " é de " + I.SISTEMAS[t.sistema].nome.toLowerCase() + " (use o tê).");
    var mg = GEO.margemPonta + I.TOL, dirArco = null;
    if (C.transposicao) {
      /* a curva de transposição entra no PONTO do cruzamento com o tubo `cfg.outro`, e só se a regra passa (biminsttransp: DN 20 soldável, a 90°, mesma cota, reta livre A + folga de nó) */
      var HT = dep("HidTransp", "./biminsttransp.js"), HRt = dep("HidRota", "./hidrota.js"), outro = cfg.outro ? (typeof cfg.outro === "object" ? cfg.outro : trechoDe(estado, cfg.outro)) : null;
      if (!HT) return falha("A regra da curva de transposição não carregou.");
      if (!outro) {   /* pela paleta: o cruzamento mais perto do mouse */
        var perto = null;
        arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (x) { if (x.id === t.id) return; var c3 = HT.cruzamento3(t, x); if (c3 && c3.toca && (!perto || Math.abs(c3.sa - s) < Math.abs(perto.c.sa - s))) perto = { t: x, c: c3 }; });
        if (!perto) return falha("Passe o mouse no tubo de água, perto do ponto em que ele encosta em outro tubo.");
        outro = perto.t;
      }
      /* Espaço (o giro da ferramenta): 90° = no outro tubo, 180° = no outro tubo com o arco virado, 270° = neste, virado */
      var quarto = Math.round(giro / 90) % 4, lado = num(cfg.lado, 0);   // hid:ok quartos de volta
      if (quarto) {
        var cfg2 = {}; Object.keys(cfg).forEach(function (kc) { cfg2[kc] = cfg[kc]; }); cfg2.giro = 0; cfg2.outro = quarto === 3 ? outro.id : t.id;
        var base2 = HT.par(arr(estado.instalacoes.trechos), quarto === 3 ? t : outro, quarto === 3 ? outro : t, {}); cfg2.lado = (base2.lado || 1) * (quarto === 1 ? 1 : -1);
        return inserir(estado, famAval, ops, { trecho: quarto === 3 ? t.id : outro.id }, cfg2);
      }
      var mgNo = cfg.margem != null ? num(cfg.margem, 0) : HRt && HRt.GEO && HRt.GEO.margemNo != null ? HRt.GEO.margemNo : 0.08;   // hid:ok a folga de nó do motor (HidRota.GEO.margemNo)
      var avT = HT.par(arr(estado && estado.instalacoes && estado.instalacoes.trechos), t, outro, { lado: lado, margem: mgNo, tol: I.TOL });
      if (!avT.ok) return falha("Curva de transposição não cabe aqui: " + avT.motivo);
      s = avT.sa; dirArco = avT.dir;
    }
    s = Math.max(mg, Math.min(Lt - mg, s));
    var J = ponto(s), par = I.dividirTrecho(estado, t.id, J);
    if (par.length !== 2) return falha("Não consegui dividir o trecho " + t.id + " nesse ponto.");
    var marcas = marcasDe(ops, t.id), o1 = par[0], o2 = par[1];
    Object.keys(marcas).forEach(function (kk) { if (o1[kk] === undefined) o1[kk] = marcas[kk]; if (o2[kk] === undefined) o2[kk] = JSON.parse(JSON.stringify(marcas[kk])); });
    o2.id = novoId("t", usados);
    /* a peça em linha do nó NOVO (união / tê de inspeção): na ponta de chegada do trecho de montante; as das pontas de origem ficam */
    delete o1.pecaFim; delete o2.pecaIni;
    if (C.pecaLinha) o1.pecaFim = C.pecaLinha;
    if (dirArco) { delete o1.transpLado; delete o2.transpLado; if (dirArco.y < 0.999) o1.transpLado = { x: r4(dirArco.x), y: r4(dirArco.y), z: r4(dirArco.z) }; }   /* sem a marca, o arco é para cima */   // hid:ok cosseno: para cima
    var lote = [o1, o2], tipoFicha = C.tipo, dnFicha = t.dn, dnsM = arr(M.dns).map(Number), ramalOp = null, ramalDir = null;
    if (C.tipo === "reducao") {
      var dnN = num(cfg.dnNovo, NaN);
      if (!(dnsM.indexOf(dnN) >= 0) || dnN === t.dn) dnN = dnsM.filter(function (d) { return d < t.dn; }).pop();
      if (!(dnN > 0)) return falha("Redução: o " + (M.nome || t.material) + " não tem DN menor que " + t.dn + ".");
      o2.dn = dnN;   /* a jusante (p1 → p2) sai no DN novo */
      delete o2.aplicacao;
    }
    if (C.ramal) {
      var dnR = num(cfg.dnRamal, t.dn);
      if (dnsM.indexOf(dnR) < 0 || dnR > t.dn) { if (dnR > t.dn) avisos.push("ramal maior que o tubo: ficou no DN " + t.dn + "."); dnR = t.dn; }
      var n = ladoBase(u);
      if (cfg.cursor) { var w0 = { x: cfg.cursor.x - J.x, y: 0, z: cfg.cursor.z - J.z }; if (dot3(w0, n) < 0) n = { x: -n.x, y: 0, z: -n.z }; }
      if (giro) n = girarEm(n, u, giro * Math.PI / 180);
      var w = C.ramal === 45 ? un3(add3({ x: -u.x * Math.SQRT1_2, y: -u.y * Math.SQRT1_2, z: -u.z * Math.SQRT1_2 }, n, Math.SQRT1_2)) : n;
      var Lr = num(cfg.ramal, GEO.ramal), fim = add3(J, w, Lr), grav = !!(I.SISTEMAS[t.sistema] && I.SISTEMAS[t.sistema].gravidade);
      if (grav && Math.abs(w.y) < 0.5) { var h = Math.sqrt(Math.pow(fim.x - J.x, 2) + Math.pow(fim.z - J.z, 2)); fim.y = J.y + h * I.inclinacaoMinima(t.sistema, dnR) / 100; }
      fim = { x: r4(fim.x), y: r4(fim.y), z: r4(fim.z) };
      ramalOp = { op: "trecho", id: novoId("t", usados), sistema: t.sistema, material: t.material, dn: dnR, p1: grav ? fim : J, p2: grav ? J : fim };
      lote.push(ramalOp); ramalDir = w;
      if (C.tipo === "te" && dnR < t.dn) tipoFicha = "te_reducao";
    }
    var fichaCx = null;
    if (Hp && Hp.conexao) { try { fichaCx = Hp.conexao(tipoFicha, t.material, dnFicha); } catch (eC) { fichaCx = null; } if (!fichaCx) avisos.push(C.nome + " DN " + dnFicha + " de " + (M.nome || t.material) + " não está no catálogo: entra PENDENTE (sem ficha)."); }
    /* a peça em linha que NÃO EXISTE nesse DN/material (o tê de inspeção de esgoto só vem em 75, 100 e 150; a união, em PVC/CPVC
       soldável): recusa — nada de peça que não se compra (pendências finais) */
    if (C.pecaLinha && !C.semFicha && Hp && Hp.conexao && !fichaCx) return falha(C.nome + " DN " + dnFicha + " de " + (M.nome || t.material) + " não existe no catálogo (ficha da peça): escolha outro DN ou outra peça.");
    return { ok: true, oQue: k, nome: C.nome, op: { op: "lote", id: novoId("ins", usados), ops: lote }, trecho: t.id, novoTrecho: o2.id, ramal: ramalOp ? ramalOp.id : null, dn: t.dn, avisos: avisos, q: J, u: u,
             ficha: fichaCx ? fichaCx.id : null, previa: { conexao: C.tipo, centro: J, dir: u, ramal: ramalDir, ramalL: ramalOp ? num(cfg.ramal, GEO.ramal) : 0, dn: t.dn, sistema: t.sistema, material: t.material, ops: lote } };
  }

  /* ENCAIXE NA GRADE (item 8 das pendências, 18/10/2026): com o snap de grade do BIM ligado (o estado único da barra de
     baixo, js/bimbarraopcoes.js: snap, grade, tipos.grade, passo), o ponto de inserção da peça cai no passo da grade no
     plano de trabalho — a mesma regra do js/bimprecisao.js (snap "grade": origem 0, arredonda x e z ao passo). Sem a
     grade (ou com o snap desligado), null: o ponto fica onde o cursor está. */
  function encaixeGrade(p, prec) {
    if (!p || !prec || prec.snap === false || !prec.grade || (prec.tipos && prec.tipos.grade === false)) return null;
    var g = num(prec.passo, 0); if (!(g > 0) || !isFinite(num(p.x, NaN)) || !isFinite(num(p.z, NaN))) return null;
    return { x: r4(Math.round(p.x / g) * g), z: r4(Math.round(p.z / g) * g), passo: g };
  }

  /* paredes modeladas (caixas do BimEdit) */
  function paredes(estado) { return arr(estado && estado.caixas).filter(function (c) { return c && c.tipo === "parede" && num(c.comprimento, 0) > 0; }); }
  /* LIGAR POR CLIQUE (13/11/2026): a caixa sifonada e o ralo giram em passos de 45° — o giro é o SENTIDO DA SAÍDA (js/hidligar.js tira dele o toco
     da saída); as outras peças seguem 90° */
  function passoGiroPeca(peca) { return /^(caixa_sifonada|ralo_)/.test(String(peca || "")) ? 45 : 90; }
  function eixoParede(c) { var r = num(c.rotY, 0); return { a: { x: Math.cos(r), z: -Math.sin(r) }, n: { x: Math.sin(r), z: Math.cos(r) } }; }
  /* a cota temporária: do ponto à FACE da parede mais próxima (perpendicular, dentro do comprimento dela) */
  function cotaParede(estado, p, excluir) {
    var melhor = null;
    paredes(estado).forEach(function (c) {
      if (excluir != null && String(c.id) === String(excluir)) return;
      var E = eixoParede(c), dx = p.x - c.cx, dz = p.z - c.cz, uu = dx * E.a.x + dz * E.a.z, ww = dx * E.n.x + dz * E.n.z;
      if (Math.abs(uu) > c.comprimento / 2 + 1e-6) return;
      var d = Math.abs(ww) - c.espessura / 2; if (!(d > 0.005) || d > GEO.cotaMax) return;
      var sg = ww >= 0 ? 1 : -1, b = { x: r4(c.cx + E.a.x * uu + E.n.x * sg * c.espessura / 2), z: r4(c.cz + E.a.z * uu + E.n.z * sg * c.espessura / 2) };
      if (!melhor || d < melhor.d) melhor = { a: { x: p.x, z: p.z }, b: b, d: r4(d), parede: c.id };
    });
    return melhor;
  }
  /* POSE da família sob o cursor: piso acabado (caixa/ralo), encosto na parede (louça), giro da Espaço por cima.
     cx = av.caixa (local); o: { base, rot (rad), louca, nivel, par } */
  function poseFamilia(estado, cx, p, o) {
    o = o || {};
    var pose = { x: r4(p.x), y: num(o.base, 0), z: r4(p.z), rotY: normAng(num(o.rot, 0)), encaixe: null };
    var H = HN();
    if (o.nivel && H && H.em) { try { var nv = H.em(estado, { x: p.x, z: p.z }, num(o.base, 0), o.par || H.parametros || {}); if (nv && isFinite(nv.y)) { pose.y = r4(nv.y); pose.encaixe = "piso"; pose.nivel = nv.origem || nv.fonte; } } catch (eN) {} }
    /* ALTURA PADRÃO DE INSTALAÇÃO (19/10/2026): lavatório de bancada, pia, mictório, chuveiro, registro, torneira e misturador entram
       JÁ na altura de instalação (HidKit.alturaInstalacao, dados em alturas-instalacao.json), sobre o piso acabado do ponto;
       depois a pessoa muda em Propriedades (Elevação da base). Bacia, ralo e louça de coluna ficam no piso. */
    var AL = o.altura;
    if (AL && AL.ok && !AL.piso && AL.valor > 0) {
      var piso0 = num(o.base, 0);
      if (H && H.em && o.pisoNivel) { try { var nv0 = H.em(estado, { x: p.x, z: p.z }, piso0, o.par || H.parametros || {}); if (nv0 && isFinite(nv0.y)) piso0 = nv0.y; } catch (eA) {} }
      pose.y = r4(piso0 + AL.valor); pose.alturaPadrao = { valor: AL.valor, origem: AL.origem, fonte: AL.fonte, texto: AL.texto };
    }
    if (o.louca && cx && isFinite(cx.z0)) {
      var melhor = null;
      paredes(estado).forEach(function (c) {
        var E = eixoParede(c), dx = p.x - c.cx, dz = p.z - c.cz, uu = dx * E.a.x + dz * E.a.z, ww = dx * E.n.x + dz * E.n.z;
        if (Math.abs(uu) > c.comprimento / 2 + 1e-6) return;
        var d = Math.max(0, Math.abs(ww) - c.espessura / 2); if (d > GEO.encaixeParede) return;
        if (!melhor || d < melhor.d) melhor = { c: c, E: E, uu: uu, sg: ww >= 0 ? 1 : -1, d: d };
      });
      if (melhor) {
        var c = melhor.c, E = melhor.E, nO = { x: E.n.x * melhor.sg, z: E.n.z * melhor.sg }, rot = normAng(Math.atan2(nO.x, nO.z) + num(o.rot, 0));
        var co = Math.cos(rot), si = Math.sin(rot), dmin = Infinity;
        [[cx.x0, cx.z0], [cx.x1, cx.z0], [cx.x0, cx.z1], [cx.x1, cx.z1]].forEach(function (k) { var wx = k[0] * co + k[1] * si, wz = -k[0] * si + k[1] * co, pr = wx * nO.x + wz * nO.z; if (pr < dmin) dmin = pr; });
        var off = c.espessura / 2 - dmin;
        pose.x = r4(c.cx + E.a.x * melhor.uu + nO.x * off); pose.z = r4(c.cz + E.a.z * melhor.uu + nO.z * off); pose.rotY = rot;
        pose.encaixe = pose.encaixe === "piso" ? "piso+parede" : "parede"; pose.parede = c.id;
      }
    }
    pose.cota = cotaParede(estado, pose, pose.parede);
    return pose;
  }
  /* a louça JÁ COLOCADA está de costas para a face de uma parede? */
  function paredeAtras(estado, fi, av) {
    var cx = av && (av.caixaObstaculo || av.caixa); if (!cx || !isFinite(cx.z0)) return null;   /* revisão H5: sem as peças rentes à parede */
    var r = num(fi.rotY, 0), co = Math.cos(r), si = Math.sin(r), mx = (cx.x0 + cx.x1) / 2;
    var Bk = { x: fi.x + mx * co + cx.z0 * si, z: fi.z - mx * si + cx.z0 * co }, nO = { x: si, z: co }, achou = null;
    paredes(estado).forEach(function (c) {
      var E = eixoParede(c), dx = Bk.x - c.cx, dz = Bk.z - c.cz, uu = dx * E.a.x + dz * E.a.z, ww = dx * E.n.x + dz * E.n.z;
      if (Math.abs(uu) > c.comprimento / 2 + 1e-6 || Math.abs(Math.abs(ww) - c.espessura / 2) > GEO.encostada) return;
      var sg = ww >= 0 ? 1 : -1; if (E.n.x * sg * nO.x + E.n.z * sg * nO.z < 0.9) return;
      achou = { parede: c, E: E, sg: sg };
    });
    return achou;
  }
  /* GIRAR a peça colocada (Espaço; sentido = -1 com Shift). Devolve { ok, op (op ou lote), tipo, motivo } */
  function girar(estado, famAval, uid, sentido, o) {
    o = o || {}; var I = BI(), id = String(uid || "").replace(/^edit:/, ""), sg = sentido < 0 ? -1 : 1;
    function falha(m) { return { ok: false, motivo: m }; }
    var ins = (estado && estado.instalacoes) || {}, usados = idsUsados(estado, o.ops);
    var fi = arr(estado && estado.familias).filter(function (f) { return String(f.id) === id; })[0];
    if (fi) {
      if (fi.host) return falha("Peça hospedada na parede (porta, janela): vire pelas setas.");
      var av = typeof famAval === "function" ? famAval(fi.famId, fi.tipoId, fi.inst || {}) : null;
      var louca = typeof o.categoria === "function" && o.categoria(fi.famId) === "loucas", atras = louca ? paredeAtras(estado, fi, av) : null;
      var fi2 = { id: fi.id, famId: fi.famId, tipoId: fi.tipoId, inst: fi.inst, x: fi.x, y: fi.y, z: fi.z, rotY: normAng(num(fi.rotY, 0) + sg * Math.PI / 2) }, modo = "90";
      if (atras) {   /* encostada: passa para o OUTRO LADO da parede (espelho no plano médio dela, de costas para a outra face) */
        var c = atras.parede, E = atras.E, ww = (fi.x - c.cx) * E.n.x + (fi.z - c.cz) * E.n.z;
        fi2.x = r4(fi.x - 2 * ww * E.n.x); fi2.z = r4(fi.z - 2 * ww * E.n.z); fi2.rotY = normAng(num(fi.rotY, 0) + Math.PI); modo = "lado";
      }
      var ops = [];
      if (fi2.x !== fi.x || fi2.z !== fi.z) ops.push({ op: "mover", id: fi.id, cx: fi2.x, cz: fi2.z });
      ops.push({ op: "instancia", id: fi.id, rotY: fi2.rotY });
      /* os tubos que chegavam nos pontos de ligação vão junto (a ponta segue o ponto) */
      var nTubos = 0;
      var nSoltas = 0, semTubo = [];
      if (av && arr(av.conectores).length && I) {
        var k0 = I.conectoresDe(av, fi), k1 = I.conectoresDe(av, fi2), tol = I.TOL_CONECTOR || 0.03, tolN = I.TOL || 0.01;
        var trs = arr(ins.trechos), ligado = k0.map(function () { return false; });
        var perto3 = function (P, k, t0) { return Math.abs(P.x - k.x) <= t0 && Math.abs(P.y - k.y) <= t0 && Math.abs(P.z - k.z) <= t0; };
        trs.forEach(function (t) { ["p1", "p2"].forEach(function (pp) { k0.forEach(function (k, i) { if (perto3(t[pp], k, tol)) ligado[i] = true; }); }); });
        /* ⚠ PONTA SOLTA PERTO DO PONTO (14/12/2026, print de cliente: "desconexão dos pontos" depois de ajustar a louça). A rede só liga a ponta a até
           TOL_CONECTOR (3 cm) do ponto; a ponta que ficou a 4–10 cm já aparecia desligada e, ao girar, ficava para trás. Agora ela vai junto e LIGA no ponto,
           mas só se é SOLTA (nenhum outro tubo nem peça nela: puxar uma emenda rasgaria a rede), do MESMO sistema, e o ponto ainda não tem tubo; um tubo por
           ponto, o mais perto. Fora disso: como antes (fica onde está), e o resultado diz quais pontos ficaram sem tubo. */
        /* ⚠ REVISÃO (14/12/2026): os pontos das OUTRAS louças — a ponta ligada na ducha ao lado da bacia não é solta (girar a bacia arrancava o tubo da ducha) */
        var outros = [];
        arr(estado && estado.familias).forEach(function (f2) {
          if (!f2 || String(f2.id) === String(fi.id) || typeof famAval !== "function") return;
          var av2 = null; try { av2 = famAval(f2.famId, f2.tipoId, f2.inst || {}); } catch (eF) { av2 = null; }
          if (av2 && arr(av2.conectores).length) outros = outros.concat(I.conectoresDe(av2, f2));
        });
        var solta = function (t, P) {
          if (trs.some(function (t2) { return t2 !== t && (perto3(t2.p1, P, tolN) || perto3(t2.p2, P, tolN)); })) return false;
          if (outros.some(function (k) { return perto3(P, k, tol); })) return false;
          return !arr(ins.pecas).some(function (k) { var Pk = I.PECAS && I.PECAS[k.peca]; return Math.hypot(k.x - P.x, k.z - P.z) <= Math.max(tolN, num(Pk && Pk.captura, 0)) && Math.abs(k.y - P.y) <= GEO.pontaSolta; });
        };
        var puxar = {};   /* i do conector → { t, pp, d }: a ponta solta mais perto dele */
        trs.forEach(function (t) {
          ["p1", "p2"].forEach(function (pp) {
            var P = t[pp];
            k0.forEach(function (k, i) {
              if (ligado[i] || !k1[i] || k.sistema !== t.sistema) return;
              var d = Math.sqrt(Math.pow(P.x - k.x, 2) + Math.pow(P.y - k.y, 2) + Math.pow(P.z - k.z, 2));
              if (d > GEO.pontaSolta || !solta(t, P)) return;
              if (!puxar[i] || d < puxar[i].d) puxar[i] = { t: t, pp: pp, d: d };
            });
          });
        });
        var porTrecho = {}, movidas = {};
        var mudDe = function (t) { var id = String(t.id); if (!porTrecho[id]) porTrecho[id] = I.opDoTrecho(t); return porTrecho[id]; };
        trs.forEach(function (t) {
          ["p1", "p2"].forEach(function (pp) { k0.forEach(function (k, i) { if (k1[i] && perto3(t[pp], k, tol)) { mudDe(t)[pp] = { x: r4(k1[i].x), y: r4(k1[i].y), z: r4(k1[i].z) }; movidas[String(t.id) + ":" + pp] = 1; } }); });
        });
        Object.keys(puxar).forEach(function (i) {
          var px = puxar[i], ch = String(px.t.id) + ":" + px.pp; if (movidas[ch]) return;   /* essa ponta já anda com outro ponto */
          mudDe(px.t)[px.pp] = { x: r4(k1[i].x), y: r4(k1[i].y), z: r4(k1[i].z) }; movidas[ch] = 1; ligado[i] = true; nSoltas++;
        });
        trs.forEach(function (t) {
          var mud = porTrecho[String(t.id)]; if (!mud) return;
          var mk = marcasDe(o.ops, t.id); Object.keys(mk).forEach(function (kk) { if (mud[kk] === undefined) mud[kk] = mk[kk]; }); ops.push(mud); nTubos++;
        });
        /* os pontos que seguem sem tubo — só quando é DESCONEXÃO: a louça já tem outro ponto ligado, ou há ponta do mesmo sistema a até GEO.quaseLigado
           (girar a louça recém-colocada, sem tubo nenhum por perto, não avisa a cada Espaço). O opcional não conta ("sem tubo não é desconexão", js/biminst.js) */
        var algum = ligado.some(function (v) { return v; });
        k0.forEach(function (k, i) {
          if (ligado[i] || k.opcional) return;
          var quase = trs.some(function (t) { return t.sistema === k.sistema && [t.p1, t.p2].some(function (P) { return d3(P, k) <= GEO.quaseLigado; }); });
          if (algum || quase) semTubo.push(k.nome || k.sistema);
        });
      }
      return { ok: true, tipo: "familia", modo: modo, tubos: nTubos, soltasLigadas: nSoltas, semTubo: semTubo, de: { x: fi.x, z: fi.z, rotY: num(fi.rotY, 0) }, para: { x: fi2.x, z: fi2.z, rotY: fi2.rotY },
               op: ops.length === 1 ? ops[0] : { op: "lote", id: novoId("giro", usados), ops: ops } };
    }
    var k = arr(ins.pecas).filter(function (x) { return String(x.id) === id; })[0];
    if (k) { var rN = normAng(num(k.rotY, 0) + sg * passoGiroPeca(k.peca) * Math.PI / 180); return { ok: true, tipo: "peca", de: { rotY: num(k.rotY, 0) }, para: { rotY: rN }, op: passoGiroPeca(k.peca) === 45 ? { op: "instAlterar", id: k.id, rotY: rN, saidaGirada: true } : { op: "instAlterar", id: k.id, rotY: rN } }; }   /* A6: girada de propósito (até de volta a 0°) */
    var a = arr(ins.acessorios).filter(function (x) { return String(x.id) === id; })[0];
    if (a) { var g = ((num(a.giro, 0) + sg * 90) % 360 + 360) % 360; return { ok: true, tipo: "acessorio", de: { giro: num(a.giro, 0) }, para: { giro: g }, op: { op: "instAlterar", id: a.id, giro: g } }; }
    if (trechoDe(estado, id)) return falha("Tubo não gira: arraste a ponta ou use Mover.");
    return falha("Selecione UMA peça de instalação (louça, equipamento, caixa, ralo, registro) para girar.");
  }

  /* o complemento da mensagem do giro (14/12/2026): as pontas soltas que foram ligadas e os pontos que seguem sem tubo — a pessoa vê a desconexão na hora,
     não na prancha */
  function textoGiro(r) {
    if (!r || !r.ok) return "";
    var t = r.tubos ? "; " + r.tubos + " tubo(s) acompanharam" : "";
    if (r.soltasLigadas) t += "; " + r.soltasLigadas + " ponta(s) solta(s) perto do ponto foram ligadas nele";
    if (r.semTubo && r.semTubo.length) t += ". ⚠ Sem tubo: " + r.semTubo.join(", ") + " (ligue pelo + do ponto)";
    return t;
  }

  /* ================================================================ TELA */
  var T = {
    ctx: null, grupo: null, cota: null, realce: null, hover: null, rot: 0, giro: 0, _cache: {}, _t: 0, _mat: null, _matErro: null,
    /* P8 (junção 18/10/2026): a colocação com prévia, o Espaço e a grade só com a prévia ?previa=hidro — sem ela, o
       comportamento do master (o js/bim.js e o js/biminstui.js seguem o caminho de antes) */
    ativo: function () { var U = global.BimInstUI; return !(U && U._previaHidro && !U._previaHidro()); },
    /* a precisão do BIM (snap e grade): o estado único da barra de baixo */
    precisao: function () { var b = global.BimBarraOpcoes; try { return b && typeof b.precisao === "function" ? b.precisao() : null; } catch (e) { return null; } },
    naGrade: function (p) { var g = encaixeGrade(p, T.precisao()); return g ? { x: g.x, y: p.y, z: g.z, grade: g.passo } : p; },
    /* o modo de colocação armado agora: familia | peca | tubo | no (a conexão escolhida, num nó da rede) | null */
    modo: function () {
      var c = T.ctx, ed = c && c.edit; if (!ed || !ed.on || !ed.sub || !T.ativo()) return null;
      if (ed.sub === "familia") { var fs = ed.famSel, f = fs && c.familia ? c.familia(fs.famId) : null; return f && f.hospedagem !== "parede" ? "familia" : null; }
      if (ed.sub === "inst") { var U = global.BimInstUI, cf = U && U.cfg; if (!cf) return null; if (cf.ferramenta === "peca") return "peca"; if (cf.ferramenta === "acessorio") return "tubo"; if (cf.ferramenta === "conexao-manual" && cf.tipoConexao) return "no"; }
      return null;
    },
    estado: function () { var ed = T.ctx && T.ctx.edit; return (ed && ed.estado) || { instalacoes: { trechos: [], pecas: [] }, familias: [], caixas: [] }; },
    ops: function () { var ed = T.ctx && T.ctx.edit; return (ed && ed.ops) || []; },
    base: function () { var ed = T.ctx && T.ctx.edit; return ed && isFinite(ed.base) ? ed.base : 0; },
    categoria: function (famId) { var f = T.ctx && T.ctx.familia ? T.ctx.familia(famId) : null; return f ? f.categoria : null; },
    /* a altura padrão de instalação da família na colocação (só as hid-*; sem o motor carregado, no piso como sempre) */
    alturaPadrao: function (famId, av) {
      var K = global.HidKit; if (!K || !K.alturaInstalacao || !/^hid-/.test(String(famId))) return null;
      try { return K.alturaInstalacao(famId, av && av.tipo ? av.tipo.nome : ""); } catch (e) { return null; }
    },
    ehNivel: function (famId) { var H = HN(); return !!(H && H.FAMILIAS_NIVEL && H.FAMILIAS_NIVEL[famId]); },
    /* a pose da família armada no ponto p (o mesmo cálculo para a prévia e para o clique, no 3D e na planta) */
    poseFamiliaEm: function (p, e) {
      var ed = T.ctx.edit, fs = ed.famSel; if (!fs) return null;
      var im = T.ima("familia", p, e) || T.liga("familia", p, e); if (im) return im;
      if (!p) return null;
      var av = T.ctx.famAval(fs.famId, fs.tipoId, fs.inst || {}); if (!av) return null;
      p = T.naGrade(p);   /* item 8: o ponto de inserção no passo da grade */
      return poseFamilia(T.estado(), av.caixaObstaculo || av.caixa, p, { base: T.base(), rot: num(ed.famRot, 0), louca: T.categoria(fs.famId) === "loucas", nivel: T.ehNivel(fs.famId), pisoNivel: true, altura: T.alturaPadrao(fs.famId, av) });
    },
    posePecaEm: function (p, e) {
      var U = global.BimInstUI, cf = U && U.cfg, I = BI(); if (!cf || !I) return null;
      var im = T.ima("peca", p, e) || T.liga("peca", p, e); if (im) return im;
      if (!p) return null;
      p = T.naGrade(p);   /* item 8: o ponto de inserção no passo da grade */
      var P = I.PECAS[cf.peca], H = HN(), y = T.base();
      if (P && P.sistemas[0] === "eletrica") y = cf.peca === "caixa_octogonal" ? T.base() + num(cf.cota, 2.75) : T.base() + num(cf.alturaPiso, 0.30);
      var pose = { x: r4(p.x), y: r4(y), z: r4(p.z), rotY: normAng(T.rot * Math.PI / 180), encaixe: null };
      if (H && H.PECAS_NIVEL && H.PECAS_NIVEL[cf.peca] && H.em) { try { var nv = H.em(T.estado(), p, T.base(), H.parametros || {}); if (nv && isFinite(nv.y)) { pose.y = r4(nv.y); pose.encaixe = "piso"; } } catch (e) {} }
      pose.cota = cotaParede(T.estado(), pose, null);
      return pose;
    },
    /* O ÍMÃ DA PAREDE (29/12/2026, js/elemanual.js): a caixa, a tomada, o interruptor, a arandela e o quadro entram na face, virados para o cômodo.
       ⚠ Roteiro do defeito: apontando para a parede no 3D o ponto saía do plano do PISO (a peça parava longe do cursor) e o giro ficava em 0°.
       e = o evento do 3D ({ clientX, clientY, shiftKey }) ou { toque2d } (a face vista num corte); sem e, o ponto em planta. */
    trocar: {}, trocarEm: null,
    itemArmado: function (md) {
      var c = T.ctx, ed = c && c.edit, U = global.BimInstUI, cf = U && U.cfg;
      if (md === "familia") {
        var fs = ed && ed.famSel; if (!fs) return null; var av = c.famAval(fs.famId, fs.tipoId, fs.inst || {}); if (!av) return null;
        return { item: { tipo: "familia", famId: fs.famId, tipoId: fs.tipoId, inst: fs.inst || {} }, av: av, inst: fs.inst || {}, altura: num((fs.inst || {}).Altura_montagem, num(av.valores && av.valores.Altura_montagem, 0.30)) };
      }
      if (md !== "peca" || !cf) return null;
      return { item: { tipo: "peca", peca: cf.peca }, av: null, altura: num(cf.alturaPiso, 0.30) };
    },
    ima: function (md, p, e) {
      var EM = global.EleManual; if (!EM) return null;
      var it = T.itemArmado(md); if (!it || !EM.classeDe(it.item, it.av)) return null;
      var tresD = !!(e && isFinite(e.clientX) && !e.toque2d), toque = e && e.toque2d ? e.toque2d : (tresD && T.ctx.paredeSob ? T.ctx.paredeSob(e.clientX, e.clientY) : null);
      var b = B(), q = p ? T.naGrade(p) : null;
      /* apontando para o piso perto da parede, vale o ponto do PISO que se vê: o do plano de trabalho (na altura da caixa) caía 25 cm adiante
         do cursor e o ímã soltava a peça no meio da sala (medido na e2e: 0,40 m no piso virava 0,65 m) */
      if (tresD && !(toque && toque.parede != null) && T._planoY) { var pp = T._planoY(e, T.base()); if (pp) q = T.naGrade(pp); }
      var r = EM.pose({ estado: T.estado(), avaliar: T.ctx.famAval, item: it.item, av: it.av, p: q ? { x: q.x, z: q.z } : null, toque: toque,
        camera: tresD && T.ctx.olho ? T.ctx.olho() : null, altura: it.altura, base: T.base(),
        alturaCursor: tresD && e.shiftKey && toque && toque.parede != null ? toque.y - T.base() : null,
        tela: tresD && b && b.telaDe ? function (x, y, z) { var t = b.telaDe(x, y, z); return t && !t.atras ? t : null; } : null,
        cursor: tresD ? { x: e.clientX, y: e.clientY } : null, trocar: T.trocar });
      if (!r) return null;
      if (T.trocarEm && r.parede !== T.trocarEm) { T.trocar = {}; T.trocarEm = null; }   /* a troca de face vale só enquanto o cursor está naquela parede */
      var pose = { x: r.x, y: r.y, z: r.z, rotY: r.rotY, encaixe: "parede", parede: r.parede, ima: r, cota: r.cota, yCota: r4(T.base() + r.altura) };
      if (md === "familia" && Math.abs(r.altura - it.altura) > 1e-6) { var inst = {}; Object.keys(it.inst).forEach(function (k) { inst[k] = it.inst[k]; }); inst.Altura_montagem = r.altura; pose.inst = inst; }
      return pose;
    },
    /* O ÍMÃ DA CAIXA (pedido 274, 30/12/2026; js/hidligacaixa.js): com a caixa na mão perto da ponta ou do eixo de um tubo, a boca certa gruda no eixo dele, na
       altura dele, e o outro tubo que aponta para ali vem na outra boca. A prévia já é a posição final: o clique grava o que se vê. */
    liga: function (md, p, e) {
      var LU = global.HidLigaCaixaUI; if (!LU || !LU.ativo()) return null; var it = T.itemArmado(md), item = it && LU.item(it.item, md === "peca" ? global.BimInstUI.cfg : null); if (!item) return null;
      var tresD = !!(e && isFinite(e.clientX) && !e.toque2d), q = (tresD && T._cursorNoTubo(e, item)) || p; if (!q) return null;
      var H = HN(), yP = T.base(); if (H && H.em) { try { var nv = H.em(T.estado(), q, T.base(), H.parametros || {}); if (nv && isFinite(nv.y)) yP = r4(nv.y); } catch (eN) {} }
      var r = LU.pose({ estado: T.estado(), avaliarFam: T.ctx.famAval, ops: T.ops() }, item, { x: q.x, z: q.z }, { yPiso: yP, raio: tresD || !T._esc2d ? undefined : Math.min(0.6, Math.max(0.2, 70 / T._esc2d)) });   // hid:ok o raio do ímã na tela (70 px), entre 20 e 60 cm
      if (!r) { if (LU.motivo) T._status("Aqui a caixa não liga no tubo: " + LU.motivo + ". Clique para deixá-la solta, ou mude o lugar."); return null; }
      return { x: r.pose.x, y: r.pose.y, z: r.pose.z, rotY: r.pose.rotY, inst: r.pose.inst, encaixe: "tubo", liga: r, item: item, yPiso: yP, cur: { x: q.x, z: q.z }, n: T.ops().length, ev: tresD ? { x: e.clientX, y: e.clientY } : null, cota: null };
    },
    /* no 3D o tubo está enterrado: o ponto do cursor no plano do piso cai longe dele. Vale o ponto na altura do tubo que se vê sob o mouse */
    _cursorNoTubo: function (e, item) {
      var b = B(), H = global.HidCaixa90, F = global.HidLigaCaixa; if (!b || !b.telaDe || !H || !F) return null; var S = item.sistema ? [item.sistema] : ["esgoto", "pluvial"];
      var al = tuboSob(T.estado(), { x: e.clientX, y: e.clientY }, { proj: function (q) { var s = b.telaDe(q.x, q.y, q.z); return s && !s.atras ? s : null; }, tol: 48, filtro: function (t) { return S.indexOf(t.sistema) >= 0 && H._int.deitado(t); } });   // hid:ok px: o alcance do ímã na tela
      return al ? T._planoY(e, al.q.y) : null;
    },
    /* o ponto do modelo na tela, numa planta ou corte aberto (a barra curta da caixa fica ao lado dela) */
    naTela2d: function (id, p) {
      var D = global.Bim2D, K = global.BimInstCon, c = D && D._cache ? D._cache[id] : null, def = D && D.def ? D.def(id) : null; if (!c || !c.svg || !def || !K) return null;
      var s = K.noDesenho(def, p), m = c.svg.getScreenCTM(); if (!s || !m) return null; return { x: m.a * s.x + m.c * s.y + m.e, y: m.b * s.x + m.d * s.y + m.f };
    },
    /* a prévia está pregada na parede agora? (o editor de precisão sai da frente: js/bimprecisaoui.js) */
    engatado: function () { if (T.ctx && T.hoverNo && T.modo() === "no") return true; return !!(T.ctx && T._pose && (T._pose.ima || T._pose.liga) && T.modo() && (T._vista === "2d" || (T.grupo && T.grupo.visible))); },
    /* NUM CORTE OU ELEVAÇÃO: a primeira face de parede atrás do ponto do desenho (a que se vê) → o "toque" do ímã */
    faceNoCorte: function (def, w) {
      var K = global.BimInstCon, EM = global.EleManual; if (!K || !K.profundidade || !EM || !w) return null;
      var d0 = K.profundidade(def, w), d1 = K.profundidade(def, K.noPlano(def, K.noDesenho(def, w), 1)); if (d0 == null || d1 == null) return null;
      var um = K.noPlano(def, K.noDesenho(def, w), 1), nx = um.x - w.x, nz = um.z - w.z, fundo = num((def.corte || def).prof, 0) || 1e9, best = null;
      EM.paredes(T.estado()).forEach(function (W) {
        var vn = nx * W.n[0] + nz * W.n[1]; if (Math.abs(vn) < 0.5 || w.y < W.y0 || w.y > W.y1) return;
        var lado = vn > 0 ? -1 : 1, t0 = (w.x - W.c[0]) * W.n[0] + (w.z - W.c[1]) * W.n[1], k = (lado * W.e - t0) / vn; if (k < -W.e * 2 || k > fundo) return;
        var x = w.x + nx * k, z = w.z + nz * k; if (Math.abs((x - W.c[0]) * W.u[0] + (z - W.c[1]) * W.u[1]) > W.h) return;
        if (!best || k < best.k) best = { k: k, parede: W.id, x: x, y: w.y, z: z };
      });
      return best;
    },
    cfgTubo: function (cursor) { var U = global.BimInstUI, cf = (U && U.cfg) || {}, ed = T.ctx && T.ctx.edit; return { famId: cf.famId, tipoId: cf.tipoId, giro: T.giro, dnNovo: cf.dnNovo, dnRamal: cf.dnRamal, cursor: cursor || null, piso: ed && isFinite(num(ed.base, NaN)) ? num(ed.base, 0) : null }; },
    filtroTubo: function (famId) { var I = BI(), k = oQue(famId); return function (t) { var S = I.SISTEMAS[t.sistema]; if (!S) return false; return k === "acessorio" ? S.grupo === "agua" : (S.grupo !== "eletrica" && S.grupo !== "bandeja" && S.grupo !== "ar"); }; },

    /* ------------------------------------------------ 3D */
    matFantasma: function (erro) {
      var THREE = T.ctx.THREE;
      if (!T._mat) T._mat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0b5d80, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide });
      if (!T._matErro) T._matErro = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x7f1d1d, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide });
      return erro ? T._matErro : T._mat;
    },
    /* A PEÇA DE VERDADE, MEIO TRANSPARENTE (pedido 274): a cor, a textura e as quinas são as dela. Tudo no mesmo azul, a caixa de inspeção no 3D era uma mancha,
       sem tampa, sem boca e sem fundo */
    _matPeca: function (m0) {
      var THREE = T.ctx.THREE, k; if (Array.isArray(m0)) return m0.map(T._matPeca); if (!m0 || !m0.color || m0 === T._mat) return T.matFantasma(false);
      k = m0.uuid || String(m0.color.getHex()); T._matsP = T._matsP || {}; if (T._matsP[k]) return T._matsP[k];
      var n = new THREE.MeshStandardMaterial({ color: m0.color.getHex(), map: m0.map || null, transparent: true, opacity: 0.72 * (m0.opacity != null ? Math.max(0.5, m0.opacity) : 1), roughness: 0.7, metalness: 0.05, side: THREE.DoubleSide, depthWrite: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });   // hid:ok aparência da prévia
      T._matsP[k] = n; return n;
    },
    _quinas: function (m) {
      var THREE = T.ctx.THREE, S = T.ctx.S, a = S && S._arestasDe && THREE.LineSegments && m.geometry ? S._arestasDe(m.geometry) : null; if (!a || !a.length) return;
      if (!T._matQ) T._matQ = new THREE.LineBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.9 });   // hid:ok aparência da prévia
      var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(a, 3)); var l = new THREE.LineSegments(g, T._matQ); l.renderOrder = 998; l.userData.colocarQuinas = true; l.raycast = function () {}; m.add(l);
    },
    _limparGrupo: function () { if (T.grupo) { T.ctx.scene.remove(T.grupo); T.grupo = null; } T._chave = null; },
    limpar: function () {
      if (!T.ctx) return;
      T._limparGrupo();
      if (T.cota) { T.ctx.scene.remove(T.cota); T.cota = null; }
      if (T.marcas) { T.ctx.scene.remove(T.marcas); T.marcas = null; }
      if (global.HidLigaCaixaUI) global.HidLigaCaixaUI.trocar = false;
      if (T.realce) T.realce.visible = false;
      T.hover = null; T.hoverNo = null; T._fam = null; T._pose = null; T._u2d = null;
      T._limpar2d();
    },
    /* as malhas da peça na pose ZERO (cache por chave); o grupo leva a pose */
    _malhasFamilia: function (fs) {
      var av = T.ctx.famAval(fs.famId, fs.tipoId, fs.inst || {}); if (!av || !av.solidos || !av.solidos.length || !T.ctx.famMalhas) return [];
      return T.ctx.famMalhas(av, { x: 0, y: 0, z: 0, rotY: 0 }, null);
    },
    /* as malhas que o biminstui faria para estas ops (estado mínimo, fora do replay: sem kit, sem tocar a rede da cena) */
    _malhasInst: function (ops, so) {
      var U = global.BimInstUI, BE = global.BimEdit, THREE = T.ctx.THREE; if (!U || !BE || !U.malhas) return [];
      var K = global.HidKitUI, fK = K ? K.aoReconstruir : null, sv = { r: U._ultimaRede, c: U._corVerif, n: U._nivelFeito, s: U._segsDe }, out = [];
      try {
        if (K) K.aoReconstruir = function () {};
        U._corVerif = null;
        var st = BE.aplicar(ops);
        U.malhas(st, T.ctx.famAval, THREE).forEach(function (el) { if (el.marcador || (so && !so[el.id] && !/^c/.test(String(el.id)))) return; el.malhas.forEach(function (m) { out.push(m); }); });
      } catch (e) { out = []; }
      finally { if (K) K.aoReconstruir = fK; U._ultimaRede = sv.r; U._corVerif = sv.c; U._nivelFeito = sv.n; U._segsDe = sv.s; }
      return out;
    },
    _grupoCom: function (chave, fazer) {
      if (T.grupo && T._chave === chave) return T.grupo;
      T._limparGrupo();
      var THREE = T.ctx.THREE, g = new THREE.Group();
      fazer().forEach(function (m) { m.material = T._matPeca(m.material); m.userData = m.userData || {}; m.userData.colocarMat = m.material; m.renderOrder = 997; g.add(m); try { T._quinas(m); } catch (e) {} });
      g.userData.colocarFantasma = true; g.name = "inst-colocar-fantasma";
      T.ctx.scene.add(g); T.grupo = g; T._chave = chave;
      return g;
    },
    /* a peça do ímã é EMBUTIDA (a frente rente à face): a prévia sai 6 mm para o cômodo, com teste de profundidade. Sem o teste ela aparecia através
       das paredes (na face de trás também); com ele e sem a folga, a caixa sumia dentro da parede. Com a câmera atrás da face, a cota também sai. */
    _naFace: function (pose) {
      if (!T.grupo || !pose.ima) return;
      var nx = Math.sin(pose.rotY), nz = Math.cos(pose.rotY), o = T.ctx.olho ? T.ctx.olho() : null;
      T.grupo.position.set(pose.x + nx * 0.006, pose.y, pose.z + nz * 0.006);
      if (T.cota && o) T.cota.visible = (o.x - pose.x) * nx + (o.z - pose.z) * nz > 0;
    },
    _pintarErro: function (erro) { if (!T.grupo) return; T.grupo.traverse(function (o) { if (o.isMesh) o.material = erro ? T.matFantasma(true) : (o.userData && o.userData.colocarMat) || T.matFantasma(false); }); },
    _cota3d: function (cota, y) {
      var THREE = T.ctx.THREE;
      if (T.cota) { T.ctx.scene.remove(T.cota); T.cota = null; }
      if (!cota) return;
      var g = new THREE.Group(), yy = y + 0.02;
      var geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(cota.a.x, yy, cota.a.z), new THREE.Vector3(cota.b.x, yy, cota.b.z)]);
      var ln = new THREE.Line(geo, new THREE.LineDashedMaterial({ color: 0xf59e0b, dashSize: 0.05, gapSize: 0.03, depthTest: false })); ln.computeLineDistances(); ln.renderOrder = 999; g.add(ln);
      if (typeof document !== "undefined") {
        var cv = document.createElement("canvas"); cv.width = 160; cv.height = 48; var c2 = cv.getContext("2d");
        c2.fillStyle = "rgba(255,255,255,.92)"; c2.fillRect(0, 0, 160, 48); c2.strokeStyle = "#f59e0b"; c2.lineWidth = 3; c2.strokeRect(1.5, 1.5, 157, 45);
        c2.fillStyle = "#92400e"; c2.font = "bold 28px sans-serif"; c2.textAlign = "center"; c2.textBaseline = "middle"; c2.fillText(fmt(cota.d, 2) + " m", 80, 25);
        var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(cv), depthTest: false, transparent: true }));
        sp.position.set((cota.a.x + cota.b.x) / 2, yy + 0.08, (cota.a.z + cota.b.z) / 2); sp.scale.set(0.32, 0.096, 1); sp.renderOrder = 1000; g.add(sp);
      }
      g.userData.colocarCota = true; T.ctx.scene.add(g); T.cota = g;
    },
    _realce3d: function (t) {
      var THREE = T.ctx.THREE;
      if (!t) { if (T.realce) T.realce.visible = false; return; }
      if (!T.realce) {
        T.realce = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.45, depthTest: false, depthWrite: false, side: THREE.DoubleSide }));
        T.realce.renderOrder = 996; T.realce.userData.colocarRealce = true; T.ctx.scene.add(T.realce);
      }
      var a = new THREE.Vector3(t.p1.x, t.p1.y, t.p1.z), b = new THREE.Vector3(t.p2.x, t.p2.y, t.p2.z), L = a.distanceTo(b), r = Math.max(0.012, (num(t.dn, 25) / 1000) * 0.75);
      T.realce.scale.set(r, L, r); T.realce.position.copy(a).add(b).multiplyScalar(0.5);
      T.realce.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
      T.realce.visible = true; T.realce.userData.trecho = t.id;
    },
    /* o ponto do cursor no plano horizontal da cota y (o lado do ramal) */
    _planoY: function (e, y) {
      var THREE = T.ctx.THREE, cam = T.ctx.camera ? T.ctx.camera() : null, cv = T.ctx.canvas; if (!cam || !cv) return null;
      var r = cv.getBoundingClientRect(), v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), rc = new THREE.Raycaster();
      rc.setFromCamera(v, cam); var P = new THREE.Vector3(); return rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -y), P) ? { x: P.x, y: y, z: P.z } : null;
    },
    /* o pointermove do 3D (gancho no js/bim.js, antes de todos) */
    mover: function (e) {
      var md = T.modo();
      if (!md) {
        var fsH = T.ctx && T.ctx.edit && T.ctx.edit.on && T.ctx.edit.sub === "familia" ? T.ctx.edit.famSel : null;
        if (fsH && T._chave && T._chave.indexOf("h|" + fsH.famId + "|") === 0) return false;   /* a prévia da peça de parede sem vão (T.hospedada) é do js/bim.js: não se desfaz a cada movimento */
        if (T.grupo || T.cota || (T.realce && T.realce.visible)) T.limpar(); return false;
      }
      /* JUNÇÃO 18/10/2026: o ÚLTIMO movimento antes de parar caía no limitador de 30 ms e a prévia ficava onde o mouse
         passou antes — o clique rápido punha o registro LONGE do cursor (e2e-bim-p12: 2,22 m em vez de 2,50 m). A posição
         é guardada sempre e o movimento descartado é refeito no fim do intervalo. */
      T._ev = { x: e.clientX, y: e.clientY, shift: !!e.shiftKey }; T._vista = "3d";
      var agora = Date.now();
      if (agora - T._t < 30) { if (!T._rastro) T._rastro = setTimeout(function () { T._rastro = null; var u = T._ev; if (u && T.modo()) T.mover({ clientX: u.x, clientY: u.y, shiftKey: u.shift }); }, 32); return false; }   // hid:ok intervalo do limitador (ms)
      T._t = agora;
      if (md === "tubo") return T._moverTubo3d(e);
      if (md === "no") { var bN = B(), prN = bN && bN.telaDe ? function (q) { var s = bN.telaDe(q.x, q.y, q.z); return s && !s.atras ? s : null; } : null; T._mostrarNo(prN ? T._noSob({ x: e.clientX, y: e.clientY }, prN, 26) : null, "3d"); return false; }   // hid:ok px: o alcance do nó na tela
      var p = T.ctx.planoPonto ? T.ctx.planoPonto(e.clientX, e.clientY) : null;
      /* (o ímã não depende do plano do piso: numa vista deitada o raio nem toca o chão, mas bate na parede) */
      if (!T._mostrarPose(md, p, { clientX: e.clientX, clientY: e.clientY, shiftKey: !!e.shiftKey })) { if (T.grupo) T.grupo.visible = false; T._marcas3d(null); }
      return false;
    },
    _mostrarPose: function (md, p, e) {
      var pose, g;
      if (md === "familia") {
        var fs = T.ctx.edit.famSel; pose = T.poseFamiliaEm(p, e); if (!pose) return null;
        var fsv = pose.inst ? { famId: fs.famId, tipoId: fs.tipoId, inst: pose.inst } : fs;
        g = T._grupoCom("f|" + fsv.famId + "|" + fsv.tipoId + "|" + JSON.stringify(fsv.inst || {}), function () { return T._malhasFamilia(fsv); });
      } else {
        var cf = global.BimInstUI.cfg; pose = T.posePecaEm(p, e); if (!pose) return null;
        var op0 = { op: "peca", id: "__colocar", peca: cf.peca, sistema: (BI().PECAS[cf.peca].sistemas.indexOf(cf.sistema) >= 0 ? cf.sistema : BI().PECAS[cf.peca].sistemas[0]), x: 0, y: 0, z: 0, rotY: 0 };
        if (cf.pecaDn) op0.dn = cf.pecaDn; if (BI().PECAS[cf.peca].materiais) op0.material = cf.pecaMat;
        g = T._grupoCom("k|" + JSON.stringify(op0), function () { return T._malhasInst([op0], { __colocar: 1 }); });
      }
      g.position.set(pose.x, pose.y, pose.z); g.rotation.set(0, pose.rotY, 0); g.visible = true;
      T._pose = pose; T._cota3d(pose.cota, pose.yCota != null ? pose.yCota : pose.y); T._naFace(pose); T._marcas3d(T._bocasDe(md, pose));
      if (pose.liga) { T._status(global.HidLigaCaixaUI.dica(pose.liga)); if (global.HidSelecaoUI && global.HidSelecaoUI.esconder) global.HidSelecaoUI.esconder(); }
      if (pose.ima) T._status(pose.ima.texto + ". Clique para colocar; Espaço troca a face; Shift + mouse muda a altura; Esc encerra.");
      if (pose.alturaPadrao) T._status("Entra a " + String(Math.round(pose.alturaPadrao.valor * 100) / 100).replace(".", ",") + " m do piso (altura padrão de instalação: " + pose.alturaPadrao.texto + "). Mude em Propriedades › Elevação.");
      return pose;
    },
    /* ENTRADA E SAÍDA (pedido 274): as bocas que a prévia marca. Da caixa no ímã, as da proposta; de qualquer família com os dois papéis, as do desenho dela */
    _bocasDe: function (md, pose) {
      if (pose.liga) return pose.liga.bocas; var PV = global.BimInstPrevia; if (!PV || md !== "familia") return null;
      var fs = T.ctx.edit.famSel, av = fs && T.ctx.famAval(fs.famId, fs.tipoId, pose.inst || fs.inst || {}); return av ? PV.bocasDaFamilia(av.conectores, pose) : null;
    },
    _marcas3d: function (bocas) {
      var PV = global.BimInstPrevia, THREE = T.ctx.THREE; if (!PV || !bocas || !bocas.length || typeof document === "undefined") { if (T.marcas) T.marcas.visible = false; return; }
      var o = bocas[0], ch = JSON.stringify(bocas.map(function (b) { return [b.papel, r4(b.x - o.x), r4(b.y - o.y), r4(b.z - o.z), r4(b.d.x), r4(b.d.y || 0), r4(b.d.z), b.ligado ? 1 : 0]; }));
      if (!T.marcas || T.marcas.userData.ch !== ch) {
        if (T.marcas) T.ctx.scene.remove(T.marcas); var g = new THREE.Group(); g.userData.ch = ch; g.userData.colocarMarcas = true; T.marcas = g; T.ctx.scene.add(g);
        bocas.forEach(function (b) {
          var cor = PV.PAPEL[b.papel].cor, mt = new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: b.ligado ? 0.95 : 0.6, depthTest: false, toneMapped: false }), ent = b.papel === "entrada", d = new THREE.Vector3(b.d.x, b.d.y || 0, b.d.z), P0 = new THREE.Vector3(b.x - o.x, b.y - o.y, b.z - o.z), up = new THREE.Vector3(0, 1, 0);
          var gb = new THREE.Group(), O = new THREE.Vector3(); gb.position.copy(P0); gb.userData.seta = true; g.add(gb);
          var hs = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 10), mt), pt = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.08, 14), mt);   // hid:ok a seta na escala da peça (m)
          hs.position.copy(O).addScaledVector(d, ent ? 0.21 : 0.12); pt.position.copy(O).addScaledVector(d, ent ? 0.09 : 0.24); hs.quaternion.setFromUnitVectors(up, d); pt.quaternion.setFromUnitVectors(up, ent ? d.clone().negate() : d);   // hid:ok idem
          [hs, pt].forEach(function (m) { m.renderOrder = 1001; gb.add(m); });
          var cv = document.createElement("canvas"); cv.width = 176; cv.height = 52; var c2 = cv.getContext("2d"); c2.fillStyle = "rgba(255,255,255,.94)"; c2.fillRect(0, 0, 176, 52); c2.strokeStyle = cor; c2.lineWidth = 4; c2.strokeRect(2, 2, 172, 48); c2.fillStyle = cor; c2.font = "bold 32px sans-serif"; c2.textAlign = "center"; c2.textBaseline = "middle"; c2.fillText(PV.PAPEL[b.papel].rotulo, 88, 28);
          var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: T._texRotulo(cv), depthTest: false, transparent: true, toneMapped: false })); sp.position.copy(O).addScaledVector(d, 0.38); sp.position.y += 0.03; sp.userData.rotulo = true; sp.scale.set(0.2, 0.059, 1); sp.renderOrder = 1002; gb.add(sp);   // hid:ok idem
        });
      }
      T.marcas.position.set(o.x, o.y, o.z); T.marcas.visible = true; T._tamanhoMarcas(o);
    },
    _texRotulo: function (cv) { var THREE = T.ctx.THREE, t = new THREE.CanvasTexture(cv); if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; return t; },
    /* de longe a seta e a palavra crescem no modelo para seguir legíveis na tela (18 px de altura na palavra) */
    _tamanhoMarcas: function (o) {
      var cam = T.ctx.camera ? T.ctx.camera() : null, cv = T.ctx.canvas, h = cv && cv.clientHeight ? cv.clientHeight : 600; if (!cam) return;   // hid:ok px
      var m = cam.isOrthographicCamera ? (cam.top - cam.bottom) / (cam.zoom || 1) : 2 * Math.tan((cam.fov || 50) * Math.PI / 360) * Math.sqrt(Math.pow(cam.position.x - o.x, 2) + Math.pow(cam.position.y - o.y, 2) + Math.pow(cam.position.z - o.z, 2));   // hid:ok altura da tela em metros, na distância da peça
      var alt = m / h * 18, k = Math.max(1, Math.min(4, alt / 0.059));   // hid:ok 18 px; 5,9 cm = a palavra no tamanho da peça; até 4 vezes
      T.marcas.children.forEach(function (gb) { if (gb.userData && gb.userData.seta) gb.scale.setScalar(k); });
    },
    /* a cor de cada parte do registro: a do material que o desenho usa; sem ela, o azul da prévia */
    _corParte: function (pt, P) {
      var U = global.BimInstUI, m = null; try { m = U && U._matRegistro ? U._matRegistro(T.ctx.THREE, P.material, P.sistema, pt.acab || pt.papel) : null; } catch (e) { m = null; } return m || T.matFantasma(false);
    },
    /* logo depois do clique a prévia sai de cima da peça que entrou; volta no movimento seguinte do mouse */
    aposClique: function () { if (T.grupo) T.grupo.visible = false; if (T.marcas) T.marcas.visible = false; if (T.cota) { T.ctx.scene.remove(T.cota); T.cota = null; } T._pose = null; T._limpar2d(); },
    /* a família de parede que não abre vão (o js/bim.js calcula o lugar): a mesma malha translúcida. → true se desenhou */
    hospedada: function (fs, pos, rotY) {
      if (!T.ctx || !T.ativo()) return false; if (!pos) { if (T.grupo) T.grupo.visible = false; return true; }
      var g = T._grupoCom("h|" + fs.famId + "|" + fs.tipoId + "|" + JSON.stringify(fs.inst || {}), function () { return T._malhasFamilia(fs); }); if (!g.children.length) { T._limparGrupo(); return false; }
      g.position.set(pos.x, pos.y, pos.z); g.rotation.set(0, rotY, 0); g.visible = true; return true;
    },
    _moverTubo3d: function (e) {
      var b = B(), U = global.BimInstUI, cf = U && U.cfg; if (!b || !b.telaDe || !cf) return false;
      var est = T.estado(), al = tuboSob(est, { x: e.clientX, y: e.clientY }, { proj: function (q) { var s = b.telaDe(q.x, q.y, q.z); return s && !s.atras ? s : null; }, tol: GEO.pxTubo, filtro: T.filtroTubo(cf.famId) });
      return T._mostrarTubo(al, function (q) { return T._planoY(e, q.y); }, "3d");
    },
    /* A CONEXÃO ESCOLHIDA, NO NÓ (pedido 274): o joelho, o tê e a junção que a pessoa pega no catálogo aparecem no nó sob o mouse, com as bocas nos tubos dele,
       antes do clique. É a peça que a rede vai pôr: a conta roda só com os tubos do nó. Se ela não serve ali, fica vermelha e a barra diz por quê. */
    _noSob: function (cur, proj, tol) {
      var U = global.BimInstUI, R = U && U._ultimaRede, best = null; if (!R) { try { R = BI().rede(T.estado(), T.ctx.famAval); } catch (e) { R = null; } }
      arr(R && R.conexoes).forEach(function (c) { var s = proj(c); if (!s) return; var d = Math.hypot(s.x - cur.x, s.y - cur.y); if (d <= tol && (!best || d < best.d - 1e-9 || (d < best.d + 1e-9 && c.y > best.c.y))) best = { d: d, c: c }; });
      return best && best.c;
    },
    _mostrarNo: function (no, vista) {
      var U = global.BimInstUI, H = global.HidComponentes, I = BI(), cf = U.cfg, est = T.estado(); T.hoverNo = null;
      if (!no || !H) { if (T.grupo) T.grupo.visible = false; T._status(U.dicaConexaoManual()); return null; }
      var r = H.opsForcar(est, no, cf.tipoConexao), nome = I.nomeConexao(cf.tipoConexao, no.material); if (!r.ok) { if (T.grupo) T.grupo.visible = false; T._status(r.motivo); return { no: no, erro: r.motivo }; }
      var ids = arr(no.ramos).map(String), trs = arr(est.instalacoes && est.instalacoes.trechos).filter(function (t) { return ids.indexOf(String(t.id)) >= 0; }), ops = trs.map(function (t) { return I.opDoTrecho(t); }).concat(r.op.op === "lote" ? r.op.ops : [r.op]);
      function rel(p) { return [r4(p.x - no.x), r4(p.y - no.y), r4(p.z - no.z)]; }
      var forma = "n|" + cf.tipoConexao + "|" + JSON.stringify(trs.map(function (t) { var a = rel(t.p1), b = rel(t.p2), L = Math.max(0.3, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])); return [t.sistema, t.material, t.dn, a.map(function (v) { return Math.abs(v) < 0.03 ? 0 : r4(v / L); }), b.map(function (v) { return Math.abs(v) < 0.03 ? 0 : r4(v / L); })]; })), chave = forma + "|" + [r4(no.x), r4(no.y), r4(no.z)].join(",");   // hid:ok 3 cm: a ponta do nó; 30 cm: tubo curto
      T._grupoCom(chave, function () { return T._malhasInst(ops, {}); });
      if (!T._noRes || T._noRes.chave !== chave) {
        var av = null; try { var R2 = I.rede(global.BimEdit.aplicar(ops), T.ctx.famAval), n2 = H.noEm(R2, no, 0.05), a2 = arr(R2.avisos).filter(function (a) { return a.x != null && d3(a, no) < 0.05; }); if (!n2 || n2.tipo !== cf.tipoConexao) av = a2.length ? a2[a2.length - 1].texto : nome + " não serve neste nó: fica a conexão automática."; } catch (e) { av = null; }   // hid:ok 5 cm: o mesmo nó
        T._noRes = { chave: chave, erro: av };
      }
      T.grupo.position.set(0, 0, 0); T.grupo.rotation.set(0, 0, 0); T.grupo.visible = true; T._pintarErro(!!T._noRes.erro);
      T.hoverNo = { t: Date.now(), no: no, vista: vista };
      T._status(T._noRes.erro || nome + " no nó dos tubos " + ids.join(", ") + " · DN " + no.dn + ". Clique para colocar; Esc encerra."); return { no: no, erro: T._noRes.erro, forma: forma, trs: trs };
    },
    /* realce + prévia do acessório/conexão no tubo (3D); guarda o alvo para o clique (3D, planta ou corte) */
    _mostrarTubo: function (al, cursorDe, vista) {
      var U = global.BimInstUI, cf = U && U.cfg;
      if (!al) { T.hover = null; if (T.grupo) T.grupo.visible = false; T._realce3d(null); if (T.cota) { T.ctx.scene.remove(T.cota); T.cota = null; } T._status("Passe o mouse EM CIMA de um tubo: ele realça e a peça aparece no eixo, no DN dele. Espaço gira em torno do tubo; Esc encerra."); return false; }
      var cur = cursorDe ? cursorDe(al.q) : null, r = inserir(T.estado(), T.ctx.famAval, T.ops(), { trecho: al.trecho.id, q: al.q }, T.cfgTubo(cur));
      T.hover = { t: Date.now(), trecho: al.trecho.id, q: al.q, res: r, vista: vista, cursor: cur };
      T._realce3d(al.trecho);
      if (!r.ok) { if (T.grupo) T.grupo.visible = false; T._status(r.motivo); return false; }
      var P = r.previa, chave = "t|" + cf.famId + "|" + JSON.stringify(P);
      if (r.oQue === "acessorio") {
        T._grupoCom(chave, function () {
          var G = global.HidGeo, I = BI(), THREE = T.ctx.THREE; if (!G || !U._malhaG) return [];
          var V0 = I.ACESSORIOS[P.acessorio].variantes[P.variante] || {}, rg = G.registro({ centro: P.centro, dir: P.dir, comprimento: P.comprimento, dn: P.dn, material: P.material, variante: P.variante, acessorio: P.acessorio, varMaterial: V0.material }, { lod: "perto", frente: frenteAcessorio(P) });
          return rg.partes.filter(function (pt) { return pt.papel !== "marca"; }).map(function (pt) { return U._malhaG(THREE, pt.malha, T._corParte(pt, P)); });
        });
      } else T._grupoCom(chave, function () { return T._malhasInst(P.ops, null); });
      T.grupo.position.set(0, 0, 0); T.grupo.rotation.set(0, 0, 0); T.grupo.visible = true; T._pintarErro(false);
      T._status(r.nome + " no trecho " + r.trecho + " · DN " + r.dn + (r.avisos.length ? " — " + r.avisos.join(" ") : "") + ". Clique para colocar (o tubo é dividido); Espaço gira em torno do tubo; Esc encerra.");
      return true;
    },
    /* (o mesmo texto volta a ser escrito depois de meio segundo: a dica geral da ferramenta entrava por cima e a do ímã não aparecia mais) */
    _status: function (t) { var ag = Date.now(); if (t === T._ultStatus && ag - (T._ultStT || 0) < 500) return; T._ultStatus = t; T._ultStT = ag;   // hid:ok ms
      try { if (global.BimShell && BimShell.status) BimShell.status(t); } catch (e) {} },

    /* ------------------------------------------------ PLANTA e CORTE (SVG) */
    _limpar2d: function () { if (typeof document === "undefined" || !T._tem2d) return; T._tem2d = false; Array.prototype.forEach.call(document.querySelectorAll("g.ic-cam"), function (g) { g.parentNode.removeChild(g); }); },
    mover2d: function (id, ev, p) {
      var md = T.ctx ? T.modo() : null, D = global.Bim2D, K = global.BimInstCon, c = D && D._cache ? D._cache[id] : null;
      if (!md || !c || !c.svg || !p || !K) { if (!md) T._limpar2d(); return; }
      var def = D.def ? D.def(id) : null; if (!def) return;
      var planta = def.tipo === "planta", w = planta ? { x: p[0], y: T.base(), z: p[1] } : K.doDesenho(def, { x: p[0], y: p[1] });
      if (!w) return;
      var ctm = c.svg.getScreenCTM(), esc = ctm ? Math.abs(ctm.a) || 1 : 1;
      var proj = function (q) { return K.noDesenho(def, q); }, NS = "http://www.w3.org/2000/svg";
      var g = c.svg.querySelector("g.ic-cam");
      if (!g) { g = document.createElementNS(NS, "g"); g.setAttribute("class", "ic-cam"); g.setAttribute("pointer-events", "none"); g.setAttribute("data-colocar", "1"); }
      if (g.parentNode !== c.svg || c.svg.lastChild !== g) c.svg.appendChild(g);
      while (g.firstChild) g.removeChild(g.firstChild);
      T._tem2d = true; T._vista = "2d"; T._u2d = { id: id, p: [p[0], p[1]] }; T._esc2d = planta ? esc : null; var t0 = global.performance ? global.performance.now() : 0;
      function fimMs() { if (global.performance) { T._ms2d = global.performance.now() - t0; } }
      function el(tag, at) { var e = document.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { e.setAttribute(k, at[k]); }); if (tag !== "text") e.setAttribute("vector-effect", "non-scaling-stroke"); g.appendChild(e); return e; }
      function poli(pts, at) { var d = ""; pts.forEach(function (q, i) { var s = proj(q); if (s) d += (i ? "L" : "M") + r4(s.x) + " " + r4(s.y); }); return d ? el("path", Object.assign({ d: d }, at)) : null; }
      var ESTILO = { fill: "rgba(56,189,248,.28)", stroke: "#0284c7", "stroke-width": "1.6" }, EIXO = { stroke: "#d97706", "stroke-width": "1", "stroke-dasharray": "10 3 2 3", fill: "none", "data-previa-eixo": "1" };
      if (md === "tubo") {
        var cf = global.BimInstUI.cfg, wP = planta ? null : w;
        var al = tuboSob(T.estado(), { x: p[0], y: p[1] }, { proj: proj, tol: GEO.pxTubo / esc, filtro: T.filtroTubo(cf.famId), yTrab: wP ? wP.y : null });
        T._mostrarTubo(al, function () { return planta ? { x: p[0], y: 0, z: p[1] } : w; }, id);
        if (!al) return;
        poli([al.trecho.p1, al.trecho.p2], { stroke: "#facc15", "stroke-width": "9", "stroke-opacity": ".55", fill: "none", "stroke-linecap": "round", "data-colocar-realce": al.trecho.id });
        var r = T.hover && T.hover.res;
        if (r && r.ok) {
          var P = r.previa, de = Math.max(0.02, P.dn / 1000);
          if (r.oQue === "acessorio") {
            var h = P.comprimento / 2, n = ladoBase(P.dir), f = frenteAcessorio(P), fr = f ? { x: f[0], y: f[1], z: f[2] } : n;
            var c0 = P.centro, a1 = add3(c0, P.dir, -h), a2 = add3(c0, P.dir, h), lw = de * 0.9;
            if (!T._real2d(g, def, planta, proj, c0, 0, T._chaveTubo(P, cf), c0)) poli([add3(a1, n, lw), add3(a2, n, lw), add3(a2, n, -lw), add3(a1, n, -lw), add3(a1, n, lw)], ESTILO);
            poli([c0, add3(c0, fr, de * 2.4)], { stroke: "#0284c7", "stroke-width": "2", fill: "none" });
            poli([add3(c0, P.dir, -h - 0.12), add3(c0, P.dir, h + 0.12)], EIXO);
          } else {
            var real = T._real2d(g, def, planta, proj, P.centro, 0, T._chaveTubo(P, cf), P.centro), s0 = real ? null : proj(P.centro); if (s0) el("circle", { cx: r4(s0.x), cy: r4(s0.y), r: r4(6 / esc), fill: "rgba(56,189,248,.5)", stroke: "#0284c7", "stroke-width": "1.6" });
            if (P.ramal && !real) poli([P.centro, add3(P.centro, P.ramal, P.ramalL)], { stroke: "#0284c7", "stroke-width": "4", "stroke-opacity": ".7", fill: "none" });
            if (P.ramal && real) poli([P.centro, add3(P.centro, P.ramal, P.ramalL)], EIXO);
          }
        } else if (r && !r.ok) { var sx = proj(al.q); if (sx) el("circle", { cx: r4(sx.x), cy: r4(sx.y), r: r4(7 / esc), fill: "rgba(239,68,68,.4)", stroke: "#dc2626" }); }
        fimMs(); return;
      }
      if (md === "no") {
        var rn = T._mostrarNo(T._noSob({ x: p[0], y: p[1] }, proj, 26 / esc), id); if (!rn) { fimMs(); return; }   // hid:ok px: o alcance do nó na tela
        var sn = proj(rn.no), okN = rn.forma && T._real2d(g, def, planta, proj, rn.no, 0, rn.forma + (rn.erro ? "|x" : ""), rn.no, !!rn.erro);
        if (rn.trs) rn.trs.forEach(function (t) { var a = d3(t.p1, rn.no) < d3(t.p2, rn.no) ? t.p1 : t.p2, b = a === t.p1 ? t.p2 : t.p1, L = d3(a, b) || 1, q = Math.min(1, 0.25 / L); poli([rn.no, add3(rn.no, { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, q)], EIXO); });   // hid:ok 25 cm de eixo em cada boca
        if (!okN && sn) el("circle", { cx: r4(sn.x), cy: r4(sn.y), r: r4(7 / esc), fill: rn.erro ? "rgba(239,68,68,.4)" : "rgba(56,189,248,.5)", stroke: rn.erro ? "#dc2626" : "#0284c7", "stroke-width": "1.6" });   // hid:ok px
        fimMs(); return;
      }
      var face = planta ? null : T.faceNoCorte(def, w), e2 = face ? { toque2d: face } : null;
      T._vista = "2d"; T._corte = face ? { x: w.x, z: w.z, e: e2 } : null;
      var pose = md === "familia" ? T.poseFamiliaEm({ x: w.x, z: w.z }, e2) : T.posePecaEm({ x: w.x, z: w.z }, e2);
      if (!pose) return;
      T._pose = pose;
      if (T.ctx.scene && md) T._mostrarPose(md, { x: w.x, z: w.z }, e2);   /* o 3D lado a lado acompanha */
      var co = Math.cos(pose.rotY), si = Math.sin(pose.rotY);
      function W(lx, ly, lz) { return { x: pose.x + lx * co + lz * si, y: pose.y + ly, z: pose.z - lx * si + lz * co }; }
      /* A PRÓPRIA PEÇA (pedido 274, js/biminstprevia.js): a malha da prévia projetada nesta vista; o retângulo de antes fica para quando ela não pode ser desenhada */
      var real2 = T._real2d(g, def, planta, proj, pose, pose.rotY, T._chave || "", null), E9 = 0.08;   // hid:ok quanto o eixo passa da peça (m)
      if (md === "familia") {
        var fs = T.ctx.edit.famSel, av = T.ctx.famAval(fs.famId, fs.tipoId, pose.inst || fs.inst || {}), b = av && (av.caixaObstaculo || av.caixa);
        if (b && real2) { if (!pose.liga) { if (planta) poli([W(b.x0 - E9, 0, 0), W(b.x1 + E9, 0, 0)], EIXO); else poli([W(0, b.y0 - E9, 0), W(0, b.y1 + E9, 0)], EIXO); poli([W(0, 0, b.z0 - E9), W(0, 0, b.z1 + E9 * 2)], EIXO); } }
        else if (b) {
          if (planta) poli([W(b.x0, 0, b.z0), W(b.x1, 0, b.z0), W(b.x1, 0, b.z1), W(b.x0, 0, b.z1), W(b.x0, 0, b.z0)], ESTILO);
          else { var cs = [], xs = [], ys = []; [b.x0, b.x1].forEach(function (x) { [b.y0, b.y1].forEach(function (yv) { [b.z0, b.z1].forEach(function (z) { var s = proj(W(x, yv, z)); if (s) { xs.push(s.x); ys.push(s.y); } }); }); }); if (xs.length) el("rect", Object.assign({ x: r4(Math.min.apply(null, xs)), y: r4(Math.min.apply(null, ys)), width: r4(Math.max.apply(null, xs) - Math.min.apply(null, xs)), height: r4(Math.max.apply(null, ys) - Math.min.apply(null, ys)) }, ESTILO)); }
          if (planta && T.categoria(fs.famId) === "loucas") { var pts = []; for (var i = 0; i <= 24; i++) { var tt = TAU * i / 24; pts.push(W((b.x0 + b.x1) / 2 + (b.x1 - b.x0) * 0.36 * Math.cos(tt), b.y1, (b.z0 + b.z1) / 2 + (b.z1 - b.z0) * 0.36 * Math.sin(tt))); } poli(pts, { fill: "none", stroke: "#0284c7", "stroke-width": "1.2" }); }
          poli([W(0, 0, 0), W(0, 0, Math.max(b.z1, 0.15))], { stroke: "#0284c7", "stroke-width": "1.2", "stroke-dasharray": "4 3", fill: "none" });   /* a frente */
        }
      } else {
        var Pk = BI().PECAS[global.BimInstUI.cfg.peca] || {};
        if (real2) { if (!pose.liga) { var rx = Pk.forma === "cil" ? Pk.r : num(Pk.w, 0.15) / 2, rz = Pk.forma === "cil" ? Pk.r : num(Pk.d, Pk.w || 0.15) / 2; poli([W(-rx - E9, 0, 0), W(rx + E9, 0, 0)], EIXO); poli([W(0, 0, -rz - E9), W(0, 0, rz + E9 * 2)], EIXO); } }
        else if (Pk.forma === "cil") { var cpt = []; for (var j = 0; j <= 24; j++) { var t2 = TAU * j / 24; cpt.push(W(Pk.r * Math.cos(t2), 0, Pk.r * Math.sin(t2))); } poli(cpt, ESTILO); }
        else { var hw = num(Pk.w, 0.15) / 2, hd = num(Pk.d, Pk.w || 0.15) / 2; poli([W(-hw, 0, -hd), W(hw, 0, -hd), W(hw, 0, hd), W(-hw, 0, hd), W(-hw, 0, -hd)], ESTILO); poli([W(0, 0, 0), W(0, 0, hd * 1.6)], { stroke: "#0284c7", "stroke-width": "1.2", "stroke-dasharray": "4 3", fill: "none" }); }
      }
      if (pose.liga) pose.liga.bocas.forEach(function (bq) { var P9 = { x: bq.x, y: bq.y, z: bq.z }; poli([{ x: pose.x, y: bq.y, z: pose.z }, add3(P9, { x: bq.d.x, y: 0, z: bq.d.z }, 0.25)], EIXO); });   // hid:ok o eixo da boca passa 25 cm dela
      T._setas2d(T._bocasDe(md, pose), pose, proj, esc, el);
      fimMs();
      if (planta && pose.cota) {
        var A = proj({ x: pose.cota.a.x, y: pose.y, z: pose.cota.a.z }), Bq = proj({ x: pose.cota.b.x, y: pose.y, z: pose.cota.b.z });
        if (A && Bq) { el("line", { x1: r4(A.x), y1: r4(A.y), x2: r4(Bq.x), y2: r4(Bq.y), stroke: "#d97706", "stroke-width": "1.2", "stroke-dasharray": "5 3", "data-colocar-cota": "1" });
          var tx = el("text", { x: r4((A.x + Bq.x) / 2), y: r4((A.y + Bq.y) / 2 - 4 / esc), "font-size": r4(12 / esc), fill: "#92400e", "text-anchor": "middle", "paint-order": "stroke", stroke: "#fff", "stroke-width": r4(3 / esc), "letter-spacing": "0", style: "letter-spacing:0;word-spacing:0" }); tx.textContent = fmt(pose.cota.d, 2) + " m"; }
      }
    },

    /* o desenho da peça na vista: da memória (tipo + giro + vista), só com o lugar novo. → true se desenhou */
    _real2d: function (g, def, planta, proj, pos, rotY, chave, origem, erro) {
      var PV = global.BimInstPrevia, K = global.BimInstCon, S = T.ctx && T.ctx.S; if (!PV || !K || !T.grupo || !chave) return false;
      var cd = def.corte || def, co = Math.cos(rotY), si = Math.sin(rotY), vk = planta ? "pl" + (def.p6 === "forro" || def.p6base === "forro" ? "f" : "") : [cd.ax, cd.az, cd.bx, cd.bz, cd.inv ? 1 : 0].join(","), ch = chave + "|" + vk + "|" + r4(rotY);
      function W(v) { return { x: v.x * co + v.z * si, y: v.y, z: -v.x * si + v.z * co }; }
      var r = PV.guardado(ch, function () {
        var m = PV.doGrupo(T.grupo, S && S._arestasDe ? S._arestasDe : null, planta); if (!m) return null;
        if (origem) [m.tri, m.seg].forEach(function (L) { for (var i = 0; i < L.length; i += 3) { L[i] -= origem.x; L[i + 1] -= origem.y; L[i + 2] -= origem.z; } });
        return PV.desenho({ tri: m.tri, seg: m.seg, fixas: m.fixas, proj: function (v) { return K.noDesenho(def, W(v)); }, fundo: function (v) { var w = W(v); return planta ? -w.y : (K.profundidade(def, w) || 0); } });
      });
      var s = r && proj(pos); if (!s) return false;
      if (!T._no2d || T._no2d.ch !== ch) {
        var NS = "http://www.w3.org/2000/svg", n = document.createElementNS(NS, "g"), a = document.createElementNS(NS, "path"), b = document.createElementNS(NS, "path"); n.setAttribute("data-previa-real", chave.slice(0, 80));   // hid:ok texto curto no atributo
        a.setAttribute("d", r.mancha || "M0 0"); a.setAttribute("fill", erro ? "rgba(239,68,68,.30)" : "rgba(56,189,248,.30)"); a.setAttribute("stroke", "none");
        b.setAttribute("d", r.linhas || "M0 0"); b.setAttribute("fill", "none"); b.setAttribute("stroke", erro ? "#dc2626" : "#0284c7"); b.setAttribute("stroke-width", "1.2"); b.setAttribute("stroke-linecap", "round"); b.setAttribute("vector-effect", "non-scaling-stroke");
        n.appendChild(a); n.appendChild(b); T._no2d = { ch: ch, no: n };
      }
      T._no2d.no.setAttribute("transform", "translate(" + r4(s.x) + " " + r4(s.y) + ")"); g.appendChild(T._no2d.no); return true;
    },
    /* a peça no tubo é desenhada no lugar dela: a chave da memória é a mesma peça no mesmo giro, em qualquer ponto do tubo */
    _chaveTubo: function (P, cf) {
      var q = JSON.parse(JSON.stringify(P)), c = P.centro || { x: 0, y: 0, z: 0 }; delete q.centro; delete q.trecho;
      function rel(o) { if (o && isFinite(o.x) && isFinite(o.y) && isFinite(o.z)) { o.x = r4(o.x - c.x); o.y = r4(o.y - c.y); o.z = r4(o.z - c.z); } }
      arr(q.ops).forEach(function (o) { delete o.id; rel(o); rel(o.p1); rel(o.p2); rel(o.centro); rel(o.a); rel(o.b); }); return "t|" + cf.famId + "|" + JSON.stringify(q);
    },
    /* as setas de ENTRADA e SAÍDA na planta e no corte: tamanho fixo na tela */
    _setas2d: function (bocas, pose, proj, esc, el) {
      var PV = global.BimInstPrevia; if (!PV || !bocas || !bocas.length) return; var c0 = proj(pose);
      bocas.forEach(function (b) {
        var P = proj(b), Q = proj({ x: b.x + b.d.x, y: b.y + (b.d.y || 0), z: b.z + b.d.z }), d = P && Q ? { x: Q.x - P.x, y: Q.y - P.y } : null; if (!d) return; var n = Math.hypot(d.x, d.y);
        if (n < 0.3) { d = { x: P.x - c0.x, y: P.y - c0.y }; n = Math.hypot(d.x, d.y); }   // hid:ok a boca que aponta para quem olha: a seta sai do meio da peça para ela
        if (n < 1e-3) return; d.x /= n; d.y /= n; var s = PV.seta(b.papel, P, d, 1 / esc), cor = PV.PAPEL[b.papel].cor, op = b.ligado ? "1" : ".6";   // hid:ok 1 mm
        el("path", { d: s.corpo, stroke: cor, "stroke-width": "2.4", "stroke-opacity": op, fill: "none", "data-previa-boca": b.papel, "data-ligado": b.ligado || "" }); el("path", { d: s.ponta, fill: cor, "fill-opacity": op, stroke: "none" });
        var t = el("text", { x: s.texto.x, y: s.texto.y, "text-anchor": s.texto.ancora, "font-size": r4(12 / esc), "font-weight": "700", fill: cor, "paint-order": "stroke", stroke: "#fff", "stroke-width": r4(3 / esc), style: "letter-spacing:0;word-spacing:0" }); t.textContent = PV.PAPEL[b.papel].rotulo;
      });
    },

    /* ------------------------------------------------ CLIQUES */
    /* o clique da família (gancho no editColocarFamilia do js/bim.js): a mesma pose da prévia */
    pose: function (p, e) { if (!T.ctx || T.modo() !== "familia") return null; return T.poseNoClique("familia", p, e); },
    /* o clique refaz a conta com a MESMA entrada da prévia: no 3D o cursor (o ponto com snap do editor pode ser outro), no corte a face vista */
    poseNoClique: function (md, p, e) {
      var f = md === "familia" ? T.poseFamiliaEm : T.posePecaEm, q = p ? { x: p.x, z: p.z } : null, u = T._pose, e3 = !!(e && !e._planta && isFinite(e.clientX));
      /* a caixa no ímã do tubo: vale a pose que a pessoa estava vendo, se o mouse não saiu do lugar */
      if (u && u.liga && u.n === T.ops().length && (e3 ? u.ev && Math.abs(u.ev.x - e.clientX) < 4 && Math.abs(u.ev.y - e.clientY) < 4 : !u.ev && q && Math.sqrt((u.cur.x - q.x) * (u.cur.x - q.x) + (u.cur.z - q.z) * (u.cur.z - q.z)) < 0.15)) return u;   // hid:ok 4 px e 15 cm: o snap do clique
      if (e3 && global.HidLigaCaixaUI) { var p3 = T.ctx.planoPonto ? T.ctx.planoPonto(e.clientX, e.clientY) : null, l3 = T.liga(md, p3 ? { x: p3.x, z: p3.z } : q, { clientX: e.clientX, clientY: e.clientY, shiftKey: !!e.shiftKey }); if (l3) return l3; }
      if (e && !e._planta && isFinite(e.clientX)) { var it = T.itemArmado(md); if (it && global.EleManual && global.EleManual.classeDe(it.item, it.av)) { var pl = T.ctx.planoPonto ? T.ctx.planoPonto(e.clientX, e.clientY) : null; var r = f(pl ? { x: pl.x, z: pl.z } : null, { clientX: e.clientX, clientY: e.clientY, shiftKey: !!e.shiftKey }); if (r) return r; } }
      if (!q) return null;
      var k = T._corte; return f(q, k && e && e._planta && Math.abs(k.x - q.x) < 0.05 && Math.abs(k.z - q.z) < 0.05 ? k.e : null);
    },
    /* acessório/conexão: o alvo é o da PRÉVIA (o que a pessoa via); sem prévia recente, o tubo mais perto do clique em planta */
    _noDesenho: function (vid, p) {
      var D = global.Bim2D, K = global.BimInstCon, def = D && D.def ? D.def(vid) : null; if (!p || !def) return null;
      if (def.tipo === "planta") return [p.x, p.z];
      var q = K && K.noDesenho && isFinite(p.y) ? K.noDesenho(def, p) : null; return q ? [q.x, q.y] : null;
    },
    cliqueTubo: function (ctx, p) {
      var U = global.BimInstUI, cf = U && U.cfg, ed = ctx.edit, est = ed.estado, ops = ed.ops || [];
      /* JUNÇÃO 18/10/2026: no 3D a prévia é refeita na posição ATUAL do cursor antes de valer (o clique nunca usa uma
         prévia atrasada do limitador de movimento) */
      if (T.hover && T.hover.vista === "3d" && T._ev && T.modo() === "tubo") { try { T._moverTubo3d({ clientX: T._ev.x, clientY: T._ev.y }); } catch (eR) {} }
      /* CORTE/ELEVAÇÃO (30/12/2026): o alvo do mouse vence em 4 s e o ponto do clique fica no plano do corte, longe do tubo que está atrás — quem
         parava o mouse e clicava ouvia "passe o mouse em cima" com o tubo realçado. A busca é refeita na vista, no ponto do clique. */
      if (T._vista === "2d" && T._u2d && !(T.hover && Date.now() - T.hover.t < 4000)) { try { T.mover2d(T._u2d.id, null, T._noDesenho(T._u2d.id, p) || T._u2d.p); } catch (e2) {} }
      var h = T.hover && Date.now() - T.hover.t < 4000 ? T.hover : null, al = null;
      if (h) { var t0 = trechoDe(est, h.trecho); if (t0) al = { trecho: t0, q: h.q }; }
      if (!al && p) al = tuboSob(est, p, { tol: 0.25, filtro: T.filtroTubo(cf.famId) });
      if (!al) { ctx.hint("Passe o mouse EM CIMA de um tubo (ele fica realçado) e clique."); return true; }
      var r = inserir(est, ctx.famAval, ops, { trecho: al.trecho.id, q: al.q }, T.cfgTubo(h ? h.cursor : (p ? { x: p.x, y: p.y, z: p.z } : null)));
      if (!r.ok) { ctx.hint(r.motivo); return true; }
      if (r.op.op === "lote") { var b = B(); if (!b || !b.editarLote || !b.editarLote(r.op)) { ctx.hint("Não consegui gravar a " + r.nome.toLowerCase() + "."); return true; } }
      else ctx.op(r.op);
      T.hover = null;
      ctx.hint(r.nome + " no trecho " + r.trecho + " (DN " + r.dn + "): o tubo foi dividido" + (r.oQue === "acessorio" ? " e o acessório entrou ligado nos dois lados" : (r.ramal ? ", com o ramal " + r.ramal : "")) + (r.avisos.length ? " — " + r.avisos.join(" ") : "") + ". Clique em outro tubo, ou Esc.");
      ctx.marcar();
      return true;
    },

    /* ------------------------------------------------ ESPAÇO */
    tecla: function (ev) {
      if (!ev || (ev.key !== " " && ev.code !== "Space") || ev.ctrlKey || ev.metaKey || ev.altKey || !T.ativo()) return;
      var t = ev.target || {}; if (/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(t.tagName || "") || t.isContentEditable) return;
      if (!T.ctx || !T.ctx.S || !T.ctx.S.alive) return;
      var sg = ev.shiftKey ? -1 : 1, md = T.modo();
      if ((md === "familia" || md === "peca") && T._pose && T._pose.ima) {   /* na parede não há o que girar: Espaço troca de face */
        var par = T._pose.parede; if (T.trocar[par]) { T.trocar = {}; T.trocarEm = null; } else { T.trocar = {}; T.trocar[par] = true; T.trocarEm = par; }
        T._status("Outra face da parede — Espaço volta.");
      } else if ((md === "familia" || md === "peca") && T._pose && T._pose.liga && global.HidLigaCaixaUI) {   /* no tubo quem manda no giro é a boca: Espaço põe a saída no lugar da entrada, e volta */
        global.HidLigaCaixaUI.trocar = !global.HidLigaCaixaUI.trocar;
      } else if (md === "familia") {
        var ed = T.ctx.edit; ed.famRot = normAng(num(ed.famRot, 0) + sg * Math.PI / 2);
        T._status("Giro " + Math.round(ed.famRot * 180 / Math.PI) + "° — Espaço gira 90°, Shift+Espaço volta.");
      } else if (md === "peca") { var Uc = global.BimInstUI, pz = Uc && Uc.cfg ? String(Uc.cfg.peca || "") : "", pa = passoGiroPeca(pz); T.rot = ((T.rot + sg * pa) % 360 + 360) % 360; T.girouPeca = true; T._status("Giro " + T.rot + "°" + (pa === 45 ? " (sentido da saída)" : "") + " — Espaço gira " + pa + "°, Shift+Espaço volta."); }
      else if (md === "tubo") { T.giro = ((T.giro + sg * 90) % 360 + 360) % 360; T._status("Giro em torno do tubo: " + T.giro + "°."); }
      else if (!md && !(T.ctx.edit && T.ctx.edit.on && T.ctx.edit.sub)) { if (!T.girarSelecionada(sg)) return; }
      else return;
      ev.preventDefault(); ev.stopImmediatePropagation();
      T._repintar();
    },
    _repintar: function () {
      var md = T.modo(), e = T._ev; T._t = 0;
      if (md === "tubo" && T.hover && T.hover.vista === "3d" && e) T._moverTubo3d({ clientX: e.x, clientY: e.y });
      else if ((md === "familia" || md === "peca") && T._vista === "3d" && e) T._mostrarPose(md, T.ctx.planoPonto ? T.ctx.planoPonto(e.x, e.y) : null, { clientX: e.x, clientY: e.y, shiftKey: e.shift });
      else if ((md === "familia" || md === "peca") && T._pose) { var c9 = T._pose.cur || T._pose; T._mostrarPose(md, { x: c9.x, z: c9.z }); }
      var D = global.Bim2D, PM = global.BimPlantaModelar; if (T._ult2d && D && PM) T.mover2d(T._ult2d.id, null, T._ult2d.p);
    },
    girarSelecionada: function (sg) {
      var b = B(); if (!b || !b.selecao || !b.editarEstado) return false;
      var u = (b.selecao().uids || []).filter(function (x) { return /^edit:/.test(x); }); if (u.length !== 1) return false;
      var est = b.editarEstado(); if (!est || !est.estado) return false;
      var r = girar(est.estado, function (f, t, i) { return b.familiaAvaliar(f, t, i); }, u[0], sg, { ops: b.editarOps ? b.editarOps() : [], categoria: T.categoria });
      if (!r.ok) { if (/^Tubo/.test(r.motivo)) { T._status(r.motivo); return true; } return false; }
      if (r.op.op === "lote") b.editarLote(r.op); else b.instOp(r.op);
      try { b.selecionar([u[0]], "trocar"); } catch (e) {}
      T._status(r.tipo === "familia" ? (r.modo === "lado" ? "Passou para o outro lado da parede" : "Girada " + (sg > 0 ? "90°" : "−90°")) + textoGiro(r) + ". Ctrl+Z desfaz." :
        (r.tipo === "peca" ? "Girada para " + Math.round(r.para.rotY * 180 / Math.PI) + "°. Ctrl+Z desfaz." : "Girado em torno do tubo: " + r.para.giro + "°. Ctrl+Z desfaz."));
      T._ultimoGiro = r;
      return true;
    },

    /* ------------------------------------------------ montagem */
    montar3d: function (ctx) {
      T.ctx = ctx; T.instalar();
      return { mover: T.mover, pose: T.pose, familia: function () { return !!T.modo(); }, limpar: T.limpar, tela: T, hospedada: T.hospedada };
    },
    instalar: function () {
      if (T._instalado || typeof document === "undefined") return;
      var U = global.BimInstUI, PM = global.BimPlantaModelar; if (!U) return;
      T._instalado = true;
      document.addEventListener("keydown", T.tecla, true);
      document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") setTimeout(function () { if (!T.modo()) T.limpar(); }, 0); }, true);   /* na CAPTURA: quem trata o Esc pode parar a propagação, e a prévia (e a cota) ficavam na tela depois de encerrar */
      /* o clique do acessório (3D, planta, corte) passa pela prévia */
      var cAc = U.cliqueAcessorio;
      U.cliqueAcessorio = function (ctx, p) { if (T.ctx && T.ativo() && T.cliqueTubo(ctx, p)) return; return cAc.apply(this, arguments); };
      /* a peça (caixa, ralo): a pose da prévia (giro, piso acabado) vai no clique */
      var cq = U.clique;
      U.clique = function (ctx, p, ev) {
        /* a conexão no nó: vale o nó da prévia (no 3D o ponto do clique sai no plano do piso, longe do tubo enterrado) */
        if (T.ctx && T.ativo() && this.cfg && this.cfg.ferramenta === "conexao-manual" && T.hoverNo && Date.now() - T.hoverNo.t < 4000) { var nH = T.hoverNo.no; T.aposClique(); T.hoverNo = null; return cq.call(this, ctx, { x: nH.x, y: nH.y, z: nH.z }, ev); }   // hid:ok ms
        if (T.ctx && T.ativo() && this.cfg && this.cfg.ferramenta === "peca" && ctx) {
          var pose = T.poseNoClique("peca", p, ev), op0 = ctx.op;
          if (!p && pose && pose.ima) p = { x: pose.x, y: pose.y, z: pose.z };
          /* item 8: o x/z da pose (no passo da grade, se ligada) — o mesmo lugar da prévia */
          var LU = global.HidLigaCaixaUI;
          if (pose && pose.liga && LU) {   /* a caixa e os tubos num lote só (pedido 274) */
            var ligou = false; ctx = Object.assign({}, ctx, { op: function (o) { if (!o || o.op !== "peca") return op0(o); var b = B(), lt = LU.aoColocar(o, pose.liga, { estado: T.estado(), avaliarFam: T.ctx.famAval, ops: T.ops() }, pose.item, pose.cur, { yPiso: pose.yPiso }); ligou = !!(b && b.editarLote && b.editarLote(lt)); if (!ligou) return op0(o); } });
            var rL = cq.call(this, ctx, p || { x: pose.x, y: pose.y, z: pose.z }, ev); if (ligou) { T.aposClique(); LU.depois(); } return rL;
          }
          if (pose) ctx = Object.assign({}, ctx, { op: function (o) { if (o && o.op === "peca") { o.rotY = pose.rotY; if (!pose.ima && T.girouPeca && passoGiroPeca(o.peca) === 45) o.saidaGirada = true; o.x = pose.x; o.z = pose.z; if (pose.encaixe === "piso") o.y = pose.y; if (pose.ima) { o.y = pose.y; o.alturaPiso = pose.ima.altura; } } return op0(o); } });
        }
        return cq.call(this, ctx, p, ev);
      };
      /* Propriedades do acessório: as conexões que entram no tubo também */
      var esq = U.esquemaAcessorio;
      U.esquemaAcessorio = function () {
        var e = esq.apply(this, arguments), I = BI(), c = U.cfg || {};
        if (!T.ativo()) return e;   /* P8: sem a prévia hidro, as Propriedades do acessório do master */
        try {
          var sec = e.secoes[0], pf = sec.params.filter(function (x) { return x.id === "i:famId"; })[0];
          if (pf) pf.opcoes = ORDEM_INLINE.map(function (id) { return { id: id, rotulo: nomeInline(id) + (CONEXOES[id] && CONEXOES[id].pendente ? " (pendente)" : "") }; });
          if (oQue(c.famId) === "conexao") {
            sec.params = sec.params.filter(function (x) { return x.id !== "i:tipoId"; });
            var dns = (I.MATERIAIS.pvc_soldavel.dns || []).concat(I.MATERIAIS.pvc_esgoto.dns || []).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return a - b; });
            if (c.famId === "cx:reducao") sec.params.push({ id: "i:dnNovo", rotulo: "DN de saída (jusante)", tipo: "lista", valor: String(c.dnNovo || ""), opcoes: [{ id: "", rotulo: "o DN abaixo do tubo" }].concat(dns.map(function (d) { return { id: String(d), rotulo: "DN " + d }; })) });
            if (CONEXOES[c.famId] && CONEXOES[c.famId].ramal) sec.params.push({ id: "i:dnRamal", rotulo: "DN do ramal", tipo: "lista", valor: String(c.dnRamal || ""), opcoes: [{ id: "", rotulo: "o DN do tubo" }].concat(dns.map(function (d) { return { id: String(d), rotulo: "DN " + d }; })) });
            e.titulo = "Conexão no tubo";
          }
        } catch (eE) {}
        var on = e.onMudar;
        e.onMudar = function (id, valor) { if (id === "i:dnNovo" || id === "i:dnRamal") { U.cfg[id.slice(2)] = valor === "" ? null : +valor; return U.esquemaFerramenta(); } return on.apply(this, arguments); };
        return e;
      };
      var dc = U.dicaAcessorio;
      U.dicaAcessorio = function () { var c = U.cfg || {}; if (!T.ativo()) return dc.apply(this, arguments); if (oQue(c.famId) === "conexao") return nomeInline(c.famId) + ": passe o mouse EM CIMA do tubo e clique — ele é dividido e a conexão sai da rede no DN dele" + (CONEXOES[c.famId].ramal ? " (o ramal vai para o lado do cursor)" : "") + ". Espaço gira; Esc encerra."; return dc.apply(this, arguments).replace("clique EM CIMA de um tubo de água", "passe o mouse EM CIMA de um tubo de água (ele realça e o registro aparece no eixo) e clique") + " Espaço gira o volante em torno do tubo."; };
      /* a planta e o corte: a prévia por cima do desenho */
      if (PM && PM.mover2d && !PM._colocarEmb) {
        var m2 = PM.mover2d; PM._colocarEmb = true;
        PM.mover2d = function (id, ev, p) { var r = m2.apply(this, arguments); try { if (T.ctx && T.modo()) { T._ult2d = { id: id, p: p }; T.mover2d(id, ev, p); } else T._limpar2d(); } catch (e2) {} return r; };
      }
    }
  };

  var BimInstColocar = {
    VERSAO: 1, GEO: GEO, CONEXOES: CONEXOES, ORDEM_INLINE: ORDEM_INLINE,
    passoGiroPeca: passoGiroPeca, oQue: oQue, nomeInline: nomeInline, tuboSob: tuboSob, marcasDe: marcasDe, encaixeGrade: encaixeGrade, inserir: inserir, girar: girar, textoGiro: textoGiro, poseFamilia: poseFamilia, cotaParede: cotaParede,
    paredeAtras: paredeAtras, frenteAcessorio: frenteAcessorio, giroPara: giroPara, ladoComodo: ladoComodo, ladoJusante: ladoJusante, idsUsados: idsUsados, novoId: novoId,
    montar3d: T.montar3d, tela: T
  };
  global.BimInstColocar = BimInstColocar;
  if (typeof module !== "undefined" && module.exports) module.exports = BimInstColocar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
