/* =====================================================================
 * qibimportui.js — "Importar QiBuilder" (17/12/2026). Fiação fina sobre os
 * motores js/qibleitor.js, js/qibeletrica.js, js/qibdocs.js e js/qibcarimbo.js.
 *
 *   .qibzip (cópia de segurança do QiBuilder) → projeto elétrico: resumo,
 *       quadros de carga com a conferência, "Colocar no modelo" (UM lote,
 *       Ctrl+Z desfaz) e "Baixar memorial de cálculo".
 *   .cad (folha/prancha do QiBuilder) → carimbo do escritório: prévia e
 *       "Usar este carimbo nas pranchas" (fica no cadastro da empresa).
 *
 * ⚠ Reimportar SUBSTITUI: o lote apaga antes os elementos "qib-" que já estão
 *   no modelo. Sem isso, importar duas vezes dobrava pontos e eletrodutos.
 * ES5, IIFE, global.QibImportUI.
 * ===================================================================== */
(function (global) {
  "use strict";
  var doc = typeof document !== "undefined" ? document : null;
  var ultimo = null;   /* o último projeto lido (para os botões da janela) */

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function nf(v, d) { var x = Number(v); return isFinite(x) ? x.toFixed(d || 0).replace(".", ",") : "—"; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function inflador() {
    if (typeof DecompressionStream === "undefined") return null;
    return function (b) { var ds = new DecompressionStream("deflate-raw"); return new Response(new Blob([b]).stream().pipeThrough(ds)).arrayBuffer().then(function (ab) { return new Uint8Array(ab); }); };
  }
  function janela(titulo, html) {
    if (!doc) return null;
    var JF = global.JanelasFlut;
    if (JF && JF.abrir) { var jn = JF.abrir({ tipo: "qib-import", id: "qib-import-modal", titulo: titulo, html: html, attrCorpo: "", attrFechar: "data-qib-fechar", largura: 760 }); if (jn) { ligar(jn); return jn; } }
    var velho = doc.getElementById("qib-import-modal"); if (velho && velho.parentNode) velho.parentNode.removeChild(velho);
    var ov = doc.createElement("div"); ov.id = "qib-import-modal";
    ov.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
    ov.innerHTML = '<div role="dialog" aria-label="' + esc(titulo) + '" style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:980px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + esc(titulo) + '</strong><button type="button" data-qib-fechar class="btn sm">Fechar</button></div>' + html + "</div>";
    ov.addEventListener("click", function (e) { if (e.target === ov || (e.target.hasAttribute && e.target.hasAttribute("data-qib-fechar"))) { if (ov.parentNode) ov.parentNode.removeChild(ov); } });
    doc.body.appendChild(ov); ligar(ov);
    return ov;
  }
  function ligar(raiz) {
    var el = raiz && (raiz.el || raiz.corpo || raiz);
    if (!el || !el.addEventListener) return;
    el.addEventListener("click", function (e) {
      var t = e.target; if (!t || !t.getAttribute) return;
      if (t.hasAttribute("data-qib-aplicar")) { aplicar(t); }
      else if (t.hasAttribute("data-qib-memorial")) { baixarMemorial(); }
      else if (t.hasAttribute("data-qib-prancha")) { baixarPrancha(t); }
      else if (t.hasAttribute("data-qib-pacote")) { baixarPacote(t); }
      else if (t.hasAttribute("data-qib-carimbo-usar")) { usarCarimbo(t, true); }
      else if (t.hasAttribute("data-qib-carimbo-tirar")) { usarCarimbo(t, false); }
    });
  }
  function baixar(nome, conteudo, tipo) {
    var blob = new Blob([conteudo], { type: tipo || "text/html;charset=utf-8" }), url = URL.createObjectURL(blob), a = doc.createElement("a");
    a.href = url; a.download = nome; doc.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); if (a.parentNode) a.parentNode.removeChild(a); }, 1500);
  }

  /* ---------------------------------------------------------------- abrir arquivo */
  function abrir() {
    if (!doc) return false;
    var inp = doc.createElement("input"); inp.type = "file"; inp.accept = ".qibzip,.cad,.qib,.QIB";
    inp.addEventListener("change", function () { var f = inp.files && inp.files[0]; if (f) processar(f); });
    inp.click();
    return true;
  }
  function processar(arquivo) {
    status("Lendo " + arquivo.name + "…");
    return arquivo.arrayBuffer().then(function (ab) {
      var b = new Uint8Array(ab);
      if (b[0] === 0x50 && b[1] === 0x4B) return projetoZip(b, arquivo.name);
      return arquivoQib(b, arquivo.name);
    }).catch(function (e) {
      var msg = "Não consegui ler " + arquivo.name + ": " + (e && e.message ? e.message : e);
      janela("Importar QiBuilder", "<p>" + esc(msg) + "</p><p>Envie a <b>cópia de segurança</b> do projeto (.qibzip, menu Arquivo do QiBuilder) ou a folha com o carimbo (.cad).</p>");
      status(msg);
    });
  }
  function arquivoQib(b, nome) {
    var L = global.QibLeitor, lido = L.ler(b, { so: ["TConexaoEletrica"] });
    if (lido.contagem.TConexaoEletrica) return Promise.resolve(montarEletrico(b, null, nome));
    if ((lido.contagem.TCadText || 0) + (lido.contagem.TCadField || 0) > 0) return Promise.resolve(montarCarimbo(L.ler(b), nome));
    throw new Error("o arquivo não tem projeto elétrico nem carimbo que eu saiba ler");
  }
  function projetoZip(b, nome) {
    var L = global.QibLeitor, inf = inflador();
    if (!inf) return Promise.reject(new Error("este navegador não descomprime ZIP (falta DecompressionStream); atualize o OrçaPRO ou use o Chrome/Edge"));
    var lista = L.zipIndice(b), ent = L.zipAchar(lista, L.ARQUIVOS.eletrica);
    if (!ent) {
      var hid = lista.filter(function (e) { return /\.qib$/i.test(e.nome) && !/fia[cç][aã]o|arquitet|config|nomenclature|propriedades/i.test(e.nome); }).map(function (e) { return e.nome; });
      return Promise.reject(new Error("a cópia de segurança não tem o projeto de fiação (Fiação.QIB)." + (hid.length ? " Há " + hid.join(", ") + ": o hidrossanitário do QiBuilder ainda não é lido — mande o arquivo para a RA." : "")));
    }
    var dem = lista.filter(function (e) { return /demanda.*\.html?$/i.test(e.nome); });
    var htmls = {};
    var seq = Promise.resolve();
    dem.forEach(function (e) {
      seq = seq.then(function () { return L.zipExtrair(b, e, inf).then(function (h) { htmls[e.nome.split("/").pop()] = L.cp1252(h, 0, h.length); }); });
    });
    /* a arquitetura do próprio QiBuilder (paredes, portas, janelas) vai por baixo da prancha; sem ela a prancha sai só com as instalações */
    var arqEnt = L.zipAchar(lista, L.ARQUIVOS.arquitetura), arq = null;
    if (arqEnt) seq = seq.then(function () { return L.zipExtrair(b, arqEnt, inf).then(function (u) { try { arq = global.QibEletrica.lerArquitetura(L.ler(u)); } catch (e) { arq = null; } }); });
    return seq.then(function () { return L.zipExtrair(b, ent, inf); }).then(function (u) { var r = montarEletrico(u, htmls, nome); if (r) r.arq = arq; return r; });
  }

  /* ---------------------------------------------------------------- elétrico */
  function montarEletrico(qib, htmls, nome) {
    var L = global.QibLeitor, E = global.QibEletrica;
    var lido = L.ler(qib, { so: E.CLASSES }), M = E.extrair(lido), demR = {}, demK = {};
    Object.keys(htmls || {}).forEach(function (n) { var r = E.lerDemandaHtml(htmls[n], n); if (r && r.quadro) { demR[r.quadro] = r; demK[r.quadro] = r.totalKVA; } });
    var qc = E.quadroDeCargas(M, demK), R = E.resumo(M);
    ultimo = { M: M, qc: qc, demR: demR, nome: nome, resumo: R };
    var erros = 0, avisos = 0;
    qc.forEach(function (q) { q.linhas.forEach(function (l) { l.problemas.forEach(function (p) { if (p.nivel === "erro") erros++; else avisos++; }); }); });
    var h = '<div data-qib="eletrico"><p>Lido de <b>' + esc(nome) + "</b>: " + R.pavimentos + " pavimento(s), quadros <b>" + esc(R.quadros.join(", ")) + "</b>, <b>" + R.circuitos +
      "</b> circuitos terminais, <b>" + (R.pontos.luz || 0) + "</b> pontos de luz, <b>" + (R.pontos.tomada || 0) + "</b> tomadas/força, <b>" + (R.pontos.comando || 0) + "</b> comandos, " +
      nf(R.eletrodutos_m, 1) + " m de eletroduto e " + nf(R.eletrocalhas_m, 1) + " m de eletrocalha.</p>";
    h += '<table class="tbl" style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr><th>Quadro</th><th>Alimentado por</th><th>Circuitos</th><th>Instalada (VA)</th><th>Demanda (kVA)</th><th>R / S / T (W)</th></tr></thead><tbody>' +
      qc.map(function (q) {
        return "<tr><td>" + esc(q.quadro) + "</td><td>" + esc(q.alimentadoPor || "—") + "</td><td>" + q.linhas.length + "</td><td>" + nf(q.total.va) + "</td><td>" + (q.demanda ? nf(q.demanda.demandaKVA, 2) : "—") +
          "</td><td>" + nf(q.total.R) + " / " + nf(q.total.S) + " / " + nf(q.total.T) + "</td></tr>";
      }).join("") + "</tbody></table>";
    h += "<p><b>Conferência do OrçaPRO:</b> " + erros + " não conformidade(s), " + avisos + " aviso(s) — detalhe no memorial.</p>";
    if (M.avisos.length) h += '<ul style="margin:0 0 0 18px">' + M.avisos.slice(0, 8).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>";
    if (!Object.keys(demK).length) h += "<p><b>Sem os relatórios de demanda</b> do QiBuilder: os alimentadores não serão conferidos pela demanda.</p>";
    /* sem valor padrão: vazio = capacidade de interrupção "não conferida" no memorial (o dado é da concessionária) */
    h += '<p style="margin:10px 0 0"><label>I<sub>cc</sub> presumida no ponto de entrega (kA): <input type="number" step="0.1" min="0" data-qib-icc placeholder="da concessionária" style="width:120px"></label>' +
      ' <span style="font-size:11.5px">vazio = capacidade de interrupção dos disjuntores não conferida</span></p>';
    h += '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-qib-aplicar>Colocar no modelo</button>' +
      '<button type="button" class="btn sm" data-qib-memorial>Baixar memorial de cálculo</button>' +
      '<button type="button" class="btn sm" data-qib-prancha>Gerar prancha elétrica (PDF)</button>' +
      '<button type="button" class="btn sm" data-qib-pacote>Gerar documentos (pacote .zip)</button></div>' +
      '<p style="font-size:11.5px;margin-top:8px">O dimensionamento é o do QiBuilder; o OrçaPRO refaz as somas, confere I<sub>B</sub> ≤ I<sub>n</sub> e a seção mínima, e lê a queda de tensão do QiBuilder e confere o limite de 4 % nos circuitos terminais. Memorial, quadro de cargas e prancha saem destes dados (não dependem dos ambientes); a prancha leva por baixo a arquitetura que vem no próprio .qibzip.</p></div>';
    janela("Importar QiBuilder — projeto elétrico", h);
    status("QiBuilder: " + R.circuitos + " circuitos e " + ((R.pontos.luz || 0) + (R.pontos.tomada || 0)) + " pontos lidos.");
    return ultimo;
  }
  /* ids "qib-" vivos no modelo. ⚠ editarOps() devolve os LOTES EMBRULHADOS
   * ({op:"lote", ops:[...]}): sem abrir (BimEdit.achatar) a varredura não via
   * nada da importação anterior e a segunda importação dobrava o projeto. */
  /* pref (opcional): só os ids deste arquivo ("qib-arq<hash>-"). Compatibilidade: ids antigos sem hash ("qib-123") entram
   * SÓ se o lote que os pôs diz que veio do mesmo arquivo ("(nome)" no pedido) — senão podem ser de outro projeto. */
  function idsImportados(ops, pref, nome) {
    var BE = global.BimEdit, lista = BE && BE.achatar ? BE.achatar(ops) : ops, vivo = {}, legado = {};
    (ops || []).forEach(function (top) {
      if (!top || top.op !== "lote" || top.origem !== "qibuilder" || !nome || String(top.pedido || "").indexOf("(" + nome + ")") < 0) return;
      (BE && BE.achatar ? BE.achatar([top]) : (top.ops || [])).forEach(function (o) { if (o && typeof o.id === "string" && o.id.indexOf("qib-") === 0 && o.id.indexOf("qib-arq") !== 0) legado[o.id] = 1; });
    });
    lista.forEach(function (o) {
      if (!o || typeof o.id !== "string" || o.id.indexOf("qib-") !== 0) return;
      if (o.op === "apagar") delete vivo[o.id]; else vivo[o.id] = 1;
    });
    return Object.keys(vivo).filter(function (id) { return pref == null || id.indexOf(pref) === 0 || legado[id]; });
  }
  function aplicar(btn) {
    var B = global.BIM, E = global.QibEletrica;
    if (!ultimo) return;
    if (!B || !B.editarLote || !B.editarOps) { status("Abra o modelo (BIM) para colocar o projeto importado."); return; }
    var pref = E.prefixoArquivo(ultimo.nome), r = E.paraOps(ultimo.M, { prefixo: pref }), apagar = idsImportados(B.editarOps() || [], pref, ultimo.nome).map(function (id) { return { op: "apagar", id: id }; });
    var ok = !!B.editarLote({ op: "lote", id: "lote-qibuilder-" + Date.now(), origem: "qibuilder", pedido: "Importar projeto elétrico do QiBuilder (" + ultimo.nome + ")", ops: apagar.concat(r.ops) });
    ultimo.pendencias = r.pendencias;
    if (btn) btn.textContent = ok ? "No modelo ✓" : "Não aplicou";
    status(ok ? "Projeto do QiBuilder no modelo: " + r.ops.length + " elemento(s)" + (apagar.length ? " (substituiu " + apagar.length + " da importação anterior)" : "") + ". Ctrl+Z desfaz." :
      "O editor recusou o lote do QiBuilder.");
  }
  function obraInfo() {
    var info = { data: new Date().toLocaleDateString("pt-BR"), arquivo: ultimo ? ultimo.nome : "" };
    /* obra, local e proprietário ficam em branco para preencher: o .qibzip não traz
     * esses dados e o projeto importado ainda não está ligado a uma obra. */
    try { var Em = global.Empresa, d = Em && Em.dados ? Em.dados() : {}; info.responsavel = d.responsavel || ""; info.registro = d.crea ? "CREA " + d.crea : ""; info.empresa = d.nome || ""; } catch (e) {}
    return info;
  }
  function iccInformada() {
    var el = typeof document !== "undefined" ? document.querySelector("[data-qib-icc]") : null, v = el ? String(el.value || "").replace(",", ".") : "";
    if (ultimo) ultimo.iccEntregaKA = v !== "" && isFinite(+v) && +v > 0 ? +v : null;
    return ultimo ? ultimo.iccEntregaKA : null;
  }
  function baixarMemorial() {
    if (!ultimo) return;
    var D = global.QibDocs, pend = ultimo.pendencias || global.QibEletrica.paraOps(ultimo.M).pendencias;
    /* o MESMO memorial do pacote e do "Gerar documentos": QibDocs.analisar → EleMemorial (modo cascata) */
    var html = D.memorial(ultimo.M, ultimo.qc, ultimo.demR, obraInfo(), pend, { iccEntregaKA: iccInformada(), arq: ultimo.arq || null });
    if (!html) { status("Memorial não gerado: o motor do memorial (js/elememorial.js) não carregou."); return; }
    baixar("Memorial de cálculo elétrico - " + String(ultimo.nome || "QiBuilder").replace(/\.[^.]+$/, "") + ".html", html);
    status("Memorial baixado (abra no navegador e use Imprimir → Salvar como PDF).");
  }

  /* prancha no padrão da referência (planta com paredes, quadro de cargas, unifilar, notas, legendas e detalhes);
     o carimbo é o da conta (Prancha.geometria lê o Empresa.carimboConta) ou o RA */
  function baixarPrancha(btn) {
    var PR = global.ElePranchaRef, EP = global.ElePranchas;
    if (!ultimo || !PR || !EP) { status("Motor de prancha não carregado."); return null; }
    var info = obraInfo(), PQ = PR.deQiBuilder(ultimo.M, ultimo.qc, { arq: ultimo.arq || null });
    var R = PR.gerar(PQ, { obra: info.obra || "", responsavel: info.responsavel, registro: info.registro, empresa: info.empresa, data: info.data });
    if (!R.ok) { status("Prancha não gerada: " + R.avisos.join(" ")); return R; }
    var pdf = EP.exportar(R, "pdf");
    if (!pdf) { status("Não consegui montar o PDF da prancha."); return R; }
    baixar("Projeto elétrico - " + String(ultimo.nome || "QiBuilder").replace(/\.[^.]+$/, "") + ".pdf", pdf, "application/pdf");
    if (btn) btn.textContent = "Prancha baixada ✓ (" + R.folhas.length + " folha" + (R.folhas.length > 1 ? "s" : "") + ")";
    var sob = R.verificacao ? R.verificacao.sobreposicoes : 0;
    status("Prancha elétrica: " + R.folhas.length + " folha(s), " + sob + " texto(s) sobreposto(s)" + (R.avisos.length ? " · " + R.avisos.slice(0, 2).join(" · ") : "") + (ultimo.arq ? "" : " · sem a arquitetura do QiBuilder no arquivo"));
    ultimo.prancha = R;
    return R;
  }

  /* o MESMO pacote do "Gerar documentos" do OrçaPRO: prancha fundida (PDF + DXF), memorial (HTML + Word), planilha e LEIA-ME num .zip */
  function baixarPacote(btn) {
    var D = global.QibDocs, X = global.Docx;
    if (!ultimo || !D || !D.pacote || !X || !X.zip) { status("Motores do pacote não carregados."); return null; }
    var info = obraInfo(), pend = ultimo.pendencias || global.QibEletrica.paraOps(ultimo.M).pendencias;
    if (btn) { btn.disabled = true; btn.textContent = "Gerando…"; }
    status("Gerando o pacote do projeto elétrico…");
    /* ⚠ o ExcelJS é LAZY (js/excel.js, ExcelOrc.ensureExcelJS): sem carregá-lo aqui o pacote saía SEM a planilha — o e2e de
       18/12/2026 pegou "planilha: ExcelJS não carregado" no projeto real. O carregador não chama de volta quando falha, por isso o
       prazo: passado ele, o pacote sai sem a planilha e diz por quê (naoGerados), em vez de travar o botão em "Gerando…". */
    var xl = new Promise(function (ok) {
      var XO = global.ExcelOrc;
      if (global.ExcelJS || !XO || !XO.ensureExcelJS) { ok(); return; }
      var t = setTimeout(ok, 20000);
      XO.ensureExcelJS(function () { clearTimeout(t); ok(); });
    });
    return xl.then(function () { return D.pacote(ultimo.M, ultimo.qc, ultimo.demR, info, pend, { arq: ultimo.arq || null, iccEntregaKA: iccInformada(), ExcelJS: global.ExcelJS }); }).then(function (P) {
      var z = X.zip(P.arquivos.map(function (a) { return { nome: a.nome, dados: a.dados }; }));
      baixar(P.base + ".zip", z, "application/zip");
      if (btn) { btn.disabled = false; btn.textContent = "Pacote baixado ✓ (" + P.arquivos.length + " arquivos)"; }
      status("Pacote: " + P.arquivos.map(function (a) { return a.nome; }).join(", ") + (P.avisos.length ? " · " + P.avisos.join(" · ") : ""));
      ultimo.pacote = { arquivos: P.arquivos.map(function (a) { return a.nome; }), avisos: P.avisos, folhas: P.prancha ? P.prancha.folhas.length : 0 };
      return P;
    }, function (e) { if (btn) { btn.disabled = false; btn.textContent = "Gerar documentos (pacote .zip)"; } status("Pacote não gerado: " + (e && e.message ? e.message : e)); return null; });
  }

  /* ---------------------------------------------------------------- carimbo */
  var carimboLido = null;
  function previa(T) {
    var s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ' + (T.w + 4) + " " + (T.h + 4) + '" style="width:100%;max-height:60vh;background:#fff;border:1px solid #ccc" font-family="Arial">'];
    T.faixas.forEach(function (f) { s.push('<rect x="' + f.x + '" y="' + f.y + '" width="' + f.w + '" height="' + f.h + '" fill="#e8e8e8" stroke="#111" stroke-width=".2"/>'); });
    T.linhas.forEach(function (l) { s.push('<line x1="' + l.x1 + '" y1="' + l.y1 + '" x2="' + l.x2 + '" y2="' + l.y2 + '" stroke="#111" stroke-width="' + l.pena + '"/>'); });
    if (T.logo && T.logoImagem) s.push('<image href="' + T.logoImagem + '" x="' + T.logo.x + '" y="' + T.logo.y + '" width="' + T.logo.w + '" height="' + T.logo.h + '" preserveAspectRatio="xMidYMid meet"/>');
    T.textos.forEach(function (t) {
      var linhas = global.QibCarimbo.quebrar(t.campo ? "[" + t.campo + "]" : t.s, t.h, t.largura || 0), y = t.va === 2 ? t.y + t.h : t.y;
      linhas.forEach(function (ln, i) { s.push('<text x="' + t.x + '" y="' + (y + i * t.h * 1.6) + '" font-size="' + (t.h / 0.716) + '" fill="' + (t.campo ? "#0a5bd8" : "#111") + '"' + (t.al === "C" ? ' text-anchor="middle"' : "") + ">" + esc(ln) + "</text>"); });
    });
    s.push("</svg>");
    return s.join("");
  }
  function montarCarimbo(lido, nome) {
    var T = global.QibCarimbo.extrair(lido, { nome: "Carimbo de " + String(nome).replace(/\.[^.]+$/, "") });
    carimboLido = T;
    var campos = T.textos.filter(function (t) { return t.campo; }).map(function (t) { return t.campo; });
    var atual = global.Empresa && global.Empresa.carimboConta ? global.Empresa.carimboConta() : null;
    var h = '<div data-qib="carimbo"><p>Carimbo lido de <b>' + esc(nome) + "</b>: coluna de " + nf(T.w, 0) + " × " + nf(T.h, 0) + " mm (folha " + nf(T.papel.w, 0) + " × " + nf(T.papel.h, 0) + " mm), " +
      T.linhas.length + " linhas, " + T.textos.length + " textos. Em <span style=\"color:#0a5bd8\">azul</span>, os campos que o OrçaPRO preenche em cada prancha: " + esc(campos.join(", ")) + ".</p>" +
      previa(T) +
      '<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-qib-carimbo-usar>Usar este carimbo nas pranchas</button>' +
      (atual ? '<button type="button" class="btn sm" data-qib-carimbo-tirar>Voltar ao carimbo padrão</button>' : "") + "</div>" +
      '<p style="font-size:11.5px;margin-top:8px">Vale para todas as pranchas desta conta em folha deitada (paisagem); em pé continua o carimbo padrão. O carimbo fica no cadastro da empresa (⚙ Empresa).' +
      (T.logoImagem ? " O logo vai junto com o carimbo." : "") + "</p></div>";
    janela("Importar QiBuilder — carimbo", h);
    return T;
  }
  function usarCarimbo(btn, usar) {
    var Em = global.Empresa;
    if (!Em || !Em.salvarCarimboConta) { status("Cadastro da empresa indisponível."); return; }
    if (usar && carimboLido) {
      Em.salvarCarimboConta(carimboLido);
      if (btn) btn.textContent = "Carimbo em uso ✓";
      status("Carimbo do escritório gravado: as próximas pranchas saem com ele.");
    } else if (!usar) {
      Em.salvarCarimboConta(null);
      if (btn) btn.textContent = "Carimbo padrão ✓";
      status("Pranchas de volta ao carimbo padrão.");
    }
  }

  var U = {
    registrar: function (reg) {
      var R = global.BimRibbon; if (!R || !reg || !global.QibLeitor) return false;
      R.acrescentar("instalacoes", "Instalações", "Projeto elétrico", [
        { id: "qib-importar", rotulo: "Importar\nQiBuilder", icone: "mais", grande: true,
          dica: "Lê a cópia de segurança do QiBuilder (.qibzip): pontos, caixas, eletrodutos, eletrocalhas, circuitos e quadros entram no modelo, com quadro de cargas e memorial. A folha .cad traz o carimbo do escritório." }
      ]);
      reg["qib-importar"] = function () { return abrir(); };
      return true;
    },
    abrir: abrir, processar: processar, montarEletrico: montarEletrico, montarCarimbo: montarCarimbo, ultimo: function () { return ultimo; }, idsImportados: idsImportados, aplicar: aplicar, baixarPrancha: baixarPrancha, baixarPacote: baixarPacote
  };
  global.QibImportUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : this);
