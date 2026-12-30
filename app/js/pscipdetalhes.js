/* =====================================================================
 * pscipdetalhes.js — DETALHES DE INSTALAÇÃO DAS FOLHAS DO BOMBEIRO (motor puro, ES5). Usado por js/pscip.js
 *
 *   PscipDetalhes.lista(X, perfil) → [{ id, titulo, desenhar(D, k) }]   só os detalhes do que EXISTE no modelo (IT 03: a folha de detalhes acompanha o projeto)
 *
 * ⚠ As cotas saem dos valores da família posta no modelo (altura da alça, base da placa, altura do acionador): mudou a peça, mudou o detalhe. O limite da norma vai escrito ao lado,
 *   lido de js/pscipdados.js e js/incregras.js. Nenhuma medida de catálogo é digitada aqui: o contorno da peça usa a largura e a altura da própria família.
 * Vista de frente da parede em 1/25 no papel (40 mm por metro), dita "SEM ESCALA" como no modelo da IT 03 (E.7).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } } return null; }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function RG() { return dep("IncRegras", "./incregras.js"); }
  function IS() { return dep("IncSimbolos", "./incsimbolos.js"); }
  function AS() { return dep("ArqEstilo", "./arqestilo.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function n(v) { return String(Math.round(v * 1000) / 1000); }
  function br(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  var K = 40, F = "INC-DET", FF = "INC-DET-FINO", R = "INC-MEDIDA", COR = "#ff0000";

  /* o canto do desenho: x em metros a partir da esquerda da parede, y em metros a partir do piso */
  function folha(D) { return { x: function (v) { return v * K; }, y: function (v) { return 100 - v * K; } }; }
  function parede(D, P, larg, alt) {
    D.linha(P.x(-0.1), P.y(0), P.x(larg + 0.1), P.y(0), F); D.hachura(P.x(-0.1), P.y(0), (larg + 0.2) * K, 2.2, 1.6, FF);   /* piso */
    D.linha(P.x(0), P.y(0), P.x(0), P.y(alt), FF); D.linha(P.x(larg), P.y(0), P.x(larg), P.y(alt), FF);
    D.texto(P.x(larg) - 1, P.y(0) + 5.4, "PISO ACABADO", 2.2, { al: "D" });
  }
  function ret(D, P, x, y, w, h, cam) { D.ret(P.x(x), P.y(y + h), w * K, h * K, cam || F); }
  /* cota em pé: linha, tiques e o número deitado ao lado; o recado (limite da norma) embaixo do número */
  function cota(D, P, x, y0, y1, t, nota) {
    var X = P.x(x), a = P.y(y0), b = P.y(y1), v = t || br(y1 - y0, 2); D.linha(X, a, X, b, FF); [a, b].forEach(function (q) { D.linha(X - 0.9, q + 0.9, X + 0.9, q - 0.9, F); D.linha(X - 2, q, X + 1.2, q, FF); });
    D.texto(X - 1, (a + b) / 2, v, 2.6, { al: "C", rot: -90 }); if (nota) D.texto(X + 2.9, (a + b) / 2, nota, 1.8, { al: "C", rot: -90 });
  }
  function guia(D, x0, y0, x1, y1, linhas, larg) {
    D.linha(x0, y0, x1, y1, FF); D.linha(x1, y1, x1 + 2, y1, FF); D.ponto(x0, y0, 0.4, "#000"); var L = []; linhas.forEach(function (s) { L = L.concat(AS().quebrar(s, 2.5, larg || 54)); }); L.forEach(function (s, i) { D.texto(x1 + 2.8, y1 + 0.85 + i * 3.5 - (L.length - 1) * 1.75, s, 2.5); });
  }
  function placa(D, cod, x, y, w, h) {   /* a arte da placa: x, y = canto de baixo à esquerda, no papel (mm) */
    var S = IS(), z = S.placa(cod); if (!z) { D.ret(x, y - h, w, h, R); return; } var k = z.forma === "ret" ? Math.min(h, w / z.prop) : Math.min(w, h), wP = z.forma === "ret" ? k * z.prop : k; x += (w - wP) / 2;
    S.partes(cod, {}).forEach(function (g) { g.polys.forEach(function (p) { D.add('<polygon points="' + p.map(function (q) { return n(x + q[0] * k) + "," + n(y - q[1] * k); }).join(" ") + '" fill="' + S.COR[g.cor] + '"/>'); }); }); D.ret(x, y - k, wP, k, FF);
  }
  function limite(fn, d) { try { var q = fn(); return num(q && q.valor, d); } catch (e) { return d; } }
  function cheio(D, x, y, w, h, cor) { D.add('<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + cor + '" stroke="none"/>'); }

  function extintor(D, k, q, placas, X) {
    var P = folha(D), va = q.va, r = num(va.Diametro, 0.14) / 2, alt = num(va.Altura_total, 0.6), alca = num(va.Altura_alca, null), base = num(va.Base, alca != null ? alca - alt : 0.2), cx = 0.75, E = RG().EXT, mx = limite(E.alca, 1.6), mn = limite(E.base, 0.2), solo = arr(placas).filter(function (p) { return p.codigo === "E12"; })[0], e5 = arr(placas).filter(function (p) { return p.codigo === "E5" || p.codigo === "E6"; })[0];
    if (alca == null) alca = base + alt; parede(D, P, 1.5, 2.3);
    var topo = base + alt, corpo = alt * 0.78; cheio(D, P.x(cx - r), P.y(base + corpo), 2 * r * K, corpo * K, "#ff0000"); ret(D, P, cx - r, base, 2 * r, corpo);
    D.poli([[P.x(cx - r), P.y(base + corpo)], [P.x(cx - r * 0.3), P.y(base + corpo + alt * 0.08)], [P.x(cx + r * 0.3), P.y(base + corpo + alt * 0.08)], [P.x(cx + r), P.y(base + corpo)]], F, false); D.linha(P.x(cx - r * 0.9), P.y(topo), P.x(cx + r * 0.9), P.y(topo), F); D.linha(P.x(cx - r * 0.7), P.y(topo - alt * 0.06), P.x(cx + r * 0.7), P.y(topo - alt * 0.06), F); D.linha(P.x(cx), P.y(base + corpo + alt * 0.08), P.x(cx), P.y(topo), F);
    D.poli([[P.x(cx + r * 0.5), P.y(topo - alt * 0.08)], [P.x(cx + r * 1.7), P.y(topo - alt * 0.2)], [P.x(cx + r * 1.7), P.y(base + alt * 0.25)]], F, false);
    if (e5) { placa(D, e5.codigo, P.x(cx) - e5.larg * K / 2000, P.y(num(e5.h, 1.8)), e5.larg / 1000 * K, e5.alt / 1000 * K); cota(D, P, 1.32, 0, num(e5.h, 1.8), null, "mín. 1,80 (IT 15)"); guia(D, P.x(cx) + e5.larg * K / 2000, P.y(num(e5.h, 1.8) + 0.1), P.x(1.6), P.y(2.05), ["Placa " + e5.codigo + " (" + br(e5.larg, 0) + " x " + br(e5.alt, 0) + " mm), logo acima do extintor"]); }
    cota(D, P, 0.32, 0, alca, null, "alça: máx. " + br(mx, 2) + " (IT 16)"); cota(D, P, 0.12, 0, base, null, base > 0.6 ? "base: mín. " + br(mn, 2) : "");
    D.linha(P.x(0.32), P.y(alca), P.x(cx), P.y(alca), FF); D.linha(P.x(0.12), P.y(base), P.x(cx), P.y(base), FF);
    guia(D, P.x(cx + r), P.y(base + corpo * 0.5), P.x(1.6), P.y(1.35), ["Extintor " + txt(va.Agente) + (va.Carga ? ", " + va.Carga : ""), txt(va.Capacidade_extintora) ? "Capacidade " + va.Capacidade_extintora : ""].filter(Boolean)); guia(D, P.x(cx), P.y(topo), P.x(1.6), P.y(1.7), ["Suporte de parede fixado com bucha e parafuso"]);
    if (solo) guia(D, P.x(cx), P.y(0), P.x(1.6), P.y(0.3), ["Sinalização de solo E12 à frente do extintor"]); void X;
    k.titulo("Instalação do extintor", P.x(-0.1), 109);
  }
  function placas(D, k, saida, ori, X) {
    var P = folha(D), s = X.L.saidas, porta = null, h = 2.1, w = 0.9, x0 = 0.35, larg = ori ? 2.6 : 1.7; Object.keys(s).forEach(function (i) { arr(s[i]).forEach(function (q) { if (!porta && q.v) porta = q.v; }); });
    if (porta) { h = num(porta.altura, 2.1); w = num(porta.largura, 0.9); } parede(D, P, larg, 2.7); ret(D, P, x0, 0, w, h); ret(D, P, x0 + 0.05, 0, w - 0.1, h - 0.05, FF); D.circ(P.x(x0 + w - 0.12), P.y(1.0), 0.8, FF);
    if (saida) { var hb = num(saida.h, h + 0.05); placa(D, saida.codigo, P.x(x0 + w / 2) - saida.larg * K / 2000, P.y(hb), saida.larg / 1000 * K, saida.alt / 1000 * K); cota(D, P, 0.15, 0, h, null, "porta"); guia(D, P.x(x0 + w / 2), P.y(hb + saida.alt / 2000), P.x(larg + 0.15), P.y(2.5), ["Placa " + saida.codigo + " (" + br(saida.larg, 0) + " x " + br(saida.alt, 0) + " mm): base a " + br(Math.max(0, hb - h) * 100, 0) + " cm da verga (máx. 10 cm, IT 15)"]); }
    if (ori) { var ho = num(ori.h, 1.8), xo = 2.0; placa(D, ori.codigo, P.x(xo) - ori.larg * K / 2000, P.y(ho), ori.larg / 1000 * K, ori.alt / 1000 * K); cota(D, P, xo, 0, ho, null, "mín. 1,80 (IT 15)"); guia(D, P.x(xo) + ori.larg * K / 2000, P.y(ho + 0.1), P.x(larg + 0.15), P.y(1.95), ["Placa " + ori.codigo + " (" + br(ori.larg, 0) + " x " + br(ori.alt, 0) + " mm): sentido da saída"]); }
    k.titulo("Placas de saída e de orientação", P.x(-0.1), 109);
  }
  /* aparelhos de parede com uma altura só: o símbolo da legenda aparece ao lado para ligar o detalhe à planta */
  function aparelhos(D, k, L, titulo) {
    var P = folha(D), passo = 0.85, larg = Math.max(1.2, L.length * passo + 0.15); parede(D, P, larg, 2.7);
    L.forEach(function (a, i) {
      var cx = 0.5 + i * passo, w = Math.max(0.08, num(a.w, 0.12)), h = Math.max(0.05, num(a.hh, 0.12)); if (a.cor) cheio(D, P.x(cx - w / 2), P.y(a.h + h / 2), w * K, h * K, a.cor); ret(D, P, cx - w / 2, a.h - h / 2, w, h); cota(D, P, cx - 0.2, 0, a.h, null, a.lim); D.linha(P.x(cx - 0.2), P.y(a.h), P.x(cx - w / 2), P.y(a.h), FF);
      k.simbolo(D, a.simb, P.x(cx + 0.17), P.y(a.h > 2 ? 1.95 : a.h + h / 2 + 0.16), 5, {}); AS().quebrar(a.nome, 2.4, passo * K - 8).forEach(function (s, j) { D.texto(P.x(cx - 0.06), P.y(0.95) + j * 3.3, s, 2.4); });
    });
    k.titulo(titulo, P.x(-0.1), 109);
  }
  /* a altura da tomada de água é a da PEÇA (js/familiasincsis.js põe a válvula a 80 % da altura do abrigo; o carretel, a 52 %).
     ⚠ O detalhe usava 62 % por conta própria e cotava 1,26 m numa válvula que no modelo está a 1,42 m: a obra montaria no lugar errado */
  function tomada(va) { return num(va && va.Altura_base, 0.7) + num(va && va.Altura, 0.9) * (va && va.Mangotinho ? 0.52 : 0.8); }
  function hidrante(D, k, q, pf, e8) {
    var P = folha(D), va = q.va, w = num(va.Largura, 0.6), h = num(va.Altura, 0.9), b = num(va.Altura_base, 0.7), x = 0.6, ym = tomada(va), H = pf.hidrante; parede(D, P, 1.7, 2.3); cheio(D, P.x(x), P.y(b + h), w * K, h * K, "#ffd9d9"); ret(D, P, x, b, w, h, R); ret(D, P, x + 0.04, b + 0.04, w - 0.08, h - 0.08, FF);
    D.circ(P.x(x + w * 0.35), P.y(b + h * 0.32), h * 0.24 * K, F); D.circ(P.x(x + w * 0.35), P.y(b + h * 0.32), h * 0.15 * K, FF); D.circ(P.x(x + w * 0.35), P.y(b + h * 0.32), h * 0.06 * K, FF); D.circ(P.x(x + w * 0.72), P.y(ym), 1.8, F); D.linha(P.x(x + w * 0.72), P.y(ym), P.x(x + w * 0.72), P.y(b + h + 0.35), F);
    cota(D, P, 0.2, 0, ym, null, "tomada de água: " + br(H.min, 2) + " a " + br(H.max, 2) + " (IT 17)"); D.linha(P.x(0.2), P.y(ym), P.x(x + w * 0.72), P.y(ym), FF); cota(D, P, 1.5, 0, b);
    guia(D, P.x(x + w * 0.72), P.y(ym), P.x(1.8), P.y(1.75), ["Válvula angular com adaptador storz"]); guia(D, P.x(x + w * 0.35), P.y(b + h * 0.32), P.x(1.8), P.y(1.15), ["Mangueira " + txt(va.Mangueira) + " e esguicho"]); guia(D, P.x(x + w), P.y(b + 0.1), P.x(1.8), P.y(0.6), ["Abrigo " + br(w * 100, 0) + " x " + br(h * 100, 0) + " x " + br(num(va.Profundidade, 0.17) * 100, 0) + " cm, vermelho ou com porta transparente (IT 17)"]);
    if (e8) placa(D, e8.codigo, P.x(x + w / 2) - e8.larg * K / 2000, P.y(Math.max(1.8, b + h + 0.06)), e8.larg / 1000 * K, e8.alt / 1000 * K); k.titulo("Hidrante com abrigo", P.x(-0.1), 109);
  }
  function recalque(D, k, q) {
    var va = q.va, w = num(va.Comprimento, 0.6), l = num(va.Largura, 0.4), p = num(va.Profundidade, 0.4), s = 60, x0 = 14, y0 = 14;   /* planta em cima e corte embaixo, 60 mm por metro */
    D.ret(x0, y0, w * s, l * s, F); D.ret(x0 + 2, y0 + 2, w * s - 4, l * s - 4, FF); D.texto(x0 + w * s / 2, y0 + l * s / 2 + 1, "INCÊNDIO", 3, { al: "C", cor: COR }); D.texto(x0 + w * s / 2, y0 - 6.5, br(w, 2), 2.3, { al: "C" }); D.linha(x0, y0 - 5, x0 + w * s, y0 - 5, FF); [x0, x0 + w * s].forEach(function (x) { D.linha(x - 0.9, y0 - 4.1, x + 0.9, y0 - 5.9, F); });
    D.linha(x0 - 5, y0, x0 - 5, y0 + l * s, FF); [y0, y0 + l * s].forEach(function (y) { D.linha(x0 - 5.9, y + 0.9, x0 - 4.1, y - 0.9, F); }); D.texto(x0 - 6, y0 + l * s / 2, br(l, 2), 2.3, { al: "C", rot: -90 });
    var y1 = y0 + l * s + 16; D.linha(x0 - 10, y1, x0, y1, F); D.linha(x0 + w * s, y1, x0 + w * s + 14, y1, F); D.poli([[x0, y1], [x0, y1 + p * s], [x0 + w * s, y1 + p * s], [x0 + w * s, y1]], F, false); D.linha(x0, y1, x0 + w * s, y1, R); D.hachura(x0 - 10, y1, 10, 2.2, 1.6, FF); D.hachura(x0 + w * s, y1, 14, 2.2, 1.6, FF);
    var ym = y1 + p * s * 0.6; D.linha(x0 + w * s + 14, ym, x0 + w * s * 0.55, ym, R); D.linha(x0 + w * s * 0.55, ym, x0 + w * s * 0.35, ym - 8, R); D.circ(x0 + w * s * 0.35, ym - 8, 1.6, R); D.poli([[x0 + w * s * 0.7, ym - 1.8], [x0 + w * s * 0.8, ym + 1.8], [x0 + w * s * 0.8, ym - 1.8], [x0 + w * s * 0.7, ym + 1.8]], R, true);
    D.linha(x0 - 5, y1, x0 - 5, y1 + p * s, FF); [y1, y1 + p * s].forEach(function (y) { D.linha(x0 - 5.9, y + 0.9, x0 - 4.1, y - 0.9, F); }); D.texto(x0 - 6, y1 + p * s / 2, br(p, 2), 2.3, { al: "C", rot: -90 });
    var gx = x0 + w * s + 18; guia(D, x0 + w * s * 0.35, ym - 8, gx, y1 - 9, ["Introdução voltada para cima, com tampão storz"], 44); guia(D, x0 + w * s * 0.75, ym, gx, ym + 8, [va.Retencao === false ? "Registro de gaveta" : "Registro e válvula de retenção"], 44); guia(D, x0 + w * s, y0 + 6, gx, y0 + 6, ["Tampa de ferro fundido, pintada de vermelho, com a inscrição INCÊNDIO"], 44); D.texto(x0, y0 + l * s + 5, "PLANTA", 2.5); D.texto(x0, y1 + p * s + 5, "CORTE", 2.5);
    k.titulo("Registro de recalque no passeio", x0 - 10, y1 + p * s + 9);
  }
  function corrimao(D, k, e, pf) {
    var P = folha(D), E = RG().ESC, g = E.guarda && (typeof E.guarda === "function" ? E.guarda() : E.guarda), c = E.corrimao && (typeof E.corrimao === "function" ? E.corrimao() : E.corrimao), hG = num(g && g.geral && (g.geral.valor != null ? g.geral.valor : g.geral), 1.05), c0 = num(c && (c.min && c.min.valor != null ? c.min.valor : c.min), 0.8), c1 = num(c && (c.max && c.max.valor != null ? c.max.valor : c.max), 0.92), es = num(e.espelho, 0.175), pi = num(e.piso, 0.28), i, L = [];
    for (i = 0; i < 5; i++) { L.push([P.x(i * pi), P.y(i * es)], [P.x(i * pi), P.y((i + 1) * es)]); } L.push([P.x(5 * pi), P.y(5 * es)]); D.poli(L, F, false); D.linha(P.x(-0.4), P.y(0), P.x(0), P.y(0), F);
    var a = [0, es], b = [4 * pi, 5 * es]; [[c1, R], [hG, F]].forEach(function (q) { D.linha(P.x(a[0]), P.y(a[1] + q[0]), P.x(b[0]), P.y(b[1] + q[0]), q[1]); }); D.linha(P.x(-0.3), P.y(a[1] + c1), P.x(0), P.y(a[1] + c1), R); for (i = 0; i <= 4; i++) D.linha(P.x(i * pi), P.y((i + 1) * es), P.x(i * pi), P.y((i + 1) * es + hG), FF);
    cota(D, P, 0.06 + pi, 2 * es, 2 * es + c1, null, ""); cota(D, P, 3 * pi + 0.1, 4 * es, 4 * es + hG, null, "");
    var gx = P.x(5 * pi + 0.15); guia(D, P.x(3.4 * pi), P.y(a[1] + c1 + (b[1] - a[1]) * 0.85), gx, P.y(1.75), ["Corrimão dos dois lados, a " + br(c1, 2) + " m do degrau (de " + br(c0, 2) + " a " + br(c1, 2) + " m, IT 08), a pelo menos " + br(pf.corrimaoAfastamento.valor * 1000, 0) + " mm da parede"], 50); guia(D, P.x(4 * pi), P.y(5 * es + hG), gx, P.y(2.25), ["Guarda-corpo de " + br(hG, 2) + " m nos lados abertos (IT 08)"], 50);
    guia(D, P.x(4.5 * pi), P.y(5 * es), gx, P.y(0.75), ["Espelho " + br(es * 100, 1) + " cm, piso " + br(pi * 100, 1) + " cm, 2E + P = " + br((2 * es + pi) * 100, 1) + " cm", "Faixa antiderrapante na borda do degrau"], 50);
    k.titulo("Corrimão, guarda-corpo e degrau", P.x(-0.4), 106);
  }
  function pcf(D, k, q) {
    var P = folha(D), va = q.va, w = num(va.Largura, 0.9), h = num(va.Altura, 2.1), x = 0.4, cl = q.simb.replace("pcf-", "P-"); parede(D, P, 1.8, 2.6); ret(D, P, x, 0, w, h); ret(D, P, x + 0.05, 0, w - 0.1, h - 0.05, FF); D.linha(P.x(x + 0.12), P.y(1.0), P.x(x + w - 0.12), P.y(1.0), R); D.texto(P.x(x + w / 2), P.y(1.7), "PORTA CORTA-FOGO", 2, { al: "C" }); D.texto(P.x(x + w / 2), P.y(1.6), "É OBRIGATÓRIO MANTER FECHADA", 1.9, { al: "C" });
    cota(D, P, 0.18, 0, h); guia(D, P.x(x + w), P.y(1.9), P.x(1.95), P.y(2.2), ["Porta corta-fogo " + cl + ", com selo de conformidade"]); guia(D, P.x(x + w - 0.2), P.y(1.0), P.x(1.95), P.y(1.0), ["Barra antipânico quando exigida; abre no sentido da fuga"]); guia(D, P.x(x + 0.03), P.y(0.3), P.x(1.95), P.y(0.45), ["Dobradiça com mola ou dispositivo de fechamento automático"]); k.titulo("Porta corta-fogo " + cl, P.x(-0.1), 109);
  }

  function lista(X, pf) {
    var L = [], q; function um(re, f) { return X.eq.filter(function (z) { return re.test(z.simb) && (!f || f(z)); })[0]; } var pl = X.eq.filter(function (z) { return /^sin-/.test(z.simb) && z.larg; });
    q = um(/^(ext|rod)-/, function (z) { return z.va.Altura_total; }); if (q) (function (e) { L.push({ id: "extintor", titulo: "EXTINTOR", desenhar: function (D, k) { extintor(D, k, e, pl, X); } }); })(q);
    var sd = pl.filter(function (z) { return /^S(3|12|13|14)$/.test(z.codigo); })[0], ori = pl.filter(function (z) { return /^S([1245678]|1[156])$/.test(z.codigo); })[0]; if (sd || ori) L.push({ id: "placas", titulo: "PLACAS", desenhar: function (D, k) { placas(D, k, sd, ori, X); } });
    var ap = []; function apar(re, nome, lim, cor) { var z = um(re); if (z && z.h != null) ap.push({ simb: z.simb, nome: nome, h: z.h, w: z.va.Largura, hh: z.va.Altura, lim: lim, cor: cor }); }
    apar(/^ilum/, "Luminária de emergência", ""); apar(/^acionador$/, "Acionador manual", br(pf.acionador.min, 2) + " a " + br(pf.acionador.max, 2) + " (IT 14)", "#ff0000"); apar(/^al-central$/, "Central de alarme", br(pf.central.min, 2) + " a " + br(pf.central.max, 2) + " (IT 14)"); apar(/^al-(sirene|audiovisual|visual|falante|gongo)$/, "Avisador sonoro e visual", "", "#ff0000");
    if (ap.length) L.push({ id: "aparelhos", titulo: "ILUMINAÇÃO E ALARME", desenhar: function (D, k) { aparelhos(D, k, ap, "Altura da iluminação de emergência e do alarme"); } });
    q = um(/^(hid-simples|hid-duplo|mangotinho)$/, function (z) { return !z.tubo; }); if (q) (function (h) { L.push({ id: "hidrante", titulo: "HIDRANTE", desenhar: function (D, k) { hidrante(D, k, h, pf, pl.filter(function (z) { return /^E[78]$/.test(z.codigo); })[0]); } }); })(q);
    q = um(/^recalque/); if (q) (function (h) { L.push({ id: "recalque", titulo: "RECALQUE", desenhar: function (D, k) { recalque(D, k, h); } }); })(q);
    q = um(/^pcf-/); if (q) (function (h) { L.push({ id: "pcf", titulo: "PORTA CORTA-FOGO", desenhar: function (D, k) { pcf(D, k, h); } }); })(q);
    var es = arr(X.estado && X.estado.caixas).filter(function (c) { return c && c.tipo === "escada" && c.escada && c.escada.calc; })[0]; if (es) L.push({ id: "corrimao", titulo: "CORRIMÃO E GUARDA-CORPO", desenhar: function (D, k) { corrimao(D, k, { espelho: es.escada.calc.e, piso: es.escada.calc.p }, pf); } });
    return L;
  }
  var PscipDetalhes = { lista: lista, tomada: tomada, K: K };
  global.PscipDetalhes = PscipDetalhes;
  if (typeof module !== "undefined" && module.exports) module.exports = PscipDetalhes;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
