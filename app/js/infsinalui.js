/* =====================================================================
 * infsinalui.js — TELA DA SINALIZAÇÃO VIÁRIA (INF-12, NativBIM Infra). Fiação fina sobre os motores js/infsinal.js (op, pintura, placas, dispositivos), js/infsinaldados.js (medidas do MBST com página),
 * js/infsinalmemorial.js e js/infsinalpranchas.js. Nada é calculado aqui.
 *
 * O QUE ESTÁ AQUI
 *   · O BOTÃO "Sinalização" (aba Infraestrutura › Iluminação e sinalização) abre a JANELA "Sinalização viária" (js/infjanela.js: arrastar, ampliar, abrir em outra janela; refaz ao redimensionar).
 *   · O FORMULÁRIO: eixo da via (INF-3), velocidade regulamentada (dado do projetista), tipo de via, sentido, dimensão das placas; a MARCA DE EIXO POR TRECHO (LFO-1, LFO-2 com traço e espaço do quadro do manual, LFO-3 ou nenhuma),
 *     linhas de bordo, interseções (o programa SUGERE as do cruzamento dos eixos; a hierarquia vem das ops de via, e o projetista edita), setas, placas com código CONTRAN, tachas, ondulações e faixas elevadas.
 *   · O RESULTADO: tinta (m², m e un) por tipo de marca, quadro de placas, tachas, dispositivos, avisos de conferência contra o manual e pendências.
 *   · CRIAR / ATUALIZAR / APAGAR (op infSinalizacao), MEMORIAL (HTML) e PRANCHAS (PDF A1).
 *   · O 3D: as marcas pintadas sobre o greide, os postes e as placas na forma e cor do código (pictograma simples, sem a arte do manual); a PLANTA ganha as marcas e as placas; os quantitativos ganham uma linha por projeto.
 * ES5 (js/): a conta toda é dos motores (rodam no Node: tools/test-infsinal*.js).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function SN() { return dep("InfSinal", "./infsinal.js"); }
  function DDx() { return dep("InfSinalDados", "./infsinaldados.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fm(v, c) { return v != null && v !== "" && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }
  function estado() { var b = global.BIM, e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function s(v) { return v == null || (typeof v === "number" && !isFinite(v)) ? "" : String(v).replace(".", ","); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var SEL_EIXO = [["nenhum", "Nenhuma"], ["LFO-1", "LFO-1 (simples contínua)"], ["LFO-2", "LFO-2 (simples seccionada)"], ["LFO-3", "LFO-3 (dupla contínua)"]];
  /* colunas das listas editáveis: [chave, rótulo, largura, opções?|"chk"] */
  var LISTAS = {
    trechos: { rot: "Marca de eixo por trecho", novo: { s0: "", s1: "", eixo: "LFO-1", t: "", e: "", l: "", d: "" }, cols: [["s0", "De (m)", 55], ["s1", "Até (m)", 55], ["eixo", "Marca", 0, SEL_EIXO], ["t", "Traço (m)", 45], ["e", "Espaço (m)", 45], ["l", "Largura (m)", 50], ["d", "Distância LFO-3 (m)", 55]] },
    intersecoes: { rot: "Interseções (FTP, LRE e PARE)", novo: { id: "", s: "", hw2: "3,5", papel: "secundaria", apr: "IS", ftp: true, lre: true, pare: true, placa: true }, cols: [["id", "Id", 50], ["s", "Estaca (m)", 55], ["hw2", "Meia pista transv. (m)", 55], ["papel", "Via", 0, [["secundaria", "Secundária"], ["principal", "Principal"], ["", "—"]]], ["apr", "Aproximações", 0, [["IS", "As duas"], ["I", "Vinda das estacas menores"], ["S", "Vinda das estacas maiores"]]], ["ftp", "FTP", 0, "chk"], ["lre", "LRE", 0, "chk"], ["pare", "PARE", 0, "chk"]] },
    setas: { rot: "Setas (em frente)", novo: { s: "", off: "", sent: "1", a: "5" }, cols: [["s", "Estaca (m)", 55], ["off", "Posição na pista (m)", 60], ["sent", "Sentido", 0, [["1", "Estacas crescentes"], ["-1", "Estacas decrescentes"]]], ["a", "Comprimento (m)", 0, [["5", "5,00 m"], ["7,5", "7,50 m"]]]] },
    placas: { rot: "Placas (código CONTRAN)", novo: { cod: "R-1", s: "", lado: "D", valor: "" }, cols: [["cod", "Código", 0, "PLACAS"], ["s", "Estaca (m)", 55], ["lado", "Lado", 0, [["D", "Direito"], ["E", "Esquerdo"]]], ["valor", "Velocidade (km/h, R-19)", 60]] },
    lombadas: { rot: "Ondulações transversais", novo: { s: "", tipo: "A" }, cols: [["s", "Estaca (m)", 55], ["tipo", "Tipo", 0, [["A", "Tipo A"], ["B", "Tipo B"]]]] },
    faixasElevadas: { rot: "Faixas elevadas de pedestres", novo: { s: "", L1: "", rampa: "", H: "" }, cols: [["s", "Estaca (m)", 55], ["L1", "Plataforma L1 (m)", 60], ["rampa", "Rampa (%)", 50], ["H", "Altura H (m)", 50]] }
  };
  function formVazio() { return { nome: "", eixoId: "", s0: "", s1: "", v: "", via: "urbana", sentido: "duplo", criterioPlaca: "minima", pareAreaM2: "", bordoAtivo: false, bordoDist: "", ftpL: "", ftpD: "", ftpExt: "", lreL: "", tachaEixo: false, tachaBordo: false, tachaSit: "normal", pintL: "", pintE: "",
    trechos: [], intersecoes: [], setas: [], placas: [], lombadas: [], faixasElevadas: [] }; }

  var InfSinalUI = {
    _ui: null, _painel: null, _id: null, _f: formVazio(), _msg: [], _cache: null, _grp0: null, _T3: null,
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
    novoId: function () { return "sin" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },
    resolvidos: function (st) {
      var o = st && st.infSinal && st.infSinal.ops; if (!o || !o.length || !SN()) return [];
      if (this._cache && this._cache.ref === o) return this._cache.res;
      var r = []; try { r = SN().resolverTodas(o).filter(function (x) { return x && x.ok; }); } catch (e) { r = []; }
      this._cache = { ref: o, res: r }; return r;
    },
    contar: function (st) { return this.resolvidos(st).length; },

    /* ---------------- fita */
    registrar: function (reg, ui) {
      this._ui = ui; var self = this, Rb = global.BimRibbon;
      if (!reg || !previa() || !SN()) return false;
      if (Rb && Rb.acrescentar) /* ⚠ a lista vai escrita aqui (não por uma função): o tools/test-bimdisciplinas.js lê os `acrescentar(` do código-fonte para saber que o comando existe */ Rb.acrescentar("massa-terreno", "Massa e terreno", "Iluminação e sinalização", [{ id: "inf-sinal-abrir", rotulo: "Sinalização", icone: "tabela", grande: true, dica: "Sinalização viária pelo Manual Brasileiro de Sinalização de Trânsito (CONTRAN): marca de eixo por trecho, bordas, faixa de pedestres, retenção, PARE e setas nas interseções, placas com código CONTRAN, tachas, ondulações e faixa elevada; m² de tinta por tipo, memorial e pranchas." }], "anotar");
      reg["inf-sinal-abrir"] = function () { self.abrirPainel(); return true; };
      return true;
    },

    /* ---------------- formulário <-> op */
    eixos: function () { var X = global.InfEixoUI, st = estado(); if (!X || !X.eixosDasOps) return []; return X.eixosDasOps(this._ops()).map(function (p) { return X.dadosDe(p, st); }).filter(function (d) { return d && d.A && d.A.ok; }); },
    _opDoForm: function (id) {
      var S = SN(), f = this._f; if (!S || !f.eixoId) return null;
      return S.opSinal({ id: id || this._id || this.novoId(), nome: f.nome, eixoId: f.eixoId, s0: f.s0, s1: f.s1, v: f.v, via: f.via, sentido: f.sentido, criterioPlaca: f.criterioPlaca, pareAreaM2: f.pareAreaM2,
        trechos: f.trechos, bordo: { ativo: f.bordoAtivo, dist: f.bordoDist }, ftp: { l: f.ftpL, d: f.ftpD, ext: f.ftpExt }, lre: { l: f.lreL }, intersecoes: f.intersecoes, setas: f.setas, placas: f.placas,
        tachas: { eixo: f.tachaEixo, bordo: f.tachaBordo, situacao: f.tachaSit }, lombadas: f.lombadas, faixasElevadas: f.faixasElevadas, pintLombada: { l: f.pintL, e: f.pintE } });
    },
    _formDaOp: function (op) {
      var f = formVazio(), b = op.bordo || {}, t = op.tachas || {}, ft = op.ftp || {}, lr = op.lre || {}, pl = op.pintLombada || {};
      f.nome = op.nome || ""; f.eixoId = op.eixoId; f.s0 = s(op.s0); f.s1 = s(op.s1); f.v = s(op.v); f.via = op.via; f.sentido = op.sentido; f.criterioPlaca = op.criterioPlaca; f.pareAreaM2 = s(op.pareAreaM2);
      f.bordoAtivo = !!b.ativo; f.bordoDist = s(b.dist); f.ftpL = s(ft.l); f.ftpD = s(ft.d); f.ftpExt = s(ft.ext); f.lreL = s(lr.l); f.tachaEixo = !!t.eixo; f.tachaBordo = !!t.bordo; f.tachaSit = t.situacao || "normal"; f.pintL = s(pl.l); f.pintE = s(pl.e);
      ["trechos", "intersecoes", "setas", "placas", "lombadas", "faixasElevadas"].forEach(function (k) { f[k] = arr(op[k]).map(function (q) { var r = {}, c; for (c in q) r[c] = typeof q[c] === "number" ? s(q[c]) : q[c]; return r; }); });
      return f;
    },
    lista: function () { var S = SN(); return S ? S.ultimas(this._ops()) : []; },
    previa: function () {
      var S = SN(), op = this._opDoForm(this._id || "previa"); if (!S || !op) return null;
      var ops = this._ops().concat([op]); try { return S.resolver(op, ops); } catch (e) { return null; }
    },

    /* ---------------- ações */
    /* sugere as interseções do cruzamento do eixo com os outros eixos (hierarquia das ops de via) e uma placa R-1 antes do PARE da secundária; tudo editável */
    sugerirIntersecoes: function () {
      var S = SN(), f = this._f; if (!S || !f.eixoId) { this._aviso(["Escolha o eixo da via."]); return false; }
      var sug = S.sugerirIntersecoes(this._ops(), f.eixoId); if (!sug.length) { this._aviso(["Nenhum cruzamento com outro eixo encontrado: informe as interseções à mão."]); return false; }
      var tem = {}; f.intersecoes.forEach(function (q) { tem[String(q.id)] = 1; }); var novos = 0;
      sug.forEach(function (x) {
        if (tem[x.id]) return; novos++;
        f.intersecoes.push({ id: x.id, s: s(x.s), hw2: s(x.hw2), papel: x.papel, apr: x.apr, ftp: !!x.ftp, lre: !!x.lre, pare: !!x.pare, placa: !!x.placa });
        if (x.placa && x.pare) (x.apr === "I" ? ["I"] : (x.apr === "S" ? ["S"] : ["I", "S"])).forEach(function (a) { f.placas.push({ cod: "R-1", s: s(a === "I" ? x.s - x.hw2 - 3 : x.s + x.hw2 + 3), lado: a === "I" ? "D" : "E", valor: "" }); });
      });
      this._msg = [novos + " interseção(ões) sugerida(s) (PARE na via secundária pelas ops de via). Confira a hierarquia, as aproximações e as placas: tudo é editável."]; this.render(); return true;
    },
    salvar: function () {
      var S = SN(), op = this._opDoForm(this._id); if (!op || S.valida(op) !== true) { this._aviso(["Faltam dados (eixo) ou há valor fora da faixa: nada foi criado."]); return false; }
      this._enviar(op); this._id = op.id; this._msg = ["Sinalização " + txt(op.nome || op.id) + " gravada (Ctrl+Z desfaz)."]; this._refrescar(); return true;
    },
    apagar: function (id) { this._enviar(SN().opApagar(id)); if (String(this._id) === String(id)) this._id = null; this._refrescar(); },
    editar: function (id) { var op = this.lista().filter(function (o) { return String(o.id) === String(id); })[0]; if (!op) return false; this._id = op.id; this._f = this._formDaOp(op); this.render(); return true; },
    novo: function () { this._id = null; this._f = formVazio(); this._msg = []; this.render(); },
    memorial: function (abrir) {
      var M = global.InfSinalMemorial, p = this.previa(); if (!M || !p || !p.ok) { this._aviso(["Complete o projeto (eixo e marcas) para gerar o memorial."]); return false; }
      var r = M.gerar({ sinal: p }, {}); if (!r.ok) { this._aviso([r.motivo]); return false; }
      if (abrir !== false) { try { var w = global.open("", "_blank"); if (w) { w.document.write(r.html); w.document.close(); } else this._baixar("memorial-sinalizacao.html", r.html, "text/html"); } catch (e) { this._baixar("memorial-sinalizacao.html", r.html, "text/html"); } }
      this._msg = ["Memorial gerado: " + r.pendencias.length + " pendência(s) listada(s)."]; this.render(); return r;
    },
    pranchas: function () {
      var P = global.InfSinalPranchas, p = this.previa(); if (!P || !p || !p.ok) { this._aviso(["Complete o projeto para gerar as pranchas."]); return false; }
      var r = P.gerar({ sinal: p }, { codigo: "SIN-" + txt(this._id || "NOVO").slice(-4).toUpperCase(), revisao: "R00" });
      if (!r.ok) { this._aviso(r.avisos); return false; }
      var PDF = global.SvgPdf; if (!PDF) { this._aviso(["O gerador de PDF (js/svgpdf.js) não carregou."]); return false; }
      this._baixar("pranchas-sinalizacao-" + txt(this._id || "novo") + ".pdf", PDF.pdf(r.folhas.map(function (x) { return x.svg; }), { titulo: "Sinalização viária" }), "application/pdf");
      this._msg = ["Pranchas geradas: " + r.folhas.length + " folha(s)."].concat(arr(r.avisos)); this.render(); return r;
    },
    _aviso: function (m) { this._msg = arr(m); toast(arr(m)[0] || "", "erro"); this.render(); },
    _refrescar: function () { var self = this; if (this._painel) { this.render(); setTimeout(function () { if (self._painel) self.render(); }, 80); } },

    /* ---------------- planta 2D: contorno das marcas e placas */
    anotarPlanta: function () {
      var out = [], st = estado();
      try {
        this.resolvidos(st).forEach(function (r) {
          var seg = [], tx = [];
          r.elementos.forEach(function (e) { var p = e.pts, i; for (i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; seg.push(p[i][0], p[i][1], q[0], q[1]); } });
          r.placas.forEach(function (p) { seg.push(p.x - 0.3, p.z, p.x + 0.3, p.z, p.x, p.z - 0.3, p.x, p.z + 0.3); tx.push([p.x, p.z + 1.1, p.cod + (p.valor != null ? " " + p.valor : "")]); });
          r.textos.forEach(function (t) { tx.push([t.x, t.z, "PARE"]); });
          out.push({ id: "inf-sinal-" + r.id, seg: seg, tx: tx });
        });
      } catch (e) { /* o desenho nunca derruba a planta */ }
      return out;
    },
    registrarQto: function (st, mo) {
      var n = 0; if (!st || !mo) return n;
      this.resolvidos(st).forEach(function (r) {
        var tipo = "IFCBUILDINGELEMENTPROXY", id = "sinal-" + r.id, tinta = r.quadro.reduce(function (a, q) { return a + q.m2; }, 0), qto = { tinta: Math.round(tinta * 1000) / 1000, placas: r.placas.length, tachas: r.tachas.reduce(function (a, t) { return a + t.qtd; }, 0), ondulacoes: r.lombadas.length, contagem: 1 };
        mo.tipos[tipo] = (mo.tipos[tipo] || 0) + 1; mo.qto[id] = qto;
        mo.elementos.push({ id: id, uid: "edit:" + id, mid: "edit", arquivo: mo.nome, tipo: tipo, nome: "Sinalização viária — " + txt(r.nome) + " (" + id + ")", etapa: null, codOrc: null, qto: qto, disciplina: "arquitetura" });
        mo.nEl++; n++;
      });
      return n;
    },

    /* ---------------- 3D: marcas sobre o greide e placas na forma e cor do código */
    _dados: function (eixoId) { return this.eixos().filter(function (e) { return String(e.eixo.id) === String(eixoId); })[0] || null; },
    _yDe: function (d, x, z) {
      try {
        var X = global.InfEixo, q = d && d.A && X ? X.estacaDe(d.A, x, z) : null, ss = q ? q.s : null;
        if (d && d.G && d.G.ok && global.InfEixoPerfil && ss != null) { var g = global.InfEixoPerfil.cota(d.G, ss); if (g != null && isFinite(g)) return g; }
        if (d && d.S && global.BimTerreno && global.BimTerreno.cota) { var y = global.BimTerreno.cota(d.S, x, z); if (y != null && isFinite(y)) return y; }
      } catch (e) {}
      return 0;
    },
    desenhar3d: function (grp0, T3, st) {
      var res = this.resolvidos(st); this._T3 = T3; this._grp0 = grp0; if (!res.length || !T3 || !grp0) return;
      var grp = new T3.Group(), self = this; grp.name = "inf-sinalizacao"; grp.userData.infSinalizacao = true; grp0.add(grp);
      function semRaio(o) { o.raycast = function () {}; return o; }
      var mats = {};
      function mat(cor) { return mats[cor] || (mats[cor] = new T3.MeshLambertMaterial({ color: cor, side: T3.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); }
      try {
        res.forEach(function (r) {
          var d = self._dados(r.op.eixoId), pos = {}, k;
          function y(x, z) { return self._yDe(d, x, z) + 0.03; }
          r.elementos.forEach(function (e) {
            var p = e.pts, n = p.length, v = [], idx = [], i;
            p.forEach(function (q) { v.push(q[0], y(q[0], q[1]), q[1]); });
            if (n === 3) idx = [0, 1, 2]; else for (i = 0; i < n / 2 - 1; i++) { var a = i, b = i + 1, c = n - 2 - i, dd = n - 1 - i; idx.push(a, b, c, a, c, dd); }
            var g = new T3.BufferGeometry(); g.setAttribute("position", new T3.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals(); grp.add(semRaio(new T3.Mesh(g, mat(e.cor))));
          });
          r.placas.forEach(function (p) {
            var y0 = self._yDe(d, p.x, p.z), alt = 2.2, up = new T3.Vector3(0, 1, 0), X = global.InfEixo, u = X.dirDe(p.az);
            var mp = new T3.Mesh(new T3.CylinderGeometry(0.03, 0.03, alt + p.dim, 8), new T3.MeshLambertMaterial({ color: 0x6b7280 })); mp.position.set(p.x, y0 + (alt + p.dim) / 2, p.z); grp.add(semRaio(mp));
            var rad = p.dim / 2, face, cy = y0 + alt + p.dim / 2, dir = new T3.Vector3(u[0], 0, u[1]);
            function disco(r0, seg, cor, dz) { var m = new T3.Mesh(new T3.CylinderGeometry(r0, r0, 0.02, seg), new T3.MeshLambertMaterial({ color: cor })); m.position.set(p.x - u[0] * (0.05 + dz), cy, p.z - u[1] * (0.05 + dz)); m.quaternion.setFromUnitVectors(up, dir); return semRaio(m); }
            if (p.forma === "octogonal") { grp.add(disco(rad / 0.924, 8, 0xc8102e, 0)); grp.add(disco(rad * 0.82, 8, 0xffffff, 0.011)); }
            else if (p.forma === "triangular") { grp.add(disco(rad * 1.25, 3, 0xc8102e, 0)); grp.add(disco(rad * 0.85, 3, 0xffffff, 0.011)); }
            else if (p.forma === "circular") { if (p.cor === "#ffffff") { grp.add(disco(rad, 32, 0xc8102e, 0)); grp.add(disco(rad * 0.78, 32, 0xffffff, 0.011)); } else { grp.add(disco(rad, 32, 0x0057b8, 0)); grp.add(disco(rad * 0.7, 32, 0xffffff, 0.011)); } }
            else { grp.add(disco(rad * 0.707 * 1.0, 4, 0xffd100, 0)); }
          });
        });
      } catch (e) { /* o desenho nunca derruba o 3D */ }
    },

    /* ---------------- janela */
    fechar: function () { if (global.InfJanela && this._painel) global.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
    abrirPainel: function (id) {
      var d = global.document; if (!d) return false; if (id != null) this.editar(id);
      if (this._painel && global.InfJanela && global.InfJanela.destacada(this._painel)) { this.render(); return true; }
      if (!this._painel) { var p = this._el("div", { id: "inf-sinal-painel", style: "position:fixed;right:14px;top:96px;width:760px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px" }); d.body.appendChild(p); this._painel = p; }
      this.render(); return true;
    },
    _campo: function (rot, chave, larg, dica, lista) {
      var self = this, E = this._el.bind(this), f = this._f, inp;
      if (lista) inp = E("select", { "data-sinal-campo": chave, style: "min-width:74px;padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, lista.map(function (o) { var op = E("option", { value: o[0], texto: o[1] }); if (String(f[chave]) === String(o[0])) op.setAttribute("selected", "selected"); return op; }));
      else inp = E("input", { type: "text", "data-sinal-campo": chave, value: f[chave], style: "width:" + (larg || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" });
      inp.onchange = function () { f[chave] = inp.value; self.render(); };
      return E("label", { title: dica || "", style: "display:inline-flex;flex-direction:column;gap:1px;margin:3px 8px 3px 0;color:#374151" }, [E("span", { texto: rot }), inp]);
    },
    _check: function (rot, chave, dica) {
      var self = this, E = this._el.bind(this), f = this._f, c = E("input", { type: "checkbox", "data-sinal-campo": chave }); if (f[chave]) c.setAttribute("checked", "checked");
      c.onchange = function () { f[chave] = c.checked; self.render(); };
      return E("label", { title: dica || "", style: "display:inline-flex;align-items:center;gap:4px;margin:3px 10px 3px 0;color:#374151" }, [c, E("span", { texto: rot })]);
    },
    /* lista editável: cada linha é um objeto de textos; botões "+" e "x" */
    _lista: function (chave) {
      var self = this, E = this._el.bind(this), cfg = LISTAS[chave], f = this._f, D = DDx(), box = E("div", { "data-sinal-lista": chave, style: "margin:4px 0 8px" });
      box.appendChild(E("div", { style: "display:flex;align-items:center;gap:8px;margin-bottom:2px" }, [E("b", { texto: cfg.rot }), E("button", { type: "button", "data-sinal-add": chave, style: "padding:0 8px;cursor:pointer", texto: "+ adicionar", onclick: function () { f[chave].push(clone(cfg.novo)); self.render(); } })]));
      f[chave].forEach(function (it, i) {
        var linha = E("div", { style: "display:flex;gap:6px;align-items:flex-end;flex-wrap:wrap;padding:2px 0;border-bottom:1px solid #eef0f3" });
        cfg.cols.forEach(function (c) {
          var inp;
          if (c[3] === "chk") { inp = E("input", { type: "checkbox" }); if (it[c[0]]) inp.setAttribute("checked", "checked"); inp.onchange = function () { it[c[0]] = inp.checked; self.render(); }; }
          else if (c[3]) { var opts = c[3] === "PLACAS" ? Object.keys(D.PLACAS).map(function (k) { return [k, k + " — " + D.PLACAS[k].nome]; }) : c[3]; inp = E("select", { style: "padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, opts.map(function (o) { var q = E("option", { value: o[0], texto: o[1] }); if (String(it[c[0]]) === String(o[0])) q.setAttribute("selected", "selected"); return q; })); inp.onchange = function () { it[c[0]] = inp.value; self.render(); }; }
          else { inp = E("input", { type: "text", value: txt(it[c[0]]), style: "width:" + c[2] + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" }); inp.onchange = function () { it[c[0]] = inp.value; self.render(); }; }
          linha.appendChild(E("label", { style: "display:inline-flex;flex-direction:column;color:#374151" }, [E("span", { style: "font-size:10px", texto: c[1] }), inp]));
        });
        linha.appendChild(E("button", { type: "button", "data-sinal-del": chave + ":" + i, style: "padding:0 6px;cursor:pointer;color:#7f1d1d", texto: "x", onclick: function () { f[chave].splice(i, 1); self.render(); } }));
        box.appendChild(linha);
      });
      return box;
    },
    render: function () {
      var self = this, p = this._painel, S = SN(); if (!p || !S) return;
      var rolagem = p.scrollTop, f = this._f, E = this._el.bind(this); p.innerHTML = "";
      try { if (global.InfJanela) global.InfJanela.adotar(p, { tipo: "inf-sinal", titulo: "Sinalização viária", rolar: true, aoFechar: function () { self.fechar(); }, aoRedimensionar: function () { if (self._painel) self.render(); } }); } catch (eJan) {}
      var cab = E("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" }); cab.appendChild(E("b", { texto: "Sinalização viária" }));
      var L = this.lista(), sel = E("select", { "data-sinal-sel": "1", style: "max-width:240px", onchange: function () { if (sel.value === "") self.novo(); else self.editar(sel.value); } }, [E("option", { value: "", texto: "— novo projeto —" })].concat(L.map(function (o) { var q = E("option", { value: o.id, texto: txt(o.nome) || o.id }); if (String(o.id) === String(self._id)) q.setAttribute("selected", "selected"); return q; })));
      cab.appendChild(sel); p.appendChild(cab);
      var corpo = E("div", { style: "padding:10px 12px" }); p.appendChild(corpo);
      corpo.appendChild(E("div", { style: "color:#6b7280;margin-bottom:6px", texto: "As medidas são as do Manual Brasileiro de Sinalização de Trânsito (CONTRAN), com a página no resultado. A velocidade, a marca de eixo de cada trecho e os dados do estêncil do PARE são DADOS DO PROJETISTA: o que falta vira \"pendente\", nunca um valor assumido." }));
      var ex = this.eixos(); if (!f.eixoId && ex.length) f.eixoId = String(ex[0].eixo.id);
      corpo.appendChild(E("h4", { style: "margin:8px 0 2px", texto: "1. Via" }));
      var l1 = E("div", null);
      l1.appendChild(E("label", { style: "display:inline-flex;flex-direction:column;margin-right:8px" }, [E("span", { texto: "Eixo da via" }), E("select", { "data-sinal-eixo": "1", onchange: function () { f.eixoId = this.value; self.render(); } }, ex.map(function (d) { var o = E("option", { value: d.eixo.id, texto: txt(d.eixo.nome) || d.eixo.id }); if (String(d.eixo.id) === String(f.eixoId)) o.setAttribute("selected", "selected"); return o; }))]));
      l1.appendChild(this._campo("Nome", "nome", 120)); l1.appendChild(this._campo("Velocidade regulamentada (km/h)", "v", 60, "Define largura das linhas, cadência e espaçamento das tachas"));
      l1.appendChild(this._campo("Tipo de via", "via", 0, "", [["urbana", "Urbana"], ["estrada", "Estrada"], ["rodovia", "Rodovia"]])); l1.appendChild(this._campo("Sentido", "sentido", 0, "", [["duplo", "Duplo"], ["unico", "Único"]]));
      l1.appendChild(this._campo("Dimensão das placas", "criterioPlaca", 0, "O manual dá a mínima e a recomendada", [["minima", "Mínima"], ["recomendada", "Recomendada"]]));
      l1.appendChild(this._campo("Estaca inicial (m)", "s0", 55, "Vazio = início do eixo")); l1.appendChild(this._campo("Estaca final (m)", "s1", 55)); l1.appendChild(this._campo("Área do estêncil PARE (m²)", "pareAreaM2", 60, "O manual não dá a área: informe a do fornecedor"));
      corpo.appendChild(l1);
      if (!ex.length) corpo.appendChild(E("div", { style: "color:#b00020", texto: "Nenhum eixo de via no projeto. Crie o eixo (aba Terreno › Eixos e greides)." }));
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "2. Marcas horizontais" })); corpo.appendChild(this._lista("trechos"));
      var l2 = E("div", null); l2.appendChild(this._check("Linhas de bordo (LBO)", "bordoAtivo")); l2.appendChild(this._campo("Distância do limite da pista (m)", "bordoDist", 60, "0,10 a 0,20 m")); l2.appendChild(this._campo("FTP: largura l (m)", "ftpL", 50, "0,30 a 0,40 m")); l2.appendChild(this._campo("FTP: espaço d (m)", "ftpD", 50, "0,30 a 0,80 m")); l2.appendChild(this._campo("FTP: extensão (m)", "ftpExt", 50, "mín. 3,00; recomendada 4,00")); l2.appendChild(this._campo("LRE: largura (m)", "lreL", 50, "0,30 a 0,60 m")); corpo.appendChild(l2);
      corpo.appendChild(E("div", null, [E("button", { type: "button", "data-sinal-sugerir": "1", style: "padding:3px 9px;cursor:pointer", texto: "Sugerir interseções (cruzamento de eixos)", onclick: function () { self.sugerirIntersecoes(); } })]));
      corpo.appendChild(this._lista("intersecoes")); corpo.appendChild(this._lista("setas"));
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "3. Placas, tachas e dispositivos" })); corpo.appendChild(this._lista("placas"));
      var l3 = E("div", null); l3.appendChild(this._check("Tachas no eixo", "tachaEixo")); l3.appendChild(this._check("Tachas nas bordas", "tachaBordo")); l3.appendChild(this._campo("Situação", "tachaSit", 0, "Tabela 4.6 do Vol. VI", [["normal", "Normal"], ["especial", "Especial"]])); corpo.appendChild(l3);
      corpo.appendChild(this._lista("lombadas")); corpo.appendChild(this._lista("faixasElevadas"));
      var l4 = E("div", null); l4.appendChild(this._campo("Pintura da ondulação: faixa (m)", "pintL", 55, "Vol. VI, p. 66")); l4.appendChild(this._campo("Pintura da ondulação: espaço (m)", "pintE", 55)); corpo.appendChild(l4);
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "4. Resultado" }));
      var pv = this.previa(), r = E("div", { "data-sinal-resultado": "1", style: "padding:8px;background:#f3f6fa;border-radius:4px;line-height:1.55" }); corpo.appendChild(r);
      if (!pv || !pv.ok) { r.appendChild(E("div", { texto: "Escolha o eixo e as marcas para ver a pintura." })); arr(pv && pv.pendencias).slice(0, 3).forEach(function (m) { r.appendChild(E("div", { style: "color:#b00020", texto: m })); }); }
      else {
        var tb = E("table", { "data-sinal-quadro": "1", style: "border-collapse:collapse;width:100%" }); tb.appendChild(E("tr", null, ["Marca", "Cor", "Qtd", "Un.", "Tinta (m²)"].map(function (h) { return E("th", { style: "text-align:left;border-bottom:1px solid #d1d5db;padding:2px 4px", texto: h }); })));
        var tot = 0; pv.quadro.forEach(function (q) { tot += q.m2; tb.appendChild(E("tr", null, [q.tipo, q.cor, fm(q.qtd, 2), q.un, fm(q.m2, 3)].map(function (c) { return E("td", { style: "padding:2px 4px;border-bottom:1px solid #eef0f3", texto: c }); }))); });
        tb.appendChild(E("tr", null, ["Total de tinta", "", "", "", fm(tot, 3)].map(function (c) { return E("td", { style: "padding:2px 4px;font-weight:bold", texto: c }); }))); r.appendChild(tb);
        if (pv.quadroPlacas.length) r.appendChild(E("div", { style: "margin-top:4px", texto: "Placas: " + pv.quadroPlacas.map(function (q) { return q.cod + (q.valor != null ? " " + q.valor : "") + " (" + fm(q.dim, 2) + " m) × " + q.qtd; }).join(" · ") }));
        if (pv.tachas.length) r.appendChild(E("div", { texto: "Tachas: " + pv.tachas.map(function (t) { return t.qtd + " (" + t.onde + ")"; }).join(" · ") }));
        arr(pv.pendencias).forEach(function (m) { r.appendChild(E("div", { style: "color:#b00020", texto: "pendente: " + m.replace(/^pendente:\s*/, "") })); });
        arr(pv.avisos).forEach(function (m) { r.appendChild(E("div", { style: "color:#92400e", texto: "• " + m })); });
      }
      var barra = E("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
      [[this._id ? "Atualizar projeto" : "Criar projeto", function () { self.salvar(); }, "data-sinal-salvar"], ["Memorial", function () { self.memorial(); }, "data-sinal-memorial"], ["Pranchas (PDF)", function () { self.pranchas(); }, "data-sinal-pranchas"]].forEach(function (b) { barra.appendChild(E("button", { type: "button", style: "padding:4px 10px;cursor:pointer", texto: b[0], onclick: b[1] })); barra.lastChild.setAttribute(b[2], "1"); });
      if (this._id) barra.appendChild(E("button", { type: "button", "data-sinal-apagar": "1", style: "padding:4px 10px;cursor:pointer;background:#7f1d1d;color:#fff;border:0;border-radius:4px", texto: "Apagar", onclick: function () { if (!global.confirm || global.confirm("Apagar o projeto de sinalização?")) self.apagar(self._id); } }));
      barra.appendChild(E("button", { type: "button", "data-fechar": "1", style: "padding:4px 10px;cursor:pointer", texto: "Fechar", onclick: function () { self.fechar(); } })); corpo.appendChild(barra);
      this._msg.forEach(function (m) { corpo.appendChild(E("div", { style: "color:#374151;margin-top:4px", texto: m })); });
      p.scrollTop = rolagem;
    }
  };

  global.InfSinalUI = InfSinalUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfSinalUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
