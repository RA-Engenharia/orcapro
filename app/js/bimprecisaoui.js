/* =====================================================================
 * bimprecisaoui.js — a TELA do desenho de precisão (fase B3 do
 * PLANO-BIM-MODELADOR.md, 08/10/2026). Só com a prévia do modelador
 * (`BimPrevia.modelador()`, `?previa=modelador`); sem ela, o editor fica
 * exatamente como na 1.2.128.
 *
 * Quem faz o quê:
 *   js/bimprecisao.js ... a CONTA (snap, transformações, cotas, ops) — puro;
 *   este arquivo ........ mouse, teclado, marcador, caixa de digitar, cotas
 *                         temporárias, alças e a barra de opções;
 *   js/bim.js ........... só ganchos: entrega o que este arquivo precisa do
 *                         visualizador (cena, câmera, plano de trabalho, editOp)
 *                         em `montar(api)` e chama mover/clique/selecionar.
 * P4 (09/10/2026): as ferramentas da aba Modificar que faltavam (alinhar,
 * deslocamento, aparar, dividir, fixar, similar, corresponder tipo, escala),
 * Geometria (juntas de parede, alternar ordem de união, unir/desunir) e
 * Pintar (pintar, dividir face, remover pintura — a película no 3D), com a
 * barra de opções delas; a conta é do js/bimprecisao.js e do js/bimpintar.js.
 * Nada aqui grava estado próprio: tudo o que muda o modelo vira OP do BimEdit
 * (api.op), e o desfazer/refazer de sempre (Ctrl+Z/Ctrl+Y) volta.
 * O IFC importado nunca é alterado: a seleção só aceita peça do editor.
 * ===================================================================== */
