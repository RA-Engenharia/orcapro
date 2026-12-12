/* =====================================================================
 * infponteui.js — TELA DAS PONTES E PONTILHÕES (INF-14 parte 1, NativBIM Infra). Fiação fina sobre os motores js/infponte.js (op, geometria, quantitativos), js/infpontecarga.js (ações),
 * js/infpontedados.js (fontes), js/infpontememorial.js e js/infpontepranchas.js. Nada é calculado aqui.
 *
 * O QUE ESTÁ AQUI
 *   · O BOTÃO "Ponte" (aba Infraestrutura › Pontes) abre a JANELA "Pontes e pontilhões" (js/infjanela.js: arrastar, ampliar, minimizar, abrir em outra janela; o desenho redesenha ao redimensionar).
 *   · O TRECHO: nasce do eixo e do greide do projeto (js/infeixoui.js) a partir da estaca inicial e dos vãos (editáveis, eixo a eixo); sem eixo, um trecho reto (x, z, azimute, cota, rampa).
 *     O perfil do terreno sob o eixo é amostrado da superfície do projeto (cota da base do pilar/encontro = terreno − embutimento, ou a cota informada).
 *   · As PEÇAS, os APOIOS, o GABARITO sob a ponte e as PREMISSAS DE CARGA (valor em branco = padrão da fonte, mostrado como dica; tudo editável).
 *   · CRIAR / ATUALIZAR / APAGAR (op infPonte), MEMORIAL (HTML com os gráficos) e PRANCHAS (PDF A1).
 *   · O 3D (todas as peças) e a PLANTA (bordas do tabuleiro, apoios e encontros).
 * ⚠ O programa NÃO assume carga móvel, CIA, folga de gabarito nem preço: tudo que não tem fonte conferida vai marcado e o resultado sai "NÃO VERIFICADO CONTRA A NORMA".
 * ES5 (js/): a conta toda é dos motores (rodam no Node: tools/test-infponte*.js).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function IP() { return dep("InfPonte", "./infponte.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fm(v, c) { return v != null && v !== "" && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function sv(v) { return v == null || (typeof v === "number" && !isFinite(v)) ? "" : String(v).replace(".", ","); }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }
  function estado() { var b = global.BIM, e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  var SN = [["", "(padrão)"], ["true", "sim"], ["false", "não"]];
  /* [bloco, chave, rótulo, largura, dica, lista] — em branco = padrão do motor (js/infponte.js PADRAO), mostrado como dica */
  var GRUPOS = [
    { tit: "2. Seção transversal do tabuleiro", c: [["secao", "larguraPista", "Largura da pista (m)", 64], ["secao", "nFaixas", "Faixas", 44], ["secao", "passeioEsq", "Passeio esq. (m)", 60], ["secao", "passeioDir", "Passeio dir. (m)", 60], ["secao", "barreira", "Barreira", 100, "", [["", "(New Jersey)"], ["newjersey", "New Jersey"], ["guardacorpo", "guarda-rodas leve"], ["nenhuma", "nenhuma"]]], ["secao", "barreiraLarg", "Barreira larg. (m)", 60], ["secao", "barreiraAlt", "Barreira alt. (m)", 60], ["secao", "decl", "Declividade (%)", 56], ["secao", "ePav", "Pavimento e (m)", 56], ["secao", "hLaje", "Laje h (m)", 50],
      ["secao", "nLong", "Longarinas", 56, "", null, "naoLaje"], ["secao", "espac", "Espaçamento (m; 0 = automático)", 70, "", null, "naoLaje"], ["secao", "nTransvInter", "Transv. intermed.", 60, "", null, "naoLaje"], ["secao", "transvB", "Transv. b (m)", 56, "", null, "naoLaje"], ["secao", "transvH", "Transv. h (m; 0 = 0,8·h viga)", 70, "", null, "naoLaje"],
      ["viga", "h", "Viga h (m; 0 = L/15 ou L/20)", 76, "Altura da longarina: 0 = regra prática do projetista (editável).", null, "naoLaje"], ["viga", "bs", "Mesa sup. b (m)", 56, "", null, "naoLaje"], ["viga", "ts", "Mesa sup. t (m)", 56, "", null, "naoLaje"], ["viga", "bi", "Mesa inf. b (m)", 56, "", null, "naoLaje"], ["viga", "ti", "Mesa inf. t (m)", 56, "", null, "naoLaje"], ["viga", "tw", "Alma (m)", 50, "", null, "naoLaje"],
      ["laje", "h", "Laje maciça h (m; 0 = L/20)", 76, "", null, "soLaje"]] },
    { tit: "3. Apoios, encontros e pilares", c: [["apoio", "a", "Aparelho a (m)", 56], ["apoio", "b", "Aparelho b (m)", 56], ["apoio", "t", "Aparelho t (m)", 56], ["apoio", "afast", "Afast. do eixo do apoio (m)", 76], ["junta", "abertura", "Junta (m)", 50],
      ["encontro", "bT", "Encontro: parede (m)", 66], ["encontro", "eCortina", "Cortina e (m)", 56], ["encontro", "alaComp", "Ala comp. (m)", 56], ["encontro", "alaEsp", "Ala e (m)", 50], ["encontro", "ltr", "Laje transição (m)", 66], ["encontro", "eTr", "Laje trans. e (m)", 62], ["encontro", "embut", "Encontro: embutimento (m)", 76],
      ["pilar", "forma", "Pilar", 80, "", [["", "(circular)"], ["circular", "circular"], ["retangular", "quadrado"]]], ["pilar", "D", "Pilar D (m)", 50], ["pilar", "nPil", "Pilares por eixo (0 = auto)", 70], ["pilar", "bT", "Travessa b (m)", 56], ["pilar", "hT", "Travessa h (m)", 56], ["pilar", "balancoTrav", "Balanço da travessa (m)", 70], ["pilar", "embut", "Pilar: embutimento (m)", 70]] },
    { tit: "4. Gabarito sob a ponte (premissa do projetista, com a fonte)", c: [["gabarito", "tipo", "Referência", 130, "", [["nenhum", "sem verificação"], ["agua", "nível d'água de projeto"], ["via", "greide da via inferior"]]], ["gabarito", "cota", "Cota de referência (m)", 76], ["gabarito", "folga", "Folga mínima (m)", 66], ["gabarito", "fonte", "Fonte da folga", 220, "Documento e página; a norma não está na biblioteca."]] },
    { tit: "5. Cargas e premissas (em branco = padrão da fonte)", c: [["premissas", "gammaC", "γ concreto kN/m³", 64], ["premissas", "gammaAco", "γ aço kN/m³", 60], ["premissas", "gammaPav", "γ pavimento kN/m³", 64], ["premissas", "recap", "Recapeamento kN/m²", 66], ["premissas", "precast", "Longarina pré-moldada", 90, "", SN], ["premissas", "agrupar", "Permanentes agrupadas", 90, "", SN], ["premissas", "cia", "CIA", 70, "", SN], ["premissas", "nFaixasCNF", "Faixas no CNF (0 = nº de faixas)", 76],
      ["carga", "P", "Carga por roda P (kN)", 70], ["carga", "entreRodas", "Entre rodas (m)", 56], ["carga", "entreEixos", "Entre eixos (m)", 56], ["carga", "faixaLarg", "Faixa do veículo larg. (m)", 70], ["carga", "faixaComp", "Faixa comp. (m)", 56], ["carga", "pPista", "Multidão pista kN/m²", 66], ["carga", "pPasseio", "Multidão passeio kN/m²", 70], ["carga", "ciaValor", "CIA valor", 50], ["carga", "ciaDist", "CIA dist. (m)", 56], ["carga", "civConstante", "CIV p/ L<10 m", 56], ["carga", "majorarPasseio", "Multidão do passeio majorada (CIV·CNF·CIA)", 110, "Padrão: sim (premissa conservadora). 'não' soma a multidão do passeio sem majorar.", SN]] },
    { tit: "6. Armadura e verificação (parte 2: ELU, ELS, fadiga, tabela de aço)", c: [["arm", "fck", "fck (MPa)", 50, "Padrão 35 MPa (premissa do projetista, NÃO conferida)."], ["arm", "fyk", "fyk (MPa)", 50], ["arm", "caa", "CAA (1 a 4)", 50, "Classe de agressividade: define cobrimento e limite de fissura (NBR 6118 Tabelas 6.1, 7.2 e 13.4). Padrão III (premissa)."],
      ["arm", "controleRigoroso", "Cobrimento: controle rigoroso", 100, "", SN], ["arm", "modeloCis", "Cisalhamento", 90, "", [["", "(modelo I)"], ["I", "modelo I (θ = 45°)"], ["II", "modelo II (θ livre)"]]], ["arm", "theta", "θ do modelo II (°)", 60, "30° a 45° (17.4.2.3)"],
      ["arm", "tMeses", "Idade da carga (meses)", 70, "Flecha diferida (fluência): idade em que a carga permanente passa a atuar; padrão 70 (NBR 6118)."], ["arm", "t0Meses", "Idade da 1ª carga, t0 (meses)", 70, "Fluência: Δξ = ξ(t) − ξ(t0). Padrão 1 mês (premissa NÃO conferida)."], ["arm", "kConcLaje", "Concentração do pontilhão de laje", 90, "Só pontilhão de laje: 1 = média pela largura (NÃO conservador para a roda).", null, "soLaje"], ["arm", "lajeBef", "Largura efetiva da roda na laje (m; 0 = b'+0,5ℓef)", 120, "", null, "naoLaje"]] },
    { tit: "7. Obra e canteiro 4D (duração SÓ da produtividade informada; 0 = não informada)", c: [["obra", "dataIni", "Data de início (AAAA-MM-DD)", 100], ["obra", "diasSemana", "Dias úteis por semana", 70], ["obra", "diasCanteiro", "Canteiro (dias)", 60], ["obra", "diasFundApoio", "Fundação por apoio (dias)", 80],
      ["obra", "prodEncontro", "Encontro (m³/dia)", 70], ["obra", "prodPilar", "Pilares (m³/dia)", 66], ["obra", "prodAparelho", "Aparelhos (un/dia)", 70], ["obra", "prodPremold", "Pré-moldagem (m³/dia por pista)", 100], ["obra", "prodLanc", "Lançamento (longarinas/dia)", 90], ["obra", "prodTransv", "Transversina (m³/dia)", 76],
      ["obra", "prodLaje", "Laje (m³/dia)", 60], ["obra", "prodBarreira", "Barreira (m/dia)", 64], ["obra", "prodPav", "Pavimento (m²/dia)", 70], ["obra", "prodJunta", "Junta (m/dia)", 56], ["obra", "diasCura", "Cura da laje (dias)", 66], ["obra", "diasAterro", "Aterro do encontro (dias)", 80, "Aterro compactado atrás de cada encontro; a laje de transição só entra depois dele."], ["obra", "diasDesmob", "Desmobilização (dias)", 80],
      ["obra", "pistas", "Pistas de pré-moldagem", 70], ["obra", "larguraPista", "Largura da pista (m)", 70], ["obra", "guindRaio", "Guindaste: raio (m)", 70, "Em branco/0 = o círculo não é desenhado."], ["obra", "guindCap", "Guindaste: capacidade no raio (t)", 100, "A tabela de carga do guindaste não está no programa: informe o valor do fabricante no raio informado."]] }
  ];
  function formVazio() { return { nome: "", tipo: "vigas", modo: "eixo", eixoId: "", sIni: "", vaos: "20; 20", x0: "0", z0: "0", az: "0", y0: "", rampa: "0", cotasBase: "" }; }

  var InfPonteUI = {
    _ui: null, _painel: null, _id: null, _f: formVazio(), _msg: [], _canvas: null, _ultimoMemorial: null, _ultimasPranchas: null,
    ativo: previa,
    _doc: function () { return (this._painel && this._painel.ownerDocument) || (typeof document !== "undefined" ? document : null); },
    _el: function (tag, at, filhos) {
      var d = this._doc(), e = d.createElement(tag), k;
      if (at) for (k in at) { if (k === "style") e.style.cssText = at[k]; else if (k === "texto") e.textContent = at[k]; else if (k.indexOf("on") === 0) e[k] = at[k]; else e.setAttribute(k, at[k]); }
      arr(filhos).forEach(function (f) { if (f == null) return; e.appendChild(typeof f === "string" ? d.createTextNode(f) : f); });
      return e;
    },
    _ops: function () { var b = global.BIM; try { return b && b.editarOps ? b.editarOps() : []; } catch (e) { return []; } },
    _enviar: function (o) { var b = global.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(o); return !!(b && b.instOp && b.instOp(o)); },
    _baixar: function (nome, dados, mime) { if (this._ui && this._ui._baixarArq) return this._ui._baixarArq(nome, dados, mime); return false; },
    novoId: function () { return "pnt" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },
    contar: function (st) { return arr(st && st.pontes).filter(function (e) { return e && e.ok; }).length; },

    /* ---------------- fita */
    registrar: function (reg, ui) {
      this._ui = ui; var self = this, Rb = global.BimRibbon;
      if (!reg || !previa() || !IP()) return false;
      if (Rb && Rb.acrescentar) /* ⚠ a lista vai escrita aqui: o tools/test-bimdisciplinas.js lê os `acrescentar(` do código-fonte para saber que o comando existe */ Rb.acrescentar("massa-terreno", "Massa e terreno", "Ponte", [{ id: "inf-ponte-abrir", rotulo: "Ponte", icone: "tabela", grande: true, dica: "Ponte e pontilhão (obra de arte especial): vãos editáveis ao longo do eixo e do greide, longarinas e laje (ou laje maciça), encontros, pilares, aparelhos de apoio, barreiras, juntas, gabarito sob a ponte, trem-tipo com linhas de influência e envoltórias por longarina, quantitativos, memorial e pranchas." }], "anotar");
      reg["inf-ponte-abrir"] = function () { self.abrirPainel(); return true; };
      return true;
    },

    /* ---------------- eixo, greide e terreno */
    eixos: function () { var X = global.InfEixoUI, st = estado(); if (!X || !X.eixosDasOps) return []; return X.eixosDasOps(this._ops()).map(function (p) { return X.dadosDe(p, st); }).filter(function (d) { return d && d.A && d.A.ok; }); },
    _eixoAtual: function () { var L = this.eixos(), id = this._f.eixoId; return L.filter(function (d) { return String(d.eixo.id) === String(id); })[0] || L[0] || null; },
    _superficie: function () { var B = global.InfBueiro, r = B && B.superficieExistente ? B.superficieExistente(estado()) : null; if (r) return r; var d = this._eixoAtual(); return d && d.S ? { S: d.S, papel: "do eixo", fallback: true } : null; },
    _terrenoFn: function () { var r = this._superficie(), BT = global.BimTerreno; if (r && r.S && BT && BT.cota) return function (x, z) { var y = BT.cota(r.S, x, z); return y == null || !isFinite(y) ? null : y; }; return null; },
    _vaos: function () { return String(this._f.vaos || "").split(/[;\s]+/).map(function (v) { return num(v, NaN); }).filter(function (v) { return fin(v) && v > 0; }); },
    /* o trecho [s, x, z, y, …] e o perfil do terreno [s, y, …] ao longo do eixo (ou da reta) cobrindo a ponte e as alas/lajes de transição */
    _trecho: function () {
      var f = this._f, IPx = IP(), vaos = this._vaos(), sIni = num(f.sIni, NaN), tf = this._terrenoFn(), i;
      if (!IPx || !vaos.length) return null;
      var L = vaos.reduce(function (t, v) { return t + v; }, 0), margem = 14, y0 = num(f.y0, NaN), rampa = num(f.rampa, 0) / 100, out = { trecho: [], terr: [], sIni: NaN, aviso: "" };
      if (f.modo === "eixo") {
        var d = this._eixoAtual(), X = global.InfEixo, EP = global.InfEixoPerfil; if (!d || !X) { out.aviso = "Sem eixo no projeto: crie o eixo (aba Terreno › Eixos e greides) ou use o modo \"trecho reto\"."; return out; }
        var sMin = d.A.def && fin(d.A.def.estacaInicial) ? d.A.def.estacaInicial : 0, sMax = d.A.sFim; if (!fin(sIni)) sIni = sMin + margem; var a = Math.max(sMin, sIni - margem), b = Math.min(sMax, sIni + L + margem), n = Math.max(2, Math.ceil((b - a) / 2.5));
        if (b - a < 4) { out.aviso = "A estaca inicial cai fora do eixo."; return out; }
        for (i = 0; i <= n; i++) {
          var s = a + (b - a) * i / n, q = X.coordenada(d.A, s, 0), yg = d.G && d.G.ok && EP ? EP.cota(d.G, s) : null;
          if (yg == null) { if (!fin(y0)) { out.aviso = "O eixo não tem greide: crie o greide ou informe a cota do greide na estaca inicial (e a rampa)."; return out; } yg = y0 + rampa * (s - sIni); }
          out.trecho.push(s, q.x, q.z, yg); var yt = tf ? tf(q.x, q.z) : null; if (yt != null) out.terr.push(s, yt);
        }
        out.sIni = sIni; out.eixoId = d.eixo.id; out.semGreide = !(d.G && d.G.ok);
      } else {
        var x0 = num(f.x0, NaN), z0 = num(f.z0, NaN), az = num(f.az, 0) * Math.PI / 180; if (!fin(x0) || !fin(z0) || !fin(y0)) { out.aviso = "Trecho reto: informe x, z e a cota do greide na estaca inicial."; return out; }
        if (!fin(sIni)) sIni = 0; var tr = IPx.trechoReto({ x0: x0 - Math.sin(az) * margem, z0: z0 + Math.cos(az) * margem, az: az, s0: sIni - margem, s1: sIni + L + margem, y0: y0 - rampa * margem, i: rampa, passo: 2.5 }); out.trecho = tr;
        /* a origem do trecho reto está `margem` antes: x0,z0 é o ponto da estaca inicial */
        for (i = 0; i < tr.length; i += 4) { var yt2 = tf ? tf(tr[i + 1], tr[i + 2]) : null; if (yt2 != null) out.terr.push(tr[i], yt2); }
        out.sIni = sIni;
      }
      return out;
    },
    /* formulário -> op */
    _opDoForm: function (id) {
      var IPx = IP(), f = this._f, t = this._trecho(); if (!IPx || !t || !t.trecho.length) return null;
      var def = { id: id || this._id || this.novoId(), nome: f.nome || "Ponte", tipo: f.tipo, sIni: t.sIni, trecho: t.trecho, terr: t.terr, vaos: this._vaos(), eixoId: t.eixoId };
      GRUPOS.forEach(function (g) { g.c.forEach(function (c) { var v = f[c[0] + "." + c[1]]; if (v == null || v === "") return; (def[c[0]] = def[c[0]] || {})[c[1]] = v; }); });
      var cb = String(f.cotasBase || "").split(/[;\s]+/).filter(function (x) { return x !== ""; }); if (cb.length) def.cotasBase = cb.map(function (x) { return num(x, null); });
      return IPx.opPonte(def);
    },
    _formDaOp: function (op) {
      var f = formVazio(); f.nome = op.nome || ""; f.tipo = op.tipo; f.modo = op.eixoId != null ? "eixo" : "reto"; f.eixoId = op.eixoId || ""; f.sIni = sv(op.sIni); f.vaos = arr(op.vaos).map(sv).join("; ");
      var PD = IP().PADRAO;
      GRUPOS.forEach(function (g) { g.c.forEach(function (c) { var o = op[c[0]]; if (!o || o[c[1]] == null) return; var pv = PD[c[0]] ? PD[c[0]][c[1]] : undefined; if (pv !== undefined && o[c[1]] === pv && c[0] !== "gabarito") return; f[c[0] + "." + c[1]] = typeof o[c[1]] === "boolean" ? String(o[c[1]]) : sv(o[c[1]]); }); });
      if (arr(op.cotasBase).length) f.cotasBase = arr(op.cotasBase).map(function (v) { return v == null ? "" : sv(v); }).join("; ");
      var tr = arr(op.trecho); if (tr.length >= 8) { f.x0 = sv(tr[1]); f.z0 = sv(tr[2]); f.y0 = sv(tr[3]); }
      return f;
    },
    lista: function () { var I = IP(); if (!I) return []; var st = estado(), res = {}; arr(st && st.pontes).forEach(function (e) { res[String(e.id)] = e; }); return I.ultimas(this._ops()).map(function (op) { return { op: op, el: res[String(op.id)] || null }; }); },
    previa: function () { var I = IP(), op = this._opDoForm(this._id || "previa"); if (!I || !op) return null; try { return I.resolver(op); } catch (e) { return null; } },

    /* ---------------- ações */
    salvar: function () {
      var I = IP(), op = this._opDoForm(this._id); if (!op || I.valida(op) !== true) { var t = this._trecho(); this._aviso([t && t.aviso ? t.aviso : "Faltam dados (estaca inicial, vãos de 2 a 200 m, trecho do eixo): nada foi criado."]); return false; }
      this._enviar(op); this._id = op.id; this._msg = ["Ponte " + txt(op.nome) + " gravada (Ctrl+Z desfaz)."]; this._refrescar(); return true;
    },
    apagar: function (id) { var I = IP(); this._enviar(I.opApagar(id)); if (String(this._id) === String(id)) this._id = null; this._refrescar(); },
    editar: function (id) { var at = this.lista().filter(function (x) { return String(x.op.id) === String(id); })[0]; if (!at) return false; this._id = at.op.id; this._f = this._formDaOp(at.op); this._msg = []; this.render(); return true; },
    novo: function () { this._id = null; this._f = formVazio(); this._msg = []; this.render(); },
    memorial: function (abrir) {
      var M = global.InfPonteMemorial, p = this.previa(); if (!M || !p || !p.op) { this._aviso(["Complete o trecho e os vãos para gerar o memorial."]); return false; }
      var r = M.gerar({ ponte: p }, {}); if (!r.ok) { this._aviso([r.motivo]); return false; }
      this._ultimoMemorial = r;
      if (abrir !== false) { try { var w = global.open("", "_blank"); if (w) { w.document.write(r.html); w.document.close(); } else this._baixar("memorial-ponte.html", r.html, "text/html"); } catch (e) { this._baixar("memorial-ponte.html", r.html, "text/html"); } }
      this._msg = ["Memorial gerado: " + r.pendencias.length + " pendência(s) listada(s)."]; this.render(); return r;
    },
    pranchas: function (conjunto) {
      var P = global.InfPontePranchas, p = this.previa(); if (!P || !p || !p.op) { this._aviso(["Complete o trecho e os vãos para gerar as pranchas."]); return false; }
      var r = P.gerar({ ponte: p }, { codigo: "PNT-" + txt(this._id || "NOVO").slice(-4).toUpperCase(), revisao: "R00", conjunto: conjunto === "armacao" ? "armacao" : undefined });
      if (!r.ok) { this._aviso(r.avisos); return false; }
      this._ultimasPranchas = r;
      var PDF = global.SvgPdf; if (!PDF) { this._aviso(["O gerador de PDF (js/svgpdf.js) não carregou."]); return false; }
      this._baixar("pranchas-ponte-" + txt(this._id || "novo") + ".pdf", PDF.pdf(r.folhas.map(function (q) { return q.svg; }), { titulo: "Ponte" }), "application/pdf");
      this._msg = ["Pranchas geradas: " + r.folhas.length + " folha(s)."].concat(arr(r.avisos)); this.render(); return r;
    },
    _aviso: function (m) { this._msg = arr(m); toast(arr(m)[0] || "", "erro"); this.render(); },
    _refrescar: function () { var self = this; if (this._painel) { this.render(); setTimeout(function () { if (self._painel) self.render(); }, 80); } },

    /* ---------------- planta 2D: bordas do tabuleiro, apoios e encontros */
    anotarPlanta: function () {
      var out = [], st = estado(), I = IP();
      try {
        arr(st && st.pontes).forEach(function (el) {
          if (!el || !el.op || !el._g || !I) return; var ds = I.desenho(el), seg = [], pl = ds.planta;
          function poli(P, fecha) { var i; for (i = 0; i + 1 < P.length; i++) seg.push(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1]); if (fecha && P.length > 2) seg.push(P[P.length - 1][0], P[P.length - 1][1], P[0][0], P[0][1]); }
          poli(pl.esq); poli(pl.dir); pl.encontros.forEach(function (e) { poli(e.parede, true); poli(e.alaE, true); poli(e.alaD, true); }); pl.apoios.forEach(function (a) { poli(a.poly, true); });
          pl.pilares.forEach(function (p) { var r = p.r, k; for (k = 0; k < 8; k++) { var a0 = k * Math.PI / 4, a1 = (k + 1) * Math.PI / 4; seg.push(p.x + r * Math.cos(a0), p.z + r * Math.sin(a0), p.x + r * Math.cos(a1), p.z + r * Math.sin(a1)); } });
          var m = Math.floor(pl.eixo.length / 2), c = pl.eixo[m];
          out.push({ id: "inf-ponte-" + el.id, seg: seg, tx: [[c[0], c[1] - 2, txt(el.nome) + " — " + el.op.vaos.length + " vão(s)"]] });
        });
      } catch (e) { /* o desenho nunca derruba a planta */ }
      return out;
    },
    registrarQto: function (st, mo) {
      var n = 0; if (!st || !mo) return n;
      arr(st.pontes).forEach(function (el) {
        if (!el || !el.ok && !el.quantitativos) return; var q = el.quantitativos || {}, tipo = "IFCBRIDGE";
        var qto = { comprimento: q.comprimentoTotal || 0, area: q.areaTabuleiro || 0, concreto: q.total ? q.total.concreto : 0, forma: q.total ? q.total.forma : 0, contagem: 1 };
        mo.tipos[tipo] = (mo.tipos[tipo] || 0) + 1; mo.qto[el.id] = qto;
        mo.elementos.push({ id: el.id, uid: "edit:" + el.id, mid: "edit", arquivo: mo.nome, tipo: tipo, nome: "Ponte — " + txt(el.nome) + " (" + el.id + ")", etapa: null, codOrc: null, qto: qto, disciplina: "arquitetura" });
        mo.nEl++; n++;
      });
      return n;
    },

    /* ---------------- 3D: todas as peças, por grupo de cor */
    desenhar3d: function (grp0, T3, st) {
      var L = arr(st && st.pontes).filter(function (e) { return e && e.op && e._g; }), I = IP(); this._T3 = T3; this._grp0 = grp0; this._st = st; if (!L.length || !T3 || !grp0 || !I) return;
      var grp = new T3.Group(); grp.name = "inf-pontes"; grp.userData.infPontes = true; grp0.add(grp);
      var COR = { laje: 0xb8b4aa, viga: 0xa8a49a, aco: 0x5b7fa6, pavimento: 0x3a3a3c, barreira: 0xd6d2c8, passeio: 0xc8c4ba, guarda: 0x7a8794, neoprene: 0x1e1e20, junta: 0x222222, encontro: 0x9a968c, ala: 0xa09c92, transicao: 0x8f8b82, travessa: 0x9a968c, pilar: 0x9a968c, transversina: 0xb0aca2 }, mats = {};
      var nivelA = this._nivelArm || 0;   /* com a armadura à mostra o concreto vira vidro: linhas dentro de sólido opaco não aparecem */
      function mat(g) { if (!mats[g]) mats[g] = new T3.MeshLambertMaterial({ color: COR[g] != null ? COR[g] : 0xaaaaaa, side: T3.DoubleSide, transparent: nivelA > 0 && g !== "neoprene", opacity: nivelA > 0 ? 0.16 : 1, depthWrite: nivelA > 0 ? false : true }); return mats[g]; }
      function matEst(s) { var k = "est:" + s; if (!mats[k]) mats[k] = s === "futuro" ? new T3.MeshBasicMaterial({ color: 0x9aa7b4, transparent: true, opacity: 0.10, depthWrite: false, side: T3.DoubleSide }) : new T3.MeshLambertMaterial({ color: 0xe8a33d, side: T3.DoubleSide }); return mats[k]; }
      try {
        var F4 = global.InfPonte4D, Ar = global.InfPonteArm, self = this, t4 = this._t4d, nivel = this._nivelArm || 0;
        L.forEach(function (el) {
          /* 4D (parte 2, 14O): cada malha leva o estado da SUA atividade (etiquetas v/k/i da malha); futuro = fantasma, em execução = âmbar, concluído = cor normal */
          var cron = F4 && t4 != null ? F4.cronograma(el) : null, est = cron ? F4.estadoEm(cron, t4) : null;
          I.malhas(el).forEach(function (m) {
            var ativ = cron ? F4.atividadeDaMalha(m, cron) : null, s = ativ && est ? est[ativ] : "concluido", g = new T3.BufferGeometry();
            g.setAttribute("position", new T3.Float32BufferAttribute(m.pos, 3)); g.setIndex(m.idx); g.computeVertexNormals();
            var me = new T3.Mesh(g, s === "futuro" ? matEst("futuro") : (s === "execucao" ? matEst("execucao") : mat(m.grupo))); me.raycast = function () {}; me.name = "ponte:" + m.nome; grp.add(me);
          });
          /* armadura (14A): linhas, nunca sólidos; só onde a peça de concreto já existe no 4D */
          if (nivel > 0 && Ar && el.armadura) {
            var lin = Ar.linhas3d(el, el.armadura, nivel), pos = [], q;
            lin.linhas.forEach(function (l) {
              var a0 = cron ? (l.i != null ? "lanc" + l.v : "laje" + l.v) : null; if (a0 && est && est[a0] === "futuro") return;
              for (q = 0; q + 1 < l.pts.length; q++) pos.push(l.pts[q][0], l.pts[q][1], l.pts[q][2], l.pts[q + 1][0], l.pts[q + 1][1], l.pts[q + 1][2]);
            });
            if (pos.length) { var gl = new T3.BufferGeometry(); gl.setAttribute("position", new T3.Float32BufferAttribute(pos, 3)); var ls = new T3.LineSegments(gl, new T3.LineBasicMaterial({ color: 0xd2441c })); ls.raycast = function () {}; ls.name = "ponte:armadura"; grp.add(ls); }
          }
          /* canteiro (14O): fundações ilustrativas, pré-moldagem, guindaste (círculo do raio informado) e acesso — só com o 4D ligado */
          if (cron && cron.canteiro) {
            var tt = el._g.T, desm = est && est.desmob === "concluido";
            cron.canteiro.proxies.forEach(function (px) {
              var at = px.atividade === "lancamento" ? (est && (est.lanc1 !== "futuro") ? "ok" : "futuro") : (est ? est[px.atividade] : "ok");
              if (at === "futuro" || (desm && (px.tipo === "premold" || px.tipo === "guindaste" || px.tipo === "acesso"))) return;
              if (px.tipo === "guindaste") {
                var ptsC = [], k0, yy = (el._g.apoios[0].terreno != null ? el._g.apoios[0].terreno : el._g.apoios[0].yGreide - 5) + 0.15;
                for (k0 = 0; k0 <= 48; k0++) { var an = k0 * Math.PI / 24, pw = tt.ponto(px.s + px.raio * Math.cos(an), px.off + px.raio * Math.sin(an), 0); ptsC.push(pw[0], yy, pw[2]); }
                var gc = new T3.BufferGeometry(); gc.setAttribute("position", new T3.Float32BufferAttribute(ptsC, 3)); var lc = new T3.Line(gc, new T3.LineBasicMaterial({ color: 0xf59e0b })); lc.raycast = function () {}; lc.name = "ponte:" + px.nome; grp.add(lc);
                var pc = tt.ponto(px.s, px.off, 0), gcx = new T3.BoxGeometry(2.5, 3, 2.5), mcx = new T3.Mesh(gcx, new T3.MeshLambertMaterial({ color: 0xf59e0b })); mcx.position.set(pc[0], yy + 1.5, pc[2]); mcx.raycast = function () {}; mcx.name = "ponte:guindaste"; grp.add(mcx);
                return;
              }
              var c4 = [[px.s0, px.off0], [px.s1, px.off0], [px.s1, px.off1], [px.s0, px.off1]].map(function (qq) { return tt.ponto(qq[0], qq[1], 0); }), pb = [], ib = [], j0;
              [px.y0, px.y1].forEach(function (yy2) { c4.forEach(function (pw2) { pb.push(pw2[0], yy2, pw2[2]); }); });
              ib = [0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7];
              var gb = new T3.BufferGeometry(); gb.setAttribute("position", new T3.Float32BufferAttribute(pb, 3)); gb.setIndex(ib); gb.computeVertexNormals();
              var mb = new T3.Mesh(gb, new T3.MeshLambertMaterial({ color: px.tipo === "fundacao" ? 0x8a7f6a : (px.tipo === "premold" ? 0x6f8fb3 : 0xb5a37a), side: T3.DoubleSide, transparent: !!px.ilustrativo, opacity: px.ilustrativo ? 0.55 : 1 })); mb.raycast = function () {}; mb.name = "ponte:" + px.nome; grp.add(mb);
            });
          }
        });
      } catch (e) { /* o desenho nunca derruba o 3D */ }
    },
    /* refaz SÓ o grupo da ponte (slider do 4D e nível da armadura): o laço de desenho da cena já pinta o quadro seguinte */
    atualizar3d: function () {
      var g0 = this._grp0, T3 = this._T3, st = this._st; if (!g0 || !T3 || !st) return false;
      var velho = null; g0.children.forEach(function (c) { if (c.userData && c.userData.infPontes) velho = c; });
      if (velho) { g0.remove(velho); velho.traverse(function (o) { if (o.geometry && o.geometry.dispose) o.geometry.dispose(); }); }
      this.desenhar3d(g0, T3, st); return true;
    },

    /* ---------------- o desenho na janela (canvas): elevação longitudinal (largura toda) e seção transversal com o resumo dos vãos; redesenha ao redimensionar */
    desenharVista: function () {
      var cv = this._canvas; if (!cv) return; var I = IP(), W = Math.max(320, (cv.parentNode && cv.parentNode.clientWidth) - 4 || 700), H = 330; cv.width = W; cv.height = H; var g = cv.getContext && cv.getContext("2d"); if (!g) return;
      g.fillStyle = "#fafafa"; g.fillRect(0, 0, W, H); var el = this._prev !== undefined ? this._prev : this.previa();
      if (!el || !el._g) { g.fillStyle = "#6b7280"; g.font = "12px sans-serif"; var t = this._trecho(); g.fillText(t && t.aviso ? t.aviso : "Informe a estaca inicial e os vãos para ver a ponte.", 12, 24); return; }
      var ds = I.desenho(el), e0 = ds.elev, sv0 = ds.secVao, gg = el._g, P = gg.P, pad = 14, hE = 150;
      var ys = []; e0.greide.forEach(function (q) { ys.push(q[1]); }); e0.terreno.forEach(function (q) { ys.push(q[1]); }); gg.apoios.forEach(function (a) { ys.push(a.capTopo - P.pilar.hT); if (a.base != null) ys.push(a.base); }); if (e0.aguaCota != null) ys.push(e0.aguaCota);
      var y0 = Math.min.apply(null, ys) - 0.5, y1 = Math.max.apply(null, ys) + 1, k = Math.min((W - 2 * pad) / (e0.s1 - e0.s0), (hE - 24) / (y1 - y0)), ox = pad + ((W - 2 * pad) - (e0.s1 - e0.s0) * k) / 2;
      function X(s) { return ox + (s - e0.s0) * k; } function Y(y) { return 22 + (y1 - y) * k; }
      function poli(P0, cor, lw, fecha, fill) { g.beginPath(); P0.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); if (fecha) g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } g.strokeStyle = cor; g.lineWidth = lw; g.stroke(); }
      if (e0.terreno.length > 1) poli(e0.terreno.map(function (q) { return [X(q[0]), Y(q[1])]; }), "#7c4a14", 1.6, false);
      if (e0.aguaCota != null) { g.setLineDash([5, 3]); poli([[X(e0.s0), Y(e0.aguaCota)], [X(e0.s1), Y(e0.aguaCota)]], "#2563eb", 1.2, false); g.setLineDash([]); g.fillStyle = "#2563eb"; g.font = "10px sans-serif"; g.fillText((gg.gab.tipo === "agua" ? "N.A. " : "via inferior ") + fm(e0.aguaCota, 2), X(e0.s0) + 4, Y(e0.aguaCota) + 12); }
      e0.apoios.forEach(function (a) {
        if (a.tipo === "pilar") { poli([[X(a.s - a.bT / 2), Y(a.capTopo)], [X(a.s + a.bT / 2), Y(a.capTopo)], [X(a.s + a.bT / 2), Y(a.capTopo - a.hT)], [X(a.s - a.bT / 2), Y(a.capTopo - a.hT)]], "#374151", 1.2, true, "rgba(120,120,120,.6)"); if (a.base != null) poli([[X(a.s - P.pilar.D / 2), Y(a.capTopo - a.hT)], [X(a.s + P.pilar.D / 2), Y(a.capTopo - a.hT)], [X(a.s + P.pilar.D / 2), Y(a.base)], [X(a.s - P.pilar.D / 2), Y(a.base)]], "#374151", 1.2, true, "rgba(120,120,120,.6)"); }
        else if (a.base != null) poli([[X(a.s - a.bT / 2), Y(a.yGreide - gg.G.ePav)], [X(a.s + a.bT / 2), Y(a.yGreide - gg.G.ePav)], [X(a.s + a.bT / 2), Y(a.base)], [X(a.s - a.bT / 2), Y(a.base)]], "#374151", 1.2, true, "rgba(120,120,120,.6)");
      });
      e0.fundo.forEach(function (v) { poli([[X(v.topo[0][0]), Y(v.topo[0][1])], [X(v.topo[1][0]), Y(v.topo[1][1])], [X(v.pts[1][0]), Y(v.pts[1][1])], [X(v.pts[0][0]), Y(v.pts[0][1])]], "#111827", 1.6, true, "rgba(168,164,154,.8)"); });
      poli(e0.greide.map(function (q) { return [X(q[0]), Y(q[1])]; }), "#b91c1c", 1, false);
      g.fillStyle = "#374151"; g.font = "11px sans-serif"; g.fillText("Elevação longitudinal (cotas em m; vermelho = greide)", 10, 12);
      /* seção transversal (esquerda) e resumo dos vãos (direita) */
      var y2 = hE + 6, hAv = H - y2 - 8, wS = Math.floor(W * 0.46), Bw = gg.G.B + 0.8, hV = el.op.tipo === "laje" ? 0 : P.viga.h, hh = P.secao.barreiraAlt + 0.2 + (-(sv0.hLajeTopo(0) - sv0.hL - hV)) + 0.3, k2 = Math.min((wS - 20) / Bw, (hAv - 22) / hh), ox2 = wS / 2, oy2 = y2 + 20 + (P.secao.barreiraAlt + 0.2) * k2;
      function Q(o, h) { return [ox2 + o * k2, oy2 - h * k2]; }
      poli(sv0.laje.map(function (q) { return Q(q[0], q[1]); }), "#374151", 1.2, true, "rgba(168,164,154,.7)"); poli(sv0.pav.map(function (q) { return Q(q[0], q[1]); }), "#111827", 1, true, "rgba(58,58,60,.8)");
      sv0.vigas.forEach(function (pv) { poli(pv.map(function (q) { return Q(q[0], q[1]); }), "#374151", 1.2, true, "rgba(150,146,136,.9)"); });
      if (sv0.barreira) { poli(sv0.barreira.map(function (q) { return Q(sv0.xL + P.secao.passeioEsq + q[0], sv0.hPav(sv0.xL + P.secao.passeioEsq + sv0.wb / 2) + q[1]); }), "#374151", 1.2, true, "rgba(214,210,200,.95)"); poli(sv0.barreira.map(function (q) { return Q(sv0.xR - P.secao.passeioDir - q[0], sv0.hPav(sv0.xR - P.secao.passeioDir - sv0.wb / 2) + q[1]); }), "#374151", 1.2, true, "rgba(214,210,200,.95)"); }
      g.fillStyle = "#374151"; g.font = "11px sans-serif"; g.fillText("Seção transversal — largura " + fm(gg.G.B, 2) + " m", 10, y2 + 10);
      var xr = wS + 14; g.fillText("Vãos (eixo a eixo) e esforços na longarina crítica", xr, y2 + 10); g.font = "11px sans-serif";
      el.carga.vaos.slice(0, 8).forEach(function (v, i) { g.fillStyle = "#1f2937"; g.fillText("Vão " + v.n + ": " + fm(el.op.vaos[i], 2) + " m (Lt " + fm(v.Lt, 2) + ")  MSd " + fm(v.MsdMax, 0) + " kN·m  VSd " + fm(v.VsdMax, 0) + " kN", xr, y2 + 28 + i * 14); });
      g.fillStyle = "#b91c1c"; g.font = "bold 11px sans-serif"; g.fillText("NÃO VERIFICADO CONTRA A NORMA", xr, H - 12);
    },

    /* ---------------- janela */
    fechar: function () { if (global.InfJanela && this._painel) global.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; this._canvas = null; },
    abrirPainel: function (id) {
      var d = typeof document !== "undefined" ? document : null; if (!d) return false; if (id != null) this.editar(id);
      if (this._painel && global.InfJanela && global.InfJanela.destacada(this._painel)) { this.render(); return true; }
      if (!this._painel) { var p = d.createElement("div"); p.id = "inf-ponte-painel"; p.style.cssText = "position:fixed;right:14px;top:96px;width:780px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px"; d.body.appendChild(p); this._painel = p; }
      this.render(); return true;
    },
    _campo: function (rot, chave, larg, dica, lista, ph) {
      var self = this, E = this._el.bind(this), f = this._f, inp;
      if (lista) { inp = E("select", { "data-ponte-campo": chave, style: "min-width:74px;padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, lista.map(function (o) { var op = E("option", { value: o[0], texto: o[1] }); if (String(f[chave] == null ? "" : f[chave]) === String(o[0])) op.setAttribute("selected", "selected"); return op; })); }
      else { inp = E("input", { type: "text", "data-ponte-campo": chave, value: f[chave] == null ? "" : f[chave], style: "width:" + (larg || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" }); if (ph != null && ph !== "") inp.setAttribute("placeholder", ph); }
      inp.onchange = function () { f[chave] = inp.value; self.render(); };
      return E("label", { title: dica || "", style: "display:inline-flex;flex-direction:column;gap:1px;margin:3px 8px 3px 0;color:#374151" }, [E("span", { texto: rot }), inp]);
    },
    _botao: function (rot, attr, fn, estilo) { var b = this._el("button", { type: "button", style: "padding:4px 10px;cursor:pointer;" + (estilo || ""), texto: rot, onclick: fn }); b.setAttribute(attr, "1"); return b; },
    render: function () {
      var self = this, p = this._painel, I = IP(); if (!p || !I) return;
      var rolagem = p.scrollTop, f = this._f, E = this._el.bind(this), PD = I.PADRAO; p.innerHTML = "";
      if (!document.getElementById("inf-ponte-css")) { var stP = document.createElement("style"); stP.id = "inf-ponte-css"; stP.textContent = "#inf-ponte-painel>.jn-barra{background:#fff!important}"; document.head.appendChild(stP); }   /* a barra rola junto (sticky): sem fundo, as caixas do formulário apareciam por cima do título */
      try { if (global.InfJanela) global.InfJanela.adotar(p, { tipo: "inf-ponte", titulo: "Pontes e pontilhões", rolar: true, aoFechar: function () { self.fechar(); }, aoRedimensionar: function () { self.desenharVista(); } }); } catch (eJan) {}
      var cab = E("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" }); cab.appendChild(E("b", { texto: "Pontes e pontilhões" }));
      var L = this.lista(), sel = E("select", { "data-ponte-sel": "1", style: "max-width:240px", onchange: function () { if (sel.value === "") self.novo(); else self.editar(sel.value); } }, [E("option", { value: "", texto: "— nova ponte —" })].concat(L.map(function (x) { var o = E("option", { value: x.op.id, texto: txt(x.op.nome) || x.op.id }); if (String(x.op.id) === String(self._id)) o.setAttribute("selected", "selected"); return o; })));
      cab.appendChild(sel); p.appendChild(cab);
      var corpo = E("div", { style: "padding:10px 12px" }); p.appendChild(corpo);
      corpo.appendChild(E("div", { "data-ponte-aviso": "1", style: "color:#b00020;margin-bottom:6px;font-weight:600", texto: "NÃO VERIFICADO CONTRA A NORMA: a NBR 7188 e a NBR 7187 não estão na biblioteca; trem-tipo, multidão e CIV/CNF/CIA são premissas (fonte secundária ou não conferida). Dimensões das peças são pré-dimensionamento do projetista. Aço e códigos SINAPI/SICRO: pendentes." }));
      var cvBox = E("div", { style: "border:1px solid #d1d5db;border-radius:4px;margin:4px 0;background:#fafafa" }), cv = E("canvas", { "data-ponte-canvas": "1", style: "display:block;width:100%;height:330px" }); cvBox.appendChild(cv); corpo.appendChild(cvBox); this._canvas = cv;
      /* 1. trecho */
      corpo.appendChild(E("h4", { style: "margin:8px 0 2px", texto: "1. Ponte, trecho e vãos" }));
      var l1 = E("div", null); l1.appendChild(this._campo("Nome", "nome", 120)); l1.appendChild(this._campo("Tipo", "tipo", 150, "", [["vigas", "vigas (longarinas + laje)"], ["laje", "laje maciça (pontilhão)"], ["mista", "mista aço-concreto (só geometria)"]]));
      l1.appendChild(this._campo("Implantação", "modo", 110, "", [["eixo", "ao longo do eixo"], ["reto", "trecho reto"]]));
      if (f.modo === "eixo") { var ex = this.eixos(); l1.appendChild(this._campo("Eixo", "eixoId", 90, "", [["", "(primeiro)"]].concat(ex.map(function (d) { return [d.eixo.id, txt(d.eixo.nome) || d.eixo.id]; })))); l1.appendChild(this._campo("Estaca inicial (m)", "sIni", 76, "Estaca do eixo do encontro inicial (m desde o início do eixo).")); l1.appendChild(this._campo("Cota do greide (só sem greide)", "y0", 90, "Usada apenas se o eixo não tem greide.")); l1.appendChild(this._campo("Rampa (%)", "rampa", 50)); }
      else { l1.appendChild(this._campo("x do encontro inicial", "x0", 70)); l1.appendChild(this._campo("z", "z0", 70)); l1.appendChild(this._campo("Azimute (°, 0 = −z)", "az", 60)); l1.appendChild(this._campo("Cota do greide (m)", "y0", 70)); l1.appendChild(this._campo("Rampa (%)", "rampa", 50)); l1.appendChild(this._campo("Estaca inicial (m)", "sIni", 70)); }
      l1.appendChild(this._campo("Vãos eixo a eixo (m; separados por ;)", "vaos", 180, "Editáveis: cada vão de 2 a 200 m. O vão teórico de cálculo é o vão menos 2× o afastamento do aparelho.")); l1.appendChild(this._campo("Cotas da base dos apoios (m; vazio = terreno − embutimento)", "cotasBase", 200, "Um valor por apoio (encontro, pilares…, encontro). Sem valor e sem terreno sob o eixo, a cota da base fica PENDENTE.")); corpo.appendChild(l1);
      GRUPOS.forEach(function (g) {
        corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: g.tit })); var ln = E("div", null);
        g.c.forEach(function (c) {
          if (c[6] === "naoLaje" && f.tipo === "laje") return; if (c[6] === "soLaje" && f.tipo !== "laje") return;
          var pv = PD[c[0]] ? PD[c[0]][c[1]] : undefined; ln.appendChild(self._campo(c[2], c[0] + "." + c[1], c[3], c[4], c[5], pv === undefined || typeof pv === "boolean" ? "" : String(pv).replace(".", ",")));
        }); corpo.appendChild(ln);
      });
      /* resultado */
      var el = this.previa(); this._prev = el;
      if (el && el._g) {
        var cg = el.carga, gb = el.gabarito;
        corpo.appendChild(E("div", { "data-ponte-resultado": "1", style: "padding:6px 8px;background:#f3f6fa;border-radius:4px;margin:8px 0" }, [E("div", { texto: "Largura " + fm(el.resumo.B, 2) + " m · " + el.resumo.nVaos + " vão(s), " + fm(el.resumo.comprimento, 2) + " m · " + (el.op.tipo === "laje" ? "laje maciça h = " + fm(el.resumo.hLaje, 2) + " m" : el.resumo.nLong + " longarinas h = " + fm(el.resumo.alturaViga, 2) + " m, espaçamento " + fm(el.resumo.esp, 2) + " m") + " · concreto " + fm(el.quantitativos.total.concreto, 1) + " m³ · fôrma " + fm(el.quantitativos.total.forma, 1) + " m²" }),
          E("div", { style: "color:#b00020", texto: "NÃO VERIFICADO CONTRA A NORMA — esforços por longarina (ELU, NBR 8681:2025): " + cg.vaos.map(function (v) { return "vão " + v.n + " (Lt " + fm(v.Lt, 2) + " m): MSd " + fm(v.MsdMax, 0) + " kN·m, VSd " + fm(v.VsdMax, 0) + " kN"; }).join(" · ") }),
          E("div", { texto: gb.tipo === "nenhum" ? "Gabarito sob a ponte: sem verificação." : "Gabarito sob a ponte: " + gb.status + (gb.folga != null ? " (folga mínima " + fm(gb.folga, 2) + " m)" : "") }),
          arr(el.pendencias).length ? E("div", { style: "color:#b00020", texto: "Pendências: " + el.pendencias.join(" ") }) : null, arr(el.avisos).length ? E("div", { style: "color:#92400e", texto: "Avisos: " + el.avisos.join(" ") }) : null]));
      }
      /* parte 2: verificação, armadura e 4D (resumo + controles da vista 3D) */
      if (el && el._g) {
        var ar = el.armadura, vr = ar && ar.verificacao, F4 = global.InfPonte4D, cron = F4 ? F4.cronograma(el) : null, box = E("div", { "data-ponte-p2": "1", style: "padding:6px 8px;background:#eef6ee;border-radius:4px;margin:8px 0" });
        if (vr) {
          box.appendChild(E("div", { "data-ponte-veredito": "1", style: "font-weight:600;color:" + (vr.ok && ar.ok ? "#166534" : (vr.ok ? "#92400e" : "#b00020")), texto: "Verificação (ELU, ELS, fadiga): " + (vr.ok ? (ar.ok ? "atende nas premissas informadas" : "as seções atendem, mas a ARMADURA tem pendência (abaixo)") : "NÃO atende ou não fecha") + " — NBR 7187/7188 fora da biblioteca: trem-tipo e coeficientes seguem como premissa." }));
          arr(vr.vaos).forEach(function (v) { if (!v.flexao) { box.appendChild(E("div", { style: "color:#b00020", texto: "Vão " + v.n + ": " + (v.motivo || "sem resultado") })); return; } box.appendChild(E("div", { texto: "Vão " + v.n + ": MSd " + fm(v.flexao.Md, 0) + " kN·m, MRd " + fm(v.flexao.Mrd, 0) + " kN·m, " + v.barras.texto + "; wk " + fm(v.els.wk.wk, 3) + " mm (lim. " + fm(v.els.wk.limite, 2) + "); flecha " + fm(v.els.flecha.at, 2) + " cm (lim. " + fm(v.els.flecha.limite, 2) + "); fadiga Δσ " + fm(v.fadiga.flexao.dSigma, 0) + "/" + fm(v.fadiga.flexao.limite, 0) + " MPa" + (v.ok ? "" : " — NÃO ATENDE") })); });
        }
        if (ar && ar.tabela) box.appendChild(E("div", { texto: "Armadura: " + ar.posicoes.length + " posições · aço líquido " + fm(ar.totalKg, 0) + " kg (" + fm(ar.totalKgComPerda, 0) + " kg com " + fm(ar.tabela.perda * 100, 0) + " % de perda): longarinas " + fm(ar.porGrupo.longarina || 0, 0) + " kg, laje " + fm(ar.porGrupo.laje || 0, 0) + " kg, mesoestrutura (só armadura mínima) " + fm(ar.porGrupo.meso || 0, 0) + " kg." }));
        arr(ar && ar.pendencias).forEach(function (m) { box.appendChild(E("div", { style: "color:#92400e", texto: "Pendência: " + m })); });
        if (cron) box.appendChild(E("div", { texto: "Obra (4D): " + (cron.modo === "datas" ? "prazo " + cron.total + " dias úteis" + (F4.parseData(el.op.obra.dataIni) ? ", término em " + F4.fmtData(F4.dataDoDia(el.op.obra.dataIni, cron.total, el.op.obra.diasSemana)) : " (informe a data de início para ver as datas)") : "sem prazo: faltam produtividades (" + cron.atividades.filter(function (a) { return a.pendente; }).length + " atividade(s) pendente(s)); a animação segue por etapas") }));
        var ctl = E("div", { style: "margin-top:6px;display:flex;gap:10px;align-items:center;flex-wrap:wrap" }), selN = E("select", { "data-ponte-nivel": "1", onchange: function () { self._nivelArm = Number(selN.value) || 0; self.atualizar3d(); } }, [["0", "Armadura 3D: oculta"], ["1", "Armadura 3D: barras principais"], ["2", "Armadura 3D: completa (estribos, pele, laje)"]].map(function (o) { var op = E("option", { value: o[0], texto: o[1] }); if (String(self._nivelArm || 0) === o[0]) op.setAttribute("selected", "selected"); return op; }));
        ctl.appendChild(selN);
        if (cron) {
          var maxT = cron.modo === "datas" ? cron.total : cron.nEtapas, lab = E("span", { "data-ponte-4d-rotulo": "1", style: "min-width:220px;color:#374151" }), cb = E("input", { type: "checkbox", "data-ponte-4d": "1" }), sl = E("input", { type: "range", min: "0", max: String(maxT), step: "1", value: String(self._t4d != null ? self._t4d : maxT), "data-ponte-4d-slider": "1", style: "width:260px" });
          function rot4() { var t = Number(sl.value), est = F4.estadoEm(cron, t), ex = cron.atividades.filter(function (a) { return est[a.id] === "execucao"; }).map(function (a) { return a.nome; }); lab.textContent = (cron.modo === "datas" ? (F4.parseData(el.op.obra.dataIni) ? F4.fmtData(F4.dataDoDia(el.op.obra.dataIni, t, el.op.obra.diasSemana)) + " (dia útil " + t + ")" : "dia útil " + t) : "etapa " + t + " de " + maxT) + (ex.length ? " — em execução: " + ex.join("; ") : (t >= maxT ? " — obra concluída" : "")); }
          if (self._t4d != null) cb.setAttribute("checked", "checked"); sl.disabled = self._t4d == null;
          cb.onchange = function () { self._t4d = cb.checked ? Number(sl.value) : null; sl.disabled = !cb.checked; rot4(); self.atualizar3d(); };
          sl.oninput = function () { if (cb.checked) { self._t4d = Number(sl.value); self.atualizar3d(); } rot4(); };
          ctl.appendChild(E("label", null, [cb, " Fases da obra (4D)"])); ctl.appendChild(sl); ctl.appendChild(lab); rot4();
        }
        box.appendChild(ctl); corpo.appendChild(box);
      }
      var barra = E("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
      barra.appendChild(this._botao(this._id ? "Atualizar ponte" : "Criar ponte", "data-ponte-salvar", function () { self.salvar(); })); barra.appendChild(this._botao("Memorial", "data-ponte-memorial", function () { self.memorial(); })); barra.appendChild(this._botao("Pranchas (PDF)", "data-ponte-pranchas", function () { self.pranchas(); })); barra.appendChild(this._botao("Prancha de armação (PDF)", "data-ponte-armacao", function () { self.pranchas("armacao"); }));
      if (this._id) barra.appendChild(this._botao("Apagar", "data-ponte-apagar", function () { if (!global.confirm || global.confirm("Apagar a ponte?")) self.apagar(self._id); }, "background:#7f1d1d;color:#fff;border:0;border-radius:4px"));
      barra.appendChild(this._botao("Fechar", "data-fechar", function () { self.fechar(); })); corpo.appendChild(barra);
      this._msg.forEach(function (m) { corpo.appendChild(E("div", { style: "color:#374151;margin-top:4px", texto: m })); });
      p.scrollTop = rolagem; this.desenharVista();
    }
  };

  global.InfPonteUI = InfPonteUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPonteUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
