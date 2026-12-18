/* QibDocs — ADAPTADOR do projeto elétrico importado do QiBuilder (modelo do js/qibeletrica.js) para a análise que o memorial
 * (js/elememorial.js) e a planilha (js/eleplanilhas.js) do OrçaPRO leem, e o PACOTE do importador (prancha + memorial + planilha +
 * LEIA-ME). Motor puro: devolve dados e arquivos; a tela só baixa.
 *
 * ⚠ UM MEMORIAL E UMA PLANILHA (18/12/2026, pedido do Rogério): até aqui este arquivo tinha um memorial e uma planilha PRÓPRIOS do
 *   QiBuilder, diferentes dos do "Gerar documentos". Agora ele só traduz: QibDocs.analisar(M, qc, op) → análise "em cascata"
 *   (A.cascata = true, vários quadros) e o EleMemorial / ElePlanilhas escrevem. O caminho nativo (casa sem QiBuilder) não passa aqui.
 *
 * ⚠ POR QUE NÃO SE FORÇA O QiBuilder NO CAMINHO DA CASA: o projeto real conferido tem 108 kVA em quatro quadros em cascata
 *   (AL1 → QM1 → QD1 → QD2). O memorial da casa calcula a demanda pela conta da CEMIG para residência e tem UM alimentador e o DR/DPS
 *   do próprio motor. Aqui a demanda é a dos relatórios do QiBuilder (sem relatório = PENDÊNCIA, nunca a conta da CEMIG), cada quadro
 *   tem o seu alimentador e o DR/DPS que o arquivo não traz fica pendente.
 *
 * O dimensionamento é o do QiBuilder (Ib, In, seção, método, FCA, queda de tensão); o OrçaPRO CONFERE (IB ≤ In ≤ Iz, I2 ≤ 1,45·Iz só
 * para disjuntor, seção mínima, queda nos terminais, curto-circuito, ocupação) e o que não deu para conferir sai "não conferido",
 * com o motivo. Documento técnico que afirma o que não verificou é pior que documento nenhum (CLAUDE.md §7).
 *
 * API:
 *   QibDocs.analisar(M, qc, op) → A   op = { demandas (relatórios do QiBuilder: { QD1: { linhas, totalKVA } } ou { QD1: kVA }),
 *                                             iccEntregaKA, arq (arquitetura lida, para a prancha), pendenciasModelo, arquivo }
 *   QibDocs.memorial(M, qc, demandas, info, pend, op) → HTML do EleMemorial (o botão "Baixar memorial" da janela de importação)
 *   QibDocs.pacote(M, qc, demandas, info, pend, op) → Promise<{ ok, arquivos[], avisos[], prancha, base, memorial, planilha }>
 *   QibDocs.quantitativos(M)
 */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function comp(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); }

  function quantitativos(M) {
    var lum = {}, tom = {}, cmd = {}, cx = {}, el = {}, cal = {};
    function soma(m, k, v) { m[k] = (m[k] || 0) + (v == null ? 1 : v); }
    var vistos = {};
    arr(M.pontos).forEach(function (p) {
      if (vistos[p.cx + p.kind]) return;
      vistos[p.cx + p.kind] = 1;
      if (p.kind === "luz") soma(lum, p.pecaNome + (p.grupo ? " (" + p.grupo + ")" : ""));
      else if (p.kind === "tomada") soma(tom, p.pecaNome);
      else if (p.kind === "comando") soma(cmd, p.pecaNome);
    });
    /* nó sem peça (curva/derivação) não é caixa; o acessório de eletrocalha (tê, cruzeta, saída para eletroduto, redução) é peça
       comprada — no IFC do QiBuilder 66 de 71 têm sólido próprio — e vai para uma lista à parte */
    var ac = {};
    arr(M.caixas).forEach(function (k) { if (k.tipo === "caixa" && k.peca) soma(cx, k.pecaNome || "caixa"); else if (k.tipo === "acessorio_eletrocalha") soma(ac, (k.grupo ? k.grupo + " " : "") + (k.pecaNome || "acessório")); });
    arr(M.condutos).forEach(function (t) {
      var L = 0, i; for (i = 0; i + 1 < t.pontos.length; i++) L += comp(t.pontos[i], t.pontos[i + 1]);
      if (t.tipo === "eletrocalha") soma(cal, t.material + " " + t.nome, L); else soma(el, t.material + " — " + t.familia + " " + t.nome, L);
    });
    return { luminarias: lum, tomadas: tom, comandos: cmd, caixas: cx, eletrodutos: el, eletrocalhas: cal, acessoriosEletrocalha: ac };
  }
  function tensoes(M) {
    var t = {}; arr(M.circuitos).forEach(function (c) { if (c.tensaoFase) t[c.tensaoLinha + "/" + c.tensaoFase + " V"] = 1; });
    return Object.keys(t).join(", ");
  }
  function cadeia(M) {
    return arr(M.quadros).filter(function (q) { return q.alimenta && q.alimenta.length; }).map(function (q) { return q.nome + " → " + q.alimenta.join(", "); }).join("; ") || "quadro único";
  }
  function condDe(esq) { var m = /^(\d)F/.exec(txt(esq)); var nF = m ? +m[1] : 1; return { F: nF, N: /N/.test(txt(esq).replace(/^\dF/, "")) || /^F\+N/.test(txt(esq)) ? 1 : 0, T: /T/.test(txt(esq)) ? 1 : 0 }; }

  /* ------------------------------------------------------------------ CONFERÊNCIAS DE UM CIRCUITO (NBR 5410 5.3.4.1)
     ⚠ I2 ≤ 1,45·Iz só é conferido sob a premissa escrita: disjuntor de uso doméstico/análogo (NBR NM 60898), cuja corrente
     convencional de atuação é I2 = 1,45·In; aí a condição b) vira In ≤ Iz. Outro dispositivo: o arquivo não diz o I2 e fica
     "não conferido" (recado que mente é pior que recado nenhum). Ib não lido (tensão 0) NÃO vira 0: fica não conferido. */
  function conferencias(l, limQueda) {
    var c = l.cap, In = l.disjuntor || null;
    var a = l.ib != null && In ? l.ib <= In + 1e-9 : null, b = c && In ? In <= c.iz + 1e-6 : null;
    var i2 = l.dispositivo === "disjuntor" ? b : null;
    /* ΔV: o limite é do circuito terminal; no alimentador mostra-se o valor, sem julgar */
    var dv = l.dvParcial == null || l.alimentador || !fin(limQueda) ? null : l.dvParcial <= limQueda + 1e-9;
    return { ibIn: a, inIz: b, i2: i2, dv: dv };
  }

  /* ------------------------------------------------------------------ CABOS: medidos nos condutos + estimados (sem caminho) */
  function cabos(M, PQ, porQ) {
    var med = {}, est = {}, nSem = {}, CE = dep("EleCaboEst", "./elecaboest.js"), criterio = CE ? CE.CRITERIO : "";
    arr(PQ && PQ.pavimentos).forEach(function (P) { arr(P.condutos).forEach(function (c) {
      var L = 0, q = c.pts || []; for (var i = 1; i < q.length; i++) L += Math.sqrt(Math.pow(q[i][0] - q[i - 1][0], 2) + Math.pow(q[i][1] - q[i - 1][1], 2) + Math.pow(q[i][2] - q[i - 1][2], 2));
      arr(c.fio).forEach(function (f) { var k = (f.q || "") + "|" + f.c; med[k] = (med[k] || 0) + L * ((f.F || 0) + (f.N || 0) + (f.T || 0) + (f.R || 0)); });
    }); });
    /* pontos sem caminho até o quadro: a árvore mínima do js/elecaboest.js (critério RA, ESTIMADO). Teto = elevação mediana dos
       eletrodutos do pavimento no próprio arquivo (o percurso "pelo teto" do critério); sem eletroduto elevado, o padrão do elecaboest */
    var sem = arr(PQ && PQ.rotas && PQ.rotas.semRotaPontos), pontoPor = {}, elev = {};
    arr(M.pontos).forEach(function (p) { pontoPor[p.id] = p; });
    arr(M.condutos).forEach(function (t) { if (t.tipo !== "eletrocalha" && t.elevacao > 0.5) (elev[t.pav] = elev[t.pav] || []).push(t.elevacao); });
    var ambs = Object.keys(elev).map(function (pv) { var e = elev[pv].sort(function (a, b) { return a - b; }); return { id: pv, base: 0, pe: e[e.length >> 1] }; });
    if (CE && sem.length) {
      var grupos = {}; sem.forEach(function (s) { (grupos[s.q + "|" + s.c] = grupos[s.q + "|" + s.c] || []).push(s); });
      Object.keys(grupos).forEach(function (k) {
        var q = porQ[k.split("|")[0]], mq = q && q.posicao, Cm = arr(M.circuitos).filter(function (c) { return !c.alimentador && c.quadro + "|" + c.numero === k; })[0];
        if (!mq || !Cm) return;
        var semSet = {}, existe = {}, pts = [], vistoCx = {};
        grupos[k].forEach(function (s) { semSet[s.cx] = 1; });
        arr(Cm.pontos).forEach(function (pid) { var p = pontoPor[pid]; if (!p || vistoCx[p.cx]) return; vistoCx[p.cx] = 1; pts.push(pid); existe[pid] = { caixaP: [p.x, p.z, p.y], amb: elev[p.pav] ? p.pav : null }; });
        var semIds = pts.filter(function (pid) { return semSet[pontoPor[pid].cx]; });
        var mini = { circuitos: [{ id: k, pontos: pts, semRota: semIds, semRotaL: {} }], quadro: { p: [mq.x, mq.z, mq.y] }, existe: existe, leitura: { ambientes: ambs } };
        var aj = CE.ajustar(mini), Ln = aj.A.circuitos[0].semRotaL || {}, Ltot = 0;
        Object.keys(Ln).forEach(function (id) { Ltot += Ln[id] || 0; });
        var cd = condDe(Cm.esquema);
        est[k] = Ltot * (cd.F + cd.N + cd.T); nSem[k] = semIds.length;
      });
    }
    return { medido: med, estimado: est, pontosSem: nSem, criterio: criterio };
  }

  /* ------------------------------------------------------------------ OCUPAÇÃO DOS ELETRODUTOS
     DN do projeto × DN mínimo do fabricante para o número de condutores que passa em cada um (a fiação de cada trecho é a do
     roteamento da prancha: do quadro ao ponto pelo grafo dos condutos). Chave QUADRO|CIRCUITO: o circuito 1 de cada quadro é outro cabo. */
  function ocupacao(PQ, secPor) {
    var TB = dep("EleTabelas", "./eletabelas.js"), o = { n: 0, ok: 0, ruim: [], fora: 0, semFio: 0, conferido: !!(PQ && TB && TB.dnMinimo) };
    if (!o.conferido) return o;
    var chaves = Object.keys(TB.OCUPACAO.dn).map(Number).sort(function (a, b) { return a - b; });
    arr(PQ.pavimentos).forEach(function (P) { arr(P.condutos).forEach(function (c) {
      if (c.tipo === "calha" || c.material === "aco") return;
      var fio = c.fio || []; if (!fio.length) { o.semFio++; return; }
      var nc = 0, sm = 0; fio.forEach(function (f) { nc += (f.F || 0) + (f.N || 0) + (f.T || 0) + (f.R || 0); sm = Math.max(sm, secPor[(f.q || "") + "|" + f.c] || 0); });
      var chave = null; for (var i = 0; i < chaves.length; i++) if (chaves[i] >= sm - 1e-9) { chave = chaves[i]; break; }
      var dmin = chave == null ? null : TB.dnMinimo(nc, chave); o.n++;
      if (dmin == null) { o.fora++; return; }
      if (Number(c.dn) >= dmin) o.ok++; else o.ruim.push((c.nome || "?") + " (" + P.nome + "): Ø" + c.dn + " com " + nc + " condutores de até " + String(chave).replace(".", ",") + " mm² — mínimo Ø" + dmin);
    }); });
    return o;
  }

  function somaLinhas(L) { var t = { va: 0, w: 0, R: 0, S: 0, T: 0 }; arr(L).forEach(function (l) { ["va", "w", "R", "S", "T"].forEach(function (k) { t[k] += fin(l[k]) ? l[k] : 0; }); }); return t; }
  /* ------------------------------------------------------------------ A ANÁLISE EM CASCATA */
  function analisar(M, qc, op) {
    op = op || {}; M = M || {}; qc = arr(qc);
    var QE = dep("QibEletrica", "./qibeletrica.js"), TB = dep("EleTabelas", "./eletabelas.js"), PRf = dep("ElePranchaRef", "./eleprancharef.js");
    var A = { ok: false, cascata: true, origem: "qibuilder", arquivo: txt(op.arquivo), quadros: [], circuitos: [], avisos: arr(M.avisos).slice(), pendenciasModelo: arr(op.pendenciasModelo).slice() };
    if (!qc.length) { A.motivo = "O projeto do QiBuilder não tem quadro com circuitos."; return A; }
    var limQ = TB && TB.QUEDA ? TB.QUEDA.terminal_pct : null, dem = op.demandas || {}, porQ = {}, qcPor = {};
    arr(M.quadros).forEach(function (q) { porQ[q.nome] = q; });
    qc.forEach(function (q) { qcPor[q.quadro] = q; });
    function demDe(nome) {
      var d = dem[nome];
      if (d && typeof d === "object" && fin(d.totalKVA)) return { fonte: "relatório \"Cálculo da demanda - " + nome + "\" do QiBuilder", linhas: arr(d.linhas), totalKVA: d.totalKVA };
      if (fin(d)) return { fonte: "relatório \"Cálculo da demanda - " + nome + "\" do QiBuilder", linhas: [], totalKVA: d };
      var q = qcPor[nome]; if (q && q.demanda && fin(q.demanda.demandaKVA)) return { fonte: q.demanda.fonte, linhas: [], totalKVA: q.demanda.demandaKVA };
      return null;
    }
    /* ordem em cascata: da raiz (quem não é alimentado por quadro do arquivo) descendo pelo que cada um alimenta */
    var ordem = [], visto = {};
    function desce(nome, nivel, pai) {
      if (visto[nome] || !qcPor[nome]) return; visto[nome] = 1; ordem.push({ nome: nome, nivel: nivel, pai: pai });
      arr((porQ[nome] || {}).alimenta).forEach(function (n2) { desce(n2, nivel + 1, nome); });
    }
    qc.forEach(function (q) { if (!q.alimentadoPor || !qcPor[q.alimentadoPor]) desce(q.quadro, 0, null); });
    qc.forEach(function (q) { desce(q.quadro, 0, q.alimentadoPor || null); });
    var secPor = {}, cmPor = {};
    arr(M.circuitos).forEach(function (c) { if (!c.alimentador) cmPor[c.quadro + "|" + c.numero] = c; });
    qc.forEach(function (q) { q.linhas.forEach(function (l) { var k = q.quadro + "|" + l.numero; secPor[k] = Math.max(secPor[k] || 0, Number(l.secao) || 0); }); });
    var PQ = null;
    if (PRf && PRf.deQiBuilder) { try { PQ = PRf.deQiBuilder(M, qc, { arq: op.arq || null }); } catch (e) { A.avisos.push("roteamento da fiação (prancha): " + (e && e.message ? e.message : e)); } }
    var CB = cabos(M, PQ, porQ);
    ordem.forEach(function (o) {
      var q = qcPor[o.nome], mq = porQ[o.nome] || {}, al = mq.alimentador || null;
      var circs = q.linhas.map(function (l) {
        var Mc = l.alimentador ? (porQ[l.numero] || {}).alimentador : cmPor[q.quadro + "|" + l.numero], k = q.quadro + "|" + l.numero, cd = condDe(l.esquema);
        var c = { id: q.quadro + "-" + l.numero, quadro: q.quadro, numero: l.numero, nome: txt(l.descricao), esquema: txt(l.esquema), tensaoV: l.tensaoV, va: l.va, w: l.w, fases: txt(l.fases),
          R: l.R, S: l.S, T: l.T, reserva: !!l.reserva, alimentador: !!l.alimentador, quadroFilho: l.alimentador ? String(l.numero) : null, condutores: cd.F + cd.N + cd.T,
          dim: { ib: l.ib, In: l.disjuntor || null, curva: txt(l.curva), icnKA: fin(l.icc) && l.icc > 0 ? l.icc : null, dispositivo: txt(l.dispositivo), secao: l.secao, metodo: txt(l.metodo || (l.cap && l.cap.ref) || ""),
            fcaLido: Mc && fin(Mc.fca) ? Mc.fca : null, cap: l.cap || null, iz: l.cap ? l.cap.iz : null, dvParcial: fin(l.dvParcial) ? l.dvParcial : null, comprimento: Mc && fin(Mc.comprimentoCcM) ? Mc.comprimentoCcM : null },
          problemas: arr(l.problemas).map(function (p) { return { nivel: p.nivel, texto: p.texto }; }),
          cabo: l.alimentador ? null : { medido: r2(CB.medido[k] || 0), estimado: r2(CB.estimado[k] || 0), pontosSem: CB.pontosSem[k] || 0 } };
        c.conf = l.reserva ? { ibIn: null, inIz: null, i2: null, dv: null } : conferencias(l, limQ);
        return c;
      });
      /* alimentador DESTE quadro: a linha dele está no quadro de montante; a raiz (sem montante no arquivo) é conferida aqui, pela demanda */
      var alim = null;
      if (al) {
        var lp = o.pai && qcPor[o.pai] ? qcPor[o.pai].linhas.filter(function (l) { return l.alimentador && String(l.numero) === o.nome; })[0] : null, d0 = demDe(o.nome), cf = null;
        if (lp) cf = { ib: lp.ib, cap: lp.cap, problemas: lp.problemas };
        else if (QE && QE.conferir && d0) cf = QE.conferir({ va: d0.totalKVA * 1000, tensaoV: al.tensaoV, esquema: al.esquema, disjuntor: al.disjuntor, alimentador: true, w: (q.total || somaLinhas(q.linhas)).w, quedaParcialPct: al.quedaParcialPct,
          metodoQiBuilder: al.metodoQiBuilder, secaoMm2: al.secaoMm2, fca: al.fca, condutoresPorFase: al.condutoresPorFase });
        else cf = { ib: null, cap: null, problemas: [{ nivel: "pendente", texto: "Demanda do " + o.nome + " não informada (falta o relatório \"Cálculo da demanda\" do QiBuilder): Ib do alimentador não conferido." }] };
        var la = { ib: cf.ib, disjuntor: al.disjuntor ? al.disjuntor.In : null, cap: cf.cap || null, dispositivo: al.disjuntor ? al.disjuntor.tipo : "", dvParcial: al.quedaParcialPct, alimentador: true };
        alim = { circuito: al.numero, de: o.pai || "ponto de entrega", esquema: txt(al.esquema), secao: al.secaoMm2, paralelos: Math.max(1, al.condutoresPorFase || 1), disjuntor: al.disjuntor || {},
          comprimento: fin(al.comprimentoCcM) ? al.comprimentoCcM : null, dvParcial: fin(al.quedaParcialPct) ? al.quedaParcialPct : null, fcaLido: fin(al.fca) ? al.fca : null,
          ib: cf.ib, cap: cf.cap || null, conf: conferencias(la, limQ), problemas: arr(cf.problemas).map(function (p) { return { nivel: p.nivel, texto: p.texto }; }), noQuadroDeMontante: !!lp };
      }
      var Q = { nome: o.nome, nivel: o.nivel, alimentadoPor: o.pai || "", alimenta: arr(mq.alimenta).slice(), demanda: demDe(o.nome), total: q.total || somaLinhas(q.linhas), desequilibrioPct: fin(q.desequilibrioPct) ? q.desequilibrioPct : 0, alimentador: alim, circuitos: circs };
      A.quadros.push(Q); circs.forEach(function (c) { A.circuitos.push(c); });
    });
    A.resumo = null; if (QE && QE.resumo) { try { A.resumo = QE.resumo(M); } catch (eR) { A.avisos.push("resumo da instalação: " + (eR && eR.message ? eR.message : eR)); } }
    A.cadeia = cadeia(M); A.tensoes = tensoes(M);
    A.iccEntregaKA = fin(+op.iccEntregaKA) && +op.iccEntregaKA > 0 ? +op.iccEntregaKA : null;
    A.curto = QE && QE.curtoCircuito ? QE.curtoCircuito(M, qc, A.iccEntregaKA) : null;
    A.ocupacao = ocupacao(PQ, secPor);
    /* cabo dos alimentadores: o comprimento que o QiBuilder grava em cada um (não passa pelos condutos desenhados) */
    A.cabos = { criterio: CB.criterio, porSecao: {}, medido: 0, estimado: 0, alimentadores: 0, pontosSem: 0, alimSemComprimento: [] };
    A.circuitos.forEach(function (c) {
      if (!c.cabo || !fin(c.dim.secao)) return; var s = A.cabos.porSecao[c.dim.secao] = A.cabos.porSecao[c.dim.secao] || { medido: 0, estimado: 0, alimentadores: 0 };
      s.medido += c.cabo.medido; s.estimado += c.cabo.estimado; A.cabos.medido += c.cabo.medido; A.cabos.estimado += c.cabo.estimado; A.cabos.pontosSem += c.cabo.pontosSem;
    });
    A.quadros.forEach(function (Q) {
      var a = Q.alimentador; if (!a || !fin(a.secao)) return;
      if (a.comprimento == null) { A.cabos.alimSemComprimento.push(Q.nome); return; }
      var cd = condDe(a.esquema), m = a.comprimento * a.paralelos * (cd.F + cd.N + cd.T), s = A.cabos.porSecao[a.secao] = A.cabos.porSecao[a.secao] || { medido: 0, estimado: 0, alimentadores: 0 };
      s.alimentadores += m; A.cabos.alimentadores += m;
    });
    A.quantitativos = quantitativos(M);
    A.pq = PQ;
    A.ok = A.circuitos.length > 0;
    if (!A.ok) A.motivo = "O projeto do QiBuilder não tem circuitos nos quadros.";
    return A;
  }

  function opcDoc(info, A) {
    info = info || {};
    return { obra: info.obra || "", local: info.local || "", proprietario: info.proprietario || "", responsavel: info.responsavel || "", registro: info.registro || "", empresa: info.empresa || "",
      data: info.data || "", revisao: info.revisao || "R00", numero: info.numero || "", arquivo: info.arquivo || (A && A.arquivo) || "" };
  }
  /* o botão "Baixar memorial de cálculo" da janela de importação: o MESMO memorial do pacote (EleMemorial) */
  function memorial(M, qc, demandas, info, pend, op) {
    op = op || {}; info = info || {};
    var EM = dep("EleMemorial", "./elememorial.js"), A = analisar(M, qc, { demandas: demandas, iccEntregaKA: op.iccEntregaKA, arq: op.arq, pendenciasModelo: pend, arquivo: info.arquivo });
    if (!EM) return "";
    var m = EM.gerar(A, opcDoc(info, A));
    return m.ok ? m.html : "";
  }

  /* ⚠ PACOTE DO QIBUILDER (18/12/2026, pedido do Rogério: o importador alimenta o MESMO pacote do "Gerar documentos"): a prancha
     FUNDIDA (js/eleprancharef.js, PDF e DXF pelo js/elepranchas.js), o memorial do EleMemorial (HTML e Word, pelo js/docx.js), a
     planilha do ElePlanilhas e o LEIA-ME do EleDocumentos, com o que ficou pendente. Puro: devolve os arquivos; a tela zipa e baixa.
     Cada documento falha sozinho, com aviso, sem derrubar os outros. */
  function slug(s) { var x = String(s == null ? "" : s); if (x.normalize) x = x.normalize("NFD").replace(/[̀-ͯ]/g, ""); return x.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "projeto"; }
  function pacote(M, qc, demandas, info, pend, op) {
    op = op || {}; info = info || {};
    var PRf = dep("ElePranchaRef", "./eleprancharef.js"), EP = dep("ElePranchas", "./elepranchas.js"), X = op.Docx || dep("Docx", "./docx.js"), EM = dep("EleMemorial", "./elememorial.js"),
      PLx = dep("ElePlanilhas", "./eleplanilhas.js"), ED = dep("EleDocumentos", "./eledocumentos.js"), XL = op.ExcelJS || global.ExcelJS || (PLx && PLx._xl ? PLx._xl() : null);
    var base = "eletrico-" + slug(String(info.arquivo || "qibuilder").replace(/\.[^.]+$/, "")) + "-" + slug(info.revisao || "R00"), arqs = [], avisos = [], naoGerados = [];
    function nao(t) { avisos.push(t); naoGerados.push(t); }
    var A = analisar(M, qc, { demandas: demandas, iccEntregaKA: op.iccEntregaKA, arq: op.arq, pendenciasModelo: pend, arquivo: info.arquivo }), o = opcDoc(info, A);
    var Rs = { ok: false, arquivos: arqs, avisos: avisos, naoGerados: naoGerados, prancha: null, base: base, analise: A, memorial: null, planilha: null, pendencias: [], situacao: null };
    if (EM) { Rs.pendencias = EM.pendencias(A, o); Rs.situacao = EM.situacao(Rs.pendencias, "14"); } /* ⚠ 14 = seção de pendências do memorial em cascata (13 é a da casa): o LEIA-ME apontava a seção errada */
    /* 1) prancha fundida (a mesma fiação roteada da análise) */
    var R = null;
    if (!PRf || !EP) nao("prancha: motores não carregados (js/eleprancharef.js, js/elepranchas.js)");
    else {
      try {
        var PQ = A.pq || PRf.deQiBuilder(M, qc, { arq: op.arq || null }); R = PRf.gerar(PQ, info);
        if (!R.ok) nao("prancha: " + R.avisos.join(" "));
        else {
          var pdf = EP.exportar(R, "pdf"), dxf = EP.exportar(R, "dxf");
          if (pdf) arqs.push({ nome: "projeto-" + base + ".pdf", dados: pdf, tipo: "pranchas", formato: "pdf" }); else nao("prancha: o PDF não foi montado");
          if (dxf) arqs.push({ nome: "projeto-" + base + ".dxf", dados: dxf, tipo: "pranchas", formato: "dxf" }); else nao("prancha: o DXF não foi montado");
          R.avisos.forEach(function (t) { avisos.push("prancha: " + t); });
          if (R.verificacao && R.verificacao.sobreposicoes) avisos.push("prancha: " + R.verificacao.sobreposicoes + " texto(s) sobreposto(s) — conferir antes de emitir");
        }
      } catch (e) { nao("prancha: " + (e && e.message ? e.message : e)); }
    }
    Rs.prancha = R;
    /* 2) memorial do EleMemorial (HTML e Word, o mesmo conversor do memorial do OrçaPRO) */
    if (!EM) nao("memorial: js/elememorial.js não carregado");
    else {
      try {
        var m = EM.gerar(A, o); Rs.memorial = m;
        if (!m.ok) nao("memorial: " + m.motivo);
        else {
          arqs.push({ nome: "memorial-" + base + ".html", dados: m.html, tipo: "memorial", formato: "html" });
          if (X && X.deHtml) { try { arqs.push({ nome: "memorial-" + base + ".docx", dados: X.deHtml(m.html, { titulo: m.titulo, corTitulo: "#0F2740", corDestaque: "#0F2740", fonteTexto: "Segoe UI" }).bytes, tipo: "memorial", formato: "docx" }); } catch (e1) { avisos.push("memorial (Word): " + (e1 && e1.message ? e1.message : e1)); } }
          else avisos.push("memorial (Word): conversor js/docx.js não carregado");
          if (m.indefinidos) avisos.push("memorial: " + m.indefinidos + " valor(es) indefinido(s) trocados por [valor indefinido] — conferir.");
        }
      } catch (e2) { nao("memorial: " + (e2 && e2.message ? e2.message : e2)); }
    }
    function fim() {
      Rs.ok = arqs.length > 0;
      var Lm;
      if (ED && ED.leiame && Rs.situacao) Lm = ED.leiame(Rs, { obra: o.obra || ("projeto importado do QiBuilder — " + (info.arquivo || "")), numero: o.numero, revisao: o.revisao, data: o.data });
      else Lm = ["PROJETO ELÉTRICO IMPORTADO DO QIBUILDER — " + (info.arquivo || ""), "", "PENDÊNCIAS (" + Rs.pendencias.length + ")"].concat(Rs.pendencias.map(function (p, i) { return " " + (i + 1) + ". " + p.texto; }), avisos.map(function (t) { return " - " + t; })).join("\r\n") + "\r\n";
      arqs.push({ nome: "LEIA-ME-" + base + ".txt", dados: Lm, tipo: "leiame", formato: "txt" });
      Rs.leiame = Lm;
      return Rs;
    }
    /* 3) planilha .xlsx do ElePlanilhas (a mesma análise: quadro de cargas, circuitos, demanda, alimentadores, curto-circuito, …) */
    if (!PLx) { nao("planilha: js/eleplanilhas.js não carregado"); return Promise.resolve(fim()); }
    if (!XL) { nao("planilha: ExcelJS não carregado"); return Promise.resolve(fim()); }
    var go; try { go = PLx.gerar(A, Object.assign ? Object.assign({}, o, { ExcelJS: XL }) : (function () { var z = {}; for (var k in o) z[k] = o[k]; z.ExcelJS = XL; return z; })()); } catch (e3) { nao("planilha: " + (e3 && e3.message ? e3.message : e3)); return Promise.resolve(fim()); }
    Rs.planilha = go;
    if (!go.ok) { nao("planilha: " + go.motivo); return Promise.resolve(fim()); }
    return go.workbook.xlsx.writeBuffer().then(function (buf) { arqs.push({ nome: "planilhas-" + base + ".xlsx", dados: new Uint8Array(buf), tipo: "planilha", formato: "xlsx" }); arr(go.avisos).forEach(function (t) { avisos.push("planilha: " + t); }); return fim(); },
      function (er) { nao("planilha: " + (er && er.message ? er.message : er)); return fim(); });
  }

  var QibDocs = { analisar: analisar, memorial: memorial, pacote: pacote, quantitativos: quantitativos, _conferencias: conferencias, _ocupacao: ocupacao, _cabos: cabos };
  global.QibDocs = QibDocs;
  if (typeof module !== "undefined" && module.exports) module.exports = QibDocs;
})(typeof window !== "undefined" ? window : this);
