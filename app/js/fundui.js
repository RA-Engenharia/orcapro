/* =====================================================================
 * fundui.js — ferramentas de FUNDAÇÃO e de ARMADURA na janela única (js/nativcalcui.js). Só fiação:
 * campos, ligação com o modelo BIM e com o cálculo do concreto, e a cena do 3D. A conta está nos motores puros.
 *   FundUI.SAPATA / BLOCO / CORRIDA / BALDRAME / TUBULAO / RADIER / RECALQUE / ESTACA / ARMADURAS (ferramentas)   FundUI.cenaSapata(res) / cenaBloco(res)   FundUI.registrar(reg)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function txtNum(v) { return v == null ? "" : String(Math.round(v * 100) / 100).replace(".", ","); }
  function fmt(v, n) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  var BIT = [["6.3", "6,3"], ["8", "8"], ["10", "10"], ["12.5", "12,5"], ["16", "16"], ["20", "20"], ["25", "25"]];
  var CTX = { pilarId: null, fundId: null, onde: null, baldrames: null, radier: null, par: null, parede: null };

  /* ------------------------------------------------------------ o modelo e o cálculo abertos */
  function estado() { var E = global.BimEdit, B = global.BIM; if (!B || !B.editarOps || !E) return null; try { return E.aplicar(B.editarOps()); } catch (e) { return null; } }
  function selecionado() {
    var B = global.BIM, s = B && B.selecao ? B.selecao() : null, u = s && s.uids && s.uids.length === 1 ? String(s.uids[0]) : "";
    return u.indexOf("edit:") === 0 ? u.slice(5) : "";
  }
  function liberada() { try { var D = global.BimDisciplinas; return !(D && typeof D.trancada === "function" && D.trancada("estrutura")); } catch (e) { return true; } }

  function usarSelecao() {
    var id = selecionado(), st = estado(), P = dep("FundPonte", "./fundponte.js");
    if (!st || !id) return { erro: "Selecione no 3D do BIM a fundação ou o pilar (uma peça só)." };
    var pils = P.pilaresDoModelo(st), fund = (st.fundacoes || []).filter(function (f) { return String(f.id) === id; })[0];
    var pil = pils.filter(function (p) { return p.id === id; })[0];
    if (!fund && !pil) return { erro: "A peça selecionada não é pilar nem fundação." };
    if (fund) pil = P.pilarSob(pils, num(fund.x, 0), num(fund.z, 0));
    CTX.fundId = fund ? fund.id : null; CTX.pilarId = pil ? pil.id : null;
    CTX.onde = fund ? { id: fund.id, x: num(fund.x, 0), z: num(fund.z, 0), giroGraus: fund.giro != null ? fund.giro : (pil ? -pil.rotY * 180 / Math.PI : 0) }
      : { x: pil.cx, z: pil.cz, giroGraus: -pil.rotY * 180 / Math.PI, base: pil.base };
    var v = {}, msg = [];
    if (pil) { v.ap = txtNum(pil.apCm); v.bp = txtNum(pil.bpCm); msg.push("pilar " + pil.marca + " (" + txtNum(pil.apCm) + " × " + txtNum(pil.bpCm) + " cm)"); }
    else msg.push("fundação sem pilar em cima: informe ap e bp");
    if (fund) {
      if (fund.fck) v.fck = String(fund.fck);
      /* bloco do modelo: aproveita a estaca que já está desenhada */
      if (fund.tipoFundacao === "bloco") { if (fund.diametro) v.dEstaca = txtNum(fund.diametro * 100); if (fund.comprimentoEstaca) v.Lest = txtNum(fund.comprimentoEstaca); }
      msg.push("fundação do modelo (as dimensões vazias serão calculadas)");
    }
    return { valores: v, msg: "Usando " + msg.join(" e ") + "." };
  }
  function puxarCargas() {
    var U = global.ConcUI, r = U && U.ultimoCalculo ? U.ultimoCalculo() : null, an = r && r.motor ? r.motor.an : null, P = dep("FundPonte", "./fundponte.js");
    if (!CTX.pilarId) return { erro: "Primeiro selecione o pilar (ou a fundação sob ele) e clique em \"Usar a peça selecionada\"." };
    var c = P.cargasDoCalculo(an, CTX.pilarId, global.AcoAnalise);
    if (!c.ok) return { erro: c.motivo };
    var v = {}; ["N", "MA", "MB", "HA", "HB", "MgA", "MgB"].forEach(function (k) { v[k] = c[k] != null && Math.abs(c[k]) >= 0.005 ? txtNum(c[k]) : ""; });
    return { valores: v, msg: c.avisos.join(" ") };
  }

  /* ------------------------------------------------------------ cena 3D da sapata (cm) */
  function barrasDe(posicoes, grupoDe) {
    var out = [];
    posicoes.forEach(function (p) {
      var cs = p.barras || p.copias.map(function (c) { return p.pontos.map(function (v) { return [v[0] + c[0], v[1] + c[1], v[2] + c[2]]; }); });
      cs.forEach(function (b) { out.push({ pontos: b, phi: p.phi, grupo: grupoDe ? grupoDe(p) : "" }); });
    });
    return out;
  }
  function cenaSapata(res) {
    var d = res.dims, na = dep("NativArmadura", "./nativarmadura.js"), c = res.detalhe.concreto;
    var solidos = [{ tipo: "prisma", base: na.ret(d.A + 10, d.B + 10), y0: -d.lastro, y1: 0, grupo: "lastro" },
      { tipo: "prisma", base: c[0].base, y0: c[0].y0, y1: c[0].y1, grupo: "concreto" },
      { tipo: "prisma", base: c[1].base, topo: c[1].topo, y0: c[1].y0, y1: c[1].y1, grupo: "concreto" },
      { tipo: "prisma", base: c[2].base, y0: c[2].y0, y1: c[2].y1, grupo: "pilar" }];
    var pr = res.solo.pressao, topoPilar = c[2].y1;
    var cargas = [{ x: 0, y: topoPilar, z: 0, texto: "N = " + fmt(res.entradaN, 0) + " kN" }];
    return { solidos: solidos, barras: barrasDe(res.detalhe.posicoes, function (p) { return p.id === "N3" || p.id === "N4" ? "pilar" : "base"; }),
      solo: { x: d.A / 2 + 60, z: d.B / 2 + 60, y: d.h + 30, prof: d.lastro + 45 },
      pressao: pr && pr.ok ? { p: { A: pr.A, B: pr.B, a: pr.a, b: pr.b, c: pr.c }, sigmaRef: res.solo.sigmaAdm, y: -d.lastro } : null,
      cargas: cargas, alvoY: d.h / 2, alturaPeca: d.h };
  }

  function tabelaPos(T) {
    if (!T) return "";
    return '<table class="nc-tab"><thead><tr><th>Posição</th><th>Ø (mm)</th><th>Qtd.</th><th>Comp. (cm)</th><th>kg</th></tr></thead><tbody>' +
      T.linhas.map(function (l) { return "<tr><td>" + esc(l.id + " — " + l.nome) + "<small>" + esc(l.aco) + "</small></td><td>" + fmt(l.phi, 1) + "</td><td>" + l.qtd + "</td><td>" + fmt(l.comprimentoCm, 0) + "</td><td>" + fmt(l.kg, 1) + "</td></tr>"; }).join("") +
      '<tr><td colspan="4"><b>Total sem perdas</b></td><td><b>' + fmt(T.totalKg, 1) + "</b></td></tr></tbody></table>";
  }
  function destaques(lista) { return '<div class="nc-destaques">' + lista.map(function (x) { return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>"; }
  function barrasTxt(a) { return a.n + " Ø" + fmt(a.phi, a.phi % 1 ? 1 : 0) + " c/" + fmt(a.s, 1); }

  /* leva a peça calculada ao modelo (um lote: Ctrl+Z desfaz), no lugar do pilar ou da fundação escolhida */
  function levar(opDe, r, vals, nome) {
    var B = global.BIM;
    if (!liberada()) return { ok: false, msg: "A disciplina Estrutura não está liberada nesta licença." };
    if (!B || !B.editarLote) return { ok: false, msg: "Abra o 3D do BIM para levar a peça ao modelo." };
    if (!CTX.onde) return { ok: false, msg: "Selecione o pilar ou a fundação no 3D e clique em \"Usar a peça selecionada\" (aba Dados) antes." };
    var o = {}; for (var k in CTX.onde) o[k] = CTX.onde[k]; o.fck = num(vals && vals.fck, 25);
    var op = opDe(r, o);
    if (!op) return { ok: false, msg: "A peça calculada passa dos limites do modelo." };
    var feito = !!B.editarLote({ op: "lote", id: "nativ-fund-" + Date.now(), origem: "nativ-fundacoes", pedido: nome, ops: [op] });
    if (feito) { CTX.onde.id = op.id; CTX.fundId = op.id; }
    return { ok: feito, msg: feito ? nome + " no modelo (um Ctrl+Z desfaz)." : "O editor 3D recusou a peça." };
  }

  /* ------------------------------------------------------------ SAPATA ISOLADA */
  var SAPATA = {
    id: "sapata", titulo: "Sapata isolada",
    dados: [
      { k: "ap", rotulo: "Pilar: lado ap (direção A)", un: "cm", tipo: "num", grupo: "Pilar" }, { k: "bp", rotulo: "Pilar: lado bp (direção B)", un: "cm", tipo: "num", grupo: "Pilar" },
      { k: "phiPilar", rotulo: "Bitola do pilar", un: "mm", tipo: "sel", opcoes: BIT.slice(2), padrao: "12.5", grupo: "Pilar" }, { k: "nPilar", rotulo: "Nº de barras do pilar", tipo: "num", grupo: "Pilar", ajuda: "para desenhar as esperas" },
      { k: "gancho", rotulo: "Barras do pilar com gancho", tipo: "check", padrao: true, grupo: "Pilar" },
      { k: "sigma", rotulo: "Tensão admissível do solo σadm", un: "kPa", tipo: "num", grupo: "Solo", ajuda: "do laudo de sondagem (100 kPa = 1,0 kgf/cm²)" },
      { k: "phiSolo", rotulo: "Ângulo de atrito do solo", un: "°", tipo: "num", grupo: "Solo", ajuda: "só para deslizamento" }, { k: "coesao", rotulo: "Coesão do solo", un: "kPa", tipo: "num", grupo: "Solo" },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
      { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "4,5", grupo: "Materiais" }, { k: "phiSapata", rotulo: "Bitola mínima da sapata", un: "mm", tipo: "sel", opcoes: BIT.slice(1, 6), padrao: "10", grupo: "Materiais" },
      { k: "A", rotulo: "Lado A", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)" }, { k: "B", rotulo: "Lado B", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)" },
      { k: "h", rotulo: "Altura h", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)" }, { k: "h0", rotulo: "Borda h0", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)" },
      { k: "metodo", rotulo: "Flexão pelo", tipo: "sel", opcoes: [["ceb70", "CEB-70"], ["bielas", "Método das bielas"]], padrao: "ceb70", grupo: "Cálculo" },
      { k: "tipo", rotulo: "Sapata", tipo: "sel", opcoes: [["auto", "Rígida (automática)"], ["flexivel", "Flexível"]], padrao: "auto", grupo: "Cálculo" },
      { k: "kmaj", rotulo: "Kmaj (peso próprio + solo)", tipo: "num", grupo: "Cálculo", ajuda: "vazio = 1,10 (rígida) ou 1,05" },
      { k: "recalque", rotulo: "Recalque já conferido com o laudo", tipo: "check", grupo: "Cálculo" }
    ],
    cargas: [
      { k: "N", rotulo: "Carga vertical característica N", un: "kN", tipo: "num" },
      { k: "MA", rotulo: "Momento na direção A", un: "kN·m", tipo: "num", ajuda: "desloca a resultante para +A (negativo: −A)" }, { k: "MB", rotulo: "Momento na direção B", un: "kN·m", tipo: "num" },
      { k: "HA", rotulo: "Força horizontal em A", un: "kN", tipo: "num", ajuda: "no topo da sapata" }, { k: "HB", rotulo: "Força horizontal em B", un: "kN", tipo: "num" },
      { k: "MgA", rotulo: "Momento só das permanentes em A", un: "kN·m", tipo: "num" }, { k: "MgB", rotulo: "Momento só das permanentes em B", un: "kN·m", tipo: "num" }
    ],
    acoesDados: [{ rotulo: "Usar a peça selecionada no 3D", fn: usarSelecao }],
    acoesCargas: [{ rotulo: "Puxar do cálculo da estrutura", fn: puxarCargas }],
    entrada: function (v) {
      var cg = { N: num(v.N, 0), MA: num(v.MA, 0), MB: num(v.MB, 0), HA: num(v.HA, 0), HB: num(v.HB, 0) };
      if (v.MgA !== "" && v.MgA != null) cg.MgA = num(v.MgA, 0);
      if (v.MgB !== "" && v.MgB != null) cg.MgB = num(v.MgB, 0);
      var solo = { sigmaAdm: num(v.sigma, 0), c: num(v.coesao, 0) }; if (num(v.phiSolo, NaN) === num(v.phiSolo, NaN)) solo.phi = num(v.phiSolo);
      return { pilar: { ap: num(v.ap, 0), bp: num(v.bp, 0), phi: num(v.phiPilar, 12.5), gancho: !!v.gancho, n: num(v.nPilar, 0) }, cargas: cg, solo: solo,
        mat: { fck: num(v.fck, 25), cob: num(v.cob, 4.5), phiSapata: num(v.phiSapata, 10) }, geo: { A: num(v.A, 0), B: num(v.B, 0), h: num(v.h, 0), h0: num(v.h0, 0) },
        opc: { metodo: v.metodo || "ceb70", tipo: v.tipo === "flexivel" ? "flexivel" : "auto", kmaj: v.kmaj === "" || v.kmaj == null ? null : num(v.kmaj, null), recalqueConferido: !!v.recalque } };
    },
    calcular: function (e) { var S = dep("FundSapata", "./fundsapata.js"), r = S.calcular(e); if (r.ok) r.entradaN = e.cargas.N; return r; },
    resumo: function (r) {
      var d = r.dims, q = r.quantitativos;
      return destaques([["Base A × B", d.A + " × " + d.B + " cm"], ["Altura h / borda h0", d.h + " / " + d.h0 + " cm"], ["Tipo", r.rigida ? "rígida" : "flexível"], ["Armadura paralela a A", barrasTxt(r.armadura.A)], ["Armadura paralela a B", barrasTxt(r.armadura.B)],
        [r.solo.excentrica ? "Tensão máxima no solo" : "Tensão no solo", fmt(r.solo.excentrica && r.solo.pressao.ok ? r.solo.pressao.max : r.solo.sigmaMed, 0) + " kPa"], ["Concreto", fmt(q.concretoM3, 2) + " m³"], ["Aço", fmt(q.acoKg, 1) + " kg"], ["Taxa de aço", fmt(q.taxaKgM3, 0) + " kg/m³"]]);
    },
    detalhe: function (r) { return tabelaPos(r.detalhe.tabela); },
    figuras: function (r) { var F = dep("FundSapataDesenho", "./fundsapatadesenho.js"); return [{ titulo: "Planta", svg: F.planta(r) }, { titulo: "Corte com a armadura", svg: F.corte(r) }, { titulo: "Pressão no solo", svg: F.pressao(r) }]; },
    cena: cenaSapata,
    legenda3d: function (r) { return '<div class="nc-legenda">Pressão no solo (abaixo da base): 0 <i></i> ' + fmt(r.solo.sigmaAdm, 0) + " kPa (σadm)</div><p class=\"nc-vazio\">Armadura no diâmetro real; solo em corte só para situar (a cota de assentamento é do projeto).</p>"; },
    memorial: function (r) {
      var D = dep("FundDados", "./funddados.js"), d = r.dims, f = r.flexao, q = r.quantitativos;
      var tabF = '<table class="t"><thead><tr><th>Direção</th><th class="n">Balanço c (cm)</th><th class="n">Md (kN·cm) ou T (kN)</th><th class="n">d (cm)</th><th class="n">As (cm²)</th><th>Adotado</th></tr></thead><tbody>' +
        ["A", "B"].map(function (k) { var x = f[k], a = r.armadura[k]; return "<tr><td>paralela a " + k + '</td><td class="n">' + fmt(x.c, 1) + '</td><td class="n">' + fmt(x.Md != null ? x.Md : x.T, 0) + '</td><td class="n">' + fmt(x.d, 1) + '</td><td class="n">' + fmt(x.As, 2) + "</td><td>" + barrasTxt(a) + " (" + fmt(a.As, 2) + " cm²)</td></tr>"; }).join("") + "</tbody></table>";
      var p = r.puncao;
      return { titulo: "Sapata isolada", tabela: r.detalhe.tabela,
        secoes: [{ titulo: "Geometria", html: '<table class="t ficha"><tbody>' + [["Base A × B", d.A + " × " + d.B + " cm"], ["Altura h / borda h0 / útil d", d.h + " / " + d.h0 + " / " + fmt(d.d, 1) + " cm"], ["Pilar ap × bp", d.ap + " × " + d.bp + " cm"], ["Balanços cA / cB", fmt(d.cA, 1) + " / " + fmt(d.cB, 1) + " cm"], ["Classificação", r.rigida ? "rígida" : "flexível"]].map(function (x) { return "<tr><td>" + x[0] + "</td><td>" + x[1] + "</td></tr>"; }).join("") + "</tbody></table>" },
          { titulo: "Flexão (" + (r.metodo === "bielas" ? "método das bielas" : "CEB-70") + ")", html: tabF },
          { titulo: "Punção e diagonal comprimida", html: "<p>Contorno C: u0 = " + fmt(p.u0, 0) + " cm; FSd = " + fmt(p.FSd, 0) + " kN; τSd = " + fmt(p.tau, 2) + " MPa; τRd2 = " + fmt(p.tauRd2, 2) + " MPa.</p>" + (p.cLinha ? "<p>Contorno C' a " + fmt(p.cLinha.a, 0) + " cm: τSd = " + fmt(p.cLinha.tau, 3) + " MPa; τRd1 = " + fmt(p.cLinha.tauRd1, 3) + " MPa (altura útil no próprio contorno: " + fmt(p.cLinha.d, 1) + " cm).</p>" : "") }],
        figuras: SAPATA.figuras(r),
        quantitativos: [["Concreto", fmt(q.concretoM3, 3) + " m³"], ["Lastro de concreto magro", fmt(q.lastroM3, 3) + " m³"], ["Fôrma (bordas)", fmt(q.formaM2, 2) + " m²"], ["Aço (sem perdas)", fmt(q.acoKg, 1) + " kg"], ["Taxa de aço", fmt(q.taxaKgM3, 1) + " kg/m³"]],
        fontes: D ? Object.keys(D.fontes).map(function (k) { return D.fontes[k]; }) : [] };
    },
    aplicar: function (r, vals) { return levar(dep("FundPonte", "./fundponte.js").opSapata, r, vals, "Sapata " + r.dims.A + " × " + r.dims.B + " × " + r.dims.h + " cm"); }
  };

  /* ------------------------------------------------------------ SAPATA CORRIDA, DE DIVISA (viga de equilíbrio) E ASSOCIADA */
  function FC() { return dep("FundCorrida", "./fundcorrida.js"); }
  function ehCorrida(v) { return !v.tipo || v.tipo === "corrida"; }
  function ehDivisa(v) { return v.tipo === "divisa"; }
  function ehAssoc(v) { return v.tipo === "associada"; }
  function doisPilares(v) { return !ehCorrida(v); }
  function ehTrap(v) { return ehAssoc(v) && v.formaA === "trapezoidal"; }
  function ehRet(v) { return ehAssoc(v) && !ehTrap(v); }
  function ehVR(v) { return ehAssoc(v) && !!v.vr; }
  function uidsSel() {
    var B = global.BIM, s = B && B.selecao ? B.selecao() : null;
    return ((s && s.uids) || []).map(String).filter(function (u) { return u.indexOf("edit:") === 0; }).map(function (u) { return u.slice(5); });
  }
  function valoresPar(tipo, par) {
    var v = { z: txtNum(par.z) }, a = par.p1, b = par.p2;
    if (tipo === "divisa") { v.ap1 = txtNum(a.transversal); v.bp1 = txtNum(a.aoLongo); v.ap2 = txtNum(b.aoLongo); v.bp2 = txtNum(b.transversal); }
    else { v.a1 = txtNum(a.aoLongo); v.b1 = txtNum(a.transversal); v.a2 = txtNum(b.aoLongo); v.b2 = txtNum(b.transversal); }
    return v;
  }
  /* uma parede → corrida; dois pilares (ou as fundações deles) → divisa ou associada */
  function usarCorrida(vals) {
    var st = estado(), ids = uidsSel(), P = dep("FundPonte", "./fundponte.js");
    if (!st || !ids.length) return { erro: "Selecione no 3D uma parede (sapata corrida) ou dois pilares (divisa e associada)." };
    var w = ids.length === 1 ? P.paredeDoModelo(st, ids[0]) : null;
    if (w) { CTX.parede = w; CTX.par = null; return { valores: { tipo: "corrida", ap: txtNum(w.t), Lp: txtNum(w.L) }, msg: "Usando a parede de " + txtNum(w.L) + " m, " + txtNum(w.t) + " cm." }; }
    var r = P.doisPilaresDoModelo(st, ids); if (!r.ok) return { erro: r.motivo };
    CTX.par = r; CTX.parede = null;
    var tipo = vals && vals.tipo === "associada" ? "associada" : "divisa", v = valoresPar(tipo, r); v.tipo = tipo;
    return { valores: v, msg: "P1 = " + r.p1.marca + (tipo === "divisa" ? " (na divisa)" : "") + ", P2 = " + r.p2.marca + ". Se for o contrário, use Inverter P1 e P2. " + r.avisos.join(" ") };
  }
  function inverterPar(vals) {
    var r = CTX.par; if (!r) return { erro: "Primeiro use a seleção do 3D com dois pilares." };
    CTX.par = { ok: true, p1: r.p2, p2: r.p1, d: [-r.d[0], -r.d[1]], z: r.z, avisos: r.avisos };
    var v = valoresPar(vals && vals.tipo === "associada" ? "associada" : "divisa", CTX.par), k;
    /* as cargas acompanham o pilar; o sinal longitudinal troca porque a direção P1→P2 inverteu */
    function neg(x) { return x === "" || x == null ? "" : txtNum(-num(x, 0)); }
    if (vals) { v.N1 = vals.N2 || ""; v.N2 = vals.N1 || ""; ["M", "H"].forEach(function (k2) { v[k2 + "1"] = neg(vals[k2 + "2"]); v[k2 + "2"] = neg(vals[k2 + "1"]); v[k2 + "t1"] = neg(vals[k2 + "t2"]); v[k2 + "t2"] = neg(vals[k2 + "t1"]); }); }
    return { valores: v, msg: "Agora P1 = " + CTX.par.p1.marca + " e P2 = " + CTX.par.p2.marca + "." };
  }
  function cargasCorrida(vals) {
    var P = dep("FundPonte", "./fundponte.js");
    if (!vals || ehCorrida(vals)) {
      var U = global.AlvEstruturalUI, x = U && U._x;
      if (!CTX.parede) return { erro: "Primeiro selecione a parede no 3D e clique em \"Usar a seleção do 3D\" (aba Dados)." };
      if (x && U._conferir) U._conferir();
      if (!x || !x.r || x.velho) return { erro: "Rode antes o cálculo da Alvenaria estrutural (com o desenho atual), ou digite a carga por metro." };
      var c = P.cargaDaParede(x.r, CTX.parede.id); if (!c.ok) return { erro: c.motivo };
      return { valores: { Nm: txtNum(c.N), Mp: c.Mp > 0.005 ? txtNum(c.Mp) : "", Lp: txtNum(c.L) }, msg: "Carga na base do cálculo da alvenaria" + (c.trechos > 1 ? " (o trecho mais carregado de " + c.trechos + ")" : "") + ". Peso de parede não estrutural não sai deste cálculo." };
    }
    if (!CTX.par) return { erro: "Primeiro selecione os dois pilares no 3D e clique em \"Usar a seleção do 3D\" (aba Dados)." };
    var U2 = global.ConcUI, r = U2 && U2.ultimoCalculo ? U2.ultimoCalculo() : null;
    var q = P.cargasDoisPilares(r && r.motor ? r.motor.an : null, CTX.par, global.AcoAnalise); if (!q.ok) return { erro: q.motivo };
    var v = {}; ["N1", "N2", "M1", "M2", "Mt1", "Mt2", "H1", "H2", "Ht1", "Ht2"].forEach(function (k) { v[k] = Math.abs(q[k] || 0) >= 0.005 ? txtNum(q[k]) : ""; });
    return { valores: v, msg: q.avisos.join(" ") };
  }
  /* ⚠ a peça do modelo não guarda a carga: a tela não sabe se ela reprova, só que a forma dela permite o erro. Diz isso e o
     que fazer; levar de novo ao modelo carimba a peça e tira o aviso */
  function avisoAssociadas() {
    var st = estado(), l = st ? dep("FundPonte", "./fundponte.js").associadasARever(st) : [];
    if (!l.length) return "";
    return "<b>" + (l.length === 1 ? "Recalcule esta sapata associada:" : "Recalcule estas " + l.length + " sapatas associadas:") + "</b> " +
      l.map(function (s) { return "pilares " + esc(s.p1) + " e " + esc(s.p2) + " (" + s.A + " × " + s.B + " × " + s.h + " cm)"; }).join("; ") +
      ". O cálculo antigo podia aprovar por engano a punção (o pilar furar a sapata) em sapata de altura baixa. Selecione os dois pilares no 3D, use a seleção, informe as cargas, calcule e leve de novo ao modelo: o aviso sai.";
  }
  function aplicarCorrida(r, vals) {
    var B = global.BIM, st = estado(), P = dep("FundPonte", "./fundponte.js"), fck = num(vals && vals.fck, 25);
    if (!liberada()) return { ok: false, msg: "A disciplina Estrutura não está liberada nesta licença." };
    if (!B || !B.editarLote || !st || !(r.tipo === "corrida" ? CTX.parede : CTX.par)) return { ok: false, msg: "Selecione " + (r.tipo === "corrida" ? "a parede" : "os dois pilares") + " no 3D e clique em \"Usar a seleção do 3D\" (aba Dados) antes." };
    var o = r.tipo === "corrida" ? P.opsCorrida(r, CTX.parede, fck) : (r.tipo === "divisa" ? P.opsDivisa(st, r, CTX.par, fck) : P.opsAssociada(st, r, CTX.par, fck));
    if (!o.ok) return { ok: false, msg: o.motivo };
    var feito = !!B.editarLote({ op: "lote", id: "nativ-fund-" + Date.now(), origem: "nativ-fundacoes", pedido: TITULO_CORRIDA[r.tipo], ops: o.ops });
    return { ok: feito, msg: feito ? TITULO_CORRIDA[r.tipo] + " no modelo (um Ctrl+Z desfaz)." : "O editor 3D recusou a peça." };
  }

  function cenaCorrida(res) {
    var d = res.dims, na = dep("NativArmadura", "./nativarmadura.js"), solidos = [], cargas = [], barras = barrasDe(res.detalhe.posicoes, function (p) { return /^P2-|pilar/i.test(p.id + " " + p.nome) ? "pilar" : "base"; });
    res.detalhe.concreto.forEach(function (c) { var o = {}, k; for (k in c) o[k] = c[k]; o.grupo = c.esboco ? "pilar" : "concreto"; solidos.push(o); });
    var xs = [], zs = []; solidos.forEach(function (c) { c.base.forEach(function (v) { xs.push(v[0]); zs.push(v[1]); }); });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), mid = (x0 + x1) / 2, hz = Math.max.apply(null, zs.map(Math.abs)), hx = (x1 - x0) / 2, topo = d.hv > d.h ? d.hv : d.h;
    var lastros = solidos.filter(function (c) { return c.grupo === "concreto" && c.y0 === 0; }).map(function (c) { return { tipo: "prisma", base: c.base.map(function (v) { return [v[0], v[1]]; }), y0: -5, y1: 0, grupo: "lastro" }; });
    solidos = lastros.concat(solidos);
    solidos.forEach(function (c) { c.base = c.base.map(function (v) { return [v[0] - mid, v[1]]; }); if (c.topo) c.topo = c.topo.map(function (v) { return [v[0] - mid, v[1]]; }); });
    barras.forEach(function (b) { b.pontos = b.pontos.map(function (v) { return [v[0] - mid, v[1], v[2]]; }); });
    var pressao = null;
    if (res.tipo === "corrida") { cargas.push({ x: 0, y: d.h + 60, z: 0, texto: "N = " + fmt(res.entradaN, 0) + " kN/m" }); pressao = { p: { A: d.A / 100, B: res.detalhe.comprimento / 100, a: res.esforcos.sMed, b: res.esforcos.sMed * 12 * (res.esforcos.e / 100) / Math.pow(d.A / 100, 2), c: 0 }, sigmaRef: res.sadm, y: -5 }; }
    else {
      var px = res.tipo === "divisa" ? [0, d.z] : [-d.A / 2 + d.x1, -d.A / 2 + d.x2], alt = d.h + 50;
      cargas.push({ x: px[0] - mid, y: alt + topo - d.h, z: 0, texto: "N1 = " + fmt(res.entradaN1, 0) + " kN" }, { x: px[1] - mid, y: alt + topo - d.h, z: 0, texto: "N2 = " + fmt(res.entradaN2, 0) + " kN" });
      if (res.tipo === "associada") {
        /* a pressão do cálculo é linear ao longo de x (kN/cm² sem o peso próprio): aqui em kPa, com o Kmaj */
        var es = res.esforcos, k = res.entradaKmaj * 1e4, meio = (es.pa + es.pk * d.A / 2) * k, incl = es.pk * k * 100;
        pressao = { p: { A: d.A / 100, B: d.B / 100, a: meio, b: incl, c: meio * 12 * ((d.eB || 0) / 100) / Math.pow(d.B / 100, 2) }, sigmaRef: res.sadm, y: -5 };
        if (res.forma === "trapezoidal") { pressao.p.B1 = d.B1 / 100; pressao.p.B2 = d.B2 / 100; }
      }
    }
    return { solidos: solidos, barras: barras, solo: { x: hx + 60, z: hz + 60, y: topo + 30, prof: 50 }, pressao: pressao, cargas: cargas, alvoY: topo / 2, alturaPeca: topo };
  }
  function linhasHtml(l) { return '<table class="t ficha"><tbody>' + l.map(function (x) { return "<tr><td>" + esc(x[0]) + "</td><td>" + esc(x[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
  function geoCorrida(r) {
    var d = r.dims;
    if (r.tipo === "corrida") return [["Largura A", fmt(d.A, 0) + " cm"], ["Altura h / borda h0 / útil d", fmt(d.h, 0) + " / " + fmt(d.h0, 0) + " / " + fmt(d.d, 1) + " cm"], ["Comportamento", r.rigida ? "rígida" : "flexível"], ["Armadura principal", "Ø" + fmt(r.barras.phi, 1) + " c/" + r.barras.s + " (" + fmt(r.As, 2) + " cm²/m)"], ["Distribuição", "Ø" + fmt(r.dist.phi, 1) + " c/" + r.dist.s], [r.esforcos.e > 0 ? "Tensão máxima no solo" : "Tensão no solo", fmt(r.esforcos.sMax, 0) + " kPa"]];
    if (r.tipo === "divisa") {
      var s2 = r.sapata2 && r.sapata2.ok ? r.sapata2.dims : null, v = r.viga;
      return [["Sapata de divisa P1 (A1 × B1 × h)", fmt(d.A1, 0) + " × " + fmt(d.B1, 0) + " × " + fmt(d.h, 0) + " cm"], ["Sapata P2", s2 ? s2.A + " × " + s2.B + " × " + s2.h + " cm" : "-"], ["Viga de equilíbrio", fmt(d.bw, 0) + " × " + fmt(d.h, 0) + " cm"], ["Reação R1 / alívio ΔN", fmt(r.R1, 1) + " / " + fmt(r.dN, 1) + " kN"],
        ["Viga: superior", v.top.n + " Ø" + fmt(v.top.phi, 1) + " (" + fmt(v.AsTop, 2) + " cm²)"], ["Viga: inferior", v.inf.n + " Ø" + fmt(v.inf.phi, 1)], ["Estribos (sapata)", v.est1 ? v.est1.ramos + " ramos Ø" + fmt(v.est1.phi, 1) + " c/" + fmt(v.est1.s, 1) : "-"], ["Sapata P1: armadura", barrasTxt(r.sapata1.barras)]];
    }
    var basePl = r.forma === "trapezoidal" ? ["Trapézio A · B1 / B2", fmt(d.A, 0) + " · " + fmt(d.B1, 0) + " / " + fmt(d.B2, 0) + " cm"] : ["Base A × B", fmt(d.A, 0) + " × " + fmt(d.B, 0) + " cm"];
    if (r.comVR) return [basePl, ["Altura da sapata", fmt(d.h, 0) + " cm"], ["Viga de rigidez", fmt(d.bw, 0) + " × " + fmt(d.hv, 0) + " cm"], ["Viga: superior", r.viga.top.n + " Ø" + fmt(r.viga.top.phi, 1) + " (" + fmt(r.viga.AsTop, 2) + " cm²)"], ["Viga: inferior", r.viga.inf.n + " Ø" + fmt(r.viga.inf.phi, 1) + " (" + fmt(r.viga.AsInf, 2) + " cm²)"], ["Viga: estribos", r.estribo ? r.estribo.ramos + " ramos Ø" + fmt(r.estribo.phi, 1) + " c/" + fmt(r.estribo.s, 1) : "-"], ["Sapata: transversal", "Ø" + fmt(r.viga.transv.phi, 1) + " c/" + r.viga.transv.s], ["M− / M+", fmt(r.esforcos.Mneg / 100, 0) + " / " + fmt(r.esforcos.Mpos / 100, 0) + " kN·m"]];
    return [basePl, ["Altura h", fmt(d.h, 0) + " cm (" + (r.rigida ? "rígida" : "flexível") + ")"], ["Longitudinal superior", barrasTxt(r.barTop)], ["Longitudinal inferior", barrasTxt(r.barInf)],
      ["Transversal sob P1 / P2", "Ø" + fmt(r.faixas[0].barras.phi, 1) + " c/" + r.faixas[0].barras.s + " / Ø" + fmt(r.faixas[1].barras.phi, 1) + " c/" + r.faixas[1].barras.s], ["Estribos", r.estribo ? r.estribo.ramos + " ramos Ø" + fmt(r.estribo.phi, 1) + " c/" + fmt(r.estribo.s, 1) : "dispensados (laje)"], ["M− / M+", fmt(r.esforcos.Mneg / 100, 0) + " / " + fmt(r.esforcos.Mpos / 100, 0) + " kN·m"]];
  }
  var TITULO_CORRIDA = { corrida: "Sapata corrida", divisa: "Sapata de divisa com viga de equilíbrio", associada: "Sapata associada" };
  var CORRIDA = {
    id: "corrida", titulo: "Sapata corrida, de divisa e associada",
    dados: [
      { k: "tipo", rotulo: "Tipo", tipo: "sel", grupo: "Tipo", padrao: "corrida", opcoes: [["corrida", "Corrida (sob parede)"], ["divisa", "De divisa com viga de equilíbrio"], ["associada", "Associada (dois pilares)"]] },
      { k: "ap", rotulo: "Espessura da parede", un: "cm", tipo: "num", grupo: "Parede", se: ehCorrida }, { k: "phiParede", rotulo: "Barras verticais da parede", un: "mm", tipo: "sel", opcoes: [["", "não informar"]].concat(BIT), grupo: "Parede", se: ehCorrida, ajuda: "para conferir a ancoragem" },
      { k: "ap1", rotulo: "P1: lado paralelo à divisa", un: "cm", tipo: "num", grupo: "Pilar P1 (divisa)", se: ehDivisa }, { k: "bp1", rotulo: "P1: lado perpendicular à divisa", un: "cm", tipo: "num", grupo: "Pilar P1 (divisa)", se: ehDivisa },
      { k: "ap2", rotulo: "P2: lado ap", un: "cm", tipo: "num", grupo: "Pilar P2 (interno)", se: ehDivisa }, { k: "bp2", rotulo: "P2: lado bp", un: "cm", tipo: "num", grupo: "Pilar P2 (interno)", se: ehDivisa },
      { k: "a1", rotulo: "P1: lado na direção dos pilares", un: "cm", tipo: "num", grupo: "Pilar P1", se: ehAssoc }, { k: "b1", rotulo: "P1: lado transversal", un: "cm", tipo: "num", grupo: "Pilar P1", se: ehAssoc },
      { k: "a2", rotulo: "P2: lado na direção dos pilares", un: "cm", tipo: "num", grupo: "Pilar P2", se: ehAssoc }, { k: "b2", rotulo: "P2: lado transversal", un: "cm", tipo: "num", grupo: "Pilar P2", se: ehAssoc },
      { k: "formaA", rotulo: "Planta", tipo: "sel", opcoes: [["retangular", "Retangular"], ["trapezoidal", "Trapezoidal (um pilar bem mais carregado)"]], padrao: "retangular", grupo: "Forma da associada", se: ehAssoc },
      { k: "vr", rotulo: "Com viga de rigidez", tipo: "check", grupo: "Forma da associada", se: ehAssoc },
      { k: "z", rotulo: "Distância entre os eixos P1–P2", un: "cm", tipo: "num", grupo: "Posição", se: doisPilares },
      { k: "folgaD", rotulo: "Folga da face do P1 à divisa", un: "cm", tipo: "num", padrao: "2,5", grupo: "Posição", se: ehDivisa },
      { k: "folgaA", rotulo: "Folga da face do P1 à divisa", un: "cm", tipo: "num", grupo: "Posição", se: ehAssoc, ajuda: "vazio = P1 não é de divisa" },
      { k: "sobra1", rotulo: "Sobra além da face do P1", un: "cm", tipo: "num", grupo: "Posição", se: ehTrap, ajuda: "sem divisa; vazio = 40" },
      { k: "sobra2", rotulo: "Sobra além da face do P2", un: "cm", tipo: "num", grupo: "Posição", se: ehTrap, ajuda: "vazio = calcular" },
      { k: "sigma", rotulo: "Tensão admissível do solo σadm", un: "kPa", tipo: "num", grupo: "Solo", ajuda: "do laudo de sondagem (100 kPa = 1,0 kgf/cm²)" },
      { k: "qSobre", rotulo: "Peso de solo e piso sobre a sapata", un: "kPa", tipo: "num", grupo: "Solo", se: ehAssoc, ajuda: "vazio = usa Kmaj 1,10" },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
      { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", grupo: "Materiais", ajuda: "vazio = 4,5 (corrida) ou 4,0" },
      { k: "cA", rotulo: "Largura A", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehCorrida }, { k: "ch", rotulo: "Altura h", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehCorrida },
      { k: "comport", rotulo: "Sapata", tipo: "sel", opcoes: [["auto", "Rígida (automática)"], ["flexivel", "Flexível"]], padrao: "auto", grupo: "Dimensões (vazio = calcular)", se: ehCorrida },
      { k: "B1", rotulo: "B1 da sapata de divisa", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehDivisa }, { k: "bw", rotulo: "Largura da viga", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehDivisa },
      { k: "dh", rotulo: "Altura (sapata e viga)", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehDivisa },
      { k: "aA", rotulo: "Comprimento A", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehAssoc }, { k: "aB", rotulo: "Largura B", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehRet },
      { k: "aB1", rotulo: "Largura B1 (ponta do P1)", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehTrap }, { k: "aB2", rotulo: "Largura B2 (ponta do P2)", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehTrap },
      { k: "vbw", rotulo: "Viga de rigidez: largura", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehVR }, { k: "vhv", rotulo: "Viga de rigidez: altura", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehVR },
      { k: "ah", rotulo: "Altura h", un: "cm", tipo: "num", grupo: "Dimensões (vazio = calcular)", se: ehAssoc },
      { k: "recalque", rotulo: "Recalque já conferido com o laudo", tipo: "check", grupo: "Cálculo" }
    ],
    cargas: [
      { k: "Nm", rotulo: "Carga por metro de parede", un: "kN/m", tipo: "num", se: ehCorrida },
      { k: "Mm", rotulo: "Momento transversal à parede", un: "kN·m/m", tipo: "num", se: ehCorrida, ajuda: "na base; vazio = centrada" },
      { k: "Mp", rotulo: "Momento no plano da parede", un: "kN·m", tipo: "num", se: ehCorrida, ajuda: "vento e desaprumo" }, { k: "Lp", rotulo: "Comprimento da parede", un: "m", tipo: "num", se: ehCorrida },
      { k: "N1", rotulo: "P1: carga N", un: "kN", tipo: "num", grupo: "Pilar P1", se: doisPilares }, { k: "M1", rotulo: "P1: momento na direção P1→P2", un: "kN·m", tipo: "num", grupo: "Pilar P1", se: doisPilares, ajuda: "+ empurra a resultante para o P2" },
      { k: "Mt1", rotulo: "P1: momento transversal", un: "kN·m", tipo: "num", grupo: "Pilar P1", se: doisPilares }, { k: "H1", rotulo: "P1: força horizontal P1→P2", un: "kN", tipo: "num", grupo: "Pilar P1", se: doisPilares }, { k: "Ht1", rotulo: "P1: força horizontal transversal", un: "kN", tipo: "num", grupo: "Pilar P1", se: doisPilares },
      { k: "N2", rotulo: "P2: carga N", un: "kN", tipo: "num", grupo: "Pilar P2", se: doisPilares }, { k: "M2", rotulo: "P2: momento na direção P1→P2", un: "kN·m", tipo: "num", grupo: "Pilar P2", se: doisPilares },
      { k: "Mt2", rotulo: "P2: momento transversal", un: "kN·m", tipo: "num", grupo: "Pilar P2", se: doisPilares }, { k: "H2", rotulo: "P2: força horizontal P1→P2", un: "kN", tipo: "num", grupo: "Pilar P2", se: doisPilares }, { k: "Ht2", rotulo: "P2: força horizontal transversal", un: "kN", tipo: "num", grupo: "Pilar P2", se: doisPilares },
      { k: "phiP", rotulo: "Bitola dos pilares", un: "mm", tipo: "sel", opcoes: BIT.slice(2), padrao: "12.5", se: doisPilares }
    ],
    acoesDados: [{ rotulo: "Usar a seleção do 3D", fn: usarCorrida }, { rotulo: "Inverter P1 e P2", fn: inverterPar }],
    acoesCargas: [{ rotulo: "Puxar do cálculo da estrutura", fn: cargasCorrida }],
    avisoDados: avisoAssociadas,
    aplicar: aplicarCorrida,
    entrada: function (v) {
      var solo = { sigmaAdm: num(v.sigma, 0) }, cob = v.cob === "" || v.cob == null ? null : num(v.cob, null), mat = { fck: num(v.fck, 25) }, opc = { recalqueConferido: !!v.recalque };
      if (cob != null) mat.cob = cob;
      function mom(p, n) { p.M = num(v["M" + n], 0); p.H = num(v["H" + n], 0); p.Mt = num(v["Mt" + n], 0); p.Ht = num(v["Ht" + n], 0); return p; }
      if (ehDivisa(v)) return { tipo: "divisa", p1: mom({ ap: num(v.ap1, 0), bp: num(v.bp1, 0), N: num(v.N1, 0), phi: num(v.phiP, 12.5) }, 1), p2: mom({ ap: num(v.ap2, 0), bp: num(v.bp2, 0), N: num(v.N2, 0) }, 2), z: num(v.z, 0), folga: num(v.folgaD, 2.5), solo: solo, mat: mat, geo: { B1: num(v.B1, 0), bw: num(v.bw, 0), h: num(v.dh, 0) }, opc: opc };
      if (ehAssoc(v)) return { tipo: "associada", forma: v.formaA === "trapezoidal" ? "trapezoidal" : "retangular", vr: !!v.vr, p1: mom({ ap: num(v.a1, 0), bp: num(v.b1, 0), N: num(v.N1, 0), phi: num(v.phiP, 12.5) }, 1), p2: mom({ ap: num(v.a2, 0), bp: num(v.b2, 0), N: num(v.N2, 0) }, 2), z: num(v.z, 0), folga: v.folgaA === "" || v.folgaA == null ? null : num(v.folgaA, null), sobra1: v.sobra1 === "" || v.sobra1 == null ? null : num(v.sobra1, null), sobra2: v.sobra2 === "" || v.sobra2 == null ? null : num(v.sobra2, null), qSobre: num(v.qSobre, 0), solo: solo, mat: mat,
        geo: { A: num(v.aA, 0), B: num(v.aB, 0), B1: num(v.aB1, 0), B2: num(v.aB2, 0), h: num(v.ah, 0), bw: num(v.vbw, 0), hv: num(v.vhv, 0) }, opc: opc };
      opc.comportamento = v.comport === "flexivel" ? "flexivel" : "auto";
      return { tipo: "corrida", parede: { ap: num(v.ap, 0), phi: num(v.phiParede, 0) }, cargas: { N: num(v.Nm, 0), M: num(v.Mm, 0), Mp: num(v.Mp, 0), L: num(v.Lp, 0) }, solo: solo, mat: mat, geo: { A: num(v.cA, 0), h: num(v.ch, 0) }, opc: opc };
    },
    calcular: function (e) {
      var r = FC().calcular(e);
      if (r.ok) { r.sadm = e.solo.sigmaAdm; if (e.tipo === "corrida") r.entradaN = e.cargas.N; else { r.entradaN1 = e.p1.N; r.entradaN2 = e.p2.N; r.entradaKmaj = e.qSobre > 0 ? 1 : 1.1; } }
      return r;
    },
    resumo: function (r) {
      var q = r.quantitativos, l = geoCorrida(r);
      l.push(r.tipo === "corrida" ? ["Concreto por metro", fmt(q.concretoM3m, 3) + " m³"] : ["Concreto", fmt(q.concretoM3, 2) + " m³"]);
      return destaques(l);
    },
    detalhe: function (r) { return tabelaPos(r.detalhe.tabela); },
    figuras: function (r) { return dep("FundCorridaDesenho", "./fundcorridadesenho.js").figuras(r); },
    cena: cenaCorrida,
    memorial: function (r) {
      var D = dep("FundDados", "./funddados.js"), q = r.quantitativos;
      var secoes = [{ titulo: "Geometria e armaduras", html: linhasHtml(geoCorrida(r)) }];
      if (r.tipo === "divisa") secoes.push({ titulo: "Viga de equilíbrio", html: "<p>V1L = " + fmt(r.esforcos.V1L, 1) + " kN; M1L = " + fmt(r.esforcos.M1L / 100, 1) + " kN·m; V2L = " + fmt(r.esforcos.V2L, 1) + " kN; momento máximo = " + fmt(r.esforcos.Mmax / 100, 1) + " kN·m em x = " + fmt(r.esforcos.xmax, 1) + " cm.</p>" });
      return { titulo: TITULO_CORRIDA[r.tipo], tabela: r.detalhe.tabela, secoes: secoes, figuras: CORRIDA.figuras(r),
        quantitativos: r.tipo === "corrida" ? [["Concreto por metro", fmt(q.concretoM3m, 3) + " m³"], ["Fôrma por metro", fmt(q.formaM2m, 2) + " m²"]] : [["Concreto", fmt(q.concretoM3, 3) + " m³"], ["Aço (sem perdas)", fmt(q.acoKg, 1) + " kg"]],
        fontes: ["Bastos, P. S. S. Sapatas de fundação. UNESP, 2023 (itens 1.7, 1.10 e 1.12, inclusive 1.12.3 trapezoidal e 1.12.4 viga de rigidez)."].concat(D ? Object.keys(D.fontes).map(function (k) { return D.fontes[k]; }) : []) };
    }
  };

  /* ------------------------------------------------------------ BALDRAME */
  var BITOLA_FERRO = [["", "automático"], ["6.3", "6,3"], ["8", "8"], ["10", "10"], ["12.5", "12,5"], ["16", "16"], ["20", "20"], ["25", "25"]];
  var GF = "Ferros escolhidos (tudo vazio = automático)";
  function ferroN(k, rotulo, extra) { var c = { k: k, rotulo: rotulo, tipo: "num", grupo: GF }, q; for (q in extra || {}) c[q] = extra[q]; return c; }
  function ferroPhi(k, rotulo, op) { return { k: k, rotulo: rotulo, tipo: "sel", grupo: GF, opcoes: op || BITOLA_FERRO }; }
  /* opções prontas: valem só para os MESMOS dados de geometria e carga com que foram procuradas */
  var OPC_BAL = { chave: null, lista: [] };
  function chaveBal(v) { var k, out = []; for (k in v) if (!/^f(Pos|Neg|Pt|Est|Pele|Opc)/.test(k)) out.push(k + "=" + v[k]); return out.sort().join(";"); }
  function txtF(v) { return v ? String(v) : ""; }
  function camposDoFixo(f) {
    var x = { fPosN: "", fPosPhi: "", fNegN: "", fNegPhi: "", fPtN: "", fPtPhi: "", fEstPhi: "", fEstS: "", fEstSp: "", fPeleN: "", fPelePhi: "" };
    f = f || {};
    if (f.positivo) { x.fPosN = txtF(f.positivo.n); x.fPosPhi = txtF(f.positivo.phi); }
    if (f.negEsq) { x.fNegN = txtF(f.negEsq.n); x.fNegPhi = txtF(f.negEsq.phi); }
    if (f.porta) { x.fPtN = txtF(f.porta.n); x.fPtPhi = txtF(f.porta.phi); }
    if (f.estribo) { x.fEstPhi = f.estribo.phi === 5 ? "" : txtF(f.estribo.phi); x.fEstS = txtF(f.estribo.s); x.fEstSp = txtF(f.estribo.sPontas); }
    return x;
  }
  var CAMPO_OPC = { k: "fOpc", rotulo: "Opção", tipo: "sel", largo: true, grupo: "Opções prontas", se: function (v) { return OPC_BAL.lista.length > 0 && OPC_BAL.chave === chaveBal(v); },
    opcoes: function () { var E = global.ConcEdita; return [["", "escolha uma para preencher os campos"]].concat(OPC_BAL.lista.map(function (o) { return [o.id, E.rotuloOpcao(o)]; })); },
    aoMudar: function (v) { var o = OPC_BAL.lista.filter(function (q) { return q.id === v.fOpc; })[0]; return o ? camposDoFixo(o.fixo) : {}; } };
  function otimizarBaldrame(v) {
    var e = BALDRAME.entrada(v); e.ferros = null;
    var r = FB().otimizar(e);
    if (!r.ok) return { erro: r.motivo };
    var n = r.opcoes.length - 1;
    OPC_BAL = { chave: chaveBal(v), lista: n ? r.opcoes : [] };
    return { valores: { fOpc: "" }, msg: n ? n + (n > 1 ? " opções conferidas" : " opção conferida") + ". Escolha em “Opções prontas” e clique em Calcular." : "Não achei arranjo melhor que o automático para este baldrame." };
  }
  /* só vira "fixo" o que a pessoa preencheu; par incompleto é recusado pelo motor, com o motivo */
  function ferrosBaldrame(v) {
    var f = {}, par = function (k) { return v[k + "N"] || v[k + "Phi"] ? { n: num(v[k + "N"], 0), phi: num(v[k + "Phi"], 0) } : null; };
    var pos = par("fPos"), neg = par("fNeg"), pt = par("fPt");
    if (pos) f.positivo = pos; if (neg) { f.negEsq = neg; f.negDir = neg; } if (pt) f.porta = pt;
    if (v.fEstS || v.fEstSp || v.fEstPhi) f.estribo = { phi: num(v.fEstPhi, 5), s: num(v.fEstS, 0), sPontas: num(v.fEstSp, 0) };
    var pn = String(v.fPeleN == null ? "" : v.fPeleN).trim();
    if (pn !== "") f.pele = { n: num(pn, 0), phi: num(v.fPelePhi, 0) || (num(pn, 0) ? 6.3 : 0) };
    return f;
  }
  function FB() { return dep("FundBaldrame", "./fundbaldrame.js"); }
  function usarBaldrames() {
    var B = global.BIM, s = B && B.selecao ? B.selecao() : null, st = estado();
    var ids = (s && s.uids ? s.uids : []).map(String).filter(function (u) { return u.indexOf("edit:") === 0; }).map(function (u) { return u.slice(5); });
    if (!st || !ids.length) return { erro: "Selecione no 3D do BIM um ou mais baldrames da mesma linha." };
    var r = dep("FundPonte", "./fundponte.js").vaosDoModelo(st, ids);
    if (!r.ok) return { erro: r.motivo };
    CTX.baldrames = r.ids;
    var fck = (st.fundacoes || []).filter(function (f) { return String(f.id) === r.ids[0]; })[0].fck;
    var v = { vaos: r.vaos.map(txtNum).join(" "), bw: txtNum(r.bw), h: txtNum(r.h), apoio: txtNum(r.apoioCm) }; if (fck) v.fck = String(fck);
    return { valores: v, msg: "Usando " + r.ids.length + " baldrame(s): " + r.vaos.length + " vão(s)." + (r.avisos.length ? " " + r.avisos.join(" ") : "") };
  }
  function cenaBaldrame(res) {
    var g = res.geo, na = dep("NativArmadura", "./nativarmadura.js"), solidos = [], cargas = [], rot = [];
    var total = g.vaos.reduce(function (s, x) { return s + x * 100; }, 0), mid = total / 2, ext = g.apoio / 2;
    function caixa(x0, x1, y0, y1, w, grupo) { solidos.push({ tipo: "prisma", base: na.ret(x1 - x0, w).map(function (v) { return [v[0] + (x0 + x1) / 2 - mid, v[1]]; }), y0: y0, y1: y1, grupo: grupo }); }
    caixa(-ext - 5, total + ext + 5, -5, 0, g.bw + 10, "lastro");
    caixa(-ext, total + ext, 0, g.h, g.bw, "concreto");
    if (g.parede) caixa(-ext, total + ext, g.h, g.h + Math.min(80, g.parede.h), g.parede.e, "pilar");
    var x = 0;
    for (var i = 0; i <= g.vaos.length; i++) {
      caixa(x - g.apoio / 2, x + g.apoio / 2, -35, -5, g.bw + 20, "concreto");
      rot.push({ x: x - mid, y: -55, z: g.bw / 2 + 20, texto: "P" + (i + 1) });
      if (i < g.vaos.length) x += g.vaos[i] * 100;
    }
    var alt = g.h + (g.parede ? Math.min(80, g.parede.h) : 0);
    cargas.push({ x: g.vaos[0] * 50 - mid, y: alt, z: 0, texto: "g + q = " + fmt(res.g + res.q, 1) + " kN/m" });
    var barras = barrasDe(res.detalhe.posicoes, function (p) { return p.tipo === "estribo" ? "pilar" : "base"; });
    barras.forEach(function (b) { b.pontos = b.pontos.map(function (v) { return [v[0] - mid, v[1], v[2]]; }); });
    return { solidos: solidos, barras: barras, solo: null, pressao: null, cargas: cargas, rotulos: rot, alturaPeca: g.h };
  }
  function geoBaldrame(r) {
    var g = r.geo, l = [["Seção bw × h", fmt(g.bw, 0) + " × " + fmt(g.h, 0) + " cm"], ["Carga permanente g", fmt(r.g, 2) + " kN/m"], ["Carga acidental q", fmt(r.q, 2) + " kN/m"]];
    var mpos = 0, mneg = 0; r.entradaTramos.forEach(function (t) { mpos = Math.max(mpos, t.Mpos); mneg = Math.max(mneg, t.MnegEsq, t.MnegDir); });
    l.push(["Momento de cálculo (+ / −)", fmt(mpos, 1) + " / " + fmt(mneg, 1) + " kN·m"]);
    if (r.detalhamento) r.detalhamento.posicoes.forEach(function (p) { l.push([p.id + " — " + p.nome, p.qtd + " Ø" + fmt(p.phi, p.phi % 1 ? 1 : 0) + " C=" + fmt(p.comprimentoCm, 0) + " cm"]); });
    return l;
  }
  var BALDRAME = {
    id: "baldrame", titulo: "Baldrame",
    dados: [
      { k: "vaos", rotulo: "Vãos entre eixos dos apoios (m)", tipo: "txt", ph: "3,5 4 3,5", grupo: "Linha", ajuda: "um número por vão, separados por espaço" },
      { k: "apoio", rotulo: "Largura do apoio na direção da viga", un: "cm", tipo: "num", padrao: "30", grupo: "Linha", ajuda: "lado do pilar ou do arranque" },
      { k: "bw", rotulo: "Largura bw", un: "cm", tipo: "num", padrao: "19", grupo: "Seção" }, { k: "h", rotulo: "Altura h", un: "cm", tipo: "num", padrao: "40", grupo: "Seção" },
      { k: "espessura", rotulo: "Parede de bloco cerâmico", tipo: "sel", grupo: "Parede sobre o baldrame", padrao: "14", opcoes: [["", "sem parede"], ["9", "9 cm"], ["11.5", "11,5 cm"], ["14", "14 cm"], ["19", "19 cm"]] },
      { k: "revest", rotulo: "Revestimento por face", tipo: "sel", grupo: "Parede sobre o baldrame", padrao: "1", opcoes: [["0", "sem"], ["1", "1 cm"], ["2", "2 cm"]], se: function (v) { return v.espessura !== ""; } },
      { k: "altura", rotulo: "Altura da parede", un: "m", tipo: "num", padrao: "2,8", grupo: "Parede sobre o baldrame", se: function (v) { return v.espessura !== ""; } },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
      { k: "caa", rotulo: "Classe de agressividade (CAA)", tipo: "sel", opcoes: [["1", "I"], ["2", "II"], ["3", "III"], ["4", "IV"]], padrao: "2", grupo: "Materiais", ajuda: "define o cobrimento" },
      CAMPO_OPC,
      ferroN("fPosN", "Embaixo: número de barras"), ferroPhi("fPosPhi", "Embaixo: bitola (mm)"),
      ferroN("fNegN", "Em cima, sobre os apoios: número"), ferroPhi("fNegPhi", "Em cima, sobre os apoios: bitola (mm)"),
      ferroN("fPtN", "Porta-estribo: número"), ferroPhi("fPtPhi", "Porta-estribo: bitola (mm)"),
      ferroPhi("fEstPhi", "Estribo: bitola (mm)", [["", "automático (5, CA-60)"], ["6.3", "6,3"], ["8", "8"]]), ferroN("fEstS", "Estribo: espaçamento no meio", { un: "cm" }),
      ferroN("fEstSp", "Estribo: espaçamento junto dos apoios", { un: "cm", ajuda: "vazio = igual ao do meio" }),
      ferroN("fPeleN", "Pele: barras por face (0 = sem)"), ferroPhi("fPelePhi", "Pele: bitola (mm)")
    ],
    cargas: [
      { k: "q", rotulo: "Carga acidental (laje que descarrega)", un: "kN/m", tipo: "num" },
      { k: "gExtra", rotulo: "Outras cargas permanentes", un: "kN/m", tipo: "num", ajuda: "reação de laje, platibanda… o peso próprio e a parede já entram" }
    ],
    acoesDados: [{ rotulo: "Usar os baldrames selecionados no 3D", fn: usarBaldrames }, { rotulo: "Ver opções otimizadas", fn: otimizarBaldrame }],
    entrada: function (v) {
      return { vaos: FB().lerVaos(v.vaos), apoio: num(v.apoio, 0), bw: num(v.bw, 0), h: num(v.h, 0), fck: num(v.fck, 25), caa: num(v.caa, 2), q: num(v.q, 0), gExtra: num(v.gExtra, 0),
        parede: { espessura: v.espessura || "", revest: num(v.revest, 1), altura: num(v.altura, 0) }, ferros: ferrosBaldrame(v) };
    },
    calcular: function (e) { return FB().calcular(e); },
    resumo: function (r) { var l = geoBaldrame(r), q = r.quantitativos; l.push(["Concreto", fmt(q.concretoM3, 2) + " m³"]); if (q.acoKg != null) l.push(["Aço (sem perdas)", fmt(q.acoKg, 1) + " kg"]); if (q.acoAutoKg != null) l.push(["Aço no automático", fmt(q.acoAutoKg, 1) + " kg"]); return destaques(l); },
    detalhe: function (r) { return r.detalhe.tabela ? tabelaPos(r.detalhe.tabela) : "<p class=\"nc-vazio\">A armadura sai quando todos os vãos atendem: ajuste a seção.</p>"; },
    figuras: function (r) { return dep("FundBaldrameDesenho", "./fundbaldramedesenho.js").figuras(r); },
    cena: cenaBaldrame,
    memorial: function (r) {
      var q = r.quantitativos;
      var tab = '<table class="t"><thead><tr><th>Vão</th><th class="n">L (m)</th><th class="n">Md+ (kN·m)</th><th class="n">Md− esq. / dir. (kN·m)</th><th class="n">Vd esq. / dir. (kN)</th></tr></thead><tbody>' +
        r.entradaTramos.map(function (t, i) { return "<tr><td>" + (i + 1) + '</td><td class="n">' + fmt(t.L, 2) + '</td><td class="n">' + fmt(t.Mpos, 1) + '</td><td class="n">' + fmt(t.MnegEsq, 1) + " / " + fmt(t.MnegDir, 1) + '</td><td class="n">' + fmt(t.Vesq, 1) + " / " + fmt(t.Vdir, 1) + "</td></tr>"; }).join("") + "</tbody></table>";
      return { titulo: "Baldrame", tabela: r.detalhe.tabela, secoes: [{ titulo: "Geometria, cargas e armaduras", html: linhasHtml(geoBaldrame(r)) }, { titulo: "Esforços de cálculo (envoltória)", html: tab }], figuras: BALDRAME.figuras(r),
        quantitativos: [["Comprimento", fmt(q.comprimentoM, 2) + " m"], ["Concreto", fmt(q.concretoM3, 3) + " m³"], ["Fôrma (laterais)", fmt(q.formaM2, 2) + " m²"]].concat(q.acoKg != null ? [["Aço (sem perdas)", fmt(q.acoKg, 1) + " kg"]] : []),
        fontes: ["ABNT NBR 6118:2023 (vigas) pelo mesmo motor de vigas do OrçaPRO; ABNT NBR 6120:2019 (pesos)."] };
    },
    aplicar: function (r, vals) {
      var B = global.BIM, ids = CTX.baldrames;
      if (!liberada()) return { ok: false, msg: "A disciplina Estrutura não está liberada nesta licença." };
      if (!B || !B.editarLote || !ids || !ids.length) return { ok: false, msg: "Selecione os baldrames no 3D e clique em \"Usar os baldrames selecionados\" (aba Dados) antes." };
      if (r.ferros && r.verificacoes.some(function (q) { return q.sit === "falha"; })) return { ok: false, msg: "Com os ferros escolhidos o baldrame não atende: aumente o aço ou deixe os campos vazios." };
      var taxa = r.quantitativos.acoKg != null ? Math.round(r.quantitativos.acoKg / r.quantitativos.concretoM3 * 10) / 10 : null;
      var ops = ids.map(function (id) { var o = { op: "fundacao", id: id, largura: r.geo.bw / 100, altura: r.geo.h / 100, fck: num(vals && vals.fck, 25) }; if (taxa != null) o.taxaAco = taxa; return o; });
      var feito = !!B.editarLote({ op: "lote", id: "nativ-fund-" + Date.now(), origem: "nativ-fundacoes", pedido: "Baldrame " + r.geo.bw + " × " + r.geo.h + " cm", ops: ops });
      return { ok: feito, msg: feito ? "Seção e taxa de aço levadas a " + ids.length + " baldrame(s) (um Ctrl+Z desfaz)." : "O editor 3D recusou a alteração." };
    }
  };

  /* ------------------------------------------------------------ TUBULÃO A CÉU ABERTO */
  function FT() { return dep("FundTubulao", "./fundtubulao.js"); }
  function cenaTubulao(res) {
    var d = res.dims, T = FT(), L = d.L * 100, solidos = [], fuste = T.contorno(d.fuste, 0, 32), topoY = L;
    if (d.H > 0) {
      var base = T.contorno(d.D, d.x, 32);
      solidos.push({ tipo: "prisma", base: base, y0: 0, y1: d.rodape, grupo: "concreto" }, { tipo: "prisma", base: base, topo: fuste, y0: d.rodape, y1: d.H, grupo: "concreto" });
    }
    solidos.push({ tipo: "cilindro", cx: 0, cz: 0, r: d.fuste / 2, y0: d.H, y1: topoY, grupo: "concreto" });
    var barras = barrasDe(res.detalhe.posicoes, function (p) { return p.id === "N2" ? "pilar" : "base"; });
    barras.forEach(function (b) { b.pontos = b.pontos.map(function (v) { return [v[0], v[1] + topoY, v[2]]; }); });
    var R = (Math.max(d.D + d.x, d.fuste)) / 2 + 60, cg = [{ x: 0, y: topoY + 40, z: 0, texto: "N = " + fmt(res.N, 0) + " kN" }], mo = res.momento;
    if (mo && mo.H > 0) cg.push({ x: -d.fuste / 2 - 10, y: topoY + 10, z: 0, dir: [1, 0, 0], texto: "H = " + fmt(mo.H, 0) + " kN" });

    return { solidos: solidos, barras: barras, solo: { x: R, z: R, y: topoY, prof: 20 }, pressao: null,
      cargas: cg,
      rotulos: [{ x: R, y: topoY, z: 0, texto: "L = " + fmt(d.L, 2) + " m" }, { x: R, y: d.H / 2, z: 0, texto: "base " + (d.x > 0 ? fmt(d.D, 0) + " × " + fmt(d.D + d.x, 0) : "Ø" + fmt(d.D, 0)) }].concat(mo ? [{ x: R, y: topoY - 100, z: 0, texto: "M = " + fmt(mo.M, 0) + " kN·m" }] : []), alturaPeca: topoY };
  }
  function geoTubulao(r) {
    var d = r.dims;
    return [["Fuste", "Ø" + fmt(d.fuste, 0) + " cm"], ["Base", d.H > 0 ? (d.x > 0 ? "falsa elipse " + fmt(d.D, 0) + " × " + fmt(d.D + d.x, 0) + " cm" : "Ø" + fmt(d.D, 0) + " cm") : "sem alargamento"], ["Altura da base H", fmt(d.H, 0) + " cm"], ["Profundidade", fmt(d.L, 2) + " m"],
      ["Tensão no solo", fmt(r.sBase, 0) + " de " + fmt(r.sigma, 0) + " kPa"], ["Tensão no fuste", fmt(r.sFuste, 2) + " MPa"], [r.arranque.armado ? "Armadura do fuste" : "Arranque", r.arranque.n + " Ø" + fmt(r.arranque.phi, r.arranque.phi % 1 ? 1 : 0) + " em " + fmt(r.arranque.comp, 0) + " cm"]]
      .concat(r.momento ? [["Momento máximo no fuste", fmt(r.momento.Mmax, 1) + " kN·m a " + fmt(r.momento.zMmax, 2) + " m"], ["Flexo-compressão (de cálculo)", fmt(r.momento.MSd, 0) + " de " + fmt(r.momento.MRd, 0) + " kN·m"], ["Momento na base", fmt(r.momento.Mbase, 1) + " kN·m"]].concat(r.momento.y0mm == null ? [] : [["Deslocamento no topo", fmt(Math.abs(r.momento.y0mm), 1) + " mm"]]) : []);
  }
  var TUBULAO = {
    id: "tubulao", titulo: "Tubulão a céu aberto",
    dados: [
      { k: "ap", rotulo: "Pilar: lado ap", un: "cm", tipo: "num", grupo: "Pilar", ajuda: "para conferir se cabe no fuste" }, { k: "bp", rotulo: "Pilar: lado bp", un: "cm", tipo: "num", grupo: "Pilar" },
      { k: "sigma", rotulo: "Tensão admissível na cota da base", un: "kPa", tipo: "num", grupo: "Solo", ajuda: "do laudo (100 kPa = 1,0 kgf/cm²)" },
      { k: "L", rotulo: "Profundidade da base", un: "m", tipo: "num", grupo: "Solo" },
      { k: "fuste", rotulo: "Diâmetro do fuste", un: "cm", tipo: "num", grupo: "Geometria", ajuda: "vazio = calcular (mínimo 90)" },
      { k: "B", rotulo: "Largura da base em falsa elipse", un: "cm", tipo: "num", grupo: "Geometria", ajuda: "vazio = base circular; preencha perto de divisa" },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
      { k: "phi", rotulo: "Bitola do arranque", un: "mm", tipo: "sel", opcoes: BIT.slice(2), padrao: "16", grupo: "Materiais" },
      { k: "kh", rotulo: "Coeficiente de reação horizontal (kh ou nh)", un: "kN/m³", tipo: "num", grupo: "Solo lateral", ajuda: "do laudo; só com momento ou força horizontal. Vazio = o solo não ajuda" },
      { k: "khPerfil", rotulo: "Como o kh varia", tipo: "sel", opcoes: [["constante", "Constante (argila)"], ["crescente", "Cresce com a profundidade (areia): nh·z/D"]], padrao: "constante", grupo: "Solo lateral" },
      { k: "pp", rotulo: "Somar o peso próprio na base", tipo: "check", padrao: true, grupo: "Cálculo" }
    ],
    cargas: [
      { k: "N", rotulo: "Carga vertical característica N", un: "kN", tipo: "num" },
      { k: "MA", rotulo: "Momento na direção A", un: "kN·m", tipo: "num", ajuda: "característico, no topo do tubulão" }, { k: "MB", rotulo: "Momento na direção B", un: "kN·m", tipo: "num" },
      { k: "HA", rotulo: "Força horizontal em A", un: "kN", tipo: "num" }, { k: "HB", rotulo: "Força horizontal em B", un: "kN", tipo: "num" }
    ],
    acoesDados: [{ rotulo: "Usar a peça selecionada no 3D", fn: usarSelecao }],
    acoesCargas: [{ rotulo: "Puxar do cálculo da estrutura", fn: puxarCargas }],
    entrada: function (v) { return { N: num(v.N, 0), sigma: num(v.sigma, 0), L: num(v.L, 0), pilar: { ap: num(v.ap, 0), bp: num(v.bp, 0) }, fuste: num(v.fuste, 0), B: num(v.B, 0), fck: num(v.fck, 25), phi: num(v.phi, 16), pesoProprio: v.pp !== false && v.pp !== "", M: Math.sqrt(Math.pow(num(v.MA, 0), 2) + Math.pow(num(v.MB, 0), 2)), Hh: Math.sqrt(Math.pow(num(v.HA, 0), 2) + Math.pow(num(v.HB, 0), 2)), kh: num(v.kh, 0), khPerfil: v.khPerfil || "constante" }; },
    calcular: function (e) { return FT().calcular(e); },
    resumo: function (r) { var q = r.quantitativos, l = geoTubulao(r); l.push(["Concreto", fmt(q.concretoM3, 2) + " m³"], ["Aço do arranque", fmt(q.acoKg, 1) + " kg"]); return destaques(l); },
    detalhe: function (r) { return tabelaPos(r.detalhe.tabela); },
    figuras: function (r) { return dep("FundTubulaoDesenho", "./fundtubulaodesenho.js").figuras(r); },
    cena: cenaTubulao,
    memorial: function (r) {
      var q = r.quantitativos;
      return { titulo: "Tubulão a céu aberto", tabela: r.detalhe.tabela, secoes: [{ titulo: "Geometria e armadura", html: linhasHtml(geoTubulao(r)) }], figuras: TUBULAO.figuras(r),
        quantitativos: [["Concreto da base", fmt(q.baseM3, 3) + " m³"], ["Concreto do fuste", fmt(q.fusteM3, 3) + " m³"], ["Escavação", fmt(q.escavacaoM3, 3) + " m³"], ["Aço (sem perdas)", fmt(q.acoKg, 1) + " kg"]],
        fontes: ["ABNT NBR 6122, projeto de revisão em consulta pública (2018).", "NR-18, texto vigente (itens 18.7.2.16 a 18.7.2.23).", "Alonso, U. R. Exercícios de fundações (área e volume da base)."].concat(r.momento ? ["Hetényi, M. Beams on elastic foundation (viga sobre apoios elásticos), resolvida por elementos finitos.", "ABNT NBR 6118, 8.2.8 e 17.2.2 (a conferir no texto publicado)."] : []) };
    },
    aplicar: function (r, vals) { return levar(dep("FundPonte", "./fundponte.js").opTubulao, r, vals, "Tubulão fuste Ø" + r.dims.fuste + ", " + fmt(r.dims.L, 2) + " m"); }
  };

  /* ------------------------------------------------------------ RADIER */
  function FR() { return dep("FundRadier", "./fundradier.js"); }
  function usarRadier() {
    var st = estado(), id = selecionado(), P = dep("FundPonte", "./fundponte.js");
    if (!st || !id) return { erro: "Selecione o radier no 3D do BIM (uma peça só)." };
    var r = P.radierDoModelo(st, id);
    if (!r.ok) return { erro: r.motivo };
    CTX.radier = r.id;
    var U = global.ConcUI, u = U && U.ultimoCalculo ? U.ultimoCalculo() : null, an = u && u.motor ? u.motor.an : null, sem = 0;
    var linhas = r.pilares.map(function (p) {
      var c = P.cargasDoCalculo(an, p.id, global.AcoAnalise), n = c.ok ? txtNum(c.N) : "?"; if (!c.ok) sem++;
      return [txtNum(p.x), txtNum(p.y), n, txtNum(p.ap), txtNum(p.bp)].join(" ");
    });
    return { valores: { A: txtNum(r.A), B: txtNum(r.B), h: txtNum(r.h), pilares: linhas.join("; ") }, msg: "Radier com " + r.pilares.length + " pilar(es): " + r.pilares.map(function (p) { return p.marca; }).join(", ") + "." + (sem ? " " + sem + " sem carga do cálculo: troque o \"?\" pela carga (aba Cargas)." : "") };
  }
  function cenaRadier(res) {
    var d = res.dims, na = dep("NativArmadura", "./nativarmadura.js"), A = d.A * 100, B = d.B * 100, f = res.fem;
    function caixa(cx, cz, lx, lz, y0, y1, grupo) { return { tipo: "prisma", base: na.ret(lx, lz).map(function (v) { return [v[0] + cx, v[1] + cz]; }), y0: y0, y1: y1, grupo: grupo }; }
    var solidos = [caixa(0, 0, A + 20, B + 20, -5, 0, "lastro"), caixa(0, 0, A, B, 0, d.h, "concreto")], cargas = [], rot = [];
    res.pilares.forEach(function (p) {
      var x = p.x * 100 - A / 2, z = p.y * 100 - B / 2;
      solidos.push(caixa(x, z, p.ap, p.bp, d.h, d.h + 90, "pilar"));
      cargas.push({ x: x, y: d.h + 90, z: z, texto: fmt(p.N, 0) + " kN" });
      rot.push({ x: x, y: d.h + 20, z: z + p.bp / 2 + 25, texto: p.nome });
    });
    var barras = barrasDe(res.detalhe.posicoes, function (p) { return /^Refor/.test(p.nome) ? "pilar" : "base"; });
    return { solidos: solidos, barras: barras, solo: null, cargas: cargas, rotulos: rot, alturaPeca: d.h,
      pressao: { p: { A: d.A, B: d.B, nx: f.nx, nz: f.ny, vals: f.nos.map(function (o) { return o.p; }) }, sigmaRef: res.sigma, y: -5 } };
  }
  function geoRadier(r) {
    var d = r.dims, l = [["Radier A × B × h", fmt(d.A, 2) + " × " + fmt(d.B, 2) + " m × " + fmt(d.h, 0) + " cm"], ["Tensão média / máxima", fmt(r.pMed, 0) + " / " + fmt(r.fem.pMax, 0) + " de " + fmt(r.sigma, 0) + " kPa"], ["Recalque máximo / mínimo (kv)", fmt(r.recalque.max, 1) + " / " + fmt(r.recalque.min, 1) + " mm"]];
    if (r.recalque.distorcao.v > 0) l.push(["Maior distorção", "1/" + Math.round(1 / r.recalque.distorcao.v) + " (" + r.recalque.distorcao.a + "–" + r.recalque.distorcao.b + ")"]);
    ["Malha inferior A", "Malha inferior B", "Malha superior A", "Malha superior B"].forEach(function (nome, i) { var m = r.malha[i]; l.push([nome, m ? "Ø" + fmt(m.phi, m.phi % 1 ? 1 : 0) + " c/" + fmt(m.s, m.s % 1 ? 1 : 0) : "não cabe na espessura"]); });
    l.push(["Reforços sob pilares", String(r.reforcos.length)]);
    return l;
  }
  var RADIER = {
    id: "radier", titulo: "Radier",
    dados: [
      { k: "A", rotulo: "Lado A", un: "m", tipo: "num", grupo: "Geometria" }, { k: "B", rotulo: "Lado B", un: "m", tipo: "num", grupo: "Geometria" },
      { k: "h", rotulo: "Espessura h", un: "cm", tipo: "num", padrao: "30", grupo: "Geometria" },
      { k: "kv", rotulo: "Coeficiente de reação do solo kv", un: "kN/m³", tipo: "num", grupo: "Solo", ajuda: "do laudo (também chamado módulo de reação)" },
      { k: "sigma", rotulo: "Tensão admissível σadm", un: "kPa", tipo: "num", grupo: "Solo", ajuda: "100 kPa = 1,0 kgf/cm²" },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
      { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "4,5", grupo: "Materiais" }
    ],
    cargas: [
      { k: "pilares", rotulo: "Pilares: x y carga ap bp (m, m, kN, cm, cm)", tipo: "txt", ph: "0,3 0,3 250 20 20; 4 0,3 400 20 30", ajuda: "um por pilar, separados por ponto e vírgula; x ao longo de A e y ao longo de B, a partir de um canto" },
      { k: "q", rotulo: "Carga distribuída sobre o radier (piso e uso)", un: "kPa", tipo: "num", ajuda: "o peso próprio já entra" }
    ],
    acoesDados: [{ rotulo: "Usar o radier selecionado no 3D", fn: usarRadier }],
    entrada: function (v) { return { A: num(v.A, 0), B: num(v.B, 0), h: num(v.h, 0), kv: num(v.kv, 0), sigma: num(v.sigma, 0), q: num(v.q, 0), fck: num(v.fck, 25), cob: num(v.cob, 4.5), pilares: FR().lerPilares(v.pilares) }; },
    calcular: function (e) { return FR().calcular(e); },
    resumo: function (r) { var q = r.quantitativos, l = geoRadier(r); l.push(["Concreto", fmt(q.concretoM3, 2) + " m³"]); if (q.acoKg != null) l.push(["Aço (sem perdas)", fmt(q.acoKg, 0) + " kg"], ["Taxa de aço", fmt(q.taxaKgM3, 0) + " kg/m³"]); return destaques(l); },
    detalhe: function (r) { return r.detalhe.tabela ? tabelaPos(r.detalhe.tabela) : "<p class=\"nc-vazio\">A armadura sai quando a flexão cabe na espessura: aumente h.</p>"; },
    figuras: function (r) { return dep("FundRadierDesenho", "./fundradierdesenho.js").figuras(r); },
    cena: cenaRadier,
    legenda3d: function (r) { return '<div class="nc-legenda">Tensão no solo (abaixo da base): 0 <i></i> ' + fmt(r.sigma, 0) + " kPa (σadm)</div>"; },
    memorial: function (r) {
      var q = r.quantitativos;
      var tab = '<table class="t"><thead><tr><th>Pilar</th><th class="n">N (kN)</th><th class="n">τ em C / τRd2 (MPa)</th><th class="n">τ em C\' / τRd1 (MPa)</th><th class="n">Recalque (mm)</th></tr></thead><tbody>' +
        r.pilares.map(function (p) { var u = p.puncao; return "<tr><td>" + esc(p.nome) + '</td><td class="n">' + fmt(p.N, 0) + '</td><td class="n">' + fmt(u.tau0, 2) + " / " + fmt(u.tauRd2, 2) + '</td><td class="n">' + fmt(u.tau, 3) + " / " + fmt(u.tauRd1, 3) + (u.interno ? "" : " (borda)") + '</td><td class="n">' + fmt(p.w, 1) + "</td></tr>"; }).join("") + "</tbody></table>";
      return { titulo: "Radier", tabela: r.detalhe.tabela, secoes: [{ titulo: "Geometria, solo e armaduras", html: linhasHtml(geoRadier(r)) }, { titulo: "Pilares: punção e recalque", html: tab }], figuras: RADIER.figuras(r),
        quantitativos: [["Concreto", fmt(q.concretoM3, 2) + " m³"], ["Lastro de concreto magro", fmt(q.lastroM3, 2) + " m³"], ["Fôrma (bordas)", fmt(q.formaM2, 2) + " m²"]].concat(q.acoKg != null ? [["Aço (sem perdas)", fmt(q.acoKg, 1) + " kg"]] : []),
        fontes: ["Placa sobre base elástica por elementos finitos, conferida com Timoshenko e Woinowsky-Krieger, Theory of Plates and Shells.", "Wood (1968) e Armer (1968), momentos de dimensionamento.", "ABNT NBR 6118:2023, 19.5 (punção)."] };
    },
    aplicar: function (r, vals) {
      var B = global.BIM, id = CTX.radier;
      if (!liberada()) return { ok: false, msg: "A disciplina Estrutura não está liberada nesta licença." };
      if (!B || !B.editarLote || !id) return { ok: false, msg: "Selecione o radier no 3D e clique em \"Usar o radier selecionado\" (aba Dados) antes." };
      var o = { op: "fundacao", id: id, altura: r.dims.h / 100, fck: num(vals && vals.fck, 25) };
      if (r.quantitativos.taxaKgM3 != null) o.taxaAco = Math.round(r.quantitativos.taxaKgM3 * 10) / 10;
      var feito = !!B.editarLote({ op: "lote", id: "nativ-fund-" + Date.now(), origem: "nativ-fundacoes", pedido: "Radier h = " + r.dims.h + " cm", ops: [o] });
      return { ok: feito, msg: feito ? "Espessura e taxa de aço levadas ao radier (um Ctrl+Z desfaz)." : "O editor 3D recusou a alteração." };
    }
  };

  /* ------------------------------------------------------------ RECALQUE */
  function FQ() { return dep("FundRecalque", "./fundrecalque.js"); }
  function usarSapataRecalque() {
    var st = estado(), id = selecionado(), P = dep("FundPonte", "./fundponte.js");
    var f = st && id ? (st.fundacoes || []).filter(function (x) { return String(x.id) === id && x.tipoFundacao === "sapata"; })[0] : null;
    if (!f) return { erro: "Selecione no 3D do BIM uma sapata (uma peça só)." };
    var v = { B1: txtNum(f.largura), L1: txtNum(f.comprimento) }, msg = "Usando os lados da sapata do modelo.";
    var pil = P.pilarSob(P.pilaresDoModelo(st), num(f.x, 0), num(f.z, 0)), U = global.ConcUI, u = U && U.ultimoCalculo ? U.ultimoCalculo() : null;
    var c = pil ? P.cargasDoCalculo(u && u.motor ? u.motor.an : null, pil.id, global.AcoAnalise) : { ok: false };
    if (c.ok) v.N1 = txtNum(c.N); else msg += " A carga não veio do cálculo: digite N.";
    return { valores: v, msg: msg };
  }
  function cenaRecalque(res) {
    var na = dep("NativArmadura", "./nativarmadura.js"), s = res.sapatas, solidos = [], cargas = [], rot = [], cores = ["#d9c7a3", "#c4a97c", "#b39468", "#a58459", "#cbb48d"];
    var x0 = -s[0].B * 50 - 120, x1 = (s[1] ? res.dist * 100 + s[1].B * 50 : s[0].B * 50) + 120, mid = (x0 + x1) / 2, zf = Math.max.apply(null, s.map(function (q) { return q.L * 50; })), p = res.Df * 100;
    var prof = Math.min(res.camadas.reduce(function (t, c) { return t + c.H * 100; }, 0), 3 * Math.max.apply(null, s.map(function (q) { return q.B * 100; })) + 200), fundo = 0;
    function caixa(cx, cz, lx, lz, y0, y1, grupo, cor) { var o = { tipo: "prisma", base: na.ret(lx, lz).map(function (v) { return [v[0] + cx - mid, v[1] + cz]; }), y0: y0, y1: y1, grupo: grupo }; if (cor) o.cor = cor; return o; }
    res.camadas.forEach(function (c, i) {
      var de = fundo, ate = Math.min(prof, fundo + c.H * 100); fundo += c.H * 100;
      if (ate <= de) return;
      solidos.push(caixa(mid, -zf - 40, x1 - x0, 60, -p - ate, -p - de, "solo", cores[i % cores.length]));
      rot.push({ x: x1 - mid + 40, y: -p - (de + ate) / 2, z: -zf, texto: c.E > 0 ? "Es " + fmt(c.E, 0) + " MPa" : "Cc " + fmt(c.Cc, 2) });
    });
    s.forEach(function (q, i) {
      var x = q.x * 100, h = Math.max(30, Math.min(80, q.B * 25));
      solidos.push(caixa(x, 0, q.B * 100, q.L * 100, -p, -p + h, "concreto"), caixa(x, 0, 25, 25, -p + h, 30, "pilar"));
      cargas.push({ x: x - mid, y: 30, z: 0, texto: fmt(q.N, 0) + " kN" });
      rot.push({ x: x - mid, y: -p - 25, z: q.L * 50 + 20, texto: "S" + (i + 1) + ": " + fmt(q.total, 1) + " mm" });
    });
    return { solidos: solidos, barras: [], solo: null, pressao: null, cargas: cargas, rotulos: rot, alturaPeca: p + 30 };
  }
  function geoRecalque(r) {
    var l = [];
    r.sapatas.forEach(function (s, i) { var n = r.sapatas.length > 1 ? "Sapata " + (i + 1) : "Sapata"; l.push([n + " " + fmt(s.B, 2) + " × " + fmt(s.L, 2) + " m", fmt(s.total, 1) + " mm"], [n + ": imediato / adensamento", fmt(s.imediato, 1) + " / " + fmt(s.adensamento, 1) + " mm"]); });
    if (r.distorcao) l.push(["Distorção entre as sapatas", r.distorcao.v > 0 ? "1/" + Math.round(1 / r.distorcao.v) : "nula"]);
    return l;
  }
  var RECALQUE = {
    id: "recalque", titulo: "Recalque de sapatas",
    dados: [
      { k: "Df", rotulo: "Profundidade da base", un: "m", tipo: "num", grupo: "Terreno", padrao: "1,5" },
      { k: "NA", rotulo: "Nível d'água abaixo do terreno", un: "m", tipo: "num", grupo: "Terreno", ajuda: "vazio = sem água" },
      { k: "camadas", rotulo: "Camadas abaixo da base: H Es γ (Cc e0 Cr σp)", tipo: "txt", ph: "3 20 18; 2 5 16 0,3 1,1; 5 40 19", grupo: "Terreno", ajuda: "H em m, Es em MPa, γ em kN/m³; Cc, e0, Cr e σp (kPa) só nas argilas" },
      { k: "admissivel", rotulo: "Recalque admissível", un: "mm", tipo: "num", grupo: "Critério", ajuda: "do projetista; vazio = só calcular" },
      { k: "alivio", rotulo: "Descontar o peso do solo escavado", tipo: "check", grupo: "Critério" }
    ],
    cargas: [
      { k: "B1", rotulo: "Sapata 1: lado B (na direção da vizinha)", un: "m", tipo: "num" }, { k: "L1", rotulo: "Sapata 1: lado L", un: "m", tipo: "num" }, { k: "N1", rotulo: "Sapata 1: carga N", un: "kN", tipo: "num" },
      { k: "B2", rotulo: "Sapata 2: lado B", un: "m", tipo: "num", ajuda: "opcional, para a distorção" }, { k: "L2", rotulo: "Sapata 2: lado L", un: "m", tipo: "num" }, { k: "N2", rotulo: "Sapata 2: carga N", un: "kN", tipo: "num" },
      { k: "dist", rotulo: "Distância entre os centros", un: "m", tipo: "num" }
    ],
    acoesCargas: [{ rotulo: "Usar a sapata selecionada no 3D", fn: usarSapataRecalque }],
    entrada: function (v) {
      var s = [{ B: num(v.B1, 0), L: num(v.L1, 0), N: num(v.N1, 0) }]; if (num(v.N2, 0) > 0) s.push({ B: num(v.B2, 0), L: num(v.L2, 0), N: num(v.N2, 0) });
      return { Df: num(v.Df, 0), NA: v.NA === "" || v.NA == null ? null : num(v.NA, null), alivio: !!v.alivio, admissivel: num(v.admissivel, 0), sapatas: s, dist: num(v.dist, 0), camadas: FQ().lerCamadas(v.camadas) };
    },
    calcular: function (e) { return FQ().calcular(e); },
    resumo: function (r) { return destaques(geoRecalque(r)); },
    detalhe: function (r) {
      return '<table class="nc-tab"><thead><tr><th>Sapata</th><th>Camada (m)</th><th>Δσ máx. (kPa)</th><th>Imediato (mm)</th><th>Adensamento (mm)</th></tr></thead><tbody>' +
        r.sapatas.map(function (s, i) { return s.camadas.map(function (c) { return "<tr><td>" + (i + 1) + "</td><td>" + fmt(c.de, 1) + "–" + fmt(c.ate, 1) + "</td><td>" + fmt(c.dsMax, 0) + "</td><td>" + fmt(c.imediato, 2) + "</td><td>" + fmt(c.adensamento, 2) + "</td></tr>"; }).join(""); }).join("") + "</tbody></table>";
    },
    figuras: function (r) { return dep("FundRecalqueDesenho", "./fundrecalquedesenho.js").figuras(r); },
    cena: cenaRecalque,
    memorial: function (r) {
      return { titulo: "Recalque de sapatas", tabela: null, secoes: [{ titulo: "Resultados", html: linhasHtml(geoRecalque(r)) }, { titulo: "Por camada", html: RECALQUE.detalhe(r) }], figuras: RECALQUE.figuras(r), quantitativos: [],
        fontes: ["Newmark, N. M. (1935), tensões sob área retangular.", "Terzaghi, K., teoria do adensamento.", "Bjerrum, L. (1963), limites de distorção."] };
    }
  };

  /* ------------------------------------------------------------ ESTACA CRAVADA PELO SPT */
  function sondagensDaObra() {
    var G = global.Gestao, S = global.Sondagem, out = [];
    if (!G || !G._sdRegs || !S) return out;
    try { G._sdRegs().forEach(function (reg) { S.normalizar(reg).furos.forEach(function (f) { out.push({ k: reg.id + "|" + f.id, rotulo: f.id + " — " + (reg.nome || "Sondagem"), furo: f }); }); }); } catch (e) { /* obra sem sondagem */ }
    return out;
  }
  function furoDe(v) {
    var FE = dep("FundEstaca", "./fundestaca.js"), k = String(v.furo || "");
    if (k && k !== "manual") { var a = sondagensDaObra().filter(function (x) { return x.k === k; })[0]; return a ? { ok: true, furo: a.furo } : { ok: false, motivo: "Este furo não está mais na obra: escolha outro." }; }
    return FE.furoManual({ spt: v.spt, camadas: v.camadas, na: v.na });
  }
  function corCamada(tipo) { var S = dep("Sondagem", "./sondagem.js"); return (S.TIPOS[tipo] || S.TIPOS.areia).cor; }
  function cenaEstaca(res) {
    var f = res.furo, D = res.d, L = (res.L || f.fim) * 100, barras = res.detalhe ? barrasDe(res.detalhe.posicoes, function () { return "base"; }) : [], R = Math.max(70, D * 3, (f.fim || 10) * 14), solidos = [], rot = [];
    (f.camadas || []).forEach(function (c) { solidos.push({ tipo: "prisma", base: [[-R, -R], [R, -R], [R, -D / 2 - 1], [-R, -D / 2 - 1]], y0: -c.ate * 100, y1: -c.de * 100, grupo: "solo", cor: corCamada(c.tipo) }); });
    solidos.push({ tipo: "cilindro", cx: 0, cz: 0, r: D / 2, y0: -L + (res.dBase ? res.dBase : 0), y1: 20, grupo: "concreto" });
    if (res.dBase) solidos.push({ tipo: "cilindro", cx: 0, cz: 0, r: res.dBase / 2, y0: -L, y1: -L + res.dBase, grupo: "concreto" });   /* base alargada da Franki */
    (f.spt || []).forEach(function (s) { rot.push({ x: R + 90, y: -s.prof * 100, z: -R, texto: fmt(s.prof, 0) + " m · N " + s.N }); });
    var cargas = [{ x: 0, y: 20, z: 0, texto: fmt(res.carga, 0) + " kN" }];
    return { solidos: solidos, barras: barras, solo: null, pressao: null, cargas: cargas, rotulos: rot, alturaPeca: L };
  }
  function ehMoldada(v) { return !!v.tipo && v.tipo !== "premoldada"; }
  var ESTACA = {
    id: "estaca", titulo: "Estacas pelo SPT",
    dados: [
      { k: "furo", rotulo: "Sondagem", tipo: "sel", grupo: "Boletim", padrao: "manual", opcoes: function () { return [["manual", "Digitar o boletim abaixo"]].concat(sondagensDaObra().map(function (x) { return [x.k, x.rotulo]; })); } },
      { k: "spt", rotulo: "N-SPT de cada metro (1 m, 2 m, …)", tipo: "txt", ph: "3 4 6 8 12 18", grupo: "Boletim", ajuda: "usado só quando \"Digitar\" está escolhido" },
      { k: "camadas", rotulo: "Camadas de solo", tipo: "txt", ph: "0-3 argila siltosa; 3-10 areia", grupo: "Boletim" },
      { k: "na", rotulo: "Nível d'água", un: "m", tipo: "num", grupo: "Boletim" },
      { k: "tipo", rotulo: "Tipo", tipo: "sel", grupo: "Estaca", padrao: "premoldada", opcoes: [["premoldada", "Cravada, pré-moldada"], ["helice", "Hélice contínua"], ["escavada", "Escavada sem fluido (trado)"], ["escavada_fluido", "Escavada com fluido estabilizante"], ["strauss", "Strauss"], ["franki", "Franki"], ["raiz", "Raiz"]] },
      { k: "d", rotulo: "Diâmetro da estaca", un: "cm", tipo: "num", grupo: "Estaca" },
      { k: "dBase", rotulo: "Diâmetro da base alargada", un: "cm", tipo: "num", grupo: "Estaca", se: function (v) { return v.tipo === "franki"; }, ajuda: "vazio = o do fuste" },
      { k: "FS", rotulo: "Fator de segurança global", tipo: "num", padrao: "2", grupo: "Estaca" },
      { k: "L", rotulo: "Comprimento", un: "m", tipo: "num", grupo: "Estaca", ajuda: "vazio = o primeiro que atende a carga" },
      { k: "semPonta", rotulo: "Desprezar a resistência de ponta", tipo: "check", grupo: "Estaca", se: ehMoldada },
      { k: "caa", rotulo: "Classe de agressividade", tipo: "sel", opcoes: [["I-II", "I ou II"], ["III-IV", "III ou IV"]], padrao: "I-II", grupo: "Concreto e aço", se: ehMoldada },
      { k: "phi", rotulo: "Barras longitudinais", un: "mm", tipo: "sel", opcoes: BIT.slice(2), padrao: "12.5", grupo: "Concreto e aço", se: ehMoldada },
      { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", grupo: "Concreto e aço", se: ehMoldada, ajuda: "vazio = 5" }
    ],
    cargas: [{ k: "carga", rotulo: "Carga na estaca (característica)", un: "kN", tipo: "num" }],
    entrada: function (v) { var fr = furoDe(v); return { furo: fr.ok ? fr.furo : null, motivoFuro: fr.ok ? "" : fr.motivo, tipo: v.tipo || "premoldada", d: num(v.d, 0), dBase: num(v.dBase, 0), carga: num(v.carga, 0), FS: num(v.FS, 2), L: num(v.L, 0), semPonta: ehMoldada(v) && !!v.semPonta, caa: v.caa || "I-II", phi: num(v.phi, 12.5), cob: v.cob === "" || v.cob == null ? null : num(v.cob, null) }; },
    calcular: function (e) { return dep("FundEstaca", "./fundestaca.js").calcular(e); },
    resumo: function (r) {
      var c = r.cap, lista = [["Diâmetro", fmt(r.d, 0) + " cm"], ["Comprimento", r.L == null ? "não atingida" : fmt(r.L, 2) + " m" + (r.Lauto ? " (mínimo)" : "")]];
      if (c) lista.push(["Capacidade admissível", fmt(c.Qadm, 0) + " kN"], ["Aoki-Velloso (ruptura)", fmt(c.aoki.Qu, 0) + " kN"], ["Décourt-Quaresma (ruptura)", fmt(c.decourt.Qu, 0) + " kN"], ["Décourt: PL/1,3 + PP/4", fmt(c.decourt.Qparcial, 0) + " kN"], ["Tração admissível", fmt(c.Qtracao, 0) + " kN"]);
      if (r.arm) lista.push(["Concreto", "C" + r.arm.fck + " · " + fmt(r.quantitativos.concretoM3, 2) + " m³ por estaca"], ["Armadura", r.arm.n + " Ø" + fmt(r.arm.phi, 1) + " em " + fmt(r.arm.comp, 1) + " m" + (r.arm.armada ? " (pelo cálculo)" : " (mínima)")], ["Aço", fmt(r.quantitativos.acoKg, 1) + " kg por estaca"]);
      var inteiros = r.curva.filter(function (p) { return Math.abs(p.L - Math.round(p.L)) < 1e-9; });
      return destaques(lista) + '<table class="nc-tab"><thead><tr><th>Ponta (m)</th><th>Aoki (kN)</th><th>Décourt (kN)</th><th>Admissível (kN)</th></tr></thead><tbody>' +
        inteiros.map(function (p) { return "<tr" + (p.critico ? ' class="nc-falha"' : "") + "><td>" + fmt(p.L, 0) + (p.critico ? "<small>solo crítico</small>" : "") + "</td><td>" + fmt(p.aoki, 0) + "</td><td>" + fmt(p.decourt, 0) + "</td><td>" + fmt(p.Qadm, 0) + "</td></tr>"; }).join("") + "</tbody></table>";
    },
    figuras: function (r) {
      var U = global.SondagemUI; if (!U) return [];
      var zmax = Math.ceil(r.furo.fim || 10);
      return [{ titulo: "Perfil e estaca", svg: U.perfilSVG(r.furo, r.classes, { zmax: zmax, estaca: r.L ? { L: r.L } : null, largura: 260, altura: 460 }).replace('width="100%"', 'width="260"') },
        { titulo: "Capacidade × profundidade", svg: U.curvaSVG(r.curva, { carga: r.carga, Lnec: r.nec.L, Lmax: zmax, critico: r.nec.primeiroCritico }).replace('width="100%"', 'width="420"') }];
    },
    detalhe: function (r) { return r.detalhe ? tabelaPos(r.detalhe.tabela) : ""; },
    cena: cenaEstaca,
    legenda3d: function (r) {
      return '<p class="nc-legenda">' + (r.classes || []).map(function (c) { return '<i style="width:14px;background:' + c.cor + '"></i> ' + fmt(c.de, 1) + "–" + fmt(c.ate, 1) + " m " + esc(c.descricao || "") + (c.critico ? " (crítico)" : ""); }).join(" · ") + "</p>";
    },
    memorial: function (r) {
      var c = r.cap;
      var tab = '<table class="t"><thead><tr><th class="n">Ponta (m)</th><th class="n">Aoki-Velloso (kN)</th><th class="n">Décourt-Quaresma (kN)</th><th class="n">Admissível (kN)</th></tr></thead><tbody>' + r.curva.filter(function (p) { return Math.abs(p.L - Math.round(p.L)) < 1e-9; }).map(function (p) { return "<tr" + (p.critico ? ' class="linha-falha"' : "") + '><td class="n">' + fmt(p.L, 0) + '</td><td class="n">' + fmt(p.aoki, 0) + '</td><td class="n">' + fmt(p.decourt, 0) + '</td><td class="n">' + fmt(p.Qadm, 0) + "</td></tr>"; }).join("") + "</tbody></table>";
      var bol = '<table class="t"><thead><tr><th class="n">Prof. (m)</th><th class="n">N-SPT</th></tr></thead><tbody>' + r.furo.spt.map(function (s) { return '<tr><td class="n">' + fmt(s.prof, 0) + '</td><td class="n">' + s.N + "</td></tr>"; }).join("") + "</tbody></table>";
      var PR = dep("FundEstaca", "./fundestaca.js").PROC[r.tipo || "premoldada"];
      return { titulo: "Estaca " + PR.nome + " — " + r.furo.id, tabela: r.detalhe ? r.detalhe.tabela : null, secoes: [{ titulo: "Sondagem", html: bol }, { titulo: "Capacidade por profundidade", html: tab + (c ? "<p>Adotado: L = " + fmt(r.L, 2) + " m, Qadm = " + fmt(c.Qadm, 1) + " kN (ponta em " + esc(c.camadaPonta || "-") + ").</p>" : "") }],
        figuras: ESTACA.figuras(r), quantitativos: r.L ? [["Comprimento por estaca", fmt(r.L, 2) + " m"]].concat(r.quantitativos ? [["Concreto por estaca", fmt(r.quantitativos.concretoM3, 3) + " m³"], ["Aço por estaca", fmt(r.quantitativos.acoKg, 1) + " kg"]] : []) : [], fontes: ["Aoki, N.; Velloso, D. A. (1975) e Décourt, L.; Quaresma, A. R. (1978/1996), com N até 50 e o critério PL/1,3 + PP/4 (UFPR, Capacidade de carga axial de fundações profundas; UFU, Análise da capacidade de carga de estacas).", "NBR 6122:2022, Tabela 4, como reproduzida no caderno de encargos da SUDECAP/PBH; limite de ponta da estaca escavada pelo projeto de revisão de 2018."] };
    },
    aplicarRotulo: "Usar no bloco sobre estacas",
    aplicar: function (r) {
      if (!r.cap || !(r.cap.Qadm > 0)) return { ok: false, msg: "Sem capacidade calculada para levar ao bloco." };
      var v = {}; try { v = JSON.parse(global.localStorage.getItem("raerp:fundacoes:bloco") || "{}") || {}; } catch (e) { v = {}; }
      v.Radm = txtNum(Math.floor(r.cap.Qadm)); v.dEstaca = txtNum(r.d); v.Lest = txtNum(r.L); v.tipoEstaca = !r.tipo || r.tipo === "premoldada" ? "premoldada" : "moldada";
      try { global.localStorage.setItem("raerp:fundacoes:bloco", JSON.stringify(v)); } catch (e2) { return { ok: false, msg: "Não consegui guardar os dados do bloco." }; }
      abrir(BLOCO);
      return { ok: true, msg: "Estaca levada ao bloco: Ø" + v.dEstaca + " cm, " + v.Lest + " m, " + v.Radm + " kN." };
    }
  };

  /* ------------------------------------------------------------ BLOCO SOBRE ESTACAS */
  function cenaBloco(res) {
    var d = res.dims, na = dep("NativArmadura", "./nativarmadura.js"), solidos = [{ tipo: "prisma", base: na.ret(d.Bx + 10, d.Wz + 10), y0: -d.lastro, y1: 0, grupo: "lastro" }];
    res.detalhe.concreto.forEach(function (c, i) {
      if (c.tipo === "cilindro") solidos.push({ tipo: "cilindro", cx: c.cx, cz: c.cz, r: c.r, y0: c.y0, y1: c.y1, grupo: "concreto" });
      else solidos.push({ tipo: "prisma", base: c.base, y0: c.y0, y1: c.y1, grupo: i === 0 ? "concreto" : "pilar" });
    });
    var fundo = res.detalhe.concreto.filter(function (c) { return c.tipo === "cilindro"; })[0], vis = fundo ? -fundo.y0 : 90;
    return { solidos: solidos, barras: barrasDe(res.detalhe.posicoes, function (p) { return /espera|estribo das esperas/.test(p.nome) ? "pilar" : "base"; }),
      solo: { x: d.Bx / 2 + 60, z: d.Wz / 2 + 60, y: d.h + 30, prof: vis + 55 }, pressao: null,   /* fundo abaixo das setas das estacas */
      cargas: [{ x: 0, y: d.h + 40, z: 0, texto: "N = " + fmt(res.entradaN, 0) + " kN" }].concat(res.estacas.map(function (e) { return { x: e.u, y: -vis, z: e.w, texto: fmt(e.R, 0) + " kN", sobe: true }; })),
      alvoY: d.h / 2, alturaPeca: d.h };
  }
  var BLOCO = {
    id: "bloco", titulo: "Bloco sobre estacas",
    dados: [
      { k: "ap", rotulo: "Pilar: lado ap (direção A)", un: "cm", tipo: "num", grupo: "Pilar" }, { k: "bp", rotulo: "Pilar: lado bp (direção B)", un: "cm", tipo: "num", grupo: "Pilar" },
      { k: "phiPilar", rotulo: "Bitola do pilar", un: "mm", tipo: "sel", opcoes: BIT.slice(2), padrao: "12.5", grupo: "Pilar" }, { k: "nPilar", rotulo: "Nº de barras do pilar", tipo: "num", grupo: "Pilar", ajuda: "para desenhar as esperas" },
      { k: "gancho", rotulo: "Barras do pilar com gancho", tipo: "check", padrao: true, grupo: "Pilar" },
      { k: "tipoEstaca", rotulo: "Estaca", tipo: "sel", opcoes: [["premoldada", "Pré-moldada"], ["moldada", "Moldada no local"]], padrao: "premoldada", grupo: "Estaca" },
      { k: "dEstaca", rotulo: "Diâmetro", un: "cm", tipo: "num", grupo: "Estaca" },
      { k: "Radm", rotulo: "Carga admissível de uma estaca", un: "kN", tipo: "num", grupo: "Estaca", ajuda: "do laudo, da sondagem ou do fabricante" },
      { k: "Lest", rotulo: "Comprimento", un: "m", tipo: "num", grupo: "Estaca", ajuda: "para o quantitativo e o modelo" },
      { k: "nEstacas", rotulo: "Número de estacas", tipo: "sel", opcoes: [["0", "Automático"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"]], padrao: "0", grupo: "Estaca" },
      { k: "esp", rotulo: "Espaçamento entre eixos", un: "cm", tipo: "num", grupo: "Estaca", ajuda: "vazio = mínimo (2,5 Ø pré-moldada; 3 Ø moldada; com 5 estacas, até a do meio)" },
      { k: "fck", rotulo: "Concreto fck", un: "MPa", tipo: "sel", opcoes: [["20", "C20"], ["25", "C25"], ["30", "C30"], ["35", "C35"], ["40", "C40"]], padrao: "25", grupo: "Materiais" },
      { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "4", grupo: "Materiais" },
      { k: "h", rotulo: "Altura do bloco", un: "cm", tipo: "num", grupo: "Cálculo", ajuda: "vazio = calcular pela inclinação da biela" },
      { k: "kmaj", rotulo: "Kmaj (peso do bloco e solo)", tipo: "num", grupo: "Cálculo", ajuda: "vazio = 1,10" }
    ],
    cargas: [
      { k: "N", rotulo: "Carga vertical característica N", un: "kN", tipo: "num" },
      { k: "MA", rotulo: "Momento na direção A", un: "kN·m", tipo: "num", ajuda: "carrega mais as estacas do lado +A" }, { k: "MB", rotulo: "Momento na direção B", un: "kN·m", tipo: "num" },
      { k: "HA", rotulo: "Força horizontal em A", un: "kN", tipo: "num", ajuda: "no topo do bloco" }, { k: "HB", rotulo: "Força horizontal em B", un: "kN", tipo: "num" }
    ],
    acoesDados: [{ rotulo: "Usar a peça selecionada no 3D", fn: usarSelecao }],
    acoesCargas: [{ rotulo: "Puxar do cálculo da estrutura", fn: puxarCargas }],
    entrada: function (v) {
      return { pilar: { ap: num(v.ap, 0), bp: num(v.bp, 0), phi: num(v.phiPilar, 12.5), gancho: !!v.gancho, n: num(v.nPilar, 0) },
        cargas: { N: num(v.N, 0), MA: num(v.MA, 0), MB: num(v.MB, 0), HA: num(v.HA, 0), HB: num(v.HB, 0) },
        estaca: { tipo: v.tipoEstaca || "premoldada", d: num(v.dEstaca, 0), Radm: num(v.Radm, 0), L: num(v.Lest, 0), n: num(v.nEstacas, 0), e: num(v.esp, 0) },
        mat: { fck: num(v.fck, 25), cob: num(v.cob, 4) }, geo: { h: num(v.h, 0) }, opc: { kmaj: v.kmaj === "" || v.kmaj == null ? null : num(v.kmaj, null) } };
    },
    calcular: function (e) { var r = dep("FundBloco", "./fundbloco.js").calcular(e); if (r.ok) r.entradaN = e.cargas.N; return r; },
    resumo: function (r) {
      var d = r.dims, q = r.quantitativos, tir = r.detalhe.tabela ? r.detalhe.tabela.linhas.filter(function (l) { return l.nome.indexOf("tirante") === 0; }) : [];
      var lista = [["Estacas", r.n + " × Ø" + fmt(d.de, 0) + " cm"], ["Bloco A × B × h", d.Bx + " × " + d.Wz + " × " + d.h + " cm"], ["Altura útil d", fmt(d.d, 0) + " cm"], ["Estaca mais carregada", fmt(r.Rmax, 0) + " / " + fmt(r.Radm, 0) + " kN"]];
      if (r.biela) lista.push(["Ângulo da biela", fmt(r.biela.alfa, 1) + "°"]);
      tir.forEach(function (l) { lista.push([l.nome.replace("tirante ", "Tirante "), l.qtd + " Ø" + fmt(l.phi, l.phi % 1 ? 1 : 0)]); });
      lista.push(["Concreto do bloco", fmt(q.concretoM3, 2) + " m³"], ["Aço do bloco", fmt(q.acoKg, 1) + " kg"]);
      if (q.estacasM) lista.push(["Estacas", fmt(q.estacasM, 1) + " m"]);
      return destaques(lista) + '<table class="nc-tab"><thead><tr><th>Estaca</th><th>x (cm)</th><th>z (cm)</th><th>Carga (kN)</th></tr></thead><tbody>' +
        r.estacas.map(function (e, i) { return "<tr><td>E" + (i + 1) + "</td><td>" + fmt(e.u, 0) + "</td><td>" + fmt(e.w, 0) + "</td><td>" + fmt(e.R, 1) + "</td></tr>"; }).join("") + "</tbody></table>";
    },
    detalhe: function (r) { return tabelaPos(r.detalhe.tabela); },
    figuras: function (r) { var F = dep("FundBlocoDesenho", "./fundblocodesenho.js"); return [{ titulo: "Planta com a carga em cada estaca", svg: F.planta(r) }, { titulo: "Corte com bielas e tirante", svg: F.corte(r) }]; },
    cena: cenaBloco,
    legenda3d: function () { return '<p class="nc-vazio">Setas de baixo: carga em cada estaca. Estacas cortadas para caber na cena.</p>'; },
    memorial: function (r) {
      var D = dep("FundDados", "./funddados.js"), d = r.dims, q = r.quantitativos, b = r.biela;
      function ficha(l) { return '<table class="t ficha"><tbody>' + l.map(function (x) { return "<tr><td>" + x[0] + "</td><td>" + x[1] + "</td></tr>"; }).join("") + "</tbody></table>"; }
      var secoes = [{ titulo: "Geometria", html: ficha([["Bloco A × B × h", d.Bx + " × " + d.Wz + " × " + d.h + " cm"], ["Altura útil d / d'", fmt(d.d, 1) + " / " + fmt(d.dL, 1) + " cm (faixa da fonte " + fmt(d.faixaD[0], 1) + " a " + fmt(d.faixaD[1], 1) + ")"], ["Pilar ap × bp", d.ap + " × " + d.bp + " cm"], ["Estacas", r.n + " × Ø" + fmt(d.de, 0) + " cm, e = " + fmt(d.e, 0) + " cm"]]) },
        { titulo: "Carga nas estacas", html: '<table class="t"><thead><tr><th>Estaca</th><th class="n">x (cm)</th><th class="n">z (cm)</th><th class="n">R (kN)</th></tr></thead><tbody>' + r.estacas.map(function (e, i) { return "<tr><td>E" + (i + 1) + '</td><td class="n">' + fmt(e.u, 0) + '</td><td class="n">' + fmt(e.w, 0) + '</td><td class="n">' + fmt(e.R, 1) + "</td></tr>"; }).join("") + "</tbody></table><p>Nd = γf·n·Rmáx = " + fmt(r.Nd, 0) + " kN.</p>" }];
      if (b) secoes.push({ titulo: "Bielas", html: ficha([["α", fmt(b.alfa, 2) + "°"], ["σ junto ao pilar / limite", fmt(b.sigPil, 1) + " / " + fmt(b.limPil, 1) + " MPa"], ["σ junto à estaca / limite", fmt(b.sigEst, 1) + " / " + fmt(b.limEst, 1) + " MPa"]]) });
      var t = r.tirantes, linhas = t.principais.map(function (p) { return ["Tirante " + p.nome, fmt(p.As, 2) + " cm²"]; });
      if (t.fretagem != null) linhas.push(["Fretagem (estribos horizontais)", fmt(t.fretagem, 2) + " cm²"]);
      if (t.suspensao != null) linhas.push(["Suspensão total / por face", fmt(t.suspensao, 2) + " / " + fmt(t.suspensaoFace, 2) + " cm²"]);
      if (t.malha != null) linhas.push(["Malha inferior (cada direção)", fmt(t.malha, 2) + " cm²"]);
      if (t.superior != null) linhas.push(["Armadura superior", fmt(t.superior, 2) + " cm²"]);
      if (t.peleFace != null) linhas.push(["Pele", fmt(t.peleFace, 2) + " " + t.peleModo]);
      secoes.push({ titulo: "Armaduras calculadas", html: ficha(linhas) });
      return { titulo: "Bloco sobre " + r.n + " estaca(s)", tabela: r.detalhe.tabela, secoes: secoes, figuras: BLOCO.figuras(r),
        quantitativos: [["Concreto do bloco", fmt(q.concretoM3, 3) + " m³"], ["Lastro de concreto magro", fmt(q.lastroM3, 3) + " m³"], ["Fôrma", fmt(q.formaM2, 2) + " m²"], ["Aço do bloco (sem perdas)", fmt(q.acoKg, 1) + " kg"]].concat(q.estacasM ? [["Estacas", fmt(q.estacasM, 1) + " m (" + fmt(q.concretoEstacasM3, 2) + " m³)"]] : []),
        fontes: D ? Object.keys(D.fontes).map(function (k) { return D.fontes[k]; }) : [] };
    },
    aplicar: function (r, vals) {
      if (!(r.dims.L > 0)) return { ok: false, msg: "Informe o comprimento da estaca para levar o bloco ao modelo." };
      return levar(dep("FundPonte", "./fundponte.js").opBloco, r, vals, "Bloco " + r.dims.Bx + " × " + r.dims.Wz + " × " + r.dims.h + " cm sobre " + r.n + " estaca(s)");
    }
  };

  /* ------------------------------------------------------------ ARMADURAS PARAMÉTRICAS (pilar, viga, laje, estaca) */
  var TIPOS_A = [["pilar", "Pilar"], ["viga", "Viga"], ["laje", "Laje maciça"], ["estaca", "Estaca"]];
  var ARMADURAS = {
    id: "armaduras", titulo: "Armaduras paramétricas",
    dados: [
      { k: "peca", rotulo: "Peça", tipo: "sel", opcoes: TIPOS_A, padrao: "pilar" },
      { k: "b", rotulo: "b / bw / lx / diâmetro", un: "cm", tipo: "num", padrao: "20" }, { k: "h", rotulo: "h / ly", un: "cm", tipo: "num", padrao: "40", ajuda: "pilar e viga: altura da seção; laje: vão ly" },
      { k: "L", rotulo: "Comprimento / altura / espessura", un: "cm", tipo: "num", padrao: "280", ajuda: "pilar: altura; viga: vão; laje: espessura; estaca: comprimento" },
      { k: "cob", rotulo: "Cobrimento", un: "cm", tipo: "num", padrao: "2,5" },
      { k: "phi", rotulo: "Bitola principal", un: "mm", tipo: "sel", opcoes: BIT, padrao: "12.5" }, { k: "n1", rotulo: "Barras (face b / inferior / total)", tipo: "num", padrao: "2" }, { k: "n2", rotulo: "Barras (face h / superior)", tipo: "num", padrao: "3" },
      { k: "phiT", rotulo: "Bitola do estribo / distribuição", un: "mm", tipo: "sel", opcoes: [["5", "5"]].concat(BIT.slice(0, 3)), padrao: "5" }, { k: "s", rotulo: "Espaçamento", un: "cm", tipo: "num", padrao: "15" }
    ],
    cargas: [],
    entrada: function (v) { return { peca: v.peca || "pilar", b: num(v.b, 20), h: num(v.h, 40), L: num(v.L, 280), cob: num(v.cob, 2.5), phi: num(v.phi, 12.5), n1: num(v.n1, 2), n2: num(v.n2, 3), phiT: num(v.phiT, 5), s: num(v.s, 15) }; },
    calcular: function (e) {
      var NA = dep("NativArmadura", "./nativarmadura.js"), NC = dep("NativCalc", "./nativcalc.js"), f;
      if (!(e.b > 0 && e.h > 0 && e.L > 0 && e.s > 0)) return NC.invalido("armaduras", "Informe as dimensões e o espaçamento.");
      if (e.peca === "viga") f = NA.viga({ bw: e.b, h: e.h, vao: e.L, apoio: e.b, cob: e.cob, nInf: e.n1, phiInf: e.phi, nSup: e.n2, phiSup: e.phi, phiT: e.phiT, s: e.s });
      else if (e.peca === "laje") f = NA.laje({ lx: e.b, ly: e.h, h: e.L, cob: e.cob, phiX: e.phi, sX: e.s, phiY: e.phi, sY: e.s });
      else if (e.peca === "estaca") f = NA.estaca({ d: e.b, comp: e.L, cob: e.cob, nBarras: e.n1, phi: e.phi, phiT: e.phiT, passo: e.s });
      else f = NA.pilar({ b: e.b, h: e.h, altura: e.L, cob: e.cob, phi: e.phi, nx: e.n1, nz: e.n2, phiT: e.phiT, s: e.s });
      var R = NC.novo("armaduras");
      R.aviso("Geometria de armadura para desenho e quantitativo: não é dimensionamento. A armadura vem do cálculo da peça.");
      var r = R.fechar({ assinatura: NC.assinatura(e), familia: f, peca: e.peca });
      r.situacao = "Só desenho e quantitativo"; /* cinza do contrato: nada foi verificado, e a tela diz o que é */
      return r;
    },
    resumo: function (r) { var f = r.familia; return destaques([["Aço (sem perdas)", fmt(f.tabela.totalKg, 1) + " kg"], ["Concreto", fmt(f.volumeM3, 3) + " m³"], ["Taxa", fmt(f.taxaKgM3, 0) + " kg/m³"]]) + tabelaPos(f.tabela); },
    detalhe: function (r) { return tabelaPos(r.familia.tabela); },
    cena: function (r) {
      var f = r.familia, s = f.concreto[0], alt = s.y1, ext = s.tipo === "cilindro" ? s.r : Math.max.apply(null, s.base.map(function (p) { return Math.max(Math.abs(p[0]), Math.abs(p[1])); }));
      return { solidos: [{ tipo: s.tipo, base: s.base, r: s.r, cx: s.cx, cz: s.cz, y0: s.y0, y1: s.y1, grupo: "concreto" }], barras: barrasDe(f.posicoes), alvoY: alt / 2, alturaPeca: alt, cargas: [],
        solo: { x: ext + 40, z: ext + 40, y: 0, prof: 5 } };
    },
    memorial: function (r) { return { titulo: "Armadura — " + r.peca, tabela: r.familia.tabela, secoes: [], figuras: [], quantitativos: [["Concreto", fmt(r.familia.volumeM3, 3) + " m³"], ["Aço (sem perdas)", fmt(r.familia.tabela.totalKg, 1) + " kg"]], fontes: [] }; }
  };

  function abrir(f) {
    if (!liberada()) { try { global.BimShell.status("A disciplina Estrutura não está liberada nesta licença."); } catch (e) { /* sem barra */ } return null; }
    return global.NativCalcUI ? global.NativCalcUI.abrir(f) : null;
  }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg) return false;
    R.acrescentar("estrutura", "Estrutura", "Fundações e armaduras", [
      { id: "fund-sapata", rotulo: "Sapata\nisolada", icone: "calculadora", grande: true, dica: "Dimensiona a sapata isolada (área pelo σadm, rigidez, flexão CEB-70 ou bielas, excentricidade, punção, estabilidade), mostra a armadura e a pressão no solo em 3D, gera o memorial e leva ao modelo. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "fund-bloco", rotulo: "Bloco sobre\nestacas", icone: "calculadora", grande: true, dica: "Bloco de 1 a 6 estacas: carga em cada estaca, altura pela inclinação da biela (Blévot), tensões, tirantes, armaduras complementares e ancoragem, com 3D, memorial e modelo. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "fund-corrida", rotulo: "Sapata corrida\ne associada", icone: "calculadora", grande: true, dica: "Sapata corrida sob parede, sapata de divisa com viga de equilíbrio e sapata associada de dois pilares: dimensionamento, armadura em 3D, desenhos, diagramas e memorial." },
      { id: "fund-baldrame", rotulo: "Baldrame", icone: "calculadora", grande: true, dica: "Viga baldrame contínua: cargas da parede, momentos e cortantes com cargas alternadas, armadura em 3D, elevação, memorial e a seção levada ao modelo. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "fund-tubulao", rotulo: "Tubulão", icone: "calculadora", grande: true, dica: "Tubulão a céu aberto: fuste e base alargada (circular ou falsa elipse) pelo σadm, limites da NR-18 e da NBR 6122, arranque, 3D, desenhos e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "fund-radier", rotulo: "Radier", icone: "calculadora", grande: true, dica: "Radier retangular sobre base elástica: pressão no solo, recalque, momentos, malhas e reforços, punção, mapas de cores, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "fund-recalque", rotulo: "Recalque", icone: "calculadora", grande: true, dica: "Recalque imediato e por adensamento de uma ou duas sapatas, em camadas de solo, com distorção, 3D do perfil e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." },
      { id: "fund-estaca", rotulo: "Estaca\npelo SPT", icone: "calculadora", grande: true, dica: "Estaca cravada: comprimento e capacidade por Aoki-Velloso e Décourt-Quaresma a partir do boletim SPT (da obra ou digitado), com 3D do perfil, memorial e envio ao bloco. Estimativa — confirmar com prova de carga." },
      { id: "nativ-armaduras", rotulo: "Armaduras\nparamétricas", icone: "estrutura", grande: true, dica: "Pilar, viga, laje e estaca: armadura em 3D, tabela de aço e peso a partir das medidas e bitolas informadas." }]);
    reg["fund-sapata"] = function () { abrir(SAPATA); return true; };
    reg["fund-bloco"] = function () { abrir(BLOCO); return true; };
    reg["fund-corrida"] = function () { abrir(CORRIDA); return true; };
    reg["fund-baldrame"] = function () { abrir(BALDRAME); return true; };
    reg["fund-tubulao"] = function () { abrir(TUBULAO); return true; };
    reg["fund-radier"] = function () { abrir(RADIER); return true; };
    reg["fund-recalque"] = function () { abrir(RECALQUE); return true; };
    reg["fund-estaca"] = function () { abrir(ESTACA); return true; };
    reg["nativ-armaduras"] = function () { abrir(ARMADURAS); return true; };
    /* as peças especiais de concreto entram pela mesma porta (js/concespui.js) */
    if (global.ConcEspUI) global.ConcEspUI.registrar(reg);
    return true;
  }

  var FundUI = { usarCorrida: usarCorrida, inverterPar: inverterPar, cargasCorrida: cargasCorrida, aplicarCorrida: aplicarCorrida, RECALQUE: RECALQUE, cenaRecalque: cenaRecalque, usarSapataRecalque: usarSapataRecalque, RADIER: RADIER, cenaRadier: cenaRadier, usarRadier: usarRadier, TUBULAO: TUBULAO, cenaTubulao: cenaTubulao, BALDRAME: BALDRAME, cenaBaldrame: cenaBaldrame, usarBaldrames: usarBaldrames, SAPATA: SAPATA, BLOCO: BLOCO, CORRIDA: CORRIDA, ESTACA: ESTACA, cenaCorrida: cenaCorrida, cenaEstaca: cenaEstaca, ARMADURAS: ARMADURAS, cenaSapata: cenaSapata, cenaBloco: cenaBloco, registrar: registrar, abrir: abrir, contexto: CTX, usarSelecao: usarSelecao, puxarCargas: puxarCargas };
  global.FundUI = FundUI;
  if (typeof module !== "undefined" && module.exports) module.exports = FundUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
