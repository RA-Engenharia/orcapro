/* =====================================================================
 * eleenterrada.js: LINHA ELÉTRICA ENTERRADA lida do modelo (28/12/2026). Motor PURO, ES5, Node-testável. Global: EleEnterrada.
 * Pedido do dono: "se tiver caixa e fiação no chão deve ter o perfil longitudinal mostrando tudo igual do hidrossanitário" e
 * "o que precisa fazer: colocar areia, marcar com fita".
 *
 * O que sai daqui vira a folha de PERFIL e a da VALA (js/elepranchasenterrada.js), o aviso na tela e a auditoria. Nada aqui
 * ALTERA o modelo: gerar documento nunca altera o desenho.
 *
 * REGRAS (NBR 5410:2004 6.2.11, lida em cópia de consulta NÃO licenciada: exemplarLicenciado fica false):
 *   · 6.2.11.6.1  linha enterrada: só cabo unipolar ou multipolar; condutor isolado em eletroduto enterrado só sem caixa enterrada;
 *   · 6.2.11.6.3  pelo menos 0,70 m da superfície; 1,00 m na travessia de via de veículos, com 0,50 m de cada lado;
 *   · 6.2.11.6.4  0,20 m entre linhas elétricas que se cruzam;  · 6.2.11.6.5  0,20 m para linha não elétrica;
 *   · 6.2.11.1.6 b) 30 m entre caixas em área externa, menos 3 m por curva de 90°;  · 6.2.11.1.7 até 3 curvas de 90°;
 *   · 6.2.11.1.9 b) caixa em toda derivação.
 * ⚠ CRITÉRIOS DESTE MOTOR (não são da norma, saem escritos nas notas da folha):
 *   · "enterrado" = eixo mais de 5 cm abaixo do piso térreo (o eletroduto do contrapiso, a +3 cm, não é linha enterrada);
 *   · o que corre DENTRO da laje do modelo é linha embutida, não enterrada;
 *   · profundidade medida até o TOPO do eletroduto (a favor da segurança);
 *   · via de veículos = ambiente chamado garagem, estacionamento, rampa, via ou rua (o modelo não tem outra marca de pista);
 *   · o cabo é o do trecho (Propriedades > Cabo): sem o campo, vale o condutor isolado 450/750 V que o orçamento conta.
 * CAIXAS: a peça "caixa_inspecao" (projeto antigo) e as famílias ele-caixa-enterrada / ele-caixa-passagem-pvc, lidas pelos próprios
 * parâmetros (tampa, fundo, parede, brita e altura do eixo). A caixa do aterramento não é caixa de passagem da linha.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { return fin(v) ? v : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function br(v, d) { return Number(v).toFixed(d == null ? 2 : d).replace(".", ","); }
  function dois(n) { return (n < 10 ? "0" : "") + n; }
  function objs(o) { if (Array.isArray(o)) return o; var out = [], k; for (k in o || {}) out.push(o[k]); return out; }

  var K = { folga: 0.05, no: 0.02, caixa: 0.16, tolRisco: 0.45, minPerfil: 0.5, beiraLaje: 0.15 /* a laje costuma parar na face de dentro: embaixo da parede de fora o tubo segue no concreto da viga */,
    prof: 0.70, profVeic: 1.00, faixaVeic: 0.50, afast: 0.20, entreCaixas: 30, porCurva: 3, maxCurvas: 3, curva: 45 * Math.PI / 180 };
  var VEICULO = /garag|estacion|rampa|\bvia\b|\brua\b/i;
  var MAT = { elet_corrugado_ref: "PVC corrugado reforçado", elet_corrugado: "PVC corrugado", elet_roscavel: "PVC rígido roscável", elet_soldavel: "PVC rígido soldável", elet_aco: "aço galvanizado", elet_pead: "PEAD corrugado", elet_pvc_enterrado: "PVC rígido roscável" };
  /* ⚠ o id do material é nome interno e não vai para a folha: sem nome curto aqui, vale o nome do catálogo */
  function nomeMaterial(id) { var B = global.BimInst, m = B && B.MATERIAIS && B.MATERIAIS[id]; return MAT[id] || (m && m.nome) || (/^elet_/.test(id || "") ? "eletroduto" : id); }
  var NORMA = "NBR 5410:2004";

  /* ------------------------------------------------------------- geometria */
  function d3(a, b) { var x = a.x - b.x, y = a.y - b.y, z = a.z - b.z; return Math.sqrt(x * x + y * y + z * z); }
  function dh(a, b) { var x = a.x - b.x, z = a.z - b.z; return Math.sqrt(x * x + z * z); }
  function lerp(a, b, t) { return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t }; }
  /* menor distância entre dois segmentos no espaço: { d, s, t } */
  function distSegs(p1, q1, p2, q2) {
    var d1 = [q1.x - p1.x, q1.y - p1.y, q1.z - p1.z], d2 = [q2.x - p2.x, q2.y - p2.y, q2.z - p2.z], r = [p1.x - p2.x, p1.y - p2.y, p1.z - p2.z];
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    var a = dot(d1, d1), e = dot(d2, d2), f = dot(d2, r), s, t, c, b, den;
    function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    if (a <= 1e-12 && e <= 1e-12) return { d: d3(p1, p2), s: 0, t: 0 };
    if (a <= 1e-12) { s = 0; t = cl(f / e); }
    else { c = dot(d1, r); if (e <= 1e-12) { t = 0; s = cl(-c / a); } else { b = dot(d1, d2); den = a * e - b * b; s = den > 1e-12 ? cl((b * f - c * e) / den) : 0; t = (b * s + f) / e; if (t < 0) { t = 0; s = cl(-c / a); } else if (t > 1) { t = 1; s = cl((b - c) / a); } } }
    return { d: d3(lerp(p1, q1, s), lerp(p2, q2, t)), s: s, t: t };
  }
  /* cruzamento em planta: { s, t } (frações) ou null */
  function cruzaPlanta(a, b, c, d) {
    var rx = b.x - a.x, rz = b.z - a.z, sx = d.x - c.x, sz = d.z - c.z, den = rx * sz - rz * sx; if (Math.abs(den) < 1e-9) return null;
    var s = ((c.x - a.x) * sz - (c.z - a.z) * sx) / den, t = ((c.x - a.x) * rz - (c.z - a.z) * rx) / den;
    return s >= -1e-6 && s <= 1 + 1e-6 && t >= -1e-6 && t <= 1 + 1e-6 ? { s: Math.max(0, Math.min(1, s)), t: Math.max(0, Math.min(1, t)) } : null;
  }
  function dentro(p, pts) { var k = false, i, j; for (i = 0, j = pts.length - 1; i < pts.length; j = i++) { var a = pts[i], b = pts[j], az = a.z != null ? a.z : a[1], bz = b.z != null ? b.z : b[1], ax = a.x != null ? a.x : a[0], bx = b.x != null ? b.x : b[0]; if ((az > p.z) !== (bz > p.z) && p.x < (bx - ax) * (p.z - az) / (bz - az) + ax) k = !k; } return k; }
  function distBorda(p, pts) { var m = 1e9, i, j; for (i = 0, j = pts.length - 1; i < pts.length; j = i++) { var a = { x: pts[j].x != null ? pts[j].x : pts[j][0], y: 0, z: pts[j].z != null ? pts[j].z : pts[j][1] }, b = { x: pts[i].x != null ? pts[i].x : pts[i][0], y: 0, z: pts[i].z != null ? pts[i].z : pts[i][1] }; var q = { x: p.x, y: 0, z: p.z }; m = Math.min(m, distSegs(a, b, q, q).d); } return m; }

  /* ------------------------------------------------------------- leitura */
  function terrenoDe(A, o) {
    if (o && fin(o.terreno)) return o.terreno;
    /* o solo é o TÉRREO: a cota de pavimento (com ambiente) mais perto de 0,00. ⚠ pegar a mais baixa punha o terreno no piso do subsolo
       ou no baldrame, e a linha inteira saía "rasa" */
    var m = null; arr(A && A.leitura && A.leitura.pavimentos).forEach(function (p) { if (fin(p.cota) && (m === null || Math.abs(p.cota) < Math.abs(m))) m = p.cota; }); return m === null ? 0 : m;
  }
  function veiculos(A) { return arr(A && A.leitura && A.leitura.ambientes).filter(function (a) { return VEICULO.test(txt(a.nome)) && arr(a.pts).length >= 3; }); }
  function diam(t) { var v = num(t.diametro, null); if (v != null) return v; return fin(+t.dn) ? +t.dn / 1000 : 0.025; }

  var CAIXA_FAM = { "ele-caixa-enterrada": 1, "ele-caixa-passagem-pvc": 1 };
  /* a família avaliada como no modelo: a função de quem chamou, a da tela ou a biblioteca */
  function avaliar(av, f) {
    var fn = av || (global.BIM && global.BIM.familiaAvaliar ? function (a, b, c) { return global.BIM.familiaAvaliar(a, b, c); } : null), r = null;
    try {
      if (fn) r = fn(f.famId, f.tipoId, f.inst || {});
      if (!r) { var FR = dep("FamiliasRA", "./familiasra.js"), F = dep("Familia", "./familia.js"), d = FR && (FR.obter(f.famId) || FR.obter(f.famId, true)); if (d && F) r = F.avaliar(d, f.tipoId || (d.tipos && d.tipos[0] ? d.tipos[0].id : ""), f.inst || {}); }
    } catch (e) { r = null; }
    return r && r.valores ? r : null;
  }
  function nomeDaFam(id) { return id === "ele-caixa-passagem-pvc" ? "Caixa de passagem de PVC para piso" : "Caixa de passagem enterrada"; }
  /* ⚠ tampa e fundo saem dos parâmetros da família; a de alvenaria/concreto tem parede, tampa e brita DERIVADAS da composição (a folha diz) */
  function caixaDaFamilia(f, a) {
    var v = a.valores, pvc = f.famId === "ele-caixa-passagem-pvc", tampa = f.y + num(v.Altura_montagem, 0), te = pvc ? num(v.Tampa_esp, 0.05) : num(v.Tampa, 0.07);
    var fundo = pvc ? tampa - num(v.Altura, 0.311) : tampa - te - num(v.Altura, 0.3), larg = pvc ? num(v.Diametro, 0.3) : num(v.Largura, 0.3);
    return { id: f.id, peca: f.famId, nome: txt(f.nome), x: f.x, y: f.y, z: f.z, tampa: tampa, fundo: fundo, largura: larg, prof: null, solo: true, nomePeca: nomeDaFam(f.famId),
      externa: pvc ? larg + 2 * num(v.Saida_adaptador, 0.037) : num(v.Largura_externa, larg), parede: pvc ? null : num(v.Parede, 0.03), tampaEsp: te, brita: pvc ? 0 : num(v.Brita, 0.1), britaLado: num(v.Lado_brita, larg + 0.3),
      eixo: pvc ? num(v.Eixo_bocas, 0.191) : num(v.Profundidade_eixo, te + num(v.Altura, 0.3) / 2), bocas: { direita: !!v.Boca_direita, esquerda: !!v.Boca_esquerda, frente: !!v.Boca_frente, fundos: !!v.Boca_fundos },
      derivada: !pvc, familia: { famId: f.famId, tipoId: f.tipoId, inst: f.inst || {} }, aval: a };
  }

  /* as caixas do modelo (peça ou família) que ficam com o fundo abaixo do piso */
  function caixasDoChao(estado, ter, av) {
    var B = dep("BimInst", "./biminst.js"), out = [], ins = (estado && estado.instalacoes) || {};
    arr(ins.pecas).forEach(function (p) {
      if (!/^caixa_/.test(txt(p.peca)) || !fin(p.x) || !fin(p.y) || !fin(p.z)) return;
      var P = (B && B.PECAS && B.PECAS[p.peca]) || {}, tampa, fundo, larg, prof = null;
      if (p.peca === "caixa_inspecao" || p.peca === "caixa_passagem" || p.peca === "caixa_areia") { prof = num(p.prof, num(P.prof, null)); larg = fin(+p.dn) ? +p.dn / 1000 : num(P.r, 0.15) * 2; tampa = p.y; fundo = prof == null ? p.y - 0.1 : p.y - prof; }
      else { var hh = num(P.hh, num(P.h, 0.1)); larg = num(P.w, num(P.r, 0.05) * 2); tampa = p.y + hh / 2; fundo = p.y - hh / 2; prof = null; }
      if (fundo < ter - K.folga) out.push({ id: p.id, peca: p.peca, nome: txt(p.nome), x: p.x, y: p.y, z: p.z, tampa: tampa, fundo: fundo, largura: larg, prof: prof, solo: /inspecao|passagem|areia/.test(p.peca), nomePeca: P.nome || p.peca });
    });
    objs(estado && estado.familias).forEach(function (f) {
      if (!f || !/^ele-caixa/.test(txt(f.famId)) || /aterramento/.test(txt(f.famId)) || !fin(f.x) || !fin(f.y) || !fin(f.z)) return;
      if (CAIXA_FAM[f.famId]) { var a = avaliar(av, f); if (a) { var c = caixaDaFamilia(f, a); if (c.fundo < ter - K.folga) out.push(c); return; } }
      var hh = 0.1; if (f.y - hh / 2 < ter - K.folga) out.push({ id: f.id, peca: f.famId, nome: txt(f.nome), x: f.x, y: f.y, z: f.z, tampa: f.y + hh / 2, fundo: f.y - hh / 2, largura: 0.1, prof: null, solo: false, nomePeca: "Caixa (" + f.famId + ")" });
    });
    return out;
  }
  function naCaixa(cx, p) { var r = Math.max(K.caixa, Math.max(cx.largura, cx.externa || 0) / 2 + 0.05); return dh(cx, p) <= r && p.y >= cx.fundo - 0.12 && p.y <= cx.tampa + 0.12; }

  /* a caixa que está em planta sobre a linha mas sem eletroduto nenhum chegando nela: quase sempre o eletroduto passa por baixo do fundo
     (a composição tem pouca altura). Não é violação de norma: é aviso com as duas cotas, para a pessoa ligar na boca */
  function semEntrada(segs, caixas, ter) {
    var out = [];
    caixas.forEach(function (c) {
      if (!c.familia) return;
      if (segs.some(function (s) { return naCaixa(c, s.p1) || naCaixa(c, s.p2); })) return;
      var r = Math.max(K.caixa, c.externa / 2 + 0.05), melhor = null;
      segs.forEach(function (s) {
        var q = { x: c.x, y: 0, z: c.z }, a = { x: s.p1.x, y: 0, z: s.p1.z }, b = { x: s.p2.x, y: 0, z: s.p2.z }, m = distSegs(a, b, q, q);
        if (m.d <= r && (!melhor || m.d < melhor.d)) melhor = { d: m.d, y: s.p1.y + (s.p2.y - s.p1.y) * m.s, seg: s.id };
      });
      if (melhor) out.push({ tipo: "caixa-sem-entrada", caixa: c.id, trecho: melhor.seg, texto: (c.nome || c.nomePeca) + " está em planta sobre a linha, mas nenhum eletroduto entra nela: a linha passa a " + br(ter - melhor.y) + " m de profundidade e a boca fica a " + br(c.eixo) + " m. Ligue o eletroduto na boca ou ajuste a altura da caixa." });
    });
    return out;
  }

  /* ⚠ DENTRO DA LAJE NÃO É ENTERRADO (28/12/2026): o eletroduto que corre no concreto da laje ou do piso do térreo é linha embutida.
     Sem isto, a casa de exemplo (laje de 20 cm, eletroduto a 8 cm) saía na 1.2.654 com a linha inteira "fora da norma". Conta a laje
     que está no modelo, na espessura dela; pedaço que sai da laje para o solo continua sendo linha enterrada. */
  function lajes(estado) {
    return arr(estado && estado.caixas).filter(function (c) { return c && c.ativo !== false && (c.tipo === "laje" || c.tipo === "piso") && arr(c.contorno).length >= 3 && fin(c.cy) && fin(c.altura); })
      .map(function (c) { return { pts: c.contorno, y0: c.cy - c.altura / 2, y1: c.cy + c.altura / 2 }; });
  }
  function noConcreto(t, r, L, ter) {
    var n = Math.max(2, Math.ceil(d3(t.p1, t.p2) / 0.1)), i, p;
    function em(l) { return p.y - r >= l.y0 - 0.005 && p.y <= l.y1 + 0.005 && (dentro(p, l.pts) || distBorda(p, l.pts) <= K.beiraLaje); }
    for (i = 0; i <= n; i++) { p = lerp(t.p1, t.p2, i / n); if (p.y < ter - K.folga && !L.some(em)) return false; }
    return true;
  }
  /* os eletrodutos com algum pedaço abaixo do piso e fora do concreto */
  function enterrados(estado, ter) {
    var L = lajes(estado);
    return arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (t) {
      return t && t.sistema === "eletrica" && t.p1 && t.p2 && Math.min(t.p1.y, t.p2.y) < ter - K.folga && d3(t.p1, t.p2) > 0.005 && !noConcreto(t, diam(t) / 2, L, ter);
    }).map(function (t) { var D = diam(t); return { id: t.id, t: t, p1: t.p1, p2: t.p2, r: D / 2, dn: fin(+t.dn) ? +t.dn : Math.round(D * 1000), material: txt(t.material), deitado: dh(t.p1, t.p2) > Math.abs(t.p2.y - t.p1.y), comp: d3(t.p1, t.p2) }; });
  }

  /* nós (pontas juntas, ou juntas pela caixa) e redes ligadas */
  function grafo(segs, caixas) {
    var nos = [];
    function no(p) {
      var cx = null, i; for (i = 0; i < caixas.length; i++) if (naCaixa(caixas[i], p)) { cx = caixas[i]; break; }
      for (i = 0; i < nos.length; i++) if ((cx && nos[i].caixa === cx) || d3(nos[i], p) <= K.no) return i;
      nos.push({ x: p.x, y: p.y, z: p.z, caixa: cx, arestas: [] }); return nos.length - 1;
    }
    segs.forEach(function (s, k) { s.a = no(s.p1); s.b = no(s.p2); nos[s.a].arestas.push(k); if (s.b !== s.a) nos[s.b].arestas.push(k); });
    var pai = nos.map(function (n0, i) { return i; }); function raiz(i) { while (pai[i] !== i) { pai[i] = pai[pai[i]]; i = pai[i]; } return i; }
    segs.forEach(function (s) { pai[raiz(s.a)] = raiz(s.b); });
    var idx = {}, n = 0; segs.forEach(function (s) { var r = raiz(s.a); if (idx[r] == null) idx[r] = n++; s.rede = idx[r]; });
    nos.forEach(function (no0, i) { no0.rede = idx[raiz(i)]; });
    return { nos: nos, n: n };
  }
  /* o caminho mais comprido entre as arestas ainda não usadas */
  function maisLongo(G, segs, livre) {
    var melhor = null, passos = 0;
    function anda(no, vistoNo, lista, comp) {
      if (!melhor || comp > melhor.comp + 1e-9) melhor = { comp: comp, lista: lista.slice() };
      if (++passos > 20000) return;
      G.nos[no].arestas.forEach(function (k) {
        if (!livre[k]) return; var s = segs[k], o = s.a === no ? s.b : s.a; if (vistoNo[o]) return;
        vistoNo[o] = 1; lista.push({ k: k, de: no, para: o }); anda(o, vistoNo, lista, comp + s.comp); lista.pop(); delete vistoNo[o];
      });
    }
    var folhas = [], todos = []; G.nos.forEach(function (n0, i) { var g = n0.arestas.filter(function (k) { return livre[k]; }).length; if (g) { todos.push(i); if (g === 1) folhas.push(i); } });
    (folhas.length ? folhas : todos).forEach(function (i) { var v = {}; v[i] = 1; anda(i, v, [], 0); });
    return melhor && melhor.lista.length ? melhor.lista : null;
  }

  /* ------------------------------------------------------------- circuitos */
  /* ⚠ o ALIMENTADOR não está em A.eletrodutos (que é dos circuitos terminais): sem isto o ramal da entrada saía "sem circuito no modelo"
     na folha, justo o eletroduto que leva o cabo mais grosso da casa. conds = o que se puxa no duto (função, quantos, seção) */
  function alimentadorDe(A, id) {
    var al = A && A.alimentador; if (!al || arr(al.trechos).indexOf(id) < 0) return null;
    var nF = arr(A.fases && A.fases.fases).length || (al.nCarr === 2 ? 1 : 3), s = fin(al.secao) ? al.secao : null, pe = fin(al.pe) ? al.pe : null;
    return { id: "AL", nome: "Alimentador do QGBT", alim: true, secao: s, pe: pe, cond: (nF > 1 ? nF : "") + "F+N+PE", n: nF + 2, conds: [{ fn: "F", n: nF, s: s }, { fn: "N", n: 1, s: s }, { fn: "PE", n: 1, s: pe }] };
  }
  function circuitosDe(A, id) {
    var al = alimentadorDe(A, id), e = A && A.eletrodutos && A.eletrodutos[id]; if (!e) return al ? [al] : [];
    return (al ? [al] : []).concat(arr(e.circuitos).map(function (cid) {
      var c = arr(A.circuitos).filter(function (x) { return x.id === cid; })[0]; if (!c) return null;
      var o = (c.cond && c.cond[id]) || {}, s = c.dim && c.dim.secao, nm = [];
      if (o.F) nm.push((o.F > 1 ? o.F : "") + "F"); if (o.N) nm.push("N"); if (o.PE) nm.push("PE"); if (o.R) nm.push((o.R > 1 ? o.R : "") + "R");
      return { id: cid, nome: txt(c.nome), secao: fin(s) ? s : null, cond: nm.join("+"), n: (o.F || 0) + (o.N || 0) + (o.PE || 0) + (o.R || 0),
        conds: ["F", "N", "PE", "R"].map(function (fn) { return { fn: fn, n: o[fn] || 0, s: fin(s) ? s : null }; }) };
    }).filter(Boolean));
  }
  function circTexto(c) {
    var sec = c.secao != null ? " " + String(c.secao).replace(".", ",") + " mm²" : "";
    return c.alim ? c.nome + " " + c.cond + sec + (c.pe != null && c.pe !== c.secao ? " (PE " + String(c.pe).replace(".", ",") + " mm²)" : "") : c.id + (c.cond ? " " + c.cond : "") + sec;
  }
  function caboOk(t) { return /unipolar|multipolar|0[,.]6\s*\/\s*1/i.test(txt(t && t.cabo)); }

  /* ------------------------------------------------------------- verificação (trecho por trecho, com ou sem perfil) */
  function profundidadeDe(s, ter) { return ter - Math.max(s.p1.y, s.p2.y) - s.r; }
  function exigida(s, veic) {
    var n = Math.max(2, Math.ceil(s.comp / 0.1)), i, j;
    for (i = 0; i <= n; i++) { var p = lerp(s.p1, s.p2, i / n); for (j = 0; j < veic.length; j++) if (dentro(p, veic[j].pts) || distBorda(p, veic[j].pts) <= K.faixaVeic) return { v: K.profVeic, veic: txt(veic[j].nome) }; }
    return { v: K.prof, veic: null };
  }
  function outrasLinhas(estado) {
    var B = dep("BimInst", "./biminst.js");
    return arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t && t.sistema !== "eletrica" && t.p1 && t.p2; }).map(function (t) {
      var D = num(t.diametro, fin(+t.dn) ? +t.dn / 1000 : 0.05), S = B && B.SISTEMAS && B.SISTEMAS[t.sistema];
      return { id: t.id, sistema: t.sistema, nome: S ? S.nome : t.sistema, dn: t.dn, p1: t.p1, p2: t.p2, r: D / 2 };
    });
  }
  function verificar(segs, outras, caixas, G, veic, ter) {
    var V = [];
    function viola(o) { V.push(o); }
    segs.forEach(function (s) {
      var ex = exigida(s, veic); s.exig = ex.v; s.veic = ex.veic; s.prof = s.deitado ? r4(profundidadeDe(s, ter)) : null; s.sit = "ok"; s.cruz = [];
      if (s.prof != null && s.prof < s.exig - 0.0005) { s.sit = "raso"; viola({ tipo: "raso", trecho: s.id, rede: s.rede, valor: s.prof, exigido: s.exig, texto: "Eletroduto " + s.id + " a " + br(s.prof) + " m de profundidade (mínimo " + br(s.exig) + " m" + (ex.veic ? ", sob " + ex.veic : "") + ")", norma: NORMA + " 6.2.11.6.3" }); }
      outras.forEach(function (o) {
        var m = distSegs(s.p1, s.p2, o.p1, o.p2), livre = m.d - s.r - o.r, q = lerp(s.p1, s.p2, m.s);
        if (q.y > ter - K.folga) return;   /* o ponto mais perto está fora da terra: não é linha enterrada ali */
        var cz = cruzaPlanta(s.p1, s.p2, o.p1, o.p2);
        if (cz) { var pe = lerp(s.p1, s.p2, cz.s), po = lerp(o.p1, o.p2, cz.t); if (po.y < ter) s.cruz.push({ f: cz.s, y: po.y, r: o.r, sistema: o.sistema, nome: o.nome, dn: o.dn, id: o.id, dist: r4(Math.max(0, Math.abs(pe.y - po.y) - s.r - o.r)), ok: livre >= K.afast - 0.0005 }); }
        if (livre < K.afast - 0.0005) viola({ tipo: "afastamento", trecho: s.id, outro: o.id, rede: s.rede, valor: r4(Math.max(0, livre)), exigido: K.afast, texto: "Eletroduto " + s.id + " a " + br(Math.max(0, livre)) + " m da linha de " + o.nome + " (mínimo " + br(K.afast) + " m)", norma: NORMA + " 6.2.11.6.5" });
      });
    });
    var i, j; for (i = 0; i < segs.length; i++) for (j = i + 1; j < segs.length; j++) {
      var a = segs[i], b = segs[j]; if (a.rede === b.rede) continue; var cz = cruzaPlanta(a.p1, a.p2, b.p1, b.p2); if (!cz) continue;
      var pa = lerp(a.p1, a.p2, cz.s), pb = lerp(b.p1, b.p2, cz.t), g = Math.abs(pa.y - pb.y) - a.r - b.r; if (pa.y > ter || pb.y > ter) continue;
      a.cruz.push({ f: cz.s, y: pb.y, r: b.r, sistema: "eletrica", nome: "outra linha elétrica", dn: b.dn, id: b.id, dist: r4(Math.max(0, g)), ok: g >= K.afast - 0.0005 });
      if (g < K.afast - 0.0005) viola({ tipo: "cruzamento", trecho: a.id, outro: b.id, rede: a.rede, valor: r4(Math.max(0, g)), exigido: K.afast, texto: "Linhas elétricas " + a.id + " e " + b.id + " se cruzam a " + br(Math.max(0, g)) + " m (mínimo " + br(K.afast) + " m)", norma: NORMA + " 6.2.11.6.4" });
    }
    G.nos.forEach(function (n0) { if (!n0.caixa && n0.arestas.length >= 3 && n0.y < ter - K.folga) viola({ tipo: "derivacao", rede: n0.rede, x: n0.x, z: n0.z, texto: "Derivação enterrada sem caixa (" + n0.arestas.length + " eletrodutos no mesmo ponto)", norma: NORMA + " 6.2.11.1.9 b" }); });
    var r; for (r = 0; r < G.n; r++) {
      var daRede = segs.filter(function (s) { return s.rede === r; }), temCaixa = G.nos.some(function (n0) { return n0.rede === r && n0.caixa; });
      if (temCaixa && daRede.some(function (s) { return !caboOk(s.t); })) viola({ tipo: "cabo", rede: r, trecho: daRede[0].id, texto: "Condutor isolado 450/750 V em trecho com caixa enterrada: usar cabo unipolar ou multipolar", norma: NORMA + " 6.2.11.6.1" });
    }
    return V;
  }

  /* ------------------------------------------------------------- ficha do perfil */
  function curvaEntre(a, b) { var ma = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]), mb = Math.sqrt(b[0] * b[0] + b[1] * b[1] + b[2] * b[2]); if (!(ma > 1e-9 && mb > 1e-9)) return 0; return Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / ma / mb))); }
  /* trechos do caminho entre caixas/extremidades: comprimento e curvas (6.2.11.1.6 b e 6.2.11.1.7) */
  function entreCaixas(peds, V, rede) {
    var comp = 0, curvas = 0, ids = [], ult = null, lances = [];
    peds.forEach(function (q, i) {
      var v = [q.B.x - q.A.x, q.B.y - q.A.y, q.B.z - q.A.z];
      if (ult && curvaEntre(ult, v) >= K.curva) curvas++;
      comp += q.comp; ids.push(q.id); ult = v;
      if (q.caixaB || i === peds.length - 1) { lances.push({ comp: r4(comp), curvas: curvas, ids: ids }); comp = 0; curvas = 0; ids = []; ult = null; }
    });
    lances.forEach(function (l) {
      var max = K.entreCaixas - K.porCurva * l.curvas;
      if (l.comp > max + 0.0005) V.push({ tipo: "lance", rede: rede, trecho: l.ids[0], valor: l.comp, exigido: max, texto: br(l.comp) + " m sem caixa (máximo " + br(max, 0) + " m com " + l.curvas + " curva(s))", norma: NORMA + " 6.2.11.1.6 b" });
      if (l.curvas > K.maxCurvas) V.push({ tipo: "curvas", rede: rede, trecho: l.ids[0], valor: l.curvas, exigido: K.maxCurvas, texto: l.curvas + " curvas entre caixas (máximo " + K.maxCurvas + ")", norma: NORMA + " 6.2.11.1.7" });
    });
    return lances;
  }
  function nomeCaixas(caixas) { var n = 0; caixas.forEach(function (c) { if (!c.nome) c.nome = "CX-" + dois(++n); }); }
  function fecharFicha(R, A) {
    R.trechos.forEach(function (t, i) { t.nome = "T" + (i + 1); t.circ = circuitosDe(A, t.id); t.circTxt = t.circ.map(circTexto); });
    var vistos = {}; R.circuitos = [];
    R.trechos.forEach(function (t) { t.circ.forEach(function (c) { var k = c.id; if (!vistos[k]) { vistos[k] = { id: c.id, nome: c.nome, secao: c.secao, pe: c.pe, alim: c.alim, trechos: [] }; R.circuitos.push(vistos[k]); } vistos[k].trechos.push(t.nome + (c.cond ? " " + c.cond : "")); }); });
    var hs = R.trechos.filter(function (t) { return t.prof != null; });
    R.profMin = hs.length ? Math.min.apply(null, hs.map(function (t) { return t.prof; })) : null;
    return R;
  }
  /* o perfil de um caminho do grafo */
  function fichaDoCaminho(G, segs, lista, caixas, ter, V, A) {
    var s = 0, peds = [], verts = [], cxs = [], visto = {};
    function poeCaixa(n0, sn) { var c = G.nos[n0].caixa; if (c && !visto[c.id]) { visto[c.id] = 1; var o = {}, k; for (k in c) o[k] = c[k]; o.s = sn; cxs.push(o); } }
    lista.forEach(function (e, i) {
      var g = segs[e.k], A0 = e.de === g.a ? g.p1 : g.p2, B0 = e.de === g.a ? g.p2 : g.p1, c = dh(A0, B0);
      if (!i) { verts.push({ x: A0.x, z: A0.z, s: 0 }); poeCaixa(e.de, 0); }
      peds.push({ id: g.id, k: e.k, A: A0, B: B0, comp: g.comp, caixaB: !!G.nos[e.para].caixa, s0: s, s1: s + c, g: g, invertido: e.de !== g.a });
      s += c; verts.push({ x: B0.x, z: B0.z, s: s }); poeCaixa(e.para, s);
    });
    if (s < K.minPerfil) return null;
    var rede = segs[lista[0].k].rede; entreCaixas(peds, V, rede);
    var trechos = peds.map(function (q) {
      return { id: q.id, s0: q.s0, s1: q.s1, y0: q.A.y, y1: q.B.y, x0: q.A.x, z0: q.A.z, x1: q.B.x, z1: q.B.z, dn: q.g.dn, r: q.g.r, material: q.g.material, materialNome: nomeMaterial(q.g.material), comp_m: q.comp, compH: q.s1 - q.s0, deitado: q.g.deitado, prof: q.g.prof, exig: q.g.exig, veic: q.g.veic, sit: q.g.sit, caboOk: caboOk(q.g.t) };
    });
    var cruz = []; peds.forEach(function (q) { q.g.cruz.forEach(function (c) { var f = q.invertido ? 1 - c.f : c.f, o = {}, k; for (k in c) o[k] = c[k]; o.s = q.s0 + (q.s1 - q.s0) * f; cruz.push(o); }); });
    nomeCaixas(cxs);
    var pontas = [G.nos[lista[0].de], G.nos[lista[lista.length - 1].para]];
    return fecharFicha({ rede: rede, comprimento_m: s, terreno: ter, vertices: verts, trechos: trechos, caixas: cxs, cruz: cruz, pontas: pontas.map(function (n0) { return { x: n0.x, y: n0.y, z: n0.z, sobe: n0.y >= ter - K.folga, caixa: n0.caixa ? n0.caixa.id : null }; }) }, A);
  }

  /* onde está o quadro: o perfil começa do lado dele */
  function quadros(estado) { return objs(estado && estado.familias).filter(function (f) { return f && /quadro/i.test(txt(f.famId)) && fin(f.x) && fin(f.z); }); }
  function inverter(R) {
    var L = R.comprimento_m;
    R.vertices.reverse().forEach(function (v) { v.s = L - v.s; });
    R.trechos.reverse().forEach(function (t) { var a = t.s0, y = t.y0, x = t.x0, z = t.z0; t.s0 = L - t.s1; t.s1 = L - a; t.y0 = t.y1; t.y1 = y; t.x0 = t.x1; t.x1 = x; t.z0 = t.z1; t.z1 = z; });
    R.caixas.forEach(function (c) { c.s = L - c.s; }); R.caixas.sort(function (a, b) { return a.s - b.s; });
    R.cruz.forEach(function (c) { c.s = L - c.s; }); if (R.pontas) R.pontas.reverse();
    R.trechos.forEach(function (t, i) { t.nome = "T" + (i + 1); });
    var vistos = {}; R.circuitos = []; R.trechos.forEach(function (t) { t.circ.forEach(function (c) { if (!vistos[c.id]) { vistos[c.id] = { id: c.id, nome: c.nome, secao: c.secao, pe: c.pe, alim: c.alim, trechos: [] }; R.circuitos.push(vistos[c.id]); } vistos[c.id].trechos.push(t.nome + (c.cond ? " " + c.cond : "")); }); });
    return R;
  }

  /* TUDO que está enterrado no modelo: { tem, terreno, redes: [ficha de perfil], violacoes, segs, caixas } */
  function analisar(estado, opc) {
    opc = opc || {};
    var A = opc.A || null, ter = terrenoDe(A, opc), segs = enterrados(estado, ter), caixas = caixasDoChao(estado, ter, opc.avaliarFam);
    var G = grafo(segs, caixas), V = verificar(segs, outrasLinhas(estado), caixas, G, veiculos(A), ter);
    var livre = {}, i; for (i = 0; i < segs.length; i++) livre[i] = 1;
    var redes = [], lista, q = quadros(estado);
    while ((lista = maisLongo(G, segs, livre))) {
      lista.forEach(function (e) { delete livre[e.k]; });
      var R = fichaDoCaminho(G, segs, lista, caixas, ter, V, A); if (!R) continue;
      if (q.length && R.pontas.length === 2) { var d0 = Math.min.apply(null, q.map(function (f) { return dh(R.pontas[0], f); })), d1 = Math.min.apply(null, q.map(function (f) { return dh(R.pontas[1], f); })); if (d1 < d0 - 0.01) inverter(R); }
      redes.push(R);
    }
    redes.sort(function (a, b) { return b.comprimento_m - a.comprimento_m; });
    /* os nomes CX-xx valem para o projeto inteiro: a mesma caixa tem o mesmo nome em todos os perfis */
    var nm = {}, n = 0; redes.forEach(function (R, k) { R.id = "enterrada-" + (k + 1); R.nome = "LINHA " + (k + 1); R.caixas.forEach(function (c) { var orig = arr(caixas).filter(function (x) { return x.id === c.id; })[0]; if (orig && orig.nome) { c.nome = orig.nome; return; } if (!nm[c.id]) nm[c.id] = "CX-" + dois(++n); c.nome = nm[c.id]; }); });
    redes.forEach(function (R) { var ids = {}; R.trechos.forEach(function (t) { ids[t.id] = 1; }); R.violacoes = V.filter(function (v) { return (v.trecho && ids[v.trecho]) || (v.tipo === "cabo" && v.rede === R.rede) || (v.tipo === "derivacao" && v.rede === R.rede); }); });
    return { tem: segs.length > 0, terreno: ter, redes: redes, violacoes: V, segmentos: segs.length, caixas: caixas, avisos: semEntrada(segs, caixas, ter), norma: NORMA, exemplarLicenciado: false };
  }

  /* ------------------------------------------------------------- o caminho RISCADO na planta */
  var PADRAO = { dn: 32, prof: K.prof };
  function limpa(P) { var o = []; arr(P).forEach(function (p) { if (!p || !fin(p.x) || !fin(p.z)) return; var u = o[o.length - 1]; if (!u || Math.abs(u.x - p.x) + Math.abs(u.z - p.z) > 1e-3) o.push({ x: p.x, z: p.z }); }); return o; }
  function montar(estado, pf, opc) {
    opc = opc || {}; var H = dep("HidPerfil", "./hidperfil.js"); if (!H || !H._int) return null;
    var P = limpa(pf && pf.pontos); if (P.length < 2) return null; var L = H._int.linha(P); if (!(L.L >= K.minPerfil)) return null;
    var A = opc.A || null, ter = fin(pf.terreno) ? pf.terreno : terrenoDe(A, null), segs = enterrados(estado, ter), caixas = caixasDoChao(estado, ter, opc.avaliarFam);
    var G = grafo(segs, caixas), V = verificar(segs, outrasLinhas(estado), caixas, G, veiculos(A), ter);
    var junto = segs.map(function (g, k) { var q = H._int.juntoDoCaminho(L, { p1: g.p1, p2: g.p2, sistema: "eletrica" }); if (q) { q.g = g; q.k = k; } return q; }).filter(Boolean);
    junto.sort(function (a, b) { return Math.abs(a.d - b.d) > 0.06 ? a.d - b.d : (b.s1 - b.s0) - (a.s1 - a.s0); });
    var usados = []; junto.forEach(function (q) { if (!usados.some(function (u) { return Math.min(u.s1, q.s1) - Math.max(u.s0, q.s0) > 0.12; })) usados.push(q); });
    usados.sort(function (a, b) { return a.s0 - b.s0; });
    var R;
    if (usados.length) {
      var ini = usados[0].s0;
      var trechos = usados.map(function (q) {
        var g = q.g, fwd = q.dir > 0, A0 = lerp(g.p1, g.p2, fwd ? q.f0 : q.f1), B0 = lerp(g.p1, g.p2, fwd ? q.f1 : q.f0);
        return { id: g.id, s0: q.s0 - ini, s1: q.s1 - ini, y0: q.y0, y1: q.y1, x0: A0.x, z0: A0.z, x1: B0.x, z1: B0.z, dn: g.dn, r: g.r, material: g.material, materialNome: nomeMaterial(g.material), comp_m: q.s1 - q.s0, compH: q.s1 - q.s0, deitado: g.deitado, prof: g.prof, exig: g.exig, veic: g.veic, sit: g.sit, caboOk: caboOk(g.t), g: g, inv: !fwd, f0: q.f0, f1: q.f1 };
      });
      var cxs = caixas.map(function (c) { var pr = H._int.projetar(L, c); if (!pr || pr.d > K.tolRisco) return null; var o = {}, k; for (k in c) o[k] = c[k]; o.s = pr.s - ini; return o; }).filter(Boolean).filter(function (c) { return c.s > -K.tolRisco && c.s < trechos[trechos.length - 1].s1 + K.tolRisco; });
      cxs.sort(function (a, b) { return a.s - b.s; }); nomeCaixas(cxs);
      var cruz = []; trechos.forEach(function (t) { t.g.cruz.forEach(function (c) { if (c.f < t.f0 - 1e-6 || c.f > t.f1 + 1e-6) return; var ft = (c.f - t.f0) / Math.max(1e-6, t.f1 - t.f0), o = {}, k; for (k in c) o[k] = c[k]; o.s = t.s0 + (t.s1 - t.s0) * (t.inv ? 1 - ft : ft); cruz.push(o); }); delete t.g; });
      var fim = trechos[trechos.length - 1].s1;
      R = { rede: usados[0].g.rede, comprimento_m: fim, terreno: ter, vertices: [{ x: trechos[0].x0, z: trechos[0].z0, s: 0 }].concat(trechos.map(function (t) { return { x: t.x1, z: t.z1, s: t.s1 }; })), trechos: trechos, caixas: cxs, cruz: cruz, pontas: [] };
      var ids = {}; trechos.forEach(function (t) { ids[t.id] = 1; });
      R.violacoes = V.filter(function (v) { return (v.trecho && ids[v.trecho]) || ((v.tipo === "cabo" || v.tipo === "derivacao") && usados.some(function (u) { return u.g.rede === v.rede; })); });
      var peds = trechos.map(function (t) { return { id: t.id, comp: t.comp_m, A: { x: t.x0, y: t.y0, z: t.z0 }, B: { x: t.x1, y: t.y1, z: t.z1 }, caixaB: cxs.some(function (c) { return Math.abs(c.s - t.s1) < K.tolRisco; }) }; });
      entreCaixas(peds, R.violacoes, R.rede);
    } else R = propor(L, pf, ter);
    if (!R) return null;
    fecharFicha(R, A); R.id = pf.id; R.nome = txt(pf.nome) || "ELÉTRICA"; R.manual = true;
    return R;
  }
  /* sem eletroduto no caminho: a linha proposta, com caixa nas pontas, nas dobras e a cada 30 m no máximo (6.2.11.1.6 b) */
  function propor(L, pf, ter) {
    var dn = fin(pf.dn) ? pf.dn : PADRAO.dn, prof = fin(pf.prof) ? pf.prof : PADRAO.prof, r = dn / 2000, y = ter - prof - r;
    var ss = [0], k, j; for (k = 1; k < L.s.length; k++) { var a = L.s[k - 1], c = L.s[k] - a, n = Math.max(1, Math.ceil(c / K.entreCaixas - 1e-9)); for (j = 1; j <= n; j++) ss.push(a + c * j / n); }
    function pt(s) { for (var i = 1; i < L.P.length; i++) if (s <= L.s[i] + 1e-9 || i === L.P.length - 1) { var c2 = L.s[i] - L.s[i - 1], t = c2 > 0 ? Math.max(0, Math.min(1, (s - L.s[i - 1]) / c2)) : 0; return { x: L.P[i - 1].x + (L.P[i].x - L.P[i - 1].x) * t, z: L.P[i - 1].z + (L.P[i].z - L.P[i - 1].z) * t }; } }
    var caixas = ss.map(function (s, i) { var p = pt(s); return { id: pf.id + "-cx" + (i + 1), peca: "caixa_passagem", nome: "CX-" + dois(i + 1), x: p.x, z: p.z, s: s, tampa: ter, fundo: y - r - 0.1, largura: 0.3, prof: null, solo: true, proposta: true, nomePeca: "Caixa de passagem (proposta)" }; });
    var exig = K.prof, sit = prof < exig - 0.0005 ? "raso" : "ok", V = [];
    var trechos = []; for (k = 1; k < ss.length; k++) { var A0 = pt(ss[k - 1]), B0 = pt(ss[k]); trechos.push({ id: pf.id + "-t" + k, s0: ss[k - 1], s1: ss[k], y0: y, y1: y, x0: A0.x, z0: A0.z, x1: B0.x, z1: B0.z, dn: dn, r: r, material: "", materialNome: "a definir", comp_m: ss[k] - ss[k - 1], compH: ss[k] - ss[k - 1], deitado: true, prof: prof, exig: exig, veic: null, sit: sit, caboOk: true }); }
    if (sit === "raso") V.push({ tipo: "raso", valor: prof, exigido: exig, texto: "Profundidade proposta de " + br(prof) + " m menor que " + br(exig) + " m", norma: NORMA + " 6.2.11.6.3" });
    return { proposta: true, comprimento_m: L.L, terreno: ter, vertices: L.P.map(function (p, i) { return { x: p.x, z: p.z, s: L.s[i] }; }), trechos: trechos, caixas: caixas, cruz: [], pontas: [], violacoes: V };
  }

  /* as linhas de perfil ELÉTRICO riscadas (a ficha perfil.ele separa das do hidrossanitário) */
  function linhas(estado) {
    return arr(estado && estado.instalacoes && estado.instalacoes.referencias).filter(function (r) { return !!(r && r.perfil && r.perfil.ele); })
      .map(function (r) { var o = { id: r.id, nome: r.nome, pontos: arr(r.pts).map(function (p) { return { x: p.x, z: p.z }; }) }; for (var k in r.perfil) o[k] = r.perfil[k]; return o; });
  }
  /* o título da folha já diz "PERFIL LONGITUDINAL": o nome da linha só a distingue */
  function proximoNome(estado) { var u = {}, n = 1; linhas(estado).forEach(function (l) { u[l.nome] = 1; }); while (u["ELÉTRICA " + n]) n++; return "ELÉTRICA " + n; }
  /* as fichas que viram folha: o que está no modelo, mais os caminhos riscados */
  function fichas(estado, opc) {
    var An = analisar(estado, opc), out = An.redes.slice();
    linhas(estado).forEach(function (l) { var R = montar(estado, l, opc); if (R) out.push(R); });
    return { tem: out.length > 0, fichas: out, analise: An };
  }
  function resumo(R) {
    if (!R) return "O caminho é curto demais para um perfil.";
    var v = arr(R.violacoes), prim = v.length ? v[0].texto : ""; arr(R.trechos).slice().sort(function (a, b) { return txt(b.id).length - txt(a.id).length; }).forEach(function (t) { if (t.nome) prim = prim.split("Eletroduto " + t.id + " ").join("Trecho " + t.nome + " "); });   /* o id do modelo não diz nada a quem lê */
    return R.nome + ": " + br(R.comprimento_m) + " m, " + R.trechos.length + " trecho(s), " + R.caixas.length + " caixa(s)" + (R.proposta ? ". Não há eletroduto enterrado nesse caminho: a folha sai como PROPOSTA" : " do projeto") + (v.length ? ". " + v.length + " item(ns) fora da norma: " + prim : "") + ".";
  }

  var EleEnterrada = { VERSAO: 1, K: K, PADRAO: PADRAO, MATERIAIS: MAT, NORMA: NORMA, analisar: analisar, montar: montar, fichas: fichas, linhas: linhas, proximoNome: proximoNome, resumo: resumo, circTexto: circTexto, _int: { distSegs: distSegs, cruzaPlanta: cruzaPlanta, enterrados: enterrados, caixasDoChao: caixasDoChao, terrenoDe: terrenoDe } };
  global.EleEnterrada = EleEnterrada;
  if (typeof module !== "undefined" && module.exports) module.exports = EleEnterrada;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
