/* =====================================================================
 * contrebaix.js — REBAIXAMENTO DE LENÇOL (NativBIM Contenção e geotecnia). Motor PURO (ES5, Node-testável).
 *   ContRebaix.calcular(e) → resultado NativCalc + { Q, Qd, R, rp, sistema, curva, ... }
 *
 * MÉTODO (regime permanente; formulário reunido em tese da PUC-Rio a partir de Urbano, 1999, e Velloso, 1977):
 *  - raio de influência de Sichardt R = 3000·s·√k (k em m/s), ou o do ensaio de bombeamento;
 *  - dois modelos: POÇO EQUIVALENTE (rp = √(A/π); livre Q = π·k·(H² − h²)/ln(R/rp); confinado Q = 2π·k·D·s/ln(R/rp)) e
 *    VALAS nos quatro lados (por metro de lado: livre k·(H² − h²)/(2R); confinado k·D·s/R). Vale a MAIOR vazão;
 *    o poço equivalente só entra quando ln(R/rp) ≥ 1 (abaixo disso a fórmula dispara e não descreve nada);
 *  - poço que não chega à camada impermeável: +25 %. Bomba e tubulação: +10 %;
 *  - capacidade do poço: q = k·2π·rw·h (Velloso, 1977, a favor da segurança); ponteira: 0,5 a 1 m³/h, rebaixamento até
 *    cerca de 5 m, espaçamento de 1 a 3 m.
 * ⚠ A fórmula pode errar a vazão por várias vezes (num caso publicado, 48 calculados contra 243 m³/h medidos): o k é
 *   que manda. Sem ensaio de bombeamento, é estimativa. Recalque de vizinhos NÃO é calculado.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, n) { if (v == null || !isFinite(v)) return "-"; return v.toFixed(n == null ? 2 : n).replace(".", ","); }
  function sci(v) { if (!(v > 0)) return "-"; var e = Math.floor(Math.log(v) / Math.LN10 + 1e-9); return br(v / Math.pow(10, e), 1) + "×10" + String(e).split("").map(function (c) { return c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹".charAt(Number(c)); }).join(""); }

  /* vazão pelos dois modelos, m³/s, sem majorações */
  function vazoes(p) {
    var s = p.H - p.h, lado = p.conf ? p.k * p.D * s / p.R : p.k * (p.H * p.H - p.h * p.h) / (2 * p.R);
    var valas = lado * 2 * (p.a + p.b), rp = Math.sqrt(p.a * p.b / Math.PI), L = Math.log(p.R / rp);
    var circ = L >= 1 ? (p.conf ? 2 * Math.PI * p.k * p.D * s / L : Math.PI * p.k * (p.H * p.H - p.h * p.h) / L) : null;
    return { porMetro: lado, valas: valas, circular: circ, rp: rp, Q: circ != null && circ > valas ? circ : valas, modelo: circ != null && circ > valas ? "circular" : "valas" };
  }

  /* carga (altura de água sobre o impermeável, ou carga piezométrica) a x metros da linha de poços, para fora */
  function cargaEm(r, x) {
    if (x >= r.R) return r.H;
    if (r.modelo === "circular") {
      var d = r.rp + Math.max(0, x), lg = Math.log(Math.max(r.R, d) / d);
      var v = r.conf ? r.H - r.Qbase * lg / (2 * Math.PI * r.k * r.D) : r.H * r.H - r.Qbase * lg / (Math.PI * r.k);
      v = r.conf ? v : Math.sqrt(Math.max(0, v));
      return Math.max(r.h, Math.min(r.H, v));
    }
    var t = Math.max(0, x) / r.R;
    return r.conf ? r.h + (r.H - r.h) * t : Math.sqrt(r.h * r.h + (r.H * r.H - r.h * r.h) * t);
  }

  function calcular(e) {
    e = e || {};
    var falha = function (m) { return { ok: false, motivo: m }; };
    if (!NC()) return falha("módulos de cálculo não carregados");
    var a = num(e.a, NaN), b = num(e.b, NaN), He = num(e.He, NaN), na = num(e.na, NaN), zi = num(e.zimp, NaN), k = num(e.k, NaN), folga = num(e.folga, 0.5), afast = num(e.afast, 1);
    var conf = e.aquifero === "confinado", ponteiras = e.sistema !== "pocos", topoConf = num(e.topo, null), Rdado = num(e.R, null);
    if (!(a > 0) || !(b > 0)) return falha("Informe o comprimento e a largura da escavação (m).");
    if (!(He > 0)) return falha("Informe a profundidade da escavação (m).");
    if (!(na >= 0)) return falha("Informe a profundidade do nível d'água (m).");
    if (!(k > 0 && k < 1)) return falha("Informe a permeabilidade k em m/s (ex.: areia fina 1e-5). Sem ela não há cálculo.");
    var alvo = He + folga;
    if (!(alvo > na)) return falha("O nível d'água já está abaixo do fundo da escavação com a folga: não é preciso rebaixar.");
    if (!(zi > alvo)) return falha("A camada impermeável está acima do nível que se quer atingir: rebaixar por poços não resolve. Avalie contenção estanque e esgotamento.");
    var D = null;
    if (conf) {
      if (!(topoConf != null && topoConf >= 0 && topoConf < zi)) return falha("Informe a profundidade do topo do aquífero confinado.");
      D = zi - topoConf; if (!(na < topoConf)) return falha("No aquífero confinado a carga d'água fica acima do topo dele. Se não, use aquífero livre.");
      if (alvo > topoConf) return falha("O nível pedido entra no aquífero confinado: o caso vira misto e não está implementado.");
    }
    var H = zi - na, h = zi - alvo, s = H - h;
    var R = Rdado != null && Rdado > 0 ? Rdado : 3000 * s * Math.sqrt(k);
    var ae = a + 2 * afast, be = b + 2 * afast;   /* polígono dos poços, por fora da escavação */
    var v = vazoes({ H: H, h: h, k: k, R: R, a: ae, b: be, conf: conf, D: D });
    var parcial = !e.penetra, fp = parcial ? 1.25 : 1, Q = v.Q * fp, Qd = 1.1 * Q, perim = 2 * (ae + be);

    var B = NC().novo("contrebaix");
    B.premissa("Escavação", br(a) + " × " + br(b) + " m, " + br(He) + " m de profundidade; água levada a " + br(alvo) + " m (folga de " + br(folga) + " m)", "projetista");
    B.premissa("Aquífero", (conf ? "confinado, topo a " + br(topoConf) + " m, espessura " + br(D) + " m" : "livre") + "; nível d'água a " + br(na) + " m, impermeável a " + br(zi) + " m; k = " + sci(k) + " m/s", "sondagem / ensaio");
    B.premissa("Raio de influência", br(R, 1) + " m" + (Rdado > 0 ? " (informado)" : " = 3000·s·√k, s = " + br(s) + " m"), Rdado > 0 ? "projetista" : "Sichardt");
    B.premissa("Vazão", "valas " + br(v.valas * 3600, 1) + " m³/h; poço equivalente (rp = " + br(v.rp, 1) + " m) " + (v.circular != null ? br(v.circular * 3600, 1) + " m³/h" : "não se aplica") + "; adotado " + (v.modelo === "valas" ? "valas" : "poço equivalente") + (parcial ? ", +25 % por não chegar ao impermeável" : "") + "; bombas com +10 %", "Urbano (1999), conforme PUC-Rio");

    var n, qUm, Qcap, esp;
    if (ponteiras) {
      qUm = num(e.qp, 0.5) / 3600;
      if (!(qUm > 0)) return falha("Informe a vazão por ponteira (m³/h).");
      var nQ = Math.ceil(Qd / qUm - 1e-9), nE = Math.ceil(perim / 3 - 1e-9);
      n = Math.max(nQ, nE); esp = perim / n;
      if (esp < 1) { n = Math.floor(perim); esp = perim / n; }
      Qcap = n * qUm;
      var sTot = alvo - num(e.coletor, 0);
      B.ver("Ponteiras: rebaixamento abaixo do coletor ≤ 5 m", sTot, 5, "m", { fonte: "prática, conforme PUC-Rio", obs: "coletor a " + br(num(e.coletor, 0)) + " m de profundidade; acima disso, use dois estágios ou poços com bomba" });
      B.ver("Vazão das bombas (com 10 %) ≤ capacidade das ponteiras", Qd * 3600, Qcap * 3600, "m³/h", { fonte: "Urbano (1999)", obs: n + " ponteiras de " + br(qUm * 3600, 2) + " m³/h, a cada " + br(esp) + " m" });
    } else {
      var diam = num(e.dpoco, NaN) / 100, hf = num(e.hf, NaN), passo = num(e.passo, 8);
      if (!(diam >= 0.1)) return falha("Informe o diâmetro do poço (cm).");
      if (!(hf > 0 && hf <= h)) return falha("Informe o trecho filtrante que fica dentro d'água com o lençol rebaixado (até " + br(h) + " m).");
      qUm = k * Math.PI * diam * hf;
      if (!(passo > 0)) return falha("Informe o espaçamento máximo entre poços (m).");
      n = Math.max(Math.ceil(Qd / qUm - 1e-9), Math.ceil(perim / passo - 1e-9), 2); esp = perim / n; Qcap = n * qUm;
      B.ver("Vazão das bombas (com 10 %) ≤ capacidade dos poços", Qd * 3600, Qcap * 3600, "m³/h", { fonte: "Velloso (1977)", obs: n + " poços Ø" + br(diam * 100, 0) + " cm, " + br(qUm * 3600, 2) + " m³/h cada, a cada " + br(esp) + " m" });
      if (esp < 3) B.aviso("Poços a menos de 3 m um do outro: aumente o diâmetro ou o trecho filtrante.");
    }
    if (Rdado == null || !(Rdado > 0)) B.pendencia("k e raio de influência sem ensaio de bombeamento: a vazão real pode ser várias vezes a calculada. Fazer o ensaio antes de comprar o sistema.");
    else B.pendencia("Confirmar k por ensaio de bombeamento: a vazão real pode ser várias vezes a calculada.");
    B.pendencia("Recalque de construções, ruas e redes dentro do raio de influência (" + br(R, 0) + " m) não calculado.");
    B.pendencia("Ruptura de fundo, piping na contenção, perda de carga, escolha da bomba, destino e outorga da água não calculados.");
    B.aviso("Manter bombas reserva e energia de emergência: parando o bombeamento, a água volta.");

    var res = B.fechar();
    res.nome = "Rebaixamento de lençol — " + (ponteiras ? "ponteiras filtrantes" : "poços com bomba");
    res.a = a; res.b = b; res.He = He; res.na = na; res.zimp = zi; res.k = k; res.folga = folga; res.afast = afast; res.alvo = alvo; res.conf = conf; res.D = D; res.topo = topoConf;
    res.H = H; res.h = h; res.s = s; res.R = R; res.rp = v.rp; res.modelo = v.modelo; res.Qbase = v.Q; res.Q = Q; res.Qd = Qd; res.perim = perim; res.penetra = !parcial;
    res.sistema = ponteiras ? "ponteiras" : "pocos"; res.n = n; res.qUm = qUm; res.Qcap = Qcap; res.esp = esp; res.dpoco = ponteiras ? 0.05 : num(e.dpoco, 30) / 100;
    res.prof = ponteiras ? Math.min(zi, alvo + 1) : Math.min(zi, alvo + num(e.hf, 2) + 1);   /* só para o desenho */
    res.curva = [];
    var i, xm = Math.min(R, Math.max(25, 2.5 * Math.max(a, b)));
    for (i = 0; i <= 40; i++) { var x = xm * i / 40; res.curva.push([x, zi - cargaEm(res, x)]); }   /* [distância, profundidade da água] */
    return res;
  }

  /* ---------- 3D (cm): fatia da escavação, com o lençol antes e depois ---------- */
  function cena(res) {
    var b = res.b * 100, He = res.He * 100, zi = res.zimp * 100, na = res.na * 100, alvo = res.alvo * 100, af = res.afast * 100;
    var x0 = -b / 2, x1 = b / 2, ext = Math.min(res.curva[res.curva.length - 1][0] * 100, Math.max(600, 1.2 * b)), prof = Math.min(zi, Math.max(res.prof * 100, He) + 200);
    var zl = Math.min(res.a * 100, Math.max(400, b)), z0 = -zl / 2, z1 = zl / 2, solidos = [], rotulos = [], barras = [], cargas = [];
    function poli(pts, cor, op, grupo, za, zb) { solidos.push({ tipo: "perfil", pontos: pts, z0: za == null ? z0 : za, z1: zb == null ? z1 : zb, grupo: grupo || "solo", cor: cor, opacidade: op }); }
    /* solo dos lados e abaixo do fundo */
    poli([[x0 - ext, -prof], [x0, -prof], [x0, 0], [x0 - ext, 0]], "#b08a5a", 0.25);
    poli([[x1, -prof], [x1 + ext, -prof], [x1 + ext, 0], [x1, 0]], "#b08a5a", 0.25);
    poli([[x0, -prof], [x1, -prof], [x1, -He], [x0, -He]], "#b08a5a", 0.25);
    if (prof >= zi - 1) poli([[x0 - ext, -zi - 60], [x1 + ext, -zi - 60], [x1 + ext, -zi], [x0 - ext, -zi]], "#5d5a57", 0.9, "solo");
    /* água depois do rebaixamento: a superfície, como lâmina fina */
    var pts = res.curva.filter(function (p) { return p[0] * 100 <= ext; }).map(function (p) { return [p[0] * 100, -p[1] * 100]; });
    if (pts.length < 2) pts = [[0, -alvo], [ext, -na]];
    function lamina(seg) { var cima = seg.slice(), baixo = seg.slice().reverse().map(function (p) { return [p[0], p[1] - 14]; }); poli(cima.concat(baixo), "#2e7dd1", 0.85, "pressao", z0 + 2, z1 - 2); }
    lamina(pts.map(function (p) { return [x1 + af + p[0], p[1]]; }));
    lamina(pts.map(function (p) { return [x0 - af - p[0], p[1]]; }).reverse());
    lamina([[x0 - af, -alvo], [x1 + af, -alvo]]);
    /* nível original, mais claro */
    poli([[x0 - ext, -na - 5], [x0 - af, -na - 5], [x0 - af, -na], [x0 - ext, -na]], "#9fc5ee", 0.6, "pressao");
    poli([[x1 + af, -na - 5], [x1 + ext, -na - 5], [x1 + ext, -na], [x1 + af, -na]], "#9fc5ee", 0.6, "pressao");
    /* poços ou ponteiras nas duas bordas */
    var nz = Math.max(2, Math.min(12, Math.round(zl / Math.max(100, res.esp * 100)))), i, r = Math.max(6, res.dpoco * 50), fundoP = -res.prof * 100;
    for (i = 0; i < nz; i++) {
      var z = z0 + zl * (i + 0.5) / nz;
      [x0 - af, x1 + af].forEach(function (cx) { solidos.push({ tipo: "cilindro", cx: cx, cz: z, r: r, y0: fundoP, y1: 30, grupo: "pilar", cor: "#55606b", opacidade: 1 }); });
    }
    /* coletor */
    [x0 - af, x1 + af].forEach(function (cx) { poli([[cx - 8, 22], [cx + 8, 22], [cx + 8, 38], [cx - 8, 38]], "#e07b2a", 1, "pilar"); });
    rotulos.push({ x: x1 + ext * 0.7, y: -na + 40, z: z1, texto: "lençol original " + br(res.na) + " m" });
    rotulos.push({ x: 0, y: -alvo - 60, z: z1, texto: "rebaixado a " + br(res.alvo) + " m" });
    rotulos.push({ x: x1 + af, y: 90, z: 0, texto: res.n + (res.sistema === "ponteiras" ? " ponteiras" : " poços") + " · " + br(res.Qd * 3600, 1) + " m³/h" });
    return { solidos: solidos, barras: barras, cargas: cargas, rotulos: rotulos, alturaPeca: prof };
  }

  /* ---------- corte SVG (horizontal e vertical em escalas diferentes) ---------- */
  function svgCorte(res) {
    var b = res.b, W = 640, alt = 420, xm = res.curva[res.curva.length - 1][0], meia = b / 2 + res.afast + xm, prof = Math.min(res.zimp, Math.max(res.prof, res.He) + 2) * 1.08;
    var kx = (W - 40) / (2 * meia), ky = (alt - 90) / prof, X = function (x) { return W / 2 + x * kx; }, Y = function (z) { return 40 + z * ky; }, o = [];
    o.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + alt + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
    o.push('<path d="M20,' + Y(0) + " L" + X(-b / 2) + "," + Y(0) + " L" + X(-b / 2) + "," + Y(res.He) + " L" + X(b / 2) + "," + Y(res.He) + " L" + X(b / 2) + "," + Y(0) + " L" + (W - 20) + "," + Y(0) + " L" + (W - 20) + "," + Y(prof) + " L20," + Y(prof) + ' Z" fill="#e8dccd" stroke="#5a4632"/>');
    if (prof >= res.zimp) o.push('<rect x="20" y="' + Y(res.zimp) + '" width="' + (W - 40) + '" height="' + (Y(prof) - Y(res.zimp)) + '" fill="#8d8983"/><text x="26" y="' + (Y(res.zimp) + 12) + '" fill="#fff">camada impermeável (' + br(res.zimp) + " m)</text>");
    o.push('<line x1="20" y1="' + Y(res.na) + '" x2="' + (W - 20) + '" y2="' + Y(res.na) + '" stroke="#2e7dd1" stroke-dasharray="6 4"/>');
    o.push('<text x="24" y="' + (Y(res.na) - 4) + '" fill="#1b4f8a">lençol original ' + br(res.na) + " m</text>");
    var dir = res.curva.map(function (p) { return X(b / 2 + res.afast + p[0]) + "," + Y(p[1]); });
    var esq = res.curva.slice().reverse().map(function (p) { return X(-b / 2 - res.afast - p[0]) + "," + Y(p[1]); });
    o.push('<polyline points="' + esq.concat(dir).join(" ") + '" fill="none" stroke="#1b4f8a" stroke-width="2.5"/>');
    [-1, 1].forEach(function (sn) { var x = X(sn * (b / 2 + res.afast)); o.push('<line x1="' + x + '" y1="' + (Y(0) - 10) + '" x2="' + x + '" y2="' + Y(res.prof) + '" stroke="#55606b" stroke-width="4"/>'); });
    /* abaixo dos poços: no meio do corte os textos ficavam por cima deles */
    o.push('<text x="' + W / 2 + '" y="' + (Y(res.prof) + 16) + '" text-anchor="middle">fundo da escavação ' + br(res.He) + " m</text>");
    o.push('<text x="' + W / 2 + '" y="' + (Y(res.prof) + 30) + '" text-anchor="middle" fill="#1b4f8a">água rebaixada a ' + br(res.alvo) + " m</text>");
    o.push('<text x="20" y="' + (alt - 24) + '">' + res.n + (res.sistema === "ponteiras" ? " ponteiras" : " poços") + " a cada " + br(res.esp) + " m · vazão " + br(res.Q * 3600, 1) + " m³/h (bombas " + br(res.Qd * 3600, 1) + " m³/h)</text>");
    o.push('<text x="20" y="' + (alt - 8) + '">raio de influência R = ' + br(res.R, 1) + " m" + (xm < res.R - 0.05 ? " (o desenho mostra " + br(xm, 0) + " m de cada lado)" : "") + " · escala vertical exagerada ou reduzida</text></svg>");
    return o.join("");
  }
  function figuras(res) { return [{ titulo: "Corte com o lençol antes e depois", svg: svgCorte(res) }]; }

  var ContRebaix = { VERSAO: 1, calcular: calcular, vazoes: vazoes, cargaEm: cargaEm, cena: cena, figuras: figuras };
  global.ContRebaix = ContRebaix;
  if (typeof module !== "undefined" && module.exports) module.exports = ContRebaix;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
