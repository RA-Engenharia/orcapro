/* =====================================================================
 * ativosbim.js — AS FICHAS DE EQUIPAMENTO DENTRO DO BIM.
 *
 * Painel "Equipamentos" na gaveta do 3D: a peça clicada abre a ficha dela (ou
 * cria, ou liga a uma que já existe), a garantia pinta o modelo e "Criar do
 * modelo" faz as fichas em lote. Motor: js/ativos.js. Ficha e travas de
 * gravação: js/ativosui.js (G._atv). Atrás de `?previa=ativos`.
 *
 * ⚠ LIGAR É SEMPRE POR ESCOLHA: peça clicada + ficha escolhida. Nada casa por
 *   nome, posição ou tipo, nem depois de trocar a versão do arquivo.
 * ⚠ A COR DA CENA TEM UM DONO SÓ (`S._pintura`): pintar aqui desliga o 4D e o
 *   avanço, e diz que desligou; sair do painel tira a nossa cor.
 * ===================================================================== */
(function (global) {
  "use strict";
  if (typeof global.Gestao === "undefined") return;
  var G = global.Gestao;
  var DONO = "ativos";

  function M() { return global.Ativos; }
  function A() { return G._atv; }
  function esc(s) { return Util.esc(s == null ? "" : String(s)); }
  function eid() { return Auth.empresaId(); }
  function el(id) { return document.getElementById(id); }
  function ligado() { return !!(G._atvLigado && G._atvLigado() && A()); }
  function obra() { var id = G._bimSel; if (!id) return null; try { return Store.obter(eid(), "obras", id) || null; } catch (e) { return null; } }
  function daObra(crua) { var id = G._bimSel; return !id ? [] : (crua ? A().todas() : A().fichas()).filter(function (r) { return r.obraId === id; }); }
  function elementos() { try { return (global.BIM && BIM.elementos) || []; } catch (e) { return []; } }
  function doUid(uid) { var l = elementos(); for (var i = 0; i < l.length; i++) if (l[i].uid === uid) return l[i]; return null; }
  /* `tipos` = cache do catálogo numa varredura (uma consulta por família e tipo, não por peça) */
  function tipoDaFamilia(f, tipos) {
    var k = f.famId + "|" + f.tipoId; if (tipos && k in tipos) return tipos[k];
    var d = null, t = null;
    [global.FamiliasRA, global.FamiliaUI].forEach(function (R) { if (!d) try { d = (R && R.obter && R.obter(f.famId, true)) || null; } catch (e) {} });
    ((d && d.tipos) || []).forEach(function (x) { if (x.id === f.tipoId) t = x; });
    if (tipos) tipos[k] = t; return t;
  }
  function adaptar(e, tipos) {
    if (e.mid === "edit" || (e.familia && typeof e.familia === "object")) {
      var n = M().nativa(e, e.familia && e.familia.famId ? tipoDaFamilia(e.familia, tipos) : null);
      n.uid = e.uid; n.chave = e.chave || ""; n.instavel = !!e.chaveInstavel; n.tipo = e.tipo || ""; n.pavimento = e.pavimento || ""; n.ambiente = e.ambiente || ""; return n;
    }
    return { uid: e.uid, chave: e.chave || "", instavel: !!e.chaveInstavel, tipo: e.tipo || "", nome: e.nomeIfc || e.nome || "", familia: e.familia || "", tipoNome: "", pavimento: e.pavimento || "", ambiente: e.ambiente || "" };
  }
  function peca(uid) {
    var e = uid ? doUid(uid) : null; if (!e) return null;
    var p = adaptar(e), grupos = [];
    try { grupos = BIM.propriedades(uid) || []; } catch (x) {}
    return M().daPeca(p, grupos);
  }
  function fichaDaPeca(chave) { if (!chave) return null; return daObra(true).filter(function (r) { return M().ehAtiva(r) && r.chaves && r.chaves.indexOf(chave) >= 0; })[0] || null; }
  function painelAberto() { var d = el("bim-drawer"), p = el("bim-ativos"); return !!(d && p && d.style.display !== "none" && p.style.display !== "none"); }
  function gravar(r) {
    if (Store.salvar(eid(), A().ENT, r)) return true;
    UI.toast("Não consegui gravar: o armazenamento do navegador recusou. Nada mudou.", "erro"); return false;
  }

  /* ------------------------------------------------------------ a peça clicada */
  function fichaDaSelecao(uid) {
    if (!G._bimSel) { UI.toast("Escolha a obra no alto da tela: a ficha é de uma obra.", "erro"); return; }
    var p = peca(uid); if (!p) { UI.toast("Selecione uma peça no modelo.", "erro"); return; }
    var opc = { aoSalvar: function () { depois(); } }, r = fichaDaPeca(p.chave);
    if (r) { A().abrir(r.id, opc); return; }
    var c = M().categoriaDaPeca(p), nova = { obraId: G._bimSel, nome: p.nomeFicha, categoria: c ? c.id : "outros", pavimento: p.pavimento, ambiente: p.ambiente, marca: p.marca, modelo: p.modelo, serie: p.serie, chaves: [] };
    if (p.chave && !p.instavel) nova.chaves = [p.chave]; else UI.toast(M().SEM_IDENTIDADE, "erro");
    A().nova(nova, opc);
  }
  function depois() { if (G._atvPintado) pintar(true); render(); try { if (G._bimSelecao && global.BimShell) BimShell.pintarProps(G._bimPropsPeca(G._bimSelecao)); } catch (e) {} }

  /* `trocar` = a peça que sumiu nesta versão e que a peça clicada substitui */
  function ligar(id, uid, trocar) {
    var p = peca(uid), r = A().achar(id); if (!p || !r) { UI.toast(p ? "Ficha não encontrada." : "Selecione no 3D a peça que é este equipamento.", "erro"); return; }
    if (A().barrado([r.obraId])) return;
    if (trocar) { var d = M().desligar(r, trocar); if (!d.ok) { UI.toast(d.motivo, "erro"); return; } r = d.reg; }
    var x = M().ligar(r, p.chave, daObra(true)); if (!x.ok) { UI.toast(x.motivo, "erro"); return; }
    if (gravar(M().normalizar(M().evento(x.reg, trocar ? "ligada de novo" : "ligada ao modelo", A().quem(), p.nome || p.tipo, Util.agoraISO())))) { UI.toast("“" + r.nome + "” ligada a esta peça.", "ok"); depois(); }
  }
  function soltar(id, chave) {
    var r = A().achar(id); if (!r || A().barrado([r.obraId])) return;
    var x = M().desligar(r, chave); if (!x.ok) { UI.toast(x.motivo, "erro"); return; }
    if (gravar(M().normalizar(M().evento(x.reg, "desligada do modelo", A().quem(), "", Util.agoraISO())))) { UI.toast("Peça desligada. A ficha continua na lista.", "ok"); depois(); }
  }
  /* peça da ficha que não existe no modelo ABERTO. ⚠ modelo que não está aberto não prova nada */
  function cena() {
    var abertos = {}, vivas = {};
    try { (BIM.modelos || []).forEach(function (mo) { if (mo.modeloId) abertos[mo.modeloId] = 1; }); } catch (e) {}
    elementos().forEach(function (e) { if (e.chave) vivas[e.chave] = 1; abertos[String(e.chave || "").split("::")[0]] = 1; });
    return { abertos: abertos, vivas: vivas };
  }
  /* `c` = cena(), montada UMA vez por desenho: por ficha, cada clique varreria o modelo inteiro N vezes */
  function sumidas(r, c) {
    c = c || cena();
    return (r.chaves || []).filter(function (k) { return c.abertos[String(k).split("::")[0]] && !c.vivas[k]; });
  }

  /* ------------------------------------------------------------ a cor da garantia */
  /* boiler, quadro e split ficam DENTRO da casa: com a parede opaca a cor não aparece. O que tem ficha fica
     sólido e o resto translúcido. ⚠ escolher uma peça limpa o raio-X do BIM: ele volta aqui, menos quando a
     escolhida não tem ficha (aí a pessoa está olhando justamente para a parede). */
  var raio = false;
  function tirarRaio() { if (!raio) return; raio = false; try { BIM.limparRaioX(); } catch (e) {} }
  function raioX() {
    if (!G._atvPintado) return;
    var mapa = M().pintura(daObra(), obra(), M().hojeLocal()).mapa, s = G._bimSelecao ? peca(G._bimSelecao.uid) : null;
    if (s && !mapa[s.chave]) return;
    try { raio = BIM.raioXChaves(Object.keys(mapa), false, true) > 0; } catch (e) {}
  }
  /* duas leituras da mesma cena: a garantia e a manutenção. A cor quer dizer a mesma coisa nas duas:
     vermelho passou do prazo, amarelo está chegando, verde em dia. Sem plano fica fora da pintura. */
  var COR_MAN = { atrasada: "vencida", proxima: "vencendo", pendente: "pendente", emdia: "vigente" };
  function porManutencao() { return G._atvModo === "man" && !!G._manPorFicha; }
  function pinturaMan(l) {
    var pior = G._manPorFicha(l), out = { mapa: {}, contagem: { atrasada: 0, proxima: 0, pendente: 0, emdia: 0 }, semPlano: 0, semLugar: 0, pior: pior };
    l.filter(M().ehAtiva).forEach(function (r) {
      if (!(r.chaves || []).length) out.semLugar++;
      var x = Object.prototype.hasOwnProperty.call(pior, r.id) ? pior[r.id].x : null; if (!x) { out.semPlano++; return; }
      out.contagem[x.estado]++; r.chaves.forEach(function (c) { out.mapa[c] = M().ESTADOS[COR_MAN[x.estado]].cor; });
    });
    return out;
  }
  function pintar(quieto) {
    var man = porManutencao(), p = man ? pinturaMan(daObra()) : M().pintura(daObra(), obra(), M().hojeLocal()), saiu = [];
    try { if (G._b4Estado && G._b4Estado().ativo) { G._b4Encerrar(); saiu.push("a simulação 4D"); } } catch (e) {}
    if (G._bimTarSim) {
      if (G._bimTarTimer) { clearInterval(G._bimTarTimer); G._bimTarTimer = null; }
      G._bimTarPend = null; G._bimTarSim = null; G._bimTarData = null; saiu.push("o Cronograma 4D");
      try { BIM.limpar4DTarefas(); } catch (e1) {}
    }
    if (G._bimOrcPintado) { G._bimOrcDespintar(true); saiu.push("a cor do avanço"); }
    tirarRaio();
    var n = 0; try { n = BIM.pintarChaves(p.mapa, DONO); } catch (e2) {}
    G._atvPintado = n > 0; raioX();
    if (!n) { if (!quieto) UI.toast(Object.keys(p.mapa).length ? "As peças destas fichas não estão no modelo aberto." : man ? "Nenhum equipamento com plano de manutenção está ligado a uma peça do modelo." : "Nenhuma ficha desta obra está ligada a uma peça do modelo.", "erro"); }
    else if (!quieto || saiu.length) UI.toast((man ? "Modelo pintado pela manutenção." : "Modelo pintado pela garantia.") + (saiu.length ? " Desliguei " + saiu.join(" e ") + ": a cor da cena é a mesma." : ""), "ok");
    render();
  }
  function despintar() {
    tirarRaio(); if (!G._atvPintado) return; G._atvPintado = false;
    try { if (BIM.donoDaPintura && BIM.donoDaPintura() === DONO) BIM.limparPintura(); } catch (e) {}
  }
  G._atvDespintar = despintar;

  /* ------------------------------------------------------------ o painel */
  function hexa(n) { return "#" + ("000000" + Number(n).toString(16)).slice(-6); }
  /* o que pede providência primeiro; dentro do mesmo estado, por nome */
  function emOrdem(l, o, hoje) {
    var peso = { vencida: 0, vencendo: 1, pendente: 2, vigente: 3 };
    return l.map(function (r) { var g = M().garantia(r, o, hoje); return { r: r, p: peso[g.estado], ate: g.ate }; }).sort(function (a, b) { return a.p - b.p || (a.ate < b.ate ? -1 : a.ate > b.ate ? 1 : 0) || String(a.r.nome).localeCompare(String(b.r.nome), "pt-BR", { numeric: true }); }).map(function (x) { return x.r; });
  }
  function minuscula(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  /* a agenda já vem por urgência; sem plano vai para o fim, por nome */
  function emOrdemMan(l, pior) {
    var pos = {}; Object.keys(pior).forEach(function (id, i) { pos[id] = i; });
    return l.slice().sort(function (a, b) { var x = pos[a.id], y = pos[b.id]; return (x === undefined ? 1e9 : x) - (y === undefined ? 1e9 : y) || String(a.nome).localeCompare(String(b.nome), "pt-BR", { numeric: true }); });
  }
  function render() {
    var box = el("bim-ativos-corpo"); if (!box || !ligado()) return;
    var m = M(), o = obra(), h = "";
    if (G._atvPintado && BIM.donoDaPintura && BIM.donoDaPintura() !== DONO) { G._atvPintado = false; tirarRaio(); }   /* outro painel repintou */
    if (!o) { box.innerHTML = '<p class="muted">Escolha a obra no alto da tela para ver os equipamentos dela.</p>'; return; }
    var l = daObra().filter(m.ehAtiva), hoje = m.hojeLocal(), man = porManutencao(), p = man ? pinturaMan(l) : m.pintura(l, o, hoje), s = G._bimSelecao ? peca(G._bimSelecao.uid) : null, r = s ? fichaDaPeca(s.chave) : null;
    h += '<div class="atv-p-sel"><b>' + (s ? esc(s.nomeFicha || s.tipo) : "Nenhuma peça selecionada") + "</b>";
    if (!s) h += '<p class="muted">Clique em uma peça do modelo para abrir ou criar a ficha dela.</p>';
    else if (r) h += "<p>Ficha: " + esc(r.nome) + '</p><div class="atv-bts"><button class="btn sm primary" data-a="ficha">Abrir a ficha</button><button class="btn sm ghost" data-a="soltar">Desligar da peça</button></div>';
    else if (!s.chave || s.instavel) h += '<p class="atv-av">' + esc(m.SEM_IDENTIDADE) + '</p><div class="atv-bts"><button class="btn sm" data-a="ficha">Criar ficha sem lugar no 3D</button></div>';
    else h += '<div class="atv-bts"><button class="btn sm primary" data-a="ficha">Criar a ficha desta peça</button></div>' +
      (l.length ? '<div class="field" style="margin-top:8px"><label for="atv-p-ligar">Ou ligar a uma ficha que já existe</label><select id="atv-p-ligar"><option value="">— escolha —</option>' + l.map(function (x) { return '<option value="' + esc(x.id) + '">' + esc(x.nome + (x.serie ? " · " + x.serie : "")) + "</option>"; }).join("") + "</select></div>" : "");
    h += '</div><div class="atv-bts"><button class="btn sm' + (l.length ? "" : " primary") + '" data-a="lote">Criar do modelo</button>' +
      (l.length ? '<button class="btn sm' + (G._atvPintado ? "" : " primary") + '" data-a="cor" aria-pressed="' + !!G._atvPintado + '">' + (G._atvPintado ? "Tirar as cores" : man ? "Ver a manutenção no modelo" : "Ver a garantia no modelo") + "</button>" : "") + '<button class="btn sm" data-a="lista">Lista completa</button></div>';
    if (l.length) {
      if (G._manPorFicha) h += '<div class="atv-p-modo" role="group" aria-label="O que as cores mostram"><button data-a="modo" data-m="" aria-pressed="' + !man + '">Garantia</button><button data-a="modo" data-m="man" aria-pressed="' + man + '">Manutenção</button></div>';
      h += '<ul class="atv-p-leg">' + (man ? ["atrasada", "proxima", "pendente", "emdia"] : ["vencida", "vencendo", "pendente", "vigente"]).map(function (e) {
        return "<li>" + '<i style="background:' + hexa(m.ESTADOS[man ? COR_MAN[e] : e].cor) + '"></i>' + (man ? global.Manutencao : m).ESTADOS[e].rotulo + ": <b>" + p.contagem[e] + "</b></li>"; }).join("") + (man && p.semPlano ? "<li>Sem plano: <b>" + p.semPlano + "</b></li>" : "") + "</ul>";
      if (p.semLugar) h += '<p class="muted">' + p.semLugar + " sem lugar no 3D. Selecione a peça e ligue a ficha.</p>";
      var ce = cena();
      h += '<ul class="atv-p-lista">' + (man ? emOrdemMan(l, p.pior) : emOrdem(l, o, hoje)).map(function (x) {
        var g = m.garantia(x, o, hoje), some = sumidas(x, ce), li = man && Object.prototype.hasOwnProperty.call(p.pior, x.id) ? p.pior[x.id] : null;
        var cor = man ? (li ? hexa(m.ESTADOS[COR_MAN[li.x.estado]].cor) : "transparent") : hexa(m.ESTADOS[g.estado].cor), txt = man ? (li ? li.plano.titulo + ": " + minuscula(global.Manutencao.texto(li.x)) : "Sem plano de manutenção") : m.textoGarantia(g);
        return '<li data-id="' + esc(x.id) + '"><i class="atv-p-cor" style="background:' + cor + '" aria-hidden="true"></i><div class="atv-p-tx"><b>' + esc(x.nome) + '</b><div class="muted">' + esc(txt) + "</div>" +
          (some.length ? '<div class="atv-av">' + (some.length === 1 ? "A peça não existe" : some.length + " peças não existem") + " com a mesma identidade nesta versão. Isso não quer dizer que saiu da obra.</div>" : "") + '</div><div class="atv-bts">' +
          (some.length ? '<button class="btn sm" data-a="religar"' + (s && !r && s.chave && !s.instavel ? "" : ' disabled title="Selecione no 3D a peça que é este equipamento"') + ">Ligar à peça selecionada</button>" : "") +
          (x.chaves.length > some.length ? '<button class="btn sm ghost" data-a="ver">Ver no 3D</button>' : "") + '<button class="btn sm ghost" data-a="abrir">Ficha</button></div></li>';
      }).join("") + "</ul>";
    } else h += '<p class="muted">Nenhum equipamento registrado nesta obra.</p>';
    box.innerHTML = h;
    box.onclick = function (e) {
      var b = e.target.closest ? e.target.closest("[data-a]") : null; if (!b || b.disabled) return;
      var a = b.getAttribute("data-a"), li = b.closest("li"), id = li && li.getAttribute("data-id"), uid = G._bimSelecao && G._bimSelecao.uid;
      if (a === "ficha") fichaDaSelecao(uid);
      else if (a === "soltar") soltar(r.id, s.chave);
      else if (a === "lote") lote();
      else if (a === "cor") { if (G._atvPintado) { despintar(); render(); } else { pintar(); if (G._atvPintado) { try { BIM.enquadrarCasa(); } catch (e2) {} } } }
      else if (a === "modo") { G._atvModo = b.getAttribute("data-m"); if (G._atvPintado) pintar(true); else render(); var nb = box.querySelector('[data-a="modo"][data-m="' + G._atvModo + '"]'); if (nb) nb.focus(); }
      else if (a === "lista") { if (!Auth.podeModulo("obras")) UI.toast("A lista completa é de quem tem o módulo Obras.", "erro"); else G.abrirAtivos(o.id); }
      else if (a === "abrir") A().abrir(id, { aoSalvar: depois });
      else if (a === "ver") mostrar(id);
      else if (a === "religar") { var f = A().achar(id), so = f && sumidas(f); if (so && so.length) ligar(id, uid, so[0]); }
    };
    var sl = el("atv-p-ligar"); if (sl) sl.onchange = function () { if (sl.value) ligar(sl.value, G._bimSelecao.uid); };
  }
  function mostrar(id) {
    var r = A().achar(id); if (!r) return;
    var uids = elementos().filter(function (e) { return e.chave && r.chaves.indexOf(e.chave) >= 0; }).map(function (e) { return e.uid; });
    if (!uids.length) { UI.toast("A peça desta ficha não está no modelo aberto.", "erro"); return; }
    try { BIM.selecionar(uids); BIM.enquadrarUids(uids); } catch (e) {}
    raioX();
  }

  /* ------------------------------------------------------------ criar do modelo */
  function lote() {
    var o = obra(); if (!o) { UI.toast("Escolha a obra no alto da tela.", "erro"); return; }
    var els = elementos(); if (!els.length) { UI.toast("Abra o modelo da obra primeiro.", "erro"); return; }
    var m = M(), tipos = {}, c = m.candidatos(els.map(function (e) { return adaptar(e, tipos); }), daObra(true)), gs = c.grupos, fora = [];
    if (c.fora.semIdentidade) fora.push(c.fora.semIdentidade + (c.fora.semIdentidade === 1 ? " peça ficou de fora porque veio" : " peças ficaram de fora porque vieram") + " sem identidade no IFC.");
    if (c.fora.jaTemFicha) fora.push(c.fora.jaTemFicha + (c.fora.jaTemFicha === 1 ? " peça já tem ficha." : " peças já têm ficha."));
    if (!gs.length) {
      UI.modal("Criar fichas do modelo", "<p>Não encontrei equipamento novo neste modelo. Procuro bombas, reservatórios, climatização, quadros, louças, registros, luminárias, esquadrias e cobertura.</p>" + (fora.length ? "<p>" + esc(fora.join(" ")) + "</p>" : "") +
        "<p>Para registrar outra peça, selecione-a no 3D e crie a ficha dela.</p>", [{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
      return;
    }
    gs.forEach(function (g) { g.modo = "uma-por-peca"; });
    UI.modal("Criar fichas do modelo", "<p>Marque o que merece ficha em <b>" + esc(o.nome) + '</b>. O que não reconheci com certeza vem desmarcado. Marca e modelo vêm do projeto: confira com o que foi instalado.</p><table class="tbl atv-lote"><thead><tr><th><span class="atv-sr">Criar</span></th><th>Equipamento</th><th>Peças</th><th>Fichas</th></tr></thead><tbody>' +
      gs.map(function (g, i) {
        return '<tr><td><input type="checkbox" id="atv-l-' + i + '" data-g="' + i + '"' + (g.marcado ? " checked" : "") + '></td><td><label for="atv-l-' + i + '"><b>' + esc(g.nome) + '</b></label><div class="muted">' + esc(m.rotulo(m.CATEGORIAS, g.categoria)) + (g.tipoNome ? " · " + esc(g.tipoNome) : "") + (g.certeza ? "" : g.semNome ? " · confira se é equipamento" : " · reconhecido pelo nome") + "</div></td><td>" + g.pecas.length + "</td><td>" +
          (g.pecas.length > 1 ? '<select data-m="' + i + '" aria-label="Fichas de ' + esc(g.nome) + '"><option value="uma-por-peca">Uma por peça</option><option value="uma-por-grupo">Uma para o grupo</option></select>' : "Uma") + "</td></tr>";
      }).join("") + '</tbody></table><p id="atv-l-res" role="status"></p>' + (fora.length ? '<p class="muted">' + esc(fora.join(" ")) + "</p>" : ""), [
      { texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
      { texto: "Criar fichas", classe: "primary", onClick: function () {
        if (A().barrado([o.id])) return;
        /* só das marcadas: ler as propriedades do modelo inteiro travaria a tela */
        var lidos = gs.filter(function (g) { return g.marcado; }); lidos.forEach(function (g) { g.pecas = g.pecas.map(function (p) { var pr = []; try { pr = BIM.propriedades(p.uid) || []; } catch (e) {} return m.daPeca(p, pr); }); });
        var novas = m.emLote(lidos, "uma-por-peca", { obraId: o.id, obraNome: o.nome, por: A().quem(), em: Util.agoraISO(), novoId: function () { return Util.uid("bia"); }, fichas: daObra(true) });
        if (!novas.length) { UI.toast("Marque ao menos um equipamento.", "erro"); return; }
        if (Store.salvarVarios(eid(), A().ENT, novas) !== novas.length) { UI.toast("O navegador recusou a gravação (armazenamento cheio ou bloqueado). Nenhuma ficha foi criada.", "erro"); return; }
        UI.fecharModal(); UI.toast(novas.length === 1 ? "1 ficha criada." : novas.length + " fichas criadas.", "ok"); depois();
      } }]);
    var bg = el("modal-bg");
    function contar() {
      var n = 0; gs.forEach(function (g) { if (g.marcado) n += g.modo === "uma-por-grupo" ? 1 : g.pecas.length; });
      el("atv-l-res").innerHTML = n ? "Vou criar <b>" + n + "</b> ficha" + (n === 1 ? "" : "s") + "." : "Nenhum equipamento marcado.";
    }
    bg.addEventListener("change", function (e) {
      var g = e.target.getAttribute("data-g"), k = e.target.getAttribute("data-m");
      if (g !== null) gs[+g].marcado = e.target.checked; if (k !== null) gs[+k].modo = e.target.value;
      contar();
    });
    contar();
  }

  /* ------------------------------------------------------------ encaixes no js/gestao.js */
  G._atvPainel = function () { if (!ligado()) return; G._bimAbrirPainel("ativos"); render(); };
  G._atvAoEscolher = function () { if (!ligado()) return; raioX(); if (painelAberto()) render(); };
  G._atvAoCarregar = function () { if (!ligado()) return; if (G._atvPintado) pintar(true); else if (painelAberto()) render(); };
  G._atvAcervo = function () { return ligado() ? daObra().filter(M().ehAtiva) : []; };
  /* celular e modo foco: o balão da peça é o que há na tela */
  G._atvBalao = function (box, info) {
    if (!ligado() || !info) return;
    var e = doUid(info.uid), b = document.createElement("button"); b.className = "btn sm"; b.style.marginTop = "6px";
    b.textContent = e && fichaDaPeca(e.chave) ? "Ficha do equipamento" : "Criar ficha do equipamento";
    b.onclick = function () { fichaDaSelecao(info.uid); }; box.appendChild(b);
  };
  function manDaFicha(r) {
    var p = G._manPorFicha ? G._manPorFicha([r]) : {}, l = p[r.id];
    return l ? [{ id: "atv-man-p", rotulo: "Manutenção", leitura: true, valor: l.plano.titulo + ": " + minuscula(global.Manutencao.texto(l.x)) }] : [];
  }
  /* Propriedades: uma seção a mais, qualquer que seja a tela que respondeu pela peça */
  var propsAntes = G._bimPropsPeca;
  if (propsAntes) G._bimPropsPeca = function (info) {
    var p = propsAntes.apply(this, arguments);
    if (!p || !p.secoes || !ligado() || !info) return p;
    try {
      var e = doUid(info.uid), r = e && fichaDaPeca(e.chave), g = r && M().garantia(r, obra(), M().hojeLocal());
      p.secoes = p.secoes.concat([{ nome: "Equipamento", params: (r ? [{ id: "atv-nome-p", rotulo: "Nome", leitura: true, valor: r.nome }, { id: "atv-gar-p", rotulo: "Garantia", leitura: true, valor: M().textoGarantia(g) }].concat(manDaFicha(r)) : [])
        .concat([{ id: "atv-ficha-p", rotulo: "Ficha", tipo: "botao", rotuloBotao: r ? "Abrir ficha" : "Criar ficha", fn: function () { fichaDaSelecao(info.uid); } }]) }]);
    } catch (x) {}
    return p;
  };
})(typeof window !== "undefined" ? window : this);
