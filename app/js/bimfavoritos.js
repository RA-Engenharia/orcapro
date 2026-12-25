/* =====================================================================
 * bimfavoritos.js — FAVORITOS e RECENTES da caixa de ferramentas, o
 * CONTA-GOTAS e o SUBJACENTE de 1 clique (motor puro, 16/12/2026, Fase 2
 * do plano "caminho curto").
 *
 * Pedido do Rogério: chegar "na porta, nos componentes mais rápido". Na caixa
 * lateral cada ferramenta com tipo ganha uma SETINHA: ela abre a galeria com
 * os FAVORITOS (o que a pessoa guardou) e os RECENTES (o que ela usou), cada
 * um com a miniatura do próprio tipo. Clicar num deles arma a ferramenta já
 * com aquele tipo e aquelas opções da Barra de opções.
 *
 * A RECEITA é o que um favorito guarda: a ferramenta (o MESMO id da fita e da
 * caixa) + a família/o tipo + as opções da Barra de opções. Ela é PLANA: só
 * texto, número e sim/não, e um único objeto de um nível (o perfil do pilar e
 * da viga, só com números). Nenhuma lista.
 *  ⚠ NUNCA LISTA DENTRO DE LISTA. O documento gravado vai para a nuvem com o
 *    resto do aparelho, e o Firestore recusa lista dentro de lista ("Nested
 *    arrays are not supported") — a entidade inteira deixa de sincronizar sem
 *    aviso (memória orcapro-nuvem-lista-em-lista: bim_vistas, bim_estrut,
 *    bim_sondagens e bim_pranchas caíram nisso). Por isso favoritos e recentes
 *    são MAPAS por id, não listas; a ordem é o carimbo de tempo de cada um.
 *    tools/test-bimfavoritos.js reprova qualquer lista no documento gravado.
 *  · Gravado POR PESSOA: orcapro:bim:favoritos:<usuário>. Quem divide o
 *    computador não vê o favorito do outro.
 *  · Recente é o que foi USADO (a ferramenta modelou alguma coisa antes de
 *    sair), não o que foi só armado; o mesmo tipo usado de novo sobe para o
 *    topo em vez de repetir. No máximo RECENTES_MAX por ferramenta.
 *
 * O CONTA-GOTAS (js/bimcontagotas.js faz a fiação): Alt + clique numa peça
 * capta a receita DELA e arma a ferramenta dela; Ctrl + Alt + clique aplica o
 * tipo captado na peça clicada. receitaDoElemento() é a leitura da peça;
 * gesto() é a regra de quando o clique é do conta-gotas.
 *
 * PURO: não toca no DOM. Teste: node tools/test-bimfavoritos.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var PREFIXO = "orcapro:bim:favoritos:";
  var RECENTES_MAX = 6, FAVORITOS_MAX = 60;
  /* as ferramentas que têm TIPO (a galeria mostra miniatura e o tipo) — ids da fita */
  var COM_TIPO = { parede: "Parede", piso: "Piso", pilar: "Pilar", viga: "Viga", porta: "Porta", janela: "Janela", componente: "Componente" };
  /* as famílias de cada categoria do seletor (o mesmo mapa do js/bimarqtipos.js CATS) */
  var CAT_FAM = { porta: "porta", janela: "janela" };
  var COMPONENTE = ["mobiliario", "loucas", "cozinha", "banho", "lazer", "luminaria", "paisagismo", "equipamento", "generico", "guarda_corpo"];
  /* o que a receita pode ter, e de que tipo (o resto é jogado fora) */
  var CAMPOS = { ferr: "id", nome: "txt", tipoParede: "id", tipoLaje: "id", famId: "id", tipoId: "id", cat: "id", material: "id",
                 linhaLoc: "id", lajeModo: "id", encadear: "bool", unir: "bool", virar: "bool", mao: "bool", desloc: "num", raio: "num", peitoril: "num", giro: "num" };
  var RE_ID = /^[A-Za-z0-9_:.\-]{1,80}$/;

  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function obj(v) { return v && typeof v === "object" && !Array.isArray(v) ? v : null; }
  function esc(s) { return txt(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function n2(v, c) { var k = Math.pow(10, c == null ? 2 : c); return (Math.round(v * k) / k).toFixed(c == null ? 2 : c).replace(".", ","); }
  function cm(v) { return String(Math.round(v * 1000) / 10).replace(".", ","); }

  /* ------------------------------------------------------------ RECEITA */
  /* a receita saneada: só os campos conhecidos, cada um no tipo certo; perfil só com números. null = sem ferramenta. */
  function sanear(r) {
    r = obj(r); if (!r || !RE_ID.test(txt(r.ferr))) return null;
    var o = {};
    Object.keys(CAMPOS).forEach(function (k) {
      var v = r[k], t = CAMPOS[k];
      if (v == null || v === "") return;
      if (t === "id") { if (RE_ID.test(txt(v))) o[k] = txt(v); }
      else if (t === "txt") { var s = txt(v).replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "").slice(0, 120); if (s) o[k] = s; }
      else if (t === "bool") { if (typeof v === "boolean") o[k] = v; }
      else if (t === "num") { var n = Number(v); if (isFinite(n) && Math.abs(n) < 1e4) o[k] = Math.round(n * 1e4) / 1e4; }
    });
    var p = obj(r.perfil);
    if (p) {
      var pp = {}, temP = false;
      Object.keys(p).slice(0, 20).forEach(function (k) {
        if (!/^[A-Za-z0-9_]{1,30}$/.test(k)) return;
        var v = p[k];
        if (typeof v === "number" && isFinite(v)) { pp[k] = Math.round(v * 1e5) / 1e5; temP = true; }
        else if (typeof v === "string" && v.length <= 60) { pp[k] = v; temP = true; }
        else if (typeof v === "boolean") { pp[k] = v; temP = true; }
      });
      if (temP) o.perfil = pp;
    }
    return o;
  }
  /* a assinatura: duas receitas iguais (fora o nome) têm a mesma — é o que impede o recente repetido */
  function assinatura(r) {
    var s = sanear(r); if (!s) return "";
    /* "dobradiça deste lado" é o padrão e vale o mesmo que não dizer: sem isto o recente gravado antes de existir o campo apareceria duas vezes */
    var ks = Object.keys(s).filter(function (k) { return k !== "nome" && !(k === "mao" && !s.mao); }).sort();
    return ks.map(function (k) {
      var v = s[k];
      if (k === "perfil") v = Object.keys(v).sort().map(function (q) { return q + "=" + v[q]; }).join(",");
      return k + ":" + v;
    }).join("|");
  }
  /* hash curto e estável (FNV-1a 32 bits) para o id do recente */
  function hash(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0; } return h.toString(36); }

  /* ------------------------------------------------------------ DOCUMENTO GRAVADO */
  function vazio() { return { v: 1, fav: {}, rec: {} }; }
  /* o que vem do armazenamento passa pela peneira: entrada estragada cai, o resto fica */
  function sanearDoc(d) {
    d = obj(d); var o = vazio(); if (!d) return o;
    ["fav", "rec"].forEach(function (q) {
      var m = obj(d[q]); if (!m) return;
      Object.keys(m).slice(0, 400).forEach(function (id) {
        if (!RE_ID.test(id)) return;
        var e = obj(m[id]); if (!e) return;
        var r = sanear(e.r); if (!r) return;
        var t = Number(e.t); if (!isFinite(t)) t = 0;
        o[q][id] = { r: r, t: t };
      });
    });
    return o;
  }
  function chave(usuario) { return PREFIXO + (txt(usuario).replace(/[^A-Za-z0-9_@.\-]/g, "_").slice(0, 120) || "local"); }
  function ler(storage, usuario) {
    var d = null;
    try { var s = storage && storage.getItem(chave(usuario)); d = s ? JSON.parse(s) : null; } catch (e) { d = null; }
    return sanearDoc(d);
  }
  function gravar(storage, usuario, d) {
    try { if (!storage) return false; storage.setItem(chave(usuario), JSON.stringify(sanearDoc(d))); return true; } catch (e) { return false; }
  }
  /* guarda a receita como favorito; a mesma receita já guardada não duplica (devolve o id dela) */
  function guardar(d, receita, agora) {
    var r = sanear(receita); if (!r) return null;
    var sig = assinatura(r), ja = null;
    Object.keys(d.fav).forEach(function (id) { if (assinatura(d.fav[id].r) === sig) ja = id; });
    if (ja) { if (r.nome) d.fav[ja].r.nome = r.nome; return ja; }
    if (Object.keys(d.fav).length >= FAVORITOS_MAX) return null;
    var t = fin(agora) ? agora : 0, id = "f" + hash(sig) + (t ? t.toString(36).slice(-4) : "");
    while (d.fav[id]) id += "x";
    d.fav[id] = { r: r, t: t };
    return id;
  }
  function remover(d, id) { if (!d.fav[id]) return false; delete d.fav[id]; return true; }
  function renomear(d, id, nome) { var e = d.fav[id]; if (!e) return false; var s = sanear({ ferr: e.r.ferr, nome: nome }); if (s && s.nome) e.r.nome = s.nome; else delete e.r.nome; return true; }
  /* o recente: a mesma receita sobe para o topo; passou de RECENTES_MAX da ferramenta, sai o mais velho */
  function usar(d, receita, agora) {
    var r = sanear(receita); if (!r) return null;
    var id = "r" + hash(assinatura(r)), t = fin(agora) ? agora : 0;
    d.rec[id] = { r: r, t: t };
    var daFerr = Object.keys(d.rec).filter(function (k) { return d.rec[k].r.ferr === r.ferr; })
      .sort(function (a, b) { return d.rec[b].t - d.rec[a].t; });
    daFerr.slice(RECENTES_MAX).forEach(function (k) { delete d.rec[k]; });
    return id;
  }
  /* o que a galeria mostra de UMA ferramenta (listas só na memória, nunca gravadas): favoritos pela ordem em que foram
     guardados; recentes do mais novo ao mais velho, sem repetir o que já é favorito */
  function daFerramenta(d, ferr) {
    var fav = Object.keys(d.fav).filter(function (k) { return d.fav[k].r.ferr === ferr; }).sort(function (a, b) { return d.fav[a].t - d.fav[b].t; })
      .map(function (k) { return { id: k, r: d.fav[k].r, t: d.fav[k].t, fav: true }; });
    var sigs = {}; fav.forEach(function (f) { sigs[assinatura(f.r)] = 1; });
    var rec = Object.keys(d.rec).filter(function (k) { return d.rec[k].r.ferr === ferr && !sigs[assinatura(d.rec[k].r)]; }).sort(function (a, b) { return d.rec[b].t - d.rec[a].t; })
      .map(function (k) { return { id: k, r: d.rec[k].r, t: d.rec[k].t, fav: false }; });
    return { favoritos: fav, recentes: rec };
  }
  /* ⚠ a regra do Firestore: nenhuma lista dentro de lista (e este documento não tem lista nenhuma) — o teste usa as duas */
  function temListaEmLista(v, dentroDeLista) {
    if (Array.isArray(v)) { if (dentroDeLista) return true; for (var i = 0; i < v.length; i++) if (temListaEmLista(v[i], true)) return true; return false; }
    if (v && typeof v === "object") { var ks = Object.keys(v); for (var j = 0; j < ks.length; j++) if (temListaEmLista(v[ks[j]], false)) return true; }
    return false;
  }
  function temLista(v) {
    if (Array.isArray(v)) return true;
    if (v && typeof v === "object") { var ks = Object.keys(v); for (var j = 0; j < ks.length; j++) if (temLista(v[ks[j]])) return true; }
    return false;
  }

  /* ------------------------------------------------------------ NOME E MINIATURA */
  /* o nome que a galeria mostra. deps: { rotuloParede(id), rotuloLaje(id), nomeFamilia(famId, tipoId) } */
  function nome(r, deps) {
    r = sanear(r); if (!r) return "";
    if (r.nome) return r.nome;
    deps = deps || {};
    function d(fn, a, b) { try { return typeof deps[fn] === "function" ? txt(deps[fn](a, b)) : ""; } catch (e) { return ""; } }
    if (r.ferr === "parede") return d("rotuloParede", r.tipoParede) || (r.tipoParede ? r.tipoParede : "Parede");
    if (r.ferr === "piso") return d("rotuloLaje", r.tipoLaje) || (r.tipoLaje ? r.tipoLaje : "Piso");
    if (r.ferr === "pilar" || r.ferr === "viga") {
      var p = r.perfil || {}, nm = COM_TIPO[r.ferr];
      if (p.forma === "circ" && fin(p.d)) return nm + " Ø" + cm(p.d) + " cm";
      if (fin(p.b) && fin(p.h)) return nm + " " + cm(p.b) + " × " + cm(p.h) + " cm" + (r.material && r.material !== "concreto" ? " · " + r.material : "");
      return nm;
    }
    if (r.famId) return d("nomeFamilia", r.famId, r.tipoId) || r.famId;
    return COM_TIPO[r.ferr] || r.ferr;
  }
  /* a linha de baixo do cartão: as opções que mudam o resultado (peitoril, linha de localização) */
  function detalhe(r) {
    r = sanear(r); if (!r) return "";
    var L = [];
    if (fin(r.peitoril)) L.push("peitoril " + n2(r.peitoril) + " m");
    if (r.linhaLoc && r.linhaLoc !== "eixo") L.push({ faceExt: "face externa", faceInt: "face interna", nucleoExt: "núcleo ext.", nucleoInt: "núcleo int." }[r.linhaLoc] || r.linhaLoc);
    if (fin(r.desloc) && r.desloc) L.push("desloc. " + n2(r.desloc) + " m");
    if (fin(r.giro) && r.giro) L.push("giro " + String(r.giro).replace(".", ",") + "°");
    if (r.virar) L.push("abre para fora");
    if (r.mao) L.push("dobradiça do outro lado");
    return L.join(" · ");
  }
  /* a MINIATURA do tipo: SVG 64 × 44 nas duas tintas do BIM (js/icones.js v2), traço de 1. A neutra é currentColor (o cartão
     a põe em --ic-tinta); o acento vem por CLASSE (.bfv-k traço, .bfv-kf cheio — css/bim-estudio.css): var() em atributo de
     apresentação do SVG não é garantido em todo WebView, regra de CSS é.
     · parede = o CORTE das camadas (núcleo hachurado, revestimentos em faixas, espessura em cm);
     · piso = a laje em corte; pilar/viga = a seção com as medidas;
     · família = a miniatura da própria peça (deps.iconeFamilia devolve o data:URI do seletor de tipos — js/bimarqtipos.js).
     deps: { camadasParede(id) → [{ e, face, material }], espessuraLaje(id), iconeFamilia(famId, tipoId) } */
  var W = 64, H = 44;
  function moldura(corpo, rotulo) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" aria-hidden="true" class="bfv-svg">' +
      '<g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="butt" stroke-linejoin="miter">' + corpo + "</g>" +
      (rotulo ? '<text x="' + (W - 2) + '" y="' + (H - 2) + '" text-anchor="end" font-size="8" font-family="Inter,system-ui,sans-serif" fill="currentColor" stroke="none">' + esc(rotulo) + "</text>" : "") + "</svg>";
  }
  function hachura(x0, y0, x1, y1, passo) {
    var s = "", p = passo || 4;
    for (var k = x0 - (y1 - y0); k < x1; k += p) {
      var ax = Math.max(k, x0), ay = y1 - (ax - k), bx = Math.min(k + (y1 - y0), x1), by = y1 - (bx - k);
      if (bx > ax) s += "M" + ax.toFixed(1) + " " + ay.toFixed(1) + "L" + bx.toFixed(1) + " " + by.toFixed(1);
    }
    return s ? '<path class="bfv-k" stroke-width=".6" d="' + s + '"/>' : "";
  }
  function miniatura(r, deps) {
    r = sanear(r); deps = deps || {}; if (!r) return "";
    function d(fn, a, b) { try { return typeof deps[fn] === "function" ? deps[fn](a, b) : null; } catch (e) { return null; } }
    if (r.ferr === "parede") {
      var cams = d("camadasParede", r.tipoParede);
      cams = Array.isArray(cams) ? cams.filter(function (c) { return c && fin(+c.e) && +c.e > 0; }) : [];
      if (!cams.length) cams = [{ e: 0.14, face: "nucleo" }];
      var tot = cams.reduce(function (a, c) { return a + (+c.e); }, 0), larg = 40, x = (W - larg) / 2, y0 = 4.5, y1 = 33.5, s = "";
      /* a faixa mínima de 1,5 px deixa à vista o revestimento fino (massa, pintura) sem engordar o desenho */
      var ws = cams.map(function (c) { return Math.max(1.5, (+c.e) / tot * larg); }), soma = ws.reduce(function (a, b) { return a + b; }, 0);
      ws = ws.map(function (w) { return w * larg / soma; });
      cams.forEach(function (c, i) {
        var w = ws[i], nuc = c.face === "nucleo";
        s += '<rect x="' + x.toFixed(1) + '" y="' + y0 + '" width="' + w.toFixed(1) + '" height="' + (y1 - y0) + '"' + (nuc ? ' class="bfv-kf" fill-opacity=".14"' : ' fill="currentColor" fill-opacity=".10"') + "/>";
        if (nuc) s += hachura(x, y0, x + w, y1, 4);
        x += w;
      });
      s += '<path d="M' + ((W - larg) / 2) + " " + y0 + "H" + ((W + larg) / 2) + "M" + ((W - larg) / 2) + " " + y1 + "H" + ((W + larg) / 2) + '"/>';
      return moldura(s, cm(tot) + " cm");
    }
    if (r.ferr === "piso") {
      var e = +d("espessuraLaje", r.tipoLaje); if (!(e > 0)) e = 0.12;
      var hh = Math.max(4, Math.min(20, e * 110)), yt = 14.5;
      return moldura('<rect x="6.5" y="' + yt + '" width="51" height="' + hh.toFixed(1) + '" class="bfv-kf" fill-opacity=".14"/>' + hachura(6.5, yt, 57.5, yt + hh, 4) +
        '<path stroke-dasharray="2 1.5" d="M4 ' + (yt - 4) + 'H60"/>', cm(e) + " cm");
    }
    if (r.ferr === "pilar" || r.ferr === "viga") {
      var p = r.perfil || {}, b = +p.b, h2 = +p.h, circ = p.forma === "circ" && +p.d > 0;
      if (circ) { var rr = 14; return moldura('<circle cx="32" cy="18" r="' + rr + '" class="bfv-k bfv-kf" fill-opacity=".14"/>', "Ø" + cm(+p.d)); }
      if (!(b > 0)) b = 0.2; if (!(h2 > 0)) h2 = r.ferr === "viga" ? 0.4 : 0.2;
      var k = 28 / Math.max(b, h2), wb = Math.max(4, b * k), wh = Math.max(4, h2 * k), x0 = 32 - wb / 2, yy = 18 - wh / 2;
      return moldura('<rect x="' + x0.toFixed(1) + '" y="' + yy.toFixed(1) + '" width="' + wb.toFixed(1) + '" height="' + wh.toFixed(1) + '" class="bfv-k bfv-kf" fill-opacity=".14"/>' +
        hachura(x0, yy, x0 + wb, yy + wh, 4), cm(b) + "×" + cm(h2));
    }
    if (r.famId) {
      var uri = d("iconeFamilia", r.famId, r.tipoId);
      if (uri && /^data:image\//.test(txt(uri))) return '<img class="bfv-img" alt="" src="' + esc(uri) + '">';
    }
    return "";
  }

  /* ------------------------------------------------------------ CONTA-GOTAS: a receita de uma peça do modelo */
  /* el = a peça do estado do editor (caixa: parede/laje/pilar/viga; família: famId/tipoId/inst/host).
     deps: { categoriaFamilia(famId) → "porta"|"janela"|categoria, tipoParedeExiste(id), tipoLajeExiste(id), peitoril(famId, tipoId, inst) → m | null }
     → a receita (com a ferramenta da fita que cria uma igual), ou null (a peça não tem ferramenta na caixa) */
  function receitaDoElemento(el, deps) {
    el = obj(el); deps = deps || {}; if (!el) return null;
    function d(fn, a, b, c) { try { return typeof deps[fn] === "function" ? deps[fn](a, b, c) : null; } catch (e) { return null; } }
    if (el.famId) {
      var cat = txt(d("categoriaFamilia", el.famId)), ferr = CAT_FAM[cat] || (COMPONENTE.indexOf(cat) >= 0 ? "componente" : "");
      if (!ferr) return null;
      var r = { ferr: ferr, famId: el.famId, tipoId: el.tipoId != null ? txt(el.tipoId) : "", cat: ferr };
      if (ferr !== "componente") { var pe = d("peitoril", el.famId, el.tipoId, el.inst || {}); if (fin(+pe) && pe !== null) r.peitoril = +pe; }
      return sanear(r);
    }
    if (el.tipo === "parede") {
      var tp = obj(el.tipoParede), tid = tp && tp.id && d("tipoParedeExiste", tp.id) ? tp.id : "";
      return sanear({ ferr: "parede", tipoParede: tid, linhaLoc: el.linhaLoc || "eixo" });
    }
    if (el.tipo === "laje") {
      var tl = obj(el.tipoLaje), lid = tl && tl.id && d("tipoLajeExiste", tl.id) ? tl.id : "";
      return sanear({ ferr: "piso", tipoLaje: lid });
    }
    if (el.tipo === "pilar" || el.tipo === "viga") {
      if (!obj(el.perfil)) return sanear({ ferr: el.tipo });
      return sanear({ ferr: el.tipo, perfil: el.perfil, material: el.material });
    }
    return null;
  }
  /* o gesto: o clique é do conta-gotas? ev = { button, altKey, ctrlKey, metaKey, shiftKey, pointerType }; ctx = { tracando }
     → "captar" (Alt), "aplicar" (Ctrl+Alt) ou null. Só o botão esquerdo do mouse (o toque fica como era); com um traço em
     andamento o Alt é do traço (ângulo livre, sem snap: js/biminstui.js, js/bimcontornoui.js) e o conta-gotas não pega. */
  function gesto(ev, ctx) {
    ev = ev || {}; ctx = ctx || {};
    if (!ev.altKey || ev.metaKey || ev.shiftKey || (ev.button != null && ev.button !== 0) || ev.pointerType === "touch" || ctx.tracando) return null;
    return ev.ctrlKey ? "aplicar" : "captar";
  }

  /* ------------------------------------------------------------ SUBJACENTE DE 1 CLIQUE */
  /* o nível que o botão põe por baixo da planta: o de BAIXO (o maior abaixo deste); no nível mais baixo, o de cima.
     niveis = [{ id, elevacao }] → o id (texto) ou null */
  function nivelSubjacente(niveis, nivelId) {
    var L = (Array.isArray(niveis) ? niveis : []).filter(function (n) { return n && n.id != null && fin(+n.elevacao); });
    var at = L.filter(function (n) { return String(n.id) === String(nivelId); })[0]; if (!at) return null;
    var abaixo = null, acima = null;
    L.forEach(function (n) {
      if (String(n.id) === String(nivelId)) return;
      if (+n.elevacao < +at.elevacao && (!abaixo || +n.elevacao > +abaixo.elevacao)) abaixo = n;
      if (+n.elevacao > +at.elevacao && (!acima || +n.elevacao < +acima.elevacao)) acima = n;
    });
    var r = abaixo || acima;
    return r ? String(r.id) : null;
  }

  var BimFavoritos = {
    PREFIXO: PREFIXO, RECENTES_MAX: RECENTES_MAX, FAVORITOS_MAX: FAVORITOS_MAX, COM_TIPO: COM_TIPO, COMPONENTE: COMPONENTE,
    sanear: sanear, assinatura: assinatura, vazio: vazio, sanearDoc: sanearDoc, chave: chave, ler: ler, gravar: gravar,
    guardar: guardar, remover: remover, renomear: renomear, usar: usar, daFerramenta: daFerramenta,
    temListaEmLista: temListaEmLista, temLista: temLista,
    nome: nome, detalhe: detalhe, miniatura: miniatura,
    receitaDoElemento: receitaDoElemento, gesto: gesto, nivelSubjacente: nivelSubjacente,
    temGaleria: function (id) { return !!COM_TIPO[id]; }
  };

  global.BimFavoritos = BimFavoritos;
  if (typeof module !== "undefined" && module.exports) module.exports = BimFavoritos;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
