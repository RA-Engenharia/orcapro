/* =====================================================================
 * hidventprimario.js — TUBO VENTILADOR PRIMÁRIO DN 100 DA EDIFICAÇÃO TÉRREA, POR FORA (21/12/2026). Motor PURO, ES5, Node-testável.
 *
 * Decisão técnica (opção a, depois da revisão do HID-R00): em edificação térrea com bacia, o tubo ventilador DN 100 (NBR 8160 4.3.11,
 * regra es8160 ventilador_predio_terreo_dn) nasce no COLETOR/SUBCOLETOR do lado de fora (a ponta de jusante do ramal DN 100 que sai da
 * casa) e sobe ENCOSTADO À FACHADA até o terminal acima da cobertura. Antes a coluna do banheiro subia DN 100 embutida na parede de 15 cm:
 * não cabia (trecho solto, terminal desligado) e ficava a 8 cm da água fria. A coluna embutida volta ao DN da Tabela 2.
 *
 *   HidVentPrimario.propor({ estado (já com o lote do Traçar), avaliarFam, parametros? })
 *     → { ok, ops[] (trecho vertical DN 100 + terminal), texto (a posição nomeada), pendencia? }
 *
 * Garantias: afastamento livre ≥ o mínimo água × esgoto (es.afastamento ou 10 cm do parâmetro) de toda água fria; terminal na altura de
 * saída da ventilação do projeto (a mesma dos terminais dos banheiros, "prolongar acima da cobertura" segue como pendência do RT).
 * Sem ponta de coletor do lado de fora ou sem lugar livre: pendência nomeada (o validador recusa o traçado — I6).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok 4 casas do biminst
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }   // hid:ok formatação
  var GEO = { afastamentoAgua: 0.10, encostoFachada: 0.02, passoBusca: 0.15, tentativas: 200, alturaSaida: 3.50, alcanceContorno: 200, frenteVao: 2, livreOutraVent: 0.03, entreTes: 0.30 };   // hid:ok 3 cm livres de outra ventilação; 30 cm entre dois tês DN 100 (faces + bolsas); geometria de desenho (m): 10 cm livres da água/peças (o mesmo critério do auditor), 2 cm da face, passos de 15 cm, até 200 posições por subcoletor, saída a 3,50 m (GEO_AMB.alturaSaidaVentilacao), semirreta de 200 m para o contorno

  function regraDn100() {
    var NN = dep("HidNormas", "./hidnormas.js"); if (!NN || !NN.consulta) return null;
    try { var c = NN.consulta("es8160.ventilacao_regras", { parametro: "ventilador_predio_terreo_dn" }, "valor"); return c && c.ok ? num(c.valor, null) : null; } catch (e) { return null; }
  }
  function d2(a, b) { var dx = a.x - b.x, dz = a.z - b.z; return Math.sqrt(dx * dx + dz * dz); }
  /* distância 3D entre dois segmentos (amostragem fina: o vertical × o tubo de água — basta para conferir 10 cm) */
  function distSegSeg(a1, a2, b1, b2) {
    var H = dep("HidRota", "./hidrota.js");
    if (H && H._int && H._int.segSeg3) return H._int.segSeg3(a1, a2, b1, b2);
    var m = Infinity, N = 40;   // hid:ok amostras
    for (var i = 0; i <= N; i++) for (var j = 0; j <= N; j++) {
      var s = i / N, t = j / N, p = { x: a1.x + (a2.x - a1.x) * s, y: a1.y + (a2.y - a1.y) * s, z: a1.z + (a2.z - a1.z) * s }, q = { x: b1.x + (b2.x - b1.x) * t, y: b1.y + (b2.y - b1.y) * t, z: b1.z + (b2.z - b1.z) * t };
      var d = Math.sqrt((p.x - q.x) * (p.x - q.x) + (p.y - q.y) * (p.y - q.y) + (p.z - q.z) * (p.z - q.z)); if (d < m) m = d;
    }
    return m;
  }
  /* o ponto está dentro do corpo de alguma parede (planta)? */
  function dentroParede(paredes, p) {
    return paredes.some(function (w) {
      var c = w.caixa || w; if (!c || c.cx == null) return false;
      var ang = num(c.rotY, 0), ux = Math.cos(ang), uz = -Math.sin(ang), dx = p.x - c.cx, dz = p.z - c.cz, u = dx * ux + dz * uz, v = -dx * uz + dz * ux;
      return Math.abs(u) <= num(c.comprimento, 0) / 2 && Math.abs(v) <= num(c.espessura, 0) / 2;
    });
  }

  /* volume girado (o formato do BimInst.cortaVolume) a partir de uma caixa do modelo: parede, laje, viga, beiral, telhado... */
  function volCaixa(c) {
    if (!c || ![c.cx, c.cy, c.cz, c.comprimento, c.altura, c.espessura].every(function (v) { return isFinite(+v); })) return null;
    var a = num(c.rotY, 0);
    return { id: c.id, tipo: c.tipo, cx: +c.cx, cz: +c.cz, ux: Math.cos(a), uz: -Math.sin(a), hl: +c.comprimento / 2, hw: +c.espessura / 2, y0: +c.cy - +c.altura / 2, y1: +c.cy + +c.altura / 2 };   // hid:ok meias medidas
  }
  /* ⚠ FORA DO CONTORNO da edificação (revisão 21/12: "fora" era só "fora do corpo da parede" — o pé podia cair dentro de um cômodo).
     Volta 3: uma semirreta só escapando não basta (a varanda aberta de um lado, o corredor/vão entre o banheiro e a cozinha escapa pelas
     duas pontas OPOSTAS). Fora = DUAS semirretas VIZINHAS (90° entre si) escapam sem bater em parede E, havendo laje/forro, o ponto não
     está sob nenhum (o contorno da cobertura manda) */
  function foraDoContorno(volsParede, P, alcance, cortar, volsLaje) {
    var dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    var escapa = dirs.map(function (d) {
      var Q = { x: P.x + d[0] * alcance, y: P.y, z: P.z + d[1] * alcance };
      return !volsParede.some(function (v) { var w = {}; for (var k in v) w[k] = v[k]; w.y0 = -1e9; w.y1 = 1e9; return cortar(w, P, Q, 0); });   // hid:ok só a planta
    });
    var vizinhas = escapa.some(function (ok, i) { return ok && escapa[(i + 1) % 4]; });   // hid:ok 4 rumos
    if (!vizinhas) return false;
    return !arr(volsLaje).some(function (v) { var dx = P.x - v.cx, dz = P.z - v.cz; return Math.abs(dx * v.ux + dz * v.uz) <= v.hl && Math.abs(-dx * v.uz + dz * v.ux) <= v.hw; });
  }

  function propor(e) {
    e = e || {};
    var est = e.estado, BI = dep("BimInst", "./biminst.js"), INV = dep("HidTracoInv", "./hidtracoinv.js"), out = { ok: false, ops: [], texto: "", pendencia: null, avisos: [] };
    if (!est || !BI || !BI.cortaVolume || !INV) { out.pendencia = "ventilador primário: motores não carregados"; return out; }
    var dn100 = regraDn100(); if (dn100 == null) { out.pendencia = "ventilador primário: a regra do DN não foi lida no HidNormas"; return out; }
    var T = arr(est.instalacoes && est.instalacoes.trechos), TOL = BI.TOL || 0.02;   // hid:ok
    var velhos = T.filter(function (t) { return t.ventPrimario || /^vprim-/.test(String(t.id)); });
    /* os anteriores que o Traçar já tirou no começo do lote (js/hidkitui.js): só servem de lugar PREFERIDO, não há o que apagar */
    var anteriores = velhos.concat(arr(e.anteriores).filter(function (t) { return t && t.p1 && !velhos.some(function (v) { return String(v.id) === String(t.id); }); }));
    var Tsem = T.filter(function (t) { return velhos.indexOf(t) < 0; });
    /* ⚠ (revisão 21/12, item E) só conta como "já existe" o DN >= 100 LIGADO ao esgoto (o TQ prolongado, outro TVP do usuário): um DN 100 solto não ventila nada */
    if (Tsem.some(function (t) { return t.sistema === "ventilacao" && num(t.dn, 0) >= dn100 && INV.ligadoAoEsgoto(est, t); })) {
      velhos.forEach(function (t) { apagarVelho(t); });
      out.ok = true; out.jaExiste = true; return out; /* DN 100 do usuário ou o tubo de queda prolongado */
    }
    /* ⚠ 27/12/2026: a ventilação do banheiro (qualquer DN) ligada ao esgoto e acima da cobertura JÁ É o tubo ventilador da 4.3.11: nada de um segundo tubo na fachada */
    var semVelhos = {}; Object.keys(est).forEach(function (k) { semVelhos[k] = est[k]; }); semVelhos.instalacoes = { trechos: Tsem, pecas: arr(est.instalacoes && est.instalacoes.pecas) };
    var ja = INV.ventiladorTerreo ? INV.ventiladorTerreo(semVelhos) : null;
    if (ja) {
      velhos.forEach(function (t) { apagarVelho(t); });
      out.ok = true; out.jaExiste = true; out.trecho = ja.id;
      out.texto = "Ventilação da casa: o tubo DN " + ja.dn + " que sobe até " + f2(ja.topo) + " m já está ligado ao esgoto e passa da cobertura. A NBR 8160 (4.3.11) pede pelo menos um, então não foi posto outro tubo na fachada.";
      return out;
    }
    function apagarVelho(t) { out.ops.push({ op: "apagar", id: t.id }); arr(est.instalacoes && est.instalacoes.pecas).forEach(function (p) { if (String(p.id) === String(t.id) + "-terminal") out.ops.push({ op: "apagar", id: p.id }); }); }

    var vols = arr(est.caixas).map(volCaixa).filter(Boolean), volsParede = vols.filter(function (v) { return v.tipo === "parede"; });
    /* o contorno da cobertura: as lajes/forros que se apoiam nas paredes (topo da laje até a parede mais alta + meio pé-direito) — o beiral também cobre */
    var volsLaje = vols.filter(function (v) { return v.tipo === "laje"; });
    var volsFam = BI.volumesFamilias ? BI.volumesFamilias(est, e.avaliarFam) : [];
    var volsCx = volsFam.filter(function (v) { return /caixa-dagua|reservatorio/.test(String(v.famId)); });
    var pecas = arr(est.instalacoes && est.instalacoes.pecas).filter(function (p) { return !velhos.some(function (t) { return String(p.id) === String(t.id) + "-terminal"; }); });
    var es = Tsem.filter(function (t) { return t.sistema === "esgoto" && !t.vertical && num(t.dn, 0) >= dn100 && t.p1 && t.p2; });
    /* ⚠ 26/12/2026: só a ÁGUA contava — a vertical DN 100 subia por dentro da descida pluvial e do gás da fachada. Agora todo tubo que não é esgoto nem ventilação
       (o esgoto é o subcoletor em que ele nasce; a outra ventilação é conferida em teCabe) */
    var AF = Tsem.filter(function (t) { return t.p1 && t.p2 && t.sistema !== "esgoto" && t.sistema !== "ventilacao"; });
    var hSaida = num(e.parametros && e.parametros.alturaSaidaVentilacao, GEO.alturaSaida);
    var topoTerm = Math.max.apply(null, [hSaida].concat(pecas.filter(function (p) { return p.peca === "terminal_ventilacao"; }).map(function (p) { return num(p.y, 0); })));
    /* ⚠ o terminal ACIMA DA COBERTURA pela mesma regra do ventilador do TQ (js/hidambiente.js topoVentilacao: cobertura/telhado do modelo
       + es8160.terminal_ventilacao acima_cobertura_min, NBR 8160 4.3.6; sem cobertura, acima da parede/laje mais alta com pendência) */
    var HA = dep("HidAmbiente", "./hidambiente.js"), HN = dep("HidNormas", "./hidnormas.js"), tv = null;
    try {
      var NRv = { terminal: function (p, uso) { var c = HN && HN.consulta ? HN.consulta("es8160.terminal_ventilacao", { parametro: p }, "valor", uso) : null; return c && c.ok ? num(c.valor, null) : null; } };
      tv = HA && HA._int && HA._int.topoVentilacao ? HA._int.topoVentilacao(est, 0, { y: topoTerm, origem: "saída da ventilação a " + f2(topoTerm) + " m" }, NRv) : null;
    } catch (eTv) { tv = null; }
    if (tv && isFinite(tv.y) && tv.y > topoTerm) topoTerm = tv.y;
    var HRv = dep("HidRota", "./hidrota.js"), vaos = []; try { vaos = arr(HRv && HRv.obstaculosDoBim(est, e.avaliarFam).aberturas).filter(function (b) { return b && b.p1 && b.p2 && !b.hidrometro; }); } catch (eVo) { vaos = []; }
    var raio100 = dn100 / 2000, alcance = GEO.alcanceContorno;   // hid:ok DN mm → raio m

    /* ⚠ (revisão 21/12, item A) um lugar SÓ vale se: o pé está fora do corpo das paredes E fora do contorno da edificação; a vertical do pé ao
       terminal não cruza parede, laje, viga, beiral, telhado nem família; e fica a >= 10 cm livres da água, das peças e da caixa d'água.
       Devolve o motivo da primeira regra que falha (a recusa diz qual foi) */
    function avaliar(t, P) {
      var topo = { x: P.x, y: r4(topoTerm), z: P.z }, base = { x: P.x, y: r4(P.y + raio100), z: P.z };
      if (dentroParede(volsParede.map(function (v) { return { cx: v.cx, cz: v.cz, comprimento: v.hl * 2, espessura: v.hw * 2, rotY: Math.atan2(-v.uz, v.ux) }; }), P)) return { motivo: "dentro da parede" };
      if (volsParede.length && !foraDoContorno(volsParede, P, alcance, BI.cortaVolume, volsLaje)) return { motivo: "dentro do contorno da edificação" };
      var bate = vols.filter(function (v) { return BI.cortaVolume(v, base, topo, -raio100); })[0];
      if (bate) return { motivo: "a vertical cruza " + (bate.tipo || "um elemento") + " " + bate.id };
      var bateF = volsFam.filter(function (v) { return BI.cortaVolume(v, base, topo, -(raio100 + GEO.afastamentoAgua)); })[0];
      if (bateF) return { motivo: "a vertical passa a menos de " + f2(GEO.afastamentoAgua * 100) + " cm da família " + bateF.id };
      var fAF = Math.min.apply(null, [Infinity].concat(AF.map(function (a) { return distSegSeg(P, topo, a.p1, a.p2) - raio100 - num(a.dn, 20) / 2000; })));   // hid:ok DN mm → raio m
      if (fAF < GEO.afastamentoAgua) return { motivo: "a " + f2(fAF * 100) + " cm de outro tubo (água, pluvial ou gás)" };
      var fPc = Math.min.apply(null, [Infinity].concat(pecas.map(function (pc) {
        var D = BI.PECAS && BI.PECAS[pc.peca], rp = D && isFinite(+D.r) ? +D.r : num(pc.dn, 0) / 2000, q = { x: num(pc.x, 0), y: num(pc.y, 0), z: num(pc.z, 0) };   // hid:ok DN mm → raio m
        if (q.y > topo.y + GEO.afastamentoAgua || q.y < P.y - GEO.afastamentoAgua - rp) return Infinity;
        /* a caixa onde ESTE subcoletor deságua (a peça na ponta dele): o TVP pode nascer colado nela, sem invadir (é a "caixa de inspeção ou
           o coletor" da decisão do RT); as outras peças pedem os 10 cm */
        var daPonta = d2(q, t.p2) <= rp + TOL;
        if (daPonta && d2(P, t.p2) <= 3 * TOL) return Infinity;   // hid:ok 3 tolerâncias = a boca da caixa
        /* o TVP que nasce NA caixa (o pé no fim do subcoletor) */
        return d2(q, P) - raio100 - rp + (daPonta ? GEO.afastamentoAgua : 0);
      })));
      if (fPc < GEO.afastamentoAgua) return { motivo: "a " + f2(fPc * 100) + " cm de uma peça" };
      var encosto = Math.min.apply(null, [Infinity].concat(volsParede.map(function (v) { var dx = P.x - v.cx, dz = P.z - v.cz, u = Math.abs(dx * v.ux + dz * v.uz) - v.hl, w = Math.abs(-dx * v.uz + dz * v.ux) - v.hw; return Math.sqrt(Math.pow(Math.max(u, 0), 2) + Math.pow(Math.max(w, 0), 2)); })));
      /* ⚠ NA FRENTE DA JANELA OU DA PORTA (22/12/2026): o TVP subia no meio do vão, sem aviso. Lugar assim só fica se não houver outro, e aí o cartão diz (out.pendencia) */
      var fr = vaos.filter(function (b) {
        var bx = b.p2.x - b.p1.x, bz = b.p2.z - b.p1.z, Lb = Math.sqrt(bx * bx + bz * bz); if (!(Lb > 0) || b.y1 <= P.y || b.y0 >= topo.y) return false;
        var s = ((P.x - b.p1.x) * bx + (P.z - b.p1.z) * bz) / Lb, w = Math.abs((P.z - b.p1.z) * bx - (P.x - b.p1.x) * bz) / Lb;
        return s > -raio100 && s < Lb + raio100 && w <= GEO.frenteVao;
      })[0];
      return { ok: true, frente: fr ? fr.id : null, t: t, P: P, topo: topo, folga: Math.min(fAF, fPc), encosto: encosto };
    }
    function sobre(t, s) { var L = d2(t.p1, t.p2); return { x: r4(t.p1.x + (t.p2.x - t.p1.x) * s / L), z: r4(t.p1.z + (t.p2.z - t.p1.z) * s / L), y: r4(t.p1.y + (t.p2.y - t.p1.y) * s / L) }; }

    /* ⚠ (revisão 21/12, item C) Traçar de novo: o TVP anterior FICA onde está se o pé ainda cai no interior de um subcoletor DN 100 e o lugar
       continua valendo — antes ele era apagado e reproposto, e mudava de lugar a cada clique */
    var mantido = null;
    anteriores.some(function (t) {
      if (t.sistema !== "ventilacao" || !t.p1) return false;
      var sub = es.filter(function (o) { var L = d2(o.p1, o.p2); if (!(L > 0)) return false; var s = ((t.p1.x - o.p1.x) * (o.p2.x - o.p1.x) + (t.p1.z - o.p1.z) * (o.p2.z - o.p1.z)) / L; if (s <= TOL || s >= L - TOL) return false; var q = sobre(o, s); return d2(q, t.p1) <= TOL && Math.abs(q.y - t.p1.y) <= TOL; })[0];
      if (!sub) return false;
      var a = avaliar(sub, { x: t.p1.x, y: t.p1.y, z: t.p1.z }); if (!a.ok || a.frente || !teCabe(a)) return false;   /* na frente da janela: procura outro lugar (não havendo, a busca devolve o mesmo) */
      mantido = { velho: t, a: a }; return true;
    });

    /* ⚠ O TÊ TEM DE CABER ENTRE AS CONEXÕES DO SUBCOLETOR (23/12/2026): na casa completa o pé caiu a 7 cm da junção da ponta do ramal, que pede 27 cm, e as peças ficavam uma dentro
       da outra. Mesma régua do auditor (HidEncaixe.passantes). Sem o motor, não reprova ninguém. */
    var HE = dep("HidEncaixe", "./hidencaixe.js"), HGe = dep("HidGeo", "./biminstgeo.js");
    function teCabe(a) {
      if (!HE || !HE.passantes || !HGe || d2(a.P, a.t.p2) <= 3 * TOL) return true;   // hid:ok na boca da caixa não há tê
      /* outra ventilação: nem o tubo dela no caminho, nem a tomada dela encostada nesta (dois tês no mesmo ponto passavam na régua, um dentro do outro) */
      if (Tsem.some(function (o) {
        if (o.sistema !== "ventilacao" || !o.p1 || !o.p2) return false;
        if (String(o.tomada) === String(a.t.id) && Math.min(d2(o.p1, a.P), d2(o.p2, a.P)) < GEO.entreTes) return true;
        return distSegSeg(a.P, a.topo, o.p1, o.p2) < raio100 + num(o.dn, 0) / 2000 + GEO.livreOutraVent;   // hid:ok DN mm → raio m
      })) return false;
      function junto(p, o) { return [o.p1, o.p2].some(function (q) { return d2(p, q) <= TOL && Math.abs(num(p.y, 0) - num(q.y, 0)) <= TOL; }); }
      function op(o) { var n = {}; Object.keys(o).forEach(function (k) { n[k] = o[k]; }); n.op = "trecho"; return n; }
      var perto = Tsem.filter(function (o) { return o === a.t || ((o.sistema === "esgoto" || o.sistema === "ventilacao") && o.p1 && o.p2 && (junto(a.t.p1, o) || junto(a.t.p2, o) || String(o.tomada) === String(a.t.id))); }).map(op);
      perto.push({ op: "trecho", id: "vprim-teste", sistema: "ventilacao", material: "pvc_esgoto", dn: dn100, p1: a.P, p2: a.topo, tomada: a.t.id, continua: "p1" });
      var P = null; try { P = HE.passantes(perto, { BimInst: BI, HidGeo: HGe, avaliarFam: e.avaliarFam }); } catch (eP) { P = null; }
      return !P || !P.some(function (q) { return q.trecho === String(a.t.id) && Math.hypot(q.no.x - a.P.x, q.no.z - a.P.z) <= TOL && q.folga < -1e-6; });   // hid:ok tolerância numérica
    }
    var melhor = null, motivos = {}, candidatos = 0, aceitos = [];
    if (mantido) melhor = mantido.a;
    else es.forEach(function (t) {
      /* ⚠ (revisão 21/12, item A) TODAS as posições de TODOS os subcoletores DN 100 (antes: só a ponta de jusante, 8 passos, a primeira que servisse) */
      var L = d2(t.p1, t.p2); if (!(L > 0)) return;
      /* a 1ª posição é colada na caixa onde o subcoletor deságua (a peça na ponta): sem ela os passos de 15 cm a partir do eixo da caixa caíam
         dentro dela ou já dentro da casa quando a caixa encosta na fachada (o caso do test-hid-ta-projeto-real) */
      var rPonta = 0;
      pecas.forEach(function (pc) { var D = BI.PECAS && BI.PECAS[pc.peca], rp = D && isFinite(+D.r) ? +D.r : 0; if (d2({ x: num(pc.x, 0), z: num(pc.z, 0) }, t.p2) <= rp + TOL && rp > rPonta) rPonta = rp; });
      var lista = [];
      if (rPonta > 0) lista.push(L - rPonta - raio100 - GEO.encostoFachada);
      /* ⚠ sem lugar no coletor (a caixa encostada na fachada não deixa vão para o DN 100) o TVP NASCE NA CAIXA DE INSPEÇÃO: o pé no fim do
         subcoletor, dentro da caixa (decisão do RT, opção a: "nasce na caixa de inspeção ou no coletor/subcoletor do lado de fora") */
      if (rPonta > 0) lista.push(L - 2 * TOL);   /* no interior do tubo (o tê da tomada só existe no interior), na boca da caixa */
      for (var s0 = L - raio100 - GEO.encostoFachada, k = 0; s0 > raio100 && k < GEO.tentativas; s0 -= GEO.passoBusca, k++) lista.push(s0);
      lista.forEach(function (s) {
        if (!(s > raio100) || s > L) return;
        /* ⚠ a espera do cômodo que a rede EMENDOU até a caixa (esperaOriginal, js/hidrede.js emendaEspera): o pé não pode cair no pedaço original
           dela — refazendo só a rede, o "nada encosta no MEIO da espera" recusava a emenda e a rede saía com um tubo a mais (test-hid-sem-luva [4]) */
        var eo = t.esperaOriginal || (e.esperas && e.esperas[String(t.id)]);   /* o estado não guarda a marca: vem das ops (js/hidkitui.js) */
        if (eo && eo.p1 && eo.p2 && s <= Math.max(d2(t.p1, eo.p1), d2(t.p1, eo.p2)) + raio100 + TOL) return;
        candidatos++;
        var a = avaliar(t, sobre(t, s));
        if (!a.ok) { motivos[a.motivo.replace(/[\d,]+ cm/, "").replace(/ \S+$/, "")] = a.motivo; return; }
        aceitos.push(a);
      });
    });
    function escolher(lista) {
      var melhor = null;
      lista.forEach(function (a) {
        /* a melhor: a mais encostada na fachada (o tubo corre junto da parede), depois a de maior folga */
        if (melhor && !!a.frente !== !!melhor.frente) { if (!a.frente) melhor = a; return; }
        if (!melhor || a.encosto < melhor.encosto - TOL || (Math.abs(a.encosto - melhor.encosto) <= TOL && a.folga > melhor.folga)) melhor = a;
      });
      return melhor;
    }
    if (!mantido && aceitos.length) {
      /* da melhor para a pior, a primeira em que o tê cabe; nenhuma cabe → a melhor de antes, com o recado */
      var resta = aceitos.slice(), cand;
      while (!melhor && (cand = escolher(resta))) { if (teCabe(cand)) melhor = cand; else resta.splice(resta.indexOf(cand), 1); }
      if (melhor && melhor.frente) { var semVao = escolher(aceitos); if (!semVao.frente) melhor = semVao; }
      if (!melhor) melhor = escolher(aceitos);
      if (!teCabe(melhor)) melhor.aperto = true;
    }
    if (!melhor) {
      velhos.forEach(apagarVelho);
      var mv = Object.keys(motivos).map(function (k) { return motivos[k]; });
      out.pendencia = !es.length ? "ventilador primário DN " + dn100 + ": não há subcoletor DN " + dn100 + " para ligar o tubo ventilador (NBR 8160 4.3.11)"
        : "ventilador primário DN " + dn100 + ": nenhum dos " + candidatos + " lugares sobre os subcoletores serve (" + mv.slice(0, 4).join("; ") + ") — afaste a tubulação ou desenhe a linha da rede por fora";   // hid:ok até 4 motivos
      return out;
    }
    var id = mantido ? mantido.velho.id : "vprim-" + melhor.t.id;
    if (!mantido) velhos.forEach(apagarVelho);
    /* ⚠ o pé do TVP fica no MEIO do subcoletor, SEM partir o trecho: a junção é o tê de "tomada" (tomada = o subcoletor, continua = "p1"),
       que js/biminst.js reconhece no interior do esgoto deitado com a ventilação subindo. Sem a marca o pé era ponta solta — 7 suítes pegaram (21/12) */
    /* nasce NA caixa: o pé é o nó da caixa de inspeção (fim do subcoletor), não um tê no meio do tubo */
    var naCaixa = d2(melhor.P, melhor.t.p2) <= 3 * TOL;   // hid:ok 3 tolerâncias = a boca da caixa
    var mudou = !mantido || velhos.indexOf(mantido.velho) < 0 || String(mantido.velho.tomada) !== String(melhor.t.id) || Math.abs(num(mantido.velho.p2.y, 0) - melhor.topo.y) > TOL;
    if (mudou) out.ops.push({ op: "trecho", id: id, sistema: "ventilacao", material: "pvc_esgoto", dn: dn100, p1: melhor.P, p2: melhor.topo, aplicacao: "prumada", tag: "TVP", nome: "Tubo ventilador primário DN " + dn100, ventPrimario: true, vertical: true, tomada: melhor.t.id, continua: "p1" });
    /* ⚠ a MARCA do gerador (amb/rede/kit/predio) vem do subcoletor: o "Traçar de novo" apaga o que o traçado anterior gerou pela marca */
    /* ⚠ sem a marca "rede": o HidRede.gerar sozinho (refazer só a linha da rede) apagava o TVP pela marca e não o refazia (test-hid-sem-luva [4]); o Traçar
       tira o TVP anterior no começo do lote (js/hidkitui.js), então a marca da rede não é preciso */
    ["amb", "kit", "predio"].forEach(function (k) { if (melhor.t[k] != null) out.ops.forEach(function (o) { if (o.op !== "apagar") o[k] = melhor.t[k]; }); });
    var B = BI.PECAS && BI.PECAS.terminal_ventilacao, temTerm = pecas.concat(arr(est.instalacoes && est.instalacoes.pecas)).some(function (p) { return String(p.id) === id + "-terminal"; });
    if (B && arr(B.dns).indexOf(String(dn100)) >= 0 && (mudou || !temTerm)) out.ops.push({ op: "peca", id: id + "-terminal", peca: "terminal_ventilacao", sistema: "ventilacao", dn: String(dn100), x: melhor.topo.x, y: melhor.topo.y, z: melhor.topo.z, tag: "TVP", amb: melhor.t.amb, kit: melhor.t.kit, predio: melhor.t.predio });
    out.ok = true; out.mantido = !!mantido;
    out.texto = "TVP — tubo ventilador primário DN " + dn100 + " (NBR 8160 4.3.11; DN pela prática da RA): " + (mantido ? "mantido no lugar anterior, " : "") + (naCaixa ? "nasce na caixa de inspeção, na boca do subcoletor DN " + num(melhor.t.dn, dn100) + ", em (" : "nasce no subcoletor DN " + num(melhor.t.dn, dn100) + " do lado de fora em (") + f2(melhor.P.x) + "; " + f2(melhor.P.z) + "), sobe encostado à fachada até o terminal a " + f2(melhor.topo.y) + " m; " + f2(melhor.folga * 100) + " cm livres da água e das peças. " + (tv ? "Terminal a " + f2(topoTerm) + " m: " + tv.origem + "." : "Terminal na saída da ventilação; a altura acima da cobertura não foi conferida.");
    var pend = [];
    if (melhor.aperto) pend.push("TVP: o tê do tubo ventilador não cabe entre as conexões do subcoletor " + melhor.t.id + " em nenhum lugar livre — alongue o subcoletor ou afaste a caixa de inspeção");
    if (melhor.frente) pend.push("TVP: o tubo sobe na frente da janela ou porta " + melhor.frente + ", porque nenhum outro ponto do subcoletor serve — mude a saída do esgoto de lugar ou confirme");
    if (!tv) pend.push("TVP: não consegui conferir a altura do terminal acima da cobertura (NBR 8160 4.3.6) — confira à mão");
    else if (tv.pend) pend.push("TVP: " + tv.pend.motivo);
    /* o terminal abaixo do topo da caixa d'água: pendência NOMEADA (o RT decide subir o tubo ou afastar) */
    volsCx.forEach(function (v) { if (melhor.topo.y < v.y1 - TOL) pend.push("TVP: o terminal (" + f2(melhor.topo.y) + " m) fica abaixo do topo da caixa d'água " + v.id + " (" + f2(v.y1) + " m) — suba o terminal acima dela ou confirme o afastamento"); });
    out.pendencia = pend.length ? pend.join(" · ") : null;
    out.trecho = id; out.posicao = { x: melhor.P.x, z: melhor.P.z };
    return out;
  }

  /* 22/12/2026 (revisão, ALTO): o religar do cômodo (HidAmbiente.ligar — nível automático, ações da prévia, Equipar) apaga tudo o que tem a marca
     do cômodo, inclusive o TVP (amb/ambParte "ventilacao_primaria", posta para o Alinhar não deixar ponta solta) — e não o refazia: o modelo
     ficava sem o DN 100 sem passar pelo validador. refazer(): se as ops novas apagam um TVP vivo, propõe de novo no estado depois delas, com a
     mesma marca do subcoletor. e = { ops (o modelo antes), novas (as ops do religar), avaliarFam, parametros } → { ops, texto, pendencia } */
  function refazer(e) {
    var K = dep("HidKit", "./hidkit.js"), BE = dep("BimEdit", "./bimedit.js"), out = { ops: [], texto: null, pendencia: null };
    if (!K || !BE || !e) return out;
    var antes = K.achatar(arr(e.ops)), novas = K.achatar(arr(e.novas)), vivos = {}, apagouTvp = false;
    antes.forEach(function (o) { if (!o || o.id == null) return; if (o.op === "apagar") delete vivos[String(o.id)]; else if (o.ambParte === "ventilacao_primaria") vivos[String(o.id)] = 1; });
    novas.forEach(function (o) { if (o && o.op === "apagar" && vivos[String(o.id)]) apagouTvp = true; });
    if (!apagouTvp) return out;
    var todas = arr(e.ops).concat([{ op: "lote", id: "previa-religar-vp", ops: arr(e.novas) }]), lista = K.achatar(todas), esperas = {}, porId = {};
    lista.forEach(function (o) { if (o && o.op === "trecho" && o.id != null) { porId[String(o.id)] = o; if (o.esperaOriginal) esperas[String(o.id)] = o.esperaOriginal; else delete esperas[String(o.id)]; } });
    var r = propor({ estado: BE.aplicar(todas), avaliarFam: e.avaliarFam, parametros: e.parametros || {}, esperas: esperas });
    if (r.ok) {
      var tr = r.ops.filter(function (x) { return x.op === "trecho" && x.id === r.trecho; })[0], base = tr && tr.tomada != null ? porId[String(tr.tomada)] : null;
      r.ops.forEach(function (o) { if (base && base.amb != null && o.op !== "apagar") { o.amb = base.amb; o.ambParte = "ventilacao_primaria"; } });
    }
    out.ops = arr(r.ops); out.texto = r.texto || null; out.pendencia = r.pendencia || null;
    return out;
  }
  var HidVentPrimario = { propor: propor, refazer: refazer, GEO: GEO, _int: { dentroParede: dentroParede, distSegSeg: distSegSeg, foraDoContorno: foraDoContorno, volCaixa: volCaixa } };
  global.HidVentPrimario = HidVentPrimario;
  if (typeof module !== "undefined" && module.exports) module.exports = HidVentPrimario;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
