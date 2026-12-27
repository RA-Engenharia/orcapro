/* =====================================================================
 * avisos.js — Motor da CENTRAL DE AVISOS (sino da topbar) — PURO, sem
 * DOM/Store/localStorage. Promessa do site: "medições a aprovar, tarefas
 * atrasadas e restrições num sino só".
 *
 * Contrato: recebe SNAPSHOTS de dados (o wiring em ui.js/app.js lê o Store
 * e chama aqui) + a data de hoje em ISO yyyy-mm-dd, e devolve os avisos
 * agrupados e ordenados por prioridade (1 = alta):
 *   1. medicao-aprovar   → medições aguardando aprovação          (view "medicoes")
 *   1. tarefa-atrasada   → tarefas com prazo vencido              (view "tarefas")
 *   2. restricao-aberta  → restrições não resolvidas, críticas 1º (view "lastplanner")
 *   3. contrato-vencendo → contratos ativos vencendo em ≤30d OU
 *                          já vencidos (rótulo "vencido")         (view "contratos")
 *
 * Regras duras:
 *  - datas comparadas SEMPRE como string ISO yyyy-mm-dd (lexicográfico =
 *    cronológico; zero bug de timezone). Contagem de dias usa Date.UTC dos
 *    componentes — NUNCA new Date("yyyy-mm-dd") (que desloca no fuso local).
 *  - item malformado (null, sem id, prazo lixo) é PULADO — nunca derruba.
 *  - grupos vazios ficam FORA do resultado; total = soma dos itens.
 * Node-testável: node tools/test-avisos.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var MS_DIA = 86400000;
  // status de medição que contam como "a aprovar" (comparados em minúsculas)
  var STATUS_APROVAR = { "pendente": 1, "aguardando-aprovacao": 1, "pendente-aprovacao": 1, "enviada": 1 }; // "pendente" = status real do app (P.medicaoStatus)

  // "2026-07-11..." válido → devolve os 10 primeiros chars; qualquer lixo → null.
  function isoDia(s) {
    if (typeof s !== "string") return null;
    var m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return null;
    var mm = +m[2], dd = +m[3];
    if (mm < 1 || mm > 12 || dd < 1 || dd > 31) return null;
    return s.slice(0, 10);
  }
  function utcDe(iso) { // iso já validado por isoDia
    return Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
  }
  function difDias(deISO, ateISO) { // ate - de, em dias inteiros (UTC, sem DST)
    return Math.round((utcDe(ateISO) - utcDe(deISO)) / MS_DIA);
  }
  function maisDias(iso, n) {
    var d = new Date(utcDe(iso) + n * MS_DIA);
    function p2(x) { return (x < 10 ? "0" : "") + x; }
    return d.getUTCFullYear() + "-" + p2(d.getUTCMonth() + 1) + "-" + p2(d.getUTCDate());
  }
  function fmtBR(iso) { return iso.slice(8, 10) + "/" + iso.slice(5, 7) + "/" + iso.slice(0, 4); }
  function plural(n) { return n + " dia" + (n === 1 ? "" : "s"); }

  function mapaObras(obras) {
    var m = {};
    (obras || []).forEach(function (o) { if (o && o.id != null) m[o.id] = String(o.nome || ""); });
    return m;
  }
  function nomeObra(mapa, obraId) { return (obraId != null && mapa[obraId]) || ""; }
  function porChave(k) { // sort estável por chave string asc
    return function (a, b) { return a[k] < b[k] ? -1 : (a[k] > b[k] ? 1 : 0); };
  }

  var Avisos = {
    STATUS_APROVAR: STATUS_APROVAR,

    // Utilitários públicos de data (ISO yyyy-mm-dd; entrada inválida → null).
    diasEntre: function (deISO, ateISO) {
      var a = isoDia(deISO), b = isoDia(ateISO);
      return (a && b) ? difDias(a, b) : null;
    },
    somarDias: function (iso, n) {
      var a = isoDia(iso);
      return a ? maisDias(a, Math.round(+n) || 0) : null;
    },

    // dados = { medicoes, tarefas, restricoes, contratos, obras } (snapshots)
    // hojeISO = "yyyy-mm-dd"
    // → { total, grupos:[{ tipo, rotulo, prioridade, itens:[{id,titulo,detalhe,view,prioridade}] }] }
    calcular: function (dados, hojeISO) {
      var hoje = isoDia(hojeISO);
      if (!hoje) return { total: 0, grupos: [] }; // sem "hoje" confiável não há aviso certo
      dados = dados || {};
      var obras = mapaObras(dados.obras);
      var horizonteRestricao = maisDias(hoje, 7);
      var horizonteContrato = maisDias(hoje, 30);

      // 1) medições a aprovar (status na lista STATUS_APROVAR)
      var itMed = [];
      (dados.medicoes || []).forEach(function (m) {
        if (!m || m.id == null) return;
        var st = String(m.status == null ? "" : m.status).toLowerCase();
        if (!STATUS_APROVAR[st]) return;
        var nome = nomeObra(obras, m.obraId);
        itMed.push({
          id: m.id,
          titulo: "Medição Nº " + (m.numero != null ? m.numero : m.id) + " aguardando aprovação",
          detalhe: nome ? "Obra " + nome : "Obra não identificada",
          view: "medicoes", prioridade: 1
        });
      });

      /* 1b) DIÁRIOS — os dois lados do fluxo de aprovação.
       *
       * ⚠ O dono pediu, com estas palavras: o gestor "vai poder pedir para o
       * criador revisar algo onde vai voltar uma mensagem ao criador COMO
       * ALERTA". O recado era gravado e mostrado só para quem abrisse a lista
       * de diários — ou seja, quem redigiu podia passar dias sem saber que o
       * diário voltou. Um pedido de revisão que ninguém vê é o mesmo que
       * nenhum pedido de revisão.
       *
       * `dados.eu` é a identidade da sessão (usuarioId ou e-mail). Sem ela,
       * mostrar "devolvido para você" a todo mundo seria pior que não mostrar:
       * o gestor veria alerta de trabalho que não é dele. */
      var itRdoRev = [], itRdoApr = [];
      var eu = String((dados.eu == null ? "" : dados.eu)).trim().toLowerCase();
      (dados.rdos || []).forEach(function (r) {
        if (!r || r.id == null) return;
        var est = String(r.estado == null ? "" : r.estado);
        var nome = nomeObra(obras, r.obraId);
        var quando = isoDia(r.data);
        var ondeQuando = (nome ? "Obra " + nome : "Obra não identificada") + (quando ? " — " + fmtBR(quando) : "");

        /* voltou PARA MIM com pedido de correção */
        if (est === "em_revisao" && eu && String(r.autorId || "").trim().toLowerCase() === eu) {
          itRdoRev.push({
            id: r.id, _d: quando || "",
            titulo: "Diário " + (r.numero || r.id) + " devolvido para revisão",
            /* o motivo VAI no alerta: mandar a pessoa procurar o texto em
               outra tela é devolver trabalho sem informação */
            detalhe: (r.revisaoMotivo ? "“" + String(r.revisaoMotivo).slice(0, 120) + "”" : "sem motivo registrado")
                     + " · " + ondeQuando,
            view: "rdo", prioridade: 1
          });
        }
        /* esperando MINHA aprovação — e nunca o que eu mesmo escrevi */
        if (est === "em_aprovacao" && dados.souAprovador &&
            !(eu && String(r.autorId || "").trim().toLowerCase() === eu)) {
          itRdoApr.push({
            id: r.id, _d: quando || "",
            titulo: "Diário " + (r.numero || r.id) + " aguardando sua aprovação",
            detalhe: ondeQuando + (r.autor ? " · elaborado por " + r.autor : ""),
            view: "rdo", prioridade: 1
          });
        }
      });
      /* mais antigo primeiro: quem espera há mais tempo aparece antes */
      itRdoRev.sort(porChave("_d")); itRdoRev.forEach(function (x) { delete x._d; });
      itRdoApr.sort(porChave("_d")); itRdoApr.forEach(function (x) { delete x._d; });

      // 2) tarefas atrasadas: !concluida && prazo && prazo < hoje (string ISO)
      var itTar = [];
      (dados.tarefas || []).forEach(function (t) {
        if (!t || t.id == null || t.concluida) return;
        var prazo = isoDia(t.prazo);
        if (!prazo || !(prazo < hoje)) return; // sem prazo / prazo>=hoje → não é atrasada
        var nome = nomeObra(obras, t.obraId);
        itTar.push({
          id: t.id, _prazo: prazo,
          titulo: String(t.titulo || ("Tarefa " + t.id)),
          detalhe: "venceu há " + plural(difDias(prazo, hoje)) + (nome ? " — Obra " + nome : ""),
          view: "tarefas", prioridade: 1
        });
      });
      itTar.sort(porChave("_prazo")); // mais antiga (pior) primeiro
      itTar.forEach(function (x) { delete x._prazo; });

      // 3) restrições abertas: status !== "resolvida"; crítica = sem prazo OU prazo < hoje+7d
      var itRes = [];
      (dados.restricoes || []).forEach(function (r) {
        if (!r || r.id == null) return;
        if (String(r.status == null ? "" : r.status).toLowerCase() === "resolvida") return;
        var prazo = isoDia(r.prazo); // prazo lixo/ausente → sem prazo (crítica)
        var critica = !prazo || prazo < horizonteRestricao;
        var det;
        if (!prazo) det = "crítica — sem prazo definido";
        else if (prazo < hoje) det = "crítica — prazo vencido em " + fmtBR(prazo);
        else if (critica) det = "crítica — prazo " + fmtBR(prazo);
        else det = "prazo " + fmtBR(prazo);
        var nome = nomeObra(obras, r.obraId);
        itRes.push({
          id: r.id, _ordem: (critica ? "0" : "1") + (prazo || ""), critica: critica,
          titulo: String(r.desc || ("Restrição " + r.id)),
          detalhe: det + (nome ? " — Obra " + nome : ""),
          view: "lastplanner", prioridade: 2
        });
      });
      itRes.sort(porChave("_ordem")); // críticas primeiro; dentro, prazo mais cedo primeiro
      itRes.forEach(function (x) { delete x._ordem; });

      // 4) contratos: só ativos/indefinidos; fim ≤ hoje+30d entra —
      //    já vencido (fim < hoje) TAMBÉM avisa, com rótulo "vencido".
      var itCon = [];
      (dados.contratos || []).forEach(function (c) {
        if (!c || c.id == null) return;
        var st = String(c.status == null ? "" : c.status).toLowerCase();
        if (st && st !== "ativo") return; // encerrado/cancelado/etc → fora
        var fim = isoDia(c.fim);
        if (!fim || fim > horizonteContrato) return; // sem fim ou além de 30d → fora
        var det;
        if (fim < hoje) det = "vencido há " + plural(difDias(fim, hoje));
        else if (fim === hoje) det = "vence hoje";
        else det = "vence em " + plural(difDias(hoje, fim));
        itCon.push({
          id: c.id, _fim: fim,
          titulo: String(c.titulo || ("Contrato " + c.id)),
          detalhe: det, view: "contratos", prioridade: 3
        });
      });
      itCon.sort(porChave("_fim")); // vencidos primeiro, depois quem vence mais cedo
      itCon.forEach(function (x) { delete x._fim; });

      /* COMPRAS — atrasadas, sem confirmação do fornecedor, paradas. Tudo
         derivado por js/compraslinha.js (nunca gravado): sem o motor, não se
         afirma atraso de pedido nenhum. Prioridade: atraso (1), fornecedor sem
         resposta (2), parado (3) — o primeiro é obra sem material. */
      var itCompAtr = [], itCompForn = [], itCompPar = [];
      var CL = (typeof ComprasLinha !== "undefined") ? ComprasLinha : null;
      if (CL) (dados.compras || []).forEach(function (c) {
        if (!c || c.id == null) return;
        var s = CL.situacao(c, hoje);
        var nome = nomeObra(obras, c.obraId);
        var quem = c.fornecedorNome ? String(c.fornecedorNome) : "fornecedor";
        var base = "Pedido " + (c.numero || c.id) + " — " + quem;
        if (s.atrasado) itCompAtr.push({ id: c.id, _d: s.diasAtraso, titulo: base + " atrasado " + plural(s.diasAtraso),
          detalhe: (nome ? "Obra " + nome + " · " : "") + "previsto " + s.dataVigente.slice(8, 10) + "/" + s.dataVigente.slice(5, 7), view: "compras", prioridade: 1 });
        else if (s.status === "enviado" && s.parado) itCompForn.push({ id: c.id, _d: s.diasParado, titulo: base + " sem confirmação",
          detalhe: (nome ? "Obra " + nome + " · " : "") + s.motivoParado, view: "compras", prioridade: 2 });
        else if (s.parado) itCompPar.push({ id: c.id, _d: s.diasParado, titulo: base + " parado",
          detalhe: (nome ? "Obra " + nome + " · " : "") + s.motivoParado, view: "compras", prioridade: 3 });
      });
      [itCompAtr, itCompForn, itCompPar].forEach(function (arr) {
        arr.sort(function (a, b) { return b._d - a._d; });   /* o mais atrasado primeiro */
        arr.forEach(function (x) { delete x._d; });
      });

      /* CRONOGRAMA DAS OBRAS (planejador, 1C): os grupos JÁ AGRUPADOS por
         `CronoAlertas.agrupar` (uma unidade por obra e por tipo), que a fiação
         monta em fatias (js/avisos-ui.js) e entrega aqui prontos. Cada item
         leva `acao` (abre a obra na aba Cronograma com a linha), e não `view`.
         ⚠ O rótulo começa por "Cronograma:" — o grupo "Tarefas atrasadas" é
         do módulo Tarefas, e dois nomes iguais para coisas diferentes fazem a
         pessoa procurar no lugar errado. */
      var cronoP1 = [], cronoP2 = [];
      (dados.crono || []).forEach(function (g) {
        if (!g || !g.itens || !g.itens.length) return;
        var its = [];
        g.itens.forEach(function (it) {
          if (!it || it.id == null) return;
          its.push({ id: it.id, titulo: String(it.titulo || ""), detalhe: String(it.detalhe || ""), acao: it.acao || null, chave: it.chave || it.id,
            chaves: it.chaves || null, nivel: it.nivel, niveis: it.niveis || null, n: it.n || 1, prioridade: g.prioridade === 1 ? 1 : 2, crono: true });
        });
        if (!its.length) return;
        var gr = { tipo: String(g.tipo || "crono"), rotulo: String(g.rotulo || "Cronograma"), prioridade: g.prioridade === 1 ? 1 : 2, itens: its, crono: true };
        (gr.prioridade === 1 ? cronoP1 : cronoP2).push(gr);
      });

      /* CATÁLOGO DO FORNECEDOR (02/10/2026): quem passou do prazo de receber o
         pedido de catálogo atualizado. A conta de "devido" é do
         js/catalogoforn.js (`lembretesDevidos`) e chega pronta em
         `dados.catalogos`; aqui só o grupo. Só entra quem tem WhatsApp como
         canal — é o único que pede um clique de quem lê (o e-mail o servidor
         manda sozinho, e aviso sem ação é ruído). Prioridade 3: é rotina. */
      var itCat = [];
      (dados.catalogos || []).forEach(function (c) {
        if (!c || c.id == null || !c.whatsapp) return;
        itCat.push({ id: c.id, titulo: "Catálogo de " + String(c.nome || "fornecedor") + ": pedir atualização",
          detalhe: (+c.passados || 0) + " dias sem catálogo novo" + (c.email ? " · o e-mail sai sozinho" : "") + " · WhatsApp: 1 clique",
          view: "fornecedores", prioridade: 3, catalogo: true });
      });

      /* GARANTIA VENCENDO (js/ativos.js): chega pronta em `dados.garantias` = [{ id, nome, obraNome, estado, ate, dias }].
         ⚠ SÓ "vencendo". Pendente seria a obra nova inteira, e vencida não tem mais o que fazer: os dois virariam ruído. */
      var itGar = [];
      (dados.garantias || []).forEach(function (g) {
        if (!g || g.id == null || g.estado !== "vencendo" || !isoDia(g.ate)) return;
        itGar.push({ id: g.id, _ate: g.ate, titulo: String(g.nome || "Equipamento"),
          detalhe: (g.obraNome ? "Obra " + g.obraNome + " · " : "") + (g.dias > 0 ? "garantia vence em " + plural(g.dias) : "garantia vence hoje"), view: "obras", prioridade: 3 });
      });
      itGar.sort(porChave("_ate"));
      itGar.forEach(function (x) { delete x._ate; });

      /* MANUTENÇÃO (js/manutencao.js): chega pronta em `dados.manutencoes` = [{ id, nome, titulo, obraNome, estado, dias }], já em
         ordem. ⚠ SÓ atrasada e próxima. Pendente é cadastro por completar, e em dia não pede nada. */
      var itManA = [], itManP = [];
      (dados.manutencoes || []).forEach(function (m) {
        if (!m || m.id == null || typeof m.dias !== "number") return;
        var atr = m.estado === "atrasada"; if (!atr && m.estado !== "proxima") return;
        (atr ? itManA : itManP).push({ id: m.id, titulo: String(m.titulo || "Manutenção") + " · " + String(m.nome || "Equipamento"),
          detalhe: (m.obraNome ? "Obra " + m.obraNome + " · " : "") + (atr ? plural(-m.dias) + " de atraso" : m.dias > 0 ? "em " + plural(m.dias) : "é para hoje"), view: "obras", prioridade: atr ? 2 : 3 });
      });

      /* ETIQUETA QUE VAI PARAR DE ABRIR (js/ativosqr.js): `dados.etiquetas` = [{ id: obra, obraNome, dias }]. Prioridade 2: está colada na obra do cliente. */
      var itEtq = [];
      (dados.etiquetas || []).forEach(function (e) {
        if (!e || e.id == null || typeof e.dias !== "number") return;
        itEtq.push({ id: e.id, titulo: "Etiquetas da obra " + String(e.obraNome || ""), detalhe: (e.dias > 0 ? "param de abrir em " + plural(e.dias) : "pararam de abrir") + ": o servidor não está renovando. Confira a licença ou fale com a RA Engenharia", view: "obras", prioridade: 2 });
      });

      // monta grupos (vazios ficam FORA), já em ordem de prioridade
      var grupos = [];
      if (itCompAtr.length) grupos.push({ tipo: "compra-atrasada", rotulo: "Compras atrasadas", prioridade: 1, itens: itCompAtr });
      /* a devolução vem PRIMEIRO: é a única em que alguém está parado
         esperando uma ação de quem está lendo o alerta */
      if (itRdoRev.length) grupos.push({ tipo: "rdo-revisao", rotulo: "Diários devolvidos para você", prioridade: 1, itens: itRdoRev });
      if (itRdoApr.length) grupos.push({ tipo: "rdo-aprovar", rotulo: "Diários a aprovar", prioridade: 1, itens: itRdoApr });
      if (itMed.length) grupos.push({ tipo: "medicao-aprovar", rotulo: "Medições a aprovar", prioridade: 1, itens: itMed });
      if (itTar.length) grupos.push({ tipo: "tarefa-atrasada", rotulo: "Tarefas atrasadas", prioridade: 1, itens: itTar });
      cronoP1.forEach(function (g) { grupos.push(g); });
      if (itRes.length) grupos.push({ tipo: "restricao-aberta", rotulo: "Restrições abertas", prioridade: 2, itens: itRes });
      if (itCompForn.length) grupos.push({ tipo: "compra-sem-confirmacao", rotulo: "Pedidos sem confirmação do fornecedor", prioridade: 2, itens: itCompForn });
      cronoP2.forEach(function (g) { grupos.push(g); });
      if (itManA.length) grupos.push({ tipo: "manutencao-atrasada", rotulo: "Manutenções atrasadas", prioridade: 2, itens: itManA, acao: { valor: "man-abrir", id: "atrasada" } });
      if (itEtq.length) grupos.push({ tipo: "etiqueta-parando", rotulo: "Etiquetas de equipamento", prioridade: 2, itens: itEtq, acao: { valor: "atv-abrir", id: "" } });
      if (itCompPar.length) grupos.push({ tipo: "compra-parada", rotulo: "Pedidos parados", prioridade: 3, itens: itCompPar });
      if (itCon.length) grupos.push({ tipo: "contrato-vencendo", rotulo: "Contratos vencendo", prioridade: 3, itens: itCon });
      if (itGar.length) grupos.push({ tipo: "garantia-vencendo", rotulo: "Garantias vencendo", prioridade: 3, itens: itGar, acao: { valor: "atv-vencendo", id: "" } });
      if (itManP.length) grupos.push({ tipo: "manutencao-proxima", rotulo: "Próximas manutenções", prioridade: 3, itens: itManP, acao: { valor: "man-abrir", id: "proxima" } });
      if (itCat.length) grupos.push({ tipo: "catalogo-atualizar", rotulo: "Catálogos de fornecedor", prioridade: 3, itens: itCat });
      var total = 0;
      grupos.forEach(function (g) { total += g.itens.length; });
      return { total: total, grupos: grupos };
    }
  };

  global.Avisos = Avisos;
  if (typeof module !== "undefined" && module.exports) module.exports = Avisos;
  // global = window no browser; no Node (teste) usa o global real.
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
