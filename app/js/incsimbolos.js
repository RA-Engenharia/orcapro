/* =====================================================================
 * incsimbolos.js — OS SÍMBOLOS DO BOMBEIRO: planta (CBMMG IT 03, Anexo D) e placas (CBMMG IT 15, Anexo B)
 *
 * Fase 3 do pedido "folhas nas normas" (28/12/2026). Um símbolo só, três usos: a planta do PSCIP, a legenda da folha
 * (só com o que foi usado, IT 03 5.2.2.1 f) e a placa em 3D (js/familiasincsis.js extruda o MESMO desenho daqui).
 *
 * FONTES LIDAS (nível N = norma lida no site oficial):
 *   IT 03, 2ª ed., alterada pelas portarias 83 e 84 de 14/08/2026, Anexo D, p. 39 a 51: a forma dos símbolos;
 *   IT 15, 1ª ed., alterada pela portaria 61 de 28/12/2020: Anexo A Tabela 1 (dimensões), Tabela 2 (letras),
 *   Tabela 3 (cores), Anexo B (códigos, p. 16 a 25).
 *
 * ⚠ O traço é NOSSO, desenhado a partir da figura da instrução (forma e disposição); nenhuma figura foi copiada.
 * ⚠ A Tabela 1 vai de 4 a 30 m. Fora dela só vale a fórmula A > L²/2000 (L < 50 m, mínimo 4 m) — dimPlaca avisa.
 *
 * DESENHO: caixa unitária, x para a direita, y para CIMA. Primitivas:
 *   { l:[[x,y]…] }  linha aberta      { p:[[x,y]…] }  polígono cheio     { v:[[x,y]…] } polígono só contorno
 *   { c:[x,y,r] }   círculo           { cc:[x,y,r] }  círculo cheio      { t:[x,y,h,"TXT"] } texto centrado
 *   w = espessura relativa (só nas placas: traço grosso); cor = "pic" (padrão), "fundo", "faixa".
 * ES5, IIFE, sem DOM.
 * ===================================================================== */
