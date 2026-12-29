/* =====================================================================
 * elequadroabre.js (EleQuadroAbre) — O QUADRO ELÉTRICO QUE ABRE NO CLIQUE (29/12/2026, ES5, fiação fina)
 *
 * Pedido 251 do Rogério, com a foto de um quadro fechado na parede: "precisa que mostre igual no projeto, os disjuntores ali dentro, o DR, os
 * barramentos. E coloca parâmetro para quando a gente clicar, a gente conseguir abrir a tampa para verificar lá dentro no 3D".
 * O quadro já era montado por dentro (js/elefamilias.js ele-quadro); faltava o jeito de abrir: os dois parâmetros ficavam no meio das Propriedades.
 *
 * CLICAR no quadro mostra a barrinha: Abrir a tampa · Ver por dentro · Ler o diagrama · Ver de perto. DUPLO CLIQUE abre e fecha. O clique direito traz os mesmos comandos.
 *   ⚠ O clique simples não abre sozinho: ele é o de selecionar e arrastar, e quem fosse mover o quadro abriria a tampa sem querer.
 *   Abrir e fechar NÃO é edição: gira a porta (parte móvel, js/partesmoveis.js) sem refazer a cena e sem entrar no desfazer. Vale também o botão
 *   Portas, a tecla O, o passeio e a apresentação, que já sabem abrir qualquer porta (js/bimabrirui.js).
 *   Ver por dentro tira o espelho (parâmetros Frente e Porta_aberta da peça): é uma op, e o Ctrl+Z desfaz.
 * O quadro de projeto antigo (ra-quadro-distribuicao) é uma peça fechada, sem porta que abra: a barrinha oferece trocar pelo que abre, no mesmo lugar.
 * Teste: node tools/test-ele-quadro-abre.js e tools/e2e-ele-quadro-abre.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var NOVO = "ele-quadro", ANTIGO = "ra-quadro-distribuicao";
  var B = null;   /* a barrinha na tela: { id, no, larg, alt } */

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function status(t) { try { if (global.BimShell) global.BimShell.status(t); } catch (e) {} }
  function sim(v) { return v === true || v === 1 || v === "1" || v === "sim" || v === "true"; }
  function idDe(uid) { var m = /^edit:(.+)$/.exec(String(uid == null ? "" : uid)); return m ? m[1] : null; }

  /* ------------------------------------------------------------ [PURO] */
  /* "fechado" | "aberto" | "dentro" — girada = a porta foi aberta no 3D agora (null = ninguém mexeu, vale o salvo) */
  function estadoDe(inst, girada) {
    inst = inst || {};
    if (inst.Frente !== undefined && !sim(inst.Frente)) return "dentro";
    return (girada == null ? sim(inst.Porta_aberta) : girada) ? "aberto" : "fechado";
  }
  /* o que gravar na peça para ir a `alvo`; null = nada a gravar (basta girar a porta) */
  function gravarPara(inst, alvo) {
    inst = inst || {}; var sem = inst.Frente !== undefined && !sim(inst.Frente);
    if (alvo === "dentro") return sem && sim(inst.Porta_aberta) ? null : { Frente: false, Porta_aberta: true };
    if (alvo === "aberto") return sem ? { Frente: true, Porta_aberta: true } : null;
    return sem || sim(inst.Porta_aberta) ? { Frente: true, Porta_aberta: false } : null;
  }
  function plural(n, um, muitos) { return n + " " + (n === 1 ? um : muitos); }
  /* o que tem dentro, em uma linha. Só o que está no projeto gravado; sem projeto diz que falta */
  function resumo(projeto) {
    var p = null; try { p = typeof projeto === "string" ? JSON.parse(projeto) : projeto; } catch (e) { p = null; }
    var c = p && p.circuitos && p.circuitos.length || 0, L = [], dr = p && p.drs && p.drs.length || 0, dps = p && p.dps && +p.dps.quantidade || 0;
    if (!c) return { tem: false, texto: "Sem circuitos calculados: os disjuntores saem sem corrente e sem DR." };
    if (p.geral && +p.geral.In > 0) L.push("geral de " + p.geral.In + " A");
    if (dps) L.push(dps + " DPS"); if (dr) L.push(dr + " DR"); L.push(plural(c, "circuito", "circuitos"));
    var t = L.length > 1 ? L.slice(0, -1).join(", ") + " e " + L[L.length - 1] : L[0];
    return { tem: true, texto: t.charAt(0).toUpperCase() + t.slice(1) };
  }
  /* o projeto não coube no quadro: diz quantos módulos faltam. ⚠ Sem isto a barrinha anunciava "32 circuitos" num quadro que só mostrava os que couberam */
  function falta(avisos) { var m = null; (avisos || []).forEach(function (a) { m = m || /não comporta o projeto: faltam (\d+)/.exec(a); }); return m ? "Faltam " + m[1] + (m[1] === "1" ? " módulo" : " módulos") + ": nem todos os disjuntores aparecem. Escolha um quadro maior." : ""; }
  /* os comandos de cada estado: [id, ícone, rótulo, dica, forte] */
  function comandos(famId, estado, temProjeto) {
    if (famId === ANTIGO) return [["trocar", "ciclo", "Trocar pelo quadro que abre", "Põe no mesmo lugar o quadro montado, com a tampa que abre, os disjuntores, o DR e os barramentos. Ctrl+Z desfaz", true], ["perto", "olho", "Ver de perto", "Leva a câmera para a frente do quadro"]];
    var L = estado === "fechado" ? [["abrir", "porta", "Abrir a tampa", "Abre a porta: disjuntores, DR e o diagrama dos circuitos colado por dentro (duplo clique)", true]] :
      estado === "aberto" ? [["fechar", "porta", "Fechar a tampa", "Fecha a porta (duplo clique)", true]] : [["fechar", "porta", "Recolocar a frente", "Põe o espelho e a porta de volta (duplo clique)", true]];
    if (estado !== "dentro") L.push(["dentro", "raio", "Ver por dentro", "Tira o espelho: trilho, disjuntores inteiros, barramento de fase, barras de neutro e de terra"]);
    if (temProjeto && estado !== "dentro") L.push(["diagrama", "lista", "Ler o diagrama", "Abre a tampa e leva a câmera para a folha dos circuitos, colada por dentro da porta"]);
    L.push(["perto", "olho", "Ver de perto", "Leva a câmera para a frente do quadro"]);
    if (!temProjeto) L.push(["calcular", "calculadora", "Calcular circuitos", "Divide os circuitos e monta o quadro com o disjuntor, o DR e o DPS de cada um"]);
    return L;
  }
  /* onde a barrinha fica: embaixo do quadro; sem lugar, em cima; sem lugar, ao lado. q = a caixa dele na tela, b = a barra, v = a vista */
  function lugar(q, b, v) {
    var G = 14, M = 8; function lim(n, max) { return Math.round(Math.max(M, Math.min(max, n))); }
    var x = lim((q.x0 + q.x1) / 2 - b.w / 2, v.w - b.w - M);
    if (q.y1 + G + b.h <= v.h - M) return { x: x, y: lim(q.y1 + G, v.h - b.h - M) };
    if (q.y0 - G - b.h >= M) return { x: x, y: Math.round(q.y0 - G - b.h) };
    if (q.x1 + G + b.w <= v.w - M) return { x: Math.round(q.x1 + G), y: lim((q.y0 + q.y1) / 2 - b.h / 2, v.h - b.h - M) };
    return { x: x, y: Math.round(Math.max(M, v.h - b.h - M)) };
  }
  /* a barrinha não pode dividir o lugar com outro botão da vista (o "Girar 90°" caía em cima do título): vai para o lado dele. o = a caixa do outro botão */
  function desviar(p, b, o, v) {
    if (!o || p.x + b.w <= o.x0 || p.x >= o.x1 || p.y + b.h <= o.y0 || p.y >= o.y1) return p;
    if (o.x1 + 10 + b.w <= v.w - 8) return { x: Math.round(o.x1 + 10), y: p.y };
    if (o.x0 - 10 - b.w >= 8) return { x: Math.round(o.x0 - 10 - b.w), y: p.y };
    return { x: p.x, y: Math.max(8, Math.round(o.y0 - 10 - b.h)) };
  }
  /* para onde olha a face de DENTRO da porta aberta: (0,0,-1) girado pelo movimento da parte (js/partesmoveis.js: eixoDir e ângulo com sinal) e depois pelo giro da peça */
  function normalFolha(parte, giro) {
    var a = (parte.angulo || 0) * Math.PI / 180, s = Math.sin(a), c = Math.cos(a), n = parte.eixoDir && Math.abs(parte.eixoDir[0]) > 0.5 ? [0, s, -c] : [-s, 0, -c], g = +giro || 0;
    return [n[0] * Math.cos(g) + n[2] * Math.sin(g), n[1], -n[0] * Math.sin(g) + n[2] * Math.cos(g)];
  }
  /* a câmera em frente à folha: pontos = cantos da porta aberta no mundo; ela enche a vista */
  function cameraFolha(pontos, n, fov, aspecto) {
    var h = Math.sqrt(n[0] * n[0] + n[2] * n[2]) || 1, dr = [n[2] / h, 0, -n[0] / h], up = [n[1] * dr[2], n[2] * dr[0] - n[0] * dr[2], -n[1] * dr[0]];   /* up = n × dr */
    function faixa(e) { var a = Infinity, b = -Infinity; pontos.forEach(function (p) { var q = p[0] * e[0] + p[1] * e[1] + p[2] * e[2]; a = Math.min(a, q); b = Math.max(b, q); }); return [(a + b) / 2, b - a, b]; }
    /* H = altura da vista no plano da folha. ⚠ a folha ocupa no máximo 70 % dela e sobe 11 %: embaixo ficam a barrinha e o "Girar 90°", que cobriam o fim da lista */
    var x = faixa(dr), y = faixa(up), z = faixa(n), tg = Math.tan((fov || 50) * Math.PI / 360), H = Math.max(y[1] / 0.7, x[1] / 0.92 / Math.max(0.4, aspecto || 1.5)), d = H / 2 / tg, y0 = y[0] - H * 0.11;
    function em(k) { return [0, 1, 2].map(function (i) { return dr[i] * x[0] + up[i] * y0 + n[i] * k; }); }
    return { alvo: em(z[0]), pos: em(z[2] + d) };
  }
  /* a câmera de frente, um pouco acima e à direita (a porta abre para a esquerda ou para cima). caixa = no mundo; giro = rotY da peça */
  function cameraPerto(caixa, giro, fov, aspecto) {
    var c = [0, 1, 2].map(function (i) { return (caixa.min[i] + caixa.max[i]) / 2; }), sx = caixa.max[0] - caixa.min[0], sy = caixa.max[1] - caixa.min[1], sz = caixa.max[2] - caixa.min[2];
    var tg = Math.tan((fov || 50) * Math.PI / 360), larg = Math.sqrt(sx * sx + sz * sz), d = Math.max(sy, larg / Math.max(0.4, aspecto || 1.5)) * 0.5 / tg * 1.7 + 0.12, a = (+giro || 0) + 0.22;
    return { alvo: c, pos: [c[0] + Math.sin(a) * d, c[1] + d * 0.12, c[2] + Math.cos(a) * d] };
  }

  /* ------------------------------------------------------------ o modelo */
  function viva() { try { var i = global.BimAbrirUI && global.BimAbrirUI.atual(); return i && i.S && i.S.alive !== false ? i.S : null; } catch (e) { return null; } }
  function pecaDe(uid) {
    var id = idDe(uid), e, L, i; if (!id || !global.BIM || !global.BIM.editarEstado) return null;
    try { e = global.BIM.editarEstado(); } catch (x) { return null; } L = e && e.estado && e.estado.familias || [];
    for (i = 0; i < L.length; i++) if (String(L[i].id) === id) return L[i].famId === NOVO || L[i].famId === ANTIGO ? L[i] : null;
    return null;
  }
  function portasDe(S, id) { return S && S._partes ? S._partes.lista().filter(function (p) { return String(p.id) === String(id); }) : []; }
  function giradaDe(id) { var L = portasDe(viva(), id); return L.length ? L.some(function (p) { return p.alvo > 0; }) : null; }
  function estado(f) { return estadoDe(f.inst, giradaDe(f.id)); }
  function gravar(f, campos, extra, msg) {
    var op = { op: "instancia", id: f.id, inst: campos }, k, ok; for (k in extra || {}) op[k] = extra[k];
    try { ok = global.BIM.editarLote({ op: "lote", id: "eqa-" + Date.now().toString(36), origem: "quadro-eletrico", pedido: msg, ops: [op] }); } catch (e) { ok = false; }
    status(ok ? msg + " (Ctrl+Z desfaz)." : "Não deu para mudar o quadro: abra o modelo para edição."); return !!ok;
  }
  function irPara(f, alvo) {
    var c = gravarPara(f.inst, alvo), S = viva(), L;
    if (c) return gravar(f, c, null, alvo === "dentro" ? "Quadro sem o espelho" : alvo === "aberto" ? "Tampa do quadro aberta" : "Quadro fechado");
    L = portasDe(S, f.id); if (!L.length) { status("A porta deste quadro ainda não carregou no 3D. Tente de novo."); return false; }
    if (S._explodirUI && S._explodirUI.ligada && S._explodirUI.ligada()) { status("Com a vista explodida aberta as portas ficam fechadas. Toque em Montar e abra o quadro."); return false; }
    S._partes.abrir(L[0], alvo === "aberto"); status(alvo === "aberto" ? "Tampa do quadro aberta." : "Tampa do quadro fechada."); return true;
  }
  /* o quadro antigo pelo que abre, no mesmo lugar: o tamanho sai do que ele já declarava ou do que o projeto pede */
  function trocar(f) {
    var EC = global.EleCircuitos, EF = global.EleFamilias, av = null, v, pj = f.inst && f.inst.Projeto_eletrico, mods = 0, t, inst, k; if (!EC || !EC.instQuadroEle || !EF) return false;
    try { av = global.BIM.familiaAvaliar(f.famId, f.tipoId, f.inst); } catch (e) {} v = av && av.valores || {};
    try { mods = pj ? EF.montarQuadro(pj, {}).usados : 0; } catch (e2) {}
    t = EC.instQuadroEle({ espacos: Math.round(+v.Disjuntores) || 12, material: v.Material_quadro === "aco" ? "aco" : "pvc", instalacao: v.Instalacao === "sobrepor" ? "sobrepor" : "embutir", corrente: v.Corrente || "" }, mods, function (a, b, c) { return global.BIM.familiaAvaliar(a, b, c); });
    inst = { $tipo: t.$tipo }; for (k in f.inst || {}) if (k !== "$tipo") inst[k] = f.inst[k]; if (inst.Altura_montagem === undefined && +v.Altura_montagem > 0) inst.Altura_montagem = +v.Altura_montagem;
    return gravar(f, inst, { famId: NOVO, tipoId: t.tipoId }, "Quadro trocado pelo que abre");
  }
  function perto(f) {
    var S = viva(), cx = null, V; try { cx = global.BIM.caixaUids(["edit:" + f.id]); } catch (e) {} if (!S || !cx || !S._voarCam || !S.camera) return false;
    var r = S.renderer.domElement, c = cameraPerto(cx, f.rotY, S.camera.fov, r.clientWidth / Math.max(1, r.clientHeight)); V = S.camera.position.clone();
    S._voarCam(V.clone().set(c.pos[0], c.pos[1], c.pos[2]), V.clone().set(c.alvo[0], c.alvo[1], c.alvo[2]), 0.6); return true;
  }
  /* LER O DIAGRAMA: abre a tampa, espera ela parar e põe a câmera de frente para a folha. ⚠ Medir antes de parar mirava onde a porta estava no meio do caminho */
  function lerDiagrama(f) {
    var S = viva(), av = null, pm; if (estado(f) !== "aberto" && !irPara(f, "aberto")) return false;
    try { av = global.BIM.familiaAvaliar(f.famId, f.tipoId, f.inst); } catch (e) {} pm = (av && av.partesMoveis || []).filter(function (p) { return /^porta/.test(p.id); })[0]; if (!S || !pm || !S._voarCam) return false;
    var t0 = Date.now(); function olhar() {
      var L = portasDe(S, f.id).filter(function (p) { return /^porta/.test(p.parte); }), i = S._tickExtra.indexOf(olhar), pts = [], V;
      if ((!L.length || L.some(function (p) { return p.t < 1; })) && Date.now() - t0 < 2500) return; if (i >= 0) S._tickExtra.splice(i, 1); if (!L.length) return;
      L.forEach(function (p) { p.folhas.forEach(function (h) { h.malhas.forEach(function (m) {
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); m.updateMatrixWorld(); var b = m.geometry.boundingBox, k, q;
        for (k = 0; k < 8; k++) { q = b.min.clone().set(b[k & 1 ? "max" : "min"].x, b[k & 2 ? "max" : "min"].y, b[k & 4 ? "max" : "min"].z).applyMatrix4(m.matrixWorld); pts.push([q.x, q.y, q.z]); }
      }); }); });
      if (!pts.length) return; var r = S.renderer.domElement, c = cameraFolha(pts, normalFolha(pm, f.rotY), S.camera.fov, r.clientWidth / Math.max(1, r.clientHeight)); V = S.camera.position.clone();
      S._voarCam(V.clone().set(c.pos[0], c.pos[1], c.pos[2]), V.clone().set(c.alvo[0], c.alvo[1], c.alvo[2]), 0.6);
    }
    S._tickExtra.push(olhar); return true;
  }
  function executar(id, ac) {
    var f = pecaDe("edit:" + id), r = false; if (!f) { fechar(); return false; }
    if (ac === "calcular") { if (global.EleCircuitosUI) global.EleCircuitosUI.lancar(); return true; }
    if (ac === "perto") r = perto(f); else if (ac === "diagrama") r = lerDiagrama(f); else if (ac === "trocar") r = trocar(f); else r = irPara(f, ac === "abrir" ? "aberto" : ac === "dentro" ? "dentro" : "fechado");
    if (B && B.id === String(id)) pintar(); return r;
  }

  /* ------------------------------------------------------------ a barrinha (o visual é o da barra dos revestimentos, css/bim-revest.css) */
  function pintar() {
    var f = B && pecaDe("edit:" + B.id); if (!B) return; if (!f) { fechar(); return; }
    var r = resumo(f.inst && f.inst.Projeto_eletrico), I = global.Icones, e = f.famId === ANTIGO ? "fechado" : estado(f), t = f.famId === ANTIGO ? "Este modelo é uma peça fechada, sem a tampa que abre." : r.texto, pouco = "";
    if (f.famId !== ANTIGO) try { pouco = falta(global.BIM.familiaAvaliar(f.famId, f.tipoId, f.inst).avisos); } catch (x) {}
    B.no.innerHTML = '<div class="rvt-ba-tit"><div><b>' + esc(f.inst && f.inst.Nome || "Quadro de distribuição") + "</b><span>" + esc(t) + "</span>" + (pouco ? '<span class="rvt-aviso" data-qa-falta="1">' + esc(pouco) + "</span>" : "") + '</div><button type="button" class="rvt-x" data-qa="sair" title="Fechar (Esc)" aria-label="Fechar a barra">' + (I && I.solo ? I.solo("fechar", 14) : "×") + '</button></div><div class="rvt-ba-lin">' +
      comandos(f.famId, e, r.tem).map(function (c) { return '<button type="button" class="rvt-bt' + (c[4] ? " rvt-bt-forte" : "") + '" data-qa="' + c[0] + '" title="' + esc(c[3]) + '">' + (I && I.solo ? I.solo(c[1], 14) : "") + "<span>" + esc(c[2]) + "</span></button>"; }).join("") + "</div>";
    B.w = B.no.offsetWidth; B.h = B.no.offsetHeight; B.chave = ""; posicionar();
  }
  /* acompanha o quadro enquanto a câmera anda; fora da vista, some até ele voltar */
  function posicionar() {
    var S = viva(), h = S && S.host, cx, r, q, i, p, k; if (!B) return;
    if (!h || !h.contains(B.no)) { fechar(); return; }
    /* o modelo foi refeito (apagou o quadro, Ctrl+Z, mudou a peça): sem conferir aqui a barrinha ficava na tela falando de um quadro que não existe mais */
    i = S.modelos.filter(function (m) { return m.editor; })[0]; i = i && i.grupo ? i.grupo.uuid + "|" + i.grupo.children.length : ""; if (B.mod !== i) { k = B.mod !== undefined; B.mod = i; if (k) { pintar(); return; } }
    k = S.camera.matrixWorldInverse.elements.join() + S.camera.projectionMatrix.elements[0] + "|" + h.clientWidth + "|" + h.clientHeight; if (k === B.chave) return; B.chave = k;
    try { cx = global.BIM.caixaUids(["edit:" + B.id]); } catch (e) { cx = null; } if (!cx) { B.no.style.visibility = "hidden"; return; }
    r = h.getBoundingClientRect(); q = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    for (i = 0; i < 8; i++) { p = S._telaDe(cx[i & 1 ? "max" : "min"][0], cx[i & 2 ? "max" : "min"][1], cx[i & 4 ? "max" : "min"][2]); if (p.atras) { B.no.style.visibility = "hidden"; return; } q.x0 = Math.min(q.x0, p.x - r.left); q.x1 = Math.max(q.x1, p.x - r.left); q.y0 = Math.min(q.y0, p.y - r.top); q.y1 = Math.max(q.y1, p.y - r.top); }
    if (q.x1 < 0 || q.y1 < 0 || q.x0 > r.width || q.y0 > r.height) { B.no.style.visibility = "hidden"; return; }
    p = lugar(q, B, { w: r.width, h: r.height }); k = document.getElementById("bim-girar90"); k = k && k.getClientRects()[0];
    if (k) p = desviar(p, B, { x0: k.left - r.left, x1: k.right - r.left, y0: k.top - r.top, y1: k.bottom - r.top }, { w: r.width, h: r.height });
    B.no.style.left = p.x + "px"; B.no.style.top = p.y + "px"; B.no.style.visibility = "";
  }
  function fechar() { var b = B; B = null; if (!b) return; if (b.S && b.S._tickExtra) { var i = b.S._tickExtra.indexOf(posicionar); if (i >= 0) b.S._tickExtra.splice(i, 1); } if (b.no.parentNode) b.no.parentNode.removeChild(b.no); }
  function abrirBarra(f) {
    var S = viva(), h = S && S.host, n; if (B && B.id === String(f.id)) { pintar(); return true; } fechar();
    if (!h || S._visitante || !h.getClientRects().length) return false;
    n = document.createElement("div"); n.className = "rvt-barra"; n.setAttribute("role", "group"); n.setAttribute("aria-label", "Quadro elétrico"); h.appendChild(n);
    ["pointerdown", "pointerup", "wheel", "dblclick", "contextmenu"].forEach(function (x) { n.addEventListener(x, function (e) { e.stopPropagation(); }); });   /* por cima do 3D: o clique nela não gira nem seleciona */
    n.addEventListener("keydown", function (e) { if (e.key === "Escape") { e.stopPropagation(); fechar(); } });
    n.addEventListener("click", function (e) { var b = e.target && e.target.closest ? e.target.closest("[data-qa]") : null, a = b && b.getAttribute("data-qa"); if (!a) return; if (a === "sair") fechar(); else if (B) executar(B.id, a); });
    B = { id: String(f.id), no: n, S: S, chave: "" }; S._tickExtra.push(posicionar); pintar(); return true;
  }

  /* ------------------------------------------------------------ as três entradas (uma linha em cada: js/bim.js e js/gestao.js) */
  function aoSelecionar(uids) { var f = uids && uids.length === 1 ? pecaDe(uids[0]) : null; if (f) abrirBarra(f); else fechar(); }
  /* duplo clique: abre o fechado, fecha o aberto. O modelo antigo segue o duplo clique comum (não tem o que abrir) */
  function duplo(uid) { var f = pecaDe(uid); if (!f || f.famId === ANTIGO) return false; abrirBarra(f); executar(f.id, estado(f) === "fechado" ? "abrir" : "fechar"); return true; }
  function itensMenu(o) {
    var f = pecaDe(o && o.uid); if (!f) return [];
    return comandos(f.famId, f.famId === ANTIGO ? "fechado" : estado(f), true).map(function (c) { return { id: "quadro-" + c[0], rotulo: c[2], fn: function () { executar(f.id, c[0]); } }; });
  }

  var EleQuadroAbre = { aoSelecionar: aoSelecionar, duplo: duplo, itensMenu: itensMenu, executar: executar, fechar: fechar, aberta: function () { return B ? B.id : null; },
    estadoDe: estadoDe, gravarPara: gravarPara, resumo: resumo, falta: falta, comandos: comandos, lugar: lugar, desviar: desviar, cameraPerto: cameraPerto, normalFolha: normalFolha, cameraFolha: cameraFolha };
  global.EleQuadroAbre = EleQuadroAbre;
  if (typeof module !== "undefined" && module.exports) module.exports = EleQuadroAbre;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
