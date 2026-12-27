/* =====================================================================
 * infcontui.js — TELA DAS CONTENÇÕES E TALUDES (INF-10, NativBIM Infra). Fiação fina sobre os motores js/infcont.js (op, quantitativos), js/infcontestab.js, js/infcontempuxo.js,
 * js/infcontmuro.js, js/infcontsug.js, js/infcontmemorial.js e js/infcontpranchas.js. Nada é calculado aqui.
 *
 * O QUE ESTÁ AQUI
 *   · O BOTÃO "Contenção" (aba Infraestrutura › Contenções) abre a JANELA "Contenções e taludes" (js/infjanela.js: arrastar, ampliar, minimizar, abrir em outra janela; o desenho
 *     da seção REDESENHA ao redimensionar).
 *   · A SEÇÃO: uma linha na planta (dois pontos) ou uma estaca do eixo (corte transversal de ± a meia-largura informada); o perfil do terreno EXISTENTE é amostrado da superfície do projeto.
 *   · As CAMADAS (nome e topo vêm da sondagem do projeto, se houver; γ, γsat, c' e φ' são digitados — campo vazio = pendente), a ÁGUA (ru ou linha piezométrica), a SOBRECARGA e as PREMISSAS
 *     do projetista (FS mínimos com fonte, γ do muro, δ da base, σ adm).
 *   · ANALISAR (Fellenius e Bishop, círculo crítico desenhado), SUGESTÕES (abatimento, banqueta, muro: cada uma com o FS resultante e o custo; "Aplicar" grava no perfil de projeto/muro),
 *     CRIAR / ATUALIZAR / APAGAR (op infContencao), MEMORIAL (HTML) e PRANCHAS (PDF A1).
 *   · O 3D: o muro (gravidade, flexão, gabião) em prismas e o perfil de projeto (talude/banqueta) como faixa; a PLANTA ganha a linha da seção e a pegada do muro.
 * ⚠ O programa NÃO assume γ, c', φ', FS mínimo, γ do muro, δ da base, σ adm nem preço: campo vazio vira "pendente". A NBR 11682 não está na biblioteca (FS mínimo = premissa, fonte não conferida).
 * ES5 (js/): a conta toda é dos motores (rodam no Node: tools/test-infcont*.js).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function CT() { return dep("InfCont", "./infcont.js"); }
  function SG() { return dep("InfContSug", "./infcontsug.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fm(v, c) { return v != null && v !== "" && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function sv(v) { return v == null || (typeof v === "number" && !isFinite(v)) ? "" : String(v).replace(".", ","); }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }
  function estado() { var b = global.BIM, e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function parPares(t) { var o = [], p = txt(t).split(/[;\n]/), i; for (i = 0; i < p.length; i++) { var m = p[i].split(":"); if (m.length === 2) { var a = num(m[0], NaN), b = num(m[1], NaN); if (fin(a) && fin(b)) o.push(a, b); } } return o; }
  function paresTxt(a) { var o = [], i; for (i = 0; i + 1 < arr(a).length; i += 2) o.push(sv(a[i]) + ":" + sv(a[i + 1])); return o.join("; "); }
  function degTxt(a) { return arr(a).map(function (d) { return sv(d.w) + ":" + sv(d.h); }).join("; "); }
  function degPar(t) { var p = parPares(t), o = [], i; for (i = 0; i + 1 < p.length; i += 2) o.push({ w: p[i], h: p[i + 1] }); return o; }
  function formVazio() {
    return { nome: "", modo: "linha", eixoId: "", estaca: "", semiLargura: "30", x0: "", z0: "", x1: "", z1: "", perfilExist: "", perfilProj: "", fundo: "", metodo: "bishop", comprimento: "", furo: "", cotaBoca: "", trinca: "",
      aguaModo: "nenhum", ru: "", piezo: "", sq: "", sx0: "", sx1: "",
      fsTalude: "", fonteFS: "", fsTomb: "", fsDesliz: "", fsGlobal: "", gammaConcreto: "", gammaGabiao: "", deltaBase: "", adesaoBase: "", sigAdm: "", delta: "", teoria: "rankine",
      mTipo: "", mXPe: "", mSentido: "1", mCotaBase: "", mH: "", mB: "", mTc: "", mAr: "", mBp: "", mTb: "", mTs: "", mTsb: "", mDeg: "", mAlinhar: "tardoz", mD: "", mBeta: "", mQ: "", mPassivo: "nao", mPassFator: "", mPassTomb: "nao", mDespC: "nao",
      pCorte: "", pAterro: "", pConcreto: "", pGabiao: "" };
  }

  var InfContUI = {
    _ui: null, _painel: null, _id: null, _f: formVazio(), _cam: [], _an: null, _sug: null, _msg: [], _T3: null, _grp0: null,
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
    novoId: function () { return "cnt" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },
    contar: function (st) { return arr(st && st.contencoes).filter(function (e) { return e && e.ok; }).length; },

    /* ---------------- fita */
    registrar: function (reg, ui) {
      this._ui = ui; var self = this, Rb = global.BimRibbon;
      if (!reg || !previa() || !CT()) return false;
      if (Rb && Rb.acrescentar) /* ⚠ a lista vai escrita aqui: o tools/test-bimdisciplinas.js lê os `acrescentar(` do código-fonte para saber que o comando existe */ Rb.acrescentar("massa-terreno", "Massa e terreno", "Contenções", [{ id: "inf-cont-abrir", rotulo: "Contenção", icone: "tabela", grande: true, dica: "Contenção e talude: seção do terreno com camadas e água, estabilidade por Fellenius e Bishop com o círculo crítico, empuxo de Rankine e Coulomb, muros de gravidade, flexão e gabião, sugestão de abatimento, banqueta ou muro quando o FS fica abaixo do mínimo, e quantitativos, memorial e pranchas." }], "anotar");
      reg["inf-cont-abrir"] = function () { self.abrirPainel(); return true; };
      return true;
    },

    /* ---------------- terreno e eixos */
    eixos: function () { var X = global.InfEixoUI, st = estado(); if (!X || !X.eixosDasOps) return []; return X.eixosDasOps(this._ops()).map(function (p) { return X.dadosDe(p, st); }).filter(function (d) { return d && d.A && d.A.ok; }); },
    _superficie: function () { var B = global.InfBueiro, r = B && B.superficieExistente ? B.superficieExistente(estado()) : null; if (r) return r; var L = this.eixos(); return L[0] && L[0].S ? { S: L[0].S, papel: "do eixo", fallback: true } : null; },
    _terrenoFn: function () { var r = this._superficie(), BT = global.BimTerreno; if (r && r.S && BT && BT.cota) return function (x, z) { var y = BT.cota(r.S, x, z); return y == null || !isFinite(y) ? null : y; }; return null; },
    /* a linha da seção a partir do formulário (linha na planta, ou o corte transversal do eixo na estaca) */
    _linha: function () {
      var f = this._f;
      if (f.modo === "eixo") {
        var X = global.InfEixo, d = this.eixos().filter(function (q) { return String(q.eixo.id) === String(f.eixoId); })[0] || this.eixos()[0], s = num(f.estaca, NaN), w = num(f.semiLargura, 30);
        if (!X || !d || !fin(s)) return null; var a = X.coordenada(d.A, s, -w), b = X.coordenada(d.A, s, w); if (!a || !b) return null; return { p0: [a.x, a.z], p1: [b.x, b.z], eixoId: d.eixo.id, estaca: s };
      }
      var x0 = num(f.x0, NaN), z0 = num(f.z0, NaN), x1 = num(f.x1, NaN), z1 = num(f.z1, NaN); if (![x0, z0, x1, z1].every(fin)) return null; return { p0: [x0, z0], p1: [x1, z1] };
    },
    amostrarPerfil: function () {
      var C = CT(), T = this._terrenoFn(), ln = this._linha(); if (!T || !ln) { this._aviso(["Sem superfície de terreno ou sem a linha da seção (dois pontos, ou eixo e estaca)."]); return false; }
      var pf = C.perfilDoTerreno(T, ln.p0, ln.p1, 1); if (pf.length < 6) { this._aviso(["O terreno cobre menos de 3 pontos ao longo da seção: ela cai fora da superfície."]); return false; }
      this._f.perfilExist = paresTxt(pf); this._msg = ["Perfil do terreno existente: " + pf.length / 2 + " pontos amostrados."]; this.render(); return true;
    },
    camadasDoFuro: function () {
      var f = this._f, BT = global.BimTerreno, sd = null; try { sd = BT && BT._fonteSondagem ? BT._fonteSondagem() : null; } catch (e) { sd = null; }
      var furos = arr(sd && sd.furos), fu = furos.filter(function (q) { return String(q.id) === String(f.furo); })[0] || furos[0];
      if (!fu) { this._aviso(["Não há sondagem no projeto: digite as camadas à mão."]); return false; }
      var zb = num(f.cotaBoca, fin(fu.posicao && fu.posicao.zBoca) ? fu.posicao.zBoca : NaN); if (!fin(zb)) { this._aviso(["Informe a cota da boca do furo " + fu.id + " (a sondagem dá profundidades, não cotas)."]); return false; }
      f.furo = fu.id; f.cotaBoca = sv(zb);
      this._cam = arr(fu.camadas).map(function (c, i) { return { nome: txt(c.descricao || c.tipo), topo: i === 0 ? "" : sv(Math.round((zb - c.de) * 100) / 100), gamma: "", gsat: "", c: "", phi: "" }; });
      this._msg = ["Camadas do furo " + fu.id + ": nome e profundidade vieram da sondagem; γ, c' e φ' são seus (campos vazios = pendente)."]; this.render(); return true;
    },

    /* ---------------- formulário -> op */
    _opDoForm: function (id) {
      var C = CT(), f = this._f, ln = this._linha(); if (!C || !ln) return null;
      var def = { id: id || this._id || this.novoId(), nome: f.nome || "Contenção", p0: ln.p0, p1: ln.p1, eixoId: ln.eixoId, estaca: ln.estaca, perfilExist: parPares(f.perfilExist), perfilProj: parPares(f.perfilProj), fundo: num(f.fundo, null), metodo: f.metodo, comprimento: num(f.comprimento, null), sondagemFuro: f.furo };
      def.camadas = this._cam.map(function (c) { return { nome: c.nome, topo: num(c.topo, null), gamma: num(c.gamma, null), gsat: num(c.gsat, null), c: num(c.c, null), phi: num(c.phi, null) }; });
      if (f.aguaModo === "ru") def.agua = { modo: "ru", ru: num(f.ru, null) }; else if (f.aguaModo === "piezo") def.agua = { modo: "piezo", pts: parPares(f.piezo) }; else def.agua = { modo: "nenhum" };
      if (fin(num(f.sq, NaN)) && fin(num(f.sx0, NaN)) && fin(num(f.sx1, NaN))) def.sobrecarga = [{ q: num(f.sq, 0), x0: num(f.sx0, 0), x1: num(f.sx1, 0) }];
      def.premissas = { fonteFS: f.fonteFS, teoria: f.teoria === "coulomb" ? "coulomb" : "rankine", trinca: f.trinca };
      ["fsTalude", "fsTomb", "fsDesliz", "fsGlobal", "gammaConcreto", "gammaGabiao", "deltaBase", "adesaoBase", "sigAdm", "delta"].forEach(function (k) { var v = num(f[k], NaN); if (fin(v)) def.premissas[k] = v; });
      if (f.mTipo) { var m = { tipo: f.mTipo, sentido: num(f.mSentido, 1), alinhar: f.mAlinhar, passivo: f.mPassivo === "sim", passivoNoTombamento: f.mPassTomb === "sim", desprezarCoesao: f.mDespC === "sim", degraus: degPar(f.mDeg) };
        [["mXPe", "xPe"], ["mCotaBase", "cotaBase"], ["mH", "H"], ["mB", "B"], ["mTc", "tc"], ["mAr", "ar"], ["mBp", "bp"], ["mTb", "tb"], ["mTs", "ts"], ["mTsb", "tsb"], ["mD", "D"], ["mBeta", "beta"], ["mQ", "q"], ["mPassFator", "passivoFator"]].forEach(function (p) { var v = num(f[p[0]], NaN); if (fin(v)) m[p[1]] = v; });
        def.muro = m; }
      def.precos = {}; [["pCorte", "corte"], ["pAterro", "aterro"], ["pConcreto", "concreto"], ["pGabiao", "gabiao"]].forEach(function (p) { var v = num(f[p[0]], NaN); if (fin(v)) def.precos[p[1]] = v; });
      return C.opContencao(def);
    },
    _formDaOp: function (op) {
      var f = formVazio(), pr = op.premissas || {}, m = op.muro || {}, ag = op.agua || {}, sb = arr(op.sobrecarga)[0], pc = op.precos || {};
      f.nome = op.nome || ""; f.modo = op.eixoId != null && op.estaca != null ? "eixo" : "linha"; f.eixoId = op.eixoId || ""; f.estaca = sv(op.estaca); f.x0 = sv(op.p0[0]); f.z0 = sv(op.p0[1]); f.x1 = sv(op.p1[0]); f.z1 = sv(op.p1[1]);
      f.perfilExist = paresTxt(op.perfilExist); f.perfilProj = paresTxt(op.perfilProj); f.fundo = sv(op.fundo); f.metodo = op.metodo || "bishop"; f.comprimento = sv(op.comprimento); f.furo = op.sondagemFuro || "";
      f.aguaModo = ag.modo || "nenhum"; f.ru = sv(ag.ru); f.piezo = paresTxt(ag.pts); if (sb) { f.sq = sv(sb.q); f.sx0 = sv(sb.x0); f.sx1 = sv(sb.x1); }
      ["fsTalude", "fsTomb", "fsDesliz", "fsGlobal", "gammaConcreto", "gammaGabiao", "deltaBase", "adesaoBase", "sigAdm", "delta"].forEach(function (k) { f[k] = sv(pr[k]); }); f.fonteFS = pr.fonteFS || ""; f.teoria = pr.teoria || "rankine"; f.trinca = pr.trinca || "";
      if (op.muro) { f.mTipo = m.tipo; f.mSentido = String(m.sentido || 1); f.mAlinhar = m.alinhar || "tardoz"; f.mPassivo = m.passivo ? "sim" : "nao"; f.mPassTomb = m.passivoNoTombamento ? "sim" : "nao"; f.mDespC = m.desprezarCoesao ? "sim" : "nao"; f.mPassFator = m.passivoFator != null ? String(m.passivoFator) : ""; f.mDeg = degTxt(m.degraus);
        [["mXPe", "xPe"], ["mCotaBase", "cotaBase"], ["mH", "H"], ["mB", "B"], ["mTc", "tc"], ["mAr", "ar"], ["mBp", "bp"], ["mTb", "tb"], ["mTs", "ts"], ["mTsb", "tsb"], ["mD", "D"], ["mBeta", "beta"], ["mQ", "q"]].forEach(function (p) { f[p[0]] = sv(m[p[1]]); }); }
      f.pCorte = sv(pc.corte); f.pAterro = sv(pc.aterro); f.pConcreto = sv(pc.concreto); f.pGabiao = sv(pc.gabiao);
      this._cam = arr(op.camadas).map(function (c) { return { nome: c.nome, topo: sv(c.topo), gamma: sv(c.gamma), gsat: sv(c.gsat), c: sv(c.c), phi: sv(c.phi) }; });
      return f;
    },
    lista: function () { var C = CT(); if (!C) return []; var st = estado(), res = {}; arr(st && st.contencoes).forEach(function (e) { res[String(e.id)] = e; }); return C.ultimas(this._ops()).map(function (op) { return { op: op, el: res[String(op.id)] || null }; }); },
    previa: function () { var C = CT(), op = this._opDoForm(this._id || "previa"); if (!C || !op) return null; return C.resolver(op); },

    /* ---------------- ações */
    analisar: function () {
      var C = CT(), op = this._opDoForm(this._id || "previa"); if (!C || !op) { this._aviso(["Defina a linha da seção (dois pontos, ou eixo e estaca) e o perfil do terreno."]); return false; }
      this._an = C.analisar(op); this._sug = null;
      if (this._an.ok) this._msg = ["FS " + (op.metodo === "fellenius" ? "Fellenius" : "Bishop simplificado") + " = " + fm(this._an.FS, 3) + (this._an.status === "atende" ? " — atende o mínimo informado." : (this._an.status === "abaixo" ? " — ABAIXO do mínimo informado." : " — sem FS mínimo informado (pendente)."))];
      else this._msg = arr(this._an.pendencias).length ? this._an.pendencias : ["Análise sem resultado."];
      this.render(); return this._an;
    },
    sugestoes: function () {
      var S = SG(), op = this._opDoForm(this._id || "previa"); if (!S || !op) { this._aviso(["Defina a seção antes de pedir sugestões."]); return false; }
      var r = S.sugerir(op); this._sug = r; this._an = CT().analisar(op);
      this._msg = r.ok ? (arr(r.opcoes).length ? ["Sugestões calculadas (" + r.opcoes.length + " opções)."] : arr(r.avisos)) : arr(r.pendencias); if (r.ok && !arr(r.opcoes).length) this._msg = arr(r.avisos);
      this.render(); return r;
    },
    aplicarSugestao: function (id) {
      var S = SG(), o = arr(this._sug && this._sug.opcoes).filter(function (x) { return x.id === id; })[0]; if (!o || !o.atende) return false;
      if (o.perfil) this._f.perfilProj = paresTxt(o.perfil);
      if (o.muro) { var m = o.muro, f = this._f; f.mTipo = m.tipo; f.mXPe = sv(m.xPe); f.mSentido = String(m.sentido); f.mCotaBase = sv(m.cotaBase); f.mH = sv(m.H); f.mB = sv(m.B); f.mTc = sv(m.tc); f.mAr = sv(m.ar || 0); f.mDeg = degTxt(m.degraus); f.mAlinhar = m.alinhar || "tardoz"; f.mD = ""; f.mBeta = "0"; }
      this._sug = null; this._msg = ["Sugestão \"" + o.titulo + "\" aplicada ao formulário: confira e clique em " + (this._id ? "Atualizar" : "Criar") + "."]; this.analisar(); return true;
    },
    salvar: function () {
      var C = CT(), op = this._opDoForm(this._id); if (!op || C.valida(op) !== true) { this._aviso(["Faltam dados da seção (linha, perfil do terreno) ou há valor fora da faixa: nada foi criado."]); return false; }
      this._enviar(op); this._id = op.id; this._msg = ["Contenção " + txt(op.nome) + " gravada (Ctrl+Z desfaz)."]; this._refrescar(); return true;
    },
    apagar: function (id) { var C = CT(); this._enviar(C.opApagar(id)); if (String(this._id) === String(id)) this._id = null; this._refrescar(); },
    editar: function (id) {
      var at = this.lista().filter(function (x) { return String(x.op.id) === String(id); })[0]; if (!at) return false;
      this._id = at.op.id; this._f = this._formDaOp(at.op); this._an = null; this._sug = null; this.render(); return true;
    },
    novo: function () { this._id = null; this._f = formVazio(); this._cam = []; this._an = null; this._sug = null; this._msg = []; this.render(); },
    memorial: function (abrir) {
      var M = global.InfContMemorial, p = this.previa(); if (!M || !p || !p.op) { this._aviso(["Complete a seção para gerar o memorial."]); return false; }
      var r = M.gerar({ cont: p, analise: this._an && this._an.ok ? this._an : null, sug: this._sug && this._sug.ok ? this._sug : null }, {}); if (!r.ok) { this._aviso([r.motivo]); return false; }
      this._ultimoMemorial = r;
      if (abrir !== false) { try { var w = global.open("", "_blank"); if (w) { w.document.write(r.html); w.document.close(); } else this._baixar("memorial-contencao.html", r.html, "text/html"); } catch (e) { this._baixar("memorial-contencao.html", r.html, "text/html"); } }
      this._msg = ["Memorial gerado: " + r.pendencias.length + " pendência(s) listada(s)."]; this.render(); return r;
    },
    pranchas: function () {
      var P = global.InfContPranchas, p = this.previa(); if (!P || !p || !p.op) { this._aviso(["Complete a seção para gerar as pranchas."]); return false; }
      var r = P.gerar({ cont: p, analise: this._an && this._an.ok ? this._an : null, sug: this._sug && this._sug.ok ? this._sug : null }, { codigo: "CNT-" + txt(this._id || "NOVO").slice(-4).toUpperCase(), revisao: "R00" });
      if (!r.ok) { this._aviso(r.avisos); return false; }
      this._ultimasPranchas = r;
      var PDF = global.SvgPdf; if (!PDF) { this._aviso(["O gerador de PDF (js/svgpdf.js) não carregou."]); return false; }
      this._baixar("pranchas-contencao-" + txt(this._id || "novo") + ".pdf", PDF.pdf(r.folhas.map(function (q) { return q.svg; }), { titulo: "Contenção" }), "application/pdf");
      this._msg = ["Pranchas geradas: " + r.folhas.length + " folha(s)."].concat(arr(r.avisos)); this.render(); return r;
    },
    _aviso: function (m) { this._msg = arr(m); toast(arr(m)[0] || "", "erro"); this.render(); },
    _refrescar: function () { var self = this; if (this._painel) { this.render(); setTimeout(function () { if (self._painel) self.render(); }, 80); } },

    /* ---------------- planta 2D: a linha da seção e a pegada do muro */
    anotarPlanta: function () {
      var out = [], st = estado();
      try {
        arr(st && st.contencoes).forEach(function (el) {
          if (!el || !el.op || !el.op.p0) return; var o = el.op, dx = o.p1[0] - o.p0[0], dz = o.p1[1] - o.p0[1], L = Math.sqrt(dx * dx + dz * dz) || 1, ux = dx / L, uz = dz / L, nx = -uz, nz = ux, seg = [o.p0[0], o.p0[1], o.p1[0], o.p1[1]], rot = txt(el.nome);
          if (el._g && el._g.muro) { var mu = el._g.muro, a = mu.xPe, b = mu.xPe + mu.sentido * mu.B, w = (el.op.comprimento || 10) / 2;
            [[a, -w, a, w], [b, -w, b, w], [a, -w, b, -w], [a, w, b, w]].forEach(function (q) { seg.push(o.p0[0] + ux * q[0] + nx * q[1], o.p0[1] + uz * q[0] + nz * q[1], o.p0[0] + ux * q[2] + nx * q[3], o.p0[1] + uz * q[2] + nz * q[3]); }); rot += " — muro " + txt(mu.tipo); }
          out.push({ id: "inf-cont-" + el.id, seg: seg, tx: [[(o.p0[0] + o.p1[0]) / 2 + nx * 1.5, (o.p0[1] + o.p1[1]) / 2 + nz * 1.5, rot]] });
        });
      } catch (e) { /* o desenho nunca derruba a planta */ }
      return out;
    },
    registrarQto: function (st, mo) {
      var n = 0; if (!st || !mo) return n;
      arr(st.contencoes).forEach(function (el) {
        if (!el || !el.ok) return; var q = el.quantitativos || {}, m = q.muro || {}, tipo = "IFCBUILDINGELEMENTPROXY";
        var qto = { comprimento: el.op.comprimento || 0, corte: q.corte || q.corteM2 || 0, aterro: q.aterro || q.aterroM2 || 0, concreto: m.concreto || m.concretoM3m || 0, gabiao: m.gabiao || m.gabiaoM3m || 0, forma: m.forma || m.formaM2m || 0, contagem: 1 };
        mo.tipos[tipo] = (mo.tipos[tipo] || 0) + 1; mo.qto[el.id] = qto;
        mo.elementos.push({ id: el.id, uid: "edit:" + el.id, mid: "edit", arquivo: mo.nome, tipo: tipo, nome: "Contenção — " + txt(el.nome) + " (" + el.id + ")", etapa: null, codOrc: null, qto: qto, disciplina: "arquitetura" });
        mo.nEl++; n++;
      });
      return n;
    },

    /* ---------------- 3D: o muro em prismas e o perfil de projeto em faixa */
    desenhar3d: function (grp0, T3, st) {
      var L = arr(st && st.contencoes).filter(function (e) { return e && e.op && e._g; }); this._T3 = T3; this._grp0 = grp0; if (!L.length || !T3 || !grp0) return;
      var grp = new T3.Group(); grp.name = "inf-contencoes"; grp.userData.infContencoes = true; grp0.add(grp);
      var matM = new T3.MeshLambertMaterial({ color: 0xa8a49a, side: T3.DoubleSide }), matG = new T3.MeshLambertMaterial({ color: 0x8b7d5a, side: T3.DoubleSide }), matP = new T3.MeshLambertMaterial({ color: 0x6f9a52, side: T3.DoubleSide, transparent: true, opacity: 0.55 });
      function semRaio(o) { o.raycast = function () {}; return o; }
      /* triangulação por recorte de orelhas (polígono simples, qualquer orientação) */
      function orelhas(P) {
        var n = P.length, idx = [], i, s = 0; for (i = 0; i < n; i++) idx.push(i); for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } if (s < 0) idx.reverse();
        var tri = [], g = 0;
        function dentro(p, a, b, c) { function cr(u, v, w) { return (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]); } return cr(a, b, p) >= 0 && cr(b, c, p) >= 0 && cr(c, a, p) >= 0; }
        while (idx.length > 3 && g++ < 500) {
          var cortou = false;
          for (i = 0; i < idx.length; i++) {
            var i0 = idx[(i + idx.length - 1) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length], A = P[i0], B = P[i1], Cc = P[i2];
            if ((B[0] - A[0]) * (Cc[1] - A[1]) - (B[1] - A[1]) * (Cc[0] - A[0]) <= 1e-12) continue;
            var ok = true, j; for (j = 0; j < idx.length; j++) { var k = idx[j]; if (k === i0 || k === i1 || k === i2) continue; if (dentro(P[k], A, B, Cc)) { ok = false; break; } }
            if (ok) { tri.push([i0, i1, i2]); idx.splice(i, 1); cortou = true; break; }
          }
          if (!cortou) break;
        }
        if (idx.length === 3) tri.push([idx[0], idx[1], idx[2]]); return tri;
      }
      function prismaPoly(poly, o, w, mat) {
        var dx = o.p1[0] - o.p0[0], dz = o.p1[1] - o.p0[1], Ls = Math.sqrt(dx * dx + dz * dz) || 1, ux = dx / Ls, uz = dz / Ls, nx = -uz, nz = ux, n = poly.length, pos = [], idx = [], i;
        [-w, w].forEach(function (off) { poly.forEach(function (q) { pos.push(o.p0[0] + ux * q[0] + nx * off, q[1], o.p0[1] + uz * q[0] + nz * off); }); });
        orelhas(poly).forEach(function (t) { idx.push(t[0], t[1], t[2], n + t[0], n + t[2], n + t[1]); });
        for (i = 0; i < n; i++) { var j = (i + 1) % n; idx.push(i, j, n + j, i, n + j, n + i); }
        var g = new T3.BufferGeometry(); g.setAttribute("position", new T3.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return semRaio(new T3.Mesh(g, mat));
      }
      try {
        L.forEach(function (el) {
          var o = el.op, g = el._g, w = (o.comprimento || 10) / 2;
          arr(g.partes).forEach(function (p) { if (p.poly && p.poly.length >= 3) grp.add(prismaPoly(p.poly, o, w, o.muro && o.muro.tipo === "gabiao" ? matG : matM)); });
          if (g.perfilProj) { var pp = g.perfilProj, i, pos = [], idx = []; for (i = 0; i + 1 < pp.length; i += 2) { [-w, w].forEach(function (off) { var dx = o.p1[0] - o.p0[0], dz = o.p1[1] - o.p0[1], Ls = Math.sqrt(dx * dx + dz * dz) || 1; pos.push(o.p0[0] + dx / Ls * pp[i] - dz / Ls * off, pp[i + 1] + 0.02, o.p0[1] + dz / Ls * pp[i] + dx / Ls * off); }); }
            for (i = 0; i + 3 < pos.length / 3; i += 2) idx.push(i, i + 1, i + 2, i + 1, i + 3, i + 2);
            var gg = new T3.BufferGeometry(); gg.setAttribute("position", new T3.Float32BufferAttribute(pos, 3)); gg.setIndex(idx); gg.computeVertexNormals(); var me = semRaio(new T3.Mesh(gg, matP)); me.name = "cont-perfil-projeto"; grp.add(me); }
        });
      } catch (e) { /* o desenho nunca derruba o 3D */ }
    },

    /* ---------------- o desenho da seção na janela (canvas: redesenha ao redimensionar) */
    desenharSecao: function () {
      var cv = this._canvas; if (!cv) return; var C = CT(), op = this._opDoForm(this._id || "previa"), W = Math.max(280, (cv.parentNode && cv.parentNode.clientWidth) - 4 || 640), H = 280; cv.width = W; cv.height = H; var g = cv.getContext && cv.getContext("2d"); if (!g) return;
      g.fillStyle = "#fafafa"; g.fillRect(0, 0, W, H); if (!C || !op) { g.fillStyle = "#6b7280"; g.font = "12px sans-serif"; g.fillText("Defina a linha da seção e amostre o perfil do terreno.", 12, 24); return; }
      var Es = global.InfContEstab || dep("InfContEstab", "./infcontestab.js"), P = Es.perfilDe(C.perfilAnalise(op)), Pe = Es.perfilDe(op.perfilExist); if (P.n < 2) { g.fillStyle = "#6b7280"; g.font = "12px sans-serif"; g.fillText("Sem perfil do terreno: clique em \"Amostrar perfil\".", 12, 24); return; }
      var an = this._an && this._an.ok ? this._an : null, met = op.metodo === "fellenius" ? "fellenius" : "bishop", r = an ? an[met] : null, cir = r && r.circulo, el = null; try { el = C.resolver(op); } catch (e) { el = null; }
      var vv = C.janelaVista(op, an, el) || { x0: P.xmin, x1: P.xmax, y0: Math.min.apply(null, P.Y), y1: Math.max.apply(null, P.Y) }, xmin = vv.x0, xmax = vv.x1, ymin = vv.y0, ymax = vv.y1;
      var pad = 14, k = Math.min((W - 2 * pad) / Math.max(xmax - xmin, 1), (H - 2 * pad - 14) / Math.max(ymax - ymin, 1)); function X(x) { return pad + (x - xmin) * k; } function Y(y) { return H - pad - 10 - (y - ymin) * k; }
      g.lineWidth = 1; g.strokeStyle = "#9ca3af"; arr(op.camadas).forEach(function (c, i) { if (i > 0 && fin(c.topo)) { g.setLineDash([4, 3]); g.beginPath(); g.moveTo(X(xmin), Y(c.topo)); g.lineTo(X(xmax), Y(c.topo)); g.stroke(); g.setLineDash([]); g.fillStyle = "#6b7280"; g.font = "10px sans-serif"; g.fillText(txt(c.nome), X(xmax) - 6 - g.measureText(txt(c.nome)).width, Y(c.topo) - 2); } });
      function linha(Pp, cor, lw) { g.strokeStyle = cor; g.lineWidth = lw; g.beginPath(); var i; for (i = 0; i < Pp.n; i++) { if (i) g.lineTo(X(Pp.X[i]), Y(Pp.Y[i])); else g.moveTo(X(Pp.X[i]), Y(Pp.Y[i])); } g.stroke(); }
      if (Pe.n > 1) linha(Pe, "#9ca3af", 1.2); linha(P, "#7c4a14", 2.2);
      if (el && el._g) arr(el._g.partes).forEach(function (p) { g.fillStyle = "rgba(120,120,120,.55)"; g.strokeStyle = "#374151"; g.lineWidth = 1.5; g.beginPath(); p.poly.forEach(function (q, i) { if (i) g.lineTo(X(q[0]), Y(q[1])); else g.moveTo(X(q[0]), Y(q[1])); }); g.closePath(); g.fill(); g.stroke(); });
      if (cir) { g.strokeStyle = "#b91c1c"; g.lineWidth = 2; g.beginPath(); Es.superficie(r, 80).forEach(function (q, i2) { if (i2) g.lineTo(X(q[0]), Y(q[1])); else g.moveTo(X(q[0]), Y(q[1])); }); g.stroke();
        g.fillStyle = "#b91c1c"; g.font = "bold 12px sans-serif"; g.fillText("FS " + (met === "bishop" ? "Bishop" : "Fellenius") + " = " + fm(r.FS, 3) + (an.fsMin != null ? "  (mín. " + fm(an.fsMin, 2) + " — " + (an.status === "atende" ? "atende" : "NÃO atende") + ")" : "  (FS mínimo pendente)"), 12, 16); if (r.trinca) { g.font = "11px sans-serif"; g.fillText("trinca de tração no topo: " + fm(r.trinca.z, 2) + " m", 12, 30); } }
    },

    /* ---------------- janela */
    fechar: function () { if (global.InfJanela && this._painel) global.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; this._canvas = null; },
    abrirPainel: function (id) {
      var d = typeof document !== "undefined" ? document : null; if (!d) return false; if (id != null) this.editar(id);
      if (this._painel && global.InfJanela && global.InfJanela.destacada(this._painel)) { this.render(); return true; }
      if (!this._painel) { var p = d.createElement("div"); p.id = "inf-cont-painel"; p.style.cssText = "position:fixed;right:14px;top:96px;width:760px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px"; d.body.appendChild(p); this._painel = p; }
      this.render(); return true;
    },
    _campo: function (rot, chave, larg, dica, lista) {
      var self = this, E = this._el.bind(this), f = this._f, inp;
      if (lista) { inp = E("select", { "data-cont-campo": chave, style: "min-width:74px;padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, lista.map(function (o) { var op = E("option", { value: o[0], texto: o[1] }); if (String(f[chave]) === String(o[0])) op.setAttribute("selected", "selected"); return op; })); }
      else inp = E("input", { type: "text", "data-cont-campo": chave, value: f[chave], style: "width:" + (larg || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" });
      inp.onchange = function () { f[chave] = inp.value; self.render(); };
      return E("label", { title: dica || "", style: "display:inline-flex;flex-direction:column;gap:1px;margin:3px 8px 3px 0;color:#374151" }, [E("span", { texto: rot }), inp]);
    },
    _botao: function (rot, attr, fn, estilo) { var b = this._el("button", { type: "button", style: "padding:4px 10px;cursor:pointer;" + (estilo || ""), texto: rot, onclick: fn }); b.setAttribute(attr, "1"); return b; },
    render: function () {
      var self = this, p = this._painel, C = CT(); if (!p || !C) return;
      var rolagem = p.scrollTop, f = this._f, E = this._el.bind(this); p.innerHTML = "";
      try { if (global.InfJanela) global.InfJanela.adotar(p, { tipo: "inf-cont", titulo: "Contenções e taludes", rolar: true, aoFechar: function () { self.fechar(); }, aoRedimensionar: function () { self.desenharSecao(); } }); } catch (eJan) {}
      var cab = E("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" }); cab.appendChild(E("b", { texto: "Contenções e taludes" }));
      var L = this.lista(), sel = E("select", { "data-cont-sel": "1", style: "max-width:240px", onchange: function () { if (sel.value === "") self.novo(); else self.editar(sel.value); } }, [E("option", { value: "", texto: "— nova seção —" })].concat(L.map(function (x) { var o = E("option", { value: x.op.id, texto: txt(x.op.nome) || x.op.id }); if (String(x.op.id) === String(self._id)) o.setAttribute("selected", "selected"); return o; })));
      cab.appendChild(sel); p.appendChild(cab);
      var corpo = E("div", { style: "padding:10px 12px" }); p.appendChild(corpo);
      corpo.appendChild(E("div", { style: "color:#6b7280;margin-bottom:6px", texto: "γ, γsat, c' e φ' das camadas, os FS mínimos (com a fonte), γ do muro, δ da base, σ adm e os preços são DADOS DO PROJETISTA: o campo vazio vira \"pendente\", nunca um valor assumido. A NBR 11682 não está na biblioteca: o FS mínimo é premissa, fonte não conferida." }));
      var cvBox = E("div", { style: "border:1px solid #d1d5db;border-radius:4px;margin:4px 0;background:#fafafa" }), cv = E("canvas", { "data-cont-canvas": "1", style: "display:block;width:100%;height:280px" }); cvBox.appendChild(cv); corpo.appendChild(cvBox); this._canvas = cv;
      /* 1. seção */
      corpo.appendChild(E("h4", { style: "margin:8px 0 2px", texto: "1. Seção de análise" }));
      var l1 = E("div", null); l1.appendChild(this._campo("Nome", "nome", 120)); l1.appendChild(this._campo("Definida por", "modo", 90, "", [["linha", "linha na planta"], ["eixo", "estaca do eixo"]]));
      if (f.modo === "eixo") { var ex = this.eixos(); l1.appendChild(this._campo("Eixo", "eixoId", 90, "", [["", "(primeiro)"]].concat(ex.map(function (d) { return [d.eixo.id, txt(d.eixo.nome) || d.eixo.id]; })))); l1.appendChild(this._campo("Estaca (m)", "estaca", 70)); l1.appendChild(this._campo("Meia-largura (m)", "semiLargura", 70, "A seção é o corte transversal do eixo, de −L a +L.")); }
      else { l1.appendChild(this._campo("x inicial", "x0", 64)); l1.appendChild(this._campo("z inicial", "z0", 64)); l1.appendChild(this._campo("x final", "x1", 64)); l1.appendChild(this._campo("z final", "z1", 64)); }
      l1.appendChild(this._botao("Amostrar perfil", "data-cont-amostrar", function () { self.amostrarPerfil(); })); corpo.appendChild(l1);
      var l1b = E("div", null); l1b.appendChild(this._campo("Perfil existente (x:cota; …)", "perfilExist", 360, "Distância ao longo da linha e cota. Amostrado do terreno ou digitado.")); l1b.appendChild(this._campo("Perfil de PROJETO (opcional)", "perfilProj", 360, "Vazio = analisa-se o terreno existente.")); corpo.appendChild(l1b);
      var l1c = E("div", null); l1c.appendChild(this._campo("Cota do fundo do modelo (m)", "fundo", 80, "Premissa de modelo: limite inferior da busca (ex.: cota da base − H).")); l1c.appendChild(this._campo("Método", "metodo", 110, "", [["bishop", "Bishop simplificado"], ["fellenius", "Fellenius"]])); l1c.appendChild(this._campo("Trinca de tração no topo", "trinca", 150, "Em solo com coesão o topo do corte trinca. A profundidade sai de Rankine: 2c'/(γ·√Ka), até a metade da altura do círculo e sem passar do nível d'água.", [["", "automática, seca"], ["agua", "automática, cheia d'água"], ["nao", "sem trinca"]])); l1c.appendChild(this._campo("Comprimento do trecho (m)", "comprimento", 70)); corpo.appendChild(l1c);
      /* 2. camadas */
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "2. Camadas do solo (horizontais, do topo para baixo)" }));
      var lf = E("div", null); lf.appendChild(this._campo("Furo da sondagem", "furo", 70)); lf.appendChild(this._campo("Cota da boca (m)", "cotaBoca", 70)); lf.appendChild(this._botao("Camadas do furo", "data-cont-furo", function () { self.camadasDoFuro(); })); corpo.appendChild(lf);
      var tb = E("table", { style: "border-collapse:collapse;margin:4px 0" }, [E("tr", null, ["Camada", "Topo (cota)", "γ kN/m³", "γsat kN/m³", "c' kPa", "φ' °", ""].map(function (t) { return E("th", { style: "border:1px solid #d1d5db;padding:2px 6px;background:#f3f4f6;font-weight:600", texto: t }); }))]);
      this._cam.forEach(function (c, i) { var tr = E("tr", null); ["nome", "topo", "gamma", "gsat", "c", "phi"].forEach(function (k) { var inp = E("input", { type: "text", "data-cont-cam": i + ":" + k, value: c[k], style: "width:" + (k === "nome" ? 110 : 62) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px" }); if (k === "topo" && i === 0) { inp.disabled = true; inp.title = "A 1ª camada começa no terreno."; } inp.onchange = function () { c[k] = inp.value; self.desenharSecao(); }; tr.appendChild(E("td", { style: "border:1px solid #e5e7eb;padding:1px 3px" }, [inp])); });
        tr.appendChild(E("td", { style: "border:1px solid #e5e7eb;padding:1px 3px" }, [E("button", { type: "button", "data-cont-cam-del": i, title: "Remover camada", style: "cursor:pointer", texto: "×", onclick: function () { self._cam.splice(i, 1); self.render(); } })])); tb.appendChild(tr); });
      corpo.appendChild(tb); corpo.appendChild(this._botao("+ camada", "data-cont-cam-add", function () { self._cam.push({ nome: "", topo: "", gamma: "", gsat: "", c: "", phi: "" }); self.render(); }));
      /* 3. água e sobrecarga */
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "3. Água e sobrecarga" }));
      var l3 = E("div", null); l3.appendChild(this._campo("Água", "aguaModo", 130, "", [["nenhum", "sem nível d'água"], ["ru", "razão de poropressão ru"], ["piezo", "linha piezométrica"]]));
      if (f.aguaModo === "ru") l3.appendChild(this._campo("ru", "ru", 60)); if (f.aguaModo === "piezo") l3.appendChild(this._campo("Linha piezométrica (x:cota; …)", "piezo", 300));
      l3.appendChild(this._campo("Sobrecarga q (kPa)", "sq", 64)); l3.appendChild(this._campo("de x", "sx0", 56)); l3.appendChild(this._campo("até x", "sx1", 56)); corpo.appendChild(l3);
      /* 4. premissas */
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "4. Premissas do projetista (campo vazio = pendente)" }));
      var l4 = E("div", null); [["FS mín. talude", "fsTalude"], ["FS mín. tombamento", "fsTomb"], ["FS mín. deslizamento", "fsDesliz"], ["FS mín. global", "fsGlobal"]].forEach(function (c) { l4.appendChild(self._campo(c[0], c[1], 64)); }); l4.appendChild(this._campo("Fonte dos FS mínimos", "fonteFS", 220, "Documento e página; sem fonte, fica \"fonte não informada\".")); corpo.appendChild(l4);
      var l4b = E("div", null); [["γ concreto kN/m³", "gammaConcreto"], ["γ gabião kN/m³ (= γ pedra·(1−n))", "gammaGabiao"], ["δ da base °", "deltaBase"], ["adesão da base kPa", "adesaoBase"], ["σ adm kPa", "sigAdm"], ["δ solo-muro ° (Coulomb)", "delta"]].forEach(function (c) { l4b.appendChild(self._campo(c[0], c[1], 64, c[1] === "gammaGabiao" ? "Peso específico do GABIÃO (pedra + vazios) = γ da pedra × (1 − porosidade); típico 16 a 19 kN/m³. Não digite o γ da pedra (26 a 27)." : "")); }); l4b.appendChild(this._campo("Teoria de empuxo", "teoria", 90, "", [["rankine", "Rankine"], ["coulomb", "Coulomb"]])); corpo.appendChild(l4b);
      /* 5. muro */
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "5. Muro de contenção (opcional)" }));
      var l5 = E("div", null); l5.appendChild(this._campo("Tipo", "mTipo", 100, "", [["", "sem muro"], ["gravidade", "gravidade"], ["flexao", "flexão (L/T)"], ["gabiao", "gabião"]]));
      if (f.mTipo) { l5.appendChild(this._campo("x do pé (m)", "mXPe", 60)); l5.appendChild(this._campo("sentido (1 ou −1)", "mSentido", 50, "Sentido do pé para o aterro, ao longo de x.")); l5.appendChild(this._campo("cota da base (m)", "mCotaBase", 70)); l5.appendChild(this._campo("H (m)", "mH", 50)); l5.appendChild(this._campo("B (m)", "mB", 50));
        if (f.mTipo === "gravidade") { l5.appendChild(this._campo("topo tc (m)", "mTc", 50)); l5.appendChild(this._campo("recuo do tardoz (m)", "mAr", 50)); }
        if (f.mTipo === "flexao") { [["ponta bp", "mBp"], ["sapata tb", "mTb"], ["fuste topo ts", "mTs"], ["fuste base tsb", "mTsb"]].forEach(function (c) { l5.appendChild(self._campo(c[0] + " (m)", c[1], 50)); }); }
        if (f.mTipo === "gabiao") { l5.appendChild(this._campo("degraus (largura:altura; … de baixo para cima)", "mDeg", 240)); l5.appendChild(this._campo("alinhamento", "mAlinhar", 70, "", [["tardoz", "pelo tardoz"], ["frente", "pela frente"]])); }
        l5.appendChild(this._campo("embutimento D (m)", "mD", 50)); l5.appendChild(this._campo("β do aterro °", "mBeta", 50)); l5.appendChild(this._campo("q no aterro kPa", "mQ", 50)); l5.appendChild(this._campo("passivo na frente", "mPassivo", 60, "O empuxo passivo só entra com o fator de redução abaixo (dado do projetista).", [["nao", "não"], ["sim", "sim"]]));
        if (f.mPassivo === "sim") { l5.appendChild(this._campo("fator do passivo (0 a 1)", "mPassFator", 60, "Redução do empuxo passivo (risco de remoção/erosão do solo da frente). Sem fator, o passivo NÃO entra.")); l5.appendChild(this._campo("passivo no tombamento", "mPassTomb", 60, "Por padrão o passivo ajuda só o deslizamento.", [["nao", "não"], ["sim", "sim"]])); }
        l5.appendChild(this._campo("desprezar c' no empuxo", "mDespC", 60, "A coesão reduz o empuxo ativo, mas a fenda de tração no topo pode encher de água e a coesão do aterro pode não se manter.", [["nao", "não"], ["sim", "sim"]])); }
      corpo.appendChild(l5);
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "6. Preços unitários (R$) — vazios = custo pendente" }));
      var l6 = E("div", null); [["corte R$/m³", "pCorte"], ["aterro R$/m³", "pAterro"], ["concreto R$/m³", "pConcreto"], ["gabião R$/m³", "pGabiao"]].forEach(function (c) { l6.appendChild(self._campo(c[0], c[1], 70)); }); corpo.appendChild(l6);
      /* resultado, sugestões */
      var an = this._an;
      if (an && an.ok) corpo.appendChild(E("div", { "data-cont-resultado": "1", style: "padding:6px 8px;background:#f3f6fa;border-radius:4px;margin:8px 0" }, [E("div", { texto: "Bishop simplificado: FS " + fm(an.bishop.FS, 3) + " · Fellenius: FS " + fm(an.fellenius.FS, 3) + " · método de destaque: " + (an.metodo === "fellenius" ? "Fellenius" : "Bishop simplificado") + " · círculos avaliados: " + txt(an[an.metodo].avaliados) }), E("div", { style: an.status === "abaixo" ? "color:#b00020;font-weight:600" : "", texto: an.status === "atende" ? "Atende o FS mínimo informado (" + fm(an.fsMin, 2) + ")." : (an.status === "abaixo" ? "ABAIXO do FS mínimo informado (" + fm(an.fsMin, 2) + ")." : "FS mínimo não informado: sem veredito.") })].concat(arr(an.avisos).filter(function (a) { return a.indexOf("Trinca de tração") === 0; }).map(function (a) { return E("div", { "data-cont-trinca": "1", texto: a }); }))));
      var sg = this._sug;
      if (sg && sg.ok && arr(sg.opcoes).length) {
        var ts = E("table", { "data-cont-sug": "1", style: "border-collapse:collapse;margin:6px 0;width:100%" }, [E("tr", null, ["Opção", "Parâmetro", "FS resultante", "Atende", "Volume m³/m", "Custo", ""].map(function (t) { return E("th", { style: "border:1px solid #d1d5db;padding:2px 6px;background:#f3f4f6;text-align:left", texto: t }); }))]);
        sg.opcoes.forEach(function (o) { var par = o.atende ? (o.parametros.inclinacao || (o.parametros.largura != null ? "banqueta " + fm(o.parametros.largura, 1) + " m" : o.parametros.rotulo) || "") : "—";
          var tr = E("tr", { style: o.id === sg.sugerida ? "background:#ecfdf5" : (o.atende ? "" : "color:#6b7280") }); [o.titulo + (o.id === sg.sugerida ? (sg.ordem === "custo" ? "  (mais econômica)" : "  (menor volume; sem preços, não é custo)") : ""), par, o.FS != null ? fm(o.FS, 3) : "—", o.atende ? "sim" : (o.pendente ? "pendente (critério)" : "não"), fm(o.volume, 2), o.custo && o.custo.total != null ? "R$ " + fm(o.custo.total, 2) : "pendente (preço)"].forEach(function (t) { tr.appendChild(E("td", { style: "border:1px solid #e5e7eb;padding:2px 6px", texto: t })); });
          tr.appendChild(E("td", { style: "border:1px solid #e5e7eb;padding:2px 6px" }, [o.atende ? E("button", { type: "button", "data-cont-aplicar": o.id, style: "cursor:pointer", texto: "Aplicar", onclick: function () { self.aplicarSugestao(o.id); } }) : E("span", { texto: "" })])); ts.appendChild(tr); });
        corpo.appendChild(ts); corpo.appendChild(E("div", { style: "color:#6b7280", texto: "Larguras, inclinações, razões B/H e degraus são TENTATIVAS de pré-dimensionamento; códigos SINAPI ficam pendentes. " + (sg.ordem === "volume" ? "Sem preços unitários: ordenado pelo volume movimentado." : "") }));
      }
      var barra = E("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
      barra.appendChild(this._botao("Analisar", "data-cont-analisar", function () { self.analisar(); })); barra.appendChild(this._botao("Sugestões", "data-cont-sugestoes", function () { self.sugestoes(); }));
      barra.appendChild(this._botao(this._id ? "Atualizar contenção" : "Criar contenção", "data-cont-salvar", function () { self.salvar(); })); barra.appendChild(this._botao("Memorial", "data-cont-memorial", function () { self.memorial(); })); barra.appendChild(this._botao("Pranchas (PDF)", "data-cont-pranchas", function () { self.pranchas(); }));
      if (this._id) barra.appendChild(this._botao("Apagar", "data-cont-apagar", function () { if (!global.confirm || global.confirm("Apagar a contenção?")) self.apagar(self._id); }, "background:#7f1d1d;color:#fff;border:0;border-radius:4px"));
      barra.appendChild(this._botao("Fechar", "data-fechar", function () { self.fechar(); })); corpo.appendChild(barra);
      this._msg.forEach(function (m) { corpo.appendChild(E("div", { style: "color:#374151;margin-top:4px", texto: m })); });
      p.scrollTop = rolagem; this.desenharSecao();
    }
  };

  global.InfContUI = InfContUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfContUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
