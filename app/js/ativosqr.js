/* =====================================================================
 * ativosqr.js — ETIQUETAS COM QR do equipamento ("Gêmeo da Obra", 26/12/2026).
 *
 * Plano: docs/gemeo-da-obra/PLANO-QR.md. O QR colado na bomba abre, no celular
 * e com a senha da placa, a ficha dela e o lugar no 3D. O serviço é o
 * server/vps/bim-rv.js (v6); as regras puras são do js/rvnuvem.js.
 *
 * ⚠ SÓ IMPRIME O QUE O SERVIDOR CONFIRMOU. Papel colado não se corrige: folha
 *   que saiu antes da publicação é etiqueta que não abre.
 * ⚠ SÓ COM A PLACA EM OPERAÇÃO. Placa de obra vence em até 365 dias e a
 *   etiqueta fica colada por anos.
 * ⚠ O QUE SAI É LISTA (Ativos.paraLink): sem nota, valor, fornecedor nem
 *   observação. O número de série só sai se a empresa ligar.
 * ⚠ rvnuvem.js mora no grupo do BIM: antes de usar, `comRegras`.
 * ===================================================================== */
(function (global) {
  "use strict";
  if (typeof global.Gestao === "undefined" || !global.Gestao._atv) return;
  var G = global.Gestao;
  var AVISAR_DIAS = 45;                 /* o servidor renova para 60 todo dia: abaixo disto, parou de renovar há mais de duas semanas */
  var DIA = 86400000;

  function A() { return G._atv; }
  function M() { return global.Ativos; }
  function R() { return global.RvNuvem; }
  function eid() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
  function esc(s) { return Util.esc(s == null ? "" : String(s)); }
  function el(id) { return document.getElementById(id); }
  function pl(n, um, varios) { return n + " " + (n === 1 ? um : varios); }
  function quando(ms) { return new Date(ms).toLocaleDateString("pt-BR"); }
  function fechar() { UI.fecharModal(); }
  function obraDe(id) { try { return Store.obter(eid(), "obras", id) || null; } catch (e) { return null; } }

  /* o mesmo de quem publica a placa (js/gestao.js _rvPodePlaca): admin ou gestor. "" = pode */
  function motivoSemPoder(obraId) {
    var pode = typeof Auth === "undefined" || (Auth.podeEditarGestao && Auth.podeEditarGestao()) || (Auth.ehAdmin && Auth.ehAdmin());
    if (!pode) return "Só o administrador da conta ou quem tem a gestão da obra publica etiqueta.";
    var p = A().podeGravar([obraId]); return p.ok ? "" : (p.msg || "licença");
  }
  function barrado(obraId) { var m = motivoSemPoder(obraId); if (m && m !== "licença") UI.toast(m, "erro"); return !!m; }

  function comRegras(cb) {
    if (R() && R().fichaParaTela) return cb();
    function depois() { if (R() && R().fichaParaTela) cb(); else UI.toast("Não consegui carregar as regras da etiqueta. Recarregue o OrçaPRO.", "erro"); }
    if (global.Carregar && Carregar.grupo) Carregar.grupo("bim").then(depois, depois); else depois();
  }

  /* ------------------------------------------------------------ o que vai publicado */
  function fichasDaObra(obraId) { return A().fichas().filter(function (r) { return r.obraId === obraId; }); }
  /* a caixa da peça, só com o modelo DESTA obra aberto: chave -> [min, max] */
  function caixas(obraId) {
    var o = {}; if (G._bimSel !== obraId) return o;
    try { ((global.BIM && BIM.elementos) || []).forEach(function (e) { if (e.chave && e.aabb && e.aabb.min) o[e.chave] = e.aabb; }); } catch (e) {}
    return o;
  }
  function paraPlaca(r, obra, hoje, serie, cx) {
    var o = M().paraLink(r, obra, hoje, { serie: serie }); o.situacao = r.situacao || "ativo"; o.chaves = (r.chaves || []).slice();
    if (!serie) delete o.serie;
    var min = null, max = null, todas = o.chaves.length > 0;
    o.chaves.forEach(function (c) {
      var b = cx[c]; if (!b) { todas = false; return; }
      min = min ? min.map(function (v, i) { return Math.min(v, b.min[i]); }) : [b.min[0], b.min[1], b.min[2]];
      max = max ? max.map(function (v, i) { return Math.max(v, b.max[i]); }) : [b.max[0], b.max[1], b.max[2]];
    });
    if (todas && min) { o.min = min; o.max = max; }
    return o;
  }
  /* tudo o que já estava no ar e ainda existe, mais o que a pessoa escolheu agora. Ficha excluída sai; a substituída fica,
     porque a etiqueta velha pode continuar colada e precisa dizer que foi trocada. */
  function montar(obraId, publicadas, escolhidas, serie) {
    var obra = obraDe(obraId), hoje = M().hojeLocal(), cx = caixas(obraId), no = {};
    publicadas.forEach(function (f) { no[f.id] = 1; }); (escolhidas || []).forEach(function (id) { no[id] = 1; });
    return R().juntarCaixas(fichasDaObra(obraId).filter(function (r) { return no[r.id]; }).map(function (r) { return paraPlaca(r, obra, hoje, serie, cx); }), publicadas);
  }
  function enviar(slug, fichas, serie) { return G._rvPlacaPost("/rv/placa-ativos", { slug: slug, serie: !!serie, fichas: fichas }); }

  /* ------------------------------------------------------------ as placas que o servidor contou (para o sino) */
  function chaveCache() { return "orcapro:tela:ativosqr:v1:" + eid(); }
  function lerCache() { try { return JSON.parse(localStorage.getItem(chaveCache()) || "null"); } catch (e) { return null; } }
  function placas() {
    return G._rvPlacaPost("/rv/placas").then(function (j) {
      var ops = (j.placas || []).filter(function (p) { return p.modo === "operacao"; }).map(function (p) { return { obraId: p.obraId, nome: p.nome, expira: p.expira, fichas: p.fichas }; });
      try { if (ops.length) localStorage.setItem(chaveCache(), JSON.stringify({ em: Date.now(), placas: ops })); else localStorage.removeItem(chaveCache()); } catch (e) {}
      return j;
    });
  }
  var _lendo = false;
  /* o sino: a etiqueta vai parar de abrir. ⚠ Só com o que o servidor disse nos últimos 2 dias: número velho viraria alarme falso.
     Quem nunca publicou etiqueta não tem cache, e o servidor nem é procurado. */
  G._atvQrAvisos = function () {
    if (!G._atvLigado()) return [];
    var c = lerCache(), agora = Date.now(); if (!c || !Array.isArray(c.placas) || !c.placas.length) return [];
    if (agora - c.em > 20 * 3600000 && !_lendo) { _lendo = true; placas().then(function () { _lendo = false; }, function () { _lendo = false; }); }
    if (agora - c.em > 2 * DIA) return [];
    return c.placas.filter(function (p) { return p.fichas > 0 && p.expira - agora < AVISAR_DIAS * DIA && (typeof Auth === "undefined" || !Auth.podeObra || Auth.podeObra(p.obraId)); })
      .map(function (p) { return { id: p.obraId, obraNome: p.nome, dias: Math.max(0, Math.floor((p.expira - agora) / DIA)) }; });
  };

  /* ------------------------------------------------------------ porta de entrada */
  function recado(titulo, html, botoes) { UI.modal(titulo, html, [{ texto: "Fechar", classe: "ghost", onClick: fechar }].concat(botoes || [])); }
  function irAoBim(obraId) { fechar(); G._bimSel = obraId; App.irPara("bim"); }
  var ABRIR_BIM = "Abrir o BIM da obra";

  function abrir(obraId) {
    var obra = obraDe(obraId); if (!obra || barrado(obraId)) return;
    if (!fichasDaObra(obraId).filter(M().ehAtiva).length) { UI.toast("Esta obra não tem equipamento em uso para etiquetar.", "erro"); return; }
    if (typeof Licenca === "undefined" || !Licenca.chave || !Licenca.chave()) { UI.toast("A etiqueta com QR é da versão ativada. No teste grátis nada sai do computador.", "erro"); return; }
    UI.toast("Buscando a placa desta obra…", "info");
    comRegras(function () {
      G._rvPlacaPost("/rv/ping").then(function (ping) {
        if (!(ping.versao >= R().PLACA_VERSAO_ETIQUETA)) return recado("Etiquetas com QR", "<p>O servidor ainda não aceita etiqueta de equipamento. Nada foi publicado nem impresso.</p>");
        return placas().then(function (j) {
          var p = (j.placas || []).filter(function (x) { return String(x.obraId || "") === String(obraId); })[0] || null, op = j.operacao || {};
          if (!p) return recado("Etiquetas com QR", "<p>A etiqueta usa a placa da obra: o mesmo endereço e a mesma senha. <b>" + esc(obra.nome) + "</b> ainda não tem placa.</p><p>Abra o modelo no BIM e use Compartilhar, Placa da obra. Depois volte aqui.</p>",
            [{ texto: ABRIR_BIM, classe: "primary", onClick: function () { irAoBim(obraId); } }]);
          if (!p.noAr) return recado("Etiquetas com QR", "<p>A placa de <b>" + esc(obra.nome) + "</b> está fora do ar" + (p.temModelo ? "" : " e sem modelo") + ". Etiqueta impressa agora não abriria.</p><p>Na Placa da obra, dentro do BIM, publique de novo ou atualize o modelo.</p>",
            [{ texto: ABRIR_BIM, classe: "primary", onClick: function () { irAoBim(obraId); } }]);
          if (p.modo !== "operacao") return oferecerOperacao(obra, p, op);
          return G._rvPlacaPost("/rv/pa/" + p.slug).then(function (pub) { tela(obra, p, pub); });
        });
      }).catch(function (e) { UI.toast("Não consegui falar com o servidor: " + e.message + ". Nada foi publicado.", "erro"); });
    });
  }

  function oferecerOperacao(obra, p, op) {
    var d = op.dias || 60;
    if (!op.liberada) return recado("Etiquetas com QR", "<p>A etiqueta de equipamento ainda não está liberada para a sua conta. Fale com a RA Engenharia para liberar.</p>");
    UI.modal("Passar a placa para operação", "<p>A etiqueta fica colada por anos, e a placa de obra vence. Em operação, o endereço de <b>" + esc(obra.nome) + "</b> se renova sozinho enquanto a sua licença do OrçaPRO estiver ativa.</p>" +
      "<p><b>Se a licença terminar, as etiquetas param de abrir em até " + d + " dias.</b> Diga isso a quem vai receber a obra.</p><p>O QR da placa, a senha e o modelo continuam os mesmos.</p>", [
      { texto: "Agora não", classe: "ghost", onClick: fechar },
      { texto: "Passar para operação", classe: "primary", onClick: function () {
        if (barrado(obra.id)) return;
        G._rvPlacaPost("/rv/placa", { slug: p.slug, modo: "operacao" }).then(function () { fechar(); abrir(obra.id); })
          .catch(function (e) { UI.toast("Não consegui passar para operação: " + e.message, "erro"); });
      } }]);
  }

  /* ------------------------------------------------------------ escolher, conferir e imprimir */
  function semAcento(s) { s = String(s == null ? "" : s).toLowerCase(); return s.normalize ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s; }
  function tela(obra, p, pub) {
    var hoje = M().hojeLocal(), noAr = {}, cx = caixas(obra.id), publicadas = pub.fichas || [], comLugar = {};
    publicadas.forEach(function (f) { noAr[f.id] = 1; if (f.min) comLugar[f.id] = 1; });
    var l = fichasDaObra(obra.id).filter(M().ehAtiva).sort(function (a, b) { return String([a.pavimento, a.nome]).localeCompare(String([b.pavimento, b.nome]), "pt-BR", { numeric: true }); });
    var novas = l.filter(function (r) { return !noAr[r.id]; });
    var st = { marcadas: {}, copias: {}, serie: !!pub.serie, busca: "", pav: "", ver: (novas[0] || l[0]).id, indo: false };
    novas.forEach(function (r) { st.marcadas[r.id] = 1; });
    var mud = R().mudancasFichas(publicadas, montar(obra.id, publicadas, [], !!pub.serie));
    var pavs = {}; l.forEach(function (r) { if (r.pavimento) pavs[r.pavimento] = 1; }); pavs = Object.keys(pavs).sort();

    UI.modal("Etiquetas com QR", '<div data-modal-largo class="aqr"><div class="aqr-l">' +
      (mud.total ? '<div class="aqr-mud" role="status"><span>' + pl(mud.total, "ficha mudou", "fichas mudaram") + " desde a última publicação, em " + quando(pub.em) + '.</span><button type="button" class="btn sm" data-aqr="republicar">Publicar de novo</button></div>'
        : publicadas.length ? '<p class="muted">' + pl(publicadas.length, "ficha publicada", "fichas publicadas") + " em " + quando(pub.em) + ". Nada mudou desde então.</p>" : "") +
      '<div class="aqr-f"><div class="field"><label for="aqr-busca">Buscar</label><input id="aqr-busca" type="search" placeholder="Nome, local ou código" autocomplete="off"></div>' +
      (pavs.length > 1 ? '<div class="field"><label for="aqr-pav">Pavimento</label><select id="aqr-pav"><option value="">Todos</option>' + pavs.map(function (x) { return "<option>" + esc(x) + "</option>"; }).join("") + "</select></div>" : "") +
      '<div class="aqr-t"><button type="button" class="btn sm ghost" data-aqr="todas">Marcar as da lista</button><button type="button" class="btn sm ghost" data-aqr="nenhuma">Desmarcar</button></div></div>' +
      '<ul class="aqr-lista" id="aqr-lista"></ul></div><div class="aqr-d"><b>No celular de quem ler</b><div class="aqr-cel" id="aqr-cel"></div>' +
      '<label class="aqr-serie"><input type="checkbox" id="aqr-serie"' + (st.serie ? " checked" : "") + "> Mostrar o número de série nesta obra</label>" +
      '<p class="muted">Nota fiscal, valor, fornecedor e observação não saem do escritório.</p></div></div>', [
      { texto: "Fechar", classe: "ghost", onClick: fechar },
      { texto: "Publicar e imprimir", classe: "primary", onClick: function () { publicar(true); } }]);

    var bg = el("modal-bg"), rod = el("modal-footer").querySelector(".btn.primary");
    function vistas() { var q = semAcento(st.busca).trim(); return l.filter(function (r) { return (!st.pav || r.pavimento === st.pav) && (!q || semAcento([r.nome, r.pavimento, r.ambiente, r.marca, r.modelo, R().codigoCurto(r.id)].join(" ")).indexOf(q) >= 0); }); }
    function nCop(r) { return st.copias[r.id] || 1; }
    function escolhidas() { return l.filter(function (r) { return st.marcadas[r.id]; }); }
    function falta(r) {
      var f = [], g = M().garantia(r, obra, hoje); if (!g.ate) f.push("garantia não informada");
      /* a peça modelada aqui troca de identidade ao virar arquivo: sem a posição, o celular não acha */
      if (!(r.chaves || []).length) f.push("sem peça no modelo: abre a ficha, sem o lugar");
      else if (!comLugar[r.id] && !r.chaves.every(function (c) { return cx[c]; }) && r.chaves.some(function (c) { return /::ORC_/.test(c); })) f.push("abra o modelo no BIM antes, para o celular achar o lugar");
      return f;
    }
    function pintarLista() {
      var v = vistas();
      el("aqr-lista").innerHTML = v.length ? v.map(function (r) {
        var f = falta(r), id = esc(r.id);
        return '<li data-id="' + id + '"' + (st.ver === r.id ? ' class="on"' : "") + '><label><input type="checkbox" data-aqr-m="' + id + '"' + (st.marcadas[r.id] ? " checked" : "") + '><span><b>' + esc(r.nome) + "</b> <small>" + R().codigoCurto(r.id) + (noAr[r.id] ? " · já publicada" : "") + "</small>" +
          '<span class="muted">' + esc([r.pavimento, r.ambiente].filter(Boolean).join(", ") || "Local não informado") + "</span>" + (f.length ? '<span class="atv-av">' + esc(f.join("; ")) + "</span>" : "") + "</span></label>" +
          (r.qtd > 1 ? '<span class="aqr-cop"><label for="aqr-c-' + id + '">Cópias</label><input id="aqr-c-' + id + '" type="number" min="1" max="' + Math.min(200, r.qtd) + '" step="1" inputmode="numeric" data-aqr-c="' + id + '" value="' + nCop(r) + '"><small>de ' + r.qtd + "</small></span>" : "") +
          '<button type="button" class="btn sm ghost" data-aqr-v="' + id + '" aria-label="Ver como ' + esc(r.nome) + ' aparece no celular">Ver</button></li>';
      }).join("") : '<li class="muted">Nenhum equipamento com esta busca.</li>';
      pintarBotao();
    }
    function pintarBotao() {
      var n = 0; escolhidas().forEach(function (r) { n += nCop(r); });
      rod.disabled = !n || st.indo; rod.textContent = st.indo ? "Publicando…" : n ? "Publicar e imprimir " + pl(n, "etiqueta", "etiquetas") : "Marque o que vai imprimir";
    }
    function pintarCelular() {
      var r = l.filter(function (x) { return x.id === st.ver; })[0], t = R().fichaParaTela(paraPlaca(r, obra, hoje, st.serie, {}), hoje);
      el("aqr-cel").innerHTML = "<h3>" + esc(t.titulo) + "</h3>" + (t.local ? "<p>" + esc(t.local) + "</p>" : "") + "<dl>" + t.linhas.map(function (x) { return "<dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd>"; }).join("") + "</dl><small>Informações registradas pela construtora. Não substitui o manual do fabricante.</small>";
    }
    function publicar(imprimir) {
      if (st.indo || barrado(obra.id)) return;
      var sel = imprimir ? escolhidas() : [], fichas = montar(obra.id, publicadas, sel.map(function (r) { return r.id; }), st.serie);
      if (fichas.length > R().MAX_FICHAS) { UI.toast("São " + fichas.length + " fichas; o limite por obra é " + R().MAX_FICHAS + ".", "erro"); return; }
      /* a janela abre no clique (depois da resposta o navegador a bloqueia) e só recebe etiqueta quando o servidor confirmar */
      var jan = null; if (imprimir) { try { jan = window.open("", "_blank"); } catch (e) { jan = null; } if (jan) jan.document.write("<p style=\"font:16px Arial\">Publicando as fichas. As etiquetas aparecem aqui quando o servidor confirmar.</p>"); }
      st.indo = true; pintarBotao();
      enviar(p.slug, fichas, st.serie).then(function (j) {
        if (!(j && j.ok && j.total === fichas.length)) throw new Error("o servidor não confirmou as fichas");
        placas().catch(function () {});
        if (!imprimir) { fechar(); UI.toast(pl(j.total, "ficha publicada", "fichas publicadas") + ". As etiquetas coladas continuam as mesmas.", "ok"); return; }
        var folha = []; sel.forEach(function (r) { for (var i = 0; i < nCop(r); i++) folha.push({ id: r.id, nome: r.nome, local: [r.pavimento, r.ambiente].filter(Boolean).join(", "), url: R().enderecoEtiqueta(p.url, r.id) }); });
        var html = R().folhaEtiquetas(folha, { obraNome: obra.nome, svg: function (u) { return QR.svg(u, { tamanhoPx: 300, correcao: "M" }); } });
        fechar();
        if (jan) { jan.document.open(); jan.document.write(html); jan.document.close(); UI.toast(pl(j.total, "ficha publicada", "fichas publicadas") + ". Confira as etiquetas na aba nova e imprima.", "ok"); }
        else recado("Fichas publicadas", "<p>O navegador bloqueou a aba das etiquetas. Permita janelas do OrçaPRO, ou baixe a folha e abra o arquivo para imprimir.</p>", [{ texto: "Baixar a folha", classe: "primary", onClick: function () { baixar(html, obra.nome); } }]);
      }).catch(function (e) {
        if (jan) try { jan.close(); } catch (e2) {}
        st.indo = false; if (el("aqr-lista")) pintarBotao();
        UI.toast("Não publiquei: " + e.message + ". Nada foi impresso.", "erro");
      });
    }

    bg.addEventListener("input", function (e) {
      if (e.target.id === "aqr-busca") { st.busca = e.target.value; pintarLista(); }
      var c = e.target.getAttribute("data-aqr-c"); if (c) { var n = parseInt(e.target.value, 10); st.copias[c] = n >= 1 ? Math.min(n, +e.target.max) : 1; pintarBotao(); }
    });
    bg.addEventListener("change", function (e) {
      var m = e.target.getAttribute("data-aqr-m"), c = e.target.getAttribute("data-aqr-c");
      if (m) { if (e.target.checked) st.marcadas[m] = 1; else delete st.marcadas[m]; pintarBotao(); }
      else if (c) e.target.value = st.copias[c] || 1;
      else if (e.target.id === "aqr-pav") { st.pav = e.target.value; pintarLista(); }
      else if (e.target.id === "aqr-serie") { st.serie = e.target.checked; pintarCelular(); }
    });
    bg.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-aqr],[data-aqr-v]") : null; if (!b) return;
      var a = b.getAttribute("data-aqr"), v = b.getAttribute("data-aqr-v");
      if (v) { st.ver = v; pintarCelular(); Array.prototype.forEach.call(document.querySelectorAll("#aqr-lista li"), function (li) { li.classList.toggle("on", li.getAttribute("data-id") === v); }); }
      else if (a === "todas") { vistas().forEach(function (r) { st.marcadas[r.id] = 1; }); pintarLista(); }
      else if (a === "nenhuma") { st.marcadas = {}; pintarLista(); }
      else if (a === "republicar") publicar(false);
    });
    pintarLista(); pintarCelular();
  }
  function baixar(html, nome) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([html], { type: "text/html;charset=utf-8" }));
    a.download = "etiquetas-" + String(nome || "obra").replace(/[^\w\-]+/g, "-").slice(0, 40) + ".html"; document.body.appendChild(a); a.click(); a.remove();
  }

  /* "Atualizar o modelo" da placa (js/gestao.js): as fichas vão de novo junto, com as posições do modelo que acabou de subir */
  G._atvQrAposModelo = function (p) {
    if (!G._atvLigado() || !p || p.modo !== "operacao" || !p.fichas) return Promise.resolve(false);
    return G._rvPlacaPost("/rv/pa/" + p.slug).then(function (pub) {
      return enviar(p.slug, montar(p.obraId, pub.fichas || [], [], !!pub.serie), !!pub.serie);
    }).then(function (j) { UI.toast(pl(j.total, "ficha de equipamento atualizada", "fichas de equipamento atualizadas") + " junto com o modelo.", "ok"); return true; })
      .catch(function (e) { UI.toast("O modelo subiu, mas as fichas dos equipamentos não: " + e.message + ". Use Etiquetas com QR, Publicar de novo.", "erro"); return false; });
  };

  G._atvQrBotao = function (obra) { return motivoSemPoder(obra.id) ? "" : '<button type="button" class="btn" data-gacao="atv-etiquetas">Etiquetas com QR</button>'; };
  G.registrarAcoes("obras", { "atv-etiquetas": function () { var t = G._atvTela; if (t && t.obraId) abrir(t.obraId); } });
  G._atvQr = { abrir: abrir, montar: montar };
})(typeof window !== "undefined" ? window : this);
