/* =====================================================================
 * hidpranchasedit.js — AJUSTES MANUAIS POR VISTA das pranchas do hidrossanitário (motor PURO, ES5, sem DOM, Node-testável).
 * Pedido do Rogério (17/11/2026, etapa 3): "as pranchas viram folhas SALVAS, reabríveis e EDITÁVEIS: em cada vista o usuário arrasta o
 * crop e a profundidade, gira o isométrico, esconde/mostra por categoria e por elemento, move/redimensiona a viewport e move rótulos e
 * balões. REGERAR NÃO APAGA O AJUSTE MANUAL; há 'voltar ao automático' por vista."
 *
 * O MODELO. O ajuste mora FORA da folha gerada: um mapa  vistas[chave] = ajuste  por obra (localStorage
 * `orcapro:hid:pranchas:ajustes:<obra>`). A chave é ESTÁVEL (não é o número da folha, que muda quando entra ambiente):
 *   - vista de modelo (isométrico/perspectiva):  "persp|<ambiente>|<grupo>|<pavimento>"  ou  "iso|<título do isométrico>"
 *   - bloco da folha (planta, corte, reservatório…): "<tipo>|<título da folha>#<ordem do bloco>"
 * O gerador (js/hidpranchas.js) LÊ o ajuste a cada geração: o que muda a FOTO do modelo (câmera, crop, o que está escondido no 3D) entra
 * no desenho da vista; o que é só do desenho da folha (viewport, rótulos, camadas) é aplicado por aplicarSvg() em cima do SVG pronto.
 * Por isso regerar refaz o automático e reaplica o manual por cima — nunca o contrário.
 *
 * O AJUSTE de uma vista (todas as partes são opcionais; sem a parte = automático):
 *   cam     { vista: "SE"|"SO"|"NE"|"NO"|null, az: graus|null, travada: bool }  câmera do isométrico (az = órbita livre, em graus)
 *   crop    { x0, x1, z0, z1, y0, y1 }  caixa de corte em metros do modelo (planta e profundidade/altura)
 *   oculto  { cats: [id BimFoco], discs: [id], camadas: [data-cam], uids: ["mid:expressID"] }  o que sai da vista
 *   vp      { dx, dy, k }  a viewport na folha: deslocamento em mm de papel e fator de tamanho (k=1 = como saiu)
 *   rot     { "<texto>#<n>": { dx, dy } }  rótulos e balões movidos (mm de papel)
 *   moldura { rx0, ry0, rx1, ry1 }  a MOLDURA (caixa recortada) da vista, SEM mexer na escala (pedido do Rogério, 18/12/2026: a moldura azul de uma vista grande cobria a folha e
 *           impedia selecionar as outras). Os limites são RELATIVOS à origem do bloco (rx0 = x0 − b.x…), em mm do espaço do desenho do bloco (o de data-x/y/w/h do SVG gerado,
 *           ANTES do vp) — como o vp e os rótulos, sobrevive a regerar com o bloco em outro lugar da folha (⚠ revisão 18/12: gravada ABSOLUTA, cortar 20 mm da direita e regerar o bloco
 *           30 mm adiante mostrava só 50 mm e sumia o lado esquerdo). Forma antiga (x0,y0,x1,y1 absolutos, nunca publicada) é descartada sem erro: a vista volta ao automático.
 *           O vp (dx,dy,k) é aplicado em cima: a moldura anda e escala junto com o desenho, então "moldura + vp" compõem em qualquer ordem de edição.
 *           A moldura RECORTA o conteúdo (clipPath) e encolhe a área de seleção; transform, escala, fontes e penas não mudam. Nunca maior que o bloco original nem menor que K.moldMin.
 *           O TÍTULO da vista fica FORA do recorte, PRESO ao canto da moldura (como na referência) — ver "TÍTULO PRESO À MOLDURA" abaixo; sem desvio automático nem aviso.
 *   titulos { "<nome>#<n>": { dx, dy } }  o arrasto manual do título, relativo à âncora (mm do desenho do bloco, como rot).
 *           DXF/DWG saem do desenho do gerador, não deste SVG ajustado: ignoram a moldura (como já ignoram o vp).
 *
 *   HidPranchasEdit.vazio() · normalizar(a) · ler(obra) · gravar(obra, aj) · ajusteDe(aj, chave)
 *   .definir(aj, chave, parte, valor)  → novo aj (valor null/neutro remove a parte)
 *   .voltarAutomatico(aj, chave, partes?)  → novo aj
 *   .aplicarSvg(svg, aj)  → svg com viewport, camadas ocultas e rótulos movidos  ·  .blocosDoSvg(svg) → vistas editáveis da folha
 *   .rasterMuda(ajV) → o ajuste exige refazer a FOTO do modelo?  ·  .azDeCamera(pos, alvo) → graus
 * Teste: node tools/test-hid-pranchas-editaveis.js · node tools/test-hid-pranchas-moldura.js
 * ===================================================================== */
