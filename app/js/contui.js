/* =====================================================================
 * contui.js — ferramentas de CONTENÇÃO E GEOTECNIA na janela única (js/nativcalcui.js). Só fiação: campos,
 * leitura das seções do modelo e a tela. A conta está nos motores puros (js/contmuro.js, js/contcortina.js).
 *   ContUI.MUROS · ContUI.CORTINA · ContUI.TIRANTES · ContUI.GRAMPO · ContUI.REBAIXO (ferramentas)   ContUI.registrar(reg)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function ou(v) { return num(v, null); }
  function txt(v) { return v == null || (typeof v === "number" && !isFinite(v)) ? "" : String(v).replace(".", ","); }
  function fmt(v, n) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function fs(v) { return v == null || !isFinite(v) || v >= 999 ? "> 999" : fmt(v, 2); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function destaques(l) { return '<div class="nc-destaques">' + l.map(function (x) { return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>"; }
  function tabela(cab, linhas) { return '<table class="nc-tab"><thead><tr>' + cab.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + linhas.map(function (l) { return "<tr>" + l.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }

  /* ------------------------------------------------------------ seções com muro já desenhadas no modelo */
  function murosDoModelo() {
    var B = global.BIM, C = dep("InfCont", "./infcont.js"); if (!B || !B.editarOps || !C) return [];
    try { return C.ultimas(B.editarOps().filter(function (o) { return C.ehCont(o); })).filter(function (o) { return o.muro; }); } catch (e) { return []; }
  }
  function opcoesSecao() {
    var l = murosDoModelo();
    return [["", l.length ? "escolha a seção" : "nenhuma seção com muro no modelo"]].concat(l.map(function (o) { return [o.id, o.nome || "Contenção " + o.id]; }));
  }
  function puxarSecao(v) {
    var CM = dep("ContMuro", "./contmuro.js"), op = murosDoModelo().filter(function (o) { return o.id === v.secao; })[0];
    if (!op) return { erro: "Escolha no campo \"Seção do modelo\" uma seção com muro (criada em Estabilidade de taludes)." };
    var e = CM.entradaDaOp(op);
    if (!e) return { erro: "A seção está sem a cota da base do muro." };
    if (e.camadas.length > 8) return { erro: "A seção tem mais de 8 camadas: esta janela trabalha com até 8." };
    return { valores: valoresDe(e), msg: "Dados de \"" + (op.nome || op.id) + "\" (alturas relativas à base do muro). A seção do modelo não muda." };
  }
  var CAMPOS_N = ["H", "B", "tc", "ar", "bp", "tb", "ts", "tsb", "D", "gamma", "deltaBase", "adesaoBase", "sigAdm", "passivoFator", "fsTomb", "fsDesliz", "fsGlobal", "delta", "beta", "q", "na", "fundo", "comprimento"];
  function valoresDe(e) {
    var v = {};
    CAMPOS_N.forEach(function (k) { v[k] = txt(e[k]); });
    v.tipo = e.tipo || "gravidade"; v.teoria = e.teoria === "coulomb" ? "coulomb" : "rankine"; v.alinhar = e.alinhar === "frente" ? "frente" : "tardoz";
    v.passivo = e.passivo === true; v.passivoNoTombamento = e.passivoNoTombamento === true; v.desprezarCoesao = e.desprezarCoesao === true;
    v.fonteFS = e.fonteFS || ""; v.trinca = e.trinca || "";
    v.degraus = (e.degraus || []).map(function (d) { return txt(d.w) + "x" + txt(d.h); }).join("; ");
    v.nCam = String(Math.max(1, e.camadas.length));
    for (var i = 1; i <= 8; i++) {
      var c = e.camadas[i - 1] || {};
      ["nome", "topo", "gamma", "gsat", "c", "phi"].forEach(function (k) { v["c" + i + "_" + k] = k === "nome" ? (c.nome || "") : txt(c[k]); });
    }
    return v;
  }
  function degraus(t) { return String(t || "").split(";").map(function (p) { var q = p.split(/[x×]/); return { w: num(q[0], NaN), h: num(q[1], NaN) }; }).filter(function (d) { return d.w > 0 && d.h > 0; }); }

  /* a mesma escolha em toda ferramenta que busca círculo de ruptura (InfContEstab.opcaoTrinca) */
  var TRINCA = { k: "trinca", rotulo: "Trinca de tração no topo", tipo: "sel", opcoes: [["", "Automática, seca"], ["agua", "Automática, cheia d'água"], ["nao", "Não considerar"]], padrao: "", grupo: "Ruptura global", ajuda: "em solo coesivo o topo abre; cheia d'água é o caso da chuva" };

  /* ------------------------------------------------------------ MUROS */
  var G = function (t) { return function (v) { return (v.tipo || "gravidade") === t; }; };
  var GF = function (v) { return v.tipo === "flexao"; };
  var camposCamada = (function () {
    var l = [{ k: "nCam", rotulo: "Número de camadas", tipo: "sel", opcoes: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"]], padrao: "1", grupo: "Solo (de cima para baixo)", ajuda: "a última camada continua abaixo da base: é o solo de fundação" }];
    var mk = function (i) {
      var g = "Camada " + i + (i === 1 ? " (de cima)" : ""), se = function (v) { return num(v.nCam, 1) >= i; };
      var f = [{ k: "c" + i + "_nome", rotulo: "Nome", tipo: "txt", grupo: g, se: se }];
      if (i > 1) f.push({ k: "c" + i + "_topo", rotulo: "Começa na altura", un: "m", tipo: "num", grupo: g, se: se, ajuda: "acima da base do muro; negativo = abaixo" });
      f.push({ k: "c" + i + "_gamma", rotulo: "Peso específico γ", un: "kN/m³", tipo: "num", grupo: g, se: se },
        { k: "c" + i + "_gsat", rotulo: "γ saturado", un: "kN/m³", tipo: "num", grupo: g, se: se, ajuda: "só com água" },
        { k: "c" + i + "_c", rotulo: "Coesão c'", un: "kPa", tipo: "num", grupo: g, se: se },
        { k: "c" + i + "_phi", rotulo: "Atrito φ'", un: "°", tipo: "num", grupo: g, se: se });
      return f;
    };
    for (var i = 1; i <= 8; i++) l = l.concat(mk(i));
    return l;
  })();

  var MUROS = {
    id: "muro-contencao", titulo: "Muro de contenção",
    dados: [
      { k: "secao", rotulo: "Seção do modelo", tipo: "sel", opcoes: opcoesSecao, grupo: "Modelo (opcional)" },
      { k: "tipo", rotulo: "Tipo de muro", tipo: "sel", opcoes: [["gravidade", "Gravidade"], ["flexao", "Flexão (L ou T)"], ["gabiao", "Gabião"]], padrao: "gravidade", grupo: "Muro" },
      { k: "H", rotulo: "Altura total H", un: "m", tipo: "num", grupo: "Muro", se: function (v) { return v.tipo !== "gabiao"; } },
      { k: "B", rotulo: "Largura da base B", un: "m", tipo: "num", grupo: "Muro", se: function (v) { return v.tipo !== "gabiao"; } },
      { k: "tc", rotulo: "Largura do topo", un: "m", tipo: "num", grupo: "Muro", se: G("gravidade") },
      { k: "ar", rotulo: "Inclinação do tardoz (recuo no topo)", un: "m", tipo: "num", grupo: "Muro", se: G("gravidade") },
      { k: "bp", rotulo: "Ponta (frente do fuste)", un: "m", tipo: "num", grupo: "Muro", se: GF },
      { k: "tb", rotulo: "Espessura da sapata", un: "m", tipo: "num", grupo: "Muro", se: GF },
      { k: "ts", rotulo: "Fuste no topo", un: "m", tipo: "num", grupo: "Muro", se: GF },
      { k: "tsb", rotulo: "Fuste na base", un: "m", tipo: "num", grupo: "Muro", se: GF },
      { k: "degraus", rotulo: "Degraus (largura x altura, de baixo para cima)", tipo: "txt", grupo: "Muro", se: G("gabiao"), ph: "2x1; 1,5x1; 1x1" },
      { k: "alinhar", rotulo: "Face alinhada", tipo: "sel", opcoes: [["tardoz", "Tardoz (degraus na frente)"], ["frente", "Frente (degraus no aterro)"]], padrao: "tardoz", grupo: "Muro", se: G("gabiao") },
      { k: "D", rotulo: "Pé enterrado D (terreno da frente)", un: "m", tipo: "num", grupo: "Muro" },
      { k: "comprimento", rotulo: "Comprimento do muro", un: "m", tipo: "num", grupo: "Muro", ajuda: "vazio = quantitativos por metro" },
      { k: "gamma", rotulo: "Peso específico do muro", un: "kN/m³", tipo: "num", grupo: "Material e base", ajuda: "concreto armado: 25 (NBR 6120); gabião: γ da caixa cheia, já com os vazios" },
      { k: "deltaBase", rotulo: "Atrito base–solo δ", un: "°", tipo: "num", grupo: "Material e base" }, { k: "adesaoBase", rotulo: "Adesão na base", un: "kPa", tipo: "num", grupo: "Material e base", ajuda: "vazio = zero" },
      { k: "sigAdm", rotulo: "σ admissível do solo da base", un: "kPa", tipo: "num", grupo: "Material e base", ajuda: "do laudo (100 kPa = 1,0 kgf/cm²)" },
      { k: "fsTomb", rotulo: "FS mínimo ao tombamento", tipo: "num", grupo: "Critérios (do projetista)" }, { k: "fsDesliz", rotulo: "FS mínimo ao deslizamento", tipo: "num", grupo: "Critérios (do projetista)" },
      { k: "fsGlobal", rotulo: "FS mínimo à ruptura global", tipo: "num", grupo: "Critérios (do projetista)" }, { k: "fonteFS", rotulo: "Fonte dos FS", tipo: "txt", grupo: "Critérios (do projetista)", ph: "ex.: NBR 11682, tabela ..." },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Concreto armado", se: GF },
      { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "4", grupo: "Concreto armado", se: GF }
    ],
    cargas: [
      { k: "q", rotulo: "Sobrecarga sobre o aterro q", un: "kPa", tipo: "num", grupo: "Aterro" }, { k: "beta", rotulo: "Talude do aterro β", un: "°", tipo: "num", grupo: "Aterro" },
      { k: "na", rotulo: "Nível d'água no aterro", un: "m", tipo: "num", grupo: "Aterro", ajuda: "altura acima da base; vazio = sem água" },
      { k: "teoria", rotulo: "Teoria do empuxo", tipo: "sel", opcoes: [["rankine", "Rankine"], ["coulomb", "Coulomb (só gravidade)"]], padrao: "rankine", grupo: "Empuxo" },
      { k: "delta", rotulo: "Atrito solo–muro δ", un: "°", tipo: "num", grupo: "Empuxo", se: function (v) { return v.teoria === "coulomb"; } },
      { k: "desprezarCoesao", rotulo: "Desprezar a coesão no empuxo (a favor da segurança)", tipo: "check", padrao: true, grupo: "Empuxo" },
      { k: "passivo", rotulo: "Contar o empuxo passivo na frente", tipo: "check", grupo: "Empuxo" },
      { k: "passivoFator", rotulo: "Fator de redução do passivo (0 a 1)", tipo: "num", grupo: "Empuxo", se: function (v) { return !!v.passivo; } },
      { k: "passivoNoTombamento", rotulo: "Passivo também no tombamento", tipo: "check", grupo: "Empuxo", se: function (v) { return !!v.passivo; } },
      { k: "fundo", rotulo: "Profundidade da busca global abaixo da base", un: "m", tipo: "num", grupo: "Ruptura global", ajuda: "vazio = a altura do muro" },
      TRINCA
    ].concat(camposCamada),
    acoesDados: [{ rotulo: "Puxar os dados da seção escolhida", fn: puxarSecao }],
    entrada: function (v) {
      var e = { tipo: v.tipo || "gravidade", teoria: v.teoria === "coulomb" ? "coulomb" : "rankine", alinhar: v.alinhar === "frente" ? "frente" : "tardoz",
        passivo: !!v.passivo, passivoNoTombamento: !!v.passivoNoTombamento, desprezarCoesao: !!v.desprezarCoesao, fonteFS: v.fonteFS || "",
        degraus: degraus(v.degraus), fck: num(v.fck, 25), cob: num(v.cob, 4), trinca: v.trinca || "" };
      CAMPOS_N.forEach(function (k) { e[k] = ou(v[k]); });
      e.camadas = [];
      for (var i = 1; i <= Math.max(1, num(v.nCam, 1)); i++) e.camadas.push({ nome: v["c" + i + "_nome"] || "", topo: i > 1 ? ou(v["c" + i + "_topo"]) : null, gamma: ou(v["c" + i + "_gamma"]), gsat: ou(v["c" + i + "_gsat"]), c: ou(v["c" + i + "_c"]), phi: ou(v["c" + i + "_phi"]) });
      return e;
    },
    calcular: function (e) {
      var sem = e.camadas.filter(function (c, i) { return i && c.topo == null; });
      if (sem.length) return dep("NativCalc", "./nativcalc.js").invalido("contmuro", "Informe a altura onde começa cada camada abaixo da primeira.");
      return dep("ContMuro", "./contmuro.js").calcular(e);
    },
    resumo: function (r) {
      var d = r.detalhe, v = d.ver, q = r.quantitativos, pm = q.porMetro ? " /m" : "";
      return destaques([["Tombamento FS", fs(v.tombamento.FS)], ["Deslizamento FS", fs(v.deslizamento.FS)], ["Ruptura global FS", d.global && d.global.ok ? fs(d.global.FS) : "-"],
        ["Tensão máxima na base", isFinite(v.base.sigMax) ? fmt(v.base.sigMax, 0) + " kPa" : "fora da base"], ["Empuxo (horizontal)", fmt(v.forcas.Eh + v.forcas.Ew, 1) + " kN/m"],
        ["Volume do muro", fmt(q.concretoM3, 2) + " m³" + pm], ["Fôrma", r.entrada.tipo === "gabiao" ? "-" : fmt(q.formaM2, 1) + " m²" + pm]].concat(q.acoKg != null ? [["Aço CA-50", fmt(q.acoKg, 0) + " kg" + pm]] : []));
    },
    detalhe: function (r) {
      var d = r.detalhe, v = d.ver, f = v.forcas;
      var h = "<h4>Forças na base (por metro)</h4>" + tabela(["Parcela", "Força (kN/m)", "Braço do pé (m)"], f.pesos.map(function (p) { return [p.tipo === "muro" ? "Peso do muro" : "Solo sobre a base", fmt(p.W, 2), fmt(p.x, 2)]; })
        .concat([["Empuxo vertical Ev", fmt(f.Ev, 2), fmt(f.xE, 2)], ["Subpressão U", "-" + fmt(f.U, 2), "-"], ["Empuxo horizontal Eh", fmt(f.Eh, 2), "altura " + fmt(f.yE, 2)], ["Água Ew", fmt(f.Ew, 2), "altura " + fmt(v.empuxo.yW, 2)]]));
      h += "<h4>Coeficiente de empuxo</h4>" + tabela(["Camada", "Ka"], v.empuxo.K.map(function (k) { return [k.camada || "-", fmt(k.K, 4)]; }));
      if (d.tabela) h += "<h4>Armadura</h4>" + tabela(["Posição", "Ø (mm)", "Qtd.", "Comp. (cm)", "kg"], d.tabela.linhas.map(function (l) { return [l.id + " — " + l.elemento + ": " + l.nome, fmt(l.phi, 1), String(l.qtd), fmt(l.comprimentoCm, 0), fmt(l.kg, 1)]; }).concat([["Total sem perdas", "", "", "", fmt(d.tabela.totalKg, 1)]]));
      return h;
    },
    cena: function (r) { return dep("ContMuro", "./contmuro.js").cena(r); },
    figuras: function (r) { return dep("ContMuro", "./contmuro.js").figuras(r); },
    legenda3d: function () { return '<p class="nc-vazio">Vermelho: pressão do aterro no plano do calcanhar (e a água). Embaixo da base: pressão no solo. O solo está cortado ao meio para a seção aparecer.</p>'; },
    memorial: function (r) {
      var d = r.detalhe, q = r.quantitativos, v = d.ver, pm = q.porMetro ? " (por metro de muro)" : " (" + fmt(q.L, 2) + " m)";
      var cam = tabela(["Camada", "Começa em (m)", "γ / γsat (kN/m³)", "c' (kPa)", "φ' (°)"], r.entrada.camadas.map(function (c, i) { return [c.nome || "camada " + (i + 1), i ? fmt(c.topo, 2) : "superfície", fmt(c.gamma, 1) + (c.gsat != null ? " / " + fmt(c.gsat, 1) : ""), fmt(c.c, 1), fmt(c.phi, 1)]; })).replace(/nc-tab/, "t");
      var emp = tabela(["Empuxo ativo", "Valor"], [["Método", v.teoria === "coulomb" ? "Coulomb" : "Rankine no plano vertical do calcanhar"], ["Eh", fmt(v.forcas.Eh, 2) + " kN/m"], ["Ev", fmt(v.forcas.Ev, 2) + " kN/m"], ["Água Ew", fmt(v.forcas.Ew, 2) + " kN/m"], ["Altura da resultante sobre a base", fmt(v.forcas.yE, 2) + " m"]]).replace(/nc-tab/, "t");
      return { titulo: MUROS.tituloMemorial(r), tabela: d.tabela, secoes: [{ titulo: "Solo", html: cam }, { titulo: "Empuxo", html: emp + this.detalhe(r).replace(/nc-tab/g, "t").replace(/<h4>/g, "<h3>").replace(/<\/h4>/g, "</h3>") }],
        figuras: MUROS.figuras(r), quantitativos: [["Volume do muro" + pm, fmt(q.concretoM3, 2) + " m³"]].concat(r.entrada.tipo === "gabiao" ? [] : [["Fôrma" + pm, fmt(q.formaM2, 1) + " m²"]]).concat(q.acoKg != null ? [["Aço CA-50" + pm, fmt(q.acoKg, 0) + " kg"]] : []),
        fontes: ["Gerscovich, D. (2010). Empuxos de terra. FEUERJ (Rankine e Coulomb).", "Bishop, A. W. (1955), método simplificado das fatias (ruptura global).", "ABNT NBR 6118 (concreto armado) e NBR 6122 (tensão admissível): conferir na norma antes de assinar.", r.entrada.fonteFS ? "Fatores de segurança: " + r.entrada.fonteFS : "Fatores de segurança mínimos informados pelo projetista."] };
    },
    tituloMemorial: function (r) { var CM = dep("ContMuro", "./contmuro.js"); return CM.NOME[r.entrada.tipo] || "Muro de contenção"; }
  };

  /* ------------------------------------------------------------ CORTINA E PAREDE DIAFRAGMA */
  /* camadas por PROFUNDIDADE (cortina e tirantes falam "a x m do topo"; o muro fala em altura acima da base) */
  function camadasProf() {
    var l = [{ k: "nCam", rotulo: "Número de camadas", tipo: "sel", opcoes: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"]], padrao: "1", grupo: "Solo (de cima para baixo)", ajuda: "a última camada continua até a ponta" }];
    var mk = function (i) {
      var g = "Camada " + i + (i === 1 ? " (de cima)" : ""), se = function (v) { return num(v.nCam, 1) >= i; };
      var f = [{ k: "c" + i + "_nome", rotulo: "Nome", tipo: "txt", grupo: g, se: se }];
      if (i > 1) f.push({ k: "c" + i + "_topo", rotulo: "Começa na profundidade", un: "m", tipo: "num", grupo: g, se: se, ajuda: "medida do topo da parede" });
      f.push({ k: "c" + i + "_gamma", rotulo: "Peso específico γ", un: "kN/m³", tipo: "num", grupo: g, se: se },
        { k: "c" + i + "_gsat", rotulo: "γ saturado", un: "kN/m³", tipo: "num", grupo: g, se: se, ajuda: "só com água" },
        { k: "c" + i + "_c", rotulo: "Coesão c'", un: "kPa", tipo: "num", grupo: g, se: se },
        { k: "c" + i + "_phi", rotulo: "Atrito φ'", un: "°", tipo: "num", grupo: g, se: se });
      return f;
    };
    for (var i = 1; i <= 6; i++) l = l.concat(mk(i));
    return l;
  }
  function lerCamadasProf(v) {
    var cs = [], i;
    for (i = 1; i <= Math.max(1, num(v.nCam, 1)); i++) cs.push({ nome: v["c" + i + "_nome"] || "", topo: i > 1 ? ou(v["c" + i + "_topo"]) : null, gamma: ou(v["c" + i + "_gamma"]), gsat: ou(v["c" + i + "_gsat"]), c: ou(v["c" + i + "_c"]), phi: ou(v["c" + i + "_phi"]) });
    return cs;
  }
  function CC() { return dep("ContCortina", "./contcortina.js"); }
  var PILHA = function (v) { return (v.tipo || "diafragma") !== "diafragma"; };
  var ESC = function (v) { return v.apoio === "escora"; };
  var CORTINA = {
    id: "cortina-contencao", titulo: "Cortina de estacas e parede diafragma",
    dados: [
      { k: "tipo", rotulo: "Tipo de parede", tipo: "sel", opcoes: [["diafragma", "Parede diafragma"], ["justapostas", "Estacas justapostas ou secantes"], ["espacadas", "Estacas espaçadas"]], padrao: "diafragma", grupo: "Parede" },
      { k: "esp", rotulo: "Espessura da parede", un: "cm", tipo: "num", grupo: "Parede", se: function (v) { return !PILHA(v); } },
      { k: "diam", rotulo: "Diâmetro da estaca", un: "cm", tipo: "num", grupo: "Parede", se: PILHA },
      { k: "s", rotulo: "Distância entre eixos", un: "cm", tipo: "num", grupo: "Parede", se: PILHA },
      { k: "H", rotulo: "Altura escavada H", un: "m", tipo: "num", grupo: "Escavação" },
      { k: "apoio", rotulo: "Apoio", tipo: "sel", opcoes: [["balanco", "Em balanço"], ["escora", "1 nível de estronca"]], padrao: "balanco", grupo: "Escavação", ajuda: "com tirantes, use a ferramenta de tirantes" },
      { k: "a", rotulo: "Profundidade da estronca", un: "m", tipo: "num", grupo: "Escavação", se: ESC },
      { k: "ficha", rotulo: "Ficha adotada", un: "m", tipo: "num", grupo: "Escavação", ajuda: "vazio = a necessária, arredondada para cima" },
      { k: "FSp", rotulo: "FS do empuxo passivo", tipo: "num", grupo: "Critérios (do projetista)", ph: "ex.: 1,5", ajuda: "divide o passivo" },
      { k: "fsGlobal", rotulo: "FS mínimo à ruptura global", tipo: "num", grupo: "Critérios (do projetista)" },
      { k: "fsPiping", rotulo: "FS mínimo à ruptura hidráulica", tipo: "num", grupo: "Critérios (do projetista)", ajuda: "só com água" },
      { k: "fonteFS", rotulo: "Fonte dos FS", tipo: "txt", grupo: "Critérios (do projetista)" },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "30", grupo: "Concreto armado" },
      { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "7", grupo: "Concreto armado" },
      { k: "gammaC", rotulo: "γc (vazio = 1,4)", tipo: "num", grupo: "Concreto armado", ajuda: "a NBR 6122 pode pedir mais para estaca e parede moldadas no terreno" },
      { k: "gammaF", rotulo: "γf dos esforços", tipo: "num", padrao: "1,4", grupo: "Concreto armado" },
      { k: "comprimento", rotulo: "Comprimento da cortina", un: "m", tipo: "num", grupo: "Quantitativos", ajuda: "vazio = um trecho de 3 m" }
    ],
    cargas: [
      { k: "q", rotulo: "Sobrecarga junto à parede q", un: "kPa", tipo: "num", grupo: "Terreno" },
      { k: "na", rotulo: "Nível d'água atrás (profundidade)", un: "m", tipo: "num", grupo: "Água", ajuda: "do topo; vazio = sem água" },
      { k: "naf", rotulo: "Nível d'água na frente (profundidade)", un: "m", tipo: "num", grupo: "Água", ajuda: "vazio = no fundo da escavação" },
      TRINCA,
      { k: "desprezarCoesao", rotulo: "Desprezar a coesão no empuxo ativo (a favor da segurança)", tipo: "check", padrao: true, grupo: "Empuxo" },
      { k: "desprezarCoesaoPassivo", rotulo: "Desprezar a coesão também no passivo", tipo: "check", grupo: "Empuxo" }
    ].concat(camadasProf()),
    entrada: function (v) {
      var e = { tipo: v.tipo || "diafragma", apoio: v.apoio === "escora" ? "escora" : "balanco", desprezarCoesao: !!v.desprezarCoesao, desprezarCoesaoPassivo: !!v.desprezarCoesaoPassivo, fonteFS: v.fonteFS || "",
        fck: num(v.fck, 30), cob: num(v.cob, 7), gammaF: num(v.gammaF, 1.4), trinca: v.trinca || "", camadas: lerCamadasProf(v) };
      ["H", "a", "esp", "diam", "s", "q", "FSp", "fsGlobal", "fsPiping", "gammaC", "na", "naf", "ficha", "comprimento"].forEach(function (k) { e[k] = ou(v[k]); });
      return e;
    },
    calcular: function (e) {
      var M = CC(), r = M.calcular(e);
      if (!r.ok) return dep("NativCalc", "./nativcalc.js").invalido("contcortina", r.motivo);
      r.entrada = e; r.tabela = M.posicoes(r, e.comprimento); r.comprimento = e.comprimento > 0 ? e.comprimento : 3; r.volume = M.volume(r, e.comprimento);
      r.assinatura = dep("NativCalc", "./nativcalc.js").assinatura(e);
      return r;
    },
    resumo: function (r) {
      var f = r.ficha, s = r.esforcos, pm = r.tipo === "diafragma" ? "/m" : "";
      return destaques([["Ficha necessária", fmt(f.necessaria, 2) + " m"], ["Ficha adotada", fmt(f.adotada, 2) + " m"], ["Comprimento total", fmt(r.H + f.adotada, 2) + " m"],
        ["Momento máximo (" + s.unidade + ")", fmt(Math.max(s.Mmais.M, -s.Mmenos.M), 0) + " kN·m" + pm], ["Cortante máximo", fmt(Math.abs(s.Vmax.V), 0) + " kN" + pm]]
        .concat(r.apoio === "escora" ? [["Força na estronca", fmt(s.TporMetro, 1) + " kN/m"]] : [])
        .concat(r.global ? [["Ruptura global FS", fs(r.global.FS)]] : [])
        .concat([["Concreto (" + fmt(r.comprimento, 1) + " m)", fmt(r.volume, 2) + " m³"]]).concat(r.tabela ? [["Aço CA-50", fmt(r.tabela.totalKg, 0) + " kg"]] : []));
    },
    detalhe: function (r) {
      var s = r.esforcos, sec = r.secao, h = "<h4>Esforços característicos (" + esc(s.unidade) + ")</h4>" + tabela(["Esforço", "Valor", "Profundidade (m)"], [["Momento que traciona a face do solo", fmt(s.Mmais.M, 1) + " kN·m", fmt(s.Mmais.z, 2)], ["Momento que traciona a face da escavação", fmt(-s.Mmenos.M, 1) + " kN·m", fmt(s.Mmenos.z, 2)], ["Cortante máximo", fmt(Math.abs(s.Vmax.V), 1) + " kN", fmt(s.Vmax.z, 2)]].concat(r.apoio === "escora" ? [["Força no apoio", fmt(s.T, 1) + " kN", fmt(r.a, 2)]] : []));
      if (sec.estaca && !sec.estaca.falha) h += "<h4>Armadura de cada estaca</h4>" + tabela(["Peça", "Armadura"], [["Longitudinal", sec.estaca.n + " Ø" + fmt(sec.estaca.phi, 1) + " (" + fmt(sec.estaca.As, 1) + " cm²) · MRd " + fmt(sec.estaca.MRd / 100, 0) + " kN·m"], ["Estribo", sec.estribo ? "hélice Ø" + fmt(sec.estribo.phi, 1) + " passo " + fmt(sec.estribo.s, 1) + " cm" : "-"]]);
      if (sec.faces) h += "<h4>Armadura da parede</h4>" + tabela(["Face", "Armadura vertical"], sec.faces.map(function (f) { return [f.nome, f.barra ? "Ø" + fmt(f.barra.phi, 1) + " c/" + fmt(f.barra.s, 1) + " cm (" + fmt(f.barra.As, 1) + " cm²/m)" : "-"]; }));
      if (r.tabela) h += "<h4>Aço (trecho de " + fmt(r.comprimento, 1) + " m)</h4>" + tabela(["Posição", "Ø (mm)", "Qtd.", "Comp. (cm)", "kg"], r.tabela.linhas.map(function (l) { return [l.id + " — " + l.elemento + ": " + l.nome, fmt(l.phi, 1), String(l.qtd), fmt(l.comprimentoCm, 0), fmt(l.kg, 1)]; }).concat([["Total sem perdas", "", "", "", fmt(r.tabela.totalKg, 1)]]));
      return h;
    },
    cena: function (r) { return CC().cena(r); },
    figuras: function (r) { return CC().figuras(r); },
    legenda3d: function (r) { return '<p class="nc-vazio">Vermelho: pressão líquida que empurra a parede para a escavação. Azul: a reação abaixo do fundo. O solo está cortado ao meio para a parede aparecer' + (r.apoio === "escora" ? "; em cinza, a longarina e as estroncas (sem dimensionamento)" : "") + ".</p>"; },
    memorial: function (r) {
      var cam = tabela(["Camada", "Começa em (m)", "γ / γsat (kN/m³)", "c' (kPa)", "φ' (°)"], r.camadas.map(function (c, i) { return [c.nome, i ? fmt(c.topo, 2) : "superfície", fmt(c.gamma, 1) + (c.gsat != null ? " / " + fmt(c.gsat, 1) : ""), fmt(c.c, 1), fmt(c.phi, 1)]; })).replace(/nc-tab/, "t");
      return { titulo: r.nome, tabela: r.tabela, secoes: [{ titulo: "Solo", html: cam }, { titulo: "Esforços e armadura", html: this.detalhe(r).replace(/nc-tab/g, "t").replace(/<h4>/g, "<h3>").replace(/<\/h4>/g, "</h3>") }],
        figuras: CC().figuras(r), quantitativos: [["Concreto (" + fmt(r.comprimento, 1) + " m de cortina)", fmt(r.volume, 2) + " m³"]].concat(r.tabela ? [["Aço CA-50", fmt(r.tabela.totalKg, 0) + " kg"]] : []),
        fontes: ["Caltrans. Trenching and Shoring Manual, cap. 7 (método simplificado em balanço, arqueamento) e cap. 8 (apoio com extremidade livre).", "Gerscovich, D. (2010). Empuxos de terra. FEUERJ (Rankine).", "Bishop, A. W. (1955), método simplificado das fatias (ruptura global).", "ABNT NBR 6118 (concreto armado) e NBR 6122 (fundações moldadas no terreno): conferir na norma antes de assinar.", r.entrada.fonteFS ? "Fatores de segurança: " + r.entrada.fonteFS : "Fatores de segurança informados pelo projetista."] };
    }
  };

  /* ------------------------------------------------------------ CORTINA ATIRANTADA */
  function CT() { return dep("ContTirante", "./conttirante.js"); }
  var NIV = function (i) { return function (v) { return num(v.nNiv, 1) >= i; }; };
  var TIRANTES = {
    id: "tirante-contencao", titulo: "Cortina atirantada",
    dados: CORTINA.dados.filter(function (c) { return c.k !== "apoio" && c.k !== "a" && c.k !== "fsPiping"; }).concat([
      { k: "nNiv", rotulo: "Níveis de tirantes", tipo: "sel", opcoes: [["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"]], padrao: "1", grupo: "Tirantes" },
      { k: "a1", rotulo: "Tirante 1: profundidade", un: "m", tipo: "num", grupo: "Tirantes", ajuda: "do topo da parede" },
      { k: "a2", rotulo: "Tirante 2: profundidade", un: "m", tipo: "num", grupo: "Tirantes", se: NIV(2) },
      { k: "a3", rotulo: "Tirante 3: profundidade", un: "m", tipo: "num", grupo: "Tirantes", se: NIV(3) },
      { k: "a4", rotulo: "Tirante 4: profundidade", un: "m", tipo: "num", grupo: "Tirantes", se: NIV(4) },
      { k: "a5", rotulo: "Tirante 5: profundidade", un: "m", tipo: "num", grupo: "Tirantes", se: NIV(5) },
      { k: "sh", rotulo: "Espaçamento horizontal", un: "m", tipo: "num", grupo: "Tirantes" },
      { k: "incl", rotulo: "Inclinação (para baixo)", un: "°", tipo: "num", padrao: "15", grupo: "Tirantes" },
      { k: "prazo", rotulo: "Uso", tipo: "sel", opcoes: [["permanente", "Permanente"], ["provisorio", "Provisório"]], padrao: "permanente", grupo: "Tirantes" },
      { k: "cordoalha", rotulo: "Cordoalha CP190", un: "mm", tipo: "sel", opcoes: [["12.7", "Ø12,7"], ["15.2", "Ø15,2"]], padrao: "12.7", grupo: "Tirantes" },
      { k: "dfuro", rotulo: "Diâmetro do furo", un: "cm", tipo: "num", grupo: "Tirantes" },
      { k: "qs", rotulo: "Atrito no bulbo qs", un: "kPa", tipo: "num", grupo: "Tirantes", ajuda: "do ensaio ou do laudo; sem ele o bulbo não é calculado" }
    ]),
    cargas: CORTINA.cargas,
    entrada: function (v) {
      var e = CORTINA.entrada(v); delete e.apoio; delete e.a; delete e.fsPiping;
      e.nNiv = num(v.nNiv, 1); e.prazo = v.prazo === "provisorio" ? "provisorio" : "permanente"; e.cordoalha = v.cordoalha || "12.7";
      ["a1", "a2", "a3", "a4", "a5", "sh", "incl", "dfuro", "qs"].forEach(function (k) { e[k] = ou(v[k]); });
      return e;
    },
    calcular: function (e) {
      var r = CT().calcular(e);
      if (!r.ok) return dep("NativCalc", "./nativcalc.js").invalido("conttirante", r.motivo);
      var M = CC(); r.entrada = e; r.tabela = M.posicoes(r, e.comprimento); r.comprimento = e.comprimento > 0 ? e.comprimento : 3; r.volume = M.volume(r, e.comprimento); r.qt = CT().quantTirantes(r, r.comprimento);
      r.assinatura = dep("NativCalc", "./nativcalc.js").assinatura(e);
      return r;
    },
    resumo: function (r) {
      var f = r.ficha, s = r.esforcos, pm = r.tipo === "diafragma" ? "/m" : "", maxT = Math.max.apply(null, r.tirantes.map(function (t) { return t.T; }));
      return destaques([["Ficha necessária", fmt(f.necessaria, 2) + " m"], ["Ficha adotada", fmt(f.adotada, 2) + " m"], ["Maior carga de tirante", fmt(maxT, 0) + " kN"],
        ["Momento máximo (" + s.unidade + ")", fmt(Math.max(s.Mmais.M, -s.Mmenos.M), 0) + " kN·m" + pm], ["Cortante máximo", fmt(Math.abs(s.Vmax.V), 0) + " kN" + pm]]
        .concat(r.global ? [["Ruptura global FS", fs(r.global.FS)]] : [])
        .concat([["Tirantes (" + fmt(r.comprimento, 1) + " m)", r.qt.quantidade + " un · " + fmt(r.qt.furoM, 0) + " m" + (r.qt.completo ? "" : " (sem bulbo)")], ["Concreto", fmt(r.volume, 2) + " m³"]]).concat(r.tabela ? [["Aço CA-50", fmt(r.tabela.totalKg, 0) + " kg"]] : []))
        + "<h4>Tirantes</h4>" + tabelaTirantes(r);
    },
    detalhe: function (r) { return "<h4>Tirantes</h4>" + tabelaTirantes(r) + CORTINA.detalhe(r); },
    cena: function (r) { return CT().cena(r); },
    figuras: function (r) { return CC().figuras(r); },
    legenda3d: function () { return '<p class="nc-vazio">Vermelho: pressão que empurra a parede para a escavação. Azul: a reação abaixo do fundo. Tirantes: trecho livre fino e bulbo grosso (sem comprimento calculado, o bulbo aparece com 3 m).</p>'; },
    memorial: function (r) {
      var m = CORTINA.memorial.call({ detalhe: TIRANTES.detalhe }, r);
      m.quantitativos = m.quantitativos.concat([["Tirantes (" + fmt(r.comprimento, 1) + " m)", r.qt.quantidade + " un, " + fmt(r.qt.furoM, 1) + " m de furo"], ["Aço CP190 das cordoalhas", fmt(r.qt.acoKg, 0) + " kg"]]);
      m.fontes = ["Caltrans. Trenching and Shoring Manual, cap. 8 (diagrama aparente, método da rótula e exemplo 8-2).", "NBR 5629 (tirantes ancorados), fator de ensaio como citado na literatura: conferir na edição vigente.", "NBR 7483 (cordoalhas CP190).", "Gerscovich, D. (2010). Empuxos de terra. FEUERJ (Rankine).", "Bishop, A. W. (1955) (ruptura global).", "ABNT NBR 6118 e NBR 6122: conferir na norma antes de assinar.", r.entrada.fonteFS ? "Fatores de segurança: " + r.entrada.fonteFS : "Fatores de segurança informados pelo projetista."];
      return m;
    }
  };
  function tabelaTirantes(r) {
    return tabela(["Nível", "Prof. (m)", "Horizontal (kN/m)", "No tirante (kN)", "Ensaio (kN)", "Cordoalhas", "Livre (m)", "Bulbo (m)"], r.tirantes.map(function (t) { return ["T" + t.nivel, fmt(t.z, 2), fmt(t.Th, 1), fmt(t.T, 0), fmt(t.ensaio, 0), t.n + " " + t.cordoalha, fmt(t.Lf, 2), t.Lb == null ? "pendente" : fmt(t.Lb, 2)]; }));
  }

  /* ------------------------------------------------------------ SOLO GRAMPEADO */
  function CG() { return dep("ContGrampo", "./contgrampo.js"); }
  function camadasGrampo() {
    var l = camadasProf(), i, out = [];
    l.forEach(function (f) {
      out.push(f);
      var m = /^c(\d)_phi$/.exec(f.k); if (!m) return; i = Number(m[1]);
      out.push({ k: "c" + i + "_qs", rotulo: "Atrito no grampo qs", un: "kPa", tipo: "num", grupo: f.grupo, se: f.se, ajuda: "do ensaio de arrancamento ou do laudo" },
        { k: "c" + i + "_nspt", rotulo: "N do SPT (se não houver qs)", tipo: "num", grupo: f.grupo, se: f.se, ajuda: "qs = 50 + 7,5·N (Ortigão, 1997)" });
    });
    return out;
  }
  var GRAMPO = {
    id: "grampo-contencao", titulo: "Solo grampeado",
    dados: [
      { k: "H", rotulo: "Altura escavada H", un: "m", tipo: "num", grupo: "Escavação" },
      { k: "bat", rotulo: "Inclinação da face com a vertical", un: "°", tipo: "num", padrao: "0", grupo: "Escavação" },
      { k: "folga", rotulo: "Escavar abaixo de cada linha", un: "m", tipo: "num", padrao: "0,5", grupo: "Escavação", ajuda: "para as fases de execução" },
      { k: "z1", rotulo: "Profundidade da 1ª linha", un: "m", tipo: "num", grupo: "Grampos" },
      { k: "sv", rotulo: "Espaçamento vertical", un: "m", tipo: "num", grupo: "Grampos" },
      { k: "sh", rotulo: "Espaçamento horizontal", un: "m", tipo: "num", grupo: "Grampos" },
      { k: "L", rotulo: "Comprimento dos grampos", un: "m", tipo: "num", grupo: "Grampos", ajuda: "usual: 0,7 a 1,0·H" },
      { k: "incl", rotulo: "Inclinação (para baixo)", un: "°", tipo: "num", padrao: "15", grupo: "Grampos" },
      { k: "dfuro", rotulo: "Diâmetro do furo", un: "cm", tipo: "num", grupo: "Grampos" },
      { k: "barra", rotulo: "Barra CA-50", un: "mm", tipo: "sel", opcoes: [["16", "Ø16"], ["20", "Ø20"], ["25", "Ø25"], ["32", "Ø32"]], padrao: "20", grupo: "Grampos" },
      { k: "sacrificio", rotulo: "Sacrifício por corrosão", un: "mm", tipo: "num", grupo: "Grampos", ajuda: "na espessura, por face (NBR 16920-2)" },
      { k: "Fcab", rotulo: "Capacidade admissível da cabeça", un: "kN", tipo: "num", grupo: "Paramento", ajuda: "do cálculo do paramento (flexão e punção); vazio = T0" },
      { k: "face", rotulo: "Espessura do concreto projetado", un: "cm", tipo: "num", grupo: "Paramento", ajuda: "só para o quantitativo; o paramento não é calculado" },
      { k: "comprimento", rotulo: "Trecho para quantitativo", un: "m", tipo: "num", padrao: "10", grupo: "Paramento" },
      { k: "FSg", rotulo: "FS global mínimo", tipo: "num", padrao: "1,5", grupo: "Fatores de segurança", ajuda: "Cardoso e Fernandes (1994): 1,5 permanente, 1,3 temporário" },
      { k: "FSfase", rotulo: "FS mínimo nas fases de escavação", tipo: "num", padrao: "1,3", grupo: "Fatores de segurança" },
      { k: "FSa", rotulo: "FS do arrancamento", tipo: "num", padrao: "2,0", grupo: "Fatores de segurança", ajuda: "FHWA GEC7" },
      { k: "FSb", rotulo: "FS da barra", tipo: "num", padrao: "1,8", grupo: "Fatores de segurança", ajuda: "FHWA GEC7" }
    ],
    cargas: [
      { k: "q", rotulo: "Sobrecarga no topo q", un: "kPa", tipo: "num", grupo: "Terreno" },
      { k: "na", rotulo: "Nível d'água (profundidade)", un: "m", tipo: "num", grupo: "Água", ajuda: "precisa estar abaixo do fundo" },
      TRINCA,
      { k: "qs", rotulo: "qs para camadas sem valor", un: "kPa", tipo: "num", grupo: "Atrito nos grampos" }
    ].concat(camadasGrampo()),
    entrada: function (v) {
      var e = { camadas: lerCamadasProf(v), barra: num(v.barra, 20), trinca: v.trinca || "" };
      e.camadas.forEach(function (c, i) { c.qs = ou(v["c" + (i + 1) + "_qs"]); c.nspt = ou(v["c" + (i + 1) + "_nspt"]); });
      ["H", "bat", "folga", "z1", "sv", "sh", "L", "incl", "dfuro", "sacrificio", "Fcab", "face", "comprimento", "FSg", "FSfase", "FSa", "FSb", "q", "na", "qs"].forEach(function (k) { e[k] = ou(v[k]); });
      return e;
    },
    calcular: function (e) {
      var r = CG().calcular(e);
      if (!r.ok) return dep("NativCalc", "./nativcalc.js").invalido("contgrampo", r.motivo);
      r.entrada = e; r.assinatura = dep("NativCalc", "./nativcalc.js").assinatura(e);
      return r;
    },
    resumo: function (r) {
      var fsF = Math.min.apply(null, r.fases.map(function (f) { return f.FS == null ? Infinity : f.FS; }));
      return destaques([["FS global com grampos", fs(r.global.FS)], ["FS sem grampos", r.global.sem != null ? fs(r.global.sem) : "-"], ["Menor FS das fases", isFinite(fsF) ? fs(fsF) : "-"],
        ["Grampos (" + fmt(r.comprimento, 1) + " m)", r.qt.grampos + " un · " + fmt(r.qt.furoM, 0) + " m"], ["Força na cabeça T0", fmt(r.T0, 0) + " kN"], ["Aço das barras", fmt(r.qt.acoKg, 0) + " kg"], ["Área de face", fmt(r.qt.faceM2, 1) + " m²"]])
        + GRAMPO.detalhe(r);
    },
    detalhe: function (r) {
      return "<h4>Linhas de grampos</h4>" + tabela(["Linha", "Prof. (m)", "Tmáx (kN)", "Na cabeça T0 (kN)", "Além do plano (m)", "Arranc. admissível (kN)", "Barra admissível (kN)"], r.linhas.map(function (l) { return [String(l.n), fmt(l.z, 2), fmt(l.Tmax, 1), fmt(l.T0, 1), fmt(l.Le, 2), fmt(l.Radm, 1), fmt(l.Tbarra, 1)]; }))
        + "<h4>Fases de escavação</h4>" + tabela(["Fase", "Escavado (m)", "Linhas instaladas", "FS"], r.fases.map(function (f) { return [String(f.n), fmt(f.prof, 2), String(f.linhas), f.FS == null ? "-" : fs(f.FS)]; }));
    },
    cena: function (r) { return CG().cena(r); },
    figuras: function (r) { return CG().figuras(r); },
    legenda3d: function () { return '<p class="nc-vazio">Marrom: grampos. Vermelho: a superfície de ruptura crítica, desenhada na face do bloco de solo.</p>'; },
    memorial: function (r) {
      var cam = tabela(["Camada", "Começa em (m)", "γ (kN/m³)", "c' (kPa)", "φ' (°)", "qs (kPa)"], r.camadas.map(function (c, i) { return [c.nome, i ? fmt(c.topo, 2) : "superfície", fmt(c.gamma, 1), fmt(c.c, 1), fmt(c.phi, 1), r.qsCam[i] > 0 ? fmt(r.qsCam[i], 0) : "-"]; })).replace(/nc-tab/, "t");
      var q = [["Grampos (" + fmt(r.comprimento, 1) + " m de face)", r.qt.grampos + " un, " + fmt(r.qt.furoM, 1) + " m de furo"], ["Aço CA-50 das barras", fmt(r.qt.acoKg, 0) + " kg"], ["Área de face", fmt(r.qt.faceM2, 1) + " m²"]];
      if (r.qt.concretoM3 != null) q.push(["Concreto projetado (sem perdas)", fmt(r.qt.concretoM3, 2) + " m³"]);
      return { titulo: r.nome, secoes: [{ titulo: "Solo", html: cam }, { titulo: "Grampos e fases de escavação", html: GRAMPO.detalhe(r).replace(/nc-tab/g, "t").replace(/<h4>/g, "<h3>").replace(/<\/h4>/g, "</h3>") }],
        figuras: CG().figuras(r), quantitativos: q,
        fontes: ["FHWA. Geotechnical Engineering Circular No. 7, Soil Nail Walls (força na cabeça T0, FS de arrancamento e da barra).", "Clouterre (1991), força máxima empírica nos grampos, como citada na literatura.", "Ortigão (1997): qs = 50 + 7,5·N (só quando usado).", "Cardoso, F. A. e Fernandes, H. B. (1994): FS global.", "Bishop, A. W. (1955), método simplificado das fatias.", "FHWA-NHI-17-068 (tensões admissíveis: força do grampo já reduzida, FS global só no solo).", "NBR 16920-2:2021 (solo grampeado): conferir na norma antes de assinar."] };
    }
  };

  /* ------------------------------------------------------------ REBAIXAMENTO DE LENÇOL */
  function CR() { return dep("ContRebaix", "./contrebaix.js"); }
  var PONT = function (v) { return v.sistema !== "pocos"; }, POCO = function (v) { return v.sistema === "pocos"; }, CONF = function (v) { return v.aquifero === "confinado"; };
  var REBAIXO = {
    id: "rebaixo-contencao", titulo: "Rebaixamento de lençol",
    dados: [
      { k: "a", rotulo: "Comprimento da escavação", un: "m", tipo: "num", grupo: "Escavação" },
      { k: "b", rotulo: "Largura da escavação", un: "m", tipo: "num", grupo: "Escavação" },
      { k: "He", rotulo: "Profundidade da escavação", un: "m", tipo: "num", grupo: "Escavação" },
      { k: "folga", rotulo: "Água abaixo do fundo", un: "m", tipo: "num", padrao: "0,5", grupo: "Escavação" },
      { k: "sistema", rotulo: "Sistema", tipo: "sel", opcoes: [["ponteiras", "Ponteiras filtrantes"], ["pocos", "Poços com bomba"]], padrao: "ponteiras", grupo: "Sistema" },
      { k: "afast", rotulo: "Afastamento da borda", un: "m", tipo: "num", padrao: "1", grupo: "Sistema" },
      { k: "qp", rotulo: "Vazão por ponteira", un: "m³/h", tipo: "num", padrao: "0,5", grupo: "Sistema", se: PONT, ajuda: "usual: 0,5 a 1" },
      { k: "coletor", rotulo: "Profundidade do coletor", un: "m", tipo: "num", padrao: "0", grupo: "Sistema", se: PONT, ajuda: "se instalado numa bancada já escavada" },
      { k: "dpoco", rotulo: "Diâmetro do poço", un: "cm", tipo: "num", grupo: "Sistema", se: POCO },
      { k: "hf", rotulo: "Filtro dentro d'água", un: "m", tipo: "num", grupo: "Sistema", se: POCO, ajuda: "com o lençol já rebaixado" },
      { k: "passo", rotulo: "Espaçamento máximo entre poços", un: "m", tipo: "num", padrao: "8", grupo: "Sistema", se: POCO },
      { k: "penetra", rotulo: "Poços chegam à camada impermeável", tipo: "check", grupo: "Sistema" }
    ],
    cargas: [
      { k: "na", rotulo: "Nível d'água (profundidade)", un: "m", tipo: "num", grupo: "Terreno e água" },
      { k: "zimp", rotulo: "Camada impermeável (profundidade)", un: "m", tipo: "num", grupo: "Terreno e água", ajuda: "da sondagem" },
      { k: "k", rotulo: "Permeabilidade k", un: "m/s", tipo: "txt", grupo: "Terreno e água", ajuda: "ex.: 5e-5; do ensaio" },
      { k: "R", rotulo: "Raio de influência medido", un: "m", tipo: "num", grupo: "Terreno e água", ajuda: "vazio = fórmula de Sichardt" },
      { k: "aquifero", rotulo: "Aquífero", tipo: "sel", opcoes: [["livre", "Livre"], ["confinado", "Confinado"]], padrao: "livre", grupo: "Terreno e água" },
      { k: "topo", rotulo: "Topo do aquífero confinado", un: "m", tipo: "num", grupo: "Terreno e água", se: CONF }
    ],
    entrada: function (v) {
      var e = { sistema: v.sistema === "pocos" ? "pocos" : "ponteiras", aquifero: v.aquifero === "confinado" ? "confinado" : "livre", penetra: !!v.penetra };
      ["a", "b", "He", "folga", "afast", "qp", "coletor", "dpoco", "hf", "passo", "na", "zimp", "k", "R", "topo"].forEach(function (k) { e[k] = ou(v[k]); });
      return e;
    },
    calcular: function (e) {
      var r = CR().calcular(e);
      if (!r.ok) return dep("NativCalc", "./nativcalc.js").invalido("contrebaix", r.motivo);
      r.entrada = e; r.assinatura = dep("NativCalc", "./nativcalc.js").assinatura(e);
      return r;
    },
    resumo: function (r) {
      return destaques([["Vazão a bombear", fmt(r.Q * 3600, 1) + " m³/h"], ["Bombas (com 10 %)", fmt(r.Qd * 3600, 1) + " m³/h"], [r.sistema === "ponteiras" ? "Ponteiras" : "Poços", r.n + " un"], ["Espaçamento", fmt(r.esp, 2) + " m"],
        ["Raio de influência", fmt(r.R, 1) + " m"], ["Rebaixamento", fmt(r.s, 2) + " m"]]) + REBAIXO.detalhe(r);
    },
    detalhe: function (r) {
      var passo = Math.max(1, Math.round((r.curva.length - 1) / 8)), l = r.curva.filter(function (p, i) { return i % passo === 0 || i === r.curva.length - 1; });
      return "<h4>Nível da água fora da linha de " + (r.sistema === "ponteiras" ? "ponteiras" : "poços") + "</h4>" + tabela(["Distância (m)", "Profundidade da água (m)", "Quanto baixou (m)"], l.map(function (p) { return [fmt(p[0], 1), fmt(p[1], 2), fmt(Math.max(0, p[1] - r.na), 2)]; }));
    },
    cena: function (r) { return CR().cena(r); },
    figuras: function (r) { return CR().figuras(r); },
    legenda3d: function () { return '<p class="nc-vazio">Azul escuro: a água depois de rebaixada. Azul claro: o nível original. Cinza: poços ou ponteiras. Laranja: o coletor.</p>'; },
    memorial: function (r) {
      return { titulo: r.nome, secoes: [{ titulo: "Lençol rebaixado", html: REBAIXO.detalhe(r).replace(/nc-tab/g, "t").replace(/<h4>/g, "<h3>").replace(/<\/h4>/g, "</h3>") }],
        figuras: CR().figuras(r), quantitativos: [[r.sistema === "ponteiras" ? "Ponteiras filtrantes" : "Poços", String(r.n)], ["Perímetro da linha", fmt(r.perim, 1) + " m"], ["Capacidade de bombeamento necessária", fmt(r.Qd * 3600, 1) + " m³/h"]],
        fontes: ["Urbano, C. (1999) e Velloso (1977), formulário de rebaixamento como reunido em dissertação da PUC-Rio (caso do Shopping Brooklin usado na conferência).", "Sichardt, raio de influência."] };
    }
  };

  /* ------------------------------------------------------------ registro na fita */
  function abrir(f) { var U = dep("NativCalcUI", "./nativcalcui.js"); return U ? U.abrir(f) : null; }
  function registrar(reg) {
    var Rb = global.BimRibbon; if (!reg || !Rb || !Rb.acrescentar) return false;
    /* ⚠ a lista vai escrita aqui: o tools/test-bimdisciplinas.js lê os `acrescentar(` do código-fonte para saber que o comando existe */
    Rb.acrescentar("massa-terreno", "Massa e terreno", "Contenções", [{ id: "cont-muro", rotulo: "Muro de\ncontenção", icone: "calculadora", grande: true, dica: "Muro de gravidade, flexão ou gabião: empuxo, tombamento, deslizamento, tensão na base, ruptura global, armadura do muro de flexão, 3D, desenhos e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "cont-cortina", rotulo: "Cortina e\ndiafragma", icone: "calculadora", grande: true, dica: "Parede diafragma ou estacas, em balanço ou com estronca: ficha, momentos, força no apoio, ruptura global, armadura, 3D, desenhos e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "cont-tirante", rotulo: "Cortina\natirantada", icone: "calculadora", grande: true, dica: "Cortina ou parede diafragma com até 5 níveis de tirantes: cargas, trecho livre, bulbo, cordoalhas, ficha, armadura, 3D, desenhos e memorial. Solo granular. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "cont-grampeado", rotulo: "Solo\ngrampeado", icone: "calculadora", grande: true, dica: "Grampos em malha: ruptura global com os grampos, fases de escavação, arrancamento, barra, força na cabeça, quantitativo, 3D, desenho e memorial. Paramento não calculado. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "cont-rebaixo", rotulo: "Rebaixar\nlençol", icone: "calculadora", grande: true, dica: "Ponteiras ou poços: vazão, raio de influência, quantidade, curva do lençol, 3D, desenho e memorial. Estimativa que pede ensaio de bombeamento. Cálculo de apoio — o engenheiro confere e assina (ART)." }], "anotar");
    reg["cont-muro"] = function () { abrir(MUROS); return true; };
    reg["cont-cortina"] = function () { abrir(CORTINA); return true; };
    reg["cont-tirante"] = function () { abrir(TIRANTES); return true; };
    reg["cont-grampeado"] = function () { abrir(GRAMPO); return true; };
    reg["cont-rebaixo"] = function () { abrir(REBAIXO); return true; };
    return true;
  }

  var ContUI = { MUROS: MUROS, CORTINA: CORTINA, TIRANTES: TIRANTES, GRAMPO: GRAMPO, REBAIXO: REBAIXO, registrar: registrar, abrir: abrir, puxarSecao: puxarSecao, valoresDe: valoresDe };
  global.ContUI = ContUI;
  if (typeof module !== "undefined" && module.exports) module.exports = ContUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
