/* =====================================================================
 * mistoui.js — a VIGA MISTA na janela única do NATIV (js/nativcalcui.js). Só fiação: campos, cena 3D e desenhos.
 * A conta está toda no motor puro js/misto.js.
 *   MistoUI.abrir() · MistoUI.cena(res) · MistoUI.figuras(res) · MistoUI.registrar(reg)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function MT() { return dep("Misto", "./misto.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; c = c == null ? 2 : c; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  var SERIES = [["GERDAU", "Gerdau W/HP"], ["AM-W", "ArcelorMittal"], ["VS", "Soldado VS"], ["CVS", "Soldado CVS"]];
  function perfis() {
    var P = dep("PerfisAco", "./perfisaco.js"), o = [];
    if (P) SERIES.forEach(function (s) { P.listar(s[0]).forEach(function (n) { o.push([n, n]); }); });
    return o;
  }
  function acos() {
    var M = dep("AcoMateriais", "./acomateriais.js"), o = [];
    if (M) M.ACOS.forEach(function (a) { if (a.tipo === "perfil") o.push([a.id, a.id + " (fy " + a.fy + " MPa)"]); });
    return o;
  }
  var LADO = [["viga", "Há uma viga vizinha a"], ["balanco", "A laje acaba a (borda)"]];
  function deck(v) { return v.tipoLaje === "deck"; }

  var DADOS = [
    { k: "vao", rotulo: "Vão da viga (biapoiada)", un: "m", tipo: "num", padrao: "8", grupo: "Viga" },
    { k: "perfil", rotulo: "Perfil de aço", tipo: "sel", opcoes: perfis, padrao: "W 410 x 53,0 Gerdau", grupo: "Viga" },
    { k: "aco", rotulo: "Aço", tipo: "sel", opcoes: acos, padrao: "ASTM A572 Gr.50", grupo: "Viga" },
    { k: "lado1Tipo", rotulo: "Lado esquerdo", tipo: "sel", opcoes: LADO, padrao: "viga", grupo: "Viga" },
    { k: "lado1", rotulo: "Distância do lado esquerdo", un: "m", tipo: "num", padrao: "2,5", grupo: "Viga" },
    { k: "lado2Tipo", rotulo: "Lado direito", tipo: "sel", opcoes: LADO, padrao: "viga", grupo: "Viga" },
    { k: "lado2", rotulo: "Distância do lado direito", un: "m", tipo: "num", padrao: "2,5", grupo: "Viga" },
    { k: "tipoLaje", rotulo: "Laje", tipo: "sel", opcoes: [["deck", "Com fôrma de aço (steel deck)"], ["macica", "Maciça"]], padrao: "deck", grupo: "Laje e concreto" },
    { k: "tc", rotulo: "Concreto acima da fôrma (ou espessura da maciça)", un: "mm", tipo: "num", padrao: "65", grupo: "Laje e concreto" },
    { k: "hF", rotulo: "Altura da nervura da fôrma", un: "mm", tipo: "num", padrao: "75", se: deck, grupo: "Laje e concreto" },
    { k: "bF", rotulo: "Largura média da nervura (bF)", un: "mm", tipo: "num", padrao: "137", se: deck, grupo: "Laje e concreto", ajuda: "do catálogo da fôrma" },
    { k: "sNerv", rotulo: "Espaçamento das nervuras", un: "mm", tipo: "num", padrao: "274", se: deck, grupo: "Laje e concreto", ajuda: "do catálogo da fôrma" },
    { k: "orient", rotulo: "Nervuras", tipo: "sel", opcoes: [["perp", "Perpendiculares à viga"], ["par", "Paralelas à viga"]], padrao: "perp", se: deck, grupo: "Laje e concreto" },
    { k: "emh", rotulo: "Distância do pino à face da nervura (emh)", un: "mm", tipo: "num", padrao: "50", se: deck, grupo: "Laje e concreto" },
    { k: "pesoLaje", rotulo: "Peso da laje pronta", un: "kN/m²", tipo: "num", padrao: "", grupo: "Laje e concreto", ajuda: "vazio = calculado; com fôrma, use o do catálogo" },
    { k: "pesoForma", rotulo: "Peso da chapa da fôrma", un: "kN/m²", tipo: "num", padrao: "0,10", se: deck, grupo: "Laje e concreto" },
    { k: "fck", rotulo: "fck do concreto", un: "MPa", tipo: "num", padrao: "25", grupo: "Laje e concreto" },
    { k: "agregado", rotulo: "Agregado graúdo", tipo: "sel", opcoes: function () { var A = MT().AGREGADOS; return Object.keys(A).map(function (k) { return [k, A[k][1]]; }); }, padrao: "granito", grupo: "Laje e concreto" },
    { k: "pino", rotulo: "Pino com cabeça (diâmetro)", tipo: "sel", opcoes: [["13", "13 mm"], ["16", "16 mm"], ["19", "19 mm"], ["22", "22 mm"]], padrao: "19", grupo: "Conectores" },
    { k: "hPino", rotulo: "Comprimento do pino soldado", un: "mm", tipo: "num", padrao: "", grupo: "Conectores", ajuda: "vazio = sugerido" },
    { k: "nPinos", rotulo: "Pinos em cada meio vão", tipo: "num", padrao: "", grupo: "Conectores", ajuda: "vazio = o mínimo que atende" },
    { k: "escorada", rotulo: "Viga escorada até o concreto endurecer", tipo: "check", padrao: false, grupo: "Construção" },
    { k: "travamentos", rotulo: "Travamentos da mesa de cima na concretagem (no vão)", tipo: "num", padrao: "0", se: function (v) { return !v.escorada; }, grupo: "Construção", ajuda: "0 = sem travamento (a favor da segurança)" },
    { k: "contraflecha", rotulo: "Contraflecha na fábrica", un: "mm", tipo: "num", padrao: "0", grupo: "Construção" },
    { k: "limDiv", rotulo: "Limite de flecha L/", tipo: "num", padrao: "350", grupo: "Construção" },
    { k: "edicao", rotulo: "Edição da NBR 8800", tipo: "sel", opcoes: [["2024", "2024 (vigente)"], ["2008", "2008"]], padrao: "2024", grupo: "Construção" }
  ];
  var CARGAS = [
    { k: "g2", rotulo: "Revestimento, forro, paredes leves", un: "kN/m²", tipo: "num", padrao: "1,5", grupo: "Sobre a laje" },
    { k: "q", rotulo: "Sobrecarga de uso", un: "kN/m²", tipo: "num", padrao: "3,0", grupo: "Sobre a laje", ajuda: "NBR 6120, conforme o ambiente" },
    { k: "uso", rotulo: "Uso (para as flechas)", tipo: "sel", opcoes: function () { var U = MT().USOS; return Object.keys(U).map(function (k) { return [k, U[k][2]]; }); }, padrao: "comercial", grupo: "Sobre a laje" },
    { k: "qc", rotulo: "Sobrecarga de obra na concretagem", un: "kN/m²", tipo: "num", padrao: "1,0", grupo: "Durante a obra" }
  ];

  /* ------------------------------------------------------------ 3D (cm; viga ao longo de z, y para cima) */
  function corRazao(z) { return z == null ? "#7d8894" : (z <= 0.7 ? "#1f9d55" : (z <= 0.9 ? "#d4b106" : (z <= 1 + 1e-9 ? "#e67e22" : "#d93025"))); }
  function cena(res) {
    var D = res && res.dados; if (!D) return null;
    var s = D.s, o = D.entrada, L = D.L / 10, d = s.d / 10, bf = s.bf / 20, tf = s.tf / 10, tw = s.tw / 20, hF = D.hF / 10, tc = D.tc / 10;
    var wE = (o.lados[0].d > 0 ? (o.lados[0].tipo === "viga" ? o.lados[0].d / 2 : o.lados[0].d) : 0) / 10, wD = (o.lados[1].d > 0 ? (o.lados[1].tipo === "viga" ? o.lados[1].d / 2 : o.lados[1].d) : 0) / 10;
    var xE = -Math.max(wE, bf), xD = Math.max(wD, bf);
    var z = D.MSd / D.MRd, cor = corRazao(z), sol = [], barras = [];
    sol.push({ tipo: "perfil", grupo: "concreto", cor: cor, z0: -L / 2, z1: L / 2,
      pontos: [[-bf, 0], [bf, 0], [bf, tf], [tw, tf], [tw, d - tf], [bf, d - tf], [bf, d], [-bf, d], [-bf, d - tf], [-tw, d - tf], [-tw, tf], [-bf, tf]] });
    function laje(x0, x1, y0, y1, z0, z1) { sol.push({ tipo: "prisma", grupo: "concreto", base: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0: y0, y1: y1 }); }
    laje(xE, xD, d + hF, d + hF + tc, -L / 2, L / 2);
    var zPinos = [], nMeio = D.nMeio, porSecao = Math.max(1, D.porNervura || D.linhas);
    if (o.tipoLaje === "deck" && o.orient === "perp") {
      var s0 = o.sNerv / 10, nNerv = Math.max(1, Math.floor(L / s0)), ini = -((nNerv - 1) * s0) / 2;
      for (var i = 0; i < nNerv; i++) { var zc = ini + i * s0; laje(xE, xD, d, d + hF, zc - o.bF / 20, zc + o.bF / 20); }
      /* um pino por nervura do apoio para o meio; o excedente entra em dupla nas primeiras */
      var metade = []; for (var k = 0; k < nNerv; k++) if (ini + k * s0 < -1e-6) metade.push(ini + k * s0);
      var base = metade.length ? Math.floor(nMeio / metade.length) : 0, extra = metade.length ? nMeio - base * metade.length : 0;
      metade.forEach(function (zz, j) { var q = base + (j < extra ? 1 : 0); if (q) { zPinos.push([zz, q]); zPinos.push([-zz, q]); } });
    } else {
      if (o.tipoLaje === "deck") laje(-o.bF / 20 || -5, o.bF / 20 || 5, d, d + hF, -L / 2, L / 2);
      var porLinha = Math.max(1, Math.ceil(nMeio / porSecao)), passo = (L / 2) / porLinha;
      for (var m = 0; m < porLinha; m++) { var z0 = -L / 2 + passo * (m + 0.5); zPinos.push([z0, porSecao]); zPinos.push([-z0, porSecao]); }
    }
    var r = Math.max(D.d / 20, 1.2), h = D.hPino / 10, gapx = 4 * D.d / 10;
    zPinos.forEach(function (p) {
      for (var j = 0; j < p[1]; j++) {
        var x = (j - (p[1] - 1) / 2) * gapx;
        sol.push({ tipo: "cilindro", grupo: "concreto", cor: "#2b3440", cx: x, cz: p[0], r: r, y0: d, y1: d + h - r });
        sol.push({ tipo: "cilindro", grupo: "concreto", cor: "#2b3440", cx: x, cz: p[0], r: r * 1.6, y0: d + h - r, y1: d + h });
      }
    });
    /* flecha ampliada: eixo da viga deslocado, forma de viga biapoiada com carga uniforme */
    var fim = D.flecha.total / 10, fator = fim > 0 ? Math.max(1, Math.round(L * 0.05 / fim)) : 1, pts = [];
    for (var n = 0; n <= 24; n++) { var t = n / 24; pts.push([0, d / 2 - fim * fator * 16 / 5 * (t - 2 * t * t * t + t * t * t * t), -L / 2 + L * t]); }
    barras.push({ pontos: pts, phi: Math.max(20, s.d / 20), grupo: "deformada", cor: "#2563c9" });
    var yTopo = d + hF + tc, esc = Math.max(2, L / 320), cargas = [];
    [-0.35, 0, 0.35].forEach(function (f, i) { cargas.push({ x: 0, y: yTopo + 2, z: f * L, texto: i === 1 ? "Cálculo: " + br(D.wd, 1) + " kN/m" : "" }); });
    return { solidos: sol, barras: barras, cargas: cargas, deformada: { fator: fator, mm: D.flecha.total },
      rotulos: [{ x: 0, y: -d * 0.35, z: 0, texto: "Momento " + br(D.MSd / 1e6, 0) + " de " + br(D.MRd / 1e6, 0) + " kN·m", escala: esc }, { x: 0, y: -d * 0.9, z: L * 0.3, texto: "Flecha " + br(D.flecha.total, 1) + " mm", grupo: "deformada", escala: esc }] };
  }

  /* ------------------------------------------------------------ desenhos */
  function figSecao(D) {
    var s = D.s, P = D.pn, H = s.d + D.hF + D.tc, b = D.b, W = Math.max(b, s.bf * 1.4), K = 380 / W, KY = Math.min(K, 300 / H), cx = 230, base = 20 + H * KY;
    function X(x) { return cx + x * K; } function Y(y) { return base - y * KY; }
    function ret(x0, x1, y0, y1, fill) { return '<rect x="' + X(x0).toFixed(1) + '" y="' + Y(y1).toFixed(1) + '" width="' + ((x1 - x0) * K).toFixed(1) + '" height="' + ((y1 - y0) * KY).toFixed(1) + '" fill="' + fill + '" stroke="#444" stroke-width="0.6"/>'; }
    var yTopo = H, h = ret(-b / 2, b / 2, s.d + D.hF, H, "#d9d9d6");
    if (D.hF) h += ret(-s.bf / 2, s.bf / 2, s.d, s.d + D.hF, "#e8e8e5");
    h += ret(-b / 2, b / 2, yTopo - P.a, yTopo, "#f2a65a");   /* bloco comprimido do concreto */
    h += ret(-s.bf / 2, s.bf / 2, 0, s.tf, "#7d8894") + ret(-s.tw / 2, s.tw / 2, s.tf, s.d - s.tf, "#7d8894") + ret(-s.bf / 2, s.bf / 2, s.d - s.tf, s.d, "#7d8894");
    if (P.yp > 0) h += ret(-s.bf / 2, s.bf / 2, s.d - P.yp, s.d, "rgba(242,166,90,0.75)");
    var yLN = P.yp > 0 ? s.d - P.yp : yTopo - P.a;
    h += '<line x1="' + X(-b / 2) + '" x2="' + X(b / 2) + '" y1="' + Y(yLN).toFixed(1) + '" y2="' + Y(yLN).toFixed(1) + '" stroke="#d93025" stroke-width="1.5" stroke-dasharray="6 3"/>';
    function txt(y, t) { return '<text x="452" y="' + y.toFixed(1) + '" font-size="12" fill="#222">' + esc(t) + "</text>"; }
    h += txt(Y(yTopo - P.a / 2) + 4, "C concreto " + br(P.Ccd / 1000, 0) + " kN (a = " + br(P.a, 0) + " mm)");
    if (P.Cad > 0) h += txt(Y(s.d - P.yc) + 16, "C no aço " + br(P.Cad / 1000, 0) + " kN");
    h += txt(Y(P.yt) + 4, "T no aço " + br(P.Tad / 1000, 0) + " kN");
    /* à esquerda, sobre a linha: à direita ele batia no texto das forças */
    h += '<text x="' + X(-b / 2).toFixed(1) + '" y="' + (Y(yLN) - 5).toFixed(1) + '" font-size="12" fill="#a3201a">linha neutra ' + esc(P.onde) + "</text>";
    h += '<text x="' + cx + '" y="' + (base + 16) + '" font-size="12" text-anchor="middle" fill="#222">largura efetiva ' + br(b, 0) + " mm</text>";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ' + (base + 24).toFixed(0) + '" style="max-width:100%;height:auto">' + h + "</svg>";
  }
  function figMomento(D) {
    var L = D.L, M = D.MSd, R = D.MRd, topo = Math.max(M, R) * 1.15, K = 640 / L, KY = 150 / topo, p = [], i;
    for (i = 0; i <= 40; i++) { var x = L * i / 40; p.push((60 + x * K).toFixed(1) + "," + (20 + D.wd * x * (L - x) / 2 * KY).toFixed(1)); }
    var h = '<line x1="60" x2="700" y1="20" y2="20" stroke="#222"/><polygon points="60,20 ' + p.join(" ") + ' 700,20" fill="rgba(37,99,201,0.18)" stroke="#2563c9"/>';
    h += '<line x1="60" x2="700" y1="' + (20 + R * KY).toFixed(1) + '" y2="' + (20 + R * KY).toFixed(1) + '" stroke="#d93025" stroke-dasharray="6 3"/>';
    h += '<text x="380" y="' + (20 + M * KY - 6).toFixed(1) + '" font-size="12" text-anchor="middle">solicitante ' + br(M / 1e6, 1) + " kN·m</text>";
    h += '<text x="695" y="' + (20 + R * KY + 14).toFixed(1) + '" font-size="12" text-anchor="end" fill="#a3201a">resistente ' + br(R / 1e6, 1) + " kN·m</text>";
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ' + (20 + topo * KY + 10).toFixed(0) + '" style="max-width:100%;height:auto">' + h + "</svg>";
  }
  function figuras(res) {
    var D = res && res.dados; if (!D) return [];
    return [{ titulo: "Seção mista no momento máximo: concreto e aço comprimidos (laranja) e linha neutra", svg: figSecao(D) }, { titulo: "Momento fletor de cálculo e momento resistente", svg: figMomento(D) }];
  }

  function destaques(res) {
    var D = res.dados;
    var d = [["Momento", br(D.MSd / D.MRd * 100, 0) + " %"], ["Pinos (viga toda)", D.nTotal + " Ø" + br(D.d, 0)], ["Interação", br(D.eta * 100, 0) + " %"], ["Flecha final", br(D.flecha.final, 1) + " mm"], ["Perfil", D.quantidades.acoKg ? br(D.quantidades.acoKg, 0) + " kg" : "-"]];
    return '<div class="nc-destaques">' + d.map(function (x) { return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>" +
      '<p class="nc-vazio">' + esc(D.automatico ? "Número de pinos calculado: o mínimo que atende o momento e o grau de interação (" + D.nMeio + " em cada meio vão)." : D.nMeio + " pinos em cada meio vão, como informado.") + (D.nCompleta ? " Interação completa pediria " + D.nCompleta + "." : "") + "</p>";
  }
  function legenda() {
    var itens = [["até 70 %", 0.5], ["70 a 90 %", 0.8], ["90 a 100 %", 0.95], ["não atende", 1.5]];
    return '<div class="nc-legenda">' + itens.map(function (x) { return '<span><i style="width:12px;background:' + corRazao(x[1]) + '"></i> ' + x[0] + "</span>"; }).join("") + '</div><p class="nc-vazio">Cor do perfil pelo momento. "Flecha ampliada" desenha o eixo deslocado, com o deslocamento aumentado.</p>';
  }
  function memorial(res) {
    var D = res.dados, q = D.quantidades;
    return { titulo: "Viga mista de aço e concreto", figuras: figuras(res), tituloQuantidades: "Quantidades por viga",
      secoes: [{ titulo: "Seção e conectores", html: '<table class="t ficha"><tbody>' + [["Perfil", D.perfil + " · " + D.aco.id], ["Conector", "pino Ø" + br(D.d, 0) + " mm, " + br(D.hPino, 0) + " mm; QRd = " + br(D.QRd / 1000, 1) + " kN (Rg " + br(D.Rg, 2) + " · Rp " + br(D.Rp, 2) + ": " + D.caso + ")"],
        ["Conectores", D.nMeio + " em cada meio vão, " + D.nTotal + " na viga; passo de " + br(D.passo, 0) + " mm"], ["Grau de interação", br(D.eta, 3) + " (mínimo " + br(D.etaMin, 3) + ")"],
        ["Momento resistente", br(D.MRd / 1e6, 1) + " kN·m, linha neutra " + D.pn.onde], ["Inércia efetiva", "curta " + br(D.Ief.curta / 1e4, 0) + " cm⁴ · longa " + br(D.Ief.longa / 1e4, 0) + " cm⁴"],
        ["Flechas (mm)", "imediata " + br(D.flecha.d1, 1) + " · fluência " + br(D.flecha.fluencia, 1) + " · retração " + br(D.flecha.retracao, 1) + " · uso " + br(D.flecha.d3, 1) + " · contraflecha " + br(D.flecha.contraflecha, 1) + " · final " + br(D.flecha.final, 1) + " (limite " + br(D.flecha.limite, 1) + ")"]]
        .map(function (l) { return "<tr><td>" + esc(l[0]) + "</td><td>" + esc(l[1]) + "</td></tr>"; }).join("") + "</tbody></table>" }],
      quantitativos: [["Aço do perfil", br(q.acoKg, 0) + " kg"], ["Pinos com cabeça", q.pinos + " un"], ["Concreto (largura de influência)", br(q.concretoM3, 2) + " m³"], ["Laje", br(q.lajeM2, 1) + " m²"]],
      fontes: ["ABNT NBR 8800:" + D.entrada.edicao + " (vigas mistas) — o texto oficial não foi conferido pelo sistema.", "Conferido contra exemplos publicados (UFPB, 8800:2008; Lure Engenharia, 8800:2024)."] };
  }

  var VIGA = {
    id: "misto-viga", titulo: "Viga mista aço-concreto", chave: "raerp:metalica:",
    dados: DADOS, cargas: CARGAS,
    entrada: function (v) { var e = {}; for (var k in v) e[k] = v[k]; return e; },
    calcular: function (e) { return MT().calcular(e); },
    resumo: destaques,
    cena: cena, legenda3d: legenda,
    opcoes3d: [["concreto", "Laje transparente", true], ["cargas", "Cargas", true], ["deformada", "Flecha ampliada", false]],
    figuras: figuras, memorial: memorial,
    docsTexto: "Memorial com premissas, verificações (com a norma), seção com a linha neutra, momento e quantidades."
  };

  function liberada() { try { var Di = global.BimDisciplinas; return !(Di && typeof Di.trancada === "function" && Di.trancada("metalica")); } catch (e) { return true; } }
  function abrir() {
    if (!liberada()) { try { global.BimShell.status("A disciplina Metálica não está liberada nesta licença."); } catch (e) { /* sem barra */ } return null; }
    return global.NativCalcUI ? global.NativCalcUI.abrir(VIGA) : null;
  }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg) return false;
    R.acrescentar("metalica", "Metálica & Mecânica", "Calcular", [
      { id: "met-misto", rotulo: "Viga mista", icone: "calculadora", grande: true, dica: "Viga mista aço-concreto biapoiada: conectores, grau de interação, momento, concretagem, flechas com fluência e retração, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["met-misto"] = function () { abrir(); return true; };
    return true;
  }

  var MistoUI = { VIGA: VIGA, abrir: abrir, cena: cena, figuras: figuras, registrar: registrar };
  global.MistoUI = MistoUI;
  if (typeof module !== "undefined" && module.exports) module.exports = MistoUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
