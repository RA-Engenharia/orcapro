/* =====================================================================
 * arqmodelo.js — O MODELO BIM LIDO PARA AS PRANCHAS DE ARQUITETURA
 * (motor PURO, ES5, Node-testável). Nada é desenhado aqui: só se lê o estado do
 * BimEdit.aplicar e se devolve DADOS planos (polígonos em [x, z], metros).
 *
 *   ArqModelo.extrair({ estado, avaliarFam, categoriaFam?, codigosEsq? }, opcoes) → {
 *     lista, fase, faseado,                       as fases do projeto e a fase de "agora"
 *     paredes[], lajes[], pilares[], ambientes[], vaos[], moveis[], luminarias[],
 *     telhados[], forros[], terreno{ divisa, subregioes[], componentes[], norte },
 *     pavimentos[{ nome, cota }], caixa [x0, z0, x1, z1], esquadrias[], avisos[] }
 *
 *   Todo item leva `status`: "novo" (a CONSTRUIR), "existente" (a MANTER), "demolido" (a DEMOLIR);
 *   "temporario", "futuro" e "passado" ficam fora das pranchas. A regra de fase é a do js/bimfases.js
 *   (criada/demolida); o que não tem marca é da fase nova — um modelo sem fases é todo "a construir".
 *
 *   opcoes = { fase, pavimentos: [{ nome, cota }], dimensoesPadrao: { porta, janela } }
 *
 * REGRAS DE LEITURA (escritas porque viram número):
 *   · PAREDE = caixa tipo "parede" (reta; a curva entra pela corda, com aviso). MURO = parede cujo
 *     tipo/nome/marca/comentário diz "muro" (ou `muro: true`): sai nas fachadas e na situação, não na planta do pavimento.
 *   · LAJE só vira ÁREA CONSTRUÍDA quando é piso: o topo dela está no térreo (≤ 0,30 m) ou na base de
 *     alguma parede/ambiente do mesmo pavimento — a laje de cobertura não conta como pavimento.
 *   · AMBIENTE herda o status da LAJE que o cobre; sem laje, a marca de fase dele; sem marca, "novo".
 *   · VÃO (porta/janela): tamanho = abertura da família; sem família avaliada, 0,80 × 2,10 (porta) e
 *     1,20 × 1,00 com peitoril 1,10 (janela) — marcado `dimPadrao` para sair no quadro como "conferir".
 *     `folha` = { largura, altura } da porta quando o vão é maior que ela (o batente): é a medida que o quadro e a etiqueta escrevem.
 *     `cod` (P01, J01) vem de js/bimconstruirdemolir.js codigos: a mesma sigla da planta da tela e do campo Marca.
 *   · PAVIMENTO: as bases distintas das paredes (agrupadas a 0,30 m), do mais baixo para o mais alto.
 * Teste: tools/ (índices das pranchas de arquitetura)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function GEO() { return dep("ArqGeo", "./arqgeo.js"); }
  function BF() { return dep("BimFases", "./bimfases.js"); }
  function CD() { return dep("BimConstruirDemolir", "./bimconstruirdemolir.js"); }
  function FR() { return dep("FamiliasRA", "./familiasra.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }

  var FASES_PADRAO = ["Existente", "Construção nova"];
  var TOL_PAV = 0.3, TOL_TERREO = 0.3;
  var DIM_PADRAO = { porta: { largura: 0.8, altura: 2.1, peitoril: 0 }, janela: { largura: 1.2, altura: 1.0, peitoril: 1.1 } };

  /* a categoria da família: o registro da casa, ou o id (ra-porta-*, ra-janela-*…) */
  function fichaFam(famId) {
    var reg = FR();
    try { return reg && reg.resumo ? reg.resumo(famId) : (reg && reg.obter ? reg.obter(famId) : null); } catch (e) { return null; }
  }
  function categoriaFam(famId) {
    var f = fichaFam(famId);
    var c = f && f.categoria ? txt(f.categoria) : "";
    if (c) return c;
    var id = txt(famId).toLowerCase();
    if (/porta/.test(id)) return "porta";
    if (/janela/.test(id)) return "janela";
    if (/luminaria|lumin/.test(id)) return "luminaria";
    return "generico";
  }
  /* ⚠ NOME LEGÍVEL DA FAMÍLIA (21/12/2026): o registro da casa (FamiliasRA) não traz as famílias do hidro, e o nome caía no CÓDIGO ("HID-CHUVEIRO",
     "HID-BACIA-CAIXA-ACOPLADA") na legenda do mapa hidráulico e na tabela de pontos. Ordem: nome do registro da casa → nome da família na avaliação → nome da biblioteca do hidro
     (HidFamilias, quando carregada) → tabela abaixo → o código sem o prefixo, com espaços (nunca o código cru). */
  var NOMES_FAM = {
    "hid-chuveiro": "Chuveiro", "hid-bacia-caixa-acoplada": "Bacia com caixa acoplada", "hid-bacia-convencional": "Bacia convencional", "hid-ducha-higienica": "Ducha higiênica",
    "hid-lavatorio-suspenso": "Lavatório suspenso", "hid-lavatorio-coluna": "Lavatório com coluna", "hid-cuba-apoio": "Cuba de apoio", "hid-mictorio": "Mictório", "hid-tanque-lavar": "Tanque de lavar",
    "hid-caixa-sifonada": "Caixa sifonada", "hid-caixa-inspecao": "Caixa de inspeção", "hid-caixa-gordura": "Caixa de gordura", "hid-ralo-linear": "Ralo linear", "hid-registro-gaveta": "Registro de gaveta",
    "hid-registro-esfera": "Registro de esfera", "hid-caixa-dagua": "Caixa d'água", "hid-pia-cozinha": "Pia de cozinha", "hid-torneira": "Torneira", "hid-ralo-seco": "Ralo seco", "hid-ralo-sifonado": "Ralo sifonado"
  };
  function parecId(s) { return /^[a-z][a-z0-9]*(-[a-z0-9]+)+$/.test(String(s || "").trim()); }
  function nomeLegivelFam(famId) {
    var id = txt(famId).trim().toLowerCase(), H = null, i, L;
    if (NOMES_FAM[id]) return NOMES_FAM[id];
    try { H = global.HidFamilias && global.HidFamilias.todas ? global.HidFamilias.todas() : null; } catch (e) { H = null; }
    if (H) for (i = 0; i < H.length; i++) if (H[i] && H[i].id === id && H[i].nome && !parecId(H[i].nome)) return txt(H[i].nome);
    L = id.replace(/^(hid|ele|ra)-/, "").replace(/-/g, " ");
    return L ? L.charAt(0).toUpperCase() + L.slice(1) : txt(famId);
  }
  function nomeFam(famId, av) {
    var f = fichaFam(famId), nm;
    nm = f && f.nome ? txt(f.nome) : (av && av.nome ? txt(av.nome) : txt(famId));
    return !nm || nm === txt(famId) || parecId(nm) ? nomeLegivelFam(famId) : nm;
  }
  function ehMuro(c) {
    if (c && c.muro === true) return true;
    /* ⚠ o COMENTÁRIO só vale quando começa dizendo o que a peça é ("muro do padrão de entrada…"): "parede própria ao lado do muro" é
       parede, não muro (18/12/2026 — a parede externa de uma cozinha saía da planta e do lançador elétrico: a bancada encostada nela
       ficava sem tomada e o auditor cobrava as 2 acima da pia sem o Corrigir ter onde pô-las) */
    if (/^\s*mur(o|eta)\b/i.test(txt(c && c.comentarios))) return true;
    return /muro/i.test([c && c.tipoParede, c && c.nome, c && c.marca, c && c.categoria].map(txt).join(" "));
  }

  /* o status do elemento na fase de agora (sem o motor de fases: tudo "novo") */
  function statusFn(est, op) {
    var B = BF(), lista = B ? B.lista(est) : FASES_PADRAO.slice(), fase = txt(op && op.fase).trim();
    if (!fase || lista.indexOf(fase) < 0) fase = B ? B.faseNova(lista) : lista[lista.length - 1];
    var faseado = B ? B.faseado(est) : false;
    return { lista: lista, fase: fase, faseado: faseado, de: function (el) { return B ? B.statusDe(el, fase, lista) : "novo"; } };
  }

  /* a pegada da família no plano: caixa dos sólidos em coordenadas locais, girada por rotY e levada a (x, z) */
  function pegadaFamilia(av, f) {
    var G = GEO(), u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    arr(av && av.solidos).forEach(function (s) {
      var a, b, c, d;
      if (s.forma === "caixa") { a = num(s.x, 0) - num(s.dx, 0) / 2; b = num(s.x, 0) + num(s.dx, 0) / 2; c = num(s.z, 0) - num(s.dz, 0) / 2; d = num(s.z, 0) + num(s.dz, 0) / 2; }
      else if (s.forma === "cilindro" && s.eixo === "y") { a = num(s.x, 0) - num(s.raio, 0); b = num(s.x, 0) + num(s.raio, 0); c = num(s.z, 0) - num(s.raio, 0); d = num(s.z, 0) + num(s.raio, 0); }
      else if (s.forma === "cilindro") { var h = num(s.altura, 0) / 2, r = num(s.raio, 0); if (s.eixo === "x") { a = num(s.x, 0) - h; b = num(s.x, 0) + h; c = num(s.z, 0) - r; d = num(s.z, 0) + r; } else { a = num(s.x, 0) - r; b = num(s.x, 0) + r; c = num(s.z, 0) - h; d = num(s.z, 0) + h; } }
      else return;
      if (a < u0) u0 = a; if (b > u1) u1 = b; if (c < v0) v0 = c; if (d > v1) v1 = d;
    });
    /* família de MALHA (mobiliário, cozinha, banho, paisagismo: js/familiasmob*.js, familiaspais.js) não tem sólido caixa/cilindro: a pegada é a
       caixa local da própria família (av.caixa: x0..x1 largura, z0..z1 profundidade). Sem isto o móvel não entrava na planta de layout nem na humanizada. */
    if (u0 === Infinity && av && av.caixa && isFinite(av.caixa.x0) && isFinite(av.caixa.x1) && isFinite(av.caixa.z0) && isFinite(av.caixa.z1)) { u0 = av.caixa.x0; u1 = av.caixa.x1; v0 = av.caixa.z0; v1 = av.caixa.z1; }
    if (u0 === Infinity) return null;
    var cs = Math.cos(num(f.rotY, 0)), sn = Math.sin(num(f.rotY, 0)), fx = num(f.x, 0), fz = num(f.z, 0);
    return [[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(function (q) { return [r4(fx + q[0] * cs + q[1] * sn), r4(fz - q[0] * sn + q[1] * cs)]; });
  }

  /* a peça de AÇO (js/metalpeca.js): a linha da barra em coordenadas do mundo (metal.cria, relativa ao centro, girada por rotY), a seção do perfil
     (a = a maior medida, b = a menor) ou, na chapa, a pegada e a espessura. Serve ao corte (onde o plano cruza a barra) e à fachada (a barra em elevação). */
  function metalDe(c, st, base) {
    var m = c.metal || {}, cr = m.cria, th = num(c.rotY, 0), cs = Math.cos(th), sn = Math.sin(th);
    function W(v) { return [r4(num(c.cx, 0) + v[0] * cs + v[2] * sn), r4(num(c.cy, 0) + v[1]), r4(num(c.cz, 0) - v[0] * sn + v[2] * cs)]; }
    var pf = m.perfil || {}, a = 0.05, b = 0.05;
    if (pf.forma === "I") { a = num(pf.d, 0.15); b = num(pf.bf, 0.1); }
    else if (pf.forma === "tubo-ret") { a = num(pf.h, 0.1); b = num(pf.b, 0.1); }
    else if (pf.forma === "frio") { a = num(pf.bw, 0.1); b = num(pf.bf, 0.05); }
    else if (pf.forma === "L") { a = num(pf.a, 0.05); b = num(pf.b, 0.05); }
    else if (pf.forma === "circ") { a = b = num(pf.d, 0.025); }
    if (m.kind === "chapa" || (m.t != null && !cr) || (cr && cr.ferr === "chapa")) {
      return { id: String(c.id), chapa: true, pts: G0().retCaixa(num(c.cx, 0), num(c.cz, 0), num(c.comprimento, 0.1), num(c.espessura, 0.1), th), base: r4(base), topo: r4(base + num(c.altura, 0.006)), status: st };
    }
    var pa = cr && cr.a ? W(cr.a) : [num(c.cx, 0), base, num(c.cz, 0)], pb = cr && cr.b ? W(cr.b) : [num(c.cx, 0), base + num(c.altura, 0), num(c.cz, 0)];
    return { id: String(c.id), chapa: false, a: pa, b: pb, sa: r4(Math.max(a, b)), sb: r4(Math.min(a, b)), status: st };
  }
  function G0() { return GEO(); }
  /* a caixa local (x0..x1 largura, y0..y1 altura, z0..z1 profundidade) de UM sólido da família avaliada: o mesmo critério do Familia.avaliar (caixaDe), por peça.
     Serve à ELEVAÇÃO dos interiores (js/arqinteriores.js): cada peça do móvel (porta, gaveta, tampo, painel) vira um retângulo na vista. */
  function caixaSolido(s) {
    var b = { x0: Infinity, y0: Infinity, z0: Infinity, x1: -Infinity, y1: -Infinity, z1: -Infinity };
    function p(x, y, z) { if (x < b.x0) b.x0 = x; if (x > b.x1) b.x1 = x; if (y < b.y0) b.y0 = y; if (y > b.y1) b.y1 = y; if (z < b.z0) b.z0 = z; if (z > b.z1) b.z1 = z; }
    var x = num(s.x, 0), y = num(s.y, 0), z = num(s.z, 0);
    if (s.forma === "caixa") { p(x - num(s.dx, 0) / 2, y, z - num(s.dz, 0) / 2); p(x + num(s.dx, 0) / 2, y + num(s.dy, 0), z + num(s.dz, 0) / 2); }
    else if (s.forma === "cilindro") {
      var r = num(s.raio, 0), h = num(s.altura, 0);
      if (s.eixo === "x") { p(x, y - r, z - r); p(x + h, y + r, z + r); }
      else if (s.eixo === "z") { p(x - r, y - r, z); p(x + r, y + r, z + h); }
      else { p(x - r, y, z - r); p(x + r, y + h, z + r); }
    } else if (s.forma === "malha" && arr(s.v).length >= 3) {
      for (var i = 0; i + 2 < s.v.length; i += 3) p(x + s.v[i], y + s.v[i + 1], z + s.v[i + 2]);
    } else if (arr(s.contorno).length) {
      arr(s.contorno).forEach(function (q) {
        if (s.plano === "frente") { p(x + q[0], y + q[1], z); p(x + q[0], y + q[1], z + num(s.altura, 0)); }
        else { p(x + q[0], y, z + q[1]); p(x + q[0], y + num(s.altura, 0), z + q[1]); }
      });
    }
    return b.x0 === Infinity ? null : b;
  }
  function agruparBases(valores, tol) {
    var v = valores.slice().sort(function (a, b) { return a - b; }), out = [], g = [];
    v.forEach(function (x) { if (g.length && x - g[g.length - 1] > tol) { out.push(g.reduce(function (s, q) { return s + q; }, 0) / g.length); g = []; } g.push(x); });
    if (g.length) out.push(g.reduce(function (s, q) { return s + q; }, 0) / g.length);
    return out;
  }
  function pavDe(pavs, cota) {
    var k = 0;
    for (var i = 0; i < pavs.length; i++) if (cota >= pavs[i].cota - TOL_PAV) k = i;
    return k;
  }
  /* ⚠ PAVIMENTO DA LUMINÁRIA (revisão adversarial 3, 20/12/2026): a luminária fica NO TETO do pavimento de baixo (y = 2,60 m com o piso de cima em 2,88 m) e pavDe, com a folga
     de 0,3 m, a punha no pavimento de CIMA — o luminotécnico do térreo saía sem as luminárias. O pavimento dela é o da sua BASE: y menos a altura de montagem da família
     (Altura_montagem); sem altura, o do AMBIENTE onde ela está em planta cujo intervalo [piso, forro] contém y, pelo intervalo ESTRITO [piso, próximo piso) da cota do forro dele
     (sem a folga de 0,3 m); sem nada disso, pavDe (o comportamento de antes). Só o pavimento da luminária muda; móvel, tomada e o resto seguem em pavDe. */
  function pavEstrito(pavs, cota) {
    var k = 0;
    for (var i = 0; i < pavs.length; i++) if (cota >= pavs[i].cota - 1e-6) k = i;
    return k;
  }
  function pavDaLuminaria(pavs, ambs, x, z, y, alt) {
    var G = GEO(), melhor = null, piso = null;
    /* ⚠ o y da luminária pode ser a altura dela (teto) ou o PISO do ambiente, com a altura no parâmetro. Descontar a altura de quem já está no piso punha a luz do quarto do 1º pavimento
       (y = 3,20; altura 2,80) na planta de forro do térreo, em cima das de lá, e a do 1º pavimento saía sem nenhuma (29/12/2026) */
    arr(ambs).forEach(function (a) { if (a && a.pts && Math.abs(num(a.base, 0) - y) < 0.3 && G.pontoEmPol([x, z], a.pts) && (piso == null || Math.abs(num(a.base, 0) - y) < Math.abs(piso - y))) piso = num(a.base, 0); });
    if (piso != null) return pavDe(pavs, piso + 0.05);
    if (alt != null && isFinite(alt)) return pavDe(pavs, y - alt);
    arr(ambs).forEach(function (a) {
      if (!a || !a.pts || !G.pontoEmPol([x, z], a.pts)) return;
      var teto = num(a.base, 0) + num(a.pe, 0);
      if (y < num(a.base, 0) - 0.05 || y > teto + 0.05) return;
      if (!melhor || Math.abs(teto - y) < Math.abs(melhor.teto - y)) melhor = { teto: teto };
    });
    return melhor ? pavEstrito(pavs, melhor.teto - 0.01) : pavDe(pavs, y);
  }

  /* PINGADEIRA DO PEITORIL (folha executiva de cortes): a família da janela traz a peça "pi" (Pingadeira) e o parâmetro Com_pingadeira; sem a peça, ou com o parâmetro desligado,
     não há pingadeira (nada é inventado): devolve { comprimento, material } ou null. */
  function pingadeiraDe(av, ins, cat, larg) {
    if (cat !== "janela") return null;
    var pi = null; arr(av && av.solidos).forEach(function (so) { if (so && so.id === "pi") pi = so; });
    var vv = (av && av.valores) || {}, off = function (v) { return v === false || v === "false"; };
    if (!pi || off(vv.Com_pingadeira) || off(ins && ins.Com_pingadeira)) return null;
    return { comprimento: r4(num(pi.dx, larg)), material: txt(pi.material) };
  }
  /* o material do telhamento (a camada "Telhamento" do tipo; sem ela, o rótulo do tipo): o texto da chamada da cobertura vem daqui */
  function materialTelhado(t) {
    var tt = t && t.tipoTelhado, ca = null;
    arr(tt && tt.camadas).forEach(function (k) { if (!ca && k && /telh/i.test(txt(k.rotulo)) && txt(k.material)) ca = k; });
    return ca ? txt(ca.material) : txt(tt && tt.rotulo);
  }
  function extrair(modelo, opcoes) {
    var G = GEO(), est = (modelo && modelo.estado) || {}, aval = modelo && modelo.avaliarFam, op = opcoes || {}, avisos = [];
    var S = statusFn(est, op), out = { lista: S.lista, fase: S.fase, faseado: S.faseado, avisos: avisos, ambientesIgnorados: [] };
    var VIVOS = { novo: 1, existente: 1, demolido: 1 };
    if (!S.faseado) avisos.push("O modelo não tem fases (existente / demolir / construir): tudo sai como A CONSTRUIR. Marque a fase das peças para a convenção de reforma.");

    /* ---- paredes, pilares, lajes */
    out.paredes = []; out.pilares = []; out.lajes = []; out.vigas = []; out.metais = [];
    arr(est.caixas).forEach(function (c) {
      if (!c || c.id == null) return;
      var st = S.de(c); if (!VIVOS[st]) return;
      var base = num(c.cy, 0) - num(c.altura, 0) / 2;
      if (c.tipo === "parede" && num(c.comprimento, 0) > 0 && num(c.espessura, 0) > 0) {
        if (c.arco || c.curva) avisos.push("Parede " + c.id + " é curva: desenhada pela corda.");
        out.paredes.push({ id: String(c.id), pts: G.retCaixa(num(c.cx, 0), num(c.cz, 0), c.comprimento, c.espessura, num(c.rotY, 0)), cx: num(c.cx, 0), cz: num(c.cz, 0), comprimento: c.comprimento, espessura: c.espessura,
          rotY: num(c.rotY, 0), base: r4(base), topo: r4(base + num(c.altura, 0)), altura: num(c.altura, 0), status: st, muro: ehMuro(c), marca: txt(c.marca), tipoParede: txt(c.tipoParede),
          camadas: c.tipoParede && typeof c.tipoParede === "object" && !c.tipoParede.wf ? arr(c.tipoParede.camadas).map(function (k) { return { face: txt(k && k.face), e: num(k && k.e, 0) }; }) : [], invFaces: !!c.inverterFaces,   /* as camadas (face + espessura) para a planta do caderno traçar as linhas de camada; sem tipo, sem camada */
          tipoRotulo: c.tipoParede && typeof c.tipoParede === "object" ? txt(c.tipoParede.rotulo) : "", seco: !!(c.tipoParede && typeof c.tipoParede === "object" && c.tipoParede.seco), nucleo: c.tipoParede && typeof c.tipoParede === "object" ? txt((arr(c.tipoParede.camadas).filter(function (k) { return k && k.face === "nucleo"; })[0] || {}).material) : "" });   /* tipoRotulo/seco/nucleo: a parede por TIPO (js/bimarq.js tipoParede) — a folha de construir e demolir separa drywall e tijolo maciço por eles */
      } else if (c.tipo === "pilar") {
        out.pilares.push({ id: String(c.id), pts: G.retCaixa(num(c.cx, 0), num(c.cz, 0), num(c.comprimento, 0.2), num(c.espessura, 0.2), num(c.rotY, 0)), base: r4(base), topo: r4(base + num(c.altura, 0)), status: st });
      } else if (c.tipo === "viga") {
        /* viga de concreto (as do "Pré-lançar") ou de madeira (estrutura do telhado, base da caixa): o corte as mostra */
        out.vigas.push({ id: String(c.id), pts: G.retCaixa(num(c.cx, 0), num(c.cz, 0), num(c.comprimento, 0.2), num(c.espessura, 0.2), num(c.rotY, 0)), base: r4(base), topo: r4(base + num(c.altura, 0)), status: st,
          madeira: txt(c.material) === "madeira" || /^tec-/.test(String(c.id)) });
      } else if (c.tipo === "metal") {
        out.metais.push(metalDe(c, st, base));
      } else if (c.tipo === "laje") {
        var pts = arr(c.contorno).length >= 3 ? c.contorno.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }) : G.retCaixa(num(c.cx, 0), num(c.cz, 0), num(c.comprimento, 0), num(c.espessura, 0), 0);
        out.lajes.push({ id: String(c.id), pts: pts, area: G.areaPol(pts), topo: r4(num(c.cy, 0) + num(c.altura, 0) / 2), espessura: num(c.altura, 0), status: st });
      }
    });

    /* ---- pavimentos */
    var pavs = arr(op.pavimentos).filter(function (p) { return p && isFinite(+p.cota); }).map(function (p) { return { nome: txt(p.nome) || "Pavimento", cota: +p.cota }; });
    if (!pavs.length) {
      var basesCom = [], bases = agruparBases(out.paredes.filter(function (w) { return !w.muro; }).map(function (w) { return w.base; }), TOL_PAV);
      /* ⚠ opcoes.pavimentosPor = "ambientes" (a elétrica, 12/2026): pavimento é onde há AMBIENTE (cômodo delimitado), não onde há
         base de parede. Roteiro do defeito (casa térrea real, 12/2026): platibandas, fechamentos do caixote e paredes sobre a laje
         têm a base a 2,20 / 2,70 / 2,80 / 3,00 / 3,58 m e viravam "Pavimento 2", "NÍVEL LAJE EXISTENTE" e "Nível 10"; o pacote
         elétrico saía com folhas quase vazias e o eletroduto do forro (2,5–2,8 m) caía no "pavimento" de cima — a planta do térreo
         ficava sem eletroduto. A parede sem ambiente na sua cota fica no pavimento de baixo (pavDe). Sem ambiente nenhum, o de sempre. */
      if (op.pavimentosPor === "ambientes") {
        /* ⚠ ambiente SEM NOME e SEM PAREDE (o contorno desenhado solto, por cima da cobertura) não é cômodo: não vira pavimento nem recebe
           elétrica. Roteiro (casa térrea real, 12/2026): um "Ambiente" de 13 m² no nível 4,40, sobre o estar, ganhou 2 luminárias, interruptor,
           eletroduto a 7,20 m e uma folha só para ele. Fica em out.ambientesIgnorados, e o auditor elétrico diz por quê. */
        var paredesV = out.paredes.filter(function (w) { return !w.muro; });
        var soltos = {};
        arr(est.ambientes).forEach(function (a) {
          var c = a && a.calc; if (!c || c.estado !== "delimitado" || arr(c.contorno).length < 3 || S.de(a) === "demolido") return;
          if (txt(a.nome) && !/^ambiente(\s*\d+)?$/i.test(txt(a.nome).trim())) return;
          var b = num(c.base, 0), P = c.contorno.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }), temParede = false;
          for (var i = 0; i < P.length && !temParede; i++) {
            var q = P[(i + 1) % P.length], m = [(P[i][0] + q[0]) / 2, (P[i][1] + q[1]) / 2];
            temParede = paredesV.some(function (w) {
              if (num(w.base, 0) > b + 2.1 || num(w.topo, 0) < b + 0.5) return false;
              var ux = Math.cos(num(w.rotY, 0)), uz = -Math.sin(num(w.rotY, 0)), dx = m[0] - num(w.cx, 0), dz = m[1] - num(w.cz, 0);
              return Math.abs(dx * ux + dz * uz) <= num(w.comprimento, 0) / 2 + 0.05 && Math.abs(-dx * uz + dz * ux) <= num(w.espessura, 0) / 2 + 0.06;
            });
          }
          /* …ou desenhado DENTRO do pé-direito de outro cômodo (o contorno sobre o forro do estar de pé-direito duplo: as paredes que
             ele "tem" são as do estar, que sobem até a platibanda). Cômodo de cima de verdade nasce acima do teto do de baixo. */
          var cen = G.centroide(P), dono = null;
          arr(est.ambientes).forEach(function (o2) {
            var c2 = o2 && o2.calc; if (!c2 || o2 === a || c2.estado !== "delimitado" || arr(c2.contorno).length < 3) return;
            var b2 = num(c2.base, 0); if (b2 >= b - 0.3) return;
            var fc = null; arr(est.forros).forEach(function (f) { if (f && f.ambienteId === o2.id && isFinite(+f.cota)) fc = +f.cota; });
            /* ⚠ só teto EXPLÍCITO (forro, limite superior noutro nível ou deslocamento do limite dado à mão) e ACIMA da base deste
               (> b + 0,02). Roteiro (revisão 12/2026): com o teto padrão de 2,80 m e "teto >= b - 0,1", o "Ambiente 2" de um sobrado a
               2,88 m caía "dentro do pé-direito" da sala de baixo e o 2º pavimento inteiro sumia da elétrica. */
            var expl = (o2.limiteSuperior != null && o2.limiteSuperior !== "" && String(o2.limiteSuperior) !== String(o2.nivelId == null ? "" : o2.nivelId)) || (typeof o2.deslocLimite === "number" && isFinite(o2.deslocLimite));
            var teto = fc != null ? fc : (expl && isFinite(+c2.topo) ? +c2.topo : null);
            if (teto != null && teto > b + 0.02 && G.pontoEmPol(cen, c2.contorno.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; })) && (!dono || b2 > dono.b)) dono = { nome: txt(o2.nome) || "Ambiente", b: b2, teto: teto };
          });
          if (!temParede || dono) { soltos[String(a.id)] = 1; out.ambientesIgnorados.push({ id: String(a.id), nome: txt(a.nome) || "Ambiente", base: r4(b), area: r4(num(c.area, G.areaPol(P))),
            motivo: !temParede ? "sem nome e sem parede em volta" : "sem nome, desenhado dentro do pé-direito do \"" + dono.nome + "\" (teto a " + dono.teto.toFixed(2).replace(".", ",") + " m)" }); }
        });
        var basesAmb = arr(est.ambientes).filter(function (a) { return a && a.calc && a.calc.estado === "delimitado" && arr(a.calc.contorno).length >= 3 && S.de(a) !== "demolido" && !soltos[String(a.id)]; }).map(function (a) { return num(a.calc.base, 0); });
        /* ⚠ o andar AINDA SEM AMBIENTE (revisão 18/12/2026): num sobrado com o andar de cima só de paredes e pontos, o pavimento de
           cima sumia — paredes e pontos caíam no térreo e a prancha sobrepunha os dois andares. Também vira pavimento a cota onde há
           (a) PONTO ELÉTRICO (opcoes.pontosEle, a altura do piso da família) fora de ambiente ignorado e fora do pé-direito de um
           cômodo de baixo, ou (b) 3 ou mais paredes de pé-direito inteiro (≥ 2,20 m). Platibanda, fechamento curto e a parede alta
           solitária (caixote) continuam fora — o roteiro da casa térrea acima. */
        basesCom = basesAmb;
        if (basesAmb.length) {
          var extras = [], ambsV = arr(est.ambientes).filter(function (a) { return a && a.calc && a.calc.estado === "delimitado" && arr(a.calc.contorno).length >= 3 && S.de(a) !== "demolido"; });
          var perto = function (y) { return basesAmb.some(function (b) { return Math.abs(b - y) <= TOL_PAV; }); };
          var polDe = function (a) { return a.calc.contorno.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }); };
          /* o ponto de parede fica NA parede, fora do contorno da face (o interruptor a 1,6 cm fora do ambiente ignorado): 0,30 m de folga */
          var noPol = function (p, P) {
            if (G.pontoEmPol(p, P)) return true;
            for (var i = 0; i < P.length; i++) { var a0 = P[i], b0 = P[(i + 1) % P.length], ex = b0[0] - a0[0], ez = b0[1] - a0[1], l2 = ex * ex + ez * ez, k = l2 > 0 ? Math.max(0, Math.min(1, ((p[0] - a0[0]) * ex + (p[1] - a0[1]) * ez) / l2)) : 0, dx = p[0] - a0[0] - ex * k, dz = p[1] - a0[1] - ez * k; if (dx * dx + dz * dz <= 0.09) return true; }
            return false;
          };
          arr(op.pontosEle).forEach(function (pt) {
            var y = num(pt && pt.y, NaN), p = [num(pt && pt.x, 0), num(pt && pt.z, 0)]; if (!isFinite(y) || perto(y)) return;
            var cobre = ambsV.some(function (a) {
              var b = num(a.calc.base, 0); if (!noPol(p, polDe(a))) return false;
              if (soltos[String(a.id)]) return Math.abs(b - y) <= TOL_PAV;   /* o ponto do ambiente ignorado (sobra dele) não cria andar */
              return b < y && y < b + num(a.calc.altura, 2.8) - 0.3;          /* dentro do pé-direito do cômodo de baixo: é dele */
            });
            if (!cobre) extras.push(y);
          });
          /* ⚠ a parede que ATRAVESSA o piso de um cômodo (base abaixo dele) e sobe ≥ 2 m acima dele é parede DESSE cômodo: modelada desde
             a fundação ou o baldrame. Não cria pavimento. Roteiro (e2e-ele-pontos, 18/12/2026): a casa com as paredes a −0,60 e os
             ambientes a 0 virava "Térreo" (só as paredes) + "Pavimento 2" (os ambientes); o cômodo ficava sem parede no próprio
             pavimento e o "Lançar pontos" punha só as luminárias — 0 tomada, 0 interruptor, 0 ponto de aparelho. */
          var doComodo = function (w) {
            var b0 = num(w.base, 0), t0 = num(w.topo, 0), c0 = [num(w.cx, 0), num(w.cz, 0)];
            return ambsV.some(function (a) { var b = num(a.calc.base, 0); return !soltos[String(a.id)] && b0 < b - TOL_PAV && t0 >= b + 2.0 && noPol(c0, polDe(a)); });
          };
          var altas = paredesV.filter(function (w) { return num(w.topo, 0) - num(w.base, 0) >= 2.2 && !perto(num(w.base, 0)) && !doComodo(w); }).map(function (w) { return num(w.base, 0); });
          agruparBases(altas, TOL_PAV).forEach(function (b) { if (altas.filter(function (y) { return Math.abs(y - b) <= TOL_PAV; }).length >= 3) extras.push(b); });
          bases = agruparBases(basesAmb.concat(extras), TOL_PAV);
        }
      }
      if (!bases.length) bases = [0];
      /* o NOME é o do nível da obra naquela cota (a elétrica e o hidro escreviam "PAVIMENTO 2" no 1º pavimento da casa de referência); sem nível, o de sempre */
      var nivs = []; try { nivs = global.BimEdit && global.BimEdit.niveisAtuais ? arr(global.BimEdit.niveisAtuais()) : []; } catch (eNv) { nivs = []; }
      pavs = bases.map(function (b, i) {
        /* o nível MAIS PRÓXIMO da cota (a casa de referência tem "CAIXOTE" a 4,20 e "NÉVEL ESTRUTURA CAIXA DE ÁGUA" a 4,40 para o caixote a 4,40) */
        var nv = nivs.filter(function (q) { return q && txt(q.nome) && isFinite(+q.elevacao) && Math.abs(+q.elevacao - b) <= TOL_PAV; }).sort(function (x, y) { return Math.abs(+x.elevacao - b) - Math.abs(+y.elevacao - b); })[0];
        /* ⚠ a cota que só entrou pelas paredes ou pelos pontos (sem cômodo nenhum nela e sem nível com esse nome) leva o nome da COTA: a laje da caixa d'água
           de uma casa de dois andares saía na prancha elétrica como "PAVIMENTO 3" (25/12/2026) */
        var soCota = op.pavimentosPor === "ambientes" && i > 0 && basesCom.length > 0 && !basesCom.some(function (q) { return Math.abs(q - b) <= TOL_PAV; });
        return { nome: nv ? txt(nv.nome) : (i === 0 ? "Térreo" : soCota ? "Nível " + (b >= 0 ? "+" : "-") + Math.abs(b).toFixed(2).replace(".", ",") : "Pavimento " + (i + 1)), cota: r4(b) };
      });
    }
    pavs.sort(function (a, b) { return a.cota - b.cota; });
    out.pavimentos = pavs;
    out.paredes.forEach(function (w) { w.pav = pavDe(pavs, w.base); });
    out.pilares.forEach(function (w) { w.pav = pavDe(pavs, w.base); });
    /* laje: piso se o topo está no térreo ou na base de alguma parede / pavimento */
    var basesPav = pavs.map(function (p) { return p.cota; });
    out.lajes.forEach(function (l) {
      var piso = l.topo <= TOL_TERREO + 1e-9 || basesPav.some(function (b) { return Math.abs(l.topo - b) <= TOL_PAV; });
      l.piso = piso; l.pav = pavDe(pavs, l.topo);
    });

    /* ---- ambientes */
    out.ambientes = []; out.ambientesSemContorno = [];
    var ignorados = {}; out.ambientesIgnorados.forEach(function (x) { ignorados[x.id] = 1; });
    arr(est.ambientes).forEach(function (a) {
      var c = a && a.calc;
      /* ⚠ ambiente SEM contorno (redundante: a região já é de outro ambiente; ou não delimitado) não vira polígono, mas a SEMENTE dele (o ponto onde foi lançado) fica guardada: a folha de pontos
         usa para NÃO atribuir à sala vizinha um ponto que pode ser do QUARTO/HALL (21/12/2026: tomadas do quarto saíam como "SALA"). */
      if (c && (c.estado === "redundante" || c.estado === "naoDelimitado") && a.ponto && isFinite(+a.ponto.x) && isFinite(+a.ponto.z) && S.de(a) !== "demolido" && !ignorados[String(a.id)])
        out.ambientesSemContorno.push({ id: String(a.id), nome: txt(a.nome) || "Ambiente", estado: c.estado, x: +a.ponto.x, z: +a.ponto.z, pav: pavDe(pavs, num(c.base, 0)) });
      if (!c || c.estado !== "delimitado" || arr(c.contorno).length < 3) return;
      if (ignorados[String(a.id)]) return;
      var pts = c.contorno.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }), cen = G.centroide(pts), base = num(c.base, 0), st = null;
      if (a.faseCriada || a.faseDemolida) st = S.de(a);
      if (!st) {
        out.lajes.forEach(function (l) { if (!st && l.piso && Math.abs(l.topo - base) <= 0.35 && G.pontoEmPol(cen, l.pts)) st = l.status; });
      }
      if (!st) st = S.de(a);
      if (!VIVOS[st]) return;
      var forroCota = null;
      arr(est.forros).forEach(function (f) { if (f && f.ambienteId === a.id && isFinite(+f.cota)) forroCota = +f.cota; });
      var pe = forroCota != null ? forroCota - base : num(c.altura, num(c.topo, base) - base);
      out.ambientes.push({ id: String(a.id), ponto: a.ponto && isFinite(+a.ponto.x) && isFinite(+a.ponto.z) ? [+a.ponto.x, +a.ponto.z] : null, nome: txt(a.nome) || "Ambiente", numero: txt(a.numero || c.numeroAuto), numeroManual: !!txt(a.numero), pts: pts, area: num(c.area, G.areaPol(pts)), perimetro: num(c.perimetro, G.perimetro(pts)), cx: cen[0], cz: cen[1],
        base: base, pe: r4(pe), piso: txt(a.acabPiso), parede: txt(a.acabParede), forro: txt(a.acabForro), rodape: txt(a.acabBase), params: a.params || {}, status: st, pav: pavDe(pavs, base), bbox: G.bbox(pts) });
    });

    /* ---- famílias: vãos, móveis, luminárias */
    out.vaos = []; out.moveis = []; out.luminarias = []; out.eletricos = [];
    var parPorId = {}, soltas = []; out.paredes.forEach(function (w) { parPorId[w.id] = w; });
    arr(est.familias).forEach(function (f) {
      if (!f || f.id == null) return;
      var st = S.de(f); if (!VIVOS[st]) return;
      var cat = categoriaFam(f.famId), av = null;
      try { av = typeof aval === "function" ? aval(f.famId, f.tipoId, f.inst) : null; } catch (e) { av = null; }
      if (!f.host && (cat === "porta" || cat === "janela")) soltas.push({ id: String(f.id), nome: nomeFam(f.famId, av) });   /* a pele de vidro entre pilares: desenha-se na planta como peça, sem vão */
      if (f.host && (cat === "porta" || cat === "janela")) {
        var par = parPorId[String(f.host.id)];
        if (!par) { avisos.push("Vão " + f.id + ": a parede " + f.host.id + " não está na fase de agora."); return; }
        var ab = av && av.abertura, dp = DIM_PADRAO[cat], padrao = !(ab && ab.largura > 0);
        var larg = padrao ? dp.largura : ab.largura, alt = padrao ? dp.altura : ab.altura, peit = padrao ? dp.peitoril : num(ab.peitoril, 0);
        if (padrao) avisos.push("Vão " + f.id + " (" + f.famId + "): sem dimensão avaliada, usei " + larg + " x " + alt + " m (conferir).");
        var ins = f.inst || {}, ab2 = ins.Abre_para_fora === true || ins.Abre_para_fora === "true", fo = null;
        try { fo = !padrao && CD() && CD().medidaFolha ? CD().medidaFolha(cat, av, larg, alt) : null; } catch (eFo) { fo = null; }
        var matE = ""; try { matE = CD() && CD().materialDe ? CD().materialDe(av, ins) : ""; } catch (eMt) { matE = ""; }   /* o da peça do modelo, como no quadro da tela; sem ele, "informe" */
        out.vaos.push({ id: String(f.id), tipo: cat, famId: f.famId, tipoId: txt(f.tipoId), nome: nomeFam(f.famId, av), parede: String(f.host.id), x: num(f.x, 0), z: num(f.z, 0), rotY: num(f.rotY, par.rotY),
          largura: r4(larg), altura: r4(alt), peitoril: r4(peit), folha: fo ? { largura: r4(fo.larg), altura: r4(fo.alt) } : null, dimPadrao: padrao, abreFora: ab2, abreForaDef: ins.Abre_para_fora !== undefined && ins.Abre_para_fora !== null && ins.Abre_para_fora !== "", maoDireita: ins.Mao_direita === true || ins.Mao_direita === "true", status: st, pav: par.pav, material: matE || txt(ins.Material_folha || ins.Material_marco || (ins.$tipo && (ins.$tipo.Material_folha || ins.$tipo.Material_marco)) || ""),   /* o valor do TIPO do projeto (inst.$tipo, js/familia.js) também é o material da peça */ marca: txt(f.marca),
          pingadeira: pingadeiraDe(av, ins, cat, larg) });
        return;
      }
      var pts = pegadaFamilia(av, f);
      if (cat === "luminaria") {
        /* INTERIORES (luminotécnico): a família, o tipo, o tipo de luz e o circuito/comando que a instância traz */
        var regL = null; try { regL = FR() && FR().obter ? FR().obter(f.famId) : null; } catch (eL) { regL = null; }
        var vl = (av && av.valores) || {}, tpL = null; arr(regL && regL.tipos).forEach(function (tq) { if (tq && tq.id === f.tipoId) tpL = tq; });
        out.luminarias.push({ id: String(f.id), x: num(f.x, 0), z: num(f.z, 0), y: num(f.y, 0), nome: txt(f.famId), status: st, pav: pavDaLuminaria(pavs, out.ambientes, num(f.x, 0), num(f.z, 0), num(f.y, 0), isFinite(+vl.Altura_montagem) ? +vl.Altura_montagem : null), famId: f.famId, tipoId: txt(f.tipoId), nomeFam: nomeFam(f.famId, av), nomeTipo: tpL ? txt(tpL.nome) : "",
          kind: txt(regL && regL.luz) || (/^ra-ilum-/.test(txt(f.famId)) ? txt(f.famId).replace(/^ra-ilum-/, "").replace(/-/g, "_") : (/spot/.test(txt(vl.Modelo)) ? "spot_embutir" : "plafon")), modelo: txt(vl.Modelo), rotY: num(f.rotY, 0), alt: isFinite(+vl.Altura_montagem) ? +vl.Altura_montagem : null, comando: txt(vl.Comando), circuito: txt(vl.Circuito), circuitoQuadro: txt(vl.Circuito_quadro),
          comprimento: isFinite(+vl.Comprimento) ? +vl.Comprimento : null, largura: isFinite(+vl.Largura) ? +vl.Largura : (isFinite(+vl.Lado) ? +vl.Lado : null) });
        return;
      }
      if (cat === "dispositivo_eletrico") {
        /* INTERIORES (elétrico): tomadas e interruptores do modelo, com a Altura de montagem (do piso ao centro da caixa) que a família traz */
        var vd = (av && av.valores) || {}, altD = isFinite(+vd.Altura_montagem) ? +vd.Altura_montagem : null;
        out.eletricos.push({ id: String(f.id), famId: f.famId, tipoId: txt(f.tipoId), tipo: /interruptor/.test(txt(f.famId)) ? "interruptor" : (/tomada/.test(txt(f.famId)) ? "tomada" : "dispositivo"), nome: nomeFam(f.famId, av),
          x: num(f.x, 0), z: num(f.z, 0), alt: altD, rotY: num(f.rotY, 0), modulos: num(vd.Modulos, 1), sub: txt(vd.Tipo_interruptor || (vd.Corrente_A ? "2P+T " + vd.Corrente_A + " A" : "")), comandos: txt(vd.Comandos), status: st, pav: pavDe(pavs, num(f.y, 0)), origem: "familia" });
        return;
      }
      if (cat === "pilar" || cat === "viga" || cat === "dispositivo_eletrico" || cat === "equipamento_eletrico") return;
      if (!pts) return;
      var matsM = []; arr(av && av.solidos).forEach(function (so) { var mm = txt(so && so.material); if (mm && matsM.indexOf(mm) < 0 && matsM.length < 8) matsM.push(mm); });
      /* INTERIORES: as peças do móvel (uma caixa local por sólido), os valores dos parâmetros e quais são MATERIAL (a nota de material da vista sai deles) */
      var pecasM = [], regF = null; try { regF = FR() && FR().obter ? FR().obter(f.famId) : null; } catch (eR) { regF = null; }
      arr(av && av.solidos).slice(0, 160).forEach(function (so) { var bx = caixaSolido(so); if (bx) pecasM.push({ x0: r4(bx.x0), x1: r4(bx.x1), y0: r4(bx.y0), y1: r4(bx.y1), z0: r4(bx.z0), z1: r4(bx.z1), mat: txt(so.material || so.nome) }); });
      var valM = {}; Object.keys((av && av.valores) || {}).forEach(function (kv) { var vv = av.valores[kv]; if (typeof vv === "string" || typeof vv === "number" || typeof vv === "boolean") valM[kv] = vv; });
      var parMat = arr(regF && regF.parametros).filter(function (pp) { return pp && pp.tipoDado === "material"; }).map(function (pp) { return pp.nome; });
      var temEstado = arr(regF && regF.parametros).some(function (pp) { return pp && pp.nome === "Aberto"; });
      out.moveis.push({ id: String(f.id), famId: f.famId, tipoId: txt(f.tipoId), nome: nomeFam(f.famId, av), categoria: cat, pts: pts, pecas: pecasM, valores: valM, parMat: parMat, temEstado: temEstado, inst: f.inst || {}, caixaLocal: (av && av.caixa) || null, h0: r4(num(f.y, 0) + num(av && av.caixa && av.caixa.y0, 0)), h1: r4(num(f.y, 0) + num(av && av.caixa && av.caixa.y1, 0)), mats: matsM, simbolo: (av && av.simboloPlanta) || null, x: num(f.x, 0), z: num(f.z, 0), y: num(f.y, 0), rotY: num(f.rotY, 0), status: st, pav: pavDe(pavs, num(f.y, 0)),
        solidos: arr(av && av.solidos).slice(0, 40).map(function (s) { return { forma: s.forma, x: s.x, y: s.y, z: s.z, dx: s.dx, dy: s.dy, dz: s.dz, raio: s.raio, altura: s.altura, eixo: s.eixo, material: s.material, cor: s.cor }; }) });
    });
    /* siglas P01, P02… J01, J02… (15/11/2026: "siglas P01/J01", padrão de escritório). ⚠ NÃO SE NUMERA AQUI (24/12/2026): a sigla é a de js/bimconstruirdemolir.js codigos, a mesma da
       planta da tela, do quadro "Portas e janelas" e do campo Marca, com a marca digitada pela pessoa. A conta que havia aqui era uma terceira, e a porta P02 da prancha
       podia ser a P3 da planta. O vão que aquela leitura não conhece ganha o número seguinte. */
    /* ⚠ modelo.codigosEsq: a planta "existente" e a "proposta" saem de um modelo SEM as peças a construir ou a demolir (js/arqpranchas.js situacoes). Numeradas sozinhas, a P03 do quadro
       viraria P02 na planta proposta: elas recebem as siglas do modelo inteiro. */
    var cods = (modelo && modelo.codigosEsq) || null, quad = {}, ordQ = [], usados = {}, novos = {}, nCod = { porta: 0, janela: 0 }, diferentes = {};
    try { if (!cods) cods = CD() && CD().codigos ? CD().codigos(est, { avaliarFam: aval, deps: { categoriaFam: modelo && typeof modelo.categoriaFam === "function" ? function (id) { return modelo.categoriaFam(id) || categoriaFam(id); } : categoriaFam } }) : null; } catch (eCd) { cods = null; }
    out.codigosEsq = cods;
    /* ⚠ quem não entra no quadro tem de ser dito: a pele de vidro sem parede saía desenhada na planta e faltava no quadro de esquadrias, e ninguém a comprava */
    soltas.forEach(function (s) { avisos.push("A esquadria " + ((cods && cods[s.id] && cods[s.id].marca) || s.id) + " (" + s.nome + ") não está numa parede: sai na planta, mas não entra no quadro de esquadrias desta prancha."); });
    var recP = CD() && CD().recadoPorPeca ? CD().recadoPorPeca(out.vaos.map(function (v) { return (cods && cods[v.id]) || {}; })) : ""; if (recP) avisos.push(recP);
    out.vaos.forEach(function (v) { if (cods && cods[v.id] && cods[v.id].marca) { v.cod = cods[v.id].marca; usados[v.cod.toUpperCase()] = 1; } });
    out.vaos.forEach(function (v) {
      var chave = [v.tipo, v.famId, v.tipoId, v.largura, v.altura, v.peitoril].join("|");
      function sigla() { return (v.tipo === "porta" ? "P" : "J") + (nCod[v.tipo] < 10 ? "0" : "") + nCod[v.tipo]; }
      if (!v.cod) { if (!novos[chave]) { do { nCod[v.tipo]++; } while (usados[sigla()]); novos[chave] = sigla(); } v.cod = novos[chave]; }
      /* a mesma marca digitada em duas medidas são duas linhas: uma só diria que as esquadrias são iguais */
      var kq = v.cod + "|" + (cods && cods[v.id] ? cods[v.id].chave : chave), q = quad[kq];
      if (!q) {
        q = quad[kq] = { cod: v.cod, tipo: v.tipo, famId: v.famId, nome: v.nome, largura: v.largura, altura: v.altura, peitoril: v.peitoril, folha: v.folha, material: v.material, dimPadrao: v.dimPadrao, qtd: { novo: 0, existente: 0, demolido: 0 }, ids: [] }; ordQ.push(q);
        if (diferentes[v.cod]) { if (diferentes[v.cod] !== true) avisos.push("A marca " + v.cod + " está em esquadrias de modelo ou medida diferente: confira o campo Marca em Propriedades."); diferentes[v.cod] = true; } else diferentes[v.cod] = 1;
      }
      q.qtd[v.status] = (q.qtd[v.status] || 0) + 1; q.ids.push(v.id); if (!q.material) q.material = v.material;
    });
    var ordemM = CD() && CD().ordemMarca ? CD().ordemMarca : function (a, b) { return a < b ? -1 : a > b ? 1 : 0; };
    out.esquadrias = ordQ.slice().sort(function (a, b) { return a.tipo === b.tipo ? ordemM(a.cod, b.cod) || ordQ.indexOf(a) - ordQ.indexOf(b) : (a.tipo === "porta" ? -1 : 1); });

    /* ---- telhados, forros */
    out.telhados = arr(est.telhados).filter(function (t) { return t && t.ok !== false && arr(t.contorno).length >= 3; }).map(function (t) {
      var st = S.de(t); if (!VIVOS[st]) return null;
      return { id: String(t.id), pts: t.contorno.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }), beiral: num(t.beiral, 0), inclinacao: num(t.inclinacao, 0), area: num(t.area, 0), areaProjecao: num(t.areaProjecao, 0), cumeeira: num(t.cumeeira, 0),
        pBeiral: (function () { var P = arr(t.arestasCalc).map(function (a) { return a && a.beiral && a.beiral.a ? [num(a.beiral.a.x, 0), num(a.beiral.a.z, 0)] : null; }); return P.length >= 3 && P.every(function (q) { return !!q; }) ? P : null; })(),
        espigao: num(t.espigao, 0), rincao: num(t.rincao, 0), nAguas: num(t.nAguas, 0), cotaCumeeira: num(t.cotaCumeeira, 0), cotaApoio: num(t.cotaApoio, 0), madeira: (t.calcMadeira ? { preliminar: !!t.calcMadeira.preliminar, semSolucao: !!t.calcMadeira.semSolucao, sistema: txt(t.calcMadeira.sistema), motivo: txt(arr(t.calcMadeira.motivos)[0]) } : null), tipo: txt(t.tipoTelhado && t.tipoTelhado.rotulo), material: materialTelhado(t), aguas: arr(t.aguasCalc), arestas: arr(t.arestasCalc), status: st };
    }).filter(function (t) { return !!t; });
    out.bordas = arr(est.bordas);
    /* COBERTURA COMPLETA (js/bimcobertura.js, js/bimtelhado.js): platibanda, bordas do beiral (calha, rufo, testeira), calha embutida e rufo de encontro, com a fase e o comprimento do MODELO.
       O corte executivo (js/arqexecutiva.js) e os quadros de rufo e calha leem daqui; nada é calculado por fora do modelo. */
    out.cobertura = { platibandas: [], bordas: [], calhasEmbutidas: [], rufosEncontro: [] };
    function pt2(q) { return [num(q && q.x, 0), num(q && q.z, 0)]; }
    arr(est.platibandas).forEach(function (p) {
      if (!p || p.ok === false) return; var st = S.de(p); if (!VIVOS[st]) return;
      var matPl = []; arr(p.camadas).forEach(function (k) { var mm = txt(k && (k.material || k.rotulo)); if (mm && matPl.indexOf(mm) < 0) matPl.push(mm); });   /* o material da platibanda é o que ela herdou da parede de baixo; sem camadas no modelo, não há material */
      out.cobertura.platibandas.push({ id: String(p.id), telhado: String(p.telhado), status: st, material: matPl.join(" / "), faseCriada: txt(p.faseCriada), base: num(p.base, 0), topo: num(p.topo, 0), espessura: num(p.espessuraEf, num(p.espessura, 0)), comprimento: num(p.comprimento, 0),
        segs: arr(p.segs).map(function (sg) { return { quad: arr(sg.quad).map(pt2), a: pt2(sg.a), b: pt2(sg.b), comprimento: num(sg.comprimento, 0) }; }),
        rufoCapa: p.rufoCapa ? { comprimento: num(p.rufoCapa.comprimento, 0), corteM: isFinite(+p.rufoCapa.corteM) ? +p.rufoCapa.corteM : null, descricao: txt(p.rufoCapa.sinapi && p.rufoCapa.sinapi.descricao) } : null,
        contraRufo: p.contraRufo ? { comprimento: num(p.contraRufo.comprimento, 0), descricao: txt(p.contraRufo.sinapi && p.contraRufo.sinapi.descricao) } : null });
    });
    arr(est.bordas).forEach(function (b) {
      if (!b || b.ok === false) return; var st = S.de(b); if (!VIVOS[st]) return;
      out.cobertura.bordas.push({ id: String(b.id), tipoBorda: txt(b.tipoBorda), telhado: String(b.telhado), status: st, comprimento: num(b.comprimento, 0), area: num(b.area, 0), largura: num(b.larguraEf, 0), altura: num(b.alturaEf, 0),
        segs: arr(b.segs).map(function (sg) { return { a: [num(sg.a && sg.a.x, 0), num(sg.a && sg.a.y, 0), num(sg.a && sg.a.z, 0)], b: [num(sg.b && sg.b.x, 0), num(sg.b && sg.b.y, 0), num(sg.b && sg.b.z, 0)] }; }) });
    });
    arr(est.calhasEmbutidas).forEach(function (k) {
      if (!k || k.ok === false) return; var st = S.de(k); if (!VIVOS[st]) return;
      out.cobertura.calhasEmbutidas.push({ id: String(k.id), telhado: String(k.telhado), status: st, comprimento: num(k.comprimento, 0), largura: num(k.larguraEf, 0), altura: num(k.alturaEf, 0), material: txt(k.material) });
    });
    arr(est.rufosEncontro).forEach(function (r) {
      if (!r || r.ok === false) return; var st = S.de(r); if (!VIVOS[st]) return;
      var somaPc = 0; arr(r.pecasRufo).forEach(function (pc) { somaPc += num(pc && pc.comprimento, 0); });   /* o orçamento lê a soma das peças do rufo (js/bimcobertura.js quantitativo), não comprimentoRufo */
      out.cobertura.rufosEncontro.push({ id: String(r.id), status: st, comprimentoRufo: num(r.comprimentoRufo, 0), comprimentoPecas: somaPc, comprimentoContra: num(r.comprimentoContra, 0), material: txt(r.chapa) });
    });
    out.forros = arr(est.forros).filter(function (f) { return f && f.ok !== false && arr(f.contorno).length >= 3; }).map(function (f) {
      var st = S.de(f); if (!VIVOS[st]) return null;
      return { id: String(f.id), pts: f.contorno.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }), cota: num(f.cota, 0), tipo: txt(f.tipoForro && f.tipoForro.rotulo), tipoId: txt(f.tipoId), area: num(f.area, 0), ambienteId: txt(f.ambienteId), inclinacao: num(f.inclinacao, 0), sanca: f.sanca || null, status: st };
    }).filter(function (f) { return !!f; });

    /* ---- FUNDAÇÕES (bloco, estacas, baldrame), CALHAS e o que a fachada e o corte precisam saber das instalações aparentes */
    out.fundacoes = arr(est.fundacoes).filter(function (f) { return f && f.ok !== false && arr(f.planta).length >= 3; }).map(function (f) {
      var st = S.de(f); if (!VIVOS[st]) return null;
      return { id: String(f.id), tipo: txt(f.tipoFundacao), pts: f.planta.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }), topo: num(f.cotaTopo, 0), base: num(f.cotaFundo, num(f.cotaTopo, 0) - num(f.altura, 0)),
        estacas: arr(f.estacas).map(function (e) { return { x: num(e.x, 0), z: num(e.z, 0) }; }), dEstaca: num(f.diametroEf, num(f.diametro, 0)), ponta: isFinite(+f.cotaPontaEstacas) ? +f.cotaPontaEstacas : null, status: st };
    }).filter(function (f) { return !!f; });
    /* a "cobertura" de uma água (js/bimedit.js cobertura) que o projeto usa como regularização com caimento da laje descoberta: o sentido da água (para onde desce) */
    out.caimentos = arr(est.coberturas).filter(function (cb) { return cb && arr(cb.planos).length === 1; }).map(function (cb) {
      var st = S.de(cb); if (!VIVOS[st]) return null;
      var p = cb.planos[0], sg = num(p.rotX, 0) > 0 ? 1 : -1, alongX = Math.abs(Math.sin(num(p.rotY, 0))) > 0.5;
      return { id: String(cb.id), x0: num(cb.x0, 0), z0: num(cb.z0, 0), x1: num(cb.x1, 0), z1: num(cb.z1, 0), dir: alongX ? [sg, 0] : [0, sg], pct: num(cb.inclinacao, 0), status: st };
    }).filter(function (q) { return !!q; });
    out.calhas = [];
    arr(est.calhasEmbutidas).forEach(function (k) {
      arr(k && k.segs).forEach(function (s) {
        if (arr(s.quad).length >= 3) out.calhas.push({ id: String(k.id), pts: s.quad.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }), base: num(s.yFundo, 0), topo: num(s.yBorda, 0), status: "novo" });
      });
    });
    /* tubos APARENTES na fachada: as descidas e o ladrão do pluvial, o ventilador primário e o alimentador de água (os que sobem fora da parede) */
    out.tubosAparentes = arr(est.instalacoes && est.instalacoes.trechos).filter(function (t) {
      return t && t.p1 && t.p2 && /^(tel-calha|AP-AT-|AF-ALIM-|VE-PRIM-|vprim-|bar-caixa1-(extravasor|limpeza))/.test(String(t.id)) && Math.max(num(t.p1.y, 0), num(t.p2.y, 0)) > 0.05;
    }).map(function (t) { return { id: String(t.id), sistema: txt(t.sistema), dn: num(t.dn, 50), a: [num(t.p1.x, 0), num(t.p1.y, 0), num(t.p1.z, 0)], b: [num(t.p2.x, 0), num(t.p2.y, 0), num(t.p2.z, 0)] }; });

    /* caixas elétricas das instalações (caixa 4×2 e 4×4 da parede) que NÃO coincidem com um dispositivo já lido (a 6 cm): ponto do modelo sem a família do dispositivo */
    arr(est.instalacoes && est.instalacoes.pecas).forEach(function (pc) {
      if (!pc || pc.sistema !== "eletrica" || !/^caixa_4x[24]$/.test(txt(pc.peca))) return;
      var px = num(pc.x, NaN), pz = num(pc.z, NaN); if (!isFinite(px) || !isFinite(pz)) return;
      if (out.eletricos.some(function (e) { return Math.abs(e.x - px) < 0.06 && Math.abs(e.z - pz) < 0.06; })) return;
      var altC = isFinite(+pc.alturaPiso) && pc.alturaPiso !== null ? +pc.alturaPiso : num(pc.y, NaN);
      out.eletricos.push({ id: String(pc.id), famId: "", tipoId: "", tipo: "caixa", nome: txt(pc.peca) === "caixa_4x4" ? "Caixa 4x4" : "Caixa 4x2", x: px, z: pz, alt: isFinite(altC) ? altC : null, rotY: num(pc.rotY, 0), modulos: 1, sub: "", comandos: "", status: "novo", pav: pavDe(pavs, num(pc.y, 0)), origem: "instalacao" });
    });
    /* sancas dos forros (o recuo e a profundidade vêm do forro de drywall): o detalhe 1:10 do luminotécnico só existe quando há sanca */
    out.sancas = arr(est.sancas).filter(function (sa) { return sa && sa.ok; }).map(function (sa) { return { id: String(sa.id), forro: String(sa.forro), recuo: num(sa.recuoEf, num(sa.recuo, 0)), profundidade: num(sa.profundidade, 0), comprimento: num(sa.comprimento, 0), luz: !!sa.luz }; });

    /* ---- terreno */
    var T = est.terreno || {}, dv = arr(T.divisas).filter(function (d) { return d && d.ok !== false && arr(d.contorno).length >= 3; })[0] || null;
    out.terreno = {
      divisa: dv ? { id: String(dv.id), nome: txt(dv.nome), pts: dv.contorno.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }), area: num(dv.area, 0), perimetro: num(dv.perimetro, 0), segmentos: arr(dv.segmentos) } : null,
      subregioes: arr(T.subregioes).filter(function (s) { return s && arr(s.contorno).length >= 3; }).map(function (s) { return { id: String(s.id), nome: txt(s.nome), material: txt(s.material), pts: s.contorno.map(function (q) { return [num(q.x, 0), num(q.z, 0)]; }) }; }),
      /* F1: o TOPOSSÓLIDO (pontos cotados do levantamento) — o corte tira dele o perfil do terreno (talude); sem ele o terreno sai plano e o corte avisa */
      topos: arr(T.topos).filter(function (tp) { return tp && arr(tp.pontos).length >= 3; }).map(function (tp) { return { id: String(tp.id), nome: txt(tp.nome), pontos: tp.pontos.map(function (q) { return { x: num(q.x, 0), z: num(q.z, 0), y: num(q.y, 0) }; }) }; }),
      componentes: arr(T.componentes).map(function (c) { return { id: String(c.id), tipo: txt(c.tipoComp), rotulo: txt(c.rotulo), x: num(c.x, 0), z: num(c.z, 0), altura: num(c.alturaEf || c.altura, 0) }; }),
      norte: T.implantacao && isFinite(+T.implantacao.anguloNorte) ? +T.implantacao.anguloNorte : 0
    };

    /* ---- caixa de tudo (planta) */
    var xs = [], zs = [];
    function add(P) { arr(P).forEach(function (p) { xs.push(p[0]); zs.push(p[1]); }); }
    out.paredes.forEach(function (w) { if (!w.muro) add(w.pts); }); out.lajes.forEach(function (l) { add(l.pts); }); out.telhados.forEach(function (t) { add(t.pts); });
    out.caixa = xs.length ? [Math.min.apply(null, xs), Math.min.apply(null, zs), Math.max.apply(null, xs), Math.max.apply(null, zs)] : [0, 0, 1, 1];
    return out;
  }

  var ArqModelo = { extrair: extrair, caixaSolido: caixaSolido, categoriaFam: categoriaFam, ehMuro: ehMuro, nomeFam: nomeFam, nomeLegivelFam: nomeLegivelFam, pegadaFamilia: pegadaFamilia, DIM_PADRAO: DIM_PADRAO, TOL_PAV: TOL_PAV, TOL_TERREO: TOL_TERREO };
  global.ArqModelo = ArqModelo;
  if (typeof module !== "undefined" && module.exports) module.exports = ArqModelo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