(function (global) {
  "use strict";

  function Pr() { return global.BimPrecisao; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function fmt(v) { return Pr().fmtM(v); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var CHAVE = "orcapro:bim:precisao:v1";   /* só preferência do aparelho (snaps ligados, passo da grade) */
  /* cor do marcador por tipo — tokens do css/app.css (o tema escuro vem junto) */
  var COR = { fim: "var(--verde)", intersecao: "var(--vermelho)", meio: "var(--amarelo)", centro: "var(--aco)", perpendicular: "var(--aco)",
              extensao: "var(--amarelo)", eixo: "var(--aco)", proximo: "var(--texto-fraco)", grade: "var(--texto-fraco)",
              /* snaps completos (14/10/2026) */
              centroide: "var(--aco)", quadrante: "var(--verde)", insercao: "var(--aco)", no: "var(--aco)", aparente: "var(--vermelho)",
              paralelo: "var(--amarelo)", tangente: "var(--verde)", rastreamento: "var(--amarelo)", vertice: "var(--verde)", aresta: "var(--texto-fraco)", face: "var(--texto-fraco)" };
  /* ferramentas desta fase e os passos de cada uma */
  var PASSOS = {
    mover: ["sel", "base", "destino"], copiar: ["sel", "base", "destino"], espelhar: ["sel", "eixo1", "eixo2"],
    girar: ["sel", "centro", "ref", "final"], matriz: ["sel", "base", "destino"], cota: ["p1", "p2", "pos"],
    /* P4 — Modificar, Geometria e Pintar (plano do BIM, fase P4) */
    alinhar: ["linhaRef", "linhaAlvo"], deslocar: ["alvoD"], aparar: ["pecaA", "pecaB"], "aparar-varios": ["linhaRef", "alvoV"],
    dividir: ["pontoDiv"], fixar: ["pecaF"], desafixar: ["pecaF"], similar: ["fonte", "pS1", "pS2"], "corresp-tipo": ["fonte", "alvoT"],
    escala: ["sel", "baseE"], juntas: ["canto"], "alternar-uniao": ["pecaU1", "pecaU2"], "unir-geo": ["pecaU1", "pecaU2"], "desunir-geo": ["pecaU1", "pecaU2"],
    pintar: ["face"], "dividir-face": ["face"], "remover-pintura": ["face"]
  };
  /* os passos que têm PONTO BASE (o ortogonal/incrementos da barra de baixo valem neles) */
  var PASSO_TRACO = { destino: 1, eixo2: 1, p2: 1, ref: 1, final: 1 };
  /* P4: os passos que pedem a PEÇA ou a LINHA clicada (não só um ponto do plano) */
  /* UNIÃO DE CANTO: dos passos P4, os que valem com a PEÇA clicada (a planta também) */
  var PASSO_PECA = { pecaA: 1, pecaB: 1, alvoV: 1, alvoD: 1, pontoDiv: 1, pecaF: 1 };
  var P4 = { linhaRef: 1, linhaAlvo: 1, alvoD: 1, pecaA: 1, pecaB: 1, alvoV: 1, pontoDiv: 1, pecaF: 1, fonte: 1, pS1: 1, pS2: 1, alvoT: 1, baseE: 1, canto: 1, pecaU1: 1, pecaU2: 1, face: 1 };
  var DICA = {
    sel: "Clique no elemento criado no OrçaPRO (Ctrl soma outro; Enter segue).",
    base: "Clique o PONTO BASE.", destino: "Clique o destino — ou digite a distância (Tab: ângulo) e Enter.",
    eixo1: "Clique o 1º ponto do EIXO do espelho.", eixo2: "Clique o 2º ponto do eixo — ou digite o ângulo do eixo e Enter.",
    centro: "Clique o CENTRO do giro.", ref: "Digite o ângulo e Enter — ou clique a direção de referência.", final: "Clique a direção final — ou digite o ângulo e Enter.",
    p1: "clique o 1º ponto.", p2: "Clique o 2º ponto — ou digite o comprimento (Tab: ângulo) e Enter.", pos: "Clique onde passa a linha da cota (Enter: 0,50 m ao lado).",
    /* P4 */
    linhaRef: "Clique a LINHA DE REFERÊNCIA (face, eixo da parede, eixo da grade, eixo do tubo, eixo ou face da peça, ponto de ligação).", linhaAlvo: "Clique a linha da peça que vai encostar na referência (aparelho, caixa, ralo, tubo: o que está ligado acompanha). Esc sai.",
    alvoD: "Clique na parede ou viga, do lado para onde vai o deslocamento (a distância está na barra de opções).",
    pecaA: "Clique o 1º tubo, ou a 1ª parede (ou viga) no trecho que FICA.", pecaB: "Clique a 2ª no trecho que FICA — as duas vão até o canto.",
    alvoV: "Clique cada parede/viga que vai até a referência (o lado clicado fica). Esc termina.",
    pontoDiv: "Clique na parede ou viga onde ela se divide.", pecaF: "Clique na peça.",
    fonte: "Clique na peça de ORIGEM.", pS1: "Clique o 1º ponto da peça nova.", pS2: "Clique o 2º ponto.",
    alvoT: "Clique cada peça que passa a ser do tipo da origem. Esc termina.", baseE: "Clique o PONTO BASE da escala (o fator está na barra de opções).",
    canto: "Clique perto do canto de duas paredes.", pecaU1: "Clique perto do canto de duas paredes, ou na 1ª peça.", pecaU2: "Clique na 2ª peça.",
    face: "Clique na FACE da parede (ou da laje)."
  };
  var ROT_FERR = { mover: "Mover", copiar: "Copiar", espelhar: "Espelhar", girar: "Girar", matriz: "Matriz", cota: "Cota alinhada",
    alinhar: "Alinhar", deslocar: "Deslocamento", aparar: "Aparar/estender para canto", "aparar-varios": "Aparar/estender vários", dividir: "Dividir elemento",
    fixar: "Fixar", desafixar: "Desafixar", similar: "Criar similar", "corresp-tipo": "Igualar tipo", escala: "Escala",
    juntas: "Juntas de parede", "alternar-uniao": "Alternar ordem de união", "unir-geo": "Unir geometria", "desunir-geo": "Desunir geometria",
    pintar: "Pintar", "dividir-face": "Dividir face", "remover-pintura": "Remover pintura" };
  var MODOS_JUNTA = [["topo", "Topo"], ["esquadria", "Meia-esquadria"], ["quadrado", "Esquadrar"]];
  function Pt() { return global.BimPintar || null; }

  var BimPrecisaoUI = {
    /* O BUFFER das duas letras do editor (puro). `buf` = o que já foi digitado, `dt` = ms desde a letra anterior, `k` = a letra, `deOutro` = os pares que são de OUTRO dono
       (BimInstTipos: os padrão e os PERSONALIZADOS do usuário). Quando o par fecha num atalho de outro dono, o editor ESQUECE as letras: sem isso "DE" (deslocamento) seguido
       de "TL" (linha fina) deixava "ET" no buffer e disparava o Estender do editor (revisão R2, achado 9). → { buffer, par, doOutro } */
    parTecla: function (buf, dt, k, deOutro) {
      var b = (dt < 1200 ? String(buf || "") : "") + String(k).toUpperCase(), par = b.slice(-2), dono = !!(deOutro && deOutro[par]);
      return { buffer: dono ? "" : b, par: par, doOutro: dono };
    },
    montar: function (api) {
      var THREE = api.THREE, S = api.S, edit = api.edit;
      var pr = { snapOn: true, tipos: {}, grade: 0.10, sel: [], passo: null, pts: [], copiaEsp: true, copiaGir: false,
                 mat: { tipo: "linear", n: 3, graus: 360 }, ult: null, geo: null, geoExc: "", tecla: "", teclaT: 0, arrasto: null, cotasTmp: [],
                 /* P4: as opções da barra (deslocamento, junta, escala, pintura) e o que a ferramenta já pegou */
                 p4: { desl: 0.15, deslCopia: true, juntaModo: "topo", fator: 2, material: "Pintura acrílica", codigo: "", rev: null, ate: null, de: null, barrado: 1.5, ref: null, a: null, fonte: null, pts: [] } };
      Pr().TIPOS.forEach(function (t) { pr.tipos[t] = true; });
      /* A PRECISÃO É UMA SÓ (14/10/2026): snaps ligados, quais tipos, grade e passo vêm do estado
         único do js/bimbarraopcoes.js (a barra de baixo, js/bimbarrasnaps.js, mostra e muda). Sem ele
         (página sem o modelador), vale a preferência antiga deste aparelho, como antes. */
      function BBO() { var b = global.BimBarraOpcoes; return b && typeof b.precisao === "function" ? b : null; }
      var sairUnico = null;   /* ⚠ antes do 1º lerUnico(): o `var` mais abaixo zeraria a inscrição já feita */
      /* ⚠ LIDO A CADA PONTO, não só na montagem: o visualizador monta ANTES do js/bimbarraopcoes.js
         terminar de carregar (os dois vêm no mesmo grupo) — lendo uma vez só, o 3D ficava com a
         preferência antiga e o tipo desligado na barra de baixo continuava pegando (a e2e pegou) */
      function lerUnico() {
        var b = BBO(); if (!b) return false;
        var p = b.precisao(); pr.snapOn = !!p.snap;
        Pr().TIPOS.forEach(function (t) { pr.tipos[t] = p.tipos[t] !== false; });
        pr.tipos.grade = !!p.grade && p.tipos.grade !== false; pr.grade = +p.passo;
        ouvirUnico();
        return true;
      }
      if (!lerUnico()) { try { var g0 = JSON.parse(global.localStorage.getItem(CHAVE) || "null"); if (g0) { if (g0.tipos) Object.keys(g0.tipos).forEach(function (k) { if (k in pr.tipos) pr.tipos[k] = !!g0.tipos[k]; }); if (g0.grade >= 0) pr.grade = +g0.grade; if (g0.snapOn === false) pr.snapOn = false; } } catch (eL) {} }
      function guardarPref() {
        var b = BBO();
        if (b) {
          var pat = { snap: pr.snapOn, tipos: pr.tipos, grade: !!pr.tipos.grade && pr.grade > 0 };
          if (pr.grade > 0) pat.passo = pr.grade;   /* passo 0 = grade desligada (o passo de antes fica) */
          b.precisaoMudar(pat); lerUnico(); return;
        }
        try { global.localStorage.setItem(CHAVE, JSON.stringify({ tipos: pr.tipos, grade: pr.grade, snapOn: pr.snapOn })); } catch (eG) {}
      }
      /* a barra de baixo (ou F3/F8, ou outra tela) mudou a precisão: o desenho acompanha na hora.
         Visualizador desmontado (S.alive false) sai da lista — não fica ouvinte de tela morta. */
      function ouvirUnico() {
        if (sairUnico || !BBO() || !BBO().assinar) return;
        try {
          sairUnico = BBO().assinar(function () {
            if (S.alive === false) { sairUnico(); return; }
            lerUnico(); pr.geo = null;
            if (painel.style.display === "block") pintarPainel();
            if (!pr.snapOn) { try { api.marcaEsconder(); limparGrupo(grp); } catch (eM) {} }
          });
        } catch (eA) { sairUnico = null; }
      }
      function ativo() { return previa() && edit.on && S.alive !== false; }
      function host() { return api.host(); }
      function cam() { return api.camera(); }
      function V3(p, y) { return new THREE.Vector3(p.x, y == null ? edit.base : y, p.z); }
      function hint(t) { if (api.hint) api.hint(t); }
      function CR() { return global.BimCotaRapida || null; }
      function nid(pre) { return pre + (++edit.seq); }
      function estado() { return edit.estado || (global.BimEdit ? global.BimEdit.aplicar(edit.ops) : { caixas: [] }); }
      function ferramenta() { return PASSOS[edit.sub] ? edit.sub : null; }

      /* ------------------------------------------------------- DOM */
      function el(tag, cls, html) { var d = document.createElement(tag); if (cls) d.className = cls; if (html != null) d.innerHTML = html; return d; }
      var caixa = el("div", "bp-digita");
      caixa.setAttribute("data-bp", "digita");
      caixa.innerHTML = '<span class="bp-vivo" data-bp="vivo"></span>' +
        '<label data-bp="l-comp">Comprimento <input data-bp="comp" inputmode="decimal" autocomplete="off" aria-label="Comprimento em metros"></label>' +
        '<label data-bp="l-ang">Ângulo <input data-bp="ang" inputmode="decimal" autocomplete="off" aria-label="Ângulo em graus"></label>';
      var opcoes = el("div", "bp-opcoes"); opcoes.setAttribute("data-bp", "opcoes");
      var painel = el("div", "bp-snaps"); painel.setAttribute("data-bp", "snaps");
      var camadaDom = el("div", "bp-camada"); camadaDom.setAttribute("data-bp", "camada");
      function pendurar() {
        var h = host(); if (!h) return;
        [caixa, painel, camadaDom].forEach(function (d) { if (d.parentNode !== h) h.appendChild(d); });
        /* PLANTA (js/bimbarraopcoes.js): as opções de Mover/Copiar/Girar… entram na barra de opções
           sob a fita (vale na planta e no 3D); sem a barra, flutuam sobre o 3D como antes */
        var sl = (global.BimBarraOpcoes && global.BimBarraOpcoes.substituiPainel && global.BimBarraOpcoes.substituiPainel()) ? global.BimBarraOpcoes.slot() : null;
        var alvoOp = sl || h; if (opcoes.parentNode !== alvoOp) alvoOp.appendChild(opcoes);
      }
      /* ⚠ só pendura na tela quando a prévia está em uso (pendurar() no 1º uso): sem
         a prévia o palco do BIM fica com os mesmos filhos da 1.2.128 */
      var inComp = caixa.querySelector('[data-bp="comp"]'), inAng = caixa.querySelector('[data-bp="ang"]');

      /* ------------------------------------------------ 3D auxiliar */
      var grp = new THREE.Group(); grp.name = "precisao-aux"; grp.renderOrder = 997; api.scene.add(grp);
      var cotasGrp = new THREE.Group(); cotasGrp.name = "precisao-cotas"; api.scene.add(cotasGrp);
      var selGrp = new THREE.Group(); selGrp.name = "precisao-selecao"; api.scene.add(selGrp);
      var pintGrp = new THREE.Group(); pintGrp.name = "p4-pinturas"; api.scene.add(pintGrp);   /* P4: o material pintado nas faces */
      var pisoGrp = new THREE.Group(); pisoGrp.name = "acab-pisos"; api.scene.add(pisoGrp);   /* ACABAMENTO VISUAL: o piso de cada ambiente (acabPiso) */
      var matSelLinha = new THREE.LineBasicMaterial({ color: 0x2effa0, depthTest: false, transparent: true, opacity: 0.95 });
      var matLinha = new THREE.LineBasicMaterial({ color: 0x2fbf71, depthTest: false, transparent: true, opacity: 0.95 });
      var matGuia = new THREE.LineDashedMaterial({ color: 0xd99a1e, depthTest: false, dashSize: 0.15, gapSize: 0.1, transparent: true, opacity: 0.9 });
      var matFant = new THREE.LineBasicMaterial({ color: 0x3fb5e5, depthTest: false, transparent: true, opacity: 0.95 });
      var matCota = new THREE.LineBasicMaterial({ color: 0x1f6fb2, depthTest: false });
      var matTmp = new THREE.LineDashedMaterial({ color: 0x1f6fb2, depthTest: false, dashSize: 0.1, gapSize: 0.06, transparent: true, opacity: 0.85 });
      var realGrp = new THREE.Group(); realGrp.name = "pintar-realce"; api.scene.add(realGrp);   /* PINTAR: o que o clique (ou a bola solta) vai cobrir */
      var matReal = new THREE.MeshBasicMaterial({ color: 0x2effa0, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
      var real = { chave: "", st: null, ctx: null, previa: null }, etq = el("div", "bp-alvo"); etq.setAttribute("data-bp", "alvo"); etq.style.display = "none";
      function limparGrupo(g) { g.children.slice().forEach(function (o) { g.remove(o); if (o.geometry && !(o.geometry.userData && o.geometry.userData._guardada)) o.geometry.dispose(); if (o.material && o.material.map && !(o.material.userData && o.material.userData.acab)) { o.material.map.dispose(); o.material.dispose(); } }); }   /* o material de acabamento é compartilhado (cache do viewer): não se descarta aqui */
      function segs(lista, mat, y) {
        if (!lista.length) return null;
        var pts = []; lista.forEach(function (s) { pts.push(V3(s[0], y), V3(s[1], y)); });
        var ls = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), mat);
        if (mat.isLineDashedMaterial) ls.computeLineDistances();
        ls.renderOrder = 998; ls.frustumCulled = false; return ls;
      }

      /* ------------------------------------------- VÍNCULOS (js/bimvinculos.js + js/bimvinculosui.js)
         Mover (arrastar, ferramenta, cota temporária) e esticar pela alça levam junto o que está amarrado:
         a op passa pelo motor e sai a mesma (nada amarrado, botão desligado ou Alt segurado) ou UM lote.
         Na prévia, as que acompanham aparecem em laranja. */
      var matVinc = new THREE.LineBasicMaterial({ color: 0xf59e0b, depthTest: false, transparent: true, opacity: 0.95 });
      function VUI() { return global.BimVinculosUI || null; }
      /* grava a op com os vínculos e fala o resultado (barra de estado + balão) → o resultado do motor (ou null) */
      function gravarOp(op, msg, ev, extra, avisos) {
        var V = VUI(), g = (V && op) ? V.gravar(estado(), op, { evento: ev, novoId: nid, semInst: !!(extra && extra.length) }) : { op: op, res: null };
        api.op(extra && extra.length ? Pr().juntarOps(g.op, extra) : g.op);   /* F2: as ops dos tubos entram no MESMO lote (um Ctrl+Z) */
        if (V && op) V.falar(g.res, (msg || "") + (g.sozinho ? " (Alt: só esta peça)" : ""), hint); else if (msg) hint(msg + " (Ctrl+Z desfaz).");
        if (avisos && avisos.length) hint((msg || "") + " · " + avisos.join(" ") + " (Ctrl+Z desfaz tudo).");
        return g.res;
      }
      /* F2 (noite de 01/12/2026, js/hidtransformar.js): tubo, peça e registro SELECIONADOS (a seleção do BIM, não só o que o desenho de precisão guarda)
         andam, giram, espelham e se copiam junto com a seleção. Sem o motor ou sem instalação selecionada, tudo sai como sempre saiu. */
      function instSel() {
        var H = global.HidTransformar; if (!H || !H.idsInstalacao) return [];
        var uids = []; try { uids = (global.BIM && global.BIM.selecao ? global.BIM.selecao().uids : []) || []; } catch (eU) { uids = []; }
        return uids.length ? H.idsInstalacao(estado(), uids) : [];
      }
      function exInst() { var i = instSel(), h = []; try { h = global.BIM && global.BIM.editarOps ? global.BIM.editarOps() : []; } catch (eH) { h = []; } return i.length ? { inst: i, avaliarFam: api.avaliar, ops: h } : null; }
      /* o resultado de opTransformarInst/opMatrizInst → grava (passando pelos vínculos) e fala os avisos */
      function gravarR(r, msg, ev) { return gravarOp(r.principal !== undefined ? r.principal : r.op, msg, ev, r.extra, r.avisos); }
      /* UNIÃO DE CANTO (20/10/2026, js/bimfechar.js): a ponta que ficou solta a até max(meia espessura da outra + 1 cm, o raio do snap)
         de outra ponta, da face ou do eixo de outra parede encaixa no encontro dos eixos (L) ou na face (T). Alt = só como soltou;
         parede com "Unir nos cantos = Não", par desunido e ponta desligada não encaixam (o motor respeita). → { x, z, nota } */
      function encaixarPonta(id, ponta, p, ev) {
        var F = global.BimFechar;
        if (!F || !F.encaixar || typeof ponta !== "string" || (ev && ev.altKey)) return { x: p.x, z: p.z, nota: "" };
        var raio = 0.15; try { if (ev && isFinite(ev.clientX)) raio = tolM(ev); } catch (eR) {}
        var r = null; try { r = F.encaixar(estado(), id, ponta, { x: p.x, z: p.z }, { raio: raio }); } catch (eE) { r = null; }
        if (!r) return { x: p.x, z: p.z, nota: "" };
        return { x: r.x, z: r.z, nota: r.dist > 0.002 ? " — encaixou no canto (" + (r.tipo === "T" ? "face da outra parede" : "encontro dos eixos") + ")" : "" };
      }
      /* a prévia das que acompanham: linhas laranja (parede = contorno em planta; barra = a linha 3D) */
      function previaVinc(st, op, e, excluir) {
        var V = VUI(); if (!V) return null;
        var res = V.previa(st, op, e); if (!res) return null;
        var ar = [], ls3 = [];
        V.linhas(res, excluir).forEach(function (l) {
          if (l.k === "parede") V.contorno(l).forEach(function (s) { ar.push(s); });
          else ls3.push(new THREE.Vector3(l.a[0], l.a[1], l.a[2]), new THREE.Vector3(l.b[0], l.b[1], l.b[2]));
        });
        var lf = segs(ar, matVinc, edit.base + 0.035); if (lf) grp.add(lf);
        if (ls3.length) { var g3 = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ls3), matVinc); g3.renderOrder = 998; g3.frustumCulled = false; grp.add(g3); }
        return res;
      }

      /* ------------------------------------------- PONTO COM SNAP */
      function geometria() {
        /* só a peça cuja ALÇA está sendo arrastada sai do snap (senão a ponta agarra nela mesma e não anda);
           no copiar/mover/girar o ponto base costuma ser a ponta da própria peça selecionada */
        var exc = (pr.arrasto ? [pr.arrasto.id] : []).join("|");
        /* os EIXOS da grade entram no encaixe de quem os pede (fundação, pilar — js/bimbarraopcoes.js querEixos):
           a sapata clicada perto do cruzamento 1×A nasce nele (14/10/2026) */
        var eix = !pr.arrasto && !!(BBO() && BBO().querEixos && BBO().querEixos(edit.sub)), chave = exc + "|" + (eix ? "E" : "");
        if (!pr.geo || pr.geoExc !== chave) { pr.geo = Pr().geometria(estado(), { excluir: exc ? exc.split("|") : [], avaliar: api.avaliar, eixos: eix }); pr.geoExc = chave; }
        return pr.geo;
      }
      /* tolerância do snap em METROS: o raio em pixels (14 no mouse, 30 no dedo) medido no plano de trabalho */
      function tolM(e) {
        var a = api.planoPonto(e.clientX, e.clientY), b = api.planoPonto(e.clientX + api.raio(e), e.clientY);
        return a && b ? Math.max(0.005, Math.min(2, a.distanceTo(b))) : 0.2;
      }
      function baseAtual() {
        var f = ferramenta();
        if (!f) return (edit.p1 && /^(parede|viga|laje|cobertura)$/.test(edit.sub)) ? { x: edit.p1.x, z: edit.p1.z } : null;
        if ((pr.passo === "destino" || pr.passo === "eixo2" || pr.passo === "p2") && pr.pts[0]) return pr.pts[0];
        if ((pr.passo === "ref" || pr.passo === "final") && pr.pts[0]) return pr.pts[0];
        return null;
      }
      function pontoSnap(e, hit) {
        var pl = api.planoPonto(e.clientX, e.clientY); if (!pl) return null;
        lerUnico();   /* a precisão única (barra de baixo) do momento */
        var cur = { x: pl.x, z: pl.z }, ref = baseAtual(), tol = tolM(e), sn = null, malha = false;
        /* SNAPS COMPLETOS (14/10/2026): as linhas de referência do PARALELO e os pontos do RASTREAMENTO que o cursor
           adquiriu (parando ~0,5 s), com as guias nos incrementos do Orto */
        var incs = [90]; try { incs = BBO() ? BBO().precisao().inc : [90]; } catch (eI) {}
        /* FUNDAÇÃO e PILAR: o cruzamento de eixos e o centro da peça existente vêm primeiro (js/bimprecisao.js escolherCentro) */
        var cSub = !!(Pr().CENTRO_SUB && Pr().CENTRO_SUB[edit.sub]);
        var lista = [], cic = null;
        if (pr.snapOn) {
          lista = Pr().snapTodos(cur, geometria(), { tol: tol, tipos: pr.tipos, ref: ref, grade: pr.tipos.grade ? pr.grade : 0, paralelos: pr.par, adquiridos: pr.adq, incs: incs, prefereCentro: cSub });
          /* FACE da peça CRIADA aqui (23/10/2026): o ponto onde o raio do cursor toca a face — com a cota dele. Só ligada no menu (nasce
             desligada: tira o clique do plano de trabalho); vale mais que "próximo" e grade, menos que ponto notável e linha de construção */
          if (pr.tipos.face && hit && hit.object && hit.object.userData && hit.object.userData.mid === "edit" && hit.point) {
            var fc = { p: { x: Math.round(hit.point.x * 10000) / 10000, z: Math.round(hit.point.z * 10000) / 10000 }, tipo: "face", y: Math.round(hit.point.y * 10000) / 10000, d: 0, obj: hit.object }, ix = lista.length;
            for (var li = 0; li < lista.length; li++) if (Pr().CLASSE[lista[li].sub || lista[li].tipo] >= 3) { ix = li; break; }
            lista.splice(ix, 0, fc);
          }
          /* TAB (23/10/2026): dois encaixes concorrem no mesmo lugar — o Tab percorre a lista; o escolhido vale para o marcador E para o clique */
          cic = Pr().escolherCiclo(pr.ciclo, lista, { x: e.clientX, y: e.clientY }, false);
          sn = cic.sn;
        }
        /* o canto do IFC importado (malha) entra quando aqui não há PONTO notável:
           desenhar a parede nova sobre a planta do projeto continua agarrando */
        if (pr.snapOn && (!sn || Pr().CLASSE[sn.sub || sn.tipo] > 0) && hit && hit.object && hit.object.userData && hit.object.userData.mid !== "edit") {
          var ms = api.snapMalha(e, hit);
          /* o tipo da MALHA (vértice, aresta, meio, interseção, centro) desligado no menu não pega */
          if (ms && ms.tipo && pr.tipos[ms.tipo] !== false) { sn = { p: { x: ms.p.x, z: ms.p.z }, tipo: ms.tipo, malha: true, obj: ms.obj, seg: ms.seg }; malha = true; }
          /* FACE (desligada de fábrica): o ponto na face do modelo importado */
          else if (pr.tipos.face && !sn && hit.point) { sn = { p: { x: hit.point.x, z: hit.point.z }, tipo: "face", malha: true, obj: hit.object }; malha = true; }
        }
        var p = sn ? { x: sn.p.x, z: sn.p.z } : cur;
        /* TRAVA POR TECLAS (29/10/2026): Ctrl = horizontal/vertical; Ctrl+Shift = múltiplo de 45°; só Shift = orto de sempre.
           Vale com o Snap ligado ou desligado: a DIREÇÃO sai do cursor e o snap só ajusta o comprimento ao longo dela. Só há
           trava onde há ponto base (ref) — Ctrl fora de um passo de desenho continua sendo seleção múltipla. */
        var trv = ref && CR() ? CR().travaAngulo(ref, cur, CR().dasTeclas(e)) : null;
        pr.travaRot = trv ? trv.rotulo : null;
        if (trv && trv.tipo !== "orto") {
          if (e) e._semAjuste = true;   /* o Orto/incrementos da barra de baixo não desfazem a trava das teclas (js/bim.js editAjustarPonto) */
          var ux = trv.p.x - ref.x, uz = trv.p.z - ref.z, uL = Math.sqrt(ux * ux + uz * uz);
          if (uL > 1e-9 && sn && !malha) { var lg = ((p.x - ref.x) * ux + (p.z - ref.z) * uz) / uL; p = { x: ref.x + ux / uL * lg, z: ref.z + uz / uL * lg }; }
          else p = trv.p;
          if (sn && !malha) sn = { p: p, tipo: sn.tipo === "grade" ? "grade" : null };
        }
        else if ((e.shiftKey || (trv && trv.tipo === "orto")) && ref) { p = Pr().orto(ref, p); if (sn && !malha) sn = { p: p, tipo: sn.tipo === "grade" ? "grade" : null }; }
        /* A PRECISÃO ÚNICA (14/10/2026): o 2º ponto das ferramentas daqui (destino do mover/copiar/
           matriz, eixo do espelho, direção do girar, 2º ponto da cota) anda no ORTOGONAL e nos
           incrementos da barra de baixo — o mesmo da parede. Ponto notável ganha da trava. */
        else if (ref && ferramenta() && PASSO_TRACO[pr.passo] && BBO() && BBO().travar) {
          var aj = BBO().travar(ref, (!sn || sn.tipo === "grade") ? cur : p, { tipoSnap: sn ? sn.tipo : null });
          if (aj.travado) { p = aj.p; sn = sn && sn.tipo === "grade" ? { p: p, tipo: "grade" } : null; malha = false; }
        }
        return { p: p, sn: sn, malha: malha, tol: tol, cur: cur, lista: lista, tabIdx: cic ? cic.idx : 0, tabN: cic ? cic.n : 0, y: sn && sn.y != null && isFinite(sn.y) ? sn.y : null };
      }
      /* ------------------------- SNAPS COMPLETOS: o que o cursor ADQUIRE e o meio entre 2 pontos (14/10/2026)
       * Parar o cursor ~0,5 s em cima de um PONTO notável (extremidade, meio, centro...) o adquire para o
       * RASTREAMENTO (as guias saem dele; parar de novo solta); em cima de uma ARESTA ("mais próximo") a
       * adquire para o PARALELO. Até 5 pontos; uma linha. Trocar de ferramenta limpa. */
      pr.adq = []; pr.par = []; pr.adqCand = null; pr.m2p = null; pr.ciclo = {}; pr.ult = null; pr.ultE = null;
      var adqGrp = new THREE.Group(); adqGrp.name = "precisao-adquiridos"; api.scene.add(adqGrp);
      function chaveP(p) { return Math.round(p.x * 1000) + ":" + Math.round(p.z * 1000); }
      function desenharAdquiridos() {
        limparGrupo(adqGrp);
        var ls = [], k = 0.12;
        pr.adq.forEach(function (q) { ls.push([{ x: q.x - k, z: q.z }, { x: q.x + k, z: q.z }], [{ x: q.x, z: q.z - k }, { x: q.x, z: q.z + k }]); });
        pr.par.forEach(function (sg) { ls.push([sg.a, sg.b]); });
        var l = segs(ls, matGuia, edit.base + 0.015); if (l) adqGrp.add(l);
      }
      function limparAdquiridos() { pr.adq = []; pr.par = []; if (pr.adqCand && pr.adqCand.t) clearTimeout(pr.adqCand.t); pr.adqCand = null; limparGrupo(adqGrp); }
      function adquirir(sp) {
        var sn = sp && sp.sn;
        function solta() { if (pr.adqCand && pr.adqCand.t) clearTimeout(pr.adqCand.t); pr.adqCand = null; }
        /* escolhendo a LINHA do Alinhar/Aparar não há traço para guiar: o recado "Linha de referência adquirida" apagava a resposta do
           Alinhar (recusado por quê, o que não acompanhou) meio segundo depois do clique (24/12/2026) */
        if (!sp || sp.malha || pr.passo === "linhaRef" || pr.passo === "linhaAlvo") { solta(); return; }
        var ponto = !!(sn && sn.tipo && Pr().CLASSE[sn.sub || sn.tipo] === 0), linha = null;
        /* a LINHA sob o cursor (a aresta mais perto, dentro da tolerância) — mesmo que o snap que ganhou seja
           um prolongamento que passa por ali: perto da ponta de uma viga as guias da ponta cobrem a aresta */
        if (!ponto && sp.cur) {
          var dmin = Infinity; (geometria().segs || []).forEach(function (sg) { if (sg.k === "desenho") return; var d = Pr().distPontoSeg(sp.cur, sg.a, sg.b); if (d <= sp.tol && d < dmin) { dmin = d; linha = sg; } });
        }
        if (!ponto && !linha) { solta(); return; }
        sn = sn || { tipo: "proximo" };
        var k = ponto ? "p" + chaveP(sp.p) : "s" + chaveP(linha.a) + chaveP(linha.b);
        if (pr.adqCand && pr.adqCand.k === k) return;   /* o mesmo: o relógio já está correndo */
        solta();
        var cand = { k: k, p: { x: sp.p.x, z: sp.p.z }, seg: ponto ? null : linha };
        cand.t = setTimeout(function () {
          if (!pr.adqCand || pr.adqCand.k !== k || S.alive === false) return;
          pr.adqCand = null;
          if (cand.seg) { if (pr.tipos.paralelo) { pr.par = [cand.seg]; hint("Linha de referência adquirida: o traço fica paralelo a ela quando você passa pela direção dela."); } }
          else if (pr.tipos.rastreamento) {
            var i = -1; pr.adq.forEach(function (q, j) { if (chaveP(q) === chaveP(cand.p)) i = j; });
            if (i >= 0) pr.adq.splice(i, 1); else { pr.adq.push(cand.p); if (pr.adq.length > 5) pr.adq.shift(); }
            hint(i >= 0 ? "Ponto solto do rastreamento." : "Ponto adquirido: as guias (horizontal, vertical e nos ângulos do Orto) saem dele.");
          }
          desenharAdquiridos();
        }, 500);
        pr.adqCand = cand;
      }
      /* MEIO ENTRE 2 PONTOS: true = o 1º ponto foi guardado (o clique acaba aqui); ponto = o meio; null = modo desligado */
      function m2pPonto(p) {
        if (!pr.m2p) return null;
        pr.m2p.pts.push({ x: p.x, z: p.z });
        if (pr.m2p.pts.length < 2) { hint("Meio entre 2 pontos: agora o 2º ponto."); return true; }
        var m = Pr().meio2p(pr.m2p.pts[0], pr.m2p.pts[1]); pr.m2p = null;
        hint("Meio entre 2 pontos: " + fmt(m.x) + " ; " + fmt(m.z) + ".");
        return m;
      }
      function mostrarMarca(sp) {
        limparGrupo(grp);
        if (!sp || !sp.sn || !sp.sn.tipo) { api.marcaEsconder(); return; }
        if (sp.malha) { api.marca({ p: V3(sp.p), tipo: sp.sn.tipo, obj: sp.sn.obj, seg: sp.sn.seg }); return; }
        /* o nome do encaixe + a cota da peça (prolongamento, face) + o Tab quando há mais de um candidato */
        var extra = []; if (sp.y != null) extra.push("cota " + fmt(sp.y) + " m"); if (sp.tabN > 1) extra.push("Tab " + (sp.tabIdx + 1) + "/" + sp.tabN);
        api.marca({ p: V3(sp.p, sp.y), tipo: sp.sn.tipo, editor: true, cor: COR[sp.sn.tipo], extra: extra.join(" · ") });
        var gs = (sp.sn.guias || []).map(function (g) { return [g.a, g.b]; });
        var l = segs(gs, matGuia, sp.y != null ? sp.y + 0.01 : edit.base + 0.01); if (l) grp.add(l);
      }

      /* ------------------------------------------- caixa de digitar */
      function campos() {
        var f = ferramenta(), so = null;
        if (f === "girar" || f === "espelhar") so = "ang";
        if (!f && (edit.sub === "laje" || edit.sub === "cobertura")) so = "ret";
        return so;
      }
      function caixaPos(x, y) {
        var hr = host().getBoundingClientRect();
        caixa.style.left = (x - hr.left + 18) + "px"; caixa.style.top = (y - hr.top + 14) + "px";
      }
      function caixaMostrar(e, base, p) {
        var so = campos(), digitando = caixa.contains(document.activeElement);
        caixa.querySelector('[data-bp="l-ang"]').style.display = so === "ret" ? "none" : "";
        caixa.querySelector('[data-bp="l-comp"]').style.display = so === "ang" ? "none" : "";
        caixa.querySelector('[data-bp="l-comp"]').firstChild.nodeValue = so === "ret" ? "Largura x profundidade " : "Comprimento ";
        var da = Pr().distAng(base, p), viv = caixa.querySelector('[data-bp="vivo"]');
        if (so === "ret") viv.textContent = fmt(Math.abs(p.x - base.x)) + " × " + fmt(Math.abs(p.z - base.z)) + " m";
        else if (ferramenta() === "girar" && pr.passo === "final" && pr.pts[1]) viv.textContent = fmt(angRel(pr.pts[0], pr.pts[1], p)) + "°";
        else viv.textContent = fmt(da.dist) + " m · " + fmt(da.graus) + "°" + (pr.travaRot ? " · " + pr.travaRot : "");
        caixa.style.display = "flex";
        if (!digitando && e) caixaPos(e.clientX, e.clientY);
        pr.ultBase = base; pr.ultP = p;
      }
      function caixaEsconder() { caixa.style.display = "none"; inComp.value = ""; inAng.value = ""; if (caixa.contains(document.activeElement)) document.activeElement.blur(); }
      function angRel(c, a, b) { var g = Pr().distAng(c, b).graus - Pr().distAng(c, a).graus; if (g > 180) g -= 360; if (g <= -180) g += 360; return g; }
      /* Enter na caixa: o ponto vem do que foi digitado; o que ficou vazio vem do cursor */
      function confirmarDigitado() {
        var base = pr.ultBase || baseAtual(), p = pr.ultP; if (!base) return false;
        var so = campos(), f = ferramenta();
        if (so === "ret") {
          var r = Pr().lerRetangulo(inComp.value); if (!r) { hint("Digite largura x profundidade, por exemplo 4x3."); return false; }
          var sx = p && p.x < base.x ? -1 : 1, sz = p && p.z < base.z ? -1 : 1;
          api.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, V3({ x: base.x + sx * r.a, z: base.z + sz * r.b }));
          caixaEsconder(); return true;
        }
        var daCur = p ? Pr().distAng(base, p) : { dist: 0, graus: 0 };
        var d = inComp.value.trim() ? Pr().lerNumero(inComp.value) : daCur.dist, g = inAng.value.trim() ? Pr().lerAngulo(inAng.value) : null;
        if (d == null || !(d >= 0)) { hint("Comprimento inválido — use metros (2,50) ou 250 cm."); return false; }
        if (inAng.value.trim() && g == null) { hint("Ângulo inválido — use graus (30 ou −45)."); return false; }
        if (f === "girar") {
          if (g == null) { hint("Digite o ângulo do giro e Enter."); return false; }
          girarCom(g); caixaEsconder(); return true;
        }
        if (g == null) g = daCur.graus;
        var q = Pr().pontoPor(base, d, g);
        caixaEsconder();
        /* TUBO COM TRAVA no 3D (25/12/2026): o comprimento digitado anda na direção TRAVADA, inclusive em pé — antes o ponto saía sempre no plano */
        if (!f && edit.sub === "inst" && edit.p1 && edit._travaR && global.BimInstUI && global.BimInstUI.travaAtiva && global.BimInstUI.travaAtiva()) {
          var R = edit._travaR, vx = R.p.x - R.p1.x, vy = R.p.y - R.p1.y, vz = R.p.z - R.p1.z, L = Math.sqrt(vx * vx + vy * vy + vz * vz);
          if (L > 1e-4 && d > 0.01) { api.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, V3({ x: edit.p1.x + vx / L * d, z: edit.p1.z + vz / L * d }, edit.p1.y + vy / L * d)); return true; }
        }
        if (!f && edit.sub === "inst" && edit.p1 && global.HidParede && global.HidParede.ativo()) {
          var dp = global.HidParede.direcao();
          if (dp && d > 0.01 && !inAng.value.trim()) { api.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, V3({ x: edit.p1.x + dp.x * d, z: edit.p1.z + dp.z * d }, edit.p1.y + dp.y * d)); return true; }
        }
        if (f) { passoComPonto(q); return true; }
        if (!(d > 0.01)) return false;
        if (edit.sub === "parede") api.concluirParede(V3(q));
        else api.clique({ clientX: 0, clientY: 0, shiftKey: false }, null, V3(q));
        return true;
      }
      /* ⚠ a caixinha fica a 18 px do cursor e recebe o mouse: num movimento rápido para baixo e para a direita o cursor caía DENTRO dela, o
         canvas deixava de receber o movimento e a prévia congelava no meio do caminho (24/12/2026, visto na prévia da parede). Sem ninguém
         digitando nela, o movimento segue para a prévia — que a empurra para o lado do cursor de novo. */
      caixa.addEventListener("pointermove", function (e) { if (!caixa.contains(document.activeElement)) self.mover(e); });
      caixa.addEventListener("keydown", function (e) {
        e.stopPropagation();   /* não aciona os atalhos do visualizador (WASD do voo, G da grade) */
        if (e.key === "Tab") { e.preventDefault(); var vis = [inComp, inAng].filter(function (i) { return i.parentNode.style.display !== "none"; }); if (vis.length > 1) (document.activeElement === vis[0] ? vis[1] : vis[0]).focus(); return; }
        if (e.key === "Enter") { e.preventDefault(); confirmarDigitado(); return; }
        if (e.key === "Escape") { e.preventDefault(); caixaEsconder(); cancelarPasso(); }
      });

      /* ------------------------------------------- barra de opções */
      /* PINTAR (27/10/2026, js/bimpintarcat.js): o material sai do seletor fino (grupos, pesquisa, recentes); escolher grava o nome e a composição */
      (function () {
        var PC = global.BimPintarCat; if (!PC) return;
        try { PC.registrar(); } catch (eP) {}
        PC.host = { escolher: function (t, rev) {
          pr.p4.material = t.material; pr.p4.codigo = t.codigo || ""; pr.p4.rev = rev || t.rev || null; pintarOpcoes(); real.chave = "";
          hint("Pintar: " + t.material + (t.codigo ? " (composição " + t.codigo + ")" : t.aOrcar ? " (a orçar)" : "") + " — clique na face.");
        } };
      })();
      function pintarOpcoes() {
        var f = ferramenta();
        if (!ativo() || !f) { opcoes.style.display = "none"; return; }
        pendurar();
        var h = '<b>' + esc(ROT_FERR[f]) + '</b>';
        if (f === "espelhar") h += '<label><input type="checkbox" data-bpo="copiaEsp"' + (pr.copiaEsp ? " checked" : "") + '> Manter o original</label>';
        if (f === "girar") h += '<label><input type="checkbox" data-bpo="copiaGir"' + (pr.copiaGir ? " checked" : "") + '> Copiar</label>';
        if (f === "matriz") {
          h += '<label>Tipo <select data-bpo="tipo"><option value="linear"' + (pr.mat.tipo === "linear" ? " selected" : "") + '>Linear</option><option value="polar"' + (pr.mat.tipo === "polar" ? " selected" : "") + '>Polar</option></select></label>' +
               '<label>Itens <input data-bpo="n" type="number" min="2" max="200" step="1" value="' + pr.mat.n + '"></label>' +
               (pr.mat.tipo === "polar" ? '<label>Ângulo total <input data-bpo="graus" inputmode="decimal" value="' + String(pr.mat.graus).replace(".", ",") + '">°</label>' : '');
        }
        /* P4 — a barra de opções das ferramentas novas */
        var q = pr.p4;
        if (f === "deslocar") h += '<label>Distância <input data-bpo="desl" inputmode="decimal" value="' + esc(fmt(q.desl)) + '"> m</label><label><input type="checkbox" data-bpo="deslCopia"' + (q.deslCopia ? " checked" : "") + '> Copiar</label>';
        if (f === "juntas") h += '<label>Junta <select data-bpo="juntaModo">' + MODOS_JUNTA.map(function (m) { return '<option value="' + m[0] + '"' + (q.juntaModo === m[0] ? " selected" : "") + '>' + m[1] + '</option>'; }).join("") + '</select></label>';
        if (f === "escala") h += '<label>Fator <input data-bpo="fator" inputmode="decimal" value="' + esc(String(q.fator).replace(".", ",")) + '"></label>';
        if (f === "pintar") {
          var mats = Pt() ? Pt().MATERIAIS : [], tem = mats.some(function (m) { return m.rotulo === q.material; }), PCt = global.BimPintarCat, itP = PCt ? PCt.porNome(q.material) : null;
          h += (PCt && global.BimInstTipos ? '<label>Material <button type="button" class="bp-mat" data-bpo-abrir="material" title="Escolher o material: grupos, pesquisa e recentes" style="display:inline-flex;align-items:center;gap:6px;max-width:26em">' +
                 (itP ? '<img alt="" width="22" height="18" style="object-fit:contain;background:#fff" src="' + esc(itP.icone) + '">' : "") + '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(q.material) + '</span> &#9662;</button></label>'
               : '<label>Material <select data-bpo="material">' + mats.map(function (m) { return '<option' + (m.rotulo === q.material ? " selected" : "") + '>' + esc(m.rotulo) + '</option>'; }).join("") +
                 (tem ? "" : '<option selected>' + esc(q.material) + '</option>') + '</select></label>') +
               '<label title="Até que altura o material sobe, medido da base da parede. Vazio: até o topo">Até a altura <input data-bpo="ate" inputmode="decimal" placeholder="topo" value="' + (q.ate != null ? esc(fmt(q.ate)) : "") + '"> m</label>' +
               '<label title="De que altura o material começa, medido da base da parede. Vazio: da base">A partir de <input data-bpo="de" inputmode="decimal" placeholder="base" value="' + (q.de != null ? esc(fmt(q.de)) : "") + '"> m</label>' +
               '<label>Composição <input data-bpo="codigo" inputmode="numeric" placeholder="código SINAPI (opcional)" value="' + esc(q.codigo) + '" style="width:9em"></label>' +
               (global.BimRevestUI ? '<button type="button" class="bp-mat" data-bpo-abrir="revest" title="Abre a aba com as texturas em bolas: puxe uma bola até a parede, o muro ou o piso">Revestimentos</button>' : "");
        }
        if (f === "dividir-face") h += '<label>Altura do barrado <input data-bpo="barrado" inputmode="decimal" value="' + esc(fmt(q.barrado)) + '"> m</label>';
        var semSel = { cota: 1, alinhar: 1, deslocar: 1, aparar: 1, "aparar-varios": 1, dividir: 1, similar: 1, "corresp-tipo": 1, juntas: 1, "alternar-uniao": 1, "unir-geo": 1, "desunir-geo": 1, pintar: 1, "dividir-face": 1, "remover-pintura": 1 };
        h += '<span class="bp-sel" data-bp="nsel">' + (semSel[f] ? "" : (pr.sel.length ? pr.sel.length + " selecionado(s)" : "nada selecionado")) + '</span>';
        opcoes.innerHTML = h; opcoes.style.display = "flex";
      }
      opcoes.addEventListener("change", function (e) {
        var k = e.target.getAttribute("data-bpo"); if (!k) return;
        if (k === "copiaEsp") pr.copiaEsp = !!e.target.checked;
        else if (k === "copiaGir") pr.copiaGir = !!e.target.checked;
        else if (k === "tipo") { pr.mat.tipo = e.target.value === "polar" ? "polar" : "linear"; reiniciarPasso(); pintarOpcoes(); }
        else if (k === "n") { var n = Math.round(+e.target.value); pr.mat.n = Math.max(2, Math.min(200, isFinite(n) ? n : 3)); e.target.value = pr.mat.n; }
        else if (k === "graus") { var g = Pr().lerAngulo(e.target.value); if (g != null && g !== 0) pr.mat.graus = g; e.target.value = String(pr.mat.graus).replace(".", ","); }
        /* P4 */
        else if (k === "desl") { var dv = Pr().lerNumero(e.target.value); if (dv != null && dv > 0 && dv <= 100) pr.p4.desl = dv; e.target.value = fmt(pr.p4.desl); }
        else if (k === "deslCopia") pr.p4.deslCopia = !!e.target.checked;
        else if (k === "juntaModo") pr.p4.juntaModo = e.target.value;
        else if (k === "fator") { var fv = parseFloat(String(e.target.value).replace(",", ".")); if (isFinite(fv) && fv >= 0.01 && fv <= 100 && Math.abs(fv - 1) > 1e-9) pr.p4.fator = fv; e.target.value = String(pr.p4.fator).replace(".", ","); }
        else if (k === "material") pr.p4.material = e.target.value;
        else if (k === "codigo") pr.p4.codigo = String(e.target.value || "").trim().slice(0, 24);
        else if (k === "ate" || k === "de") {   /* vazio = topo/base; o que não é número volta ao que estava, com aviso */
          var tx = String(e.target.value || "").trim(), av = tx ? Pr().lerNumero(tx) : null;
          if (tx && !(av != null && av >= 0 && av <= 100)) hint("Altura inválida: use metros (1,10) ou 110 cm. Vazio vale " + (k === "ate" ? "até o topo." : "da base."));
          else pr.p4[k] = av != null && av > 0 ? av : null;
          e.target.value = pr.p4[k] != null ? fmt(pr.p4[k]) : ""; real.chave = ""; avisarRevest();
        }
        else if (k === "barrado") { var bv = Pr().lerNumero(e.target.value); if (bv != null && bv > 0 && bv <= 30) pr.p4.barrado = bv; e.target.value = fmt(pr.p4.barrado); }
      });
      opcoes.addEventListener("click", function (e) {
        var b = e.target && e.target.closest ? e.target.closest("[data-bpo-abrir]") : null; if (!b) return;
        if (b.getAttribute("data-bpo-abrir") === "revest") { if (global.BimRevestUI) global.BimRevestUI.abrir(); return; }
        if (b.getAttribute("data-bpo-abrir") !== "material") return;
        var PC = global.BimPintarCat, BT = global.BimInstTipos; if (!PC || !BT) return;
        BT.abrirLista(b, { cat: "pintura", atual: PC.porNome(pr.p4.material), alvo: { pintura: true } });
      });
      opcoes.addEventListener("keydown", function (e) { e.stopPropagation(); });

      /* ------------------------------------------- painel de snaps */
      function pintarPainel() {
        lerUnico();
        painel.innerHTML = '<div class="bp-snaps-tit"><b>Snaps do editor</b><button type="button" class="btn sm" data-bps="fechar" aria-label="Fechar">Fechar</button></div>' +
          '<label class="bp-snaps-todos"><input type="checkbox" data-bps="on"' + (pr.snapOn ? " checked" : "") + '> Snaps ligados <span class="bp-tecla">F3</span></label>' +
          Pr().TIPOS.map(function (t) {
            return '<label class="bp-snaps-item"><input type="checkbox" data-bps="t" data-t="' + t + '"' + (pr.tipos[t] ? " checked" : "") + '><span class="bp-glifo" style="color:' + COR[t] + '">' + Pr().glifoSvg(t) + '</span> ' + esc(Pr().ROTULO[t]) + '</label>';
          }).join("") +
          '<label class="bp-snaps-grade">Passo da grade <input data-bps="grade" inputmode="decimal" value="' + String(pr.grade).replace(".", ",") + '"> m</label>' +
          '<div class="bp-snaps-nota">Prioridade: ponto (final, interseção, meio, centro) &gt; perpendicular &gt; extensão &gt; próximo &gt; grade.</div>';
      }
      painel.addEventListener("change", function (e) {
        var k = e.target.getAttribute("data-bps"); if (!k) return;
        if (k === "on") pr.snapOn = !!e.target.checked;
        else if (k === "t") pr.tipos[e.target.getAttribute("data-t")] = !!e.target.checked;
        else if (k === "grade") { var g = Pr().lerNumero(e.target.value); if (g != null && g >= 0 && g <= 10) pr.grade = g; e.target.value = String(pr.grade).replace(".", ","); }
        guardarPref();
      });
      painel.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest('[data-bps="fechar"]') : null; if (b) painel.style.display = "none"; });
      painel.addEventListener("keydown", function (e) { e.stopPropagation(); if (e.key === "Escape") painel.style.display = "none"; });
      function alternarSnaps() {
        lerUnico(); pr.snapOn = !pr.snapOn; guardarPref();
        if (painel.style.display === "block") pintarPainel();
        if (!pr.snapOn) { api.marcaEsconder(); limparGrupo(grp); }
        hint(pr.snapOn ? "Snaps ligados (F3 desliga)." : "Snaps desligados (F3 liga): o ponto fica onde o cursor está.");
        return pr.snapOn;
      }

      /* --------------------------------------------- seleção */
      /* ⚠ a seleção é um CONTORNO, como o da seleção do visualizador: com a malha mesclada
         (o desenho usa a malha agregada, camada 0) trocar o material da peça às vezes não
         aparece na tela — a peça "selecionada" continuava bege. O contorno sempre aparece. */
      function realcar() {
        limparGrupo(selGrp);
        var mo = edit.modelo; if (!mo || !mo.grupo || !pr.sel.length) return;
        var s = {}; pr.sel.forEach(function (id) { s[id] = 1; });
        /* ⚠ MUITAS PEÇAS (janela pegando um galpão): o contorno vira a CAIXA de cada peça, num traço
           só. As arestas exatas de 300 peças (parafusos, perfis com concordância) levavam 1 s para
           calcular — selecionar travava a tela antes mesmo do Delete. */
        if (pr.sel.length > MUITAS_SEL) { realcarCaixas(s, mo); return; }
        var cxFeita = {};
        mo.grupo.children.forEach(function (m) {
          if (!s[m.userData.expressID] || !m.geometry) return;
          /* QUADRO DE DISTRIBUIÇÃO: só a caixa de fora (js/bim.js _contornoCaixa diz por quê) */
          if (cxFeita[m.userData.expressID]) return;
          var cxQ = S._contornoCaixa ? S._contornoCaixa(m) : null;
          if (cxQ) {
            cxFeita[m.userData.expressID] = 1;
            var gQ = new THREE.BufferGeometry(); gQ.setAttribute("position", new THREE.BufferAttribute(cxQ, 3));
            var lQ = new THREE.LineSegments(gQ, matSelLinha); lQ.renderOrder = 1000; lQ.frustumCulled = false; lQ.raycast = function () {};
            selGrp.add(lQ); return;
          }
          /* WOOD FRAME: o quadro (peça de madeira juntada) NÃO leva contorno — o traço de cada montante pintava a parede toda de verde; a casca da parede (mesmo invisível no raio-X) já dá o contorno dela e a madeira fica com a própria cor */
          if (m.userData.wfPeca) return;
          /* REVESTIMENTO EM VOLUME: idem — a aresta de cada pedra cobria a parede de verde (e calcular 80 mil triângulos travava o clique); o contorno da parede já aparece por cima */
          if (m.userData.revest) return;
          /* a peça metálica tem a malha GUARDADA entre as reconstruções (js/bim.js, metGeo): as arestas
             dela também ficam — selecionar 300 peças de novo não recalcula as arestas de cada uma */
          var gd = m.geometry.userData || {}, ge = gd.metGeo ? (gd._arestas || (gd._arestas = new THREE.EdgesGeometry(m.geometry))) : new THREE.EdgesGeometry(m.geometry);
          if (gd.metGeo) ge.userData._guardada = true;
          var ln = new THREE.LineSegments(ge, matSelLinha);
          ln.matrixAutoUpdate = false; ln.matrix.copy(m.matrixWorld); ln.renderOrder = 1000; ln.raycast = function () {};
          selGrp.add(ln);
        });
      }
      var MUITAS_SEL = 24;
      function realcarCaixas(s, mo) {
        var st = estado(), pos = [], feito = {};
        function caixa(c) {
          var h = [c.comprimento / 2, c.altura / 2, c.espessura / 2], co = Math.cos(+c.rotY || 0), si = Math.sin(+c.rotY || 0), v = [];
          [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { [-1, 1].forEach(function (d) { var x = a * h[0], z = d * h[2]; v.push([c.cx + x * co + z * si, c.cy + b * h[1], c.cz - x * si + z * co]); }); }); });
          [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(function (k) { pos.push(v[k[0]][0], v[k[0]][1], v[k[0]][2], v[k[1]][0], v[k[1]][1], v[k[1]][2]); });
        }
        (st.caixas || []).forEach(function (c) { if (s[c.id] && isFinite(c.cx) && c.comprimento > 0) { caixa(c); feito[c.id] = 1; } });
        (mo.elementos || []).forEach(function (e) {
          if (!s[e.id] || feito[e.id] || !e.aabb) return; feito[e.id] = 1;
          var a = e.aabb.min, b = e.aabb.max;
          caixa({ cx: (a[0] + b[0]) / 2, cy: (a[1] + b[1]) / 2, cz: (a[2] + b[2]) / 2, comprimento: b[0] - a[0], altura: b[1] - a[1], espessura: b[2] - a[2], rotY: 0 });
        });
        if (!pos.length) return;
        var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
        var ln = new THREE.LineSegments(g, matSelLinha); ln.renderOrder = 1000; ln.frustumCulled = false; ln.raycast = function () {};
        selGrp.add(ln);
      }
      function existe(id) { return !!Pr().tipoNoEstado(estado(), id); }
      function selDefinir(ids) {
        pr.sel = ids.filter(existe); pr.geo = null; realcar(); montarTemporarias(); pintarOpcoes();
        try { if (global.BimSelecao && global.BimSelecao.mudou) global.BimSelecao.mudou(); } catch (eSL) {}   /* SELECIONAR: a planta realça o mesmo */
      }
      function idDoHit() {
        var h = api.hits() && api.hits()[0]; var m = h && h.object;
        return m && m.userData && m.userData.mid === "edit" ? m.userData.expressID : null;
      }

      /* ------------------------------------ AL E SETAS DO TOPO/BASE NO 3D (12/12/2026, js/bimalinhar3dui.js)
         A referência vertical (uma COTA) mora em pr.p4.ref, a mesma do corte (corteRef): pega-se num e alinha-se no outro. */
      var a3 = undefined;
      function A3() {
        if (a3 !== undefined) return a3;
        a3 = (global.BimAlinhar3DUI && global.BimAlinhar3DUI.montar && global.BimCorteAlinhar) ? global.BimAlinhar3DUI.montar({
          THREE: THREE, S: S, scene: api.scene, camera: cam, canvas: api.canvas, camada: camadaDom, estado: estado, hint: hint,
          ativo: ativo, ferramenta: ferramenta, passo: function () { return pr.passo; }, ref: function () { return pr.p4.ref; },
          refVertical: refVertical, feito: function (msg) { reiniciarPasso(); if (msg) hint(msg); }, fechou: function () { api.fechou(); },
          tela: function (p, y) { return tela(p, y); }
        }) : null;
        return a3;
      }
      function refVertical(ref) {
        if (!ativo() || ferramenta() !== "alinhar") return false;
        limparGrupo(grp); caixaEsconder();
        if (!ref) { reiniciarPasso(); return true; }
        pr.p4.ref = ref; pr.pts = [{ x: 0, y: ref.y, z: 0 }];   /* um ponto no passo: o 1º Esc volta à referência (cancelarPasso) */
        pr.passo = "linhaAlvo"; pintarOpcoes();
        hint(ROT_FERR.alinhar + ": referência = " + ref.rotulo + ". Agora clique o TOPO ou a BASE da parede que vai até ela. Esc recomeça.");
        return true;
      }

      /* ------------------------------------ cotas temporárias e alças */
      function montarTemporarias() {
        camadaDom.innerHTML = ""; pr.cotasTmp = []; pr.alcas = [];
        limparGrupo(grp);
        var tmpL = grp.getObjectByName("tmp"); if (tmpL) grp.remove(tmpL);
        if (!ativo() || pr.sel.length !== 1 || ferramenta()) return;
        pendurar();
        var id = pr.sel[0], st = estado();
        /* PORTAS E JANELAS (js/bimvaoarr.js): a abertura hospedada tem as cotas dela (esquerda/direita até a face, peitoril) */
        var vaoK = global.BimVaoArr && global.BimVaoArr.cuida ? global.BimVaoArr.cuida(st, id) : "";
        if (vaoK === "vao" || vaoK === true) return;
        pr.cotasTmp = Pr().cotasTemporarias(st, id, { avaliar: api.avaliar });
        /* PAREDE: no 3D a tela é esta (cotas de lado incluídas); as cotas editáveis de js/bimvaoarr.js aparecem só na planta e no corte */
        pr.cotasTmp.forEach(function (c, i) {
          var b = el("button", "bp-cota-tmp", esc(fmt(c.valor)));
          b.type = "button"; b.setAttribute("data-bp-cota", String(i)); b.setAttribute("data-k", c.k);
          b.title = c.k === "comprimento" ? "Comprimento — clique e digite para esticar a ponta" : "Distância livre até o vizinho — clique e digite para mover";
          camadaDom.appendChild(b); c.dom = b;
        });
        var alvo = (st.caixas || []).filter(function (c) { return c.id === id; })[0];
        pr.alcas = alvo ? Pr().alcas(alvo) : [];
        pr.alcas.forEach(function (a, i) {
          var b = el("button", "bp-alca"); b.type = "button"; b.setAttribute("data-bp-alca", String(i));
          b.setAttribute("aria-label", "Alça para esticar — arraste, ou setas do teclado"); b.title = "Arraste para esticar (com snap). Setas: passo da grade.";
          camadaDom.appendChild(b); a.dom = b;
        });
        if (alvo && alvo.tipo === "parede" && A3()) A3().montarSetas(id);   /* as setas do topo e da base (js/bimalinhar3dui.js) */
        var l = segs(pr.cotasTmp.map(function (c) { return [c.de, c.ate]; }), matTmp, edit.base + 0.02); if (l) { l.name = "tmp"; grp.add(l); }
        posicionar();
      }
      function tela(p, y) {
        var v = V3(p, y).project(cam()), rc = api.canvas.getBoundingClientRect(), hr = host().getBoundingClientRect();
        return { x: (v.x + 1) / 2 * rc.width + (rc.left - hr.left), y: (1 - v.y) / 2 * rc.height + (rc.top - hr.top), fora: v.z > 1 || v.z < -1 };
      }
      function posicionar() {
        if (a3) a3.posicionar();
        if (!pr.cotasTmp.length && !(pr.alcas && pr.alcas.length)) return;
        pr.cotasTmp.forEach(function (c) {
          if (!c.dom || c.dom.querySelector("input")) return;
          var t = tela({ x: (c.de.x + c.ate.x) / 2, z: (c.de.z + c.ate.z) / 2 }, edit.base + 0.02);
          c.dom.style.display = t.fora ? "none" : ""; c.dom.style.left = t.x + "px"; c.dom.style.top = t.y + "px";
        });
        (pr.alcas || []).forEach(function (a) {
          if (!a.dom) return;
          var p = pr.arrasto && pr.arrasto.k === a.k && pr.arrasto.p ? pr.arrasto.p : a.p, t = tela(p, edit.base + 0.02);
          a.dom.style.display = t.fora ? "none" : ""; a.dom.style.left = t.x + "px"; a.dom.style.top = t.y + "px";
        });
      }
      /* o mouse saiu do 3D: o rótulo da porta some com a prévia dela (js/bim.js, S._vao3) */
      api.canvas.addEventListener("pointerleave", function () { if (edit.sub === "familia") etq.style.display = "none"; });
      S._tickExtra.push(function () { if (camadaDom.childNodes.length) posicionar(); for (var i = 0; i < cotasGrp.children.length; i++) if (cotasGrp.children[i].isSprite) api.reescalar(cotasGrp.children[i]); });
      camadaDom.addEventListener("click", function (e) {
        var b = e.target.closest ? e.target.closest("[data-bp-cota]") : null; if (!b || b.querySelector("input")) return;
        var c = pr.cotasTmp[+b.getAttribute("data-bp-cota")]; if (!c) return;
        b.innerHTML = '<input data-bp="cota-in" inputmode="decimal" value="' + esc(fmt(c.valor)) + '" aria-label="Novo valor da cota em metros">';
        var inp = b.querySelector("input"); inp.focus(); inp.select();
        inp.addEventListener("keydown", function (ev) {
          ev.stopPropagation();
          if (ev.key === "Escape") { ev.preventDefault(); montarTemporarias(); return; }
          if (ev.key !== "Enter") return;
          ev.preventDefault();
          var v = Pr().lerNumero(inp.value);
          var op = v != null ? Pr().opDaCota(estado(), pr.sel[0], c, v) : null;
          if (!op) { hint("Valor inválido para esta cota."); return; }
          gravarOp(op, c.k === "comprimento" ? "Comprimento ajustado para " + fmt(v) + " m" : "Movido: a distância agora é " + fmt(v) + " m", ev);
        });
      });
      /* alças: arrastar com o mouse (snap ligado) ou setas no teclado */
      camadaDom.addEventListener("pointerdown", function (e) {
        var b = e.target.closest ? e.target.closest("[data-bp-alca]") : null; if (!b) return;
        var a = pr.alcas[+b.getAttribute("data-bp-alca")]; if (!a) return;
        e.preventDefault(); e.stopPropagation();
        try { b.setPointerCapture(e.pointerId); } catch (eC) {}
        var st0 = estado();
        pr.arrasto = { id: pr.sel[0], k: a.k, p: a.p, p0: a.p, b: b, st: st0 }; pr.geo = null;
        if (VUI() && typeof a.k === "string") VUI().preparar(st0);   /* VÍNCULOS: a topologia de antes, uma vez */
      });
      camadaDom.addEventListener("pointermove", function (e) { if (pr.arrasto && !pr.arrasto.solto) moverAlca(e); });
      function moverAlca(e) {
        if (!pr.arrasto) return;
        var sp = pontoSnap(e, null); if (!sp) return;
        pr.arrasto.p = sp.p; mostrarMarca(sp); posicionar();
        /* VÍNCULOS: a peça esticada (azul) e as que acompanham (laranja), em tempo real */
        if (typeof pr.arrasto.k === "string" && VUI()) {
          var a = pr.arrasto, opP = { op: "esticar", id: a.id, ponta: a.k, x: sp.p.x, z: sp.p.z };   /* o grp já foi limpo pelo mostrarMarca (as guias do snap ficam) */
          var el0 = (a.st.caixas || []).filter(function (c) { return c.id === a.id; })[0], n0 = el0 ? Pr().esticarCaixa(el0, a.k, sp.p) : null;
          if (n0) { var gF = Pr().geometria({ caixas: [n0] }, {}).segs.filter(function (s) { return s.k !== "eixo"; }).map(function (s) { return [s.a, s.b]; }), lF = segs(gF, matFant, edit.base + 0.03); if (lF) grp.add(lF); }
          var rv = previaVinc(a.st, opP, e, [a.id]);
          try { if (global.BimShell && global.BimShell.status) global.BimShell.status("Esticando · " + (VUI().textoPrevia(rv, e) || "nada amarrado") + " (Esc cancela)."); } catch (eS) {}
        }
      }
      /* MINI-BARRA › MOVER VÉRTICE (js/bimpaleta.js, Fase 3): a alça segue o mouse SEM o botão apertado (o "clique, mova, clique" do
         Archicad) — o MESMO snap, a mesma prévia dos vínculos e o mesmo gravar do arrastar; o próximo clique solta, Esc cancela.
         ⚠ O clique que solta (e o soltar/click dele) é engolido aqui: não pode virar seleção na vista. */
      var flut = null;
      function alcaFlutFim() {
        if (!flut) return; document.removeEventListener("pointermove", flut.mv, true); document.removeEventListener("pointerdown", flut.dn, true); document.removeEventListener("keydown", flut.tk, true); flut = null;
      }
      function alcaFlutuante(id, k, ev) {
        if (!ativo() || ferramenta() || pr.sel.length !== 1 || String(pr.sel[0]) !== String(id)) return false;
        var a = (pr.alcas || []).filter(function (q) { return String(q.k) === String(k); })[0]; if (!a) return false;
        if (Pr().fixado(estado(), id)) { hint("Elemento fixado: use Desafixar antes."); return false; }
        alcaFlutFim();
        var st0 = estado();
        pr.arrasto = { id: pr.sel[0], k: a.k, p: a.p, p0: a.p, b: a.dom, st: st0, solto: true }; pr.geo = null;
        if (VUI() && typeof a.k === "string") VUI().preparar(st0);
        flut = {
          mv: function (e) { moverAlca(e); },
          dn: function (e) {
            e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
            var eng = function (x) { x.preventDefault(); x.stopPropagation(); if (x.type === "click") { document.removeEventListener("click", eng, true); document.removeEventListener("pointerup", eng, true); } };
            document.addEventListener("pointerup", eng, true); document.addEventListener("click", eng, true);
            setTimeout(function () { document.removeEventListener("click", eng, true); document.removeEventListener("pointerup", eng, true); }, 600);
            alcaFlutFim();
            if (e.button !== 0) { pr.arrasto = null; limparGrupo(grp); if (VUI()) VUI().soltar(); api.marcaEsconder(); posicionar(); hint("Mover vértice: cancelado."); return; }
            moverAlca(e); soltarAlca(e);
          },
          tk: function (e) { if (e.key !== "Escape") return; e.preventDefault(); e.stopPropagation(); alcaFlutFim(); pr.arrasto = null; limparGrupo(grp); if (VUI()) VUI().soltar(); api.marcaEsconder(); posicionar(); hint("Mover vértice: cancelado, nada mudou."); }
        };
        document.addEventListener("pointermove", flut.mv, true); document.addEventListener("pointerdown", flut.dn, true); document.addEventListener("keydown", flut.tk, true);
        if (ev && ev.clientX != null) moverAlca(ev);
        hint("Mover vértice: mova o mouse e clique onde o ponto fica (snap ligado); Esc cancela.");
        return true;
      }
      function soltarAlca(e) {
        if (!pr.arrasto) return;
        var a = pr.arrasto; pr.arrasto = null; pr.geo = null; limparGrupo(grp);
        try { a.b.releasePointerCapture(e.pointerId); } catch (eR) {}
        api.marcaEsconder();
        if (!a.p || (Math.abs(a.p.x - a.p0.x) < 1e-6 && Math.abs(a.p.z - a.p0.z) < 1e-6)) {   /* soltou sem arrastar */
          if (VUI()) VUI().soltar(); posicionar();
          /* MINI-BARRA (js/bimpaleta.js): o clique na alça abre as opções do ponto (alongar, mover vértice, girar…) */
          if (!a.solto && e && e.clientX != null && global.BimPaletaUI && global.BimPaletaUI.abrirAlca) global.BimPaletaUI.abrirAlca(a.id, a.k, e.clientX, e.clientY, "3d");
          return;
        }
        var enc = encaixarPonta(a.id, a.k, a.p, e);
        gravarOp({ op: "esticar", id: a.id, ponta: a.k, x: Math.round(enc.x * 10000) / 10000, z: Math.round(enc.z * 10000) / 10000 }, "Esticado" + enc.nota, e);
      }
      camadaDom.addEventListener("pointerup", soltarAlca);
      camadaDom.addEventListener("pointercancel", function () { pr.arrasto = null; limparGrupo(grp); if (VUI()) VUI().soltar(); posicionar(); });
      camadaDom.addEventListener("keydown", function (e) {
        var b = e.target.closest ? e.target.closest("[data-bp-alca]") : null; if (!b) return;
        var a = pr.alcas[+b.getAttribute("data-bp-alca")], el0 = (estado().caixas || []).filter(function (c) { return c.id === pr.sel[0]; })[0];
        if (!a || !el0) return;
        var passo = pr.grade > 0 ? pr.grade : 0.05, u = { x: Math.cos(el0.rotY), z: -Math.sin(el0.rotY) }, n = { x: Math.sin(el0.rotY), z: Math.cos(el0.rotY) }, d = null;
        if (typeof a.k === "string") { var sg = a.k === "b" ? 1 : -1; if (e.key === "ArrowRight" || e.key === "ArrowUp") d = { x: u.x * passo * sg, z: u.z * passo * sg }; if (e.key === "ArrowLeft" || e.key === "ArrowDown") d = { x: -u.x * passo * sg, z: -u.z * passo * sg }; }
        else { if (e.key === "ArrowRight") d = { x: u.x * passo, z: u.z * passo }; if (e.key === "ArrowLeft") d = { x: -u.x * passo, z: -u.z * passo }; if (e.key === "ArrowUp") d = { x: -n.x * passo, z: -n.z * passo }; if (e.key === "ArrowDown") d = { x: n.x * passo, z: n.z * passo }; }
        if (!d) return;
        e.preventDefault(); e.stopPropagation();
        var k = a.k, idx = +b.getAttribute("data-bp-alca"), opS = { op: "esticar", id: pr.sel[0], ponta: k, x: Math.round((a.p.x + d.x) * 10000) / 10000, z: Math.round((a.p.z + d.z) * 10000) / 10000 };
        if (typeof k === "string") gravarOp(opS, "Esticado " + fmt(passo) + " m", e); else api.op(opS);   /* VÍNCULOS: só parede/viga (o canto da laje não tem amarradas) */
        var nb = camadaDom.querySelector('[data-bp-alca="' + idx + '"]'); if (nb) nb.focus();
      });

      /* --------------------------------------------- ferramentas */
      function reiniciarPasso() {
        var f = ferramenta(); pr.pts = []; pr.multi = 0;   /* VÁRIAS CÓPIAS: termina com a ferramenta (Esc, outra ferramenta, fim do passo) */
        if (a3) a3.limpar();
        pr.p4.ref = null; pr.p4.a = null; pr.p4.fonte = null; pr.p4.pts = [];   /* P4: o que a ferramenta tinha pegado */
        if (!f) { pr.passo = null; return; }
        var ps = PASSOS[f];
        pr.passo = (ps[0] === "sel" && (pr.sel.length || instSel().length)) ? ps[1] : ps[0];
        if (f === "matriz" && pr.mat.tipo === "polar" && pr.passo === "base") pr.passo = "centro";
        /* EMBREVE (Igualar tipo, 09/10/2026): com UMA peça já selecionada, ela é a origem — o próximo clique já é o alvo */
        if (f === "corresp-tipo" && pr.sel.length === 1) { pr.p4.fonte = pr.sel[0]; pr.passo = "alvoT"; }
        hint(ROT_FERR[f] + ": " + DICA[pr.passo]);
        pintarOpcoes();
      }
      function cancelarPasso() {
        if (!ferramenta()) return false;
        var tinha = pr.pts.length > 0;
        limparGrupo(grp); caixaEsconder(); reiniciarPasso();
        return tinha;
      }
      function proximo() {
        var f = ferramenta(), ps = PASSOS[f], i = ps.indexOf(pr.passo);
        if (f === "matriz" && pr.mat.tipo === "polar") { pr.passo = pr.passo === "sel" ? "centro" : "centro"; }
        else pr.passo = ps[i + 1];
        hint(ROT_FERR[f] + ": " + DICA[pr.passo]); pintarOpcoes();
      }
      function aplicarResultado(r, msg) {
        if (!r || r.erro) { hint((r && r.erro) || "Não deu para aplicar."); return false; }
        api.op(r.op); hint(msg + (r.avisos && r.avisos.length ? " · " + r.avisos.join(" ") : "") + " (Ctrl+Z desfaz.)"); api.fechou(); return true;
      }
      function girarCom(graus) {
        var c = pr.pts[0]; if (!c) return;
        var T = { tipo: "girar", cx: c.x, cz: c.z, graus: Math.round(graus * 10000) / 10000 };
        /* UNIÃO DE CANTO (20/10/2026): girar leva as paredes amarradas (as laterais seguem a frente girada) — a cópia nasce solta */
        /* VÁRIAS CÓPIAS (Ctrl+Alt no clique, Fase 3): cópia girada da ORIGINAL, e o centro fica — o próximo clique gira outra; Esc termina */
        if (pr.multi) {
          if (aplicarResultado(Pr().opTransformarInst(estado(), pr.sel, T, true, nid, exInst()), "Cópia " + (++pr.multi - 1) + " girada " + fmt(graus) + "°")) { limparGrupo(grp); hint("Cópia " + (pr.multi - 1) + " girada " + fmt(graus) + "°. Clique outro ângulo para mais uma; Esc termina (Ctrl+Z desfaz uma a uma)."); }
          return;
        }
        if (!pr.copiaGir) {
          var rG = Pr().opTransformarInst(estado(), pr.sel, T, false, nid, exInst());
          if (!rG || rG.erro) { hint((rG && rG.erro) || "Não deu para girar."); return; }
          gravarR(rG, "Girado " + fmt(graus) + "°", null); api.fechou(); limparGrupo(grp); reiniciarPasso(); return;
        }
        if (aplicarResultado(Pr().opTransformarInst(estado(), pr.sel, T, pr.copiaGir, nid, exInst()), (pr.copiaGir ? "Copiado e girado " : "Girado ") + fmt(graus) + "°")) { limparGrupo(grp); reiniciarPasso(); }
      }
      /* VÁRIAS CÓPIAS (Fase 3, o Ctrl+Alt do Archicad): Ctrl+Alt no clique FINAL de Mover/Copiar/Girar/Espelhar liga o modo (fica ligado
         até o Esc ou a troca de ferramenta). pr.multi = número da próxima cópia (1, 2, …); 0 = desligado */
      var MULTI_PASSO = { destino: 1, final: 1, eixo2: 1 }, MULTI_FERR = { mover: 1, copiar: 1, girar: 1, espelhar: 1 };
      function multiDoEvento(f, ctrlAlt) { if (ctrlAlt && !pr.multi && MULTI_FERR[f] && MULTI_PASSO[pr.passo]) pr.multi = 1; }
      /* um ponto (clicado ou digitado) entra no passo atual da ferramenta */
      function passoComPonto(p) {
        var f = ferramenta(), st = estado(); if (!f) return;
        if (pr.passo === "base" || pr.passo === "eixo1" || pr.passo === "p1" || pr.passo === "centro") {
          pr.pts = [p];
          if (f === "matriz" && pr.mat.tipo === "polar") {
            aplicarResultado(Pr().opMatrizInst(st, pr.sel, { tipo: "polar", n: pr.mat.n, cx: p.x, cz: p.z, graus: pr.mat.graus }, nid, exInst()), "Matriz polar: " + pr.mat.n + " itens em " + fmt(pr.mat.graus) + "°");
            reiniciarPasso(); return;
          }
          proximo(); return;
        }
        if (pr.passo === "destino") {
          var b = pr.pts[0], T = { tipo: "mover", dx: Math.round((p.x - b.x) * 10000) / 10000, dz: Math.round((p.z - b.z) * 10000) / 10000 };
          if (Math.abs(T.dx) + Math.abs(T.dz) < 1e-6) { hint("O destino é o próprio ponto base."); return; }
          if (pr.multi && (f === "mover" || f === "copiar")) {   /* VÁRIAS CÓPIAS: a base fica; cada clique copia a ORIGINAL até ali */
            if (aplicarResultado(Pr().opTransformarInst(st, pr.sel, T, true, nid, exInst()), "Cópia")) { limparGrupo(grp); hint("Cópia " + (pr.multi++) + " a " + fmt(Math.sqrt(T.dx * T.dx + T.dz * T.dz)) + " m. Clique outro destino para mais uma; Esc termina (Ctrl+Z desfaz uma a uma)."); }
            return;
          }
          if (f === "matriz") aplicarResultado(Pr().opMatrizInst(st, pr.sel, { tipo: "linear", n: pr.mat.n, dx: T.dx, dz: T.dz }, nid, exInst()), "Matriz linear: " + pr.mat.n + " itens a cada " + fmt(Math.sqrt(T.dx * T.dx + T.dz * T.dz)) + " m");
          else if (f === "mover") {   /* VÍNCULOS: o Mover leva junto o que está amarrado (a cópia nasce solta: não leva) */
            var rM = Pr().opTransformarInst(st, pr.sel, T, false, nid, exInst());
            if (!rM || rM.erro) hint((rM && rM.erro) || "Não deu para mover.");
            else { gravarR(rM, "Movido " + fmt(Math.sqrt(T.dx * T.dx + T.dz * T.dz)) + " m", null); api.fechou(); }
          }
          else aplicarResultado(Pr().opTransformarInst(st, pr.sel, T, f === "copiar", nid, exInst()), (f === "copiar" ? "Copiado" : "Movido") + " " + fmt(Math.sqrt(T.dx * T.dx + T.dz * T.dz)) + " m");
          limparGrupo(grp); reiniciarPasso(); return;
        }
        if (pr.passo === "eixo2") {
          var a = pr.pts[0];
          if (Math.abs(p.x - a.x) + Math.abs(p.z - a.z) < 1e-6) { hint("O eixo precisa de dois pontos diferentes."); return; }
          if (pr.multi) {   /* VÁRIAS CÓPIAS: o 1º ponto do eixo fica; cada clique espelha uma cópia da ORIGINAL por um eixo novo */
            if (aplicarResultado(Pr().opTransformarInst(st, pr.sel, { tipo: "espelhar", ax: a.x, az: a.z, bx: p.x, bz: p.z, v: 2 }, true, nid, exInst()), "Cópia espelhada")) { limparGrupo(grp); hint("Cópia " + (pr.multi++) + " espelhada. Clique outro ponto do eixo para mais uma; Esc termina."); }
            return;
          }
          aplicarResultado(Pr().opTransformarInst(st, pr.sel, { tipo: "espelhar", ax: a.x, az: a.z, bx: p.x, bz: p.z, v: 2 }, pr.copiaEsp, nid, exInst()), pr.copiaEsp ? "Espelhado (original mantido)" : "Espelhado");
          limparGrupo(grp); reiniciarPasso(); return;
        }
        if (pr.passo === "ref") { pr.pts[1] = p; proximo(); return; }
        if (pr.passo === "final") { girarCom(angRel(pr.pts[0], pr.pts[1], p)); return; }
        if (pr.passo === "p2") {
          if (Math.abs(p.x - pr.pts[0].x) + Math.abs(p.z - pr.pts[0].z) < 1e-6) { hint("Os dois pontos da cota são o mesmo."); return; }
          pr.pts[1] = p; proximo(); return;
        }
        if (pr.passo === "pos") criarCota(Pr().offsetCota(pr.pts[0], pr.pts[1], p));
      }
      /* ------------------------------------------------ P4: as ferramentas novas
         Cada clique pega a PEÇA (idDoHit), a LINHA (segmento de snap mais perto)
         ou o PONTO (com snap); a conta e a op são do js/bimprecisao.js (puro),
         a face pintada do js/bimpintar.js. */
      function irPara(passo) { pr.passo = passo; hint(ROT_FERR[ferramenta()] + ": " + DICA[passo]); pintarOpcoes(); }
      function pontoDoHit() { var h = api.hits() && api.hits()[0]; return h && h.point ? { x: h.point.x, y: h.point.y, z: h.point.z } : null; }
      function caixaDe(st, id) { return (st.caixas || []).filter(function (c) { return c.id === id; })[0] || (st.platibandas || []).filter(function (p) { return p && p.ok && String(p.id) === String(id); })[0] || null; }   /* a platibanda do telhado também se pinta */
      function aplicarP4(r, msg, ficar) {
        if (!r || r.erro) { hint((r && r.erro) || "Não deu para aplicar."); return false; }
        /* os avisos vão junto (24/12/2026): "os tubos ligados não acompanharam, confira as pontas" se perdia aqui e o Alinhar dizia só "Alinhado" */
        api.op(r.op); hint(msg + (r.avisos && r.avisos.length ? " · " + r.avisos.join(" ") : "") + " (Ctrl+Z desfaz.)"); api.fechou();
        if (!ficar) reiniciarPasso();
        return true;
      }
      /* a linha do Alinhar/Aparar nunca é de peça OCULTA (Ocultar/Isolar temporário): o clique pegava a caixa d'água escondida acima do banheiro */
      function semOcultos(ref) {
        var l = ref && ref.id != null ? [ref.id] : [], Bs = global.BimSelInst;
        if (Bs && Bs.ocultosMapa) { var m = Bs.ocultosMapa() || {}; Object.keys(m).forEach(function (u) { if (u.indexOf("edit:") === 0) l.push(u.slice(5)); }); }
        return l;
      }
      /* o passo de LINHA a partir de um ponto do mundo (planta, corte): o mesmo do 3D, sem o raio */
      function passoLinhaEm(p, tol) {
        var f = ferramenta(), st = estado(), q = pr.p4, t0 = tol > 0 ? tol : 0.12;
        limparGrupo(grp); caixaEsconder();
        if (!p) return true;
        if (pr.passo === "linhaRef") {
          var sr = Pr().segmentoPerto(st, p, t0, { avaliar: api.avaliar, excluir: semOcultos() });
          if (!sr) { hint("Não achei linha perto do clique: clique numa face, num eixo (parede, grade, tubo, peça) ou no ponto de ligação."); return true; }
          q.ref = sr; pr.pts = [p]; irPara(f === "alinhar" ? "linhaAlvo" : "alvoV"); return true;
        }
        if (q.ref && q.ref.corte) { hint("Alinhar: a referência é uma COTA (" + q.ref.rotulo + "): clique o topo ou a base da parede no corte ou no 3D. Esc recomeça."); return true; }
        var sa = Pr().segmentoPerto(st, p, t0, { avaliar: api.avaliar, excluir: semOcultos(q.ref), paralelaA: f === "alinhar" ? q.ref : null });
        if (!sa || sa.id == null) { hint("Clique a linha de uma peça criada no OrçaPRO."); return true; }
        var ref0 = q.ref;   /* o aplicarP4 recomeça a ferramenta (q.ref sai): o cadeado precisa da referência */
        if (aplicarP4(Pr().opAlinhar(st, ref0, sa), "Alinhado")) oferecerCadeado(st, ref0, sa);
        return true;
      }
      /* o CADEADO depois do Alinhar (js/bimalinharinst.js): manter alinhado quando a referência andar */
      function oferecerCadeado(st, ref, alvo) { try { if (global.BimAlinharInst && global.BimAlinharInst.oferecerTrava) global.BimAlinharInst.oferecerTrava(st, ref, alvo); } catch (eC) { global.__cadeadoErro = String(eC && eC.stack || eC); } }
      /* os passos que pedem a PEÇA clicada: o mesmo código no 3D (passoP4) e na planta (cliquePlanta) */
      function passoPecaEm(passo, id, p) {
        var f = ferramenta(), st = estado(), q = pr.p4;
        if (passo === "alvoV") { aplicarP4(Pr().opAparoAte(st, q.ref, { id: id, p: p }), "Aparado/estendido até a referência", true); return true; }
        if (passo === "alvoD") { aplicarP4(Pr().opDeslocamento(st, id, q.desl, p, q.deslCopia, nid), (q.deslCopia ? "Cópia deslocada " : "Deslocada ") + fmt(q.desl) + " m", true); return true; }
        if (passo === "pecaA") { q.a = { id: id, p: p }; pr.pts = [p]; irPara("pecaB"); return true; }
        if (passo === "pecaB") {
          /* UNIÃO DE CANTO: a pilha (mureta, viga, parede alta na mesma linha) vai junto até o canto */
          var rc = Pr().opAparoCanto(st, q.a, { id: id, p: p }, nid);
          if (rc && rc.op && !rc.erro) rc = { op: comPilha(st, rc.op) };
          aplicarP4(rc, "Canto fechado"); return true;
        }
        if (passo === "pontoDiv") { aplicarP4(Pr().opDividir(st, id, p, nid), "Dividida em duas", true); return true; }
        if (passo === "pecaF") { aplicarP4(Pr().opFixar(st, [id], f === "fixar"), f === "fixar" ? "Fixada" : "Desafixada", true); return true; }
        return false;
      }
      /* as ops de `esticar` (soltas ou num lote) ganham as da PILHA de cada parede esticada (mesma ponta, mesmo ponto) */
      function comPilha(st, op) {
        var V = global.BimVinculos; if (!V || !V.pilhaDe) return op;
        var lista = op.op === "lote" ? op.ops.slice() : [op], extra = [], ja = {};
        lista.forEach(function (o) { if (o && o.op === "esticar") ja[String(o.id)] = 1; });
        lista.forEach(function (o) {
          if (!o || o.op !== "esticar") return;
          V.pilhaDe(st, o.id).forEach(function (m) {
            if (ja[m.id]) return; ja[m.id] = 1;
            extra.push({ op: "esticar", id: m.id, ponta: m.inv ? (o.ponta === "a" ? "b" : "a") : o.ponta, x: o.x, z: o.z });
          });
        });
        if (!extra.length) return op;
        return { op: "lote", id: op.op === "lote" ? op.id : nid("l"), origem: "modificar", pedido: (op.pedido || "Aparar/estender para canto"), ops: lista.concat(extra) };
      }
      /* ALINHAR NO 3D (12/12/2026): o clique no MEIO de uma face vertical (o ponto do plano de trabalho cai longe dela, a câmera de
         lado) usa o ponto onde o raio toca a face — "face/linha vertical → o Alinhar em planta de sempre" */
      function pontoNaFace(hit) {
        var h = hit || (api.hits() && api.hits()[0]), m = h && h.object;
        if (!m || !m.userData || m.userData.mid !== "edit" || !h.point) return null;
        return { x: Math.round(h.point.x * 10000) / 10000, z: Math.round(h.point.z * 10000) / 10000 };
      }
      /* ------------------------------------------------ PINTAR E REVESTIR (24/12/2026, js/bimaplicar.js)
         A ferramenta Pintar, a bola que se arrasta da aba Revestimentos (js/bimrevestui.js) e a barrinha que aparece depois passam por aqui: o alvo sob o
         cursor, o realce do que VAI ser coberto com os m² (a mesma conta do orçamento) e a gravação em uma op. */
      function AP() { return global.BimAplicar || null; }
      function ctxPintar(st) {   /* vãos e ralos valem enquanto o modelo é o mesmo: refazer a cada movimento do mouse travava o realce num projeto grande */
        if (real.st === st && real.ctx) return real.ctx;
        var v = { vaos: {}, ralos: [] }, E = global.BimEdit;
        try { v.vaos = E.vaosDasParedes(st, api.avaliar) || {}; } catch (eV) { v.vaos = {}; }
        try { v.ralos = E.furosDosRalos && api.avaliar ? E.furosDosRalos(st, api.avaliar) : []; } catch (eR) { v.ralos = []; }
        real.st = st; real.ctx = v; return v;
      }
      function alvoPintar(x, y, o) {
        if (x != null) api.raycast(x, y);
        var h = api.hits() && api.hits()[0];
        return AP().alvo(estado(), h && h.point ? { id: idDoHit(), p: { x: h.point.x, y: h.point.y, z: h.point.z }, dist: h.distance } : null, api.raioAtual ? api.raioAtual() : null, o);
      }
      function itemPintar() { var q = pr.p4, r = { material: q.material, codigo: q.codigo }; if (q.rev) r.rev = q.rev; return r; }
      function alturaPintar() { return { de: pr.p4.de, ate: pr.p4.ate }; }
      function realceLimpar() { if (realGrp.children.length) { limparGrupo(realGrp); if (api.sujar) api.sujar(); } real.chave = ""; real.previa = null; etq.style.display = "none"; }
      function etiquetaPor(t, x, y, erro) {
        var h = host(); if (!h) return; if (etq.parentNode !== h) h.appendChild(etq);
        etq.textContent = t; etq.className = "bp-alvo" + (erro ? " bp-alvo-nao" : ""); etq.style.display = "block";
        var r = h.getBoundingClientRect(), w = etq.offsetWidth, a = etq.offsetHeight, px = x - r.left + 18, py = y - r.top + 20;
        if (px + w > r.width - 6) px = x - r.left - w - 14; if (py + a > r.height - 6) py = y - r.top - a - 14;
        etq.style.left = Math.max(4, px) + "px"; etq.style.top = Math.max(4, py) + "px";
      }
      /* o realce da face: a pele verde do que a op vai cobrir (vão furado, altura cortada). muda = true: prévia de mudar o que já está lá */
      function realcePintar(q, item, alt, x, y, muda) {
        if (!q || q.erro) { realceLimpar(); if (q && q.erro && x != null) etiquetaPor(q.erro, x, y, true); return q || null; }
        var st = estado(), k = [q.id, q.face, q.camada, q.regiao, q.campo || "", item && item.material, item && item.rev ? item.rev.esp : 0, alt && alt.de, alt && alt.ate, muda ? JSON.stringify(item) : ""].join("|");
        if (k !== real.chave || real.do !== st) {
          var p = AP().previa(q, item, alt, ctxPintar(st), muda); if (p.erro) { realceLimpar(); if (x != null) etiquetaPor(p.erro, x, y, true); return p; }
          limparGrupo(realGrp); real.chave = k; real.do = st; real.previa = p;
          /* a pele sai pela FRENTE da pedra que já está lá: por trás dela o realce não aparecia ao trocar um revestimento por outro */
          var d = AP().dados(q), e = Math.max(d && d.rev ? +d.rev.esp || 0 : 0, item && item.rev ? +item.rev.esp || 0 : 0) + 0.004;
          p.trechos.forEach(function (t) {
            var s = null; t.rev = { tipo: "pele", esp: e }; try { s = global.BimRevestCena.montar(t, { teto: 4000 }); } catch (eM) { s = null; } if (!s) return;
            function lugar(o) { o.position.set(t.M.x, t.M.y, t.M.z); o.rotation.order = "YXZ"; o.rotation.set(t.M.rx || 0, t.M.ry || 0, 0); o.renderOrder = 996; o.frustumCulled = false; o.raycast = function () {}; realGrp.add(o); }
            s.malhas.forEach(function (m) { var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(m.pos, 3)); g.setIndex(new THREE.BufferAttribute(m.idx, 1)); lugar(new THREE.Mesh(g, matReal)); });
            var gl = new THREE.BufferGeometry(); gl.setAttribute("position", new THREE.BufferAttribute(s.borda, 3)); lugar(new THREE.LineSegments(gl, matSelLinha));
          });
          if (api.sujar) api.sujar();
        }
        if (x != null) etiquetaPor(AP().etiqueta(real.previa), x, y);
        return real.previa;
      }
      function avisarRevest() {
        try { if (global.BimRevestUI && global.BimRevestUI.sincronizar) global.BimRevestUI.sincronizar(); } catch (eR) {}
        try { if (global.BimDelimitaUI && global.BimDelimitaUI.modeloMudou) global.BimDelimitaUI.modeloMudou(); } catch (eD) {}
      }
      /* grava → { ok, erro, ref: { id, face, camada, regiao }, texto } */
      function gravarPintura(q, r, msg) {
        if (!r || r.erro) { hint((r && r.erro) || "Não deu para aplicar."); return { ok: false, erro: (r && r.erro) || "Não deu para aplicar." }; }
        realceLimpar(); api.op(r.op); hint(msg + " (Ctrl+Z desfaz.)");
        pr.ultRevest = { id: q.id, face: q.face, camada: r.camada != null ? r.camada : q.camada, regiao: q.regiao || 0, comodo: q.tipo === "ambiente" };
        return { ok: true, ref: pr.ultRevest, texto: msg };
      }
      function porPintura(q, item, alt) {
        var p = q && !q.erro ? AP().previa(q, item, alt, ctxPintar(estado())) : null, r = AP().op(q, item, alt, nid), antes = null;
        /* PARTE DO PISO: guarda como o piso estava, para "delimitar" devolver o resto ao que era (e o código do item, para a parte) */
        if (q && !q.erro && q.tipo === "ambiente" && q.campo === "acabPiso" && !q.camada) antes = { material: q.caixa.acabPiso || "", rev: (q.caixa.params && q.caixa.params.revPiso) || null };
        var out = gravarPintura(q, r, item.material + ": " + (p && !p.erro ? AP().etiqueta(p) : r.onde || ""));
        if (out.ok && antes) { out.ref.antes = antes; out.ref.codigo = item.codigo || ""; }
        return out;
      }
      function passoP4(e, hit) {
        var f = ferramenta(), st = estado(), passo = pr.passo, q = pr.p4;
        if (passo === "face" && AP() && (f === "pintar" || f === "remover-pintura")) {
          caixaEsconder(); limparGrupo(grp);
          var al = alvoPintar(null, null, { comodo: f === "remover-pintura" || !!q.rev });
          if (f === "pintar") { var rP = porPintura(al, itemPintar(), alturaPintar()); if (rP.ok && global.BimRevestUI) { try { global.BimRevestUI.aoAplicar(rP.ref); } catch (eRv) {} } }
          else {
            if (al.tipo === "ambiente" && !AP().dados(al)) al = alvoPintar(null, null, {});   /* cômodo sem piso próprio: a pintura é da laje */
            gravarPintura(al, al.erro ? al : AP().remover(al), "Pintura removida");
          }
          api.fechou(); return true;
        }
        var sp = pontoSnap(e, hit), p = sp ? sp.p : null, id = idDoHit(), tol = sp ? Math.max(sp.tol, 0.08) : 0.3;
        limparGrupo(grp); caixaEsconder();
        if (passo === "linhaRef") {
          /* AL no 3D: a aresta HORIZONTAL do topo/base (parede, pilar, laje, viga) é uma referência de COTA (js/bimalinhar3dui.js);
             longe dela (meio da face, quina vertical) segue o Alinhar em planta de sempre */
          if (f === "alinhar" && A3() && A3().cliqueRef(e, hit || (api.hits() && api.hits()[0]))) return true;
          var sr = p && Pr().segmentoPerto(st, p, tol, { avaliar: api.avaliar, excluir: semOcultos() });
          if (!sr && f === "alinhar") { var hf = pontoNaFace(hit); if (hf) sr = Pr().segmentoPerto(st, hf, 0.1, { avaliar: api.avaliar, excluir: semOcultos() }); }
          if (!sr) { hint("Não achei linha perto do clique: clique numa face, no eixo de uma parede ou num eixo da grade."); return true; }
          q.ref = sr; pr.pts = [p]; irPara(f === "alinhar" ? "linhaAlvo" : "alvoV"); return true;
        }
        if (passo === "linhaAlvo") {
          if (q.ref && q.ref.corte && A3() && A3().cliqueAlvo(e, hit || (api.hits() && api.hits()[0]))) return true;
          if (q.ref && q.ref.corte) { hint("Alinhar: a referência é uma COTA (" + q.ref.rotulo + "): clique o topo ou a base da parede no corte ou no 3D. Esc recomeça."); return true; }
          var sa = p && Pr().segmentoPerto(st, p, tol, { avaliar: api.avaliar, excluir: semOcultos(q.ref), paralelaA: f === "alinhar" ? q.ref : null });
          if ((!sa || sa.id == null) && f === "alinhar") { var hf2 = pontoNaFace(hit); if (hf2) sa = Pr().segmentoPerto(st, hf2, 0.1, { avaliar: api.avaliar, excluir: semOcultos(q.ref), paralelaA: f === "alinhar" ? q.ref : null }); }
          if (!sa || sa.id == null) { hint("Clique a linha de uma peça criada no OrçaPRO."); return true; }
          var refA = q.ref;
          if (aplicarP4(Pr().opAlinhar(st, refA, sa), "Alinhado")) oferecerCadeado(st, refA, sa);
          return true;
        }
        if (PASSO_PECA[passo]) { if (id == null || (!p && passo !== "pecaF")) { hint(DICA[passo]); return true; } return passoPecaEm(passo, id, p); }
        if (passo === "fonte") {
          if (id == null) { hint("Clique numa peça criada no OrçaPRO."); return true; }
          q.fonte = id; pr.pts = [p || { x: 0, z: 0 }];
          if (f === "corresp-tipo") { irPara("alvoT"); return true; }
          var np = Pr().pontosSimilar((st.caixas || []).concat(st.familias || []).filter(function (x) { return x.id === id; })[0]);
          if (!np) { var r0 = Pr().opSimilar(st, id, [], nid); hint(r0.erro || "Esta peça não tem Criar similar."); q.fonte = null; pr.pts = []; return true; }
          q.pts = []; irPara("pS1"); return true;
        }
        if (passo === "pS1" || passo === "pS2") {
          if (!p) return true;
          q.pts.push(p);
          var el0 = (st.caixas || []).concat(st.familias || []).filter(function (x) { return x.id === q.fonte; })[0], need = Pr().pontosSimilar(el0);
          if (q.pts.length < need) { pr.pts = [p]; irPara("pS2"); return true; }
          var fonte = q.fonte, rs = Pr().opSimilar(st, fonte, q.pts, nid);
          if (aplicarP4(rs, "Peça similar criada", true)) { q.pts = []; pr.pts = []; irPara("pS1"); q.fonte = fonte; }
          else { q.pts = []; irPara("pS1"); }
          return true;
        }
        if (passo === "alvoT") { if (id == null) { hint(DICA.alvoT); return true; } aplicarP4(Pr().opCorresponderTipo(st, q.fonte, id, nid), "Tipo correspondido", true); return true; }
        if (passo === "baseE") { if (!p) return true; aplicarP4(Pr().opEscala(st, pr.sel, p, q.fator), "Escala " + String(q.fator).replace(".", ",") + "×"); return true; }
        if (passo === "canto") {
          var ct = p && Pr().cantoPerto(st, p, 1.2);
          if (!ct) { hint("Não achei canto de duas paredes perto do clique."); return true; }
          var A0 = caixaDe(st, ct.a), B0 = caixaDe(st, ct.b), dono = String(ct.a) < String(ct.b) ? A0 : B0, outro = dono === A0 ? B0 : A0;
          aplicarP4({ op: { op: "ajustar", id: dono.id, campos: { uniao: { com: outro.id, modo: q.juntaModo } } } }, "Junta: " + MODOS_JUNTA.filter(function (m) { return m[0] === q.juntaModo; })[0][1], true);
          return true;
        }
        if (passo === "pecaU1") {
          var cid = id != null ? caixaDe(st, id) : null;
          if (f === "alternar-uniao" && p && (!cid || cid.tipo === "parede")) {
            var c2 = Pr().cantoPerto(st, p, 0.8);
            if (c2) { aplicarP4({ op: { op: "alternarUniao", a: c2.a, b: c2.b } }, "Ordem de união alternada: agora passa a outra parede", true); return true; }
          }
          if (id == null) { hint(DICA.pecaU1); return true; }
          q.a = { id: id, p: p }; pr.pts = [p || { x: 0, z: 0 }]; irPara("pecaU2"); return true;
        }
        if (passo === "pecaU2") {
          if (id == null || !q.a) { hint(DICA.pecaU2); return true; }
          if (id === q.a.id) { hint("Clique OUTRA peça."); return true; }
          var opU = { alternarUniao: "alternarUniao", "unir-geo": "unirGeometria", "desunir-geo": "desunirGeometria", "alternar-uniao": "alternarUniao" }[f];
          aplicarP4({ op: { op: opU, a: q.a.id, b: id } }, { alternarUniao: "Ordem de união alternada", unirGeometria: "Unidas (a de maior prioridade corta a outra)", desunirGeometria: "Desunidas" }[opU]);
          return true;
        }
        if (passo === "face") {
          var cf = id != null ? caixaDe(st, id) : null, P3 = pontoDoHit(), BP = Pt();
          if (!cf || !P3 || !BP) { hint("Clique na face de uma parede ou laje criada no OrçaPRO."); return true; }
          var fd = BP.faceDoPonto(cf, P3);
          if (!fd || !(BP.FACES[cf.tipo] || []).length) { hint("Pintar vale para a face da parede (externa/interna) e da laje (superior/inferior)."); return true; }
          if (f === "dividir-face") {
            if (cf.tipo !== "parede") { hint("Dividir face (barrado) vale para a face da parede."); return true; }
            var atual = ((cf.divFaces || {})[fd.face] || []).slice();
            if (atual.some(function (h0) { return Math.abs(h0 - q.barrado) < 1e-3; })) { hint("A face já está dividida a " + fmt(q.barrado) + " m."); return true; }
            atual.push(q.barrado); atual.sort(function (x, y) { return x - y; });
            aplicarP4({ op: { op: "dividirFace", id: id, face: fd.face, alturas: atual } }, BP.ROTULO_FACE[fd.face] + " dividida a " + fmt(q.barrado) + " m", true);
          }
          return true;
        }
        return false;
      }
      /* o material de UM acabamento no 3D: o do catálogo (js/bimacabvis.js: cor sRGB + textura da biblioteca) ou, para um nome
         que o catálogo não conhece, a cor que o js/bimpintar.js dá — sempre com luz (antes: MeshBasicMaterial, cor chapada) */
      function materialAcab(nome, cor, sobre) {
        var AV = global.BimAcabVis, ent = AV ? AV.porNome(nome) : null;
        if (!ent) { var hex = "#" + new THREE.Color(cor).getHexString(); ent = { id: "cor:" + hex, rotulo: String(nome || "Pintura"), cor: hex, slug: "", rug: 0.85, met: 0 }; }
        return api.acabMat ? api.acabMat(ent, sobre) : new THREE.MeshStandardMaterial({ color: new THREE.Color(cor), side: THREE.DoubleSide, polygonOffset: sobre, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      }
      /* o piso de cada ambiente: película horizontal no contorno calculado (com os furos), no material do acabPiso */
      function desenharPisos(st) {
        limparGrupo(pisoGrp);
        var AV = global.BimAcabVis; if (!previa() || !AV) return;
        /* o ralo/caixa sifonada corta o piso acabado também: a película do ambiente leva o furo derivado (js/bimedit.js furosDosRalos) */
        var furosRalo = []; try { furosRalo = global.BimEdit && global.BimEdit.furosDosRalos && api.avaliar ? global.BimEdit.furosDosRalos(st, api.avaliar) : []; } catch (eFr) { furosRalo = []; }
        (st.ambientes || []).forEach(function (a) {
          if (global.BimRevestCena && global.BimRevestCena.volumeDoComodo(a, "acabPiso")) return;   /* o piso com volume é da cena (js/bimrevest3d.js): a película por baixo dele piscaria */
          var c = a && a.calc, ent = AV.resolver(a && a.acabPiso, "piso");
          if (!c || !ent || !c.contorno || c.contorno.length < 3) return;
          /* PARTE DO PISO: com partes delimitadas, a película é o que SOBRA do piso (já com furos e ralos recortados, em pedaços convexos):
             inteira, ela ficava 1 mm acima das partes e as escondia */
          var livre = global.BimRevestCena && global.BimRevestCena.pisoLivre ? global.BimRevestCena.pisoLivre(a, furosRalo) : null;
          if (livre && !livre.length) return;
          var sh = livre ? livre.map(function (L) { return new THREE.Shape(L.map(function (q) { return new THREE.Vector2(q.x, q.z); })); }) : new THREE.Shape(c.contorno.map(function (q) { return new THREE.Vector2(q.x, q.z); }));
          if (!livre) (c.furos || []).forEach(function (F) { if (F && F.length > 2) sh.holes.push(new THREE.Path(F.map(function (q) { return new THREE.Vector2(q.x, q.z); }))); });
          /* só o ralo deste ambiente (centro dentro do contorno, na cota do piso) e uma vez por ralo; o 2º furo no mesmo ralo (várias lajes) não repete */
          var vistosA = {};
          if (!livre) furosRalo.forEach(function (fr) {
            if (vistosA[fr.ralo] || Math.abs((+fr.y || 0) - (+c.base || 0)) > 0.5 || !fr.pts || fr.pts.length < 3) return;
            var dentro = false, ct = c.contorno, i, j;
            for (i = 0, j = ct.length - 1; i < ct.length; j = i++) { if (((ct[i].z > fr.z) !== (ct[j].z > fr.z)) && (fr.x < (ct[j].x - ct[i].x) * (fr.z - ct[i].z) / (ct[j].z - ct[i].z) + ct[i].x)) dentro = !dentro; }
            if (!dentro) return;
            vistosA[fr.ralo] = 1;
            sh.holes.push(new THREE.Path(fr.pts.map(function (q) { return new THREE.Vector2(q.x, q.z); })));
          });
          var g = new THREE.ShapeGeometry(sh), ps = g.attributes.position, y = (+c.base || 0) + 0.004;
          for (var i = 0; i < ps.count; i++) ps.setXYZ(i, ps.getX(i), y, ps.getY(i));
          g.computeVertexNormals(); g.computeBoundingSphere();
          var m = new THREE.Mesh(g, materialAcab(ent.rotulo, ent.cor, true)); m.renderOrder = 1; m.userData = { acabPiso: a.id }; m.raycast = function () {};
          pisoGrp.add(m);
          if (api.acabRegistrar) api.acabRegistrar(m);
        });
      }
      /* o material pintado no 3D: uma película 3 mm fora da face, com os vãos furados */
      function desenharPinturas(st) {
        limparGrupo(pintGrp);
        var BP = Pt(); if (!previa() || !BP || !global.BimArq) return;
        var cxs = (st.caixas || []).filter(function (c) { return c && c.pinturas; }), pls = (st.platibandas || []).filter(function (p) { return p && p.ok && p.pinturas; }); if (!cxs.length && !pls.length) return;
        var vz = {}; try { vz = global.BimEdit.vaosDasParedes(st, api.avaliar) || {}; } catch (eV) { vz = {}; }
        cxs.forEach(function (c) {
          BP.regioes(c, vz[c.id] ? vz[c.id].aceitos : null, st).forEach(function (r) {
            if (r.camada) return;   /* a aplicação com altura ou contorno (e a pedra) vem da cena, js/bimrevest3d.js */
            var d = BP.desenhoRegiao(c, r.face, r.regiao, vz[c.id] ? vz[c.id].aceitos : null); if (!d) return;
            var mat = materialAcab(r.material, r.cor, true);
            var g = null;
            if (d.laje) {
              var C = c.contorno ? c.contorno.map(function (q) { return [q.x, q.z]; }) : (function () { var f = global.BimArq.frameDe(c); return [[-f.L / 2, -f.t / 2], [f.L / 2, -f.t / 2], [f.L / 2, f.t / 2], [-f.L / 2, f.t / 2]].map(function (q) { return global.BimArq.aMundo(f, q[0], q[1]); }); })();
              var sh = new THREE.Shape(C.map(function (q) { return new THREE.Vector2(q[0], q[1]); }));
              (c.furos || []).forEach(function (F) { sh.holes.push(new THREE.Path(F.pts.map(function (q) { return new THREE.Vector2(q.x, q.z); }))); });
              g = new THREE.ShapeGeometry(sh);
              var pos = g.attributes.position; for (var i = 0; i < pos.count; i++) { var x = pos.getX(i), y = pos.getY(i); pos.setXYZ(i, x, d.y, y); }
            } else {
              var sh2 = new THREE.Shape(d.poli.map(function (q) { return new THREE.Vector2(q[0], q[1]); }));
              d.furos.forEach(function (F) { sh2.holes.push(new THREE.Path(F.map(function (q) { return new THREE.Vector2(q[0], q[1]); }))); });
              var sob = c.revests && global.BimRevestCena ? global.BimRevestCena.resto(c, r.face, d, vz[c.id] ? vz[c.id].aceitos : null) : null;
              if (sob) {   /* só o que a pedra não cobre: a tinta e o azulejo delimitado na mesma lâmina de 3 mm piscavam um por cima do outro */
                if (!sob.idx.length) return;
                var p3 = [], uv3 = []; for (var z3 = 0; z3 < sob.pos.length; z3 += 2) { p3.push(sob.pos[z3], sob.pos[z3 + 1], 0); uv3.push(sob.pos[z3], sob.pos[z3 + 1]); }
                g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p3, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv3, 2)); g.setIndex(sob.idx);
              } else g = new THREE.ShapeGeometry(sh2);
              var ps = g.attributes.position; for (var j = 0; j < ps.count; j++) { var u = ps.getX(j), yy = ps.getY(j), w3 = global.BimArq.aMundo(d.frame, u, d.w); ps.setXYZ(j, w3[0], yy, w3[1]); }
            }
            g.computeVertexNormals(); g.computeBoundingSphere();
            var m = new THREE.Mesh(g, mat); m.renderOrder = 2; m.userData = { p4Pintura: c.id, face: r.face, regiao: r.regiao }; m.raycast = function () {};
            pintGrp.add(m);
            if (api.acabRegistrar) api.acabRegistrar(m);
          });
        });
        /* REQUADRO POR FACE (29/10/2026): ombreiras, verga e peitoril de cada vão, divididos no plano do caixilho — a metade de fora leva o
           acabamento da face "fora", a de dentro o da face "dentro" (js/bimpintar.js › requadros). Mesma marca p4Pintura das películas de
           face (o Twinmotion e o render leem o material pelo nome da face), mais `requadro` para o nome ser próprio. */
        if (BP.requadros) cxs.forEach(function (c) {
          var ac = vz[c.id] ? vz[c.id].aceitos : null; if (!ac || !ac.length) return;
          var porMat = {};
          BP.requadros(c, ac, st).forEach(function (q) {
            var k = q.face + "|" + q.regiao + (q.neutro ? "|n" : ""); (porMat[k] = porMat[k] || { q: q, pos: [], idx: [], uv: [] });
            var G = porMat[k], b0 = G.pos.length / 3, P = q.quad;
            P.forEach(function (p) { G.pos.push(p[0], p[1], p[2]); });
            var a = P[0], b = P[1], d = P[3], lu = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2) + Math.pow(b[2] - a[2], 2)), lv = Math.sqrt(Math.pow(d[0] - a[0], 2) + Math.pow(d[1] - a[1], 2) + Math.pow(d[2] - a[2], 2));
            G.uv.push(0, 0, lu, 0, lu, lv, 0, lv); G.idx.push(b0, b0 + 1, b0 + 2, b0, b0 + 2, b0 + 3);
          });
          Object.keys(porMat).forEach(function (k) {
            var G = porMat[k], mat = materialAcab(G.q.material, G.q.cor, true);
            var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(G.pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(G.uv, 2)); g.setIndex(G.idx); g.computeVertexNormals(); g.computeBoundingSphere();
            var m = new THREE.Mesh(g, mat); m.renderOrder = 2; m.userData = { p4Pintura: c.id, face: G.q.face, regiao: G.q.regiao, requadro: true, matNome: G.q.material, neutro: !!G.q.neutro }; m.raycast = function () {};
            pintGrp.add(m);
            if (api.acabRegistrar) api.acabRegistrar(m);
          });
        });
        /* a platibanda pintada: um quadrilátero por trecho, 3 mm fora da face (externa ou interna) */
        pls.forEach(function (p) {
          BP.regioes(p, null, st).forEach(function (r) {
            var mat = materialAcab(r.material, r.cor, true), pos = [], idx = [], uv = [];
            BP.quadsPlatibanda(p, r.face).forEach(function (q) {
              var b0 = pos.length / 3, lq = Math.sqrt(Math.pow(q[1][0] - q[0][0], 2) + Math.pow(q[1][2] - q[0][2], 2)), hq = q[3][1] - q[0][1];
              q.forEach(function (v) { pos.push(v[0], v[1], v[2]); }); uv.push(0, 0, lq, 0, lq, hq, 0, hq);   /* UV em metros: a textura da biblioteca escala por metro */
              idx.push(b0, b0 + 1, b0 + 2, b0, b0 + 2, b0 + 3);
            });
            if (!idx.length) return;
            var g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); g.computeBoundingSphere();
            var m = new THREE.Mesh(g, mat); m.renderOrder = 2; m.userData = { p4Pintura: p.id, face: r.face, regiao: 0 }; m.raycast = function () {};
            pintGrp.add(m);
            if (api.acabRegistrar) api.acabRegistrar(m);
          });
        });
      }
      function criarCota(off) {
        var r = Pr().opCota(V3(pr.pts[0]), V3(pr.pts[1]), off, nid("e"));
        if (aplicarResultado(r, "Cota de " + fmt(Pr().distAng(pr.pts[0], pr.pts[1]).dist) + " m gravada")) { limparGrupo(grp); reiniciarPasso(); }
      }
      /* fantasma: a pegada do que vai mudar, já transformada */
      function fantasma(p) {
        var f = ferramenta(), T = null;
        if ((pr.passo === "destino") && pr.pts[0]) T = { tipo: "mover", dx: p.x - pr.pts[0].x, dz: p.z - pr.pts[0].z };
        else if (pr.passo === "eixo2" && pr.pts[0] && (Math.abs(p.x - pr.pts[0].x) + Math.abs(p.z - pr.pts[0].z)) > 1e-6) T = { tipo: "espelhar", ax: pr.pts[0].x, az: pr.pts[0].z, bx: p.x, bz: p.z, v: 2 };
        else if (pr.passo === "final" && pr.pts[1]) T = { tipo: "girar", cx: pr.pts[0].x, cz: pr.pts[0].z, graus: angRel(pr.pts[0], pr.pts[1], p) };
        var linhas = [];
        if (pr.pts[0] && pr.passo !== "pos") linhas.push([pr.pts[0], p]);
        if (pr.passo === "pos" && pr.pts[1]) { var dc = Pr().desenhoCota({ a: pr.pts[0], b: pr.pts[1], off: Pr().offsetCota(pr.pts[0], pr.pts[1], p) }); if (dc) linhas.push([dc.l1, dc.l2], dc.e1, dc.e2); }
        if (pr.passo === "final" && pr.pts[1]) linhas.push([pr.pts[0], pr.pts[1]]);
        var l = segs(linhas, matLinha, edit.base + 0.02); if (l) grp.add(l);
        var instIds = instSel();   /* F2: tubo, peça e registro selecionados aparecem na prévia */
        if (!T || f === "cota" || (!pr.sel.length && !instIds.length)) return;
        var Ts = f === "matriz" ? Pr().passosMatriz({ tipo: "linear", n: pr.mat.n, dx: T.dx, dz: T.dz }) : [T], ar = [], st = estado();
        var geoS = Pr().geometria(st, {}).els.filter(function (g) { return pr.sel.indexOf(g.id) >= 0; });
        Ts.forEach(function (Tk) { geoS.forEach(function (g) { g.segs.forEach(function (s) { if (s.k !== "eixo") ar.push([Pr().ponto(s.a, Tk), Pr().ponto(s.b, Tk)]); }); }); });
        Ts.forEach(function (Tk) { Pr().segmentosInst(st, instIds, Tk).forEach(function (sg) { ar.push(sg); }); });
        var lf = segs(ar, matFant, edit.base + 0.03); if (lf) grp.add(lf);
        /* VÍNCULOS: no Mover, as que acompanham em laranja */
        if (f === "mover" && T.tipo === "mover" && pr.sel.length) previaVinc(st, { op: "transformar", ids: pr.sel.slice(), T: T, copia: false }, null, pr.sel);
      }
      /* rubber band das ferramentas de sempre (parede, viga, laje, cobertura) */
      function elastico(p) {
        if (!edit.p1) return;
        var b = { x: edit.p1.x, z: edit.p1.z }, ls;
        if (edit.sub === "laje" || edit.sub === "cobertura") ls = [[b, { x: p.x, z: b.z }], [{ x: p.x, z: b.z }, p], [p, { x: b.x, z: p.z }], [{ x: b.x, z: p.z }, b]];
        else ls = [[b, p]];
        var l = segs(ls, matLinha, edit.base + 0.02); if (l) grp.add(l);
        if (edit.sub === "parede" && api.paredePrevia) api.paredePrevia(edit.p1, p);   /* PAREDE: o corpo dela, com as camadas, do lado certo da linha puxada */
        if (edit.sub === "inst" && api.tuboPrevia) api.tuboPrevia(edit.p1, p);   /* TUBO: a prévia real (largura do DE, cor do sistema, joelho/tê) — js/bimtuboprevia.js */
      }

      /* --------------------------------------------- cotas permanentes 3D */
      function desenharCotas(st) {
        limparGrupo(cotasGrp);
        if (!previa()) return;
        (st.cotas || []).forEach(function (c) {
          var dc = Pr().desenhoCota(c); if (!dc) return;
          var y = (+c.a.y || 0) + 0.02, tk = 0.12, t1 = [];
          /* tique oblíquo nas duas pontas, como na prancha */
          var ux = (dc.l2.x - dc.l1.x) / dc.valor, uz = (dc.l2.z - dc.l1.z) / dc.valor;
          [dc.l1, dc.l2].forEach(function (q) { t1.push([{ x: q.x - (ux + dc.nx) * tk / 2, z: q.z - (uz + dc.nz) * tk / 2 }, { x: q.x + (ux + dc.nx) * tk / 2, z: q.z + (uz + dc.nz) * tk / 2 }]); });
          var ls = segs([[dc.l1, dc.l2], dc.e1, dc.e2].concat(t1), matCota, y); if (ls) { ls.userData.cotaId = c.id; cotasGrp.add(ls); }
          var sp = api.rotulo(fmt(dc.valor) + " m", "#1f6fb2");
          sp.position.set(dc.meio.x + dc.nx * 0.18, y, dc.meio.z + dc.nz * 0.18); sp.userData.cotaId = c.id;
          cotasGrp.add(sp); api.reescalar(sp);
        });
      }

      /* --------------------------------------------- teclado */
      function tab3d() {
        var sp = pr.ult, ee = pr.ultE;
        if (!ativo() || !edit.sub || /^(cota|inst|telhado)/.test(edit.sub) || !sp || !sp.lista || sp.lista.length < 2 || !ee) return false;   /* cota, tubo e telhado têm o Tab deles */
        try { var alvo = document.elementFromPoint(ee.clientX, ee.clientY); if (!alvo || !host().contains(alvo)) return false; } catch (eT) { return false; }
        Pr().escolherCiclo(pr.ciclo, sp.lista, { x: ee.clientX, y: ee.clientY }, true);
        self.mover(ee);   /* refaz o ponto com o candidato escolhido: marcador, guias e elástico */
        return true;
      }
      function digitandoFora(t) { return t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable) && !caixa.contains(t); }
      document.addEventListener("keydown", function (e) {
        if (!ativo()) return;
        var alvo = e.target || {};
        if (digitandoFora(alvo) || caixa.contains(alvo)) return;
        /* F3 com a barra de baixo na tela: quem atende é ela (js/bimbarrasnaps.js — F3 snap, F8 ortogonal),
           senão o F3 alternava duas vezes (aqui e lá) e ficava como estava */
        if (e.key === "F3") { if (global.BimBarraSnaps && global.BimBarraSnaps.atendeTeclas && global.BimBarraSnaps.atendeTeclas()) return; e.preventDefault(); e.stopPropagation(); alternarSnaps(); return; }
        /* TAB (23/10/2026): há mais de um encaixe sob o cursor — passa para o próximo. Sem candidato extra, o Tab segue como sempre. */
        if (e.key === "Tab" && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey && tab3d()) { e.preventDefault(); e.stopPropagation(); return; }
        /* Esc, um passo por vez: 1) desfaz o ponto já clicado; 2) sai da
           ferramenta (o editor continua aberto); 3) limpa a seleção; 4) só então o Esc de
           sempre (fecha o editor). Parede/viga com o traço aberto: o Esc de sempre encerra o traço. */
        if (e.key === "Escape") {
          pr.tecla = "";   /* o Esc zera as letras já digitadas: "W", Esc, "A" não é WA */
          if (pr.arrasto) { pr.arrasto = null; posicionar(); e.stopPropagation(); return; }
          if (a3 && a3.arrastando()) { e.preventDefault(); e.stopPropagation(); a3.cancelar(); return; }
          if (ferramenta() && pr.pts.length) { e.preventDefault(); e.stopPropagation(); cancelarPasso(); hint("Passo cancelado. Esc de novo sai da ferramenta."); return; }
          if (edit.sub && !edit.p1) {
            e.preventDefault(); e.stopPropagation(); api.desarmar();
            try { if (global.BimRibbon) global.BimRibbon.desligarTodas(); if (global.BimShell && global.BimShell.pintarFita) global.BimShell.pintarFita(); } catch (eR) {}
            hint("Ferramenta encerrada. Esc de novo " + (pr.sel.length ? "limpa a seleção." : "fecha o editor.")); return;
          }
          if (!edit.sub && pr.sel.length) { e.preventDefault(); e.stopPropagation(); selDefinir([]); return; }
          return;
        }
        if (e.key === "Enter") {
          var f = ferramenta();
          if (f && pr.passo === "sel" && (pr.sel.length || instSel().length)) { e.preventDefault(); e.stopPropagation(); proximo(); return; }
          if (f === "cota" && pr.passo === "pos") { e.preventDefault(); e.stopPropagation(); criarCota(0.5); return; }
          if (baseAtual() && (inComp.value || inAng.value)) { e.preventDefault(); e.stopPropagation(); confirmarDigitado(); return; }
          return;
        }
        if ((e.key === "Delete" || e.key === "Del") && !edit.sub && pr.sel.length) {
          e.preventDefault(); e.stopPropagation();
          var stD = estado(), fix = pr.sel.filter(function (id) { return Pr().fixado(stD, id); }), lib = pr.sel.filter(function (id) { return fix.indexOf(id) < 0; });   /* P4: fixada não sai */
          /* SELECIONAR INSTÂNCIAS (js/bimselinst.js): parte de uma PEÇA PRONTA selecionada → pergunta antes
             (só as selecionadas ou a peça pronta inteira); o resto segue o Delete de sempre */
          try { if (global.BimSelInst && global.BimSelInst.interceptarApagar && global.BimSelInst.interceptarApagar(pr.sel.slice())) return; } catch (eSI) {}
          /* UM lote para a seleção inteira: cada op refaz a cena toda (editRebuild), e apagar 276 peças uma a uma
             travava o sistema por minutos (o Rogério achou em 12/10/2026). Um Ctrl+Z desfaz tudo de uma vez. */
          var opsD = lib.map(function (id) { return { op: "apagar", id: id }; });
          /* eletrica-v2 L6: apagar o aparelho oferece apagar o ponto elétrico dele (EleAparelhos.aoApagar; mesmo lote, um Ctrl+Z) */
          try { var oEl = global.EleAparelhos && global.EleAparelhos.aoApagar && global.BIM ? global.EleAparelhos.aoApagar(global.BIM.editarOps(), opsD, function (f, t, i) { return global.BIM.familiaAvaliar(f, t, i); }, (global.BIM.editarEstado && global.BIM.editarEstado() || {}).estado) : null; if (oEl && global.confirm(oEl.texto)) oEl.ops.forEach(function (x) { opsD.push(x); }); } catch (eEl) {}
          if (opsD.length === 1) api.op(opsD[0]);
          else if (opsD.length) api.op({ op: "lote", id: "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), origem: "modificar", pedido: "Apagar " + opsD.length + " elementos", ops: opsD });
          hint(lib.length + " elemento(s) apagado(s)" + (lib.length > 1 ? " (Ctrl+Z desfaz de uma vez)." : " (Ctrl+Z desfaz).") + (fix.length ? " " + fix.length + " fixado(s) ficou(aram): use Desafixar antes." : "")); return;
        }
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        /* número com um traço em andamento: vai direto para a caixa */
        if (baseAtual() && /^[0-9.,-]$/.test(e.key)) {
          e.preventDefault(); e.stopPropagation();
          var alvoIn = campos() === "ang" ? inAng : inComp;
          if (caixa.style.display === "none" && pr.ultP) caixaMostrar(null, baseAtual(), pr.ultP);
          caixa.style.display = "flex"; alvoIn.focus(); alvoIn.value += e.key; return;
        }
        /* atalhos de duas letras (convenção de mercado): MV, CO, MM, RO, AR, DI, WA */
        letrasDoAtalho(e);
      }, true);
      /* As duas letras (06/11/2026, pedido do Rogério: "apertei WA e não abriu para fazer as paredes").
         ⚠ ANTES esta parte só rodava com o editor LIGADO (`ativo()` exige `edit.on`): com o 3D na tela e nenhuma
         ferramenta aberta — o estado em que a pessoa mais usa o WA — a tecla não fazia nada. Três Esc seguidos (o 3º fecha
         o editor) deixavam todos os atalhos mortos até clicar numa ferramenta. O `api.armar` já liga o editor sozinho,
         então a tecla vale também com ele fechado, DESDE QUE o 3D esteja na tela e a pessoa não esteja digitando,
         voando (W/A/S/D são do voo) nem com uma janela aberta. */
      /* ferramenta do editor → comando da fita (Pr().FITA: cm.sub → cm.id; sem par, o próprio nome) */
      function motivoDoAtalho(sub) {
        try {
          var R = global.BimRibbon, F = Pr().FITA, id = null;
          if (!R || !R.disponibilidade) return "";
          if (F) Object.keys(F).forEach(function (g) { (F[g] || []).forEach(function (cm) { if (!id && cm && cm.sub === sub) id = cm.id; }); });
          if (!id) id = sub;
          if (!R.comando(id)) return "";
          var d = R.disponibilidade(id);
          return d.ok || d.emBreve ? "" : d.motivo;
        } catch (eM) { return ""; }
      }
      function letrasDoAtalho(e) {
        if (!/^[a-zA-Z]$/.test(e.key) || e.repeat) return;   /* tecla segurada não conta: segurar W e tocar A não é WA */
        var agora = Date.now(), k = e.key.toUpperCase();
        var ocupados = null; try { var IT = global.BimInstTipos; ocupados = IT && IT.atalhos ? IT.atalhos() : null; } catch (eIT) { ocupados = null; }
        var pt = BimPrecisaoUI.parTecla(pr.tecla, agora - pr.teclaT, k, ocupados);
        pr.tecla = (agora - pr.teclaT < 1200 ? pr.tecla : "") + k; pr.teclaT = agora;
        if (pt.doOutro && !Pr().ATALHOS[pt.par] && !(Pr().ATALHOS_CMD && Pr().ATALHOS_CMD[pt.par])) { pr.tecla = pt.buffer; return; }   /* o par é de OUTRO dono: o editor esquece as letras e deixa passar */
        var sub = Pr().ATALHOS[pr.tecla.slice(-2)];
        if (sub) {
          e.preventDefault(); e.stopPropagation(); pr.tecla = "";
          /* o atalho arma a ferramenta do editor direto, sem passar pela fita: a mesma pergunta que apaga o botão vale aqui */
          var nao = motivoDoAtalho(sub);
          if (nao) { var SHa = global.BimShell; if (SHa && SHa.status) SHa.status(nao); try { if (global.UI && UI.toast) UI.toast(nao, "aviso"); } catch (eT) {} return; }
          if (edit.sub !== sub) api.armar(sub); return;
        }
        /* o atalho que abre um COMANDO da fita (ELEVAR: EL → o diálogo do js/bimelevarui.js) */
        var cmdA = Pr().ATALHOS_CMD && Pr().ATALHOS_CMD[pr.tecla.slice(-2)];
        if (cmdA && global.BimShell && global.BimShell.executar) { e.preventDefault(); e.stopPropagation(); pr.tecla = ""; global.BimShell.executar(cmdA); return; }
      }
      /* o 3D está na tela? (o host fica escondido quando outro módulo está aberto) */
      function bimNaTela() { var h = host(), raiz = h && h.closest ? (h.closest(".bim-revit") || h) : h; return !!(raiz && raiz.isConnected && raiz.getClientRects().length); }
      document.addEventListener("keydown", function (e) {
        if (ativo() || !previa() || S.alive === false) return;   /* com o editor ligado quem atende é o ouvinte de cima */
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (!/^[a-zA-Z]$/.test(e.key)) { if (e.key === "Escape") pr.tecla = ""; return; }
        var alvo = e.target || {};
        if (digitandoFora(alvo) || caixa.contains(alvo)) return;
        if ((S.fly && S.fly.on) || (S.xr && S.xr.on)) return;   /* voando/em RV: W, A, S, D são de andar */
        try { if (document.getElementById("modal-bg")) return; } catch (eM) {}
        /* diálogo/lista aberta (o de tipo, o do Traçar…) também é dono do teclado: W, A… são letras dele (revisão 1.2.253) — só conta se estiver à vista */
        try { if ([].slice.call(document.querySelectorAll('[aria-modal="true"], .rv-tlist, #hid-tracar')).some(function (el) { return el.getClientRects().length > 0 && (window.getComputedStyle(el).visibility !== "hidden"); })) return; } catch (eD) {}
        if (!bimNaTela()) return;
        letrasDoAtalho(e);
      }, true);

      /* --------------------------------------------- o que bim.js chama */
      /* a trava muda NA HORA ao apertar/soltar Ctrl ou Shift: refaz o último ponto do mouse com as teclas novas */
      if (CR() && CR().aoMudar) CR().aoMudar(function (ev, t) {
        try {
          if (!ativo() || !pr.ultE || !edit.sub || !baseAtual()) return;
          self.mover({ clientX: pr.ultE.clientX, clientY: pr.ultE.clientY, pointerType: pr.ultE.pointerType, shiftKey: !!t.shift, ctrlKey: !!t.ctrl, metaKey: false });
        } catch (eT) {}
      });
      var self = {
        ativo: ativo,
        /* pointermove do canvas: true = tratado aqui (o handler de sempre sai) */
        mover: function (e) {
          if (!ativo()) return false;
          pendurar();
          /* ÍMÃ DA PAREDE (29/12/2026, js/biminstcolocar.js): a peça já está pregada na face; o encaixe geral ("extensão · cota do piso")
             ficava no cursor, longe dela, e a pessoa achava que era ali que ia cair */
          var TI = global.BimInstColocar && global.BimInstColocar.tela;
          if (TI && TI.engatado && TI.engatado()) {
            api.marcaEsconder(); limparGrupo(grp); caixaEsconder(); etq.style.display = "none";
            pr.ult = null; pr.ultE = { clientX: e.clientX, clientY: e.clientY, shiftKey: !!e.shiftKey, pointerType: e.pointerType };
            return true;
          }
          if (!edit.sub) { if (!pr.cotasTmp.length) api.marcaEsconder(); return true; }
          if (edit.sub === "apagar" || edit.sub === "anotar") return false;   /* elas não usam ponto do plano: o de sempre */
          if (edit.sub === "familia") {
            /* PORTA E JANELA (24/12/2026): o lugar é na parede, não nos encaixes gerais ("Prolongamento" de outra parede não diz nada aqui). O rótulo do
               cursor fala do vão: o meio do trecho, a posição em que o Espaço está, ou por que a peça não cabe */
            var gv = api.ghost(e);
            if (gv) {
              var vz = gv.vao, PMv = global.BimPlantaModelar, tv = vz && PMv && PMv.vaoTexto ? PMv.vaoTexto(vz) : "";
              api.marcaEsconder(); limparGrupo(grp); caixaEsconder();
              pr.ult = null; pr.ultE = { clientX: e.clientX, clientY: e.clientY, shiftKey: !!e.shiftKey, pointerType: e.pointerType };
              if (tv) etiquetaPor(tv, e.clientX, e.clientY, !vz.c.ok); else etq.style.display = "none";
              return true;
            }
          }
          var hit = api.raycast(e.clientX, e.clientY);
          if (AP() && (edit.sub === "pintar" || edit.sub === "remover-pintura")) {   /* a face inteira acende, sem os encaixes de ponto (aqui não há ponto a encaixar) */
            api.marcaEsconder(); if (e.buttons && e.pointerType !== "touch") { realceLimpar(); return true; }   /* girando a vista */
            if (edit.sub === "pintar") { realcePintar(alvoPintar(null, null, { comodo: !!pr.p4.rev }), itemPintar(), alturaPintar(), e.clientX, e.clientY); return true; }
            var tira = alvoPintar(null, null, { comodo: true }); if (tira.tipo === "ambiente" && !AP().dados(tira)) tira = alvoPintar(null, null, {});
            if (AP().dados(tira)) realcePintar(tira, {}, null, e.clientX, e.clientY, true); else realceLimpar();
            return true;
          }
          /* AL no 3D: perto da aresta do topo/base acende o contorno da face (a marca do snap de planta sai) */
          if (ferramenta() === "alinhar" && A3() && A3().hover(e, hit)) { api.marcaEsconder(); limparGrupo(grp); return true; }
          var sp = pontoSnap(e, hit); if (!sp) return true;
          pr.ult = sp; pr.ultE = { clientX: e.clientX, clientY: e.clientY, shiftKey: !!e.shiftKey, pointerType: e.pointerType };
          mostrarMarca(sp);
          adquirir(sp);   /* rastreamento e paralelo: o cursor parado ~0,5 s adquire */
          var base = baseAtual(), pv = sp.p;
          /* parede e viga: a trava orto/ângulo do editor de sempre (botão Orto, ∠) vale também aqui */
          if (!ferramenta() && edit.p1 && (edit.sub === "parede" || edit.sub === "viga" || edit.sub === "inst")) { var q = api.ajustar(V3(sp.p), e); pv = { x: q.x, z: q.z }; }
          /* LINHA-GUIA do tubo no 3D (25/12/2026): com o 1º ponto, a prévia (js/bim.js editTuboPrev) já alinha; antes dele, o marcador vai para o ponto alinhado */
          if (!ferramenta() && edit.sub === "inst" && !edit.p1 && global.BimInstUI && global.BimInstUI.alinharPonto) {
            var al = global.BimInstUI.alinharPonto(null, { x: pv.x, y: edit.base, z: pv.z }, e, { desenhar: true });
            if (al) { pv = al.p; mostrarMarca({ p: pv, tipo: null }); }
          }
          if (ferramenta()) { if (pr.passo !== "sel") fantasma(sp.p); }
          else if (edit.p1) elastico(pv);
          if (base && pr.passo !== "pos") caixaMostrar(e, base, pv);
          else if (!caixa.contains(document.activeElement)) caixa.style.display = "none";
          return true;
        },
        /* refaz o último movimento do mouse (o Espaço mudou a linha da parede ou o lado da folha: a prévia troca com a mão parada) */
        repetir: function () { if (!ativo() || !edit.sub || !pr.ultE) return false; return self.mover({ clientX: pr.ultE.clientX, clientY: pr.ultE.clientY, pointerType: pr.ultE.pointerType, shiftKey: pr.ultE.shiftKey }); },
        /* clique do editor: true = consumido aqui; Vector3 = o ponto (com snap) para a ferramenta de sempre; null = a de sempre decide */
        clique: function (e, hit) {
          if (!ativo()) return null;
          var f = ferramenta();
          if (f && global.HidCantoUI && global.HidCantoUI.engajado()) { hint("Clique em cima do outro tubo. Esc cancela."); return true; }   /* APARAR TUBO (js/hidcantoui.js): com um tubo escolhido, a parede não entra */
          if (!f) {
            if (!edit.sub || edit.sub === "apagar" || edit.sub === "anotar") return null;
            var sp0 = pontoSnap(e, hit); if (!sp0) return null;
            var m0 = m2pPonto(sp0.p); if (m0 === true) return true;   /* MEIO ENTRE 2 PONTOS: o 1º clique só marca */
            caixaEsconder(); limparGrupo(grp);
            api.cotaSnap(!m0 && sp0.sn && sp0.sn.ky === "topo" ? sp0.y : null);   /* a cota do encaixe (prolongamento do topo de OUTRA viga): a viga nasce no topo dela */
            return V3(m0 || sp0.p);
          }
          if (pr.passo === "sel") {
            var id = idDoHit();
            if (id == null) { hint("Só elemento CRIADO no OrçaPRO se transforma (o IFC importado não muda)."); return true; }
            var ja = pr.sel.indexOf(id) >= 0;
            selDefinir(e.ctrlKey || e.metaKey || e.shiftKey ? (ja ? pr.sel.filter(function (x) { return x !== id; }) : pr.sel.concat([id])) : [id]);
            if (!(e.ctrlKey || e.metaKey || e.shiftKey)) proximo();
            else hint(ROT_FERR[f] + ": " + pr.sel.length + " selecionado(s). Enter segue.");
            return true;
          }
          if (P4[pr.passo]) return passoP4(e, hit);   /* P4: peça, linha, face ou canto */
          var sp = pontoSnap(e, hit); if (!sp) { hint("Não achei o ponto no plano de trabalho."); return true; }
          multiDoEvento(f, !!(e && (e.ctrlKey || e.metaKey) && e.altKey));
          var m1 = m2pPonto(sp.p); if (m1 === true) return true;
          limparGrupo(grp); caixaEsconder();
          passoComPonto(m1 || sp.p);
          return true;
        },
        /* PLANTA (js/bimplantamodelar.js): o clique da planta 2D nas ferramentas desta fase — o ponto
           já vem com snap e ângulo, a peça (passo "seleção") vem pela pegada na planta */
        cliquePlanta: function (p, alvoId, mods) {
          if (!ativo()) return false;
          var f = ferramenta(); if (!f) return false;
          if (global.HidCantoUI && global.HidCantoUI.engajado()) { hint("Clique em cima do outro tubo. Esc cancela."); return true; }
          mods = mods || {};
          if (pr.passo === "sel") {
            if (alvoId == null || !existe(alvoId)) { hint("Só elemento CRIADO no OrçaPRO se transforma (o IFC importado não muda)."); return true; }
            var ja = pr.sel.indexOf(alvoId) >= 0, soma = !!(mods.ctrl || mods.shift);
            selDefinir(soma ? (ja ? pr.sel.filter(function (x) { return x !== alvoId; }) : pr.sel.concat([alvoId])) : [alvoId]);
            if (!soma) proximo(); else hint(ROT_FERR[f] + ": " + pr.sel.length + " selecionado(s). Enter segue.");
            return true;
          }
          /* ALINHAR / APARAR na PLANTA (18/10/2026, pedido do Rogério: "AL na planta, no corte e no 3D"): a LINHA mais perto do
             clique (face, eixo de parede, grade, eixo do tubo, da peça, da louça, do conector — js/bimalinharinst.js) */
          if (pr.passo === "linhaRef" || pr.passo === "linhaAlvo") return passoLinhaEm(mods.raw && isFinite(mods.raw.x) ? mods.raw : p, mods.tol);
          /* UNIÃO DE CANTO (20/10/2026): os passos que pedem a PEÇA clicada (Aparar para canto, Aparar vários, Deslocamento, Dividir, Fixar)
             funcionam na PLANTA — a peça sob o clique (alvoId) e o ponto clicado, como o Alinhar já fazia */
          if (PASSO_PECA[pr.passo]) {
            if (alvoId == null || !existe(alvoId)) { hint(DICA[pr.passo]); return true; }
            return passoPecaEm(pr.passo, alvoId, mods.raw && isFinite(mods.raw.x) ? mods.raw : p);
          }
          if (P4[pr.passo]) { hint(ROT_FERR[f] + ": esta etapa pega a face/linha da peça na vista 3D."); return true; }
          multiDoEvento(f, !!(mods.ctrl && mods.alt));
          limparGrupo(grp); caixaEsconder(); passoComPonto(p);
          return true;
        },
        /* o ponto base do passo atual (a planta mede o ângulo a partir dele) */
        basePlanta: function () { return ativo() ? baseAtual() : null; },
        /* clique sem ferramenta: seleciona a peça do editor (Ctrl/Shift soma) */
        selecionar: function (e, hit) {
          if (!ativo()) return;
          var id = hit ? idDoHit() : null;
          if (id == null) { if (pr.sel.length) selDefinir([]); return; }
          var ja = pr.sel.indexOf(id) >= 0;
          selDefinir(e && (e.ctrlKey || e.metaKey || e.shiftKey) ? (ja ? pr.sel.filter(function (x) { return x !== id; }) : pr.sel.concat([id])) : [id]);
          if (pr.sel.length === 1 && pr.cotasTmp.length) hint("Clique numa cota para mudar a distância; arraste as alças para esticar. Delete apaga; CO copia, MV move, RO gira, MM espelha.");
        },
        /* SELECIONAR (09/10/2026, js/bimselecao.js): ARRASTAR a peça selecionada no 3D move — o
           ponto com o snap do que não está andando e o ortogonal/incrementos da barra de opções
           (a configuração de "Mover"); o fantasma é o do Mover; soltar grava UMA op transformar. */
        /* CTRL + ARRASTAR COPIA (#86, 26/10/2026): `opc.copia` — o mesmo arrasto, mas soltar grava a CÓPIA (op transformar com
           copia, a mesma do Copiar) e a original fica onde está. Peça fixada pode ser copiada (a cópia nasce solta). */
        arrastoIniciar: function (e, opc) {
          if (!ativo() || ferramenta() || !pr.sel.length || !global.BimSelecao) return false;
          var st0 = estado(), copia = !!(opc && opc.copia);
          if (!copia && pr.sel.some(function (id) { return Pr().fixado(st0, id); })) { hint("Elemento fixado: use Desafixar antes (a peça fixada não anda)."); return false; }
          var pl = api.planoPonto(e.clientX, e.clientY); if (!pl) return false;
          var geoT = Pr().geometria(st0, { avaliar: api.avaliar }), s = {}; pr.sel.forEach(function (id) { s[id] = 1; });
          var geoSel = { els: geoT.els.filter(function (g) { return s[g.id]; }), segs: geoT.segs.filter(function (g) { return s[g.id]; }), pontos: geoT.pontos.filter(function (g) { return s[g.id]; }) };
          var cur = { x: pl.x, z: pl.z }, sn0 = Pr().snap(cur, geoSel, { tol: tolM(e), tipos: { fim: true, meio: true, centro: true, intersecao: true } });
          var base = sn0 ? { x: sn0.p.x, z: sn0.p.z } : cur;
          pr.mov = { base: base, dest: base, geoSel: geoSel, geo: Pr().geometria(st0, { excluir: pr.sel.slice(), avaliar: api.avaliar }), st: st0, copia: copia };
          if (VUI() && !copia) VUI().preparar(st0);   /* VÍNCULOS: a topologia de antes, uma vez por arraste (a cópia nasce solta: não leva nada) */
          /* ARRASTE ORTOGONAL NO 3D (27/10/2026, js/bimeixo.js): o eixo (X, Z ou Y) sai dos primeiros ~8 px do mouse e fica travado */
          if (global.BimEixo && global.BIM && global.BIM.telaDe && e.clientX != null) { pr.mov.p0px = { x: e.clientX, y: e.clientY }; pr.mov.eixo = null; pr.mov.shiftAnt = false; pr.mov.dy = 0; pr.mov.vet = global.BimEixo.vetores(function (x, y, z) { return global.BIM.telaDe(x, y, z); }, { x: base.x, y: edit.base, z: base.z }); }
          camadaDom.style.display = "none";   /* as alças e cotas temporárias somem enquanto a peça anda */
          return true;
        },
        arrastoMover: function (e) {
          var m = pr.mov; if (!m) return false;
          var pl = api.planoPonto(e.clientX, e.clientY); if (!pl) return true;
          var cfg = global.BimBarraOpcoes && global.BimBarraOpcoes.cfg ? global.BimBarraOpcoes.cfg("mover") : null;
          var EX = m.p0px && m.vet ? global.BimEixo : null, mt = 0, b3 = { x: m.base.x, y: edit.base, z: m.base.z };
          if (EX) {
            var mov = { x: e.clientX - m.p0px.x, y: e.clientY - m.p0px.y }, sh = !!e.shiftKey;
            if (sh && !m.shiftAnt && m.eixo) m.eixo = EX.proximo(m.eixo);
            m.shiftAnt = sh;
            if (!m.eixo) m.eixo = EX.escolher(mov, m.vet);
            if (!m.eixo) { m.dest = m.base; m.dy = 0; EX.esconderGuia(); return true; }   /* ainda nos primeiros ~8 px */
            mt = EX.distancia(mov, m.vet[m.eixo]);
            if (m.eixo === "y") {   /* sobe/desce: soltar grava a op elevar (a mesma do Elevar) */
              m.dest = m.base; m.dy = Math.round(mt * 10000) / 10000;
              EX.mostrarGuia("y", b3, { x: b3.x, y: b3.y + m.dy, z: b3.z }, m.dy);
              try { if (global.BimShell && global.BimShell.status) global.BimShell.status((m.copia ? "Copiar na vertical não existe: solte e use Ctrl+Z, ou troque o eixo com Shift." : (m.dy >= 0 ? "Subindo " : "Descendo ") + fmt(Math.abs(m.dy)) + " m (eixo Y; Shift troca o eixo; Esc cancela).")); } catch (eY) {}
              return true;
            }
            m.dy = 0;
            pl = { x: m.base.x + (m.eixo === "x" ? mt : 0), z: m.base.z + (m.eixo === "z" ? mt : 0) };
          }
          var r = global.BimSelecao.pontoArrasto(m.base, { x: pl.x, z: pl.z }, m.geo, tolM(e), cfg, EX ? false : !!e.shiftKey);
          if (EX) { r = { p: { x: m.base.x + (m.eixo === "x" ? r.p.x - m.base.x : 0), z: m.base.z + (m.eixo === "z" ? r.p.z - m.base.z : 0) }, sn: r.sn }; EX.mostrarGuia(m.eixo, b3, { x: r.p.x, y: b3.y, z: r.p.z }, m.eixo === "x" ? r.p.x - m.base.x : r.p.z - m.base.z); }
          m.dest = r.p;
          mostrarMarca({ p: r.p, sn: r.sn, malha: false });
          var T = { tipo: "mover", dx: r.p.x - m.base.x, dz: r.p.z - m.base.z }, ar = [];
          m.geoSel.segs.forEach(function (sg) { if (sg.k !== "eixo") ar.push([Pr().ponto(sg.a, T), Pr().ponto(sg.b, T)]); });
          var lf = segs(ar, matFant, edit.base + 0.03); if (lf) grp.add(lf);
          var lb = segs([[m.base, r.p]], matLinha, edit.base + 0.02); if (lb) grp.add(lb);
          /* VÍNCULOS: as que acompanham, em laranja, e quantas na barra de estado */
          var rv = (!m.copia && Math.abs(T.dx) + Math.abs(T.dz) > 1e-4) ? previaVinc(m.st, { op: "transformar", ids: pr.sel.slice(), T: T, copia: false }, e, pr.sel) : null;
          if (m.copia) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status("Copiando " + fmt(Math.sqrt(T.dx * T.dx + T.dz * T.dz)) + " m (a original fica; Esc cancela)."); } catch (eC) {} }
          else if (VUI()) { var tv = VUI().textoPrevia(rv, e); try { if (tv && global.BimShell && global.BimShell.status) global.BimShell.status("Movendo " + fmt(Math.sqrt(T.dx * T.dx + T.dz * T.dz)) + " m · " + tv + " (Esc cancela)."); } catch (eS) {} }
          caixaMostrar(e, m.base, r.p);
          try { if (global.BimVaoArr && global.BimVaoArr.arrasteParede) global.BimVaoArr.arrasteParede(pr.sel.length === 1 ? pr.sel[0] : null, T.dx, T.dz); } catch (eVP) {}   /* PAREDE: as cotas ao vivo */
          return true;
        },
        /* opc.copia (VÁRIAS CÓPIAS, Ctrl+Alt no meio do arrasto, js/bim.js): grava como cópia mesmo o arrasto que começou movendo */
        arrastoSoltar: function (e, opc) {
          var m = pr.mov; pr.mov = null;
          if (m && opc && opc.copia && !m.copia) { m.copia = true; m.dy = 0; if (VUI()) VUI().soltar(); }
          try { if (global.BimVaoArr && global.BimVaoArr.arrasteParede) global.BimVaoArr.arrasteParede(null); } catch (eVP) {}
          camadaDom.style.display = ""; limparGrupo(grp); api.marcaEsconder(); caixaEsconder();
          if (global.BimEixo) global.BimEixo.esconderGuia();
          if (!m) return null;
          if (m.dy && Math.abs(m.dy) >= 1e-4 && !m.copia) {   /* ARRASTE ORTOGONAL, eixo Y: sobe/desce com a op elevar (um Ctrl+Z desfaz) */
            if (VUI()) VUI().soltar();
            var okE = !!(global.BIM && global.BIM.editarLote && global.BIM.editarLote({ op: "lote", id: "arry" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "arrastar-y", pedido: "Subir/descer arrastando", ops: [{ op: "elevar", ids: pr.sel.slice(), dy: m.dy }] }));
            hint(okE ? (m.dy > 0 ? "Subiu " : "Desceu ") + fmt(Math.abs(m.dy)) + " m (Ctrl+Z desfaz)." : "Não deu para subir/descer.");
            posicionar(); return { ok: okE };
          }
          var dx = Math.round((m.dest.x - m.base.x) * 10000) / 10000, dz = Math.round((m.dest.z - m.base.z) * 10000) / 10000;
          if (Math.abs(dx) + Math.abs(dz) < 1e-4) { if (VUI()) VUI().soltar(); posicionar(); return null; }
          if (m.copia) return self.api.copiarDesloc(dx, dz, e);
          return self.api.mover(dx, dz, e);
        },
        /* AL E SETAS NO 3D: o Esc da seleção (js/bim.js, captura da janela) cancela o arraste da seta antes de limpar a seleção */
        alinhar3dCancelar: function () { return !!(a3 && a3.arrastando() && a3.cancelar()); },
        arrastoCancelar: function () { if (!pr.mov) return false; pr.mov = null; if (global.BimEixo) global.BimEixo.esconderGuia(); try { if (global.BimVaoArr && global.BimVaoArr.arrasteParede) global.BimVaoArr.arrasteParede(null); } catch (eVP) {} if (VUI()) VUI().soltar(); camadaDom.style.display = ""; limparGrupo(grp); api.marcaEsconder(); caixaEsconder(); posicionar(); return true; },
        /* o modelo foi refeito (op nova, desfazer, refazer, reabrir) */
        aposRebuild: function (st) {
          pr.geo = null; pr.ciclo = {}; realceLimpar(); real.st = null; real.ctx = null;
          var n0 = pr.sel.length;
          pr.sel = pr.sel.filter(function (id) { return !!Pr().tipoNoEstado(st, id); });
          realcar(); desenharCotas(st); montarTemporarias(); pintarOpcoes();
          try { desenharPinturas(st); } catch (eP) {}   /* P4 */
          try { desenharPisos(st); } catch (eAP) {}   /* acabamento visual do piso */
          avisarRevest();   /* o Ctrl+Z pode ter tirado a face que a ficha e a barrinha estavam mexendo */
          if (pr.sel.length !== n0) { try { if (global.BimSelecao && global.BimSelecao.mudou) global.BimSelecao.mudou(); } catch (eSL) {} }
        },
        aoSub: function (sub) {
          pr.pts = []; pr.ciclo = {}; pr.ult = null; caixaEsconder(); limparGrupo(grp); realceLimpar(); avisarRevest();
          limparAdquiridos(); pr.m2p = null;   /* snaps completos: troca de ferramenta zera o que foi adquirido */
          if (!ativo()) {   /* editor desligado: a seleção sai e a peça volta à cor dela */
            pr.sel = []; realcar(); pr.passo = null;
            opcoes.style.display = "none"; painel.style.display = "none"; camadaDom.innerHTML = ""; pr.cotasTmp = []; pr.alcas = []; return;
          }
          if (PASSOS[sub]) reiniciarPasso(); else { pr.passo = null; pintarOpcoes(); }
          /* P4: Fixar/Desafixar com peça já selecionada vale na hora */
          if ((sub === "fixar" || sub === "desafixar") && pr.sel.length) {
            var rF = Pr().opFixar(estado(), pr.sel, sub === "fixar");
            if (rF.op) { api.op(rF.op); hint((sub === "fixar" ? "Fixada(s): " : "Desafixada(s): ") + rF.op.ids.length + " (Ctrl+Z desfaz)."); } else hint(rF.erro);
          }
          montarTemporarias();
        },
        /* para a fita, o e2e e o suporte */
        api: {
          /* SNAPS COMPLETOS: o modo MEIO ENTRE 2 PONTOS (uma vez) e o que o cursor adquiriu (e2e e suporte) */
          m2p: function (on) { if (!ativo() || !edit.sub) { pr.m2p = null; return false; } pr.m2p = on === false ? null : { pts: [] }; if (pr.m2p) hint("Meio entre 2 pontos: clique o 1º ponto."); return !!pr.m2p; },
          adquiridos: function () { return { pontos: pr.adq.map(function (q) { return { x: q.x, z: q.z }; }), paralelos: pr.par.map(function (sg) { return { a: sg.a, b: sg.b, id: sg.id }; }), m2p: pr.m2p ? pr.m2p.pts.length : null }; },
          limparAdquiridos: function () { limparAdquiridos(); return true; },
          painelSnaps: function (on) {
            /* com a barra de baixo (js/bimbarrasnaps.js) os snaps têm UM lugar só: o menu dela.
               A fita (Modificar › Snaps) e quem chamava este painel abrem aquele menu. */
            var BS = global.BimBarraSnaps;
            if (BS && BS.garantir && BS.garantir()) { painel.style.display = "none"; return BS.abrirMenu("snap", on == null ? undefined : !!on); }
            pendurar();
            var abrir = on == null ? painel.style.display !== "block" : !!on;
            if (abrir) pintarPainel();
            painel.style.display = abrir ? "block" : "none";
            return abrir;
          },
          snaps: function (cfg) {
            lerUnico();
            if (cfg) {
              if (cfg.on != null) pr.snapOn = !!cfg.on;
              if (cfg.tipos) Object.keys(cfg.tipos).forEach(function (k) { if (k in pr.tipos) pr.tipos[k] = !!cfg.tipos[k]; });
              if (cfg.grade != null && +cfg.grade >= 0) pr.grade = +cfg.grade;
              guardarPref();
            }
            return { on: pr.snapOn, tipos: JSON.parse(JSON.stringify(pr.tipos)), grade: pr.grade };
          },
          alternarSnaps: alternarSnaps,
          /* PLANTA (js/bimplantamodelar.js) */
          cliquePlanta: function (p, alvoId, mods) { return self.cliquePlanta(p, alvoId, mods); },
          basePlanta: function () { return self.basePlanta(); },
          repetir: function () { return self.repetir(); },   /* a prévia se refaz com o mouse parado (Espaço) */
          ferramenta: function () { return ativo() ? ferramenta() : null; },
          /* ALINHAR NO CORTE/ELEVAÇÃO (12/12/2026, js/bimcortealinharui.js): o passo e a referência ficam AQUI — o Esc (um passo
             por vez), a dica e o "vários seguidos" são os mesmos do Alinhar da planta e do 3D. A referência do corte é uma COTA
             (ref.corte = true, ref.y); ela não vale como linha de planta (passoLinhaEm/passoP4 recusam com a mensagem). */
          corteAlinhar: function () {
            if (!ativo() || ferramenta() !== "alinhar") return null;
            var r = pr.p4.ref;
            return { passo: pr.passo, ref: r && r.corte ? { id: r.id, tipo: r.tipo, face: r.face, y: r.y, rotulo: r.rotulo, vista: r.vista } : null, outraRef: !!(r && !r.corte) };
          },
          corteRef: function (ref) { return refVertical(ref); },
          /* AL e setas no 3D (js/bimalinhar3dui.js): só leitura, para o e2e e o suporte */
          alinhar3d: function () { return A3() ? A3().estado() : null; },
          corteFeito: function (msg) { if (!ativo()) return false; reiniciarPasso(); if (msg) hint(msg); return true; },
          selecionar: function (ids) { selDefinir(ids || []); if (ferramenta()) reiniciarPasso(); return pr.sel.slice(); },
          selecao: function () { return pr.sel.slice(); },
          /* SELECIONAR (js/bimselecao.js): arrastar a seleção na planta/3D e a alça da planta — as MESMAS
             ops do Mover (transformar) e das alças (esticar): Ctrl+Z desfaz */
          /* VÍNCULOS: e = o evento do soltar (Alt segurado = só esta peça); sem evento vale o Alt que a tela viu por último */
          mover: function (dx, dz, e) {
            var r = Pr().opTransformarInst(estado(), pr.sel, { tipo: "mover", dx: Math.round(dx * 10000) / 10000, dz: Math.round(dz * 10000) / 10000 }, false, nid, exInst());
            if (!r || r.erro) { if (VUI()) VUI().soltar(); hint((r && r.erro) || "Não deu para mover."); return { ok: false, erro: r && r.erro }; }
            var res = gravarR(r, "Movido " + fmt(Math.sqrt(dx * dx + dz * dz)) + " m", e);
            return { ok: true, acompanharam: res ? res.acompanharam.slice() : [], avisos: res ? res.avisos.slice() : [] };
          },
          /* CTRL + ARRASTAR (#86): a MESMA op do Copiar (transformar com copia); a cópia fica selecionada, para copiar de novo */
          copiarDesloc: function (dx, dz, e) {
            var r = Pr().opTransformarInst(estado(), pr.sel, { tipo: "mover", dx: Math.round(dx * 10000) / 10000, dz: Math.round(dz * 10000) / 10000 }, true, nid, exInst());
            if (!r || r.erro) { hint((r && r.erro) || "Não deu para copiar."); return { ok: false, erro: r && r.erro }; }
            var opPrinc = r.principal !== undefined ? r.principal : r.op, novos = []; Object.keys((opPrinc && opPrinc.novos) || {}).forEach(function (k) { novos.push(opPrinc.novos[k]); });
            if (!aplicarResultado(r, "Copiado " + fmt(Math.sqrt(dx * dx + dz * dz)) + " m")) return { ok: false };
            selDefinir(novos);
            return { ok: true, copia: true, novos: novos };
          },
          alcaFlutuante: function (id, k, ev) { return alcaFlutuante(id, k, ev); },   /* MINI-BARRA › Mover vértice (js/bimpaleta.js) */
          esticar: function (id, ponta, p, e) {
            if (!p || !isFinite(p.x) || !isFinite(p.z) || !existe(id)) return { ok: false };
            if (Pr().fixado(estado(), id)) { hint("Elemento fixado: use Desafixar antes."); return { ok: false }; }
            var enc = encaixarPonta(id, ponta, p, e);   /* UNIÃO DE CANTO: ponta solta perto de outra encaixa no canto */
            var op = { op: "esticar", id: id, ponta: ponta, x: Math.round(enc.x * 10000) / 10000, z: Math.round(enc.z * 10000) / 10000 };
            var res = typeof ponta === "string" ? gravarOp(op, "Esticado" + enc.nota, e) : (api.op(op), hint("Esticado (Ctrl+Z desfaz)."), null);
            return { ok: true, acompanharam: res ? res.acompanharam.slice() : [], avisos: res ? res.avisos.slice() : [] };
          },
          /* VÍNCULOS: a prévia (e2e e suporte) — o que acompanharia a op, sem gravar */
          previaVinculos: function (op) { var V = VUI(); if (!V) return null; var r = V.previa(estado(), op, null); return r ? { acompanharam: r.acompanharam.slice(), avisos: r.avisos.slice(), resumo: r.resumo } : null; },
          estado: function () {
            return { passo: pr.passo, ferramenta: ferramenta(), pts: pr.pts.slice(), sel: pr.sel.slice(), ultimo: pr.ult ? { p: pr.ult.p, tipo: pr.ult.sn ? pr.ult.sn.tipo : null, y: pr.ult.y != null ? pr.ult.y : null, tabN: pr.ult.tabN || 0, tabIdx: pr.ult.tabIdx || 0 } : null,
                     mov: pr.mov ? { base: { x: pr.mov.base.x, z: pr.mov.base.z }, dest: { x: pr.mov.dest.x, z: pr.mov.dest.z } } : null,   /* VÍNCULOS: o arraste da peça no 3D (e2e e suporte) */
                     cotasTemporarias: pr.cotasTmp.map(function (c) { return { k: c.k, valor: c.valor, vizinho: c.vizinho }; }), alcas: (pr.alcas || []).map(function (a) { return { k: a.k, p: a.p }; }),
                     multi: pr.multi || 0,
                     caixa: caixa.style.display !== "none", cotas3d: cotasGrp.children.length, contorno: selGrp.children.length, opcoes: { copiaEsp: pr.copiaEsp, copiaGir: pr.copiaGir, matriz: JSON.parse(JSON.stringify(pr.mat)) } };
          },
          /* A ABA REVESTIMENTOS (js/bimrevestui.js), a barrinha e a aba de delimitar (js/bimdelimitaui.js). x, y = o cursor na janela; ref = { id, face, camada, regiao };
             item = { material, codigo, rev }; alt = { de, ate } */
          revest: {
            host: function () { return host(); },
            /* o cursor está mesmo em cima do 3D? (o painel, a folha ou a planta na frente dele não contam) */
            sobre: function (x, y) { var h = host(), a = null; try { a = document.elementFromPoint(x, y); } catch (eS) { a = null; } return !!(h && a && h.contains(a) && !(a.closest && a.closest(".rvt-barra"))); },
            atual: function () { return { material: pr.p4.material, codigo: pr.p4.codigo, rev: pr.p4.rev || null, de: pr.p4.de, ate: pr.p4.ate, ferramenta: ferramenta() || "", armado: ferramenta() === "pintar" }; },
            realce: function (x, y, item, alt) { var q = alvoPintar(x, y, { comodo: true }); return realcePintar(q, item, alt, x, y); },
            realceDe: function (ref, muda) { var q = AP().alvoDe(estado(), ref.id, ref.face, ref.camada, ref.regiao); return q ? realcePintar(q, muda || {}, null, null, null, true) : null; },
            limpar: function () { realceLimpar(); },
            soltar: function (x, y, item, alt) { if (api.ligar) api.ligar(); return porPintura(alvoPintar(x, y, { comodo: true }), item, alt); },
            /* "só numa parte": o piso volta ao que era e o material novo vira uma parte (js/bimaplicar.js opParte) → ref da parte, para desenhar */
            parcial: function (ref) {
              var q = ref && AP().alvoDe(estado(), ref.id, ref.face, "", 0); if (!q) return { ok: false, erro: "O cômodo não está mais no modelo." };
              var a = q.caixa, volta = { op: "ajustarAmbiente", id: q.id, campos: { acabPiso: a.acabPiso || null, params: { revPiso: (a.params && a.params.revPiso) || null }, partesPiso: a.partesPiso ? JSON.parse(JSON.stringify(a.partesPiso)) : null } };
              var r = AP().opParte(q, ref.antes, ref.codigo, nid), o = gravarPintura(q, r, r.erro ? "" : "Só numa parte: desenhe onde o revestimento fica");
              if (o.ok) { o.ref.voltar = volta; o.ref.original = ref; }   /* "Cancelar" na aba: o piso volta a como estava antes de "Delimitar" */
              return o;
            },
            voltarParte: function (ref) { if (!ref || !ref.voltar) return { ok: false }; realceLimpar(); api.op(ref.voltar); pr.ultRevest = ref.original; return { ok: true, ref: ref.original }; },
            porEm: function (ref, item, alt) { var q = AP().alvoDe(estado(), ref.id, ref.face, ref.camada, ref.regiao); return q ? porPintura(q, item, alt) : { ok: false, erro: "A peça não está mais no modelo." }; },
            alvoEm: function (x, y) { var q = alvoPintar(x, y, { comodo: true }); return q.erro ? q : { id: q.id, tipo: q.tipo, face: q.face, camada: q.camada, regiao: q.regiao || 0, h: q.h, u: q.u, vao: q.vao != null ? q.vao : null, dados: AP().dados(q) }; },
            /* o revestimento de cima que esta face já tem, longe do ponto clicado (a parede delimitada só até 1,10 m, clicada lá em cima) → a camada, ou "" */
            camadaDe: function (ref) { return AP().camadaDe(estado(), ref.id, ref.face); },
            dados: function (ref) { var q = ref && AP().alvoDe(estado(), ref.id, ref.face, ref.camada, ref.regiao); return q ? AP().dados(q) : null; },
            mudar: function (ref, muda, msg) {
              var q = AP().alvoDe(estado(), ref.id, ref.face, ref.camada, ref.regiao); if (!q) return { ok: false, erro: "A peça não está mais no modelo." };
              var p = AP().previa(q, muda, null, ctxPintar(estado()), true), r = AP().refazer(q, muda, nid), d = AP().dados(q);
              return gravarPintura(q, r, (msg || (muda && muda.material) || (d && d.material) || "Revestimento") + ": " + (p && !p.erro ? AP().etiqueta(p) : ""));
            },
            remover: function (ref) { var q = AP().alvoDe(estado(), ref.id, ref.face, ref.camada, ref.regiao); return q ? gravarPintura(q, AP().remover(q), "Revestimento removido") : { ok: false }; },
            previa: function (ref, muda) { var q = AP().alvoDe(estado(), ref.id, ref.face, ref.camada, ref.regiao); return q ? AP().previa(q, muda || {}, null, ctxPintar(estado()), true) : null; },
            /* a face inteira em pixels do 3D: é onde a barrinha NÃO pode ficar (ela tapava justamente o que acabou de ser revestido) */
            naTela: function (ref) {
              var q = ref && AP().alvoDe(estado(), ref.id, ref.face, ref.camada, ref.regiao), p = q ? AP().previa(q, {}, null, ctxPintar(estado()), true) : null, b = null; if (!p || p.erro) return null;
              p.trechos.forEach(function (t) {
                if (t.arco) return; var gi = new THREE.Euler(t.M.rx || 0, t.M.ry || 0, 0, "YXZ");
                t.poli.forEach(function (a) {
                  var v = new THREE.Vector3(a[0], a[1], 0).applyEuler(gi), s = tela({ x: v.x + t.M.x, z: v.z + t.M.z }, v.y + t.M.y); if (s.fora) return;
                  b = b ? { x0: Math.min(b.x0, s.x), y0: Math.min(b.y0, s.y), x1: Math.max(b.x1, s.x), y1: Math.max(b.y1, s.y) } : { x0: s.x, y0: s.y, x1: s.x, y1: s.y };
                });
              });
              return b;
            },
            /* ---- a aba de delimitar (js/bimdelimitaui.js): a face de frente, a foto do revestimento e o corte por trás do desenho */
            frente: function (ref) { var q = ref && AP().alvoDe(estado(), ref.id, ref.face, ref.camada, ref.regiao); return q ? AP().frente(estado(), q, ctxPintar(estado())) : null; },
            formaDe: function (formas, mapa) { return AP().formaDe(formas, mapa); },
            foto: function (L, J, op) { return S._revest && S._revest.foto ? S._revest.foto(L, J, op) : Promise.resolve(null); },
            /* o corte olhando de frente para a face (paredes vizinhas cortadas, porta e janela em vista), já em metros da tela da aba: y para baixo, 0 na base.
               O plano passa 30 cm à frente da face, ou logo depois do revestimento grosso. Sem os revestimentos: quem os desenha é a foto */
            corteDe: function (fr) {
              if (!fr || fr.plano || fr.curva || !S._vista2d) return null;
              var M = fr.M, ex = Math.cos(M.ry || 0), ez = -Math.sin(M.ry || 0), nx = Math.sin(M.ry || 0), nz = Math.cos(M.ry || 0), esp = 0, F = 0.7, a, b, d, f;
              [fr.trechos.cheia].concat(fr.trechos.abaixo, fr.trechos.acima).forEach(function (z) { esp = Math.max(esp, z && z.rev ? +z.rev.esp || 0 : 0); }); f = Math.max(0.3, esp + 0.06);
              a = fr.dx + fr.caixa[0] - F; b = fr.dx + fr.caixa[2] + F;
              try { d = S._vista2d({ tipo: "corte", ax: M.x + ex * a + nx * f, az: M.z + ez * a + nz * f, bx: M.x + ex * b + nx * f, bz: M.z + ez * b + nz * f, semEntorno: true, prof: f + 0.12, p6Ocultar: function (u) { return !!(u && u.revest); } }); } catch (eC) { d = null; }
              if (!d || !d.ok) return null; var x0 = fr.caixa[0] - F, y0 = fr.y0, J = [x0, -(fr.caixa[3] + F), fr.caixa[2] + F, F];
              function dentroJ(q) { return Math.max(q[0], q[2]) >= J[0] && Math.min(q[0], q[2]) <= J[2] && Math.max(q[1], q[3]) >= J[1] && Math.min(q[1], q[3]) <= J[3]; }
              return { janela: J, linhas: d.linhas.map(function (l) { return [l[0] + x0, l[1] + y0, l[2] + x0, l[3] + y0]; }).filter(dentroJ),
                       cortes: d.cortes.filter(function (c) { return c.fechado; }).map(function (c) { return c.pts.map(function (p) { return [p[0] + x0, p[1] + y0]; }); }) };
            },
            ultimo: function () { return pr.ultRevest || null; },
            ctx: function () { return ctxPintar(estado()); }
          },
          /* P4: as opções das ferramentas novas (distância do deslocamento, junta, fator, material, composição, barrado; no Pintar: receita do volume e altura) */
          p4: function (o) {
            var K = ["desl", "deslCopia", "juntaModo", "fator", "material", "codigo", "barrado", "rev", "ate", "de"];
            if (o) K.forEach(function (k) { if (o[k] != null || (o.hasOwnProperty(k) && (k === "rev" || k === "ate" || k === "de"))) pr.p4[k] = o[k]; });
            if (o) real.chave = "";
            pintarOpcoes();
            var r = {}; K.forEach(function (k) { r[k] = pr.p4[k]; }); r.passo = pr.passo; r.pinturas3d = pintGrp.children.length;
            return r;
          },
          opcoes: function (o) { o = o || {}; if (o.copiaEsp != null) pr.copiaEsp = !!o.copiaEsp; if (o.copiaGir != null) pr.copiaGir = !!o.copiaGir; if (o.matriz) { if (o.matriz.tipo) pr.mat.tipo = o.matriz.tipo === "polar" ? "polar" : "linear"; if (o.matriz.n) pr.mat.n = Math.max(2, Math.min(200, Math.round(o.matriz.n))); if (o.matriz.graus) pr.mat.graus = +o.matriz.graus; } if (ferramenta()) reiniciarPasso(); pintarOpcoes(); return true; }
        }
      };
      return self;
    }
  };

  global.BimPrecisaoUI = BimPrecisaoUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimPrecisaoUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
