/* =====================================================================
 * elepranchas.js — PRANCHAS e MEMORIAL dos CIRCUITOS ELÉTRICOS (frente E2, 21/10/2026). Motor PURO, ES5, sem DOM.
 *
 *   ElePranchas.gerar(analise, opcoes) → { ok, folhas: [{ id, rotulo, numero, titulo, formato, escala, svg, caixasTexto }], avisos, verificacao }
 *       analise = EleCircuitos.analisar(...) (o projeto gravado no quadro, ou o recém-calculado)
 *       opcoes  = { formato ("A1"), codigo ("ELE"), revisao, data, empresa, responsavel, registro, obra, proprietario, contratante, local, logo }
 *   ElePranchas.exportar(r, "pdf" | "svg" | "dxf")
 *   ElePranchas.memorial(analise, opcoes) → { titulo, secoes: [{ titulo, itens[] }], html, texto }
 *
 * O jogo (padrão RA de prancha ELÉTRICA v1.0 — seção "eletrica" do padrao_detalhamento_ra.json, criada nesta frente pela regra
 * "tipo sem padrão = pesquisar, criar e aplicar"; docs/eletrica/PADRAO-PRANCHA-ELETRICA.md):
 *   ELE-01  QUADRO DE CARGAS do QD (circuito, função, tensão/fases, pontos, potência, IB, método, agrupamento, seção, Iz corrigida,
 *           disjuntor, DR, comprimento, queda) + resumo da DEMANDA (CEMIG ND-5.1 8.2.3) e do PADRÃO DE ENTRADA (Tabelas 1/2)
 *   ELE-02  DIAGRAMA UNIFILAR do QD (entrada → alimentador → geral → DPS → barramento → DR → disjuntor → circuito)
 * Simbologia: a de uso corrente da NBR 5444:1989 (CANCELADA em 11/2014, sem substituta — a ABNT remete à IEC 60617, NÃO lida): as
 * caixas do unifilar levam o texto do dispositivo, para não depender do símbolo.
 * PADRÃO: papel, moldura e CARIMBO RA do js/prancha.js (o carimbo não muda); letra, tabela e título do js/acopranchas.js; TODA folha
 * sai com a conferência de sobreposição de texto (regra da RA). O que o cálculo não fechou sai em VERMELHO ("não verificado: …").
 * ⚠ Os valores da NBR 5410:2004 são da versão corrigida de 2008: isso é conferência de quem assina e vai no
 * memorial, não na folha.
 * Teste: node tools/test-ele-pranchas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  /* o nome escrito do quadro é UM em todas as folhas (a planta dizia QD e o quadro de cargas, QGBT); a chave interna "QD" dos trechos continua a mesma */
  var NOME_QUADRO = "QGBT";
  function TB() { return dep("EleTabelas", "./eletabelas.js"); }
  function PDF() { return dep("SvgPdf", "./svgpdf.js"); }
  function DXF() { return dep("BimDxf", "./bimdxf.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { if (!fin(v)) return "-"; var k = Math.pow(10, c == null ? 2 : c); return (Math.round(v * k) / k).toFixed(c == null ? 2 : c).replace(".", ","); }
  function sec(S) { return fin(S) ? String(S).replace(".", ",") : "-"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var d = new Date(); return dois(d.getDate()) + "/" + dois(d.getMonth() + 1) + "/" + d.getFullYear(); }
  var FONTE = "RomanS, ISOCPEUR, Arial, Helvetica, sans-serif";

  /* geometria de DESENHO (mm de papel) — não é norma */
  var K2 = { hPeq: 2.1, h: 2.5, base: 0.76, titulo: 16, vermelho: "#c00000", tb: { padX: 1.4, padY: 1.1, linhaH: 1.4 },
    uni: { linha: 8.5, xEnt: 8, wCx: 40, hCx: 13, wDr: 36, wDisj: 26 },
    notaLinha: 1.42, notaEntre: 0.7, blocoEntre: 3.5, letraDxf: 0.7, parEx: 5, parAviso: 3 };

  /* ⚠ PENAS DE PLOTAGEM: UMA fonte só (19/12/2026). O desenho da planta, os
     símbolos da legenda e as camadas do PDF/DXF leem ESTA lista (cor + pena por elemento). Antes a tabela dizia uma coisa e o desenho outra (pontos de luz
     pretos, interruptores azuis, eletroduto todo preto de 0,34 mm sem separar parede × forro/laje × piso). ref = camada REF-* da planta de referência. */
  var PENAS = [
    { id: "arq", rotulo: "Paredes (arquitetura)", cor: "#3d4147", mm: 0.15, ref: "REF-ARQ", cam: ["ELE-ARQ", "ELE-ARQ-CONTEXTO"] },   /* contorno escuro e fino sobre o cheio cinza (pedido 244) */
    { id: "mov", rotulo: "Móveis e louças", cor: "#a6a6a6", mm: 0.12, ref: "REF-ARQ-MOV", cam: ["ELE-ARQ-MOVEL", "ELE-ARQ-LOUCA"] },   /* meio-tom: aparece atrás do eletroduto */
    { id: "arqp", rotulo: "Paredes - contorno", cor: "#4d4d4d", mm: 0.35, ref: "REF-ARQ-PAR", cam: ["ELE-ARQ-PAR"] },
    { id: "teto", rotulo: "Eletroduto no forro/laje", cor: "#4a4a4a", mm: 0.30, ref: "REF-EL-TETO", cam: ["ELE-ELETRODUTO"] },
    /* pedido 244: o local do eletroduto se lê pelo TRAÇO, não pela cor — cheio no teto, tracejado dentro da parede, traço e ponto no piso */
    { id: "par", rotulo: "Eletroduto na parede", cor: "#1f2328", mm: 0.35, dash: "1.6 0.9", ref: "REF-EL-DIRETA", cam: ["ELE-ELETRODUTO-PAR"] },
    { id: "piso", rotulo: "Eletroduto no piso", cor: "#1f2328", mm: 0.30, dash: "3 0.8 0.6 0.8", ref: "REF-EL-PISO", cam: ["ELE-ELETRODUTO-PISO"] },
    { id: "tom", rotulo: "Tomadas / força", cor: "#1479b8", mm: 0.25, ref: "REF-TOM", cam: ["ELE-PONTO-TOM"] },
    { id: "int", rotulo: "Interruptores", cor: "#14903e", mm: 0.25, ref: "REF-INT", cam: ["ELE-PONTO-INT"] },
    { id: "luz", rotulo: "Pontos de luz", cor: "#1d9db3", mm: 0.25, ref: "REF-LUM", cam: ["ELE-PONTO-LUZ", "ELE-PONTO2"] },
    { id: "qd", rotulo: "Quadro / caixas", cor: "#222222", mm: 0.30, ref: "REF-QD", cam: ["ELE-PONTO"] },
    { id: "fio", rotulo: "Fiação", cor: "#1a1a1a", mm: 0.20, ref: "REF-FIO", cam: ["ELE-COND"] },
    { id: "cham", rotulo: "Chamada da fiação", cor: "#8c9096", mm: 0.13, ref: "REF-CHAMADA", cam: ["ELE-CHAMADA"] },   /* pedido 244: fio cinza fino, sem seta */
    { id: "barra", rotulo: "Barramento (unifilar)", cor: "#1f2328", mm: 0.90, ref: "REF-BARRA", cam: ["ELE-BARRA"] }];
  function pen(id) { for (var i = 0; i < PENAS.length; i++) if (PENAS[i].id === id) return PENAS[i]; return null; }
  var C_TOM = pen("tom").cor, C_INT = pen("int").cor, C_LUZ = pen("luz").cor, C_QD = pen("qd").cor;
  function estilo() {
    var A = AP(), E = A.estilo();
    function cam(nome, mm, cor, dash) { E.camadas[nome] = { mm: mm, dash: dash || null, cor: cor || "#000" }; }
    cam("ELE-BARRA", 0.7); cam("ELE-CIRC", 0.35); cam("ELE-SIMBOLO", 0.25); cam("ELE-TEXTO", 0.18); cam("ELE-TABELA", 0.25); cam("ELE-TITULO", 0.35);
    cam("ELE-MOLDURA", 0.5); cam("ELE-QD", 0.35, "#000", "6 2"); cam("ELE-ARQ", 0.25, "#6a6a6a"); cam("ELE-ARQ-PAR", 0.5, "#4d4d4d"); cam("ELE-ELETRODUTO", 0.34); cam("ELE-ELETRODUTO-PISO", 0.25, "#000", "3 1.5"); cam("ELE-PONTO", 0.25); cam("ELE-PE", 0.25, "#1B7F3B", "4 1.5"); cam("ELE-PEND", 0.25, K2.vermelho, "3 1.5");
    /* v2.0 (modelo de referência, 20/11/2026): tabelas e legendas da folha única, condutores no eletroduto */
    cam("ELE-PONTO", 0.25, "#0000ff"); cam("ELE-PONTO2", 0.25); cam("ELE-AREXT", 0.25, "#00b8c8", "3 1.5"); cam("ELE-QUADRO", 0.5); /* as mesmas cores das barras do quadro e do unifilar; ⚠ o verde puro da terra (#00ff00) tinha 1,4:1 sobre o branco e sumia no papel; no neutro, #1e63c4 virava ciano (ACI 4) no CAD, por isso o verde um passo menor */ cam("ELE-COND-F", 0.25, "#c62828"); cam("ELE-COND-N", 0.25, "#1e5fc4"); cam("ELE-COND-T", 0.25, "#1f8a3b"); cam("ELE-COND-R", 0.3);
    cam("ELE-TABELA-RESUMO", 0.25); cam("ELE-TABELA-CABOS", 0.13, "#b8bec6"); cam("ELE-TABELA-PECAS", 0.13, "#b8bec6"); cam("ELE-TABELA-ELETRODUTOS", 0.13, "#b8bec6"); cam("ELE-TAB-FIO", 0.13, "#b8bec6"); cam("ELE-TAB-FORTE", 0.35, "#1f2328"); cam("ELE-LEGENDA", 0.25); cam("ELE-ENTRADA", 0.35); cam("ELE-COND", 0.25);
    PENAS.forEach(function (q) { q.cam.forEach(function (nm) { cam(nm, q.mm, q.cor, q.dash || null); }); });   /* a tabela de penas é o padrão: manda sobre os valores acima */
    ["ELE-COND-F", "ELE-COND-N", "ELE-COND-T", "ELE-COND-R"].forEach(function (nm) { E.camadas[nm].mm = pen("fio").mm; });   /* a cor é a da função do condutor; a pena é a da fiação */
    E.camadas["MET-TABELA"] = E.camadas["ELE-TABELA"]; E.camadas["MET-TITULO"] = E.camadas["ELE-TITULO"]; E.camadas["MET-FINA"] = E.camadas["ELE-TEXTO"];
    return E;
  }
  function L(D, x1, y1, x2, y2, cam) { D.linha(x1, y1, x2, y2, cam, ' data-cam="' + cam + '"'); }
  function R(D, x, y, w, h, cam) { D.ret(x, y, w, h, cam, ' data-cam="' + cam + '"'); }
  function T(D, x, y, s, h, o) { o = o || {}; o.attr = (o.attr || "") + ' data-cam="' + (o.cor ? "ELE-PEND" : "ELE-TEXTO") + '"'; return D.texto(x, y, s, h, o); }

  /* ------------------------------------------------------------ ELE-01: QUADRO DE CARGAS */
  var COLS = [["CIRC.", 0.045], ["DESCRIÇÃO", 0.17], ["TENSÃO / FASES", 0.06], ["PONTOS", 0.04], ["POTÊNCIA (VA)", 0.055], ["IB (A)", 0.045], ["MÉTODO (TAB. 33)", 0.06],
    ["CIRC. NO ELETRODUTO / FA", 0.07], ["FT", 0.03], ["SEÇÃO F / PE (mm²)", 0.065], ["IZ CORRIGIDA (A)", 0.055], ["DISJUNTOR (A / POLOS)", 0.065], ["DR 30 mA", 0.045], ["L (m)", 0.04], ["QUEDA (%)", 0.045], ["SITUAÇÃO", 0.11]];
  function tabela(D, A0, x, y, W, cab, linhas, h) {
    var ws = cab.map(function (c) { return c[1] * W; }), xs = [x]; ws.forEach(function (w) { xs.push(xs[xs.length - 1] + w); });
    var TBk = K2.tb;
    function linha(cels, forte, pend) {
      var qs = cels.map(function (t, i) { return A0.quebrar(txt(t), h, ws[i] - 2 * TBk.padX); }), hl = Math.max.apply(null, qs.map(function (q) { return q.length; }).concat([1])) * h * TBk.linhaH + 2 * TBk.padY;
      cels.forEach(function (t, i) {
        R(D, xs[i], y, ws[i], hl, "ELE-TABELA");
        qs[i].forEach(function (s, q) { T(D, xs[i] + TBk.padX, y + TBk.padY + h * K2.base + q * h * TBk.linhaH, s, h, { peso: forte ? 0.16 : undefined, cor: pend && pend[i] ? K2.vermelho : undefined }); });
      });
      y += hl;
    }
    linha(cab.map(function (c) { return c[0]; }), true);
    linhas.forEach(function (l) { linha(l.cel, l.forte, l.pend); });
    return y;
  }
  /* os textos do resumo (demanda, entrada, geral, alimentador, DR, DPS, quadro): os mesmos na folha de várias folhas e na folha única */
  function resumoTextos(Z) {
    var Tb = TB(), dm = Z.demanda, en = dm.entrada;
    /* ⚠ "CARGA INSTALADA (ND-5.1)" e não "POTÊNCIA INSTALADA" (18/12/2026, pente fino): a mesma folha tem a "Pot. Instalada" do painel de entrada e o
       TOTAL do quadro de cargas (a soma dos circuitos em VA, 16.487 VA na casa de teste das suítes), e este número é OUTRA conta — a da ND-5.1, com a
       iluminação e as tomadas em VA somadas como kW e o uso específico em W (16,08 kW na mesma casa). Com o mesmo nome, os dois pareciam um erro.
       O memorial e a planilha chamam esta de "Carga instalada" */
    var esq = [
      "CARGA INSTALADA (ND-5.1): " + br(dm.cargaInstalada_kW, 2) + " kW (iluminação e tomadas " + br(dm.luzTomadas_kW, 2) + " kW)",
      "DEMANDA (CEMIG ND-5.1 8.2.3): a = " + (fin(dm.luzTomadas_kW) && fin(dm.fdLuzTomadas) && Z.criterios && Z.criterios.fpNaoAquecimento && fin(Z.criterios.fpNaoAquecimento.valor) ? br(dm.luzTomadas_kW, 2) + " kW × " + br(dm.fdLuzTomadas, 2) + " (FD, Tabela 10) ÷ " + br(Z.criterios.fpNaoAquecimento.valor, 2) + " (kW para kVA) = " + br(dm.a, 2) : br(dm.a, 2) + " (FD " + br(dm.fdLuzTomadas, 2) + ", Tabela 10)") + " · b1 = " + br(dm.b1, 2) + " · b3 = " + br(dm.b3, 2) + " · b4 = " + br(dm.b4, 2) + " · b5 = " + br(dm.b5, 2) + " · c = " + br(dm.c, 2) + " · d = " + br(dm.d, 2) + "  →  D = " + br(dm.demanda_kVA, 2) + " kVA",
      dm.tipo ? "FORNECIMENTO: tipo " + dm.tipo + " (" + dm.motivoTipo + ")" : "FORNECIMENTO: não verificado — " + dm.motivoTipo,
      en ? "PADRÃO DE ENTRADA (" + en.tabela + "): faixa " + en.faixa + " · disjuntor IEC " + en.disjuntor_A + " A · cobre " + en.condutor_mm2 + " mm² · eletroduto PVC " + en.eletrodutoPVC_mm + " mm · " + en.hastes + " haste(s) · aterramento Cu nu " + en.aterramento_mm2 + " mm² · PE " + en.pe_mm2 + " mm² (mínimos)" : "PADRÃO DE ENTRADA: não verificado"
    ];
    var dir = [
      "DISJUNTOR GERAL: " + (Z.geral.In ? Z.geral.In + " A, " + Z.geral.polos + "P" : "não verificado") + " (IB de demanda " + br(Z.geral.ib, 1) + " A na fase mais carregada)",
      "ALIMENTADOR: " + (Z.alimentador.secao ? (Z.fases.fases.length + " fase(s) + N " + sec(Z.alimentador.secao) + " mm² + PE " + sec(Z.alimentador.pe) + " mm², " + br(Z.alimentador.comprimento, 1) + " m" + (Z.alimentador.provisorio ? " (PROVISÓRIO)" : "") + ", queda " + br(Z.alimentador.dv, 2) + " %") : "não verificado"),
      "DR 30 mA: " + (Z.drs.length ? Z.drs.map(function (g) { return g.id + " " + (g.In || "?") + " A " + g.polos + "P (" + g.circuitos.join(", ") + ")"; }).join(" · ") : "nenhum circuito exige"),
      "DPS: " + (Z.dps.exigido ? Z.dps.quantidade + " × classe " + Z.dps.classe + ", Uc " + Z.dps.uc_V + " V, " + (Z.dps.classe === "I" ? "Iimp " + br(Z.dps.iimp_kA, 1) : "In " + Z.dps.in_kA) + " kA (fases + neutro)" : "não exigido pelo critério adotado"),
      /* ⚠ sem quadro da SINAPI que comporte: o quadro do modelo, se comporta; senão, dividir — a mesma frase da planilha e do memorial (revisão de
         18/12/2026: a planilha e o memorial mandavam dividir um quadro de 70 espaços já posto, e aqui saía "não verificado") */
      "QUADRO: " + (Z.quadroModelo ? Z.quadroModelo.espacos + " espaços (" + (Z.quadroModelo.material === "aco" ? "chapa de aço, barramento " + Z.quadroModelo.corrente : "PVC") + ", de embutir) para " + Z.modulos + " módulos com a reserva de " + Z.reserva + " (" + Tb.T59.item + ")" :
        Z.quadro && Z.quadro.existente && isFinite(Z.quadro.espacos) && Z.quadro.espacos >= Z.modulos ? "quadro do modelo com " + Z.quadro.espacos + " espaços (comporta " + Z.modulos + " módulos com a reserva de " + Z.reserva + ")" :
        isFinite(Z.modulos) && Z.modulos > 0 ? Z.modulos + " módulos com a reserva de " + Z.reserva + " — nenhum quadro da SINAPI comporta " + Z.modulos + " espaços: dividir em dois quadros" : "não verificado")
    ];
    return { esq: esq, dir: dir };
  }
  function folhaQuadro(c) {
    var D = c.D, a = c.geo.area, A0 = AP(), Tb = TB(), Z = c.A, h = K2.hPeq, y = a.y + 2;
    y += A0.tituloVista(D, a.x + 4, y, "QUADRO DE CARGAS - " + c.qdNome, "TABELA - SEM ESCALA") + 2;
    var linhas = [], tot = { va: 0 }, porFase = {};
    Z.circuitos.forEach(function (ci) {
      var d = ci.dim, ok = d.ok && !ci.semRota.length, sit = [];
      if (!d.ok) sit.push("NÃO ATENDE: " + d.motivos.join("; "));
      if (ci.semRota.length) sit.push("não verificado: falta eletroduto (" + ci.semRota.length + " ponto(s), L estimado)");
      if (arr(ci.pontos).some(function (id) { return Z.existe[id] && Z.existe[id].potPendente; })) sit.push("não verificado: falta a potência da placa");
      linhas.push({ cel: [ci.id, ci.nome, (ci.tensao || "") + " V " + (ci.fases || "?"), ci.pontos.filter(function (id) { return Z.existe[id] && Z.existe[id].kind !== "interruptor"; }).length, br(d.va, 0), br(d.ib, 2),
        d.metodo.ref + " (nº " + d.metodo.metodo + ", " + d.metodo.apl + ")", d.nAgrup + " / " + br(d.fa, 2) + (d.desprezado ? " (6.2.5.5.2)" : ""), br(d.ft, 2), sec(d.secao) + " / " + sec(d.pe), br(d.izc, 1),
        (d.In || "-") + " / " + ci.polos + "P", ci.drId || "-", br(d.L, 1) + (d.estimado ? " (est.)" : ""), br(d.dv, 2), sit.length ? sit.join("; ") : "atende"],
        pend: [0, 0, !ci.fases, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, d.estimado, !d.ok, sit.length > 0] });
      tot.va += d.va;
      if (ci.fases) ci.fases.split("").forEach(function (f) { porFase[f] = (porFase[f] || 0) + d.va / ci.fases.length; });
    });
    linhas.push({ cel: ["", "TOTAL INSTALADO", "", "", br(tot.va, 0), "", "", "", "", "", "", "", "", "", "", Object.keys(porFase).sort().map(function (f) { return "fase " + f + ": " + br(porFase[f], 0) + " VA"; }).join("; ")], forte: true });
    y = tabela(D, A0, a.x + 4, y, a.w - 8, COLS, linhas, h) + 6;
    /* resumo: demanda, entrada, geral, alimentador, DR, DPS, quadro */
    var dm = Z.demanda, x = a.x + 4, wCol = (a.w - 8) / 2 - 3, rs = resumoTextos(Z), esq = rs.esq, dir = rs.dir, en = dm.entrada;
    var y1 = y, y2 = y;
    esq.forEach(function (s, i) { A0.quebrar(s, K2.h, wCol).forEach(function (q) { T(D, x, y1 + K2.h, q, K2.h, { cor: (i === 2 && !dm.tipo) || (i === 3 && !en) ? K2.vermelho : undefined }); y1 += K2.h * K2.notaLinha; }); y1 += K2.notaEntre; });
    dir.forEach(function (s) { A0.quebrar(s, K2.h, wCol).forEach(function (q) { T(D, x + wCol + 6, y2 + K2.h, q, K2.h, { cor: /não verificado|PROVISÓRIO/.test(q) ? K2.vermelho : undefined }); y2 += K2.h * K2.notaLinha; }); y2 += K2.notaEntre; });
    return { escala: "SEM ESCALA", yFim: Math.max(y1, y2) };
  }

  /* ------------------------------------------------------------ ELE-02: DIAGRAMA UNIFILAR */
  function alturaUnifilar(Z) { return (Z.circuitos.length + Z.drs.length) * K2.uni.linha + Z.drs.length * 2 + 52; }
  function folhaUnifilar(c, yIni) {
    var D = c.D, a = c.geo.area, A0 = AP(), Z = c.A, U = K2.uni, h = K2.h, y0 = yIni != null ? yIni : a.y + 2;
    y0 += A0.tituloVista(D, a.x + 4, y0, "DIAGRAMA UNIFILAR - " + c.qdNome, "SEM ESCALA") + 6;
    var x0 = a.x + U.xEnt, en = Z.demanda.entrada;
    /* entrada (medição) e alimentador */
    R(D, x0, y0, U.wCx, U.hCx, "ELE-SIMBOLO");
    T(D, x0 + 2, y0 + 4.5, "MEDIÇÃO CEMIG", h, { peso: 0.16 });
    T(D, x0 + 2, y0 + 9, Z.demanda.tipo ? "TIPO " + Z.demanda.tipo + (en ? " - " + en.faixa + " - " + en.disjuntor_A + " A" : "") : "não verificado", h, { cor: Z.demanda.tipo ? undefined : K2.vermelho });
    var yA = y0 + U.hCx / 2, xQ = x0 + U.wCx + 52;
    L(D, x0 + U.wCx, yA, xQ, yA, "ELE-CIRC");
    var al = Z.alimentador, tAl = al.secao ? Z.fases.fases.length + "#" + sec(al.secao) + " + N" + sec(al.secao) + " + PE" + sec(al.pe) + " mm²" : "alimentador não verificado";
    T(D, x0 + U.wCx + 3, yA - 1.6, tAl, h, { cor: al.secao ? undefined : K2.vermelho });
    T(D, x0 + U.wCx + 3, yA + 4.2, br(al.comprimento, 1) + " m" + (al.provisorio ? " (PROVISÓRIO)" : ""), h, { cor: al.provisorio ? K2.vermelho : undefined });
    /* o QD (contorno tracejado) */
    var circs = Z.circuitos, yQ = y0 - 4, wQD = a.w - (xQ - a.x) - 8, hQD = (circs.length + Z.drs.length) * U.linha + Z.drs.length * 2 + 30;
    R(D, xQ, yQ, wQD, hQD, "ELE-QD");
    T(D, xQ + 2, yQ + 4.5, c.qdNome + " - " + (Z.quadroModelo ? Z.quadroModelo.espacos + " ESPAÇOS" : "QUADRO") + (c.qdAmb ? " - " + c.qdAmb : ""), h, { peso: 0.16 });
    /* geral */
    var xG = xQ + 6;
    R(D, xG, yA - 3, 18, 6, "ELE-SIMBOLO"); T(D, xG + 9, yA + 0.8, (Z.geral.In || "?") + "A " + Z.geral.polos + "P", h, { al: "C" });
    L(D, xQ, yA, xG, yA, "ELE-CIRC");
    var xB = xQ + 60;
    L(D, xG + 18, yA, xB, yA, "ELE-CIRC");
    /* DPS (para o PE) */
    if (Z.dps.exigido) {
      var xD = xG + 26; L(D, xD, yA, xD, yA + 8, "ELE-CIRC"); R(D, xD - 6, yA + 8, 12, 6, "ELE-SIMBOLO"); T(D, xD, yA + 11.8, "DPS", h, { al: "C" });
      L(D, xD, yA + 14, xD, yA + 18, "ELE-PE"); L(D, xD - 3, yA + 18, xD + 3, yA + 18, "ELE-PE");
      T(D, xD - 7, yA + 12.4, Z.dps.quantidade + "x CL." + Z.dps.classe + " 175V " + (Z.dps.classe === "I" ? br(Z.dps.iimp_kA, 1) : Z.dps.in_kA) + "kA", h, { al: "D" });
    }
    /* barramento vertical */
    var yTop = y0 + 6, yBot = yTop + (circs.length + Z.drs.length) * U.linha + 6;
    L(D, xB, Math.min(yTop, yA), xB, yBot, "ELE-BARRA");
    T(D, xB + 2, yBot + 4, "BARRAMENTO " + Z.fases.fases.join("-") + " + N + PE", h);
    /* ramais: sem DR direto no barramento; com DR, o DR e os circuitos dele */
    var y = yTop + U.linha, xDr = xB + 6, xDj = xDr + U.wDr + 12, xT = xDj + U.wDisj + 4;
    function ramal(ci, xIni) {
      var d = ci.dim;
      L(D, xIni, y, xDj, y, "ELE-CIRC");
      R(D, xDj, y - 3, U.wDisj, 6, "ELE-SIMBOLO"); T(D, xDj + U.wDisj / 2, y + 0.8, (d.In || "?") + "A " + ci.polos + "P", h, { al: "C" });
      L(D, xDj + U.wDisj, y, xT - 2, y, "ELE-CIRC");
      var s = ci.id + "  " + ci.nome + "  -  " + br(d.va, 0) + " VA  -  " + (ci.tensao || "") + " V " + (ci.fases || "?") + "  -  " + sec(d.secao) + " mm² + PE " + sec(d.pe) + " mm²" + (d.ok ? "" : "  -  NÃO ATENDE");
      var wmax = a.x + a.w - 6 - xT, ls = A0.quebrar(s, h, wmax);
      T(D, xT, y + 0.8, ls[0], h, { cor: d.ok ? undefined : K2.vermelho });
      y += U.linha * Math.max(1, ls.length > 1 ? 1.5 : 1);
      if (ls.length > 1) T(D, xT, y - U.linha * 0.5 + 0.8, ls.slice(1).join(" "), h, { cor: d.ok ? undefined : K2.vermelho });
    }
    circs.filter(function (ci) { return !ci.drId; }).forEach(function (ci) { ramal(ci, xB); });
    Z.drs.forEach(function (g) {
      var yDr = y;
      L(D, xB, yDr, xDr, yDr, "ELE-CIRC");
      R(D, xDr, yDr - 3.5, U.wDr, 7, "ELE-SIMBOLO"); T(D, xDr + U.wDr / 2, yDr + 0.8, g.id + " " + (g.In || "?") + "A 30mA", h, { al: "C", cor: g.In ? undefined : K2.vermelho });
      var xS = xDr + U.wDr + 4, ys = [];
      circs.filter(function (ci) { return ci.drId === g.id; }).forEach(function (ci) { ys.push(y); ramal(ci, xS); });
      L(D, xDr + U.wDr, yDr, xS, yDr, "ELE-CIRC");
      if (ys.length > 1) L(D, xS, ys[0], xS, ys[ys.length - 1], "ELE-CIRC");
      y += 2;
    });
    /* reserva */
    T(D, xT, y + 2.5, "RESERVA: " + Z.reserva + " espaço(s) (" + TB().T59.item + ")", h);
    return { escala: "SEM ESCALA" };
  }

  /* ------------------------------------------------------------ ELE-03…: PLANTA DE PONTOS E ELETRODUTOS (uma por pavimento)
     Pendência do revisor da E2 (integração n23, 23/10/2026): faltava a planta. Desenha, sobre as paredes e os vãos do modelo
     (EleAuto.leitura), TUDO o que a instalação tem — os pontos dos três motores (pontos, ligação da iluminação, circuitos) e os
     eletrodutos que existem — uma vez só: o desenho lê os objetos do modelo, não as listas de cada motor.
     Convenção (padrão RA de prancha elétrica v1.1; a NBR 5444:1989 foi CANCELADA sem substituta — os símbolos levam o texto):
       ponto de luz no teto = círculo com o circuito; interruptor = "S" (simples), "S3w" (paralelo), "S4w" (intermediário) + módulos;
       tomada de uso geral = triângulo cheio; uso específico = triângulo vazado + "TUE"; ligação direta = quadrado + "LD";
       caixa de passagem = quadrado vazado; quadro = retângulo meio cheio; eletroduto no teto (laje/forro) = linha contínua,
       no piso = tracejada, subida/descida na parede = círculo pequeno; rótulo do eletroduto = "Ø DN · circuitos". */
  var PL = { escalas: [50, 75, 100, 125, 150, 200, 250], escalasU: [50, 75, 100, 125, 150, 200, 250], hPonto: 2.0, rLuz: 2.0, tri: 1.8, legW: 92, folgaTit: 14, rotMin: 14 };
  /* o pavimento do eletroduto: o mapa do analisar (EleCircuitos.pavDoTrecho — o do forro/teto é do pavimento de baixo); análise antiga
     sem o mapa, a janela de cota de antes */
  function noPav(Z, id, t, pavK, cota, cotaProx) {
    if (Z && Z.pavTrecho && Z.pavTrecho[id] != null) return Z.pavTrecho[id] === pavK;
    var ym = (Number(t.p1.y) + Number(t.p2.y)) / 2; return !(ym < cota - 0.6 || (cotaProx != null && ym >= cotaProx - 0.4));
  }
  function pavimentosDe(Z) {
    var ECi = dep("EleCircuitos", "./elecircuitos.js"); if (ECi && ECi.pavimentosComEletrica) return ECi.pavimentosComEletrica(Z);
    var L = Z.leitura || {}, ps = {}, nomes = arr(L.pavimentos);
    /* v2.3: só vira folha o pavimento com ponto LIGADO a circuito; ponto solto (ambiente sem nome em outro nível, como o da Reforma Casa 487) fica no relatório */
    var noCirc = {}; arr(Z.circuitos).forEach(function (ci) { arr(ci.pontos).forEach(function (id) { noCirc[id] = 1; }); });
    arr(Z.pontos).forEach(function (p) { if (noCirc[p.id]) ps[p.pav || 0] = 1; });
    return Object.keys(ps).map(Number).sort().map(function (k) { return { k: k, nome: (nomes[k] && nomes[k].nome) || ("Pavimento " + (k + 1)) }; });
  }
  function folhaPlanta(c, pav) {
    var D = c.D, a = c.geo.area, A0 = AP(), Z = c.A, LE = Z.leitura || {}, h = PL.hPonto;
    var walls = Object.keys(LE.porParede || {}).map(function (k) { return LE.porParede[k]; }).filter(function (w) { return (w.pav || 0) === pav.k && arr(w.pts).length >= 3; });
    var ambs = arr(LE.ambientes).filter(function (x) { return (x.pav || 0) === pav.k; });
    var pts = [];
    walls.forEach(function (w) { arr(w.pts).forEach(function (q) { pts.push(q); }); });
    ambs.forEach(function (x) { arr(x.pts).forEach(function (q) { pts.push(q); }); });
    if (!pts.length) return { escala: "SEM ESCALA" };
    var x0 = Math.min.apply(null, pts.map(function (q) { return q[0]; })), x1 = Math.max.apply(null, pts.map(function (q) { return q[0]; }));
    var z0 = Math.min.apply(null, pts.map(function (q) { return q[1]; })), z1 = Math.max.apply(null, pts.map(function (q) { return q[1]; }));
    var Wd = a.w - PL.legW - 16, Hd = a.h - PL.folgaTit - 10, esc = PL.escalas[PL.escalas.length - 1];
    for (var i = 0; i < PL.escalas.length; i++) { var k0 = 1000 / PL.escalas[i]; if ((x1 - x0) * k0 <= Wd && (z1 - z0) * k0 <= Hd) { esc = PL.escalas[i]; break; } }
    var k = 1000 / esc, yT = a.y + 2;
    yT += A0.tituloVista(D, a.x + 4, yT, "PLANTA DE PONTOS E ELETRODUTOS - " + txt(pav.nome).toUpperCase(), "ESCALA 1:" + esc) + 4;
    var ox = a.x + 8 + (Wd - (x1 - x0) * k) / 2, oy = yT + 2;
    function P(x, z) { return [ox + (x - x0) * k, oy + (z - z0) * k]; }
    var cam = function (nm) { return ' data-cam="' + nm + '"'; };
    var areaD = [a.x + 4, yT, a.x + 8 + Wd + 4, a.y + a.h - 4];
    /* arquitetura: paredes e vãos (o vão abre a parede: fundo branco e os batentes) */
    walls.forEach(function (w) { D.poli(w.pts.map(function (q) { return P(q[0], q[1]); }), "ELE-ARQ", true, cam("ELE-ARQ")); });
    arr(LE.vaos).forEach(function (v) {
      if ((v.pav || 0) !== pav.k) return;
      var w = (LE.porParede || {})[v.parede]; if (!w) return;
      var r = Number(w.rotY) || 0, u = [Math.cos(r), -Math.sin(r)], nn = [Math.sin(r), Math.cos(r)], m = [w.cx + u[0] * v.t, w.cz + u[1] * v.t], hw = v.largura / 2, he = (w.espessura || 0.15) / 2 + 0.005;
      var q = [[m[0] - u[0] * hw - nn[0] * he, m[1] - u[1] * hw - nn[1] * he], [m[0] + u[0] * hw - nn[0] * he, m[1] + u[1] * hw - nn[1] * he], [m[0] + u[0] * hw + nn[0] * he, m[1] + u[1] * hw + nn[1] * he], [m[0] - u[0] * hw + nn[0] * he, m[1] - u[1] * hw + nn[1] * he]].map(function (p) { return P(p[0], p[1]); });
      D.s.push('<polygon points="' + q.map(function (p) { return n(p[0]) + "," + n(p[1]); }).join(" ") + '" fill="#fff" stroke="none"/>');
      L(D, q[0][0], q[0][1], q[3][0], q[3][1], "ELE-ARQ"); L(D, q[1][0], q[1][1], q[2][0], q[2][1], "ELE-ARQ");
      if (v.tipo === "janela") L(D, (q[0][0] + q[3][0]) / 2, (q[0][1] + q[3][1]) / 2, (q[1][0] + q[2][0]) / 2, (q[1][1] + q[2][1]) / 2, "ELE-ARQ");
    });
    /* eletrodutos que existem no pavimento */
    var G = Z.grafo || {}, tr = G.trechos || {}, cota = (arr(LE.pavimentos)[pav.k] || {}).cota || 0, cotaProx = (arr(LE.pavimentos)[pav.k + 1] || {}).cota;
    var rotulos = [], nEl = 0;
    Object.keys(tr).forEach(function (id) {
      var t = tr[id]; if (!t || !t.p1 || !t.p2) return;
      if (!noPav(Z, id, t, pav.k, cota, cotaProx)) return;
      var a1 = P(t.p1.x, t.p1.z), a2 = P(t.p2.x, t.p2.z), Lp = Math.sqrt(Math.pow(a2[0] - a1[0], 2) + Math.pow(a2[1] - a1[1], 2)); nEl++;
      if (Lp < 0.4) { D.circ(a1[0], a1[1], 0.7, "ELE-ELETRODUTO", cam("ELE-ELETRODUTO")); return; }   /* subida/descida na parede */
      L(D, a1[0], a1[1], a2[0], a2[1], t.aplicacao === "piso" ? "ELE-ELETRODUTO-PISO" : "ELE-ELETRODUTO");
      if (Lp >= PL.rotMin) rotulos.push({ m: [(a1[0] + a2[0]) / 2, (a1[1] + a2[1]) / 2], s: "Ø" + (t.dn || "?") + (arr(Z.porTrecho && Z.porTrecho[id]).length ? " " + Z.porTrecho[id].join(",") : ""), L: Lp });
    });
    /* pontos (o circuito de cada um, do projeto) */
    var circDe = {}; arr(Z.circuitos).forEach(function (ci) { arr(ci.pontos).forEach(function (id) { circDe[id] = ci.id; }); });
    var marcas = [];
    arr(Z.pontos).forEach(function (p) {
      if ((p.pav || 0) !== pav.k || !p.caixaP) return;
      var q = P(p.caixaP[0], p.caixaP[2]), cid = circDe[p.id] || "?", s;
      if (p.kind === "luz") { D.circ(q[0], q[1], PL.rLuz, "ELE-PONTO-LUZ", cam("ELE-PONTO-LUZ")); L(D, q[0] - PL.rLuz * 0.7, q[1] - PL.rLuz * 0.7, q[0] + PL.rLuz * 0.7, q[1] + PL.rLuz * 0.7, "ELE-PONTO-LUZ"); L(D, q[0] - PL.rLuz * 0.7, q[1] + PL.rLuz * 0.7, q[0] + PL.rLuz * 0.7, q[1] - PL.rLuz * 0.7, "ELE-PONTO-LUZ"); s = cid; }
      else if (p.kind === "interruptor") { D.ponto(q[0], q[1], 0.6, C_INT); var t0 = txt(p.tipoId), nm = Number(t0.replace(/\D/g, "")) || 1; s = (/^p/.test(t0) ? "S3w" : (/^i/.test(t0) ? "S4w" : (/^m/.test(t0) ? "S misto" : "S"))) + (nm > 1 ? " x" + nm : ""); }
      else if (p.kind === "tue" && p.direta) { R(D, q[0] - 1.2, q[1] - 1.2, 2.4, 2.4, "ELE-PONTO-TOM"); s = "LD " + cid; }
      else if (p.kind === "tue") { D.poli([[q[0], q[1] - PL.tri], [q[0] + PL.tri, q[1] + PL.tri * 0.8], [q[0] - PL.tri, q[1] + PL.tri * 0.8]], "ELE-PONTO-TOM", true, cam("ELE-PONTO-TOM")); s = "TUE " + cid; }
      else { D.cheio([[q[0], q[1] - PL.tri], [q[0] + PL.tri, q[1] + PL.tri * 0.8], [q[0] - PL.tri, q[1] + PL.tri * 0.8]], C_TOM, cam("ELE-PONTO-TOM")); s = cid; }
      marcas.push({ q: q, s: s });
    });
    arr(G.nos).forEach(function (nd) { if (nd.tipo === "caixa" && /^elecp-/.test(txt(nd.ref))) { var q = P(nd.p[0], nd.p[2]); R(D, q[0] - 1, q[1] - 1, 2, 2, "ELE-PONTO"); } });
    if (Z.quadro && Z.quadro.p && (Z.quadro.y == null || Math.abs(Z.quadro.y - cota) < 1.5)) {
      var qq = P(Z.quadro.p[0], Z.quadro.p[2]); R(D, qq[0] - 3, qq[1] - 1.5, 6, 3, "ELE-PONTO"); D.cheio([[qq[0] - 3, qq[1] - 1.5], [qq[0] + 3, qq[1] - 1.5], [qq[0] - 3, qq[1] + 1.5]], "#000", cam("ELE-PONTO"));
      marcas.push({ q: [qq[0], qq[1] - 3.5], s: "QD1" });
    }
    /* textos: nomes dos ambientes, depois os pontos, depois os eletrodutos — cada um no lugar livre mais perto (nada sobreposto) */
    function janela(q, r) { return [Math.max(areaD[0], q[0] - r), Math.max(areaD[1], q[1] - r), Math.min(areaD[2], q[0] + r), Math.min(areaD[3], q[1] + r)]; }
    /* o lugar livre mais perto; sem lugar, a janela cresce; o rótulo de eletroduto que não acha lugar fica de fora (contado) — nunca por cima */
    var omitidos = 0;
    function poe(pref, s, hh, raios, opcional) {
      var w = A0.largTexto(s, hh);
      for (var ir = 0; ir < raios.length; ir++) { var cc = D.procura([pref[0], pref[1] + 0.08 * hh], w, 0.94 * hh, janela(pref, raios[ir]), { passo: 0.5, folga: 0.5 }); if (cc) { D.texto(cc[0], cc[1] - 0.08 * hh, s, hh, { al: "C", meio: true, attr: cam("ELE-TEXTO") }); return true; } }
      if (opcional) { omitidos++; return false; }
      D.texto(pref[0], pref[1], s, hh, { al: "C", meio: true, attr: cam("ELE-TEXTO") }); return true;
    }
    ambs.forEach(function (x) { poe(P(x.cx, x.cz), txt(x.nome).toUpperCase(), 2.5, [8, 16, 30]); });
    marcas.forEach(function (m) { poe([m.q[0] + 3.2, m.q[1] - 2.2], m.s, h, [6, 12, 20]); });
    /* legenda */
    var xl = a.x + a.w - PL.legW - 2, yl = yT + 4, hl = 2.2;
    T(D, xl, yl, "LEGENDA", 3, { peso: 0.26 }); yl += 6;
    var itens = [["luz", "ponto de luz no teto (caixa octogonal) - circuito"], ["int", "interruptor: S simples, S3w paralelo, S4w intermediário (x módulos)"], ["tug", "tomada de uso geral 2P+T - circuito"], ["tue", "tomada de uso específico (TUE) - circuito"],
      ["ld", "ligação direta (caixa 4x2, sem tomada) - circuito"], ["cp", "caixa de passagem"], ["qd", "quadro de distribuição QD1"], ["el", "eletroduto embutido no teto (laje/forro) - Ø DN · circuitos"], ["elp", "eletroduto embutido no piso"], ["sb", "subida/descida de eletroduto na parede"]];
    itens.forEach(function (it) {
      var cx = xl + 3, cy = yl - 0.9, s = it[0];
      if (s === "luz") { D.circ(cx, cy, 1.6, "ELE-PONTO-LUZ", cam("ELE-PONTO-LUZ")); L(D, cx - 1.1, cy - 1.1, cx + 1.1, cy + 1.1, "ELE-PONTO-LUZ"); L(D, cx - 1.1, cy + 1.1, cx + 1.1, cy - 1.1, "ELE-PONTO-LUZ"); }
      else if (s === "int") D.ponto(cx, cy, 0.6, C_INT);
      else if (s === "tug") D.cheio([[cx, cy - 1.5], [cx + 1.5, cy + 1.2], [cx - 1.5, cy + 1.2]], C_TOM, cam("ELE-PONTO-TOM"));
      else if (s === "tue") D.poli([[cx, cy - 1.5], [cx + 1.5, cy + 1.2], [cx - 1.5, cy + 1.2]], "ELE-PONTO-TOM", true, cam("ELE-PONTO-TOM"));
      else if (s === "ld") R(D, cx - 1.2, cy - 1.2, 2.4, 2.4, "ELE-PONTO-TOM");
      else if (s === "cp") R(D, cx - 1, cy - 1, 2, 2, "ELE-PONTO");
      else if (s === "qd") { R(D, cx - 3, cy - 1.5, 6, 3, "ELE-PONTO"); D.cheio([[cx - 3, cy - 1.5], [cx + 3, cy - 1.5], [cx - 3, cy + 1.5]], "#000", cam("ELE-PONTO")); }
      else if (s === "el") L(D, cx - 3, cy, cx + 3, cy, "ELE-ELETRODUTO");
      else if (s === "elp") L(D, cx - 3, cy, cx + 3, cy, "ELE-ELETRODUTO-PISO");
      else D.circ(cx, cy, 0.7, "ELE-ELETRODUTO", cam("ELE-ELETRODUTO"));
      A0.quebrar(it[1], hl, PL.legW - 10).forEach(function (q, j) { T(D, xl + 8, yl + j * hl * 1.4, q, hl); yl += j ? hl * 1.4 : 0; });
      yl += hl * 2.2;
    });
    A0.quebrar(nEl + " trecho(s) de eletroduto e " + marcas.length + " ponto(s) neste pavimento" + (omitidos ? "; " + omitidos + " rótulo(s) de eletroduto sem lugar livre: ver o modelo" : ""), hl, PL.legW - 4).forEach(function (q, j) { T(D, xl, yl + 2 + j * hl * 1.4, q, hl); });
    return { escala: "1:" + esc, eletrodutos: nEl, pontos: marcas.length };
  }


  /* ------------------------------------------------------------ v2.1: FOLHA ÚNICA "PROJETO ELÉTRICO" IGUAL AO MODELO DE REFERÊNCIA (Rogério, 20/11/2026)
     Tabelas (título dentro da tabela, cabeçalho em negrito, fase A vermelha / B cinza / C amarela), quadro de distribuição desenhado, unifilar com
     disjuntor em arco e marcas de condutor coloridas, diagrama da entrada, legendas em quadro, planta com paredes cinza cheias, eletrodutos em arco e
     símbolos azuis. TUDO vem do projeto analisado e do quantitativo do modelo — nenhum número de norma novo aqui (geometria de desenho em mm de papel).
     Não cabendo, a folha única não sai e o gerar() cai no modo de várias folhas (v1.1). Nada do autor do modelo (nome, logo, dados) foi copiado. */
  var AZ = "#0000ff", VM = "#e00000", VD = "#00a000";
  /* ⚠ PISO DE TEXTO DA PLANTA EM PRIMITIVAS (18/12/2026, pente fino da prancha fundida): a prancha fundida (js/eleprancharef.js) não tem
     texto abaixo de 2 mm; a planta do motor antigo tinha letras de interruptor a 1,25–1,5 mm e o bloco do ambiente a 1,45 mm. Enquanto o
     núcleo da planta roda para a prancha fundida/vista do BIM, TMIN_PL vale o piso pedido; fora dele, 0 (a prancha antiga sai igual). */
  var TMIN_PL = 0;
  function hPl(h) { return Math.max(h, TMIN_PL); }
  var KU = { h: 2.4, padX: 1.0, padY: 0.6, linhaH: 1.3, legW: 86, maxColuna: 13, fillA: "#ecdfcf", fillB: "#e3e3e3", fillC: "#fdf8c9", fillF: "#ffd9d9", fillN: "#dbe7ff", fillT: "#c9efd2", fillCab: "#ffffff", fillCabeca: "#eef1f4", fillTotal: "#e4e9ee" };
  /* ⚠ COR DA FASE (18/12/2026): a fase A era vermelho #ff6666 — o mesmo vermelho que marca PENDÊNCIA nas tabelas, e o resumo parecia cheio de
     erro. Fase A = marrom claro (o marrom da fase L1 da IEC 60445), B = cinza, C = amarelo claro; nenhuma é a cor do alerta. A planilha e o
     DXF leem daqui (ElePranchas.CORES_FASE): o DXF herda das células da prancha; o xlsx usa a constante exportada. */
  /* ⚠ 28/12/2026 (Rogério: quadros "bem bonitinhos"): os mesmos matizes, agora em tom claro, iguais em todo quadro, na planilha e no DXF.
     O matiz não muda: ele é o que identifica a fase e a função. */
  /* ⚠ chave = a FUNÇÃO do condutor (EleCircuitos.cabos → c.funcao), não a cor: no padrão RA de 18/12/2026 as três fases são vermelhas */
  /* ⚠ 19/12/2026: no quantitativo de CABOS a fase é VERMELHA (nota 1 e legenda: "FASE VERMELHO", A/B/C só por anilha) — as células saíam bege/cinza/amarelo, as cores de
     IDENTIFICAÇÃO DA FASE da tabela de cargas (Fase A/B/C), que seguem como estão. */
  var FUNC = { "A": ["FASE A", "F", 0, KU.fillF], "B": ["FASE B", "F", 1, KU.fillF], "C": ["FASE C", "F", 2, KU.fillF], "N": ["Neutro", "N", 3, KU.fillN], "PE": ["TERRA", "PE", 4, KU.fillT], "R": ["Retorno", "R", 5, KU.fillCab] };
  function cm(nm) { return ' data-cam="' + nm + '"'; }
  /* tabela do modelo: título DENTRO da tabela, cabeçalho em negrito, bordas; cab = [{ t, fill }] ou textos; linhas = [{ cel[], forte, fill[], pend[], peq, rotulo }] */
  function tab(D, A0, x, y, ws, cab, linhas, h, cam, al, opt) {
    opt = opt || {};
    var xs = [x], W = 0; ws.forEach(function (w) { xs.push(xs[xs.length - 1] + w); W += w; });
    if (opt.titulo) { var ht = opt.hTit || 4.2, hl0 = ht * 2.2; R(D, x, y, W, hl0, cam); T(D, x + W / 2, y + hl0 / 2, opt.titulo, ht, { al: "C", meio: true, peso: 0.32 }); y += hl0; }
    function linha(cels, forte, fill, pend, tipo, hh, quebra) {
      if (tipo && tipo !== "cab") {
        var hq = tipo === "peq" ? 1.3 : 2.8, hr = hq * 1.5 + 0.8;
        R(D, x, y, W, hr, cam); T(D, x + 0.8, y + hr / 2, txt(cels[0]), hq, { meio: true, peso: tipo === "peq" ? undefined : 0.12 }); y += hr; return;
      }
      var qs = cels.map(function (t, i) { return A0.quebrar(txt(t), hh, ws[i] - 2 * KU.padX); }), hl = Math.max.apply(null, qs.map(function (q) { return q.length; }).concat([1])) * hh * KU.linhaH + 2 * KU.padY;
      if (quebra) hl = Math.max(hl, quebra);
      cels.forEach(function (t, i) {
        /* quadro no padrão da casa (28/12/2026): cabeçalho cinza suave e linha de total destacada, quando a célula não tem cor própria (fase/função) */
        var fd = fill && fill[i] || (tipo === "cab" ? KU.fillCabeca : forte ? KU.fillTotal : null);
        if (fd) D.fundo(xs[i], y, ws[i], hl, fd);
        R(D, xs[i], y, ws[i], hl, cam);
        var a1 = al && al[i] || "E", xx = a1 === "D" ? xs[i] + ws[i] - KU.padX : (a1 === "C" ? xs[i] + ws[i] / 2 : xs[i] + KU.padX), n0 = qs[i].length, y0 = y + hl / 2 - (n0 - 1) * hh * KU.linhaH / 2;
        qs[i].forEach(function (s, q) { T(D, xx, y0 + q * hh * KU.linhaH, s, hh, { al: a1, meio: true, peso: forte ? 0.16 : undefined, cor: pend && pend[i] ? K2.vermelho : undefined }); });
      });
      y += hl;
    }
    if (cab) linha(cab.map(function (c) { return typeof c === "string" ? c : c.t; }), true, cab.map(function (c) { return typeof c === "string" ? null : c.fill; }), null, "cab", h, 0);
    linhas.forEach(function (l) { linha(l.cel, l.forte, l.fill, l.pend, l.peq ? "peq" : (l.rotulo ? "rot" : null), l.h || h, 0); });
    return y;
  }
  /* título em negrito sublinhado (o do modelo: "Planta Baixa", "Quadro Distribuição"…) */
  function tituloSub(D, x, y, s, hh) {
    var w = AP().largTexto(s, hh) + hh * 0.35;
    T(D, x, y + hh * 0.8, s, hh, { peso: 0.7 }); L(D, x, y + hh * 1.0, x + w, y + hh * 1.0, "ELE-TITULO");
    return y + hh * 1.3;
  }
  function nota(D, A0, x, y, w, s, cor, h) { h = h || KU.h; A0.quebrar(s, h, w).forEach(function (q) { T(D, x, y + h, q, h, { cor: cor }); y += h * 1.4; }); return y; }

  /* a carga por fase: o circuito dividido igualmente entre as fases dele; circuito sem fase NÃO entra (pendência vermelha, nunca zero silencioso).
     Em W quando TODO circuito tem a potência ativa dos pontos (p.w: aquecimento kW = kVA, demais kVA×0,92, CEMIG ND-5.1 - EleCircuitos.fpNaoAquecimento);
     senão a tabela inteira sai em VA com a nota. */
  function wDe(Z, ci) {
    var s = 0, ok = true, tem = false;
    arr(ci.pontos).forEach(function (id) { var p = Z.existe && Z.existe[id]; if (!p || p.kind === "interruptor") return; tem = true; if (!fin(p.w)) ok = false; else s += p.w; });
    return ok && tem ? s : null;
  }
  function cargaFases(Z) {
    var fs = arr(Z.fases && Z.fases.fases).length ? Z.fases.fases : ["A"], tot = {}, linhas = [], sem = [], emW = true;
    Z.circuitos.forEach(function (ci) { if (wDe(Z, ci) == null) emW = false; });
    fs.forEach(function (f) { tot[f] = 0; });
    Z.circuitos.forEach(function (ci) {
      var d = ci.dim, o = {}, ok = !!ci.fases && /^[ABC]+$/.test(txt(ci.fases)) && fin(d.va), base = emW ? wDe(Z, ci) : d.va;
      fs.forEach(function (f) { o[f] = 0; });
      if (ok) ci.fases.split("").forEach(function (f) { if (o[f] != null) { o[f] += base / ci.fases.length; tot[f] += base / ci.fases.length; } });
      else sem.push(ci);
      linhas.push({ ci: ci, f: o, ok: ok, base: base });
    });
    return { fases: fs, tot: tot, linhas: linhas, sem: sem, emW: emW, un: emW ? "W" : "VA" };
  }
  var FILL_FASE = { A: KU.fillA, B: KU.fillB, C: KU.fillC };
  function resumoTabela(D, A0, x, y, W, Z, pend) {
    var cf = cargaFases(Z), nf = cf.fases.length, wf = 0.33 * W / nf, ws = [0.06 * W, 0.30 * W, 0.10 * W, 0.12 * W, 0.09 * W];
    var cab = ["Circ.", "Descrição", "Disjuntor", "Potência (VA)", "Seção (mm²)"], al = ["C", "E", "D", "D", "D"];
    cf.fases.forEach(function (f) { ws.push(wf); cab.push({ t: "Fase " + f, fill: FILL_FASE[f] }); al.push("D"); });
    var linhas = [], totVA = 0, fl = [null, null, null, null, null], un = cf.un;
    cf.fases.forEach(function (f) { fl.push(FILL_FASE[f]); });
    linhas.push({ cel: [NOME_QUADRO], rotulo: true });
    cf.linhas.forEach(function (l) {
      var ci = l.ci, d = ci.dim, cel = [ci.id.replace(/^C/, ""), ci.nome, br(d.In, 2) + " A", br(d.va, 0) + " VA", sec(d.secao)], pe = [0, 0, !d.In, !fin(d.va), !fin(d.secao)];
      cf.fases.forEach(function (f) { if (!l.ok) { cel.push(f === cf.fases[0] ? "SEM FASE" : "-"); pe.push(true); } else { cel.push(br(l.f[f], 0) + " " + un); pe.push(false); } });
      if (fin(d.va)) totVA += d.va;
      linhas.push({ cel: cel, fill: fl, pend: pe });
    });
    cf.sem.forEach(function (ci) { pend.push(ci.id + " (" + ci.nome + "): sem fase definida - a carga NÃO entra nos totais por fase (resolva o fornecimento ou a fase do circuito)."); });
    var g = Z.geral, al0 = Z.alimentador, cel0 = [cf.fases.join(","), NOME_QUADRO, g.In ? br(g.In, 2) + " A" : "?", br(totVA, 0) + " VA", al0 && al0.secao ? sec(al0.secao) : "-"], pe0 = [0, 0, !g.In, 0, !(al0 && al0.secao)];
    cf.fases.forEach(function (f) { cel0.push(br(cf.tot[f], 0) + " " + un); pe0.push(false); });
    linhas.push({ cel: ["QG"], rotulo: true });
    linhas.push({ cel: cel0, fill: fl, pend: pe0, forte: true });
    var celT = ["Totais:", "", "", br(totVA, 0) + " VA", ""]; cf.fases.forEach(function (f) { celT.push(br(cf.tot[f], 0) + " " + un); });
    linhas.push({ cel: celT, forte: true, h: 2.6 });
    y = tab(D, A0, x, y, ws, cab, linhas, KU.h, "ELE-TABELA-RESUMO", al, { titulo: "Resumo dos Circuitos" });
    /* a legenda das cores das fases (a cor sozinha não diz qual é a fase) */
    y = tab(D, A0, x, y + 0.5, [9].concat(cf.fases.map(function () { return 5; })), null, [{ cel: ["Fases:"].concat(cf.fases), fill: [null].concat(cf.fases.map(function (f) { return FILL_FASE[f]; })), h: 1.8 }], KU.h, "ELE-TABELA-RESUMO", ["C"].concat(cf.fases.map(function () { return "C"; })));
    if (!cf.emW) y = nota(D, A0, x, y + 0.5, W, "Fases em VA: nem todo circuito tem a potência ativa (W) dos pontos no modelo (W = VA x 0,92 nos aparelhos que não são de aquecimento, CEMIG ND-5.1).", K2.vermelho);
    if (cf.sem.length) y = nota(D, A0, x, y + 0.5, W, cf.sem.length + " circuito(s) sem fase: " + cf.sem.map(function (c) { return c.id; }).join(", ") + " - não somados nos totais por fase (pendência).", K2.vermelho);
    return y;
  }
  /* quantitativo de cabos por função e seção (EleCircuitos.cabos: trechos do modelo × condutores × seção do dimensionamento + sobras + alimentador);
     cabeçalho colorido como o modelo (fase A vermelha, B cinza, C amarela, neutro azul, terra verde, retorno branco); sem fiação -> "-" e pendência */
  /* ⚠ a conta dos cabos por função e seção — UMA só (18/12/2026, pente fino): a tabela da prancha e o resumo do LEIA-ME (js/eledocumentos.js)
     leem daqui; o total de um não pode sair diferente do outro */
  function colunasCabos(Z) {
    var EC = dep("EleCircuitos", "./elecircuitos.js"), lista = null;
    try { lista = EC && EC.cabos ? EC.cabos(Z) : null; } catch (e) { lista = null; }
    var cols = {}, estim = 0, tot = 0;
    arr(lista).forEach(function (c) {
      var f = FUNC[c.funcao]; if (!f || !fin(c.metros) || !fin(c.secao)) return;
      var k = f[2] + "|" + c.secao, o = cols[k] || (cols[k] = { nome: f[0], tipo: f[1], ordem: f[2], secao: c.secao, m: 0, fill: f[3] });
      o.m += c.metros; estim += c.estimado || 0;
    });
    var ks = Object.keys(cols).map(function (k) { return cols[k]; }).sort(function (a1, b1) { return a1.ordem - b1.ordem || a1.secao - b1.secao; });
    ks.forEach(function (k) { tot += k.m; });
    return { colunas: ks, total: tot, estimado: estim };
  }
  /* a cor do condutor vai num ponto antes do nome (a célula inteira pintada era a "planilha colada" do pedido 244) */
  var NOME_COND = { "F": "Fase", "N": "Neutro", "PE": "Terra (PE)", "R": "Retorno" }, COR_PONTO = { "F": "#c62828", "N": "#1e63c4", "PE": "#1f8a3b", "R": "#1f2328" };
  function ET() { return dep("EleTabela", "./eletabela.js"); }
  /* matriz condutor × seção: é como se compra cabo (rolo por cor e bitola). Uma linha por função e seção dava 20 linhas e a soma por bitola sumia */
  function cabosTabela(D, A0, x, y, W, Z, pend) {
    var cc = colunasCabos(Z), ks = cc.colunas, estim = cc.estimado;
    var tit = "Quantitativo de Cabos Flexíveis em Metros (mm²)";
    if (!ks.length) {
      y = ET().desenhar(D, A0, x, y, { titulo: tit, w: W, cam: "ELE-TABELA-CABOS", cols: [{ w: 0.56, t: "Condutor", al: "E" }, { w: 0.2, t: "Seção", un: "(mm²)", al: "V" }, { w: 0.24, t: "Comprimento", un: "(m)", al: "V" }], linhas: [{ c: ["-", "-", "-"], pend: [true, true, true] }] });
      pend.push("Quantitativo de cabos: a fiação do modelo não tem condutores lançados (trechos × circuitos) - rode \"Circuitos e quadro\" com os eletrodutos traçados; nada foi inventado.");
      return y;
    }
    var tot = cc.total, linhas = [], fases = {}, secoes = [], fun = [], por = {}, porSec = {};
    ks.forEach(function (k) { if (k.tipo === "F") fases[k.ordem] = 1; });
    var variasFases = Object.keys(fases).length > 1;
    ks.forEach(function (k) {
      var nome = k.tipo === "F" && variasFases ? "Fase " + "ABC".charAt(k.ordem) : NOME_COND[k.tipo] || k.nome, s = sec(k.secao);
      if (secoes.indexOf(s) < 0) secoes.push(s);
      if (!por[nome]) { por[nome] = { tipo: k.tipo, m: {}, t: 0 }; fun.push(nome); }
      por[nome].m[s] = (por[nome].m[s] || 0) + k.m; por[nome].t += k.m; porSec[s] = (porSec[s] || 0) + k.m;
    });
    secoes.sort(function (a1, b1) { return parseFloat(a1.replace(",", ".")) - parseFloat(b1.replace(",", ".")); });
    function m1(v) { return v ? br(v, 1) : "-"; }
    fun.forEach(function (nome) { var o = por[nome]; linhas.push({ c: [nome].concat(secoes.map(function (s) { return m1(o.m[s]); }), [br(o.t, 1)]), marca: COR_PONTO[o.tipo] }); });
    linhas.push({ c: ["Total"].concat(secoes.map(function (s) { return m1(porSec[s]); }), [br(tot, 1)]), total: true });
    var wN = Math.min(0.26, 0.9 / (secoes.length + 2)), cols = [{ w: wN, t: "Condutor", al: "E" }].concat(secoes.map(function (s) { return { w: (1 - wN) / (secoes.length + 1), t: s, un: "mm²", al: "D" }; }), [{ w: (1 - wN) / (secoes.length + 1), t: "Total", un: "(m)", al: "D" }]);
    y = ET().desenhar(D, A0, x, y, { titulo: tit, w: W, cam: "ELE-TABELA-CABOS", cols: cols, linhas: linhas });
    /* a nota vai na letra da tabela, em cinza; o total por extenso é o que se confere com o LEIA-ME e o memorial */
    y = nota(D, A0, x, y + 0.4, W, "Total " + br(tot, 1) + " m (inclui a sobra em cada caixa e no quadro e o alimentador, critério RA)." + (estim > 0 ? " Inclui " + br(estim, 1) + " m ESTIMADOS (ponto sem eletroduto até o quadro)." : ""), estim > 0 ? K2.vermelho : "#6b7280", 2.2);
    if (estim > 0) pend.push("Quantitativo de cabos: " + br(estim, 1) + " m estimados (ponto sem eletroduto até o quadro) - trace os eletrodutos.");
    return y;
  }
  /* o quantitativo do modelo (BimInst.qto): opcoes.qto, ou o calculado com opcoes.estado + opcoes.avaliarFam */
  function qtoDe(op) {
    var q = op && op.qto; if (q) return q;
    if (op && op.estado) { var BI = dep("BimInst", "./biminst.js"); if (BI && BI.qto) { try { return BI.qto(op.estado, op.avaliarFam); } catch (e) { return null; } } }
    return null;
  }
  var GRUPOS_PECAS = ["Caixas de Embutir", "Disjuntores e Proteções", "Interruptores", "Interruptores + Tomadas", "Placas", "Quadros", "Tomadas", "Tomadas para Telefone e Antena de TV", "Luminárias", "Outros"];
  function grupoDe(it) {
    var pc = txt(it.peca), s = pc + " " + txt(it.material) + " " + txt(it.nome);
    if (/^caixa/.test(pc)) return 0;
    if (/interruptor/.test(pc) && /tomada/.test(txt(it.material) + " " + txt(it.nome))) return 3;
    if (/interruptor/.test(pc)) return 2;
    if (/placa/.test(pc)) return 4;
    if (/quadro/.test(pc)) return 5;
    if (/tomada/.test(pc) && /(^| )(tv|rj|telef|antena)/i.test(s)) return 7;
    if (/tomada/.test(pc)) return 6;
    if (/luminaria/.test(pc)) return 8;
    return 9;
  }
  function pecasTabela(D, A0, x, y, W, Z, q, pend) {
    var gr = GRUPOS_PECAS.map(function () { return []; }), cont = {};
    function conta(k, desc, n) { var o = cont[k] || (cont[k] = { d: desc, n: 0 }); o.n += n; }
    Z.circuitos.forEach(function (ci) { conta("c|" + ci.polos + "|" + ci.dim.In, "Disjuntor termomagnético " + ci.polos + "P " + (ci.dim.In || "?") + " A (circuito)", 1); });
    if (Z.geral && Z.geral.In) conta("g|" + Z.geral.polos + "|" + Z.geral.In, "Disjuntor geral " + Z.geral.polos + "P " + Z.geral.In + " A", 1);
    arr(Z.drs).forEach(function (g) { conta("d|" + g.polos + "|" + g.In, "IDR Interruptor Diferencial Residual " + (g.polos === 2 ? "Bipolar" : g.polos + "P") + " In=" + (g.In || "?") + "A, 30mA", 1); });
    if (Z.dps && Z.dps.exigido) conta("p", "DPS - Dispositivo de proteção contra surtos, classe " + Z.dps.classe + ", Uc " + Z.dps.uc_V + " V, " + (Z.dps.classe === "I" ? "Iimp " + br(Z.dps.iimp_kA, 1) : "In " + Z.dps.in_kA) + " kA", Z.dps.quantidade);
    Object.keys(cont).sort().forEach(function (k) { gr[1].push({ d: cont[k].d, n: cont[k].n }); });
    if (q) {
      arr(q.pecas).filter(function (g) { return g.sistema === "eletrica"; }).concat(arr(q.dispositivos)).forEach(function (g) {
        var d = txt(g.rotulo || (g.sinapi && g.sinapi.rotulo) || g.nome); gr[grupoDe(g)].push({ d: d, n: g.n != null ? g.n : g.quantidade });
      });
    } else pend.push("Lista de materiais (peças): o quantitativo do modelo não foi informado (opcoes.estado/avaliarFam ou opcoes.qto) - só as proteções do projeto estão listadas; nada foi inventado.");
    var linhas = [], total = 0;
    gr.forEach(function (it) { it.forEach(function (o) { if (fin(o.n)) total += o.n; }); });
    gr.forEach(function (it, k) {
      if (!it.length) return;
      linhas.push({ sub: GRUPOS_PECAS[k] });
      it.forEach(function (o) { linhas.push({ c: [o.d, fin(o.n) ? String(o.n) : "-"], pend: [false, !fin(o.n)] }); });
    });
    if (!q) linhas.push({ c: ["quantitativo do modelo não informado", "-"], pend: [true, true] });
    linhas.push({ c: ["Total de peças", String(total)], total: true });
    return ET().desenhar(D, A0, x, y, { titulo: "Lista de Materiais - Peças", w: W, cam: "ELE-TABELA-PECAS", cols: [{ w: 0.86, t: "Descrição do Material", al: "E" }, { w: 0.14, t: "Quantidade", un: "(peças)", al: "D" }], linhas: linhas });
  }
  /* QUADRO DE LUMINÁRIAS (19/12/2026): o que foi colocado no modelo — tipo, quantidade, potência (W), fluxo (lm), carga de projeto por ponto (VA, a que entra no quadro de cargas) e o
     código SINAPI da família. O que a família não traz sai "-": nunca se inventa lm nem código. */
  function luminariasTabela(D, A0, x, y, W, Z, pend) {
    var IR = iluminacaoResumo(Z), ntot = IR.totalLuminarias;
    var linhas = IR.luminarias.map(function (o) {
      return { c: [o.tipo, String(o.qtd), o.w ? br(o.w, o.w % 1 ? 1 : 0) : "-", o.lm ? String(o.lm) : "-", o.vmin == null ? "-" : (o.vmin === o.vmax ? String(o.vmin) : o.vmin + " a " + o.vmax), o.sinapi || "-"] };
    });
    if (!linhas.length) linhas.push({ c: ["sem luminárias no modelo", "-", "-", "-", "-", "-"], pend: [true, true, true, true, true, true] });
    else linhas.push({ c: ["Total", String(ntot), "", "", "", ""], total: true });
    return ET().desenhar(D, A0, x, y, { titulo: "Quadro de Luminárias", w: W, cam: "ELE-TABELA-PECAS", linhas: linhas, cols: [{ w: 0.36, t: "Tipo de luminária", al: "E" }, { w: 0.08, t: "Qtd.", al: "D" }, { w: 0.13, t: "Potência", un: "(W)", al: "D" }, { w: 0.13, t: "Fluxo", un: "(lm)", al: "D" }, { w: 0.18, t: "Carga de projeto", un: "(VA por ponto)", al: "D" }, { w: 0.12, t: "SINAPI", al: "C" }] });
  }
  /* LISTA DE FOLHAS do projeto (19/12/2026): folha, número, título e escala de cada prancha do conjunto — `lista` = [[rotulo, numero, titulo, escala], ...] */
  function folhasTabela(D, A0, x, y, W, lista) {
    var linhas = arr(lista).map(function (q) { return { c: [txt(q[0]), txt(q[1]), txt(q[2]), txt(q[3]) || "INDICADA"] }; });
    if (!linhas.length) linhas.push({ c: ["-", "-", "sem folhas", "-"], pend: [true, true, true, true] });
    return ET().desenhar(D, A0, x, y, { titulo: "Lista de Folhas", w: W, cam: "ELE-TABELA-PECAS", linhas: linhas, cols: [{ w: 0.10, t: "Folha", al: "C" }, { w: 0.19, t: "Número", al: "E" }, { w: 0.55, t: "Título", al: "E" }, { w: 0.16, t: "Escala", al: "C" }] });
  }
  function eletrodutosTabela(D, A0, x, y, W, q, pend) {
    var linhas = [];
    if (q) {
      arr(q.tubos).filter(function (g) { return g.sistema === "eletrica"; }).sort(function (a1, b1) { return (a1.dn - b1.dn) || (txt(a1.material) < txt(b1.material) ? -1 : 1); }).forEach(function (g) {
        var d = txt(g.sinapi && g.sinapi.rotulo || g.nome || g.material).replace(/ \(elétrica \(eletroduto\)\)$/, "");
        linhas.push({ c: [d, "Ø" + (g.dn || "?"), br(g.metros != null ? g.metros : g.quantidade, 2)] });
      });
    }
    /* ⚠ (25/12/2026) quem não passa o quantitativo não pode ler "o modelo não tem eletrodutos": a casa da demonstração saiu com esse recado e 300 m de eletroduto na planta ao lado */
    if (!linhas.length && !q) { linhas.push({ c: ["quantitativo do modelo não informado", "-", "-"], pend: [true, true, true] }); pend.push("Lista de materiais (eletrodutos): o quantitativo do modelo não foi informado (opcoes.estado/avaliarFam ou opcoes.qto) - nada foi inventado."); }
    else if (!linhas.length) { linhas.push({ c: ["quantitativo do modelo sem eletrodutos", "-", "-"], pend: [true, true, true] }); pend.push("Lista de materiais (eletrodutos): o quantitativo do modelo não tem eletrodutos - nada foi inventado."); }
    return ET().desenhar(D, A0, x, y, { titulo: "Lista de Materiais - Eletrodutos", w: W, cam: "ELE-TABELA-ELETRODUTOS", linhas: linhas, cols: [{ w: 0.66, t: "Descrição do Material", al: "E" }, { w: 0.16, t: "Diâmetro Nominal", un: "(mm)", al: "C" }, { w: 0.18, t: "Comprimento", un: "(m)", al: "D" }] });
  }

  /* ---- símbolos do modelo (os mesmos na planta e nas legendas) */
  /* marca de condutor (pedido 244, 28/12/2026; a mesma convenção da legenda): FASE cruza a linha; NEUTRO cruza a linha e tem o pé no ALTO, virado para a
     DIREITA; TERRA é um T em pé, que desce só até a linha; RETORNO é o traço de cima, que também para na linha.
     ⚠ No papel o y cresce para BAIXO: "em cima" é y MENOR. A conta antiga usava (-uy, ux), que em linha horizontal aponta para baixo, e o T do terra saía
     de cabeça para baixo e o neutro virado para a esquerda. Aqui o "alto" é escolhido pelo papel, não pelo sentido em que a linha foi traçada. */
  var CAM_COND = { F: "ELE-COND-F", N: "ELE-COND-N", PE: "ELE-COND-T", R: "ELE-COND-R" };
  function marcaCond(D, px, py, ux, uy, tipo, tam) {
    var nx = uy, ny = -ux, s = tam || 1.1, cam = CAM_COND[tipo] || "ELE-COND-R";
    if (ny > 1e-9 || (Math.abs(ny) <= 1e-9 && nx > 0)) { nx = -nx; ny = -ny; }   /* alto do papel; em linha vertical, o "alto" é a esquerda */
    var dx = -ny, dy = nx, desce = tipo === "F" || tipo === "N" ? s : 0;   /* a direita de quem lê a marca em pé */
    L(D, px - nx * desce, py - ny * desce, px + nx * s, py + ny * s, cam);
    if (tipo === "N") L(D, px + nx * s, py + ny * s, px + nx * s + dx * s * 0.47, py + ny * s + dy * s * 0.47, cam);
    if (tipo === "PE") L(D, px + nx * s - dx * s * 0.38, py + ny * s - dy * s * 0.38, px + nx * s + dx * s * 0.38, py + ny * s + dy * s * 0.38, cam);
  }
  function arcoPts(x1, y1, x2, y2, alt, n0) {
    var pts = [], cx = (x1 + x2) / 2 + (y2 - y1) * 0 , cy = (y1 + y2) / 2, nx = -(y2 - y1), ny = (x2 - x1), m = Math.sqrt(nx * nx + ny * ny) || 1;
    var qx = cx + nx / m * alt * 2, qy = cy + ny / m * alt * 2;
    for (var i = 0; i <= n0; i++) { var t = i / n0; pts.push([(1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * qx + t * t * x2, (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * qy + t * t * y2]); }
    return pts;
  }
  /* disjuntor termomagnético do modelo: dois círculos, arco entre eles e um traço vermelho por polo */
  function simDisj(D, cx, cy, polos) {
    D.circ(cx - 4.6, cy, 1.1, "ELE-SIMBOLO", cm("ELE-SIMBOLO")); D.circ(cx + 4.6, cy, 1.1, "ELE-SIMBOLO", cm("ELE-SIMBOLO"));
    D.poli(arcoPts(cx - 3.6, cy - 0.6, cx + 3.6, cy - 0.6, 3.4, 14), "ELE-SIMBOLO", false, cm("ELE-SIMBOLO"));
    for (var k = 0; k < polos; k++) { var xx = cx + (k - (polos - 1) / 2) * 1.5; L(D, xx, cy - 5.4, xx + 0.3, cy - 2.4, "ELE-COND-F"); }
  }
  function simDR(D, cx, cy, hh) { R(D, cx - 4, cy - hh / 2, 8, hh, "ELE-SIMBOLO"); R(D, cx - 2, cy - hh / 2 - 1.2, 4, 1.2, "ELE-SIMBOLO"); T(D, cx, cy, "DR", 2.0, { al: "C", meio: true }); }
  function simTerra(D, cx, cy) { L(D, cx, cy, cx, cy + 2, "ELE-PE"); L(D, cx - 3, cy + 2, cx + 3, cy + 2, "ELE-PE"); L(D, cx - 2, cy + 3.2, cx + 2, cy + 3.2, "ELE-PE"); L(D, cx - 1, cy + 4.4, cx + 1, cy + 4.4, "ELE-PE"); }
  function simDPS(D, cx, cy) {
    R(D, cx - 4, cy, 8, 10, "ELE-SIMBOLO"); T(D, cx - 3.4, cy + 2.2, "DPS", 1.7);
    D.cheio([[cx + 0.8, cy + 3], [cx - 1.4, cy + 6.6], [cx + 0.1, cy + 6.6], [cx - 0.9, cy + 9.4], [cx + 1.7, cy + 5.4], [cx + 0.2, cy + 5.4]], "#000", cm("ELE-SIMBOLO"));
    simTerra(D, cx, cy + 10);
  }
  function simKwh(D, cx, cy, w) { R(D, cx - w / 2, cy - 4, w, 8, "ELE-SIMBOLO"); L(D, cx - w / 2 + 3.2, cy - 4, cx - w / 2 + 3.2, cy + 4, "ELE-SIMBOLO"); T(D, cx + 1.4, cy, "kW.h", 2.4, { al: "C", meio: true }); }

  /* a curva do disjuntor do projeto: a do item do catálogo (Steck SDD, curva C - dispositivos.json, fonte com URL e data); sem catálogo, só a corrente */
  function labDisj(polos, In) {
    var EC = dep("EleCatalogoDados", "./elecatalogodados.js"), cv = "";
    try { var it = EC && EC.item ? EC.item({ 1: "disj_mini_1p_steck", 2: "disj_mini_2p_steck", 3: "disj_mini_3p_steck" }[polos || 1]) : null; cv = it && it.eletrico && it.eletrico.curva || ""; } catch (e) { cv = ""; }
    return cv ? cv + (In || "?") : (In || "?") + "A";
  }
  /* ---- quadro de distribuição DESENHADO (vetorial) a partir dos dispositivos do projeto: geral, DPS, DR e disjuntores no trilho */
  function quadroDesenho(D, A0, x, y, w, Z) {
    var U = 5.4, UR = 12, pad = 7, mH = 17, passo = 27, grupos = [], semDr = [];
    var g0 = Z.geral && Z.geral.In ? [{ k: "geral", u: Z.geral.polos || 1, lab: labDisj(Z.geral.polos, Z.geral.In) }] : [];
    var gd = []; if (Z.dps && Z.dps.exigido) for (var i = 0; i < Z.dps.quantidade; i++) gd.push({ k: "dps", u: 1, lab: "DPS" });
    var gg = g0.concat(gd); if (gg.length) grupos.push(gg);
    Z.circuitos.forEach(function (ci) { if (!ci.drId) semDr.push({ k: "disj", u: ci.polos || 1, lab: labDisj(ci.polos, ci.dim.In), id: ci.id }); });
    var corr = []; semDr.forEach(function (m) { corr.push(m); }); if (corr.length) grupos.push(corr);
    arr(Z.drs).forEach(function (d) {
      var gm = [{ k: "dr", u: d.polos || 2, lab: "IDR " + (d.In || "?") + "A 30mA" }];
      Z.circuitos.forEach(function (ci) { if (ci.drId === d.id) gm.push({ k: "disj", u: ci.polos || 1, lab: labDisj(ci.polos, ci.dim.In), id: ci.id }); });
      grupos.push(gm);
    });
    /* distribui nas fileiras: um dispositivo não parte; o grupo do DR fica junto quando cabe */
    var fil = [[]], uso = 0;
    grupos.forEach(function (gm, ig) {
      var un = gm.reduce(function (s, m) { return s + m.u; }, 0);
      if (ig && gm[0].k === "dr" && uso + un > UR && uso > 0) { fil.push([]); uso = 0; }
      gm.forEach(function (m) { if (uso + m.u > UR) { fil.push([]); uso = 0; } fil[fil.length - 1].push(m); uso += m.u; });
    });
    var W0 = UR * U + 2 * pad, hh = fil.length * passo + 22, x0 = x + (w - W0) / 2;
    /* caixa: borda grossa, painel cinza, furos de entrada de eletroduto nas bordas */
    D.fundo(x0, y, W0, hh, "#e6e6e6"); R(D, x0, y, W0, hh, "ELE-QUADRO"); R(D, x0 + 3.2, y + 3.2, W0 - 6.4, hh - 6.4, "ELE-QUADRO"); D.fundo(x0 + 3.6, y + 3.6, W0 - 7.2, hh - 7.2, "#b7b7b7");
    for (var f = 0; f < 8; f++) { var xe = x0 + 6 + f * (W0 - 12) / 7.5; D.poli(arcoPts(xe - 1.6, y + 1.6, xe + 1.6, y + 1.6, 0.5, 6).concat(arcoPts(xe + 1.6, y + 1.6, xe - 1.6, y + 1.6, -0.5, 6)), "ELE-QUADRO", true, cm("ELE-QUADRO")); }
    for (var f2 = 0; f2 < 5; f2++) { var ye = y + 8 + f2 * (hh - 16) / 4; D.circ(x0 + 1.6, ye, 0.9, "ELE-QUADRO", cm("ELE-QUADRO")); D.circ(x0 + W0 - 1.6, ye, 0.9, "ELE-QUADRO", cm("ELE-QUADRO")); }
    fil.forEach(function (fl, ifl) {
      var yr = y + 12 + ifl * passo, xx = x0 + pad;
      L(D, x0 + pad - 2, yr + mH / 2, x0 + W0 - pad + 2, yr + mH / 2, "ELE-QUADRO");
      fl.forEach(function (m) {
        var wm = m.u * U - 0.4;
        D.fundo(xx, yr, wm, mH, m.k === "dps" ? "#f3d0d0" : "#f4f4f4"); R(D, xx, yr, wm, mH, "ELE-QUADRO");
        for (var t = 0; t < m.u; t++) { D.circ(xx + (t + 0.5) * U - 0.2, yr + 1.6, 0.8, "ELE-QUADRO", cm("ELE-QUADRO")); D.circ(xx + (t + 0.5) * U - 0.2, yr + mH - 1.6, 0.8, "ELE-QUADRO", cm("ELE-QUADRO")); }
        if (m.k === "dr") {
          D.fundo(xx + 0.8, yr + 4, 2.4, 2.4, VM); D.fundo(xx + 0.8, yr + 8, 2.4, 3.4, VM);
          T(D, xx + 4.2, yr + 6.2, "IDR", 1.3, { peso: 0.1 }); T(D, xx + 4.2, yr + 8.6, m.lab.split(" ")[1], 1.3); T(D, xx + 4.2, yr + 11.0, "30mA", 1.3);
        } else {
          D.fundo(xx + wm * 0.22, yr + 9.5, wm * 0.56, 4.2, VM);
          T(D, xx + wm / 2, yr + 8.2, m.lab, 1.5, { al: "C", rot: -90, peso: 0.1, meio: true });
        }
        xx += m.u * U;
      });
    });
    return y + hh;
  }

  /* ---- entrada: rede da concessionária -> kW.h -> disjuntor -> QD (dentro de retângulos tracejados, como o modelo) */
  function entradaDiagrama(D, A0, x, y, W, Z) {
    var dm = Z.demanda, en = dm.entrada, al = Z.alimentador, g = Z.geral, totVA = 0, hh = 84;
    Z.circuitos.forEach(function (ci) { if (fin(ci.dim.va)) totVA += ci.dim.va; });
    R(D, x, y, W, hh, "ELE-QD");
    T(D, x + 4, y + 7, "Painel  ENTRADA", 3.2);
    T(D, x + 4, y + 14, "Pot. Instalada", 3.0); T(D, x + 4 + 44, y + 14, br(totVA, 0) + " VA", 3.0);
    T(D, x + 4, y + 21, "Pot. Demanda", 3.0); T(D, x + 4 + 44, y + 21, fin(dm.demanda_kVA) ? br(dm.demanda_kVA * 1000, 0) + " VA" : "não verificado", 3.0, { cor: fin(dm.demanda_kVA) ? undefined : K2.vermelho });
    var yc = y + 50, xr = x + 8;
    L(D, xr, y + 30, xr, y + hh - 6, "ELE-BARRA"); T(D, xr - 2, yc + 14, "Rede da Concessionária", 2.4, { rot: -90, al: "C" });
    D.ponto(xr, yc, 1.0);
    L(D, xr, yc, xr + 44, yc, "ELE-CIRC");
    var nF = (Z.fases && Z.fases.fases ? Z.fases.fases.length : 1);
    marcaCond(D, xr + 6, yc, 1, 0, "N", 2.2); for (var k = 0; k < nF; k++) marcaCond(D, xr + 9 + k * 2.6, yc, 1, 0, "F", 2.2);
    T(D, xr + 11, yc + 7, (al && al.secao ? "#" + sec(al.secao) : "alimentador não verificado") + "mm²", 2.0, { al: "C", cor: al && al.secao ? undefined : K2.vermelho });
    R(D, xr + 20, yc - 12, 66, 28, "ELE-QD"); T(D, xr + 53, yc - 14, "Quadro de ENTRADA", 2.0, { al: "C" });
    simKwh(D, xr + 36, yc, 20);
    L(D, xr + 46, yc, xr + 58, yc, "ELE-CIRC"); simDisj(D, xr + 66, yc, nF); L(D, xr + 70.6, yc, x + W - 1, yc, "ELE-CIRC");
    T(D, xr + 66, yc - 6.2, (en ? en.disjuntor_A : "?") + " A", 2.2, { al: "C", cor: en ? undefined : K2.vermelho });
    simTerra(D, xr + 53, yc + 16);
    T(D, x + W - 8, yc - 3.6, NOME_QUADRO, 2.2, { al: "C" });
    marcaCond(D, x + W - 17, yc, 1, 0, "N", 2.0); for (var k2 = 0; k2 < nF; k2++) marcaCond(D, x + W - 14 + k2 * 2.4, yc, 1, 0, "F", 2.0); marcaCond(D, x + W - 14 + nF * 2.4, yc, 1, 0, "PE", 2.0);
    T(D, x + W - 10, yc + 6, "# " + (al && al.secao ? sec(al.secao) : "?") + "mm²", 1.8, { al: "C" });
    /* ⚠ encostado à esquerda logo depois da linha da rede: centrado em xr + 11 o texto (2 mm no piso da prancha fundida) começava
       antes da linha e encostava no "Rede da Concessionária" em pé (par acusado com a tabela ampliada 1,5×) */
    if (al && al.provisorio) T(D, xr + 1.2, yc + 11, br(al.comprimento, 1) + " m (PROVISÓRIO)", 1.8, { cor: K2.vermelho });
    return tituloSub(D, x, y + hh + 2, "Diagrama Unifilar", 4.4);
  }
  /* ---- legenda do diagrama unifilar (quadro com os símbolos do modelo) */
  function legendaDiagramas(D, A0, x, y, W, Z) {
    var polos = {}; Z.circuitos.forEach(function (ci) { polos[ci.polos] = 1; }); if (Z.geral && Z.geral.polos) polos[Z.geral.polos] = 1;
    var it = [];
    [1, 2, 3].forEach(function (k) { if (polos[k]) it.push(["disj", k, "Disjuntor Termomagnético " + ({ 1: "Monopolar", 2: "Bipolar", 3: "Tripolar" })[k], 12]); });
    it.push(["cond", 0, "Condutores Fase, Neutro e Terra, respectivamente", 9]);
    if (Z.dps && Z.dps.exigido) it.push(["dps", 0, "DPS-Dispositivo de proteção contra surtos", 19]);
    if (arr(Z.drs).length) it.push(["dr", 0, "IDR-Interruptor Diferencial Residual (Imax=30mA)", 14]);
    it.push(["med", 0, "Medidor de Energia", 11]);
    R(D, x, y, W, 8, "ELE-LEGENDA"); T(D, x + W / 2, y + 4, "LEGENDA  DIAGRAMAS", 3.0, { al: "C", meio: true, peso: 0.2 });
    var yy = y + 8, cx = x + 11;
    it.forEach(function (r) {
      R(D, x, yy, W, r[3], "ELE-LEGENDA"); L(D, x + 22, yy, x + 22, yy + r[3], "ELE-LEGENDA");
      var cy = yy + r[3] / 2 + (r[0] === "disj" ? 1.5 : 0);
      if (r[0] === "disj") simDisj(D, cx, cy + 1, r[1]);
      else if (r[0] === "cond") { L(D, x + 2, cy, x + 20, cy, "ELE-CIRC"); marcaCond(D, x + 6, cy, 1, 0, "F", 1.6); marcaCond(D, x + 11, cy, 1, 0, "N", 1.6); marcaCond(D, x + 16, cy, 1, 0, "PE", 1.6); }
      else if (r[0] === "dps") simDPS(D, cx, yy + 2);
      else if (r[0] === "dr") simDR(D, cx, cy + 1, 7);
      else simKwh(D, cx, cy, 15);
      A0.quebrar(r[2], 1.9, W - 25).forEach(function (s, j, a0) { T(D, x + 24, cy + (j - (a0.length - 1) / 2) * 2.6, s, 1.9, { meio: true }); });
      yy += r[3];
    });
    return tituloSub(D, x, yy + 2, "Legenda Diagrama Unifilar", 4.4);
  }

  /* ---- a planta no modelo: símbolos azuis, rótulo "circuito / potência", letra de comando, legenda em coluna */
  var LETRAS = "abcdefghijklmnopqrstuvwxyz";
  function letraN(i) { return i < 26 ? LETRAS.charAt(i) : LETRAS.charAt(Math.floor(i / 26) - 1) + LETRAS.charAt(i % 26); }
  /* a letra de comando: cada MÓDULO de interruptor, em ordem de leitura do modelo, recebe a, b, c…. A luminária leva a letra do módulo que a comanda quando o
     modelo tem o VÍNCULO (js/eletilum.js grava inst.Comando na luminária e inst.Comandos no interruptor, um id por módulo); sem vínculo, a do interruptor do
     ambiente pela ordem (o modelo não diz qual comanda qual - rótulo de projeto, não norma), contado em `semVinculo` (a folha avisa). */
  function letrasComando(Z, estado) {
    var porAmb = {}, mapa = {}, mod = {}, k = 0, fam = {}, porCmd = {}, semVinculo = 0, parSemVinc = {}, ultPar = {};
    arr(estado && estado.familias).forEach(function (f) { if (f && f.id != null) fam[String(f.id)] = f; });
    arr(Z.pontos).forEach(function (p) {
      var amb0 = p.amb;
      if (p.kind === "luz") { var Ia = fam[String(p.id)] && fam[String(p.id)].inst || {}; if (txt(Ia.Ambiente_ligacao)) amb0 = txt(Ia.Ambiente_ligacao); }   /* a arandela de fora conta no ambiente a que está ligada */
      var o = porAmb[amb0] || (porAmb[amb0] = { ints: [], luz: [] });
      if (p.kind === "interruptor") {
        /* ⚠ 19/12/2026: os interruptores PARALELOS (three-way) do mesmo comando têm o MESMO id em Comandos: levam a MESMA letra (antes cada um
           ganhava a sua - "4e" e "4f" - e a luminária só tinha a do primeiro) */
        var nm = intTipo(p).nm, ls = [], I = fam[String(p.id)] && fam[String(p.id)].inst || {}, ids = txt(I.Comandos).split(",").map(function (s0) { return s0.trim(); });
        for (var m = 0; m < nm; m++) {
          var cid0 = ids[m] || "";
          if (cid0 && porCmd[cid0]) ls.push(porCmd[cid0]);
          /* sem vínculo no modelo: dois paralelos de 1 módulo no MESMO ambiente são o par do three-way (mesma letra) */
          else if (!cid0 && nm === 1 && intTipo(p).tipo === "p" && parSemVinc[p.amb]) { ls.push(parSemVinc[p.amb]); delete parSemVinc[p.amb]; }   /* o 2º paralelo fecha o par: o 3º começa outro */
          /* four-way (intermediário) sem vínculo: leva a letra do último par do ambiente (é o mesmo comando) */
          else if (!cid0 && nm === 1 && intTipo(p).tipo === "i" && ultPar[p.amb]) ls.push(ultPar[p.amb]);
          else { ls.push(letraN(k++)); if (cid0) porCmd[cid0] = ls[m]; else if (nm === 1 && intTipo(p).tipo === "p") { parSemVinc[p.amb] = ls[m]; ultPar[p.amb] = ls[m]; } }
        }
        o.ints.push(p); mod[p.id] = ls; mapa[p.id] = ls[0];
        ids.forEach(function (cid, m2) { if (cid && !porCmd[cid]) porCmd[cid] = ls[Math.min(m2, ls.length - 1)]; });
      } else if (p.kind === "luz") o.luz.push(p);
    });
    Object.keys(porAmb).forEach(function (am) {
      var o = porAmb[am];
      o.luz.forEach(function (p, j) {
        var I = fam[String(p.id)] && fam[String(p.id)].inst || {}, cid = txt(I.Comando).trim();
        /* o vínculo vale em qualquer ambiente: a arandela de FORA (Ambiente_ligacao) está num "ambiente" sem interruptor e o comando dela é
           uma tecla do interruptor da porta, de dentro (antes saía "4 ?") */
        if (cid && porCmd[cid]) { mapa[p.id] = porCmd[cid]; return; }
        if (!o.ints.length) return;
        semVinculo++;
        var pi = o.ints[Math.min(j, o.ints.length - 1)]; mapa[p.id] = mapa[(o.ints[0].paralelo || /^p/.test(txt(o.ints[0].tipoId))) ? o.ints[0].id : pi.id];
      });
    });
    return { mapa: mapa, modulos: mod, semVinculo: semVinculo };
  }
  /* "24 W · 1920 lm" da luminária colocada (família); sem fluxo = só os W; sem nada = "" */
  function rotuloLum(p) {
    var w = fin(p.potLamp) && p.potLamp > 0 ? Math.round(p.potLamp * 10) / 10 : 0, lm = fin(p.fluxoLm) && p.fluxoLm > 0 ? Math.round(p.fluxoLm) : 0;
    return w ? String(w).replace(".", ",") + " W" + (lm ? " / " + lm + " lm" : "") : (lm ? lm + " lm" : "");
  }
  /* ⚠ VA INTEIRO POR PONTO DE LUZ (19/12/2026): a carga mínima do ambiente (NBR 5410 9.5.2.1.2, ex.: 280 VA) é repartida em partes iguais pelos pontos (93,33 VA) e a
     etiqueta mostrava 93 + 93 + 93 = 279 VA, ABAIXO do mínimo que o quadro de ambientes mostra. Aqui o arredondamento é DISTRIBUÍDO (maior resto): 94 + 93 + 93 = 280 —
     a soma das etiquetas de cada ambiente fecha com o quadro. Só apresentação: o cálculo (p.va, circuitos, demanda) segue com o valor exato. id → VA inteiro. */
  function vaInteiro(Z) {
    var gr = {}, out = {};
    arr(Z && Z.pontos).forEach(function (p) {
      if (p.kind !== "luz" || !fin(p.va)) return;
      var g = gr[p.amb == null ? "~" + p.id : p.amb] = gr[p.amb == null ? "~" + p.id : p.amb] || []; g.push(p);
    });
    Object.keys(gr).forEach(function (kg) {
      var L0 = gr[kg], tot = Math.round(L0.reduce(function (a, p) { return a + p.va; }, 0) + 1e-9), base = 0;
      var it = L0.map(function (p, i) { var fl = Math.floor(p.va + 1e-9); base += fl; return { id: p.id, i: i, fl: fl, fr: p.va - fl }; });
      var resto = Math.max(0, Math.min(it.length, tot - base));
      it.slice().sort(function (a, b) { return (b.fr - a.fr) || (a.i - b.i); }).forEach(function (x, j) { x.v = x.fl + (j < resto ? 1 : 0); });
      it.forEach(function (x) { out[x.id] = x.v; });
    });
    return out;
  }
  /* ILUMINAÇÃO: a MESMA conta em toda saída (prancha, memorial, planilha, LEIA-ME) — VA inteiro por ponto (maior resto, vaInteiro), soma por ambiente e as luminárias agrupadas
     (tipo, W, lm, SINAPI do cadastro; "-" quando a família não traz o dado, nunca inventado). */
  function iluminacaoResumo(Z) {
    var vi = vaInteiro(Z), nomes = {}, amb = {}, ordem = [], g = {}, ks = [], ntot = 0;
    arr(Z && Z.leitura && Z.leitura.ambientes).forEach(function (a) { nomes[a.id] = txt(a.nome); });
    arr(Z && Z.pontos).forEach(function (p) {
      if (p.kind !== "luz") return;
      var v = vi[p.id] != null ? vi[p.id] : (fin(p.va) ? Math.round(p.va) : null);
      if (v != null) {
        var k = p.amb == null || !nomes[p.amb] ? "~fora" : p.amb;
        if (!amb[k]) { amb[k] = { id: k, nome: k === "~fora" ? "Fora dos ambientes lidos" : nomes[p.amb], vas: [], soma: 0 }; ordem.push(k); }
        amb[k].vas.push(v); amb[k].soma += v;
      }
      var tipo = txt(p.lumTipo) || "Luminária (tipo não informado)", w0 = fin(p.potLamp) ? p.potLamp : 0, lm0 = fin(p.fluxoLm) ? p.fluxoLm : 0, sin = txt(p.lumSinapi), k0 = [tipo, w0, lm0, sin].join("|");
      var o = g[k0] || (g[k0] = { tipo: tipo, w: w0, lm: lm0, sinapi: sin, qtd: 0, vmin: null, vmax: null });
      if (!o.qtd) ks.push(k0); o.qtd++; ntot++;
      if (v != null) { o.vmin = o.vmin == null ? v : Math.min(o.vmin, v); o.vmax = o.vmax == null ? v : Math.max(o.vmax, v); }
    });
    return { ambientes: ordem.map(function (k) { var a = amb[k]; a.texto = a.nome + ": " + a.vas.join(" + ") + " = " + a.soma + " VA"; return a; }), luminarias: ks.map(function (k) { return g[k]; }), totalLuminarias: ntot };
  }
  /* classe da tomada, corrente e tipo do interruptor: js/elesimbolos.js (a mesma regra do símbolo sem projeto) */
  /* os critérios DA OBRA (os da análise Z, que já levam o que o usuário editou em "Critérios dos pontos elétricos"); sem eles, o padrão do EleRegras */
  function critObra(Z, ERc) { var Cz = Z && Z.criterios; return Cz && Cz.alturaMedia && Cz.alturaBaixa && Cz.alturaAlta ? Cz : (ERc && ERc.criteriosObra ? ERc.criteriosObra() : (ERc && ERc.criterios ? ERc.criterios() : {})); }
  function condTrecho(Z, byId, t) {
    var o = { F: 0, N: 0, PE: 0, R: 0 }, any = false;
    arr(Z.porTrecho && Z.porTrecho[t]).forEach(function (id) { var ci = byId[id], c = ci && ci.cond && ci.cond[t]; if (c) { any = true; o.F += c.F || 0; o.N += c.N || 0; o.PE += c.PE || 0; o.R += c.R || 0; } });
    return any ? o : null;
  }
  /* os símbolos da planta e da legenda moram em js/elesimbolos.js (28/12/2026: um símbolo só em toda vista; as medidas do modelo estão lá) */
  var ES = dep("EleSimbolos", "./elesimbolos.js"), classeAlt = ES.classeAlt, ampDe = ES.ampDe, intTipo = ES.intTipo;
  var SB = ES.criar({ L: L, T: T, cm: cm, hPl: hPl, largTexto: function (s, h) { return AP().largTexto(s, h); }, C_TOM: C_TOM, C_INT: C_INT, C_LUZ: C_LUZ, C_QD: C_QD });
  var simTomada = SB.simTomada, simPontoForca = SB.simPontoForca, simLuz = SB.simLuz, simFita = SB.simFita, simInt = SB.simInt, simQuadro = SB.simQuadro;
  /* legenda da planta (coluna à esquerda embaixo, como o modelo): só os símbolos que existem no projeto; cada linha com borda */
  /* grande: a legenda da coluna da prancha (pedido 244): texto de 2,7 mm e linhas mais altas; os símbolos ficam no tamanho em que a planta os desenha */
  function legendaPlanta(D, A0, x, y, W, itens, Z, grande) {
    var rh = grande ? 9.6 : 7.4, hT = grande ? 2.7 : hPl(1.9), yy = y;
    itens.forEach(function (r) {
      var k = r.k, h2 = r.h2 ? r.h2 * (grande ? 1.2 : 1) : rh, cx = x + 11, cy = yy + rh / 2;
      R(D, x, yy, W, h2, "ELE-LEGENDA");
      if (k === "tug") simTomada(D, cx - 2.7, cy, r.classe, r.amp, r.piso, 0);
      else if (k === "luz") simLuz(D, cx, cy, "100", "1", "a", false, 0);
      else if (k === "fita") simFita(D, [cx - 7, cy], [cx + 7, cy]);
      else if (k === "luzp") { simLuz(D, cx - 1, cy + 3.4, "100", "1", "a", true, -Math.PI / 2, true); T(D, cx + 4.2, cy - 0.4, "100", 3.0); T(D, cx + 4.2, cy + 3.2, "1 a", 3.0); }
      else if (k === "int") simInt(D, cx - 3, cy, r.letras, r.tipo, 0);
      else if (k === "tue") simPontoForca(D, cx - 2.7, cy, false, 0);
      else if (k === "ld") { simPontoForca(D, cx - 2.7, cy, true, 0); T(D, cx - 4.5, cy + 3.4, "h=\"x\"m", hPl(1.5)); }
      else if (k === "cp") R(D, cx - 1.1, cy - 1.1, 2.2, 2.2, "ELE-PONTO");   /* o mesmo quadrado vazado que a planta desenha na caixa de passagem */
      else if (k === "qd") { R(D, cx - 3.5, cy - 1.15, 7, 2.3, "ELE-PONTO"); D.cheio([[cx - 3.5, cy + 1.15], [cx + 3.5, cy - 1.15], [cx + 3.5, cy + 1.15]], C_QD, cm("ELE-PONTO")); L(D, cx - 6.5, cy, cx - 3.5, cy, "ELE-PONTO"); L(D, cx + 3.5, cy, cx + 6.5, cy, "ELE-PONTO"); }
      else if (k === "el") L(D, cx - 6, cy, cx + 6, cy, "ELE-ELETRODUTO");
      else if (k === "elw") L(D, cx - 6, cy, cx + 6, cy, "ELE-ELETRODUTO-PAR");
      else if (k === "elp") L(D, cx - 6, cy, cx + 6, cy, "ELE-ELETRODUTO-PISO");
      else if (k === "sb") D.circ(cx, cy, 0.9, "ELE-ELETRODUTO", cm("ELE-ELETRODUTO"));
      else if (k === "med") { R(D, cx - 6, cy - 2.4, 12, 4.8, "ELE-PONTO"); T(D, cx - 5, cy - 0.4, "MED", hPl(1.6)); }
      else if (k === "cond") { L(D, cx - 7, cy, cx + 7, cy, "ELE-ELETRODUTO"); marcaCond(D, cx - 4.5, cy, 1, 0, "F", 1.6); marcaCond(D, cx - 1.5, cy, 1, 0, "N", 1.6); marcaCond(D, cx + 1.7, cy, 1, 0, "PE", 1.6); marcaCond(D, cx + 4.7, cy, 1, 0, "R", 1.6); }
      var ls = A0.quebrar(r.t, hT, W - 26);
      ls.forEach(function (s, j) { T(D, x + 23, cy + (j - (ls.length - 1) / 2) * hT * 1.42, s, hT, { meio: true }); });
      yy += h2;
    });
    void Z;
    return tituloSub(D, x, yy + 2, "Legenda Planta Baixa", 4.6);
  }
  /* o CONJUNTO COMPLETO de símbolos da legenda do modelo (todos, mesmo os que o projeto ainda não usa); as alturas vêm do EleRegras.criterios */
  function itensLegendaCompleta(CL) {
    var cn = function (nm) { var al = CL[nm]; return al ? "a " + Math.round(al.valor * 100) + "cm do piso acabado" : "a \"x\" cm do piso acabado"; }, it = [];
    [10, 20].forEach(function (amp) {
      [["baixa", "Baixa", "alturaBaixa"], ["media", "Média", "alturaMedia"], ["alta", "Alta", "alturaAlta"]].forEach(function (c0) { it.push({ k: "tug", classe: c0[0], amp: amp, t: "Tomada " + c0[1] + " 2P+T, " + amp + "A, " + cn(c0[2]) }); });
    });
    it.push({ k: "tug", classe: "baixa", amp: 10, piso: true, t: "Tomada de Piso 2P+T, 10A" }); it.push({ k: "tug", classe: "baixa", amp: 20, piso: true, t: "Tomada de Piso 2P+T, 20A" });
    it.push({ k: "tue", t: "Ponto de Força (tomada de uso específico), a \"x\" cm do piso acabado" }); it.push({ k: "ld", h2: 10.4, t: "Ponto de Força com saída de fio (ligação direta), a \"x\" cm do piso acabado" });
    it.push({ k: "int", tipo: "s", letras: ["a"], h2: 8, t: "Interruptor simples de uma seção" }); it.push({ k: "int", tipo: "s", letras: ["a", "b"], h2: 11, t: "Conjunto de 2 Interruptores simples" });
    it.push({ k: "int", tipo: "s", letras: ["a", "b", "c"], h2: 12, t: "Conjunto de 3 Interruptores simples" }); it.push({ k: "int", tipo: "p", letras: ["a"], h2: 8, t: "Interruptor paralelo (three-way)" });
    it.push({ k: "int", tipo: "i", letras: ["a"], h2: 8, t: "Interruptor intermediário (four-way) - S4w" });
    it.push({ k: "cond", t: "Condutores Fase, Neutro, Terra e Retorno, respectivamente" });
    it.push({ k: "luz", h2: 12, t: "Ponto de luz embutido no teto" }); it.push({ k: "luzp", h2: 12, t: "Ponto de luz na parede, a \"x\" cm do piso acabado" });
    it.push({ k: "fita", t: "Fita de LED (sanca), no comprimento real; o círculo na ponta é o ponto do driver" });
    it.push({ k: "el", t: "Eletroduto corrugado flexível sobre o forro ou na laje (teto)" }); it.push({ k: "elw", t: "Eletroduto corrugado flexível embutido na parede" }); it.push({ k: "elp", t: "Eletroduto embutido no piso" });
    it.push({ k: "cp", t: "Caixa de passagem" }); it.push({ k: "sb", t: "Subida / descida de eletroduto na parede" });
    it.push({ k: "qd", h2: 9, t: "Quadro de distribuição de luz e força embutido" }); it.push({ k: "med", t: "Caixa para medidor" });
    return it;
  }
  /* ⚠ a legenda mostra SÓ os símbolos que a planta desenhou (pedido do Rogério, 19/12/2026): `uso` = o legUso da planta (chaves: tug:classe:amp:piso, tue, ld,
     int:s:1|2|3, int:p:1, luz, luzp, fita, el, elw, elp, qd, cond). O conjunto completo fica atrás de `completa` (desligado de fábrica; PQ.legendaCompleta / opts.legendaCompleta).
     Sem `uso` conhecido (planta que não desenhou nada) a legenda sai completa: nunca some o que não se sabe. */
  function itensLegendaUsados(itens, uso) {
    if (!uso) return itens;
    var chave = function (r) {
      if (r.k === "tug") return "tug:" + r.classe + ":" + r.amp + ":" + (r.piso ? 1 : 0);
      if (r.k === "int") return "int:" + (r.tipo === "p" ? "p:1" : r.tipo === "i" ? "i:1" : "s:" + r.letras.length);
      return r.k;
    };
    var f = itens.filter(function (r) { return uso[chave(r)]; });
    return f.length ? f : itens;
  }
  /* a legenda da planta (os símbolos do modelo aprovado: só os usados, ou todos com `completa`) para a coluna da prancha fundida, com o piso de texto dela (2 mm) */
  function legendaPlantaRef(D, x, y, W, Z, tmin, uso, completa, grande) {
    var ant = TMIN_PL; TMIN_PL = fin(tmin) ? tmin : 2.0;
    try { var ERc = dep("EleRegras", "./eleregras.js"), C0 = critObra(Z, ERc); return legendaPlanta(D, AP(), x, y, W, completa ? itensLegendaCompleta(C0) : itensLegendaUsados(itensLegendaCompleta(C0), uso), Z, grande); }
    finally { TMIN_PL = ant; }
  }
  /* escala da planta que cabe na região (a maior das PL.escalasU); null = nem a 1:250 */
  function geoPlanta(Z, pav) {
    var LE = Z.leitura || {}, pts = [];
    Object.keys(LE.porParede || {}).forEach(function (k) { var w = LE.porParede[k]; if ((w.pav || 0) === pav.k && arr(w.pts).length >= 3) arr(w.pts).forEach(function (q) { pts.push(q); }); });
    arr(LE.ambientes).filter(function (x) { return (x.pav || 0) === pav.k; }).forEach(function (x) { arr(x.pts).forEach(function (q) { pts.push(q); }); });
    if (!pts.length) return null;
    var xs = pts.map(function (q) { return q[0]; }), zs = pts.map(function (q) { return q[1]; });
    return { dx: Math.max.apply(null, xs) - Math.min.apply(null, xs), dz: Math.max.apply(null, zs) - Math.min.apply(null, zs) };
  }
  function escalaPlanta(Z, pav, Wd, Hd) {
    var g = geoPlanta(Z, pav); if (!g) return null;
    for (var i = 0; i < PL.escalasU.length; i++) { var k0 = 1000 / PL.escalasU[i]; if (g.dx * k0 <= Wd && g.dz * k0 <= Hd) return PL.escalasU[i]; }
    return null;
  }
  /* a PLANTA no estilo do modelo: paredes cinza cheias, área externa tracejada, ligações RETAS ponto a ponto com seta no meio e marcas de condutor CORTANDO a linha
     (nº do circuito acima), símbolos azuis ENCOSTADOS na face da parede e voltados para dentro do ambiente, QD dentro da espessura da parede, rótulos empilhados.
     O traçado é só REPRESENTAÇÃO: os metros de eletroduto e de cabo das listas vêm do modelo 3D. */
  function folhaPlantaRef(c, pav, reg) {
    var D = c.D, a = reg, A0 = AP(), Z = c.A, LE = Z.leitura || {}, ERc = dep("EleRegras", "./eleregras.js"), C0 = critObra(Z, ERc), ER0 = ERc;
    var bb = caixaPlanta(Z, pav); if (!bb) return { escala: "SEM ESCALA" };
    var x0 = bb.x0, x1 = bb.x1, z0 = bb.z0, z1 = bb.z1;
    var Wd = a.w - 16, Hd = a.h - 24, esc = PL.escalasU[PL.escalasU.length - 1];
    for (var i = 0; i < PL.escalasU.length; i++) { var k0 = 1000 / PL.escalasU[i]; if ((x1 - x0) * k0 <= Wd && (z1 - z0) * k0 <= Hd) { esc = PL.escalasU[i]; break; } }
    var k = 1000 / esc, ox = a.x + 8 + (Wd - (x1 - x0) * k) / 2, oy = a.y + 4 + Math.max(0, (Hd - (z1 - z0) * k) / 2);
    var r = plantaRef(D, Z, pav, { k: k, x0: x0, z0: z0, ox: ox, oy: oy, areaD: [a.x + 2, a.y + 2, a.x + a.w - 2, a.y + a.h - 18], estado: c.op && c.op.estado });
    var nLig = r.nLig, nTronco = r.nTronco, omitidos = r.omitidos, legUso = r.legUso, diag = r.diag, lc = r.lc || {};   /* ⚠ `lc` vem do núcleo: sem ele a folha única caía com "lc is not defined" e o motor voltava ao modo de várias folhas */
    var itens = c.legendaCompleta ? itensLegendaCompleta(C0) : itensLegendaUsados(itensLegendaCompleta(C0), legUso);
    var lg = c.leg || {}, hLeg = legendaPlanta(new A0.Desenho(D.E, []), A0, 0, 0, lg.w || KU.legW, itens, Z), yLeg = Math.max(lg.y != null ? lg.y : a.y, (lg.baixo != null ? lg.baixo : a.y + a.h) - hLeg);
    lg.hLeg = hLeg; lg.yReal = yLeg; lg.fim = legendaPlanta(D, A0, lg.x != null ? lg.x : a.x, yLeg, lg.w || KU.legW, itens, Z); c.legItens = itens;
    /* título "Planta Baixa" sublinhado e a escala embaixo, como o modelo */
    var tl = c.tituloPlanta || "Planta Baixa", ty = a.y + a.h - 12;
    ty = tituloSub(D, a.x + 2, ty, tl, 5.2); T(D, a.x + 4, ty + 3.4, "1 : " + esc, 2.8);
    A0.quebrar(nLig + " ligação(ões) de desenho (" + nTronco + " tronco(s) a partir do QD) e " + (Z.pontos.filter(function (p) { return (p.pav || 0) === pav.k && p.caixaP; }).length) + " ponto(s) neste pavimento" + (omitidos ? "; " + omitidos + " rótulo(s) sem lugar livre (a linha não pode ser coberta): ver as tabelas" : "") + ". Traçado de desenho ponto a ponto (representação): os metros de eletroduto e de cabo das listas vêm do modelo 3D." + (lc.semVinculo ? " Letra de comando: " + lc.semVinculo + " luminária(s) sem vínculo interruptor-luminária no modelo: letra pela ordem do interruptor no ambiente." : " Letra de comando: pelo vínculo interruptor-luminária do modelo."), 1.6, a.w - 16 - A0.largTexto(tl, 5.2)).forEach(function (q, j) { T(D, a.x + 8 + A0.largTexto(tl, 5.2), a.y + a.h - 8 + j * 2.2, q, 1.6); });
    void legUso;
    return { escala: "1:" + esc, eletrodutos: nLig, pontos: r.nSimb, esc: esc, diag: diag };
  }
  /* caixa (x0, x1, z0, z1, em metros) das paredes e ambientes do pavimento — a mesma que a planta usa para a escala */
  function caixaPlanta(Z, pav, comArq) {   /* comArq: com os muros e as paredes da planta de arquitetura (a prancha fundida); sem ele, a caixa da folha antiga */
    var LE = Z.leitura || {}, pts = [];
    Object.keys(LE.porParede || {}).forEach(function (k) { var w = LE.porParede[k]; if ((w.pav || 0) === pav.k && arr(w.pts).length >= 3) arr(w.pts).forEach(function (q) { pts.push(q); }); });
    if (comArq) arr(LE.paredesPlanta).forEach(function (w) { if ((w.pav || 0) === pav.k && arr(w.pts).length >= 3) arr(w.pts).forEach(function (q) { pts.push(q); }); });
    arr(LE.ambientes).forEach(function (x) { if ((x.pav || 0) === pav.k) arr(x.pts).forEach(function (q) { pts.push(q); }); });
    if (!pts.length) return null;
    var xs = pts.map(function (q) { return q[0]; }), zs = pts.map(function (q) { return q[1]; });
    return { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), z0: Math.min.apply(null, zs), z1: Math.max.apply(null, zs) };
  }
  /* ⚠ a caixa da FAIXA da planta na prancha (2ª revisão, 18/12/2026): a caixaPlanta é só paredes e ambientes — uma luminária de jardim 3 m fora
     da casa fazia o desenho passar 101 mm da faixa e sair da folha A1. A faixa é medida com tudo o que a planta põe no papel: paredes e
     ambientes, os pontos do pavimento que estão em circuito (os desenhados), o quadro e os eletrodutos do modelo no pavimento (a ligação que
     segue o modelo — "rota" — corre por eles). O que ainda passar (rótulo, arco) a prancha confere com a caixa real desenhada. */
  function caixaLayout(Z, pav) {
    var bb = caixaPlanta(Z, pav, true); if (!bb) return null;
    var c = { x0: bb.x0, x1: bb.x1, z0: bb.z0, z1: bb.z1 }, LE = Z.leitura || {}, emCirc = {}, cota = (arr(LE.pavimentos)[pav.k] || {}).cota || 0, cotaProx = (arr(LE.pavimentos)[pav.k + 1] || {}).cota;
    function ex(x, z) { if (!fin(x) || !fin(z)) return; if (x < c.x0) c.x0 = x; if (x > c.x1) c.x1 = x; if (z < c.z0) c.z0 = z; if (z > c.z1) c.z1 = z; }
    arr(Z.circuitos).forEach(function (ci) { arr(ci.pontos).forEach(function (id) { emCirc[id] = 1; }); });
    arr(Z.pontos).forEach(function (p) { if ((p.pav || 0) === pav.k && p.caixaP && emCirc[p.id]) ex(Number(p.caixaP[0]), Number(p.caixaP[2])); });
    if (Z.quadro && Z.quadro.p && (Z.quadro.y == null || Math.abs(Z.quadro.y - cota) < 1.5)) ex(Number(Z.quadro.p[0]), Number(Z.quadro.p[2]));
    var tr = (Z.grafo && Z.grafo.trechos) || {};
    Object.keys(tr).forEach(function (id) { var t = tr[id]; if (!t || !t.p1 || !t.p2 || !noPav(Z, id, t, pav.k, cota, cotaProx)) return; ex(Number(t.p1.x), Number(t.p1.z)); ex(Number(t.p2.x), Number(t.p2.z)); });
    return c;
  }
  /* as paredes, os muros e os pilares do pavimento como a planta de layout da arquitetura (js/arqplantas.js FASES_MODO.layout): contorno
     largo + preenchimento claro por cima (o preenchimento cobre a metade de dentro do contorno e as emendas entre paredes). Devolve os vãos que
     abriram a parede (esses dispensam a máscara branca) — { idDoVão: 1 }. */
  function paredesArq(D, LE, pav, P, cor) {
    var DS = dep("ArqDesenho", "./arqdesenho.js"), porId = LE.porParede || {}, cortados = [], ids = {};
    var todas = arr(LE.paredesPlanta && LE.paredesPlanta.length ? LE.paredesPlanta : Object.keys(porId).map(function (k) { return porId[k]; })).filter(function (w) { return (w.pav || 0) === pav.k && arr(w.pts).length >= 3; });
    var porIdT = {}; todas.forEach(function (w) { porIdT[w.id] = w; });
    var vs = arr(LE.vaos).filter(function (v) { return (v.pav || 0) === pav.k; }).map(function (v) {
      var w = porIdT[v.parede] || porId[v.parede]; if (!w || !fin(w.cx) || !fin(w.cz)) return null;
      var r = Number(w.rotY) || 0, u = [Math.cos(r), -Math.sin(r)];
      return { id: v.id, parede: v.parede, largura: v.largura, x: w.cx + u[0] * (Number(v.t) || 0), z: w.cz + u[1] * (Number(v.t) || 0) };
    }).filter(Boolean);
    var retas = todas.filter(function (w) { return !w.arco; }), curvas = todas.filter(function (w) { return !!w.arco; });
    /* ⚠ só as retas passam pela emenda e pelo recorte: os dois refazem a parede como retângulo (retCaixa) e achatariam a curva */
    if (DS && DS.emendarParedes) { try { retas = DS.emendarParedes(retas); } catch (eE) { /* sem emenda: as pontas de sempre */ } }
    if (DS && DS.cortarParedesNosVaos) { try { retas = DS.cortarParedesNosVaos(retas, vs, cortados); } catch (eC) { cortados = []; } }
    var polis = retas.concat(curvas).map(function (w) { return arr(w.pts).map(function (q) { return P(q[0], q[1]); }); });
    polis.forEach(function (q) { D.poli(q, "ELE-ARQ-PAR", true, cm("ELE-ARQ-PAR")); });
    polis.forEach(function (q) { D.cheio(q, cor || "#d9d9d9", cm("ELE-ARQ")); });
    arr(LE.pilaresPlanta).filter(function (p) { return (p.pav || 0) === pav.k && arr(p.pts).length >= 3; }).forEach(function (p) {
      var q = p.pts.map(function (q0) { return P(q0[0], q0[1]); }); D.cheio(q, "#8c8c8c", cm("ELE-ARQ")); D.poli(q, "ELE-ARQ", true, cm("ELE-ARQ"));
    });
    cortados.forEach(function (v) { ids[v.id] = 1; });
    return ids;
  }
  /* O NÚCLEO DA PLANTA ELÉTRICA no estilo do modelo aprovado (ligação ponto a ponto em arco, chamada horizontal com as marcas coloridas de cada
     condutor e o número do circuito, símbolo na face da parede, rótulo do ponto, bloco do ambiente). Desenha em D com P(x, z) = [ox + (x − x0)·k,
     oy + (z − z0)·k] (mm de papel). o = { k, x0, z0, ox, oy, areaD: [x0, y0, x1, y1] (onde rótulos e chamadas podem ir), estado (letras de
     comando), paredesArq (paredes como na arquitetura), corParede, tmin (piso de texto, mm), dnDe(a, b) → texto do diâmetro que foge da nota,
     marca(seção) → avisado no começo de cada seção: arquitetura, eletrodutos, simbolos, fiacao, ambientes, textos }. Quem usa: a folha antiga
     (folhaPlantaRef) e a planta em primitivas da prancha fundida e da vista do BIM (js/eleprancharef.js plantaPrimitivas). */
  /* a seção que a nota dá como "não cotada": a mais usada; no empate vale 2,5 (a das tomadas) e, sem ela, a menor.
     ⚠ Sem a regra de empate, 3 chuveiros em 4 mm² contra 3 circuitos em 2,5 punham "fios não cotados: 4,0" na nota */
  function secaoMaisUsada(lista) {
    var m = {}, best = 0, n = 0;
    arr(lista).forEach(function (v) { var s = Number(v) || 0; if (s) m[s] = (m[s] || 0) + 1; });
    Object.keys(m).map(Number).sort(function (a, b) { return a - b; }).forEach(function (s) { if (m[s] > n || (m[s] === n && s === 2.5)) { n = m[s]; best = s; } });
    return best || 2.5;
  }
  function plantaRef(D, Z, pav, o) {
    o = o || {};
    var ant = TMIN_PL; TMIN_PL = fin(o.tmin) ? o.tmin : 0;
    /* RODADA 11 (19/12/2026): com `o.etapas` a planta é calculada em FATIAS (setTimeout 0 entre elas, ver plantaPrimitivas em js/eleprancharef.js) e entre
       uma fatia e outra roda o resto do app. O TMIN_PL é deste módulo e vale só DURANTE o cálculo: cada fatia entra por `etapas.com`, que o põe e o devolve. */
    if (o.etapas) {
      var tmP = TMIN_PL;
      o.etapas.com = function (fn) { var a1 = TMIN_PL; TMIN_PL = tmP; try { return fn(); } finally { TMIN_PL = a1; } };
    }
    try { return plantaRefCorpo(D, Z, pav, o); } finally { TMIN_PL = ant; }
  }
  function plantaRefCorpo(D, Z, pav, o) {
    var A0 = AP(), LE = Z.leitura || {}, ERc = dep("EleRegras", "./eleregras.js"), C0 = critObra(Z, ERc), ER0 = ERc;
    var walls = Object.keys(LE.porParede || {}).map(function (k) { return LE.porParede[k]; }).filter(function (w) { return (w.pav || 0) === pav.k && arr(w.pts).length >= 3; });
    var ambs = arr(LE.ambientes).filter(function (x) { return (x.pav || 0) === pav.k; });
    var k = o.k, x0 = o.x0, z0 = o.z0, ox = o.ox, oy = o.oy, areaD = o.areaD, marca = typeof o.marca === "function" ? o.marca : function () {}, rapidoPl = !!o.rapido;
    var dePeca = typeof o.peca === "function" ? o.peca : function () {};   /* de que peça é o que se desenha agora (só a vista do BIM usa) */
    function P(x, z) { return [ox + (x - x0) * k, oy + (z - z0) * k]; }
    /* arquitetura: paredes cinza cheias; área externa/coberta tracejada; vãos abrem a parede */
    marca("arquitetura");
    /* PAREDES DA ARQUITETURA (18/12/2026, pente fino): na prancha fundida a planta usa a MESMA fonte e o mesmo filtro de fase das pranchas de
       arquitetura (planta de layout = existente + nova; demolida fora), com os MUROS (as paredes de divisa da casa geminada: sem eles sumia a
       parede debaixo do estar e os cantos da suíte, da cozinha e do jantar), os pilares e as pontas emendadas (ArqDesenho.emendarParedes) e
       recortadas nos vãos (cortarParedesNosVaos). Sem o pedido (prancha antiga), as paredes de sempre. */
    var vaoCortado = o.paredesArq ? paredesArq(D, LE, pav, P, o.corParede) : null;
    if (!vaoCortado) walls.forEach(function (w) { var q = w.pts.map(function (p0) { return P(p0[0], p0[1]); }); D.cheio(q, "#a8a8a8", cm("ELE-ARQ")); D.poli(q, "ELE-ARQ", true, cm("ELE-ARQ")); });
    ambs.forEach(function (x) { if (x.cls && x.cls.grupo === "externa") D.poli(arr(x.pts).map(function (p0) { return P(p0[0], p0[1]); }), "ELE-AREXT", true, cm("ELE-AREXT")); });
    arr(LE.vaos).forEach(function (v) {
      if ((v.pav || 0) !== pav.k) return;
      var w = (LE.porParede || {})[v.parede]; if (!w) return;
      var r = Number(w.rotY) || 0, u = [Math.cos(r), -Math.sin(r)], nn = [Math.sin(r), Math.cos(r)], m = [w.cx + u[0] * v.t, w.cz + u[1] * v.t], hw = v.largura / 2, he = (w.espessura || 0.15) / 2 + 0.005;
      var q = [[m[0] - u[0] * hw - nn[0] * he, m[1] - u[1] * hw - nn[1] * he], [m[0] + u[0] * hw - nn[0] * he, m[1] + u[1] * hw - nn[1] * he], [m[0] + u[0] * hw + nn[0] * he, m[1] + u[1] * hw + nn[1] * he], [m[0] - u[0] * hw + nn[0] * he, m[1] - u[1] * hw + nn[1] * he]].map(function (p) { return P(p[0], p[1]); });
      /* a máscara branca só no vão que NÃO abriu a parede (parede oblíqua/recortada); D.cheio e não o SVG cru: a planta em primitivas grava o polígono */
      if (!vaoCortado) D.s.push('<polygon points="' + q.map(function (p) { return n(p[0]) + "," + n(p[1]); }).join(" ") + '" fill="#fff" stroke="none"/>');
      else if (!vaoCortado[v.id]) D.cheio(q, "#ffffff", cm("ELE-ARQ"));
      L(D, q[0][0], q[0][1], q[3][0], q[3][1], "ELE-ARQ"); L(D, q[1][0], q[1][1], q[2][0], q[2][1], "ELE-ARQ");
      if (v.tipo === "janela") L(D, (q[0][0] + q[3][0]) / 2, (q[0][1] + q[3][1]) / 2, (q[1][0] + q[2][0]) / 2, (q[1][1] + q[2][1]) / 2, "ELE-ARQ");
      /* ⚠ o VÃO LIVRE (tipo "vao", eleauto: família com abertura e sem esquadria) não tem folha: sem arco. Roteiro (18/12/2026): quando o
         vão livre entrou na lista dos vãos, a planta da casa de teste desenhou um arco de porta de 3,9 m atravessando a área gourmet */
      else if (v.tipo !== "vao" && !/correr/i.test(txt(v.famId)) && !v.correr) {
        /* folha e arco da porta de giro: a MESMA convenção do desenho de planta do BIM (js/arqdesenho.js vaosPlanta): Abre_para_fora -> a folha abre para +normal; Mao_direita -> dobradiça em +u */
        var lado = v.abreFora ? 1 : -1, sH = v.maoDireita ? 1 : -1;
        function Qd(a1, b1) { return P(m[0] + u[0] * a1 + nn[0] * b1, m[1] + u[1] * a1 + nn[1] * b1); }
        var Hd = Qd(sH * hw, 0), tipd = Qd(sH * hw, lado * v.largura), arc = [];
        L(D, Hd[0], Hd[1], tipd[0], tipd[1], "ELE-ARQ");
        for (var ia = 0; ia <= 14; ia++) { var ta = ia / 14 * Math.PI / 2; arc.push(Qd(sH * (hw - v.largura * Math.sin(ta)), lado * v.largura * Math.cos(ta))); }
        D.poli(arc, "ELE-ARQ", false, cm("ELE-ARQ"));
      }
    });
    var G = Z.grafo || {}, tr = G.trechos || {}, cota = (arr(LE.pavimentos)[pav.k] || {}).cota || 0, cotaProx = (arr(LE.pavimentos)[pav.k + 1] || {}).cota;
    var lc = letrasComando(Z, o.estado), letras = lc.mapa, vaInt = vaInteiro(Z), legUso = {}, byId = {}, circDe = {}, uso = { el: 0, elp: 0, sb: 0, cond: 0, cp: 0, qd: 0 }, nLig = 0, nTronco = 0;
    arr(Z.circuitos).forEach(function (ci) { byId[ci.id] = ci; arr(ci.pontos).forEach(function (id) { circDe[id] = ci.id; }); });
    Object.keys(tr).forEach(function (id) {   /* o que o modelo 3D tem no pavimento, só para a legenda */
      var t = tr[id]; if (!t || !t.p1 || !t.p2) return;
      if (!noPav(Z, id, t, pav.k, cota, cotaProx)) return;
      if (Math.abs(Number(t.p1.x) - Number(t.p2.x)) + Math.abs(Number(t.p1.z) - Number(t.p2.z)) < 0.02) uso.sb++; else if (t.aplicacao === "piso") uso.elp++; else uso.el++;
    });
    function dist2(p1, p2) { return Math.sqrt(Math.pow(p2[0] - p1[0], 2) + Math.pow(p2[1] - p1[1], 2)); }
    /* ---------- geometria do traçado: o que vem do modelo está em metros; o que é desenho, em mm de papel ---------- */
    function distSeg(c0, s1, s2) { var dx = s2[0] - s1[0], dy = s2[1] - s1[1], L2 = dx * dx + dy * dy || 1e-9, tt = Math.max(0, Math.min(1, ((c0[0] - s1[0]) * dx + (c0[1] - s1[1]) * dy) / L2)); return Math.hypot(c0[0] - (s1[0] + tt * dx), c0[1] - (s1[1] + tt * dy)); }
    function pip(pt, poly) {
      var ins = false;
      for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) { var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1]; if (((yi > pt[1]) !== (yj > pt[1])) && (pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi)) ins = !ins; }
      return ins;
    }
    /* dPoly(pt, poly) < lim, sem medir até o fim: para na primeira aresta perto, e só tira a raiz quando o quadrado está no limite */
    function perto(pt, poly, lim) {
      var l2 = lim * lim * 1.01, x = pt[0], y = pt[1];
      for (var i = 0, n = poly.length; i < n; i++) {
        var a = poly[i], b = poly[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], L2 = dx * dx + dy * dy || 1e-9, t = ((x - a[0]) * dx + (y - a[1]) * dy) / L2; if (t < 0) t = 0; else if (t > 1) t = 1;
        var ex = x - (a[0] + t * dx), ey = y - (a[1] + t * dy); if (ex * ex + ey * ey < l2 && Math.hypot(ex, ey) < lim) return true;
      }
      return false;
    }
    function dPoly(pt, poly) { var m = 1e9; for (var i = 0; i < poly.length; i++) m = Math.min(m, distSeg(pt, poly[i], poly[(i + 1) % poly.length])); return m; }
    var arestas = [];
    walls.forEach(function (w) { var q = w.pts; for (var i2 = 0; i2 < q.length; i2++) { var u1 = q[i2], v1 = q[(i2 + 1) % q.length]; if (Math.abs(u1[0] - v1[0]) + Math.abs(u1[1] - v1[1]) > 0.05) arestas.push([u1, v1, Number(w.espessura) || 0.15]); } });
    /* o ambiente que CONTÉM o ponto; se o ponto está na espessura da parede (caixa embutida), o de borda mais perto (empate: o do próprio ponto) */
    function ambDe(px, pz, pref) {
      var found = null, best = null, bd = 1e9;
      ambs.forEach(function (x) {
        var pl = arr(x.pts); if (pl.length < 3) return;
        if (pip([px, pz], pl) && (!found || x.id === pref)) found = x;
        var d = dPoly([px, pz], pl); if (d < bd - 0.03 || (Math.abs(d - bd) <= 0.03 && x.id === pref)) { bd = d; best = x; }
      });
      return found || (bd < 0.4 ? best : null);
    }
    /* a FACE da parede do ponto: a aresta de parede mais perto cuja normal, para o lado do ambiente que contém o ponto, entra nesse ambiente; sem parede a 25 cm = null (ponto livre, sem caixinha) */
    function face(px, pz, am, fora) {
      var best = null, bd = 1e9;
      arestas.forEach(function (e) {
        var dx = e[1][0] - e[0][0], dz = e[1][1] - e[0][1], L2 = dx * dx + dz * dz, Lm = Math.sqrt(L2), t = Math.max(0, Math.min(1, ((px - e[0][0]) * dx + (pz - e[0][1]) * dz) / L2));
        var fx = e[0][0] + t * dx, fz = e[0][1] + t * dz, d = Math.sqrt(Math.pow(px - fx, 2) + Math.pow(pz - fz, 2));
        if (d >= bd) return;
        var nx = -dz / Lm, nz = dx / Lm, sg;
        if (am) { if (pip([fx + nx * 0.12, fz + nz * 0.12], am.pts)) sg = 1; else if (pip([fx - nx * 0.12, fz - nz * 0.12], am.pts)) sg = -1; else return; }
        else { sg = (nx * (px - fx) + nz * (pz - fz)) >= 0 ? 1 : -1; if (fora) sg = -sg; }   /* (fora: o ponto está NA espessura da parede — a frente é a face, não o miolo) */
        bd = d; best = { fx: fx, fz: fz, nx: nx * sg, nz: nz * sg, ed: e, t: t * Lm };
      });
      return best && bd <= 0.25 ? best : null;
    }
    function condMax(ci) {
      var o = { F: 0, N: 0, PE: 0, R: 0 }, any = false;
      Object.keys(ci && ci.cond || {}).forEach(function (t) { var q2 = ci.cond[t]; any = true; o.F = Math.max(o.F, q2.F || 0); o.N = Math.max(o.N, q2.N || 0); o.PE = Math.max(o.PE, q2.PE || 0); o.R = Math.max(o.R, q2.R || 0); });
      return any ? o : null;
    }
    function obbF(q, ang, x0, x1, y0, y1) { var c0 = Math.cos(ang), s0 = Math.sin(ang), cl = (x0 + x1) / 2, cv = (y0 + y1) / 2; return { t: "o", c: [q[0] + cl * c0 - cv * s0, q[1] + cl * s0 + cv * c0], u: [c0, s0], v: [-s0, c0], hu: (x1 - x0) / 2, hv: (y1 - y0) / 2 }; }
    function raioF(f) { return f.t === "c" ? f.r : Math.sqrt(f.hu * f.hu + f.hv * f.hv); }
    function dentroF(pt, f, inf) {
      if (f.t === "c") return dist2(pt, f.c) < f.r + inf;
      var dx = pt[0] - f.c[0], dy = pt[1] - f.c[1], lim0 = f.hu + f.hv + inf;
      if (dx > lim0 || dx < -lim0 || dy > lim0 || dy < -lim0) return false;
      return Math.abs(dx * f.u[0] + dy * f.u[1]) < f.hu + inf && Math.abs(dx * f.v[0] + dy * f.v[1]) < f.hv + inf;
    }
    /* distância, a partir do centro c0 e na direção d (unitária), até a SAÍDA da forma do nó (a linha toca a borda do símbolo, nunca entra) */
    function saidaF(f, c0, d) {
      if (f.t === "c") return f.r + 0.3;
      var ox = c0[0] - f.c[0], oy = c0[1] - f.c[1], ol = ox * f.u[0] + oy * f.u[1], ov = ox * f.v[0] + oy * f.v[1], dl = d[0] * f.u[0] + d[1] * f.u[1], dv = d[0] * f.v[0] + d[1] * f.v[1], t = 1e9;
      if (Math.abs(dl) > 1e-9) t = Math.min(t, ((dl > 0 ? f.hu : -f.hu) - ol) / dl);
      if (Math.abs(dv) > 1e-9) t = Math.min(t, ((dv > 0 ? f.hv : -f.hv) - ov) / dv);
      return Math.max(0, t) + 0.3;
    }
    /* fios por papel da ligação (tetos de marcas por tipo; o número real vem do ci.cond do modelo): tronco e tomada = fase, neutro, terra; interruptor-luz = fase e retorno; luz-luz = neutro, terra e retorno */
    var CAP_FNP = { F: 2, N: 2, PE: 2 };
    var coinc = [], simbolos = [], nodes = {}, nodeAmbId = {}, gruposParede = {}, porCirc = {}, rotPts = [], qdTexto = null;
    /* os símbolos: posição na face (ou livre), forma (para as linhas não atravessarem) e nó do grafo */
    var famDe = {}; arr(o.estado && o.estado.familias).forEach(function (f) { if (f && f.id != null) famDe[String(f.id)] = f; });
    arr(Z.pontos).forEach(function (p) {
      if ((p.pav || 0) !== pav.k || !p.caixaP || !circDe[p.id]) return;
      var cid = circDe[p.id], px = p.caixaP[0], pz = p.caixaP[2], Pp = P(px, pz), am = ambDe(px, pz, p.amb), amb0 = ambs.filter(function (x0) { return x0.id === p.amb; })[0];
      /* ⚠ 18/12/2026 (pente fino da planta elétrica): arandela é luminária baixa ENCOSTADA numa parede (face a até 25 cm). No pé-direito duplo de uma reforma
         as luminárias do forro alto (altura contada do pavimento de cima, 2,77 m) caíam como "baixas" no meio da sala: viravam arandela
         sem parede, desenhadas EM CIMA da luminária do forro baixo no mesmo X,Z, e as ligações delas, presas dentro do outro símbolo, saíam em
         zigue-zague. Longe de parede, luminária é sempre de teto (ou pendente) */
      var hh1 = fin(p.h) ? p.h : 0.3, fitaP = p.kind === "luz" && !!famDe[p.id] && ES.ehFita(famDe[p.id].famId), parede = !fitaP && p.kind === "luz" && !!(amb0 && fin(amb0.pe) && fin(p.h) && hh1 < amb0.pe - 0.3) && !!face(px, pz, am);
      /* ⚠ a arandela de FORA (a da fachada, sem ambiente no modelo — 18/12/2026): baixa (até 2,50 m do piso) e com a caixa DENTRO da espessura de uma
         parede é luminária de parede, voltada para fora (a face mais perto da caixa, a externa). Antes saía como ponto de teto: um círculo de 4,2 mm por cima
         do interruptor da porta, e a ligação da luminária da sala até o interruptor entrava nele (test-ele-pranchas, defeito 2) */
      var extP = p.kind === "luz" && !amb0 && fin(p.h) && hh1 < 2.5 && walls.some(function (w) { return arr(w.pts).length >= 3 && pip([px, pz], w.pts); }) && !!face(px, pz, null, true);
      if (extP) parede = true;   /* (sm.fora: o diagnóstico da planta confere que a frente dele NÃO cai em ambiente nenhum) */
      /* ⚠ ponto sem ambiente no modelo (amb vazio): vale o ambiente onde ele está desenhado. Antes ficava sem ligação nenhuma — no pé-direito
         duplo de uma reforma um interruptor e uma luminária do forro alto saíam soltos na planta */
      var sm = { p: p, cid: cid, am: am, ambE: p.amb || (am ? am.id : null), parede: parede, fora: !!extP, nrm: [1, 0], ang: 0, caixa: false, t: 0, edge: -1, real: Pp, piso: false };
      (porCirc[cid] = porCirc[cid] || { amb: {} }).amb[sm.ambE] = 1;
      if (fitaP) {
        /* ⚠ a sanca tem UM ponto de luz (o driver, no começo do 1º lado: js/eleauto.js), mas cada lado é uma família e chega aqui como ponto. Os lados do mesmo circuito
           saem num círculo só, com a potência somada: quatro círculos diziam quatro pontos para ligar (29/12/2026) */
        var fS = famDe[p.id], sS = txt(fS.inst && fS.inst.Sanca), li = !sS ? null : simbolos.filter(function (o) { return o.fitas && o.sanca === sS && o.cid === cid; })[0];
        if (li) { li.vaFita += vaInt[p.id] != null ? vaInt[p.id] : (fin(p.va) ? p.va : 0); nodes[p.id] = nodes[li.p.id]; return; }
        sm.fitas = sS ? Object.keys(famDe).map(function (i1) { return famDe[i1]; }).filter(function (g) { return ES.ehFita(g.famId) && txt(g.inst && g.inst.Sanca) === sS; }) : [fS]; sm.sanca = sS;   /* pela família, não pelos pontos: a tira sai inteira mesmo quando só o driver é ponto */ sm.vaFita = vaInt[p.id] != null ? vaInt[p.id] : (fin(p.va) ? p.va : 0);
      }
      if (p.kind === "luz" && !parede) {
        /* v2.3: duas luminárias no MESMO lugar (ambientes sobrepostos no modelo — o CLOSET em dobro da Reforma Casa 487) saem UMA vez na planta;
           o aviso vai para o relatório (diag.coincidentes), nunca para a folha */
        var dup = simbolos.filter(function (o) { return o.p.kind === "luz" && !o.parede && o.p.caixaP && Math.hypot(o.p.caixaP[0] - px, o.p.caixaP[2] - pz) < 0.03 && Math.abs(o.p.caixaP[1] - p.caixaP[1]) < 0.1; })[0];   /* < 3 cm NO MODELO e na mesma altura: a mesma luminária em dobro; spots de sanca a 10 cm continuam dois, e duas luminárias no mesmo X,Z em alturas diferentes (forro baixo e forro alto do pé-direito duplo) também */
        if (dup) { nodes[p.id] = nodes[dup.p.id]; coinc.push([dup.p.id, p.id]); return; }
        /* luminária real a menos de um símbolo de outra no papel: desenha as duas, a segunda deslocada ao lado (nenhum ponto some) */
        for (var vz = 0; vz < 6 && simbolos.some(function (o) { return o.p.kind === "luz" && !o.parede && Math.hypot(o.q[0] - Pp[0], o.q[1] - Pp[1]) < 8.6; }); vz++) Pp = [Pp[0] + 12, Pp[1]];   /* 12 mm (eram 8,8, círculos colados): sobra 3,6 mm para a ligação entre as duas aparecer */
        sm.q = Pp; sm.o = Pp; sm.cen = Pp; sm.forma = { t: "c", c: Pp, r: 4.2 };
      }
      else {
        var fc = extP ? face(px, pz, null, true) : face(px, pz, am), cs = p.kind === "interruptor" ? 3.0 : 2.8;
        if (fc) { sm.caixa = true; sm.q = P(fc.fx, fc.fz); sm.ang = Math.atan2(fc.nz, fc.nx); sm.nrm = [fc.nx, fc.nz]; sm.t = fc.t; sm.edge = arestas.indexOf(fc.ed); }
        else sm.q = [Pp[0] - cs, Pp[1]];   /* ponto longe da parede: a posição real do modelo, sem a caixinha */
        /* a caixinha fica DENTRO da espessura da parede, encostada na face; o símbolo começa na face e projeta para o ambiente (origem de desenho recuada 1,55 mm) */
        sm.o = sm.caixa ? [sm.q[0] - sm.nrm[0] * 1.55, sm.q[1] - sm.nrm[1] * 1.55] : sm.q; sm.fim = sm.caixa ? [sm.q[0] - sm.nrm[0] * 0.4, sm.q[1] - sm.nrm[1] * 0.4] : null;
        sm.cen = [sm.o[0] + sm.nrm[0] * cs, sm.o[1] + sm.nrm[1] * cs];
        var xi = sm.caixa ? 0.45 : 1.1;
        if (p.kind === "luz") sm.forma = obbF(sm.o, sm.ang, xi, 4.7, -2.8, 2.8);
        else if (p.kind === "interruptor") {
          /* ⚠ 18/12/2026 (pente fino da planta elétrica): dois interruptores simples na MESMA caixa (ou a menos de 15 cm na mesma face) saíam como dois
             símbolos um em cima do outro, com "13d" sobre "13e" (a conferência da folha acusou o par). Viram UM conjunto: um símbolo com os
             módulos dos dois, cada um com o seu circuito ("13d" e "13e", ou "14r" e "13s"); as ligações de cada um saem do mesmo símbolo */
          /* ⚠ só o MESMO tipo de símbolo (18/12/2026, revisão adversarial): o conjunto é desenhado com o símbolo do primeiro — juntar um simples com
             um three-way/four-way (s com i/m) apagava o símbolo do outro na planta */
          var tpI = intTipo(p).tipo;
          var irm = tpI === "p" ? null : simbolos.filter(function (o) { return o.p.kind === "interruptor" && intTipo(o.p).tipo === tpI && o.caixa === sm.caixa && o.edge === sm.edge && Math.hypot(o.p.caixaP[0] - px, o.p.caixaP[2] - pz) < 0.15; })[0];
          if (irm) { (irm.junto = irm.junto || []).push(sm); nodes[p.id] = nodes[irm.p.id]; return; }
          sm.forma = obbF(sm.o, sm.ang, xi, 6.2, -2.6, 2.6);
        }
        else if (p.kind === "tue") sm.forma = obbF(sm.o, sm.ang, xi, 5.4, -1.5, 1.5);
        else { sm.piso = /piso/.test(txt(p.famId)) || hh1 < 0.1; sm.forma = obbF(sm.o, sm.ang, xi, sm.piso ? 5.9 : 5.4, sm.piso ? -2.1 : -1.9, sm.piso ? 2.1 : 1.9); }
      }
      simbolos.push(sm);
      nodes[p.id] = { id: p.id, c: sm.cen, f: sm.forma, R: raioF(sm.forma) + 1.2, circ: p.kind === "luz" && !parede, sm: sm, fim: sm.fim || null };
    });
    /* o nó de cada ambiente = a 1ª luminária (a de teto ou de parede); sem luminária no circuito, um ponto virtual */
    ambs.forEach(function (x) {
      var luz = arr(Z.pontos).filter(function (p) { return p.kind === "luz" && p.amb === x.id && p.caixaP && (p.pav || 0) === pav.k; })[0];
      if (luz && nodes[luz.id]) nodeAmbId[x.id] = luz.id;
      else { var cp = luz ? P(luz.caixaP[0], luz.caixaP[2]) : P(x.cx, x.cz), vid = "V:" + x.id; nodes[vid] = { id: vid, c: cp, f: { t: "c", c: cp, r: 0 }, R: 0, circ: false }; nodeAmbId[x.id] = vid; }
    });
    var qdFace = Z.quadro && Z.quadro.p && (Z.quadro.y == null || Math.abs(Z.quadro.y - cota) < 1.5) ? face(Z.quadro.p[0], Z.quadro.p[2], ambDe(Z.quadro.p[0], Z.quadro.p[2], Z.quadro.amb)) : null;
    var qdPos = Z.quadro && Z.quadro.p && (Z.quadro.y == null || Math.abs(Z.quadro.y - cota) < 1.5) ? (qdFace ? P(qdFace.fx, qdFace.fz) : P(Z.quadro.p[0], Z.quadro.p[2])) : null;
    var qdAj = qdPos && qdFace ? [qdPos[0] + qdFace.nx * 3.2, qdPos[1] + qdFace.nz * 3.2] : qdPos;
    if (qdAj) nodes.QD = { id: "QD", c: qdAj, f: { t: "c", c: qdAj, r: 2.4 }, R: 4.8, circ: false, fim: qdFace ? [qdPos[0] + qdFace.nx * 0.3, qdPos[1] + qdFace.nz * 0.3] : null };   /* fim: o feixe chega na face do quadro (antes parava no ar, a 2,4 mm dele) */
    /* ---------- o GRAFO: no máximo UMA ligação entre dois nós; os circuitos que dividem o trecho vão nela ---------- */
    var edges = {};
    function cm1(cid, caps, papel) { var o = {}, c = {}; Object.keys(caps).forEach(function (t) { c[t] = caps[t]; }); o[cid] = { c: c, papel: papel }; return o; }
    function mescla(dst, src) { Object.keys(src).forEach(function (c0) { var d = dst[c0] || (dst[c0] = { c: {}, papel: src[c0].papel }); if (d.papel !== src[c0].papel) d.papel = "misto"; Object.keys(src[c0].c).forEach(function (t) { d.c[t] = Math.max(d.c[t] || 0, src[c0].c[t]); }); }); }
    function addEdge(a, b, cmap, dir) {
      if (a === b || !nodes[a] || !nodes[b]) return;
      var kk = a < b ? a + "|" + b : b + "|" + a, e = edges[kk];
      if (!e) e = edges[kk] = { a: a, b: b, circ: {}, dir: dir };
      mescla(e.circ, cmap);
    }
    function uniao(maps) { var o = {}; maps.forEach(function (m0) { mescla(o, m0); }); return o; }
    /* luminárias que o módulo do interruptor comanda (pelo vínculo do modelo; sem vínculo, as do ambiente) */
    function luzesDoInt(sm) {
      var mods = lc.modulos[sm.p.id] || [], o = [];
      arr(Z.pontos).forEach(function (p) { if (p.kind === "luz" && (p.pav || 0) === pav.k && nodes[p.id] && (nodes[p.id].sm ? nodes[p.id].sm.ambE : p.amb) === sm.ambE && mods.indexOf(letras[p.id]) >= 0) o.push(p.id); });
      return o;
    }
    /* ⚠ interruptores de TIPOS diferentes na mesma caixa (2ª revisão, 18/12/2026): simples e three-way (ou four-way) saíam cada um com o seu
       símbolo, mas um sobre o outro — centros a 3,2 mm, meia-largura de 2,6 mm, 2 mm de sobreposição a 1:50. Com a forma FINAL de cada um (a do
       simples tem o círculo de um lado, conforme a luminária), o segundo desliza AO LONGO DA PAREDE (para o lado em que está no modelo) até não
       tocar o vizinho, com 0,6 mm de folga; cada um fica com o símbolo do seu tipo e o nó das ligações acompanha */
    var intFeitos = [];
    function afastaInt(sm) {
      var tg = [-sm.nrm[1], sm.nrm[0]], ar0 = arestas[sm.edge], dl = ar0 ? Math.hypot(ar0[1][0] - ar0[0][0], ar0[1][1] - ar0[0][1]) : 0, nd0 = nodes[sm.p.id], FOLGA = 0.6;
      function mov(a, mv) { return a ? [a[0] + mv[0], a[1] + mv[1]] : a; }
      for (var vi = 0; vi < 6; vi++) {
        var f = sm.forma, viz = intFeitos.filter(function (o) {
          if (o.edge !== sm.edge || !o.forma || o.forma.t !== "o") return false;
          var g = o.forma, dd = [f.c[0] - g.c[0], f.c[1] - g.c[1]];
          return Math.abs(dd[0] * tg[0] + dd[1] * tg[1]) < f.hv + g.hv + FOLGA - 1e-6 && Math.abs(dd[0] * sm.nrm[0] + dd[1] * sm.nrm[1]) < f.hu + g.hu;
        })[0];
        if (!viz) break;
        var g = viz.forma, dv = (f.c[0] - g.c[0]) * tg[0] + (f.c[1] - g.c[1]) * tg[1], dm = (sm.p.caixaP[0] - viz.p.caixaP[0]) * tg[0] + (sm.p.caixaP[2] - viz.p.caixaP[2]) * tg[1];
        var sgV = Math.abs(dv) > 1e-6 ? (dv > 0 ? 1 : -1) : (dm < 0 ? -1 : 1), dsl = sgV * (f.hv + g.hv + FOLGA) - dv, mv = [tg[0] * dsl, tg[1] * dsl];
        sm.q = mov(sm.q, mv); sm.o = mov(sm.o, mv); sm.cen = mov(sm.cen, mv); sm.fim = mov(sm.fim, mv); f.c = mov(f.c, mv);
        if (dl > 0) sm.t += (mv[0] * (ar0[1][0] - ar0[0][0]) + mv[1] * (ar0[1][1] - ar0[0][1])) / dl / o.k;   /* a posição na parede (m) acompanha */
        if (nd0) { nd0.c = sm.cen; nd0.f = f; nd0.fim = sm.fim || null; if (nd0.disco) nd0.disco.c = mov(nd0.disco.c, mv); }
      }
      intFeitos.push(sm);
    }
    simbolos.forEach(function (sm) {
      var p = sm.p, nd = nodeAmbId[sm.ambE]; if (!nd) return;
      if (p.kind === "luz") { if (p.id !== nd) addEdge(nd, p.id, cm1(sm.cid, { N: 2, PE: 2, R: 1 }, "luz"), "b"); return; }
      if (p.kind === "interruptor") {
        var cm0 = luzesDoInt(sm), alvo = nd, bd0 = 1e9;
        cm0.forEach(function (id) { var d0 = dist2(nodes[id].c, sm.cen); if (d0 < bd0) { bd0 = d0; alvo = id; } });
        sm.alvo = alvo;
        if (intTipo(p).nm === 1 && intTipo(p).tipo !== "p") {
          /* o círculo do interruptor simples fica do lado OPOSTO ao da luminária que ele comanda; a forma (para as ligações não passarem) acompanha */
          var ndA = nodes[alvo], lyA = ndA ? (ndA.c[0] - sm.o[0]) * (-Math.sin(sm.ang)) + (ndA.c[1] - sm.o[1]) * Math.cos(sm.ang) : 0;
          sm.latFlip = lyA < 0;
          sm.forma = obbF(sm.o, sm.ang, sm.caixa ? 0.45 : 1.1, 6.0, sm.latFlip ? -1.0 : -4.2, sm.latFlip ? 4.2 : 1.0); nodes[p.id].f = sm.forma;
          var syD = sm.latFlip ? 1 : -1; nodes[p.id].disco = { c: [sm.o[0] + Math.cos(sm.ang) * 4.2 - Math.sin(sm.ang) * 2.5 * syD, sm.o[1] + Math.sin(sm.ang) * 4.2 + Math.cos(sm.ang) * 2.5 * syD], r: 1.5 };
        }
        if (sm.caixa) afastaInt(sm);
        addEdge(alvo, p.id, cm1(sm.cid, { F: 2, R: intTipo(p).tipo === "p" ? 2 : 1 }, "interruptor"), "b");
        /* os módulos do outro interruptor da mesma caixa: a ligação de cada um sai do símbolo do conjunto até a luminária que ele comanda */
        arr(sm.junto).forEach(function (j) {
          var alvoJ = nodeAmbId[j.ambE] || alvo, bdJ = 1e9;
          luzesDoInt(j).forEach(function (id) { var d0 = dist2(nodes[id].c, sm.cen); if (d0 < bdJ) { bdJ = d0; alvoJ = id; } });
          if (alvoJ) addEdge(alvoJ, p.id, cm1(j.cid, { F: 2, R: 1 }, "interruptor"), "b");
        });
        return;
      }
      if (!sm.caixa) { addEdge(nd, p.id, cm1(sm.cid, CAP_FNP, "tomada"), "b"); return; }
      /* tomadas e pontos de força da MESMA parede são encadeados em sequência ao longo dela; só um ramo vai à luminária */
      var gk = sm.ambE + "|" + sm.edge; (gruposParede[gk] = gruposParede[gk] || []).push(sm);
    });
    /* ⚠ 29/12/2026: tomada e interruptor na MESMA prumada (a de 0,30 m debaixo do interruptor, a da bancada sobre a baixa) são um ponto só na planta, e saíam
       um símbolo em cima do outro. O segundo desliza ao longo da parede, para o lado mais curto que caiba nela, até não tocar nenhum vizinho */
    function afastaTomada(sm) {
      var ar0 = arestas[sm.edge], f = sm.forma; if (!ar0 || !f || f.t !== "o") return;
      var A1 = P(ar0[0][0], ar0[0][1]), B1 = P(ar0[1][0], ar0[1][1]), dl = dist2(A1, B1) || 1e-9, tg = [(B1[0] - A1[0]) / dl, (B1[1] - A1[1]) / dl], s0 = (f.c[0] - A1[0]) * tg[0] + (f.c[1] - A1[1]) * tg[1];
      var viz = intFeitos.filter(function (o) { return o.edge === sm.edge && o.forma && o.forma.t === "o"; }).map(function (o) { return { s: (o.forma.c[0] - A1[0]) * tg[0] + (o.forma.c[1] - A1[1]) * tg[1], m: o.forma.hv + f.hv }; });
      function toca(s, fl) { return viz.some(function (v) { return Math.abs(s - v.s) < v.m + fl - 1e-6; }); }
      if (toca(s0, 0)) {
        var cand = []; viz.forEach(function (v) { [v.s + v.m + 0.6, v.s - v.m - 0.6].forEach(function (s) { if (s > f.hv && s < dl - f.hv && !toca(s, 0.5)) cand.push(s); }); });
        cand.sort(function (u, v) { return Math.abs(u - s0) - Math.abs(v - s0); });
        if (cand.length && Math.abs(cand[0] - s0) < 12) {
          var mv = [tg[0] * (cand[0] - s0), tg[1] * (cand[0] - s0)], nd0 = nodes[sm.p.id]; ["q", "o", "cen", "fim"].forEach(function (c0) { if (sm[c0]) sm[c0] = [sm[c0][0] + mv[0], sm[c0][1] + mv[1]]; });
          f.c = [f.c[0] + mv[0], f.c[1] + mv[1]]; sm.t += (cand[0] - s0) / o.k; if (nd0) { nd0.c = sm.cen; nd0.f = f; nd0.fim = sm.fim || null; }
        }
      }
      intFeitos.push(sm);
    }
    simbolos.forEach(function (sm) { if (sm.caixa && sm.p.kind !== "interruptor") afastaTomada(sm); });
    Object.keys(gruposParede).forEach(function (gk) {
      var gp = gruposParede[gk].sort(function (a1, b1) { return a1.t - b1.t; }), nd = nodeAmbId[gp[0].ambE], m = 0, bd = 1e9, mp = gp.map(function (s0) { return cm1(s0.cid, CAP_FNP, "tomada"); }), nG = gp.length;
      gp.forEach(function (s0, i7) { var d7 = dist2(nodes[nd].c, s0.cen); if (d7 < bd) { bd = d7; m = i7; } });
      addEdge(nd, gp[m].p.id, uniao(mp), "b");
      for (var i8 = m - 1; i8 >= 0; i8--) addEdge(gp[i8 + 1].p.id, gp[i8].p.id, uniao(mp.slice(0, i8 + 1)), "b");
      for (var i9 = m + 1; i9 < nG; i9++) addEdge(gp[i9 - 1].p.id, gp[i9].p.id, uniao(mp.slice(i9)), "b");
    });
    /* o circuito encadeado: do ambiente mais perto do QD para os outros, de luminária em luminária (um caminho só) */
    Object.keys(porCirc).sort().forEach(function (cid) {
      var ids = Object.keys(porCirc[cid].amb).filter(function (a1) { return nodeAmbId[a1]; });
      if (!ids.length) return;
      var ref = qdAj || nodes[nodeAmbId[ids[0]]].c, ord = [], rest = ids.slice();
      while (rest.length) { rest.sort(function (u, v) { return dist2(nodes[nodeAmbId[u]].c, ref) - dist2(nodes[nodeAmbId[v]].c, ref); }); var nx = rest.shift(); ord.push(nx); ref = nodes[nodeAmbId[nx]].c; }
      if (qdAj) addEdge("QD", nodeAmbId[ord[0]], cm1(cid, CAP_FNP, "tronco"), "a");
      for (var i2 = 1; i2 < ord.length; i2++) addEdge(nodeAmbId[ord[i2 - 1]], nodeAmbId[ord[i2]], cm1(cid, CAP_FNP, "tronco"), "a");
    });
    /* ⚠ A PLANTA SEGUE O ELETRODUTO DO MODELO (29/12/2026, "planta compatível com o 3D"). Até aqui a ligação era lógica: tomadas da mesma parede em corrente
       e o circuito de luminária em luminária. No modelo cada caixa pode sair direto do quadro — a planta mostrava um eletroduto que ninguém ia instalar, com a
       fiação e o diâmetro de outro, e a caixa de passagem ficava solta. Agora cada linha é um caminho de EleTracado.caminhos (caixa a caixa), com os circuitos, os
       condutores (ci.cond do trecho) e o DN dele. Dois eletrodutos entre as mesmas caixas são duas linhas (par 1, 2...). O que vai a outro pavimento
       termina na subida/descida. Sem eletroduto para a maioria dos pontos a planta segue esquemática, e o aviso diz isso. */
    var subidas = [];
    function ligacoesReais() {
      var ET0 = dep("EleTracado", "./eletracado.js"), C0r = null; if (!ET0 || !ET0.caminhos || !Object.keys(tr).length) return null;
      try { C0r = ET0.caminhos({ estado: o.estado, analise: Z }); } catch (eC) { return null; } if (!C0r || !C0r.ok || !C0r.caminhos.length) return null;
      var E2 = {}, cont = {}, tocado = {};
      function canon(id) { var n0 = nodes[id]; return n0 ? n0.id : null; }   /* dois interruptores na mesma caixa, fitas da mesma sanca: um nó só */
      function noDaPonta(t) {
        if (t.tipo === "quadro") return nodes.QD ? "QD" : null;
        if (t.ponto != null) return canon(t.ponto);
        return null;
      }
      function solto(id, q, r) { if (!nodes[id]) nodes[id] = { id: id, c: q, f: { t: "c", c: q, r: r }, R: r + 0.6, circ: false }; return id; }
      C0r.caminhos.forEach(function (c) {
        var meus = c.trechos.filter(function (t) { return tr[t] && noPav(Z, t, tr[t], pav.k, cota, cotaProx); });
        if (!meus.length) {
          /* o eletroduto corre na laje de baixo (é da outra planta) e só a caixa está aqui: a marca de descida vai encostada na caixa, dentro da parede */
          [c.de, c.para].forEach(function (t) {
            var n9 = t.ponto != null ? canon(t.ponto) : null, s9 = n9 && nodes[n9].sm; if (!s9 || tocado[n9]) return; tocado[n9] = 1;
            var q9 = s9.caixa ? [s9.q[0] - s9.nrm[0] * 2.7, s9.q[1] - s9.nrm[1] * 2.7] : [s9.q[0] + raioF(s9.forma) + 1.5, s9.q[1]], o9 = t === c.de ? c.para : c.de;
            subidas.push({ id: "SB:" + subidas.length, c: q9, sobe: o9.y > t.y, junto: true });
          });
          return;
        }
        /* a entrada (quadro -> caixas enterradas -> rua) é da implantação e do perfil: desenhada aqui, puxava a casa de 1:20 para 1:50 */
        var enterra = meus.some(function (t) { return Math.max(Number(tr[t].p1.y), Number(tr[t].p2.y)) < cota - 0.25; });
        if (enterra && [c.de, c.para].every(function (t) { return t.ponto == null; })) return;
        var inteiro = meus.length === c.trechos.length, a = noDaPonta(c.de), b = noDaPonta(c.para);
        /* a ponta que não é símbolo desta planta: a caixa ou a derivação neste pavimento, ou a subida/descida no último ponto do eletroduto aqui */
        function ponta(t, prim) {
          if (inteiro && t.tipo !== "quadro" && t.ponto == null) return solto("CX:" + (t.id || (t.x.toFixed(2) + "," + t.z.toFixed(2))), P(t.x, t.z), t.id ? 1.6 : 0.3);
          if (inteiro) return null;
          var tk = tr[prim ? meus[0] : meus[meus.length - 1]], e1 = [tk.p1, tk.p2].sort(function (u, v) { return Math.hypot(u.x - t.x, u.z - t.z) + Math.abs(u.y - t.y) - Math.hypot(v.x - t.x, v.z - t.z) - Math.abs(v.y - t.y); })[0], q = P(Number(e1.x), Number(e1.z));
          var ja = subidas.filter(function (s) { return !s.junto && dist2(s.c, q) < 2.4; })[0];
          if (!ja) { ja = { id: "SB:" + subidas.length, c: q, sobe: t.y > Number(e1.y) }; subidas.push(ja); solto(ja.id, q, 0.9); }
          return ja.id;
        }
        a = a || ponta(c.de, true); b = b || ponta(c.para, false); if (!a || !b || a === b) return;
        var circ = {}; c.circuitos.forEach(function (cid) {
          var m = { F: 0, N: 0, PE: 0, R: 0 }, tem = false, cd = (byId[cid] && byId[cid].cond) || {};
          meus.forEach(function (t) { if (!cd[t]) return; tem = true; Object.keys(m).forEach(function (x) { m[x] = Math.max(m[x], cd[t][x] || 0); }); });
          if (tem) circ[cid] = { c: m, papel: "real" };
        });
        /* a caixa de passagem com dois eletrodutos parte a linha nela */
        var seq = [a].concat(inteiro ? c.passagem.map(function (k0) { return solto("CX:" + k0.id, P(k0.x, k0.z), 1.6); }) : [], [b]);
        for (var i = 0; i + 1 < seq.length; i++) {
          var u = seq[i], v = seq[i + 1], base = u < v ? u + "|" + v : v + "|" + u; if (u === v) continue; cont[base] = (cont[base] || 0) + 1; tocado[u] = tocado[v] = 1;
          E2[cont[base] > 1 ? base + "#" + cont[base] : base] = { a: u, b: v, circ: circ, dir: "a", par: cont[base], onde: c.onde === "parede" ? "par" : c.onde, dn: c.dn, trechos: meus };
        }
      });
      Object.keys(E2).forEach(function (kk) { E2[kk].pares = cont[kk.split("#")[0]]; });
      var falta = simbolos.filter(function (s) { return nodes[s.p.id] && !tocado[nodes[s.p.id].id]; });
      if (!simbolos.length || falta.length > simbolos.length / 2) { subidas.length = 0; Object.keys(nodes).forEach(function (id) { if (/^(CX|SB):/.test(id)) delete nodes[id]; }); return null; }
      return { edges: E2, falta: falta.map(function (s) { return s.p.id; }) };
    }
    var reais = ligacoesReais(); if (reais) edges = reais.edges;
    /* uma ligação que passaria por cima de um nó (a luminária, ou um símbolo bem no caminho) é PARTIDA nele: A-C vira A-N e N-C, com os mesmos circuitos
       (elimina a linha duplicada e a sobreposta colinear: o trecho em comum fica numa linha só) */
    for (var pas = 0, mudou = !reais; mudou && pas < 10; pas++) {   /* só na esquemática: a ligação real não se parte nem se funde */
      mudou = false;
      Object.keys(edges).forEach(function (kk) {
        var e = edges[kk]; if (!e) return;
        var A = nodes[e.a], B = nodes[e.b], Lq = dist2(A.c, B.c), best = null, bp = 1e9; if (Lq < 1e-6) return;
        var ex = (B.c[0] - A.c[0]) / Lq, ey = (B.c[1] - A.c[1]) / Lq;
        Object.keys(nodes).forEach(function (id) {
          if (id === e.a || id === e.b) return;
          var N = nodes[id], pr = (N.c[0] - A.c[0]) * ex + (N.c[1] - A.c[1]) * ey, lat = Math.abs(-(N.c[0] - A.c[0]) * ey + (N.c[1] - A.c[1]) * ex);
          if (pr > 1 && pr < Lq - 1 && lat < (N.circ ? N.R : 6.0) && pr < bp) { bp = pr; best = id; }
        });
        if (!best) return;
        delete edges[kk]; addEdge(e.a, best, e.circ, e.dir); addEdge(best, e.b, e.circ, e.dir); mudou = true;
      });
      /* duas ligações que chegam ao mesmo nó quase na mesma direção (< 24 graus) viram uma só: a mais longa passa a ligar-se à ponta da mais curta (nada de duas linhas coladas na chegada) */
      Object.keys(nodes).forEach(function (nid) {
        var inc = Object.keys(edges).filter(function (k1) { return edges[k1].a === nid || edges[k1].b === nid; });
        for (var x = 0; x < inc.length; x++) for (var y = x + 1; y < inc.length; y++) {
          var e1 = edges[inc[x]], e2 = edges[inc[y]], k2 = inc[y]; if (!e1 || !e2) continue;
          var A1 = e1.a === nid ? e1.b : e1.a, B1 = e2.a === nid ? e2.b : e2.a, N0 = nodes[nid].c, a1 = nodes[A1].c, b1 = nodes[B1].c;
          var d1 = dist2(N0, a1), d2 = dist2(N0, b1); if (d1 < 1e-6 || d2 < 1e-6) continue;
          if (d1 > d2) { var tmp = e1; e1 = e2; e2 = tmp; tmp = A1; A1 = B1; B1 = tmp; k2 = inc[x]; tmp = d1; d1 = d2; d2 = tmp; }
          var cs1 = ((a1[0] - N0[0]) * (b1[0] - N0[0]) + (a1[1] - N0[1]) * (b1[1] - N0[1])) / (d1 * d2);
          if (cs1 < Math.cos(24 * Math.PI / 180) || A1 === B1) continue;
          var tgt = e2.dir === "a" ? e2.a : e2.b;
          delete edges[k2]; addEdge(A1, B1, e2.circ, tgt === B1 ? "b" : "a"); mudou = true;
        }
      });
    }
    /* obstáculos: os nós (com folga); a ligação que passaria por cima de um símbolo contorna com uma curva leve (nunca atravessa) */
    var obst = Object.keys(nodes).filter(function (id) { return nodes[id].R > 0; }).map(function (id) { return { id: id, c: nodes[id].c, R: nodes[id].R }; });
    function rota(p1, p2, prof, ea, eb) {
      if (prof > 3) return [p1, p2];
      for (var i5 = 0; i5 < obst.length; i5++) {
        var o5 = obst[i5];
        if (o5.id === ea || o5.id === eb) continue;
        if (distSeg(o5.c, p1, p2) < o5.R - 0.35) {
          var dx = p2[0] - p1[0], dy = p2[1] - p1[1], Lm = Math.hypot(dx, dy) || 1, ex = dx / Lm, ey = dy / Lm, nx = -ey, ny = ex;
          var pr = (o5.c[0] - p1[0]) * ex + (o5.c[1] - p1[1]) * ey, fx = p1[0] + ex * pr, fy = p1[1] + ey * pr, sg = ((o5.c[0] - fx) * nx + (o5.c[1] - fy) * ny) > 0 ? -1 : 1;
          var w = [fx + sg * nx * (o5.R + 0.8), fy + sg * ny * (o5.R + 0.8)], a1 = rota(p1, w, prof + 1, ea, eb), b1 = rota(w, p2, prof + 1, ea, eb);
          return a1.concat(b1.slice(1));
        }
      }
      return [p1, p2];
    }
    /* v2.3: sem arco livre de símbolo, o arco leve passa por cima dele. O desvio por rota (rota + suave) dava voltas em ponto apertado — o
       "novelo" da Reforma Casa 487 (20/11/2026). Um eletroduto representativo nunca faz laço. */
    function rotaSemLaco(e, p1, p2) {
      var r0 = null; try { r0 = suave(rota(p1, p2, 0, e.a, e.b)); } catch (er) { return null; }
      if (!r0 || r0.length < 2) return null;
      /* corta cada laço: onde a linha cruza a si mesma, emenda no cruzamento e joga a volta fora (o "novelo" da Reforma Casa 487) */
      for (var guarda = 0; guarda < 50; guarda++) {
        var achou = false;
        for (var a = 0; a + 1 < r0.length && !achou; a++) for (var b = a + 2; b + 1 < r0.length && !achou; b++) {
          var X = segPt(r0[a], r0[a + 1], r0[b], r0[b + 1]); if (!X) continue;
          r0 = r0.slice(0, a + 1).concat([X], r0.slice(b + 1)); achou = true;
        }
        if (!achou) break;
      }
      var Lr = 0; for (var k = 0; k + 1 < r0.length; k++) Lr += dist2(r0[k], r0[k + 1]);
      return Lr > 4 * dist2(p1, p2) ? null : r0;
    }
    /* o caminho anda sempre para a frente (projeção na corda p1→p2 nunca recua mais que 0,05 mm) e não se cruza */
    function semVolta(pts, p1, p2) {
      var Lc = dist2(p1, p2) || 1e-9, ux = (p2[0] - p1[0]) / Lc, uy = (p2[1] - p1[1]) / Lc, i, j;
      for (i = 0; i + 1 < pts.length; i++) if ((pts[i + 1][0] - pts[i][0]) * ux + (pts[i + 1][1] - pts[i][1]) * uy < -0.05) return false;
      for (i = 0; i + 1 < pts.length; i++) for (j = i + 2; j + 1 < pts.length; j++) if (segPt(pts[i], pts[i + 1], pts[j], pts[j + 1])) return false;
      return true;
    }
    function segPt(a, b, c, d) {
      var r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0]; if (Math.abs(den) < 1e-12) return null;
      var tt = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den, uu = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
      return tt > 1e-6 && tt < 1 - 1e-6 && uu > 1e-6 && uu < 1 - 1e-6 ? [a[0] + tt * r[0], a[1] + tt * r[1]] : null;
    }
    function segX(a, b, c, d) { function o(p, q, r) { return (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); } return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; }
    /* a curva cruza, a menos de 9 mm do nó em comum, uma linha que sai dele: o leque não abre e não se sabe qual é qual */
    function cruzaLeque(e, pts) {
      var ks = Object.keys(planoArcos);
      for (var n1 = 0; n1 < ks.length; n1++) {
        var eg = edges[ks[n1]]; if (eg === e) continue;
        var no = eg.a === e.a || eg.b === e.a ? e.a : (eg.a === e.b || eg.b === e.b ? e.b : null); if (!no) continue;
        var cN = nodes[no].c, meus = pts.filter(function (q) { return dist2(q, cN) <= 9; }), g = planoArcos[ks[n1]].s;
        for (var i = 0; i + 1 < meus.length; i++) for (var m = 0; m < g.length; m++) if (dist2(g[m].a, cN) <= 9 && dist2(g[m].b, cN) <= 9 && segX(meus[i], meus[i + 1], g[m].a, g[m].b)) return true;
      }
      return false;
    }
    function arcoLivre(e, p1, p2) {
      /* entre arcos leves dos dois lados (flecha 6 a 25 %), o que encosta em menos símbolos alheios */
      var Lc = dist2(p1, p2), ux = (p2[0] - p1[0]) / Lc, uy = (p2[1] - p1[1]) / Lc, n0 = Math.max(10, Math.min(28, Math.ceil(Lc / 2.2))), best = null, bh = 1e9, perto = nosPerto(p1, p2, 0.25);
      [0.06, -0.06, 0.03, -0.03, 0.09, -0.09, 0.12, -0.12, 0.15, -0.15, 0.18, -0.18, 0.25, -0.25].forEach(function (fl) {
        var q = [(p1[0] + p2[0]) / 2 - uy * 2 * fl * Lc, (p1[1] + p2[1]) / 2 + ux * 2 * fl * Lc], pts = [], h = 0;
        for (var i = 0; i <= n0; i++) { var s = i / n0; pts.push([(1 - s) * (1 - s) * p1[0] + 2 * (1 - s) * s * q[0] + s * s * p2[0], (1 - s) * (1 - s) * p1[1] + 2 * (1 - s) * s * q[1] + s * s * p2[1]]); }
        /* conta também o disco da letra do interruptor (o "10b" ao lado do símbolo), inclusive o das pontas: sem a rota em grade para a ligação curta, o arco livre passava por cima dele */
        pts.forEach(function (pt, k) { if (k < 2 || k > pts.length - 3) return; perto.forEach(function (id) { var N = nodes[id]; if (N.disco && dist2(pt, N.disco.c) < N.disco.r + 0.8) h++; if (id !== e.a && id !== e.b && N.R > 0 && dentroF(pt, N.f, 0.4)) h++; }); });
        var toca = h; if (cruzaLeque(e, pts)) h += 3;   /* ⚠ 29/12/2026 (#262): QD -> luminária do quarto e interruptor -> a mesma luminária saíam em X ao lado dela; pesa mais que qualquer flecha, menos que passar por cima de um símbolo */
        h += Math.abs(fl) * 4 + Math.min(2.5, brigaLinhas(e, pts) * 0.15);   /* a curva mais leve desempata; correr colada em outra linha custa quase o mesmo que encostar num símbolo */
        if (h < bh) { bh = h; best = pts; best.livre = toca < 1; }   /* livre = não encosta em símbolo nenhum */
      });
      return best;
    }
    /* curva em S (cúbica) quando nenhum arco simples passa livre: contorna o símbolo do caminho sem as quinas da rota em grade */
    function curvaS(e, p1, p2) {
      var Lc = dist2(p1, p2), ux = (p2[0] - p1[0]) / Lc, uy = (p2[1] - p1[1]) / Lc, n0 = Math.max(14, Math.min(36, Math.ceil(Lc / 2))), best = null, bc = 1e9, limpa = null, bl = 1e9, V = [-0.45, -0.3, -0.18, -0.08, 0.08, 0.18, 0.3, 0.45], perto = nosPerto(p1, p2, 0.45);
      V.forEach(function (fa) { V.forEach(function (fb) {
        var c1 = [p1[0] + ux * Lc * 0.33 - uy * fa * Lc, p1[1] + uy * Lc * 0.33 + ux * fa * Lc], c2 = [p1[0] + ux * Lc * 0.67 - uy * fb * Lc, p1[1] + uy * Lc * 0.67 + ux * fb * Lc], pts = [], ok = true, i;
        for (i = 0; i <= n0; i++) { var s = i / n0, z = 1 - s; pts.push([z * z * z * p1[0] + 3 * z * z * s * c1[0] + 3 * z * s * s * c2[0] + s * s * s * p2[0], z * z * z * p1[1] + 3 * z * z * s * c1[1] + 3 * z * s * s * c2[1] + s * s * s * p2[1]]); }
        for (i = 2; i < pts.length - 2 && ok; i++) perto.forEach(function (id) { var N = nodes[id]; if (!ok) return; if (N.disco && dist2(pts[i], N.disco.c) < N.disco.r + 0.6) ok = false; if (id !== e.a && id !== e.b && dentroF(pts[i], N.f, 0.4)) ok = false; });
        if (!ok) return;
        var cc = (Math.abs(fa) + Math.abs(fb)) * 6 + Math.abs(fa - fb) * 6 + brigaLinhas(e, pts) * 0.8; if (cc < bc) { bc = cc; best = pts; }
        if (fa * fb > 0 && cc < bl && !cruzaLeque(e, pts)) { bl = cc; limpa = pts; }
      }); });
      /* ⚠ 29/12/2026 (#262): se o desvio escolhido cruza, junto do nó, a linha irmã, vale o melhor desvio para um lado só (em C) que não cruza. Só nesse caso: os outros ficam como eram */
      return best && limpa && cruzaLeque(e, best) ? limpa : best;
    }
    function suave(pts) {
      if (pts.length < 3) return pts;
      for (var it = 0; it < 2; it++) {
        var o = [pts[0]];
        for (var i = 0; i + 1 < pts.length; i++) { var a1 = pts[i], b1 = pts[i + 1]; o.push([0.75 * a1[0] + 0.25 * b1[0], 0.75 * a1[1] + 0.25 * b1[1]], [0.25 * a1[0] + 0.75 * b1[0], 0.25 * a1[1] + 0.75 * b1[1]]); }
        o.push(pts[pts.length - 1]); pts = o;
      }
      return pts;
    }
    var diag = { legs: [], simbolos: [], numeros: [], paredes: [], ambs: {}, k: k, semMarca: 0, semIdent: [], setas: 0, nTrechos: 0, ints: [], semChamada: [], marcas: [], chamadas: [], naLinha: [], nos: {}, paredesPoly: walls.map(function (w0) { return w0.pts.map(function (q0) { return P(q0[0], q0[1]); }); }), coincidentes: coinc, esquematica: !reais, semEletroduto: reais ? reais.falta : [] }, rotLig = [], segsLig = [];
    arestas.forEach(function (e) { diag.paredes.push([P(e[0][0], e[0][1]), P(e[1][0], e[1][1])]); }); ambs.forEach(function (x) { diag.ambs[x.id] = arr(x.pts).map(function (q) { return P(q[0], q[1]); }); });
    /* ARCO LEVE em cada ligação (curvatura suave e constante, flecha de 10% do comprimento, como os arcos do modelo): o arco sai da ponta de MAIOR grau virando sempre para o mesmo lado (os arcos vizinhos
       do mesmo nó abrem em leque, sem se cruzar perto dele); se o lado escolhido bate num símbolo, tenta o outro lado e depois flechas menores; sem lugar, o caminho com desvio */
    Object.keys(nodes).forEach(function (id) { diag.nos[id] = nodes[id].c; });
    var grau = {};
    Object.keys(edges).forEach(function (kk) { var e0 = edges[kk]; grau[e0.a] = (grau[e0.a] || 0) + 1; grau[e0.b] = (grau[e0.b] || 0) + 1; });
    /* ⚠ 29/12/2026: com cada caixa saindo direto do quadro, duas linhas vizinhas do feixe corriam coladas (menos de 1,2 mm) ou se cruzavam na saída do nó, e
       não dava para dizer qual era qual. O arco agora mede contra as OUTRAS linhas (o plano de todas, refeito em três voltas antes de desenhar: na ordem
       do desenho, a primeira linha não sabia das que viriam) e fica com a curva que não encosta em nenhuma. */
    var planoArcos = {};
    function brigaLinhas(e, pts, teto) {
      /* teto: passou do melhor custo já achado, para (são ~60 linhas × 24 curvas × 5 voltas: sem as caixas e o teto a vista da tela levava o dobro do tempo) */
      var x0b = 1e9, x1b = -1e9, y0b = 1e9, y1b = -1e9, custo = 0, i, S = [], ks = Object.keys(planoArcos); if (teto == null) teto = 1e9;
      for (i = 0; i < pts.length; i++) { var q = pts[i]; if (q[0] < x0b) x0b = q[0]; if (q[0] > x1b) x1b = q[0]; if (q[1] < y0b) y0b = q[1]; if (q[1] > y1b) y1b = q[1]; }
      for (i = 0; i + 1 < pts.length; i++) { var a = pts[i], ux = pts[i + 1][0] - a[0], uy = pts[i + 1][1] - a[1], Lu = Math.sqrt(ux * ux + uy * uy); if (Lu > 1e-6) S.push({ a: a, b: pts[i + 1], ux: ux / Lu, uy: uy / Lu, L: Lu, mx: a[0] + ux / 2, my: a[1] + uy / 2 }); }
      for (var n = 0; n < ks.length && custo < teto; n++) {
        var pl = planoArcos[ks[n]], eg = edges[ks[n]]; if (eg === e || pl.x1 < x0b - 2.4 || pl.x0 > x1b + 2.4 || pl.y1 < y0b - 2.4 || pl.y0 > y1b + 2.4) continue;
        var no = eg.a === e.a || eg.b === e.a ? e.a : (eg.a === e.b || eg.b === e.b ? e.b : null), cN = no && nodes[no].c, rN = cN && (grau[no] || 0) >= 8 ? 10 : 7, tot = 0;
        for (var m = 0; m < pl.s.length; m++) {
          var g = pl.s[m]; if (g.mx + g.L / 2 < x0b - 2.4 || g.mx - g.L / 2 > x1b + 2.4 || g.my + g.L / 2 < y0b - 2.4 || g.my - g.L / 2 > y1b + 2.4) continue;
          for (i = 0; i < S.length; i++) {
            var s = S[i], al = (s.L + g.L) / 2 + 2.4, dx = g.mx - s.mx, dy = g.my - s.my; if (dx > al || dx < -al || dy > al || dy < -al) continue;
            var dN = cN ? Math.sqrt((s.mx - cN[0]) * (s.mx - cN[0]) + (s.my - cN[1]) * (s.my - cN[1])) : 1e9;
            if (cN && dN - s.L / 2 <= 9.5 && segX(s.a, s.b, g.a, g.b)) custo += 6;   /* cruzam-se na saída do mesmo nó: o leque não abre */
            if (Math.abs(s.ux * g.uy - s.uy * g.ux) > 0.18 || dN < rN) continue;   /* saem do mesmo ponto: perto dele é natural estarem juntas */
            var s0 = (g.a[0] - s.a[0]) * s.ux + (g.a[1] - s.a[1]) * s.uy, s1 = (g.b[0] - s.a[0]) * s.ux + (g.b[1] - s.a[1]) * s.uy, ov = Math.min(s.L, Math.max(s0, s1)) - Math.max(0, Math.min(s0, s1)); if (ov <= 0) continue;
            var d0 = Math.abs((g.a[1] - s.a[1]) * s.ux - (g.a[0] - s.a[0]) * s.uy), d1 = Math.abs((g.b[1] - s.a[1]) * s.ux - (g.b[0] - s.a[0]) * s.uy);
            if (Math.min(d0, d1) < 1.4 && Math.max(d0, d1) < 2.4) tot += ov;
          }
        }
        if (tot > 2) custo += tot;
      }
      return custo;
    }
    /* os nós que a curva pode tocar: só os da caixa da corda (com a flecha) — o laço por ponto varria a planta inteira */
    function nosPerto(p1, p2, fl) {
      var f = fl * dist2(p1, p2) + 9, x0n = Math.min(p1[0], p2[0]) - f, x1n = Math.max(p1[0], p2[0]) + f, y0n = Math.min(p1[1], p2[1]) - f, y1n = Math.max(p1[1], p2[1]) + f;
      return Object.keys(nodes).filter(function (id) { var N = nodes[id]; if (!(N.R > 0)) return false; var c0 = N.f.c || N.c; return c0[0] > x0n && c0[0] < x1n && c0[1] > y0n && c0[1] < y1n; });
    }
    function arcoLig(e, p1, p2, infl, nrmDentro) {
      var Lc = dist2(p1, p2), ux = (p2[0] - p1[0]) / Lc, uy = (p2[1] - p1[1]) / Lc, nx = -uy, ny = ux, ga = grau[e.a] || 0, gb = grau[e.b] || 0, hubA = ga > gb || (ga === gb && e.a < e.b), sg0 = hubA ? 1 : -1;
      if (e.pares > 1) { sg0 = (e.par % 2 ? 1 : -1) * (e.a < e.b ? 1 : -1); nrmDentro = null; }   /* dois eletrodutos entre as mesmas caixas: um arco para cada lado */
      if (nrmDentro) sg0 = (nx * nrmDentro[0] + ny * nrmDentro[1]) >= 0 ? 1 : -1;   /* símbolos encadeados na mesma parede: o arco abre para DENTRO do ambiente */
      var n0 = Math.max(10, Math.min(48, Math.ceil(Lc / 2))), flechas = e.pares > 1 ? (e.par > 2 ? [0.18, 0.15] : [0.09, 0.07, 0.12, 0.05]) : [0.09, 0.07, 0.05, 0.03, 0.02, 0.12, 0.08, 0.06, 0.04, 0.1, 0.11, 0.13], melhor = null, bc = 1e9, perto = nosPerto(p1, p2, 0.2);
      for (var f = 0; f < flechas.length; f++) for (var sd = 0; sd < (nrmDentro || e.pares > 1 ? 1 : 2); sd++) {
        var sg = sd ? -sg0 : sg0, q = [(p1[0] + p2[0]) / 2 + nx * sg * 2 * flechas[f] * Lc, (p1[1] + p2[1]) / 2 + ny * sg * 2 * flechas[f] * Lc], pts = [], ok = true;
        for (var i = 0; i <= n0; i++) { var t = i / n0; pts.push([(1 - t) * (1 - t) * p1[0] + 2 * (1 - t) * t * q[0] + t * t * p2[0], (1 - t) * (1 - t) * p1[1] + 2 * (1 - t) * t * q[1] + t * t * p2[1]]); }
        for (var j = 0; j < pts.length && ok; j++) perto.forEach(function (id) {
          var N = nodes[id]; if (!ok || !(N.R > 0)) return;
          if (id === e.a || id === e.b) { if (!N.fim && j > 1 && j < pts.length - 2 && dentroF(pts[j], N.f, -0.3)) ok = false; if (N.disco && dist2(pts[j], N.disco.c) < N.disco.r + 0.8) ok = false; }
          else if (dentroF(pts[j], N.f, infl)) ok = false;
        });
        if (!ok) continue;
        var cb = brigaLinhas(e, pts, bc); if (cb === 0) return pts;
        if (cb < bc) { bc = cb; melhor = pts; }
      }
      return melhor;
    }
    /* posição e tangente a s mm do começo da ligação (para a seta, as marcas e o número do circuito sobre o arco) */
    function ptS(it, s) { s = Math.max(0, Math.min(it.L, s)); var i = 1; while (i < it.pts.length - 1 && it.cum[i] < s) i++; var sg = (it.cum[i] - it.cum[i - 1]) || 1e-9, t = (s - it.cum[i - 1]) / sg; return [it.pts[i - 1][0] + (it.pts[i][0] - it.pts[i - 1][0]) * t, it.pts[i - 1][1] + (it.pts[i][1] - it.pts[i - 1][1]) * t]; }
    function posEm(it, s) { var a1 = ptS(it, s - 0.8), b1 = ptS(it, s + 0.8), d0 = dist2(a1, b1) || 1; return { p: ptS(it, s), u: [(b1[0] - a1[0]) / d0, (b1[1] - a1[1]) / d0] }; }
    /* desenha as ligações: UMA linha por par de nós, mais fina que a de antes (0,34 mm, a do modelo), com UMA seta pequena no meio */
    /* ⚠ ELETRODUTO PELO LOCAL REAL do trecho (19/12/2026): a ligação ponto a ponto é lógica, mas o modelo tem os trechos reais (Z.grafo, com `aplicacao`
       laje/forro/parede/piso — o MESMO dado que separa a lista de materiais). Cada ligação leva a cor/pena da tabela de penas do local que a maioria dos
       pontos dela cai (a até 0,5 m de um trecho horizontal do pavimento); sem trecho perto: caixinha a caixinha na parede = parede, o resto = forro/laje. */
    var HT = [];
    Object.keys(tr).forEach(function (id0) {
      var t0 = tr[id0]; if (!t0 || !t0.p1 || !t0.p2 || !noPav(Z, id0, t0, pav.k, cota, cotaProx)) return;
      if (Math.abs(Number(t0.p2.x) - Number(t0.p1.x)) + Math.abs(Number(t0.p2.z) - Number(t0.p1.z)) < 0.05) return;
      HT.push({ a: [Number(t0.p1.x), Number(t0.p1.z)], b: [Number(t0.p2.x), Number(t0.p2.z)], y: Number(t0.p1.y), apl: t0.aplicacao === "piso" ? "piso" : (t0.aplicacao === "parede" ? "par" : "teto") });
    });
    function mundo(c) { return [x0 + (c[0] - ox) / k, z0 + (c[1] - oy) / k]; }
    function dPS(q, a1, b1) { var dx = b1[0] - a1[0], dz = b1[1] - a1[1], l2 = dx * dx + dz * dz || 1e-9, t = Math.max(0, Math.min(1, ((q[0] - a1[0]) * dx + (q[1] - a1[1]) * dz) / l2)); return Math.hypot(q[0] - (a1[0] + t * dx), q[1] - (a1[1] + t * dz)); }
    function localLig(Ac, Bc, retaP) {
      var votos = { teto: 0, par: 0, piso: 0 }, wa = mundo(Ac), wb = mundo(Bc), tot = 0;
      if (HT.length) for (var i = 0; i <= 8; i++) {
        var q = [wa[0] + (wb[0] - wa[0]) * i / 8, wa[1] + (wb[1] - wa[1]) * i / 8], bd = 0.5, ba = null;
        HT.forEach(function (h) { var d = dPS(q, h.a, h.b); if (d < bd) { bd = d; ba = h.apl; } });
        if (ba) { votos[ba]++; tot++; }
      }
      /* o que corre DENTRO da parede é desenhado à parte, no eixo dela (trechoNaParede): o arco que passa pelo cômodo é forro, laje ou piso */
      if (!tot) return "teto";
      return votos.piso > votos.teto ? "piso" : "teto";
    }
    /* ⚠ PEDIDO 244: o trecho que corre dentro da parede sai TRACEJADO, no eixo da parede, de caixa a caixa. Só o que o MODELO tem deitado na parede (trecho
       "parede" horizontal, na altura da caixa): a subida e a descida são um ponto na planta, e o que o modelo leva pela laje continua cheio. */
    var PAR = HT.filter(function (h) { return h.apl === "par"; });
    function doLado(h, p, tol) { return Math.hypot(h.a[0] - p[0], h.a[1] - p[1]) <= tol ? h.b : (Math.hypot(h.b[0] - p[0], h.b[1] - p[1]) <= tol ? h.a : null); }
    function correParede(sm) {   /* os pontos (mundo) a que se chega da caixa andando só por dentro da parede */
      if (!sm || !sm.caixa || !sm.p.caixaP) return [];
      var c0 = sm.p.caixaP, fila = [[c0[0], c0[2], 0]], usado = {}, out = [];
      while (fila.length) {
        var at = fila.shift();
        for (var i = 0; i < PAR.length; i++) {
          if (usado[i] || Math.abs(PAR[i].y - c0[1]) > 0.25) continue;
          var o1 = doLado(PAR[i], at, at[2] ? 0.04 : 0.12); if (!o1) continue;
          usado[i] = 1; var prox = [o1[0], o1[1], 1]; fila.push(prox); out.push(prox);
        }
      }
      return out;
    }
    function chegaEm(lista, p) { return lista.some(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[2]) <= 0.12; }); }
    /* ⚠ DUAS FACES, DUAS LINHAS (29/12/2026, #262). Roteiro do defeito: a tomada da sala e a da cozinha se ligam por dentro da MESMA parede, cada uma pelo corte na sua face (alturas
       diferentes), e os dois trechos iam para o eixo dela: saía uma linha só na planta, e as marcas de um não tinham onde ficar. Só nesse encontro cada trecho vai para o lado da própria
       face, a SEP_FACE mm um do outro; o trecho sozinho continua no eixo. É só desenho: o traçado e os metros são os do modelo. */
    var SEP_FACE = 2.0;
    function noEixo(sm, q, naFace) {   /* q (mm de papel) levado ao eixo da parede do ponto (naFace: ao lado da face dele, porque há outro trecho vindo da face oposta) */
      var esp = arestas[sm.edge] ? Math.min(0.25, arestas[sm.edge][2]) : 0.15, fundo = naFace ? Math.min(esp / 2 * k, Math.max(0.5, (esp * k - SEP_FACE) / 2)) : esp / 2 * k;
      var d = (q[0] - sm.q[0]) * sm.nrm[0] + (q[1] - sm.q[1]) * sm.nrm[1] + fundo;
      return [q[0] - sm.nrm[0] * d, q[1] - sm.nrm[1] * d];
    }
    var riserUsado = {};
    /* a seção padrão da nota vem da prancha (o.secaoPadrao); na vista do BIM, sem prancha, é a mesma conta sobre os circuitos */
    var SEC_PAD = fin(o.secaoPadrao) ? o.secaoPadrao : secaoMaisUsada(arr(Z.circuitos).map(function (ci) { return ci.dim && ci.dim.secao; }));
    /* o ponto de parede cujo eletroduto anda deitado até a subida (não até outra caixa): devolve o caminho da caixa até lá, no eixo */
    function ateSubida(N, naFace) {
      var sm = N.sm; if (!sm || !sm.caixa || !N.fim || riserUsado[N.id] || sm.edge < 0) return null;
      var alc = correParede(sm); if (!alc.length) return null;
      if (simbolos.some(function (o) { return o !== sm && o.caixa && o.p.caixaP && chegaEm(alc, o.p.caixaP); })) return null;   /* chega a outra caixa: é ligação de caixa a caixa */
      var ar0 = arestas[sm.edge], ux = ar0[1][0] - ar0[0][0], uz = ar0[1][1] - ar0[0][1], L0 = Math.hypot(ux, uz) || 1, melhor = null, md = 0.15;
      alc.forEach(function (q) { var d = Math.abs((q[0] - sm.p.caixaP[0]) * ux + (q[1] - sm.p.caixaP[2]) * uz) / L0; if (d > md) { md = d; melhor = q; } });   /* a ponta mais longe AO LONGO da parede */
      if (!melhor) return null;
      var a1 = noEixo(sm, N.fim, naFace), qm = P(melhor[0], melhor[1]), t1 = (qm[0] - a1[0]) * ux / L0 + (qm[1] - a1[1]) * uz / L0;
      return [N.fim, a1, [a1[0] + ux / L0 * t1, a1[1] + uz / L0 * t1]];
    }
    var CAM_LOCAL = { teto: "ELE-ELETRODUTO", par: "ELE-ELETRODUTO-PAR", piso: "ELE-ELETRODUTO-PISO" }, usoLocal = { teto: 0, par: 0, piso: 0 };
    /* linhas de móvel e louça do fundo (mm de papel): não são traço da planta, só o que o texto prefere não cortar */
    var segsMov = arr(o.moveis).map(function (g) { var a = P(g[0], g[1]), b = P(g[2], g[3]); return [a[0], a[1], b[0], b[1]]; }), semMov = false;
    function cruzaMovel(bx) { for (var i = 0; i < segsMov.length; i++) { var g = segsMov[i]; if (Math.max(g[0], g[2]) < bx[0] || Math.min(g[0], g[2]) > bx[2] || Math.max(g[1], g[3]) < bx[1] || Math.min(g[1], g[3]) > bx[3]) continue; if (segCaixa([g[0], g[1]], [g[2], g[3]], bx)) return true; } return false; }
    var arqN = D.sg.length;   /* os traços da arquitetura (paredes, vãos, portas) vêm antes dos eletrodutos: a chamada pode passar sobre a folha da porta, nunca sobre eletroduto, símbolo ou texto */
    var parFeito = {};
    function dnDaLig(e) { return typeof o.dnDe !== "function" ? null : (reais ? (e.dn && e.dn !== o.dnPadrao ? "Ø" + e.dn : null) : o.dnDe(e.a, e.b)); }
    function planeja(kk, pts) {
      var pl = { s: [], x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 };
      pts.forEach(function (q, i) {
        pl.x0 = Math.min(pl.x0, q[0]); pl.x1 = Math.max(pl.x1, q[0]); pl.y0 = Math.min(pl.y0, q[1]); pl.y1 = Math.max(pl.y1, q[1]); if (!i) return;
        var a = pts[i - 1], dx = q[0] - a[0], dy = q[1] - a[1], L0 = Math.sqrt(dx * dx + dy * dy); if (L0 > 1e-6) pl.s.push({ a: a, b: q, ux: dx / L0, uy: dy / L0, L: L0, mx: a[0] + dx / 2, my: a[1] + dy / 2 });
      });
      planoArcos[kk] = pl;
    }
    function pontasLig(e) {
      var A = nodes[e.a], B = nodes[e.b], Lq = dist2(A.c, B.c); if (Lq < 1e-6) return null;
      var ux0 = (B.c[0] - A.c[0]) / Lq, uy0 = (B.c[1] - A.c[1]) / Lq, sA = saidaF(A.f, A.c, [ux0, uy0]), sB = saidaF(B.f, B.c, [-ux0, -uy0]);
      var mesmaP = !!(A.sm && B.sm && A.sm.caixa && B.sm.caixa && A.sm.edge >= 0 && A.sm.edge === B.sm.edge && A.sm.p.amb === B.sm.p.amb);
      /* o eletroduto TERMINA na caixinha embutida (o do modelo passa por dentro do símbolo até ela); entre símbolos da mesma parede encadeados, para na borda como antes */
      return { p1: A.fim && !mesmaP ? A.fim : [A.c[0] + ux0 * sA, A.c[1] + uy0 * sA], p2: B.fim && !mesmaP ? B.fim : [B.c[0] - ux0 * sB, B.c[1] - uy0 * sB], mesmaP: mesmaP, Lq: Lq };
    }
    var chavesLig = Object.keys(edges).sort();
    function naMesmaParede(A, B) { return !!(A.sm && B.sm && A.sm.caixa && B.sm.caixa && A.sm.edge >= 0 && A.sm.edge === B.sm.edge && A.fim && B.fim); }
    function deitadoEntre(A, B) { return chegaEm(correParede(A.sm), B.sm.p.caixaP) || chegaEm(correParede(B.sm), A.sm.p.caixaP); }
    /* as ligações cujo trecho dentro da parede cairia em cima do trecho de outra, vindo da face oposta (antes de desenhar: a primeira não sabe da segunda) */
    var dasDuasFaces = {};
    (function () {
      var R0 = [];
      function junta(kk, sm, a, b) { var L0 = dist2(a, b); if (L0 > 0.5) R0.push({ k: kk, a: a, u: [(b[0] - a[0]) / L0, (b[1] - a[1]) / L0], L: L0, nrm: sm.nrm }); }
      chavesLig.forEach(function (kk) {
        var A = nodes[edges[kk].a], B = nodes[edges[kk].b]; if (!A || !B) return;
        if (naMesmaParede(A, B)) { if (deitadoEntre(A, B)) junta(kk, A.sm, noEixo(A.sm, A.fim), noEixo(B.sm, B.fim)); return; }
        [A, B].forEach(function (N) { var s0 = ateSubida(N); if (s0) junta(kk, N.sm, s0[1], s0[2]); });
      });
      R0.forEach(function (r, i) { R0.slice(i + 1).forEach(function (s) {
        if (r.k === s.k || r.nrm[0] * s.nrm[0] + r.nrm[1] * s.nrm[1] > -0.9) return;
        var dx = s.a[0] - r.a[0], dy = s.a[1] - r.a[1], t0 = dx * r.u[0] + dy * r.u[1], t1 = t0 + s.L * (s.u[0] * r.u[0] + s.u[1] * r.u[1]);
        if (Math.abs(dx * r.u[1] - dy * r.u[0]) < SEP_FACE && Math.min(r.L, Math.max(t0, t1)) - Math.max(0, Math.min(t0, t1)) > 1) dasDuasFaces[r.k] = dasDuasFaces[s.k] = true;
      }); });
    })();
    for (var vp = 0; vp < 4; vp++) chavesLig.forEach(function (kk) {
      var e = edges[kk], pl = pontasLig(e); if (!pl || dist2(pl.p1, pl.p2) < 3) return; var nd = pl.mesmaP ? nodes[e.a].sm.nrm : null;
      planeja(kk, arcoLig(e, pl.p1, pl.p2, 0.7, nd) || arcoLig(e, pl.p1, pl.p2, 0.15, nd) || curvaS(e, pl.p1, pl.p2) || arcoLivre(e, pl.p1, pl.p2));
    });
    marca("eletrodutos");
    chavesLig.forEach(function (kk) {
      var e = edges[kk], A = nodes[e.a], B = nodes[e.b], pl = pontasLig(e); if (!pl) return;
      var kPar = [A.id, B.id].sort().join("|") + "#" + (e.par || 1); if (parFeito[kPar]) return; parFeito[kPar] = 1;   /* ponto repetido no modelo: a ligação sai uma vez */
      var p1 = pl.p1, p2 = pl.p2, mesmaP = pl.mesmaP, Lq = pl.Lq;
      var retaFim = false;
      if ((dist2(p1, p2) < 3 || Lq < 8) && A.fim && B.fim && e.a !== "QD" && e.b !== "QD") { p1 = A.fim; p2 = B.fim; retaFim = true; if (dist2(p1, p2) < 1.5) { diag.semIdent.push({ k: kk, motivo: "coincidente", desenhado: false }); return; } }   /* caixinhas coladas: a ligação vai de caixinha a caixinha, reta, dentro da parede */
      if (dist2(p1, p2) < 3) { diag.semIdent.push({ k: kk, motivo: "coincidente", desenhado: false }); return; }
      /* ⚠ SEM NOVELO (18/12/2026, pente fino da planta elétrica): a rota de desvio (grade + suavização) fazia zigue-zague e voltava para trás perto da
         porta da lavanderia, mesmo sem laço fechado. Ligação curta (menos de 1,2 m no modelo) nunca vai por rota: arco simples (ou reta de caixinha
         a caixinha). A rota só vale se andar sempre para a frente e não se cruzar (semVolta); senão, o arco leve que passa por cima do símbolo */
      var curta = Lq < 1.2 * k, viaL = "arco", rS = null;
      /* a subida colada no quadro: um toco reto (os arcos de 3 mm dos dois ou três eletrodutos viravam um borrão ao lado dele) */
      var tocoQD = Lq < 9 && (e.a === "QD" || e.b === "QD") && /^SB:/.test(e.a === "QD" ? e.b : e.a);
      var caminho = retaFim || tocoQD ? [p1, p2] : (arcoLig(e, p1, p2, 0.7, mesmaP ? A.sm.nrm : null) || arcoLig(e, p1, p2, 0.15, mesmaP ? A.sm.nrm : null) ||
        ((rS = arcoLivre(e, p1, p2)).livre ? (viaL = "livre", rS) : null) ||   /* um arco mais aberto, sem tocar em nada, antes do desvio (que ondula) */
        ((rS = curvaS(e, p1, p2)) ? (viaL = "S", rS) : null) ||
        (!curta && (rS = rotaSemLaco(e, p1, p2)) && semVolta(rS, p1, p2) ? (viaL = "rota", rS) : null) || (viaL = "livre", arcoLivre(e, p1, p2))), cum = [0], Ltot = 0; nLig++;
      if (retaFim || tocoQD) viaL = "reta";
      if (e.a === "QD" || e.b === "QD") nTronco++;
      /* dentro da parede: a ligação inteira (caixa a caixa, ou caixinhas coladas) ou só o começo, até onde o eletroduto do modelo sobe */
      var nPar = 0, ini = 0, mesmaParede = naMesmaParede(A, B), naFace = !!dasDuasFaces[kk];
      if (mesmaParede && (retaFim || deitadoEntre(A, B))) {
        caminho = [A.fim, noEixo(A.sm, A.fim, naFace), noEixo(B.sm, B.fim, naFace), B.fim]; nPar = caminho.length; viaL = "parede";
      } else if (retaFim) { nPar = caminho.length; }
      else if (!mesmaParede) {   /* (duas caixas na MESMA parede sem eletroduto deitado entre elas vão pela laje: arco para dentro do cômodo, nunca um arco saindo do meio da parede) */
        var sub = ateSubida(A, naFace), doA = !!sub; if (!sub) sub = ateSubida(B, naFace);
        /* só quando a subida fica do LADO de quem a ligação procura: subida para o outro lado desenharia um vai-e-volta (o mesmo novelo do pente fino) */
        if (sub) { var sw = sub[sub.length - 1], sv = sub[1], alvo = doA ? p2 : p1, lw = dist2(sv, sw) || 1; if (((alvo[0] - sw[0]) * (sw[0] - sv[0]) + (alvo[1] - sw[1]) * (sw[1] - sv[1])) / lw < -1) sub = null; }
        if (sub) {
          var de = sub[sub.length - 1], ate = doA ? p2 : p1, arc2 = dist2(de, ate) > 3 ? (arcoLig(e, doA ? de : ate, doA ? ate : de, 0.7, null) || arcoLig(e, doA ? de : ate, doA ? ate : de, 0.15, null)) : null;
          if (arc2) { riserUsado[doA ? A.id : B.id] = 1; if (doA) caminho = sub.concat(arc2.slice(1)); else caminho = arc2.concat(sub.slice(0, -1).reverse()); nPar = sub.length; ini = doA ? 0 : arc2.length - 1; viaL = "parede+arco"; }
        }
      }
      var locL = nPar === caminho.length ? "par" : (e.onde || localLig(A.c, B.c)); e.local = locL;
      if (locL !== "par") usoLocal[locL]++;
      if (nPar) usoLocal.par++;
      for (var i6 = 0; i6 + 1 < caminho.length; i6++) { var naPar = nPar && i6 >= ini && i6 < ini + nPar - 1; L(D, caminho[i6][0], caminho[i6][1], caminho[i6 + 1][0], caminho[i6 + 1][1], CAM_LOCAL[naPar ? "par" : locL]); segsLig.push({ k: kk, a: caminho[i6], b: caminho[i6 + 1] }); D.sg[D.sg.length - 1].dono = kk; Ltot += dist2(caminho[i6], caminho[i6 + 1]); cum.push(Ltot); }
      planeja(kk, caminho);
      diag.legs.push({ pts: caminho.slice(), a: e.a, b: e.b, k: kk, par: e.par || 1, trechos: e.trechos || null, dn: e.dn || null, via: viaL, parede: nPar ? [ini, ini + nPar - 1] : null });
      if (Ltot < 12) {
        /* trecho curto demais para a chamada dos circuitos (o circuito está nos símbolos das pontas); o DIÂMETRO que foge da nota (Ø20) NÃO pode faltar: vai numa etiqueta solta ao lado, mesma busca de lugar livre */
        var dnC = dnDaLig(e), mi = caminho[Math.floor(caminho.length / 2)];
        diag.semIdent.push({ k: kk, motivo: "curto", desenhado: true, dn: dnC || null });
        if (dnC) rotPts.push({ sm: { cen: [(caminho[0][0] + caminho[caminho.length - 1][0]) / 2, (caminho[0][1] + caminho[caminho.length - 1][1]) / 2], q: mi, nrm: [1, 0], caixa: false }, l1: dnC, l2: "", lum: true, dn: true, k: kk });
        return;
      }
      var cs0 = Object.keys(e.circ).sort(function (x2, y2) { return Number(x2.replace(/\D/g, "")) - Number(y2.replace(/\D/g, "")); }).map(function (cid) {
        var cd = e.circ[cid].papel === "real" ? e.circ[cid].c : condMax(byId[cid]), tipos = []; if (!cd) return null;
        ["F", "N", "PE", "R"].forEach(function (kk2) { var cap = e.circ[cid].c[kk2]; if (!cap) return; for (var q = 0; q < Math.min(cd[kk2] || 0, cap); q++) tipos.push(kk2); });
        tipos = tipos.slice(0, 6);
        /* pedido 244: a seção só vai no desenho quando foge do padrão da nota */
        var sc = Number(byId[cid] && byId[cid].dim && byId[cid].dim.secao) || 0, fora = sc && Math.abs(sc - SEC_PAD) > 1e-6 ? " #" + br(sc, sc % 1 ? 1 : 0) : "";
        return tipos.length ? { cid: cid, lab: cid.replace(/^C/, "") + fora, tipos: tipos, papel: e.circ[cid].papel } : null;
      }).filter(Boolean);
      var dnT = dnDaLig(e);
      if (dnT) cs0.push({ cid: "~dn", lab: dnT, tipos: [], papel: "dn" });   /* o diâmetro que foge da nota entra na chamada do trecho, ao lado dos números */
      diag.nTrechos++;
      rotLig.push({ k: kk, pts: caminho, cum: cum, L: Ltot, sx: e.dir === "b" ? 1 : -1, cs: cs0, a: e.a, b: e.b, parede: !!nPar });
    });
    marca("simbolos");
    simbolos.forEach(function (sm) {
      /* os dois interruptores da mesma caixa e a luminária em dobro saem num símbolo só: os outros ids apontam para este */
      dePeca(sm.p.id, (sm.junto || []).map(function (j) { return j.p.id; }).concat(coinc.filter(function (c0) { return c0[0] === sm.p.id; }).map(function (c0) { return c0[1]; })));
      var p = sm.p, q = sm.o, ang = sm.ang, cid = sm.cid.replace(/^C/, ""), vaT = fin(p.va) ? br(vaInt[p.id] != null ? vaInt[p.id] : p.va, 0) : "?", sc = !sm.caixa, emb = sm.caixa;
      if (p.kind === "luz") {
        legUso[sm.parede ? "luzp" : "luz"] = 1;
        /* a fita de LED: cada lado da sanca com o id da própria família (o clique e o arraste são dela); a tira para na borda dos círculos de luz, para não riscar o texto deles */
        if (sm.fitas) {
          legUso.fita = 1;
          sm.fitas.forEach(function (g) {
            var pf = ES.pontasFita(g), a0 = P(pf[0][0], pf[0][1]), b0 = P(pf[1][0], pf[1][1]), dF = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]) || 1, uF = [(b0[0] - a0[0]) / dF, (b0[1] - a0[1]) / dF], tr = [[0, dF]];
            simbolos.forEach(function (o1) {
              if (o1.p.kind !== "luz" || o1.parede) return;
              var wx = o1.cen[0] - a0[0], wy = o1.cen[1] - a0[1], tm = wx * uF[0] + wy * uF[1], dn = Math.abs(wx * uF[1] - wy * uF[0]), rc = 3.7; if (dn >= rc) return;
              var hc = Math.sqrt(rc * rc - dn * dn), novo = []; tr.forEach(function (s1) { if (tm + hc <= s1[0] || tm - hc >= s1[1]) { novo.push(s1); return; } if (tm - hc > s1[0]) novo.push([s1[0], tm - hc]); if (tm + hc < s1[1]) novo.push([tm + hc, s1[1]]); }); tr = novo;
            });
            dePeca(txt(g.id), []);
            tr.forEach(function (s1) { if (s1[1] - s1[0] > 0.8) simFita(D, [a0[0] + uF[0] * s1[0], a0[1] + uF[1] * s1[0]], [a0[0] + uF[0] * s1[1], a0[1] + uF[1] * s1[1]]); });
          });
          dePeca(p.id, []);
        }
        if (sm.parede) { simLuz(D, q[0], q[1], vaT, cid, letras[p.id] || "?", true, ang, true, sc, emb); rotPts.push({ sm: sm, l1: vaT, l2: cid + " " + (letras[p.id] || "?") }); }
        else simLuz(D, sm.cen[0], sm.cen[1], sm.fitas ? br(sm.vaFita, 0) : vaT, cid, letras[p.id] || "?", false, 0);
        /* a luminária que foi colocada: potência real (W) e fluxo (lm) numa etiqueta ao lado, no lugar livre mais perto (a mesma busca dos rótulos); sem fluxo (0), só os W */
        var rl = sm.fitas ? "fita LED " + br(sm.fitas.reduce(function (s1, g) { var q1 = ES.pontasFita(g); return s1 + Math.hypot(q1[1][0] - q1[0][0], q1[1][1] - q1[0][1]); }, 0), 2) + " m" : rotuloLum(p); if (rl) rotPts.push({ sm: sm, l1: rl, l2: "", lum: true });
      } else if (p.kind === "interruptor") {
        var it0 = intTipo(p), ndI = nodes[sm.alvo || nodeAmbId[p.amb]], lyI = ndI ? (ndI.c[0] - q[0]) * (-Math.sin(ang)) + (ndI.c[1] - q[1]) * Math.cos(ang) : 0;
        var letrasI = lc.modulos[p.id] || ["?"], prefI = cid;
        if (sm.junto) {   /* conjunto de dois interruptores na mesma caixa: cada módulo com o próprio circuito */
          letrasI = letrasI.map(function (l1) { return cid + l1; });
          sm.junto.forEach(function (j) { (lc.modulos[j.p.id] || ["?"]).forEach(function (l1) { letrasI.push(j.cid.replace(/^C/, "") + l1); }); });
          prefI = "";
        }
        var flipI = lyI < 0, loptI = null, nmI = letrasI.length;
        if (nmI === 1 && it0.tipo !== "p") {
          /* o círculo do interruptor simples vai para o lado em que nenhuma ligação passa */
          flipI = !!sm.latFlip;
          loptI = { lat: true };
        } else if (nmI === 1) {
          var livreLado = function (fl, lx) { var fy = fl ? -1 : 1, dyI = it0.tipo === "p" ? 3.5 : 2.3, /* igual ao simInt: no paralelo o círculo é cheio e o texto encostado nele some */ gx = q[0] + Math.cos(ang) * lx - Math.sin(ang) * (-dyI * fy), gy = q[1] + Math.sin(ang) * lx + Math.cos(ang) * (-dyI * fy), bxI = [gx - 2.2, gy - 1.6, gx + 2.2, gy + 1.6]; return !segsLig.some(function (sg0) { return segCaixa(sg0.a, sg0.b, bxI); }) && !simbolos.some(function (o) { return o !== sm && caixaToca(bxI, o.forma, 0.3); }); };   /* nem em cima do símbolo vizinho (o "13s" do paralelo caía sobre o círculo do "14r" ao lado, 18/12/2026) */
          var opcoesI = [[flipI, 4.9], [!flipI, 4.9], [flipI, 7.6], [!flipI, 7.6], [flipI, 10.4], [!flipI, 10.4]], achouI = false;
          opcoesI.forEach(function (o0) { if (!achouI && livreLado(o0[0], o0[1])) { achouI = true; flipI = o0[0]; loptI = { x: o0[1] }; } });
          if (!achouI) loptI = { x: 4.9 };
        } else if (nmI === 2 && it0.tipo !== "p") {
          /* ⚠ (18/12/2026) o conjunto de 2 módulos (o interruptor da porta com a arandela da fachada) tem uma letra de cada lado do eixo, em posição fixa: o
             eletroduto que chega cruzava uma delas (test-ele-pranchas, "nenhum eletroduto cruza uma caixa de texto"). A 1ª posição com as DUAS livres */
          /* (as opções: uma de cada lado, mais longe do eixo; senão as DUAS empilhadas no lado sem eletroduto) */
          var fy2 = flipI ? -1 : 1, livre2 = function (ps) { return ps.every(function (pq) { var gx = q[0] + Math.cos(ang) * pq[0] - Math.sin(ang) * pq[1], gy = q[1] + Math.sin(ang) * pq[0] + Math.cos(ang) * pq[1], bx2 = [gx - 1.4, gy - 0.9, gx + 1.4, gy + 0.9]; return !segsLig.some(function (sg0) { return segCaixa(sg0.a, sg0.b, bx2); }); }); };
          var op2 = [[[4.9, -2.1 * fy2], [4.9, 2.4 * fy2]], [[4.9, -2.85 * fy2], [4.9, 3.25 * fy2]], [[4.9, 2.4], [7.2, 2.4]], [[4.9, -2.4], [7.2, -2.4]], [[6.4, -2.1 * fy2], [6.4, 2.4 * fy2]]];
          for (var i2 = 0; i2 < op2.length && !loptI; i2++) if (livre2(op2[i2])) loptI = { pos2: op2[i2] };
        }
        legUso["int:" + (it0.tipo === "p" ? "p:1" : it0.tipo === "i" ? "i:1" : "s:" + Math.min(nmI, 3))] = 1;
        var retI = simInt(D, q[0], q[1], letrasI, it0.tipo, ang, flipI, sc, prefI, emb, loptI);
        if (retI) diag.ints.push({ id: p.id, c: retI.c, r: retI.r, texto: retI.texto, tam: retI.tam });
      } else if (p.kind === "tue" && p.direta) { legUso.ld = 1; simPontoForca(D, q[0], q[1], true, ang, sc, emb); rotPts.push({ sm: sm, l1: cid, l2: vaT }); }
      else if (p.kind === "tue") { legUso.tue = 1; simPontoForca(D, q[0], q[1], false, ang, sc, emb); rotPts.push({ sm: sm, l1: cid, l2: vaT }); }
      else { var ca = classeAlt(fin(p.h) ? p.h : 0.3, C0); legUso["tug:" + (sm.piso ? "baixa" : ca.classe) + ":" + (ampDe(p) === 20 ? 20 : 10) + ":" + (sm.piso ? 1 : 0)] = 1; simTomada(D, q[0], q[1], ca.classe, ampDe(p), sm.piso, ang, sc, emb); rotPts.push({ sm: sm, l1: cid, l2: vaT }); }
      diag.simbolos.push({ id: p.id, kind: p.kind, parede: sm.parede, caixa: sm.caixa, caixaC: sm.caixa ? [sm.q[0] - sm.nrm[0] * 0.55, sm.q[1] - sm.nrm[1] * 0.55] : null, forma: sm.forma, q: sm.q, nrm: sm.nrm, real: sm.real, amb: sm.am ? sm.am.id : p.amb, fora: !!sm.fora });
    });
    dePeca(null);
    /* ⚠ cota de altura "h=1,20 m" nos pontos de PAREDE (19/12/2026): arandela, tomada média e alta, ponto de força (a baixa é a do padrão, 30 cm, na legenda). É etiqueta COMPLEMENTAR:
       mesma busca de lugar livre dos rótulos, sem máscara; sem lugar livre some e é contada (diag.altSemLugar) — nunca cobre traço nem texto. A altura é a do modelo (p.h, já relativa ao pavimento) */
    diag.alturas = [];
    simbolos.forEach(function (sm) {
      var p = sm.p, hP = fin(p.h) ? p.h : null, par = false;   /* p.h já é relativo ao pavimento (não descontar a cota de novo) */
      if (hP == null || hP <= 0) return;
      if (p.kind === "luz") par = !!sm.parede; else if (p.kind === "tue") par = true; else if (p.kind === "tomada" || p.kind === "tug" || (p.kind !== "interruptor" && p.kind !== "luz")) par = !sm.piso && (classeAlt(hP, C0).classe !== "baixa" || (C0.alturaBaixa && fin(C0.alturaBaixa.valor) && Math.abs(hP - C0.alturaBaixa.valor) > 0.005));   /* a baixa fora do padrão da obra também leva a cota */
      if (!par) return;
      var tx = "h=" + br(hP, 2) + " m"; diag.alturas.push({ id: p.id, h: hP, texto: tx });
      rotPts.push({ sm: sm, l1: tx, l2: "", lum: true, alt: true });
    });
    if (qdPos) { var angQ = qdFace ? Math.atan2(qdFace.nz, qdFace.nx) : 0; dePeca(Z.quadro.id); simQuadro(D, qdPos[0], qdPos[1], angQ, 0.15 * k, 0.28 * k); dePeca(null); uso.qd++; legUso.qd = 1; qdTexto = [qdPos[0] + (qdFace ? qdFace.nx : 0) * 8, qdPos[1] + (qdFace ? qdFace.nz : 0) * 8]; diag.simbolos.push({ id: "QD", kind: "qd", caixa: true, forma: nodes.QD.f, q: qdPos, nrm: qdFace ? [qdFace.nx, qdFace.nz] : [1, 0], real: qdPos, amb: Z.quadro.amb }); }
    /* ⚠ CAIXA DE PASSAGEM (elecp-) no pavimento: quadrado vazado de 2,2 mm (o mesmo da legenda), na pena dos pontos; a legenda só a mostra quando ela está aqui */
    /* cada caixa em UM pavimento só, pela MESMA regra do eletroduto (EleCircuitos pavDoTrecho): até 0,30 m acima do piso de um pavimento ainda é o forro/a laje do de BAIXO — assim a caixa de teto fica na mesma planta que os eletrodutos ligados a ela. O quadrado entra nos obstáculos dos rótulos */
    var fixosCp = [];
    function pavDeY(yv) { var kk = 0, bc = -1e18; arr(LE.pavimentos).forEach(function (pv0, i0) { var c0 = Number(pv0 && pv0.cota); if (fin(c0) && yv >= c0 + 0.3 - 1e-6 && c0 > bc) { bc = c0; kk = i0; } }); return kk; }
    arr(G.nos).forEach(function (nd) {
      if (!nd || nd.tipo !== "caixa" || !/^elecp-/.test(txt(nd.ref)) || !nd.p) return;
      var yN = Number(nd.p[1]); if (!fin(yN) || pavDeY(yN) !== pav.k) return;
      var qN = P(nd.p[0], nd.p[2]); dePeca(nd.ref); R(D, qN[0] - 1.1, qN[1] - 1.1, 2.2, 2.2, "ELE-PONTO"); dePeca(null); uso.cp++; legUso.cp = 1;
      fixosCp.push({ t: "c", c: qN, r: 1.6 });
    });
    subidas.forEach(function (s) {   /* o eletroduto que vem de outro pavimento ou vai para ele */
      D.circ(s.c[0], s.c[1], 0.9, "ELE-ELETRODUTO", cm("ELE-ELETRODUTO")); uso.sb++; legUso.sb = 1; fixosCp.push({ t: "c", c: s.c, r: 1.2 });
      if (!s.junto) rotPts.push({ sm: { cen: s.c, q: s.c, nrm: [1, 0], caixa: false }, l1: s.sobe ? "sobe" : "desce", l2: "", lum: true });
    });
    function tocaCp(bx, inf) { for (var ic = 0; ic < fixosCp.length; ic++) if (caixaToca(bx, fixosCp[ic], inf)) return true; return false; }
    var marcasBox = [], hN = 2.4, blocosPlan = [];   /* blocos dos ambientes (nome, área...) PLANEJADOS: só são escritos depois das chamadas, e cedem lugar a elas */
    var PM = 1.4, SM = 1.4;   /* passo e meia-altura das marcas de condutor: o passo abriu de 0,8 para 1,4 mm e a altura de 2,1 para 2,8 mm para o pé do neutro e a barra do terra não encostarem no vizinho */
    /* (a conta sem função interna nem lista nova: é chamada milhões de vezes pela busca do lugar das chamadas) */
    function segSeg(a, b, c0, d0) {
      var ux = b[0] - a[0], uy = b[1] - a[1]; if (!((ux * (c0[1] - a[1]) - uy * (c0[0] - a[0])) * (ux * (d0[1] - a[1]) - uy * (d0[0] - a[0])) < 0)) return false;
      var vx = d0[0] - c0[0], vy = d0[1] - c0[1]; return (vx * (a[1] - c0[1]) - vy * (a[0] - c0[0])) * (vx * (b[1] - c0[1]) - vy * (b[0] - c0[0])) < 0;
    }
    function segCaixa(a, b, bx) {
      var t0 = 0, t1 = 1, dx = b[0] - a[0], dy = b[1] - a[1], pp = [-dx, dx, -dy, dy], qq = [a[0] - bx[0], bx[2] - a[0], a[1] - bx[1], bx[3] - a[1]];
      for (var i = 0; i < 4; i++) {
        if (Math.abs(pp[i]) < 1e-12) { if (qq[i] < 0) return false; continue; }
        var t = qq[i] / pp[i]; if (pp[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
      }
      return t1 - t0 > 1e-9;
    }
    /* a CHAMADA do modelo (não há seta de sentido no eletroduto): as marcas de condutor de cada circuito em pé sobre uma linha de base horizontal curta, o nº do circuito
       acima de cada grupo, e uma linha de chamada que sai da ponta da base até o eletroduto, terminando numa ponta de seta cheia encostada nele; uma por trecho, em lugar
       livre (a chamada não cruza símbolo, texto nem outra linha) e curta (6 a 23 mm) */
    /* índice em grade (células de 20 mm) dos traços já desenhados: a chamada procura lugar livre em milhares de tentativas, sem varrer todos os traços de cada vez */
    var CEL = 8, gradeSg = {}, idxN = 0;   /* células de 8 mm (eram 20): a linha de chamada (6 a 22 mm) testava traços demais (18/12/2026, desempenho) */
    function indexaSg() {
      for (; idxN < D.sg.length; idxN++) {
        var g0 = D.sg[idxN], c0 = Math.floor(Math.min(g0[0], g0[2]) / CEL), c1 = Math.floor(Math.max(g0[0], g0[2]) / CEL), r0 = Math.floor(Math.min(g0[1], g0[3]) / CEL), r1 = Math.floor(Math.max(g0[1], g0[3]) / CEL);
        for (var cx = c0; cx <= c1; cx++) for (var cy = r0; cy <= r1; cy++) { var kk0 = cx + "," + cy; (gradeSg[kk0] || (gradeSg[kk0] = [])).push(idxN); }
      }
    }
    var carimboSg = [], carimboN = 0;
    function tracosPerto(x0, y0, x1, y1, comArq) {
      var out = [], stp = ++carimboN, c0 = Math.floor(Math.min(x0, x1) / CEL), c1 = Math.floor(Math.max(x0, x1) / CEL), r0 = Math.floor(Math.min(y0, y1) / CEL), r1 = Math.floor(Math.max(y0, y1) / CEL);
      for (var cx = c0; cx <= c1; cx++) for (var cy = r0; cy <= r1; cy++) { var lst = gradeSg[cx + "," + cy]; if (!lst) continue; for (var i = 0; i < lst.length; i++) if (carimboSg[lst[i]] !== stp && (comArq || lst[i] >= arqN)) { carimboSg[lst[i]] = stp; out.push(D.sg[lst[i]]); } }
      return out;
    }
    var gradeTb = {}, tbN = 0;
    function indexaTb() {
      var tb0 = D.tb || [];
      for (; tbN < tb0.length; tbN++) { var t0 = tb0[tbN], c0 = Math.floor(t0[0] / CEL), c1 = Math.floor(t0[2] / CEL), r0 = Math.floor(t0[1] / CEL), r1 = Math.floor(t0[3] / CEL); for (var cx = c0; cx <= c1; cx++) for (var cy = r0; cy <= r1; cy++) { var kk0 = cx + "," + cy; (gradeTb[kk0] || (gradeTb[kk0] = [])).push(tbN); } }
    }
    function tbToca(x0, y0, x1, y1) {
      indexaTb();
      var c0 = Math.floor(x0 / CEL), c1 = Math.floor(x1 / CEL), r0 = Math.floor(y0 / CEL), r1 = Math.floor(y1 / CEL), tb0 = D.tb || [];
      for (var cx = c0; cx <= c1; cx++) for (var cy = r0; cy <= r1; cy++) { var lst = gradeTb[cx + "," + cy]; if (!lst) continue; for (var i = 0; i < lst.length; i++) { var t = tb0[lst[i]]; if (t[0] < x1 && t[2] > x0 && t[1] < y1 && t[3] > y0) return true; } }
      return false;
    }
    function livreG(bx, g, comArq) {
      var b = [bx[0] - g, bx[1] - g, bx[2] + g, bx[3] + g], i;
      if (tbToca(b[0], b[1], b[2], b[3])) return false;
      var ls = tracosPerto(b[0], b[1], b[2], b[3], comArq);
      for (i = 0; i < ls.length; i++) if (segCaixa([ls[i][0], ls[i][1]], [ls[i][2], ls[i][3]], b)) return false;
      return true;
    }
    /* os ambientes em mm de papel: a base da chamada fica DENTRO do ambiente do ponto onde a seta encosta (nunca sobre o cinza da parede nem fora dele) */
    var ambsP = ambs.map(function (x) { return { id: x.id, pts: arr(x.pts).map(function (q) { return P(q[0], q[1]); }) }; }).filter(function (x) { return x.pts.length >= 3; });
    ambsP.forEach(function (x) { var xs = x.pts.map(function (q) { return q[0]; }), ys = x.pts.map(function (q) { return q[1]; }); x.bb = [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)]; });
    function ambNo(pt) { for (var i = 0; i < ambsP.length; i++) { var b = ambsP[i].bb; if (pt[0] < b[0] || pt[0] > b[2] || pt[1] < b[1] || pt[1] > b[3]) continue; if (pip(pt, ambsP[i].pts) && dPoly(pt, ambsP[i].pts) >= 0.8) return ambsP[i]; } return null; }
    function caixaNoAmb(bx, am) {
      if (am.bb && (bx[0] < am.bb[0] || bx[1] < am.bb[1] || bx[2] > am.bb[2] || bx[3] > am.bb[3])) return false;   /* fora da caixa do ambiente: nem precisa do polígono */
      var xs = [bx[0], (bx[0] + bx[2]) / 2, bx[2]], ys = [bx[1], (bx[1] + bx[3]) / 2, bx[3]];
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { var pt = [xs[i], ys[j]]; if (!pip(pt, am.pts) || perto(pt, am.pts, 0.25)) return false; }
      return true;
    }
    /* a CHAMADA do modelo (não há seta de sentido no eletroduto): as marcas de condutor de cada circuito em pé sobre uma linha de base horizontal curta, o nº do circuito
       acima de cada grupo, e uma linha de chamada de 6 a 15 mm que sai da ponta da base até o eletroduto, terminando numa ponta de seta cheia encostada nele.
       Resolvida em CONJUNTO: os trechos mais apertados primeiro e, se um não cabe, tira-se a chamada vizinha, coloca-se o trecho e recoloca-se a vizinha. */
    var planos = [], vistosLeg = {};
    /* ⚠ a SETA conta (18/12/2026, revisão adversarial): a ponta (Ls → T) e a base do triângulo (Ab ± 0,55 mm) entram nos testes — sem elas a máscara
       branca de um bloco ou de outra chamada escondia a seta e quem lia não sabia em que eletroduto a chamada encostava */
    function segsDoPlano(p0) {
      if (p0._segs) return p0._segs;
      var pe = [-p0.du[1] * 0.55, p0.du[0] * 0.55];
      return (p0._segs = [[p0.A, p0.Ls], [p0.Ls, p0.T], [[p0.Ab[0] - pe[0], p0.Ab[1] - pe[1]], [p0.Ab[0] + pe[0], p0.Ab[1] + pe[1]]]].concat(p0.linhas.map(function (r0) { return [[r0.x0, r0.y], [r0.x1, r0.y]]; })));
    }
    function boxToca(a, b, m) { return a[0] < b[2] + m && a[2] > b[0] - m && a[1] < b[3] + m && a[3] > b[1] - m; }
    /* ⚠ DESEMPENHO (18/12/2026): a planta cheia de uma reforma levava 107 s só aqui (34 s medindo a ponta contra TODOS os 1.900 traços de eletroduto,
       28 s em tracosPerto). A parte da validação que só depende do desenho já feito (paredes, ligações, símbolos, textos) não muda enquanto as
       chamadas se resolvem: fica guardada por posição (est e lin, em malhaDe e variante); a ponta é medida uma vez por posição (pontaOk) e só contra os traços
       das células vizinhas; e a chamada já posta longe (envelopes sem contato) não é testada traço a traço. O resultado é o MESMO. */
    var pontaOk = {}, gradeLig = null;
    function ligPerto(T) {
      if (!gradeLig) { gradeLig = {}; segsLig.forEach(function (q, ix) { var c0 = Math.floor(Math.min(q.a[0], q.b[0]) / CEL), c1 = Math.floor(Math.max(q.a[0], q.b[0]) / CEL), r0 = Math.floor(Math.min(q.a[1], q.b[1]) / CEL), r1 = Math.floor(Math.max(q.a[1], q.b[1]) / CEL); for (var cx = c0; cx <= c1; cx++) for (var cy = r0; cy <= r1; cy++) (gradeLig[cx + "," + cy] || (gradeLig[cx + "," + cy] = [])).push(ix); }); }
      var out = [], visto = {}, c0 = Math.floor((T[0] - 2.1) / CEL), c1 = Math.floor((T[0] + 2.1) / CEL), r0 = Math.floor((T[1] - 2.1) / CEL), r1 = Math.floor((T[1] + 2.1) / CEL);
      for (var cx = c0; cx <= c1; cx++) for (var cy = r0; cy <= r1; cy++) { var l = gradeLig[cx + "," + cy]; if (l) for (var i = 0; i < l.length; i++) if (!visto[l[i]]) { visto[l[i]] = 1; out.push(segsLig[l[i]]); } }
      return out;
    }
    function envCand(cd) { return [Math.min(cd.box[0], cd.A[0], cd.Ls[0], cd.T[0]), Math.min(cd.box[1], cd.A[1], cd.Ls[1], cd.T[1]), Math.max(cd.box[2], cd.A[0], cd.Ls[0], cd.T[0]), Math.max(cd.box[3], cd.A[1], cd.Ls[1], cd.T[1])]; }
    /* a ponta encosta só no próprio trecho: a 2 mm ou mais de qualquer outro eletroduto (medida uma vez por posição) */
    function pontaLivre(T, it) {
      var kT = it.k + "@" + T[0].toFixed(3) + "," + T[1].toFixed(3);
      if (pontaOk[kT] === undefined) { var lp = ligPerto(T), okT = true; for (var i = 0; i < lp.length && okT; i++) if (lp[i].k !== it.k && distSeg(T, lp[i].a, lp[i].b) < 2.0) okT = false; pontaOk[kT] = okT; }
      return pontaOk[kT];
    }
    /* a LINHA da chamada (da base A até perto da seta, Ls) contra o desenho já feito. Não depende do texto nem do lado da base: é medida uma vez por
       posição e vale para todas as variantes do trecho (1 a 4 linhas de texto, todos os circuitos ou a metade, com e sem máscara) */
    /* → 1 = livre · 2 = barrada · 3 = barrada por TRAÇO ou TEXTO (qualquer linha mais comprida na mesma direção também está: malha.bloq) */
    function linhaLivre(A, T, Ls, am, ext, it) {
      var i, j, S = simbolosN();
      if (!ext && (!pip(A, am.pts) || !pip([(A[0] + T[0]) / 2, (A[1] + T[1]) / 2], am.pts))) return 2;   /* a chamada fica no mesmo ambiente, sem atravessar parede */
      /* a linha de chamada não cruza traço (nenhum outro eletroduto, símbolo desenhado, parede), texto, símbolo nem outra chamada */
      var lx0 = Math.min(A[0], Ls[0]), lx1 = Math.max(A[0], Ls[0]), ly0 = Math.min(A[1], Ls[1]), ly1 = Math.max(A[1], Ls[1]);
      for (i = 0; i < S.length; i++) {
        var s0 = S[i], rS = s0.r + 0.6; if (s0.x + rS < lx0 || s0.x - rS > lx1 || s0.y + rS < ly0 || s0.y - rS > ly1) continue;   /* longe da linha de chamada */
        for (j = 0; j <= 12; j++) if (dentroF([A[0] + (Ls[0] - A[0]) * j / 12, A[1] + (Ls[1] - A[1]) * j / 12], s0.f, 0.5)) return 2;
      }
      var lsg = tracosPerto(lx0 - 0.4, ly0 - 0.4, lx1 + 0.4, ly1 + 0.4), dx = Ls[0] - A[0], dy = Ls[1] - A[1], L2 = dx * dx + dy * dy || 1e-9;
      function encosta(x, y) { var t = Math.max(0, Math.min(1, ((x - A[0]) * dx + (y - A[1]) * dy) / L2)), ex = x - (A[0] + t * dx), ey = y - (A[1] + t * dy); return ex * ex + ey * ey < 0.13 && Math.hypot(ex, ey) < 0.35; }
      for (i = 0; i < lsg.length; i++) {
        var sgm = lsg[i]; if (segSeg(A, Ls, [sgm[0], sgm[1]], [sgm[2], sgm[3]])) return 3;
        if (donoDe(sgm) !== it.k && (encosta(sgm[0], sgm[1]) || encosta(sgm[2], sgm[3]))) return 3;   /* o próprio trecho só não pode ser cruzado */
      }
      if (tbToca(lx0 - 0.4, ly0 - 0.4, lx1 + 0.4, ly1 + 0.4)) { var tbs = D.tb || []; for (i = 0; i < tbs.length; i++) if (segCaixa(A, Ls, [tbs[i][0] - 0.4, tbs[i][1] - 0.4, tbs[i][2] + 0.4, tbs[i][3] + 0.4])) return 3; }
      return 1;
    }
    /* o trecho dono do traço (a chave com as coordenadas é montada uma vez por traço) */
    function donoDe(g) { if (g.dono !== undefined) return g.dono; if (g._dn === undefined) { var v = donoSeg[g[0].toFixed(3) + "," + g[1].toFixed(3) + "," + g[2].toFixed(3) + "," + g[3].toFixed(3)]; g._dn = v === undefined ? null : v; } return g._dn; }
    /* os símbolos em números: centro, raio do círculo em volta e o da caixaToca — a raiz não é refeita a cada tentativa */
    var simN = null;
    function simbolosN() { if (!simN || simN.length !== simbolos.length) simN = simbolos.map(function (s1) { var f = s1.forma; return { f: f, x: f.c[0], y: f.c[1], r: raioF(f), rc: f.t === "c" ? f.r : f.hu + f.hv }; }); return simN; }
    /* a CAIXA da chamada (os números) contra o desenho já feito */
    function caixaLivre(box, am, masc) {
      if (box[0] < areaD[0] || box[2] > areaD[2] || box[1] < areaD[1] || box[3] > areaD[3]) return false;
      if (!caixaNoAmb(box, am)) return false;
      if (!livreG(box, 0.25) && !(masc && mascaraCabe(box))) return false;
      for (var i = 0, S = simbolosN(); i < S.length; i++) { var s0 = S[i], rc = s0.rc + 0.6; if (s0.x + rc < box[0] || s0.x - rc > box[2] || s0.y + rc < box[1] || s0.y - rc > box[3]) continue; if (caixaToca(box, s0.f, 0.6)) return false; }
      return !tocaCp(box, 0.6);
    }
    function validaDinamico(cd, it) {
      var i, j, T = cd.T, A = cd.A, Ls = cd.Ls, box = cd.box, ev = cd._env || (cd._env = envCand(cd));
      void it;
      var scB = segsDoPlano(cd);
      for (i = 0; i < blocosPlan.length; i++) {
        var bl0 = blocosPlan[i]; if (bl0.vivo === false) continue; if (boxToca(box, bl0.box, 0.5)) return false;
        var bb0 = [bl0.box[0] - 0.4, bl0.box[1] - 0.4, bl0.box[2] + 0.4, bl0.box[3] + 0.4]; for (j = 0; j < scB.length; j++) if (segCaixa(scB[j][0], scB[j][1], bb0)) return false;   /* linha, seta e base da chamada fora do bloco (e da máscara dele) */
      }
      for (i = 0; i < planos.length; i++) {
        var o = planos[i]; if (o.vivo === false) continue;
        if (!boxToca(ev, o._env || (o._env = envCand(o)), 1.05)) continue;   /* longe: nenhum dos testes abaixo pode reprovar */
        if (boxToca(box, o.box, 0.5)) return false;
        var sd = segsDoPlano(o), sc = segsDoPlano(cd), bxC = cd.masc ? [box[0] - 0.4, box[1] - 0.4, box[2] + 0.4, box[3] + 0.4] : box, bxO = o.masc ? [o.box[0] - 0.4, o.box[1] - 0.4, o.box[2] + 0.4, o.box[3] + 0.4] : o.box;   /* a máscara (caixa + 0,25 mm) não pode pegar nem a ponta da seta vizinha */
        for (j = 0; j < sd.length; j++) { if (segSeg(A, Ls, sd[j][0], sd[j][1]) || segCaixa(sd[j][0], sd[j][1], bxC)) return false; }
        for (j = 0; j < sc.length; j++) if (segCaixa(sc[j][0], sc[j][1], bxO)) return false;
        if (segSeg(A, Ls, o.A, o.Ls)) return false;
        if (distSeg(T, o.A, o.Ls) < 1.0) return false;
      }
      return true;
    }
    var donoSeg = {};
    var cacheCand = {}, cacheMalha = {};
    /* ⚠ CHAMADA COM MÁSCARA (18/12/2026, pente fino da planta elétrica): última saída do trecho sem lugar livre. A caixa da chamada pode ficar sobre
       eletroduto/fiação com máscara branca por baixo (wipeout, como no CAD) — nunca sobre texto, símbolo ou parede, e só se esconde pouco traço:
       no máximo 2 travessias e 12 mm de linha somados (uma linha correndo escondida ao longo da base sumiria da leitura) */
    function mascaraCabe(box) {
      var b = [box[0] - 0.25, box[1] - 0.25, box[2] + 0.25, box[3] + 0.25];
      if (tbToca(b[0], b[1], b[2], b[3]) || cruzaParede(box)) return false;
      var ls = tracosPerto(b[0], b[1], b[2], b[3]), n = 0, Lh = 0;
      for (var i = 0; i < ls.length; i++) {
        var l0 = clipLen([ls[i][0], ls[i][1]], [ls[i][2], ls[i][3]], b); if (l0 <= 0) continue;
        Lh += l0; if (Math.hypot(ls[i][2] - ls[i][0], ls[i][3] - ls[i][1]) - l0 < 0.05 && l0 < 3) continue;   /* pedaço de curva todo dentro: conta no comprimento, não como travessia nova */
        n++;
      }
      return n <= 2 && Lh <= 12;
    }
    /* comprimento do segmento dentro da caixa (Liang-Barsky) */
    function clipLen(a, b, bx) {
      var t0 = 0, t1 = 1, dx = b[0] - a[0], dy = b[1] - a[1], pq = [[-dx, a[0] - bx[0]], [dx, bx[2] - a[0]], [-dy, a[1] - bx[1]], [dy, bx[3] - a[1]]];
      for (var i = 0; i < 4; i++) { var pp = pq[i][0], qq = pq[i][1]; if (Math.abs(pp) < 1e-12) { if (qq < 0) return 0; continue; } var r = qq / pp; if (pp < 0) { if (r > t1) return 0; if (r > t0) t0 = r; } else { if (r < t0) return 0; if (r < t1) t1 = r; } }
      return Math.max(0, t1 - t0) * Math.hypot(dx, dy);
    }
    /* ⚠ MEMÓRIA E TEMPO (25/12/2026). Roteiro do defeito: na busca fina de um trecho apertado são 47 pontas × 17 comprimentos × 33 ângulos × 2 lados =
       52 mil posições, e cada posição era um OBJETO com oito listas, guardado até o fim — uma lista dessas por combinação de circuitos, nº de linhas
       de texto e máscara. A planta de uma casa de dois andares pedia 5,6 GB e 28 s (dois projetos reais: 4,2 e 4,5 GB): a aba do navegador cai antes
       disso. Agora a malha de posições é UMA por trecho, em números; a linha da chamada é medida uma vez por posição; e o objeto só nasce
       quando a posição já passou pelo desenho feito. A ORDEM das tentativas é a mesma (a nota e, no empate, a ordem da malha): a folha sai
       idêntica — tools/test-ele-prancha-memoria.js */
    function malhaDe(it, fino, ext) {
      var km = it.k + "|" + (fino ? "f" : "") + (ext ? "e" : ""); if (cacheMalha[km]) return cacheMalha[km];
      var fr = [], k0, passoF = fino ? 0.02 : 0.04;
      for (k0 = 0; k0 <= (fino ? 48 : 24); k0++) { fr.push(0.5 + (k0 % 2 ? 1 : -1) * Math.ceil(k0 / 2) * passoF); } fr.unshift(0.5);
      var angs = [Math.PI / 2, -Math.PI / 2, 1.05, -1.05, 2.1, -2.1, 0.7, -0.7, 2.45, -2.45, 1.4, -1.4, 1.75, -1.75], ds = [8, 10, 6.5, 12, 14.5];
      if (fino) { angs = []; for (var ga = 20; ga <= 340; ga += 10) angs.push(ga * Math.PI / 180); ds = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15]; }
      if (ext) ds = ds.concat([16, 17, 18, 19, 20, 21, 22]);   /* só para os trechos que não couberam: chamada de até 22 mm e base no ambiente vizinho */
      var nA = angs.length, nD = ds.length, pts = [], cod = [], nota = [], s18 = Math.sin(18 * Math.PI / 180);
      fr.forEach(function (f0, iF) {
        if (f0 < 0.04 || f0 > 0.96) return;
        var Tp = posEm(it, it.L * f0), T = Tp.p, u = Tp.u, am = ambNo(T); if ((!am && !ext) || !pontaLivre(T, it)) return;
        pts[iF] = { p: T, u: u, am: am };
        for (var iD = 0; iD < nD; iD++) for (var iA = 0; iA < nA; iA++) {
          var d0 = ds[iD], an = angs[iA], n0y = u[0] * Math.sin(an) + u[1] * Math.cos(an), Ax = T[0] + (u[0] * Math.cos(an) - u[1] * Math.sin(an)) * d0, Ay = T[1] + n0y * d0;
          if (Math.abs((T[0] - Ax) / d0 * u[1] - (T[1] - Ay) / d0 * u[0]) < s18) continue;
          cod.push((iF * nD + iD) * nA + iA); nota.push(Math.abs(f0 - 0.5) * 12 + Math.abs(d0 - 9) * 0.35 + Math.abs(Math.abs(an) - Math.PI / 2) * 1.5 + (Ay > T[1] ? 0.3 : 0));
        }
      });
      var ord = cod.map(function (c, i) { return i; }); ord.sort(function (a1, b1) { return nota[a1] - nota[b1] || a1 - b1; });
      return (cacheMalha[km] = { pts: pts, angs: angs, ds: ds, nA: nA, nD: nD, cod: ord.map(function (i) { return cod[i]; }), lin: new Int8Array(fr.length * nD * nA), bloq: {} });   /* lin: 0 = não medida, 1 = linha livre, 2 = linha barrada · bloq: por ponta e ângulo, o menor comprimento já barrado por traço ou texto */
    }
    /* uma variante do trecho (que circuitos, em quantas linhas de texto, com ou sem máscara) sobre a malha dele. est: 0 = não medida, 1 = livre do desenho já feito, 2 = barrada */
    var PILHA = 2.6;   /* altura a mais da chamada estreita: a linha do número acima da linha da seção */
    function variante(it, cs1, nLin, fino, ext, masc, junta) {
      var ck = it.k + "|" + cs1.map(function (c) { return c.cid; }).join(",") + "|" + nLin + (fino ? "f" : "") + (ext ? "e" : "") + (masc ? "m" : "") + (junta ? "j" : "");
      if (cacheCand[ck]) return cacheCand[ck];
      var g = cs1.map(function (c) { var i2 = junta ? c.lab.indexOf(" #") : -1, l1 = i2 > 0 ? c.lab.slice(0, i2) : c.lab, l2 = i2 > 0 ? c.lab.slice(i2 + 1) : "", wl = Math.max(A0.largTexto(l1, hN), l2 ? A0.largTexto(l2, hN) : 0), wm = c.tipos.length * PM + 1.0; return { c: c, l1: l1, l2: l2, wl: wl, wm: wm, w: Math.max(wm, wl) + 1.2 }; }), porLin = Math.ceil(g.length / nLin), linhasG = [], i, W = 0;
      for (i = 0; i < g.length; i += porLin) linhasG.push(g.slice(i, i + porLin));
      linhasG.forEach(function (lg0) { var w0 = 2.4; lg0.forEach(function (x) { w0 += x.w; }); W = Math.max(W, w0); });
      var M = malhaDe(it, fino, ext), n = M.cod.length * 2;   /* cada posição da malha vale por duas: a base para a direita e para a esquerda */
      return (cacheCand[ck] = { it: it, M: M, W: W, linhasG: linhasG, ext: !!ext, masc: !!masc, alt: junta ? PILHA : 0, n: n, est: new Int8Array(n), posto: {} });
    }
    /* a i-ésima tentativa da variante, já livre do desenho feito — ou null. `posto` guarda a que chegou a ir para a folha: quem a tira e recoloca (passada2) mexe na mesma */
    function posicao(V, i) {
      if (V.est[i] === 2) return null; if (V.posto[i]) return V.posto[i];
      var M = V.M, c = M.cod[i >> 1], iA = c % M.nA, iDF = (c - iA) / M.nA, iD = iDF % M.nD, q = M.pts[(iDF - iD) / M.nD], T = q.p, u = q.u, d0 = M.ds[iD], an = M.angs[iA], h = i % 2 ? -1 : 1, W = V.W;
      var raio = (iDF - iD) / M.nD * M.nA + iA;
      if (M.lin[c] === 2 || (!M.lin[c] && M.bloq[raio] <= d0)) { V.est[i] = 2; return null; }
      var n0 = [u[0] * Math.cos(an) - u[1] * Math.sin(an), u[0] * Math.sin(an) + u[1] * Math.cos(an)], A = [T[0] + n0[0] * d0, T[1] + n0[1] * d0], dl = [T[0] - A[0], T[1] - A[1]], du = [dl[0] / d0, dl[1] / d0], Ls = [T[0] - du[0] * 0.8, T[1] - du[1] * 0.8];
      var am = V.ext ? ambNo(A) : q.am;
      if (!M.lin[c]) {
        var ll = am ? linhaLivre(A, T, Ls, am, V.ext, V.it) : 2; M.lin[c] = ll === 1 ? 1 : 2; if (ll === 3 && !(M.bloq[raio] <= d0)) M.bloq[raio] = d0;
        if (ll !== 1) { V.est[i] = 2; return null; }
      }
      var x0 = Math.min(A[0], A[0] + h * W), x1 = Math.max(A[0], A[0] + h * W), box = [x0, A[1] - 4.1 - V.alt, x1, A[1] + 1.4 + (V.linhasG.length - 1) * (6.4 + V.alt)];
      if (!V.est[i]) {
        /* (o último teste: a chamada sai da base para FORA, sem passar pelos próprios números) */
        V.est[i] = caixaLivre(box, am, V.masc) && !segCaixa([A[0] + du[0] * 0.6, A[1] + du[1] * 0.6], Ls, box) ? 1 : 2;
        if (V.est[i] === 2) return null;
      }
      var cd = { T: T, u: u, A: A, du: du, h: h, W: W, box: box, am: am, ext: V.ext, masc: V.masc, Ls: Ls, Ab: [T[0] - du[0] * 2.6, T[1] - du[1] * 2.6], linhas: [] };
      V.linhasG.forEach(function (lg0, r) { var y = A[1] + r * (6.4 + V.alt), cur = A[0] + h * 1.2, gs = []; lg0.forEach(function (gg) { gs.push({ cx: cur + h * gg.w / 2, g: gg }); cur += h * gg.w; }); cd.linhas.push({ y: y, x0: x0, x1: x1, gs: gs }); });
      return cd;
    }
    /* até `max` lugares para o trecho, na ordem da nota */
    function lugares(it, cs1, fino, ext, masc, max, junta) {
      var out = [];
      for (var nLin = 1; nLin <= 4 && out.length < max; nLin++) {
        if (nLin > 1 && cs1.length < nLin + 1) break;
        var V = variante(it, cs1, nLin, fino, ext, masc, junta);
        for (var i = 0; i < V.n && out.length < max; i++) {
          var cd = posicao(V, i); if (!cd || !validaDinamico(cd, it)) continue;
          V.posto[i] = cd; cd.it = it; cd.vivo = true; cd.cs = cs1; out.push(cd);
        }
      }
      return out;
    }
    function candidatosValidos(it, cs1, fino, ext, max) { return lugares(it, cs1, fino, ext, false, max); }
    function tentaPlano(it, cs1, fino, ext, masc, junta) { return lugares(it, cs1, fino, ext, masc, 1, junta)[0] || null; }
    function desenhaPlano(p0) {
      var it = p0.it, A = p0.A, T = p0.T, du = p0.du, Ab = p0.Ab;
      if (p0.masc) { D.fundo(p0.box[0] - 0.25, p0.box[1] - 0.25, p0.box[2] - p0.box[0] + 0.5, p0.box[3] - p0.box[1] + 0.5, "#ffffff"); diag.chamadaMascara = (diag.chamadaMascara || 0) + 1; }   /* a linha que cruza a chamada passa por baixo */
      /* pedido 244: a chamada é um fio cinza fino que encosta no eletroduto, sem seta */
      p0.linhas.forEach(function (r0) { L(D, r0.x0, r0.y, r0.x1, r0.y, "ELE-CHAMADA"); });
      L(D, A[0], A[1], T[0], T[1], "ELE-CHAMADA");
      var cids = [];
      p0.linhas.forEach(function (r0) { r0.gs.forEach(function (gp) {
        var gg = gp.g, cx = gp.cx;
        gg.c.tipos.forEach(function (kk2, q) { marcaCond(D, cx + (q - (gg.c.tipos.length - 1) / 2) * PM, r0.y, 1, 0, kk2, SM); });
        /* (na chamada estreita a seção fica junto das marcas e o número uma linha acima) */
        var yN = r0.y - SM - 1.5 - (gg.l2 ? PILHA : 0);
        D.texto(cx, yN, gg.l1, hN, { al: "C", meio: true, attr: cm("ELE-TEXTO") });
        if (gg.l2) D.texto(cx, r0.y - SM - 1.5, gg.l2, hN, { al: "C", meio: true, attr: cm("ELE-TEXTO") });
        diag.numeros.push({ s: gg.c.lab, x: cx, y: yN, tipo: "lig", ref: [cx, r0.y], w: gg.wl });
        diag.marcas.push({ k: it.k, a: it.a, b: it.b, p: [cx, r0.y], u: [1, 0], cid: gg.c.cid, cids: [gg.c.cid], tipos: gg.c.tipos.slice(), papel: gg.c.papel });
        cids.push(gg.c.cid); uso.cond++;
      }); });
      diag.chamadas.push({ k: it.k, a: it.a, b: it.b, ext: !!p0.ext, masc: !!p0.masc, amb: p0.am.id, base: [p0.linhas[0].x0, p0.linhas[0].y, p0.linhas[0].x1, p0.linhas[0].y], linhas: p0.linhas.map(function (r0) { return [r0.x0, r0.y, r0.x1, r0.y]; }), lider: [A, T], ponta: [T, Ab], box: p0.box, cids: cids });
    }
    /* ---------- MARCAS SOBRE O ELETRODUTO (pedido 244): cada circuito é um grupo de marcas em pé sobre a própria linha, com o número logo acima,
       lido da esquerda para a direita (em linha vertical, de baixo para cima). Cabe quando o retângulo do grupo não toca texto, símbolo, parede
       nem outro eletroduto; o trecho que corre dentro da parede pode cruzar o contorno dela (é onde ele está) */
    function cruzaQuad(q, box) {   /* retângulo inclinado (4 cantos) x caixa alinhada */
      return cruzaQQ(q, [[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]]);
    }
    function cruzaQQ(q, B) {   /* dois retângulos inclinados: eixos separadores dos dois */
      var eixos = [[B[1][0] - B[0][0], B[1][1] - B[0][1]], [B[3][0] - B[0][0], B[3][1] - B[0][1]], [q[1][0] - q[0][0], q[1][1] - q[0][1]], [q[3][0] - q[0][0], q[3][1] - q[0][1]]];
      for (var i = 0; i < 4; i++) {
        var e = eixos[i], a0 = 1e18, a1 = -1e18, b0 = 1e18, b1 = -1e18;
        for (var j = 0; j < 4; j++) { var pa = q[j][0] * e[0] + q[j][1] * e[1], pb = B[j][0] * e[0] + B[j][1] * e[1]; if (pa < a0) a0 = pa; if (pa > a1) a1 = pa; if (pb < b0) b0 = pb; if (pb > b1) b1 = pb; }
        if (a1 < b0 || b1 < a0) return false;
      }
      return true;
    }
    /* ⚠ leitura do papel (de baixo ou da direita): perto da vertical (até 15 graus) o número sobe de baixo para cima; sem isto o trecho quase em pé
       saía de cabeça para baixo ("9" lido como "6") */
    function lerNaLinha(it, s) { var pu = posEm(it, s), u = pu.u; if (Math.abs(u[0]) < 0.26 ? u[1] > 0 : u[0] < 0) u = [-u[0], -u[1]]; return { p: pu.p, u: u }; }
    /* as paredes como são desenhadas (as da arquitetura, quando vieram) — não só as que têm ponto elétrico */
    var paredesDes = arr(LE.paredesPlanta && LE.paredesPlanta.length ? LE.paredesPlanta : walls).filter(function (w) { return (w.pav || 0) === pav.k && arr(w.pts).length >= 3; }).map(function (w) { return arr(w.pts).map(function (q) { return P(q[0], q[1]); }); });
    function grupoLivre(it, g, s, meus, lado) {   /* lado 1 = número acima das marcas; -1 = abaixo (quando em cima há outra linha) */
      var h = g.w / 2 + (g.pm < PM ? 0.15 : 0.3); if (s - h < 0.8 || s + h > it.L - 0.8) return null;
      var a = posEm(it, s - g.w / 2).u, b = posEm(it, s + g.w / 2).u; if (a[0] * b[0] + a[1] * b[1] < 0.88) return null;   /* canto (mais de 28 graus entre as pontas do grupo): as marcas não dobram */
      var pu = lerNaLinha(it, s), p = pu.p, u = pu.u, n = [u[1], -u[0]], topo = g.sm + 0.5 + 0.76 * g.ht + 0.3, baixo = g.lab2 ? topo : (g.c.tipos.length ? g.sm + 0.3 : 0.2);
      function pt(du, dn) { return [p[0] + u[0] * du + lado * n[0] * dn, p[1] + u[1] * du + lado * n[1] * dn]; }
      var q = [pt(-h, topo), pt(h, topo), pt(h, -baixo), pt(-h, -baixo)];
      var xs = q.map(function (w) { return w[0]; }), ys = q.map(function (w) { return w[1]; }), bb = [Math.min.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, xs), Math.max.apply(null, ys)];
      if (bb[0] < areaD[0] || bb[2] > areaD[2] || bb[1] < areaD[1] || bb[3] > areaD[3]) return null;
      var i, j;
      for (i = 0; i < meus.length; i++) if (cruzaQuad(q, meus[i])) return null;
      for (i = 0; i < diag.naLinha.length; i++) if (cruzaQQ(q, diag.naLinha[i].q)) return null;
      /* os símbolos (muitos são desenhados DEPOIS da fiação): amostra o retângulo do grupo de 0,5 em 0,5 mm */
      var S = simbolosN(), perto = S.filter(function (s0) { var r0 = s0.rc + 0.6; return !(s0.x + r0 < bb[0] || s0.x - r0 > bb[2] || s0.y + r0 < bb[1] || s0.y - r0 > bb[3]); });
      for (var du = -h; perto.length && du <= h + 0.2; du += 0.4) for (var dn = -baixo; dn <= topo + 0.2; dn += 0.4) { var am = pt(Math.min(du, h), Math.min(dn, topo)); for (i = 0; i < perto.length; i++) if (dentroF(am, perto[i].f, 0.2)) return null; }
      for (i = 0; i < blocosPlan.length; i++) if (blocosPlan[i].vivo !== false && cruzaQuad(q, [blocosPlan[i].box[0] - 0.4, blocosPlan[i].box[1] - 0.4, blocosPlan[i].box[2] + 0.4, blocosPlan[i].box[3] + 0.4])) return null;
      indexaTb();
      var tb0 = D.tb || [];
      for (var cx = Math.floor((bb[0] - 0.4) / CEL); cx <= Math.floor((bb[2] + 0.4) / CEL); cx++) for (var cy = Math.floor((bb[1] - 0.4) / CEL); cy <= Math.floor((bb[3] + 0.4) / CEL); cy++) {
        var lt = gradeTb[cx + "," + cy]; if (lt) for (i = 0; i < lt.length; i++) if (cruzaQuad(q, [tb0[lt[i]][0] - 0.3, tb0[lt[i]][1] - 0.3, tb0[lt[i]][2] + 0.3, tb0[lt[i]][3] + 0.3])) return null;
      }
      /* traços: no referencial do grupo (u, n); o próprio eletroduto não conta */
      /* fiação e símbolos nunca; o contorno da parede só barra o NÚMERO (as marcas podem pisar nele, como à mão) e, dentro da parede, nem isso:
         ele é o fundo da própria linha */
      var dentroP = it.parede || paredesDes.some(function (pp) { return pip(p, pp); });
      var ls = tracosPerto(bb[0] - 0.4, bb[1] - 0.4, bb[2] + 0.4, bb[3] + 0.4, false), loc = function (x, y) { return [(x - p[0]) * u[0] + (y - p[1]) * u[1], lado * ((x - p[0]) * n[0] + (y - p[1]) * n[1])]; }, cx0 = [-h - 0.3, -baixo - 0.3, h + 0.3, topo + 0.3];
      for (j = 0; j < ls.length; j++) { if (donoDe(ls[j]) === it.k) continue; if (segCaixa(loc(ls[j][0], ls[j][1]), loc(ls[j][2], ls[j][3]), cx0)) return null; }
      if (!dentroP && !g.solto) {
        var soArq = tracosPerto(bb[0] - 0.4, bb[1] - 0.4, bb[2] + 0.4, bb[3] + 0.4, true), cxN = [-h - 0.2, g.sm + 0.2, h + 0.2, topo];
        for (j = 0; j < soArq.length; j++) if (ls.indexOf(soArq[j]) < 0 && segCaixa(loc(soArq[j][0], soArq[j][1]), loc(soArq[j][2], soArq[j][3]), cxN)) return null;
      }
      return { s: s, p: p, u: u, n: n, g: g, q: q, bb: bb, lado: lado };
    }
    /* parcial: grava na linha os grupos que cabem (só o resto vai para a chamada). aperta: letra 2,0 mm e marcas a 1 mm, para o trecho curto.
       solto: última tentativa antes de uma chamada que cruzaria fiação — o número pode pisar no contorno da parede */
    function marcasNaLinha(it, parcial, solto, aperta) {
      indexaSg();
      /* a seção fora do padrão vai do lado ("15 #1,5"); quando o trecho é curto, o número fica em cima e a seção embaixo das marcas */
      function grupo(c, pilha) {
        var i2 = c.lab.indexOf(" #"), l1 = pilha && i2 > 0 ? c.lab.slice(0, i2) : c.lab, l2 = pilha && i2 > 0 ? c.lab.slice(i2 + 1) : "";
        /* apertado: letra 2,04 mm (nada abaixo de 2,0 mm no papel) e marcas a 1 mm; mini (última saída) só encurta as marcas */
        var mini = aperta === 2, pm = mini ? 0.9 : (aperta || solto ? 1.0 : PM), ht = aperta || solto ? hN * 0.85 : hN, sm = mini ? 1.0 : SM;
        var wm = c.tipos.length ? (c.tipos.length - 1) * pm + 1.2 : 0, wl = Math.max(A0.largTexto(l1, ht), l2 ? A0.largTexto(l2, ht) : 0);
        return { c: c, l1: l1, lab2: l2, wl: A0.largTexto(l1, ht), w: Math.max(wm, wl), solto: !!solto, pm: pm, ht: ht, sm: sm };
      }
      var temSec = it.cs.some(function (c) { return c.lab.indexOf(" #") > 0; });
      var grupos = it.cs.map(function (c) { return grupo(c, false); });
      var FOLGA = aperta || solto ? 0.7 : 1.3, total = grupos.reduce(function (s0, g) { return s0 + g.w; }, 0) + FOLGA * (grupos.length - 1), postos = null, meio = it.L / 2, i;
      /* juntos, do meio do trecho para as pontas; primeiro com o número em cima, depois embaixo */
      for (var ld = 1; ld >= -1 && !postos; ld -= 2) for (var d = 0; d <= it.L / 2 && !postos; d += 1.5) for (var sg = 0; sg < (d ? 2 : 1) && !postos; sg++) {
        var s0 = meio - total / 2 + (sg ? -d : d), lst = [], cur = s0;
        for (i = 0; i < grupos.length; i++) { var r = grupoLivre(it, grupos[i], cur + grupos[i].w / 2, [], ld); if (!r || lst.some(function (o1) { return cruzaQQ(r.q, o1.q); })) break; lst.push(r); cur += grupos[i].w + FOLGA; }
        if (i === grupos.length) postos = lst;
      }
      /* separados: cada circuito no lugar livre mais perto do meio do mesmo trecho */
      var sobra = [];
      if (!postos && (grupos.length > 1 || temSec)) {
        /* os lugares possíveis de cada grupo, do mais perto da sua fatia do trecho para fora; depois a combinação que acomoda mais grupos sem um
           pisar no outro (só gulosa, o primeiro tomava o meio e o segundo ficava sem lugar) */
        var cand = grupos.map(function (g, gi) {
          var alvo = it.L * (gi + 0.5) / grupos.length, lst = [], formas = temSec && g.c.lab.indexOf(" #") > 0 ? [g, grupo(g.c, true)] : [g];
          formas.forEach(function (gf, f) {
            for (var l2 = 1; l2 >= (gf.lab2 ? 1 : -1); l2 -= 2) for (var d2 = 0; d2 <= it.L && lst.length < 40 * (f + 1); d2 += 0.75) for (var s2 = 0; s2 < (d2 ? 2 : 1); s2++) { var r2 = grupoLivre(it, gf, alvo + (s2 ? -d2 : d2), [], l2); if (r2) lst.push(r2); }
          });
          return lst;
        });
        var soltos = [], meus = [], melhor = [], passos = 0;
        (function escolhe(gi, posto) {
          if (++passos > 4000) return;
          if (gi === grupos.length) { if (posto.length > melhor.length) melhor = posto.slice(); return; }
          if (posto.length + grupos.length - gi <= melhor.length) return;
          for (var ci = 0; ci < cand[gi].length && melhor.length < grupos.length; ci++) {
            var r3 = cand[gi][ci], caixaM = [r3.bb[0] - 0.4, r3.bb[1] - 0.4, r3.bb[2] + 0.4, r3.bb[3] + 0.4];
            if (meus.some(function (m3) { return cruzaQuad(r3.q, m3); }) || posto.some(function (o2) { return cruzaQQ(r3.q, o2.q); })) continue;
            meus.push(caixaM); posto.push(r3); escolhe(gi + 1, posto); posto.pop(); meus.pop();
          }
          if (melhor.length < grupos.length) escolhe(gi + 1, posto);   /* sem este grupo: o resto ainda pode entrar */
        })(0, []);
        if (melhor.length < grupos.length && !parcial) return false;
        soltos = melhor;
        grupos.forEach(function (g) { if (!soltos.some(function (r4) { return r4.g.c === g.c; })) sobra.push(g.c); });
        if (soltos.length) postos = soltos;
      }
      if (!postos) return false;
      postos.forEach(function (r) { desenhaNaLinha(it, r); });
      if (sobra.length) { it.cs = sobra; return false; }
      return true;
    }
    function desenhaNaLinha(it, r) {
      var c = r.g.c, p = r.p, u = r.u, n = r.n, q4 = r.q;
      /* o retângulo do grupo fica reservado: rótulo de ponto, bloco do cômodo e chamada não pisam nas marcas */
      fixosCp.push({ t: "o", c: [(q4[0][0] + q4[2][0]) / 2, (q4[0][1] + q4[2][1]) / 2], u: u, v: n, hu: Math.sqrt(Math.pow(q4[1][0] - q4[0][0], 2) + Math.pow(q4[1][1] - q4[0][1], 2)) / 2 - 0.15, hv: Math.sqrt(Math.pow(q4[3][0] - q4[0][0], 2) + Math.pow(q4[3][1] - q4[0][1], 2)) / 2 - 0.15 });
      var ht = r.g.ht, sm = r.g.sm;
      c.tipos.forEach(function (kk2, q) { var off = (q - (c.tipos.length - 1) / 2) * r.g.pm; marcaCond(D, p[0] + u[0] * off, p[1] + u[1] * off, u[0], u[1], kk2, sm); });
      var alt = r.lado > 0 ? sm + 0.5 : -(sm + 0.5 + 0.76 * ht), bx = p[0] + n[0] * alt, by = p[1] + n[1] * alt, ang = Math.atan2(u[1], u[0]) * 180 / Math.PI;
      var rot = Math.abs(ang) < 0.5 ? 0 : Math.round(ang * 10) / 10;
      D.texto(bx, by, r.g.l1, ht, { al: "C", rot: rot, attr: cm("ELE-TEXTO") });
      if (r.g.lab2) { var b2 = -(sm + 0.5 + 0.76 * ht); D.texto(p[0] + n[0] * b2, p[1] + n[1] * b2, r.g.lab2, ht, { al: "C", rot: rot, attr: cm("ELE-TEXTO") }); }
      var meio = [bx + n[0] * 0.38 * ht, by + n[1] * 0.38 * ht];
      if (!c.tipos.length) { diag.numeros.push({ s: c.lab, x: meio[0], y: meio[1], tipo: "dn", ref: p, w: r.g.wl }); diag.naLinha.push({ k: it.k, s: r.s, p: p, u: u, lab: c.lab, cid: c.cid, tipos: [], q: r.q }); return; }
      diag.numeros.push({ s: c.lab, x: meio[0], y: meio[1], tipo: "lig", ref: p, w: r.g.wl });
      diag.marcas.push({ k: it.k, a: it.a, b: it.b, p: p, u: u, cid: c.cid, cids: [c.cid], tipos: c.tipos.slice(), papel: c.papel });
      diag.naLinha.push({ k: it.k, s: r.s, p: p, u: u, lab: c.lab, cid: c.cid, tipos: c.tipos.slice(), q: r.q });
      uso.cond++;
    }
    /* resolve em conjunto: mais circuitos e trechos mais curtos primeiro; quem não cabe tenta de novo tirando uma chamada vizinha e recolocando-a depois */
    /* RODADA 11: `depoisTudo` roda quando as chamadas acabam. As duas passadas (a 1ª de todos os trechos, a 2ª só dos que não couberam) são laços
       sobre os trechos NA MESMA ORDEM de antes — a ordem importa (cada chamada vê as já postas) —, só que passam por `laco`, que sem `etapas` é o
       forEach de sempre e com `etapas` cede o quadro entre uma iteração e outra. Resultado idêntico. */
    /* a ligação sem lugar para a chamada perde o número do circuito, mas o DIÂMETRO fora da nota nunca: sai numa etiqueta solta (a mesma busca de lugar livre, sem máscara) */
    function dnSolto(it) {
      var cdn = it.cs.filter(function (c0) { return c0.cid === "~dn"; })[0]; if (!cdn || !it.pts || it.pts.length < 2) return;
      var a0 = it.pts[0], b0 = it.pts[it.pts.length - 1], mi = it.pts[Math.floor(it.pts.length / 2)];
      rotPts.push({ sm: { cen: [(a0[0] + b0[0]) / 2, (a0[1] + b0[1]) / 2], q: mi, nrm: [1, 0], caixa: false }, l1: cdn.lab, l2: "", lum: true, dn: true, k: it.k });
    }
    function resolveChamadas(lista, depoisTudo) {
      indexaSg();
      segsLig.forEach(function (q) { donoSeg[q.a[0].toFixed(3) + "," + q.a[1].toFixed(3) + "," + q.b[0].toFixed(3) + "," + q.b[1].toFixed(3)] = q.k; });
      var ord = lista.slice().sort(function (a1, b1) { return (b1.cs.length - a1.cs.length) || (a1.L - b1.L); }), falhas = [];
      /* ⚠ PEDIDO 244: primeiro as marcas DIRETO sobre o eletroduto (como no desenho feito à mão); só o trecho sem espaço leva a chamada */
      function passada0(it) { if (it.cs.length && marcasNaLinha(it)) it.naLinha = true; }
      function passada1(it) {
        if (it.naLinha) return;
        if (!it.cs.length) { diag.semMarca++; diag.semIdent.push({ k: it.k, motivo: "sem-condutor", desenhado: true }); return; }
        var p0 = tentaPlano(it, it.cs);
        if (p0) { planos.push(p0); return; }
        falhas.push(it);
      }
      function passada2(it) {
        var mid = ptS(it, it.L / 2), viz = planos.filter(function (o) { return o.vivo && Math.hypot(o.T[0] - mid[0], o.T[1] - mid[1]) < 55; }).sort(function (a1, b1) { return Math.hypot(a1.T[0] - mid[0], a1.T[1] - mid[1]) - Math.hypot(b1.T[0] - mid[0], b1.T[1] - mid[1]); }).slice(0, 7), feito = false, i, j;
        viz = viz.slice(0, 5);
        /* tira UMA chamada vizinha, coloca o trecho e recoloca a vizinha; depois, PARES de vizinhas */
        var combos = []; for (i = 0; i < viz.length; i++) combos.push([viz[i]]); for (i = 0; i < Math.min(viz.length, 4); i++) for (j = i + 1; j < Math.min(viz.length, 4); j++) combos.push([viz[i], viz[j]]);
        for (i = 0; i < combos.length && !feito; i++) {
          var tirados = combos[i], novos = [];
          tirados.forEach(function (o) { o.vivo = false; });
          var pn = tentaPlano(it, it.cs), ok = !!pn;
          if (pn) { planos.push(pn); novos.push(pn); }
          for (j = 0; j < tirados.length && ok; j++) { var po = tentaPlano(tirados[j].it, tirados[j].cs); if (po) { planos.push(po); novos.push(po); } else ok = false; }
          if (ok) feito = true; else { novos.forEach(function (n0) { n0.vivo = false; }); tirados.forEach(function (o) { o.vivo = true; }); }
        }
        /* o.rapido (vista do BIM ao vivo): sem as buscas finas, que custam segundos por trecho apertado; o trecho fica sem chamada e o aviso conta */
        if (!feito && rapidoPl) { it.semChamada = true; diag.semMarca++; diag.semChamada.push(it.k); diag.semIdent.push({ k: it.k, motivo: "sem-lugar", desenhado: true }); dnSolto(it); return; }
        if (!feito) {
          /* o bloco do ambiente (nome, área...) é o último a ceder: sai do lugar, a chamada entra e o bloco procura outro lugar dentro do ambiente */
          var blv = blocosPlan.filter(function (b0) { return b0.vivo !== false && Math.hypot(b0.cc[0] - mid[0], b0.cc[1] - mid[1]) < 70; }).sort(function (a1, b1) { return Math.hypot(a1.cc[0] - mid[0], a1.cc[1] - mid[1]) - Math.hypot(b1.cc[0] - mid[0], b1.cc[1] - mid[1]); });
          for (i = 0; i < blv.length && !feito; i++) {
            var b1 = blv[i]; b1.vivo = false;
            var vals = candidatosValidos(it, it.cs, false, false, 12).concat(candidatosValidos(it, it.cs, true, false, 12), candidatosValidos(it, it.cs, true, true, 8));
            for (j = 0; j < vals.length && !feito; j++) {
              planos.push(vals[j]);
              var nc = procuraNoAmb(b1.pref, b1.wB, b1.hB, b1.poly, b1);
              if (!nc) { /* corpo do bloco 15% menor, só para este ambiente cheio */
                var hh2 = b1.hh0 || b1.hh, encolhe = hh2 * 0.85 >= TMIN_PL;   /* com o piso de texto o bloco não encolhe abaixo dele */
                var wB2 = Math.max.apply(null, b1.linhas.map(function (l1) { return A0.largTexto(l1, hh2 * 0.85); })), hB2 = b1.linhas.length * hh2 * 0.85 * 1.4;
                nc = encolhe ? procuraNoAmb(b1.pref, wB2, hB2, b1.poly, b1) : null;
                if (nc) { b1.hh0 = hh2; b1.hh = hh2 * 0.85; b1.wB = wB2; b1.hB = hB2; }
              }
              if (nc) { b1.cc = nc; b1.box = [nc[0] - b1.wB / 2, nc[1] - b1.hB / 2, nc[0] + b1.wB / 2, nc[1] + b1.hB / 2]; b1.vivo = true; feito = true; } else { vals[j].vivo = false; }
            }
            if (!feito) b1.vivo = true;
          }
        }
        if (!feito) { var pf = tentaPlano(it, it.cs, true); if (pf) { planos.push(pf); feito = true; } }   /* busca fina: passo de 2% no trecho, ângulos de 10 em 10 graus, comprimentos de 1 em 1 mm */
        if (!feito) {   /* antes da máscara, que cruza fiação: as marcas na linha com o número podendo pisar no contorno da parede */
          if (marcasNaLinha(it, true, true, 2)) { it.naLinha = true; feito = true; }
          indexaSg(); cacheCand = {}; cacheMalha = {};
        }
        if (!feito && it.cs.length > 1) {
          /* última saída: os circuitos do trecho em duas chamadas (cada uma com a metade dos grupos) */
          var m1 = Math.ceil(it.cs.length / 2), pa1 = tentaPlano(it, it.cs.slice(0, m1));
          if (pa1) { planos.push(pa1); var pb1 = tentaPlano(it, it.cs.slice(m1)); if (pb1) { planos.push(pb1); feito = true; } else pa1.vivo = false; }
        }
        if (!feito) { var pe = tentaPlano(it, it.cs, true, true); if (pe) { planos.push(pe); feito = true; } else if (it.cs.length > 1) { var m2 = Math.ceil(it.cs.length / 2), pe1 = tentaPlano(it, it.cs.slice(0, m2), true, true); if (pe1) { planos.push(pe1); var pe2 = tentaPlano(it, it.cs.slice(m2), true, true); if (pe2) { planos.push(pe2); feito = true; } else pe1.vivo = false; } } }
        if (!feito && it.cs.length > 1) {
          /* último recurso: um grupo por chamada (cada uma com o seu líder, até 22 mm) */
          var unicos = [], okU = true;
          for (i = 0; i < it.cs.length && okU; i++) { var pu = tentaPlano(it, [it.cs[i]], true, true); if (pu) { planos.push(pu); unicos.push(pu); } else okU = false; }
          if (okU) feito = true; else unicos.forEach(function (u0) { u0.vivo = false; });
        }
        if (!feito) { var pm = tentaPlano(it, it.cs, true, true, true); if (pm) { planos.push(pm); feito = true; } }   /* última saída: chamada com máscara branca (ver mascaraCabe) */
        if (!feito && it.cs.length > 1) {
          var unicosM = [], okM = true;
          for (i = 0; i < it.cs.length && okM; i++) { var pum = tentaPlano(it, [it.cs[i]], true, true, true); if (pum) { planos.push(pum); unicosM.push(pum); } else okM = false; }
          if (okM) feito = true; else unicosM.forEach(function (u0) { u0.vivo = false; });
        }
        /* ⚠ 29/12/2026 (#262): depois de tudo, a chamada ESTREITA (o número em cima e a seção embaixo dele). Roteiro do defeito: luminária -> interruptor no corredor, ao lado do quadro;
           "15 #1,5" numa linha pede 11,6 mm livres, não havia, e o trecho ficava sem dizer circuito nem bitola. Só aqui: folha que já fechava não muda */
        if (!feito && it.cs.some(function (c0) { return c0.lab.indexOf(" #") > 0; })) { var pj = tentaPlano(it, it.cs, true, true, false, true) || tentaPlano(it, it.cs, true, true, true, true); if (pj) { planos.push(pj); feito = true; } }
        if (!feito) { it.semChamada = true; diag.semMarca++; diag.semChamada.push(it.k); diag.semIdent.push({ k: it.k, motivo: "sem-lugar", desenhado: true }); dnSolto(it); }
      }
      function desenhaFim() {
      var vistoPl = {};   /* a mesma chamada (mesmo lugar, mesmos circuitos) só uma vez: trechos repetidos no modelo davam o número empilhado */
      planos.filter(function (p0) { if (!p0.vivo) return false; var kp = p0.T[0].toFixed(1) + "," + p0.T[1].toFixed(1) + ":" + p0.linhas.map(function (r0) { return r0.gs.map(function (gp) { return gp.g.c.lab; }).join("+"); }).join("/"); if (vistoPl[kp]) return false; vistoPl[kp] = 1; return true; }).forEach(desenhaPlano);
      depoisTudo();
      }
      function passada0b(it) { if (!it.naLinha && it.cs.length && (marcasNaLinha(it, false, false, 1) || marcasNaLinha(it, false, true, 2) || (it.cs.length > 1 && marcasNaLinha(it, true)))) it.naLinha = true; }
      /* os trechos que saem do quadro primeiro (é onde a linha aperta), depois os curtos: o comprido tem onde pôr as marcas depois */
      var curtos = ord.slice().sort(function (a1, b1) { return ((b1.a === "QD" || b1.b === "QD") - (a1.a === "QD" || a1.b === "QD")) || (a1.L - b1.L); });
      laco(curtos, passada0, function () { laco(curtos, passada0b, function () { indexaSg(); laco(ord, passada1, function () { laco(falhas.slice(), passada2, desenhaFim); }); }); });
    }
    /* textos: blocos dos ambientes, depois os rótulos - cada um no lugar livre mais perto (nada sobreposto) */
    function janela(q, r) { return [Math.max(areaD[0], q[0] - r), Math.max(areaD[1], q[1] - r), Math.min(areaD[2], q[0] + r), Math.min(areaD[3], q[1] + r)]; }
    var omitidos = 0;
    /* sem lugar livre de traço e de texto, o mais perto livre só de TEXTO (a linha pode passar atrás, nunca um texto por cima do outro) */
    function procuraTexto(pref, w, h2, raio) {
      var best = null, bd = 1e18, tb = D.tb || [];
      for (var yy = pref[1] - raio; yy <= pref[1] + raio; yy += 0.5) for (var xx = pref[0] - raio; xx <= pref[0] + raio; xx += 0.5) {
        var d2 = (xx - pref[0]) * (xx - pref[0]) + (yy - pref[1]) * (yy - pref[1]); if (d2 >= bd) continue;
        if (xx - w / 2 < areaD[0] || xx + w / 2 > areaD[2] || yy - h2 / 2 < areaD[1] || yy + h2 / 2 > areaD[3]) continue;
        var ok = true; for (var i4 = 0; i4 < tb.length && ok; i4++) { var b = tb[i4]; if (b[0] < xx + w / 2 + 0.4 && b[2] > xx - w / 2 - 0.4 && b[1] < yy + h2 / 2 + 0.4 && b[3] > yy - h2 / 2 - 0.4) ok = false; }
        if (ok) { bd = d2; best = [xx, yy]; }
      }
      return best;
    }
    function poe(pref, linhasT, hh, raios, folga) {
      var w = Math.max.apply(null, linhasT.map(function (s) { return A0.largTexto(s, hh); })), h2 = linhasT.length * hh * 1.25;
      for (var ir = 0; ir < raios.length; ir++) {
        var cc = D.procura([pref[0], pref[1]], w, h2, janela(pref, raios[ir]), { passo: 0.5, folga: folga || 0.4 });
        if (cc) { linhasT.forEach(function (s, j) { D.texto(cc[0], cc[1] - h2 / 2 + hh * 0.95 + j * hh * 1.25, s, hh, { al: "C", attr: cm("ELE-TEXTO") }); }); return true; }
      }
      omitidos++; return false;
    }
    /* o bloco do ambiente fica DENTRO do próprio ambiente: o lugar livre mais perto do centro, com a caixa inteira no polígono */
    function livreExtra(box, self) {
      var i, j;
      for (i = 0; i < blocosPlan.length; i++) if (blocosPlan[i] !== self && blocosPlan[i].vivo !== false && boxToca(box, blocosPlan[i].box, 0.5)) return false;
      for (i = 0; i < planos.length; i++) { var o = planos[i]; if (o.vivo === false) continue; if (boxToca(box, o.box, 0.5)) return false; var sd = segsDoPlano(o); for (j = 0; j < sd.length; j++) if (segCaixa(sd[j][0], sd[j][1], [box[0] - 0.4, box[1] - 0.4, box[2] + 0.4, box[3] + 0.4])) return false; }
      return true;
    }
    /* o lugar mais perto de pref (passo p) em area = [x0, y0, x1, y1] que passa em livreFn e não toca bloco de ambiente já posto */
    function procuraFora(pref, w, h, area, self, p, livreFn) {
      var best = null, bd = 1e18;
      for (var yy = area[1] + h / 2; yy <= area[3] - h / 2 + 1e-9; yy += p) for (var xx = area[0] + w / 2; xx <= area[2] - w / 2 + 1e-9; xx += p) {
        var d2 = (xx - pref[0]) * (xx - pref[0]) + (yy - pref[1]) * (yy - pref[1]); if (d2 >= bd) continue;
        var bx = [xx - w / 2, yy - h / 2, xx + w / 2, yy + h / 2], ok = true;
        for (var ib = 0; ib < blocosPlan.length && ok; ib++) if (blocosPlan[ib] !== self && blocosPlan[ib].box && boxToca(bx, blocosPlan[ib].box, 0.5)) ok = false;
        if (ok && livreFn(bx)) { bd = d2; best = [xx, yy]; }
      }
      return best;
    }
    /* o lugar do bloco que cruza menos eletrodutos: perto do próprio ambiente, sem tocar parede, símbolo, texto nem outro bloco */
    function procuraMenosCruzes(pref, w, h, poly, self, dentro) {
      var best = null, bc = 1e18, xs = poly.length >= 3 ? poly.map(function (q) { return q[0]; }) : [pref[0]], ys = poly.length >= 3 ? poly.map(function (q) { return q[1]; }) : [pref[1]], mg = dentro ? 0 : 25;
      var jw = [Math.max(areaD[0], Math.min.apply(null, xs) - mg), Math.max(areaD[1], Math.min.apply(null, ys) - mg), Math.min(areaD[2], Math.max.apply(null, xs) + mg), Math.min(areaD[3], Math.max.apply(null, ys) + mg)];
      for (var yy = jw[1] + h / 2; yy <= jw[3] - h / 2 + 1e-9; yy += 1.0) for (var xx = jw[0] + w / 2; xx <= jw[2] - w / 2 + 1e-9; xx += 1.0) {
        var d2 = (xx - pref[0]) * (xx - pref[0]) + (yy - pref[1]) * (yy - pref[1]);
        if (d2 >= bc) continue;   /* custo = cruzamentos x 1e6 + distância²: nem o melhor cruzamento possível (zero) ganharia daqui */
        var bx = [xx - w / 2, yy - h / 2, xx + w / 2, yy + h / 2], b = [bx[0] - 0.3, bx[1] - 0.3, bx[2] + 0.3, bx[3] + 0.3], ok = true, n0 = 0, i;
        if (dentro) { for (i = 0; i < 9 && ok; i++) { var pq = [bx[0] + w * (i % 3) / 2, bx[1] + h * Math.floor(i / 3) / 2]; if (!pip(pq, poly) || dPoly(pq, poly) < 0.4) ok = false; } if (!ok) continue; }
        for (i = 0; i < blocosPlan.length && ok; i++) if (blocosPlan[i] !== self && blocosPlan[i].box && boxToca(bx, blocosPlan[i].box, 0.5)) ok = false;
        if (!ok || tbToca(b[0], b[1], b[2], b[3])) continue;
        for (i = 0; i < simbolos.length && ok; i++) if (caixaToca(bx, simbolos[i].forma, 0.5)) ok = false;
        if (ok && tocaCp(bx, 0.5)) ok = false;
        if (!ok) continue;
        var stp = ++carimboN, c0 = Math.floor(b[0] / CEL), c1 = Math.floor(b[2] / CEL), r0 = Math.floor(b[1] / CEL), r1 = Math.floor(b[3] / CEL);
        for (var cx = c0; cx <= c1 && ok; cx++) for (var cy = r0; cy <= r1 && ok; cy++) {
          var lst = gradeSg[cx + "," + cy]; if (!lst) continue;
          for (i = 0; i < lst.length && ok; i++) { var ix = lst[i]; if (carimboSg[ix] === stp) continue; carimboSg[ix] = stp; var g0 = D.sg[ix]; if (!segCaixa([g0[0], g0[1]], [g0[2], g0[3]], b)) continue; if (ix < arqN) ok = false; else n0++; }
        }
        if (!ok) continue;
        var cst = n0 * 1e6 + d2; if (cst < bc) { bc = cst; best = [xx, yy]; }
      }
      return best;
    }
    /* o polo de inacessibilidade (aproximado): o ponto do polígono mais longe das paredes, por grade 24 x 24 e dois refinos. Com `perto` (o centro
       do ambiente quando ele cai dentro), entre pontos quase tão afastados fica o mais perto dele — o bloco não foge do meio da sala sem motivo */
    function poloAmb(poly, perto) {
      var xs = poly.map(function (q) { return q[0]; }), ys = poly.map(function (q) { return q[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var best = null, bv = -1, sx = (x1 - x0) / 24, sy = (y1 - y0) / 24, cx0 = x0, cy0 = y0, nx = 24, ny = 24;
      for (var it = 0; it < 3; it++) {
        for (var i = 0; i <= nx; i++) for (var j = 0; j <= ny; j++) {
          var pt = [cx0 + i * sx, cy0 + j * sy]; if (!pip(pt, poly)) continue;
          var v = dPoly(pt, poly) - (perto ? 0.02 * Math.hypot(pt[0] - perto[0], pt[1] - perto[1]) : 0); if (v > bv) { bv = v; best = pt; }
        }
        if (!best) break;
        cx0 = best[0] - sx; cy0 = best[1] - sy; sx /= 6; sy /= 6; nx = 12; ny = 12;
      }
      return best || perto || [(x0 + x1) / 2, (y0 + y1) / 2];
    }
    /* ⚠ a caixa cruza FIAÇÃO (18/12/2026, revisão adversarial)? Traço desenhado depois de fioN (linha de base, marcas N/F/T/R, linha da chamada) ou a
       seta/caixa de uma chamada viva. A máscara branca pode esconder trecho de eletroduto, nunca condutor nem chamada: quem lê contaria menos fios */
    function cruzaFiacao(bx) {
      var b = [bx[0] - 0.3, bx[1] - 0.3, bx[2] + 0.3, bx[3] + 0.3], i, j;
      if (typeof fioN === "number") {
        var stp = ++carimboN, c0 = Math.floor(b[0] / CEL), c1 = Math.floor(b[2] / CEL), r0 = Math.floor(b[1] / CEL), r1 = Math.floor(b[3] / CEL);
        for (var cx = c0; cx <= c1; cx++) for (var cy = r0; cy <= r1; cy++) {
          var lst = gradeSg[cx + "," + cy]; if (!lst) continue;
          for (i = 0; i < lst.length; i++) { var ix = lst[i]; if (ix < fioN || carimboSg[ix] === stp) continue; carimboSg[ix] = stp; var g0 = D.sg[ix]; if (segCaixa([g0[0], g0[1]], [g0[2], g0[3]], b)) return true; }
        }
      }
      for (i = 0; i < planos.length; i++) { var o = planos[i]; if (o.vivo === false) continue; if (boxToca(bx, o.box, 0.3)) return true; var sd = segsDoPlano(o); for (j = 0; j < sd.length; j++) if (segCaixa(sd[j][0], sd[j][1], b)) return true; }
      return false;
    }
    /* a caixa cruza traço de arquitetura (parede, vão, porta)? — pela grade dos traços (os da arquitetura vêm antes de arqN) */
    function cruzaParede(bx) {
      var b = [bx[0] - 0.2, bx[1] - 0.2, bx[2] + 0.2, bx[3] + 0.2], stp = ++carimboN, c0 = Math.floor(b[0] / CEL), c1 = Math.floor(b[2] / CEL), r0 = Math.floor(b[1] / CEL), r1 = Math.floor(b[3] / CEL);
      for (var cx = c0; cx <= c1; cx++) for (var cy = r0; cy <= r1; cy++) {
        var lst = gradeSg[cx + "," + cy]; if (!lst) continue;
        for (var i = 0; i < lst.length; i++) { var ix = lst[i]; if (ix >= arqN || carimboSg[ix] === stp) continue; carimboSg[ix] = stp; var g0 = D.sg[ix]; if (segCaixa([g0[0], g0[1]], [g0[2], g0[3]], b)) return true; }
      }
      return false;
    }
    function procuraNoAmb(pref, w, h, poly, self) {
      var best = null, bd = 1e18, i, j, pxs = poly.map(function (q) { return q[0]; }), pys = poly.map(function (q) { return q[1]; });
      var pb = [Math.min.apply(null, pxs), Math.min.apply(null, pys), Math.max.apply(null, pxs), Math.max.apply(null, pys)];
      for (var yy = pref[1] - 40; yy <= pref[1] + 40; yy += 1.0) for (var xx = pref[0] - 60; xx <= pref[0] + 60; xx += 1.0) {
        var d2 = (xx - pref[0]) * (xx - pref[0]) + (yy - pref[1]) * (yy - pref[1]); if (d2 >= bd) continue;
        if (xx - w / 2 < pb[0] || xx + w / 2 > pb[2] || yy - h / 2 < pb[1] || yy + h / 2 > pb[3]) continue;   /* a caixa não cabe na caixa do ambiente: nem testa o polígono */
        var ok = true, bx = [xx - w / 2, yy - h / 2, xx + w / 2, yy + h / 2];
        if (!pip([bx[0], bx[1]], poly) || !pip([bx[2], bx[1]], poly) || !pip([bx[0], bx[3]], poly) || !pip([bx[2], bx[3]], poly)) continue;
        if (!livreG(bx, 0.3, true) || (semMov && cruzaMovel(bx))) continue;
        for (i = 0; i < 3 && ok; i++) for (j = 0; j < 3 && ok; j++) { var pt = [xx - w / 2 + w * i / 2, yy - h / 2 + h * j / 2]; if (!pip(pt, poly) || dPoly(pt, poly) < 0.4) ok = false; }
        if (ok && livreExtra(bx, self)) { bd = d2; best = [xx, yy]; }
      }
      return best;
    }
    /* RODADA 11 (19/12/2026): do bloco dos ambientes até o fim, a planta é uma cadeia de LAÇOS (blocos, chamadas, rótulos) ligados por `laco`: sem
       `o.etapas` é o forEach de sempre e tudo termina antes do return; com `o.etapas` cada laço cede o quadro entre as iterações e o resultado sai por
       `etapas.fim` (a ordem das iterações e o desenho são os mesmos — a prova é tools/e2e-bim-velocidade-r11.js). ⚠ `fioN` fica declarado aqui: a
       cruzaFiacao (acima) o lê, e dentro de um callback ele seria outra variável. */
    var E = o.etapas || null, RES = null, fioN;
    function laco(lista, fn, depois) { if (E) E.laco(lista, fn, depois); else { lista.forEach(function (x0) { fn(x0); }); depois(); } }
    function termina(r) { if (E) E.fim(r); else RES = r; }
    indexaSg();
    var ambVisto = {}, nomesFora = [];
    /* o nome do cômodo em 2 ou 3 linhas: do maior texto para o menor, primeiro em lugar livre, depois com máscara cruzando o mínimo de eletroduto */
    function nomeQuebrado(nome, hh, pref, poly, bl) {
      var pal = nome.split(/\s+/); if (pal.length < 2) return null;
      var hs = [hh, hPl(2.4), hPl(2.0)].filter(function (h1, i1, a1) { return a1.indexOf(h1) === i1 && h1 <= hh; });
      for (var ih = 0; ih < hs.length; ih++) {
        var h1 = hs[ih], minW = Math.max.apply(null, pal.map(function (p1) { return A0.largTexto(p1, h1); })), feitos = {};
        var ops = [A0.largTexto(nome, h1) * 0.62, minW].map(function (wm) { return A0.quebrar(nome, h1, Math.max(wm, minW) + 1e-6); }).filter(function (l0) { var c0 = l0.join("|"); if (feitos[c0] || l0.length < 2) return false; feitos[c0] = 1; return true; });
        for (var passo = 0; passo < 2; passo++) for (var io = 0; io < ops.length; io++) {
          var w1 = Math.max.apply(null, ops[io].map(function (l0) { return A0.largTexto(l0, h1); })), hB1 = ops[io].length * h1 * 1.4;
          var c1 = passo ? procuraMenosCruzes(pref, w1, hB1, poly, bl, true) : procuraNoAmb(pref, w1, hB1, poly, bl);
          if (c1) return { cc: c1, linhas: ops[io], w: w1, h: hB1, hh: h1, mascara: !!passo };
        }
      }
      return null;
    }
    function poeBlocoAmb(x) {
      var kA = txt(x.nome).toUpperCase() + "|" + (fin(x.area) ? x.area.toFixed(1) : "") + "|" + (fin(x.cx) ? x.cx.toFixed(1) : "") + "|" + (fin(x.cz) ? x.cz.toFixed(1) : ""); if (ambVisto[kA]) return; ambVisto[kA] = 1;   /* ambiente em dobro no modelo: um bloco só */
      /* o.blocoCurto (a prancha): só nome e área — perímetro, TUGs mínimas e VA de iluminação estão no quadro de ambientes e cinco
         linhas brigavam com os símbolos do cômodo */
      var g0 = x.cls && x.cls.grupo || "demais", linhas = o.blocoCurto ? [txt(x.nome), br(x.area, 2) + " m²"] : [txt(x.nome).toUpperCase(), "Área=" + br(x.area, 2) + " m²", "Perímetro=" + br(x.perimetro, 2) + " m",
        "Quant. mín. de TUGs=" + (ER0 && fin(x.area) && fin(x.perimetro) ? ER0.nTug(g0, x.area, x.perimetro, C0) : "-"), "Pot. de iluminação=" + (ER0 && fin(x.area) ? br(ER0.vaIluminacao(x.area, C0), 0) + " VA" : "-")];
      /* na prancha o nome do cômodo é o título (3 mm, negrito, em caixa normal) e a área vem menor e cinza embaixo (pedido 244) */
      var hh = hPl(o.blocoCurto ? 3.0 : 1.45), hsB = o.blocoCurto ? [hh, hPl(2.2)] : null, wB = Math.max.apply(null, linhas.map(function (l1, i1) { return A0.largTexto(l1, hsB ? hsB[i1] : hh); })), hB = hsB ? (hsB[0] + hsB[1]) * 1.4 : linhas.length * hh * 1.4, pref = P(x.cx, x.cz), cc = null, rr = [10, 20, 35, 60, 90, 130];
      var polyA = arr(x.pts).map(function (q) { return P(q[0], q[1]); });
      /* ⚠ O BLOCO NUNCA SAI DO PRÓPRIO AMBIENTE (18/12/2026, pente fino da planta elétrica): sem lugar livre dentro, ele ia para o lugar livre mais perto
         FORA — o de um quarto caiu na sala, o de um closet dentro do banheiro vizinho, o de uma circulação na sala de jantar. Agora, em ordem: lugar livre dentro
         (a partir do polo de inacessibilidade, o ponto mais longe das paredes); dentro com máscara branca, cruzando o mínimo de eletrodutos (a linha
         passa POR BAIXO, como o wipeout do CAD e como no modelo aprovado); só o nome, livre ou com máscara; e por fim o nome no polo, com máscara.
         Fora do ambiente, só quando o modelo não tem o contorno dele */
      if (polyA.length >= 3) pref = poloAmb(polyA, pip(pref, polyA) ? pref : null);
      var bl = { linhas: linhas, hh: hh, hs: hsB, wB: wB, hB: hB, pref: pref, poly: polyA, vivo: true, amb: x.id };
      if (polyA.length >= 3) {
        if (segsMov.length) { semMov = true; cc = procuraNoAmb(pref, wB, hB, polyA, bl); semMov = false; }
        if (!cc) cc = procuraNoAmb(pref, wB, hB, polyA, bl);
        if (!cc) { cc = procuraMenosCruzes(pref, wB, hB, polyA, bl, true); if (cc) bl.mascara = true; }
        if (!cc) {
          var l1N = [linhas[0]], wN = A0.largTexto(linhas[0], hh), hN0 = hh * 1.4;
          cc = procuraNoAmb(pref, wN, hN0, polyA, bl) || null;
          if (!cc) { cc = procuraMenosCruzes(pref, wN, hN0, polyA, bl, true); if (cc) bl.mascara = true; }
          /* ⚠ o nome QUEBRADO em linhas, dentro do cômodo, antes de ir para fora (28/12/2026, casa de exemplo, 1:75): "VESTÍBULO DA SUÍTE 2" (43 mm numa linha) e
             "BANHO DA SUÍTE 3" não cabiam inteiros nos cômodos estreitos, a guia não achava lugar e os dois caíam no polo, um por cima do outro e dos números */
          if (!cc && o.blocoCurto) {
            var pq = nomeQuebrado(linhas[0], hh, pref, polyA, bl);
            if (pq) { cc = pq.cc; l1N = pq.linhas; wN = pq.w; hN0 = pq.h; bl.hh = pq.hh; bl.hs = null; bl.cinza = true; bl.nomeTodo = linhas[0]; if (pq.mascara) bl.mascara = true; }
          }
          /* nem só o nome: vai para fora com uma guia (nomeComGuia), depois que todos os blocos estiverem no lugar */
          if (!cc) { nomesFora.push({ x: x, nome: linhas[0], w: wN, h: hN0, hh: hh, poly: polyA, pref: pref }); return; }
          bl.linhas = l1N; bl.wB = wB = wN; bl.hB = hB = hN0; bl.soNome = true;
        }
        bl.cc = cc; bl.box = [cc[0] - wB / 2, cc[1] - hB / 2, cc[0] + wB / 2, cc[1] + hB / 2]; blocosPlan.push(bl);
        return;
      }
      /* ⚠ 04/12/2026 (casa de referência, ELE-01): o bloco que NÃO cabe no próprio ambiente (lavabo de 2,6 m² ao lado da escada) caía, pelo
         D.procura, em cima do bloco de OUTRO ambiente — os blocos só viram texto no fim, então o D.livre não os via (7 pares na conferência).
         Os lugares de fora do ambiente agora também descartam os blocos já postos */
      for (var ir = 0; ir < rr.length && !cc; ir++) cc = procuraFora(pref, wB, hB, janela(pref, rr[ir]), bl, 0.5, function (bx) { return livreG(bx, 0.3, true); });   /* livreG = a mesma regra do D.livre (texto + traço), pela grade: o D.livre varria os 4.000 traços a cada tentativa (3,5 s na Casa de referência) */
      /* ⚠ 18/12/2026 (planta de reforma, closet de 3,6 m²): na planta cheia NENHUM lugar de 32 x 14 mm num raio de 6,5 m estava livre de traço (7.812
         posições testadas) e o bloco caía em cima de um eletroduto, com o nome do cômodo cortado pela linha. Agora o último recurso é o lugar que
         cruza MENOS eletrodutos (nunca parede, símbolo, texto ou outro bloco) e o bloco ganha um fundo branco (máscara, como o wipeout do CAD):
         a linha some atrás do texto em vez de riscar o nome */
      if (!cc) { cc = procuraMenosCruzes(pref, wB, hB, polyA, bl); if (cc) bl.mascara = true; }
      cc = cc || procuraFora(pref, wB, hB, janela(pref, 50), bl, 0.5, semTexto) || pref;
      bl.cc = cc; bl.box = [cc[0] - wB / 2, cc[1] - hB / 2, cc[0] + wB / 2, cc[1] + hB / 2]; blocosPlan.push(bl);
    }
    /* ⚠ O NOME QUE NÃO CABE VAI PARA FORA, COM UMA GUIA (25/12/2026, casa de referência, ELE-01). Roteiro do defeito: depósito de 1,6 x 1,6 m a 1:100,
       com a luz no meio, duas tomadas e a porta. Nem só o nome cabia dentro e a última saída o escrevia no polo do cômodo com máscara branca: "DEPÓSITO"
       escondia a potência, o circuito e a letra do comando da própria luz. Agora é como no desenho feito à mão: o nome fica no lugar livre mais perto e uma linha
       fina termina num ponto cheio DENTRO do ambiente. Dentro de OUTRO cômodo só se não houver lugar fora de todos (a guia diz de quem é o nome).
       A guia cruza parede (não há como entrar sem isso) e, no mínimo possível, eletroduto; nunca texto, símbolo ou bloco de outro ambiente */
    function guiaLivre(a, b) {
      var Lg = dist2(a, b), np = Math.max(2, Math.ceil(Lg / 0.6)), i, j, cruz = 0, S = simbolosN();
      for (i = 0; i < blocosPlan.length; i++) if (boxToca([Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])], blocosPlan[i].box, 0.4) && segCaixa(a, b, [blocosPlan[i].box[0] - 0.4, blocosPlan[i].box[1] - 0.4, blocosPlan[i].box[2] + 0.4, blocosPlan[i].box[3] + 0.4])) return -1;
      for (i = 0; i <= np; i++) {
        var px = a[0] + (b[0] - a[0]) * i / np, py = a[1] + (b[1] - a[1]) * i / np;
        if (tbToca(px - 0.35, py - 0.35, px + 0.35, py + 0.35)) return -1;
        for (j = 0; j < S.length; j++) if (Math.abs(S[j].x - px) < S[j].rc + 0.5 && Math.abs(S[j].y - py) < S[j].rc + 0.5 && dentroF([px, py], S[j].f, 0.4)) return -1;
      }
      var ls = tracosPerto(a[0], a[1], b[0], b[1]);
      for (i = 0; i < ls.length; i++) if (segSeg(a, b, [ls[i][0], ls[i][1]], [ls[i][2], ls[i][3]])) cruz++;
      return cruz;
    }
    function nomeComGuia(nf) {
      var P0 = nf.poly, xs = P0.map(function (q) { return q[0]; }), ys = P0.map(function (q) { return q[1]; }), alvos = [], cand = [], melhor = null, bc = 1e18, xx, yy, i, j, S = simbolosN();
      /* onde a guia termina: dentro do ambiente, longe das paredes, fora de símbolo, texto e traço */
      /* 2ª volta (só na prancha, cômodo tomado por símbolo e eletroduto): a ponta da guia pode cair sobre um traço, nunca sobre símbolo ou texto */
      for (var volta = 0; volta < (o.blocoCurto ? 2 : 1) && !alvos.length; volta++) for (yy = Math.min.apply(null, ys) + 0.6; yy < Math.max.apply(null, ys); yy += 0.8) for (xx = Math.min.apply(null, xs) + 0.6; xx < Math.max.apply(null, xs); xx += 0.8) {
        var pt = [xx, yy]; if (!pip(pt, P0) || dPoly(pt, P0) < (volta ? 0.5 : 0.9) || (volta ? tbToca(xx - 0.5, yy - 0.5, xx + 0.5, yy + 0.5) : !livreG([xx - 0.5, yy - 0.5, xx + 0.5, yy + 0.5], 0.2, true))) continue;
        for (i = 0; i < S.length; i++) if (dentroF(pt, S[i].f, 0.9)) break;
        if (i === S.length) alvos.push(pt);
      }
      if (!alvos.length) return false;
      var jw = janela(nf.pref, 55);
      for (yy = jw[1] + nf.h / 2; yy <= jw[3] - nf.h / 2; yy += 1.5) for (xx = jw[0] + nf.w / 2; xx <= jw[2] - nf.w / 2; xx += 1.5) cand.push([xx, yy, Math.hypot(xx - nf.pref[0], yy - nf.pref[1])]);
      cand.sort(function (a1, b1) { return a1[2] - b1[2]; });
      var dMaxAlvo = Math.max.apply(null, alvos.map(function (q) { return dist2(q, nf.pref); }));
      for (i = 0; i < cand.length; i++) {
        var cx = cand[i][0], cy = cand[i][1], bx = [cx - nf.w / 2, cy - nf.h / 2, cx + nf.w / 2, cy + nf.h / 2];
        if (cand[i][2] - dMaxAlvo - nf.w / 2 - 1 > bc) break;   /* daqui em diante nem a guia mais curta ganharia */
        if (!livreG(bx, 0.6, true) || tocaCp(bx, 0.6)) continue;
        var ok = true; for (j = 0; j < blocosPlan.length && ok; j++) if (boxToca(bx, blocosPlan[j].box, 0.8)) ok = false;
        for (j = 0; j < S.length && ok; j++) if (caixaToca(bx, S[j].f, 0.6)) ok = false;
        if (!ok) continue;
        var noOutro = ambsP.some(function (o1) { return pip([cx, cy], o1.pts) || pip([bx[0], cy], o1.pts) || pip([bx[2], cy], o1.pts); }) ? 30 : 0;
        [[bx[0] - 0.7, cy], [bx[2] + 0.7, cy], [cx, bx[1] - 0.5], [cx, bx[3] + 0.5]].forEach(function (s0, is) {
          for (var ia = 0; ia < alvos.length; ia++) {
            var cst = dist2(s0, alvos[ia]) + noOutro + (is > 1 ? 1.5 : 0); if (cst >= bc) continue;
            var nc = guiaLivre(s0, alvos[ia]); if (nc < 0) continue;
            cst += 6 * nc; if (cst < bc) { bc = cst; melhor = { c: [cx, cy], box: bx, de: s0, ate: alvos[ia] }; }
          }
        });
      }
      if (!melhor) return false;
      L(D, melhor.de[0], melhor.de[1], melhor.ate[0], melhor.ate[1], "ELE-TEXTO");
      var pts8 = []; for (i = 0; i < 8; i++) pts8.push([melhor.ate[0] + 0.45 * Math.cos(i * Math.PI / 4), melhor.ate[1] + 0.45 * Math.sin(i * Math.PI / 4)]);
      D.cheio(pts8, "#000", cm("ELE-TEXTO"));
      (nf.linhas || [nf.nome]).forEach(function (l0, i0) { D.texto(melhor.c[0], melhor.c[1] - nf.h / 2 + nf.hh * 0.95 + i0 * nf.hh * 1.4, l0, nf.hh, { al: "C", cor: o.blocoCurto ? "#1f2328" : (nf.linhas ? "#5c5c5c" : undefined), peso: o.blocoCurto ? 0.2 : undefined, attr: cm("ELE-TEXTO") }); });
      indexaSg();
      nf.feito = { amb: nf.x.id, c: melhor.c.slice(), box: melhor.box.slice(), mascara: false, soNome: true, nome: nf.nome, guia: [melhor.de.slice(), melhor.ate.slice()] };
      return true;
    }
    function aposBlocos() {
    fioN = D.sg.length;   /* daqui em diante, os traços são da guia do nome e da fiação (linha de base, marcas de condutor, linha da chamada): máscara nenhuma os cobre */
    if (nomesFora.length) {
      marca("ambientes");
      nomesFora.forEach(function (nf) {
        if (nomeComGuia(nf)) return;
        /* ⚠ numa linha só o nome comprido (43 mm) não acha lugar numa planta cheia, e a máscara dele apagava a luminária do vizinho: quebrado, com a guia, ele cabe */
        if (o.blocoCurto && /\s/.test(nf.nome)) {
          var um = { hh: nf.hh, w: nf.w, h: nf.h }, achou = [hPl(2.4), hPl(2.0)].some(function (h1) {
            var minP = Math.max.apply(null, nf.nome.split(/\s+/).map(function (p1) { return A0.largTexto(p1, h1); }));
            return [0.62, 0].some(function (fr) {
              nf.linhas = A0.quebrar(nf.nome, h1, Math.max(A0.largTexto(nf.nome, h1) * fr, minP) + 1e-6); nf.hh = h1; nf.h = nf.linhas.length * h1 * 1.4;
              nf.w = Math.max.apply(null, nf.linhas.map(function (l0) { return A0.largTexto(l0, h1); }));
              return nomeComGuia(nf);
            });
          });
          if (achou) return;
          nf.linhas = null; nf.hh = um.hh; nf.w = um.w; nf.h = um.h;
        }
        /* sem lugar nem para a guia: o nome no polo, com máscara (a última saída de sempre) */
        blocosPlan.push({ linhas: [nf.nome], hh: nf.hh, wB: nf.w, hB: nf.h, pref: nf.pref, poly: nf.poly, vivo: true, amb: nf.x.id, mascara: true, soNome: true, cc: nf.pref, box: [nf.pref[0] - nf.w / 2, nf.pref[1] - nf.h / 2, nf.pref[0] + nf.w / 2, nf.pref[1] + nf.h / 2] });
      });
    }
    marca("fiacao");
    /* o nome "QD" reserva o lugar antes das marcas e chamadas: depois delas, o quadro (de onde saem todos os circuitos) ficava sem nome a 1:100 */
    resolveChamadas(rotLig, aposChamadas);   /* as chamadas resolvem em conjunto com os blocos dos ambientes (que se movem dentro do ambiente se for preciso) */
    }
    function poeQD() {
      var w = A0.largTexto(NOME_QUADRO, 2.8), h2 = 3.5, best = null, bd = 1e18, aQ = qdFace ? Math.atan2(qdFace.nz, qdFace.nx) : 0;
      var qdForma = obbF(qdPos, aQ, -0.15 * k - 2, 2, -0.14 * k, 0.14 * k);
      indexaSg();
      /* 1ª e 2ª voltas: fora de qualquer eletroduto (o texto tem máscara branca e apagaria um pedaço da linha); 3ª, só se não houver lugar, aceita a linha */
      for (var volta = 0; volta < 3 && !best; volta++) for (var alc = volta === 1 ? 32 : 16, dy = -alc; dy <= alc; dy += 0.7) for (var dx = -alc; dx <= alc; dx += 0.7) {   /* 2ª volta: com muitos eletrodutos saindo do quadro o lugar limpo está mais longe */
        var d2 = dx * dx + dy * dy; if (d2 >= bd) continue;
        var cx = qdTexto[0] + dx, cy = qdTexto[1] + dy, box = [cx - w / 2, cy - h2 / 2, cx + w / 2, cy + h2 / 2], ok = true;
        if (box[0] < areaD[0] || box[2] > areaD[2] || box[1] < areaD[1] || box[3] > areaD[3] || tbToca(box[0] - 0.4, box[1] - 0.4, box[2] + 0.4, box[3] + 0.4) || cruzaParede(box) || cruzaFiacao(box) || tocaCp(box, 0.5)) continue;
        /* nem em cima do próprio quadro nem no miolo da parede (a 1:20 a parede tem 7,5 mm e o nome cabia dentro dela, escrito sobre o símbolo) */
        if (caixaToca(box, qdForma, 0.6) || paredesDes.some(function (pp) { return pip([cx, cy], pp); })) continue;
        for (var is = 0; is < simbolos.length && ok; is++) if (caixaToca(box, simbolos[is].forma, 0.5)) ok = false;
        for (var ib = 0; ib < blocosPlan.length && ok; ib++) if (boxToca(box, blocosPlan[ib].box, 1)) ok = false;
        for (var im = 0; im < diag.naLinha.length && ok; im++) if (cruzaQQ([[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]], diag.naLinha[im].q)) ok = false;
        if (volta < 2) for (var il = 0; il < segsLig.length && ok; il++) if (segCaixa(segsLig[il].a, segsLig[il].b, [box[0] - 0.5, box[1] - 0.5, box[2] + 0.5, box[3] + 0.5])) ok = false;
        if (ok) { bd = d2; best = [cx, cy]; }
      }
      if (best) D.texto(best[0], best[1] - h2 / 2 + 2.8 * 0.95, NOME_QUADRO, 2.8, { al: "C", attr: cm("ELE-TEXTO") }); else poe(qdTexto, [NOME_QUADRO], 2.8, [4, 8, 16]);
    }
    function aposChamadas() {
    /* ⚠ o nome do quadro entra DEPOIS das marcas: antes delas, "QGBT" (mais largo que "QD") ocupava o único espaço do trecho que sai do quadro e
       a ligação ficava sem dizer a sua fiação (29/12/2026, casa completa: QD -> 1ª luminária da circulação) */
    if (qdTexto) { dePeca(Z.quadro && Z.quadro.id); poeQD(); dePeca(null); }
    marca("ambientes");
    diag.blocos = blocosPlan.map(function (bl) { return { amb: bl.amb, c: bl.cc.slice(), box: bl.box.slice(), mascara: !!bl.mascara, soNome: !!bl.soNome, nome: bl.nomeTodo || bl.linhas[0] }; }).concat(nomesFora.map(function (nf) { return nf.feito; }).filter(Boolean));
    blocosPlan.forEach(function (bl) { if (bl.mascara) D.fundo(bl.box[0] - 0.35, bl.box[1] - 0.35, bl.box[2] - bl.box[0] + 0.7, bl.box[3] - bl.box[1] + 0.7, "#ffffff");   /* dentro da folga que as chamadas já respeitam (0,4 mm): a máscara nunca esconde uma chamada */ bl.linhas.forEach(function (l1, i3) { var h3 = bl.hs ? bl.hs[i3] : bl.hh, y3 = bl.hs ? bl.cc[1] - bl.hB / 2 + (i3 ? bl.hs[0] * 1.4 : 0) + h3 * 0.95 : bl.cc[1] - bl.hB / 2 + bl.hh * 0.95 + i3 * bl.hh * 1.4; var ehNome = o.blocoCurto && (bl.soNome || !i3); D.texto(bl.cc[0], y3, l1, h3, { al: "C", cor: ehNome ? "#1f2328" : (bl.hs || bl.cinza ? "#5c5c5c" : undefined), peso: ehNome ? 0.2 : undefined, attr: cm("ELE-TEXTO") }); }); });
    aposMascaras();
    }
    /* a caixa [x0, y0, x1, y1] toca a forma de um símbolo (com folga inf)? */
    function caixaToca(box, f, inf) {
      var i, j, rF = (f.t === "c" ? f.r : f.hu + f.hv) + inf;
      if (f.c[0] + rF < box[0] || f.c[0] - rF > box[2] || f.c[1] + rF < box[1] || f.c[1] - rF > box[3]) return false;
      for (i = 0; i <= 4; i++) for (j = 0; j <= 4; j++) if (dentroF([box[0] + (box[2] - box[0]) * i / 4, box[1] + (box[3] - box[1]) * j / 4], f, inf)) return true;
      if (f.t === "c") return false;
      var cs = [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]];
      for (i = 0; i < cs.length; i++) { var px = f.c[0] + f.u[0] * f.hu * cs[i][0] + f.v[0] * f.hv * cs[i][1], py = f.c[1] + f.u[1] * f.hu * cs[i][0] + f.v[1] * f.hv * cs[i][1]; if (px > box[0] - inf && px < box[2] + inf && py > box[1] - inf && py < box[3] + inf) return true; }
      return false;
    }
    function semTexto(b) { var tb = D.tb || []; for (var i = 0; i < tb.length; i++) { var t = tb[i]; if (t[0] < b[2] + 0.3 && t[2] > b[0] - 0.3 && t[1] < b[3] + 0.3 && t[3] > b[1] - 0.3) return false; } return true; }
    /* rótulo do ponto ("circuito" em cima, potência embaixo) COLADO ao símbolo, do lado de dentro do ambiente: o lugar livre mais perto do próprio símbolo */
    function poeRot(m) {
      dePeca(m.sm && m.sm.p ? m.sm.p.id : null);
      var sm = m.sm, linhasT = [m.l1, m.l2].filter(function (t1) { return t1 !== "" && t1 != null; }), res = null;
      /* o lugar livre (de traço e de texto) mais perto do próprio símbolo, do lado de dentro; em ponto muito cercado, o corpo do texto cai de 2,8 para 2,2 mm antes de o número ir longe */
      function tenta(hh) {
        if (res && res.d2 <= 121) return;
        var w = Math.max.apply(null, linhasT.map(function (s) { return A0.largTexto(s, hh); })), h2 = linhasT.length * hh * 1.25, best = null, bd = res ? res.d2 : 1e18;
        for (var dy = -16; dy <= 16; dy += 0.7) for (var dx = -16; dx <= 16; dx += 0.7) {
          var d2 = dx * dx + dy * dy; if (d2 >= bd) continue;
          var cx = sm.cen[0] + dx, cy = sm.cen[1] + dy, box = [cx - w / 2, cy - h2 / 2, cx + w / 2, cy + h2 / 2], ok = true;
          if (box[0] < areaD[0] || box[2] > areaD[2] || box[1] < areaD[1] || box[3] > areaD[3]) continue;
          if (sm.caixa) for (var ic = 0; ic < 4 && ok; ic++) { var cxx = ic % 2 ? box[2] : box[0], cyy = ic < 2 ? box[1] : box[3]; if ((cxx - sm.q[0]) * sm.nrm[0] + (cyy - sm.q[1]) * sm.nrm[1] < 0.3) ok = false; }
          for (var is = 0; is < simbolos.length && ok; is++) if (caixaToca(box, simbolos[is].forma, 0.5)) ok = false;
          if (ok && tocaCp(box, 0.5)) ok = false;
          if (ok && o.blocoCurto) for (var ib = 0; ib < blocosPlan.length && ok; ib++) if (boxToca(box, blocosPlan[ib].box, 1.5)) ok = false;   /* folga do nome do cômodo */
          if (ok && semMov && cruzaMovel(box)) ok = false;
          if (ok && livreG(box, 0.2, true)) { bd = d2; best = [cx, cy]; }
        }
        if (best) res = { d2: bd, c: best, hh: hh, w: w, h2: h2 };
      }
      /* na prancha, UM corpo de letra por tipo de informação (circuito/carga 2,4; etiqueta complementar 2,0) e primeiro o lugar que não cai
         sobre móvel; só se não houver, o lugar livre de sempre (o desenho põe o fundo branco do tamanho do texto) */
      var corpos = o.blocoCurto ? [m.lum ? 2.0 : 2.4] : [2.8, 2.2];
      if (o.blocoCurto && segsMov.length) { semMov = true; corpos.forEach(tenta); semMov = false; }
      if (!res) corpos.forEach(tenta);
      /* ⚠ sem lugar livre de traço (18/12/2026): o rótulo do ponto não some mais — vai ao lugar mais perto sem texto, símbolo nem parede, com
         máscara branca (a linha passa por baixo, como no bloco do ambiente). Antes, "N rótulo(s) sem lugar livre" e o ponto ficava sem número */
      /* em planta apertada (1:100) o corpo cai até 2,0 mm, o menor da folha, antes de o ponto ficar sem número */
      if (!m.lum) (o.blocoCurto ? [2.4, 2.0] : [2.2, 2.0]).forEach(function (hhM) {
        if (res && res.d2 <= 121) return;   /* a mais de 11 mm o número parece solto: vale o fundo branco mais perto do símbolo */
        var wM = Math.max.apply(null, linhasT.map(function (s) { return A0.largTexto(s, hhM); })), hM = linhasT.length * hhM * 1.25, bM = null, bdM = 1e18;
        for (var dyM = -20; dyM <= 20; dyM += 0.7) for (var dxM = -20; dxM <= 20; dxM += 0.7) {
          var d2M = dxM * dxM + dyM * dyM; if (d2M >= bdM) continue;
          var cxM = sm.cen[0] + dxM, cyM = sm.cen[1] + dyM, bxM = [cxM - wM / 2, cyM - hM / 2, cxM + wM / 2, cyM + hM / 2], okM = true;
          if (bxM[0] < areaD[0] || bxM[2] > areaD[2] || bxM[1] < areaD[1] || bxM[3] > areaD[3]) continue;
          if (tbToca(bxM[0] - 0.3, bxM[1] - 0.3, bxM[2] + 0.3, bxM[3] + 0.3) || cruzaParede(bxM) || cruzaFiacao(bxM)) continue;
          for (var isM = 0; isM < simbolos.length && okM; isM++) if (caixaToca(bxM, simbolos[isM].forma, 0.5)) okM = false;
          if (okM && tocaCp(bxM, 0.5)) okM = false;
          /* entre os lugares com máscara, o que tampa menos eletrodutos: o "10/100" da cozinha escondia dois de uma vez tendo onde esconder nenhum a 3 mm dali */
          if (okM) { var tapa = {}; segsLig.forEach(function (g) { if (!tapa[g.k] && segCaixa(g.a, g.b, bxM)) tapa[g.k] = 1; }); d2M += 45 * Object.keys(tapa).length + (sm.caixa && (cxM - sm.q[0]) * sm.nrm[0] + (cyM - sm.q[1]) * sm.nrm[1] < 0.3 ? 200 : 0); /* do outro lado da parede ele parece ser do cômodo vizinho: só em último caso */ if (d2M < bdM) { bdM = d2M; bM = [cxM, cyM]; } }
        }
        if (bM && (!res || bdM < res.d2 + 0)) { res = { d2: bdM, c: bM, hh: hhM, w: wM, h2: hM }; D.fundo(bM[0] - wM / 2 - 0.3, bM[1] - hM / 2 - 0.3, wM + 0.6, hM + 0.6, "#ffffff"); diag.rotMascara = (diag.rotMascara || 0) + 1; }
      });
      /* a etiqueta W/lm da luminária é complementar (os dados estão no Quadro de Luminárias): sem lugar livre NÃO leva máscara nem cruza eletroduto — some e é contada */
      if (!res && m.lum) { if (m.dn) { diag.dnSemLugar = (diag.dnSemLugar || 0) + 1; } else if (m.alt) diag.altSemLugar = (diag.altSemLugar || 0) + 1; else diag.lumSemLugar = (diag.lumSemLugar || 0) + 1; return; }
      if (!res) { omitidos++; return; }
      linhasT.forEach(function (s, j) { D.texto(res.c[0], res.c[1] - res.h2 / 2 + res.hh * 0.95 + j * res.hh * 1.25, s, res.hh, { al: "C", attr: cm("ELE-TEXTO") }); });
      diag.numeros.push({ s: linhasT.join(" "), x: res.c[0], y: res.c[1], tipo: "pt", ref: sm.cen, w: res.w });
      if (m.dn) (diag.dnSoltos = diag.dnSoltos || []).push(m.k);
    }
    function aposMascaras() {
    marca("textos");
    indexaSg();   /* ⚠ as chamadas desenharam traços depois do último índice: sem isto o livreG do rótulo não os veria */
    laco(rotPts, poeRot, function () {
    /* as marcas de condutor de CADA circuito da ligação, em grupos lado a lado ao longo da linha, com o número do circuito logo ACIMA de cada grupo, colado nele */
    dePeca(null);
    /* ⚠ o USO da legenda vem do que a planta DESENHOU (a legenda mostra só os símbolos usados): eletroduto por local (as 3 penas da tabela) e marcas de condutor */
    if (usoLocal.teto) legUso.el = 1; if (usoLocal.par) legUso.elw = 1; if (usoLocal.piso) legUso.elp = 1;
    if (rotLig.some(function (g) { return g.cs && g.cs.some(function (c0) { return c0.tipos && c0.tipos.length; }); })) legUso.cond = 1;
    termina({ nLig: nLig, nTronco: nTronco, omitidos: omitidos, nSimb: simbolos.length, legUso: legUso, diag: diag, uso: uso, lc: lc });
    });
    }
    laco(ambs, poeBlocoAmb, aposBlocos);
    return RES;
  }

  function unifilarRef(D, A0, x0, y, W, Z) {
    var circs = Z.circuitos, totVA = 0, cf = cargaFases(Z), faseDe = {}, pitch = 9.6, h = 2.0;
    cf.linhas.forEach(function (l) { faseDe[l.ci.id] = l.ok ? l.ci.fases : null; });
    circs.forEach(function (ci) { if (fin(ci.dim.va)) totVA += ci.dim.va; });
    var nL = circs.length, xB = x0 + 0.24 * W, xBrk = x0 + 0.37 * W, xDRc = x0 + 0.275 * W, xBus = x0 + 0.325 * W, xMk = x0 + 0.52 * W, xPot = x0 + 0.60 * W, xBox = x0 + 0.725 * W, wBox = x0 + W - xBox - 1;
    var yTop = y + 26, yBot = yTop + nL * pitch + 4, wDash = 0.48 * W;
    R(D, x0, y, wDash, yBot - y + 4, "ELE-QD");
    T(D, x0 + 0.12 * W * 0.0 + 12, y + 7, "Painel  QD1" + (Z.quadro && Z.quadro.ambNome ? " (" + txt(Z.quadro.ambNome) + ")" : ""), 3.4);
    T(D, x0 + 12, y + 13.5, "Pot. Instalada", 3.2); T(D, x0 + 52, y + 13.5, br(totVA, 0) + " VA", 3.2);
    T(D, x0 + 12, y + 20, "Pot. Demanda", 3.2); T(D, x0 + 52, y + 20, fin(Z.demanda.demanda_kVA) ? br(Z.demanda.demanda_kVA * 1000, 0) + " VA" : "não verificado", 3.2, { cor: fin(Z.demanda.demanda_kVA) ? undefined : K2.vermelho });
    L(D, xB, yTop - 3, xB, yBot, "ELE-BARRA");
    var ds = {}; arr(Z.drs).forEach(function (g) { ds[g.id] = g; });
    var ordem = circs.filter(function (ci) { return !ci.drId; });
    arr(Z.drs).forEach(function (g) { circs.filter(function (ci) { return ci.drId === g.id; }).forEach(function (ci) { ordem.push(ci); }); });
    var yy = yTop + pitch / 2, mostrados = {}, grupoY = {};
    ordem.forEach(function (ci) {
      var d = ci.dim, fa = faseDe[ci.id], g = ci.drId ? ds[ci.drId] : null;
      D.ponto(xB, yy, 1.0);
      if (g) {
        if (!mostrados[g.id]) {
          mostrados[g.id] = 1; grupoY[g.id] = [yy];
          L(D, xB, yy, xDRc - 4.5, yy, "ELE-CIRC"); simDR(D, xDRc, yy + 0.5, 6); L(D, xDRc + 4.5, yy, xBus, yy, "ELE-CIRC"); D.ponto(xBus, yy, 1.0);
          T(D, xDRc, yy - 4.4, "In:" + (g.In || "?") + "A-30mA", 1.8, { al: "C", cor: g.In ? undefined : K2.vermelho });
        } else { grupoY[g.id].push(yy); }
        L(D, xBus, yy, xBrk - 4.6, yy, "ELE-CIRC");
      } else L(D, xB, yy, xBrk - 4.6, yy, "ELE-CIRC");
      simDisj(D, xBrk, yy, ci.polos || 1); L(D, xBrk + 4.6, yy, xBox, yy, "ELE-CIRC");
      T(D, xBrk, yy - 6.4, (ci.polos || "?") + "P/" + (d.In || "?") + "A", 1.9, { al: "C", cor: d.In ? undefined : K2.vermelho });
      marcaCond(D, xMk - 1.6, yy, 0, 1, "N", 2.0); marcaCond(D, xMk, yy, 0, 1, "F", 2.0); marcaCond(D, xMk + 1.6, yy, 0, 1, "F", 2.0); marcaCond(D, xMk + 3.4, yy, 0, 1, "PE", 2.0);
      T(D, xMk + 1.2, yy - 3.6, ci.id.replace(/^C/, ""), 1.9, { al: "C" }); T(D, xMk + 1.2, yy + 3.6, "# " + sec(d.secao) + "mm²", 1.9, { al: "C", cor: fin(d.secao) ? undefined : K2.vermelho });
      T(D, xPot, yy - 1.0, "POT.: (" + br(d.va, 0) + " VA)", 1.9, { cor: fin(d.va) ? undefined : K2.vermelho });
      T(D, xPot + 1.6, yy + 3.6, fa ? "FASE " + fa.split("").join("+") : "SEM FASE", 1.9, { cor: fa ? undefined : K2.vermelho });
      D.fundo(xBox, yy - 3.2, wBox, 6.4, "#fff"); R(D, xBox, yy - 3.2, wBox, 6.4, "ELE-SIMBOLO");
      var ls = A0.quebrar(ci.id.replace(/^C/, "") + "-" + ci.nome, 1.9, wBox - 3);
      if (ls.length > 2) ls = [ls[0], ls[1]];
      ls.forEach(function (s, j) { T(D, xBox + wBox / 2, yy + (j - (ls.length - 1) / 2) * 2.5, s, 1.9, { al: "C", meio: true, cor: d.ok ? undefined : K2.vermelho }); });
      yy += pitch;
    });
    Object.keys(grupoY).forEach(function (id) { var ys = grupoY[id]; if (ys.length > 1) L(D, xBus, ys[0], xBus, ys[ys.length - 1], "ELE-CIRC"); });
    /* alimentação: disjuntor geral à esquerda, junção com o DPS (para o PE) */
    var yF = yTop + nL * pitch * 0.55, xj = x0 + 0.12 * W;
    L(D, x0 - 4, yF, xB, yF, "ELE-CIRC"); simDisj(D, x0 + 0.055 * W, yF, Z.geral.polos || 1); D.ponto(xj, yF, 1.0);
    T(D, x0 + 0.055 * W, yF - 5.0, "In " + (Z.geral.In ? Z.geral.In : "?") + " A", 1.9, { al: "C", cor: Z.geral.In ? undefined : K2.vermelho });
    if (Z.dps && Z.dps.exigido) {
      L(D, xj, yF, xj, yF + 14, "ELE-CIRC"); for (var q = 0; q < (Z.fases.fases.length); q++) marcaCond(D, xj, yF + 3 + q * 2.0, 1, 0, "F", 2.2); marcaCond(D, xj, yF + 3 + Z.fases.fases.length * 2.0, 1, 0, "N", 2.2);
      simDPS(D, xj, yF + 14);
      T(D, xj - 6, yF + 20, Z.dps.uc_V + " V", 1.9, { al: "D" }); T(D, xj - 6, yF + 24, (Z.dps.classe === "I" ? br(Z.dps.iimp_kA, 1) : Z.dps.in_kA) + " kA", 1.9, { al: "D" });
    }
    return Math.max(yBot, yF + 36) + 6;
  }

  /* a FOLHA ÚNICA: devolve { ok: false, motivo } quando não cabe (o gerar() cai nas várias folhas) */
  function folhaUnica(c) {
    var D = c.D, g = c.geo, a = g.area, col = g.coluna, A0 = AP(), Z = c.A, op = c.op || {}, pend = [], pav = c.pav, q = qtoDe(op);
    var x1 = a.x + 4, W1 = 164, x2 = x1 + W1 + 6, W2 = 170, x3 = x2 + W2 + 6, W3 = a.x + a.w - 3 - x3, y0 = a.y + 3;
    var yA = pecasTabela(D, A0, x1, y0, W1, Z, q, pend);
    var yB = eletrodutosTabela(D, A0, x2, resumoTabela(D, A0, x2, y0, W2, Z, pend) + 8, W2, q, pend);
    var yC = cabosTabela(D, A0, x3, y0, W3, Z, pend) + 6, yQ = tituloSub(D, x3, quadroDesenho(D, A0, x3, yC, 92, Z) + 3, "Quadro Distribuição", 4.4);
    var yL = legendaDiagramas(D, A0, x3 + 100, yC, Math.min(W3 - 100, 130), Z), yE = entradaDiagrama(D, A0, x1, yA + 8, W1, Z);
    var topo = Math.max(yE, yB, yQ, yL);
    if (topo - a.y > a.h * 0.56) return { ok: false, motivo: "as tabelas do topo passam de " + Math.round(topo - a.y) + " mm" };
    var xP = x1 + KU.legW + 6, reg = { x: xP, y: topo + 4, w: a.x + a.w - 3 - xP, h: a.y + a.h - 2 - (topo + 4) }, rp = null;
    if (!c.semPlanta) {
      var esc = escalaPlanta(Z, pav, reg.w - 16, reg.h - 24);
      if (!esc || esc > 100) return { ok: false, dividir: true, motivo: "a planta não cabe até 1:100 ao lado das tabelas (" + (esc ? "1:" + esc : "nem 1:250") + ")" };
      /* v2.3 (20/11/2026, projeto real da Reforma Casa 487): abaixo de 1:50 os símbolos e textos (tamanho fixo no papel) se amontoam
         — 294 textos sobrepostos e fios em novelo. A planta vai sozinha numa folha a 1:50 e as tabelas, o quadro e o unifilar na seguinte. */
      if (esc > 50 && !c.aceitaReduzida) return { ok: false, dividir: true, motivo: "a planta só cabe a 1:" + esc + " ao lado das tabelas: vai sozinha numa folha" };
      c.leg = { x: x1, y: topo + 4, w: KU.legW, baixo: a.y + a.h - 3 }; c.tituloPlanta = c.tituloPlanta || "Planta Baixa";
      rp = folhaPlantaRef(c, pav, reg);
      if (!c.leg.fim || c.leg.yReal < topo + 2) return { ok: false, motivo: "a legenda da planta não cabe" };
    }
    var yU = unifilarRef(D, A0, col.x + 3, col.y + 3, col.w - 6, Z), yR = yU + 2;
    var rs = resumoTextos(Z), wR = col.w - 8;
    T(D, col.x + 4, yR + 3, "DEMANDA E PADRÃO DE ENTRADA", 3.0, { peso: 0.2 }); yR += 5.5;
    rs.esq.concat(rs.dir).forEach(function (s0) { A0.quebrar(s0, KU.h, wR).forEach(function (q0) { T(D, col.x + 4, yR + KU.h, q0, KU.h, { cor: /não verificado|PROVISÓRIO/.test(q0) ? K2.vermelho : undefined }); yR += KU.h * 1.4; }); yR += 0.8; });
    if (yR > g.carimbo.y - 40) return { ok: false, motivo: "o unifilar e o resumo não deixam lugar para as notas" };
    return { ok: true, escala: rp ? "1:" + rp.esc : "SEM ESCALA", colY: yR + 2, pend: pend, esc: rp ? rp.esc : null, diag: rp ? rp.diag : null };
  }

  /* ------------------------------------------------------------ COLUNA (notas, normas, pendências) */
  function coluna(D, g, blocos, yIni) {
    var A0 = AP(), col = g.coluna, car = g.carimbo, x0 = col.x + 4, wmax = col.w - 7, y = yIni != null ? yIni : col.y + 5, yMax = car.y - 3, h = K2.hPeq;
    L(D, col.x, col.y, col.x, car.y, "ELE-MOLDURA");
    var cortou = false;
    blocos.forEach(function (b) {
      if (y + 6 > yMax) { cortou = true; return; }
      T(D, x0, y + 3, b.titulo, 3, { peso: 0.26, cor: b.cor }); y += 5.5;
      b.itens.forEach(function (it, i) {
        var pre = (i + 1) + "- ", rec = A0.largTexto(pre, h);
        A0.quebrar(it, h, wmax - rec).forEach(function (s, k) { if (y + h > yMax) { cortou = true; return; } if (!k) T(D, x0, y + h, pre, h, { cor: b.cor }); T(D, x0 + rec, y + h, s, h, { cor: b.cor }); y += h * K2.notaLinha; });
        y += K2.notaEntre;
      });
      y += K2.blocoEntre;
    });
    return !cortou;
  }
  function blocosDe(Z, extra) {
    var Tb = TB();
    // A folha vai para a obra e para o cliente: ressalva sobre a cópia ou a edição da norma é conferência interna e fica no
    // memorial de quem assina, nunca aqui.
    var notas = [
      "Divisão: iluminação separada de tomadas (" + Tb.n5410("4.2.5.5") + "); aparelho acima de 10 A em circuito independente (9.5.3.1); tomadas de cozinha, copa e área de serviço em circuitos só delas (9.5.3.2).",
      "Condutores de cobre, isolação PVC 70 °C, 450/750 V" + (Object.keys(Z.cabo1kv || {}).length ? " (nos trechos marcados com cabo 0,6/1 kV, o cabo é o 0,6/1 kV)" : "") + ". Capacidade pela Tabela 36 (2 condutores carregados — Tabela 46), fatores das Tabelas 40 e 42; coordenação IB ≤ In ≤ Iz (5.3.4.1); seção mínima pela Tabela 47; PE pela Tabela 58.",
      "Queda de tensão: até 4 % no circuito terminal e 5 % do ponto de entrega (6.2.7), cobre a 70 °C (" + Tb.RESISTENCIA.fonte + ").",
      "DR 30 mA onde a 5.1.3.2.2 exige; DPS no quadro (5.4.2.1.1; Uc pela Tabela 49).",
      "Cores (6.1.5.3): neutro azul-claro, PE verde; fase vermelho (A, B e C identificadas por anilha) e retorno preto: padrão RA (a 6.1.5.3.4 admite qualquer cor, nunca só amarelo).",
      "Demanda e padrão de entrada: " + Tb.CEMIG.fonte + ".",
      "Eletrodutos: corrugado reforçado na laje, corrugado na parede e no forro; DN pelo número de condutores (" + Tb.OCUPACAO.fonte + "); caixa de passagem a cada 15 m menos 3 m por curva (6.2.11.1.6 b)."];
    var pend = arr(Z.pendencias).map(function (p) { return p.texto; }).concat(arr(Z.avisos).filter(function (s) { return /PROVISÓRIO|ESTIMADO/.test(s); })).concat(arr(extra));
    var b = [{ titulo: "NOTAS", itens: notas }];
    if (pend.length) b.push({ titulo: "PENDÊNCIAS", itens: pend, cor: K2.vermelho });
    return b;
  }

  /* ------------------------------------------------------------ GERAR */
  function gerar(Z, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], P = PR(), A = AP();
    if (!P || !P.carimboRA || !A) return { ok: false, folhas: [], avisos: ["Motores de prancha (prancha.js, acopranchas.js) não carregados."] };
    if (!Z || !Z.ok || !arr(Z.circuitos).length) return { ok: false, folhas: [], avisos: ["Sem circuitos calculados: rode \"Circuitos e quadro\" antes das pranchas."] };
    var E = estilo(), formato = P.FORMATOS && P.FORMATOS[opcoes.formato] ? opcoes.formato : "A1", geo = P.geometria(formato, "paisagem", "RA");
    var codigo = txt(opcoes.codigo).trim() || "ELE", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje();
    var qdNome = (Z.quadro && Z.quadro.id ? "QD1" : "QD1"), qdAmb = Z.quadro && Z.quadro.ambNome ? txt(Z.quadro.ambNome).toUpperCase() : "";
    /* o quadro de cargas e o unifilar na MESMA folha quando cabem (a A1 sobrava em branco); senão, uma folha cada */
    var feitas = [];
    function nova(df, fn, Dpre) {
      var D = Dpre || new A.Desenho(E, []), c = { D: D, geo: geo, A: Z, qdNome: qdNome, qdAmb: qdAmb }, res = {}, i = feitas.length;
      try { res = fn(c) || {}; }
      catch (e) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (e && e.message ? e.message : String(e))); T(D, geo.area.x + 10, geo.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", 4.2, { cor: K2.vermelho }); }
      feitas.push({ def: df, D: D, escala: (res && res.escala) || "SEM ESCALA", rotulo: dois(i + 1), res: res });
      return res;
    }
    /* v2.0: a FOLHA ÚNICA "PROJETO ELÉTRICO" (modelo de referência) quando cabe; senão, o modo de várias folhas (v1.1) */
    var pavs = !opcoes.semPlanta && Z.leitura ? pavimentosDe(Z) : [], unica = null, motivoUnica = "", tri = null, dividida = false;
    if (opcoes.folhaUnica !== false && pavs.length) {
      tri = { D: new A.Desenho(E, []), geo: geo, A: Z, qdNome: qdNome, qdAmb: qdAmb, op: opcoes, pav: pavs[0], tituloPlanta: "Planta Baixa" };
      try { unica = folhaUnica(tri); } catch (e0) { unica = { ok: false, motivo: e0 && e0.message ? e0.message : String(e0) }; }
      if (unica.ok && !coluna(new A.Desenho(E, null), geo, blocosDe(Z, unica.pend), unica.colY)) unica = { ok: false, motivo: "as notas e pendências não cabem na coluna" };
      if (!unica.ok && unica.dividir && opcoes.dividir !== false) {
        /* a planta vai para a folha 01 (1:50); as tabelas, o quadro, o unifilar e as notas ficam na 02, no mesmo desenho da folha única */
        var tri2 = { D: new A.Desenho(E, []), geo: geo, A: Z, qdNome: qdNome, qdAmb: qdAmb, op: opcoes, pav: pavs[0], semPlanta: true };
        var u2; try { u2 = folhaUnica(tri2); } catch (e2) { u2 = { ok: false, motivo: e2 && e2.message ? e2.message : String(e2) }; }
        if (u2.ok && !coluna(new A.Desenho(E, null), geo, blocosDe(Z, u2.pend), u2.colY)) u2 = { ok: false, motivo: "as notas e pendências não cabem na coluna" };
        if (u2.ok) { unica = u2; tri = tri2; dividida = true; }
      }
      if (!unica.ok) { motivoUnica = unica.motivo; unica = null; }
    }
    var juntas = false;
    if (unica) {
      /* o desenho de teste, já pronto e aprovado, é o da folha (não desenha duas vezes) */
      if (dividida) pavs.forEach(function (pv) { plantaRef(pv); });
      nova({ id: "projeto-eletrico", titulo: dividida ? "QUADRO, DIAGRAMAS E TABELAS" : "PROJETO ELÉTRICO", tipo: "unica" }, function () { return unica; }, tri.D);
    } else {
      if (opcoes.folhaUnica !== false && pavs.length) avisos.push("Folha única não coube (" + motivoUnica + "): saiu no modo de várias folhas.");
      nova({ id: "quadro-cargas", titulo: "QUADRO DE CARGAS E DIAGRAMA UNIFILAR", tipo: "quadro" }, function (c) {
        var r1 = folhaQuadro(c), y = (r1.yFim || geo.area.y) + 12;
        if (geo.area.y + geo.area.h - y >= alturaUnifilar(Z)) { folhaUnifilar(c, y); juntas = true; }
        return r1;
      });
      if (!juntas) { feitas[0].def.titulo = "QUADRO DE CARGAS"; nova({ id: "unifilar", titulo: "DIAGRAMA UNIFILAR", tipo: "unifilar" }, function (c) { return folhaUnifilar(c); }); }
    }
    /* a planta de pontos e eletrodutos, uma folha por pavimento (opcoes.semPlanta tira); na folha única o 1º pavimento já está nela */
    function plantaRef(pv) {
      nova({ id: "planta-" + pv.k, titulo: "PLANTA DE PONTOS E ELETRODUTOS - " + txt(pv.nome).toUpperCase(), tipo: "planta" }, function (c) {
        var ar = c.geo.area, xP = ar.x + 4 + KU.legW + 6;
        c.op = opcoes; c.tituloPlanta = "Planta Baixa - " + txt(pv.nome); c.leg = { x: ar.x + 4, y: ar.y + 4, w: KU.legW, baixo: ar.y + ar.h - 3 };
        return folhaPlantaRef(c, pv, { x: xP, y: ar.y + 2, w: ar.x + ar.w - 3 - xP, h: ar.h - 4 });
      });
    }
    pavs.forEach(function (pv, ip) {
      if (dividida || (unica && ip === 0)) return;
      nova({ id: "planta-" + pv.k, titulo: "PLANTA DE PONTOS E ELETRODUTOS - " + txt(pv.nome).toUpperCase(), tipo: "planta" }, function (c) {
        if (!unica) return folhaPlanta(c, pv);
        /* v2.1: os pavimentos além do primeiro no MESMO estilo da folha única (bloco do ambiente, etiquetas, legenda em coluna embaixo-esquerda) */
        var ar = c.geo.area, xP = ar.x + 4 + KU.legW + 6;
        c.op = opcoes; c.tituloPlanta = "Planta Baixa - " + txt(pv.nome); c.leg = { x: ar.x + 4, y: ar.y + 4, w: KU.legW, baixo: ar.y + ar.h - 3 };
        return folhaPlantaRef(c, pv, { x: xP, y: ar.y + 2, w: ar.x + ar.w - 3 - xP, h: ar.h - 4 });
      });
    });
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, revNum = rev.replace(/^R/i, "") || "00";
    var pr = P.normalizar({ id: "elepranchas", nome: "Projeto elétrico", formato: formato, orientacao: "paisagem", origem: "ele",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional),
                 obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario), contratante: txt(opcoes.contratante), local: txt(opcoes.local),
                 codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var verif = { folhas: [], sobreposicoes: 0 }, nP = feitas.length;
    var folhas = feitas.map(function (f, i) {
      var D = f.D, fl = pr.folhas[i], W = geo.papel.w, Hp = geo.papel.h, M = geo.moldura, Fd = new A.Desenho(E, null);
      R(Fd, M.x, M.y, M.w, M.h, "ELE-MOLDURA");
      if (!coluna(Fd, geo, blocosDe(Z, f.res && f.res.pend), f.res && f.res.colY) && i === 0) avisos.push("Notas e pendências não couberam inteiras na coluna: veja o memorial.");
      A.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(nP));
      var numero = codigo + "-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(Hp) + 'mm" viewBox="0 0 ' + n(W) + " " + n(Hp) + '" font-family="' + FONTE + '" data-folha="' + esc(f.def.id) + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(Hp) + '" fill="#fff"/>' +
        '<g data-corpo="1">' + D.svg() + '</g><g data-folha-moldura="1">' + Fd.svg() + "</g></svg>";
      var cx = D.caixas || [], pares = A.sobreposicoes(cx);
      verif.folhas.push({ numero: numero, textos: cx.length, sobreposicoes: pares.length, pares: pares.slice(0, K2.parEx) });
      verif.sobreposicoes += pares.length;
      if (pares.length) avisos.push("Folha " + numero + ": " + pares.length + " par(es) de textos sobrepostos (ex.: " + pares.slice(0, K2.parAviso).map(function (q) { return q[0] + " x " + q[1]; }).join("; ") + ").");
      return { diagPlanta: f.res && f.res.diag, id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixasTexto: cx };
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": há valor inválido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos, verificacao: verif };
  }

  /* ------------------------------------------------------------ EXPORTAR */
  function atributos(s) { var o = {}, re = /([\w:-]+)="([^"]*)"/g, m; while ((m = re.exec(s))) o[m[1]] = m[2]; return o; }
  function desesc(s) { return txt(s).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&amp;/g, "&"); }
  /* ⚠ COR DAS CAMADAS NO DXF (19/12/2026): as camadas novas (ELE-PONTO-TOM/-INT/-LUZ, ELE-ELETRODUTO(-PAR/-PISO)...) saíam todas ACI 7 (preto/branco): o DXF não tinha as cores da tabela de penas.
     Agora a camada leva o ACI mais próximo da cor da pena (a mesma regra do bimdxf: acinzentado = 7/8; senão a matiz entre vermelho, amarelo, verde, ciano, azul e magenta) e cada traço colorido
     leva a cor EXATA da pena em cor verdadeira (group 420). Traço escuro (preto, grafite) fica por conta da camada. */
  function rgbDe(hex) { var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(txt(hex)); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : null; }
  function aciDe(hex) {
    var c = rgbDe(hex); if (!c) return 7; var r0 = c[0], g0 = c[1], b0 = c[2];
    if (r0 === g0 && g0 === b0) return r0 < 40 ? 7 : (r0 > 215 ? 7 : 8);
    if (Math.max(r0, g0, b0) - Math.min(r0, g0, b0) < 14) return Math.max(r0, g0, b0) < 120 ? 7 : 8;   /* quase cinza (#4a4a4a, #1a1a1a) */
    var m0 = Math.max(r0, g0, b0), q = [[255, 0, 0, 1], [255, 255, 0, 2], [0, 255, 0, 3], [0, 255, 255, 4], [0, 0, 255, 5], [255, 0, 255, 6]], bst = 7, bd = 1e9;
    q.forEach(function (c0) { var d = Math.pow(r0 / m0 * 255 - c0[0], 2) + Math.pow(g0 / m0 * 255 - c0[1], 2) + Math.pow(b0 / m0 * 255 - c0[2], 2); if (d < bd) { bd = d; bst = c0[3]; } });
    return bst;
  }
  function paraDxf(r) {
    var FASE_DXF = {}; [KU.fillA, KU.fillB, KU.fillC, KU.fillF].forEach(function (c) { FASE_DXF[c.toLowerCase()] = 1; });
    var X = DXF(); if (!X || !r || !r.ok || !r.folhas.length) return null;
    var doc = X.novoDoc({ unidade: "mm" }), E = estilo(), A0 = AP(), x0 = 0; doc.escala = 1;
    function camada(nome, folha, a) {
      var nm = folha ? (/MOLDURA/.test(nome || "") ? "FOLHA-MOLDURA" : "FOLHA-CARIMBO") : (/^ELE-/.test(nome || "") ? nome : "ELE-SIMBOLO"), cm = E.camadas[nm] || {};
      doc.especificar(nm, cm.mm || +a["stroke-width"] || 0.18, (a["stroke-dasharray"] || cm.dash) ? "TRACEJADO" : null, nm === "ELE-PEND" ? 1 : (nm === "ELE-PE" ? 3 : (!folha && cm.cor ? aciDe(cm.cor) : 7)));
      return doc.camada(nm);
    }
    function corEnt(e, st, folha) { var c = rgbDe(st); if (e && !folha && c && Math.max(c[0], c[1], c[2]) >= 60 && !(c[0] === c[1] && c[1] === c[2])) e.cor = st; return e; }
    r.folhas.forEach(function (f) {
      var vb = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(f.svg) || [], W = +vb[1] || 0, Hp = +vb[2] || 0, corte = f.svg.indexOf('<g data-folha-moldura="1">');
      function P(x, y) { return [x0 + (+x), Hp - (+y)]; }
      var re = /<(line|polygon|polyline|rect|circle|text)\b([^>]*?)(\/?)>([^<]*)/g, m;
      while ((m = re.exec(f.svg))) {
        var tag = m[1], a = atributos(m[2]), st = a.stroke && a.stroke !== "none" ? a.stroke : null, folha = corte >= 0 && m.index > corte, cam = a["data-cam"];
        if (tag === "line" && st) { var p1 = P(a.x1, a.y1), p2 = P(a.x2, a.y2); corEnt(doc.linha(camada(cam, folha, a), p1[0], p1[1], p2[0], p2[1]), st, folha); }
        else if ((tag === "polygon" || tag === "polyline") && st) corEnt(doc.poli(camada(cam, folha, a), txt(a.points).trim().split(/\s+/).map(function (q) { var v = q.split(","); return P(v[0], v[1]); }), tag === "polygon"), st, folha);
        else if (tag === "rect" && (st || FASE_DXF[String(a.fill || "").toLowerCase()])) {
          var x = +a.x, y = +a.y, w = +a.width, h = +a.height, cant = [P(x, y), P(x + w, y), P(x + w, y + h), P(x, y + h)];
          /* a célula da FASE vai preenchida com a cor dela (a mesma convenção do PDF e da planilha — ElePranchas.CORES_FASE) */
          var fF = String(a.fill || "").toLowerCase(); if (FASE_DXF[fF]) doc.hachura(doc.camada("ELE-FASE-COR", 0.13, null, 8), [cant], null, true, { cor: fF });
          if (st) doc.poli(camada(cam, folha, a), cant, true);
        }
        /* o QR do painel do quadro (js/elepainel.js) é só preenchimento, sem contorno: sem isto o DXF saía com um quadrado vazio no lugar dele */
        else if (tag === "polygon" && a["data-qr"]) doc.hachura(doc.camada("ELE-QR", 0.13, null, 7), [txt(a.points).trim().split(/\s+/).map(function (q) { var v = q.split(","); return P(v[0], v[1]); })], null, true);
        else if (tag === "circle" && st) { var pc = P(a.cx, a.cy); corEnt(doc.circulo(camada(cam, folha, a), pc[0], pc[1], +a.r), st, folha); }
        else if (tag === "text" && m[3] !== "/") {
          var s = desesc(m[4]); if (!s.trim()) continue;
          var pt = P(a.x, a.y), al = a["text-anchor"], fs = +a["font-size"], rgbT = a.fill && a.fill !== "none" ? rgbDe(a.fill) : null, red = !!rgbT && rgbT[0] - rgbT[1] > 60;   /* pendência é o vermelho: o nome do cômodo em cinza caía no layer de pendência */
          var cT = doc.camada(folha ? (red ? "FOLHA-TEXTO-PEND" : "FOLHA-TEXTO") : (red ? "ELE-TEXTO-PEND" : "ELE-TEXTO"), 0.18, null, red ? 1 : 7);
          if (al === "end") pt = [pt[0] - A0.largTexto(s, fs), pt[1]];
          var rt = /rotate\((-?[\d.]+)/.exec(a.transform || ""); doc.texto(cT, pt[0], pt[1], fs * K2.letraDxf, s, rt ? -Number(rt[1]) : 0, al === "middle");
        }
      }
      x0 += W + 40;
    });
    return X.escrever(doc);
  }
  function exportar(r, formato) {
    if (!r || !r.ok) return null;
    if (formato === "svg") return r.folhas.map(function (f) { return { nome: f.numero + " " + f.titulo + ".svg", svg: f.svg }; });
    if (formato === "pdf") { var Sp = PDF(); return Sp ? Sp.pdf(r.folhas.map(function (f) { return f.svg; }), { titulo: "Projeto elétrico" }) : null; }
    if (formato === "dxf") return paraDxf(r);
    return null;
  }

  /* ------------------------------------------------------------ MEMORIAL */
  /* Elétrica v2 L5: o memorial completo mora em js/elememorial.js; este é o texto curto anterior, que fica de reserva quando o módulo novo
     não está carregado (mesma assinatura e mesma forma de saída) */
  function memorial(Z, opcoes) {
    var EMm = dep("EleMemorial", "./elememorial.js");   // eletrica-v2
    if (EMm && EMm.gerar && Z && Z.ok) { var rm = EMm.gerar(Z, opcoes); if (rm && rm.ok) return rm; }   // eletrica-v2
    return memorialCurto(Z, opcoes);
  }
  function memorialCurto(Z, opcoes) {
    opcoes = opcoes || {};
    var Tb = TB(), secoes = [];
    if (!Z || !Z.ok) return { titulo: "Memorial descritivo e de cálculo — instalações elétricas", secoes: [], html: "", texto: "" };
    var dm = Z.demanda, en = dm.entrada, C = Z.criterios;
    secoes.push({ titulo: "1. Normas e ressalva", itens: [
      "ABNT NBR 5410 — Instalações elétricas de baixa tensão. " + Tb.NORMA.ressalva,
      Tb.CEMIG.fonte + " — tipo de fornecimento, padrão de entrada e cálculo da demanda (PDF público da CEMIG).",
      "SINAPI MG 06/2026 (não desonerado) — orçamento. Fabricantes: " + Tb.FONTES.SIL + "; " + Tb.FONTES.PLASTUBOS + "; " + Tb.FONTES.LAPP + ".",
      "NR-10 (projeto sob responsabilidade de profissional legalmente habilitado; circuitos identificados; desligamento com impedimento de reenergização)."] });
    secoes.push({ titulo: "2. Fornecimento e demanda", itens: [
      "Tensão " + C.tensaoFN.valor + "/" + C.tensaoFF.valor + " V (rede secundária da CEMIG). Esquema de aterramento adotado: TN-S a partir do quadro (critério RA — conferir com o padrão da CEMIG).",
      "Potência instalada: " + br(dm.cargaInstalada_kW, 2) + " kW, dos quais iluminação e tomadas " + br(dm.luzTomadas_kW, 2) + " kW (carga mínima de iluminação da NBR 5410 9.5.2.1.2 e das tomadas 9.5.2.2.2, ou a dos aparelhos — a maior).",
      "Demanda provável (ND-5.1 " + Tb.CEMIG.demanda.item + ", " + Tb.CEMIG.demanda.formula + "): a = " + br(dm.a, 2) + " kVA (fator " + br(dm.fdLuzTomadas, 2) + " da " + Tb.CEMIG.tabela10.item + ", kVA = kW/0,92); b1 (chuveiros) = " + br(dm.b1, 2) + "; b3 (fornos e fogões, " + Tb.CEMIG.tabela12.item + ") = " + br(dm.b3, 2) + "; b4 (lavar/secar) = " + br(dm.b4, 2) + "; b5 (demais) = " + br(dm.b5, 2) + "; c (ar-condicionado) = " + br(dm.c, 2) + "; d (motores) = " + br(dm.d, 2) + " — fatores da " + Tb.CEMIG.tabela13.item + ". D = " + br(dm.demanda_kVA, 2) + " kVA.",
      dm.tipo ? "Fornecimento tipo " + dm.tipo + ": " + dm.motivoTipo + "." : "Fornecimento: " + dm.motivoTipo + ".",
      en ? "Padrão de entrada (" + en.tabela + ", valores mínimos): faixa " + en.faixa + ", disjuntor termomagnético IEC " + en.disjuntor_A + " A curva C ou D pós-medidor, " + en.fios + " fios, cobre " + en.condutor_mm2 + " mm² (cabo), eletroduto PVC " + en.eletrodutoPVC_mm + " mm ou aço " + en.eletrodutoAco_mm + " mm, " + en.hastes + " haste(s), aterramento cobre nu " + en.aterramento_mm2 + " mm², condutor de proteção " + en.pe_mm2 + " mm². Poste, caixa de medição e afastamentos: capítulo 7 e desenhos 66-67 da ND-5.1 (não transcritos — conferir)." : "Padrão de entrada: não verificado."] });
    secoes.push({ titulo: "3. Quadro de distribuição", itens: [
      (Z.quadro && Z.quadro.regra ? "Posição: " + Z.quadro.regra + "." : "Posição: a do modelo.") + " Local de fácil acesso, identificado (" + Tb.n5410("6.5.4.8 e 6.5.4.9") + ").",
      "Disjuntor geral " + (Z.geral.In ? Z.geral.In + " A, " + Z.geral.polos + " polos" : "não verificado") + "; " + Z.geral.regra + ".",
      "Alimentador: " + (Z.alimentador.secao ? sec(Z.alimentador.secao) + " mm² (fases e neutro) + PE " + sec(Z.alimentador.pe) + " mm², " + br(Z.alimentador.comprimento, 1) + " m" + (Z.alimentador.provisorio ? " (PROVISÓRIO: o padrão de entrada não está no modelo — " + C.alimentadorComprimento.fonte + ")" : "") + ", queda " + br(Z.alimentador.dv, 2) + " % (Tabela 36 B1, " + Z.alimentador.nCarr + " condutores carregados)." : "não verificado."),
      "Espaços: " + Z.modulos + " módulos (disjuntores, DR, DPS, geral e reserva de " + Z.reserva + " pela " + Tb.T59.item + ")" + (Z.quadroModelo ? " — quadro de " + Z.quadroModelo.espacos + " espaços (SINAPI " + Z.quadroModelo.codigo + ")." : "."),
      Z.dps.exigido ? "DPS: " + Z.dps.regra + "." : "DPS: não adotado (" + C.dpsAQ2.fonte + ").",
      "DR 30 mA por grupo de até " + C.drCircuitosMax.valor + " circuitos, ligados ao barramento depois do disjuntor geral: o DR não se protege contra sobrecarga, então a corrente nominal dele cobre a soma dos disjuntores a jusante, limitada à do geral (" + Tb.n5410("6.3.6.2.2 a)") + "; critério RA conservador). Não há DR em série: a seletividade entre DR (6.3.6.3) não se aplica — havendo DR geral a montante, ele precisa de IΔn de pelo menos 3 × 30 mA e de não atuar antes do de 30 mA — o tipo S é a forma usual (6.3.6.3.2 e a NOTA).",
      "Temperatura de referência dos condutores " + C.tempAmbiente.valor + " °C (Tabela 40): no entreforro sob telhado sem ventilação a temperatura pode passar disso — confira e, se passar, ajuste em Critérios dos circuitos (o fator da Tabela 40 cai a 0,87 a 40 °C)."] });
    var itensC = Z.circuitos.map(function (ci) {
      var d = ci.dim;
      return ci.id + " — " + ci.nome + ": " + br(d.va, 0) + " VA em " + ci.tensao + " V (" + (ci.fases || "fase não verificada") + "), IB = " + br(d.ib, 2) + " A; método " + d.metodo.ref + " (Tabela 33 nº " + d.metodo.metodo + ", " + d.metodo.apl + "), " + d.nAgrup + " circuito(s) no eletroduto mais cheio (FA " + br(d.fa, 2) + ", Tabela 42" + (d.desprezado ? "; desprezado no agrupamento dos outros pela 6.2.5.5.2" : "") + "), FT " + br(d.ft, 2) + " (Tabela 40, " + C.tempAmbiente.valor + " °C); " +
        "seção " + sec(d.secao) + " mm² (mínimo " + sec(d.secMin) + " — Tabela 47), Iz corrigida " + br(d.izc, 1) + " A; disjuntor " + d.In + " A " + ci.polos + "P (IB ≤ In ≤ Iz — 5.3.4.1); queda " + br(d.dv, 2) + " % em " + br(d.L, 1) + " m" + (d.estimado ? " (comprimento ESTIMADO)" : "") + " (limite " + br(d.limiteQueda, 2) + " % — 6.2.7); PE " + sec(d.pe) + " mm² (Tabela 58)" +
        (ci.drId ? "; DR " + ci.drId + " 30 mA (5.1.3.2.2 " + ci.dr.map(function (k) { return k + ")"; }).join(", ") + ")" : "") + (d.ok ? "." : ". NÃO ATENDE: " + d.motivos.join("; ") + ".");
    });
    secoes.push({ titulo: "4. Circuitos (divisão: " + Tb.n5410("4.2.5.5, 9.5.3.1 e 9.5.3.2") + "; o motor não usa a exceção da 9.5.3.3)", itens: itensC });
    secoes.push({ titulo: "5. Eletrodutos e caixas", itens: [
      "Eletroduto de PVC corrugado: reforçado embutido na laje (a SINAPI 06/2026 só orça esse em laje), comum na parede e no forro (" + Tb.T33.parede.desc + " = método B1; forro = " + Tb.T33.forro.desc + ").",
      "Do quadro sai um ramal por grupo de no máximo " + C.circuitosPorEletroduto.valor + " circuito(s) (" + C.circuitosPorEletroduto.fonte + "); o aparelho de mais de " + C.pesadoIb.valor + " A vai em eletroduto só dele.",
      "DN pelo número de condutores da mesma seção (" + Tb.OCUPACAO.fonte + ") — taxa de ocupação da " + Tb.n5410("6.2.11.1.6 a)") + ": 53 % (1 condutor), 31 % (2), 40 % (3 ou mais). Seções diferentes no mesmo eletroduto contadas como a maior (critério RA).",
      "Caixa de passagem a cada trecho contínuo de 15 m menos 3 m por curva de 90°, no máximo 3 curvas entre caixas (6.2.11.1.6 b e 6.2.11.1.7); emendas só dentro de caixa (6.2.11.1.11)."] });
    secoes.push({ titulo: "6. Condutores, cores e identificação", itens: [
      "Cobre flexível, isolação PVC 70 °C, 450/750 V, não propagante de chama (SINAPI 91924–91934)." + (Object.keys(Z.cabo1kv || {}).length ? " Nos trechos de eletroduto marcados, cabo 0,6/1 kV." : ""),
      "Padrão RA de cores: fase vermelho (A, B e C identificadas por anilha), neutro azul-claro (6.1.5.3.1), terra verde (6.1.5.3.2 admite verde ou verde-amarelo), retorno preto (a 6.1.5.3.4 admite qualquer cor, nunca só amarelo).",
      "Tomadas de 220 V marcadas com a tensão no espelho (" + Tb.n5410("6.5.3.2") + "). Quadro com a advertência da 6.5.4.10 e os circuitos identificados (6.5.4.9; NR-10 10.4.3.1)."] });
    var pend = arr(Z.pendencias).map(function (p) { return p.texto; }).concat(arr(Z.avisos));
    if (pend.length) secoes.push({ titulo: "7. Pendências e avisos", itens: pend });
    var titulo = "Memorial descritivo e de cálculo — instalações elétricas" + (opcoes.obra ? " — " + opcoes.obra : "");
    var html = "<!doctype html><html lang=\"pt-BR\"><head><meta charset=\"utf-8\"><title>" + esc(titulo) + "</title><style>body{font:13px/1.5 system-ui,sans-serif;max-width:900px;margin:24px auto;padding:0 16px;color:#16202a}h1{font-size:18px}h2{font-size:15px;margin-top:18px}li{margin:3px 0}.r{background:#fff3cd;padding:8px;border-radius:6px}</style></head><body>" +
      "<h1>" + esc(titulo) + "</h1><p class=\"r\">" + esc(Tb.NORMA.ressalva) + "</p>" + secoes.map(function (s) { return "<h2>" + esc(s.titulo) + "</h2><ul>" + s.itens.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>"; }).join("") + "</body></html>";
    var texto = titulo + "\n\n" + secoes.map(function (s) { return s.titulo + "\n" + s.itens.map(function (i) { return "- " + i; }).join("\n"); }).join("\n\n");
    return { titulo: titulo, secoes: secoes, html: html, texto: texto };
  }

  /* blocos de tabela para a prancha FUNDIDA (js/eleprancharef.js desenha estes mesmos blocos na folha dela: um motor só por tabela) */
  var _blocos = { folhas: folhasTabela, luminarias: luminariasTabela, pecas: pecasTabela, eletrodutos: eletrodutosTabela, resumo: resumoTabela, cabos: cabosTabela, quadro: quadroDesenho, entrada: entradaDiagrama,
    tituloSub: tituloSub, resumoTextos: resumoTextos, qtoDe: qtoDe, FUNC: FUNC, KU: KU, vermelho: K2.vermelho };
  var ElePranchas = {
    _interno: { marcaCond: marcaCond }, _secaoMaisUsada: secaoMaisUsada, VERSAO: 2, PENAS: PENAS, iluminacaoResumo: iluminacaoResumo, vaInteiro: vaInteiro, rotuloLum: rotuloLum, _blocos: _blocos, _letrasComando: letrasComando, _plantaRef: plantaRef, _itensLegendaUsados: itensLegendaUsados, _itensLegendaCompleta: itensLegendaCompleta, _caixaPlanta: caixaPlanta, _caixaLayout: caixaLayout, _legendaPlanta: legendaPlantaRef, colunasCabos: colunasCabos, K2: K2, gerar: gerar, exportar: exportar, memorial: memorial, estilo: estilo, paraDxf: paraDxf,
    CORES_FASE: { A: KU.fillA, B: KU.fillB, C: KU.fillC }, CORES_FASE_ARGB: { A: "FF" + KU.fillA.slice(1).toUpperCase(), B: "FF" + KU.fillB.slice(1).toUpperCase(), C: "FF" + KU.fillC.slice(1).toUpperCase() } };
  global.ElePranchas = ElePranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = ElePranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