(function (global) {
  "use strict";
  var PI = Math.PI;
  function arr(v) { return Array.isArray(v) ? v : []; }
  function n(v) { return String(Math.round(v * 1000) / 1000); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function L() { return { l: [].slice.call(arguments) }; }
  function P() { return { p: [].slice.call(arguments) }; }
  function V() { return { v: [].slice.call(arguments) }; }
  function C(x, y, r) { return { c: [x, y, r] }; }
  function CC(x, y, r) { return { cc: [x, y, r] }; }
  function X(x, y, h, s, m) { return { t: [x, y, h, s, m] }; }
  function arco(x, y, r, a0, a1, k) { var o = [], i; k = k || 14; for (i = 0; i <= k; i++) { var a = (a0 + (a1 - a0) * i / k) * PI / 180; o.push([x + r * Math.cos(a), y + r * Math.sin(a)]); } return o; }
  function A(x, y, r, a0, a1) { return { l: arco(x, y, r, a0, a1) }; }
  function ret(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
  function R(x0, y0, x1, y1) { return { v: ret(x0, y0, x1, y1) }; }
  function RC(x0, y0, x1, y1) { return { p: ret(x0, y0, x1, y1) }; }
  function xis(x, y, r) { var k = r * 0.7071; return [L([x - k, y - k], [x + k, y + k]), L([x - k, y + k], [x + k, y - k])]; }
  function seta(x0, y0, x1, y1, h) { var a = Math.atan2(y1 - y0, x1 - x0), c = Math.cos(a), s = Math.sin(a); h = h || 0.12; return [L([x0, y0], [x1 - h * c, y1 - h * s]), P([x1, y1], [x1 - h * c - h * 0.5 * s, y1 - h * s + h * 0.5 * c], [x1 - h * c + h * 0.5 * s, y1 - h * s - h * 0.5 * c])]; }
  function junta() { var o = [], i; for (i = 0; i < arguments.length; i++) o = o.concat(Array.isArray(arguments[i]) ? arguments[i] : [arguments[i]]); return o; }
  function mover(ps, dx, dy, k) {
    k = k == null ? 1 : k;
    function q(z) { return [z[0] * k + dx, z[1] * k + dy]; }
    return ps.map(function (o) {
      var r = {}; Object.keys(o).forEach(function (c) { r[c] = o[c]; });
      ["l", "p", "v"].forEach(function (c) { if (o[c]) r[c] = o[c].map(q); });
      ["c", "cc"].forEach(function (c) { if (o[c]) { var z = q(o[c]); r[c] = [z[0], z[1], o[c][2] * k]; } });
      if (o.t) { var z2 = q(o.t); r.t = [z2[0], z2[1], o.t[2] * k, o.t[3], o.t[4] ? o.t[4] * k : undefined]; }
      if (o.w) r.w = o.w * k;
      return r;
    });
  }

  /* ------------------------------------------------------------ ANEXO D da IT 03 */
  var TRI = V([0.05, 0.08], [0.95, 0.08], [0.5, 0.92]);
  function ext(miolo, rodas) {
    var b = junta(TRI, miolo); if (!rodas) return b;
    /* sobre rodas (D.1): o mesmo triângulo com a base prolongada e os dois traços das rodas */
    return mover(b, 0.08, 0.1, 0.84).concat([L([0, 0.167], [1, 0.167]), L([0.02, 0.05], [0.02, 0.167]), L([0.98, 0.05], [0.98, 0.167])]);
  }
  var EXT = {
    agua: junta(C(0.5, 0.36, 0.17), xis(0.5, 0.36, 0.17)), espuma: [CC(0.5, 0.36, 0.17)], co2: [P([0.3, 0.24], [0.7, 0.24], [0.5, 0.6])],
    bc: junta(R(0.34, 0.2, 0.66, 0.52), L([0.34, 0.2], [0.66, 0.52]), L([0.34, 0.52], [0.66, 0.2])), abc: [RC(0.34, 0.2, 0.66, 0.52)], d: [R(0.34, 0.2, 0.66, 0.52)],
    k: [V([0.33, 0.24], [0.67, 0.24], [0.5, 0.56])], halon: [V([0.33, 0.24], [0.67, 0.24], [0.5, 0.56]), L([0.5, 0.24], [0.5, 0.56])]
  };
  /* abrigo do hidrante: trapézio com o círculo em X e a(s) saída(s) */
  function hidr(setas, dentro) {
    var o = junta(V([0.08, 0.06], [0.72, 0.06], [0.62, 0.72], [0.18, 0.72]), C(0.4, 0.36, 0.2), dentro || xis(0.4, 0.36, 0.2));
    if (setas > 0) o = o.concat(seta(0.6, 0.66, 0.95, 0.96, 0.13));
    if (setas > 1) o = o.concat(seta(0.66, 0.42, 0.99, 0.62, 0.13));
    return o;
  }
  function onda(x, y, r) { var o = [], i; for (i = 0; i <= 12; i++) o.push([x - r + 2 * r * i / 12, y + r * 0.45 * Math.sin(2 * PI * i / 12)]); return { l: o }; }
  function losango(x, y, r) { return V([x - r, y], [x, y - r], [x + r, y], [x, y + r]); }
  function recalque(m, valv) {
    return junta(C(0.2, 0.5, 0.17), m, valv ? [L([0.37, 0.5], [0.46, 0.5]), V([0.46, 0.4], [0.46, 0.6], [0.7, 0.4], [0.7, 0.6]), L([0.7, 0.5], [0.76, 0.5])] : [L([0.37, 0.5], [0.76, 0.5])], seta(0.74, 0.5, 1, 0.5, 0.13));
  }
  function bomba(m) { return junta(C(0.5, 0.36, 0.3), L([0.24, 0.52], [0.5, 0.9], [0.76, 0.52]), m); }
  function reserva(m) { return junta(L([0, 0.86], [0.14, 0.76], [0.14, 0.12], [0.86, 0.12], [0.86, 0.76], [1, 0.86]), L([0.14, 0.62], [0.86, 0.62]), m || []); }
  /* detector: quadrado com a marca do que ele sente; linear = riscos dos dois lados; entreforro = barra em cima; entrepiso = barra embaixo */
  var MARCA = {
    calor: [L([0.5, 0.42], [0.5, 0.78]), CC(0.5, 0.32, 0.09), L([0.42, 0.62], [0.5, 0.62]), L([0.42, 0.72], [0.5, 0.72])],
    fumaca: [L([0.28, 0.26], [0.42, 0.42], [0.3, 0.52], [0.68, 0.5], [0.56, 0.62], [0.72, 0.76])],
    chama: [L([0.28, 0.34], [0.5, 0.72], [0.72, 0.34])],
    gas: [{ l: [[0.76, 0.66], [0.6, 0.6], [0.46, 0.44], [0.34, 0.38], [0.24, 0.5], [0.34, 0.62], [0.46, 0.56], [0.6, 0.4], [0.76, 0.34]] }]
  };
  function det(m, linear, onde) {
    var o = junta(R(0.14, 0.12, 0.86, 0.88), m);
    if (linear) o = o.concat([L([0, 0.5], [0.14, 0.5]), L([0.86, 0.5], [1, 0.5])]);
    if (onde === "forro") o.push(L([0.04, 0.98], [0.96, 0.98]));
    if (onde === "piso") o.push(L([0.04, 0.02], [0.96, 0.02]));
    if (onde === "armario") o.push(L([0.14, 0.12], [0.86, 0.88]));
    return o;
  }
  var TRAP = V([0.06, 0.08], [0.94, 0.08], [0.8, 0.88], [0.2, 0.88]);
  var SOM = [R(0.3, 0.38, 0.44, 0.58), V([0.44, 0.38], [0.68, 0.24], [0.68, 0.72], [0.44, 0.58])], ILUZ = [RC(0.44, 0.2, 0.56, 0.54), CC(0.5, 0.68, 0.09)];
  function folhaPCF(t) { return [P([0.08, 0.3], [0.17, 0.3], [0.17, 0.95], [0.08, 0.95]), { l: arco(0.12, 0.3, 0.65, 0, 90) }, X(0.55, 0.13, 0.2, t)]; }
  function placaD(forma) { return junta(forma, [L([0.05, 0.5], [0.95, 0.5])]); }
  var CIRC = C(0.5, 0.5, 0.46);

  /* id → [grupo, nome, item, página, primitivas]. A legenda da folha usa o nome daqui, que é o da instrução. */
  var D = {}, ORDEM = [];
  function S(id, grupo, nome, item, pag, prims, prop) { D[id] = { id: id, grupo: grupo, nome: nome, prims: prims, prop: prop || 1, fonte: "CBMMG IT 03, 2ª ed. (portarias 83 e 84/2026), Anexo " + item + ", p. " + pag, nivel: "N" }; ORDEM.push(id); }
  [["agua", "carga d'água"], ["espuma", "carga de espuma mecânica"], ["co2", "carga de dióxido de carbono (CO2)"], ["bc", "carga de pó BC"], ["abc", "carga de pó ABC"], ["d", "carga de pó D"], ["k", "carga classe K"], ["halon", "carga halon"]].forEach(function (e) {
    S("ext-" + e[0], "Extintores", "Extintor portátil, " + e[1], "D.1", 39, ext(EXT[e[0]]));
  });
  [["agua", "carga d'água"], ["espuma", "carga de espuma mecânica"], ["co2", "carga de dióxido de carbono (CO2)"], ["bc", "carga de pó BC"], ["abc", "carga de pó ABC"], ["d", "carga de pó D"]].forEach(function (e) {
    S("rod-" + e[0], "Extintores", "Extintor sobre rodas, " + e[1], "D.1", 39, ext(EXT[e[0]], true));
  });
  S("hid-simples", "Hidrantes e mangotinhos", "Hidrante simples", "D.2", 40, hidr(1));
  S("hid-duplo", "Hidrantes e mangotinhos", "Hidrante duplo", "D.2", 40, hidr(2));
  S("mangotinho", "Hidrantes e mangotinhos", "Mangotinho", "D.2", 40, hidr(1, [C(0.4, 0.36, 0.1)]));
  S("hid-coluna", "Hidrantes e mangotinhos", "Hidrante urbano de coluna", "D.2", 40, junta(L([0.5, 0.06], [0.5, 0.94]), seta(0.5, 0.62, 0.95, 0.62, 0.13), seta(0.5, 0.62, 0.05, 0.62, 0.13), L([0.1, 0.06], [0.28, 0.06]), L([0.4, 0.06], [0.6, 0.06]), L([0.72, 0.06], [0.9, 0.06])));
  S("hid-subterraneo", "Hidrantes e mangotinhos", "Hidrante urbano subterrâneo", "D.2", 40, junta(seta(0.5, 0.06, 0.5, 0.66, 0.15), L([0.06, 0.8], [0.26, 0.8]), L([0.4, 0.8], [0.6, 0.8]), L([0.74, 0.8], [0.94, 0.8])));
  S("recalque-ret", "Hidrantes e mangotinhos", "Registro de recalque com válvula de retenção", "D.2", 40, recalque(junta(C(0.2, 0.5, 0.1), xis(0.2, 0.5, 0.1)), true));
  S("recalque", "Hidrantes e mangotinhos", "Registro de recalque sem válvula de retenção", "D.2", 40, recalque(junta(C(0.2, 0.5, 0.1), xis(0.2, 0.5, 0.1)), false));
  S("botoeira", "Hidrantes e mangotinhos", "Acionador de bomba de incêndio (botoeira liga e desliga)", "D.2", 40, junta(TRAP, C(0.5, 0.46, 0.24), onda(0.5, 0.46, 0.14)));
  S("bomba", "Hidrantes e mangotinhos", "Bomba de incêndio", "D.2", 40, bomba(onda(0.5, 0.36, 0.18)));
  S("reserva", "Hidrantes e mangotinhos", "Reserva de incêndio", "D.2", 40, reserva());
  S("spk", "Chuveiros automáticos", "Ponto (bico de sprinkler)", "D.3", 40, [L([0, 0.5], [0.36, 0.5]), C(0.5, 0.5, 0.14), L([0.64, 0.5], [1, 0.5])]);
  S("spk-area", "Chuveiros automáticos", "Área protegida pelo sistema de chuveiros automáticos", "D.3", 40, junta(losango(0.5, 0.5, 0.46), C(0.5, 0.5, 0.17), xis(0.5, 0.5, 0.17)));
  S("spk-recalque", "Chuveiros automáticos", "Registro de recalque para chuveiros automáticos", "D.3", 40, recalque(losango(0.2, 0.5, 0.12), true));
  S("spk-bomba", "Chuveiros automáticos", "Bomba de incêndio para chuveiros automáticos", "D.3", 40, bomba(losango(0.5, 0.36, 0.18)));
  S("spk-reserva", "Chuveiros automáticos", "Reserva de incêndio para chuveiros automáticos", "D.3", 40, reserva(losango(0.5, 0.37, 0.18)));
  S("spk-vcc", "Chuveiros automáticos", "Válvula de comando central do sistema de chuveiros automáticos", "D.3", 40, [R(0.04, 0.22, 0.96, 0.78), losango(0.5, 0.5, 0.2)]);
  S("spk-vga", "Chuveiros automáticos", "Válvula de governo e alarme (VGA) ou comando seccional (CS)", "D.3", 40, [R(0.04, 0.22, 0.96, 0.78), losango(0.5, 0.5, 0.2), L([0.04, 0.22], [0.3, 0.5], [0.04, 0.78])]);
  S("al-sirene", "Detecção e alarme", "Avisador sonoro tipo sirene", "D.6", 42, junta(TRAP, SOM));
  S("al-falante", "Detecção e alarme", "Avisador sonoro tipo alto-falante", "D.6", 42, junta(TRAP, SOM, L([0.56, 0.31], [0.56, 0.65])));
  S("al-gongo", "Detecção e alarme", "Avisador sonoro tipo gongo", "D.6", 42, junta(TRAP, { l: arco(0.5, 0.36, 0.22, 0, 180) }, L([0.26, 0.36], [0.74, 0.36]), CC(0.5, 0.28, 0.05)));
  S("al-visual", "Detecção e alarme", "Avisador visual", "D.6", 42, junta(TRAP, ILUZ));
  S("al-audiovisual", "Detecção e alarme", "Avisador sonoro e visual", "D.6", 42, junta(TRAP, mover(SOM, -0.1, 0.02, 0.95), mover(ILUZ, 0.24, 0.02, 0.92)));
  [["fumaca", "fumaça"], ["calor", "calor"], ["chama", "chama"], ["gas", "gás"]].forEach(function (e) {
    var nm = "Detector de " + e[1];
    S("det-" + e[0], "Detecção e alarme", nm + " tipo pontual", "D.6.2", 44, det(MARCA[e[0]]));
    S("det-" + e[0] + "-linear", "Detecção e alarme", nm + " tipo linear", "D.6.1", 43, det(MARCA[e[0]], true));
    S("det-" + e[0] + "-forro", "Detecção e alarme", nm + " entre forro, tipo pontual", "D.6.2", 44, det(MARCA[e[0]], false, "forro"));
    S("det-" + e[0] + "-piso", "Detecção e alarme", nm + " entre piso, tipo pontual", "D.6.2", 44, det(MARCA[e[0]], false, "piso"));
    S("det-" + e[0] + "-armario", "Detecção e alarme", nm + " em armário, tipo pontual", "D.6.2", 44, det(MARCA[e[0]], false, "armario"));
  });
  S("acionador", "Detecção e alarme", "Acionador manual do sistema de detecção e alarme", "D.6.4", 45, [R(0.12, 0.12, 0.88, 0.88), L([0.5, 0.24], [0.5, 0.5], [0.28, 0.76]), L([0.5, 0.5], [0.72, 0.76])]);
  S("al-central", "Detecção e alarme", "Central de detecção e alarme", "D.6.4", 45, junta(R(0.06, 0.06, 0.94, 0.94), SOM));
  S("al-repetidor", "Detecção e alarme", "Painel repetidor do sistema", "D.6.4", 45, junta([[0.06, 0.06, 0.94, 0.06], [0.94, 0.06, 0.94, 0.94], [0.94, 0.94, 0.06, 0.94], [0.06, 0.94, 0.06, 0.06]].reduce(function (o, s) { var i; for (i = 0; i < 4; i++) { var a = i / 4, b = a + 0.15; o.push(L([s[0] + (s[2] - s[0]) * a, s[1] + (s[3] - s[1]) * a], [s[0] + (s[2] - s[0]) * b, s[1] + (s[3] - s[1]) * b])); } return o; }, []), SOM));
  S("al-bateria", "Detecção e alarme", "Baterias do sistema de detecção e alarme", "D.6.4", 45, junta(R(0.06, 0.2, 0.94, 0.74), RC(0.18, 0.74, 0.32, 0.84), RC(0.68, 0.74, 0.82, 0.84), L([0.18, 0.5], [0.32, 0.5]), L([0.68, 0.5], [0.82, 0.5]), L([0.75, 0.43], [0.75, 0.57]), mover(SOM, 0.26, 0.24, 0.5)));
  S("al-telefone", "Detecção e alarme", "Telefone de emergência ou interfone", "D.6.4", 45, [R(0.06, 0.06, 0.94, 0.94), { p: arco(0.62, 0.5, 0.36, 120, 240).concat(arco(0.62, 0.5, 0.24, 240, 120)) }, RC(0.4, 0.74, 0.62, 0.86), RC(0.4, 0.14, 0.62, 0.26)]);
  S("ilum", "Iluminação de emergência", "Ponto de iluminação de emergência", "D.7", 46, [RC(0.38, 0.06, 0.62, 0.6), CC(0.5, 0.8, 0.15)]);
  S("ilum-baliza", "Iluminação de emergência", "Ponto de iluminação de emergência tipo balizamento", "D.7", 46, [RC(0.08, 0.06, 0.28, 0.6), CC(0.18, 0.8, 0.13), V([0.4, 0.42], [0.68, 0.42], [0.68, 0.24], [0.98, 0.52], [0.68, 0.8], [0.68, 0.62], [0.4, 0.62])]);
  S("ilum-farol", "Iluminação de emergência", "Ponto de iluminação tipo farol duplo", "D.7", 46, [RC(0.2, 0.08, 0.8, 0.5), CC(0.28, 0.72, 0.17), CC(0.72, 0.72, 0.17)]);
  S("ilum-central", "Iluminação de emergência", "Central do sistema de iluminação de emergência", "D.7", 46, junta(R(0.04, 0.16, 0.96, 0.84), ILUZ));
  S("ilum-bateria", "Iluminação de emergência", "Baterias de acumuladores para a iluminação de emergência", "D.7", 46, junta(R(0.06, 0.2, 0.94, 0.74), RC(0.18, 0.74, 0.32, 0.84), RC(0.68, 0.74, 0.82, 0.84), mover(ILUZ, 0.16, 0.16, 0.68)));
  S("ilum-gerador", "Iluminação de emergência", "Grupo gerador de energia", "D.7", 46, [C(0.5, 0.5, 0.44), X(0.5, 0.38, 0.28, "G")]);
  S("sin-circular", "Sinalização de emergência", "Sinalização circular (código e dimensão)", "D.8", 46, placaD([CIRC]));
  S("sin-retangular", "Sinalização de emergência", "Sinalização retangular (código e dimensão)", "D.8", 46, placaD([R(0.05, 0.22, 0.95, 0.78)]));
  S("sin-triangular", "Sinalização de emergência", "Sinalização triangular (código e dimensão)", "D.8", 46, [V([0.02, 0.06], [0.98, 0.06], [0.5, 0.94]), L([0.24, 0.42], [0.76, 0.42])]);
  S("sin-quadrada", "Sinalização de emergência", "Sinalização quadrada (código e dimensão)", "D.8", 46, placaD([R(0.05, 0.05, 0.95, 0.95)]));
  S("glp", "Vasos e tanques", "Central de GLP", "D.9", 47, junta(V.apply(null, arco(0.5, 0.5, 0.46, 0, 300, 5)), [0, 60, 120].map(function (g) { var a = g * PI / 180; return L([0.5 - 0.46 * Math.cos(a), 0.5 - 0.46 * Math.sin(a)], [0.5 + 0.46 * Math.cos(a), 0.5 + 0.46 * Math.sin(a)]); })));
  S("rota-inicio", "Rotas de fuga", "Início do fluxo da rota de fuga", "D.12", 48, junta(CC(0.12, 0.5, 0.1), L([0.22, 0.5], [0.4, 0.5]), L([0.48, 0.5], [0.66, 0.5]), P([0.98, 0.5], [0.72, 0.66], [0.72, 0.34])));
  S("rota-meio", "Rotas de fuga", "Direção do fluxo da rota de fuga", "D.12", 48, junta(L([0.02, 0.5], [0.2, 0.5]), L([0.28, 0.5], [0.46, 0.5]), L([0.54, 0.5], [0.68, 0.5]), P([0.98, 0.5], [0.72, 0.66], [0.72, 0.34])));
  S("rota-fim", "Rotas de fuga", "Final da rota de fuga", "D.12", 48, junta(L([0.02, 0.5], [0.2, 0.5]), L([0.28, 0.5], [0.46, 0.5]), P([0.8, 0.5], [0.54, 0.66], [0.54, 0.34]), L([0.88, 0.2], [0.88, 0.8]), L([0.96, 0.2], [0.96, 0.8])));
  S("chave-principal", "Sistemas elétricos", "Chave elétrica principal", "D.13", 48, [R(0.1, 0.1, 0.9, 0.9), P([0.1, 0.1], [0.9, 0.1], [0.9, 0.9])]);
  S("pcf-60", "Compartimentação", "Porta corta-fogo P-60", "D.14", 49, folhaPCF("P-60"));
  S("pcf-90", "Compartimentação", "Porta corta-fogo P-90", "D.14", 49, folhaPCF("P-90"));
  S("pcf-120", "Compartimentação", "Porta corta-fogo P-120", "D.14", 49, folhaPCF("P-120"));
  S("parede-cf", "Compartimentação", "Parede corta-fogo", "D.15", 49, [RC(0, 0.34, 1, 0.66)]);
  S("parede-comp", "Compartimentação", "Parede de compartimentação", "D.15", 49, junta(R(0, 0.34, 1, 0.66), [0.1, 0.3, 0.5, 0.7].map(function (x) { return L([x, 0.34], [x + 0.2, 0.66]); })));
  S("damper-cf", "Controle de fumaça", "Dâmper corta-fogo", "D.16", 49, [R(0.05, 0.2, 0.95, 0.8), L([0.05, 0.2], [0.95, 0.8]), CC(0.5, 0.5, 0.1)]);
  S("elev-emergencia", "Elevadores", "Elevador de emergência", "D.18", 50, [R(0.06, 0.06, 0.94, 0.94), L([0.06, 0.06], [0.94, 0.94]), L([0.06, 0.94], [0.94, 0.06]), P([0.06, 0.06], [0.94, 0.06], [0.5, 0.5]), P([0.06, 0.94], [0.94, 0.94], [0.5, 0.5])]);
  S("viatura", "Outros", "Acesso de viatura na edificação e espaço destinado ao uso coletivo", "D.19", 50, [R(0.02, 0.2, 0.98, 0.8), X(0.5, 0.34, 0.32, "CB")]);
  S("antipanico", "Outros", "Barra antipânico", "D.19", 50, [L([0.02, 0.36], [0.98, 0.36]), P([0.12, 0.36], [0.3, 0.64], [0.48, 0.36]), P([0.52, 0.36], [0.7, 0.64], [0.88, 0.36])]);
  S("shaft", "Outros", "Shafts protegidos", "D.19", 50, junta(R(0.06, 0.06, 0.94, 0.94), RC(0.06, 0.06, 0.5, 0.5), RC(0.5, 0.5, 0.94, 0.94)));

  /* ------------------------------------------------------------ PLACAS da IT 15 (Anexo B) */
  /* cores da Tabela 3 (RGB do texto). Fotoluminescente: o tom claro é critério de desenho; a norma pede a propriedade, não a cor. */
  var COR = { vermelho: "#FF0017", amarelo: "#FFFF00", verde: "#003D00", preto: "#000000", branco: "#FFFFFF", foto: "#F2F7DC" };
  var FORMA = { circ: "circular", tri: "triangular", quad: "quadrada", ret: "retangular" };
  /* traço grosso com ponta redonda = o que faz a figura humana e as setas; na placa 3D vira quadrilátero + disco */
  function G(w) { return { l: [].slice.call(arguments, 1), w: w }; }
  function dx(ps, d, k, dy) { return mover(ps, d, dy || 0, k); }
  /* pessoa saindo pela porta, para a direita, em caixa 1×1 */
  var PORTA = [G(0.05, [0.16, 0.1], [0.16, 0.92], [0.8, 0.92], [0.8, 0.8]), G(0.05, [0.8, 0.22], [0.8, 0.1])];
  var CORRE = [CC(0.56, 0.78, 0.075), G(0.12, [0.5, 0.62], [0.44, 0.42]), G(0.065, [0.5, 0.64], [0.66, 0.54], [0.76, 0.62]), G(0.065, [0.48, 0.64], [0.34, 0.6], [0.28, 0.46]), G(0.08, [0.44, 0.42], [0.6, 0.34], [0.58, 0.14]), G(0.08, [0.43, 0.42], [0.36, 0.26], [0.2, 0.22])];
  var FUGA = PORTA.concat(CORRE);
  function espelha(ps, larg) { larg = larg || 1; return ps.map(function (o) { var r = {}; Object.keys(o).forEach(function (c) { r[c] = o[c]; }); ["l", "p", "v"].forEach(function (c) { if (o[c]) r[c] = o[c].map(function (z) { return [larg - z[0], z[1]]; }); }); ["c", "cc"].forEach(function (c) { if (o[c]) r[c] = [larg - o[c][0], o[c][1], o[c][2]]; }); return r; }); }
  function setaG(ang) {   /* seta grossa em caixa 1×1, ângulo em graus (0 = direita) */
    var a = ang * PI / 180, c = Math.cos(a), s = Math.sin(a);
    function q(x, y) { return [0.5 + x * c - y * s, 0.5 + x * s + y * c]; }
    return [{ p: [q(-0.34, -0.07), q(0.08, -0.07), q(0.0, -0.2), q(0.13, -0.2), q(0.36, 0), q(0.13, 0.2), q(0.0, 0.2), q(0.08, 0.07), q(-0.34, 0.07)] }];
  }
  var DEGRAU = [G(0.08, [0.08, 0.84], [0.3, 0.84], [0.3, 0.62], [0.52, 0.62], [0.52, 0.4], [0.74, 0.4], [0.74, 0.18], [0.94, 0.18])];
  var SDESCE = mover(setaG(-45), 0.42, 0.42, 0.55), SSOBE = mover(setaG(135), 0.42, 0.42, 0.55);
  var CADEIRA = [CC(0.4, 0.86, 0.07), G(0.08, [0.4, 0.74], [0.42, 0.46], [0.66, 0.44], [0.76, 0.2], [0.86, 0.22]), G(0.055, [0.42, 0.6], [0.62, 0.6]), { l: arco(0.42, 0.3, 0.22, 130, 350), w: 0.055 }];
  var CHAMA = { p: [[0.5, 0.94], [0.6, 0.72], [0.7, 0.8], [0.8, 0.5], [0.76, 0.24], [0.6, 0.08], [0.4, 0.08], [0.24, 0.24], [0.22, 0.5], [0.34, 0.66], [0.4, 0.56]] };
  var CHAMA_IN = { p: [[0.52, 0.52], [0.62, 0.34], [0.56, 0.16], [0.44, 0.16], [0.38, 0.32]], cor: "fundo" };
  function tx(x, y, h, s, m) { return X(x, y, h, s, m); }
  var EXTINTOR = [{ p: [[0.36, 0.06], [0.66, 0.06], [0.66, 0.62], [0.6, 0.7], [0.42, 0.7], [0.36, 0.62]] }, RC(0.46, 0.7, 0.56, 0.8), G(0.05, [0.34, 0.9], [0.66, 0.84]), G(0.05, [0.5, 0.82], [0.34, 0.8], [0.26, 0.62], [0.26, 0.36])];
  function porta2(dir) { return CORRE.map(function (o) { return o; }).concat([G(0.05, [0.9, 0.08], [0.9, 0.92]), G(0.05, [0.8, 0.5], [0.8, 0.66])]); }
  var CAVEIRA = [CC(0.5, 0.62, 0.22), RC(0.4, 0.34, 0.6, 0.5), { cc: [0.42, 0.62, 0.06], cor: "fundo" }, { cc: [0.58, 0.62, 0.06], cor: "fundo" }, G(0.06, [0.2, 0.06], [0.8, 0.3]), G(0.06, [0.2, 0.3], [0.8, 0.06])];
  var TREVO = [CC(0.5, 0.42, 0.07)].concat([90, 210, 330].map(function (g) { return { p: arco(0.5, 0.42, 0.12, g - 30, g + 30, 6).concat(arco(0.5, 0.42, 0.36, g + 30, g - 30, 8)) }; }));
  var RAIO = [{ p: [[0.6, 0.92], [0.34, 0.5], [0.48, 0.5], [0.36, 0.06], [0.68, 0.56], [0.52, 0.56], [0.7, 0.92]] }];
  var ESPIRAL = (function () { var o = [], i, a, r; for (i = 0; i <= 60; i++) { a = i / 60 * 3 * 2 * PI; r = 0.08 + 0.27 * i / 60; o.push([0.5 + r * Math.cos(a), 0.48 + r * Math.sin(a)]); } o.push([0.85, 0.9]); return { l: o, w: 0.05 }; })();

  var PL = {}, PORDEM = [];
  /* forma "ret": prop = L/H; as primitivas vêm em caixa prop × 1. minL/minH = dimensão fixa da instrução (m) */
  function Z(cod, tipo, forma, prop, sig, onde, pag, prims, extra) {
    var o = { cod: cod, tipo: tipo, forma: forma, prop: prop, significado: sig, aplicacao: onde, prims: prims, fonte: "CBMMG IT 15, 1ª ed. (portaria 61/2020), Anexo B, p. " + pag, nivel: "N" }, k;
    if (extra) for (k in extra) o[k] = extra[k];
    PL[cod] = o; PORDEM.push(cod);
  }
  Z("P1", "proibicao", "circ", 1, "Proibido fumar", "Todo local onde fumar pode aumentar o risco de incêndio.", 16, [{ p: [[0.22, 0.42], [0.62, 0.42], [0.62, 0.5], [0.22, 0.5]] }, RC(0.65, 0.42, 0.7, 0.5), RC(0.73, 0.42, 0.78, 0.5), G(0.03, [0.68, 0.56], [0.66, 0.64], [0.72, 0.7], [0.7, 0.78])]);
  Z("P2", "proibicao", "circ", 1, "Proibido produzir chama", "Todo local onde a utilização de chama pode aumentar o risco de incêndio.", 16, [G(0.05, [0.3, 0.26], [0.54, 0.56])].concat(mover([CHAMA], 0.42, 0.44, 0.36)));
  Z("P3", "proibicao", "circ", 1, "Proibido utilizar água para apagar o fogo", "Toda situação onde o uso de água for impróprio para extinguir o fogo.", 16, [{ p: [[0.24, 0.62], [0.46, 0.74], [0.58, 0.56], [0.4, 0.44]] }, CC(0.6, 0.5, 0.025), CC(0.66, 0.42, 0.025), CC(0.58, 0.4, 0.025)].concat(mover([CHAMA], 0.5, 0.18, 0.26)));
  Z("P4", "proibicao", "circ", 1, "Proibido utilizar elevador em caso de incêndio", "Nos locais de acesso aos elevadores comuns e monta-cargas.", 16, [G(0.035, [0.3, 0.24], [0.3, 0.66], [0.7, 0.66], [0.7, 0.24], [0.3, 0.24]), CC(0.5, 0.56, 0.045), G(0.07, [0.5, 0.48], [0.5, 0.32]), P([0.36, 0.72], [0.46, 0.72], [0.41, 0.82]), P([0.54, 0.82], [0.64, 0.82], [0.59, 0.72])]);
  Z("P5", "proibicao", "circ", 1, "Proibido obstruir este local", "Locais sujeitos a depósito de mercadorias onde a obstrução prejudica saídas, rotas de fuga ou equipamentos.", 16, [0.24, 0.52].reduce(function (o, x) { return o.concat([G(0.03, [x, 0.36], [x, 0.66], [x + 0.24, 0.66], [x + 0.24, 0.36], [x, 0.36]), G(0.03, [x + 0.08, 0.36], [x + 0.08, 0.66]), G(0.03, [x + 0.16, 0.36], [x + 0.16, 0.66])]); }, []));
  function alerta(ps) { return mover(ps, 0.26, 0.1, 0.48); }
  Z("A1", "alerta", "tri", 1, "Alerta geral", "Sempre que não houver símbolo específico de alerta; acompanhada de mensagem escrita específica.", 17, alerta([{ p: [[0.42, 0.94], [0.58, 0.94], [0.55, 0.3], [0.45, 0.3]] }, CC(0.5, 0.14, 0.09)]));
  Z("A2", "alerta", "tri", 1, "Cuidado, risco de incêndio", "Próximo a locais com materiais altamente inflamáveis.", 17, alerta([CHAMA, CHAMA_IN]));
  Z("A3", "alerta", "tri", 1, "Cuidado, risco de explosão", "Próximo a locais com materiais ou gases que oferecem risco de explosão.", 17, alerta([CC(0.5, 0.34, 0.16)].concat([20, 50, 80, 110, 140, 170].map(function (g) { var a = g * PI / 180; return { p: [[0.5 + 0.2 * Math.cos(a - 0.2), 0.34 + 0.2 * Math.sin(a - 0.2)], [0.5 + 0.58 * Math.cos(a), 0.34 + 0.58 * Math.sin(a)], [0.5 + 0.2 * Math.cos(a + 0.2), 0.34 + 0.2 * Math.sin(a + 0.2)]] }; }))));
  Z("A4", "alerta", "tri", 1, "Cuidado, risco de corrosão", "Próximo a locais com materiais corrosivos.", 17, alerta([RC(0.1, 0.06, 0.9, 0.16), { p: [[0.2, 0.86], [0.62, 0.72], [0.6, 0.62], [0.18, 0.76]] }, CC(0.6, 0.52, 0.04), CC(0.6, 0.4, 0.04), CC(0.6, 0.28, 0.04), { p: [[0.3, 0.2], [0.8, 0.2], [0.72, 0.3], [0.5, 0.26], [0.36, 0.3]] }]));
  Z("A5", "alerta", "tri", 1, "Cuidado, risco de choque elétrico", "Próximo a instalações elétricas que oferecem risco de choque.", 17, alerta(RAIO));
  Z("A6", "alerta", "tri", 1, "Cuidado, risco de radiação", "Próximo a locais com materiais radioativos.", 17, alerta(TREVO));
  Z("A7", "alerta", "tri", 1, "Cuidado, risco de exposição a produtos tóxicos", "Próximo a locais com produtos tóxicos.", 17, alerta(CAVEIRA));
  var SX = "Saída de emergência", EX = "Escada de emergência";
  Z("S1", "orientacao", "ret", 1.5, SX, "Sentido (esquerda ou direita) de uma saída, especialmente em colunas. L = 1,5 H.", 18, dx(FUGA, 0.02, 0.86, 0.07).concat(dx(setaG(0), 0.84, 0.62, 0.19)));
  Z("S2", "orientacao", "ret", 2, SX, "Sentido (esquerda ou direita) de uma saída. L = 2,0 H.", 18, dx(FUGA, 0.08, 1).concat(dx(setaG(0), 1.04, 0.86, 0.07)), { espelha: true });
  Z("S3", "orientacao", "ret", 2, SX, "Acima da porta, para indicar o seu acesso.", 18, dx(FUGA, 0.08, 1).concat(dx(setaG(90), 1.04, 0.86, 0.07)));
  Z("S4", "orientacao", "ret", 2, SX, "Sentido do acesso a uma saída que não esteja aparente (subindo à direita).", 18, dx(FUGA, 0.08, 1).concat(dx(setaG(45), 1.04, 0.86, 0.07)));
  Z("S5", "orientacao", "ret", 2, SX, "Sentido de uma saída por rampa (subindo à esquerda).", 18, dx(setaG(135), 0.06, 0.86, 0.07).concat(dx(espelha(FUGA), 0.94, 1)));
  Z("S6", "orientacao", "ret", 2, SX, "Sentido da saída na direção vertical (descendo à direita).", 18, dx(FUGA, 0.08, 1).concat(dx(setaG(-45), 1.04, 0.86, 0.07)));
  Z("S7", "orientacao", "ret", 2, SX, "Sentido da saída na direção vertical (descendo à esquerda).", 18, dx(setaG(225), 0.06, 0.86, 0.07).concat(dx(espelha(FUGA), 0.94, 1)));
  Z("S8", "orientacao", "ret", 2, EX, "Sentido de fuga no interior das escadas (desce à direita).", 18, dx(FUGA, 0.05, 1).concat(dx(DEGRAU.concat(SDESCE), 0.98, 0.96, 0.02)));
  Z("S9", "orientacao", "ret", 2, EX, "Sentido de fuga no interior das escadas (desce à esquerda).", 18, espelha(dx(FUGA, 0.05, 1).concat(dx(DEGRAU.concat(SDESCE), 0.98, 0.96, 0.02)), 2));
  Z("S10", "orientacao", "ret", 2, EX, "Sentido de fuga no interior das escadas (sobe à esquerda).", 18, dx(DEGRAU.concat(SSOBE), 0.05, 0.96, 0.02).concat(dx(espelha(FUGA), 0.97, 1)));
  Z("S11", "orientacao", "ret", 2, EX, "Sentido de fuga no interior das escadas (sobe à direita).", 18, espelha(dx(DEGRAU.concat(SSOBE), 0.05, 0.96, 0.02).concat(dx(espelha(FUGA), 0.97, 1)), 2));
  Z("S12", "orientacao", "ret", 2, SX, "Saída de emergência, com ou sem complementação do pictograma. Letra sempre > 50 mm.", 19, [tx(1, 0.29, 0.42, "SAÍDA")], { letraMin: 0.05, letra: 0.42 });
  Z("S13", "orientacao", "ret", 3, SX, "Saída de emergência com pictograma e seta. Letra sempre > 50 mm.", 19, [tx(0.78, 0.3, 0.4, "SAÍDA", 1.36)].concat(dx(FUGA, 1.46, 0.84, 0.08), dx(setaG(0), 2.26, 0.66, 0.17)), { letraMin: 0.05, letra: 0.4 });
  Z("S14", "orientacao", "ret", 2, SX, "Saída de emergência com pictograma. Letra sempre > 50 mm.", 19, [tx(0.64, 0.33, 0.34, "SAÍDA", 1.1)].concat(dx(FUGA, 1.2, 0.78, 0.11)), { letraMin: 0.05, letra: 0.34 });
  Z("S15", "orientacao", "ret", 2, "Saída de emergência acessível", "Saída de emergência, com cadeira de rodas, pictograma e seta.", 19, dx(CADEIRA, 0.02, 0.7, 0.15).concat(dx(FUGA, 0.66, 0.72, 0.14), dx(setaG(0), 1.32, 0.62, 0.19)));
  Z("S16", "orientacao", "ret", 3.4, "Saída de emergência acessível", "Saída de emergência, com texto, cadeira de rodas e seta. Letra sempre > 50 mm.", 19, [tx(0.78, 0.3, 0.4, "SAÍDA", 1.36)].concat(dx(CADEIRA, 1.44, 0.6, 0.2), dx(FUGA, 1.98, 0.7, 0.15), dx(setaG(0), 2.68, 0.64, 0.18)), { letraMin: 0.05, letra: 0.4 });
  Z("S17", "orientacao", "quad", 1, "Número do pavimento", "No interior da escada (patamar).", 19, [tx(0.5, 0.26, 0.48, "1º")], { texto: "1º" });
  Z("S18", "orientacao", "ret", 2, "Instrução de abertura da porta corta-fogo por barra antipânico", "Sobre a porta corta-fogo com barra antipânico.", 19, dx(porta2(), 0, 0.86, 0.07).concat([tx(1.44, 0.56, 0.2, "APERTE E", 1.0), tx(1.44, 0.24, 0.2, "EMPURRE", 1.0)]));
  Z("S19", "orientacao", "quad", 1, "Instrução de abertura da porta corta-fogo por barra antipânico", "Sobre a porta corta-fogo com barra antipânico, abrindo à direita.", 19, porta2());
  Z("S20", "orientacao", "quad", 1, "Instrução de abertura da porta corta-fogo por barra antipânico", "Sobre a porta corta-fogo com barra antipânico, abrindo à esquerda.", 19, espelha(porta2()));
  Z("S21", "orientacao", "quad", 1, "Acesso a um dispositivo para abertura de uma porta de saída", "Orienta a obter a chave ou o modo de abertura da saída.", 19, [{ p: (function () { var o = [], i; for (i = 0; i < 16; i++) { var r = i % 2 ? 0.28 : 0.44, a = i * PI / 8; o.push([0.5 + r * Math.cos(a), 0.52 + r * Math.sin(a)]); } return o; })() }, { p: [[0.36, 0.06], [0.58, 0.06], [0.66, 0.4], [0.62, 0.6], [0.4, 0.62], [0.32, 0.4]], cor: "fundo" }, { p: [[0.4, 0.06], [0.54, 0.06], [0.61, 0.4], [0.58, 0.55], [0.43, 0.57], [0.36, 0.4]] }]);
  Z("E1", "equipamento", "quad", 1, "Alarme sonoro", "Local de instalação do alarme de incêndio.", 20, [{ l: [[0.16, 0.38], [0.4, 0.38], [0.4, 0.64], [0.16, 0.64], [0.16, 0.38]], w: 0.05 }, { l: [[0.4, 0.42], [0.84, 0.24], [0.84, 0.78], [0.4, 0.6]], w: 0.05 }]);
  function acion(l1) { return [RC(0.28, 0.42, 0.72, 0.9), { cc: [0.5, 0.66, 0.17], cor: "fundo" }, CC(0.5, 0.66, 0.06), tx(0.5, 0.25, 0.1, l1), tx(0.5, 0.08, 0.1, "DE INCÊNDIO")]; }
  Z("E2", "equipamento", "quad", 1, "Comando manual de alarme de incêndio", "Ponto de acionamento do alarme, acompanhado da mensagem escrita.", 20, acion("ALARME"));
  Z("E3", "equipamento", "quad", 1, "Comando manual de bomba de incêndio", "Ponto de acionamento da bomba, acompanhado da mensagem escrita.", 20, acion("BOMBA"));
  Z("E4", "equipamento", "quad", 1, "Telefone ou interfone de emergência", "Posição do interfone para comunicação de emergência a uma central.", 20, [G(0.11, [0.36, 0.78], [0.34, 0.6], [0.46, 0.36], [0.62, 0.24]), G(0.16, [0.34, 0.8], [0.44, 0.76]), G(0.16, [0.6, 0.22], [0.68, 0.3])]);
  Z("E5", "equipamento", "quad", 1, "Extintor de incêndio", "Localização dos extintores de incêndio.", 20, EXTINTOR);
  Z("E6", "equipamento", "quad", 1, "Extintor de incêndio (com numeração)", "Localização dos extintores com informação complementar, por exemplo a numeração de controle.", 20, EXTINTOR.concat([tx(0.85, 0.06, 0.12, "1")]), { texto: "1" });
  Z("E7", "equipamento", "quad", 1, "Mangotinho", "Localização do mangotinho.", 20, [G(0.05, [0.26, 0.24], [0.26, 0.8]), G(0.05, [0.66, 0.24], [0.66, 0.8])].concat([0.34, 0.42, 0.5, 0.58].map(function (x) { return G(0.04, [x, 0.3], [x, 0.74]); }), [G(0.045, [0.66, 0.4], [0.8, 0.4], [0.8, 0.16]), G(0.04, [0.1, 0.52], [0.26, 0.52])]));
  Z("E8", "equipamento", "quad", 1, "Abrigo de mangueira e hidrante", "Abrigo da mangueira de incêndio, com ou sem hidrante no interior.", 20, [ESPIRAL]);
  Z("E9", "equipamento", "quad", 1, "Hidrante de incêndio", "Hidrante instalado fora do abrigo de mangueiras.", 20, [RC(0.2, 0.12, 0.38, 0.88), RC(0.62, 0.12, 0.8, 0.88), RC(0.38, 0.42, 0.62, 0.58)]);
  Z("E10", "equipamento", "quad", 1, "Coleção de equipamentos de combate a incêndio", "Conjunto de equipamentos (hidrante, alarme e extintores) no mesmo ponto.", 20, [{ p: arco(0.5, 0.36, 0.33, 0, 180, 20) }]);
  Z("E11", "equipamento", "quad", 1, "Válvula de controle do sistema de chuveiros automáticos", "Localização da válvula de controle do sistema.", 21, [RC(0.42, 0.84, 0.58, 0.94), { l: [[0.36, 0.82], [0.4, 0.52], [0.6, 0.52], [0.64, 0.82], [0.36, 0.82]], w: 0.04 }, RC(0.46, 0.4, 0.54, 0.52), RC(0.3, 0.34, 0.7, 0.4)].concat([0.32, 0.41, 0.5, 0.59, 0.68].map(function (x) { return CC(x, 0.24, 0.022); }), [0.28, 0.39, 0.5, 0.61, 0.72].map(function (x) { return CC(x, 0.13, 0.022); })));
  Z("E12", "equipamento", "quad", 1, "Sinalização de solo para equipamentos de combate a incêndio", "No piso, sob hidrantes e extintores, para evitar a obstrução.", 21, [], { fixaL: 1.0, fixaH: 1.0, borda: 0.15, solo: true });
  Z("E13", "equipamento", "quad", 1, "Seta à esquerda para o equipamento", "Acompanhada do símbolo do equipamento oculto.", 21, setaG(180));
  Z("E14", "equipamento", "quad", 1, "Seta à direita para o equipamento", "Acompanhada do símbolo do equipamento oculto.", 21, setaG(0));
  Z("E15", "equipamento", "quad", 1, "Seta diagonal à esquerda para o equipamento", "Acompanhada do símbolo do equipamento oculto.", 21, setaG(225));
  Z("E16", "equipamento", "quad", 1, "Seta diagonal à direita para o equipamento", "Acompanhada do símbolo do equipamento oculto.", 21, setaG(-45));
  Z("M1", "mensagem", "quad", 1, "Sistemas de proteção contra incêndio existentes na edificação", "Na entrada principal da edificação.", 23, [tx(0.5, 0.82, 0.055, "ESTA EDIFICAÇÃO POSSUI:"), tx(0.5, 0.7, 0.05, "EXTINTORES DE INCÊNDIO"), tx(0.5, 0.62, 0.05, "ILUMINAÇÃO DE EMERGÊNCIA"), tx(0.5, 0.54, 0.05, "SINALIZAÇÃO DE EMERGÊNCIA"), tx(0.5, 0.36, 0.05, "EM CASO DE EMERGÊNCIA:"), tx(0.5, 0.22, 0.07, "BOMBEIROS 193")], { lerModelo: true });
  Z("M2", "mensagem", "ret", 2, "Lotação máxima admitida no recinto de reunião de público", "Nas entradas principais dos recintos de reunião de público.", 23, [tx(1, 0.66, 0.16, "LOTAÇÃO MÁXIMA:"), tx(1, 0.4, 0.14, "__ PESSOAS SENTADAS"), tx(1, 0.16, 0.14, "__ PESSOAS EM PÉ")], { lerModelo: true });
  Z("M3", "mensagem", "ret", 2, "Aperte e empurre o dispositivo de abertura da porta", "Nas portas de saída com dispositivo antipânico.", 23, [tx(1, 0.56, 0.28, "APERTE E"), tx(1, 0.14, 0.28, "EMPURRE")]);
  Z("M4", "mensagem", "ret", 3, "Manter a porta corta-fogo fechada", "Nas portas corta-fogo das saídas de emergência.", 23, [tx(1.5, 0.54, 0.24, "PORTA CORTA-FOGO"), tx(1.5, 0.16, 0.2, "MANTENHA FECHADA")]);
  Z("M5", "mensagem", "ret", 2.5, "Saída de emergência e rota de fuga específica", "Rota de fuga específica do plano de abandono.", 23, dx(setaG(225), 0.02, 0.84, 0.08).concat(dx(espelha(FUGA), 0.84, 0.92, 0.04), [tx(2.12, 0.72, 0.13, "ROTA DE", 0.66), tx(2.12, 0.54, 0.13, "FUGA"), C(2.12, 0.27, 0.16), tx(2.12, 0.18, 0.18, "1")]));
  Z("C1", "continuada", "ret", 200 / 70, "Direção da rota de saída", "Nas paredes, junto ao piso, ou nos pisos de rotas de saída.", 24, [{ p: [[0.2, 0.4], [2.0, 0.4], [1.86, 0.16], [2.16, 0.16], [2.62, 0.5], [2.16, 0.84], [1.86, 0.84], [2.0, 0.6], [0.2, 0.6]] }], { fixaL: 0.2, fixaH: 0.07 });
  [["C2", 0], ["C3", 180], ["C4", 45], ["C5", 135], ["C6", 225], ["C7", -45]].forEach(function (c) { Z(c[0], "continuada", "quad", 1, "Direção da rota de saída", "Complementa uma sinalização básica de orientação e salvamento.", 24, setaG(c[1])); });
  function zebra() { var o = [], i; for (i = -2; i < 12; i++) { var x = i * 0.5, p = [[x, 0], [x + 0.25, 0], [x + 1.25, 1], [x + 1, 1]]; o.push({ p: p, recorta: true }); } return o; }
  Z("O1", "obstaculo", "ret", 5, "Obstáculo (há iluminação de emergência)", "Pilares, vigas, muretas e outros obstáculos à circulação.", 25, zebra(), { fixaL: 0.5, fixaH: 0.1, cores: ["amarelo", "preto"] });
  Z("O2", "obstaculo", "ret", 5, "Obstáculo (sem iluminação de emergência)", "Pilares, vigas, muretas e outros obstáculos à circulação.", 25, zebra(), { fixaL: 0.5, fixaH: 0.1, cores: ["foto", "vermelho"] });

  /* cores por tipo: [fundo, pictograma, faixa] */
  var CT = { proibicao: ["branco", "preto", "vermelho"], alerta: ["amarelo", "preto", "preto"], orientacao: ["verde", "foto", null], equipamento: ["vermelho", "foto", null], mensagem: ["verde", "foto", null], continuada: ["verde", "foto", null] };
  function cores(z) { return z.cores ? [z.cores[0], z.cores[1], null] : (z.solo ? ["vermelho", "foto", "amarelo"] : CT[z.tipo]); }

  /* ------------------------------------------------------------ DIMENSÕES (IT 15, Anexo A) */
  var DIST = [4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 30];
  var TAB1 = {   /* mm, Tabela 1 (p. 13) */
    circ: [101, 151, 202, 252, 303, 353, 404, 454, 505, 606, 706, 757], tri: [136, 204, 272, 340, 408, 476, 544, 612, 680, 816, 951, 1019],
    quad: [89, 134, 179, 224, 268, 313, 358, 402, 447, 537, 626, 671], ret: [63, 95, 126, 158, 190, 221, 253, 285, 316, 379, 443, 474]   /* ret: a altura H, para L = 2H */
  };
  /* dimensão mínima da placa para ser lida de `dist` metros, em mm: { larg, alt, fonte }. A coluna do retângulo vale para L = 2H; com
     outra proporção vale a fórmula da área (A > L²/2000), e a maior das duas alturas. Placa com texto respeita também a letra mínima. */
  function dimPlaca(cod, dist) {
    var z = PL[cod]; if (!z) return null;
    if (z.fixaL) return { larg: z.fixaL * 1000, alt: z.fixaH * 1000, fonte: z.fonte, nivel: "N", fixa: true };
    var L0 = Math.max(4, Number(dist) || 4), i = 0;
    if (L0 > 30) {
      if (L0 >= 50) return { larg: 0, alt: 0, erro: "a instrução só dimensiona placa até 50 m de distância", fonte: "IT 15 5.1.1" };
      i = -1;
    } else while (DIST[i] < L0 - 1e-9) i++;
    var area = L0 * L0 / 2000, a, b;   /* m² */
    if (z.forma === "circ") a = b = i < 0 ? Math.sqrt(4 * area / PI) * 1000 : TAB1.circ[i];
    else if (z.forma === "tri") { a = i < 0 ? Math.sqrt(4 * area / Math.sqrt(3)) * 1000 : TAB1.tri[i]; b = a * Math.sqrt(3) / 2; }
    else if (z.forma === "quad") a = b = i < 0 ? Math.sqrt(area) * 1000 : TAB1.quad[i];
    else { b = Math.sqrt(area / z.prop) * 1000; if (i >= 0 && Math.abs(z.prop - 2) < 1e-9) b = Math.max(b, TAB1.ret[i]); a = b * z.prop; }
    var fonte = "CBMMG IT 15, Anexo A, Tabela 1";
    if (z.letraMin && z.letra) { var h = Math.max(z.letraMin * 1000 + 1, L0 * 1000 / 125); if (b * z.letra < h) { b = h / z.letra; a = b * z.prop; fonte += " e letra mínima (Tabela 2; SAÍDA com letra maior que 50 mm, Anexo B)"; } }
    return { larg: Math.ceil(a - 1e-6), alt: Math.ceil(b - 1e-6), fonte: fonte, nivel: "N", distancia: L0 };
  }

  /* ------------------------------------------------------------ LETRA DE TRAÇO (placa em 3D e SVG sem fonte) */
  var FT = {   /* grade 4 × 6, traços separados por espaço, pontos "xy" */
    A: "00 26 40|1232", B: "00 06 36 45 44 33 03|33 42 41 30 00", C: "45 36 16 05 01 10 30 41", D: "00 06 26 44 42 20 00", E: "40 00 06 46|0333", F: "00 06 46|0333", G: "45 36 16 05 01 10 30 41 43 23", H: "00 06|40 46|0343",
    I: "20 26", J: "01 10 20 31 36", K: "00 06|46 03 40", L: "06 00 40", M: "00 06 23 46 40", N: "00 06 40 46", O: "10 01 05 16 36 45 41 30 10", P: "00 06 36 45 44 33 03", Q: "10 01 05 16 36 45 41 30 10|2240", R: "00 06 36 45 44 33 03|2340",
    S: "45 36 16 05 04 13 33 42 41 30 10 01", T: "06 46|2620", U: "06 01 10 30 41 46", V: "06 20 46", W: "06 10 23 30 46", X: "00 46|06 40", Y: "06 23 46|2320", Z: "06 46 00 40",
    "0": "10 01 05 16 36 45 41 30 10", "1": "05 26 20", "2": "05 16 36 45 44 00 40", "3": "06 46 23 42 41 30 10 01", "4": "30 36 02 42", "5": "46 06 04 34 43 41 30 00", "6": "36 16 05 01 10 30 41 42 33 02", "7": "06 46 10", "8": "13 04 05 16 36 45 44 33 13 02 01 10 30 41 42 33", "9": "10 30 41 45 36 16 05 04 13 43",
    ":": "22 22|24 24", "-": "0333", "_": "0040", ".": "2020", ",": "2120", "º": "15 26 35 24 15", "/": "0046"
  };
  var BASE = { "Á": "A", "Ã": "A", "Â": "A", "À": "A", "É": "E", "Ê": "E", "Í": "I", "Ó": "O", "Õ": "O", "Ô": "O", "Ú": "U", "Ç": "C" };
  /* avanço de cada letra (em altura de maiúscula): o "I" e a pontuação são estreitos, senão "SAÍDA" sai com um buraco no meio */
  function avanco(c) { return /[IÍ:.,1]/.test(c) ? 0.42 : (c === " " ? 0.5 : (/[MW]/.test(c) ? 0.92 : 0.84)); }
  function larguraTraco(s, h) { var w = 0, i; for (i = 0; i < String(s).length; i++) w += avanco(String(s).charAt(i)); return (w - 0.18) * h; }
  /* traços do texto centrado em x, base em y, altura de maiúscula h; passa de larguraMax → condensa só na largura (a altura é a da norma) */
  function tracosTexto(x, y, h, s, larguraMax) {
    s = String(s).toUpperCase(); var L0 = larguraTraco(s, h), kx = larguraMax && L0 > larguraMax ? larguraMax / L0 : 1, cx = x - L0 * kx / 2, o = [], i, w = h * 0.17;
    for (i = 0; i < s.length; i++) {
      var ch = s.charAt(i), g = FT[BASE[ch] || ch], av = avanco(ch), gl = av === 0.92 ? 0.74 : 0.66, x0 = cx + (av === 0.42 ? -0.21 * h * kx : 0);
      if (g) g.split("|").forEach(function (t) {
        var ps = t.indexOf(" ") < 0 && t.length === 4 ? [t.slice(0, 2), t.slice(2)] : t.split(" ");
        o.push({ l: ps.map(function (q) { return [x0 + Number(q.charAt(0)) / 4 * h * gl * kx, y + Number(q.charAt(1)) / 6 * h]; }), w: ch === "º" ? w * 0.5 : w });
      });
      var ac = { "Á": 1, "É": 1, "Í": 1, "Ó": 1, "Ú": 1 }[ch] ? [[0.3, 1.14], [0.42, 1.28]] : ({ "Ã": 1, "Õ": 1 }[ch] ? [[0.12, 1.14], [0.26, 1.24], [0.4, 1.14], [0.54, 1.24]] : ({ "Â": 1, "Ê": 1, "Ô": 1 }[ch] ? [[0.16, 1.14], [0.33, 1.28], [0.5, 1.14]] : (ch === "À" ? [[0.24, 1.28], [0.36, 1.14]] : (ch === "Ç" ? [[0.33, 0], [0.36, -0.16], [0.24, -0.2]] : null))));
      if (ac) o.push({ l: ac.map(function (q) { return [x0 + q[0] * h * kx, y + q[1] * h]; }), w: w * 0.8 });
      cx += av * h * kx;
    }
    return o;
  }

  /* ------------------------------------------------------------ PLACA COMO POLÍGONOS (vale para o SVG e para o 3D) */
  function contornoForma(f, prop) {
    if (f === "circ") return arco(0.5, 0.5, 0.5, 0, 352.5, 47);
    if (f === "tri") return [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]];
    return ret(0, 0, prop || 1, 1);
  }
  function pontos(o) {   /* traço grosso → quadriláteros + discos nas pontas */
    var out = [], w = o.w / 2, i, p = o.l;
    for (i = 0; i + 1 < p.length; i++) {
      var a = p[i], b = p[i + 1], d = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); if (d < 1e-9) continue;
      var nx = -(b[1] - a[1]) / d * w, ny = (b[0] - a[0]) / d * w;
      out.push([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]);
    }
    p.forEach(function (q) { out.push(arco(q[0], q[1], w, 0, 330, 11)); });
    return out;
  }
  function recorta(poly, x1) {   /* Sutherland–Hodgman nos dois lados verticais (a zebra passa da placa) */
    function corta(P0, dentro, cruza) { var o = [], i; for (i = 0; i < P0.length; i++) { var a = P0[i], b = P0[(i + 1) % P0.length], da = dentro(a), db = dentro(b); if (da) o.push(a); if (da !== db) o.push(cruza(a, b)); } return o; }
    function em(x) { return function (a, b) { var t = (x - a[0]) / (b[0] - a[0]); return [x, a[1] + (b[1] - a[1]) * t]; }; }
    var r = corta(poly, function (q) { return q[0] >= 0; }, em(0)); return r.length ? corta(r, function (q) { return q[0] <= x1; }, em(x1)) : r;
  }
  /* partes(cod, {texto}) → [{ cor:"verde", polys:[[[x,y]…]…], camada:0|1|2 }] em caixa prop × 1 (tri: 1 × 0,866) */
  function partes(cod, o) {
    var z = PL[cod]; if (!z) return []; o = o || {};
    var K = cores(z), f = contornoForma(z.forma, z.prop), out = [], prims = z.prims, faixa;
    if (z.solo) { out.push({ cor: "amarelo", camada: 0, polys: [f] }, { cor: "vermelho", camada: 1, polys: [ret(z.borda, z.borda, 1 - z.borda, 1 - z.borda)] }); return out; }
    if (z.tipo === "proibicao") { out.push({ cor: K[2], camada: 0, polys: [f] }, { cor: K[0], camada: 1, polys: [arco(0.5, 0.5, 0.4, 0, 352.5, 47)] }); }
    else if (z.tipo === "alerta") { out.push({ cor: K[2], camada: 0, polys: [f] }, { cor: K[0], camada: 1, polys: [[[0.11, 0.063], [0.89, 0.063], [0.5, 0.739]]] }); }
    else out.push({ cor: K[0], camada: 0, polys: [f] });
    if (o.texto != null && z.texto) prims = prims.map(function (p) { return p.t && p.t[3] === z.texto ? { t: [p.t[0], p.t[1], p.t[2], o.texto, p.t[4]] } : p; });
    if (o.linhas && o.linhas.length) { var h = Math.min(0.1, 0.8 / o.linhas.length / 1.7); prims = o.linhas.map(function (s, i) { return X((z.prop || 1) / 2, 0.92 - (i + 1) * h * 1.6, h, s); }); }
    var pic = [], fd = [], fd2 = [];
    prims.forEach(function (p) {
      var alvo = p.cor === "fundo" ? fd : (fd.length ? fd2 : pic);
      if (p.p) alvo.push(p.recorta ? recorta(p.p, z.prop) : p.p);
      else if (p.cc) alvo.push(arco(p.cc[0], p.cc[1], p.cc[2], 0, 345, 23));
      else if (p.c) pontos({ l: arco(p.c[0], p.c[1], p.c[2], 0, 360, 24), w: 0.04 }).forEach(function (q) { alvo.push(q); });
      else if (p.l) pontos({ l: p.l, w: p.w || 0.04 }).forEach(function (q) { alvo.push(q); });
      else if (p.t) tracosTexto(p.t[0], p.t[1], p.t[2], p.t[3], p.t[4] || (z.prop || 1) * 0.92).forEach(function (t) { pontos(t).forEach(function (q) { alvo.push(q); }); });
    });
    pic = pic.filter(function (q) { return q.length > 2; });
    if (pic.length) out.push({ cor: K[1], camada: 2, polys: pic });
    if (fd.length) out.push({ cor: K[0], camada: 3, polys: fd });
    if (fd2.length) out.push({ cor: K[1], camada: 4, polys: fd2 });
    /* a barra diametral da proibição fica POR CIMA do pictograma */
    if (z.tipo === "proibicao") { faixa = 0.42 * Math.SQRT1_2; out.push({ cor: K[2], camada: 5, polys: [pontos({ l: [[0.5 - faixa, 0.5 + faixa], [0.5 + faixa, 0.5 - faixa]], w: 0.09 })[0]] }); }
    return out;
  }
  function pontosSvg(p, k, oy) { return p.map(function (q) { return n(q[0] * k) + "," + n(oy - q[1] * k); }).join(" "); }
  function svgPlaca(cod, alt, o) {
    var z = PL[cod]; if (!z) return ""; var k = alt || 100, H = z.forma === "tri" ? k * Math.sqrt(3) / 2 : k, W = k * (z.forma === "ret" ? z.prop : 1);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + n(W) + " " + n(H) + '" width="' + n(W) + '" height="' + n(H) + '"><title>' + esc(cod + " " + z.significado) + "</title>" + partes(cod, o).map(function (g) {
      return g.polys.map(function (p) { return '<polygon points="' + pontosSvg(p, k, H) + '" fill="' + COR[g.cor] + '"/>'; }).join("");
    }).join("") + "</svg>";
  }

  /* ------------------------------------------------------------ SÍMBOLO DE PLANTA */
  /* corpo SVG em mm: canto inferior esquerdo em (x, y+tam) do papel (y para baixo) */
  function corpo(id, x, y, tam, cor, pena, o) {
    var s = D[id]; if (!s) return ""; o = o || {}; cor = cor || "#c00000"; pena = pena || 0.18;
    function pt(L0) { return L0.map(function (q) { return n(x + q[0] * tam) + "," + n(y + (1 - q[1]) * tam); }).join(" "); }
    var tr = ' fill="none" stroke="' + cor + '" stroke-width="' + n(pena) + '" stroke-linejoin="round" stroke-linecap="round"/>', ch = ' fill="' + cor + '" stroke="none"/>';
    var out = o.fundo === false ? "" : s.prims.filter(function (p) { return p.v || p.c; }).slice(0, 1).map(function (p) { return p.v ? '<polygon points="' + pt(p.v) + '" fill="#fff" stroke="none"/>' : '<circle cx="' + n(x + p.c[0] * tam) + '" cy="' + n(y + (1 - p.c[1]) * tam) + '" r="' + n(p.c[2] * tam) + '" fill="#fff" stroke="none"/>'; }).join("");
    s.prims.forEach(function (p) {
      if (p.l) out += '<polyline points="' + pt(p.l) + '"' + tr; else if (p.v) out += '<polygon points="' + pt(p.v) + '"' + tr; else if (p.p) out += '<polygon points="' + pt(p.p) + '"' + ch;
      else if (p.c || p.cc) { var c = p.c || p.cc; out += '<circle cx="' + n(x + c[0] * tam) + '" cy="' + n(y + (1 - c[1]) * tam) + '" r="' + n(c[2] * tam) + '"' + (p.c ? tr : ch); }
      else if (p.t) out += '<text x="' + n(x + p.t[0] * tam) + '" y="' + n(y + (1 - p.t[1]) * tam) + '" font-size="' + n(p.t[2] * tam / 0.72) + '" font-family="Arial, Helvetica, sans-serif" text-anchor="middle" fill="' + cor + '">' + esc(p.t[3]) + "</text>";
    });
    return out;
  }
  function svg(id, tam, cor) { tam = tam || 40; return D[id] ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + n(-tam * 0.05) + " " + n(-tam * 0.05) + " " + n(tam * 1.1) + " " + n(tam * 1.1) + '" width="' + n(tam) + '" height="' + n(tam) + '"><title>' + esc(D[id].nome) + "</title>" + corpo(id, 0, 0, tam, cor, tam * 0.03) + "</svg>" : ""; }

  /* da família posta no modelo para o símbolo da instrução. va = valores avaliados. null = não é item do Bombeiro */
  var AG = [[/co2|carb/, "co2"], [/abc/, "abc"], [/p[oó].*\bbc|\bpqs|bc\b/, "bc"], [/espuma/, "espuma"], [/[aá]gua/, "agua"], [/classe k|\bk\b/, "k"], [/p[oó] d|\bd\b/, "d"], [/halon/, "halon"]];
  function deFamilia(famId, va) {
    va = va || {}; famId = String(famId || "");
    if (va.Simbolo_IT03 && D[va.Simbolo_IT03]) return { id: va.Simbolo_IT03 };
    if (/extintor/i.test(famId)) { var t = String(va.Agente || "").toLowerCase(), i; for (i = 0; i < AG.length; i++) if (AG[i][0].test(t)) return { id: (va.Sobre_rodas ? "rod-" : "ext-") + AG[i][1] }; return { id: "ext-abc", presumido: true }; }
    if (/^inc-placa/.test(famId)) { var z = PL[String(va.Codigo_simbolo || "").toUpperCase()], f = z ? z.forma : "ret"; return { id: { circ: "sin-circular", tri: "sin-triangular", quad: "sin-quadrada", ret: "sin-retangular" }[f], codigo: String(va.Codigo_simbolo || ""), larg: Number(va.Largura) || 0, alt: Number(va.Altura) || 0, forma: f }; }
    if (famId === "inc-luminaria" || /ilumina.*emerg|bloco.*emerg/i.test(famId)) return { id: "ilum" };
    if (/hidrante-abrigo/.test(famId)) return { id: "hid-simples" };
    if (/sprinkler/.test(famId)) return { id: "spk" };
    if (/porta-corta-fogo/.test(famId)) { var c = Number(String(va.Classe_fogo || va.Tempo_fogo || "").replace(/\D/g, "")) || 0; return { id: c >= 120 ? "pcf-120" : (c >= 90 ? "pcf-90" : "pcf-60"), presumido: !c }; }
    return null;
  }

  var IncSimbolos = {
    VERSAO: 1, COR: COR, FORMA: FORMA, TAB1: TAB1, DIST: DIST,
    simbolos: function () { return ORDEM.slice(); }, simbolo: function (id) { return D[id] || null; }, grupos: function () { var o = []; ORDEM.forEach(function (k) { if (o.indexOf(D[k].grupo) < 0) o.push(D[k].grupo); }); return o; },
    placas: function () { return PORDEM.slice(); }, placa: function (c) { return PL[c] || null; }, coresPlaca: function (c) { return PL[c] ? cores(PL[c]) : null; },
    dimPlaca: dimPlaca, partes: partes, svgPlaca: svgPlaca, svg: svg, corpo: corpo, deFamilia: deFamilia, tracosTexto: tracosTexto, contorno: contornoForma, pontos: pontos
  };
  global.IncSimbolos = IncSimbolos;
  if (typeof module !== "undefined" && module.exports) module.exports = IncSimbolos;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
