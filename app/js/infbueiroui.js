/* =====================================================================
 * infbueiroui.js — TELA DO BUEIRO SOB A VIA (INF-13, NativBIM Infra). Fiação fina sobre os motores js/infbueiro.js (peça/op/quantitativos), js/infbueirohid.js, js/infbueirobacia.js,
 * js/infbueiromemorial.js e js/infbueiropranchas.js. Nada é calculado aqui.
 *
 * O QUE ESTÁ AQUI
 *   · O BOTÃO "Bueiro" (aba Infraestrutura › Bueiros) abre a JANELA "Bueiros" (js/infjanela.js: arrastar, ampliar, abrir em outra janela).
 *   · O LOCAL: escolhe o eixo da via (INF-3), a estaca do cruzamento — digitada, escolhida na lista de CRUZAMENTOS EIXO × TALVEGUE (calculada sobre o terreno) ou CLICADA no perfil do terreno
 *     da própria janela — e "Delimitar bacia" (D8 sobre o TIN; área, talvegue, contorno).
 *   · A CHUVA e a VAZÃO: IDF e Tr são DADOS DO PROJETISTA (botão "Usar a IDF da drenagem" copia a da janela de drenagem); C ou CN, método de tc e a vazão vêm declarados. Faltou → "pendente".
 *   · O DIMENSIONAMENTO: resultado, verificações e a tabela de ALTERNATIVAS (as seções com projeto-tipo, da menor para a maior; a 1ª aprovada é a sugestão).
 *   · CRIAR / ATUALIZAR / APAGAR o bueiro (op infBueiro), MEMORIAL (HTML) e PRANCHAS (PDF A1).
 *   · O 3D: tubo(s) ou célula, testas, alas a 30°, soleira, caixa coletora (se informada) e o contorno da VALA através do aterro da via, em um grupo próprio; a PLANTA ganha o contorno do bueiro;
 *     o PERFIL do eixo (janela Eixos) ganha o bueiro como seção transversal na estaca do cruzamento.
 * ⚠ O programa NÃO assume Tr, IDF, C, CN, n de Manning, cota d'água de jusante nem HW admissível: o campo vazio vira "pendente" no resultado.
 * ES5 (js/): a conta toda é dos motores (rodam no Node: tools/test-infbueiro*.js).
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BU() { return dep("InfBueiro", "./infbueiro.js"); }
  function HD() { return dep("InfBueiroHid", "./infbueirohid.js"); }
  function BC() { return dep("InfBueiroBacia", "./infbueirobacia.js"); }
  function DDx() { return dep("InfBueiroDados", "./infbueirodados.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fm(v, c) { return v != null && v !== "" && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }
  function estado() { var b = global.BIM, e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }

  /* o que o formulário guarda (texto): vira número só na hora de montar a op */
  /* tabela P x D digitada "5:17; 15:37; 60:86" <-> lista achatada [D,P,D,P]; null se vazia ou inválida */
  function parseTabela(t) {
    var p = String(t || "").split(/[;\n]+/).map(function (x) { return x.trim(); }).filter(Boolean), o = [];
    for (var i = 0; i < p.length; i++) { var q = p[i].split(/[:\s]+/); if (q.length < 2) return null; var d = num(q[0], NaN), v = num(q[1], NaN); if (!fin(d) || !fin(v)) return null; o.push(d, v); }
    return o.length >= 4 ? o : null;
  }
  function tabelaTxt(a) { var o = []; for (var i = 0; i + 1 < arr(a).length; i += 2) o.push(String(a[i]).replace(".", ",") + ":" + String(a[i + 1]).replace(".", ",")); return o.join("; "); }
  function formVazio() {
    return { nome: "", forma: "tubular", tipo: "BSTC", dn: "1", B: "", H: "", L: "", angGraus: "", cotaMont: "", cotaJus: "", cotaGreide: "", recobrimentoMin: "", HWadm: "", TW: "", nM: "", keId: "",
      Tr: "", K: "", a: "", b: "", c: "", fonte: "", C: "", CN: "", tcMetodo: "padrao", Kdnos: "", pr: "", metodo: "auto", limiteRacionalKm2: "", QManual: "", distribuicao: "nao", tcMinimo: "", tcManual: "", duracaoMin: "", duMin: "", pmMmH: "", metodoHut: "B", tabela: "", folgaGreide: "", carga: "", caixaB: "", caixaC: "", caixaH: "", raio: "10" };
  }

  var InfBueiroUI = {
    _ui: null, _painel: null, _id: null, _eixoId: null, _estaca: "", _f: formVazio(), _bacia: null, _x: null, _z: null, _msg: [], _alt: null, _T3: null, _grp0: null,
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
    novoId: function () { return "bue" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },
    contar: function (st) { return arr(st && st.bueiros).filter(function (e) { return e && e.ok; }).length; },

    /* ---------------- fita */
    botoes: function () { return [{ id: "inf-bueiro-abrir", rotulo: "Bueiro", icone: "tabela", grande: true, dica: "Bueiro sob a via: delimita a bacia no cruzamento do eixo com o talvegue, calcula a vazão (racional ou hidrograma unitário), dimensiona o bueiro tubular ou celular do álbum do DNIT (entrada e saída), modela as bocas, a vala e a caixa coletora, e gera quantitativos, memorial e pranchas." }]; },
    registrar: function (reg, ui) {
      this._ui = ui; var self = this, Rb = global.BimRibbon;
      if (!reg || !previa() || !BU()) return false;
      if (Rb && Rb.acrescentar) /* ⚠ a lista vai escrita aqui (não por this.botoes()): o tools/test-bimdisciplinas.js lê os `acrescentar(` do código-fonte para saber que o comando existe */ Rb.acrescentar("massa-terreno", "Massa e terreno", "Bueiros", [{ id: "inf-bueiro-abrir", rotulo: "Bueiro", icone: "tabela", grande: true, dica: "Bueiro sob a via: delimita a bacia no cruzamento do eixo com o talvegue, calcula a vazão (racional ou hidrograma unitário), dimensiona o bueiro tubular ou celular do álbum do DNIT (entrada e saída), modela as bocas, a vala e a caixa coletora, e gera quantitativos, memorial e pranchas." }], "anotar");
      reg["inf-bueiro-abrir"] = function () { self.abrirPainel(); return true; };
      return true;
    },

    /* ---------------- eixos e cruzamentos */
    eixos: function () { var X = global.InfEixoUI, st = estado(); if (!X || !X.eixosDasOps) return []; return X.eixosDasOps(this._ops()).map(function (p) { return X.dadosDe(p, st); }).filter(function (d) { return d && d.A && d.A.ok; }); },
    _eixoAtual: function () { var L = this.eixos(), id = this._eixoId; return L.filter(function (d) { return String(d.eixo.id) === String(id); })[0] || L[0] || null; },
    /* estacas em que o eixo cruza uma linha de talvegue do terreno (varredura a cada 2 m; só as cruzadas, em ordem) */
    cruzamentosTalvegue: function (d) {
      var IS = global.InfSuperficie, X = global.InfEixo, out = [], sup = this._superficie(); if (!d || !sup || !sup.S || !IS || !X) return out;
      var tv = IS.talvegues(sup.S), A = d.A, s0 = A.def.estacaInicial, s1 = A.sFim, passo = 2, prev = null, s;
      var segs = []; arr(tv.linhas).forEach(function (l) { for (var i = 0; i + 1 < l.pts.length; i++) segs.push([l.pts[i], l.pts[i + 1]]); });
      for (s = s0; s <= s1 + 1e-9; s += passo) {
        var q = X.coordenada(A, Math.min(s, s1), 0); if (!q) continue;
        if (prev) {
          for (var k = 0; k < segs.length; k++) {
            var a = segs[k][0], b = segs[k][1], dx = q.x - prev.x, dz = q.z - prev.z, ex = b[0] - a[0], ez = b[1] - a[1], den = dx * ez - dz * ex;
            if (Math.abs(den) < 1e-12) continue;
            var t = ((a[0] - prev.x) * ez - (a[1] - prev.z) * ex) / den, u = ((a[0] - prev.x) * dz - (a[1] - prev.z) * dx) / den;
            if (t >= 0 && t <= 1 && u >= 0 && u <= 1) { var sc = prev.s + (q.s - prev.s) * t; if (!out.length || Math.abs(out[out.length - 1] - sc) > 4) out.push(sc); break; }
          }
        }
        prev = q;
      }
      return out;
    },

    /* ---------------- formulário -> op */
    _opDoForm: function (id) {
      var B = BU(), f = this._f, ang = num(f.angGraus, NaN); if (!B) return null;
      var def = { id: id || this._id || this.novoId(), nome: f.nome || "Bueiro", x: this._x, z: this._z, ang: fin(ang) ? ang * Math.PI / 180 : NaN, L: num(f.L, NaN), cotaMont: num(f.cotaMont, NaN), cotaJus: num(f.cotaJus, NaN), forma: f.forma, tipo: f.tipo,
        dn: num(f.dn, NaN), B: num(f.B, NaN), H: num(f.H, NaN), keId: f.keId, nM: num(f.nM, null), TW: num(f.TW, null), HWadm: num(f.HWadm, null), cotaGreide: num(f.cotaGreide, null), recobrimentoMin: num(f.recobrimentoMin, null), carga: num(f.carga, null), eixoId: this._eixoId };
      if (fin(num(f.caixaB, NaN)) && fin(num(f.caixaC, NaN)) && fin(num(f.caixaH, NaN))) def.caixa = { B: num(f.caixaB, 0), C: num(f.caixaC, 0), H: num(f.caixaH, 0) };
      if (this._bacia && this._bacia.ok) def.bacia = { areaKm2: this._bacia.areaKm2, L_km: this._bacia.talvegue.L_km, H_m: this._bacia.talvegue.H_m, exutorio: this._bacia.exutorio, contorno: arr(this._bacia.contorno).length <= 4000 ? this._bacia.contorno : [] };
      var idf = { K: num(f.K, NaN), a: num(f.a, NaN), b: num(f.b, NaN), c: num(f.c, NaN), fonte: f.fonte }, Tr = num(f.Tr, NaN);
      if (fin(idf.K) || fin(Tr)) def.chuva = { idf: idf, Tr: Tr };
      /* ⚠ fator de distribuição n = A^-0,10: só liga se o projetista escolher (os exemplos do manual, IPR-715 p. 126-127, não o aplicam); tc, método do HUT, DU, PM e Tmax seguem para o motor */
      def.hid = { metodo: f.metodo, tcMetodo: f.tcMetodo, K: num(f.Kdnos, NaN), pr: num(f.pr, NaN), C: num(f.C, NaN), CN: num(f.CN, NaN), QManual: num(f.QManual, NaN), limiteRacionalKm2: num(f.limiteRacionalKm2, NaN),
        distribuicao: f.distribuicao === "sim", tcMinimo: num(f.tcMinimo, NaN), tcManual: num(f.tcManual, NaN), duracaoMin: num(f.duracaoMin, NaN), duMin: num(f.duMin, NaN), pmMmH: num(f.pmMmH, NaN), metodoHut: f.metodoHut };
      var tabl = parseTabela(f.tabela); if (tabl) { def.chuva = def.chuva || { idf: { K: NaN, a: NaN, b: NaN, c: NaN, fonte: "" }, Tr: Tr }; def.chuva.tabela = tabl; }
      if (fin(num(f.folgaGreide, NaN))) def.folgaGreide = num(f.folgaGreide, 0);
      return B.opBueiro(def);
    },
    _formDaOp: function (op) {
      var f = formVazio(), h = op.hid || {}, ch = op.chuva || {}, idf = ch.idf || {};
      function s(v) { return v == null || (typeof v === "number" && !isFinite(v)) ? "" : String(v).replace(".", ","); }
      f.nome = op.nome || ""; f.forma = op.forma; f.tipo = op.tipo; f.dn = s(op.dn); f.B = s(op.B); f.H = s(op.H); f.L = s(op.L); f.angGraus = s(Math.round(op.ang * 180 / Math.PI * 100) / 100); f.cotaMont = s(op.cotaMont); f.cotaJus = s(op.cotaJus);
      f.cotaGreide = s(op.cotaGreide); f.recobrimentoMin = s(op.recobrimentoMin); f.HWadm = s(op.HWadm); f.TW = s(op.TW); f.nM = s(op.nM); f.keId = op.keId || ""; f.carga = s(op.carga);
      f.Tr = s(ch.Tr); f.K = s(idf.K); f.a = s(idf.a); f.b = s(idf.b); f.c = s(idf.c); f.fonte = idf.fonte || ""; f.C = s(h.C); f.CN = s(h.CN); f.tcMetodo = h.tcMetodo || "padrao"; f.distribuicao = h.distribuicao === true ? "sim" : "nao"; f.tcMinimo = s(h.tcMinimo); f.tcManual = s(h.tcManual); f.duracaoMin = s(h.duracaoMin); f.duMin = s(h.duMin); f.pmMmH = s(h.pmMmH); f.metodoHut = h.metodoHut || "B"; f.tabela = ch.tabela ? tabelaTxt(ch.tabela) : ""; f.folgaGreide = s(op.folgaGreide); f.Kdnos = s(h.K); f.pr = s(h.pr); f.metodo = h.metodo || "auto";
      f.limiteRacionalKm2 = s(h.limiteRacionalKm2); f.QManual = s(h.QManual); if (op.caixa) { f.caixaB = s(op.caixa.B); f.caixaC = s(op.caixa.C); f.caixaH = s(op.caixa.H); }
      return f;
    },
    lista: function () {
      var B = BU(); if (!B) return []; var st = estado(), res = {}; arr(st && st.bueiros).forEach(function (e) { res[String(e.id)] = e; });
      return B.ultimas(this._ops()).map(function (op) { return { op: op, el: res[String(op.id)] || null }; });
    },
    /* ⚠ a MESMA superfície que o replay usa ao salvar: a do terreno EXISTENTE (InfBueiro.superficieExistente), não a do eixo — senão a prévia da tela e o bueiro salvo divergem */
    _superficie: function () { var B = BU(), r = B && B.superficieExistente ? B.superficieExistente(estado()) : null; if (r) return r; var d = this._eixoAtual(); return d && d.S ? { S: d.S, papel: "do eixo", fallback: true } : null; },
    _terrenoFn: function () { var r = this._superficie(), BT = global.BimTerreno; if (r && r.S && BT && BT.cota) return function (x, z) { var y = BT.cota(r.S, x, z); return y == null || !isFinite(y) ? null : y; }; return null; },
    /* a prévia (sem criar a op): o motor resolve a op do formulário com o terreno */
    previa: function () {
      var B = BU(), op = this._opDoForm(this._id || "previa"); if (!B || !op) return null;
      var T = this._terrenoFn(); return B.resolver(op, { cota: T });
    },

    /* ---------------- ações */
    delimitarBacia: function () {
      var d = this._eixoAtual(), X = global.InfEixo, bc = BC(); if (!d || !X || !bc) { this._aviso(["Sem eixo da via com terreno: crie o eixo (aba Terreno › Eixos e greides) antes."]); return false; }
      var sup = this._superficie(); if (!sup || !sup.S) { this._aviso(["Não há superfície de terreno existente: a bacia precisa do terreno."]); return false; }
      var s = num(this._estaca, NaN); if (!fin(s)) { this._aviso(["Informe a estaca do cruzamento (ou escolha na lista / clique no perfil)."]); return false; }
      var q = X.coordenada(d.A, s, 0); if (!q) { this._aviso(["Estaca fora do eixo."]); return false; }
      var r = bc.delimitar(sup.S, q.x, q.z, { raio: num(this._f.raio, 10) });
      if (r.ok && sup.fallback) r.avisos = arr(r.avisos).concat(["Não há topossólido com papel EXISTENTE: a bacia foi traçada sobre a superfície \"" + txt(sup.papel) + "\" — confira se é o terreno natural."]);
      if (!r.ok) { this._aviso([r.motivo]); this._bacia = null; this.render(); return false; }
      this._bacia = r; this._x = q.x; this._z = q.z;
      /* sugestões editáveis a partir da bacia e do terreno: direção do talvegue no exutório, cotas de terreno nas bocas, greide no cruzamento */
      var pts = r.talvegue.pts, f = this._f;
      if (!f.angGraus && pts.length >= 2) { var a = pts[pts.length - 2], b = pts[pts.length - 1]; f.angGraus = String(Math.round(Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI * 10) / 10).replace(".", ","); }
      var L = num(f.L, NaN), ang = num(f.angGraus, NaN) * Math.PI / 180, T = this._terrenoFn();
      if (fin(L) && fin(ang) && T) {
        var zm = T(q.x - Math.cos(ang) * L / 2, q.z - Math.sin(ang) * L / 2), zj = T(q.x + Math.cos(ang) * L / 2, q.z + Math.sin(ang) * L / 2);
        if (!f.cotaMont && zm != null) f.cotaMont = String(Math.round(zm * 1000) / 1000).replace(".", ","); if (!f.cotaJus && zj != null) f.cotaJus = String(Math.round(zj * 1000) / 1000).replace(".", ",");
      }
      if (!f.cotaGreide && d.G && d.G.ok && global.InfEixoPerfil) { var zg = global.InfEixoPerfil.cota(d.G, s); if (zg != null) f.cotaGreide = String(Math.round(zg * 1000) / 1000).replace(".", ","); }
      this._msg = ["Bacia delimitada: " + fm(r.areaHa, 2) + " ha (" + fm(r.areaKm2, 4) + " km²), talvegue " + fm(r.talvegue.L_m, 0) + " m, desnível " + fm(r.talvegue.H_m, 1) + " m." ].concat(arr(r.avisos));
      this.render(); return true;
    },
    usarIdfDaDrenagem: function () {
      var L = arr(this._ops()).filter(function (o) { return o && o.op === "infDren" && o.modelo; }), o = L[L.length - 1]; if (!o) { this._aviso(["Não há projeto de drenagem com IDF: informe K, a, b, c e a fonte à mão."]); return false; }
      var i = o.modelo.idf || {}, f = this._f; ["K", "a", "b", "c"].forEach(function (k) { f[k] = i[k] == null ? "" : String(i[k]).replace(".", ","); }); f.fonte = i.fonte || ""; f.Tr = o.modelo.Tr == null ? "" : String(o.modelo.Tr).replace(".", ",");
      this._msg = ["IDF e Tr copiados do projeto de drenagem (" + txt(o.nome || o.id) + "). Confira a fonte e o Tr para bueiro (IPR-715: 10 a 20 anos)."]; this.render(); return true;
    },
    salvar: function () {
      var B = BU(), op = this._opDoForm(this._id); if (!op || B.valida(op) !== true) { this._aviso(["Faltam dados do bueiro (cruzamento, direção, comprimento, cotas, tipo e seção) ou há valor fora da faixa: nada foi criado."]); return false; }
      this._enviar(op); this._id = op.id; this._msg = ["Bueiro " + txt(op.nome) + " gravado (Ctrl+Z desfaz)."]; this._refrescar(); return true;
    },
    apagar: function (id) { var B = BU(); this._enviar(B.opApagar(id)); if (String(this._id) === String(id)) this._id = null; this._refrescar(); },
    editar: function (id) {
      var at = this.lista().filter(function (x) { return String(x.op.id) === String(id); })[0]; if (!at) return false;
      this._id = at.op.id; this._f = this._formDaOp(at.op); this._x = at.op.x; this._z = at.op.z; this._eixoId = at.op.eixoId || this._eixoId; var _cf = at.op.bacia && at.op.bacia.contorno || [], _cp = []; for (var _i = 0; _i + 1 < _cf.length; _i += 2) _cp.push([_cf[_i], _cf[_i + 1]]);
      this._bacia = at.op.bacia ? { ok: true, areaKm2: at.op.bacia.areaKm2, areaHa: at.op.bacia.areaKm2 * 100, exutorio: at.op.bacia.exutorio, contorno: _cp, avisos: [], talvegue: { L_km: at.op.bacia.L_km, L_m: at.op.bacia.L_km * 1000, H_m: at.op.bacia.H_m, pts: [] } } : null;
      this._alt = null; this.render(); return true;
    },
    novo: function () { this._id = null; this._f = formVazio(); this._bacia = null; this._x = null; this._z = null; this._alt = null; this._msg = []; this.render(); },
    alternativas: function () {
      var Hd = HD(), p = this.previa(); if (!p || !p.avaliacao) return null;
      var f = this._f, hi = p.hidrologia; if (!hi || !hi.ok) { this._aviso(["Sem vazão de projeto (bacia, chuva, C ou CN, ou vazão informada): as alternativas não podem ser avaliadas."].concat(arr(p.pendencias).slice(0, 3))); return null; }
      var cfg = { forma: f.forma, Q: hi.Q, L: num(f.L, NaN), cotaMont: num(f.cotaMont, NaN), cotaJus: num(f.cotaJus, NaN), nM: num(f.nM, 0.015), keId: f.keId, TW: f.TW === "" ? null : num(f.TW, 0), HWadm: num(f.HWadm, NaN), cotaGreide: num(f.cotaGreide, NaN), folgaGreide: num(f.folgaGreide, NaN) };
      this._alt = Hd.alternativas(cfg); this.render(); return this._alt;
    },
    memorial: function (abrir) {
      var M = global.InfBueiroMemorial, p = this.previa(); if (!M || !p || !p.ok) { this._aviso(["Complete o bueiro (cruzamento, direção, comprimento, cotas, tipo) para gerar o memorial."]); return false; }
      var r = M.gerar({ bueiro: p }, {}); if (!r.ok) { this._aviso([r.motivo]); return false; }
      if (abrir !== false) { try { var w = global.open("", "_blank"); if (w) { w.document.write(r.html); w.document.close(); } else this._baixar("memorial-bueiro.html", r.html, "text/html"); } catch (e) { this._baixar("memorial-bueiro.html", r.html, "text/html"); } }
      this._msg = ["Memorial gerado: " + r.pendencias.length + " pendência(s) listada(s)."]; this.render(); return r;
    },
    pranchas: function () {
      var P = global.InfBueiroPranchas, p = this.previa(); if (!P || !p || !p.ok) { this._aviso(["Complete o bueiro para gerar as pranchas."]); return false; }
      var r = P.gerar({ bueiro: p, terreno: this._terrenoFn() }, { codigo: "BUE-" + txt(this._id || "NOVO").slice(-4).toUpperCase(), revisao: "R00" });
      if (!r.ok) { this._aviso(r.avisos); return false; }
      var PDF = global.SvgPdf; if (!PDF) { this._aviso(["O gerador de PDF (js/svgpdf.js) não carregou."]); return false; }
      this._baixar("pranchas-bueiro-" + txt(this._id || "novo") + ".pdf", PDF.pdf(r.folhas.map(function (f) { return f.svg; }), { titulo: "Bueiro" }), "application/pdf");
      this._msg = ["Pranchas geradas: " + r.folhas.length + " folha(s)."].concat(arr(r.avisos)); this.render(); return r;
    },
    _aviso: function (m) { this._msg = arr(m); toast(arr(m)[0] || "", "erro"); this.render(); },
    _refrescar: function () { var self = this; if (this._painel) { this.render(); setTimeout(function () { if (self._painel) self.render(); }, 80); } },

    /* ---------------- planta 2D: o contorno do bueiro (testa, alas e tubo) e o rótulo */
    anotarPlanta: function () {
      var out = [], st = estado();
      try {
        arr(st && st.bueiros).forEach(function (el) {
          if (!el || !el.ok || !el._g) return; var g = el._g, seg = [], P;
          g.linhas.forEach(function (ln) { [g.De / 2, -g.De / 2].forEach(function (o) { seg.push(ln.ini[0] + g.vx * o, ln.ini[1] + g.vz * o, ln.fim[0] + g.vx * o, ln.fim[1] + g.vz * o); }); });
          g.bocas.forEach(function (b) {
            for (var i = 0; i < 4; i++) { var p0 = b.testa[i], p1 = b.testa[(i + 1) % 4]; seg.push(p0[0], p0[1], p1[0], p1[1]); }
            b.alas.forEach(function (a) { seg.push(a.ini[0], a.ini[1], a.fim[0], a.fim[1]); });
          });
          P = g.M; out.push({ id: "inf-bueiro-" + el.id, seg: seg, tx: [[(g.M[0] + g.J[0]) / 2, (g.M[1] + g.J[1]) / 2 - 1.2, txt(el.nome) + " — " + txt(el.op.tipo) + " " + (el.op.dn ? "Ø" + Math.round(el.op.dn * 100) + " cm" : el.op.B + "x" + el.op.H + " m")]] });
        });
      } catch (e) { /* o desenho nunca derruba a planta */ }
      return out;
    },
    /* o bueiro como SEÇÃO na janela Eixos › Perfil: chamado com o <svg>, as funções de escala e os dados do eixo; desenha na estaca do cruzamento */
    anotarPerfil: function (n, XS, YS, d) {
      var X = global.InfEixo; if (!X || !d || !d.A) return 0; var c = 0;
      try {
        arr(estado() && estado().bueiros).forEach(function (el) {
          if (!el || !el.ok || !el._g) return; var q = X.estacaDe(d.A, el.op.x, el.op.z); if (!q || q.dist > 1.5) return;
          var g = el._g, cf = (el.op.cotaMont + el.op.cotaJus) / 2, zc = cf + g.Hint / 2, rx = Math.abs(XS(q.s + g.De / 2) - XS(q.s)), ry = Math.abs(YS(zc + g.De / 2) - YS(zc));
          var forma = el.op.forma === "celular" ? n("rect", { x: XS(q.s) - rx, y: YS(cf + g.Hex), width: rx * 2, height: Math.abs(YS(cf) - YS(cf + g.Hex)), fill: "none", stroke: "#6b21a8", "stroke-width": 1.6 }) : n("ellipse", { cx: XS(q.s), cy: YS(zc), rx: Math.max(rx, 2), ry: Math.max(ry, 2), fill: "none", stroke: "#6b21a8", "stroke-width": 1.6 });
          forma.setAttribute("data-bueiro", el.id);
          var t = n("text", { x: XS(q.s), y: YS(zc) + Math.max(ry, 2) + 11, "text-anchor": "middle", "font-size": 10, fill: "#6b21a8" }); t.textContent = txt(el.nome) + " (" + txt(el.op.tipo) + ")"; c++;
        });
      } catch (e) { /* o desenho nunca derruba o perfil */ }
      return c;
    },
    registrarQto: function (st, mo) {
      var n = 0; if (!st || !mo) return n;
      arr(st.bueiros).forEach(function (el) {
        if (!el || !el.ok) return; var q = el.quantitativos || {}, tipo = "IFCBUILDINGELEMENTPROXY";
        var qto = { comprimento: el.op.L, tubo: q.tubo_m || 0, concretoBocas: q.concretoBocas || 0, formaBocas: q.formaBocas || 0, berco: q.berco || 0, escavacao: q.escavacao || 0, reaterro: q.reaterro || 0, contagem: 1 };
        mo.tipos[tipo] = (mo.tipos[tipo] || 0) + 1; mo.qto[el.id] = qto;
        mo.elementos.push({ id: el.id, uid: "edit:" + el.id, mid: "edit", arquivo: mo.nome, tipo: tipo, nome: "Bueiro — " + txt(el.nome) + " (" + el.id + ")", etapa: null, codOrc: null, qto: qto, disciplina: "arquitetura" });
        mo.nEl++; n++;
      });
      return n;
    },

    /* ---------------- 3D */
    desenhar3d: function (grp0, T3, st) {
      var bueiros = arr(st && st.bueiros).filter(function (e) { return e && e.ok && e._g; }); this._T3 = T3; this._grp0 = grp0; if (!bueiros.length || !T3 || !grp0) return;
      var grp = new T3.Group(); grp.name = "inf-bueiros"; grp.userData.infBueiros = true; grp0.add(grp);
      var matC = new T3.MeshLambertMaterial({ color: 0xb9b6ae, side: T3.DoubleSide }), matI = new T3.MeshLambertMaterial({ color: 0x8f8c85, side: T3.BackSide }), matV = new T3.LineBasicMaterial({ color: 0x8a5f1f });
      function semRaio(o) { o.raycast = function () {}; return o; }
      /* caixa orientada: centro (x,y,z), tamanhos (ao longo do eixo, vertical, transversal), giro em torno de Y */
      function caixa(cx, cy, cz, sx, sy, sz, ang) { var m = new T3.Mesh(new T3.BoxGeometry(sx, sy, sz), matC); m.position.set(cx, cy, cz); m.rotation.y = -ang; return semRaio(m); }
      /* prisma da ala: 4 cantos em planta (a, b na base de h0 a h1...) com topo inclinado de h0 (ini) a h1 (fim) */
      function prisma(q, y0, h0, h1) {
        var V = [], i; for (i = 0; i < 4; i++) V.push([q[i][0], y0, q[i][1]]); var top = [h0, h1, h1, h0]; for (i = 0; i < 4; i++) V.push([q[i][0], y0 + top[i], q[i][1]]);
        var pos = []; V.forEach(function (v) { pos.push(v[0], v[1], v[2]); });
        var idx = [0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7];
        var g = new T3.BufferGeometry(); g.setAttribute("position", new T3.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return semRaio(new T3.Mesh(g, matC));
      }
      try {
        bueiros.forEach(function (el) {
          var g = el._g, o = el.op, ang = Math.atan2(g.uz, g.ux), Lc = o.L, i, up = new T3.Vector3(0, 1, 0);
          g.linhas.forEach(function (ln) {
            var yM = o.cotaMont + g.Hint / 2, yJ = o.cotaJus + g.Hint / 2, mx = (ln.ini[0] + ln.fim[0]) / 2, mz = (ln.ini[1] + ln.fim[1]) / 2, my = (yM + yJ) / 2, dir = new T3.Vector3(ln.fim[0] - ln.ini[0], yJ - yM, ln.fim[1] - ln.ini[1]), len = dir.length(); dir.normalize();
            if (o.forma === "tubular") {
              var ext = new T3.Mesh(new T3.CylinderGeometry(g.De / 2, g.De / 2, len, 28, 1, true), matC), inn = new T3.Mesh(new T3.CylinderGeometry(g.Bint / 2, g.Bint / 2, len, 28, 1, true), matI);
              [ext, inn].forEach(function (m) { m.position.set(mx, my, mz); m.quaternion.setFromUnitVectors(up, dir); grp.add(semRaio(m)); });
            } else {
              var e = g.e, B2 = g.Bint, H2 = g.Hint, yb = (o.cotaMont + o.cotaJus) / 2;
              grp.add(caixa(mx, yb - e / 2, mz, len, e, B2 + 2 * e, ang)); grp.add(caixa(mx, yb + H2 + e / 2, mz, len, e, B2 + 2 * e, ang));
              [1, -1].forEach(function (s) { grp.add(caixa(mx + g.vx * s * (B2 / 2 + e / 2), yb + H2 / 2, mz + g.vz * s * (B2 / 2 + e / 2), len, H2, e, ang)); });
            }
          });
          g.bocas.forEach(function (b) {
            var base = b.base, tcx = 0, tcz = 0; b.testa.forEach(function (p) { tcx += p[0] / 4; tcz += p[1] / 4; });
            grp.add(caixa(tcx, base + b.h / 2, tcz, b.b, b.h, b.a, ang));
            b.alas.forEach(function (a) {
              var dx = a.fim[0] - a.ini[0], dz = a.fim[1] - a.ini[1], L2 = Math.sqrt(dx * dx + dz * dz) || 1, nx = -dz / L2 * a.esp, nz = dx / L2 * a.esp, vi = (b.P[0] - a.ini[0]) * nx + (b.P[1] - a.ini[1]) * nz, sg = vi >= 0 ? 1 : -1;
              grp.add(prisma([a.ini, a.fim, [a.fim[0] + nx * sg, a.fim[1] + nz * sg], [a.ini[0] + nx * sg, a.ini[1] + nz * sg]], base, b.h, b.e));
            });
            var cmx = (b.P[0] + b.sinal * g.ux * (b.b + b.c * Math.cos(Math.PI / 6)) / 2), cmz = (b.P[1] + b.sinal * g.uz * (b.b + b.c * Math.cos(Math.PI / 6)) / 2);
            grp.add(caixa(cmx, base + 0.1, cmz, b.b + b.c * Math.cos(Math.PI / 6), 0.2, b.L, ang));
          });
          if (g.caixa) { var cx = g.M[0] - g.ux * (g.caixa.C / 2 + 0.2), cz = g.M[1] - g.uz * (g.caixa.C / 2 + 0.2); grp.add(caixa(cx, o.cotaMont - 0.3 + g.caixa.H / 2, cz, g.caixa.C, g.caixa.H, g.caixa.B, ang)); }
          /* a VALA através do aterro: contorno do prisma da escavação, do fundo da vala ao greide (ou ao terreno) */
          var q = el.quantitativos || {}, w = (q.larguraVala || g.larguraTotal) / 2, top = fin(o.cotaGreide) ? o.cotaGreide : Math.max(o.cotaMont, o.cotaJus) + g.Hex + 1;
          var pts = []; function P3(t, s, y) { return [g.M[0] + (g.J[0] - g.M[0]) * t + g.vx * s * w, y, g.M[1] + (g.J[1] - g.M[1]) * t + g.vz * s * w]; }
          [[0, 1], [1, 1], [1, -1], [0, -1]].forEach(function (c, k, a) { var d = a[(k + 1) % 4]; pts.push(P3(c[0], c[1], g.zFundoVala(c[0])), P3(d[0], d[1], g.zFundoVala(d[0])), P3(c[0], c[1], top), P3(d[0], d[1], top), P3(c[0], c[1], g.zFundoVala(c[0])), P3(c[0], c[1], top)); });
          var lp = []; pts.forEach(function (p) { lp.push(p[0], p[1], p[2]); }); var gl = new T3.BufferGeometry(); gl.setAttribute("position", new T3.Float32BufferAttribute(lp, 3)); var ls = new T3.LineSegments(gl, matV); ls.name = "bueiro-vala"; grp.add(semRaio(ls));
        });
      } catch (e) { /* o desenho nunca derruba o 3D */ }
    },

    /* ---------------- janela */
    fechar: function () { if (global.InfJanela && this._painel) global.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
    abrirPainel: function (id) {
      var d = global.document; if (!d) return false; if (id != null) this.editar(id);
      if (this._painel && global.InfJanela && global.InfJanela.destacada(this._painel)) { this.render(); return true; }
      if (!this._painel) { var p = this._el("div", { id: "inf-bueiro-painel", style: "position:fixed;right:14px;top:96px;width:700px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px" }); d.body.appendChild(p); this._painel = p; }
      this.render(); return true;
    },
    _campo: function (rot, chave, larg, dica, lista) {
      var self = this, E = this._el.bind(this), f = this._f, inp;
      if (lista) { inp = E("select", { "data-bue-campo": chave, style: "min-width:74px;padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, lista.map(function (o) { var op = E("option", { value: o[0], texto: o[1] }); if (String(f[chave]) === String(o[0])) op.setAttribute("selected", "selected"); return op; })); }
      else inp = E("input", { type: "text", "data-bue-campo": chave, value: f[chave], style: "width:" + (larg || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" });
      inp.onchange = function () { f[chave] = inp.value; if (chave === "forma") { f.tipo = inp.value === "celular" ? "BSCC" : "BSTC"; f.dn = inp.value === "celular" ? "" : "1"; f.B = ""; f.H = ""; self._alt = null; } if (chave === "tipo") { self._alt = null; } self.render(); };
      return E("label", { title: dica || "", style: "display:inline-flex;flex-direction:column;gap:1px;margin:3px 8px 3px 0;color:#374151" }, [E("span", { texto: rot }), inp]);
    },
    render: function () {
      var self = this, p = this._painel, B = BU(); if (!p || !B) return;
      var rolagem = p.scrollTop, f = this._f, D = DDx(), E = this._el.bind(this); p.innerHTML = "";
      try { if (global.InfJanela) global.InfJanela.adotar(p, { tipo: "inf-bueiro", titulo: "Bueiros", rolar: true, aoFechar: function () { self.fechar(); } }); } catch (eJan) {}
      var cab = E("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" }); cab.appendChild(E("b", { texto: "Bueiros sob a via" }));
      var L = this.lista(), sel = E("select", { "data-bue-sel": "1", style: "max-width:240px", onchange: function () { if (sel.value === "") self.novo(); else self.editar(sel.value); } }, [E("option", { value: "", texto: "— novo bueiro —" })].concat(L.map(function (x) { var o = E("option", { value: x.op.id, texto: txt(x.op.nome) || x.op.id }); if (String(x.op.id) === String(self._id)) o.setAttribute("selected", "selected"); return o; })));
      cab.appendChild(sel); p.appendChild(cab);
      var corpo = E("div", { style: "padding:10px 12px" }); p.appendChild(corpo);
      corpo.appendChild(E("div", { style: "color:#6b7280;margin-bottom:6px", texto: "Tr, IDF, C ou CN, n de Manning, cota d'água de jusante e HW admissível são DADOS DO PROJETISTA: o campo vazio vira \"pendente\" no resultado, nunca um valor assumido." }));
      /* 1. local */
      var ex = this.eixos(), dx = this._eixoAtual(); if (dx && !this._eixoId) this._eixoId = dx.eixo.id;
      corpo.appendChild(E("h4", { style: "margin:8px 0 2px", texto: "1. Cruzamento com o eixo da via e bacia" }));
      var l1 = E("div", null);
      l1.appendChild(E("label", { style: "display:inline-flex;flex-direction:column;margin-right:8px" }, [E("span", { texto: "Eixo da via" }), E("select", { "data-bue-eixo": "1", onchange: function () { self._eixoId = this.value; self._bacia = null; self.render(); } }, ex.map(function (d) { var o = E("option", { value: d.eixo.id, texto: txt(d.eixo.nome) || d.eixo.id }); if (dx && String(d.eixo.id) === String(dx.eixo.id)) o.setAttribute("selected", "selected"); return o; }))]));
      var inpS = E("input", { type: "text", "data-bue-estaca": "1", value: this._estaca, style: "width:80px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" }); inpS.onchange = function () { self._estaca = inpS.value; };
      l1.appendChild(E("label", { style: "display:inline-flex;flex-direction:column;margin-right:8px" }, [E("span", { texto: "Estaca (m)" }), inpS]));
      l1.appendChild(this._campo("Raio de busca do exutório (m)", "raio", 60, "O exutório é o vértice mais baixo do terreno dentro deste raio do clique."));
      l1.appendChild(E("button", { type: "button", "data-bue-bacia": "1", style: "padding:4px 9px;cursor:pointer;margin-left:6px", texto: "Delimitar bacia", onclick: function () { self._estaca = inpS.value; self.delimitarBacia(); } }));
      corpo.appendChild(l1);
      if (!ex.length) corpo.appendChild(E("div", { style: "color:#b00020", texto: "Nenhum eixo de via com terreno no projeto. Crie o eixo (aba Terreno › Eixos e greides)." }));
      if (dx && this._superficie()) {
        var cr = this.cruzamentosTalvegue(dx);
        corpo.appendChild(E("div", { style: "margin:4px 0;color:#374151" }, [E("b", { texto: "Cruzamentos eixo × talvegue: " })].concat(cr.length ? cr.slice(0, 30).map(function (s) { return E("button", { type: "button", "data-bue-cruz": s, style: "margin:1px 3px;padding:1px 6px;cursor:pointer", texto: fm(s, 1), onclick: function () { self._estaca = String(Math.round(s * 100) / 100).replace(".", ","); self.render(); } }); }) : [E("span", { texto: "nenhum encontrado (ou digite a estaca)" })])));
        this._perfilClicavel(corpo, dx);
      }
      if (this._bacia && this._bacia.ok) {
        var b = this._bacia; corpo.appendChild(E("div", { "data-bue-bacia-res": "1", style: "padding:6px 8px;background:#f3f6fa;border-radius:4px;margin:4px 0" }, [E("div", { texto: "Bacia: " + fm(b.areaHa, 2) + " ha (" + fm(b.areaKm2, 4) + " km²) · talvegue " + fm(b.talvegue.L_m, 0) + " m · desnível " + fm(b.talvegue.H_m, 1) + " m · declividade " + fm(b.talvegue.declividade != null ? b.talvegue.declividade * 100 : (b.talvegue.H_m / Math.max(b.talvegue.L_m, 1)) * 100, 2) + " %" }), E("div", { texto: "Exutório: x " + fm(b.exutorio && b.exutorio[0], 1) + " · z " + fm(b.exutorio && b.exutorio[1], 1) + " · cota " + fm(b.exutorio && b.exutorio[2], 2) })]));
      }
      /* 2. peça */
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "2. Bueiro" }));
      var l2 = E("div", null); l2.appendChild(this._campo("Nome", "nome", 120));
      l2.appendChild(this._campo("Forma", "forma", 0, "", [["tubular", "Tubular (BSTC/BDTC/BTTC)"], ["celular", "Celular (BSCC/BDCC/BTCC)"]]));
      var tipos = f.forma === "celular" ? ["BSCC", "BDCC", "BTCC"] : ["BSTC", "BDTC", "BTTC"]; l2.appendChild(this._campo("Tipo", "tipo", 0, "", tipos.map(function (t) { return [t, t]; })));
      if (f.forma === "celular") { var secs = (D.CELULAR[f.tipo] || { secoes: [] }).secoes; var cur = f.B && f.H ? f.B + "x" + f.H : ""; var sec2 = E("select", { "data-bue-secao": "1", style: "padding:2px 3px" }, secs.map(function (s) { var v = s[0] + "x" + s[1], o = E("option", { value: v, texto: s[0] + " x " + s[1] + " m" }); if (v === cur) o.setAttribute("selected", "selected"); return o; })); if (!cur && secs.length) { f.B = String(secs[0][0]); f.H = String(secs[0][1]); } sec2.onchange = function () { var q = sec2.value.split("x"); f.B = q[0]; f.H = q[1]; self.render(); }; l2.appendChild(E("label", { style: "display:inline-flex;flex-direction:column;margin-right:8px" }, [E("span", { texto: "Seção" }), sec2])); }
      else { var dns = (D.TUBULAR[f.tipo] || { dn: [] }).dn; l2.appendChild(this._campo("Diâmetro (m)", "dn", 0, "", dns.map(function (v) { return [String(v), "Ø " + Math.round(v * 100) + " cm"]; }))); }
      l2.appendChild(this._campo("Boca de entrada (Ke)", "keId", 0, "Ke da Tabela 30 do IPR-724 (p. 126)", [["", "padrão da forma"]].concat(D.KE[f.forma === "celular" ? "celular" : "tubular"].map(function (k) { return [k.id, k.rotulo + " (Ke " + k.ke + ")"]; }))));
      ["L:Comprimento L (m)", "angGraus:Direção do fluxo (graus, 0 = +x)", "cotaMont:Fundo de montante (m)", "cotaJus:Fundo de jusante (m)", "cotaGreide:Cota do greide (m)", "recobrimentoMin:Recobrimento mín. (m)", "HWadm:HW admissível (m)", "TW:TW jusante (m)", "nM:n de Manning", "carga:Carga do tubo (kN/m)", "folgaGreide:Folga água-greide (m; padrão RA 0,50, premissa editável)"].forEach(function (s) { var q = s.split(":"); l2.appendChild(self._campo(q[1], q[0], 70)); });
      corpo.appendChild(l2);
      corpo.appendChild(E("div", { style: "color:#6b7280", texto: "Caixa coletora de talvegue (dimensões do projeto; o desenho-tipo da Emenda 3 não foi obtido): " }));
      var l3 = E("div", null); [["caixaB", "Largura (m)"], ["caixaC", "Comprimento (m)"], ["caixaH", "Altura (m)"]].forEach(function (q) { l3.appendChild(self._campo(q[1], q[0], 60)); }); corpo.appendChild(l3);
      /* 3. chuva e vazão */
      corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "3. Chuva e vazão" }));
      var l4 = E("div", null); [["Tr", "Tr (anos)"], ["K", "IDF K"], ["a", "a"], ["b", "b"], ["c", "c"]].forEach(function (q) { l4.appendChild(self._campo(q[1], q[0], 60)); }); l4.appendChild(this._campo("Fonte da IDF", "fonte", 200));
      l4.appendChild(E("button", { type: "button", "data-bue-idf": "1", style: "padding:3px 8px;cursor:pointer;margin-left:6px", texto: "Usar a IDF da drenagem", onclick: function () { self.usarIdfDaDrenagem(); } })); corpo.appendChild(l4);
      var l5 = E("div", null); l5.appendChild(this._campo("Método de tc", "tcMetodo", 0, "Padrão por método (IPR-715, p. 84-86): Racional = Kirpich; hidrograma unitário = Kirpich modificada (+50 %, justificada só para o HUT)", [["padrao", "Padrão do método (racional: Kirpich · HUT: Kirpich modificada)"]].concat(Object.keys(HD().TC_FORMULAS).map(function (k) { return [k, HD().TC_FORMULAS[k].nome]; }))));
      l5.appendChild(this._campo("tc informado (min)", "tcManual", 60, "Substitui a fórmula de tc")); l5.appendChild(this._campo("tc mínimo (min, só racional)", "tcMinimo", 60));
      l5.appendChild(this._campo("Fator de distribuição n = A^-0,10", "distribuicao", 0, "IPR-715, p. 127: OPCIONAL, desligado por padrão — os exemplos do manual (p. 126-127) não o aplicam", [["nao", "Não aplicar (padrão)"], ["sim", "Aplicar n = A^-0,10 (IPR-715 p. 127, A > 1 km²)"]]));
      l5.appendChild(this._campo("K do DNOS", "Kdnos", 50)); l5.appendChild(this._campo("pr (George Ribeiro)", "pr", 50));
      l5.appendChild(this._campo("Vazão por", "metodo", 0, "", [["auto", "Automático (racional)"], ["racional", "Racional"], ["hut", "Hidrograma unitário triangular"]])); l5.appendChild(this._campo("C", "C", 50)); l5.appendChild(this._campo("CN", "CN", 50));
      l5.appendChild(this._campo("HUT: metodologia", "metodoHut", 0, "IPR-715, 6.6: A = 5 dias de chuva antecedente (pede a tabela P x D até 16 dias); B = convencional (pede só a IDF)", [["B", "B — convencional (IDF)"], ["A", "A — 5 dias antecedentes (tabela P x D)"]])); l5.appendChild(this._campo("DU (min)", "duMin", 50, "Duração unitária; vazio = múltiplo de 5 min perto de tc/7")); l5.appendChild(this._campo("Chuva total (min)", "duracaoMin", 60, "Tmax do HUT metodologia B; vazio = o maior entre 120 min e 3 tc")); l5.appendChild(this._campo("PM (mm/h)", "pmMmH", 50, "Perda mínima por infiltração; vazio = 0 (conservador)"));
      l5.appendChild(this._campo("Tabela P x D (min:mm; ...)", "tabela", 260, "Posto pluviográfico, ex.: 5:17; 15:37; 30:58; 60:86. Substitui a IDF quando preenchida"));
      l5.appendChild(this._campo("Limite do racional (km²)", "limiteRacionalKm2", 60, "O IPR-715 não fixa um limite de área: o projetista pode informar o seu")); l5.appendChild(this._campo("Vazão informada (m³/s)", "QManual", 70, "Substitui o cálculo da bacia")); corpo.appendChild(l5);
      /* resultado */
      var pv = this.previa(); corpo.appendChild(E("h4", { style: "margin:10px 0 2px", texto: "4. Resultado" }));
      var r = E("div", { "data-bue-resultado": "1", style: "padding:8px;background:#f3f6fa;border-radius:4px;line-height:1.55" }); corpo.appendChild(r);
      if (!pv) r.appendChild(E("div", { texto: "Preencha cruzamento, direção, comprimento, cotas e a seção para ver o resultado." }));
      else {
        var hi = pv.hidrologia || {}, av = pv.avaliacao || {};
        r.appendChild(E("div", { texto: hi.ok ? "Vazão de projeto: " + fm(hi.Q, 3) + " m³/s (" + txt(hi.escolha || hi.metodo) + (hi.tc && hi.tc.tcMin ? "; tc " + fm(hi.tc.tcMin, 1) + " min" : "") + ")" : "Vazão de projeto: pendente" }));
        if (av.ok) {
          r.appendChild(E("div", { texto: "Controle de " + av.controle + ": HW = " + fm(av.HW, 2) + " m (HW/D " + fm(av.HWD, 2) + ") · velocidade de saída " + fm(av.V, 2) + " m/s" + (av.dissipador ? " — DISSIPADOR necessário" + (av.deb ? " (" + av.deb + ")" : "") : "") }));
          av.verificacoes.forEach(function (v) { r.appendChild(E("div", { style: "color:" + (v.ok === true ? "#047857" : (v.ok === false ? "#b00020" : "#92400e")), texto: (v.ok === true ? "✔ " : (v.ok === false ? "✘ " : "• pendente: ")) + v.texto })); });
        }
        var q = pv.quantitativos; if (q) r.appendChild(E("div", { style: "margin-top:4px", texto: "Quantitativos: tubo " + fm(q.tubo_m, 2) + " m · concreto das bocas " + fm(q.concretoBocas, 3) + " m³ · berço " + fm(q.berco, 3) + " m³ · escavação " + fm(q.escavacao, 2) + " m³ · reaterro " + fm(q.reaterro, 2) + " m³" }));
        arr(pv.pendencias).forEach(function (m) { r.appendChild(E("div", { style: "color:#b00020", texto: "pendente: " + m.replace(/^pendente:\s*/, "") })); });
        arr(pv.avisos).forEach(function (m) { r.appendChild(E("div", { style: "color:#92400e", texto: "• " + m })); });
      }
      if (this._alt) {
        var tb = E("table", { "data-bue-alt": "1", style: "border-collapse:collapse;width:100%;margin-top:6px" }); tb.appendChild(E("tr", null, ["Seção", "HW (m)", "HW/D", "Controle", "V saída (m/s)", "Situação", ""].map(function (h) { return E("th", { style: "text-align:left;border-bottom:1px solid #d1d5db;padding:2px 4px", texto: h }); })));
        this._alt.lista.slice(0, 40).forEach(function (a) { tb.appendChild(E("tr", { style: a === self._alt.sugestao ? "background:#ecfdf5" : "" }, [a.rotulo, fm(a.HW, 2), fm(a.HWD, 2), a.controle, fm(a.V, 2), a.aprovado ? "atende" : "não atende", ""].map(function (c, i) { var td = E("td", { style: "padding:2px 4px;border-bottom:1px solid #eef0f3", texto: c }); if (i === 6) td.appendChild(E("button", { type: "button", style: "padding:0 6px;cursor:pointer", texto: "usar", onclick: function () { f.tipo = a.tipo; if (a.forma === "celular") { f.B = String(a.B); f.H = String(a.D); } else f.dn = String(a.D); self._alt = null; self.render(); } })); return td; }))); });
        corpo.appendChild(tb); corpo.appendChild(E("div", { style: "color:#6b7280", texto: this._alt.sugestao ? "Sugestão (menor seção que atende): " + this._alt.sugestao.rotulo : "Nenhuma seção com projeto-tipo atende: aumente o HW admissível, use mais linhas ou projete a obra especial." }));
      }
      var barra = E("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
      [["Alternativas", function () { self.alternativas(); }, "data-bue-alternativas"], [this._id ? "Atualizar bueiro" : "Criar bueiro", function () { self.salvar(); }, "data-bue-salvar"], ["Memorial", function () { self.memorial(); }, "data-bue-memorial"], ["Pranchas (PDF)", function () { self.pranchas(); }, "data-bue-pranchas"]].forEach(function (b) { barra.appendChild(E("button", { type: "button", style: "padding:4px 10px;cursor:pointer", texto: b[0], onclick: b[1] })); barra.lastChild.setAttribute(b[2], "1"); });
      if (this._id) barra.appendChild(E("button", { type: "button", "data-bue-apagar": "1", style: "padding:4px 10px;cursor:pointer;background:#7f1d1d;color:#fff;border:0;border-radius:4px", texto: "Apagar", onclick: function () { if (!global.confirm || global.confirm("Apagar o bueiro?")) self.apagar(self._id); } }));
      barra.appendChild(E("button", { type: "button", "data-fechar": "1", style: "padding:4px 10px;cursor:pointer", texto: "Fechar", onclick: function () { self.fechar(); } })); corpo.appendChild(barra);
      this._msg.forEach(function (m) { corpo.appendChild(E("div", { style: "color:#374151;margin-top:4px", texto: m })); });
      p.scrollTop = rolagem;
    },
    /* o perfil do terreno sob o eixo, clicável: o clique escolhe a estaca do cruzamento */
    _perfilClicavel: function (corpo, d) {
      var self = this, pts = d.perfil && d.perfil.ok ? d.perfil.pontos.filter(function (q) { return q.y != null; }) : []; if (pts.length < 2) return;
      var W = 640, H = 120, ml = 40, mr = 8, mt = 8, mb = 16, s0 = d.A.def.estacaInicial, s1 = d.A.sFim, ymin = Infinity, ymax = -Infinity;
      pts.forEach(function (q) { ymin = Math.min(ymin, q.y); ymax = Math.max(ymax, q.y); }); var pad = Math.max(0.5, (ymax - ymin) * 0.1); ymin -= pad; ymax += pad;
      function XS(s) { return ml + (s - s0) / Math.max(s1 - s0, 1e-6) * (W - ml - mr); } function YS(y) { return mt + (ymax - y) / (ymax - ymin) * (H - mt - mb); }
      var NS = "http://www.w3.org/2000/svg", doc = corpo.ownerDocument, svg = doc.createElementNS(NS, "svg"); svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("data-bue-perfil", "1"); svg.style.cssText = "background:#fafafa;border:1px solid #e5e7eb;cursor:crosshair;max-width:100%";
      function n(tag, at) { var e = doc.createElementNS(NS, tag), k; for (k in at) e.setAttribute(k, at[k]); svg.appendChild(e); return e; }
      n("polyline", { points: pts.map(function (q) { return XS(q.s).toFixed(1) + "," + YS(q.y).toFixed(1); }).join(" "), fill: "none", stroke: "#8b6b3d", "stroke-width": 1.4 });
      this.cruzamentosTalvegue(d).forEach(function (s) { n("line", { x1: XS(s), x2: XS(s), y1: mt, y2: H - mb, stroke: "#2563eb", "stroke-dasharray": "3 2" }); });
      var sc = num(this._estaca, NaN); if (fin(sc)) n("line", { x1: XS(sc), x2: XS(sc), y1: mt, y2: H - mb, stroke: "#dc2626", "stroke-width": 2 });
      var t = n("text", { x: ml, y: H - 3, "font-size": 9, fill: "#4b5563" }); t.textContent = "Clique no perfil para escolher a estaca (azul tracejado = cruza talvegue)";
      svg.addEventListener("click", function (ev) { var r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) * W / r.width, s = s0 + (x - ml) / (W - ml - mr) * (s1 - s0); self._estaca = String(Math.round(Math.min(s1, Math.max(s0, s)) * 10) / 10).replace(".", ","); self.render(); });
      corpo.appendChild(svg);
    }
  };

  global.InfBueiroUI = InfBueiroUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfBueiroUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
