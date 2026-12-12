/* =====================================================================
 * infentorno.js — "ENTORNO 3D" (NativBIM Infra, 05/12/2026), motor PURO (ES5, Node-testável). A fiação (botão, janela, câmera, chamada ao BIM) é do
 * js/infmapaui.js; o 3D fotorrealista do Google já existe no visualizador (js/bim.js, BIM.icarGoogle3d) e a chave vem do servidor da RA
 * (/ia/geo/google3d) — nada disso é refeito aqui. Este arquivo só faz as CONTAS:
 *
 *  1. DIMENSÕES da área desenhada em metros, no retângulo ORIENTADO de menor área (a "tira fina" do Rogério era um retângulo estreito desenhado
 *     na diagonal: a caixa alinhada aos eixos engana, o retângulo girado não) + o aviso quando a proporção passa de 5:1;
 *  2. ENQUADRAMENTO: centro, raio, a região do motor (x, y em metros a partir da origem da obra) e uma câmera OBLÍQUA tipo Google Earth;
 *  3. GEORREFERÊNCIA: a configuração que o BIM.icarGoogle3d espera, com a MESMA origem (lat/lon da implantação) e a MESMA altitude da
 *     superfície extraída do INF-1 (a mediana das cotas dela);
 *  4. CAMADAS: "terreno do projeto / só Google" + a transparência da superfície;
 *  5. a MENSAGEM de licença (403) e de chave ausente (503), com o caminho real da tela de licença.
 * ⚠ O quadro do modelo é o da superfície: x = Este − e0, y(motor) = Norte − n0 (quadrícula UTM, a mesma de js/infmapa.js), cena três.js (x, cota, −y).
 *   O norte da obra (implantacao.anguloNorte) é a convergência da quadrícula; com ele o 3D do Google (que vem em ECEF) cai por cima da
 *   superfície com erro de centímetros nos 300 m de uma chácara (teste: tools/test-infentorno.js).
 * Teste: node tools/test-infentorno.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var RAD = Math.PI / 180;
  var RAZAO_MAX = 5;           // proporção (lado maior ÷ lado menor) acima da qual a tela avisa
  var RAIO_MIN = 150;          // m — raio mínimo do enquadramento (uma chácara pequena ainda mostra o entorno)
  var RAIO_PADRAO = 300;       // m — meio-lado da área quando ninguém desenhou nada (600 × 600 m em volta do centro do mapa)
  var MARGEM = 100;            // m — folga em volta da área escolhida (o que o 3D mostra além do contorno)
  var LADO_MAX = 5000;         // m — o mesmo teto do relevo (js/infmapa.js LIM.ladoM)
  function IG() { return global.IcarGeo || (typeof require === "function" ? require("./icargeo.js") : null); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }
  function vir(v) { return String(v).replace(".", ","); }

  /* ---------- 1. a área em metros ---------- */
  /* P = [{lat, lon}] → pontos em UTM do fuso do centro: [{e, n}] */
  function utmDe(P) {
    var G = IG(), s = 90, n = -90, w = 180, e = -180;
    P.forEach(function (q) { s = Math.min(s, q.lat); n = Math.max(n, q.lat); w = Math.min(w, q.lon); e = Math.max(e, q.lon); });
    var fuso = G.fusoDe((w + e) / 2);
    return { fuso: fuso, U: P.map(function (q) { var u = G.utm(q.lat, q.lon, fuso); return { e: u.e, n: u.n }; }), caixa: { sul: s, norte: n, oeste: w, leste: e, lat: (s + n) / 2, lon: (w + e) / 2 } };
  }
  /* retângulo de menor área que contém os pontos: gira o polígono pelo ângulo de cada aresta e fica com o menor (compasso rotativo, O(n²), n ≤ 500) */
  function retanguloMinimo(U) {
    var melhor = null, n = U.length, i, k;
    for (i = 0; i < n; i++) {
      var a = U[i], b = U[(i + 1) % n], dx = b.e - a.e, dn = b.n - a.n, L = Math.sqrt(dx * dx + dn * dn); if (L < 1e-6) continue;
      var c = dx / L, s = dn / L, u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
      for (k = 0; k < n; k++) { var u = (U[k].e - a.e) * c + (U[k].n - a.n) * s, v = -(U[k].e - a.e) * s + (U[k].n - a.n) * c; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
      var area = (u1 - u0) * (v1 - v0);
      if (!melhor || area < melhor.area - 1e-9) melhor = { area: area, w: u1 - u0, h: v1 - v0, ang: Math.atan2(s, c) / RAD };
    }
    return melhor;
  }
  /* as dimensões que a tela mostra ANTES de extrair: { ok, largura_m, altura_m (lado maior e menor), razao, estreita, texto, aviso } */
  function dimensoes(P) {
    if (!P || P.length < 3) return { ok: false, texto: "", aviso: null };
    var u = utmDe(P), m = retanguloMinimo(u.U);
    if (!m) return { ok: false, texto: "", aviso: null };
    var maior = Math.max(m.w, m.h), menor = Math.min(m.w, m.h), razao = menor > 0.01 ? maior / menor : Infinity;
    var ang = m.w >= m.h ? m.ang : m.ang + 90; ang = ((ang % 180) + 180) % 180;   // direção do lado maior, a partir do leste da quadrícula (0 a 180°)
    var txt = Math.round(maior) + " × " + Math.round(menor) + " m (proporção " + (isFinite(razao) ? vir(r1(razao)) : "—") + ":1)";
    var aviso = razao > RAZAO_MAX ? "A área desenhada é uma faixa estreita: " + Math.round(maior) + " m por " + Math.round(menor) + " m (proporção " + (isFinite(razao) ? vir(r1(razao)) : "—") + ":1, o limite de aviso é " + RAZAO_MAX + ":1). Se não era isso, limpe e desenhe de novo; a superfície sairá com esse mesmo formato." : null;
    return { ok: true, largura_m: r1(maior), altura_m: r1(menor), razao: isFinite(razao) ? r2(razao) : null, anguloGraus: Math.round(ang * 10) / 10, estreita: razao > RAZAO_MAX, texto: txt, aviso: aviso, caixa: u.caixa };
  }

  /* ---------- 2. enquadramento ---------- */
  /* origem = { lat, lon, anguloNorte? } da obra (a implantação); sem ela, o centro da área vira a origem.
     Devolve { origem, centro, regiao:{xmin,xmax,ymin,ymax} (motor, m), raio_m, folga_m, lado_m, fuso, e0, n0 }.
     opc: { margem (m), raioMin } */
  function enquadrar(P, origem, opc) {
    opc = opc || {};
    var G = IG(), u = utmDe(P), fuso = u.fuso, cx = u.caixa;
    var org = origem && fin(+origem.lat) && fin(+origem.lon) && origem.lat !== null && origem.lat !== "" ? { lat: +origem.lat, lon: +origem.lon } : { lat: cx.lat, lon: cx.lon };
    var o = G.utm(org.lat, org.lon, fuso), e0 = o.e, n0 = o.n;
    var xs = u.U.map(function (q) { return q.e - e0; }), ys = u.U.map(function (q) { return q.n - n0; });
    var mg = fin(+opc.margem) && +opc.margem >= 0 ? +opc.margem : MARGEM;
    var xmin = Math.min.apply(null, xs), xmax = Math.max.apply(null, xs), ymin = Math.min.apply(null, ys), ymax = Math.max.apply(null, ys);
    var lado = Math.max(xmax - xmin, ymax - ymin);
    var reg = { xmin: r2(xmin - mg), xmax: r2(xmax + mg), ymin: r2(ymin - mg), ymax: r2(ymax + mg) };
    var cxm = (reg.xmin + reg.xmax) / 2, cym = (reg.ymin + reg.ymax) / 2;
    var raio = Math.max(+opc.raioMin || RAIO_MIN, Math.sqrt(Math.pow(reg.xmax - reg.xmin, 2) + Math.pow(reg.ymax - reg.ymin, 2)) / 2);
    var cll = G.deUtm(e0 + cxm, n0 + cym, fuso, cx.lat < 0);
    return { origem: { lat: r6(org.lat), lon: r6(org.lon), anguloNorte: origem && fin(+origem.anguloNorte) ? +origem.anguloNorte : anguloDaQuadricula(org.lat, org.lon, fuso) },
      centro: { lat: r6(cll.lat), lon: r6(cll.lon), x: r2(cxm), y: r2(cym) }, regiao: reg, raio_m: r1(raio), folga_m: mg, lado_m: r1(lado), fuso: fuso, sul: cx.lat < 0, e0: e0, n0: n0,
      grande: lado > LADO_MAX };
  }
  /* a convergência da quadrícula (o norte verdadeiro em relação ao +Y da UTM): a MESMA conta do js/infmapa.js */
  function anguloDaQuadricula(lat, lon, fuso) { var G = IG(), a = G.utm(lat, lon, fuso), b = G.utm(lat + 0.001, lon, fuso); return Math.round(G.norteDeTrueNorth(b.e - a.e, b.n - a.n) * 1e4) / 1e4; }

  /* câmera OBLÍQUA tipo Google Earth: olha para o centro de uma elevação de `elev` graus, vinda do SUL (a cena: x leste, y cota, z = −norte; o sul é +z).
     Devolve { pos:[x,y,z], alvo:[x,y,z], up:[0,1,0], dist } nas coordenadas da cena. fov = campo vertical (graus) da câmera do visualizador. */
  function camera(centro, cota, raio, opc) {
    opc = opc || {};
    var elev = (fin(+opc.elev) ? +opc.elev : 35) * RAD, az = (fin(+opc.azim) ? +opc.azim : 0) * RAD, fov = (fin(+opc.fov) ? +opc.fov : 45) * RAD;
    var dist = Math.max(120, raio / Math.tan(fov / 2) * 1.15);
    var horiz = dist * Math.cos(elev), alt = dist * Math.sin(elev);
    var cxm = +centro.x || 0, cym = +centro.y || 0;
    return { pos: [r2(cxm + horiz * Math.sin(az)), r2((+cota || 0) + alt), r2(-cym + horiz * Math.cos(az))], alvo: [r2(cxm), r2(+cota || 0), r2(-cym)], up: [0, 1, 0], dist: r1(dist), elevacao: opc.elev != null ? +opc.elev : 35 };
  }

  /* a área padrão quando ninguém desenhou nada: um quadrado de `raio` m (padrão RAIO_PADRAO) de meio-lado em volta do centro do mapa */
  function areaPadrao(lat, lon, raio) {
    var G = IG(), r = fin(+raio) && +raio > 0 ? +raio : RAIO_PADRAO;
    return [[-r, r], [r, r], [r, -r], [-r, -r]].map(function (c) { var q = G.deslocar(lat, lon, c[0], c[1]); return { lat: r6(q.lat), lon: r6(q.lon) }; });
  }

  /* ---------- 3. georreferência: a configuração do BIM.icarGoogle3d ---------- */
  function mediana(v) { var a = v.filter(fin).slice().sort(function (p, q) { return p - q; }); if (!a.length) return null; var m = Math.floor(a.length / 2); return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; }
  /* enq = o enquadrar(); pontos = os da superfície extraída ([{x, z, y(cota)}]) ou []; chave = a do Google (só em memória).
     ⚠ zChao e altitude são a MESMA cota (a mediana da superfície): a altitude do Copernicus é ortométrica e a do Google é elipsoidal (a diferença é a
       ondulação do geoide, ~ −5 a −15 m no Brasil) — o BIM acha o chão do Google num anel em volta e o põe nesta cota, então a diferença some. */
  function configGoogle(chave, enq, pontos, opc) {
    opc = opc || {};
    var cota = mediana((pontos || []).map(function (p) { return p.y; }));
    if (cota == null) cota = fin(+opc.cota) ? +opc.cota : 0;
    return { chave: chave, lat: enq.origem.lat, lon: enq.origem.lon, norte: enq.origem.anguloNorte, x0: 0, y0: 0, zChao: r2(cota), altitude: r2(cota), ajuste: +opc.ajuste || 0,
      recortar: false, regiao: { xmin: enq.regiao.xmin, xmax: enq.regiao.xmax, ymin: enq.regiao.ymin, ymax: enq.regiao.ymax }, reajustar: !!opc.reajustar };
  }
  /* lat/lon → motor (x, y) do jeito que o 3D do Google faz (IcarGeo.paraMotor com a origem e o norte da obra): usado no teste de georreferência */
  function paraMotor(origem, lat, lon) { return IG().paraMotor({ lat: origem.lat, lon: origem.lon, x0: 0, y0: 0, norte: origem.anguloNorte || 0 }, lat, lon); }

  /* ---------- 4. camadas ---------- */
  var MODOS = { sobreposto: { google: true, projeto: true }, "so-google": { google: true, projeto: false }, "so-projeto": { google: false, projeto: true } };
  function modoValido(m) { return MODOS[m] ? m : "sobreposto"; }
  function camadas(modo) { return MODOS[modoValido(modo)]; }
  function opacidade(v) { var x = +v; if (!isFinite(x)) return 0.6; return Math.max(0, Math.min(1, x)); }
  /* o que a superfície do projeto mostra: { visivel, opacidade } */
  function superficie(modo, op) { var c = camadas(modo); return { visivel: c.projeto, opacidade: c.projeto ? opacidade(op) : 0 }; }

  /* ---------- 5. mensagens de licença ---------- */
  var CAMINHO_LICENCA = "clique no seu nome (canto superior direito da tela) › Licença › cole a chave › Ativar";
  /* x = { s: status HTTP (0 = sem conexão), j: corpo } do POST /ia/geo/google3d. Devolve { tipo, texto, acao? } */
  function mensagemGoogle(x) {
    var s = x ? x.s : 0, j = (x && x.j) || {};
    if (s === 403) return { tipo: "licenca", acao: "licenca", texto: "O servidor da RA recusou o pedido do 3D do Google porque este programa está SEM LICENÇA ATIVA. Ative sua licença do OrçaPRO neste programa: " + CAMINHO_LICENCA + ". Depois volte e toque em Entorno 3D de novo." };
    if (s === 503 && j.semChave) return { tipo: "sem-chave", texto: "O servidor da RA ainda não tem a chave do 3D do Google configurada (nada a fazer neste aparelho). Avise a RA." };
    if (s === 503) return { tipo: "servidor", texto: "O servidor da RA não respondeu agora (503). Tente de novo em alguns minutos." };
    if (s === 0) return { tipo: "rede", texto: "Sem conexão com o servidor da RA: confira a internet e tente de novo." };
    if (s === 200 && j.ok && j.chave) return { tipo: "ok", texto: "" };
    return { tipo: "erro", texto: "O 3D do Google não abriu: " + (j.error ? String(j.error).slice(0, 160) : "o servidor respondeu " + s) + "." };
  }

  var InfEntorno = {
    RAZAO_MAX: RAZAO_MAX, MARGEM: MARGEM, RAIO_MIN: RAIO_MIN, CAMINHO_LICENCA: CAMINHO_LICENCA, MODOS: MODOS,
    areaPadrao: areaPadrao, RAIO_PADRAO: RAIO_PADRAO, dimensoes: dimensoes, retanguloMinimo: retanguloMinimo, enquadrar: enquadrar, camera: camera, configGoogle: configGoogle, paraMotor: paraMotor, anguloDaQuadricula: anguloDaQuadricula,
    modoValido: modoValido, camadas: camadas, opacidade: opacidade, superficie: superficie, mensagemGoogle: mensagemGoogle, mediana: mediana
  };
  global.InfEntorno = InfEntorno;
  if (typeof module !== "undefined" && module.exports) module.exports = InfEntorno;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
