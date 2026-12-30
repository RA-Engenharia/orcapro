/* =====================================================================
 * hidrede.js — PROJETO INTELIGENTE etapa 2: a LINHA DA REDE (motor PURO, ES5, Node-testável). 17/10/2026.
 *
 * Pedido do Rogério: "Quando você colocar a linha onde vai passar a rede secundária, ele já identifica e leva até ela. A gente
 * fala se vai por baixo da viga baldrame ou se corta a viga baldrame… manda tudo para a rede primária no tubo de 100, e dali
 * entra na caixa de inspeção mais próxima, e assim vai montando."
 *
 *   HidRede.gerar({ estado, avaliarFam, ops, rede (id da op hidRede), parametros })
 *     → { ok, ops (o LOTE: tira o que esta linha gerou antes e põe caixas, coletor, ramais, anotações), caixas[], coletor[],
 *         ramais[], interferencias[], baldrames[], avisos[], pendencias[], decisoes[] }
 *   HidRede.baldrames(estado, parametros) / HidRede.cruzamentos(p1, p2, raio, baldrames)   (o "Ligar ambiente" usa também)
 *
 * COMO MONTA:
 *  1. a linha (op hidRede, js/biminstrede.js) = o eixo do coletor em planta, do montante para a SAÍDA (último ponto);
 *  2. as ESPERAS de esgoto (ponta que "continua", abaixo do piso: as do "Ligar ambiente", a base de um tubo de queda) — cada uma
 *     desce perpendicular à linha e entra numa CAIXA DE INSPEÇÃO ali (junção de coletores = caixa);
 *  3. CAIXAS DE INSPEÇÃO onde a NBR 8160 exige: em cada mudança de direção (vértice), em cada junção, na saída, e entre duas
 *     caixas a mais que es8160.inspecao[entre_dispositivos_max] (intercaladas por igual);
 *  4. cotas de MONTANTE para JUSANTE: o ramal desce com a declividade mínima do DN dele; o coletor sai de cada caixa na cota da
 *     entrada mais baixa e desce com a declividade mínima do DN dele (BimInst.declMinDn = a maior entre a tabela e o modelador);
 *  5. VIGA BALDRAME (do modelo estrutural: viga com o topo perto do piso térreo; sem modelo, parametros.baldrame
 *     { altura, largura, topo } sob as paredes do térreo): "por_baixo" (padrão) — o tubo passa ABAIXO da viga com folga: o
 *     ramal ganha uma descida vertical na espera, o coletor uma queda na caixa de montante; "atravessar" — o tubo fura a viga
 *     com tubo-camisa, a interferência é marcada (anotação no 3D) e avisada: "furo em viga: verificar com o projeto estrutural".
 * ⚠ Nenhum número de norma aqui: distâncias de inspeção, DN mínimo do coletor e declividades vêm do HidNormas; os "hid:ok" são
 *   geometria/critério de desenho, declarados e trocáveis em parametros.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function BE() { return dep("BimEdit", "./bimedit.js"); }
  function NN() { return dep("HidNormas", "./hidnormas.js"); }
  function HK() { return dep("HidKit", "./hidkit.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function copia(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  var CASAS = 10000;   // hid:ok 4 casas do biminst
  function r4(v) { return Math.round(v * CASAS) / CASAS; }
  function chao4(v) { return Math.floor(v * CASAS + 1e-6) / CASAS; }   // hid:ok arredondamento (a cota a jusante nunca sobe)
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  var EPS = 1e-6;   // hid:ok
  function d2(a, b) { var dx = a.x - b.x, dz = a.z - b.z; return Math.sqrt(dx * dx + dz * dz); }
  function raio(dn) { return dn / 1000 / 2; }   /* DN em mm → raio em m */
  (function () { var R = dep("BimInstRede", "./biminstrede.js"); if (R && R.registrar) R.registrar(); })();

  /* ⚠ GEOMETRIA / CRITÉRIO DE PROJETO (não é norma) — trocável em parametros, declarado no memorial */
  var GEO_REDE = {
    folgaBaldrame: 0.05,     // hid:ok folga livre entre o topo do tubo e o fundo da viga baldrame (critério do projetista)
    baldrameAcima: 0.20,     // hid:ok viga com o topo até 0,20 m ACIMA do piso térreo…
    baldrameAbaixo: 1.50,    // hid:ok …e até 1,50 m abaixo dele = viga baldrame
    esticaLinha: 1.50,       // hid:ok quanto a linha proposta pode passar da ponta para chegar no pé de uma espera (m)
    juntarCaixas: 0.60,      // hid:ok duas caixas a menos disto ao longo da linha viram uma só (o diâmetro da caixa)
    fundoCaixa: 0.10,        // hid:ok do tubo mais baixo ao fundo da caixa (calha/assentamento)
    esperaSaida: 0.60,       // hid:ok o toco de espera da saída predial depois da última caixa (o ramal até a rede pública continua dali)
    folgaTampa: 0.10,        // hid:ok da bolsa do tubo que entra até a laje da tampa: a boca no corpo da parede, longe da tampa (desenho)
    aprofundaMax: 0.10,      // hid:ok quanto a queda na espera pode crescer sozinha para as duas conexões caberem; acima disso a cota fica e sai o aviso
    folgaTubo: 0.03,         // hid:ok folga livre entre o ramal da rede e o tubo que ele cruza por baixo
    tolPiso: 0.10            // hid:ok espera "no piso": a ponta a até 10 cm acima do terreno
  };
  function geo(par, k) { return par && par[k] != null && isFinite(Number(par[k])) ? Number(par[k]) : GEO_REDE[k]; }

  /* ---------------------------------------------------------- GEOMETRIA DA LINHA */
  function linha(pontos) {
    var P = arr(pontos).map(function (p) { return { x: num(p.x, 0), z: num(p.z, 0) }; }), s = [0];
    for (var i = 1; i < P.length; i++) s.push(s[i - 1] + d2(P[i - 1], P[i]));
    return { P: P, s: s, L: s[s.length - 1] };
  }
  function noPonto(Lh, sv) {
    for (var i = 1; i < Lh.P.length; i++) if (sv <= Lh.s[i] + EPS) { var a = Lh.P[i - 1], b = Lh.P[i], L = Lh.s[i] - Lh.s[i - 1] || 1, t = (sv - Lh.s[i - 1]) / L; return { x: r4(a.x + (b.x - a.x) * t), z: r4(a.z + (b.z - a.z) * t), seg: i - 1 }; }
    var u = Lh.P[Lh.P.length - 1]; return { x: u.x, z: u.z, seg: Lh.P.length - 2 };
  }
  function projetar(Lh, p, aceita) {
    var melhor = null, livre = null;
    for (var i = 1; i < Lh.P.length; i++) {
      var a = Lh.P[i - 1], b = Lh.P[i], dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz, t = L2 > 0 ? ((p.x - a.x) * dx + (p.z - a.z) * dz) / L2 : 0;
      t = Math.max(0, Math.min(1, t));
      var q = { x: a.x + dx * t, z: a.z + dz * t }, d = d2(p, q);
      if (!melhor || d < melhor.d - EPS) melhor = { d: d, s: Lh.s[i - 1] + t * Math.sqrt(L2), x: q.x, z: q.z };
      if (aceita && (!livre || d < livre.d - EPS) && aceita(p, q)) livre = { d: d, s: Lh.s[i - 1] + t * Math.sqrt(L2), x: q.x, z: q.z };
    }
    return livre || melhor;
  }

  /* ---------------------------------------------------------- BALDRAME */
  function retangulo(p1, p2, larg) {
    var dx = p2.x - p1.x, dz = p2.z - p1.z, L = Math.sqrt(dx * dx + dz * dz); if (!(L > EPS) || !(larg > 0)) return null;
    return { cx: (p1.x + p2.x) / 2, cz: (p1.z + p2.z) / 2, ux: dx / L, uz: dz / L, hl: L / 2, hw: larg / 2 };
  }
  function terrenoDe(estado, par) {
    if (par && par.cotaTerreno != null && isFinite(Number(par.cotaTerreno))) return { y: Number(par.cotaTerreno), origem: "informado" };
    var bases = arr(estado.caixas).filter(function (c) { return c && c.tipo === "parede"; }).map(function (c) { return c.cy - num(c.altura, 0) / 2; });
    if (bases.length) return { y: r4(Math.min.apply(null, bases)), origem: "base das paredes do térreo" };
    return null;
  }
  /* as vigas baldrame: do modelo (viga com o topo perto do piso térreo) ou, sem viga no modelo, as do parâmetro sob as paredes do térreo */
  function baldrames(estado, par) {
    par = par || {};
    var T = terrenoDe(estado, par), out = [];
    if (!T) return { lista: [], origem: null, terreno: null };
    function dem(c) { return !!(c.faseDemolida && String(c.faseDemolida) !== "Nenhum"); }   /* B2b: o demolido não existe no estado final */
    arr(estado.caixas).forEach(function (c) {
      if (!c || c.tipo !== "viga" || dem(c)) return;
      var alt = num(c.altura, 0), topo = c.cy + alt / 2;
      if (topo > T.y + geo(par, "baldrameAcima") + EPS || topo < T.y - geo(par, "baldrameAbaixo") - EPS) return;
      var cs = Math.cos(num(c.rotY, 0)), sn = Math.sin(num(c.rotY, 0)), h = num(c.comprimento, 0) / 2;
      var R = retangulo({ x: c.cx - h * cs, z: c.cz + h * sn }, { x: c.cx + h * cs, z: c.cz - h * sn }, num(c.espessura, 0));
      if (R) { R.id = c.id; R.yBase = r4(topo - alt); R.yTopo = r4(topo); R.largura = num(c.espessura, 0); out.push(R); }
    });
    if (out.length) return { lista: out, origem: "modelo", terreno: T };
    var B = par.baldrame;
    if (B && num(B.altura, 0) > 0 && num(B.largura, 0) > 0 && isFinite(num(B.topo, NaN))) {
      arr(estado.caixas).forEach(function (c) {
        if (!c || c.tipo !== "parede" || dem(c) || Math.abs(c.cy - num(c.altura, 0) / 2 - T.y) > geo(par, "baldrameAcima")) return;
        var cs = Math.cos(num(c.rotY, 0)), sn = Math.sin(num(c.rotY, 0)), h = num(c.comprimento, 0) / 2, topo = T.y + num(B.topo, 0);
        var R = retangulo({ x: c.cx - h * cs, z: c.cz + h * sn }, { x: c.cx + h * cs, z: c.cz - h * sn }, num(B.largura, 0));
        if (R) { R.id = "baldrame:" + c.id; R.virtual = true; R.yBase = r4(topo - num(B.altura, 0)); R.yTopo = r4(topo); R.largura = num(B.largura, 0); out.push(R); }
      });
      return { lista: out, origem: "parametro", terreno: T };
    }
    return { lista: [], origem: null, terreno: T };
  }
  /* o trecho p1→p2 (3D) cruza a viga em planta? → { b, t (fração no trecho, no meio da travessia), ponto, y (eixo do tubo lá) } */
  function cruzamentos(p1, p2, r, lista) {
    var out = [];
    arr(lista).forEach(function (b) {
      function loc(p) { var dx = p.x - b.cx, dz = p.z - b.cz; return { u: dx * b.ux + dz * b.uz, v: -dx * b.uz + dz * b.ux }; }
      var a = loc(p1), c = loc(p2), du = c.u - a.u, dv = c.v - a.v, t0 = 0, t1 = 1, H = b.hl + r, W = b.hw + r;
      function clip(pp, qq) { if (Math.abs(pp) < EPS) return qq >= -EPS; var q = qq / pp; if (pp < 0) { if (q > t1) return false; if (q > t0) t0 = q; } else { if (q < t0) return false; if (q < t1) t1 = q; } return true; }
      if (!clip(-du, a.u + H) || !clip(du, H - a.u) || !clip(-dv, a.v + W) || !clip(dv, W - a.v) || !(t1 - t0 > EPS)) return;
      /* o ponto mais ALTO do tubo dentro da faixa da viga (o tubo desce: o início da travessia) */
      var ty = p1.y >= p2.y ? t0 : t1, y = p1.y + (p2.y - p1.y) * ty;
      /* ATRAVESSA = sai de um lado da viga e chega do outro (o ramal que sai do ambiente); senão o tubo corre DENTRO da faixa
         dela (descida embutida na parede, trecho paralelo sob a parede) — esse não se resolve descendo */
      var atravessa = Math.abs(a.v) > b.hw - EPS && Math.abs(c.v) > b.hw - EPS && (a.v > 0) !== (c.v > 0);
      out.push({ b: b, t: ty, ponto: { x: r4(p1.x + (p2.x - p1.x) * ty), y: r4(y), z: r4(p1.z + (p2.z - p1.z) * ty) }, y: y, faixa: [t0, t1], atravessa: atravessa });
    });
    return out;
  }

  /* ---------------------------------------------------------- AS ESPERAS */
  function vivas(ops) {
    var K = HK(), lista = K ? K.achatar(ops) : arr(ops), apag = {};
    lista.forEach(function (o, i) { if (o && o.op === "apagar" && o.id != null) apag[o.id] = i; });
    return lista.filter(function (o, i) { return o && o.op !== "apagar" && !(o.id != null && apag[o.id] > i); });
  }
  function esperasDe(estado, avaliarFam, ops, redeId, T, par) {
    var B = BI(), R = B.rede(estado, avaliarFam), porId = {}, daRede = {};
    /* a ÚLTIMA definição do trecho manda (05/11/2026): a espera do ambiente que a rede emendou (redeParte "espera", abaixo) volta a
       ser do ambiente quando o "limpar" a restaura — a op antiga da rede ainda está na lista, mas a de depois é a do ambiente */
    vivas(ops).forEach(function (o) { if (o.id == null) return; if (o.op === "trecho" || o.op === "peca") daRede[o.id] = o.rede != null ? 1 : 0; else if (o.rede != null) daRede[o.id] = 1; });
    arr(estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) { porId[t.id] = t; });
    return arr(R.continuacoes).filter(function (c) {
      var t = porId[c.trecho]; if (!t || t.sistema !== "esgoto" || daRede[t.id] || daRede[String(t.id).replace(/b$/, "")]) return false;
      return c.y <= T.y + geo(par, "tolPiso");
    }).map(function (c) { var t = porId[c.trecho]; return { trecho: t.id, ponta: c.ponta, x: c.x, y: c.y, z: c.z, dn: t.dn }; });
  }

  /* ======================================================= GERAR */
  /* ⚠ COTA DE CONTROLE (19/10/2026): a cota MÁXIMA do eixo do tubo de DN `dn` que entra na caixa de inspeção cuja tampa está em `yT`
     (pela parede, abaixo da laje da tampa com folga — ou dentro do corpo do dispositivo de PVC). É a cota de entrada que o esgoto do
     ambiente (js/hidrota.js) usa como raiz para chegar na espera já na profundidade da caixa, sem descida na espera. `L0` = a linha
     (tipoCaixa/tampa), opcional. Sem ficha de geometria → Infinity (sem limite). */
  function yMaxEntrada(par, dn, yT, L0) {
    par = par || {}; L0 = L0 || {};
    var CIr = dep("HidCI", "./hidcigeo.js"), fcr = CIr && CIr.ficha ? CIr.ficha() : null, GGr = dep("HidGeo", "./biminstgeo.js");
    var tipoCx = CIr && CIr.TIPOS && CIr.TIPOS[par.tipoCaixa || L0.tipoCaixa] ? (par.tipoCaixa || L0.tipoCaixa) : "alvenaria", tampaCx = (par.tampa || L0.tampa) === "ferro" ? "ferro" : "concreto", ehPvc = tipoCx === "pvc300";
    var escCx = !ehPvc && CIr && CIr.escolher ? CIr.escolher(tipoCx, 0, tampaCx) : null, lajeCx = escCx && escCx.desenho ? num(escCx.desenho.tampa_m, 0) : 0;
    if (!GGr) return Infinity;
    if (!ehPvc) return yT - lajeCx - geo(par, "folgaTampa") - GGr.cotasConexao("pvc_esgoto", "luva", dn).od * 0.0005;   // hid:ok mm → m (meia bolsa)
    if (!fcr) return Infinity;
    return yT - (fcr.corpo.alt + fcr.tampa.alt) * 0.001 + (fcr.corpo.alt - CIr.FORMA.colarinho) * 0.001 - GGr.cotasConexao("pvc_esgoto", "luva", dn).od * 0.0005;   // hid:ok mm → m
  }
  /* a espera `w` (ponta solta do trecho do ambiente) segue RETA até a caixa `c`? Então o trecho da espera é redefinido (mesmo id, as
     marcas do ambiente ficam) da origem dele até a entrada da caixa, e a op guarda a original para o limpar devolver. Só se: mesmo DN
     e material de esgoto, mesmo rumo em planta, nada ligado no meio dele e a declividade final ≥ a mínima do DN (nunca menor que a
     do ramal: a espera já descia). → a op (redeParte "espera") ou null */
  var COS_EMENDA = Math.cos(10 * Math.PI / 180);   // hid:ok 10° — o limite da luva no js/biminst.js decidirBase (desvio < 10°)
  /* ⚠ O RAMAL DA REDE NÃO ATRAVESSA OUTRO TUBO (23/12/2026). Da espera à caixa ele ia reto sem olhar quem estava no caminho: o ramal do tanque passava DENTRO da saída da caixa
     de gordura. Cruzando na mesma faixa de altura, ele desce na espera e passa por baixo. Devolve quanto descer (0 = livre) e por causa de quais tubos. Só o cruzamento em planta
     longe das duas pontas (ali é ligação, não cruzamento); tubo em pé fica fora: descer não resolve. */
  function desceDosTubos(segs, w, c, dn, estado, redeId, folga) {
    var out = { desce: 0, ids: [] };
    arr(segs).forEach(function (g) {
      var L = d2(g.p1, g.p2); if (!(L > EPS)) return;
      var rx = g.p2.x - g.p1.x, rz = g.p2.z - g.p1.z;
      arr(estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
        if (!t.p1 || !t.p2 || t.id === w.trecho || t.rede === redeId || t.sistema === "eletrica") return;
        var sx = t.p2.x - t.p1.x, sz = t.p2.z - t.p1.z, Lt = d2(t.p1, t.p2), den = rx * sz - rz * sx; if (Lt < EPS || Math.abs(t.p2.y - t.p1.y) > Lt) return;
        if (Math.abs(den) < 0.17 * L * Lt) return;   // hid:ok seno de 10°: quase paralelo não é cruzamento
        var rs = raio(dn) + raio(num(t.dn, dn)), qx = t.p1.x - g.p1.x, qz = t.p1.z - g.p1.z, u = (qx * sz - qz * sx) / den, v = (qx * rz - qz * rx) / den;
        if (u * L < -rs || (u - 1) * L > rs || v * Lt < -rs || (v - 1) * Lt > rs) return;
        var X = { x: g.p1.x + rx * u, z: g.p1.z + rz * u }; if (d2(X, w) < rs || d2(X, c) < rs) return;   /* nas pontas do ramal é ligação */
        /* ⚠ O TUBO QUE SE LIGA NA ESPERA NÃO ESTÁ NO CAMINHO DELA (26/12/2026). Com o canto de 45° o caminho conferido começa na ORIGEM da espera, onde chegam os ramais do cômodo.
           O ramal do segundo tanque, que entra ali em junção, contava como tubo atravessado: o ramal externo descia 11 cm e ganhava dois joelhos (AS-2TANQUES, DEGRAU_RAMAL). */
        if ([t.p1, t.p2].some(function (q) { return [g.p1, g.p2].some(function (k) { return d2(q, k) < geoTol() && Math.abs(num(q.y, 0) - num(k.y, 0)) < geoTol(); }); })) return;
        var yT = t.p1.y + (t.p2.y - t.p1.y) * Math.max(0, Math.min(1, v)), yR = g.p1.y + (g.p2.y - g.p1.y) * Math.max(0, Math.min(1, u)), mg = rs + folga;
        if (yR >= yT + mg - EPS || yR <= yT - mg + EPS) return;
        if (out.ids.indexOf(t.id) < 0) out.ids.push(t.id);
        out.desce = Math.max(out.desce, yR - (yT - mg));
      });
    });
    return out;
  }
  /* ⚠ A QUEDA NA ESPERA TEM DE CABER ENTRE OS DOIS JOELHOS (23/12/2026). O ramal descia só o que faltava para entrar no corpo da caixa de inspeção: com 14,7 cm, os dois
     joelhos DN 100 ficavam um dentro do outro (as bolsas pedem 18 cm). Devolve quanto a queda precisa AUMENTAR, na mesma régua do auditor de encaixe (HidEncaixe.deficits). */
  function faltaNaQueda(w, c, y0, desce, i, L, dn, estado) {
    var HE = dep("HidEncaixe", "./hidencaixe.js"), G = dep("HidGeo", "./biminstgeo.js"); if (!HE || !HE.deficits || !G || !(L > EPS)) return 0;
    var t = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (x) { return x.id === w.trecho; })[0], W = { x: w.x, y: y0, z: w.z }, B1 = { x: w.x, y: y0 - desce, z: w.z };
    var A = t ? (w.ponta === "p1" ? t.p2 : t.p1) : null; if (!A || d2(A, w) < EPS) return 0;   /* a espera que já desce reta não tem o joelho de cima */
    function T(id, p, q) { return { op: "trecho", id: id, sistema: "esgoto", material: "pvc_esgoto", dn: dn, p1: { x: p.x, y: p.y, z: p.z }, p2: { x: q.x, y: q.y, z: q.z } }; }
    var u = { x: (A.x - w.x) / d2(A, w), z: (A.z - w.z) / d2(A, w) }, d = null;
    try { d = HE.deficits([T("a", { x: w.x + u.x, y: y0 + i, z: w.z + u.z }, W), T("v", W, B1), T("b", B1, { x: c.x, y: B1.y - i * L, z: c.z })], { BimInst: BI(), HidGeo: G }); } catch (e) { d = null; }
    return d && d.v > 0 ? d.v + 0.002 : 0;   // hid:ok 2 mm de arredondamento
  }
  function emendaEspera(w, c, yFim, dn, estado, ops, redeId) {
    var trs = arr(estado.instalacoes && estado.instalacoes.trechos), t = trs.filter(function (x) { return x.id === w.trecho; })[0];
    if (!t || t.sistema !== "esgoto" || Number(t.dn) !== Number(dn) || (t.material && t.material !== "pvc_esgoto")) return null;
    var A = w.ponta === "p1" ? t.p2 : t.p1, W = w.ponta === "p1" ? t.p1 : t.p2, La = d2(A, W), Lb = d2(W, c);
    if (!(La > EPS) || !(Lb > EPS)) return null;
    var ux = (W.x - A.x) / La, uz = (W.z - A.z) / La, vx = (c.x - W.x) / Lb, vz = (c.z - W.z) / Lb;
    /* 07/11/2026 (auditor de encaixe 3D, LUVA_DESNECESSARIA): até 10° de desvio em planta o motor põe uma LUVA entre a espera e o ramal (js/biminst.js:
       desvio < 10° = luva) — é o mesmo tubo seguindo para a caixa, com um leve desvio. A espera vira a reta da origem dela até a caixa, sem a luva */
    if (ux * vx + uz * vz < COS_EMENDA) return null;
    /* 29/11/2026 (frente F8, achado do test-hid-sem-luva [4]): a emenda reta da ponta da espera (A) até a caixa só vale se a reta A → caixa cai nos rumos 0°/45°/90° (regra de traçado) — antes aceitava até 10° e saía a 3,4° dos eixos (na casa térrea, a espera a 4,35° partia de um nó e o "refazer" deixava 11 cm de vão). Fora dos rumos: sem emenda reta; o desvio de 45° (desvioEspera) leva a espera até a caixa. */
    if (!rumoCerto(Math.atan2(c.z - A.z, c.x - A.x))) return null;
    /* nada encosta no MEIO do trecho da espera (a geometria dele muda alguns mm na vertical) */
    var meio = trs.some(function (u) { return u.id !== t.id && [u.p1, u.p2].some(function (q) { var s = ((q.x - A.x) * ux + (q.z - A.z) * uz); return s > 0.01 && s < La - 0.01 && Math.abs((q.x - A.x) * uz - (q.z - A.z) * ux) < 0.01 && Math.abs(num(q.y, 0) - (A.y + (W.y - A.y) * s / La)) < 0.02; }); });   // hid:ok 1 cm em planta (tolerância de nó); 2 cm na vertical (TOL do biminst): o que passa por cima, em outra cota (o deitado da ventilação), não encosta — fundia menos e sobrava a luva entre a espera e o ramal
    /* ⚠ 27/12/2026: com a ventilação saindo do MEIO da espera nada emendava e sobrava uma luva a 45 cm da caixa. Se a caixa está na mesma reta, o tubo segue na MESMA declividade: o ponto
       da ventilação não muda nem um milímetro e a chegada fica até 10 cm mais funda */
    var yMeio = null;
    if (meio) {
      if (Math.abs(ux * vz - uz * vx) * Lb > 0.005) return null;   // hid:ok 5 mm fora da reta
      yMeio = chao4(num(A.y, 0) + (num(W.y, 0) - num(A.y, 0)) * (La + Lb) / La);
      if (yMeio > yFim + 1e-4 || yFim - yMeio > 0.10) return null;   // hid:ok nunca mais rasa que a entrada pedida; até 10 cm mais funda
      yFim = yMeio;
    }
    var i = BI().declMinDn("esgoto", dn) / 100, Lt = La + Lb;
    /* 15/11/2026: a junção na linha agora fica na declividade do DN até a caixa (js/hidrota.js, rota:juncaoNaLinha) e as cotas arredondam em 0,1 mm: a reta
       inteira da junção até a caixa pode sair 1 passo da grade (0,1 mm ao todo) abaixo da mínima — arredondamento, não falta de declividade */
    if ((num(A.y, 0) - yFim + 1.0001e-4) / Lt < i - EPS) return null;   // hid:ok 1 passo da grade de 0,1 mm
    var orig = vivas(ops).filter(function (o) { return o.op === "trecho" && o.id === t.id; }).pop(); if (!orig || orig.redeParte === "espera") return null;
    var n = copia(orig); delete n.continua;
    n.p1 = { x: A.x, y: A.y, z: A.z }; n.p2 = { x: c.x, y: yFim, z: c.z };
    n.rede = redeId; n.redeParte = "espera"; n.esperaOriginal = copia(orig);
    return n;
  }
  /* o rumo (rad) cai em 0°/45°/90°… (múltiplo de 45°) com folga de 0,6°? */
  function rumoCerto(rad) { var g = Math.abs(rad * 180 / Math.PI) % 45; return Math.min(g, 45 - g) <= 0.6; }   // hid:ok 0,6° de folga do rumo
  var CHANFRO_ESPERA = 0.15, SOBRA_ESPERA = 0.10;   // hid:ok perna do desvio de 45° (a do HidRota) e reta que sobra na espera (m)
  function chanfroEspera(w, c, yFim, dn, estado, ops, redeId, idR, rCx) {
    var trs = arr(estado.instalacoes && estado.instalacoes.trechos), t = trs.filter(function (x) { return x.id === w.trecho; })[0];
    if (!t || t.sistema !== "esgoto" || Number(t.dn) !== Number(dn) || (t.material && t.material !== "pvc_esgoto")) return null;
    var A = w.ponta === "p1" ? t.p2 : t.p1, W = w.ponta === "p1" ? t.p1 : t.p2, La = d2(A, W), Lb = d2(W, c);
    if (!(La > EPS) || !(Lb > EPS) || Math.abs(A.y - W.y) >= La) return null;   /* a espera vertical (o pé da descida) já é o 90° que vale */
    var ux = (W.x - A.x) / La, uz = (W.z - A.z) / La, vx = (c.x - W.x) / Lb, vz = (c.z - W.z) / Lb;
    var c90 = ux * vx + uz * vz; if (Math.abs(c90) > 0.1 && !(c90 < 0 && -c90 * Lb <= rCx)) return null;   // hid:ok só o canto perpendicular (cos ~ 0), ou a espera que passou do eixo da caixa menos que o raio dela
    var HG = dep("HidGeo", "./biminstgeo.js"), need = 0;
    try { need = HG && HG.faceProduto ? (HG.faceProduto("pvc_esgoto", "joelho45", dn, "luva", 45) || 0) + (HG.faceProduto("pvc_esgoto", "joelho45", dn, "bolsa", 45) || 0) + 0.005 : 0; } catch (eF) { need = 0; }   // hid:ok 5 mm de corte
    /* O RAMAL SAI NO RUMO CERTO (30/11/2026): a caixa quase de lado (até ~6°) da ponta da espera — na casa térrea a espera da caixa de gordura acaba em
       z 7,10 e o eixo da caixa de inspeção está em z 7,25 — virava na PONTA da espera para o CENTRO da caixa: o ramal saía a 3,4° dos eixos e o 45° a 43,3°.
       (1) o canto vai para onde a perpendicular da caixa cai na espera (a espera encurta ou estica até lá): o 45° fica exato e o ramal entra reto no centro;
       (2) sem lugar para o 45° ali, o canto fica na ponta da espera com o ramal PERPENDICULAR a ela, e ele entra reto na parede da caixa de inspeção
           fora do centro (rCx = o raio útil dela; tubos paralelos entrando lado a lado, como na obra). Sem nenhuma das duas, a regra antiga (null). */
    var Le = La, cF = c, sF = (c.x - A.x) * ux + (c.z - A.z) * uz, Wp = { x: A.x + ux * sF, y: A.y + (W.y - A.y) * sF / La, z: A.z + uz * sF }, Lbp = d2(Wp, c);
    var d = sF > EPS && Lbp > EPS ? Math.min(CHANFRO_ESPERA, sF - SOBRA_ESPERA, Lbp / 2) : 0;
    if (d > 0 && d * Math.SQRT2 >= need) { vx = (c.x - Wp.x) / Lbp; vz = (c.z - Wp.z) / Lbp; W = Wp; Lb = Lbp; La = sF; }
    else {
      var lat = (c.x - W.x) * (-uz) + (c.z - W.z) * ux, sg = lat < 0 ? -1 : 1, off = (c.x - W.x) * ux + (c.z - W.z) * uz;
      var rTubo = num(dn, 100) / 2000 * 1.15 + 0.02;   // hid:ok raio externo com folga (≈ DN/2 + 15 %) + 2 cm de parede da caixa
      /* 23/12/2026: a espera que PASSA do eixo da caixa (a saída da caixa de gordura na linha da rede) encurta até o ramal caber na parede dela; sem isso ficava um joelho de 90° deitado */
      var sobra = Math.abs(off) + rTubo - rCx, sobraMin = SOBRA_ESPERA;
      if (rCx > 0 && off < 0 && sobra > 0 && La - sobra > SOBRA_ESPERA) { try { sobraMin = Math.min(SOBRA_ESPERA, HG.faceProduto("pvc_esgoto", "joelho45", dn, "bolsa", 45) + 0.005); } catch (eS) { sobraMin = SOBRA_ESPERA; } sobra += 0.001; W = { x: W.x - ux * sobra, y: W.y + (A.y - W.y) * sobra / La, z: W.z - uz * sobra }; La -= sobra; off += sobra; }   // hid:ok 1 mm de arredondamento
      if (!(rCx > 0) || Math.abs(off) < 1e-3 || Math.abs(off) + rTubo > rCx) return null;
      vx = -uz * sg; vz = ux * sg; Lb = Math.abs(lat); cF = { x: r4(W.x + vx * Lb), z: r4(W.z + vz * Lb) };
      d = Math.min(CHANFRO_ESPERA, La - sobraMin, Lb / 2); if (!(d * Math.SQRT2 >= need) || d <= 0) return null;
    }
    /* nada do esgoto/ventilação deriva no pedaço da espera que sai (os últimos d + 5 cm, na mesma altura) */
    var meio = trs.some(function (u) { return u.id !== t.id && (u.sistema === "esgoto" || u.sistema === "ventilacao") && [u.p1, u.p2].some(function (q) { var s2 = ((q.x - A.x) * ux + (q.z - A.z) * uz); return s2 > La - d - 0.05 && s2 < Math.max(La, Le) - 0.01 && Math.abs((q.x - A.x) * uz - (q.z - A.z) * ux) < 0.05 && Math.abs(q.y - (A.y + (W.y - A.y) * s2 / La)) < 0.1; }); });   // hid:ok 1 cm / 5 cm / 10 cm
    if (meio) return null;
    var orig = vivas(ops).filter(function (o) { return o.op === "trecho" && o.id === t.id; }).pop(); if (!orig || orig.redeParte === "espera") return null;
    var i = BI().declMinDn("esgoto", dn) / 100;
    /* a cota do canto novo arredonda no sentido do escoamento (A → W, a espera desce para a rede): nunca tira declividade da espera (revisão 08/11/2026) */
    var yP = W.y + (A.y - W.y) * d / La, P = { x: r4(W.x - ux * d), y: A.y >= W.y ? chao4(yP) : Math.ceil(yP * 1e4 - 1e-6) / 1e4, z: r4(W.z - uz * d) };   // hid:ok grade de 0,1 mm
    var Q = { x: r4(W.x + vx * d), y: chao4(P.y - i * d * Math.SQRT2), z: r4(W.z + vz * d) };
    /* ⚠ O CAMINHO PELO CANTO É MAIS LONGO QUE A RETA (26/12/2026). yFim vem da linha reta espera → caixa; com a caixa quase de lado o canto soma alguns centímetros e a
       declividade ficava milímetros abaixo da mínima: o desvio era recusado e o ramal saía torto, atravessando a caixa de gordura da cozinha ("o esgoto se divide em 1
       nó"). A chegada baixa o que o caminho pede, como no desvioEspera; .yFim leva a cota nova para a caixa. */
    yFim = Math.min(yFim, chao4(Q.y - i * (Lb - d)));
    var n = copia(orig); delete n.continua;
    if (w.ponta === "p1") n.p1 = P; else n.p2 = P;
    n.rede = redeId; n.redeParte = "espera"; n.esperaOriginal = copia(orig);
    var out = [n, { op: "trecho", id: idR + "d", sistema: "esgoto", material: "pvc_esgoto", dn: dn, p1: P, p2: Q, rede: redeId, redeParte: "ramal" },
               { op: "trecho", id: idR, sistema: "esgoto", material: "pvc_esgoto", dn: dn, p1: { x: Q.x, y: Q.y, z: Q.z }, p2: { x: cF.x, y: yFim, z: cF.z }, rede: redeId, redeParte: "ramal" }];
    out.yFim = yFim; return out;
  }
  /* DESVIO DE 45° PARA A CAIXA FORA DO EIXO (F8, 29/11/2026): a espera do ambiente tem rumo certo (0°/45°/90°) mas a entrada da caixa fica ao lado do prolongamento dela (a casa térrea: espera em z 7,60, entrada da caixa em z 7,25). A reta emendada saía a 3,4°-4,4° dos eixos; agora a espera segue como o ambiente a deixou, na ponta dela um desvio de 45° (dois joelhos de 45°, o mínimo para deslocar) leva o tubo ao eixo da caixa e dali um trecho reto paralelo à espera entra na caixa. Devolve [desvio, ramal] (novas, apagadas no limpar) com .yFim (a cota na caixa baixa o que o caminho mais longo pede para manter a declividade mínima), ou null. */
  function desvioEspera(w, c, yFim, dn, estado, redeId, idR, desce) {   /* desce: a queda na espera antes do desvio (0 = sem queda) */
    var trs = arr(estado.instalacoes && estado.instalacoes.trechos), t = trs.filter(function (x) { return x.id === w.trecho; })[0];
    if (!t || t.sistema !== "esgoto" || Number(t.dn) !== Number(dn) || (t.material && t.material !== "pvc_esgoto")) return null;
    var A = w.ponta === "p1" ? t.p2 : t.p1, W = w.ponta === "p1" ? t.p1 : t.p2, La = d2(A, W);
    if (!(La > EPS) || Math.abs(A.y - W.y) >= La) return null;
    var ux = (W.x - A.x) / La, uz = (W.z - A.z) / La;
    if (!rumoCerto(Math.atan2(uz, ux))) return null;
    var dx = c.x - W.x, dz = c.z - W.z, along = dx * ux + dz * uz, lat = dx * (-uz) + dz * ux, s = Math.abs(lat), sg = lat < 0 ? -1 : 1;
    /* ⚠ DEPOIS DA QUEDA O RUMO É LIVRE (26/12/2026): o joelho do pé do vertical gira. A espera que chega de lado para a caixa (a caixa a 4,4 m para o lado e 0,35 m à
       frente) não tinha como desviar "seguindo a espera" e o ramal saía torto por baixo da casa. Aqui o eixo passa a ser o que aponta para a caixa. */
    if (desce > EPS && along < s + 0.15 && s > Math.abs(along)) { var gx = -uz * sg, gz = ux * sg; ux = gx; uz = gz; along = dx * ux + dz * uz; lat = dx * (-uz) + dz * ux; s = Math.abs(lat); sg = lat < 0 ? -1 : 1; }   // hid:ok os mesmos 15 cm de reta antes da caixa
    if (s < 0.01 || along < s + 0.15) return null;   // hid:ok desvio menor que 1 cm não existe; 15 cm de reta antes da caixa
    var i = BI().declMinDn("esgoto", dn) / 100, nx = -uz * sg, nz = ux * sg;
    var Q = { x: r4(W.x + ux * s + nx * s), z: r4(W.z + uz * s + nz * s) }, hip = s * Math.SQRT2, rest = d2(Q, c);
    var yW = desce > EPS ? chao4(W.y - desce) : W.y, yQ = chao4(yW - i * hip), yF = Math.min(yFim, chao4(yQ - i * rest));
    var d = { op: "trecho", id: idR + "d", sistema: "esgoto", material: "pvc_esgoto", dn: dn, p1: { x: W.x, y: yW, z: W.z }, p2: { x: Q.x, y: yQ, z: Q.z }, rede: redeId, redeParte: "ramal" };
    var r = { op: "trecho", id: idR, sistema: "esgoto", material: "pvc_esgoto", dn: dn, p1: { x: Q.x, y: yQ, z: Q.z }, p2: { x: c.x, y: yF, z: c.z }, rede: redeId, redeParte: "ramal" };
    var out = [d, r]; out.yFim = yF; return out;
  }
  /* os tubos que tocam a caixa c, pelas ops do lote: quantos ENTRAM, os DN e quanto a direção deles foge das bocas a 90° (graus) */
  function tubosNaCaixa(ops, c) {
    var out = { entradas: 0, dns: [], desvio: 0 }, ang = [], enc = geoTol();
    arr(ops).forEach(function (o) {
      if (o.op !== "trecho" || !o.p1 || !o.p2) return;
      var ent = d2(o.p2, c) <= enc, sai = d2(o.p1, c) <= enc; if (ent === sai) return;   /* não toca, ou é vertical dentro da caixa */
      if (ent) out.entradas++;
      out.dns.push(num(o.dn, 0)); ang.push(Math.atan2(o.p2.z - o.p1.z, o.p2.x - o.p1.x) * 180 / Math.PI);   // hid:ok radianos → graus
    });
    ang.slice(1).forEach(function (a) { var r = Math.abs(a - ang[0]) % 90; out.desvio = Math.max(out.desvio, Math.min(r, 90 - r)); });   // hid:ok 90°: as bocas da caixa são em cruz
    return out;
  }
  /* O TIPO E A PROFUNDIDADE DE UMA CAIXA (30/12/2026, extraído do passo 4 do gerar para a caixa do canto de 90° usar a MESMA conta — js/hidcaixa90.js):
     o = { tipoCaixa (o pedido: "tigre", "alvenaria", "premoldado", "pvc300"), cotas: [y dos tubos], tampaY, dn (o maior), tubos: { entradas, dns, desvio }, parametros }
     → { tipoCaixa, prof, naoTigre } */
  function fichaCaixa(o) {
    var par = o.parametros || {}, ys = arr(o.cotas), yT = o.tampaY, dn = o.dn, tipoC = o.tipoCaixa, r = { naoTigre: null };
    var yMin = ys.length ? Math.min.apply(null, ys) : yT, yMax = ys.length ? Math.max.apply(null, ys) : yT, prof = r4(yT - yMin + raio(dn) + geo(par, "fundoCaixa"));
    /* a caixa é o PRODUTO (js/hidcigeo.js, ficha do fabricante): as bocas cabem no corpo — o grupo de tubos centrado na
       altura útil do corpo (abaixo do colarinho do prolongador); não cabendo, o mais baixo no fundo e o resto pede prolongador
       com entrada (aviso da geometria) */
    /* ⚠ TIGRE ONDE A NORMA ACEITA (23/12/2026 — o RT da RA: "a gente faz as caixas de alvenaria quando não der para utilizar pela norma essas caixas da Tigre"): com tipoCaixa "tigre" CADA caixa
       decide pelos tubos que chegam nela de verdade; a que não pode sai de alvenaria e o motivo aparece na tela (js/hidcigeo.js porqueNaoTigre) */
    var CIg = dep("HidCI", "./hidcigeo.js");
    if (tipoC === "tigre") {
      var lig = o.tubos || { entradas: 0, dns: [], desvio: 0 }; r.naoTigre = CIg.porqueNaoTigre({ entradas: lig.entradas, dns: lig.dns, prof: prof, desnivel: ys.length ? yMax - yMin : 0, desvio: lig.desvio });
      if (r.naoTigre) tipoC = "alvenaria";
    }
    var fc = (tipoC === "pvc300" || tipoC === "tigre") && CIg && CIg.ficha ? CIg.ficha(tipoC) : null, GG = dep("HidGeo", "./biminstgeo.js");
    if (fc && GG) {   /* só o dispositivo de PVC: a caixa de 0,60 m tem o fundo onde o tubo pede (acima) */
      var od = GG.cotasConexao("pvc_esgoto", "luva", dn).od * 0.001, util = (fc.corpo.alt - CIg.FORMA.colarinho) * 0.001, span = yMax - yMin;   // hid:ok mm → m
      var aLow = span + od <= util ? (util - span) / 2 : od / 2 + CIg.FORMA.chanfroFundo * 0.001;   // hid:ok mm → m
      prof = r4(yT - yMin + aLow);
      /* a caixa não fica mais rasa que o produto (corpo + tampa): o tubo raso entra mais alto no corpo, ainda dentro dele */
      prof = Math.max(prof, r4((fc.corpo.alt + fc.tampa.alt) * 0.001));   // hid:ok mm → m
    }
    r.tipoCaixa = tipoC; r.prof = prof; return r;
  }
  function geoTol() { return 0.01; }   // hid:ok 1 cm: a ponta do tubo e o centro da caixa saem da mesma conta (só arredondamento)
  function gerar(e) {
    e = e || {};
    var estado0 = e.estado || {}, ops0 = arr(e.ops), par = e.parametros || {}, B = BI();
    var out = { ok: false, ops: [], caixas: [], coletor: [], ramais: [], interferencias: [], baldrames: [], avisos: [], pendencias: [], decisoes: [], normas: [] };
    function pend(chave, motivo, els, acao) { out.pendencias.push({ chave: chave, motivo: motivo, texto: motivo, elementos: arr(els), acao: acao || null }); }
    function aviso(t, els, acao) { out.avisos.push({ texto: t, elementos: arr(els), acao: acao || null }); }
    function decide(id, texto) { out.decisoes.push({ id: id, texto: texto }); }
    var L0 = arr(estado0.hidRedes).filter(function (r) { return String(r.id) === String(e.rede); })[0];
    if (!L0) { pend("rede.linha", "a linha da rede " + e.rede + " não está no modelo"); return out; }
    var redeId = String(L0.id), modo = par.baldrameModo || L0.baldrame || "por_baixo";
    /* 1) limpa o que esta linha pôs antes (acessório/anotação antes do tubo, como o kit) */
    var ordem = { anotar: 0, acessorio: 0, trecho: 1, peca: 2 }, lim = [];
    vivas(ops0).forEach(function (o) { if (o.rede === redeId && o.id != null && ordem[o.op] != null) lim.push(o); });
    lim.sort(function (a, b) { return ordem[a.op] - ordem[b.op]; });
    /* a ESPERA do ambiente que esta linha emendou no ramal (redeParte "espera"): o limpar devolve a espera como o ambiente a deixou
       (a op original guardada) — só se o modelo ainda tem a versão da rede; se o ambiente já a refez, nada a devolver */
    var ultTr = {}; vivas(ops0).forEach(function (o) { if (o.op === "trecho" && o.id != null) ultTr[o.id] = o; });
    var limpar = [];
    lim.forEach(function (o) {
      if (o.op === "trecho" && o.redeParte === "espera" && o.esperaOriginal) {
        if (ultTr[o.id] === o) limpar.push(copia(o.esperaOriginal));   /* a versão da rede ainda é a que vale no modelo */
        return;
      }
      limpar.push({ op: o.op === "anotar" ? "desanotar" : "apagar", id: o.id, rede: redeId, redeParte: "limpar" });
    });
    var ops = ops0.concat(limpar), estado = BE().aplicar(ops), ctx = NN().contexto();
    var parT = copia(par); if (L0.cotaTerreno != null) parT.cotaTerreno = L0.cotaTerreno;
    var T = terrenoDe(estado, parT);
    if (!T) { pend("rede.terreno", "sem paredes no modelo nem cota do terreno informada: a profundidade das caixas não tem referência"); return out; }
    var Lh = linha(L0.pontos);
    if (!(Lh.L > geo(par, "juntarCaixas"))) { pend("rede.linha", "linha da rede curta demais (" + f2(Lh.L) + " m)", [redeId]); return out; }
    var BL = baldrames(estado, parT); out.baldrames = BL.lista.map(function (b) { return { id: b.id, virtual: !!b.virtual, yBase: b.yBase, yTopo: b.yTopo }; });
    if (!BL.lista.length) pend("rede.baldrame", "nenhuma viga baldrame no modelo nem parâmetro (altura, largura e topo): a travessia do tubo não foi verificada", [redeId], { tipo: "parametro", campo: "baldrame" });

    /* 2) as esperas e onde cada uma entra na linha */
    var esperas = esperasDe(estado, e.avaliarFam, ops, redeId, T, par);
    if (!esperas.length) pend("rede.esperas", "nenhuma espera de esgoto chegou à linha (ligue os ambientes antes: \"Ligar ambiente\")", [redeId], { tipo: "ligarAmbiente" });
    var dnMin = num(ctx.consulta("es8160.coletor_dn_min", null, "valor", "rede: DN mínimo do coletor predial").valor, null);
    if (dnMin == null) pend("es8160.coletor_dn_min", "DN mínimo do coletor sem tabela: usado o maior DN que chega", [redeId]);
    var HIm = dep("HidImplantacao", "./hidimplantacao.js");
    /* ⚠ A LINHA PROPOSTA ALCANÇA O PÉ DE TODA ESPERA (27/12/2026, área gourmet: tanque 45 cm além da ponta). A linha nasce antes dos cômodos; a espera que saía um pouco depois da
       ponta dela era puxada para a ponta, e o ramal corria torto por 2,70 m até a caixa. A ponta anda até o pé da perpendicular. ⚠ Só a linha automática: a que a pessoa desenhou
       acaba onde ela mandou. */
    if (HIm && HIm.assinaturaLinha && L0.autoSig != null && L0.autoSig === HIm.assinaturaLinha(L0.pontos) && !L0.lateral) (function () {
      var P = Lh.P.map(function (q) { return { x: q.x, z: q.z }; }), Lt = HIm && HIm.lote ? HIm.lote(estado0) : null, mudou = false;
      [[P.length - 2, P.length - 1], [1, 0]].forEach(function (k) {
        var A = P[k[0]], B0 = P[k[1]], dl = d2(A, B0); if (!(dl > EPS)) return;
        var ux = (B0.x - A.x) / dl, uz = (B0.z - A.z) / dl, mais = 0;
        esperas.forEach(function (w) {
          var q = projetar(Lh, w); if (Math.abs(q.x - B0.x) > EPS || Math.abs(q.z - B0.z) > EPS) return;
          var t = (w.x - B0.x) * ux + (w.z - B0.z) * uz; if (t > mais && t <= geo(par, "esticaLinha")) mais = t;
        });
        if (!(mais > EPS)) return;
        var N = { x: r4(B0.x + ux * mais), z: r4(B0.z + uz * mais) };
        if (HIm && (HIm._int.cruzaDentro(estado0, B0, N, {}) || (Lt && !HIm._int.dentroPoli(N, Lt.contorno)))) return;
        P[k[1]] = N; mudou = true;
      });
      if (mudou) Lh = linha(P);
    })();
    var nos = [];
    function no(s, tipo) { var p = noPonto(Lh, s); var n = { s: s, x: p.x, z: p.z, tipo: tipo, esperas: [] }; nos.push(n); return n; }
    for (var i = 1; i < Lh.P.length - 1; i++) no(Lh.s[i], "mudanca");
    no(Lh.L, "saida");
    /* ⚠ PADRÃO (docs/hidro/PADRAO-IMPLANTACAO-ESGOTO.md): o ramal da espera até a linha corre pela ÁREA EXTERNA — o pé mais
       perto que não atravessa a edificação (a perpendicular do corredor entre blocos cruzava um cômodo) */
    /* B2b (06/11/2026): a linha da PASSAGEM LATERAL (L0.lateral) corre sob o piso da casa que ocupa o lote — a espera já está NELA (js/hidambiente.js
       esperaFora): o pé é o mais perto, sem a preferência pela área externa (que puxava o ramal para um pé longe, fora da espera) */
    var aceitaExt = HIm && !L0.lateral ? function (p, q) { return !HIm._int.cruzaDentro(estado0, p, q, {}); } : null;
    esperas.forEach(function (w) { var q = projetar(Lh, w, aceitaExt); w.proj = q; var n = no(q.s, "juncao"); n.esperas.push(w); });
    /* junta caixas muito perto (prioridade: saída > mudança de direção > junção) */
    var PRI = { saida: 0, mudanca: 1, juncao: 2, intermediaria: 3 };   // hid:ok ordem de prioridade das caixas
    nos.sort(function (a, b) { return a.s - b.s || PRI[a.tipo] - PRI[b.tipo]; });
    var jun = [];
    nos.forEach(function (n) {
      var u = jun[jun.length - 1];
      if (u && n.s - (u.s0 != null ? u.s0 : u.s) < geo(par, "juntarCaixas")) {
        /* ⚠ A ÚLTIMA CAIXA FICA NO PÉ DO RAMAL (27/12/2026, planta do lavabo). Juntando a da saída com a do último banheiro, ela ia para a ponta da linha, 35 cm depois do ramal,
           e ele, que chegava reto, virava dois joelhos de 45° sem espaço entre eles. No mesmo trecho reto a caixa fica onde o ramal chega; a saída só começa antes. */
        if (n.tipo === "saida" && u.tipo === "juncao" && !Lh.s.some(function (sv, iv) { return iv > 0 && iv < Lh.P.length - 1 && sv > u.s + EPS && sv < n.s - EPS; })) { u.tipo = "saida"; u.esperas = u.esperas.concat(n.esperas); return; }
        /* ⚠ DUAS CHEGADAS NA MESMA CAIXA: ELA FICA NO PÉ DA ÚLTIMA (27/12/2026, casa popular: pia e tanque a 60 cm). Com a caixa no pé da primeira, o ramal do tanque voltava contra o fluxo e
           entrava pelo lado por onde o coletor sai, um tubo dentro do outro. Quem está antes segue a favor até ela */
        if (n.tipo === "juncao" && u.tipo === "juncao" && u.esperas.length && n.esperas.length && !Lh.s.some(function (sv) { return sv > u.s + EPS && sv < n.s - EPS; })) { if (u.s0 == null) u.s0 = u.s; u.s = n.s; u.x = n.x; u.z = n.z; }
        if (PRI[n.tipo] < PRI[u.tipo]) { u.tipo = n.tipo; u.s = n.s; u.x = n.x; u.z = n.z; } u.esperas = u.esperas.concat(n.esperas); return; }
      jun.push(n);
    });
    /* só a partir da 1ª junção (o trecho a montante dela não leva nada) */
    var iJ = -1; jun.forEach(function (n, k) { if (iJ < 0 && n.esperas.length) iJ = k; });
    if (iJ < 0) iJ = jun.length - 1;
    jun = jun.slice(iJ);
    /* intercala caixas onde a distância passa da máxima da 8160 */
    var d25 = num(ctx.consulta("es8160.inspecao", { parametro: "entre_dispositivos_max" }, "valor", "rede: distância entre caixas").valor, null);
    if (d25 == null) pend("es8160.inspecao", "distância máxima entre dispositivos de inspeção sem tabela: nenhuma caixa intercalada", [redeId]);
    var cx = [jun[0]];
    for (var k = 1; k < jun.length; k++) {
      var a = cx[cx.length - 1], b = jun[k], ds = b.s - a.s;
      if (d25 != null && ds > d25 + EPS) { var n2 = Math.ceil(ds / d25); for (var m = 1; m < n2; m++) { var sm = a.s + ds * m / n2, pm = noPonto(Lh, sm); cx.push({ s: sm, x: pm.x, z: pm.z, tipo: "intermediaria", esperas: [] }); } }
      cx.push(b);
    }

    /* 3) cotas: ramais (com a descida pela viga) e coletor caixa a caixa */
    var novas = [], nR = 0, nC = 0, nI = 0, rr = function (dn) { return raio(dn); };
    function req(cr, dn) { return cr.b.yBase - geo(par, "folgaBaldrame") - rr(dn); }
    function interf(cr, idTrecho, dn) {
      var dnC = (B.MATERIAIS.pvc_esgoto.dns || []).filter(function (d) { return d > dn; })[0] || null;
      out.interferencias.push({ viga: cr.b.id, virtual: !!cr.b.virtual, trecho: idTrecho, ponto: cr.ponto, dn: dn, camisa: dnC });
      novas.push({ op: "anotar", id: redeId + "-furo" + (++nI), x: cr.ponto.x, y: r4(cr.b.yTopo + geo(par, "folgaBaldrame")), z: cr.ponto.z, texto: "Furo em viga baldrame " + cr.b.id + ": tubo DN " + dn + " com tubo-camisa" + (dnC ? " DN " + dnC : "") + " — verificar com o projeto estrutural", rede: redeId, redeParte: "furo" });
      aviso("furo em viga: verificar com o projeto estrutural — " + idTrecho + " atravessa a viga " + cr.b.id + " em (" + f2(cr.ponto.x) + "; " + f2(cr.ponto.z) + ") com tubo-camisa" + (dnC ? " DN " + dnC : ""), [idTrecho, cr.b.id], { tipo: "parametro", campo: "baldrame", valor: "por_baixo" });
    }
    var cotaCaixa = cx.map(function () { return { entradas: [], saida: null }; });
    /* NÍVEL AUTOMÁTICO (js/hidnivel.js): a TAMPA de cada caixa no nível do ponto — piso modelado, laje/calçada do IFC, terreno
       (declive: cada caixa na cota do terreno nela) ou o nível + piso acabado padrão (aviso). A profundidade sai daí. */
    var HNr = dep("HidNivel", "./hidnivel.js");
    cx.forEach(function (c) {
      var Nv = HNr ? HNr.em(estado, c, T.y, par) : { y: T.y, fonte: "referencia", origem: T.origem };
      c.yT = Nv.y; c.nivel = Nv;
      if (Nv.aviso) aviso(Nv.aviso, [], { tipo: "parametro", campo: "pisoAcabado" });
    });
    /* a caixa é o PRODUTO (js/hidcigeo.js): a mais rasa possível = corpo + tampa; o tubo tem de chegar DENTRO do corpo dela —
       eixo no máximo no topo útil do corpo (abaixo do colarinho) menos meia bolsa. Tubo mais alto desce na espera (como o da viga) */
    var CIr = dep("HidCI", "./hidcigeo.js"), fcr = CIr && CIr.ficha ? CIr.ficha() : null, GGr = dep("HidGeo", "./biminstgeo.js");
    /* PENDÊNCIAS FINAIS (18/10/2026): o TIPO da caixa — padrão a CAIXA DE 0,60 m de alvenaria (ou pré-moldada), tampa de concreto
       (ou ferro); o dispositivo de PVC Ø 300 só como opção (parametros.tipoCaixa = "pvc300"). Na caixa de 0,60 m o tubo só tem
       de passar abaixo da laje da tampa (a espessura de desenho da composição) */
    var tipoCx = CIr && CIr.TIPOS && CIr.TIPOS[par.tipoCaixa || L0.tipoCaixa] ? (par.tipoCaixa || L0.tipoCaixa) : "alvenaria", tampaCx = (par.tampa || L0.tampa) === "ferro" ? "ferro" : "concreto", ehPvc = tipoCx === "pvc300";
    var escCx = !ehPvc && CIr && CIr.escolher ? CIr.escolher(tipoCx, 0, tampaCx) : null, lajeCx = escCx && escCx.desenho ? num(escCx.desenho.tampa_m, 0) : 0;
    function yMaxCaixa(dn, yT) { return yMaxEntrada(par, dn, yT, L0); }
    /* a queda que as duas conexões pedem. Queda de ~35 a 65 cm: o motor põe CURVA LONGA nas duas pontas (perna de 34 cm em DN 100) e elas pediriam até 25 cm a mais de vala — aí não aprofunda, avisa */
    var avisouQueda = {};
    function caber(w, c, y0, desce, i, L, dn) {
      var falta = faltaNaQueda(w, c, y0, desce, i, L, dn, estado); if (!(falta > 0)) return desce;
      if (falta > geo(par, "aprofundaMax") + EPS) {
        if (!avisouQueda[w.trecho]) aviso("a queda de " + f2(desce) + " m na espera " + w.trecho + " não comporta as duas curvas longas DN " + dn + " (faltam " + f2(falta) + " m): troque por joelho 90° ou aprofunde o ramal", [w.trecho], { tipo: "ajustar", ids: [w.trecho] });
        avisouQueda[w.trecho] = 1; return desce;
      }
      decide("rede.caixas.cota", "A queda do ramal da espera " + w.trecho + " foi de " + f2(desce) + " para " + f2(desce + falta) + " m para caber entre os dois joelhos DN " + dn + ".");
      return desce + falta;
    }
    cx.forEach(function (c, ci) {
      c.id = redeId + "-ci" + (ci + 1);
      c.esperas.forEach(function (w) {
        var dn = num(w.dn, 0) || B.MATERIAIS.pvc_esgoto.dn, i = B.declMinDn("esgoto", dn) / 100, alvo = { x: c.x, z: c.z }, L = d2(w, alvo), y0 = w.y;
        var cr = cruzamentos({ x: w.x, y: y0, z: w.z }, { x: c.x, y: y0 - i * L, z: c.z }, rr(dn), BL.lista);
        var desce = 0;
        cr.forEach(function (q) { var yq = y0 - i * L * q.t; if (modo === "por_baixo" && yq > req(q, dn) + EPS) desce = Math.max(desce, yq - req(q, dn)); });
        var descViga = desce, yMx = yMaxCaixa(dn, c.yT), descCx = chao4(y0 - desce - i * L) > yMx + EPS ? chao4(y0 - desce - i * L) - yMx : 0;
        if (descCx > EPS) { desce += descCx; decide("rede.caixas.cota", "Ramal da espera " + w.trecho + " desce " + f2(descCx) + " m na espera para entrar no CORPO da caixa de inspeção " + c.id + " (a caixa do fabricante não fica mais rasa que corpo + tampa)."); }
        if (desce > EPS) desce = caber(w, c, y0, desce, i, L, dn);
        var idR = redeId + "-r" + (++nR), yIni = chao4(y0 - desce), yFim = chao4(yIni - i * L);
        /* ⚠ SEM LUVA NA ESPERA (05/11/2026, pedido do Rogério "nenhuma conexão a mais"; critério economia.luva; PADROES-PROJETO-RA R-A1:
           declividade constante; R-E12: no enterrado, emenda só em caixa): a espera do ambiente que já aponta para a caixa (mesmo rumo,
           mesmo DN, sem descida) não ganha um 2º tubo emendado nela — o MESMO tubo segue até a caixa (um trecho, da origem da espera) */
        var emenda = desce > EPS ? null : emendaEspera(w, c, yFim, dn, estado, ops, redeId);
        /* CANTO DE 90° NO HORIZONTAL (rodada 3, 07/11/2026 — NBR 8160: mudança de direção no horizontal com ângulo central até 45°): a espera que
           chega perpendicular ao ramal (a saída da caixa de gordura, o pé do tubo de queda, a espera do tanque) vira 2 × 45° — a espera encurta
           d (devolvida no limpar, como a emenda) e um desvio de 45° liga a espera ao ramal */
        var chf = !emenda && desce <= EPS ? (chanfroEspera(w, c, yFim, dn, estado, ops, redeId, idR, ehPvc ? 0.15 : 0.30) || desvioEspera(w, c, yFim, dn, estado, redeId, idR)) : null;
        /* o ramal como vai ficar (emenda, desvio ou reta) contra os outros tubos; cruzou → desce na espera e o desvio de 45° sai já na cota de baixo. Repete: por baixo pode haver outro */
        for (var vz = 0; vz < 4; vz++) {   // hid:ok no máximo 4 tubos empilhados no caminho
          var ct = desceDosTubos(emenda ? [{ p1: { x: w.x, y: y0, z: w.z }, p2: emenda.p2 }] : chf ? chf : [{ p1: { x: w.x, y: yIni, z: w.z }, p2: { x: c.x, y: yFim, z: c.z } }], w, c, dn, estado, redeId, geo(par, "folgaTubo")); if (!(ct.desce > EPS)) break;
          desce = caber(w, c, y0, desce + ct.desce, i, L, dn); yIni = chao4(y0 - desce); yFim = chao4(yIni - i * L);
          emenda = null; chf = desvioEspera(w, c, yFim, dn, estado, redeId, idR, desce);
          decide("rede.ramal.cruzamento", "Ramal da espera " + w.trecho + " desce " + f2(desce) + " m na espera para passar por baixo de " + ct.ids.join(", ") + ".");
        }
        /* ⚠ A QUEDA CURTA NA ESPERA É RAMAL (23/12/2026): sem a marca, o vertical virava "tubo de queda" no cálculo (a espera chega no topo dele) e saía o erro falso
           "tubo de queda sem ventilação primária no topo" numa descida de 11 cm enterrada. Da altura de tubo de queda para cima (HidPrumadas.K) segue a régua de sempre. */
        var HPq = dep("HidPrumadas", "./hidprumadas.js"), qMin = num(HPq && HPq.K && HPq.K.quedaMin_m, 0);
        if (desce > EPS) {
          var tv = { op: "trecho", id: idR + "v", sistema: "esgoto", material: "pvc_esgoto", dn: dn, p1: { x: w.x, y: y0, z: w.z }, p2: { x: w.x, y: yIni, z: w.z }, rede: redeId, redeParte: "ramal" };
          if (desce < qMin - EPS) tv.aplicacao = "ramal";
          novas.push(tv);
        }
        if (emenda) { idR = emenda.id; yFim = emenda.p2.y; novas.push(emenda); }
        else if (chf) { chf.forEach(function (o) { novas.push(o); }); if (chf.yFim != null) yFim = chf.yFim; }
        else novas.push({ op: "trecho", id: idR, sistema: "esgoto", material: "pvc_esgoto", dn: dn, p1: { x: w.x, y: yIni, z: w.z }, p2: { x: c.x, y: yFim, z: c.z }, rede: redeId, redeParte: "ramal" });
        if (modo === "atravessar") cr.forEach(function (q) { interf(q, idR, dn); });
        cotaCaixa[ci].entradas.push(yFim);
        out.ramais.push({ id: idR, espera: w.trecho, caixa: c.id, dn: dn, comprimento: r4(L), descida: r4(desce), descidaCaixa: r4(descCx), descidaViga: r4(descViga), cruza: cr.map(function (q) { return q.b.id; }) });
        if (desce > EPS && cr.length) decide("rede.baldrame.por_baixo", "Ramal " + idR + " (espera " + w.trecho + ") desce " + f2(desce) + " m na espera para passar " + f2(geo(par, "folgaBaldrame")) + " m abaixo da viga " + cr.map(function (q) { return q.b.id; }).join(", ") + ".");
      });
    });
    var dnCol = Math.max.apply(null, [dnMin || 0].concat(esperas.map(function (w) { return num(w.dn, 0); })));
    dnCol = (B.MATERIAIS.pvc_esgoto.dns || []).filter(function (d) { return d >= dnCol; })[0] || dnCol;
    var iC = B.declMinDn("esgoto", dnCol) / 100, yPrev = null;
    cx.forEach(function (c, ci) {
      var yArr = ci === 0 ? null : chao4(yPrev - iC * d2(cx[ci - 1], c));
      if (ci > 0) {
        /* a viga no trecho anterior: por baixo = queda na caixa de montante */
        var a = cx[ci - 1], cr = cruzamentos({ x: a.x, y: yPrev, z: a.z }, { x: c.x, y: yArr, z: c.z }, rr(dnCol), BL.lista), desce = 0;
        cr.forEach(function (q) { var yq = yPrev - iC * d2(a, c) * q.t; if (modo === "por_baixo" && yq > req(q, dnCol) + EPS) desce = Math.max(desce, yq - req(q, dnCol)); });
        if (desce > EPS) {
          yPrev = chao4(yPrev - desce); cotaCaixa[ci - 1].saida = yPrev; yArr = chao4(yPrev - iC * d2(a, c));
          decide("rede.baldrame.por_baixo", "Coletor " + a.id + " → " + c.id + ": queda de " + f2(desce) + " m na caixa " + a.id + " para passar abaixo da viga " + cr.map(function (q) { return q.b.id; }).join(", ") + ".");
        }
        /* a caixa de jusante no terreno MAIS BAIXO (declive): o coletor tem de chegar no CORPO dela — queda na caixa de montante */
        var limC = yMaxCaixa(dnCol, c.yT);
        if (yArr > limC + EPS) {
          var dq = yArr - limC; yPrev = chao4(yPrev - dq); cotaCaixa[ci - 1].saida = yPrev; yArr = chao4(yPrev - iC * d2(a, c));
          decide("rede.caixas.cota", "Coletor " + a.id + " → " + c.id + ": queda de " + f2(dq) + " m na caixa " + a.id + " para entrar no CORPO da caixa " + c.id + " (tampa a " + f2(c.yT) + " m, " + c.nivel.origem + ").");
        }
        var idC = redeId + "-c" + (++nC);
        novas.push({ op: "trecho", id: idC, sistema: "esgoto", material: "pvc_esgoto", dn: dnCol, p1: { x: a.x, y: yPrev, z: a.z }, p2: { x: c.x, y: yArr, z: c.z }, rede: redeId, redeParte: "coletor" });
        if (modo === "atravessar") cr.forEach(function (q) { interf(q, idC, dnCol); });
        out.coletor.push({ id: idC, de: a.id, para: c.id, dn: dnCol, comprimento: r4(d2(a, c)), declividade_pct: r4(iC * 100), cruza: cr.map(function (q) { return q.b.id; }) });
        cotaCaixa[ci].entradas.push(yArr);
      }
      var ent = cotaCaixa[ci].entradas;
      yPrev = ent.length ? chao4(Math.min.apply(null, ent)) : yPrev;
      cotaCaixa[ci].saida = yPrev;
    });
    /* a SAÍDA PREDIAL: da última caixa o tubo SAI pela parede de jusante, no rumo da linha, em espera ("continua") para o
       ramal até a rede pública/fossa — a caixa da saída tem entrada(s) a montante e a saída a jusante (impl-07) */
    var nU = cx.length - 1, cU = cx[nU], ySa = nU >= 0 ? cotaCaixa[nU].saida : null;
    if (cU && ySa != null && Lh.P.length >= 2) {
      var PA = Lh.P[Lh.P.length - 2], PB = Lh.P[Lh.P.length - 1], dU = d2(PA, PB) || 1, uU = { x: (PB.x - PA.x) / dU, z: (PB.z - PA.z) / dU }, Ls = geo(par, "esperaSaida") + Math.max(0, Lh.L - num(cU.s, Lh.L));   /* a ponta da saída não muda de lugar com a caixa no pé do último ramal */
      novas.push({ op: "trecho", id: redeId + "-saida", sistema: "esgoto", material: "pvc_esgoto", dn: dnCol, p1: { x: cU.x, y: ySa, z: cU.z }, p2: { x: r4(cU.x + uU.x * Ls), y: chao4(ySa - iC * Ls), z: r4(cU.z + uU.z * Ls) }, continua: "p2", rede: redeId, redeParte: "saida" });
    }
    /* 4) as caixas: tampa no terreno, fundo abaixo do tubo mais baixo */
    cx.forEach(function (c, ci) {
      var ys = cotaCaixa[ci].entradas.concat(cotaCaixa[ci].saida != null ? [cotaCaixa[ci].saida] : []), yT = c.yT, FC = fichaCaixa({ tipoCaixa: tipoCx, cotas: ys, tampaY: yT, dn: dnCol, tubos: tipoCx === "tigre" ? tubosNaCaixa(novas, c) : null, parametros: par });
      var prof = FC.prof, tipoC = FC.tipoCaixa, pvcC = tipoC === "pvc300" || tipoC === "tigre"; if (tipoCx === "tigre") c.naoTigre = FC.naoTigre;
      c.tipoC = tipoC;
      var opCx = { op: "peca", id: c.id, peca: "caixa_inspecao", sistema: "esgoto", x: c.x, y: yT, z: c.z, prof: prof, tipoCaixa: tipoC, rede: redeId, redeParte: "caixa", nome: "CI-" + (ci < 9 ? "0" : "") + (ci + 1) };   /* F2 (Casa 487): CI-01, CI-02… de MONTANTE para a SAÍDA (a ordem do coletor); o usuário renomeia (instAlterar nome) */   // hid:ok numeração com 2 dígitos
      if (!pvcC) opCx.tampa = tampaCx;
      novas.unshift(opCx);
      out.caixas.push({ id: c.id, nome: opCx.nome, tipo: c.tipo, tipoCaixa: tipoC, naoTigre: c.naoTigre || null, x: c.x, z: c.z, s: r4(c.s), prof: prof, yTampa: yT, nivel: c.nivel ? { fonte: c.nivel.fonte, origem: c.nivel.origem } : null, esperas: c.esperas.map(function (w) { return w.trecho; }) });
    });
    var ultima = out.caixas[out.caixas.length - 1];
    if (ultima) pend("rede.ligacao_publica", "saída do coletor na caixa " + ultima.id + ": informe a posição e a cota da rede pública (ou da fossa) para o ramal predial — da última caixa até ela vale a distância máxima da NBR 8160 (4.2.6.2)", [ultima.id], { tipo: "destino", sistema: "esgoto", de: ultima.id });
    /* 5) o que foi decidido */
    var tiposCx = {}; out.caixas.forEach(function (c) { tiposCx[c.tipo] = (tiposCx[c.tipo] || 0) + 1; });
    /* a caixa é o PRODUTO da ficha (js/hidcigeo.js): o Ø dele contra o da NBR 8160 — menor, a caixa vale como PEÇA de inspeção
       (a decisão de trocar por caixa de alvenaria/concreto Ø 0,60 m é do projetista: pendência, nunca escondida) */
    var CIp = dep("HidCI", "./hidcigeo.js"), fcp = ehPvc && CIp && CIp.ficha ? CIp.ficha() : null;
    if (!ehPvc && CIp && CIp.escolher && out.caixas.length) {
      /* a CAIXA DE 0,60 m (padrão): a composição SINAPI de cada uma pela profundidade dela (e a tampa) */
      out.caixas.forEach(function (c) {
        if (c.tipoCaixa === "tigre") { var fT = CIp.ficha("tigre"), cT = CIp.composicao(c.prof, "tigre"); c.tampa = "pvc"; c.compra = [fT.corpo.codigo].concat(cT.prolongadores.map(function (p) { return p.codigo + (p.corte ? " (cortado " + p.comprimento_mm + " mm)" : ""); })).concat([fT.tampa.codigo]); return; }
        var ec = CIp.escolher(tipoCx, c.prof, tampaCx); c.tampa = tampaCx; c.compra = ec ? ec.linhas.map(function (l) { return "SINAPI " + l.codigo; }) : null; if (ec) ec.avisos.forEach(function (a) { aviso("caixa " + c.id + ": " + a, [c.id]); }); });
      var ec0 = CIp.escolher(tipoCx, 0, tampaCx);
      if (tipoCx === "tigre") {
        var comT = out.caixas.filter(function (c) { return c.tipoCaixa === "tigre"; }), semT = out.caixas.filter(function (c) { return c.tipoCaixa !== "tigre"; });
        decide("rede.caixas.tipo", (comT.length ? comT.map(function (c) { return c.nome; }).join(", ") + ": caixa de inspeção Tigre DN 100 (uma entrada e uma saída, até " + f2(num(CIp.normaPV().profMax, 0)) + " m de profundidade). " : "Nenhuma caixa de inspeção desta rede pôde ser a da Tigre. ") +
          (semT.length ? "De alvenaria 0,60 m: " + semT.map(function (c) { return c.nome + " (" + c.naoTigre + ")"; }).join("; ") + "." : ""));
      } else decide("rede.caixas.tipo", "Caixas de inspeção = " + (ec0 ? ec0.nome.toLowerCase() : tipoCx) + " de 0,60 m com tampa de " + (tampaCx === "ferro" ? "ferro fundido" : "concreto") + " (decisão da coordenação, 18/10/2026: onde a NBR 8160 exige caixa de inspeção); a composição SINAPI de cada uma sai da profundidade dela (a primeira que cobre; a forma — retangular 0,60 × 0,60 ou circular Ø 0,60 — é a da composição) e o fundo leva a meia-cana no rumo da saída.");
    }
    if (fcp && out.caixas.length) {
      var dMin8160 = ctx.consulta("es.caixa_inspecao", { parametro: "Caixa cilíndrica: diâmetro interno mínimo" }, "valor", "caixa de inspeção");
      var dProd = (fcp.prolongadores[0] || { diam: fcp.corpo.diam }).diam * 0.001;   // hid:ok mm → m (o Ø da abertura = o do prolongador)
      /* o DISPOSITIVO de PVC na rede ENTERRADA: a 8160 (4.2.5.5) pede caixa de inspeção ou PV — a pendência fica, com o Corrigir */
      if (dMin8160.ok && dProd < num(dMin8160.valor, 0) - EPS) pend("rede.caixa_diametro", "as inspeções desta rede enterrada são o DISPOSITIVO de PVC Ø 300 (abertura Ø " + f2(dProd) + " m, corpo Ø " + f2(fcp.corpo.diam * 0.001) + " m — ficha " + fcp.corpo.codigo + "): na rede enterrada a NBR 8160 pede caixa de inspeção (Ø ou lado interno ≥ " + f2(num(dMin8160.valor, 0)) + " m) ou poço de visita — troque pela caixa de alvenaria de 0,60 m (Corrigir)", out.caixas.map(function (c) { return c.id; }), { tipo: "parametro", campo: "tipoCaixa", sugerido: "alvenaria" });   // hid:ok mm → m
      out.caixas.forEach(function (c) { var cp = CIp.composicao(c.prof); c.compra = cp ? [fcp.corpo.codigo].concat(cp.prolongadores.map(function (p) { return p.codigo + (p.corte ? " (cortado " + p.comprimento_mm + " mm)" : ""); })).concat([fcp.tampa.codigo]) : null; });
      decide("rede.caixas.produto", "Caixa de inspeção = o produto da ficha (Amanco Wavin FTC000003 p.8–10): corpo " + fcp.corpo.codigo + " Ø " + fcp.corpo.diam + " × " + fcp.corpo.alt + " mm, prolongadores " + fcp.prolongadores.map(function (p) { return p.codigo + " (" + p.total + " mm)"; }).join(" / ") + " cortados na obra até o terreno e tampa com porta-tampa " + fcp.tampa.codigo + " (" + fcp.tampa.ladoBase + " mm, h " + fcp.tampa.alt + " mm) rente ao terreno; as bocas centradas na altura útil do corpo. Tigre equivalente: " + fcp.tigre.corpo + " / " + fcp.tigre.prolongadorSemEntrada + " / " + fcp.tigre.tampa + " (sem as cotas do corpo no acervo).");
    }
    /* POÇO DE VISITA (decisão da coordenação, 18/10/2026, noite): a caixa mais funda que a da NBR 8160 (5.1.5.3) vira PV
       automaticamente — o motor da caixa (js/hidcigeo.js) escolhe a base, o acréscimo, a chaminé e o tampão de ferro fundido */
    if (CIp && CIp.ehPV && CIp.escolherPV) {
      var pvs = out.caixas.filter(function (c) { return CIp.ehPV(c.prof); });
      pvs.forEach(function (c) {
        var ep = CIp.escolherPV(tipoCx, c.prof); if (!ep) return;
        c.pv = true; c.tampa = "ferro"; c.compra = ep.linhas.map(function (l) { return "SINAPI " + l.codigo + (l.unidadeQto === "m" ? " × " + f2(l.qtd) + " m" : ""); });
        if (ehPvc) ep.avisos.forEach(function (a) { aviso("caixa " + c.id + ": " + a, [c.id]); });
      });
      if (pvs.length) { var nPV = CIp.normaPV(); decide("rede.caixas.pv", pvs.length + " inspeção(ões) com mais de " + f2(num(nPV.pvAcima, 0)) + " m de profundidade = POÇO DE VISITA (NBR 8160 5.1.5.3, p.19): balão Ø ≥ " + f2(num(nPV.dimMin, 0)) + " m pela menor base SINAPI que cobre, laje de redução, chaminé Ø " + f2(num(nPV.chamineMin, 0)) + " m até o terreno, degraus e tampão de ferro fundido; orçado por base + acréscimo (m) + chaminé (m) + tampão (" + pvs.map(function (c) { return c.id + " " + f2(c.prof) + " m"; }).join(", ") + ")."); }
    }
    decide("rede.caixas", "Caixas de inspeção: " + out.caixas.length + " — " + Object.keys(tiposCx).map(function (k) { return tiposCx[k] + " " + ({ saida: "na saída", mudanca: "em mudança de direção", juncao: "em junção", intermediaria: "intercalada(s) pela distância máxima" + (d25 != null ? " de " + f2(d25) + " m" : "") })[k]; }).join(", ") + "; tampa no terreno (" + T.origem + ").");
    decide("rede.coletor", "Coletor DN " + dnCol + " em PVC esgoto (série normal, NBR 5688) a " + f2(iC * 100) + " % (declividade mínima do DN), de montante para a saída; " + out.ramais.length + " ramal(is) perpendicular(es) à linha, cada um numa caixa.");
    decide("rede.baldrame", BL.lista.length ? "Viga baldrame (" + (BL.origem === "modelo" ? "modelo estrutural" : "parâmetro sob as paredes do térreo") + "): " + (modo === "por_baixo" ? "o tubo passa POR BAIXO, com " + f2(geo(par, "folgaBaldrame")) + " m de folga (critério do projetista) — padrão" : "o tubo ATRAVESSA com tubo-camisa; " + out.interferencias.length + " furo(s) marcado(s) para o projeto estrutural") + "." : "Sem viga baldrame no modelo nem parâmetro: travessia não verificada (pendência).");
    ctx.pendencias().forEach(function (p) { pend(p.chave, p.motivo, [redeId]); });
    out.normas = ctx.normas();
    /* a espera devolvida no limpar e emendada de novo aqui: a devolução sai do lote (a op nova já a redefine — refazer = as mesmas peças) */
    var emendadas = {}; novas.forEach(function (o) { if (o.op === "trecho" && o.redeParte === "espera") emendadas[o.id] = 1; });
    out.ops = limpar.filter(function (o) { return !(o.op === "trecho" && emendadas[o.id]); }).concat(novas);
    out.terreno = T.y; out.modo = modo; out.ok = !!novas.length;
    return out;
  }

  var HidRede = { VERSAO: 2, GEO_REDE: GEO_REDE, gerar: gerar, yMaxEntrada: yMaxEntrada, fichaCaixa: fichaCaixa, baldrames: baldrames, cruzamentos: cruzamentos, terrenoDe: terrenoDe, _int: { emendaEspera: emendaEspera, desceDosTubos: desceDosTubos, faltaNaQueda: faltaNaQueda,  linha: linha, noPonto: noPonto, projetar: projetar, esperasDe: esperasDe, vivas: vivas } };
  global.HidRede = HidRede;
  if (typeof module !== "undefined" && module.exports) module.exports = HidRede;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
