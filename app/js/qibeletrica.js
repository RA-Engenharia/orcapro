/* QibEletrica — do projeto de FIAÇÃO do QiBuilder (Fiação.QIB, lido pelo
 * QibLeitor) para um modelo neutro do OrçaPRO, e dele para:
 *   - as ops do BIM (pontos, caixas, eletrodutos, eletrocalhas, quadros);
 *   - o quadro de cargas e o memorial de cálculo do projeto importado.
 *
 * ⚠ POR QUE O IMPORTADO NÃO PASSA PELO EleCircuitos
 * O motor de circuitos do OrçaPRO é de residência por ambiente: dá 100/600 VA
 * a toda tomada pela regra da norma e trabalha com UM quadro. O projeto do
 * QiBuilder traz a potência REAL de cada ponto (estufa 6 kW, capela 5 kW) e
 * vários quadros. Passar pelo motor apagaria o projeto que o cliente já fez.
 * Aqui o dimensionamento do QiBuilder é a fonte; o OrçaPRO CONFERE (Ib, Ib ≤ In,
 * seção mínima, fases) e diz o que não conseguiu conferir.
 *
 * Como o modelo foi entendido (conferido contra a tabela "Quadro de Cargas"
 * que o próprio arquivo guarda desenhada — 32 circuitos, potências, fases,
 * seções e disjuntores batendo):
 *   - TConexaoEletrica = caixa/ponto/quadro na planta. posicaoUsuario em cm.
 *     dadosConexao → TDadosConexaoCaixa (pontos) ou TDadosConexaoQuadro.
 *   - TPontoRede → relacaoCircuito (circuitoTerminal OU comando → circuito).
 *   - A potência mora na PEÇA: TPeca.calculoPeca (TDadosEletricos).pontos →
 *     TPontoEletrico {potencia W, fatorPotencia, quantidade, tipoPonto}.
 *     ⚠ Só conta carga o ponto cujo TTipoPontoEletrico tem luz ou força: o
 *     interruptor traz "100 W" no catálogo e somava 1 kW a mais por circuito.
 *   - TCircuitoEletrico: numero, descricao, fase (bits R=1 S=2 T=4),
 *     tipoEsquema (0 F+N, 1 F+F, 2 2F+N, 3 3F+N; +T se requerAterramento),
 *     atualizadorSecao.secao → TSecaoCondutorEletrica.secaoFio (índice da
 *     série 0,5 … 300 mm²), pecaProtecao → TPeca "10 A - 3 kA - C".
 *   - TConduto = eletroduto/eletrocalha, inicio/fim = TConexaoEletrica,
 *     pontosIntermediarios → TPontoIntermediario.posicao.
 */
