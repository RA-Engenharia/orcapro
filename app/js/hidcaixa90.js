/* =====================================================================
 * hidcaixa90.js — A CAIXA NO LUGAR DA CONEXÃO (pedido 273, 30/12/2026). Motor PURO, ES5, testável em Node. Global: HidCaixa90.
 *
 * Pedido do Rogério: "virou 90 graus, tubo de 100 ali, na horizontal tem que ter caixa de [inspeção]. Isso é obrigatório. Se fosse uma
 * saída de 45, tudo bem (…). A automação já tem que identificar isso. E se eu selecionar uma área (…), a conexão que tiver dentro dela eu
 * tenho a opção de falar que quero colocar uma caixa de [inspeção], uma caixa de gordura, etc. E ele já ajustar com a altura."
 *
 * ⚠ Roteiro do defeito: o ramal Ø100 saía do banheiro e virava 90° fora da casa com duas curvas de 45° encostadas, e seguia 4 m até a caixa.
 *   Quem fazia o canto era o próprio Traçar (js/hidambiente.js até a caixa do usuário; js/hidrede.js chanfroEspera/desvioEspera): cada curva
 *   respeita os 45° do trecho horizontal (NBR 8160:1999, 4.2.3.3), mas a tubulação é ENTERRADA, e ali o desvio se faz em caixa (4.2.6.2).
 *
 * REGRAS (e como uma mexe na outra)
 *  1. O canto: esgoto DN 100 ou maior, deitado, ENTERRADO e FORA da edificação, que muda de direção somando 67,5° ou mais — um joelho ou curva
 *     de 90°, ou duas curvas de 45° com até 0,60 m de tubo entre elas. NBR 8160:1999, 4.2.6.2 (p. 6): "Os desvios, as mudanças de declividade e
 *     a junção de tubulações enterradas devem ser feitos mediante o emprego de caixas de inspeção ou poços de visita."
 *     ⚠ A letra da norma vale para QUALQUER desvio enterrado; o de 45° isolado fica como está por decisão do Rogério (RT) no pedido 273.
 *  2. Dentro da edificação não entra caixa de inspeção (docs/hidro/PADRAO-IMPLANTACAO-ESGOTO.md): o canto de lá continua com as conexões.
 *  3. Perto de outra caixa (as paredes das duas se tocariam: 0,90 m de eixo a eixo entre duas de alvenaria, 0,40 m entre duas de PVC) não se cria outra: a que existe vai para o canto, ou o
 *     ramal entra nela a 45°.
 *  4. A caixa manda na cota: entrada abaixo da tampa (js/hidrede.js yMaxEntrada), saída na entrada mais baixa, o tubo de saída com o caimento que
 *     tinha. O canto é uns centímetros mais longo que as duas curvas: o que falta de queda sai da folga do próprio tubo, do ramal que chega, e
 *     por último a rede a jusante desce milímetros.
 *  5. O tipo sai dos tubos que chegam DE VERDADE (js/hidrede.js fichaCaixa): Tigre DN 100 com uma entrada e uma saída a 90°, alvenaria de 0,60 m
 *     quando recebe dois ou mais.
 *  6. Traçado automático: a caixa leva a marca do traçado (amb/rede), e refazer o traçado a tira junto. Tubo desenhado à mão NUNCA muda
 *     sozinho: ali a regra é um aviso do Verificar com o Corrigir (prévia, um Ctrl+Z).
 *
 *   HidCaixa90.cantos(estado, o)                       → [{ a, b, meio, ids, desvio, ponto, y, dn, fora, enterrado, ... }]
 *   HidCaixa90.vertices(estado, avaliarFam, uids)      → { lista: [vértice], ignoradas }   (as conexões da seleção; as encostadas viram um vértice)
 *   HidCaixa90.opcoes(ctx, vertices, o)                → [{ id, nome, cabe, motivo, n }]
 *   HidCaixa90.propor(ctx, vertices, tipo, o)          → { ok, ops, caixas, recusas, mudados, apagados, texto, motivo }
 *   HidCaixa90.achados(ctx)                            → os cantos sem caixa, para o Verificar
 *   HidCaixa90.automatico({ estado, ops, opsModelo, avaliarFam, parametros }) → { feitos, recusas }  (mexe nas ops do plano)
 *   ctx = { estado, avaliarFam, ops }
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  var CASAS = 10000;   // hid:ok grade de 0,1 mm do modelo
  function r4(v) { return Math.round(v * CASAS) / CASAS; }
  function chao4(v) { return Math.floor(v * CASAS + 1e-6) / CASAS; }   // hid:ok arredonda para baixo: a queda nunca fica menor que a pedida
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function P(p) { return { x: num(p.x, 0), y: num(p.y, 0), z: num(p.z, 0) }; }
  function d2(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.z - b.z) * (a.z - b.z)); }
  function d3(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z)); }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }   // hid:ok texto
  function cm(v) { return String(Math.round(v * 100)).replace(".", ","); }   // hid:ok texto
  function grau(rad) { return rad * 180 / Math.PI; }   // hid:ok radianos → graus
  var EPS = 1e-6;   // hid:ok

  var GEO = {
    desvioMin: 67.5,      // hid:ok graus: a meio caminho entre as duas curvas de catálogo (45° e 90°) — daí para cima não é mais "uma saída de 45"
    desvioCurva: 20,      // hid:ok graus: abaixo disto a peça é emenda ou folga de encaixe, não conta como curva da soma
    entreCurvas: 0.60,    // hid:ok m de eixo entre as duas curvas de 45°: juntas elas cabem no lugar que a caixa de 0,60 m ocupa
    dnMin: 100,           // hid:ok o DN do pedido ("tubo de 100") e o menor do subcoletor (NBR 8160:1999, 4.2.5.2)
    no: 0.02,             // hid:ok m: pontas que se encontram (a tolerância do js/biminst.js)
    captura: 0.28,        // hid:ok m: a caixa de inspeção pega a ponta do tubo até aqui do centro (BimInst.PECAS.caixa_inspecao.captura)
    caixaPega: 0.35,      // hid:ok m: já há caixa neste nó (a captura do js/hidcaixas.js)
    raio: 0.30,           // hid:ok m: meia caixa de 0,60 m
    parede: 0.15,         // hid:ok m: a parede da caixa de alvenaria (tijolo maciço), para fora do vão de 0,60 m
    raioTigre: 0.20,      // hid:ok m: meia porta-tampa da caixa Tigre (388 mm, a peça mais larga na superfície — js/hidcidados.js tigre.tampa.ladoBase)
    bocaTigre: 0.23,      // hid:ok m: do centro à ponta da boca (boca a boca 458 mm — js/hidcidados.js tigre.corpo.bocaABoca)
    raioGordura: 0.20,    // hid:ok m: do centro à boca da caixa de gordura do catálogo (0,196 m)
    folgaParede: 0.10,    // hid:ok m: a borda da caixa até a face da parede (HidImplantacao.GEO_IMP.folgaParede)
    retaMin: 0.10,        // hid:ok m: o tubo que chega na caixa não fica mais curto que isto fora dela
    quedaTigre: 0.02,     // hid:ok m: até aqui entrada e saída contam como na mesma cota (js/hidcigeo.js TOL_TIGRE)
    boca: 0.02,           // hid:ok m: a folga da ponta na boca fixa de uma família (TOL_CONECTOR do js/biminst.js)
    meio: 0.002           // hid:ok m: quanto a ponta pode sair do eixo do tubo em que chega pelo meio, sem ninguém ver
  };
  var MARCAS_GERADO = ["kit", "kitParte", "kitAss", "kitTipo", "amb", "ambInfo"];   /* as mesmas do HidCorrigir: o tubo mexido pela pessoa deixa de ser "gerado" */

  /* ------------------------------------------------------------------ geometria em planta */
  function deitado(t) { var L = d2(t.p1, t.p2); return L > 0.01 && Math.abs(num(t.p1.y, 0) - num(t.p2.y, 0)) < L * 0.5; }   // hid:ok 1 cm e 50 %: o que não é prumada
  function outra(k) { return k === "p1" ? "p2" : "p1"; }
  function dirP(a, b) { var L = d2(a, b) || 1; return { x: (b.x - a.x) / L, z: (b.z - a.z) / L }; }
  function giro(u, v) { return grau(Math.atan2(u.x * v.z - u.z * v.x, u.x * v.x + u.z * v.z)); }   /* de u para v, com sinal */
  /* onde os eixos de dois tubos se cruzam em planta (null = paralelos) */
  function cruza(a, b) {
    var ux = a.p2.x - a.p1.x, uz = a.p2.z - a.p1.z, vx = b.p2.x - b.p1.x, vz = b.p2.z - b.p1.z, den = ux * vz - uz * vx;
    if (Math.abs(den) < 1e-3 * d2(a.p1, a.p2) * d2(b.p1, b.p2)) return null;   // hid:ok 0,06°: paralelos
    var s = ((b.p1.x - a.p1.x) * vz - (b.p1.z - a.p1.z) * vx) / den;
    return { x: a.p1.x + ux * s, z: a.p1.z + uz * s };
  }
  function noEixo(t, q) {   /* a posição de q ao longo do tubo (m desde p1), o afastamento e a cota do eixo ali */
    var L = d2(t.p1, t.p2) || 1, u = dirP(t.p1, t.p2), s = (q.x - t.p1.x) * u.x + (q.z - t.p1.z) * u.z;
    return { s: s, L: L, lado: Math.abs((q.x - t.p1.x) * u.z - (q.z - t.p1.z) * u.x), y: t.p1.y + (t.p2.y - t.p1.y) * s / L, x: t.p1.x + u.x * s, z: t.p1.z + u.z * s };
  }
  function demolido(t) { return !!(t && t.faseDemolida && String(t.faseDemolida) !== "Nenhum"); }

  /* ------------------------------------------------------------------ o que se sabe do modelo */
  function base(estado, o) {
    var par = (o && o.parametros) || {}, HR = dep("HidRede", "./hidrede.js"), HI = dep("HidImplantacao", "./hidimplantacao.js"), HC = dep("HidCaixas", "./hidcaixas.js"), ter = null, ws = [];
    try { ter = HR && HR.terrenoDe ? HR.terrenoDe(estado, par) : null; } catch (e) { ter = null; }
    try { ws = HI && HI._int && HI._int.paredes ? arr(HI._int.paredes(estado, { parametros: par })) : []; } catch (e2) { ws = []; }
    return { estado: estado, par: par, HR: HR, HI: HI, paredes: ws, yRef: ter ? ter.y : 0, temCasa: ws.length > 0 || arr(estado && estado.ambientes).length > 0, caixas: HC && HC.listar ? HC.listar(estado) : [] };
  }
  function tampaEm(b, p) { var N = dep("HidNivel", "./hidnivel.js"); try { return N ? num(N.em(b.estado, { x: p.x, z: p.z }, b.yRef, b.par).y, b.yRef) : b.yRef; } catch (e) { return b.yRef; } }
  function dentro(b, p) { try { return b.HI && b.HI.dentro ? b.HI.dentro(b.estado, { x: p.x, z: p.z }, { parametros: b.par }) : { dentro: false }; } catch (e) { return { dentro: false }; } }
  function enterrado(b, p, y, dn) { return y + num(dn, 0) / 2000 < tampaEm(b, p) - EPS; }   // hid:ok DN mm → raio m
  function imin(sis, dn) { var B = dep("BimInst", "./biminst.js"); try { return num(B.declMinDn(sis, num(dn, 0)), 1) / 100; } catch (e) { return 0.01; } }   // hid:ok % → fração; 1 % só sem o motor carregado
  function iMaxima() {   /* a declividade máxima do coletor/subcoletor (HidNormas); sem a tabela, não há teto a citar */
    var N = dep("HidNormas", "./hidnormas.js"), t = null; try { t = N && N.tabela ? N.tabela("es8160.declividade_maxima") : null; } catch (e) { t = null; }
    return t && t.linhas && t.linhas[0] ? num(t.linhas[0].valor, 5) / 100 : 0.05;   // hid:ok % → fração (NBR 8160:1999, 4.2.5: 5 %)
  }

  /* ==================================================================== 1) OS CANTOS */
  function cantos(estado, o) {
    o = o || {};
    var sis = o.sistema || "esgoto", b = o.base || base(estado, o), dnMin = num(o.dnMin, GEO.dnMin);
    var T = arr(estado && estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t && t.sistema === sis && num(t.dn, 0) >= dnMin && !demolido(t) && deitado(t); });
    var pontas = []; T.forEach(function (t) { pontas.push({ t: t, k: "p1" }, { t: t, k: "p2" }); });
    /* grade em planta: numa casa inteira a busca por força bruta passaria todo tubo contra todo tubo */
    var grade = {}, C0 = 0.5;   // hid:ok lado da célula da grade (m)
    pontas.forEach(function (q) { var p = q.t[q.k], k = Math.floor(p.x / C0) + "|" + Math.floor(p.z / C0); (grade[k] = grade[k] || []).push(q); });
    function vizinhas(p, fora) {
      var out = [], i0 = Math.floor(p.x / C0), j0 = Math.floor(p.z / C0);
      for (var i = i0 - 1; i <= i0 + 1; i++) for (var j = j0 - 1; j <= j0 + 1; j++) arr(grade[i + "|" + j]).forEach(function (q) { if (q.t !== fora && d3(q.t[q.k], p) <= GEO.no) out.push(q); });
      return out;
    }
    /* a caixa de gordura só pega o tubo na boca: o canto a 35 cm do centro dela já é um canto de tubo (a casa completa: a curva 15 cm depois da boca) */
    function temCaixa(p) { return b.caixas.some(function (c) { return d2(c, p) <= (c.tipo === "CG" ? GEO.raioGordura + GEO.no : GEO.caixaPega); }); }
    var out = [], visto = {};
    /* parte da ponta de um tubo e soma as curvas encostadas, sempre para o mesmo lado, até passar do limite */
    function segue(a, ka, atual, kSai, soma, meio, nos) {
      var N = atual[kSai]; if (temCaixa(N)) return;
      vizinhas(N, atual).forEach(function (q) {
        var u = q.t; if (u === a || meio.indexOf(u) >= 0) return;
        var g = giro(dirP(atual[outra(kSai)], N), dirP(N, u[outra(q.k)]));
        if (Math.abs(g) < GEO.desvioCurva || (soma && g * soma < 0)) return;
        var tot = soma + g, nn = nos.concat([P(N)]);
        if (Math.abs(tot) >= GEO.desvioMin) {
          var ids = [txt(a.id)].concat(meio.map(function (m) { return txt(m.id); })).concat([txt(u.id)]), chave = ids.slice().sort().join("|");
          if (visto[chave]) return; visto[chave] = 1;
          /* no sentido do esgoto: um tubo chega e o outro sai (os dois chegando = o par de uma junção; quem manda é o que sai) */
          var aChega = ka === "p2", uChega = q.k === "p2"; if (aChega === uChega) return;
          out.push(montar(aChega ? { t: a, k: ka } : { t: u, k: q.k }, aChega ? { t: u, k: q.k } : { t: a, k: ka }, meio, nn, Math.abs(tot)));
          return;
        }
        if (d2(u.p1, u.p2) <= GEO.entreCurvas) segue(a, ka, u, outra(q.k), tot, meio.concat([u]), nn);
      });
    }
    function montar(ent, sai, meio, nos, desvio) {
      var C = cruza(ent.t, sai.t) || { x: (nos[0].x + nos[nos.length - 1].x) / 2, z: (nos[0].z + nos[nos.length - 1].z) / 2 }, y = ent.t[ent.k].y, dn = Math.max(num(ent.t.dn, 0), num(sai.t.dn, 0));
      var lug = [C].concat(nos).map(function (q) { return dentro(b, q); }).filter(function (r) { return r.dentro; })[0] || null;
      return { a: txt(ent.t.id), b: txt(sai.t.id), meio: meio.map(function (m) { return txt(m.id); }), nos: nos, desvio: Math.round(desvio * 10) / 10, ponto: { x: r4(C.x), z: r4(C.z) }, y: y, dn: dn, sistema: sis,   // hid:ok 1 casa no ângulo
        ids: [txt(ent.t.id)].concat(meio.map(function (m) { return txt(m.id); })).concat([txt(sai.t.id)]), fora: !lug, motivoDentro: lug ? lug.motivo : null, enterrado: enterrado(b, C, y, dn), temCasa: b.temCasa };
    }
    T.forEach(function (t) { ["p1", "p2"].forEach(function (k) { segue(t, k, t, k, 0, [], []); }); });
    return out;
  }
  /* o canto que a regra cobra: fora da casa e enterrado. Sem parede nem ambiente no modelo não dá para saber o que é "fora": nada é cobrado */
  function cobra(c) { return c.fora && c.enterrado && c.temCasa; }

  /* o vértice (o que a proposta usa) a partir do canto: todas as pontas que tocam os nós dele */
  function verticeDe(estado, nos, some, sistema) {
    var fora = {}; arr(some).forEach(function (id) { fora[txt(id)] = 1; });
    var v = { sistema: sistema, nos: nos, some: arr(some).map(txt), pontas: [], passa: [] };
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      if (t.sistema !== sistema || fora[txt(t.id)] || demolido(t)) return;
      var toca = false;
      ["p1", "p2"].forEach(function (k) { if (!toca && nos.some(function (n) { return d3(n, t[k]) <= GEO.no; })) { v.pontas.push({ id: txt(t.id), k: k }); toca = true; } });
      if (!toca && deitado(t) && nos.some(function (n) { var e = noEixo(t, n); return e.s > GEO.no && e.s < e.L - GEO.no && e.lado <= GEO.no && Math.abs(e.y - n.y) <= GEO.no; })) v.passa.push(txt(t.id));
    });
    return v;
  }
  function verticeDoCanto(estado, c) { var v = verticeDe(estado, c.nos, c.meio, c.sistema); v.canto = c; v.principal = c.a; return v; }

  /* ==================================================================== 2) AS CONEXÕES DA SELEÇÃO */
  /* uids: os da tela ("edit:…"), com tubos, conexões, peças e o que mais a janela pegou. Conta as conexões; se a janela só pegou tubos, valem as
     conexões entre eles. As conexões ligadas por um pedaço curto (as duas curvas de 45°) são UM vértice. */
  function vertices(estado, avaliarFam, uids, R0) {
    var B = dep("BimInst", "./biminst.js"), R = R0 || (B ? B.rede(estado, avaliarFam) : null), sel = {}, porId = {};
    arr(uids).forEach(function (u) { sel[txt(u).replace(/^edit:/, "")] = 1; });
    arr(R && R.trechos).forEach(function (t) { porId[txt(t.id)] = t; });
    var ok = arr(R && R.conexoes).filter(function (c) { return !c.soQto && c.tipo !== "reducao" && arr(c.ramos).length > 0; }), escolhidas = ok.filter(function (c) { return sel[txt(c.id)]; });
    if (!escolhidas.length) escolhidas = ok.filter(function (c) { return c.ramos.length > 1 && c.ramos.every(function (id) { return sel[txt(id)]; }); });
    var ign = 0, nos = [];
    escolhidas.forEach(function (c) {
      var t = porId[txt(c.ramos[0])], s = t && t.sistema; if (s !== "esgoto" && s !== "pluvial") { ign++; return; }
      var n = nos.filter(function (q) { return q.sistema === s && d3(q.p, c) <= GEO.no; })[0];
      if (!n) { n = { sistema: s, p: P(c), ramos: {}, g: nos.length }; nos.push(n); }
      c.ramos.forEach(function (id) { n.ramos[txt(id)] = 1; });
    });
    /* junta os nós com um pedaço curto entre eles */
    var some = {};
    function curto(id) { var t = porId[id]; return t && deitado(t) && d2(t.p1, t.p2) <= GEO.entreCurvas; }
    for (var i = 0; i < nos.length; i++) for (var j = i + 1; j < nos.length; j++) {
      if (nos[i].sistema !== nos[j].sistema) continue;
      var comum = Object.keys(nos[i].ramos).filter(function (id) { return nos[j].ramos[id] && curto(id) && [porId[id].p1, porId[id].p2].every(function (q) { return d3(q, nos[i].p) <= GEO.no || d3(q, nos[j].p) <= GEO.no; }); });
      if (!comum.length) continue;
      comum.forEach(function (id) { some[id] = 1; });
      var de = nos[j].g, para = nos[i].g; nos.forEach(function (q) { if (q.g === de) q.g = para; });
    }
    var grupos = {}, ordem = [];
    nos.forEach(function (n) { if (!grupos[n.g]) { grupos[n.g] = []; ordem.push(n.g); } grupos[n.g].push(n); });
    return { ignoradas: ign, lista: ordem.map(function (g) {
      var L = grupos[g], ids = {}; L.forEach(function (n) { Object.keys(n.ramos).forEach(function (id) { if (some[id]) ids[id] = 1; }); });
      return verticeDe(estado, L.map(function (n) { return n.p; }), Object.keys(ids), L[0].sistema);
    }) };
  }

  /* o que está a montante de um tubo: os aparelhos que despejam nele (a caixa de gordura não recebe bacia) */
  function montante(estado, avaliarFam, ids, R0) {
    var B = dep("BimInst", "./biminst.js"), K = dep("HidKit", "./hidkit.js"), R = R0 || (B ? B.rede(estado, avaliarFam) : { ligacoes: [], trechos: [] }), T = arr(R.trechos), visto = {}, fila = arr(ids).map(txt), aps = {}, fam = {}, ligT = {}, ligP = {};
    arr(estado && estado.familias).forEach(function (f) { fam[txt(f.id)] = f; });
    arr(R.ligacoes).forEach(function (l) { if (l.famInst != null) (ligT[txt(l.trecho)] = ligT[txt(l.trecho)] || []).push(txt(l.famInst)); else if (l.tipo === "peca") (ligP[txt(l.alvo)] = ligP[txt(l.alvo)] || []).push(l); });
    var porId = {}; T.forEach(function (t) { porId[txt(t.id)] = t; });
    function baixo(t) { return deitado(t) ? t.p2 : (t.p1.y >= t.p2.y ? t.p2 : t.p1); }
    function alto(t) { return deitado(t) ? t.p1 : (t.p1.y >= t.p2.y ? t.p1 : t.p2); }
    while (fila.length) {
      var id = fila.shift(), t = porId[id]; if (!t || visto[id]) continue; visto[id] = 1;
      arr(ligT[id]).forEach(function (f) { aps[f] = 1; });
      T.forEach(function (u) {   /* quem termina na origem dele, ou no meio dele */
        if (u === t || visto[txt(u.id)] || u.sistema !== t.sistema) return;
        var q = baixo(u); if (d3(q, alto(t)) <= GEO.no) { fila.push(txt(u.id)); return; }
        if (deitado(t)) { var e = noEixo(t, q); if (e.s > -GEO.no && e.s < e.L - GEO.no && e.lado <= GEO.no && Math.abs(e.y - q.y) <= GEO.no) fila.push(txt(u.id)); }
      });
      Object.keys(ligP).forEach(function (pc) {   /* a origem dele está numa caixa ou ralo: o que chega nela também conta */
        var L = ligP[pc]; if (!L.some(function (l) { return txt(l.trecho) === id && d3(l, alto(t)) <= GEO.no; })) return;
        L.forEach(function (l) { var u = porId[txt(l.trecho)]; if (u && !visto[txt(u.id)] && d3(l, baixo(u)) <= GEO.no) fila.push(txt(u.id)); });
      });
    }
    var tipos = {}; Object.keys(aps).forEach(function (f) { var q = fam[f], k = q && K && K.tipoDaFamilia ? K.tipoDaFamilia(q.famId, q.tipoId) : null; if (k) tipos[k] = 1; });
    return { aparelhos: Object.keys(aps), tipos: tipos, bacia: Object.keys(tipos).some(function (k) { return /bacia|mictorio|bide/.test(k); }), pia: Object.keys(tipos).some(function (k) { return /pia|lava_?louca|cozinha/.test(k); }) };
  }

  /* ==================================================================== 3) A OFICINA: uma cópia de trabalho da rede
   * Tudo que uma caixa pede é feito aqui primeiro (tubo que estica, cota que desce, caixa vizinha que aprofunda); a conta que não fecha volta a
   * foto anterior com o motivo. As ops só saem no fim. */
  function oficina(ctx, o) {
    var e = ctx.estado, ins = (e && e.instalacoes) || {}, W = { b: (o && o.base) || base(e, o), o: o || {}, T: {}, G0: {}, K: {}, F: arr(e && e.familias), mudou: {}, some: {}, kMudou: {}, novasPecas: [], novasFam: [], novosTr: [] };
    arr(ins.trechos).forEach(function (t) { if (demolido(t)) return; var c = copia(t); W.T[txt(t.id)] = c; W.G0[txt(t.id)] = { p1: P(t.p1), p2: P(t.p2) }; });
    arr(ins.pecas).forEach(function (k) { W.K[txt(k.id)] = copia(k); });
    var acess = {}; arr(ins.acessorios).forEach(function (a) { if (a && a.trecho != null) acess[txt(a.trecho)] = 1; if (a && a.novoId != null) acess[txt(a.novoId)] = 1; });
    var VOLTA = ["T", "K", "mudou", "some", "kMudou", "novasPecas", "novasFam", "novosTr"];
    W.foto = function () { var v = {}; VOLTA.forEach(function (k) { v[k] = W[k]; }); return JSON.stringify(v); };
    W.volta = function (s) { var v = JSON.parse(s); VOLTA.forEach(function (k) { W[k] = v[k]; }); };
    W.lista = function () { return Object.keys(W.T).map(function (k) { return W.T[k]; }); };
    W.temAcessorio = function (id) { return !!acess[txt(id)]; };
    W.livreId = function (raiz) {   /* id que ninguém usou: nem no modelo nem no histórico das ops */
      if (!W._usados) { W._usados = {}; var u = W._usados; (function rec(L) { arr(L).forEach(function (q) { if (!q) return; if (q.op === "lote") rec(q.ops); if (q.id != null) u[txt(q.id)] = 1; if (q.novoId != null) u[txt(q.novoId)] = 1; }); })(ctx.ops); [ins.trechos, ins.pecas, ins.acessorios, e && e.familias, e && e.caixas].forEach(function (L) { arr(L).forEach(function (q) { if (q && q.id != null) u[txt(q.id)] = 1; }); }); }
      var id = raiz, n = 1; while (W._usados[id]) id = raiz + (++n); W._usados[id] = 1; return id;
    };
    /* as caixas de inspeção/gordura/areia de agora (as do modelo e as novas) */
    W.caixas = function () {
      return W.b.caixas.filter(function (c) { return c.fonte === "familia" || W.K[c.id]; }).map(function (c) { var k = W.K[c.id]; return k ? { id: c.id, x: k.x, y: k.y, z: k.z, tipo: c.tipo, fonte: "peca", sistema: k.sistema } : c; })
        .concat(W.novasPecas.filter(function (k) { return k.peca === "caixa_inspecao"; }).map(function (k) { return { id: k.id, x: k.x, y: k.y, z: k.z, tipo: "CI", fonte: "peca", sistema: k.sistema, nova: true }; }))
        .concat(W.novasFam.map(function (f) { return { id: f.id, x: f.x, y: f.y, z: f.z, tipo: "CG", fonte: "familia", sistema: "esgoto", nova: true }; }));
    };
    W.peca = function (id) { return W.K[id] || W.novasPecas.filter(function (k) { return k.id === id; })[0] || null; };
    return W;
  }
  function caixaEm(W, p, sistema) { var m = null; W.caixas().forEach(function (c) { if (c.sistema !== sistema) return; var d = d2(c, p); if (d <= GEO.captura + EPS && (!m || d < m.d)) m = { c: c, d: d }; }); return m ? m.c : null; }

  /* o INÍCIO do tubo vai para a cota y (só desce) e o resto da rede, a jusante, acompanha o mínimo. → null (deu) ou o motivo */
  function comecaEm(W, id, y, prof) {
    var t = W.T[id]; if (!t) return "tubo " + id + " não encontrado";
    if (prof > 60) return "a rede a jusante dá a volta nela mesma";   // hid:ok trava do laço
    if (W.temAcessorio(id)) return "o tubo " + id + " tem uma peça montada nele (registro, válvula): mude a caixa de lugar ou tire a peça antes";
    W.mudou[id] = 1;
    if (!deitado(t)) { t.p1.y = r4(y); return t.p2.y < y - 0.01 ? null : "a descida " + id + " ficaria sem altura"; }   // hid:ok 1 cm de queda sobrando
    var L = d2(t.p1, t.p2), i0 = (t.p1.y - t.p2.y) / L, im = W.o.manterCaimento ? Math.max(i0, 0) : Math.min(imin(t.sistema, t.dn), Math.max(i0, 0)), lim = y - im * L;   /* o tubo que já estava abaixo do mínimo não piora, e o resto não paga por ele; na caixa posta à mão (js/hidligacaixa.js) o caimento desenhado não muda nem para gastar a sobra */
    if (t.p2.y <= lim + 5e-5) { t.p1.y = r4(y); return null; }   // hid:ok meia casa da grade
    var y0 = t.p2.y, P0 = P(t.p2), y2 = chao4(lim); t.p1.y = r4(y); t.p2.y = y2;
    var cx = caixaEm(W, t.p2, t.sistema);
    if (cx) {
      if (cx.fonte === "familia") return y0 - y2 <= GEO.boca ? null : "a caixa " + cx.id + " recebe o tubo " + cm(y0 - y2) + " cm mais baixo do que a boca dela: aprofunde a caixa ou suba o ramal";
      W.kMudou[cx.id] = 1;
      var falha = null;
      W.lista().forEach(function (u) { if (falha || u === t || u.sistema !== t.sistema || d2(u.p1, cx) > GEO.captura || d2(u.p2, cx) <= GEO.captura) return; if (u.p1.y > y2 + EPS) falha = comecaEm(W, txt(u.id), y2, prof + 1); });
      return falha;
    }
    var motivo = null, tocou = false;
    W.lista().forEach(function (u) {
      if (motivo || u === t || u.sistema !== t.sistema) return;
      if (d3(u.p1, P0) <= GEO.no) { tocou = true; if (u.p1.y > y2) motivo = comecaEm(W, txt(u.id), y2, prof + 1); return; }
      if (d3(u.p2, P0) <= GEO.no) { tocou = true; if (!W.temAcessorio(u.id)) { u.p2.y = y2; W.mudou[txt(u.id)] = 1; } return; }
      if (deitado(u)) { var e = noEixo(u, P0); if (e.s > GEO.no && e.s < e.L - GEO.no && e.lado <= GEO.no && Math.abs(e.y - y0) <= GEO.no) { tocou = true; if (y0 - y2 > GEO.meio) motivo = "o tubo chega no meio do trecho " + u.id + " e não há desnível para descer " + cm(y0 - y2) + " cm"; else t.p2.y = y0 - y2 > EPS ? y2 : y0; } }
    });
    if (motivo) return motivo;
    if (!tocou && y0 - y2 > GEO.boca && bocaFixa(W, P0, t.sistema)) return "o ponto em que o tubo " + id + " chega é fixo e não há desnível para descer " + cm(y0 - y2) + " cm";
    return null;
  }
  function bocaFixa(W, p, sistema) {
    var B = dep("BimInst", "./biminst.js"); if (W._con === undefined) { try { W._con = B.conectoresDoEstado(W.b.estado, W.aval); } catch (e) { W._con = []; } }
    return arr(W._con).some(function (c) { return c.sistema === sistema && d3(c, p) <= GEO.boca + EPS; });
  }
  /* as derivações que estavam no meio de um tubo mexido sobem ou descem com o eixo dele */
  function assentar(W) {
    var motivo = null, L = W.lista();
    Object.keys(W.mudou).forEach(function (id) {
      var t = W.T[id], g = W.G0[id]; if (motivo || !t || !g || W.some[id] || !deitado(t)) return;
      L.forEach(function (u) {
        if (u === t || motivo || W.some[txt(u.id)] || (u.sistema !== t.sistema && u.sistema !== "ventilacao")) return;
        ["p1", "p2"].forEach(function (k) {
          var q = W.G0[txt(u.id)] ? W.G0[txt(u.id)][k] : null; if (!q || motivo) return;
          var e = noEixo(g, q); if (!(e.s > GEO.no && e.s < e.L - GEO.no && e.lado <= GEO.no && Math.abs(e.y - q.y) <= GEO.no)) return;
          var n = noEixo(t, q), dy = n.y - e.y;
          if (n.s < -EPS || n.s > n.L + EPS) { motivo = "o tubo " + u.id + " sai do meio do trecho " + id + ", no pedaço que muda de lugar"; return; }
          if (Math.abs(dy) < 5e-5) return;   // hid:ok meia casa da grade
          if (W.temAcessorio(u.id)) { motivo = "o tubo " + u.id + ", ligado no trecho " + id + ", tem uma peça montada nele"; return; }
          u[k].y = r4(q.y + dy); W.mudou[txt(u.id)] = 1;
        });
      });
    });
    return motivo;
  }

  /* os tubos ligados numa caixa: { entradas, dns, desvio, cotas, dn } — o que o js/hidrede.js fichaCaixa pergunta */
  function tubosDa(W, c, sistema) {
    var r = { entradas: 0, dns: [], desvio: 0, cotas: [], dn: 0 }, ang = [];
    W.lista().forEach(function (t) {
      if (t.sistema !== sistema) return; var ent = d2(t.p2, c) <= GEO.captura + EPS, sai = d2(t.p1, c) <= GEO.captura + EPS; if (ent === sai) return;
      if (ent) r.entradas++; r.dns.push(num(t.dn, 0)); r.dn = Math.max(r.dn, num(t.dn, 0)); r.cotas.push(ent ? t.p2.y : t.p1.y);
      if (deitado(t)) ang.push(grau(Math.atan2(t.p2.z - t.p1.z, t.p2.x - t.p1.x))); else r.desvio = 90;   // hid:ok 90°: o tubo em pé não entra por boca lateral
    });
    ang.slice(1).forEach(function (a) { var g = Math.abs(a - ang[0]) % 90; r.desvio = Math.max(r.desvio, Math.min(g, 90 - g)); });   // hid:ok 90°: as bocas ficam em cruz
    return r;
  }
  /* o tipo e a profundidade da caixa pelos tubos que chegam nela agora */
  function acertarCaixa(W, k, pedido) {
    var L = tubosDa(W, k, k.sistema); if (!L.cotas.length || !W.b.HR || !W.b.HR.fichaCaixa) return null;
    var fc = W.b.HR.fichaCaixa({ tipoCaixa: pedido, cotas: L.cotas, tampaY: k.y, dn: L.dn, tubos: L, parametros: W.b.par });
    k.tipoCaixa = fc.tipoCaixa; k.prof = fc.prof; k.tampa = fc.tipoCaixa === "tigre" || fc.tipoCaixa === "pvc300" ? "pvc" : (W.b.par.tampa === "ferro" ? "ferro" : "concreto");
    return { naoTigre: fc.naoTigre, tubos: L };
  }

  /* ==================================================================== 4) A CAIXA DE INSPEÇÃO NO VÉRTICE */
  /* o tamanho da caixa em planta, do centro para fora: r = o vão (onde o tubo entra), fora = com a parede dela */
  function ehPvc(tipo) { return tipo === "tigre" || tipo === "pvc300"; }
  function meia(tipo) { return tipo === "CG" ? { r: GEO.raioGordura, fora: GEO.raioGordura } : ehPvc(tipo) ? { r: GEO.raioTigre, fora: GEO.raioTigre } : { r: GEO.raio, fora: GEO.raio + GEO.parede }; }
  function tipoDaCaixa(W, c) { if (c.tipo === "CG") return "CG"; var k = c.fonte === "peca" ? W.peca(c.id) : null; return k ? k.tipoCaixa || "alvenaria" : "alvenaria"; }
  /* o tipo que o ponto vai pedir, antes de montar: uma entrada e uma saída DN 100 em cruz = Tigre; senão a de 0,60 m (a palavra final é do acertarCaixa) */
  function tipoProvavel(W, sistema, entram, saem) {
    var ped = W.b.par.tipoCaixa || "tigre", CIg = dep("HidCI", "./hidcigeo.js"); if (sistema === "pluvial") return "alvenaria"; if (ped !== "tigre" || !CIg || !CIg.porqueNaoTigre) return ped;
    var g = entram[0] && saem[0] ? desvioDe(entram[0], saem[0]) % 90 : 0;   // hid:ok 90°: as bocas ficam em cruz
    return CIg.porqueNaoTigre({ entradas: entram.length, dns: entram.concat(saem).map(function (s) { return num(s.t.dn, 0); }), prof: 0.5, desnivel: 0, desvio: Math.min(g, 90 - g) }) ? "alvenaria" : "tigre";   // hid:ok 50 cm: a profundidade é conferida depois, com a cota de verdade
  }
  /* a caixa cabe no ponto? Longe das paredes e de outra caixa. → null ou { motivo, parede, caixa } */
  function semLugar(W, C, exceto, tipo) {
    var M = meia(tipo);
    var din = dentro(W.b, C); if (din.dentro) return { motivo: "o ponto fica dentro da edificação (" + din.motivo + "), e caixa de inspeção é da área externa", dentro: true };
    var w = W.b.paredes.map(function (q) { var L2 = Math.pow(q.p2.x - q.p1.x, 2) + Math.pow(q.p2.z - q.p1.z, 2) || 1, s = Math.max(0, Math.min(1, ((C.x - q.p1.x) * (q.p2.x - q.p1.x) + (C.z - q.p1.z) * (q.p2.z - q.p1.z)) / L2)); return { q: q, falta: q.esp / 2 + M.r + GEO.folgaParede - d2(C, { x: q.p1.x + (q.p2.x - q.p1.x) * s, z: q.p1.z + (q.p2.z - q.p1.z) * s }) }; })
      .sort(function (a, b) { return b.falta - a.falta; })[0];
    if (w && w.falta > 0.005) return { motivo: "a caixa encostaria na parede " + w.q.id + " (faltam " + cm(w.falta) + " cm de folga)", parede: w.q.id, falta: w.falta };   // hid:ok 5 mm
    var c = W.caixas().filter(function (q) { return q.id !== exceto; }).map(function (q) { var m = meia(tipoDaCaixa(W, q)); return { c: q, d: d2(q, C), min: M.fora + m.fora, minR: M.r + m.r }; }).sort(function (a, b) { return (a.d - a.min) - (b.d - b.min); })[0];
    if (c && c.d < c.min - 0.005) return { motivo: "já há a caixa " + (c.c.nome || c.c.id) + " a " + cm(c.d) + " cm", caixa: c.c, d: c.d, encosta: c.d >= c.minR - 0.005 };   // hid:ok 5 mm
    return null;
  }
  function partes(W, v) {
    var r = { entram: [], saem: [], emPe: [] };
    /* o tubo que passa direto pelo nó (a derivação no meio dele) vira dois, com a caixa entre eles */
    v.passa.forEach(function (id) {
      var t = W.T[id]; if (!t) return; var n = v.nos.map(function (q) { return noEixo(t, q); }).filter(function (e) { return e.s > GEO.no && e.s < e.L - GEO.no && e.lado <= GEO.no; })[0]; if (!n) return;
      var novo = copia(t), idN = W.livreId(id + "-cx"); novo.id = idN; novo.p1 = { x: r4(n.x), y: r4(n.y), z: r4(n.z) }; t.p2 = copia(novo.p1);
      if (novo.continua === "p1") delete novo.continua; else if (novo.continua === "ambos") novo.continua = "p2";
      if (t.continua === "p2") delete t.continua; else if (t.continua === "ambos") t.continua = "p1";
      delete novo.pecaIni; delete t.pecaFim; W.T[idN] = novo; W.novosTr.push(idN); novo._de = id; W.mudou[id] = 1; W.mudou[idN] = 1;
      r.entram.push({ t: t, k: "p2" }); r.saem.push({ t: novo, k: "p1" }); r.partiu = id;
    });
    v.pontas.forEach(function (q) { var t = W.T[q.id]; if (!t || W.some[q.id]) return; if (!deitado(t)) { r.emPe.push({ t: t, k: q.k }); return; } (q.k === "p2" ? r.entram : r.saem).push({ t: t, k: q.k }); });
    return r;
  }
  function desvioDe(ent, sai) { return Math.abs(giro(dirP(ent.t.p1, ent.t.p2), dirP(sai.t.p1, sai.t.p2))); }

  /* liga os tubos numa caixa de inspeção no ponto C: as pontas, as cotas, o caimento, a profundidade e o tipo.
     o = { entram, saem, C, id (nova) ou caixa (peça que já existe e vai para C), tipo } → { ok, caixa, avisos } ou { ok:false, motivo } */
  function ligarNaCaixa(W, q) {
    var C = { x: r4(q.C.x), z: r4(q.C.z) }, sis = q.sistema, yT = tampaEm(W.b, C), tipoPed = q.tipoCaixa || W.b.par.tipoCaixa || "tigre", avisos = [], porque = null, prov = q.tipoCaixa || tipoProvavel(W, sis, q.entram, q.saem), rB = ehPvc(prov) ? GEO.bocaTigre : GEO.raio;
    if (sis === "pluvial") tipoPed = "alvenaria";   /* N23: no pluvial enterrado a caixa da mudança de direção é a de alvenaria de 0,60 m (js/biminst.js PECAS.caixa_inspecao) */
    if (q.saem.length > 1) return { ok: false, motivo: "o esgoto sai por " + q.saem.length + " tubos (" + q.saem.map(function (s) { return s.t.id; }).join(", ") + "): a caixa tem uma saída só — confira o sentido dos tubos" };
    if (!q.entram.length) return { ok: false, motivo: "nenhum tubo chega neste ponto no sentido do escoamento" };
    /* as pontas em planta: no centro quando o eixo do tubo passa por ele; fora dele, paralelas, até onde a parede da caixa pega */
    q.entram.concat(q.saem).forEach(function (s) {
      if (porque) return; var t = s.t;
      if (W.temAcessorio(t.id)) { porque = "o tubo " + t.id + " tem uma peça montada nele (registro, válvula)"; return; }
      var L0 = d2(t.p1, t.p2), i0 = (t.p1.y - t.p2.y) / L0, e = noEixo(t, C), F = e.lado <= 0.01 ? C : { x: r4(e.x), z: r4(e.z) }, r = num(t.dn, 0) / 2000, fixo = t[outra(s.k)];   // hid:ok 1 cm: arredondamento; DN mm → raio m
      if (e.lado > 0.01 && e.lado + r > GEO.captura) { porque = "o eixo do tubo " + t.id + " passa a " + cm(e.lado) + " cm do centro da caixa"; return; }   // hid:ok 1 cm
      var u = dirP(t.p1, t.p2), anda = s.k === "p2" ? (F.x - t.p1.x) * u.x + (F.z - t.p1.z) * u.z : (t.p2.x - F.x) * u.x + (t.p2.z - F.z) * u.z;
      if (anda < rB + GEO.retaMin) { porque = "o tubo " + t.id + " ficaria com " + cm(Math.max(0, anda - rB)) + " cm fora da caixa"; return; }
      if (i0 < -EPS) { porque = "o tubo " + t.id + " sobe no sentido do escoamento: corrija o sentido dele antes"; return; }
      s.L = anda; s.i0 = i0; s.y = s.k === "p2" ? t.p1.y - i0 * anda : t.p2.y + i0 * anda; s.F = F; s.fixo = fixo;
    });
    if (porque) return { ok: false, motivo: porque };
    /* a cota de cada entrada: abaixo da tampa, no caimento que o tubo tinha */
    var sai = q.saem[0] || null, im = sai ? Math.min(imin(sis, sai.t.dn), Math.max(sai.i0, 0)) : 0, preciso = sai ? sai.t.p2.y + im * sai.L : -Infinity, teto = iMaxima();
    q.entram.forEach(function (s) {
      if (porque) return;
      var ym = W.b.HR && W.b.HR.yMaxEntrada ? W.b.HR.yMaxEntrada(W.b.par, num(s.t.dn, 0), yT, { tipoCaixa: tipoPed }) : Infinity, y = s.y;
      if (y > ym + EPS) {
        var iN = (s.t.p1.y - ym) / s.L;
        if (iN > teto + EPS) { porque = "o tubo " + s.t.id + " chega a " + cm(Math.max(0, yT - y)) + " cm do piso, e a caixa pede " + cm(yT - ym) + " cm para passar sob a tampa: rebaixe o ramal antes"; return; }
        avisos.push("o tubo " + s.t.id + " passa a ter " + f2(iN * 100) + "% de caimento para entrar abaixo da tampa"); y = ym;   // hid:ok fração → %
      } else if (y < preciso) y = Math.max(y, Math.min(preciso, ym, s.t.p1.y - Math.min(imin(sis, s.t.dn), s.i0) * s.L));   /* sobra de caimento do ramal: usa antes de mexer na rede a jusante */
      s.y = chao4(y);
    });
    if (porque) return { ok: false, motivo: porque };
    var yS = Math.min.apply(null, q.entram.map(function (s) { return s.y; }));
    if (sai) { var yCom = sai.t.p2.y + sai.i0 * sai.L; if (yS - yCom > GEO.quedaTigre) yS = chao4(yCom); }   /* sobrou queda: o degrau fica dentro da caixa e o tubo de saída guarda o caimento */
    q.entram.forEach(function (s) { s.t.p2 = { x: s.F.x, y: s.y, z: s.F.z }; tirarFim(s.t, "p2"); W.mudou[txt(s.t.id)] = 1; });
    if (sai) {
      sai.t.p1 = { x: sai.F.x, y: sai.t.p1.y, z: sai.F.z }; tirarFim(sai.t, "p1"); W.mudou[txt(sai.t.id)] = 1;
      /* o começo do tubo de saída no lugar novo, com o caimento dele; daí o comecaEm confere o mínimo e leva o resto */
      sai.t.p1.y = r4(sai.t.p2.y + sai.i0 * sai.L);
      var m = comecaEm(W, txt(sai.t.id), yS, 0); if (m) return { ok: false, motivo: m };
    }
    var k = q.caixa || { id: q.id, peca: "caixa_inspecao", sistema: sis, nova: true }; k.x = C.x; k.y = r4(yT); k.z = C.z;
    if (!q.caixa) W.novasPecas.push(k); else W.kMudou[txt(k.id)] = 2;   // hid:ok 2 = mudou de lugar
    var ac = acertarCaixa(W, k, tipoPed); if (!ac) return { ok: false, motivo: "o motor da caixa (js/hidrede.js) não está carregado" };
    if (ehPvc(prov) && !ehPvc(k.tipoCaixa)) {   /* contava com a de PVC e saiu a de 0,60 m: ela cabe ali? */
      var g2 = semLugar(W, C, k.id, k.tipoCaixa), cur = q.entram.concat(q.saem).filter(function (s) { return s.L < GEO.raio + GEO.retaMin; })[0];
      if (g2 || cur) return { ok: false, motivo: "ali a caixa tem de ser a de 0,60 m (" + ac.naoTigre + "), e " + (g2 ? g2.motivo : "o tubo " + cur.t.id + " ficaria curto demais ao lado dela") };
    }
    return { ok: true, caixa: k, naoTigre: ac.naoTigre, avisos: avisos };
  }
  function tirarFim(t, k) {   /* a ponta que entra na caixa deixa de ser espera e não leva mais a peça forçada do canto */
    if (t.continua === k) delete t.continua; else if (t.continua === "ambos") t.continua = outra(k);
    if (k === "p2") delete t.pecaFim; else delete t.pecaIni;
  }

  function noInspecao(W, v) {
    if (v.passa.some(function (id) { return W.temAcessorio(id); })) return { ok: false, motivo: "o tubo " + v.passa[0] + " tem uma peça montada nele (registro, válvula)" };
    var p = partes(W, v), yT0;
    if (p.emPe.length) return { ok: false, motivo: "um tubo em pé (" + p.emPe.map(function (s) { return s.t.id; }).join(", ") + ") desce neste ponto: a caixa vai no pé dele, do lado de fora" };
    if (!p.saem.length) return { ok: false, motivo: p.entram.length ? "o esgoto não sai deste ponto: ligue o tubo de saída antes" : "não há tubo deitado neste ponto" };
    if (!p.entram.length) return { ok: false, motivo: "nenhum tubo chega neste ponto no sentido do escoamento" };
    var princ = p.entram.slice().sort(function (a, b) { return p.saem.length ? desvioDe(b, p.saem[0]) - desvioDe(a, p.saem[0]) : 0; })[0], C = null;
    if (desvioDe(princ, p.saem[0]) >= GEO.desvioCurva) C = cruza(princ.t, p.saem[0].t);
    if (!C) { var m = v.nos.reduce(function (s, n) { return { x: s.x + n.x / v.nos.length, z: s.z + n.z / v.nos.length }; }, { x: 0, z: 0 }), e0 = noEixo(p.saem[0].t, m); C = { x: e0.x, z: e0.z }; }
    yT0 = tampaEm(W.b, C); if (!enterrado(W.b, C, princ.t.p2.y, princ.t.dn)) return { ok: false, motivo: "o tubo não está enterrado neste ponto (eixo na cota " + f2(princ.t.p2.y) + " m, piso em " + f2(yT0) + " m)" };
    v.some.forEach(function (id) { W.some[id] = 1; delete W.T[id]; });
    var tp = tipoProvavel(W, v.sistema, p.entram, p.saem), falta = semLugar(W, C, null, tp), foto = W.foto();
    if (!falta) return comNome(ligarNaCaixa(W, { entram: p.entram, saem: p.saem, C: C, sistema: v.sistema, id: idNovo(W, v, princ) }), "nova");
    if (falta.caixa) return perto(W, v, falta, C, princ, foto) || { ok: false, motivo: falta.motivo };
    if (falta.parede) {   /* encostaria na parede: a caixa anda no eixo do ramal, para fora, e o tubo de saída vai junto, paralelo, até onde a caixa seguinte aceita */
      var a = afastar(W, v, C, princ, foto, tp); if (a) return a;
    }
    return { ok: false, motivo: falta.motivo };
  }
  function comNome(r, como) { if (r.ok) r.como = como; return r; }
  function idNovo(W, v, princ) { return W.o.auto ? txt(princ.t.id) + "-ci" : W.livreId("ci90-" + txt(princ.t.id)); }
  /* os tubos do vértice de novo, na cópia de trabalho depois de voltar a foto (as referências mudaram) */
  function refazPartes(W, v) { return partes(W, { nos: v.nos, passa: [], pontas: v.pontas.concat(v.passa.map(function (id) { return { id: id, k: "p2" }; })).concat(W.novosTr.filter(function (id) { return v.passa.indexOf(W.T[id] && W.T[id]._de) >= 0; }).map(function (id) { return { id: id, k: "p1" }; })), some: [] }); }

  /* JÁ HÁ CAIXA PERTO DO CANTO: não nasce outra colada. (a) a caixa que já existe vai para o canto, se os outros tubos dela só esticam ou encurtam no
     próprio eixo; (b) senão o ramal corta o canto e entra nela a 45° (um desvio de 45° só, que fica); (c) senão, a partir de 0,60 m, a nova cabe. */
  function perto(W, v, falta, C, princ, foto) {
    var c = falta.caixa, k = c.fonte === "peca" ? W.peca(c.id) : null, r = null, p;
    if (k && !k.nova && (W.o.moverCaixa ? W.o.moverCaixa(c.id) : true)) {
      p = refazPartes(W, v); k = W.peca(c.id);
      var outros = [], serve = true;
      W.lista().forEach(function (t) { if (t.sistema !== k.sistema || !deitado(t)) return; var e2 = d2(t.p2, k) <= GEO.captura, s1 = d2(t.p1, k) <= GEO.captura; if (e2 === s1) return; if (p.saem[0] && t === p.saem[0].t) return; if (noEixo(t, C).lado + num(t.dn, 0) / 2000 > GEO.captura) serve = false; outros.push({ t: t, k: e2 ? "p2" : "p1" }); });   // hid:ok DN mm → raio m
      /* o tubo entre o canto e a caixa some; o que saía da caixa passa a sair do canto */
      var ent = p.entram.concat(outros.filter(function (s) { return s.k === "p2"; })), sai = outros.filter(function (s) { return s.k === "p1"; }), junto = p.saem[0] && d2(p.saem[0].t.p2, k) <= GEO.captura;
      if (serve && junto && sai.length <= 1 && !semLugar(W, C, c.id, tipoProvavel(W, v.sistema, ent, sai))) {
        var idM = txt(p.saem[0].t.id); W.some[idM] = 1; delete W.T[idM];
        r = ligarNaCaixa(W, { entram: ent, saem: sai, C: C, sistema: v.sistema, caixa: k, tipoCaixa: k.tipoCaixa === "alvenaria" || k.tipoCaixa === "premoldado" ? k.tipoCaixa : null });
        if (r.ok) return comNome(r, "movida");
      }
      W.volta(foto);
    }
    p = refazPartes(W, v); k = k ? W.peca(c.id) : null; princ = p.entram.filter(function (s) { return txt(s.t.id) === txt(princ.t.id); })[0];
    if (k && p.entram.length === 1 && p.saem[0] && d2(p.saem[0].t.p2, k) <= GEO.captura) {
      var u = dirP(princ.t.p1, princ.t.p2), d = d2(C, k), t = princ.t, s2 = (C.x - t.p1.x) * u.x + (C.z - t.p1.z) * u.z - d, L0 = d2(t.p1, t.p2), i = Math.max(imin(t.sistema, t.dn), (t.p1.y - t.p2.y) / L0), sd = p.saem[0].t;
      if (s2 > GEO.retaMin && !W.temAcessorio(t.id) && !W.temAcessorio(sd.id)) {
        var V = { x: r4(t.p1.x + u.x * s2), z: r4(t.p1.z + u.z * s2) }, yV = chao4(t.p1.y - i * s2), yK = Math.min(sd.p2.y, chao4(yV - i * d * Math.SQRT2));
        t.p2 = { x: V.x, y: yV, z: V.z }; tirarFim(t, "p2"); sd.p1 = { x: V.x, y: yV, z: V.z }; tirarFim(sd, "p1"); W.mudou[txt(t.id)] = 1; W.mudou[txt(sd.id)] = 1; sd.p2.y = Math.max(yK, sd.p2.y);
        var mot = comecaEm(W, txt(sd.id), yV, 0);
        if (!mot && !dentro(W.b, V).dentro) { W.kMudou[txt(k.id)] = 1; var a2 = acertarCaixa(W, k, k.tipoCaixa); return { ok: true, caixa: k, como: "entra45", naoTigre: a2 && a2.naoTigre, avisos: [] }; }
      }
      W.volta(foto);
    }
    if (falta.encosta) { p = refazPartes(W, v);   /* de alvenaria: as duas com a parede do meio em comum */ r = ligarNaCaixa(W, { entram: p.entram, saem: p.saem, C: C, sistema: v.sistema, id: idNovo(W, v, princ) }); if (r.ok) { r.avisos.push("ficou a " + cm(falta.d) + " cm da caixa " + (c.nome || c.id)); return comNome(r, "nova"); } W.volta(foto); }
    return null;
  }
  /* a caixa encostaria na parede: ela anda no eixo do ramal até caber, e o tubo de saída anda junto, paralelo */
  function afastar(W, v, C, princ, foto, tp) {
    var u = dirP(princ.t.p1, princ.t.p2), PASSO = 0.05, MAX = 0.80;   // hid:ok passo e alcance da busca do lugar (m)
    for (var e = PASSO; e <= MAX + EPS; e += PASSO) {
      var D = { x: r4(C.x + u.x * e), z: r4(C.z + u.z * e) }; if (semLugar(W, D, null, tp)) continue;
      var p = refazPartes(W, v), sd = p.saem[0].t, cx = caixaEm(W, sd.p2, sd.sistema), n = { x: r4(sd.p2.x + u.x * e), z: r4(sd.p2.z + u.z * e) };
      /* a outra ponta: numa caixa que pega o tubo fora do centro, ou livre (a saída predial); presa em outro tubo, não anda */
      var livre = !cx && !W.lista().some(function (t) { return t !== sd && t.sistema === sd.sistema && (d3(t.p1, sd.p2) <= GEO.no || d3(t.p2, sd.p2) <= GEO.no); }) && !bocaFixa(W, sd.p2, sd.sistema);
      if (cx && (cx.fonte !== "peca" || d2(n, cx) + num(sd.dn, 0) / 2000 > GEO.captura)) break;   // hid:ok DN mm → raio m
      if (!cx && !livre) break;
      if (W.temAcessorio(sd.id)) break;
      sd.p1.x = r4(sd.p1.x + u.x * e); sd.p1.z = r4(sd.p1.z + u.z * e); sd.p2.x = n.x; sd.p2.z = n.z;
      var r = ligarNaCaixa(W, { entram: p.entram, saem: p.saem, C: D, sistema: v.sistema, id: idNovo(W, v, p.entram[0]) });
      if (r.ok) { if (cx) W.kMudou[cx.id] = 1; r.avisos.push("a caixa ficou " + cm(e) + " cm além do canto, para não encostar na parede"); return comNome(r, "nova"); }
      W.volta(foto); break;
    }
    return null;
  }

  /* ==================================================================== 5) AS OUTRAS CAIXAS DO CATÁLOGO */
  /* CAIXA SIFONADA (peça do sistema, tampa no piso, tubo de qualquer lado): só dentro, com ramal de descarga até DN 50 e sem bacia */
  function noSifonada(W, v) {
    if (v.passa.some(function (id) { return W.temAcessorio(id); })) return { ok: false, motivo: "o tubo " + v.passa[0] + " tem uma peça montada nele" };
    var p = partes(W, v), B = dep("BimInst", "./biminst.js"), Pk = B && B.PECAS ? B.PECAS.caixa_sifonada : null; if (!Pk) return { ok: false, motivo: "a caixa sifonada não está no catálogo carregado" };
    if (p.saem.length !== 1) return { ok: false, motivo: p.saem.length ? "o esgoto sai por mais de um tubo" : "o esgoto não sai deste ponto: ligue o tubo de saída antes" };
    if (!p.entram.length && !p.emPe.length) return { ok: false, motivo: "nenhum tubo chega neste ponto no sentido do escoamento" };
    var princ = p.entram.slice().sort(function (a, b) { return desvioDe(b, p.saem[0]) - desvioDe(a, p.saem[0]); })[0], C = princ && desvioDe(princ, p.saem[0]) >= GEO.desvioCurva ? cruza(princ.t, p.saem[0].t) : null;
    if (!C) C = { x: v.nos[0].x, z: v.nos[0].z };
    var y0 = p.saem[0].t.p1.y, yT = pisoAcima(W, C, y0), prof = num(Pk.prof, 0); if (yT == null) return { ok: false, motivo: "não achei o piso acima deste ponto para a grelha da caixa" };
    if (yT - y0 > prof) return { ok: false, motivo: "o tubo está " + cm(yT - y0) + " cm abaixo do piso, e a caixa sifonada com prolongador chega a " + cm(prof) + " cm" };
    if (yT - y0 < 0.10) return { ok: false, motivo: "o tubo está a " + cm(yT - y0) + " cm do piso: não há altura para a caixa sifonada" };   // hid:ok 10 cm: o corpo mais baixo do catálogo
    v.some.forEach(function (id) { W.some[id] = 1; delete W.T[id]; });
    C = { x: r4(C.x), z: r4(C.z) }; var porque = null;
    p.entram.concat(p.saem).forEach(function (s) {
      var t = s.t, e = noEixo(t, C), L0 = d2(t.p1, t.p2), i0 = (t.p1.y - t.p2.y) / L0, L; if (porque) return;
      if (W.temAcessorio(t.id)) { porque = "o tubo " + t.id + " tem uma peça montada nele"; return; }
      if (e.lado > 0.01) { porque = "o eixo do tubo " + t.id + " passa a " + cm(e.lado) + " cm do centro da caixa"; return; }   // hid:ok 1 cm: a boca é radial
      L = s.k === "p2" ? e.s : e.L - e.s; if (L < num(Pk.captura, 0) + 0.05) { porque = "o tubo " + t.id + " ficaria curto demais ao lado da caixa"; return; }   // hid:ok 5 cm de tubo à vista
      if (s.k === "p2") t.p2 = { x: C.x, y: chao4(t.p1.y - i0 * L), z: C.z }; else t.p1 = { x: C.x, y: r4(t.p2.y + i0 * L), z: C.z };
      tirarFim(t, s.k); W.mudou[txt(t.id)] = 1;
    });
    if (porque) return { ok: false, motivo: porque };
    var ys = p.entram.map(function (s) { return s.t.p2.y; }), m = ys.length ? comecaEm(W, txt(p.saem[0].t.id), Math.min(p.saem[0].t.p1.y, Math.min.apply(null, ys)), 0) : null; if (m) return { ok: false, motivo: m };
    var dnS = num(p.saem[0].t.dn, 0), k = { id: W.livreId("cs-" + txt(p.saem[0].t.id)), peca: "caixa_sifonada", sistema: "esgoto", dn: dnS > 50 || p.entram.length > 2 ? "150x185x75" : "100x100x50", x: C.x, y: r4(yT), z: C.z, nova: true };   // hid:ok saída DN 50 ou 75 do catálogo (BimInst.PECAS.caixa_sifonada.dns)
    W.novasPecas.push(k); return { ok: true, caixa: k, como: "nova", avisos: [] };
  }
  /* o piso acima do tubo: o do pavimento dele (HidNivel com a cota de referência na laje mais próxima acima) */
  function pisoAcima(W, C, y) {
    var N = dep("HidNivel", "./hidnivel.js"), refs = [W.b.yRef]; arr(W.b.estado && W.b.estado.familias).forEach(function (f) { refs.push(num(f.y, 0)); });
    var cand = refs.filter(function (r) { return r > y; }).sort(function (a, b) { return a - b; })[0]; if (cand == null) return null;
    try { return N ? num(N.em(W.b.estado, C, W.b.yRef > y && Math.abs(W.b.yRef - cand) < 0.6 ? W.b.yRef : cand, W.b.par).y, cand) : cand; } catch (e) { return cand; }   // hid:ok 60 cm: a louça de parede não é o piso
  }
  /* CAIXA DE GORDURA (família do catálogo: entrada e saída EM LINHA): entra no tubo que sai do ponto, logo depois da conexão. Num canto, a curva fica
     antes dela: não há boca lateral no catálogo. O prolongador leva as bocas à cota do tubo. */
  function noGordura(W, v) {
    var p = partes(W, v); if (p.saem.length !== 1) return { ok: false, motivo: p.saem.length ? "o esgoto sai por mais de um tubo" : "o esgoto não sai deste ponto: ligue o tubo de saída antes" };
    var HF = dep("HidFamilias", "./hidfamilias.js"), Fa = dep("Familia", "./familia.js"), F = HF && HF.porId ? HF.porId("hid-caixa-gordura") : null, t = p.saem[0].t; if (!F || !W.aval) return { ok: false, motivo: "a caixa de gordura não está no catálogo carregado" };
    var tp = arr(F.tipos)[0], av = W.aval("hid-caixa-gordura", tp.id, {}), cs = arr(av && av.conectores), en = cs.filter(function (c) { return c.id === "entrada"; })[0], sa = cs.filter(function (c) { return c.id === "saida"; })[0];
    if (!en || !sa) return { ok: false, motivo: "a caixa de gordura do catálogo não tem as bocas marcadas" };
    if (W.temAcessorio(t.id)) return { ok: false, motivo: "o tubo " + t.id + " tem uma peça montada nele" };
    var dnE = num(en.dn, 0), grosso = p.entram.concat(p.saem).filter(function (s) { return s.k === "p2" ? num(s.t.dn, 0) > dnE : false; })[0]; if (dnE && grosso) return { ok: false, motivo: "o tubo " + grosso.t.id + " é DN " + grosso.t.dn + " e a boca de entrada dela é DN " + dnE };
    var u = dirP(t.p1, t.p2), L0 = d2(t.p1, t.p2), i0 = (t.p1.y - t.p2.y) / L0, vao = num(sa.x, 0) - num(en.x, 0), RETA = 0.20, meia = Math.abs(num(en.x, 0));   // hid:ok 20 cm de tubo entre a conexão e a boca (a bolsa da curva e a da caixa)
    if (i0 < -EPS) return { ok: false, motivo: "o tubo " + t.id + " sobe no sentido do escoamento: corrija o sentido dele antes" };
    if (L0 < RETA + vao + RETA) return { ok: false, motivo: "o tubo " + t.id + " tem " + f2(L0) + " m, e a caixa com as duas ligações pede " + f2(RETA + vao + RETA) + " m" };
    var C = null, s0; for (s0 = RETA + meia; s0 <= L0 - RETA - (vao - meia) + EPS; s0 += 0.05) { var q = { x: r4(t.p1.x + u.x * s0), z: r4(t.p1.z + u.z * s0) }; if (!lugarGordura(W, q)) { C = q; break; } }   // hid:ok passo de 5 cm
    if (!C) return { ok: false, motivo: lugarGordura(W, { x: t.p1.x + u.x * (RETA + meia), z: t.p1.z + u.z * (RETA + meia) }) || "não há lugar no tubo " + t.id };
    var yT = tampaEm(W.b, C), E = { x: r4(C.x - u.x * meia), z: r4(C.z - u.z * meia) }, S = { x: r4(C.x + u.x * (vao - meia)), z: r4(C.z + u.z * (vao - meia)) }, yB = r4(t.p1.y - i0 * d2(t.p1, E)), prol = r4(yT + num(en.y, 0) - yB), dS = num(en.y, 0) - num(sa.y, 0);
    if (prol < -0.005) return { ok: false, motivo: "o tubo chega a " + cm(yT - yB) + " cm do piso, e a boca da caixa fica a " + cm(-num(en.y, 0)) + " cm: rebaixe o ramal antes" };   // hid:ok 5 mm
    prol = Math.max(0, prol); var av2 = W.aval("hid-caixa-gordura", tp.id, { Prolongador: prol }), e2 = arr(av2 && av2.conectores).filter(function (c) { return c.id === "entrada"; })[0];
    if (prol > 0.005 && !(e2 && Math.abs(num(en.y, 0) - num(e2.y, 0) - prol) < 1e-3)) return { ok: false, motivo: "este modelo de caixa de gordura não tem prolongador para descer " + cm(prol) + " cm" };   // hid:ok 5 mm e 1 mm
    var idF = W.livreId("cg-" + txt(t.id)), novo = copia(t), idN = W.livreId(txt(t.id) + "-cg"); novo.id = idN; novo._de = txt(t.id); novo.p1 = { x: S.x, y: r4(yB - dS), z: S.z }; delete novo.pecaIni; if (novo.continua === "p1") delete novo.continua; else if (novo.continua === "ambos") novo.continua = "p2";
    t.p2 = { x: E.x, y: yB, z: E.z }; tirarFim(t, "p2"); W.T[idN] = novo; W.novosTr.push(idN); W.mudou[txt(t.id)] = 1; W.mudou[idN] = 1;
    var dnS = num(sa.dn, 0); if (dnS && num(novo.dn, 0) < dnS) { novo.dn = dnS; }   /* a boca de saída é DN 100: o tubo que sai dela é desse diâmetro (a prévia diz) */
    var yS = novo.p1.y; novo.p1.y = r4(novo.p2.y + Math.max(i0, imin("esgoto", novo.dn)) * d2(novo.p1, novo.p2)); var m = comecaEm(W, idN, yS, 0); if (m) return { ok: false, motivo: m };
    W.novasFam.push({ id: idF, famId: "hid-caixa-gordura", tipoId: tp.id, x: C.x, y: r4(yT), z: C.z, rotY: r4(Math.atan2(-u.z, u.x)), inst: prol > 0.005 ? { Prolongador: prol } : {} });   // hid:ok 5 mm
    return { ok: true, caixa: { id: idF, x: C.x, y: yT, z: C.z, familia: true, prolongador: prol }, como: "nova", avisos: (dnS && num(t.dn, 0) < dnS ? ["o tubo que sai dela passa a DN " + dnS + " (a boca de saída)"] : []).concat(p.entram.length && desvioDe(p.entram[0], { t: t }) >= GEO.desvioCurva ? ["as bocas dela são em linha: a curva fica antes da caixa"] : []) };
  }
  function lugarGordura(W, C) {
    var r = semLugar(W, C, null, "CG"); if (!r) return null; if (r.dentro) return r.motivo.replace("caixa de inspeção é", "caixa de gordura é");
    return r.motivo;
  }

  var TIPOS = {
    inspecao: { nome: "Caixa de inspeção", curto: "caixa de inspeção", plural: "caixas de inspeção", sistemas: { esgoto: 1 }, fazer: noInspecao },
    gordura: { nome: "Caixa de gordura", curto: "caixa de gordura", plural: "caixas de gordura", sistemas: { esgoto: 1 }, fazer: noGordura },
    sifonada: { nome: "Caixa sifonada", curto: "caixa sifonada", plural: "caixas sifonadas", sistemas: { esgoto: 1 }, fazer: noSifonada },
    areia: { nome: "Caixa de areia (pluvial)", curto: "caixa de areia", plural: "caixas de areia", sistemas: { pluvial: 1 }, fazer: noInspecao }   /* a peça é a mesma caixa de alvenaria de 0,60 m, no sistema pluvial (nota N23 do js/biminst.js) */
  };
  var ORDEM = ["inspecao", "gordura", "sifonada", "areia"];

  /* a regra do sistema que impede a caixa ali, antes de tentar montar (null = pode tentar) */
  function proibido(ctx, W, v, tipo, R) {
    var T = TIPOS[tipo], p = v.nos[0]; if (!T.sistemas[v.sistema]) return tipo === "areia" ? "a caixa de areia é da rede de água pluvial" : (v.sistema === "pluvial" ? "a rede é de água pluvial: ali vai a caixa de areia" : "não é da rede de " + v.sistema);
    var d = dentro(W.b, p), dn = v.pontas.reduce(function (m, q) { var t = W.T[q.id]; return t && q.k === "p2" ? Math.max(m, num(t.dn, 0)) : m; }, 0), M;
    if (tipo === "sifonada") {
      if (!d.dentro && W.b.temCasa) return "a caixa sifonada é do piso do cômodo, e este ponto fica fora da edificação";
      M = montante(ctx.estado, ctx.avaliarFam, v.pontas.filter(function (q) { return q.k === "p2"; }).map(function (q) { return q.id; }), R);
      if (M.bacia) return "recebe a bacia sanitária: o esgoto dela vai direto ao tubo de queda ou à caixa de inspeção";
      if (dn > 50) return "o tubo que chega é DN " + dn + ", e as entradas dela são para ramal de descarga até DN 50";   // hid:ok boca de entrada do catálogo
      return null;
    }
    if (d.dentro) return "o ponto fica dentro da edificação: " + T.curto + " é da área externa";
    if (tipo === "gordura") {
      M = montante(ctx.estado, ctx.avaliarFam, v.pontas.filter(function (q) { return q.k === "p2"; }).map(function (q) { return q.id; }).concat(v.passa), R);
      if (M.bacia) return "o ramal traz a bacia sanitária: a caixa de gordura recebe só a cozinha (NBR 8160:1999, 5.1.5.1)";
      if (M.aparelhos.length && !M.pia) return "o ramal não traz a pia da cozinha: a caixa de gordura é só para ela (NBR 8160:1999, 5.1.5.1)";
    }
    return null;
  }

  /* ==================================================================== 6) A PROPOSTA */
  function propor(ctx, vs, tipo, o) {
    o = o || {}; var T = TIPOS[tipo]; if (!T) return { ok: false, motivo: "tipo de caixa desconhecido" };
    var W = oficina(ctx, o); W.aval = ctx.avaliarFam; var B = dep("BimInst", "./biminst.js"), R = o.rede || null, caixas = [], recusas = [];
    if (!R && !o.auto) { try { R = B.rede(ctx.estado, ctx.avaliarFam); } catch (e) { R = null; } }
    arr(vs).forEach(function (v) {
      var foto = W.foto(), m = proibido(ctx, W, v, tipo, R), r = m ? { ok: false, motivo: m } : null;
      if (!r) { try { r = T.fazer(W, v); } catch (eF) { r = { ok: false, motivo: "não consegui montar a caixa (" + (eF && eF.message ? eF.message : eF) + ")" }; } }
      if (r.ok) { var ma = assentar(W); if (ma) r = { ok: false, motivo: ma }; }
      if (r.ok) caixas.push({ id: txt(r.caixa.id), como: r.como, vertice: v, avisos: arr(r.avisos), naoTigre: r.naoTigre || null });
      else { W.volta(foto); recusas.push({ vertice: v, ponto: v.nos[0], motivo: r.motivo }); }
    });
    if (!caixas.length) return { ok: false, motivo: recusas.length ? recusas[0].motivo : "nenhuma conexão da seleção pode virar caixa", recusas: recusas, caixas: [], ops: [] };
    /* as caixas que já existiam e receberam tubo mais fundo ou mudaram de lugar: tipo e profundidade de novo */
    Object.keys(W.kMudou).forEach(function (id) {
      var k = W.K[id]; if (!k || k.peca !== "caixa_inspecao") return; var p0 = num(k.prof, 0), t0 = k.tipoCaixa;
      if (acertarCaixa(W, k, t0 === "tigre" ? "tigre" : t0) && W.kMudou[id] !== 2) k.prof = Math.max(p0, k.prof);   // hid:ok 2 = mudou de lugar: a profundidade é a do ponto novo
    });
    var saida = emOps(ctx, W, o); nomear(ctx, W, saida.ops);
    return { ok: true, ops: saida.ops, caixas: caixas.map(function (c) { var k = W.peca(c.id), f = W.novasFam.filter(function (q) { return q.id === c.id; })[0]; c.peca = k ? copia(k) : null; c.familia = f ? copia(f) : null; return c; }), recusas: recusas, mudados: saida.mudados, apagados: saida.apagados, desceram: saida.desceram, texto: texto(tipo, caixas, recusas, saida) };
  }
  function texto(tipo, caixas, recusas, s) {
    var T = TIPOS[tipo], n = caixas.filter(function (c) { return c.como === "nova"; }).length, mv = caixas.filter(function (c) { return c.como === "movida"; }).length, e45 = caixas.filter(function (c) { return c.como === "entra45"; }).length, L = [];
    if (n) L.push(n + " " + (n === 1 ? T.curto + " no lugar da conexão" : T.plural + " no lugar das conexões"));
    if (mv) L.push(mv === 1 ? "a caixa que já estava perto foi para o canto" : mv + " caixas que já estavam perto foram para o canto");
    if (e45) L.push(e45 === 1 ? "o ramal passa a entrar a 45° na caixa que já estava perto" : e45 + " ramais passam a entrar a 45° nas caixas que já estavam perto");
    if (s.desceram.length) L.push("a rede depois dela desce até " + String(Math.max(1, Math.round(Math.max.apply(null, s.desceram.map(function (d) { return d.mm; }))))) + " mm para manter o caimento");
    caixas.forEach(function (c) { c.avisos.forEach(function (a) { L.push(a); }); });
    if (recusas.length) L.push((recusas.length === 1 ? "1 ponto fica como está: " : recusas.length + " pontos ficam como estão: ") + recusas[0].motivo);
    return L.join("; ");
  }
  /* a cópia de trabalho vira ops: o tubo sai da ÚLTIMA op dele (os campos da pessoa ficam), só com as pontas novas */
  function emOps(ctx, W, o) {
    var B = dep("BimInst", "./biminst.js"), ult = {}, ops = [], mudados = [], apagados = [], desceram = [];
    (function rec(L) { arr(L).forEach(function (q) { if (!q) return; if (q.op === "lote") rec(q.ops); else if (q.op === "trecho") ult[txt(q.id)] = q; else if (q.op === "acessorio" && q.novoId != null) delete ult[txt(q.novoId)]; }); })(ctx.ops);
    Object.keys(W.some).forEach(function (id) { ops.push({ op: "apagar", id: id }); apagados.push(id); });
    Object.keys(W.mudou).forEach(function (id) {
      var t = W.T[id], g = W.G0[id]; if (!t || W.some[id]) return;
      if (g && !g.inv && d3(g.p1, t.p1) < 1e-6 && d3(g.p2, t.p2) < 1e-6) return;   // hid:ok nada mudou (inv = o tubo que trocou de sentido no js/hidligacaixa.js)
      var orig = ult[t._de || id], op = orig ? copia(orig) : (B && B.opDoTrecho ? B.opDoTrecho(t) : { op: "trecho", sistema: t.sistema, material: t.material, dn: t.dn });
      op.op = "trecho"; op.id = id; op.dn = t.dn; op.p1 = { x: r4(t.p1.x), y: r4(t.p1.y), z: r4(t.p1.z) }; op.p2 = { x: r4(t.p2.x), y: r4(t.p2.y), z: r4(t.p2.z) };
      ["continua", "pecaIni", "pecaFim"].forEach(function (k) { if (t[k] != null) op[k] = t[k]; else delete op[k]; });
      if (!o.auto) MARCAS_GERADO.forEach(function (k) { delete op[k]; });
      ops.push(op); mudados.push(id);
      if (g && g.p2.y - t.p2.y > 5e-5 && d2(g.p2, t.p2) < 1e-6) desceram.push({ id: id, mm: (g.p2.y - t.p2.y) * 1000 });   // hid:ok m → mm
    });
    Object.keys(W.kMudou).forEach(function (id) {
      var k = W.K[id], a = arr(W.b.estado.instalacoes && W.b.estado.instalacoes.pecas).filter(function (q) { return txt(q.id) === id; })[0]; if (!k || !a) return;
      if (W.kMudou[id] === 2) ops.push({ op: "mover", id: id, cx: k.x, cz: k.z });   // hid:ok 2 = mudou de lugar
      var al = { op: "instAlterar", id: id }, tem = false; if (Math.abs(num(a.prof, 0) - num(k.prof, 0)) > 5e-5) { al.prof = k.prof; tem = true; } if (a.tipoCaixa !== k.tipoCaixa) { al.tipoCaixa = k.tipoCaixa; al.tampa = k.tampa; tem = true; }   // hid:ok meia casa da grade
      if (tem) ops.push(al); if (tem || W.kMudou[id] === 2) mudados.push(id);   // hid:ok 2 = mudou de lugar
    });
    W.novasPecas.forEach(function (k) {
      var q = { op: "peca", id: k.id, peca: k.peca, sistema: k.sistema, x: k.x, y: k.y, z: k.z }; if (k.dn) q.dn = k.dn; if (k.prof != null) q.prof = k.prof; if (k.tipoCaixa) q.tipoCaixa = k.tipoCaixa; if (k.tampa && k.tampa !== "pvc") q.tampa = k.tampa;
      ops.push(q);
    });
    W.novasFam.forEach(function (f) { ops.push({ op: "familia", id: f.id, famId: f.famId, tipoId: f.tipoId, x: f.x, y: f.y, z: f.z, rotY: f.rotY, inst: f.inst }); });
    return { ops: ops, mudados: mudados, apagados: apagados, desceram: desceram };
  }
  /* o nome da caixa nova: o próximo número livre do projeto (o "Numerar caixas" de sempre refaz a ordem) */
  function nomear(ctx, W, ops) {
    var maior = {}; W.b.caixas.forEach(function (c) { var m = /^(CI|CG|CP)-(\d+)/.exec(txt(c.nome)); if (m) maior[m[1]] = Math.max(maior[m[1]] || 0, Number(m[2])); });
    ops.forEach(function (q) { if (q.op !== "peca" || q.peca !== "caixa_inspecao") return; var t = q.sistema === "pluvial" ? "CP" : "CI", n = (maior[t] || 0) + 1; maior[t] = n; q.nome = t + "-" + (n < 10 ? "0" : "") + n; });   // hid:ok dois algarismos
  }

  /* o que cabe em cada opção, para o menu: { id, nome, cabe, motivo, n } — a que não cabe sai com o motivo */
  function opcoes(ctx, vs, o) {
    return ORDEM.map(function (id) {
      var T = TIPOS[id], r = arr(vs).length ? propor(ctx, vs, id, o) : { ok: false, motivo: "nenhuma conexão de esgoto ou pluvial na seleção" };
      return { id: id, nome: T.nome, cabe: !!r.ok, motivo: r.ok ? (r.recusas.length ? r.texto : null) : r.motivo, n: r.ok ? r.caixas.length : 0, proposta: r };
    });
  }

  /* ==================================================================== 7) O AVISO DO VERIFICAR */
  var FONTE = "ABNT NBR 8160:1999, 4.2.6.2";
  function achados(ctx, o) {
    return cantos(ctx.estado, o).filter(cobra).map(function (c) {
      return { canto: c, ids: c.ids, ponto: { x: c.ponto.x, y: c.y, z: c.ponto.z }, titulo: "Canto de 90° enterrado sem caixa de inspeção", fonte: FONTE,
        texto: "O esgoto DN " + c.dn + " vira " + Math.round(c.desvio) + "° na horizontal, enterrado e fora da casa (" + c.ids.join(", ") + "), só com " + (c.meio.length ? "as curvas" : "o joelho") + ".",
        porque: "Na rede enterrada a mudança de direção é feita em caixa de inspeção: sem ela não há por onde desentupir o canto." };
    });
  }
  function proporCanto(ctx, c, o) { return propor(ctx, [verticeDoCanto(ctx.estado, c)], "inspecao", o); }

  /* ==================================================================== 8) O TRAÇADO AUTOMÁTICO
   * e = { opsModelo: as ops já gravadas, ops: o plano (MUDA aqui), avaliarFam, parametros, aplicar(ops) → estado, conferir(antes, depois) → motivo ou null }
   * Só mexe no que o próprio plano (ou um traçado anterior) gerou: tubo desenhado à mão fica para o aviso do Verificar. */
  function automatico(e) {
    var r = { feitos: [], recusas: [], manuais: [] }, plano = {}, dono = {}, BE = dep("BimEdit", "./bimedit.js"), aplicar = e.aplicar || (BE ? function (ops) { return BE.aplicar(ops); } : null); if (!aplicar) return r;
    function varre(L, f) { arr(L).forEach(function (q) { if (!q) return; if (q.op === "lote") varre(q.ops, f); else f(q, L); }); }
    function indexar() { plano = {}; varre(e.ops, function (q, L) { if (q.id == null) return; if (q.op === "trecho" || q.op === "peca") plano[txt(q.id)] = { op: q, L: L }; else if (q.op === "apagar") delete plano[txt(q.id)]; }); }
    varre(e.opsModelo, function (q) { if (q.op === "trecho" && q.id != null) dono[txt(q.id)] = q; });
    indexar();
    function gerado(id) { var q = (plano[id] && plano[id].op) || dono[id]; return !!plano[id] || !!(q && (q.amb != null || q.rede != null || q.kit != null || q.predio != null)); }
    function estadoCom(ops) { return aplicar(arr(e.opsModelo).concat([{ op: "lote", id: "previa-caixa90", ops: ops }])); }
    var est = estadoCom(e.ops), o = { parametros: e.parametros, auto: true, moverCaixa: function (id) { return !!plano[id]; } }, L = cantos(est, o).filter(cobra);
    L = L.filter(function (c) { var manual = c.ids.filter(function (id) { return !gerado(id); }); if (manual.length) r.manuais.push({ canto: c, ids: manual }); return !manual.length; });
    if (!L.length) return r;
    L.forEach(function (c) {
      /* um canto de cada vez, cada um sobre o estado já corrigido: a conta de um muda o tubo do outro */
      var c1 = cantos(est, o).filter(function (q) { return q.ids.join("|") === c.ids.join("|"); })[0]; if (!c1) return;
      var ctx = { estado: est, avaliarFam: e.avaliarFam, ops: arr(e.opsModelo).concat([{ op: "lote", id: "plano", ops: e.ops }]) }, p = proporCanto(ctx, c1, o);
      if (!p.ok) { r.recusas.push({ canto: c1, motivo: p.motivo }); return; }
      /* nada que a pessoa desenhou desce junto sem ela ver */
      var alheio = p.mudados.filter(function (id) { return !gerado(id) && !plano[id] && !(est.instalacoes.pecas || []).some(function (k) { return txt(k.id) === id; }); })[0];
      if (alheio) { r.recusas.push({ canto: c1, motivo: "a caixa mudaria a cota do tubo " + alheio + ", desenhado à mão" }); return; }
      marcar(p.ops, c1);
      var est2 = estadoCom(arr(e.ops).concat(p.ops)), mot = e.conferir ? e.conferir(est, est2) : null; if (mot) { r.recusas.push({ canto: c1, motivo: mot }); return; }
      juntar(p.ops); indexar(); est = estadoCom(e.ops);
      r.feitos.push({ canto: c1, caixas: p.caixas, texto: p.texto });
    });
    return r;
    /* a caixa leva a marca do traçado que fez o canto: o da rede quando um dos tubos é dela (a rede é refeita sempre), senão o do ambiente */
    function marcar(ops, c) {
      var de = c.ids.map(function (id) { return (plano[id] && plano[id].op) || dono[id]; }).filter(Boolean), rd = de.filter(function (q) { return q.rede != null; })[0], am = de.filter(function (q) { return q.amb != null; })[0], pr = de.filter(function (q) { return q.predio != null; })[0];
      ops.forEach(function (q) { if (q.op !== "peca") return; if (rd) { q.rede = rd.rede; q.redeParte = "caixa90"; } else if (am) { q.amb = am.amb; q.ambParte = "caixa90"; } if (pr && !rd) { q.predio = pr.predio; q.predioParte = "caixa90"; } });
    }
    function juntar(ops) {
      var noModelo = {}; varre(e.opsModelo, function (q) { if (q.id != null) noModelo[txt(q.id)] = q.op !== "apagar"; });
      ops.forEach(function (q) {
        var d = plano[txt(q.id)];
        if (q.op === "trecho" && d && d.op.op === "trecho") { d.op.p1 = q.p1; d.op.p2 = q.p2; ["continua", "pecaIni", "pecaFim"].forEach(function (k) { if (q[k] != null) d.op[k] = q[k]; else delete d.op[k]; }); return; }
        if (q.op === "apagar" && d) { var i = d.L.indexOf(d.op); if (i >= 0) d.L.splice(i, 1); if (!noModelo[txt(q.id)]) return; }
        if (q.op === "instAlterar" && d && d.op.op === "peca") { if (q.prof != null) d.op.prof = q.prof; if (q.tipoCaixa) { d.op.tipoCaixa = q.tipoCaixa; if (q.tampa && q.tampa !== "pvc") d.op.tampa = q.tampa; else delete d.op.tampa; } return; }
        if (q.op === "mover" && d && d.op.op === "peca") { d.op.x = q.cx; d.op.z = q.cz; return; }
        e.ops.push(q);
      });
    }
  }

  var HidCaixa90 = { VERSAO: 1, GEO: GEO, TIPOS: TIPOS, ORDEM: ORDEM, FONTE: FONTE, cantos: cantos, cobra: cobra, vertices: vertices, verticeDoCanto: verticeDoCanto, montante: montante, opcoes: opcoes, propor: propor, proporCanto: proporCanto, achados: achados, automatico: automatico,
    _int: { base: base, oficina: oficina, ligarNaCaixa: ligarNaCaixa, comecaEm: comecaEm, assentar: assentar, acertarCaixa: acertarCaixa, tubosDa: tubosDa, semLugar: semLugar, emOps: emOps, tampaEm: tampaEm, dentro: dentro, noEixo: noEixo, cruza: cruza, deitado: deitado, verticeDe: verticeDe, caixaEm: caixaEm, bocaFixa: bocaFixa, partes: partes, tirarFim: tirarFim, imin: imin, iMaxima: iMaxima } };
  global.HidCaixa90 = HidCaixa90;
  if (typeof module !== "undefined" && module.exports) module.exports = HidCaixa90;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
