/* =====================================================================
 * terraui.js — ferramentas de TERRAPLENAGEM, BARRAGEM, FERROVIA e TÚNEL na janela única (js/nativcalcui.js). Só fiação: campos, leitura dos
 * volumes do modelo e a tela. A conta está nos motores puros (js/terraequip.js, js/aterromole.js, js/barragem.js).
 *   TerraUI.EQUIP · TerraUI.ATERRO · TerraUI.BARRAGEM (ferramentas)   TerraUI.registrar(reg)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function ou(v) { return num(v, null); }
  function fmt(v, n) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function destaques(l) { return '<div class="nc-destaques">' + l.map(function (x) { return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>"; }
  function tabela(cab, linhas) { return '<table class="nc-tab"><thead><tr>' + cab.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr></thead><tbody>" + linhas.map(function (l) { return "<tr>" + l.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
  function paraMemorial(h) { return h.replace(/nc-tab/g, "t").replace(/<h4>/g, "<h3>").replace(/<\/h4>/g, "</h3>"); }
  function N(k, rotulo, un, grupo, extra) { var c = { k: k, rotulo: rotulo, un: un, tipo: "num", grupo: grupo }; if (extra) Object.keys(extra).forEach(function (x) { c[x] = extra[x]; }); return c; }
  /* o motor devolve {ok:false, motivo}; a janela espera o formato NativCalc, com a assinatura da entrada */
  function rodar(nome, motor, e) {
    var NC = dep("NativCalc", "./nativcalc.js"), r = motor.calcular(e);
    if (!r.ok) return NC.invalido(nome, r.motivo);
    r.entrada = e; r.assinatura = NC.assinatura(e);
    return r;
  }
  function lerTodos(v, campos, texto) {
    var e = {};
    campos.forEach(function (c) { e[c.k] = c.tipo === "check" ? !!v[c.k] : (c.tipo === "num" ? ou(v[c.k]) : (v[c.k] || (c.padrao || ""))); });
    (texto || []).forEach(function (k) { e[k] = v[k] || ""; });
    return e;
  }

  /* volumes das plataformas do modelo (terraplenagem): só leitura */
  function volumesDoModelo() {
    var E = global.BimEdit, B = global.BIM, st = null;
    if (B && B.editarOps && E) { try { st = E.aplicar(B.editarOps()); } catch (e) { st = null; } }
    var P = st && st.terreno && st.terreno.plataformas || [], c = 0, a = 0;
    P.forEach(function (p) { c += num(p && p.corte, 0); a += num(p && p.aterro, 0); });
    return { n: P.length, corte: c, aterro: a };
  }

  /* ------------------------------------------------------------ EQUIPAMENTOS E PRAZO */
  function TE() { return dep("TerraEquip", "./terraequip.js"); }
  var EQUIP = {
    id: "terra-equipamentos", titulo: "Equipamentos e prazo de terraplenagem",
    dados: [
      N("volume", "Volume de corte no terreno", "m³", "Serviço"),
      N("aterro", "Volume de aterro compactado", "m³", "Serviço", { ajuda: "para mostrar sobra ou falta de material" }),
      N("empol", "Empolamento", "%", "Serviço", { ajuda: "do material, ex.: 25" }),
      N("contracao", "Fator de contração", "", "Serviço", { ajuda: "m³ compactado por m³ no terreno, ex.: 0,9" }),
      N("cacamba", "Caçamba", "m³", "Escavadeira ou carregadeira"),
      N("enchimento", "Fator de enchimento", "", "Escavadeira ou carregadeira"),
      N("cicloEsc", "Tempo de um ciclo", "s", "Escavadeira ou carregadeira"),
      N("nEsc", "Quantidade", "un", "Escavadeira ou carregadeira", { padrao: "1" }),
      N("eficiencia", "Eficiência", "", "Escavadeira ou carregadeira", { ajuda: "vazio = 0,83" }),
      N("cxCaminhao", "Caçamba do caminhão", "m³", "Caminhão"),
      N("cargaMax", "Carga máxima", "t", "Caminhão"),
      N("densSolta", "Densidade do material solto", "t/m³", "Caminhão"),
      N("nCam", "Quantidade de caminhões", "un", "Caminhão", { ajuda: "vazio = o necessário" }),
      N("dmt", "Distância média de transporte", "km", "Transporte"),
      N("vCheio", "Velocidade cheio", "km/h", "Transporte"),
      N("vVazio", "Velocidade vazio", "km/h", "Transporte"),
      N("tPosiciona", "Posicionar para carregar", "min", "Transporte"),
      N("tDescarga", "Descarregar e manobrar", "min", "Transporte")
    ],
    cargas: [
      N("roloLargura", "Largura do rolo", "m", "Compactação"),
      N("sobreposicao", "Sobreposição das faixas", "m", "Compactação", { padrao: "0,2" }),
      N("roloVel", "Velocidade do rolo", "km/h", "Compactação"),
      N("camada", "Espessura da camada compactada", "m", "Compactação"),
      N("passadas", "Passadas", "un", "Compactação", { ajuda: "do aterro experimental" }),
      N("nRolo", "Quantidade de rolos", "un", "Compactação", { ajuda: "vazio = o necessário" }),
      N("horas", "Horas trabalhadas por dia", "h", "Prazo"),
      N("diasMes", "Dias úteis por mês", "dias", "Prazo"),
      N("prazo", "Prazo disponível", "dias úteis", "Prazo"),
      N("custoEsc", "Custo horário da escavadeira", "R$/h", "Custo (opcional)"),
      N("custoCam", "Custo horário do caminhão", "R$/h", "Custo (opcional)"),
      N("custoRolo", "Custo horário do rolo", "R$/h", "Custo (opcional)")
    ],
    acoesDados: [{ rotulo: "Puxar corte e aterro das plataformas do modelo", fn: function () {
      var v = volumesDoModelo();
      if (!v.n || !(v.corte > 0 || v.aterro > 0)) return { erro: "O modelo aberto não tem plataforma com volume calculado (Massa e terreno › Plataforma)." };
      return { valores: { volume: String(Math.round(v.corte)), aterro: String(Math.round(v.aterro)) }, msg: "Volumes somados de " + v.n + " plataforma(s). O modelo não muda." };
    } }],
    entrada: function (v) { return lerTodos(v, EQUIP.dados.concat(EQUIP.cargas)); },
    calcular: function (e) { return rodar("terraequip", TE(), e); },
    resumo: function (r) {
      var l = [["Produção no corte", fmt(r.prodBanco, 0) + " m³/h"], ["Prazo", fmt(r.dias, 1) + " dias úteis" + (r.meses ? " (" + fmt(r.meses, 1) + " meses)" : "")], ["Caminhões", r.nCam + " un"], ["Quem limita", r.limita],
        ["Ciclo do caminhão", fmt(r.ciclo, 1) + " min"], ["Viagens", String(r.viagens)]];
      if (r.rolo) l.push(["Rolos", r.rolo.n + " un"]);
      if (r.custo) l.push(["Custo informado", "R$ " + fmt(r.custo.total, 0)], ["Por m³ de corte", "R$ " + fmt(r.custo.porM3, 2)]);
      if (r.sobra != null) l.push([r.sobra >= 0 ? "Sobra (bota-fora)" : "Falta (empréstimo)", fmt(Math.abs(r.sobra), 0) + " m³ no terreno"]);
      return destaques(l) + EQUIP.detalhe(r);
    },
    detalhe: function (r) {
      var linhas = [["Escavadeira", fmt(r.prodEsc / (1 + r.emp), 0)], ["Ponto de carga (posicionar + carregar)", fmt(r.prodPonto / (1 + r.emp), 0)], ["Frota de caminhões", fmt(r.prodFrota / (1 + r.emp), 0)]];
      if (r.rolo) linhas.push(["Compactação", fmt(r.rolo.prod / r.contracao, 0)]);
      return "<h4>Capacidade de cada parte (m³ no terreno por hora)</h4>" + tabela(["Parte", "m³/h"], linhas) +
        "<h4>Turno simulado (um dia)</h4>" + tabela(["Item", "Valor"], [["Viagens completas", String(r.sim.viagens)], ["Volume no terreno", fmt(r.sim.volBanco, 0) + " m³"], ["Escavadeira ocupada", fmt(r.sim.escOcupada * 100, 0) + " % do tempo produtivo"], ["Espera total dos caminhões na fila", fmt(r.sim.espera, 0) + " min"]]);
    },
    cena: function (r) { return TE().cena(r); },
    figuras: function (r) { return TE().figuras(r); },
    legenda3d: function () { return '<p class="nc-vazio">Bancada de corte à esquerda, aterro em camadas à direita. Caminhões onde estão na metade do turno simulado.</p>'; },
    memorial: function (r) {
      return { titulo: r.nome, secoes: [{ titulo: "Produção e turno simulado", html: paraMemorial(EQUIP.detalhe(r)) }], figuras: TE().figuras(r),
        quantitativos: [["Volume de corte no terreno", fmt(r.volume, 0) + " m³"], ["Volume solto transportado", fmt(r.volume * (1 + r.emp), 0) + " m³"], ["Viagens", String(r.viagens)], ["Momento de transporte (solto)", fmt(r.volume * (1 + r.emp) * r.dmt, 0) + " m³·km"], ["Horas de obra", fmt(r.horas, 0) + " h"]],
        fontes: ["Produção por ciclo (capacidade, enchimento, eficiência e tempo de ciclo).", "ANTT, SICFER, produções de equipes mecânicas: fator de eficiência 0,83."] };
    }
  };

  /* ------------------------------------------------------------ ATERRO SOBRE SOLO MOLE */
  function AM() { return dep("AterroMole", "./aterromole.js"); }
  var DR = function (v) { return v.dreno === "sim"; }, GE = function (v) { return v.dreno === "sim" && !(num(v.drenoD, 0) > 0); };
  var ATERRO = {
    id: "terra-aterro-mole", titulo: "Aterro sobre solo mole",
    dados: [
      N("H", "Altura do aterro", "m", "Aterro"),
      N("crista", "Largura da plataforma no topo", "m", "Aterro"),
      N("talude", "Talude (horizontal para 1 vertical)", "", "Aterro", { ajuda: "ex.: 2" }),
      N("gamaAterro", "Peso específico γ", "kN/m³", "Aterro"),
      N("cAterro", "Coesão c'", "kPa", "Aterro", { padrao: "0" }),
      N("phiAterro", "Atrito φ'", "°", "Aterro"),
      N("comprimento", "Comprimento do aterro", "m", "Aterro", { ajuda: "para os quantitativos" }),
      N("Hs", "Espessura da camada mole", "m", "Argila"),
      N("na", "Nível d'água (profundidade)", "m", "Argila"),
      N("gsat", "Peso específico saturado", "kN/m³", "Argila"),
      N("e0", "Índice de vazios inicial e0", "", "Argila"),
      N("Cc", "Índice de compressão Cc", "", "Argila"),
      N("Cr", "Índice de recompressão Cr", "", "Argila"),
      N("sp", "Tensão de pré-adensamento σ'p", "kPa", "Argila", { ajuda: "ou informe o OCR" }),
      N("ocr", "OCR", "", "Argila"),
      N("su", "Su no topo da argila", "kPa", "Resistência"),
      N("suk", "Aumento de Su por metro", "kPa/m", "Resistência", { padrao: "0" }),
      N("mu", "Correção de Bjerrum μ", "", "Resistência", { ajuda: "1 se o Su já vem corrigido" }),
      N("ganho", "Ganho de resistência m (ΔSu = m·Δσ')", "", "Resistência", { ajuda: "vazio = sem etapas" }),
      N("Ualvo", "Adensamento antes de subir a etapa", "%", "Resistência", { padrao: "80" })
    ],
    cargas: [
      N("cv", "Adensamento vertical cv", "m²/ano", "Adensamento"),
      { k: "duplaDrenagem", rotulo: "Drena também por baixo (camada de areia embaixo)", tipo: "check", grupo: "Adensamento" },
      N("Ca", "Adensamento secundário Cα", "", "Adensamento"),
      /* ⚠ lista e não caixa de marcar: a janela só redesenha os campos quando muda uma lista (os dos drenos não apareciam) */
      { k: "dreno", rotulo: "Drenos verticais", tipo: "sel", opcoes: [["", "sem drenos"], ["sim", "com drenos"]], grupo: "Drenos" },
      N("esp", "Espaçamento", "m", "Drenos", { se: DR }),
      { k: "malha", rotulo: "Malha", tipo: "sel", opcoes: [["triangular", "Triangular"], ["quadrada", "Quadrada"]], padrao: "triangular", grupo: "Drenos", se: DR },
      N("drenoD", "Diâmetro do dreno de areia", "mm", "Drenos", { se: DR, ajuda: "vazio = geodreno" }),
      N("drenoL", "Largura do geodreno", "mm", "Drenos", { se: GE }),
      N("drenoE", "Espessura do geodreno", "mm", "Drenos", { se: GE }),
      N("ch", "Adensamento horizontal ch", "m²/ano", "Drenos", { se: DR }),
      N("ds", "Amolgamento: diâmetro ds/dw", "", "Drenos", { se: DR }),
      N("kr", "Amolgamento: permeabilidade kh/ks", "", "Drenos", { se: DR }),
      N("tc", "Tempo para construir o aterro", "meses", "Prazos e critérios"),
      N("tpav", "Pavimentar aos", "meses", "Prazos e critérios"),
      N("anos", "Horizonte depois do pavimento", "anos", "Prazos e critérios", { padrao: "10" }),
      N("adm", "Recalque admissível depois de pavimentar", "cm", "Prazos e critérios", { ajuda: "DNIT 381/2022, Classe I: 2 cm em 10 anos" }),
      N("qc", "Sobrecarga na construção", "kPa", "Prazos e critérios", { padrao: "10" }),
      N("q", "Sobrecarga na operação", "kPa", "Prazos e critérios", { padrao: "20" })
    ],
    entrada: function (v) { var e = lerTodos(v, ATERRO.dados.concat(ATERRO.cargas)); e.dreno = e.dreno === "sim"; return e; },
    calcular: function (e) { return rodar("aterromole", AM(), e); },
    resumo: function (r) {
      return destaques([["Recalque final no eixo", fmt(r.S * 100, 1) + " cm"], ["Depois de pavimentar", fmt(r.residual * 100, 1) + " cm em " + fmt(r.anos, 0) + " anos"], ["90 % do adensamento", fmt(r.t90, 1) + " anos"],
        ["FS círculo crítico", r.estab ? fmt(r.estab.FS, 2) : "-"], ["Altura crítica sem sobrecarga", fmt(r.Hcrit, 1) + " m"]].concat(r.dreno ? [["Drenos por metro de aterro", fmt(r.drenoM, 0) + " m"]] : [])) + ATERRO.detalhe(r);
    },
    detalhe: function (r) {
      var passo = Math.max(1, Math.round(r.fatias.length / 8));
      var h = "<h4>Tensões e recalque por profundidade (no eixo)</h4>" + tabela(["Profundidade (m)", "σ'v0 (kPa)", "Δσ (kPa)", "σ'p (kPa)", "Recalque da fatia (cm)"], r.fatias.filter(function (f, i) { return i % passo === 0; }).map(function (f) { return [fmt(f.z, 2), fmt(f.s0, 1), fmt(f.ds, 1), fmt(f.sp, 1), fmt(f.dh * 100, 2)]; }));
      if (r.etapas.length) h += "<h4>Construção por etapas (FS 1,3 pela capacidade de carga)</h4>" + tabela(["Etapa", "Subir até (m)", "Su disponível (kPa)", "Esperar antes da próxima (meses)"], r.etapas.map(function (e) { return [String(e.n), fmt(e.H, 2), fmt(e.su, 1), e.meses ? fmt(e.meses, 1) : "-"]; })) + (r.etapas.falta ? "<p class=\"nc-erro\">As etapas não chegam à altura pedida: faltam " + fmt(r.etapas.falta, 2) + " m. Use bermas, reforço ou outra solução.</p>" : "");
      return h;
    },
    cena: function (r) { return AM().cena(r); },
    figuras: function (r) { return AM().figuras(r); },
    legenda3d: function (r) { return '<p class="nc-vazio">O aterro afunda o recalque calculado. Azul: nível d\'água. Vermelho: círculo crítico.' + (r.dreno ? " Claros: drenos verticais." : "") + "</p>"; },
    memorial: function (r) {
      var q = [["Aterro, por metro", fmt(r.volAterro, 1) + " m³"], ["Acréscimo para compensar o recalque, por metro (aproximado)", fmt(r.volRecalque, 1) + " m³"]];
      if (r.dreno) q.push(["Drenos verticais, por metro", fmt(r.drenoM, 0) + " m"]);
      if (r.comprimento > 0) { q.push(["Aterro no comprimento de " + fmt(r.comprimento, 0) + " m", fmt(r.volAterro * r.comprimento, 0) + " m³"]); if (r.dreno) q.push(["Drenos no comprimento", fmt(r.drenoM * r.comprimento, 0) + " m"]); }
      return { titulo: r.nome, secoes: [{ titulo: "Recalque e etapas", html: paraMemorial(ATERRO.detalhe(r)) }], figuras: AM().figuras(r), quantitativos: q,
        fontes: ["DNIT 381/2022-PRO, Projeto de aterros sobre solos moles para obras viárias (FS, recalques admissíveis, sobrecargas).", "Osterberg (1957), tensões sob aterros.", "Terzaghi (adensamento vertical); Barron (1948) e Hansbo (1981), drenos; Carrillo (1942), composição.", "Bishop (1955), método simplificado das fatias."] };
    }
  };

  /* ------------------------------------------------------------ BARRAGEM DE TERRA */
  function BA() { return dep("Barragem", "./barragem.js"); }
  var BARRAGEM = {
    id: "barragem-terra", titulo: "Barragem de terra",
    dados: [
      N("H", "Altura do maciço", "m", "Maciço", { ajuda: "da base à crista" }),
      N("crista", "Largura da crista", "m", "Maciço"),
      N("montante", "Talude de montante (H para 1 V)", "", "Maciço", { ajuda: "ex.: 3" }),
      N("jusante", "Talude de jusante (H para 1 V)", "", "Maciço", { ajuda: "ex.: 2,5" }),
      N("comprimento", "Comprimento na crista", "m", "Maciço", { ajuda: "para volumes e vazão total" }),
      N("compBase", "Comprimento no fundo do vale", "m", "Maciço"),
      N("tapete", "Tapete drenante, comprimento", "m", "Drenagem interna", { ajuda: "a partir do pé de jusante; 0 = sem" }),
      N("espTapete", "Tapete drenante, espessura", "m", "Drenagem interna", { padrao: "1" }),
      N("d15f", "D15 do filtro", "mm", "Drenagem interna"),
      N("d85", "d85 do solo do maciço", "mm", "Drenagem interna"),
      N("d15", "d15 do solo do maciço", "mm", "Drenagem interna"),
      N("cnu", "CNU do filtro (D60/D10)", "", "Drenagem interna"),
      N("gama", "Maciço: γ", "kN/m³", "Solos"),
      N("gsat", "Maciço: γ saturado", "kN/m³", "Solos"),
      N("c", "Maciço: coesão c'", "kPa", "Solos"),
      N("phi", "Maciço: atrito φ'", "°", "Solos"),
      N("k", "Maciço: permeabilidade k", "m/s", "Solos", { ph: "ex.: 1e-7" }),
      N("ru", "ru no final de construção", "", "Solos", { ajuda: "0 a 1; vazio = não verifica" }),
      N("gamaF", "Fundação: γ", "kN/m³", "Solos"),
      N("gsatF", "Fundação: γ saturado", "kN/m³", "Solos"),
      N("cF", "Fundação: coesão c'", "kPa", "Solos"),
      N("phiF", "Fundação: atrito φ'", "°", "Solos"),
      N("kF", "Fundação: permeabilidade", "m/s", "Solos", { ph: "ex.: 1e-6" }),
      N("T", "Fundação: espessura permeável", "m", "Solos"),
      N("corte", "Trincheira de vedação (profundidade)", "m", "Solos", { padrao: "0" }),
      { k: "solo", rotulo: "Material da fundação (Lane)", tipo: "sel", opcoes: function () { var L = BA().LANE, o = [["", "não informado"]]; Object.keys(L).forEach(function (k) { o.push([k, L[k][0]]); }); return o; }, grupo: "Solos" }
    ],
    cargas: [
      N("NA", "Nível normal da água (acima da base)", "m", "Reservatório"),
      N("volReservatorio", "Volume do reservatório", "m³", "Reservatório"),
      { k: "dano", rotulo: "Dano potencial associado", tipo: "sel", opcoes: [["", "não classificado"], ["baixo", "Baixo"], ["medio", "Médio"], ["alto", "Alto"]], grupo: "Reservatório" },
      N("fetch", "Fetch (maior pista de vento)", "km", "Vento e onda"),
      N("profMedia", "Profundidade média no fetch", "m", "Vento e onda"),
      N("vento", "Vento habitual", "km/h", "Vento e onda", { padrao: "80" }),
      N("ventoExc", "Vento excepcional", "km/h", "Vento e onda", { padrao: "160" }),
      { k: "rugosidade", rotulo: "Proteção do talude de montante", tipo: "sel", opcoes: [["1", "Liso (concreto, blocos arrumados)"], ["0.9", "Grama"], ["0.6", "Enrocamento, 1 camada"], ["0.55", "Enrocamento, 2 ou mais camadas"]], padrao: "0.55", grupo: "Vento e onda" },
      N("Q", "Cheia de projeto no vertedouro", "m³/s", "Vertedouro", { ajuda: "do estudo hidrológico" }),
      N("largVert", "Largura do vertedouro", "m", "Vertedouro"),
      { k: "tipoVert", rotulo: "Soleira", tipo: "sel", opcoes: [["espessa", "Soleira espessa (C = 1,7)"], ["creager", "Perfil Creager (C = 2,2)"]], padrao: "espessa", grupo: "Vertedouro" },
      N("C", "Coeficiente C (se tiver o seu)", "", "Vertedouro")
    ],
    entrada: function (v) { return lerTodos(v, BARRAGEM.dados.concat(BARRAGEM.cargas)); },
    calcular: function (e) { return rodar("barragem", BA(), e); },
    resumo: function (r) {
      function f(x) { return x && x.ok ? fmt(x.FS, 2) : "-"; }
      return destaques([["Crista mínima", fmt(r.cristaMin, 2) + " m"], ["Nível na cheia", fmt(r.NAmax, 2) + " m"], ["Carga no vertedouro", fmt(r.Hv, 2) + " m"], ["FS jusante", f(r.estab.jusante)], ["FS montante (rebaixamento)", f(r.estab.montante)],
        ["Percolação total", r.qTotal != null ? fmt(r.qTotal * 1000, 3) + " L/s" : "-"]].concat(r.volMacico != null ? [["Volume do maciço", fmt(r.volMacico, 0) + " m³"]] : [])) + BARRAGEM.detalhe(r);
    },
    detalhe: function (r) {
      function onda(o) { return [fmt(o.V, 0) + " km/h", fmt(o.Hs, 2), fmt(o.T, 1), fmt(o.R, 2), fmt(o.S, 3)]; }
      var h = "<h4>Onda e borda livre</h4>" + tabela(["Vento", "Hs (m)", "Período (s)", "Espraiamento (m)", "Vento no lago (m)"], [onda(r.ondaNor), onda(r.ondaExc)]);
      h += "<h4>Percolação (por metro de barragem)</h4>" + tabela(["Onde", "Vazão (L/s por metro)"], [["Maciço (" + (r.perc.tipo === "tapete" ? "tapete drenante" : r.perc.tipo) + ")", (r.q * 1000).toExponential(2).replace(".", ",")], ["Fundação", r.qf != null ? (r.qf * 1000).toExponential(2).replace(".", ",") : "não calculada"]]);
      return h;
    },
    cena: function (r) { return BA().cena(r); },
    figuras: function (r) { return BA().figuras(r); },
    legenda3d: function () { return '<p class="nc-vazio">Azul: lago e parte saturada do maciço. Amarelo: tapete drenante. Vermelho e laranja: círculos críticos de jusante e montante.</p>'; },
    memorial: function (r) {
      var q = [["Área da seção máxima", fmt(r.areaSecao, 1) + " m²"]];
      if (r.volMacico != null) q.push(["Volume do maciço (vale em trapézio)", fmt(r.volMacico, 0) + " m³"]);
      if (r.volTapete != null) q.push(["Volume do tapete drenante", fmt(r.volTapete, 0) + " m³"]);
      if (r.areaMontante != null) q.push(["Área do talude de montante a proteger", fmt(r.areaMontante, 0) + " m²"]);
      return { titulo: r.nome, secoes: [{ titulo: "Onda, borda livre e percolação", html: paraMemorial(BARRAGEM.detalhe(r)) }], figuras: BA().figuras(r), quantitativos: q,
        fontes: ["ANA, manual do empreendedor sobre segurança de barragens (módulo 2) e guia para projetos de barragens: borda livre, filtros, fatores de segurança.", "USACE, Shore Protection Manual (1984), ondas por fetch; Hunt (1959), espraiamento.", "Casagrande (1937) e Kozeny, linha de saturação.", "Lane (1935), razão de percolação.", "Bishop (1955), método simplificado das fatias.", "Lei 12.334/2010 e Lei 14.066/2020."] };
    }
  };

  /* ------------------------------------------------------------ VIA FERROVIÁRIA */
  function FV() { return dep("Ferrovia", "./ferrovia.js"); }
  var FERROVIA = {
    id: "ferrovia-via", titulo: "Via ferroviária",
    dados: [
      { k: "bitola", rotulo: "Bitola", tipo: "sel", opcoes: [["metrica", "Métrica (1,000 m)"], ["larga", "Larga (1,600 m)"], ["padrao", "Padrão (1,435 m)"]], padrao: "metrica", grupo: "Curva" },
      N("R", "Raio da curva", "m", "Curva"),
      N("Vp", "Velocidade dos passageiros", "km/h", "Curva", { ajuda: "vazio = via só de carga" }),
      N("h", "Superelevação adotada", "mm", "Curva", { ajuda: "vazio = o programa adota" }),
      N("Lt", "Comprimento da transição", "m", "Curva"),
      { k: "trilho", rotulo: "Trilho", tipo: "sel", opcoes: [["TR37", "TR 37"], ["TR45", "TR 45"], ["TR50", "TR 50"], ["TR57", "TR 57"], ["TR68", "TR 68"], ["outro", "Outro (informar)"]], padrao: "TR57", grupo: "Via permanente" },
      N("trM", "Outro trilho: massa", "kg/m", "Via permanente"),
      N("trI", "Outro trilho: inércia I", "cm⁴", "Via permanente"),
      N("trW", "Outro trilho: módulo W", "cm³", "Via permanente"),
      { k: "dormente", rotulo: "Dormente", tipo: "sel", opcoes: [["madeira", "Madeira"], ["concreto", "Concreto"]], padrao: "madeira", grupo: "Via permanente" },
      N("lDorm", "Dormente: comprimento", "cm", "Via permanente"),
      N("bDorm", "Dormente: largura", "cm", "Via permanente"),
      N("hDorm", "Dormente: altura", "cm", "Via permanente"),
      N("a", "Espaçamento entre eixos dos dormentes", "cm", "Via permanente", { ajuda: "57 cm = 1.750 por km" }),
      N("socaria", "Faixa de socaria sob cada trilho", "cm", "Via permanente", { ajuda: "ex.: 70" }),
      N("lastroC", "Coeficiente de lastro C", "kgf/cm³", "Lastro e apoio", { ajuda: "15 padrão alto; 5 a 8 médio" }),
      N("hLastro", "Lastro sob o dormente", "cm", "Lastro e apoio"),
      N("pc", "Tensão admissível no sublastro/subleito", "kgf/cm²", "Lastro e apoio"),
      N("hSublastro", "Sublastro", "cm", "Lastro e apoio", { padrao: "0" }),
      N("km", "Extensão da via", "km", "Lastro e apoio", { ajuda: "para os quantitativos" })
    ],
    cargas: [
      N("Vc", "Velocidade do trem de carga", "km/h", "Trem"),
      N("rampa", "Rampa (subida)", "%", "Trem", { padrao: "0" }),
      N("nLoco", "Locomotivas", "un", "Trem"),
      N("mLoco", "Locomotiva: peso", "t", "Trem"),
      N("eLoco", "Locomotiva: eixos", "un", "Trem", { padrao: "6" }),
      N("potencia", "Potência por locomotiva", "kW", "Trem"),
      N("nVag", "Vagões", "un", "Trem"),
      N("mVag", "Vagão carregado: peso", "t", "Trem"),
      N("eVag", "Vagão: eixos", "un", "Trem", { padrao: "4" }),
      N("aderencia", "Aderência f0", "", "Trem", { padrao: "0,22" }),
      N("rendimento", "Rendimento da transmissão", "", "Trem", { padrao: "0,82" }),
      N("eixo", "Carga por eixo para a via", "t", "Carga na via", { ajuda: "vazio = a maior do trem" }),
      N("Cd", "Coeficiente dinâmico", "", "Carga na via", { padrao: "1,4" })
    ],
    entrada: function (v) { return lerTodos(v, FERROVIA.dados.concat(FERROVIA.cargas)); },
    calcular: function (e) { return rodar("ferrovia", FV(), e); },
    resumo: function (r) {
      var c = r.curva, v = r.via, t = r.trem;
      return destaques([["Superelevação", fmt(c.h, 0) + " mm"], ["Transição mínima", fmt(c.Lmin, 0) + " m"], ["Velocidade máxima de carga", fmt(c.VlimCarga, 0) + " km/h"]]
        .concat(t ? [["Vagões que o trem puxa", String(t.maxVag)]] : [])
        .concat([["Tensão no trilho", fmt(v.z.sigma, 0) + " kgf/cm²"], ["Pressão no lastro", fmt(v.pa, 2) + " kgf/cm²"]])
        .concat(v.hReq != null ? [["Lastro necessário", fmt(v.hReq, 0) + " cm"]] : [])) + FERROVIA.detalhe(r);
    },
    detalhe: function (r) {
      var c = r.curva, t = r.trem, q = r.quant, v = r.via;
      var h = "<h4>Curva</h4>" + tabela(["Item", "Valor"], [["Superelevação teórica", fmt(c.hTeor, 0) + " mm"], ["Superelevação prática (2/3)", fmt(c.hPrat, 0) + " mm"], ["Adotada", fmt(c.h, 0) + " mm"], ["Velocidade máxima de passageiros", fmt(c.VlimPass, 0) + " km/h"], ["Velocidade máxima de carga", fmt(c.VlimCarga, 0) + " km/h"]]);
      if (t) h += "<h4>Trem na rampa e na curva</h4>" + tabela(["Item", "Valor"], [["Peso do trem", fmt(t.massa, 0) + " t"], ["Resistência total", fmt(t.R / 1000, 1) + " tf"], ["Esforço pela aderência", fmt(t.Fad / 1000, 1) + " tf"], ["Esforço pela potência", t.Fpot != null ? fmt(t.Fpot / 1000, 1) + " tf" : "não informada"], ["Rampa compensada (rampa + curva)", fmt(t.rampaComp, 2) + " %"], ["Vagões que cabem", String(t.maxVag) + " (limite: " + t.limita + ")"]]);
      h += "<h4>Via por quilômetro</h4>" + tabela(["Material", "Quantidade"], [["Dormentes", fmt(q.dormentes, 0) + " un"], ["Trilho " + v.nomeTrilho + " (2 fiadas)", fmt(q.trilhoT, 0) + " t"], ["Lastro", fmt(q.lastro, 0) + " m³"], ["Sublastro", q.sublastro > 0 ? fmt(q.sublastro, 0) + " m³" : "sem sublastro"]]);
      return h;
    },
    cena: function (r) { return FV().cena(r); },
    figuras: function (r) { return FV().figuras(r); },
    legenda3d: function () { return '<p class="nc-vazio">Trecho de 7,2 m de via na curva, com a superelevação: trilhos, dormentes, lastro, sublastro e terreno.</p>'; },
    memorial: function (r) {
      var q = r.quant, k = r.km > 0 ? r.km : 1, u = r.km > 0 ? " (" + fmt(r.km, 1) + " km)" : " (por km)";
      var qt = [["Dormentes" + u, fmt(q.dormentes * k, 0) + " un"], ["Trilho" + u, fmt(q.trilhoT * k, 0) + " t"], ["Lastro" + u, fmt(q.lastro * k, 0) + " m³"]];
      if (q.sublastro > 0) qt.push(["Sublastro" + u, fmt(q.sublastro * k, 0) + " m³"]);
      return { titulo: r.nome, secoes: [{ titulo: "Curva, trem e materiais", html: paraMemorial(FERROVIA.detalhe(r)) }], figuras: FV().figuras(r), quantitativos: qt,
        fontes: ["Manual Didático de Ferrovias (UFPR, 2023): superelevação, resistências, Zimmermann.", "INFRA S.A., PRO-00019: superelevação em curvas ferroviárias.", "Davis (1926), resistência ao movimento.", "Talbot, altura de lastro; pressões admissíveis da prática norte-americana (AREMA)."] };
    }
  };

  /* ------------------------------------------------------------ TÚNEL */
  function TU() { return dep("Tunel", "./tunel.js"); }
  var TUNEL = {
    id: "tunel-ferradura", titulo: "Túnel",
    dados: [
      { k: "metodo", rotulo: "Tipo de maciço", tipo: "sel", opcoes: [["q", "Rocha fraturada (sistema Q)"], ["cc", "Solo ou rocha branda (convergência-confinamento)"]], padrao: "q", grupo: "Seção" },
      N("B", "Vão (largura)", "m", "Seção"),
      N("H", "Altura total", "m", "Seção", { ajuda: "teto em semicírculo sobre as paredes" }),
      N("extensao", "Extensão", "m", "Seção", { ajuda: "para os quantitativos" }),
      N("RQD", "RQD", "%", "Rocha (sistema Q)", { ajuda: "0 a 100" }),
      N("Jn", "Jn: famílias de juntas", "", "Rocha (sistema Q)", { ajuda: "1 família 2; 2 famílias 4; 3 famílias 9; triturada 20" }),
      N("Jr", "Jr: rugosidade", "", "Rocha (sistema Q)", { ajuda: "0,5 lisa polida a 4 descontínua" }),
      N("Ja", "Ja: alteração", "", "Rocha (sistema Q)", { ajuda: "0,75 sã; 1 só manchada; 4 argila" }),
      N("Jw", "Jw: água", "", "Rocha (sistema Q)", { ajuda: "1 seca; 0,66 fluxo médio; 0,33 grande fluxo" }),
      N("SRF", "SRF: tensões", "", "Rocha (sistema Q)", { ajuda: "1 tensão média; 2,5 a 10 zonas fracas" }),
      { k: "ESR", rotulo: "Uso do túnel (ESR)", tipo: "sel", opcoes: [["", "escolher"], ["3", "Mina, abertura provisória (3)"], ["1.6", "Adução de água, piloto, mina permanente (1,6)"], ["1.3", "Rodovia ou ferrovia secundária, acesso (1,3)"], ["1", "Rodovia ou ferrovia principal, emboque (1,0)"], ["0.8", "Estação, uso público (0,8)"]], grupo: "Rocha (sistema Q)" },
      { k: "local", rotulo: "Trecho", tipo: "sel", opcoes: [["", "corrente"], ["intersecao", "Interseção (Jn × 3)"], ["emboque", "Emboque (Jn × 2)"]], grupo: "Rocha (sistema Q)" },
      N("cobertura", "Cobertura sobre o teto", "m", "Terreno (solo ou rocha branda)"),
      N("gama", "Peso específico γ", "kN/m³", "Terreno (solo ou rocha branda)"),
      N("E", "Módulo de elasticidade E", "MPa", "Terreno (solo ou rocha branda)"),
      N("nu", "Poisson", "", "Terreno (solo ou rocha branda)", { padrao: "0,3" }),
      N("c", "Coesão c", "kPa", "Terreno (solo ou rocha branda)"),
      N("phi", "Atrito φ", "°", "Terreno (solo ou rocha branda)"),
      N("frac", "Convergência já ocorrida ao instalar o suporte", "", "Terreno (solo ou rocha branda)", { padrao: "0,5", ajuda: "0 a 1" })
    ],
    cargas: [
      N("tProj", "Concreto projetado: espessura", "cm", "Suporte"),
      N("fck", "Concreto projetado: fck", "MPa", "Suporte", { padrao: "30" }),
      N("Ec", "Concreto projetado: módulo E", "GPa", "Suporte", { padrao: "25" }),
      N("tBarra", "Tirante: carga de trabalho", "kN", "Suporte", { ajuda: "vazio = sem tirantes" }),
      N("sBarra", "Tirante: espaçamento (malha s × s)", "m", "Suporte"),
      N("lBarra", "Tirante: comprimento", "m", "Suporte", { ajuda: "vazio = 2 + 0,15·B/ESR no sistema Q" }),
      N("FSmin", "Fator de segurança do suporte", "", "Suporte", { padrao: "1,5" }),
      N("hAgua", "Água acima do eixo (sem drenagem)", "m", "Água e obra", { padrao: "0" }),
      N("sobre", "Sobre-escavação", "%", "Água e obra", { padrao: "10" }),
      N("reflexao", "Perda por reflexão do concreto", "%", "Água e obra", { padrao: "15" })
    ],
    entrada: function (v) { return lerTodos(v, TUNEL.dados.concat(TUNEL.cargas)); },
    calcular: function (e) { return rodar("tunel", TU(), e); },
    resumo: function (r) {
      var s = r.suporte, q = r.q, c = r.cc;
      var d = q ? [["Q", fmt(q.Q, q.Q < 1 ? 3 : 1) + " (" + q.classe + ")"], ["Vão sem suporte", fmt(q.vaoMax, 1) + " m"], ["Pressão no teto", fmt(q.pTeto, 0) + " kPa"], ["Tirante de teto", fmt(r.Ltir.teto, 1) + " m"]]
        : [["Pressão no suporte", c.peq != null ? fmt(s.demanda, 0) + " kPa" : "sem anel"], ["Fechamento sem suporte", fmt(c.defLivre, 2) + " %"], ["Fechamento com suporte", c.defEq != null ? fmt(c.defEq, 2) + " %" : "-"], ["Terzaghi no teto", fmt(r.terzaghi.sv, 0) + " kPa"]];
      return destaques(d.concat(s.pmax > 0 ? [["Capacidade do suporte", fmt(s.pmax, 0) + " kPa"]] : []).concat(s.FS != null ? [["Fator de segurança", fmt(s.FS, 2)]] : [])) + TUNEL.detalhe(r);
    },
    detalhe: function (r) {
      var q = r.quant, L = r.extensao > 0 ? r.extensao : 1, u = r.extensao > 0 ? " em " + fmt(r.extensao, 0) + " m" : " por metro";
      var h = "<h4>Quantitativos" + u + "</h4>" + tabela(["Serviço", "Quantidade"], [["Escavação (com sobre-escavação)", fmt(q.escavacao * L, 1) + " m³"], ["Concreto projetado (com reflexão)", fmt(q.projetado * L, 1) + " m³"]]
        .concat(q.tirantes > 0 ? [["Tirantes", fmt(q.tirantes * L, 1) + " un" + (q.metros != null ? " (" + fmt(q.metros * L, 0) + " m)" : "")]] : []));
      if (r.q) h += "<h4>Sistema Q</h4>" + tabela(["Item", "Valor"], [["Vão equivalente De = vão ÷ ESR", fmt(r.q.De, 2) + " m"], ["Pressão no teto", fmt(r.q.pTeto, 0) + " kPa"], ["Pressão nas paredes", fmt(r.q.pParede, 0) + " kPa"], ["Tirante de teto", fmt(r.Ltir.teto, 2) + " m"], ["Tirante de parede", fmt(r.Ltir.parede, 2) + " m"]]);
      else h += "<h4>Terreno</h4>" + tabela(["Item", "Valor"], [["Tensão no eixo p0", fmt(r.cc.p0, 0) + " kPa"], ["Pressão crítica (início da plastificação)", fmt(r.cc.pcr, 0) + " kPa"], ["Deslocamento sem suporte", fmt(r.cc.livre.u * 1000, 1) + " mm"], ["Raio plástico sem suporte", fmt(r.cc.livre.rp, 2) + " m"]]
        .concat(r.cc.eq ? [["Deslocamento no equilíbrio", fmt(r.cc.eq.u * 1000, 1) + " mm"], ["Raio plástico no equilíbrio", fmt(r.cc.eq.rp, 2) + " m"]] : []));
      return h;
    },
    cena: function (r) { return TU().cena(r); },
    figuras: function (r) { return TU().figuras(r); },
    legenda3d: function () { return '<p class="nc-vazio">Trecho de 6 m: maciço translúcido, anel de concreto projetado em cinza e tirantes em vermelho.</p>'; },
    memorial: function (r) {
      var q = r.quant, L = r.extensao > 0 ? r.extensao : 1, u = r.extensao > 0 ? "" : " (por metro)";
      var qt = [["Escavação" + u, fmt(q.escavacao * L, 1) + " m³"], ["Concreto projetado" + u, fmt(q.projetado * L, 1) + " m³"]];
      if (q.tirantes > 0) qt.push(["Tirantes" + u, fmt(q.tirantes * L, 0) + " un"]);
      return { titulo: r.nome, secoes: [{ titulo: "Maciço, suporte e quantitativos", html: paraMemorial(TUNEL.detalhe(r)) }], figuras: TU().figuras(r), quantitativos: qt,
        fontes: r.q ? ["Barton, Lien e Lunde (1974) e Grimstad e Barton (1993): sistema Q.", "IS 13365-2: pressão no teto e nas paredes, ESR.", "Lamé: anel de concreto."] : ["Duncan Fama (1993): convergência em Mohr-Coulomb.", "Lamé: anel de concreto.", "Terzaghi (1946): carga de arqueamento."] };
    }
  };

  /* cada tipo de maciço mostra só os campos dele */
  TUNEL.dados.forEach(function (c) {
    var m = c.grupo === "Rocha (sistema Q)" ? "q" : c.grupo === "Terreno (solo ou rocha branda)" ? "cc" : null;
    if (m) c.se = function (v) { return (v.metodo || "q") === m; };
  });
  FERROVIA.dados.forEach(function (c) { if (c.k === "trM" || c.k === "trI" || c.k === "trW") c.se = function (v) { return v.trilho === "outro"; }; });

  /* ------------------------------------------------------------ registro na fita */
  function abrir(f) { var U = dep("NativCalcUI", "./nativcalcui.js"); return U ? U.abrir(f) : null; }
  function registrar(reg) {
    var Rb = global.BimRibbon; if (!reg || !Rb || !Rb.acrescentar) return false;
    /* ⚠ a lista vai escrita aqui: o tools/test-bimdisciplinas.js lê os `acrescentar(` do código-fonte para saber que o comando existe */
    Rb.acrescentar("massa-terreno", "Massa e terreno", "Terraplenagem", [
      { id: "terra-equip", rotulo: "Equipamentos\ne prazo", icone: "calculadora", grande: true, dica: "Escavadeira, caminhões e rolo: produção, frota, fila simulada, prazo, custo (com os seus preços), 3D e memorial." },
      { id: "terra-aterro", rotulo: "Aterro em\nsolo mole", icone: "calculadora", grande: true, dica: "Recalque no tempo, drenos verticais, ruptura no fim da construção, etapas, 3D, desenhos e memorial (DNIT 381/2022). Cálculo de apoio — o engenheiro confere e assina (ART)." }], "anotar");
    reg["terra-equip"] = function () { abrir(EQUIP); return true; };
    reg["terra-aterro"] = function () { abrir(ATERRO); return true; };
    Rb.acrescentar("massa-terreno", "Massa e terreno", "Barragens", [
      { id: "barragem-terra", rotulo: "Barragem\nde terra", icone: "calculadora", grande: true, dica: "Vertedouro, borda livre, linha de saturação, filtro, piping, estabilidade, volumes, 3D e memorial. Pré-dimensionamento — barragem exige responsável técnico (ART) e licença." }], "anotar");
    reg["barragem-terra"] = function () { abrir(BARRAGEM); return true; };
    Rb.acrescentar("massa-terreno", "Massa e terreno", "Ferrovias e túneis", [
      { id: "ferrovia-via", rotulo: "Via\nferroviária", icone: "calculadora", grande: true, dica: "Superelevação, velocidade na curva, resistência do trem e rampa, trilho, dormente, lastro, quantitativos, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "tunel-ferradura", rotulo: "Túnel", icone: "calculadora", grande: true, dica: "Sistema Q ou convergência-confinamento, concreto projetado, tirantes, quantitativos, 3D e memorial. Pré-dimensionamento — túnel exige responsável técnico (ART)." }], "anotar");
    reg["ferrovia-via"] = function () { abrir(FERROVIA); return true; };
    reg["tunel-ferradura"] = function () { abrir(TUNEL); return true; };
    return true;
  }

  var TerraUI = { EQUIP: EQUIP, ATERRO: ATERRO, BARRAGEM: BARRAGEM, FERROVIA: FERROVIA, TUNEL: TUNEL, registrar: registrar, abrir: abrir, volumesDoModelo: volumesDoModelo };
  global.TerraUI = TerraUI;
  if (typeof module !== "undefined" && module.exports) module.exports = TerraUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
