/* =====================================================================
 * hiddocumentosui.js — a TELA "Gerar documentos" do hidrossanitário e da climatização (fiação fina).
 *
 * Um lugar só, um clique (pedido de 17/10/2026): do modelo e do dimensionamento ATUAL sai, num .zip,
 *   · Memorial de cálculo ÚNICO (todos os sistemas presentes, climatização inclusa);
 *   · Memorial descritivo (especificação por desempenho, peças com ícone);
 *   · Manual de execução e uso (links internos e externos, checklists, uso e manutenção, garantia);
 *   · Planilhas (.xlsx) e as Pranchas (PDF) — o manual aponta para as folhas do PDF que vai junto;
 *   · Orçamento detalhado (.xlsx) dos serviços de hidrossanitário, gás e climatização, pelo mesmo cálculo do "Orçamento do modelo";
 * em HTML e Word (.docx, js/docx.js com links e marcadores). PDF: o botão "PDF" de cada documento abre a impressão do
 * navegador ("Salvar como PDF" mantém os links ativos) — o app não tem gerador de PDF de HTML, e fingir um seria pior.
 * A lógica é do js/hiddocumentos.js (motor puro); aqui só se junta a entrada, se baixa e se mostra o resumo.
 * Revisão e histórico de revisões ficam por obra no navegador (orcapro:hid:docs:<obra>).
 * ===================================================================== */
