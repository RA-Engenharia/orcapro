/* =====================================================================
 * infdren.js — HIDROLOGIA DA DRENAGEM URBANA (INF-6, NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testavel.
 *
 * O QUE FAZ: bacias de contribuicao (da superficie, pelos exutorios, ou informadas), coeficiente de escoamento C ponderado por uso, tempo de concentracao tc (metodo das velocidades),
 * METODO RACIONAL (bacias pequenas) e HIDROGRAMA SCS/TR-55 (bacias maiores: excesso de chuva por CN convoluido com o hidrograma unitario triangular do NRCS).
 *
 * FONTES LIDAS (documento e pagina impressa; detalhes em js/infdrentabelas.js e dados-fonte/infra/normas/drenagem-fontes.json):
 *   Racional  Q = C i A / 360 (Q m3/s, i mm/h, A ha): HEC-22 4a ed., eq. 4.1, p. 23. Equivalente do IPR-724 (eq. 6.04 p. 281): Q = 2,78e-7 C i A (A em m2, Q em m3/s).
 *             C ponderado por area: HEC-22 eq. 4.2, p. 26. Limite de area: HDS-2 via HEC-22 p. 25 (< 80 ha). tc minimo urbano 10 min e coeficiente de distribuicao n = A^-0,15 (A > 1 ha): IPR-724 p. 297-298.
 *   tc        Metodo das velocidades (soma dos tempos de cada trecho de escoamento): TR-55 eq. 3-1 e 3-2 (p. 3-1); laminar (kinematic wave) eq. 3-3, p. 3-3 (L < 300 ft); concentrado, HEC-22 eq. 4.4 e Tabela 4.3 (p. 27-28), figura 3-1 do TR-55 (p. 3-3);
 *             em canal/tubo Manning (TR-55 eq. 3-4; HEC-22 eq. 4.5-4.6, p. 29-30). HEC-22 eq. 4.3 (p. 27) e a forma SI da eq. 3-3: tt = 5,5 (n L)^0,8 / (P2^0,5 S^0,4) (min; L m; P2 mm).
 *             KIRPICH e outras formulas empiricas NAO tem fonte lida: nao ha aqui (a escolha do metodo e declarada no resultado).
 *   SCS       Q = (P - 0,2 S)^2 / (P + 0,8 S), S = 25400/CN - 254 (mm): TR-55 eq. 2-1 a 2-4, p. 2-1. Hidrograma unitario triangular: HEC-22 eq. 4.8 a 4.10, p. 33-34: base = 8/3 tp, tp = 2/3 tc,
 *             fator de pico 484. A constante SI impressa (Ku) nao reproduz o Exemplo 4.4 do proprio manual; aqui a constante sai da CONSERVACAO DO VOLUME (area do triangulo = 1 mm sobre a bacia):
 *             qp = 0,75 A(m2) 1e-3 / tp(s)  ->  qp = 0,208333 A(km2) Q(mm) / tp(h)  (confere com os 7,1 m3/s do Exemplo 4.4).
 * ENTRADAS SEM FONTE LIDA (o motor recusa/pendencia): a equacao IDF da cidade, o tempo de retorno, os coeficientes C e CN de cada uso (padroes editaveis em js/infdrentabelas.js e js/infaguatabelas.js).
 *
 * UNIDADES: m, s, mm, mm/h, ha, km2, min. O eixo vertical do modelo e y; a planta e (x, z).
 * ===================================================================== */
