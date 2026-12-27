/* =====================================================================
 * metalnativ.js — a METÁLICA no padrão único do NATIV (27/12/2026). Motor PURO (ES5, sem DOM, Node-testável).
 * Os cálculos de aço já existem (galpão js/acodimensionar.js, estrutura desenhada js/acodimlivre.js, tanques
 * js/acotanque.js). Aqui NADA é recalculado: o resultado de cada um é traduzido para o contrato do js/nativcalc.js,
 * para ter a mesma janela, as mesmas cores, o mesmo 3D e o mesmo memorial do concreto e das fundações.
 *
 * ⚠ REGRA QUE NÃO CEDE: esta tradução nunca melhora o resultado. O que o motor reprovou sai VERMELHO, mesmo que
 *   nenhuma linha da tabela passe de 1,00; o que o motor não verificou ou deixou "a confirmar" sai LARANJA.
 *   tools/test-metalnativ.js prova isso nos três motores.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function arr(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function num(v) { return typeof v === "number" && !isNaN(v) ? v : null; }
  function br(v, c) { if (typeof v === "string" && v !== "") v = +v; if (v == null || !isFinite(v)) return "-"; c = c == null ? 2 : c; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function chaves(o) { return o ? Object.keys(o) : []; }
  var MARCA_PEND = /NÃO VERIFICAD|não verificad|A CONFIRMAR|não foi verificad/;

  /* uma verificação dos motores de aço: a razão é a DO MOTOR (no tanque ela não é sempre solicitante ÷ resistente) */
  function linha(B, prefixo, v, extra) {
    if (!v || v.info) return false;
    var s = num(v.solicitante), r = num(v.resistencia), rz = num(v.razao), opc = { item: v.item || "" };
    var falhou = v.ok === false || (rz != null && rz > 1 + 1e-6);
    if (rz == null && v.ok == null) { if (s == null || r == null || !(r > 0)) return false; rz = s / r; falhou = rz > 1 + 1e-6; }
    opc.sit = falhou ? "falha" : "ok";   /* o "a conferir" dos motores já vem em r.pendencias: não se repete linha a linha */
    opc.razao = rz;
    if (extra && extra.obs) opc.obs = extra.obs;
    else if (rz != null && s != null && r != null && r > 0 && Math.abs(s / r - rz) > 0.01) opc.obs = "aproveitamento do motor: " + br(rz * 100, 0) + " %";
    B.ver((prefixo ? prefixo + " · " : "") + v.nome, s != null && isFinite(s) ? s : null, r != null && isFinite(r) && r > 0 ? r : null, v.unidade === "—" ? "" : (v.unidade || ""), opc);
    return falhou;
  }
  /* bloco que o motor reprovou sem nenhuma linha acima de 1,00 (seção fora do campo da norma, por exemplo) */
  function falhaSeca(B, nome, motivo) { B.ver(nome, null, null, "", { sit: "falha", obs: motivo || "reprovado pelo motor de cálculo" }); }
  function pend(B, t) { if (t) B.pendencia(String(t)); }
  function classifica(B, textos) { arr(textos).forEach(function (t) { if (typeof t !== "string") return; if (MARCA_PEND.test(t)) B.pendencia(t); else B.aviso(t); }); }

  function membrosPorId(r) { var o = {}; arr(r.modelo && r.modelo.membros).forEach(function (m) { o[m.id] = m; }); return o; }
  function rotMembro(m, id) { if (!m) return String(id); var sec = m.secao && m.secao.nome; return (m.nome && sec && m.nome.indexOf(sec) >= 0) ? id + " (" + m.nome + ")" : id + " (" + [m.papelLivre || m.papel, sec].filter(Boolean).join(" ") + ")"; }

  /* barras: todas as verificações do pior membro de cada grupo + a que governa de cada outro membro reprovado */
  function barras(B, r) {
    var mp = membrosPorId(r), vistos = {};
    chaves(r.grupos).forEach(function (g) {
      var id = r.grupos[g] && r.grupos[g].membro, v = id && r.membros && r.membros[id];
      if (!v) return; vistos[id] = 1;
      var houve = false, p = rotMembro(mp[id], id);
      arr(v.verificacoes).forEach(function (x) { if (linha(B, p, x)) houve = true; });
      if (v.ok === false && !houve) falhaSeca(B, p, arr(v.avisos).join(" ") || v.governante || v.motivo);
      arr(v.avisos).forEach(function (a) { B.aviso(p + ": " + a); });
    });
    chaves(r.membros).forEach(function (id) {
      var v = r.membros[id]; if (vistos[id] || !v || v.ok !== false) return;
      var p = rotMembro(mp[id], id), houve = false;
      /* todas as que passam de 1,00, não só a que governa: a barra que estoura flexão E interação mostra as duas */
      arr(v.verificacoes).forEach(function (x) { if (x.ok === false || x.razao > 1 + 1e-6) { if (linha(B, p, x)) houve = true; } });
      if (!houve) falhaSeca(B, p, v.governante || arr(v.avisos).join(" ") || v.motivo);
    });
  }
  function servico(B, r) {
    var pior = {}, mp = membrosPorId(r), NOME = { pilarTopo: "Deslocamento no topo do pilar", viga: "Flecha da viga", cumeeira: "Descida da cumeeira" };
    arr(r.servico).forEach(function (s) {
      if (s.razao > 1 + 1e-6) { poe(s); return; }
      if (!pior[s.tipo] || s.razao > pior[s.tipo].razao) pior[s.tipo] = s;
    });
    chaves(pior).forEach(function (k) { if (!arr(r.servico).some(function (s) { return s.tipo === k && s.razao > 1 + 1e-6; })) poe(pior[k]); });
    function poe(s) {
      B.ver((NOME[s.tipo] || "Deslocamento") + " · " + rotMembro(mp[s.membro], s.membro), num(s.valor) != null ? s.valor * 1000 : null, num(s.limite) != null ? s.limite * 1000 : null, "mm",
        { item: s.ref || "", obs: s.texto || "", razao: s.razao, sit: s.razao > 1 + 1e-6 ? "falha" : "ok" });
    }
  }
  function bloco(B, nome, x) {
    if (!x) return;
    var houve = false;
    arr(x.verificacoes).forEach(function (v) { if (linha(B, nome, v)) houve = true; });
    if (x.aConfirmar) pend(B, nome + ": A CONFIRMAR — " + x.aConfirmar);
    /* o motor conta o "a confirmar" como NÃO aprovado (a tela do cálculo diz REPROVADO): aqui também, com o que informar */
    if (x.ok === false && !houve) falhaSeca(B, nome, x.aConfirmar && x.okVerificacoes !== false
      ? "A CONFIRMAR: " + x.aConfirmar + ". O cálculo não aprova sem esse dado; as demais verificações passam."
      : (x.sugestao || x.governante || x.motivo));
    arr(x.naoVerificadoCritico).forEach(function (t) { pend(B, nome + ": " + t); });
  }
  /* o resumo dos módulos de ligação da estrutura desenhada (cada um já tem a sua tela com o detalhe) */
  function resumoLig(B, nome, x) {
    if (!x || !x.n) return;
    B.ver(nome, null, null, "", { sit: x.reprovados ? "falha" : "ok", obs: x.resumo || "", razao: x.pior && num(x.pior.razao) });
    if (x.naoVerificados) pend(B, nome + ": " + x.naoVerificados + " sem verificação");
    arr(x.pendencias).forEach(function (t) { pend(B, nome + ": " + t); });
  }
  function problemas(r) { return arr(r && r.problemas).map(function (p) { return typeof p === "string" ? p : p.texto; }).filter(Boolean).join(" "); }

  function premissasComuns(B, r) {
    var acos = {};
    arr(r.modelo && r.modelo.membros).forEach(function (m) { if (m.aco && m.aco.id) acos[m.aco.id + (m.aco.fy ? " (fy " + m.aco.fy + " MPa)" : "")] = 1; });
    if (chaves(acos).length) B.premissa("Aço das barras", chaves(acos).join("; "));
    if (r.combinacoes) B.premissa("Combinações de ações", r.combinacoes.length + " (ELU e ELS)", "NBR 8681 / NBR 8800");
    var V = r.vento;
    if (V && V.v0Info) B.premissa("Vento", typeof V.v0Info === "string" ? V.v0Info : (V.v0Info.texto || ("V0 = " + br(V.v0Info.v0, 0) + " m/s")), "NBR 6123");
    if (r.sobrecarga && r.sobrecarga.texto) B.premissa("Sobrecarga de cobertura", r.sobrecarga.texto, r.sobrecarga.referencia);
    if (r.peso) B.premissa("Peso dos perfis", br(r.peso, 0) + " kg");
  }
  function fim(B, r, tipo) {
    var d = r.deslocabilidade;
    if (d && num(d.razao) != null) {
      B.premissa("Deslocabilidade (Δ2/Δ1)", br(d.razao, 2) + " — " + d.classe);
      if (d.classe === "grande") pend(B, "Estrutura de grande deslocabilidade: a NBR 8800 pede análise rigorosa.");
    }
    arr(r.decisoes).forEach(function (q) { B.premissa(q.tema, q.decisao, q.motivo); });
    B.norma("ABNT NBR 8800"); B.norma("ABNT NBR 8681");
    if (r.vento) B.norma("ABNT NBR 6123");
    return B.fechar({ tipo: tipo });
  }

  function deGalpao(r) {
    var N = NC();
    if (!r) return N.invalido("metal-galpao", "Nenhum cálculo do galpão ainda: rode o Calcular no assistente.");
    if (!r.ok) return N.invalido("metal-galpao", r.motivo || problemas(r) || "O cálculo não fechou.");
    var B = N.novo("metal-galpao"), g = r.parametros && r.parametros.geometria;
    if (g) B.premissa("Galpão", br(+g.vao, 2) + " × " + br(+g.comprimento, 2) + " m · pé-direito " + br(+g.peDireito, 2) + " m · inclinação " + br(+g.inclinacaoPct, 1) + " %" + (g.base ? " · base " + g.base : ""));
    premissasComuns(B, r);
    barras(B, r);
    if (r.contravento && r.contravento.verificacao) {
      var vc = r.contravento.verificacao, hc = false;
      arr(vc.verificacoes).forEach(function (x) { if (linha(B, "Contraventamento " + (r.contravento.perfil || ""), x)) hc = true; });
      if (vc.ok === false && !hc) falhaSeca(B, "Contraventamento", vc.governante);
    }
    servico(B, r);
    bloco(B, "Terças " + ((r.tercas && r.tercas.perfil) || ""), r.tercas);
    var tv = r.travessas || {};
    if (tv.lateral) bloco(B, "Travessas laterais " + (tv.lateral.perfil || ""), tv.lateral);
    if (tv.oitao) bloco(B, "Travessas do oitão " + (tv.oitao.perfil || ""), tv.oitao);
    var L = r.ligacoes || {}, nomes = {};
    arr(L.lista).forEach(function (l) { nomes[l.id] = l.nome; });
    chaves(L).forEach(function (k) { var x = L[k]; if (x && x.verificacoes) bloco(B, nomes[k] || k, x); });
    /* 2ª ordem que não converge não tem razão de barra nenhuma acima de 1,00: precisa da própria linha */
    if (r.instavel2a) falhaSeca(B, "Estabilidade global (2ª ordem)", "A análise de 2ª ordem não converge (" + r.instavel2a + "): a carga de cálculo passa da carga crítica de flambagem.");
    classifica(B, r.avisos);
    classifica(B, L.avisos);
    if ((r.aprovado === false || L.aprovado === false) && !B.temFalha())
      falhaSeca(B, "Conferência do motor", (r.falhas || 0) + " verificação(ões) não atende(m): veja o resultado do cálculo.");
    B.norma("ABNT NBR 14762"); B.norma("ABNT NBR 6120");
    return fim(B, r, "galpao");
  }

  function deLivre(r) {
    var N = NC();
    if (!r) return N.invalido("metal-livre", "Nenhum cálculo da estrutura desenhada ainda: rode o Calcular.");
    if (!r.ok) return N.invalido("metal-livre", r.motivo || problemas(r) || "O cálculo não fechou.");
    var B = N.novo("metal-livre");
    B.premissa("Estrutura desenhada", arr(r.modelo && r.modelo.membros).length + " barras · " + arr(r.modelo && r.modelo.modelo && r.modelo.modelo.nos).length + " nós");
    premissasComuns(B, r);
    barras(B, r);
    servico(B, r);
    var eg = r.estabilidadeGlobal;
    if (eg && eg.ok === false) falhaSeca(B, "Estabilidade lateral global", eg.texto);
    resumoLig(B, "Ligações dimensionadas", r.ligDim);
    resumoLig(B, "Nós soldados de tubo", r.nosTubo);
    resumoLig(B, "Nós com chapa de treliça", r.nosChapa);
    arr(r.naoVerificados).forEach(function (x) { pend(B, "Não verificado — " + x.tema + ": " + x.motivo); });
    classifica(B, r.avisos);
    var sit = r.situacao && r.situacao.id;
    if (!B.temFalha() && (sit === "reprovado" || (r.aprovado === false && sit !== "incompleto" && !arr(r.naoVerificados).length)))
      falhaSeca(B, "Conferência do motor", (r.falhas || 0) + " verificação(ões) não atende(m): veja o resultado do cálculo.");
    if (sit === "incompleto" && !arr(r.naoVerificados).length) pend(B, "O motor marcou o cálculo como incompleto.");
    B.norma("ABNT NBR 14762"); B.norma("ABNT NBR 6120");
    return fim(B, r, "livre");
  }

  function deTanque(r) {
    var N = NC();
    if (!r) return N.invalido("metal-tanque", "Nenhum cálculo de tanque ainda: rode Calcular e memorial.");
    if (!r.ok) return N.invalido("metal-tanque", r.motivo || "O cálculo não fechou.");
    var B = N.novo("metal-tanque"), p = r.par || {};
    B.premissa("Tanque", (p.tipo || r.tipo) + " · D " + br(p.D, 2) + " m" + (p.H ? " · H " + br(p.H, 2) + " m" : "") + " · " + ((r.produto && r.produto.nome) || ""));
    if (r.aco && r.aco.id) B.premissa("Aço", r.aco.id + " (fy " + r.aco.fy + " MPa)");
    var houve = false;
    arr(r.verificacoes).forEach(function (v) { if (linha(B, "", v)) houve = true; });
    arr(r.pendencias).forEach(function (t) { pend(B, typeof t === "string" ? t : t.texto); });
    arr(r.naoVerificado).forEach(function (t) { pend(B, "Não verificado — " + (typeof t === "string" ? t : (t.tema || "") + " " + (t.motivo || t.texto || ""))); });
    arr(r.problemas).forEach(function (t) { pend(B, typeof t === "string" ? t : t.texto); });
    arr(r.avisos).forEach(function (t) { B.aviso(typeof t === "string" ? t : t.texto); });
    arr(r.decisoes).forEach(function (q) { if (q && q.tema) B.premissa(q.tema, q.decisao, q.motivo); });
    arr(r.normas).forEach(function (n) { B.norma(typeof n === "string" ? n : (n.id || n.titulo || "")); });
    if ((r.aprovado === false || r.okVerificacoes === false) && !houve) falhaSeca(B, "Conferência do motor", r.governante || r.situacaoTexto);
    return B.fechar({ tipo: "tanque" });
  }

  /* ---------------------------------------------------------------- 3D (mesmas cores de aproveitamento da vista de resultados) */
  function corRazao(z) { return z == null ? "#7d8894" : (z <= 0.7 ? "#1f9d55" : (z <= 0.9 ? "#d4b106" : (z <= 1 + 1e-9 ? "#e67e22" : "#d93025"))); }
  function etapaDe(papel) { return papel === "pilar" || papel === "tapamento" ? 0 : (papel === "viga" || papel === "escora" ? 1 : 2); }

  function cenaBarras(r) {
    var M = r.modelo && r.modelo.modelo; if (!M) return null;
    var nos = {}; arr(M.nos).forEach(function (n) { nos[n.id] = n; });
    var dono = {}; arr(r.modelo.membros).forEach(function (m) { arr(m.segs).forEach(function (s) { dono[s] = m; }); });
    var barrasCena = [], maxL = 0, xs = [1e9, -1e9], ys = [1e9, -1e9], zs = [1e9, -1e9];
    arr(M.nos).forEach(function (n) { xs = [Math.min(xs[0], n.x), Math.max(xs[1], n.x)]; ys = [Math.min(ys[0], n.y), Math.max(ys[1], n.y)]; zs = [Math.min(zs[0], n.z), Math.max(zs[1], n.z)]; });
    maxL = Math.max(xs[1] - xs[0], ys[1] - ys[0], zs[1] - zs[0], 1);
    var cx = (xs[0] + xs[1]) / 2, cz = (zs[0] + zs[1]) / 2;
    function P(n, d, k) { return [(n.x - cx + (d ? d[0] * k : 0)) * 100, (n.y + (d ? d[1] * k : 0)) * 100, (n.z - cz + (d ? d[2] * k : 0)) * 100]; }
    /* a combinação de serviço com o maior deslocamento: é a que se desenha deformada */
    var comb = null, dmax = 0, A = r.analise && r.analise.combinacoes;
    arr(r.combinacoes).forEach(function (c) {
      if (!/^ELS/.test(c.tipo) || !A || !A[c.id] || !A[c.id].desloc) return;
      chaves(A[c.id].desloc).forEach(function (no) { var u = A[c.id].desloc[no], d = Math.sqrt(u[0] * u[0] + u[1] * u[1] + u[2] * u[2]); if (d > dmax) { dmax = d; comb = c; } });
    });
    var fator = dmax > 0 ? Math.max(1, Math.round(maxL * 0.04 / dmax)) : 1, U = comb ? A[comb.id].desloc : null;
    var esc = Math.max(40, Math.min(220, maxL * 9));   /* espessura do traço (mm): visível tanto no mezanino quanto no galpão de 80 m */
    /* terças, travessas e contraventamento não são "membros": a cor vem da verificação do perfil deles (um para todos),
       senão apareceriam cinza, como se ninguém tivesse verificado — inclusive quando reprovam */
    function zBloco(x) { if (!x) return null; if (x.ok === false && !x.aConfirmar) return Math.max(1.01, x.razao || 0); return num(x.razao) != null ? x.razao : arr(x.verificacoes).reduce(function (s, v) { return Math.max(s == null ? 0 : s, v.razao || 0); }, null); }
    function zSecundaria(b) {
      if (b.papel === "contravento") return r.contravento && r.contravento.verificacao ? r.contravento.verificacao.razao : null;
      if (/^(ES|BE)\d/.test(b.id)) return zBloco(r.tercas);
      if (/^TR[LR]\d/.test(b.id)) return zBloco(r.travessas && r.travessas.lateral);
      if (/^TO\d/.test(b.id)) return zBloco(r.travessas && r.travessas.oitao);
      return null;
    }
    arr(M.barras).forEach(function (b) {
      var a = nos[b.i], c = nos[b.j]; if (!a || !c) return;
      var m = dono[b.id], v = m && r.membros && r.membros[m.id], z = v ? v.razao : (m ? null : zSecundaria(b));
      if (m && v && v.ok === false) z = Math.max(1.01, z || 0);
      var papel = m ? m.papel : b.papel, fino = !m || b.tracao || papel === "tirante" || papel === "contravento";
      barrasCena.push({ pontos: [P(a), P(c)], phi: fino ? esc * 0.45 : esc, grupo: "aco", cor: corRazao(z), etapa: fino ? 2 : etapaDe(papel) });
      if (U && U[b.i] && U[b.j]) barrasCena.push({ pontos: [P(a, U[b.i], fator), P(c, U[b.j], fator)], phi: esc * 0.3, grupo: "deformada", cor: "#2563c9", etapa: 0 });
    });
    var escTxt = Math.max(1, maxL / 9), rot = comb ? [{ x: 0, y: (ys[1] + maxL * 0.08) * 100, z: 0, texto: "Deslocamento máx. " + br(dmax * 1000, 1) + " mm (" + comb.id + ")", grupo: "deformada", escala: escTxt }] : [];
    /* ligação ou placa de base não tem barra para pintar de vermelho: o 3D diz por escrito o que não passou */
    var lig = r.ligacoes || {}, fora = [];
    arr(lig.lista).forEach(function (l) { if (l.ok === false) fora.push(lig[l.id] && lig[l.id].aConfirmar ? l.nome + " (a confirmar)" : l.nome); });
    fora.slice(0, 3).forEach(function (t, i) { rot.push({ x: 0, y: -(maxL * (0.06 + 0.05 * i)) * 100, z: (zs[1] - cz) * 100, texto: "Não aprovado: " + t, grupo: "aco", escala: escTxt * 1.2 }); });
    return { barras: barrasCena, solidos: [], etapas: 3, deformada: comb ? { comb: comb.id, fator: fator, dmaxMm: dmax * 1000 } : null, rotulos: rot };
  }
  /* tanque vertical: um anel do costado por cilindro, com a cor da verificação daquele anel */
  function cenaTanque(r) {
    var p = r.par || {}, aneis = r.costado && r.costado.aneis;
    /* só o vertical apoiado: no elevado a torre ficaria de fora e o desenho mentiria; o horizontal não tem anéis em altura */
    if (p.tipo !== "vertical" || !arr(aneis).length || !(p.D > 0)) return null;
    var razoes = [];
    arr(r.verificacoes).forEach(function (v) { var m = /^Costado — anel (\d+)/.exec(v.nome); if (m) razoes[+m[1] - 1] = v.ok === false ? 2 : v.razao; });
    var solidos = [], rot = [];
    aneis.forEach(function (an, i) {
      var y = an.z0, h = an.largura;
      solidos.push({ tipo: "cilindro", cx: 0, cz: 0, r: p.D * 50, y0: y * 100, y1: (y + h) * 100 - 1.5, cor: corRazao(razoes[i] == null ? null : razoes[i]), opacidade: 0.75, grupo: "concreto" });
      rot.push({ x: (p.D / 2 + 1) * 100, y: (y + h / 2) * 100, z: 0, texto: "Anel " + (i + 1) + ": " + br(an.t, 2) + " mm", escala: Math.max(1.8, Math.max(p.D, p.H || 0) / 3) });
    });
    return { solidos: solidos, barras: [], rotulos: rot };
  }
  function cena(tipo, r) { if (!r || !r.ok) return null; return tipo === "tanque" ? cenaTanque(r) : cenaBarras(r); }

  /* ---------------------------------------------------------------- memorial único */
  var TITULOS = { galpao: "Galpão de aço", livre: "Estrutura de aço desenhada", tanque: "Tanque metálico" };
  function memorial(tipo, r, res) {
    var q = [];
    if (r.peso) q.push(["Aço dos perfis", br(r.peso, 0) + " kg"]);
    if (r.pesoTotal && r.pesoTotal !== r.peso) q.push(["Peso total calculado", br(r.pesoTotal, 0) + " kg"]);
    chaves(r.grupos).forEach(function (g) { var x = r.grupos[g]; if (x && x.perfil) q.push(["Perfil — " + g.split("|")[0], x.perfil]); });
    if (tipo === "tanque" && r.pesosKN) chaves(r.pesosKN).forEach(function (k) { if (typeof r.pesosKN[k] === "number") q.push(["Peso — " + k, br(r.pesosKN[k], 1) + " kN"]); });
    return { titulo: TITULOS[tipo] || "Estrutura metálica", quantitativos: q, tituloQuantidades: "Perfis e quantitativos",
      fontes: ["O detalhe passo a passo de cada verificação está no memorial completo da ferramenta (mesmo cálculo)."] };
  }

  var MetalNativ = { deGalpao: deGalpao, deLivre: deLivre, deTanque: deTanque, cena: cena, memorial: memorial, corRazao: corRazao, TITULOS: TITULOS };
  global.MetalNativ = MetalNativ;
  if (typeof module !== "undefined" && module.exports) module.exports = MetalNativ;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
