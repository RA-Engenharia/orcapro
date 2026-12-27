/* =====================================================================
 * retratopeca.js — O RETRATO DA PEÇA (24/12/2026)
 *
 * Pedido do engenheiro: "quando eu clicar na porta, ele já mostrar o desenho da porta mesmo, o mais real possível; se tiver vidro, com o
 * render do vidro; janela também; e em Propriedades a porta já renderizada". Propriedades, as listas, a biblioteca e os favoritos mostravam
 * um desenho genérico: a mesma portinha para toda porta. Aqui cada tipo ganha a foto DELE, tirada da mesma geometria que vai para o modelo.
 *
 * Porta e janela aparecem num pedaço de parede, com o vão, a sombra do batente e a paisagem atrás do vidro (vidro sobre fundo branco parece
 * um buraco). Chuveiro, tomada e ar-condicionado, na parede; lustre e plafon, no forro, vistos de baixo e acesos; o resto, num estúdio claro,
 * de três quartos.
 *
 * ⚠ QUEM DESENHA É O RENDERIZADOR DA TELA, num quadro fora dela (js/bim.js, S._retrato). Um renderizador próprio seria mais um contexto
 *   WebGL: o navegador tem um teto deles e, estourado, mata o mais antigo, que é o 3D do projeto (ver "UMA PRÉVIA VIVA POR VEZ").
 * ⚠ Tudo que a foto muda no renderizador volta no `finally`: curva de tom, planos de corte, sombra pendente. Sombra pendente perdida
 *   deixava a tela com a sombra velha até a próxima mudança do modelo.
 * ⚠ As peças de fundo (parede, piso, luzes) ficam guardadas entre as fotos: material descartado leva junto o programa compilado, e
 *   cada foto pagaria a compilação de novo.
 *
 *   assinatura(av)                → o que muda o desenho da peça (a chave da memória) — puro
 *   preso(caixa, { id, instalacao }) → { onde: "piso" | "parede" | "teto", z } — puro
 *   ladoDe(av)                    → 1 (de fora) ou −1: a face da parede de onde a foto sai — puro
 *   enquadrar(caixa, ab, asp, lado, onde, id, vira) → { pos, alvo, fov, dist } que pega a peça inteira — puro
 *   contorno(ab, w, y0, y1)       → o pedaço de parede com o vão, em (x, y) — puro
 *   fila(o)                       → { pedir(chave, pedido, cb), limpar(), estado() }: uma foto por vez, nas folgas — puro
 *   criar(ctx)                    → { foto(av, o), soltar() }
 *   TELA: medida(uso, categoria) · pedir(famId, tipoId, o, cb) · quadro(doc, o) (o topo de Propriedades) · vitrine(raiz, o) (as listas)
 * Teste: node tools/test-retratopeca.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function num(v, d) { var n = +v; return v != null && v !== "" && isFinite(n) ? n : d; }
  function r4(v) { return Math.round(num(v, 0) * 1e4) / 1e4; }
  function ponto(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function unit(a) { var n = Math.sqrt(ponto(a, a)) || 1; return [a[0] / n, a[1] / n, a[2] / n]; }
  function soma(a, b, k) { return [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]; }

  /* ------------------------------------------------------- A CHAVE */
  /* A biblioteca é registrada de novo a cada clique em Porta: chave pela versão dela refaria todas as fotos toda hora. A chave é o próprio
     desenho avaliado; da malha grande entram o tamanho e uma amostra dos vértices. */
  function assinatura(av) {
    if (!av) return "";
    var h1 = 2166136261, h2 = 5381;
    function por(t) { t = String(t) + ";"; for (var i = 0; i < t.length; i++) { var c = t.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619); h2 = (Math.imul(h2, 33) + c) | 0; } }
    por(av.esquadria || ""); por(JSON.stringify(av.abertura || null)); if (av.esquadria) por(JSON.stringify(av.valores || {}));
    (av.solidos || []).forEach(function (s) {
      por([s.forma, s.material, s.cor || "", s.transparencia || 0, r4(s.x), r4(s.y), r4(s.z), r4(s.rot), r4(s.dx), r4(s.dy), r4(s.dz), r4(s.raio), r4(s.altura), s.eixo || "", s.plano || ""].join(","));
      if (s.contorno) por(JSON.stringify(s.contorno));
      /* ⚠ o passo da amostra nunca é múltiplo de 3: com passo 21 só o X era lido, e duas torneiras de mesma largura e alturas diferentes (Docol
         Lóggica baixa e alta) saíam com a MESMA foto */
      if (s.v) { var n = s.v.length, p = Math.max(1, Math.floor(n / 96)), k = []; if (p % 3 === 0) p++; for (var i = 0; i < n; i += p) k.push(r4(s.v[i])); por(n + "/" + (s.f ? s.f.length : 0) + "/" + k.join(",")); }
      if (s.marca) por(JSON.stringify(s.marca));
    });
    return (av.solidos || []).length + ":" + (h1 >>> 0).toString(36) + (h2 >>> 0).toString(36);
  }

  /* ------------------------------------------------------- ONDE A PEÇA FICA PRESA */
  /* A luminária diz (parâmetro Instalacao); das outras, a geometria: quem é de parede tem as costas no plano z = 0 e não encosta no piso. As
     exceções vão pelo nome: o evaporador e a louça suspensa são desenhados pelo centro (as costas ficam em z0), e o que vai na bancada ou no
     quadro (cooktop, forno, disjuntor) tem as costas em z = 0 e não é de parede. */
  /* ⚠ só a LUMINÁRIA: o quadro de distribuição também tem Instalacao (embutir ou sobrepor) e saía preso no forro, e aceso */
  function luminaria(av, categoria) { return av && av.valores && (!categoria || categoria === "luminaria") ? String(av.valores.Instalacao || "") : ""; }
  var NA_PAREDE = /evap-hiwall|suspens/, NA_MESA = /cooktop|forno|microondas|disjuntor|barramento|trilho-din|^ele-d(ps|r)$/;
  function preso(cx, o) {
    var id = String(o && o.id || "").toLowerCase(), t = String(o && o.instalacao || "").toLowerCase();
    if (NA_PAREDE.test(id)) return { onde: "parede", z: cx.z0 };
    if (NA_MESA.test(id)) return { onde: "piso", z: 0 };
    if (t === "parede") return { onde: "parede", z: 0 };
    if (/^(embutir|sobrepor|pendente|trilho|teto|sanca)$/.test(t) && cx.y0 > 1.2) return { onde: "teto", z: 0 };
    if (Math.abs(cx.y0) < 0.05) return { onde: "piso", z: 0 };
    var placa = cx.z1 - cx.z0 < 0.02 && Math.abs(cx.z0) < 0.006, costas = cx.z0 > -0.06 && cx.z1 > 0.004 && Math.abs(cx.z0 + cx.z1) > 0.005;
    return placa || costas ? { onde: "parede", z: 0 } : { onde: "piso", z: 0 };
  }

  /* ------------------------------------------------------- O ENQUADRAMENTO */
  var FOV = 24, GRAU = Math.PI / 180;   /* lente longa: com a lente aberta da tela o batente de cima abria em leque */
  /* giro e inclinação da câmera (graus) e a sobra em volta: na porta e na janela a câmera fica na horizontal, para as linhas de prumo saírem de prumo */
  var VISTA = { vao: { giro: 22, desce: 0, sobra: 1 }, piso: { giro: 36, desce: 17, sobra: 1.12 }, parede: { giro: 27, desce: 9, sobra: 1.26 }, teto: { giro: 30, desce: -14, sobra: 1.22 } };
  /* o que tem de caber: porta com um palmo de parede em volta e uma faixa de piso; janela com um palmo dos quatro lados; móvel, ele mesmo.
     Do pendente cabe a cúpula com um pedaço do cabo: 1,20 m de cabo na foto deixava a luminária do tamanho de um botão. Do chuveiro, o braço e a
     ducha: os registros ficam mais de 1 m abaixo */
  function moldura(cx, ab, onde, id) {
    if (!ab) {
      var lg = Math.max(cx.x1 - cx.x0, cx.z1 - cx.z0), alto = onde === "teto" ? Math.min(cx.y1, cx.y0 + Math.max(0.3, lg * 1.7)) : cx.y1;
      return { x0: cx.x0, x1: cx.x1, y0: id === "hid-chuveiro" ? Math.max(cx.y0, cx.y1 - 0.34) : cx.y0, y1: alto, z0: cx.z0, z1: cx.z1 };
    }
    var porta = num(ab.peitoril, 0) < 0.02, f = porta ? 0.14 : 0.17;
    return { x0: cx.x0 - f, x1: cx.x1 + f, y0: porta ? -0.1 : cx.y0 - f, y1: cx.y1 + f, z0: cx.z0, z1: cx.z1 };
  }
  /* a porta de trilho aparente corre por fora da parede: fotografada do outro lado aparecia só o vão. Nas outras a foto é de fora. ⚠ É a FOLHA que decide: a barra
     antipânico e a maçaneta também saem da parede, de um lado só */
  function ladoDe(av) {
    var e = num(av && av.valores && av.valores.Espessura_parede, 0.15) / 2;
    return (av && av.abertura && av.solidos || []).some(function (s) { return s.forma === "caixa" && /^folha/i.test(String(s.nome || "")) && s.z < -e; }) ? -1 : 1;
  }
  /* vira = de que lado fica a câmera (+1 ou −1 em x). Na porta ela fica do lado da dobradiça: do lado da maçaneta, a quina do vão tapava justamente a maçaneta */
  function enquadrar(cx, ab, asp, lado, onde, id, vira) {
    var b = moldura(cx, ab, onde, id), V = VISTA[ab ? "vao" : onde] || VISTA.piso, s = lado < 0 ? -1 : 1, giro = V.giro * GRAU, desce = V.desce * GRAU;
    /* o plafon e o spot de embutir são um disco no forro: de quase de lado só se vê a borda; a câmera desce e olha para cima */
    if (!ab && onde === "teto" && b.y1 - b.y0 < 0.35 * Math.max(b.x1 - b.x0, b.z1 - b.z0)) desce = -46 * GRAU;
    var f = [(vira < 0 ? 1 : -1) * Math.sin(giro) * Math.cos(desce), -Math.sin(desce), -s * Math.cos(giro) * Math.cos(desce)];
    var r = unit(cruz(f, [0, 1, 0])), u = cruz(r, f), tv = Math.tan(FOV * GRAU / 2), th = tv * (asp > 0 ? asp : 1);
    var alvo = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, (b.z0 + b.z1) / 2], q = [], d = 1, k;
    [b.x0, b.x1].forEach(function (x) { [b.y0, b.y1].forEach(function (y) { [b.z0, b.z1].forEach(function (z) { q.push([x, y, z]); }); }); });
    function perto(p) { return -ponto(soma(p, alvo, -1), f); }
    /* a distância que pega todos os cantos; a perspectiva puxa o lado de perto, e o alvo anda até a peça ficar no meio */
    for (k = 0; k < 12; k++) {
      d = 0;
      q.forEach(function (p) { var v = soma(p, alvo, -1), z = perto(p); d = Math.max(d, z + Math.abs(ponto(v, r)) / th, z + Math.abs(ponto(v, u)) / tv); });
      var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      q.forEach(function (p) { var v = soma(p, alvo, -1), e = d - perto(p), px = ponto(v, r) / e, py = ponto(v, u) / e; x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); });
      alvo = soma(soma(alvo, r, (x0 + x1) / 2 * d), u, (y0 + y1) / 2 * d);
    }
    d *= V.sobra;   /* a peça respira; a porta já tem a sobra na moldura */
    return { pos: soma(alvo, f, -d), alvo: alvo, fov: FOV, dist: d };
  }
  /* o pedaço de parede: a porta corta o pé da parede (furo encostado na borda sairia com triângulo degenerado), a janela é um furo */
  function contorno(ab, w, y0, y1) {
    var dx = num(ab.deslocX, 0), a = dx - ab.largura / 2, b = dx + ab.largura / 2, p = Math.max(0, num(ab.peitoril, 0)), t = p + ab.altura;
    if (p < 0.02) return { fora: [[-w, 0], [a, 0], [a, t], [b, t], [b, 0], [w, 0], [w, y1], [-w, y1]], furo: null };
    return { fora: [[-w, y0], [w, y0], [w, y1], [-w, y1]], furo: [[a, p], [a, t], [b, t], [b, p]] };
  }

  /* ------------------------------------------------------- A VEZ DE CADA FOTO */
  /* o = { fazer(pedido) → dataURL ou promessa, agendar(fn), limite }. Uma por vez, nas folgas do navegador: a lista de Componente tem centenas */
  function fila(o) {
    var memo = {}, uso = [], espera = {}, vez = [], fazendo = null, feitas = 0, falhas = 0, serie = 0;
    var agendar = o.agendar || function (fn) { if (typeof requestIdleCallback === "function") requestIdleCallback(fn, { timeout: 250 }); else setTimeout(fn, 16); };
    var limite = o.limite || 300;
    function guardar(k, src) { memo[k] = src; uso.push(k); while (uso.length > limite) delete memo[uso.shift()]; }
    function fim(k, src, s) {
      if (s !== serie) return;
      fazendo = null; if (src) { feitas++; guardar(k, src); } else falhas++;   /* a que falhou não fica na memória: o 3D pode ter voltado */
      var cbs = espera[k] || []; delete espera[k];
      cbs.forEach(function (cb) { try { cb(src || ""); } catch (e) { /* quem pediu saiu da tela */ } });
      if (vez.length) agendar(passo);
    }
    function passo() {
      if (fazendo != null || !vez.length) return;
      var q = vez.shift(), s = serie, r; fazendo = q.k;
      try { r = o.fazer(q.p); } catch (e) { r = ""; }
      if (r && typeof r.then === "function") r.then(function (src) { fim(q.k, src, s); }, function () { fim(q.k, "", s); }); else fim(q.k, r, s);
    }
    return {
      /* devolve a foto se já existe; senão "" e chama cb quando ficar pronta (ou com "" se não deu) */
      pedir: function (k, p, cb) {
        if (!k) return "";
        if (memo[k]) { var i = uso.indexOf(k); if (i >= 0) { uso.splice(i, 1); uso.push(k); } return memo[k]; }
        if (cb) (espera[k] = espera[k] || []).push(cb);
        if (fazendo !== k && !vez.some(function (q) { return q.k === k; })) { vez.push({ k: k, p: p }); if (fazendo == null) agendar(passo); }
        return "";
      },
      limpar: function () { serie++; memo = {}; uso = []; espera = {}; vez = []; fazendo = null; },
      estado: function () { return { prontas: uso.length, naVez: vez.length, fazendo: fazendo, feitas: feitas, falhas: falhas }; }
    };
  }

  /* ------------------------------------------------------- A CENA */
  /* linhas de cima para baixo [altura 0..1, cor] → textura de degradê (4 px de largura basta) */
  function degrade(T, faixas) {
    var H = 128, d = new Uint8Array(4 * H * 4), y, x, i;
    for (y = 0; y < H; y++) {
      var a = 1 - y / (H - 1), k = 0; while (k < faixas.length - 2 && a > faixas[k + 1][0]) k++;   /* a linha 0 da textura é a de baixo */
      var p = faixas[k], q = faixas[k + 1], t = Math.max(0, Math.min(1, (a - p[0]) / ((q[0] - p[0]) || 1)));
      for (x = 0; x < 4; x++) { i = (y * 4 + x) * 4; [16, 8, 0].forEach(function (s, c) { var m = (p[1] >> s) & 255, n = (q[1] >> s) & 255; d[i + c] = Math.round(m + (n - m) * t); }); d[i + 3] = 255; }
    }
    var tx = new T.DataTexture(d, 4, H, T.RGBAFormat); tx.encoding = T.sRGBEncoding; tx.minFilter = tx.magFilter = T.LinearFilter; tx.needsUpdate = true;
    return tx;
  }
  /* o jardim desfocado atrás do vidro: céu, copas de árvore e gramado, repetidos a cada 10 m. Desenhado por conta, com semente fixa: a mesma
     porta sai sempre com a mesma foto. O horizonte fica na altura dos olhos (ver `casa`) */
  function paisagem(T) {
    var W = 256, H = 256, d = new Uint8Array(W * H * 4), y, x, i, k, s = 7, cop = [];
    function sorte() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    function mist(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
    function sobe(a, b, v) { var t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); }
    for (i = 0; i < 46; i++) cop.push({ x: sorte() * W, y: 131 + sorte() * 13, r: 5 + sorte() * 10, c: [96 + sorte() * 44, 128 + sorte() * 38, 88 + sorte() * 26] });
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var a = H - 1 - y, c = a < 96 ? mist([126, 176, 222], [205, 226, 241], a / 96) : mist([205, 226, 241], [236, 243, 246], Math.min(1, (a - 96) / 34));   /* a = linhas a partir do alto */
      for (k = 0; k < cop.length; k++) { var q = cop[k], dx = Math.abs(x - q.x), p; dx = Math.min(dx, W - dx); p = Math.sqrt(dx * dx + (a - q.y) * (a - q.y) * 1.3) / q.r; if (p < 1.25) c = mist(c, q.c, 0.86 * (1 - sobe(0.62, 1.25, p))); }
      c = mist(c, [150, 172, 118], sobe(136, 146, a)); c = mist(c, [196, 194, 182], sobe(152, 172, a));
      i = (y * W + x) * 4; d[i] = Math.round(c[0]); d[i + 1] = Math.round(c[1]); d[i + 2] = Math.round(c[2]); d[i + 3] = 255;
    }
    var tx = new T.DataTexture(d, W, H, T.RGBAFormat); tx.encoding = T.sRGBEncoding; tx.minFilter = tx.magFilter = T.LinearFilter; tx.wrapS = T.RepeatWrapping; tx.repeat.set(6, 1); tx.needsUpdate = true;
    return tx;
  }
  /* a mancha escura onde a peça encosta no chão (a sombra do sol sozinha deixa o móvel flutuando) */
  function mancha(T) {
    var N = 64, d = new Uint8Array(N * N * 4), y, x;
    for (y = 0; y < N; y++) for (x = 0; x < N; x++) {
      var u = Math.abs((x + 0.5) / N * 2 - 1), v = Math.abs((y + 0.5) / N * 2 - 1), e = Math.pow(Math.pow(u, 4) + Math.pow(v, 4), 0.25), a = Math.max(0, 1 - e), i = (y * N + x) * 4;
      d[i] = 22; d[i + 1] = 28; d[i + 2] = 36; d[i + 3] = Math.round(255 * Math.min(1, a * a * (3 - 2 * a) * 1.5));
    }
    var tx = new T.DataTexture(d, N, N, T.RGBAFormat); tx.encoding = T.sRGBEncoding; tx.minFilter = tx.magFilter = T.LinearFilter; tx.needsUpdate = true;
    return tx;
  }
  /* a parede da foto é um cinza claro, não o branco neve do modelo: porta branca e alumínio natural sumiam nela */
  var CORES = { parede: 0xcfd1d2, rodape: 0xf2f2f0, piso: 0xa9a49b, teto: 0xb9bdc0, estudio: [[0, 0xf6f8f9], [0.55, 0xe9edf0], [1, 0xd2d9df]] };

  /* ctx = { THREE, renderer(), malhas(av, inst), material(m, acesa) → o material da foto, ambiente() → o reflexo do estúdio, luz(hex), LUZ, tom, expo } */
  function criar(ctx) {
    var T = ctx.THREE, K = null, alvo = null, px = null, cvG = null;
    function fosco(cor, rug) { return new T.MeshStandardMaterial({ color: new T.Color(cor), roughness: rug, metalness: 0 }); }
    function kit() {
      if (K) return K;
      var L = ctx.LUZ, sol = new T.DirectionalLight(ctx.luz(L.sol.cor), L.sol.forca), contra = new T.DirectionalLight(ctx.luz(L.contra.cor), L.contra.forca);
      K = { cena: new T.Scene(), hemi: new T.HemisphereLight(ctx.luz(L.ceu.cor), ctx.luz(L.ceu.chao), L.ceu.forca), sol: sol, contra: contra, peca: new T.Group(), fundo: new T.Group(),
            camera: new T.PerspectiveCamera(FOV, 1, 0.05, 80), mParede: fosco(CORES.parede, 0.92), mRodape: fosco(CORES.rodape, 0.55), mPiso: fosco(CORES.piso, 0.5), mTeto: fosco(CORES.teto, 0.95), txCeu: paisagem(T), txEstudio: degrade(T, CORES.estudio), txMancha: mancha(T) };
      K.mParede.side = T.DoubleSide; K.mCeu = new T.MeshBasicMaterial({ map: K.txCeu, toneMapped: false });
      K.mSombra = new T.ShadowMaterial({ opacity: 0.26 }); K.mMancha = new T.MeshBasicMaterial({ map: K.txMancha, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false });
      sol.shadow.mapSize.set(1024, 1024); sol.shadow.bias = -0.0004; sol.shadow.radius = 4;
      [K.hemi, sol, sol.target, contra, K.peca, K.fundo].forEach(function (x) { K.cena.add(x); });
      return K;
    }
    function malha(g, m, recebe, faz) { var o = new T.Mesh(g, m); o.receiveShadow = !!recebe; o.castShadow = !!faz; K.fundo.add(o); return o; }
    function chapa(w, h, m) { return malha(new T.PlaneGeometry(w, h), m, true, false); }
    function forma(p) { var s = new T.Shape(); p.forEach(function (q, i) { if (i) s.lineTo(q[0], q[1]); else s.moveTo(q[0], q[1]); }); return s; }
    /* a parede com o vão, o rodapé, o piso e a paisagem */
    function casa(av, bx, lado) {
      var ab = av.abertura, esp = Math.max(0.05, num(av.valores && av.valores.Espessura_parede, 0.15)), porta = num(ab.peitoril, 0) < 0.02, W = 9, c = contorno(ab, W, -4, 7), s = forma(c.fora);
      if (c.furo) { var h = new T.Path(); c.furo.forEach(function (q, i) { if (i) h.lineTo(q[0], q[1]); else h.moveTo(q[0], q[1]); }); h.closePath(); s.holes.push(h); }
      malha(new T.ExtrudeGeometry(s, { depth: esp, bevelEnabled: false }), K.mParede, true, true).position.z = -esp / 2;
      var ceu = chapa(60, 24, K.mCeu); ceu.receiveShadow = false; ceu.position.set(0, 2.1, -lado * 11); if (lado < 0) ceu.rotation.y = Math.PI;
      if (!porta) return;
      var p = chapa(2 * W, 24, K.mPiso), pe = [Infinity, -Infinity]; p.rotation.x = -Math.PI / 2; p.position.y = -0.0005;
      /* o rodapé morre no batente. Pela peça inteira ele parava onde acaba o trilho aparente, a um metro da porta */
      K.peca.children.forEach(function (m) { var b; if (m.userData && m.userData.parte) return; b = new T.Box3().setFromObject(m); if (b.min.y < 0.06) { pe[0] = Math.min(pe[0], b.min.x); pe[1] = Math.max(pe[1], b.max.x); } });
      if (!(pe[1] > pe[0])) pe = [num(ab.deslocX, 0) - ab.largura / 2, num(ab.deslocX, 0) + ab.largura / 2];
      [[-W, pe[0]], [pe[1], W]].forEach(function (t) { var g = new T.BoxGeometry(t[1] - t[0], 0.08, 0.013); malha(g, K.mRodape, true, true).position.set((t[0] + t[1]) / 2, 0.04, lado * (esp / 2 + 0.0065)); });
    }
    /* a maçaneta (ou o puxador) está de que lado? −1, 1 ou 0 (no meio, ou uma de cada lado) */
    function maoDe() {
      var x = 0, k = 0, b;
      K.peca.children.forEach(function (m) { if (m.userData && /^(ma|pu)/.test(String(m.userData.famSolido || ""))) { b = new T.Box3().setFromObject(m); x += (b.min.x + b.max.x) / 2; k++; } });
      return k && Math.abs(x / k) > 0.12 ? (x > 0 ? 1 : -1) : 0;
    }
    function estudio(bx) {
      var w = bx.max.x - bx.min.x, p = bx.max.z - bx.min.z, cx = (bx.min.x + bx.max.x) / 2, cz = (bx.min.z + bx.max.z) / 2, y = bx.min.y, g = Math.max(0.06, Math.min(w, p) * 0.32);
      var s = chapa(40, 40, K.mSombra); s.rotation.x = -Math.PI / 2; s.position.set(cx, y - 0.001, cz);
      var m = chapa(w + g, p + g, K.mMancha); m.receiveShadow = false; m.rotation.x = -Math.PI / 2; m.position.set(cx, y, cz); m.renderOrder = -1;
    }
    /* a parede atrás do chuveiro, da tomada, do ar-condicionado: é ela que recebe a sombra da peça e diz onde a peça vai */
    function naParede(z) { chapa(24, 24, K.mParede).position.set(0, 0, z - 0.0005); }
    /* o forro, visto de baixo: a chapa olha para o piso e fica na altura em que a peça é presa; ao fundo, uma parede de frente para a câmera
       (sem ela, embaixo do pendente aparecia o fim do forro, e depois dele o preto) */
    function noTeto(cx) {
      var g = VISTA.teto.giro * GRAU, t = chapa(24, 24, K.mTeto), p = chapa(40, 24, K.mParede);
      t.rotation.x = Math.PI / 2; t.position.set((cx.x0 + cx.x1) / 2, cx.y1 + 0.0005, (cx.z0 + cx.z1) / 2); p.rotation.y = g; p.position.set(t.position.x - Math.sin(g) * 3.4, cx.y1 - 11.9, t.position.z - Math.cos(g) * 3.4);
      t.receiveShadow = p.receiveShadow = false;
    }
    function vazio() {
      if (!K) return;
      [K.peca, K.fundo].forEach(function (g) { g.children.slice().forEach(function (m) {
        g.remove(m); if (m.geometry) m.geometry.dispose();
        /* a louça vem com os níveis de detalhe dela na lista do 3D: sem soltar aqui, a lista cresceria a cada foto */
        if (m.userData && m.userData.famLod) { m.userData.famLod.forEach(function (x) { if (x !== m.geometry) x.dispose(); }); m.userData.famLod = null; }
      }); });
    }
    /* o = { w, h, inst, lado, malhas (já montadas por quem esperou a textura) } em pixels da foto pronta → dataURL, ou "" quando não dá para desenhar agora */
    function foto(av, o) {
      var R = ctx.renderer(), w = Math.max(32, Math.round(o.w)), h = Math.max(32, Math.round(o.h)), W = w * 2, H = h * 2, vao = av.abertura && av.abertura.largura > 0 && av.abertura.altura > 0, lado = o.lado < 0 ? -1 : 1;
      if (!R || (R.getContext && R.getContext().isContextLost && R.getContext().isContextLost())) return "";
      kit(); vazio();
      var instala = luminaria(av, o.categoria), acesa = !!instala;   /* luminária sai acesa: apagada, o difusor some no cinza do forro */
      (o.malhas || ctx.malhas(av, { x: 0, y: 0, z: 0, rotY: 0, inst: o.inst || {} })).forEach(function (m) { var tr; m.material = ctx.material(m, acesa); tr = !!(m.material && m.material.transparent); m.receiveShadow = !tr; m.castShadow = !tr; K.peca.add(m); });
      if (!K.peca.children.length) return "";
      K.peca.updateMatrixWorld(true);
      var bx = new T.Box3().setFromObject(K.peca); if (bx.isEmpty()) { vazio(); return ""; }
      var cx = { x0: bx.min.x, x1: bx.max.x, y0: bx.min.y, y1: bx.max.y, z0: bx.min.z, z1: bx.max.z }, onde = vao ? { onde: "vao", z: 0 } : preso(cx, { id: o.id, instalacao: instala });
      if (vao) casa(av, bx, lado); else if (onde.onde === "parede") naParede(onde.z); else if (onde.onde === "teto") noTeto(cx); else estudio(bx);
      K.cena.background = onde.onde === "piso" ? K.txEstudio : null; K.cena.environment = ctx.ambiente() || null;
      var mao = vao ? maoDe() : 0, q = enquadrar(cx, vao ? av.abertura : null, w / h, lado, onde.onde, o.id, mao ? -mao : 1), c = K.camera;
      c.aspect = w / h; c.near = Math.max(0.02, q.dist * 0.05); c.far = q.dist + 40; c.position.set(q.pos[0], q.pos[1], q.pos[2]); c.up.set(0, 1, 0); c.lookAt(q.alvo[0], q.alvo[1], q.alvo[2]); c.updateProjectionMatrix(); c.updateMatrixWorld();
      /* o sol entra por cima e de lado: é o que dá a sombra do batente na folha e da maçaneta. Na porta ele vem do lado da dobradiça, para a sombra do batente não cair na maçaneta */
      var m = bx.getCenter(new T.Vector3()), sx = mao || 1, raio = Math.max(0.05, bx.getSize(new T.Vector3()).length() / 2), k = K.sol.shadow.camera;
      K.sol.shadow.normalBias = Math.min(0.006, raio * 0.005);   /* fixo em 6 mm, a sombra da placa de tomada (1 cm de espessura) sumia */
      K.sol.target.position.copy(m); K.sol.position.set(m.x - sx * raio * 1.5, m.y + (onde.onde === "teto" ? -1.6 : 2.2) * raio, m.z + lado * raio * 2.1); K.contra.position.set(m.x + sx * raio * 3, m.y + raio, m.z + lado * raio * 2);
      k.left = k.bottom = -raio * 1.7; k.right = k.top = raio * 1.7; k.near = raio * 0.2; k.far = raio * 8; k.updateProjectionMatrix();
      K.sol.castShadow = !!R.shadowMap.enabled;
      var g = { rt: R.getRenderTarget(), ac: R.autoClear, pl: R.clippingPlanes, lc: R.localClippingEnabled, tm: R.toneMapping, ex: R.toneMappingExposure, sa: R.shadowMap.autoUpdate, sn: R.shadowMap.needsUpdate };
      try {
        if (!alvo || alvo.width !== W || alvo.height !== H) {
          if (alvo) alvo.dispose();
          alvo = new T.WebGLRenderTarget(W, H, { samples: R.capabilities && R.capabilities.isWebGL2 ? 4 : 0, encoding: T.sRGBEncoding, depthBuffer: true, stencilBuffer: false });
          /* é assim que o three r150 grava a cor pronta para a tela (sRGB) num quadro próprio; sem isto a foto sai escura. ⚠ O formato vai escrito: sem ele o quadro
             suavizado nasce RGBA8 e o final SRGB8, a placa recusa a cópia de um para o outro e a foto sai PRETA, sem erro nenhum no console */
          alvo.isXRRenderTarget = true; alvo.texture.internalFormat = "RGBA8";
          px = new Uint8Array(W * H * 4);
        }
        R.autoClear = true; R.clippingPlanes = []; R.localClippingEnabled = false; R.toneMapping = ctx.tom; R.toneMappingExposure = ctx.expo; R.shadowMap.autoUpdate = true;
        R.setRenderTarget(alvo); R.render(K.cena, c);
        R.readRenderTargetPixels(alvo, 0, 0, W, H, px);
      } finally {
        R.setRenderTarget(g.rt); R.autoClear = g.ac; R.clippingPlanes = g.pl; R.localClippingEnabled = g.lc; R.toneMapping = g.tm; R.toneMappingExposure = g.ex; R.shadowMap.autoUpdate = g.sa; R.shadowMap.needsUpdate = g.sn;
        vazio();
      }
      return imagem(W, H, w, h);
    }
    /* a placa entrega de baixo para cima e no dobro do tamanho: vira e reduz (a redução é o que alisa o fio da maçaneta e do perfil) */
    function imagem(W, H, w, h) {
      var d = global.document, L = W * 4, y, i; if (!d) return "";
      if (!cvG) cvG = d.createElement("canvas"); cvG.width = W; cvG.height = H;
      var x = cvG.getContext("2d"), im = x.createImageData(W, H);
      for (y = 0; y < H; y++) im.data.set(px.subarray((H - 1 - y) * L, (H - y) * L), y * L);
      for (i = 3; i < im.data.length; i += 4) im.data[i] = 255;
      x.putImageData(im, 0, 0);
      var c = d.createElement("canvas"), z = c.getContext("2d"); c.width = w; c.height = h; z.imageSmoothingEnabled = true; z.imageSmoothingQuality = "high"; z.drawImage(cvG, 0, 0, w, h);
      return c.toDataURL("image/jpeg", 0.92);
    }
    function soltar() {
      vazio(); if (alvo) alvo.dispose(); alvo = null; px = null; cvG = null;
      if (K) { ["mParede", "mRodape", "mPiso", "mTeto", "mCeu", "mSombra", "mMancha", "txCeu", "txEstudio", "txMancha"].forEach(function (n) { K[n].dispose(); }); if (K.sol.shadow.map) K.sol.shadow.map.dispose(); K = null; }
    }
    return { foto: foto, soltar: soltar };
  }

  /* ------------------------------------------------------- NA TELA */
  /* o tamanho da foto pronta, em pixels: porta em pé no cartão e com mais altura no topo de Propriedades; o resto, deitado. Em tela baixa (notebook) a do
     topo é mais larga que alta: com a outra, os campos da porta ficavam todos para baixo da dobra do painel */
  var MEDIDA = { topo: { w: 520, h: 346 }, topoPorta: { w: 520, h: 420 }, topoBaixo: { w: 520, h: 300 }, topoBaixoPorta: { w: 520, h: 346 }, cartao: { w: 320, h: 240 }, cartaoPorta: { w: 240, h: 320 } };
  function medida(uso, categoria) {
    var ih = +global.innerHeight || 0, u = uso === "topo" && ih > 0 && ih < 950 ? "topoBaixo" : uso, m = MEDIDA[u + (categoria === "porta" ? "Porta" : "")] || MEDIDA[u];
    return { w: m.w, h: m.h };
  }
  function disponivel() { var b = global.BIM; return !!(b && typeof b.retrato === "function"); }
  /* devolve a foto se já existe; senão "" e chama cb uma vez, com a foto ou com "" (sem 3D, família que não abriu) */
  function pedir(famId, tipoId, o, cb) {
    /* FOTO DE CATÁLOGO (27/12/2026, js/famfotos.js): tem foto do produto deste tipo → é ela a figura, com ou sem o 3D; sem foto, o retrato de sempre */
    var fc = fotoCat(famId, tipoId); if (fc) return fc.foto;
    if (disponivel()) return global.BIM.retrato(famId, tipoId, o, cb) || "";
    if (cb) setTimeout(function () { cb(""); }, 0);
    return "";
  }
  function fotoCat(famId, tipoId) { var F = global.FamFotos; try { return F && F.naTela ? F.naTela(famId, tipoId) : null; } catch (e) { return null; } }
  /* o quadro do topo de Propriedades. o = { famId, tipoId, inst, categoria, reserva (o ícone), alt, semFoto(quadro) }. Enquanto a foto não sai fica a última da mesma
     família: mudar a largura da porta apagava o quadro a cada número digitado. Sem foto, o ícone */
  var ULTIMA = {};
  function quadro(doc, o) {
    var m = medida("topo", o.categoria), cx = doc.createElement("div"), im = doc.createElement("img"), src;
    var fc = fotoCat(o.famId, o.tipoId), leg;
    function por(s) {
      /* ⚠ a foto de catálogo não entra na ULTIMA: ela é do produto deste tipo, e o tipo vizinho (outra cor, outra marca) a mostraria enquanto espera o retrato */
      if (s) { im.src = s; if (!fc) ULTIMA[o.famId] = s; } else if (!im.src && o.reserva) { im.src = o.reserva; cx.className += " rv-foto-icone"; } else if (!im.src && o.semFoto) o.semFoto(cx);
      cx.className = cx.className.replace(" rv-foto-espera", "");
    }
    cx.className = "rv-foto rv-foto-espera"; cx.style.aspectRatio = m.w + " / " + m.h; im.alt = o.alt || ""; im.draggable = false; cx.appendChild(im);
    if (fc) {
      cx.className += " rv-foto-cat"; cx.title = global.FamFotos.dica(fc); im.setAttribute("loading", "lazy");
      leg = doc.createElement("span"); leg.className = "rv-foto-origem"; leg.textContent = "Foto: " + fc.fabricante; cx.appendChild(leg);
    }
    src = pedir(o.famId, o.tipoId, { w: m.w, h: m.h, inst: o.inst || {} }, por);
    if (src) por(src); else if (ULTIMA[o.famId]) im.src = ULTIMA[o.famId];
    return cx;
  }
  /* AS FOTOS DE UMA LISTA: só dos cartões à vista, uma por vez, de cima para baixo; quem rolou para fora perde a vez. Pedir as 300 da lista de
     Componente de uma vez deixaria por último justamente a que a pessoa está olhando.
     o = { itens, foto(el, cb) → a foto já pronta ou "", por(el, foto ou "") } → { parar() } */
  function vitrine(raiz, o) {
    var els = Array.prototype.slice.call(o.itens), fila = [], indo = null, fim = false, obs = null;
    function por(el, src) {
      if (obs) obs.unobserve(el); var i = els.indexOf(el); if (i >= 0) els.splice(i, 1); o.por(el, src || "");
      var F = global.FamFotos, r = F && src ? F.porSrc(src) : null; if (r && el) el.title = F.dica(r);   /* a origem da foto na dica */
    }
    function anda() {
      while (!fim && !indo && fila.length) {
        var el = indo = fila.shift(), s = o.foto(el, (function (x) { return function (src) { if (fim || indo !== x) return; indo = null; por(x, src); anda(); }; })(el));
        if (s) { indo = null; por(el, s); }
      }
    }
    function mudou(es) {
      es.forEach(function (e) { var i = fila.indexOf(e.target); if (!e.isIntersecting) { if (i >= 0) fila.splice(i, 1); } else if (i < 0 && e.target !== indo && els.indexOf(e.target) >= 0) fila.push(e.target); });
      anda();
    }
    if (typeof global.IntersectionObserver === "function") { obs = new global.IntersectionObserver(mudou, { root: raiz, rootMargin: "90px" }); els.slice().forEach(function (x) { obs.observe(x); }); }
    else { fila = els.slice(0, 60); anda(); }
    return { parar: function () { fim = true; fila = []; if (obs) obs.disconnect(); } };
  }

  var RetratoPeca = { medida: medida, disponivel: disponivel, pedir: pedir, quadro: quadro, vitrine: vitrine, assinatura: assinatura, preso: preso, luminaria: luminaria, moldura: moldura, ladoDe: ladoDe, enquadrar: enquadrar, contorno: contorno, fila: fila, criar: criar, FOV: FOV, CORES: CORES };
  global.RetratoPeca = RetratoPeca;
  if (typeof module !== "undefined" && module.exports) module.exports = RetratoPeca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
