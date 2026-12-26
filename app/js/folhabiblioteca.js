/* =====================================================================
 * folhabiblioteca.js — BIBLIOTECA DA FOLHA (26/12/2026): detalhes típicos e símbolos hidráulicos escolhidos um a um
 * (desenhados pelos MESMOS pintores das pranchas do hidro, js/hidpranchas.js) e os blocos salvos pela própria pessoa.
 * O desenho vira primitivas (forma "detalhe" das formas da folha): sai igual na tela, no PDF e no DXF, e é independente
 * do modelo depois de posto. Motor puro (ES5, sem DOM) + a fiação no fim. Os blocos próprios ficam neste computador.
 * Teste: node tools/test-folha-biblioteca.js e node tools/e2e-folha-manual-biblioteca.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function F() { return global.FolhaFormas; }
  function FD() { return global.FolhaDesenho; }
  function txt(v) { return v == null ? "" : String(v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) && v !== null && v !== "" ? n : d; }
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  /* os símbolos da legenda das pranchas, pelo nome que a pessoa lê */
  var SIMBOLOS = [
    ["rg", "Registro de gaveta (RG)"], ["rp", "Registro de pressão (RP)"], ["registro", "Registro de esfera / retenção"], ["hm", "Hidrômetro"],
    ["ponto", "Ponto de utilização"], ["te", "Tê (na planta)"], ["joelho", "Joelho (na planta)"], ["caixa", "Caixa"],
    ["cx:joelho_90", "Conexão: joelho 90°"], ["cx:joelho_45", "Conexão: joelho 45°"], ["cx:curva_90", "Conexão: curva 90°"], ["cx:te", "Conexão: tê"], ["cx:juncao", "Conexão: junção"], ["cx:luva", "Conexão: luva"], ["cx:reducao", "Conexão: redução"], ["cx:cap", "Conexão: cap"],
    ["linhaAF", "Linha de água fria"], ["linhaVE", "Linha de ventilação"], ["linhaAQ", "Linha de água quente"], ["linhaES", "Linha de esgoto (seta = sentido)"], ["linhaAP", "Linha de água pluvial"], ["linhaGAS", "Linha de gás"], ["linhaIN", "Linha de incêndio"],
    ["hidrante", "Hidrante"], ["extintor", "Extintor"], ["chuveiro", "Chuveiro automático"]
  ];
  /* os detalhes típicos que se escolhem um a um (a calha depende do cálculo do telhado e fica só na folha de detalhes) */
  var DETALHES = [
    ["cs", "Caixa sifonada / ralo (corte)"], ["cit", "Caixa de inspeção Tigre DN 100"], ["ci", "Caixa de inspeção (corte)"], ["cg", "Caixa de gordura (corte)"],
    ["bar", "Barrilete (esquema)"], ["res", "Reservatório (corte)"], ["kit", "Kit da bacia com válvula"], ["hm", "Hidrômetro e abrigo (do modelo)"]
  ];

  /* ------------------------------------------------------------ SVG das pranchas → primitivas */
  function cor6(v) {
    var s = txt(v).trim().toLowerCase();
    if (!s || s === "none" || s === "transparent") return "";
    if (s === "black") return "#000000"; if (s === "white") return "#ffffff";
    var m = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(s); if (m) return "#" + m[1] + m[1] + m[2] + m[2] + m[3] + m[3];
    return /^#[0-9a-f]{6}$/.test(s) ? s : "#000000";
  }
  function claro(c) { if (!c) return false; return (0.299 * parseInt(c.slice(1, 3), 16) + 0.587 * parseInt(c.slice(3, 5), 16) + 0.114 * parseInt(c.slice(5, 7), 16)) > 190; }
  function desescapar(s) { return txt(s).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#39;/g, "'").replace(/&#(\d+);/g, function (_, c) { return String.fromCharCode(+c); }).replace(/&amp;/g, "&"); }
  function atributos(s) { var o = {}, re = /([a-zA-Z][a-zA-Z0-9-]*)="([^"]*)"/g, m; while ((m = re.exec(s))) o[m[1]] = m[2]; return o; }
  function deSvg(svg) {
    var out = [], re = /<(line|polygon|polyline|rect|circle|text|path)\b([^>]*?)(\/?)>([^<]*)/g, m;
    while ((m = re.exec(txt(svg)))) {
      var tag = m[1], a = atributos(m[2]), st = cor6(a.stroke), fill = cor6(a.fill), w = num(a["stroke-width"], 0.18), q = null;
      function estilo(o) { if (st) { o.cor = st; o.esp = r3(w); if (a["stroke-dasharray"]) o.dash = txt(a["stroke-dasharray"]).slice(0, 24); } else o.semTraco = true; return o; }
      function cheio(o) { if (fill) { o.preench = fill; if (claro(fill)) o.semDxf = true; } return o; }
      if (tag === "line" && st) q = estilo({ t: "linha", p: [r3(+a.x1), r3(+a.y1), r3(+a.x2), r3(+a.y2)] });
      else if (tag === "polygon" || tag === "polyline") {
        var pts = txt(a.points).trim().split(/\s+/).map(function (s) { var v = s.split(","); return [r3(+v[0]), r3(+v[1])]; }).filter(function (p) { return isFinite(p[0]) && isFinite(p[1]); });
        if (pts.length > 1 && (st || fill)) q = cheio(estilo({ t: "poli", pts: pts, fechada: tag === "polygon" }));
      } else if (tag === "rect" && (st || fill)) {
        var x = num(a.x, 0), y = num(a.y, 0), rw = num(a.width, 0), rh = num(a.height, 0);
        q = cheio(estilo({ t: "poli", pts: [[r3(x), r3(y)], [r3(x + rw), r3(y)], [r3(x + rw), r3(y + rh)], [r3(x), r3(y + rh)]], fechada: true }));
      } else if (tag === "circle" && (st || fill)) q = cheio(estilo({ t: "circulo", x: r3(+a.cx), y: r3(+a.cy), r: r3(+a.r) }));
      else if (tag === "path" && st) {   /* só a curva "M x y Q cx cy x y" dos símbolos */
        var v = txt(a.d).match(/-?\d+(\.\d+)?/g);
        if (v && v.length === 6) { var P = [], i; for (i = 0; i <= 12; i++) { var t = i / 12, u = 1 - t; P.push([r3(u * u * +v[0] + 2 * u * t * +v[2] + t * t * +v[4]), r3(u * u * +v[1] + 2 * u * t * +v[3] + t * t * +v[5])]); } q = estilo({ t: "poli", pts: P, fechada: false }); }
      } else if (tag === "text") {
        var s = desescapar(m[4]); if (!s.trim()) continue;
        q = { t: "texto", x: r3(+a.x), y: r3(+a.y), h: r3(num(a["font-size"], 2.5)), s: s, ancora: a["text-anchor"] || "start", cor: fill || "#000000" };
        if (a["font-weight"] === "bold" || +a["font-weight"] >= 600) q.negrito = true;
        var rot = /rotate\(\s*(-?[\d.]+)/.exec(txt(a.transform)); if (rot) q.ang = r3(-(+rot[1]));
      }
      if (q) out.push(q);
    }
    return out;
  }
  function larguraTexto(q) { var P = global.SvgPdf; return P && P.largura ? P.largura(q.s, q.h, !!q.negrito) : q.s.length * q.h * 0.52; }
  function caixaItens(L) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    function p(x, y) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
    L.forEach(function (q) {
      if (q.t === "linha") { p(q.p[0], q.p[1]); p(q.p[2], q.p[3]); }
      else if (q.t === "poli") q.pts.forEach(function (v) { p(v[0], v[1]); });
      else if (q.t === "circulo") { p(q.x - q.r, q.y - q.r); p(q.x + q.r, q.y + q.r); }
      else if (q.t === "texto") { var w = larguraTexto(q), xi = q.ancora === "end" ? q.x - w : q.ancora === "middle" ? q.x - w / 2 : q.x; p(xi, q.y - q.h * 0.8); p(xi + w, q.y + q.h * 0.25); }
    });
    return L.length ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null;
  }
  function mapear(L, f, k) {
    return L.map(function (q) {
      var n = {}, key; for (key in q) n[key] = q[key];
      if (q.t === "linha") { var a = f(q.p[0], q.p[1]), b = f(q.p[2], q.p[3]); n.p = [a[0], a[1], b[0], b[1]]; }
      else if (q.t === "poli") n.pts = q.pts.map(function (v) { return f(v[0], v[1]); });
      else { var c = f(q.x, q.y); n.x = c[0]; n.y = c[1]; if (q.t === "circulo") n.r = r3(q.r * k); else n.h = r3(q.h * k); }
      return n;
    });
  }
  /* o desenho encostado em (0,0): {itens, w, h} */
  function recortar(itens) {
    var c = caixaItens(itens); if (!c) return null;
    return { itens: mapear(itens, function (x, y) { return [r3(x - c.x), r3(y - c.y)]; }, 1), w: r3(Math.max(0.5, c.w)), h: r3(Math.max(0.5, c.h)) };
  }

  var DEF = {
    rotulo: "Detalhe",
    normalizar: function (b, o) {
      var itens = arr(b.itens).filter(function (q) { return q && (q.t === "linha" ? arr(q.p).length === 4 : q.t === "poli" ? arr(q.pts).length > 1 : q.t === "circulo" ? num(q.r, 0) > 0 : q.t === "texto" && !!txt(q.s)); }).slice(0, 4000);
      var wo = num(b.wo, 0), ho = num(b.ho, 0); if (!itens.length || !(wo > 0) || !(ho > 0)) return null;
      o.itens = itens; o.wo = r3(wo); o.ho = r3(ho); o.k = r3(lim(num(b.k, 1), 0.3, 5));
      o.nome = txt(b.nome).slice(0, 120); if (b.ref) o.ref = txt(b.ref).slice(0, 30);
      o.x = r3(num(b.x, 0)); o.y = r3(num(b.y, 0)); o.w = r3(o.wo * o.k); o.h = r3(o.ho * o.k);
      return o;
    },
    primitivas: function (b) {
      var k = b.k || 1, P = mapear(b.itens, function (x, y) { return [r3(b.x + x * k), r3(b.y + y * k)]; }, k);
      /* clicar em qualquer lugar do detalhe o seleciona (quadro invisível) */
      return [{ t: "poli", pts: [[b.x, b.y], [r3(b.x + b.w), b.y], [r3(b.x + b.w), r3(b.y + b.h)], [b.x, r3(b.y + b.h)]], fechada: true, so: "encaixe" }].concat(P);
    }
  };

  /* o desenho de um item da biblioteca: {itens, w, h} ou null. `modelo` (opcional) = {estado} — só leitura */
  function desenhoDe(id, modelo) {
    var H = global.HidPranchas; if (!H) return null;
    var m = /^(sim|det):(.+)$/.exec(txt(id)); if (!m) return null;
    if (m[1] === "sim") { var s = H.simboloAvulso ? H.simboloAvulso(m[2]) : null; return s ? recortar(deSvg(s)) : null; }
    if (m[2] === "hm" && !temHidrometro(modelo)) return null;
    var d = H.detalheAvulso ? H.detalheAvulso(m[2], { modelo: modelo || {} }) : null;
    return d ? recortar(deSvg(d.svg)) : null;
  }
  function temHidrometro(modelo) { return arr(modelo && modelo.estado && modelo.estado.familias).some(function (f) { return f && f.famId === "hid-hidrometro"; }); }
  function nomeDe(id) {
    var m = /^(sim|det):(.+)$/.exec(txt(id)); if (!m) return "";
    var l = (m[1] === "sim" ? SIMBOLOS : DETALHES).filter(function (q) { return q[0] === m[2]; })[0]; return l ? l[1] : "";
  }
  function bloco(id, modelo, x, y) {
    var d = desenhoDe(id, modelo); if (!d || !FD()) return null;
    return FD().criar("detalhe", { itens: d.itens, wo: d.w, ho: d.h, k: 1, nome: nomeDe(id), ref: id, x: x || 0, y: y || 0 });
  }

  /* ------------------------------------------------------------ legenda direto na folha
     Os MESMOS símbolos da legenda das pranchas, um por linha, com o nome ao lado, num bloco só (move, escala e salva como os detalhes).
     ⚠ só entra o que a pessoa marcou: o sistema não adivinha o que existe no desenho dela. */
  function larg(t, corpo, negrito) {
    var S = global.SvgPdf || (typeof require === "function" ? require("./svgpdf.js") : null);
    return S && S.largura ? S.largura(t, corpo, negrito) : t.length * corpo * (negrito ? 0.66 : 0.56);
  }
  function legendaDesenho(tipos, titulo) {
    var COL = 14, CORPO = 3, CT = 4, m = 2, itens = [], y = m, maior = 0;
    var tit = txt(titulo).trim().slice(0, 60);
    if (tit) { itens.push({ t: "texto", x: m, y: r3(y + CT * 0.85), h: CT, s: tit, ancora: "start", negrito: true }); y += CT + 2; maior = larg(tit, CT, true); }
    arr(tipos).forEach(function (tp) {
      var d = desenhoDe("sim:" + tp), rot = nomeDe("sim:" + tp); if (!d || !rot) return;
      var k = Math.min(1, (COL - 2) / d.w), w = d.w * k, h = d.h * k, lin = Math.max(5, h + 1.6), cx = m + COL / 2, cy = y + lin / 2;
      itens = itens.concat(mapear(d.itens, function (x, yy) { return [r3(cx - w / 2 + x * k), r3(cy - h / 2 + yy * k)]; }, k));
      itens.push({ t: "texto", x: m + COL + 2, y: r3(cy + CORPO * 0.36), h: CORPO, s: rot, ancora: "start" });
      maior = Math.max(maior, COL + 2 + larg(rot, CORPO, false));
      y += lin;
    });
    if (!itens.some(function (q) { return q.t !== "texto"; })) return null;
    var W = r3(maior + 2 * m), Hh = r3(y + m);
    itens.push({ t: "poli", pts: [[0, 0], [W, 0], [W, Hh], [0, Hh]], fechada: true, cor: "#000000", esp: 0.25 });
    return { itens: itens, w: W, h: Hh };
  }
  function legenda(tipos, titulo, x, y) {
    var d = legendaDesenho(tipos, titulo); if (!d || !FD()) return null;
    return FD().criar("detalhe", { itens: d.itens, wo: d.w, ho: d.h, k: 1, nome: "Legenda", ref: "legenda", x: x || 0, y: y || 0 });
  }

  /* ------------------------------------------------------------ blocos próprios
     ⚠ guardados como TEXTO (json): o documento do aparelho vai para a nuvem e lista dentro de lista derruba a gravação inteira */
  var TETO_BLOCOS = 100, TETO_JSON = 200000;
  function empacotar(blocos) {
    var sel = arr(blocos).filter(function (b) { return b && (b.tipo === "desenho" || b.tipo === "texto" || b.tipo === "tabela") && b.forma !== "imagem"; });
    if (!sel.length) return null;
    var x0 = Infinity, y0 = Infinity; sel.forEach(function (b) { x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); });
    return sel.map(function (b) { var n = clone(b); n.x = r3(n.x - x0); n.y = r3(n.y - y0); delete n.fixa; delete n.grp; delete n.fonte; return n; });
  }
  function desempacotar(json, x, y, grp) {
    var L; try { L = JSON.parse(json); } catch (e) { return []; }
    return arr(L).map(function (b) { var n = clone(b); n.x = r3(num(n.x, 0) + x); n.y = r3(num(n.y, 0) + y); if (arr(L).length > 1) n.grp = grp; return n; });
  }
  function salvarEm(mapa, id, nome, blocos, em) {
    var p = empacotar(blocos); if (!p) return { ok: false, motivo: "Selecione o que quer guardar (desenhos, textos ou tabelas)." };
    var j = JSON.stringify(p); if (j.length > TETO_JSON) return { ok: false, motivo: "O bloco ficou grande demais para guardar." };
    if (!txt(nome).trim()) return { ok: false, motivo: "Dê um nome ao bloco." };
    var m = clone(mapa || {}); if (!m[id] && Object.keys(m).length >= TETO_BLOCOS) return { ok: false, motivo: "Já há " + TETO_BLOCOS + " blocos guardados: apague algum." };
    m[id] = { nome: txt(nome).trim().slice(0, 80), em: em || 0, json: j };
    return { ok: true, mapa: m };
  }

  /* ------------------------------------------------------------ a fiação (tela) */
  function aviso(t) { try { if (global.UI && global.UI.toast) global.UI.toast(t, "aviso"); } catch (e) {} status(t); }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.status) global.UI.status(t); } catch (e) {} }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var UIB = {
    chave: function () { var u = ""; try { u = global.Auth && global.Auth.usuarioAtual ? (global.Auth.usuarioAtual() || {}).id : (global.Auth && global.Auth._usuario || {}).id; } catch (e) {} return "orcapro:bim:folha-blocos:" + (u || "local"); },
    ler: function () { try { var m = JSON.parse(global.localStorage.getItem(this.chave()) || "{}"); return m && typeof m === "object" ? m : {}; } catch (e) { return {}; } },
    gravar: function (m) { try { global.localStorage.setItem(this.chave(), JSON.stringify(m)); return true; } catch (e) { aviso("Não consegui guardar o bloco (armazenamento cheio?)."); return false; } },
    modelo: function (U) { var st = U._estadoBim ? U._estadoBim() : null; return st ? { estado: st } : {}; },

    _lugar: function (a, w, h) { return global.FolhaEditar.lugarLivre(a.folha.blocos, a.geo.area, w, h); },
    por: function (U, id, item) {
      var a = U.achar(id); if (!a) return false;
      var novos;
      if (/^meu:/.test(item)) {
        var g = this.ler()[item.slice(4)]; if (!g) return false;
        var bw = 0, bh = 0; desempacotar(g.json, 0, 0, "m").forEach(function (b) { bw = Math.max(bw, (b.x || 0) + (b.w || 0)); bh = Math.max(bh, (b.y || 0) + (b.h || 0)); });
        var p = this._lugar(a, bw, bh); novos = desempacotar(g.json, p.x, p.y, "g" + Date.now().toString(36)).map(function (b) { return global.Prancha.bloco(b); }).filter(Boolean);
      } else {
        var b = bloco(item, this.modelo(U), 0, 0);
        if (!b) { aviso(item === "det:hm" ? "O detalhe do hidrômetro sai da peça colocada no modelo: coloque o hidrômetro primeiro." : "Não consegui desenhar este item."); return false; }
        var q = this._lugar(a, b.w, b.h); b.x = q.x; b.y = q.y; novos = [b];
      }
      if (!novos.length) return false;
      var f = clone(a.folha), n0 = f.blocos.length; f.blocos = f.blocos.concat(novos); U.gravarFolha(a, f);
      var ixs = novos.map(function (x, i) { return n0 + i; }); U._sel = { id: id, ix: ixs[ixs.length - 1], ixs: ixs }; U.pintar(id); U._pintarProps();
      status("Posto na folha: arraste para o lugar. Detalhe: o tamanho muda em Propriedades.");
      return true;
    },
    previa: function (itens, w, h) {
      var b = { tipo: "desenho", forma: "detalhe", itens: itens, wo: w, ho: h, k: 1, x: 0, y: 0, w: w, h: h }, m = Math.max(w, h) * 0.04;
      return '<svg viewBox="' + (-m) + " " + (-m) + " " + (w + 2 * m) + " " + (h + 2 * m) + '" style="width:100%;height:96px;font-family:Arial,Helvetica,sans-serif;background:#fff">' + F().svgPrim(b, DEF.primitivas(b), {}) + "</svg>";
    },
    abrir: function (U, id) {
      var self = this; if (!global.UI || !global.UI.modal) return false;
      var mod = this.modelo(U), meus = this.ler();
      function ficha(item, rotulo, d) { return '<button type="button" data-pv-bib="' + esc(item) + '" style="border:1px solid #c8ced6;border-radius:6px;background:#fff;color:#111;padding:6px;text-align:center;cursor:pointer;font-size:11.5px"' + (d ? "" : ' disabled title="Depende de peça no modelo"') + ">" + (d ? self.previa(d.itens, d.w, d.h) : '<div style="height:96px"></div>') + "<div>" + esc(rotulo) + "</div></button>"; }
      function grade(l) { return '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">' + l + "</div>"; }
      var h = '<div data-pv-biblioteca="1" style="max-height:62vh;overflow:auto"><h4 style="margin:0 0 6px">Detalhes típicos</h4>' +
        grade(DETALHES.map(function (q) { return ficha("det:" + q[0], q[1], desenhoDe("det:" + q[0], mod)); }).join("")) +
        '<h4 style="margin:12px 0 6px">Símbolos hidráulicos</h4>' + grade(SIMBOLOS.map(function (q) { return ficha("sim:" + q[0], q[1], desenhoDe("sim:" + q[0], mod)); }).join("")) +
        '<h4 style="margin:12px 0 6px">Meus blocos</h4>' + (Object.keys(meus).length ? Object.keys(meus).map(function (k) {
          return '<div style="display:flex;gap:6px;margin:3px 0"><button type="button" class="btn sm" data-pv-bib="meu:' + esc(k) + '" style="flex:1;text-align:left">' + esc(meus[k].nome) + '</button><button type="button" class="btn sm ghost" data-pv-bib-apagar="' + esc(k) + '" title="Apagar este bloco guardado">Apagar</button></div>';
        }).join("") : '<p class="muted" style="font-size:12px">Nenhum ainda: selecione na folha e use Biblioteca › Salvar seleção como bloco.</p>') + "</div>";
      global.UI.modal("Biblioteca da folha", h, [{ texto: "Fechar", onClick: function () { global.UI.fecharModal(); } }]);
      var raiz = global.document.querySelector("[data-pv-biblioteca]"); if (!raiz) return false;
      raiz.addEventListener("click", function (ev) {
        var ap = ev.target.closest("[data-pv-bib-apagar]");
        if (ap) { var k = ap.getAttribute("data-pv-bib-apagar"), m = self.ler(); if (m[k] && global.confirm("Apagar o bloco guardado \"" + m[k].nome + "\"? As folhas que já o usam não mudam.")) { delete m[k]; self.gravar(m); global.UI.fecharModal(); self.abrir(U, id); } return; }
        var bt = ev.target.closest("[data-pv-bib]"); if (!bt || bt.disabled) return;
        global.UI.fecharModal(); self.por(U, id, bt.getAttribute("data-pv-bib"));
      });
      return true;
    },
    salvarSelecao: function (U, id) {
      var self = this, a = U.achar(id); if (!a) return false;
      var ixs = global.FolhaEditarUI ? global.FolhaEditarUI.ixs(U, id) : (U._sel && U._sel.id === id ? [U._sel.ix] : []);
      var sel = ixs.map(function (i) { return a.folha.blocos[i]; });
      if (!empacotar(sel)) { aviso("Selecione o que quer guardar (desenhos, textos ou tabelas; Shift+clique soma)."); return false; }
      if (!global.UI || !global.UI.modal) return false;
      global.UI.modal("Salvar como bloco", '<label style="display:block;font-size:12.5px">Nome do bloco<br><input data-pv-campo="nome" maxlength="80" style="width:100%"></label><p class="muted" style="font-size:12px;margin:8px 0 0">Fica guardado neste computador, para pôr em qualquer folha.</p>', [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Salvar", classe: "primary", onClick: function () {
          var nome = global.document.querySelector('[data-pv-campo="nome"]').value, r = salvarEm(self.ler(), "b" + Date.now().toString(36), nome, sel, Date.now());
          if (!r.ok) { aviso(r.motivo); return; }
          global.UI.fecharModal(); if (self.gravar(r.mapa)) status("Bloco guardado: " + nome + ".");
        } }]);
      return true;
    }
  };

  var API = { legenda: legenda, legendaDesenho: legendaDesenho, DEF: DEF, SIMBOLOS: SIMBOLOS, DETALHES: DETALHES, deSvg: deSvg, recortar: recortar, desenhoDe: desenhoDe, bloco: bloco, nomeDe: nomeDe, empacotar: empacotar, desempacotar: desempacotar, salvarEm: salvarEm, TETO_BLOCOS: TETO_BLOCOS, UI: UIB };
  global.FolhaBiblioteca = API;
  if (F() && F().registrar) F().registrar("detalhe", DEF);
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
