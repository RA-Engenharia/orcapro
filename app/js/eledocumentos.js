/* =====================================================================
 * eledocumentos.js — GERAR DOCUMENTOS ELÉTRICOS: um lugar só, um clique (Elétrica v2, lote L5, 06/11/2026).
 * Motor PURO, ES5, sem DOM, Node-testável. A tela é o js/eledocumentosui.js. Molde: js/hiddocumentos.js.
 *
 *   EleDocumentos.gerar(analise, opcoes) → Promise<{ ok, arquivos[], memorial, planilha, pranchas, pendencias[], avisos[], situacao, resumo[], leiame }>
 *       analise = EleCircuitos.analisar(...)  · o MESMO cálculo para os três documentos
 *       opcoes  = os de ElePlanilhas / EleMemorial / ElePranchas (obra, local, empresa, responsavel, registro, revisao, numero, data, logo, estado,
 *                 avaliarFam, qto, preco …) + { documentos: { memorial, planilha, pranchas }, formatos: { html, word, dxf }, Docx, ExcelJS }
 *   cada arquivo: { nome, dados, mime, tipo: "memorial" | "planilha" | "pranchas" | "leiame", formato }
 *   EleDocumentos.zipar(arquivos) → Uint8Array | null   (js/docx.js, o mesmo zip do hidrossanitário)
 *   EleDocumentos.nomeBase(opcoes) → "eletrico-<obra>-<revisão>"   (sem acento nem barra: serve de nome de arquivo)
 *
 * O PACOTE: memorial (HTML e Word), planilha .xlsx, pranchas (PDF e DXF) e um LEIA-ME com o que ficou PENDENTE — em vermelho o que não
 * pode ser assinado como está (sem fonte lida, a decidir pelo RT, circuito que não atende), em amarelo o que é aviso ou critério RA.
 * ⚠ HONESTO: o pacote nunca diz "pronto" com item vermelho; as pranchas só saem com o projeto gravado no quadro ("Circuitos e quadro"
 *   rodado) e o aviso diz quando não saíram. Cada documento falha sozinho (try/catch) sem derrubar os outros.
 * ⚠ NENHUM VALOR DE NORMA AQUI: tudo vem dos motores (js/elememorial.js, js/eleplanilhas.js, js/elepranchas.js).
 * Teste: node tools/test-ele-documentos.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function EM() { return dep("EleMemorial", "./elememorial.js"); }
  function PL() { return dep("ElePlanilhas", "./eleplanilhas.js"); }
  function PR() { return dep("ElePranchas", "./elepranchas.js"); }
  function DX(o) { return (o && o.Docx) || dep("Docx", "./docx.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  /* a data de emissão (dd/mm/aaaa, hoje) quando o usuário não pôs uma: o carimbo, o memorial, a planilha e o LEIA-ME nunca saem com a data vazia */
  function hoje() { var d = new Date(), z = function (k) { return ("0" + k).slice(-2); }; return z(d.getDate()) + "/" + z(d.getMonth() + 1) + "/" + d.getFullYear(); }
  var MIME = { html: "text/html;charset=utf-8", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", pdf: "application/pdf", dxf: "application/dxf", txt: "text/plain;charset=utf-8", zip: "application/zip" };

  /* nome de arquivo e âncora sem acento ("casa-terrea", não "casa-t-rrea") */
  function slug(s) { var x = txt(s); if (x.normalize) x = x.normalize("NFD").replace(/[̀-ͯ]/g, ""); return x.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "obra"; }
  function nomeBase(o) { o = o || {}; return "eletrico-" + slug(o.obra) + "-" + slug(o.revisao || "R00"); }

  function fin(n) { return typeof n === "number" && isFinite(n); }
  function brN(n, d) { var s = Number(n).toFixed(d), p = s.split("."); return p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (p[1] ? "," + p[1] : ""); }
  /* ⚠ OS NÚMEROS DO PROJETO no LEIA-ME (18/12/2026, pente fino: "o mesmo número em todo o pacote"): lidos da MESMA análise e da MESMA conta de cabos
     da prancha (ElePranchas.colunasCabos) — quem abre só o LEIA-ME confere a prancha, o memorial e a planilha por eles. Sem a análise, o bloco
     não sai (nada é escrito de cabeça). */
  function numerosProjeto(A) {
    if (!A || !A.ok || !A.demanda) return [];
    var L = [], dm = A.demanda, va = 0, cab = null, Pr = PR();
    arr(A.circuitos).forEach(function (c) { if (c && c.dim && fin(c.dim.va)) va += c.dim.va; });
    try { cab = Pr && Pr.colunasCabos ? Pr.colunasCabos(A) : null; } catch (eC) { cab = null; }
    L.push("NÚMEROS DO PROJETO (os mesmos da prancha, do memorial e da planilha)");
    L.push(" - Potência instalada (soma dos circuitos, quadro de cargas): " + brN(va, 0) + " VA");
    if (fin(dm.cargaInstalada_kW)) L.push(" - Carga instalada (ND-5.1): " + brN(dm.cargaInstalada_kW, 2) + " kW");
    L.push(" - Demanda provável (CEMIG ND-5.1): " + (fin(dm.demanda_kVA) ? brN(dm.demanda_kVA, 2) + " kVA" : "não verificada"));
    var IR = null; try { IR = Pr && Pr.iluminacaoResumo ? Pr.iluminacaoResumo(A) : null; } catch (eI) { IR = null; }
    if (IR && IR.ambientes.length) {
      L.push(" - Iluminação, carga de projeto por ponto em VA inteiro (a mesma da etiqueta da planta, do quadro de cargas, do memorial e da planilha):");
      IR.ambientes.forEach(function (a) { L.push("     " + a.texto); });
      L.push(" - Luminárias colocadas: " + IR.totalLuminarias + " ponto(s) em " + IR.luminarias.length + " tipo(s) (potência e fluxo no Quadro de Luminárias da prancha, no memorial e na planilha)");
    }
    L.push(" - Circuitos: " + arr(A.circuitos).length + " · DR: " + arr(A.drs).length + " · DPS: " + (A.dps && fin(A.dps.quantidade) ? A.dps.quantidade : 0) +
      (A.geral && A.geral.In ? " · disjuntor geral " + A.geral.In + " A" : ""));
    if (fin(A.modulos)) L.push(" - Quadro: " + A.modulos + " módulos DIN" + (fin(A.reserva) ? " (" + (A.modulos - A.reserva) + " ocupados + " + A.reserva + " de reserva)" : "") +
      (A.quadroModelo && fin(A.quadroModelo.espacos) ? " · quadro de " + A.quadroModelo.espacos + " espaços" : ""));
    if (cab && cab.colunas && cab.colunas.length) L.push(" - Cabos: " + brN(cab.total, 1) + " m no total" + (cab.estimado > 0 ? " (" + brN(cab.estimado, 1) + " m ESTIMADOS)" : ""));
    L.push("");
    return L;
  }
  function leiame(R, o, A) {
    var L = [], pend = R.pendencias, v = pend.filter(function (p) { return p.nivel === "vermelho"; }), a = pend.filter(function (p) { return p.nivel !== "vermelho"; });
    L.push("PROJETO ELÉTRICO DE BAIXA TENSÃO — " + (txt(o.obra) || "[OBRA]"));
    L.push((txt(o.numero) ? txt(o.numero) + " " : "") + (txt(o.revisao) || "R00") + " — " + (txt(o.data).trim() || hoje()));
    L.push("");
    L.push("SITUAÇÃO: " + R.situacao.texto + ".");
    L.push("");
    numerosProjeto(A).forEach(function (t) { L.push(t); });
    L.push("ARQUIVOS DESTE PACOTE");
    R.arquivos.forEach(function (f) { if (f.tipo !== "leiame") L.push(" - " + f.nome); });
    arr(R.naoGerados).forEach(function (t) { L.push(" - NÃO GERADO: " + t); });
    L.push("");
    if (v.length) {
      L.push("O QUE FICOU PENDENTE — EM VERMELHO (" + v.length + "): sem fonte lida ou a decidir pelo responsável técnico; o projeto não pode ser assinado como está.");
      v.forEach(function (p, i) { L.push(" " + (i + 1) + ". " + p.texto + (p.secao ? " (seção " + p.secao + " do memorial)" : "")); });
      L.push("");
    }
    L.push("AVISOS E CRITÉRIOS RA — EM AMARELO (" + a.length + "): conferir com o responsável técnico.");
    a.forEach(function (p, i) { L.push(" " + (i + 1) + ". " + p.texto); });
    if (R.avisos.length) { L.push(""); L.push("AVISOS DA GERAÇÃO"); R.avisos.forEach(function (t) { L.push(" - " + t); }); }
    L.push("");
    L.push("RESSALVA DA NORMA: a NBR 5410:2004 foi lida numa cópia de consulta NÃO licenciada à RA Engenharia, edição original SEM a Errata 1/2008. Confira cada valor no exemplar licenciado da edição vigente antes de assinar.");
    return L.join("\r\n") + "\r\n";
  }

  /* ⚠ UM GERADOR SÓ (18/12/2026, pente fino da elétrica): os botões "Pranchas elétricas" (PDF/DXF), "Memorial", as pranchas nas abas
     de folha do BIM e o "Gerar documentos" saíam de motores diferentes — os três primeiros ainda pelo ElePranchas.gerar/memorial
     antigos (outra planta, outro quadro, memorial sem a lista de materiais). Agora todos passam por aqui: a mesma análise ajustada
     (cabo estimado), a mesma lista de materiais e a prancha fundida (js/eleprancharef.js). */
  function preparar(A, opc) {
    opc = opc || {};
    var Pl = PL(), avisos = [];
    var CE = dep("EleCaboEst", "./elecaboest.js");
    if (CE && CE.ajustar && A && A.ok) { try { var aj = CE.ajustar(A); A = aj.A; if (aj.pontos) avisos.push("cabos: " + aj.pontos + " ponto(s) sem eletroduto até o quadro — percurso ESTIMADO de " + String(Math.round(aj.depois * 10) / 10).replace(".", ",") + " m (seria " + String(Math.round(aj.antes * 10) / 10).replace(".", ",") + " m com um cabo do quadro a cada ponto); " + aj.criterio + ". Trace os eletrodutos para medir."); } catch (eCE) { avisos.push("cabos (estimativa): " + (eCE && eCE.message ? eCE.message : eCE)); } }
    var mats = null; if (Pl && A && A.ok) { try { mats = Pl.materiais(A, opc); } catch (e0) { mats = null; avisos.push("lista de materiais: " + (e0 && e0.message ? e0.message : e0)); } }
    var o2 = {}; Object.keys(opc).forEach(function (k) { o2[k] = opc[k]; }); if (mats) o2.materiais = mats;
    o2.data = txt(opc.data).trim() || hoje();
    return { A: A, mats: mats, o2: o2, avisos: avisos };
  }
  /* a prancha do projeto: SÓ a fundida. Devolve o resultado do ElePranchaRef.gerar (ok, folhas, avisos, verificacao) ou { ok: false, avisos } */
  function pranchas(A, opc) {
    opc = opc || {};
    if (!A || !A.ok) return { ok: false, folhas: [], avisos: [A && A.motivo ? A.motivo : "sem análise de circuitos"] };
    if (!A.projetoGravado) return { ok: false, folhas: [], avisos: ["Rode \"Circuitos e quadro\" antes das pranchas (o projeto fica gravado no quadro)."] };
    var PRF = dep("ElePranchaRef", "./eleprancharef.js");
    if (!PRF || !PRF.gerar || !PRF.deAnalise) return { ok: false, folhas: [], avisos: ["o motor da prancha (js/eleprancharef.js) não carregou — recarregue a página e gere de novo"] };
    var p = opc.o2 ? opc : preparar(A, opc), pr;
    try { pr = PRF.gerar(PRF.deAnalise(p.A, { estado: p.o2.estado, legendaCompleta: !!p.o2.legendaCompleta }), p.o2); }
    catch (eF) { return { ok: false, folhas: [], avisos: ["a prancha não fechou: " + (eF && eF.message ? eF.message : eF)] }; }
    if (pr && p.avisos && p.avisos.length && !opc.o2) pr.avisos = p.avisos.concat(arr(pr.avisos));
    return pr;
  }
  /* o memorial do projeto: o mesmo do pacote (com a lista de materiais) */
  function memorial(A, opc) {
    var M = EM(); if (!M) return { ok: false, motivo: "o módulo do memorial (js/elememorial.js) não carregou", html: "", secoes: [] };
    var p = preparar(A, opc || {});
    return M.gerar(p.A, p.o2);
  }
  function gerar(A, opc) {
    opc = opc || {};
    var M = EM(), Pl = PL(), Pr = PR(), X = DX(opc), docs = opc.documentos || {}, fmt = opc.formatos || {}, base = nomeBase(opc);
    var R = { ok: false, arquivos: [], memorial: null, planilha: null, pranchas: null, pendencias: [], avisos: [], naoGerados: [], situacao: null, resumo: [], leiame: "" };
    if (!A || !A.ok || !arr(A.circuitos).length) { R.motivo = A && A.motivo ? A.motivo : "Sem circuitos analisados: rode \"Circuitos e quadro\" antes de gerar os documentos."; return Promise.resolve(R); }
    if (!M || !Pl) { R.motivo = "Módulos não carregados (js/elememorial.js, js/eleplanilhas.js)."; return Promise.resolve(R); }
    /* ⚠ CABO ESTIMADO (18/12/2026): o ponto sem eletroduto até o quadro entrava com um cabo PRÓPRIO do quadro até ele — no projeto do
       QiBuilder colocado no modelo, 248 pontos sem caminho davam 18.704 m de cabo. O pacote inteiro (memorial, planilha, lista de
       materiais e prancha) lê a MESMA cópia ajustada: árvore mínima a partir do quadro e dos pontos do circuito (js/elecaboest.js). */
    var prep = preparar(A, opc); A = prep.A; prep.avisos.forEach(function (t) { R.avisos.push(t); });
    R.caboEstimado = A.caboEstimado || null;
    function usa(k) { return docs[k] !== false; }
    function nao(t) { R.naoGerados.push(t); R.avisos.push(t); }
    /* a lista de materiais é UMA só: o memorial e a planilha leem a mesma */
    var mats = prep.mats, o2 = prep.o2;
    R.pendencias = M.pendencias(A, o2); R.situacao = M.situacao(R.pendencias);
    /* 1) memorial */
    if (usa("memorial")) {
      try {
        var m = M.gerar(A, o2); R.memorial = m;
        if (!m.ok) nao("memorial: " + m.motivo);
        else {
          if (fmt.html !== false) R.arquivos.push({ nome: "memorial-" + base + ".html", dados: m.html, mime: MIME.html, tipo: "memorial", formato: "html" });
          if (fmt.word !== false && X && X.deHtml) {
            try { var w = X.deHtml(m.html, { titulo: m.titulo, corTitulo: "#0F2740", corDestaque: "#0F2740", fonteTexto: "Segoe UI" }); R.arquivos.push({ nome: "memorial-" + base + ".docx", dados: w.bytes, mime: MIME.docx, tipo: "memorial", formato: "docx" }); arr(w.avisos).forEach(function (t) { R.avisos.push("memorial (Word): " + t); }); }
            catch (e1) { R.avisos.push("memorial (Word): " + (e1 && e1.message ? e1.message : e1)); }
          }
          if (m.indefinidos) R.avisos.push("memorial: " + m.indefinidos + " valor(es) indefinido(s) trocados por [valor indefinido] — conferir.");
        }
      } catch (e2) { nao("memorial: " + (e2 && e2.message ? e2.message : e2)); }
    }
    /* 2) pranchas (síncrono) */
    if (usa("pranchas")) {
      if (!Pr) nao("pranchas: módulo js/elepranchas.js não carregado (exporta o PDF e o DXF)");
      else if (!A.projetoGravado) nao("pranchas: rode \"Circuitos e quadro\" antes (o projeto fica gravado no quadro) — as pranchas leem o projeto gravado");
      else {
        try {
          /* ⚠ PRANCHA FUNDIDA (18/12/2026): a prancha no padrão da referência (js/eleprancharef.js) leva também todas as tabelas do motor
             antigo (desenhadas pelas mesmas funções dele) e passa a ser A prancha do pacote: PDF e DXF saem dela. A antiga e a
             "padrao-referencia" separadas não vão mais (eram duas versões do mesmo projeto, com tabelas diferentes em cada uma). */
          /* ⚠ a prancha antiga (ElePranchas.gerar) não é mais saída de reserva: falhando a fundida, o pacote diz por que e não emite outra
             planta com outro quadro (eram dois projetos diferentes com o mesmo nome) */
          var pr = pranchas(A, { o2: o2, A: A, avisos: [] });
          R.pranchas = pr;
          if (!pr.ok) nao("pranchas: " + (arr(pr.avisos).join(" ") || "não geradas"));
          else {
            var pdf = Pr.exportar(pr, "pdf");
            if (pdf) R.arquivos.push({ nome: "projeto-" + base + ".pdf", dados: pdf, mime: MIME.pdf, tipo: "pranchas", formato: "pdf" }); else R.avisos.push("pranchas: o conversor para PDF (js/svgpdf.js) não está disponível");
            if (fmt.dxf !== false) { var dxf = Pr.exportar(pr, "dxf"); if (dxf) R.arquivos.push({ nome: "projeto-" + base + ".dxf", dados: dxf, mime: MIME.dxf, tipo: "pranchas", formato: "dxf" }); else R.avisos.push("pranchas: o DXF não foi gerado (js/bimdxf.js)"); }
            arr(pr.avisos).forEach(function (t) { R.avisos.push("pranchas: " + t); });
            if (pr.verificacao && pr.verificacao.sobreposicoes) R.avisos.push("pranchas: " + pr.verificacao.sobreposicoes + " texto(s) sobreposto(s) — conferir antes de emitir");
          }
        } catch (e3) { nao("pranchas: " + (e3 && e3.message ? e3.message : e3)); }
      }
    }
    /* 3) planilha (assíncrona: ExcelJS escreve em buffer) */
    function fim() {
      R.ok = R.arquivos.length > 0;
      R.resumo = [];
      if (R.memorial && R.memorial.ok) R.resumo.push("Memorial: " + R.memorial.secoes.length + " seções, " + R.pendencias.length + " pendência(s) (" + R.situacao.vermelhos + " em vermelho)");
      if (R.planilha && R.planilha.ok) R.resumo.push("Planilha: " + R.planilha.abas.length + " abas, " + R.planilha.formulas + " fórmulas, " + arr(mats).length + " linhas de material (" + arr(mats).filter(function (x) { return x.situacao === "pendente"; }).length + " sem código SINAPI)");
      if (R.pranchas && R.pranchas.ok) R.resumo.push("Pranchas: " + R.pranchas.folhas.length + " folha(s)");
      R.leiame = leiame(R, opc, A);
      R.arquivos.push({ nome: "LEIA-ME-" + base + ".txt", dados: R.leiame, mime: MIME.txt, tipo: "leiame", formato: "txt" });
      return R;
    }
    if (!usa("planilha")) return Promise.resolve(fim());
    var o3 = {}; Object.keys(o2).forEach(function (k) { o3[k] = o2[k]; }); if (opc.ExcelJS) o3.ExcelJS = opc.ExcelJS;
    var go = Pl.gerar(A, o3);
    R.planilha = go;
    if (!go.ok) { nao("planilha: " + go.motivo); return Promise.resolve(fim()); }
    return go.workbook.xlsx.writeBuffer().then(function (buf) {
      R.arquivos.push({ nome: "planilhas-" + base + ".xlsx", dados: new Uint8Array(buf), mime: MIME.xlsx, tipo: "planilha", formato: "xlsx" });
      arr(go.avisos).forEach(function (t) { R.avisos.push("planilha: " + t); });
      return fim();
    }, function (er) { nao("planilha: " + (er && er.message ? er.message : er)); return fim(); });
  }
  function zipar(arquivos, opc) {
    var X = DX(opc); if (!X || !X.zip) return null;
    return X.zip(arr(arquivos).map(function (f) { return { nome: f.nome, dados: f.dados }; }));
  }

  var EleDocumentos = { VERSAO: 1, gerar: gerar, preparar: preparar, pranchas: pranchas, memorial: memorial, zipar: zipar, nomeBase: nomeBase, leiame: leiame, MIME: MIME };
  global.EleDocumentos = EleDocumentos;
  if (typeof module !== "undefined" && module.exports) module.exports = EleDocumentos;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
