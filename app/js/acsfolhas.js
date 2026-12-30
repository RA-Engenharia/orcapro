/* =====================================================================
 * acsfolhas.js — AS FOLHAS DO PROJETO DE ACESSIBILIDADE (motor puro, ES5, sem DOM, Node-testável). Fase 5 das folhas nas normas (29/12/2026)
 *
 *   AcsFolhas.gerar(modelo, opcoes) → { ok, folhas[], formato, acessibilidade: { rotas[], banheiros[], quadro[], pecas[], conferencia[], campos }, avisos[], verificacao }
 *       o MESMO formato de ArqPranchas.gerar: PDF, SVG, DXF e DWG saem pelo caminho de sempre. ArqPranchas.gerar chama daqui quando opcoes.jogo = "acessibilidade".
 *       opcoes.acessibilidade = { dados (os Dados da edificação), escalaPlanta, escalaBanheiro (20 ou 25), local, bairro, municipio, uf, proprietario, rt, registro, art, data, nota }
 *
 * O QUE SAI: planta de cada pavimento com a rota acessível, os giros e o vão livre das portas; a ampliação de cada banheiro acessível com as vistas de todas as paredes, cotadas;
 *   o detalhe de cada peça de acessibilidade do modelo; o módulo de referência e os giros; o quadro exigido x projeto com o item da norma; a relação das peças; as notas; o carimbo.
 * O QUE VEM DE ONDE: a rota é de js/acsrota.js; o banheiro, de js/acsbanheiro.js; as regras, de js/incregras.js e js/acsauditor.js; a peça é a MESMA malha do 3D, projetada por
 *   js/hidpecareal.js (linhas ocultas removidas). Aqui só se desenha.
 * ⚠ NADA é inventado na folha: medida que não atende vai para a conferência (na tela) com o que fazer; na folha o quadro mostra o número do projeto como ele é.
 * ⚠ A rota que NÃO passa sai em vermelho, com a largura medida: esconder o aperto levaria a pessoa a protocolar um projeto que volta.
 * Teste: tools/test-acsfolhas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } } return null; }
  function DS() { return dep("ArqDesenho", "./arqdesenho.js"); }
  function DG() { return dep("ArqDiagrama", "./arqdiagrama.js"); }
  function LM() { return dep("LegalMun", "./legalmun.js"); }
  function PS() { return dep("Pscip", "./pscip.js"); }
  function AS() { return dep("ArqEstilo", "./arqestilo.js"); }
  function IA() { return dep("IncAuto", "./incauto.js"); }
  function RG() { return dep("IncRegras", "./incregras.js"); }
  function RT() { return dep("AcsRota", "./acsrota.js"); }
  function AB() { return dep("AcsBanheiro", "./acsbanheiro.js"); }
  function AU() { return dep("AcsAuditor", "./acsauditor.js"); }
  function PR() { return dep("HidPecaReal", "./hidpecareal.js"); }
  function EP() { return dep("EscadaPlanta", "./escadaplanta.js"); }
  function MOB() { return dep("FamiliasMob", "./familiasmob.js"); }
  function G() { return dep("ArqGeo", "./arqgeo.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(typeof v === "string" ? v.replace(",", ".") : v); return v != null && v !== "" && typeof v !== "boolean" && isFinite(x) ? x : d; }
  function n(v) { return String(Math.round(v * 1000) / 1000); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function dois(k) { return ("0" + k).slice(-2); }
  function copia(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k] = o[k]; }); return r; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  var AZUL = "#1a5fb4", RUIM = "#d11a1a", N9 = "NBR 9050:2020 ";
  var ESC_PLANTA = [50, 75, 100, 125], ESC_BANHO = [25, 20];

  /* ------------------------------------------------------------ CONFIGURAÇÃO */
  var CAMPOS = ["local", "bairro", "municipio", "uf", "proprietario", "rt", "registro", "data", "art", "nota"];
  function normalizar(o) {
    o = o && typeof o === "object" ? o : {}; var r = { dados: o.dados && typeof o.dados === "object" ? o.dados : {}, escalaPlanta: num(o.escalaPlanta, null), escalaBanheiro: num(o.escalaBanheiro, 25) };
    CAMPOS.forEach(function (k) { r[k] = txt(o[k]).trim().slice(0, 300); }); if (ESC_PLANTA.indexOf(r.escalaPlanta) < 0) r.escalaPlanta = null; if (ESC_BANHO.indexOf(r.escalaBanheiro) < 0) r.escalaBanheiro = 25; return r;
  }
  function estilo(padrao) {
    var E = LM().estilo(padrao); function cam(nome, mm, dash, cor) { E.camadas[nome] = { mm: mm, dash: dash || null, cor: cor }; }
    cam("ACS-ROTA", 0.4, "4 1.6", AZUL); cam("ACS-GIRO", 0.2, "2.4 1.2", AZUL); cam("ACS-AZUL", 0.2, null, AZUL); cam("ACS-RUIM", 0.55, null, RUIM); cam("ACS-LIDER", 0.1, null, AZUL); cam("ACS-LINHA", 0.18, null, "#000"); cam("ACS-FINA", 0.1, null, "#5b6470"); cam("ACS-CHAMA", 0.09, "1.2 0.8", "#8a93a0");
    cam("ACS-PISO", 0.5, null, "#000"); cam("INC-QUADRO", 0.35, null, "#000"); cam("INC-MEDIDA", 0.25, null, AZUL); cam("ARQ-LIDER-INC", 0.13, null, AZUL); return E;
  }

  /* ------------------------------------------------------------ A PEÇA REAL (a malha do 3D) na folha */
  var COR = { "Inox": "#c4cad0", "inox escovado": "#c4cad0" };
  function corDe(s) { var F = MOB(), c = s.cor || COR[s.material] || (F && F.CORES && F.CORES[s.material]); if (typeof c === "number") return "#" + ("000000" + c.toString(16)).slice(-6); return /^#[0-9a-f]{6}$/i.test(txt(c)) ? c : "#dfe3e7"; }
  function malhaDe(s) {   /* caixa e cilindro da família viram malha; a malha pronta passa direto */
    var v = [], f = [], i, x = num(s.x, 0), y = num(s.y, 0), z = num(s.z, 0);
    if (s.v && s.f) return { v: s.v, f: s.f, o: [x, y, z] };
    if (s.forma === "caixa" && s.dx > 0 && s.dz > 0) { var a = s.dx / 2, b = s.dz / 2, h = num(s.dy, 0.01), r = num(s.rot, 0), c = Math.cos(r), d = Math.sin(r); [[-a, -b], [a, -b], [a, b], [-a, b]].forEach(function (q) { v.push(q[0] * c + q[1] * d, 0, -q[0] * d + q[1] * c); }); for (i = 0; i < 12; i += 3) v.push(v[i], h, v[i + 2]); f = [0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6]; for (i = 0; i < 4; i++) { var j = (i + 1) % 4; f.push(i, 4 + j, j, i, 4 + i, 4 + j); } return { v: v, f: f, o: [x, y, z] }; }
    if (s.forma === "cilindro" && s.raio > 0) { var N = 20, L = num(s.altura, 0.1), ex = s.eixo || "y"; function P(t, k) { var p = s.raio * Math.cos(t), q = s.raio * Math.sin(t), e = k; return ex === "x" ? [e, p, q] : ex === "z" ? [p, q, e] : [p, e, q]; } for (var k = 0; k < 2; k++) for (i = 0; i < N; i++) { var p3 = P(i / N * 2 * Math.PI, k * L); v.push(p3[0], p3[1], p3[2]); } v.push.apply(v, P(0, 0).map(function (q, w) { return "xyz"[w] === ex ? 0 : 0 * q; })); v.push.apply(v, "xyz".split("").map(function (e) { return e === ex ? L : 0; })); for (i = 0; i < N; i++) { var m = (i + 1) % N; f.push(i, m, N + m, i, N + m, N + i, 2 * N, m, i, 2 * N + 1, N + i, N + m); } return { v: v, f: f, o: [x, y, z] }; }
    return null;
  }
  function malhas(av, f, base) {
    var S = arr(av && av.solidos).map(function (s) { var m = malhaDe(s); return m ? { id: s.id || s.nome, material: s.material, v: m.v, f: m.f, x: m.o[0], y: m.o[1], z: m.o[2], cor: corDe(s) } : null; }).filter(Boolean);
    return PR().daFamilia({ solidos: S }, f).filter(function (m) { return m.pos.length && !/^gravação/.test(txt(m.material)); }).map(function (m) { m.cor = S.filter(function (s) { return s.id === m.id; })[0].cor; m.contraste = 0.45; m.inteiro = true; void base; return m; });
  }
  /* a vista vira caminhos de reta: as manchas de tom e as linhas visíveis; x, y = o canto de cima, à esquerda da janela no papel */
  function real(D, M, o, x, y) {
    if (!M.length) return null; var v = PR().vista(M, { base: o.base, eixo: o.eixo, corteD: o.corteD, k: o.k, janela: o.janela, px: o.px || 6 });
    function anda(d) { var i = 0; return d.replace(/-?\d+(?:\.\d+)?/g, function (t) { return n(+t + (i++ % 2 ? y : x)); }); }
    v.cheios.forEach(function (c) { D.add('<path d="' + anda(c.d) + '" fill="' + c.cor + '" fill-rule="evenodd" stroke="none"/>'); });
    [["silhueta", 0.13], ["vinco", 0.06]].forEach(function (t) { var L = v.linhas.filter(function (l) { return l[4] === t[0]; }); if (L.length) D.add('<path d="' + L.map(function (l) { return "M" + n(l[0] + x) + " " + n(l[1] + y) + "L" + n(l[2] + x) + " " + n(l[3] + y); }).join("") + '" fill="none" stroke="#39424e" stroke-width="' + t[1] + '" stroke-linecap="round" data-cam="ACS-FINA"/>'); });
    return v;
  }
  /* a altura que interessa a quem instala, por peça: [altura do piso, o que é] */
  function alturas(f, av) {
    var v = (av && av.valores) || {}, y = num(f.y, 0), id = txt(f.famId), o = [];
    function p(h, t) { h = num(h, null); if (h != null) o.push({ h: h + y, t: t }); }
    if (id === "acs-barra") { p(v.Altura_eixo, "Barra de apoio"); if (v.Vertical) p(num(v.Altura_eixo, 0) + num(v.Comprimento, 0), ""); }
    else if (/bacia|vaso/.test(id)) p(v.Altura_borda, "Borda da bacia"); else if (/lavatorio|cuba/.test(id)) p(v.Altura_borda, "Borda do lavatório");
    else if (id === "acs-espelho") { p(v.Altura_base, "Base do espelho"); p(num(v.Altura_base, 0) + num(v.Altura, 0), "Topo do espelho"); } else if (id === "acs-placa") { p(v.Altura_base, "Base da placa"); }
    else p(num(v.Altura_montagem, num(v.Altura_base, num(v.Altura_eixo, null))), txt(av && av.nome) || id);
    return o;
  }

  /* ------------------------------------------------------------ SÍMBOLO DA CADEIRA DE RODAS EM PLANTA: no módulo de 0,80 x 1,20 m (NBR 9050 4.2.2). dir = para onde a pessoa olha */
  function cadeira(D, M, c, dir, o) {
    o = o || {}; var k = M.k, L = Math.sqrt(dot(dir, dir)) || 1, fy = [dir[0] / L, dir[1] / L], fx = [-fy[1], fy[0]], p0 = M.Pp(c), cam = o.cam || "ACS-AZUL";
    function P(a, b) { return [p0[0] + (fx[0] * a + fy[0] * b) * k, p0[1] + (fx[1] * a + fy[1] * b) * k]; } function R(x0, y0, x1, y1, cm) { D.poli([P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1)], cm || cam, true); }
    if (o.modulo !== false) { D.add('<polygon points="' + [P(-0.4, -0.6), P(0.4, -0.6), P(0.4, 0.6), P(-0.4, 0.6)].map(function (q) { return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="#e8f0fb" stroke="none"/>'); R(-0.4, -0.6, 0.4, 0.6, "ACS-GIRO"); }
    R(-0.315, -0.42, -0.275, 0.16); R(0.275, -0.42, 0.315, 0.16);                       /* rodas traseiras com o aro */
    R(-0.24, -0.34, 0.24, 0.10); R(-0.24, -0.38, 0.24, -0.34);                          /* assento e encosto */
    R(-0.24, 0.20, -0.20, 0.32); R(0.20, 0.20, 0.24, 0.32);                             /* rodízios */
    R(-0.17, 0.34, -0.03, 0.50); R(0.03, 0.34, 0.17, 0.50); D.linha(P(-0.2, 0.1)[0], P(-0.2, 0.1)[1], P(-0.15, 0.34)[0], P(-0.15, 0.34)[1], cam); D.linha(P(0.2, 0.1)[0], P(0.2, 0.1)[1], P(0.15, 0.34)[0], P(0.15, 0.34)[1], cam);   /* apoios de pé */
    var h = P(0, -0.2); D.circ(h[0], h[1], 0.10 * k, cam);                              /* a pessoa: cabeça e ombros */
    D.poli([-1, -0.8, -0.4, 0, 0.4, 0.8, 1].map(function (t) { return P(t * 0.23, -0.2 - 0.11 * Math.sqrt(Math.max(0, 1 - t * t)) + 0.02); }), cam, false);
  }
  function giro(D, M, c, o) { var p = M.Pp(c), r = 0.75 * M.k, i; o = o || {}; D.circ(p[0], p[1], r, "ACS-GIRO"); [30, 150, 270].forEach(function (a) { var t = a * Math.PI / 180, x = p[0] + r * Math.cos(t), y = p[1] + r * Math.sin(t), ux = -Math.sin(t), uy = Math.cos(t), s = o.seta || 1.8; D.cheio([[x + ux * s / 2, y + uy * s / 2], [x - ux * s / 2 - uy * s * 0.36, y - uy * s / 2 + ux * s * 0.36], [x - ux * s / 2 + uy * s * 0.36, y - uy * s / 2 - ux * s * 0.36]], AZUL); }); void i; }

  /* ------------------------------------------------------------ PLANTA COM A ROTA */
  function planta(c, X, ip) {
    var D = c.D, d = DS(), P = PS()._int, g = G(), den = X.escala, Lc = P.listasDoPav(c, ip), cx = P.caixa(Lc.paredes, []), M = d.mapa(cx, 0, 0, 1000 / den), r = X.rotas[ip], pav = X.L.pavs[ip], cota = num(pav && pav.cota, 0), pid = {}, faltou = []; M.den = den; Lc.paredes.forEach(function (w) { pid[w.id] = w; }); X.mapa[ip] = { M: M, cx: cx };
    d.paredesPlanta(D, M, Lc.paredes, "layout", Lc.vaos); d.pilaresPlanta(D, M, Lc.pilares, "layout"); d.moveisPlanta(D, M, Lc.moveis.filter(function (m) { return !/^(inc-|acs-|hid-)/.test(txt(m.famId)); })); d.vaosPlanta(D, M, Lc.vaos, pid, "layout");
    X.pecas.forEach(function (q) { if (q.pav === ip && !q.fora && /^acs-(piso-tatil|vaga|rebaixo|resgate|balcao|bebedouro|plataforma|barra)/.test(q.f.famId)) pecaDeCima(D, M, X, q); });
    X.familias.forEach(function (q) { if (q.pav === ip && q.av && !q.fora && /^hid-.*(bacia|vaso|lavatorio|cuba|bide|tanque|pia|banheira|mictorio)/.test(q.f.famId)) pecaDeCima(D, M, X, q); });   /* a louça real, e não a caixa dela */
    var es = EP() ? EP().doPavimento(X.estado, cota) : { sobe: [], desce: [] }, rp = EP() ? EP().doPavimento(X.estado, cota, "rampa") : { sobe: [], desce: [] }, nE = [];
    es.sobe.concat(es.desce).forEach(function (q) { var k = EP().escada(D, M, q, { cota: cota }); if (k) nE.push(k); }); rp.sobe.concat(rp.desce).forEach(function (q) { var k = EP().rampa(D, M, q, { cota: cota }); if (k) nE.push(k); });
    /* a rota entra ANTES das cotas de fora: a cota procura lugar livre e a rota não pode ceder o dela */
    var depois = []; if (r && r.ok) {
      r.destinos.forEach(function (q) { if (q.giro) giro(D, M, girosDe(X, q)); });
      r.linhas.forEach(function (l) {
        l.trechos.forEach(function (t) { var a = M.Pp(t.a), b = M.Pp(t.b); D.linha(a[0], a[1], b[0], b[1], t.bom ? "ACS-ROTA" : "ACS-RUIM"); });
        var fim = l.pts[l.pts.length - 1], ant = l.pts[l.pts.length - 2], A = M.Pp(ant), B = M.Pp(fim), C = Math.sqrt(dot(sub(B, A), sub(B, A))) || 1, u = [(B[0] - A[0]) / C, (B[1] - A[1]) / C]; D.cheio([[B[0], B[1]], [B[0] - u[0] * 2.6 - u[1] * 1.05, B[1] - u[1] * 2.6 + u[0] * 1.05], [B[0] - u[0] * 2.6 + u[1] * 1.05, B[1] - u[1] * 2.6 - u[0] * 1.05]], AZUL); });
      if (r.inicio) { var L0 = r.linhas.filter(function (l) { return !l.ramo; })[0], di = L0 ? sub(L0.pts[1], L0.pts[0]) : [0, 1], q0 = [r.inicio.p[0] - di[0] / Math.sqrt(dot(di, di)) * 0.75, r.inicio.p[1] - di[1] / Math.sqrt(dot(di, di)) * 0.75]; cadeira(D, M, q0, di); var ps = M.Pp(q0); depois.push(function () { rotulo(D, "INÍCIO DA ROTA ACESSÍVEL", [ps[0] + 0.5 * M.k + 22, ps[1]], 2.4, 70, AZUL); }); }
    }
    d.cotasExternas(D, M, Lc.paredes, Lc.vaos, { ambientes: Lc.ambientes });
    if (r && r.ok) {
      r.estreitos.forEach(function (e) { depois.push(function () { var p = M.Pp(e.p), t = "NÃO PASSA: " + br(e.largura, 2) + " m"; D.circ(p[0], p[1], 2.2, "ACS-RUIM"); rotulo(D, t, [p[0], p[1] - 5], 2.4, 40, RUIM, p); }); });
      /* o vão livre de cada porta da rota */
      X.L.vaos.forEach(function (v) { if (v.pav !== ip || v.tipo !== "porta") return; var q = RT()._int.portas({ vaos: [v], porParede: X.L.porParede }, ip)[0]; if (!q) return; depois.push(function () { var p = M.Pp(q.c); if (!rotulo(D, "VÃO " + br(q.vl, 2), [p[0] + q.n[0] * 5 + q.u[0] * (v.largura / 2 * M.k + 7), p[1] + q.n[1] * 5], 2, 14, AZUL)) faltou.push("vão da porta " + v.id); }); });
      depois.forEach(function (f) { f(); });
    }
    Lc.ambientes.forEach(function (a) {
      var b = g.bbox(a.pts), P0 = M.P(b[0], b[1]), P1 = M.P(b[2], b[3]), at = [P0[0] + 0.6, P0[1] + 0.6, P1[0] - 0.6, P1[1] - 0.6], ce = M.P(num(a.cx, (b[0] + b[2]) / 2), num(a.cz, (b[1] + b[3]) / 2)), nome = { t: txt(a.nome).toUpperCase(), h: 2.6 }, ar = { t: "A = " + br(a.area, 2) + " m²", h: 2.2 };
      if (!d.rotuloBloco(D, ce, null, at, { jogos: [[nome, ar], [nome]], h: 2.4 }) && !d.rotuloLivre(D, ce, nome.t, 2.2, a.pts.map(function (p) { return M.Pp(p); }))) faltou.push(a.nome);
    });
    d.cotasInternas(D, M, Lc.ambientes, { moveis: [], semLugar: [], cruza: [] }); P.nivel(D, M, X, ip, cota, Lc);
    nE.forEach(function (q) { var p = M.P(q.caixa.cx, q.caixa.cz); q.texto.forEach(function (t, i) { rotulo(D, t, [p[0], p[1] + i * 3], 2.2, 40, "#000"); }); });
    if (faltou.length) c.avisos.push("Planta " + (pav ? pav.nome : ip + 1) + ": sem lugar livre para " + faltou.length + (faltou.length > 1 ? " textos" : " texto") + " (" + faltou.slice(0, 4).join(", ") + ").");
  }
  /* o giro do banheiro acessível é o que a conferência do banheiro achou; o dos outros, o ponto mais folgado da rota */
  function girosDe(X, q) { var b = X.banheiros.filter(function (z) { return z.a.id === q.amb; })[0]; return b && b.conf && b.conf.desenho.giro ? b.conf.desenho.giro : q.p; }
  function rotulo(D, t, pref, h, raio, cor, de) {
    var w = DS().largTexto(t, h) + 0.6, p = D.procura(pref, w, h * 1.2, [pref[0] - raio, pref[1] - raio, pref[0] + raio, pref[1] + raio], { passo: 0.8, folga: 0.2 }); if (!p) return false; D.texto(p[0], p[1] + h * 0.36, t, h, { al: "C", cor: cor });
    if (de) { var dx = p[0] - de[0], dy = p[1] - de[1], L = Math.sqrt(dx * dx + dy * dy); if (L > 9) D.linha(de[0], de[1], p[0] - (Math.abs(dx) > w / 2 ? (dx > 0 ? 1 : -1) * w / 2 : 0), p[1] - (dy > 0 ? 1 : -1) * h * 0.7, "ACS-LIDER"); } return true;
  }
  function pecaDeCima(D, M, X, q) {
    var ms = malhas(q.av, q.f), J; if (!ms.length) return; J = PR().janelaDe(ms, { eixo: "cima" }, 0.02); if ((J.u1 - J.u0) * M.k < 0.6 || (J.v1 - J.v0) * M.k < 0.3) return; var p = M.P(J.u0, J.v0); real(D, ms, { eixo: "cima", k: M.k, janela: J }, p[0], p[1]);
  }

  /* ------------------------------------------------------------ BANHEIRO ACESSÍVEL: planta ampliada */
  function pecasDaSala(X, b) { return X.familias.filter(function (q) { return q.amb === b.a.id && !/^(ra-porta|ra-janela)/.test(q.f.famId); }); }
  function banheiroPlanta(c, X, b) {
    var D = c.D, d = DS(), a = b.a, den = X.B.escalaBanheiro, k = 1000 / den, bb = G().bbox(a.pts), M = d.mapa(bb, 0, 0, k), P = PS()._int, W = {}, i, ds = b.conf && b.conf.desenho, e = 0.15; M.den = den; d.escalaCota(D, den);
    P.listasDoPav(c, a.pav).paredes.forEach(function (w) { W[w.id] = w; });
    b.lados.forEach(function (l) { e = l.parede && W[l.parede] ? num(W[l.parede].espessura, 0.15) : 0.15; var q = [[-0.15, -e], [l.c + 0.15, -e], [l.c + 0.15, 0], [-0.15, 0]].map(function (t) { return M.P(l.p[0] + l.d[0] * t[0] + l.n[0] * t[1], l.p[1] + l.d[1] * t[0] + l.n[1] * t[1]); }); D.add('<polygon points="' + q.map(function (z) { return n(z[0]) + "," + n(z[1]); }).join(" ") + '" fill="#d5d9de" stroke="none"/>'); });
    var V = [], ja = {}; b.lados.forEach(function (l) { l.vaos.forEach(function (v) { if (ja[v.v.id]) return; ja[v.v.id] = 1; V.push(v.v.id); }); }); var vs = P.listasDoPav(c, a.pav).vaos.filter(function (v) { return V.indexOf(v.id) >= 0; });
    for (i = 0; i < a.pts.length; i++) { var p = M.Pp(a.pts[i]), q = M.Pp(a.pts[(i + 1) % a.pts.length]); D.linha(p[0], p[1], q[0], q[1], "ACS-PISO"); }
    d.vaosPlanta(D, M, vs, W, "layout");
    if (ds && ds.transf) poligono(D, ds.transf.map(M.Pp), "#e8f0fb", "ACS-GIRO"); if (ds && ds.aprox) poligono(D, ds.aprox.map(M.Pp), "none", "ACS-GIRO");
    var ms = []; b.pecas.forEach(function (q) { if (num(q.f.y, 0) < b.piso + 2 && !/avisador/.test(q.f.tipoId)) ms = ms.concat(malhas(q.av, q.f)); }); if (ms.length) { var J = { u0: bb[0] - 0.02, u1: bb[2] + 0.02, v0: bb[1] - 0.02, v1: bb[3] + 0.02 }, o = M.P(J.u0, J.v0); real(D, ms, { eixo: "cima", k: k, janela: J }, o[0], o[1]); }
    if (ds && ds.giro) { giro(D, M, ds.giro, { seta: 2.6 }); var pg = M.Pp(ds.giro); D.fundo(pg[0] - 14, pg[1] - 3.9, 28, 7.4, "#fff"); D.texto(pg[0], pg[1] - 0.6, "GIRO DE 360°", 2.4, { al: "C", cor: AZUL }); D.texto(pg[0], pg[1] + 2.8, "Ø 1,50 m", 2.4, { al: "C", cor: AZUL }); }
    if (ds && ds.transf) { var ct = M.P((ds.transf[0][0] + ds.transf[2][0]) / 2, (ds.transf[0][1] + ds.transf[2][1]) / 2); rotulo(D, "TRANSFERÊNCIA 0,80 x 1,20", ct, 2, 26, AZUL, ct) ; }
    if (ds && ds.aprox) { var ca = M.P((ds.aprox[0][0] + ds.aprox[2][0]) / 2, (ds.aprox[0][1] + ds.aprox[2][1]) / 2); rotulo(D, "APROXIMAÇÃO 0,80 x 1,20", ca, 2, 26, AZUL, ca); }
    /* cotas: cada parede com o eixo das peças encostadas nela e, por fora, a medida total */
    b.lados.forEach(function (l, il) {
      if (l.c < 0.3) return; var S = [0, l.c], th = l.parede && W[l.parede] ? num(W[l.parede].espessura, 0.15) : 0.15, s0 = th * k; b.pecas.forEach(function (q) { if (q.lado !== il || !/bacia|vaso|lavatorio|cuba|banco|ducha|maca/.test(q.f.famId)) return; S.push(q.s); }); l.vaos.forEach(function (v) { S.push(v.s0, v.s1); });
      S.sort(function (x, y) { return x - y; }); S = S.filter(function (x, j) { return x >= -0.01 && x <= l.c + 0.01 && (!j || x - S[j - 1] > 0.02); }); var pp = S.map(function (s) { return M.P(l.p[0] + l.d[0] * s, l.p[1] + l.d[1] * s); }), sg = [pp[pp.length - 1][0] - pp[0][0], pp[pp.length - 1][1] - pp[0][1]], fora = [-l.n[0], -l.n[1]], esq = sg[1] * fora[0] - sg[0] * fora[1] > 0 ? 1 : -1;
      if (S.length > 2) D.cadeia(pp, esq * (s0 + 5), S.slice(1).map(function (s, j) { return d.cotaTxt(s - S[j]); }), { desde: pp.map(function () { return s0 + 0.8; }) });
      D.cadeia([pp[0], pp[pp.length - 1]], esq * (s0 + (S.length > 2 ? 11.5 : 5)), [d.cotaTxt(l.c)], { desde: [s0 + 0.8, s0 + 0.8] });
    });
    /* as letras das vistas, na ordem das paredes */
    b.vistas.forEach(function (v) { var l = v.l, m = M.P(l.p[0] + l.d[0] * l.c / 2 + l.n[0] * Math.min(1.0, b.prof(l) * 0.3), l.p[1] + l.d[1] * l.c / 2 + l.n[1] * Math.min(1.0, b.prof(l) * 0.3)), p = D.procura(m, 8, 8, [m[0] - 26, m[1] - 26, m[0] + 26, m[1] + 26], { passo: 1, folga: 0.3 }); if (!p) return; D.circ(p[0], p[1], 2.6, "ACS-LINHA"); var u = [-l.n[0], -l.n[1]]; D.cheio([[p[0] + u[0] * 4.3, p[1] + u[1] * 4.3], [p[0] + u[0] * 2.7 - u[1] * 1.7, p[1] + u[1] * 2.7 + u[0] * 1.7], [p[0] + u[0] * 2.7 + u[1] * 1.7, p[1] + u[1] * 2.7 - u[0] * 1.7]], "#000"); D.texto(p[0], p[1] + 0.95, v.letra, 2.6, { al: "C", peso: 0.12 }); });
  }
  function poligono(D, P, fundo, cam) { if (fundo !== "none") D.add('<polygon points="' + P.map(function (q) { return n(q[0]) + "," + n(q[1]); }).join(" ") + '" fill="' + fundo + '" stroke="none"/>'); D.poli(P, cam, true); }

  /* ------------------------------------------------------------ BANHEIRO ACESSÍVEL: a vista de uma parede, com as alturas */
  function banheiroVista(c, X, b, v) {
    var D = c.D, d = DS(), l = v.l, den = X.B.escalaBanheiro, k = 1000 / den, base = { u: [l.n[1], 0, -l.n[0]], v: [0, -1, 0], d: [l.n[0], 0, l.n[1]] }, uA = dot([base.u[0], base.u[2]], l.p), uB = uA + l.c * dot([base.u[0], base.u[2]], l.d), u0 = Math.min(uA, uB), u1 = Math.max(uA, uB), H = b.pe, y0 = b.piso, w = (u1 - u0) * k, h = H * k; d.escalaCota(D, den);
    function Y(y) { return h - (y - y0) * k; } function U(s) { return (uA + s * dot([base.u[0], base.u[2]], l.d) - u0) * k; }
    l.vaos.forEach(function (q) { var a = Math.min(U(q.s0), U(q.s1)), z = Math.max(U(q.s0), U(q.s1)), yt = Y(y0 + q.y1), yb = Y(y0 + q.y0), porta = q.v.tipo === "porta"; D.fundo(a, yt, z - a, yb - yt, "#f3f4f6"); D.ret(a, yt, z - a, yb - yt, "ACS-LINHA"); D.ret(a + 1.4, yt + 1.4, z - a - 2.8, yb - yt - (porta ? 1.4 : 2.8), "ACS-FINA"); });
    var ms = [], minha = []; b.pecas.forEach(function (q) {
      if (q.f.host) return; var lq = b.lados[q.lado]; if (!lq) return; var cs = dot(lq.n, l.n); if (cs < -0.5) return;   /* a peça da parede de trás ficaria na frente de tudo */
      if (cs < 0.5 && q.fundo(l) > 1.6) return; if (/avisador/.test(q.f.tipoId)) return; ms = ms.concat(malhas(q.av, q.f)); if (cs > 0.9 && q.lado === v.i) minha.push(q);
    });
    if (ms.length) real(D, ms, { base: base, k: k, janela: { u0: u0, u1: u1, v0: y0 - 0.01, v1: y0 + H } }, 0, 0);
    D.linha(0, 0, 0, h, "ACS-LINHA"); D.linha(w, 0, w, h, "ACS-LINHA"); D.linha(0, 0, w, 0, "ACS-LINHA"); D.linha(-3, h, w + 3, h, "ACS-PISO");
    /* alturas: a peça da metade esquerda é cotada à esquerda, a outra à direita; alturas iguais viram uma cota só */
    var LD = [[], []]; minha.forEach(function (q) { var s = U(q.s); alturas(q.f, q.av).forEach(function (t) { var L = LD[s < w / 2 ? 0 : 1], ig = L.filter(function (z) { return Math.abs(z.h - t.h) < 0.012; })[0]; if (ig) { ig.x = s < w / 2 ? Math.max(ig.x, s) : Math.min(ig.x, s); return; } if (t.h - y0 > 0.05) L.push({ h: t.h, x: s }); }); });
    LD.forEach(function (L, lado) { L.sort(function (p, q) { return p.h - q.h; }).forEach(function (t, i) { var X0 = lado ? w : 0, of = 5 + i * 5.2; D.linha(t.x, Y(t.h), X0 + (lado ? of + 1 : -of - 1), Y(t.h), "ACS-CHAMA"); D.cadeia([[X0, h], [X0, Y(t.h)]], lado ? -of : of, [d.cotaTxt(t.h - y0)], { semExt: true }); }); });
    var S = [0, w]; minha.forEach(function (q) { if (/bacia|vaso|lavatorio|cuba|banco|ducha|barra|alarme|papeleira/.test(q.f.famId + q.f.tipoId)) S.push(U(q.s)); }); l.vaos.forEach(function (q) { S.push(U(q.s0), U(q.s1)); }); S.sort(function (p, q) { return p - q; }); S = S.filter(function (x, i) { return !i || x - S[i - 1] > 1.6; }); if (S[S.length - 1] < w - 0.01) S[S.length - 1] = w;
    if (S.length > 2) D.cadeia(S.map(function (x) { return [x, h]; }), -5.5, S.slice(1).map(function (x, i) { return d.cotaTxt((x - S[i]) / k); }), {}); D.cadeia([[0, h], [w, h]], S.length > 2 ? -12.5 : -5.5, [d.cotaTxt((u1 - u0))], S.length > 2 ? { semExt: true } : {});
    if (!minha.length && !l.vaos.length) void 0;
  }

  /* ------------------------------------------------------------ DETALHE DE CADA PEÇA: de frente e de lado, com o fabricante e de onde veio a medida */
  function detalhePeca(c, X, t) {
    var D = c.D, q = t.q, f = { famId: q.f.famId, tipoId: q.f.tipoId, x: 0, y: 0, z: 0, rotY: 0 }, ms = malhas(q.av, f), v = q.av.valores || {}, d = DS(), cx = PR().caixaDe(ms), W = cx.x1 - cx.x0, H = cx.y1 - cx.y0, P = cx.z1 - cx.z0, chao = /piso-tatil|vaga|rebaixo|resgate/.test(f.famId), den, x = 0, y = 0;
    var L = [2, 5, 10, 20, 25, 50, 100]; den = L.filter(function (e) { return (W + (chao ? 0 : P)) * 1000 / e <= 62 && (chao ? P : H) * 1000 / e <= 56; })[0] || 100; var k = 1000 / den; d.escalaCota(D, 25);
    function um(eixo, w, h, J) { real(D, ms, { eixo: eixo, k: k, janela: J, px: 8 }, x, y); return [w * k, h * k]; }
    if (chao) { um("cima", W, P, { u0: cx.x0, u1: cx.x1, v0: cx.z0, v1: cx.z1 }); D.cadeia([[0, P * k], [W * k, P * k]], -5, [mm(W)], {}); D.cadeia([[0, P * k], [0, 0]], 5, [mm(P)], {}); }
    else {
      um("z", W, H, { u0: cx.x0, u1: cx.x1, v0: cx.y0, v1: cx.y1 }); D.cadeia([[0, H * k], [W * k, H * k]], -5, [mm(W)], {}); D.cadeia([[0, H * k], [0, 0]], 5, [mm(H)], {});
      x = W * k + 15; D.linha(x, -2, x, H * k + 2, "ACS-PISO"); D.add('<rect x="' + n(x - 2.2) + '" y="-2" width="2.2" height="' + n(H * k + 4) + '" fill="#d5d9de" stroke="none"/>');   /* a parede, para ler o afastamento */
      var z0 = Math.min(0, cx.z0); um("-x", cx.z1 - z0, H, { u0: z0, u1: cx.z1, v0: cx.y0, v1: cx.y1 }); D.cadeia([[x, H * k], [x + (cx.z1 - z0) * k, H * k]], -5, [mm(cx.z1 - z0)], {});
      if (f.famId === "acs-barra" && v.Afastamento) D.texto(x + P * k + 3, H * k / 2, "Ø " + mm(v.Diametro) + " · livre " + mm(v.Afastamento), 2.2, {});
    }
    var yt = (chao ? P : H) * k + 12, li = [], alt = alturas({ famId: f.famId, y: 0 }, q.av).filter(function (z) { return z.h > 0.02 && z.t; })[0];
    li.push("Quantidade: " + t.qtd); if (alt && !chao) li.push((/acs-(espelho|placa)/.test(f.famId) ? alt.t : "Altura de instalação") + ": " + br(alt.h, 2) + " m do piso"); if (v.Fabricante) li.push("Fabricante: " + v.Fabricante + (v.Modelo ? ", " + v.Modelo : "")); var fm = txt(v.Medida_fonte).split(";").filter(function (s) { return !/pendente|conferir/i.test(s); }).join(";").trim(); if (fm) li.push("Medida: " + fm);   /* ⚠ o que falta conferir vai para a tela, nunca escrito na folha */ if (f.famId === "acs-barra") li.push("Carga de 150 kg em qualquer sentido (" + N9 + "7.6)");
    var yy = yt; li.forEach(function (s) { AS().quebrar(s, 2.2, 78).forEach(function (z) { D.texto(0, yy, z, 2.2, {}); yy += 3.2; }); }); D.texto(0, yy + 2.6, t.nome, 3, { peso: 0.12 }); D.texto(0, yy + 6.4, "ESCALA: 1/" + den + " (medidas em mm)", 2.2, {});
  }
  function mm(v) { return br(v * 1000, 0); }

  /* ------------------------------------------------------------ MÓDULO DE REFERÊNCIA E GIROS (NBR 9050 4.2.2 e 4.3.4) */
  function modulos(D) {
    var d = DS(), k = 1000 / 50, M = { k: k, Pp: function (p) { return [p[0] * k, p[1] * k]; }, P: function (x, y) { return [x * k, y * k]; } }, x = 0; d.escalaCota(D, 50);
    function caso(w, h, t, fonte, fn) { fn(x); D.cadeia([M.P(x, 1.5), M.P(x + w, 1.5)], -4.5, [d.cotaTxt(w)], {}); D.cadeia([M.P(x, 1.5), M.P(x, 1.5 - h)], 4.5, [d.cotaTxt(h)], {}); AS().quebrar(t, 2.3, 34).concat([fonte]).forEach(function (s, i) { D.texto((x + w / 2) * k, 1.5 * k + 11 + i * 3.3, s, 2.3, { al: "C" }); }); x += Math.max(w, 1.2) + 0.85; }
    caso(0.8, 1.2, "Módulo de referência", "(4.2.2)", function (x) { cadeira(D, M, [x + 0.4, 0.9], [0, -1]); });
    caso(1.2, 1.2, "Giro de 90°", "(4.3.4)", function (x) { cadeira(D, M, [x + 0.6, 0.9], [0, -1], { modulo: false }); D.poli([[x, 0.3], [x + 1.2, 0.3], [x + 1.2, 1.5], [x, 1.5]].map(M.Pp), "ACS-GIRO", true); arco(D, M, [x + 0.6, 0.9], 0.52, -90, 0); });
    caso(1.5, 1.2, "Giro de 180°", "(4.3.4)", function (x) { cadeira(D, M, [x + 0.75, 0.9], [0, -1], { modulo: false }); D.poli([[x, 0.3], [x + 1.5, 0.3], [x + 1.5, 1.5], [x, 1.5]].map(M.Pp), "ACS-GIRO", true); arco(D, M, [x + 0.75, 0.9], 0.54, -90, 90); });
    caso(1.5, 1.5, "Giro de 360°", "(4.3.4)", function (x) { cadeira(D, M, [x + 0.75, 0.75], [0, -1], { modulo: false }); giro(D, M, [x + 0.75, 0.75]); });
  }
  function arco(D, M, c, r, a0, a1) { var P = [], i, k = 16; for (i = 0; i <= k; i++) { var t = (a0 + (a1 - a0) * i / k) * Math.PI / 180; P.push(M.Pp([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)])); } D.poli(P, "ACS-AZUL", false); var b = P[k], a = P[k - 2], C = Math.sqrt(dot(sub(b, a), sub(b, a))) || 1, u = [(b[0] - a[0]) / C, (b[1] - a[1]) / C]; D.cheio([[b[0] + u[0], b[1] + u[1]], [b[0] - u[0] - u[1] * 0.7, b[1] - u[1] + u[0] * 0.7], [b[0] - u[0] + u[1] * 0.7, b[1] - u[1] - u[0] * 0.7]], AZUL); }

  /* ------------------------------------------------------------ QUADROS */
  function quadroConferencia(X) {
    var R = RG().ACS, L = [], vl = R.vaoLivre(); function l(item, ex, pj, f) { L.push([item, ex, pj, f]); }
    X.pavs.forEach(function (ip) {
      var r = X.rotas[ip], nome = X.L.pavs[ip] ? X.L.pavs[ip].nome : "Pavimento " + (ip + 1), pt = RT()._int.portas(X.L, ip).filter(function (p) { return p.porta; }); if (!r || !r.ok) return;
      var mn = r.linhas.length ? r.estreitos.filter(function (e) { return e.tipo === "passagem"; }).reduce(function (m, e) { return Math.min(m, e.largura); }, Infinity) : Infinity;
      l("Rota acessível, largura livre - " + nome, "≥ " + br(RT().ROTA, 2) + " m", mn === Infinity ? "≥ " + br(RT().ROTA, 2) + " m" : br(mn, 2) + " m", "6.11.1");
      if (pt.length) l("Porta da rota, menor vão livre - " + nome, "≥ " + br(vl.valor, 2) + " m", br(Math.min.apply(null, pt.map(function (p) { return p.vl; })), 2) + " m", "6.11.2.4");
      l("Área de giro de 360° - " + nome, "Ø 1,50 m", r.destinos.filter(function (q) { return q.giro; }).length + " de " + r.destinos.length + " ambientes", "4.3.4");
    });
    X.banheiros.forEach(function (b) {
      var nome = txt(b.a.nome), q = function (re, f) { return b.pecas.filter(function (z) { return re.test(z.f.famId) && (!f || f(z)); })[0]; }, bd = q(/bacia|vaso/), lv = q(/lavatorio|cuba/), al = q(/acs-alarme/, function (z) { return z.f.tipoId === "botao"; }), es = q(/acs-espelho/), bar = b.pecas.filter(function (z) { return z.f.famId === "acs-barra"; }); function m(z, i) { var A = z && alturas(z.f, z.av)[i || 0]; return A ? br(A.h - b.piso, 2) + " m" : "não há"; }
      l("Bacia, altura da borda - " + nome, "0,43 a 0,45 m", m(bd), "7.7.2.1"); l("Lavatório, altura da borda - " + nome, "0,78 a 0,80 m", m(lv), "7.8"); l("Transferência lateral - " + nome, "0,80 x 1,20 m", b.conf && b.conf.desenho.transf ? "0,80 x 1,20 m" : "não há", "7.5 b"); l("Giro - " + nome, "Ø 1,50 m", b.conf && b.conf.desenho.giro ? "Ø 1,50 m" : "não há", "7.5");
      l("Barras de apoio da bacia - " + nome, "3", String(bar.filter(function (z) { return !/barra-lav/.test(z.f.id); }).length), "7.7.2.2"); l("Botão de alarme, altura - " + nome, "0,40 m", m(al), "5.6.4.1"); if (es) l("Espelho, altura da base - " + nome, "≤ 0,90 m", m(es), "7.11");
    });
    return L;
  }
  function pecasUsadas(X) {
    var T = {}, out = []; X.familias.forEach(function (q) { if (!/^acs-/.test(q.f.famId) || q.f.famId === "acs-cadeira") return; var k = q.f.famId + "|" + q.f.tipoId + "|" + JSON.stringify(q.f.inst && q.f.inst.Comprimento || ""); if (!T[k]) { T[k] = { q: q, qtd: 0, nome: nomePeca(X, q) }; out.push(T[k]); } T[k].qtd++; });
    return out.sort(function (a, b) { return a.nome.localeCompare(b.nome, "pt", { numeric: true }); });
  }
  function nomePeca(X, q) { var F = X.def(q.f.famId), t = F && arr(F.tipos).filter(function (z) { return z.id === q.f.tipoId; })[0], a = F ? txt(F.nome).replace(/\s*\(.*\)$/, "") : q.f.famId, b = t ? txt(t.nome).replace(/\s*\((NBR|SINAPI)[^)]*\)/g, "") : ""; return b && b.toLowerCase().indexOf(a.toLowerCase().slice(0, 12)) === 0 ? b : a + (b ? ": " + b.charAt(0).toLowerCase() + b.slice(1) : ""); }
  function textosNotas(X) {
    var L = [], R = RG().ACS, tem = function (re) { return X.familias.some(function (q) { return re.test(q.f.famId + "|" + q.f.tipoId); }); };
    L.push("Medidas em metros, salvo indicação. Alturas contadas do piso acabado.");
    L.push("Linha azul tracejada: rota acessível, com largura livre mínima de " + br(RT().ROTA, 2) + " m, piso firme, regular e antiderrapante (" + N9 + "6.3.2 e 6.11.1).");
    L.push("Portas da rota com vão livre mínimo de " + br(R.vaoLivre().valor, 2) + " m por 2,10 m e maçaneta de alavanca (" + N9 + "6.11.2).");
    L.push("Desnível de até 5 mm dispensa tratamento; de 5 a 20 mm recebe chanfro de 1:2; acima disso, rampa (" + N9 + "6.3.4).");
    if (tem(/acs-barra/)) L.push("Barras de apoio resistentes a 150 kg em qualquer sentido, com 30 a 45 mm de diâmetro e no mínimo 40 mm livres até a parede. Reforçar a parede no ponto de fixação (" + N9 + "7.6).");
    if (tem(/lavatorio/)) L.push("Lavatório sem coluna até o piso, com sifão e tubulação afastados ou protegidos, e torneira de alavanca, sensor ou equivalente (" + N9 + "7.8).");
    if (tem(/acs-alarme/)) L.push("Alarme do sanitário com botão a 0,40 m do piso e aviso sonoro e luminoso do lado de fora (" + N9 + "5.6.4.1).");
    if (tem(/acs-piso-tatil/)) L.push("Piso tátil com contraste de luminância de no mínimo 30 pontos em relação ao piso ao redor (NBR 16537:2024).");
    if (tem(/acs-vaga/)) L.push("Vaga reservada com faixa adicional de circulação de 1,20 m e sinalização horizontal e vertical (Resolução Contran 965/2022, Anexo I).");
    return L;
  }

  /* ------------------------------------------------------------ CONFERÊNCIA (só na tela) */
  function conferir(X) {
    var out = [], v = X.campos; function p(nivel, texto, fonte, ids) { out.push({ nivel: nivel, texto: texto, fonte: fonte || "", ids: ids || [] }); }
    X.pavs.forEach(function (ip) { var r = X.rotas[ip], nome = X.L.pavs[ip] ? X.L.pavs[ip].nome : "Pavimento " + (ip + 1); if (!r) return; if (!r.ok) { p("erro", nome + ": " + r.motivo, N9 + "6.1.1.2"); return; } r.estreitos.forEach(function (e) { p("erro", nome + ": " + e.texto, e.fonte, e.tipo === "porta" ? [e.id] : [txt(e.id).replace(/^amb:/, "")]); }); r.semCaminho.forEach(function (a) { p("erro", nome + ": a cadeira de rodas não chega em " + a.nome + ". Confira a porta.", N9 + "6.1.1.2", [a.id]); }); r.destinos.forEach(function (q) { if (!q.giro) p("aviso", nome + ": não achei giro de 1,50 m em " + q.nome + ". Tire ou afaste um móvel.", RT().FONTE_GIRO, [q.amb]); }); });
    if (!X.banheiros.length) p("erro", "Não há banheiro acessível no modelo. Use o comando Banheiro acessível.", N9 + "7.4.3"); X.banheiros.forEach(function (b) { arr(b.conf && b.conf.faltas).forEach(function (f) { p("erro", b.a.nome + ": " + f.texto + ".", f.fonte, [b.a.id]); }); if (b.conf && !b.conf.desenho.giro) p("erro", b.a.nome + ": não cabe o giro de 1,50 m.", N9 + "7.5", [b.a.id]); });
    var a = null; try { a = AU() ? AU().auditar({ estado: X.estado, avaliarFam: X.aval, dados: X.dados }) : null; } catch (e) { a = null; } arr(a && a.problemas).forEach(function (q) { if (q.peso === "info" || q.codigo === "ACS_PENDENCIAS" || /^ACS_(PORTA_VAO|SANIT_(BORDA|LAVATORIO|TRANSFERENCIA|GIRO))$/.test(q.codigo)) return; p(q.gravidade === "erro" ? "erro" : (q.peso === "pendente" ? "conferir" : "aviso"), q.titulo + ". " + (q.solucoes[0] ? q.solucoes[0].texto : ""), q.fonte, q.pecas); });
    X.usadas.forEach(function (t) { if (t.q.av && t.q.av.valores && t.q.av.valores.Medida_pendente) p("conferir", t.nome + ": medida sem ficha do fabricante. Confira com o produto que vai comprar.", "", [t.q.f.id]); });
    [["proprietario", "o proprietário"], ["rt", "o responsável técnico"], ["local", "o endereço"], ["municipio", "o município"]].forEach(function (q) { if (!v[q[0]]) p("falta", "Preencha " + q[1] + ": o campo saiu em branco no carimbo."); });
    p("conferir", "Calçada e caminho da rua até a entrada: a rota desenhada começa na porta. Confira inclinação, rebaixo e piso tátil do lado de fora.", N9 + "6.12"); return out;
  }

  /* ------------------------------------------------------------ PREPARO */
  function preparar(modelo, B, c) {
    var L = IA().leitura(modelo.estado, modelo.avaliarFam, B.dados), X = { L: L, B: B, dados: B.dados, estado: modelo.estado, aval: modelo.avaliarFam, rotas: {}, mapa: {}, pavs: [], banheiros: [] };
    X.def = function (id) { var F = global.FamiliasRA, H = global.HidFamilias || null, f = F && F.obter ? F.obter(id, true) : null; return f || (H && H.porId ? H.porId(id) : null); };
    L.ambientes.forEach(function (a) { if (X.pavs.indexOf(a.pav) < 0) X.pavs.push(a.pav); }); X.pavs.sort(function (a, b) { return a - b; });
    X.familias = arr(modelo.estado && modelo.estado.familias).filter(function (f) { return f && f.id != null; }).map(function (f) { var av = null; try { av = modelo.avaliarFam(f.famId, f.tipoId, f.inst); } catch (e) { av = null; } var p = [num(f.x, 0) + Math.sin(num(f.rotY, 0)) * 0.05, num(f.z, 0) + Math.cos(num(f.rotY, 0)) * 0.05], a = f.host && !/^acs-/.test(f.famId) ? null : L.ambientes.filter(function (z) { return z.pav === L.pavDe(num(f.y, 0)) && dentro(p, z.pts); })[0]; return { f: f, av: av, amb: a ? a.id : null, pav: L.pavDe(num(f.y, 0)), fora: !a, p: p }; });
    X.pecas = X.familias.filter(function (q) { return /^acs-/.test(q.f.famId) && q.av; });
    X.pavs.forEach(function (ip) { X.rotas[ip] = RT().simular({ L: L, ip: ip }); });
    L.ambientes.forEach(function (a) { if (a.tipo.id !== "banheiro" && a.tipo.id !== "lavabo") return; var ps = X.familias.filter(function (q) { return q.amb === a.id && q.av; }), tem = ps.some(function (q) { return q.f.famId === "acs-barra"; }); if (!tem && !a.acessivel) return; X.banheiros.push(banheiroDe(X, a, ps)); });
    X.usadas = pecasUsadas(X); void c; return X;
  }
  function dentro(p, P) { var d = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p[1]) !== (P[j][1] > p[1]) && p[0] < (P[j][0] - P[i][0]) * (p[1] - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) d = !d; return d; }
  function banheiroDe(X, a, ps) {
    var E = AB()._int.lados(X.L, a, a.pts), b = { a: a, piso: num(a.base, 0), pe: Math.min(num(a.pe, 2.6), 3.2), lados: E, conf: null, vistas: [], pecas: [] }; try { b.conf = AB().conferir({ estado: X.estado, avaliarFam: X.aval, dados: X.dados, ambienteId: a.id }); } catch (e) { b.conf = null; }
    b.prof = function (l) { return Math.max.apply(null, a.pts.map(function (p) { return dot(sub(p, l.p), l.n); })); };
    ps.forEach(function (q) { var f = q.f, dir = [Math.sin(num(f.rotY, 0)), Math.cos(num(f.rotY, 0))], pos = [num(f.x, 0), num(f.z, 0)], m = null; E.forEach(function (l, i) { if (dot(l.n, dir) < 0.9) return; var s = dot(sub(pos, l.p), l.d), z = Math.abs(dot(sub(pos, l.p), l.n)); if (s < -0.1 || s > l.c + 0.1) return; if (!m || z < m.z) m = { i: i, z: z, s: s }; }); b.pecas.push({ f: f, av: q.av, lado: m ? m.i : -1, s: m ? m.s : 0, fundo: function (l) { return dot(sub(pos, l.p), l.n); } }); });
    /* todas as paredes com mais de 60 cm, a partir da parede da bacia (a mais importante sai como vista A) */
    var ini = 0; b.pecas.forEach(function (q) { if (/bacia|vaso/.test(q.f.famId) && q.lado >= 0) ini = q.lado; }); for (var j = 0, k = 0; j < E.length; j++) { var i2 = (ini + j) % E.length; if (E[i2].c >= 0.6) b.vistas.push({ i: i2, l: E[i2], letra: "ABCDEFGH".charAt(k++) }); } b.vistas = b.vistas.slice(0, 8); return b;
  }

  /* ------------------------------------------------------------ GERAR */
  var FMT = [{ id: "A1", w: 841, h: 594 }, { id: "A0", w: 1189, h: 841 }], MG = { e: 25, o: 10 };
  function falha(t) { return { ok: false, folhas: [], avisos: [t], motivo: t }; }
  function gerar(modelo, opcoes) {
    var op = opcoes || {}, B = normalizar(op.acessibilidade), Aq = dep("ArqPranchas", "./arqpranchas.js"); if (!Aq || !Aq._cad || !DS() || !DG() || !LM() || !PS() || !IA() || !RT() || !AB() || !PR()) return falha("Os motores das folhas de acessibilidade não carregaram. Feche e abra o programa de novo.");
    var feitas = null, r = Aq._cad(modelo, op, { area: { x: 0, y: 0, w: 1140, h: 800 } }, function (c) { feitas = montar(c, modelo, op, B); return feitas; }); if (!feitas) return { ok: false, folhas: [], avisos: arr(r && r.avisos), motivo: arr(r && r.avisos)[0] || "" };
    feitas.avisos = arr(r.avisos).filter(function (a) { return !/^Limites (do município|de EXEMPLO)|não tem fases|beiralNaProjecao|taxa de ocupa/i.test(a); }).filter(function (a, i, T) { return T.indexOf(a) === i; });
    feitas.imagensPorChave = r.imagensPorChave || {}; feitas.jogo = "acessibilidade"; feitas.tituloPdf = "Projeto de acessibilidade"; feitas.cliente = txt(op.proprietario || op.contratante); return feitas;
  }
  function montar(c, modelo, op, B) {
    var g = DG(), P = PS()._int, E = estilo(op.padrao), blocos = [], X = preparar(modelo, B, c), sW = P.CAR.w + 2, sH = P.CAR.h + 2; c.E = E;
    var v = X.campos = { obra: txt(op.obra), ocupacao: ocupacao(B), local: B.local || txt(op.local), bairro: B.bairro, municipio: B.municipio, uf: B.uf, proprietario: B.proprietario || txt(op.proprietario), rt: B.rt || txt(op.responsavel), registro: B.registro || txt(op.registro), art: B.art, data: B.data || txt(op.data) || P.dataHoje() };
    /* a escala da planta: a maior que cabe na A1 com o carimbo; quem escolheu, escolheu */
    var maior = [0, 0]; X.pavs.forEach(function (ip) { var b = P.caixa(P.listasDoPav(c, ip).paredes, []); if (b[0] < b[2]) { maior[0] = Math.max(maior[0], b[2] - b[0]); maior[1] = Math.max(maior[1], b[3] - b[1]); } });
    X.escala = B.escalaPlanta || ESC_PLANTA.filter(function (e) { return maior[0] * 1000 / e + 60 <= 560 && maior[1] * 1000 / e + 70 <= 460; })[0] || 100; X.conferencia = conferir(X);
    function bloco(id, grupo, titulo, fn) { var D = DS().novo(E, true), b; c.D = D; c.def = { id: id, pav: 0, numero: "" }; try { b = g.capturar(D, fn); } catch (e) { c.avisos.push(titulo + ": " + (e && e.message ? e.message : String(e))); if (op.depurar) throw e; return; } if (b.box) blocos.push({ id: id, g: grupo, titulo: titulo, w: b.box[2] - b.box[0], h: b.box[3] - b.box[1], bloco: b, esc: "" }); }
    function comTitulo(nome, escala, fn) { var D = c.D, m0 = g.marca(D); fn(); var rec = g.recorte(D, m0, g.marca(D)); if (rec.box) { var x = rec.box[0], y = rec.box[3] + 5; D.texto(x, y + 4, nome, 4, { peso: 0.12 }); D.texto(x, y + 8.4, escala ? "ESCALA: 1/" + escala : "SEM ESCALA", 2.5); } }
    function esc1(e) { if (blocos.length) blocos[blocos.length - 1].esc = "1:" + e; }
    X.pavs.forEach(function (ip) { var nome = P.nomePav(X, ip); bloco("planta-" + (ip + 1), "planta", "ROTA ACESSÍVEL " + nome, function () { comTitulo("Rota acessível: " + P.frase(nome), X.escala, function () { planta(c, X, ip); }); }); esc1(X.escala); });
    X.banheiros.forEach(function (b, i) {
      var N = txt(b.a.nome).toUpperCase(); bloco("banheiro-" + (i + 1), "banheiro", N, function () { comTitulo(txt(b.a.nome) + ": planta", B.escalaBanheiro, function () { banheiroPlanta(c, X, b); }); }); esc1(B.escalaBanheiro);
      b.vistas.forEach(function (w) { bloco("banheiro-" + (i + 1) + "-vista-" + w.letra, "banheiro", N, function () { comTitulo(txt(b.a.nome) + ": vista " + w.letra, B.escalaBanheiro, function () { banheiroVista(c, X, b, w); }); }); esc1(B.escalaBanheiro); });
    });
    bloco("modulos", "quadro", "MÓDULO DE REFERÊNCIA E GIROS", function () { comTitulo("Módulo de referência e giros", 50, function () { modulos(c.D); }); }); esc1(50);
    X.quadro = quadroConferencia(X); if (X.quadro.length) bloco("quadro", "quadro", "QUADRO DE MEDIDAS", function () { PS().tabela(c.D, 0, 0, [84, 30, 34, 22], [{ cels: ["ITEM", "EXIGIDO", "PROJETO", "NBR 9050"], cab: true }].concat(X.quadro), { titulo: "ACESSIBILIDADE: EXIGIDO E PROJETO", h: 2.3, al: ["E", "C", "C", "C"] }); });
    if (X.usadas.length) bloco("pecas", "quadro", "RELAÇÃO DE PEÇAS", function () { PS().tabela(c.D, 0, 0, [92, 52, 16], [{ cels: ["PEÇA", "FABRICANTE E MODELO", "QTD"], cab: true }].concat(X.usadas.map(function (t) { var q = t.q.av.valores || {}; return [t.nome, [q.Fabricante, q.Modelo].filter(Boolean).join(", ") || "a definir na compra", String(t.qtd)]; })), { titulo: "PEÇAS DE ACESSIBILIDADE", h: 2.3, al: ["E", "E", "C"] }); });
    bloco("notas", "quadro", "NOTAS", function () { P.notas(c.D, 0, 0, 160, "NOTAS GERAIS", textosNotas(X)); });
    X.usadas.forEach(function (t, i) { bloco("det-" + (i + 1), "detalhe", "DETALHE", function () { detalhePeca(c, X, t); }); });

    var ord = { planta: 0, banheiro: 1, quadro: 2, detalhe: 3 }; blocos.forEach(function (b, k) { b.ord = ord[b.g] * 1000 + k; }); blocos.sort(function (p, q) { return p.ord - q.ord; });
    var pede = [Math.max.apply(null, blocos.map(function (b) { return b.w; })), Math.max.apply(null, blocos.map(function (b) { return b.h; }))], fmt = null; FMT.some(function (f) { if (pede[0] <= f.w - MG.e - MG.o - 8 && pede[1] <= f.h - 2 * MG.o - 8) { fmt = f; return true; } return false; });
    if (!fmt) { fmt = { id: "ESPECIAL", w: Math.ceil(Math.max(1189, pede[0] + MG.e + MG.o + 12)), h: Math.ceil(Math.max(841, pede[1] + 2 * MG.o + 12)) }; c.avisos.push("A planta é maior que a A0 em 1/" + X.escala + ": a folha saiu com " + fmt.w + " x " + fmt.h + " mm para não dividir o desenho."); }
    var W = fmt.w - MG.e - MG.o - 8, H = fmt.h - 2 * MG.o - 8, lista = P.arrumar(blocos, W, H, sW, sH), tampa = []; lista.forEach(function (f) { tampa = tampa.concat(LM()._int.cobertos(f, W, H, sW, sH)); }); if (tampa.length) X.conferencia.push({ nivel: "erro", texto: "Desenho encoberto na folha: " + tampa.join(", ") + ".", fonte: "", ids: [] });
    var verif = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, blocosSobrepostos: tampa.length, blocosCortados: 0, blocosPerto: 0, porFolha: [] }, X0 = MG.e + 4, Y0 = MG.o + 4, prefixo = "ACS";
    var folhas = lista.map(function (f, k) {
      var D = DS().novo(E, true), rot = dois(k + 1), num0 = prefixo + "-" + rot, mapaB = {}, es = {}; f.forEach(function (q) { mapaB[q.b.id] = q.b.bloco; es[q.b.id] = q.b.esc || "SEM ESCALA"; }); g.compor(D, { itens: f.map(function (q) { return { id: q.b.id, x: q.x, y: q.y, w: q.b.w, h: q.b.h }; }) }, mapaB, { x: X0, y: Y0 }, { escalas: es, numerar: false });
      var cf = DS().conferir(D, [MG.e, MG.o, fmt.w - MG.o, fmt.h - MG.o]); verif.textoTexto += cf.textoTexto.length; verif.textoLinha += cf.textoLinha.length; verif.foraJanela += cf.foraJanela.length; verif.total += cf.total; verif.porFolha.push({ numero: num0, textoTexto: cf.textoTexto, textoLinha: cf.textoLinha, foraJanela: cf.foraJanela });
      var F = DS().novo(E, false), z = copia(v), tit = f.map(function (q) { return q.b.titulo; }), nd = tit.indexOf("DETALHE") >= 0; tit = tit.filter(function (t, q, A) { return A.indexOf(t) === q && t !== "DETALHE"; }); if (nd) tit.push("DETALHES DAS PEÇAS");
      F.ret(MG.e, MG.o, fmt.w - MG.e - MG.o, fmt.h - 2 * MG.o, "INC-QUADRO"); z.conteudo = tit.join(", "); z.escala = "INDICADA"; z.folha = rot + "/" + dois(lista.length); P.carimbo(F, fmt.w - MG.o - P.CAR.w, fmt.h - MG.o - P.CAR.h, z, { tituloProjeto: "PROJETO DE ACESSIBILIDADE" }); if (B.nota) F.texto(MG.e + 4, fmt.h - MG.o - 3, B.nota, 2.5);
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(fmt.w) + 'mm" height="' + n(fmt.h) + 'mm" viewBox="0 0 ' + n(fmt.w) + " " + n(fmt.h) + '" font-family="' + esc(AS().FONTE.css) + '" data-folha="acessibilidade-' + rot + '" data-numero="' + num0 + '"><title>' + esc(num0 + " - " + tit.slice(0, 3).join(", ")) + '</title><rect x="0" y="0" width="' + n(fmt.w) + '" height="' + n(fmt.h) + '" fill="#fff"/><g data-corpo="1">' + D.svg() + '</g><g data-folha-moldura="1">' + F.svg() + "</g></svg>"; if (/NaN|undefined/.test(svg)) c.avisos.push("Folha " + num0 + ": há valor inválido no desenho.");
      return { id: "acessibilidade-" + rot, tipo: "acessibilidade", tipos: ["acessibilidade"], rotulo: rot, numero: num0, titulo: tit.slice(0, 3).join(", "), formato: fmt.id, escala: "INDICADA", svg: svg, blocos: f.map(function (q) { return q.b.id; }) };
    });
    return { ok: folhas.length > 0, folhas: folhas, formato: fmt.id, escalaPlanta: X.escala, indices: c.idx, lista: folhas.map(function (f) { return { numero: f.numero, titulo: f.titulo, formato: f.formato, escala: f.escala }; }), verificacao: verif, prefixo: prefixo, revisao: txt(op.revisao) || "R00",
      acessibilidade: { rotas: X.pavs.map(function (ip) { return X.rotas[ip]; }), banheiros: X.banheiros.map(function (b) { return { id: b.a.id, nome: b.a.nome, vistas: b.vistas.length, faltas: arr(b.conf && b.conf.faltas) }; }), quadro: X.quadro, pecas: X.usadas.map(function (t) { return { nome: t.nome, qtd: t.qtd, famId: t.q.f.famId, tipoId: t.q.f.tipoId }; }), conferencia: X.conferencia, campos: v } };
  }
  function ocupacao(B) { var d = txt(B.dados.divisao).toUpperCase(); if (!d) return ""; var q = arr(RG().divisoes && RG().divisoes()).filter(function (z) { return z.divisao === d; })[0]; return AS().quebrar(d + (q ? " - " + txt(q.descricao) : ""), 2.3, 64).slice(0, 2).join("\n"); }

  var api = { VERSAO: 1, gerar: gerar, normalizar: normalizar, ESC_PLANTA: ESC_PLANTA, ESC_BANHO: ESC_BANHO, _int: { malhas: malhas, real: real, malhaDe: malhaDe, alturas: alturas, cadeira: cadeira, modulos: modulos, preparar: preparar } };
  global.AcsFolhas = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
