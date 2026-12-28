/* =====================================================================
 * idsui.js — a tela da CHECAGEM DE REQUISITOS (gaveta do BIM).
 *
 * A conta é toda do js/ids.js (motor puro, com teste). Aqui só: escolher de onde vêm os requisitos
 * (Anexo Nacional BIM ou um arquivo .ids), juntar os modelos abertos, mostrar o que falta em cada
 * peça, selecionar a peça no 3D e levar o resultado para planilha ou BCF.
 *
 * ⚠ O Anexo está em CONSULTA PÚBLICA: a tela diz isso junto do resultado, sempre, e nunca escreve
 * "em conformidade". Só conta o que foi conferido e lista o que não foi.
 * ===================================================================== */
(function (global) {
  "use strict";
  var G = null, E = { fonte: "anexo", ids: null, idsNome: "", eap: false, res: null, rodando: false };
  var MAX_TELA = 150;

  function eid() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
  function x(s) { return Util.esc(String(s == null ? "" : s)); }
  function el(id) { return document.getElementById(id) || (window.__bimPop && window.__bimPop.document && window.__bimPop.document.getElementById(id)); }
  var SIT = {
    ok: ["Atendida", "var(--verde)"], falhou: ["Falta", "var(--vermelho)"], atencao: ["Atenção", "var(--amarelo)"],
    "nao-conferida": ["Não conferida", "var(--amarelo)"]
  };

  function pintar(gestao) {
    G = gestao || G;
    var box = el("ids-corpo"); if (!box) return;
    var h = '<div style="display:flex;flex-direction:column;gap:8px">' +
      '<label style="display:flex;gap:6px;align-items:flex-start"><input type="radio" name="ids-fonte" value="anexo"' + (E.fonte === "anexo" ? " checked" : "") + '> <span><b>Anexo Nacional BIM</b> <span class="muted">· requisitos de modelo. Em consulta pública, sem valor normativo.</span></span></label>' +
      (E.fonte === "anexo" ? '<label style="display:flex;gap:6px;align-items:flex-start;margin-left:20px"><input type="checkbox" id="ids-eap"' + (E.eap ? " checked" : "") + '> <span class="muted">A contratação inclui quantitativos, orçamento ou planejamento (pede a propriedade CodigoEAP)</span></label>' : "") +
      '<label style="display:flex;gap:6px;align-items:flex-start"><input type="radio" name="ids-fonte" value="arquivo"' + (E.fonte === "arquivo" ? " checked" : "") + '> <span><b>Arquivo IDS</b> <span class="muted">· o que o contratante pede' + (E.ids ? ": " + x(E.idsNome) + " (" + E.ids.specs.length + " especificações)" : "") + "</span></span></label>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn sm" id="ids-abrir">Abrir arquivo .ids</button>' +
      '<button type="button" class="btn sm primary" id="ids-rodar"' + (E.rodando ? " disabled" : "") + ">" + (E.rodando ? "Conferindo…" : "Conferir o modelo") + "</button></div></div>";
    h += E.res ? resultado() : '<p class="muted" style="font-size:12.5px;margin:10px 0 0">Confere os modelos IFC abertos e o que foi modelado aqui, peça por peça, e diz o que falta. Nada é alterado no modelo.</p>';
    box.innerHTML = h;
    ligar(box);
  }

  function resultado() {
    var R = E.res, h = '<div style="margin-top:12px;border-top:1px solid var(--linha);padding-top:10px">';
    h += "<p style=\"margin:0 0 6px\"><b>" + x(R.titulo) + "</b></p>";
    R.avisos.forEach(function (a) { h += '<p style="margin:0 0 6px;color:var(--amarelo)">' + x(a) + "</p>"; });
    if (!R.modelos.length) return h + "</div>";
    h += '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px"><button type="button" class="btn sm" id="ids-csv">Planilha (CSV)</button><button type="button" class="btn sm" id="ids-bcf" title="Um assunto por especificação não atendida, com as peças marcadas">Apontamentos (BCF)</button></div>';
    R.modelos.forEach(function (m, mi) {
      var r = m.res.resumo;
      h += '<h4 style="margin:10px 0 4px">' + x(m.nome) + "</h4>" +
        '<p class="muted" style="margin:0 0 6px">' + r.ok + " atendida(s), " + r.falhou + " com falta" + (r.atencao ? ", " + r.atencao + " com atenção" : "") + (r.naoConferida ? ", " + r.naoConferida + " não conferida(s)" : "") + (r.vazias ? ", " + r.vazias + " sem nenhuma peça para conferir" : "") + "</p>";
      m.res.specs.forEach(function (s, si) {
        var st = s.vazia ? ["Nada a conferir", "var(--texto-fraco, gray)"] : (SIT[s.status] || SIT.falhou);
        var conta = s.falhas.length ? s.falhas.length + " de " + s.aplicaveis + " peça(s)" : (s.status === "ok" && !s.vazia ? s.aplicaveis + " conferida(s)" : "");
        h += '<details style="border:1px solid var(--linha);border-radius:8px;padding:6px 8px;margin-bottom:6px"><summary style="cursor:pointer"><b style="color:' + st[1] + '">' + st[0] + "</b> · " + x(s.nome) + (conta ? ' <span class="muted">· ' + conta + "</span>" : "") + "</summary>";
        if (s.motivo) h += '<p style="margin:6px 0 0">' + x(s.motivo) + "</p>";
        if (s.descricao) h += '<p class="muted" style="margin:6px 0 0">' + x(s.descricao) + "</p>";
        if (s.instrucoes) h += '<p class="muted" style="margin:6px 0 0">' + x(s.instrucoes) + "</p>";
        s.falhas.slice(0, MAX_TELA).forEach(function (f, fi) {
          h += '<button type="button" data-ids-peca="' + mi + "," + si + "," + fi + '" style="display:block;width:100%;text-align:left;background:none;border:0;border-top:1px solid var(--linha);padding:5px 0;cursor:pointer;color:inherit;font:inherit">' +
            "<b>" + x(f.nome || "(sem nome)") + '</b> <span class="muted">' + x(f.classe) + "</span><br>" + x(f.motivos.join("; ")) + "</button>";
        });
        if (s.falhas.length > MAX_TELA) h += '<p class="muted" style="margin:6px 0 0">Mais ' + (s.falhas.length - MAX_TELA) + " na planilha.</p>";
        h += "</details>";
      });
    });
    if (R.naoConferidos) {
      h += '<details style="margin-top:8px"><summary style="cursor:pointer" class="muted">O que este programa NÃO confere</summary><ul style="margin:6px 0 0;padding-left:18px">' +
        R.naoConferidos.map(function (t) { return "<li class=\"muted\">" + x(t) + "</li>"; }).join("") + "</ul></details>";
    }
    return h + "</div>";
  }

  function ligar(box) {
    box.onclick = function (ev) {
      var t = ev.target;
      if (t.closest("#ids-abrir")) return abrir();
      if (t.closest("#ids-rodar")) return rodar();
      if (t.closest("#ids-csv")) return planilha();
      if (t.closest("#ids-bcf")) return bcf();
      var p = t.closest("[data-ids-peca]");
      if (p) return mostrarPeca(p.getAttribute("data-ids-peca").split(","));
    };
    box.onchange = function (ev) {
      var t = ev.target;
      if (t.name === "ids-fonte") { E.fonte = t.value; E.res = null; pintar(); if (E.fonte === "arquivo" && !E.ids) abrir(); }
      else if (t.id === "ids-eap") { E.eap = !!t.checked; E.res = null; pintar(); }
    };
  }

  function abrir() {
    G._opEscolherArquivo(".ids,.xml", function (file) {
      file.text().then(function (txt) {
        var I = Ids.lerIds(txt);
        if (!I.ok) { UI.toast("Não abri o IDS: " + I.erro + ".", "aviso", 7000); return; }
        E.ids = I; E.idsNome = I.titulo || file.name; E.fonte = "arquivo"; E.res = null; pintar();
      }, function (e) { UI.toast("Não consegui ler o arquivo: " + (e && e.message ? e.message : e), "erro"); });
    });
  }

  /* os modelos a conferir: os IFC abertos (os bytes originais) e, se houver modelagem, o IFC 4.3 que ela geraria —
     com a MESMA semente da exportação, para o GlobalId da planilha ser o do arquivo entregue */
  function juntar() {
    var b = window.BIM, lista = [], avisos = [];
    ((b && b.bytesModelos && b.bytesModelos()) || []).forEach(function (m) { lista.push({ nome: m.nome, bytes: m.bytes }); });
    ((b && b.modelosSemArquivo && b.modelosSemArquivo()) || []).forEach(function (m) { avisos.push("\"" + m.nome + "\" ficou de fora: abra o arquivo IFC de novo para conferir."); });
    var temModelado = !!(b && b.editarOps && b.ifcSaida && b.editarOps().length);
    if (!temModelado) return Promise.resolve({ lista: lista, avisos: avisos });
    var obra = G._bimSel ? Store.obter(eid(), "obras", G._bimSel) : null, meta = G._opMeta();
    return b.ifcSaida({ niveis: G._nivLer().map(function (n) { return { id: n.id, nome: n.nome, elevacao: Number(n.elevacao) }; }), projeto: (obra && obra.nome) || "Projeto OrçaPRO",
                        semente: "obra:" + (G._bimSel || "geral"), autor: meta.autor, versaoApp: (typeof CONFIG !== "undefined" && CONFIG.versao) || "", esquema: "IFC4X3" }).then(function (r) {
      if (r && r.ok) {
        var chaves = {};
        ((r.resumo && r.resumo.elementos) || []).forEach(function (e) { chaves[e.guid] = e.chave; });
        lista.push({ nome: "Modelado no OrçaPRO (como sai no IFC 4.3)", bytes: BimBcf.paraBytes(r.texto), chaves: chaves });
      } else if (r && r.erro && !/nada modelado/.test(r.erro)) avisos.push("O modelado ficou de fora: " + r.erro + ".");
      return { lista: lista, avisos: avisos };
    }, function (e) { avisos.push("O modelado ficou de fora: " + (e && e.message ? e.message : e) + "."); return { lista: lista, avisos: avisos }; });
  }

  function rodar() {
    if (E.rodando) return;
    if (E.fonte === "arquivo" && !E.ids) { abrir(); return; }
    if (!window.Ids) { UI.toast("A checagem não carregou. Feche e abra o BIM.", "erro"); return; }
    E.rodando = true; E.res = null; pintar();
    /* o respiro deixa a tela mostrar "Conferindo…" antes da leitura, que trava a página em modelo grande */
    setTimeout(function () {
      juntar().then(function (j) {
        var R = { titulo: E.fonte === "anexo" ? Ids.ANEXO_TITULO : "IDS: " + E.idsNome, modelos: [], avisos: j.avisos, naoConferidos: null };
        j.lista.forEach(function (m) {
          try {
            var M = Ids.modelo(m.bytes);
            if (!M.ok) { R.avisos.push("\"" + m.nome + "\" não foi conferido: " + M.erro + "."); return; }
            var res = E.fonte === "anexo" ? Ids.anexo(M, { eap: E.eap }) : Ids.conferir(M, E.ids);
            if (res.naoConferidos) R.naoConferidos = res.naoConferidos;
            R.modelos.push({ nome: m.nome, res: res, chaves: m.chaves || null });
          } catch (e) { R.avisos.push("\"" + m.nome + "\" não foi conferido: " + (e && e.message ? e.message : e) + "."); }
        });
        if (!j.lista.length) R.avisos.push("Nenhum modelo para conferir: abra um IFC ou modele algo.");
        E.res = R; E.rodando = false; pintar();
      }).then(null, function (e) { E.rodando = false; pintar(); UI.toast("A checagem parou: " + (e && e.message ? e.message : e), "erro"); });
    }, 60);
  }

  /* GlobalId → peça na tela */
  function uidDe(modelo, guid) {
    if (modelo.chaves) return modelo.chaves[guid] != null ? "edit:" + modelo.chaves[guid] : null;
    var els = (window.BIM && BIM.elementos) || [], i, achou = null;
    for (i = 0; i < els.length; i++) {
      if (els[i].globalId !== guid) continue;
      if (els[i].arquivo === modelo.nome) return els[i].uid;
      achou = achou || els[i].uid;
    }
    return achou;
  }
  function mostrarPeca(ix) {
    var m = E.res && E.res.modelos[+ix[0]], f = m && m.res.specs[+ix[1]] && m.res.specs[+ix[1]].falhas[+ix[2]];
    if (!f) return;
    var u = uidDe(m, f.guid);
    var sel = u ? BIM.selecionar([u], "trocar") : [];
    if (u && sel && sel.length) { if (BIM.enquadrarUids) BIM.enquadrarUids([u]); }
    else UI.toast("\"" + (f.nome || f.classe) + "\" não aparece no 3D (terreno, projeto, pavimento e ambiente não são peças desenhadas).", "aviso", 6000);
  }

  function nomeArquivo(ext) {
    var obra = G._bimSel ? Store.obter(eid(), "obras", G._bimSel) : null;
    var n = String((obra && obra.nome) || "modelo").replace(/[\\\/:*?"<>|]+/g, "-");
    return n + "-requisitos." + ext;
  }
  function planilha() {
    if (!E.res) return;
    var todas = { specs: [] };
    E.res.modelos.forEach(function (m) { m.res.specs.forEach(function (s) { todas.specs.push({ nome: m.nome + " — " + s.nome, status: s.status, motivo: s.motivo, falhas: s.falhas }); }); });
    G._opBaixar(nomeArquivo("csv"), Ids.csv(todas), "text/csv;charset=utf-8");
  }
  /* um tópico BCF por especificação não atendida, com as peças (GlobalId) selecionadas */
  function topicos() {
    var out = [], agora = new Date().toISOString(), autor = G._opMeta().autor || "OrçaPRO";
    E.res.modelos.forEach(function (m) {
      m.res.specs.forEach(function (s) {
        if (s.status !== "falhou" && s.status !== "atencao") return;
        var linhas = s.falhas.slice(0, 40).map(function (f) { return f.classe + " " + (f.nome || "(sem nome)") + " [" + f.guid + "]: " + f.motivos.join("; "); });
        if (s.falhas.length > 40) linhas.push("… e mais " + (s.falhas.length - 40) + " peça(s): ver a planilha.");
        out.push({ id: "ids:" + m.nome + ":" + s.nome, nome: s.nome + " — " + m.nome, autor: autor, criadoEm: agora,
          camera: null, visibilidade: { isolados: s.falhas.map(function (f) { return f.guid; }).filter(Boolean), ocultos: [] },
          comentarios: [{ autor: autor, em: agora, texto: E.res.titulo + "\n" + (s.motivo ? s.motivo + "\n" : "") + linhas.join("\n") }] });
      });
    });
    return out;
  }
  function bcf() {
    if (!E.res) return;
    var ex = BimBcf.exportar(topicos(), null);
    if (!ex.ok) { UI.toast("Nada a apontar: não há especificação com falta.", "aviso"); return; }
    if (G._opBaixar(nomeArquivo("bcfzip"), ex.bytes, "application/octet-stream")) UI.toast("BCF gravado com " + ex.topicos + " assunto(s). Sem foto e sem ponto de vista de câmera: as peças vão marcadas pelo GlobalId.", "ok", 7000);
  }

  global.IdsUI = { pintar: pintar, _estado: E, _topicos: topicos };
  if (typeof module !== "undefined" && module.exports) module.exports = global.IdsUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
