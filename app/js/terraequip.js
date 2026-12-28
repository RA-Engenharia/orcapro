/* =====================================================================
 * terraequip.js — EQUIPAMENTOS E PRAZO DE TERRAPLENAGEM (NativBIM Terraplenagem). Motor PURO (ES5, Node-testável).
 *   TerraEquip.calcular(e) → resultado NativCalc + { escavadeira, ciclo, frota, rolo, sistema, dias, custo, sim }
 *
 * MÉTODO: produção por CICLO, a mesma conta de qualquer equipamento:
 *   escavadeira (m³ soltos/h) = 3600 · caçamba · enchimento / ciclo(s) · eficiência · unidades;
 *   caminhão: passes = quantas caçambadas cabem (volume E peso); ciclo = posicionar + carregar + ir + descarregar + voltar;
 *   rolo (m³ compactados/h) = 1000 · (largura − sobreposição) · velocidade(km/h) · camada / passadas · eficiência;
 *   banco → solto = banco · (1 + empolamento); compactado = banco · fator de contração.
 * A produção do conjunto é a MENOR entre escavadeira, frota e compactação.
 *
 * SIMULAÇÃO: um turno evento a evento (fila de caminhões na escavadeira, primeiro que chega é o primeiro a carregar).
 *   Serve para ver a fila e conferir a conta de ciclo por outro caminho.
 *
 * ⚠ Nenhum dado de catálogo, preço ou fator de solo é inventado: caçamba, ciclo, velocidades, empolamento e
 *   custos horários são digitados. A única premissa pronta é a eficiência 0,83 (fator usado nas composições
 *   referenciais de ferrovias da ANTT/SICFER), editável.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, n) { if (v == null || !isFinite(v)) return "-"; return v.toFixed(n == null ? 2 : n).replace(".", ","); }

  /* ---------- turno evento a evento ----------
     nT caminhões, nE escavadeiras; tempos em minutos. O turno tem `dur` minutos ÚTEIS (horas × eficiência). */
  function simular(nT, nE, t, dur) {
    var livre = [], cam = [], i, viagens = 0, espera = 0, trechos = [], ocupada = 0;
    for (i = 0; i < nE; i++) livre.push(0);
    for (i = 0; i < nT; i++) cam.push({ n: i + 1, chega: 0 });
    var guarda = 0;
    while (guarda++ < 100000) {
      var c = cam[0];
      for (i = 1; i < cam.length; i++) if (cam[i].chega < c.chega - 1e-9) c = cam[i];
      var k = 0; for (i = 1; i < nE; i++) if (livre[i] < livre[k] - 1e-9) k = i;
      var ini = Math.max(c.chega, livre[k]), fimCarga = ini + t.posicionar + t.carregar, fimDesc = fimCarga + t.ir + t.descarregar;
      if (fimDesc > dur + 1e-9) { c.chega = Infinity; if (cam.every(function (x) { return x.chega === Infinity; })) break; continue; }
      espera += ini - c.chega; ocupada += fimCarga - ini; viagens++;
      if (trechos.length < 400) trechos.push({ cam: c.n, esc: k + 1, chega: c.chega, ini: ini, fimCarga: fimCarga, fimIda: fimCarga + t.ir, fimDesc: fimDesc, volta: fimDesc + t.voltar });
      livre[k] = fimCarga; c.chega = fimDesc + t.voltar;
    }
    return { viagens: viagens, espera: espera, trechos: trechos, escOcupada: dur > 0 ? Math.min(1, ocupada / (nE * dur)) : 0, dur: dur };
  }

  function calcular(e) {
    e = e || {};
    var falha = function (m) { return { ok: false, motivo: m }; };
    if (!NC()) return falha("módulos de cálculo não carregados");
    var vol = num(e.volume, NaN), emp = num(e.empol, NaN) / 100, contr = num(e.contracao, null);
    var q = num(e.cacamba, NaN), enc = num(e.enchimento, NaN), tc = num(e.cicloEsc, NaN), nE = Math.round(num(e.nEsc, 1)), ef = num(e.eficiencia, 0.83);
    var cx = num(e.cxCaminhao, NaN), carga = num(e.cargaMax, null), dens = num(e.densSolta, null);
    var dmt = num(e.dmt, NaN), vi = num(e.vCheio, NaN), vv = num(e.vVazio, NaN), tDesc = num(e.tDescarga, NaN), tPos = num(e.tPosiciona, NaN);
    var horas = num(e.horas, NaN), diasMes = num(e.diasMes, null), prazo = num(e.prazo, null);
    if (!(vol > 0)) return falha("Informe o volume de corte no terreno (m³).");
    if (!(emp >= 0 && emp <= 1.5)) return falha("Informe o empolamento do material (%).");
    if (!(q > 0)) return falha("Informe a capacidade da caçamba (m³).");
    if (!(enc > 0 && enc <= 1.3)) return falha("Informe o fator de enchimento da caçamba (ex.: 0,9).");
    if (!(tc > 0)) return falha("Informe o tempo de um ciclo da escavadeira ou carregadeira (segundos).");
    if (!(nE >= 1 && nE <= 20)) return falha("Informe quantas escavadeiras (1 a 20).");
    if (!(ef > 0 && ef <= 1)) return falha("A eficiência vai de 0 a 1.");
    if (!(cx > 0)) return falha("Informe o volume da caçamba do caminhão (m³).");
    if (!(dmt >= 0)) return falha("Informe a distância de transporte (km).");
    if (!(vi > 0 && vv > 0)) return falha("Informe as velocidades do caminhão cheio e vazio (km/h).");
    if (!(tDesc >= 0 && tPos >= 0)) return falha("Informe o tempo de descarga e o de posicionamento (min).");
    if (!(horas > 0 && horas <= 24)) return falha("Informe as horas trabalhadas por dia.");
    var porPasse = q * enc, capVol = cx, capPeso = carga > 0 && dens > 0 ? carga / dens : null, cap = capPeso != null ? Math.min(capVol, capPeso) : capVol;
    var passes = Math.floor(cap / porPasse + 1e-9);
    if (passes < 1) return falha("Uma caçambada (" + br(porPasse) + " m³) não cabe no caminhão. Use caçamba menor ou caminhão maior.");
    var cargaM3 = passes * porPasse, tCar = passes * tc / 60, tIr = dmt / vi * 60, tVol = dmt / vv * 60;
    var ciclo = tPos + tCar + tIr + tDesc + tVol, atende = tPos + tCar;
    var prodEsc = 3600 / tc * porPasse * ef * nE;                /* m³ soltos/h */
    var nTeo = nE * ciclo / atende;
    var nT = Math.round(num(e.nCam, 0)) || Math.ceil(nTeo - 1e-9);
    if (!(nT >= 1 && nT <= 200)) return falha("Informe entre 1 e 200 caminhões.");
    var prodFrota = nT * cargaM3 * 60 / ciclo * ef;
    /* a escavadeira só enche o caminhão enquanto ele espera a vez: posicionar também ocupa o ponto de carga */
    var prodPonto = nE * cargaM3 * 60 / atende * ef;
    var prodCarga = Math.min(prodEsc, prodPonto, prodFrota);

    /* compactação (opcional) */
    var rolo = null, L = num(e.roloLargura, null), v = num(e.roloVel, null), h = num(e.camada, null), np = num(e.passadas, null), sob = num(e.sobreposicao, 0.2);
    var temRolo = L != null || v != null || h != null || np != null;
    var fatorAterro = contr != null && contr > 0 ? contr : null;
    if (temRolo) {
      if (!(L > 0 && v > 0 && h > 0 && np >= 1 && sob >= 0 && sob < L)) return falha("Para a compactação informe largura do rolo, velocidade, espessura da camada e passadas.");
      if (!fatorAterro) return falha("Para a compactação informe o fator de contração (m³ compactado por m³ no terreno).");
      var um = 1000 * (L - sob) * v * h / np * ef;                 /* m³ compactados/h por rolo */
      var alim = prodCarga / (1 + emp) * fatorAterro;              /* m³ compactados/h que chegam */
      var nR = Math.round(num(e.nRolo, 0)) || Math.max(1, Math.ceil(alim / um - 1e-9));
      rolo = { um: um, alimentacao: alim, n: nR, prod: um * nR };
    }
    var prodSolto = rolo ? Math.min(prodCarga, rolo.prod / fatorAterro * (1 + emp)) : prodCarga;
    var prodBanco = prodSolto / (1 + emp);
    var hTot = vol / prodBanco, dias = hTot / horas;
    var tempos = { posicionar: tPos, carregar: tCar, ir: tIr, descarregar: tDesc, voltar: tVol };
    var sim = simular(nT, nE, tempos, horas * 60 * ef);
    sim.volBanco = sim.viagens * cargaM3 / (1 + emp);

    var custo = null, cE = num(e.custoEsc, null), cT = num(e.custoCam, null), cR = num(e.custoRolo, null);
    if (cE != null || cT != null || cR != null) {
      var porHora = (cE || 0) * nE + (cT || 0) * nT + (rolo ? (cR || 0) * rolo.n : 0);
      custo = { porHora: porHora, total: porHora * hTot, porM3: porHora * hTot / vol, falta: [] };
      if (cE == null) custo.falta.push("escavadeira");
      if (cT == null) custo.falta.push("caminhão");
      if (rolo && cR == null) custo.falta.push("rolo");
    }

    var B = NC().novo("terraequip");
    B.premissa("Volume de corte no terreno", br(vol, 0) + " m³; solto = " + br(vol * (1 + emp), 0) + " m³ (empolamento " + br(emp * 100, 0) + " %)", "projetista");
    B.premissa("Carregamento", nE + " × caçamba " + br(q) + " m³, enchimento " + br(enc) + ", ciclo " + br(tc, 0) + " s", "projetista / catálogo");
    B.premissa("Eficiência", br(ef) + " (horas produtivas sobre horas trabalhadas)", num(e.eficiencia, null) == null ? "0,83 = fator das composições referenciais ANTT/SICFER" : "projetista");
    B.premissa("Caminhão", passes + " caçambadas = " + br(cargaM3) + " m³ soltos por viagem; DMT " + br(dmt) + " km a " + br(vi, 0) + " / " + br(vv, 0) + " km/h", "projetista");
    B.premissa("Ciclo do caminhão", br(ciclo) + " min = posicionar " + br(tPos) + " + carregar " + br(tCar) + " + ir " + br(tIr) + " + descarregar " + br(tDesc) + " + voltar " + br(tVol), "cálculo");

    B.ver("Volume por viagem ≤ caçamba do caminhão", cargaM3, cx, "m³");
    if (capPeso != null) B.ver("Peso por viagem ≤ carga máxima do caminhão", cargaM3 * dens, carga, "t");
    else B.pendencia("Informe a carga máxima do caminhão e a densidade do material solto para conferir o peso por viagem.");
    B.ver("Frota para não deixar a escavadeira parada", nTeo, nT, "caminhões", { soAviso: true, obs: "com " + nT + " caminhões; o teórico é " + br(nTeo, 1) });
    if (rolo) {
      B.ver("Compactação acompanha o material que chega", rolo.alimentacao, rolo.prod, "m³/h", { soAviso: true, obs: rolo.n + " rolo(s) de " + br(rolo.um, 0) + " m³/h" });
      B.ver("Camada solta ≤ 30 cm", h / fatorAterro * (1 + emp) * 100, 30, "cm", { soAviso: true, obs: "limite usual de lançamento; o do projeto manda" });
    } else B.pendencia("Compactação não informada: prazo sem o rolo.");
    if (prazo > 0) B.ver("Prazo calculado ≤ prazo disponível", dias, prazo, "dias úteis");
    if (cE == null && cT == null) B.pendencia("Custo não calculado: informe o custo horário dos equipamentos.");
    else if (custo.falta.length) B.pendencia("Custo incompleto: falta o custo horário de " + custo.falta.join(", ") + ".");
    B.pendencia("Ciclos, velocidades e empolamento devem ser medidos na obra: a produção real muda com o material, o trecho e a chuva.");

    var res = B.fechar();
    res.nome = "Equipamentos e prazo de terraplenagem";
    res.volume = vol; res.emp = emp; res.contracao = fatorAterro; res.passes = passes; res.cargaM3 = cargaM3; res.cap = cap; res.ciclo = ciclo; res.tempos = tempos;
    res.nEsc = nE; res.nCam = nT; res.nTeorico = nTeo; res.prodEsc = prodEsc; res.prodFrota = prodFrota; res.prodPonto = prodPonto; res.prodSolto = prodSolto; res.prodBanco = prodBanco;
    res.limita = rolo && rolo.prod / fatorAterro * (1 + emp) < prodCarga - 1e-9 ? "compactação" : (prodFrota <= Math.min(prodEsc, prodPonto) + 1e-9 ? "frota" : "escavadeira");
    res.rolo = rolo; res.horas = hTot; res.dias = dias; res.meses = diasMes > 0 ? dias / diasMes : null; res.horasDia = horas; res.custo = custo; res.sim = sim; res.dmt = dmt;
    res.viagens = Math.ceil(vol * (1 + emp) / cargaM3 - 1e-9); res.sobra = fatorAterro && num(e.aterro, null) > 0 ? vol - num(e.aterro) / fatorAterro : null; res.aterro = num(e.aterro, null);
    return res;
  }

  /* ---------- 3D (cm): corte à esquerda, pista de transporte, aterro à direita; caminhões onde estão no meio do turno ---------- */
  function caixa(solidos, x, y, z, lx, ly, lz, cor, grupo) {
    solidos.push({ tipo: "perfil", pontos: [[x, y], [x + lx, y], [x + lx, y + ly], [x, y + ly]], z0: z, z1: z + lz, grupo: grupo || "pilar", cor: cor, opacidade: 1 });
  }
  function posicoes(res, t) {
    /* posição de cada caminhão no instante t: fração 0 (na escavadeira) a 1 (no aterro) */
    var P = [], i;
    for (i = 1; i <= res.nCam; i++) {
      var f = 0, est = "fila", k;
      for (k = 0; k < res.sim.trechos.length; k++) {
        var tr = res.sim.trechos[k]; if (tr.cam !== i || tr.chega > t) continue;
        if (t < tr.ini) { f = 0; est = "fila"; } else if (t < tr.fimCarga) { f = 0; est = "carregando"; } else if (t < tr.fimIda) { f = (t - tr.fimCarga) / Math.max(1e-9, tr.fimIda - tr.fimCarga); est = "cheio"; }
        else if (t < tr.fimDesc) { f = 1; est = "descarregando"; } else { f = Math.max(0, 1 - (t - tr.fimDesc) / Math.max(1e-9, tr.volta - tr.fimDesc)); est = "vazio"; }
      }
      P.push({ n: i, f: f, estado: est });
    }
    return P;
  }
  function cena(res) {
    var S = [], rot = [], L = 4000, i;
    /* terreno */
    S.push({ tipo: "perfil", pontos: [[-L / 2 - 1400, -150], [L / 2 + 1400, -150], [L / 2 + 1400, 0], [-L / 2 - 1400, 0]], z0: -900, z1: 900, grupo: "solo", cor: "#a98a63", opacidade: 1 });
    /* bancada de corte (degraus) e aterro em camadas */
    S.push({ tipo: "perfil", pontos: [[-L / 2 - 1400, 0], [-L / 2 - 500, 0], [-L / 2 - 750, 500], [-L / 2 - 1400, 500]], z0: -700, z1: 700, grupo: "concreto", cor: "#8f6b45", opacidade: 1 });
    for (i = 0; i < 4; i++) S.push({ tipo: "perfil", pontos: [[L / 2 + 250 + i * 70, i * 60], [L / 2 + 1400 - i * 70, i * 60], [L / 2 + 1400 - i * 70 - 70, (i + 1) * 60], [L / 2 + 250 + i * 70 + 70, (i + 1) * 60]], z0: -600, z1: 600, grupo: "concreto", cor: i % 2 ? "#b88f5e" : "#c49b68", opacidade: 1 });
    /* pista */
    S.push({ tipo: "perfil", pontos: [[-L / 2 - 500, 0], [L / 2 + 250, 0], [L / 2 + 250, 8], [-L / 2 - 500, 8]], z0: -230, z1: 230, grupo: "solo", cor: "#77705f", opacidade: 1 });
    /* escavadeiras */
    for (i = 0; i < Math.min(res.nEsc, 4); i++) {
      var z = -500 + i * 330;
      caixa(S, -L / 2 - 560, 0, z, 300, 60, 45, "#2b2f33"); caixa(S, -L / 2 - 560, 0, z + 150, 300, 60, 45, "#2b2f33");
      caixa(S, -L / 2 - 530, 60, z + 20, 220, 130, 160, "#e8a317");
      S.push({ tipo: "perfil", pontos: [[-L / 2 - 560, 170], [-L / 2 - 800, 390], [-L / 2 - 835, 360], [-L / 2 - 590, 130]], z0: z + 80, z1: z + 115, grupo: "pilar", cor: "#d18f0c", opacidade: 1 });
      S.push({ tipo: "perfil", pontos: [[-L / 2 - 800, 390], [-L / 2 - 930, 160], [-L / 2 - 895, 150], [-L / 2 - 765, 370]], z0: z + 82, z1: z + 112, grupo: "pilar", cor: "#d18f0c", opacidade: 1 });
    }
    /* caminhões no meio do turno: cheios na faixa de ida, vazios na de volta */
    var pos = posicoes(res, res.sim.dur / 2), fila = 0;
    pos.slice(0, 24).forEach(function (p) {
      var x = -L / 2 - 220 + p.f * (L + 300), zc = p.estado === "vazio" ? 40 : -200;
      if (p.estado === "fila") { x = -L / 2 + 40 + 380 * (fila + 1); fila++; }
      var cheio = p.estado === "cheio" || p.estado === "carregando";
      caixa(S, x, 30, zc, 340, 30, 150, "#33383d"); caixa(S, x + 250, 60, zc + 5, 90, 120, 140, "#1f6fb2");
      caixa(S, x, 60, zc, 240, 90, 150, "#d9d9d9");
      if (cheio) S.push({ tipo: "perfil", pontos: [[x + 10, 150], [x + 230, 150], [x + 170, 200], [x + 60, 200]], z0: zc + 15, z1: zc + 135, grupo: "pilar", cor: "#8f6b45", opacidade: 1 });
      [30, 190, 280].forEach(function (dx) { caixa(S, x + dx, 8, zc - 6, 55, 45, 18, "#111417"); caixa(S, x + dx, 8, zc + 138, 55, 45, 18, "#111417"); });
    });
    /* rolos no aterro */
    if (res.rolo) for (i = 0; i < Math.min(res.rolo.n, 3); i++) {
      var zr = -400 + i * 300, xr = L / 2 + 700;
      S.push({ tipo: "perfil", pontos: [[xr, 260], [xr + 40, 240], [xr + 110, 240], [xr + 150, 260], [xr + 150, 310], [xr + 110, 340], [xr + 40, 340], [xr, 310]], z0: zr, z1: zr + 180, grupo: "pilar", cor: "#4a5056", opacidade: 1 });
      caixa(S, xr + 150, 290, zr + 20, 190, 100, 140, "#e8a317"); caixa(S, xr + 270, 240, zr + 5, 90, 80, 30, "#111417"); caixa(S, xr + 270, 240, zr + 145, 90, 80, 30, "#111417");
    }
    rot.push({ x: -L / 2 - 900, y: 650, z: 0, texto: "corte " + br(res.volume, 0) + " m³" });
    rot.push({ x: 0, y: 330, z: 0, texto: res.nCam + " caminhões" });
    rot.push({ x: L / 2 + 800, y: 560, z: 0, texto: br(res.prodBanco, 0) + " m³/h no corte" });
    return { solidos: S, barras: [], cargas: [], rotulos: rot, alturaPeca: 500 };
  }

  /* linha do tempo dos caminhões (primeiros 120 min) */
  function svgTurno(res) {
    var nl = Math.min(res.nCam, 14), W = 640, lin = 20, alt = 62 + nl * lin, dur = Math.min(res.sim.dur, Math.max(60, res.ciclo * 3)), x0 = 70, kx = (W - x0 - 12) / dur, o = [];
    var X = function (t) { return x0 + Math.min(dur, Math.max(0, t)) * kx; };
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + alt + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
    for (var i = 1; i <= nl; i++) o.push('<text x="6" y="' + (i * lin + 5) + '">caminhão ' + i + "</text>");
    res.sim.trechos.forEach(function (tr) {
      if (tr.cam > nl || tr.chega > dur) return; var y = tr.cam * lin - 6;
      [[tr.chega, tr.ini, "#d93025"], [tr.ini, tr.fimCarga, "#e8a317"], [tr.fimCarga, tr.fimIda, "#1f6fb2"], [tr.fimIda, tr.fimDesc, "#6b4f2f"], [tr.fimDesc, tr.volta, "#9fc5ee"]].forEach(function (s) {
        if (s[1] - s[0] > 1e-6 && s[0] < dur) o.push('<rect x="' + X(s[0]).toFixed(1) + '" y="' + y + '" width="' + Math.max(0.5, X(s[1]) - X(s[0])).toFixed(1) + '" height="14" fill="' + s[2] + '"/>');
      });
    });
    var passo = dur > 240 ? 60 : (dur > 90 ? 30 : 10);
    for (var t = 0; t <= dur + 1e-9; t += passo) o.push('<text x="' + X(t).toFixed(1) + '" y="' + (nl * lin + 26) + '" text-anchor="middle" font-size="10">' + Math.round(t) + " min</text>");
    var leg = [["#d93025", "fila"], ["#e8a317", "carregando"], ["#1f6fb2", "cheio"], ["#6b4f2f", "descarga"], ["#9fc5ee", "voltando"]], xl = x0;
    leg.forEach(function (l) { o.push('<rect x="' + xl + '" y="' + (alt - 16) + '" width="11" height="11" fill="' + l[0] + '"/><text x="' + (xl + 15) + '" y="' + (alt - 6) + '">' + l[1] + "</text>"); xl += 26 + l[1].length * 6.2; });
    o.push("</svg>");
    return o.join("");
  }
  function figuras(res) { return [{ titulo: "Turno simulado: o que cada caminhão faz no começo do dia" + (res.nCam > 14 ? " (14 primeiros)" : ""), svg: svgTurno(res) }]; }

  var TerraEquip = { VERSAO: 1, calcular: calcular, simular: simular, posicoes: posicoes, cena: cena, figuras: figuras };
  global.TerraEquip = TerraEquip;
  if (typeof module !== "undefined" && module.exports) module.exports = TerraEquip;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
