/* =====================================================================
 * elequadrofios.js (EleQuadroFios) — AS LIGAÇÕES DENTRO DO QUADRO (29/12/2026, ES5, motor puro)
 *
 * Pedidos 252 e 254 do Rogério: "a fiação deve estar TODA ORGANIZADA DENTRO DO QUADRO" e "essa parte de ligação no quadro você vai ter que ser bem criterioso [...] para a
 * gente colocar isso na prancha mostrando o quadro com as fiações bem organizadinhas". Um motor só: o 3D (js/elefamiliasgeo.js quadro) e a folha "Montagem do Quadro"
 * (js/elepranchasdet.js quadroMontado) desenham os MESMOS fios. Conta repetida nos dois lugares já deu folha diferente do modelo.
 *
 * 1. LIGAR (quem liga em quem), as regras:
 *   - o alimentador entra por cima: fases no borne de cima do geral, neutro na barra azul, terra na barra verde;
 *   - do borne de baixo do geral, cada fase segue de dispositivo em dispositivo (DPS, DR e os disjuntores sem DR), com a seção que aguenta o geral (NBR 5410, tabela 36, B1, 3
 *     condutores carregados). Assim nenhum borne recebe mais de dois fios;
 *   - DPS: um por fase e um no neutro; a saída de todos vai para a barra de terra, com 4 mm² no mínimo (classe II) ou 16 mm² (classe I) — NBR 5410 6.3.5.2.9;
 *   - DR de fase e neutro: o neutro entra pela barra geral e SAI para uma barra só dele. ⚠ O neutro do circuito que passa por um DR nunca volta à barra comum nem à de outro DR:
 *     a corrente de retorno passaria por fora do DR e ele desarmaria sozinho;
 *   - DR de duas fases (aparelho em 220 V entre fases): sem neutro;
 *   - o barramento pente só junta disjuntores vizinhos do mesmo grupo em que a fase de cada dente bate com a do projeto (todos na mesma fase, ou na sequência A, B, C).
 *     ⚠ Pente em vizinhos com a fase fora da sequência trocaria a fase do circuito e desequilibraria o quadro: aí o trecho é dividido;
 *   - cada circuito sai com fase (uma ou duas), neutro (só com uma fase) e terra, juntos na mesma entrada do quadro.
 * 2. TRAÇAR (por onde o fio passa): sai do borne de baixo, corre deitado entre as fileiras, sobe pela lateral e sai por cima. Quem está mais perto da lateral corre mais alto e
 *   sobe mais por dentro, e por isso os fios não se cruzam. As ligações entre dispositivos passam por trás, e as que trocam de fileira, por trás do trilho.
 *
 * Medidas em mm, origem no centro do quadro e no fundo da caixa: x para a direita, y para cima, z para a frente (js/elefotoquadro.js lugares).
 *   ligar(itens, projeto) → { fios, pentes, barrasDR, avisos, secaoGeral }      cada fio: { f, fase, secao, tipo, circuito, de, para }
 *   tracar(lig, q, itens, barra) → { fios (com pts e d), pentes, barrasDR, etiquetas, entradas, presilhas, apertado, avisos }
 *   calcular(q, itens, projeto, barra) → as duas juntas
 *   tubo(pts, d, lados, passos) → { v, f } em metros, a malha de um fio
 * Teste: node tools/test-ele-quadro-fios.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, c) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(c); } catch (e) {} } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = +v; return v != null && v !== "" && isFinite(n) ? n : d; }
  var P17 = 17.7, PROX = { A: "B", B: "C", C: "A" };

  function ler(p) { if (p && typeof p === "object") return p; try { return JSON.parse(p); } catch (e) { return null; } }
  function diam(s) { var F = dep("EleFiacao3D", "./elefiacao3d.js"); return F && F.diametroCabo ? F.diametroCabo(s).mm : 1.6 * Math.sqrt(s) + 1.4; }
  /* a menor seção que aguenta a corrente do dispositivo (tabela 36, B1, 3 condutores carregados); null = fora da tabela */
  function secaoPara(In) {
    var T = dep("EleTabelas", "./eletabelas.js"), S = [2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95], i; if (!T || !T.iz || !(In > 0)) return null;
    for (i = 0; i < S.length; i++) if (T.iz("B1", 3, S[i]) >= In) return S[i];
    return null;
  }

  /* ============================================================ 1. LIGAR */
  /* as fases dos polos seguidos: "1" = todas iguais, "2"/"3" = na sequência do pente de 2 ou 3 fases, null = não serve pente */
  function pentePara(fs, sistema) {
    var i, igual = true, seq = true; if (!fs.length) return null;
    for (i = 1; i < fs.length; i++) { if (fs[i] !== fs[0]) igual = false; if (sistema === 3 ? PROX[fs[i - 1]] !== fs[i] : sistema === 2 ? fs[i - 1] === fs[i] : true) seq = false; }
    return igual ? 1 : seq && sistema > 1 ? sistema : null;
  }
  function ligar(itens, projeto) {
    var pj = ler(projeto) || {}, L = arr(itens), por = {}, porDr = {}, fios = [], pentes = [], barras = [], av = [], geral = -1, dps = [], drs = [], runs = [], at = null, semFase = false;
    arr(pj.circuitos).forEach(function (c) { por[String(c.id)] = c; }); arr(pj.drs).forEach(function (d) { porDr[String(d.id)] = d; });
    var nf = Math.max(1, Math.min(3, Math.round(num(pj.geral && pj.geral.polos, 1)))), sistema = "ABC".slice(0, nf);
    function fio(f, fase, secao, tipo, circ, de, para) { fios.push({ f: f, fase: fase || "", secao: secao, tipo: tipo, circuito: circ || null, de: de, para: para }); }
    function T(i, p, lado) { return { i: i, p: p, lado: lado }; }
    function B(id) { return { barra: id }; }
    function fasesDe(it) {   /* a fase de cada polo do disjuntor */
      var c = por[String(it.circuito)] || {}, s = String(c.fases || "").split("").filter(function (x) { return PROX[x]; }), n = Math.max(1, it.polos || 1);
      if (s.length !== n) { semFase = true; s = "ABC".slice(0, n).split(""); while (s.length < n) s.push("A"); } return s;
    }
    L.forEach(function (it, i) { if (it.tipo === "geral") { if (geral < 0) geral = i; } else if (it.tipo === "dps") dps.push(i); else if (it.tipo === "dr") drs.push(i); });

    /* os trechos de disjuntores vizinhos: mesmo DR, mesma fileira, coluna seguida e fase que o pente aceita */
    L.forEach(function (it, i) {
      if (it.tipo !== "disj" || it.circuito == null || it.circuito === "") { at = null; return; }
      var fs = fasesDe(it), g = it.dr || "";
      if (at && at.dr === g && at.fileira === it.fileira && at.fim === it.coluna && !(it.In > 63) && !at.grande && pentePara(at.fases.concat(fs), nf)) { at.itens.push(i); at.fases = at.fases.concat(fs); at.fim += it.modulos; }
      else runs.push(at = { dr: g, fileira: it.fileira, ini: it.coluna, fim: it.coluna + it.modulos, itens: [i], fases: fs, grande: it.In > 63 });
      at.polo = at.polo || []; fs.forEach(function (x, p) { at.polo.push({ i: i, p: p, f: x }); });
    });
    /* ⚠ NO MÁXIMO DOIS FIOS POR BORNE, e o dente do pente conta como um. No pente com dois polos na mesma fase, o fio chega por um e segue pelo outro; o que só tem um polo
       na fase não passa adiante: é FIM de linha. Cabem dois fins por fase (o fim da cadeia e um fio direto da origem, que também aceita dois); do terceiro em diante o pente
       mais curto vira disjuntor solto. A primeira versão (29/12/2026) punha três fios no mesmo borne. */
    function doFase(r, x) { return r.polo.filter(function (q) { return q.f === x; }); }
    function fim(r, x) { return r.itens.length > 1 && doFase(r, x).length === 1; }
    (function () {
      var mudou = true; while (mudou) {
        mudou = false; var porG = {}; runs.forEach(function (r) { (porG[r.dr] = porG[r.dr] || []).push(r); });
        Object.keys(porG).forEach(function (g) { "ABC".split("").forEach(function (x) {
          var F = mudou ? [] : porG[g].filter(function (r) { return fim(r, x); }); if (F.length < 3) return;
          F.sort(function (a, c) { return a.itens.length - c.itens.length; }); var r = F[0], k = runs.indexOf(r), col = r.ini, S = r.itens.map(function (i) {
            var P = r.polo.filter(function (q) { return q.i === i; }), n = { dr: r.dr, fileira: r.fileira, ini: col, fim: col + L[i].modulos, itens: [i], fases: P.map(function (q) { return q.f; }), grande: r.grande, polo: P }; col = n.fim; return n; });
          runs.splice.apply(runs, [k, 1].concat(S)); mudou = true;
        }); });
      }
    })();
    /* a fase x, da origem de borne em borne: alvos = [{ i, p, entra, segue }] já na ordem; o fim de linha que sobra sai direto da origem */
    function cadeia(x, origem, alvos, secao, tipo, circ) {
      var de = origem, F = alvos.filter(function (a) { return !a.segue; }), dir = F.slice(0, -1); alvos.filter(function (a) { return a.segue; }).concat(F.slice(-1)).forEach(function (a) { fio("F", x, secao, tipo, circ, de, a.entra); de = a.segue; });
      dir.forEach(function (a) { fio("F", x, secao, tipo, circ, origem, a.entra); });
    }
    function alvoDe(r, x) { var P = doFase(r, x), a = P[0], z = P[P.length - 1]; return a ? { i: a.i, p: a.p, entra: T(a.i, a.p, "C"), segue: fim(r, x) ? null : T(z.i, z.p, "C") } : null; }
    runs.forEach(function (r) { if (r.itens.length > 1) pentes.push({ fileira: r.fileira, coluna: r.ini, modulos: r.fim - r.ini, fases: pentePara(r.fases, nf), sequencia: r.fases.join(""), itens: r.itens, dr: r.dr }); });

    /* o alimentador e o geral */
    var al = pj.alimentador || {}, sA = num(al.secao, 0) || secaoPara(num(pj.geral && pj.geral.In, 0)) || 10, sP = num(al.pe, 0) || (sA <= 16 ? sA : sA <= 35 ? 16 : sA / 2), Ig = geral >= 0 ? num(L[geral].In, 0) : 0, sG = secaoPara(Ig) || sA;
    if (geral >= 0) sistema.split("").forEach(function (x, p) { fio("F", x, sA, "entrada", null, { entrada: 1 }, T(geral, p, "C")); });
    fio("N", "", sA, "entrada", null, { entrada: 1 }, B("N")); fio("PE", "", sP, "entrada", null, { entrada: 1 }, B("PE"));

    /* cada fase, do geral de dispositivo em dispositivo, na ordem do quadro */
    function faseDr(i) { var d = porDr[String(L[i].etiqueta)] || {}, s = String(d.fases || "").split("").filter(function (x) { return PROX[x]; }), n = L[i].polos >= 4 ? 3 : 2;
      if (!s.length) { var c = por[String(arr(d.circuitos)[0])]; s = String(c && c.fases || "A").split("").filter(function (x) { return PROX[x]; }); if (!s.length) s = ["A"]; }
      return { com: n === 3 || s.length < 2, fases: n === 3 ? sistema.split("") : s.slice(0, 2) }; }   /* com = tem polo de neutro (o da esquerda) */
    sistema.split("").forEach(function (x, p) {
      var de = geral >= 0 ? T(geral, p, "B") : { entrada: 1 }, alvos = [];
      function um(i, p) { alvos.push({ i: i, p: p, entra: T(i, p, "C"), segue: T(i, p, "C") }); }
      if (dps[p] != null) um(dps[p], 0);
      drs.forEach(function (i) { var d = faseDr(i), k = d.fases.indexOf(x); if (k >= 0) um(i, k + (d.com ? 1 : 0)); });
      runs.forEach(function (r) { if (r.dr) return; var a = alvoDe(r, x); if (a) alvos.push(a); });
      alvos.sort(function (a, b) { return a.i - b.i || a.p - b.p; }); cadeia(x, de, alvos, geral >= 0 ? sG : sA, "ponte", null);
    });
    /* o DPS: neutro no que sobra depois das fases, e a terra de um para o outro até a barra verde */
    if (dps.length) {
      var cl1 = pj.dps && pj.dps.classe === "I", sD = cl1 ? 16 : 4, nD = dps.length;
      if (nD > nf) fio("N", "", cl1 ? 16 : 6, "dps", null, B("N"), T(dps[nf], 0, "C"));
      dps.forEach(function (i, k) { if (k + 1 < nD) fio("PE", "", sD, "dps", null, T(i, 0, "B"), T(dps[k + 1], 0, "B")); }); fio("PE", "", sD, "dps", null, T(dps[nD - 1], 0, "B"), B("PE"));
    }
    /* cada DR: neutro da barra geral para o de cima, do de baixo para a barra dele; a fase alimenta os trechos do grupo, um depois do outro */
    var barraDe = {};
    drs.forEach(function (i) {
      var id = String(L[i].etiqueta), d = faseDr(i), sR = secaoPara(num(L[i].In, 25)) || 10, meus = runs.filter(function (r) { return String(r.dr) === id; });
      if (d.com) {
        var n1 = 0; meus.forEach(function (r) { r.itens.forEach(function (k) { if (fasesDe(L[k]).length < 2) n1++; }); });
        fio("N", "", sR, "dr", id, B("N"), T(i, 0, "C")); if (n1) { barras.push({ dr: id, item: i, furos: n1 + 1 }); barraDe[id] = "N:" + id; fio("N", "", sR, "dr", id, T(i, 0, "B"), B("N:" + id)); }
      }
      d.fases.forEach(function (x, k) { cadeia(x, T(i, k + (d.com ? 1 : 0), "B"), meus.map(function (r) { return alvoDe(r, x); }).filter(Boolean), sR, "grupo", id); });
      if (!meus.length) av.push(id + ": os circuitos deste DR não couberam no quadro.");
    });
    /* os circuitos */
    L.forEach(function (it, i) {
      if (it.tipo !== "disj" || it.circuito == null || it.circuito === "") return;
      var c = por[String(it.circuito)] || {}, s = num(c.secao, 0) || 2.5, fs = fasesDe(it), id = String(it.circuito), sai = { circuito: id };
      fs.forEach(function (x, p) { fio("F", x, s, "saida", id, T(i, p, "B"), sai); if (fs.length > 1) fios[fios.length - 1].dupla = true; });
      if (fs.length < 2) fio("N", "", s, "saida", id, B(it.dr && barraDe[it.dr] || "N"), sai);
      fio("PE", "", s <= 16 ? s : s <= 35 ? 16 : s / 2, "saida", id, B("PE"), sai);
    });
    if (semFase) av.push("O projeto não informa a fase de todos os circuitos: o pente saiu como se estivessem na sequência.");
    return { fios: fios, pentes: pentes, barrasDR: barras, secaoGeral: sG, fases: nf, avisos: av };
  }

  /* ============================================================ 2. TRAÇAR */
  /* o comprimento da barra pelos furos (kit do catálogo: 63, 77, 133 e 184 mm; passo de 4,4 mm, js/elefotoquadro.js barraNT) */
  function furosDe(L) { var n = Math.max(1, Math.floor((L - 24.5 - 12.9) / 4.4) + 1), o = [], i; for (i = 0; i < n; i++) o.push(-L / 2 + 12 + i * 4.4); o.push(L / 2 - 19, L / 2 - 12.5); return o; }
  function barraPara(n) { var S = [63, 77, 133, 184], i; for (i = 0; i < S.length; i++) if (furosDe(S[i]).length >= n) return S[i]; return 184; }

  /* barra = { N, T: comprimentos (mm), vert, x, y, z: de EleFotoQuadro.barras (meio da barra; a de neutro à esquerda) } */
  function tracar(lig, q, itens, barra) {
    var L = arr(itens), cap = q.cap, zT = q.zd + 26, zF = q.zb - 5, topo = q.bh / 2 - q.t, saida = q.bh / 2 + 4, motivos = [], av = lig.avisos.slice(), fora = [], pres = [], entradas = [], mapa = {};
    function meia(it) { return num(it.dim && it.dim.Ht, 0.08) * 500; }
    function xp(it, p) { var n = Math.max(1, it.polos || 1), W = it.In > 63 && it.dim && it.dim.W ? it.dim.W * 1000 : it.modulos * P17; return (-cap / 2 + it.coluna + it.modulos / 2) * P17 + (p - (n - 1) / 2) * W / n; }
    var alto = q.y.map(function (y, r) { var m = 40; L.forEach(function (it) { if (it.fileira === r && it.tipo !== "reserva") m = Math.max(m, meia(it)); }); return m; });
    function base(r) { return q.y[r] - alto[r]; }
    /* 40,4 = do eixo à boca do borne na malha do dispositivo: no caixa moldada a altura da ficha (86,4 mm) inclui o pé do trilho, e o terminal ficava 3 mm no ar */
    function borne(t) { var it = L[t.i]; return { x: xp(it, t.p), y: q.y[it.fileira] + (t.lado === "C" ? 1 : -1) * (Math.min(meia(it), 40.4) - 5), z: zT, r: it.fileira, c: t.lado === "C" ? 1 : -1 }; }
    function por(f, pts) { var o = [], u = null; pts.forEach(function (p) { if (!u || Math.abs(p[0] - u[0]) + Math.abs(p[1] - u[1]) + Math.abs(p[2] - u[2]) > 0.05) o.push(u = p); }); f.pts = o; f.d = diam(f.secao); fora.push(f); }

    /* ---- as faixas de subir, dos dois lados. As fases por dentro, neutro e terra por fora */
    var saem = lig.fios.filter(function (f) { return f.tipo === "saida"; }), dm = 3.4; saem.forEach(function (f) { dm = Math.max(dm, diam(f.secao)); }); var P = dm + 0.5, ETQ = 12;   /* ETQ: embaixo do borne ficam o terminal e a anilha do circuito */
    var fimTrilho = q.ct + 8, xo = q.bw / 2 - q.t - 1, largo = xo - fimTrilho >= 28, comBarra = largo && lig.barrasDR.length > 0, xi = largo ? fimTrilho + (comBarra ? 14 : 0) : cap * P17 / 2 + 2,   /* a barra de neutro do DR fica à vista, entre o trilho e os fios que sobem */
       nx = Math.max(2, Math.floor((xo - xi) / P)), px = (xo - xi) / nx, nF = Math.max(1, Math.floor(nx * 0.45));
    if (px < 3.4) { motivos.push("faixa"); }
    var baixoBarra = barra.vert && !largo ? barra.z + 22 : 6, zMin = largo ? 27 : Math.max(24, baixoBarra);

    /* ---- as saídas: de que lado cada circuito sobe e em que faixa */
    var R = q.y.length, porLado = {}, S = 1, circ = {};
    saem.forEach(function (f) { if (f.f !== "F") return; var b = borne(f.de), l = b.x < 0 ? -1 : 1, k = l + "|" + b.r; f._b = b; f._l = l; (porLado[k] = porLado[k] || []).push(f); });
    Object.keys(porLado).forEach(function (k) { var a = porLado[k]; a.sort(function (u, v) { return Math.abs(v._b.x) - Math.abs(u._b.x); }); a.forEach(function (f, j) { f._j = j; f._faixa = j % nF; f._sub = Math.floor(j / nF); S = Math.max(S, f._sub + 1); }); });
    /* as camadas da fileira de cima ficam na frente; as de baixo sobem por trás delas */
    var pz = Math.min(P, (zF - zMin) / Math.max(1, R * S - 1 || 1)); if (pz < 3) motivos.push("camada");
    function zLat(r, s) { return Math.min(zF, zMin + ((R - 1 - r) * S + s) * pz); }
    /* a ordem das entradas, da lateral para o meio: o fio mais de fora entra primeiro, senão ele cruzaria os outros lá em cima */
    var ordem = { "-1": [], "1": [] };
    saem.forEach(function (f) { if (f.f !== "F" || circ[f.circuito]) return; circ[f.circuito] = { l: f._l, k: f._faixa * -1000 + f._b.r * 10 + f._sub, r: f._b.r }; ordem[f._l].push(f.circuito); });
    var tot = Object.keys(circ).length, porEnt = 4, lu = q.bw / 2 - q.t - 16; while (Math.ceil(ordem[-1].length / porEnt) + Math.ceil(ordem[1].length / porEnt) + 1 > Math.floor(2 * lu / 26)) porEnt++;
    var gE = Math.ceil(ordem[-1].length / porEnt), gD = Math.ceil(ordem[1].length / porEnt), nG = gE + gD + 1, passoG = nG > 1 ? Math.min(46, 2 * lu / (nG - 1)) : 0, zc = q.D / 2;
    /* a entrada do alimentador fica entre as dos dois lados */
    function xG(g) { return (g - (nG - 1) / 2) * passoG; }
    var xAl = xG(gE), raioG = 10.5; entradas.push({ x: xAl, y: q.bh / 2, z: zc, r: 15, alimentador: true });
    [-1, 1].forEach(function (l) {
      ordem[l].sort(function (a, b) { return circ[a].k - circ[b].k; });
      ordem[l].forEach(function (id, k) { var g = Math.floor(k / porEnt), n = Math.min(porEnt, ordem[l].length - g * porEnt), c = circ[id], ig = l < 0 ? g : nG - 1 - g; c.x0 = xG(ig); c.n = n; c.e = l < 0 ? k % porEnt : n - 1 - k % porEnt; if (k % porEnt === 0) entradas.push({ x: c.x0, y: q.bh / 2, z: zc, r: raioG + (porEnt > 4 ? 2 : 0), circuitos: ordem[l].slice(k, k + porEnt) }); });
    });
    /* o lugar do fio dentro da entrada: fases na frente, neutro no meio, terra atrás */
    function naEntrada(f, k) { var c = circ[f.circuito], m = c.n > 1 ? (c.e - (c.n - 1) / 2) * (13 / (c.n - 1)) : 0; return { x: c.x0 + m + (f.f === "F" ? (k ? 1.8 : -0.6) : f.f === "N" ? 1.6 : -2.2), z: zc + (f.f === "F" ? 5 - (k ? 2 : 0) : f.f === "N" ? 0 : -5) }; }
    var yT = q.y[0] + alto[0], fol = topo - yT;   /* o vão em cima da primeira fileira */
    function deitar(faixa) { return Math.min(topo - 3, yT + fol * 0.42 + faixa * Math.min(P, fol * 0.5 / nx)); }

    /* ---- FASES: borne, corredor entre as fileiras, lateral, entrada */
    var frentePente = zF - (q.zd + 44) >= S * 3.4, vistos = {};
    saem.forEach(function (f) {
      if (f.f !== "F") return; var b = f._b, r = b.r, l = f._l, vao = (r + 1 < R ? base(r) - q.y[r + 1] - alto[r + 1] : base(r) + topo) - ETQ - 3, nMax = 1; Object.keys(porLado).forEach(function (k) { if (+k.split("|")[1] === r) nMax = Math.max(nMax, porLado[k].length); });
      var pg = Math.min(P, Math.max(2.2, (vao - (r + 1 < R && !frentePente ? 13 : 0)) / nMax)), yc = base(r) - ETQ - 3 - f._j * pg, x = l * (xi + (f._faixa + 0.5) * px), z = zLat(r, f._sub), zg = (frentePente ? q.zd + 44 : zT + 3) + f._sub * (frentePente ? Math.min(P, (zF - q.zd - 44) / Math.max(1, S - 1)) : Math.min(P, (zF - zT - 3) / Math.max(1, S - 1))), kF = vistos[f.circuito] ? 1 : 0, e = naEntrada(f, kF), yt = deitar(f._faixa); vistos[f.circuito] = 1;
      por(f, [[b.x, b.y, zT], [b.x, base(r) - 4, zT], [b.x, base(r) - ETQ, zg], [b.x, yc, zg], [x, yc, zg], [x, yc + 14, z], [x, yt, z], [e.x, yt, Math.max(z, e.z)], [e.x, topo - 1, e.z], [e.x, saida, e.z]]);
      f.faixa = { lado: l, x: x, z: z, y0: yc + 14, y1: yt };
    });

    /* ---- as barras: a geral de neutro à esquerda, a de terra à direita e a de cada DR perto dele */
    var fur = {}, bars = [];
    function guardar(id, b) { var F = furosDe(b.L), l = b.vert ? F.slice().reverse() : F; fur[id] = { b: b, livres: l.map(function (t) { return b.vert ? [b.x, b.y + t] : [b.x + t, b.y]; }) }; }
    guardar("N", { L: barra.N, vert: barra.vert, x: -barra.x, y: barra.y, z: barra.z }); guardar("PE", { L: barra.T, vert: barra.vert, x: barra.x, y: barra.y, z: barra.z });
    var pilha = {}, linhaTopo = [], xL = -cap * P17 / 2;
    lig.barrasDR.forEach(function (d) {
      var it = L[d.item], r = it.fileira, C = barraPara(d.furos), l = xp(it, 0) < 0 ? -1 : 1, b;
      if (largo) {   /* em pé, na lateral, ao lado do DR; a segunda da mesma fileira vai para o outro lado */
        if (pilha[l + "|" + r] >= 1 && !(pilha[-l + "|" + r] >= 1)) l = -l; var k = pilha[l + "|" + r] || 0; pilha[l + "|" + r] = k + 1; if (k > 1) motivos.push("barra do DR");
        b = { L: C, vert: 1, x: l * (fimTrilho + 7), y: q.y[r] + (k ? (k % 2 ? -1 : 1) * (C + 2) : 0), z: q.t, l: l };
      } else {   /* caixa justa: deitadas em cima, entre a primeira fileira e as entradas */
        var u = linhaTopo[linhaTopo.length - 1]; if (!u || u.x + C > -xL) linhaTopo.push(u = { x: xL, k: linhaTopo.length }); b = { L: C, vert: 0, x: u.x + C / 2, y: topo - 20 - u.k * 20, z: q.t, l: u.x + C / 2 < 0 ? -1 : 1 }; u.x += C + 5; if (b.y < yT + 22) motivos.push("barra do DR em cima");
      }
      b.dr = d.dr; bars.push(b); guardar("N:" + d.dr, b);
    });
    function furo(id, alto) { var o = fur[id], p = o && (alto ? o.livres.shift() : o.livres.pop()); if (!p) { motivos.push("furo da barra"); p = o ? [o.b.x, o.b.y] : [0, 0]; } return { x: p[0], y: p[1], z: (o ? o.b.z : 0) + 9.8, vert: o && o.b.vert, l: o && o.b.x < 0 ? -1 : 1, topo: o && !o.b.vert && o.b.y > yT }; }

    /* ---- NEUTRO E TERRA dos circuitos: do furo para a faixa de fora, e daí para a entrada do circuito */
    var usado = { "-1": 0, "1": 0 }, nLat = nx - nF; void usado;
    function subir(f, id, k) {
      var e = naEntrada(f, 0), b = fur[id].b, h = furo(id, true), l = h.l;
      if (h.topo) { por(f, [[h.x, h.y, h.z], [h.x, h.y + 7, h.z], [e.x, Math.min(topo - 2, h.y + 9), e.z], [e.x, topo - 1, e.z], [e.x, saida, e.z]]); return; }
      var u = k, fx = u % nLat, cam = Math.floor(u / nLat), daDr = id !== "N" && id !== "PE", x = l * (daDr ? xi + (nF + fx + 0.5) * px : xo - (fx + 0.5) * px), z0 = daDr ? 9 : Math.max(zMin, Math.min(h.z, zF)), pzL = Math.min(P, Math.max(1.2, (zF - z0) / Math.max(1, Math.ceil(b.usos / nLat) - 1 || 1)));
      var z = Math.min(zF, z0 + cam * pzL + (daDr ? (R - 1 - b.r || 0) * 0 : 0)), yt = deitar(nF + fx);
      if (!b.vert) { por(f, [[h.x, h.y, h.z], [h.x, h.y + 8, h.z], [h.x, h.y + 8, z], [x, h.y + 8, z], [x, yt, z], [e.x, yt, e.z], [e.x, topo - 1, e.z], [e.x, saida, e.z]]); }
      else por(f, [[h.x, h.y, h.z], [(h.x + x) / 2, h.y, h.z], [x, h.y + 2, z], [x, yt, z], [e.x, yt, e.z], [e.x, topo - 1, e.z], [e.x, saida, e.z]]);
      f.faixa = { lado: l, x: x, z: z, y0: h.y + 4, y1: yt };
    }
    /* primeiro os furos do alimentador e dos DR, no alto da barra; depois os circuitos */
    var gN = lig.fios.filter(function (f) { return f.f !== "F" && f.tipo !== "saida"; }), reservas = {};
    gN.forEach(function (f) { ["de", "para"].forEach(function (s) { var t = f[s]; if (t && t.barra && fur[t.barra]) reservas[f.tipo + "|" + s + "|" + (f.circuito || "") + "|" + t.barra] = furo(t.barra, f.tipo === "entrada"); }); });
    Object.keys(fur).forEach(function (id) {
      var l = fur[id].b.x < 0 ? -1 : 1, a = saem.filter(function (f) { return f.f !== "F" && f.de.barra === id; }); fur[id].b.usos = a.length;
      a.sort(function (u, v) { return (naEntrada(u, 0).x - naEntrada(v, 0).x) * -l; }); if (l > 0) a.reverse();
      if (l > 0) a.sort(function (u, v) { return naEntrada(v, 0).x - naEntrada(u, 0).x; }); else a.sort(function (u, v) { return naEntrada(u, 0).x - naEntrada(v, 0).x; });
      a.forEach(function (f, k) { subir(f, id, k); });
    });

    /* ---- LIGAÇÕES ENTRE DISPOSITIVOS, por trás dos fios dos circuitos. Cada corredor tem casas (altura × fundo); dois fios só dividem a casa se não se encontram */
    var casas = {}, cheio = 0;
    function casa(cor, xa, xb, d, so) {   /* so = só consulta: devolve null se não couber */
      var a = Math.min(xa, xb) - d - 1, b = Math.max(xa, xb) + d + 1, C = casas[cor] = casas[cor] || [], z, i, ok, passo = Math.max(d, 5) + 0.4;
      for (z = zT - 4 - d / 2; z > q.t + d / 2; z -= passo) { ok = true; for (i = 0; i < C.length; i++) if (Math.abs(C[i].z - z) < (C[i].d + d) / 2 && a < C[i].b && b > C[i].a) { ok = false; break; } if (ok) { if (!so) C.push({ z: z, d: d, a: a, b: b }); return z; } }
      if (so) return null; cheio++; return Math.max(q.t + d / 2, z + passo);
    }
    /* o corredor c fica em cima da fileira c: 0 = o vão de cima; R = embaixo da última */
    function yCor(c, d) { return c < R ? q.y[c] + alto[c] + Math.max(6, d / 2 + 2) : base(R - 1) - Math.max(ETQ, d + 3); }
    function ponte(f, a, b) {
      var d = diam(f.secao), zB = q.t + d / 2 + 0.6, ca = a.c > 0 ? a.r : a.r + 1, cb = b.c > 0 ? b.r : b.r + 1, pts = [[a.x, a.y, a.z]], y = yCor(ca, d), c, z, dz = b.c > 0 ? 5 : 0;
      /* de uma fileira para a outra o fio passa por trás do trilho. No prumo do borne de onde ele sai, se o corredor da chegada tiver lugar; senão, no prumo da chegada */
      if (cb !== ca && casa(cb, a.x, b.x, d, true) != null) {
        z = casa(cb, a.x, b.x, d); pts.push([a.x, y, a.z], [a.x, y, zB], [a.x, yCor(cb, d), zB], [a.x, yCor(cb, d), z], [b.x, yCor(cb, d), z]); y = yCor(cb, d);
      } else {
        z = casa(ca, a.x, b.x, d); pts.push([a.x, y, a.z], [a.x, y, z], [b.x, y, z]);
        if (cb !== ca) { c = yCor(cb, d); pts.push([b.x, y, zB], [b.x, c, zB]); y = c; }
      }
      pts.push([b.x, y, b.z - dz], [b.x, b.y, b.z - dz]); por(f, pts);
    }
    function daBarra(f, h, b, chega) {   /* da barra ao borne (ou do borne à barra) */
      var d = diam(f.secao), c = b.c > 0 ? b.r : b.r + 1, y = yCor(c, d), perto = largo && Math.abs(h.x) < fimTrilho + 12, z, pts;
      if (perto) { z = casa(c, h.l * fimTrilho, b.x, d); pts = [[h.x, h.y, h.z], [h.l * (fimTrilho - 1), h.y, h.z], [h.l * (fimTrilho - 1), y, h.z], [h.l * (fimTrilho - 1), y, z], [b.x, y, z]]; }
      else if (h.topo) { z = casa("t" + c, h.x, b.x, d); var xl = h.l * (xi + (nF - 0.5) * px); pts = [[h.x, h.y, h.z], [h.x, h.y - 8, h.z], [xl, h.y - 8, q.t + d / 2 + 1], [xl, y, q.t + d / 2 + 1], [b.x, y, q.t + d / 2 + 1]]; void z; }
      else { z = Math.min(zF, zT + 8 + S * P); pts = h.vert ? [[h.x, h.y, h.z], [h.l * (xo - 3), h.y, z], [h.l * (xo - 3), y, z], [b.x, y, z]] : [[h.x, h.y, h.z], [h.x, h.y + 8, h.z], [h.x, h.y + 8, z], [h.l * (xo - 3), h.y + 8, z], [h.l * (xo - 3), y, z], [b.x, y, z]]; }
      pts.push([b.x, y, b.z], [b.x, b.y, b.z]); por(f, chega ? pts : pts.reverse());
    }
    lig.fios.forEach(function (f) {
      if (f.tipo === "saida") return; var d = diam(f.secao), h, b, e;
      if (f.tipo === "entrada") {
        if (f.f === "F" && f.para.i != null) { b = borne(f.para); e = [xAl + (f.para.p - 1) * d * 0.95, zc + 4]; por(f, [[e[0], saida, e[1]], [e[0], topo - 2, e[1]], [b.x, Math.max(yT + 5, topo - 9), Math.max(zT, e[1])], [b.x, b.y + 8, zT], [b.x, b.y, zT]]); return; }
        h = reservas["entrada|para||" + f.para.barra]; e = [xAl + (f.f === "N" ? -1 : 1) * d * 0.6, zc - 7]; var xf = h.l * (h.vert ? xo - d / 2 : xo - d / 2), y2 = topo - d / 2 - 1;
        por(f, h.vert ? [[e[0], saida, e[1]], [e[0], y2, e[1]], [xf, y2, zF - 1], [xf, h.y + 6, zF - 1], [h.x - h.l * 2, h.y, h.z]] : [[e[0], saida, e[1]], [e[0], y2, e[1]], [xf, y2, zF - 1], [xf, h.y + 9, zF - 1], [h.x, h.y + 9, h.z], [h.x, h.y, h.z]]); return;
      }
      if (f.de.i != null && f.para.i != null) { ponte(f, borne(f.de), borne(f.para)); return; }
      if (f.de.barra) daBarra(f, reservas[f.tipo + "|de|" + (f.circuito || "") + "|" + f.de.barra], borne(f.para), true);
      else if (f.para.barra) daBarra(f, reservas[f.tipo + "|para|" + (f.circuito || "") + "|" + f.para.barra], borne(f.de), false);
    });

    /* ---- a etiqueta do circuito embaixo de cada disjuntor, e as presilhas dos feixes nas laterais */
    var etq = L.filter(function (it) { return it.tipo === "disj" && it.circuito != null && it.circuito !== ""; }).map(function (it) { return { x: (-cap / 2 + it.coluna + it.modulos / 2) * P17, y: q.y[it.fileira] - alto[it.fileira] - 4.4, z: zF + 2, w: it.modulos * P17 - 3, h: 8 - 1.8, t: String(it.circuito).replace(/^C(?=\d)/, ""), circuito: String(it.circuito) }; });
    [-1, 1].forEach(function (l) {
      var F = fora.filter(function (f) { return f.faixa && f.faixa.lado === l; }); if (!F.length) return;
      q.y.forEach(function (y) {
        var N = F.filter(function (f) { return f.faixa.y0 < y - 4 && f.faixa.y1 > y + 4; }), a = [9e9, 9e9, -9e9, -9e9]; if (N.length < 3) return;
        N.forEach(function (f) { a = [Math.min(a[0], f.faixa.x - f.d / 2), Math.min(a[1], f.faixa.z - f.d / 2), Math.max(a[2], f.faixa.x + f.d / 2), Math.max(a[3], f.faixa.z + f.d / 2)]; }); pres.push({ y: y, x0: a[0], z0: a[1], x1: a[2], z1: a[3], n: N.length });
      });
    });
    void mapa; void usado; void tot; if (cheio > 1) motivos.push("corredor");
    if (motivos.some(function (m) { return m !== "corredor"; })) av.push("A fiação deste quadro fica apertada: prefira um quadro com mais espaço nas laterais.");
    return { fios: fora, pentes: lig.pentes, barrasDR: bars, etiquetas: etq, entradas: entradas, presilhas: pres, apertado: motivos.length ? motivos : null, avisos: av, secaoGeral: lig.secaoGeral, zT: zT };
  }
  /* ============================================================ AS PONTAS: terminal tubular e anilha em toda ponta de fio que entra em borne ou barra (pedido 255)
   * → [{ fio, pos (pontos do fio a partir da ponta), dentro, secao, texto }]. O texto é o número do circuito (com a fase, no circuito de duas fases, senão os dois fios vermelhos ficariam iguais); no alimentador e nas ligações, a fase (A, B, C), N ou T */
  function pontas(r) {
    var o = []; r.fios.forEach(function (f) {
      var c = curvar(f.pts, raioDe(f), 2), t = f.tipo === "saida" ? String(f.circuito).replace(/^C(?=\d)/, "") + (f.f === "F" && f.dupla ? f.fase : "") : f.tipo === "dr" ? "N" + String(f.circuito).replace(/\D/g, "") : f.f === "F" ? f.fase : f.f === "N" ? "N" : "T";
      if (f.tipo !== "entrada") o.push({ fio: f, pos: c, dentro: f.tipo === "saida" && f.f !== "F" ? 4 : 5, secao: f.secao, texto: t });
      if (f.tipo !== "saida") o.push({ fio: f, pos: c.slice().reverse(), dentro: 5, secao: f.secao, texto: t });
    }); return o;
  }
  /* o que se compra para as pontas: { terminais: [{ secao, cor, codigo, n }], anilhas: [{ codigo, n (caracteres) }], semFicha } — é contagem, não preço: a composição SINAPI
     de disjuntor, DR e DPS já traz terminal, e somar os dois cobraria duas vezes */
  function lista(r) {
    var T = dep("EleTerminais", "./eleterminais.js"), t = {}, a = {}, sem = 0; if (!T) return null;
    pontas(r).forEach(function (p) {
      var x = T.tubular(p.secao), y = T.anilha(p.fio.d); if (x) (t[x.secao] = t[x.secao] || { secao: x.secao, cor: x.cor, codigo: x.codigo, n: 0 }).n++; else sem++;
      if (y) (a[y.codigo] = a[y.codigo] || { codigo: y.codigo, ordem: y.max, n: 0 }).n += String(p.texto).length; else sem++;
    });
    function ord(o, k) { return Object.keys(o).map(function (z) { return o[z]; }).sort(function (u, v) { return u[k] - v[k]; }); }
    return { terminais: ord(t, "secao"), anilhas: ord(a, "ordem"), semFicha: sem };
  }
  function raioDe(f) { return f.tipo === "saida" ? 10 : Math.max(6, f.d * 1.5); }
  /* o pedaço do caminho entre s0 e s1 (mm a partir do começo) */
  function trecho(P, s0, s1) {
    var o = [], s = 0, i; for (i = 1; i < P.length; i++) {
      var a = P[i - 1], b = P[i], l = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2) + Math.pow(b[2] - a[2], 2)); if (l < 1e-6) continue;
      function em(t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
      if (!o.length && s0 >= s && s0 <= s + l) o.push(em((s0 - s) / l)); else if (o.length && s < s1 && s > s0) o.push(a);
      if (o.length && s1 <= s + l) { o.push(em((s1 - s) / l)); return o; } s += l;
    } if (o.length) o.push(P[P.length - 1]); return o;
  }
  /* TUDO EM MALHA, uma por material: → [{ material, nome, v, f, simples: { v, f } }] (metros, mesmo sistema). simples = de longe */
  var MAT_FIO = { F: "isolação vermelha", N: "isolação azul", PE: "isolação verde" };
  /* o = { anilha: "cores" } → a anilha no código de cores do algarismo; sem isso, amarela com o número preto */
  function malhas(r, o) {
    var M = {}, ordem = [], T = dep("EleTerminais", "./eleterminais.js"), H = dep("HidPecaFoto", "./hidpecafoto.js"), D = dep("EleFotoDin", "./elefotodin.js"), tx = [];
    function m(mat, nome) { var k = mat + "|" + nome; if (!M[k]) { M[k] = { material: mat, nome: nome, v: [], f: [], simples: { v: [], f: [] } }; ordem.push(k); } return M[k]; }
    function soma(g, t) { var n = g.v.length / 3, i; for (i = 0; i < t.v.length; i++) g.v.push(t.v[i]); for (i = 0; i < t.f.length; i++) g.f.push(t.f[i] + n); }
    /* tubo com as duas pontas fechadas (luva, anilha) */
    function luva(P, d, n) {
      var t = tubo(P, d, n, 1, 0.1), k = t.v.length / 3, i, a; [0, k - n].forEach(function (i0, s) { a = [0, 0, 0]; for (i = 0; i < n * 3; i++) a[i % 3] += t.v[i0 * 3 + i] / n; t.v.push(a[0], a[1], a[2]); var c = t.v.length / 3 - 1; for (i = 0; i < n; i++) if (s) t.f.push(c, i0 + i, i0 + (i + 1) % n); else t.f.push(c, i0 + (i + 1) % n, i0 + i); }); return t;
    }
    r.fios.forEach(function (f) { var g = m(MAT_FIO[f.f], f.f === "F" ? "Fios de fase" : f.f === "N" ? "Fios de neutro" : "Fios de terra"), ra = raioDe(f); soma(g, tubo(f.pts, f.d, f.d > 6 ? 8 : 6, f.tipo === "saida" ? 3 : 2, ra)); soma(g.simples, tubo(f.pts, f.d, 3, 1, ra)); });
    pontas(r).forEach(function (p) {
      var t = T && T.tubular ? T.tubular(p.secao) : null, D1 = Math.max(p.fio.d + 0.9, t ? t.D : 0), l = t ? t.luva : 6 + p.fio.d * 0.6, s = p.dentro + 0.2, A = T && T.anilha(p.fio.d) || { l: 6, D: p.fio.d + 1.8 }, i, x = String(p.texto).split("");
      soma(m(t ? t.material : "isolação azul", "Terminais tubulares"), luva(trecho(p.pos, s, s + l), D1, 8)); s += l + 0.4;
      if (!x.length) return; var P0 = trecho(p.pos, s, s + 0.1), P1 = trecho(p.pos, s + A.l * x.length - 0.1, s + A.l * x.length); if (P0.length < 2 || P1.length < 2) return;
      var dx = P1[1][0] - P0[0][0], dy = P1[1][1] - P0[0][1], volta = Math.abs(dy) >= Math.abs(dx) ? dy > 0 : dx < 0; if (volta) x.reverse();   /* lê-se de cima para baixo, ou da esquerda para a direita */
      for (i = 0; i < x.length; i++) {
        var q = trecho(p.pos, s + i * A.l + 0.1, s + (i + 1) * A.l - 0.1), c = q[Math.floor(q.length / 2)]; if (q.length < 2) continue; if (q.length === 2) c = [0, 1, 2].map(function (k) { return (q[0][k] + q[1][k]) / 2; });
        var K = T ? T.corDe(x[i], o && o.anilha === "cores") : { material: "anilha amarela", letra: "borracha preta" }; soma(m(K.material, "Anilhas dos circuitos"), luva(q, A.D, 8)); if (D && H) tx.push([x[i], c, A.D / 2 + 0.12, A.l, K.letra]);
      }
    });
    ["borracha preta", "isolação branca"].forEach(function (mt) { var tm = tx.filter(function (t) { return t[4] === mt; }); if (!tm.length) return; var b = H.Bruta(); tm.forEach(function (t) { D.texto(b, t[0], 0, 0, Math.min(2.5, t[3] * 0.82), function (u, v) { return [t[1][0] + u, t[1][1] + v, t[1][2] + t[2]]; }, { alinha: "centro", peso: 0.17 }); }); var g = m(mt, "Números das anilhas"); b.v.forEach(function (p) { g.v.push(p[0] / 1000, p[1] / 1000, p[2] / 1000); }); b.f.forEach(function (t) { g.f.push(t[0], t[1], t[2]); }); });
    /* as presilhas de nylon dos feixes e a bucha de cada entrada */
    r.presilhas.forEach(function (p) { var e = 0.6, a = p.x0 - e, b = p.x1 + e, c = p.z0 - e, d = p.z1 + e, y = p.y; soma(m("plástico branco", "Presilhas"), tubo([[a, y, (c + d) / 2], [a, y, d], [b, y, d], [b, y, c], [a, y, c], [a, y, (c + d) / 2]], 2.2, 4, 1, 2)); });
    return ordem.map(function (k) { return M[k]; });
  }
  function calcular(q, itens, projeto, barra) { return tracar(ligar(itens, projeto), q, itens, barra); }

  /* ============================================================ A MALHA DE UM FIO: os cantos viram curva e o tubo acompanha */
  function curvar(pts, r, n) {
    var o = [pts[0]], i, j; function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function tam(a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]); }
    for (i = 1; i < pts.length - 1; i++) {
      var p = pts[i], a = sub(pts[i - 1], p), b = sub(pts[i + 1], p), la = tam(a), lb = tam(b), d = Math.min(r, la * 0.48, lb * 0.48); if (!(d > 0.05)) { continue; }
      var A = [p[0] + a[0] / la * d, p[1] + a[1] / la * d, p[2] + a[2] / la * d], B = [p[0] + b[0] / lb * d, p[1] + b[1] / lb * d, p[2] + b[2] / lb * d];
      for (j = 0; j <= n; j++) { var t = j / n, u = 1 - t; o.push([0, 1, 2].map(function (k) { return u * u * A[k] + 2 * u * t * p[k] + t * t * B[k]; })); }
    }
    o.push(pts[pts.length - 1]); return o;
  }
  function tubo(pts, d, lados, passos, raio) {
    var P = curvar(pts, raio || Math.max(5, d * 1.6), passos || 2), n = lados || 6, v = [], f = [], i, k, up = null, r = d / 2;
    function norm(a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
    function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    for (i = 0; i < P.length; i++) {
      var a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], t = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
      if (!up) up = Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      var e = norm(cruz(t, up)), g = cruz(e, t); up = g;   /* o quadro de eixos segue o anterior: sem isto o tubo torce no canto */
      for (k = 0; k < n; k++) { var w = 2 * Math.PI * k / n, c = Math.cos(w) * r, s = Math.sin(w) * r; v.push((P[i][0] + e[0] * c + g[0] * s) / 1000, (P[i][1] + e[1] * c + g[1] * s) / 1000, (P[i][2] + e[2] * c + g[2] * s) / 1000); }
      if (i) for (k = 0; k < n; k++) { var q0 = (i - 1) * n + k, q1 = (i - 1) * n + (k + 1) % n; f.push(q0, q0 + n, q1, q1, q0 + n, q1 + n); }
    }
    return { v: v, f: f };
  }

  var EleQuadroFios = { VERSAO: 1, ligar: ligar, tracar: tracar, calcular: calcular, tubo: tubo, curvar: curvar, pontas: pontas, lista: lista, trecho: trecho, malhas: malhas, pentePara: pentePara, secaoPara: secaoPara, furosDe: furosDe, barraPara: barraPara };
  global.EleQuadroFios = EleQuadroFios;
  if (typeof module !== "undefined" && module.exports) module.exports = EleQuadroFios;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
