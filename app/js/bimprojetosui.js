/* =====================================================================
 * bimprojetosui.js — PROJETOS BIM na tela (12/10/2026): a TELA INICIAL do
 * BIM, o projeto aberto (nome e obra na barra de título), salvar, abrir,
 * os recentes e a pergunta ao sair. O motor puro é o js/bimprojetos.js; o
 * arquivo é o .opbim de sempre (js/opformato.js, montado pelo
 * Gestao._opbimMontar e aplicado pelo Gestao._opbimAplicar).
 *
 * ⚠ O DEFEITO QUE ABRIU ESTE ARQUIVO (pedido do Rogério, 12/10/2026: "sempre
 *   que eu abrir o BIM eu não quero que ele já abra com a obra, com alguma
 *   volumetria lá dentro [...] porque está dando um erro aqui"). Reproduzido
 *   na base dele (backup de 11/10, perfil descartável) e num caso montado:
 *   1. a tela do BIM ESCOLHIA SOZINHA a primeira obra com orçamento e reabria
 *      do banco do aparelho TODOS os IFC registrados nela (na base dele: 4
 *      modelos de uma vez, duas revisões do mesmo projeto completo); o que não
 *      estava guardado virava "Falta o arquivo de: …" a cada abertura, e a
 *      reabertura não era presa à obra — o recado da obra A aparecia com a
 *      obra B na tela;
 *   2. pior, e calado: o visualizador vive a sessão inteira. Entrando no BIM
 *      com OUTRA obra no alto (a escolhida sozinha depois de excluir uma obra,
 *      ou a que outra tela pôs ali), a casca recarregava as famílias, o editor
 *      reconstruía a cena e AVISAVA uma edição — com as paredes da obra
 *      anterior — e o Gestao._bimAoEditar carimbava a obra NOVA nelas. A
 *      gravação que vinha logo depois SUBSTITUÍA a modelagem da obra nova pela
 *      da anterior. Medido: obra com 0 e obra com 1 parede acabaram, as duas,
 *      com as 2 paredes da obra visitada antes.
 *   A correção mora em três lugares: o Gestao._bimAoEditar grava na obra DONA
 *   da cena (Gestao._bimCenaObra), não na que está no alto; a montagem
 *   descarrega a cena que é de outra obra antes de qualquer gravação
 *   (`antesDoReplay`); e o BIM abre na tela inicial — nada carrega sozinho,
 *   os IFC guardados abrem SOB PEDIDO.
 *
 * O PROJETO. Tem nome de arquivo ("Projeto <nome> — <obra>") e obra. A obra
 * continua sendo a área de trabalho do BIM (níveis, modelagem, vistas 2D,
 * modelos registrados): o projeto aberto É o que está na área de trabalho da
 * obra dele; salvar fotografa isso num .opbim que vai para
 *   • o sistema: o banco do aparelho (IndexedDB) — reabre rápido, sem rede;
 *   • o computador: Documentos\OrçaPRO\Projetos BIM\<obra>\<nome>.opbim, pelo
 *     servidor local (server/static.js, /__projetos/*); na versão online, que
 *     não tem servidor local, o .opbim é BAIXADO.
 * "Não salvar" ao sair devolve a obra ao que estava na última gravação (ou ao
 * que era antes do projeto novo) — a área de trabalho da obra não fica com
 * meia alteração que o arquivo não tem.
 *
 * ⚠ NADA SE PERDE SEM VOLTA (regra da RA; revisão de 12/10/2026). Novo
 * projeto numa obra — ou abrir um projeto nela — SUBSTITUI a modelagem dela.
 * Quando essa modelagem não está em projeto nenhum, ela vira ANTES o projeto
 * "Modelagem anterior — <obra> — <data hora>" (`guardarAnterior`), pelo mesmo
 * caminho do Salvar; se a cópia falha, nada é substituído.
 *
 * A CASA DE REFERÊNCIA NA PRIMEIRA VEZ (04/12/2026, pedido do Rogério). A ÚNICA
 * exceção ao "nada abre sozinho": quem entra no BIM pela primeira vez SEM
 * NENHUM projeto (teste, demonstração ou conta nova) cai direto na casa de
 * referência (bim/exemplos/projeto-vitrine.json, obra de EXEMPLO própria
 * "exemplo-vitrine"), de frente para a fachada, com a faixa "Projeto de
 * referência" e o botão "Começar o meu projeto". A regra é pura
 * (`regraCasaReferencia`, testada em tools/test-casa-referencia-abrir.js) e
 * NÃO abre se houver: projeto aberto, modelo na tela, obra escolhida no alto,
 * projeto BIM no índice, modelagem guardada em qualquer obra (bim_edicoes com
 * ops), modelo IFC guardado — nem se já abriu uma vez para este usuário neste
 * aparelho (orcapro:bim:casa-ref:aberta:<usuário>, marcado ANTES de abrir:
 * uma falha não vira laço). Navegador sem tela (as e2e) não abre, a não ser
 * forçado (localStorage orcapro:bim:casa-ref:forcar = "1"): 300+ roteiros
 * entram no BIM num perfil novo e esperam a tela inicial.
 * ===================================================================== */
