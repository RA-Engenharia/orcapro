/* =====================================================================
 * infquimcena.js — MAPA DE CALOR DA QUÍMICA E DA EROSÃO DENTRO DA CENA 3D DO BIM (INF-H3, NativBIM Infra; prévia `?previa=modelador`).
 *
 *   InfQuimCena.ligar(cena, grade, campo, opcoes) -> ctrl | { ok:false, motivo }
 *     cena    = BIM.cenaApresentacao()  (THREE, scene); o mapa entra como um grupo da CENA, com as coordenadas do mundo (x, cota, z);
 *     grade   = { x0, z0, dx, nx, nz, zb, ativo }  a MESMA grade da simulação;
 *     campo   = Float32Array nx*nz (kg/ha, t/ha, ...);   opcoes = { rampa: "acumulo"|"erosao", max, rotulo }
 *   ctrl: setCampo(campo, max), destruir(), info { tris, max, rampa }.
 * NADA do modelo muda: a malha não é selecionável (raycast vazio), segue o relevo 6 cm acima, fica atrás dos prédios (sem escrever profundidade) e sai inteira em destruir().
 * Célula com valor 0 não é pintada (o terreno aparece). A rampa é a mesma dos mapas em planta (js/infaguaviz.js RAMPAS).
 * ===================================================================== */
(function (global) {
  "use strict";
  var RAMPAS = {
    acumulo: [[0, [253, 230, 138]], [0.5, [245, 158, 11]], [1, [120, 53, 15]]],
    erosao: [[0, [254, 226, 226]], [0.4, [248, 113, 113]], [0.75, [185, 28, 28]], [1, [69, 10, 10]]]
  };
  function cor(rampa, k) {
    var r = RAMPAS[rampa] || RAMPAS.acumulo; if (k < 0) k = 0; if (k > 1) k = 1;
    for (var i = 1; i < r.length; i++) if (k <= r[i][0]) { var a = r[i - 1], b = r[i], t = (k - a[0]) / (b[0] - a[0]); return [(a[1][0] + (b[1][0] - a[1][0]) * t) / 255, (a[1][1] + (b[1][1] - a[1][1]) * t) / 255, (a[1][2] + (b[1][2] - a[1][2]) * t) / 255]; }
    var u = r[r.length - 1][1]; return [u[0] / 255, u[1] / 255, u[2] / 255];
  }
  function maximo(g, campo) { var m = 0, c; for (c = 0; c < campo.length; c++) if (g.ativo[c] && campo[c] > m) m = campo[c]; return m > 0 ? m : 1; }

  function ligar(cena, g, campo, opcoes) {
    opcoes = opcoes || {};
    var T = cena && cena.THREE, sc = cena && cena.scene;
    if (!T || !sc) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
    if (!g || !g.nx || !g.zb || !campo) return { ok: false, motivo: "Sem grade ou sem campo para pintar." };
    var nx = g.nx, nz = g.nz, N = nx * nz, dx = g.dx, i, j, c, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), val = new Float32Array(N), idx = [];
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) { c = j * nx + i; pos[3 * c] = g.x0 + (i + 0.5) * dx; pos[3 * c + 1] = g.zb[c] + 0.06; pos[3 * c + 2] = g.z0 + (j + 0.5) * dx; }
    for (j = 0; j < nz - 1; j++) for (i = 0; i < nx - 1; i++) { var a = j * nx + i, b = a + 1, cc = a + nx, d = cc + 1; if (g.ativo[a] && g.ativo[b] && g.ativo[cc] && g.ativo[d]) idx.push(a, cc, b, b, cc, d); }
    if (!idx.length) return { ok: false, motivo: "A grade não tem células ativas vizinhas." };
    var geo = new T.BufferGeometry(), aV = new T.BufferAttribute(val, 1);
    geo.setAttribute("position", new T.BufferAttribute(pos, 3)); geo.setAttribute("aV", aV); geo.setAttribute("aC", new T.BufferAttribute(col, 3)); geo.setIndex(new T.BufferAttribute(new Uint32Array(idx), 1));
    var mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
      vertexShader: "attribute float aV;attribute vec3 aC;varying float vV;varying vec3 vC;void main(){vV=aV;vC=aC;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
      fragmentShader: "varying float vV;varying vec3 vC;void main(){if(vV<=0.0)discard;gl_FragColor=vec4(vC,0.86);}" });
    mat.name = "infquim-calor";
    var malha = new T.Mesh(geo, mat); malha.name = "infquim-calor"; malha.frustumCulled = false; malha.renderOrder = 22; malha.raycast = function () {}; malha.userData.infQuim = true;
    var grupo = new T.Group(); grupo.name = "infquim-cena"; grupo.add(malha); sc.add(grupo);
    var V = { ok: true, grupo: grupo, malha: malha, info: { tris: idx.length / 3, max: 1, rampa: opcoes.rampa || "acumulo" } }, vivo = true;
    V.setCampo = function (f, max) {
      if (!vivo) return; var mx = max > 0 ? max : maximo(g, f); V.info.max = mx;
      for (var k = 0; k < N; k++) { var v = g.ativo[k] ? f[k] : 0, q = v > 0 ? cor(V.info.rampa, v / mx) : [0, 0, 0]; val[k] = v > 0 ? 1 : 0; col[3 * k] = q[0]; col[3 * k + 1] = q[1]; col[3 * k + 2] = q[2]; }
      aV.needsUpdate = true; geo.getAttribute("aC").needsUpdate = true;
    };
    V.destruir = function () { if (!vivo) return; vivo = false; try { sc.remove(grupo); geo.dispose(); mat.dispose(); } catch (e) {} };
    V.setCampo(campo, opcoes.max);
    return V;
  }
  var API = { ligar: ligar, cor: cor, RAMPAS: RAMPAS };
  global.InfQuimCena = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
