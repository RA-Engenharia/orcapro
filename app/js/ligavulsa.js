/* =====================================================================
 * ligavulsa.js — LIGAÇÃO PARAFUSADA AVULSA (sem modelo), 27/12/2026. Motor PURO (ES5, sem DOM).
 *   LigAvulsa.calcular(e) → resultado no contrato do js/nativcalc.js (+ .dados com as peças e os parafusos)
 *
 * NÃO TEM CONTA PRÓPRIA: monta duas peças virtuais com o js/metalcriar.js e usa os motores das ligações da casa —
 *   js/acoligsugere.js (escolhe a tipologia e dimensiona pelo js/acoligcalc2.js) e js/metalligacao.js (chapas,
 *   parafusos e furos). Os esforços e a condição do nó são os informados. O veredito do motor nunca é melhorado.
 * FORÇA AXIAL: a Ligação inteligente ainda não a leva em todas as tipologias; aqui ela entra na conta (ctx.entradaExtra) e, no tipo
 *   que não tem essa conta, REPROVA — nunca passa calada. A escolha automática prefere um tipo que a considere.
 * Unidades: kN, kN·m; geometria em m.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; c = c == null ? 2 : c; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  /* motores usados; no Node cada um é carregado e posto no global, porque eles se enxergam pelo nome */
  var MOTORES = [["PerfisAco", "./perfisaco.js"], ["BimArq", "./bimarq.js"], ["BimEdit", "./bimedit.js"], ["BimPrecisao", "./bimprecisao.js"], ["BimMetalNorma", "./metalnorma.js"],
    ["BimMetal", "./metalpeca.js"], ["MetalCriar", "./metalcriar.js"], ["BimMetalLig", "./metalligacao.js"], ["AcoMateriais", "./acomateriais.js"], ["AcoSecao", "./acosecao.js"],
    ["AcoDim8800", "./acodim8800.js"], ["AcoLigCalc", "./acoligcalc.js"], ["AcoDimensionar", "./acodimensionar.js"], ["AcoLigTipos", "./acoligtipos.js"], ["AcoLigCalc2", "./acoligcalc2.js"], ["AcoLigSugere", "./acoligsugere.js"]];
  function motores() {
    var o = {}, falta = [];
    MOTORES.forEach(function (m) { var x = dep(m[0], m[1]); if (x && !global[m[0]] && typeof require === "function") global[m[0]] = x; if (!x) falta.push(m[0]); o[m[0]] = x; });
    o.falta = falta; return o;
  }

  var SITUACOES = [["vp-mesa", "Viga na mesa do pilar"], ["vp-alma", "Viga na alma do pilar"], ["vv", "Viga apoiada em viga"], ["emenda", "Emenda de viga"]];
  var APLIC = { "vp-mesa": "viga-mesa-pilar", "vp-alma": "viga-alma-pilar", "vv": "viga-viga", "emenda": "emenda-viga" };

  /* as tipologias que o catálogo conhece e que não têm solda na obra */
  function tipologias() {
    var T = dep("AcoLigTipos", "./acoligtipos.js"), o = [], vistos = {};
    if (!T) return o;
    T.TIPOS.forEach(function (t) {
      if (t.meio === "soldada" || vistos[t.id]) return;
      if (!t.aplicacoes || !t.aplicacoes.some(function (a) { return /pilar|viga-viga|emenda-viga/.test(a); })) return;
      vistos[t.id] = 1; o.push([t.id, t.nome]);
    });
    return o;
  }

  function normalizar(e) {
    return { sit: e.sit || "vp-mesa", viga: e.viga || "", apoio: e.apoio || "", aco: e.aco || "ASTM A572 Gr.50", rigido: e.rigido === "sim" || e.rigido === true,
      V: Math.abs(num(e.V, 0)), M: Math.abs(num(e.M, 0)), N: num(e.N, 0), topo: e.topo === "termina" ? "termina" : "continua", topos: e.topos === "baixa" ? "baixa" : "alinhados",
      desnivel: num(e.desnivel, 100), tipologia: e.tipologia || "auto", campo: e.campo !== "nao" };
  }

  /* recuo (m): meia folga entre as pontas da emenda, onde entram as duas chapas de topo */
  function pecas(M, o, recuo) {
    var MC = M.MetalCriar, H = 4, seq = 0, rc = recuo || 0;
    function id(c) { if (c && !c.erro) c.id = "lig" + (++seq); return c; }
    var viga, apoio;
    if (o.sit === "emenda") {
      viga = id(MC.barra([0, H, 0], [1.2 - rc, H, 0], { ferr: "viga", cat: o.viga }));
      apoio = id(MC.barra([1.2 + rc, H, 0], [2.4, H, 0], { ferr: "viga", cat: o.viga }));
    } else if (o.sit === "vv") {
      apoio = id(MC.barra([0, H, -0.8], [0, H, 0.8], { ferr: "viga", cat: o.apoio }));
      var y = o.topos === "baixa" ? H - Math.max(0, o.desnivel) / 1000 : H;
      viga = id(MC.barra([0, y, 0], [1.2, y, 0], { ferr: "viga", cat: o.viga }));
    } else {
      apoio = id(MC.pilar([0, 0, 0], { base: H - 1.2, topo: o.topo === "termina" ? H : H + 0.8, cat: o.apoio, giro: o.sit === "vp-alma" ? 90 : 0 }));
      viga = id(MC.barra([0, H, 0], [1.2, H, 0], { ferr: "viga", cat: o.viga }));
    }
    return { viga: viga, apoio: apoio };
  }

  function calcular(e) {
    var N = NC(), o = normalizar(e || {}), M = motores();
    if (M.falta.length) return N.invalido("lig-avulsa", "Faltam motores de ligação: " + M.falta.join(", ") + ".");
    if (!SITUACOES.some(function (s) { return s[0] === o.sit; })) return N.invalido("lig-avulsa", "Escolha a situação da ligação.");
    if (!o.viga) return N.invalido("lig-avulsa", "Escolha o perfil da viga.");
    if (o.sit !== "emenda" && !o.apoio) return N.invalido("lig-avulsa", "Escolha o perfil do apoio (pilar ou viga principal).");
    if (!(o.V > 0 || o.M > 0 || Math.abs(o.N) > 0)) return N.invalido("lig-avulsa", "Informe os esforços de cálculo na ligação.");
    if (!o.rigido && o.M > 0 && o.sit !== "emenda") return N.invalido("lig-avulsa", "Nó rotulado não passa momento: zere o momento ou marque a ligação como rígida.");
    var aco = M.AcoMateriais.aco(o.aco); if (!aco) return N.invalido("lig-avulsa", "Escolha o aço.");

    var P = pecas(M, o);
    if (!P.viga || P.viga.erro || !P.apoio || P.apoio.erro) return N.invalido("lig-avulsa", (P.viga && P.viga.erro) || (P.apoio && P.apoio.erro) || "Perfil não encontrado no catálogo.");
    var S = M.AcoLigSugere, ctx = S.analisar([P.viga, P.apoio], {});
    if (!ctx.ok) return N.invalido("lig-avulsa", ctx.motivo || "Não entendi o encontro dessas peças.");
    ctx.pecas.forEach(function (p) { p.aco = { id: aco.id, fy: aco.fy, fu: aco.fu }; });
    /* a emenda é sempre contínua: sem isto a escolha saía com o aviso falso de nó rotulado */
    if (o.sit === "emenda") o.rigido = true;
    ctx.entradaExtra = { comAxial: true };
    if (o.sit === "vp-mesa" || o.sit === "vp-alma") ctx.entradaExtra.nVigasNo = 1;   /* β da EN 1993-1-8 (Tabela 5.4): aqui existe uma viga só */
    ctx.no = { rigido: o.rigido, fonte: "informado", texto: o.rigido ? "nó rígido (informado)" : "nó rotulado (informado)" };
    ctx.esforcos = [{ comb: "ELU", V: o.V, M: o.M, N: o.N }]; ctx.estimativa = false; ctx.origemEsforcos = "informados";
    var sg = S.sugerir(ctx, o.campo ? { execucao: "parafusada" } : {});
    if (!sg.ok || !sg.opcoes.length) return N.invalido("lig-avulsa", sg.motivo || "Nenhuma tipologia para este encontro.");
    var todas = sg.todasOpcoes || sg.opcoes;
    var limN = Math.max(1, 0.05 * o.V);
    function semN(x) { return !!(x.resultado && x.resultado.axialIgnorada > limN); }
    var op = o.tipologia === "auto" ? (todas.filter(function (x) { return x.passa && !semN(x) && !(x.avisos || []).some(function (a) { return /INCOER/.test(a); }); })[0] || todas.filter(function (x) { return !semN(x); })[0] || sg.opcoes[0]) : todas.filter(function (x) { return x.tipologia === o.tipologia; })[0];
    if (!op) return N.invalido("lig-avulsa", "Essa tipologia não serve para este encontro. Escolha Automática ou uma destas: " + todas.map(function (x) { return x.nome; }).join("; ") + ".");

    var B = N.novo("lig-avulsa"), r = op.resultado || {};
    (r.verificacoes || []).forEach(function (v) { B.ver(v.nome, v.solicitante, v.resistencia, v.unidade || "", { item: v.item || "" }); });
    (r.naoVerificado || []).forEach(function (t) { if (semN(op) && /^Força axial da viga/.test(t)) return;   /* já sai como falha, abaixo */
      var tx = typeof t === "string" ? t : (t.tema || "") + " " + (t.motivo || "");
      /* o método dos componentes não conta o enrijecedor: sem dizer isso, parece contradizer as verificações, que contam */
      if (/^Momento resistente pelo método/.test(tx) && r.dimensoes && r.dimensoes.enrijecedores) tx += " Este valor é um limite inferior: não conta os enrijecedores do pilar, que as verificações acima contam.";
      B.pendencia(tx); });
    /* ⚠ bloqueante é uma LISTA de motivos (vazia = nada); cada um reprova, como na Ligação inteligente */
    if (semN(op)) B.ver("Força axial na ligação", Math.abs(o.N), null, "kN", { sit: "falha", obs: "este tipo não tem conta com força axial" + (o.sit === "vv" ? ": leve a força axial por outro caminho (contraventamento, laje) ou use outra solução" : ": escolha Automática, chapa simples ou uma ligação de momento") });
    [].concat(r.bloqueante || []).forEach(function (t) { B.ver("Item que bloqueia a ligação (não verificado)", null, null, "", { sit: "falha", obs: String(t) }); });

    /* desenho: a mesma macro que o "Aplicar" da Ligação inteligente usa no modelo */
    var geo = null, ap = op.aplicar, porId = {};
    porId[P.viga.id] = P.viga; porId[P.apoio.id] = P.apoio;
    if (ap && o.sit === "emenda" && ap.macro === "chapaExtremidade") { P = pecas(M, o, (ap.par && ap.par.t) || 0); porId = {}; porId[P.viga.id] = P.viga; porId[P.apoio.id] = P.apoio; }
    if (ap && M.BimMetalLig[ap.macro]) {
      geo = M.BimMetalLig[ap.macro].apply(M.BimMetalLig, ap.ordem.map(function (i) { return porId[i]; }).concat([ap.par]));
      if (!geo.ok) { B.pendencia("Desenho: " + (geo.motivo || geo.erro || "a macro não montou as peças.")); geo = null; }
    } else B.pendencia("Esta tipologia não tem desenho automático: só o cálculo.");
    if (geo) reforcosDoPilar(M, P, ap, geo).forEach(function (t) { B.pendencia(t); });
    if (r.dimensoes && r.dimensoes.diagonal) B.pendencia("Diagonal de reforço na alma do pilar: calculada, mas sem desenho.");
    var conf = [];
    if (geo) {
      (geo.conferencia || []).forEach(function (c) { (c.avisos || []).forEach(function (t) { var tx = t && t.texto ? t.texto : String(t); conf.push(c.peca + ": " + tx); }); });
      (geo.avisos || []).forEach(function (t) { if (/mínimo|máximo|não cabe|menos que/.test(t) && conf.indexOf(t) < 0) conf.push(t); });
      var unicos = []; conf.forEach(function (t) { if (unicos.indexOf(t) < 0) unicos.push(t); }); conf = unicos;
      B.ver("Distâncias dos furos e encaixe (NBR 8800, 6.3.9 a 6.3.12)", null, null, "", conf.length ? { sit: "atencao", obs: conf.length + " aviso(s): " + conf.slice(0, 3).join(" · ") + (conf.length > 3 ? " · e mais " + (conf.length - 3) : "") } : { sit: "ok", obs: "nenhum aviso" });
    }
    (op.avisos || []).forEach(function (t) { B.aviso(t); });
    (r.notas || []).forEach(function (t) { B.aviso(t); });
    /* ⚠ nunca melhorar o veredito do motor: não passou lá, não passa aqui */
    if (!op.passa && !B.temFalha()) B.ver("A ligação não passa: " + (r.governante || "veja os reforços"), null, null, "", { sit: "falha" });
    (op.reforcos || []).forEach(function (t) { B.aviso("Reforço: " + (typeof t === "string" ? t : (t.texto || t.nome || ""))); });

    B.premissa("Encontro", SITUACOES.filter(function (s) { return s[0] === o.sit; })[0][1] + " · " + o.viga + (o.sit === "emenda" ? "" : " em " + o.apoio), "informado");
    B.premissa("Esforços de cálculo", "V = " + br(o.V, 1) + " kN · M = " + br(o.M, 1) + " kN·m · N = " + br(o.N, 1) + " kN", "informados (combinação última)");
    B.premissa("Tipologia", op.nome + " — " + (op.justificativa || ""), op.regra ? "regra " + op.regra.id : "");
    B.premissa("Aço das peças", aco.id + " · chapas ASTM A36 (quando há chapa)", "informado");
    if (Math.abs(o.N) > 0 && /^vp-/.test(o.sit) && /^chapa-(simples|dupla)/.test(op.tipologia) && !semN(op)) B.pendencia("Força axial na " + (o.sit === "vp-alma" ? "alma" : "mesa") + " do pilar: a flexão local do pilar no ponto da chapa não foi verificada.");
    if (ctx.entradaExtra.nVigasNo === 1 && o.rigido) B.premissa("Vigas no nó", "uma só, de um lado do pilar", "com outra viga do lado oposto, confira o painel da alma");
    B.pendencia("Pilar, viga e solda de fábrica: conferir no projeto da estrutura (aqui só a ligação).");
    B.norma("NBR 8800:2008");

    return B.fechar({
      assinatura: N.assinatura(e),
      dados: { entrada: o, tipologia: op.tipologia, nome: op.nome, passa: op.passa && !semN(op), razao: r.razao, governante: r.governante, resumoDesenho: geo ? geo.resumo : (r.resumo || ""), conferencia: conf,
        opcoes: todas.map(function (x) { return { tipologia: x.tipologia, nome: x.nome, passa: x.passa && !semN(x), semAxial: semN(x), razao: x.resultado && x.resultado.razao, temDesenho: !!x.aplicar, escolhida: x === op }; }),
        fora: (sg.fora || []).map(function (f) { return { nome: f.nome || f.tipologia, motivo: f.motivo }; }),
        membros: membrosDesenho(P, geo), geo: geo, aco: aco.id }
    });
  }
  /* ⚠ enrijecedores e chapa de reforço do pilar: a verificação conta com eles, então têm de sair no desenho (a macro da ligação não os
     põe; na Ligação inteligente quem põe é o js/metalligsugui.js, da mesma forma). → o que não deu para desenhar */
  function reforcosDoPilar(M, P, ap, geo) {
    var BM = M.BimMetal, mp = BM.membro(P.apoio), mv = BM.membro(P.viga), falta = [];
    if (!mp || !mv) return falta;
    var xc = (mv.Pref[1] - mp.Pref[1]) * (mp.X[1] < 0 ? -1 : 1) - mp.xOff, h = mv.s.alt / 2 - num(mv.perfil.tf, 0.01) / 2;
    (ap.enrijecedores || []).forEach(function (en) {
      var t = en.t || 0.0125;
      [xc + h, xc - h].forEach(function (x) {
        var re = M.BimMetalLig.enrijecedor(P.apoio, { x: Math.max(t / 2 + 0.002, Math.min(mp.L - t / 2 - 0.002, x)), t: t, lig: geo.lig, aco: en.aco || undefined });
        if (re.ok) { geo.pecas = geo.pecas.concat(re.pecas); geo.conferencia = (geo.conferencia || []).concat(re.conferencia || []); } else falta.push("Enrijecedor do pilar sem desenho: " + (re.motivo || ""));
      });
    });
    (ap.reforcos || []).forEach(function (rf) {
      var rr = M.BimMetalLig.reforcoAlma(P.apoio, { x: xc, t: rf.t || 0.008, altura: mv.s.alt + 0.2, lig: geo.lig, aco: rf.aco || undefined });
      if (rr.ok) geo.pecas = geo.pecas.concat(rr.pecas); else falta.push("Chapa de reforço da alma sem desenho: " + (rr.motivo || ""));
    });
    return falta;
  }
  /* as duas peças como ficam depois do ajuste de ponta que a ligação pede */
  function membrosDesenho(P, geo) {
    var out = {}; out[P.viga.id] = P.viga; out[P.apoio.id] = P.apoio;
    if (geo) (geo.ajustes || []).forEach(function (a) { if (a && a._apos && out[a.id]) { out[a.id] = a._apos; out[a.id].id = a.id; } });
    return [out[P.viga.id], out[P.apoio.id]];
  }

  var LigAvulsa = { calcular: calcular, tipologias: tipologias, motores: motores, SITUACOES: SITUACOES, APLIC: APLIC };
  global.LigAvulsa = LigAvulsa;
  if (typeof module !== "undefined" && module.exports) module.exports = LigAvulsa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