(function (global) {
  "use strict";

  /* série do índice secaoFio. Conferida em 6 pontos contra a tabela desenhada:
   * 3→1,5  4→2,5  5→4  6→6  11→50  (e 9→25 no circuito de 50 A). */
  var SECOES = [0.5, 0.75, 1, 1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500];
  var ESQUEMAS = { 0: "F+N", 1: "F+F", 2: "2F+N", 3: "3F+N", 4: "2F", 5: "3F" };
  var CLASSES = ["TConexaoEletrica", "TDadosConexaoCaixa", "TDadosConexaoQuadro", "TPontoRede", "TRelacaoCircuitoEletrico",
    "TComando", "TCircuitoEletrico", "TCircuitoEletricoAlimentacao", "TAtualizadorSecao", "TSecaoCondutorEletrica",
    "TPeca", "TGrupoPecas", "TClassePecas", "TDadosEletricos", "TPontoEletrico", "TTipoPontoEletrico", "TSubTipoPontoComando",
    "TSubTipoPontoAssociado", "TElementPoint", "Point3D", "TConduto", "TPontoIntermediario", "TCroquiFiacao", "TPavimento",
    "TDesenhoCroqui", "TTensaoSaidaCA", "TDadosDimensionadosCircuitoEletrico", "TIDRCircuitoEletrico", "TGerenciadorCircuitos",
    "TSubRede", "TDadosPecaConexao", "TCadText", "TFamiliaCondutoresEletrica"];

  function num(x, d) { var n = +x; return isFinite(n) ? n : (d == null ? 0 : d); }
  function r1(x) { return Math.round(x * 10) / 10; }
  function r2(x) { return Math.round(x * 100) / 100; }
  function txt(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }

  function fasesTxt(bits) {
    var s = [];
    if (bits & 1) s.push("R"); if (bits & 2) s.push("S"); if (bits & 4) s.push("T");
    return s.join("+");
  }
  /* "10 A  - 3 kA - C" / "250 A - 18 kA" / "32 A - 4,5 kA - B" */
  function lerDisjuntor(nome, familia) {
    var s = txt(nome), m = /([\d.,]+)\s*A\b/i.exec(s), k = /([\d.,]+)\s*kA/i.exec(s), c = /-\s*([BCDK])\s*$/i.exec(s);
    /* tipo: só "disjuntor" quando o nome diz; a conferência I2 ≤ 1,45·Iz depende disso (fusível tem outro I2) */
    /* o nome da peça é só "16 A - 3 kA - C"; quem diz o que é o dispositivo é a família ("Disjuntor unipolar termomagnético - DIN") */
    var qual = s + " " + txt(familia), tipo = /fus[ií]vel/i.test(qual) ? "fusivel" : (/disjuntor/i.test(qual) ? "disjuntor" : "");
    return { nome: s, In: m ? num(m[1].replace(",", ".")) : 0, icc_kA: k ? num(k[1].replace(",", ".")) : 0, curva: c ? c[1].toUpperCase() : "", tipo: tipo };
  }
  /* ⚠ A POLEGADA NÃO VIRA O MESMO DN EM TODO MATERIAL (17/12/2026). Na SINAPI o eletroduto de AÇO de 3/4" é "DN 20",
     e o de PVC (roscável, soldável, corrugado) de 3/4" é "DN 25 MM (3/4")" — o DN do PVC é o diâmetro externo em mm.
     Antes uma tabela só (a do aço) servia aos dois: todo PVC importado saía UM diâmetro abaixo (1" virava DN 25) e o
     orçamento puxava a composição do tubo menor. Tabelas conferidas na SINAPI 06/2026 (data/sinapi-MG-analitico.json). */
  var POL_DN = { "1/2": 15, "3/4": 20, "1": 25, "1.1/4": 32, "1 1/4": 32, "1.1/2": 40, "1 1/2": 40, "2": 50, "2.1/2": 65, "2 1/2": 65, "3": 80, "4": 100, "5": 125, "6": 150 };
  var POL_PVC = { "1/2": 20, "3/4": 25, "1": 32, "1.1/4": 40, "1 1/4": 40, "1.1/2": 50, "1 1/2": 50, "2": 60, "2.1/2": 75, "2 1/2": 75, "3": 85, "4": 110 };
  /* pvc = true para eletroduto de PVC (rígido ou flexível); aço e PEAD ficam na tabela de aço/nominal */
  function dnDe(nome, pvc) {
    var s = txt(nome).replace(/"/g, "").replace(/''/g, "");
    if (pvc && POL_PVC[s] != null) return POL_PVC[s];
    if (POL_DN[s] != null) return POL_DN[s];
    var mm = /(\d+)\s*mm/i.exec(s); return mm ? +mm[1] : 0;
  }
  function ehPvc(material, familia) { var t = txt(material) + " " + txt(familia); return /pvc/i.test(t) && !/met[aá]lic|galvan|pead/i.test(t); }
  function larguraAltura(nome) {
    var m = /(\d+)\s*x\s*(\d+)\s*mm/i.exec(txt(nome));
    return m ? { larg: +m[1], alt: +m[2] } : null;
  }

  /* extrair(lido) — lido = QibLeitor.ler(bytes, {so: QibEletrica.CLASSES}) */
  function extrair(lido) {
    var O = lido.objs, avisos = [];
    function o(id) { return id ? O[id] || null : null; }
    function lista(c) { var out = [], k; for (k in O) if (O[k]._c === c) out.push(O[k]); return out; }
    function caminhoPeca(id) {
      var p = o(id), nomes = [];
      while (p && (p._c === "TPeca" || p._c === "TGrupoPecas" || p._c === "TClassePecas")) { nomes.unshift(txt(p.nome)); p = o(p.parent); }
      return nomes;
    }
    function pt(id) { var p = o(id); return p ? { x: num(p.x) / 100, y: num(p.y) / 100, z: num(p.z) / 100 } : null; }

    /* pavimentos: TCroquiFiacao (um por pavimento) → nome pelo TDesenhoCroqui do mesmo TPavimento */
    var croquis = lista("TCroquiFiacao"), desenhos = lista("TDesenhoCroqui"), pavPorCroqui = {}, pavimentos = [];
    var pavIds = croquis.map(function (c) { return c.pavimento; }).sort(function (a, b) { return a - b; });
    croquis.forEach(function (c) {
      /* ⚠ o desenho do croqui não aponta para o pavimento: os dois nascem na mesma ordem (id 1, 2, 3 ↔ 1º, 2º, 3º desenho) */
      var ord = pavIds.indexOf(c.pavimento), ds = desenhos.slice().sort(function (a, b) { return a._id - b._id; }), d = ds[ord];
      var pav = { id: "pav" + (o(c.pavimento) ? o(c.pavimento).id : ord + 1), nome: d ? txt(d.floor) : "Pavimento " + (ord + 1) };
      pavPorCroqui[c._id] = pav; pavimentos.push(pav);
    });

    var comandos = {}; lista("TComando").forEach(function (c) { comandos[c._id] = c; });
    var tensoes = {};
    function tensao(id) { var t = o(id); return t ? { linha: num(t.tensaoLinha), fase: num(t.tensaoFase) } : { linha: 0, fase: 0 }; }

    /* circuitos terminais e alimentadores */
    var circuitos = [], circPor = {};
    lista("TCircuitoEletrico").forEach(function (c) {
      var at = o(c.atualizadorSecao), sec = at && o(at.secao), dim = o(c.dadosDimensionadosCircuitoEletrico);
      var esq = ESQUEMAS[c.tipoEsquema] || ("esquema " + c.tipoEsquema), T = tensao(c.tensao);
      var pp = o(c.pecaProtecao), dj = lerDisjuntor(pp ? pp.nome : "", pp && o(pp.parent) ? o(pp.parent).nome : "");
      var monof = esq === "F+N";
      var cc = {
        qid: c._id, numero: num(c.numero), descricao: txt(c.descricao), utilizacao: txt(c.utilizacao),
        fasesBits: num(c.fase), fases: fasesTxt(num(c.fase)), nFases: (num(c.fase) & 1 ? 1 : 0) + (num(c.fase) & 2 ? 1 : 0) + (num(c.fase) & 4 ? 1 : 0),
        esquema: esq + (num(c.requerAterramento) ? "+T" : ""), tensaoV: monof ? T.fase : T.linha, tensaoFase: T.fase, tensaoLinha: T.linha,
        secaoMm2: sec && sec.secaoFio != null ? SECOES[sec.secaoFio] || null : null,
        disjuntor: dj, reserva: !!c.eHCircuitoReserva, potenciaReservaW: num(c.potenciaCircuitoReserva),
        metodoQiBuilder: num(c.metodoInstalacao), condutoresPorFase: num(c.condutoresPorFase, 1),
        /* comprimento do circuito (m) que o QiBuilder usa no curto-circuito; conferido pela própria queda de tensão do arquivo
           (QD2: 50 mm², 22,87 m, ΔV 0,77 % → I ≈ 92 A, coerente com a carga). Ausente/0 = não lido (impedância do trecho desprezada). */
        comprimentoCcM: c.comprimentoInterrupcaoCurtoCircuito != null && isFinite(+c.comprimentoInterrupcaoCurtoCircuito) && +c.comprimentoInterrupcaoCurtoCircuito > 0 ? Math.round(+c.comprimentoInterrupcaoCurtoCircuito * 100) / 100 : null,
        quedaParcialPct: dim ? r2(num(dim.quedaTensaoParcial)) : null, fca: dim && dim.fatorAgrupamento != null && dim.fatorAgrupamento !== "" && isFinite(+dim.fatorAgrupamento) ? +dim.fatorAgrupamento : null,   /* ⚠ sem o dado não vira 1: FCA não lido = capacidade não conferida */
        idTipoCarga: num(c.idTipoCarga), w: 0, va: 0, pontos: [], porPotencia: {}, quadro: null, alimentador: false
      };
      if (cc.secaoMm2 == null) avisos.push("Circuito " + cc.numero + " (" + cc.descricao + "): seção do condutor não encontrada no arquivo.");
      circuitos.push(cc); circPor[c._id] = cc;
    });

    /* quadros: TDadosConexaoQuadro (QD, QM, AL…) */
    var quadros = [], quadroPorDados = {};
    lista("TDadosConexaoQuadro").forEach(function (q) {
      var Q = { qid: q._id, nome: txt(q.prefixo) + num(q.numero), circuitos: [], alimentadorQid: q.circuitoAlimentacao || 0, alimenta: [], posicao: null, pavimento: null, peca: "" };
      (q.circuitosTerminal || []).forEach(function (id) { if (circPor[id]) { circPor[id].quadro = Q.nome; Q.circuitos.push(circPor[id]); } });
      Q._alimSaidas = q.circuitosAlimentacao || [];
      quadros.push(Q); quadroPorDados[q._id] = Q;
    });
    /* o alimentador de um quadro é o circuito terminal do TCircuitoEletricoAlimentacao */
    var alimPor = {};
    lista("TCircuitoEletricoAlimentacao").forEach(function (a) { alimPor[a._id] = a; });
    quadros.forEach(function (Q) {
      var a = alimPor[Q.alimentadorQid], c = a && circPor[a.circuitoTerminal];
      if (c) { c.alimentador = true; c.quadroAlimentado = Q.nome; Q.alimentador = c; }
    });
    quadros.forEach(function (Q) {
      Q._alimSaidas.forEach(function (aid) {
        quadros.forEach(function (Q2) { if (Q2.alimentadorQid === aid) { Q.alimenta.push(Q2.nome); Q2.alimentadoPor = Q.nome; } });
      });
      delete Q._alimSaidas;
    });

    /* ⚠ PARA ONDE O PONTO OLHA (17/12/2026). O "anguloPlanoXY" vem 0 em todos os pontos do QiBuilder: lido como rotação, toda
       caixa, tomada e interruptor entrava virado para o mesmo lado (o Rogério viu "as caixinhas tudo ao contrário"). Quem guarda
       o lado é o PONTO DIRETOR: a direção posição → diretor, na planta, é a normal da parede para dentro do ambiente — conferido
       contra o IFC que o próprio QiBuilder exporta (eixo X do sólido da caixa): igual em 137 de 155 caixas, 4 opostas, 14 de
       teto (diretor sem afastamento na planta). No BIM a frente da peça é o +Z local girado por rotY = atan2(dx, dz) (mesma
       conta de js/eleauto.js); a planta do QiBuilder vira a cena com z = −y. Diretor colado no ponto (< 1 cm) → 0. */
    function rotDoDiretor(p, d) {
      if (!p || !d) return 0;
      var dx = d.x - p.x, dz = -(d.y - p.y);
      return Math.sqrt(dx * dx + dz * dz) < 0.01 ? 0 : Math.round(Math.atan2(dx, dz) * 10000) / 10000;
    }
    /* pontos e caixas */
    var pontos = [], caixas = [], ptPorCx = {};
    lista("TConexaoEletrica").forEach(function (cx) {
      var pos = pt(cx.posicaoUsuario), cam = caminhoPeca(cx.peca), peca = o(cx.peca), dc = o(cx.dadosConexao);
      var pav = pavPorCroqui[cx.croqui] || pavimentos[0] || { id: "pav1", nome: "Pavimento" };
      var dp = peca && o(peca.dadosPeca);
      var base = { qid: cx._id, x: pos ? pos.x : 0, y: pos ? pos.y : 0, z: pos ? pos.z : 0, pav: pav.id, peca: cam.join(" / "), pecaNome: cam[cam.length - 1] || "",
        grupo: cam[cam.length - 2] || "", descricao: txt(dp && dp.descricao), rot: rotDoDiretor(pos, pt(cx.pontoDiretor)) };
      if (dc && dc._c === "TDadosConexaoQuadro") {
        var Q = quadroPorDados[dc._id];
        if (Q) { Q.posicao = { x: base.x, y: base.y, z: base.z }; Q.pavimento = pav.id; Q.peca = base.peca; Q.cxQid = cx._id; }
        return;
      }
      if (!dc || dc._c !== "TDadosConexaoCaixa") { base.tipo = /eletrocalha/i.test(base.peca) ? "acessorio_eletrocalha" : "caixa"; caixas.push(base); return; }
      var calc = peca && o(peca.calculoPeca);
      var pes = calc && calc._c === "TDadosEletricos" ? (calc.pontos || []).map(o).filter(Boolean) : [];
      var algum = false;
      function peDe(pr) {
        var st = o(pr.subTipoPonto), pe = null;
        pes.forEach(function (e) { if (st && e.tipoPonto === st.parent) pe = e; });
        if (!pe && pes.length === 1) pe = pes[0];
        return pe;
      }
      /* ⚠ A CARGA É DA PEÇA, NÃO DO PONTO DE REDE. A tomada dupla "2P+T (2)" e a
       * fita de LED têm DOIS pontos de rede apontando para o MESMO registro de
       * carga (100 W × quantidade 2; 7 W × 1). Somar por ponto dobrava: o
       * circuito 39 do projeto de referência dava 2.000 W contra 1.800 W do
       * QiBuilder. Aqui a carga do registro (potência × quantidade) entra uma vez
       * e é repartida entre os pontos que o usam. */
      var usoPe = {};
      (dc.pontos || []).forEach(function (pid) { var pr = o(pid), pe = pr && peDe(pr); if (pe) usoPe[pe._id] = (usoPe[pe._id] || 0) + 1; });
      (dc.pontos || []).forEach(function (pid, k) {
        var pr = o(pid); if (!pr) return;
        var rel = o(pr.relacaoCircuito), cid = rel ? rel.circuitoTerminal : 0, cmd = rel && rel.comando ? comandos[rel.comando] : null;
        if (!cid && cmd) cid = cmd.circuito;
        var st = o(pr.subTipoPonto), tp = st ? o(st.parent) : null, pe = peDe(pr);
        var luz = !!(tp && tp.luz), forca = !!(tp && tp.forca);
        var kind = tp && tp.disjuntor ? "protecao" : (luz ? "luz" : (forca ? "tomada" : (st ? "comando" : "outro")));
        var qtd = pe ? Math.max(1, num(pe.quantidade, 1)) / (usoPe[pe._id] || 1) : 1, w = pe && (luz || forca) ? num(pe.potencia) * qtd : 0;
        var fp = pe && num(pe.fatorPotencia) > 0 ? num(pe.fatorPotencia) : 1, va = w / fp;
        var P = {}; for (var kk in base) P[kk] = base[kk];
        P.id = "qib-" + cx._id + (k ? "-" + k : ""); P.cx = cx._id; P.kind = kind; P.subtipo = st ? txt(st.nome) : "";
        P.w = r1(w); P.va = r1(va); P.fp = fp; P.circuitoQid = cid || 0; P.comando = cmd ? txt(cmd.prefixo) + num(cmd.numero) : "";
        var C = circPor[cid];
        if (C) { C.w += w; C.va += va; C.pontos.push(P.id); if (w > 0) C.porPotencia[r1(num(pe.potencia))] = (C.porPotencia[r1(num(pe.potencia))] || 0) + qtd; P.circuito = C.numero; P.quadro = C.quadro; }
        pontos.push(P); algum = true;
      });
      ptPorCx[cx._id] = algum;
      if (!algum) { base.tipo = "caixa"; caixas.push(base); }
    });
    circuitos.forEach(function (c) {
      c.w = r1(c.w); c.va = r1(c.va);
      if (c.reserva && !c.w) { c.w = c.potenciaReservaW; c.va = c.potenciaReservaW; }
    });

    /* eletrodutos e eletrocalhas */
    var condutos = [];
    lista("TConduto").forEach(function (t) {
      var a = o(t.inicio), b = o(t.fim), cam = caminhoPeca(t.peca), nome = cam[cam.length - 1] || "";
      var pa = a ? pt(a.posicaoUsuario) : null, pb = b ? pt(b.posicaoUsuario) : null;
      if (!pa || !pb) { avisos.push("Conduto " + txt(t.identificacao) + " sem as duas pontas: não importado."); return; }
      var meio = (t.pontosIntermediarios || []).map(function (id) { var pi = o(id); return pi ? pt(pi.posicao) : null; }).filter(Boolean);
      var cal = /eletrocalha/i.test(cam.join(" ")), la = larguraAltura(nome);
      condutos.push({ qid: t._id, ident: txt(t.prefixoConduto) + (t.numeroConduto || ""), tipo: cal ? "eletrocalha" : "eletroduto",
        familia: cam[1] || "", material: cam[0] || "", nome: nome, dn: cal ? 0 : dnDe(nome, ehPvc(cam[0], cam[1])), larg: la ? la.larg : 0, alt: la ? la.alt : 0,
        pontos: caminhoConduto([pa].concat(meio, [pb]), num(t.posicaoVertical), num(t.elevacao) / 100), pav: (pavPorCroqui[t.croqui] || {}).id || "pav1",
        posicaoVertical: num(t.posicaoVertical), elevacao: num(t.elevacao) / 100, de: t.inicio || null, para: t.fim || null });
    });

    quadros.forEach(function (Q) {
      if (!Q.posicao) avisos.push("Quadro " + Q.nome + " sem posição na planta (está só no diagrama).");
    });
    return { origem: "QiBuilder", pavimentos: pavimentos, quadros: quadros, circuitos: circuitos, pontos: pontos, caixas: caixas, condutos: condutos, avisos: avisos };
  }

  /* CAMINHO 3D DO CONDUTO (17/12/2026, conferido contra o IFC que o próprio QiBuilder exporta do mesmo projeto).
   * ⚠ O TConduto NÃO é uma reta entre as duas caixas. Ele traz posicaoVertical + elevacao (cm acima do piso do pavimento):
   *   posicaoVertical 1 ou 3 com elevação > 0 = o trecho CORRE NA ELEVAÇÃO (no teto, a 2,95 m) e DESCE NA VERTICAL até cada
   *   caixa que esteja em outra altura (a tomada a 1,00 m sobe reto pela parede até o teto e só então anda na horizontal);
   *   posicaoVertical 5 = NO PISO (enterrado): corre na elevação, mesmo 0, e sobe na vertical até o quadro (o ramal de entrada
   *   subterrâneo do projeto conferido: IFC no piso, qib antigo a 1,20 m);
   *   posicaoVertical 0 = reta entre as pontas (o que o IFC mostra em 108 de 126 condutos desse tipo; os outros 18 são retos
   *   e verticais, iguais nas duas leituras).
   * Roteiro do defeito: o importador ligava a tomada a 1,00 m direto ao ponto do teto a 2,95 m por uma DIAGONAL atravessando a
   * parede — 10 condutos com a ponta do teto 13 a 47 cm fora do lugar e 10 descidas de luminária que não apareciam (o conduto ia
   * reto pela altura do teto e o QiBuilder o desenha descendo até 0,40 m). Medido por tools/qib-conferir-ifc.js.
   * Pontas sem afastamento (< 1 cm) não geram trecho de comprimento zero. */
  function caminhoConduto(pts, pv, elev) {
    if (!(((pv === 1 || pv === 3) && elev > 0) || (pv === 5 && elev >= 0)) || pts.length < 2) return pts;
    var a = pts[0], b = pts[pts.length - 1], out = [a];
    function poe(p) { var u = out[out.length - 1]; if (Math.abs(u.x - p.x) + Math.abs(u.y - p.y) + Math.abs(u.z - p.z) > 0.01) out.push(p); }
    poe({ x: a.x, y: a.y, z: elev });
    pts.slice(1, -1).forEach(function (m) { poe({ x: m.x, y: m.y, z: elev }); });
    poe({ x: b.x, y: b.y, z: elev });
    poe(b);
    return out;
  }

  /* ARQUITETURA DO QIBUILDER (_DADOS_/Arquitetônico.QIB): o QiBuilder guarda a planta como LINHAS de CAD (TCadLine, cm) agrupadas
   * (TCadGroup) por desenho de pavimento (TDesenhoCroqui.floor), com a camada de origem ("IFC-Parede-Contorno", "IFC-Porta-Contorno"…).
   * Sai { porPavimento: { "<nome do pavimento>": [[x1, z1, x2, z2, camada], …] } } nas coordenadas da cena (m; z = −y), as mesmas dos
   * pontos. Laje e membro (contorno de forro e viga) ficam de fora: na planta de pontos só poluem. */
  function lerArquitetura(lido) {
    var O = lido && lido.objs ? lido.objs : (lido || {}), out = {}, n0 = 0, escalas = {};
    function o(id) { return typeof id === "number" ? O[id] : null; }
    function camada(l) { var ly = o(l.layer); return ly ? txt(ly.name || ly.nome) : ""; }
    /* ⚠ O croqui guarda as linhas em cm DO PAPEL, na escala da vista (TScreenView.escala → TEscala,
       1:50 neste formato): metro real = valor/100 × denominador/numerador. Lido como cm de verdade, a
       arquitetura saía 50× menor e a prancha ficava sem parede nenhuma; medido no projeto real: com a
       escala, a mediana da distância tomada/interruptor → parede é 2 cm (sem ela, 0,46 m a 0,9 m). */
    var escalaDe = {};
    Object.keys(O).forEach(function (k) {
      var sv = O[k]; if (!sv || sv._c !== "TScreenView") return;
      var es = o(sv.escala); if (es && num(es.numerador) > 0 && num(es.denominador) > 0) escalaDe[sv.drawing] = num(es.denominador) / num(es.numerador);
    });
    Object.keys(O).forEach(function (k) {
      var dc = O[k]; if (!dc || dc._c !== "TDesenhoCroqui") return;
      var nome = txt(dc.floor) || "Pavimento", lst = out[nome] || (out[nome] = []), vistos = {}, f = (escalaDe[dc._id] || escalaDe[Number(k)] || 1) / 100;
      escalas[nome] = f * 100;
      (function anda(ids, prof) {
        (ids || []).forEach(function (id) {
          var e = o(id); if (!e || vistos[id] || prof > 8) return; vistos[id] = 1;
          if (e._c === "TCadGroup") return anda(e.elements, prof + 1);
          if (e._c !== "TCadLine") return;
          var cam = camada(e); if (/Laje|Membro/i.test(cam)) return;
          var a = o(e.initialPos), b = o(e.finalPos); if (!a || !b) return;
          lst.push([num(a.x) * f, -num(a.y) * f, num(b.x) * f, -num(b.y) * f, cam]); n0++;
        });
      })(dc.elements, 0);
    });
    return { porPavimento: out, linhas: n0, escalas: escalas };
  }

  /* ---------------- QUADRO DE CARGAS + CONFERÊNCIAS --------------------- */
  /* MÉTODO DE INSTALAÇÃO do QiBuilder → método de referência da NBR 5410.
   * ⚠ Fonte: o PRÓPRIO QiBuilder — o log de propriedades (_DADOS_/Logs/*.LOG)
   * grava "Método de instalação <TAB> B1 - Condutores isolados em eletroduto…
   * <TAB> 2". Pares lidos ali (dez/2026): só estes. Código fora da lista não é
   * adivinhado: a capacidade fica "não conferida". */
  var METODOS = {
    1: { ref: "A2", desc: "cabo multipolar em eletroduto de seção circular embutido em parede termicamente isolante" },
    2: { ref: "B1", desc: "condutores isolados em eletroduto de seção circular embutido em alvenaria" },
    3: { ref: "B2", desc: "cabo multipolar em eletroduto de seção circular embutido em alvenaria" },
    6: { ref: "E", desc: "cabo multipolar ao ar livre" },
    7: { ref: "F", desc: "cabos unipolares justapostos ao ar livre" },
    8: { ref: "F", desc: "cabos unipolares justapostos na horizontal/vertical ao ar livre" },
    9: { ref: "G", desc: "cabos unipolares espaçados ao ar livre (horizontal)" }
  };
  /* condutores carregados (NBR 5410 6.2.5.6): o neutro do 3F+N equilibrado não conta; no 2F+N conta */
  function carregados(esq) { return /^(2F\+N|3F)/.test(esq) ? 3 : 2; }
  function ET() { return global.EleTabelas || (typeof require === "function" ? (function () { try { return require("./eletabelas.js"); } catch (e) { return null; } })() : null); }
  /* Iz corrigida = Iz da tabela × FCA calculado pelo QiBuilder × condutores em paralelo. Cabos do projeto: cobre, PVC 70 °C (a família
   * "Isol.PVC - 450/750V" do arquivo); temperatura ambiente na referência da tabela (30 °C) — o arquivo não traz outra. */
  function capacidade(c) {
    var m = METODOS[c.metodoQiBuilder], T = ET();
    if (!m) return { ok: false, motivo: "método de instalação " + c.metodoQiBuilder + " do QiBuilder sem equivalência conhecida" };
    if (!T) return { ok: false, motivo: "as tabelas de capacidade (js/eletabelas.js) não carregaram", ref: m.ref };
    if (c.secaoMm2 == null) return { ok: false, motivo: "seção do condutor não lida", ref: m.ref };
    var n = carregados(c.esquema), base = /^[EFG]$/.test(m.ref) ? T.izEFG(m.ref, n, c.secaoMm2) : T.iz(m.ref, n, c.secaoMm2);
    if (base == null) return { ok: false, ref: m.ref, motivo: String(c.secaoMm2).replace(".", ",") + " mm², método " + m.ref + ", " + n + " condutores carregados: sem valor conferido na " + (/^[EFG]$/.test(m.ref) ? "Tabela 38 (conferida até 630 mm²; método E até 300)" : "Tabela 36 (conferida até 95 mm²; acima, A1, A2, B1, B2 e C até 300 mm²; D não)") };
    /* ⚠ FCA ausente ou fora de (0, 1] NÃO vira 1: o memorial diria "atende" com um fator que o QiBuilder nunca calculou */
    if (!(c.fca > 0 && c.fca <= 1)) return { ok: false, ref: m.ref, motivo: "FCA não lido do arquivo" };
    var fca = c.fca, par = Math.max(1, c.condutoresPorFase || 1);
    return { ok: true, ref: m.ref, desc: m.desc, n: n, izTabela: base, fca: fca, paralelos: par, iz: r1(base * fca * par), tabela: (/^[EFG]$/.test(m.ref) ? "Tabela 38" : "Tabela 36") + (c.secaoMm2 > 95 ? (/^[EFG]$/.test(m.ref) ? " = IEC B.52.10" : (n === 3 ? " = IEC B.52.4" : " = IEC B.52.2") + (/^B[12]$/.test(m.ref) && c.secaoMm2 >= 150 ? " (o menor: IEC Ed.3 < NBR)" : "")) : "") };
  }
  function corrente(c) {
    if (!c.va || !c.tensaoV) return 0;
    var tri = /^3F/.test(c.esquema);
    return tri ? c.va / (Math.sqrt(3) * c.tensaoV) : c.va / c.tensaoV;
  }
  function conferir(c) {
    var p = [];
    var ib = corrente(c), carga = (c.va || 0) > 0 || (c.w || 0) > 0;
    /* ⚠ tensão 0 dava Ib = 0 e "atende"; disjuntor sem "nn A" no nome dava In = 0 e nenhuma conferência, com a linha limpa */
    if (carga && !c.tensaoV) { ib = null; p.push({ nivel: "pendente", texto: "Tensão do circuito não lida do arquivo: Ib não conferido." }); }
    if (carga && !c.reserva && !c.disjuntor.In) p.push({ nivel: "pendente", texto: "Corrente nominal do disjuntor não lida" + (c.disjuntor.nome ? " (nome \"" + c.disjuntor.nome + "\")" : "") + ": In, Ib ≤ In e In ≤ Iz não conferidos." });
    if (c.disjuntor.In && ib != null && ib > c.disjuntor.In + 1e-6) p.push({ nivel: "erro", texto: "Ib " + r1(ib) + " A maior que o disjuntor " + c.disjuntor.In + " A (NBR 5410 5.3.4.1 a)." });
    if (!c.alimentador && c.secaoMm2 != null) {
      var luz = /ilumina/i.test(c.utilizacao + " " + c.descricao) && !/tomada/i.test(c.descricao);
      var min = luz ? 1.5 : 2.5;
      if (c.secaoMm2 < min && c.reserva) p.push({ nivel: "aviso", texto: "Reserva com " + String(c.secaoMm2).replace(".", ",") + " mm²: se for usada para força, a mínima é 2,5 mm² (NBR 5410 6.2.6.1.1)." });
      else if (c.secaoMm2 < min && c.w > 0) p.push({ nivel: "erro", texto: "Seção " + String(c.secaoMm2).replace(".", ",") + " mm² abaixo da mínima de " + min + " mm² para " + (luz ? "iluminação" : "força") + " (NBR 5410 6.2.6.1.1)." });
    }
    /* In ≤ Iz (NBR 5410 5.3.4.1 b) — com o método de referência e o FCA que o próprio QiBuilder usou */
    var cap = c.disjuntor.In && !c.reserva ? capacidade(c) : null;
    if (cap && cap.ok && c.disjuntor.In > cap.iz + 1e-6) p.push({ nivel: "erro", texto: "Disjuntor " + c.disjuntor.In + " A maior que a capacidade do cabo: Iz = " + cap.izTabela + " A (" + cap.tabela + ", método " + cap.ref + ", " + cap.n + " condutores carregados, " + c.secaoMm2 + " mm²) × FCA " + cap.fca + (cap.paralelos > 1 ? " × " + cap.paralelos + " em paralelo" : "") + " = " + cap.iz + " A (NBR 5410 5.3.4.1 b)." });
    else if (cap && !cap.ok) p.push({ nivel: "pendente", texto: "Capacidade do cabo não conferida: " + cap.motivo + "." });
    /* o limite de 4 % é do circuito terminal; no alimentador o valor só é mostrado */
    if (!c.alimentador && c.quedaParcialPct != null && c.quedaParcialPct > 4) p.push({ nivel: "aviso", texto: "Queda de tensão parcial de " + c.quedaParcialPct + "% informada pelo QiBuilder, acima de 4% (NBR 5410 6.2.7)." });
    if (!c.w && !c.reserva && !c.alimentador) p.push({ nivel: "aviso", texto: "Circuito sem carga ligada." });
    return { ib: ib == null ? null : r1(ib), iz: cap && cap.ok ? cap.iz : null, metodo: cap && cap.ref ? cap.ref : "", problemas: p,
      cap: cap && cap.ok ? { ref: cap.ref, n: cap.n, izTabela: cap.izTabela, fca: cap.fca, paralelos: cap.paralelos, iz: cap.iz, tabela: cap.tabela } : null };
  }
  /* carga instalada de um quadro INCLUINDO os quadros que ele alimenta (o QM1
   * enxerga QD1 + QD2). `visto` impede laço se o arquivo vier com ciclo. */
  function totalRec(Q, visto, porNome) {
    var t = { va: 0, w: 0, porF: { R: 0, S: 0, T: 0 } };
    if (!Q || visto[Q.nome]) return t;
    visto[Q.nome] = 1;
    Q.circuitos.forEach(function (c) {
      t.va += c.va; t.w += c.w;
      var fs = c.fases ? c.fases.split("+") : []; fs.forEach(function (f) { t.porF[f] += c.w / fs.length; });
    });
    (Q.alimenta || []).forEach(function (n) {
      var s = totalRec(porNome[n], visto, porNome); t.va += s.va; t.w += s.w; ["R", "S", "T"].forEach(function (f) { t.porF[f] += s.porF[f]; });
    });
    return t;
  }
  /* demandas: { "QD1": 75.64 (kVA), ... } — de lerDemandaHtml */
  function quadroDeCargas(M, demandas) {
    demandas = demandas || {};
    var porNome = {};
    M.quadros.forEach(function (q) { porNome[q.nome] = q; });
    return M.quadros.map(function (Q) {
      var linhas = Q.circuitos.slice().sort(function (a, b) { return a.numero - b.numero; }).map(function (c) {
        var cf = conferir(c), porF = { R: 0, S: 0, T: 0 }, fs = c.fases ? c.fases.split("+") : [];
        fs.forEach(function (f) { porF[f] += c.w / fs.length; });
        return { numero: c.numero, descricao: c.descricao, esquema: c.esquema, tensaoV: c.tensaoV, va: c.va, w: c.w, fases: c.fases,
          R: r1(porF.R), S: r1(porF.S), T: r1(porF.T), ib: cf.ib, iz: cf.iz, metodo: cf.metodo, secao: c.secaoMm2, disjuntor: c.disjuntor.In, curva: c.disjuntor.curva,
          icc: c.disjuntor.icc_kA, dispositivo: c.disjuntor.tipo || "", dvParcial: c.quedaParcialPct, reserva: c.reserva, porPotencia: c.porPotencia, problemas: cf.problemas, cap: cf.cap };
      });
      /* o quadro que este alimenta entra como uma linha (igual ao QiBuilder) */
      Q.alimenta.forEach(function (nome) {
        var Q2 = porNome[nome], a = Q2 && Q2.alimentador;
        if (!a) return;
        var tot = totalRec(Q2, {}, porNome), porF = tot.porF;
        /* ⚠ alimentador se confere pela DEMANDA, não pela carga instalada (a
         * instalada do QD2 dá 85,7 A num disjuntor de 70 A que está certo). A
         * demanda é a do relatório do próprio QiBuilder que vem no .qibzip; sem
         * ele, a conferência do alimentador fica pendente — não se inventa fator. */
        var dem = demandas[nome], cfA;
        if (dem) cfA = conferir({ va: dem * 1000, tensaoV: a.tensaoV, esquema: a.esquema, disjuntor: a.disjuntor, alimentador: true, w: tot.w, quedaParcialPct: a.quedaParcialPct,
          metodoQiBuilder: a.metodoQiBuilder, secaoMm2: a.secaoMm2, fca: a.fca, condutoresPorFase: a.condutoresPorFase });
        else cfA = { ib: null, problemas: [{ nivel: "pendente", texto: "Demanda do " + nome + " não informada (falta o relatório \"Cálculo da demanda\" do QiBuilder): Ib do alimentador não conferido." }] };
        linhas.push({ numero: Q2.nome, descricao: "Alimentação do " + Q2.nome, esquema: a.esquema, tensaoV: a.tensaoFase + "/" + a.tensaoLinha, va: r1(tot.va), w: r1(tot.w),
          fases: a.fases, R: r1(porF.R), S: r1(porF.S), T: r1(porF.T), ib: cfA.ib, iz: cfA.iz != null ? cfA.iz : null, metodo: cfA.metodo || "", secao: a.secaoMm2, disjuntor: a.disjuntor.In, curva: a.disjuntor.curva, icc: a.disjuntor.icc_kA,
          dispositivo: a.disjuntor.tipo || "", dvParcial: a.quedaParcialPct, quadro: true, alimentador: true, problemas: cfA.problemas, cap: cfA.cap || null });
      });
      var T = linhas.reduce(function (s, l) { s.va += l.va; s.w += l.w; s.R += l.R; s.S += l.S; s.T += l.T; return s; }, { va: 0, w: 0, R: 0, S: 0, T: 0 });
      ["va", "w", "R", "S", "T"].forEach(function (k) { T[k] = r1(T[k]); });
      var fsT = [T.R, T.S, T.T].filter(function (v) { return v > 0; }), desb = fsT.length > 1 ? r1((Math.max.apply(null, fsT) - Math.min.apply(null, fsT)) / Math.max.apply(null, fsT) * 100) : 0;
      var cfQ = demandas[Q.nome] != null ? { demandaKVA: demandas[Q.nome], fonte: "relatório \"Cálculo da demanda - " + Q.nome + "\" do QiBuilder" } : null;
      return { quadro: Q.nome, demanda: cfQ, alimentadoPor: Q.alimentadoPor || "", alimentador: Q.alimentador ? { secao: Q.alimentador.secaoMm2, disjuntor: Q.alimentador.disjuntor, esquema: Q.alimentador.esquema } : null,
        linhas: linhas, total: T, desequilibrioPct: desb };
    }).filter(function (q) { return q.linhas.length; });
  }

  /* Relatório "Cálculo da demanda - QD1.html" do QiBuilder (vem no .qibzip em
   * Arquivos do projeto/Documentos/...). Devolve { quadro, linhas:[{tipo, instaladaKVA,
   * fdPct, demandaKVA}], totalKVA } ou null. O HTML vem em cp1252 com &nbsp;. */
  function lerDemandaHtml(texto, nomeArquivo) {
    var t = String(texto || "").replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "");
    var cel = [], re = /<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi, m;
    while ((m = re.exec(t))) cel.push(txt(m[1].replace(/<[^>]+>/g, " ").replace(/&nbsp;|\u00a0/g, " ").replace(/&#(\d+);/g, function (z, n) { return String.fromCharCode(+n); }).replace(/&amp;/g, "&").replace(/&apos;/g, "'")));
    var q = /demanda\s*-\s*([A-Z]+\d+)/i.exec(nomeArquivo || "") || /C[áa]lculo da demanda\s*-\s*([A-Z]+\d+)/i.exec(cel.join(" "));
    var i = cel.indexOf("Demanda (kVA)"), linhas = [], total = null;
    if (i < 0) return null;
    for (i = i + 1; i < cel.length; i++) {
      if (/^TOTAL$/i.test(cel[i])) { for (var k = i + 1; k < cel.length; k++) { var v = parseFloat(String(cel[k]).replace(",", ".")); if (isFinite(v)) { total = v; break; } } break; }
      var a = parseFloat(String(cel[i + 1]).replace(",", ".")), b = parseFloat(String(cel[i + 2]).replace(",", ".")), c = parseFloat(String(cel[i + 3]).replace(",", "."));
      if (cel[i] && isFinite(a) && isFinite(b) && isFinite(c)) { linhas.push({ tipo: cel[i], instaladaKVA: a, fdPct: b, demandaKVA: c }); i += 3; }
    }
    if (total == null) return null;
    return { quadro: q ? q[1].toUpperCase() : "", linhas: linhas, totalKVA: total };
  }

  /* ---------------- PARA O BIM ------------------------------------------ */
  /* Prefixo "qib-": os motores elétricos do OrçaPRO não mexem em id sem os
   * prefixos deles (elet-, eleq-, elec-), então o importado fica como "feito à
   * mão" e não é regerado por cima. */
  function tipoLuminaria(P) { return /tubular/i.test(P.pecaNome + P.grupo) ? "pc12s" : (/fita/i.test(P.grupo) ? "spote" : "pq18e"); }
  function tipoInterruptor(P) { var s = P.subtipo + " " + P.pecaNome; return /intermedi/i.test(s) ? "i1" : (/paralelo/i.test(s) ? "p1" : "s1"); }
  /* ⚠ PREFIXO POR ARQUIVO (revisão de 17/12/2026): a reimportação apagava TODO id "qib-" do modelo — importar o projeto B
     apagava o projeto A. Agora cada arquivo tem o seu prefixo "qib-arq<hash do nome>-" e só ele é substituído.
     Hash pelo NOME (sem extensão, minúsculo): o mesmo projeto exportado de novo, com mudanças, substitui o anterior.
     ES5 puro (sem Math.imul): resto de divisão por um primo, determinístico em todo motor. */
  function prefixoArquivo(nome) {
    var s = txt(nome).toLowerCase().replace(/\.(qibzip|zip|qib)$/, ""), h = 7;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 4294967291;
    return "qib-arq" + ("000000" + h.toString(16)).slice(-6) + "-";
  }
  function paraOps(M, opts) {
    opts = opts || {};
    var pisoDe = opts.pisoDe || function () { return 0; }, ops = [], vistos = {}, pend = [], acoP = {};
    /* pendência do aço AGRUPADA por tipo e bitola (uma linha por trecho repetia a mesma frase 20 vezes) */
    function somaPend(tipo, nome, L, novo) { var kk = tipo + "|" + nome, g = acoP[kk] || (acoP[kk] = { tipo: tipo, nome: nome, n: 0, m: 0 }); g.m += L; if (novo) g.n++; }
    M.pontos.forEach(function (P) {
      var y0 = pisoDe(P.pav), alt = P.z, id = P.id;
      if (P.kind === "luz") ops.push({ op: "familia", id: id, famId: "ra-luminaria", tipoId: tipoLuminaria(P), x: P.x, y: y0, z: -P.y, rotY: 0,
        inst: { Potencia_W: String(P.w), Circuito_quadro: P.circuito != null ? "C" + P.circuito : "", Comando: P.comando, Altura_montagem: alt, Origem: "QiBuilder: " + P.peca } });
      else if (P.kind === "tomada") ops.push({ op: "familia", id: id, famId: "ra-tomada", tipoId: P.w > 1500 ? "t20" : "t10", x: P.x, y: y0, z: -P.y, rotY: P.rot,
        inst: { Circuito: P.circuito != null ? "C" + P.circuito : "", Altura_montagem: alt, Potencia_W: P.w, Origem: "QiBuilder: " + P.peca } });
      else if (P.kind === "comando") ops.push({ op: "familia", id: id, famId: "ra-interruptor", tipoId: tipoInterruptor(P), x: P.x, y: y0, z: -P.y, rotY: P.rot,
        inst: { Comandos: P.comando, Altura_montagem: alt, Origem: "QiBuilder: " + P.peca } });
      if (!vistos[P.cx]) {
        vistos[P.cx] = 1;
        ops.push({ op: "peca", id: "qib-cx-" + P.cx, peca: P.kind === "luz" && alt > 2 ? "caixa_octogonal" : "caixa_4x2", sistema: "eletrica",
          material: /met[aá]lic|condulete/i.test(P.peca) ? "metalica" : "pvc", x: P.x, y: y0 + alt, z: -P.y, rotY: P.rot || 0 });
      }
    });
    /* ⚠ NÓ SEM PEÇA NÃO É CAIXA (17/12/2026). A TConexaoEletrica sem peça (peca 0) é só o ponto onde um conduto vira ou encontra
     * outro (curva, derivação, a ponta de cima de uma descida). O QiBuilder não a orça nem a desenha: no IFC dele, 0 dos 51 nós sem
     * peça do projeto conferido tem caixa própria (35 caem sobre um acessório de eletrocalha ou uma curva). Antes o importador
     * punha uma CAIXA OCTOGONAL em cada um — 44 caixas no teto que não existem no projeto. */
    M.caixas.forEach(function (K) {
      if (K.tipo !== "caixa" || vistos[K.qid] || !K.peca) return;
      ops.push({ op: "peca", id: "qib-cx-" + K.qid, peca: K.z > 2 ? "caixa_octogonal" : "caixa_4x4", sistema: "eletrica",
        material: /met[aá]lic|condulete/i.test(K.peca) ? "metalica" : "pvc", x: K.x, y: pisoDe(K.pav) + K.z, z: -K.y, rotY: K.rot || 0 });
    });
    M.condutos.forEach(function (T) {
      var y0 = pisoDe(T.pav), k;
      for (k = 0; k + 1 < T.pontos.length; k++) {
        var a = T.pontos[k], b = T.pontos[k + 1], id = "qib-el-" + T.qid + (k ? "-" + k : "");
        var p1 = { x: a.x, y: y0 + a.z, z: -a.y }, p2 = { x: b.x, y: y0 + b.z, z: -b.y };
        if (T.tipo === "eletrocalha") ops.push({ op: "trecho", id: id, sistema: "bandeja", material: "eletrocalha", larg: (T.larg || 100) / 1000, alt: (T.alt || 50) / 1000, p1: p1, p2: p2 });
        else {
          /* AÇO (17/12/2026): vai como elet_aco, com o DN da SINAPI do aço (3/4" = 20). Com braçadeira = aparente (a composição da SINAPI
           * é a do aparente). ⚠ A SINAPI só tem o TIPO PESADO até 1 1/2": o leve é orçado com a do pesado e o 2" fica sem composição —
           * os dois entram na lista de pendências, nunca calados. */
          var aco = /met[aá]lic|galvan/i.test(T.material + " " + T.familia), flex = /flex[ií]vel/i.test(T.material), bracad = /bra[cç]ad/i.test(T.familia);
          var op = { op: "trecho", id: id, sistema: "eletrica", material: aco ? "elet_aco" : (flex ? "elet_corrugado_ref" : "elet_roscavel"), dn: T.dn || 25, p1: p1, p2: p2 };
          if (bracad) op.aplicacao = "aparente";
          ops.push(op);
          if (aco) {
            var Lk = Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2));
            if (T.dn > 40) somaPend("acima", T.material + " " + T.nome, Lk, !k);
            else if (/leve/i.test(T.material)) somaPend("leve", T.material + " " + T.nome, Lk, !k);
          } else if (flex && T.dn > 32) somaPend("flex", T.material + " " + T.familia + " " + T.nome, Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)), !k);
        }
      }
    });
    M.quadros.forEach(function (Q) {
      if (!Q.posicao || !Q.circuitos.length) return;
      var proj = { versao: 1, origem: "QiBuilder", circuitos: Q.circuitos.map(function (c) {
        return { id: "C" + c.numero, nome: c.descricao, tipo: /ilumina/i.test(c.utilizacao) ? "luz" : (c.w >= 1500 || c.reserva ? "tue" : "tug"), tensao: c.tensaoV,
          fases: c.fases, pontos: c.pontos, secao: c.secaoMm2, disjuntor: c.disjuntor.In, polos: c.nFases || 1, dr: null, potenciaW: c.w, potenciaVA: c.va };
      }), geral: Q.alimentador ? { In: Q.alimentador.disjuntor.In, polos: Q.alimentador.nFases || 3 } : null,
        alimentador: Q.alimentador ? { secao: Q.alimentador.secaoMm2, informado: true } : null };
      ops.push({ op: "familia", id: "qib-qd-" + Q.nome, famId: "ele-quadro", tipoId: "pvc-" + Math.max(12, Math.ceil((Q.circuitos.length + 4) / 6) * 6),
        x: Q.posicao.x, y: pisoDe(Q.pavimento), z: -Q.posicao.y, rotY: 0, inst: { Nome: Q.nome, Altura_montagem: 1.5, Projeto_eletrico: JSON.stringify(proj), Origem: "QiBuilder: " + Q.peca } });
    });
    Object.keys(acoP).sort().forEach(function (kk) {
      var g = acoP[kk], q = g.n + " trecho(s), " + String(r1(g.m)).replace(".", ",") + " m";
      if (g.tipo === "leve") pend.push(g.nome + " (" + q + "): a SINAPI só tem o eletroduto de aço TIPO PESADO — orçado com a composição do pesado; conferir o preço do leve.");
      else if (g.tipo === "flex") pend.push(g.nome + " (" + q + "): o BIM só tem o eletroduto flexível de PVC até DN 32 — desenhado como corrugado reforçado e sem composição; no orçamento, usar a da SINAPI de eletroduto flexível corrugado de PEAD para rede enterrada do mesmo diâmetro.");
      else pend.push(g.nome + " (" + q + "): a SINAPI 06/2026 não tem eletroduto de aço acima de 1 1/2\" — sem composição no orçamento; cotar.");
    });
    if (opts.prefixo) ops.forEach(function (op) { for (var k in op) if (typeof op[k] === "string" && op[k].indexOf("qib-") === 0 && op[k].indexOf("qib-arq") !== 0) op[k] = opts.prefixo + op[k].slice(4); });
    return { ops: ops, pendencias: pend };
  }

  function resumo(M) {
    var por = {};
    M.pontos.forEach(function (p) { por[p.kind] = (por[p.kind] || 0) + 1; });
    var mEl = 0, mCal = 0;
    M.condutos.forEach(function (t) {
      var L = 0, k;
      for (k = 0; k + 1 < t.pontos.length; k++) { var a = t.pontos[k], b = t.pontos[k + 1]; L += Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); }
      if (t.tipo === "eletrocalha") mCal += L; else mEl += L;
    });
    return { pavimentos: M.pavimentos.length, quadros: M.quadros.map(function (q) { return q.nome; }), circuitos: M.circuitos.filter(function (c) { return !c.alimentador; }).length,
      alimentadores: M.circuitos.filter(function (c) { return c.alimentador; }).length, pontos: por, caixas: M.caixas.filter(function (k) { return k.tipo === "caixa" && k.peca; }).length,
      acessoriosEletrocalha: M.caixas.filter(function (k) { return k.tipo === "acessorio_eletrocalha"; }).length, nosSemPeca: M.caixas.filter(function (k) { return k.tipo === "caixa" && !k.peca; }).length,
      eletrodutos_m: r1(mEl), eletrocalhas_m: r1(mCal), avisos: M.avisos.length };
  }

  /* ⚠ CURTO-CIRCUITO (18/12/2026). O arquivo traz a capacidade de interrupção de cada disjuntor ("18 kA"), não a rede: sem a Icc
     presumida no ponto de entrega (dado da concessionária, informado na importação) NADA é conferido — não existe valor padrão.
     Método (trifásico simétrico, o maior valor numa instalação de BT alimentada pela rede):
       c = c_max = 1,05                          fator de tensão da IEC 60909-0 (Tabela 1) para a Icc MÁXIMA em BT com tolerância de
                                                 +6 % (1,10 com +10 %; c_min = 0,95). Fonte conferida só em fonte secundária (revisão 18/12/2026)
       Zs = c · VL / (√3 · Icc0)                 impedância da rede a montante, tirada da Icc no ponto de entrega (IEC 60909: ZQ = c·Un/(√3·I"kQ))
       Rcabo = r(S) · L / (1000 · n)             r em Ω/km (LAPP T11 = IEC 60228 = NBR NM 280), L do arquivo, n condutores por fase
       Icc máx = c · VL / (√3 · √(Zs² + ΣRmín20²)) Zs tomada toda reativa e reatância do cabo DESPREZADA: as duas hipóteses dão o
                                                 menor |Z| possível, logo a maior Icc (lado seguro para a capacidade de interrupção)
       Icc trif. 70 °C = VL / (√3 · (Zs1 + ΣRmáx70)), Zs1 = VL/(√3·Icc0) — trifásica com o cabo quente, só INFORMATIVA. ⚠ NÃO é a Icc
                                                 mínima: a mínima é a fase-terra no fim do circuito (c_min, condutor de proteção) e fica PENDENTE
     Trecho sem comprimento ou sem resistência na tabela entra com R = 0 na Icc máxima (conservador) e deixa a mínima sem valor.
     Seletividade: só a amperimétrica básica (In do disjuntor de montante > In de cada disjuntor do quadro de jusante); a completa
     pede as curvas tempo × corrente do fabricante e fica pendente. */
  function curtoCircuito(M, qc, icc0kA) {
    var T = ET(), porNome = {}, out = { icc0kA: fin0(icc0kA) ? +icc0kA : null, quadros: [], dispositivos: [], seletividade: [], avisos: [] };
    function fin0(v) { return v != null && v !== "" && isFinite(+v) && +v > 0; }
    M.quadros.forEach(function (q) { porNome[q.nome] = q; });
    var raiz = M.quadros.filter(function (q) { return !q.alimentadoPor; }), VL = null;
    M.quadros.forEach(function (q) { if (VL == null && q.alimentador && q.alimentador.tensaoLinha) VL = q.alimentador.tensaoLinha; });
    if (VL == null) M.circuitos.forEach(function (c) { if (VL == null && c.tensaoLinha) VL = c.tensaoLinha; });
    /* ⚠ c_max (revisão 18/12/2026): sem ele a Icc a jusante saía 5 % abaixo da IEC 60909 — o lado INSEGURO para a capacidade de interrupção */
    var CMAX = 1.05, Zs = out.icc0kA && VL ? CMAX * VL / (Math.sqrt(3) * out.icc0kA * 1000) : null, Zs1 = Zs ? Zs / CMAX : null;
    out.VL = VL; out.Zs = Zs; out.cMax = CMAX; out.fonteC = "IEC 60909-0, Tabela 1: c_max = 1,05 (BT, tolerância +6 %)";
    out.pendenciaIccMin = "Icc mínima fase-terra no fim de cada circuito terminal (c_min = 0,95, impedância do condutor de proteção): não calculada — a atuação da proteção por curto mínimo não foi conferida.";
    function trecho(a) {
      if (!a) return { Rmin: 0, Rmax: null, nota: "sem circuito alimentador no arquivo" };
      var r = T && a.secaoMm2 ? T.rCurto(a.secaoMm2) : null, L = a.comprimentoCcM, n = Math.max(1, a.condutoresPorFase || 1);
      if (!L) return { Rmin: 0, Rmax: null, L: null, S: a.secaoMm2, n: n, nota: "comprimento não lido: impedância do trecho desprezada (conservador)" };
      if (!r) return { Rmin: 0, Rmax: null, L: L, S: a.secaoMm2, n: n, nota: "seção " + a.secaoMm2 + " mm² sem resistência na tabela: impedância desprezada (conservador)" };
      return { Rmin: r.min20 * L / (1000 * n), Rmax: r.max70 * L / (1000 * n), L: L, S: a.secaoMm2, n: n, r20: r.min20, r70: r.max70 };
    }
    function visita(Q, Rmin0, Rmax0, pai) {
      if (out.quadros.some(function (x) { return x.nome === Q.nome; })) return;
      var t = trecho(Q.alimentador), Rmin = Rmin0 + t.Rmin, Rmax = Rmax0 == null || t.Rmax == null ? null : Rmax0 + t.Rmax;
      var iMax = Zs ? CMAX * VL / (Math.sqrt(3) * Math.sqrt(Zs * Zs + Rmin * Rmin)) / 1000 : null, iT70 = Zs1 && Rmax != null ? VL / (Math.sqrt(3) * (Zs1 + Rmax)) / 1000 : null;
      /* iccMinKA fica como sinônimo de iccTrif70KA (quem já lia o campo); o nome certo é o novo */
      var o = { nome: Q.nome, pai: pai || "ponto de entrega", trecho: t, RminTotal: Rmin, RmaxTotal: Rmax, iccMaxKA: iMax, iccTrif70KA: iT70, iccMinKA: iT70 };
      out.quadros.push(o);
      /* o disjuntor do alimentador fica no quadro de montante: vê a Icc de lá (no ponto de entrega para o quadro raiz) */
      if (Q.alimentador) {
        var dj = Q.alimentador.disjuntor || {}, iccM = pai ? (out.quadros.filter(function (x) { return x.nome === pai; })[0] || {}).iccMaxKA : (Zs ? out.icc0kA : null);
        out.dispositivos.push(julga(pai || "ponto de entrega", "alimentador do " + Q.nome, dj, iccM));
      }
      Q.circuitos.forEach(function (c) { if (!c.alimentador) out.dispositivos.push(julga(Q.nome, "circuito " + c.numero, c.disjuntor || {}, iMax)); });
      /* seletividade amperimétrica básica no quadro: o disjuntor que o alimenta × cada disjuntor dele */
      var inM = Q.alimentador && Q.alimentador.disjuntor ? Q.alimentador.disjuntor.In : null, jus = [];
      Q.circuitos.forEach(function (c) { if (!c.alimentador && c.disjuntor && c.disjuntor.In) jus.push({ nome: "circuito " + c.numero, In: c.disjuntor.In }); });
      (Q.alimenta || []).forEach(function (n2) { var a2 = porNome[n2] && porNome[n2].alimentador; if (a2 && a2.disjuntor && a2.disjuntor.In) jus.push({ nome: "alimentador do " + n2, In: a2.disjuntor.In }); });
      if (jus.length) {
        var mx = jus.reduce(function (m, j) { return j.In > m.In ? j : m; }, jus[0]);
        out.seletividade.push({ quadro: Q.nome, montante: Q.alimentador ? "alimentador do " + Q.nome + " (em " + (pai || "ponto de entrega") + ")" : null, inMontante: inM || null,
          maiorJusante: mx, ok: inM ? inM > mx.In : null });
      }
      (Q.alimenta || []).forEach(function (n2) { if (porNome[n2]) visita(porNome[n2], Rmin, Rmax, Q.nome); });
    }
    function julga(onde, o, dj, iccKA) {
      var cap = dj.icc_kA > 0 ? dj.icc_kA : null;
      return { onde: onde, o: o, In: dj.In || null, capKA: cap, iccKA: iccKA != null ? iccKA : null, ok: cap == null || iccKA == null ? null : cap + 1e-9 >= iccKA };
    }
    raiz.forEach(function (Q) { visita(Q, 0, 0, null); });
    if (!Zs) out.avisos.push(out.icc0kA ? "tensão de linha não lida: Icc não calculada" : "Icc presumida no ponto de entrega não informada: capacidade de interrupção não conferida");
    return out;
  }

  var QibEletrica = { prefixoArquivo: prefixoArquivo, curtoCircuito: curtoCircuito, CLASSES: CLASSES, SECOES: SECOES, extrair: extrair, quadroDeCargas: quadroDeCargas, conferir: conferir, corrente: corrente,
    paraOps: paraOps, resumo: resumo, caminhoConduto: caminhoConduto, lerArquitetura: lerArquitetura, lerDemandaHtml: lerDemandaHtml, lerDisjuntor: lerDisjuntor, dnDe: dnDe };
  global.QibEletrica = QibEletrica;
  if (typeof module !== "undefined" && module.exports) module.exports = QibEletrica;
})(typeof window !== "undefined" ? window : this);
