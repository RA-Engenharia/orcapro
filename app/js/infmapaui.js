/* =====================================================================
 * infmapaui.js — A JANELA "TERRENO PELO MAPA" (NativBIM Infra, 05/12/2026; prévia `?previa=modelador`), aba Terreno › Terreno pelo mapa.
 * O motor é o js/infmapa.js (puro); a geografia é a do js/icargeo.js; o relevo vem do servidor LOCAL (server/mapa-local.js, rota /__mapa/relevo);
 * a busca de endereço e a imagem de satélite usam as rotas que o app já tem (/ia/geo/busca e /ia/geo/imagem, pelo Gestao._icarGeoPost).
 *
 *   Busca "cidade, endereço ou coordenada" (coordenada colada, link do Google Maps, Plus Code completo ou curto com a cidade) → mapa navegável
 *   em canvas (arrastar e rodar o scroll), satélite da Esri quando o servidor tem a chave, senão ruas do OpenStreetMap com o aviso →
 *   desenha a área (retângulo ou polígono, com a área em hectares) → "Extrair topografia" cria UMA superfície da INF-1 (op topossolido, com o
 *   contorno desenhado como limite e `geo` com fonte, resolução, data e aviso), a implantação (lat/lon + norte) se a obra ainda não tem, e
 *   estende a imagem de satélite sobre a superfície no 3D. "Substituir pelo levantamento" abre o fluxo "Pontos do levantamento" já existente.
 *   EDIÇÃO DO CONTORNO (pedido do dono: "arrastar o polígono depois, corrigir certinho, porque tem que ter a precisão"): o contorno fechado tem alça em cada
 *   vértice (arrastar), alça pequena no meio de cada lado (arrastar cria vértice), clique direito / Delete apaga (mínimo 3), arrastar POR DENTRO move o contorno
 *   inteiro (fora dele o arrasto continua sendo o pan do mapa; Alt faz pan mesmo por dentro, Shift move o contorno de qualquer ponto), setas movem o vértice
 *   0,5 m (Shift 5 m), lados em metros e área ao vivo, lat/lon digitável e Ctrl+Z / Ctrl+Y. A lógica é o js/infmapaedit.js (puro, testado); aqui é só a fiação.
 *   ⚠ O teclado não escuta o canvas: escuta o campo invisível #im-foco (um <input>), porque o BIM trata Delete/Esc na janela principal e só ignora quando o
 *   alvo é um campo de texto — sem isso, apagar um vértice apagaria a peça selecionada no 3D.
 *   ENTORNO 3D (aba 4): fonte Livre (padrão: relevo Copernicus + foto de satélite Esri + prédios OSM, motor js/infentornolivre.js, cena em BIM.icarEntornoLivre) ou Google 3D
 *   fotorrealista (js/infentorno.js); se o Google recusar (licença, chave, faturamento) cai sozinho para o Livre com uma linha de recado.
 *   REMOVER VEGETAÇÃO E MARCAR CURSO D'ÁGUA (05/12/2026, motor js/infrelevomata.js): o relevo do satélite mede a copa das árvores (a mata ciliar vira "morro" onde passa o rio).
 *   A opção "Corrigir vegetação" vem LIGADA: os pontos sob mata (máscara ESA WorldCover do servidor + as marcas à mão) são reinterpolados do chão aberto, o curso d'água (OSM ou
 *   desenhado) vira vale decrescente e a tela diz quantos pontos foram estimados. Ferramentas: Marcar mata (polígono), Desmarcar (polígono), Marcar curso d'água (linha, com seta e Inverter).
 *   FABDEM (CC BY-NC-SA, uso NÃO comercial) só aparece quando o servidor local lista a fonte (chave server/fontes-nao-comerciais.json feita à mão pelo dono).
 * ⚠ Nenhuma biblioteca de mapa: tiles em <canvas>, Web Mercator do js/infmapa.js. A imagem da Esri fica SÓ na memória (os termos de guarda não
 *   foram conferidos): ao recarregar a página a superfície volta sem a foto. O mapa de ruas é do OpenStreetMap (© OpenStreetMap contributors).
 * ⚠ A coordenada da área sai deste aparelho só para o servidor LOCAL (relevo) e, se a imagem for pedida, os tiles (z/x/y) vão ao servidor da RA.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* JANELA SEPARADA (js/infjanela.js): o nó raiz pode estar em OUTRO documento (2º monitor). Nada aqui busca por global.document: DOC() é o documento do próprio nó,
     e mousemove/mouseup/resize passam por OUVIR, que liga o mesmo ouvinte também à janela nova. ⚠ Voltar a usar global.document quebra o canvas na janela separada. */
  var RAIZ = null;
  function DOC() { return (RAIZ && RAIZ.ownerDocument) || global.document; }
  function OUVIR(ev, fn) { if (global.InfJanela) global.InfJanela.ouvir("inf-mapa", ev, fn); else global.addEventListener(ev, fn); }
  function IM() { return global.InfMapa || null; }
  function ED() { return global.InfMapaEdit || null; }
  function IG() { return global.IcarGeo || null; }
  function RMT() { return global.InfRelevoMata || null; }
  function BTm() { return global.BimTerreno || null; }
  function TUI() { return global.BimTerrenoUI || null; }
  function B() { return global.BIM || null; }
  function EN() { return global.InfEntorno || null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function n1(v) { var x = Number(v); return isFinite(x) ? x.toFixed(1).replace(".", ",") : "—"; }
  function n2(v) { var x = Number(v); return isFinite(x) ? x.toFixed(2).replace(".", ",") : "—"; }
  function estado() { var b = B(), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }

  var ATRIB = { osm: "© OpenStreetMap contributors", sat: "Imagem: Esri, Maxar, Earthstar Geographics e a comunidade de usuários GIS" };
  var M = {
    aberto: false, lat: -15, lon: -50, z: 4, w: 800, h: 600, modo: "nav", poly: [], fechado: false, arrasto: null, sel: -1, hist: null, cruza: false, tiles: {}, resultados: [], msg: [], busy: false,
    sat: { estado: "desconhecido", motivo: "" },   // desconhecido | ok | sem-chave | erro
    ultimo: null,                                  // { id, geo } da última extração
    pend: 0,
    veg: { corrigir: true, usarOsm: true, prof: 1.0, larg: 30, mata: [], desmarca: [], cursos: [], hachura: false, mataSobreFab: false }, rasc: [],   // vegetação: marcas em lat/lon; rasc = o que está sendo desenhado
    fontes: null, fab: false                        // fontes que o servidor local libera (status); fab = o dono escolheu o FABDEM
  };
  /* ENTORNO 3D: o estado da camada do Google (⚠ a chave do Google fica SÓ aqui, na memória desta aba: nada é gravado) */
  /* fonte: "livre" (padrão: relevo Copernicus + foto Esri + prédios OSM, sem Google) | "google" (3D fotorrealista, depende da conta de faturamento da RA); margem = a folga do Google, margemL = a do Livre (500 m); seq cancela pedidos em andamento; quedaAuto = o Google recusou → cai para o Livre */
  var E = { on: false, ocupado: false, modo: "sobreposto", op: 0.6, margem: 100, chave: null, enq: null, mats: [], aviso: null, ultimaCfg: null, fonte: "livre", fonteAtiva: null, margemL: 500, seq: 0, quedaAuto: true, vigia: null, livre: null, cam: null };
  var Imagens = {};   // id da superfície → { canvas, ctx, tex } — só na sessão

  /* ---------------------------------------------------------- rede */
  function post(rota, corpo) {
    var G = global.Gestao;
    if (G && G._icarGeoPost) return G._icarGeoPost(rota, corpo);
    var back = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "http://localhost:3041", chave = (global.Licenca && global.Licenca.chave) ? global.Licenca.chave() : "";
    return global.fetch(back + rota, { method: "POST", headers: { "Content-Type": "application/json", "x-licenca": chave }, body: JSON.stringify(corpo || {}) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j || {} }; }, function () { return { s: r.status, j: {} }; }); }, function () { return { s: 0, j: { error: "sem conexão" } }; });
  }
  function local(rota, corpo) {
    return global.fetch(rota, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo || {}) })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j || {} }; }, function () { return { s: r.status, j: {} }; }); }, function () { return { s: 0, j: { error: "o servidor local do programa não respondeu" } }; });
  }
  function msg(t, aviso) { M.msg.push({ t: t, aviso: !!aviso }); if (M.msg.length > 6) M.msg.shift(); painel(); }

  /* ⚠ RELEVO COM QUEDA LIMPA DO FABDEM (06/12/2026). O servidor lista o FABDEM, mas na hora do pedido ele pode recusar (a chave local foi tirada com a tela aberta: 403) ou a
     resposta vir sem grade. Antes a extração e o Entorno 3D Livre paravam em "Não consegui o relevo" — e a e2e quebrava em "Cannot read properties of null (reading 'pl')" porque o
     teste esperava o entorno ligado. Agora o MESMO pedido refaz-se uma vez com o Copernicus (+ máscara de mata e curso d'água, como sem FABDEM) e um recado diz o que aconteceu.
     Sem FABDEM no pedido, nada muda. `fazer(comFab)` monta o pedido; o recado cita o motivo da recusa. */
  function relevoComQueda(rota, fazer, usaFab) {
    return local(rota, fazer(usaFab)).then(function (x) {
      if (!usaFab || (x.s === 200 && x.j && x.j.ok)) return x;
      msg("O FABDEM não respondeu (" + ((x.j && x.j.error) ? String(x.j.error).slice(0, 110) : "o servidor local respondeu " + x.s) + "): usei o Copernicus com a máscara de vegetação.", true);
      return local(rota, fazer(false));
    });
  }

  /* ---------------------------------------------------------- vegetação e curso d'água (marcas desenhadas) */
  function ehModoMarca(m) { return m === "mata" || m === "desmarca" || m === "curso"; }
  function carregarFontes() {
    try {
      global.fetch("/__mapa/status").then(function (r) { return r.json(); }).then(function (j) { M.fontes = (j && j.fontes) || null; if (M.fontes && M.fontes.indexOf("fabdem") < 0) M.fab = false; painel(); }, function () {});
    } catch (e) {}
  }
  function temFab() { return !!(M.fontes && M.fontes.indexOf("fabdem") >= 0); }
  /* termina o desenho em andamento: polígono (3+ pontos) de mata ou de "desmarcar", ou linha (2+) de curso d'água */
  function concluirMarca() {
    var P = M.rasc.map(function (q) { return { lat: q.lat, lon: q.lon }; }), m = M.modo;
    if (!ehModoMarca(m)) return false;
    if (m === "curso") {
      if (P.length < 2) { msg("O curso d'água precisa de 2 pontos ou mais (clique ao longo do rio, no sentido da água se souber; duplo clique termina).", true); return false; }
      M.veg.cursos.push({ pts: P, sentido: 0 }); msg("Curso d'água marcado (" + P.length + " pontos). A seta mostra o sentido: sem seta o sentido é deduzido pelo terreno; use Inverter se estiver errado.");
    } else {
      if (P.length < 3) { msg("O polígono precisa de 3 pontos ou mais.", true); return false; }
      (m === "mata" ? M.veg.mata : M.veg.desmarca).push(P); msg(m === "mata" ? "Mata marcada (" + P.length + " vértices): vale na próxima extração." : "Área desmarcada (" + P.length + " vértices): a máscara automática não vale ali.");
    }
    M.rasc = []; M.modo = "nav"; atualizar(); return true;
  }
  function vegMuda(a, t) {
    var v = M.veg;
    if (a === "v-corrigir") v.corrigir = !!t.checked;
    else if (a === "v-osm") v.usarOsm = !!t.checked;
    else if (a === "v-hach") { v.hachura = !!t.checked; try { var PU = global.InfMapaPlantaUI; if (PU && PU.reaplicar) PU.reaplicar(); } catch (e) {} }
    else if (a === "v-fab") M.fab = !!t.checked && temFab();
    else if (a === "v-matefab") v.mataSobreFab = !!t.checked;
    else if (a === "v-prof") { var x = +String(t.value).replace(",", "."); v.prof = isFinite(x) && x >= 0 && x <= 10 ? x : 1.0; }
    else if (a === "v-larg") { var y = +String(t.value).replace(",", "."); v.larg = isFinite(y) && y >= 0 && y <= 300 ? y : 30; }
    atualizar();
  }
  function pontosAlcancados() { return !!(M.ultimo && M.ultimo.ll); }
  /* a opção marcada vale na PRÓXIMA extração: diz isso, em vez de a pessoa achar que a superfície já na obra mudou */
  function vegMudou() { return !!(M.ultimo && M.ultimo.vegSig && M.ultimo.vegSig !== vegAssinatura()); }
  function vegAssinatura() { var v = M.veg; return JSON.stringify([v.corrigir, v.usarOsm, v.prof, v.larg, v.mata, v.desmarca, v.cursos, M.fab]); }

  /* ---------------------------------------------------------- tiles */
  function chaveT(camada, z, x, y) { return camada + ":" + z + "/" + x + "/" + y; }
  function camadaAtual() { return (M.sat.estado === "ok" || M.sat.estado === "desconhecido") ? "sat" : "osm"; }
  function imagemDe(src, aoCarregar) {
    var im = new global.Image(); im.onload = function () { aoCarregar(true); }; im.onerror = function () { aoCarregar(false); }; im.src = src; return im;
  }
  /* pede os tiles de satélite que faltam (lotes de até 64 por pedido, um lote depois do outro); `depois` roda quando acabou (ou quando o satélite não está disponível) */
  function pedirSat(lista, depois) {
    function fim() { if (depois) depois(); }
    if (M.sat.estado === "sem-chave" || M.sat.estado === "erro") { fim(); return; }
    var falta = lista.filter(function (t) { return !M.tiles[chaveT("sat", t.z, t.x, t.y)]; });
    if (!falta.length) { fim(); return; }
    var lote = falta.slice(0, 64);   /* o servidor aceita 64 por chamada; o cache M.tiles já guarda o que veio (zoom e pan não baixam de novo) */
    lote.forEach(function (t) { M.tiles[chaveT("sat", t.z, t.x, t.y)] = { estado: "pedido" }; });
    M.pend++;
    post("/ia/geo/imagem", { tiles: lote.map(function (t) { return { z: t.z, x: t.x, y: t.y }; }) }).then(function (x) {
      M.pend--;
      function soltar() { lote.forEach(function (t) { delete M.tiles[chaveT("sat", t.z, t.x, t.y)]; }); }
      if (x.s === 503 && x.j && x.j.semChave) { M.sat = { estado: "sem-chave", motivo: "falta a chave Esri no servidor" }; soltar(); painel(); atualizarTiles(); fim(); return; }
      if (x.s !== 200 || !x.j || !x.j.tiles) {
        M.sat = { estado: "erro", motivo: (x.j && x.j.error) ? String(x.j.error).slice(0, 140) : "o servidor respondeu " + x.s }; soltar(); painel(); atualizarTiles(); fim(); return;
      }
      M.sat = { estado: "ok", motivo: "" };
      var resto = x.j.tiles.length;
      function umAMenos() { if (--resto <= 0) { desenhar(); pedirSat(lista, depois); } }
      if (!resto) { pedirSat(lista, depois); return; }
      x.j.tiles.forEach(function (r, i) {
        var t = lote[i], k = chaveT("sat", t.z, t.x, t.y);
        if (!r || !r.jpg) { M.tiles[k] = { estado: "falhou" }; umAMenos(); return; }
        var e = M.tiles[k] = { estado: "carregando" };
        e.img = imagemDe("data:image/jpeg;base64," + r.jpg, function (ok) { e.estado = ok ? "ok" : "falhou"; desenhar(); umAMenos(); });
      });
      painel();
    });
  }
  function tileOsm(t) {
    var k = chaveT("osm", t.z, t.x, t.y), e = M.tiles[k];
    if (!e) { e = M.tiles[k] = { estado: "carregando" }; e.img = imagemDe("/__mapa/osm/" + t.z + "/" + t.x + "/" + t.y + ".png", function (ok) { e.estado = ok ? "ok" : "falhou"; desenhar(); }); }
    return e;
  }
  var _tv = null;
  function atualizarTiles() {
    if (!M.aberto) return;
    var vis = IM().tilesDaVista({ lat: M.lat, lon: M.lon, z: M.z, w: M.w, h: M.h });
    if (camadaAtual() === "sat") pedirSat(vis.tiles.filter(function (t) { return !M.tiles[chaveT("sat", t.z, t.x, t.y)]; }));
    else vis.tiles.forEach(tileOsm);
    desenhar();
  }
  function agendarTiles() { if (_tv) global.clearTimeout(_tv); _tv = global.setTimeout(function () { _tv = null; atualizarTiles(); }, 220); }

  /* ---------------------------------------------------------- desenho do mapa */
  function paraTela(lat, lon) { var c = IM().mundo(M.lat, M.lon, M.z), p = IM().mundo(lat, lon, M.z); return { x: p.x - c.x + M.w / 2, y: p.y - c.y + M.h / 2 }; }
  function deTela(sx, sy) { var c = IM().mundo(M.lat, M.lon, M.z); return IM().deMundo(c.x - M.w / 2 + sx, c.y - M.h / 2 + sy, M.z); }
  /* alças do contorno editável: quadrado em cada vértice (laranja o selecionado), bolinha no meio de cada lado, o comprimento dos lados em metros e, durante
     o arrasto de um vértice, a mira em cruz (a "lupa" do pedido: a linha vertical e a horizontal passam pelo ponto exato que será gravado) */
  function desenharAlcas(c, P) {
    var E_ = ED(), n = P.length, arr = M.arrasto, i, cxm = 0, cym = 0;
    P.forEach(function (p) { cxm += p.x / n; cym += p.y / n; });
    var med = E_.medidas(M.poly).lados, ativo = arr && arr.tipo === "vert" ? arr.i : M.sel;
    c.font = "bold 11px sans-serif"; c.textBaseline = "middle";
    for (i = 0; i < n; i++) {
      var a = P[i], b = P[(i + 1) % n], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, perto = ativo >= 0 && (i === ativo || (i + 1) % n === ativo), mostra = (n <= 12 || perto || (arr && arr.tipo === "tudo")) && E_.temAlcaMeio(P, i);
      if (mostra) {
        var dx = mx - cxm, dy = my - cym, dl = Math.sqrt(dx * dx + dy * dy) || 1, lx = mx + dx / dl * 16, ly = my + dy / dl * 16, t = n1(med[i].m) + " m", tw = c.measureText(t).width;
        c.fillStyle = "rgba(0,0,0,.72)"; c.fillRect(lx - tw / 2 - 4, ly - 8, tw + 8, 16); c.fillStyle = "#fff"; c.textAlign = "center"; c.fillText(t, lx, ly);
      }
    }
    c.textAlign = "start"; c.textBaseline = "alphabetic";
    if (M.modo === "nav") for (i = 0; i < n; i++) if (E_.temAlcaMeio(P, i)) { var m = E_.pontoMeio(P, i); c.beginPath(); c.arc(m.x, m.y, 4, 0, Math.PI * 2); c.fillStyle = "rgba(255,212,0,.95)"; c.fill(); c.strokeStyle = "#5a4300"; c.lineWidth = 1; c.stroke(); }
    P.forEach(function (p, k) {
      var sel = k === M.sel, r = sel ? 6 : 5;
      c.fillStyle = sel ? "#ff8a00" : "#fff"; c.strokeStyle = "#5a4300"; c.lineWidth = 1.5; c.fillRect(p.x - r, p.y - r, r * 2, r * 2); c.strokeRect(p.x - r, p.y - r, r * 2, r * 2);
    });
    if (arr && arr.tipo === "vert" && P[arr.i]) {
      var q = P[arr.i]; c.save(); c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 1; c.setLineDash([4, 3]);
      c.beginPath(); c.moveTo(q.x, 0); c.lineTo(q.x, M.h); c.moveTo(0, q.y); c.lineTo(M.w, q.y); c.stroke(); c.setLineDash([]);
      c.strokeStyle = "#ff3b30"; c.lineWidth = 1.5; c.beginPath(); c.arc(q.x, q.y, 11, 0, Math.PI * 2); c.stroke(); c.restore();
    }
    var dica = "arraste □ vértice · ● meio do lado cria vértice · dentro move o contorno · Del apaga · setas ajustam · Ctrl+Z desfaz";
    c.font = "11px sans-serif"; var tw2 = c.measureText(dica).width; c.fillStyle = "rgba(0,0,0,.62)"; c.fillRect(8, M.h - 54, tw2 + 12, 18); c.fillStyle = "#fff"; c.fillText(dica, 14, M.h - 41);
  }
  function desenhar() {
    var d = DOC(), cv = d && d.getElementById("im-canvas"); if (!M.aberto || !cv) return;
    var host = d.getElementById("im-cv"), w = host.clientWidth, h = host.clientHeight;
    if (w < 10 || h < 10) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    if (M.w !== w || M.h !== h) { M.w = w; M.h = h; }
    var c = cv.getContext("2d"), vis = IM().tilesDaVista({ lat: M.lat, lon: M.lon, z: M.z, w: w, h: h }), cam = camadaAtual();
    c.fillStyle = cam === "sat" ? "#2a3a2a" : "#e8ecef"; c.fillRect(0, 0, w, h);
    vis.tiles.forEach(function (t) {
      var e = M.tiles[chaveT(cam, t.z, t.x, t.y)];
      if (e && e.estado === "ok" && e.img) c.drawImage(e.img, t.dx, t.dy, 256, 256);
    });
    /* a área */
    var P = M.poly.map(function (q) { return paraTela(q.lat, q.lon); }), edt = M.fechado && P.length >= 3 && ED();
    if (P.length) {
      c.beginPath(); P.forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); });
      if (M.fechado) { c.closePath(); c.fillStyle = M.cruza ? "rgba(220,40,40,.28)" : "rgba(255,214,0,.22)"; c.fill(); }
      c.strokeStyle = M.cruza ? "#ff3b30" : "#ffd400"; c.lineWidth = 2.5; c.stroke();
      c.strokeStyle = "rgba(0,0,0,.55)"; c.lineWidth = 1; c.stroke();
      if (edt) desenharAlcas(c, P);
      else P.forEach(function (p) { c.fillStyle = "#fff"; c.strokeStyle = "#7a5b00"; c.lineWidth = 1.5; c.fillRect(p.x - 4, p.y - 4, 8, 8); c.strokeRect(p.x - 4, p.y - 4, 8, 8); });
    }
    /* o retângulo sendo arrastado */
    if (M.arrasto && M.arrasto.tipo === "ret") {
      var a = paraTela(M.arrasto.a.lat, M.arrasto.a.lon), b = paraTela(M.arrasto.b.lat, M.arrasto.b.lon);
      c.fillStyle = "rgba(255,214,0,.18)"; c.fillRect(a.x, a.y, b.x - a.x, b.y - a.y); c.strokeStyle = "#ffd400"; c.lineWidth = 2; c.strokeRect(a.x, a.y, b.x - a.x, b.y - a.y);
      /* as medidas em metros enquanto arrasta: a pessoa vê a proporção ANTES de soltar */
      try { var dm = EN() && EN().dimensoes(IM().retangulo(M.arrasto.a, M.arrasto.b)); if (dm && dm.ok) { c.font = "bold 12px sans-serif"; var tt = dm.texto, tw2 = c.measureText(tt).width; c.fillStyle = dm.estreita ? "rgba(138,75,0,.92)" : "rgba(0,0,0,.7)"; c.fillRect(Math.min(a.x, b.x), Math.min(a.y, b.y) - 20, tw2 + 12, 18); c.fillStyle = "#fff"; c.fillText(tt, Math.min(a.x, b.x) + 6, Math.min(a.y, b.y) - 7); } } catch (eDm) {}
    }
    /* VEGETAÇÃO: áreas reinterpoladas da última extração (verde) e leito/margem forçado (azul) — ligável; depois as marcas à mão e o desenho em andamento */
    /* ⚠ Só CONTORNO tracejado fino + preenchimento ≤ 12 % (o quadrado opaco por ponto tapava a foto e as curvas; o dono reclamou). Padrão: desligado. */
    if (M.veg.hachura && M.ultimo && M.ultimo.cont) {
      var trilha = function (L, fecha) { L.forEach(function (q, i) { var t = paraTela(q.lat, q.lon); if (i) c.lineTo(t.x, t.y); else c.moveTo(t.x, t.y); }); if (fecha) c.closePath(); };
      [["r", "rgba(0,150,60,.10)", "rgba(0,120,50,.85)"], ["l", "rgba(20,110,255,.10)", "rgba(20,90,230,.85)"]].forEach(function (g) {
        var lista = M.ultimo.cont[g[0]] || []; if (!lista.length) return;
        c.beginPath(); lista.forEach(function (L) { trilha(L, true); });
        c.fillStyle = g[1]; c.fill("evenodd"); c.strokeStyle = g[2]; c.lineWidth = 1.2; c.setLineDash([6, 4]); c.stroke(); c.setLineDash([]);
      });
      (M.ultimo.cont.eixos || []).forEach(function (L) { c.beginPath(); trilha(L, false); c.strokeStyle = "rgba(20,90,230,.95)"; c.lineWidth = 1.6; c.stroke(); });
    }
    var marcas = [["mata", M.veg.mata, "rgba(0,150,60,.28)", "#0a7a35"], ["desmarca", M.veg.desmarca, "rgba(255,120,0,.22)", "#d35400"]];
    marcas.forEach(function (g) { g[1].forEach(function (Pm) {
      var T = Pm.map(function (q) { return paraTela(q.lat, q.lon); }); c.beginPath(); T.forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); c.closePath();
      c.fillStyle = g[2]; c.fill(); c.strokeStyle = g[3]; c.lineWidth = 2; c.setLineDash(g[0] === "desmarca" ? [6, 4] : []); c.stroke(); c.setLineDash([]);
    }); });
    function setaCurso(T, sentido, cor) {
      c.beginPath(); T.forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); c.strokeStyle = cor; c.lineWidth = 3.5; c.stroke();
      if (T.length < 2) return;
      var k = Math.max(0, Math.floor((T.length - 1) / 2)), a = T[k], b = T[k + 1], dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L * (sentido === -1 ? -1 : 1), uy = dy / L * (sentido === -1 ? -1 : 1), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      c.beginPath(); c.moveTo(mx + ux * 9, my + uy * 9); c.lineTo(mx - ux * 6 - uy * 6, my - uy * 6 + ux * 6); c.lineTo(mx - ux * 6 + uy * 6, my - uy * 6 - ux * 6); c.closePath(); c.fillStyle = cor; c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 1; c.stroke();
    }
    M.veg.cursos.forEach(function (cu) { setaCurso(cu.pts.map(function (q) { return paraTela(q.lat, q.lon); }), cu.sentido === -1 ? -1 : 1, cu.sentido === 0 ? "#6a5acd" : "#0b5fff"); });
    if (M.rasc.length) {
      var R = M.rasc.map(function (q) { return paraTela(q.lat, q.lon); }), corR = M.modo === "curso" ? "#0b5fff" : M.modo === "mata" ? "#0a7a35" : "#d35400";
      c.beginPath(); R.forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); c.strokeStyle = corR; c.lineWidth = 2.5; c.setLineDash([5, 3]); c.stroke(); c.setLineDash([]);
      R.forEach(function (p) { c.fillStyle = "#fff"; c.strokeStyle = corR; c.lineWidth = 1.5; c.fillRect(p.x - 3.5, p.y - 3.5, 7, 7); c.strokeRect(p.x - 3.5, p.y - 3.5, 7, 7); });
    }
    /* escala e atribuição */
    var mpp = IM().resolucao(M.lat, M.z), alvo = 90 * mpp, pot = Math.pow(10, Math.floor(Math.log(alvo) / Math.LN10)), passo = [1, 2, 5, 10].map(function (f) { return f * pot; }).filter(function (v) { return v <= alvo * 1.4; }).pop() || pot, lpx = passo / mpp;
    c.fillStyle = "rgba(255,255,255,.8)"; c.fillRect(8, h - 30, lpx + 70, 22);
    c.strokeStyle = "#222"; c.lineWidth = 2; c.beginPath(); c.moveTo(14, h - 14); c.lineTo(14 + lpx, h - 14); c.moveTo(14, h - 19); c.lineTo(14, h - 9); c.moveTo(14 + lpx, h - 19); c.lineTo(14 + lpx, h - 9); c.stroke();
    c.fillStyle = "#222"; c.font = "11px sans-serif"; c.fillText((passo >= 1000 ? passo / 1000 + " km" : passo + " m"), 20 + lpx, h - 11);
    var at = ATRIB[cam]; c.font = "11px sans-serif"; var tw = c.measureText(at).width;
    c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(w - tw - 14, h - 20, tw + 12, 16); c.fillStyle = "#222"; c.fillText(at, w - tw - 8, h - 8);
    if (M.pend > 0 || Object.keys(M.tiles).some(function (k) { return M.tiles[k].estado === "carregando" && k.indexOf(cam) === 0; })) { c.fillStyle = "rgba(0,0,0,.6)"; c.fillRect(8, 8, 96, 20); c.fillStyle = "#fff"; c.fillText("carregando…", 16, 22); }
  }

  /* ---------------------------------------------------------- a área */
  function areaAtual() { return M.fechado && M.poly.length >= 3 ? IM().area(M.poly) : null; }
  function limparArea() { M.poly = []; M.fechado = false; M.arrasto = null; M.sel = -1; M.hist = null; M.cruza = false; }
  /* o contorno acabou de ser desenhado (ou trocado por inteiro): é o estado de partida do desfazer */
  function fixarArea(P) { M.poly = P; M.fechado = true; M.modo = "nav"; M.sel = -1; M.cruza = false; M.hist = ED() ? ED().novoHistorico(P) : null; }
  function telaDoPoly() { return M.poly.map(function (q) { return paraTela(q.lat, q.lon); }); }
  function editavel() { return !!(M.fechado && M.poly.length >= 3 && M.modo === "nav" && ED()); }
  /* o contorno mudou (arrasto solto, seta, apagar, digitar): entra no desfazer e o painel se refaz. `rotulo` vai para a mensagem */
  function gravarEdicao(rotulo) { if (M.hist && ED().empilhar(M.hist, M.poly) && rotulo) msg(rotulo); atualizar(); }
  /* tenta aplicar um polígono novo vindo de uma edição discreta (seta, apagar, digitar): contorno que se cruza é recusado e o anterior fica */
  function aplicarEdicao(N, rotulo) {
    if (!N) return false;
    var v = ED().checar(N);
    if (!v.ok) { msg(v.motivo, true); return false; }
    M.poly = N; gravarEdicao(rotulo); return true;
  }
  function desfazerEdicao() {
    var P = M.hist ? ED().desfazer(M.hist) : null;
    if (!P) { msg("Nada para desfazer no contorno.", true); return false; }
    M.poly = P; if (M.sel >= M.poly.length) M.sel = -1; M.cruza = false; msg("Desfeito (Ctrl+Y refaz)."); atualizar(); return true;
  }
  function refazerEdicao() {
    var P = M.hist ? ED().refazer(M.hist) : null;
    if (!P) { msg("Nada para refazer.", true); return false; }
    M.poly = P; if (M.sel >= M.poly.length) M.sel = -1; M.cruza = false; msg("Refeito."); atualizar(); return true;
  }
  function apagarSelecionado() {
    if (!editavel()) return false;
    var r = ED().apagar(M.poly, M.sel);
    if (!r.ok) { msg(r.motivo, true); return false; }
    var i = M.sel; M.sel = -1;
    return aplicarEdicao(r.P, "Vértice " + (i + 1) + " apagado (" + r.P.length + " vértices).") || (M.sel = i, false);
  }
  /* seta do teclado: o vértice selecionado anda `passo` metros (leste/norte da quadrícula UTM) */
  function empurrarSelecionado(dE, dN, shift) {
    if (!editavel() || M.sel < 0) return false;
    var p = ED().passoTecla(shift);
    return aplicarEdicao(ED().empurrar(M.poly, M.sel, dE * p, dN * p));
  }
  function definirCoordenada() {
    var d = DOC(), la = d.getElementById("im-vlat"), lo = d.getElementById("im-vlon");
    if (!editavel() || M.sel < 0 || !la || !lo) return false;
    var r = ED().definirVertice(M.poly, M.sel, la.value, lo.value);
    if (!r.ok) { msg(r.motivo, true); return false; }
    return aplicarEdicao(r.P, "Vértice " + (M.sel + 1) + " movido para a coordenada digitada.");
  }
  function selecionar(i) { M.sel = i; atualizar(); }
  function modo(m) { M.modo = m; if (m === "ret" || m === "poly") limparArea(); M.rasc = []; atualizar(); }
  function fecharPoligono() {
    if (M.poly.length < 3) { msg("O polígono precisa de 3 pontos ou mais.", true); return false; }
    fixarArea(M.poly); atualizar(); return true;
  }

  /* teclado da edição (alvo: o campo invisível #im-foco): setas 0,5 m (Shift 5 m), Delete/Backspace apaga o vértice, Esc tira a seleção, Ctrl+Z/Ctrl+Y */
  function teclaEdicao(e) {
    var k = e.key, ctrl = e.ctrlKey || e.metaKey, tratado = true;
    if (ctrl && (k === "z" || k === "Z")) { if (e.shiftKey) refazerEdicao(); else desfazerEdicao(); }
    else if (ctrl && (k === "y" || k === "Y")) refazerEdicao();
    else if (k === "ArrowLeft") empurrarSelecionado(-1, 0, e.shiftKey);
    else if (k === "ArrowRight") empurrarSelecionado(1, 0, e.shiftKey);
    else if (k === "ArrowUp") empurrarSelecionado(0, 1, e.shiftKey);
    else if (k === "ArrowDown") empurrarSelecionado(0, -1, e.shiftKey);
    else if (k === "Delete" || k === "Backspace" || k === "Del") { if (M.sel >= 0) apagarSelecionado(); else msg("Clique num vértice (quadrado) para selecioná-lo; depois Delete apaga.", true); }
    else if (k === "Escape") { if (M.sel >= 0) { M.sel = -1; atualizar(); } else tratado = false; }
    else tratado = false;
    if (tratado) { e.preventDefault(); e.stopPropagation(); }
  }
  /* o que o dono vê ao vivo: área, proporção e os lados em metros (também chamada a cada mousemove do arrasto, sem refazer o painel inteiro) */
  function htmlMedidas() {
    var ar = areaAtual(), h = [], E_ = ED();
    h.push("<div class='im-msg' id='im-area'><b>Área: " + (ar ? n2(ar.ha) + " ha (" + Math.round(ar.m2).toLocaleString("pt-BR") + " m²)" : "—") + "</b></div>");
    var dm = ar && EN() ? EN().dimensoes(M.poly) : null;
    if (dm && dm.ok) h.push("<div class='im-msg' id='im-dim'><b>Medidas: " + esc(dm.texto) + "</b>" + (dm.aviso ? "<div class='im-aviso'>" + esc(dm.aviso) + "</div>" : "") + "</div>");
    if (M.cruza) h.push("<div class='im-msg im-aviso' id='im-cruza'><b>O contorno está se cruzando: se soltar assim, ele volta ao anterior.</b></div>");
    if (ar && E_) {
      var L = E_.medidas(M.poly).lados;
      h.push("<div class='im-lados' id='im-lados'>" + L.map(function (l) { return "<div" + (M.sel >= 0 && (l.de === M.sel || l.para === M.sel) ? " style='background:#fff1d6'" : "") + ">Lado " + (l.de + 1) + "–" + (l.para + 1) + ": <b>" + n2(l.m) + " m</b></div>"; }).join("") + "</div>");
    }
    return h.join("");
  }
  function medidasAoVivo() { var d = DOC(), el = d && d.getElementById("im-med"); if (el) el.innerHTML = htmlMedidas(); }
  /* a superfície já extraída NÃO muda sozinha quando o contorno é editado: avisa quando o contorno de agora difere do que gerou a última superfície */
  function contornoMudou() { return !!(M.ultimo && M.ultimo.poly && M.fechado && ED() && !ED().iguais(M.ultimo.poly, M.poly)); }

  /* ---------------------------------------------------------- busca */
  function irPara(lat, lon, z) { M.lat = lat; M.lon = lon; M.z = Math.max(3, Math.min(19, z || M.z)); atualizar(); agendarTiles(); }
  function mostrarResultado(r) { irPara(r.lat, r.lon, r.z || 16); }
  function buscaTexto(q) {
    return post("/ia/geo/busca", { q: q }).then(function (x) {
      if (x.s === 200 && x.j && x.j.resultados) return x;
      if (x.s === 0 || x.s === 403 || x.s === 404 || x.s === 503) return local("/__mapa/busca", { q: q });   // sem licença ou sem o servidor da RA: o mesmo Nominatim, pelo servidor local
      return x;
    });
  }
  function buscar(texto) {
    var t = txt(texto).trim(), G = IG();
    if (!t) { msg("Digite uma cidade, um endereço ou uma coordenada.", true); return Promise.resolve(false); }
    var c = G.lerCoordenada(t);
    if (c) { M.resultados = []; msg("Coordenada lida (" + c.fonte + "): " + c.lat.toFixed(6) + ", " + c.lon.toFixed(6) + "."); irPara(c.lat, c.lon, 16); return Promise.resolve(true); }
    var pc = G.lerPlusCode(t);
    if (pc && pc.tipo === "completo") { M.resultados = []; msg("Plus Code completo: " + pc.lat.toFixed(6) + ", " + pc.lon.toFixed(6) + "."); irPara(pc.lat, pc.lon, 17); return Promise.resolve(true); }
    if (pc && pc.tipo === "curto") {
      if (!pc.localidade) { msg("Plus Code curto precisa da localidade, por exemplo \"" + pc.codigo + " Cidade, UF\" (ou o código completo).", true); return Promise.resolve(false); }
      msg("Plus Code curto: procurando \"" + pc.localidade + "\" para achar o prefixo…");
      return buscaTexto(pc.localidade).then(function (x) {
        var r = x && x.j ? x.j : x, lista = r && r.resultados ? r.resultados : [];
        if (!lista.length) { msg("Não achei a localidade \"" + pc.localidade + "\" para completar o Plus Code.", true); return false; }
        var ref = lista[0], rec = G.olcRecuperar(pc.codigo, ref.lat, ref.lon);
        if (!rec) { msg("Plus Code inválido.", true); return false; }
        M.resultados = []; msg("Plus Code " + rec.codigo + " (prefixo pela referência \"" + pc.localidade + "\"): " + rec.lat.toFixed(6) + ", " + rec.lon.toFixed(6) + "."); irPara(rec.lat, rec.lon, 17); return true;
      });
    }
    msg("Buscando \"" + t + "\"…");
    return buscaTexto(t).then(function (x) {
      var r = x && x.j ? x.j : x, lista = r && r.resultados ? r.resultados : [];
      if (!lista.length) { msg((r && r.error) ? "A busca não respondeu: " + r.error : "Nada encontrado para \"" + t + "\".", true); M.resultados = []; painel(); return false; }
      M.resultados = lista.slice(0, 5); mostrarResultado(lista[0]); msg(lista.length + " resultado(s). Mostrando o primeiro: arraste o mapa até achar o terreno."); return true;
    });
  }

  /* ---------------------------------------------------------- extrair */
  function composicaoSat(cx) {
    /* a imagem de satélite que cobre a caixa: tiles num canvas só (até 2048 px) */
    var plano = IM().planoDeImagem(cx, 4096, 64);   /* ⚠ era 2048 px/36 blocos: a foto sobre o relevo no 3D caía de nível em área média (a correção de mata NÃO mexeu aqui — é o teto original) */
    if (!plano) return Promise.resolve(null);
    return new Promise(function (resolver) {
      function montarImg() {
        var pendente = plano.tiles.some(function (t) { var e = M.tiles[chaveT("sat", t.z, t.x, t.y)]; return e && (e.estado === "pedido" || e.estado === "carregando"); });
        if (pendente && montarImg.n++ < 120) { global.setTimeout(montarImg, 150); return; }
        var cvs = DOC().createElement("canvas"); cvs.width = plano.w; cvs.height = plano.h;
        var c = cvs.getContext("2d"), ok = 0;
        c.fillStyle = "#3a4a3a"; c.fillRect(0, 0, plano.w, plano.h);
        plano.tiles.forEach(function (t) { var e = M.tiles[chaveT("sat", t.z, t.x, t.y)]; if (e && e.estado === "ok" && e.img) { c.drawImage(e.img, (t.x - plano.x0) * 256, (t.y - plano.y0) * 256, 256, 256); ok++; } });
        resolver(ok >= Math.ceil(plano.tiles.length * 0.7) ? { canvas: cvs, plano: plano, ok: ok, de: plano.tiles.length } : { falta: true, ok: ok, de: plano.tiles.length });
      }
      montarImg.n = 0;
      pedirSat(plano.tiles, montarImg);
    });
  }
  function extrair() {
    if (M.busy) return false;
    var I = IM(), v = I.validarArea(M.fechado ? M.poly : []);
    if (!v.ok) { msg(v.motivo, true); return false; }
    var st = estado(), T = BTm(), UI = TUI();
    if (!st || !T || !UI || !UI._enviar) { msg("Abra um projeto no BIM antes de extrair o terreno.", true); return false; }
    var dmx = EN() ? EN().dimensoes(M.poly) : null;
    if (dmx && dmx.ok) msg("Área a extrair: " + dmx.texto + ", " + n2(v.area.ha) + " ha.", false);
    if (dmx && dmx.aviso) msg(dmx.aviso, true);
    M.busy = true; msg("Baixando o relevo da área (" + n2(v.area.ha) + " ha)…"); painel();
    var V = M.veg, usaFab = M.fab && temFab();
    var montar = function (comFab) {
      var pedido = { poligono: M.poly.map(function (q) { return { lat: q.lat, lon: q.lon }; }) };
      if (comFab) pedido.fonte = "fabdem";
      /* a máscara de mata só é pedida se a correção está ligada (e, sobre o FABDEM, só se o dono quis: ele já tira a floresta); os rios do OSM só se for usá-los */
      if (!V.corrigir || (comFab && !V.mataSobreFab)) pedido.mata = false;
      if (!V.corrigir || !V.usarOsm) pedido.cursos = false;
      return pedido;
    };
    relevoComQueda("/__mapa/relevo", montar, usaFab).then(function (x) {
      if (x.s !== 200) { M.busy = false; msg("Não consegui o relevo: " + ((x.j && x.j.error) || "o servidor local respondeu " + x.s) + ".", true); return null; }
      var st2 = estado(), impl = st2 && st2.terreno ? st2.terreno.implantacao : null;
      var sup = I.paraSuperficie(x.j, M.poly, { implantacao: impl, corrigir: V.corrigir, usarOsm: V.usarOsm, cursos: V.cursos, marcas: { mata: V.mata, desmarca: V.desmarca }, profLeito: V.prof, largMargem: V.larg });
      if (!sup.ok) { M.busy = false; msg(sup.motivo, true); return null; }
      var tentarImg = M.sat.estado === "ok" ? composicaoSat(I.caixaDaSuperficie(sup.pontos, { e0: sup.origem.e, n0: sup.origem.n, fuso: sup.origem.fuso, sul: sup.origem.sul })) : Promise.resolve(null);
      return tentarImg.then(function (img) { return { x: x, sup: sup, img: img }; });
    }).then(function (r) {
      if (!r) return;
      var sup = r.sup, id = UI._novoId ? UI._novoId() : "t" + Date.now().toString(36);
      sup.geo.nome = sup.nome;
      var o = T.op("topossolido", id, { pontos: sup.pontos, limite: sup.limite, nome: sup.nome, origem: "pontos", papel: "existente", geo: sup.geo });
      if (!o) { M.busy = false; msg("A superfície saiu fora dos limites do modelo (pontos demais ou cota fora da faixa).", true); return; }
      if (r.img && r.img.canvas) Imagens[id] = { canvas: r.img.canvas, ctx: { z: r.img.plano.z, px0: r.img.plano.px0, py0: r.img.plano.py0, w: r.img.canvas.width, h: r.img.canvas.height, fuso: sup.origem.fuso, sul: sup.origem.sul, e0: sup.origem.e, n0: sup.origem.n } };
      if (sup.implantacao) { var oi = T.op("implantacao", "implantacao", sup.implantacao); if (oi) UI._enviar(oi); }
      UI._enviar(o);
      M.busy = false; M.ultimo = { id: id, geo: sup.geo, pontos: sup.pontos, poly: M.poly.map(function (q) { return { lat: q.lat, lon: q.lon }; }), vegSig: vegAssinatura(), esp: sup.geo.espacamento_m || 30, correcao: sup.correcao, recado: sup.recado };
      /* lat/lon só dos pontos com origem (reinterpolado/leito): o mapa e a planta pintam essas áreas */
      M.ultimo.ll = sup.pontos.filter(function (p) { return p.o; }).map(function (p) { var q = IG().deUtm(sup.origem.e + p.x, sup.origem.n - p.z, sup.origem.fuso, sup.origem.sul); return { lat: q.lat, lon: q.lon, o: p.o }; });
      /* os CONTORNOS (união de células + borda suave, js/infrelevomata.js): é isto que o mapa desenha, não um quadrado por ponto */
      try {
        var cn = RMT().contornos(sup.pontos, +sup.geo.espacamentoLeste_m || sup.geo.espacamento_m || 30, +sup.geo.espacamentoNorte_m || sup.geo.espacamento_m || 30);
        var aLL = function (L) { return L.map(function (q) { var u = IG().deUtm(sup.origem.e + q.x, sup.origem.n - q.z, sup.origem.fuso, sup.origem.sul); return { lat: u.lat, lon: u.lon }; }); };
        M.ultimo.cont = { r: cn.r.map(aLL), l: cn.l.map(aLL), eixos: cn.eixos.map(aLL) };
      } catch (eCn) { M.ultimo.cont = null; }
      var lista = global.InfSuperficie && estado() && estado().terreno ? global.InfSuperficie.listar(estado().terreno) : [], s = lista.filter(function (q) { return String(q.id) === String(id); })[0];
      if (!s) { msg("A obra não aceitou a superfície (veja os avisos do terreno).", true); return; }
      msg("Superfície criada: " + sup.geo.nPontos + " pontos, " + s.S.T.length + " triângulos, " + Math.round(s.S.areaProjetada) + " m², cotas " + n2(s.S.zmin) + " a " + n2(s.S.zmax) + " m (" + sup.geo.sistema + ").");
      msg(I.resumo(sup.geo));
      if (sup.recado) msg(sup.recado + "."); else if (V.corrigir) msg("Correção de vegetação ligada, mas nada foi corrigido (sem máscara e sem marcas).", true);
      else msg("Correção de vegetação DESLIGADA: o relevo ainda mede o topo das copas.", true);
      if (sup.correcao) sup.correcao.avisos.forEach(function (a) { msg(a, true); });
      if (r.img && r.img.canvas) msg("Imagem de satélite estendida sobre a superfície no 3D (" + r.img.ok + " de " + r.img.de + " blocos). Ela fica só nesta sessão.");
      else msg(M.sat.estado === "ok" ? "A imagem de satélite não cobriu a área toda: a superfície ficou sem foto no 3D." : "Sem imagem de satélite: a superfície ficou com o material padrão no 3D.", true);
      sup.avisos.forEach(function (a) { msg(a, true); });
      if (sup.geo.fonteId !== "copernicus") msg("Fonte de reserva em uso: " + sup.geo.fonte + ".", true);
      try { if (B() && B().refazer) B().refazer(); } catch (e) {}
      entornoRefazer();   /* a origem da obra pode ter nascido agora: o fundo (Google ou Livre) segue a nova */
      atualizar();
    }).catch(function (e) { M.busy = false; msg("Falhou: " + ((e && e.message) || e), true); });
    return true;
  }

  /* ---------------------------------------------------------- substituir pelo levantamento */
  function substituir() {
    var UI = TUI(), IR = global.IcarRelevo;
    if (!UI || !UI.importarCsvTexto) { msg("O fluxo de Pontos do levantamento não carregou.", true); return false; }
    var doc = DOC(), inp = doc.createElement("input"); inp.type = "file"; inp.accept = ".csv,.txt,.xyz";
    inp.onchange = function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      var rd = new global.FileReader();
      rd.onload = function () { substituirTexto(String(rd.result || ""), f.name); };
      rd.readAsText(f);
    };
    inp.click(); return true;
  }
  /* o levantamento em UTM vira superfície NA MESMA origem da superfície do mapa (e0, n0): a georreferência não muda */
  function substituirTexto(texto, nome) {
    var UI = TUI(), IR = global.IcarRelevo, u = M.ultimo, geo0 = u && u.geo, extra = { nome: nome };
    var l = IR && IR.lerPontos ? IR.lerPontos(texto) : null;
    if (geo0 && l && l.ok && l.pareceUtm) {
      extra.origem = { x: geo0.e0, y: geo0.n0 };
      extra.geo = { fonteId: "levantamento", fonte: "Levantamento do topógrafo (" + txt(nome).slice(0, 60) + ")", data: new Date().toISOString().slice(0, 10), fuso: geo0.fuso, sul: geo0.sul, epsg: geo0.epsg, sistema: geo0.sistema, e0: geo0.e0, n0: geo0.n0,
        lat0: geo0.lat0, lon0: geo0.lon0, aviso: "Levantamento fornecido pelo projetista: a precisão e o datum são os do arquivo (confira a cota de referência).", nPontos: l.pontos.length };
    } else if (geo0 && l && l.ok) msg("As coordenadas do arquivo não parecem UTM: ficaram como coordenadas do projeto (sem georreferência).", true);
    var r = UI.importarCsvTexto(texto, extra);
    if (!r || !r.ok) { msg((r && r.motivo) || "Não consegui ler o levantamento.", true); return false; }
    msg(r.resumo || "Levantamento importado.");
    if (u && u.id && extra.geo) { UI._enviar({ op: "apagar", id: u.id }); msg("A superfície de satélite foi trocada pelo levantamento (Ctrl+Z desfaz)."); delete Imagens[u.id]; M.ultimo = null; }
    atualizar(); return true;
  }

  /* ---------------------------------------------------------- a imagem sobre a superfície no 3D (chamado pelo desenho do terreno, js/bimterrenoui.js) */
  function texturaDe(t, T3, g) {
    var im = t && Imagens[t.id]; if (!im || !T3 || !g) return null;
    try {
      var pos = g.getAttribute("position"), uv = new Float32Array(pos.count * 2), I = IM();
      for (var i = 0; i < pos.count; i++) { var q = I.uvDe(pos.getX(i), pos.getZ(i), im.ctx); uv[i * 2] = q.u; uv[i * 2 + 1] = q.v; }
      g.setAttribute("uv", new T3.Float32BufferAttribute(uv, 2));
      if (!im.tex) { im.tex = new T3.CanvasTexture(im.canvas); if (T3.SRGBColorSpace) im.tex.colorSpace = T3.SRGBColorSpace; im.tex.anisotropy = 4; im.tex.needsUpdate = true; }
      M.texturaUsada = (M.texturaUsada || 0) + 1;   /* sonda do e2e: quantas vezes o 3D pediu a foto */
      /* sem luz: a foto de satélite já traz a luz dela; com a luz da cena (forte) a imagem estourava para bege (conferido no navegador em 05/12/2026) */
      return new T3.MeshBasicMaterial({ map: im.tex, side: T3.DoubleSide });
    } catch (e) { return null; }
  }


  /* ---------------------------------------------------------- ENTORNO 3D (o 3D fotorrealista do Google ocupando o 3D inteiro) */
  /* a área do entorno: a desenhada no mapa; senão a da última extração; senão o retângulo da superfície que está na obra */
  function areaDoEntorno() {
    if (M.fechado && M.poly.length >= 3) return M.poly;
    if (M.ultimo && M.ultimo.poly && M.ultimo.poly.length >= 3) return M.ultimo.poly;
    var st = estado(), T = st && st.terreno, t = T && T.topos && T.topos[0], g = t && t.geo, G = IG();
    if (g && G && isFinite(+g.e0) && isFinite(+g.n0) && T._sup && T._sup[0] && T._sup[0].P && T._sup[0].P.length) {
      var xs = T._sup[0].P.map(function (q) { return q[0]; }), zs = T._sup[0].P.map(function (q) { return q[1]; });
      var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), z0 = Math.min.apply(null, zs), z1 = Math.max.apply(null, zs);
      return [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(function (c) { var ll = G.deUtm(+g.e0 + c[0], +g.n0 - c[1], g.fuso, !!g.sul); return { lat: ll.lat, lon: ll.lon }; });
    }
    /* ninguém desenhou nada: um quadrado de 600 m em volta do centro do mapa (só quando a janela está aberta e o mapa aproximado o bastante para ser um lugar) */
    if (M.aberto && M.z >= 12 && EN()) return EN().areaPadrao(M.lat, M.lon);
    return null;
  }
  function pontosDaObra() {
    if (M.ultimo && M.ultimo.pontos && M.ultimo.pontos.length) return M.ultimo.pontos;
    var st = estado(), T = st && st.terreno, S = T && T._sup && T._sup[0];
    return S && S.P ? S.P.map(function (q) { return { x: q[0], z: q[1], y: q[2] }; }) : [];
  }
  function implantacaoDaObra() { var st = estado(), im = st && st.terreno ? st.terreno.implantacao : null; return im && im.lat !== null && im.lat !== "" && im.lat != null && isFinite(+im.lat) && isFinite(+im.lon) ? im : null; }
  function avisoEntorno(texto, licenca) {
    E.aviso = { texto: texto, licenca: !!licenca };
    var d = DOC(); if (!d || !d.body) return;
    var el = d.getElementById("inf-entorno-aviso");
    if (!texto) { if (el && el.parentNode) el.parentNode.removeChild(el); return; }
    if (!el) {
      el = d.createElement("div"); el.id = "inf-entorno-aviso"; el.setAttribute("role", "alert");
      el.style.cssText = "position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:100100;max-width:min(640px,calc(100vw - 24px));background:#fff4e0;color:#5c3500;border:1px solid #e0a64a;border-radius:8px;padding:10px 14px;box-shadow:0 8px 28px rgba(0,0,0,.3);font:13px/1.45 system-ui,Segoe UI,sans-serif";
      d.body.appendChild(el);
      el.addEventListener("click", function (e) {
        var t = e.target; if (!t || !t.getAttribute) return; var a = t.getAttribute("data-ent");
        if (a === "licenca") { try { if (global.App && global.App.abrirLicenca) global.App.abrirLicenca(); } catch (eL) {} avisoEntorno(null); }
        else if (a === "fechar") avisoEntorno(null);
      });
    }
    el.innerHTML = "<div>" + esc(texto) + "</div><div style='margin-top:8px;text-align:right'>" + (licenca ? "<button class='im-bt pri' data-ent='licenca' style='background:#3E7D3A;color:#fff;border:1px solid #2c5d2a;border-radius:6px;padding:5px 10px;cursor:pointer'>Abrir a tela de licença</button> " : "") + "<button class='im-bt' data-ent='fechar' style='border:1px solid #c9a15b;border-radius:6px;padding:5px 10px;background:#fff;cursor:pointer'>Fechar</button></div>";
  }
  /* a superfície do projeto no 3D: o desenho do terreno (js/bimterrenoui.js) passa o material por aqui; com o entorno ligado ele é CLONADO (o original é do cache da cena)
     e ganha transparência e um recuo de profundidade, para a superfície não brigar com o chão do Google na mesma altura */
  function ajustarMaterial(m, T3, t) {
    if (!E.on || !m || !m.clone || !EN()) return m;
    try {
      var c = m.clone(), sf = EN().superficie(E.modo, E.op);
      c.transparent = true; c.opacity = sf.opacidade; c.visible = sf.visivel; c.depthWrite = sf.opacidade >= 0.99;
      c.polygonOffset = true; c.polygonOffsetFactor = -2; c.polygonOffsetUnits = -2;
      E.mats.push(c); if (E.mats.length > 24) E.mats.shift();   /* as cópias de desenhos antigos saem da lista (o desenho refaz tudo a cada edição) */
      return c;
    } catch (e) { return m; }
  }
  /* ⚠ `BIM.refazer` é o REFAZER do desfazer/refazer — não redesenha. Quem reconstrói o modelo da edição (e chama o desenho do terreno de novo) é editarReconstruir */
  function reconstruir() { E.mats = []; try { var b = B(); if (b && b.editarReconstruir) b.editarReconstruir(); } catch (e) {} }
  function aplicarCamadas() {
    if (!EN()) return;
    var sf = EN().superficie(E.modo, E.op);
    E.mats = E.mats.filter(function (m) { return m && m.opacity != null; });
    E.mats.forEach(function (m) { m.transparent = true; m.opacity = sf.opacidade; m.visible = sf.visivel; m.depthWrite = sf.opacidade >= 0.99; m.needsUpdate = true; });
    var b = B();
    if (E.on && E.fonteAtiva === "livre") { try { if (b && b.icarEntornoLivreVisivel) b.icarEntornoLivreVisivel(EN().camadas(E.modo).google); } catch (eL) {} return; }
    /* "só terreno do projeto": o Google some (desliga a camada sem pedir nova sessão: religar reaproveita a chave em memória) */
    if (E.on && b && b.icarGoogle3d && E.ultimaCfg) {
      var c = EN().camadas(E.modo);
      if (c.google && !(b.icarGoogle3dEstado && (b.icarGoogle3dEstado() || {}).on)) b.icarGoogle3d(E.ultimaCfg);
      else if (!c.google) b.icarGoogle3d(null);
    }
  }
  /* liga (ou reaplica) o Google com a origem, a altitude e a região da obra. `recentrar`: leva a câmera para o enquadramento oblíquo */
  function entornoAplicar(recentrar) {
    var b = B(), IEn = EN(), P = areaDoEntorno();
    if (!b || !b.icarGoogle3d || !IEn || !E.chave || !P) return Promise.resolve(false);
    var enq = IEn.enquadrar(P, implantacaoDaObra(), { margem: E.margem });
    if (enq.grande) { msg("A área do entorno passa de 5 km de lado: desenhe só a parte que interessa.", true); return Promise.resolve(false); }
    var cfg = IEn.configGoogle(E.chave, enq, pontosDaObra(), {});
    E.enq = enq; E.ultimaCfg = cfg;
    try { if (b.grade) b.grade(false); } catch (eG) {}
    var cam = IEn.camera(enq.centro, cfg.zChao, enq.raio_m, { elev: 35 });
    if (recentrar && b.aplicarVista) { try { b.aplicarVista({ camera: { pos: cam.pos, alvo: cam.alvo, up: cam.up } }); } catch (eV) {} }
    var camadasOn = IEn.camadas(E.modo);
    var pr = camadasOn.google ? b.icarGoogle3d(cfg) : Promise.resolve({ ok: true, ligado: false });
    return pr.then(function (r) {
      if (r && r.ok === false && r.erro) { msg("3D do Google: " + r.erro + ".", true); avisoEntorno("3D do Google: " + r.erro + ".", false); return false; }
      return true;
    });
  }
  function entornoLigar() {
    var IEn = EN(), b = B();
    if (!IEn || !b || !(E.fonte === "livre" ? b.icarEntornoLivre : b.icarGoogle3d)) { msg("O visualizador 3D não carregou: abra o BIM e tente de novo.", true); return Promise.resolve(false); }
    if (E.ocupado) return Promise.resolve(false);
    if (E.on) return Promise.resolve(entornoDesligar());
    var P = areaDoEntorno();
    if (!P) { msg("Procure o lugar e desenhe no mapa a área que o 3D vai mostrar (retângulo ou polígono) ou extraia o terreno: o entorno usa essa área, com " + margemAtual() + " m de folga em volta. Sem desenho, a janela do mapa aberta e aproximada usa 600 × 600 m em volta do centro.", true); if (!M.aberto) abrir(); return Promise.resolve(false); }
    var dm = IEn.dimensoes(P); if (dm.aviso) msg(dm.aviso, true);
    if (E.fonte === "livre") return ligarLivre(P, {});
    return ligarGoogle(P, dm);
  }
  function ligarGoogle(P, dm) {
    var IEn = EN(), b = B();
    E.ocupado = true; msg("Pedindo a chave do 3D do Google ao servidor da RA…"); painel();
    return post("/ia/geo/google3d", {}).then(function (x) {
      E.ocupado = false;
      var r = IEn.mensagemGoogle(x);
      if (r.tipo !== "ok") {
        avisoEntorno(r.texto, r.tipo === "licenca"); painel();
        if (E.quedaAuto) return quedaParaLivre(motivoCurto(r), P);   /* ⚠ a licença segue com o botão da tela de licença; o resto é uma linha só */
        msg(r.texto, true); return false;
      }
      E.chave = x.j.chave; avisoEntorno(null); E.on = true; E.fonteAtiva = "google";   // ⚠ a chave fica SÓ na memória (nunca em arquivo, log ou mensagem)
      reconstruir();   // a superfície é redesenhada passando por ajustarMaterial
      return entornoAplicar(true).then(function (ok) {
        if (ok) { msg("Entorno 3D ligado: " + dm.texto + " + " + E.margem + " m de folga. O logo e os créditos do Google ficam no canto do 3D enquanto estiver ligado."); if (E.quedaAuto) vigiarGoogle(P); }
        else { E.on = false; E.fonteAtiva = null; reconstruir(); if (E.quedaAuto) { painel(); return quedaParaLivre("o 3D do Google não abriu", P); } }
        painel(); return ok;
      });
    });
  }
  /* desliga os dois (Google e Livre), cancela pedido em andamento e o vigia; sem mensagem nem painel (quem chama decide) */
  function entornoDesligarSemMsg() {
    var b = B(); E.seq++; cancelarVigia(); E.on = false; E.ocupado = false; E.fonteAtiva = null; E.chave = null; E.ultimaCfg = null; E.mats = []; E.livre = null;
    try { if (b && b.icarGoogle3d) b.icarGoogle3d(null); } catch (e) {}
    try { if (b && b.icarEntornoLivre) b.icarEntornoLivre(null); } catch (eL) {}
    try { if (b && b.grade) b.grade(true); } catch (eG) {}
    reconstruir(); avisoEntorno(null);
  }
  function entornoDesligar() {
    var b = B(); E.seq++; cancelarVigia(); E.on = false; E.ocupado = false; E.fonteAtiva = null; E.chave = null; E.ultimaCfg = null; E.mats = []; E.livre = null;
    try { if (b && b.icarEntornoLivre) b.icarEntornoLivre(null); } catch (eL) {}
    try { if (b && b.icarGoogle3d) b.icarGoogle3d(null); } catch (e) {}
    try { if (b && b.grade) b.grade(true); } catch (eG) {}
    reconstruir();
    avisoEntorno(null); msg("Entorno 3D desligado."); painel(); return true;
  }
  function entornoModo(m) { E.modo = EN().modoValido(m); aplicarCamadas(); painel(); return E.modo; }
  function entornoOpacidade(v) { E.op = EN().opacidade(v); aplicarCamadas(); return E.op; }
  /* a folga vale para a fonte em uso: Livre = 500 m (até 3 km), Google = 100 m (até 2 km). No Livre, mudar a folga refaz as malhas e as fotos (a câmera não se move) */
  function margemAtual() { return E.fonte === "livre" ? E.margemL : E.margem; }
  /* depois de uma extração (a origem da obra pode ter nascido agora): o fundo segue a nova origem e a nova cota */
  function entornoRefazer() {
    if (!E.on || E.ocupado) return;
    if (E.fonteAtiva === "livre") { var P = areaDoEntorno(); if (P) ligarLivre(P, { refazer: true }); } else entornoAplicar(true);
  }
  function entornoMargem(v) {
    var x = +v;
    if (E.fonte === "livre") {
      E.margemL = isFinite(x) && x >= 0 && x <= 3000 ? x : 500;
      if (E.on && E.fonteAtiva === "livre" && !E.ocupado) { var P = areaDoEntorno(); if (P) ligarLivre(P, { refazer: true }); }
      painel(); return E.margemL;
    }
    E.margem = isFinite(x) && x >= 0 && x <= 2000 ? x : 100; if (E.on) entornoAplicar(false); painel(); return E.margem;
  }
  /* a fonte do entorno: "livre" (padrão) ou "google". Trocar com o entorno ligado desliga e liga de novo na fonte nova */
  function entornoFonte(f) {
    var nova = f === "google" ? "google" : "livre", ligado = E.on && !E.ocupado;
    if (nova === E.fonte) return E.fonte;
    E.fonte = nova;
    if (ligado) { entornoDesligarSemMsg(); entornoLigar(); } else painel();
    return E.fonte;
  }
  function entornoQueda(on) { E.quedaAuto = on !== false; return E.quedaAuto; }
  /* a cota (m) que o 3D livre usa no ponto (x, y) do MOTOR do entorno: relevo do entorno + ajuste de altura da obra. Serve a quem precisa de "o chão aqui" (a câmera do print, o teste das árvores). null sem entorno livre ligado. */
  function entornoCota(x, y) { var f = E.livre && E.livre._cota; return f ? f(+x, +y) : null; }
  function entornoEstado() { return { fonte: E.fonte, fonteAtiva: E.fonteAtiva, margemL: E.margemL, livre: E.livre, quedaAuto: E.quedaAuto, on: E.on, ocupado: E.ocupado, modo: E.modo, op: E.op, margem: E.margem, enq: E.enq, cfg: E.ultimaCfg ? { lat: E.ultimaCfg.lat, lon: E.ultimaCfg.lon, norte: E.ultimaCfg.norte, x0: E.ultimaCfg.x0, y0: E.ultimaCfg.y0, zChao: E.ultimaCfg.zChao, altitude: E.ultimaCfg.altitude, regiao: E.ultimaCfg.regiao, recortar: E.ultimaCfg.recortar, temChave: !!E.ultimaCfg.chave } : null, aviso: E.aviso, nMats: E.mats.length }; }

  /* ---------------------------------------------------------- ENTORNO 3D LIVRE (sem Google: relevo Copernicus + foto Esri + prédios OSM) */
  function EL() { return global.InfEntornoLivre || null; }
  /* o tile da Esri que o servidor devolveu em base64 → <img> pronto (null se não decodifica) */
  function decodificarTile(jpg) {
    return new Promise(function (res) { if (!jpg) { res(null); return; } var im = new global.Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = "data:image/jpeg;base64," + jpg; });
  }
  /* baixa os tiles que faltam em lotes de até 48 (o servidor aceita 64 por chamada), UM lote depois do outro. Tudo vai para o MESMO cache do mapa (M.tiles):
     o que a janela do mapa já baixou não é pedido de novo. Devolve { baixados, falhas, motivo? } — `motivo` = o porquê de parar (sem licença, sem chave, rede). */
  function baixarTiles(lista, seq, aoLote) {
    var L = EL(), vistos = {}, falta = [], res = { baixados: 0, falhas: 0, motivo: null, licenca: false };
    lista.forEach(function (t) { var k = chaveT("sat", t.z, t.x, t.y); if (vistos[k]) return; vistos[k] = true; var e = M.tiles[k]; if (!(e && e.estado === "ok")) falta.push(t); });
    var lotes = []; for (var i = 0; i < falta.length; i += L.LIM.lote) lotes.push(falta.slice(i, i + L.LIM.lote));
    function proximo(n) {
      if (n >= lotes.length || E.seq !== seq) return Promise.resolve(res);
      var lote = lotes[n];
      return post("/ia/geo/imagem", { tiles: lote.map(function (t) { return { z: t.z, x: t.x, y: t.y }; }) }).then(function (x) {
        if (E.seq !== seq) return res;
        if (x.s === 503 && x.j && x.j.semChave) { res.motivo = "falta a chave da Esri no servidor da RA"; return res; }
        if (x.s === 403) { res.motivo = "a foto de satélite exige a licença do OrçaPRO ativa neste programa"; res.licenca = true; return res; }
        if (x.s === 0) { res.motivo = "sem conexão com o servidor da RA"; return res; }
        if (x.s !== 200 || !x.j || !x.j.tiles) { res.motivo = (x.j && x.j.error) ? String(x.j.error).slice(0, 120) : "o servidor respondeu " + x.s; return res; }
        return Promise.all(x.j.tiles.map(function (r) { return decodificarTile(r && r.jpg); })).then(function (ims) {
          ims.forEach(function (im, ii) { var t = lote[ii], k = chaveT("sat", t.z, t.x, t.y); if (im) { M.tiles[k] = { estado: "ok", img: im }; res.baixados++; } else { M.tiles[k] = { estado: "falhou" }; res.falhas++; } });
          if (aoLote) aoLote(n + 1, lotes.length);
          return proximo(n + 1);
        });
      });
    }
    return proximo(0);
  }
  /* o mosaico de UM nível numa textura só (⚠ uma textura por nível: tile solto de textura própria deixava emenda de 1 px entre eles) */
  function mosaico(nv) {
    var cvs = DOC().createElement("canvas"); cvs.width = nv.w; cvs.height = nv.h;
    var c = cvs.getContext("2d"), ok = 0; c.fillStyle = "#3b4a35"; c.fillRect(0, 0, nv.w, nv.h);
    nv.tiles.forEach(function (t) { var e = M.tiles[chaveT("sat", t.z, t.x, t.y)]; if (e && e.estado === "ok" && e.img) { try { c.drawImage(e.img, (t.x - nv.x0) * 256, (t.y - nv.y0) * 256, 256, 256); ok++; } catch (eD) {} } });
    return { canvas: ok ? cvs : null, ok: ok, de: nv.tiles.length };
  }
  function motivoCurto(r) {
    return r.tipo === "licenca" ? "sem licença ativa neste programa" : r.tipo === "sem-chave" ? "o servidor da RA ainda não tem a chave do Google" : r.tipo === "servidor" ? "o servidor da RA não respondeu" : r.tipo === "rede" ? "sem conexão com o servidor da RA" : "o Google não abriu";
  }
  /* o Google recusou: cai para o Livre sozinho, com UMA linha de recado (E.quedaAuto desliga isso nos testes que provam só a fiação do Google) */
  function quedaParaLivre(motivo, P) {
    if (!E.quedaAuto) return Promise.resolve(false);
    E.fonte = "livre";
    msg("O 3D do Google foi recusado (" + motivo + "): mostrando o entorno Livre (satélite Esri + relevo Copernicus + prédios OSM).", true);
    return ligarLivre(P, { queda: true });
  }
  function cancelarVigia() { if (E.vigia) { global.clearInterval(E.vigia); E.vigia = null; } }
  /* o Google responde "ok" à chave e só RECUSA depois, quando o visualizador pede o primeiro bloco (faturamento fechado, cota, chave): vigia por até 40 s */
  function vigiarGoogle(P) {
    cancelarVigia(); var n = 0, b = B(), seq = E.seq;
    E.vigia = global.setInterval(function () {
      var st = b && b.icarGoogle3dEstado ? b.icarGoogle3dEstado() : null; n++;
      if (E.seq !== seq || !E.on || E.fonteAtiva !== "google") { cancelarVigia(); return; }
      if (st && st.erro) { cancelarVigia(); var motivo = EL() ? EL().motivoQueda(st.erro) : "o Google recusou o pedido"; entornoDesligarSemMsg(); quedaParaLivre(motivo, P); return; }
      if ((st && (st.raiz || st.visiveis > 0)) || n > 40) cancelarVigia();
    }, 1000);
  }
  function geoDoEnq(enq) { return { lat: enq.origem.lat, lon: enq.origem.lon, norte: enq.origem.anguloNorte, x0: 0, y0: 0 }; }
  /* liga (ou refaz) o entorno LIVRE com a área P. opc: { queda: veio do Google, refazer: só trocou a folga (mantém a câmera) } */
  /* ---------------------------------------------------------- VEGETAÇÃO 3D do entorno livre (INF-R2, 06/12/2026)
     O motor (js/infvegetacao.js) decide ONDE nasce árvore; a cena (js/infvegetacaocena.js) desenha. Aqui só se juntam as quatro fontes de verdade:
       · a copa que a WorldCover marcou (raster de 10 m do servidor local),  · as matas do OpenStreetMap,  · as marcas "Marcar mata" / "Desmarcar" desta tela,
       · e o que BARRA a árvore: via, lote, prédio e água (do projeto — eixos e loteamento — e do mapa).
     ⚠ O que o projeto vai ocupar (lote, rua) tira a árvore mesmo que a foto de satélite ainda mostre mata ali: o entorno mostra o terreno COMO FICARÁ, não como foi fotografado. */
  function VG() { return global.InfVegetacao || null; }
  function VC() { return global.InfVegetacaoCena || null; }
  function vegConfig() {
    var p = {}; try { p = (VC() && VC().lerPref().config) || {}; } catch (e) {}
    function n(v, d, a, b2) { v = +v; return isFinite(v) ? Math.min(b2, Math.max(a, v)) : d; }
    return { densidade: n(p.densidade, 140, 20, 400), altura: n(p.altura, 12, 4, 30), variacao: n(p.variacao, 0.35, 0, 0.8), cor: /^#[0-9a-f]{6}$/i.test(String(p.cor || "")) ? p.cor : (VC() && VC().COR_PADRAO) || "#5a7a38", estacao: p.estacao === "chuva" || p.estacao === "seca" ? p.estacao : "auto", floracao: p.floracao === true, semente: Math.round(n(p.semente, 20261206, 1, 2147483646)) };
  }
  /* o que o PROJETO vai ocupar: eixos (com a largura da seção) e os loteamentos calculados pelo motor da INF-5. Projeto (x, z) → motor (x, −z). */
  function exclusoesDoProjeto() {
    var out = { poligonos: [], linhas: [], nLotes: 0, nVias: 0 }, b = B(), IL = global.InfLote, IO = global.InfLoteOps, ops = [], E2 = {}, ap = {}, eixos = {};
    try { ops = b && b.editarOps ? b.editarOps() : []; } catch (e) { ops = []; }
    (ops || []).forEach(function (o) { if (o && o.op === "infEixo" && o.id != null) E2[o.id] = o; else if (o && o.op === "infEixoApagar" && o.alvo != null) ap[o.alvo] = 1; });
    Object.keys(E2).forEach(function (k) {
      if (ap[k]) return; var e = E2[k], sc = e.secao || {}, larg = (+sc.larguraE || 3.5) + (+sc.larguraD || 3.5), pts = (e.pis || []).map(function (q) { return { x: +q.x || 0, z: +q.z || 0 }; });
      if (pts.length < 2) return;
      eixos[k] = { nome: e.nome, pts: pts };
      out.linhas.push({ pts: pts.map(function (q) { return [q.x, -q.z]; }), larg: larg, folga: 1.2, rot: "eixo do projeto" }); out.nVias++;
    });
    if (IL && IO && IL.calcular && IO.dasOps) IO.dasOps(ops).forEach(function (d) {
      try {
        var r = IL.calcular(d, { eixos: eixos }); if (!r || !r.ok) return;
        (r.lotes || []).forEach(function (l) { if (l && l.anel && l.anel.p && l.anel.p.length >= 3) { out.poligonos.push({ pts: l.anel.p.map(function (q) { return [q[0], -q[1]]; }), folga: 0.5, rot: "lote" }); out.nLotes++; } });
        (r.ruas || []).forEach(function (ru) { if (ru && ru.pts && ru.pts.length >= 2) { out.linhas.push({ pts: ru.pts.map(function (q) { return [q[0], -q[1]]; }), larg: +ru.largura || 8, folga: 1.2, rot: "rua do loteamento" }); out.nVias++; } });
      } catch (eL) {}
    });
    return out;
  }
  /* junta as fontes do entorno que acabou de montar (c = { geo, raster, osm, area, cota }) → o contexto para (re)criar o motor com outras opções */
  function montarVegetacao(c) {
    var V = VG(), G = IG(); if (!V || !VC() || !G) return null;
    var rast = c.raster ? V.mascaraDeRaster(c.raster, c.geo) : null, oe = c.osm ? V.exclusaoDeOsm(c.osm, c.geo) : null, pj = exclusoesDoProjeto();
    var emMotor = function (P) { return P.map(function (q) { var m = G.paraMotor(c.geo, q.lat, q.lon); return [m.x, m.y]; }); };
    var marcar = M.veg.mata.map(emMotor).concat(oe ? oe.matas : []), desmarcar = M.veg.desmarca.map(emMotor);
    /* ÁGUA (rodada 3): o rio/córrego do mapa (OSM waterway), a lista de cursos do relevo (rio|stream do Overpass, sem repetir o que o OSM já trouxe) e o curso que a pessoa DESENHOU ("Marcar curso d'água", planta mata ciliar mesmo sem WorldCover).
       ⚠ larguras sem a tag `width` são PREMISSA: rio 8 m, córrego 2 m (js/infvegetacao.js LARG_AGUA); curso desenhado 5 m. */
    var usarOsm = M.veg.usarOsm !== false, rios = [], riosPol = oe ? oe.riosPoligonos.slice() : [], lagos = oe ? oe.lagos.slice() : [];
    function pertoDeAlgum(P, lst) { var k = [0.25, 0.5, 0.75].map(function (f) { return P[Math.min(P.length - 1, Math.floor(f * (P.length - 1)))]; }); return lst.some(function (r) { return k.every(function (q) { var m = Infinity, i; for (i = 0; i + 1 < r.pts.length; i++) { var a = r.pts[i], b = r.pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy, t = l2 > 0 ? Math.max(0, Math.min(1, ((q[0] - a[0]) * dx + (q[1] - a[1]) * dy) / l2)) : 0, ex = a[0] + dx * t - q[0], ey = a[1] + dy * t - q[1], d = Math.sqrt(ex * ex + ey * ey); if (d < m) m = d; } return m < 18; }); }); }
    if (usarOsm && oe) oe.rios.forEach(function (r) { rios.push({ pts: r.pts, larg: r.larg, sentido: 1, trocarSeContra: true, nome: r.nome, tipo: r.tipo, larguraDaTag: r.larguraDaTag }); });
    if (usarOsm) (c.cursos || []).forEach(function (cu) { if (!cu || !cu.pts || cu.pts.length < 2) return; var P = emMotor(cu.pts); if (pertoDeAlgum(P, rios)) return; rios.push({ pts: P, larg: (window.InfVegetacao && window.InfVegetacao.largDeAgua) ? window.InfVegetacao.largDeAgua({ waterway: cu.tipo === "rio" ? "river" : "stream", name: cu.nome }) : (cu.tipo === "rio" ? 8 : 2), sentido: 1, trocarSeContra: true, nome: cu.nome || "", tipo: cu.tipo || "córrego" }); });
    M.veg.cursos.forEach(function (cu) { if (cu && cu.pts && cu.pts.length >= 2) rios.push({ pts: emMotor(cu.pts), larg: +cu.larg > 0 ? +cu.larg : 5, sentido: cu.sentido === -1 ? -1 : (cu.sentido === 1 ? 1 : 0), plantar: true, nome: "desenhado por você", tipo: "curso desenhado" }); });
    return { mascara: rast ? rast.classe : null, rios: rios, riosPoligonos: riosPol, talhoes: oe ? oe.talhoes : [], rast: rast, marcar: marcar, desmarcar: desmarcar, nMarcadas: M.veg.mata.length, nMatasOsm: oe ? oe.nMatas : 0, area: c.area, cota: c.cota,
      excluir: { poligonos: pj.poligonos.concat(oe ? oe.poligonos : []), linhas: pj.linhas.concat(oe ? oe.linhas : []) }, proj: { lotes: pj.nLotes, vias: pj.nVias }, osmEx: oe ? { predios: oe.nPredios, vias: oe.nVias, agua: oe.nAgua } : null, lagos: lagos };
  }
  function vegMotor(ctx, cv) {
    return VG().novo({ semente: cv.semente, densidade: cv.densidade, alturaMedia: cv.altura, variacao: cv.variacao, mascara: ctx.mascara, marcar: ctx.marcar, desmarcar: ctx.desmarcar, excluir: ctx.excluir, area: ctx.area, cota: ctx.cota,
      agua: { linhas: ctx.rios.map(function (r) { return { pts: r.pts, larg: r.larg, plantar: !!r.plantar }; }), poligonos: ctx.lagos.concat(ctx.riosPoligonos) }, talhoes: ctx.talhoes });
  }
  /* cria o motor e entrega à cena (que acende o botão "Vegetação 3D"); devolve o resumo para o painel e o recado */
  function vegAplicarCtx(ctx) {
    var b = B(), cv = vegConfig(), V = VG(), motor = vegMotor(ctx, cv), r = b.icarVegetacao({ motor: motor, cor: cv.cor, estacao: cv.estacao, floracao: cv.floracao, lagos: ctx.lagos, rios: ctx.rios, riosPoligonos: ctx.riosPoligonos, cota: ctx.cota });
    var info = { nArvoreHa: ctx.rast ? ctx.rast.nArvore * Math.pow(ctx.rast.pixelM, 2) / 10000 : 0, nMatasOsm: ctx.nMatasOsm, nMarcadas: ctx.nMarcadas, nExcluidas: motor.nExcluidas };
    var temMata = info.nArvoreHa > 0 || info.nMatasOsm > 0 || info.nMarcadas > 0;
    return { ok: !!(r && r.ok), temMata: temMata, texto: V.resumo(info), info: info, config: cv, perfil: r && r.perfil, ligado: r && r.ligado, semRaster: !ctx.rast };
  }
  /* o painel mudou densidade/altura/variação/cor/semente: grava (por aparelho), refaz só o motor e a cena replanta — sem baixar nada de novo */
  function vegConfigurar(a, t) {
    var L = E.livre, ctx = L && L._vegCtx, b = B(); if (!ctx || !b || !b.icarVegetacao) return false;
    var cur = vegConfig(), k = { "veg-dens": "densidade", "veg-alt": "altura", "veg-var": "variacao", "veg-cor": "cor", "veg-sem": "semente", "veg-est": "estacao", "veg-flor": "floracao" }[a]; if (!k) return false;
    var v = k === "cor" || k === "estacao" ? String(t.value) : (k === "floracao" ? !!t.checked : +String(t.value).replace(",", ".")); if (k === "variacao") v = v / 100;
    cur[k] = v; try { VC().gravarPref({ config: cur }); } catch (e) {}
    var r = vegAplicarCtx(ctx); L.veg = r; painel(); return r.ok;
  }

  function ligarLivre(P, opc) {
    opc = opc || {};
    var IEn = EN(), L = EL(), b = B(), G = IG();
    if (!IEn || !L || !b || !b.icarEntornoLivre) { msg("O visualizador 3D não carregou: abra o BIM e tente de novo.", true); return Promise.resolve(false); }
    var mg = E.margemL, enq = IEn.enquadrar(P, implantacaoDaObra(), { margem: mg }), geo = geoDoEnq(enq);
    if (enq.grande) { msg("A área do entorno passa de 5 km de lado: desenhe só a parte que interessa.", true); return Promise.resolve(false); }
    var area = { xmin: enq.regiao.xmin + mg, xmax: enq.regiao.xmax - mg, ymin: enq.regiao.ymin + mg, ymax: enq.regiao.ymax - mg };
    var pl = L.planejar(area, mg, geo);
    if (!pl.ok) { msg(pl.motivo, true); return Promise.resolve(false); }
    if (pl.cortada) msg("A folga foi reduzida de " + Math.round(pl.margemPedida) + " para " + Math.round(pl.margem) + " m: o entorno não passa de 4,9 km de lado.", true);
    var seq = ++E.seq; cancelarVigia(); E.ocupado = true; E.on = true; E.fonteAtiva = "livre"; E.enq = enq;
    if (!opc.queda) avisoEntorno(null);
    try { if (b.grade) b.grade(false); } catch (eG) {}
    reconstruir(); msg("Entorno 3D livre: baixando o relevo (Copernicus)…"); painel();
    var vivo = function () { return E.seq === seq; };
    function falhar(t) { if (!vivo()) return false; E.ocupado = false; E.on = false; E.fonteAtiva = null; try { b.icarEntornoLivre(null); } catch (e) {} reconstruir(); msg(t, true); painel(); return false; }
    /* 1. relevo: um pedido (ou dois, quando a área passa do teto de pontos do servidor) */
    var campos = {};
    function pedirRelevos(i) {
      if (i >= pl.pedidosRelevo.length) return Promise.resolve(true);
      var pd = pl.pedidosRelevo[i];
      /* ⚠ A MESMA fonte e a MESMA correção da extração (o Copernicus cru é DSM: copa e telhado viravam um "morro" na sede): FABDEM quando o servidor o lista, senão Copernicus +
         máscara WorldCover (árvore e área construída) + curso d'água. Corrigir desligado (caixa do Terreno pelo mapa) volta ao relevo cru, e o painel diz. */
      var V = M.veg, fab = temFab();
      var montarE = function (comFab) {
        var ped = { poligono: pd.poligono };
        if (comFab) ped.fonte = "fabdem";
        if (!V.corrigir || comFab) ped.mata = false;
        if (!V.corrigir || !V.usarOsm) ped.cursos = false;
        ped.mascara10m = true;   /* INF-R2: o raster de 10 m da WorldCover (sem a folga de 30 m do relevo) diz onde há copa de verdade, para as árvores 3D; nada muda no relevo */
        return ped;
      };
      return relevoComQueda("/__mapa/relevo", montarE, fab).then(function (x) {
        if (!vivo()) return false;
        if (x.s !== 200 || !x.j || !x.j.ok) { if (pd.id === "total") { campos.erro = (x.j && x.j.error) || "o servidor local respondeu " + x.s; return false; } return pedirRelevos(i + 1); }
        var cr = L.corrigirResposta(x.j, { corrigir: V.corrigir, usarOsm: V.usarOsm, marcas: { mata: V.mata.map(function (P) { return P; }), desmarca: V.desmarca }, cursos: V.cursos, profLeito: V.prof, largMargem: V.larg });
        if (pd.id === "total") { campos.texto = cr.texto; campos.stats = cr.stats; campos.raster10m = x.j.mata && x.j.mata.raster10m ? x.j.mata.raster10m : null; campos.cursos = x.j.cursos && x.j.cursos.ok ? x.j.cursos.lista : null; cr.avisos.forEach(function (a) { msg(a, true); }); }
        campos[pd.id] = { resp: cr.resp, campo: L.construirCampo(cr.resp), caixa: pd.caixa };
        return pedirRelevos(i + 1);
      });
    }
    return pedirRelevos(0).then(function (okR) {
      if (!vivo()) return false;
      if (!okR || !campos.total || !campos.total.campo) return falhar("Não consegui o relevo do entorno: " + (campos.erro || "a grade veio vazia") + ".");
      var campo = campos.fino && campos.fino.campo ? L.compor(campos.total.campo, campos.fino.campo, geo, campos.fino.caixa, 80) : campos.total.campo;
      /* 2. a foto de satélite: todos os níveis, em lotes */
      var todos = []; pl.niveis.forEach(function (nv) { nv.tiles.forEach(function (t) { todos.push(t); }); });
      msg("Baixando a foto de satélite (Esri): " + pl.nTiles + " blocos em " + pl.niveis.length + " nível(is)…");
      return baixarTiles(todos, seq).then(function (sat) {
        if (!vivo()) return false;
        var mos = pl.niveis.map(mosaico), fotoOk = mos.some(function (m) { return !!m.canvas; });
        if (!fotoOk) msg("Sem a foto de satélite" + (sat.motivo ? " (" + sat.motivo + ")" : "") + ": o relevo vai com uma cor de terra, só como pista de altura.", true);
        else if (mos.some(function (m) { return m.ok < m.de; })) msg("A foto de satélite não cobriu tudo: " + mos.map(function (m, i) { return "nível " + (i + 1) + ": " + m.ok + " de " + m.de + " blocos"; }).join("; ") + ".", true);
        if (sat.licenca && opc.queda !== true) avisoEntorno("O servidor da RA recusou a foto de satélite: " + sat.motivo + ". Ative sua licença do OrçaPRO neste programa: " + IEn.CAMINHO_LICENCA + ".", true);
        /* 3. os prédios e as matas do OpenStreetMap */
        msg("Buscando prédios e matas no OpenStreetMap…");
        return post("/ia/geo/entorno", { lat: enq.centro.lat, lon: enq.centro.lon, raio: Math.min(1000, Math.ceil(enq.raio_m)) }).then(function (osm) {
          if (!vivo()) return false;
          var osmOk = osm && osm.s === 200 && osm.j && osm.j.ok;
          if (!osmOk) msg("Prédios e matas do OpenStreetMap indisponíveis agora (" + ((osm && osm.j && osm.j.error) ? String(osm.j.error).slice(0, 100) : "o servidor respondeu " + (osm ? osm.s : "—")) + "): o entorno segue só com relevo e foto.", true);
          /* 4. a cota: a da superfície do projeto (a MESMA do 3D do Google); sem superfície, a origem da obra fica na cota 0 */
          var pts = pontosDaObra(), aj = L.ajusteAltura(pts, campo, geo), cotaZ = pts.length ? IEn.mediana(pts.map(function (p) { return p.y; })) : 0;
          var dz = pts.length ? aj.dz : -campo.z(geo.lat, geo.lon);
          var zChao = pts.length && cotaZ != null ? cotaZ : 0;
          /* 5. as malhas */
          var ult = pl.niveis.length - 1, niveis = pl.niveis.map(function (nv, k) {
            var m = L.malhaNivel(nv, campo.z, geo, { dz: dz, descida: 0.1 + 0.03 * nv.passo_m, ultimo: k === ult, semFoto: !mos[k].canvas });
            return { pos: m.pos, uv: m.uv, cor: m.cor, idx: m.idx, canvas: mos[k].canvas, z: nv.z, w: nv.w, h: nv.h };
          });
          var prs = osmOk ? L.predios(osm.j, geo, campo.z, pl.total, { dz: dz }) : null, fl = osmOk ? L.florestas(osm.j, geo, campo.z, pl.total, { dz: dz, porM2: 45 }) : null;
          var atrib = L.atribuicoes({ sat: fotoOk, osm: !!(osmOk && ((prs && prs.ok && prs.total) || (fl && fl.matas))), relevo: campo });
          campo.relevoTexto = campos.texto || "";
          var cotaMotor = function (x, y) { var q = G.deMotor(geo, x, y); return campo.z(q.lat, q.lon) + dz; };
          /* INF-R2: com o módulo da vegetação carregado, as árvores vêm dele (máscara + matas do mapa + marcas, nunca em via/lote/prédio/água); as bolas verdes antigas só sobram sem o módulo */
          var vegC = b.icarVegetacao ? montarVegetacao({ geo: geo, raster: campos.raster10m || null, cursos: campos.cursos || null, osm: osmOk ? osm.j : null, area: pl.total, cota: cotaMotor }) : null;
          var cfg = { niveis: niveis, predios: prs && prs.ok ? prs.lista : [], arvores: vegC ? [] : (fl && fl.ok ? fl.arvores : []), escalaArvore: 2, atribuicao: atrib, nevoa: { raio: pl.lado_m / 2 }, alcance: pl.lado_m };
          var r = b.icarEntornoLivre(cfg);
          if (!r || r.ok === false) return falhar("O 3D livre não abriu: " + ((r && r.erro) || "erro no visualizador") + ".");
          var vegR = vegC ? vegAplicarCtx(vegC) : null;
          E.livre = { pl: { lado_m: pl.lado_m, margem: pl.margem, niveis: pl.niveis.map(function (n) { return { z: n.z, resolucao_m: n.resolucao_m, tiles: n.tiles.length, passo_m: n.passo_m }; }), nTiles: pl.nTiles }, fotos: mos.map(function (m) { return { ok: m.ok, de: m.de }; }), semFoto: !fotoOk,
            relevo: { fonteId: campo.fonteId, passo: campo.passo, buracos: campo.buracos, composto: !!campo.composto, texto: campos.texto || "", correcao: campo.correcao }, dz: dz, zChao: zChao, ajuste: aj, predios: prs && prs.ok ? prs.total : 0, estimadas: prs && prs.ok ? prs.estimadas : 0,
            arvores: vegC ? 0 : (fl && fl.ok ? fl.arvores.length : 0), matas: fl && fl.ok ? fl.matas : 0, osm: !!osmOk, atrib: atrib, vertices: r.vertices, _cota: cotaMotor, veg: vegR, _vegCtx: vegC };
          if (vegR && vegR.texto) msg(vegR.texto, !vegR.temMata);
          /* 6. a câmera oblíqua tipo Google Earth, centrada na área (com um pouco de folga: o entorno aparece em volta) */
          var cx = (area.xmin + area.xmax) / 2, cy = (area.ymin + area.ymax) / 2, raioCam = Math.max(IEn.RAIO_MIN, Math.sqrt(Math.pow(area.xmax - area.xmin, 2) + Math.pow(area.ymax - area.ymin, 2)) / 2 + 150);
          var cam = IEn.camera({ x: cx, y: cy }, zChao, raioCam, { elev: 35, fov: 60 });   /* 60° = o campo vertical do visualizador (js/bim.js); com o 45° do Google a câmera ficava longe demais */
          E.cam = cam;
          if (!opc.refazer && b.aplicarVista) { try { b.aplicarVista({ camera: { pos: cam.pos, alvo: cam.alvo, up: cam.up } }); } catch (eV) {} }
          aplicarCamadas();
          E.ocupado = false;
          msg("Entorno 3D livre ligado: " + L.resumo(pl, Object.assign({}, E.livre, { relevoTexto: campos.texto || "" })) + ". Créditos no canto do 3D.");
          if (aj.origem !== "superfície do projeto") msg("Sem superfície extraída: a origem da obra ficou na cota 0 m. Extraia a topografia para o relevo ficar na cota real.", true);
          painel(); return true;
        });
      });
    }).catch(function (e) { return falhar("O entorno livre falhou: " + ((e && e.message) || e) + "."); });
  }

  /* ---------------------------------------------------------- janela */
  function css() {
    var d = DOC(); if (d.getElementById("inf-mapa-css")) return;
    var st = d.createElement("style"); st.id = "inf-mapa-css";
    st.textContent =
      "#inf-mapa{position:fixed;left:50%;top:54px;transform:translateX(-50%);width:min(1240px,calc(100vw - 24px));height:min(740px,calc(100vh - 70px));background:#fff;color:#1b2a1b;border:1px solid #9bb59a;border-radius:10px;box-shadow:0 14px 48px rgba(0,0,0,.35);z-index:9600;display:none;flex-direction:column;font:13px/1.4 system-ui,Segoe UI,sans-serif}" +
      "#inf-mapa .im-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:#3E7D3A;color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-mapa .im-topo span{flex:1}" +
      "#inf-mapa .im-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      "#inf-mapa .im-corpo{flex:1;display:flex;min-height:0}#inf-mapa .im-esq{width:340px;border-right:1px solid #d5e0d4;overflow:auto;padding:10px 12px;background:#f6f9f5}" +
      "#inf-mapa .im-dir{flex:1;display:flex;flex-direction:column;min-width:0}#inf-mapa .im-cv{flex:1;min-height:0;position:relative;background:#dde3e6}" +
      "#inf-mapa canvas{position:absolute;left:0;top:0;width:100%;height:100%}" +
      "#inf-mapa #im-foco{position:absolute;left:0;top:0;width:1px;height:1px;opacity:0;border:0;padding:0;margin:0;pointer-events:none}" +
      "#inf-mapa .im-dica{margin-top:6px;padding:6px 8px;border:1px solid #cddccb;background:#fff;border-radius:6px;font-size:12px;color:#33502f}#inf-mapa .im-dica b{color:#1b2a1b}" +
      "#inf-mapa .im-lados{max-height:96px;overflow:auto;font-size:12px;margin-top:3px;border:1px solid #e0e8df;border-radius:5px;background:#fff;padding:3px 6px}" +
      "#inf-mapa .im-mudou{margin-top:6px;padding:6px 8px;border:1px solid #e0a64a;background:#fff4e0;border-radius:6px;font-size:12px;color:#7a4a00}" +
      "#inf-mapa input.im-num{width:46%;display:inline-block}" +
      "#inf-mapa h4{margin:10px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#4d6b4b}" +
      "#inf-mapa input[type=text]{font:inherit;padding:5px 7px;border:1px solid #b9c9b8;border-radius:5px;width:100%;box-sizing:border-box}" +
      "#inf-mapa .im-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 9px;border:1px solid #9bb59a;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#1b2a1b}" +
      "#inf-mapa .im-bt:hover{background:#eaf3e8}#inf-mapa .im-bt.on{background:#3E7D3A;color:#fff;border-color:#2c5d2a}#inf-mapa .im-bt.pri{background:#3E7D3A;color:#fff;border-color:#2c5d2a;font-weight:600}#inf-mapa .im-bt[disabled]{opacity:.5;cursor:default}" +
      "#inf-mapa .im-res{display:block;width:100%;text-align:left;margin:2px 0;padding:4px 6px;border:1px solid #d5e0d4;border-radius:5px;background:#fff;cursor:pointer;font:inherit;font-size:12px}" +
      "#inf-mapa .im-msg{margin-top:6px;font-size:12px;color:#33502f;white-space:pre-wrap}#inf-mapa .im-aviso{color:#8a4b00}" +
      "#inf-mapa .im-sat{padding:6px 10px;background:#fff4e0;border-bottom:1px solid #e8c88a;color:#7a4a00;font-size:12px}" +
      "#inf-mapa .im-fixo{margin-top:8px;padding:7px 9px;border:1px solid #e5c28a;background:#fff8ec;border-radius:6px;font-size:12px;color:#6b4300}";
    d.head.appendChild(st);
  }
  function montar() {
    var d = DOC(); css();
    var el = d.getElementById("inf-mapa"); if (el) return el;
    el = d.createElement("div"); el.id = "inf-mapa"; RAIZ = el;
    el.innerHTML = "<div class='im-topo'><span>Terreno pelo mapa</span><button class='im-x' data-im='fechar' title='Fechar'>&times;</button></div>" +
      "<div class='im-corpo'><div class='im-esq' id='im-esq'></div><div class='im-dir'><div id='im-banda'></div><div class='im-cv' id='im-cv'><canvas id='im-canvas'></canvas><input type='text' id='im-foco' readonly aria-label='Edição do contorno: setas, Delete e Ctrl+Z' tabindex='-1'></div></div></div>";
    d.body.appendChild(el);
    el.addEventListener("click", function (e) {
      var t = e.target; while (t && t !== el && !(t.getAttribute && t.getAttribute("data-im"))) t = t.parentNode;
      if (t && t !== el && t.getAttribute) acao(t.getAttribute("data-im"), t);
    });
    el.addEventListener("keydown", function (e) {
      if (e.target && e.target.id === "im-q" && (e.key === "Enter" || e.keyCode === 13)) { e.preventDefault(); buscar(e.target.value); return; }
      if (e.target && (e.target.id === "im-vlat" || e.target.id === "im-vlon") && e.key === "Enter") { e.preventDefault(); definirCoordenada(); return; }
      if (e.target && e.target.id === "im-foco") teclaEdicao(e);
    });
    el.addEventListener("change", function (e) {
      var t = e.target, a = t && t.getAttribute ? t.getAttribute("data-im") : null;
      if (a && a.indexOf("v-") === 0) { vegMuda(a, t); return; }
      if (a && a.indexOf("veg-") === 0) { vegConfigurar(a, t); return; }
      if (a === "ent-modo") entornoModo(t.getAttribute("data-v")); else if (a === "ent-fonte") entornoFonte(t.getAttribute("data-v")); else if (a === "ent-margem") entornoMargem(t.value);
    });
    el.addEventListener("input", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-im") === "ent-op") { entornoOpacidade(+t.value / 100); var sp = d.getElementById("im-ent-op"); if (sp) sp.textContent = Math.round(E.op * 100) + "%"; } });
    var cv = d.getElementById("im-canvas");
    function pos(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    cv.addEventListener("mousedown", function (e) {
      if (e.button !== 0) return; var p = pos(e), ll = deTela(p.x, p.y), foco = d.getElementById("im-foco");
      /* ⚠ preventDefault: sem ele o clique no canvas (que não é focável) tira o foco do campo logo depois deste handler e as setas/Delete/Ctrl+Z não chegam */
      e.preventDefault(); try { if (foco) foco.focus(); } catch (eF) {}   /* o teclado da edição vive neste campo (ver o cabeçalho) */
      if (M.modo === "ret") { limparArea(); M.arrasto = { tipo: "ret", a: ll, b: ll }; return; }
      if (editavel() && !e.altKey) {
        var S = telaDoPoly(), E_ = ED(), iv = E_.hitVertice(S, p.x, p.y), im = iv < 0 ? E_.hitMeio(S, p.x, p.y) : -1, base = E_.clonar(M.poly);
        if (iv >= 0) { M.sel = iv; M.arrasto = { tipo: "vert", i: iv, base: base, moveu: false, x: p.x, y: p.y }; desenhar(); return; }
        if (im >= 0) {   /* a alça do meio de um lado: o vértice nasce ali na hora e já vem seguindo o mouse */
          var mp = E_.pontoMeio(S, im), mll = deTela(mp.x, mp.y), N = E_.inserir(M.poly, im, mll);
          if (N) { M.poly = N; M.sel = im + 1; M.arrasto = { tipo: "vert", i: im + 1, base: base, moveu: false, criou: true, x: p.x, y: p.y }; M.cruza = false; desenhar(); return; }
        }
        if (e.shiftKey || E_.dentro(S, p.x, p.y)) { M.arrasto = { tipo: "tudo", base: base, ancora: ll, moveu: false, x: p.x, y: p.y }; M.sel = -1; desenhar(); return; }
      }
      M.arrasto = { tipo: "pan", x: p.x, y: p.y, lat: M.lat, lon: M.lon, moveu: false };
    });
    /* cursor: em cruz sobre vértice e enquanto arrasta um vértice; "copiar" no meio do lado (cria vértice); "mover" dentro do contorno */
    cv.addEventListener("mousemove", function (e) {
      if (M.arrasto) { cv.style.cursor = (M.arrasto.tipo === "tudo" || M.arrasto.tipo === "pan") ? "grabbing" : "crosshair"; return; }
      if (!editavel()) { cv.style.cursor = M.modo === "nav" ? "" : "crosshair"; return; }
      var p = pos(e), S = telaDoPoly(), E_ = ED();
      cv.style.cursor = E_.hitVertice(S, p.x, p.y) >= 0 ? "crosshair" : E_.hitMeio(S, p.x, p.y) >= 0 ? "copy" : E_.dentro(S, p.x, p.y) ? "move" : "";
    });
    /* clique direito sobre um vértice apaga (mínimo 3); fora de vértice o menu do navegador segue normal */
    cv.addEventListener("contextmenu", function (e) {
      if (!editavel()) return; var p = pos(e), iv = ED().hitVertice(telaDoPoly(), p.x, p.y);
      if (iv < 0) return; e.preventDefault(); M.sel = iv; apagarSelecionado();
    });
    OUVIR("mousemove", function (e) {
      if (!M.arrasto || !M.aberto) return; var p = pos(e), a = M.arrasto;
      if (a.tipo === "ret") { a.b = deTela(p.x, p.y); desenhar(); }
      else if (a.tipo === "vert" || a.tipo === "tudo") {
        if (Math.abs(p.x - a.x) + Math.abs(p.y - a.y) > 2) a.moveu = true;
        if (!a.moveu) return;
        var ll = deTela(p.x, p.y), E_ = ED();
        if (a.tipo === "vert") M.poly = E_.mover(M.poly, a.i, ll) || M.poly;
        else { var dm = E_.deslocamentoM(a.base, a.ancora, ll); M.poly = E_.transladar(a.base, dm.e, dm.n) || M.poly; }
        M.cruza = E_.checar(M.poly).cruza; medidasAoVivo(); desenhar();
      }
      else {
        var dx = p.x - a.x, dy = p.y - a.y; if (Math.abs(dx) + Math.abs(dy) > 3) a.moveu = true;
        var c = IM().mundo(a.lat, a.lon, M.z), n = IM().deMundo(c.x - dx, c.y - dy, M.z); M.lat = Math.max(-84, Math.min(84, n.lat)); M.lon = n.lon; desenhar();
      }
    });
    OUVIR("mouseup", function (e) {
      var a = M.arrasto; if (!a || !M.aberto) return; M.arrasto = null; var p = pos(e);
      if (a.tipo === "ret") {
        var r = IM().retangulo(a.a, a.b), ar = IM().area(r);
        if (ar.m2 < 4) { M.poly = []; desenhar(); painel(); return; }
        fixarArea(r); atualizar();
      } else if (a.tipo === "vert" || a.tipo === "tudo") {
        var E_ = ED(), mexido = a.moveu || a.criou;
        if (!mexido) { M.poly = a.base; if (a.tipo === "tudo") M.sel = -1; M.cruza = false; atualizar(); return; }   /* só clicou: seleciona o vértice (ou tira a seleção) */
        var v = E_.checar(M.poly);
        if (!v.ok) { M.poly = a.base; M.cruza = false; M.sel = a.criou ? -1 : a.i; msg(v.motivo, true); atualizar(); return; }   /* RECUSA: o contorno volta como estava */
        M.cruza = false;
        gravarEdicao(a.tipo === "tudo" ? "Contorno movido." : a.criou ? "Vértice criado no meio do lado (" + M.poly.length + " vértices)." : "Vértice " + (a.i + 1) + " movido.");
      } else {
        if (!a.moveu && M.modo === "poly") { var ll = deTela(p.x, p.y); M.poly.push({ lat: ll.lat, lon: ll.lon }); M.fechado = false; painel(); desenhar(); }
        else if (!a.moveu && ehModoMarca(M.modo)) { var lm = deTela(p.x, p.y); M.rasc.push({ lat: lm.lat, lon: lm.lon }); painel(); desenhar(); }
        else if (!a.moveu && M.sel >= 0) { M.sel = -1; atualizar(); }
        else agendarTiles();
      }
    });
    cv.addEventListener("dblclick", function (e) { if (M.modo === "poly" && M.poly.length >= 4) { M.poly.pop(); fecharPoligono(); } else if (ehModoMarca(M.modo) && M.rasc.length >= 2) { M.rasc.pop(); concluirMarca(); } });
    cv.addEventListener("wheel", function (e) {
      e.preventDefault(); var p = pos(e), antes = deTela(p.x, p.y), z = Math.max(3, Math.min(19, M.z + (e.deltaY < 0 ? 1 : -1)));
      if (z === M.z) return; M.z = z;
      var c = IM().mundo(antes.lat, antes.lon, z), n = IM().deMundo(c.x - p.x + M.w / 2, c.y - p.y + M.h / 2, z); M.lat = n.lat; M.lon = n.lon; atualizar(); agendarTiles();
    }, { passive: false });
    OUVIR("resize", function () { if (M.aberto) { desenhar(); agendarTiles(); } });
    return el;
  }
  function acao(a, t) {
    if (a === "fechar") return fechar();
    if (a === "buscar") { var q = DOC().getElementById("im-q"); return buscar(q ? q.value : ""); }
    if (a === "res") return mostrarResultado(M.resultados[+t.getAttribute("data-i")]);
    if (a === "ret") return modo(M.modo === "ret" ? "nav" : "ret");
    if (a === "poly") return modo(M.modo === "poly" ? "nav" : "poly");
    if (a === "fechar-poly") return fecharPoligono();
    if (a === "limpar") { limparArea(); M.modo = "nav"; return atualizar(); }
    if (a === "aplicar-coord") return definirCoordenada();
    if (a === "desfazer") return desfazerEdicao();
    if (a === "refazer") return refazerEdicao();
    if (a === "apagar-vertice") return apagarSelecionado();
    if (a === "mais") { M.z = Math.min(19, M.z + 1); atualizar(); return agendarTiles(); }
    if (a === "menos") { M.z = Math.max(3, M.z - 1); atualizar(); return agendarTiles(); }
    if (a === "entorno3d") return entornoLigar();
    if (a === "ent-enquadrar") return entornoAplicar(true);
    if (a === "v-mata" || a === "v-desmarca" || a === "v-curso") { var mm = a.slice(2); return modo(M.modo === mm ? "nav" : mm); }
    if (a === "v-concluir") return concluirMarca();
    if (a === "v-cancelar") { M.rasc = []; M.modo = "nav"; return atualizar(); }
    if (a === "v-inverter") { var cu = M.veg.cursos[+t.getAttribute("data-i")]; if (cu) { cu.sentido = cu.sentido === 1 ? -1 : 1; msg("Sentido do curso d'água " + (+t.getAttribute("data-i") + 1) + " fixado: " + (cu.sentido === 1 ? "como desenhado" : "invertido") + "."); } return atualizar(); }
    if (a === "v-apagar") { var lst = t.getAttribute("data-k") === "curso" ? M.veg.cursos : t.getAttribute("data-k") === "mata" ? M.veg.mata : M.veg.desmarca; lst.splice(+t.getAttribute("data-i"), 1); return atualizar(); }
    if (a === "v-limpar") { M.veg.mata = []; M.veg.desmarca = []; M.veg.cursos = []; M.rasc = []; M.modo = "nav"; msg("Marcas de vegetação e de curso d'água apagadas."); return atualizar(); }
    if (a === "extrair") return extrair();
    if (a === "substituir") return substituir();
    if (a === "ver-sup") { fechar(); if (global.InfSuperficieUI) global.InfSuperficieUI.abrir(); return; }
    if (a === "sat-de-novo") { M.sat = { estado: "desconhecido", motivo: "" }; M.tiles = {}; atualizar(); return atualizarTiles(); }
  }
  function painel() {
    var d = DOC(), el = d && d.getElementById("im-esq"); if (!M.aberto || !el) return;
    var ar = areaAtual(), h = [], foco = d.activeElement && d.activeElement.id === "im-q";
    var qv = d.getElementById("im-q") ? d.getElementById("im-q").value : "";
    h.push("<h4>1. Procurar o lugar</h4><input type='text' id='im-q' placeholder='cidade, endereço, coordenada ou Plus Code' value='" + esc(qv) + "'>");
    h.push("<div><button class='im-bt pri' data-im='buscar'>Buscar</button><button class='im-bt' data-im='menos' title='Afastar'>−</button><button class='im-bt' data-im='mais' title='Aproximar'>+</button> <span class='im-msg' style='margin:0'>zoom " + M.z + "</span></div>");
    M.resultados.forEach(function (r, i) { h.push("<button class='im-res' data-im='res' data-i='" + i + "'>" + esc(String(r.nome || "").slice(0, 90)) + "</button>"); });
    h.push("<h4>2. Desenhar a área</h4>");
    h.push("<button class='im-bt" + (M.modo === "ret" ? " on" : "") + "' data-im='ret'>Retângulo</button><button class='im-bt" + (M.modo === "poly" ? " on" : "") + "' data-im='poly'>Polígono</button><button class='im-bt' data-im='limpar'>Limpar</button>");
    if (M.modo === "ret") h.push("<div class='im-msg'>Arraste no mapa para desenhar o retângulo.</div>");
    if (M.modo === "poly") h.push("<div class='im-msg'>Clique nos vértices (" + M.poly.length + ") e <button class='im-bt' data-im='fechar-poly'>Fechar polígono</button> (ou duplo clique).</div>");
    h.push("<div id='im-med'>" + htmlMedidas() + "</div>");
    if (editavel()) {
      var E_ = ED(), q = M.sel >= 0 ? M.poly[M.sel] : null;
      h.push("<div class='im-dica'><b>Corrigir o contorno:</b> arraste um <b>quadrado</b> (vértice) · arraste a <b>bolinha</b> do meio de um lado para criar vértice · arraste <b>por dentro</b> para mover tudo (fora dele, ou com Alt, arrasta o mapa) · <b>botão direito</b> ou <b>Delete</b> apaga o vértice selecionado (mínimo 3) · <b>setas</b> movem 0,5 m (Shift 5 m) · <b>Ctrl+Z</b> / <b>Ctrl+Y</b>.</div>");
      h.push("<div style='margin-top:4px'><button class='im-bt' data-im='desfazer'" + (E_.podeDesfazer(M.hist) ? "" : " disabled") + " title='Ctrl+Z'>Desfazer</button><button class='im-bt' data-im='refazer'" + (E_.podeRefazer(M.hist) ? "" : " disabled") + " title='Ctrl+Y'>Refazer</button><button class='im-bt' data-im='apagar-vertice'" + (M.sel >= 0 && M.poly.length > E_.MIN_VERTICES ? "" : " disabled") + " title='Delete ou botão direito'>Apagar vértice</button></div>");
      if (q) h.push("<div class='im-msg'><b>Vértice " + (M.sel + 1) + " de " + M.poly.length + "</b> (graus decimais; Enter aplica)<br><input type='text' class='im-num' id='im-vlat' value='" + q.lat.toFixed(7).replace(".", ",") + "' aria-label='Latitude'> <input type='text' class='im-num' id='im-vlon' value='" + q.lon.toFixed(7).replace(".", ",") + "' aria-label='Longitude'> <button class='im-bt' data-im='aplicar-coord'>Aplicar</button></div>");
      if (contornoMudou()) h.push("<div class='im-mudou'><b>O contorno mudou — extraia de novo.</b> A superfície que já está na obra continua sendo a do contorno anterior; ela só muda quando você extrair outra vez.</div>");
    }
    /* 3. TERRENO SEM VEGETAÇÃO: a opção vem LIGADA (o satélite mede a copa); marcas à mão para quando a máscara automática errar */
    h.push("<h4>3. Terreno sem vegetação</h4>");
    h.push("<label style='display:block'><input type='checkbox' data-im='v-corrigir'" + (M.veg.corrigir ? " checked" : "") + "> <b>Corrigir vegetação (tirar copa das árvores)</b></label>");
    h.push("<div class='im-msg' style='margin:2px 0 4px;color:#444'>O relevo de satélite mede o topo das copas: a mata ciliar vira \"morro\" onde passa o rio. Ligado, a extração tira os pontos sob mata (máscara da ESA WorldCover, 10 m, com folga de 1 pixel de 30 m) e reinterpola o chão a partir do chão aberto em volta. <b>Sob a mata o terreno é estimado: incerteza maior; serve para estudo.</b></div>");
    if (M.veg.corrigir) {
      var V = M.veg, nomeModo = { mata: "Marcar mata", desmarca: "Desmarcar", curso: "Marcar curso d'água" };
      h.push("<div><button class='im-bt" + (M.modo === "mata" ? " on" : "") + "' data-im='v-mata' title='Polígono sobre uma mata que a máscara não viu'>Marcar mata</button><button class='im-bt" + (M.modo === "desmarca" ? " on" : "") + "' data-im='v-desmarca' title='Polígono onde a máscara errou (não é mata)'>Desmarcar</button><button class='im-bt" + (M.modo === "curso" ? " on" : "") + "' data-im='v-curso' title='Linha sobre o rio, vista no satélite'>Marcar curso d'água</button></div>");
      if (ehModoMarca(M.modo)) h.push("<div class='im-msg'><b>" + nomeModo[M.modo] + ":</b> clique no mapa (" + M.rasc.length + " ponto" + (M.rasc.length === 1 ? "" : "s") + "); duplo clique ou <button class='im-bt' data-im='v-concluir'>Concluir</button> <button class='im-bt' data-im='v-cancelar'>Cancelar</button>" + (M.modo === "curso" ? "<br>Clique de montante para jusante (o sentido da água)." : "") + "</div>");
      var itens = [];
      V.mata.forEach(function (_, i) { itens.push("<div class='im-msg' style='margin:2px 0'>Mata " + (i + 1) + " <button class='im-bt' data-im='v-apagar' data-k='mata' data-i='" + i + "'>Apagar</button></div>"); });
      V.desmarca.forEach(function (_, i) { itens.push("<div class='im-msg' style='margin:2px 0'>Desmarcada " + (i + 1) + " <button class='im-bt' data-im='v-apagar' data-k='desmarca' data-i='" + i + "'>Apagar</button></div>"); });
      V.cursos.forEach(function (cu, i) { itens.push("<div class='im-msg' style='margin:2px 0'>Curso d'água " + (i + 1) + " — sentido: <b>" + (cu.sentido === 0 ? "deduzido pelo terreno" : cu.sentido === 1 ? "como desenhado" : "invertido") + "</b> <button class='im-bt' data-im='v-inverter' data-i='" + i + "' title='Inverte a seta'>Inverter</button> <button class='im-bt' data-im='v-apagar' data-k='curso' data-i='" + i + "'>Apagar</button></div>"); });
      if (itens.length) h.push(itens.join("") + "<button class='im-bt' data-im='v-limpar'>Apagar todas as marcas</button>");
      h.push("<label style='display:block;margin-top:4px'><input type='checkbox' data-im='v-osm'" + (V.usarOsm ? " checked" : "") + "> Usar os rios e córregos do OpenStreetMap (waterway)</label>");
      h.push("<div class='im-msg' style='margin:2px 0'>Premissas do leito (editáveis): profundidade <input type='number' class='im-num' min='0' max='10' step='0.1' value='" + String(V.prof).replace(",", ".") + "' data-im='v-prof' style='width:56px'> m · faixa de margem <input type='number' class='im-num' min='0' max='300' step='5' value='" + V.larg + "' data-im='v-larg' style='width:56px'> m</div>");
      h.push("<label style='display:block'><input type='checkbox' data-im='v-hach'" + (V.hachura ? " checked" : "") + "> Mostrar as áreas reinterpoladas (contorno verde tracejado) e o leito (linha azul) na planta e no mapa</label>");
    }
    if (temFab()) {
      h.push("<h4 style='margin-top:8px'>Fonte do relevo</h4>");
      h.push("<label style='display:block'><input type='checkbox' data-im='v-fab'" + (M.fab ? " checked" : "") + "> <b>Relevo: FABDEM — uso não comercial</b></label>");
      h.push("<div style='margin:2px 0;font-size:10px;opacity:.7'>FABDEM V1-2 © University of Bristol (Hawker et al. 2022), CC BY-NC-SA 4.0.</div>");   /* só o rótulo e a atribuição, sem confirmação nem bloqueio (decisão do dono, 05/12/2026); a trava real é o arquivo-chave fora do pacote */
      if (M.fab) h.push("<label style='display:block'><input type='checkbox' data-im='v-matefab'" + (M.veg.mataSobreFab ? " checked" : "") + "> Aplicar também a máscara de mata sobre o FABDEM (ele já tira a floresta; só o curso d'água é indispensável)</label>");
    }
    h.push("<h4>4. Extrair</h4>");
    h.push("<button class='im-bt pri' data-im='extrair'" + (ar && !M.busy ? "" : " disabled") + ">Extrair topografia</button>");
    h.push("<button class='im-bt' data-im='substituir' title='Importa o levantamento (CSV/TXT, UTM) na mesma origem e troca a superfície de satélite'>Substituir pelo levantamento</button>");
    if (M.ultimo) h.push("<button class='im-bt' data-im='ver-sup'>Ver em Superfícies</button>");
    if (vegMudou()) h.push("<div class='im-mudou'><b>A opção de vegetação ou as marcas mudaram — extraia de novo.</b> A superfície que já está na obra segue como foi extraída.</div>");
    h.push("<h4>5. Entorno 3D</h4>");
    var livre = E.fonte === "livre", nomeFundo = livre ? "Livre" : "Google";
    h.push("<div class='im-msg' style='margin:0 0 4px'>Fonte do entorno: " +
      [["livre", "Livre (satélite Esri + relevo Copernicus + prédios OSM)"], ["google", "Google 3D fotorrealista"]].map(function (o) { return "<label style='display:block'><input type='radio' name='im-ent-fonte' data-im='ent-fonte' data-v='" + o[0] + "'" + (E.fonte === o[0] ? " checked" : "") + (E.ocupado ? " disabled" : "") + "> " + o[1] + "</label>"; }).join("") + "</div>");
    h.push("<button class='im-bt" + (E.on ? " on" : " pri") + "' data-im='entorno3d'" + (E.ocupado ? " disabled" : "") + " title='Liga o entorno em 3D no 3D inteiro, centrado na área desenhada, com a superfície extraída por cima na mesma origem e cota'>" + (E.ocupado ? "Montando o entorno…" : E.on ? "Desligar entorno 3D" : "Entorno 3D") + "</button>");
    if (E.on) {
      h.push("<div class='im-msg' style='margin-top:4px'>Camadas: " +
        [["sobreposto", nomeFundo + " + terreno do projeto"], ["so-google", "Só " + nomeFundo], ["so-projeto", "Só terreno do projeto"]].map(function (o) { return "<label style='display:block'><input type='radio' name='im-ent-modo' data-im='ent-modo' data-v='" + o[0] + "'" + (E.modo === o[0] ? " checked" : "") + "> " + o[1] + "</label>"; }).join("") +
        "<label style='display:block;margin-top:4px'>Transparência do terreno do projeto: <input type='range' min='0' max='100' step='5' value='" + Math.round(E.op * 100) + "' data-im='ent-op' style='vertical-align:middle;width:120px'> <span id='im-ent-op'>" + Math.round(E.op * 100) + "%</span> opaco</label>" +
        "<label style='display:block;margin-top:4px'>Folga em volta da área (m): <input type='number' min='0' max='" + (livre ? 3000 : 2000) + "' step='" + (livre ? 100 : 50) + "' value='" + margemAtual() + "' data-im='ent-margem' style='width:70px'></label>" +
        "<button class='im-bt' data-im='ent-enquadrar'>Enquadrar de novo</button></div>");
      if (E.fonteAtiva === "livre" && E.livre) h.push("<div class='im-msg' id='im-ent-livre' style='color:#444'>" + esc(E.livre.pl.niveis.map(function (n, i) { return "foto " + n.z + " (≈ " + String(n.resolucao_m).replace(".", ",") + " m/px, " + (E.livre.fotos[i] ? E.livre.fotos[i].ok + " de " + E.livre.fotos[i].de : "sem") + " blocos)"; }).join(" · ")) + " · relevo " + esc(E.livre.relevo.fonteId) + (E.livre.relevo.texto ? " (" + esc(E.livre.relevo.texto) + ")" : "") + " · " + E.livre.predios + " prédio(s)" + (E.livre.estimadas ? " (" + E.livre.estimadas + " com altura estimada)" : "") + (E.livre.arvores ? " · " + E.livre.arvores + " árvore(s) nas matas do mapa" : "") + "</div>");
    } else h.push("<div class='im-msg'>Usa a área desenhada (ou a da última extração) e " + margemAtual() + " m de folga. " + (livre ? "A foto de satélite exige a licença do OrçaPRO ativa; relevo e prédios, não. Se faltar a foto, o relevo sai com cor de terra." : "Exige a licença do OrçaPRO ativa neste programa e a conta de faturamento do Google da RA em dia; se o Google recusar, o entorno Livre entra sozinho.") + "</div>");
    if (E.on && E.fonteAtiva === "livre" && E.livre && E.livre._vegCtx && !E.ocupado) {
      var vc = vegConfig(), vv = E.livre.veg || {};
      h.push("<h4 style='margin-top:8px'>Árvores do entorno (3D)</h4>");
      h.push("<div class='im-msg' style='margin:0 0 4px'>" + esc(vv.texto || "") + (vv.semRaster ? " O servidor não devolveu a máscara de copa (WorldCover): só valem as matas do mapa e as suas marcas." : "") + " Nunca nascem em via, lote, edificação ou água. O botão <b>Vegetação 3D</b> fica no canto do 3D, com a qualidade (baixa, média, alta).</div>");
      h.push("<div class='im-msg' style='margin:2px 0'>" +
        "<label style='display:block'>Árvores por hectare na mata cheia: <input type='number' class='im-num' min='20' max='400' step='10' value='" + vc.densidade + "' data-im='veg-dens' style='width:64px'></label>" +
        "<label style='display:block'>Altura média (m): <input type='number' class='im-num' min='4' max='30' step='1' value='" + vc.altura + "' data-im='veg-alt' style='width:56px'></label>" +
        "<label style='display:block'>Variação de tamanho (%): <input type='number' class='im-num' min='0' max='80' step='5' value='" + Math.round(vc.variacao * 100) + "' data-im='veg-var' style='width:56px'></label>" +
        "<label style='display:block' title='Chuva (outubro a abril): copas verde-oliva cheias. Seca (maio a setembro): copas amareladas e ipê, jatobá e pequi ralos. Automático segue o mês.'>Estação: <select data-im='veg-est' style='min-height:38px'>" + [["auto", "Automática (pelo mês)"], ["chuva", "Chuva"], ["seca", "Seca"]].map(function (o) { return "<option value='" + o[0] + "'" + (vc.estacao === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
        "<label style='display:block;min-height:38px' title='Parte dos ipês-amarelos aparece florida, como em agosto e setembro'><input type='checkbox' data-im='veg-flor'" + (vc.floracao ? " checked" : "") + "> Ipê-amarelo florido</label>" +
        "<label style='display:block'>Cor da folhagem: <input type='color' value='" + esc(vc.cor) + "' data-im='veg-cor' style='vertical-align:middle;width:44px;height:26px'></label>" +
        "<label style='display:block' title='A mesma semente dá sempre as mesmas árvores nos mesmos lugares'>Semente do sorteio: <input type='number' class='im-num' min='1' max='2147483646' step='1' value='" + vc.semente + "' data-im='veg-sem' style='width:96px'></label></div>");
    }
    h.push("<div class='im-msg' style='color:#555'>" + (E.on && E.fonteAtiva === "livre" ? "Créditos no canto do 3D: " + esc(((E.livre && E.livre.atrib) || []).join(" · ")) : livre ? "Imagem: Esri, Maxar, Earthstar Geographics · Relevo: Copernicus DEM GLO-30 (© DLR e Airbus; Copernicus, UE e ESA) · © OpenStreetMap contributors. Os créditos ficam no canto do 3D enquanto o entorno estiver ligado." : "3D e dados do mapa: © Google. O logo e os créditos aparecem no canto do 3D enquanto o entorno estiver ligado.") + "</div>");
    h.push("<div class='im-fixo'><b>Atenção:</b> " + esc(IM().AVISO) + ".</div>");
    M.msg.forEach(function (m) { h.push("<div class='im-msg" + (m.aviso ? " im-aviso" : "") + "'>" + esc(m.t) + "</div>"); });
    if (M.ultimo && M.ultimo.geo) h.push("<div class='im-msg' style='color:#555'>" + esc(M.ultimo.geo.atribuicao) + "</div>");
    el.innerHTML = h.join("");
    if (foco) { var q = d.getElementById("im-q"); if (q) { q.focus(); try { q.setSelectionRange(qv.length, qv.length); } catch (e) {} } }
    var bd = d.getElementById("im-banda"), cam = camadaAtual();
    if (bd) bd.innerHTML = M.sat.estado === "sem-chave" ? "<div class='im-sat'>Imagem de satélite indisponível: falta a chave Esri no servidor. Mostrando o mapa de ruas do OpenStreetMap. <button class='im-bt' data-im='sat-de-novo'>Tentar de novo</button></div>"
      : M.sat.estado === "erro" ? "<div class='im-sat'>Imagem de satélite não respondeu (" + esc(M.sat.motivo) + "). Mostrando o mapa de ruas. <button class='im-bt' data-im='sat-de-novo'>Tentar de novo</button></div>" : "";
  }
  function atualizar() { if (!M.aberto) return; montar(); painel(); desenhar(); }
  function abrir(opc) {
    if (RAIZ && global.InfJanela && global.InfJanela.destacada(RAIZ)) { try { RAIZ.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }   /* já está na janela separada */
    if (!DOC() || !IM() || !IG()) return false;
    montar(); M.aberto = true; DOC().getElementById("inf-mapa").style.display = "flex";
    /* JANELA PADRÃO (js/infjanela.js): arrastar, minimizar, ampliar, redimensionar; o mapa em canvas se refaz a cada mudança de tamanho (senão fica esticado ou cortado) */
    try { if (global.InfJanela) global.InfJanela.adotar(DOC().getElementById("inf-mapa"), { tipo: "inf-mapa", aoFechar: fechar, aoRedimensionar: function () { desenhar(); agendarTiles(); } }); } catch (eJan) {}
    if (!M.msg.length) msg("Digite a cidade e aperte Buscar; arraste o mapa até achar o terreno, desenhe a área e extraia a topografia.");
    carregarFontes(); atualizar(); global.setTimeout(function () { atualizar(); atualizarTiles(); }, 60);
    return true;
  }
  function fechar() { if (global.InfJanela) global.InfJanela.voltar(RAIZ); M.aberto = false; var e = DOC().getElementById("inf-mapa"); if (e) e.style.display = "none"; }

  /* INF-5 Loteamento: os cursos d'agua marcados nesta tela, em coordenadas do projeto {x,z} (z = -norte, pela implantacao da obra). Sem implantacao nao ha como converter: devolve []. */
  function cursosMarcados() {
    var im = implantacaoDaObra(), G = global.IcarGeo, out = [];
    if (!im || !G || !G.paraMotor) return out;
    var geo = { lat: +im.lat, lon: +im.lon, norte: +im.anguloNorte || 0, x0: 0, y0: 0 };
    M.veg.cursos.forEach(function (cu) { var pts = (cu.pts || []).map(function (q) { var m = G.paraMotor(geo, q.lat, q.lon); return { x: m.x, z: -m.y }; }); if (pts.length >= 2) out.push({ pts: pts, sentido: cu.sentido }); });
    return out;
  }
  var InfMapaUI = {
    cursosMarcados: cursosMarcados, ativo: previa, abrir: abrir, fechar: fechar, buscar: buscar, extrair: extrair, substituirTexto: substituirTexto, texturaDe: texturaDe,
    imagemDe: function (id) { var im = Imagens[id]; return im && im.canvas && im.ctx ? { canvas: im.canvas, ctx: im.ctx } : null; },   /* [INF-R2] a foto de satélite da superfície, para a Cena */ irPara: irPara, modo: modo,
    desenharRetangulo: function (a, b) { fixarArea(IM().retangulo(a, b)); atualizar(); return areaAtual(); },
    veg: function () { return M.veg; }, concluirMarca: concluirMarca, carregarFontes: carregarFontes,
    editar: { selecionar: selecionar, apagar: apagarSelecionado, desfazer: desfazerEdicao, refazer: refazerEdicao, empurrar: empurrarSelecionado, tecla: teclaEdicao, definir: definirCoordenada, mudou: contornoMudou },
    paraTela: paraTela, deTela: deTela, _M: M, _imagens: Imagens,
    entornoCota: entornoCota, ajustarMaterial: ajustarMaterial, entorno: entornoLigar, entornoDesligar: entornoDesligar, entornoModo: entornoModo, entornoOpacidade: entornoOpacidade, entornoMargem: entornoMargem, entornoFonte: entornoFonte, entornoQueda: entornoQueda, entornoEstado: entornoEstado, entornoAplicar: entornoAplicar, _E: E,
    registrar: function (reg) {
      var R = global.BimRibbon;
      if (!previa() || !R || !IM() || !reg) return false;
      R.acrescentar("massa-terreno", "Massa e terreno", "Terreno pelo mapa", [
        { id: "inf-mapa-abrir", rotulo: "Terreno\npelo mapa", icone: "planta", grande: true, dica: "Digite a cidade, ache a chácara no mapa (satélite quando houver), desenhe a área e extraia a topografia: vira uma superfície georreferenciada (UTM SIRGAS 2000) com a imagem estendida no 3D. O relevo é de satélite (~30 m): serve para estudo; o projeto executivo pede levantamento." }
      ], "anotar");
      reg["inf-mapa-abrir"] = function () { abrir(); return true; };
      /* ENTORNO 3D na aba Infraestrutura (o painel é posto lá por js/bimfita.js › ABA_INFRAESTRUTURA) */
      R.acrescentar("massa-terreno", "Massa e terreno", "Mapa e entorno", [
        { id: "inf-entorno-abrir", rotulo: "Entorno 3D", icone: "planta", grande: true, dica: "Liga o entorno em 3D ocupando o 3D inteiro, centrado na área que você marcou no Terreno pelo mapa (ou na superfície extraída), com a superfície do projeto por cima na mesma origem e cota. Fonte padrão: Livre (foto de satélite da Esri sobre o relevo do Copernicus, com os prédios do OpenStreetMap em volume); a outra é o 3D fotorrealista do Google (precisa da conta de faturamento do Google da RA ativa; se ele recusar, o Livre entra sozinho). Escolha ver o fundo + terreno do projeto, só o fundo ou só o terreno, e a transparência. A foto de satélite exige a licença do OrçaPRO ativa; os créditos ficam à vista." }
      ], "anotar");
      reg["inf-entorno-abrir"] = function () { entornoLigar(); return true; };
      return true;
    }
  };
  global.InfMapaUI = InfMapaUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfMapaUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