(function (global) {
  "use strict";
  var doc = typeof document !== "undefined" ? document : null;
  function dep(n) { return global[n] || null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toast(t, k) { try { if (global.UI && UI.toast) UI.toast(t, k || "info"); } catch (e) {} }
  function hoje() { var d = new Date(); function z(n) { return (n < 10 ? "0" : "") + n; } return z(d.getDate()) + "/" + z(d.getMonth() + 1) + "/" + d.getFullYear(); }   // hid:ok data, número da revisão e tamanho da lista na tela (apresentação)
  var MIME = { html: "text/html;charset=utf-8", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", pdf: "application/pdf", zip: "application/zip" };
  var U = { ultimo: null, ocupado: false };

  function chave() { var C = dep("HidCalcUI"), em = C && C.dadosEmpresa ? C.dadosEmpresa() : { obra: {} }; return "orcapro:hid:docs:" + String(em.obra.id || em.obra.nome || "obra"); }
  function lerHist() { try { var o = JSON.parse(global.localStorage.getItem(chave()) || "null"); return o && typeof o === "object" ? o : { revisoes: [], portal: "" }; } catch (e) { return { revisoes: [], portal: "" }; } }
  function gravarHist(h, k) { try { global.localStorage.setItem(k || chave(), JSON.stringify(h)); } catch (e) {} }

  function baixar(nome, dados, mime) {
    /* teste de 1 hora (js/testemodulo.js): entregável em teste sai com a marca; módulo vencido não sai */
    if (global.TesteModulo && TesteModulo.marcarArquivo) { var wT = TesteModulo.marcarArquivo(nome, dados, mime, "modela:hidraulica"); if (!wT) return false; nome = wT.nome; dados = wT.dados; }
    if (!doc) return false;
    try { var bl = new Blob([dados], { type: mime }), u = URL.createObjectURL(bl), a = doc.createElement("a"); a.href = u; a.download = nome; doc.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); return true; } catch (e) { return false; }   // hid:ok 5 s até soltar a URL
  }
  /* PDF pela impressão do navegador (links continuam ativos no "Salvar como PDF") */
  function abrirPdf(html) {
    /* teste de 1 hora (js/testemodulo.js, revisão R7): o documento da janela nova leva a marca; vencido não abre */
    if (global.TesteModulo && TesteModulo.marcarHtml) { html = TesteModulo.marcarHtml(html, "modela:hidraulica"); if (html == null) return false; }
    var w = null;
    try { w = global.open("", "_blank"); } catch (e) { w = null; }
    if (!w) { toast("O navegador bloqueou a janela de impressão. Libere pop-ups para este endereço ou abra o HTML baixado e imprima.", "aviso"); return false; }
    w.document.open(); w.document.write(html.replace("</body>", "<script>window.onload=function(){setTimeout(function(){window.print()},400)}<\/script></body>")); w.document.close();   // hid:ok 400 ms até a página assentar
    return true;
  }

  /* AS INSTRUÇÕES DE CADA PEÇA E OS PESOS são do grupo "hidficha" (só baixa quando alguém pede): o manual é um dos que pedem. Sem internet o documento sai do mesmo
     jeito e diz, nas pendências, o que ficou de fora */
  function fichas() {
    var K = dep("Carregar");
    return global.HidManualPecas || !K || !K.grupo || !K.temGrupo || !K.temGrupo("hidficha") ? Promise.resolve() : K.grupo("hidficha").then(function () {}, function () {});
  }
  /* quanto pesa o que está desenhado (js/hidpeso.js), pelo pavimento que segura */
  function pesoAtual(C) {
    var W = dep("HidPeso"), m = W && C.modeloAtual ? C.modeloAtual() : null, niv = []; if (!m) return null;
    try { niv = (dep("BimEdit") && global.BimEdit.niveisAtuais && global.BimEdit.niveisAtuais()) || []; } catch (e) { niv = []; }
    try { return W.modelo({ estado: m.estado, avaliarFam: m.avaliarFam, niveis: niv }); } catch (e2) { return null; }
  }

  /* --------------------------------------------------------------- a entrada a partir do modelo e do cálculo atual */
  /* a consulta de preço da base instalada: a mesma do orçamento do pacote; sem base (sem internet, sem estado escolhido) os preços ficam os da ficha, com a data deles */
  var consultaPreco = null;
  function lerPrecos() { var O = dep("OrcModeloUI"); consultaPreco = null; return O && O.precosSinapi ? O.precosSinapi().then(function (f) { consultaPreco = f; }, function () {}) : Promise.resolve(); }
  function nomesAmbientes(C) { var m = C.modeloAtual ? C.modeloAtual() : null, o = {}; arr(m && m.estado && m.estado.ambientes).forEach(function (a) { if (a && a.id && a.nome) o[a.id] = a.nome; }); return o; }
  function montarEntrada(cfg) {
    var C = dep("HidCalcUI"), E = C ? C.estado : null;
    if (C && C.travaDn) { var tvD = C.travaDn(); if (tvD.bloqueia) return { erro: tvD.texto, trava: true }; }   /* DN abaixo do exigido ainda não aceito / água fria sem cálculo (sem cálculo, o travaDn calcula sem tocar no desenho) */
    var R = C && C.resultadoDocumentos ? C.resultadoDocumentos() : (E && E.resultado);
    if (!R) return { erro: "Dimensione primeiro: sem resultado não há documento a gerar." };
    if (C.modeloMudou && C.modeloMudou()) return { erro: "O modelo mudou desde o cálculo — clique em Dimensionar de novo antes de gerar os documentos." };
    var em = C.dadosEmpresa ? C.dadosEmpresa() : { d: {}, obra: {}, logo: null }, CC = dep("ClimCalcUI");
    var clima = CC && CC.estado && CC.estado.resultado && Array.isArray(CC.estado.resultado.ambientes) ? CC.estado.resultado : null;
    var PC = dep("HidPecas");
    var en = { resultado: R, clima: clima, pecas: PC && PC.comPrecos ? PC.comPrecos(C.listaMaterial() || [], consultaPreco) : C.listaMaterial() || [], nomesAmbientes: nomesAmbientes(C), icones: PC ? PC.iconesEmCache(PC.TAMANHOS[0]) : {}, pranchas: [], arquivoPranchas: "projeto-hidrossanitario.pdf", portal: { url: cfg.portal }, peso: pesoAtual(C) };
    var hist = lerHist(), revs = arr(hist.revisoes).filter(function (r) { return r.rev !== cfg.rev; }).concat([{ rev: cfg.rev, data: cfg.data, descricao: cfg.descricao || "Emissão", por: em.d.responsavel || "" }]);
    var op = { obra: { nome: em.obra.nome || "", endereco: em.obra.local || "", cidade: em.obra.cidade || "", proprietario: em.obra.clienteNome || "", contratante: em.obra.clienteNome || "" },
               responsavel: { nome: em.d.responsavel || "", titulo: em.d.titulo || "", crea: em.d.crea || "", empresa: em.d.nome || "", cnpj: em.d.cnpj || "" },
               documento: { numero: cfg.numero || "", revisao: cfg.rev, data: cfg.data }, revisoes: revs, logos: { ra: em.logo || "" }, local: em.obra.cidade || em.obra.local || "",
               materiaisProjeto: C.materiaisProjeto ? C.materiaisProjeto() : null };
    return { en: en, op: op, revs: revs, hist: hist, em: em };
  }

  /* --------------------------------------------------------------- gerar (promessa: { arquivos, resultado, avisos }) */
  function gerar(cfg) {
    cfg = cfg || {};
    var M = dep("HidDocumentos"), X = dep("Docx");
    if (!M) return Promise.reject(new Error("módulo não carregado (js/hiddocumentos.js)"));
    var ent = montarEntrada(cfg);
    if (ent.erro) return Promise.reject(new Error(ent.erro));
    var C = dep("HidCalcUI"), PC = dep("HidPecas"), arquivos = [], avisos = [];
    var versao = null, chaveHist = null, refeito = false, tentativa = cfg._tentativa || 0;
    return fichas().then(lerPrecos).then(function () { return new Promise(function (ok) { if (C.comIcones) C.comIcones(PC && PC.TAMANHOS ? PC.TAMANHOS[0] : null, ok); else ok(); }); }).then(function () {
      /* a espera dos ícones pode ter deixado o modelo mudar: a entrada (cálculo + lista) é lida DE NOVO, numa versão só */
      ent = montarEntrada(cfg);
      if (ent.erro) throw new Error(ent.erro);
      versao = C.chaveCalculo ? C.chaveCalculo() : null;
      chaveHist = chave();   /* o histórico é o da obra EMITIDA */
      if (PC) ent.en.icones = PC.iconesEmCache(PC.TAMANHOS[0]);
      /* pranchas: o manual aponta para as folhas do PDF que vai junto */
      var HP = dep("HidPranchas");
      if (cfg.pranchasProntas) {   /* "Gerar pranchas" com o ZIP marcado: as folhas acabaram de sair, não se gera de novo */
        ent.en.pranchas = arr(cfg.pranchasProntas.folhas).map(function (f) { return { id: f.id, numero: f.numero, titulo: f.titulo }; });
        arquivos = arquivos.concat(arr(cfg.pranchasProntas.arquivos));
      } else if (cfg.pranchas !== false && HP && HP.gerar) {
        try {
          var m = C.modeloAtual ? C.modeloAtual() : null, em = ent.em, HPU = dep("HidPranchasUI"), pr = null;
          /* UMA fonte só (15/11/2026): as mesmas opções do botão de pranchas do BIM (foto do modelo, ícones, configuração da obra) */
          if (m && HPU && HPU.montar) {
            var G = global.Gestao, obraSel = String((G && G._bimSel) || "");
            pr = HPU.montar({ resultado: ent.en.resultado, modelo: { estado: m.estado, avaliarFam: m.avaliarFam }, pavimentos: C.pavimentos ? C.pavimentos() : [], empresa: em.d || {}, obra: em.obra || {}, logo: em.logo || null,
                              obraKey: obraSel || "geral", obraId: obraSel }, { revisao: cfg.rev });
          } else if (m) pr = HP.gerar(ent.en.resultado, { estado: m.estado, avaliarFam: m.avaliarFam }, { pavimentos: C.pavimentos ? C.pavimentos() : [], empresa: em.d && em.d.nome ? em.d : "", responsavel: em.d.responsavel || "", registro: em.d.crea || "", tituloProfissional: em.d.titulo || "", obra: em.obra.nome || "", proprietario: em.obra.clienteNome || "", contratante: em.obra.clienteNome || "", local: em.obra.local || "", logo: em.logo || null, revisao: cfg.rev });
          if (pr && pr.ok) {
            ent.en.pranchas = pr.folhas.map(function (f) { return { id: f.id, numero: f.numero, titulo: f.titulo }; });
            var pdf = HP.exportar(pr, "pdf");
            if (pdf) arquivos.push({ nome: "projeto-hidrossanitario.pdf", dados: pdf, mime: MIME.pdf, tipo: "pranchas" });
            else avisos.push("pranchas geradas, mas o conversor para PDF (js/svgpdf.js) não está disponível");
          } else avisos.push("pranchas: " + (arr(pr && pr.avisos).join(" ") || "não geradas"));
        } catch (e) { avisos.push("pranchas: " + (e && e.message ? e.message : e)); }
      }
      var R = M.gerar(ent.en, ent.op);
      if (!R.ok && !R.memorial) throw new Error(R.motivo || arr(R.avisos).join("; "));
      avisos = avisos.concat(arr(R.avisos));
      var quais = cfg.documentos || { memorial: true, descritivo: true, manual: true };
      ["memorial", "descritivo", "manual"].forEach(function (k) {
        var d = R[k]; if (!quais[k] || !d || !d.ok) return;
        if (C.comRessalva) d.html = C.comRessalva(d.html);   /* água fria sem cálculo confirmada pelo RT: a ressalva fica visível */
        if (cfg.html !== false) arquivos.push({ nome: d.nome + ".html", dados: d.html, mime: MIME.html, tipo: k, formato: "html" });
        if (cfg.word !== false && X && X.deHtml) {
          try { var w = X.deHtml(d.html, { titulo: d.titulo, corTitulo: "#00406A", corDestaque: "#00406A", fonteTexto: "Segoe UI" }); arquivos.push({ nome: d.nome + ".docx", dados: w.bytes, mime: MIME.docx, tipo: k, formato: "docx" }); if (arr(w.avisos).length) avisos.push(k + " (Word): " + w.avisos[0]); }
          catch (e2) { avisos.push(k + " (Word): " + (e2 && e2.message ? e2.message : e2)); }
        }
      });
      U.ultimo = { resultado: R, arquivos: arquivos, avisos: avisos, cfg: cfg };
      /* planilhas (ExcelJS sob demanda) */
      var P = dep("HidPlanilhas"), XO = typeof global.ExcelOrc !== "undefined" ? global.ExcelOrc : null;
      if (cfg.planilhas === false || !P || !P.escrever || !XO || !XO.ensureExcelJS) { if (cfg.planilhas !== false) avisos.push("planilhas: gerador de planilha não disponível"); return U.ultimo; }
      return new Promise(function (ok, falha) {
        XO.ensureExcelJS(function () {
          /* o modelo (ou uma entrada do cálculo) mudou enquanto a planilha carregava: refaz TUDO, para os arquivos saírem da mesma versão */
          if (C.chaveCalculo && C.chaveCalculo() !== versao) {
            if (tentativa >= 2) { U.ultimo = null; falha(new Error("o modelo está mudando durante a geração: nada foi baixado. Gere de novo")); return; }
            var c2 = {}; Object.keys(cfg).forEach(function (k) { c2[k] = cfg[k]; }); c2._tentativa = tentativa + 1; delete c2.pranchasProntas;   /* as folhas eram do modelo de antes */ refeito = true; ok(gerar(c2)); return;
          }
          var m = C.modeloAtual ? C.modeloAtual() : null, BI = dep("BimInst"), qto = null;
          try { qto = m && BI ? BI.qto(m.estado, m.avaliarFam) : null; } catch (e3) { qto = null; }
          P.escrever(C.resultadoDocumentos ? C.resultadoDocumentos() : C.estado.resultado, qto, { conferenciaDn: C.conferenciaDn && m ? C.conferenciaDn(m) : null, ressalva: C.ressalvaAF ? C.ressalvaAF() : null, nomesAmbientes: nomesAmbientes(C), ExcelJS: global.ExcelJS, familias: m ? arr(m.estado.familias) : [], materiais: ent.en.pecas, obra: ent.op.obra, responsavel: ent.op.responsavel, documento: { numero: ent.op.documento.numero || "PL-HID", revisao: ent.op.documento.revisao, data: ent.op.documento.data }, icones: PC ? PC.iconesEmCache(PC.TAMANHOS[0]) : {} }).then(function (buf) {
            arquivos.push({ nome: "planilhas-hidrossanitario-" + cfg.rev + ".xlsx", dados: new Uint8Array(buf), mime: MIME.xlsx, tipo: "planilhas", formato: "xlsx" }); ok(U.ultimo);
          }, function (er) { avisos.push("planilhas: " + (er && er.message ? er.message : er)); ok(U.ultimo); });
        });
      });
    }).then(function (u) {
      if (refeito || cfg.orcamento === false) return u;
      return orcamentoXlsx(ent).then(function (o) {
        /* o orçamento lê o modelo na hora dele: se o desenho mudou depois do memorial, não vai junto (dois números diferentes no mesmo pacote) */
        if (C.chaveCalculo && C.chaveCalculo() !== versao) { avisos.push("orçamento: o modelo mudou durante a geração, gere de novo para levar o orçamento"); return u; }
        arquivos.push(o.arquivo); if (o.semPreco) avisos.push("orçamento: " + o.semPreco + " item(ns) sem preço, o total está parcial"); if (o.fora) avisos.push("orçamento: " + o.fora + " serviço(s) sem composição ficaram de fora (ver Orçamento do modelo)");
        return u;
      }, function (e) { avisos.push("orçamento: " + (e && e.message ? e.message : e)); return u; });
    }).then(function (u) {
      if (!refeito) gravarHist({ revisoes: ent.revs, portal: cfg.portal || "" }, chaveHist);   /* refeito: quem grava é a geração que emitiu */
      return u;
    });
  }

  /* o ORÇAMENTO do que estes documentos descrevem: as linhas são as do "Orçamento do modelo" (js/orcmodelo.js), só com as disciplinas daqui */
  function orcamentoXlsx(ent) {
    var O = dep("OrcModeloUI"); if (!O || !O.planilhaXlsx) return Promise.reject(new Error("o orçamento do modelo não carregou"));
    return O.planilhaXlsx(["Hidrossanitário", "Gás", "Piscina"].concat(ent.en.clima ? ["Climatização"] : [])).then(function (r) {
      return { semPreco: r.semPreco, fora: r.fora, arquivo: { nome: "orcamento-hidrossanitario.xlsx", dados: r.bytes, mime: MIME.xlsx, tipo: "orcamento", formato: "xlsx" } };
    });
  }
  /* baixa tudo num .zip só */
  function baixarZip(u) {
    var X = dep("Docx"); if (!X || !X.zip || !u || !u.arquivos.length) return "";
    var n = nomeZip(u); return baixar(n, X.zip(u.arquivos.map(function (a) { return { nome: a.nome, dados: a.dados }; })), MIME.zip) ? n : "";
  }
  /* o ZIP pedido na tela "Gerar pranchas" (28/12/2026): as folhas prontas + memoriais, manual, planilhas e orçamento */
  function pacote(cfg) { var c = { rev: "R00", data: hoje(), descricao: "", portal: "" }; Object.keys(cfg || {}).forEach(function (k) { if (cfg[k] != null) c[k] = cfg[k]; }); return gerar(c).then(function (u) { u.zip = baixarZip(u); return u; }); }

  /* --------------------------------------------------------------- a tela */
  function corpoHtml() {
    var h = lerHist(), C = dep("HidCalcUI"), E = C ? C.estado : null, ult = arr(h.revisoes)[arr(h.revisoes).length - 1];
    var prox = ult ? "R" + (function (n) { return (n < 10 ? "0" : "") + n; })((parseInt(String(ult.rev).replace(/\D/g, ""), 10) || 0) + 1) : "R00";   // hid:ok data, número da revisão e tamanho da lista na tela (apresentação)
    var CC = dep("ClimCalcUI"), temClima = !!(CC && CC.estado && CC.estado.resultado);
    /* o mesmo aviso de "Gerar pranchas" (desconectores longe da ventilação e outros erros de cálculo não saem escritos nas folhas) */
    var HPU = dep("HidPranchasUI"), rCalc = (C && C.resultadoDocumentos ? C.resultadoDocumentos() : null) || (E && E.resultado);
    return '<div data-hid-docs="tela" style="font-size:13px">' +
      (HPU && HPU.errosCalculoHtml ? HPU.errosCalculoHtml(rCalc) : "") +
      (!E || !E.resultado ? '<p class="muted" data-hid-docs="sem-resultado">Dimensione o hidrossanitário primeiro: os documentos saem do modelo e do cálculo atual.</p>' : "") +
      '<p style="margin:0 0 8px">Os documentos saem do modelo e do dimensionamento atual' + (temClima ? " (com a climatização)" : "") + ". Tudo num arquivo .zip; o botão <b>PDF</b> de cada documento abre a impressão (Salvar como PDF mantém os links).</p>" +
      '<fieldset style="border:1px solid rgba(127,127,127,.3);border-radius:8px;padding:6px 10px;margin:0 0 8px"><legend>Documentos</legend>' +
      ['memorial|Memorial de cálculo único (todos os sistemas)', 'descritivo|Memorial descritivo (especificação por desempenho, peças com ícone)', 'manual|Manual de execução e uso (com links, checklists e manutenção)', 'planilhas|Planilhas (.xlsx)', 'orcamento|Orçamento detalhado por sistema (.xlsx, base SINAPI do estado)', 'pranchas|Pranchas (PDF) — o manual aponta para as folhas'].map(function (x) { var p = x.split("|"); return '<label style="display:block"><input type="checkbox" data-hid-docs-doc="' + p[0] + '" checked> ' + esc(p[1]) + "</label>"; }).join("") + "</fieldset>" +
      '<fieldset style="border:1px solid rgba(127,127,127,.3);border-radius:8px;padding:6px 10px;margin:0 0 8px"><legend>Formatos</legend><label><input type="checkbox" data-hid-docs-fmt="word" checked> Word (.docx)</label> &nbsp; <label><input type="checkbox" data-hid-docs-fmt="html" checked> HTML (abre e imprime em PDF)</label></fieldset>' +
      '<div style="display:grid;grid-template-columns:90px 1fr;gap:6px 10px;align-items:center">' +
      '<label>Nº do doc.</label><input class="input" data-hid-docs-campo="numero" placeholder="ex.: HID-001">' +
      '<label>Revisão</label><input class="input" data-hid-docs-campo="rev" value="' + esc(prox) + '">' +
      '<label>Data</label><input class="input" data-hid-docs-campo="data" value="' + esc(hoje()) + '">' +
      '<label>Descrição</label><input class="input" data-hid-docs-campo="descricao" value="' + esc(ult ? "Revisão" : "Emissão inicial") + '">' +
      '<label>Portal (QR)</label><input class="input" data-hid-docs-campo="portal" placeholder="https://… (opcional: endereço do portal da obra)" value="' + esc(h.portal || "") + '"></div>' +
      (arr(h.revisoes).length ? '<details style="margin-top:8px"><summary>Histórico de revisões (' + h.revisoes.length + ")</summary><table class=\"tbl\"><thead><tr><th>Rev.</th><th>Data</th><th>Descrição</th></tr></thead><tbody>" + h.revisoes.map(function (r) { return "<tr><td>" + esc(r.rev) + "</td><td>" + esc(r.data) + "</td><td>" + esc(r.descricao) + "</td></tr>"; }).join("") + "</tbody></table></details>" : "") +
      '<div data-hid-docs="resumo" style="margin-top:10px"></div></div>';
  }
  function lerCfg(raiz) {
    function v(k) { var e = raiz.querySelector('[data-hid-docs-campo="' + k + '"]'); return e ? String(e.value || "").trim() : ""; }
    function c(sel) { var e = raiz.querySelector(sel); return !!(e && e.checked); }
    var portal = v("portal");
    return { numero: v("numero"), rev: v("rev") || "R00", data: v("data") || hoje(), descricao: v("descricao"), portal: /^https:\/\/\S+$/i.test(portal) ? portal : "",
             documentos: { memorial: c('[data-hid-docs-doc="memorial"]'), descritivo: c('[data-hid-docs-doc="descritivo"]'), manual: c('[data-hid-docs-doc="manual"]') },
             planilhas: c('[data-hid-docs-doc="planilhas"]'), orcamento: c('[data-hid-docs-doc="orcamento"]'), pranchas: c('[data-hid-docs-doc="pranchas"]'), word: c('[data-hid-docs-fmt="word"]'), html: c('[data-hid-docs-fmt="html"]'), portalInvalido: !!portal && !/^https:\/\/\S+$/i.test(portal) };
  }
  function resumoHtml(u) {
    var R = u.resultado, linhas = [];
    ["memorial", "descritivo", "manual"].forEach(function (k) {
      var d = R[k]; if (!d || !d.ok) return;
      var nm = { memorial: "Memorial de cálculo", descritivo: "Memorial descritivo", manual: "Manual de execução e uso" }[k];
      linhas.push("<tr><td><b>" + nm + "</b><br><span class=\"muted\">" + arr(d.secoes).length + " seções · " + (d.links ? arr(d.links.externos).length : 0) + " links externos · " + arr(d.pendencias).length + " pendência(s)</span></td>" +
        '<td style="white-space:nowrap"><button class="btn sm" data-hid-docs-pdf="' + k + '">PDF</button> <button class="btn sm ghost" data-hid-docs-baixar="' + k + ':docx">Word</button> <button class="btn sm ghost" data-hid-docs-baixar="' + k + ':html">HTML</button></td></tr>');
    });
    var sit = R.situacao ? String(R.situacao.txt).replace(/<[^>]+>/g, "") : "";
    return '<div data-hid-docs="pronto" style="border:1px solid ' + (R.situacao && R.situacao.ok ? "#2e9e5b" : "#e0a100") + ';border-radius:8px;padding:6px 10px">' +
      "<div><b>Documentos gerados</b> — " + esc(sit) + "</div><table class=\"tbl\" style=\"margin-top:6px\"><tbody>" + linhas.join("") + "</tbody></table>" +
      (u.avisos.length ? '<ul class="muted" style="margin:6px 0 0;font-size:12px">' + u.avisos.slice(0, 6).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" : "") +   // hid:ok data, número da revisão e tamanho da lista na tela (apresentação)
      (R.links && R.links.falhos.length ? '<p class="muted" style="font-size:12px;margin:6px 0 0">' + R.links.falhos.length + " link(s) não conferido(s) saíram como texto e estão nas pendências do documento.</p>" : "") + "</div>";
  }
  function nomeZip(u) { var R = u.resultado, base = (R.memorial && R.memorial.nome) || "documentos"; return base.replace(/^memorial-de-calculo-/, "documentos-hidrossanitario-") + ".zip"; }
  function abrir() {
    if (!global.UI || !UI.modal) return false;
    UI.modal("Gerar documentos — hidrossanitário e climatização", corpoHtml(), [
      { texto: "Gerar documentos", classe: "primary", onClick: function () { acaoGerar(); } },
      { texto: "Fechar", classe: "ghost", onClick: function () { try { UI.fecharModal(); } catch (e) {} } }
    ]);
    var raiz = doc && doc.querySelector('[data-hid-docs="tela"]');
    if (raiz) raiz.addEventListener("click", function (ev) {
      var b = ev.target && ev.target.closest ? ev.target.closest("[data-hid-docs-pdf],[data-hid-docs-baixar]") : null; if (!b || !U.ultimo) return;
      var R = U.ultimo.resultado;
      if (b.hasAttribute("data-hid-docs-pdf")) { var d = R[b.getAttribute("data-hid-docs-pdf")]; if (d && d.html) abrirPdf(d.html); return; }
      var p = b.getAttribute("data-hid-docs-baixar").split(":"), a = U.ultimo.arquivos.filter(function (x) { return x.tipo === p[0] && x.formato === p[1]; })[0];
      if (a) baixar(a.nome, a.dados, a.mime); else toast("Esse formato não foi gerado (marque-o e gere de novo).", "aviso");
    });
    return true;
  }
  function acaoGerar() {
    var raiz = doc && doc.querySelector('[data-hid-docs="tela"]'); if (!raiz || U.ocupado) return null;
    var cfg = lerCfg(raiz), alvo = raiz.querySelector('[data-hid-docs="resumo"]');
    if (cfg.portalInvalido) { alvo.innerHTML = '<p class="muted" style="color:#b45309">O endereço do portal precisa começar com https:// — deixe em branco para sair sem QR.</p>'; return null; }
    U.ocupado = true; alvo.innerHTML = '<p class="muted" data-hid-docs="gerando">Gerando os documentos…</p>';
    return gerar(cfg).then(function (u) {
      U.ocupado = false;
      baixarZip(u);
      alvo.innerHTML = resumoHtml(u);
      try { alvo.scrollIntoView({ block: "nearest" }); } catch (eS) {}
      toast("Documentos gerados: " + u.arquivos.length + " arquivo(s) no .zip.", u.avisos.length ? "aviso" : "ok");
      return u;
    }, function (e) {
      U.ocupado = false;
      alvo.innerHTML = '<p data-hid-docs="erro" style="color:#d33a2c">Não foi possível gerar: ' + esc(e && e.message ? e.message : e) + "</p>";
      return null;
    });
  }

  U.abrir = abrir; U.gerar = gerar; U.pacote = pacote; U.acaoGerar = acaoGerar; U.abrirPdf = abrirPdf; U.montarEntrada = montarEntrada;
  global.HidDocumentosUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