(function (global) {
  "use strict";
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function SU() { return global.InfSuperficie || (typeof require === "function" ? (function () { try { return require("./infsuperficie.js"); } catch (e) { return null; } })() : null); }

  /* ---------------------------------------------------------------- chuva (IDF informada) */
  /* i (mm/h) = K Tr^a / (t + b)^c, t em min. Parametros SEMPRE informados com a fonte (mesma forma do js/infagua.js). */
  function intensidade(idf, Tr, tMin) {
    var K = num(idf && idf.K, NaN), a = num(idf && idf.a, NaN), b = num(idf && idf.b, NaN), c = num(idf && idf.c, NaN);
    if (!fin(K) || !fin(a) || !fin(b) || !fin(c) || !(Tr > 0) || !(tMin + b > 0)) return NaN;
    return K * Math.pow(Tr, a) / Math.pow(tMin + b, c);
  }
  function pendenciasChuva(idf, Tr) {
    var p = [];
    if (!idf || !fin(num(idf.K, NaN)) || !fin(num(idf.a, NaN)) || !fin(num(idf.b, NaN)) || !fin(num(idf.c, NaN))) p.push("pendente: informe a IDF da cidade com a fonte (K, a, b, c; ex.: Atlas Pluviometrico do SGB/CPRM, estudo local ou concessionaria).");
    else if (!idf.fonte || !String(idf.fonte).trim()) p.push("Informar a FONTE da equacao IDF (cidade, autor, ano).");
    if (!(num(Tr, 0) > 0)) p.push("pendente: informe o tempo de retorno (Tr) do projeto, em anos, com a fonte.");
    return p;
  }

  /* ---------------------------------------------------------------- coeficiente C e CN ponderados (por area) */
  /* usos = [{ id, nome, area (qualquer unidade, so a proporcao importa), C, CN }] -> { area, C, CN, falta:[ids sem C] } ; HEC-22 eq. 4.2 */
  function ponderar(usos) {
    var A = 0, sC = 0, sN = 0, falta = [], faltaCN = [], aC = 0, aN = 0;
    arr(usos).forEach(function (u) {
      var a = num(u.area, 0); if (!(a > 0)) return; A += a;
      if (fin(num(u.C, NaN))) { sC += a * Number(u.C); aC += a; } else falta.push(u.id || u.nome);
      if (fin(num(u.CN, NaN))) { sN += a * Number(u.CN); aN += a; } else faltaCN.push(u.id || u.nome);
    });
    return { area: A, C: aC > 0 && !falta.length ? sC / aC : null, CN: aN > 0 && !faltaCN.length ? sN / aN : null, faltaC: falta, faltaCN: faltaCN };
  }

  /* ---------------------------------------------------------------- tempo de concentracao: metodo das velocidades */
  /* laminar: HEC-22 eq. 4.3 / TR-55 eq. 3-3 em SI: tt (min) = 5,5 (n L)^0,8 / (P2^0,5 S^0,4); L em m, P2 = chuva de 2 anos e 24 h em mm, S em m/m. Valida para L < 91,44 m (300 ft). */
  var K_LAMINAR = 5.5;
  function tLaminar(n, L, P2mm, S) {
    if (!(n > 0 && L > 0 && P2mm > 0 && S > 0)) return NaN;
    return K_LAMINAR * Math.pow(n * L, 0.8) / (Math.sqrt(P2mm) * Math.pow(S, 0.4));
  }
  /* concentrado: V = k raiz(S%) (m/s), HEC-22 eq. 4.4, p. 27 (SI: Ku = 1,0), k da Tabela 4.3, p. 28 (nao pavimentado 0,491; pavimentado 0,619; gramado em vala 0,457 ...).
     Confere com o TR-55 figura 3-1, p. 3-3: V = 16,1345 s^0,5 ft/s (s em ft/ft) = 0,4918 raiz(S%) m/s (nao pavimentado) e 20,3282 s^0,5 = 0,6196 raiz(S%) (pavimentado). */
  var K_CONC = { naoPavimentado: 0.4918, pavimentado: 0.6196 };
  function velConcentrado(S, k) { return (k === true ? K_CONC.pavimentado : (fin(k) ? k : K_CONC.naoPavimentado)) * Math.sqrt(S * 100); }
  function tConcentrado(L, S, k) { var V = velConcentrado(S, k); return V > 0 ? L / V / 60 : NaN; }
  /* canal/tubo: tt = L / (60 V) (HEC-22 eq. 4.6) */
  function tTrecho(L, V) { return V > 0 ? L / (60 * V) : NaN; }
  /* segmentos = [{ tipo: "laminar"|"concentrado"|"canal"|"fixo", L, n, S, P2, pav, V, min }] -> { tcMin, partes:[{tipo,min}], avisos, pendencias } */
  function tempoConcentracao(segmentos, opc) {
    opc = opc || {}; var partes = [], tot = 0, av = [], pend = [];
    arr(segmentos).forEach(function (s, i) {
      var m = NaN, rot = "Segmento " + (i + 1) + " (" + s.tipo + ")";
      if (s.tipo === "laminar") {
        m = tLaminar(num(s.n, NaN), num(s.L, NaN), num(s.P2, NaN), num(s.S, NaN));
        if (!fin(m)) pend.push(rot + ": informar n (TR-55 tabela 3-1), comprimento, declividade e a chuva de 2 anos/24 h (P2).");
        if (num(s.L, 0) > 91.44) av.push(rot + ": comprimento laminar " + s.L + " m acima de 91,44 m (300 ft): a equacao 3-3 do TR-55 vale para menos de 300 ft; passar o excedente para escoamento concentrado.");
      } else if (s.tipo === "concentrado") { m = tConcentrado(num(s.L, NaN), num(s.S, NaN), fin(num(s.k, NaN)) ? Number(s.k) : !!s.pav); if (!fin(m)) pend.push(rot + ": informar comprimento e declividade."); }
      else if (s.tipo === "canal") { m = tTrecho(num(s.L, NaN), num(s.V, NaN)); if (!fin(m)) pend.push(rot + ": informar comprimento e velocidade."); }
      else if (s.tipo === "fixo") { m = num(s.min, NaN); if (!fin(m)) pend.push(rot + ": informar o tempo (min)."); }
      if (fin(m)) { partes.push({ tipo: s.tipo, min: m }); tot += m; }
    });
    var tcMin = num(opc.tcMin, null), tc = tot;
    if (tcMin != null && tot < tcMin) { av.push("tc calculado " + tot.toFixed(2) + " min abaixo do minimo adotado (" + tcMin + " min): usado o minimo."); tc = tcMin; }
    return { tcMin: tc, tcCalculado: tot, partes: partes, avisos: av, pendencias: pend, metodo: "metodo das velocidades (TR-55 cap. 3; HEC-22 4.2.2.3)" };
  }

  /* ---------------------------------------------------------------- METODO RACIONAL */
  /* b = { id, areaHa, C, tc (min) }; ctx = { idf, Tr, tcMin (min), areaMaxHa, distribuicao (bool; IPR-724: n = A^-0,15 se A > 1 ha) }
     -> { Q (m3/s), i (mm/h), tc, C, areaHa, n, avisos, pendencias, ok, metodo } */
  function racional(b, ctx) {
    ctx = ctx || {}; var av = [], pend = pendenciasChuva(ctx.idf, ctx.Tr), A = num(b.areaHa, NaN), C = num(b.C, NaN), tc = num(b.tc, NaN), lim = num(ctx.areaMaxHa, null);
    if (!(A > 0)) pend.push("Bacia " + (b.id || "") + " sem area."); if (!fin(C)) pend.push("Bacia " + (b.id || "") + " sem coeficiente de escoamento C (padroes com fonte em js/infdrentabelas.js).");
    if (!fin(tc)) pend.push("Bacia " + (b.id || "") + " sem tempo de concentracao.");
    if (pend.length) return { ok: false, motivo: pend[0], pendencias: pend, avisos: av };
    var tcMin = num(ctx.tcMin, null); if (tcMin != null && tc < tcMin) { av.push("Bacia " + (b.id || "") + ": tc " + tc.toFixed(1) + " min abaixo do minimo adotado (" + tcMin + " min): usado o minimo."); tc = tcMin; }
    var i = intensidade(ctx.idf, Number(ctx.Tr), tc); if (!fin(i)) return { ok: false, motivo: "IDF invalida para tc = " + tc + " min.", pendencias: ["IDF invalida"], avisos: av };
    if (lim != null && A > lim) av.push("Bacia " + (b.id || "") + ": " + A.toFixed(1) + " ha acima do limite do metodo racional (" + lim + " ha, HEC-22 p. 25): use o hidrograma SCS/TR-55.");
    var n = 1; if (ctx.distribuicao && A > 1) n = Math.pow(A, -0.15);
    return { ok: true, Q: n * C * i * A / 360, i: i, tc: tc, C: C, areaHa: A, n: n, avisos: av, pendencias: [], metodo: "racional: Q = C i A / 360" + (ctx.distribuicao ? " x coef. de distribuicao n = A^-0,15 (IPR-724 p. 297)" : "") };
  }

  /* ---------------------------------------------------------------- SCS / TR-55 */
  function scsS(cn) { return 25400 / cn - 254; }
  /* escoamento acumulado (mm) para a chuva acumulada P (mm): TR-55 eq. 2-1 a 2-3 com Ia = lambda S (lambda = 0,2 por padrao: eq. 2-2) */
  function scsQ(P, cn, lambda) { var S = scsS(cn), Ia = (lambda == null ? 0.2 : lambda) * S; if (P <= Ia) return 0; return (P - Ia) * (P - Ia) / (P - Ia + S); }
  /* hidrograma unitario triangular (m3/s por mm de excesso), amostrado a cada dt (s), normalizado para ter EXATAMENTE 1 mm de volume.
     tp = 2/3 tc, base = 8/3 tp (HEC-22 p. 33-34). prf = fator de pico (484 padrao; 300 a 600 conforme HEC-22 p. 34). */
  function hidrogramaUnitario(areaKm2, tcMin, dtS, prf) {
    var tpS = tcMin * 60 * 2 / 3, f = (prf == null ? 484 : prf) / 484;
    /* prf = 484: area do triangulo = 1 mm => qp = 0,75 V / tp (base 8/3 tp). Outro fator de pico muda a BASE (o volume fica 1 mm): tb = 2 V / qp. */
    var Vol = areaKm2 * 1e6 * 1e-3, qpF = 0.75 * Vol / tpS * f;
    var tb = 2 * Vol / qpF, u = [], t, k = 0, soma = 0;
    for (t = 0; t <= tb + 1e-9; t += dtS, k++) { var q = t <= tpS ? qpF * t / tpS : qpF * (tb - t) / (tb - tpS); u.push(Math.max(0, q)); soma += Math.max(0, q) * dtS; }
    if (!(soma > 0)) return { u: [0], qp: qpF, tp: tpS, tb: tb };
    var esc = Vol / soma; u = u.map(function (v) { return v * esc; });
    return { u: u, qp: qpF, tp: tpS, tb: tb, base: u.length };
  }
  /* hidrograma da bacia: chuva (mm/h por bloco de passoS s) -> excesso por CN -> convolucao. b = { areaHa, CN, tc (min) }; chuva = { mmh:[], passoS }.
     -> { ok, t:[s], q:[m3/s], pico, tPico, volume (m3), excessoMm, chuvaMm, avisos } */
  function hidrogramaSCS(b, chuva, opc) {
    opc = opc || {}; var av = [], A = num(b.areaHa, NaN), CN = num(b.CN, NaN), tc = num(b.tc, NaN);
    if (!(A > 0) || !(CN > 0 && CN <= 100) || !(tc > 0)) return { ok: false, motivo: "Bacia sem area, CN ou tc.", avisos: av };
    if (!chuva || !arr(chuva.mmh).length || !(chuva.passoS > 0)) return { ok: false, motivo: "Chuva de projeto ausente.", avisos: av };
    var dt = chuva.passoS, areaKm2 = A / 100, tpS = tc * 60 * 2 / 3;
    if (dt > tpS / 3 + 1e-9) av.push("Passo da chuva (" + (dt / 60).toFixed(1) + " min) maior que 1/3 do tempo de pico (" + (tpS / 60).toFixed(1) + " min): o pico do hidrograma fica amortecido; reduzir o passo.");
    var P = 0, Pac = [0], Qac = [0], k, exc = [];
    for (k = 0; k < chuva.mmh.length; k++) { P += chuva.mmh[k] * dt / 3600; Pac.push(P); Qac.push(scsQ(P, CN, opc.lambda)); }
    for (k = 0; k < chuva.mmh.length; k++) exc.push(Qac[k + 1] - Qac[k]);
    var U = hidrogramaUnitario(areaKm2, tc, dt, opc.prf), n = exc.length + U.u.length, q = new Array(n), j;
    for (k = 0; k < n; k++) q[k] = 0;
    /* a resposta a um bloco de excesso e (m3/s por mm) amostrada no instante k dt: resposta ao pulso de duracao dt = media do HU instantaneo; aqui o HU amostrado e normalizado a 1 mm, o que conserva o volume */
    for (k = 0; k < exc.length; k++) { if (!(exc[k] > 0)) continue; for (j = 0; j < U.u.length; j++) q[k + j] += exc[k] * U.u[j]; }
    var pico = 0, tp2 = 0, vol = 0; for (k = 0; k < n; k++) { vol += q[k] * dt; if (q[k] > pico) { pico = q[k]; tp2 = k * dt; } }
    var t = []; for (k = 0; k < n; k++) t.push(k * dt);
    return { ok: true, t: t, q: q, pico: pico, tPico: tp2, volume: vol, excessoMm: Qac[Qac.length - 1], chuvaMm: P, areaHa: A, CN: CN, tc: tc, tpMin: tpS / 60, picoUnitario: U.qp, avisos: av,
      metodo: "SCS/TR-55: Q = (P - 0,2S)^2/(P + 0,8S), S = 25400/CN - 254 (TR-55 p. 2-1); HU triangular tp = 2/3 tc, base 8/3 tp, fator de pico 484 (HEC-22 p. 33-34)" };
  }
  /* escolha do metodo pelo limite de area (entrada com fonte) */
  function metodoPara(areaHa, limiteHa) { return areaHa <= (limiteHa == null ? 80 : limiteHa) ? "racional" : "scs"; }

  /* ---------------------------------------------------------------- BACIAS A PARTIR DA SUPERFICIE */
  function areaTri(P, t) { var a = P[t[0]], b = P[t[1]], c = P[t[2]]; return Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2; }
  function dentroPol(P, x, z) { var d = false, a, b; for (a = 0, b = P.length - 1; a < P.length; b = a++) if (((P[a][1] > z) !== (P[b][1] > z)) && (x < (P[b][0] - P[a][0]) * (z - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0])) d = !d; return d; }
  /* exutorios = [{ id, x, z }] (bocas de lobo, PVs ou pontos escolhidos). Cada triangulo e da MENOR bacia que o contem (as bacias se aninham pelo caminho da agua).
     usos = [{ id, nome, C, CN, poligono:[[x,z]] }] (o que nao cai em nenhum poligono e `restante`: { id, nome, C, CN }).
     -> { bacias:[{ id, exutorio:[x,z,y], areaM2 (propria), areaTotalM2 (com as de montante), triangulos:[k], usos:[{id,area}], C, CN, centro:[x,z], montante:[ids] }], area total, avisos } */
  function baciasDaSuperficie(S, exutorios, usos, restante) {
    var I = SU(), av = [], res = { bacias: [], avisos: av };
    if (!I || !S || !S.ok) { av.push("Sem superficie do terreno: desenhe as bacias ou informe as areas."); return res; }
    var br = arr(exutorios).map(function (e) { var b = I.bacia(S, e.x, e.z); return { id: String(e.id), e: e, b: b, set: null }; });
    br.forEach(function (o) { o.set = {}; o.b.triangulos.forEach(function (k) { o.set[k] = 1; }); o.n = o.b.triangulos.length; });
    var ord = br.slice().sort(function (a, b) { return a.n - b.n; }), dono = {};
    ord.forEach(function (o) { o.b.triangulos.forEach(function (k) { if (dono[k] == null) dono[k] = o.id; }); });
    var porId = {}; br.forEach(function (o) { porId[o.id] = { id: o.id, exutorio: o.b.exutorio, areaM2: 0, areaTotalM2: o.b.area, triangulos: [], usos: {}, montante: [], _cx: 0, _cz: 0 }; });
    S.T.forEach(function (t, k) {
      var id = dono[k]; if (id == null) return; var B = porId[id], a = areaTri(S.P, t), cx = (S.P[t[0]][0] + S.P[t[1]][0] + S.P[t[2]][0]) / 3, cz = (S.P[t[0]][1] + S.P[t[1]][1] + S.P[t[2]][1]) / 3;
      B.areaM2 += a; B.triangulos.push(k); B._cx += cx * a; B._cz += cz * a;
      var uso = null; arr(usos).forEach(function (u) { if (!uso && arr(u.poligono).length >= 3 && dentroPol(u.poligono, cx, cz)) uso = u; });
      var uid = uso ? (uso.id || uso.nome) : (restante ? (restante.id || "restante") : "sem-uso"); B.usos[uid] = (B.usos[uid] || 0) + a;
    });
    /* p esta ANINHADA em o (a bacia de p cabe inteira na de o) => p fica a montante de o */
    ord.forEach(function (o) { br.forEach(function (p) { if (p.id !== o.id && p.n < o.n && p.n > 0 && p.b.triangulos.every(function (k) { return o.set[k] === 1; })) porId[o.id].montante.push(p.id); }); });
    var porUso = {}; arr(usos).forEach(function (u) { porUso[u.id || u.nome] = u; }); if (restante) porUso[restante.id || "restante"] = restante;
    br.forEach(function (o) {
      var B = porId[o.id]; if (B.areaM2 > 0) { B.centro = [B._cx / B.areaM2, B._cz / B.areaM2]; } delete B._cx; delete B._cz;
      var lista = Object.keys(B.usos).map(function (k) { var u = porUso[k] || {}; return { id: k, nome: u.nome || k, area: B.usos[k], C: u.C, CN: u.CN }; });
      B.usos = lista; var P = ponderar(lista); B.C = P.C; B.CN = P.CN;
      if (P.faltaC.length) av.push("Bacia " + B.id + ": faltam C para " + P.faltaC.join(", ") + ".");
      res.bacias.push(B);
    });
    res.areaTotalM2 = res.bacias.reduce(function (s, b) { return s + b.areaM2; }, 0);
    return res;
  }

  /* ---------------------------------------------------------------- resumo da bacia com metodo escolhido */
  /* b = { id, areaHa, C, CN, tc }; ctx como no racional + chuva (hietograma) para o SCS. Escolha DECLARADA no resultado. */
  function vazaoDaBacia(b, ctx) {
    ctx = ctx || {}; var m = ctx.metodo && ctx.metodo !== "auto" ? ctx.metodo : metodoPara(num(b.areaHa, 0), ctx.areaMaxHa);
    if (m === "racional") { var r = racional(b, ctx); r.escolha = "racional" + (ctx.metodo && ctx.metodo !== "auto" ? " (escolhido)" : " (area <= " + (ctx.areaMaxHa == null ? 80 : ctx.areaMaxHa) + " ha)"); return r; }
    var h = hidrogramaSCS(b, ctx.chuva, ctx.scs || {}); if (h.ok) { h.Q = h.pico; h.escolha = "SCS/TR-55 " + (ctx.metodo && ctx.metodo !== "auto" ? "(escolhido)" : "(area acima do limite do racional)"); } return h;
  }

  var Dren = { VERSAO: 1, intensidade: intensidade, pendenciasChuva: pendenciasChuva, ponderar: ponderar, tLaminar: tLaminar, tConcentrado: tConcentrado, velConcentrado: velConcentrado, tTrecho: tTrecho, tempoConcentracao: tempoConcentracao,
    racional: racional, scsS: scsS, scsQ: scsQ, hidrogramaUnitario: hidrogramaUnitario, hidrogramaSCS: hidrogramaSCS, metodoPara: metodoPara, baciasDaSuperficie: baciasDaSuperficie, vazaoDaBacia: vazaoDaBacia, K_LAMINAR: K_LAMINAR, K_CONC: K_CONC };
  global.InfDren = Dren;
  if (typeof module !== "undefined" && module.exports) module.exports = Dren;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
