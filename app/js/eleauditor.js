/* =====================================================================
 * eleauditor.js — AUDITOR DE PONTOS ELÉTRICOS (21/10/2026). Motor PURO, ES5, Node-testável.
 *
 * No molde do js/esqauditor.js: confere QUALQUER projeto (lançado à mão ou pelo "Lançar pontos elétricos") contra as
 * MESMAS regras (js/eleregras.js), SEM confiar no lançador — a contagem por ambiente, a TUE de cada aparelho e a posição
 * de cada ponto são refeitas aqui. Regra do dono (problema sempre com solução, 15/10/2026): cada achado no formato do
 * js/problemacard.js — o que é, "Corrigir: …" (as ops prontas, aplicadas num lote com Ctrl+Z) e "Mostrar no 3D".
 * Todo achado de norma diz o item da NBR 5410:2004 (conferido na cópia não licenciada à RA: só o valor e o item).
 *
 *   EleAuditor.auditar({ estado, avaliarFam, criterios }) → { problemas[], porCodigo{}, ambientes[], criterios, aviso }
 *
 * CÓDIGOS (gravidade · nível):
 *   ELE_SEM_LUZ          erro  · N  ambiente sem ponto de luz no teto (9.5.2.1.1)
 *   ELE_SEM_INTERRUPTOR  erro  · N  ponto de luz sem interruptor no ambiente (9.5.2.1.1 "comandado por interruptor")
 *   ELE_TUG_MINIMO       erro  · N  tomadas de uso geral abaixo do mínimo do ambiente (9.5.2.2.1)
 *   ELE_TUG_BANCADA      erro  · N  cozinha com menos de 2 tomadas acima da bancada da pia (9.5.2.2.1 b)
 *   ELE_TUE_FALTA        erro  · N  aparelho sem ponto de uso específico a ≤ 1,50 m (9.5.3.1; distância: 4.2.1.2.3 d)
 *   ELE_EM_VAO           erro  · C  ponto dentro do vão de porta/janela
 *   ELE_TUG_LAVATORIO    aviso · N  banheiro sem tomada junto ao lavatório (9.5.2.2.1 a)
 *   ELE_TUG_BANHO_BAIXA  erro  · C  tomada baixa no banheiro, ou junto do lavatório no quarto com banho integrado
 *   ELE_TORNEIRA         aviso · C  tomada ou interruptor junto da torneira/cuba do lavatório
 *   ELE_LUZ_POUCA        aviso · C  menos pontos de luz que o critério RA pela área
 *   ELE_ATRAS_PORTA      aviso · C  ponto atrás da folha aberta / na varredura da porta
 *   ELE_ATRAS_MOVEL      aviso · C  tomada atrás de móvel fixo
 *   ELE_BOX              erro  · N  ponto nos volumes 0, 1 ou 2 do banheiro (9.1.4.3.1; volume 2 = 0,60 m além do box)
 *   ELE_INTERRUPTOR_LADO aviso · X  interruptor do lado da dobradiça
 *   ELE_TUG_ESPACO       aviso · C  sala/dormitório com trecho de perímetro > 5 m sem tomada
 *   ELE_SEM_CAIXA        aviso · C  dispositivo sem caixa elétrica (o orçamento fica sem a caixa)
 *   ELE_CAIXA_SOLTA      aviso · C  caixa elétrica sem dispositivo e sem aparelho perto; caixa de passagem (elecp-) sem eletroduto
 *   ELE_CAIXA_DUPLICADA  erro  · C  duas caixas elétricas no mesmo lugar (uma por cima da outra)
 *   ELE_CAIXA_TETO       erro  · C  caixa acima do teto, ou de parede acima do topo da parede
 *   ELE_TETO_ASSUMIDO    aviso · C  cômodo fechado sem laje nem forro no modelo: a altura do teto foi assumida no pé-direito
 *   ELE_LUZ_ACIMA_PE     aviso · C  luminária de cômodo fechado acima do pé-direito (projeto gravado antes de 29/12/2026)
 *   ELE_SANCA_LADOS      aviso · C  sanca com caixa em lado que não é o do driver (projeto gravado antes de 29/12/2026)
 *   ELE_CHUVEIRO_INDEF   aviso · X  chuveiro que não diz se é elétrico
 *   ELE_TUE_ORFA         aviso · C  ponto de uso específico do lançador sem aparelho a ≤ 1,50 m (aparelho apagado/movido)
 *   ELE_NOME             aviso · C  nome do ambiente sem tipo conhecido
 *   ELE_CANTO_VIVO       aviso · C  eletroduto corrugado dobrado em canto de 90°, sem caixa e sem curva (js/biminst.js curvasDe) — UM achado com todos
 *   ELE_CORTE_ESTRUTURAL erro  · C  eletroduto deitado ou inclinado dentro de parede de bloco estrutural (js/eleparede.js cortesEstruturais)
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function RG() { return dep("EleRegras", "./eleregras.js"); }
  function EL() { return dep("EleAuto", "./eleauto.js"); }
  function EA() { return dep("EsqAuto", "./esqauto.js"); }
  function ECi() { return dep("EleCircuitos", "./elecircuitos.js"); }
  function ETr() { return dep("EleTracado", "./eletracado.js"); }
  function EPa() { return dep("EleParede", "./eleparede.js"); }
  function BIn() { return dep("BimInst", "./biminst.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function dist(a, b) { var d = sub(a, b); return Math.sqrt(dot(d, d)); }

  /* o estado sem as peças (famílias e caixas) de ids — o lançador refaz o ambiente sobre ele */
  function semPecas(estado, ids) {
    var e = {}, fora = {}; ids.forEach(function (i) { fora[String(i)] = 1; });
    Object.keys(estado || {}).forEach(function (k) { e[k] = estado[k]; });
    e.familias = arr(estado && estado.familias).filter(function (f) { return f && !fora[String(f.id)]; });
    if (estado && estado.instalacoes) { var ins = {}; Object.keys(estado.instalacoes).forEach(function (k) { ins[k] = estado.instalacoes[k]; }); ins.pecas = arr(estado.instalacoes.pecas).filter(function (k) { return k && !fora[String(k.id)]; }); e.instalacoes = ins; }
    return e;
  }
  /* a parede em que o ponto está (a face a ≤ 6 cm) → o "candidato" da régua de posição do js/eleauto.js */
  function naParede(L, p, pav) {
    var E = EA(), best = null;
    L.paredes.forEach(function (w) {
      if (w.pav !== pav) return;
      var u = E.eixoU(w.rotY), n = E.eixoN(w.rotY), q = sub(p.p, [w.cx, w.cz]), t = dot(q, u), s = dot(q, n);
      if (Math.abs(t) > w.comprimento / 2 + 0.02) return;
      var d = Math.abs(Math.abs(s) - w.espessura / 2); if (d > 0.06) return;
      var lado = s > 0 ? 1 : -1;
      if (!best || d < best.d) best = { d: d, w: w, t: r4(t), P: E.ptParede(w, t, lado * w.espessura / 2), dir: [n[0] * lado, n[1] * lado], lado: lado, pav: pav };
    });
    return best;
  }

  function auditar(o) {
    o = o || {};
    var R = RG(), EAl = EL(), E = EA(), C = R.criterios(o.criterios), est = o.estado, aval = o.avaliarFam;
    var L = EAl.leitura(est, aval), dentro = E.dentro, probs = [];
    function p(cod, grav, nivel, titulo, texto, pecas, solucoes) {
      probs.push({ tipo: cod, codigo: cod, gravidade: grav, nivel: nivel, nivelRotulo: R.rotuloNivel(nivel), titulo: titulo, texto: texto, pecas: arr(pecas).map(String), solucoes: arr(solucoes) });
    }
    function gerarPara(ambId, estX) {
      /* ⚠ o Corrigir de UM ponto relança só ele (18/12/2026): sem isto o relançar do interruptor punha junto a arandela da porta de fora, a
         fita da sanca e o chuveiro da opção — peças que o problema não pedia (caixa 4×2 a mais no quantitativo). Esses saem pelo Lançar pontos */
      var cr = {}; Object.keys(o.criterios || {}).forEach(function (k) { cr[k] = o.criterios[k]; }); cr.luzExterna = false; cr.fitaSanca = false; cr.chuveiroTodos = false;
      var g = EAl.gerar({ estado: estX || est, avaliarFam: aval, ambientes: [ambId], criterios: cr, loteId: "corr-" + ambId });
      return g.ok ? g.ops : [];
    }
    /* ⚠ OS ELETRODUTOS DO PONTO saem com ele (2ª revisão adversarial, 18/12/2026). Roteiro do defeito: o Corrigir "Tirar o ponto e
       relançar" apagava a tomada do box e a caixa e deixava os eletrodutos dela com o circuito C7, sem caixa na ponta (o mesmo do
       projeto completo, que já tirava). A regra é uma só: EleCircuitos.doPonto (os elec- inteiros que só levam a ele saem; o feito à
       mão, o da ligação e o que segue para outros pontos ficam; a caixa em que chega eletroduto que fica vira caixa de passagem).
       As rotas: uma vez por auditoria, e só se o modelo tem eletroduto e há ponto a tirar (o "Circuitos e quadro" é caro). */
    var Aele;
    function eletrodutosDe(pid) {
      var Ci = ECi(); if (!Ci || !Ci.doPonto || !Ci.analisar) return null;
      if (Aele === undefined) {
        Aele = null;
        if (arr(est && est.instalacoes && est.instalacoes.trechos).some(function (t) { return t && t.sistema === "eletrica"; })) { try { Aele = Ci.analisar({ estado: est, avaliarFam: aval, criterios: o.criterios }); } catch (eA) { Aele = null; } }
      }
      return Aele && Aele.ok !== false && Aele.grafo ? Ci.doPonto(Aele, pid) : null;
    }
    /* ⚠ o id da caixa de passagem que fica é LIVRE (3ª revisão adversarial, 18/12/2026): a op "peca" com id que já existe SUBSTITUI a
       peça (js/biminst.js) — com "elecp-<caixa>" fixo, uma elecp- que já estava no modelo com esse id era levada para o lugar desta.
       Um id por caixa e por auditoria: as soluções do mesmo ponto falam da mesma caixa. */
    var idsUsados = null, idCp = {};
    function idPassagem(cx) {
      cx = String(cx); if (idCp[cx]) return idCp[cx];
      if (!idsUsados) { idsUsados = {}; [est && est.familias, est && est.instalacoes && est.instalacoes.pecas, est && est.instalacoes && est.instalacoes.trechos].forEach(function (L0) { arr(L0).forEach(function (x) { if (x && x.id != null) idsUsados[String(x.id)] = 1; }); }); }
      var b = "elecp-" + cx, id = b, k = 1; while (idsUsados[id]) id = b + "-" + (++k);
      idsUsados[id] = 1; idCp[cx] = id; return id;
    }
    function relancar(pt, ambId) {
      var ids = [pt.id].concat(pt.caixa ? [pt.caixa] : []), D = eletrodutosDe(pt.id);
      var tira = ids.map(function (i) { return { op: "apagar", id: i }; }).concat(D ? D.apagar.map(function (t) { return { op: "apagar", id: t }; }) : []);
      var cxK = D && D.caixaFica && pt.caixa ? arr(est && est.instalacoes && est.instalacoes.pecas).filter(function (k) { return k && String(k.id) === String(pt.caixa); })[0] : null;
      if (cxK) tira.push({ op: "peca", id: idPassagem(pt.caixa), peca: cxK.peca, sistema: cxK.sistema || "eletrica", material: cxK.material || "pvc", x: cxK.x, y: cxK.y, z: cxK.z, rotY: cxK.rotY || 0, alturaPiso: cxK.alturaPiso });
      var mais = (D && D.apagar.length ? " e os " + D.apagar.length + " eletroduto(s) só dele" : "") + (cxK ? " (a caixa fica como caixa de passagem)" : "");
      var novos = ambId ? gerarPara(ambId, semPecas(est, ids)) : [];
      /* ⚠ (18/12/2026) o interruptor relançado herda a LIGAÇÃO do velho (comando, esquema, circuito): antes nascia sem o "Comandos" e o
         auditor da ligação trocava o aviso por "comando sem interruptor" (erro) — o Corrigir piorava o projeto */
      var velho = arr(est && est.familias).filter(function (f) { return f && String(f.id) === String(pt.id); })[0], herda = {};
      ["Comandos", "Comando", "Esquemas", "Circuito"].forEach(function (k) { if (velho && velho.inst && velho.inst[k] != null && velho.inst[k] !== "") herda[k] = velho.inst[k]; });
      if (Object.keys(herda).length) {
        var mesmos = novos.filter(function (o) { return o.op === "familia" && o.famId === velho.famId; }), alvo = mesmos.filter(function (o) { return String(o.id) === String(pt.id); })[0] || (mesmos.length === 1 ? mesmos[0] : null);
        if (alvo) { alvo.inst = alvo.inst || {}; Object.keys(herda).forEach(function (k) { alvo.inst[k] = herda[k]; }); }
      }
      return [{ id: "relancar", texto: "Tirar o ponto e relançar no lugar certo" + mais, ops: tira.concat(novos) },
              { id: "apagar", texto: "Só tirar o ponto" + mais, ops: tira.slice() }];
    }

    /* ---------------- a TUE de cada aparelho (refeita: a tomada/caixa mais perto a ≤ distTue; a do lançador tem o id dele) */
    var tuePor = {}, ehTue = {};
    L.aparelhos.forEach(function (ap) {
      if (ap.def.semParede) return;
      var pref = "elee-" + ap.chave, dMax = C.distTue.valor, best = null, Q = R.tueDe(ap.def, Number((ap.f.inst && ap.f.inst.Capacidade_BTUh) || ap.va.Capacidade_BTUh || 0), C);
      L.pontos.filter(function (q) { return q.kind === "tomada" && q.pav === ap.pav && !ehTue[q.id] && !/^elet-/.test(q.id); }).concat(L.caixas.filter(function (c) { return !c.dono && c.pav === ap.pav && !ehTue[c.id]; })).forEach(function (q) {
        /* só o ponto que SERVE ao aparelho (ligação direta = caixa sem tomada; tomada de corrente suficiente — js/eleauto.js serveTue) */
        if (!EAl.serveTue(Q, q)) return;
        var d0 = dist(q.p, ap.p), d = q.id === pref ? -1 : d0;
        if (d0 <= dMax + 1e-6 && (!best || d < best.d)) best = { q: q, d: d };
      });
      if (best) { tuePor[ap.chave] = best.q.id; ehTue[best.q.id] = ap.id; }
    });

    /* ---------------- o ambiente IGNORADO (sem nome e sem parede: js/arqmodelo.js ambientesIgnorados) — diz por quê, e a saída */
    arr(L.ambientesIgnorados).forEach(function (x) {
      var cx = arr(est && est.ambientes).filter(function (a) { return a && String(a.id) === x.id; })[0], sob = null;
      var P = cx && cx.calc ? arr(cx.calc.contorno).map(function (q) { return [Number(q.x) || 0, Number(q.z) || 0]; }) : [], cen = [0, 0];
      P.forEach(function (q) { cen[0] += q[0] / P.length; cen[1] += q[1] / P.length; });
      if (P.length) L.ambientes.forEach(function (a) { if (a.base < x.base - 0.3 && dentro(cen, a.pts) && (!sob || a.base > sob.base)) sob = a; });
      p("ELE_AMB_IGNORADO", "aviso", "C", "\"" + x.nome + "\" (" + f2(x.area) + " m², nível " + f2(x.base) + " m) ignorado pela elétrica",
        "Ambiente " + (x.motivo || "sem nome e sem parede em volta") + (sob && !/pé-direito/.test(x.motivo || "") ? ", por cima do \"" + sob.nome + "\"" : "") + ": não é cômodo — não recebe ponto, não entra nos circuitos e não gera folha. " +
        "Se ele existe, dê o nome e levante as paredes; se foi desenhado por engano, apague-o.", [x.id],
        [{ id: "nota-nome", texto: "Abrir o ambiente (Propriedades › Nome) e dar o nome do cômodo" }, { id: "apagar-ambiente", texto: "Apagar o ambiente", ops: [{ op: "apagar", id: x.id }] }]);
    });

    /* ---------------- por ambiente */
    L.ambientes.forEach(function (a) {
      var cls = a.cls, g = cls.grupo, rot = "\"" + a.nome + "\"";
      if (!cls.casou) p("ELE_NOME", "aviso", "C", rot + ": nome sem tipo conhecido", "Sem tipo, vale a regra dos demais cômodos. Renomeie (Sala, Quarto, Cozinha, Banheiro…) para a regra certa.", [a.id], [{ id: "nota-nome", texto: "Renomeie o ambiente em Propriedades › Nome." }]);
      var luz = L.pontos.filter(function (q) { return q.amb === a.id && q.kind === "luminaria"; }), ints = L.pontos.filter(function (q) { return q.amb === a.id && q.kind === "interruptor"; });
      var tug = L.pontos.filter(function (q) { return q.amb === a.id && q.kind === "tomada" && !ehTue[q.id]; });
      if (!luz.length) p("ELE_SEM_LUZ", "erro", "N", rot + " sem ponto de luz", "Todo cômodo tem ao menos " + C.luzMinimo.valor + " ponto de luz fixo no teto, comandado por interruptor — " + R.citar(C.luzMinimo) + " (" + C.luzMinimo.fonte + ").", [a.id],
        [{ id: "gerar", texto: "Lançar os pontos que faltam no ambiente", ops: gerarPara(a.id) }]);
      else {
        var nRA = R.nLuminarias(a.area, a.alongado, a.comprimento, C);
        if (luz.length < nRA) p("ELE_LUZ_POUCA", "aviso", "C", rot + ": " + luz.length + " ponto(s) de luz (critério RA: " + nRA + ")", "Pela área (" + f2(a.area) + " m²) o critério RA sugere " + nRA + " ponto(s); a NBR 5410 só exige 1 (" + R.rotuloNivel("S") + "). Carga mínima de iluminação: " + R.vaIluminacao(a.area, C) + " VA. Projeto luminotécnico manda.", [a.id].concat(luz.map(function (q) { return q.id; })),
          [{ id: "nota-luz", texto: "Acrescente luminárias à mão (Instalações › Luminária) ou siga o projeto luminotécnico." }]);
        if (!ints.length) p("ELE_SEM_INTERRUPTOR", "erro", "N", rot + ": luz sem interruptor", "O ponto de luz do cômodo é comandado por interruptor — " + R.citar(C.luzMinimo) + ".", [a.id].concat(luz.map(function (q) { return q.id; })),
          [{ id: "gerar", texto: "Lançar o interruptor junto à porta", ops: gerarPara(a.id) }]);
      }
      var nExig = R.nTug(g, a.area, a.perimetro, C), regra = R.regraTug(g, C);
      if (tug.length < nExig) p("ELE_TUG_MINIMO", "erro", "N", rot + ": " + tug.length + " de " + nExig + " tomadas", "Mínimo de tomadas de uso geral para " + cls.grupoRotulo + " (área " + f2(a.area) + " m², perímetro " + f2(a.perimetro) + " m): " + nExig + " — " + R.citar(regra) + " (" + regra.fonte + ").", [a.id].concat(tug.map(function (q) { return q.id; })),
        [{ id: "gerar", texto: "Lançar as tomadas que faltam", ops: gerarPara(a.id) }]);
      if (g === "cozinha_servico" && a.tipo.id !== "area_servico") {
        var pia = L.pias.filter(function (q) { return q.pav === a.pav && dentro(q.p, a.pts); })[0];
        if (pia) {
          var sobre = tug.filter(function (q) { return q.h >= 1.0 && dist(q.p, pia.p) <= 2.0; });
          if (sobre.length < C.tugMinBancadaPia.valor) p("ELE_TUG_BANCADA", "erro", "N", rot + ": " + sobre.length + " tomada(s) acima da bancada da pia", "Acima da bancada da pia, no mínimo " + C.tugMinBancadaPia.valor + " tomadas — " + R.citar(C.tugMinBancadaPia) + ".", [a.id, pia.id].concat(sobre.map(function (q) { return q.id; })),
            [{ id: "gerar", texto: "Lançar as tomadas acima da bancada", ops: gerarPara(a.id) }]);
        }
      }
      if (g === "banheiro") {
        var lavs = L.lavatorios.filter(function (q) { return q.pav === a.pav && dentro(q.p, a.pts); }), lav = lavs[0];
        if (lav && tug.length && !tug.some(function (q) { return lavs.some(function (lv) { return lv.torneiras.some(function (t) { return dist(q.p, t) <= C.distLavatorio.valor + 0.02; }); }); })) p("ELE_TUG_LAVATORIO", "aviso", "N", rot + ": tomada longe do lavatório", "A tomada do banheiro fica junto ao lavatório — " + R.citar(C.tugBanheiro) + ".", [a.id, lav.id].concat(tug.map(function (q) { return q.id; })),
          [{ id: "relancar", texto: "Tirar a tomada e relançar junto ao lavatório", ops: tug.map(function (q) { return { op: "apagar", id: q.id }; }).concat(tug.filter(function (q) { return q.caixa; }).map(function (q) { return { op: "apagar", id: q.caixa }; })).concat(gerarPara(a.id, semPecas(est, tug.map(function (q) { return q.id; }).concat(tug.filter(function (q) { return q.caixa; }).map(function (q) { return q.caixa; }))))) }]);
      }
      if (g === "sala_dormitorio" && tug.length >= 2) {
        /* só o perímetro COM PAREDE: o lado aberto (passagem do ambiente integrado) não leva tomada */
        var abA = a.aberto ? EAl.passagens(a, EAl.candidatos(L, est, aval, a, C)) : [];
        var gap = EAl.maiorTrecho(a.perimetro, tug.map(function (q) { return EAl.perimetroDe(a.pts, q.p); }), abA);
        if (gap > C.vaoTugMax.valor + 1e-6) p("ELE_TUG_ESPACO", "aviso", "C", rot + ": " + f2(gap) + " m de perímetro sem tomada", "As tomadas ficam espaçadas tão uniformemente quanto possível (" + R.citar(C.tugPerimSalaDorm) + "); o alerta do critério RA é acima de " + f2(C.vaoTugMax.valor) + " m.", [a.id].concat(tug.map(function (q) { return q.id; })),
          [{ id: "nota-espaco", texto: "Arraste uma tomada para o trecho vazio (a planta mostra as cotas)." }]);
      }
    });

    /* ---------------- TUE dos aparelhos */
    L.aparelhos.forEach(function (ap) {
      if (ap.def.semParede || tuePor[ap.chave]) return;
      var Q = R.tueDe(ap.def, Number((ap.f.inst && ap.f.inst.Capacidade_BTUh) || ap.va.Capacidade_BTUh || 0), C);
      p("ELE_TUE_FALTA", Q.exclusivo ? "erro" : "aviso", Q.exclusivo ? "N" : "C", ap.def.rotulo + " (" + ap.id + ") sem ponto de uso específico",
        (Q.exclusivo ? "Aparelho acima de 10 A (ou de ligação direta) constitui circuito independente (" + R.citar(C.correnteExclusivo) + ")" : "Ponto dedicado ao aparelho (critério RA; até 10 A a 9.5.3.1 não exige circuito independente)") + "; o ponto fica a ≤ " + f2(C.distTue.valor) + " m dele (" + R.citar(C.distTue) + ").", [ap.id],
        ap.amb ? [{ id: "gerar", texto: "Lançar o ponto do aparelho", ops: gerarPara(ap.amb) }] : [{ id: "nota-amb", texto: "O aparelho está fora de ambiente delimitado: lance o ponto à mão." }]);
    });
    /* o ponto de uso específico do lançador (elee-) que nenhum aparelho usa: o aparelho saiu ou foi para longe */
    L.pontos.filter(function (q) { return q.kind === "tomada"; }).concat(L.caixas.filter(function (k) { return !k.dono; })).forEach(function (q) {
      if (!/^elee-/.test(q.id) || ehTue[q.id]) return;
      var ids = [q.id].concat(q.caixa ? [q.caixa] : []);
      p("ELE_TUE_ORFA", "aviso", "C", "Ponto de uso específico " + q.id + " sem aparelho", "Nenhum aparelho a ≤ " + f2(C.distTue.valor) + " m usa este ponto (" + R.citar(C.distTue) + "): o aparelho foi apagado ou movido. O orçamento conta o ponto.", [q.id],
        [{ id: "apagar", texto: "Tirar o ponto", ops: ids.map(function (i) { return { op: "apagar", id: i }; }) }]);
      ehTue[q.id] = "orfa";
    });
    L.chuveirosIndef.forEach(function (ch) {
      p("ELE_CHUVEIRO_INDEF", "aviso", "X", "Chuveiro " + ch.id + ": elétrico ou não?", "A família não diz se o chuveiro é elétrico; se for, falta o ponto de ligação direta (circuito exclusivo).", [ch.id],
        [{ id: "nota-chuveiro", texto: "Troque pelo chuveiro do Hidro e marque \"Elétrico\" = sim (o ponto sai pelo Lançar pontos elétricos)." }]);
    });

    /* ---------------- posição de cada ponto de parede */
    L.pontos.forEach(function (q) {
      if (q.kind === "luminaria") return;
      /* ⚠ TOMADA BAIXA NO BANHEIRO (28/12/2026): vale para a posta à mão também — o motivo é a água no piso e a do lavatório escorrendo. Fora daqui só o ponto
         do próprio aparelho (a hidromassagem). A norma não fixa a altura no volume 3: é critério RA, e o texto diz isso. */
      var ambQ = L.ambientes.filter(function (x) { return x.id === q.amb; })[0];
      if (q.kind === "tomada" && !ehTue[q.id] && ambQ && ambQ.cls.grupo === "banheiro" && q.h < C.alturaTugBanheiro.valor - 0.30 + 1e-6)
        p("ELE_TUG_BANHO_BAIXA", "erro", "C", "Tomada " + q.id + " baixa (" + f2(q.h) + " m) no banheiro \"" + ambQ.nome + "\"", "No banheiro a tomada fica a " + f2(C.alturaTugBanheiro.valor) + " m, junto do lavatório e fora da torneira — " + R.citar(C.tugBanheiro) + "; altura: " + R.rotuloNivel("C") + "." + (ambQ.cls.porPecas ? " O ambiente tem " + ambQ.usoPecas + ": é banheiro, mesmo com outro nome." : ""), [q.id], relancar(q, q.amb));
      var c = naParede(L, q, q.pav); if (!c) return;
      var ap = ehTue[q.id] ? ehTue[q.id] : null;
      var mv = EAl.verificar(L, C, c, q.h, { ignorar: q.id, exceto: ap, semBox: !!(ap && /chuveiro/.test(String((L.aparelhos.filter(function (x) { return x.id === ap; })[0] || { def: {} }).def.id))) });
      var rotP = (q.kind === "tomada" ? "Tomada " : "Interruptor ") + q.id;
      if (mv && /^no vão/.test(mv)) p("ELE_EM_VAO", "erro", "C", rotP + " " + mv, "Ponto não pode ficar no vão de porta/janela (folga de " + f2(C.folgaVao.valor) + " m do vão, pela altura — critério RA).", [q.id], relancar(q, q.amb));
      else if (mv && /folha aberta|varredura/.test(mv)) p("ELE_ATRAS_PORTA", "aviso", "C", rotP + " " + mv, "Nenhum ponto atrás da folha aberta nem no giro da porta (critério RA da pesquisa).", [q.id], relancar(q, q.amb));
      else if (mv && /^atrás de/.test(mv)) p("ELE_ATRAS_MOVEL", "aviso", "C", rotP + " " + mv, "Tomada atrás de móvel fixo fica inacessível (critério RA). A TUE atrás do próprio aparelho pode.", [q.id], relancar(q, q.amb));
      else if (mv && /box/.test(mv)) p("ELE_BOX", "erro", "N", rotP + " " + mv, "Nenhum dispositivo de comando nem tomada nos volumes 0, 1 e 2 (" + R.citar(C.afastBox) + "): o volume 2 vai " + f2(C.afastBox.valor) + " m além do box (sem box, o volume 1 é o raio de " + f2(C.raioVolume1.valor) + " m em volta da saída do chuveiro — Figura 18).", [q.id], relancar(q, q.amb));
      else if (mv && /^baixa .* junto do lavatório/.test(mv)) { if (!(ambQ && ambQ.cls.grupo === "banheiro")) p("ELE_TUG_BANHO_BAIXA", "erro", "C", rotP + " " + mv, "Tomada baixa a menos de " + f2(C.baixaLavatorio.valor) + " m do lavatório: a água escorre até ela (critério RA).", [q.id], relancar(q, q.amb)); }
      else if (mv && /^junto da torneira/.test(mv)) p("ELE_TORNEIRA", "aviso", "C", rotP + " " + mv, "Tomada e interruptor ficam a pelo menos " + f2(C.afastTorneira.valor) + " m do centro da cuba, na parede: ali a mão passa molhada (critério RA; a NBR 5410 não fixa a distância do lavatório).", [q.id], relancar(q, q.amb));
      if (q.kind === "interruptor") {
        L.vaos.forEach(function (v) {
          if (v.tipo !== "porta" || v.correr || v.parede !== c.w.id) return;
          var dt = c.t - v.t; if (Math.abs(dt) > v.largura / 2 + 0.45) return;
          var sH = v.maoDireita ? 1 : -1;
          if (dt * sH > 0) p("ELE_INTERRUPTOR_LADO", "aviso", "X", rotP + " do lado da dobradiça da porta " + v.id, "O interruptor fica do lado da maçaneta, a " + f2(C.distBatente.valor) + " m do batente (" + C.distBatente.fonte + ").", [q.id, v.id], relancar(q, q.amb));
        });
      }
      if (!q.caixa) p("ELE_SEM_CAIXA", "aviso", "C", rotP + " sem caixa elétrica", "Todo ponto de parede tem caixa 4×2 embutida (SINAPI 91939–91941 pela altura — " + R.rotuloNivel("A") + "); sem ela o orçamento fica sem a caixa.", [q.id],
        [{ id: "caixa", texto: "Pôr a caixa 4×2 atrás do ponto", ops: [{ op: "peca", id: q.id + "-cx", peca: "caixa_4x2", sistema: "eletrica", material: "pvc", x: r4(c.P[0] - c.dir[0] * 0.025), y: r4(q.y + q.h), z: r4(c.P[1] - c.dir[1] * 0.025), rotY: r4(Math.atan2(c.dir[0], c.dir[1])), alturaPiso: r4(q.h) }] }]);
    });
    L.pontos.forEach(function (q) {
      if (q.kind !== "luminaria" || q.caixa) return;
      p("ELE_SEM_CAIXA", "aviso", "C", "Luminária " + q.id + " sem caixa octogonal", "O ponto de luz tem caixa octogonal 4×4 no teto (SINAPI 91936 — " + R.rotuloNivel("A") + "); sem ela o orçamento fica sem a caixa.", [q.id],
        [{ id: "caixa", texto: "Pôr a caixa octogonal no teto", ops: [{ op: "peca", id: q.id + "-cx", peca: "caixa_octogonal", sistema: "eletrica", material: "pvc", x: r4(q.p[0]), y: r4(q.y + q.h), z: r4(q.p[1]), rotY: 0 }] }]);
    });
    /* ⚠ …mas só a caixa de passagem em que CHEGA eletroduto (3ª revisão adversarial, 18/12/2026). Roteiro do defeito: o Corrigir de um
       ponto deixava a caixa dele como passagem (elecp-) porque um eletroduto chegava nela; refeita a ligação ou apagado esse eletroduto
       (o t900 feito à mão), a elecp- ficava sem eletroduto nenhum, contada no orçamento e sem aviso. "Chega" é a captura do grafo da
       rede (js/eletracado.js): a ponta do eletroduto elétrico a ≤ 7 cm na horizontal e ≤ CAPT na altura da caixa de parede, ou a
       ≤ CAPT das outras; e o eletroduto que passa pelo centro dela (≤ TOL) também conta. */
    var Tr0 = ETr(), CAPT = (Tr0 && Tr0.CAPT) || 0.12, TOLc = (Tr0 && Tr0.TOL) || 0.03;
    var tubosEle = arr(est && est.instalacoes && est.instalacoes.trechos).filter(function (t) { return t && t.sistema === "eletrica" && t.p1 && t.p2; }).map(function (t) {
      function P(q) { return [Number(q.x) || 0, Number(q.y) || 0, Number(q.z) || 0]; }
      return [P(t.p1), P(t.p2)];
    });
    function d3(a, b) { return Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2) + Math.pow(a[2] - b[2], 2)); }
    function dSeg(q, a, b) {
      var w = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l2 = w[0] * w[0] + w[1] * w[1] + w[2] * w[2], s = l2 > 1e-12 ? ((q[0] - a[0]) * w[0] + (q[1] - a[1]) * w[1] + (q[2] - a[2]) * w[2]) / l2 : 0;
      s = Math.max(0, Math.min(1, s)); return d3(q, [a[0] + w[0] * s, a[1] + w[1] * s, a[2] + w[2] * s]);
    }
    function chegaEletroduto(c) {
      var q = [c.p[0], c.y, c.p[1]], parede = /^caixa_4x/.test(String(c.peca));
      return tubosEle.some(function (t) {
        return t.some(function (e) { return parede ? Math.sqrt(Math.pow(e[0] - q[0], 2) + Math.pow(e[2] - q[2], 2)) <= 0.07 + 1e-9 && Math.abs(e[1] - q[1]) <= CAPT + 1e-9 : d3(e, q) <= CAPT + 1e-9; }) ||
          dSeg(q, t[0], t[1]) <= TOLc + 1e-9;
      });
    }
    /* ⚠ CAIXA EM CIMA DE CAIXA E CAIXA FORA DO CÔMODO (28/12/2026). Roteiro do defeito (projeto do Rogério): caixas de passagem a 4 e 8 cm uma da outra no meio
       da sala, e 4×4 "de parede" a 3,52 e 4,00 m com a parede acabando em 2,80 m. O traçado não faz mais isso; o auditor acusa em qualquer projeto, também no
       gravado antes. A mesma caixa = os corpos se sobrepõem: octogonal com octogonal a menos de 9 cm; de parede com de parede da mesma face a menos de 5 cm;
       uma de cada a menos de 6 cm. Costas com costas na parede (faces opostas) são duas de verdade. */
    var vistas = {};
    L.caixas.forEach(function (c, i) {
      var pc = /^caixa_4x/.test(String(c.peca)); if (!pc && !/octogonal/.test(String(c.peca))) return;
      L.caixas.slice(i + 1).forEach(function (k) {
        var pk = /^caixa_4x/.test(String(k.peca)); if ((!pk && !/octogonal/.test(String(k.peca))) || vistas[k.id]) return;
        var d = d3([c.p[0], c.y, c.p[1]], [k.p[0], k.y, k.p[1]]); if (pc && pk && dot(c.dir, k.dir) < 0.5) return;
        if (d >= (pc && pk ? 0.05 : (pc || pk ? 0.06 : 0.09))) return;
        /* sai a de passagem (sem ponto); as duas de ponto: a pessoa decide */
        var sai = [c, k].filter(function (x) { return /^elecp-/.test(String(x.id)) && !x.dono && !ehTue[x.id]; }).pop();
        vistas[k.id] = 1;
        p("ELE_CAIXA_DUPLICADA", "erro", "C", "Caixas " + c.id + " e " + k.id + " no mesmo lugar", "As duas estão a " + f2(d * 100) + " cm uma da outra, a " + f2(c.y) + " m: na obra é uma caixa só, e o orçamento conta duas.", [c.id, k.id],
          sai ? [{ id: "apagar", texto: "Tirar a caixa de passagem " + sai.id + " (os eletrodutos chegam na outra)", ops: [{ op: "apagar", id: sai.id }] }] : [{ id: "nota-duplicada", texto: "Apague a que sobra, ou afaste uma da outra." }]);
      });
    });
    /* o teto em cima da caixa: o mais alto entre o do ambiente (forro) e o estrutural (a laje por cima do forro, onde o eletroduto pode correr) */
    var TTa = Tr0 && Tr0.tetos && est ? Tr0.tetos(est) : null;
    L.caixas.forEach(function (c) {
      var parede = /^caixa_4x/.test(String(c.peca)), amb = L.ambientes.filter(function (a) { return a.id === c.amb; })[0], lim = null, oQue = "";
      if (c.dono) { var dn = L.pontos.filter(function (q) { return q.id === c.dono; })[0]; if (dn && dn.kind !== "luminaria") return; }   /* a caixa do ponto segue o ponto: quem julga é a posição dele */
      if (parede) {
        var W = L.paredes.filter(function (w) { var u = E.eixoU(w.rotY), n = E.eixoN(w.rotY), q = sub(c.p, [w.cx, w.cz]); return Math.abs(dot(q, u)) <= w.comprimento / 2 + 0.05 && Math.abs(dot(q, n)) <= w.espessura / 2 + 0.05 && c.y >= w.base - 0.05; });
        if (!W.length) return;
        lim = W.reduce(function (m, w) { return Math.max(m, w.topo != null && isFinite(Number(w.topo)) ? Number(w.topo) : w.base + w.altura); }, -Infinity) - 0.05; oQue = "o topo da parede (" + f2(lim + 0.05) + " m)";
      } else {
        if (!amb) return;
        var t1 = TTa ? TTa.emAmb(c.p[0], c.p[1], amb.base, amb) : null, t2 = TTa ? TTa.emReal(c.p[0], c.p[1], amb.base, function (S) { return S.tipo !== "forro"; }) : null;   /* (o telhado de verdade: a luminária do projeto antigo, que o seguia, sai como ELE_LUZ_ACIMA_PE, com a orientação) */
        lim = Math.max(t1 ? t1.y : amb.base + amb.pe, t2 ? t2.y : -Infinity) + 0.15; oQue = "o teto (" + f2(lim - 0.15) + " m)";
      }
      if (c.y <= lim + 1e-6) return;
      p("ELE_CAIXA_TETO", "erro", "C", "Caixa " + c.id + " a " + f2(c.y) + " m, acima d" + oQue, (parede ? "A caixa de embutir fica dentro da parede; ali não há parede." : "A caixa fica no teto do cômodo; acima dele não há como abrir para emendar o fio.") + " O orçamento conta a caixa.", [c.id],
        /^elecp-/.test(String(c.id)) ? [{ id: "apagar", texto: "Tirar a caixa de passagem", ops: [{ op: "apagar", id: c.id }] }] : [{ id: "nota-altura", texto: "Acerte a altura da luminária ou da caixa (Propriedades › Altura de montagem)." }]);
    });
    L.caixas.forEach(function (c) {
      /* ⚠ 25/10/2026: a caixa de PASSAGEM/DERIVAÇÃO que o "Circuitos e quadro" põe no eletroduto (js/elecircuitos.js e js/eletracado.js,
         ids "elecp-…" — NBR 5410 6.2.11.1.9) não tem ponto junto por natureza: é do eletroduto. Antes cada uma saía "caixa sem ponto"
         com a sugestão de TIRAR a caixa que a norma pede */
      if (c.dono || ehTue[c.id] || c.ladoSanca) return;
      /* a caixa do EXAUSTOR (js/exaustauto.js, "exab-<cômodo>-ponto", 29/12/2026) alimenta o aparelho ao lado: a correção "Tirar a caixa" deixava o exaustor sem força. Só vale com o exaustor daquele cômodo no modelo */
      var mx = /^(exab-.+-)ponto$/.exec(String(c.id)); if (mx && arr(est && est.familias).some(function (f) { return f && String(f.id).indexOf(mx[1]) === 0; })) return;
      if (/^elecp-/.test(String(c.id))) {
        if (chegaEletroduto(c)) return;
        p("ELE_CAIXA_SOLTA", "aviso", "C", "Caixa de passagem " + c.id + " sem eletroduto", "Nenhum eletroduto chega nesta caixa de passagem: o ponto dela foi tirado ou relançado e a rede foi refeita por outro caminho, ou o eletroduto que chegava nela foi apagado (o orçamento conta a caixa).", [c.id],
          [{ id: "apagar", texto: "Tirar a caixa", ops: [{ op: "apagar", id: c.id }] }]);
        return;
      }
      p("ELE_CAIXA_SOLTA", "aviso", "C", "Caixa elétrica " + c.id + " sem ponto", "A caixa não tem tomada, interruptor ou luminária junto (a ≤ 10 cm) nem aparelho a ≤ " + f2(C.distTue.valor) + " m: ponto movido sem a caixa, ou caixa sobrando (o orçamento conta a caixa).", [c.id],
        [{ id: "apagar", texto: "Tirar a caixa", ops: [{ op: "apagar", id: c.id }] }]);
    });

    /* ⚠ O TETO ASSUMIDO (29/12/2026, pedido #244): casa sem laje nem forro no modelo — a altura das luminárias, das caixas e dos eletrodutos é o pé-direito,
       não medida de projeto. UM aviso para a casa (não um por cômodo). Só o cômodo com luminária: sem ela nada foi posto no teto dele. */
    if (TTa && TTa.fechados) (function () {
      var FCa = {}, sem = [], acima = [], cotas = [];
      TTa.fechados().forEach(function (A) { FCa[A.id] = A; });
      L.ambientes.forEach(function (a) {
        var A = FCa[a.id], lum = L.pontos.filter(function (q) { return q.kind === "luminaria" && q.amb === a.id; }); if (!A || !lum.length) return;
        var D = TTa.dominante(a, a.base), y = !D ? a.base + a.pe : (D.assumido ? A.y : null); if (y == null) return;   /* tem laje ou forro */
        var nAc = acima.length; lum.forEach(function (q) { var yq = L.caixas.filter(function (c) { return c.dono === q.id; })[0]; yq = yq ? yq.y : null; if (yq != null && yq > y + 0.15) acima.push({ id: q.id, y: yq - a.base, pe: y - a.base }); });
        if (acima.length - nAc === lum.length) return;   /* nenhuma ficou no pé-direito: é o aviso de baixo */
        sem.push({ a: a, lum: lum }); var t = f2(y - a.base); if (cotas.indexOf(t) < 0) cotas.push(t);
      });
      if (sem.length) p("ELE_TETO_ASSUMIDO", "aviso", "C", "Altura do teto assumida em " + sem.length + (sem.length > 1 ? " cômodos" : " cômodo") + ": " + cotas.join(" e ") + " m",
        "O modelo não tem laje nem forro em " + sem.map(function (x) { return "\"" + x.a.nome + "\""; }).join(", ") + ". Luminárias, caixas e eletrodutos do teto ficaram no pé-direito (topo das paredes), e a altura não é do projeto.",
        sem.reduce(function (s, x) { return s.concat(x.lum.map(function (q) { return q.id; })); }, []),
        [{ id: "nota-teto", texto: "Lance a laje ou o forro desses cômodos. Se o telhado é aparente de propósito, escreva \"telhado aparente\" no Acabamento do forro do ambiente: a elétrica passa a seguir o telhado." }]);
      if (acima.length) p("ELE_LUZ_ACIMA_PE", "aviso", "C", acima.length + (acima.length > 1 ? " luminárias" : " luminária") + " acima do pé-direito", acima.map(function (x) { return x.id + " a " + f2(x.y) + " m (pé-direito " + f2(x.pe) + " m)"; }).join("; ") + ". O projeto foi feito seguindo a água do telhado, por cima das paredes.",
        acima.map(function (x) { return x.id; }), [{ id: "nota-acima", texto: "Apague as luminárias e os eletrodutos automáticos desses cômodos e rode o projeto elétrico de novo: elas saem no pé-direito." }]);
    })();

    /* a sanca é UM ponto, no driver (js/eleregras.js pontoDaSanca): as caixas dos outros lados são da ligação antiga, e por elas passa fio — por isso o conserto não é apagar */
    var porSanca = {}; arr(L.caixasLadoSanca).forEach(function (k) { (porSanca[k.sanca] = porSanca[k.sanca] || []).push(k); });
    Object.keys(porSanca).forEach(function (s) {
      p("ELE_SANCA_LADOS", "aviso", "C", "Sanca " + s + " com caixa em " + porSanca[s].length + " lado(s) além do driver", "A fita de LED da sanca tem um ponto só, o do driver; os outros lados emendam na fita, em baixa tensão. Estas caixas e os eletrodutos delas são de um projeto feito antes desta regra (o orçamento conta).", porSanca[s].map(function (k) { return k.id; }),
        [{ id: "nota-sanca", texto: "Rode Instalações › Projeto elétrico completo: ele refaz a ligação da sala só pelo driver." }]);
    });

    /* ⚠ O CANTO VIVO (29/12/2026, #244). O corrugado que sobe da laje para a parede, ou muda de direção na laje, faz uma curva; no modelo antigo (e no traçado à mão) ele vira em
       esquina, o que ninguém executa: o conduíte estrangula e o fio não passa. O canto = onde a conta do arco (js/biminst.js curvasDe, a mesma do 3D e do orçamento) poria uma curva de
       75° a 105° se o eletroduto a tivesse, e ele não a tem. UM achado com todos os cantos: um projeto antigo tem dezenas, e um aviso por canto escondia o resto da lista. */
    var tEl = arr(est && est.instalacoes && est.instalacoes.trechos).filter(function (t) { return t && t.sistema === "eletrica" && t.p1 && t.p2; }), BI0 = BIn(), Rg = R.TRAJETO && R.TRAJETO.raioCurva;
    if (BI0 && BI0.curvasDe && Rg && tEl.length) (function () {
      var pcs = arr(est.instalacoes.pecas), tem = BI0.curvasDe(tEl, pcs), seria = BI0.curvasDe(tEl.map(function (t) { var n = {}; Object.keys(t).forEach(function (k) { n[k] = t[k]; }); n.curvaDN = Rg.valor; return n; }), pcs), vira = {}, cantos = 0;
      Object.keys(seria).forEach(function (id) {
        ["p1", "p2"].forEach(function (l) {
          var c = seria[id][l], ja = tem[id] && tem[id][l]; if (!c || ja || c.del < 75 * Math.PI / 180 || c.del > 105 * Math.PI / 180) return;
          vira[id] = 1; if (String(id) < String(c.viz)) cantos++;
        });
      });
      var ids = Object.keys(vira); if (!ids.length) return;
      p("ELE_CANTO_VIVO", "aviso", "C", cantos + (cantos > 1 ? " cantos" : " canto") + " de 90° no eletroduto corrugado, sem curva", "O corrugado não vira em esquina: ele estrangula e o fio não passa. Entre duas caixas ele faz uma curva aberta (raio de " + Rg.valor + " vezes o diâmetro, critério RA), e é por ela que o 3D, a planta e o orçamento medem.", ids.slice(0, 40),
        [{ id: "curva", texto: "Trocar os cantos por curvas", ops: ids.map(function (id) { return { op: "instAlterar", id: id, curvaDN: Rg.valor }; }) }]);
    })();
    /* ⚠ O CORTE DEITADO EM PAREDE ESTRUTURAL (29/12/2026, #244). Parede de bloco estrutural só leva o eletroduto em pé, por dentro do furo do bloco: o corte deitado tira a seção que
       carrega a casa. Vale para o que o sistema traçou (a parede virou estrutural depois) e para o feito à mão. O do sistema refaz sozinho; o feito à mão é de quem fez. */
    var EP0 = EPa(), corE = EP0 && EP0.cortesEstruturais ? EP0.cortesEstruturais(est) : [];
    if (corE.length) {
      var doSist = corE.filter(function (c) { return /^elec-/.test(c.id); }), aMao = corE.filter(function (c) { return !/^elec-/.test(c.id); });
      if (doSist.length) (function () {
        var Ci = ECi(), r = null; try { r = Ci && Ci.lancar ? Ci.lancar({ estado: est, avaliarFam: aval, criterios: o.criterios, loteId: "corr" }) : null; } catch (e) { r = null; }
        acusa(doSist, r && r.ok && arr(r.ops).length ? { id: "relancar", texto: "Refazer esses eletrodutos em pé, pelo teto (o que atende fica)", ops: r.ops } : { id: "nota-corte", texto: "Rode Instalações › Projeto elétrico completo: ele refaz esses eletrodutos em pé." });
      })();
      if (aMao.length) acusa(aMao, { id: "nota-corte-mao", texto: "Este eletroduto foi feito à mão. Passe-o pelo teto ou pelo piso e desça em pé no furo do bloco, ou confirme com quem calculou a estrutura." });
    }
    function acusa(Lc, sol) {
      var ps = Lc.map(function (c) { return c.parede; }).filter(function (w, i, Lx) { return Lx.indexOf(w) === i; }), m = Lc.reduce(function (s, c) { return s + c.m; }, 0);
      p("ELE_CORTE_ESTRUTURAL", "erro", "C", f2(m) + " m de eletroduto deitado em parede de bloco estrutural (" + ps.join(", ") + ")", "Parede estrutural não leva corte na horizontal nem inclinado: o bloco cortado deixa de carregar. O eletroduto passa em pé, pelo furo do bloco.", Lc.map(function (c) { return c.id; }).concat(ps), [sol]);
    }

    /* solução que o lançador não conseguiu montar (sem posição livre): não promete "Lançar…" sem botão — diz o que fazer à mão */
    probs.forEach(function (q) { q.solucoes.forEach(function (s) { if (s.ops && !s.ops.length) { delete s.ops; s.id = "nota-" + s.id; s.texto = "Sem posição livre automática para isso: lance à mão (Instalações › Tomada e interruptor) e rode o auditor de novo."; } }); });
    var porCod = {}; probs.forEach(function (q) { porCod[q.codigo] = (porCod[q.codigo] || 0) + 1; });
    return { problemas: probs, porCodigo: porCod, criterios: C, aviso: "NBR 5410:2004 conferida no item (versão corrigida de 2008). Circuitos, quadro e condutor: Instalações › Auditar circuitos.", norma: R.NORMA,
      ambientes: L.ambientes.map(function (a) { return { id: a.id, nome: a.nome, grupo: a.cls.grupo, area: a.area, perimetro: a.perimetro }; }) };
  }

  var EleAuditor = { auditar: auditar, semPecas: semPecas, naParede: naParede };
  global.EleAuditor = EleAuditor;
  if (typeof module !== "undefined" && module.exports) module.exports = EleAuditor;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
