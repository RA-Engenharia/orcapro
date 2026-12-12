/* =====================================================================
 * infilumui.js — TELA DA ILUMINAÇÃO VIÁRIA (INF-11, NativBIM Infra). Fiação fina sobre os motores js/infilum.js (op e resultado), js/infilumcalc.js (postes, fotometria, rede),
 * js/infilumies.js (IES/LDT), js/infilummemorial.js e js/infilumpranchas.js. Nada é calculado aqui.
 *
 * O QUE ESTÁ AQUI
 *   · O BOTÃO "Iluminação" (aba Infraestrutura › Iluminação e sinalização) abre a JANELA "Iluminação viária" (js/infjanela.js: arrastar, ampliar, abrir em outra janela; o desenho refaz ao redimensionar).
 *   · O FORMULÁRIO: eixo da via (INF-3), trecho, disposição (unilateral, bilateral, alternada), espaçamento, recuo, altura, braço, inclinação, pontos a evitar (acessos e árvores), larguras de pista e calçada,
 *     fator de manutenção, requisitos INFORMADOS (a NBR 5101 não está na biblioteca: o resultado diz "não verificado contra a norma") e os dados da rede (concessionária, informados).
 *   · O ARQUIVO FOTOMÉTRICO (IES LM-63 ou LDT) é carregado pela pessoa; sem ele o resultado é "pendente" (nenhuma luminária genérica).
 *   · O RESULTADO: Emed, Emin, Emax, U0 e Emin/Emax por região, a grade colorida por faixa de lux (SVG da própria janela), os circuitos e a queda de tensão, os quantitativos e as pendências.
 *   · CRIAR / ATUALIZAR / APAGAR (op infIluminacao), MEMORIAL (HTML) e PRANCHAS (PDF A1).
 *   · O 3D: postes, braços e luminárias em um grupo próprio; a PLANTA ganha os postes numerados; os quantitativos do modelo ganham uma linha por projeto.
 * ES5 (js/): a conta toda é dos motores (rodam no Node: tools/test-infilum*.js).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function IL() { return dep("InfIlum", "./infilum.js"); }
  function IES() { return dep("InfIlumIES", "./infilumies.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fm(v, c) { return v != null && v !== "" && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }
  function estado() { var b = global.BIM, e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  var CORES = ["#fde68a", "#fcd34d", "#fbbf24", "#f59e0b", "#d97706", "#b45309"];
  /* (rótulo, chave, largura, dica): o que o formulário guarda é texto; vira número só na hora de montar a op */
  var CAMPOS = [["Nome", "nome", 120, ""], ["1º poste a partir do início (m)", "primeiro", 60, "Deslocamento da estaca inicial do trecho até o primeiro poste"], ["Espaçamento (m)", "espacamento", 60, ""], ["Recuo da borda da pista (m)", "recuo", 60, "Distância da borda da pista ao poste; negativo = sobre a pista"],
    ["Altura de montagem (m)", "altura", 60, ""], ["Braço (m)", "braco", 55, "Projeção horizontal do braço"], ["Inclinação (graus)", "inclinacao", 55, "Inclina o eixo óptico para a rua"], ["Deslocamento máx. (m)", "maxDesloc", 60, "Quanto o poste pode andar para fugir de acesso/árvore; vazio = S/4"],
    ["Pista esquerda (m)", "larguraPistaE", 60, "Vazio = a da seção do eixo"], ["Pista direita (m)", "larguraPistaD", 60, ""], ["Calçada esquerda (m)", "larguraCalcE", 60, ""], ["Calçada direita (m)", "larguraCalcD", 60, ""],
    ["Passo da grade (m)", "passoGrade", 55, "Padrão 1 m"], ["Fator de manutenção (0 a 1)", "fm", 60, "Dado do projetista: vazio = só valores iniciais"], ["Fluxo real da luminária (lm)", "lmReal", 70, "Escala a curva do arquivo; vazio = o do arquivo"]];
  var CAMPOS_REQ = [["Classe da via (texto)", "rqClasse", 110, "Texto livre do projetista"], ["Emed mínimo pista (lx)", "rqEmed", 60, "Valor INFORMADO: a NBR 5101 não está na biblioteca"], ["U0 mínimo pista", "rqU0", 55, ""], ["Fonte do requisito", "rqFonte", 220, "Onde você leu (norma, edição, tabela)"],
    ["Emed mínimo calçada (lx)", "rcEmed", 60, ""], ["U0 mínimo calçada", "rcU0", 55, ""], ["Fonte (calçada)", "rcFonte", 160, ""]];
  var CAMPOS_REDE = [["Tensão (V)", "rdV", 55, "Dado da concessionária"], ["Fator de potência", "rdFp", 55, ""], ["Seção do condutor (mm²)", "rdSecao", 60, ""], ["Resistividade (Ω·mm²/m)", "rdRho", 65, "Na temperatura de projeto"], ["Potência por luminária (W)", "rdPot", 65, "Vazio = a do arquivo fotométrico"],
    ["Máx. de postes por circuito", "rdMax", 60, "Limite da concessionária"], ["Queda máxima (%)", "rdQueda", 55, "Limite da concessionária"]];
  function formVazio() {
    return { nome: "", eixoId: "", s0: "", s1: "", disposicao: "unilateral", lado: "E", primeiro: "", espacamento: "", recuo: "", altura: "", braco: "", inclinacao: "", maxDesloc: "", larguraPistaE: "", larguraPistaD: "", larguraCalcE: "", larguraCalcD: "", passoGrade: "", fm: "", lmReal: "", evitar: "",
      rqClasse: "", rqEmed: "", rqU0: "", rqFonte: "", rcEmed: "", rcU0: "", rcFonte: "", rdV: "", rdFp: "", rdSecao: "", rdRho: "", rdPot: "", rdMax: "", rdQueda: "", rdFases: "1", rdTipo: "subterranea" };
  }
  function s(v) { return v == null || (typeof v === "number" && !isFinite(v)) ? "" : String(v).replace(".", ","); }
  function parseEvitar(t) { var o = []; txt(t).split(/[\n]+/).forEach(function (l) { var q = l.trim().split(/[;\s]+/).filter(Boolean); if (q.length >= 2) { var x = num(q[0], NaN), z = num(q[1], NaN), r = num(q[2], 2); if (fin(x) && fin(z)) o.push(x, z, r); } }); return o; }
  function evitarTxt(a) { var o = []; for (var i = 0; i + 2 < arr(a).length; i += 3) o.push(s(a[i]) + "; " + s(a[i + 1]) + "; " + s(a[i + 2])); return o.join("\n"); }

  var InfIlumUI = {
    _ui: null, _painel: null, _id: null, _f: formVazio(), _fot: null, _msg: [], _cache: null, _grp0: null, _T3: null,
    ativo: previa,
    _el: function (tag, at, filhos) {
      var d = (this._painel && this._painel.ownerDocument) || global.document, e = d.createElement(tag), k;
      if (at) for (k in at) { if (k === "style") e.style.cssText = at[k]; else if (k === "texto") e.textContent = at[k]; else if (k.indexOf("on") === 0) e[k] = at[k]; else e.setAttribute(k, at[k]); }
      arr(filhos).forEach(function (f) { if (f == null) return; e.appendChild(typeof f === "string" ? d.createTextNode(f) : f); });
      return e;
    },
    _ops: function () { var b = global.BIM; try { return b && b.editarOps ? b.editarOps() : []; } catch (e) { return []; } },
    _enviar: function (o) { var b = global.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(o); return !!(b && b.instOp && b.instOp(o)); },
    _baixar: function (nome, dados, mime) { if (this._ui && this._ui._baixarArq) return this._ui._baixarArq(nome, dados, mime); return false; },
    novoId: function () { return "ilu" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },
    /* o resultado de todos os projetos do ESTADO (replay), calculado uma vez por lista de ops */
    resolvidos: function (st) {
      var o = st && st.infIlum && st.infIlum.ops; if (!o || !o.length || !IL()) return [];
      if (this._cache && this._cache.ref === o) return this._cache.res;
      var r = []; try { r = IL().resolverTodas(o).filter(function (x) { return x && x.ok; }); } catch (e) { r = []; }
      this._cache = { ref: o, res: r }; return r;
    },
    contar: function (st) { return this.resolvidos(st).length; },

    /* ---------------- fita */
    registrar: function (reg, ui) {
      this._ui = ui; var self = this, Rb = global.BimRibbon;
      if (!reg || !previa() || !IL()) return false;
      if (Rb && Rb.acrescentar) /* ⚠ a lista vai escrita aqui (não por uma função): o tools/test-bimdisciplinas.js lê os `acrescentar(` do código-fonte para saber que o comando existe */ Rb.acrescentar("massa-terreno", "Massa e terreno", "Iluminação e sinalização", [{ id: "inf-ilum-abrir", rotulo: "Iluminação", icone: "tabela", grande: true, dica: "Iluminação viária: posiciona os postes ao longo do eixo (disposição, espaçamento, recuo, altura, braço), carrega o arquivo fotométrico IES/LDT da luminária, calcula a iluminância ponto a ponto (Emed, Emin, U0), a rede (circuitos e queda de tensão) e gera quantitativos, memorial e pranchas." }], "anotar");
      reg["inf-ilum-abrir"] = function () { self.abrirPainel(); return true; };
      return true;
    },

    /* ---------------- formulário <-> op */
    eixos: function () { var X = global.InfEixoUI, st = estado(); if (!X || !X.eixosDasOps) return []; return X.eixosDasOps(this._ops()).map(function (p) { return X.dadosDe(p, st); }).filter(function (d) { return d && d.A && d.A.ok; }); },
    _opDoForm: function (id) {
      var I = IL(), f = this._f; if (!I || !f.eixoId) return null;
      var def = { id: id || this._id || this.novoId(), nome: f.nome, eixoId: f.eixoId, s0: f.s0, s1: f.s1, disposicao: f.disposicao, lado: f.lado, evitar: parseEvitar(f.evitar), fot: this._fot };
      ["primeiro", "espacamento", "recuo", "altura", "braco", "inclinacao", "maxDesloc", "larguraPistaE", "larguraPistaD", "larguraCalcE", "larguraCalcD", "passoGrade", "fm", "lmReal"].forEach(function (k) { if (f[k] !== "") def[k] = f[k]; });
      if (f.rqEmed !== "" || f.rqU0 !== "" || f.rqClasse) def.requisito = { classe: f.rqClasse, EmedMin: f.rqEmed, U0Min: f.rqU0, fonte: f.rqFonte };
      if (f.rcEmed !== "" || f.rcU0 !== "") def.reqCalcada = { classe: "calçada", EmedMin: f.rcEmed, U0Min: f.rcU0, fonte: f.rcFonte };
      if (f.rdV !== "" || f.rdSecao !== "" || f.rdMax !== "") def.rede = { V: f.rdV, fp: f.rdFp, secao: f.rdSecao, rho: f.rdRho, potencia: f.rdPot, maxPostes: f.rdMax, quedaMax: f.rdQueda, fases: f.rdFases, tipo: f.rdTipo };
      return I.opIlum(def);
    },
    _formDaOp: function (op) {
      var f = formVazio(), q = op.requisito || {}, c = op.reqCalcada || {}, r = op.rede || {};
      f.nome = op.nome || ""; f.eixoId = op.eixoId; f.s0 = s(op.s0); f.s1 = s(op.s1); f.disposicao = op.disposicao; f.lado = op.lado; f.evitar = evitarTxt(op.evitar);
      ["primeiro", "espacamento", "recuo", "altura", "braco", "inclinacao", "maxDesloc", "larguraPistaE", "larguraPistaD", "larguraCalcE", "larguraCalcD", "passoGrade", "fm", "lmReal"].forEach(function (k) { f[k] = s(op[k]); });
      f.rqClasse = q.classe || ""; f.rqEmed = s(q.EmedMin); f.rqU0 = s(q.U0Min); f.rqFonte = q.fonte || ""; f.rcEmed = s(c.EmedMin); f.rcU0 = s(c.U0Min); f.rcFonte = c.fonte || "";
      f.rdV = s(r.V); f.rdFp = s(r.fp); f.rdSecao = s(r.secao); f.rdRho = s(r.rho); f.rdPot = s(r.potencia); f.rdMax = s(r.maxPostes); f.rdQueda = s(r.quedaMax); f.rdFases = r.fases || "1"; f.rdTipo = r.tipo || "subterranea";
      return f;
    },
    lista: function () { var I = IL(); return I ? I.ultimas(this._ops()) : []; },
    /* a prévia (sem criar a op): o motor resolve a op do formulário com as ops do eixo */
    previa: function () {
      var I = IL(), op = this._opDoForm(this._id || "previa"); if (!I || !op) return null;
      var ops = this._ops().concat([op]); try { return I.resolver(op, ops); } catch (e) { return null; }
    },

    /* ---------------- ações */
    carregarArquivo: function (nome, texto) {
      var E = IES(); if (!E) { this._aviso(["Leitor IES/LDT não carregou (js/infilumies.js)."]); return false; }
      var r = E.parse(texto, nome);
      if (!r.ok) { this._aviso([txt(r.erro || "Arquivo fotométrico inválido.")].concat(arr(r.avisos))); return false; }
      this._fot = r.fot; this._msg = ["Arquivo fotométrico \"" + nome + "\" lido (" + r.fot.angV.length + " × " + r.fot.angH.length + " pontos, " + (r.fot.lm ? fm(r.fot.lm, 0) + " lm" : "fluxo não informado") + ")."].concat(arr(r.avisos)); this.render(); return true;
    },
    salvar: function () {
      var I = IL(), op = this._opDoForm(this._id); if (!op || I.valida(op) !== true) { this._aviso(["Faltam dados (eixo, espaçamento, recuo, altura, braço) ou há valor fora da faixa: nada foi criado."]); return false; }
      this._enviar(op); this._id = op.id; this._msg = ["Iluminação " + txt(op.nome || op.id) + " gravada (Ctrl+Z desfaz)."]; this._refrescar(); return true;
    },
    apagar: function (id) { this._enviar(IL().opApagar(id)); if (String(this._id) === String(id)) this._id = null; this._refrescar(); },
    editar: function (id) {
      var op = this.lista().filter(function (o) { return String(o.id) === String(id); })[0]; if (!op) return false;
      this._id = op.id; this._f = this._formDaOp(op); this._fot = op.fot || null; this.render(); return true;
    },
    novo: function () { this._id = null; this._f = formVazio(); this._fot = null; this._msg = []; this.render(); },
    memorial: function (abrir) {
      var M = global.InfIlumMemorial, p = this.previa(); if (!M || !p || !p.ok) { this._aviso(["Complete o projeto (eixo, espaçamento, recuo, altura, braço) para gerar o memorial."]); return false; }
      var r = M.gerar({ ilum: p }, {}); if (!r.ok) { this._aviso([r.motivo]); return false; }
      if (abrir !== false) { try { var w = global.open("", "_blank"); if (w) { w.document.write(r.html); w.document.close(); } else this._baixar("memorial-iluminacao.html", r.html, "text/html"); } catch (e) { this._baixar("memorial-iluminacao.html", r.html, "text/html"); } }
      this._msg = ["Memorial gerado: " + r.pendencias.length + " pendência(s) listada(s)."]; this.render(); return r;
    },
    pranchas: function () {
      var P = global.InfIlumPranchas, p = this.previa(); if (!P || !p || !p.ok) { this._aviso(["Complete o projeto para gerar as pranchas."]); return false; }
      var r = P.gerar({ ilum: p }, { codigo: "ILU-" + txt(this._id || "NOVO").slice(-4).toUpperCase(), revisao: "R00" });
      if (!r.ok) { this._aviso(r.avisos); return false; }
      var PDF = global.SvgPdf; if (!PDF) { this._aviso(["O gerador de PDF (js/svgpdf.js) não carregou."]); return false; }
      this._baixar("pranchas-iluminacao-" + txt(this._id || "novo") + ".pdf", PDF.pdf(r.folhas.map(function (x) { return x.svg; }), { titulo: "Iluminação viária" }), "application/pdf");
      this._msg = ["Pranchas geradas: " + r.folhas.length + " folha(s)."].concat(arr(r.avisos)); this.render(); return r;
    },
    _aviso: function (m) { this._msg = arr(m); toast(arr(m)[0] || "", "erro"); this.render(); },
    _refrescar: function () { var self = this; if (this._painel) { this.render(); setTimeout(function () { if (self._painel) self.render(); }, 80); } },

    /* ---------------- planta 2D: postes numerados, a ponta do braço e o rótulo */
    anotarPlanta: function () {
      var out = [], st = estado();
      try {
        this.resolvidos(st).forEach(function (r) {
          var seg = [], tx = [], P = r.postes.postes, passo = Math.max(1, Math.ceil(P.length / 40));
          P.forEach(function (p, i) {
            seg.push(p.x - 0.4, p.z, p.x + 0.4, p.z, p.x, p.z - 0.4, p.x, p.z + 0.4, p.x, p.z, p.lx, p.lz);
            if (i % passo === 0) tx.push([p.x, p.z + (p.lado === "D" ? 1.4 : -1.0), "P" + p.n]);
          });
          if (P.length) tx.push([P[0].x, P[0].z - 3, txt(r.nome) + " — " + P.length + " postes" + (r.fotometria && r.fotometria.ok && r.fotometria.grade[0] ? " — Emed " + fm((r.fotometria.grade[0].mantido || r.fotometria.grade[0].ini).Emed, 1) + " lx" : "")]);
          out.push({ id: "inf-ilum-" + r.id, seg: seg, tx: tx });
        });
      } catch (e) { /* o desenho nunca derruba a planta */ }
      return out;
    },
    registrarQto: function (st, mo) {
      var n = 0; if (!st || !mo) return n;
      this.resolvidos(st).forEach(function (r) {
        var q = r.rede && r.rede.quantitativos || {}, tipo = "IFCBUILDINGELEMENTPROXY", id = "ilum-" + r.id, qto = { postes: r.postes.postes.length, luminarias: r.postes.postes.length, cabo: q.cabo_m || 0, eletroduto: q.eletroduto_m || 0, reles: q.reles || 0, contagem: r.postes.postes.length };
        mo.tipos[tipo] = (mo.tipos[tipo] || 0) + 1; mo.qto[id] = qto;
        mo.elementos.push({ id: id, uid: "edit:" + id, mid: "edit", arquivo: mo.nome, tipo: tipo, nome: "Iluminação viária — " + txt(r.nome) + " (" + id + ")", etapa: null, codOrc: null, qto: qto, disciplina: "arquitetura" });
        mo.nEl++; n++;
      });
      return n;
    },

    /* ---------------- 3D: poste, braço e luminária; a cota é a do greide do eixo (ou a do terreno) */
    _cotaDe: function (d, x, z, s) {
      try {
        if (d && d.G && d.G.ok && global.InfEixoPerfil) { var g = global.InfEixoPerfil.cota(d.G, s); if (g != null && isFinite(g)) return g; }
        if (d && d.S && global.BimTerreno && global.BimTerreno.cota) { var y = global.BimTerreno.cota(d.S, x, z); if (y != null && isFinite(y)) return y; }
      } catch (e) {}
      return 0;
    },
    desenhar3d: function (grp0, T3, st) {
      var res = this.resolvidos(st); this._T3 = T3; this._grp0 = grp0; if (!res.length || !T3 || !grp0) return;
      var grp = new T3.Group(); grp.name = "inf-iluminacao"; grp.userData.infIluminacao = true; grp0.add(grp);
      var matP = new T3.MeshLambertMaterial({ color: 0x6b7280 }), matL = new T3.MeshLambertMaterial({ color: 0xfacc15, emissive: 0x806000 }), self = this, ex = this.eixos();
      function semRaio(o) { o.raycast = function () {}; return o; }
      try {
        res.forEach(function (r) {
          var d = ex.filter(function (e) { return String(e.eixo.id) === String(r.op.eixoId); })[0] || null, H = r.op.altura, n = 0;
          r.postes.postes.forEach(function (p) {
            if (n++ > 600) return; var y0 = self._cotaDe(d, p.x, p.z, p.s);
            var mp = new T3.Mesh(new T3.CylinderGeometry(0.1, 0.14, H, 12), matP); mp.position.set(p.x, y0 + H / 2, p.z); grp.add(semRaio(mp));
            var dx = p.lx - p.x, dz = p.lz - p.z, L = Math.sqrt(dx * dx + dz * dz);
            if (L > 0.05) { var mb = new T3.Mesh(new T3.BoxGeometry(L, 0.06, 0.06), matP); mb.position.set((p.x + p.lx) / 2, y0 + H, (p.z + p.lz) / 2); mb.rotation.y = -Math.atan2(dz, dx); grp.add(semRaio(mb)); }
            var ml = new T3.Mesh(new T3.BoxGeometry(0.7, 0.1, 0.28), matL); ml.position.set(p.lx, y0 + H - 0.05, p.lz); ml.rotation.y = -Math.atan2(dz, dx); grp.add(semRaio(ml));
          });
        });
      } catch (e) { /* o desenho nunca derruba o 3D */ }
    },

    /* ---------------- janela */
    fechar: function () { if (global.InfJanela && this._painel) global.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
    abrirPainel: function (id) {
      var d = global.document; if (!d) return false; if (id != null) this.editar(id);
      if (this._painel && global.InfJanela && global.InfJanela.destacada(this._painel)) { this.render(); return true; }
      if (!this._painel) { var p = this._el("div", { id: "inf-ilum-painel", style: "position:fixed;right:14px;top:96px;width:720px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px" }); d.body.appendChild(p); this._painel = p; }
      this.render(); return true;
    },
    _campo: function (rot, chave, larg, dica, lista) {
      var self = this, E = this._el.bind(this), f = this._f, inp;
      if (lista) inp = E("select", { "data-ilum-campo": chave, style: "min-width:74px;padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, lista.map(function (o) { var op = E("option", { value: o[0], texto: o[1] }); if (String(f[chave]) === String(o[0])) op.setAttribute("selected", "selected"); return op; }));
      else inp = E("input", { type: "text", "data-ilum-campo": chave, value: f[chave], style: "width:" + (larg || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" });
      inp.onchange = function () { f[chave] = inp.value; self.render(); };
      return E("label", { title: dica || "", style: "display:inline-flex;flex-direction:column;gap:1px;margin:3px 8px 3px 0;color:#374151" }, [E("span", { texto: rot }), inp]);
    },
    /* a grade colorida (SVG): refaz ao redimensionar a janela */
    _svgGrade: function (F, man) {
      var d = this._painel.ownerDocument, NS = "http://www.w3.org/2000/svg", svg = d.createElementNS(NS, "svg"), W = Math.max(320, Math.min(660, (this._painel.clientWidth || 720) - 40)), vals = [], cel = [];
      F.grade.forEach(function (g) { g.celulas.forEach(function (c) { var v = man ? c.E * F.fm : c.E; vals.push(v); cel.push({ g: g, c: c, v: v }); }); });
      var vmin = Math.min.apply(null, vals), vmax = Math.max.apply(null, vals), faixa = (vmax - vmin) / CORES.length || 1, pista = F.grade[0], H;
      var nl = pista.nl, oTot = F.grade.reduce(function (s0, g) { return s0 + g.no; }, 0), cw = (W - 20) / nl, ch = Math.max(8, Math.min(26, 200 / Math.max(oTot, 1))); H = Math.round(oTot * ch + 14 * F.grade.length + 26);
      svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("data-ilum-grade", "1"); svg.style.cssText = "background:#fafafa;border:1px solid #e5e7eb;max-width:100%";
      function n(tag, at, pai) { var e = d.createElementNS(NS, tag), k; for (k in at) e.setAttribute(k, at[k]); (pai || svg).appendChild(e); return e; }
      var y0 = 4;
      F.grade.forEach(function (g) {
        g.celulas.forEach(function (c, i) { var li = Math.floor(i / g.no), co = i % g.no, v = man ? c.E * F.fm : c.E, k = Math.min(CORES.length - 1, Math.floor((v - vmin) / faixa)); n("rect", { x: 10 + li * cw, y: y0 + (g.no - 1 - co) * ch, width: cw + 0.5, height: ch + 0.5, fill: CORES[k], "data-lux": fm(v, 2) }); });
        var t = n("text", { x: 12, y: y0 + g.no * ch + 10, "font-size": 9, fill: "#374151" }); t.textContent = g.rotulo + " (" + g.no + " × " + g.nl + " pontos)"; y0 += g.no * ch + 14;
      });
      var lx = 10; CORES.forEach(function (cor, k) { n("rect", { x: lx, y: H - 14, width: 14, height: 9, fill: cor }); var t = n("text", { x: lx + 16, y: H - 6, "font-size": 8, fill: "#374151" }); t.textContent = fm(vmin + k * faixa, 1) + "-" + fm(vmin + (k + 1) * faixa, 1); lx += Math.max(70, (W - 20) / CORES.length); });
      return svg;
    },
    render: function () {
      var self = this, p = this._painel, I = IL(); if (!p || !I) return;
      var rolagem = p.scrollTop, f = this._f, E = this._el.bind(this); p.innerHTML = "";
      try { if (global.InfJanela) global.InfJanela.adotar(p, { tipo: "inf-ilum", titulo: "Iluminação viária", rolar: true, aoFechar: function () { self.fechar(); }, aoRedimensionar: function () { if (self._painel) self.render(); } }); } catch (eJan) {}
      var cab = E("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" }); cab.appendChild(E("b", { texto: "Iluminação viária" }));
      var L = this.lista(), sel = E("select", { "data-ilum-sel": "1", style: "max-width:240px", onchange: function () { if (sel.value === "") self.novo(); else self.editar(sel.value); } }, [E("option", { value: "", texto: "— novo projeto —" })].concat(L.map(function (o) { var q = E("option", { value: o.id, texto: txt(o.nome) || o.id }); if (String(o.id) === String(self._id)) q.setAttribute("selected", "selected"); return q; })));
      cab.appendChild(sel); p.appendChild(cab);
      var corpo = E("div", { style: "padding:10px 12px" }); p.appendChild(corpo);
      corpo.appendChild(E("div", { style: "color:#6b7280;margin-bottom:6px", texto: "O arquivo fotométrico, o fator de manutenção, os requisitos e os dados da rede são DADOS DO PROJETISTA: o campo vazio vira \"pendente\" no resultado, nunca um valor assumido. A NBR 5101 não está na biblioteca: o resultado é \"não verificado contra a norma\"." }));
      var ex = this.eixos(); if (!f.eixoId && ex.length) f.eixoId = String(ex[0].eixo.id);
      corpo.appendChild(E("h4", { style: "margin:8px 0 2px", texto: "1. Eixo, disposição e postes" }));
      var l1 = E("div", null);
      l1.appendChild(E("label", { style: "display:inline-flex;flex-direction:column;margin-right:8px" }, [E("span", { texto: "Eixo da via" }), E("select", { "data-ilum-eixo": "1", onchange: function () { f.eixoId = this.value; self.render(); } }, ex.map(function (d) { var o = E("option", { value: d.eixo.id, texto: txt(d.eixo.nome) || d.eixo.id }); if (String(d.eixo.id) === String(f.eixoId)) o.setAttribute("selected", "selected"); return o; }))]));
      l1.appendChild(this._campo("Disposição", "disposicao", 0, "", [["unilateral", "Unilateral"], ["bilateral", "Bilateral"], ["alternada", "Alternada"]]));
      l1.appendChild(this._campo("Lado (1º poste)", "lado", 0, "Esquerda ou direita no sentido das estacas crescentes", [["E", "Esquerdo"], ["D", "Direito"]]));
      l1.appendChild(this._campo("Estaca inicial (m)", "s0", 60, "Vazio = início do eixo")); l1.appendChild(this._campo("Estaca final (m)", "s1", 60, "Vazio = fim do eixo"));
      CAMPOS.slice(0, 8).forEach(function (c) { l1.appendChild(self._campo(c[0], c[1], c[2], c[3])); }); corpo.appendChild(l1);
      if (!ex.length) corpo.appendChild(E("div", { style: "color:#b00020", texto: "Nenhum eixo de via no projeto. Crie o eixo (aba Terreno › Eixos e greides)." }));
      var ta = E("textarea", { "data-ilum-evitar": "1", rows: "3", style: "width:300px;font-size:11px", placeholder: "x; z; raio (m) — um por linha: acessos de lote e árvores a evitar" }); ta.value = f.evitar; ta.onchange = function () { f.evitar = ta.value; self.render(); };
      corpo.appendChild(E("div", null, [E("label", { style: "display:inline-flex;flex-direction:column;color:#374151" }, [E("span", { texto: "Pontos a evitar (acessos e árvores): o poste anda até o máximo informado e avisa" }), ta])]));
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "2. Larguras, grade e manutenção" }));
      var l2 = E("div", null); CAMPOS.slice(8).forEach(function (c) { l2.appendChild(self._campo(c[0], c[1], c[2], c[3])); }); corpo.appendChild(l2);
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "3. Luminária (arquivo fotométrico IES ou LDT)" }));
      var arq = E("input", { type: "file", accept: ".ies,.ldt,.IES,.LDT", "data-ilum-arquivo": "1" });
      arq.onchange = function () { var fl = arq.files && arq.files[0]; if (!fl) return; var rd = new global.FileReader(); rd.onload = function () { self.carregarArquivo(fl.name, String(rd.result)); }; rd.readAsText(fl); };
      corpo.appendChild(E("div", null, [arq, E("span", { style: "margin-left:8px;color:#374151", texto: this._fot ? "Carregado: " + this._fot.nome + " (" + (this._fot.lm ? fm(this._fot.lm, 0) + " lm" : "sem fluxo") + (this._fot.pot ? ", " + fm(this._fot.pot, 0) + " W" : "") + ")" : "Nenhum arquivo: sem ele o cálculo fica pendente." })]));
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "4. Requisitos informados (NBR 5101 não conferida)" }));
      var l3 = E("div", null); CAMPOS_REQ.forEach(function (c) { l3.appendChild(self._campo(c[0], c[1], c[2], c[3])); }); corpo.appendChild(l3);
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "5. Rede (dados da concessionária)" }));
      var l4 = E("div", null); CAMPOS_REDE.forEach(function (c) { l4.appendChild(self._campo(c[0], c[1], c[2], c[3])); });
      l4.appendChild(this._campo("Fases", "rdFases", 0, "", [["1", "Monofásico"], ["3", "Trifásico"]])); l4.appendChild(this._campo("Rede", "rdTipo", 0, "", [["subterranea", "Subterrânea"], ["aerea", "Aérea"]])); corpo.appendChild(l4);
      /* resultado */
      var pv = this.previa(); corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "6. Resultado" }));
      var r = E("div", { "data-ilum-resultado": "1", style: "padding:8px;background:#f3f6fa;border-radius:4px;line-height:1.55" }); corpo.appendChild(r);
      if (!pv || !pv.ok) { r.appendChild(E("div", { texto: "Preencha o eixo, o espaçamento, o recuo, a altura e o braço para ver os postes." })); arr(pv && pv.pendencias).slice(0, 3).forEach(function (m) { r.appendChild(E("div", { style: "color:#b00020", texto: m })); }); }
      else {
        r.appendChild(E("div", { texto: pv.postes.postes.length + " postes (" + txt(pv.op.disposicao) + "), espaçamento " + fm(pv.op.espacamento, 2) + " m, H " + fm(pv.op.altura, 2) + " m." }));
        var F = pv.fotometria;
        if (F && F.ok) {
          var man = !!F.fm;
          F.grade.forEach(function (g) { var e = g.mantido || g.ini; if (e) r.appendChild(E("div", { texto: g.rotulo + (man ? " (mantido)" : " (inicial)") + ": Emed " + fm(e.Emed, 2) + " lx · Emin " + fm(e.Emin, 2) + " · Emax " + fm(e.Emax, 2) + " · U0 " + fm(e.U0, 3) + " · Emin/Emax " + fm(e.Uh, 3) })); });
          [F.verificacao.pista, F.verificacao.calcE, F.verificacao.calcD].forEach(function (v) { if (v) arr(v.linhas).forEach(function (ln) { r.appendChild(E("div", { style: "color:" + (v.status === "atende-informado" ? "#047857" : (v.status === "nao-atende-informado" ? "#b00020" : "#92400e")), texto: "• " + ln })); }); });
          corpo.appendChild(this._svgGrade(F, man));
        }
        var R = pv.rede; if (R && R.ok && R.quantitativos) { var q = R.quantitativos; r.appendChild(E("div", { style: "margin-top:4px", texto: "Rede: " + R.circuitos.length + " circuito(s) · " + q.postes + " postes/braços/luminárias · " + q.reles + " relé(s) · cabo " + fm(q.cabo_m, 2) + " m · eletroduto " + fm(q.eletroduto_m, 2) + " m" + (R.dados ? " · queda máx. " + fm(Math.max.apply(null, R.circuitos.map(function (c) { return c.dUpct; })), 2) + " %" : "") })); }
        arr(pv.pendencias).forEach(function (m) { r.appendChild(E("div", { style: "color:#b00020", texto: "pendente: " + m.replace(/^pendente:\s*/, "") })); });
        arr(pv.avisos).forEach(function (m) { r.appendChild(E("div", { style: "color:#92400e", texto: "• " + m })); });
      }
      var barra = E("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
      [[this._id ? "Atualizar projeto" : "Criar projeto", function () { self.salvar(); }, "data-ilum-salvar"], ["Memorial", function () { self.memorial(); }, "data-ilum-memorial"], ["Pranchas (PDF)", function () { self.pranchas(); }, "data-ilum-pranchas"]].forEach(function (b) { barra.appendChild(E("button", { type: "button", style: "padding:4px 10px;cursor:pointer", texto: b[0], onclick: b[1] })); barra.lastChild.setAttribute(b[2], "1"); });
      if (this._id) barra.appendChild(E("button", { type: "button", "data-ilum-apagar": "1", style: "padding:4px 10px;cursor:pointer;background:#7f1d1d;color:#fff;border:0;border-radius:4px", texto: "Apagar", onclick: function () { if (!global.confirm || global.confirm("Apagar o projeto de iluminação?")) self.apagar(self._id); } }));
      barra.appendChild(E("button", { type: "button", "data-fechar": "1", style: "padding:4px 10px;cursor:pointer", texto: "Fechar", onclick: function () { self.fechar(); } })); corpo.appendChild(barra);
      this._msg.forEach(function (m) { corpo.appendChild(E("div", { style: "color:#374151;margin-top:4px", texto: m })); });
      p.scrollTop = rolagem;
    }
  };
  function DOC() { return (InfIlumUI._painel && InfIlumUI._painel.ownerDocument) || global.document; }
  InfIlumUI._doc = DOC;

  global.InfIlumUI = InfIlumUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfIlumUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
