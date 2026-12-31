/* =====================================================================
 * hidkitui.js — PROJETO INTELIGENTE na tela (fiação FINA do js/hidkit.js e do js/hidambiente.js).
 *
 * O que faz (pedido do Rogério, 17/10/2026):
 *  · posicionar o aparelho → o KIT nasce sozinho (válvula com a prumada até a laje, registro, esperas, ralo do box);
 *  · o 2º aparelho do mesmo cômodo → o AMBIENTE se liga sozinho (caixa sifonada, ventilação, ramal DN 100);
 *  · mover o aparelho → o kit e as ligações se refazem; apagar → o kit sai; Ctrl+Z desfaz tudo de uma vez (um lote);
 *  · peça do kit editada À MÃO → pergunta antes de sobrescrever.
 *
 * Gancho: o js/biminstui.js chama HidKitUI.aoReconstruir(st, famAval) a cada replay do editor. O trabalho roda FORA do
 * replay (setTimeout): gravar op dentro do rebuild reentraria no editor.
 * ⚠ DESFAZER: depois de um Ctrl+Z o kit e o aparelho podem ficar desencontrados de propósito (o usuário voltou o kit);
 *   o estado desencontrado vira "aceito" e só um NOVO movimento do aparelho refaz o kit — senão o kit voltava sozinho
 *   e o Ctrl+Z nunca desfazia.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n) { return global[n] || null; }
  function B() { return global.BIM || null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function status(t) { try { if (global.BimShell && BimShell.status) BimShell.status(t); } catch (e) {} }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }
  function d2(a, b) { var dx = a.x - b.x, dz = a.z - b.z; return Math.sqrt(dx * dx + dz * dz); }
  function num0(v) { var n = Number(v); return isFinite(n) ? n : 0; }
  /* nº de ops da PESSOA (sem o lote "ifc-ref" das paredes de referência, que entra/sai com o IFC e não é ação dela) */
  function nOpsDe(c) { return c && c.nOps != null ? c.nOps : arr(c && c.ops).length; }
  var LS = "orcapro:hidkit:auto", LSB = "orcapro:hidkit:baldrame";
  function lsLer(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function lsGravar(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  var PASSOS_TA = { inicio: 0.02, preparo: 0.15, fim: 0.85 };   /* planejarPassos: onde a barra está ao começar, ao terminar a leitura e ao começar o fechamento (apresentação) */   // hid:ok frações da barra de progresso (tela)
  var CX_TIPOS = { tigre: 1, alvenaria: 1, premoldado: 1, pvc300: 1 };   /* as caixas de inspeção que o painel oferece (js/hidcigeo.js) */
  var U = {
    VERSAO: 1, MAX_AVISOS: 8,   // hid:ok quantos avisos o painel mostra (o resto fica no resultado)
    _vistos: null, _len: null, _ignorar: {}, _agendado: false, _ocupado: false, ultimo: null, perguntar: null,
    /* VIGA BALDRAME: "por_baixo" (padrão) ou "atravessar"; sem viga no modelo, o parâmetro { altura, largura, topo } (m) */
    modoBaldrame: lsLer(LSB, "por_baixo") === "atravessar" ? "atravessar" : "por_baixo",
    baldrameParam: (function () { try { return JSON.parse(lsLer(LSB + ":param", "null")); } catch (e) { return null; } })(),
    pisoAcabado: (function () { var v = parseFloat(lsLer(LSB + ":pisoAcabado", "")); return isFinite(v) ? v : null; })(),
    alturaVent: (function () { var v = parseFloat(lsLer(LSB + ":alturaVent", "")); return isFinite(v) && v > 0 ? v : null; })(),   /* VENTILAÇÃO: altura de saída do terminal acima do piso (m); vazio = o padrão do motor (+3,50) */   /* NÍVEL AUTOMÁTICO: o piso acabado padrão do projeto (m) */
    /* PENDÊNCIAS FINAIS (18/10/2026): o TIPO da caixa de inspeção da linha da rede — padrão a caixa de 0,60 m de alvenaria;
       pré-moldada de concreto; ou o dispositivo de PVC Ø 300 (a 8160 não o aceita na rede enterrada: fica a pendência) — e a tampa */
    /* 23/12/2026 (o RT da RA: "sair o traçado automático já com a caixa de inspeção e caixa de gordura feita da Tigre"): o padrão é a TIGRE onde a norma aceita e alvenaria no resto, caixa por caixa */
    tipoCaixa: (function () { var v = lsLer(LSB + ":tipoCaixa", "tigre"); return CX_TIPOS[v] ? v : "tigre"; })(),
    tampaCaixa: lsLer(LSB + ":tampaCaixa", "concreto") === "ferro" ? "ferro" : "concreto",
    /* B2b (06/11/2026): o LADO DA RUA / SAÍDA DO ESGOTO (z0 | x1 | z1 | x0, o lado da caixa envolvente — o mesmo parametros.ladoSaida do pluvial e
       do barrilete). Vazio = automático: o portão no muro da divisa, senão a porta externa (js/hidimplantacao.js ladoFrente) */
    /* ladoSaida: getter/setter no fim do arquivo (por empresa + usuário + obra, como o `ligado`) */
    parametros: function () { var p = { baldrameModo: U.modoBaldrame, tipoCaixa: U.tipoCaixa, tampa: U.tampaCaixa }; if (U.baldrameParam) p.baldrame = U.baldrameParam; if (U.pisoAcabado != null) p.pisoAcabado = U.pisoAcabado; if (U.alturaVent != null) p.alturaSaidaVentilacao = U.alturaVent; if (U.redeAutomatica === false) p.redeAutomatica = false; if (U.ladoSaida) p.ladoSaida = U.ladoSaida; return p; },
    definirCaixa: function (campo, valor) {
      if (campo === "tipo" && CX_TIPOS[valor]) { U.tipoCaixa = valor; lsGravar(LSB + ":tipoCaixa", valor); }
      else if (campo === "tampa" && (valor === "concreto" || valor === "ferro")) { U.tampaCaixa = valor; lsGravar(LSB + ":tampaCaixa", valor); }
      else return null;
      var c = U._ctx(); if (!c) { U._redesenhar(); return null; }
      if (!arr(c.estado.hidRedes).length) { U._redesenhar(); return { ok: true, semRede: true }; }
      return U.refazerRede();   /* as caixas da rede saem de novo com o tipo/tampa novos (um lote, Ctrl+Z desfaz) */
    },
    /* refaz TODAS as linhas da rede no estado dado (os ambientes que mudaram entram nelas) — devolve as ops */
    _redes: function (cOps, est, avaliarFam, opsAcum) {
      var HR = dep("HidRede"), BE = dep("BimEdit"); if (!HR || !BE || !arr(est.hidRedes).length) return { ops: [], resultados: [] };
      var novas = [], res = [], todos = cOps.concat([{ op: "lote", id: "previa", ops: opsAcum.slice() }]), e2 = est;
      arr(est.hidRedes).forEach(function (r) {
        var R = HR.gerar({ estado: e2, avaliarFam: avaliarFam, ops: todos, rede: r.id, parametros: U.parametros() });
        res.push(R);
        /* o resumo da rede (decisões e pendências) vai na 1ª peça nova do lote — o memorial lê (HidKitUI.decisoes) */
        var o1 = R.ops.filter(function (o) { return o.op !== "apagar" && o.op !== "desanotar"; })[0];
        if (o1) o1.redeInfo = { id: r.id, baldrame: r.baldrame || "por_baixo", decisoes: R.decisoes, pendencias: R.pendencias.map(function (p) { return { chave: p.chave, motivo: p.motivo }; }), caixas: R.caixas.length, interferencias: R.interferencias.length };
        if (R.ops.length) { R.ops.forEach(function (o) { novas.push(o); }); todos = cOps.concat([{ op: "lote", id: "previa", ops: opsAcum.concat(novas) }]); e2 = BE.aplicar(todos); }
      });
      return { ops: novas, resultados: res };
    },
    /* confirmação (a e2e troca por uma função; na tela é o confirm do navegador) */
    /* ⚠ A RESPOSTA DA PESSOA VALE PARA O TRAÇADO INTEIRO (revisão de 22/12/2026): as tentativas automáticas e o Tab replanejam sem perguntar de novo, e "não
       perguntar" queria dizer REFAZER — quem tinha respondido "não" para o banheiro A perdia a edição à mão quando uma tentativa fechava o banheiro B.
       A resposta fica em opcoes._respostas e volta igual em todo replanejamento; o que ela não respondeu fica como está.
       O tempo que a pessoa leva para responder não é cálculo: sai da conta do teto das tentativas (_msPergunta). */
    _msPergunta: 0,
    _confirmarManual: function (opcoes, chave, txt) {
      var R = opcoes._respostas;
      if (R && Object.prototype.hasOwnProperty.call(R.por, chave)) return R.por[chave];
      if (opcoes.perguntarManual === false) return !(R && R.perguntou);
      var t0 = U._agora(), sim = U._confirmar(txt); U._msPergunta += U._agora() - t0;
      if (R) R.por[chave] = sim;
      return sim;
    },
    _confirmar: function (txt) { if (typeof U.perguntar === "function") return !!U.perguntar(txt); try { return global.confirm ? global.confirm(txt) : false; } catch (e) { return false; } },
    /* ⚠ no ciclo do replay usa o estado que o replay acabou de montar (st): o BIM.editarEstado() recalcula o quantitativo
       inteiro a cada chamada — numa obra grande isso pesava em todo clique */
    _ctx: function (st) {
      var b = B(); if (!b || !b.editarOps) return null;
      var estado = st || null;
      if (!estado) { if (!b.editarEstado) return null; var est = b.editarEstado(); if (!est || !est.estado) return null; estado = est.estado; }
      /* IFC de arquitetura de cliente (06/11/2026): as paredes do IFC entram como REFERÊNCIA (só leitura, nunca gravadas) —
         sem elas o Traçar não achava parede nenhuma no banheiro do IFC (js/bim.js, refIfcContexto) */
      var ops = b.editarOps(), nOps = ops.length, rf = null; try { rf = b.refIfcContexto ? b.refIfcContexto(ops, estado) : null; } catch (eRf) { rf = null; }
      if (rf) { ops = rf.ops; estado = rf.estado; }
      return { b: b, estado: estado, ops: ops, nOps: nOps, avaliarFam: function (f, t, i) { return b.familiaAvaliar(f, t, i); } };
    },
    /* a seleção que o Traçar lê: a da tela mais os aparelhos PRESOS que o último clique ou janela deixou de fora (js/hidloucapresa.js, 28/12/2026) —
       sem eles, selecionar o banheiro inteiro com as louças presas viraria "nada selecionado" */
    _sel: function (c) {
      var L = global.HidLoucaPresa, s = c && c.b.selecao ? arr(c.b.selecao().uids).slice() : [];
      arr(L && L.presas ? L.presas() : []).forEach(function (u) { if (s.indexOf(u) < 0) s.push(u); });
      return s;
    },
    _vizinhos: function (estado) {
      var K = dep("HidKit");
      return function (f) {
        var fi = arr(estado.familias).filter(function (x) { return String(x.id) === String(f); })[0]; if (!fi || !K) return [];
        /* B3 (06/11/2026): os vizinhos do MESMO cômodo (sem parede entre os dois) — a conta é do js/hidkit.js (vizinhosDe) */
        return K._int && K._int.vizinhosDe ? K._int.vizinhosDe(estado, fi) : [];
      };
    },
    /* assinatura (tipo + parâmetros de instância que mexem no corpo) de cada reservatório do modelo: mudou = a caixa foi trocada/editada */
    _cxSig: null,
    /* a POSE de cada reservatório na última conta (24/12/2026): alinhar/mover a caixa d'água deixava o barrilete para trás, com as pontas
       soltas — o arraste da rede recusa andar um barrilete inteiro. Agora mudou de lugar = o barrilete se refaz, como na troca do tipo. */
    _cxPose: {}, _cxPoseVista: null,
    _caixasMovidas: function () {
      var v = U._cxPoseVista, a = U._cxPose; U._cxPoseVista = JSON.parse(JSON.stringify(a));
      return v ? Object.keys(a).filter(function (id) { return v[id] != null && v[id] !== a[id]; }) : [];
    },
    /* o barrilete desta caixa foi editado à mão depois de montado? (op sem a marca dele tocando uma peça dele) */
    _barManual: function (ops, caixaId) {
      var K = dep("HidKit"), HBR = dep("HidBarrilete"), lista = K.achatar(ops), ids = {}, ultimo = -1;
      HBR.anteriores(lista, caixaId).forEach(function (id) { ids[id] = 1; });
      lista.forEach(function (o, i) { if (o && o.id != null && o.bar != null && ids[String(o.id)]) ultimo = i; });
      return lista.some(function (o, i) { return i > ultimo && o && o.bar == null && ((o.id != null && ids[String(o.id)]) || (o.trecho != null && ids[String(o.trecho)])); });
    },
    /* as ops que refazem o barrilete da caixa `id` depois das ops `ops0` (a troca, o mover): apaga o anterior e monta de novo.
       null = esta caixa não tem barrilete montado pelo programa */
    _opsRefazerBar: function (c, ops0, id) {
      var K = dep("HidKit"), HBR = dep("HidBarrilete"), BE = dep("BimEdit"); if (!K || !HBR || !BE) return null;
      var todos = arr(c.ops).concat(ops0.length ? [{ op: "lote", id: "previa", ops: ops0.slice() }] : []);
      var ant = HBR.anteriores(K.achatar(todos), id); if (!ant.length) return null;
      var ops = ant.map(function (idB) { return { op: "apagar", id: idB }; });
      todos = arr(c.ops).concat([{ op: "lote", id: "previa", ops: ops0.concat(ops) }]);
      var RB = HBR.montar({ estado: BE.aplicar(todos), avaliarFam: c.avaliarFam, ops: todos, parametros: U.parametros(), caixa: id, pressao: true, oferta: false, programa: U._programa() });
      return ops.concat(RB.ops);
    },
    /* ALINHAR a caixa d'água (js/bimalinharinst.js comFamilia): o mover dela + o barrilete refeito no lugar novo, num lote só. Vale também com o
       lançamento automático desligado: o Alinhar sempre leva a rede junto. null = sem barrilete, ou a pessoa preferiu manter o editado à mão */
    refazerBarAoMover: function (id, opMover) {
      var c = U._ctx(); if (!c || id == null) return null; id = String(id);
      var K = dep("HidKit"), HBR = dep("HidBarrilete"); if (!K || !HBR || !HBR.anteriores(K.achatar(c.ops), id).length) return null;
      if (U._barManual(c.ops, id) && !U._confirmar(U._txtBarManual(id))) return null;
      var ops = U._opsRefazerBar(c, [opMover], id); if (!ops) return null;
      U._barJaRefeito = id;   /* o ciclo do replay não refaz de novo */
      return [opMover].concat(ops);
    },
    _barJaRefeito: null,
    _txtBarManual: function (id) { return "A caixa d'água " + id + " mudou de lugar e o barrilete dela foi editado à mão.\n\nRefazer o barrilete no lugar novo (a edição manual é substituída)?\n\nCancelar deixa os tubos onde estão, soltos da caixa."; },
    _sigCaixas: function (c) {
      var o = {}; arr(c && c.estado && c.estado.familias).forEach(function (f) {
        if (!U.RESERVATORIO.test(String(f.famId)) || /cisterna/.test(String(f.famId))) return;
        var i = {}, k = {}, av = null, i0 = f.inst || {};
        Object.keys(i0).filter(function (n) { return !/^(Ad_|Ang_|Y_)/.test(n); }).sort().forEach(function (n) { i[n] = i0[n]; });
        try { av = c.avaliarFam ? c.avaliarFam(f.famId, f.tipoId, i) : null; } catch (eA) { av = null; }
        if (av && av.valores) Object.keys(av.valores).sort().forEach(function (n) { var v = av.valores[n]; if (typeof v === "number" || typeof v === "string") k[n] = v; });   /* o tipo avaliado: pega também o "Editar tipo" */
        o[String(f.id)] = String(f.famId) + "|" + String(f.tipoId) + "|" + JSON.stringify(i) + "|" + JSON.stringify(k);
        U._cxPose[String(f.id)] = [f.x, f.y, f.z, f.rotY].map(function (v) { return Math.round((Number(v) || 0) * 10000); }).join("|");
      });
      return o;
    },
    _caixasTrocadas: function (nova) { var v = U._cxSig || {}; return Object.keys(nova).filter(function (id) { return v[id] != null && v[id] !== nova[id]; }); },
    /* TROCOU A CAPACIDADE/TIPO DA CAIXA (ex.: 500 → 250 L): as ligações já seguem as cotas do tipo novo (conectores da família); aqui o barrilete
       dela se refaz — apaga o anterior e monta de novo (HidBarrilete.montar: saída, ventilação, extravasor, limpeza, boia, colunas AF) — num
       lote só, aplicado direto (sem prévia), encadeado com a troca (um Ctrl+Z desfaz os dois). Só com caixa que já tinha barrilete montado. */
    _refazerCaixas: function (c, ids, moveu) {
      if (U._plano || U._ocupado || !U._sincAuto()) return false;
      var K = dep("HidKit"), HBR = dep("HidBarrilete"), BE = dep("BimEdit"); if (!K || !HBR || !BE) return false;
      var ops = [], feitos = 0;
      ids.forEach(function (id) {
        if (moveu && HBR.anteriores(K.achatar(c.ops), id).length && U._barManual(c.ops, id) && !U._confirmar(U._txtBarManual(id))) return;
        var novas = U._opsRefazerBar(c, ops, id); if (!novas) return;
        ops = ops.concat(novas); feitos++;
      });
      if (!feitos || !ops.length) return false;
      var ok = U._gravar(c, ops, "hidcaixa-tipo");
      if (ok) { var c2 = U._ctx(); if (c2) { U._lote = { len: U._len, encadear: true }; U._cxSig = U._sigCaixas(c2); } U._redesenhar(); }
      status(!ok ? "O editor recusou o refazer do barrilete da caixa." : moveu ? "Caixa d'água mudou de lugar: o barrilete foi refeito na posição nova (saída, registros, extravasor, limpeza e colunas). Ctrl+Z desfaz." : "Caixa d'água trocada: o barrilete foi refeito nas cotas do tipo novo (extravasor, limpeza, boia, saída e colunas). Ctrl+Z desfaz.");
      return ok;
    },
    aoReconstruir: function (st) {
      U._st = st || null;
      U._conferirCoresVelhas();
      if (U._agendado || U._ocupado) return;
      U._agendado = true;
      setTimeout(function () { U._agendado = false; var s0 = U._st; U._st = null; try { U.processar(s0); } catch (e) { try { console.warn("HidKitUI", e); } catch (e2) {} }
        /* o CADEADO do Alinhar (js/bimalinharinst.js): a referência andou → a peça travada acompanha */
        try { var AIc = global.BimAlinharInst; if (AIc && AIc.conferir && !U._ocupado) { var c2 = U._ctx(); if (c2) AIc.conferir(c2.estado); } } catch (eAI) {} }, 0);
    },
    /* o projeto acabou de abrir com a caixa d'água fora do ponto: uma linha na barra de baixo, sem mexer em nada */
    _avisarFora: function (c) {
      var L = U.caixasFora(c); if (!L.length) return false;
      status("Caixa d'água " + L[0].caixa + ": " + U._textoFora(L[0]) + ". Para acertar: botão direito na caixa > Religar os tubos desta caixa (mostra a prévia antes).");
      return true;
    },
    /* o ciclo: o que entrou, mudou ou saiu desde a última vez */
    processar: function (st) {
      var K = dep("HidKit"), c = U._ctx(st); if (!K || !c) return null;
      var fams = arr(c.estado.familias), len = nOpsDe(c), ids = fams.map(function (f) { return String(f.id); });
      U._ligarNivel();
      var sigCx = U._sigCaixas(c);
      var cxMov = U._caixasMovidas(), jaBar = U._barJaRefeito; U._barJaRefeito = null;   /* sempre: também atualiza a pose vista (abrir, desfazer e importar aceitam a de agora) */
      if (U._vistos == null) { U._vistos = ids; U._len = len; U._nivelBase(c.estado); U._cxSig = sigCx; U._avisarFora(c); return null; }   /* abriu o projeto: o que já está lá não ganha kit sozinho (nem religa pelo nível) */
      if (len < U._len) {
        /* ⚠ UM Ctrl+Z desfaz a AÇÃO inteira: se o que saiu foi o lote AUTOMÁTICO do kit (posicionar, mover, apagar o aparelho),
           sai junto a op da pessoa que o disparou — senão "apagar o chuveiro" precisava de dois Ctrl+Z e o primeiro deixava o
           kit órfão no modelo. Os lotes dos BOTÕES (Ligar ambiente, Gerar kits) não encadeiam. */
        if (U._lote && U._lote.encadear && U._len === U._lote.len && len === U._lote.len - 1 && c.b.desfazer) {
          U._lote = null; U._ocupado = true;
          try { c.b.desfazer(); } finally { U._ocupado = false; }
          var c3 = U._ctx(); if (c3) { c = c3; fams = arr(c.estado.familias); len = nOpsDe(c); ids = fams.map(function (f) { return String(f.id); }); }
        }
        U._lote = null;
        /* Ctrl+Z: o desencontro que ficou é o que o usuário quis — aceita a pose atual */
        K.reconciliar({ estado: c.estado, avaliarFam: c.avaliarFam, ops: c.ops }).forEach(function (a) { var fi = fams.filter(function (f) { return String(f.id) === a.famInst; })[0]; U._ignorar[a.famInst] = fi ? K.assinatura(fi) : "apagado"; });
        U._len = len; U._vistos = ids; U._cxSig = sigCx; return null;
      }
      /* ⚠ a lista de ops SALTOU mais de uma (replay: abriu outra obra, importou, sincronizou): o que veio já estava
         pronto — vira a nova base, sem gerar kit (cada ação da pessoa grava UMA op; o lote do kit é uma op) */
      if (len > U._len + 1) { U._len = len; U._vistos = ids; U._cxSig = sigCx; U._avisarFora(c); return null; }
      U._len = len;
      /* 15/11/2026: o tipo (capacidade) da caixa d'água mudou pelas propriedades/Editar tipo → o barrilete dela se refaz (um lote) */
      var cxTroc = U._caixasTrocadas(sigCx); U._cxSig = sigCx;
      if (cxTroc.length && U._refazerCaixas(c, cxTroc)) return null;
      cxMov = cxMov.filter(function (id) { return cxTroc.indexOf(id) < 0 && id !== jaBar; });
      if (cxMov.length && U._refazerCaixas(c, cxMov, true)) return null;
      var novos = ids.filter(function (id) { return U._vistos.indexOf(id) < 0; });
      U._vistos = ids;
      U._sincAuto();   /* N23: a escolha "Lançar a instalação automaticamente" do projeto aberto */
      var ligNovos = novos.filter(function (id) { return U._ehLigavel(c, id); }); if (ligNovos.length) U._ultimoAp = ligNovos[ligNovos.length - 1];
      if (!U.ligado) { if (novos.length) U._avisoManual(c, novos); U._conferirDesatualizado(); return null; }
      var acoes = K.reconciliar({ estado: c.estado, avaliarFam: c.avaliarFam, ops: c.ops, novos: novos, vizinhos: U._vizinhos(c.estado) }).filter(function (a) {
        if (a.acao === "gerar") return true;
        var fi = fams.filter(function (f) { return String(f.id) === a.famInst; })[0], ass = fi ? K.assinatura(fi) : "apagado";
        if (U._ignorar[a.famInst] === ass) return false;
        if (a.manual && !U._confirmar("O kit hidráulico de " + a.famInst + " foi editado à mão e " + a.motivo.replace(/^o aparelho \S+ /, "o aparelho ") + ".\n\nRefazer o kit (a edição manual é substituída)?")) { U._ignorar[a.famInst] = ass; return false; }
        delete U._ignorar[a.famInst];
        return true;
      });
      if (!acoes.length) return U._nivelMudou(c);
      return U._aplicarAcoes(c, acoes, true);
    },
    /* NÍVEL AUTOMÁTICO (js/hidnivel.js): a fonte do IFC (o raio vertical da tela) e o piso acabado padrão do projeto */
    _ligarNivel: function () {
      var HN = dep("HidNivel"), b = B(); if (!HN) return;
      if (!HN._fonteIfc && b && b.pisoIfcEm) HN.fonteIfc(function (x, z, yTopo) { return b.pisoIfcEm(x, z, yTopo); });
      HN.parametros = U.parametros();
    },
    _nivelVisto: {},
    _nivelBase: function (est) { arr(est && est.nivelAjustes).forEach(function (a) { U._nivelVisto[a.id] = a.para; }); },
    /* uma peça GERADA (caixa sifonada/ralo do ambiente ou do kit, caixa de inspeção da rede) mudou de nível (o piso mudou, o
       terreno mudou): religa o ambiente dela / refaz a rede, UMA vez por nível novo (encadeado com a ação da pessoa) */
    _nivelMudou: function (c) {
      var K = dep("HidKit"), A = dep("HidAmbiente"), BE = dep("BimEdit"); if (!K || !A || !BE) return null;
      var aj = arr(c.estado.nivelAjustes).filter(function (a) { return a.gerado && U._nivelVisto[a.id] !== a.para; });
      if (!aj.length) return null;
      aj.forEach(function (a) { U._nivelVisto[a.id] = a.para; });
      var lista = K.achatar(c.ops), opDe = {}; lista.forEach(function (o) { if (o && o.id != null) opDe[String(o.id)] = o; });
      var sementes = [], temRede = false;
      aj.forEach(function (a) {
        var o = opDe[String(a.id)] || {};
        if (o.rede != null) { temRede = true; return; }
        if (o.kit != null) { sementes.push(String(o.kit)); return; }
        if (o.amb != null) { var inf = lista.filter(function (x) { return x.amb === o.amb && x.ambInfo; }).pop(); if (inf && arr(inf.ambInfo.aparelhos).length) sementes.push(String(inf.ambInfo.aparelhos[0])); }
      });
      var ops = [], todos = c.ops, est2 = c.estado, feitos = {}, res = [];
      sementes.forEach(function (seed) {
        var M = A.membros(est2, c.avaliarFam, todos, seed, null); if (!M || feitos[M.id]) return; feitos[M.id] = 1;
        if (!lista.some(function (o) { return o.amb === M.id; })) return;
        var R = A.ligar({ estado: est2, avaliarFam: c.avaliarFam, ops: todos, famInst: seed, parametros: U.parametros() });
        if (R.ops.length) { U._marcar(R); R.ops.forEach(function (o) { ops.push(o); }); todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops }]); est2 = BE.aplicar(todos); }
        res.push(R);
      });
      if (res.length || temRede) { var RR = U._redes(c.ops, est2, c.avaliarFam, ops); RR.ops.forEach(function (o) { ops.push(o); }); }
      if (!ops.length) return null;
      U._caixas90(c, ops);
      var recN = U._conferirReligar(c, ops, res);
      if (recN) { U.ultimo = { ok: false, recusado: true, erro: recN.texto, pendencias: [{ chave: "inv.religar", texto: recN.texto }], invariantes: recN.falhas, quando: new Date().getTime() }; status(recN.texto); U._redesenhar(); return false; }
      if (!U._confirmarDn(c, ops, "O piso mudou de nível e refazer as ligações")) { status("Nível automático: ligações NÃO refeitas (os diâmetros desenhados ficam como estão)."); return false; }
      U._ocupado = true; var ok = false;
      try { ok = c.b.editarLote({ op: "lote", id: "hidnivel-" + String(new Date().getTime()), origem: "hidkit", ops: JSON.parse(JSON.stringify(ops)) }); } finally { U._ocupado = false; }
      var c2 = U._ctx(); if (ok && c2) { U._len = nOpsDe(c2); U._vistos = arr(c2.estado.familias).map(function (f) { return String(f.id); }); U._lote = { len: U._len, encadear: true }; U._nivelBase(c2.estado); }
      status(ok ? "Nível automático: o piso mudou sob " + aj.map(function (a) { return a.id; }).join(", ") + " — ligações refeitas na cota nova." : "O editor recusou o religar do nível.");
      U._redesenhar();
      return ok;
    },
    /* grava o lote: os kits + a ligação dos ambientes tocados (um Ctrl+Z desfaz tudo) */
    _aplicarAcoes: function (c, acoes, encadear) {
      var K = dep("HidKit"), A = dep("HidAmbiente"), BE = dep("BimEdit"), ops = [], resumo = { kits: [], removidos: [], ambientes: [] };
      acoes.forEach(function (a) { a.ops.forEach(function (o) { ops.push(o); }); (a.acao === "remover" ? resumo.removidos : resumo.kits).push({ famInst: a.famInst, acao: a.acao, kit: a.kit || null }); });
      /* ambientes: o do aparelho novo/mexido (2+ aparelhos ou já ligado) e o que perdeu um aparelho */
      var todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops }]), est2 = BE ? BE.aplicar(todos) : null, feitos = {};
      if (A && est2) acoes.forEach(function (a) {
        var seed = a.famInst;
        if (a.acao === "remover") {
          var amb = K.achatar(c.ops).filter(function (o) { return o.amb != null && o.ambInfo && arr(o.ambInfo.aparelhos).indexOf(a.famInst) >= 0; }).pop();
          var resta = amb ? arr(amb.ambInfo.aparelhos).filter(function (x) { return x !== a.famInst && arr(est2.familias).some(function (f) { return String(f.id) === x; }); }) : [];
          if (!resta.length) return;
          seed = resta[0];
        }
        var M = A.membros(est2, c.avaliarFam, todos, seed, null); if (!M || feitos[M.id]) return;
        var jaLigado = K.achatar(c.ops).some(function (o) { return o.amb === M.id; });
        if (M.fams.length < 2 && !jaLigado) return;
        if (U._ambManual(c.ops, M.id) && !U._confirmar("As ligações do ambiente " + M.id + " foram editadas à mão.\n\nRefazer as ligações (a edição manual é substituída)?")) return;
        var R = A.ligar({ estado: est2, avaliarFam: c.avaliarFam, ops: todos, famInst: seed, parametros: U.parametros() });
        feitos[M.id] = 1;
        if (R.ops.length) { U._marcar(R); R.ops.forEach(function (o) { ops.push(o); }); todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops }]); est2 = BE.aplicar(todos); }
        resumo.ambientes.push(R);
      });
      /* a LINHA DA REDE refaz junto: o ambiente que mudou entra nela no mesmo lote */
      if (est2 && resumo.ambientes.length) { var RR = U._redes(c.ops, est2, c.avaliarFam, ops); RR.ops.forEach(function (o) { ops.push(o); }); resumo.redes = RR.resultados; }
      if (!ops.length) return null;
      if (resumo.ambientes.length) U._caixas90(c, ops);
      var recA = resumo.ambientes.length ? U._conferirReligar(c, ops, resumo.ambientes) : null;
      if (recA) { U.ultimo = { ok: false, recusado: true, erro: recA.texto, resumo: resumo, pendencias: [{ chave: "inv.religar", texto: recA.texto }], invariantes: recA.falhas, quando: new Date().getTime() }; status(recA.texto); U._redesenhar(); return U.ultimo; }
      U._ocupado = true;
      var ok = false;
      try { ok = c.b.editarLote({ op: "lote", id: "hidkit-" + String(new Date().getTime()), origem: "hidkit", ops: JSON.parse(JSON.stringify(ops)) }); } finally { U._ocupado = false; }
      if (ok) { var c2 = U._ctx(); if (c2) { U._len = nOpsDe(c2); U._vistos = arr(c2.estado.familias).map(function (f) { return String(f.id); }); U._lote = { len: U._len, encadear: !!encadear }; } }
      var nF = ok ? U._marcarFaltas(resumo.ambientes) : 0;
      U.ultimo = { ok: ok, incompleto: nF > 0, resumo: resumo, quando: new Date().getTime() };
      var nK = resumo.kits.length, amb = resumo.ambientes[0];
      status(ok ? (nK ? "Kit hidráulico: " + resumo.kits.map(function (k) { return k.famInst + " (" + ((k.kit && dep("HidKit").kits()[k.kit.tipo]) || {}).nome + ")"; }).join(", ") + "." : "") + (resumo.removidos.length ? " Kit removido: " + resumo.removidos.map(function (k) { return k.famInst; }).join(", ") + "." : "") +
        (amb ? " Ambiente ligado: " + (amb.caixaSifonada ? "caixa sifonada, " : "") + (amb.ventilacao ? "ventilação DN " + amb.ventilacao.dn + ", " : "") + (amb.rota ? amb.rota.nome.toLowerCase() : "sem traçado") + (amb.pendencias.length ? " — " + amb.pendencias.length + " pendência(s)" : "") + "." : "") + (nF ? U._txtFaltas(nF) : "") + " Ctrl+Z desfaz." : "O editor recusou o kit hidráulico.");
      U._redesenhar();
      return U.ultimo;
    },
    /* PACOTE 2 (22/12/2026): o lote do religar (nível automático, ações da prévia, Ligar agora, mover/alinhar) passa pelo validador do Traçar
       antes de gravar (HidAmbiente.conferirLote, só as falhas NOVAS). Falha → o lote NÃO grava; devolve { texto, falhas } para o painel. */
    _conferirReligar: function (c, ops, Rs) {
      var A = dep("HidAmbiente"); if (!A || !A.conferirLote || !c) return null;
      var aps = {}; arr(Rs).forEach(function (R) { if (!R) return; if (R._seed != null) aps[String(R._seed)] = 1; arr(R.ambiente && R.ambiente.aparelhos).forEach(function (a) { aps[String(a && a.id != null ? a.id : a)] = 1; }); });
      var x = A.conferirLote({ estado: c.estado, ops: c.ops, novas: ops, avaliarFam: c.avaliarFam, aparelhos: Object.keys(aps), ambientes: arr(Rs).filter(function (R) { return R && R.ambiente; }) });
      U._faltamLote = arr(x && x.ok && x.faltam);
      return x && !x.ok ? x : null;
    },
    /* o que falta no cômodo que ACABOU de ser ligado (HidAmbiente.conferirLote `faltam`) vira pendência nomeada, com o como corrigir; devolve quantas (23/12/2026) */
    _marcarFaltas: function (R) {
      var l = arr(U._faltamLote), Rs = (Array.isArray(R) ? R : [R]).filter(Boolean); U._faltamLote = []; if (!Rs.length || !l.length) return 0;
      /* lote com vários cômodos: cada falta no cartão do cômodo do elemento dela; sem dono, no primeiro */
      function dono(f) {
        var el = arr(f.elementos).map(String);
        return Rs.filter(function (x) { var ids = {}; arr(x.ambiente && x.ambiente.aparelhos).forEach(function (a) { ids[String(a && a.id != null ? a.id : a)] = 1; }); arr(x.ops).forEach(function (o) { if (o && o.id != null) ids[String(o.id)] = 1; }); return el.some(function (e) { return ids[e]; }); })[0] || Rs[0];
      }
      Rs.forEach(function (x) {
        var m = l.filter(function (f) { return dono(f) === x; }); if (!m.length) return;
        x.pendencias = m.map(function (f) { return { chave: f.chave, motivo: "A corrigir: " + f.texto + ". Como: " + U._comoCorrigir(f.chave), elementos: arr(f.elementos) }; }).concat(arr(x.pendencias));
        x.incompleto = m.length;
      });
      return l.length;
    },
    _txtFaltas: function (n) { return " INCOMPLETO: " + (n === 1 ? "falta 1 item" : "faltam " + n + " itens") + " (veja o cartão do ambiente; \"Traçar este ambiente\" completa)."; },
    /* as decisões e pendências do ambiente vão na 1ª op do lote dele (o sanear guarda o campo da op): o memorial lê */
    _marcar: function (R) {
      var o = R.ops.filter(function (x) { return x.op !== "apagar"; })[0]; if (!o) return;
      o.ambInfo = { id: R.ambiente.id, aparelhos: R.ambiente.aparelhos, terreo: R.ambiente.terreo, decisoes: R.decisoes, pendencias: R.pendencias.map(function (p) { return { chave: p.chave, motivo: p.motivo }; }),
                    caixaSifonada: R.caixaSifonada, ventilacao: R.ventilacao ? { dn: R.ventilacao.dn, topo: R.ventilacao.topo, desconectores: R.ventilacao.desconectores, ramais: R.ventilacao.ramais } : null, rota: R.rota ? { nome: R.rota.nome, comprimento: R.rota.comprimento } : null };
    },
    _ambManual: function (ops, ambId) {
      var K = dep("HidKit"), lista = K.achatar(ops), ids = {}, ultimo = -1;
      lista.forEach(function (o, i) { if (o.amb === ambId && o.op !== "apagar" && o.id != null) { ids[o.id] = 1; ultimo = i; } });
      var HMa = dep("HidManter"), liv = HMa ? HMa.editados({ ops: ops, inteligente: U._loteInteligente }).livres : {};   /* a trava ligada/desligada não é edição, e o tubo que a pessoa soltou não pergunta */
      /* ⚠ barToco: o toco da espera que o barrilete recolheu, no MESMO lote do Traçar (js/hidbarrilete.js semTocos). Não é edição de ninguém: sem isto, todo cômodo com válvula de descarga
         era tido por "editado à mão" e o Traçar perguntava se podia refazer o que a pessoa nunca tocou (test-hid-manter [8]) */
      return lista.some(function (o, i) { if (o.barToco || o.mist != null || o.mistDe != null) return false; if (HMa && (HMa.soTrava(o) || liv[String(o.id)] || liv[String(o.trecho)])) return false; return i > ultimo && o.kit == null && o.amb == null && ((o.id != null && ids[o.id]) || (o.trecho != null && ids[o.trecho])) && ["instAlterar", "mover", "apagar", "acessorio", "trecho"].indexOf(o.op) >= 0; });   /* N23: "trecho" = o tubo refeito à mão (Corrigir) */
    },
    /* GERAR/AJUSTAR NUNCA TROCA DN CALADO (22/12/2026): os trechos já desenhados que sairiam com outro DN depois destas ops → confirma; "Não" = nada muda */
    _trocasDn: function (c, ops) {
      var BE = dep("BimEdit"); if (!ops.length) return []; if (!BE) return null;   /* null = não deu para comparar (≠ nenhuma troca) */
      var antes = arr(c.estado && c.estado.instalacoes && c.estado.instalacoes.trechos), depois = {}, est;
      try { est = BE.aplicar(c.ops.concat([{ op: "lote", id: "previa", ops: JSON.parse(JSON.stringify(ops)) }])); arr(est.instalacoes.trechos).forEach(function (t) { depois[String(t.id)] = t; }); } catch (e) { return null; }
      return antes.filter(function (t) { var d = depois[String(t.id)]; return d && Number(d.dn) !== Number(t.dn); }).map(function (t) { return { id: String(t.id), de: t.dn, para: depois[String(t.id)].dn }; });
    },
    _confirmarDn: function (c, ops, quem) {
      var l = U._trocasDn(c, ops);
      if (l === null) { var mf = quem + ": não consegui comparar os diâmetros com o desenho — nada foi gravado."; status(mf); try { if (global.UI && UI.toast) UI.toast(mf, "aviso"); } catch (eT) {} return false; }
      if (!l.length) return true;
      return U._confirmar(quem + " vai trocar o DN de " + l.length + " trecho(s) já desenhado(s):\n\n" + l.slice(0, 15).map(function (x) { return x.id + ": DN " + x.de + " para DN " + x.para; }).join("\n") + (l.length > 15 ? "\n… (+" + (l.length - 15) + ")" : "") + "\n\nContinuar? (Ctrl+Z desfaz)");   // hid:ok quantas linhas cabem na confirmação (formatação)
    },
    _redesenhar: function () { try { var H = dep("HidCalcUI"); if (H && H.redesenhar) H.redesenhar(); } catch (e) {} },

    /* ---------------- ações dos botões */
    /* Ligar ambiente: o aparelho selecionado no 3D (ou o último que entrou) */
    /* o aparelho selecionado; sem seleção, o último do modelo */
    _apDaVez: function (c) {
      var K = dep("HidKit"), seed = null; if (!K || !c) return null;
      if (c.b.selecao) { var sel = U._sel(c).map(function (u) { return String(u).replace(/^edit:/, ""); }); seed = sel.filter(function (id) { return arr(c.estado.familias).some(function (f) { return String(f.id) === id && K.tipoDaFamilia(f.famId, f.tipoId); }); })[0]; }
      if (!seed) { var ap = arr(c.estado.familias).filter(function (f) { return K.tipoDaFamilia(f.famId, f.tipoId); }); seed = ap.length ? String(ap[ap.length - 1].id) : null; }
      return seed || null;
    },
    ligarAgora: function (famInst) {
      var A = dep("HidAmbiente"), K = dep("HidKit"), c = U._ctx(); if (!A || !K || !c) return null;
      var seed = famInst || U._apDaVez(c);
      if (!seed) { U.ultimo = { ok: false, erro: "Nenhum aparelho sanitário no modelo: coloque a bacia, o lavatório e o chuveiro." }; U._redesenhar(); return U.ultimo; }
      var M = A.membros(c.estado, c.avaliarFam, c.ops, seed, null);
      if (M && U._ambManual(c.ops, M.id) && !U._confirmar("As ligações do ambiente " + M.id + " foram editadas à mão.\n\nRefazer as ligações (a edição manual é substituída)?")) return null;
      var R = A.ligar({ estado: c.estado, avaliarFam: c.avaliarFam, ops: c.ops, famInst: seed, parametros: U.parametros() });
      if (!R.ops.length) { U.ultimo = { ok: false, resumo: { kits: [], removidos: [], ambientes: [R] } }; U._redesenhar(); return U.ultimo; }
      U._marcar(R);
      var opsL = R.ops.slice(), BEl = dep("BimEdit"), RRl = BEl ? U._redes(c.ops, BEl.aplicar(c.ops.concat([{ op: "lote", id: "previa", ops: opsL }])), c.avaliarFam, opsL) : { ops: [], resultados: [] };
      RRl.ops.forEach(function (o) { opsL.push(o); });
      U._caixas90(c, opsL);
      var recL = U._conferirReligar(c, opsL, [R]);
      if (recL) { U.ultimo = { ok: false, recusado: true, erro: recL.texto, resumo: { kits: [], removidos: [], ambientes: [R] }, pendencias: [{ chave: "inv.religar", texto: recL.texto }], invariantes: recL.falhas, quando: new Date().getTime() }; status(recL.texto); U._redesenhar(); return U.ultimo; }
      U._ocupado = true; var ok = false;
      try { ok = c.b.editarLote({ op: "lote", id: "hidamb-" + String(new Date().getTime()), origem: "hidkit", ops: JSON.parse(JSON.stringify(opsL)) }); } finally { U._ocupado = false; }
      var c2 = U._ctx(); if (c2) { U._len = nOpsDe(c2); U._vistos = arr(c2.estado.familias).map(function (f) { return String(f.id); }); U._lote = { len: U._len, encadear: false }; }
      var nFl = ok ? U._marcarFaltas(R) : 0;
      U.ultimo = { ok: ok, incompleto: nFl > 0, resumo: { kits: [], removidos: [], ambientes: [R], redes: RRl.resultados }, quando: new Date().getTime() };
      status(ok ? "Ambiente ligado (" + R.ambiente.aparelhos.length + " aparelhos)" + (R.pendencias.length ? " — " + R.pendencias.length + " pendência(s)" : "") + "." + (nFl ? U._txtFaltas(nFl) : "") + " Ctrl+Z desfaz." : "O editor recusou a ligação do ambiente.");
      U._redesenhar();
      return U.ultimo;
    },
    /* kits dos aparelhos que já estavam no modelo (projeto aberto antes do kit automático) */
    gerarKits: function () {
      var K = dep("HidKit"), c = U._ctx(); if (!K || !c) return null;
      var ks = K.kitsDoModelo(c.ops), novos = arr(c.estado.familias).filter(function (f) { return K.tipoDaFamilia(f.famId, f.tipoId) && !(ks[f.id] && ks[f.id].vivos.length); }).map(function (f) { return String(f.id); });
      var acoes = K.reconciliar({ estado: c.estado, avaliarFam: c.avaliarFam, ops: c.ops, novos: novos, vizinhos: U._vizinhos(c.estado) }).filter(function (a) { return a.acao === "gerar"; });
      if (!acoes.length) { U.ultimo = { ok: true, resumo: { kits: [], removidos: [], ambientes: [] }, nada: true }; U._redesenhar(); return U.ultimo; }
      return U._aplicarAcoes(c, acoes);
    },
    /* grava um lote dos botões (não encadeia o Ctrl+Z com a op anterior) */
    _gravar: function (c, ops, prefixo) {
      if (!ops.length) return false;
      U._ocupado = true; var ok = false;
      try { ok = c.b.editarLote({ op: "lote", id: prefixo + "-" + String(new Date().getTime()), origem: "hidkit", ops: JSON.parse(JSON.stringify(ops)) }); } finally { U._ocupado = false; }
      var c2 = U._ctx(); if (c2) { U._len = nOpsDe(c2); U._vistos = arr(c2.estado.familias).map(function (f) { return String(f.id); }); U._lote = { len: U._len, encadear: false }; }
      return ok;
    },
    /* religa os ambientes já ligados + refaz as redes (mudou o modo do baldrame, mudou a linha) — um lote */
    _religarTudo: function (c, opsIni) {
      var A = dep("HidAmbiente"), K = dep("HidKit"), BE = dep("BimEdit"), ops = opsIni.slice(), ambs = [], vistos = {}, res = [];
      var lista = K.achatar(c.ops.concat(ops));
      lista.forEach(function (o) { if (o.ambInfo && !vistos[o.ambInfo.id]) { vistos[o.ambInfo.id] = 1; ambs.push(o.ambInfo); } });
      var todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops }]), est = BE.aplicar(todos);
      ambs.forEach(function (ai) {
        var seed = arr(ai.aparelhos).filter(function (x) { return arr(est.familias).some(function (f) { return String(f.id) === x; }); })[0]; if (!seed) return;
        var R = A.ligar({ estado: est, avaliarFam: c.avaliarFam, ops: todos, famInst: seed, parametros: U.parametros() });
        if (R.ops.length) { U._marcar(R); R.ops.forEach(function (o) { ops.push(o); }); todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops }]); est = BE.aplicar(todos); }
        res.push(R);
      });
      var RR = U._redes(c.ops, est, c.avaliarFam, ops); RR.ops.forEach(function (o) { ops.push(o); });
      U._caixas90(c, ops);
      /* PACOTE 2: o religar de TUDO (linha da rede, modo do baldrame, refazer a rede) passa pelo validador do lote com a mesma regra (só a falha
         NOVA). Falha → nada grava (ops vazias; o _gravar não grava lote vazio) e a recusa nomeada vai para U.ultimo nos três chamadores */
      var recT = res.length ? U._conferirReligar(c, ops, res) : null;
      if (recT) { status(recT.texto); return { ops: [], ambientes: res, redes: RR.resultados, recusa: recT }; }
      return { ops: ops, ambientes: res, redes: RR.resultados };
    },
    /* LINHA DA REDE: os pontos dados (de montante para a saída) — ou o traço de esgoto selecionado no 3D/planta */
    criarRede: function (pontos, opcoes) {
      var c = U._ctx(); if (!c || !arr(pontos).length) return null;
      opcoes = opcoes || {};
      var id = opcoes.id || ("rede" + (arr(c.estado.hidRedes).length + 1)), op = { op: "hidRede", id: id, pontos: pontos.map(function (p) { return { x: Math.round(p.x * 10000) / 10000, z: Math.round(p.z * 10000) / 10000 }; }), baldrame: U.modoBaldrame };   // hid:ok arredondamento de 4 casas (0,1 mm)
      var ops = arr(opcoes.antes).concat([op]), r = U._religarTudo(c, ops);
      var ok = U._gravar(c, r.ops, "hidrede");
      U.ultimo = { ok: ok, resumo: { kits: [], removidos: [], ambientes: r.ambientes, redes: r.redes }, quando: new Date().getTime(), recusado: !!r.recusa, erro: r.recusa ? r.recusa.texto : undefined, pendencias: r.recusa ? [{ chave: "inv.religar", texto: r.recusa.texto }] : undefined };
      if (r.recusa) { U._redesenhar(); return U.ultimo; }
      var Rr = r.redes.filter(function (x) { return x.ok; })[0];
      status(ok ? "Linha da rede: " + (Rr ? Rr.caixas.length + " caixa(s) de inspeção, " + Rr.ramais.length + " ramal(is), coletor DN " + ((Rr.coletor[0] || {}).dn || "-") + (Rr.interferencias.length ? ", " + Rr.interferencias.length + " furo(s) em viga" : "") : "sem esperas") + ". Ctrl+Z desfaz." : "O editor recusou a linha da rede.");
      U._redesenhar();
      return U.ultimo;
    },
    usarSelecaoComoLinha: function () {
      var c = U._ctx(); if (!c || !c.b.selecao) return null;
      var sel = arr(c.b.selecao().uids).map(function (u) { return String(u).replace(/^edit:/, ""); });
      /* o traço DESENHADO (sem marca de kit/ambiente/rede); clicar num pedaço leva a polilinha inteira que encosta nele
         (no 3D o clique seleciona UMA peça de instalação) */
      var TOL0 = (global.BimInst || {}).TOL || 0.02, gerado = {};   // hid:ok mesma tolerância de encontro do js/biminst.js (TOL)
      dep("HidKit").achatar(c.ops).forEach(function (o) { if (o && o.id != null && (o.kit != null || o.amb != null || o.rede != null)) gerado[o.id] = 1; });
      var livres = arr(c.estado.instalacoes && c.estado.instalacoes.trechos).filter(function (t) { return t.sistema === "esgoto" && !gerado[t.id]; });
      var trs = livres.filter(function (t) { return sel.indexOf(String(t.id)) >= 0; }), cresceu = trs.length > 0;
      while (cresceu) {
        cresceu = false;
        livres.forEach(function (u) { if (trs.indexOf(u) < 0 && trs.some(function (t) { return d2(u.p1, t.p1) <= TOL0 || d2(u.p1, t.p2) <= TOL0 || d2(u.p2, t.p1) <= TOL0 || d2(u.p2, t.p2) <= TOL0; })) { trs.push(u); cresceu = true; } });
      }
      if (!trs.length) { U.ultimo = { ok: false, erro: "Selecione o traço de esgoto que marca o eixo da rede (desenhe com a ferramenta Tubo, no sentido da saída)." }; U._redesenhar(); return U.ultimo; }
      /* encadeia pelos encontros, no sentido do traço (p1 -> p2 = para a saída) */
      var TOL = (global.BimInst || {}).TOL || 0.02, usado = {}, ini = trs.filter(function (t) { return !trs.some(function (u) { return u !== t && d2(u.p2, t.p1) <= TOL; }); })[0] || trs[0], pts = [{ x: ini.p1.x, z: ini.p1.z }], at = ini;   // hid:ok tolerância de nó do biminst (reserva)
      while (at && !usado[at.id]) { usado[at.id] = 1; pts.push({ x: at.p2.x, z: at.p2.z }); var fim = at.p2; at = trs.filter(function (u) { return !usado[u.id] && d2(u.p1, fim) <= TOL; })[0]; }
      return U.criarRede(pts, { antes: trs.map(function (t) { return { op: "apagar", id: t.id }; }) });
    },
    /* REPLICAR UNIDADE (etapa 3, js/hidpredio.js): os aparelhos do piso mais baixo → os pavimentos com paredes acima; com a
       PAREDE DIVISÓRIA selecionada, espelha a vizinha pelo eixo dela. Prumadas no shaft, kits, ligações e a rede — um lote */
    replicarUnidade: function (opcoes) {
      opcoes = opcoes || {};
      var c = U._ctx(), K = dep("HidKit"), HP = dep("HidPredio"), BE = dep("BimEdit"); if (!c || !K || !HP || !BE) return null;
      var est = c.estado, sel = c.b.selecao ? arr(c.b.selecao().uids).map(function (x) { return String(x).replace(/^edit:/, ""); }) : [];
      var parede = arr(est.caixas).filter(function (x) { return x && x.tipo === "parede" && sel.indexOf(String(x.id)) >= 0; })[0], eixo = opcoes.eixo || null;
      if (!eixo && parede) { var cs = Math.cos(parede.rotY || 0), sn = Math.sin(parede.rotY || 0), h = (parede.comprimento || 0) / 2; eixo = { p1: { x: parede.cx - h * cs, z: parede.cz + h * sn }, p2: { x: parede.cx + h * cs, z: parede.cz - h * sn } }; }
      /* a unidade: aparelhos sanitários (sem as peças de kit nem as cópias) do piso mais baixo; com eixo, os do lado com mais aparelhos */
      var fora = {}; K.achatar(c.ops).forEach(function (o) { if (o && o.op === "familia" && (o.kit != null || o.predio != null)) fora[String(o.id)] = 1; });
      var fams = arr(est.familias).filter(function (f) { return !fora[String(f.id)] && K.tipoDaFamilia(f.famId, f.tipoId); });
      var pisos = fams.map(function (f) { var P = K._int.pisoDe(est, c.avaliarFam, f, null); return P.ok ? P.y : null; });
      var yMin = null; pisos.forEach(function (y) { if (y != null && (yMin == null || y < yMin)) yMin = y; });
      var unidade = fams.filter(function (f, i) { return pisos[i] != null && Math.abs(pisos[i] - yMin) <= HP.GEO_PREDIO.tolNivel; });
      if (eixo && unidade.length) {
        var lado = function (f) { return (eixo.p2.x - eixo.p1.x) * (f.z - eixo.p1.z) - (eixo.p2.z - eixo.p1.z) * (f.x - eixo.p1.x) > 0 ? 1 : -1; };
        var soma = 0; unidade.forEach(function (f) { soma += lado(f); }); var sg = soma >= 0 ? 1 : -1;
        unidade = unidade.filter(function (f) { return lado(f) === sg; });
      }
      if (!unidade.length) { U.ultimo = { ok: false, erro: "Coloque os aparelhos da unidade (o apartamento) no pavimento mais baixo antes de replicar." }; U._redesenhar(); return U.ultimo; }
      status("Replicando a unidade (" + unidade.length + " aparelho(s))" + (eixo ? " com espelho" : "") + "…");
      var R = HP.replicar({ estado: est, avaliarFam: c.avaliarFam, ops: c.ops, unidade: unidade.map(function (f) { return String(f.id); }), eixo: eixo, parametros: U.parametros(), id: opcoes.id || "predio1" });
      if (!R.ok) { U.ultimo = { ok: false, erro: "Replicar unidade: " + (R.pendencias.map(function (p) { return p.motivo; }).join(" · ") || "nada a replicar"), resumo: { kits: [], removidos: [], ambientes: [], predio: R } }; U._redesenhar(); return U.ultimo; }
      var o1 = R.ops.filter(function (o) { return o.op !== "apagar" && o.op !== "desanotar"; })[0];
      if (o1) o1.predioInfo = { id: R.id, decisoes: R.decisoes, pendencias: R.pendencias.map(function (p) { return { chave: p.chave, motivo: p.motivo }; }), unidades: R.unidades.length, prumadas: R.prumadas.length };
      var ops = R.ops.slice(), est2 = BE.aplicar(c.ops.concat([{ op: "lote", id: "previa", ops: ops }]));
      var RR = U._redes(c.ops, est2, c.avaliarFam, ops); RR.ops.forEach(function (o) { ops.push(o); });
      U._caixas90(c, ops);
      U._igualarDn(c, ops);   /* #87: o DN do desenho = o calculado, no mesmo lote */
      try { if (U._unirAlinhados(c, ops)) U._igualarDn(c, ops); /* sem a luva a perda de carga muda: o DN no limite é refeito */ } catch (eUn) { status("Replicar unidade: não consegui unir os tubos alinhados (" + (eUn && eUn.message ? eUn.message : eUn) + "); confira as luvas."); }
      var ok = U._gravar(c, ops, "hidpredio");
      U.ultimo = { ok: ok, resumo: { kits: [], removidos: [], ambientes: [], redes: RR.resultados, predio: R }, quando: new Date().getTime() };
      status(ok ? "Unidade replicada: " + (R.unidades.length - 1) + " unidade(s) nova(s), " + R.prumadas.length + " shaft(s) com tubo de queda, coluna de ventilação e coluna de água fria. Ctrl+Z desfaz." : "O editor recusou a replicação.");
      U._redesenhar();
      return U.ultimo;
    },
    refazerRede: function () { var c = U._ctx(); if (!c) return null; var r = U._religarTudo(c, []), ok = U._gravar(c, r.ops, "hidrede"); U.ultimo = { ok: ok, resumo: { kits: [], removidos: [], ambientes: r.ambientes, redes: r.redes }, recusado: !!r.recusa, erro: r.recusa ? r.recusa.texto : undefined, pendencias: r.recusa ? [{ chave: "inv.religar", texto: r.recusa.texto }] : undefined }; U._redesenhar(); return U.ultimo; },
    definirBaldrame: function (modo) {
      if (modo !== "por_baixo" && modo !== "atravessar") return null;
      var modo0 = U.modoBaldrame; U.modoBaldrame = modo; lsGravar(LSB, modo);
      var c = U._ctx(); if (!c) return null;
      var ops = arr(c.estado.hidRedes).map(function (r) { var o = { op: "hidRede", id: r.id, pontos: r.pontos, baldrame: modo }; if (r.cotaTerreno != null) o.cotaTerreno = r.cotaTerreno; return o; });
      var r = U._religarTudo(c, ops), ok = U._gravar(c, r.ops, "hidbald");
      U.ultimo = { ok: ok, resumo: { kits: [], removidos: [], ambientes: r.ambientes, redes: r.redes }, recusado: !!r.recusa, erro: r.recusa ? r.recusa.texto : undefined, pendencias: r.recusa ? [{ chave: "inv.religar", texto: r.recusa.texto }] : undefined };
      if (r.recusa) { U.modoBaldrame = modo0; lsGravar(LSB, modo0); U._redesenhar(); return U.ultimo; }   /* recusado: o modo volta ao de antes */
      status("Viga baldrame: " + (modo === "por_baixo" ? "o tubo passa por baixo (padrão)" : "o tubo atravessa com tubo-camisa; furos marcados para o estrutural") + ".");
      U._redesenhar();
      return U.ultimo;
    },
    /* campos do bloco (o parâmetro do baldrame sem modelo estrutural) */
    campo: function (n, v) {
      if (n === "kit:piso:acabado") { var xa = parseFloat(String(v).replace(",", ".")); U.pisoAcabado = isFinite(xa) ? xa : null; lsGravar(LSB + ":pisoAcabado", U.pisoAcabado == null ? "" : String(U.pisoAcabado)); var HNc = dep("HidNivel"); if (HNc) HNc.parametros = U.parametros(); return true; }
      if (n === "kit:rede:rua") { U.ladoSaida = /^(z0|x1|z1|x0)$/.test(String(v)) ? String(v) : null; lsGravar(U.chaveLado(), U.ladoSaida || ""); return true; }
      if (n === "kit:vent:altura") { var xv = parseFloat(String(v).replace(",", ".")); U.alturaVent = isFinite(xv) && xv > 0 ? xv : null; lsGravar(LSB + ":alturaVent", U.alturaVent == null ? "" : String(U.alturaVent)); return true; }
      var m = /^kit:bald:(altura|largura|topo)$/.exec(n); if (!m) return false;
      var p = U.baldrameParam || {}, x = parseFloat(String(v).replace(",", "."));
      if (isFinite(x)) p[m[1]] = x; else delete p[m[1]];
      U.baldrameParam = Object.keys(p).length ? p : null; lsGravar(LSB + ":param", JSON.stringify(U.baldrameParam));
      return true;
    },
    /* ⚠ N23 (25/10/2026) — "LANÇAR A INSTALAÇÃO AUTOMATICAMENTE" (liga/desliga), pedido do Rogério: lembrado POR USUÁRIO E PROJETO
       (empresa + usuário + obra do BIM). Antes a chave era uma só no navegador: desligar numa obra desligava em todas. Sem chave do
       projeto ainda (antes do login/da obra), DESLIGADO (desde 05/11/2026 — ver o `_lig` no fim do arquivo).
       DESLIGADO: a peça entra sozinha (sem kit, sem ligar o ambiente, sem a prévia do barrilete da caixa); a instalação só nasce
       quando a pessoa pede: "Ligar esta peça" (Propriedades da peça e botão direito) ou o Traçar automaticamente. */
    chaveSufixo: function () {
      var emp = "", usr = "", obra = "";
      try { if (global.Auth && Auth.empresaId) emp = String(Auth.empresaId() || ""); } catch (e) {}
      try { var u0 = global.Auth && Auth._usuario; if (u0) usr = String(u0.id || u0.uid || u0.email || u0.login || ""); } catch (e2) {}
      /* o projeto: a mesma chave de obra das outras telas do BIM (js/bimmateriaisui.js obraKey) — a obra do BIM, o projeto aberto ou "geral" */
      try { var g = global.Gestao, b0 = global.BIM; obra = String((g && g._bimSel) || (b0 && b0.obraAtual && b0.obraAtual()) || "geral"); } catch (e3) { obra = "geral"; }
      return emp + ":" + usr + ":" + obra;
    },
    chaveAuto: function () { return LS + ":" + U.chaveSufixo(); },
    /* LADO DA RUA / SAÍDA DO ESGOTO por obra (revisão adversarial 06/11/2026: a chave global do navegador vazava a escolha da obra A
       para a B). Mesma regra do chaveAuto: empresa + usuário + obra. */
    chaveLado: function () { return LSB + ":ladoSaida:" + U.chaveSufixo(); },
    _chaveVista: null,   /* _sincAuto (relê a escolha quando o projeto muda) e o `ligado` (getter/setter) ficam no fim do arquivo */
    alternar: function (on) { U.ligado = !!on; var k = U.chaveAuto(); U._chaveVista = k; lsGravar(k, on ? "1" : "0"); U._redesenhar(); status(on ? "Lançar a instalação automaticamente: LIGADO neste projeto — ao colocar a peça, o kit e a ligação nascem junto." : "Lançar a instalação automaticamente: DESLIGADO neste projeto — a peça entra sozinha; use “Ligar esta peça” ou o Traçar automaticamente."); },
    /* "LIGAR ESTA PEÇA": a instalação de UMA peça, quando a pessoa pede (com o automático desligado, ou para refazer). Caixa d'água →
       a prévia do barrilete; aparelho/aquecedor/equipamento → o Traçar automaticamente só dela (kit, caixa sifonada, ventilação e a
       ligação do ambiente). Sempre a prévia antes (Enter aplica, Esc cancela) e UM Ctrl+Z desfaz o lote. */
    _ehLigavel: function (c, id) {
      var K = dep("HidKit"), f = arr(c && c.estado && c.estado.familias).filter(function (x) { return String(x.id) === String(id); })[0]; if (!f) return null;
      if (U.RESERVATORIO.test(String(f.famId))) return "caixa";
      if (K && K.tipoDaFamilia(f.famId, f.tipoId)) return "aparelho";
      var HAQ = dep("HidAQTraco"); try { if (HAQ && HAQ.aquecedores && HAQ.aquecedores(c.estado, c.avaliarFam).some(function (a) { return String(a.f && a.f.id) === String(id); })) return "aquecedor"; } catch (eA) {}
      return null;
    },
    /* a peça ligável que entrou com o automático desligado: diz o que fazer (nunca calado) */
    _avisoManual: function (c, novos) {
      var lig = arr(novos).filter(function (id) { return U._ehLigavel(c, id); });
      if (lig.length) status((lig.length === 1 ? "Peça " + lig[0] + " posta" : lig.length + " peças postas") + " sem instalação (Lançar automaticamente desligado neste projeto). Para ligar: Propriedades › Ligar esta peça, botão direito › Ligar esta peça, ou Traçar automaticamente.");
      return lig;
    },
    ligarPeca: function (id) {
      var c = U._ctx(); if (!c || id == null) return null;
      id = String(id).replace(/^edit:/, "");
      var tipo = U._ehLigavel(c, id);
      if (!tipo) { status("Ligar esta peça: " + id + " não é aparelho, equipamento nem caixa d'água do hidrossanitário."); return null; }
      if (tipo === "caixa") return U.montarBarrilete({ caixa: id });
      return U.tracarAuto({ uids: ["edit:" + id] });
    },
    /* LIGAR VÁRIAS PEÇAS ESCOLHIDAS (26/12/2026, B3/B4): puxa os tubos das bocas de todas as peças selecionadas para a mesma rede, pelo mesmo Traçar —
       uma prévia, um Ctrl+Z. Sem regra nova de traçado: quem decide tê, junção, caimento e diâmetro é o motor de sempre. */
    ligaveisDaSelecao: function (c) {
      c = c || U._ctx(); if (!c || !c.b || !c.b.selecao) return [];
      return U._sel(c).map(function (u) { return String(u).replace(/^edit:/, ""); }).filter(function (id) { return U._ehLigavel(c, id); });
    },
    ligarSelecionados: function () {
      var c = U._ctx(); if (!c) { status("Abra o BIM para ligar as peças."); return null; }
      var ids = U.ligaveisDaSelecao(c);
      if (!ids.length) { status("Ligar selecionados: selecione antes as peças (aparelhos ou equipamentos); Ctrl+clique soma."); return null; }
      var pecas = ids.filter(function (id) { return U._ehLigavel(c, id) !== "caixa"; });
      if (!pecas.length) return U.montarBarrilete({ caixa: ids[0] });
      return U.tracarAuto({ uids: pecas.map(function (id) { return "edit:" + id; }), comBarra: true, curto: true });
    },
    /* APAGAR O CAMINHO ENTRE DUAS PEÇAS (26/12/2026, B6 — o motor é HidEditar.apagarCaminho): os tubos que vão sair ficam destacados, o cartão diz quantos
       metros e quem fica sem ligação; Enter apaga num lote só (um Ctrl+Z volta), Esc cancela */
    apagarCaminho: function () {
      var c = U._ctx(), HE = dep("HidEditar"), K = dep("HidKit"), BIi = dep("BimInst"); if (!c || !HE || !HE.apagarCaminho) { status("Abra o BIM para apagar o caminho."); return null; }
      var sel = c.b.selecao ? arr(c.b.selecao().uids) : [];
      if (sel.length !== 2) { status("Apagar caminho: selecione exatamente duas peças (Ctrl+clique soma)."); return null; }
      var nome = function (id) {
        var f = arr(c.estado.familias).filter(function (x) { return String(x.id) === id; })[0], t = f && K ? K.tipoDaFamilia(f.famId, f.tipoId) : null;
        if (f) return "O aparelho (" + String((t && (K.kits()[t] || {}).nome) || "peça").toLowerCase() + ")";
        var p = arr(c.estado.instalacoes && c.estado.instalacoes.pecas).filter(function (x) { return String(x.id) === id; })[0];
        return p ? String(((BIi && BIi.PECAS[p.peca]) || {}).nome || "a peça") : "Uma peça";
      };
      var r = HE.apagarCaminho(c.estado, sel[0], sel[1], { avaliarFam: c.avaliarFam, nome: nome });
      if (!r.ok) { status(r.motivo); try { if (global.UI && global.UI.toast) global.UI.toast(r.motivo, "aviso"); } catch (eT) {} return r; }
      var P = { ok: true, simples: true, ops: r.ops, resumo: { tubos: 0, metros: 0, conexoes: 0, kits: 0, ambientes: 0, pontasNovas: [], dns: {} }, textos: r.textos, avisos: r.avisos, pendencias: [], criterios: null, opcoes: 1, indice: 0,
        escopo: { tipo: "caminho" }, ambientes: [], redes: [], kits: [], piscinas: [], opsNaProposta: nOpsDe(c), titulo: "Apagar caminho", prefixo: "hidcaminho" };
      U._plano = P; U._planoUids = [];
      U._previa(r.saem, { porCima: true, cor: 0xd93025, emissivo: 0x8a1c14 });   /* o que vai sair, em vermelho por cima */
      U._cardMostrar(P);
      status("Apagar caminho: o trecho em vermelho sai. Enter apaga, Esc cancela.");
      return P;
    },
    /* APAGAR TRAÇADO (28/12/2026, js/hidlimpar.js; pedido do Rogério: "vou selecionar tudo que está no projeto ou tudo que eu quero e ele vai desconsiderar as
       louças e metais"): com seleção, só os tubos dela (ou os do ambiente); sem seleção, o projeto. O que sai fica vermelho e o cartão conta antes de apagar. */
    apagarTracado: function (o) {
      o = o || {}; var c = U._ctx(), HL = dep("HidLimpar"), K = dep("HidKit"); if (!c || !HL || !K) { status("Abra o BIM para apagar o traçado."); return null; }
      var ids = (o.uids != null ? arr(o.uids) : U._sel(c)).map(function (u) { return String(u).replace(/^edit:/, ""); }), I = c.estado.instalacoes || {}, tem = {}, q = { estado: c.estado, ops: c.ops, avaliarFam: c.avaliarFam, manterAMao: !!o.manterAMao }, onde = "do projeto inteiro";
      if (ids.length) {
        ids.forEach(function (id) { tem[id] = 1; });
        var ambs = arr(c.estado.ambientes).filter(function (a) { return a && tem[String(a.id)]; }).map(function (a) { return String(a.id); });
        var rede = [I.trechos, I.acessorios, I.pecas].some(function (L) { return arr(L).some(function (x) { return x && tem[String(x.id)]; }); });
        if (!ambs.length && !rede) arr(c.estado.familias).forEach(function (f) { if (!tem[String(f.id)] || !K.tipoDaFamilia(f.famId, f.tipoId)) return; var a = K._int.ambienteDe(c.estado, f); if (a && ambs.indexOf(String(a.id)) < 0) ambs.push(String(a.id)); });
        if (ambs.length && !rede) { q.ambientes = ambs; onde = ambs.length === 1 ? "do ambiente escolhido" : "dos " + ambs.length + " ambientes escolhidos"; }   // hid:ok singular e plural
        else { q.uids = ids; onde = "da seleção"; }
      }
      var Z = HL.limpar(q);
      if (Z.vazio) {
        var t0 = ids.length ? "A seleção não tem tubo do hidrossanitário. Limpe a seleção (Esc) para apagar o traçado do projeto inteiro." : "Não há traçado do hidrossanitário para apagar.";
        if (o.manterAMao) t0 = "Todos os tubos daqui foram desenhados à mão: nada a apagar."; status(t0); toast(t0, "aviso"); return { ok: false, motivo: t0 };
      }
      var R = Z.resumo, tx = [], n = function (k, um, v) { if (k) tx.push(k === 1 ? "1 " + um : k + " " + v); };   // hid:ok singular e plural
      if (R.tubos) tx.push((R.tubos === 1 ? "1 tubo" : R.tubos + " tubos") + " (" + String(R.metros).replace(".", ",") + " m), com as conexões");
      n(R.acessorios, "registro ou válvula do tubo", "registros e válvulas do tubo"); n(R.pecas, "peça que o sistema gerou (caixa, ralo ou terminal)", "peças que o sistema gerou (caixas, ralos e terminais)"); n(R.linhas, "linha da rede externa proposta", "linhas da rede externa propostas");
      var P = { ok: true, simples: true, limpar: true, ops: Z.ops, resumo: { tubos: R.tubos, metros: R.metros, conexoes: 0, kits: 0, ambientes: 0, pontasNovas: [], dns: {} }, textos: tx, onde: onde, aMao: o.manterAMao ? [] : R.aMao, manterAMao: !!o.manterAMao,
        avisos: [], pendencias: [], criterios: null, opcoes: 1, indice: 0, escopo: { tipo: "limpar" }, ambientes: [], redes: [], kits: [], piscinas: [], opsNaProposta: nOpsDe(c), titulo: "Apagar traçado", prefixo: "hidlimpar" };
      U._plano = P; U._planoUids = ids.map(function (id) { return "edit:" + id; });
      var sai = {}; Z.ops.forEach(function (x) { sai[String(x.id)] = 1; });
      U._previa(arr(I.trechos).filter(function (t) { return t && sai[String(t.id)]; }).map(function (t) { var v = {}; Object.keys(t).forEach(function (k) { v[k] = t[k]; }); v.op = "trecho"; return v; }), { porCima: true, cor: 0xd93025, emissivo: 0x8a1c14 });
      U._cardMostrar(P); U._cardAbrir(); status("Apagar o traçado " + onde + ": o que está em vermelho sai. Enter apaga, Esc cancela.");
      return P;
    },
    /* APAGAR E RELIGAR (26/12/2026): o motor é HidEditar.religar — sai o trecho do meio, os dois de fora se encontram, num lote só (um Ctrl+Z) */
    apagarEReligar: function () {
      var c = U._ctx(), HE = dep("HidEditar"); if (!c || !HE || !HE.religar) { status("Abra o BIM para religar."); return null; }
      var sel = c.b.selecao ? arr(c.b.selecao().uids) : [];
      if (sel.length !== 1) { status("Apagar e religar: selecione o trecho do meio (ou um joelho dele)."); return null; }
      var av = c.b.familiaAvaliar ? function (f, t, i) { return c.b.familiaAvaliar(f, t, i); } : null;
      var r = HE.religar(c.estado, sel[0], { avaliarFam: av });
      if (!r.ok) { status(r.motivo); toast(r.motivo, "aviso"); return r; }
      try { if (c.b.selecionar) c.b.selecionar([], "trocar"); } catch (eS) {}
      var ok = false; U._ocupado = true;
      try { ok = c.b.editarLote({ op: "lote", id: "hidrelig-" + String(new Date().getTime()), origem: "hidkit", pedido: "Apagar e religar", ops: JSON.parse(JSON.stringify(r.ops)) }); } finally { U._ocupado = false; }
      status(ok ? r.mensagem + " Ctrl+Z desfaz." : "O editor recusou o religamento.");
      return ok ? r : { ok: false, motivo: "recusado" };
    },
    /* ⚠ N23 (25/10/2026) — CORRIGIR O TRAÇADO FEITO À MÃO (js/hidcriterios.js HidCorrigir): a correção de UM achado (ou de todos os do
       ambiente) abre a MESMA prévia do Traçar (cartão + tubos translúcidos): "Muda:" o que cada correção faz e "Sai do modelo:" o que
       ela apaga — nada some sem aparecer aqui. Enter aplica num lote (UM Ctrl+Z desfaz), Esc cancela. O que a tela resolve (ponto de
       aparelho sem tubo, refazer pelo Traçar) vai para o "Ligar esta peça" / Traçar, também com prévia. */
    _planoCorrigir: function (c, r, titulo) {
      var ops = arr(r.ops), resumo = U._resumo(c, ops);
      resumo.kits = 0; resumo.ambientes = 0; resumo.reaproveitadas = []; resumo.caixasNovas = []; resumo.piscinas = 0;
      var textos = arr(r.textos).length ? arr(r.textos) : [r.texto].filter(Boolean);
      var avisos = textos.map(function (t) { return { texto: "Muda: " + t, elementos: arr(r.mudados) }; });
      if (arr(r.apagados).length) avisos.unshift({ texto: "Sai do modelo (Ctrl+Z volta): " + r.apagados.join(", "), elementos: arr(r.apagados) });
      arr(r.restam).forEach(function (a) { avisos.push({ texto: "Fica para ajustar à mão: " + a.titulo + " — " + a.texto, elementos: arr(a.ids) }); });
      return { ok: true, ops: ops, resumo: resumo, avisos: avisos, pendencias: [], criterios: null, opcoes: 1, indice: 0, escopo: { tipo: "corrigir" }, ambientes: [], redes: [], kits: [], piscinas: [],
               opsNaProposta: nOpsDe(c), titulo: titulo || "Corrigir", prefixo: "hidcorrigir", textos: textos, apagados: arr(r.apagados) };
    },
    corrigirAchado: function (a) {
      var HC = dep("HidCorrigir"), c = U._ctx(); if (!HC || !c || !a) return null;
      var r = HC.propor({ estado: c.estado, avaliarFam: c.avaliarFam, ops: c.ops }, a);
      if (!r.ok) {
        if (r.tela === "ligarPeca" && r.famInst) return U.ligarPeca(r.famInst);
        if (r.tela === "tracar" && arr(r.aparelhos).length) return U.tracarAuto({ uids: r.aparelhos.map(function (id) { return "edit:" + id; }), todos: true });
        U.ultimo = { ok: false, erro: "Corrigir: " + (r.motivo || "sem correção automática") }; status(U.ultimo.erro); U._redesenhar();
        return r;
      }
      var P = U._planoCorrigir(c, r, "Corrigir — " + (a.titulo || "achado"));
      U._plano = P; U._planoUids = []; U._previa(P.ops); U._cardMostrar(P);
      status("Prévia da correção: " + r.texto + ". Enter aplica, Esc cancela; um Ctrl+Z desfaz.");
      return P;
    },
    /* CAIXA D'ÁGUA DO PROJETO ANTIGO (26/12/2026, js/hidcaixareligar.js): o ponto de saída da caixa mudou de lugar e o barrilete salvo ficou com a ponta solta.
       ⚠ Nada muda ao abrir: o painel, as Propriedades da caixa e o botão direito OFERECEM; o clique abre a prévia, Enter grava num lote (um Ctrl+Z).
       A conta é cara (a rede inteira) e o painel se redesenha muito: guarda pelo nº de operações + a última. */
    _cxFora: { k: null, v: [] },
    caixasFora: function (c) {
      var R = dep("HidCaixaReligar"); c = c || U._ctx(); if (!R || !c) return [];
      var u = arr(c.ops)[arr(c.ops).length - 1], k = U.chaveSufixo() + "|" + nOpsDe(c) + "|" + (u ? u.op + ":" + u.id : ""); if (U._cxFora.k === k) return U._cxFora.v;
      var v = []; try { v = R.analisar({ estado: c.estado, avaliarFam: c.avaliarFam }); } catch (e) { v = []; }
      U._cxFora = { k: k, v: v }; return v;
    },
    _textoFora: function (x) {
      var s = x.saidas[0], nF = x.furos.length;
      return s ? "a ponta do tubo de " + (s.porta === "entrada" ? "entrada" : "saída") + " está a " + String(Math.round(s.dist * 1000) / 10).replace(".", ",") + " cm do ponto da caixa" : (nF > 1 ? "os furos do extravasor e da limpeza não estão" : "o furo " + (x.furos[0].porta === "limpeza" ? "da limpeza" : "do extravasor") + " não está") + " onde o tubo chega";   // hid:ok m → cm com 1 casa no texto
    },
    religarCaixa: function (id) {
      var HC = dep("HidCorrigir"), c = U._ctx(); if (!HC || !HC.religarCaixa || !c) return null;
      if (id == null) { var L = U.caixasFora(c); if (!L.length) { status("Religar a caixa d'água: os tubos já chegam nos pontos da caixa."); return null; } id = L[0].caixa; }
      var r = HC.religarCaixa({ estado: c.estado, avaliarFam: c.avaliarFam, ops: c.ops }, String(id));
      if (!r.ok) { U.ultimo = { ok: false, erro: "Religar a caixa d'água: " + (r.motivo || "não deu") }; status(U.ultimo.erro); U._redesenhar(); return r; }
      var P = U._planoCorrigir(c, r, "Religar a caixa d'água " + id);
      U._plano = P; U._planoUids = []; U._previa(P.ops); U._cardMostrar(P);
      status("Prévia: os tubos voltam para os pontos da caixa " + id + ". Enter aplica, Esc cancela; um Ctrl+Z desfaz.");
      return P;
    },
    corrigirAmbiente: function (ambId) {
      var HC = dep("HidCorrigir"), c = U._ctx(); if (!HC || !c || ambId == null) return null;
      var r = HC.ambiente({ estado: c.estado, avaliarFam: c.avaliarFam, ops: c.ops }, String(ambId).replace(/^edit:/, ""));
      if (!r.ok) { U.ultimo = { ok: false, erro: "Corrigir tudo neste ambiente: " + r.motivo }; status(U.ultimo.erro); U._redesenhar(); return r; }
      var amb = arr(c.estado.ambientes).filter(function (x) { return String(x.id) === String(ambId); })[0];
      var P = U._planoCorrigir(c, r, "Corrigir tudo — " + ((amb && amb.nome) || ambId));
      U._plano = P; U._planoUids = []; U._previa(P.ops); U._cardMostrar(P);
      status("Prévia: " + r.corrigidos + " correção(ões) no ambiente" + (r.restam.length ? ", " + r.restam.length + " para ajustar à mão" : "") + ". Enter aplica, Esc cancela; um Ctrl+Z desfaz.");
      return P;
    },
    /* a seção das Propriedades da peça (js/bimpropsui.js): o botão "Ligar esta peça" e o estado do automático neste projeto */
    secaoPaleta: function (ids) {
      if (arr(ids).length !== 1) return null;
      var c = U._ctx(); if (!c) return null;
      var id = String(ids[0]).replace(/^edit:/, ""), tipo = U._ehLigavel(c, id); if (!tipo) return U._secaoTrava(c, id);
      U._sincAuto();
      /* N23 EMBUTIDO (26/10/2026): a instalação APARENTE é escolha (área técnica, reforma) — por aparelho ou para o cômodo inteiro; o padrão é
         embutida (parede, piso, forro, shaft). O Traçar respeita e o auditor não acusa o que foi escolhido. */
      var fiA = arr(c.estado.familias).filter(function (f) { return String(f.id) === id; })[0], HEu = dep("HidEmbutido"), apA = !!(HEu && fiA && HEu.aparente(fiA));
      var ps = [
        { id: "hid:ligar-peca", rotulo: tipo === "caixa" ? "Barrilete da caixa" : "Instalação da peça", tipo: "botao", rotuloBotao: "Ligar esta peça", fn: function () { U.ligarPeca(id); } },
        { id: "hid:auto", rotulo: "Lançar automaticamente", leitura: true, valor: U.ligado ? "ligado neste projeto" : "desligado neste projeto (Instalações › Projeto inteligente)" }];
      if (tipo === "aparelho" && U._temEsgoto(c, id)) {
        var atS = U._saidaAtual(c, id), outS = atS === "joelho" ? "curva" : "joelho";
        ps.push({ id: "hid:saida-es", rotulo: "Saída do esgoto", tipo: "botao", rotuloBotao: U._rotuloSaida(atS) + " — trocar para " + U._rotuloSaida(outS), fn: function () { U.escolherSaida(id, outS); } });
      }
      if (tipo === "caixa" && fiA) U._paramsCaixa(c, fiA).forEach(function (p) { ps.push(p); });
      if (HEu && tipo !== "caixa") {
        ps.push({ id: "hid:aparente", rotulo: "Instalação aparente", tipo: "botao", rotuloBotao: apA ? "Aparente — voltar a embutir" : "Embutida — marcar aparente", fn: function () { U.marcarAparente([id], !apA); } });
        ps.push({ id: "hid:aparente-amb", rotulo: "Neste ambiente", tipo: "botao", rotuloBotao: apA ? "Embutir o ambiente inteiro" : "Ambiente inteiro aparente", fn: function () { U.marcarAparente(U._doAmbiente(c, id), !apA); } });
      }
      return { nome: "Instalação hidrossanitária", params: ps };
    },
    /* O TUBO QUE A PESSOA AJUSTOU FICA (26/12/2026, js/hidmanter.js): o que o Traçar vai fazer com este tubo e a chave para mudar.
       → { estado: "livre" | "editado" | "travado" | "amao", texto } ou null (não é tubo nem peça do hidrossanitário) */
    travaDoTubo: function (id, c) {
      var HMt = dep("HidManter"), K = dep("HidKit"); c = c || U._ctx(); if (!HMt || !K || !c || id == null) return null; id = String(id).replace(/^edit:/, "");
      var I = c.estado.instalacoes || {}, t = arr(I.trechos).concat(arr(I.pecas)).filter(function (x) { return x && String(x.id) === id; })[0]; if (!t || !U._NOME_SIS[t.sistema]) return null;
      var o = null; K.achatar(c.ops).forEach(function (x) { if (x && x.op !== "apagar" && (String(x.id) === id || String(x.novoId) === id) && ["amb", "kit", "rede", "bar", "aq", "predio", "lig"].some(function (k) { return x[k] != null; })) o = x; });
      if (!o) return { estado: "amao", texto: "Desenhado à mão: o Traçar não mexe" };
      var E = HMt.editados({ ops: c.ops, inteligente: U._loteInteligente }), como = null; ["amb", "rede", "bar", "aq"].forEach(function (k) { como = como || E[k][id]; });
      if (como) return { estado: como, texto: como === "travado" ? "Travado por você: o Traçar não mexe" : "Ajustado à mão: o Traçar não mexe" };
      return ["amb", "rede", "bar", "aq"].some(function (k) { return o[k] != null; }) ? { estado: "livre", texto: "Livre: o Traçar refaz este tubo" } : null;
    },
    /* liga ou solta a trava dos tubos (um lote: um Ctrl+Z). O lote não leva origem "hid…": é decisão da pessoa, não do Traçar */
    travarTraco: function (ids, liga) {
      var c = U._ctx(); if (!c) return false;
      var L = arr(ids).map(function (x) { return String(x).replace(/^edit:/, ""); }).filter(function (id) { var t = U.travaDoTubo(id, c); return t && t.estado !== "amao" && (t.estado === "livre") === !!liga; });
      if (!L.length) { status(liga ? "Nada a travar na seleção." : "Nada a soltar na seleção."); return false; }
      var ok = false; try { ok = c.b.editarLote({ op: "lote", id: "trava-" + String(new Date().getTime()), ops: L.map(function (id) { return { op: "instAlterar", id: id, travaTraco: liga ? "1" : "0" }; }) }); } catch (e) { ok = false; }
      status(!ok ? "O editor recusou a mudança da trava." : (liga ? L.length + " peça(s) travada(s): o Traçar mantém e completa o resto." : L.length + " peça(s) solta(s): o próximo Traçar pode refazer.") + " Ctrl+Z desfaz.");
      try { if (global.BimPropsUI && BimPropsUI.render) BimPropsUI.render(); } catch (eR) {}
      return !!ok;
    },
    _secaoTrava: function (c, id) {
      var t = U.travaDoTubo(id, c); if (!t) return null;
      var ps = [{ id: "hid:trava-estado", rotulo: "Ao traçar de novo", leitura: true, valor: t.texto }];
      if (t.estado !== "amao") ps.push({ id: "hid:trava", rotulo: "Trava do traçado", tipo: "botao", rotuloBotao: t.estado === "livre" ? "Travar este tubo" : "Soltar para o Traçar refazer", title: t.estado === "livre" ? "O Traçar mantém este tubo e o sistema dele no ambiente, e completa só o resto" : "O próximo Traçar pode refazer este tubo", fn: function () { U.travarTraco([id], t.estado === "livre"); } });
      return { nome: "Traçado automático", params: ps };
    },
    /* CAIXA D'ÁGUA PARAMÉTRICA (14/11/2026, pedido do Rogério: "selecionar e dizer se é de 250, 500, 750, 1000… quero a caixa com 5 m de
       altura"): o VOLUME (o tipo da ficha Fortlev), a COTA DO FUNDO (a posição: a caixa fica ali, sem torre embaixo — quem dá o apoio é a
       laje/estrutura do projeto) e a cota MÁXIMA possível (acima dela a sugestão de pressão é o pressurizador). Cada mudança é uma op
       "instancia" num lote (um Ctrl+Z desfaz). */
    _paramsCaixa: function (c, fi) {
      var F = dep("HidFamilias"), fam = F && F.porId ? F.porId(fi.famId) : null, HBR = dep("HidBarrilete"), CH = HBR && HBR._int && HBR._int.CHAVE_COTA_MAX ? HBR._int.CHAVE_COTA_MAX : "Cota_max_fundo";
      var tipos = arr(fam && fam.tipos).filter(function (t) { return !t.legado; }), ps = [], id = String(fi.id);
      function op(o, msg) {
        o.op = "instancia"; o.id = id; var ok = false;
        try { ok = c.b.editarLote({ op: "lote", id: "hidcaixa-" + String(new Date().getTime()), ops: [o] }); } catch (e) { ok = false; }
        if (ok) status(msg);
        try { if (global.BimPropsUI && BimPropsUI.render) BimPropsUI.render(); } catch (eR) {}
        return ok;
      }
      if (tipos.length) ps.push({ id: "hid:cx-volume", rotulo: "Volume da caixa", tipo: "lista", valor: fi.tipoId,
        opcoes: tipos.map(function (t) { var v = t.valores || {}; return { id: t.id, rotulo: (v.Volume_L != null ? v.Volume_L + " L" : t.nome) + (v.Fabricante ? " — " + v.Fabricante + " " + (v.Codigo || "") : "") }; }),
        aoMudar: function (v) { op({ tipoId: String(v) }, "Caixa " + id + ": volume trocado — monte o barrilete de novo para refazer a saída."); } });
      var yb = Number(fi.inst && fi.inst.y != null ? fi.inst.y : fi.y) || 0;
      ps.push({ id: "hid:cx-cota", rotulo: "Cota do fundo", unidade: "m", tipo: "numero", passo: 0.05, valor: Math.round(yb * 100) / 100,   // hid:ok 2 casas na tela
        aoMudar: function (v) { if (isFinite(v)) op({ y: Math.round(v * 10000) / 10000 }, "Caixa " + id + ": fundo na cota " + String(v).replace(".", ",") + " m — monte o barrilete de novo para recalcular a pressão."); } });   // hid:ok 4 casas do biminst
      var cm = Number(fi.inst && fi.inst[CH]) || 0;
      ps.push({ id: "hid:cx-cotamax", rotulo: "Cota máxima possível do fundo", unidade: "m", tipo: "numero", passo: 0.05, valor: cm > 0 ? cm : "", title: "Até onde a caixa pode subir (laje/estrutura). Vazio = sem limite. Acima disso a sugestão é o pressurizador.",   // hid:ok passo do campo / tamanho da lista na tela
        aoMudar: function (v) { var o = {}; o[CH] = isFinite(v) && v > 0 ? v : 0; op({ inst: o }, "Caixa " + id + ": cota máxima do fundo " + (o[CH] ? String(o[CH]).replace(".", ",") + " m" : "sem limite") + "."); } });
      ps.push({ id: "hid:cx-pressao", rotulo: "Pressão nos pontos", tipo: "botao", rotuloBotao: U._pressaoAtual ? "Recalcular cores" : "Pressão em cores", fn: function () { U.conferirPressao(id); } });
      if (U._pressaoAtual) ps.push({ id: "hid:cx-pressao-limpar", rotulo: "Cores de pressão", tipo: "botao", rotuloBotao: "Limpar cores", fn: function () { U.mostrarPressao(null); } });
      var foraP = U.caixasFora(c).filter(function (x) { return x.caixa === id; })[0];
      if (foraP) ps.unshift({ id: "hid:cx-religar", rotulo: "Tubos fora do ponto", tipo: "botao", rotuloBotao: "Religar (ver a prévia)", title: "Nesta caixa " + U._textoFora(foraP) + ". Os tubos voltam para o ponto; nenhum diâmetro muda.", fn: function () { U.religarCaixa(id); } });
      ps.push({ id: "hid:cx-conectar", rotulo: "Aparelhos soltos", tipo: "botao", rotuloBotao: "Conectar", fn: function () { U.conectarSoltos(); } });
      return ps;
    },
    /* ============ SAÍDA DO ESGOTO DO APARELHO (06/11/2026, pedido do Rogério): "Curva longa 90°" (padrão, NBR 8160) ou "Joelho 90°" no
       nó em que a descida do aparelho vira o ramal. Fica no aparelho (parâmetro HidRota.CHAVE_SAIDA_ES) e o Traçar automaticamente a
       respeita; a escolha refaz SÓ o ambiente daquele aparelho (a prévia de "Ligar esta peça"). Água fria/quente: sem opção (joelho já é o padrão). */
    _saidaAtual: function (c, famId) {
      var HR = dep("HidRota"), f = arr(c && c.estado && c.estado.familias).filter(function (x) { return String(x.id) === String(famId); })[0];
      return HR && HR.saidaEsgoto ? HR.saidaEsgoto(f) : "curva";
    },
    _rotuloSaida: function (id) { var HR = dep("HidRota"), o = HR && HR.opcoesSaida ? HR.opcoesSaida("esgoto").filter(function (x) { return x.id === id; })[0] : null; return o ? o.rotulo : String(id); },
    /* o aparelho tem ponto de esgoto? (só ele mostra a opção) */
    _temEsgoto: function (c, famId) {
      var K = dep("HidKit"), f = arr(c && c.estado && c.estado.familias).filter(function (x) { return String(x.id) === String(famId); })[0];
      if (!K || !f || !K._int || !K._int.conectores) return false;
      try { return K._int.conectores(c.avaliarFam, f).some(function (k) { return k.sistema === "esgoto"; }); } catch (e) { return false; }
    },
    /* o nó (conexão) vertical ↔ horizontal de esgoto/pluvial selecionado → { cx, sistema, aparelho (o dono, ou null), atual } ou null */
    saidaDoNo: function (nodeId, R0, c0) {
      var c = c0 || U._ctx(), B = dep("BimInst"), HR = dep("HidRota"); if (!c || !B || !HR || !B.rede) return null;
      var R = R0 || null; if (!R) { try { R = B.rede(c.estado, c.avaliarFam); } catch (e) { R = null; } }   /* R0/c0: a rede e o contexto já calculados (o botão direito calcula UMA vez) */
      var cx = R && R.conexoes ? R.conexoes.filter(function (x) { return String(x.id) === String(nodeId); })[0] : null;
      if (!cx || !HR.opcoesSaida(cx.sistema).length) return null;
      var porId = {}; arr(R.trechos).forEach(function (t) { porId[t.id] = t; });
      var rs = arr(cx.ramos).map(function (i) { return porId[i]; }).filter(Boolean);
      var vert = rs.filter(function (t) { return t.vertical; })[0];
      if (rs.length !== 2 || !vert || rs.every(function (t) { return t.vertical; }) || !/^(curva|joelho)90/.test(cx.tipo)) return null;   // hid:ok tipo de peça (curva/joelho 90°), não é valor de norma
      var lg = arr(R.ligacoes).filter(function (l) { return l.trecho === vert.id && l.tipo === "aparelho" && l.famInst != null; })[0];
      var ap = lg ? String(lg.famInst) : null;
      if (ap && !U._temEsgoto(c, ap)) ap = null;
      return { cx: cx, sistema: cx.sistema, aparelho: ap, atual: ap ? U._saidaAtual(c, ap) : (/^joelho/.test(cx.tipo) ? "joelho" : "curva"), opcoes: HR.opcoesSaida(cx.sistema) };
    },
    /* o TUBO VERTICAL da descida do aparelho (Propriedades do tubo / botão direito nele): o nó curva/joelho do pé dela, o mesmo de saidaDoNo */
    saidaDoTubo: function (trechoId, R0, c0) {
      var c = c0 || U._ctx(), B = dep("BimInst"); if (!c || !B || !B.rede) return null;
      var R = R0 || null; if (!R) { try { R = B.rede(c.estado, c.avaliarFam); } catch (e) { R = null; } }
      var t = R ? arr(R.trechos).filter(function (x) { return String(x.id) === String(trechoId); })[0] : null;
      if (!t || !t.vertical) return null;
      var cxs = arr(R.conexoes).filter(function (x) { return arr(x.ramos).indexOf(t.id) >= 0 && /^(curva|joelho)90/.test(x.tipo); });   // hid:ok tipo de peça (curva/joelho 90°), não é valor de norma
      for (var i = 0; i < cxs.length; i++) { var s = U.saidaDoNo(cxs[i].id, R, c); if (s) return s; }
      return null;
    },
    /* grava a escolha no aparelho (um lote, um Ctrl+Z) e abre a prévia do traçado SÓ do ambiente dele */
    escolherSaida: function (famId, valor) {
      var c = U._ctx(), HR = dep("HidRota"); if (!c || !HR || famId == null) return false;
      famId = String(famId).replace(/^edit:/, "");
      if (!U._ehLigavel(c, famId) || !U._temEsgoto(c, famId)) { status("Saída do esgoto: " + famId + " não é aparelho com ponto de esgoto."); return false; }
      var v = HR.saidaEsgoto(valor), inst = {}; inst[HR.CHAVE_SAIDA_ES] = v;
      var ok = false;
      try { ok = c.b.editarLote({ op: "lote", id: "hidsaidaes-" + String(new Date().getTime()), ops: [{ op: "instancia", id: famId, inst: inst }] }); } catch (e) { ok = false; }
      if (!ok) { status("Saída do esgoto: o editor recusou a escolha."); return false; }
      try { if (global.BimPropsUI && BimPropsUI.render) BimPropsUI.render(); } catch (eR) {}
      var P = U.ligarPeca(famId);
      if (P && P.ok) status("Saída do esgoto de " + famId + ": " + U._rotuloSaida(v) + " — prévia do ambiente refeita. Enter aplica, Esc cancela.");
      return true;
    },
    /* nó sem aparelho dono (pluvial, tubo à mão): a peça fica FORÇADA no nó (a mesma gravação de Componentes › Conexão manual) */
    escolherSaidaNo: function (nodeId, valor) {
      var s = U.saidaDoNo(nodeId); if (!s) return false;
      if (s.aparelho) return U.escolherSaida(s.aparelho, valor);
      var c = U._ctx(), H = dep("HidComponentes"), HR = dep("HidRota"); if (!c || !H || !H.opsForcar) return false;
      var tipo = HR.saidaEsgoto(valor) === "joelho" ? "joelho90" : "curva90", r = H.opsForcar(c.estado, s.cx, tipo);
      if (!r || !r.ok) { status((r && r.motivo) || "Saída do esgoto: a peça não serve a este nó."); return false; }
      try { c.b.instOp(r.op); } catch (e) { return false; }
      status("Nó " + nodeId + ": " + U._rotuloSaida(valor) + " gravado.");
      return true;
    },
    /* ============ CURVA DE TRANSPOSIÇÃO (06/11/2026, pedido do Rogério: "quando houver interferência, você coloca uma curva de transposição; dá para passar um
       tubo pelo outro sem interferência"): num tubo de água fria DN 20 que cruza outro tubo de água, "Curva de transposição" insere a peça NO CRUZAMENTO, no tubo
       selecionado (o outro passa por baixo do arco). A regra de "cabe" é a do js/biminsttransp.js (a mesma do Traçar automaticamente); se não couber, a mensagem diz o porquê. */
    transpDoTubo: function (trechoId) {
      var c = U._ctx(), HT = dep("HidTransp"), BC = dep("BimInstColocar"); if (!c || !HT || !BC || !BC.inserir) return null;
      var ts = arr(c.estado && c.estado.instalacoes && c.estado.instalacoes.trechos), t = ts.filter(function (x) { return String(x.id) === String(trechoId); })[0];
      if (!t || (t.sistema !== "agua_fria" && t.sistema !== "agua_quente") || !HT.regra(t.dn, t.material)) return null;
      var cand = [];
      ts.forEach(function (o) {
        if (o.id === t.id || (o.sistema !== "agua_fria" && o.sistema !== "agua_quente")) return;
        var cr = HT.cruzamento3(t, o); if (!cr || !cr.toca) return;
        var r = BC.inserir(c.estado, c.avaliarFam, c.ops, { trecho: t.id }, { famId: "cx:curva_transposicao", outro: o.id });
        cand.push({ outro: o.id, sistema: o.sistema, dn: o.dn, x: cr.P.x, z: cr.P.z, ok: !!(r && r.ok), motivo: r && !r.ok ? r.motivo : null });
      });
      return cand.length ? { trecho: t.id, candidatos: cand } : null;
    },
    inserirTransposicao: function (trechoId, outroId) {
      var c = U._ctx(), BC = dep("BimInstColocar"); if (!c || !BC || !BC.inserir) return false;
      var r = BC.inserir(c.estado, c.avaliarFam, c.ops, { trecho: trechoId }, { famId: "cx:curva_transposicao", outro: outroId });
      if (!r || !r.ok) { status((r && r.motivo) || "Curva de transposição: não coube."); return false; }
      var ok = false; try { ok = c.b.instOp(r.op); } catch (e) { ok = false; }
      if (ok === false) { status("Curva de transposição: o editor recusou a inserção."); return false; }
      status("Curva de transposição no tubo " + trechoId + ", por cima do tubo " + outroId + ".");
      return true;
    },
    /* os aparelhos do cômodo do aparelho `id` (os mesmos membros do Traçar) */
    _doAmbiente: function (c, id) {
      var A = dep("HidAmbiente"), M = null; try { M = A && A.membros ? A.membros(c.estado, c.avaliarFam, c.ops, id, null) : null; } catch (e) { M = null; }
      var ids = M ? arr(M.fams).map(function (f) { return String(f.id); }) : []; if (ids.indexOf(String(id)) < 0) ids.push(String(id));
      return ids;
    },
    /* grava a escolha (um lote, um Ctrl+Z) — o próximo Traçar automaticamente refaz os tubos do aparelho na face da parede (ou embutidos) */
    marcarAparente: function (ids, on) {
      var c = U._ctx(), HEu = dep("HidEmbutido"); if (!c || !HEu || !arr(ids).length) return false;
      var ops = arr(ids).map(function (id) { var inst = {}; inst[HEu.CHAVE_APARENTE] = !!on; return { op: "instancia", id: String(id), inst: inst }; }), ok = false;
      try { ok = c.b.editarLote({ op: "lote", id: "hidaparente-" + String(new Date().getTime()), ops: ops }); } catch (e) { ok = false; }
      if (ok) status((on ? "Instalação APARENTE" : "Instalação EMBUTIDA") + " em " + ids.join(", ") + " — rode o Traçar automaticamente para refazer os tubos" + (on ? " na face da parede (o auditor não acusa)." : " dentro da parede."));
      try { if (global.BimPropsUI && BimPropsUI.render) BimPropsUI.render(); } catch (eR) {}
      return ok;
    },

    /* =========================================================================================================
     * TRAÇAR AUTOMATICAMENTE (18/10/2026). Pergunta do Rogério: "Já coloquei no ambiente a caixa sifonada, o vaso, o
     * lavatório e o chuveiro. Como faço para ele gerar os traços e colocar as tubulações automaticamente?"
     * Um botão (Instalações, aba Modificar | Aparelhos, botão direito no ambiente, atalho TA) faz o caminho inteiro:
     *  (a) o kit de cada aparelho que ainda não tem (quem modelou à mão, com o kit automático desligado);
     *  (b) REAPROVEITA o que o usuário já pôs: a caixa sifonada do cômodo (HidAmbiente) e o ralo/caixa do box (HidKit);
     *  (c) liga cada ambiente (caixa sifonada, ventilação, ramal DN 100, água pela parede) — mesmo com UM aparelho só;
     *  (d) com linha da rede, liga a ela; sem linha, deixa a espera e avisa.
     * Antes de gravar: PRÉVIA translúcida + resumo (tubos, conexões, DN, avisos), Tab alterna a opção do traçado,
     * Aplicar grava UM lote (um Ctrl+Z desfaz tudo). O motor é o mesmo do kit e do "Ligar ambiente" — nada novo de cálculo.
     * ========================================================================================================= */
    _aparelhosDe: function (c) {
      var K = dep("HidKit"), parte = {};
      K.achatar(c.ops).forEach(function (o) { if (o && o.op === "familia" && (o.kit != null || o.predio != null)) parte[String(o.id)] = 1; });
      return arr(c.estado.familias).filter(function (f) { return !parte[String(f.id)] && K.tipoDaFamilia(f.famId, f.tipoId); });
    },
    _nomeAp: function (f) { var K = dep("HidKit"), t = f ? K.tipoDaFamilia(f.famId, f.tipoId) : null, k = t ? (K.kits()[t] || {}) : {}; return (k.nome ? String(k.nome).toLowerCase() : "aparelho") + " " + (f ? f.id : ""); },
    /* o que traçar: ambiente(s) selecionado(s) → os aparelhos dentro; aparelho(s) selecionado(s) → eles (e o cômodo de
       cada um); peça de esgoto (a caixa sifonada) selecionada → o cômodo dela; nada → todos (a tela pergunta antes) */
    escopo: function (c, uids) {
      var K = dep("HidKit"), est = c.estado, aps = U._aparelhosDe(c), ids = arr(uids).map(function (u) { return String(u).replace(/^edit:/, ""); });
      var out = { tipo: "todos", aparelhos: [], ambientes: [], erro: null };
      if (!aps.length) { out.erro = "Nenhum aparelho sanitário no modelo: coloque a bacia, o lavatório e o chuveiro (Instalações › Aparelho) e clique de novo."; return out; }
      if (!ids.length) { out.aparelhos = aps.map(function (f) { return String(f.id); }); return out; }
      var ambs = arr(est.ambientes).filter(function (a) { return a && ids.indexOf(String(a.id)) >= 0; });
      var sel = aps.filter(function (f) { return ids.indexOf(String(f.id)) >= 0; });
      /* a peça de esgoto selecionada (caixa sifonada, ralo) → os aparelhos do cômodo dela (o ambiente do BIM, ou os vizinhos) */
      arr(est.instalacoes && est.instalacoes.pecas).forEach(function (k) {
        if (ids.indexOf(String(k.id)) < 0 || k.sistema !== "esgoto") return;
        var a = K._int.ambienteDe(est, k);
        if (a) { if (ambs.indexOf(a) < 0) ambs.push(a); }
        else aps.forEach(function (f) { if (sel.indexOf(f) < 0 && d2(f, k) <= K.GEO_KIT.raioAmbiente) sel.push(f); });
      });
      if (ambs.length) {
        out.tipo = "ambiente"; out.ambientes = ambs.map(function (a) { return String(a.id); });
        aps.forEach(function (f) { var a = K._int.ambienteDe(est, f); if (a && ambs.indexOf(a) >= 0 && sel.indexOf(f) < 0) sel.push(f); });
        if (!sel.length) { out.erro = "O ambiente selecionado não tem aparelho sanitário: coloque a bacia, o lavatório e o chuveiro dentro dele."; return out; }
      } else if (sel.length) out.tipo = "aparelhos";
      else { out.erro = "A seleção não tem aparelho sanitário nem ambiente: clique no ambiente (ou nos aparelhos) e use Traçar automaticamente — ou limpe a seleção (Esc) para traçar todos."; return out; }
      out.aparelhos = sel.map(function (f) { return String(f.id); });
      return out;
    },
    /* REFAZER = SUBSTITUIR (N23, 26/10/2026 — print do Rogério: o Traçar de novo num banheiro de versão anterior deixava o traçado velho).
       CAUSA: cada religar só limpava as peças com a marca `amb` IGUAL ao id do cômodo de agora ("amb" + id do ambiente do BIM, ou
       "amb" + id do 1º aparelho). Quando esse id muda entre um Traçar e outro — o ambiente do BIM desenhado depois do 1º Traçar, a bacia
       apagada e posta de novo, o 1º aparelho do cômodo trocado — o traçado velho inteiro ficava (medido: banheiro 42 → 69 tubos, 12
       sobrepostos). E os outros cômodos ainda com o traçado velho eram obstáculo do 1º a ser refeito: Traçar de novo dava outro desenho.
       Agora, ANTES de traçar, sai tudo o que foi gerado para os aparelhos do escopo, por critérios seguros:
         · a marca `amb` = o id de agora, ou "amb" + o id de qualquer aparelho do cômodo (a regra do id nunca mudou desde a etapa 1);
         · o `ambInfo` gravado de um cômodo anterior que tinha algum destes aparelhos;
         · peça SEM marca, dentro de um lote do projeto inteligente (origem "hidkit"), com o id gerado de um desses cômodos ("<amb>-…"):
           é peça gerada de versão antiga — a marca é migrada (o apagar leva amb) e ela sai como as outras.
       O que o usuário desenhou à mão (op fora dos lotes do projeto inteligente, sem marca) NUNCA sai daqui; peça gerada editada à mão
       fica, com o sistema dela no cômodo, e o Traçar completa o resto (js/hidmanter.js, 26/12/2026); o que só o Corrigir/Dimensionar mudou pergunta
       como antes (manter = o cômodo fica como está). → { ops, avisos, ids{}, mantidos{ambId}, mantidosAp{id}, aparelhosVelhos{id} } */
    _anteriores: function (c, apIds, opcoes) {
      opcoes = opcoes || {};
      var K = dep("HidKit"), A = dep("HidAmbiente"), out = { ops: [], avisos: [], ids: {}, mantidos: {}, mantidosAp: {}, aparelhosVelhos: {}, comodos: 0, migradas: 0, porComodo: {}, daRede: [], manter: {}, conta: {}, naRede: {}, esperas: {}, restaura: {}, ventMantida: {}, travas: [], inteiro: {}, vizinhos: {}, apsVizinhos: [], foraDaRede: [], pontasRede: {}, alvosDe: {} };   /* vizinhos: os cômodos FORA deste Traçar que a rede externa atende (apsVizinhos: os aparelhos deles) · foraDaRede: os aparelhos deste Traçar que ela ainda não atende · inteiro: a rede externa, o barrilete ou a água quente que a pessoa ajustou (não saem) */
      if (!K || !A || !A._int || !A._int.limpeza) return out;
      var Ms = [], vistos = {};
      arr(apIds).forEach(function (seed) { var M = A.membros(c.estado, c.avaliarFam, c.ops, seed, null); if (!M || vistos[M.id]) return; vistos[M.id] = 1; Ms.push(M); });
      var apsDe = {};
      K.achatar(c.ops).forEach(function (o) { if (o && o.ambInfo && o.ambInfo.id != null) apsDe[String(o.ambInfo.id)] = arr(o.ambInfo.aparelhos).map(String); });
      Ms.forEach(function (M) {
        var ids = arr(M.fams).map(function (f) { return String(f.id); }), al = {};
        al[M.id] = 1; ids.forEach(function (id) { al["amb" + id] = 1; });
        Object.keys(apsDe).forEach(function (aid) { if (apsDe[aid].some(function (x) { return ids.indexOf(x) >= 0; })) al[aid] = 1; });
        M._ids = ids; M._alvos = Object.keys(al).sort(function (a, b) { return b.length - a.length; });   /* o prefixo mais longo manda */
      });
      /* a MIGRAÇÃO da marca: peça sem marca de origem num lote do projeto inteligente, com o id gerado "<amb>-…" de um dos cômodos */
      var todosAl = []; Ms.forEach(function (M) { M._alvos.forEach(function (a) { if (todosAl.indexOf(a) < 0) todosAl.push(a); }); });
      todosAl.sort(function (a, b) { return b.length - a.length; });
      var opsM = arr(c.ops).map(function (l) {
        /* ⚠ o lote "partir-…" SEM origem também: até a 1.2.556 o partir automático (js/bim.js editOp) embrulhava o lote do Traçar num
           {id:"partir-…"} sem a origem e os pedaços sem a marca — o projeto salvo assim tem o traçado inteiro nele (roteiro em BimInstPartir.marcar) */
        if (!U._loteInteligente(l)) return l;
        var mudou = false, dentro = arr(l.ops).map(function (o) {
          if (!o || o.id == null || o.amb != null || o.kit != null || o.rede != null || o.bar != null || o.aq != null || o.predio != null || o.op === "apagar" || o.op === "desanotar") return o;
          var aid = todosAl.filter(function (a) { return String(o.id).indexOf(a + "-") === 0; })[0]; if (!aid) return o;
          var n = JSON.parse(JSON.stringify(o)); n.amb = aid; n.ambParte = "migrada"; mudou = true; out.migradas++; return n;
        });
        if (!mudou) return l;
        var l2 = {}; Object.keys(l).forEach(function (k) { l2[k] = l[k]; }); l2.ops = dentro; return l2;
      });
      var comPeca = {}, apag = {};
      K.achatar(opsM).forEach(function (o, i) { if (o && (o.op === "apagar" || o.op === "desanotar") && o.id != null) apag[o.id] = i; });
      K.achatar(opsM).forEach(function (o, i) { if (o && o.amb != null && o.op !== "apagar" && o.op !== "desanotar" && o.ambParte !== "reaproveitada" && o.ambParte !== "limpar" && !(apag[o.id] > i)) comPeca[String(o.amb)] = 1; });
      /* o que a pessoa ajustou à mão fica (js/hidmanter.js); "Refazer também o que eu ajustei" (opcoes.refazerEditados) volta ao traçado inteiro */
      var HMt = dep("HidManter"); if (!HMt && typeof require === "function") { try { HMt = require("./hidmanter.js"); } catch (eMt) { HMt = null; } }   /* Node (testes): o motor pelo require */
      var refaz = !!(opcoes.refazerEditados || (opcoes._respostas && opcoes._respostas.refazer)); if (U.manterAjustes === false || refaz) HMt = null;
      var edM = HMt ? HMt.editados({ ops: opsM, inteligente: U._loteInteligente }) : { amb: {}, rede: {}, bar: {}, aq: {} };
      ["rede", "bar", "aq"].forEach(function (k) { var l = Object.keys(edM[k]); if (l.length) out.inteiro[k] = l; });
      var novos = 0;   /* cômodos deste Traçar que nunca foram traçados */
      Ms.forEach(function (M) {
        var velhos = M._alvos.filter(function (aid) { return comPeca[aid]; }); if (!velhos.length) { novos++; return; }
        var Mt = HMt ? HMt.manter({ ops: opsM, estado: c.estado, avaliarFam: c.avaliarFam, alvos: velhos, aparelhos: M._ids, editados: edM }) : null;
        if (Mt && Mt.algum) {
          ["conta", "naRede", "esperas"].forEach(function (k) { Object.keys(Mt[k]).forEach(function (id) { out[k][id] = Mt[k][id]; }); }); Object.keys(Mt.ids).forEach(function (id) { out.manter[id] = 1; });
          if (Mt.ventilacao.length) out.ventMantida[M.id] = Mt.ventilacao;
          out.travas.push({ amb: M.id, aparelhos: M._ids, sistemas: Mt.sistemas });
        } else if (!refaz && velhos.some(function (aid) { return U._ambManual(opsM, aid); }) &&
            !U._confirmarManual(opcoes, "amb:" + M.id, "As ligações do ambiente " + M.id + " foram editadas à mão.\n\nRefazer as ligações (a edição manual é substituída)?")) {
          out.mantidos[M.id] = 1; M._ids.forEach(function (id) { out.mantidosAp[id] = 1; });
          out.avisos.push({ texto: "Ambiente " + M.id + ": mantive as ligações editadas à mão (o traçado deste cômodo não foi refeito).", elementos: M._ids.slice(0, 1) });
          return;
        }
        out.comodos++;
        var meus = out.porComodo[M.id] = [];
        velhos.forEach(function (aid) {
          arr(apsDe[aid]).forEach(function (x) { if (M._ids.indexOf(x) < 0) out.aparelhosVelhos[x] = 1; });
          A._int.limpeza(opsM.concat([{ op: "lote", id: "previa", ops: out.ops.slice() }]), M._ids, aid).forEach(function (o) { if (out.ids[String(o.id)] || out.manter[String(o.id)]) return; out.ids[String(o.id)] = 1; out.ops.push(o); meus.push(String(o.id)); });
        });
      });
      /* as peças que a LINHA DA REDE gerou (caixas de inspeção, ramais, coletor, saída — marca `rede`): o Traçar refaz a rede inteira
         depois dos cômodos (_redes). Com elas no modelo, o cômodo refeito ia direto na caixa velha e o 2º Traçar saía diferente do 1º */
      /* ⚠ CÔMODO POR CÔMODO (26/12/2026, item C6): o cômodo NOVO também passa por aqui. Roteiro do defeito: traçado o banheiro 1, o "Traçar neste ambiente" do banheiro 2 achava
         as caixas da rede do 1 no modelo, tomava por caixa da pessoa ("O esgoto foi para a caixa de inspeção que você pôs: tirei a linha da rede"), apagava a linha e, do 3º cômodo
         em diante, o esgoto se dividia e fechava anel. Saindo a rede antes de traçar, ela nasce de novo atendendo todos. */
      if ((out.comodos || novos) && !out.inteiro.rede) {
        var redesVivas = {}; arr(c.estado.hidRedes).forEach(function (r) { redesVivas[String(r.id)] = 1; });
        var vivR = {}, ordR = { acessorio: 0, trecho: 1, peca: 2, anotar: 4 };   // hid:ok ordem de remoção (a mesma do HidAmbiente.limpeza)
        K.achatar(c.ops).forEach(function (o, i) { if (o && o.rede != null && redesVivas[String(o.rede)] && o.id != null && ordR[o.op] != null && o.redeParte !== "limpar" && !(apag[o.id] > i)) vivR[String(o.id)] = o.op; });
        /* ⚠ REFAZER UM CÔMODO NÃO DESLIGA OS OUTROS (26/12/2026, item C6). Roteiro do defeito: com a casa traçada, "Traçar neste ambiente" na área de serviço tirava a rede
           externa inteira (as 4 caixas de inspeção e os ramais de todos) e apagava a ponta do esgoto dos outros cômodos, que a rede tinha emendado até a caixa. O cartão dizia
           "Pronto" e a casa ficava com um cômodo só na rede. A ponta do vizinho volta a ser o que era antes da emenda e a rede emenda de novo, na mesma linha. */
        var doEscopo = {}, ultR = {}; Ms.forEach(function (M) { M._alvos.forEach(function (a) { doEscopo[a] = 1; }); });
        K.achatar(opsM).forEach(function (o) { if (o && o.op === "trecho" && o.id != null) ultR[String(o.id)] = o; });
        var naLinha = {};
        Object.keys(vivR).forEach(function (id) {
          var o = ultR[id]; if (vivR[id] !== "trecho" || !o || o.redeParte !== "espera" || !o.esperaOriginal) return;
          var a = o.amb != null ? o.amb : o.esperaOriginal.amb; if (a == null) return; naLinha[String(a)] = 1; if (out.manter[id]) return; if (doEscopo[String(a)]) { (out.pontasRede[String(a)] = out.pontasRede[String(a)] || []).push(JSON.parse(JSON.stringify(o.esperaOriginal))); return; }
          var oV = JSON.parse(JSON.stringify(o.esperaOriginal)); out.vizinhos[String(a)] = 1; out.restaura[id] = oV; out.ops.push(oV); out.ids[id] = 1;
        });
        Ms.forEach(function (M) { out.alvosDe[M.id] = M._alvos; });
        Object.keys(out.vizinhos).forEach(function (a) { arr(apsDe[a]).forEach(function (x) { if (out.apsVizinhos.indexOf(x) < 0) out.apsVizinhos.push(x); }); });
        Ms.forEach(function (M) { if (!M._alvos.some(function (a) { return naLinha[a]; })) out.foraDaRede = out.foraDaRede.concat(M._ids); });
        Object.keys(vivR).sort(function (a, b) { return ordR[vivR[a]] - ordR[vivR[b]]; }).forEach(function (id) {
          if (out.ids[id]) return;
          /* a ponta do cômodo que fica: a rede emendou nela até a caixa; volta ao que era e a rede nova emenda de novo */
          if (out.manter[id]) { if (out.esperas[id]) { var oR = JSON.parse(JSON.stringify(out.esperas[id])); out.ops.push(oR); out.restaura[id] = oR; } return; } out.ids[id] = 1; out.ops.push({ op: vivR[id] === "anotar" ? "desanotar" : "apagar", id: id, rede: "pre-limpar" }); out.daRede.push(id); });
      }
      /* a ÁGUA QUENTE anterior também sai aqui (antes de traçar os cômodos: o tubo velho era obstáculo do traçado novo) */
      var HAQ = dep("HidAQTraco"); if (!HAQ && typeof require === "function") { try { HAQ = require("./hidaqtraco.js"); } catch (eRq) { HAQ = null; } }
      if (HAQ && HAQ.anteriores && !out.inteiro.aq) arr(HAQ.anteriores(K.achatar(c.ops))).forEach(function (id) { if (out.ids[String(id)]) return; out.ids[String(id)] = 1; out.ops.push({ op: "apagar", id: id }); });
      return out;
    },
    /* o que ficou por ter sido ajustado à mão, dito no cartão com o botão que volta atrás; o ajuste que não chega ao destino vira "A corrigir" */
    _NOME_SIS: { agua_fria: "a água fria", esgoto: "o esgoto", ventilacao: "a ventilação", agua_quente: "a água quente" },
    _acaoRefazer: function () { return { tipo: "refazer", texto: "Refaz também o que você ajustou à mão. Aparece na prévia antes; nada é gravado sem o Aplicar." }; },
    _avisoTrava: function (t, avisos, pendencias) {
      var nomes = t.sistemas.filter(function (s) { return s.fica > 0; }).map(function (s) { return U._NOME_SIS[s.sistema] || s.sistema; }); if (!nomes.length) return;   /* apagou o sistema inteiro: nada ficou, o Traçar faz de novo */
      var mex = [].concat.apply([], t.sistemas.map(function (s) { return s.mexidos; })), sol = [].concat.apply([], t.sistemas.map(function (s) { return s.soltos; }));
      avisos.push({ texto: "Ambiente " + t.amb + ": mantive " + nomes.join(" e ") + ", que você ajustou ou travou" + (mex.length ? " (" + mex.slice(0, 4).join(", ") + (mex.length > 4 ? " e mais " + (mex.length - 4) : "") + ")" : "") + ". O resto foi traçado.", elementos: mex,   // hid:ok até 4 tubos citados no aviso
        acao: U._acaoRefazer() });
      if (sol.length) pendencias.push({ chave: "manual.solto", texto: "O tubo que você ajustou à mão (" + sol.join(", ") + ") ficou, mas não chega ao destino. Ligue a ponta dele, ou use Refazer no cartão.", elementos: sol });
    },
    /* os tubos À MÃO (op fora de lote do projeto inteligente) que o traçado novo atravessa ou cobre — um aviso por tubo à mão */
    /* lote do PROJETO INTELIGENTE: origem hid… — ou o lote "partir-…" SEM origem, que até a 1.2.556 era o lote do Traçar/do kit embrulhado pelo
       partir automático (js/bim.js editOp perdia a origem; roteiro em BimInstPartir.marcar). Sem isto, num projeto salvo assim, o tubo do kit
       aparecia no cartão como "Tubo desenhado à mão" e o cômodo como "editado à mão". */
    _loteInteligente: function (l) { return !!l && l.op === "lote" && (/^hid/.test(String(l.origem || "")) || (!l.origem && /^partir-/.test(String(l.id || "")))); },
    /* o ralo que o Traçar pôs perto demais do tubo principal anda o que falta (js/hidencaixe.js afastarPeca); só vale quando o folgar confirma que sobrou menos pendência */
    _afastarRalo: function (c, ops, plano, resF, fixos, pts, est, HEn, BIi, avisos, pendencias) {
      var K = dep("HidKit"), pecas = arr(est.instalacoes && est.instalacoes.pecas), pode = {}, ult = {};
      arr(c.ops).concat([{ op: "lote", origem: "hidkit", ops: ops }]).forEach(function (l) { var hid = U._loteInteligente(l); K.achatar([l]).forEach(function (o) { if (!o || o.id == null) return; var id = String(o.id);
        if (o.op === "peca") { ult[id] = o; if (hid && (o.kit != null || o.amb != null) && /^ralo_/.test(String(o.peca))) pode[id] = 1; else delete pode[id]; } else if (/^(mover|instAlterar)$/.test(o.op) && !hid) delete pode[id]; }); });   /* a peça que a pessoa pôs ou moveu fica onde ela deixou */
      function nota(l) { return arr(l).reduce(function (s, p) { return s + (p.mm > 0 ? p.mm : 100); }, 0); }   // hid:ok pendência sem medida pesa mais que qualquer falta em mm
      function testa(m) {
        var fora = {}; arr(m.apagar).forEach(function (id) { fora[id] = 1; });
        var teste = plano.filter(function (o) { return !(o.op === "trecho" && fora[String(o.id)]); }).map(function (o) { return JSON.parse(JSON.stringify(o)); }), porId = {}; teste.forEach(function (o) { if (o.op === "trecho") porId[String(o.id)] = o; });
        m.muda.forEach(function (q) { if (porId[q.id]) porId[q.id][q.k] = q.p; });
        var pc2 = m.peca ? pecas.map(function (p) { if (String(p.id) !== m.peca) return p; var n = JSON.parse(JSON.stringify(p)); n.x = m.x; n.z = m.z; return n; }) : pecas;
        var r2 = HEn.folgar(teste, { fixos: fixos, pontos: pts, pecas: pc2, familias: arr(est.familias), avaliarFam: c.avaliarFam, BimInst: BIi, HidGeo: global.HidGeo });
        if (nota(r2.pendentes) >= nota(resF.pendentes) || arr(r2.novos).length || arr(r2.apagar).length || arr(r2.ajustes).length || (m.peca && !ult[m.peca])) return false;
        /* valeu: o mesmo no plano de verdade (as ops do lote são os mesmos objetos) */
        var orig = {}; plano.forEach(function (o) { if (o.op === "trecho") orig[String(o.id)] = o; });
        m.muda.forEach(function (q) { if (orig[q.id]) orig[q.id][q.k] = q.p; });
        if (arr(m.apagar).length) {
          for (var iP = plano.length - 1; iP >= 0; iP--) if (plano[iP].op === "trecho" && fora[String(plano[iP].id)]) plano.splice(iP, 1);
          (function tira(L) { for (var i = L.length - 1; i >= 0; i--) { var o = L[i]; if (!o) continue; if (o.op === "lote") tira(o.ops); else if (o.op === "trecho" && fora[String(o.id)]) L.splice(i, 1); } })(ops);
        }
        if (m.peca) { var oP = JSON.parse(JSON.stringify(ult[m.peca])); oP.x = m.x; oP.z = m.z; ops.push(oP); ult[m.peca] = oP; pecas = pc2; }
        resF.pendentes = r2.pendentes;
        var sobrou = {}; r2.pendentes.forEach(function (p) { sobrou[p.trecho] = 1; });
        for (var i = pendencias.length - 1; i >= 0; i--) if (pendencias[i].chave === "amb.encaixe" && arr(pendencias[i].elementos).some(function (id) { return String(id) === m.trecho; }) && !sobrou[m.trecho]) pendencias.splice(i, 1);
        return true;
      }
      HEn.afastarPeca(plano, resF.pendentes, pecas, pode).forEach(function (m) {
        if (testa(m)) avisos.push({ texto: "Afastei o ralo " + String(Math.round(m.d * 1000) / 10).replace(".", ",") + " cm do tubo de esgoto principal para as conexões caberem.", elementos: [m.peca, m.trecho], acao: null, corrigido: true });
      });
      if (HEn.tirarPerna) HEn.tirarPerna(plano, resF.pendentes, fixos).forEach(function (m) {
        if (testa(m)) avisos.push({ texto: "Troquei dois desvios seguidos do esgoto por um só, onde as conexões não cabiam.", elementos: [m.muda[1].id], acao: null, corrigido: true });
      });
    },
    _religar: function (c, ops, avisos) {
      var HR = dep("HidReligar"), K = dep("HidKit"), BE = dep("BimEdit"); if (!HR && typeof require === "function") { try { HR = require("./hidreligar.js"); } catch (e) { HR = null; } }
      if (!HR || !K || !BE) return null;
      var novos = {}, saiu = {}, antes = arr(c.estado && c.estado.instalacoes && c.estado.instalacoes.trechos), tinha = {}; antes.forEach(function (t) { tinha[String(t.id)] = 1; });
      K.achatar(ops).forEach(function (o) { if (!o || o.id == null) return; var id = String(o.id); if (o.op === "apagar") { delete novos[id]; if (tinha[id]) saiu[id] = 1; } else if (o.op === "trecho") { novos[id] = 1; if (tinha[id]) saiu[id] = 1; }
        if (o.op !== "apagar" && o.novoId != null) novos[String(o.novoId)] = 1; });   /* a metade que o registro cria é do lote, não da pessoa */
      if (!Object.keys(saiu).length || !Object.keys(novos).length) return null;
      var est = BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-religar", ops: ops }])), ins = est.instalacoes || {}, pts = [];
      try { pts = arr(global.BimInst.rede(est, c.avaliarFam).conectores).map(function (k) { return { x: k.x, y: k.y, z: k.z }; }); } catch (e) { pts = []; }
      var R = HR.propor({ antes: antes, depois: arr(ins.trechos), novos: novos, saiu: saiu, pecas: arr(ins.pecas), fixos: pts });
      R.ops.forEach(function (o) { ops.push(o); });
      HR.textos(R).forEach(function (t) { avisos.push({ texto: t.texto, elementos: t.elementos, acao: null, corrigido: true }); });
      return R;
    },
    /* ⚠ CANTO DE 90° ENTERRADO = CAIXA DE INSPEÇÃO (pedido 273, js/hidcaixa90.js): o ramal que saía da casa e virava 90° com duas curvas ficava sem caixa.
       Vale em todo caminho que traça ou religa (o Traçar, Ligar agora, o nível, a rede, mover/alinhar), sempre por último: a rede refeita nasce de novo com
       as curvas. Só mexe em tubo do próprio traçado; no desenhado à mão a regra é o aviso do Verificar. */
    _HC90: function () { var H = dep("HidCaixa90"); if (!H && typeof require === "function") { try { H = require("./hidcaixa90.js"); } catch (e) { H = null; } } return H; },
    _caixas90: function (c, ops, avisos) {
      var H = U._HC90(), BE = dep("BimEdit"), BI = global.BimInst; if (!H || !BE || !BI || !arr(ops).length) return null;
      function conta(est) { var n = {}; arr(BI.verificar(est, c.avaliarFam).itens).forEach(function (a) { n[a.tipo] = (n[a.tipo] || 0) + 1; }); return n; }
      var R;
      try {
        R = H.automatico({ opsModelo: c.ops, ops: ops, avaliarFam: c.avaliarFam, parametros: U.parametros(), conferir: function (antes, depois) {
          var a = conta(antes), d = conta(depois), pior = Object.keys(d).filter(function (k) { return d[k] > (a[k] || 0); })[0];
          return pior ? "a rede ficaria com uma pendência nova (" + pior + ")" : null;
        } });
      } catch (e) { if (avisos) avisos.push({ texto: "Não consegui conferir os cantos de 90° da rede enterrada (" + (e && e.message ? e.message : e) + "): confira no Verificar.", elementos: [], acao: null }); return null; }
      if (avisos) {
        R.feitos.forEach(function (f) { avisos.push({ texto: "Canto de 90° enterrado: " + f.texto + " (" + H.FONTE + ").", elementos: f.caixas.map(function (k) { return k.id; }).concat(f.canto.ids.filter(function (id) { return f.canto.meio.indexOf(id) < 0; })), acao: null, corrigido: true }); });
        R.recusas.forEach(function (q) { avisos.push({ texto: "Canto de 90° enterrado sem caixa de inspeção: " + q.motivo + ". Mude o caminho do ramal ou ponha a caixa à mão (" + H.FONTE + ").", elementos: q.canto.ids, acao: null }); });
      }
      return R;
    },
    _conflitosManuais: function (c, ops, resumo) {
      var K = dep("HidKit"), BE = dep("BimEdit"), gerado = {}, novos = {}, out = [];
      /* ⚠ a metade do tubo que o REGISTRO do kit cria (acessorio.novoId, ex.: kp_bc_chu-ch-sobeb) não tem op própria: sem contar o novoId ela
         aparecia no cartão como "Tubo desenhado à mão" (sobrado de referência, 16/12/2026) */
      var MARC = (dep("BimInstPartir") || {}).MARCAS || ["amb", "kit", "rede", "bar", "aq", "predio", "lig"];
      arr(c.ops).forEach(function (l) { if (!U._loteInteligente(l)) return; var hid = /^hid/.test(String(l.origem || "")); K.achatar([l]).forEach(function (o) { if (o && o.id != null && !o.religado && (hid || MARC.some(function (k) { return o[k] != null; }))) { gerado[String(o.id)] = 1; if (o.novoId != null) gerado[String(o.novoId)] = 1; } }); });   /* no "partir-…" só a peça com marca: o tubo à mão partido pelo comando segue sendo à mão */
      arr(resumo.ids).forEach(function (id) { novos[String(id)] = 1; }); K.achatar(ops).forEach(function (o) { if (o && o.religado) delete novos[String(o.id)]; });   /* o tubo da pessoa que só mudou de altura continua sendo dela */
      var trs = arr((BE.aplicar(c.ops.concat([{ op: "lote", id: "previa", ops: ops }])).instalacoes || {}).trechos);
      var man = trs.filter(function (t) { return !gerado[String(t.id)] && !novos[String(t.id)]; }), nov = trs.filter(function (t) { return novos[String(t.id)]; });
      if (!man.length || !nov.length) return out;
      function d3(a, b) { return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.y - b.y, 2) + Math.pow(a.z - b.z, 2)); }
      function ptSeg(p, a, b) { var vx = b.x - a.x, vy = b.y - a.y, vz = b.z - a.z, L2 = vx * vx + vy * vy + vz * vz, t = L2 ? ((p.x - a.x) * vx + (p.y - a.y) * vy + (p.z - a.z) * vz) / L2 : 0; t = Math.max(0, Math.min(1, t)); return d3(p, { x: a.x + vx * t, y: a.y + vy * t, z: a.z + vz * t }); }
      function segSeg(A, B) { var m = Infinity, N = 16, i, t; for (i = 0; i <= N; i++) { t = i / N; m = Math.min(m, ptSeg({ x: A.p1.x + (A.p2.x - A.p1.x) * t, y: A.p1.y + (A.p2.y - A.p1.y) * t, z: A.p1.z + (A.p2.z - A.p1.z) * t }, B.p1, B.p2), ptSeg({ x: B.p1.x + (B.p2.x - B.p1.x) * t, y: B.p1.y + (B.p2.y - B.p1.y) * t, z: B.p1.z + (B.p2.z - B.p1.z) * t }, A.p1, A.p2)); } return m; }   // hid:ok 16 amostras por tubo (aviso, não cálculo)
      function raio(t) { return num0(t.dn) / 2000; }   // hid:ok DN em mm → raio em m
      man.forEach(function (m) {
        var bate = nov.filter(function (n) {
          var toca = [m.p1, m.p2].some(function (p) { return [n.p1, n.p2].some(function (q) { return d3(p, q) <= 0.03; }) || (n.sistema === m.sistema && ptSeg(p, n.p1, n.p2) <= 0.03); });   // hid:ok 3 cm = as pontas se encontram, ou a ponta dele entra no meio do tubo novo do mesmo sistema (ligação, não conflito)
          return !toca && segSeg(m, n) < raio(m) + raio(n) - 0.002;   // hid:ok 2 mm de folga de arredondamento
        });
        if (!bate.length) return;
        out.push({ texto: "Tubo desenhado à mão " + m.id + " (" + (m.sistema || "") + "): o traçado novo passa por ele (" + bate.slice(0, 3).map(function (n) { return n.id; }).join(", ") + "). Manter o seu: aplique como está (os dois ficam). Corrigir = substituir: apaga o tubo à mão e refaz a prévia.", elementos: [String(m.id)].concat(bate.slice(0, 3).map(function (n) { return String(n.id); })),   // hid:ok até 3 tubos citados no aviso
                   acao: { tipo: "ops", ops: [{ op: "apagar", id: String(m.id) }], texto: "Substituir: apagar o tubo à mão " + m.id + " e traçar de novo" }, manual: String(m.id) });
      });
      return out;
    },
    /* o que o usuário já ligou: tudo o que o Traçar/kit/rede gerou antes fica de fora (vai ser refeito) */
    _jaLigado: function (c, est, LA) {
      var HJL = dep("HidJaLigado"), K = dep("HidKit"); if (!HJL && typeof require === "function") { try { HJL = require("./hidjaligado.js"); } catch (e) { HJL = null; } }
      if (!HJL || !K) return null;
      var ger = {};
      K.achatar(arr(c.ops)).forEach(function (o) {
        if (!o || o.id == null || o.ambParte === "reaproveitada" || o.op === "apagar") return;
        if (o.kit != null || o.amb != null || o.rede != null || o.bar != null || o.predio != null) { ger[String(o.id)] = 1; if (o.novoId != null) ger[String(o.novoId)] = 1; }
      });
      /* o que ficou por ter sido ajustado à mão vale como desenho da pessoa; o kit e a rede só levam a água dele até o destino */
      if (LA) [LA.manter, LA.conta].forEach(function (m) { Object.keys(m || {}).forEach(function (id) { delete ger[id]; }); });
      var A = HJL.analisar({ estado: est, avaliarFam: c.avaliarFam, gerados: ger }); A.corrigir = HJL.corrigir;
      var bar = {}; K.achatar(arr(c.ops)).forEach(function (o) { if (o && o.bar != null && o.op !== "apagar") [o.id, o.novoId].forEach(function (id) { if (id != null) bar[String(id)] = 1; }); });
      var AGm = HJL.agua ? HJL.agua({ estado: est, avaliarFam: c.avaliarFam, gerados: ger, barrilete: bar }) : { aparelhos: {}, tubos: {} }; A.agua = AGm.aparelhos; A.aguaTubos = AGm.tubos;
      if (LA && Object.keys(LA.manter || {}).length) A.quase = arr(A.quase).filter(function (q) { return !arr(q.cadeia).some(function (x) { return LA.conta[String(x.t.id)]; }); });   /* o kit e a rede são refeitos: a cota deles não se acerta */
      return A;
    },
    /* o PLANO (puro sobre o editor: nada é gravado) — { ok, ops, resumo, avisos[], pendencias[], opcoes, indice, escopo } */
    /* a entrada do cálculo sobre o modelo + o lote do Traçar ainda não gravado: a tela do dimensionar monta (alimentação, programa, caixa…);
       sem ela (Node, painel nunca aberto) o mínimo que o cálculo lê do kit */
    /* DESENHO = CÁLCULO (#87): uma passada do Dimensionar sobre o modelo COM o lote; reescreve o dn dos trechos do lote (js/hiddncoerente.js).
       Nunca derruba o Traçar: falhou → devolve { ok: false, motivo } e o lote segue como estava (a trava dos documentos pega o resto) */
    /* a luva à toa entre dois tubos alinhados do lote some (js/hidencaixe.js fundirAlinhados); devolve quantos tubos foram unidos */
    _unirAlinhados: function (c, ops) {
      var HEn = dep("HidEncaixe"), BE = dep("BimEdit"), BI = global.BimInst; if (!HEn && typeof require === "function") { try { HEn = require("./hidencaixe.js"); } catch (eH) { HEn = null; } }
      if (!HEn || !HEn.fundirAlinhados || !BE || !BI) return 0;
      return HEn.fundirAlinhados(ops, BI.rede(BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-unir", ops: ops }])), c.avaliarFam).conexoes).length;
    },
    _igualarDn: function (c, ops) {
      var DNC = dep("HidDnCoerente"); if (!DNC || !c) return null;
      try { return U._semAlim(DNC.passada(ops, function (opsL) { return U._entradaCalculo(c, opsL); }, { existentes: ["trechos", "acessorios", "pecas"].reduce(function (l, k) { return l.concat(arr(c.estado && c.estado.instalacoes && c.estado.instalacoes[k]).map(function (t) { return t.id; })); }, []),
          dnExistente: arr(c.estado && c.estado.instalacoes && c.estado.instalacoes.trechos).reduce(function (o, t) { o[String(t.id)] = t.dn; return o; }, {}) })); }
      catch (e) { return { ok: false, motivo: "Não consegui igualar o DN do desenho ao calculado (" + (e && e.message ? e.message : e) + ").", alterados: [] }; }
    },
    /* água fria sem cálculo porque o modelo não tem caixa d'água nem rede pública informada: o aviso diz isso (não "pressão da rede") */
    _semAlim: function (r) {
      var CU = dep("HidCalcUI");
      if (r && r.ok && r.afMotivo && CU && CU.semAlimentacaoUltima && CU.semAlimentacaoUltima()) r.afMotivo = "sem caixa d'água nem rede pública informada";
      return r;
    },
    _entradaCalculo: function (c, opsL) {
      var BE = dep("BimEdit"), HK = dep("HidKit"), todas = arr(c.ops).concat([{ op: "lote", id: "previa-dn", ops: opsL }]), est = BE.aplicar(todas), CU = dep("HidCalcUI"), en = null;
      if (CU && CU.entradaDoEstado) { try { en = CU.entradaDoEstado(est, todas); } catch (e) { en = null; } }
      if (en) return en;
      en = { modelo: { estado: HK.paraCalculo(est, todas), estadoBruto: est, avaliarFam: c.avaliarFam }, opcoes: { travados: HK.travados(todas) }, cobertura: { cota: 3.2, usoLaje: false } };
      var fz = HK.aparelhosForcados(todas); if (Object.keys(fz).length) en.aparelhos = fz;
      return en;
    },
    /* TRAÇAR DO ZERO (28/12/2026, pedido do Rogério: "ele já saber que é para desconsiderar o existente"): o traçado antigo — do sistema e à mão — sai no
       começo do lote e o motor calcula como se ele nunca tivesse existido. Louças, metais, caixa d'água, caixas e ralos que a pessoa pôs ficam: são o destino.
       ⚠ O plano é calculado num contexto à parte, já sem os tubos: assim nenhum motor (o ligado, o manter, os vizinhos) enxerga o traçado velho. nOps segue o
       do modelo de verdade, que é o que o Aplicar confere. */
    /* MISTURADOR (29/12/2026, js/hidmistura.js; pedido do Rogério: "sempre que tem água quente e água fria, tem um misturador (...) isso aqui tem que ser automático").
       O Traçar monta o misturador no fim do plano (_misturar). Traçar de novo parte do modelo SEM o misturador: ele aparou a descida da água quente e o ramal da fria, e com ele
       no lugar o plano novo ligaria a peça velha e o 2º Traçar sairia diferente do 1º. Por isso a montagem anterior é desfeita num contexto à parte (como no Refazer do zero) e
       as ops do desfazer entram no começo do lote. O plano que não traça nada fica com o modelo como estava. */
    _HMi: function () { var H = dep("HidMistura"); if (!H && typeof require === "function") { try { H = require("./hidmistura.js"); } catch (e) { H = null; } } return H; },
    /* ============ A CAIXA D'ÁGUA BAIXA: A ÚNICA PERGUNTA (29/12/2026, pedido 261 do Rogério: "se ele já tem a capacidade de saber que tem um erro, tem que ter a capacidade de corrigir (...)
       a única coisa que é pedir para confirmar só a altura da caixa d'água (...) se o usuário falar que não, ele vai achar uma outra solução")
       A resposta mora no caderno do pedido (_respostas.caixa), o mesmo que vai para as tentativas e para o Tab: a pessoa responde uma vez.
         "subir": o traçado é refeito num contexto à parte, com a caixa já na altura nova, e a mudança dela entra no começo do lote — um Ctrl+Z desfaz os dois;
         "nao": o js/hidsemsubir.js procura a solução no plano pronto (tubo maior; não bastando, pressurizador).
       ⚠ PRESSURIZADOR JÁ POSTO: todo Traçar refaz o barrilete, e o conjunto está ligado NELE. Sem desmontar antes, o segundo Traçar deixava as bombas soltas e a casa sem água fria.
         O conjunto sai no começo do lote (como o misturador) e volta no fim se a pressão ainda pedir, sem perguntar de novo: quem tem pressurizador já respondeu "não". */
    _pzPostos: function (c) {
      var E = c && c.estado || {}, I = E.instalacoes || {}, v = {}, L = [];
      [E.familias, I.acessorios, I.trechos, I.pecas].forEach(function (l) { arr(l).forEach(function (x) { var id = String(x && x.id); if (/^pz\d+-/.test(id) && !v[id]) { v[id] = 1; L.push(id); } }); });
      return L;
    },
    planejar: function (opcoes) {
      var r = opcoes && opcoes._respostas, c = U._ctx(), BE = dep("BimEdit"), S = r && r.caixa === "subir" ? r.caixaOp : null, o = opcoes, k, pz = c && BE ? U._pzPostos(c) : [], base = [];
      if (pz.length) base = pz.map(function (id) { return { op: "apagar", id: id }; });
      if (S) base.push(S);
      if (base.length && c && BE) {
        o = {}; for (k in opcoes) if (Object.prototype.hasOwnProperty.call(opcoes, k)) o[k] = opcoes[k];
        if (pz.length && !S) o._umaSaida = true;
        var ops2 = c.ops.concat([{ op: "lote", id: "previa-caixa", origem: "hidkit", ops: base }]);
        o._ctxBase = { b: c.b, estado: BE.aplicar(ops2), ops: ops2, nOps: c.nOps, avaliarFam: c.avaliarFam };
      } else { S = null; base = []; if (r && r.umaSaida) { o = {}; for (k in opcoes) if (Object.prototype.hasOwnProperty.call(opcoes, k)) o[k] = opcoes[k]; o._umaSaida = true; } }
      function fecha(P) {
        if (!P || !P.ok) return P;
        /* o plano que não refez o barrilete não mexe no pressurizador */
        if (pz.length && !U.K0(P.ops).some(function (x) { return x.op === "apagar" && /^bar-/.test(String(x.id)); })) { if (!S) return U._planejarM(opcoes); base = [S]; pz = []; }
        if (base.length) P.ops = JSON.parse(JSON.stringify(base)).concat(P.ops);
        if (S) { P.avisos.unshift({ texto: "Subi a caixa d'água " + S.id + " " + U._m2(r.caixaSubiu) + " m, como você confirmou: o fundo dela fica a " + U._m2(S.y) + " m.", elementos: [String(S.id)], acao: null, corrigido: true }); }
        P.pergunta = U._perguntaCaixa(P, o && o._ctxBase || c);
        if (P.pergunta && (r && r.caixa === "nao" || pz.length && !S)) U._semSubir(P, c);
        if (pz.length && !(P.semSubir && /^(pressurizador|conjunto)$/.test(P.semSubir.modo))) P.avisos.unshift({ texto: P.pergunta ? "O pressurizador que estava no projeto não coube na rede nova e saiu desta prévia." : "Tirei o pressurizador: a rede nova atende a pressão sem ele.", elementos: [], acao: null, corrigido: !P.pergunta });
        return P;
      }
      var P = U._planejarM(o);
      if (P && P.passos) { var fim = P.concluir; P.concluir = function () { return fecha(fim()); }; return P; }
      return fecha(P);
    },
    _m2: function (v) { return num0(v).toFixed(2).replace(".", ","); },   // hid:ok duas casas no texto
    /* a pergunta sai da reprovação do barrilete (bar.pressao_baixa): quem está fraco, quanto subir e a altura final → null quando a pressão atende */
    /* "chuveiro (BANHO SOCIAL)" em vez de "f37": quem lê o cartão não conhece o número interno da peça */
    _nomePonto: function (c, x) {
      var K = dep("HidKit"), a = null; try { a = x.pos && K ? K._int.ambienteDe(c.estado, x.pos) : null; } catch (e) { a = null; }
      return String(x.aparelho || "ponto").replace(/_/g, " ") + (a && a.nome ? " (" + a.nome + ")" : "");
    },
    _perguntaCaixa: function (P, c) {
      var p = arr(P && P.pendencias).filter(function (x) { return x.chave === "bar.pressao_baixa"; })[0]; if (!p || !c) return null;
      var a = arr(p.acao && p.acao.ops).filter(function (x) { return x && x.op === "instancia" && x.y != null; })[0], id = String(arr(p.elementos)[0]);
      var cx = arr(c.estado.familias).filter(function (f) { return String(f.id) === id; })[0], nova = null;
      if (!cx) { arr(P.ops).forEach(function (x) { if (x && x.op === "familia" && String(x.id) === id) nova = x; }); cx = nova; }   /* a caixa que este mesmo Traçar pôs */
      var fracos = arr(P.pressaoMedida && P.pressaoMedida.pontos).filter(function (x) { return x.faixa === "baixa"; }).map(function (x) { return { id: x.famInst, nome: U._nomePonto(c, x), p: x.pdin, min: x.pmin }; });
      if (!cx) return null;
      var y0 = num0(cx.inst && cx.inst.y != null ? cx.inst.y : cx.y), y1 = a ? num0(a.y) : null, HBR = dep("HidBarrilete"), CH = HBR && HBR._int && HBR._int.CHAVE_COTA_MAX, teto = CH && cx.inst ? num0(cx.inst[CH]) : 0;
      var op = null; if (y1 != null) { if (nova) { op = JSON.parse(JSON.stringify(nova)); op.y = y1; } else op = { op: "instancia", id: id, y: y1 }; }
      return { caixa: id, subir: y1 != null ? y1 - y0 : null, y: y1, op: op, fracos: fracos, teto: teto > 0 && y1 != null && y1 > teto + 0.001 ? teto : null, motivo: null };   // hid:ok 1 mm de folga na comparação
    },
    /* o "não": a solução entra na prévia do mesmo lote; não achou, a pergunta continua no cartão com o motivo */
    _semSubir: function (P, c) {
      var HS = dep("HidSemSubir"), Q = P.pergunta, BE = dep("BimEdit"), R = null, min = {}, nomes = {}; if (!HS || !Q || !BE) return false;
      arr(P.pressaoMedida && P.pressaoMedida.pontos).forEach(function (x) { if (x.pmin != null) min[String(x.famInst)] = { kpa: x.pmin, fonte: x.fontePmin }; nomes[String(x.famInst)] = U._nomePonto(c, x); });
      try { R = HS.resolver({ ops: P.ops, minimos: min, nomes: nomes, entrada: function (ops) { return U._entradaCalculo(c, ops); } }); } catch (e) { R = { ok: false, motivo: "o cálculo falhou (" + (e && e.message ? e.message : e) + ")" }; }
      if (!R.ok) { Q.motivo = R.motivo; return false; }
      var meus = {}, nm = 0; arr(c.estado.instalacoes && c.estado.instalacoes.trechos).forEach(function (t) { meus[String(t.id)] = 1; });
      var saem = {}; U.K0(P.ops).forEach(function (x) { if (x.op === "apagar") saem[String(x.id)] = 1; }); R.mudancas.forEach(function (m) { if (meus[m.id] && !saem[m.id]) nm++; });
      P.ops = R.ops; P.semSubir = { modo: R.modo, mudancas: R.mudancas, custo: R.custo, elementos: R.elementos };
      P.pendencias = P.pendencias.filter(function (x) { return x.chave !== "bar.pressao_baixa"; }); P.pergunta = null;
      P.avisos.unshift({ texto: R.texto + (nm ? " " + nm + (nm === 1 ? " desses tubos já estava" : " desses tubos já estavam") + " no desenho." : "") + (R.custo ? " Custo: " + String(R.custo).split(" em SINAPI")[0] + (/sem preço/.test(R.custo) ? ", fora a base de concreto e o ponto de força" : "") + "." : ""), elementos: arr(R.elementos), acao: null, corrigido: true, topo: true });
      try { var rs = U._resumo(c, P.ops); ["tubos", "metros", "conexoes", "dns", "ids", "trechos"].forEach(function (k) { if (rs[k] != null && P.resumo[k] != null) P.resumo[k] = rs[k]; }); } catch (eR) {}
      /* as cores do comparar passam a ser as da rede com a solução */
      try { var PCo = dep("HidPressaoCores"), est = BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-pressao", ops: P.ops }])); if (PCo && P.pressaoMedida) { var M = PCo.mapa(R.resultado.sistemas.agua_fria, est, c.avaliarFam); P.pressaoMedida.pontos = M.pontos; P.pressaoMedida.cores = M.cores; P.pressaoMedida.contagem = M.contagem; P.pressaoMedida.sugestoes = []; } } catch (eC) {}
      return true;
    },
    K0: function (ops) { var K = dep("HidKit"); return K && K.achatar ? K.achatar(ops) : arr(ops); },
    /* os dois botões da pergunta. "subir" refaz a prévia com a caixa na altura nova; "nao" resolve na prévia que está na tela */
    responderCaixa: function (resp) {
      var P = U._plano, c = U._ctx(), Q = P && P.pergunta; if (!P || !P.ok || !Q || !c || U._tracando) return false;
      var r = (P.replano && P.replano.respostas) || { por: {}, perguntou: true };
      if (resp === "subir") {
        if (!Q.op) return false;
        r.caixa = "subir"; r.caixaSubiu = num0(r.caixaSubiu) * (r.caixaOp && String(r.caixaOp.id) === String(Q.op.id) ? 1 : 0) + num0(Q.subir); r.caixaOp = Q.op;
        U._previa(null); U.tracarAuto({ uids: U._planoUids || [], todos: true, criarFaltantes: true, doZero: !!P.doZero, titulo: P.titulo, comBarra: true, _respostas: r }); return true;
      }
      r.caixa = "nao"; if (P.replano) P.replano.respostas = r;
      status("Procurando uma solução sem subir a caixa d'água…");
      var ok = U._semSubir(P, c);
      /* a caixa com duas saídas (a da válvula à parte) não tem um tubo por onde toda a água passe: refaz com uma saída só e tenta de novo */
      if (!ok && !r.umaSaida && U.K0(P.ops).some(function (x) { return x.op === "instancia" && x.inst && Number(x.inst.Ad_saida2) > 0; })) {
        r.umaSaida = true; U._previa(null); U.tracarAuto({ uids: U._planoUids || [], todos: true, criarFaltantes: true, doZero: !!P.doZero, titulo: P.titulo, comBarra: true, _respostas: r }); return true;
      }
      U._previa(P.ops); U._cardMostrar(P);
      status(ok ? P.avisos[0].texto + " Enter aplica." : "Não achei solução sem subir a caixa: " + Q.motivo); return ok;
    },
    _planejarM: function (opcoes) {
      var c = (opcoes && opcoes._ctxBase) || U._ctx(), HMi = U._HMi(), BE = dep("BimEdit"), D = null, o = {}, k;
      if (c && HMi && BE) { try { D = HMi.desfeito(c.ops, c.estado, null); } catch (e) { D = null; } }
      if (!D || !D.pontos.length) return U._planejarZ(opcoes);
      for (k in (opcoes || {})) if (Object.prototype.hasOwnProperty.call(opcoes, k)) o[k] = opcoes[k];
      var ops2 = c.ops.concat([{ op: "lote", id: "previa-misturador", origem: "hidkit", ops: D.ops }]);
      o._ctxZero = { b: c.b, estado: BE.aplicar(ops2), ops: ops2, nOps: c.nOps, avaliarFam: c.avaliarFam }; o._mistFora = D;
      function fecha(P) {
        if (!P || !P.ok) return P;
        if (P.soAcerto) return U._planejarZ(opcoes);                       /* só acerto de cota: não há o que montar de novo; o plano vale sobre o modelo como está */
        P.ops = D.ops.concat(P.ops); if (P.fora) P.fora = U._mudaFora(c, P.ops, arr(P.escopo && P.escopo.aparelhos)); return P;
      }
      var P = U._planejarZ(o);
      if (P && P.passos) { var fim = P.concluir; P.concluir = function () { return fecha(fim()); }; return P; }
      return fecha(P);
    },
    /* no fim do plano: o misturador em todo ponto que recebe as duas águas e a curva de transposição onde dois tubos de água se topam. → as ops novas (as recusas viram pendência) */
    _misturar: function (c, ops, esc0, fora, avisos, pendencias) {
      var HMi = U._HMi(), BE = dep("BimEdit"), K = dep("HidKit"), novas = [], ids = {}, H, r, x; if (!HMi || !BE) return novas;
      function ctx() { var todas = c.ops.concat([{ op: "lote", id: "previa-mist", origem: "hidkit", ops: ops.concat(novas) }]); return { estado: BE.aplicar(todas), avaliarFam: c.avaliarFam, ops: todas }; }
      H = arr(esc0.aparelhos).map(String).concat(fora ? fora.pontos : []);
      r = HMi.montarTodos(ctx(), { escopo: H, preferidos: fora && fora.preferidos }); novas = novas.concat(r.ops);
      if (r.montados.length) avisos.push({ texto: "Misturador: " + r.montados.length + " ponto(s) com água fria e água quente (" + r.montados.map(function (m) { return m.famInst; }).join(", ") + "): água quente à esquerda, fria à direita e um tubo só de água misturada até o ponto" + (r.curvas ? ", com " + r.curvas + " curva(s) de transposição" : "") + ".", elementos: r.montados.map(function (m) { return m.id; }) });
      arr(r.avisos).forEach(function (a) { avisos.push({ texto: a.texto, elementos: arr(a.elementos) }); });
      arr(r.recusas).forEach(function (q) { pendencias.push({ chave: "ta.misturador", texto: "Misturador de " + q.famInst + " não montado: " + q.motivo, elementos: [q.famInst] }); });
      /* o ponto que tinha misturador e ficou sem (o ramal dele foi mexido à mão e está fora deste Traçar) é dito: a peça não some calada */
      if (fora) { var ja = {}, e2 = ctx().estado; r.montados.forEach(function (m) { ja[m.famInst] = 1; }); arr(r.recusas).forEach(function (q) { ja[q.famInst] = 1; });
        fora.pontos.forEach(function (p) { if (ja[p] || !arr(e2.familias).some(function (f) { return String(f.id) === p; })) return; pendencias.push({ chave: "ta.misturador", texto: "O misturador de " + p + " saiu: a água fria ou a quente não chega mais nele. Trace o cômodo dele de novo.", elementos: [p] }); }); }
      K.achatar(ops.concat(novas)).forEach(function (o) { if (o && o.op === "trecho" && o.id != null && (o.sistema === "agua_fria" || o.sistema === "agua_quente")) ids[String(o.id)] = 1; });
      x = HMi.cruzarTodos(ctx(), { escopo: Object.keys(ids) }); novas = novas.concat(x.ops);
      arr(x.textos).forEach(function (t) { avisos.push({ texto: "Transposição: " + t + ".", elementos: [] }); });
      arr(x.recusas).forEach(function (q) { pendencias.push({ chave: "ta.transposicao", texto: "Os tubos " + q.a + " e " + q.b + " se topam e não coube a transposição: " + q.motivo, elementos: [q.a, q.b] }); });
      return novas;
    },
    _planejarZ: function (opcoes) {
      if (!opcoes || !opcoes.doZero) return U._planejar0(opcoes);
      var c = opcoes._ctxZero || opcoes._ctxBase || U._ctx(), HL = dep("HidLimpar"), BE = dep("BimEdit"), K = dep("HidKit"), o = {}, k; if (!c || !HL || !BE || !K) return U._planejar0(opcoes);
      for (k in opcoes) if (Object.prototype.hasOwnProperty.call(opcoes, k)) o[k] = opcoes[k]; o.refazerEditados = true;
      var uids = opcoes.uids != null ? opcoes.uids : U._sel(c), e = U.escopo(c, uids), amb = null;
      if (!e.erro && e.tipo !== "todos") {
        /* aparelho escolhido: do zero vale para o cômodo inteiro dele — limpar o cômodo e religar só um aparelho deixaria os outros sem tubo */
        amb = {}; e.ambientes.forEach(function (id) { amb[id] = 1; });
        var semAmb = false; e.aparelhos.forEach(function (id) { var f = arr(c.estado.familias).filter(function (x) { return String(x.id) === id; })[0], a = f && K._int.ambienteDe(c.estado, f); if (a) amb[String(a.id)] = 1; else semAmb = true; });
        amb = Object.keys(amb);
        if (semAmb || !amb.length) {
          var Ps = U._planejar0(o); if (Ps && Ps.ok) Ps.avisos.unshift({ texto: "Refazer do zero vale por ambiente: este aparelho está fora de um. Saiu só o traçado do próprio cômodo; desenhe o ambiente ou trace o projeto todo.", elementos: [] });
          return Ps;
        }
        o.uids = amb.map(function (id) { return "edit:" + id; });
      }
      var Z = HL.limpar({ estado: c.estado, ops: c.ops, avaliarFam: c.avaliarFam, ambientes: amb || [] });
      if (!Z.vazio) {
        var ops2 = c.ops.concat([{ op: "lote", id: "previa-zero", origem: "hidkit", ops: Z.ops }]);
        o._ctxZero = { b: c.b, estado: BE.aplicar(ops2), ops: ops2, nOps: c.nOps, avaliarFam: c.avaliarFam };
      }
      function fecha(P) { if (P && P.ok) { P.ops = Z.ops.concat(P.ops); P.zero = Z.resumo; } return P; }
      var P = U._planejar0(o);
      if (P && P.passos) { var fim = P.concluir; P.concluir = function () { return fecha(fim()); }; return P; }
      return fecha(P);
    },
    CHAVE_ZERO: "orcapro_hid_tracar_do_zero", ID_ZERO: "tracar-zero",
    tracarDoZero: function () { try { return !!global.localStorage && global.localStorage.getItem(U.CHAVE_ZERO) === "1"; } catch (e) { return false; } },
    ligarDoZero: function (v) {
      v = !!v; try { global.localStorage.setItem(U.CHAVE_ZERO, v ? "1" : "0"); } catch (e) {}
      try { if (global.BimRibbon && global.BimRibbon.setAtivo) global.BimRibbon.setAtivo(U.ID_ZERO, v); } catch (e2) {}
      status(v ? "Refazer do zero ligado: o próximo Traçar tira os tubos que existem e calcula tudo de novo. Louças e metais ficam." : "Refazer do zero desligado: o Traçar aproveita o que já existe.");
      return v;
    },
    _planejar0: function (opcoes) {
      opcoes = opcoes || {};
      var K = dep("HidKit"), A = dep("HidAmbiente"), BE = dep("BimEdit"), BIi = dep("BimInst"), c = opcoes._ctxZero || opcoes._ctxBase || U._ctx();
      if (!K || !A || !BE || !BIi || !c) return { ok: false, erro: "Os motores do projeto inteligente não carregaram (HidKit, HidAmbiente, BimEdit)." };
      var uids = opcoes.uids != null ? opcoes.uids : U._sel(c);
      var esc0 = U.escopo(c, uids), pisc = U._piscinas(c, uids);
      /* PISCINA NO MESMO CLIQUE (frente C, 19/10/2026 — pedido do Rogério: "a piscina também tem que gerar o projeto num
         clique"): a piscina do modelo (a op hidPiscina, ou o volume "Piscina" ainda não reconhecido) entra no plano. Só com
         piscina, o "Nenhum aparelho sanitário" não barra mais: o plano é o da piscina */
      if (esc0.erro && !pisc.length) return { ok: false, erro: esc0.erro, escopo: esc0 };
      if (esc0.erro) esc0 = { tipo: "piscina", aparelhos: [], ambientes: [], erro: null };
      var est = c.estado, porId = {}; arr(est.familias).forEach(function (f) { porId[String(f.id)] = f; });
      var par = U.parametros(); if (opcoes.opcaoRota != null) par.opcaoRota = opcoes.opcaoRota;
      if (opcoes._tentativa) { var parT0 = {}; Object.keys(par).forEach(function (k) { parT0[k] = par[k]; }); Object.keys(opcoes._tentativa).forEach(function (k) { parT0[k] = opcoes._tentativa[k]; }); par = parT0; }   /* cópia: a tentativa não muda os parâmetros do painel */
      /* MODO RÁPIDO (16/11/2026, pedido do Rogério: Traçar em até 5 s — "o usuário posiciona, o sistema só interliga"): com caixa sifonada/ralo/caixa de inspeção/de gordura POSTOS PELO USUÁRIO
         no modelo, o traçado só interliga: a 1ª estratégia que fecha (as outras o Tab calcula sob demanda), grade da busca de 10 cm, ventilação com poucos candidatos. opcoes.rapido força (true/false) */
      var rapido = opcoes.rapido != null ? !!opcoes.rapido : U._temDestinosUsuario(c);
      if (rapido) { par.rapido = true; par.maxEstados = 60000; }
      var avisos = [], pendencias = [], ops = [];
      /* FRENTE H8 (21/10/2026): o BARRILETE anterior (js/hidbarrilete.js) sai no começo do lote — os ambientes e o aquecedor são
         traçados sem ele (a coluna dele não vira "coluna de água fria" do ambiente) e no fim (e3) ele é refeito: Traçar de novo = o mesmo */
      var HBR = dep("HidBarrilete"); if (!HBR && typeof require === "function") { try { HBR = require("./hidbarrilete.js"); } catch (eRb) { HBR = null; } }   /* Node (testes): o motor pelo require */
      var LA = U._anteriores(c, esc0.aparelhos, opcoes);
      ["manter", "conta", "naRede", "esperas", "restaura", "ventMantida", "inteiro", "porComodo", "vizinhos"].forEach(function (k) { LA[k] = LA[k] || {}; }); LA.travas = arr(LA.travas); LA.apsVizinhos = arr(LA.apsVizinhos); LA.foraDaRede = arr(LA.foraDaRede);   /* quem troca o _anteriores (os testes do "sem apagar") não precisa conhecer os campos novos */
      if (HBR && !LA.inteiro.bar) HBR.anteriores(K.achatar(c.ops)).forEach(function (idB) { ops.push({ op: "apagar", id: idB }); });
      /* ⚠ o TVP anterior (js/hidventprimario.js) também sai no COMEÇO: se ficasse, os cômodos e a rede eram traçados desviando dele e o
         Traçar de novo mudava a rede (test-hid-ta-refazer [9]: 112 → 113 tubos). O lugar dele vai como PREFERIDO para a proposta do fim:
         valendo ainda, o TVP volta no mesmo lugar e com o mesmo id (revisão 21/12, item C) */
      var vpAnteriores = arr(est.instalacoes && est.instalacoes.trechos).filter(function (t) { return t && (t.ventPrimario || /^vprim-/.test(String(t.id))); });
      vpAnteriores = vpAnteriores.filter(function (t) { return !LA.manter[String(t.id)]; });   /* o ventilador primário que a pessoa ajustou fica */
      vpAnteriores.forEach(function (t) { ops.push({ op: "apagar", id: t.id }); arr(est.instalacoes.pecas).forEach(function (p) { if (String(p.id) === String(t.id) + "-terminal") ops.push({ op: "apagar", id: p.id }); }); });
      /* o aparelho fora de um ambiente (o modelo TEM ambientes): liga pelos vizinhos à vista, mas avisa */
      if (arr(est.ambientes).some(function (a) { return a && a.calc && arr(a.calc.contorno).length >= 3; }))   // hid:ok polígono tem 3+ vértices
        esc0.aparelhos.forEach(function (id) { var f = porId[id]; if (f && !K._int.ambienteDe(est, f)) avisos.push({ texto: "O " + U._nomeAp(f) + " está fora de um ambiente: liguei com os aparelhos vizinhos à vista. Desenhe o ambiente (Arquitetura › Ambiente) para garantir o cômodo.", elementos: [id] }); });
      /* o aparelho posto DUAS vezes no mesmo lugar (o print do Rogério, 18/10/2026: duas bacias sobrepostas) — sai do traçado e o
         cartão oferece "Remover a duplicada"; sem isto o tubo da bacia que fica atravessava a cópia e o ambiente saía SEM traçado */
      var dups = A.duplicados ? A.duplicados(U._aparelhosDe(c)) : [], dupDe = {};
      dups.forEach(function (d) { dupDe[d.id] = d; });
      if (dups.length) esc0.aparelhos = esc0.aparelhos.filter(function (id) { return !dupDe[id]; });
      dups.forEach(function (d) { avisos.push({ texto: "Aparelho duplicado: o " + U._nomeAp(porId[d.id]) + " está em cima do " + d.de + " (posto duas vezes). Ficou fora do traçado.", elementos: [d.id, d.de], acao: { tipo: "remover", id: d.id, texto: "Remover a duplicada (" + d.id + ")" } }); });
      /* (a0) REFAZER = SUBSTITUIR (N23, 26/10/2026 — print do Rogério: "Traçar de novo não apaga o anterior"): o que o Traçar/o kit
         gerou antes para os cômodos do escopo sai no COMEÇO do lote, antes de traçar — também quando o id do cômodo mudou (o ambiente
         do BIM desenhado depois do 1º Traçar, a bacia apagada e posta de novo), que era o que deixava o traçado velho inteiro no
         modelo. O que o usuário desenhou à mão (sem marca de kit/ambiente) fica; se o traçado novo bate nele, a prévia avisa. */
      LA.ops.forEach(function (o) { ops.push(o); });
      LA.avisos.forEach(function (a) { avisos.push(a); });
      if (Object.keys(LA.manter).length) par.manter = LA.manter;
      if (Object.keys(LA.ventMantida).length) par.ventMantida = LA.ventMantida;
      LA.travas.forEach(function (t) { U._avisoTrava(t, avisos, pendencias); });
      Object.keys(LA.inteiro).forEach(function (k) {
        avisos.push({ texto: "Mantive " + { rede: "a rede externa de esgoto", bar: "o barrilete", aq: "a água quente" }[k] + ", que você ajustou à mão (" + LA.inteiro[k].slice(0, 4).join(", ") + (LA.inteiro[k].length > 4 ? " e mais " + (LA.inteiro[k].length - 4) : "") + ").", elementos: LA.inteiro[k].slice(), acao: U._acaoRefazer() });   // hid:ok até 4 tubos citados no aviso
      });
      /* (a00) O ESGOTO QUE O USUÁRIO JÁ LIGOU fica (js/hidjaligado.js, 22/12/2026 — o roteiro do defeito está lá): o aparelho pronto não ganha outra
         descida nem rota nova, e a caixa em que ele chega não troca de peça. O ramal que parou na cota errada em cima da boca da caixa, ou que
         sobe em vez de descer, tem só a COTA acertada — o caminho em planta é o que a pessoa desenhou — e o cartão diz quais foram. */
      var JL = U._jaLigado(c, est, LA), pronto = {}, aguaPronta = {}, opsAcerto = [];
      if (JL) {
        var acertos = [];
        /* ⚠ SÓ O CÔMODO PEDIDO (2ª revisão, 22/12/2026): com o banheiro 1 escolhido, o acerto de cota mexia no ramal do banheiro 2 e o tubo ruim de lá deixava o 1 INCOMPLETO.
           O aparelho vale pelo id; o ralo e a caixa (que não estão na lista de aparelhos) valem pelo cômodo deles. */
        var salas = {}, doEsc = function (id) {
          if (esc0.tipo === "todos" || esc0.aparelhos.indexOf(String(id)) >= 0) return true;
          var pc = porId[id] || arr(est.instalacoes && est.instalacoes.pecas).filter(function (k) { return String(k.id) === String(id); })[0], am = pc && K._int.ambienteDe(est, pc);
          return am ? !!salas[String(am.id)] : !porId[id] || /ralo|sifonad/.test(String(porId[id].famId));   /* sem ambiente desenhado: o ralo e a caixa não se escondem; o aparelho não escolhido fica fora */
        };
        esc0.aparelhos.forEach(function (id) { var am = porId[id] && K._int.ambienteDe(est, porId[id]); if (am) salas[String(am.id)] = 1; });
        JL.quase.forEach(function (q) {
          if (!doEsc(q.aparelho)) return;
          var oq = JL.corrigir(q);
          if (oq.length) { oq.forEach(function (o) { opsAcerto.push(o); }); acertos.push(q); return; }
          pendencias.push({ chave: "ligado.cota", texto: "O ramal de esgoto de " + q.aparelho + " (" + q.cadeia.map(function (x) { return x.t.id; }).join(", ") + ") " + (q.ligado ? "tem trecho subindo no sentido da água" : "não encosta na boca da caixa " + q.caixa) + " e não consegui acertar a cota sozinho: outro ramal entra nele ou a boca está mais alta. Ajuste a cota da ponta e trace de novo.", elementos: q.cadeia.map(function (x) { return String(x.t.id); }) });
        });
        if (acertos.length) {
          /* ⚠ o acerto vira parte do modelo DE PARTIDA do plano (e vai na frente do lote no fim): junto com os tubos novos, o ajuste de encaixe
             fundia o toco do usuário com o vizinho e deixava o toco velho por baixo do tubo esticado */
          var cA = {}; Object.keys(c).forEach(function (k) { cA[k] = c[k]; });
          cA.ops = c.ops.concat([{ op: "lote", id: "acerto-cota", ops: opsAcerto }]); cA.estado = BE.aplicar(cA.ops);
          c = cA; est = c.estado; JL = U._jaLigado(c, est, LA);
          avisos.push({ texto: "Acertei a cota do esgoto que você desenhou: " + acertos.map(function (q) { return q.aparelho + (q.ligado ? " (havia trecho subindo no sentido da água)" : " (a ponta parava a " + Math.round(Math.abs(q.falta) * 100) + " cm da boca da caixa " + q.caixa + ")"); }).join("; ") + ". O caminho em planta é o seu.", elementos: [].concat.apply([], acertos.map(function (q) { return q.cadeia.map(function (x) { return String(x.t.id); }); })) });   // hid:ok m → cm no texto
        }
        esc0.aparelhos.forEach(function (id) { if (JL.aparelhos[id]) pronto[id] = 1; });
        Object.keys(JL.sobe || {}).forEach(function (id) { var aps = JL.sobe[id].filter(function (x) { return JL.aparelhos[x]; }); if (!(aps.length ? aps : JL.sobe[id]).some(doEsc)) return; pendencias.push({ chave: "ligado.cota", texto: "O tubo de esgoto " + id + ", que você desenhou, sobe no sentido da água. Ele recebe mais de um aparelho, por isso não mexi na cota: baixe a ponta de saída e trace de novo.", elementos: [id] }); });
        /* a água da pia, do tanque e da máquina chega na torneira do kit: pronta ela, pronto o aparelho */
        var tnDe = {}; K.achatar(c.ops).forEach(function (o) { if (o && o.op === "familia" && o.kit != null && o.kitParte === "torneira") tnDe[String(o.kit)] = String(o.id); });
        esc0.aparelhos.forEach(function (id) { if (JL.agua && (JL.agua[id] || JL.agua[tnDe[id]])) aguaPronta[id] = 1; });
        par.esgotoLigado = JL;
        par.ralosLigados = JL.pecas;
        if (Object.keys(JL.agua || {}).length) par.aguaLigada = JL.agua;
        /* os nós do ramal de água que ficou (o ajustado à mão e o que está ligado nele): o ponto que ficou sem água deriva daí */
        var comReg = arr(est.instalacoes && est.instalacoes.acessorios).some(function (a) { return LA.manter[String(a.id)]; }), nosM = {}, grauM = {}, ramM = {}, ambDe = {};
        K.achatar(c.ops).forEach(function (o) { if (!o || o.id == null || o.op === "apagar") return; if (o.amb != null) ambDe[String(o.id)] = String(o.amb); if (o.op === "acessorio" && o.novoId != null) ambDe[String(o.novoId)] = ambDe[String(o.trecho)] || (o.amb != null ? String(o.amb) : null); });
        /* só do PRÓPRIO cômodo (o vizinho não vira ramal do outro) e só os nós do RAMAL (a cota do tubo deitado mais comprido): o pé de uma descida não é lugar de derivar. E nunca o nó que já tem três tubos (viraria cruzeta) */
        var agM = arr(est.instalacoes && est.instalacoes.trechos).filter(function (t) { return LA.manter[String(t.id)] && ambDe[String(t.id)] && (JL.aguaTubos || {})[String(t.id)]; });
        var chN = function (p) { return [p.x, p.y, p.z].map(function (v) { return Math.round(v * 200); }).join("|"); };   // hid:ok nó a 5 mm (1/200 m)
        agM.forEach(function (t) { grauM[chN(t.p1)] = (grauM[chN(t.p1)] || 0) + 1; grauM[chN(t.p2)] = (grauM[chN(t.p2)] || 0) + 1; var L = Math.abs(t.p1.x - t.p2.x) + Math.abs(t.p1.z - t.p2.z); var am = ambDe[String(t.id)]; if (Math.abs(t.p1.y - t.p2.y) < 0.005 && (!ramM[am] || L > ramM[am].L)) ramM[am] = { L: L, y: t.p1.y }; });   // hid:ok 5 mm: tubo deitado
        agM.forEach(function (t) { [t.p1, t.p2].forEach(function (p) { var am = ambDe[String(t.id)], rM = ramM[am]; if (rM && Math.abs(p.y - rM.y) < 0.005 && grauM[chN(p)] < 3) nosM[chN(p)] = { id: String(t.id), amb: am, x: p.x, y: p.y, z: p.z, dn: t.dn, registro: comReg }; }); });   // hid:ok 5 mm: a cota do ramal
        if (Object.keys(nosM).length) par.aguaNos = Object.keys(nosM).map(function (k) { return nosM[k]; });
        /* o aviso do que a pessoa desenhou do zero; o cômodo com ajuste já tem o aviso dele (_avisoTrava) */
        var doAj = {}; LA.travas.forEach(function (t) { t.sistemas.forEach(function (s) { doAj[t.amb + "|" + s.sistema] = 1; }); });
        [["esgoto", "Esgoto", pronto], ["agua_fria", "Água fria", aguaPronta]].forEach(function (x) {
          var l = Object.keys(x[2]).filter(function (id) { return !LA.travas.some(function (t) { return doAj[t.amb + "|" + x[0]] && t.aparelhos.indexOf(id) >= 0; }); });
          if (l.length) avisos.push({ texto: x[1] + " que você já desenhou e ligou: " + l.join(", ") + ". Mantive como está e tracei só o que faltava.", elementos: l });
        });
      }
      /* (a) os kits que faltam + o kit do aparelho que MUDOU (moveu/girou com o lançamento automático desligado) e o do aparelho que
         saiu (o kit órfão da bacia trocada) — antes só "faltam": o kit velho ficava na posição antiga com a ponta solta */
      var ks = K.kitsDoModelo(c.ops), semKit = esc0.aparelhos.filter(function (id) { return !(ks[id] && ks[id].vivos.length); });
      var acoes = K.reconciliar({ estado: est, avaliarFam: c.avaliarFam, ops: c.ops, novos: semKit, vizinhos: U._vizinhos(est), parametros: par }).filter(function (a) {
        if (a.acao === "gerar") return semKit.indexOf(a.famInst) >= 0;
        if (a.acao === "atualizar" && esc0.aparelhos.indexOf(a.famInst) < 0) return false;
        if (a.acao === "remover" && !(esc0.tipo === "todos" || LA.aparelhosVelhos[a.famInst])) return false;
        if (a.manual && !U._confirmarManual(opcoes, "kit:" + a.famInst, "O kit hidráulico de " + a.famInst + " foi editado à mão e " + String(a.motivo).replace(/^o aparelho \S+ /, "o aparelho ") + ".\n\nRefazer o kit (a edição manual é substituída)?")) { avisos.push({ texto: "Kit de " + a.famInst + ": mantive a edição à mão (o aparelho mudou e o kit ficou como estava).", elementos: [a.famInst] }); return false; }
        return true;
      });
      var kits = [], reaproveitadas = [];
      acoes.forEach(function (a) {
        var pulou = {};
        a.ops.forEach(function (o) { if (o.op === "apagar" && LA.ids[String(o.id)]) return; if (pronto[a.famInst] && o.op !== "apagar" && o.sistema === "esgoto") return;
          if (aguaPronta[a.famInst] && o.op !== "apagar" && (o.sistema === "agua_fria" || (o.trecho != null && pulou[String(o.trecho)]))) { if (o.id != null) pulou[String(o.id)] = 1; if (o.novoId != null) pulou[String(o.novoId)] = 1; return; }   /* e o registro do tubo que não entrou */
          ops.push(o); });   /* a espera do kit já saiu no (a0) */
        if (a.acao !== "remover") kits.push({ famInst: a.famInst, acao: a.acao, kit: a.kit || null });
        if (a.kit && a.kit.raloExistente) reaproveitadas.push({ id: a.kit.raloExistente, papel: "ralo do box de " + a.famInst });
        arr(a.kit && a.kit.pendencias).forEach(function (p) { pendencias.push({ texto: p.motivo || p.texto, elementos: [a.famInst] }); });
      });
      (K.desatualizados ? K.desatualizados(c.ops) : []).forEach(function (d) { avisos.push({ texto: d.texto, elementos: [d.famInst] }); });
      semKit.forEach(function (id) { if (!acoes.some(function (a) { return a.famInst === id; })) avisos.push({ texto: "O " + U._nomeAp(porId[id]) + " ficou sem kit (sem ponto de ligação reconhecido na família).", elementos: [id] }); });
      /* (b)(c) cada cômodo uma vez, na ordem dos aparelhos */
      var todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]), est2 = BE.aplicar(todos), feitos = {}, ambs = [], nOp = 1, iOp = 0;
      /* (b0) A REDE EXTERNA pelo padrão (docs/hidro/PADRAO-IMPLANTACAO-ESGOTO.md — correção do Rogério, 18/10/2026: "caixas de
         passagem, de inspeção, tudo é feito do lado de fora"): sem linha da rede e sem caixa de inspeção do usuário, o eixo do
         coletor sai pelo recuo, paralelo às paredes externas, até a frente — e a rede liga caixa a caixa (js/hidrede.js) */
      /* REFAZER = SUBSTITUIR vale também para a LINHA que o próprio Traçar propôs (id "rede-auto…"; a que o projetista desenha leva "redeN"): ficava no modelo e o
         2º Traçar herdava o lado da rua errado do 1º (prova no projeto real copiado, 17/11/2026: coletor pelo fundo da casa). Sai e é proposta de novo; a do usuário nunca sai. */
      /* só a linha AINDA IGUAL à última proposta (autoSig = assinatura dos pontos): editada → virou do usuário e fica. Linha de arquivo anterior a esta versão (sem autoSig) vale como automática: era sempre
         a que o Traçar gravava com o id "rede-auto" */
      var HIs = dep("HidImplantacao"), rTkeep = null;
      /* ⚠ só quem ainda PRECISA de esgoto puxa a rede externa: com tudo ligado à caixa de inspeção do usuário, a linha proposta punha uma 2ª caixa (CI-01)
         do outro lado da casa sem tubo nenhum chegando nela */
      var pedemRede = esc0.aparelhos.filter(function (id) {
        if (pronto[id]) return !!LA.naRede[id]; if (!JL || !Object.keys(JL.pecas).length) return true;
        var f = porId[id]; if (!f) return true;
        if (arr(K._int.conectores(c.avaliarFam, f)).some(function (k) { return k.sistema === "esgoto"; })) return true;
        var kA = acoes.filter(function (a) { return a.famInst === id && a.kit; })[0]; return !(kA && kA.kit.raloExistente && JL.pecas[String(kA.kit.raloExistente)]);
      });
      /* refaz só parte da casa: a linha da rede fica no lugar, com as caixas dos outros. O cômodo NOVO (que ela ainda não atende) pede linha: a proposta sai com os aparelhos
         de todos, senão ela passava só na frente do novo e deixava os outros de fora */
      var temVizinho = Object.keys(LA.vizinhos).length > 0;
      if (temVizinho && pedemRede.some(function (id) { return LA.foraDaRede.indexOf(id) >= 0; })) { temVizinho = false; LA.apsVizinhos.forEach(function (id) { if (porId[id] && pedemRede.indexOf(id) < 0) pedemRede.push(id); }); }
      var apagarLinhaAuto = {}, linhasAuto = arr(est2.hidRedes).filter(function (r) { return /^rede-auto/.test(String(r.id)) && (r.autoSig == null || (HIs && HIs.assinaturaLinha && r.autoSig === HIs.assinaturaLinha(r.pontos))); });
      var todasAuto = linhasAuto.length === arr(est2.hidRedes).length;
      if (temVizinho) { /* a linha fica */ }
      else if (!pedemRede.length && linhasAuto.length && todasAuto && !LA.inteiro.rede && !(opcoes && opcoes.manterLinhaAuto)) {
        linhasAuto.forEach(function (r) { ops.push({ op: "apagar", id: r.id }); }); todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]); est2 = BE.aplicar(todos);
      } else if (linhasAuto.length && todasAuto && esc0.aparelhos.length && !LA.inteiro.rede && !(opcoes && opcoes.manterLinhaAuto)) {
        var nOpsAntes = ops.length;
        linhasAuto.forEach(function (r) { var oAp = { op: "apagar", id: r.id }; ops.push(oAp); apagarLinhaAuto[String(r.id)] = oAp; });
        todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]); est2 = BE.aplicar(todos);
        var HIt = dep("HidImplantacao"), rT = HIt && HIt.redeProposta ? HIt.redeProposta(est2, pedemRede.map(function (id) { return porId[id]; }).filter(Boolean), { raio: ((BIi.PECAS || {}).caixa_inspecao || {}).r || 0, parametros: par, baldrame: U.modoBaldrame, avaliarFam: c.avaliarFam }) : null;
        if (rT && rT.op) rTkeep = rT;   /* a mesma proposta serve ao (b0) logo abaixo (o estado é o mesmo): não recalcula */
        if (!(rT && rT.op)) { ops.length = nOpsAntes; todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]); est2 = BE.aplicar(todos); }   /* não propõe outra: a linha velha fica (nunca deixa o projeto sem rede) */
      }
      var HIm = dep("HidImplantacao"), rAuto = rTkeep ? rTkeep : HIm && HIm.redeProposta && pedemRede.length && !temVizinho ? HIm.redeProposta(est2, pedemRede.map(function (id) { return porId[id]; }).filter(Boolean), { raio: ((BIi.PECAS || {}).caixa_inspecao || {}).r || 0, parametros: par, baldrame: U.modoBaldrame, avaliarFam: c.avaliarFam }) : null;
      if (rAuto && rAuto.op) {
        /* a linha nova de mesmo id REDEFINE a velha (js/biminstrede.js): o "apagar" que pus antes sai — o Traçar tira o "apagar" repetido do mesmo id, e o que ficaria era o PRIMEIRO, antes da linha nova */
        if (apagarLinhaAuto[String(rAuto.op.id)]) { var iAp = ops.indexOf(apagarLinhaAuto[String(rAuto.op.id)]); if (iAp >= 0) ops.splice(iAp, 1); }
        ops.push(rAuto.op); todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]); est2 = BE.aplicar(todos);
        avisos.push({ texto: (rAuto.op.lateral ? "Rede proposta pela passagem lateral: " + rAuto.motivo + ". Cada ambiente liga numa caixa de inspeção sobre a linha e a rede segue caixa a caixa até a saída na rua."
          : "Rede externa proposta: " + rAuto.motivo + ". As caixas de inspeção ficam na área externa e a rede liga caixa a caixa até a saída."), elementos: [rAuto.op.id] });
        arr(rAuto.linha && rAuto.linha.pendencias).forEach(function (p) { pendencias.push({ texto: p.motivo, elementos: [rAuto.op.id] }); });
      } else if (rAuto && rAuto.linha && rAuto.linha.semRecuo) arr(rAuto.linha.pendencias).forEach(function (p) { pendencias.push({ chave: p.chave, texto: p.motivo, elementos: [], acao: "rede" }); });   /* B2: o lote sem recuo — o motivo vai ao cartão */
      /* ⚠ TRAÇAR EM PASSOS (16/12/2026, o Rogério: "tem que mostrar a porcentagem, senão o cliente acha que travou"): o laço dos aparelhos virou
         passoSeed e o fechamento virou concluir(). O planejar() de sempre roda tudo de uma vez; com opcoes._passos devolve os passos e o
         planejarPassos chama UM aparelho por vez, devolvendo a tela entre eles. Cada passo usa o est2/todos deixados pelo anterior (a ordem
         é a mesma do laço), então o resultado é o MESMO do planejar de uma vez (tools/test-hid-ta-passos.js). */
      /* ⚠ O CÔMODO DESVIA DO VIZINHO NA HORA (27/12/2026, casa com a pia e o tanque um de cada lado da mesma parede): o ramal do tanque atravessava a descida da pia e só a conferência do
         fim acusava; aí o plano INTEIRO era refeito, quando dava tempo. Aqui só este cômodo é refeito, com os tubos cruzados como volume proibido (parâmetro desviarTubos, o mesmo das
         tentativas). Fica o refeito se cruza menos tubos e não ganha pendência; senão, o de antes. */
      function choquesDe(R) {
        var HCf = dep("HidConflito"); if (!HCf && typeof require === "function") { try { HCf = require("./hidconflito.js"); } catch (eHc) { HCf = null; } }   /* Node (testes): o motor pelo require */
        if (!HCf || !HCf.entreTubos || !R || !R.ok || !arr(R.ops).length) return [];
        var meus = {}; (function ach(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") ach(o.ops); else if (o.op === "trecho") meus[String(o.id)] = 1; }); })(R.ops);
        var L = null; try { L = HCf.entreTubos(BE.aplicar(todos.concat([{ op: "lote", id: "previa-desvio", ops: R.ops }])), { novos: meus, avaliarFam: c.avaliarFam }); } catch (eCd) { L = null; }
        return arr(L).filter(function (x) { return !(meus[String(x.a.id)] && meus[String(x.b.id)]); }).map(function (x) { return String(meus[String(x.a.id)] ? x.b.id : x.a.id); });
      }
      function desviarDosVizinhos(R, seed) {
        var ch = choquesDe(R); if (!ch.length) return R;
        /* duas saídas, a mais barata fica: passar POR BAIXO (o ramal do piso desce mais 10 cm, sem peça a mais) ou CONTORNAR (os tubos cruzados viram volume proibido).
           ⚠ Só o contorno dava 26 tubos onde bastavam 18: a nota conta cruzamento, pendência e número de tubos. */
        var nT = function (X) { return arr(X.ops).filter(function (o) { return o && o.op === "trecho"; }).length; }, nPend0 = arr(R.pendencias).length, melhor = R, nCh = ch.length, nota = ch.length * 10 + nT(R);   // hid:ok pesos da escolha
        var esg = {}; arr(est2.instalacoes && est2.instalacoes.trechos).forEach(function (t) { if (t.sistema === "esgoto") esg[String(t.id)] = 1; });
        var tent = [{ desviarTubos: arr(par.desviarTubos).concat(ch) }];
        if (ch.some(function (id) { return esg[id]; })) tent = [0.1, 0.15, 0.2].map(function (h) { return { cobrimento: num0(par.cobrimento || 0.02) + h }; }).concat(tent);   // hid:ok 2 cm do roteador + 10 cm (dois tubos de esgoto e a folga); com a tomada já funda, 10 cm não mudavam nada: 15 e 20 cm
        tent.forEach(function (T) {
          if (!nCh) return;
          var pD = {}; Object.keys(par).forEach(function (k) { pD[k] = par[k]; }); Object.keys(T).forEach(function (k) { pD[k] = T[k]; });
          var R2 = null; try { R2 = A.ligar({ estado: est2, avaliarFam: c.avaliarFam, ops: todos, famInst: seed, parametros: pD }); } catch (eDv) { R2 = null; }
          if (!R2 || !R2.ok || arr(R2.pendencias).length > nPend0) return;
          var n2 = choquesDe(R2).length, nota2 = n2 * 10 + nT(R2); if (n2 >= ch.length || nota2 >= nota) return;   // hid:ok os mesmos pesos
          melhor = R2; nCh = n2; nota = nota2;
        });
        return melhor;
      }
      /* ⚠ A ÁGUA ENCOSTADA NA DESCIDA DA MÁQUINA (28/12/2026, área de serviço com aquecedor): a descida vem com o kit e a busca do ramal só conhece os tubos dela; a água passava a 1 cm.
         Não é cruzamento (o de cima não pega), mas ali não cabe a abraçadeira. Refaz uma vez com a descida como volume proibido; fica se afasta, sem pendência nova e sem monte de joelho */
      function coladosDe(R) {
        var HRc = dep("HidRota"); if (!HRc && typeof require === "function") { try { HRc = require("./hidrota.js"); } catch (eHr) { HRc = null; } }
        var ag = [], out = {}; if (!HRc || !HRc._int || !R || !R.ok) return [];
        (function ach(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") ach(o.ops); else if (o.op === "trecho" && o.p1 && o.p2 && /^agua/.test(String(o.sistema))) ag.push(o); }); })(R.ops);
        var prox = {}; ag.forEach(function (o) { prox[String(o.id)] = 1; });
        arr(est2.instalacoes && est2.instalacoes.trechos).forEach(function (t) {
          if (!t || !t.p1 || !t.p2 || t.sistema !== "esgoto" || prox[String(t.id)] || String(t.id).indexOf(String(R.ambiente && R.ambiente.id) + "-") === 0) return;
          if (ag.some(function (o) { return HRc._int.segSeg3(o.p1, o.p2, t.p1, t.p2) - num0(o.dn) / 2000 - num0(t.dn) / 2000 < 0.03 - 1e-6; })) out[String(t.id)] = 1;   // hid:ok DN em mm para raio em m; 3 cm: o mínimo de montagem do auditor
        });
        return Object.keys(out);
      }
      function afastarDaDescida(R, seed) {
        var ch = coladosDe(R); if (!ch.length) return R;
        var nT = function (X) { return arr(X.ops).filter(function (o) { return o && o.op === "trecho"; }).length; }, pD = {}; Object.keys(par).forEach(function (k) { pD[k] = par[k]; }); pD.desviarTubos = arr(par.desviarTubos).concat(ch);
        var R2 = null; try { R2 = A.ligar({ estado: est2, avaliarFam: c.avaliarFam, ops: todos, famInst: seed, parametros: pD }); } catch (eAf) { R2 = null; }
        if (!R2 || !R2.ok || arr(R2.pendencias).length > arr(R.pendencias).length || nT(R2) > nT(R) + 4) return R;   // hid:ok até 4 tubos a mais
        return coladosDe(R2).length < ch.length && choquesDe(R2).length <= choquesDe(R).length ? R2 : R;
      }
      function passoSeed(seed) {
        var M = A.membros(est2, c.avaliarFam, todos, seed, null); if (!M || feitos[M.id]) return; feitos[M.id] = 1;
        /* a pergunta da edição à mão já foi feita no (a0), uma vez por cômodo: "manter" deixa o cômodo como está */
        if (LA.mantidos[M.id] || arr(M.fams).some(function (f) { return LA.mantidosAp[String(f.id)]; })) return;
        var R = A.ligar({ estado: est2, avaliarFam: c.avaliarFam, ops: todos, famInst: seed, parametros: par });
        R = afastarDaDescida(desviarDosVizinhos(R, seed), seed);
        R._seed = seed;
        ambs.push(R);
        if (R.rota) { nOp = Math.max(nOp, R.rota.opcoes || 1); iOp = Math.max(iOp, R.rota.indice || 0); }
        if (R.caixaSifonada && R.caixaSifonada.existente) reaproveitadas.push({ id: R.caixaSifonada.id, papel: "caixa sifonada do ambiente " + R.ambiente.id });
        R._pend = R.pendencias.map(function (p) { var q = { chave: p.chave, texto: U._textoPend(p), elementos: arr(p.elementos) }; pendencias.push(q); return q; });
        /* ⚠ AMBIENTE QUE NÃO FECHOU NÃO GRAVA NADA (16/12/2026, sobrado de prova do Rogério): o ligar sem rota devolvia a LIMPEZA (apagar as esperas
           da bacia, das cubas, da ducha) e só a caixa sifonada — o banheiro saía PIOR que antes, sem esperas e com a caixa solta, e o caderno só
           com a água. Sem rota, o cômodo fica como estava (esperas dos kits de pé) e a pendência do cartão diz por que não fechou. */
        if (!R.ok && R.ops.length) { avisos.push({ texto: "Ambiente " + (R.ambiente ? R.ambiente.id : seed) + ": o traçado não fechou — o cômodo ficou como estava (as esperas dos aparelhos continuam); veja a pendência.", elementos: arr(R.ambiente && R.ambiente.aparelhos).slice(0, 1) }); return; }
        if (R.ops.length) { U._marcar(R); R.ops.forEach(function (o) { ops.push(o); }); todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]); est2 = BE.aplicar(todos); }
      }
      /* ADM-003 (19/12/2026, o Rogério: "desvia o ramal de água fria do banheiro de cima") — a espera do térreo que só ficaria fora do barrilete porque
         o ramal de água fria de um cômodo DESTE Traçar passa no prumo da coluna dela (js/hidbarrilete.js, reservas): o cômodo é retraçado com a coluna
         reservada como volume proibido (js/hidambiente.js, reservasBarrilete). ⚠ Logo depois dos cômodos e ANTES da rede externa, da água quente e do
         barrilete (revisão Codex 19/12, r4 itens 1 e 2): refeito no fim do lote, o cômodo reescrevia a espera do esgoto que a rede já tinha levado até a
         caixa de inspeção, e o ramal novo não enxergava a água quente. Só fica o desvio que MELHORA: o cômodo fecha sem pendência a mais e a montagem de
         prova do barrilete liga mais esperas sem perder nenhuma (pelo serviço: a de consumo não vale pela da válvula). Senão nada muda. */
      var desvios = [];   /* os desvios aceitos: o aviso é dado no (e3), com o barrilete final (a prova não vê a rede nem a água quente) */
      function desviarAntes() {
        if (!HBR) return;
        function idsDe(L) { var m = {}; arr(L).forEach(function (o) { if (!o) return; if (o.id != null) m[String(o.id)] = 1; if (o.novoId != null) m[String(o.novoId)] = 1; }); return m; }   /* + a metade do trecho dividido por registro (r4 item 7) */
        function cita(o, ids) { var achou = false; (function v(x) { if (achou || x == null) return; if (typeof x === "string") { if (ids[x]) achou = true; return; } if (typeof x === "object") Object.keys(x).forEach(function (k) { if (k !== "id") v(x[k]); }); })(o); return achou; }
        function prova(L) { var T = c.ops.concat([{ op: "lote", id: "previa", ops: L.slice() }]); try { return HBR.montar({ estado: BE.aplicar(T), avaliarFam: c.avaliarFam, ops: T, parametros: par, pressao: false, oferta: false, programa: U._programa(), umaSaida: !!opcoes._umaSaida }); } catch (eP) { return null; } }
        var RB0 = prova(ops), rv = arr(RB0 && RB0.reservas); if (!rv.length) return;
        var alvo = [];
        ambs.forEach(function (R) {
          if (!R || !R.ok || R._seed == null || !arr(R.ops).length) return;
          var idsR = idsDe(R.ops), meus = rv.filter(function (x) { return arr(x.ramais).some(function (id) { return idsR[String(id)]; }); });
          if (meus.length) alvo.push({ R: R, rv: meus });
        });
        if (!alvo.length) return;
        var ops2 = ops.slice(), novosR = [];
        for (var iA = 0; iA < alvo.length; iA++) {
          var R0 = alvo[iA].R, idsR0 = idsDe(R0.ops);
          /* ⚠ o traçado reescreve a subida do chuveiro com o MESMO nome da do kit (28/12/2026): o registro do kit cita esse nome e o desvio era recusado em todo banheiro com chuveiro. A
             subida do kit continua no lote sem o cômodo, então a referência não quebra: só conta o nome que nasce no cômodo */
          var deFora = idsDe(ops2.filter(function (o) { return R0.ops.indexOf(o) < 0; })), soDele = {};
          Object.keys(idsR0).forEach(function (k) { if (!deFora[k]) soDele[k] = 1; });
          if (ops2.some(function (o) { return R0.ops.indexOf(o) < 0 && cita(o, soDele); })) return;   /* outra op cita o cômodo: trocá-lo quebraria a referência */
          var pos = ops2.indexOf(R0.ops[0]), semR = ops2.filter(function (o) { return R0.ops.indexOf(o) < 0; });
          var parD = {}; Object.keys(par).forEach(function (k) { parD[k] = par[k]; }); parD.reservasBarrilete = rv;
          var todosD = c.ops.concat([{ op: "lote", id: "previa", ops: semR }]), R2 = null;
          try { R2 = A.ligar({ estado: BE.aplicar(todosD), avaliarFam: c.avaliarFam, ops: todosD, famInst: R0._seed, parametros: parD }); } catch (eD) { return; }
          if (!R2 || !R2.ok || !R2.ops.length || arr(R2.pendencias).length > arr(R0.pendencias).length) return;
          R2._seed = R0._seed; U._marcar(R2);
          ops2 = semR; Array.prototype.splice.apply(ops2, [pos < 0 ? ops2.length : Math.min(pos, ops2.length), 0].concat(R2.ops));   /* no lugar do traçado antigo */
          novosR.push(R2);
        }
        var RB1 = prova(ops2); if (!RB1) return;
        /* a espera do cômodo retraçado muda de nome (o traçado renumera): comparada pelo SERVIÇO (r4 item 6) */
        function servicos(lst, Rx) {
          var porId = {}; arr(Rx.ops).forEach(function (o) { if (o && o.id != null) porId[String(o.id)] = o; if (o && o.novoId != null) porId[String(o.novoId)] = o; });
          return arr(lst).filter(function (id) { return porId[String(id)]; }).map(function (id) { var o = porId[String(id)]; return (o.valvula || o.kitParte === "valvula" || /-afb$/.test(String(id))) ? "valvula" : "consumo"; });   /* a coluna que cai direto na prumada do kit também é a da válvula (js/hidbarrilete.js recolherTocos) */
        }
        function falta(s0, s1) { return s0.some(function (k) { return s1.filter(function (x) { return x === k; }).length < s0.filter(function (x) { return x === k; }).length; }); }
        var dosAlvos = {}; alvo.forEach(function (a) { Object.keys(idsDe(a.R.ops)).forEach(function (k) { dosAlvos[k] = 1; }); });
        var perde = arr(RB0.esperasLigadas).some(function (id) { return !dosAlvos[String(id)] && arr(RB1.esperasLigadas).indexOf(id) < 0; })
          || alvo.some(function (a, i) { return falta(servicos(RB0.esperasLigadas, a.R), servicos(RB1.esperasLigadas, novosR[i])); });
        if (!(RB1.ligadas > RB0.ligadas) || perde) return;
        ops.length = 0; ops2.forEach(function (o) { ops.push(o); });
        todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]); est2 = BE.aplicar(todos);
        alvo.forEach(function (a, i) {
          ambs[ambs.indexOf(a.R)] = novosR[i];
          pendencias = pendencias.filter(function (p) { return arr(a.R._pend).indexOf(p) < 0; });   /* as pendências do traçado trocado saem; entram as do novo */
          novosR[i]._pend = novosR[i].pendencias.map(function (p) { var q = { chave: p.chave, texto: U._textoPend(p), elementos: arr(p.elementos) }; pendencias.push(q); return q; });
          var ganhas = a.rv.filter(function (x) { return arr(RB1.esperasLigadas).indexOf(x.espera) >= 0 && arr(RB0.esperasLigadas).indexOf(x.espera) < 0; });   /* as que passaram a ligar na prova */
          if (ganhas.length) desvios.push({ amb: novosR[i].ambiente ? novosR[i].ambiente.id : a.R._seed, ganhas: ganhas });   /* o aviso sai no (e3), conferido no barrilete FINAL */
        });
      }
      /* ⚠ PARAR NO MEIO (26/12/2026, item C7): "Usar o que já ficou pronto" na barra. O cômodo que não deu tempo fica COMO ESTAVA: o traçado anterior dele volta (o "apagar" sai do
         lote), a ponta que a rede tinha emendado também, e o kit que nasceria nele não entra. Ele sai do escopo, para o validador não cobrar o que nem foi traçado. */
      function pararEm(k) {
        var resta = esc0.aparelhos.slice(k), ficam = {}, nomes = [], voltar = {}, tira = {};
        resta.forEach(function (seed) {
          var M = A.membros(est2, c.avaliarFam, todos, seed, null); if (!M) { ficam[seed] = 1; return; } if (feitos[M.id]) return; feitos[M.id] = 1;
          var ja = arr(LA.porComodo[M.id]); arr(M.fams).forEach(function (f) { ficam[String(f.id)] = 1; });
          ja.forEach(function (id) { voltar[id] = 1; }); delete LA.porComodo[M.id];
          arr((LA.alvosDe || {})[M.id]).forEach(function (a) { arr((LA.pontasRede || {})[a]).forEach(function (o) { tira[String(o.id)] = o; }); });
          nomes.push({ id: M.id, nome: M.bim && M.bim.nome ? M.bim.nome : arr(M.fams).map(function (f) { return U._nomeAp(porId[String(f.id)] || f); }).filter(function (n, i, L) { return L.indexOf(n) === i; }).slice(0, 3).join(", "), tinha: ja.length > 0, aparelhos: arr(M.fams).map(function (f) { return String(f.id); }) });   // hid:ok até 3 aparelhos no nome
        });
        for (var i = ops.length - 1; i >= 0; i--) { var o = ops[i]; if (!o) continue; if ((o.op === "apagar" || o.op === "desanotar") && voltar[String(o.id)]) { ops.splice(i, 1); continue; } if (o.kit != null && ficam[String(o.kit)]) ops.splice(i, 1); }
        Object.keys(tira).forEach(function (id) { ops.push(tira[id]); LA.restaura[id] = tira[id]; });
        kits = kits.filter(function (q) { return !ficam[String(q.famInst)]; }); esc0.aparelhos = esc0.aparelhos.filter(function (id) { return !ficam[String(id)]; });
        parado = nomes; todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]); est2 = BE.aplicar(todos);
      }
      var parado = null;
      function concluir() {
      var caixaPosta = null;   /* a caixa d'água que este plano põe (o cartão diz qual e onde) */
      var pressaoMedida = null;
      /* (b9) o cômodo limpo no (a0) cujo traçado novo NÃO fechou: o traçado anterior volta (o "apagar" dele sai do lote) — refazer
         nunca deixa o cômodo sem nada; a pendência do cartão diz por que o novo não fechou. E a rede só sai se for refeita no (d). */
      var devolver = {};
      Object.keys(LA.porComodo).forEach(function (mid) { if (!ambs.some(function (R) { return R.ambiente && R.ambiente.id === mid && R.ops.length; })) { if (!LA.porComodo[mid].length) return; LA.porComodo[mid].forEach(function (id) { devolver[id] = 1; }); avisos.push({ texto: "Ambiente " + mid + ": o traçado novo não fechou — mantive o traçado anterior dele (veja as pendências).", elementos: [] }); } });
      if (!(arr(est2.hidRedes).length && ambs.some(function (R) { return R.ops.length; }))) { LA.daRede.forEach(function (id) { devolver[id] = 1; }); Object.keys(LA.restaura).forEach(function (id) { var iR = ops.indexOf(LA.restaura[id]); if (iR >= 0) ops.splice(iR, 1); }); }
      if (Object.keys(devolver).length) {
        for (var iDv = ops.length - 1; iDv >= 0; iDv--) if (ops[iDv] && (ops[iDv].op === "apagar" || ops[iDv].op === "desanotar") && devolver[String(ops[iDv].id)] && LA.ids[String(ops[iDv].id)]) ops.splice(iDv, 1);
        todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]); est2 = BE.aplicar(todos);
      }
      desviarAntes();   /* depois do (b9): a prova do barrilete já vê o traçado devolvido dos cômodos que não fecharam (revisão Opus, volta 2) */
      /* (c2) o esgoto foi na caixa de inspeção do usuário: a linha "rede-auto" que o Traçar propôs antes (e já não serve) sai no mesmo lote */
      var velhas = ambs.some(function (R) { return R.caixaInspecaoUsuario; }) ? arr(est2.hidRedes).filter(function (r) { return /^rede-auto/.test(String(r.id)); }) : [];
      if (velhas.length) {
        velhas.forEach(function (r) { ops.push({ op: "apagar", id: r.id }); });
        /* ⚠ (frente A, 19/10/2026) o RAMAL da rede proposta que ia da espera do ambiente até a caixa que agora recebe o ambiente
           direto (rede-auto-r1, -r1v…) ficava no modelo: tubo duplicado ao lado do novo, com a ponta da espera SOLTA (o novo ramal
           já não passa nela). Sai no mesmo lote — a saída da caixa para a rua (-saida) e as caixas ficam */
        var tiraR = {}, cisU = {}; ambs.forEach(function (R) { if (R.caixaInspecaoUsuario) cisU[String(R.caixaInspecaoUsuario)] = 1; });
        var pcsU = arr(est2.instalacoes && est2.instalacoes.pecas).filter(function (k) { return cisU[String(k.id)]; }), capCI = num0(((BIi.PECAS || {}).caixa_inspecao || {}).captura) || 0.3;   // hid:ok captura de reserva da caixa de inspeção (m)
        arr(est2.instalacoes && est2.instalacoes.trechos).forEach(function (t) {
          if (t.sistema !== "esgoto" || !/^rede-auto.*-r\d+[a-z]?$/.test(String(t.id))) return;
          if (pcsU.some(function (k) { return Math.hypot(t.p2.x - k.x, t.p2.z - k.z) <= capCI; })) { ops.push({ op: "apagar", id: t.id }); tiraR[String(t.id)] = 1; }
        });
        /* ⚠ (revisão adversarial, 20/10/2026) e a DESCIDA na espera desse ramal (o id dele + "v", js/hidrede.js — baldrame por baixo ou a
           caixa funda): ficava no modelo, órfã, com as duas pontas soltas, e o cartão do Traçar não dizia Pronto */
        arr(est2.instalacoes && est2.instalacoes.trechos).forEach(function (t) { var idT = String(t.id); if (t.sistema === "esgoto" && !tiraR[idT] && /v$/.test(idT) && tiraR[idT.slice(0, -1)]) ops.push({ op: "apagar", id: idT }); });
        todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]); est2 = BE.aplicar(todos);
        avisos.push({ texto: "O esgoto foi para a caixa de inspeção que você pôs: tirei a linha da rede proposta antes (" + velhas.map(function (r) { return r.id; }).join(", ") + ").", elementos: velhas.map(function (r) { return r.id; }) });
      }
      /* (d) a linha da rede: com ela, o ambiente entra no coletor (mesmo lote); sem ela, a espera fica e o aviso diz o que fazer */
      var redes = [], espera = ambs.some(function (R) { return R.decisoes.some(function (d) { return d.id === "amb.espera_esgoto"; }); });
      if (LA.inteiro.rede) {
        /* a rede ajustada à mão não é refeita: o aparelho que ainda não tinha esgoto é dito, com o que fazer */
        var semR = pedemRede.filter(function (id) { return !pronto[id] && arr(K._int.conectores(c.avaliarFam, porId[id])).some(function (k) { return k.sistema === "esgoto"; }); });
        if (semR.length) pendencias.push({ chave: "manual.rede", texto: "A rede externa que você ajustou à mão ficou como está. Confira se o esgoto de " + semR.join(", ") + " chega nela; se não chega, ligue a ponta ou use Refazer no cartão.", elementos: semR });
      }
      if (!LA.inteiro.rede && arr(est2.hidRedes).length && pedemRede.length && ambs.some(function (R) { return R.ops.length; })) { var RR = U._redes(c.ops, est2, c.avaliarFam, ops); RR.ops.forEach(function (o) { ops.push(o); }); redes = RR.resultados; }
      else if (espera) avisos.push({ texto: "Sem linha da rede: o esgoto ficou em ESPERA fora da obra. Desenhe a linha da rede para levar até a caixa de inspeção (Tubo de esgoto no sentido da saída → \"Usar o traço selecionado como linha da rede\").", elementos: [], acao: "rede" });
      /* (e) FRENTE B (19/10/2026, D-04): a espera de água de um kit ANTIGO (antes de 19/10) estava desenhada contra a água — a ponta
         aberta em p2. No mesmo lote ela é redesenhada no sentido do fluxo (p1 = ponta aberta), com as marcas do kit (não refaz o kit
         nem perde o que a pessoa ajustou nele). Trecho já dividido por acessório fica como está. */
      if (ops.length) {
        var ultOp = {}, comAc = {};
        K.achatar(c.ops.concat(ops)).forEach(function (o) { if (!o || o.id == null) return; ultOp[o.id] = o; if (o.op === "acessorio" && o.trecho != null) comAc[o.trecho] = 1; });
        Object.keys(ultOp).forEach(function (id) {
          var o = ultOp[id];
          if (o.op !== "trecho" || o.sistema !== "agua_fria" || o.kit == null || esc0.aparelhos.indexOf(String(o.kit)) < 0 || o.continua !== "p2" || comAc[id]) return;
          if (o.kitParte !== "chuveiro" && o.kitParte !== "espera") return;
          var n = JSON.parse(JSON.stringify(o)), q = n.p1; n.p1 = n.p2; n.p2 = q; n.continua = "p1"; ops.push(n);
        });
      }
      /* (e2) FRENTE H5 (21/10/2026): a ÁGUA QUENTE (js/hidaqtraco.js) — com aquecedor no modelo, a alimentação de água fria dele
         (com registro), a saída até a distribuição no entreforro e a descida embutida até cada ponto de água quente do escopo (com
         registro, volante para dentro do cômodo). O traçado anterior do mesmo aquecedor sai no mesmo lote (Traçar de novo = o mesmo) */
      var HAQ = dep("HidAQTraco"); if (!HAQ && typeof require === "function") { try { HAQ = require("./hidaqtraco.js"); } catch (eRq) { HAQ = null; } }   /* Node (testes): o motor pelo require */
      if (HAQ && !LA.inteiro.aq) {
        try {
          var velhasAQ = HAQ.anteriores(K.achatar(c.ops));
          velhasAQ.forEach(function (id) { if (!LA.ids[String(id)]) ops.push({ op: "apagar", id: id }); });   /* o (a0) já tirou a do escopo inteiro */
          var estAQ = BE.aplicar(c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]));
          /* ⚠ traçar um cômodo só (29/12/2026): a rede de água quente sai inteira aqui em cima, e só os pontos do cômodo voltavam: o banheiro ao lado ficava com o ponto de água quente
             sem tubo. Os que estavam ligados antes entram junto */
          var escAQ = arr(esc0.aparelhos).map(String), livAQ = {};
          if (velhasAQ.length) { arr(BIi.rede(est, c.avaliarFam).conectoresLivres).forEach(function (k) { livAQ[String(k.famInst) + ":" + String(k.id).split(":").pop()] = 1; });
            arr(BIi.conectoresDoEstado(est, c.avaliarFam)).forEach(function (k) { var idf = String(k.famInst); if (k.sistema === "agua_quente" && !livAQ[idf + ":" + String(k.id).split(":").pop()] && escAQ.indexOf(idf) < 0) escAQ.push(idf); }); }
          var RAQ = HAQ.tracar({ estado: estAQ, avaliarFam: c.avaliarFam, ops: c.ops.concat(ops), escopo: escAQ, parametros: par });
          /* FRENTE H6: as DECISÕES da água quente (coluna central, válvula do boiler, conferência hidráulica, diâmetro da chaminé) vão na
             1ª peça do lote, como a do ambiente/prédio — o memorial lê (HidKitUI.decisoes); antes elas se perdiam aqui */
          var idsAq = []; RAQ.ops.forEach(function (o) { if (o.aq != null && idsAq.indexOf(String(o.aq)) < 0) idsAq.push(String(o.aq)); });
          if (RAQ.ops.length && arr(RAQ.decisoes).length) RAQ.ops[0].aqInfo = { id: "aq:" + idsAq.join(","), aquecedores: idsAq, decisoes: RAQ.decisoes, pendencias: RAQ.pendencias.map(function (p) { return { chave: p.chave, motivo: p.texto }; }) };
          RAQ.ops.forEach(function (o) { ops.push(o); });
          RAQ.pendencias.forEach(function (p) { pendencias.push(p); });
          RAQ.avisos.forEach(function (a) { avisos.push(a); });
          if (RAQ.ligados) avisos.push({ texto: "Água quente: " + RAQ.ligados + " ponto(s) ligado(s) ao aquecedor (alimentação de água fria com registro, distribuição no entreforro, descida embutida com registro em cada ponto).", elementos: [] });
        } catch (eAQ0) { pendencias.push({ chave: "ta.agua_quente", texto: "Água quente: o traçado falhou (" + (eAQ0 && eAQ0.message ? eAQ0.message : eAQ0) + "); trace à mão", elementos: [] }); }
      }
      /* (e3) FRENTE H8 (21/10/2026): o BARRILETE a partir da caixa d'água (js/hidbarrilete.js) — pedido do Rogério: "colocar uma caixa
         d'água próximo de algum ambiente, ele monta o barrilete e desce as tubulações para cada ambiente". As esperas de água fria
         que os ambientes, o aquecedor e o prédio deixaram passam a ser LIGADAS (saída com registro, ventilação, barrilete, colunas
         com registro, extravasor, limpeza, boia); a pressão é conferida (NBR 5626, o mesmo cálculo do dimensionamento) e, sem caixa
         no modelo, a oferta de pôr uma (Corrigir) */
      if (HBR && LA.inteiro.bar) {
        /* o barrilete ajustado à mão fica: a espera que não chega nele é dita (montar outro por cima repetiria os ids e apagaria o ajuste) */
        var todosJ = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]), abertas = HBR._int && HBR._int.esperas ? HBR._int.esperas(BE.aplicar(todosJ), c.avaliarFam, todosJ).map(function (q) { return String(q.trecho); }) : [];
        if (abertas.length) pendencias.push({ chave: "manual.barrilete", texto: "A água fria de " + abertas.join(", ") + " não chega no barrilete que você ajustou à mão. Ligue a ponta nele, ou use Refazer no cartão.", elementos: abertas });
      } else if (HBR) {
        try {
          var todosB = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]);
          var RB = HBR.montar({ estado: BE.aplicar(todosB), avaliarFam: c.avaliarFam, ops: todosB, parametros: par, pressao: true, oferta: true, programa: U._programa(), umaSaida: !!opcoes._umaSaida,
            umAmbiente: function () { return esc0.tipo !== "todos" && arr(esc0.aparelhos).some(function (a) { return U._ambTracado(c, a); }); } });   /* só parte do projeto, e ela já tinha traçado */
          /* 15/11/2026 (pedido do Rogério: "apaguei a caixa, rodei o Traçar e voltou a caixa antiga"): sem caixa no modelo o Traçar PÕE a caixa
             PARAMÉTRICA (família hid-caixa-dagua, com alimentação/boia, saída, extravasor e limpeza), no tipo comercial que atende a reservação
             do programa (HidBarrilete.ofertar), e monta o barrilete dela no MESMO lote — antes só avisava (o Corrigir punha a caixa).
             ⚠ soPropor (26/12/2026): outro reservatório no projeto, caixa do Traçar que a pessoa apagou, ou um cômodo só sendo refeito — só o aviso */
          if (RB.oferta && RB.oferta.acao && RB.oferta.op && !RB.oferta.soPropor && !RB.ligadas) {
            var opCx = JSON.parse(JSON.stringify(RB.oferta.op)), todosC = c.ops.concat([{ op: "lote", id: "previa", ops: ops.concat([opCx]) }]);
            var RB2 = HBR.montar({ estado: BE.aplicar(todosC), avaliarFam: c.avaliarFam, ops: todosC, parametros: par, pressao: true, oferta: false, programa: U._programa(), umaSaida: !!opcoes._umaSaida });
            if (RB2.ligadas) {
              ops.push(opCx);
              var txCx = RB.oferta.aviso && RB.oferta.aviso.texto ? String(RB.oferta.aviso.texto).replace(/^Sem caixa d'água no modelo: proponho/, "Sem caixa d'água no modelo: pus").replace(/ O Corrigir põe a caixa; o Traçar monta o barrilete\.$/, "") : "Caixa d'água posta.";
              caixaPosta = { id: opCx.id, texto: RB.oferta.curto, raio: RB.oferta.raio };   /* o cartão diz, na prévia, que a caixa entrou e onde; a planta mostra a pegada dela */
              RB = RB2; RB.avisos = [{ texto: txCx, elementos: [opCx.id] }].concat(RB2.avisos);
            }
          }
          /* o aviso do desvio só afirma a ligação que o barrilete FINAL fez (revisão Opus, volta 2: a prova não vê a rede, a água quente nem o
             traçado devolvido — a espera podia continuar fora e o aviso dizer "para a espera ligar") */
          desvios.forEach(function (d) {
            var lig = d.ganhas.filter(function (x) { return arr(RB.esperasLigadas).indexOf(x.espera) >= 0; }), nao = d.ganhas.filter(function (x) { return lig.indexOf(x) < 0; });
            function onde(L) { return L.map(function (x) { return x.espera + " (" + x.Q.x.toFixed(2).replace(".", ",") + "; " + x.Q.z.toFixed(2).replace(".", ",") + ")"; }).join(", "); }
            if (lig.length) avisos.push({ texto: "Ambiente " + d.amb + ": o ramal de água fria foi retraçado desviando da coluna da espera " + onde(lig) + ", que sobe pela parede nesse ponto e ficou ligada ao barrilete — confira o novo caminho do ramal.", elementos: arr(lig[0].ramais).slice(0, 1) });
            if (nao.length) avisos.push({ texto: "Ambiente " + d.amb + ": o ramal de água fria foi retraçado para liberar a coluna da espera " + onde(nao) + ", mas o barrilete final não a ligou (veja a pendência dela) — confira o novo caminho do ramal ou trace o cômodo de novo.", elementos: arr(nao[0].ramais).slice(0, 1) });
          });
          pressaoMedida = U._juntarCores(RB);   /* a pressão de cada ponto nesta opção (o "Comparar opções" mostra o pior) */
          RB.ops.forEach(function (o) { ops.push(o); });
          RB.pendencias.forEach(function (p) { pendencias.push(p); });
          RB.avisos.forEach(function (a) { avisos.push(a); });
          /* o respiro do boiler modelado aqui fecha a pendência da H6 (ta.boiler_respiro) daquele aquecedor */
          if (RB.respiros.length) {
            var fechadas = {}; pendencias = pendencias.filter(function (p) { var f = p.chave === "ta.boiler_respiro" && arr(p.elementos).some(function (x) { return RB.respiros.indexOf(String(x)) >= 0; }); if (f) fechadas[p.texto] = 1; return !f; });
            /* ⚠ e na cópia que o memorial lê (aqInfo): sem isto ele dizia "respiro não modelado" com o respiro no desenho (26/12/2026) */
            ops.forEach(function (o) { if (o.aqInfo) o.aqInfo.pendencias = arr(o.aqInfo.pendencias).filter(function (p) { return !fechadas[p.motivo]; }); });
          }
          if (RB.ligadas) avisos.push({ texto: "Barrilete: " + RB.ligadas + " espera(s) de água fria ligada(s) à caixa d'água " + RB.caixas.filter(function (x) { return x.ligadas; }).map(function (x) { return x.id; }).join(", ") + " (saída com registro, ventilação, colunas com registro, extravasor, limpeza e boia). " + arr(RB.decisoes).map(function (d) { return d.texto; }).join(" "), elementos: RB.caixas.map(function (x) { return x.id; }) });
        } catch (eB) { pendencias.push({ chave: "ta.barrilete", texto: "Barrilete: o traçado falhou (" + (eB && eB.message ? eB.message : eB) + "); ligue à mão", elementos: [] }); }
      }
      /* (f) a PISCINA: o lançamento completo do js/hidpiscinarede.js (casa de máquinas, dispositivos, sucção, retorno, descarte
         na caixa receptora, drenagem da casa, reposição com descarga livre) no MESMO lote — depois da casa, para a vala
         desviar dos tubos já traçados */
      var piscinas = U._lancarPiscinas(c, pisc, ops, avisos, pendencias);
      /* o mesmo "apagar" duas vezes (o (a0) e o passo que já tirava a sua parte — rede-auto, água quente) sai: a segunda não acha a peça */
      (function () { var fora = {}; for (var iA = 0; iA < ops.length; iA++) { var oA = ops[iA]; if (!oA || oA.id == null) continue; var kA = String(oA.id);
        if (oA.op === "apagar" || oA.op === "desanotar") { if (fora[kA]) { ops.splice(iA, 1); iA--; } else fora[kA] = 1; }
        else if (["trecho", "peca", "familia", "acessorio", "anotar", "criar"].indexOf(oA.op) >= 0) delete fora[kA]; } })();
      /* só faltava o acerto de cota do que o usuário já ligou: isso também é resultado (antes o plano dizia "nada a traçar" e o acerto se perdia) */
      if (!ops.length && opsAcerto.length) return { ok: true, soAcerto: true, incompleto: pendencias.some(function (p) { return p.chave === "ligado.cota"; }), aCorrigir: pendencias.filter(function (p) { return p.chave === "ligado.cota"; }).length, invariantes: [], ops: opsAcerto, resumo: { tubos: opsAcerto.filter(function (o) { return o.op === "trecho"; }).length, conexoes: 0, ambientes: ambs.length, reaproveitadas: [], caixasNovas: [], trechos: opsAcerto.filter(function (o) { return o.op === "trecho"; }).length, metros: 0, dns: {}, soltas: [], pontasNovas: [] }, faltam: [], avisos: avisos, pendencias: pendencias, criterios: null, opcoes: 1, indice: 0, escopo: esc0, ambientes: ambs, redes: [] };
      if (!ops.length) return { ok: false, tentar: !!(ambs.length && pendencias.length), erro: ambs.length && pendencias.length ? "Não consegui traçar: " + pendencias.map(function (p) { return p.texto; }).slice(0, 3).join(" · ") : "Nada a traçar: os aparelhos selecionados já estão ligados.", escopo: esc0, pendencias: pendencias, avisos: avisos };   // hid:ok até 3 motivos na mensagem
      /* ENCAIXE (07/11/2026, "nenhuma conexão a mais"): a luva automática entre dois trechos alinhados do plano (o ramal do ambiente que
         encontra a rede externa no mesmo alinhamento) some — os dois viram um tubo (js/hidencaixe.js fundirAlinhados). Muda o orçamento: −1 luva.
         Revisão 08/11/2026: o trecho da REDE (rede-auto-*) não absorve mais o do ambiente (o "refazer a rede" levaria o tubo do ambiente) — ali a luva fica */
      var HEn = dep("HidEncaixe"); if (!HEn && typeof require === "function") { try { HEn = require("./hidencaixe.js"); } catch (eHe) { HEn = null; } }
      /* ENCAIXE (07/11/2026, print do Rogério na 1.2.262): o tubo que chega na caixa sifonada / no ralo aponta para o CENTRO da peça (a boca é
         radial) — o desvio de 45° que terminava na borda, 5–8 cm fora do eixo, tem o canto anterior deslocado (js/hidencaixe.js radial). Roda no
         plano já escolhido (a escolha da estratégia não muda); o que já está no modelo e os pontos dos aparelhos ficam parados */
      /* a falha do ajuste de encaixe nunca fica calada (revisão 08/11/2026): o traçado segue como estava e a pendência diz o porquê */
      var encFalhou = function (etapa, ex) { var m = "Ajuste de encaixe não rodou (" + etapa + ": " + String(ex && ex.message || ex) + "): o traçado ficou sem esse ajuste — confira o encaixe no 3D"; if (!pendencias.some(function (q) { return q.texto === m; })) pendencias.push({ chave: "amb.encaixe", texto: m, elementos: [] }); };
      if (HEn && HEn.radial) {
        try {
          var planoE = [], idsPl = {}; (function ach(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") ach(o.ops); else { planoE.push(o); if (o.op === "trecho") idsPl[String(o.id)] = 1; } }); })(ops);
          var estE = BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-encaixe", ops: ops }])), insE = estE.instalacoes || {};
          var fixosE = arr(insE.trechos).filter(function (t) { return !idsPl[String(t.id)]; }).map(function (t) { return { op: "trecho", id: t.id, sistema: t.sistema, p1: t.p1, p2: t.p2 }; });
          var ptsE = arr(BIi.rede(estE, c.avaliarFam).conectores).map(function (k) { return { x: k.x, y: k.y, z: k.z }; });
          var radE = HEn.radial(planoE, arr(insE.pecas), { fixos: fixosE, pontos: ptsE }); if (radE.ajustes.length) U._encaixe = radE.ajustes;
          /* o toco da borda ao centro que o radial juntou ao trecho que chega: sai do lote (um tubo só) */
          if (arr(radE.apagar).length) { var apE = {}; radE.apagar.forEach(function (id) { apE[id] = 1; }); (function tiraE(L) { for (var i = L.length - 1; i >= 0; i--) { var o = L[i]; if (!o) continue; if (o.op === "lote") tiraE(o.ops); else if (o.op === "trecho" && apE[String(o.id)]) L.splice(i, 1); } })(ops); }
        } catch (eRa) { encFalhou("boca radial", eRa); }
      }
      if (HEn && HEn.fundirAlinhados) {
        try { var Rf = BIi.rede(BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-fundir", ops: ops }])), c.avaliarFam), fund = HEn.fundirAlinhados(ops, Rf.conexoes); if (fund.length) U._fundidos = fund; } catch (eFu) { encFalhou("tubos alinhados", eFu); }
      }
      /* ENCAIXE, rodada 2 (07/11/2026): o desvio curto que não comporta as peças (luva encavalada, toco de 3 cm entre o pé da descida e o desvio, o
         tê do tubo de queda colado no desvio) — o chanfro cresce/encolhe, a perna curta some, o desvio desliza, ou o canto vira um joelho de 90°.
         No plano já escolhido; a régua é a do 3D (js/hidencaixe.js folgar). O que não tem solução fica para o auditor */
      if (HEn && HEn.folgar && !(typeof process !== "undefined" && process.env && process.env.HID_SEM_ENCAIXE === "1")) {   /* HID_SEM_ENCAIXE: o controle negativo do test-hid-encaixe */
        try {
          /* ⚠ o trecho que o PRÓPRIO plano apaga depois (op "apagar" com o mesmo id, mais adiante na lista) não existe no modelo final: folgar não o vê.
             Entregá-lo fazia a folga medir um tubo morto e gerar a pendência falsa "Encaixe: o trecho ktan-es-t… faltam 32 mm" (CASA, CASA-CAIXA, CASA-COMPLETA) */
          var planoF = [], idsF = {}, seqF = [], apagF = {}; (function achF(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") achF(o.ops); else { if (o.op === "apagar" && o.id != null) apagF[String(o.id)] = seqF.length; seqF.push(o); } }); })(ops);
          seqF.forEach(function (o, i) { if (o.op === "trecho" && apagF[String(o.id)] > i) return; planoF.push(o); if (o.op === "trecho") idsF[String(o.id)] = 1; });
          var estF = BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-folga", ops: ops }])), insF = estF.instalacoes || {};
          var fixosF = arr(insF.trechos).filter(function (t) { return !idsF[String(t.id)]; }).map(function (t) { var o2 = {}; Object.keys(t).forEach(function (k) { o2[k] = t[k]; }); o2.op = "trecho"; return o2; });
          var ptsF = arr(BIi.rede(estF, c.avaliarFam).conectores).map(function (k) { return { x: k.x, y: k.y, z: k.z }; });
          var resF = HEn.folgar(planoF, { fixos: fixosF, pontos: ptsF, pecas: arr(insF.pecas), familias: arr(estF.familias), avaliarFam: c.avaliarFam, BimInst: BIi, HidGeo: global.HidGeo });
          arr(resF.novos).forEach(function (o) { ops.push(o); });
          if (resF.apagar.length) { var apg = {}; resF.apagar.forEach(function (id) { apg[id] = 1; }); (function tira(L) { for (var i = L.length - 1; i >= 0; i--) { var o = L[i]; if (!o) continue; if (o.op === "lote") tira(o.ops); else if (o.op === "trecho" && apg[String(o.id)]) L.splice(i, 1); } })(ops); }
          if (arr(resF.pendentes).length && HEn.afastarPeca) try { U._afastarRalo(c, ops, planoF, resF, fixosF, ptsF, estF, HEn, BIi, avisos, pendencias); } catch (eAf) { encFalhou("afastar o ralo", eAf); }
          /* o que não coube (o canto de 90° que não vira 2 × 45°, a perna que não comporta as peças): pendência com o que fazer e o Mostrar no 3D */
          arr(resF.pendentes).forEach(function (pe) {
            var tx = pe.texto ? pe.texto : "Encaixe: o trecho " + pe.trecho + " (" + pe.sistema + ", DN " + pe.dn + ") não comporta as duas conexões — faltam " + pe.mm + " mm. Afaste o tubo de queda (ou a peça) dessa distância e trace de novo";
            if (!pendencias.some(function (q) { return q.texto === tx; })) pendencias.push({ chave: "amb.encaixe", texto: tx, elementos: [pe.trecho].concat(pe.outro ? [pe.outro] : []) });
          });
          if (resF.ajustes.length) {
            U._folgas = resF.ajustes;
            /* dois desvios seguidos que viraram um só ficam alinhados: a luva entre eles some como as outras */
            try { var Rf2 = BIi.rede(BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-fundir2", ops: ops }])), c.avaliarFam); HEn.fundirAlinhados(ops, Rf2.conexoes); } catch (eFu2) { encFalhou("tubos alinhados", eFu2); }
          }
        } catch (eFo) { U._folgaErro = String(eFo && eFo.stack || eFo); encFalhou("folga das peças", eFo); }
      }
      /* a pendência de ENCAIXE do ambiente fala de trechos do plano do ambiente; o resto do Traçar (a rede, o encontro com a coluna) pode refazê-los —
         a que cita um trecho que não está mais no lote final sai (a falha do ajuste fica sempre) (revisão 08/11/2026: "canto de 90°" de um trecho que a junção com a coluna já tinha trocado) */
      (function () {
        var vivosF = {}; (function achV(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") achV(o.ops); else if (o.op === "trecho") vivosF[String(o.id)] = 1; }); })(ops);
        for (var iP = pendencias.length - 1; iP >= 0; iP--) { var pP = pendencias[iP]; if (pP && pP.chave === "amb.encaixe" && !/não rodou/.test(String(pP.texto)) && arr(pP.elementos).length && !arr(pP.elementos).every(function (id) { return vivosF[String(id)]; })) pendencias.splice(iP, 1); }
      })();
      /* o misturador e a curva de transposição entram com a rede pronta: antes do encaixe os tubos ainda mudavam de lugar */
      try { U._misturar(c, ops, esc0, opcoes._mistFora, avisos, pendencias).forEach(function (o) { ops.push(o); }); }
      catch (eMi) { pendencias.push({ chave: "ta.misturador", texto: "Misturador: a montagem falhou (" + (eMi && eMi.message ? eMi.message : eMi) + "); use o Corrigir no Verificar", elementos: [] }); }
      /* ⚠ O TUBO DA PESSOA ACOMPANHA A REDE REFEITA (pedido 261, js/hidreligar.js): a rede nova nasce em outra cota e o ramal que a pessoa ligou nela ficava
         solto, com o cartão mandando apagar. Agora a cadeia dela sobe ou desce junto e a sobra da linha velha sai, na mesma prévia. */
      try { U._religar(c, ops, avisos); } catch (eRl) { avisos.push({ texto: "Não consegui religar à rede nova os tubos que você desenhou (" + (eRl && eRl.message ? eRl.message : eRl) + ").", elementos: [], acao: null }); }
      U._caixas90(c, ops, avisos);
      var resumo = U._resumo(c, ops);
      /* ⚠ 0 tubo = NADA foi ligado (ao vivo, 18/10/2026: o cartão dizia "Tudo ligado" com 0 tubo): a prévia não abre como
         sucesso — diz o que não ligou e por quê (as estratégias descartadas e as pendências) */
      if (!resumo.tubos) {
        var porque = pendencias.map(function (p) { return p.texto; }).concat(ambs.reduce(function (l, R) { return l.concat(arr(R.descartadas).map(function (d) { return d.nome + ": " + d.motivo; })); }, []));
        return { ok: false, tentar: true, erro: "Nenhum tubo foi traçado: " + (porque.slice(0, 3).join(" · ") || "nenhuma estratégia de traçado fechou") + ". Confira o que está no caminho (louça, peça, parede) e trace de novo.", escopo: esc0, pendencias: pendencias, avisos: avisos };   // hid:ok até 3 motivos
      }
      resumo.kits = kits.length; resumo.ambientes = ambs.filter(function (R) { return R.ops.length; }).length; resumo.reaproveitadas = reaproveitadas;
      /* REFAZER = SUBSTITUIR: quantas peças do traçado anterior saem neste lote (o cartão diz; um Ctrl+Z volta tudo) */
      resumo.substituidas = ops.filter(function (o) { return (o.op === "apagar" || o.op === "desanotar") && LA.ids[String(o.id)]; }).length; resumo.migradas = LA.migradas;
      /* o traçado novo × o tubo que o USUÁRIO desenhou à mão (fora dos lotes do projeto inteligente): nunca duplicar calado — a prévia
         avisa, com Mostrar no 3D e Corrigir (= substituir: apaga o tubo à mão e refaz a prévia); manter = aplicar como está */
      try { U._conflitosManuais(c, ops, resumo).forEach(function (a) { avisos.push(a); }); } catch (eMn) {}
      resumo.caixasNovas = ambs.filter(function (R) { return R.caixaSifonada && !R.caixaSifonada.existente; }).map(function (R) { return R.caixaSifonada.id; });
      resumo.caixaPosta = caixaPosta;
      /* ⚠ NÃO PERGUNTA DUAS VEZES (23/12/2026): ao traçar de novo, a caixa que o próprio Traçar criou (mesmo id, já no modelo) contava como "falta" e o cartão "Faltam pontos" voltava a cada
         vez — escondia o aviso de pressão baixa e, aberto, impedia a prévia do barrilete de abrir (e2e-hid-barrilete [c2] e [f]). */
      var csNoModelo = {}; arr(est.instalacoes && est.instalacoes.pecas).forEach(function (k) { if (/^(caixa_sifonada|ralo_sifonado)/.test(String(k.peca))) csNoModelo[String(k.id)] = 1; });
      var faltam = ambs.filter(function (R) { return R.caixaSifonada && !R.caixaSifonada.existente && !csNoModelo[String(R.caixaSifonada.id)]; }).map(function (R) { var am = arr(est.ambientes).filter(function (a) { return String(a.id) === String(R.ambiente && R.ambiente.id); })[0]; return { ambienteId: R.ambiente && R.ambiente.id, ambiente: (am && am.nome) || String(R.ambiente && R.ambiente.id), caixa: R.caixaSifonada.id }; });
      resumo.pontasNovas.forEach(function (t) { avisos.push({ texto: "Ponta solta: " + t, elementos: [] }); });
      /* CRITÉRIO DE PROJETISTA (js/hidcriterios.js): o auditor sobre a prévia — só o que é do lote novo (escopo) */
      var HCr = global.HidCriterios, crit = null;
      /* N23 (24/10/2026): onde o tubo do lote atravessa uma laje (ventilação e colunas no forro), o traçado LANÇA o passante (tubo-camisa
         fixado na fôrma, SINAPI "PASSANTE TIPO TUBO … FIXADO EM LAJE" no orçamento do modelo) — antes só o alerta "Furo na laje" ficava, sem
         solução, e a nota da casa com caixa caía a 33/100. O furo é previsto; a posição se confere com o estrutural (aviso). */
      if (HCr && HCr.lancarPassantes) {
        try {
          var LP = HCr.lancarPassantes(ops, BE.aplicar(c.ops), c.avaliarFam); resumo.passantes = LP.n;
          if (LP.n) avisos.push({ texto: "Passantes: " + LP.n + " travessia(s) de laje com o furo previsto (tubo-camisa fixado na fôrma antes da concretagem; vai ao orçamento do modelo) — confira a posição com o projeto estrutural (ABNT NBR 6118, aberturas em lajes).", elementos: LP.trechos.slice(0, 40) });   // hid:ok até 40 elementos no Mostrar
        } catch (eLP) { pendencias.push({ chave: "ta.passantes", texto: "Passantes: não consegui conferir as travessias de laje (" + (eLP && eLP.message ? eLP.message : eLP) + ") — confira à mão", elementos: [] }); }
      }
      /* DESENHO = CÁLCULO (#87, 11/12/2026): o dn dos trechos do lote sai igual ao calculado (U._igualarDn); sem isto o orçamento saía com o DN do desenho */
      var rDn = U._igualarDn(c, ops);
      /* 23/12/2026: dois trechos alinhados que tinham DN diferente (redução) e ficaram iguais com o DN calculado passam a ter uma luva à toa: viram um tubo */
      if (rDn && rDn.ok && rDn.alterados.length) { try { if (U._unirAlinhados(c, ops)) { var rDn2 = U._igualarDn(c, ops); if (rDn2) { if (rDn2.ok) rDn2.alterados = rDn.alterados.concat(rDn2.alterados.filter(function (x) { return !rDn.alterados.some(function (y) { return String(y.id) === String(x.id); }); })); rDn = rDn2; } } } catch (eFu3) { encFalhou("tubos alinhados", eFu3); } }
      /* o diâmetro calculado pediu o misturador da bitola de cima (js/hidmistura.js acertarTipo): troca o modelo e calcula de novo, que a perda dele é outra */
      try { var HMa = U._HMi(), trM = HMa && rDn && rDn.ok ? HMa.acertarTipo(ops, BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-bitola", origem: "hidkit", ops: ops }])), c.avaliarFam) : []; if (trM.length) { var rDn3 = U._igualarDn(c, ops); if (rDn3) { if (rDn3.ok) rDn3.alterados = rDn.alterados.concat(rDn3.alterados.filter(function (x) { return !rDn.alterados.some(function (y) { return String(y.id) === String(x.id); }); })); rDn = rDn3; } } }
      catch (eTm) { pendencias.push({ chave: "ta.misturador", texto: "Misturador: não consegui acertar a bitola ao diâmetro calculado (" + (eTm && eTm.message ? eTm.message : eTm) + "); confira o modelo dele", elementos: [] }); }
      try { var CUa = dep("HidCalcUI"), avA = CUa && CUa.avisoAlimentacao ? CUa.avisoAlimentacao() : null; if (avA) avisos.push({ texto: avA, elementos: [] }); } catch (eAa) {}   /* a migração da origem da água é dita (revisão item 5) */
      if (rDn && rDn.ok) { resumo.dnAjustados = rDn.alterados.length; if (rDn.alterados.length) { try { resumo.dns = U._resumo(c, ops).dns; } catch (eRs) {} } }   /* o cartão mostra os DN finais */
      else if (rDn) pendencias.push({ chave: "ta.dn_coerente", texto: rDn.motivo + " Rode o Dimensionar e use Aplicar diâmetros antes de emitir o memorial.", elementos: [] });
      if (rDn && rDn.ok && rDn.afMotivo) pendencias.push({ chave: "ta.dn_agua_fria", texto: "Diâmetros de água fria não dimensionados: " + rDn.afMotivo + " — os tubos de água fria ficam com o DN do desenho até o cálculo rodar (informe a alimentação e use Dimensionar › Aplicar diâmetros).", elementos: [] });
      if (HCr) { try { crit = HCr.auditar(HCr.doEstado(BE.aplicar(c.ops.concat([{ op: "lote", id: "previa", ops: ops }])), c.avaliarFam, { escopo: resumo.ids })); } catch (eC) { crit = null; } }
      /* N23 EMBUTIDO: o aviso do ambiente com a correção pronta (o enchimento/shaft da parede fina) leva o Corrigir ao cartão */
      ambs.forEach(function (R) { arr(R.avisos).forEach(function (a) { if (/SINAPI|adaptadores|orce à parte|DUPLICADO/i.test(a.texto) && !(a.acao && a.acao.tipo === "ops")) return; var av = { texto: "Ambiente " + R.ambiente.id + ": " + a.texto, elementos: arr(a.elementos) }; if (a.acao && a.acao.tipo === "ops" && arr(a.acao.ops).length) av.acao = a.acao; avisos.push(av); }); });
      resumo.piscinas = piscinas.length;
      /* ⚠ REVISÃO H4 (21/10/2026): ÁGUA QUENTE — a REDE DE SEGURANÇA depois do traçado da H5 (e2): o ponto de AQ que ficou sem tubo. Com o aquecedor no modelo, os
         pontos de AQ das 2 cubas da bancada (e de qualquer aparelho) ficavam SEM TUBO sem pendência nenhuma — e o auditor, que só
         olhava a AQ quando já havia tubo de AQ, dava verde. Agora: fonte de AQ no modelo (equipamento com saída de água quente) +
         ponto de AQ do escopo sem tubo depois do lote = pendência com os pontos, para a pessoa traçar à mão */
      var HFm = dep("HidFamilias"), temFonteAQ = !!HFm && arr(est.familias).some(function (f) { var F = HFm.porId(f.famId); return !!F && F.categoria === "equipamento" && arr(F.sistemas).indexOf("agua_quente") >= 0; });
      if (temFonteAQ) {
        try {
          var noEsc = {}; esc0.aparelhos.forEach(function (id) { noEsc[String(id)] = 1; });
          var semAQ = arr(BIi.rede(BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-aq", ops: ops }])), c.avaliarFam).conectoresLivres).filter(function (k) { return k.sistema === "agua_quente" && noEsc[String(k.famInst)]; });
          var elsAQ = []; semAQ.forEach(function (k) { if (elsAQ.indexOf(String(k.famInst)) < 0) elsAQ.push(String(k.famInst)); });
          if (semAQ.length && !pendencias.some(function (p) { return p.chave === "ta.agua_quente"; })) pendencias.push({ chave: "ta.agua_quente", texto: "Água quente: " + semAQ.length + " ponto(s) de água quente ficaram sem tubo até o aquecedor (" + semAQ.map(function (k) { return k.famInst + ":" + k.id; }).join(", ") + "); trace à mão", elementos: elsAQ });
        } catch (eAQ) { pendencias.push({ chave: "ta.agua_quente", texto: "Água quente: não consegui conferir os pontos de água quente (" + (eAQ && eAQ.message ? eAQ.message : eAQ) + "); confira à mão", elementos: [] }); }
      }
      /* F3 (27/10/2026, Casa 487): a HIDROMASSAGEM — o que o kit não liga sozinho (água quente em espera tamponada sem aquecedor, bomba da ficha, cotas a conferir) entra no cartão */
      try {
        var HBn = dep("HidBanheira");
        if (HBn) { var rbn = HBn.conferir({ estado: est, avaliarFam: c.avaliarFam }); arr(rbn.avisos).forEach(function (a) { avisos.push({ texto: a.texto, elementos: arr(a.elementos), acao: null }); }); arr(rbn.pendencias).forEach(function (p) { if (!pendencias.some(function (q) { return q.chave === p.chave && String(q.texto) === String(p.texto); })) pendencias.push({ chave: p.chave, texto: p.texto, elementos: arr(p.elementos) }); }); }
      } catch (eHB) { pendencias.push({ chave: "ta.hidromassagem", texto: "Hidromassagem: não consegui conferir a banheira (" + (eHB && eHB.message ? eHB.message : eHB) + ") — confira à mão", elementos: [] }); }
      /* o aclive mínimo da ventilação horizontal garantido sobre as ops FINAIS (js/hidambiente.js garantirAcliveVent) */
      try { var HAv = dep("HidAmbiente"); if (HAv && HAv.garantirAcliveVent) { var pAv = []; HAv.garantirAcliveVent(K.achatar(ops), null, { estado: c.estado, pendencias: pAv }); pAv.forEach(function (p) { pendencias.push(p); }); } } catch (eAv) { /* sem a garantia o traçado segue como estava */ }
      /* ⚠ INVARIANTES DO TRAÇADO (21/12/2026, HID-R00 do Rogério — js/hidtracoinv.js): área molhada sem caixa sifonada, sem ventilação, esgoto que se
         divide ou fecha anel, trecho sem declividade, ponto de água fria sem ligação até a caixa d'água → o Traçar RECUSA com o motivo nomeado. Antes o
         cômodo que não fechava ficava "como estava" e o plano saía ok: a prévia aplicava um projeto incompleto como se estivesse pronto. */
      /* ⚠ TUBO VENTILADOR PRIMÁRIO DN 100 (21/12/2026, decisão do RT, NBR 8160 4.3.11): em térrea com bacia ele nasce no subcoletor do lado de FORA
         e sobe encostado à fachada — não dentro da parede hidráulica de 15 cm, onde o DN 100 ficava a 8 cm da água fria. Sem lugar → pendência nomeada
         e o validador (I6) recusa o traçado. */
      try {
        var HVP = dep("HidVentPrimario"); if (!HVP && typeof require === "function") { try { HVP = require("./hidventprimario.js"); } catch (eVp0) { HVP = null; } }
        var HTIb = dep("HidTracoInv") || (typeof require === "function" ? (function () { try { return require("./hidtracoinv.js"); } catch (eX) { return null; } })() : null);
        /* ⚠ o ventilador primário é da EDIFICAÇÃO, não do cômodo: ele sai no começo de todo Traçar, e o "Traçar neste ambiente" da cozinha (sem bacia) não o punha de volta — a casa
           ficava sem ele. Quando ele saiu, ou quando há vizinhos na rede, a pergunta "tem bacia?" vale para a casa toda. */
        var umPav = HTIb && HTIb.terreoComBacia ? HTIb.terreoComBacia(BE.aplicar(c.ops), vpAnteriores.length || Object.keys(LA.vizinhos).length ? U._aparelhosDe(c) : esc0.aparelhos) : false;
        /* ventiladorPrimario:false existe só para o controle negativo do teste: sem o primário o I6 recusa o traçado do mesmo jeito */
        var parVp = U.parametros() || {};
        if (HVP && umPav && parVp.ventiladorPrimario !== false) {
          var rVp = HVP.propor({ estado: BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-vp", ops: ops }])), avaliarFam: c.avaliarFam, parametros: parVp, anteriores: vpAnteriores, esperas: (function () { var m = {}; K.achatar(c.ops.concat(ops)).forEach(function (o) { if (o && o.op === "trecho" && o.id != null) { if (o.esperaOriginal) m[String(o.id)] = o.esperaOriginal; else delete m[String(o.id)]; } }); return m; })() });
          if (rVp.ok && rVp.jaExiste) { rVp.ops.forEach(function (o) { ops.push(o); }); if (rVp.texto) avisos.push({ texto: rVp.texto, elementos: rVp.trecho ? [rVp.trecho] : [], acao: null }); }
          else if (rVp.ok && rVp.ops.length) {
            /* ⚠ a MARCA do cômodo (amb) do subcoletor vem das OPS — o estado não guarda o amb do trecho. Sem ela, o Alinhar/Religar do cômodo
               refazia o subcoletor e deixava o TVP com o pé fora dele (ponta solta; test-bim-alinhar-inst [3], 21/12) */
            var opTom = {}; K.achatar(c.ops.concat(ops)).forEach(function (o) { if (o && o.op === "trecho" && o.id != null) opTom[String(o.id)] = o; });
            rVp.ops.forEach(function (o) { var tm = o.op === "trecho" ? o.tomada : null, base = tm != null ? opTom[String(tm)] : null; if (o.op === "peca" && rVp.trecho) { var tr = rVp.ops.filter(function (x) { return x.op === "trecho" && x.id === rVp.trecho; })[0]; base = tr && tr.tomada != null ? opTom[String(tr.tomada)] : null; }
              if (base && base.amb != null && o.op !== "apagar") { o.amb = base.amb; o.ambParte = "ventilacao_primaria"; } });
            rVp.ops.forEach(function (o) { ops.push(o); }); avisos.push({ texto: rVp.texto, elementos: [rVp.trecho], acao: null }); if (rVp.pendencia) pendencias.push({ chave: "vent.primario.terminal", texto: rVp.pendencia, elementos: [rVp.trecho] }); }
          else if (!rVp.ok && rVp.pendencia) { rVp.ops.forEach(function (o) { ops.push(o); }); pendencias.push({ chave: "vent.primario", texto: rVp.pendencia, elementos: [] }); }
        }
      } catch (eVp) { pendencias.push({ chave: "vent.primario", texto: "ventilador primário: não consegui propor (" + (eVp && eVp.message ? eVp.message : eVp) + ")", elementos: [] }); }
      var HTI = dep("HidTracoInv"); if (!HTI && typeof require === "function") { try { HTI = require("./hidtracoinv.js"); } catch (eTi) { HTI = null; } }
      if (!HTI) return { ok: false, erro: "Traçado recusado: o validador do traçado (hidtracoinv.js) não carregou — sem ele o sistema não garante caixa sifonada, ventilação e água fria ligada.", escopo: esc0, pendencias: pendencias, avisos: avisos };
      var inv = HTI.validar({ estado: BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-inv", ops: ops }])), avaliarFam: c.avaliarFam, ambientes: ambs, aparelhos: esc0.aparelhos, novos: (function () { var m = {}; (function v(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") v(o.ops); else if (o.op === "trecho" && o.id != null) { m[String(o.id)] = 1; m[String(o.id) + "b"] = 1; } }); })(ops); return m; })() });
      if (!inv.ok && typeof process !== "undefined" && process.env && process.env.HID_INV_LOG) console.error("INV-RECUSA: " + inv.falhas.map(function (f) { return f.texto; }).join(" | "));
      /* ⚠ O TRAÇADO NÃO TRAVA (22/12/2026, o Rogério: "travar o processo é a pior hipótese; tem que gerar, e se tiver erro, a opção de corrigir"). Substitui a recusa de
         21/12: a falta que o motor não resolveu vai NOMEADA no topo do cartão e nas pendências (com Mostrar no 3D), o plano sai marcado `incompleto` e o resto do projeto
         é entregue. A outra metade da regra continua: nunca aparece como pronto (o cartão diz INCOMPLETO e a tela das pranchas e o memorial seguem listando o erro do cálculo). */
      var doUsuario = {}; avisos.forEach(function (a) { if (a.manual) doUsuario[String(a.manual)] = a; });
      if (!inv.ok) inv.falhas.slice().reverse().forEach(function (f) {
        var pf = { chave: f.chave, texto: "A corrigir: " + f.texto, elementos: arr(f.elementos) };
        /* 26/12/2026: o tubo atravessado foi desenhado pela pessoa → o Corrigir da pendência é o mesmo Substituir do aviso (apagar o dela e retraçar é escolha dela,
           nunca do automático) e o aviso repetido sai */
        var avM = f.chave === "inv.choque" ? pf.elementos.map(function (e) { return doUsuario[String(e)]; }).filter(Boolean)[0] : null;
        if (avM) { pf.acao = avM.acao; pf.texto += ". O tubo " + avM.manual + " foi desenhado à mão e fica como está até você escolher Corrigir (ele sai e o traçado é refeito)"; avisos = avisos.filter(function (a) { return a !== avM; }); }
        pendencias.unshift(pf);
      });
      /* ⚠ TAMBÉM É INCOMPLETO (22/12/2026): o esgoto que saiu PARCIAL e a ponta solta. O banheiro do Rogério tinha "ESGOTO NÃO TRAÇADO" e 4 pontas soltas e
         o cartão não dizia INCOMPLETO, porque os invariantes só olham o que foi traçado. */
      var aCorrigir = inv.falhas.length;
      pendencias.forEach(function (p) { if (/^(rota\.parcial|bar\.coluna|ligado\.cota|amb\.(rota|agua|caixa_sifonada|ventilacao|laje)$|amb\.rota\.|amb\.ventilacao\.(?!terminal$|transbordamento$))/.test(String(p.chave || "")) && !/^A corrigir/.test(p.texto)) { p.texto = "A corrigir: " + p.texto; aCorrigir++; } });
      arr(resumo.soltas).forEach(function (q) { aCorrigir++; pendencias.push({ chave: "inv.ponta_solta", texto: "A corrigir: ponta solta no tubo " + q.trecho + " (" + String(q.sistema || "").replace(/_/g, " ") + ").", elementos: [String(q.trecho)] }); });
      pendencias.forEach(function (p) { if (/^A corrigir/.test(String(p.texto)) && !p.acao) p.acao = { tipo: "guia", texto: U._comoCorrigir(p.chave) }; });
      /* ⚠ o PROIBIDO de projetista também tira o "Pronto" (revisão de 22/12/2026): o cartão escrevia "Pronto: nenhuma ponta solta" ao lado de "atravessa a viga" */
      var nDura = num0(crit && crit.contagem && crit.contagem.dura); aCorrigir += nDura;
      return { ok: true, incompleto: aCorrigir > 0, aCorrigir: aCorrigir, proibidos: nDura, invariantes: inv.falhas, ops: opsAcerto.concat(ops), resumo: resumo, faltam: faltam, avisos: avisos, pendencias: pendencias, criterios: crit, opcoes: nOp, rapido: !!par.rapido, indice: Math.min(iOp, nOp - 1), escopo: esc0, ambientes: ambs, redes: redes, kits: kits, piscinas: piscinas, opsNaProposta: nOpsDe(c), caimento: U._caimentoDoPlano(ambs), fora: esc0.tipo === "todos" || parado ? null : U._mudaFora(c, opsAcerto.concat(ops), esc0.aparelhos), parado: parado, pressaoMedida: pressaoMedida };
      }
      if (opcoes._passos) return { passos: true, n: esc0.aparelhos.length, passo: function (k) { passoSeed(esc0.aparelhos[k]); }, prontos: function () { return ambs.filter(function (R) { return R.ok && R.ops.length; }).length; }, parar: pararEm, concluir: concluir };
      esc0.aparelhos.forEach(passoSeed);
      return concluir();
    },
    /* ============ O CAIMENTO CABE? (26/12/2026, item C1; js/hidcaimento.js) — a conta do esgoto antes do traçado, cômodo a cômodo, e o que mudar.
       No cartão do Traçar entra a conta de cada cômodo. ⚠ O traçado manda: cômodo cujo esgoto fechou não aparece como "não cabe". */
    /* O QUE MUDA FORA DO CÔMODO PEDIDO (26/12/2026, item C6): medido no modelo antes × depois, peça por peça, e não suposto. A rede externa, o barrilete e o ventilador
       primário são da edificação e podem mudar junto; tubo de outro cômodo que mude aparece com o nome do cômodo. → { outros, itens: [{ id, nome, n, elementos }] } */
    _mudaFora: function (c, ops, apIds) {
      var K = dep("HidKit"), A = dep("HidAmbiente"), BE = dep("BimEdit"); if (!K || !A || !BE) return null;
      var meu = {}, meuAp = {}, info = {}, nomeDe = {};
      arr(apIds).forEach(function (id) { if (meuAp[String(id)]) return; var M = A.membros(c.estado, c.avaliarFam, c.ops, id, null); if (!M) return; meu[M.id] = 1; arr(M.fams).forEach(function (f) { meuAp[String(f.id)] = 1; meu["amb" + f.id] = 1; }); });
      var todas = K.achatar(c.ops.concat(ops)), marca = {};
      todas.forEach(function (o) {
        if (!o || o.op === "apagar" || o.op === "desanotar") return;
        if (o.ambInfo && o.ambInfo.id != null) { if (arr(o.ambInfo.aparelhos).some(function (x) { return meuAp[String(x)]; })) meu[String(o.ambInfo.id)] = 1; }
        [o.id, o.novoId].forEach(function (id) { if (id != null && (o.op === "trecho" || o.op === "peca" || o.op === "acessorio")) marca[String(id)] = o; });
      });
      arr(c.estado.ambientes).forEach(function (a) { if (a) nomeDe["amb" + a.id] = a.nome || a.id; });
      function dono(id, x) {
        var o = marca[id] || {}; if (o.trecho != null && o.amb == null && marca[String(o.trecho)]) o = marca[String(o.trecho)];
        if (x.ventPrimario || /^vprim-/.test(id)) return ["vprim", "o ventilador primário"];
        if (o.rede != null) return ["rede", "a rede externa"]; if (o.bar != null) return ["bar", "o barrilete"]; if (o.aq != null) return ["aq", "a água quente"];
        if (o.amb != null) return meu[String(o.amb)] ? null : ["amb:" + o.amb, "o ambiente " + (nomeDe[String(o.amb)] || String(o.amb).replace(/^amb/, "de "))];
        if (o.kit != null || o.mist != null) { var apD = String(o.kit != null ? o.kit : o.mist); return meuAp[apD] ? null : ["kit:" + apD, "o aparelho " + apD]; }
        return ["mao", "o que foi desenhado à mão"];
      }
      function r3(v) { return Math.round(num0(v) * 1000) / 1000; }   // hid:ok milímetro
      function foto(est) {
        var m = {}, I = est.instalacoes || {};
        arr(I.trechos).forEach(function (t) { m[String(t.id)] = { x: t, s: [t.sistema, t.material, t.dn, r3(t.p1.x), r3(t.p1.y), r3(t.p1.z), r3(t.p2.x), r3(t.p2.y), r3(t.p2.z)].join("|") }; });
        arr(I.pecas).forEach(function (p) { m[String(p.id)] = { x: p, s: [p.peca, p.dn, r3(p.x), r3(p.y), r3(p.z), r3(p.prof)].join("|") }; });
        return m;
      }
      var a = foto(c.estado), b = foto(BE.aplicar(c.ops.concat([{ op: "lote", id: "previa-fora", ops: ops }]))), it = {}, vistos = {};
      function conta(id, x) { var d = dono(id, x); if (!d) return; var q = it[d[0]] = it[d[0]] || { id: d[0], nome: d[1], n: 0, elementos: [] }; q.n++; q.elementos.push(id); }
      Object.keys(b).forEach(function (id) { if (!a[id] || a[id].s !== b[id].s) conta(id, b[id].x); });
      Object.keys(a).forEach(function (id) { if (!b[id]) conta(id, a[id].x); });
      Object.keys(a).forEach(function (id) { var o = marca[id]; if (o && o.amb != null && !meu[String(o.amb)]) vistos[String(o.amb)] = 1; });
      return { outros: Object.keys(vistos).length, itens: Object.keys(it).sort().map(function (k) { return it[k]; }) };
    },
    /* a frase do cartão */
    _foraTexto: function (F) {
      if (!F) return null; var am = F.itens.filter(function (x) { return /^(amb|kit|mao)/.test(x.id); }), ob = F.itens.filter(function (x) { return am.indexOf(x) < 0; });
      function lista(L) { var t = L.map(function (x) { return x.nome + " (" + x.n + (x.n === 1 ? " peça)" : " peças)"); }); return t.length > 1 ? t.slice(0, -1).join(", ") + " e " + t[t.length - 1] : t[0]; }
      var n = F.outros, resto = n && !am.length ? (n === 1 ? " O outro ambiente fica como está." : " Os outros " + n + " ambientes ficam como estão.") : "";
      if (!F.itens.length) return { ok: true, texto: "Só este ambiente muda." + resto };
      if (!am.length) return { ok: true, texto: "Junto com este ambiente muda " + lista(ob) + "." + resto };
      return { ok: false, texto: "Atenção: muda também " + lista(am.concat(ob)) + "." };
    },
    _caimentoDoPlano: function (ambs) {
      var HC = dep("HidCaimento"); if (!HC) return [];
      return HC.ordenar(arr(ambs).map(function (R) {
        var q = R && R.caimento; if (!q || q.estado === "sem_esgoto") return null;
        var falhou = !R.ok || arr(R.pendencias).some(function (p) { return /^(rota\.parcial\.esgoto|amb\.rota|amb\.laje)/.test(String(p.chave || "")); });
        if (q.estado === "cabe" || q.estado === "sem_destino" || falhou) return q;
        var x = {}; Object.keys(q).forEach(function (k) { x[k] = q[k]; });
        /* não coube em cima da laje e o motor passou pelo forro de baixo: a pessoa precisa saber, porque a obra muda (forro no andar de baixo) */
        if (R.rota && R.rota.estrategia === "forro") { x.estado = "sob_laje"; x.texto = x.nome + ": não coube em cima da laje (faltam " + String(Math.round(Math.max(0, -num0(q.sobra)) * 1000) / 10).replace(".", ",") + " cm) e o traçado passou por baixo dela, no forro do andar de baixo."; x.mudar = arr(q.mudar).filter(function (m) { return m.id !== "sob_laje"; }); }   // hid:ok m → cm com uma casa
        else { x.estado = "cabe"; x.mudar = []; x.texto = x.nome + ": o traçado fechou com o caimento mínimo."; }
        return x;
      }));
    },
    /* "Conferir o caimento do esgoto": só a conta, sem traçar e sem gravar nada. uids vazio = todos os cômodos com aparelho */
    caimentos: function (uids) {
      var c = U._ctx(), A = dep("HidAmbiente"), HC = dep("HidCaimento"); if (!c || !A || !A.caimento || !HC) return { ok: false, erro: "Abra o BIM para conferir o caimento.", itens: [] };
      var esc0 = U.escopo(c, uids); if (esc0.erro) return { ok: false, erro: esc0.erro, itens: [] };
      var feitos = {}, itens = [], par = U.parametros();
      esc0.aparelhos.forEach(function (id) {
        var M = A.membros(c.estado, c.avaliarFam, c.ops, id, null); if (!M || feitos[M.id]) return; feitos[M.id] = 1;
        var q = null; try { q = A.caimento({ estado: c.estado, avaliarFam: c.avaliarFam, ops: c.ops, famInst: id, parametros: par }); } catch (eC) { q = { estado: "sem_destino", nome: "Ambiente " + M.id, texto: "Ambiente " + M.id + ": não consegui fazer a conta (" + (eC && eC.message ? eC.message : eC) + ").", mudar: [], elementos: [] }; }
        if (q && q.estado !== "sem_esgoto") itens.push(q);
      });
      return { ok: true, itens: HC.ordenar(itens), escopo: esc0 };
    },
    conferirCaimento: function (uids) {
      var r = U.caimentos(uids); if (!r.ok) { status(r.erro); return r; }
      if (!r.itens.length) { status("Conferir o caimento: nenhum aparelho com esgoto neste ambiente."); return r; }
      U._previa(null);
      U._plano = { ok: true, soCaimento: true, titulo: "Caimento do esgoto", caimento: r.itens, ops: [], avisos: [], pendencias: [] }; U._planoUids = arr(uids);
      U._cardMostrar(U._plano); U._cardAbrir(); status("Caimento do esgoto: " + dep("HidCaimento").resumo(r.itens).texto + ".");
      return r;
    },
    caimentoMostrar: function (i, j) {
      var q = arr(U._plano && U._plano.caimento)[i], b = global.BIM; if (!q) return false; var m = j != null ? arr(q.mudar)[j] : null;
      var uids = arr(m && m.elementos.length ? m.elementos : q.elementos).filter(Boolean).map(function (id) { return "edit:" + id; });
      try { if (b && b.selecionar) b.selecionar(uids); } catch (e1) {} try { if (b && b.enquadrarUids) b.enquadrarUids(uids); } catch (e2) {}
      status(m ? m.texto : q.texto); return true;
    },
    /* a barra compara o que o caimento precisa com o que há; os dois números ficam escritos (cor sozinha não diz nada a quem não a distingue) */
    _caimentoHtml: function (L, inteiro) {
      var HC = dep("HidCaimento"); L = arr(L); if (!HC || !L.length) return "";
      var R = HC.resumo(L), ROT = { nao: "Não cabe", sob_laje: "Por baixo da laje", justo: "Apertado", cabe: "Cabe", sem_destino: "Sem destino" }, vis = inteiro ? L : L.filter(function (q) { return q.estado === "nao" || q.estado === "justo" || q.estado === "sob_laje"; });
      function cm(v) { return String(Math.round(v * 1000) / 10).replace(".", ","); }   // hid:ok m → cm com uma casa, no texto
      function barra(q) {
        var k = q.conta; if (!k || k.disponivel == null) return ""; var ha = Math.max(0, k.disponivel), M = Math.max(ha, k.precisa) || 1;
        return '<span class="hidtr-cbar" role="img" aria-label="precisa de ' + cm(k.precisa) + " cm, há " + cm(ha) + ' cm"><i style="width:' + Math.round(100 * k.precisa / M) + '%"></i><u style="left:' + Math.round(100 * ha / M) + '%"></u></span><span class="hidtr-cnum"><span>precisa <b>' + cm(k.precisa) + " cm</b></span><span>há <b>" + cm(ha) + " cm</b></span></span>";   // hid:ok porcentagem da barra
      }
      var h = vis.map(function (q) {
        var i = L.indexOf(q);
        return '<li class="hidtr-cai-' + q.estado + '" data-hid-tr-cai="' + esc(q.amb || "") + '"><div class="hidtr-ccab"><b>' + esc(q.nome) + '</b><span class="hidtr-chip">' + ROT[q.estado] + "</span></div>" + barra(q) + '<p class="hidtr-tx">' + esc(String(q.texto).replace(q.nome + ": ", "").replace(/^cabe\. /, "").replace(/^./, function (x) { return x.toUpperCase(); })) + (q.elementos && q.elementos.length ? ' <button type="button" class="btn sm ghost" data-hid-tr="cai-ver" data-n="' + i + '">Mostrar</button>' : "") + "</p>" +
          (arr(q.mudar).length ? '<p class="hidtr-cmu">' + (q.estado === "sob_laje" ? "Para ficar em cima da laje" : "O que mudar") + "</p><ul>" + q.mudar.map(function (m, j) { return '<li data-hid-tr-mudar="' + m.id + '">' + esc(m.texto) + (m.elementos.length ? ' <button type="button" class="btn sm ghost" data-hid-tr="cai-ver" data-n="' + i + '" data-j="' + j + '">Mostrar</button>' : "") + "</li>"; }).join("") + "</ul>" : "") + "</li>";
      }).join("");
      if (inteiro) return '<ul class="hidtr-cai" data-hid-tr-caimento="' + R.pior + '">' + h + "</ul>";
      if (!vis.length) return R.contagem.cabe ? '<p class="hidtr-ok" data-hid-tr-caimento="cabe">O caimento do esgoto cabe em ' + (R.contagem.cabe === 1 ? "1 ambiente" : R.contagem.cabe + " ambientes") + ".</p>" : "";
      return '<details open data-hid-tr-caimento="' + R.pior + '"><summary>Caimento do esgoto: ' + esc(R.texto) + '</summary><ul class="hidtr-cai">' + h + "</ul></details>";
    },
    /* o que não é erro do traçado: o que se confere na obra ou com outro projeto. Antes saía em vermelho junto do que faltava ligar */
    INFORMA: /^(bar\.alimentacao|bar\.base_caixa|amb\.ventilacao\.terminal|vent\.primario\.terminal)$/,
    _comoCorrigir: function (chave) {
      chave = String(chave || "");
      if (/^inv\.af_|^bar\.coluna|agua_fria/.test(chave)) return "ligue a água deste ponto ao ramal mais perto (Tubo de água fria), por fora do vão da janela e da viga, e trace de novo.";
      if (/ponta_solta/.test(chave)) return "arraste a ponta selecionada até o tubo ou a boca da peça mais perto, ou apague o tubo se ele sobrou, e trace de novo.";
      if (/ligado\.cota|declividade/.test(chave)) return "ajuste a cota das pontas do tubo selecionado para a água descer até a caixa e trace de novo.";
      if (/^amb\.laje/.test(chave)) return "aumente o rebaixo da laje, aproxime o tubo de queda ou libere o forro do andar de baixo, e trace de novo.";
      if (/ventila/.test(chave)) return "ponha a coluna de ventilação numa parede sem viga, num shaft ou na fachada e trace de novo.";
      if (/choque/.test(chave)) return "um tubo está dentro do outro no ponto marcado: arraste um deles para o lado (ou para outra altura) e trace de novo.";
      if (/esgoto_divide|esgoto_ciclo/.test(chave)) return "apague o ramal de esgoto que sobra: cada aparelho tem um só caminho até a caixa.";
      return "mova a peça ou o tubo que está no caminho (veja os itens selecionados) e trace de novo.";
    },
    /* ⚠ ATÉ 3 TENTATIVAS SOZINHO (22/12/2026, pedido do Rogério: "para cada pendência, tente corrigir sozinho: outra rota, mover a caixa sifonada, trocar de
       parede ou usar shaft; o que sobrar fica com o Corrigir"). Cada tentativa é um plano inteiro (os motores são os mesmos); só troca se ficar MELHOR, e a
       nota é medida, não estimada. O tubo e a caixa que o usuário já ligou não entram (a caixa só anda se nada do usuário chega nela). */
    TENTATIVAS: [
      { id: "rota", nome: "outra rota", par: { rapido: false } , opcoes: { rapido: false }, custo: 3 },
      { id: "caixa", nome: "caixa sifonada em outro lugar", par: { moverCaixaSifonada: true } },
      { id: "parede", nome: "subida da água por outra parede", par: { trocarParedeAgua: true } }
    ],
    /* 26/12/2026: cruzou outro tubo → ANTES das três, a tentativa de DESVIAR dele (os tubos do choque viram volume proibido no roteador do cômodo). Só existe quando
       há choque: sem ele não há o que desviar e a tentativa seria um plano a mais à toa. */
    /* ⚠ 29/12/2026 (pedido 261): a coluna do barrilete barrada por um tubo ("a coluna até a espera … esbarra em …, desça à mão") também entra: a descida do cômodo anda na parede até sair
       de perto dele (js/hidambiente.js, amb.agua.desvio). Antes o banheiro ficava sem água e o Corrigir só mostrava um texto. */
    _tentativasDe: function (P0, ja) {
      var ids = {}; arr(P0 && P0.pendencias).forEach(function (p) { if (/^(inv\.choque|bar\.coluna)$/.test(String(p.chave))) arr(p.elementos).forEach(function (e) { ids[String(e)] = 1; }); });
      ids = Object.keys(ids); var novo = ids.some(function (e) { return !(ja && ja[e]); });
      return (novo ? [{ id: "tubos", nome: "desviar do tubo atravessado", par: { desviarTubos: ids } }] : []).concat(ja ? [] : U.TENTATIVAS);
    },
    /* ⚠ AS TENTATIVAS SOMAM (pedido 261, 29/12/2026). Antes cada uma partia do 1º plano: a que resolvia a água desfazia a que tinha resolvido a caixa, e sobrava sempre um erro que o sistema
       já sabia consertar. Agora a próxima parte do MELHOR até ali, e o desvio volta para a fila quando o plano novo atravessa um tubo que ainda não estava na lista. */
    _filaTentativas: function (P0) {
      var F = { par: {}, desviados: {}, lista: U._tentativasDe(P0), voltas: 0 };
      function soma(a, b) { var q = {}; [a, b].forEach(function (x) { Object.keys(x || {}).forEach(function (k) { q[k] = k === "desviarTubos" ? arr(q[k]).concat(arr(x[k]).filter(function (e) { return arr(q[k]).indexOf(e) < 0; })) : x[k]; }); }); return q; }
      F.proxima = function (melhor) {
        if (F.voltas < 3) { var d = U._tentativasDe(melhor, F.desviados); if (d.length && F.lista[0] && F.lista[0].id !== "tubos") F.lista.unshift(d[0]); else if (d.length && !F.lista.length) F.lista.push(d[0]); }   // hid:ok até 3 desvios seguidos
        var T = F.lista.shift(); if (!T) return null; if (T.id === "tubos") { F.voltas++; arr(T.par.desviarTubos).forEach(function (e) { F.desviados[e] = 1; }); }
        return { id: T.id, nome: T.nome, opcoes: T.opcoes, custo: T.custo, par: soma(F.par, T.par) };
      };
      F.venceu = function (T) { F.par = T.par; };
      F.volta = function (T) { F.lista.unshift(T); };
      F.restam = function () { return F.lista.map(function (x) { return x.nome; }); };
      return F;
    },
    _notaPlano: function (P) {
      if (!P || !P.ok) return Infinity;
      return (num0(P.aCorrigir) - num0(P.proibidos)) * 100 + num0(P.proibidos) * 10;   // hid:ok pesos da comparação: o que falta ligar vale mais que o proibido de projetista
    },
    /* o plano que NÃO saiu por causa do caminho (tentar: true) é o que mais precisa das tentativas; o que falhou por falta de aparelho, seleção ou motor, não */
    _precisaTentar: function (P, o) { return !!P && (P.ok || P.tentar) && U.autoTentar !== false && !(o && (o.opcaoRota != null || o._tentativa)) && U._notaPlano(P) > 0 && U._temJeito(P); },
    /* só faltou o PISO do aparelho (sem parede, ambiente nem laje): outra rota não acha piso — tentar 3 vezes só triplicava a espera */
    _temJeito: function (P) { var L = arr(P.pendencias).filter(function (p) { return /^A corrigir/.test(String(p.texto)); }); return !P.ok || num0(P.proibidos) > 0 || !L.length || L.some(function (p) { return !/não achei o piso/.test(p.texto); }); },
    _opcoesTentativa: function (o, T) { var q = {}; Object.keys(o || {}).forEach(function (k) { q[k] = o[k]; }); Object.keys(T.opcoes || {}).forEach(function (k) { q[k] = T.opcoes[k]; }); q._tentativa = T.par; q.perguntarManual = false; return q; },
    /* as opções do 1º plano com o caderno de respostas (o mesmo objeto segue para as tentativas e para o Tab) */
    _comRespostas: function (o) { var q = {}; Object.keys(o || {}).forEach(function (k) { q[k] = o[k]; }); if (!q._respostas) q._respostas = { por: {}, perguntou: q.perguntarManual !== false }; if (q.refazerEditados) q._respostas.refazer = true; return q; },
    /* o que o Tab precisa para replanejar no MESMO caminho do plano da tela: as respostas e a tentativa que venceu */
    _replano: function (P, o, T) { if (P) P.replano = { respostas: o._respostas, par: T ? T.par : null }; return P; },
    /* ⚠ TETO DE TEMPO DAS TENTATIVAS (22/12/2026): cada uma é um plano inteiro. Sem teto, o Traçar que não fecha em modelo grande levava 4 planos seguidos e o
       cartão nem abria em 90 s (e2e-hid-criterios, cenário s1). Conta só o que vem DEPOIS do 1º plano; estourou, fica o melhor até ali e o cartão diz que parou.
       O teto é o maior entre TENTATIVAS_MS e 1 plano e meio: modelo em que o 1º já demora ganha UMA tentativa. ⚠ A folga de meio plano é necessária: com o teto
       igual ao 1º plano, a tentativa um pouco mais lenta era largada com a barra e aceita sem ela — dois resultados para o mesmo modelo. ⚠ A "outra rota" é a busca completa e custa ~3 planos (medido:
       10 s o 1º, ~30 s ela): a que não cabe no tempo que resta é PULADA, senão ela gastava o teto inteiro e a caixa e a parede nunca eram tentadas. */
    TENTATIVAS_MS: 20000,
    _agora: function () { return Date.now(); },
    _tetoTent: function (ms1) { return Math.max(U.TENTATIVAS_MS, ms1 * 1.5); },   // hid:ok folga do relógio (tempo, não medida)
    _cabe: function (T, ms1, resta) { return ms1 * (T.custo || 1) <= resta; },
    _fechaTentativas: function (P0, melhor, feitas, qual, corte) {
      /* ⚠ cada tentativa tem UM destino e o cartão diz o verdadeiro: a que terminou, a que foi largada no meio, a que nem começou e a que deu erro */
      var parou = "";
      if (corte) {
        var seg = Math.round(corte.teto / 1000) + " s", asp = function (L) { return L.map(function (x) { return "\"" + x + "\""; }).join(" e "); };   // hid:ok ms → s
        if (corte.largadas.length) parou += " Parei " + asp(corte.largadas) + " no meio: passou de " + seg + " e prenderia a tela.";
        if (corte.puladas.length) parou += " Não sobrou tempo para " + asp(corte.puladas) + " (limite de " + seg + ").";
        if (corte.pessoa) parou += " Parei a seu pedido antes de " + asp(corte.pessoa) + ".";
        if (corte.erros.length) parou += " Não consegui calcular " + asp(corte.erros) + ".";
      }
      var n0 = num0(P0.aCorrigir), n1 = num0(melhor.aCorrigir);
      if (!P0.ok) {
        melhor.tentativas = { feitas: feitas, serviu: qual || null, texto: qual ? "O 1º traçado não fechou; corrigi sozinho com a opção \"" + qual + "\"." + (n1 ? " O que sobrou está na lista, com Corrigir." : "") : "" };
        if (parou) melhor.tentativas.texto += parou;
        if (!qual) melhor.erro = String(melhor.erro || "") + (parou ? (corte.rodadas.length ? " Tentei também " + corte.rodadas.join("; ") + ": não fechou." : "") + parou : " Tentei também outra rota, a caixa sifonada em outro lugar e outra parede: nenhuma fechou.");
        return melhor;
      }
      if (!feitas.length) { melhor.tentativas = { feitas: [], serviu: null, texto: (parou ? (corte.rodadas.length ? "Tentei " + corte.rodadas.join("; ") + " e o traçado não mudou." : "Nenhuma tentativa terminou.") + parou : "Não achei outra rota, outro lugar para a caixa nem outra parede que mudasse o traçado.") + " O que falta está na lista, com Corrigir." }; return melhor; }
      melhor.tentativas = { feitas: feitas, serviu: qual || null, texto: "Tentei corrigir sozinho (" + feitas.join("; ") + "): " + (qual ? "ficou a opção \"" + qual + "\", de " + n0 + " para " + n1 + " ponto(s)." : "nenhuma ficou melhor.") + parou + (n1 ? " O que sobrou está na lista, com Corrigir." : "") };
      return melhor;
    },
    /* a tentativa que saiu igual ao 1º plano não conta como tentativa: o cartão não diz que tentou o que não mudou nada */
    _mudou: function (P0, P) { return !!P && P.ok && JSON.stringify(P.ops) !== JSON.stringify(P0.ops); },
    /* o que o lote tira do modelo e não põe de volta */
    _some: function (P) {
      var m = {}; (function v(L) { arr(L).forEach(function (q) { if (!q) return; if (q.op === "lote") { v(q.ops); return; } if (q.id == null) return; if (q.op === "apagar") m[String(q.id)] = 1; else if (["trecho", "peca", "familia", "acessorio", "criar"].indexOf(q.op) >= 0) delete m[String(q.id)]; }); })(P && P.ops);
      return m;
    },
    /* ⚠ a tentativa só vale se for melhor E não tirar do modelo nada que o 1º plano deixava (revisão de 22/12/2026: ela "resolvia" apagando a caixa do usuário) */
    _serve: function (P0, P, melhor) {
      if (!(U._notaPlano(P) < U._notaPlano(melhor))) return false;
      if (!P0.ok) return true;   /* não havia lote com que comparar; a caixa e o tubo do usuário já são guardados em js/hidambiente.js */
      var a = U._some(P0), b = U._some(P); return !Object.keys(b).some(function (k) { return !a[k]; });
    },
    planejarTentando: function (o) {
      o = U._comRespostas(o);
      var t0 = U._agora(), q0 = U._msPergunta, P0 = U.planejar(o); if (!U._precisaTentar(P0, o)) return U._replano(P0, o, null);
      var melhor = P0, feitas = [], venceu = null, t1 = U._agora(), ms1 = t1 - t0 - (U._msPergunta - q0), corte = { teto: U._tetoTent(ms1), rodadas: [], largadas: [], puladas: [], erros: [] };
      var F = U._filaTentativas(P0), T = null;
      function tenta(T) {
        if (!U._cabe(T, ms1, t1 + corte.teto - U._agora())) { corte.puladas.push(T.nome); return; }
        var P = null; try { P = U.planejar(U._opcoesTentativa(o, T)); corte.rodadas.push(T.nome); } catch (e) { P = null; corte.erros.push(T.nome); }
        if (U._mudou(P0, P)) feitas.push(T.nome); if (U._serve(P0, P, melhor)) { melhor = P; venceu = T; F.venceu(T); }
      }
      while (U._notaPlano(melhor) && (T = F.proxima(melhor))) tenta(T);
      return U._replano(U._fechaTentativas(P0, melhor, feitas, venceu && venceu.nome, U._notaPlano(melhor) ? corte : null), o, venceu);
    },
    planejarPassosTentando: function (o, avisa, espera) {
      o = U._comRespostas(o);
      var t0 = U._agora(), q0 = U._msPergunta;
      var ctl = o._ctl || {};
      return U.planejarPassos(o, avisa, espera).then(function (P0) {
        if (ctl.pedido || !U._precisaTentar(P0, o)) return U._replano(P0, o, null);
        ctl.pode = "melhor"; if (typeof ctl.aoPoder === "function") ctl.aoPoder(ctl.pode);   /* há um traçado inteiro: a pessoa pode ficar com ele */
        var F = U._filaTentativas(P0), melhor = P0, feitas = [], venceu = null, k = 0, ms1 = U._agora() - t0 - (U._msPergunta - q0), corte = { teto: U._tetoTent(ms1), rodadas: [], largadas: [], puladas: [], erros: [] }, fim = U._agora() + corte.teto;
        return (function proxima() {
          var pronto = !U._notaPlano(melhor), T = pronto ? null : F.proxima(melhor);
          if (ctl.pedido === "cancelar") return Promise.reject(U._erroCancelado());
          if (ctl.pedido === "melhor" && !pronto && T) { corte.pessoa = [T.nome].concat(F.restam()); return U._replano(U._fechaTentativas(P0, melhor, feitas, venceu && venceu.nome, corte), o, venceu); }
          if (!T || pronto) return U._replano(U._fechaTentativas(P0, melhor, feitas, venceu && venceu.nome, pronto ? null : corte), o, venceu);
          if (!U._cabe(T, ms1, fim - U._agora())) { corte.puladas.push(T.nome); return proxima(); }
          k++;
          /* o relógio é olhado a cada passo: a tentativa que passa do teto é largada no meio (plano pela metade não entra na comparação) */
          var largar = null, largou = new Promise(function (ok) { largar = ok; }), pausa = espera || function (fn) { setTimeout(fn, 0); };
          var esperaT = function (fn) { if (ctl.pedido) { k--; F.volta(T); largar(null); return; }   /* a tentativa do meio conta como não feita */ if (U._agora() >= fim) { corte.largadas.push(T.nome); largar(null); return; } pausa(fn); };
          return Promise.race([largou, U.planejarPassos(U._opcoesTentativa(o, T), function (f, t) { if (typeof avisa === "function") avisa(f, "Corrigindo sozinho, tentativa " + k + " de " + (k + F.restam().length) + " (" + T.nome + "): " + t); }, esperaT).then(function (P) { corte.rodadas.push(T.nome); return P; }, function () { corte.erros.push(T.nome); return null; })]).then(function (P) {
            if (U._mudou(P0, P)) feitas.push(T.nome); if (U._serve(P0, P, melhor)) { melhor = P; venceu = T; F.venceu(T); }
            return proxima();
          });
        })();
      });
    },
    _erroCancelado: function () { var e = new Error("Traçado cancelado"); e.cancelado = true; return e; },
    /* a geração em passos para a tela: aoProgresso(fração 0–1, texto); espera(fn) devolve a tela (padrão setTimeout 0). Promise com o MESMO plano do planejar() */
    planejarPassos: function (opcoes, aoProgresso, espera) {
      var avisa = function (f, t) { if (typeof aoProgresso === "function") { try { aoProgresso(f, t); } catch (e) { /* a barra não derruba o traçado */ } } };
      var ctl = (opcoes && opcoes._ctl) || {}; function cancelou(falha) { if (ctl.pedido !== "cancelar") return false; falha(U._erroCancelado()); return true; }
      espera = espera || function (fn) { setTimeout(fn, 0); };
      return new Promise(function (ok, falha) {
        avisa(PASSOS_TA.inicio, "Lendo o modelo: ambientes, aparelhos e kits");
        espera(function () {
          if (cancelou(falha)) return;
          var o = {}, g = null; for (var k in (opcoes || {})) if (Object.prototype.hasOwnProperty.call(opcoes, k)) o[k] = opcoes[k]; o._passos = true;
          try { g = U.planejar(o); } catch (e) { falha(e); return; }
          if (!g || !g.passos) { ok(g); return; }
          var i = 0;
          (function proximo() {
            if (cancelou(falha)) return;
            if (ctl.pedido === "melhor" && i < g.n && g.prontos && g.prontos()) { try { g.parar(i); } catch (e4) { falha(e4); return; } i = g.n; }
            if (g.prontos && g.prontos() && !ctl.pode) { ctl.pode = "parcial"; if (typeof ctl.aoPoder === "function") ctl.aoPoder(ctl.pode); }
            if (i >= g.n) { avisa(PASSOS_TA.fim, "Rede externa, barrilete e conferência do traçado"); espera(function () { if (cancelou(falha)) return; try { ok(g.concluir()); } catch (e2) { falha(e2); } }); return; }
            avisa(PASSOS_TA.preparo + (PASSOS_TA.fim - PASSOS_TA.preparo) * i / g.n, "Traçando os ambientes: aparelho " + (i + 1) + " de " + g.n);
            espera(function () { try { g.passo(i); } catch (e3) { falha(e3); return; } i++; proximo(); });
          })();
        });
      });
    },
    /* as piscinas do escopo: sem seleção, todas (as já reconhecidas e os volumes "Piscina" ainda sem op — a op nasce no lote);
       com seleção, só a selecionada (a op, a casa de máquinas dela ou o volume) */
    _piscinas: function (c, uids) {
      var HP = dep("HidPiscina"), HPR = dep("HidPiscinaRede"), est = c.estado, out = []; if (!HP || !HPR) return out;
      var ids = arr(uids).map(function (u) { return String(u).replace(/^edit:/, ""); }), todos = !ids.length;
      var UI = dep("HidPiscinaUI"), par = UI && UI.params ? JSON.parse(JSON.stringify(UI.params)) : null;
      arr(est.hidPiscinas).forEach(function (p) {
        if (todos || ids.indexOf(String(p.id)) >= 0 || ids.indexOf(String(p.id) + "-cm") >= 0 || (p.ref && ids.indexOf(String(p.ref.id)) >= 0)) out.push({ id: String(p.id), op: par ? { op: "hidPiscina", id: p.id, params: par } : null, nova: false });
      });
      var rec = null; try { rec = HP.reconhecer(est, { elementosIfc: UI && UI._elementosIfc ? UI._elementosIfc() : [] }); } catch (e) { rec = null; }
      var n = arr(est.hidPiscinas).length;
      arr(rec && rec.candidatos).forEach(function (cd) {
        if (!cd || !cd.ref || !(todos || ids.indexOf(String(cd.ref.id)) >= 0)) return;
        /* ⚠ revisor 19/10/2026: só o VOLUME com nome de piscina (confiança alta) entra sozinho no clique — recorte, IFC e
           parede/laje com "piscina" no nome (ex.: "Parede da piscina") pedem a confirmação no bloco Piscina; senão o TA da casa
           lançava uma piscina na planta de uma parede */
        if (cd.origem !== "volume" || cd.confianca !== "alta") return;
        if (arr(est.hidPiscinas).some(function (p) { return p.ref && String(p.ref.id) === String(cd.ref.id); })) return;
        var pid = "pisc" + (++n);
        out.push({ id: pid, op: { op: "hidPiscina", id: pid, nome: cd.nome || "Piscina", ref: cd.ref, params: par || {} }, nova: true });
      });
      return out;
    },
    /* lança cada piscina sobre o plano (puro: devolve o que entra no lote) */
    _lancarPiscinas: function (c, pisc, ops, avisos, pendencias) {
      var HPR = dep("HidPiscinaRede"), BE = dep("BimEdit"), out = []; if (!HPR || !BE) return out;
      pisc.forEach(function (p) {
        var antes = p.op ? [p.op] : [], todosP = c.ops.concat([{ op: "lote", id: "previa", ops: ops.concat(antes) }]), R = null;
        try { R = HPR.gerar({ estado: BE.aplicar(todosP), avaliarFam: c.avaliarFam, ops: todosP, piscina: p.id }); } catch (e) { R = { ok: false, pendencias: [{ motivo: "erro no lançamento: " + (e && e.message ? e.message : e) }] }; }
        if (!R || !R.ok) { pendencias.push({ texto: "Piscina " + p.id + ": " + ((arr(R && R.pendencias)[0] || {}).motivo || "não foi possível lançar"), elementos: [p.id] }); return; }
        antes.forEach(function (o) { ops.push(o); });
        R.ops.forEach(function (o) { ops.push(o); });
        var o1 = R.ops.filter(function (o) { return o.op === "familia" && /-cm$/.test(o.id); })[0];
        if (o1) o1.piscInfo = { id: p.id, cm: { x: o1.x, z: o1.z }, status: R.dim && R.dim.status, avisos: R.avisos.length, pendencias: R.pendencias.length };
        arr(R.avisos).forEach(function (a) { avisos.push({ texto: "Piscina " + p.id + ": " + a.texto, elementos: [p.id + "-cm"] }); });
        arr(R.pendencias).forEach(function (q) { pendencias.push({ texto: "Piscina " + p.id + ": " + (q.motivo || q.texto), elementos: [p.id] }); });
        out.push({ id: p.id, nova: p.nova, rede: R, cm: o1 ? { x: o1.x, z: o1.z } : null });
      });
      return out;
    },
    /* a pendência do motor em palavra de obra (o que falta e onde mexer) */
    _textoPend: function (p) {
      var m = String(p.motivo || p.texto || "");
      if (p.chave === "amb.agua") return "Não há parede para embutir a água atrás dos pontos: desenhe a parede (ou ponha a coluna de água fria) e trace de novo.";
      if (p.chave === "amb.piso") return "Não achei o piso do aparelho: " + m;
      if (p.chave === "amb.tubo_queda") return "Ambiente fora do térreo sem tubo de queda perto: ponha o tubo de queda no shaft (ou use Replicar unidade).";
      return m;
    },
    /* o resumo do que o lote põe no modelo: tubos (m), conexões, DN por sistema, pontas soltas novas */
    _resumo: function (c, ops) {
      var BE = dep("BimEdit"), BIi = dep("BimInst"), fim = BE.aplicar(c.ops.concat([{ op: "lote", id: "previa", ops: ops }])), ids = {};
      ops.forEach(function (o) { if (o && o.id != null && o.op !== "apagar" && o.op !== "desanotar") { ids[String(o.id)] = 1; if (o.novoId != null) ids[String(o.novoId)] = 1; } });
      var trs = arr(fim.instalacoes && fim.instalacoes.trechos).filter(function (t) { return ids[String(t.id)]; }), dns = {}, metros = 0;
      trs.forEach(function (t) { metros += num0(t.comprimento); var l = dns[t.sistema] || (dns[t.sistema] = []); if (l.indexOf(t.dn) < 0) l.push(t.dn); });
      Object.keys(dns).forEach(function (k) { dns[k].sort(function (a, b) { return a - b; }); });
      var nC = 0, pontas = [];
      /* ⚠ as conexões dos tubos DESTE traçado (26/12/2026): antes era a diferença entre depois e antes, e refazer um cômodo mostrava "0 conexão(ões)" */
      try { nC = arr(BIi.rede(fim, c.avaliarFam).conexoes).filter(function (x) { return arr(x.ramos).some(function (r) { return ids[String(r && r.id != null ? r.id : r)]; }); }).length; } catch (e) {}
      try {
        var antes = {}; BIi.verificar(c.estado, c.avaliarFam).itens.forEach(function (i) { if (i.tipo === "ponta") antes[i.texto] = (antes[i.texto] || 0) + 1; });
        BIi.verificar(fim, c.avaliarFam).itens.forEach(function (i) { if (i.tipo !== "ponta") return; if (antes[i.texto]) { antes[i.texto]--; return; } pontas.push(i.texto); });
      } catch (e2) {}
      /* NENHUMA PEÇA DESCONECTADA (frente A, 19/10/2026): as pontas soltas novas pelo verificador de conectividade (a "continua"
         que não é espera permitida também é solta) — o cartão só diz "Pronto" com zero, e cada uma tem Mostrar no 3D */
      var soltas = [];
      try {
        if (BIi.conectividade) {
          var jaAntes = {}; BIi.conectividade(c.estado, c.avaliarFam).soltas.forEach(function (q) { jaAntes[q.trecho + "|" + (q.ponta || "") + "|" + q.x + "|" + q.z] = 1; });
          BIi.conectividade(fim, c.avaliarFam).soltas.forEach(function (q) { if (!jaAntes[q.trecho + "|" + (q.ponta || "") + "|" + q.x + "|" + q.z]) soltas.push(q); });
        }
      } catch (e3) { soltas = []; }
      var pecas = arr(fim.instalacoes && fim.instalacoes.pecas).filter(function (k) { return ids[String(k.id)]; }).map(function (k) { return k.peca; });
      return { tubos: trs.length, metros: Math.round(metros * 100) / 100, conexoes: nC, dns: dns, pecas: pecas, pontasNovas: pontas, soltas: soltas, ids: Object.keys(ids) };   // hid:ok arredondamento a cm
    },
    /* FRENTE H8: o programa de necessidades da tela de cálculo (uso, dormitórios, população) — o volume da caixa proposta */
    _programa: function () { var HC = dep("HidCalcUI"); try { return HC && HC.programa ? HC.programa() : null; } catch (e) { return null; } },
    /* FRENTE H8 (21/10/2026): "MONTAR BARRILETE" — só o barrilete da caixa selecionada (ou de todas), com a mesma prévia e o mesmo
       cartão do Traçar (Enter aplica, um Ctrl+Z desfaz). O Traçar automaticamente já monta o barrilete junto; este é para quem pôs
       a caixa depois de traçar os ambientes */
    ID_BAR: "montar-barrilete", ID_CTX_BAR: "ctx-montar-barrilete",
    _caixaSel: function (c, uids) {
      var HBR = dep("HidBarrilete"); if (!HBR || !c) return null;
      var ids = arr(uids).map(function (u) { return String(u).replace(/^edit:/, ""); }), cxs = HBR.caixas(c.estado, c.avaliarFam).filter(function (x) { return ids.indexOf(x.id) >= 0; });
      return cxs.length ? cxs[0].id : null;
    },
    planejarBarrilete: function (opcoes) {
      opcoes = opcoes || {};
      var K = dep("HidKit"), BE = dep("BimEdit"), HBR = dep("HidBarrilete"), c = U._ctx();
      if (!HBR && typeof require === "function") { try { HBR = require("./hidbarrilete.js"); } catch (eR) { HBR = null; } }
      if (!K || !BE || !HBR || !c) return { ok: false, erro: "O motor do barrilete não carregou (js/hidbarrilete.js)." };
      var uids = opcoes.uids != null ? opcoes.uids : U._sel(c);
      var cxId = opcoes.caixa != null ? String(opcoes.caixa) : U._caixaSel(c, uids);
      var ops = HBR.anteriores(K.achatar(c.ops), cxId).map(function (idB) { return { op: "apagar", id: idB }; });
      var todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]);
      var RB = HBR.montar({ estado: BE.aplicar(todos), avaliarFam: c.avaliarFam, ops: todos, parametros: U.parametros(), caixa: cxId, pressao: true, oferta: true, programa: U._programa() });
      RB.ops.forEach(function (o) { ops.push(o); });
      var esc0 = { tipo: "barrilete", aparelhos: [], ambientes: [], erro: null };
      /* N23: nada traçado, mas com o que fazer (a caixa baixa demais: as bases de apoio com o Corrigir) — o cartão abre com as opções,
         em vez de só o erro (a caixa recém-posta no chão diz "eleve sobre a base de madeira ou metálica" e o Corrigir faz) */
      var comAcao = RB.pendencias.concat(RB.avisos).filter(function (p) { return p && p.acao && p.acao.tipo === "ops"; });
      if (!RB.ops.length && !comAcao.length) return { ok: false, erro: (RB.pendencias.concat(RB.avisos)[0] || {}).texto || "Nada a montar: nenhuma caixa d'água e nenhuma espera de água fria no modelo.", escopo: esc0, pendencias: RB.pendencias, avisos: RB.avisos };
      var rDnB = U._igualarDn(c, ops);
      var resumo = U._resumo(c, ops);
      if (rDnB && rDnB.ok) resumo.dnAjustados = rDnB.alterados.length;
      if (rDnB && rDnB.ok && rDnB.afMotivo) RB.pendencias.push({ chave: "ta.dn_agua_fria", texto: "Diâmetros de água fria não dimensionados: " + rDnB.afMotivo, elementos: [] });
      resumo.kits = 0; resumo.ambientes = 0; resumo.reaproveitadas = []; resumo.caixasNovas = []; resumo.piscinas = 0;
      var avisos = RB.avisos.slice(); if (RB.ligadas) avisos.unshift({ texto: arr(RB.decisoes).map(function (d) { return d.texto; }).join(" "), elementos: RB.caixas.map(function (x) { return x.id; }) });
      return { ok: true, ops: ops, resumo: resumo, avisos: avisos, pendencias: RB.pendencias.slice(), criterios: null, opcoes: 1, indice: 0, escopo: esc0, ambientes: [], redes: [], kits: [], piscinas: [], barrilete: RB, pressaoCores: U._juntarCores(RB), opsNaProposta: nOpsDe(c) };
    },
    /* N23 (23/10/2026) — pedido do Rogério: "colocou a caixa → conecta sozinha: barrilete, colunas, registros, extravasor, limpeza,
       boia". A caixa recém-posta abre a PRÉVIA do barrilete dela (o mesmo cartão: Enter aplica, Esc cancela, um Ctrl+Z desfaz); sem
       espera de água fria no modelo e com aparelhos, a prévia é o Traçar automaticamente inteiro (os ambientes + o barrilete). Outra
       prévia aberta não é atropelada. Devolve o que fez (para o teste) */
    RESERVATORIO: /^(ra-caixa-dagua|hid-caixa-dagua|hid-reservatorio-tanque)$/,
    aoColocarFamilia: function (d) {
      if (!d || !U.RESERVATORIO.test(String(d.famId)) || U._plano) return null;
      var c = U._ctx(); if (!c) return null;
      /* N23: com o automático DESLIGADO a caixa entra sozinha — o barrilete só com "Ligar esta peça" (ou Montar barrilete / Traçar) */
      if (!U._sincAuto()) { status("Caixa d'água posta sem instalação (Lançar automaticamente desligado neste projeto): selecione e use Ligar esta peça, ou o Traçar automaticamente."); return "manual"; }
      var P = U.planejarBarrilete({ caixa: String(d.id) });
      if (P && P.ok) { U._plano = P; U._planoUids = []; U._previa(P.ops); U._cardMostrar(P); status("Caixa d'água posta: a prévia do barrilete (" + P.resumo.tubos + " tubo(s)). Enter aplica, Esc cancela."); return "barrilete"; }
      if (U._aparelhosDe(c).length) { var T = U.tracarAuto({ todos: true }); return T && T.ok ? "tracar" : "nada"; }
      status("Caixa d'água posta. Ponha os aparelhos (ou trace os ambientes) e ela liga sozinha no Traçar automaticamente.");
      return "nada";
    },
    /* 15/11/2026 (Estância Montalvão: "a caixa não liga nas colunas AF-1/2/3"): com caixa d'água no modelo e coluna/espera de água fria ABERTA
       (traçada depois da caixa, ou desenhada à mão sem a marca "continua"), a prévia do barrilete abre sozinha — o mesmo cartão do Montar
       barrilete (Enter aplica, Esc cancela, um Ctrl+Z desfaz). Sem caixa, sem espera aberta, automático desligado ou outra prévia aberta: nada. */
    ligarCaixaPendente: function () {
      if (U._plano || !U._sincAuto()) return null;
      var c = U._ctx(), HBR = dep("HidBarrilete"); if (!c || !HBR || !HBR.caixas || !HBR.esperas) return null;
      try { if (!HBR.caixas(c.estado, c.avaliarFam).length || !HBR.esperas(c.estado, c.avaliarFam, c.ops).length) return null; } catch (eE) { return null; }
      var P = U.planejarBarrilete({});
      if (!P || !P.ok || !arr(P.ops).some(function (o) { return o && o.op === "trecho"; })) return null;   /* só com tubo a lançar (a caixa baixa, sem tubo, já foi dita pelo Traçar) */
      U._plano = P; U._planoUids = []; U._previa(P.ops); U._cardMostrar(P);
      status("Há coluna de água fria sem ligação à caixa d'água: a prévia do barrilete (" + P.resumo.tubos + " tubo(s)). Enter aplica, Esc cancela.");
      return P;
    },
    montarBarrilete: function (opcoes) {
      var c = U._ctx(); if (!c) { status("Abra o BIM para montar o barrilete."); return null; }
      status("Montar barrilete: calculando…");
      var P = U.planejarBarrilete(opcoes || {});
      U._plano = P; U._planoUids = [];
      if (!P.ok) { U.ultimo = { ok: false, erro: P.erro }; U._previa(null); U._cardMostrar(P); U._redesenhar(); status(P.erro); return P; }
      U._previa(P.ops); U._cardMostrar(P); if (P.pressaoCores) { U._pressaoPrevia = true; U.mostrarPressao(P.pressaoCores); }
      status("Prévia do barrilete: " + P.resumo.tubos + " tubo(s), " + P.resumo.conexoes + " conexão(ões). Enter aplica, Esc cancela.");
      return P;
    },
    /* ---------------- a tela da prévia: card flutuante + prévia translúcida no 3D/planta; Tab alterna; Enter aplica; Esc cancela */
    tracarAuto: function (opcoes) {
      opcoes = opcoes || {};
      var c = U._ctx(); if (!c) { status("Abra o BIM para traçar."); return null; }
      var uids = opcoes.uids != null ? opcoes.uids : U._sel(c);
      if (!arr(uids).length && !opcoes.todos) {
        var nAp = U._aparelhosDe(c).length;
        if (nAp && !U._confirmar("Nada selecionado.\n\nTraçar TODOS os ambientes com aparelhos (" + nAp + " aparelho(s))?\n\n(Para um cômodo só: clique no ambiente ou nos aparelhos e use Traçar automaticamente de novo.)")) { status("Traçar automaticamente: cancelado."); return null; }
      }
      /* "Refazer do zero" (o botão da fita, lembrado) vale para os comandos de Traçar; Ligar, Conectar e o Corrigir nunca apagam o que existe */
      if (opcoes.doZero == null) opcoes.doZero = !!opcoes.comBarra && !opcoes.curto && U.tracarDoZero();
      status("Traçar automaticamente: calculando o traçado…");
      /* ⚠ BARRA DE PORCENTAGEM (16/12/2026): pelos comandos do usuário (comBarra) o traçado roda em passos (planejarPassos) e a barra mostra
         o aparelho da vez — o "calculando…" parado fazia o cliente achar que o sistema travou. Sem tela (Node) ou com o gancho do teste,
         o caminho de sempre, síncrono (quem lê o retorno na hora continua recebendo o plano). */
      if (opcoes.comBarra && global.document && global.document.body && typeof U.perguntarFaltam !== "function") {
        if (U._tracando) { status("Traçar automaticamente: já está calculando — aguarde a barra terminar."); return { ok: false, emCurso: true }; }
        U._tracando = true;
        var ctl = { pedido: null, pode: null }, bar = U._barraTA(ctl);
        (global.HidTracoFora ? global.HidTracoFora.planejar : U.planejarPassosTentando)({ uids: uids, opcaoRota: opcoes.opcaoRota, refazerEditados: opcoes.refazerEditados, doZero: opcoes.doZero, _respostas: opcoes._respostas, _ctl: ctl }, bar.avisa).then(function (P2) { U._tracando = false; bar.fim(); U._depoisPlanejar(P2, P2 && P2.parado ? P2.escopo.aparelhos.map(function (id) { return "edit:" + id; }) : uids, opcoes); },
          function (e) { U._tracando = false; if (e && e.cancelado) { bar.some(); status("Traçado cancelado. Nada foi gravado."); return; } var t = "Traçar automaticamente não terminou: " + (e && e.message ? e.message : String(e)); bar.erro(t); status(t); });
        return { ok: true, emCurso: true };
      }
      return U._depoisPlanejar(U.planejarTentando({ uids: uids, opcaoRota: opcoes.opcaoRota, refazerEditados: opcoes.refazerEditados, doZero: opcoes.doZero, _respostas: opcoes._respostas }), uids, opcoes);
    },
    /* a barra do Traçar: um cartão fixo no alto da tela com UI.progresso (js/progresso.js); some sozinho ao terminar */
    _barraTA: function (ctl, o) {
      ctl = ctl || {}; o = o || {}; var d = global.document, el = d.createElement("div"), corpo = d.createElement("div"), p = null;
      el.setAttribute("data-hid", "ta-barra"); el.setAttribute("role", "status");
      el.style.cssText = "position:fixed;top:72px;left:50%;transform:translateX(-50%);z-index:9500;width:min(460px,92vw);background:var(--surface,#fff);border:1px solid var(--border,#d0d5dc);border-radius:10px;box-shadow:0 8px 28px rgba(0,0,0,.22);padding:10px 14px";
      d.body.appendChild(el); el.appendChild(corpo);
      /* ⚠ os dois botões ficam FORA do pedaço que a barra redesenha 4 vezes por segundo: dentro dele, o clique caía num botão que já tinha sido trocado */
      var bt = d.createElement("div"); bt.style.cssText = "display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap"; el.appendChild(bt);
      bt.innerHTML = '<button type="button" class="btn sm" data-hid-barra="melhor" disabled>Usar o que já ficou pronto</button><button type="button" class="btn sm" data-hid-barra="cancelar">Cancelar (Esc)</button>';
      var bM = bt.children[0], bC = bt.children[1], DICA = { nada: "Disponível quando o primeiro ambiente fechar.", parcial: "Para aqui e mostra a prévia dos ambientes já traçados. Os outros ficam como estavam.", melhor: "O traçado está inteiro. O sistema ainda tenta melhorar: pare quando quiser e fique com o melhor até aqui." };
      if (o.so === "cancelar") bM.style.display = "none";   /* a comparação não tem "o que já ficou pronto": a prévia de antes continua na tela */
      function pede(q, b, t) { if (ctl.pedido) return; ctl.pedido = q; bM.disabled = bC.disabled = true; b.textContent = t; }
      bM.title = DICA.nada; bM.onclick = function () { pede("melhor", bM, "Parando…"); }; bC.onclick = function () { pede("cancelar", bC, "Cancelando…"); };
      ctl.aoPoder = function (q) { if (ctl.pedido) return; bM.disabled = false; bM.title = DICA[q]; bM.textContent = q === "melhor" ? "Usar o melhor até aqui" : "Usar o que já ficou pronto"; };
      function esc27(ev) { if (ev.key === "Escape" && el.parentNode) { ev.preventDefault(); ev.stopPropagation(); pede("cancelar", bC, "Cancelando…"); } }
      d.addEventListener("keydown", esc27, true);
      try { if (global.UI && global.UI.progresso) p = global.UI.progresso(corpo, { titulo: o.titulo || "Traçando o projeto", etapas: o.etapas || [{ id: "ta", peso: 7, rotulo: "Traçado" }, { id: "mel", peso: 3, rotulo: "Procurando um traçado melhor" }] }); } catch (e) { p = null; }   // hid:ok pesos da barra (tela)
      function some(ms) { d.removeEventListener("keydown", esc27, true); bt.style.display = "none"; setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, ms || 0); }
      return {
        some: function () { if (p) p.fim(); some(0); },
        avisa: function (f, t) { if (o.etapas) { if (p) p.etapa(o.etapas[f >= 0.98 ? 1 : 0].id, f >= 0.98 ? 0.5 : f, t); else corpo.textContent = t; return; }   /* a barra da comparação tem as etapas dela */   // hid:ok frações da barra (tela)
           var m = /tentativa (\d+) de (\d+)/.exec(t); if (p) p.etapa(m ? "mel" : "ta", m ? (Number(m[1]) - 1 + f) / Number(m[2]) : f, t); else corpo.textContent = t + " · " + Math.round(f * 100) + "%"; },
        fim: function () { if (p) p.fim(); some(600); },   // hid:ok ms até a barra sumir (tela)
        erro: function (t) { if (p) p.erro(t); else corpo.textContent = t; some(6000); }   // hid:ok ms até o recado de erro sumir (tela)
      };
    },
    _depoisPlanejar: function (P, uids, opcoes) {
      opcoes = opcoes || {};
      if (opcoes.curto && P) { P.curto = true; P.titulo = "Ligar selecionados"; }
      if (opcoes.titulo && P) P.titulo = opcoes.titulo;
      if (P) P.doZero = !!opcoes.doZero;
      U._plano = P; U._planoUids = uids;
      if (!P.ok) { U.ultimo = { ok: false, erro: P.erro }; U._previa(null); U._cardMostrar(P); U._cardAbrir(); U._redesenhar(); status(P.erro); return P; }
      /* PONTOS-CHAVE: o projetista põe antes a caixa sifonada/ralo/CI/CG/TQ; o que está no modelo é destino FIXO (o motor reaproveita).
         Só cria caixa sifonada quando o ambiente não tem nenhuma — e ANTES avisa quais ambientes faltam */
      var falt = arr(P.faltam);
      if (falt.length && !opcoes.criarFaltantes) {
        var txF = "Faltam pontos: " + falt.map(function (f) { return f.ambiente + " sem caixa sifonada"; }).join("; ") + ".";
        /* na tela: o CARTÃO do Traçar com os dois botões; sem janela (Node) ou com o gancho do teste: a resposta vem síncrona */
        if (!(global.document && global.document.body) || typeof U.perguntarFaltam === "function") {
          if (!U._perguntarFaltam(txF)) return U._faltamPosicionar(P);
        } else {
          P.aguardando = "faltam"; U._plano = P; U._cardMostrar(P);
          status(txF + " Escolha no cartão: Posicionar eu mesmo ou Deixar o sistema criar.");
          return P;
        }
      }
      return U._mostrarPrevia(P);
    },
    _mostrarPrevia: function (P) {
      U._previa(P.ops);
      U._cardMostrar(P); U._cardAbrir();
      status("Prévia do traçado: " + P.resumo.tubos + " tubo(s), " + P.resumo.conexoes + " conexão(ões)" + (P.opcoes > 1 ? " — Tab alterna a opção (" + (P.indice + 1) + " de " + P.opcoes + ")" : (P.rapido ? " — Tab calcula as alternativas" : "")) + ". Enter aplica, Esc cancela.");
      return P;
    },
    /* "Posicionar eu mesmo": nada é gravado; o ambiente que falta é selecionado e enquadrado */
    _faltamPosicionar: function (P) {
      var falt = arr(P.faltam), txF = "Faltam pontos: " + falt.map(function (f) { return f.ambiente + " sem caixa sifonada"; }).join("; ") + ".";
      U._plano = null; U._previa(null); U._cardFechar();
      var uF = falt.map(function (f) { return "edit:" + f.ambienteId; });
      try { var bF = global.BIM; if (bF && bF.selecionar) bF.selecionar(uF); if (bF && bF.enquadrarUids) bF.enquadrarUids(uF); } catch (eF) {}
      U.ultimo = { ok: false, erro: txF }; status("Faltam pontos: posicione a caixa sifonada em " + falt.map(function (f) { return f.ambiente; }).join(", ") + " e trace de novo.");
      U._redesenhar(); P.cancelado = "posicionar"; P.aguardando = null; return P;
    },
    /* os dois botões do cartão "Faltam pontos": "posicionar" ou "criar" */
    resolverFaltam: function (escolha) {
      var P = U._plano; if (!P || P.aguardando !== "faltam") return null;
      if (escolha === "criar") { P.aguardando = null; P.criar = true; return U._mostrarPrevia(P); }
      return U._faltamPosicionar(P);
    },
    /* ---------------- TRAÇADO SÓ QUANDO A PESSOA PEDE (15/11/2026, pedido do Rogério)
       Colocar peça só insere a peça (o "partir tubo nas conexões" é geometria e continua). O traçado roda UMA vez, no botão
       "Traçar instalações": deste ambiente ou do projeto todo. Depois de traçado, mexer/adicionar peça NÃO retraça: aparece o aviso
       "Traçado desatualizado — Traçar de novo". O automático (U.ligado) segue existindo, desligado de fábrica. */
    _sigTracado: null, _avisouDesat: false, _ultimoAp: null,
    /* assinatura do que o traçado lê do modelo (aparelhos e ambientes; a do painel, js/hidcalcui.js, inclui as instalações e
       acusaria "mudou" a cada tubo desenhado) */
    _sigModelo: function (c) {
      c = c || U._ctx(); if (!c) return "";
      var o = { f: arr(c.estado.familias).map(function (f) { return [f.id, f.famId, f.tipoId, f.x, f.y, f.z, f.rotY, f.inst]; }),
                a: arr(c.estado.ambientes).map(function (a) { return [a.id, a.calc && a.calc.area, a.calc && a.calc.contorno]; }) };
      var t; try { t = JSON.stringify(o); } catch (e) { return String(nOpsDe(c)); }
      var h = 5381, i; for (i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0;   // hid:ok hash djb2 (identificação, não norma)
      return String(h) + ":" + t.length;
    },
    desatualizado: function () { if (U._sigTracado == null || U._plano) return false; var c = U._ctx(); return !!c && U._sigModelo(c) !== U._sigTracado; },
    _conferirDesatualizado: function () {
      var d = U.desatualizado();
      if (d && !U._avisouDesat) { U._avisouDesat = true; status("Traçado desatualizado: o modelo mudou depois do traçado. Use Traçar de novo (painel Instalações ou TA)."); U._redesenhar(); }
      if (!d) U._avisouDesat = false;
      return d;
    },
    _perguntarFaltam: function (txt) {
      if (typeof U.perguntarFaltam === "function") return !!U.perguntarFaltam(txt);
      if (typeof U.perguntar === "function") return !!U.perguntar(txt);
      try { if (global.confirm) return !!global.confirm(txt); } catch (e) {}
      return true;   /* sem janela (Node): segue; quem testa a pergunta injeta perguntarFaltam */
    },
    tracarProjeto: function (opcoes) { opcoes = opcoes || {}; opcoes.uids = []; opcoes.todos = true; return U.tracarAuto(opcoes); },
    tracarAmbiente: function (opcoes) {
      opcoes = opcoes || {};
      var c = U._ctx(); if (!c) { status("Abra o BIM para traçar."); return null; }
      var uids = opcoes.uids != null ? opcoes.uids : U._sel(c);
      if (!arr(uids).length && U._ultimoAp != null) uids = ["edit:" + U._ultimoAp];   /* nada selecionado: o ambiente do último aparelho posto */
      if (!arr(uids).length) { status("Traçar deste ambiente: clique no ambiente (ou num aparelho dele) e use de novo; ou escolha o projeto todo."); return null; }
      opcoes.uids = uids; opcoes.todos = true;
      return U.tracarAuto(opcoes);
    },
    /* o cômodo (de um aparelho dele) já tem traçado gerado no modelo? */
    _ambTracado: function (c, apId) {
      var K = dep("HidKit"), A = dep("HidAmbiente"); if (!K || !A || !c) return false;
      var M = A.membros(c.estado, c.avaliarFam, c.ops, String(apId).replace(/^edit:/, ""), null); if (!M) return false;
      var al = {}, vivo = {}; al[M.id] = 1; arr(M.fams).forEach(function (f) { al["amb" + f.id] = 1; });
      arr(c.estado.instalacoes && c.estado.instalacoes.trechos).forEach(function (t) { vivo[String(t.id)] = 1; });
      return K.achatar(c.ops).some(function (o) { return !!o && o.op === "trecho" && o.amb != null && al[String(o.amb)] && vivo[String(o.id)] && o.ambParte !== "limpar"; });
    },
    /* REFAZER SÓ ESTE AMBIENTE (26/12/2026, item C6): o cômodo inteiro do aparelho clicado, sempre com a prévia antes; os outros cômodos e a rede deles ficam */
    refazerAmbiente: function (uids, opcoes) {
      var c = U._ctx(), A = dep("HidAmbiente"); if (!c || !A) { status("Abra o BIM para traçar."); return null; }
      var e = U.escopo(c, uids), ids = {}; if (e.erro || !arr(uids).length) { status(e.erro || "Refazer só este ambiente: clique num aparelho dele e use de novo."); return null; }
      e.aparelhos.forEach(function (id) { var M = A.membros(c.estado, c.avaliarFam, c.ops, id, null); arr(M && M.fams).forEach(function (f) { ids[String(f.id)] = 1; }); });
      var o = { uids: Object.keys(ids).map(function (id) { return "edit:" + id; }), titulo: "Refazer só este ambiente", comBarra: true }; Object.keys(opcoes || {}).forEach(function (k) { o[k] = opcoes[k]; });
      return U.tracarAuto(o);
    },
    /* há destino (caixa sifonada, ralo, caixa de inspeção ou de gordura) que o USUÁRIO pôs — peça ou família sem marca de kit/ambiente gerado */
    _temDestinosUsuario: function (c) {
      var TIPOS = /^(caixa_sifonada|ralo_seco|ralo_sifonado|caixa_inspecao|caixa_gordura)$/, FAMS = /^hid-caixa-(gordura|inspecao)/;
      /* só o que o USUÁRIO pôs: fora os lotes de motor (origem hidkit/hidrede…) e as peças com marca de kit/ambiente */
      function achou(L) { return arr(L).some(function (o) { if (!o) return false; if (o.op === "lote") return !o.origem && achou(o.ops); return !o.kit && !o.amb && !o.ambParte && !o.origem && ((o.op === "peca" && TIPOS.test(String(o.peca))) || (o.op === "familia" && FAMS.test(String(o.famId)))); }); }
      return achou(c.ops);
    },
    /* ⚠ O TAB TEM VOLTA (revisão de 22/12/2026): ele replanejava sem a tentativa vencedora e sem as respostas da pessoa — o plano com 1 ponto a corrigir dava
       lugar a outros de 12 e 3 e não voltava mais. O plano que abriu o cartão fica guardado (`base`) e é ELE que volta na sua vez, sem recalcular. */
    _opcoesTab: function (P, opcao, extra) {
      var rp = P.replano || {}, o = { uids: U._planoUids, opcaoRota: opcao, perguntarManual: false }; Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
      if (P.doZero) o.doZero = true;
      if (rp.respostas) o._respostas = rp.respostas; if (rp.par) o._tentativa = rp.par; return o;
    },
    _replanejarTab: function (P, opcao, extra) {
      var base = P.base || P, N = U.planejar(U._opcoesTab(P, opcao, extra)); if (N && N.ok) { N.indice = opcao; N.replano = P.replano; N.base = base; N.doZero = P.doZero; }
      return N;
    },
    _mostrarOpcao: function (N) { if (U._plano && U._plano.curto) { N.curto = true; N.titulo = U._plano.titulo; } if (U._plano && U._plano.titulo) N.titulo = U._plano.titulo; U._plano = N; U._previa(N.ops); U._cardMostrar(N); return true; },
    /* OPÇÕES LADO A LADO (26/12/2026, item C2): calcula as que faltam, mede todas na mesma régua (js/hidopcoes.js) e põe a tabela no cartão. Nada é gravado: clicar numa
       opção só troca a prévia do 3D. As já calculadas ficam guardadas em P.comparacao; trocar entre elas não recalcula. */
    _podeComparar: function (P) { return !!(dep("HidOpcoes") && P && P.ok && !P.soCaimento && !P.simples && !P.parado && typeof P.alternar !== "function" && (P.opcoes > 1 || P.rapido) && !P.comparacao); },
    compararOpcoes: function () {
      var P = U._plano, H = dep("HidOpcoes"); if (!U._podeComparar(P) || U._tracando) return null;
      var naTela = !!(global.document && global.document.body), ctl = { pedido: null }, bar = naTela ? U._barraTA(ctl, { titulo: "Comparando as opções", so: "cancelar", etapas: [{ id: "ta", peso: 9, rotulo: "Opções" }, { id: "mel", peso: 1, rotulo: "Preços" }] }) : null;   // hid:ok pesos da barra (tela)
      U._tracando = true; U._ctlComparar = ctl; var planos = {}; planos[P.indice] = P; if (P.base && P.base.indice !== P.indice) planos[P.base.indice] = P.base;
      function falta() { var n = P.rapido && P.opcoes < 2 ? 2 : P.opcoes; for (var i = 0; i < n; i++) if (!planos[i]) return i; return -1; }   // hid:ok no modo rápido a 1ª conta diz quantas são
      function acabou(e) { U._tracando = false; U._ctlComparar = null; if (bar) { if (e && !e.cancelado) bar.erro("Comparar opções não terminou: " + (e.message || e)); else if (e) bar.some(); else bar.fim(); } if (e) status(e.cancelado ? "Comparação cancelada. A prévia continua a mesma." : "Comparar opções não terminou: " + (e.message || e)); }
      function proxima() {
        var i = falta(); if (i < 0) return Promise.resolve();
        var n = Math.max(2, P.opcoes), o = U._opcoesTab(P, i, P.rapido ? { rapido: false } : null); o._ctl = ctl;   // hid:ok compara a partir de duas
        return U.planejarPassos(o, function (f, t) { if (bar) bar.avisa((i + f) / n, "Opção " + (i + 1) + " de " + n + ". " + t); }).then(function (N) {
          if (!N || !N.ok) { if (i === 1 && P.rapido) { P.opcoes = 1; P.rapido = false; return null; } planos[i] = { falhou: true, erro: N && N.erro }; return proxima(); }
          if (P.rapido) { P.rapido = false; P.opcoes = N.opcoes; }   /* a contagem de verdade só sai com todas as estratégias */
          if (N.opcoes < 2) { P.opcoes = 1; return null; } N.replano = P.replano; N.base = P.base || P; N.indice = i; N.doZero = P.doZero; planos[i] = N; return proxima();
        });
      }
      return proxima().then(function () { if (bar) bar.avisa(0.98, "Medindo o custo no orçamento"); return U._basePreco(); }).then(function (base) {   // hid:ok fração da barra (tela)
        acabou(null); if (U._plano !== P) return null;   /* a pessoa aplicou ou fechou o cartão enquanto a conta rodava */
        var L = Object.keys(planos).map(Number).sort(function (a, b) { return a - b; }).map(function (i) { return planos[i]; }).filter(function (x) { return x && x.ok; });
        if (L.length < 2) { status("Só há um caminho possível para este traçado: não há o que comparar."); U._cardMostrar(P); return null; }   // hid:ok comparar pede duas
        return U._compararPlanos(P, L, base);
      })["catch"](function (e) { acabou(e || new Error("motivo desconhecido")); return null; });
    },
    _compararPlanos: function (P, L, base) {
      var H = dep("HidOpcoes"), BE = dep("BimEdit"), c = U._ctx(), OMU = global.OrcModeloUI; if (!c) return null;
      var M = L.map(function (N) { return H.medir({ plano: N, indice: N.indice, estado: BE.aplicar(c.ops.concat([{ op: "lote", id: "previa", ops: N.ops }])), avaliarFam: c.avaliarFam, custo: base ? { base: base, opcoes: OMU && OMU.opcoes ? OMU.opcoes() : {} } : null }); });
      var C = { planos: L, medidas: M, r: H.comparar(M), minis: H.mini(M), base: base ? (OMU && OMU.rotuloBase ? OMU.rotuloBase() : "base de preços carregada") : null };
      var el = global.document && global.document.getElementById && global.document.getElementById("hid-tracar"); if (el && el.style) el.style.width = "min(" + (L.length > 2 ? 560 : 470) + "px,calc(100vw - 32px))";   // hid:ok a tabela pede um cartão mais largo (px)
      L.forEach(function (N) { N.comparacao = C; N.opcoes = Math.max(N.opcoes, L.length); if (P.titulo) N.titulo = P.titulo; });
      U._cardMostrar(P); U._cardAbrir();
      /* ⚠ a janela do cartão é presa pela ESQUERDA (js/janflut.js): alargada, crescia para fora da tela, e a 2ª opção e o Cancelar sumiam */
      if (el && el.style && el.getBoundingClientRect && global.innerWidth) { var rT = el.getBoundingClientRect(), sai = rT.right + 16 - global.innerWidth; if (sai > 0) el.style.left = Math.max(8, rT.left - sai) + "px"; }   // hid:ok folga até a borda da tela (px)
      status("Opções lado a lado. Clique numa coluna para ver a opção no 3D; a indicada é a " + (M[C.r.indicada].indice + 1) + ": " + C.r.motivo + "."); return C;
    },
    /* a base do orçamento do programa; sem ela carregada, carrega (uma vez) e espera. Não veio: a comparação sai sem custo, dizendo isso */
    ESPERA_BASE_MS: 30000,   // hid:ok quanto a comparação espera a base de preços (ms)
    _basePreco: function () {
      var O = global.OrcModeloUI; if (!O || !O.base) return Promise.resolve(null);
      return new Promise(function (ok) {
        var b = null; try { b = O.base(); } catch (e) { b = null; } if (b || !O.carregarBase) { ok(b); return; }
        var t0 = Date.now(), fim = false; function sai(v) { if (fim) return; fim = true; ok(v); }
        try { O.carregarBase(function () { var v = null; try { v = O.base(); } catch (e) { v = null; } sai(v); }); } catch (e2) { sai(null); return; }
        (function olha() { if (fim) return; if (!O._carregando || Date.now() - t0 > U.ESPERA_BASE_MS) { var v = null; try { v = O.base(); } catch (e) { v = null; } sai(v); return; } setTimeout(olha, 250); })();   // hid:ok de quanto em quanto olha (ms)
      });
    },
    /* troca a prévia pela opção já calculada */
    verOpcao: function (i) { var C = U._plano && U._plano.comparacao; if (!C || !C.planos[i]) return false; if (C.planos[i] === U._plano) return true; status("Traçar automaticamente: opção " + (C.planos[i].indice + 1) + " no 3D."); return U._mostrarOpcao(C.planos[i]); },
    _comparacaoHtml: function (P) {
      var C = P.comparacao, H = dep("HidOpcoes"); if (!C || !H) return ""; var M = C.medidas, B = C.r.melhor, HD = dep("HidHidraulica");
      function v(x, c) { return Number(x).toFixed(c).replace(".", ","); }
      function linha(rot, k, f) { return '<div class="hidtr-cmp-r" role="row"><span role="rowheader">' + rot + "</span>" + M.map(function (m, i) { var t = f(m), b = arr(B[k]).indexOf(i) >= 0; return '<span role="cell" class="' + (b ? "melhor " : "") + (C.planos[i] === P ? "atual" : "") + '" data-hid-tr-cmp="' + k + i + '"' + (t.dica ? ' title="' + esc(t.dica) + '"' : "") + ">" + (t.ruim ? '<b class="ruim">' + esc(t.t) + "</b>" : "<b>" + esc(t.t) + "</b>") + (t.s ? "<small>" + esc(t.s) + "</small>" : "") + "</span>"; }).join("") + "</div>"; }
      var h = '<section class="hidtr-cmp" data-hid-tr-comparacao="' + M.length + '" style="--n:' + M.length + '" role="table" aria-label="Opções lado a lado"><div class="hidtr-cmp-r hidtr-cmp-cab" role="row"><span role="columnheader">Opções lado a lado</span>' + M.map(function (m, i) {
        var a = C.planos[i] === P; return '<button type="button" role="columnheader" data-hid-tr="cmp-ver" data-n="' + i + '" class="' + (a ? "atual" : "") + '" aria-pressed="' + a + '" title="Ver esta opção no 3D">' + C.minis[i] + "<b>" + (m.indice + 1) + ". " + esc(m.nome) + "</b><small>" + (a ? "No 3D agora" : "Ver no 3D") + "</small></button>"; }).join("") + "</div>";
      h += linha("Corrigir no traçado", "corrigir", function (m) { return { t: m.corrigir ? String(m.corrigir) : "nada", ruim: m.corrigir > 0 }; });
      h += linha("Choques", "choques", function (m) { return m.choques ? { t: m.choques.length ? String(m.choques.length) : "nenhum", ruim: m.choques.length > 0, dica: m.choques.map(function (q) { return q.texto; }).join("; ") } : { t: "não medido" }; });
      h += linha("Pior pressão", "pressao", function (m) { if (!m.pressao) return { t: "não medida", dica: "Sem caixa d'água ligada ao traçado não há pressão a calcular." }; var mc = HD && HD.kpaParaM ? HD.kpaParaM(m.pressao.pdin) : null; return { t: v(m.pressao.pdin, 1) + " kPa", s: "mínima " + v(m.pressao.pmin, 0) + " kPa", ruim: !m.pressao.ok, dica: (m.pressao.aparelho ? m.pressao.aparelho + ". " : "") + (mc != null ? v(mc, 2) + " mca" : "") }; });   // hid:ok casas do número na tela
      h += linha("Custo", "custo", function (m) { return m.custo ? { t: H.reais(m.custo.total), s: m.custo.semPreco.length ? m.custo.semPreco.length + " sem preço" : "", dica: m.custo.itens + " itens" + (m.custo.semPreco.length ? ". Sem preço na base: " + m.custo.semPreco.join("; ") : "") } : { t: "sem base" }; });
      h += linha("Conexões", "conexoes", function (m) { return { t: String(m.conexoes) }; }) + linha("Tubo", "metros", function (m) { return { t: v(m.metros, 1) + " m" }; });
      return h + '</section><p class="hidtr-cmp-ind" data-hid-tr-indicada="' + C.r.indicada + '">Indicada: <b>opção ' + (M[C.r.indicada].indice + 1) + "</b>. " + esc(C.r.motivo.charAt(0).toUpperCase() + C.r.motivo.slice(1)) + '.</p><p class="muted">' + (C.base ? "Custo direto, sem BDI, só do que a opção põe. " + esc(C.base) + "." : "Sem custo: a base de preços não carregou. Abra Tabelas de Preço, escolha o estado e compare de novo.") + " Na figura, o que muda entre as opções aparece forte.</p>";
    },
    alternarOpcao: function () {
      if (U._plano && U._plano.soCaimento) return false;
      var P = U._plano; if (!P || !P.ok) return false;
      if (typeof P.alternar === "function") return P.alternar();   /* a prévia do EDITAR TUBO (js/hideditarui.js) troca a própria opção */
      if (U._tracando) return false;
      if (P.comparacao) { var LC = P.comparacao.planos; return U.verOpcao((LC.indexOf(P) + 1) % LC.length); }   /* já calculadas: troca na hora */
      /* modo rápido: só a 1ª opção foi calculada — a primeira vez que o Tab é apertado calcula todas as estratégias (sob demanda) */
      if (P.rapido && P.opcoes < 2) {
        status("Traçar automaticamente: calculando as alternativas…");
        var Nf = U._replanejarTab(P, 1, { rapido: false });
        if (!Nf.ok || Nf.opcoes < 2) { status("Não há outra opção de traçado para este ambiente."); return false; }
        P.rapido = false; P.opcoes = Nf.opcoes;   /* a base volta na vez dela sem recalcular as estratégias */
        return U._mostrarOpcao(Nf);
      }
      if (P.opcoes < 2) return false;   // hid:ok só alterna com 2+ opções
      var prox = (P.indice + 1) % P.opcoes;
      status("Traçar automaticamente: opção " + (prox + 1) + " de " + P.opcoes + "…");
      if (P.base && P.base.indice === prox) return U._mostrarOpcao(P.base);
      var N = U._replanejarTab(P, prox);
      if (!N.ok) { status(N.erro); return false; }
      return U._mostrarOpcao(N);
    },
    aplicarTracado: function () {
      var P = U._plano, c = U._ctx(); if (!P || !P.ok || !c || P.aguardando) return null;
      if (P.soCaimento) { var uC = arr(U._planoUids); U.cancelarTracado(); return U.tracarAuto({ uids: uC, todos: !uC.length, comBarra: true }); }   /* o cartão era só a conta: o botão é o Traçar */
      if (U._ctlComparar) U._ctlComparar.pedido = "cancelar";   /* aplicou no meio da comparação: a conta para */
      if (P.pressaoCores) { U._pressaoPrevia = false; U._pressaoOps = null; }   /* aplicado: as cores ficam (são deste traçado); a próxima op as limpa */
      /* CRITÉRIO DE PROJETISTA: com PROIBIDO na prévia (o aparelho colado na janela, a ventilação sem saída…) o sistema não aplica
         calado — explica e pergunta; aplicar assim é decisão do RT */
      var Qd = P.criterios && P.criterios.contagem ? P.criterios.contagem.dura : 0;
      if (Qd && !U._confirmar("A prévia tem " + Qd + " PROIBIDO(s) de projetista:\n\n" + P.criterios.apontamentos.filter(function (a) { return a.gravidade === "dura"; }).slice(0, 4).map(function (a) { return "• " + a.titulo + ": " + a.texto; }).join("\n") +   // hid:ok até 4 itens no texto da pergunta
        "\n\nCorrija o modelo (mova o aparelho, a janela/porta ou use outra opção com Tab) e trace de novo.\n\nAplicar mesmo assim? (decisão do RT)")) { status("Traçado NÃO aplicado: há " + Qd + " proibido(s) de projetista na prévia."); return null; }
      if (nOpsDe(c) !== P.opsNaProposta) { U.cancelarTracado(); status("O modelo mudou depois da prévia: clique Traçar automaticamente de novo."); return null; }
      if (P.escopo && P.escopo.tipo === "corrigir" && !U._confirmarDn(c, P.ops, P.titulo || "Corrigir")) { status("Correção NÃO aplicada: os diâmetros desenhados ficam como estão."); return null; }
      U._previa(null); U._cardFechar();
      var ok = U._gravar(c, P.ops, P.prefixo || "hidtracar");
      U._plano = null;
      U.ultimo = { ok: ok, resumo: { kits: P.kits, removidos: [], ambientes: P.ambientes, redes: P.redes }, quando: new Date().getTime(), tracado: P.resumo, criterios: P.criterios || null };
      /* a PISCINA no mesmo clique: o bloco Piscina passa a mostrar este lançamento (sem relançar: a casa de máquinas fica
         "aceita" onde o plano pôs) e o documento único (memorial + lista de material + pranchas) abre junto */
      if (ok && arr(P.piscinas).length) { try { var PU = dep("HidPiscinaUI"); if (PU && PU.aposTracar) PU.aposTracar(P.piscinas); } catch (eP) {} }
      /* CRITÉRIO DE PROJETISTA depois do traçado: o painel Instalações já traz a lista do modelo inteiro (Mostrar no 3D / Corrigir) */
      try { var BUi = global.BimInstUI, c3 = U._ctx(); if (ok && BUi && BUi.criterios && c3) { BUi._crit = BUi.criterios(c3.estado, c3.avaliarFam); if (BUi.achadosCorr) BUi._achados = BUi.achadosCorr({ estado: c3.estado }); } } catch (eCr) {}
      /* traçado sobre um IFC de arquitetura: o IFC fica translúcido para ver a rede (js/biminstui.js aposTracarIfc, 06/11/2026) */
      try { var BUi2 = global.BimInstUI; if (ok && BUi2 && BUi2.aposTracarIfc) BUi2.aposTracarIfc(); } catch (eVi) {}
      if (P.limpar) { if (ok) { U._sigTracado = null; U._avisouDesat = false; } status(ok ? "Traçado apagado: " + P.textos.join("; ") + ". Louças e metais ficaram. Ctrl+Z volta tudo." : "O editor recusou apagar o traçado."); U._redesenhar(); return U.ultimo; }
      if (P.escopo && P.escopo.tipo === "caminho") { status(ok ? "Caminho apagado: " + P.textos.join("; ") + ". Ctrl+Z volta tudo." : "O editor recusou apagar o caminho."); U._redesenhar(); return U.ultimo; }
      if (P.escopo && P.escopo.tipo === "corrigir") { status(ok ? "Correção aplicada: " + arr(P.textos).join("; ") + ". Ctrl+Z desfaz tudo." : "O editor recusou a correção."); try { var BUc = global.BimInstUI; if (ok && BUc && BUc.verificarSistemas) BUc.verificarSistemas(); } catch (eV) {} U._redesenhar(); return U.ultimo; }
      status(ok ? "Traçado aplicado: " + P.resumo.tubos + " tubo(s) (" + String(P.resumo.metros).replace(".", ",") + " m), " + P.resumo.conexoes + " conexão(ões), " + P.resumo.kits + " kit(s), " + P.resumo.ambientes + " ambiente(s)" + (P.resumo.pontasNovas.length ? " — " + P.resumo.pontasNovas.length + " ponta(s) solta(s)" : ", nenhuma ponta solta") + (arr(P.resumo.caixasNovas).length ? ". Criei a caixa sifonada " + P.resumo.caixasNovas.join(", ") : "") + ". Ctrl+Z desfaz tudo." : "O editor recusou o traçado.");
      if (ok) { U._sigTracado = U._sigModelo(); U._avisouDesat = false; }   /* traçado feito: daqui em diante, mexer nas peças só avisa "desatualizado" */
      U._redesenhar();
      /* a caixa já estava no modelo e o traçado deixou coluna aberta (o barrilete não entrou): oferece o barrilete */
      if (ok && !P.barrilete && !(P.escopo && P.escopo.tipo === "corrigir")) { try { U.ligarCaixaPendente(); } catch (eLc) {} }
      return U.ultimo;
    },
    /* a caixa "Desconsiderar o que já existe" do cartão: recalcula a PRÉVIA do mesmo pedido; não muda o botão da fita */
    trocarDoZero: function (v) {
      var P = U._plano; if (!P || U._tracando) return false; var uids = U._planoUids, t = P.titulo; U._previa(null);
      U.tracarAuto({ uids: uids, todos: true, doZero: !!v, comBarra: true, titulo: t }); return true;
    },
    _temTubos: function () { var c = U._ctx(), S = { agua_fria: 1, agua_quente: 1, esgoto: 1, ventilacao: 1 }; return !!c && arr(c.estado.instalacoes && c.estado.instalacoes.trechos).some(function (t) { return t && S[t.sistema]; }); },
    /* "Refazer também" do cartão: o mesmo pedido, sem manter o que foi ajustado à mão. Só troca a PRÉVIA: quem grava é o Aplicar */
    refazerAjustados: function () {
      var P = U._plano; if (!P || !P.ok) return false; var uids = U._planoUids;
      U._previa(null); U.tracarAuto({ uids: uids, todos: true, refazerEditados: true, doZero: !!P.doZero, comBarra: true });
      return true;
    },
    /* Corrigir: tira o aparelho duplicado (e o kit dele, se tiver) num lote e refaz a prévia */
    removerDuplicado: function (id) {
      var K = dep("HidKit"), BE = dep("BimEdit"), c = U._ctx(); if (!c || !id || !K || !BE) return false;
      var ops = [{ op: "apagar", id: String(id) }], est2 = BE.aplicar(c.ops.concat(ops));
      K.reconciliar({ estado: est2, avaliarFam: c.avaliarFam, ops: c.ops }).forEach(function (a) { if (a.acao === "remover" && a.famInst === String(id)) a.ops.forEach(function (o) { ops.push(o); }); });
      U._previa(null);
      var ok = U._gravar(c, ops, "hiddup");
      status(ok ? "Aparelho duplicado " + id + " removido (Ctrl+Z desfaz). Refazendo a prévia…" : "O editor recusou remover " + id + ".");
      if (ok) { var uids = arr(U._planoUids).filter(function (u) { return String(u).replace(/^edit:/, "") !== String(id); }); U.tracarAuto({ uids: uids, todos: true }); }
      return ok;
    },
    /* Mostrar no 3D o apontamento da prévia (os tubos ainda não gravados aparecem na prévia translúcida; o obstáculo é selecionado) */
    critMostrar: function (i) {
      var P = U._plano, a = P && P.criterios && P.criterios.apontamentos[i], b = global.BIM; if (!a) return false;
      var uids = (a.obstaculo ? [a.obstaculo] : []).concat(a.ids).map(function (id) { return "edit:" + id; });
      try { if (b && b.selecionar) b.selecionar(uids); } catch (e1) {}
      try { if (b && b.enquadrarUids) b.enquadrarUids(uids); } catch (e2) {}
      status(a.titulo + ": " + a.texto);
      return true;
    },
    /* Mostrar no 3D a ponta solta da prévia (componente de problema, js/problemacard.js, quando carregado) */
    soltaMostrar: function (i) {
      var P = U._plano, q = P && P.resumo && arr(P.resumo.soltas)[i], b = global.BIM, PC = global.ProblemaCard; if (!q) return false;
      var feito = false;
      try { if (PC && PC.mostrarNo3D) { PC.mostrarNo3D([q.trecho]); feito = true; } } catch (e0) {}
      if (!feito) { var uids = ["edit:" + q.trecho]; try { if (b && b.selecionar) b.selecionar(uids); } catch (e1) {} try { if (b && b.enquadrarUids) b.enquadrarUids(uids); } catch (e2) {} }
      status("Ponta solta: " + q.trecho + (q.continua ? " (marcada como espera, mas não é espera permitida)" : ""));
      return true;
    },
    /* FRENTE H6: Mostrar no 3D os elementos de uma pendência/aviso do cartão (o aquecedor, o ambiente, a janela do terminal) */
    avisoMostrar: function (i) {
      var x = arr(U._avisosCard)[i], b = global.BIM; if (!x) return false;
      var uids = arr(x.o.elementos).map(function (id) { return "edit:" + id; });
      try { if (b && b.selecionar) b.selecionar(uids); } catch (e1) {}
      try { if (b && b.enquadrarUids) b.enquadrarUids(uids); } catch (e2) {}
      status(x.o.texto);
      return true;
    },
    /* FRENTE H6: Corrigir de uma pendência/aviso — "ops": grava o lote da correção (um Ctrl+Z desfaz) e refaz a prévia; "dn": aumenta o
       DN dos trechos da PRÓPRIA prévia (ainda não gravados) e redesenha */
    avisoCorrigir: function (i) {
      var x = arr(U._avisosCard)[i], P = U._plano, c = U._ctx(); if (!x || !x.o.acao || !P || !P.ok || !c) return false;
      var ac = x.o.acao;
      if (ac.tipo === "dn") {
        var n = 0; arr(ac.mudancas).forEach(function (m) { P.ops.forEach(function (o) { if (o && o.op === "trecho" && String(o.id) === String(m.id) && Number(o.dn) < Number(m.para)) { o.dn = m.para; n++; } }); });
        P.pendencias = P.pendencias.filter(function (q) { return q !== x.o; }); P.avisos = P.avisos.filter(function (q) { return q !== x.o; });
        U._previa(P.ops); U._cardMostrar(P);
        status(n ? "Corrigido na prévia: " + ac.texto + ". Enter aplica." : "Nada a mudar: os trechos já têm o DN.");
        return n > 0;
      }
      /* o que as tentativas automáticas não resolveram: leva a pessoa ao ponto e diz o que fazer ali (nada é gravado) */
      if (ac.tipo === "guia") { U.avisoMostrar(i); status("Corrigir: " + ac.texto); try { if (global.UI && global.UI.toast) global.UI.toast(ac.texto, "info"); } catch (eG) {} return true; }
      if (ac.tipo !== "ops" || !arr(ac.ops).length) return false;
      U._previa(null);
      var ok = U._gravar(c, ac.ops, "hidgas");
      status(ok ? "Corrigido: " + ac.texto + " (Ctrl+Z desfaz). Refazendo a prévia…" : "O editor recusou a correção (" + ac.texto + ").");
      if (ok) U.tracarAuto({ uids: U._planoUids || [], todos: true });
      return ok;
    },
    cancelarTracado: function () { if (U._ctlComparar) U._ctlComparar.pedido = "cancelar"; U._previa(null); U._cardFechar(); U._plano = null; if (U._pressaoPrevia) { U._pressaoPrevia = false; U.mostrarPressao(null); } return true; },
    /* ============ PRESSÃO EM CORES (14/11/2026, pedido do Rogério): verde / amarelo / vermelho em cada ponto (esfera sobre o aparelho)
       e trecho (a cor da verificação, js/biminstui.js _corVerif) — js/hidpressaocores.js. Fica no 3D até "Limpar cores" ou a próxima conferência. */
    _juntarCores: function (RB) {
      var Ps = arr(RB && RB.pressao).filter(function (x) { return x && x.cores; }); if (!Ps.length) return null;
      var out = { pontos: [], cores: {}, contagem: { verde: 0, amarelo: 0, vermelho: 0, pendente: 0 }, sugestoes: [], caixas: [] };
      Ps.forEach(function (x) {
        out.caixas.push(x.caixa);
        arr(x.cores.pontos).forEach(function (p) { out.pontos.push(p); });
        Object.keys(x.cores.cores || {}).forEach(function (k) { out.cores[k] = x.cores.cores[k]; });
        ["verde", "amarelo", "vermelho", "pendente"].forEach(function (k) { out.contagem[k] += Number(x.cores.contagem && x.cores.contagem[k]) || 0; });
        arr(x.sugestoes).forEach(function (sg) { out.sugestoes.push(sg); });
      });
      return out;
    },
    _conferirCoresVelhas: function () {
      if (!U._pressaoAtual || U._pressaoPrevia) return false;
      if (global.HidVistaCalcUI && global.HidVistaCalcUI.ligada) return false;   /* a vista de cálculo refaz as cores sozinha: limpar aqui apagaria a tela a cada edição */
      var b = B(), n = null; try { n = b && b.editarOps ? b.editarOps().length : null; } catch (e) { n = null; }
      if (n == null) return false;
      if (U._pressaoOps == null) { U._pressaoOps = n; return false; }   /* recém-aplicado: as cores são deste modelo */
      if (n === U._pressaoOps) return false;
      U._pressaoAtual = null; U._pressaoOps = null;
      setTimeout(function () { U.mostrarPressao(null); status("Cores de pressão limpas: o modelo mudou — use \"Pressão em cores\" de novo."); }, 0);
      return true;
    },
    mostrarPressao: function (pc) {
      var UI = global.BimInstUI, HX = global.HidPressaoCores ? global.HidPressaoCores.HEX : {};
      U._pressaoAtual = pc || null;
      /* REVISÃO A5: as cores valem para ESTE modelo — a assinatura (nº de ops) é guardada; qualquer op depois (cota, volume, rede) as limpa */
      try { var bA = B(); U._pressaoOps = pc && bA && bA.editarOps ? bA.editarOps().length : null; } catch (eA) { U._pressaoOps = null; }
      if (!UI) return pc;
      UI._corVerif = pc ? pc.cores : null;
      UI._marcasPressao = pc ? pc.pontos.filter(function (p) { return p.cor && p.pos; }).map(function (p) { return { id: p.famInst, x: p.pos.x, y: p.pos.y, z: p.pos.z, cor: HX[p.cor] || p.cor, texto: p.motivo }; }) : null;
      try { var b = B(); if (b && b.editarReconstruir) b.editarReconstruir(); } catch (e) {}
      return pc;
    },
    /* "Pressão em cores" (Propriedades da caixa): a conferência no modelo COMO ESTÁ (o barrilete refeito só na conta, nada gravado) */
    conferirPressao: function (cxId) {
      var K = dep("HidKit"), BE = dep("BimEdit"), HBR = dep("HidBarrilete"), c = U._ctx(); if (!K || !BE || !HBR || !c) return null;
      var opsA = HBR.anteriores(K.achatar(c.ops), cxId).map(function (idB) { return { op: "apagar", id: idB }; }), todos = c.ops.concat([{ op: "lote", id: "previa", ops: opsA }]);
      var RB = HBR.montar({ estado: BE.aplicar(todos), avaliarFam: c.avaliarFam, ops: todos, parametros: U.parametros(), caixa: cxId, pressao: true, oferta: false, programa: U._programa() });
      var pc = U._juntarCores(RB); U.mostrarPressao(pc);
      if (!pc) { status("Pressão em cores: sem pontos calculados (a caixa precisa de barrilete e aparelhos ligados)."); return null; }
      status("Pressão: " + pc.contagem.verde + " ponto(s) verde(s), " + pc.contagem.amarelo + " amarelo(s), " + pc.contagem.vermelho + " vermelho(s)." + (pc.sugestoes.length ? " " + pc.sugestoes[0].texto : ""));
      return pc;
    },
    _pressaoHtml: function (pc) {
      var H = global.HidPressaoCores ? global.HidPressaoCores.HEX : {}, ORD = { vermelho: 0, amarelo: 1, pendente: 2, verde: 3 };   // hid:ok ordem da lista na tela
      function bola(c) { return '<span aria-hidden="true" style="display:inline-block;width:10px;height:10px;border-radius:50%;background:' + (H[c] || "#999") + ';margin-right:4px;vertical-align:middle"></span>'; }
      var h = '<p data-hid-tr-pressao="' + pc.contagem.verde + "/" + pc.contagem.amarelo + "/" + pc.contagem.vermelho + '"><b>Pressão nos pontos:</b> ' + ["verde", "amarelo", "vermelho"].concat(pc.contagem.pendente ? ["pendente"] : []).map(function (k) { return bola(k) + pc.contagem[k] + " " + k; }).join(" · ") + "</p>";
      var ps = pc.pontos.filter(function (p) { return p.cor; }).sort(function (a, b) { return ORD[a.cor] - ORD[b.cor]; });
      if (ps.length) h += '<details data-hid-tr-pontos' + (pc.contagem.vermelho ? " open" : "") + '><summary>Cada ponto</summary><ul style="list-style:none;padding-left:0">' + ps.slice(0, U.MAX_AVISOS * 3).map(function (p) { return '<li data-cor="' + p.cor + '" title="' + esc("mínima: " + (p.fontePmin || "") + (p.fontePmax ? "; máxima: " + p.fontePmax : "")) + '">' + bola(p.cor) + esc(p.famInst + ": " + p.motivo) + "</li>"; }).join("") + "</ul></details>";   // hid:ok passo do campo / tamanho da lista na tela
      pc.sugestoes.forEach(function (sg) { h += '<p data-hid-tr-sug="' + sg.tipo + '" class="' + (sg.tipo === "pressurizador" && !sg.modelo ? "hid-pend" : "") + '">' + esc(sg.texto) + "</p>"; });
      h += '<p><button type="button" class="btn sm" data-hid-tr="conectar" title="Liga os aparelhos que ainda estão sem tubo (o Traçar automaticamente só neles)">Conectar aparelhos soltos</button></p>';
      return h;
    },
    /* CONECTAR (pedido do Rogério): os aparelhos com a água SEM ligação (conector livre na rede) → o Traçar automaticamente só neles */
    soltos: function (c) {
      c = c || U._ctx(); var I = dep("BimInst"); if (!c || !I) return [];
      var R = null; try { R = I.rede(c.estado, c.avaliarFam); } catch (e) { R = null; }
      var livres = {}; arr(R && R.conectoresLivres).forEach(function (k) { if (k && k.sistema === "agua_fria") livres[String(k.famInst)] = 1; });
      return U._aparelhosDe(c).map(function (x) { return String(x && x.id != null ? x.id : x).replace(/^edit:/, ""); }).filter(function (id) { return livres[id]; });
    },
    conectarSoltos: function () {
      var c = U._ctx(); if (!c) return null;
      var ids = U.soltos(c);
      if (!ids.length) { status("Conectar: todos os aparelhos já estão ligados."); return { ok: true, ids: [] }; }
      if (U._plano) { U._previa(null); U._cardFechar(); U._plano = null; }
      status("Conectar: ligando " + ids.length + " aparelho(s) solto(s).");
      return U.tracarAuto({ uids: ids.map(function (id) { return "edit:" + id; }), todos: true });
    },

    _previa: function (ops, o) { var b = B(); try { if (b && b.editarPreviaInst) b.editarPreviaInst(ops && ops.length ? ops : null, o || { sistemas: true }); } catch (e) {} U._previaPlanta(ops); },
    /* a PRÉVIA nas PLANTAS abertas (o 3D tem a dele, no js/bim.js): os tubos e as peças do lote, translúcidos, por cima do desenho */
    _previaPlanta: function (ops) {
      var d = global.document, P2 = global.Bim2D, IC = global.BimInstCon, BIi = dep("BimInst"); if (!d || !P2 || !IC || !IC.noDesenho) return;
      [].slice.call(d.querySelectorAll("g[data-hidtr-previa]")).forEach(function (g) { if (g.parentNode) g.parentNode.removeChild(g); });
      if (!ops || !ops.length) return;
      var cxP = (U._plano && U._plano.resumo && U._plano.resumo.caixaPosta) || {};   /* a caixa d'água que o Traçar pôs entra com o tamanho dela, não como um pontinho */
      var ids = []; try { ids = P2.plantasAbertas() || []; } catch (e) { ids = []; }
      ids.forEach(function (vid) {
        var svg = d.querySelector('.bim-tela[data-vista="' + vid + '"] .d2-vista-tela svg'), def = null; try { def = P2.def(vid); } catch (e) {}
        if (!svg || !def) return;
        var NS = "http://www.w3.org/2000/svg", g = d.createElementNS(NS, "g"), n = 0;
        g.setAttribute("data-hidtr-previa", "1"); g.setAttribute("style", "pointer-events:none"); g.setAttribute("opacity", "0.75");
        function no(p) { try { return IC.noDesenho(def, p); } catch (e) { return null; } }
        var HC2 = dep("HidCores"), corDe = function (s) { if (U._plano && U._plano.limpar) return "#d93025"; return (HC2 && s && HC2.doSistema(s)) || "#38bdf8"; };
        function el(tag, at) { var e = d.createElementNS(NS, tag); Object.keys(at).forEach(function (k) { e.setAttribute(k, at[k]); }); g.appendChild(e); n++; }
        ops.forEach(function (o) {
          if (!o) return;
          if (o.op === "trecho" && o.p1 && o.p2) {
            var a = no(o.p1), b = no(o.p2), w = Math.max(num0(o.dn) / 1000, 0.025);   // hid:ok DN em mm → m; traço mínimo de 2,5 cm para aparecer
            if (!a || !b) return;
            if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) < w / 2) el("circle", { cx: a.x, cy: a.y, r: w / 2 + 0.01, fill: corDe(o.sistema), stroke: "#0b5d80", "stroke-width": 0.01 });   // hid:ok contorno do tubo vertical (m)
            else el("line", { x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke: corDe(o.sistema), "stroke-width": w, "stroke-linecap": "round" });
          } else if ((o.op === "peca" || o.op === "familia") && isFinite(num0(o.x))) {
            var q = no({ x: o.x, y: num0(o.y), z: o.z }), r = o.op === "peca" ? num0(((BIi && BIi.PECAS[o.peca]) || {}).r) || 0.05 : (cxP.id === o.id && num0(cxP.raio)) || 0.08;   // hid:ok marca da família proposta (8 cm)
            if (q) el("circle", { cx: q.x, cy: q.y, r: r, fill: "rgba(56,189,248,.35)", stroke: "#0b5d80", "stroke-width": 0.015 });   // hid:ok contorno da marca (m)
          }
        });
        if (n) svg.appendChild(g);
      });
    },
    /* a única decisão da pessoa no Traçar (pedido 261) */
    _perguntaHtml: function (Q) {
      var f = Q.fracos.slice(0, U.MAX_AVISOS).map(function (x) { return x.nome + ": " + num0(x.p).toFixed(1).replace(".", ",") + " kPa, precisa de " + num0(x.min).toFixed(1).replace(".", ","); });
      var h = '<div class="hidtr-perg" data-hid-tr-pergunta="' + esc(Q.caixa) + '"><p><b>' + (Q.op ? "Posso subir a caixa d'água " + U._m2(Q.subir) + " m?" : "A caixa d'água está baixa.") + "</b></p><p>" + (f.length ? "Falta pressão: " + esc(f.join("; ")) : "Falta pressão na rede") + (f.length ? " kPa." : ".") + (Q.op ? " Com o fundo da caixa a " + U._m2(Q.y) + " m a pressão atende." : "") + (Q.teto != null ? " Isso passa do limite de " + U._m2(Q.teto) + " m que você pôs para ela." : "") + "</p>";
      if (Q.motivo) h += '<p class="hidtr-erro" data-hid-tr-semsubir>Não achei solução sem subir a caixa: ' + esc(Q.motivo) + ".</p>";
      return h + '<div class="hidtr-perg-bt">' + (Q.op ? '<button type="button" class="btn sm' + (Q.teto != null ? "" : " primary") + '" data-hid-tr="caixa-subir">Subir a caixa ' + U._m2(Q.subir) + " m</button>" : "") + (Q.motivo ? "" : '<button type="button" class="btn sm' + (Q.op && Q.teto == null ? "" : " primary") + '" data-hid-tr="caixa-nao" title="Aumenta o tubo onde a pressão se perde; não bastando, põe um pressurizador do catálogo">Não, resolver sem subir</button>') + "</div></div>";
    },
    _cardHtml: function (P) {
      var NOMES = { esgoto: "Esgoto", agua_fria: "Água fria", agua_quente: "Água quente", ventilacao: "Ventilação", pluvial: "Pluvial" };
      var h = '<div class="hidtr-cab"><b>' + esc(P.titulo || "Traçar automaticamente") + '</b><button type="button" data-hid-tr="cancelar" title="Cancelar (Esc)" aria-label="Fechar">×</button></div>';
      if (P.aguardando === "faltam") {
        h = '<div class="hidtr-cab"><b>Faltam pontos</b><button type="button" data-hid-tr="cancelar" title="Cancelar" aria-label="Fechar">×</button></div>';
        h += '<p data-hid-tr-faltam>Estes ambientes não têm caixa sifonada no modelo:</p><ul data-hid-tr-faltam-lista>' + arr(P.faltam).map(function (f) { return "<li>" + esc(f.ambiente) + " — sem caixa sifonada</li>"; }).join("") + "</ul>";
        h += '<p class="muted">Posicione a caixa à mão (ela vira o destino fixo do ambiente) ou deixe o sistema criar uma — e o cartão final diz "Criei".</p>';
        return h + '<div class="hidtr-bt"><button type="button" class="btn sm" data-hid-tr="faltam-posicionar">Posicionar eu mesmo</button><button type="button" class="btn sm primary" data-hid-tr="faltam-criar">Deixar o sistema criar</button></div>';
      }
      if (!P.ok) return h + '<p class="hidtr-erro" data-hid-tr-erro>' + esc(P.erro) + '</p><div class="hidtr-bt"><button type="button" class="btn sm" data-hid-tr="cancelar">Fechar</button></div>';
      if (P.soCaimento) return h + U._caimentoHtml(P.caimento, true) + '<p class="muted">A conta usa a linha reta e o caminho pelos cantos, com o caimento mínimo de norma. Nada foi gravado.</p><div class="hidtr-bt"><button type="button" class="btn sm primary" data-hid-tr="aplicar">Traçar (Enter)</button><button type="button" class="btn sm" data-hid-tr="cancelar">Fechar (Esc)</button></div>';
      if (P.simples) {   /* apagar o caminho: só o que sai, quem fica sem ligação e os dois botões */
        h += '<p data-hid-tr-resumo>' + (P.limpar ? "Sai o que está em vermelho, " + esc(P.onde) + ":" : "O que está em vermelho sai (o tubo que passa por um tê é só encurtado):") + '</p><ul>' + arr(P.textos).map(function (t) { return "<li><b>" + esc(t) + "</b></li>"; }).join("") + "</ul>";
        if (arr(P.avisos).length) h += '<ul data-hid-tr-avisos>' + P.avisos.map(function (t) { return '<li class="hid-pend">' + esc(t) + "</li>"; }).join("") + "</ul>";
        if (P.limpar) h += '<p class="hidtr-ok" data-hid-tr-fica>Ficam as louças, os metais, a caixa d\'água e as caixas e ralos que você pôs.</p>' + (arr(P.aMao).length ? '<p data-hid-tr-amao="' + P.aMao.length + '">' + (P.aMao.length === 1 ? "1 destes tubos foi desenhado" : P.aMao.length + " destes tubos foram desenhados") + ' à mão. <button type="button" class="btn sm" data-hid-tr="limpar-manter">Manter o que desenhei</button></p>' : P.manterAMao ? '<p class="muted">Os tubos desenhados à mão ficam.</p>' : "");
        return h + '<div class="hidtr-bt"><button type="button" class="btn sm primary" data-hid-tr="aplicar">Apagar (Enter)</button><button type="button" class="btn sm" data-hid-tr="cancelar">Cancelar (Esc)</button></div>';
      }
      var R = P.resumo;
      h += '<p data-hid-tr-resumo class="hidtr-nums">' + [[R.tubos, "tubo(s)"], [String(R.metros).replace(".", ","), "m de tubo"], [R.conexoes, "conexão(ões)"], [R.ambientes, "ambiente(s)"]].map(function (x) { return "<span><b>" + x[0] + "</b> " + x[1] + "</span>"; }).join(" ") + "</p>";
      if (P.zero) h += '<p class="hidtr-parado" data-hid-tr-zero="' + P.zero.tubos + '"><b>Refeito do zero.</b> Ao aplicar, ' + (P.zero.tubos === 1 ? "sai 1 tubo que existe" : "saem os " + P.zero.tubos + " tubos que existem") + " hoje" + (P.zero.aMao.length ? " (" + P.zero.aMao.length + " " + (P.zero.aMao.length === 1 ? "desenhado" : "desenhados") + " à mão)" : "") + ". Louças e metais ficam.</p>";
      if (!P.curto && !P.barrilete && !(P.escopo && P.escopo.tipo === "corrigir") && (P.doZero || U._temTubos())) h += '<label class="hidtr-zero"><input type="checkbox" data-hid-tr-dozero' + (P.doZero ? " checked" : "") + "> Desconsiderar o que já existe (refazer do zero)</label>";
      if (R.caixaPosta) h += '<p class="hidtr-ok" data-hid-tr-caixa="' + esc(R.caixaPosta.id) + '">' + esc(R.caixaPosta.texto) + "</p>";
      if (P.comparacao) h += U._comparacaoHtml(P);
      else if (U._podeComparar(P)) h += '<p class="hidtr-cmp-bt"><button type="button" class="btn sm" data-hid-tr="comparar" title="Calcula os outros caminhos possíveis e põe lado a lado: tubo, conexões, choques, custo do orçamento e pressão no pior ponto">Comparar opções</button><span class="muted">' + (P.opcoes > 1 ? P.opcoes + " caminhos possíveis" : "Outros caminhos, lado a lado") + "</span></p>";
      if (P.pergunta) h += U._perguntaHtml(P.pergunta);
      var iTopo = h.length;   /* a resposta do "não" entra no lugar da pergunta, à vista (abaixo) */
      if (P.incompleto) h += '<p class="hidtr-erro" data-hid-tr-incompleto="' + (P.aCorrigir || arr(P.invariantes).length) + '">Traçado INCOMPLETO: ' + (P.aCorrigir || arr(P.invariantes).length) + ' ponto(s) a corrigir, listados abaixo. Você pode aplicar o que ficou pronto e corrigir depois.</p>';
      if (P.parado) h += '<p class="hidtr-parado" data-hid-tr-parado="' + P.parado.length + '"><b>Parei a seu pedido.</b> ' + (P.parado.length === 1 ? "Ficou" : "Ficaram") + " sem traçar: " + P.parado.map(function (x) { return esc(x.nome) + (x.tinha ? " (o traçado anterior continua)" : ""); }).join("; ") + '. Depois de aplicar, clique num aparelho de cada um com o botão direito e use Traçar automaticamente.</p>';
      if (P.tentativas) h += '<p class="' + (P.tentativas.serviu ? "hidtr-ok" : "muted") + '" data-hid-tr-tentativas="' + P.tentativas.feitas.length + '">' + esc(P.tentativas.texto) + "</p>";
      var HCc = dep("HidCores");
      h += '<ul class="hidtr-dn">' + Object.keys(R.dns).map(function (k) { return '<li><i style="background:' + ((HCc && HCc.doSistema(k)) || "#999") + '" aria-hidden="true"></i>' + esc(NOMES[k] || k) + " <span>DN " + R.dns[k].join(", ") + "</span></li>"; }).join("") + "</ul>";
      if (P.pressaoCores) h += U._pressaoHtml(P.pressaoCores);   /* a pressão logo abaixo do resumo (antes dos avisos, que cortavam a seção) */
      if (R.reaproveitadas.length) h += '<p class="hidtr-ok" data-hid-tr-reaproveita>Aproveitado do que você já pôs: ' + R.reaproveitadas.map(function (x) { return esc(x.id) + " (" + esc(x.papel) + ")"; }).join("; ") + ".</p>";
      if (R.caixasNovas.length) h += '<p class="muted">Caixa sifonada nova: ' + esc(R.caixasNovas.join(", ")) + ".</p>";
      if (R.substituidas) h += '<p class="muted" data-hid-tr-refeito="' + R.substituidas + '">Refazer: ' + R.substituidas + " peça(s) do traçado anterior saem neste lote e dão lugar ao novo (um Ctrl+Z volta tudo).</p>";
      var tF = U._foraTexto(P.fora); if (tF) h += '<p class="' + (tF.ok ? "hidtr-fora" : "hidtr-erro") + '" data-hid-tr-fora="' + P.fora.itens.length + '">' + esc(tF.texto) + "</p>";
      /* "Pronto" SÓ com zero pontas soltas (verificador de conectividade); senão a lista de onde estão, com Mostrar no 3D */
      var nS = Math.max(R.pontasNovas.length, arr(R.soltas).length);
      h += '<p class="' + (nS ? "hidtr-erro" : "hidtr-ok") + '" data-hid-tr-pontas="' + nS + '">' + (nS ? nS + " ponta(s) solta(s) — o traçado NÃO está pronto:" : (P.incompleto ? "Nenhuma ponta solta no que foi traçado." : "Pronto: nenhuma ponta solta.")) + "</p>";
      if (arr(R.soltas).length) h += '<ul class="hidtr-soltas" data-hid-tr-soltas>' + R.soltas.slice(0, U.MAX_AVISOS * 2).map(function (q, i) { return '<li class="hid-pend">' + esc(q.trecho + " (" + (NOMES[q.sistema] || q.sistema || "") + ") em " + [q.x, q.y, q.z].map(function (v) { return String(Math.round(num0(v) * 100) / 100).replace(".", ","); }).join("; ") + (q.continua ? " — marcada como espera, mas não é espera permitida" : "")) + ' <button type="button" class="btn sm ghost" data-hid-tr="solta-ver" data-n="' + i + '">Mostrar no 3D</button></li>'; }).join("") + "</ul>";   // hid:ok arredondamento a cm
      h += U._caimentoHtml(P.caimento);   /* o que não cabe, com o número e o que mudar */
      /* a nota do critério de projetista e os apontamentos (proibido primeiro), com Mostrar */
      if (P.criterios) {
        var Q = P.criterios, rotG = { dura: "PROIBIDO", alerta: "Alerta", sugestao: "Sugestão" };
        h += '<p data-hid-tr-crit="' + Q.nota + '" class="' + (Q.contagem.dura ? "hidtr-erro" : (Q.apontamentos.length ? "" : "hidtr-ok")) + '">Qualidade do traçado: <b>' + Q.nota + "/100</b> (" + esc(Q.conceito) + ")" + (Q.apontamentos.length ? " — " + Q.apontamentos.length + " apontamento(s) de projetista:" : " — nada que um projetista estranharia.") + "</p>";
        if (Q.apontamentos.length) h += '<ul class="hidtr-crit">' + Q.apontamentos.slice(0, U.MAX_AVISOS * 2).map(function (a, i) {
          return '<li class="' + (a.gravidade === "dura" ? "hid-pend" : "") + '" title="' + esc(a.porque + " Fonte: " + a.fonte) + '"><b>' + rotG[a.gravidade] + " · " + esc(a.titulo) + ":</b> " + esc(a.texto) + ' <button type="button" class="btn sm ghost" data-hid-tr="crit-ver" data-n="' + i + '">Mostrar</button></li>';
        }).join("") + "</ul>";
      }
      /* FRENTE H6: o achado com CORRIGIR (as ops da NBR 13103 — trocar o tipo, a altura, lançar a tomada; o aumento de DN da água quente)
         e com MOSTRAR (os elementos no 3D) — o padrão da casa: o que é + Corrigir + Mostrar no 3D */
      U._avisosCard = P.pendencias.filter(function (p) { return !(P.pergunta && p.chave === "bar.pressao_baixa"); }).map(function (p) { return { o: p, k: "pend" }; }).concat(P.avisos.map(function (a) { return { o: a, k: "aviso" }; }));
      var av = U._avisosCard.map(function (x, i) { return { t: x.o.texto, k: x.k, acao: x.o.acao || null, i: i, els: arr(x.o.elementos), feito: !!x.o.corrigido, topo: !!x.o.topo, info: U.INFORMA.test(String(x.o.chave || "")) }; });
      function botoes(a) { return (a.acao && a.acao.tipo === "refazer" ? ' <button type="button" class="btn sm ghost" data-hid-tr="refazer" title="' + esc(a.acao.texto) + '">Refazer também</button>' : "") + (a.acao && (a.acao.tipo === "ops" || a.acao.tipo === "dn" || a.acao.tipo === "guia") ? ' <button type="button" class="btn sm" data-hid-tr="av-corrigir" data-n="' + a.i + '" title="' + esc(a.acao.texto || "") + '">Corrigir</button>' : "") + (a.els.length ? ' <button type="button" class="btn sm ghost" data-hid-tr="av-ver" data-n="' + a.i + '">Mostrar no 3D</button>' : ""); }
      /* o que tem CORRIGIR (o aparelho duplicado) vem antes e aberto, com o botão */
      av.filter(function (a) { return a.acao && a.acao.tipo === "remover"; }).forEach(function (a) { h += '<p class="hidtr-erro" data-hid-tr-dup="' + esc(a.acao.id) + '">' + esc(a.t) + ' <button type="button" class="btn sm" data-hid-tr="remover" data-id="' + esc(a.acao.id) + '">Corrigir: ' + esc(a.acao.texto) + "</button></p>"; });
      av = av.filter(function (a) { return !(a.acao && a.acao.tipo === "remover"); });
      /* o que tem Corrigir vem primeiro (a lista corta no fim) */
      av.sort(function (a, b) { return (/^A corrigir/.test(b.t) ? 1 : 0) - (/^A corrigir/.test(a.t) ? 1 : 0) || (b.acao ? 1 : 0) - (a.acao ? 1 : 0) || a.i - b.i; });
      /* dois grupos: o que pede decisão fica aberto; o que só conta como foi feito fica recolhido, com o texto em três linhas (clicar abre) */
      function grupo(L, rot, aberto, atr) {
        if (!L.length) return "";
        var vis = L.slice(0, U.MAX_AVISOS * 2);
        return "<details" + (aberto ? " open" : "") + " " + atr + "><summary>" + rot + " (" + L.length + ")</summary><ul>" + vis.map(function (a) { return '<li class="' + (a.k === "pend" ? "hid-pend" : "") + '" data-hid-tr-aviso="' + a.i + '"><span class="hidtr-tx">' + esc(a.t) + "</span>" + botoes(a) + "</li>"; }).join("") + "</ul>" + (L.length > vis.length ? '<p class="muted">E mais ' + (L.length - vis.length) + ". Todos aparecem no painel Instalações depois de aplicar.</p>" : "") + "</details>";
      }
      var topo = av.filter(function (a) { return a.topo; }).map(function (a) { return '<div class="hidtr-perg" data-hid-tr-resposta><p>' + esc(a.t) + "</p>" + botoes(a) + "</div>"; }).join("");
      if (topo) { h = h.slice(0, iTopo) + topo + h.slice(iTopo); av = av.filter(function (a) { return !a.topo; }); }
      var feitos = av.filter(function (a) { return a.feito; }), infos = av.filter(function (a) { return !a.feito && a.info; }); av = av.filter(function (a) { return !a.feito && !a.info; });
      var pede = function (a) { return a.k === "pend" || !!a.acao && /^(ops|dn|guia|refazer)$/.test(a.acao.tipo); };
      h += grupo(feitos, "Corrigi sozinho", true, "data-hid-tr-corrigi") + grupo(av.filter(pede), "Precisa de você", true, "data-hid-tr-avisos") + grupo(infos, "Para conferir na obra", false, "data-hid-tr-conferir") + grupo(av.filter(function (a) { return !pede(a); }), "Como foi feito", av.length <= U.MAX_AVISOS / 2, "data-hid-tr-feito");
      if (P.opcoes > 1 && !P.comparacao) h += '<p class="muted" data-hid-tr-opcao>Opção ' + (P.indice + 1) + " de " + P.opcoes + ' — <button type="button" class="btn sm ghost" data-hid-tr="opcao">Tab: outra opção</button></p>';
      var nDura = P.criterios && P.criterios.contagem ? P.criterios.contagem.dura : 0;
      h += '<div class="hidtr-bt"><button type="button" class="btn sm primary" data-hid-tr="aplicar"' + (nDura ? ' data-hid-tr-dura="' + nDura + '" title="Há proibido(s) de projetista: aplicar pede confirmação (decisão do RT)">Aplicar com proibido (RT)' : ">Aplicar (Enter)") + '</button><button type="button" class="btn sm" data-hid-tr="cancelar">Cancelar (Esc)</button></div>';
      return h;
    },
    /* CARTÃO CURTO ("Ligar selecionados"): ficam o resumo, o que impede ou muda o Aplicar (traçado incompleto, ponta solta, aparelho duplicado, proibido) e os botões; o resto entra recolhido */
    _encurtar: function (el) {
      var d = el.ownerDocument, det = d.createElement("details"), sm = d.createElement("summary"), bt = el.querySelector(".hidtr-bt"), nAv = el.querySelectorAll("[data-hid-tr-aviso]").length;
      if (!bt) return;
      det.setAttribute("data-hid-tr-detalhes", "1"); sm.textContent = "Avisos e detalhes" + (nAv ? " (" + nAv + " aviso(s))" : ""); det.appendChild(sm);
      [].slice.call(el.children).forEach(function (n) {
        if (n === bt || n.matches(".hidtr-cab,.hidtr-cmp,.hidtr-cmp-ind,.hidtr-cmp-bt,[data-hid-tr-resumo],[data-hid-tr-caixa],[data-hid-tr-incompleto],[data-hid-tr-dup],.hidtr-erro,[data-hid-tr-soltas]")) return;
        if (n.tagName === "DETAILS") n.removeAttribute("open");
        det.appendChild(n);
      });
      if (det.children.length > 1) el.insertBefore(det, bt);
    },
    _cardMostrar: function (P) {
      var d = global.document; if (!d || !d.body) return;
      var el = d.getElementById("hid-tracar");
      if (!el) {
        el = d.createElement("div"); el.id = "hid-tracar"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Traçar automaticamente — prévia");
        el.style.cssText = "position:fixed;right:16px;top:120px;z-index:100000;width:min(360px,calc(100vw - 32px));max-height:70vh;overflow:auto;background:var(--surface,#fff);color:var(--texto,#1a1a1a);border:1px solid var(--border,#c3d0df);border-radius:10px;box-shadow:0 10px 28px rgba(0,0,0,.22);padding:0 12px;font-size:12.5px;line-height:1.45";
        el.addEventListener("click", function (ev) {
          var tx = ev.target && ev.target.closest ? ev.target.closest(".hidtr-tx") : null; if (tx) { tx.classList.toggle("aberto"); return; }
          var b = ev.target && ev.target.closest ? ev.target.closest("[data-hid-tr]") : null; if (!b) return;
          var a = b.getAttribute("data-hid-tr");
          if (a === "faltam-criar") U.resolverFaltam("criar"); else if (a === "faltam-posicionar") U.resolverFaltam("posicionar"); else if (a === "aplicar") U.aplicarTracado(); else if (a === "opcao") U.alternarOpcao(); else if (a === "comparar") U.compararOpcoes(); else if (a === "cmp-ver") U.verOpcao(Number(b.getAttribute("data-n"))); else if (a === "remover") U.removerDuplicado(b.getAttribute("data-id"));
          else if (a === "crit-ver") U.critMostrar(Number(b.getAttribute("data-n")));
          else if (a === "solta-ver") U.soltaMostrar(Number(b.getAttribute("data-n")));
          else if (a === "refazer") U.refazerAjustados();
          else if (a === "caixa-subir") U.responderCaixa("subir"); else if (a === "caixa-nao") U.responderCaixa("nao");
          else if (a === "limpar-manter") U.apagarTracado({ uids: U._planoUids, manterAMao: true });
          else if (a === "cai-ver") U.caimentoMostrar(Number(b.getAttribute("data-n")), b.getAttribute("data-j") != null ? Number(b.getAttribute("data-j")) : null);
          else if (a === "conectar") U.conectarSoltos();
          else if (a === "av-ver") U.avisoMostrar(Number(b.getAttribute("data-n"))); else if (a === "av-corrigir") U.avisoCorrigir(Number(b.getAttribute("data-n"))); else U.cancelarTracado();
        });
        el.addEventListener("change", function (ev) { if (ev.target && ev.target.hasAttribute && ev.target.hasAttribute("data-hid-tr-dozero")) U.trocarDoZero(ev.target.checked); });
        d.body.appendChild(el);
        if (!d.getElementById("hid-tracar-css")) {
          var st = d.createElement("style"); st.id = "hid-tracar-css";
          st.textContent = "#hid-tracar .hidtr-cab{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}#hid-tracar .hidtr-cab button{background:transparent;border:0;font-size:18px;line-height:1;cursor:pointer;color:inherit;min-width:28px;min-height:28px}" +
            "#hid-tracar p{margin:4px 0}#hid-tracar ul{margin:2px 0 4px;padding-left:18px}#hid-tracar .hidtr-ok{color:var(--ok,#1f7a3a)}#hid-tracar .hidtr-parado{padding:8px 10px;border-radius:8px;background:var(--surface-2,rgba(127,127,127,.1))}#hid-tracar .hidtr-erro{color:var(--erro,#b42318);font-weight:600}" +
            "#hid-tracar .hidtr-bt{display:flex;gap:8px;justify-content:flex-end;margin-top:8px}#hid-tracar .hid-pend{color:var(--erro,#b42318)}" +
            /* a barra e os botões ficam presos e OPACOS: o texto rolava por cima do título */
            "#hid-tracar>.jn-barra{margin:0 -12px 8px;z-index:3;background-color:var(--surface,#fff);background-image:linear-gradient(var(--surface-2,#f1f5f9),var(--surface-2,#f1f5f9))}#hid-tracar.jn-adotada>.hidtr-cab{display:none}#hid-tracar:not(.jn-adotada){padding-top:8px}" +
            "#hid-tracar>.hidtr-bt{position:sticky;bottom:0;z-index:2;margin:10px -12px 0;padding:8px 12px;background:var(--surface,#fff);border-top:1px solid var(--border,#d9e2ec)}" +
            "#hid-tracar .hidtr-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:2px 0 8px}#hid-tracar .hidtr-nums span{background:var(--surface-2,#f1f5f9);border-radius:8px;padding:6px 4px;text-align:center;font-size:11px;line-height:1.25}#hid-tracar .hidtr-nums b{display:block;font-size:16px;font-variant-numeric:tabular-nums}" +
            "#hid-tracar .hidtr-perg{margin:8px 0;padding:10px 12px;border-radius:8px;border:1px solid var(--accent,#0e6fb8);background:var(--surface-2,#f1f5f9)}#hid-tracar .hidtr-perg-bt{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}" +
            "#hid-tracar .hidtr-zero{display:flex;gap:6px;align-items:center;margin:6px 0;cursor:pointer}#hid-tracar .hidtr-dn{list-style:none;padding:0;display:flex;flex-wrap:wrap;gap:4px 12px}#hid-tracar .hidtr-dn i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}#hid-tracar .hidtr-dn span{opacity:.75}" +
            "#hid-tracar details{border-top:1px solid var(--border,#d9e2ec);margin-top:6px;padding-top:4px}#hid-tracar summary{cursor:pointer;font-weight:600;min-height:28px;display:flex;align-items:center}#hid-tracar details li{margin:0 0 8px}#hid-tracar details .btn{margin-top:2px}" +
            "#hid-tracar [data-hid-tr-feito] .hidtr-tx{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;cursor:pointer}#hid-tracar [data-hid-tr-feito] .hidtr-tx.aberto{display:block}" +
            "#hid-tracar .hidtr-cai{list-style:none;padding:0;margin:4px 0}#hid-tracar .hidtr-cai>li{--c:var(--ok,#1f7a3a);border:1px solid var(--border,#d9e2ec);border-left:4px solid var(--c);border-radius:8px;padding:8px 10px;margin:0 0 8px}#hid-tracar .hidtr-cai>.hidtr-cai-nao{--c:var(--erro,#b42318)}#hid-tracar .hidtr-cai>.hidtr-cai-justo,#hid-tracar .hidtr-cai>.hidtr-cai-sob_laje{--c:#b45309}#hid-tracar .hidtr-cai>.hidtr-cai-sem_destino{--c:var(--muted,#64748b)}" +
            "#hid-tracar .hidtr-ccab{display:flex;justify-content:space-between;align-items:center;gap:8px}#hid-tracar .hidtr-chip{color:var(--c);border:1px solid var(--c);border-radius:999px;padding:0 8px;font-size:11px;font-weight:600;white-space:nowrap}#hid-tracar .hidtr-cbar{position:relative;display:block;height:8px;border-radius:4px;background:var(--surface-2,#e8eef5);margin:8px 0 2px}#hid-tracar .hidtr-cbar i{display:block;height:100%;border-radius:4px;background:var(--c)}#hid-tracar .hidtr-cbar u{position:absolute;top:-3px;width:2px;height:14px;margin-left:-2px;background:var(--text,#1a1a1a)}" +
            "#hid-tracar .hidtr-cmp{margin:8px 0 6px;border:1px solid var(--border,#d9e2ec);border-radius:10px;overflow:hidden}#hid-tracar .hidtr-cmp-r{display:grid;grid-template-columns:84px repeat(var(--n),minmax(0,1fr));align-items:stretch;border-top:1px solid var(--border,#e5ebf2)}#hid-tracar .hidtr-cmp-cab{border-top:0}#hid-tracar .hidtr-cmp-r>span{padding:6px 8px;display:flex;flex-direction:column;justify-content:center;font-variant-numeric:tabular-nums;min-width:0}#hid-tracar .hidtr-cmp-r>span:first-child{color:var(--muted,#64748b);font-size:11.5px}#hid-tracar .hidtr-cmp b{font-weight:600;overflow-wrap:anywhere}#hid-tracar .hidtr-cmp small{font-size:11px;opacity:.75}" +
            "#hid-tracar .hidtr-cmp .melhor b{color:var(--ok,#1f7a3a)}#hid-tracar .hidtr-cmp .ruim{color:var(--erro,#b42318)}#hid-tracar .hidtr-cmp span.atual{background:var(--surface-2,#f1f5f9)}#hid-tracar .hidtr-cmp button{display:flex;flex-direction:column;gap:2px;text-align:left;font:inherit;font-size:12px;line-height:1.3;color:inherit;background:transparent;border:0;border-top:3px solid transparent;padding:6px 8px;cursor:pointer;min-width:0}#hid-tracar .hidtr-cmp button svg{width:100%;height:auto;display:block}#hid-tracar .hidtr-cmp button.atual{background:var(--surface-2,#f1f5f9);border-top-color:var(--accent,#0e6fb8)}#hid-tracar .hidtr-cmp button:hover{background:var(--surface-2,#f1f5f9)}#hid-tracar .hidtr-cmp button:focus-visible{outline:2px solid var(--accent,#0e6fb8);outline-offset:-2px}#hid-tracar .hidtr-cmp-bt{display:flex;align-items:center;gap:10px}" +
            "#hid-tracar .hidtr-cnum{display:flex;justify-content:space-between;font-size:11px;font-variant-numeric:tabular-nums}#hid-tracar .hidtr-cmu{font-weight:600;margin-top:6px}#hid-tracar .hidtr-cai ul{margin-bottom:0}";
          d.head.appendChild(st);
        }
      }
      el.innerHTML = U._cardHtml(P);
      if (P.curto && P.ok) U._encurtar(el);
      el.style.display = "block";
      /* JANELAS (js/janflut.js): arrastar, pílula, maximizar, posição lembrada; os "ver" (crit/solta/av) minimizam o cartão */
      try { if (global.JanelasFlut && JanelasFlut.adotar) JanelasFlut.adotar(el, { tipo: "hid-tracar", palco: true, titulo: P.titulo || "Traçar automaticamente", aoFechar: function () { U.cancelarTracado(); }, localizar: '[data-hid-tr="crit-ver"],[data-hid-tr="solta-ver"],[data-hid-tr="av-ver"],[data-hid-tr="cai-ver"]' }); } catch (eJ) {}
      if (el.classList && el.classList.contains("jn-adotada")) { var fx = el.querySelector(".hidtr-cab [data-hid-tr]"); if (fx) fx.parentNode.removeChild(fx); }   /* o × é o da barra */
      if (U._cardDe !== P) { el.scrollTop = 0; U._cardDe = P; }   /* cartão novo começa do alto (ficava a rolagem do anterior) */
      U._teclasTracado(true);
      /* a planta se redesenha sozinha (trocar de vista, zoom, a op de outra frente): enquanto o cartão está aberto, a prévia
         volta para a planta que ficou sem ela */
      if (!U._tPrevPlanta && global.setInterval) U._tPrevPlanta = global.setInterval(function () {
        var dd = global.document, P2 = global.Bim2D; if (!U._plano || !U._plano.ok || !dd || !P2) return;
        var falta = false; try { (P2.plantasAbertas() || []).forEach(function (vid) { var sv = dd.querySelector('.bim-tela[data-vista="' + vid + '"] .d2-vista-tela svg'); if (sv && !sv.querySelector("g[data-hidtr-previa]")) falta = true; }); } catch (e) {}
        if (falta) U._previaPlanta(U._plano.ops);
      }, U.REPINTAR_MS);
    },
    REPINTAR_MS: 600,   // hid:ok de quanto em quanto a prévia confere a planta (ms)
    /* o cartão novo abre aberto: o "Mostrar" do anterior tinha minimizado a janela, e o traçado seguinte nascia escondido na pílula da barra de baixo */
    _cardAbrir: function () { try { if (global.JanelasFlut && JanelasFlut.abertas().some(function (j) { return j.tipo === "hid-tracar" && j.estado === "min"; })) JanelasFlut.restaurar("hid-tracar"); } catch (e) {} },
    _cardFechar: function () { var d = global.document, el = d && d.getElementById("hid-tracar"); if (el) el.style.display = "none"; U._teclasTracado(false); if (U._tPrevPlanta) { global.clearInterval(U._tPrevPlanta); U._tPrevPlanta = null; } },
    _teclasTracado: function (on) {
      var d = global.document; if (!d || !global.addEventListener) return;
      if (!U._kTr) U._kTr = function (e) {
        var el = d.getElementById("hid-tracar"); if (!el || el.style.display === "none") return;
        var t = e.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "")) return;
        var k = e.key;
        if (k !== "Tab" && k !== "Enter" && k !== "Escape") return;
        e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        if (U._plano && U._plano.aguardando === "faltam") { if (k === "Escape") U.resolverFaltam("posicionar"); return; }
        if (k === "Tab") U.alternarOpcao(); else if (k === "Enter") { if (U._plano && U._plano.ok) U.aplicarTracado(); else U.cancelarTracado(); } else U.cancelarTracado();
      };
      if (on && !U._kTrOn) { global.addEventListener("keydown", U._kTr, true); U._kTrOn = true; }
      if (!on && U._kTrOn) { global.removeEventListener("keydown", U._kTr, true); U._kTrOn = false; }
    },
    /* ---------------- a fita: Instalações › Projeto inteligente; aba Modificar | Aparelhos; atalho TA (js/biminstui.js registrarP12 chama) */
    ID_AMB: "tracar-ambiente", ID_PROJ: "tracar-projeto", ID_CMD: "tracar-auto", ID_CTX: "ctx-tracar-auto", ATALHO: "TA",
    registrar: function (reg, R) {
      R = R || global.BimRibbon; if (!R || !reg) return false;
      var cmd = { id: U.ID_CMD, rotulo: "Traçar\nautomaticamente", icone: "link", grande: true, dica: "Gera os tubos sozinho: o kit de cada aparelho que ainda não tem, a caixa sifonada (aproveita a que você pôs), a ventilação, o ramal DN 100 e a água pela parede; com a linha da rede, liga nela. Selecione o ambiente ou os aparelhos (nada selecionado = todos). Mostra a prévia antes de aplicar; Tab alterna a opção; um Ctrl+Z desfaz (atalho TA)." };
      var cmdBar = { id: U.ID_BAR, rotulo: "Montar\nbarrilete", icone: "link", dica: "Com a caixa d'água no modelo: a saída com registro e a ventilação, o barrilete no ático descendo até cada espera de água fria, a coluna com registro, o extravasor, a limpeza e a boia; confere a pressão (NBR 5626). Selecione a caixa (nada = todas). O Traçar automaticamente já faz isto junto." };
      var cmdAmb = { id: U.ID_AMB, rotulo: "Traçar\nneste ambiente", icone: "link", dica: "Traça as instalações só do ambiente selecionado (ou do último aparelho posto). Colocar peça não traça sozinho: o traçado roda quando você pede." };
      var cmdProj = { id: U.ID_PROJ, rotulo: "Traçar\no projeto todo", icone: "link", dica: "Traça de uma vez todos os aparelhos do projeto (kits, caixa sifonada, ventilação, rede, barrilete). Os pontos-chave que você já posicionou são o destino fixo." };
      var cmdZero = { id: U.ID_ZERO, rotulo: "Refazer\ndo zero", icone: "ciclo", tipo: "alterna", persistente: true, dica: "Ligado: o Traçar desconsidera os tubos que já existem, do sistema e os desenhados à mão, e calcula tudo de novo. Louças, metais, caixa d'água e as caixas que você pôs ficam. Desligado: o Traçar aproveita o que existe. A prévia mostra quantos tubos saem antes de aplicar." };
      try { R.acrescentar("instalacoes", "Instalações", "Projeto inteligente", [cmd, cmdAmb, cmdProj, cmdZero, cmdBar]); if (R.setAtivo) R.setAtivo(U.ID_ZERO, U.tracarDoZero()); } catch (e) {}
      reg[U.ID_ZERO] = function (q) { U.ligarDoZero(q && q.ligado != null ? q.ligado : !U.tracarDoZero()); return true; };
      try { R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-apagar-tracado", rotulo: "Apagar\ntraçado", icone: "lixeira", dica: "Tira os tubos, conexões e registros de água, esgoto e ventilação e deixa as louças e os metais. Vale para o que está selecionado (tubos ou ambientes); sem seleção, para o projeto inteiro. Um cartão conta o que sai antes de apagar e um Ctrl+Z volta tudo." }]); } catch (e) {}
      /* ⚠ o botão das louças entra por AQUI: o grupo do hidro carrega depois da fita pronta, e o registro direto na casca nunca chegava a rodar */
      try { if (global.HidLoucaPresa) global.HidLoucaPresa.registrar(reg, R, global.Gestao); } catch (eLp) {}
      reg["hid-apagar-tracado"] = function () { U.apagarTracado(); return true; };
      try { if (global.BimDisciplinas && BimDisciplinas.declarar) BimDisciplinas.declarar(["hid-apagar-tracado", U.ID_ZERO], "hidraulica"); } catch (eDs4) {}
      reg[U.ID_AMB] = function () { U.tracarAmbiente({ comBarra: true }); return true; };
      reg[U.ID_PROJ] = function () { U.tracarProjeto({ comBarra: true }); return true; };
      reg[U.ID_CMD] = function () { U.tracarAuto({ comBarra: true }); return true; };
      reg[U.ID_BAR] = function () { U.montarBarrilete(); return true; };
      try { R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-ligar-selecao", rotulo: "Ligar selecionados", icone: "link", dica: "Selecione as peças (Ctrl+clique soma) e clique: os tubos de todas saem das bocas e entram na mesma rede, com uma só prévia. Enter aplica, Esc cancela e um Ctrl+Z desfaz." }]); } catch (e) {}
      reg["hid-ligar-selecao"] = function () { U.ligarSelecionados(); return true; };
      try { R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-apagar-caminho", rotulo: "Apagar caminho", icone: "lixeira", dica: "Selecione duas peças (Ctrl+clique soma): os tubos entre elas ficam destacados e um cartão diz o que sai antes de apagar. Um Ctrl+Z volta tudo." }]); } catch (e) {}
      reg["hid-apagar-caminho"] = function () { U.apagarCaminho(); return true; };
      try { R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-religar", rotulo: "Apagar e religar", icone: "link", dica: "Selecione o trecho do meio de um chanfro ou desvio (ou um joelho dele): ele sai e os dois tubos de fora se encontram. No esgoto, só com o caimento mínimo e peça de até 45° no plano. Um Ctrl+Z volta tudo." }]); } catch (e) {}
      reg["hid-religar"] = function () { U.apagarEReligar(); return true; };
      try { if (global.BimDisciplinas && BimDisciplinas.declarar) BimDisciplinas.declarar(["hid-religar"], "hidraulica"); } catch (eDs3) {}
      try { if (global.BimDisciplinas && BimDisciplinas.declarar) BimDisciplinas.declarar(["hid-apagar-caminho"], "hidraulica"); } catch (eDs2) {}
      try { if (global.BimDisciplinas && BimDisciplinas.declarar) BimDisciplinas.declarar(["hid-ligar-selecao"], "hidraulica"); } catch (eDs) {}
      /* N23: CAIXA D'ÁGUA EM UM CLIQUE — pôs a caixa, o barrilete aparece na prévia (Enter aplica) */
      if (!U._ouveCaixa && global.addEventListener) { U._ouveCaixa = true; global.addEventListener("bim:familia-colocada", function (ev) { U.aoColocarFamilia(ev && ev.detail); }); }
      /* a fita por DISCIPLINA (js/bimdisciplinas.js): o comando é da hidráulica — sem declarar, a aba Instalações aparecia na
         disciplina civil (e2e-bim-disciplinas [b], achado na bateria das pendências finais, 18/10/2026) */
      try { var BD = global.BimDisciplinas; if (BD && BD.declarar) BD.declarar([U.ID_CMD, U.ID_AMB, U.ID_PROJ, U.ID_CTX, U.ID_BAR, U.ID_CTX_BAR], "hidraulica"); } catch (eD) {}
      /* o atalho de duas letras: fora (BimFita) e dentro do modo de edição (BimPrecisao.ATALHOS_CMD) */
      try { var F = global.BimFita; if (F && F.ATALHOS_FX && !F.ATALHOS_FX[U.ATALHO]) F.ATALHOS_FX[U.ATALHO] = U.ID_CMD; } catch (eF) {}
      try { if (global.BimAlinharInst && global.BimAlinharInst.atalhoAL) global.BimAlinharInst.atalhoAL(); } catch (eAL) {}   /* AL fora do modo de edição */
      try { var Pr = global.BimPrecisao; if (Pr) { Pr.ATALHOS_CMD = Pr.ATALHOS_CMD || {}; if (!Pr.ATALHOS_CMD[U.ATALHO] && !(Pr.ATALHOS && Pr.ATALHOS[U.ATALHO])) Pr.ATALHOS_CMD[U.ATALHO] = U.ID_CMD; } } catch (eP) {}
      /* a aba contextual: com aparelho sanitário, peça de esgoto ou ambiente selecionado, o painel "Projeto inteligente".
         ⚠ Embrulha o BimFita.aplicarContexto (uma vez) em vez de mexer nele: o js/bimfita.js é de outra frente. O botão é um
         ATALHO "ctx-…" com alias (a regra da fita: nada de comando em dois lugares; o _ehCtx reconhece o painel pelo prefixo) */
      /* a ação do atalho da aba contextual vai DIRETO no BimCmd: o registrar dele recusa id que não está na fita agora (o
         painel contextual só existe com seleção) */
      try { var Cm = global.BimCmd; if (Cm && Cm._acoes) { Cm._acoes[U.ID_CTX] = function () { U.tracarAuto({ comBarra: true }); return true; }; Cm._acoes[U.ID_CTX_BAR] = function () { U.montarBarrilete(); return true; }; } } catch (eCm) {}
      try {
        var F2 = global.BimFita;
        if (F2 && F2.aplicarContexto && !F2._hidTracarEmbrulho) {
          var orig = F2.aplicarContexto, cmdCtx = { id: U.ID_CTX, rotulo: cmd.rotulo, icone: cmd.icone, grande: true, alias: U.ID_CMD, dica: cmd.dica };
          var cmdCtxBar = { id: U.ID_CTX_BAR, rotulo: cmdBar.rotulo, icone: cmdBar.icone, grande: true, alias: U.ID_BAR, dica: cmdBar.dica };
          F2._hidTracarEmbrulho = true;
          F2.aplicarContexto = function (cat) {
            var r = orig.apply(this, arguments);
            try {
              var p = cat ? U._ctxExtra(this._selecao ? this._selecao() : []) : null, Rb = global.BimRibbon, m = p && Rb && Rb.aba ? Rb.aba("modificar") : null;
              if (m) { m.paineis.push({ nome: p.nome, comandos: [p.ids[0] === U.ID_BAR ? cmdCtxBar : cmdCtx] }); if (cat.k === "geral") m.rotulo = "Modificar | " + p.rot; }
            } catch (eC) {}
            return r;
          };
        }
      } catch (eC2) {}
      return true;
    },
    /* ALINHAR / MOVER uma peça de um ambiente TRAÇADO (js/bimalinharinst.js): em vez de arrastar os tubos (que giram e saem a
       45°), o projeto inteligente REFAZ: o kit do aparelho mexido e o traçado dos ambientes que a peça toca — num lote só.
       `mov(estado)` devolve as ops do movimento; null = a peça não é de ambiente traçado (o arraste de sempre resolve). */
    religarDepois: function (id, mov) {
      if (!U._sincAuto()) return null;   /* automático desligado: mover/alinhar NÃO retraça (só o aviso de traçado desatualizado) */
      var K = dep("HidKit"), A = dep("HidAmbiente"), BE = dep("BimEdit"), c = U._ctx(); if (!K || !A || !BE || !c || id == null) return null;
      id = String(id);
      var lista = K.achatar(c.ops), ambs = {}, est0 = c.estado;
      var fam = arr(est0.familias).filter(function (f) { return String(f.id) === id; })[0] || null;
      var pc = arr(est0.instalacoes && est0.instalacoes.pecas).filter(function (k) { return String(k.id) === id; })[0] || null;
      if (!fam && !pc) return null;
      /* os ambientes: o do aparelho (ambInfo) ou os que têm tubo chegando na peça */
      var gerados = {}; lista.forEach(function (o) { if (o.amb != null && o.id != null) gerados[String(o.id)] = o.amb; });
      lista.forEach(function (o) { if (o.ambInfo && fam && arr(o.ambInfo.aparelhos).indexOf(id) >= 0) ambs[o.ambInfo.id] = o.ambInfo; });
      if (pc) {
        var cap = ((dep("BimInst") || {}).PECAS || {})[pc.peca] || {}, rC = num0(cap.captura) + num0(cap.r);
        arr(est0.instalacoes.trechos).forEach(function (t) { var a0 = gerados[String(t.id)]; if (a0 && (d2(t.p1, pc) <= rC || d2(t.p2, pc) <= rC)) { var inf = lista.filter(function (o) { return o.ambInfo && o.ambInfo.id === a0; }).pop(); if (inf) ambs[a0] = inf.ambInfo; } });
      }
      var temKit = fam && K.kitsDoModelo(c.ops)[id] && K.kitsDoModelo(c.ops)[id].vivos.length;
      if (!Object.keys(ambs).length && !temKit) return null;
      var ops = arr(mov(est0)); if (!ops.length) return null;
      /* a caixa GERADA pelo traçado que o usuário alinhou passa a ser dele (o religar a apagaria e poria no "melhor ponto") */
      if (pc && gerados[id]) {
        var est1p = BE.aplicar(c.ops.concat([{ op: "lote", id: "previa", ops: ops }])), nv = arr(est1p.instalacoes.pecas).filter(function (k) { return String(k.id) === id; })[0];
        if (nv) { var o2 = { op: "peca", id: id, peca: nv.peca, sistema: nv.sistema, dn: nv.dn, x: nv.x, y: nv.y, z: nv.z, amb: gerados[id], ambParte: "reaproveitada" }; ops = ops.concat([{ op: "apagar", id: id, amb: gerados[id], ambParte: "reaproveitada" }, o2]); }
      }
      var todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]), est2 = BE.aplicar(todos);
      if (temKit) K.reconciliar({ estado: est2, avaliarFam: c.avaliarFam, ops: todos, vizinhos: U._vizinhos(est2), parametros: U.parametros() }).forEach(function (a) {
        if (a.famInst !== id || a.acao !== "atualizar") return;
        a.ops.forEach(function (o) { ops.push(o); }); todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]); est2 = BE.aplicar(todos);
      });
      var falhou = false, resD = [];
      Object.keys(ambs).forEach(function (aid) {
        var seed = arr(ambs[aid].aparelhos).filter(function (x) { return arr(est2.familias).some(function (f) { return String(f.id) === x; }); })[0]; if (!seed || falhou) return;
        var R = A.ligar({ estado: est2, avaliarFam: c.avaliarFam, ops: todos, famInst: seed, parametros: U.parametros() });
        /* ⚠ o traçado NÃO fecha com a peça no lugar novo (a caixa encostada na parede, sem saída): não refaz — o religar já teria
           tirado o traçado velho e o ambiente ficaria sem tubo. Volta null e quem chamou usa o arraste (os tubos acompanham) */
        if (!R.ok || !R.rota) { falhou = true; return; }
        resD.push(R);
        if (R.ops.length) { U._marcar(R); R.ops.forEach(function (o) { ops.push(o); }); todos = c.ops.concat([{ op: "lote", id: "previa", ops: ops.slice() }]); est2 = BE.aplicar(todos); }
      });
      if (falhou) return null;
      if (arr(est2.hidRedes).length) { var RR = U._redes(c.ops, est2, c.avaliarFam, ops); RR.ops.forEach(function (o) { ops.push(o); }); }
      if (resD.length) U._caixas90(c, ops);
      /* mover/alinhar: aqui a falha NOVA vira PENDÊNCIA visível (não recusa) — recusar cairia no arraste, que no Alinhar da caixa recusa o movimento
         inteiro (o tubo a 45° escorregaria além da conexão); o usuário vê o motivo no painel e refaz o traçado */
      var recD = resD.length ? U._conferirReligar(c, ops, resD) : null;
      if (recD) { U.ultimo = { ok: true, pendencias: [{ chave: "inv.religar", texto: recD.texto.replace(/^Religar recusado/, "Religar com pendência").replace(/ O modelo ficou como estava — corrija e religue\.$/, " Refaça o traçado do cômodo.") }], invariantes: recD.falhas, quando: new Date().getTime() }; status(U.ultimo.pendencias[0].texto); }
      return ops;
    },
    /* o grupo hidro carrega SOB DEMANDA, depois da casca do BIM ter registrado a fita (js/gestao.js _bimCascaAcoes): sem
       isto o comando e o atalho TA não existiam ("sem comando" na e2e). Registra na hora em que o arquivo chega. */
    _registrarTarde: function () {
      try {
        var R = global.BimRibbon, Cm = global.BimCmd; if (!R || !Cm || !R.aba || !R.aba("instalacoes") || R.comando(U.ID_CMD)) return false;
        var reg = {}; U.registrar(reg, R); Cm.registrar(reg);
        var Sh = global.BimShell; if (Sh && Sh.pintarFita && Sh._raiz) Sh.pintarFita();
        return true;
      } catch (e) { return false; }
    },
    /* BimFita.aplicarContexto pergunta: o painel extra da seleção (null = nada); rot = o nome da aba contextual */
    _ctxExtra: function (uids) {
      var c = U._ctx(); if (!c || !arr(uids).length) return null;
      if (U._caixaSel(c, uids)) return { nome: "Projeto inteligente", ids: [U.ID_BAR], rot: "Reservatório" };   /* FRENTE H8: a caixa d'água selecionada */
      var e = U.escopo(c, uids); if (e.erro) return null;
      return { nome: "Projeto inteligente", ids: [U.ID_CMD], rot: e.tipo === "ambiente" ? "Ambientes" : "Aparelhos" };
    },
    /* o botão direito no ambiente (ou num aparelho) — js/gestao.js _nivAquiLigarMenu */
    itensMenu: function (o) {
      o = o || {};
      var c = U._ctx(); if (!c) return [];
      var cxM = o.uid ? U._caixaSel(c, [String(o.uid)]) : null;   /* FRENTE H8: botão direito na caixa d'água */
      /* saída do esgoto: botão direito no NÓ vertical ↔ horizontal (ou no aparelho dono dele) — Curva longa 90° / Joelho 90° */
      /* a rede UMA vez por clique (antes saidaDoNo + saidaDoTubo refaziam _ctx + rede 2 a 4 vezes) */
      var idU = o.uid ? String(o.uid).replace(/^edit:/, "") : null, B0 = dep("BimInst"), R0 = null;
      if (idU && B0 && B0.rede) { try { R0 = B0.rede(c.estado, c.avaliarFam); } catch (eR) { R0 = null; } }
      var sdN = idU && R0 ? (U.saidaDoNo(idU, R0, c) || U.saidaDoTubo(idU, R0, c)) : null;   /* o nó, ou o tubo vertical da descida */
      var txM = idU ? U.transpDoTubo(idU) : null;
      /* os itens específicos do clique (transposição, saída do esgoto) vêm ACRESCENTADOS à lista normal (Traçar automaticamente etc.), não no lugar dela */
      var extra = [];
      if (txM) txM.candidatos.forEach(function (q) { extra.push({ id: "hid-transp-" + q.outro, rotulo: "Curva de transposição sobre " + q.outro + (q.ok ? "" : " (não cabe)"), fn: function () { U.inserirTransposicao(txM.trecho, q.outro); } }); });
      if (sdN) sdN.opcoes.forEach(function (op) { extra.push({ id: "hid-saida-" + op.id, rotulo: op.rotulo + (op.id === sdN.atual ? " (atual)" : ""), fn: function () { U.escolherSaidaNo(sdN.cx.id, op.id); } }); });
      /* C1 (13/11/2026): INTERLIGAR A PARTIR DE QUALQUER CONEXÃO/EQUIPAMENTO — o item arma a ferramenta Tubo já começando na peça (ou no ponto
         de ligação do aparelho); o próximo clique no alvo (outro equipamento, peça, ponta ou meio de tubo) liga os dois pelo motor do Ligar A → B */
      var UIi = global.BimInstUI;
      if (idU && UIi && UIi.pontoInterligar && UIi.pontoInterligar(c.estado, c.avaliarFam, idU)) extra.push({ id: "hid-interligar", rotulo: "Interligar a…", fn: function () { UIi.interligarDe(idU); } });
      /* 29/11/2026 (hidro à mão F1): o aparelho com saída de esgoto liga na caixa sifonada / ralo sifonado mais perto do pavimento, pela mesma prévia do Ligar A → B */
      if (idU && UIi && UIi.ligarNaCaixa) { var pAp = UIi.pontoInterligar(c.estado, c.avaliarFam, idU); if (pAp && pAp.tipo === "aparelho" && pAp.sistema === "esgoto") extra.push({ id: "hid-ligar-caixa", rotulo: "Ligar na caixa sifonada", fn: function () { UIi.ligarNaCaixa(idU); } }); }
      var tvM = idU ? U.travaDoTubo(idU, c) : null;
      if (tvM && tvM.estado !== "amao") extra.push({ id: "hid-trava", rotulo: tvM.estado === "livre" ? "Travar o traçado deste tubo" : "Soltar a trava deste tubo", fn: function () { var sel = []; try { sel = c.b.selecao ? arr(c.b.selecao().uids) : []; } catch (eS) { sel = []; } U.travarTraco(sel.map(function (x) { return String(x).replace(/^edit:/, ""); }).indexOf(idU) >= 0 ? sel : [idU], tvM.estado === "livre"); } });
      if (cxM && U.caixasFora(c).some(function (x) { return x.caixa === cxM; })) extra.unshift({ id: "hid-religar-caixa", rotulo: "Religar os tubos desta caixa", fn: function () { U.religarCaixa(cxM); } });
      if (cxM) return extra.concat([{ id: "hid-ligar-peca", rotulo: "Ligar esta peça (barrilete)", fn: function () { U.ligarPeca(cxM); } }, { id: "hid-montar-barrilete", rotulo: "Montar barrilete", fn: function () { U.montarBarrilete({ caixa: cxM }); } }]);
      var nAp = 0; try { nAp = U._aparelhosDe(c).length; } catch (eAp) { nAp = 0; }
      if (!nAp) return extra;
      var K = dep("HidKit"), uid = o.uid ? String(o.uid) : null, alvo = null;
      if (uid) { var e1 = U.escopo(c, [uid]); if (!e1.erro) alvo = [uid]; }
      var p = o.ponto ? { x: o.ponto[0], z: o.ponto[1] } : null;
      if (!alvo && !p && o.ev && c.b.precisao) { try { var api = c.b.precisao(), q = api && api.planoPonto ? api.planoPonto(o.ev.clientX, o.ev.clientY) : null; if (q) p = { x: q.x, z: q.z }; } catch (eP) {} }
      /* 3D: BIM.precisao() NÃO tem planoPonto (o botão direito no tubo nunca achava o cômodo e "Traçar automaticamente" sumia do menu, 06/11/2026) —
         o ponto do cursor no plano da COTA DO TUBO clicado (ou do piso) sai de BIM.pontoPlanoY */
      if (!alvo && !p && o.ev && c.b.pontoPlanoY) {
        try {
          var trY = idU ? arr(c.estado.instalacoes && c.estado.instalacoes.trechos).filter(function (x) { return String(x.id) === idU; })[0] : null;
          var q2 = c.b.pontoPlanoY(o.ev.clientX, o.ev.clientY, trY ? (Number(trY.p1.y) + Number(trY.p2.y)) / 2 : 0);
          if (q2) p = { x: q2.x, z: q2.z };
        } catch (eP2) {}
      }
      if (!alvo && p) { var a = K._int.ambienteDe(c.estado, p); if (a && !U.escopo(c, ["edit:" + a.id]).erro) alvo = ["edit:" + a.id]; }
      if (!alvo) return extra;
      var itens = [{ id: "hid-tracar-auto", rotulo: "Traçar automaticamente (TA)", fn: function () { U.tracarAuto({ uids: alvo, comBarra: true }); } }, { id: "hid-caimento", rotulo: "Conferir o caimento do esgoto", fn: function () { U.conferirCaimento(alvo); } }];
      var apA = arr(U.escopo(c, alvo).aparelhos)[0]; if (apA && U._ambTracado(c, apA)) itens.splice(1, 0, { id: "hid-refazer-amb", rotulo: "Refazer só este ambiente", fn: function () { U.refazerAmbiente(alvo); } });
      /* N23: botão direito numa PEÇA ligável — "Ligar esta peça" (a instalação só dela, com a prévia) */
      var idP = uid ? uid.replace(/^edit:/, "") : null;
      if (idP && U._ehLigavel(c, idP) && U._temEsgoto(c, idP)) {
        var atM = U._saidaAtual(c, idP), HRm = dep("HidRota");
        (HRm && HRm.opcoesSaida ? HRm.opcoesSaida("esgoto") : []).forEach(function (op) { itens.push({ id: "hid-saida-" + op.id, rotulo: "Saída do esgoto: " + op.rotulo + (op.id === atM ? " (atual)" : ""), fn: function () { U.escolherSaida(idP, op.id); } }); });
      }
      if (idP && U._ehLigavel(c, idP)) itens.unshift({ id: "hid-ligar-peca", rotulo: "Ligar esta peça", fn: function () { U.ligarPeca(idP); } });
      /* N23: botão direito no AMBIENTE — "Corrigir tudo neste ambiente" (o traçado feito à mão, com a prévia) */
      var ambA = alvo.length === 1 ? String(alvo[0]).replace(/^edit:/, "") : null;
      if (ambA && dep("HidCorrigir") && arr(c.estado.ambientes).some(function (x) { return String(x.id) === ambA; })) itens.push({ id: "hid-corrigir-ambiente", rotulo: "Corrigir tudo neste ambiente", fn: function () { U.corrigirAmbiente(ambA); } });
      return extra.concat(itens);
    },
    /* o botão grande no topo do painel Instalações (js/hidcalcui.js) */
    htmlTopo: function () {
      var des = false; try { des = U.desatualizado(); } catch (eD) {}
      var fora = []; try { fora = U.caixasFora(); } catch (eF) { fora = []; }
      return '<div data-hid="kit-tracar-topo" style="margin:8px 0;padding:8px 10px;border:1px solid rgba(56,189,248,.55);border-radius:10px;background:rgba(56,189,248,.08)">' +
        '<b style="font-size:12.5px">Traçar instalações</b>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><button class="btn" data-hid="kit-tracar-amb" style="flex:1;min-height:34px" title="Traça só o ambiente selecionado (ou o do último aparelho posto)">Deste ambiente</button>' +
        '<button class="btn primary" data-hid="kit-tracar-proj" style="flex:1;min-height:34px;font-weight:600" title="Atalho TA — traça todos os aparelhos de uma vez">Do projeto todo</button>' +
        '<button class="btn" data-hid="kit-caimento" style="flex:1 1 100%;min-height:34px" title="A conta do esgoto antes de traçar: a altura que o caimento precisa, a que existe e o que mudar. Vale para o ambiente selecionado; sem seleção, para todos. Não grava nada.">Conferir o caimento do esgoto</button></div>' +
        (des ? '<p data-hid="kit-desatualizado" style="font-size:11.5px;margin:6px 0 0;color:#d97706">Traçado desatualizado — o modelo mudou depois do traçado. <button class="btn sm" data-hid="kit-tracar-proj">Traçar de novo</button></p>' : '') +
        fora.slice(0, 3).map(function (x) { return '<p data-hid="kit-caixa-fora" style="font-size:11.5px;margin:6px 0 0;color:#d97706">Caixa d\'água ' + esc(x.caixa) + ": " + esc(U._textoFora(x)) + '. <button class="btn sm" data-hid="kit-cx-religar" data-id="' + esc(x.caixa) + '" title="Mostra a prévia antes; nenhum diâmetro muda; um Ctrl+Z desfaz">Religar os tubos</button></p>'; }).join("") +   // hid:ok até 3 caixas na faixa do painel
        '<p class="muted" style="font-size:11.5px;margin:6px 0 0">Posicione primeiro os aparelhos e os pontos-chave do esgoto (caixa sifonada, ralo, caixa de inspeção, de gordura, tubo de queda): o que já está no modelo é o destino fixo. O traçado só roda quando você clica aqui; você vê a prévia antes; Tab alterna a opção; um Ctrl+Z desfaz.</p></div>';
    },

    /* ---------------- o bloco no painel Instalações (js/hidcalcui.js) */
    html: function () {
      try { U._sincAuto(); } catch (eS) {}
      var u = U.ultimo, h = '<div data-hid="kit" style="margin-top:12px;border-top:1px solid rgba(127,127,127,.25);padding-top:8px"><b>Projeto inteligente</b>';
      h += '<p class="muted" style="font-size:11.5px;margin:2px 0 6px">Posicione o aparelho e o kit nasce junto (válvula com a prumada até a laje, registro, pontos e esperas pelas alturas da Tigre e do catálogo da louça). Com o 2º aparelho do cômodo, o ambiente se liga sozinho: caixa sifonada, ventilação pela NBR 8160 e ramal DN 100.</p>';
      h += '<label style="display:flex;align-items:center;gap:6px;font-size:12px"><input type="checkbox" data-hid="kit-auto"' + (U.ligado ? " checked" : "") + "> Lançar a instalação automaticamente <span class=\"muted\">(o kit, a ligação do ambiente e o barrilete da caixa nascem ao colocar a peça — lembrado neste projeto; desligado, use “Ligar esta peça” ou o Traçar automaticamente)</span></label>";
      h += '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0"><button class="btn sm" data-hid="kit-ligar" title="Liga o cômodo do aparelho selecionado (ou do último colocado)">Ligar ambiente</button>' +
           '<button class="btn sm ghost" data-hid="kit-gerar" title="Gera o kit dos aparelhos que já estavam no modelo">Gerar kits dos aparelhos</button></div>';
      /* LINHA DA REDE + viga baldrame */
      var bp = U.baldrameParam || {}, fmtB = function (v) { return v == null ? "" : String(v).replace(".", ","); };
      h += '<div data-hid="kit-rede" style="margin:8px 0 4px;font-size:12px"><b>Linha da rede</b> <span class="muted">— desenhe o eixo do coletor com o Tubo de esgoto (no sentido da saída), selecione e use como linha: cada ambiente se liga a ela e o coletor segue com inclinação até as caixas de inspeção (mudança de direção, junção, distância máxima e saída — NBR 8160).</span>' +
           '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:6px 0"><button class="btn sm" data-hid="kit-rede-sel">Usar o traço selecionado como linha da rede</button><button class="btn sm ghost" data-hid="kit-rede-refazer">Refazer a rede</button></div>' +
           '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:4px"><label>Lado da rua / saída do esgoto: <select class="inp" data-hid-campo="kit:rede:rua">' +
             [["", "Automático (portão no muro ou porta externa)"], ["z1", "Embaixo na planta (y menor)"], ["z0", "Em cima na planta (y maior)"], ["x0", "À esquerda (x menor)"], ["x1", "À direita (x maior)"]].map(function (t) { return '<option value="' + t[0] + '"' + ((U.ladoSaida || "") === t[0] ? " selected" : "") + ">" + esc(t[1]) + "</option>"; }).join("") +
           '</select></label> <span class="muted">— sem recuo em volta da casa, a rede vai pela passagem lateral até este lado</span></div>' +
           '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">Viga baldrame: <button class="btn sm' + (U.modoBaldrame === "por_baixo" ? "" : " ghost") + '" data-hid="kit-bald-por_baixo" aria-pressed="' + (U.modoBaldrame === "por_baixo") + '">Passar por baixo (padrão)</button>' +
           '<button class="btn sm' + (U.modoBaldrame === "atravessar" ? "" : " ghost") + '" data-hid="kit-bald-atravessar" aria-pressed="' + (U.modoBaldrame === "atravessar") + '">Atravessar com tubo-camisa</button></div>' +
           '<div data-hid="kit-caixa" style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:4px">Caixa de inspeção: ' +
             [["tigre", "Tigre DN 100 (padrão)"], ["alvenaria", "Alvenaria 0,60 m"], ["premoldado", "Pré-moldada 0,60 m"], ["pvc300", "Dispositivo PVC Ø 300"]].map(function (t) { return '<button class="btn sm' + (U.tipoCaixa === t[0] ? "" : " ghost") + '" data-hid="kit-cx-tipo-' + t[0] + '" aria-pressed="' + (U.tipoCaixa === t[0]) + '"' + (t[0] === "pvc300" ? ' title="A NBR 8160 não aceita o dispositivo de PVC na rede enterrada (pede caixa de 0,60 m ou PV): a pendência fica, com o Corrigir"' : t[0] === "tigre" ? ' title="Caixa de inspeção Tigre onde chega um tubo só; onde a rede liga dois ou mais tubos, ou passa de 1,00 m de fundo, a NBR 8160 pede caixa de 0,60 m: sai de alvenaria e o motivo aparece"' : "") + ">" + esc(t[1]) + "</button>"; }).join("") +
             (U.tipoCaixa === "pvc300" ? "" : ' · tampa: ' + [["concreto", "Concreto"], ["ferro", "Ferro fundido"]].map(function (t) { return '<button class="btn sm' + (U.tampaCaixa === t[0] ? "" : " ghost") + '" data-hid="kit-cx-tampa-' + t[0] + '" aria-pressed="' + (U.tampaCaixa === t[0]) + '">' + esc(t[1]) + "</button>"; }).join("")) + "</div>" +
           '<div class="muted" style="margin-top:2px">Caixa de gordura: Tigre DN 100, 18 litros (atende 1 cozinha). ' + (U.tipoCaixa === "tigre" ? "Na inspeção, onde a NBR 8160 não aceita a da Tigre sai a de alvenaria (com a tampa ao lado)." : "") + "</div>" +
           '<div class="muted" style="margin-top:4px">Sem viga no modelo estrutural, a viga sob as paredes do térreo (m): altura <input data-hid-campo="kit:bald:altura" size="4" value="' + esc(fmtB(bp.altura)) + '"> largura <input data-hid-campo="kit:bald:largura" size="4" value="' + esc(fmtB(bp.largura)) + '"> topo em relação ao piso <input data-hid-campo="kit:bald:topo" size="4" value="' + esc(fmtB(bp.topo)) + '"></div></div>';
      /* NÍVEL AUTOMÁTICO (js/hidnivel.js) */
      h += '<div data-hid="kit-nivel" style="margin:8px 0 4px;font-size:12px"><b>Nível automático</b> <span class="muted">— a tampa/grelha de caixas e ralos fica no piso acabado do ponto: piso/contrapiso modelado, laje do IFC importado, terreno ou calçada; sem nada disso, o nível + o piso acabado padrão:</span> <input data-hid-campo="kit:piso:acabado" size="4" value="' + esc(U.pisoAcabado == null ? "" : String(U.pisoAcabado).replace(".", ",")) + '"> m</div>';
      /* VENTILAÇÃO: a altura de saída (onde vai o terminal) */
      var hvPad = (dep("HidAmbiente") && dep("HidAmbiente").GEO_AMB.alturaSaidaVentilacao) || "";
      h += '<div data-hid="kit-vent" style="margin:8px 0 4px;font-size:12px"><b>Ventilação</b> <span class="muted">— DN pela NBR 8160 (Tabela 8 e Tabela 2), tomada no ramal da caixa sifonada, subida embutida no eixo da parede e terminal na altura de saída acima do piso (o prolongamento acima da cobertura fica para o RT):</span> <input data-hid-campo="kit:vent:altura" size="4" placeholder="' + esc(String(hvPad).replace(".", ",")) + '" value="' + esc(U.alturaVent == null ? "" : String(U.alturaVent).replace(".", ",")) + '"> m</div>';
      /* PAVIMENTO-TIPO (etapa 3) */
      h += '<div data-hid="kit-predio-bloco" style="margin:8px 0 4px;font-size:12px"><b>Pavimento-tipo</b> <span class="muted">— copia a unidade do pavimento mais baixo para os pavimentos que têm as paredes acima; com a parede DIVISÓRIA selecionada, espelha a unidade vizinha. Tubo de queda, coluna de ventilação e coluna de água fria alinhados no shaft; cada unidade se liga sozinha; no térreo o tubo de queda desce até a rede.</span>' +
           '<div style="margin:6px 0"><button class="btn sm" data-hid="kit-predio">Replicar unidade (pavimento-tipo)</button></div></div>';
      if (u) {
        if (u.erro) h += '<p class="muted" style="font-size:12px" data-hid="kit-msg">' + esc(u.erro) + "</p>";
        else if (u.nada) h += '<p class="muted" style="font-size:12px" data-hid="kit-msg">Todos os aparelhos já têm kit.</p>';
        else {
          var R = arr(u.resumo && u.resumo.ambientes)[0];
          h += '<div data-hid="kit-resultado" style="font-size:12px">';
          arr(u.resumo && u.resumo.kits).forEach(function (k) { var g = k.kit; if (!g) return; h += "<details><summary>Kit de " + esc(k.famInst) + " — " + esc(((dep("HidKit").kits()[g.tipo]) || {}).nome || g.tipo) + (g.pendencias.length ? ' <span class="hid-pend">' + g.pendencias.length + " pendência(s)</span>" : "") + "</summary><ul>" + g.decisoes.map(function (d) { return "<li>" + esc(d.texto) + "</li>"; }).join("") + g.pendencias.map(function (p) { return '<li class="hid-pend">pendente: ' + esc(p.motivo) + "</li>"; }).join("") + "</ul></details>"; });
          var Rp = u.resumo && u.resumo.predio;
          if (Rp && Rp.ok) {
            h += '<details open data-hid="kit-predio-res"><summary>Prédio - ' + Rp.unidades.length + " unidade(s), " + Rp.prumadas.length + " shaft(s)" + (Rp.pendencias.length ? ' <span class="hid-pend">' + Rp.pendencias.length + " pendência(s)</span>" : "") + "</summary><ul>" +
              Rp.decisoes.map(function (d) { return "<li>" + esc(d.texto) + "</li>"; }).join("") + Rp.pendencias.slice(0, U.MAX_AVISOS).map(function (p) { return '<li class="hid-pend">pendente: ' + esc(p.motivo) + "</li>"; }).join("") + "</ul></details>";
          }
          arr(u.resumo && u.resumo.redes).forEach(function (Rr) {
            h += '<details open data-hid="kit-rede-res"><summary>Rede - ' + Rr.caixas.length + " caixa(s) de inspeção, " + Rr.ramais.length + " ramal(is)" + (Rr.interferencias.length ? ', <span class="hid-pend">' + Rr.interferencias.length + " furo(s) em viga</span>" : "") + (Rr.pendencias.length ? ' <span class="hid-pend">' + Rr.pendencias.length + " pendência(s)</span>" : "") + "</summary><ul>" +
              Rr.decisoes.map(function (d) { return "<li>" + esc(d.texto) + "</li>"; }).join("") + Rr.pendencias.map(function (p) { return '<li class="hid-pend">pendente: ' + esc(p.motivo) + "</li>"; }).join("") + Rr.avisos.slice(0, U.MAX_AVISOS).map(function (a) { return '<li class="muted">aviso: ' + esc(a.texto) + "</li>"; }).join("") + "</ul></details>";
          });
          if (R) {
            h += '<details open data-hid="kit-ambiente"><summary>Ambiente ' + esc(R.ambiente ? R.ambiente.id : "") + (R.rota ? " — " + esc(R.rota.nome) : "") + (R.pendencias.length ? ' <span class="hid-pend">' + R.pendencias.length + " pendência(s)</span>" : "") + "</summary>" +
              (R.incompleto ? '<p class="hidtr-erro" data-hid="kit-incompleto">Ambiente INCOMPLETO: ' + R.incompleto + ' item(ns) a corrigir. <button type="button" class="btn sm" data-hid="kit-tracar-amb">Corrigir com o Traçar</button></p>' : "") + "<ul>" +
              R.decisoes.map(function (d) { return "<li>" + esc(d.texto) + "</li>"; }).join("") + R.pendencias.map(function (p) { return '<li class="hid-pend">pendente: ' + esc(p.motivo) + "</li>"; }).join("") +
              R.avisos.slice(0, U.MAX_AVISOS).map(function (a) { return '<li class="muted">aviso: ' + esc(a.texto) + "</li>"; }).join("") + "</ul></details>";
          }
          h += "</div>";
        }
      }
      return h + "</div>";
    },
    clique: function (a, el) {
      if (a === "kit-rede-sel") { U.usarSelecaoComoLinha(); return true; }
      if (a === "kit-predio") { U.replicarUnidade(); return true; }
      if (a === "kit-rede-refazer") { U.refazerRede(); return true; }
      if (a === "kit-bald-por_baixo" || a === "kit-bald-atravessar") { U.definirBaldrame(a.slice(9)); return true; }   // hid:ok tamanho do prefixo "kit-bald-"
      var mCx = /^kit-cx-(tipo|tampa)-(\w+)$/.exec(a); if (mCx) { U.definirCaixa(mCx[1], mCx[2]); return true; }
      if (a === "kit-tracar") { U.tracarAuto({ comBarra: true }); return true; }
      if (a === "kit-tracar-proj") { U.tracarProjeto({ comBarra: true }); return true; }
      if (a === "kit-tracar-amb") { U.tracarAmbiente({ comBarra: true }); return true; }
      if (a === "kit-caimento") { var cK = U._ctx(), sK = []; try { sK = cK ? U._sel(cK) : []; } catch (eSk) { sK = []; } if (sK.length && U.escopo(cK, sK).erro) sK = []; U.conferirCaimento(sK); return true; }
      if (a === "kit-cx-religar") { U.religarCaixa(el && el.getAttribute ? el.getAttribute("data-id") : null); return true; }
      if (a === "kit-ligar") {   /* o cômodo que já tem traçado seria SUBSTITUÍDO: passa pela prévia. O que ainda não tem liga direto, como sempre */
        var cL = U._ctx(), sL = U._apDaVez(cL); if (sL && U._ambTracado(cL, sL)) U.refazerAmbiente([sL]); else U.ligarAgora(null); return true; }
      if (a === "kit-gerar") { U.gerarKits(); return true; }
      if (a === "kit-auto") { U.alternar(!!(el && el.checked)); return true; }
      return false;
    },
    /* as decisões automáticas que o memorial descreve (kits + ambientes ligados) */
    decisoes: function (estado, avaliarFam, ops) {
      var K = dep("HidKit"); if (!K) return [];
      var out = K.decisoesDoModelo(estado, avaliarFam, ops).map(function (k) { return { elemento: "Kit de " + k.famInst + " — " + k.nome, decisoes: k.decisoes, pendencias: k.pendencias }; });
      var vistos = {};
      var lista = K.achatar(ops), apag = {}; lista.forEach(function (o, i) { if (o.op === "apagar" && o.id != null) apag[o.id] = i; });
      /* FRENTE H8: o barrilete vivo (js/hidbarrilete.js) e os prédios cujas colunas ele ligou (a pendência predio.barrilete fecha) */
      var predLig = {}, barVistos = {};
      lista.forEach(function (o, i) { if (o.barInfo && !(apag[o.id] > i)) arr(o.barInfo.predios).forEach(function (pid) { predLig[pid] = 1; }); });
      lista.slice().reverse().forEach(function (o, ri) { var i = lista.length - 1 - ri; if (o.barInfo && !barVistos[o.barInfo.id] && !(apag[o.id] > i)) { barVistos[o.barInfo.id] = 1; out.push({ elemento: "Barrilete da caixa d'água " + o.barInfo.caixa + " (" + o.barInfo.colunas + " coluna(s))", decisoes: arr(o.barInfo.decisoes), pendencias: arr(o.barInfo.pendencias) }); } });
      lista.slice().reverse().forEach(function (o, ri) { var i = lista.length - 1 - ri; if (o.ambInfo && !vistos[o.ambInfo.id] && !(apag[o.id] > i)) { vistos[o.ambInfo.id] = 1; out.push({ elemento: "Ambiente " + o.ambInfo.id + " (" + arr(o.ambInfo.aparelhos).join(", ") + ")", decisoes: arr(o.ambInfo.decisoes), pendencias: arr(o.ambInfo.pendencias) }); }
        if (o.predioInfo && !vistos["predio:" + o.predioInfo.id] && !(apag[o.id] > i)) { vistos["predio:" + o.predioInfo.id] = 1; out.push({ elemento: "Prédio " + o.predioInfo.id + " (pavimento-tipo: " + o.predioInfo.unidades + " unidade(s), " + o.predioInfo.prumadas + " shaft(s))", decisoes: arr(o.predioInfo.decisoes), pendencias: arr(o.predioInfo.pendencias).filter(function (p) { return !(p.chave === "predio.barrilete" && predLig[o.predioInfo.id]); }) }); }
        if (o.aqInfo && !vistos[o.aqInfo.id] && !(apag[o.id] > i)) { vistos[o.aqInfo.id] = 1; out.push({ elemento: "Água quente (" + arr(o.aqInfo.aquecedores).join(", ") + ")", decisoes: arr(o.aqInfo.decisoes), pendencias: arr(o.aqInfo.pendencias) }); }
        if (o.redeInfo && !vistos["rede:" + o.redeInfo.id] && !(apag[o.id] > i) && arr(estado && estado.hidRedes).some(function (r) { return r.id === o.redeInfo.id; })) { vistos["rede:" + o.redeInfo.id] = 1; out.push({ elemento: "Rede " + o.redeInfo.id + " (linha do coletor, " + o.redeInfo.caixas + " caixa(s) de inspeção)", decisoes: arr(o.redeInfo.decisoes), pendencias: arr(o.redeInfo.pendencias) }); } });
      return out;
    }
  };
  /* N23: `ligado` com getter/setter — quem grava direto (a tela antiga, as e2e) marca a escolha como a do projeto aberto; o `_sincAuto`
     relê do armazenamento só quando o projeto (a chave) muda */
  /* ⚠ DESLIGADO DE FÁBRICA (05/11/2026, pedido do Rogério): "assim que eu coloco o vaso e a pia ele já lança o traçado; depois eu
     coloco outra coisa e ficam as interferências, porque ele quis antecipar o que nem estava pronto". Agora a pessoa posiciona tudo
     pela arquitetura e pede o "Traçar automaticamente (TA)", que acha o melhor traçado para o CONJUNTO. Quem ligar a chave num
     projeto continua com ela ligada só ali (a escolha por projeto vale; a chave antiga do navegador e o padrão não ligam mais). */
  var _lig = false;
  try { Object.defineProperty(U, "ligado", { enumerable: true, configurable: true, get: function () { return _lig; }, set: function (v) { _lig = !!v; try { U._chaveVista = U.chaveAuto(); } catch (e) {} } }); } catch (eD) { U.ligado = _lig; }
  U._sincAuto = function () { var k = U.chaveAuto(); if (k === U._chaveVista) return _lig; U._chaveVista = k; _lig = lsLer(k, "0") === "1"; return _lig; };
  /* LADO DA SAÍDA por obra: getter relê do armazenamento quando a chave (empresa:usuário:obra) muda; setter marca como a da obra aberta.
     MIGRAÇÃO: o valor antigo, global do navegador (orcapro:hidkit:baldrame:ladoSaida), NÃO vale para todas as obras. Só é oferecido como
     sugestão UMA vez: na primeira obra aberta que ainda não tem escolha própria; ali é gravado na chave da obra e o legado é marcado como
     consumido (…:ladoSaida:migrado), então nenhuma outra obra o herda. */
  var _lado = null, _chaveLadoVista = null, LADO_RE = /^(z0|x1|z1|x0)$/;
  function _sincLado() {
    var k = U.chaveLado(); if (k === _chaveLadoVista) return _lado;
    _chaveLadoVista = k; var v = lsLer(k, null);
    if (v == null && lsLer(LSB + ":ladoSaida:migrado", "") !== "1") {
      lsGravar(LSB + ":ladoSaida:migrado", "1");
      var leg = lsLer(LSB + ":ladoSaida", ""); if (LADO_RE.test(leg)) { v = leg; lsGravar(k, v); }
    }
    _lado = v && LADO_RE.test(v) ? v : null; return _lado;
  }
  try { Object.defineProperty(U, "ladoSaida", { enumerable: true, configurable: true, get: _sincLado, set: function (v) { try { _sincLado(); } catch (e0) {} _lado = v && LADO_RE.test(String(v)) ? String(v) : null; try { _chaveLadoVista = U.chaveLado(); } catch (e) {} } }); } catch (eL) { U.ladoSaida = null; }
  global.HidKitUI = U;
  if (global.document && global.setTimeout) global.setTimeout(function () { U._registrarTarde(); }, 0);   /* TRAÇAR AUTOMATICAMENTE: a fita já montada */
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
