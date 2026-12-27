/* alvfundacaoui.js — a aba "Fundação" da janela Alvenaria estrutural (27/12/2026, pedido do Rogério: sapata corrida, radier ou baldrame sobre estacas).
 * Só fiação: solo em js/solosprontos.js, sondagem em js/sondagem.js, conta em js/alvfundacao.js, desenho em js/alvfundacaodes.js.
 *   AlvFundacaoUI.montar(z, { E, r, f, gravar(f), desenhar(ops, texto), y0, nivel })   f = os campos guardados na obra
 *   AlvFundacaoUI.resultado(E, r, f)  → o resultado com os campos guardados (caderno e memorial), ou null se a fundação não foi escolhida */
(function (global) {
  "use strict";
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function ler(s) { var t = String(s == null ? "" : s).trim().replace(/\s/g, ""); if (!t) return null; if (t.indexOf(",") >= 0) t = t.replace(/\./g, "").replace(",", "."); var n = Number(t); return isFinite(n) ? n : NaN; }
  /* campo: padrão (null = vazio, o programa decide ou pede), mínimo, máximo, rótulo */
  var NUM = { sigAdm: [null, 20, 1000, "Tensão admissível (kPa)"], prof: [0, 0, 3, "Topo abaixo do pé da parede (m)"], fck: [25, 20, 50, "fck do concreto (MPa)"], cob: [4, 2.5, 7, "Cobrimento (cm)"], larguraMin: [0.4, 0.3, 3, "Largura mínima (m)"], hBase: [null, 0.1, 2, "Altura, se quiser fixar (m)"], borda: [0.3, 0, 2, "Borda além da parede (m)"], cargaPiso: [2.5, 0, 20, "Carga do piso térreo (kN/m²)"],
    estPasso: [null, 5, 30, "Passo do estribo, se quiser fixar (cm)"], estD: [0.25, 0.15, 1.2, "Diâmetro da estaca (m)"], estL: [null, 1, 40, "Comprimento da estaca (m)"], estCarga: [null, 10, 5000, "Carga admissível da estaca (kN)"], vaoMax: [3, 1.2, 8, "Distância máxima entre blocos (m)"], vigaB: [null, 0.12, 1, "Largura da viga, se quiser fixar (m)"], vigaH: [null, 0.2, 2, "Altura da viga, se quiser fixar (m)"], soloProf: [1, 0.3, 20, "Cota de apoio no furo (m)"] };
  var TIPOS = [["corrida", "Sapata corrida", "Faixa de concreto sob cada parede. Solo firme perto da superfície."], ["radier", "Radier", "Uma laje só, apoiada no chão. Casa pequena ou solo mais fraco e uniforme."], ["baldrame", "Baldrame com blocos e estacas", "Viga sob a parede, blocos e estacas. Solo ruim em cima e firme embaixo."]];

  function furos() { var l = []; try { arr(global.Gestao && Gestao._sdRegs ? Gestao._sdRegs() : []).forEach(function (r) { arr(r.furos).forEach(function (f) { l.push({ id: r.id + "|" + f.id, nome: (r.nome || "Sondagem") + ", " + (f.nome || f.id), furo: f }); }); }); } catch (e) {} return l; }
  function furoDe(f) { var l = furos(); return l.filter(function (q) { return q.id === f.furo; })[0] || l[0] || null; }
  function valores(f) { var o = {}, er = [], k; f = f || {}; for (k in NUM) { var n = f[k] === undefined ? NUM[k][0] : (typeof f[k] === "number" ? f[k] : ler(f[k])); if (n == null) { o[k] = NUM[k][0]; continue; } if (!isFinite(n) || n < NUM[k][1] || n > NUM[k][2]) { er.push(NUM[k][3] + ": use de " + String(NUM[k][1]).replace(".", ",") + " a " + String(NUM[k][2]).replace(".", ",") + "."); o[k] = NUM[k][0]; } else o[k] = n; } return { v: o, erros: er }; }

  /* o solo escolhido: pelo nome, pelo furo de sondagem ou o valor digitado. B = largura apoiada (o bulbo do SPT depende dela) */
  function solo(f, v, B) {
    var S = global.SolosProntos, s, q; if (!S) return { ok: false, motivo: "A tabela de solos não carregou." };
    if (f.solo === "valor") return v.sigAdm > 0 ? { ok: true, sigAdm: v.sigAdm, kv: S.kvDe(v.sigAdm), avisos: [], origem: "valor informado pelo projetista", nome: "Valor informado" } : { ok: false, motivo: "Informe a tensão admissível do solo." };
    if (f.solo === "spt") { q = furoDe(f); if (!q) return { ok: false, motivo: "Esta obra não tem sondagem. Importe a sondagem em Terreno ou escolha o solo pelo nome." }; s = S.doSPT(q.furo, v.soloProf, B); if (s.ok) s.origem = "sondagem, " + q.nome + ", N " + br(s.N, 0); }
    else { if (!f.soloTipo || !f.soloEstado) return { ok: false, motivo: "Escolha o solo e o estado dele." }; s = S.porNome(f.soloTipo, f.soloEstado); if (s.ok) s.origem = "pelo nome, " + s.nome.toLowerCase() + " " + s.estado; }
    if (s.ok && !(s.sigAdm > 0)) return { ok: false, motivo: s.nome + (s.estado ? " " + s.estado : "") + " não aceita fundação rasa sem ensaio. Use baldrame com blocos e estacas, ou informe a tensão de um ensaio.", avisos: s.avisos };
    return s;
  }
  /* carga da estaca pelo SPT: escavada com os maiores divisores publicados do método Aoki-Velloso (F1 = 3,5; F2 = 7,0) e ponta não maior que o atrito, NBR 6122 8.2.1.2;
     pré-moldada pelo menor entre Aoki-Velloso e Décourt-Quaresma, dividido por 2. O concreto da escavada limita em 0,85·fck/(1,4·3,1), C25 (NBR 6122, Tabela 4). */
  function estacaSPT(furo, d, L, tipo) {
    var S = global.Sondagem, c, q, lim = null; if (!S || !furo) return null; if (tipo === "cravada") { c = S.capacidade(furo, L, { dFuste: d, dPonta: d }, { F1: 1.75, F2: 3.5, FS: 2 }); q = c.Qadm; }
    else { c = S.capacidade(furo, L, { dFuste: d, dPonta: d, ignorarTopo: 1 }, { F1: 3.5, F2: 7, FS: 2 }); lim = 0.85 * 25000 / (1.4 * 3.1) * Math.PI * d * d / 4; q = Math.min((c.aoki.Ql + Math.min(c.aoki.Qp, c.aoki.Ql)) / 2, lim); }
    return { carga: Math.floor(q), max: lim, critico: c.criticoPonta, ponta: c.camadaPonta };
  }
  function estaca(f, v) {
    if (f.estDe !== "spt") return v.estCarga > 0 ? { ok: true, carga: v.estCarga, L: v.estL, origem: "informada pelo projetista", avisos: [] } : { ok: false, motivo: "Informe a carga admissível da estaca ou calcule pela sondagem." };
    var q = furoDe(f); if (!q) return { ok: false, motivo: "Esta obra não tem sondagem. Importe a sondagem em Terreno ou informe a carga da estaca." }; if (!(v.estL > 0)) return { ok: false, motivo: "Informe o comprimento da estaca." };
    if (v.estL > (Number(q.furo.fim) || 0) - 0.5) return { ok: false, motivo: "O furo vai até " + br(q.furo.fim || 0, 1) + " m: a estaca precisa parar pelo menos 50 cm antes." };
    var e = estacaSPT(q.furo, v.estD, v.estL, f.estTipo); if (!e || !(e.carga >= 10)) return { ok: false, motivo: "Com esse comprimento a sondagem não dá carga para a estaca. Aumente o comprimento." };
    return { ok: true, carga: e.carga, max: e.max, L: v.estL, origem: "sondagem, " + q.nome + ", estaca " + (f.estTipo === "cravada" ? "pré-moldada cravada" : "escavada"), avisos: (e.critico ? ["A ponta da estaca para em solo orgânico: mude o comprimento."] : []).concat(["Carga da estaca por método semiempírico: conferir com prova de carga ou com o executor, NBR 6122."]) };
  }
  function calcular(E, r, f) {
    var A = global.AlvFundacao, val = valores(f), v = val.v, op, R, s, i, B; if (!f || !f.tipo || !A) return null; if (val.erros.length) return { ok: false, erros: val.erros, avisos: [], pecas: [], tipo: f.tipo };
    var D = A.doCalculo(E, r); op = { tipo: f.tipo, fck: v.fck, cob: v.cob, prof: v.prof, hBase: v.hBase, larguraMin: v.larguraMin, borda: v.borda, cargaPiso: v.cargaPiso, vaoMax: v.vaoMax, vigaB: v.vigaB, vigaH: v.vigaH };
    function falha(m, av) { return { ok: false, falta: true, tipo: f.tipo, erros: [m], avisos: av || [], pecas: [] }; }
    if (f.tipo === "baldrame") { s = estaca(f, v); if (!s.ok) return falha(s.motivo); op.estaca = { d: v.estD, tipo: f.estDe === "spt" && f.estTipo !== "cravada" ? "escavada" : f.estTipo || "escavada", carga: s.carga, L: s.L, cargaMax: s.max || null, gaiola: f.estGaiola || "espiral", armar: f.estArmar || "arranque", passo: v.estPasso || null }; R = A.calcular(D, op); R.origemEstaca = s.origem; }
    else {
      /* o solo pelo SPT muda com a largura da base, e a largura muda com o solo: repete até a largura parar */
      B = 0.6; if (f.tipo === "radier") { var g = { x: [], z: [] }; D.paredes.forEach(function (w) { g.x.push(w.o[0], w.o[0] + w.dir[0] * w.L); g.z.push(w.o[1], w.o[1] + w.dir[1] * w.L); }); B = Math.min(Math.max.apply(null, g.x) - Math.min.apply(null, g.x), Math.max.apply(null, g.z) - Math.min.apply(null, g.z)); }
      for (i = 0; i < (f.solo === "spt" && f.tipo === "corrida" ? 6 : 1); i++) { s = solo(f, v, B); if (!s.ok) return falha(s.motivo, s.avisos); op.sigAdm = s.sigAdm; op.kv = s.kv; R = A.calcular(D, op); if (f.tipo === "corrida") { var B2 = Math.max.apply(null, R.pecas.map(function (p) { return p.A; }).concat([B])); if (B2 <= B + 1e-6) break; B = B2; } }
      R.origemSolo = s.origem; R.solo = s;
    }
    R.avisos = arr(s.avisos).concat(R.avisos); return R;
  }

  var U = {
    NUM: NUM, valores: valores, solo: solo, estacaSPT: estacaSPT, estaca: estaca, calcular: calcular,
    resultado: function (E, r, f) { var R = null; try { R = calcular(E, r, f); } catch (e) { R = null; } return R && R.quant && !R.falta ? R : null; },
    montar: function (z, o) {
      var self = this, f = o.f || {}, S = global.SolosProntos, v = valores(f).v; this._o = o; this._z = z;
      function n(k, ph) { return '<label class="fu-c"><span>' + esc(NUM[k][3]) + '</span><input class="inp" inputmode="decimal" data-fund="' + k + '" value="' + esc(f[k] != null ? String(f[k]).replace(".", ",") : (NUM[k][0] == null ? "" : String(NUM[k][0]).replace(".", ","))) + '" placeholder="' + esc(ph || "") + '"></label>'; }
      function s(k, rot, l, pad) { var at = f[k] == null ? pad : f[k]; return '<label class="fu-c"><span>' + esc(rot) + '</span><select class="inp" data-fund="' + k + '">' + l.map(function (q) { return '<option value="' + esc(q[0]) + '"' + (String(q[0]) === String(at) ? " selected" : "") + ">" + esc(q[1]) + "</option>"; }).join("") + "</select></label>"; }
      var fs = furos(), h = '<div class="fu-t" role="radiogroup" aria-label="Tipo de fundação">' + TIPOS.map(function (t) { return '<button type="button" role="radio" aria-checked="' + (f.tipo === t[0]) + '" data-fund-tipo="' + t[0] + '">' + icone(t[0]) + "<b>" + esc(t[1]) + "</b><span>" + esc(t[2]) + "</span></button>"; }).join("") + "</div>";
      if (f.tipo) {
        h += '<div class="fu-f">';
        if (f.tipo !== "baldrame") {
          h += s("solo", "Solo", [["nome", "Escolher pelo nome"], ["spt", "Usar a sondagem (SPT)"], ["valor", "Digitar a tensão"]], "nome");
          if ((f.solo || "nome") === "nome") { h += s("soloTipo", "Tipo de solo", [["", "Escolha"]].concat(S ? S.tipos().map(function (t) { return [t.id, t.nome]; }) : []), ""); h += s("soloEstado", "Estado", [["", "Escolha"]].concat(S && f.soloTipo ? S.estados(f.soloTipo).map(function (t) { return [t.id, t.nome]; }) : []), ""); }
          if (f.solo === "spt") h += (fs.length ? s("furo", "Furo", fs.map(function (q) { return [q.id, q.nome]; }), fs[0].id) : "") + n("soloProf");
          if (f.solo === "valor") h += n("sigAdm");
          h += f.tipo === "corrida" ? n("prof") + n("larguraMin") + n("hBase", "o programa escolhe") : n("borda") + n("cargaPiso") + n("hBase", "o programa escolhe");
        } else {
          h += s("estDe", "Carga da estaca", [["valor", "Digitar"], ["spt", "Calcular pela sondagem (SPT)"]], "valor");
          if (f.estDe === "spt") h += (fs.length ? s("furo", "Furo", fs.map(function (q) { return [q.id, q.nome]; }), fs[0].id) : "") + s("estTipo", "Estaca", [["escavada", "Escavada (trado)"], ["cravada", "Pré-moldada cravada"]], "escavada"); else h += n("estCarga") + s("estTipo", "Estaca", [["escavada", "Escavada (trado) ou Strauss"], ["helice", "Hélice contínua"], ["cravada", "Pré-moldada cravada"]], "escavada");
          if (f.estTipo !== "cravada" && global.EstacaGaiola) h += s("estGaiola", "Gaiola da estaca", global.EstacaGaiola.TIPOS, "espiral") + s("estArmar", "Ferro da estaca", [["arranque", "Só o necessário"], ["inteira", "Até a ponta"]], "arranque") + (f.estGaiola === "soltas" ? "" : n("estPasso", "automático"));
          h += n("estD") + n("estL") + n("vaoMax") + n("prof") + n("vigaB", "o programa escolhe") + n("vigaH", "o programa escolhe");
        }
        h += n("fck") + n("cob") + "</div>" + '<div data-fund-res="1"></div>';
      } else h += '<p class="muted">Escolha o tipo para calcular com a carga que cada parede leva até o chão.</p>';
      z.innerHTML = '<div class="fu">' + h + "</div>";
      [].forEach.call(z.querySelectorAll("[data-fund-tipo]"), function (b) { b.addEventListener("click", function () { f.tipo = b.getAttribute("data-fund-tipo"); o.gravar(f); self.montar(z, o); var q = z.querySelector('[aria-checked="true"]'); if (q) q.focus({ preventScroll: true }); }); });
      [].forEach.call(z.querySelectorAll("[data-fund]"), function (e) { e.addEventListener("change", function () { var k = e.getAttribute("data-fund"); f[k] = e.value; if (k === "soloTipo") f.soloEstado = ""; o.gravar(f); if (e.tagName === "SELECT") { self.montar(z, o); var q = z.querySelector('[data-fund="' + k + '"]'); if (q) q.focus({ preventScroll: true }); } else self.pintar(); }); });
      if (f.tipo) this.pintar(); return true;
    },
    pintar: function () {
      var o = this._o, z = this._z && this._z.querySelector("[data-fund-res]"), self = this, X = global.AlvFundacaoDes, f = o.f, R; if (!z) return;
      try { R = this._R = calcular(o.E, o.r, f); } catch (e) { R = this._R = { ok: false, erros: ["O cálculo da fundação parou: " + (e && e.message) + "."], avisos: [], pecas: [] }; }
      var h = "", q = R.quant, lim = R.op ? R.op.sigAdm : 0; if (R.solo && R.solo.sigAdm) h += '<p class="muted" data-fund-solo="1">Solo: tensão admissível ' + br(R.solo.sigAdm, 0) + " kPa, " + esc(R.origemSolo) + ".</p>"; if (R.origemEstaca) h += '<p class="muted">Estaca Ø ' + br(R.op.estaca.d * 100, 0) + " cm: carga admissível " + br(R.op.estaca.carga, 0) + " kN, " + esc(R.origemEstaca) + "." + (R.estaca && R.estaca.ferro && R.estaca.ferro.ok ? " Ferro da estaca: " + esc(R.estaca.ferro.texto) + "." : "") + "</p>";
      h += '<div class="st' + (R.ok ? "" : R.falta ? " av" : " ruim") + '" data-fund-sit="1">' + (R.ok ? "<b>" + esc(resumo(R)) + "</b>" : "<b>" + (R.falta ? "Falta um dado" : "A fundação não passa") + '</b><ul data-fund-erros="1">' + R.erros.slice(0, 8).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>") + "</div>";
      if (q && X) {
        var ms = X.modos(R), md = ms.some(function (m) { return m.id === self._modo; }) ? this._modo : ms[0].id, m = X.planta(R, { modo: md, sel: this._sel });
        h += '<div class="rs"><button type="button" class="btn sm primary" data-fund-bt="desenhar"' + (R.ok ? "" : " disabled") + '>Desenhar no projeto</button><span class="muted">Sai também no memorial e no caderno de montagem.</span></div>' +
          '<div class="fu-g"><div><div class="mp-t"><b>' + esc(m.titulo) + "</b>" + '<label class="mp-s"><span>Mostrar</span><select class="inp" data-fund-modo="1">' + ms.map(function (k) { return '<option value="' + k.id + '"' + (k.id === md ? " selected" : "") + ">" + esc(k.nome) + "</option>"; }).join("") + "</select></label></div>" + '<div class="fu-p">' + m.svg + '</div><div class="fu-e"><span>' + br(m.min, m.casas) + '</span><i style="background:' + degrade(m) + '"></i><span>' + br(m.max, m.casas) + " " + esc(m.un) + (m.limite ? ", o limite" : "") + "</span></div></div>";
        var ip = Math.max(0, R.pecas.map(function (p) { return p.id; }).indexOf(this._sel)), c = X.dadosCorte(R, ip); h += '<div><div class="mp-t"><b>' + esc(c.titulo) + '</b></div><div class="fu-p">' + X.corte(R, ip) + "</div><ul class=\"mp-n\">" + c.linhas.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div></div>";
        h += tabela(R, lim);
        h += '<p class="muted" data-fund-quant="1">Concreto ' + br(q.concreto, 1) + " m³, lastro " + br(q.lastro, 1) + " m³, fôrma " + br(q.forma, 0) + " m², aço " + br(q.aco, 0) + " kg" + (q.estacas ? ", " + q.estacas + " estacas" : "") + ".</p>";
      }
      if (arr(R.avisos).length) h += '<h4>Conferir</h4><div class="st av"><ul data-fund-avisos="1">' + R.avisos.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
      h += '<p class="muted">Não faz: recalque por camadas nem recalque diferencial. O solo do fundo da vala é conferido na obra pelo engenheiro.</p>'; z.innerHTML = h;
      var sm = z.querySelector("[data-fund-modo]"); if (sm) sm.addEventListener("change", function () { self._modo = sm.value; self.pintar(); });
      [].forEach.call(z.querySelectorAll("[data-fund-peca]"), function (e) { e.addEventListener("click", function () { self._sel = e.getAttribute("data-fund-peca"); self.pintar(); }); });
      var bd = z.querySelector('[data-fund-bt="desenhar"]'); if (bd) bd.addEventListener("click", function () { o.desenhar(self._R); });
    },
    CSS: ".fu-t{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin:4px 0 14px}.fu-t button{display:grid;grid-template-columns:54px 1fr;column-gap:10px;text-align:left;font:inherit;color:inherit;background:none;border:1px solid var(--borda,#ccd);border-radius:8px;padding:10px;cursor:pointer}.fu-t button svg{grid-row:1/3;width:54px;height:54px}.fu-t button span{font-size:12px;opacity:.78;line-height:1.35}.fu-t button:hover{border-color:currentColor}.fu-t button[aria-checked=true]{border-color:var(--verde,#1f7a3a);box-shadow:inset 0 0 0 1px var(--verde,#1f7a3a)}.fu-f{display:grid;grid-template-columns:repeat(auto-fill,minmax(178px,1fr));gap:8px 14px;align-items:end;margin-bottom:12px}.fu-c{display:grid;gap:3px;font-size:12.5px}.fu-c .inp{width:100%;min-width:0}.fu-g{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:16px;margin-bottom:10px}@media(max-width:1100px){.fu-g{grid-template-columns:1fr}}.fu-p{border:1px solid var(--borda,#ccd);border-radius:8px;overflow:hidden;background:#fff}.fu-p svg{display:block}.fu-p [data-fund-peca]{cursor:pointer}.fu-e{display:flex;gap:8px;align-items:center;font-size:12px;margin-top:6px;font-variant-numeric:tabular-nums}.fu-e i{flex:1;height:10px;border-radius:3px}"
  };
  function degrade(m) { var M = global.AlvMapa, l = [], i; if (!M) return "none"; for (i = 0; i <= 10; i++) l.push(M.cor(m.min + (m.max - m.min) * i / 10, m.mapa)); return "linear-gradient(90deg," + l.join(",") + ")"; }
  function resumo(R) {
    if (R.tipo === "corrida") { var a = R.pecas.map(function (p) { return p.A; }), h = R.pecas.map(function (p) { return p.h; }); return "Passa: sapatas de " + faixa(a) + " cm de largura e " + faixa(h) + " cm de altura."; }
    if (R.tipo === "radier") return "Passa: radier de " + br(R.h * 100, 0) + " cm, com até " + br(R.pressao, 0) + " kPa no solo e " + br(R.wmax * 1000, 1) + " mm de afundamento.";
    return "Passa: " + R.blocos.length + " blocos, " + R.nEstacas + " estacas, vigas de " + faixa(R.pecas.map(function (p) { return p.b; })) + " x " + faixa(R.pecas.map(function (p) { return p.h; })) + " cm.";
  }
  function faixa(l) { var a = Math.min.apply(null, l) * 100, b = Math.max.apply(null, l) * 100; return b - a < 0.05 ? br(a, 0) : br(a, 0) + " a " + br(b, 0); }
  function tb(cab, ls) { return '<div class="rol"><table class="tbl" data-fund-tab="1"><thead><tr>' + cab.map(function (c, i) { return "<th" + (i && !c.t ? ' class="n"' : "") + ">" + esc(c.t || c) + "</th>"; }).join("") + "</tr></thead><tbody>" + ls.map(function (l) { return "<tr>" + l.map(function (c, i) { return "<td" + (i && !cab[i].t ? ' class="n"' : "") + ">" + esc(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>"; }
  function tabela(R) {
    if (R.tipo === "corrida") return tb(["Parede", "Largura (cm)", "Altura (cm)", "Carga (kN/m)", "Solo (kPa)", "Com vento (kPa)", { t: "Ferro atravessado" }, { t: "Corrido embaixo" }, { t: "Corrido em cima" }], R.pecas.map(function (p) { return [p.nome, br(p.A * 100, 0), br(p.h * 100, 0), br(p.N, 1), br(p.tensao, 0), p.tensaoVento == null ? "-" : br(p.tensaoVento, 0), p.principal.texto || "não cabe", p.longo.inf ? p.longo.inf.texto : "-", p.longo.sup ? p.longo.sup.texto : "-"]; }));
    if (R.tipo === "radier") return tb([{ t: "Camada" }, "Momento (kN·m/m)", "Aço calculado (cm²/m)", "Aço mínimo (cm²/m)", { t: "Ferro" }], ["ix", "iz", "sx", "sz"].filter(function (k) { return R.ferro[k]; }).map(function (k) { var f = R.ferro[k]; return [f.nome, br(f.M, 1), br(f.AsCalc, 2), br(f.AsMin, 2), f.texto || "não cabe"]; }));
    return tb(["Viga", "Seção (cm)", "Vão maior (m)", "M embaixo (kN·m)", "M em cima (kN·m)", { t: "Embaixo" }, { t: "Em cima" }, { t: "Estribo" }], R.pecas.map(function (p) { return [p.nome, br(p.b * 100, 0) + " x " + br(p.h * 100, 0), br(p.vao, 2), br(p.Mi, 1), br(p.Ms, 1), p.inf ? p.inf.texto : "não cabe", p.sup ? p.sup.texto : "não cabe", p.estribo ? p.estribo.texto : "não passa"]; })) +
      tb(["Bloco", { t: "Paredes" }, "Carga (kN)", "Estacas", "Por estaca (kN)", { t: "Medidas (cm)" }, { t: "Ferro" }], R.blocos.map(function (b) { return [b.nome, b.paredes.join(", "), br(b.R, 0), b.estacas, br(b.porEstaca, 0), br(b.A * 100, 0) + " x " + br(b.B * 100, 0) + " x " + br(b.h * 100, 0), b.ferro || "-"]; }));
  }
  function icone(t) {
    var a = '<svg viewBox="0 0 54 54" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">', p = '<path d="M22 4h10v22H22z" fill="#9db7dd" fill-opacity=".55"/><path d="M22 11h10M22 18h10"/>';
    if (t === "corrida") return a + p + '<path d="M8 26h38v12H8z" fill="#9aa3af" fill-opacity=".6"/><path d="M3 44h48" stroke-dasharray="4 3"/></svg>';
    if (t === "radier") return a + '<path d="M8 6h8v20H8zM38 6h8v20h-8z" fill="#9db7dd" fill-opacity=".55"/><path d="M3 26h48v9H3z" fill="#9aa3af" fill-opacity=".6"/><path d="M3 42h48" stroke-dasharray="4 3"/></svg>';
    return a + p.replace("v22", "v14").replace("M22 18h10", "") + '<path d="M4 18h46v7H4z" fill="#9aa3af" fill-opacity=".6"/><path d="M9 25h13v8H9zM32 25h13v8H32z" fill="#9aa3af" fill-opacity=".6"/><path d="M13 33v17h5V33M36 33v17h5V33"/></svg>';
  }
  global.AlvFundacaoUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
