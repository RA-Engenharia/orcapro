/* =====================================================================
 * familiaui.js — BIBLIOTECA e EDITOR DE FAMÍLIA do BIM (07/10/2026)
 *
 * A tela das famílias paramétricas (motor: js/familia.js; arquivo: .opfam
 * de js/opformato.js). Mora na janela da direita do BIM ("Famílias").
 *   • Biblioteca: famílias RA (só leitura — duplicar para mudar), as minhas
 *     e as importadas; escolher o tipo e COLOCAR no modelo; exportar .opfam.
 *   • Editor: identidade, parâmetros (tipo/instância, valor ou fórmula),
 *     tipos, geometria (caixa, cilindro, extrusão), vão (porta/janela),
 *     quantitativo — validação e pré-visualização 3D AO VIVO.
 * Quem guarda é a casca (ctx.listar/salvar/excluir → Store "bim_familias",
 * a família vai em TEXTO num campo só: a nuvem recusa lista dentro de lista).
 * ===================================================================== */
(function (global) {
  "use strict";

  function F() { return global.Familia; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function toast(t, k) { try { if (global.UI && UI.toast) UI.toast(t, k || "info"); } catch (e) {} }
  function opt(obj, sel) { return Object.keys(obj).map(function (k) { return '<option value="' + esc(k) + '"' + (k === sel ? " selected" : "") + ">" + esc(obj[k]) + "</option>"; }).join(""); }
  function baixar(nome, texto, mime) {
    try {
      var blob = new Blob([texto], { type: mime || "application/json" }), url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      return true;
    } catch (e) { toast("Não consegui gerar o arquivo: " + e.message, "erro"); return false; }
  }

  var ATALHOS = [["acs", "Só acessíveis", /^acs-/], ["inc", "Só incêndio", /^inc-/]];
  var FamiliaUI = {
    _ctx: null, _el: null, _modo: "biblioteca", _edit: null, _busca: "", _tiposSel: {},

    configurar: function (ctx) { this._ctx = ctx || {}; this._ixTarefa = null; },
    /* biblioteca inteira: RA + guardadas (as guardadas com o mesmo id ganham) */
    /* `opts.registro`: a biblioteca-REGISTRO, com as famílias SUBSTITUÍDAS (`oculta`, alias do projeto antigo) — é o que o visor precisa para
       desenhar e migrar; sem ela é a lista do MENU (as ocultas não aparecem). */
    biblioteca: function (opts) {
      var mapa = {}, out = [];
      (global.FamiliasRA ? FamiliasRA.lista() : []).forEach(function (f) { f._origem = "ra"; mapa[f.id] = f; });
      /* F1: as famílias ORÇÁVEIS (cada tipo = uma composição SINAPI real, js/familiasorc.js) — da RA, só leitura */
      (global.FamiliasOrc ? FamiliasOrc.lista() : []).forEach(function (f) { f._origem = "ra"; mapa[f.id] = f; });
      /* TELHADO sanduíche paramétrico (js/familiastelhado.js): telha + estrutura + travamento X + forro + rufo + calha */
      (global.FamiliasTelhado ? FamiliasTelhado.lista() : []).forEach(function (f) { f._origem = "ra"; mapa[f.id] = f; });
      /* CARPINTARIA & MARCENARIA (js/marcenaria.js): os módulos em chapa e a carpintaria — só com o modelador e a disciplina ligados */
      (global.FamiliasMarcenaria ? FamiliasMarcenaria.lista() : []).forEach(function (f) { f._origem = "ra"; mapa[f.id] = f; });
      /* HIDROSSANITÁRIO/CLIMATIZAÇÃO (J4/J11): só com a prévia ?previa=hidro; o grupo "hidro" baixa sob demanda e a biblioteca se refaz quando chega */
      var comHidro = !!(global.BimPrevia && BimPrevia.hidro && BimPrevia.hidro()), selfF = this;
      /* MIGRACAO DE FAMILIAS (js/famhidmigra.js): o projeto que usa uma familia migrada (ou antiga) PRECISA das destino no REGISTRO do visor mesmo com a previa do hidro
         desligada — senao a peca ja migrada some. So as da tabela de migracao entram (e so no registro; o MENU segue como a previa manda). */
      var regHid = !!(!comHidro && opts && opts.registro && global.FamHidMigra && FamHidMigra.precisaHidro);
      if ((comHidro || regHid) && !global.HidFamilias && global.Carregar && Carregar.temGrupo && Carregar.temGrupo("hidro") && !this._hidroPedido) {
        this._hidroPedido = true;
        Carregar.grupo("hidro").then(function () { try { selfF._sincronizarVisor(); if (selfF._el && selfF._modo === "biblioteca") selfF.render(); } catch (e) {} }, function () { selfF._hidroPedido = false; });
      }
      /* HIDROSSANITÁRIO (js/hidfamilias.js): as famílias hid-* */
      try { if (comHidro && global.HidFamilias) HidFamilias.todas().forEach(function (f) { f._origem = "ra"; mapa[f.id] = f; }); } catch (eH) {}
      try {
        if (regHid && global.HidFamilias) {
          var alvosM = {}; FamHidMigra.alvos().forEach(function (k) { alvosM[k] = 1; }); Object.keys(FamHidMigra.tabela()).forEach(function (k) { alvosM[k] = 1; });
          HidFamilias.todas().forEach(function (f) { if (alvosM[f.id]) { f._origem = "ra"; mapa[f.id] = f; } });
        }
      } catch (eHm) {}
      /* CLIMATIZAÇÃO (js/climfamilias.js, C1b): as famílias ra-clim-* geradas do catálogo, só com o modelador ligado */
      try { if (comHidro && global.ClimFamilias) ClimFamilias.todas().forEach(function (f) { f._origem = "ra"; mapa[f.id] = f; }); } catch (eC) {}
      /* TRATAMENTO (js/hidtanques.js): tanques, sumidouro e vala, só com o modelador ligado */
      try { if (comHidro && global.HidTanques) HidTanques.familias().forEach(function (f) { f._origem = "ra"; mapa[f.id] = f; }); } catch (eT) {}
      /* PISCINA (js/hidpiscinafam.js): equipamentos e dispositivos de piscina com a medida do catálogo, só com o modelador ligado */
      try { if (comHidro && global.HidPiscinaFam) HidPiscinaFam.todas().forEach(function (f) { f._origem = "ra"; mapa[f.id] = f; }); } catch (eP) {}
      var minhas = []; try { minhas = (this._ctx && this._ctx.listar) ? this._ctx.listar() : []; } catch (e) { minhas = []; }
      minhas.forEach(function (f) { if (f && f.id) mapa[f.id] = (mapa[f.id] && mapa[f.id]._origem === "ra" && !f._escopo) ? selfF._completarGuardada(f, mapa[f.id]) : f; });
      Object.keys(mapa).forEach(function (k) { if (!mapa[k].oculta || (opts && opts.registro)) out.push(mapa[k]); });
      out.sort(function (a, b) { return String(a.categoria).localeCompare(String(b.categoria)) || String(a.nome).localeCompare(String(b.nome)); });
      return out;
    },
    /* FLUIDEZ (17/10/2026): obter() é chamado dezenas de vezes por clique (a paleta de Propriedades pergunta a família,
       a categoria e o nome de cada peça do modelo) e cada chamada montava a biblioteca INTEIRA (cópia profunda das listas
       RA, orçáveis, marcenaria, hidro e a leitura das guardadas) — ~270 ms por clique no modelo médio. O índice vale até
       o fim da tarefa atual (a próxima tarefa refaz) e cai ao guardar, excluir ou reconfigurar. Só leitura: quem edita
       copia (editar() faz JSON.parse(JSON.stringify(f))). */
    obter: function (id) {
      var ix = this._ixTarefa;
      if (!ix) {
        ix = {}; var l = this.biblioteca({ registro: true });
        for (var i = 0; i < l.length; i++) if (!Object.prototype.hasOwnProperty.call(ix, l[i].id)) ix[l[i].id] = l[i];
        this._ixTarefa = ix; var self = this;
        try { setTimeout(function () { self._ixTarefa = null; }, 0); } catch (eT) { this._ixTarefa = null; }
      }
      return Object.prototype.hasOwnProperty.call(ix, id) ? ix[id] : null;
    },
    /* FAMÍLIA GUARDADA ANTIGA (16/11/2026, o Rogério: "escolho o modelo da caixa sifonada e a peça não entra"): a cópia guardada da família (ctx.listar) GANHA do catálogo
       com o mesmo id. Projeto salvo antes dos tipos novos (Tigre, -ficha, Amanco 10116…) guarda a família SEM eles. COMPLETA NA LEITURA: devolve uma CÓPIA da guardada com os
       tipos do catálogo que faltam acrescentados — NADA é gravado (sem conflito com a nuvem, o projeto não cresce). Só entra tipo cujas chaves de valor existem entre os
       parâmetros da guardada (família do usuário com o mesmo id e parâmetros renomeados fica como está). A guardada nunca perde nem muda tipo. */
    _completarGuardada: function (g, cat) {
      if (!g || !cat || !g.tipos || !cat.tipos) return g;
      var tem = {}, chaves = {}, chCat = {}; g.tipos.forEach(function (t) { if (t && t.id) tem[t.id] = 1; }); (g.parametros || []).forEach(function (p) { if (p && p.nome) chaves[p.nome] = 1; });
      (cat.parametros || []).forEach(function (p) { if (p && p.nome) chCat[p.nome] = 1; });
      /* 16/11/2026: GENÉRICO para toda família do catálogo. Se a cópia guardada não renomeou parâmetro nenhum (todos os dela existem no
         catálogo), ela é só uma versão ANTIGA do catálogo: acrescenta os parâmetros novos do catálogo (com o padrão do catálogo) e os
         tipos que faltam. Se o usuário renomeou/criou parâmetro, só entram tipos cujas chaves já existem (protege a família editada).
         Tudo na LEITURA (cópia): nada é gravado no projeto. */
      var soAntiga = Object.keys(chaves).every(function (k) { return chCat[k]; });
      var pNovos = soAntiga ? (cat.parametros || []).filter(function (p) { return p && p.nome && !chaves[p.nome]; }) : [];
      var chOk = {}; Object.keys(chaves).forEach(function (k) { chOk[k] = 1; }); pNovos.forEach(function (p) { chOk[p.nome] = 1; });
      var falta = cat.tipos.filter(function (t) { return t && t.id && !tem[t.id] && Object.keys(t.valores || {}).every(function (k) { return chOk[k]; }); });
      /* ⚠ DESENHO E BOCAS DO CATÁLOGO (15/12/2026, print do Rogério: caixa de inspeção "Tigre … medidas da ficha" e o AJ dizia "não tem prolongador"):
         a cópia ANTIGA ganhava os tipos e parâmetros novos, mas os SÓLIDOS e CONECTORES continuavam os de antes — o tipo Tigre aparecia com a
         forma velha e as bocas não desciam com o Prolongador. Cópia que é só versão antiga (soAntiga) passa a usar a forma do catálogo; os tipos
         e os valores dela ficam. Família que o usuário editou (parâmetro renomeado/criado) não entra aqui. */
      var FORMA = ["solidos", "conectores", "quantitativo", "sistemas"], formaVelha = soAntiga && FORMA.some(function (k) { return cat[k] !== undefined && JSON.stringify(g[k]) !== JSON.stringify(cat[k]); });
      /* ⚠ A FÓRMULA QUE ALIMENTA A FORMA VEM JUNTO (30/12/2026, print do Rogério: interruptor de 2 e 3 módulos com a placa DEITADA sobre a caixa 4×2 em pé, "às vezes").
         A 1.2.654 pôs a placa em pé mudando a FÓRMULA de Placa_L/Placa_A; a cópia guardada antes recebia os sólidos novos e continuava com a fórmula velha, e só
         quem tinha a cópia via o defeito. Só o parâmetro CALCULADO dos dois lados: valor digitado e valor de tipo da guardada ficam como estão. */
      var fCat = {}; (cat.parametros || []).forEach(function (p) { if (p && p.nome && p.formula) fCat[p.nome] = p; });
      var fVelha = soAntiga && (g.parametros || []).some(function (p) { return p && p.formula && fCat[p.nome] && fCat[p.nome].formula !== p.formula; });
      /* o tipo que a guardada já tinha recebe o valor DELE no parâmetro que não preenchia: só com o padrão, o quadro de 12 módulos por fileira virava de 6, a tomada de 20 A
         saía com o furo da de 10 A e o interruptor paralelo com a tecla do simples. Valor guardado não muda, e padrão que o usuário editou também não */
      var pOk = {}, tCat = {}, vFalta = []; pNovos.forEach(function (p) { pOk[p.nome] = 1; }); cat.tipos.forEach(function (t) { if (t && t.id) tCat[t.id] = t.valores || {}; });
      if (soAntiga) (g.parametros || []).forEach(function (p) { if (p && p.nome && !p.formula) (cat.parametros || []).forEach(function (q) { if (q && q.nome === p.nome && JSON.stringify(q.valor) === JSON.stringify(p.valor)) pOk[p.nome] = 1; }); });
      g.tipos.forEach(function (t, i) { var v = t && t.id && tCat[t.id]; if (v) Object.keys(v).forEach(function (k) { if (pOk[k] && !(t.valores && Object.prototype.hasOwnProperty.call(t.valores, k))) vFalta.push([i, k, v[k]]); }); });
      if (!falta.length && !pNovos.length && !formaVelha && !fVelha && !vFalta.length) return g;
      var c = JSON.parse(JSON.stringify(g));
      if (fVelha) c.parametros.forEach(function (p) { var q = p && p.formula && fCat[p.nome]; if (q && q.formula !== p.formula) { p.formula = q.formula; if (q.descricao) p.descricao = q.descricao; } });
      if (formaVelha) FORMA.forEach(function (k) { if (cat[k] !== undefined) c[k] = JSON.parse(JSON.stringify(cat[k])); });
      if (pNovos.length) c.parametros = (c.parametros || []).concat(JSON.parse(JSON.stringify(pNovos)));
      vFalta.forEach(function (x) { var t = c.tipos[x[0]]; t.valores = t.valores || {}; t.valores[x[1]] = x[2]; });
      if (falta.length) c.tipos = c.tipos.concat(JSON.parse(JSON.stringify(falta)));
      return c;
    },
    _esquecerIndice: function () { this._ixTarefa = null; this._esquecerPaleta(); },
    /* a paleta de Propriedades guarda a conta do modelo enquanto o estado é o mesmo (js/bimpropsui.js contextoTela): família gravada, trocada ou excluída muda a conta */
    _esquecerPaleta: function () { try { if (global.BimPropsUI && global.BimPropsUI.esquecerContexto) global.BimPropsUI.esquecerContexto(); } catch (e) {} },
    _sincronizarVisor: function () { this._esquecerPaleta(); try { if (global.BIM && BIM.familiasDefinir) BIM.familiasDefinir(this.biblioteca({ registro: true })); } catch (e) {} },

    montar: function (el) { this._el = el; this.render(); },
    render: function () {
      if (!this._el) return;
      if (this._modo === "editor" && this._edit) this._renderEditor(); else this._renderBiblioteca();
    },

    /* --------------------------------------------------- BIBLIOTECA */
    _renderBiblioteca: function () {
      var self = this, L = this.biblioteca(), b = this._busca.toLowerCase(), cats = (F() && F().CATEGORIAS) || {};
      /* FILTRO POR ORIGEM E POR "ENTRA NO CÁLCULO" (18/10/2026): Todas | OrçaPRO | Escritório + interruptor; selo em cada cartão */
      var HBf = global.HidBiblioteca && global.HidBiblioteca.aplicarFiltro && global.BimPrevia && BimPrevia.hidro && BimPrevia.hidro() ? global.HidBiblioteca : null, memorial = HBf ? HBf.memorialDoProjeto() : false, filtro = HBf ? HBf.lerFiltro(null, memorial) : null, infoF = {}, contF = null;
      if (HBf) {
        this._cssFiltro(HBf);
        var vis0 = [];
        L.forEach(function (f) {
          if (b && (f.nome + " " + (cats[f.categoria] || "")).toLowerCase().indexOf(b) >= 0 || !b) {
            var s = HBf.selos(f, self._tiposSel[f.id] || ((f.tipos || [])[0] || {}).id || "", { nativa: f._origem === "ra" });
            infoF[f.id] = { id: f.id, origemFam: s.origem.id, calculo: s.calculo }; vis0.push(infoF[f.id]);
          }
        });
        contF = HBf.contagens(vis0, filtro);
      }
      var h = '<div class="fe-topo"><button class="btn sm primary" data-fe="nova">+ Nova família</button>' +
        /* FAMIMPORT: com a prévia do modelador, importa também o .rfa (e o .txt do catálogo de tipos) e o .zip com a pasta, vários de uma vez */
        (global.FamiliaImportUI && FamiliaImportUI.ativo() ? '<label class="btn sm" style="position:relative;overflow:hidden" title="Família do OrçaPRO (.opfam), convertida pelo plugin OrçaPRO for Revit (.opfam), do Revit direto (.rfa) ou uma pasta em .zip">Importar família<input type="file" multiple accept=".opfam,.rfa,.txt,.zip,application/json" data-fe="importar" style="position:absolute;inset:0;opacity:0;cursor:pointer"></label>'
          : '<label class="btn sm" style="position:relative;overflow:hidden">Importar .opfam<input type="file" accept=".opfam,application/json" data-fe="importar" style="position:absolute;inset:0;opacity:0;cursor:pointer"></label>') +
        /* BIBLIOTECA DO ESCRITÓRIO (17/10/2026): a PASTA de .opfam que o plugin exporta do Revit do escritório (Tigre, DarivaBIM…).
           Fica na biblioteca DA PESSOA (todas as obras dela) — nunca no produto: uso restrito ao licenciado */
        (global.FamiliaImportUI && FamiliaImportUI.ativo() && global.HidBiblioteca ? '<label class="btn sm" style="position:relative;overflow:hidden" title="A pasta de famílias que o plugin OrçaPRO for Revit exportou do seu Revit (Integração › Exportar Famílias, ou a pasta OrcaPRO-Biblioteca-Escritorio). Uso restrito ao licenciado: as famílias ficam só na sua biblioteca.">Biblioteca do escritório<input type="file" multiple webkitdirectory accept=".opfam" data-fe="escritorio" style="position:absolute;inset:0;opacity:0;cursor:pointer"></label>' : "") +
        '<input class="fe-busca" data-fe="busca" placeholder="Buscar família" value="' + esc(this._busca) + '"></div>' +
        (HBf ? HBf.htmlControles(filtro, contF, memorial) : "") +
        (this._filtroId ? '<p class="fe-ajuda" data-fe-filtro="' + esc(this._filtroRotulo || "") + '">Filtro: <b>' + esc(this._filtroRotulo || "") + '</b> <button class="btn sm ghost" data-fe="limpar-filtro">Mostrar todas as famílias</button></p>' : "") +
        /* SÓ ACESSÍVEIS / SÓ INCÊNDIO (29/12/2026): as peças da NBR 9050 e do Bombeiro num clique; o mesmo filtro por id que a fita da Elétrica usa */
        '<p class="fe-ajuda">' + ATALHOS.map(function (a) { var on = self._filtroRotulo === a[1]; return '<button class="btn sm' + (on ? " primary" : " ghost") + '" data-fe="atalho" data-atalho="' + a[0] + '" aria-pressed="' + on + '">' + a[1] + "</button>"; }).join(" ") + "</p>" +
        '<p class="fe-ajuda">Escolha o tipo e clique <b>Colocar</b>; depois clique no modelo. Porta e janela vão numa parede criada aqui e abrem o vão.</p>';
      var grupos = {}, ocultas = 0;
      L.forEach(function (f) {
        if (self._filtroId && !self._filtroId.test(f.id)) return;   /* eletrica-v2 L6: a fita da Elétrica abre a biblioteca só nas famílias dela (o chip abaixo desliga) */
        if (b && (f.nome + " " + (cats[f.categoria] || "")).toLowerCase().indexOf(b) < 0) return;
        if (HBf && !HBf.aplicarFiltro([infoF[f.id]], filtro).length) { ocultas++; return; }
        (grupos[f.categoria] = grupos[f.categoria] || []).push(f);
      });
      var ks = Object.keys(grupos), RP = global.RetratoPeca, comFoto = !!(RP && RP.vitrine && RP.disponivel()), HGf = comFoto ? global.HidGaleria : null;
      if (!ks.length) h += '<p class="fe-vazio">Nenhuma família encontrada' + (ocultas ? " neste filtro (" + ocultas + " escondida(s): mude a origem ou desligue \"Só as que entram no cálculo\")" : "") + ".</p>";
      ks.forEach(function (c) {
        h += '<div class="fe-grupo"><div class="fe-grupo-t">' + esc(cats[c] || c) + "</div>";
        grupos[c].forEach(function (f) {
          var tSel = self._tiposSel[f.id] || ((f.tipos || [])[0] || {}).id || "";
          var orig = f._origem === "ra" ? "RA" : (f._origem === "importada" ? "Importada" : "Minha");
          /* FAMIMPORT: a família do mercado (js/familiamalha.js) — miniatura, categoria da família e o aviso de geometria pendente */
          var imp = f.geometria === "malha" && f.importada ? f.importada : null, pend = !!(imp && imp.geometriaPendente);
          /* MOBILIÁRIO E PAISAGISMO (js/familiasmob.js): a miniatura é desenhada da própria geometria (pintor em canvas), depois do render (_miniaturas) */
          var mob = !imp && f.geometria === "mob", ft = null;
          /* 24/12/2026: com o 3D aberto, TODA família mostra a peça: a foto do catálogo do fabricante, quando a peça é do hidro e ele a tem, ou o retrato (js/retratopeca.js) */
          try { ft = HGf && HGf.foto ? HGf.foto({ famId: f.id }) : null; } catch (eF) { ft = null; }
          /* FOTO DE CATÁLOGO DAS FAMÍLIAS (27/12/2026, js/famfotos.js): vale com ou sem o 3D. Sem tipo escolhido no cartão é a foto da FAMÍLIA;
             escolhido um tipo que é outro produto, o cartão volta à figura do modelo. 28/12/2026: a FOTO do fabricante ganha da figura do modelo */
          if (ft && ft.famFoto) ft = null;
          var ff = imp ? null : self._fotoCat(f);
          if (ff) ft = null;
          var desc = imp || !global.FamFicha ? f.descricao : FamFicha.descricao(f);
          var foto = !(imp && f.miniatura) && (comFoto || mob || !!ff);
          h += '<div class="fe-card' + (imp || foto ? " fe-card-imp" : "") + (comFoto ? " fe-card-foto" : "") + '" data-fam="' + esc(f.id) + '">' + (foto ? '<div class="fe-mini' + (ft || ff ? " fe-mini-cat" : "") + '"' + (imp ? "" : ' style="cursor:pointer"') + ">" + (ff ? self._imgCat(ff) : '<img alt="" data-fe="mini" ' + (ft ? 'src="' + esc(ft.src) + '"' : 'data-mini="' + esc(f.id) + '"') + ">") + "</div>" : imp ? '<div class="fe-mini">' + (f.miniatura ? '<img alt="" data-fe="mini" src="' + esc(f.miniatura) + '">' : '<span aria-hidden="true">' + esc((imp.categoriaNome || "").slice(0, 1)) + "</span>") + "</div>" : "") +
            '<div class="fe-card-l1"><b>' + esc(f.nome) + '</b><span class="fe-badge fe-b-' + esc(f._origem || "minha") + '">' + orig + "</span>" + (HBf ? HBf.htmlSelos(infoF[f.id]) : "") + (pend ? '<span class="fe-badge fe-b-pendente" title="Veio do .rfa: tipos e parâmetros, sem a forma 3D">Geometria pendente</span>' : "") + "</div>" +
            (imp ? '<div class="fe-card-d">' + esc(imp.categoriaNome || "") + " · " + (f.tipos || []).length + " tipo(s) · " + (f.parametros || []).length + " parâmetro(s)" + (imp.triangulos ? " · " + imp.triangulos + " triângulos" : "") + "</div>" : "") +
            (desc ? '<div class="fe-card-d">' + esc(desc) + "</div>" : "") +
            (global.FamAutoria ? '<div class="fe-card-d fe-card-autor">' + esc(FamAutoria.texto(FamAutoria.de(f))) + "</div>" : "") +
            self._htmlEscritorio(f) +
            '<div class="fe-card-l2"><select data-fe="tipo" aria-label="Tipo">' + (f.tipos || []).map(function (t) { return '<option value="' + esc(t.id) + '"' + (t.id === tSel ? " selected" : "") + ">" + esc(t.nome) + "</option>"; }).join("") + "</select>" +
            '<button class="btn sm primary" data-fe="colocar">Colocar</button>' + (!imp && global.FamFicha ? '<button class="btn sm" data-fe="ficha" title="Foto, descrição, medidas e desenho cotado">Ficha</button>' : "") + '<button class="btn sm" data-fe="editar">' + (f._origem === "ra" ? "Ver / duplicar" : "Editar") + "</button>" +
            '<button class="btn sm" data-fe="exportar" title="Exportar como Família OrçaPRO (.opfam)">.opfam</button>' +
            /* B6 (prévia do modelador): a MESMA família na fonte JSON do pipeline RA do Revit (js/familiarevit.js) */
            (global.FamiliaRevit && global.BimPrevia && BimPrevia.modelador() && !imp ? '<button class="btn sm" data-fe="revit" title="Exportar a fonte JSON da família para o pipeline RA do Revit (.rfa)">Revit</button>' : "") +
            (pend ? '<button class="btn sm" data-fe="converter" title="Como trazer a forma 3D pelo plugin OrçaPRO for Revit">Converter geometria</button>' : "") +
            (imp && global.FamiliaImportUI ? '<button class="btn sm ghost" data-fe="minha" title="Guardar também na sua biblioteca (aparece em todas as suas obras)">Minha biblioteca</button>' : "") +
            (f._origem !== "ra" ? '<button class="btn sm ghost" data-fe="excluir" title="Excluir da biblioteca">Excluir</button>' : "") + "</div></div>";
        });
        h += "</div>";
      });
      this._el.innerHTML = '<div class="fe">' + h + "</div>";
      this._ligarBiblioteca();
      this._miniaturas();
    },
    _fotoCat: function (f) {
      var F = global.FamFotos; if (!F) return null;
      if (global.FamFicha) return FamFicha.foto(f, this._tiposSel[f.id] || "");   /* a mesma regra da ficha */
      var tp = this._tiposSel[f.id], t = null;
      if (tp) (f.tipos || []).forEach(function (x) { if (x.id === tp) t = x; });
      return F.de(f.id, t);
    },
    _imgCat: function (ff) {
      return '<img alt="' + esc(ff.produto) + '" data-fe="mini" data-famfoto="1" loading="lazy" src="' + esc(ff.foto) + '" title="' + esc(global.FamFotos.dica(ff)) + '">';
    },
    /* trocou o tipo num cartão com foto de catálogo: a foto fica se o tipo é o produto dela; senão volta a figura do modelo (e vice-versa) */
    _trocarFotoCat: function (card) {
      var F = global.FamFotos, id = card.getAttribute("data-fam"), box = card.querySelector(".fe-mini"), f = this.obter(id);
      if (!F || !box || !f) return false;
      var antes = !!box.querySelector("img[data-famfoto]"), ff = this._fotoCat(f);
      if (!ff && !antes) return false;   /* nunca teve foto: o retrato do tipo, como sempre */
      box.className = "fe-mini" + (ff ? " fe-mini-cat" : "");
      box.innerHTML = ff ? this._imgCat(ff) : '<img alt="" data-fe="mini" data-mini="' + esc(id) + '">';
      if (!ff) { var im = box.querySelector("img"), self = this, RP = global.RetratoPeca;
        if (RP && RP.disponivel && RP.disponivel()) { var s = self._fotoDe(im, function (x) { self._porFoto(im, x); }); if (s) im.src = s; }
        else this._porFoto(im, ""); }
      return true;
    },
    /* desenha, aos poucos (3 por vez, para não travar a tela), a miniatura das famílias de mobiliário/paisagismo; o tipo é o escolhido no cartão */
    _miniaturas: function () {
      var el = this._el, FM = global.FamiliasMob, RP = global.RetratoPeca, self = this;
      if (this._vitrine) { this._vitrine.parar(); this._vitrine = null; }
      if (el && RP && RP.vitrine && RP.disponivel()) {
        this._vitrine = RP.vitrine(null, { itens: el.querySelectorAll("img[data-mini]"), foto: function (im, cb) { return self._fotoDe(im, cb); }, por: function (im, src) { self._porFoto(im, src); } });
        return;
      }
      if (!el || !FM || !FM.miniatura) return;
      var imgs = Array.prototype.slice.call(el.querySelectorAll("img[data-mini]"));
      (function lote() {
        var n = 0;
        while (imgs.length && n < 3) {
          var im = imgs.shift(); n++;
          try { var id = im.getAttribute("data-mini"), tp = self._tiposSel[id] || ""; var src = FM.miniatura(id, tp); if (src) im.src = src; } catch (e) {}
        }
        if (imgs.length) setTimeout(lote, 0);
      })();
    },
    /* o retrato do tipo escolhido no cartão; quem não abriu no 3D (a família sem forma) fica com a miniatura desenhada ou sem imagem */
    _fotoDe: function (im, cb) {
      var id = im.getAttribute("data-mini"), f = this.obter(id), RP = global.RetratoPeca; if (!f) { setTimeout(function () { cb(""); }, 0); return ""; }
      return RP.pedir(id, this._tiposSel[id] || ((f.tipos || [])[0] || {}).id || "", RP.medida("cartao", f.categoria), cb);
    },
    _porFoto: function (im, src) {
      var FM = global.FamiliasMob, id = im.getAttribute("data-mini");
      if (!src && FM && FM.miniatura) { try { src = FM.miniatura(id, this._tiposSel[id] || ""); } catch (e) { src = ""; } }
      if (src) im.src = src; else if (im.parentNode) im.parentNode.className += " fe-mini-vazia";
    },
    _cssFiltro: function (HB) {
      try { var d = global.document; if (d && d.head && !d.getElementById("fil-css")) { var st = d.createElement("style"); st.id = "fil-css"; st.textContent = HB.cssFiltro(); d.head.appendChild(st); } } catch (e) {}
    },
    _ligarBiblioteca: function () {
      var self = this, el = this._el;
      el.onclick = function (e) {
        var ch = e.target.closest ? e.target.closest("[data-fil-origem]") : null;
        if (ch && global.HidBiblioteca) { var HBo = global.HidBiblioteca; HBo.gravarFiltro(null, { origem: ch.getAttribute("data-fil-origem") }, HBo.memorialDoProjeto()); self.render(); return; }
        var b = e.target.closest ? e.target.closest("[data-fe]") : null; if (!b) return;
        var k = b.getAttribute("data-fe"), card = b.closest(".fe-card"), id = card ? card.getAttribute("data-fam") : null, f = id ? self.obter(id) : null;
        if (k === "limpar-filtro") { self._filtroId = null; self._filtroRotulo = ""; self.render(); }
        else if (k === "atalho") { var at = ATALHOS.filter(function (a) { return a[0] === b.getAttribute("data-atalho"); })[0], lig = self._filtroRotulo === at[1]; self._filtroId = lig ? null : at[2]; self._filtroRotulo = lig ? "" : at[1]; self.render(); }
        else if (k === "nova") { self.editar(F().nova("Família nova", "generico"), true); }
        else if (k === "colocar" && f) { self.colocar(f, self._tiposSel[f.id] || ((f.tipos || [])[0] || {}).id); }
        else if ((k === "ficha" || k === "mini") && f && !(f.geometria === "malha" && f.importada)) { self.abrirFicha(f); }
        else if (k === "editar" && f) { self.editar(f, f._origem !== "ra"); }
        else if (k === "exportar" && f) { self.exportar(f); }
        else if (k === "revit" && f) { self.exportarRevit(f); }
        else if (k === "converter" && f && global.FamiliaImportUI) { FamiliaImportUI.explicarConversao(f); }   /* FAMIMPORT */
        else if (k === "minha" && f && global.FamiliaImportUI) { FamiliaImportUI.paraMinha(f); }
        else if (k === "excluir" && f) { self._pedirExclusao(f); }
      };
      el.onchange = function (e) {
        var t = e.target, k = t.getAttribute && t.getAttribute("data-fe");
        if (t.hasAttribute && t.hasAttribute("data-fil-calc") && global.HidBiblioteca) { var HBc = global.HidBiblioteca; HBc.gravarFiltro(null, { soCalculo: !!t.checked }, HBc.memorialDoProjeto()); self.render(); return; }
        if (k === "tipo") { var card = t.closest(".fe-card"); if (card) {
          self._tiposSel[card.getAttribute("data-fam")] = t.value;
          if (self._trocarFotoCat(card)) return;
          var imT = card.querySelector("img[data-mini]"), RPt = global.RetratoPeca;   /* trocou o tipo: a foto é a do tipo escolhido */
          if (imT && RPt && RPt.disponivel && RPt.disponivel()) { var sT = self._fotoDe(imT, function (s) { if (s) imT.src = s; }); if (sT) imT.src = sT; }
        } }
        if (k === "mapear" && t.value) { var cm = t.closest(".fe-card"), fm = cm ? self.obter(cm.getAttribute("data-fam")) : null; if (fm) self.mapearEscritorio(fm, t.value); }
        if (k === "escritorio" && t.files && t.files.length) { var fe = Array.prototype.slice.call(t.files); t.value = ""; self.importarEscritorio(fe); }
        if (k === "importar" && t.files && t.files[0]) {
          /* FAMIMPORT: vários arquivos, .rfa, .zip — pelo importador de famílias do mercado */
          if (global.FamiliaImportUI && FamiliaImportUI.ativo()) { var fs = Array.prototype.slice.call(t.files); t.value = ""; FamiliaImportUI.interceptar(fs, function (r) { toast("\"" + r[0].name + "\" não tem família (.opfam ou .rfa) dentro.", "aviso"); }).forEach(function (r) { toast("\"" + r.name + "\" não é família (.opfam, .rfa ou .zip).", "aviso"); }); }
          else self.importarArquivo(t.files[0]);
        }
      };
      el.oninput = function (e) { if (e.target.getAttribute && e.target.getAttribute("data-fe") === "busca") { self._busca = e.target.value; var pos = e.target.selectionStart; self.render(); var i = el.querySelector('[data-fe="busca"]'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (x) {} } } };
    },
    /* a ficha da família (js/famficha.js) na janela do detalhamento da peça (js/hidfichapecaui.js, grupo "hidro") */
    abrirFicha: function (f) {
      var U = global.HidFichaPecaUI, K = global.Carregar, id = f.id, tp = this._tiposSel[f.id] || "";
      if (U && U.abrirFamilia) return U.abrirFamilia(id, tp);
      if (K && K.grupo && K.temGrupo && K.temGrupo("hidro")) K.grupo("hidro").then(function () { if (global.HidFichaPecaUI) global.HidFichaPecaUI.abrirFamilia(id, tp); }, function () { toast("Não consegui abrir a ficha. Confira a conexão e tente de novo.", "aviso"); });
      return null;
    },
    /* ---------------------------------------- BIBLIOTECA DO ESCRITÓRIO (js/biminstbiblioteca.js) */
    _htmlEscritorio: function (f) {
      var HB = global.HidBiblioteca, imp = f && f.importada;
      if (!HB || !imp || !imp.escritorio) return "";
      var c = HB.classificar(f, null), M = HB.MOTORES[c.motor] || {}, pede = HB.precisaMapear(f);
      var h = '<div class="fe-card-d fe-esc"><span class="fe-badge fe-b-escritorio" title="Família do escritório (uso restrito ao licenciado; não redistribuir)">Escritório</span> ' +
        (pede ? '<b>' + (c.motor === "generica" ? "Peça genérica: não entra no cálculo." : "Reconhecida com dúvida (" + esc(M.rotulo) + ").") + "</b> O que ela é?" :
                "Reconhecida: <b>" + esc(M.rotulo) + "</b>" + (c.por === "usuario" ? " (sua escolha)" : "") + (imp.escritorio.fabricante ? " · " + esc(imp.escritorio.fabricante) : ""));
      if (pede || c.por === "usuario") h += ' <select data-fe="mapear" aria-label="Mapear para"><option value="">Mapear para…</option>' + Object.keys(HB.MOTORES).map(function (k) { return '<option value="' + esc(k) + '"' + (c.por === "usuario" && k === c.motor ? " selected" : "") + ">" + esc(HB.MOTORES[k].rotulo) + "</option>"; }).join("") + "</select>";
      return h + "</div>";
    },
    mapearEscritorio: function (f, motor) {
      var HB = global.HidBiblioteca; if (!HB || !HB.mapear(f, motor)) return false;
      try { HB.preparar(f, { escritorio: true }); } catch (e) {}
      this._salvar(f); this._sincronizarVisor(); this.render();
      toast("\"" + f.nome + "\" agora é " + HB.MOTORES[motor].rotulo + " — vale em todas as obras.", "ok");
      return true;
    },
    /* a pasta inteira (.opfam do plugin): vai para a biblioteca da obra E para a "minha" (todas as obras) */
    importarEscritorio: function (arquivos) {
      var self = this, lista = (arquivos || []).filter(function (f) { return /\.opfam$/i.test(f && f.name) && !/(^|[\\\/])_/.test(f.webkitRelativePath || ""); });   /* _dimensoes, _render: não são família */
      if (!lista.length) { toast("Nenhum .opfam na pasta. Exporte pelo plugin OrçaPRO for Revit (Integração › Exportar Famílias).", "aviso"); return Promise.resolve(null); }
      if (!global.FamiliaImportUI) return Promise.resolve(null);
      return FamiliaImportUI.receber(lista, { escritorio: true, minha: true }).then(function (out) {
        var HB = global.HidBiblioteca, r = HB ? HB.resumo((out && out.importadas) || []) : null;
        if (r) toast("Biblioteca do escritório: " + r.total + " família(s), " + r.reconhecidas + " reconhecida(s)" + (r.genericas.length ? ", " + r.genericas.length + " genérica(s) — escolha o que cada uma é no cartão" : "") + ".", r.genericas.length ? "aviso" : "ok", 9000);
        self.render();
        return out;
      });
    },
    colocar: function (f, tipoId) {
      this._sincronizarVisor();
      if (this._ctx && this._ctx.colocar) this._ctx.colocar(f, tipoId);
      else if (global.BIM && BIM.editarArmar) BIM.editarArmar("familia", { famId: f.id, tipoId: tipoId });
    },
    exportar: function (f) {
      var limpa = JSON.parse(JSON.stringify(global.FamiliaMalha ? FamiliaMalha.embutir(f) : f)); delete limpa._origem; delete limpa._escopo;   /* FAMIMPORT: a malha importada viaja junto */
      var quem = this._ctx && this._ctx.autor ? this._ctx.autor : "", autor = global.FamAutoria ? FamAutoria.paraArquivo(limpa, f, quem) : quem;   /* a de fábrica sai com o criador dela, não com o de quem exportou */
      var txt = OpFormato.familiaParaArquivo(limpa, { app: (global.FamAutoria ? FamAutoria.APP + " · " : "") + (this._ctx && this._ctx.app ? this._ctx.app : "OrçaPRO"), autor: autor });
      if (baixar(OpFormato.nomeSeguro(f.nome) + OpFormato.EXT.familia, txt)) toast("\"" + f.nome + "\" exportada como " + OpFormato.EXT.familia + ". Quem receber importa em Famílias › Importar .opfam.", "ok");
    },
    /* a fonte JSON do Revit: materiais + primitivas em mm (contrato do bombup230.json) + parâmetros e tipos; sem preço */
    exportarRevit: function (f) {
      var r = global.FamiliaRevit ? FamiliaRevit.paraFonteRevit(f, { Familia: F(), sha256: OpFormato.sha256, app: this._ctx && this._ctx.app ? this._ctx.app : "OrçaPRO" }) : { ok: false, erros: ["o conversor não carregou"] };
      if (!r.ok) { toast("Não exportei para o Revit: " + r.erros[0], "erro"); return false; }
      if (global.FamAutoria) { var au = FamAutoria.de(f); r.fonte.origem.criadaNo = au.app; r.fonte.origem.criador = au.criador; }
      if (baixar(OpFormato.nomeSeguro(f.nome) + ".revit.json", JSON.stringify(r.fonte, null, 1)))
        toast("\"" + f.nome + "\" exportada na fonte do Revit (" + r.fonte.primitivas.length + " sólido(s), " + r.fonte.tipos.length + " tipo(s))" + (r.avisos.length ? ". " + r.avisos[0] : "") + ". O construtor RA gera o .rfa a partir dela.", "ok");
      return true;
    },
    importarTexto: function (texto) {
      var r = OpFormato.lerFamilia(texto, F().validar);
      if (!r.ok) { toast("Não importei: " + r.erros.join("; "), "erro"); return null; }
      var fam = global.FamiliaMalha ? FamiliaMalha.desembutir(r.familia) : r.familia, existe = this.obter(fam.id);   /* FAMIMPORT: a malha embutida volta ao registro */
      if (existe && existe._origem === "ra") { fam.id = "fam-" + Date.now().toString(36); }
      fam._origem = "importada";
      if (!this._salvar(fam)) return null;
      toast("Família \"" + fam.nome + "\" importada" + (r.meta && r.meta.autor ? " (de " + r.meta.autor + ")" : "") + "." + (r.avisos.length ? " " + r.avisos.join("; ") : ""), "ok");
      this.render();
      return fam;
    },
    importarArquivo: function (file) {
      var self = this, rd = new FileReader();
      rd.onload = function () { self.importarTexto(String(rd.result || "")); };
      rd.onerror = function () { toast("Não consegui ler o arquivo.", "erro"); };
      rd.readAsText(file);
    },
    _salvar: function (fam) {
      if (!this._ctx || !this._ctx.salvar) { toast("Sem onde guardar a família.", "erro"); return false; }
      var ok = false; try { ok = !!this._ctx.salvar(fam); } catch (e) { ok = false; }
      this._ixTarefa = null;
      if (!ok) { toast("Não consegui guardar a família (armazenamento cheio?).", "erro"); return false; }
      this._sincronizarVisor();
      return true;
    },
    _pedirExclusao: function (f) {
      var self = this;
      if (!(global.UI && UI.modal)) return;
      UI.modal("Excluir \"" + f.nome + "\"?", "<p>A família sai da biblioteca deste aparelho (e da nuvem). O que já foi colocado no modelo fica com um marcador até você trocar ou apagar.</p>" +
        "<p>Se ela tem forma 3D importada, o arquivo da forma é apagado de vez. <b>Não pode ser desfeito.</b></p>", [
        { texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
        { texto: "Excluir família", classe: "danger", onClick: function () { UI.fecharModal(); try { self._ctx.excluir(f.id); } catch (e) {} self._ixTarefa = null; self._sincronizarVisor(); self.render(); toast("Família excluída.", "ok"); } }
      ]);
    },

    /* ------------------------------------------------------- EDITOR */
    editar: function (f, editavel) {
      var c = JSON.parse(JSON.stringify(f));
      if (!editavel) { c.id = "fam-" + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36); c.nome = f.nome + " (cópia)"; c._origem = "minha"; }
      if (!c._origem) c._origem = "minha";
      if (global.FamAutoria) { var quem = this._ctx && this._ctx.autor; if (!editavel) FamAutoria.aoDuplicar(c, f, quem); else if (!this.obter(c.id)) FamAutoria.carimbarNova(c, quem); }
      this._edit = { fam: c, tipoPrev: ((c.tipos || [])[0] || {}).id || "", novo: !editavel || !this.obter(c.id), base: f.id };
      this._modo = "editor";
      this.render();
      if (!editavel) toast("A família RA é a referência e não muda. Você está editando uma CÓPIA — salve para ela entrar na biblioteca.", "info");
    },
    _renderEditor: function () {
      var self = this, ed = this._edit, f = ed.fam, Fm = F();
      var h = '<div class="fe fe-ed"><div class="fe-topo"><button class="btn sm" data-fe="voltar">← Biblioteca</button>' +
        '<button class="btn sm primary" data-fe="salvar">Salvar na biblioteca</button><button class="btn sm" data-fe="exportar-ed">Exportar .opfam</button>' +
        '<button class="btn sm" data-fe="colocar-ed">Colocar no modelo</button></div>';
      h += '<div class="fe-prev"><canvas class="fe-canvas" data-fe="canvas"></canvas><div class="fe-prev-l"><label>Tipo na prévia <select data-fe="tipoPrev">' +
        (f.tipos || []).map(function (t) { return '<option value="' + esc(t.id) + '"' + (t.id === ed.tipoPrev ? " selected" : "") + ">" + esc(t.nome) + "</option>"; }).join("") + '</select></label><span class="fe-dica">arraste para girar · roda dá zoom</span></div><div class="fe-msgs" data-fe="msgs"></div></div>';
      /* identidade */
      h += '<details open class="fe-sec"><summary>Identidade</summary><div class="fe-grade2">' +
        '<label>Nome<input data-fv="nome" value="' + esc(f.nome) + '"></label>' +
        '<label>Categoria<select data-fv="categoria">' + opt(Fm.CATEGORIAS, f.categoria) + "</select></label>" +
        '<label>Hospedagem<select data-fv="hospedagem"><option value="livre"' + (f.hospedagem !== "parede" ? " selected" : "") + '>Livre (colocar no piso)</option><option value="parede"' + (f.hospedagem === "parede" ? " selected" : "") + ">Em parede (abre vão)</option></select></label>" +
        '<label class="fe-larga">Descrição<input data-fv="descricao" value="' + esc(f.descricao || "") + '"></label></div>' +
        (global.FamAutoria ? '<p class="fe-ajuda" data-fe="autoria">' + esc(FamAutoria.texto(FamAutoria.de(f))) + "</p>" : "") + "</details>";
      /* propriedades físicas, químicas, peso, custo e cor (hidrossanitário): os dados só baixam quando a pessoa abre esta parte */
      if (this._baseHidro(f)) h += '<details class="fe-sec"' + (ed.props ? " open" : "") + ' data-fe="det-props"><summary data-fe="props">Propriedades <small>física, química, peso, custo e cor</small></summary><div class="hfp" data-fe="props-miolo"></div></details>';
      /* parâmetros */
      h += '<details open class="fe-sec"><summary>Parâmetros <small>' + (f.parametros || []).length + '</small></summary><div class="fe-tab-env"><table class="fe-tab"><thead><tr><th>Nome</th><th>Tipo de dado</th><th>Escopo</th><th>Valor</th><th>Fórmula</th><th>Grupo</th><th></th></tr></thead><tbody>';
      (f.parametros || []).forEach(function (p, i) {
        h += '<tr data-pi="' + i + '"><td><input data-fp="nome" value="' + esc(p.nome) + '"></td><td><select data-fp="tipoDado">' + opt(Fm.TIPOS_DADO, p.tipoDado || "comprimento") + "</select></td>" +
          '<td><select data-fp="escopo"><option value="tipo"' + (p.escopo !== "instancia" ? " selected" : "") + '>Tipo</option><option value="instancia"' + (p.escopo === "instancia" ? " selected" : "") + ">Instância</option></select></td>" +
          '<td><input data-fp="valor" value="' + esc(p.valor == null ? "" : p.valor) + '"' + (p.formula ? ' disabled title="Tem fórmula: o valor vem dela"' : "") + "></td>" +
          '<td><input data-fp="formula" class="fe-form" placeholder="ex.: Largura*2" value="' + esc(p.formula || "") + '"></td><td><input data-fp="grupo" value="' + esc(p.grupo || "") + '"></td>' +
          '<td><button class="btn sm ghost" data-fe="rm-param" title="Tirar o parâmetro">✕</button></td></tr>';
      });
      h += '</tbody></table></div><button class="btn sm" data-fe="add-param">+ Parâmetro</button><p class="fe-ajuda">Fórmula: + − * / ^ ( ), comparações, <b>se(cond; a; b)</b>, min, max, arred(x; casas), raiz, abs, sen/cos/tan (graus), pi(). Separe os argumentos com <b>;</b>. Use vírgula ou ponto nos números.</p></details>';
      /* tipos */
      var pts = (f.parametros || []).filter(function (p) { return p.escopo !== "instancia" && !p.formula && !p.somenteLeitura; });   /* FAMIMPORT: o que tem fórmula é de leitura */
      h += '<details open class="fe-sec"><summary>Tipos <small>' + (f.tipos || []).length + '</small></summary><div class="fe-tab-env"><table class="fe-tab"><thead><tr><th>Tipo</th><th title="Código de composição do TIPO — vence o da família">Código</th>' + pts.map(function (p) { return "<th>" + esc(p.rotulo || p.nome) + "</th>"; }).join("") + "<th></th></tr></thead><tbody>";
      (f.tipos || []).forEach(function (t, i) {
        h += '<tr data-ti="' + i + '"><td><input data-ft="nome" value="' + esc(t.nome) + '"></td><td><input data-ft="codigo" placeholder="' + esc((f.quantitativo || {}).codigo || "") + '" value="' + esc(t.codigo || "") + '" style="width:76px"></td>' + pts.map(function (p) {
          var v = t.valores && t.valores[p.nome] != null ? t.valores[p.nome] : "";
          return '<td><input data-ft="v" data-pn="' + esc(p.nome) + '" placeholder="' + esc(p.valor == null ? "" : p.valor) + '" value="' + esc(v) + '"></td>';
        }).join("") + '<td><button class="btn sm ghost" data-fe="rm-tipo">✕</button></td></tr>';
      });
      h += '</tbody></table></div><button class="btn sm" data-fe="add-tipo">+ Tipo</button><p class="fe-ajuda">Célula vazia = vale o valor padrão do parâmetro. Código do tipo vazio = vale o código da família (Quantitativo).</p></details>';
      /* geometria */
      if (f.geometria === "malha" && f.importada) {
        /* FAMIMPORT: a forma da família importada é a MALHA de cada tipo — não se edita aqui; o vão também vem por tipo */
        var im = f.importada;
        h += '<details open class="fe-sec"><summary>Geometria importada</summary><p class="fe-ajuda">' + (im.geometriaPendente ? "Geometria pendente: a família veio do .rfa sem a forma 3D (uma caixa marca o lugar). Converta pelo plugin OrçaPRO for Revit e arraste o .opfam: ele entra no lugar desta."
          : "Malha de cada tipo (" + (im.triangulos || 0) + " triângulos), de " + esc(im.categoriaNome || "") + ". Mudar um parâmetro de medida muda o valor e a quantidade; a forma 3D continua a do tipo importado.") + "</p></details>";
      } else {
      h += '<details open class="fe-sec"><summary>Geometria <small>' + (f.solidos || []).length + ' sólido(s)</small></summary>';
      (f.solidos || []).forEach(function (s, i) {
        var campos = [["x", "X"], ["y", "Y (base)"], ["z", "Z"]];
        if (s.forma === "caixa") campos = campos.concat([["dx", "Largura (X)"], ["dy", "Altura (Y)"], ["dz", "Profund. (Z)"], ["rot", "Giro (°)"]]);
        else if (s.forma === "cilindro") campos = campos.concat([["raio", "Raio"], ["altura", "Comprimento"]]);
        else if (s.forma === "revolucao") campos = campos.concat([["ex", "Escala oval X"], ["ez", "Escala oval Z"], ["rot", "Giro (°)"]]);
        else campos = campos.concat([["altura", "Espessura / altura"], ["rot", "Giro (°)"]]);
        h += '<div class="fe-sol" data-si="' + i + '"><div class="fe-sol-cab"><input data-fs="nome" value="' + esc(s.nome || "") + '" placeholder="nome"><select data-fs="forma">' + opt(Fm.FORMAS, s.forma) + "</select>" +
          (s.forma === "cilindro" || s.forma === "revolucao" ? '<select data-fs="eixo"><option value="y"' + (s.eixo !== "x" && s.eixo !== "z" ? " selected" : "") + '>em pé (Y)</option><option value="x"' + (s.eixo === "x" ? " selected" : "") + '>deitado em X</option><option value="z"' + (s.eixo === "z" ? " selected" : "") + ">deitado em Z</option></select>" : "") +
          (s.forma === "extrusao" ? '<select data-fs="plano"><option value="planta"' + (s.plano !== "frente" ? " selected" : "") + '>contorno em planta</option><option value="frente"' + (s.plano === "frente" ? " selected" : "") + ">contorno de frente</option></select>" : "") +
          '<button class="btn sm ghost" data-fe="rm-sol">✕</button></div><div class="fe-grade4">' +
          campos.map(function (c) { return '<label>' + c[1] + '<input class="fe-form" data-fs="' + c[0] + '" value="' + esc(s[c[0]] == null ? "" : s[c[0]]) + '"></label>'; }).join("") +
          '<label>Material<input data-fs="material" value="' + esc(s.material || "") + '" placeholder="nome ou parâmetro"></label><label>Visível se<input class="fe-form" data-fs="visivel" value="' + esc(s.visivel || "") + '" placeholder="sempre"></label></div>' +
          (s.forma === "revolucao" ? '<label class="fe-larga">Perfil da revolução (um ponto por linha: raio ; altura — aceita fórmula; gira em volta do eixo)<textarea data-fs="perfil" rows="4">' + esc((s.perfil || []).map(function (q) { return q[0] + " ; " + q[1]; }).join("\n")) + "</textarea></label>" +
            '<label>Segmentos do giro<input data-fs="segmentos" value="' + esc(s.segmentos == null ? "" : s.segmentos) + '" placeholder="padrão"></label><label>Fechar perfil<select data-fs="fechar"><option value=""' + (s.fechar !== "perfil" ? " selected" : "") + '>tampa no eixo</option><option value="perfil"' + (s.fechar === "perfil" ? " selected" : "") + ">anel oco (fecha sobre si)</option></select></label>" : "") +
          (s.forma === "extrusao" ? '<label class="fe-larga">Contorno (um ponto por linha: x ; z — aceita fórmula)<textarea data-fs="contorno" rows="4">' + esc((s.contorno || []).map(function (q) { return q[0] + " ; " + q[1]; }).join("\n")) + "</textarea></label>" : "") + "</div>";
      });
      h += '<div class="fe-topo"><button class="btn sm" data-fe="add-caixa">+ Caixa</button><button class="btn sm" data-fe="add-cil">+ Cilindro</button><button class="btn sm" data-fe="add-ext">+ Extrusão</button><button class="btn sm" data-fe="add-rev">+ Revolução</button></div>' +
        '<p class="fe-ajuda">Sistema da família: origem no piso; X ao longo da parede, Y para cima, Z para fora. Caixa: X, Y, Z = centro da base. Todo campo aceita número ou fórmula com os parâmetros.</p></details>';
      }
      if (f.hospedagem === "parede" && f.geometria !== "malha") {
        var ab = f.abertura || {};
        h += '<details open class="fe-sec"><summary>Vão na parede</summary><div class="fe-grade4"><label>Largura<input class="fe-form" data-fa="largura" value="' + esc(ab.largura || "") + '"></label><label>Altura<input class="fe-form" data-fa="altura" value="' + esc(ab.altura || "") + '"></label><label>Peitoril<input class="fe-form" data-fa="peitoril" value="' + esc(ab.peitoril || "0") + '"></label></div><p class="fe-ajuda">O vão é aberto na parede onde a família é colocada e descontado do quantitativo da parede.</p></details>';
      }
      var q = f.quantitativo || {};
      h += '<details open class="fe-sec"><summary>Quantitativo e orçamento</summary><div class="fe-grade4"><label>Unidade<select data-fq="unidade">' + opt(Fm.UNIDADES_QTO, q.unidade || "un") + '</select></label>' +
        '<label>Quantidade<input class="fe-form" data-fq="quantidade" value="' + esc(q.quantidade || "1") + '"></label><label>Código (SINAPI/próprio)<input data-fq="codigo" value="' + esc(q.codigo || "") + '"></label><label>Fonte<input data-fq="fonte" value="' + esc(q.fonte || "") + '"></label>' +
        '<label class="fe-larga">Descrição no orçamento<input data-fq="descricao" value="' + esc(q.descricao || "") + '"></label></div>' +
        /* F1: serviços A MAIS da família (a fôrma do pilar além do concreto) — código opcional; a peça escolhe em Propriedades › Orçamento */
        '<div class="fe-tab-env"><table class="fe-tab"><thead><tr><th>Serviço (id)</th><th>Descrição</th><th>Unidade</th><th>Quantidade</th><th>Código</th><th></th></tr></thead><tbody>' +
        (f.servicos || []).map(function (s, i) {
          return '<tr data-svi="' + i + '"><td><input data-fsv="id" value="' + esc(s.id) + '" style="width:80px"></td><td><input data-fsv="descricao" value="' + esc(s.descricao || "") + '"></td><td><select data-fsv="unidade">' + opt(Fm.UNIDADES_QTO, s.unidade || "m2") + '</select></td>' +
            '<td><input class="fe-form" data-fsv="quantidade" value="' + esc(s.quantidade || "") + '"></td><td><input data-fsv="codigo" value="' + esc(s.codigo || "") + '" style="width:76px"></td><td><button class="btn sm ghost" data-fe="rm-serv">✕</button></td></tr>';
        }).join("") + '</tbody></table></div><button class="btn sm" data-fe="add-serv">+ Serviço</button>' +
        '<p class="fe-ajuda">A família leva o código, nunca o preço: o preço vem da base do orçamento. Serviço sem código não entra; a peça colocada pode escolher a composição dele em Propriedades › Orçamento.</p></details></div>';
      this._el.innerHTML = h;
      this._ligarEditor();
      this._validarPrevia();
    },
    /* a família do hidro de onde esta veio: ela mesma, a que foi copiada agora ou, na cópia salva, a que tem MAIS tipos de catálogo em comum
       (um tipo só não basta: "t-generico" existe em várias, e a bomba saía com o material da pia) */
    _baseHidro: function (f) {
      var H = global.HidFamilias; if (!H || !H.todas || !global.HidFichaPecaUI) return "";
      if (H.porId(f.id)) return f.id;
      if (this._edit && H.porId(this._edit.base)) return this._edit.base;
      var ids = {}, melhor = "", n = 0; (f.tipos || []).forEach(function (t) { ids[t.id] = 1; });
      H.todas().forEach(function (x) { var k = (x.tipos || []).filter(function (t) { return ids[t.id]; }).length; if (k > n) { n = k; melhor = x.id; } });
      return n > 1 || (n && (f.tipos || []).length === 1) ? melhor : "";
    },
    _mostrarProps: function () {
      var ed = this._edit, f = ed && ed.fam, el = this._el && this._el.querySelector("[data-fe=props-miolo]"); if (!el || !f) return;
      var id = this._baseHidro(f), tp = ed.tipoPrev, t = (f.tipos || []).filter(function (x) { return x.id === tp; })[0] || {}, P = global.HidPecas, self = this;
      HidFichaPecaUI.propriedades(el, { classe: "familia", famId: id, tipoId: tp, ficha: P ? P.familia(id) : null, valores: t.valores || {}, obj: {} }, function () { return self._edit === ed && ed.tipoPrev === tp; });
    },
    _ligarEditor: function () {
      var self = this, el = this._el, f = this._edit.fam;
      if (this._edit.props) this._mostrarProps();
      el.onclick = function (e) {
        var b = e.target.closest ? e.target.closest("[data-fe]") : null; if (!b) return;
        var k = b.getAttribute("data-fe");
        if (k === "voltar") { self._modo = "biblioteca"; self._edit = null; self.render(); return; }
        if (k === "props") { self._edit.props = !b.parentNode.open; if (self._edit.props) self._mostrarProps(); return; }   /* o clique vem antes de o <details> virar: fechado agora = vai abrir */
        if (k === "salvar") return self._salvarEditor();
        if (k === "exportar-ed") { var v = F().validar(f); if (!v.ok) { toast("Corrija antes de exportar: " + v.erros[0], "erro"); return; } self.exportar(f); return; }
        if (k === "colocar-ed") { if (self._salvarEditor(true)) self.colocar(f, self._edit.tipoPrev); return; }
        if (k === "add-param") { var n = 1; while ((f.parametros || []).some(function (p) { return p.nome === "Param" + n; })) n++; (f.parametros = f.parametros || []).push({ nome: "Param" + n, tipoDado: "comprimento", escopo: "tipo", valor: 0.1, grupo: "Dimensões" }); }
        else if (k === "rm-param") { f.parametros.splice(+b.closest("tr").getAttribute("data-pi"), 1); }
        else if (k === "add-tipo") { (f.tipos = f.tipos || []).push({ id: "t" + Date.now().toString(36), nome: "Tipo " + ((f.tipos || []).length + 1), valores: {} }); }
        else if (k === "rm-tipo") { if ((f.tipos || []).length <= 1) { toast("A família precisa de pelo menos um tipo.", "aviso"); return; } f.tipos.splice(+b.closest("tr").getAttribute("data-ti"), 1); }
        else if (k === "add-caixa") (f.solidos = f.solidos || []).push({ id: "s" + Date.now().toString(36), nome: "Caixa", forma: "caixa", x: "0", y: "0", z: "0", dx: "0.5", dy: "0.5", dz: "0.5", material: "Concreto" });
        else if (k === "add-cil") (f.solidos = f.solidos || []).push({ id: "s" + Date.now().toString(36), nome: "Cilindro", forma: "cilindro", eixo: "y", x: "0", y: "0", z: "0", raio: "0.1", altura: "1", material: "Metal" });
        else if (k === "add-ext") (f.solidos = f.solidos || []).push({ id: "s" + Date.now().toString(36), nome: "Extrusão", forma: "extrusao", plano: "planta", x: "0", y: "0", z: "0", altura: "0.1", contorno: [["0", "0"], ["1", "0"], ["1", "1"], ["0", "1"]], material: "Concreto" });
        else if (k === "add-rev") (f.solidos = f.solidos || []).push({ id: "s" + Date.now().toString(36), nome: "Revolução", forma: "revolucao", eixo: "y", x: "0", y: "0", z: "0", perfil: [["0.1", "0"], ["0.1", "0.5"]], ex: "1", ez: "1", material: "Metal" });
        else if (k === "rm-sol") { f.solidos.splice(+b.closest(".fe-sol").getAttribute("data-si"), 1); }
        else if (k === "add-serv") { var ns = 1; while ((f.servicos || []).some(function (s) { return s.id === "servico" + ns; })) ns++; (f.servicos = f.servicos || []).push({ id: "servico" + ns, descricao: "Serviço " + ns, unidade: (f.quantitativo || {}).unidade || "un", quantidade: (f.quantitativo || {}).quantidade || "1", codigo: "" }); }
        else if (k === "rm-serv") { f.servicos.splice(+b.closest("tr").getAttribute("data-svi"), 1); if (!f.servicos.length) delete f.servicos; }
        else return;
        self._renderEditor();
      };
      function mudou(t, reRender) {
        var tr;
        if (t.hasAttribute("data-fv")) { f[t.getAttribute("data-fv")] = t.value; if (t.getAttribute("data-fv") === "hospedagem") { if (t.value === "parede" && !f.abertura) f.abertura = { largura: "Largura", altura: "Altura", peitoril: "0" }; reRender = true; } }
        else if (t.hasAttribute("data-fp")) {
          tr = t.closest("tr"); var p = f.parametros[+tr.getAttribute("data-pi")], k2 = t.getAttribute("data-fp");
          if (k2 === "nome") { var antigo = p.nome; p.nome = t.value.trim(); (f.tipos || []).forEach(function (ti) { if (ti.valores && antigo in ti.valores) { ti.valores[p.nome] = ti.valores[antigo]; delete ti.valores[antigo]; } }); reRender = true; }
          else if (k2 === "formula") { if (t.value.trim()) p.formula = t.value.trim(); else delete p.formula; reRender = true; }
          else if (k2 === "valor") p.valor = t.value;
          else { p[k2] = t.value; reRender = reRender || k2 === "escopo"; }
        } else if (t.hasAttribute("data-ft")) {
          tr = t.closest("tr"); var ti = f.tipos[+tr.getAttribute("data-ti")];
          if (t.getAttribute("data-ft") === "nome") ti.nome = t.value;
          else if (t.getAttribute("data-ft") === "codigo") { if (t.value.trim()) ti.codigo = t.value.trim(); else delete ti.codigo; }
          else { ti.valores = ti.valores || {}; var pn = t.getAttribute("data-pn"); if (t.value === "") delete ti.valores[pn]; else ti.valores[pn] = t.value; }
          if (t.getAttribute("data-ft") === "nome") reRender = true;
        } else if (t.hasAttribute("data-fs")) {
          var s = f.solidos[+t.closest(".fe-sol").getAttribute("data-si")], k3 = t.getAttribute("data-fs");
          if (k3 === "contorno") s.contorno = t.value.split(/\n+/).map(function (l) { return l.split(";").map(function (x) { return x.trim(); }); }).filter(function (q) { return q.length >= 2 && q[0] !== ""; }).map(function (q) { return [q[0], q[1]]; });
          else if (k3 === "perfil") s.perfil = t.value.split(/\n+/).map(function (l) { return l.split(";").map(function (x) { return x.trim(); }); }).filter(function (q) { return q.length >= 2 && q[0] !== "" && q[1] !== ""; }).map(function (q) { return [q[0], q[1]]; });
          else if (k3 === "segmentos") { var nseg = parseFloat(String(t.value).replace(",", ".")); if (t.value === "") delete s.segmentos; else s.segmentos = isFinite(nseg) ? nseg : t.value; }
          else if (t.value === "" && (k3 === "visivel" || k3 === "rot" || k3 === "fechar")) delete s[k3];
          else s[k3] = t.value;
          if (k3 === "forma" || k3 === "plano" || k3 === "eixo" || k3 === "fechar") reRender = true;
        } else if (t.hasAttribute("data-fa")) { f.abertura = f.abertura || {}; f.abertura[t.getAttribute("data-fa")] = t.value; }
        else if (t.hasAttribute("data-fq")) { f.quantitativo = f.quantitativo || {}; f.quantitativo[t.getAttribute("data-fq")] = t.value; }
        else if (t.hasAttribute("data-fsv")) { var sv = f.servicos[+t.closest("tr").getAttribute("data-svi")]; sv[t.getAttribute("data-fsv")] = t.getAttribute("data-fsv") === "codigo" ? t.value.trim() : t.value; }
        else if (t.getAttribute("data-fe") === "tipoPrev") { self._edit.tipoPrev = t.value; if (self._edit.props) self._mostrarProps(); }
        if (reRender) self._renderEditor(); else self._validarPrevia();
      }
      el.onchange = function (e) { if (e.target && e.target.getAttribute) mudou(e.target, false); };
      el.oninput = function (e) {
        var t = e.target; if (!t || !t.classList || !(t.classList.contains("fe-form"))) return;
        clearTimeout(self._tIn); self._tIn = setTimeout(function () { mudou(t, false); }, 350);
      };
    },
    _validarPrevia: function () {
      var f = this._edit.fam, v = F().validar(f), r = v.ok ? F().avaliar(f, this._edit.tipoPrev, {}) : null;
      var m = this._el.querySelector('[data-fe="msgs"]');
      if (m) {
        var erros = v.erros.concat(r && !r.ok ? r.erros : []);
        m.innerHTML = erros.length ? '<div class="fe-erro">' + erros.map(esc).join("<br>") + "</div>"
          : '<div class="fe-ok">Família válida' + (r ? " · " + r.solidos.length + " sólido(s)" + (r.abertura ? " · vão " + r.abertura.largura.toFixed(2).replace(".", ",") + " × " + r.abertura.altura.toFixed(2).replace(".", ",") : "") + " · quantidade " + String(Math.round(r.quantitativo.quantidade * 1000) / 1000).replace(".", ",") + " " + esc(r.quantitativo.unidade) : "") + "</div>" +
            (v.avisos.length ? '<div class="fe-aviso">' + v.avisos.map(esc).join("<br>") + "</div>" : "");
      }
      var cv = this._el.querySelector('[data-fe="canvas"]');
      if (cv && r && global.BIM && BIM.familiaPreview) { try { BIM.familiaPreview(cv, r); } catch (e) {} }
      return v.ok;
    },
    _salvarEditor: function (calado) {
      var f = this._edit.fam, v = F().validar(f);
      if (!v.ok) { toast("A família tem problemas: " + v.erros[0], "erro"); return false; }
      if (!this._salvar(f)) return false;
      this._edit.novo = false;
      if (!calado) toast("\"" + f.nome + "\" salva na biblioteca.", "ok");
      return true;
    }
  };

  global.FamiliaUI = FamiliaUI;
  if (typeof module !== "undefined" && module.exports) module.exports = FamiliaUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