(function (global) {
  "use strict";

  function G() { return global.Gestao || null; }
  function B() { return global.BIM || null; }
  function P() { return global.BimProjetos; }
  function emp() { try { return global.Auth ? global.Auth.empresaId() : ""; } catch (e) { return ""; } }
  function esc(s) { return (global.Util && global.Util.esc) ? global.Util.esc(s) : String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  function toast(m, t, ms) { try { global.UI.toast(m, t, ms); } catch (e) {} }
  function quando(iso) { try { return iso ? global.Util.fmtData(iso) : "—"; } catch (e) { return String(iso || "—"); } }
  function ico(n, s) { try { return global.Icones ? global.Icones.get(n, s || 16) : ""; } catch (e) { return ""; } }
  function agora() { return new Date().toISOString(); }
  function uid() { try { return global.Util.uid("bpj"); } catch (e) { return "bpj_" + Date.now().toString(36); } }
  function semObra(id) { return !!(global.BimProjetos && global.BimProjetos.ehSemObra && global.BimProjetos.ehSemObra(id)); }
  function obraNome(id) { if (semObra(id)) return "Sem obra"; try { var o = global.Store.obter(emp(), "obras", id); return (o && (o.nome || o.titulo)) || ""; } catch (e) { return ""; } }
  function obrasVisiveis() {
    try { var g = G(); return ((g && g.ui && g.ui.lista) ? g.ui.lista("obras") : global.Store.listar(emp(), "obras")) || []; } catch (e) { return []; }
  }
  function camposNivel(n) {
    return { id: n.id, obraId: n.obraId == null ? null : n.obraId, nome: n.nome, elevacao: n.elevacao,
             corte: n.corte == null ? null : n.corte, peDireitoDeclarado: n.peDireitoDeclarado == null ? null : n.peDireitoDeclarado };
  }
  function porId(a, b) { var x = String(a.id), y = String(b.id); return x < y ? -1 : (x > y ? 1 : 0); }
  /* o estado das vistas 2D da obra, igual de onde quer que venha (memória ou disco) */
  function d2DaObra(obraId) {
    var e = null, id = String(obraId || "geral");
    try { var B2 = global.Bim2D; if (B2 && B2._cfg && B2._cfg.obraKey === id && B2._est) e = B2._est; } catch (x) {}
    if (!e) { try { e = JSON.parse(global.localStorage.getItem("orcapro:bim:desenho2d:" + id) || "null"); } catch (x2) { e = null; } }
    if (!e || typeof e !== "object") e = {};
    var c = JSON.parse(JSON.stringify(e));
    if (!Array.isArray(c.cortes)) c.cortes = [];
    if (!c.estilos || typeof c.estilos !== "object") c.estilos = {};
    if (!c.plantas || typeof c.plantas !== "object") c.plantas = {};
    return c;
  }

  var BimProjetosUI = {
    _proj: null,          /* o projeto aberto (ver `_abrirEstado`) */
    _inicio: null,        /* a tela inicial (div dentro do palco) */
    _ix: null,            /* o índice deste aparelho, em memória */
    _filaIx: null,
    _srvP: null,          /* o servidor local responde? (só na instalação) */
    _obraModelos: "",     /* a obra escolhida em "Modelos IFC salvos na obra" */

    /* =============================================================== ESTADO */
    aberto: function () { return !!this._proj; },
    atual: function () {
      var p = this._proj;
      return p ? { id: p.id, nome: p.nome, obraId: p.obraId, obraNome: p.obraNome, salvoEm: p.salvoEm || "", sujo: this.sujo() } : null;
    },
    /* o que está na tela do projeto aberto, reduzido a uma assinatura */
    assinaturaAtual: function () {
      var g = G(), b = B(), p = this._proj, ops = [], niv = [], mods = [];
      try { ops = (b && b.editarOps) ? b.editarOps() : []; } catch (e) {}
      try { niv = g._nivLer().map(camposNivel).sort(porId); } catch (e2) {}
      /* ⚠ o IFC que a OBRA trouxe sozinha ao abrir o projeto (Gestao._bimTrazerAusentes)
         não é alteração do projeto: sem esta exclusão, abrir o .opbim e esperar os
         modelos da obra chegarem já deixava o projeto "não salvo" (o ● e a pergunta
         ao fechar) sem a pessoa ter mexido em nada */
      var trz = (g && g._bimTrazidos && String(g._bimTrazidos.obra) === String((p ? p.obraId : (g && g._bimSel)) || "")) ? g._bimTrazidos.nomes : null;
      try { mods = ((b && b.modelos) || []).filter(function (m) { return m && !m.sintetico && !(trz && trz[String(m.nome)]); }).map(function (m) { return String(m.nome); }).sort(); } catch (e3) {}
      return P().assinatura({ ops: ops, niveis: niv, d2: P().podarVazios(d2DaObra(p ? p.obraId : (g && g._bimSel) || "geral")), modelos: mods });
    },
    /* nunca gravado = sujo (o arquivo não existe); senão, mudou desde a gravação? */
    sujo: function () {
      var p = this._proj;
      if (!p) return false;
      if (!p.salvoEm || !p.base) return true;
      try { return this.assinaturaAtual() !== p.base; } catch (e) { return true; }
    },

    /* a área de trabalho de uma obra, como está gravada (para comparar e para
       devolver no "Não salvar") */
    fotoObra: function (obraId) {
      var e = emp(), id = String(obraId || "geral"), ed = null, niv = [];
      /* ⚠ pela fonte VERDADEIRA (gravação segura, 20/12/2026): a edição que ainda espera o ocioso, ou que o disco
         recusou, é modelagem da obra. Lendo só o disco, abrir um .opbim logo depois de editar achava a obra "vazia" ou
         "já salva", pulava a cópia "Modelagem anterior" e o projeto entrava por cima da última alteração. */
      var g0 = G();
      if (g0 && g0._bimEdOpsDe) { try { ed = { ops: g0._bimEdOpsDe(id) }; } catch (x0) { ed = null; } }
      else { try { ed = global.Store.obter(e, "bim_edicoes", id); } catch (x) {} }
      try { niv = (global.Store.listar(e, "bim_niveis") || []).filter(function (n) { return n && (n.obraId || "geral") === id; }); } catch (x2) {}
      return JSON.parse(JSON.stringify({ ops: (ed && ed.ops) || [], niveis: niv.map(camposNivel).sort(porId), d2: d2DaObra(id) }));
    },
    /* a MODELAGEM da obra (operações e níveis) — o que se perderia ao substituir
       a área de trabalho, e o que a pergunta cita com números */
    assinaturaObra: function (obraId) { var f = this.fotoObra(obraId); return P().assinatura({ ops: f.ops, niveis: f.niveis }); },
    /* ⚠ a assinatura do que a cópia "Modelagem anterior" LEVA (revisão Codex v2, item 4): operações, níveis E as vistas 2D.
       Só para conferir "a obra mudou desde a cópia?" — o índice continua marcando a obra por `assinaturaObra` (pôr o 2D lá
       faria toda obra já salva parecer "não salva" depois da atualização). Sem isto, um desenho 2D feito enquanto a cópia
       gravava passava na conferência e o projeto entrava por cima dele. */
    assinaturaCopia: function (obraId) { var f = this.fotoObra(obraId); return P().assinatura({ ops: f.ops, niveis: f.niveis }) + "|2d:" + JSON.stringify(f.d2 || {}); },
    restaurarObra: function (obraId, foto) {
      if (!foto) return false;
      var e = emp(), id = String(obraId || "geral");
      /* ⚠ o retorno conta (revisão Codex v2, 20/12/2026): recusada a volta, o "Não salvar" não pode fechar dizendo que voltou */
      var okEd = false;
      try { okEd = !!global.Store.salvar(e, "bim_edicoes", { id: id, ops: foto.ops || [] }); } catch (x) { okEd = false; }
      if (!okEd) return false;
      /* os níveis também contam (revisão Codex v2): recusado o nível, a volta não está completa */
      var okNiv = true;
      try {
        var atuais = (global.Store.listar(e, "bim_niveis") || []).filter(function (n) { return n && (n.obraId || "geral") === id; }).map(function (n) { return n.id; });
        var novos = (foto.niveis || []);
        if (novos.length && global.Store.salvarVarios) {
          var ids = {}; novos.forEach(function (n) { ids[String(n.id)] = 1; });
          var sobra = atuais.filter(function (x) { return !ids[String(x)]; });
          if (global.Store.salvarVarios(e, "bim_niveis", novos) !== novos.length) okNiv = false;
          else if (sobra.length && global.Store.excluirVarios && global.Store.excluirVarios(e, "bim_niveis", sobra) === 0) okNiv = false;
        } else {
          if (atuais.length && global.Store.excluirVarios && global.Store.excluirVarios(e, "bim_niveis", atuais) === 0) okNiv = false;
          novos.forEach(function (n) { if (!global.Store.salvar(e, "bim_niveis", n)) okNiv = false; });
        }
      } catch (x2) { okNiv = false; }
      if (!okNiv) return false;
      try { global.localStorage.setItem("orcapro:bim:desenho2d:" + id, JSON.stringify(foto.d2 || {})); } catch (x3) {}
      try { var B2 = global.Bim2D; if (B2 && B2._cfg && B2._cfg.obraKey === id) { B2._est = null; B2._cache = {}; } } catch (x4) {}
      return true;
    },
    /* antes de SUBSTITUIR a modelagem de uma obra: ela está guardada num projeto? */
    conferirObra: function (obraId) {
      var f = this.fotoObra(obraId), ix = this._ix || P().indiceNormal(null);
      var tem = (f.ops || []).length > 0 || (f.niveis || []).length > 0;
      return { tem: tem, salva: !tem || ix.obras[String(obraId)] === P().assinatura({ ops: f.ops, niveis: f.niveis }), nOps: (f.ops || []).length, nNiveis: (f.niveis || []).length };
    },
    /* a pergunta antes de substituir — com o nome da cópia que vai ser feita e
       onde ela fica: o que a pessoa lê aqui é o que vai acontecer */
    _textoSubstituir: function (obraId, conf, oQue, nomeAnt) {
      var t = "A obra “" + (obraNome(obraId) || obraId) + "” já tem modelagem no BIM que não está salva em nenhum projeto: " +
        conf.nOps + " operação(ões) de modelagem e " + conf.nNiveis + " nível(is).\n\n" + oQue + " SUBSTITUI essa modelagem na obra.";
      if (!nomeAnt) return t + " Continuar?";
      return t + " Antes, ela será guardada como o projeto “" + nomeAnt + "”, " + this._ondeFica(obraId) +
        " — e aparece em Projetos recentes, na tela inicial do BIM.\n\nContinuar?";
    },
    /* onde um projeto desta obra fica guardado (para dizer na tela) */
    _ondeFica: function (obraId) {
      var s = this._srvRes, sub = P().nomeArquivo(obraNome(obraId));
      if (s && s.pasta) return "no sistema e no computador, na pasta " + s.pasta + (sub ? (String(s.pasta).indexOf("\\") >= 0 ? "\\" : "/") + sub : "");
      if (s === null) return "no sistema (e baixado como arquivo .opbim, na pasta Downloads)";
      return "no sistema e no computador";
    },
    /* o nome da cópia automática desta obra, agora (livre no índice) */
    nomeAnterior: function (obraId) {
      var id = String(obraId || "geral");
      return P().nomeLivre(this._ix, P().nomeAnterior(obraNome(id) || (id === "geral" ? "" : id), new Date()), id);
    },
    /* ⚠ NADA SE PERDE SEM VOLTA (regra da RA — revisão de 12/10/2026). Antes de
       SUBSTITUIR a modelagem de uma obra que não está em projeto nenhum (Novo
       projeto nela, Gestao._npCriar; abrir um projeto nela, `_aplicarJa`), o que
       está GRAVADO na obra — operações, níveis, vistas 2D e as famílias que as
       operações usam — vira o projeto "Modelagem anterior — <obra> — <data
       hora>" pelo MESMO caminho do Salvar (`_gravarProjeto`): sistema,
       computador e recentes. Vem do que está gravado, não da cena: na tela
       inicial a cena está vazia e a modelagem da obra só existe no disco.
       Devolve { ok, id, nome }; sem `ok`, quem chama NÃO substitui (o recado de
       erro sai daqui, com o motivo). A cópia só vale se os recentes a alcançam:
       no sistema, ou no arquivo da pasta do computador — o download da versão
       online sozinho não conta (ninguém garante que ele chegou). */
    /* o nome de uma cópia de CONFLITO ("Minha versão em conflito — <obra> — <data hora>"), livre no índice */
    nomeCopia: function (obraId, rotulo) {
      var id = String(obraId || "geral");
      var base = P().nomeAnterior(obraNome(id) || (id === "geral" ? "" : id), new Date()).replace(/^Modelagem anterior/, String(rotulo || "Cópia"));
      return P().nomeLivre(this._ix, base, id);
    },
    /* `fotoDada` (gravação segura, conflito com a nuvem): guarda ESTA foto, e não a da obra — a versão que está no disco */
    guardarAnterior: function (obraId, nome, fotoDada, obraDestino) {
      var self = this, g = G(), id = String(obraId || "geral"), nObra = obraNome(id) || "";
      var falhou = function (motivo) {
        toast("Não guardei a modelagem que está na obra “" + (nObra || id) + "”: " + motivo + ". Por isso NADA foi substituído — ela continua na obra como estava.", "erro", 12000);
        return { ok: false, motivo: motivo };
      };
      if (!g || !g._opbimMontar || !global.OpFormato || !global.BimBcf) return Promise.resolve(falhou("o formato .opbim não carregou"));
      try { g._bimEdFlush(); } catch (e0) {}
      var foto = fotoDada || this.fotoObra(id), m;
      /* `obraDestino`: o projeto nasce noutro escopo (a área de teste não é obra: a cópia dela vira projeto SEM obra) */
      var p = { id: uid(), nome: String(nome || this.nomeAnterior(id)), obraId: String(obraDestino || id), obraNome: obraDestino ? "Sem obra" : nObra, criadoEm: agora() };
      try { m = g._opbimMontar({ obraId: id, ops: foto.ops, niveis: foto.niveis, d2: foto.d2 }); }
      catch (e1) { return Promise.resolve(falhou("não consegui montar o arquivo (" + (e1 && e1.message || e1) + ")")); }
      return this._gravarProjeto(p, m, { automatico: true, assinaturaObra: obraDestino ? null : P().assinatura({ ops: foto.ops, niveis: foto.niveis }) }).then(function (r) {
        var sis = r.sistema || {}, pc = r.computador || {};
        if (!r.ok) return falhou(r.montar ? r.motivo : "no sistema, " + (sis.motivo || "falhou") + "; no computador, " + (pc.motivo || (pc.baixado ? "só baixei o arquivo, e o download não dá para conferir" : "falhou")));
        var onde = [];
        if (sis.ok) onde.push("no sistema");
        if (pc.ok && pc.arquivo) onde.push("no computador (" + (pc.caminho || pc.arquivo) + ")");
        if (pc.baixado) onde.push("baixado como .opbim (pasta Downloads)");
        toast("A modelagem que estava na obra “" + (nObra || id) + "” foi guardada como o projeto “" + p.nome + "”, " + onde.join(" e ") + ". Ela está em Projetos recentes.", "ok", 9000);
        try { if (self.inicioVisivel()) self._pintarInicio(); } catch (eP) {}
        return { ok: true, id: p.id, nome: p.nome };
      }, function (e) { return falhou(String(e && e.message || e)); });
    },

    /* ========================================================= A MODELAGEM APAGADA TEM VOLTA (26/12/2026, js/bimguarda.js) */
    /* a modelagem `ops` desta obra já é a de um projeto salvo? */
    obraSalva: function (obraId, ops) {
      var c = this.conferirObra(obraId);
      if (!c || !c.salva) return false;
      try { return JSON.stringify(this.fotoObra(obraId).ops) === JSON.stringify(ops || []); } catch (e) { return false; }
    },
    /* o Gestao avisa: uma modelagem foi apagada e a cópia está no banco. Da tela, a faixa oferece trazer de volta na hora. */
    aoApagarModelagem: function (ent, daTela) {
      this._lerApagadas();
      if (daTela && ent && ent.motivo === "apagou") this._faixaApagada(ent);
    },
    _lerApagadas: function () {
      var self = this, BG = global.BimGuarda;
      if (!BG) return Promise.resolve([]);
      return BG.listar(emp()).then(function (l) {
        self._apagadas = l;
        if (self.inicioVisivel()) self._pintarInicio();
        return l;
      });
    },
    _tirarFaixa: function () { var el = typeof document !== "undefined" ? document.getElementById("bp-apagada") : null; if (el) el.remove(); },
    _faixaApagada: function (ent) {
      if (typeof document === "undefined" || !document.body) return;
      var self = this, el = document.getElementById("bp-apagada");
      if (el) el.remove();
      el = document.createElement("div"); el.id = "bp-apagada"; el.setAttribute("role", "alert");
      el.innerHTML = "<span><b>A modelagem desta obra foi apagada.</b> Guardei uma cópia com " + ent.n + " operações neste aparelho.</span>" +
        '<button type="button" class="bp-mini bp-mini-pri" data-ap="voltar">Trazer de volta</button><button type="button" class="bp-mini" data-ap="ok">Deixar apagada</button>';
      el.addEventListener("click", function (e) {
        var b = e.target && e.target.closest ? e.target.closest("[data-ap]") : null;
        if (!b) return;
        el.remove();
        if (b.getAttribute("data-ap") === "voltar") self.trazerDeVolta(ent.id);
      });
      this._css();
      document.body.appendChild(el);
      clearTimeout(this._faixaT); this._faixaT = setTimeout(function () { try { el.remove(); } catch (e) {} }, 120000);   /* a cópia continua na tela inicial */
    },
    /* ⚠ NUNCA GRAVA POR CIMA DO QUE HÁ NA OBRA. Com a cena da obra vazia (acabou de apagar), a modelagem volta para o lugar dela;
       em qualquer outro caso ela vira um projeto à parte, com nome e data, e abre pelo caminho de sempre (que pergunta e guarda). */
    trazerDeVolta: function (id) {
      this._tirarFaixa();
      var self = this, g = G(), b = B(), BG = global.BimGuarda, e = emp();
      if (!BG || !g) return Promise.resolve(false);
      var ent = null;
      return BG.listar(e).then(function (l) { ent = l.filter(function (x) { return x.id === id; })[0] || null; return ent ? BG.obter(e, id) : null; }).then(function (foto) {
        if (!foto || !(foto.ops || []).length) { toast("Não achei esta cópia no banco deste aparelho.", "erro", 9000); self._lerApagadas(); return false; }
        var obra = String(ent.obraId || "geral"), vazia = false;
        try { vazia = String(g._bimCenaObra) === obra && !!b && !!b.editarAplicar && !(b.editarOps() || []).length && !(g._bimEdOpsDe(obra) || []).length; } catch (x) { vazia = false; }
        if (vazia) {
          b.editarAplicar(foto.ops);
          g._bimAoEditar(foto.ops);
          if (!g._bimEdFlush()) return false;   /* o recado sai do flush; a cópia continua guardada */
          toast("A modelagem voltou: " + foto.ops.length + " operações.", "ok", 8000);
          return BG.tirar(e, id).then(function () { self.esconderInicio(); self._lerApagadas(); return true; });
        }
        var semLugar = obra === "geral" || semObra(obra) || !obrasVisiveis().some(function (o) { return String(o.id) === obra; });
        var nome = P().nomeLivre(self._ix, P().nomeAnterior(ent.obraNome || obraNome(obra) || "", new Date(ent.em)).replace(/^Modelagem anterior/, "Modelagem recuperada"), obra);
        return self.guardarAnterior(obra, nome, foto, semLugar ? P().SEM_OBRA + uid() : null).then(function (r) {
          if (!r || !r.ok) return false;
          return BG.tirar(e, id).then(function () { self._lerApagadas(); return self.abrirRecente(r.id); });
        });
      });
    },
    descartarApagada: function (id) {
      var self = this, BG = global.BimGuarda;
      if (!BG || !global.confirm("Descartar esta cópia da modelagem? Depois disto ela não volta mais.")) return Promise.resolve(false);
      return BG.tirar(emp(), id).then(function () { self._lerApagadas(); return true; });
    },
    _htmlApagadas: function () {
      var l = this._apagadas || [];
      if (!l.length) return "";
      return '<section class="bp-sec bp-apagadas" data-bp-apagadas><h3>Modelagem apagada</h3><p class="bp-sub">Cópias guardadas neste aparelho antes de a modelagem sair da obra. Trazer de volta não mexe no que está na obra hoje.</p><ul class="bp-lista">' +
        l.map(function (x) {
          return "<li><b>" + esc(x.obraId === "geral" ? "Área de teste" : x.obraNome || obraNome(x.obraId) || "Projeto sem obra") + '</b> <span class="bp-sub">' + esc(quando(x.em)) + ", " + x.n + " operações" + (x.motivo === "encolheu" ? " (antes de uma redução grande)" : "") + "</span>" +
            '<span class="bp-apagada-bt"><button type="button" class="bp-mini bp-mini-pri" data-bp="trazer" data-id="' + esc(x.id) + '">Trazer de volta</button><button type="button" class="bp-mini" data-bp="descartar-apagada" data-id="' + esc(x.id) + '">Descartar</button></span></li>';
        }).join("") + "</ul></section>";
    },

    /* ========================================================= ÍNDICE */
    /* ⚠ A LEITURA ESPERA AS GRAVAÇÕES DA FILA. Lida por fora dela, uma leitura
       que começou antes de uma gravação podia terminar DEPOIS e pôr de volta na
       memória o índice antigo — medido na e2e (12/10/2026): depois do "Não
       salvar", o "Abrir projeto do sistema" achou a obra "com modelagem fora de
       projeto" e perguntou se podia substituir o que era o próprio projeto. */
    _lerIndice: function () {
      var self = this;
      /* NA fila, não só depois dela: duas que saíssem do mesmo ponto (uma
         leitura e uma gravação) ainda correriam juntas */
      this._filaIx = (this._filaIx || Promise.resolve()).then(function () { return self._lerIndiceJa(); }, function () { return self._lerIndiceJa(); });
      return this._filaIx;
    },
    _lerIndiceJa: function () {
      var self = this, e = emp();
      if (!global.Idb) { self._ix = P().indiceNormal(self._ix); return Promise.resolve(self._ix); }
      return global.Idb.get(P().chaveIndice(e)).then(function (v) { self._ix = P().indiceNormal(v || self._ix); return self._ix; },
        function () { self._ix = P().indiceNormal(self._ix); return self._ix; });
    },
    /* leitura-alteração-gravação em FILA: duas gravações seguidas (salvar e
       abrir na mesma hora) liam o índice no mesmo estado e uma apagava a outra */
    _mexerIndice: function (fn) {
      var self = this, e = emp();
      this._filaIx = (this._filaIx || Promise.resolve()).then(function () {
        return self._lerIndiceJa().then(function (ix) {
          self._ix = P().indiceNormal(fn(ix) || ix);
          if (!global.Idb) return self._ix;
          return global.Idb.set(P().chaveIndice(e), self._ix).then(function () { return self._ix; }, function () { return self._ix; });
        });
      })["catch"](function () { return self._ix; });
      return this._filaIx;
    },
    _guardarNoSistema: function (id, bytes, info) {
      if (!global.Idb) return Promise.resolve({ ok: false, motivo: "este navegador não tem o banco do aparelho" });
      return global.Idb.pronto().then(function (pronto) {
        if (!pronto) return { ok: false, motivo: "o navegador não deixou guardar neste perfil (janela anônima?)" };
        return global.Idb.set(P().chaveIdb(emp(), id), { bytes: bytes, nome: info.nome, obraId: info.obraId, salvoEm: info.salvoEm || agora() })
          .then(function () { return { ok: true }; }, function () { return { ok: false, motivo: "o banco do aparelho recusou (armazenamento cheio?)" }; });
      }, function () { return { ok: false, motivo: "o banco do aparelho não abriu" }; });
    },
    /* o servidor local (instalação de computador) responde? Na versão online não há */
    _servidor: function () {
      var self = this;
      if (this._srvP) return this._srvP;
      /* ⚠ SÓ PERGUNTA QUANDO O APP VEM DO SERVIDOR DESTA MÁQUINA. Na versão
         online (e no tablet que abre pelo IP do computador, que o servidor
         recusa) a pergunta virava um 404/403 vermelho no console a cada
         abertura do BIM — barulho que já escondeu defeito de verdade aqui
         (ver o /__device no server/static.js). */
      var h = "";
      try { h = String(global.location && global.location.hostname || "").toLowerCase(); } catch (eH) {}
      if (h !== "localhost" && h !== "127.0.0.1" && h !== "[::1]" && h !== "::1") { this._srvRes = null; this._srvP = Promise.resolve(null); return this._srvP; }
      this._srvP = (typeof fetch === "function" ? fetch("/__projetos/status", { cache: "no-store" }) : Promise.reject(new Error("sem fetch")))
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { return (j && j.ok && j.pasta) ? j : null; })["catch"](function () { return null; })
        .then(function (s) { self._srvRes = s; return s; });   /* guardado: a tela pinta sem esperar */
      return this._srvP;
    },

    /* ================================================ A CENA DO VISUALIZADOR */
    /* tira da cena TUDO o que é da obra anterior — sem gravar nada: o pendente
       sai antes para a obra DONA dele, e o que se apaga da tela não é edição */
    /* FECHAR O PROJETO (15/11/2026) — o ÚNICO lugar que tira o projeto anterior da tela; todo caminho de abrir,
       novo, área de teste e fechar passa por aqui (via `descarregarCena`, o nome antigo, que os chamadores usam).
       Roteiro do defeito (relato do Rogério): trocando de projeto, o novo abria com as abas do anterior, a seleção,
       as alças da laje com "Laje: arraste os vértices…", a ferramenta, a caixa de corte, a câmera orbitada, o
       REFAZER (refazer() no B trazia a peça do A, e o salvar a gravava na obra B), Propriedades da peça que já não
       existia e os caches da planta 2D — só os modelos e as ops saíam.
       ⚠ ORDEM: (1) o pendente vai para a obra DONA dele (flush) ANTES de tudo; (2) o resto acontece com
       `_bimCenaMuda` ligado — o que sai da tela não é edição e nada vai para o disco (ver `_bimAoEditar`);
       (3) a sessão do 3D é descartada ANTES de a cena esvaziar (BIM.descartarSessao cancela as alças do contorno
       sem concluir — concluir gravaria uma op na obra que está saindo). */
    fecharProjeto: function () {
      var g = G(), b = B();
      if (!g) return;
      this._cenaSeq = (this._cenaSeq || 0) + 1;      /* quem estava reabrindo sozinho (`retomar`) vê que a cena já é de outro */
      try { if (global.BimDelimitaUI) global.BimDelimitaUI.encerrar(); } catch (eDl) {}   /* a delimitação aberta entra na parede da obra DELA, antes do flush */
      try { g._bimEdFlush(); } catch (e0) {}
      g._bimCenaMuda = true;
      try {
        if (b) {
          try { if (b.descartarSessao) b.descartarSessao(); } catch (eS) {}
          try { if (b.editar) b.editar(false); } catch (e1) {}
        }
        try { if (g._bimVxFecharTodas) g._bimVxFecharTodas(); } catch (eV) {}   /* abas/vistas: plantas, cortes, folhas, {3D} extras */
        if (b) {
          ((b.modelos || []).slice()).forEach(function (m) { if (m && m.mid !== "edit") { try { b.removerModelo(m.mid); } catch (e2) {} } });
          try { if (b.editarAplicar) b.editarAplicar([]); } catch (e3) {}
          try { if (b.descartarSessao) b.descartarSessao(); } catch (eS2) {}   /* o editarAplicar([]) pode ter reaberto dica/seleção */
        }
        try { if (global.Bim2D && global.Bim2D.descartar) global.Bim2D.descartar(); } catch (e2d) {}   /* caches 2D e o de antemão */
      } finally { g._bimCenaMuda = false; }
      try { clearTimeout(g._bimEdSaveT); } catch (e4) {}
      g._bimEdPend = null;
      g._bimCenaObra = null;
      g._bimElementos = []; g._bimSelecao = null;
      /* a barra de status e Propriedades: o aviso da ferramenta do anterior (dura 8 s) e a peça dele saem já */
      try {
        var sh = global.BimShell;
        if (sh && sh._raiz) { if (sh._avisoT) clearTimeout(sh._avisoT); sh._erroAte = 0; sh.status("Pronto"); sh.pintarProps(null); }
      } catch (eSh) {}
      try { g._bimCascaContexto(); } catch (e5) {}
    },
    descarregarCena: function () { return this.fecharProjeto(); },
    /* ABRIR NA PLANTA (15/11/2026, pedido do Rogério): o projeto abre com DUAS abas — "Planta baixa — <1º pavimento>"
       ATIVA e o {3D} — também com volumetria. Sem nível não há planta: fica o {3D}. */
    _abrirPlantaDoProjeto: function () {
      var g = G();
      try { if (g && g._tplIniAbrirPlanta) return g._tplIniAbrirPlanta(null); } catch (e) {}
      return null;
    },
    /* quem começa a trabalhar sem projeto (um comando da fita, um modelo que
       chegou) entra na área de trabalho da obra do alto — a de sempre. ⚠ A
       modelagem guardada nela entra ANTES: a primeira edição numa cena vazia
       gravaria por cima dela. */
    entrarSemProjeto: function () {
      var g = G(), b = B();
      if (!g || g._bimCenaObra != null) return;
      var chave = g._bimSel || "geral", ops = [];
      try { ops = g._bimEdOpsDe ? g._bimEdOpsDe(chave) : (((global.Store.obter(emp(), "bim_edicoes", chave)) || {}).ops || []); } catch (e) {}
      try {
        var vivas = (b && b.editarOps) ? b.editarOps() : [];
        /* ⚠ JUNTA, não troca: quem chega aqui pelo aoMudarCena JÁ desenhou na cena (op que não passou pela fita:
           IA, cálculo, API). Trocar pela modelagem guardada APAGAVA esse trabalho — com a guardada vazia, a
           cena inteira sumia (achado no gate da 1.2.132: 14 e2e do BIM com 0 peças depois de criar). A guardada
           entra primeiro; das vivas, só as que ela ainda não tem (mesmo id = a mesma op). */
        if (b && b.editarAplicar && ops.length && JSON.stringify(vivas) !== JSON.stringify(ops)) {
          /* ⚠ A MESMA OP SEM id (matriz, cópia — 19/10/2026): o "mesmo id" deixava passar TODA op sem id, e ela
             entrava de novo a cada junção. E O DONO VEM ANTES DO editarAplicar: montar a cena avisa o aoMudarCena,
             que chamava esta função de novo com a cena ainda "sem dono" — laço que somava as cópias sem fim
             (a área de teste do Rogério chegou a 11.622 ops, 1.049 vezes o mesmo bloco, e travava ao abrir). */
          var ja = {}; ops.forEach(function (o) { if (o) ja[o.id != null ? "#" + o.id : JSON.stringify(o)] = 1; });
          g._bimCenaObra = chave;
          b.editarAplicar(ops.concat(vivas.filter(function (o) { return !o || !ja[o.id != null ? "#" + o.id : JSON.stringify(o)]; })));
        }
      } catch (e2) {}
      g._bimCenaObra = chave;
    },

    /* ======================================= GANCHOS DO Gestao (montagem) */
    /* chamado na montagem do visualizador, ANTES do replay da obra.
       Devolve true quando o replay de sempre (a área de trabalho da obra do
       alto) deve acontecer. */
    antesDoReplay: function (g) {
      var chave = g._bimSel || "geral";
      if (this._proj) {
        if (String(this._proj.obraId) === String(g._bimSel || "")) return false;   /* a cena é do projeto aberto */
        /* a obra mudou por fora com um projeto aberto (outra tela mexeu no alto):
           a cena é do projeto, não da obra nova — fecha sem gravar por cima */
        this._proj = null;
      }
      var dono = g._bimCenaObra;
      /* ⚠ CENA DE OUTRA OBRA: sai inteira antes de qualquer gravação (ver o
         cabeçalho). Era aqui que a modelagem de uma obra ia parar na outra. */
      if (dono != null && dono !== chave) { this.descarregarCena(); dono = null; }
      if (dono === chave) return true;            /* a mesma obra de antes: confere salvo × vivo, como sempre */
      if (g._bimSel) return true;                 /* obra posta no alto por outra tela: a área de trabalho dela abre, como sempre */
      return false;                               /* a tela inicial: nada carrega */
    },
    /* depois da montagem: a tela inicial (se nada estiver aberto) e o título */
    aoMontar: function (g) {
      this._G = g;
      var self = this, b = B(), vazia = true;
      try { vazia = !((b && b.modelos) || []).length && !((b && b.editarOps) ? b.editarOps() : []).length; } catch (e) {}
      if (!this._proj && vazia) { this.mostrarInicio(); this._talvezCasaReferencia(); } else this.esconderInicio();
      this.pintarTitulo();
      if (!this._unloadLigado && global.addEventListener) {
        this._unloadLigado = true;
        /* fechar a aba com projeto alterado: o navegador pergunta (salvar daqui
           não dá — a gravação é assíncrona e a página já está indo embora) */
        global.addEventListener("beforeunload", function (ev) {
          /* a recarga pedida pelo próprio app (versão nova, memória) não pergunta: a modelagem está gravada na obra e a
             página volta com o projeto aberto e alterado (js/retomar.js) */
          try { if (global.Retomar && global.Retomar._motivo) return; } catch (eRt) {}
          try { if (self._proj && global.App && global.App.view === "bim" && !global.App._demoCasa && self.sujo()) { ev.preventDefault(); ev.returnValue = ""; return ""; } } catch (e) {}
        });
      }
    },
    /* um modelo entrou ou saiu da cena */
    aoMudarCena: function () {
      var g = G();
      if (this._abrindo || (g && g._bimCenaMuda)) return;
      var b = B(), n = 0;
      try { n = ((b && b.modelos) || []).length; } catch (e) {}
      if (n && !this._proj && this.inicioVisivel()) { this.entrarSemProjeto(); this.esconderInicio(); }
      this._agendarTitulo();
    },
    aoEditar: function () { this._agendarTitulo(); },
    aoTrocarObra: function () { if (this.inicioVisivel()) this._pintarInicio(); this.pintarTitulo(); },
    /* a fita: abrir, salvar e novo passam por aqui; e QUALQUER comando com a
       tela inicial na frente é a pessoa começando a trabalhar sem projeto */
    registrar: function (reg, g) {
      var self = this;
      this._G = g;
      var origSalvar = reg["salvar-modelo"], origOpbim = reg["salvar-opbim"];
      reg["novo-projeto"] = function () { self.novo(); return true; };
      reg["abrir-opbim"] = function () { self.abrirProjeto(); return true; };
      /* com projeto aberto, Salvar é salvar o PROJETO; sem projeto, o de sempre
         (guardar na obra / baixar o .opbim da cena) */
      reg["salvar-modelo"] = function (e) { if (self._proj) { self.salvar(); return true; } return origSalvar ? origSalvar(e) : false; };
      reg["salvar-opbim"] = function (e) { if (self._proj) { self.salvar(); return true; } return origOpbim ? origOpbim(e) : false; };
      /* os que abrem uma janela de arquivo ou um diálogo ficam de fora: a pessoa
         pode desistir, e a tela inicial tem de continuar ali */
      var DIALOGO = { "novo-projeto": 1, "abrir-opbim": 1, "salvar-opbim": 1, "salvar-modelo": 1, "abrir-ifc": 1, "arquivo-obra": 1,
        "importar-outros": 1, "templates": 1, "gerar-volumetria": 1, "exportar-ifc": 1, "exportar-revit": 1, "enviar-sketchup": 1 };
      Object.keys(reg).forEach(function (k) {
        var f = reg[k];
        if (typeof f !== "function" || DIALOGO[k]) return;
        reg[k] = function () { try { self.antesDoComando(k); } catch (eA) {} return f.apply(this, arguments); };
      });
    },
    antesDoComando: function () {
      if (!this.inicioVisivel()) return;
      if (!this._proj) this.entrarSemProjeto();
      this.esconderInicio();
    },
    /* App._navegar: sair do BIM com o projeto alterado pergunta antes */
    antesDeSair: function (destino) {
      var self = this;
      if (!this._proj) return true;
      if (!this.sujo()) { this.fechar({ semInicio: true }); return true; }
      this._perguntarSalvar(this._proj, function (escolha) {
        if (escolha === "cancelar") return;
        var ir = function () { try { if (global.App && global.App._navegar) global.App._navegar(destino); } catch (e) {} };
        if (escolha === "nao") { if (self.descartar() === false) return; self.fechar({ semInicio: true }); ir(); return; }
        self.salvar().then(function (r) { if (r && r.ok) { self.fechar({ semInicio: true }); ir(); } });
      });
      return false;
    },
    _perguntarSalvar: function (p, cb) {
      var corpo = '<p data-bp-pergunta style="margin:0 0 8px;font-size:14.5px">Salvar as alterações em <b>' + esc(p.nome) + "</b>?</p>" +
        '<p class="muted" style="margin:0;font-size:12.5px">' + (p.salvoEm && p.salvo
          ? "Se não salvar, o projeto e a obra “" + esc(p.obraNome) + "” voltam ao que estava na última gravação (" + esc(quando(p.salvoEm)) + ")."
          : !p.salvo
          /* retomado depois de uma recarga sem a foto da obra (ver `retomar`): o "Não salvar" não tem para onde voltar e não mexe na obra */
          ? (p.salvoEm ? "" : "Este projeto ainda não foi salvo nenhuma vez. ") + "Se não salvar, o arquivo do projeto fica como está; a modelagem fica guardada na obra “" + esc(p.obraNome) + "”."
          : "Este projeto ainda não foi salvo nenhuma vez. Se não salvar, ele não vai para os recentes e a obra “" + esc(p.obraNome) + "” volta ao que era antes dele.") + "</p>";
      global.UI.modal("Projeto BIM", corpo, [
        { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); cb("cancelar"); } },
        { texto: "Não salvar", classe: "", onClick: function () { global.UI.fecharModal(); cb("nao"); } },
        { texto: "Salvar", classe: "primary", onClick: function () { global.UI.fecharModal(); cb("salvar"); } }
      ]);
    },
    /* fecha o projeto aberto perguntando, se precisar, e só então segue */
    _fecharComPergunta: function (seguir, desistiu) {
      var self = this, p = this._proj;
      if (!p) { seguir(); return; }
      try { if (global.BimDelimitaUI) global.BimDelimitaUI.encerrar(); } catch (eDl) {}   /* antes de perguntar: o desenho da aba de delimitar também conta como alteração */
      if (!this.sujo()) { this.fechar({ semInicio: true }); seguir(); return; }
      this._perguntarSalvar(p, function (escolha) {
        if (escolha === "cancelar") { if (desistiu) desistiu(); return; }
        if (escolha === "nao") { if (self.descartar() === false) { if (desistiu) desistiu(); return; } self.fechar({ semInicio: true }); seguir(); return; }
        self.salvar().then(function (r) {
          if (r && r.ok) { self.fechar({ semInicio: true }); seguir(); } else if (desistiu) desistiu();
        });
      });
    },

    /* ============================================== ABRIR / FECHAR O PROJETO */
    /* o "Não salvar": a obra volta ao que estava na última gravação do projeto
       (ou ao que era antes do projeto novo) */
    descartar: function () {
      var p = this._proj;
      if (!p || !p.salvo) return true;
      /* ⚠ ORDEM (revisão Codex v2, 20/12/2026): a obra volta ao salvo PRIMEIRO; só com a volta gravada a edição da
         memória (pendência e o que o disco recusou) é descartada — senão `_bimEdOpsDe` a traria de volta. Recusada a
         volta, nada é descartado e quem chamou NÃO fecha o projeto: a tela diz o que continua na obra. */
      var g = G();
      if (!this.restaurarObra(p.obraId, p.salvo)) {
        toast("Não consegui voltar a obra ao que estava salvo em “" + p.nome + "”: o armazenamento recusou a gravação. NADA foi descartado: a modelagem da tela continua aberta e o OrçaPRO segue tentando gravá-la. Faça o Backup ou salve o projeto antes de sair.", "erro", 15000);
        return false;
      }
      try { if (g && g._bimEdDescartar) g._bimEdDescartar([String(p.obraId || "geral")], emp()); } catch (e) {}
      if (p.salvoEm) {
        var ass = this.assinaturaObra(p.obraId);
        this._mexerIndice(function (ix) { return P().marcarObra(ix, p.obraId, ass); });
      }
    },
    fechar: function (opts) {
      var g = G();
      this.descarregarCena();
      this._proj = null;
      if (g) {
        /* a obra do alto volta a ser nenhuma — sem trazer a área de trabalho
           "sem obra" para a cena (a tela inicial é vazia) */
        try { g.bimTrocaObra("", { semCena: true }); } catch (e) {}
        g._bimCenaObra = null;
      }
      this.pintarTitulo();
      if (!(opts && opts.semInicio) && global.App && global.App.view === "bim") this.mostrarInicio();
    },
    /* o projeto novo acabou de nascer (Gestao._npCriar) */
    prepararNovo: function (g, obraId) {
      this.descarregarCena();
      if (String(g._bimSel || "") !== String(obraId)) g.bimTrocaObra(obraId, { semCena: true });
      g._bimCenaObra = obraId;
    },
    criado: function (g, info) {
      var self = this;
      this._proj = { id: info.id || uid(), nome: info.nome, obraId: info.obraId, obraNome: info.obraNome || obraNome(info.obraId), criadoEm: agora(), salvoEm: "", base: null, salvo: info.foto || null, cotasAutoNovo: true };
      /* sem obra: a pasta escolhida no diálogo ("" = Área de Trabalho\<nome>) */
      if (semObra(info.obraId)) this._proj.pasta = String(info.pasta || "");
      g._bimCenaObra = info.obraId;
      this.esconderInicio();
      this.pintarTitulo();
      this._lerIndice().then(function () { self.pintarTitulo(); });
      return this._proj;
    },
    /* opts.tpl: o template de início já marcado (o cartão da tela inicial, js/bimtplinicio.js) */
    novo: function (opts) {
      var g = G();
      if (!g) return false;
      this._fecharComPergunta(function () { g._novoProjeto(opts); });
      return true;
    },
    /* ============================================ PROJETO EXEMPLO COMPLETO (25/10/2026)
       Pedido do Rogério: "deixe como MODELO PADRÃO de obra, para o usuário ver como modelo e para eu mostrar um exemplo de
       projeto feito no sistema, com tudo mesmo". O exemplo é gerado pelos COMANDOS do sistema (tools/gerar-projeto-modelo.js →
       bim/exemplos/projeto-exemplo-completo.json: as ops do modelo e a auditoria da geração).
       ⚠ Abre numa obra de EXEMPLO própria (id fixo, nome "EXEMPLO — …", sem cliente, sem valor) — NUNCA na obra que está no
       alto: o exemplo não se mistura com obra de cliente. O .opbim é montado aqui com as ops e os níveis do template Universal
       (Térreo + Cobertura) e entra pelo MESMO caminho do "Abrir projeto" (abrirBytes: pergunta antes de fechar o que está
       aberto, guarda a modelagem que já estiver na obra de exemplo). Depois: as pranchas de arquitetura nas abas de folha (a
       Prancha Viva usa as mesmas), a cena de apresentação (fachada e sala) e a divisão A-1 do incêndio. `o.cliente`: abre a
       Prancha Viva por cima. Devolve uma Promise<boolean>. */
    abrirExemplo: function (o) {
      var self = this, g = G();
      o = o || {};
      if (!g || !global.OpFormato || !global.BimBcf || !g._opbimMontar) { toast("O formato .opbim não carregou: não consigo abrir o exemplo.", "erro"); return Promise.resolve(false); }
      if (this._exemploAbrindo) return this._exemploAbrindo;
      toast(o.referencia ? "Abrindo o projeto de referência: uma casa de dois pavimentos com todas as disciplinas…" : "Abrindo o projeto exemplo…", "ok", 4000);
      var arquivo = String(o.arquivo || "bim/exemplos/projeto-exemplo-completo.json");
      this._exemploAbrindo = global.fetch(arquivo, { cache: "no-cache" }).then(function (r) {
        if (!r.ok) throw new Error("o arquivo do exemplo não veio (HTTP " + r.status + ")");
        return r.json();
      }).then(function (ex) {
        if (!ex || ex.formato !== "orcapro-projeto-exemplo" || !Array.isArray(ex.ops)) throw new Error("arquivo do exemplo inválido");
        var ob = self._obraExemplo(ex.obra || {});
        if (!ob) throw new Error("não consegui criar a obra de exemplo");
        /* a casa de referência (bim/exemplos/projeto-vitrine.json) traz os PRÓPRIOS níveis (Térreo e 1º pavimento); o exemplo térreo, nenhum: Universal */
        var niveis = self._niveisExemplo(ob.id, ex.niveis), m = g._opbimMontar({ obraId: ob.id, ops: ex.ops, niveis: niveis, d2: null });
        m.proj.nome = String(ex.nome || "Projeto exemplo");
        m.proj.extras = m.proj.extras || {};
        m.proj.extras["projeto-bim.json"] = { formato: 1, id: String(ex.id || "projeto-exemplo-completo"), nome: m.proj.nome, obraId: ob.id, obraNome: ob.nome, criadoEm: "", salvoEm: "" };
        var bytes = global.OpFormato.projetoParaZip(m.proj, g._opMeta(), global.BimBcf.zipEscrever);
        /* as PRANCHAS PRONTAS da casa (bim/exemplos/projeto-vitrine-pranchas.json.gz, tools/gerar-casa-referencia-pranchas.js): baixam junto com a abertura */
        var prontasP = ex.abrir && ex.abrir.pranchasProntas ? self._lerPranchasProntas(String(ex.abrir.pranchasProntas)) : Promise.resolve(null);
        return self.abrirBytes(bytes, { obraId: ob.id, obraNome: ob.nome, nome: m.proj.nome }).then(function (ok) {
          return prontasP.then(function (pk) { return { ok: ok, pk: pk }; });
        }).then(function (par) {
          if (!par.ok) return false;
          var t0 = Date.now(), r = self._depoisDoExemplo(ob.id, ex, par.pk);
          r.ms = Date.now() - t0;
          try { global.BimProjetosUI._exemploRel = r; } catch (eRel) {}
          /* o que o exemplo gera ao abrir (as vistas de corte e as pranchas ligadas) é parte do exemplo como ele abre: a marca
             de "sem alteração" passa a ser esta — senão abrir o exemplo de novo (ou o "Mostrar ao cliente") perguntava "Salvar
             as alterações?" de algo que o usuário não fez (e2e, 25/10/2026) */
          self._exemploLimpo(ob.id);
          if (!o.silencioso) toast((o.referencia ? "Projeto de referência" : "Projeto exemplo") + " aberto na obra “" + ob.nome + "”: " + (r.folhas ? r.folhas + " pranchas de arquitetura, " : "") + (r.hidro ? r.hidro + " pranchas do hidrossanitário, " : "") + (r.ele ? r.ele + " pranchas da elétrica, " : "") +
            (r.clim ? r.clim + " pranchas da climatização, " : "") + (r.ligadas ? r.ligadas + " folhas ligadas ao 3D, " : "") + (r.cena ? "a cena de apresentação, " : "") +
            "o orçamento pelo modelo e os auditores de cada disciplina prontos. Nada disso entra nas suas obras.", "ok", 9000);
          /* gerar as pranchas abre a 1ª folha numa aba: o exemplo abre no 3D, de frente para a casa (a folha fica na barra) */
          try { if (global.BimShell && global.BimShell.abrirDoc) global.BimShell.abrirDoc("3d"); } catch (e3) {}
          try { if (global.BIM && global.BIM.aplicarVista) global.BIM.aplicarVista({ camera: self._cameraEntrada(ex.abrir && ex.abrir.camera) }, {}); } catch (eV) {}
          /* vista de apresentação (regra RA, 04/12/2026): a casa abre sem grade e no fundo branco — só nesta sessão (BIM.fundoSessao não
             grava a preferência da pessoa, a de todos os projetos dela); volta sozinha quando a casa deixa de ser o projeto (pintarTitulo) */
          if (ex.abrir && ex.abrir.vista) { try { if (global.BIM && global.BIM.fundoSessao && global.BIM.fundoSessao(ex.abrir.vista)) self._fundoRef = String(ob.id); } catch (eFs) {} }
          if (o.referencia) self._faixaReferencia(true);
          if (o.cliente && global.BimShell) {
            /* ⚠ SEM o módulo Prancha Viva liberado (regra de 24/10/2026: a vitalícia e o plano NativBIM em dia recebem; o teste do módulo também) o
               exemplo NÃO gera folha ligada ao 3D — antes o "Mostrar ao cliente" abria, calado, numa folha sem ligação com o modelo. Agora diz o
               que falta, por escrito, e fica no visor 3D comum, de frente para a casa (aberto logo acima). */
            var MPv = global.PranchaVivaModulo, gPv = MPv && MPv.guarda ? MPv.guarda("abrir") : { ok: false, motivo: "O módulo Prancha Viva não carregou." };
            if (!gPv.ok) { self._avisoSemPranchaViva(gPv); return true; }
            try { global.BimShell.executar("prancha-viva"); } catch (ePv) {}
            /* para o cliente, abre na primeira folha LIGADA ao 3D (a planta do térreo): as de arquitetura vêm antes na lista
               e são imagem — "sem ligação com o modelo" justamente no que se quer mostrar */
            var PVU = global.PranchaVivaUI, kk = 0, lig = function () {
              var st = PVU && PVU._st;
              if (st && st.folhas && st.folhas.length) {
                var ix = -1; st.folhas.some(function (f, i) { if (f && f.nLig > 0) { ix = i; return true; } return false; });
                if (ix > 0 && st.atual !== ix && PVU.abrirFolha) { try { PVU.abrirFolha(ix); } catch (eF) {} }
                return;
              }
              if (++kk < 60) global.setTimeout(lig, 150);
            };
            global.setTimeout(lig, 150);
          }
          return true;
        });
      }).then(function (ok) { self._exemploAbrindo = null; return ok; }, function (e) {
        self._exemploAbrindo = null;
        toast("Não abri o projeto exemplo: " + (e && e.message || e) + ".", "erro", 9000);
        return false;
      });
      return this._exemploAbrindo;
    },
    /* ============================================ CASA DE REFERÊNCIA (04/12/2026) — ver o cabeçalho */
    CASA_REF: "bim/exemplos/projeto-vitrine.json",
    CASA_REF_OBRA: "exemplo-vitrine",
    CHAVE_CASA_REF: "orcapro:bim:casa-ref:aberta:",
    CHAVE_CASA_REF_FORCAR: "orcapro:bim:casa-ref:forcar",
    abrirReferencia: function (o) {
      o = o || {};
      return this.abrirExemplo({ arquivo: this.CASA_REF, referencia: true, cliente: !!o.cliente });
    },
    /* a REGRA (pura): s = { projetoAberto, carregando, cenaCheia, obraNoAlto, projetos, edicoes, modelos, jaAbriu, automatizado, forcado } → { abrir, motivo } */
    regraCasaReferencia: function (s) {
      s = s || {};
      if (s.demoCasa) return { abrir: false, motivo: "a demonstração 3D abre a casa ela mesma (js/demo3d.js)" };
      if (s.automatizado && !s.forcado) return { abrir: false, motivo: "navegador sem tela (automação)" };
      if (s.jaAbriu) return { abrir: false, motivo: "já abriu uma vez para este usuário" };
      if (s.projetoAberto) return { abrir: false, motivo: "há um projeto aberto" };
      if (s.carregando) return { abrir: false, motivo: "há um projeto sendo aberto" };
      if (s.cenaCheia) return { abrir: false, motivo: "há modelo na tela" };
      if (s.obraNoAlto) return { abrir: false, motivo: "há uma obra escolhida no alto" };
      if ((+s.projetos || 0) > 0) return { abrir: false, motivo: "há projeto BIM neste aparelho" };
      if ((+s.edicoes || 0) > 0) return { abrir: false, motivo: "há modelagem guardada numa obra" };
      if ((+s.modelos || 0) > 0) return { abrir: false, motivo: "há modelo IFC guardado numa obra" };
      return { abrir: true, motivo: "primeira vez, sem projeto nenhum" };
    },
    _usuarioCasaRef: function () {
      var u = null; try { u = global.Auth && global.Auth.usuario ? global.Auth.usuario() : null; } catch (e) { u = null; }
      return String((u && (u.email || u.id || u.login)) || emp() || "anonimo").toLowerCase();
    },
    _estadoCasaRef: function (ix) {
      var g = G(), b = B(), e = emp(), s = { projetoAberto: !!this._proj, carregando: !!(this._abrindo || this._exemploAbrindo || (g && g._bimCenaMuda)), cenaCheia: false, obraNoAlto: !!(g && g._bimSel), projetos: 0, edicoes: 0, modelos: 0, jaAbriu: false, automatizado: false, forcado: false };
      try { s.cenaCheia = !!(((b && b.modelos) || []).length || ((b && b.editarOps) ? b.editarOps() : []).length); } catch (e0) {}
      try { s.projetos = (P().indiceNormal(ix || this._ix || null).projetos || []).length; } catch (e1) {}
      try { s.edicoes = (global.Store.listar(e, "bim_edicoes") || []).filter(function (r) { return r && Array.isArray(r.ops) && r.ops.length; }).length; } catch (e2) {}
      try { s.modelos = (global.Store.listar(e, "bim_modelos") || []).length; } catch (e3) {}
      try { s.jaAbriu = !!global.localStorage.getItem(this.CHAVE_CASA_REF + this._usuarioCasaRef()); } catch (e4) {}
      try { var nv = global.navigator || {}; s.automatizado = !!nv.webdriver || /HeadlessChrome/.test(String(nv.userAgent || "")); } catch (e5) {}
      try { s.forcado = global.localStorage.getItem(this.CHAVE_CASA_REF_FORCAR) === "1"; } catch (e6) {}
      try { s.demoCasa = !!(global.Demo3d && global.Demo3d.ativa()); } catch (e7) {}
      return s;
    },
    /* na montagem do BIM, com a tela inicial na frente: lê o índice (assíncrono), aplica a regra e, se for a primeira vez, MARCA e abre */
    _talvezCasaReferencia: function () {
      var self = this;
      if (this._casaRefVisto) return Promise.resolve(false);
      this._casaRefVisto = true;   /* uma tentativa por carga da página */
      return this._lerIndice().then(function (ix) {
        var s = self._estadoCasaRef(ix), r = self.regraCasaReferencia(s);
        self._casaRefDecisao = { estado: s, regra: r };
        if (!r.abrir || !self.inicioVisivel()) return false;   /* a pessoa já escolheu outra coisa enquanto o índice era lido */
        /* ⚠ revisão do Codex (04/12/2026): o estado e a regra são AVALIADOS DE NOVO aqui, no mesmo tique e logo antes de marcar e abrir, com o
           índice ATUAL (self._ix: um projeto gravado/aberto durante a leitura entra nele) e o "sendo aberto" (_abrindo, _exemploAbrindo, troca de
           cena) — se algo mudou, não abre nem marca: nunca por cima do que a pessoa abriu */
        var s2 = self._estadoCasaRef(self._ix || ix), r2 = self.regraCasaReferencia(s2);
        if (!r2.abrir) { self._casaRefDecisao = { estado: s2, regra: r2, mudouNaLeitura: true }; return false; }
        try { global.localStorage.setItem(self.CHAVE_CASA_REF + self._usuarioCasaRef(), new Date().toISOString()); } catch (eM) {}
        try { if (global.Auditoria && global.Auditoria.registrar) global.Auditoria.registrar("bim", "casa-referencia-auto", { motivo: r.motivo }); } catch (eA) {}
        return self.abrirReferencia({});
      }, function () { return false; });
    },
    /* a câmera de entrada: a do arquivo (a casa: de frente, um pouco da esquerda); tela em pé (celular) recua a câmera ao longo da
       visada e abre o campo de visão, para a casa caber na largura como numa tela 16:9. Sem câmera no arquivo: a do exemplo térreo. */
    _cameraEntrada: function (cam) {
      if (!cam || !Array.isArray(cam.pos) || !Array.isArray(cam.alvo)) return { pos: [24, 13, 36], alvo: [6, 1, 14], up: [0, 1, 0], fov: 45 };
      var c = { pos: cam.pos.slice(), alvo: cam.alvo.slice(), up: [0, 1, 0], fov: +cam.fov || 45 }, asp = 16 / 9;
      try { var cv = document.getElementById("bim-canvas"), w = cv && cv.clientWidth || global.innerWidth, h = cv && cv.clientHeight || global.innerHeight; if (w > 0 && h > 0) asp = w / h; } catch (e) {}
      if (asp < 1.3) {
        var fovN = Math.min(60, c.fov * 1.6), quer = Math.tan(c.fov * Math.PI / 360) * (16 / 9), tem = Math.tan(fovN * Math.PI / 360) * asp, k = Math.max(1, quer / tem);
        c.fov = Math.round(fovN * 10) / 10;
        c.pos = [0, 1, 2].map(function (i) { return Math.round((c.alvo[i] + (cam.pos[i] - c.alvo[i]) * (i === 1 ? 1 : k)) * 100) / 100; });
      }
      return c;
    },
    /* a faixa "Projeto de referência" EMBAIXO, no meio do palco (em cima ela tampava a barra da folha e, no celular, os botões Órbita/Voo), com "Começar o meu projeto" (Novo projeto). Sai sozinha quando o projeto aberto deixa de ser a casa. */
    _faixaReferencia: function (on) {
      var host = this._host(), self = this, el = this._faixaRef;
      if (!on || !host) { if (el && el.parentNode) el.parentNode.removeChild(el); this._faixaRef = null; return false; }
      this._css();
      if (!el || !host.contains(el)) {
        el = document.createElement("div");
        el.className = "bp-ref-faixa";
        el.setAttribute("data-bp-ref-faixa", "1");
        el.setAttribute("role", "region");
        el.setAttribute("aria-label", "Projeto de referência");
        host.appendChild(el);
        this._faixaRef = el;
        el.addEventListener("click", function (e) {
          var bt = e.target && e.target.closest ? e.target.closest("[data-bp-ref]") : null;
          if (!bt) return;
          var a = bt.getAttribute("data-bp-ref");
          if (a === "comecar") self.novo();
          else if (a === "fechar") self._faixaReferencia(false);
        });
      }
      el.innerHTML = '<span class="bp-ref-tag">' + ico("obra", 15) + "Projeto de referência</span>" +
        '<span class="bp-ref-tx">Casa de dois pavimentos feita no NativBIM, com as pranchas de todas as disciplinas na barra de folhas. Navegue à vontade: nada daqui entra nas suas obras.</span>' +
        '<button type="button" class="bp-mini bp-mini-pri bp-ref-bt" data-bp-ref="comecar">Começar o meu projeto</button>' +
        '<button type="button" class="bp-ref-x" data-bp-ref="fechar" aria-label="Fechar o aviso" title="Fechar o aviso">×</button>';
      return true;
    },
    /* o que o exemplo gera ao abrir é o exemplo como ele abre: a marca de "sem alteração" passa a ser esta */
    _exemploLimpo: function (obraId) {
      try { if (this._proj && String(this._proj.obraId) === String(obraId)) { this._proj.base = this.assinaturaAtual(); this._proj.salvo = this.fotoObra(obraId); if (this.pintarTitulo) this.pintarTitulo(); } } catch (eB) {}
    },
    /* ---------------- PRANCHAS PRONTAS da casa de referência (o porquê: tools/lib-casa-referencia-pranchas.js — gerar na abertura levava 91 s e 1 GB)
       O pacote é um .json.gz; o navegador descomprime com DecompressionStream. Se o servidor já mandou descomprimido, lê direto. */
    CASA_REF_PRANCHAS: "bim/exemplos/projeto-vitrine-pranchas.json.gz",
    _lerPranchasProntas: function (url) {
      if (!global.fetch) return Promise.resolve(null);
      return global.fetch(url, { cache: "no-cache" }).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.arrayBuffer();
      }).then(function (buf) {
        var u8 = new Uint8Array(buf);
        if (u8.length > 2 && u8[0] === 0x1f && u8[1] === 0x8b) {
          if (typeof DecompressionStream === "undefined") throw new Error("este navegador não descomprime .gz");
          return new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream("gzip"))).json();
        }
        return JSON.parse(new TextDecoder("utf-8").decode(u8));
      }).then(function (pk) { return pk && pk.formato === "orcapro-pranchas-prontas" && Array.isArray(pk.registros) ? pk : null; }, function () { return null; });
    },
    /* as imagens (SVG) viram endereços blob: na memória do navegador (o texto sai do pacote em seguida) */
    _imagensProntas: function (pk) {
      var BF = global.BimFolhaUI; if (!BF || !global.URL || !global.URL.createObjectURL) return 0;
      var ext = BF._imagensExternas = BF._imagensExternas || {}, n = 0;
      pk.registros.forEach(function (rg) {
        (rg.folhas || []).forEach(function (f) {
          if (!f.svg) return;
          var k = "refsvg:" + f.numero;
          try { if (/^blob:/.test(String(ext[k] || ""))) global.URL.revokeObjectURL(ext[k]); } catch (eR) {}
          ext[k] = global.URL.createObjectURL(new Blob([f.svg], { type: "image/svg+xml" }));
          f.svg = null; n++;
        });
      });
      return n;
    },
    /* põe os registros das folhas-imagem na barra de folhas da obra de exemplo (um por disciplina, idempotente: abrir de novo substitui) */
    _instalarPranchasProntas: function (obraId, pk, out) {
      var BF = global.BimFolhaUI;
      if (!BF || !BF.salvarRegistro || !BF.registros || !pk || pk.obra !== String(obraId).replace(/^.*::/, "")) return false;
      if (!this._imagensProntas(pk)) return false;
      var regs = BF.registros(), n = {}, avisos = [];
      pk.registros.forEach(function (rg) {
        var fs0 = rg.folhas || []; if (!fs0.length) return;
        var exist = regs.filter(function (x) { return x && x.origem === rg.origem && String(x.obraId || obraId) === String(obraId); })[0] || null;
        var reg = { nome: rg.nome, origem: rg.origem, formato: fs0[0].formato, orientacao: "paisagem", carimbo: { modelo: "RA" }, obraId: obraId, pronta: true,
                    folhas: fs0.map(function (f, i) { return { id: rg.origem + "-" + f.id, conteudo: f.numero + " - " + f.titulo, escala: f.escala, blocos: [], imagemInteira: "refsvg:" + f.numero, n: i + 1, formato: f.formato }; }) };
        if (exist && exist.id) { reg.id = exist.id; reg.criadoEm = exist.criadoEm; }
        var mg = (global.Prancha || require("./prancha.js")).manterDesenho(reg, exist);   /* abrir o exemplo de novo não apaga o que foi desenhado nele */
        if (BF.salvarRegistro(mg.reg)) { n[rg.origem] = fs0.length; avisos = avisos.concat(mg.avisos); }
      });
      if (avisos.length) toast((global.Prancha || require("./prancha.js")).textoAvisosDesenho(avisos, true), "aviso", 12000);
      var v = pk.verificacao || {};
      out.folhas = n.arq || 0; out.hidro = n.hidro || 0; out.ele = n.ele || 0; out.clim = n.clim || 0; out.prontas = true;
      out.sobreposicao = { arq: v.arq, hidro: v.hidro, ele: v.ele, clim: v.clim };
      try { if (BF._repintarTodas) BF._repintarTodas(); if (BF._renomearAbas) BF._renomearAbas(); } catch (eP) {}
      return !!(out.folhas || out.hidro || out.ele || out.clim);
    },
    /* recarregada a página com a casa aberta, as imagens não estão na memória: o refazedor "refsvg" (js/bimfolhaui.js) pede o pacote de novo */
    _refazerProntas: function () {
      var self = this;
      if (!this._prontasVindo) {
        this._prontasVindo = this._lerPranchasProntas(this.CASA_REF_PRANCHAS).then(function (pk) {
          self._prontasVindo = null;
          if (!pk || !self._imagensProntas(pk)) return false;
          var BF = global.BimFolhaUI;
          try { Object.keys(BF._telas || {}).forEach(function (id) { var t = BF._telas[id]; if (t) { t.refazerFalhou = null; t.refazendo = false; BF.pintar(id); } }); } catch (eT) {}
          return true;
        });
      }
      return { ok: false, motivo: "Carregando as pranchas prontas da casa de referência… a folha aparece em instantes." };
    },
    /* "Mostrar ao cliente" sem a Prancha Viva liberada: o que falta e o que o cliente vê no lugar (o visor 3D comum, que já está aberto) */
    _avisoSemPranchaViva: function (g) {
      var msg = "Para mostrar o projeto ao cliente com a Prancha Viva (a folha que abre o 3D no ponto tocado), o módulo Prancha Viva precisa estar liberado nesta licença — e ele não está. " +
        "Sem ele, as folhas do exemplo não ficam ligadas ao modelo, por isso não abri nenhuma folha: o exemplo ficou no visor 3D comum, de frente para a casa. " +
        "Quem tem a licença vitalícia ou o plano NativBIM em dia recebe a Prancha Viva; o teste do módulo também libera.";
      var UI = global.UI, PVU = global.PranchaVivaUI;
      /* os recados de "abrindo…" e "projeto aberto" ainda estão no canto e tampavam o botão do quadro: saem antes (o aviso é o que importa agora) */
      try { var wT = global.document && global.document.getElementById("toasts"); if (wT) while (wT.firstChild) wT.removeChild(wT.firstChild); } catch (eT) {}
      try {
        if (UI && UI.modal) {
          UI.modal("Mostrar ao cliente — falta liberar a Prancha Viva",
            '<div style="font-size:13px;line-height:1.5;max-width:560px"><p style="margin:0 0 8px">' + esc(msg) + '</p><p class="muted" style="margin:0">O que está aberto agora: o projeto exemplo no 3D comum (gire, aproxime, corte e meça normalmente).</p></div>',
            [{ texto: "Entendi", classe: "ghost", onClick: function () { UI.fecharModal(); } },
             { texto: "Como liberar a Prancha Viva", classe: "primary", onClick: function () { UI.fecharModal(); if (PVU && PVU.oferta) { try { PVU.oferta(g); } catch (eO) {} } } }]);
          return true;
        }
      } catch (e) {}
      toast(msg, "aviso", 14000);
      return true;
    },
    /* a obra de EXEMPLO: id fixo, sem cliente — criada na primeira vez, reaproveitada depois (o nome volta ao do exemplo) */
    _obraExemplo: function (d) {
      var id = String(d.id || "exemplo-projeto-completo"), e = emp(), atual = null;
      if (!/^exemplo-/.test(id)) return null;   /* ⚠ nunca grava por cima de uma obra que não é de exemplo */
      try { atual = global.Store.obter(e, "obras", id); } catch (e0) { atual = null; }
      if (!atual) {
        var reg = { id: id, nome: String(d.nome || "EXEMPLO — Projeto completo (OrçaPRO)"), tipo: String(d.tipo || "residencial"), fase: "projeto", status: "planejamento",
                    local: String(d.local || ""), areaTerreno: Number(d.areaTerreno) || 0, areaConstruida: Number(d.areaConstruida) || 0, exemplo: true,
                    obs: "Projeto EXEMPLO do OrçaPRO (todas as disciplinas, feito pelos comandos do sistema). Não é obra de cliente: apague quando quiser." };
        var s = null; try { s = global.Store.salvar(e, "obras", reg); } catch (e1) { s = null; }
        if (!s) return null;
        atual = reg;
      }
      /* o incêndio e a acessibilidade (js/incacsui.js, por aparelho): a casa é residência unifamiliar, divisão A-1 */
      try {
        var k = "raerp:bim:incendio-dados:" + id;
        if (global.localStorage && !global.localStorage.getItem(k) && d.incendio) global.localStorage.setItem(k, JSON.stringify(d.incendio));
      } catch (e2) {}
      return { id: id, nome: String(atual.nome || d.nome || id) };
    },
    /* os níveis do ARQUIVO do exemplo (a casa de referência: Térreo 0,00 e 1º pavimento 3,20 — as ops apontam para "<obra>::t" e "<obra>::s");
       sem níveis no arquivo (o exemplo térreo), os do template Universal (Térreo e Cobertura, pé-direito 2,80). Sempre com a chave da obra de exemplo. */
    _niveisExemplo: function (obraId, doArquivo) {
      var lista = Array.isArray(doArquivo) ? doArquivo.filter(function (n) { return n && n.id != null && isFinite(+n.elevacao); }) : [];
      if (lista.length) return lista.map(function (n) { return { id: obraId + "::" + n.id, nome: String(n.nome || n.id), elevacao: +n.elevacao, corte: n.corte != null ? +n.corte : null, peDireitoDeclarado: n.peDireitoDeclarado != null ? +n.peDireitoDeclarado : null }; });
      var T = global.BimTplInicio, pl = null;
      try { pl = T ? T.plano(T.primeiraDo("universal"), { pavimentos: 1, peDireito: 2.8, largura: 12, comprimento: 25 }) : null; } catch (e) { pl = null; }
      var ns = pl && pl.ok ? pl.niveis : [{ id: "nivel-1", nome: "Térreo", elevacao: 0, corte: 1.2 }, { id: "nivel-cob", nome: "Cobertura", elevacao: 2.8, corte: 1.2, peDireitoDeclarado: 2.8 }];
      return ns.map(function (n) { return { id: obraId + "::" + n.id, nome: n.nome, elevacao: n.elevacao, corte: n.corte != null ? n.corte : null, peDireitoDeclarado: n.peDireitoDeclarado != null ? n.peDireitoDeclarado : null }; });
    },
    /* depois de abrir: as pranchas de arquitetura (abas de folha / Prancha Viva) e a cena de apresentação — o que já existe na
       obra de exemplo fica (gerar de novo substitui as folhas; a cena com o mesmo nome não duplica).
       ex = o arquivo do exemplo. A CASA DE REFERÊNCIA (04/12/2026) traz `niveis` (os pavimentos das pranchas) e `abrir` (linhas dos cortes, ambientes
       climatizados, plantas por disciplina que vão para folha ligada ao 3D, câmeras da cena); o exemplo térreo não traz nada disso e abre como sempre
       (Térreo, cortes 7,00 / 7,55, cena Fachada + Sala e cozinha). */
    _pavimentosExemplo: function (ex) {
      var ns = ex && Array.isArray(ex.niveis) ? ex.niveis.filter(function (n) { return n && isFinite(+n.elevacao); }) : [];
      return ns.length ? ns.map(function (n) { return { nome: String(n.nome || n.id), cota: +n.elevacao }; }) : [{ nome: "Térreo", cota: 0 }];
    },
    /* cortes do modelo A (linha em z = c.A, ao longo de x) e B (linha em x = c.B, ao longo de z), 1 m além da caixa da edificação; só na obra sem corte */
    _cortesExemplo: function (c) {
      var b2 = global.Bim2D, b = B(), pd = null;
      if (!b2 || !b2.criarCorte || !b2.cortes || (b2.cortes() || []).length) return 0;
      try { pd = b && b.pavimentos2d ? b.pavimentos2d() : null; } catch (e) { pd = null; }
      var cx = pd ? (pd.caixaEdif || pd.caixa) : null, m = 1;
      if (!cx || !cx.min || !cx.max) return 0;
      b2.criarCorte(cx.min[0] - m, c.A, cx.max[0] + m, c.A, { silencioso: true, letra: "A" });
      b2.criarCorte(c.B, cx.max[2] + m, c.B, cx.min[2] - m, { silencioso: true, letra: "B" });
      return 2;
    },
    _depoisDoExemplo: function (obraId, ex, pk) {
      var out = { folhas: 0, cena: false }, ab = ex && ex.abrir && typeof ex.abrir === "object" ? ex.abrir : null, pav = this._pavimentosExemplo(ex);
      var tz = Date.now(); out.tempos = {}; function marca(k) { var t1 = Date.now(); out.tempos[k] = t1 - tz; tz = t1; }   /* quanto cada parte custa na abertura (BimProjetosUI._exemploRel.tempos) */
      var cortesArq = ab && ab.cortes && isFinite(+ab.cortes.A) && isFinite(+ab.cortes.B) ? { A: +ab.cortes.A, B: +ab.cortes.B } : { A: 7.0, B: 7.55 };   /* térreo: AA pela escada de marinheiro e pelo alçapão, BB pela caixa d'água e pelo closet */
      out.sobreposicao = { arq: null, hidro: null, ele: null, clim: null };
      /* a casa de referência traz as folhas-imagem PRONTAS (arquitetura, hidro, elétrica, clima): nenhum motor roda na abertura */
      /* as entradas do cálculo do hidro desta obra (abrir.hidro: nível da caixa, moradores, cidade da chuva) — valem com as folhas prontas ou não, para o
         "Dimensionar" da pessoa dar o mesmo que as folhas mostram. Cada obra guarda as suas (js/hidcalcui.js): nada disto entra nas obras da pessoa */
      try { if (ab && ab.hidro && global.HidCalcUI && global.HidCalcUI.definirEntradas) global.HidCalcUI.definirEntradas(obraId, ab.hidro); } catch (eHe) {}
      var prontas = false;
      try { prontas = !!(pk && this._instalarPranchasProntas(obraId, pk, out)); } catch (ePk) { out.prontasMotivo = String(ePk && ePk.message || ePk); }
      marca("prontas");
      /* o JOGO DE ARQUITETURA do arquivo (abrir.arq, com os cortes) vai para a memória da obra do exemplo: o botão "Gerar pranchas" e o refazer das imagens
         usam o mesmo do pacote pronto — antes o botão refazia com o padrão da tela e os cortes no automático (7 folhas e 1 sobreposição, 04/12/2026) */
      var cfgArq = ab && ab.arq && typeof ab.arq === "object" ? ab.arq : null;
      try { var AUm = global.ArqPranchasUI; if (cfgArq && AUm && AUm._int && AUm._int.gravarMemoria) AUm._int.gravarMemoria(obraId, Object.assign({}, cfgArq, { cortes: cortesArq })); } catch (eMem) {}
      try {
        var AU = global.ArqPranchasUI;
        if (!prontas && AU && AU.gerar && AU._int && AU._int.ctxAtual) {
          var ctx = AU._int.ctxAtual(); ctx.pavimentos = pav;
          ctx.cortes = cortesArq;
          var cj = { situacao: true, existente: false, demolir: false, layout: true, cobertura: true, forro: true, cortes: true, fachadas: true, piso: true, quadros: true, humanizada: true };
          var r = AU.gerar(ctx, cfgArq || { formato: "AUTO", escala: "auto", prefixo: "ARQ", revisao: "R00", conjuntos: cj, municipio: "", cotasInternas: true }, { pdf: false, dxf: false, abas: true });
          if (r && r.ok) {
            out.folhas = (r.folhas || []).length;
            var vA = r.verificacao; if (vA) out.sobreposicao.arq = (vA.total || 0) + (vA.blocosSobrepostos || 0) + (vA.blocosCortados || 0);
            if (vA && out.sobreposicao.arq) out.arqVerif = (vA.porFolha || []).filter(function (f) { return (f.textoTexto || []).length || (f.textoLinha || []).length || (f.foraJanela || []).length || (f.blocos && f.blocos.total); }).map(function (f) { return { numero: f.numero, tt: (f.textoTexto || []).slice(0, 3), tl: (f.textoLinha || []).slice(0, 3), fj: (f.foraJanela || []).slice(0, 3), blocos: f.blocos || null }; });
          }
        }
      } catch (eA) { out.arqMotivo = String(eA && eA.message || eA); }
      marca("arq");
      /* HIDROSSANITÁRIO e ELÉTRICA nas abas de folha (25/10/2026): as mesmas pranchas dos botões "Gerar pranchas" do hidro e "Pranchas elétricas", no
         padrão RA e com a conferência de sobreposição do motor delas (o total vai em `BimProjetosUI._exemploRel`). O hidro precisa do dimensionamento:
         roda o "Dimensionar" como na tela e tira a pintura de verificação do 3D (o exemplo abre limpo). */
      try {
        var HCu = global.HidCalcUI, HPu = global.HidPranchasUI;
        if (!prontas && HCu && HCu.dimensionar && HPu && HPu.gerar && HPu._int && HPu._int.ctxAtual) {
          var E0 = HCu.estado;
          if (HCu.entrada) HCu.entrada();   /* o uso e o programa padrão da tela (residencial unifamiliar, pelos aparelhos do modelo) */
          var Rh = HCu.dimensionar();
          if (Rh) {
            var cxh = HPu._int.ctxAtual(); cxh.pavimentos = pav;
            var rh = HPu.gerar(cxh, HPu._int.lerMemoria(cxh.obraKey), { pdf: false, dxf: false, abas: true });
            if (rh && rh.ok) { out.hidro = (rh.folhas || []).length; out.sobreposicao.hidro = rh.verificacao ? (rh.verificacao.sobreposicoes || 0) + (rh.verificacao.rotuloTubo || 0) + (rh.verificacao.rotuloCota || 0) : null; }
            else out.hidroMotivo = (rh && rh.avisos ? rh.avisos.join(" ") : "não gerou");
          }
          try { if (global.BimInstUI) { global.BimInstUI._corVerif = null; } if (global.BIM && global.BIM.editarReconstruir) global.BIM.editarReconstruir(); } catch (eCor) {}
          E0.resultado = null; E0.opsNoCalculo = null;
        }
      } catch (eH) { out.hidroMotivo = String(eH && eH.message || eH); }
      marca("hidro");
      try {
        var ECu = global.EleCircuitosUI;
        if (!prontas && ECu && ECu.pranchasNasAbas) {
          var re = ECu.pranchasNasAbas();
          if (re && re.ok) { out.ele = re.folhas; out.sobreposicao.ele = re.verificacao ? re.verificacao.sobreposicoes : null; }
          else out.eleMotivo = re && re.motivo || "não gerou";
        }
      } catch (eE) { out.eleMotivo = String(eE && eE.message || eE); }
      marca("ele");
      /* CLIMATIZAÇÃO nas abas de folha (casa de referência): os ambientes climatizados e a estação climática do arquivo — o cálculo é só para as folhas,
         a entrada da tela de climatização do aparelho não muda (js/climcalcui.js pranchasNasAbas) */
      try {
        var CCu = global.ClimCalcUI;
        if (!prontas && ab && ab.clima && CCu && CCu.pranchasNasAbas) {
          var rc = CCu.pranchasNasAbas({ ambientes: Array.isArray(ab.clima.ambientes) ? ab.clima.ambientes : null, estacao: String(ab.clima.estacao || ""), pavimentos: pav });
          if (rc && rc.ok) { out.clim = rc.folhas; out.sobreposicao.clim = rc.verificacao ? rc.verificacao.sobreposicoes : null; }
          else out.climMotivo = rc && rc.motivo || "não gerou";
        }
      } catch (eCl) { out.climMotivo = String(eCl && eCl.message || eCl); }
      /* os CORTES DO MODELO nas mesmas linhas dos cortes das pranchas de arquitetura (AA em z, BB em x), de lado a lado da edificação — só se a obra
         de exemplo ainda não tem corte (o que o usuário moveu fica). Sem isto a Prancha Viva punha os dois pelo meio da caixa. */
      marca("clim");
      if (ab && ab.cortes) { try { out.cortesModelo = this._cortesExemplo(cortesArq); } catch (eCt) {} }
      try { global.BimProjetosUI._exemploRel = out; } catch (eRel) {}
      try {
        var C = global.BimCena, A = global.BimCenaArm;
        if (C && A && A.salvar) {
          var ja = (A.listar ? A.listar(obraId) : []).filter(function (x) { return x && x.nome === "Apresentação ao cliente"; })[0];
          if (!ja) {
            var est = C.padrao(), r1, cams = ab && ab.cena && Array.isArray(ab.cena.cameras) && ab.cena.cameras.length ? ab.cena.cameras :
              [{ nome: "Fachada", camera: { pos: [16, 3.2, 34], alvo: [6, 1.8, 18], fov: 50 } }, { nome: "Sala e cozinha", camera: { pos: [2.3, 1.6, 18.4], alvo: [8.6, 1.1, 14.6], fov: 60 } }];
            est.nome = "Apresentação ao cliente"; est.ambiente.hora = String(ab && ab.cena && ab.cena.hora || "16:30");
            cams.forEach(function (cm) { if (!cm || !cm.camera) return; r1 = C.adicionarCamera(est, { nome: String(cm.nome || "Câmera"), camera: cm.camera }); if (r1 && r1.estado) est = r1.estado; });
            est.camAtiva = est.cameras.length ? est.cameras[0].id : "";
            out.cameras = est.cameras.length;
            var rs = A.salvar(obraId, { nome: "Apresentação ao cliente", estado: est, padrao: false });
            out.cena = !!(rs && rs.ok);
          } else out.cena = true;
        }
      } catch (eC) {}
      /* as pranchas LIGADAS ao modelo (plantas, cortes e elevações com a matriz folha → 3D): é o que a Prancha Viva mostra ao
         cliente — as de arquitetura acima vão em imagem e apareciam "sem ligação com o modelo" (revisor, 25/10/2026). Só com o
         módulo liberado: sem ele o gerador abriria a oferta por cima do exemplo */
      marca("cena");
      /* as folhas LIGADAS ao 3D desenham cada vista do modelo (≈ 10 s na casa): na casa de referência saem DEPOIS que ela aparece na tela
         (a pessoa já vê a fachada e navega); no exemplo térreo, na hora, como sempre */
      var self = this;
      if (ab) {
        out.ligadasAdiadas = true;
        global.setTimeout(function () {
          if (!(self._proj && String(self._proj.obraId) === String(obraId))) return;
          var t1 = Date.now(), rl = self._folhasLigadasExemplo(obraId, ex, ab);
          var rel = self._exemploRel || out; rel.ligadas = rl.ligadas || 0; rel.ligadasFora = rl.fora; rel.tempos = rel.tempos || {}; rel.tempos.ligadas = Date.now() - t1; rel.ligadasProntas = true;
          self._exemploLimpo(obraId);
          if (rl.ligadas) toast("Folhas ligadas ao 3D prontas na barra de folhas: " + rl.ligadas + " (plantas, cortes, elevações e as plantas de estrutura, hidro, elétrica e climatização de cada pavimento).", "ok", 7000);
        }, 1200);
      } else { var rl0 = this._folhasLigadasExemplo(obraId, ex, ab); if (rl0.ligadas) { out.ligadas = rl0.ligadas; out.ligadasFora = rl0.fora; } }
      marca("ligadas");
      return out;
    },
    /* as pranchas LIGADAS ao modelo (plantas, cortes e elevações com a matriz folha → 3D) */
    _folhasLigadasExemplo: function (obraId, ex, ab) {
      var res = { ligadas: 0, fora: [] };
      try {
        var PVU = global.PranchaVivaUI, MP = global.PranchaVivaModulo, gd = MP && MP.guarda ? MP.guarda("gerar") : null;
        /* casa de referência: as plantas por disciplina de cada nível (js/bimvistasdisc.js — estrutural, hidro, elétrica, climatização) também vão para folha */
        var VD = global.BimVistasDisc, incl = [];
        if (ab && Array.isArray(ab.disciplinas) && VD && VD.idAuto) {
          var nvs = this._niveisExemplo(obraId, ex.niveis);
          ab.disciplinas.forEach(function (k) { if (VD.kit && VD.kit(k)) nvs.forEach(function (n) { incl.push(VD.idAuto(k, n.id)); }); });
        }
        var FU = global.BimFolhaUI, rv = null;
        if (PVU && PVU.gerarDoModelo && FU && gd && gd.ok) rv = PVU.gerarDoModelo({ incluirAuto: incl });
        /* sem a Prancha Viva liberada, quem tem o modelador ainda recebe as folhas ligadas (só a casa de referência: o exemplo térreo segue como era) */
        else if (ab && FU && FU.gerar && FU.ativo && FU.ativo()) rv = FU.gerar({ abrir: false, formato: "auto", incluirAuto: incl });
        if (rv && rv.ok) { res.ligadas = (rv.criadas || 0) + (rv.atualizadas || 0); res.fora = (rv.puladas || []).map(function (p) { return p.nome + " (" + p.motivo + ")"; }); }
      } catch (eV) { res.motivo = String(eV && eV.message || eV); }
      return res;
    },
    /* ÁREA DE TESTE (14/10/2026): o BIM sem obra e sem projeto — a área de trabalho "sem obra" que o editor já
       guarda à parte (Store "bim_edicoes", chave "geral"). Nada do que se modela aqui entra numa obra. Com um
       projeto aberto, pergunta antes se salva (como o Novo projeto). */
    areaTeste: function () {
      var self = this, g = G();
      if (!g) return false;
      this._fecharComPergunta(function () {
        self.descarregarCena();
        try { g.bimTrocaObra("", {}); } catch (e) {}
        self.esconderInicio();
        self.pintarTitulo();
        toast("Área de teste: o BIM sem obra. O que você modelar aqui fica só nesta área — não entra em obra nenhuma. Para guardar de verdade, use Novo projeto (Início).", "ok", 9000);
        self._inicioDaAreaTeste();
      });
      return true;
    },
    /* TEMPLATE DE INÍCIO NA ÁREA DE TESTE (20/10/2026): vazia (sem peça, sem modelo e sem nível), ela pergunta
       com qual template começa — o lembrado como padrão entra sem perguntar — e abre na PLANTA BAIXA, liberada para
       desenhar. Com modelagem, fica como estava (3D). ⚠ Nada aqui monta a cena (ver o laço da 1.2.156). */
    _inicioDaAreaTeste: function () {
      var g = G(), T = global.BimTplInicio, self = this;
      if (!g || !this.emAreaTeste()) return false;
      var vazia = g._tplIniCenaVazia ? g._tplIniCenaVazia() : false, semNivel = true;
      try { semNivel = !g._nivLer().length; } catch (e) {}
      if (!vazia) return false;
      if (!semNivel || !T || !g._tplIniGradeHtml) { try { g._tplIniAbrirPlanta(null); } catch (e2) {} return true; }
      var lembrado = T.padrao();
      if (lembrado) { this._areaTesteComTemplate(lembrado); return true; }
      var sel = T.inicial(), lembrar = false;
      global.UI.modal("Área de teste — começar com qual template?",
        '<p class="muted" style="margin:0 0 10px;font-size:12.5px">A área está vazia. O template cria os níveis, as vistas (planta de cada nível, cortes A e B, elevações e 3D), as penas do padrão RA e a fita da disciplina — e abre na planta baixa, pronta para desenhar.</p>' +
        '<div data-tpl-box="teste">' + g._tplIniGradeHtml(sel, false) + "</div>", [
          { texto: "Sem template (só a planta)", classe: "ghost", onClick: function () { global.UI.fecharModal(); try { g._tplIniAbrirPlanta(null); } catch (e3) {} } },
          { texto: "Começar", classe: "primary", onClick: function () {
            global.UI.fecharModal();
            if (T) T.lembrar(lembrar ? sel : null);
            self._areaTesteComTemplate(sel);
          } }
        ]);
      var box = document.querySelector('#modal-bg [data-tpl-box="teste"]');
      if (box) g._tplIniLigar(box, function (id, lb) { sel = id; lembrar = lb; });
      return true;
    },
    _areaTesteComTemplate: function (id) {
      var g = G(), r = null;
      try { r = g._tplIniAreaTeste(id); } catch (e) { r = { ok: false, avisos: [String(e && e.message || e)] }; }
      var t = global.BimTplInicio ? global.BimTplInicio.obter(id) : null;
      if (r && r.ok) toast("Área de teste com o template " + (t ? t.nomeCompleto : id) + ": níveis, vistas e penas prontos. A planta baixa do Térreo está na frente." + (r.avisos && r.avisos.length ? " (" + r.avisos.join("; ") + ")" : ""), "ok", 8000);
      else toast("Não consegui aplicar o template na área de teste" + (r && r.avisos ? ": " + r.avisos.join("; ") : "") + ".", "erro", 8000);
      this.pintarTitulo();
      return r;
    },
    /* a cena na tela é a área de teste: sem projeto, sem obra no alto e com a área "sem obra" carregada */
    emAreaTeste: function () {
      var g = G();
      return !this._proj && !!g && String(g._bimSel || "") === "" && g._bimCenaObra === "geral";
    },
    /* "Salvar projeto" sem projeto aberto: o que está na obra do alto vira um projeto */
    salvarComo: function () {
      var self = this, g = G();
      if (!g) return;
      if (!g._bimSel) { toast("Para salvar como projeto, escolha a obra no alto da tela — ou comece um Novo projeto.", "aviso", 7000); return; }
      var obra = g._bimSel, nObra = obraNome(obra), padrao = P().nomePadrao("", nObra);
      global.UI.modal("Salvar como projeto",
        '<p class="muted" style="margin:0 0 10px;font-size:12.5px">O que está aberto na obra “' + esc(nObra) + '” vira um projeto: vai para os recentes, para o sistema e para o computador.</p>' +
        '<label style="display:block">Nome do arquivo<input type="text" id="bp-como-nome" value="' + esc(padrao) + '" style="width:100%"></label>', [
          { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
          { texto: "Salvar", classe: "primary", onClick: function () {
            var el = document.getElementById("bp-como-nome"), nome = String((el && el.value) || "").replace(/\s+/g, " ").trim();
            if (!P().nomeArquivo(nome)) { toast("Dê um nome ao arquivo do projeto.", "aviso"); return; }
            var conf = P().conflitoDeNome(self._ix, nome, obra, "");
            if (conf) { toast("Já existe o projeto “" + conf.nome + "” nesta obra — escolha outro nome.", "erro"); return; }
            global.UI.fecharModal();
            try { g._bimEdFlush(); } catch (e) {}
            self.entrarSemProjeto();
            self._proj = { id: uid(), nome: nome, obraId: obra, obraNome: nObra, criadoEm: agora(), salvoEm: "", base: null, salvo: self.fotoObra(obra) };
            self.esconderInicio();
            self.salvar();
          } }
        ]);
    },

    /* ======================================================== SALVAR */
    salvar: function (opts) {
      var self = this, g = G(), p = this._proj;
      opts = opts || {};
      if (!p || !g) return Promise.resolve({ ok: false });
      if (g._bloqueado && g._bloqueado()) return Promise.resolve({ ok: false });
      if (!global.OpFormato || !global.BimBcf) { toast("O formato .opbim não carregou: nada foi salvo.", "erro"); return Promise.resolve({ ok: false }); }
      /* ⚠ as linhas dos DWG moram no banco (leitura assíncrona): sem esperar, quem trabalhou só no 3D salvava o projeto SEM o desenho */
      if (!opts._cadPronto && global.Bim2D && global.Bim2D.cadCarregar && g._d2Config && g._d2Config()) {
        return global.Bim2D.cadCarregar().then(function () { var o2 = {}; Object.keys(opts).forEach(function (k) { o2[k] = opts[k]; }); o2._cadPronto = true; return self.salvar(o2); });
      }
      try { if (global.BimDelimitaUI) global.BimDelimitaUI.guardar(); } catch (eDl) {}   /* salvar com a aba de delimitar aberta leva junto o que já foi desenhado */
      try { g._bimEdFlush(); } catch (e0) {}
      p.obraNome = obraNome(p.obraId) || p.obraNome;
      var m;
      try { m = g._opbimMontar(); }
      catch (e1) { toast("Não consegui montar o arquivo do projeto: " + (e1 && e1.message || e1) + ". Nada foi salvo.", "erro", 9000); return Promise.resolve({ ok: false }); }
      /* o arquivo é a tela DESTE instante — a marca de "sem alteração" também
         (o que for mexido enquanto a gravação corre fica como alteração) */
      var base = this.assinaturaAtual(), salvo = this.fotoObra(p.obraId), ass = this.assinaturaObra(p.obraId);
      return this._gravarProjeto(p, m, { substituir: !!opts.substituir, assinaturaObra: ass }).then(function (r) {
        var sis = r.sistema || {}, pc = r.computador || {};
        if (!r.ok) {
          toast(r.montar ? r.motivo + ". Nada foi salvo." : "NADA foi salvo do projeto “" + p.nome + "”: no sistema, " + (sis.motivo || "falhou") + "; no computador, " + (pc.motivo || "falhou") + ".", "erro", 12000);
          return { ok: false, sistema: sis, computador: pc };
        }
        p.salvoEm = r.salvoEm; p.base = base; p.salvo = salvo;
        self.pintarTitulo();
        var onde = [];
        if (sis.ok) onde.push("no sistema");
        if (pc.ok && pc.arquivo) onde.push("no computador (" + (pc.caminho || pc.arquivo) + ")");
        var baixou = pc.baixado ? "; baixei o arquivo .opbim (versão online: ele está na pasta Downloads)" : "";
        var falta = [];
        if (!sis.ok) falta.push("no sistema não: " + (sis.motivo || "falhou"));
        if (!pc.ok && !pc.online) falta.push("no computador não: " + (pc.motivo || "falhou"));
        if (!pc.ok && pc.online) falta.push("o download do .opbim não saiu");
        toast("Projeto “" + p.nome + "” salvo " + (onde.join(" e ") || "") + baixou + "." + (falta.length ? " Atenção — " + falta.join("; ") + "." : ""), falta.length ? "aviso" : "ok", falta.length ? 12000 : 6000);
        return { ok: true, sistema: sis, computador: pc };
      })["catch"](function (e) { toast("Não consegui salvar o projeto: " + (e && e.message || e), "erro", 9000); return { ok: false }; });
    },
    /* grava um .opbim no sistema e no computador e o põe no índice (recentes) —
       o caminho ÚNICO do Salvar e da cópia "Modelagem anterior". `opts`:
       `substituir` (o arquivo da pasta pode ser trocado), `assinaturaObra` (a
       marca de "a obra está guardada neste projeto"), `automatico` (a cópia
       automática: nunca pergunta, nunca grava por cima de arquivo da pasta e só
       vale com uma cópia que os recentes alcançam). Devolve
       { ok, sistema, computador, salvoEm } — os recados ficam com quem chama. */
    _gravarProjeto: function (p, m, opts) {
      var self = this, g = G(), quando0 = agora(), zip;
      opts = opts || {};
      try {
        m.proj.nome = p.nome;
        m.proj.extras = m.proj.extras || {};
        /* quem é este projeto: volta no "abrir do computador" de outro aparelho */
        m.proj.extras["projeto-bim.json"] = { formato: 1, id: p.id, nome: p.nome, obraId: p.obraId, obraNome: p.obraNome, criadoEm: p.criadoEm, salvoEm: quando0 };
        if (p.pasta != null) m.proj.extras["projeto-bim.json"].pasta = p.pasta;
        zip = global.OpFormato.projetoParaZip(m.proj, g._opMeta(), global.BimBcf.zipEscrever);
      } catch (e1) { return Promise.resolve({ ok: false, montar: true, motivo: "não consegui montar o arquivo do projeto: " + (e1 && e1.message || e1) }); }
      var noSistema = this._guardarNoSistema(p.id, zip, { nome: p.nome, obraId: p.obraId, salvoEm: quando0 });
      var noPc = this._servidor().then(function (srv) {
        /* demonstração 3D: modela e guarda neste aparelho, mas não grava arquivo — e não diz que gravou */
        if (global.Demo3d && global.Demo3d.ativa()) return { ok: false, motivo: "a demonstração não grava arquivos no computador" };
        if (!srv) {
          /* versão online: sem servidor local, o arquivo vem para Downloads */
          var okD = false; try { okD = !!g._opBaixar(P().nomeArquivo(p.nome) + P().EXT, zip, "application/zip"); } catch (eD) {}
          return { ok: okD, baixado: okD, online: true };
        }
        return self._gravarNoPc(p, zip, !!opts.substituir);
      });
      return Promise.all([noSistema, noPc]).then(function (rs) {
        var sis = rs[0] || {}, pc = rs[1] || {};
        if (pc.conflito) {
          /* ⚠ outro projeto (ou um arquivo posto à mão) tem este nome na pasta;
             a cópia automática não pergunta e não grava por cima */
          if (!opts.automatico && global.confirm("Já existe outro arquivo com este nome na pasta da obra:\n" + (pc.caminho || "") + "\n\nSubstituir pelo projeto “" + p.nome + "”?")) {
            return self._gravarNoPc(p, zip, true).then(function (pc2) { return [sis, pc2]; });
          }
          pc = { ok: false, motivo: opts.automatico ? "já havia outro arquivo com este nome na pasta (" + (pc.caminho || pc.arquivo || "") + ") — não gravei por cima" : "você não quis substituir o arquivo que já estava na pasta" };
        }
        return [sis, pc];
      }).then(function (rs) {
        var sis = rs[0] || {}, pc = rs[1] || {};
        var ok = opts.automatico ? (!!sis.ok || (!!pc.ok && !!pc.arquivo)) : (!!sis.ok || !!pc.ok);
        if (!ok) return { ok: false, sistema: sis, computador: pc };
        /* ⚠ `sistema` SEMPRE com o resultado DESTA gravação: se o banco recusou
           agora, a cópia que está lá é a anterior — dizer "Sistema" faria o
           recente abrir uma versão velha sem ninguém saber (o do computador,
           sem `computadorEm` novo, já aparece como "cópia de <data>") */
        var entrada = { id: p.id, nome: p.nome, obraId: p.obraId, obraNome: p.obraNome, criadoEm: p.criadoEm, salvoEm: quando0, abertoEm: quando0, bytes: zip.length, oculto: false, sistema: !!sis.ok };
        if (pc.ok && pc.arquivo) { entrada.computador = pc.arquivo; entrada.caminho = pc.caminho || ""; entrada.computadorEm = quando0; }
        if (p.pasta != null) entrada.pasta = p.pasta;
        if (pc.baixado) entrada.baixado = true;
        return self._mexerIndice(function (ix) {
          var i1 = P().registrar(ix, entrada);
          return opts.assinaturaObra ? P().marcarObra(i1, p.obraId, opts.assinaturaObra) : i1;
        }).then(function () { if (!opts.automatico) self._fotografar(p.id); return { ok: true, sistema: sis, computador: pc, salvoEm: quando0 }; });
      });
    },
    _gravarNoPc: function (p, zip, substituir) {
      var q = "obra=" + encodeURIComponent(p.obraNome || "") + "&nome=" + encodeURIComponent(p.nome) + "&id=" + encodeURIComponent(p.id) + (substituir ? "&substituir=1" : "");
      /* PROJETO SEM OBRA, ou que nasceu sem obra (B1): fica na pasta dele — a escolhida ou Área de Trabalho\<nome>.
         Depois do 1º salvar, `pasta` é a pasta onde o arquivo ficou: o vincular não o muda de lugar. */
      if (p.pasta != null) q = "fora=1&nome=" + encodeURIComponent(p.nome) + "&id=" + encodeURIComponent(p.id) + (p.pasta ? "&pasta=" + encodeURIComponent(p.pasta) : "") + (substituir ? "&substituir=1" : "");
      return fetch("/__projetos/salvar?" + q, { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: zip })
        .then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j }; }, function () { return { status: r.status, j: null }; }); })
        .then(function (x) {
          if (x.status === 409 && x.j && x.j.codigo === "existe") return { ok: false, conflito: true, caminho: x.j.caminho, arquivo: x.j.arquivo };
          if (x.j && x.j.ok) {
            if (p.pasta != null && x.j.pasta) p.pasta = x.j.pasta;   /* a pasta onde ficou (Área de Trabalho\<nome> no 1º salvar) */
            return { ok: true, arquivo: x.j.arquivo, caminho: x.j.caminho };
          }
          return { ok: false, motivo: (x.j && x.j.erro) || ("o servidor local respondeu " + x.status) };
        })["catch"](function () { return { ok: false, motivo: "o servidor local do OrçaPRO não respondeu" }; });
    },

    /* VINCULAR A UMA OBRA (B1, 21/11/2026): o projeto sem obra vai para uma obra.
       Salva o que está aberto, monta o .opbim do instante e o reabre pelo MESMO
       caminho do "Abrir projeto" com a pergunta da obra: a modelagem é rechaveada
       para a obra escolhida (e, se a obra já tinha modelagem fora de projeto, ela
       vira "Modelagem anterior" antes — a regra de nada se perder). O arquivo
       continua na pasta dele (p.pasta) e é regravado com a obra nova. O escopo
       "semobra-<id>" antigo não é apagado (dado não some por um vincular). */
    vincularObra: function () {
      var self = this, g = G(), p = this._proj;
      if (!p || !g || !semObra(p.obraId)) return Promise.resolve(false);
      if (!obrasVisiveis().length) { toast("Não há obra nesta conta para vincular. Crie a obra primeiro (Obras).", "aviso", 7000); return Promise.resolve(false); }
      return this.salvar().then(function (s) {
        if (!s || !s.ok) { toast("Salve o projeto antes de vincular: nada foi mudado.", "erro"); return false; }
        var m, zip, pasta = p.pasta;
        try {
          m = g._opbimMontar();
          m.proj.nome = p.nome; m.proj.extras = m.proj.extras || {};
          m.proj.extras["projeto-bim.json"] = { formato: 1, id: p.id, nome: p.nome, obraId: p.obraId, obraNome: "Sem obra", criadoEm: p.criadoEm, salvoEm: p.salvoEm, pasta: pasta || "" };
          zip = global.OpFormato.projetoParaZip(m.proj, g._opMeta(), global.BimBcf.zipEscrever);
        } catch (e) { toast("Não consegui preparar o vínculo: " + (e && e.message || e), "erro"); return false; }
        return self.abrirBytes(zip, { vincular: true, id: p.id }).then(function (ok) {
          if (!ok || !self._proj || semObra(self._proj.obraId)) return false;
          if (pasta != null) self._proj.pasta = pasta;
          return self.salvar().then(function (s2) {
            if (s2 && s2.ok) toast("Projeto “" + self._proj.nome + "” vinculado à obra “" + self._proj.obraNome + "”.", "ok", 6000);
            return !!(s2 && s2.ok);
          });
        });
      });
    },

    /* ========================================================= ABRIR */
    abrirProjeto: function () {
      var self = this;
      global.UI.modal("Abrir projeto",
        '<p class="muted" style="margin:0 0 12px;font-size:12.5px">De onde vem o projeto?</p>' +
        '<div style="display:grid;gap:8px"><button type="button" class="btn" data-bp-de="sistema">' + ico("abrir", 15) + " Do sistema — os projetos guardados neste aparelho</button>" +
        '<button type="button" class="btn" data-bp-de="computador">' + ico("pasta", 15) + " Do computador — um arquivo .opbim</button></div>",
        [{ texto: "Fechar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } }]);
      var bg = document.getElementById("modal-bg");
      if (bg) bg.addEventListener("click", function (e) {
        var b = e.target && e.target.closest ? e.target.closest("[data-bp-de]") : null;
        if (!b) return;
        global.UI.fecharModal();
        if (b.getAttribute("data-bp-de") === "sistema") self.abrirDoSistema(); else self.abrirDoComputador();
      });
    },
    abrirDoSistema: function () {
      var self = this;
      return this._lerIndice().then(function (ix) {
        var l = P().doSistema(ix);
        var corpo = !l.length ? '<p class="muted">Nenhum projeto guardado neste aparelho ainda. Crie um em “Novo projeto” — ao salvar, ele fica aqui.</p>'
          : '<table class="bp-tab" style="width:100%"><tbody>' + l.map(function (x) {
              return '<tr><td><b>' + esc(x.nome) + '</b><div class="muted" style="font-size:11.5px">obra ' + esc(x.obraNome || obraNome(x.obraId) || "—") + " · salvo em " + esc(quando(x.salvoEm)) + (x.oculto ? " · fora da lista de recentes" : "") + "</div></td>" +
                '<td style="text-align:right;white-space:nowrap"><button type="button" class="btn sm primary" data-bp-sis="' + esc(x.id) + '">Abrir</button></td></tr>';
            }).join("") + "</tbody></table>";
        global.UI.modal("Projetos do sistema", corpo, [{ texto: "Fechar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } }]);
        var bg = document.getElementById("modal-bg");
        if (bg) bg.addEventListener("click", function (e) {
          var b = e.target && e.target.closest ? e.target.closest("[data-bp-sis]") : null;
          if (!b) return;
          global.UI.fecharModal();
          self.abrirRecente(b.getAttribute("data-bp-sis"));
        });
        return l.length;
      });
    },
    abrirDoComputador: function () {
      var self = this;
      return this._servidor().then(function (srv) {
        if (!srv) { self._escolherArquivo(); return 0; }
        return fetch("/__projetos/listar", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
          var l = (j && j.arquivos) || [];
          var corpo = '<p class="muted" style="margin:0 0 10px;font-size:12.5px">Pasta: <b>' + esc((j && j.pasta) || srv.pasta) + "</b></p>" +
            (!l.length ? '<p class="muted">Nenhum .opbim nesta pasta ainda.</p>'
              : '<table class="bp-tab" style="width:100%"><tbody>' + l.map(function (a, i) {
                  return '<tr><td><b>' + esc(a.nome) + '</b><div class="muted" style="font-size:11.5px">' + esc(a.obra ? "pasta da obra " + a.obra : "na raiz da pasta") + " · " + esc(quando(a.em)) + "</div></td>" +
                    '<td style="text-align:right;white-space:nowrap"><button type="button" class="btn sm primary" data-bp-pc="' + i + '">Abrir</button></td></tr>';
                }).join("") + "</tbody></table>");
          global.UI.modal("Projetos do computador", corpo, [
            { texto: "Fechar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
            { texto: "Procurar outro arquivo…", classe: "", onClick: function () { global.UI.fecharModal(); self._escolherArquivo(); } }
          ]);
          var bg = document.getElementById("modal-bg");
          if (bg) bg.addEventListener("click", function (e) {
            var b = e.target && e.target.closest ? e.target.closest("[data-bp-pc]") : null;
            if (!b) return;
            var a = l[+b.getAttribute("data-bp-pc")];
            global.UI.fecharModal();
            if (a) self._abrirDoDisco(a);
          });
          return l.length;
        })["catch"](function () { self._escolherArquivo(); return 0; });
      });
    },
    _abrirDoDisco: function (a) {
      var self = this;
      return fetch("/__projetos/ler?arquivo=" + encodeURIComponent(a.arquivo), { cache: "no-store" }).then(function (r) {
        if (!r.ok) return r.json().then(function (j) { throw new Error((j && j.erro) || ("erro " + r.status)); }, function () { throw new Error("erro " + r.status); });
        return r.arrayBuffer();
      }).then(function (ab) {
        return self.abrirBytes(new Uint8Array(ab), { computador: a.arquivo, caminho: a.caminho || "", id: a.id || "", arquivoNome: a.nome });
      })["catch"](function (e) { toast("Não abri " + a.nome + ": " + (e && e.message || e), "erro", 9000); return false; });
    },
    _escolherArquivo: function () {
      var self = this, g = G();
      if (!g || !g._opEscolherArquivo) return;
      g._opEscolherArquivo(".opbim,application/zip", function (file) {
        file.arrayBuffer().then(function (ab) { return self.abrirBytes(new Uint8Array(ab), { arquivoNome: String(file.name || "").replace(/\.opbim$/i, "") }); })
          ["catch"](function (e) { toast("Não consegui ler " + file.name + ": " + (e && e.message || e), "erro"); });
      });
    },
    abrirRecente: function (id) {
      var self = this;
      return this._lerIndice().then(function (ix) {
        var e = P().obter(ix, id);
        if (!e) { toast("Este projeto não está mais na lista deste aparelho.", "erro"); return false; }
        return self._bytesDe(e).then(function (bytes) {
          if (!bytes) {
            toast("O arquivo de “" + e.nome + "” não está neste aparelho" + (e.caminho ? " nem em " + e.caminho : "") + ". Abra o .opbim pelo “Abrir projeto do computador”.", "erro", 10000);
            return false;
          }
          return self.abrirBytes(bytes, { id: e.id, nome: e.nome, obraId: e.obraId, obraNome: e.obraNome, sistema: e.sistema, computador: e.computador, caminho: e.caminho });
        });
      });
    },
    _bytesDe: function (e) {
      var self = this;
      var doSistema = (e.sistema && global.Idb) ? global.Idb.get(P().chaveIdb(emp(), e.id)).then(function (v) { return (v && v.bytes) ? new Uint8Array(v.bytes) : null; }, function () { return null; }) : Promise.resolve(null);
      return doSistema.then(function (b) {
        if (b || !e.computador) return b;
        return self._servidor().then(function (srv) {
          if (!srv) return null;
          return fetch("/__projetos/ler?arquivo=" + encodeURIComponent(e.computador), { cache: "no-store" })
            .then(function (r) { return r.ok ? r.arrayBuffer() : null; }).then(function (ab) { return ab ? new Uint8Array(ab) : null; })["catch"](function () { return null; });
        });
      });
    },
    abrirBytes: function (bytes, origem) {
      var self = this, g = G();
      origem = origem || {};
      if (!g || !global.OpFormato || !global.BimBcf) { toast("O formato .opbim não carregou.", "erro"); return Promise.resolve(false); }
      return global.OpFormato.lerProjeto(bytes, global.BimBcf.zipLer, { validarFamilia: global.Familia ? global.Familia.validar : null, inflar: g._opInflar() }).then(function (r) {
        if (!r.ok) { toast("Não abri o projeto: " + r.erros.join("; "), "erro", 9000); return false; }
        var meta = (r.extras && r.extras["projeto-bim.json"]) || {};
        var info = {
          id: String(meta.id || origem.id || "") || uid(),
          nome: String(meta.nome || origem.nome || r.nome || origem.arquivoNome || "Projeto"),
          obraId: String(meta.obraId || origem.obraId || ""), obraNome: String(meta.obraNome || origem.obraNome || ""),
          criadoEm: String(meta.criadoEm || ""), salvoEm: String(meta.salvoEm || "")
        };
        if (meta.pasta != null) info.pasta = String(meta.pasta || "");
        if (origem.vincular) info.vincular = true;
        return self._garantirObra(info).then(function (ok) {
          if (!ok) return false;
          return new Promise(function (res) {
            self._fecharComPergunta(function () { self._aplicar(r, info, origem, bytes).then(res, function () { res(false); }); }, function () { res(false); });
          });
        });
      });
    },
    /* a obra do projeto existe nesta conta? Senão, a pessoa escolhe (ou cria) */
    _garantirObra: function (info) {
      var visiveis = obrasVisiveis();
      /* sem obra: abre no escopo dele, sem perguntar — a não ser no "Vincular a uma obra…" */
      if (semObra(info.obraId) && !info.vincular) { info.obraNome = "Sem obra"; return Promise.resolve(true); }
      if (info.obraId && visiveis.some(function (o) { return String(o.id) === info.obraId; })) { info.obraNome = obraNome(info.obraId) || info.obraNome; return Promise.resolve(true); }
      return new Promise(function (res) {
        var titulo = info.vincular ? "Vincular o projeto “" + esc(info.nome) + "” a qual obra? A modelagem vai para a obra escolhida; o arquivo continua na mesma pasta." :
          info.obraId ? "O projeto “" + esc(info.nome) + "” é da obra “" + esc(info.obraNome || info.obraId) + "”, que não existe nesta conta." : "Em que obra o projeto “" + esc(info.nome) + "” entra?";
        var opts = visiveis.map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(o.nome || "Obra") + "</option>"; }).join("");
        global.UI.modal("Obra do projeto", '<p style="margin:0 0 10px">' + titulo + "</p>" +
          '<label style="display:block">Obra<select id="bp-obra-esc" style="width:100%"><option value="">— escolha a obra —</option>' + opts + "</select></label>", [
          { texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); res(false); } },
          { texto: info.vincular ? "Vincular" : "Abrir nesta obra", classe: "primary", onClick: function () {
            var s = document.getElementById("bp-obra-esc"), v = s ? s.value : "";
            if (!v) { toast("Escolha a obra.", "aviso"); return; }
            global.UI.fecharModal();
            info.obraOrigem = info.obraId; info.obraId = v; info.obraNome = obraNome(v);
            res(true);
          } }
        ]);
      });
    },
    _obraDosNiveis: function (modelo) {
      var conta = {}, melhor = "", n = 0;
      ((modelo && modelo.niveis) || []).forEach(function (x) { var s = String((x && x.id) || ""), i = s.indexOf("::"); if (i > 0) { var k = s.slice(0, i); conta[k] = (conta[k] || 0) + 1; if (conta[k] > n) { n = conta[k]; melhor = k; } } });
      return melhor;
    },
    _aplicar: function (r, info, origem, bytes) {
      var self = this;
      /* o índice em dia ANTES de conferir a obra: o "Não salvar" de um instante
         atrás pode estar gravando a marca dela na fila */
      return this._lerIndice().then(function () { return self._aplicarJa(r, info, origem, bytes); });
    },
    /* `guardada`: a obra cuja modelagem já virou "Modelagem anterior" nesta abertura */
    _aplicarJa: function (r, info, origem, bytes, guardada) {
      var self = this, g = G();
      try { if (g && g._bimEdFlush) g._bimEdFlush(); } catch (eFl) {}   /* a pendência vai ao disco ANTES de decidir (a conferência também a enxerga) */
      var conf = this.conferirObra(info.obraId);
      /* ⚠ A CÓPIA "Modelagem anterior" É DE UM INSTANTE (revisão Codex v2, 20/12/2026): enquanto ela gravava
         (assíncrono), uma edição nova podia entrar — e o projeto era aplicado por cima de A+B com a cópia só de A.
         A cópia leva a assinatura do que copiou; se a obra mudou desde então, a cópia não vale e a pergunta volta. */
      if (guardada && guardada.obra === info.obraId && guardada.ass !== this.assinaturaCopia(info.obraId)) guardada = null;
      if (conf.tem && !conf.salva && !(guardada && guardada.obra === info.obraId)) {
        /* ⚠ a modelagem que está na obra vira "Modelagem anterior — …" ANTES de o
           projeto entrar por cima (ver `guardarAnterior`); sem a cópia, nada muda */
        var nomeAnt = this.nomeAnterior(info.obraId);
        if (!global.confirm(this._textoSubstituir(info.obraId, conf, "Abrir o projeto “" + info.nome + "”", nomeAnt))) { this._semNadaAberto(); return Promise.resolve(false); }
        var assCopia = this.assinaturaCopia(info.obraId);   /* o que a cópia vai levar (fotoObra do mesmo instante) */
        return this.guardarAnterior(info.obraId, nomeAnt).then(function (ga) {
          if (!ga || !ga.ok) { self._semNadaAberto(); return false; }
          return self._aplicarJa(r, info, origem, bytes, { obra: info.obraId, ass: assCopia });
        });
      }
      var de = info.obraOrigem || this._obraDosNiveis(r.modelo);
      if (de && de !== info.obraId) r.modelo = P().rechavear(r.modelo, de, info.obraId);
      this._abrindo = true;
      this.esconderInicio();
      this.descarregarCena();
      try { g.bimTrocaObra(info.obraId, { semCena: true }); } catch (e0) {}
      var pr = null;
      try { pr = g._opbimAplicar(r); } catch (e1) { pr = null; }
      return Promise.resolve(pr).then(function () {
        self._abrindo = false;
        g._bimCenaObra = info.obraId;
        /* ABRE NA PLANTA BAIXA do 1º pavimento, com o {3D} na outra aba — com ou sem volumetria (15/11/2026; até
           então só o projeto vazio abria na planta, desde 20/10/2026). Só abre a aba da planta — a cena não é tocada. */
        self._abrirPlantaDoProjeto();
        var t = agora();
        self._proj = { id: info.id, nome: info.nome, obraId: info.obraId, obraNome: obraNome(info.obraId) || info.obraNome, criadoEm: info.criadoEm || t, pasta: info.pasta != null ? info.pasta : undefined,
                       salvoEm: info.salvoEm || t, base: null, salvo: null };
        self._proj.base = self.assinaturaAtual();
        self._proj.salvo = self.fotoObra(info.obraId);
        var p = self._proj, ass = self.assinaturaObra(info.obraId);
        var entrada = { id: p.id, nome: p.nome, obraId: p.obraId, obraNome: p.obraNome, criadoEm: p.criadoEm, salvoEm: p.salvoEm, abertoEm: t, bytes: bytes ? bytes.length : 0, oculto: false };
        if (origem.computador) { entrada.computador = origem.computador; entrada.caminho = origem.caminho || ""; entrada.computadorEm = p.salvoEm; }
        /* veio do computador ou de um arquivo: fica também no sistema, para reabrir rápido */
        var guardar = (origem.sistema || !bytes) ? Promise.resolve({ ok: !!origem.sistema }) : self._guardarNoSistema(p.id, bytes, { nome: p.nome, obraId: p.obraId, salvoEm: p.salvoEm });
        return guardar.then(function (rs) {
          entrada.sistema = !!(rs && rs.ok);
          return self._mexerIndice(function (ix) { return P().marcarObra(P().registrar(ix, entrada), p.obraId, ass); });
        }).then(function () { self.pintarTitulo(); setTimeout(function () { if (!self.inicioVisivel()) self._fotografar(p.id); }, 5000); return true; });
      }, function (e) {
        self._abrindo = false;
        toast("Não consegui abrir o projeto: " + (e && e.message || e), "erro", 9000);
        return false;
      });
    },
    /* VOLTAR ONDE ESTAVA depois de uma recarga (03/12/2026, js/retomar.js).
       ⚠ A MODELAGEM VEM DA OBRA (Store), NUNCA DO ARQUIVO: cada edição é gravada na obra na hora e o .opbim só no Salvar —
       reabrir o arquivo (`abrirRecente`) SUBSTITUIRIA o trabalho não salvo. Do .opbim vêm só o que a obra não guarda (IFC,
       malhas, extras), senão o próximo Salvar gravaria o arquivo sem eles, e a foto da última gravação, para o "Não
       salvar" continuar valendo. Arquivo que não abriu → não reabre sozinho: fica a tela inicial, com tudo no lugar. */
    retomar: function (b) {
      var self = this, g = G(), p = (b && b.proj) || null;
      if (!g || !b || this._proj || !this.inicioVisivel()) return Promise.resolve(false);
      var obraId = p ? p.obraId : (b.cena === "geral" ? "" : String(b.cena || ""));
      if (obraId && !semObra(obraId) && !obrasVisiveis().some(function (o) { return String(o.id) === obraId; })) return Promise.resolve(false);
      if (p && (!p.id || !obraId)) return Promise.resolve(false);
      if (!p) {
        this.esconderInicio();
        g.bimTrocaObra(obraId, {});
        var pr0 = null; try { pr0 = obraId ? g._bimRestaurar() : null; } catch (e0) {}
        return Promise.resolve(pr0).then(function () { self._retomarVista(b.vista); self.pintarTitulo(); return true; }, function () { return true; });
      }
      return this._lerIndice().then(function (ix) {
        var e = P().obter(ix, p.id);
        if (!p.salvoEm) return { e: e, r: null };            /* nunca foi salvo: não há arquivo */
        if (!e || !global.OpFormato || !global.BimBcf) return null;
        return self._bytesDe(e).then(function (bytes) {
          if (!bytes) return null;
          return global.OpFormato.lerProjeto(bytes, global.BimBcf.zipLer, { validarFamilia: global.Familia ? global.Familia.validar : null, inflar: g._opInflar() })
            .then(function (r) { return r && r.ok ? { e: e, r: r } : null; });
        });
      }).then(function (x) {
        if (!x || self._proj || !self.inicioVisivel()) return false;
        var r = x.r, e = x.e || {}, m = (r && r.modelo) || {}, bim = B();
        /* a foto guardada é da última gravação que ESTA janela viu; outra janela/aparelho gravou depois → na dúvida, alterado */
        var mesmo = !!p.salvoEm && (!e.salvoEm || e.salvoEm === p.salvoEm);
        self._abrindo = true;
        self.esconderInicio();
        self.descarregarCena();
        /* ⚠ CADA ETAPA CONFERE SE A CENA AINDA É DESTA REABERTURA (revisão cruzada, 03/12/2026): um IFC leva segundos, e a
           pessoa que abre outra coisa no meio (todo caminho passa pelo fecharProjeto) ganharia as peças daqui por cima. */
        var vez = self._cenaSeq, valeAinda = function () { return self._cenaSeq === vez && !self._proj; };
        g.bimTrocaObra(obraId, { semCena: true });
        g._bimTrazidos = null;
        var seq = Promise.resolve();
        if (r) {
          try { self._retomarExtras(g, obraId, r.extras || {}); } catch (eX) {}
          var fatia = function (by) { return by.buffer.slice(by.byteOffset, by.byteOffset + by.byteLength); };
          (r.ifcs || []).forEach(function (i) {
            var d = ((m.disciplinas || []).filter(function (q) { return q.nome === i.nome || q.nome + ".ifc" === i.nome; })[0] || {}).disciplina;
            seq = seq.then(function () { return valeAinda() && bim && bim.abrirBytes ? bim.abrirBytes(fatia(i.bytes), i.nome, d) : null; });
          });
          (r.malhas || []).forEach(function (i) {
            var op = ((m.malhas || []).filter(function (q) { return q.nome === i.nome; })[0] || {}).opcoes || {};
            seq = seq.then(function () { return valeAinda() && bim && bim.importarMalha ? bim.importarMalha(i.nome, fatia(i.bytes), op) : null; });
          });
        }
        return seq.then(function () { return true; }, function (er) { return er || new Error("arquivo"); }).then(function (ok) {
          if (!valeAinda()) return false;      /* não mexe em nada: a cena, o `_abrindo` e o projeto já são de quem abriu depois */
          if (ok !== true) {
            /* um IFC do arquivo não entrou: projeto aberto pela metade seria salvo pela metade — volta à tela inicial */
            self._abrindo = false; self.fechar({});
            return false;
          }
          if (r && bim && bim.parametrosExtras && r.extras) { try { bim.parametrosExtras(r.extras); } catch (eP) {} }
          var ed = null; try { ed = g._bimEdOpsDe ? { ops: g._bimEdOpsDe(obraId) } : global.Store.obter(emp(), "bim_edicoes", obraId); } catch (eS) {}
          g._bimCenaObra = obraId;      /* o dono ANTES de montar (laço da área de teste, 19/10/2026) */
          if (bim && bim.editarAplicar) bim.editarAplicar((ed && ed.ops) || []);
          self._abrindo = false;
          var salvo = null;
          if (r) {
            var de = self._obraDosNiveis(m); if (de && de !== obraId) m = P().rechavear(m, de, obraId);
            /* ⚠ arquivo sem as operações ou sem os níveis (de outro programa): sem foto, o "Não salvar" não mexe na obra e o
               texto diz isso — melhor que "voltar" para uma mistura do arquivo com o que está na tela */
            if (Array.isArray(m.edicao) && Array.isArray(m.niveis)) {
              salvo = { ops: m.edicao, niveis: m.niveis.map(function (n) { var c = camposNivel(n); c.obraId = obraId; return c; }), d2: m.desenho2d || self.fotoObra(obraId).d2 };
            }
          }
          self._proj = { id: p.id, nome: p.nome, obraId: obraId, obraNome: obraNome(obraId) || p.obraNome, criadoEm: p.criadoEm, pasta: p.pasta, salvoEm: p.salvoEm || "", base: mesmo ? (p.base || "") : "", salvo: salvo };
          try { g._nivArvore(); } catch (eN) {}
          try { g._bimCascaContexto(); } catch (eC) {}
          self._abrirPlantaDoProjeto();
          self._retomarVista(b.vista);
          self.pintarTitulo();
          var fim = null;
          try { fim = r ? g._bimTrazerAusentes({ auto: true }) : g._bimRestaurar(); } catch (eT) {}
          Promise.resolve(fim).then(function () { self.pintarTitulo(); }, function () {});
          return true;
        });
      })["catch"](function () { self._abrindo = false; if (!self._proj) self._semNadaAberto(); return false; });
    },
    _retomarExtras: function (g, obraId, extras) {
      g._opExtras = { obra: obraId, dados: extras };
      if (!g._d2Config || !g._d2Config()) return;
      Object.keys(extras).forEach(function (k) {
        var mc = /^cad-(.+)\.json$/.exec(k); if (!mc || !extras[k] || !Array.isArray(extras[k].s)) return;
        if (!global.Bim2D._cadMem[mc[1]]) global.Bim2D._cadMem[mc[1]] = extras[k];      /* as linhas não mudam depois de vincular: a cópia do arquivo serve até o banco responder */
      });
    },
    /* a vista que estava na frente, se ela ainda existe */
    _retomarVista: function (v) {
      var g = G(); if (!g || !v || !v.id) return;
      try {
        if (v.tipo === "2d") { if (g._d2Config() && global.Bim2D.def(v.id)) g._d2Abrir(v.id, v.nome || global.Bim2D.def(v.id).nome || "Planta baixa"); }
        else if (v.tipo === "folha") { if (global.BimFolhaUI) global.BimFolhaUI.abrir(v.id); }
        else if (v.id === "3d" && g._bimVxEst().ativa !== "3d") g._bimVxAtivar("3d");
      } catch (e) {}
    },
    /* "Modelos IFC salvos na obra": o que antes abria sozinho, agora SOB PEDIDO */
    abrirModelosDaObra: function (obraId) {
      var self = this, g = G();
      if (!g || !obraId) return Promise.resolve(false);
      return new Promise(function (res) {
        self._fecharComPergunta(function () {
          self.esconderInicio();
          self.descarregarCena();
          g.bimTrocaObra(obraId);               /* a área de trabalho da obra, como sempre: a modelagem guardada nela e a obra no alto */
          var pr = null;
          try { pr = g._bimRestaurar(); } catch (e) { pr = null; }
          Promise.resolve(pr).then(function () { res(true); }, function () { res(true); });
        }, function () { res(false); });
      });
    },
    /* desistiu de abrir (ou a cópia falhou) depois de o projeto anterior fechar:
       a tela não fica vazia sem rumo — a tela inicial volta, se a cena está vazia */
    _semNadaAberto: function () {
      if (this._proj || !(global.App && global.App.view === "bim")) return;
      var b = B(), vazia = true;
      try { vazia = !((b && b.modelos) || []).some(function (m) { return m && !m.sintetico; }) && !((b && b.editarOps) ? b.editarOps() : []).length; } catch (e) {}
      if (vazia) this.mostrarInicio();
    },
    tirarDaLista: function (id) {
      var self = this;
      return this._mexerIndice(function (ix) { return P().ocultar(ix, id); }).then(function () {
        self._pintarInicio();
        toast("Saiu da lista de recentes. O projeto continua no sistema (Abrir projeto do sistema).", "ok");
        return true;
      });
    },
    abrirPasta: function (id) {
      var self = this;
      return this._lerIndice().then(function (ix) {
        var e = P().obter(ix, id);
        if (!e || !e.computador) { toast("Este projeto não tem arquivo na pasta do computador.", "aviso"); return false; }
        return fetch("/__projetos/abrir-pasta", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ arquivo: e.computador }) })
          .then(function (r) { return r.json(); }).then(function (j) {
            if (j && j.ok) { toast("Abri a pasta do projeto: " + (j.caminho || e.caminho || e.computador), "ok", 6000); return true; }
            toast("Não abri a pasta: " + ((j && j.erro) || "o servidor local recusou") + ".", "erro", 8000); return false;
          })["catch"](function () { toast("A pasta só abre no OrçaPRO instalado no computador.", "aviso"); return false; });
      });
    },

    /* ==================================================== TELA INICIAL */
    _host: function () {
      var palco = null;
      try { palco = (global.BimShell && global.BimShell.palco) ? global.BimShell.palco() : null; } catch (e) {}
      if (palco && document.body.contains(palco)) return palco;
      var c = document.getElementById("bim-canvas");
      return c ? c.parentNode : null;
    },
    inicioVisivel: function () {
      var el = this._inicio;
      return !!(el && el.style.display !== "none" && document.body.contains(el));
    },
    mostrarInicio: function () {
      var self = this, host = this._host();
      if (!host || (G() && G()._b4Janela3d)) return false;   /* a janela do 3D só mostra o modelo */
      this._css();
      var el = this._inicio;
      if (!el || !host.contains(el)) {
        el = document.createElement("div");
        el.className = "bp-inicio";
        el.setAttribute("data-bp-inicio", "1");
        el.setAttribute("role", "region");
        el.setAttribute("aria-label", "Início do BIM: novo projeto, abrir projeto e projetos recentes");
        host.appendChild(el);
        this._inicio = el;
        this._ligarInicio(el);
      }
      el.style.display = "";
      this._marcarInicio(true);
      this._tirarFaixa();   /* a tela inicial tem a lista das modelagens apagadas */
      this._pintarInicio();
      this._lerIndice().then(function () { self._pintarInicio(); });
      this._servidor().then(function () { self._pintarInicio(); });
      this._lerApagadas();
      return true;
    },
    esconderInicio: function () { if (this._inicio) { this._inicio.style.display = "none"; if (this._inicio._bi && this._inicio._bi.palco) this._inicio._bi.palco.parar(); } this._marcarInicio(false); },
    /* SEM PROJETO ABERTO, SÓ A TELA INICIAL (13/11/2026, pedido do Rogério): a faixa de ferramentas, as abas e os painéis só
       aparecem depois de abrir ou criar um projeto. A casca marca `data-rv-inicio` e o css/bim-fino.css esconde (os nós
       continuam no DOM: as e2e e os comandos por id seguem achando tudo). */
    _marcarInicio: function (on) {
      try {
        var raiz = global.BimShell && global.BimShell.raiz ? global.BimShell.raiz() : null;
        if (!raiz) return;
        if (on) raiz.setAttribute("data-rv-inicio", "1"); else raiz.removeAttribute("data-rv-inicio");
      } catch (e) { /* casca ainda não montada: o próximo mostrar/esconder marca */ }
    },
    _pintarInicio: function () {
      var el = this._inicio;
      if (!el || el.style.display === "none") return;
      var ix = this._ix || P().indiceNormal(null), rec = P().recentes(ix), b = B(), g = G(), cenaCheia = false;
      try { cenaCheia = !!(((b && b.modelos) || []).length || ((b && b.editarOps) ? b.editarOps() : []).length); } catch (e) {}
      var srv = this._srvRes;
      /* o que está aberto SEM projeto (a obra do alto) pode virar projeto daqui */
      var comoProj = cenaCheia && !this._proj && g && g._bimSel;
      /* A TELA INICIAL NOVA (26/12/2026, pedido 164): o palco do cubo em cima, os projetos logo abaixo e o BIM no Brasil e no mundo descendo a tela (pedidos 174 e 175).
         ⚠ O esqueleto é montado UMA vez e só os espaços mudam: este pintar roda 3 vezes ao abrir (índice, servidor) e refazer tudo
         recomeçava a abertura do cubo no meio. Sem js/biminicio.js a tela funciona do mesmo jeito, só sem o palco e as partes de leitura. */
      if (!el._bi || !el.contains(el._bi.cartao)) {
        /* (174) a tela desce em capítulos: o palco com o mural atrás, os projetos, e embaixo o que a pessoa vai passando */
        el.innerHTML = '<div class="bp-cartao bi-cartao"><div class="bi-topo"><div class="bp-cab" data-bi-vao="cab"></div><nav class="bi-nav" data-bi-vao="nav" aria-label="Partes desta tela"></nav></div>' +
          '<div class="bi-hero"><div class="bi-mural" aria-hidden="true"></div><div class="bi-palco" data-bi-palco></div><aside class="bi-prazo" data-bi-vao="prazo"></aside></div>' +
          '<div class="bi-miolo"><div data-bi-vao="acoes" data-bi-parte="projetos"></div><div data-bi-vao="nativ"></div><div class="bi-esq" data-bi-vao="esq"></div><div data-bi-vao="tpls"></div><div data-bi-vao="destaque"></div>' +
          '<section class="bi-mundo-s" data-bi-parte="mundo"><header><h3>O BIM no mundo e no Brasil</h3><p>Gire o globo e escolha um país, um estado ou uma cidade para ver o que ele exige e desde quando.</p></header><div class="bm" data-bi-vao="mundo"></div></section>' +
          '<div data-bi-vao="brasil" data-bi-parte="brasil"></div><div data-bi-vao="leituras" data-bi-parte="leituras"></div>' +
          '<div class="bi-par"><div data-bi-vao="eventos" data-bi-parte="eventos"></div><div data-bi-vao="novo"></div></div><div data-bi-vao="casa" data-bi-parte="casa"></div><div data-bi-vao="pe"></div></div></div>';
        var vaos = {}; [].forEach.call(el.querySelectorAll("[data-bi-vao]"), function (v) { vaos[v.getAttribute("data-bi-vao")] = v; });
        el._bi = { cartao: el.firstChild, vaos: vaos, html: {}, palco: null };
        var hp = el.querySelector("[data-bi-palco]");
        if (global.BimInicio && global.BimCuboLogo) el._bi.palco = global.BimInicio.palco(hp); else hp.style.display = "none";
        if (global.BimInicio) global.BimInicio.ligar(el, vaos);
      }
      var bi = el._bi;
      function poe(k, h) { if (bi.html[k] === h) return; bi.html[k] = h; bi.vaos[k].innerHTML = h; }
      poe("cab", '<div class="bp-marca">' + (global.IconesBim ? global.IconesBim.marca(30) : ico("obra", 28)) + '</div><div style="flex:1;min-width:0"><h2>NativBIM <b class="bi-ano">2027</b></h2>' +
          "<p>Abra um projeto ou comece um novo. O modelo só entra na tela quando você escolher.</p></div>" +
          (comoProj ? '<button type="button" class="bp-mini" data-bp="salvar-como" title="O que está aberto na obra “' + esc(obraNome(g._bimSel)) + '” vira um projeto (recentes, sistema e computador)">Salvar o que está aberto como projeto</button>' : "") +
          (cenaCheia ? '<button type="button" class="bp-mini" data-bp="voltar">Voltar ao modelo</button>' : "") +
          /* PRANCHA VIVA à vista na tela inicial (23/10/2026): a folha que abre o 3D no ponto tocado */
          (global.PranchaVivaUI && cenaCheia ? '<button type="button" class="bp-mini bp-mini-pri" data-bp="pviva" title="As pranchas do projeto aberto: toque num ponto e o 3D abre ali">' + ico("prancha", 14) + "Prancha Viva</button>" : ""));
      var recentes = '<section class="bp-sec" data-bp-recentes><h3>Projetos recentes</h3>' + this._htmlRecentes(rec, srv) + "</section>";
      /* CASA DE REFERÊNCIA (04/12/2026): a casa de dois pavimentos com as pranchas de todas as disciplinas, numa obra de exemplo.
         Quem ainda não tem projeto a vê primeiro; quem tem, vê os dele */
      var exemplos = '<section class="bp-sec bp-ref" data-bp-referencia><h3>Projeto de referência</h3>' +
          '<button type="button" class="bp-bt bp-ex bp-ref-card" data-bp="referencia" title="Abre a casa de referência numa obra de exemplo, separada das suas obras">' +
            '<img class="bi-foto" src="img/inicio/casa-referencia.webp" alt="Fachada da casa de referência" width="760" height="380" loading="lazy">' +
            "<b>Residência contemporânea, dois pavimentos</b>" +
            "<span>Arquitetura, estrutura, hidráulica, elétrica, climatização, orçamento e as pranchas prontas, ligadas ao 3D.</span></button>" +
        "</section>" +
        /* PROJETO EXEMPLO COMPLETO (25/10/2026): uma casa feita pelos comandos do sistema, com todas as disciplinas — abre numa
           obra de EXEMPLO (nunca na de um cliente); "Mostrar ao cliente" abre direto na Prancha Viva */
        '<section class="bp-sec bp-exemplo" data-bp-exemplo><h3>Projeto exemplo completo</h3><div class="bp-exemplo-linha">' +
          '<button type="button" class="bp-bt bp-ex" data-bp="exemplo" title="Abre o exemplo numa obra de exemplo, separada das suas obras">' +
            "<b>" + ico("obra", 16) + "Casa térrea, 3 quartos</b>" +
            "<span>Todas as disciplinas, terreno e orçamento 100 %, feitos pelos comandos do programa.</span></button>" +
          '<button type="button" class="bp-mini bp-mini-pri" data-bp="exemplo-cliente" title="Abre o exemplo e as pranchas dele na Prancha Viva: toque num ponto da folha e o 3D abre ali">' + ico("prancha", 14) + "Mostrar ao cliente</button>" +
        "</div></section>";
      poe("esq", rec.length ? recentes + exemplos : exemplos + recentes);
      poe("acoes", '<div class="bp-acoes">' +
          '<button type="button" class="bp-bt bp-pri" data-bp="novo"><b>' + ico("obra", 16) + "Novo projeto</b><span>Nome, obra, níveis e paredes</span></button>" +
          '<button type="button" class="bp-bt" data-bp="abrir-sistema"><b>' + ico("abrir", 16) + "Abrir projeto do sistema</b><span>Guardados neste aparelho</span></button>" +
          '<button type="button" class="bp-bt" data-bp="abrir-computador"' + (srv && srv.pasta ? ' title="' + esc(srv.pasta) + '"' : "") + "><b>" + ico("pasta", 16) + "Abrir projeto do computador</b><span>Um arquivo .opbim</span></button>" +
          /* ÁREA DE TESTE (14/10/2026, pedido do Rogério): abrir o BIM sem criar obra nem projeto, para experimentar */
          '<button type="button" class="bp-bt" data-bp="teste"><b>' + ico("editar", 16) + "Área de teste</b><span>O BIM vazio, sem obra, para experimentar</span></button>" +
        "</div>" + this._htmlApagadas());
      /* TEMPLATE DE INÍCIO (20/10/2026): começar do zero já pela disciplina — o cartão abre o Novo projeto com ele marcado */
      poe("tpls", global.BimTplInicio ? '<section class="bp-sec bp-tpls" data-bp-tpls><h3>Começar do zero com um template</h3><div class="bp-tpl-grade">' +
          global.BimTplInicio.grupos().map(function (gr) {
            return '<button type="button" class="bp-tpl" data-bp="tpl" data-id="' + esc(gr.id) + '" title="' + esc(gr.descricao) + '"><img src="img/inicio/tpl-' + esc(gr.id) + '.webp" alt="" width="640" height="384" loading="lazy">' +
              "<b>" + esc(gr.nome) + "</b><span>" + esc(gr.sub) + "</span></button>";
          }).join("") + '</div><p class="bp-sub" style="margin:8px 0 0">Níveis, vistas, penas e prancha do padrão RA já prontos.</p></section>' : "");
      poe("pe", '<section class="bp-sec" data-bp-modelos><h3>Modelos IFC salvos na obra</h3>' + this._htmlModelos() + "</section>" +
        '<p class="bp-rodape">Arraste para cá um projeto .opbim (abre o projeto) ou um modelo .ifc (abre sem projeto).</p>');
      /* NATIV Menu (js/nativmenuui.js): todas as disciplinas e ferramentas. Sem o arquivo, o espaço fica vazio e some */
      if (global.NativMenuUI) global.NativMenuUI.faixa(bi.vaos.nativ);
      if (bi.palco) bi.palco.tocar();
      this._porFotos(rec);
    },
    /* ==================================================== A FOTO ISOMÉTRICA DO PROJETO (26/12/2026, pedido 164)
       Sai da própria cena, em 640 px, quando o projeto é gravado e depois que ele abre; mora no banco do aparelho, fora do .opbim. */
    _chaveFoto: function (id) { return "foto:" + P().chaveIdb(emp(), id); },
    _fotografar: function (id) {
      var b = B(), r = null, c = null;
      try {
        if (!id || !this._proj || this._proj.id !== id || !global.Idb || !b || !b.fotoIso || !b.edificacao) return false;
        r = b.edificacao(); c = r && r.caixa; if (!c) return false;
        var a = 35 * Math.PI / 180, e = 30 * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e), us = [], vs = [], mg = 0.4;
        var Rr = [ca, 0, -sa], U = [-se * sa, ce, -se * ca], V = [ce * sa, se, ce * ca], mn = [c.min[0] - mg, c.min[1] - mg, c.min[2] - mg], mx = [c.max[0] + mg, c.max[1] + mg, c.max[2] + mg];
        [mn[0], mx[0]].forEach(function (x) { [mn[1], mx[1]].forEach(function (y) { [mn[2], mx[2]].forEach(function (z) { us.push(Rr[0] * x + Rr[2] * z); vs.push(-(U[0] * x + U[1] * y + U[2] * z)); }); }); });
        var u0 = Math.min.apply(null, us), u1 = Math.max.apply(null, us), v0 = Math.min.apply(null, vs), v1 = Math.max.apply(null, vs), falta = ((u1 - u0) - 2 * (v1 - v0)) / 2;
        if (falta > 0) { v0 -= falta / 2; v1 += falta / 2; } else { u0 += falta; u1 -= falta; }          /* sempre 2:1, o quadro do cartão */
        var T = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2];
        var f = b.fotoIso({ R: Rr, U: U, V: V, T: T, uT: Rr[0] * T[0] + Rr[2] * T[2], vT: -(U[0] * T[0] + U[1] * T[1] + U[2] * T[2]), u0: u0, u1: u1, v0: v0, v1: v1, min: mn, max: mx, largura: 640, instalacoes: false });
        if (!f || !f.ok || !f.url) return false;
        this._fotos = this._fotos || {}; this._fotos[id] = f.url;
        global.Idb.set(this._chaveFoto(id), f.url)["catch"](function () {});
        return true;
      } catch (e1) { return false; }       /* a foto é enfeite: nunca atrapalha salvar nem abrir */
    },
    _porFotos: function (rec) {
      var self = this, el = this._inicio; if (!el || !global.Idb) return;
      this._fotos = this._fotos || {};
      function poe(id, url) { [].forEach.call(el.querySelectorAll("[data-bi-foto]"), function (q) { if (q.getAttribute("data-bi-foto") === String(id) && !q.querySelector("img")) { var im = document.createElement("img"); im.alt = ""; im.src = url; q.innerHTML = ""; q.appendChild(im); q.classList.add("bi-com-foto"); } }); }
      rec.slice(0, 12).forEach(function (r) {
        if (self._fotos[r.id]) { poe(r.id, self._fotos[r.id]); return; }
        global.Idb.get(self._chaveFoto(r.id)).then(function (u) { if (u && /^data:image\//.test(u)) { self._fotos[r.id] = u; poe(r.id, u); } }, function () {});
      });
    },
    _htmlRecentes: function (rec, srv) {
      if (!rec.length) return '<p class="bp-vazio">Nenhum projeto ainda. O que você salvar aparece aqui, com a obra e a data.</p>';
      return '<table class="bp-tab"><tbody>' + rec.map(function (e) {
        var chips = [];
        if (e.sistema) chips.push('<span class="bp-chip" title="Guardado no banco deste aparelho: abre rápido, sem rede">Sistema</span>');
        if (e.computador) {
          var velho = e.computadorEm && e.salvoEm && e.computadorEm !== e.salvoEm;
          chips.push('<span class="bp-chip' + (velho ? " bp-velho" : "") + '" title="' + esc(e.caminho || e.computador) + '">' + (velho ? "Computador (cópia de " + esc(quando(e.computadorEm)) + ")" : "Computador") + "</span>");
        }
        if (e.baixado) chips.push('<span class="bp-chip" title="Versão online: o .opbim foi baixado para a pasta Downloads">Baixado (.opbim)</span>');
        return '<tr data-bp-proj="' + esc(e.id) + '"><td class="bi-td-foto"><button type="button" class="bi-foto-bt" data-bp="abrir-recente" data-id="' + esc(e.id) + '" data-bi-foto="' + esc(e.id) + '" tabindex="-1" aria-hidden="true">' + ico("obra", 26) + '</button></td><td class="bi-td-nome"><b class="bp-nome">' + esc(e.nome) + '</b><div class="bp-sub">obra ' + esc(e.obraNome || obraNome(e.obraId) || "—") + "</div></td>" +
          '<td class="bp-quando">' + esc(quando(e.salvoEm)) + "</td>" +
          '<td class="bp-onde">' + (chips.join("") || '<span class="bp-sub">—</span>') + "</td>" +
          '<td class="bp-acoes-linha"><button type="button" class="bp-mini bp-mini-pri" data-bp="abrir-recente" data-id="' + esc(e.id) + '">Abrir</button>' +
            '<button type="button" class="bp-mini" data-bp="tirar" data-id="' + esc(e.id) + '" title="Tira dos recentes; o projeto continua no sistema">Tirar da lista</button>' +
            (srv && e.computador ? '<button type="button" class="bp-mini" data-bp="pasta" data-id="' + esc(e.id) + '" title="' + esc(e.caminho || "") + '">Abrir pasta</button>' : "") + "</td></tr>";
      }).join("") + "</tbody></table>";
    },
    _htmlModelos: function () {
      var g = G(), regs = [], porObra = {};
      try { regs = global.Store.listar(emp(), "bim_modelos") || []; } catch (e) {}
      regs.forEach(function (r) { if (r && r.obraId) (porObra[r.obraId] = porObra[r.obraId] || []).push(r); });
      var obras = obrasVisiveis().filter(function (o) { return porObra[o.id]; });
      if (!obras.length) return '<p class="bp-vazio">Nenhuma obra tem modelo IFC guardado. Um IFC aberto dentro de uma obra fica guardado nela e aparece aqui.</p>';
      var sel = this._obraModelos;
      if (!sel || !porObra[sel]) sel = (g && g._bimSel && porObra[g._bimSel]) ? g._bimSel : obras[0].id;
      this._obraModelos = sel;
      return '<label class="bp-lbl">Obra<select data-bp-obra-modelos>' + obras.map(function (o) {
          return '<option value="' + esc(o.id) + '"' + (o.id === sel ? " selected" : "") + ">" + esc(o.nome || "Obra") + " (" + porObra[o.id].length + ")</option>";
        }).join("") + "</select></label>" +
        '<ul class="bp-lista">' + porObra[sel].map(function (r) { return "<li>" + esc(r.nome || "modelo") + (r.disciplina ? ' <span class="bp-sub">· ' + esc(r.disciplina) + "</span>" : "") + "</li>"; }).join("") + "</ul>" +
        '<button type="button" class="bp-mini bp-mini-pri" data-bp="abrir-modelos">Abrir os modelos desta obra</button>' +
        (global.PranchaVivaUI ? '<button type="button" class="bp-mini" data-bp="abrir-pviva" title="Abre os modelos desta obra e as pranchas dela na Prancha Viva: toque num ponto da folha e o 3D abre ali">' + ico("prancha", 14) + "Abrir na Prancha Viva</button>" : "") +
        '<p class="bp-sub" style="margin:6px 0 0">Abre a obra no alto, a modelagem guardada nela e os IFC que este aparelho tem guardados (sem pedir o arquivo).</p>';
    },
    _ligarInicio: function (el) {
      var self = this;
      el.addEventListener("click", function (e) {
        var b = e.target && e.target.closest ? e.target.closest("[data-bp]") : null;
        if (!b || !el.contains(b)) return;
        var a = b.getAttribute("data-bp"), id = b.getAttribute("data-id");
        if (a === "novo") self.novo();
        else if (a === "tpl") self.novo({ tpl: global.BimTplInicio ? global.BimTplInicio.primeiraDo(id) : null });
        else if (a === "abrir-sistema") self.abrirDoSistema();
        else if (a === "abrir-computador") self.abrirDoComputador();
        else if (a === "teste") self.areaTeste();
        else if (a === "referencia") self.abrirReferencia();
        else if (a === "exemplo") self.abrirExemplo();
        else if (a === "exemplo-cliente") self.abrirExemplo({ cliente: true });
        else if (a === "abrir-recente") self.abrirRecente(id);
        else if (a === "tirar") self.tirarDaLista(id);
        else if (a === "trazer") self.trazerDeVolta(id);
        else if (a === "descartar-apagada") self.descartarApagada(id);
        else if (a === "pasta") self.abrirPasta(id);
        else if (a === "abrir-modelos") self.abrirModelosDaObra(self._obraModelos);
        /* PRANCHA VIVA: os modelos da obra entram e a Prancha Viva abre por cima (a trava do módulo é do comando) */
        else if (a === "abrir-pviva") self.abrirModelosDaObra(self._obraModelos).then(function (ok) { if (ok && global.BimShell) { try { global.BimShell.executar("prancha-viva"); } catch (ePv) {} } });
        else if (a === "pviva") { self.esconderInicio(); if (global.BimShell) { try { global.BimShell.executar("prancha-viva"); } catch (ePv2) {} } }
        else if (a === "voltar") self.esconderInicio();
        else if (a === "salvar-como") self.salvarComo();
      });
      el.addEventListener("change", function (e) {
        var s = e.target;
        if (s && s.hasAttribute && s.hasAttribute("data-bp-obra-modelos")) { self._obraModelos = s.value; self._pintarInicio(); }
      });
      /* arrastar um arquivo para a tela inicial */
      el.addEventListener("dragover", function (e) { e.preventDefault(); el.classList.add("bp-arrastando"); });
      el.addEventListener("dragleave", function () { el.classList.remove("bp-arrastando"); });
      el.addEventListener("drop", function (e) {
        e.preventDefault(); el.classList.remove("bp-arrastando");
        var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (!f) return;
        if (/\.opbim$/i.test(f.name)) { f.arrayBuffer().then(function (ab) { self.abrirBytes(new Uint8Array(ab), { arquivoNome: f.name.replace(/\.opbim$/i, "") }); }); return; }
        var b2 = B();
        if (b2 && b2.abrirArquivo) { self.entrarSemProjeto(); self.esconderInicio(); b2.abrirArquivo(f); }
      });
    },

    /* ==================================================== BARRA DE TÍTULO */
    _agendarTitulo: function () {
      var self = this;
      clearTimeout(this._tTit);
      this._tTit = setTimeout(function () { self.pintarTitulo(); }, 250);
    },
    pintarTitulo: function () {
      var raiz = null;
      try { raiz = (global.BimShell && global.BimShell.raiz) ? global.BimShell.raiz() : null; } catch (e) {}
      if (!raiz) return;
      var nome = raiz.querySelector(".rv-titulo-nome");
      if (!nome) return;
      this._css();
      var self = this, tag = nome.querySelector(".bp-titulo"), sel = nome.querySelector("select.rv-obra"), p = this._proj;
      if (this._faixaRef && !(p && String(p.obraId) === this.CASA_REF_OBRA)) this._faixaReferencia(false);
      if (this._fundoRef && !(p && String(p.obraId) === this._fundoRef)) { this._fundoRef = null; try { if (global.BIM && global.BIM.fundoSessao) global.BIM.fundoSessao(null); } catch (eFs) {} }
      if (!tag) {
        tag = document.createElement("span");
        tag.className = "bp-titulo";
        nome.insertBefore(tag, nome.firstChild);
        tag.addEventListener("click", function (e) {
          var b = e.target && e.target.closest ? e.target.closest("[data-bp-tit]") : null;
          if (!b) return;
          var a = b.getAttribute("data-bp-tit");
          if (a === "fechar") self._fecharComPergunta(function () { self.mostrarInicio(); });
          else if (a === "inicio") self.mostrarInicio();
          else if (a === "vincular") self.vincularObra();
        });
      }
      if (sel && !sel._bpOuve) { sel._bpOuve = 1; sel.addEventListener("change", function () { setTimeout(function () { self.pintarTitulo(); }, 0); }); }   /* a etiqueta da área de teste sai quando se escolhe uma obra */
      if (!p) {
        if (sel) sel.style.display = "";
        tag.innerHTML = '<button type="button" class="bp-tbt" data-bp-tit="inicio" title="A tela inicial do BIM: novo projeto, abrir projeto, recentes">' + ico("obra", 13) + "<span>Início</span></button>" +
          (this.emAreaTeste() ? '<span class="bp-titulo-obra" data-bp-teste title="O BIM sem obra: o que se modela aqui não entra em obra nenhuma. Para guardar, use Novo projeto.">Área de teste (sem obra)</span>' : "");
        return;
      }
      /* com projeto aberto a obra é a DELE: o seletor sai do caminho */
      if (sel) sel.style.display = "none";
      var sujo = this.sujo();
      tag.innerHTML = '<span class="bp-titulo-nome" data-bp-titulo-nome title="' + esc(p.nome) + '">' + esc(p.nome) + "</span>" +
        (semObra(p.obraId)
          ? '<button type="button" class="bp-tbt bp-titulo-obra" data-bp-tit="vincular" data-bp-titulo-obra title="Projeto sem obra — clique para vincular a uma obra">sem obra · vincular…</button>'
          : '<span class="bp-titulo-obra" data-bp-titulo-obra>obra ' + esc(p.obraNome || obraNome(p.obraId)) + "</span>") +
        (sujo ? '<span class="bp-sujo" data-bp-sujo title="Alterações não salvas">●</span>' : "") +
        '<button type="button" class="bp-tbt" data-bp-tit="fechar" title="Fechar o projeto (pergunta antes, se houver alteração não salva)">×</button>';
    },

    _css: function () {
      if (document.getElementById("bp-css")) return;
      var s = document.createElement("style");
      s.id = "bp-css";
      s.textContent =
        ".bp-inicio{position:absolute;inset:0;z-index:30;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:28px 18px;" +
          "background:var(--rv-tela-2,#f7f9fb);color:var(--rv-painel-tx,#1a1a1a);font-size:13px;box-sizing:border-box}" +
        ".bp-inicio.bp-arrastando{outline:3px dashed var(--rv-foco,#1a6cb5);outline-offset:-12px}" +
        ".bp-cartao{width:min(1000px,100%);background:var(--rv-painel-bg,#f0f0f0);border:1px solid var(--rv-linha,#d4d4d4);border-radius:14px;" +
          "box-shadow:0 10px 30px var(--rv-sombra,rgba(0,0,0,.18));padding:20px 22px;box-sizing:border-box}" +
        ".bp-cab{display:flex;gap:14px;align-items:center;margin-bottom:16px}.bp-cab h2{margin:0;font-size:20px}" +
        ".bp-cab p{margin:3px 0 0;color:var(--rv-tx-fraco,#6a6a6a)}.bp-marca{display:flex;color:var(--rv-foco,#1a6cb5)}" +
        ".bp-acoes{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-bottom:16px}" +
        ".bp-bt{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:12px 14px;border-radius:12px;border:1px solid var(--rv-linha-forte,#b4b4b4);" +
          "background:var(--rv-tela,#fff);color:inherit;cursor:pointer;text-align:left;font:inherit;min-height:44px}" +
        ".bp-bt:hover{background:var(--rv-hover,#d8e6f2)}.bp-bt:focus-visible,.bp-mini:focus-visible,.bp-tbt:focus-visible{outline:2px solid var(--rv-foco,#1a6cb5);outline-offset:2px}" +
        ".bp-bt b{font-size:14px;display:flex;align-items:center;gap:8px}.bp-bt span{font-size:12px;color:var(--rv-tx-fraco,#6a6a6a);overflow-wrap:anywhere}" +
        ".bp-pri{border-color:var(--rv-foco,#1a6cb5);box-shadow:inset 0 0 0 1px var(--rv-foco,#1a6cb5)}" +
        ".bp-colunas{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:14px}@media (max-width:820px){.bp-colunas{grid-template-columns:1fr}.bp-cab{flex-wrap:wrap}.bp-cab>div:nth-child(2){flex-basis:calc(100% - 50px)}}" +
        ".bp-sec{border:1px solid var(--rv-linha,#d4d4d4);border-radius:12px;padding:12px 14px;background:var(--rv-tela,#fff);min-width:0}" +
        ".bp-sec h3{margin:0 0 8px;font-size:14px}.bp-tab{width:100%;border-collapse:collapse}" +
        ".bp-tab td{padding:7px 4px;border-top:1px solid var(--rv-linha,#d4d4d4);vertical-align:top}.bp-tab tr:first-child td{border-top:0}" +
        ".bp-nome{word-break:break-word}.bp-sub{font-size:11.5px;color:var(--rv-tx-fraco,#6a6a6a)}.bp-quando{white-space:nowrap;font-size:12px}" +
        ".bp-chip{display:inline-block;padding:1px 8px;border-radius:99px;font-size:11px;font-weight:600;background:var(--rv-ativo,#cce4f7);margin:0 4px 3px 0;white-space:nowrap}" +
        ".bp-chip.bp-velho{background:transparent;border:1px dashed var(--rv-linha-forte,#b4b4b4)}" +
        ".bp-acoes-linha{text-align:right}.bp-acoes-linha .bp-mini{margin:0 0 4px 4px}" +
        ".bp-mini{font:inherit;font-size:12px;padding:4px 10px;min-height:28px;border-radius:8px;border:1px solid var(--rv-linha-forte,#b4b4b4);" +
          "background:var(--rv-painel-bg,#f0f0f0);color:inherit;cursor:pointer;white-space:nowrap}" +
        ".bp-mini:hover{background:var(--rv-hover,#d8e6f2)}.bp-mini-pri{border-color:var(--rv-foco,#1a6cb5);font-weight:700}" +
        ".bp-apagadas{margin-top:18px!important}.bp-apagadas .bp-lista{list-style:none;padding:0;margin:8px 0 0}.bp-apagadas li{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:7px 0;border-top:1px solid var(--rv-linha,#d4d4d4)}" +
        ".bp-apagadas .bp-sub{margin:0}.bp-apagada-bt{margin-left:auto;display:flex;gap:6px}" +
        "#bp-apagada{position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:99990;display:flex;flex-wrap:wrap;align-items:center;gap:10px;max-width:min(760px,calc(100vw - 32px));box-sizing:border-box;" +
          "padding:12px 16px;border-radius:8px;background:var(--rv-tela,#fff);color:var(--rv-painel-tx,#1a1a1a);border:1px solid var(--rv-linha-forte,#b4b4b4);border-left:4px solid #d97706;box-shadow:0 10px 30px rgba(0,0,0,.28);font-size:13px;line-height:1.4}" +
        "#bp-apagada span{flex:1 1 300px}" +
        ".bp-vazio{color:var(--rv-tx-fraco,#6a6a6a);margin:4px 0}.bp-lbl{display:block;font-size:12px;margin-bottom:6px}" +
        ".bp-lbl select{display:block;width:100%;margin-top:3px}.bp-lista{margin:4px 0 10px;padding-left:18px;max-height:150px;overflow:auto}" +
        ".bp-exemplo{margin-bottom:16px}.bp-exemplo-linha{display:flex;gap:8px;align-items:stretch;flex-wrap:wrap}.bp-ex{flex:1;min-width:240px;text-align:left}" +
        ".bp-exemplo-linha .bp-mini{align-self:center}" +
        ".bp-tpls{margin-bottom:16px}.bp-tpl-grade{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}" +
        ".bp-tpl{display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:10px 12px;min-height:44px;border-radius:10px;border:1px solid var(--rv-linha-forte,#b4b4b4);" +
          "background:var(--rv-painel-bg,#f0f0f0);color:inherit;font:inherit;text-align:left;cursor:pointer}" +
        ".bp-tpl:hover{background:var(--rv-hover,#d8e6f2)}.bp-tpl:focus-visible{outline:2px solid var(--rv-foco,#1a6cb5);outline-offset:2px}" +
        ".bp-tpl svg{color:var(--rv-foco,#1a6cb5)}.bp-tpl b{font-size:13px}.bp-tpl span{font-size:11.5px;color:var(--rv-tx-fraco,#6a6a6a)}" +
        ".bp-rodape{margin:12px 0 0;font-size:11.5px;color:var(--rv-tx-fraco,#6a6a6a);text-align:center}" +
        ".bp-titulo{display:inline-flex;align-items:center;gap:7px;min-width:0;max-width:62%;flex-shrink:0}" +
        ".bp-titulo-nome{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}" +
        ".bp-titulo-obra{opacity:.78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:220px}" +
        ".bp-sujo{color:#f59e0b;font-size:11px}" +
        ".bp-tbt{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;border-radius:4px;border:1px solid rgba(255,255,255,.22);" +
          "background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:12px;cursor:pointer}.bp-tbt:hover{background:rgba(255,255,255,.18)}" +
        ".bp-tbt svg{width:13px;height:13px}" +
        ".bp-ref{margin-bottom:16px;border-color:var(--rv-foco,#1a6cb5)}.bp-ref-card{width:100%;box-sizing:border-box}" +
        ".bp-ref-faixa{position:absolute;bottom:44px;left:50%;transform:translateX(-50%);z-index:25;display:flex;align-items:center;gap:10px;width:max-content;max-width:calc(100% - 24px);box-sizing:border-box;" +
          "padding:6px 6px 6px 12px;border-radius:12px;background:var(--rv-painel-bg,#f0f0f0);color:var(--rv-painel-tx,#1a1a1a);border:1px solid var(--rv-foco,#1a6cb5);" +
          "box-shadow:0 6px 20px var(--rv-sombra,rgba(0,0,0,.18));font-size:12.5px;line-height:1.35}" +
        ".bp-ref-tag{display:inline-flex;align-items:center;gap:6px;font-weight:700;white-space:nowrap;color:var(--rv-foco,#1a6cb5)}" +
        ".bp-ref-tx{min-width:0;max-width:520px;color:var(--rv-tx-fraco,#6a6a6a)}.bp-ref-bt{min-height:32px}" +
        ".bp-ref-x{border:0;background:transparent;color:inherit;font:inherit;font-size:18px;line-height:1;cursor:pointer;min-width:32px;min-height:32px;border-radius:8px}" +
        ".bp-ref-x:hover{background:var(--rv-hover,#d8e6f2)}.bp-ref-x:focus-visible{outline:2px solid var(--rv-foco,#1a6cb5);outline-offset:2px}" +
        "@media (max-width:760px){.bp-ref-tx{display:none}.bp-ref-faixa{bottom:52px;padding:4px 4px 4px 10px;gap:6px}.bp-ref-tag{white-space:normal;font-size:12px;line-height:1.15;min-width:0}.bp-ref-bt{white-space:nowrap;flex-shrink:0}.bp-ref-x{flex-shrink:0}}";
      document.head.appendChild(s);
    }
  };

  /* ==================================================================
   * DUPLO CLIQUE NO ARQUIVO (21/11/2026) — pedido do Rogério: o .opbim (e o
   * .optpl/.opfam) abre no OrçaPRO pelo Explorer. O instalador associa as
   * extensões ao OrcaPRO-BIM.vbs "%1"; o .vbs entrega o caminho ao servidor
   * local (POST /__projetos/abrir-externo → um código de uso único) e abre
   * index.html?app=bim&arquivo=<código>. Aqui o código vira os bytes
   * (GET /__projetos/externo) e cada formato vai para o seu caminho de sempre:
   *   .opbim → abrirBytes (o mesmo do "Abrir projeto do computador");
   *   .optpl → OpFormato.lerTemplate + Gestao._optplAplicar (o mesmo do Template);
   *   .opfam → FamiliaImportUI.receber (o mesmo de arrastar a família no BIM).
   * O código sai do endereço na hora (recarregar não abre de novo) e espera o
   * BIM ficar pronto — sem ele, abrirBytes não tem onde montar a cena.
   * ================================================================== */
  BimProjetosUI.codigoExterno = function (busca) {
    var m = /[?&]arquivo=([a-f0-9]{16,64})(?:&|$)/.exec(String(busca == null ? (global.location && global.location.search) || "" : busca));
    return m ? m[1] : "";
  };
  BimProjetosUI.abrirExterno = function (codigo) {
    var self = this;
    if (!codigo || typeof fetch !== "function") return Promise.resolve(false);
    return fetch("/__projetos/externo?t=" + encodeURIComponent(codigo), { cache: "no-store" }).then(function (r) {
      if (!r.ok) return r.json().then(function (j) { throw new Error((j && j.erro) || ("erro " + r.status)); }, function () { throw new Error("erro " + r.status); });
      var nome = "";
      try { nome = decodeURIComponent(r.headers.get("X-Nome") || ""); } catch (eN) {}
      return r.arrayBuffer().then(function (ab) { return { bytes: new Uint8Array(ab), nome: nome }; });
    }).then(function (a) {
      var ext = (/\.([a-z]+)$/i.exec(a.nome) || [])[1];
      ext = ext ? ext.toLowerCase() : "";
      var semExt = a.nome.replace(/\.[a-z]+$/i, "");
      if (ext === "opbim") return self.abrirBytes(a.bytes, { arquivoNome: semExt });
      if (ext === "optpl") {
        var g = G(), txt = "";
        try { txt = new TextDecoder("utf-8").decode(a.bytes); } catch (eT) {}
        if (!g || !g._optplAplicar || !global.OpFormato) throw new Error("o leitor de template não carregou");
        var r = global.OpFormato.lerTemplate(txt, global.Familia ? global.Familia.validar : null);
        if (!r.ok) throw new Error(r.erros.join("; "));
        g._optplAplicar(r.template, r.avisos);
        return true;
      }
      if (ext === "opfam") {
        if (!global.FamiliaImportUI) throw new Error("o leitor de famílias não carregou");
        return global.FamiliaImportUI.receber([{ name: a.nome, _bytes: a.bytes }]).then(function (o) { return !!(o && o.importadas && o.importadas.length); });
      }
      throw new Error("formato não reconhecido (" + (a.nome || "sem nome") + ")");
    })["catch"](function (e) { toast("Não abri o arquivo: " + (e && e.message || e), "erro", 10000); return false; });
  };
  /* espera o BIM ficar pronto (pacote carregado, tela no BIM, leitor de .opbim no ar) — até 3 min */
  BimProjetosUI._ligarExterno = function () {
    var self = this, cod = this.codigoExterno();
    if (!cod) return;
    try {
      var u = new URL(global.location.href); u.searchParams["delete"]("arquivo");
      if (global.history && global.history.replaceState) global.history.replaceState(null, "", u.pathname + u.search + u.hash);
    } catch (eH) {}
    var t0 = Date.now();
    (function esperar() {
      var g = G(), C = global.Carregar, A = global.App;
      var pronto = g && global.OpFormato && global.BimBcf && (!C || C.pronto("bim")) && (!A || A.view === "bim" || A._appBim) && !document.getElementById("ui-loading");
      if (pronto) { self.abrirExterno(cod); return; }
      if (Date.now() - t0 > 180000) { toast("O BIM demorou a abrir; o arquivo não foi aberto. Abra pelo “Abrir projeto do computador”.", "erro", 10000); return; }
      setTimeout(esperar, 700);
    })();
  };
  if (typeof document !== "undefined" && document.addEventListener && global.location) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { BimProjetosUI._ligarExterno(); });
    else setTimeout(function () { BimProjetosUI._ligarExterno(); }, 0);
  }

  global.BimProjetosUI = BimProjetosUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimProjetosUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