(function (global) {
  "use strict";

  /* hid:geometria-inicio — ajuste de DESENHO e de VISTA (mm de papel, graus, metros do modelo): nenhum valor de norma aqui */
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function arred(v, c) { var f = Math.pow(10, c == null ? 3 : c); return Math.round(v * f) / f; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function slug(s) { return txt(s).normalize ? txt(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") : txt(s).toLowerCase().replace(/[^a-z0-9]+/g, "-"); }

  var CHAVE = "orcapro:hid:pranchas:ajustes:";
  var VISTAS = ["SE", "SO", "NE", "NO"];
  var PARTES = ["cam", "crop", "oculto", "vp", "rot", "moldura", "titulos"];
  /* ⚠ kMin/kMax 0,2–5 (eram 0,3–3) desde 17/12/2026: a ESCALA escolhida por vista vira o fator da viewport (1:50 → 1:25 = 200 %); 1:100 → 1:20 pede 500 % e 1:25 → 1:125 pede 20 % */
  var K = { kMin: 0.2, kMax: 5, dMax: 2000, azMax: 360, moldMin: 10, minTinta: 3, minTraco: 15, minTextos: 2, margemCol: 5, tolCelula: 2, tolMold: 0.01, snap: 1.5, passo: 0.5, cel: 3, celMin: 4, tolAnc: 2 };   /* moldMin/snap/passo: mm de papel (lado mínimo da moldura, imã nas bordas do bloco, passo do arrasto) */   /* limites do que a tela aceita (viewport 20 %–500 %, deslocamento até 2 m de papel) */

  function vazio() { return { versao: 1, vistas: {} }; }

  /* ------------------------------------------------------------ normalização (nada de lixo no armazenamento) */
  function lista(v) { var o = [], vistos = {}; arr(v).forEach(function (x) { x = txt(x); if (x && !vistos[x]) { vistos[x] = 1; o.push(x); } }); return o; }
  function normCam(c) {
    if (!c || typeof c !== "object") return null;
    var o = {}, v = txt(c.vista).toUpperCase();
    if (VISTAS.indexOf(v) >= 0) o.vista = v;
    if (fin(+c.az) && c.az !== null && c.az !== "") { var a = ((+c.az % K.azMax) + K.azMax) % K.azMax; o.az = arred(a, 1); delete o.vista; }
    if (c.travada) o.travada = true;
    return o.vista != null || o.az != null ? o : null;
  }
  function normCrop(c) {
    if (!c || typeof c !== "object") return null;
    var o = {}, ok = false;
    ["x0", "x1", "z0", "z1", "y0", "y1"].forEach(function (k) { if (c[k] !== null && c[k] !== "" && c[k] !== undefined && fin(+c[k])) { o[k] = arred(+c[k], 3); ok = true; } });
    if (!ok) return null;
    if (o.x0 != null && o.x1 != null && !(o.x1 > o.x0)) return null;
    if (o.z0 != null && o.z1 != null && !(o.z1 > o.z0)) return null;
    if (o.y0 != null && o.y1 != null && !(o.y1 > o.y0)) return null;
    return o;
  }
  function normOculto(c) {
    if (!c || typeof c !== "object") return null;
    var o = { cats: lista(c.cats), discs: lista(c.discs), camadas: lista(c.camadas), uids: lista(c.uids) };
    return o.cats.length || o.discs.length || o.camadas.length || o.uids.length ? o : null;
  }
  function normVp(c) {
    if (!c || typeof c !== "object") return null;
    var dx = Math.max(-K.dMax, Math.min(K.dMax, num(c.dx, 0))), dy = Math.max(-K.dMax, Math.min(K.dMax, num(c.dy, 0))), k = Math.max(K.kMin, Math.min(K.kMax, num(c.k, 1)));
    dx = arred(dx, 2); dy = arred(dy, 2); k = arred(k, 3);
    if (dx === 0 && dy === 0 && k === 1) return null;
    var o = { dx: dx, dy: dy, k: k };
    /* em = a moldura AUTOMÁTICA [x, y, w, h] da vista quando a pessoa a soltou ali: é o que diz se o deslocamento ainda vale para o arranjo de agora */
    if (c.em && c.em.length === 4 && [0, 1, 2, 3].every(function (i) { return fin(+c.em[i]); })) o.em = [0, 1, 2, 3].map(function (i) { return arred(+c.em[i], 2); });
    return o;
  }
  function normRot(c) {
    if (!c || typeof c !== "object") return null;
    var o = {}, n = 0;
    Object.keys(c).forEach(function (k) {
      var d = c[k]; if (!d || typeof d !== "object") return;
      var dx = arred(Math.max(-K.dMax, Math.min(K.dMax, num(d.dx, 0))), 2), dy = arred(Math.max(-K.dMax, Math.min(K.dMax, num(d.dy, 0))), 2);
      if (dx === 0 && dy === 0) return; o[k] = { dx: dx, dy: dy }; n++;
    });
    return n ? o : null;
  }
  function normMoldura(c) {
    if (!c || typeof c !== "object") return null;
    var o = { rx0: num(c.rx0, NaN), ry0: num(c.ry0, NaN), rx1: num(c.rx1, NaN), ry1: num(c.ry1, NaN) };   /* a forma antiga (x0…) não tem rx0: cai fora sem erro */
    if (!fin(o.rx0) || !fin(o.ry0) || !fin(o.rx1) || !fin(o.ry1)) return null;
    ["rx0", "ry0", "rx1", "ry1"].forEach(function (k) { o[k] = arred(o[k], 2); });
    if (o.rx1 - o.rx0 < K.moldMin || o.ry1 - o.ry0 < K.moldMin) return null;
    return o;
  }
  var NORM = { cam: normCam, crop: normCrop, oculto: normOculto, vp: normVp, rot: normRot, moldura: normMoldura, titulos: normRot };
  function normVista(v) {
    var o = {}, n = 0; if (!v || typeof v !== "object") return null;
    PARTES.forEach(function (p) { var x = NORM[p](v[p]); if (x) { o[p] = x; n++; } });
    return n ? o : null;
  }
  function normalizar(a) {
    var o = vazio(); if (!a || typeof a !== "object") return o;
    Object.keys(a.vistas || {}).forEach(function (k) { var v = normVista(a.vistas[k]); if (v && txt(k)) o.vistas[k] = v; });
    return o;
  }

  /* ------------------------------------------------------------ armazenamento por obra */
  function chaveObra(obraKey) { return CHAVE + (txt(obraKey) || "geral"); }
  function ler(obraKey, ls) {
    var L = ls || (global.localStorage || null), v = null;
    try { v = L ? JSON.parse(L.getItem(chaveObra(obraKey)) || "null") : null; } catch (e) { v = null; }
    return normalizar(v);
  }
  function gravar(obraKey, aj, ls) {
    var L = ls || (global.localStorage || null);
    try { if (L) { var n = normalizar(aj); if (Object.keys(n.vistas).length) L.setItem(chaveObra(obraKey), JSON.stringify(n)); else L.removeItem(chaveObra(obraKey)); } return !!L; } catch (e) { return false; }
  }

  /* ------------------------------------------------------------ edição (funcional: devolve um ajuste novo) */
  function ajusteDe(aj, chave) { var v = aj && aj.vistas ? aj.vistas[txt(chave)] : null; return v ? clone(v) : null; }
  function definir(aj, chave, parte, valor) {
    var o = normalizar(aj), c = txt(chave);
    if (!c || PARTES.indexOf(parte) < 0) return o;
    var v = o.vistas[c] ? clone(o.vistas[c]) : {};
    var x = valor == null ? null : NORM[parte](valor);
    if (x) v[parte] = x; else delete v[parte];
    var n = normVista(v); if (n) o.vistas[c] = n; else delete o.vistas[c];
    return o;
  }
  function voltarAutomatico(aj, chave, partes) {
    var o = normalizar(aj), c = txt(chave); if (!o.vistas[c]) return o;
    var ps = arr(partes).length ? partes : PARTES, v = clone(o.vistas[c]);
    ps.forEach(function (p) { delete v[p]; });
    var n = normVista(v); if (n) o.vistas[c] = n; else delete o.vistas[c];
    return o;
  }
  /* o ajuste exige refazer a FOTO do modelo (câmera, crop e o que se esconde no 3D)? Viewport, rótulos e camadas do desenho NÃO exigem */
  function rasterMuda(v) {
    if (!v) return false;
    var o = v.oculto || {};
    return !!(v.cam || v.crop || arr(o.cats).length || arr(o.discs).length || arr(o.uids).length);
  }
  /* a câmera do 3D (posição − alvo no plano XZ) → o azimute da projeção da prancha: SE = 0°, SO = 90°, NO = 180°, NE = 270° (o quadrante do projetor) */
  function azDeCamera(pos, alvo) {
    var dx = num(pos && pos[0], 0) - num(alvo && alvo[0], 0), dz = num(pos && pos[2], 0) - num(alvo && alvo[2], 0);
    if (Math.abs(dx) < 1e-9 && Math.abs(dz) < 1e-9) return 0;
    var a = Math.atan2(dx - dz, dx + dz) * 180 / Math.PI;
    return arred(((a % 360) + 360) % 360, 1);
  }
  var QUAD = { SE: 0, SO: 90, NO: 180, NE: 270 };
  /* o ângulo (graus) da câmera do ajuste, ou null se for automático */
  function anguloDe(cam) { if (!cam) return null; if (fin(cam.az)) return cam.az; return QUAD[cam.vista] != null ? QUAD[cam.vista] : null; }
  /* o nome do quadrante mais próximo de um ângulo (o rótulo da tela) */
  function quadranteDe(az) { var m = null, d = 1e9; Object.keys(QUAD).forEach(function (q) { var x = Math.abs(((az - QUAD[q] + 540) % 360) - 180); if (x < d) { d = x; m = q; } }); return m; }

  /* ------------------------------------------------------------ SVG: os blocos (vistas) da folha */
  /* os grupos <g data-bloco=…> do SVG, com a posição do texto: [{ ini, fim, abertura, attrs, chave, tipo, x, y, w, h, escala }] (fim = depois do </g>) */
  function atributos(tag) {
    var o = {}, re = /([A-Za-z_:][-A-Za-z0-9_:.]*)="([^"]*)"/g, m;
    while ((m = re.exec(tag))) o[m[1]] = m[2];
    return o;
  }
  function acharBlocos(svg) {
    var s = txt(svg), re = /<g\b[^>]*>|<\/g>/g, m, pilha = [], out = [];
    while ((m = re.exec(s))) {
      if (m[0].charAt(1) === "/") { var t = pilha.pop(); if (t && t.bloco) { t.fim = m.index + m[0].length; t.corpoFim = m.index; out.push(t); } continue; }
      if (/\/>$/.test(m[0])) continue;
      var at = atributos(m[0]), isB = at["data-bloco"] != null;
      pilha.push({ bloco: isB, ini: m.index, abertura: m[0], corpoIni: m.index + m[0].length, attrs: at });
    }
    out.sort(function (a, b) { return a.ini - b.ini; });
    out.forEach(function (b) {
      b.tipo = txt(b.attrs["data-bloco"]).replace(/-\d+$/, ""); b.x = num(b.attrs["data-x"], 0); b.y = num(b.attrs["data-y"], 0); b.w = num(b.attrs["data-w"], 0); b.h = num(b.attrs["data-h"], 0);
      b.escala = txt(b.attrs["data-escala"]); b.chave = txt(b.attrs["data-chave"]) || txt(b.attrs["data-bloco"]);
    });
    return out;
  }
  function textosDe(corpo) {
    var out = [], re = /<text\b([^>]*)>([\s\S]*?)<\/text>/g, m, vistos = {};
    while ((m = re.exec(corpo))) {
      var conteudo = txt(m[2]).replace(/<[^>]*>/g, ""), n = vistos[conteudo] = (vistos[conteudo] || 0) + 1, at = atributos("<text " + m[1] + ">");
      out.push({ ini: m.index, fim: m.index + m[0].length, texto: conteudo, id: conteudo + "#" + n, x: num(at.x, 0), y: num(at.y, 0), balao: at["data-detalhe"] != null, tam: num(at["font-size"], 2) });
    }
    return out;
  }
  function camadasDe(corpo) {
    var o = {}, re = /\sdata-cam="([^"]*)"/g, m; while ((m = re.exec(corpo))) o[m[1]] = (o[m[1]] || 0) + 1;
    return Object.keys(o).sort().map(function (k) { return { id: k, n: o[k] }; });
  }
  /* as vistas EDITÁVEIS da folha (o que a tela lista e permite ajustar): chave, tipo, retângulo em mm de papel, escala, camadas e rótulos */
  function blocosDoSvg(svg) {
    var s = txt(svg);
    return acharBlocos(s).map(function (b) {
      var corpo = s.slice(b.corpoIni, b.corpoFim), tx = textosDe(corpo);
      return { chave: b.chave, tipo: b.tipo, x: b.x, y: b.y, w: b.w, h: b.h, escala: b.escala, camadas: camadasDe(corpo), rotulos: tx.filter(function (t) { return t.texto.length > 0; }).map(function (t) { return { id: t.id, texto: t.texto, x: t.x, y: t.y, balao: t.balao }; }) };
    });
  }

  /* ------------------------------------------------------------ SVG: aplica o ajuste de desenho por cima do SVG pronto */
  function moverRotulos(corpo, rot) {
    var tx = textosDe(corpo), partes = [], pos = 0, mexidos = 0;
    tx.forEach(function (t) {
      var r = rot[t.id]; if (!r) return;
      var ini = t.ini;
      /* o balão (círculo desenhado logo antes do número) anda junto */
      if (t.balao) { var ant = corpo.slice(pos, ini), mc = /<circle\b[^>]*\/>\s*$/.exec(ant); if (mc) ini = pos + mc.index; }
      if (ini < pos) return;
      partes.push(corpo.slice(pos, ini));
      partes.push('<line x1="' + arred(t.x, 3) + '" y1="' + arred(t.y, 3) + '" x2="' + arred(t.x + r.dx, 3) + '" y2="' + arred(t.y + r.dy, 3) + '" stroke="#7a7a7a" stroke-width="0.12" stroke-dasharray="0.8 0.8" data-aj="rot-guia"/>');
      partes.push('<g transform="translate(' + arred(r.dx, 3) + " " + arred(r.dy, 3) + ')" data-aj="rot">' + corpo.slice(ini, t.fim) + "</g>");
      pos = t.fim; mexidos++;
    });
    partes.push(corpo.slice(pos));
    return { corpo: partes.join(""), n: mexidos };
  }
  function ocultarCamadas(corpo, cams) {
    if (!cams.length) return corpo;
    var set = {}; cams.forEach(function (c) { set[c] = 1; });
    return corpo.replace(/(<[A-Za-z]+\b[^>]*?)(\sdata-cam="([^"]*)")/g, function (m0, a, b, c) { return set[c] ? a + b + ' display="none"' : m0; });
  }
  /* o título da vista como o gerador o desenha: [linha HID-SIMBOLO] [círculo + número (data-detalhe)] <text data-titulo> [linha HID-TITULO-FINO] [text data-esc-titulo | texto da escala do isométrico].
     Devolve { titulo: o trecho, corpo: o corpo sem ele, cx, cy: o centro aproximado do título } ou null se a vista não tem título reconhecível (então fica tudo dentro do recorte). */
  /* ⚠ 8ª rodada: a nota da escala pode quebrar em várias linhas — a 1ª leva data-esc-titulo e as seguintes `data-esc-linha="1"`, coladas depois dela; sem pegar as linhas o grupo do título levava
     só a 1ª, as outras eram cortadas pela moldura, contavam como tinta do desenho e não andavam no "Mover título". */
  var RE_TIT = new RegExp("(?:<line\\b[^>]*data-cam=\"HID-SIMBOLO\"[^>]*/>\\s*)?(?:<circle\\b[^>]*/>\\s*<text\\b[^>]*data-detalhe=\"[^\"]*\"[^>]*>[^<]*</text>\\s*)?<text\\b[^>]*data-titulo=\"1\"[^>]*>[^<]*</text>(?:\\s*<line\\b[^>]*data-cam=\"HID-TITULO-FINO\"[^>]*/>)?(?:\\s*<text\\b[^>]*data-esc-titulo=\"[^\"]*\"[^>]*>[^<]*</text>(?:\\s*<text\\b[^>]*data-esc-linha=\"1\"[^>]*>[^<]*</text>)*)?");
  function tirarTitulos(corpo) {
    var itens = [], out = corpo, pos = 0;
    for (;;) {
      var re = new RegExp(RE_TIT.source), m = re.exec(out.slice(pos)); if (!m) break;
      var ini = pos + m.index, t = m[0];
      if (/^<line/.test(t)) { var mt = /^\s*<text\b(?![^>]*data-)[^>]*>[^<]*<\/text>/.exec(out.slice(ini + t.length)); if (mt) t += mt[0]; }   /* isométrico: "SEM ESCALA" vem depois do nome */
      var at = atributos(/<text\b[^>]*data-titulo="1"[^>]*>/.exec(t)[0]);
      itens.push({ titulo: t, cx: num(at.x, 0), cy: num(at.y, 0) });
      out = out.slice(0, ini) + out.slice(ini + t.length); pos = ini;   /* um bloco pode ter vários títulos (vários isométricos na mesma vista) */
    }
    return itens.length ? { corpo: out, itens: itens } : null;
  }
  /* largura do texto: a real da Helvetica do PDF (SvgPdf.largura) quando o módulo está carregado; senão a estimativa n × corpo × 0,6 (a Helvetica em MAIÚSCULAS é mais larga: ~0,68) */
  function larguraTxt(t, fs, negrito) {
    var SP = global.SvgPdf; if (!SP && typeof require === "function") { try { SP = require("./svgpdf.js"); } catch (e) { SP = null; } }
    var d = t.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"');
    return SP && SP.largura ? SP.largura(d, fs, !!negrito) : d.length * fs * 0.6;
  }
  function caixaTitulo(frag) {
    var bx = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
    function add(x0, y0, x1, y1) { bx.x0 = Math.min(bx.x0, x0); bx.y0 = Math.min(bx.y0, y0); bx.x1 = Math.max(bx.x1, x1); bx.y1 = Math.max(bx.y1, y1); }
    var re = /<(line|circle|text)\b([^>]*)>([^<]*)/g, m;
    while ((m = re.exec(frag))) {
      var a = atributos("<" + m[1] + " " + m[2] + ">");
      if (m[1] === "line") add(Math.min(num(a.x1, 0), num(a.x2, 0)), Math.min(num(a.y1, 0), num(a.y2, 0)), Math.max(num(a.x1, 0), num(a.x2, 0)), Math.max(num(a.y1, 0), num(a.y2, 0)));
      else if (m[1] === "circle") add(num(a.cx, 0) - num(a.r, 0), num(a.cy, 0) - num(a.r, 0), num(a.cx, 0) + num(a.r, 0), num(a.cy, 0) + num(a.r, 0));
      else { var fs = num(a["font-size"], 2.5), w = larguraTxt(m[3], fs, /bold|[6-9]00/.test(a["font-weight"] || "")), x = num(a.x, 0), y = num(a.y, 0), an = a["text-anchor"], xa = an === "middle" ? x - w / 2 : (an === "end" ? x - w : x); add(xa, y - fs * 0.8, xa + w, y + fs * 0.2); }
    }
    return bx;
  }
  /* a CÉLULA de cada título num mosaico (3ª volta, M-B): a região da vista a que o título pertence — colunas pelo x dos títulos, linhas pela faixa até o título da linha seguinte
     (títulos no ALTO da célula: a célula desce do título; títulos EMBAIXO da célula: sobe até o título anterior). Só quando a CÉLULA não toca a moldura a vista foi recortada. */
  function celulasDosTitulos(caixas, b) {
    function grupos(vals) { var u = []; vals.slice().sort(function (p, q) { return p - q; }).forEach(function (v) { if (!u.length || v - u[u.length - 1] > K.tolCelula) u.push(v); }); return u; }
    var xs = grupos(caixas.map(function (t) { return t.x0; })), ys = grupos(caixas.map(function (t) { return t.y0; })), yf = grupos(caixas.map(function (t) { return t.y1; }));
    var embaixo = (Math.min.apply(null, caixas.map(function (t) { return t.y0; })) - b.y) > (ys.length > 1 ? (ys[1] - ys[0]) / 2 : b.h / 2);
    /* ⚠ 4ª volta (M-D): as LINHAS são POR COLUNA — só contam os títulos da própria coluna. Com colunas desiguais (col.1 com 2 vistas, col.2 com 1 tabela alta) a linha global cortava a célula da
       tabela alta no meio e o título dela sumia com a vista à mostra. A última célula de cada coluna vai até o fim do bloco. */
    var col = caixas.map(function (t) { var ci = 0; xs.forEach(function (x, i) { if (t.x0 - x > -K.tolCelula) ci = i; }); return ci; });
    return caixas.map(function (t, i) {
      var ci = col[i], cx0 = ci === 0 ? b.x : xs[ci] - K.margemCol, cx1 = ci + 1 < xs.length ? xs[ci + 1] - K.margemCol : b.x + b.w, cy0, cy1;   /* a tabela/desenho começa até ~5 mm ANTES do título da coluna: a borda entre colunas é x0 − margem (⚠ 6ª volta: com x0 puro a tabela do quadro invadia 4 mm a célula da vizinha e a vizinha, vazia, mantinha o título) */
      var mesma = caixas.filter(function (u, j) { return col[j] === ci; }).sort(function (p, q) { return p.y0 - q.y0; }), li = mesma.indexOf(t);
      if (!embaixo) { cy0 = li === 0 ? b.y : t.y0; cy1 = li + 1 < mesma.length ? mesma[li + 1].y0 : b.y + b.h; }
      else { cy0 = li === 0 ? b.y : mesma[li - 1].y1; cy1 = t.y1; }
      return { x0: cx0, y0: cy0, x1: cx1, y1: cy1 };
    });
  }
  /* ---- TÍTULO PRESO À MOLDURA (decisão do Rogério depois de 6 voltas de revisão, 18/12/2026) ----
     O título da vista (linha HID-SIMBOLO, círculo + número, nome, linha HID-TITULO-FINO e "1 : N"/"SEM ESCALA") anda como UM grupo, sempre FORA do clip, na mesma escala e fonte, e fica preso
     ao canto da moldura como na referência — NÃO há mais "procurar lugar livre": se encostar em algo, o usuário o arrasta (parte `titulos`).
       bloco de UMA vista: título na metade de BAIXO do bloco → mantém o deslocamento em relação ao canto inferior-esquerdo (b.x, b.y+b.h), agora do canto (mo.x0, mo.y1);
                           na metade de CIMA (isométricos) → idem pelo canto superior-esquerdo (b.x, b.y) → (mo.x0, mo.y0). Moldura = bloco inteiro → deslocamento zero.
       mosaico (vários títulos): a mesma regra, cada título em relação à SUA célula recortada pela moldura (célula ∩ moldura). Título cuja célula não tem DESENHO dentro da moldura (menos de
                           K.minTinta elementos com o centro lá — papel em branco não conta) some: a vista dele foi recortada.
     titulos { "<nome>#<n>": { dx, dy } } = o arrasto manual, RELATIVO à âncora (mm do desenho do bloco, como rot): sobrevive a mudar a moldura, ao vp e a regerar. */
  /* ⚠ 7ª volta (T-1): "tem desenho" não é só o CENTRO dos elementos — o centro de uma linha longa é o meio dela e o de um texto é a âncora da esquerda, então uma vista à mostra por um recorte
     natural (miolo vertical, metade esquerda) perdia o título. Conta tinta de verdade na interseção célula ∩ moldura: o COMPRIMENTO do traço recortado ao retângulo, a caixa dos textos
     (largura real da Helvetica) e os centros. Retângulo sem traço (fundo branco de tabela) e display:none não contam. */
  function compRecortado(x0, y0, x1, y1, r) {   /* Liang–Barsky: comprimento do segmento dentro do retângulo r */
    var dx = x1 - x0, dy = y1 - y0, t0 = 0, t1 = 1, p = [-dx, dx, -dy, dy], q = [x0 - r.x0, r.x1 - x0, y0 - r.y0, r.y1 - y0];
    for (var i = 0; i < 4; i++) {
      if (p[i] === 0) { if (q[i] < 0) return 0; } else { var t = q[i] / p[i]; if (p[i] < 0) { if (t > t1) return 0; if (t > t0) t0 = t; } else { if (t < t0) return 0; if (t < t1) t1 = t; } }
    }
    return (t1 - t0) * Math.sqrt(dx * dx + dy * dy);
  }
  function tintaNaCelula(corpo, r0) {
    /* ⚠ traço e texto só contam se a célula ∩ moldura tiver as DUAS dimensões ≥ K.moldMin: a linha de moldura de um quadro que corre rente à borda de uma lasca de 2 mm somaria 500 mm
       de "traço" e reabriria a lasca em branco com título. Os centros continuam valendo na célula inteira (critério antigo). */
    var ri = r0, r = (r0.x1 - r0.x0 >= K.moldMin && r0.y1 - r0.y0 >= K.moldMin) ? r0 : { x0: 0, y0: 0, x1: -1, y1: -1 };
    var re = /<g\b[^>]*>|<\/g>|<(line|text|circle|rect|polyline|polygon|path|ellipse)\b[^>]*>([^<]*)/g, m, pilha = [{ k: 1, tx: 0, ty: 0 }], out = { centros: 0, traco: 0, textos: 0 };
    function dentro(x, y) { return x >= ri.x0 && x <= ri.x1 && y >= ri.y0 && y <= ri.y1; }
    while ((m = re.exec(corpo))) {
      var tag = m[0], P = pilha[pilha.length - 1];
      if (tag.slice(0, 2) === "</") { if (pilha.length > 1) pilha.pop(); continue; }
      if (tag.slice(0, 2) === "<g") {
        if (/\/>$/.test(tag)) continue;
        var M = { k: P.k, tx: P.tx, ty: P.ty }, tr = atributos(tag).transform || "", op, ro = /(translate|scale)\(([^)]*)\)/g;
        while ((op = ro.exec(tr))) { var nn = op[2].split(/[\s,]+/).map(Number); if (op[1] === "translate") { M.tx += M.k * (nn[0] || 0); M.ty += M.k * (nn[1] || 0); } else M.k *= (nn[0] || 1); }
        pilha.push(M); continue;
      }
      var a = atributos(tag), px = [], py = [], pts = [], X = function (v) { return P.tx + P.k * v; }, Y = function (v) { return P.ty + P.k * v; };
      if (a.display === "none") continue;
      var temTraco = a.stroke && a.stroke !== "none";
      if (m[1] === "line") { px = [num(a.x1, 0), num(a.x2, 0)]; py = [num(a.y1, 0), num(a.y2, 0)]; pts = [[X(px[0]), Y(py[0])], [X(px[1]), Y(py[1])]]; }
      else if (m[1] === "text") {
        px = [num(a.x, 0)]; py = [num(a.y, 0)];
        var fs = num(a["font-size"], 2.5) * P.k, w = larguraTxt(m[2] || "", fs, /bold|[6-9]00/.test(a["font-weight"] || "")), x = X(px[0]), y = Y(py[0]), an = a["text-anchor"], xa = an === "middle" ? x - w / 2 : (an === "end" ? x - w : x);
        /* ⚠ 9ª rodada: só conta texto com a largura VISÍVEL em r ≥ min(½ da largura, 5 mm) — lasca de 1–3 mm de um rótulo na borda segurava o título de uma faixa vazia */
        if (r.x1 > r.x0 && Math.min(xa + w, r.x1) - Math.max(xa, r.x0) >= Math.min(0.5 * w, 5) && y - fs * 0.8 < r.y1 && y + fs * 0.2 > r.y0) out.textos++;
      }
      else if (m[1] === "circle" || m[1] === "ellipse") { px = [num(a.cx, 0)]; py = [num(a.cy, 0)]; }
      else if (m[1] === "rect") {
        px = [num(a.x, 0), num(a.x, 0) + num(a.width, 0)]; py = [num(a.y, 0), num(a.y, 0) + num(a.height, 0)];
        if (temTraco) pts = [[X(px[0]), Y(py[0])], [X(px[1]), Y(py[0])], [X(px[1]), Y(py[1])], [X(px[0]), Y(py[1])], [X(px[0]), Y(py[0])]];
      } else {
        var nums = (a.points || a.d || "").match(/-?\d+(?:\.\d+)?/g) || []; for (var q = 0; q + 1 < nums.length; q += 2) { px.push(+nums[q]); py.push(+nums[q + 1]); }
        if (temTraco || !a.stroke) for (var q2 = 0; q2 < px.length; q2++) pts.push([X(px[q2]), Y(py[q2])]);
      }
      if (!px.length) continue;
      if (dentro(X((Math.min.apply(null, px) + Math.max.apply(null, px)) / 2), Y((Math.min.apply(null, py) + Math.max.apply(null, py)) / 2))) out.centros++;
      for (var si = 0; si + 1 < pts.length; si++) out.traco += (r.x1 > r.x0 ? compRecortado(pts[si][0], pts[si][1], pts[si + 1][0], pts[si + 1][1], r) : 0);
    }
    return out;
  }
  /* o deslocamento de cada título (sem o arrasto manual): [{ id, item, dx, dy, caixa }] — só os que ficam (os descartados não entram) */
  function posicionarTitulos(b, mo, tm, tt) {
    var M = mo || { x0: b.x, y0: b.y, x1: b.x + b.w, y1: b.y + b.h }, itens = tt.itens, caixas = itens.map(function (it) { return caixaTitulo(it.titulo); });
    var celulas = itens.length > 1 ? celulasDosTitulos(caixas, b) : null, comTinta = celulas && mo, vistos = {}, out = [];
    itens.forEach(function (it, ii) {
      var nome = (/data-titulo="1"[^>]*>([^<]*)</.exec(it.titulo) || [])[1] || "", n = vistos[nome] = (vistos[nome] || 0) + 1, c, r, t = caixas[ii];
      if (celulas) {
        c = celulas[ii]; r = { x0: Math.max(c.x0, M.x0), y0: Math.max(c.y0, M.y0), x1: Math.min(c.x1, M.x1), y1: Math.min(c.y1, M.y1) };
        if (!(r.x1 > r.x0 && r.y1 > r.y0)) return;
        if (comTinta) { var tn = tintaNaCelula(tt.corpo, r); if (tn.centros < K.minTinta && tn.traco < K.minTraco && tn.textos < K.minTextos) return; }   /* sem desenho dentro da moldura: a vista foi recortada */
      } else { c = { x0: b.x, y0: b.y, x1: b.x + b.w, y1: b.y + b.h }; r = M; }
      var embaixo = (t.y0 + t.y1) / 2 > (c.y0 + c.y1) / 2, dx = r.x0 - c.x0, dy = embaixo ? r.y1 - c.y1 : r.y0 - c.y0, u = tm && tm[nome + "#" + n];
      out.push({ id: nome + "#" + n, item: it, dx: dx + (u ? u.dx : 0), dy: dy + (u ? u.dy : 0), base: { dx: dx, dy: dy }, caixa: t });
    });
    return out;
  }
  function xmlTitulos(lista) {
    return lista.map(function (p) { return '<g data-aj="titulo"' + (p.dx !== 0 || p.dy !== 0 ? ' transform="translate(' + arred(p.dx, 3) + " " + arred(p.dy, 3) + ')"' : "") + ">" + p.item.titulo + "</g>"; }).join("");
  }
  /* o corpo da vista com o vp k≠1 numa escala 1:N: texto da escala acompanha, fonte/pena/raio voltam ao tamanho de papel. Usado por aplicarSvg E por titulosDoBloco (a caixa do título tem de ser
     medida no mesmo corpo que é desenhado — 7ª volta, T-2). */
  function corpoDoVp(corpo, k) {
    corpo = corpo.replace(/(<text\b[^>]*>)((?:ESC|ESCALA)\s+)1:(\d+)(<\/text>)/g, function (m0, a, p, n0, f) { return a + p + "1:" + Math.max(1, Math.round(+n0 / k)) + f; });
    /* ⚠ 17/12/2026: o título da vista passou a "1 : 50" (com espaços, padrão da referência) e a troca acima não o pegava — a vista a 200 % seguia escrita 1:50 */
    corpo = corpo.replace(/(<text\b[^>]*data-esc-titulo="[^"]*"[^>]*>)1 : (\d+)(<\/text>)/g, function (m0, a, n0, f) { return a.replace(/ESC 1:\d+/, "ESC 1:" + Math.max(1, Math.round(+n0 / k))) + "1 : " + Math.max(1, Math.round(+n0 / k)) + f; });
    /* ANOTAÇÃO NO TAMANHO DO PAPEL (17/12/2026, pedido do Rogério: escolher a escala da vista): como na referência, mudar a escala muda o DESENHO, não o texto nem a pena —
       a fonte, a espessura do traço e o balão do título voltam ao tamanho de papel (divididos pelo fator). Sem isto 1:50 → 1:25 dobrava o texto e engrossava todas as penas. */
    corpo = corpo.replace(/ font-size="([\d.]+)"/g, function (m0, v0) { return " font-size=\"" + arred(+v0 / k, 3) + "\""; })
      .replace(/ stroke-width="([\d.]+)"/g, function (m0, v0) { return " stroke-width=\"" + arred(+v0 / k, 4) + "\""; })
      .replace(/<circle\b([^>]*?) r="([\d.]+)"([^>]*data-cam="HID-TITULO-FINO"[^>]*)>/g, function (m0, a, r0, b) { return "<circle" + a + " r=\"" + arred(+r0 / k, 3) + "\"" + b + ">"; });
    return corpo;
  }
  /* para a TELA: os títulos do bloco no lugar em que o ajuste os põe na folha (retângulo em mm de papel, vp aplicado): [{ id, x, y, w, h }] */
  function titulosDoBloco(svg, aj, chave) {
    var s = txt(svg), A = normalizar(aj), bl = acharBlocos(s).filter(function (q) { return q.chave === chave; })[0]; if (!bl) return [];
    var v = A.vistas[chave] || {}, vp = v.vp || { dx: 0, dy: 0, k: 1 }, corpo = s.slice(bl.corpoIni, bl.corpoFim);
    /* ⚠ T-2: aplicarSvg mede e posiciona o título no corpo JÁ compensado (fonte/pena/raio ÷ k e "1 : N" novo) e o grupo inteiro vai dentro do transform do vp (escala k). A caixa da tela sai
       do mesmo corpo e escala por vp.k sempre — antes supunha título sem compensação e errava em toda vista 1:N com k≠1. */
    if (v.vp && /^1:\d+$/.test(bl.escala) && vp.k !== 1) corpo = corpoDoVp(corpo, vp.k);
    var tt = tirarTitulos(corpo); if (!tt) return [];
    var esc = vp.k;
    return posicionarTitulos(bl, moldoEfetivo(bl, v.moldura), v.titulos, tt).map(function (p) {
      var cx0 = p.caixa;
      return { id: p.id, x: bl.x + vp.dx + vp.k * (cx0.x0 + p.dx - bl.x), y: bl.y + vp.dy + vp.k * (cx0.y0 + p.dy - bl.y), w: (cx0.x1 - cx0.x0) * esc, h: (cx0.y1 - cx0.y0) * esc, k: vp.k };
    });
  }
  /* ------------------------------------------------------------ VISTA NÃO COBRE VISTA (28/12/2026, pedido 241)
     O arrasto da vista é guardado em mm de papel sobre a posição AUTOMÁTICA. Quando o arranjo muda (versão nova, caixa d'água mexida), o mesmo deslocamento jogava o corte do banheiro em cima
     do corte da caixa e a folha saía ilegível. Vale o que a pessoa VIU: deslocamento dado com a vista neste mesmo lugar automático (vp.em) é aplicado e, se cruzar, só avisa. O que foi
     dado em outro arranjo (ou antes de guardarmos o lugar) e cruza o desenho de outra vista NÃO é aplicado (continua guardado).
     A conta é pela TINTA (células de K.cel mm com traço, texto ou preenchimento), não pela moldura: encostar a vista no canto em branco de outra continua valendo. */
  function tintaDaVista(xml) {
    var s = txt(xml), C = K.cel, cel = {}, caixa = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 }, clips = {}, m;
    var reC = /<clipPath id="([^"]*)">\s*<rect\b([^>]*)>\s*<\/clipPath>/g;
    while ((m = reC.exec(s))) { var ac = atributos("<rect " + m[2] + ">"); clips[m[1]] = { x0: num(ac.x, 0), y0: num(ac.y, 0), x1: num(ac.x, 0) + num(ac.width, 0), y1: num(ac.y, 0) + num(ac.height, 0) }; }
    s = s.replace(/<(clipPath|defs)\b[\s\S]*?<\/\1>/g, "");
    var re = /<g\b[^>]*>|<\/g>|<(line|text|circle|rect|polyline|polygon|path|ellipse|image)\b[^>]*>([^<]*)/g, pilha = [{ k: 1, tx: 0, ty: 0, c: null }];
    while ((m = re.exec(s))) {
      var tag = m[0], P = pilha[pilha.length - 1];
      if (tag.slice(0, 2) === "</") { if (pilha.length > 1) pilha.pop(); continue; }
      if (tag.slice(0, 2) === "<g") {
        if (/\/>$/.test(tag)) continue;
        var ag = atributos(tag), M = { k: P.k, tx: P.tx, ty: P.ty, c: P.c, some: P.some || ag.display === "none" }, op, ro = /(translate|scale)\(([^)]*)\)/g;
        while ((op = ro.exec(ag.transform || ""))) { var nn = op[2].split(/[\s,]+/).map(Number); if (op[1] === "translate") { M.tx += M.k * (nn[0] || 0); M.ty += M.k * (nn[1] || 0); } else M.k *= (nn[0] || 1); }
        var cp = /url\(#([^)]*)\)/.exec(ag["clip-path"] || ""), cr = cp && clips[cp[1]];
        if (cr) M.c = { x0: M.tx + M.k * cr.x0, y0: M.ty + M.k * cr.y0, x1: M.tx + M.k * cr.x1, y1: M.ty + M.k * cr.y1 };
        pilha.push(M); continue;
      }
      var a = atributos(tag);
      if (P.some || a.display === "none") continue;
      tintaDoElemento(m[1], a, m[2] || "", P, C, cel, caixa);
    }
    return { cel: cel, caixa: caixa.x1 >= caixa.x0 ? caixa : null };
  }
  function tintaDoElemento(tag, a, conteudo, P, C, cel, caixa) {
    var rot = /rotate\(\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+)[\s,]+(-?[\d.]+))?/.exec(a.transform || ""), tr = /translate\(\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+))?/.exec(a.transform || "");
    var cheio = a.fill != null && a.fill !== "none" && !/^(#fff(fff)?|white)$/i.test(a.fill), traco = a.stroke != null && a.stroke !== "none";
    function ponto(x, y) {
      if (rot) { var g = +rot[1] * Math.PI / 180, cx = +(rot[2] || 0), cy = +(rot[3] || 0), dx = x - cx, dy = y - cy; x = cx + dx * Math.cos(g) - dy * Math.sin(g); y = cy + dx * Math.sin(g) + dy * Math.cos(g); }
      if (tr) { x += +tr[1]; y += +(tr[2] || 0); }
      return [P.tx + P.k * x, P.ty + P.k * y];
    }
    function marca(q) {
      var x = q[0], y = q[1], c = P.c;
      if (!isFinite(x) || !isFinite(y) || (c && (x < c.x0 || x > c.x1 || y < c.y0 || y > c.y1))) return;
      cel[Math.floor(x / C) + ":" + Math.floor(y / C)] = 1;
      if (x < caixa.x0) caixa.x0 = x; if (x > caixa.x1) caixa.x1 = x; if (y < caixa.y0) caixa.y0 = y; if (y > caixa.y1) caixa.y1 = y;
    }
    function seg(p, q) { var d = Math.sqrt((q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1])), n = Math.max(1, Math.ceil(d / (C / 2))); for (var i = 0; i <= n; i++) marca([p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n]); }
    function linha(L) { for (var i = 0; i + 1 < L.length; i++) seg(ponto(L[i][0], L[i][1]), ponto(L[i + 1][0], L[i + 1][1])); }
    function area(x0, y0, x1, y1) { var n = Math.max(1, Math.ceil((y1 - y0) * P.k / (C / 2))); for (var i = 0; i <= n; i++) { var y = y0 + (y1 - y0) * i / n; seg(ponto(x0, y), ponto(x1, y)); } }
    var x = num(a.x, 0), y = num(a.y, 0), w, h, L = [], i;
    if (tag === "line") linha([[num(a.x1, 0), num(a.y1, 0)], [num(a.x2, 0), num(a.y2, 0)]]);
    else if (tag === "text") {
      if (!conteudo.replace(/\s/g, "")) return;
      var fs = num(a["font-size"], 2.5); w = larguraTxt(conteudo, fs, /bold|[6-9]00/.test(a["font-weight"] || "")); var x0 = a["text-anchor"] === "middle" ? x - w / 2 : (a["text-anchor"] === "end" ? x - w : x);
      area(x0, y - fs * 0.72, x0 + w, y);
    } else if (tag === "rect" || tag === "image") {
      w = num(a.width, 0); h = num(a.height, 0);
      if (tag === "image" || cheio) area(x, y, x + w, y + h); else if (traco) linha([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]);
    } else if (tag === "circle" || tag === "ellipse") {
      var cx = num(a.cx, 0), cy = num(a.cy, 0), rx = num(a.r != null ? a.r : a.rx, 0), ry = num(a.r != null ? a.r : a.ry, 0);
      if (!cheio && !traco) return;
      for (i = 0; i <= 24; i++) L.push([cx + rx * Math.cos(i * Math.PI / 12), cy + ry * Math.sin(i * Math.PI / 12)]);
      linha(L); if (cheio) area(cx - rx * 0.7, cy - ry * 0.7, cx + rx * 0.7, cy + ry * 0.7);
    } else if (cheio || traco) {
      if (tag === "path") caminhos(a.d || "").forEach(linha);
      else { var nums = (a.points || "").match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []; for (i = 0; i + 1 < nums.length; i += 2) L.push([+nums[i], +nums[i + 1]]); if (tag === "polygon" && L.length) L.push(L[0]); linha(L); }
    }
  }
  /* os vértices de cada trecho contínuo de um path (curva e arco pelo ponto final: o que importa aqui é por onde o desenho passa) */
  function caminhos(d) {
    var re = /([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/gi, m, out = [], L = null, x = 0, y = 0, ix = 0, iy = 0, PASSO = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7 };
    while ((m = re.exec(d))) {
      var c = m[1].toUpperCase(), rel = m[1] !== c, ns = (m[2].match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number), p = PASSO[c];
      if (c === "Z") { if (L) L.push([ix, iy]); x = ix; y = iy; continue; }
      for (var i = 0; p && i + p <= ns.length; i += p) {
        if (c === "H") x = rel ? x + ns[i] : ns[i];
        else if (c === "V") y = rel ? y + ns[i] : ns[i];
        else { x = rel ? x + ns[i + p - 2] : ns[i + p - 2]; y = rel ? y + ns[i + p - 1] : ns[i + p - 1]; }
        if (c === "M" && i === 0) { L = [[x, y]]; out.push(L); ix = x; iy = y; } else if (L) L.push([x, y]);
      }
    }
    return out;
  }
  function emComum(a, b) { var n = 0, k; for (k in a) if (b[k]) n++; return n; }
  /* o nome que a folha mostra para a vista (o maior texto do bloco): é por ele que o aviso a chama */
  function nomeDaVista(corpo, chave) {
    var tx = textosDe(corpo).filter(function (t) { return t.texto.replace(/[\d\s:.]/g, "").length > 2; }).sort(function (p, q) { return q.tam - p.tam || q.texto.length - p.texto.length; });
    return tx.length ? tx[0].texto : chave;
  }
  function mesmoLugar(b, vp) { var e = vp && vp.em; return !!e && [b.x, b.y, b.w, b.h].every(function (v, i) { return Math.abs(v - e[i]) <= K.tolAnc; }); }
  /* o ajuste SEM os deslocamentos/tamanhos velhos que fariam uma vista cobrir a outra → { aj, recusados: [{ chave, nome, com }], cruzando: [o que a pessoa pôs por cima e continua lá] }.
     svg = a folha automática (svgBase) */
  var MEMO = null;   /* a tela pede a mesma folha com o mesmo ajuste várias vezes por repintura (desenho, caixas clicáveis, painel) */
  function semSobreposicao(svg, aj) {
    var s = txt(svg), A = normalizar(aj), chaveA = JSON.stringify(A);
    if (MEMO && MEMO.s === s && MEMO.a === chaveA) return clone(MEMO.r);
    var r = calcSemSobreposicao(s, A); MEMO = { s: s, a: chaveA, r: clone(r) }; return r;
  }
  function calcSemSobreposicao(s, A) {
    var recusados = [], cruzando = [], blocos = acharBlocos(s);
    if (!blocos.some(function (b) { return A.vistas[b.chave] && A.vistas[b.chave].vp; })) return { aj: A, recusados: recusados, cruzando: cruzando };
    function nome(i) { return nomeDaVista(s.slice(blocos[i].corpoIni, blocos[i].corpoFim), blocos[i].chave); }
    function cruza(i, j) { return i !== j && emComum(fin[i], fin[j]) >= K.celMin && emComum(auto[i], auto[j]) < K.celMin; }
    var auto = blocos.map(function (b) { return tintaDaVista(s.slice(b.ini, b.fim)).cel; });
    function final(b) { var v = A.vistas[b.chave], x = v ? vistaAjustada(s, b, v, 0) : null; return tintaDaVista(x ? x + "</g>" : s.slice(b.ini, b.fim)).cel; }
    var fin = blocos.map(final), achou = true;
    while (achou) {
      achou = false;
      for (var i = 0; i < blocos.length && !achou; i++) {
        var v = A.vistas[blocos[i].chave]; if (!v || !v.vp || mesmoLugar(blocos[i], v.vp)) continue;
        for (var j = 0; j < blocos.length && !achou; j++) {
          if (!cruza(i, j)) continue;
          recusados.push({ chave: blocos[i].chave, nome: nome(i), com: nome(j) });
          delete v.vp; if (!Object.keys(v).length) delete A.vistas[blocos[i].chave];
          fin[i] = final(blocos[i]); achou = true;
        }
      }
    }
    blocos.forEach(function (b, i) {
      var v = A.vistas[b.chave]; if (!v || !v.vp) return;
      for (var j = 0; j < blocos.length; j++) if (cruza(i, j)) { cruzando.push({ chave: b.chave, nome: nome(i), com: nome(j) }); return; }
    });
    return { aj: A, recusados: recusados, cruzando: cruzando };
  }

  function aplicarSvg(svg, aj, recusados, cruzando) {
    var s = txt(svg), S0 = semSobreposicao(s, aj), A = S0.aj, blocos = acharBlocos(s), mudou = false;
    if (recusados) S0.recusados.forEach(function (r) { recusados.push(r); });
    if (cruzando) S0.cruzando.forEach(function (r) { cruzando.push(r); });
    if (!Object.keys(A.vistas).length || !blocos.length) return s;
    for (var i = blocos.length - 1; i >= 0; i--) {
      var b = blocos[i], v = A.vistas[b.chave]; if (!v) continue;
      var novo = vistaAjustada(s, b, v, i); if (novo == null) continue;
      s = s.slice(0, b.ini) + novo + s.slice(b.corpoFim); mudou = true;
    }
    return mudou ? s : s;
  }
  /* a abertura + o corpo do bloco b com o ajuste v (sem o </g> que fecha); null = o ajuste não muda nada */
  function vistaAjustada(s, b, v, i) {
      /* moldura que não recorta nada (igual/maior que o bloco) e sem outra parte = vista automática: o SVG sai byte a byte igual */
      if (Object.keys(v).length === 1 && v.moldura && !moldoEfetivo(b, v.moldura)) return null;
      var corpo = s.slice(b.corpoIni, b.corpoFim), abertura = b.abertura;
      if (v.rot) corpo = moverRotulos(corpo, v.rot).corpo;
      if (v.oculto && v.oculto.camadas.length) corpo = ocultarCamadas(corpo, v.oculto.camadas);
      if (v.vp) {
        var k = v.vp.k, tx = b.x + v.vp.dx - k * b.x, ty = b.y + v.vp.dy - k * b.y;
        abertura = abertura.replace(/>$/, ' transform="translate(' + arred(tx, 3) + " " + arred(ty, 3) + ") scale(" + arred(k, 4) + ')" data-aj="vp">');
        abertura = abertura.replace(/data-x="[^"]*"/, 'data-x="' + arred(b.x + v.vp.dx, 3) + '"').replace(/data-y="[^"]*"/, 'data-y="' + arred(b.y + v.vp.dy, 3) + '"')
          .replace(/data-w="[^"]*"/, 'data-w="' + arred(b.w * k, 3) + '"').replace(/data-h="[^"]*"/, 'data-h="' + arred(b.h * k, 3) + '"');
        /* a escala do desenho muda com o tamanho: 1:50 numa viewport a 200 % vira 1:25 (o texto e o atributo do CAD acompanham) */
        var me = /^1:(\d+)$/.exec(b.escala);
        if (me && k !== 1) {
          var novaE = Math.max(1, Math.round(+me[1] / k));
          abertura = abertura.replace(/data-escala="[^"]*"/, 'data-escala="1:' + novaE + '"');
          corpo = corpoDoVp(corpo, k);
        }
      }
      var mo = moldoEfetivo(b, v.moldura);
      if (mo || v.titulos) {
        var kv = v.vp ? v.vp.k : 1, ox = b.x + (v.vp ? v.vp.dx : 0), oy = b.y + (v.vp ? v.vp.dy : 0), tituloG = "", tt = tirarTitulos(corpo);
        if (tt) { corpo = tt.corpo; tituloG = xmlTitulos(posicionarTitulos(b, mo, v.titulos, tt)); }
        if (mo) {
          /* a moldura RECORTA o conteúdo no espaço do desenho (dentro do <g> do bloco, já com o transform do vp) e só encolhe data-x/y/w/h para a área de seleção: nada de escala/fonte/pena muda */
          var cid = "hid-mold-" + (slug(b.chave) || "v") + "-" + i;
          abertura = abertura.replace(/data-x="[^"]*"/, 'data-x="' + arred(ox + kv * (mo.x0 - b.x), 3) + '"').replace(/data-y="[^"]*"/, 'data-y="' + arred(oy + kv * (mo.y0 - b.y), 3) + '"')
            .replace(/data-w="[^"]*"/, 'data-w="' + arred(kv * (mo.x1 - mo.x0), 3) + '"').replace(/data-h="[^"]*"/, 'data-h="' + arred(kv * (mo.y1 - mo.y0), 3) + '"');
          corpo = '<clipPath id="' + cid + '"><rect x="' + arred(mo.x0, 3) + '" y="' + arred(mo.y0, 3) + '" width="' + arred(mo.x1 - mo.x0, 3) + '" height="' + arred(mo.y1 - mo.y0, 3) + '"/></clipPath><g clip-path="url(#' + cid + ')" data-aj="moldura">' + corpo + "</g>" + tituloG;
        } else corpo += tituloG;
      }
      if (abertura.indexOf('data-aj="') < 0) abertura = abertura.replace(/>$/, ' data-aj="1">');
      return abertura + corpo;
  }

  /* ------------------------------------------------------------ MOLDURA (caixa recortada da vista, escala intacta) */
  /* a moldura (relativa) limitada ao bloco original (b = {x,y,w,h}), devolvida em coordenadas ABSOLUTAS do desenho {x0,y0,x1,y1}; null = sem moldura efetiva (ausente, menor que o mínimo ou igual ao bloco inteiro → o SVG sai idêntico ao automático) */
  function moldoEfetivo(b, m) {
    if (!m || !b || !(b.w > 0 && b.h > 0)) return null;
    var o = { x0: Math.max(b.x, b.x + m.rx0), y0: Math.max(b.y, b.y + m.ry0), x1: Math.min(b.x + b.w, b.x + m.rx1), y1: Math.min(b.y + b.h, b.y + m.ry1) }, mn = Math.min(K.moldMin, b.w, b.h);
    if (o.x1 - o.x0 < mn - K.tolMold || o.y1 - o.y0 < mn - K.tolMold) return null;   /* ⚠ tolerância: 10,00 gravado e 9,999 efetivo (arredondamento) fazia a vista voltar inteira */
    /* ⚠ P-1: bloco de largura com 3 casas (114,501) e moldura gravada em 114,5 = o bloco inteiro; sem a tolerância saía um clip de 0,001 mm e o SVG deixava de ser byte a byte o automático */
    if (o.x0 <= b.x + K.tolMold && o.y0 <= b.y + K.tolMold && o.x1 >= b.x + b.w - K.tolMold && o.y1 >= b.y + b.h - K.tolMold) return null;
    return o;
  }
  /* o retângulo da vista NA FOLHA (vp aplicado, moldura aplicada): { x, y, w, h, k, ox, oy, mold } — ox/oy = canto do bloco INTEIRO na folha (origem dos rótulos); mold = moldura efetiva ou null */
  function retanguloVista(b, v) {
    var vp = v && v.vp ? v.vp : { dx: 0, dy: 0, k: 1 }, k = vp.k, ox = b.x + vp.dx, oy = b.y + vp.dy, me = moldoEfetivo(b, v && v.moldura);
    var m = me || { x0: b.x, y0: b.y, x1: b.x + b.w, y1: b.y + b.h };
    return { x: ox + k * (m.x0 - b.x), y: oy + k * (m.y0 - b.y), w: k * (m.x1 - m.x0), h: k * (m.y1 - m.y0), k: k, ox: ox, oy: oy, mold: me };
  }
  /* arrastar UMA borda da moldura (borda: "n","s","e","w", combináveis "ne"…) por d = { dx, dy } no espaço do desenho: devolve a moldura nova (RELATIVA: rx0…), sem passar do bloco nem do mínimo, com imã leve
     nas bordas do bloco e passo de K.passo. A borda oposta fica parada. */
  function moverBorda(b, m, borda, d) {
    var cur = moldoEfetivo(b, m) || { x0: b.x, y0: b.y, x1: b.x + b.w, y1: b.y + b.h }, mn = Math.min(K.moldMin, b.w, b.h), o = { x0: cur.x0, y0: cur.y0, x1: cur.x1, y1: cur.y1 };
    function passo(v, lo, hi) { var r = Math.round(v / K.passo) * K.passo; if (Math.abs(r - lo) <= K.snap) r = lo; else if (Math.abs(r - hi) <= K.snap) r = hi; return r; }
    var bx0 = b.x, bx1 = b.x + b.w, by0 = b.y, by1 = b.y + b.h, dx = num(d && d.dx, 0), dy = num(d && d.dy, 0);
    if (borda.indexOf("w") >= 0) o.x0 = Math.min(Math.max(bx0, passo(cur.x0 + dx, bx0, bx1)), cur.x1 - mn);
    if (borda.indexOf("e") >= 0) o.x1 = Math.max(Math.min(bx1, passo(cur.x1 + dx, bx0, bx1)), cur.x0 + mn);
    if (borda.indexOf("n") >= 0) o.y0 = Math.min(Math.max(by0, passo(cur.y0 + dy, by0, by1)), cur.y1 - mn);
    if (borda.indexOf("s") >= 0) o.y1 = Math.max(Math.min(by1, passo(cur.y1 + dy, by0, by1)), cur.y0 + mn);
    return { rx0: arred(o.x0 - b.x, 2), ry0: arred(o.y0 - b.y, 2), rx1: arred(o.x1 - b.x, 2), ry1: arred(o.y1 - b.y, 2) };
  }

  /* a chave de uma vista de modelo (a mesma no gerador e na tela): ambiente × grupo × pavimento */
  function chaveVista(amb, grupo, pav, pref) {
    var a = txt(amb && (amb.ambienteBim || amb.nomeBase || amb.nome || amb.id)), g = txt(grupo && (grupo.id != null ? grupo.id : grupo)), p = txt(pav && (pav.nome != null ? pav.nome : pav));
    return [pref || "persp", slug(a) || "-", slug(g) || "-", slug(p) || "-"].join("|");
  }
  function chaveIso(titulo) { return "iso|" + (slug(titulo) || "-"); }
  function chaveBloco(tipo, tituloFolha, ordem) { return [slug(tipo) || "bloco", slug(tituloFolha) || "-"].join("|") + "#" + (ordem || 1); }

  /* hid:geometria-fim */
  var HidPranchasEdit = { VERSAO: 1, K: K, PARTES: PARTES, VISTAS: VISTAS, vazio: vazio, normalizar: normalizar, ler: ler, gravar: gravar, chaveObra: chaveObra, ajusteDe: ajusteDe, definir: definir, voltarAutomatico: voltarAutomatico,
    rasterMuda: rasterMuda, moldoEfetivo: moldoEfetivo, retanguloVista: retanguloVista, moverBorda: moverBorda, titulosDoBloco: titulosDoBloco, azDeCamera: azDeCamera, anguloDe: anguloDe, quadranteDe: quadranteDe, aplicarSvg: aplicarSvg, semSobreposicao: semSobreposicao, blocosDoSvg: blocosDoSvg, chaveVista: chaveVista, chaveIso: chaveIso, chaveBloco: chaveBloco, slug: slug,
    _int: { tintaDaVista: tintaDaVista, emComum: emComum, celulasDosTitulos: celulasDosTitulos, acharBlocos: acharBlocos, textosDe: textosDe, caixaTitulo: caixaTitulo, tintaNaCelula: tintaNaCelula, titulosDoBloco: titulosDoBloco, tirarTitulos: tirarTitulos, camadasDe: camadasDe, moverRotulos: moverRotulos, ocultarCamadas: ocultarCamadas, atributos: atributos } };
  global.HidPranchasEdit = HidPranchasEdit;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPranchasEdit;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
