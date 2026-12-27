/* =====================================================================
 * alvcaderno.js — CADERNO DE MONTAGEM da alvenaria estrutural (motor PURO, ES5, Node-testável; 24/12/2026).
 *   AlvCaderno.montar(estado, vaos, o)  → dados: as paredes de cada pavimento já paginadas (o mesmo assentamento do 3D e do orçamento), com graute e ferragem
 *       o = { modelo: retorno de AlvEstrutural.doModelo, resultado: AlvEstrutural.calcular, familia: a família para a parede sem bloco estrutural }
 *   AlvCaderno.gerar(dados, opcoes)     → { ok, folhas: [{ id, rotulo, numero, titulo, formato, escala, svg }], avisos, quant }
 *   AlvCaderno.html(folhas, titulo)     → documento para imprimir no tamanho real da folha
 *
 * FOLHAS (A1): por pavimento, 1ª FIADA (vale para as ímpares), 2ª FIADA (pares) e ELEVAÇÕES de todas as paredes; depois DETALHES, QUADROS e CARGAS NA BASE.
 * O desenho usa a camada de desenho do js/acopranchas.js (penas, letra, cotas) e o carimbo da RA do js/prancha.js, intocado.
 *
 * DE ONDE VEM CADA REGRA DE EXECUÇÃO (NBR 16868-2 não está na biblioteca da RA; tudo aqui é fonte secundária e a folha diz isso):
 *   [PBH] SUDECAP, Caderno de Encargos, cap. 7, 4ª edição, maio/2025, p. 16 a 24: boca de visita de 7,5 × 10 cm no pé de cada ponto e na fiada do meio; graute até 3,00 m
 *         com adensamento e 1,60 m sem; camadas de 40 cm; haste de 10 a 15 mm, nunca a armadura; eletroduto vertical nos furos e horizontal na laje; caixinha chumbada no bloco
 *         cortado na bancada; encunhamento com folga de até 2,5 cm e argamassa com expansor; junta de controle de 10 a 15 mm.
 *   [RAZ] RAZENTE, J. A. (EESC-USP, 2004), p. 31 e 49 a 57: graute no mínimo 24 h depois do assentamento; apoio deslizante da laje de cobertura; shaft, enchimento e parede
 *         hidráulica não estrutural; nenhum tubo de água embutido em parede estrutural.
 *   [PUC] PUC-Goiás, Alvenaria estrutural 04, p. 8: batente de 3,5 cm; batente de madeira com espuma de poliuretano ou parafuso; batente de metal com parafuso e bucha.
 * Teste: node tools/test-alvcaderno.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function AP() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function AR() { return dep("AlvArmacao", "./alvarmacao.js"); }
  function U() { return dep("AlvUnidades", "./alvunidades.js"); }
  function DL() { return dep("AlvDetLaje", "./alvdetlaje.js"); }
  function TD() { return dep("AlvTelaDet", "./alvteladet.js"); }
  function FD() { return dep("AlvFundacaoDes", "./alvfundacaodes.js"); }
  function PL() { return dep("AlvPlanta", "./alvplanta.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function n3(v) { return String(Math.round(v * 1000) / 1000); }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function cm(m) { var v = Math.round(m * 1000) / 10; return String(v).replace(".", ","); }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var d = new Date(); return dois(d.getDate()) + "/" + dois(d.getMonth() + 1) + "/" + d.getFullYear(); }
  function maxDe(l, f) { var m = 0; l.forEach(function (x) { var v = f(x); if (v > m) m = v; }); return m; }
  var VERM = "#c0392b", LAR = "#e07b00", ESCALAS = [20, 25, 30, 40, 50, 75, 100, 125, 150, 200, 250];
  var CONSTR = "2Ø8";   /* cinta e contraverga: ferro construtivo. 1,0 cm² cobre o mínimo de 0,15% de b × h da canaleta (0,40 cm² em 14 × 19; 0,54 em 19 × 19) */

  /* ================================================================ DADOS */
  function frame(c) { return { cx: num(c.cx, 0), cz: num(c.cz, 0), co: Math.cos(num(c.rotY, 0)), si: Math.sin(num(c.rotY, 0)), L: num(c.comprimento, 0), H: num(c.altura, 0), t: num(c.espessura, 0), y0: num(c.cy, 0) - num(c.altura, 0) / 2 }; }
  function mundo(f, u, w) { return [f.cx + u * f.co + w * f.si, f.cz - u * f.si + w * f.co]; }
  /* a força do ferro de um furo. No bloco cerâmico a barra grossa rende menos: acima de 10 mm vale 0,75 e de 16 em diante 0,5: o mesmo fator de barrasPara em js/alvestrutural.js */
  function forcaFerro(q, cer) { var fi = num(q && q.fi, 0); return num(q && q.n, 0) * fi * fi * (cer ? (fi >= 16 ? 0.5 : (fi > 10 ? 0.75 : 1)) : 1); }
  /* o ferro que o furo já tem: o do cálculo, ou o escolhido em Graute e armadura da parede dele */
  function ferroDoPonto(ws, pt) { if (pt.semFerro) return null; if (pt.n) return { n: pt.n, fi: pt.fi, rotulo: pt.rotulo }; if (pt.tipo === "cálculo") return null; var w = arr(ws).filter(function (k) { return k.id === pt.parede; })[0], c = w && w.g && w.g.cfg; return c ? { n: num(c.barras, 1), fi: num(c.bitola, 10), rotulo: num(c.barras, 1) + "φ" + String(num(c.bitola, 10)).replace(".", ",") } : null; }
  /* põe no furo o ferro que o cálculo pede (ex). ⚠ 27/12/2026: o do cálculo entrava por cima do escolhido, e um Ø16 virava Ø10. Fica o mais forte; exige guarda o que o cálculo pediu, que é o que desce */
  function porFerro(ws, pt, ex, cer) { var t = ferroDoPonto(ws, pt), f = t && forcaFerro(t, cer) >= forcaFerro(ex, cer) - 1e-6 ? t : ex; if (!pt.exige || forcaFerro(ex, cer) > forcaFerro(pt.exige, cer)) pt.exige = { n: ex.n, fi: ex.fi, rotulo: ex.rotulo }; pt.calculo = true; pt.n = f.n; pt.fi = f.fi; pt.rotulo = f.rotulo; delete pt.semFerro; }
  function noVao(ws, x, z) { return arr(ws).some(function (w) { var dx = x - w.f.cx, dz = z - w.f.cz, s = dx * w.f.co - dz * w.f.si + w.f.L / 2, t = dx * w.f.si + dz * w.f.co; return Math.abs(t) < w.l / 2 && arr(w.entrada.vaos).some(function (v) { return s > v.x0 && s < v.x1; }); }); }
  function montar(st, vaos, o) {
    o = o || {}; var A = dep("AlvAssentamento", "./alvassentamento.js"), A3 = dep("AlvAssentamento3D", "./alvassentamento3d.js"), BG = dep("BimGraute", "./bimgraute.js"), P = PL(), m = o.modelo, out = { ok: false, pavs: [], avisos: [], entrada: m && m.entrada, resultado: o.resultado || null, ceramico: /^ceramico/.test(String((o.resultado && o.resultado.material) || (m && m.entrada && m.entrada.material) || "")) };
    if (!A || !A3 || !BG || !P || !U()) { out.avisos.push("Os motores de assentamento não carregaram."); return out; }
    if (!m || !m.entrada) { out.avisos.push("Nenhuma parede marcada como alvenaria estrutural."); return out; }
    var nomeDe = m.paredes;
    out.pavs = m.entrada.pavimentos.map(function (p, i) {
      var cx = arr(st.caixas).filter(function (c) { return nomeDe[c.id] && nomeDe[c.id].pav === i; }).map(function (c) { var k = {}; Object.keys(c).forEach(function (q) { k[q] = c[q]; }); k.alvFamilia = nomeDe[c.id].familia || o.familia; return k; });
      /* as lajes vão junto: é delas que sai a canaleta J da parede de borda */
      var lajes = arr(st.caixas).filter(function (c) { return c && c.tipo === "laje"; });
      /* a vedação que encosta na estrutural entra na conta dos encontros: ela não amarra por bloco, leva tela (js/alvtela.js) */
      function vert(c) { return [num(c.cy, 0) - num(c.altura, 0) / 2, num(c.cy, 0) + num(c.altura, 0) / 2]; }
      var fx = cx.map(vert), ved = TD() ? arr(st.caixas).filter(function (c) { if (!c || c.tipo !== "parede" || nomeDe[c.id]) return false; var v = vert(c); return fx.some(function (e) { return Math.min(v[1], e[1]) - Math.max(v[0], e[0]) > 0.4; }); }) : [];
      var L0 = A3.paredesDoEstado({ caixas: cx.concat(ved, lajes) }, vaos || {}, true, frame, mundo), L = L0.filter(function (w) { return nomeDe[w.id]; }), nV = 0, G = BG.calcular({ caixas: cx }, vaos || {}).paredes;
      var ws = L.map(function (w) {
        var pag = A.paginar(w.entrada, w.junta ? { junta: w.junta } : null); if (!pag || !pag.ok) { out.avisos.push("Parede " + nomeDe[w.id].nome + ": " + ((pag && pag.motivo) || "não paginou") + "."); return null; }
        pag.avisos.forEach(function (a) { out.avisos.push("Parede " + nomeDe[w.id].nome + ", " + p.nome + ": " + a); });
        return { id: w.id, nome: nomeDe[w.id].nome, c: w.c, f: w.f, familia: w.fam, l: w.l, entrada: w.entrada, pag: pag, f1: P.planta(w.c, pag, { fiada: 1 }), f2: P.planta(w.c, pag, { fiada: 2 }), fr: P.planta(w.c, pag, { fiada: "respaldo" }), g: G[w.id] || null };
      }).filter(Boolean);
      var telas = TD() ? TD().dados(ws, L0.filter(function (w) { return !nomeDe[w.id]; }).map(function (w) { nV++; if (!arr(w.entrada.telas).length) return { id: w.id, nome: "V" + dois(nV), f: w.f, l: w.l, pag: null }; return { id: w.id, nome: "V" + dois(nV), f: w.f, l: w.l, pag: A.paginar(w.entrada, w.junta ? { junta: w.junta } : null) }; })) : [];
      var pts = P.pontosGraute(ws, G), tr = arr(o.resultado && o.resultado.trechos).filter(function (k) { return k.pav === i; });
      /* o ferro do cálculo (tração do vento) manda nas pontas do trecho: vai ao ponto de graute mais perto, e cria o ponto se não houver */
      tr.forEach(function (k) {
        if (!(k.tracao && k.tracao.As > 0 && k.tracao.barras)) return;
        [[k.a, k.b], [k.b, k.a]].forEach(function (q) {
          /* um grupo de barras por furo, furo depois de furo a partir da ponta (js/alvestrutural.js, ferroDaPonta). ⚠ 27/12/2026: iam todas para um furo só */
          var B = k.tracao.barras, dx = q[1].x - q[0].x, dz = q[1].z - q[0].z, d = Math.sqrt(dx * dx + dz * dz) || 1, w0 = arr(o.entrada && o.entrada.paredes).concat(m.entrada.paredes).filter(function (w) { return w.id === k.parede; })[0], mo = num(w0 && w0.modulo, 0.20), usados = [], nf, falta = 0;
          function perto(l, x, z, tol) { var me = null, md = tol; l.forEach(function (pt) { var e = Math.sqrt((pt.x - x) * (pt.x - x) + (pt.z - z) * (pt.z - z)); if (e < md) { md = e; me = pt; } }); return me; }
          for (nf = 0; nf < num(B.furos, 1); nf++) {
            var x = q[0].x + dx / d * (0.1 + nf * mo), z = q[0].z + dz / d * (0.1 + nf * mo), livres = pts.filter(function (pt) { return usados.indexOf(pt) < 0; }), me = perto(livres, x, z, nf ? mo * 0.55 : 0.25), ce, r;
            for (r = 0; !me && r < 3; r++) { ce = P.celulaDe(ws, x + dx / d * mo * 0.5 * r, z + dz / d * mo * 0.5 * r, nf ? mo * 0.6 : 0.25); if (!ce || perto(usados, ce.x, ce.z, 0.05)) continue; me = perto(pts, ce.x, ce.z, 0.05); if (!me) { me = { parede: k.parede, x: ce.x, z: ce.z, pts: ce.pts, tipo: "cálculo", rotulo: "" }; pts.push(me); } }
            if (!me) { falta++; continue; }
            usados.push(me); porFerro(ws, me, { n: B.porFuro || B.n, fi: B.fi, rotulo: B.textoFuro || B.texto }, out.ceramico);
          }
          if (falta) out.avisos.push("Parede " + k.nome + ", " + p.nome + ": não achei furo para " + (falta < num(B.furos, 1) ? "parte do" : "o") + " ferro da ponta (" + B.texto + ").");
        });
      });
      /* A VIGA DE CONCRETO QUE SÓ PASSA COM O APOIO GRAUTEADO: todos os furos embaixo dela, do chão até a viga, sem ferro (js/alvvergaconc.js, contato).
         O cálculo contava com esse graute e o desenho não mostrava (revisão de 27/12/2026) */
      arr(o.resultado && o.resultado.vergas).forEach(function (v) {
        if (v.pav !== i || v.tipo !== "concreto" || !v.viga || !v.viga.contato || !v.viga.contato.graute) return; var w = ws.filter(function (q) { return q.id === v.parede; })[0]; if (!w) return; var ap = v.viga.ap, nv = 0;
        var vw = arr(w.entrada.vaos).filter(function (q) { return Math.abs((q.x1 - q.x0) - v.vao) < 0.02 && Math.abs(q.x0 - v.x0) < 0.35; })[0]; if (!vw) { out.avisos.push("Parede " + v.nome + ", " + p.nome + ": não achei o vão para grautear o apoio da viga de concreto."); return; }
        w.f1.blocos.concat(w.f2.blocos).forEach(function (b) { arr(b.alveolos).forEach(function (al) {
          var x = 0, z = 0; al.pts.forEach(function (q) { x += q[0] / al.pts.length; z += q[1] / al.pts.length; }); var s = (x - w.f.cx) * w.f.co - (z - w.f.cz) * w.f.si + w.f.L / 2;
          if (!((s > vw.x0 - ap - 0.02 && s < vw.x0) || (s > vw.x1 && s < vw.x1 + ap + 0.02))) return; nv++;
          if (pts.some(function (q) { return Math.sqrt((q.x - x) * (q.x - x) + (q.z - z) * (q.z - z)) < 0.09; })) return;
          pts.push({ parede: w.id, x: x, z: z, pts: al.pts, tipo: "apoio", rotulo: "", semFerro: true, ate: vw.y1 });
        }); });
        if (!nv) out.avisos.push("Parede " + v.nome + ", " + p.nome + ": o apoio da viga de concreto pede furos grauteados e não achei furo ali.");
      });
      return { i: i, nome: p.nome, H: p.altura, espLaje: p.espLaje, paredes: ws, telas: telas, pontos: pts, bloco: o.resultado && o.resultado.pavimentos[i] ? o.resultado.pavimentos[i].bloco : null };
    });
    continuidade(out);
    out.pavs.forEach(function (p) { var pts = p.pontos; p.paredes.forEach(function (w) { w.pts = pts.map(function (q) { var dx = q.x - w.f.cx, dz = q.z - w.f.cz, s = dx * w.f.co - dz * w.f.si, t = dx * w.f.si + dz * w.f.co; return Math.abs(t) < w.l / 2 && Math.abs(s) < w.f.L / 2 + w.l / 2 ? { s: s + w.f.L / 2, q: q } : null; }).filter(Boolean).sort(function (a, b) { return a.s - b.s; }); }); });
    out.ok = out.pavs.some(function (p) { return p.paredes.length > 0; });
    if (!out.ok) out.avisos.push("Nenhuma parede pôde ser paginada.");
    return out;
  }
  /* O FERRO DO CÁLCULO ATRAVESSA A LAJE (27/12/2026): a barra que segura a tração do vento num andar só trabalha se continuar no mesmo furo até a fundação. De cima para baixo: o furo de
     baixo que não tinha ferro, ou tinha menos, recebe o do andar de cima; onde não há furo no mesmo lugar (vão, parede que não desce), o caderno avisa em vez de desenhar um ferro solto. Furo do peitoril ou da soleira não serve: a janela corta a barra. */
  var TOL_PRUMO = 0.06;
  function continuidade(d) {
    var P = PL(), i, cer = d.ceramico;
    for (i = d.pavs.length - 1; i > 0; i--) {
      var a = d.pavs[i], b = d.pavs[i - 1], solto = {};
      a.pontos.forEach(function (q) {
        if (!q.calculo) return; var me = null, md = TOL_PRUMO, ce;
        function acha(x, z, tol) { md = tol; b.pontos.forEach(function (k) { var e = Math.sqrt((k.x - x) * (k.x - x) + (k.z - z) * (k.z - z)); if (e < md && !noVao(b.paredes, k.x, k.z)) { md = e; me = k; } }); }
        acha(q.x, q.z, TOL_PRUMO); if (!me && (ce = P.celulaDe(b.paredes, q.x, q.z, TOL_PRUMO)) && noVao(b.paredes, ce.x, ce.z)) ce = null;
        /* o mesmo furo pode já ter ferro com o centro a mais de 6 cm da barra de cima: criar outro ponto contava o furo duas vezes */
        if (!me && ce) acha(ce.x, ce.z, 0.05);
        if (!me && ce) { me = { parede: ce.parede || q.parede, x: ce.x, z: ce.z, pts: ce.pts, tipo: "cálculo", rotulo: "" }; b.pontos.push(me); }
        if (!me) { var w = a.paredes.filter(function (k) { return k.id === q.parede; })[0], n = w ? w.nome : "?"; solto[n] = (solto[n] || 0) + 1; return; }
        porFerro(b.paredes, me, q.exige || q, cer); me.desce = true;
      });
      Object.keys(solto).forEach(function (n) { d.avisos.push("Parede " + n + ", " + a.nome + ": " + (solto[n] > 1 ? solto[n] + " furos com ferro do cálculo não têm" : "um furo com ferro do cálculo não tem") + " furo no mesmo lugar no " + b.nome + ". O ferro tem de continuar até a fundação: alinhe as paredes e os vãos dos dois andares ou ancore a barra na viga de baixo."); });
    }
  }
  function tipoPeca(p) { if (p.papel !== "meio-cortado" && !p.serrada && p.corte && /comprimento/.test(p.corte)) return "cortado"; if (p.papel === "meio-cortado") return "meio"; if (p.papel === "canaleta-j") return "canaleta-j"; if (/canaleta/.test(p.papel)) return "canaleta"; return p.papel; }
  function cor(t) { var C = PL().CORES[t]; return C || PL().CORES.inteiro; }

  /* ================================================================ QUANTIDADES (a conta das folhas) */
  function quantidades(d) {
    var out = { pavs: [], total: { pecas: {}, area: 0, argamassa: 0, grauteV: 0, grauteH: 0, vigaV: 0, vigaF: 0, aco: {}, pontos: 0 } }, BG = dep("BimGraute", "./bimgraute.js"), UN = U();
    function soma(o, k, v) { o[k] = (o[k] || 0) + v; }
    d.pavs.forEach(function (p) {
      var q = { nome: p.nome, pecas: {}, area: 0, argamassa: 0, grauteV: 0, grauteH: 0, vigaV: 0, vigaF: 0, aco: {}, pontos: p.pontos.length };
      p.paredes.forEach(function (w) {
        w.pag.pecas.forEach(function (b) { var t = tipoPeca(b), un = UN.unidade(b.u), rot = t === "cortado" ? (un ? un.nome : b.u) + " (cortado)" : (un ? un.nome : b.u); soma(q.pecas, rot, 1); });
        q.area += w.pag.areaLiquida; q.argamassa += w.pag.argamassaM3; q.grauteH += w.pag.grauteM3;
        w.pag.vergas.forEach(function (v) { var vv = v.tipo === "verga" ? vergaDe(d, p, w, v) : null, b = vv && vv.barras, vc = v.modo === "concreto";
          if (vc) { if (vv && vv.viga) { q.vigaV += vv.viga.concreto; q.vigaF += vv.viga.forma; vv.viga.posicoes.forEach(function (ps) { soma(q.aco, ps.phi, ps.qtd * ps.comprimentoCm / 100); }); } return; }   /* viga de concreto: a lista de ferros é a do detalhamento */
          var nB = b ? b.n : 2, fi = b ? b.fi : 8, gz = vv && vv.ancoragem && vv.ancoragem.dobra ? 2 * Math.max(0.05, 0.0085 * fi) : 0; soma(q.aco, fi, nB * (v.x1 - v.x0 + gz)); if (vv && vv.pele && vv.pele.n) soma(q.aco, vv.pele.fi, vv.pele.n * (v.x1 - v.x0));
          if (vv && vv.estribo) soma(q.aco, vv.estribo.fi, (Math.floor((v.x1 - v.x0) / vv.estribo.s) + 1) * Math.max(0.1, 0.2 * vv.fiadas - 0.05 + 0.10));   /* estribo de um ramo com gancho de 5 cm em cada ponta */
          if (vv && vv.fiadas > 1) { var ex = vv.fiadas - 1 - (v.y0 + 0.2 * vv.fiadas > w.pag.H - 0.1 ? 1 : 0); if (ex > 0) q.grauteH += 0.2 * ex * (v.x1 - v.x0) * w.l * vazios(w); }   /* fiadas da viga acima da canaleta: furos cheios (a cinta já está contada) */
        });
        soma(q.aco, 8, 2 * w.pag.L); if (DL()) soma(q.aco, 8, DL().acoCinta(d, w).m);   /* cinta de respaldo e as dobras dos cantos e encontros da folha de laje e cinta */
      });
      p.pontos.forEach(function (pt) {
        var w = p.paredes.filter(function (x) { return x.id === pt.parede; })[0], H = w ? w.pag.H : p.H, cfg = w && w.g ? w.g.cfg : null, a = areaPoli(pt.pts), nB = pt.semFerro ? 0 : pt.n || (cfg ? cfg.barras : 1), fi = pt.fi || (cfg ? cfg.bitola : 10), tr = DL() ? DL().emenda(d, fi) / 100 : (cfg && cfg.transpasse ? cfg.transpasse : 40) * fi / 1000;
        q.grauteV += a * (pt.semFerro ? Math.min(H, pt.ate) : H); if (nB) soma(q.aco, fi, nB * (H + p.espLaje + tr));
      });
      ["area", "argamassa", "grauteV", "grauteH", "vigaV", "vigaF", "pontos"].forEach(function (k) { out.total[k] += q[k]; });
      Object.keys(q.pecas).forEach(function (k) { soma(out.total.pecas, k, q.pecas[k]); }); Object.keys(q.aco).forEach(function (k) { soma(out.total.aco, k, q.aco[k]); });
      out.pavs.push(q);
    });
    function kg(o) { return Object.keys(o).sort(function (a, b) { return a - b; }).map(function (fi) { var Al = dep("Alvenaria", "./alvenaria.js"), ml = Al && Al.MASSA_LINEAR && Al.MASSA_LINEAR[fi] ? Al.MASSA_LINEAR[fi] : 0.00617 * fi * fi; return { fi: +fi, m: o[fi], kg: o[fi] * ml }; }); }
    out.pavs.forEach(function (q) { q.acoL = kg(q.aco); }); out.total.acoL = kg(out.total.aco);
    return out;
  }
  function dentroDe(P4, x, y) { var d = false; for (var i = 0, j = P4.length - 1; i < P4.length; j = i++) if ((P4[i][1] > y) !== (P4[j][1] > y) && x < (P4[j][0] - P4[i][0]) * (y - P4[i][1]) / (P4[j][1] - P4[i][1]) + P4[i][0]) d = !d; return d; }
  /* parte vazada do bloco inteiro, medida nos furos do próprio desenho */
  function vazios(w) { var b = w.f1.blocos.concat(w.f2.blocos).filter(function (x) { return x.tipo === "inteiro" && x.alveolos.length; })[0]; if (!b) return 0.5; var s = 0; b.alveolos.forEach(function (a) { s += areaPoli(a.pts); }); return s / areaPoli(b.pts); }
  function areaPoli(p) { var s = 0; for (var i = 0, j = p.length - 1; i < p.length; j = i++) s += (p[j][0] + p[i][0]) * (p[j][1] - p[i][1]); return Math.abs(s) / 2; }
  function vergaDe(d, p, w, v) {
    var vs = arr(w.entrada.vaos), vao = vs[v.vao]; if (!vao || !d.resultado) return null;
    return arr(d.resultado.vergas).filter(function (x) { return x.parede === w.id && x.pav === p.i && Math.abs(x.x0 - vao.x0) < 0.03; })[0] || null;
  }

  /* ================================================================ DESENHO */
  function poli(D, pts, fill, op, pena, tinta, dentro) { if (!dentro) D.traco(pts, true); D.add('<polygon data-cam="MET-SECUNDARIO" points="' + pts.map(function (q) { return n3(q[0]) + "," + n3(q[1]); }).join(" ") + '" fill="' + (fill || "none") + '"' + (op != null ? ' fill-opacity="' + op + '"' : "") + ' stroke="' + (tinta || "#111") + '" stroke-width="' + (pena || 0.18) + '"/>'); }
  /* o texto no lugar livre mais perto: procura numa janela de 30 mm e só depois na folha inteira. A procura varre a área toda de 1 em 1 mm contra todos os traços:
     na folha A1 com 200 blocos isso custava 8 s por caderno de dois pavimentos (24/12/2026). */
  function livreTx(D, pf, s, h, ar, o) {
    var j = [Math.max(ar[0], pf[0] - 30), Math.max(ar[1], pf[1] - 30), Math.min(ar[2], pf[0] + 30), Math.min(ar[3], pf[1] + 30)], w = AP().largTexto(s, h);
    return D.textoLivre(pf, s, h, j[2] - j[0] > w && D.procura([pf[0], pf[1] + 0.08 * h], w, 0.94 * h, j, { passo: (o && o.passo) || 1 }) ? j : ar, o);
  }
  function caixa(D, x, y, w, h, fill, op, pena, tinta) { poli(D, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, op, pena, tinta); }
  function marca(D, x, y, w, h, m) { if (!m) return; if (m === "/" || m === "X") D.linha(x, y + h, x + w, y, "MET-FINA"); if (m === "\\" || m === "X") D.linha(x, y, x + w, y + h, "MET-FINA"); }
  function ferro(D, x1, y1, x2, y2, pena, tinta) { D.traco([[x1, y1], [x2, y2]]); D.add('<line data-cam="MET-CONTRAVENTO" x1="' + n3(x1) + '" y1="' + n3(y1) + '" x2="' + n3(x2) + '" y2="' + n3(y2) + '" stroke="' + (tinta || VERM) + '" stroke-width="' + (pena || 0.5) + '"/>'); }
  /* o traço da aba baixa da canaleta J: na planta, do lado da laje; na elevação, a altura em que a laje apoia */
  var ABA = "#7a0f3c";
  function abaJ(D, x1, y1, x2, y2) { D.traco([[x1, y1], [x2, y2]]); D.add('<line data-cam="MET-SECUNDARIO" x1="' + n3(x1) + '" y1="' + n3(y1) + '" x2="' + n3(x2) + '" y2="' + n3(y2) + '" stroke="' + ABA + '" stroke-width="0.7"/>'); }
  function fiadaDe(w, fi) { return fi === 1 ? w.f1 : (fi === 2 ? w.f2 : w.fr); }
  function bola(D, x, y, r, c) { D.add('<circle data-cam="MET-CONTRAVENTO" cx="' + n3(x) + '" cy="' + n3(y) + '" r="' + n3(r) + '" fill="' + (c || VERM) + '"/>'); }

  function legendaCores(D, x, y, wmax, p, fiadas, extra) {
    var T = D.E.T, it = PL().legendaDe(p.paredes.map(function (w) { return fiadas === 1 ? { f1: w.f1 } : (fiadas === 2 ? { f2: w.f2 } : (fiadas === "respaldo" ? { f1: w.fr } : { f1: w.f1, f2: w.f2 })); })), h = T.nota, xx = x, yy = y;
    D.texto(x, y, "LEGENDA", T.marca, { peso: 0.25 }); yy += 4;
    function item(w, fn) { if (xx + w > x + wmax) { xx = x; yy += 8; } fn(xx, yy); xx += w; }
    it.forEach(function (l) {
      var c = cor(l.tipo), t = l.rotulo.toUpperCase() + ": " + (fiadas === 2 ? l.n2 : l.n1) + " PÇ", w = 12 + AP().largTexto(t, h) + 8;
      item(w, function (a, b) { caixa(D, a, b, 9, 5, c.cor, c.op, 0.25); marca(D, a, b, 9, 5, c.marca); D.texto(a + 11, b + 2.5, t, h, { meio: true }); });
    });
    arr(extra).forEach(function (e) { item(12 + AP().largTexto(e.t, h) + 8, function (a, b) { e.d(a, b); D.texto(a + 11, b + 2.5, e.t, h, { meio: true }); }); });
    return yy + 6 - y;
  }

  /* ---- PLANTA DE FIADA ---- */
  function folhaFiada(c, p, fi) {
    var D = c.D, T = D.E.T, ar = c.geo.area, X = [], Z = [];
    p.paredes.forEach(function (w) { fiadaDe(w, fi).blocos.forEach(function (b) { b.pts.forEach(function (q) { X.push(q[0]); Z.push(q[1]); }); }); });
    var x0 = Math.min.apply(null, X), x1 = Math.max.apply(null, X), z0 = Math.min.apply(null, Z), z1 = Math.max.apply(null, Z), hl = 34, mg = 36, W = ar.w - 2 * mg, H = ar.h - 2 * mg - hl - 10;
    var gira = (z1 - z0) > (x1 - x0) * 1.15 && W > H, w0 = gira ? z1 - z0 : x1 - x0, h0 = gira ? x1 - x0 : z1 - z0;
    var es = ESCALAS.filter(function (e) { return w0 * 1000 / e <= W && h0 * 1000 / e <= H; })[0] || ESCALAS[ESCALAS.length - 1], k = 1000 / es;
    var ox = ar.x + mg + (W - w0 * k) / 2, oy = ar.y + 14 + mg + (H - h0 * k) / 2;
    /* gira 90 graus quando a casa é mais funda que larga: x do papel = −z… sem espelhar (o canto continua do mesmo lado) */
    function T2(q) { return gira ? [ox + (z1 - q[1]) * k, oy + (q[0] - x0) * k] : [ox + (q[0] - x0) * k, oy + (q[1] - z0) * k]; }
    AP().tituloVista(D, ar.x + 4, ar.y + 2, (fi === 1 ? "1ª FIADA (VALE PARA AS FIADAS ÍMPARES) - " : (fi === 2 ? "2ª FIADA (VALE PARA AS FIADAS PARES) - " : "FIADA DE RESPALDO (CINTA EM CANALETA) - ")) + p.nome.toUpperCase(), "ESCALA 1:" + es);
    var cx = ox + w0 * k / 2, cy = oy + h0 * k / 2;
    p.paredes.forEach(function (w) {
      var F = fiadaDe(w, fi);
      F.fundos.forEach(function (q) { D.cheio(q.map(T2), "#d9d6cf"); });
      F.blocos.forEach(function (b) { var C = cor(b.tipo), P4 = b.pts.map(T2); D.cheio(P4, "#ffffff"); poli(D, P4, C.cor, C.op, 0.25); if (C.marca === "/" || C.marca === "X") D.linha(P4[0][0], P4[0][1], P4[2][0], P4[2][1], "MET-FINA"); if (C.marca === "X" || C.marca === "\\") D.linha(P4[1][0], P4[1][1], P4[3][0], P4[3][1], "MET-FINA"); b.alveolos.forEach(function (a) { poli(D, a.pts.map(T2), "#ffffff", 1, 0.13, null, true); }); });
    });
    p.pontos.forEach(function (q) { var P0 = T2([q.x, q.z]); poli(D, q.pts.map(T2), "#4a4a4a", 0.8, 0.13, null, true); if (!q.semFerro) bola(D, P0[0], P0[1], q.calculo ? 0.9 : 0.6); });
    /* boca de visita: na 1ª fiada, na face de dentro do bloco de cada ponto */
    var todos = []; p.paredes.forEach(function (w) { fiadaDe(w, fi).blocos.forEach(function (b) { todos.push(b.pts.map(T2)); if (b.aba) { var q = b.aba.map(T2); abaJ(D, q[0][0], q[0][1], q[1][0], q[1][1]); } }); });
    if (fi === 1) p.pontos.forEach(function (q) {
      var w = p.paredes.filter(function (v) { return v.id === q.parede; })[0]; if (!w) return;
      var a = T2([q.x, q.z]), e1 = T2(mundo(w.f, 0, 0)), e2 = T2(mundo(w.f, 1, 0)), l = Math.sqrt((e2[0] - e1[0]) * (e2[0] - e1[0]) + (e2[1] - e1[1]) * (e2[1] - e1[1])), ux = (e2[0] - e1[0]) / l, uy = (e2[1] - e1[1]) / l, nx = -uy, ny = ux; if ((cx - a[0]) * nx + (cy - a[1]) * ny < 0) { nx = -nx; ny = -ny; }
      var ocup = function (sx, sy) { var qx = a[0] + sx * (w.l / 2 * k + 1.5), qy = a[1] + sy * (w.l / 2 * k + 1.5); return todos.some(function (P4) { return dentroDe(P4, qx, qy); }); }; if (ocup(nx, ny)) { nx = -nx; ny = -ny; if (ocup(nx, ny)) return; }
      var m = w.l / 2 * k, b = 0.0375 * k; D.cheio([[a[0] + nx * m - ux * b, a[1] + ny * m - uy * b], [a[0] + nx * m + ux * b, a[1] + ny * m + uy * b], [a[0] + nx * (m + 1.6), a[1] + ny * (m + 1.6)]], LAR); });
    /* vãos: projeção tracejada da janela (a fiada passa por baixo) e o nome */
    p.paredes.forEach(function (w) {
      var f = w.f, m = w.l / 2, vs = arr(w.entrada.vaos), a = T2(mundo(f, -f.L / 2, 0)), b = T2(mundo(f, f.L / 2, 0)), l = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = uy, ny = -ux;
      var fora = (mx - cx) * nx + (my - cy) * ny >= 0 ? 1 : -1, borda = Math.abs((mx - cx) * nx + (my - cy) * ny) > (Math.abs(nx) * w0 + Math.abs(ny) * h0) * k / 2 - 0.35 * k;
      w._eixo = { a: a, b: b, ux: ux, uy: uy, nx: nx, ny: ny, fora: fora, borda: borda };
      vs.forEach(function (v) { if (v.tipo === "porta") return; var q = [[v.x0 - f.L / 2, -m], [v.x1 - f.L / 2, -m], [v.x1 - f.L / 2, m], [v.x0 - f.L / 2, m]].map(function (r) { return T2(mundo(f, r[0], r[1])); }); D.poli(q, "MET-OCULTA", true, ' stroke="#1463C7"'); });
      var pc = [0]; vs.slice().sort(function (r, s) { return r.x0 - s.x0; }).forEach(function (v) { pc.push(v.x0, v.x1); }); pc.push(f.L); pc = pc.filter(function (v, i2) { return !i2 || v - pc[i2 - 1] > 0.005; });
      if (borda || vs.length) { var off = (m * k + (borda ? 9 : 5.5)) * fora; D.cadeia(pc.map(function (s) { return [a[0] + ux * s * k, a[1] + uy * s * k]; }), off, pc.slice(1).map(function (v, i2) { return cm(v - pc[i2]); }), { h: borda ? T.cota : 2.1 }); }
    });
    /* as faixas da tela e o contorno da vedação entram antes dos nomes: o texto desvia delas */
    arr(p.telas).forEach(function (t) { if (!t.rolo && !p.paredes.some(function (w) { return w.id === t.parede; })) D.poli(t.parPts.map(T2), "MET-OCULTA", true, ' stroke="#8a8a8a"'); if (fi === 2) poli(D, t.pts.map(T2), TD().COR, 0.55, 0.35, TD().COR); });
    /* cotas gerais */
    D.cota(ox, oy + h0 * k, ox + w0 * k, oy + h0 * k, -24, cm(w0)); D.cota(ox, oy + h0 * k, ox, oy, 24, cm(h0));
    var liv = [ar.x + 2, ar.y + 16, ar.x + ar.w - 2, ar.y + ar.h - hl - 4];
    p.paredes.forEach(function (w) {
      var e = w._eixo, m = w.l / 2 * k, M = [(e.a[0] + e.b[0]) / 2 - e.nx * e.fora * (m + 4), (e.a[1] + e.b[1]) / 2 - e.ny * e.fora * (m + 4)]; livreTx(D, M, w.nome, T.marca, liv, { passo: 1, attr: ' data-parede="' + esc(w.nome) + '"' });
      arr(w.entrada.vaos).forEach(function (v) { var s = (v.x0 + v.x1) / 2, h = 2.1, tx = (v.tipo === "porta" ? "P " : "J ") + cm(v.x1 - v.x0) + "x" + cm(v.y1 - v.y0) + (v.tipo === "porta" ? "" : "/" + cm(v.y0)); livreTx(D, [e.a[0] + e.ux * s * k - e.nx * e.fora * (m + 3.4), e.a[1] + e.uy * s * k - e.ny * e.fora * (m + 3.4)], tx, h, liv, { passo: 1, cor: "#1463C7" }); });
    });
    /* tela de amarração: fica na junta em cima das fiadas pares, por isso sai na planta da 2ª */
    var cv = {}; arr(p.telas).forEach(function (t) { if (t.rolo || cv[t.parede] || p.paredes.some(function (w) { return w.id === t.parede; })) return; cv[t.parede] = 1; var a = t.parPts.map(T2), g = [(a[0][0] + a[2][0]) / 2, (a[0][1] + a[2][1]) / 2]; livreTx(D, g, t.nome + " (VEDAÇÃO)", 2.5, liv, { passo: 1, cor: "#6b6b6b" }); });
    if (fi === 2) arr(p.telas).forEach(function (t) { var g = T2(t.centro), n = T2([t.centro[0] - t.dir[1], t.centro[1] + t.dir[0]]), l = Math.sqrt((n[0] - g[0]) * (n[0] - g[0]) + (n[1] - g[1]) * (n[1] - g[1])) || 1, s = t.meia * k + 4; livreTx(D, [g[0] + (n[0] - g[0]) / l * s, g[1] + (n[1] - g[1]) / l * s], t.n, 2.5, liv, { passo: 1, cor: TD().COR }); });
    p.pontos.forEach(function (q) { if (!q.calculo) return; var P0 = T2([q.x, q.z]); livreTx(D, [P0[0] + 9, P0[1] + 9], q.rotulo.replace("φ", "Ø"), 2.5, liv, { passo: 1, cor: VERM }); });
    /* a medida de cada peça que não é a inteira */
    p.paredes.forEach(function (w) { var F = fiadaDe(w, fi), e = w._eixo, m = w.l / 2 * k + 2.1; F.blocos.forEach(function (b) { if (b.tipo === "inteiro") return; if (b.tipo === "canaleta-j" && Math.abs(b.c - (U().unidade(b.u) || {}).c) < 0.001) return;   /* a J inteira não precisa de medida em cada peça */ var q = b.pts.map(T2), gx = (q[0][0] + q[2][0]) / 2, gy = (q[0][1] + q[2][1]) / 2, s = cm(b.c), h = 2.1, lt = AP().largTexto(s, h), vert = Math.abs(e.uy) > 0.7, px = gx - e.nx * e.fora * m, py = gy - e.ny * e.fora * m, bx = vert ? [px - h / 2, py - lt / 2, px + h / 2, py + lt / 2] : [px - lt / 2, py - h / 2, px + lt / 2, py + h / 2]; if (D.livre(bx, 0.15)) D.texto(px, py, s, h, { al: "C", meio: true, cor: "#1f7a3a", rot: vert ? -90 : 0 }); }); });
    legendaCores(D, ar.x + 4, ar.y + ar.h - hl, ar.w - 8, p, fi, [
      { t: "FURO COM GRAUTE E FERRO: " + p.pontos.filter(function (q) { return !q.semFerro; }).length + (p.pontos.some(function (q) { return q.semFerro; }) ? "; SÓ GRAUTE, NO APOIO DA VIGA: " + p.pontos.filter(function (q) { return q.semFerro; }).length : ""), d: function (a, b) { caixa(D, a + 2, b, 5, 5, "#4a4a4a", 0.8); bola(D, a + 4.5, b + 2.5, 0.7); } }
    ].concat(fi === "respaldo" ? [{ t: "ABA BAIXA DA CANALETA J (LADO DA LAJE)", d: function (a, b) { abaJ(D, a, b + 2.5, a + 9, b + 2.5); } }] : []).concat(fi === 1 ? [{ t: "BOCA DE VISITA 7,5 x 10 CM", d: function (a, b) { D.cheio([[a + 2, b + 4], [a + 7, b + 4], [a + 4.5, b + 1]], LAR); } }] : []).concat(fi === 2 && arr(p.telas).length ? [{ t: "TELA DE AMARRAÇÃO (VER FOLHA): " + p.telas.length, d: function (a, b) { poli(D, [[a, b + 1], [a + 9, b + 1], [a + 9, b + 4], [a, b + 4]], TD().COR, 0.55, 0.35, TD().COR); } }] : []).concat([{ t: "JANELA EM PROJEÇÃO", d: function (a, b) { D.poli([[a, b + 1], [a + 9, b + 1], [a + 9, b + 4], [a, b + 4]], "MET-OCULTA", true, ' stroke="#1463C7"'); } }]));
    return { escala: "1:" + es };
  }

  /* ---- ELEVAÇÕES ---- */
  function resumoPecas(w) {
    var m = {}, o = []; w.pag.pecas.forEach(function (b) { var t = tipoPeca(b), r = PL().nomePeca(t, b.c).toUpperCase(); if (!m[r]) { m[r] = 0; o.push(r); } m[r]++; });
    return "PEÇAS: " + o.map(function (r) { return m[r] + " " + r; }).join("; ") + ".";
  }
  /* AS PONTAS DE VERDADE da parede, em metros a partir da ponta desenhada: a face de fora da parede que ela encontra. ⚠ 27/12/2026: o desenho supunha a ponta no
     EIXO da outra; com a parede puxada até a face de fora, o bloco cinza da vizinha saía 7 cm para fora do canto. `d` = quanto falta da ponta até o eixo (js/alvpaginador.js). */
  function extremos(w) {
    var e = w.entrada || {}, L = w.pag ? w.pag.L : e.L;
    function um(p) { if (!p || !p.tipo || p.tipo === "livre") return { f: 0, t: w.l }; var t = p.tipo === "C" || !(p.t > 0) ? w.l : p.t; return { f: (Number(p.d) || 0) + t / 2, t: t }; }
    var i = um(e.ini), f = um(e.fim); return { a: -i.f, b: L + f.f, ti: i.t, tf: f.t };
  }
  function medirElev(w, k) { var L = w.pag.L + w.l, tx = AP().quebrar(resumoPecas(w), 2.5, Math.max(70, L * k)).length * 3.7, W = Math.max(70, L * k, AP().largTexto("PAREDE " + w.nome, 5) + 4 + AP().largTexto(cm(w.pag.L) + " x " + cm(w.pag.H) + " CM, " + U().familia(w.familia).rotulo.toUpperCase(), 2.5) - 12) + 12 + 16;   /* o título também ocupa: parede curta encavalava no da vizinha */
    return { w: W, h: 13 + w.pag.H * k + 24 + tx }; }
  function elevacao(D, d, p, w, x, y, k, E) {
    var T = D.E.T, H = w.pag.H, L = w.pag.L, ox = x + 12 + w.l / 2 * k, y0 = y + 13, tl = { ini: w.entrada.ini, fim: w.entrada.fim }, PT = extremos(w);
    function X(s) { return ox + s * k; } function Y(v) { return y0 + (H - v) * k; }
    AP().tituloVista(D, x, y, "PAREDE " + w.nome, null); D.texto(x + AP().largTexto("PAREDE " + w.nome, T.titulo) + 4, y + T.titulo * 0.76, cm(L) + " x " + cm(H) + " CM, " + U().familia(w.familia).rotulo.toUpperCase(), 2.5);
    D.cheio([[X(PT.a), Y(0)], [X(PT.b), Y(0)], [X(PT.b), Y(0) + 1.2], [X(PT.a), Y(0) + 1.2]], "#777"); /* a laje ou o baldrame */
    w.pag.argamassa.forEach(function (g) { if (g.y0 != null) return; });
    /* onde a outra parede entra (a fiada se interrompe) */
    var J = w.pag.junta;
    w.pag.fiadas.forEach(function (f) { arr(w.entrada.interrupcoes).forEach(function (q) { if (q.paridade != null && f.k % 2 !== q.paridade) return; caixa(D, X(q.x0 + J), Y(f.y + f.a), (q.x1 - q.x0 - 2 * J) * k, f.a * k, "#c9c9c9", 0.7, 0.18); }); });
    w.pag.fiadas.forEach(function (f) {   /* no canto, a fiada em que esta parede não passa mostra o bloco da outra */
      var ps = w.pag.pecas.filter(function (b) { return Math.abs(b.y - f.y) < 0.02; }), a = 1e9, z = -1e9; if (!ps.length) return; ps.forEach(function (b) { a = Math.min(a, b.x); z = Math.max(z, b.x + b.c); });
      if (tl.ini && tl.ini.tipo && tl.ini.tipo !== "livre" && a > PT.a + J + 0.03 && a < PT.a + 1.5 * PT.ti) caixa(D, X(PT.a), Y(f.y + f.a), (a - J - PT.a) * k, f.a * k, "#c9c9c9", 0.7, 0.18);
      if (tl.fim && tl.fim.tipo && tl.fim.tipo !== "livre" && z < PT.b - J - 0.03 && z > PT.b - 1.5 * PT.tf) caixa(D, X(z + J), Y(f.y + f.a), (PT.b - z - J) * k, f.a * k, "#c9c9c9", 0.7, 0.18);
    });
    w.pag.pecas.forEach(function (b) { var C = cor(tipoPeca(b)), a = X(b.x), t = Y(b.y + b.a), ww = b.c * k, hh = b.a * k; caixa(D, a, t, ww, hh, C.cor, C.op, 0.18); marca(D, a, t, ww, hh, C.marca);
      if (b.papel === "canaleta-j") { var uj = U().unidade(b.u), yb = Y(b.y + (uj.aBaixo || uj.a - 0.05)); abaJ(D, a, yb, a + ww, yb); } });
    w.pag.vergas.forEach(function (v) {
      var rv = v.tipo === "verga" ? vergaDe(d, p, w, v) : null, nf = rv && rv.fiadas > 1 && v.modo !== "concreto" ? rv.fiadas : 0;
      if (v.modo === "concreto") { vigaElev(D, v, rv, X, Y, k); return; }
      /* a viga do cálculo tem nf fiadas de altura: todas levam graute, senão a altura útil não existe */
      if (nf) { var tp = Math.min(H, v.y0 + 0.2 * nf); caixa(D, X(v.x0), Y(tp), (v.x1 - v.x0) * k, (tp - v.y0) * k, "#4a4a4a", 0.32, 0.35); }
      if (v.modo !== "canaleta") caixa(D, X(v.x0), Y(v.y1), (v.x1 - v.x0) * k, (v.y1 - v.y0) * k, "#0fa3a3", 0.35, 0.25);
      ferro(D, X(v.x0) + 0.8, Y(v.y0) - 1.3, X(v.x1) - 0.8, Y(v.y0) - 1.3, 0.35);
      /* estribo de um ramo da verga alta: sem ele a viga de duas fiadas não atende o mínimo da norma */
      if (rv && rv.estribo) for (var se = v.x0 + 0.05; se < v.x1 - 0.03; se += rv.estribo.s) ferro(D, X(se), Y(v.y0) - 0.9, X(se), Y(Math.min(H, v.y0 + 0.2 * rv.fiadas)) + 0.9, 0.18);
    });
    var topo = w.pag.pecas.filter(function (b) { return b.cinta; }); if (topo.length) ferro(D, X(PT.a) + 0.8, Y(topo[0].y) - 1.3, X(PT.b) - 0.8, Y(topo[0].y) - 1.3, 0.35);
    /* graute, ferro e boca de visita */
    w.pts.forEach(function (q) {
      var bx = 0.055 * k, s = X(q.s), sf = !!(q.q && q.q.semFerro), Hq = sf ? Math.min(H, q.q.ate) : H, vao = arr(w.entrada.vaos).some(function (v) { return q.s > v.x0 && q.s < v.x1; }); if (vao) return;
      D.add('<rect data-cam="MET-HACHURA" x="' + n3(s - bx) + '" y="' + n3(Y(Hq)) + '" width="' + n3(2 * bx) + '" height="' + n3(Hq * k) + '" fill="#4a4a4a" fill-opacity="0.32" stroke="#4a4a4a" stroke-width="0.13" stroke-dasharray="1.2 0.8"/>');
      if (!sf) ferro(D, s, Y(0) + 1, s, Y(H) - 2.5, 0.5); caixa(D, s - 0.0375 * k, Y(0.13), 0.075 * k, 0.10 * k, LAR, 0.9, 0.18);
    });
    /* tela de amarração na junta: a da própria parede no comprimento; a que chega da outra parede, na largura */
    arr(w.telas).forEach(function (t) { t.ys.forEach(function (v, i) { ferro(D, X(t.s0), Y(v), X(t.s1), Y(v), 0.7, TD().COR); if (i) return; var s = "TELA " + t.n, lt = AP().largTexto(s, 2.1), xt = X(t.s1) + 3.2, fim = X(PT.b); if (xt + lt > fim) xt = X(t.s0) - 3.2 - lt; D.cheio([[xt - 0.6, Y(v) - 1.6], [xt + lt + 0.6, Y(v) - 1.6], [xt + lt + 0.6, Y(v) + 1.6], [xt - 0.6, Y(v) + 1.6]], "#ffffff"); D.texto(xt, Y(v), s, 2.1, { meio: true, cor: TD().COR }); }); });
    /* número da fiada: cheio = ímpar, vazado = par */
    w.pag.fiadas.forEach(function (f) { var yy = Y(f.y + f.a / 2), xx = X(PT.a) - 4.4; if (f.a * k < 2.7) return; if (f.k % 2) D.circ(xx, yy, 1.65, "MET-FINA"); else D.ponto(xx, yy, 1.65, "#14233B"); D.texto(xx, yy, String(f.k + 1), 2.1, { al: "C", meio: true, cor: f.k % 2 ? "#111" : "#ffffff", semCaixa: true }); });
    /* vãos */
    var vs = arr(w.entrada.vaos).slice().sort(function (a, b) { return a.x0 - b.x0; });
    vs.forEach(function (v) {
      var iv = arr(w.entrada.vaos).indexOf(v), vg = w.pag.vergas.filter(function (q) { return q.vao === iv && q.tipo === "verga"; })[0], cv = w.pag.vergas.some(function (q) { return q.vao === iv && q.tipo === "contraverga"; }), r = vg ? vergaDe(d, p, w, vg) : null, wv = (v.x1 - v.x0) * k - 3;
      D.ret(X(v.x0), Y(v.y1), (v.x1 - v.x0) * k, (v.y1 - v.y0) * k, "MET-SECUNDARIO");
      var ls = [(v.tipo === "porta" ? "PORTA " : "JANELA ") + cm(v.x1 - v.x0) + " x " + cm(v.y1 - v.y0)]; if (v.tipo !== "porta") ls.push("PEITORIL " + cm(v.y0));
      if (vg && vg.modo === "concreto") ls.push((r && r.ok ? "VIGA DE CONCRETO " + (vg.marca ? vg.marca + " " : "") + cm(w.l) + " x " + cm(r.h) + ", " + r.barras.texto.replace("φ", "Ø") + ", ESTRIBO " + r.estribo.texto.replace("φ", "Ø") + ", APOIO " + cm(r.apoio) + (r.viga && r.viga.contato && r.viga.contato.graute ? ", FUROS DO APOIO COM GRAUTE ATÉ O CHÃO" : "") : "VIGA DE CONCRETO NÃO PASSA NO CÁLCULO: REFAZER"));
      else if (vg && r && !r.ok) ls.push("VERGA EM CANALETA NÃO PASSA NO CÁLCULO: NÃO EXECUTAR");
      else if (vg) ls.push("VERGA " + (vg.marca ? vg.marca + " " : "") + (r && r.barras ? r.barras.texto.replace("φ", "Ø") : CONSTR) + (r && r.fiadas > 1 ? ", " + r.fiadas + " FIADAS COM GRAUTE" : "") + (r && r.estribo ? ", ESTRIBO " + r.estribo.texto.replace("φ", "Ø") : "")); if (cv) { var cvg = w.pag.vergas.filter(function (q) { return q.vao === iv && q.tipo === "contraverga"; })[0]; ls.push("CONTRAVERGA " + (cvg.marca ? cvg.marca + " " : "") + CONSTR); }
      /* o texto fica dentro do vão. Não coube (escala 1:50): letra menor; ainda não, só a medida e a marca da verga, que tem folha própria. O aviso de verga que não passa nunca sai */
      var h = 2.5, hv = Y(v.y0) - Y(v.y1) - 2, ls0 = ls; function quebra(q) { return [].concat.apply([], q.map(function (t) { return AP().quebrar(t, h, wv); })); }
      ls = quebra(ls0); if (ls.length * h * 1.5 > hv) { h = 2; ls = quebra(ls0); } if (ls.length * h * 1.5 > hv) ls = quebra(ls0.map(function (t, i) { var m = /^(CONTRAVERGA|VERGA) ([A-Z]+\d+) /.exec(t); return !i || /EXECUTAR|REFAZER|NÃO/.test(t) ? t : m ? m[2] : /^PEITORIL/.test(t) ? t : null; }).filter(Boolean)); var yy = (Y(v.y1) + Y(v.y0)) / 2 - (ls.length - 1) * h * 0.75; if (wv > 10) ls.forEach(function (t, i) { D.texto(X((v.x0 + v.x1) / 2), yy + i * h * 1.5, t, h, { al: "C", meio: true, cor: r && !r.ok && /NÃO (PASSA|EXECUTAR)|EXECUTAR|REFAZER/.test(t) ? VERM : null }); });
    });
    var a0 = -((w.entrada.ini && w.entrada.ini.t) || 0) / 2, pc = [0]; vs.forEach(function (v) { pc.push(v.x0, v.x1); }); pc.push(L); pc = pc.filter(function (v, i) { return !i || v - pc[i - 1] > 0.005; }); a0 = a0;
    D.cadeia(pc.map(function (s) { return [X(s), Y(0) + 1.2]; }), -6.5, pc.slice(1).map(function (v, i) { return cm(v - pc[i]); }));
    if (pc.length > 2) D.cota(X(0), Y(0) + 1.2, X(L), Y(0) + 1.2, -13, cm(L));
    var pv = [0]; if (vs[0]) pv.push(vs[0].y0, vs[0].y1); pv.push(H); pv = pv.filter(function (v, i) { return !i || v - pv[i - 1] > 0.005; }); D.cadeia(pv.map(function (v) { return [X(PT.b), Y(v)]; }), -7, pv.slice(1).map(function (v, i) { return cm(v - pv[i]); }));
    D.textos(x + 12, Y(0) + 18, [resumoPecas(w)], 2.5, { wmax: Math.max(70, (L + w.l) * k) });
  }
  /* a viga de concreto na elevação: o concreto no lugar das fiadas, as barras de baixo e de cima e os estribos do cálculo */
  function vigaElev(D, v, rv, X, Y, k) {
    caixa(D, X(v.x0), Y(v.y1), (v.x1 - v.x0) * k, (v.y1 - v.y0) * k, "#d9d6cf", 1, 0.5); var vi = rv && rv.viga; if (!vi) return; var c = 0.03, e = vi.posicoes.filter(function (p) { return p.tipo === "estribo"; })[0];
    [[v.y0 + c + 0.012, 0.5], [v.y1 - c - 0.01, 0.35]].forEach(function (q) { ferro(D, X(v.x0 + c), Y(q[0]), X(v.x1 - c), Y(q[0]), q[1]); });
    if (e) for (var i = 0, n = e.zonas[0].n; i < n; i++) { var s = v.x0 + c + (v.x1 - v.x0 - 2 * c) * i / (n - 1); ferro(D, X(s), Y(v.y0 + c), X(s), Y(v.y1 - c), 0.18); }
  }
  function planejarElev(c, p) {
    var ar = c.geo.area, es = p.paredes.some(function (w) { return medirElev(w, 40).w > ar.w - 8; }) ? 50 : 25, k = 1000 / es, W = ar.w - 8, Hd = ar.h - 16 - 22, fol = [], cur = null, x = 0, y = 0, hr = 0;
    if (es === 50 && p.paredes.some(function (w) { return medirElev(w, 20).w > ar.w - 8; })) { es = 100; k = 10; }
    p.paredes.slice().sort(function (a, b) { return natural(a.nome, b.nome); }).forEach(function (w) {
      var m = medirElev(w, k); if (!cur) { cur = []; fol.push(cur); x = 0; y = 0; hr = 0; }
      if (x + m.w > W) { x = 0; y += hr + 6; hr = 0; } if (y + m.h > Hd) { cur = []; fol.push(cur); x = 0; y = 0; hr = 0; }
      cur.push({ w: w, x: x, y: y }); x += m.w + 6; hr = Math.max(hr, m.h);
    });
    return { es: es, k: k, folhas: fol };
  }
  function natural(a, b) { return Number(a.replace(/\D/g, "")) - Number(b.replace(/\D/g, "")); }
  function folhaElev(c, p, pl, i) {
    var D = c.D, ar = c.geo.area; AP().tituloVista(D, ar.x + 4, ar.y + 2, "ELEVAÇÕES - " + p.nome.toUpperCase() + (pl.folhas.length > 1 ? " (" + (i + 1) + "/" + pl.folhas.length + ")" : ""), "ESCALA 1:" + pl.es);
    pl.folhas[i].forEach(function (q) { elevacao(D, c.d, p, q.w, ar.x + 4 + q.x, ar.y + 16 + q.y, pl.k); });
    var y = ar.y + ar.h - 14, x = ar.x + 4, h = D.E.T.nota;
    [["#14233B", "FIADA ÍMPAR (IGUAL À 1ª)", function (a, b) { D.ponto(a + 4.5, b + 2.5, 1.8, "#14233B"); }], ["", "FIADA PAR (IGUAL À 2ª)", function (a, b) { D.circ(a + 4.5, b + 2.5, 1.8, "MET-FINA"); }],
      ["", "GRAUTE", function (a, b) { caixa(D, a + 2, b, 5, 5, "#4a4a4a", 0.32); }], ["", "FERRO", function (a, b) { ferro(D, a, b + 2.5, a + 9, b + 2.5); }], ["", "BOCA DE VISITA", function (a, b) { caixa(D, a + 3, b + 0.5, 3, 4, LAR, 0.9); }], ["", "TELA DE AMARRAÇÃO", function (a, b) { ferro(D, a, b + 2.5, a + 9, b + 2.5, 0.7, TD() ? TD().COR : null); }], ["", "PAREDE QUE ENTRA", function (a, b) { caixa(D, a, b, 9, 5, "#c9c9c9", 0.7); }]]
      .concat(p.paredes.some(function (w) { return arr(w.pag.vergas).some(function (v) { return v.modo === "concreto"; }); }) ? [["", "VIGA DE CONCRETO", function (a, b) { caixa(D, a, b, 9, 5, "#9aa3ad", 0.6, 0.35); }]] : [])
      .concat(Object.keys(PL().CORES).filter(function (t) { return p.paredes.some(function (w) { return w.pag.pecas.some(function (b) { return tipoPeca(b) === t; }); }); }).map(function (t) { var C = cor(t); return ["", { inteiro: "INTEIRO", meio: "MEIO", "amarracao-l": "CANTO", "amarracao-t": "AMARRAÇÃO EM T", compensador: "COMPENSADOR", cortado: "CORTADO", canaleta: "CANALETA COM GRAUTE", "canaleta-j": "CANALETA J (O TRAÇO É A ABA BAIXA, ONDE A LAJE APOIA)" }[t] || t.toUpperCase(), function (a, b) { caixa(D, a, b, 9, 5, C.cor, C.op, 0.25); marca(D, a, b, 9, 5, C.marca); }]; }))
      .forEach(function (e) { var w = 12 + AP().largTexto(e[1], h) + 6; if (x + w > ar.x + ar.w - 2) { x = ar.x + 4; y += 7.5; } e[2](x, y); D.texto(x + 11, y + 2.5, e[1], h, { meio: true }); x += w; });
    return { escala: "1:" + pl.es };
  }

  /* ---- DETALHES ---- (cada um numa célula; medidas em cm; k = mm de papel por cm) */
  function V(D, ox, oy, k) {
    function p(x, y) { return [ox + x * k, oy - y * k]; }
    return { p: p, k: k, ret: function (x, y, w, h, f, op, pe, t) { var a = p(x, y + h); caixa(D, a[0], a[1], w * k, h * k, f, op, pe, t); }, lin: function (x1, y1, x2, y2, cam) { var a = p(x1, y1), b = p(x2, y2); D.linha(a[0], a[1], b[0], b[1], cam || "MET-SECUNDARIO"); },
      fe: function (x1, y1, x2, y2, pe) { var a = p(x1, y1), b = p(x2, y2); ferro(D, a[0], a[1], b[0], b[1], pe); }, bola: function (x, y, r) { var a = p(x, y); bola(D, a[0], a[1], r || 0.8); },
      cota: function (x1, y1, x2, y2, off, t) { var a = p(x1, y1), b = p(x2, y2); D.cota(a[0], a[1], b[0], b[1], off, t); }, ch: function (x, y, tx, ty, ls) { var a = p(x, y), b = p(tx, ty); D.chamada(a[0], a[1], b[0], b[1], ls, { h: 2.5 }); },
      conc: function (x, y, w, h) { var a = p(x, y + h); caixa(D, a[0], a[1], w * k, h * k, "#cfd4da", 1, 0.5); }, gr: function (x, y, w, h) { var a = p(x, y + h); caixa(D, a[0], a[1], w * k, h * k, "#4a4a4a", 0.45, 0.13); } };
  }
  /* corte de uma pilha de blocos na espessura: casca de 2,5 cm dos dois lados, juntas de 1 cm */
  function pilha(v, x, y, t, n, graute) { for (var i = 0; i < n; i++) { var b = y + i * 20; v.ret(x, b, t, 1, "#d9d6cf", 1, 0.1); v.ret(x, b + 1, 2.5, 19, "#9a9a9a", 0.45, 0.25); v.ret(x + t - 2.5, b + 1, 2.5, 19, "#9a9a9a", 0.45, 0.25); if (graute) v.gr(x + 2.5, b, t - 5, 20); } }
  function canaleta(v, x, y, t, j, alta, baixa) { var ha = (alta || 19) - 2.5, hb = (baixa || (j ? 11 : 19)) - 2.5; v.ret(x, y, t, 2.5, "#0fa3a3", 0.5, 0.25); v.ret(x, y + 2.5, 2.5, ha, "#0fa3a3", 0.5, 0.25); v.ret(x + t - 2.5, y + 2.5, 2.5, hb, "#0fa3a3", 0.5, 0.25); v.gr(x + 2.5, y + 2.5, t - 5, ha); v.bola(x + 4.6, y + 5); v.bola(x + t - 4.6, y + 5); }
  /* a canaleta J que o projeto usa (a primeira parede que a tiver) e onde a laje dela fica, em cm a partir do pé da peça */
  function jDoProjeto(d) {
    var out = null, semJ = false;
    arr(d.pavs).forEach(function (p) { p.paredes.forEach(function (w) {
      var ap = arr(w.entrada.apoios);
      if (ap.length && !w.pag.canaletaJ) semJ = true;
      if (out || !w.pag.canaletaJ) return;
      var b = w.pag.pecas.filter(function (q) { return q.papel === "canaleta-j"; })[0], u = b && U().unidade(b.u); if (!u) return;
      var a = ap.filter(function (q) { return q.lado === b.lado; })[0] || ap[0];
      out = { alta: Math.round(u.a * 100), baixa: Math.round((u.aBaixo || u.a - 0.05) * 100), laje: Math.round((a.base - b.y) * 1000) / 10, esp: Math.round((a.topo - a.base) * 1000) / 10 };
    }); });
    return { j: out, semJ: semJ };
  }
  function encontroDet(D, ox, oy, k100, fam, tipoT) {
    var A = dep("AlvAssentamento", "./alvassentamento.js"), A3 = dep("AlvAssentamento3D", "./alvassentamento3d.js"), pc = U().familia(fam).pecas, un = U().unidade(pc.inteiro), l = un.l, m = un.c + 0.01, pL = U().unidade(pc["amarracao-l"] || pc.inteiro), La = -l / 2 + pL.c + 2 * m, k = k100;   /* comprimento no módulo: o detalhe típico não pode ter peça cortada */
    var cx = tipoT ? [{ id: "a", cx: 0, cz: 0, L: La * 2, r: 0 }, { id: "b", cx: 0, cz: La / 2, L: La, r: -Math.PI / 2 }] : [{ id: "a", cx: La / 2, cz: 0, L: La, r: 0 }, { id: "b", cx: 0, cz: La / 2, L: La, r: -Math.PI / 2 }];
    var L = A3.paredesDoEstado({ caixas: cx.map(function (q) { return { id: q.id, tipo: "parede", cx: q.cx, cz: q.cz, cy: 1.4, comprimento: q.L, altura: 2.8, espessura: l, rotY: q.r, alvFamilia: fam }; }) }, {}, true, frame, mundo), w = 0;
    var hb = 0; [1, 2].forEach(function (fi, n) {
      if (tipoT) { w = 0; if (n) oy += hb + 13; }
      var x0 = 1e9, x1 = -1e9, z0 = 1e9, bl = []; L.forEach(function (e) { var g = PL().planta(e.c, A.paginar(e.entrada), { fiada: fi }); g.blocos.forEach(function (b) { bl.push(b); b.pts.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); }); }); });
      function T2(q) { return [ox + w + (q[0] - x0) * k, oy + (q[1] - z0) * k]; }
      bl.forEach(function (b) { var C = cor(b.tipo), P4 = b.pts.map(T2); poli(D, P4, C.cor, C.op, 0.25); b.alveolos.forEach(function (a) { poli(D, a.pts.map(T2), "#fff", 1, 0.13); }); if (b.tipo !== "inteiro") { var g = [(P4[0][0] + P4[2][0]) / 2, (P4[0][1] + P4[2][1]) / 2]; D.texto(g[0], g[1], cm(b.c), 2.5, { al: "C", meio: true, cor: "#0D1420" }); } });
      D.texto(ox + w + (x1 - x0) * k / 2, oy - 4, fi === 1 ? "1ª FIADA (ÍMPARES)" : "2ª FIADA (PARES)", 2.5, { al: "C" });
      w += (x1 - x0) * k + 9; hb = (La + l / 2) * k;
    });
  }
  function ladoDet(fam) { var pc = U().familia(fam).pecas, un = U().unidade(pc.inteiro), pL = U().unidade(pc["amarracao-l"] || pc.inteiro); return pL.c + 2 * (un.c + 0.01); }
  function detalhes(c) {
    var fam = c.fam, t = Math.round(U().unidade(U().familia(fam).pecas.inteiro).l * 1000) / 10, dst = [
      ["CANTO EM L: AMARRAÇÃO", function (D, x, y, w, h) { encontroDet(D, x + 5, y + 24, Math.min(82, (w - 19) / 2 / ladoDet(fam)), fam, false); return ["A peça de canto passa numa fiada e a outra parede passa na seguinte.", "Os furos do canto ficam alinhados: levam graute e ferro."]; }],
      ["ENCONTRO EM T: AMARRAÇÃO", function (D, x, y, w, h) { encontroDet(D, x + (w - Math.min((w - 10) / 2 / ladoDet(fam), (h - 46) / 2 / ladoDet(fam)) * 2 * (ladoDet(fam) - 0.07)) / 2, y + 10, Math.min((w - 10) / 2 / ladoDet(fam), (h - 46) / 2 / ladoDet(fam)), fam, true); return ["Na fiada em que a parede entra, a outra se interrompe.", "Na fiada seguinte, a peça de amarração fica no eixo do encontro."]; }],
      ["PONTO DE GRAUTE E BOCA DE VISITA (CORTE)", function (D, x, y, w, h) {
        var v = V(D, x + 26, y + h - 46, 1.3); v.conc(-14, -14, t + 28, 14); pilha(v, 0, 0, t, 3, true); v.lin(-3, 62, t + 3, 64, "MET-FINA"); v.fe(t / 2, -10, t / 2, 74); v.fe(t / 2 + 2, -10, t / 2 + 2, 42); v.fe(t / 2 + 2, -10, t / 2 + 12, -10);
        v.ret(-0.3, 1, 2.9, 10, LAR, 0.9, 0.25); v.cota(-0.3, 1, -0.3, 11, 7, "10"); v.ch(t / 2 + 2, 34, t + 14, 48, ["TRANSPASSE COM A", "ESPERA DA BASE"]); v.ch(t / 2, 58, t + 14, 66, ["FERRO NO CENTRO", "DO FURO"]); v.ch(1, 5, t + 14, 16, ["BOCA DE VISITA", "7,5 x 10 CM NO PÉ"]); v.ch(6, -7, t + 18, -9, ["LAJE OU BALDRAME"]);
        return ["Grautear 24 h ou mais depois de assentar, com o furo limpo e molhado.", "Até 3,00 m de altura com adensamento, em camadas de 40 cm; sem adensar, até 1,60 m, com outra boca de visita na fiada do meio.", "Adensar com haste de 10 a 15 mm, nunca com a armadura. Ver o graute sair na boca e só então tampar."]; }],
      ["VERGA E CONTRAVERGA", function (D, x, y, w, h) {
        var v = V(D, x + 10, y + h - 52, 0.64), W = 120, a = 30, X0 = 45; for (var f = 0; f < 6; f++) for (var q = 0; q < 6; q++) { var bx = q * 40 - (f % 2 ? 20 : 0), by = f * 20; [[0, X0], [X0 + W, 210]].forEach(function (z) { var p0 = Math.max(bx, z[0]), p1 = Math.min(bx + 39, z[1]); if (f === 5 || f === 0) return; if (p1 - p0 > 4) v.ret(p0, by + 1, p1 - p0, 19, "#9a9a9a", 0.28, 0.13); }); }
        [0, 100].forEach(function (yb) { for (var s = X0 - a; s < X0 + W + a - 1; s += 40) v.ret(s, yb + 1, Math.min(39, X0 + W + a - s), 19, "#0fa3a3", 0.5, 0.18); v.fe(X0 - a + 2, yb + 6, X0 + W + a - 2, yb + 6); });
        v.cota(X0 - a, 121, X0, 121, 5, "APOIO"); v.cota(X0, 121, X0 + W, 121, 5, "VÃO"); v.cota(X0 + W, 121, X0 + W + a, 121, 5, "APOIO"); var m = v.p(X0 + W / 2, 60); D.texto(m[0], m[1], "VÃO DA JANELA", 2.5, { al: "C" }); m = v.p(X0 + W / 2, 90); D.texto(m[0], m[1], "VERGA: VER QUADRO", 2.5, { al: "C" }); m = v.p(X0 + W / 2, 28); D.texto(m[0], m[1], "CONTRAVERGA: " + CONSTR, 2.5, { al: "C" });
        return ["Apoio de cada lado: 15 cm até 1,00 m de vão; 30 cm acima disso. Contraverga: 30 cm.", "Verga de duas fiadas ou mais: estribo de um ramo no passo do quadro, com gancho nas duas pontas.", "Escorar a verga até o graute ganhar resistência. Limpar e molhar a canaleta antes de encher."]; }],
      ["CINTA DE RESPALDO E LAJE (CORTE)", function (D, x, y, w, h) {
        /* as alturas são as da J e da laje do projeto; sem nenhuma, o desenho fica com a J genérica 19/11 e laje de 10 */
        var pj = jDoProjeto(c.d), jj = pj.j || { alta: 19, baixa: 11, laje: 11, esp: 10 }, y0 = 41, ls = y0 + jj.laje;
        var v = V(D, x + 16, y + h - 34, 1.55); pilha(v, 0, 0, t, 2, false); v.ret(0, 40, t, 1, "#d9d6cf", 1, 0.1); canaleta(v, 0, y0, t, true, jj.alta, jj.baixa); v.conc(t - 2.5, ls, 48, jj.esp); v.fe(4, ls + 2.5, t + 42, ls + 2.5, 0.4); v.fe(4, ls + 2.5, 4, ls + 7, 0.4);
        v.ch(4.6, y0 + 5, t + 14, 34, ["CANALETA J " + t + "×" + jj.alta + "/" + jj.baixa + " NA BORDA", CONSTR + " CORRIDO"]); v.ch(t + 30, ls + jj.esp / 2, t + 20, Math.max(70, y0 + jj.alta + 8), ["LAJE DE " + String(jj.esp).replace(".", ",") + " CM NO LADO BAIXO"]); return ["Parede interna: canaleta U. Parede de borda: canaleta J, com o lado alto servindo de forma da laje.", "O ferro da laje entra na cinta. A cinta fecha todas as paredes do pavimento. Junção completa e ferragem: folha LAJE, CINTA E CANALETAS."].concat(pj.semJ ? ["ATENÇÃO: há parede de borda sem canaleta J que feche a altura desta laje: conferir o arremate (ver avisos)."] : []); }],
      ["LAJE DE COBERTURA: APOIO DESLIZANTE", function (D, x, y, w, h) {
        var v = V(D, x + 16, y + h - 34, 1.55); pilha(v, 0, 0, t, 2, false); v.ret(0, 40, t, 1, "#d9d6cf", 1, 0.1); canaleta(v, 0, 41, t, false); v.ret(0, 60, t, 1, "#111", 1, 0.1); v.conc(0, 61, 52, 10); v.ch(3, 60.5, t + 14, 48, ["DUAS CAMADAS DE MANTA", "OU TIRA DE NEOPRENE"]); v.ch(t + 24, 66, t + 16, 77, ["LAJE SEM FERRO NA CINTA"]);
        return ["Só no último pavimento: a laje dilata com o sol e desliza sobre a cinta, sem trincar a parede.", "Isolar e ventilar a cobertura. No revestimento, deixar friso na linha da laje."]; }],
      ["ENCUNHAMENTO DA PAREDE DE VEDAÇÃO", function (D, x, y, w, h) {
        var v = V(D, x + 32, y + h - 36, 1.4); pilha(v, 0, 0, t, 3, false); v.ret(0, 60, t, 2.5, "#e0a43a", 0.9, 0.25); v.conc(-18, 62.5, t + 40, 12); v.cota(t, 60, t, 62.5, -6, "2,5"); v.ch(2, 61.2, t + 12, 44, ["ARGAMASSA COM", "EXPANSOR, ATÉ 2,5 CM"]); v.ch(t + 8, 68, t + 14, 81, ["LAJE"]);
        return ["Só na parede sem função estrutural. A estrutural encosta na laje pela cinta.", "Encunhar depois de erguer três pavimentos acima; em casa térrea, 7 dias depois. Não usar tijolo inclinado.", "Vedação encosta na estrutural com tela na junta, sem amarrar bloco."]; }],
      ["FIXAÇÃO DA PORTA (PLANTA)", function (D, x, y, w, h) {
        var v = V(D, x + 8, y + h - 52, 1.55); v.ret(0, 0, 24, t, "#9a9a9a", 0.45, 0.25); v.gr(12, 2.5, 9.5, t - 5); v.bola(17, t / 2); v.ret(24, 0.5, 1.5, t - 1, "#f2c94c", 0.9, 0.18); v.ret(25.5, -0.8, 3.5, t + 1.6, "#a9713d", 0.7, 0.35); v.ret(29, 1, 50, 3.5, "#d7b48a", 0.7, 0.25);
        v.cota(25.5, -0.8, 29, -0.8, -6, "3,5"); v.ch(24.8, t - 1, 30, t + 10, ["ESPUMA DE POLIURETANO", "OU PARAFUSO COM BUCHA"]); v.ch(17, t / 2, 6, t + 10, ["GRAUTE"]); v.ch(50, 2, 54, -10, ["FOLHA DA PORTA"]);
        return ["Vão da parede = folha + dois batentes de 3,5 cm + folga da fixação.", "Batente de madeira: espuma ou parafuso, em três alturas de cada lado. Batente de metal: parafuso com bucha.", "Conferir prumo e esquadro antes de fixar. O batente entra depois da parede pronta."]; }],
      ["ELETRODUTO E CAIXINHA", function (D, x, y, w, h) {
        var v = V(D, x + 12, y + h - 40, 0.68); for (var f = 0; f < 6; f++) for (var q = -1; q < 4; q++) { var bx = q * 40 + (f % 2 ? 20 : 0), p0 = Math.max(0, bx), p1 = Math.min(120, bx + 39); if (p1 - p0 > 4) v.ret(p0, f * 20 + 1, p1 - p0, 19, "#9a9a9a", 0.28, 0.13); } v.conc(-6, 120, 132, 10); v.lin(50, 126, 50, 40, "MET-OCULTA"); v.lin(53, 126, 53, 40, "MET-OCULTA"); v.lin(53, 126, 112, 126, "MET-OCULTA"); v.lin(53, 123, 112, 123, "MET-OCULTA"); v.ret(46, 28, 10, 12, "#1463C7", 0.5, 0.3);
        v.ch(51.5, 84, 132, 92, ["ELETRODUTO NO FURO", "VERTICAL DO BLOCO"]); v.ch(52, 33, 132, 44, ["CAIXINHA 4 x 2 NO BLOCO", "CORTADO NA BANCADA"]); v.ch(100, 124.5, 132, 134, ["NA HORIZONTAL, SÓ PELA LAJE"]);
        return ["Nunca abrir rasgo horizontal nem em diagonal em parede estrutural.", "Eletroduto não ocupa furo com graute. Marcar os pontos na planta da 1ª fiada antes de assentar."]; }],
      ["TUBO DE ÁGUA E ESGOTO: SHAFT (PLANTA)", function (D, x, y, w, h) {
        var v = V(D, x + 8, y + h - 44, 1.1); v.ret(0, 40, 110, t, "#9a9a9a", 0.45, 0.25); v.ret(20, 10, 5, 30, "#e6e9ee", 1, 0.25); v.ret(80, 10, 5, 30, "#e6e9ee", 1, 0.25); v.ret(20, 5, 65, 5, "#e6e9ee", 1, 0.25); [[38, 27, 5], [54, 25, 5], [67, 28, 2.5], [74, 28, 1.6]].forEach(function (q) { var a = v.p(q[0], q[1]); D.circ(a[0], a[1], q[2] * v.k, "MET-SECUNDARIO"); });
        v.ch(100, 45, 92, 62, ["PAREDE ESTRUTURAL:", "NENHUM TUBO DENTRO"]); v.ch(60, 7, 92, -2, ["FECHAMENTO QUE ABRE"]); v.ch(38, 27, 30, -6, ["ESGOTO"]); return ["Prumada e ramal passam em shaft, em parede de vedação (parede hidráulica) ou em enchimento por fora do bloco.", "Onde o tubo atravessa a laje, deixar a passagem na concretagem."]; }],
      ["JUNTA DE CONTROLE (PLANTA)", function (D, x, y, w, h) {
        var v = V(D, x + 12, y + h - 62, 1.5); v.ret(0, 0, 40, t, "#9a9a9a", 0.45, 0.25); v.ret(41.2, 0, 40, t, "#9a9a9a", 0.45, 0.25); v.ret(40, 1.5, 1.2, t - 3, "#e6e9ee", 1, 0.13); v.ret(40, 0, 1.2, 1.5, "#111", 1, 0.1); v.ret(40, t - 1.5, 1.2, 1.5, "#111", 1, 0.1); v.fe(28, t / 2, 53, t / 2); v.ch(40.6, t - 0.5, 52, t + 12, ["SELANTE NAS DUAS FACES"]); v.ch(40.6, 5, 52, -9, ["ISOPOR OU CORTIÇA"]); v.ch(30, t / 2, 34, t + 20, ["BARRA ENGRAXADA NUM LADO"]); v.cota(40, 0, 41.2, 0, -14, "1,2");
        return ["Junta a prumo de 10 a 15 mm, do baldrame à cinta. O selante acompanha o movimento.", "Distância entre juntas: ver o memorial. O revestimento tem friso na mesma linha."]; }],
      ["ASSENTAMENTO E SEQUÊNCIA", function (D, x, y, w, h) {
        var v = V(D, x + 8, y + 32, 1.25); v.ret(0, 0, 39, t, "#ffffff", 1, 0.25); [2.5, 20.8].forEach(function (a) { v.ret(a, 2.5, 15.7, t - 5, "#fff", 1, 0.18); }); [[0, 0, 39, 2.2], [0, t - 2.2, 39, 2.2]].concat(c.parcial ? [] : [[0, 2.2, 2.2, t - 4.4], [36.8, 2.2, 2.2, t - 4.4], [18.4, 2.2, 2.2, t - 4.4]]).forEach(function (q) { v.ret(q[0], q[1], q[2], q[3], "#b59f7a", 0.9, 0.1); }); v.ch(20, t - 1, 46, t - 1, [c.parcial ? "ARGAMASSA SÓ NAS PAREDES" : "ARGAMASSA EM TODA", c.parcial ? "DE FORA DO BLOCO" : "A FACE DO BLOCO"]);
        var e = V(D, x + 14, y + 98, 0.38), nl2 = 5; e.conc(-6, -8, 326, 8);
        for (var f = 0; f < nl2; f++) for (var q = 0; q < 8; q++) { var bx = q * 40 - (f % 2 ? 20 : 0), p0 = Math.max(0, bx), p1 = Math.min(319, bx + 39), dentro = (nl2 - f) * 20 + 20; if (p1 - p0 > 4 && (p1 <= dentro + 20 || p0 >= 319 - dentro - 20 || f === 0)) e.ret(p0, f * 20 + 1, p1 - p0, 19, f === 0 ? "#f2c94c" : "#9a9a9a", f === 0 ? 0.6 : 0.3, 0.13); }
        e.fe(-6, 41, 325, 41, 0.3); e.ch(160, 41, 130, 66, ["LINHA NIVELADA"]); e.ch(20, 70, 60, 112, ["CANTO EM DEGRAU PRIMEIRO"]);
        return ["1. Limpar e nivelar a base; conferir as esperas de ferro com a planta.", "2. Marcar os eixos e assentar os cantos da 1ª fiada, com esquadro.", "3. Completar a 1ª fiada com as bocas de visita e os vãos das portas.", "4. Subir os cantos em degrau; linha em toda fiada; junta de 10 mm.", "5. Passar eletroduto e caixinha junto com a fiada; raspar a sobra de massa dentro dos furos.", "6. Contraverga, vergas e cinta em canaleta.", "7. Limpar os furos, conferir o ferro e grautear 24 h depois.", "8. Montar a laje. Bloco com 21 dias ou mais de fabricado."]; }]
    ];
    return dst;
  }
  function folhaDetalhes(c) {
    var D = c.D, ar = c.geo.area, L = detalhes(c), nc = 4, nl = 3, g = 5, w = (ar.w - 4 - (nc - 1) * g) / nc, h = (ar.h - 18 - (nl - 1) * g) / nl; AP().tituloVista(D, ar.x + 4, ar.y + 2, "DETALHES DE MONTAGEM", "SEM ESCALA, MEDIDAS EM CENTÍMETROS");
    L.forEach(function (d, i) {
      var x = ar.x + 2 + (i % nc) * (w + g), y = ar.y + 16 + Math.floor(i / nc) * (h + g); D.ret(x, y, w, h, "MET-FINA");
      D.circ(x + 6, y + 6, 3.6, "MET-SECUNDARIO"); D.texto(x + 6, y + 6, String(i + 1), 3, { al: "C", meio: true }); AP().quebrar(d[0], 3, w - 16).forEach(function (t, q) { D.texto(x + 12, y + 7 + q * 4.2, t, 3, { peso: 0.2 }); });
      var ls = d[1](D, x, y + 12, w, h - 12) || [], alt = 0; ls.forEach(function (t) { alt += AP().quebrar(t, 2.3, w - 8).length * 3.3 + 0.6; }); var yy = y + h - 2.5 - alt; ls.forEach(function (t) { yy += D.textos(x + 4, yy, [t], 2.3, { wmax: w - 8 }) + 0.6; });
    });
    return { escala: "SEM ESCALA" };
  }

  /* o apoio do quadro é o da canaleta desenhada na elevação (nunca menor que o do cálculo) */
  function apoioDes(c, v) { var ap = v.apoio, p = c.d.pavs[v.pav]; if (p) p.paredes.forEach(function (w) { if (w.id !== v.parede) return; w.pag.vergas.forEach(function (g) { if (g.tipo === "verga" && vergaDe(c.d, p, w, g) === v) ap = Math.max(ap, g.apoio || 0); }); }); return ap; }
  function marcaDe(c, v) { var m = "", p = c.d.pavs[v.pav]; if (p) p.paredes.forEach(function (w) { if (w.id !== v.parede) return; w.pag.vergas.forEach(function (g) { if (g.tipo === "verga" && g.marca && vergaDe(c.d, p, w, g) === v) m = g.marca; }); }); return m || "-"; }
  /* ---- QUADROS ---- */
  function folhaQuadros(c) {
    var D = c.D, ar = c.geo.area, T = D.E.T, q = c.q, x = ar.x + 4, y = ar.y + 2, r = c.d.resultado; AP().tituloVista(D, x, y, "QUADROS DE MATERIAIS E DE RESISTÊNCIA", null); y += 12;
    if (r) {
      D.texto(x, y + 3, "RESISTÊNCIAS POR PAVIMENTO (MPa)", T.marca, { peso: 0.2 }); y += 6; var lr = r.pavimentos.slice().reverse().map(function (p) { return [p.nome.toUpperCase(), br(p.bloco.fbk, 0), br(p.bloco.fpk, 1), br(p.bloco.fpkG, 1), br(p.bloco.fa, 0), br(p.bloco.fgk, 0), br(p.usoMax * 100, 0) + "%"]; });
      D.tabela(x, y, [{ t: "PAVIMENTO", w: 60 }, { t: "BLOCO fbk", w: 32 }, { t: "PRISMA OCO fpk", w: 42 }, { t: "PRISMA CHEIO fpk*", w: 46 }, { t: "ARGAMASSA fa", w: 38 }, { t: "GRAUTE fgk", w: 34 }, { t: "APROVEITAMENTO", w: 42 }], lr, { fs: 2.5, fsc: 2.5, hl: 5 }); y += 6 + lr.length * 5 + 10;
      if (arr(r.vergas).length) {
        D.texto(x, y + 3, "VERGAS", T.marca, { peso: 0.2 }); y += 6; var lv = r.vergas.map(function (v) { return [v.nome, c.d.pavs[v.pav] ? c.d.pavs[v.pav].nome.toUpperCase() : "", marcaDe(c, v), cm(v.vao), v.tipo === "concreto" ? "CONCRETO, h " + cm(v.h) : v.fiadas + (v.fiadas > 1 ? " FIADAS" : " FIADA"), v.barras ? v.barras.texto.replace("φ", "Ø") : "-", v.estribo ? v.estribo.texto.replace("φ", "Ø") : "-", cm(apoioDes(c, v)), br(v.g + v.q, 1), v.ok ? "PASSA" : "NÃO PASSA"]; }), max = Math.floor((ar.h * 0.42) / 5), col = Math.ceil(lv.length / max);
        for (var i = 0; i < Math.min(col, 2); i++) D.tabela(x + i * 300, y, [{ t: "PAREDE", w: 22 }, { t: "PAVIMENTO", w: 38 }, { t: "DESENHO", w: 24 }, { t: "VÃO (cm)", w: 24 }, { t: "TIPO", w: 38 }, { t: "FERRO", w: 28 }, { t: "ESTRIBO", w: 32 }, { t: "APOIO (cm)", w: 28 }, { t: "CARGA (kN/m)", w: 32 }, { t: "RESULTADO", w: 28 }], lv.slice(i * max, (i + 1) * max), { fs: 2.5, fsc: 2.5, hl: 5 });
        if (lv.length > 2 * max) c.avisos.push("Quadro de vergas: " + (lv.length - 2 * max) + " linha(s) não couberam na folha; estão todas no memorial."); y += 6 + Math.min(max, lv.length) * 5 + 10;
      }
    }
    var dir = 300, larg = 152 + c.d.pavs.length * 36; if (r && larg < ar.w - dir - 6) { x += dir; y = ar.y + 14; }
    D.texto(x, y + 3, "MATERIAIS", T.marca, { peso: 0.2 }); y += 6; var ps = c.d.pavs, nomes = Object.keys(q.total.pecas).sort(), cols = [{ t: "ITEM", w: 110 }, { t: "UN", w: 12 }].concat(ps.map(function (p) { return { t: p.nome.toUpperCase(), w: 36 }; })).concat([{ t: "TOTAL", w: 30 }]);
    var ln = nomes.map(function (nm) { return [nm.toUpperCase(), "PÇ"].concat(q.pavs.map(function (p) { return String(p.pecas[nm] || 0); })).concat([String(q.total.pecas[nm])]); });
    [["ARGAMASSA DE ASSENTAMENTO", "m³", "argamassa", 2], ["GRAUTE NOS FUROS", "m³", "grauteV", 2], ["GRAUTE NAS CANALETAS", "m³", "grauteH", 2], ["ÁREA DE PAREDE (SEM OS VÃOS)", "m²", "area", 1]].concat(q.total.vigaV > 0 ? [["CONCRETO DAS VIGAS SOBRE VÃOS", "m³", "vigaV", 2], ["FÔRMA DAS VIGAS SOBRE VÃOS", "m²", "vigaF", 1]] : []).concat([["PONTOS DE GRAUTE", "UN", "pontos", 0]]).forEach(function (e) { ln.push([e[0], e[1]].concat(q.pavs.map(function (p) { return br(p[e[2]], e[3]); })).concat([br(q.total[e[2]], e[3])])); });
    q.total.acoL.forEach(function (a) { ln.push(["AÇO CA-50 Ø" + String(a.fi).replace(".", ","), "kg"].concat(q.pavs.map(function (p) { var z = p.acoL.filter(function (b) { return b.fi === a.fi; })[0]; return br(z ? z.kg : 0, 1); })).concat([br(a.kg, 1)])); });
    var TE = dep("AlvTela", "./alvtela.js"); if (TE) { var rT = function (l) { return TE.resumo([].concat.apply([], arr(l).map(function (t) { return t.ys.map(function () { return t; }); }))); }, tT = rT([].concat.apply([], ps.map(function (p) { return arr(p.telas); }))); tT.forEach(function (r) { ln.push([TE.nome(r).toUpperCase(), "PÇ"].concat(ps.map(function (p) { var z = rT(p.telas).filter(function (b) { return b.cod === r.cod && b.larg === r.larg; })[0]; return String(z ? z.n : 0); })).concat([String(r.n)])); }); }
    D.tabela(x, y, cols, ln, { fs: 2.5, fsc: 2.5, hl: 6 }); y += 10 + ln.length * 6; D.textos(x, y, ["Quantidades sem perda. Aço: barra do ponto com a altura da parede, a laje e a emenda; vergas e contravergas com o comprimento da canaleta; viga de concreto com a lista de ferros da folha dela; cinta com a canaleta e as dobras dos cantos e encontros."], 2.5, { wmax: larg });
    return { escala: "-" };
  }

  /* ---- CARGAS NA BASE ---- */
  function folhaCargas(c) {
    var D = c.D, ar = c.geo.area, T = D.E.T, tr = c.d.resultado.trechos.filter(function (k) { return k.pav === 0; }), X = [], Z = []; tr.forEach(function (k) { X.push(k.a.x, k.b.x); Z.push(k.a.z, k.b.z); });
    var x0 = Math.min.apply(null, X), z0 = Math.min.apply(null, Z), w = Math.max.apply(null, X) - x0, h = Math.max.apply(null, Z) - z0, mg = 30, W = ar.w - 2 * mg, H = ar.h - 2 * mg - 24, es = ESCALAS.filter(function (e) { return w * 1000 / e <= W && h * 1000 / e <= H; })[0] || 250, k0 = 1000 / es, ox = ar.x + mg + (W - w * k0) / 2, oy = ar.y + 18 + mg + (H - h * k0) / 2;
    AP().tituloVista(D, ar.x + 4, ar.y + 2, "CARGAS DAS PAREDES NA BASE (kN/m, VALORES CARACTERÍSTICOS)", "ESCALA 1:" + es); function P(q) { return [ox + (q.x - x0) * k0, oy + (q.z - z0) * k0]; }
    tr.forEach(function (k) { var a = P(k.a), b = P(k.b), l = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])) || 1, nx = -(b[1] - a[1]) / l * k.t * k0 / 2, ny = (b[0] - a[0]) / l * k.t * k0 / 2; poli(D, [[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]], "#9a9a9a", 0.4, 0.35); });
    var ar4 = [ar.x + 2, ar.y + 16, ar.x + ar.w - 2, ar.y + ar.h - 20], cx = ox + w * k0 / 2, cy = oy + h * k0 / 2;
    tr.forEach(function (k) { var a = P(k.a), b = P(k.b), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], hor = Math.abs(b[0] - a[0]) >= Math.abs(b[1] - a[1]), s = br(k.g + k.q, 1), of = k.t * k0 / 2 + 3.2, q = hor ? [m[0], m[1] + (m[1] >= cy ? of : -of)] : [m[0] + (m[0] >= cx ? 1 : -1) * (k.t * k0 / 2 + AP().largTexto(s, 3) / 2 + 1.5), m[1]]; livreTx(D, q, s, 3, ar4, { passo: 1, cor: "#0F4FA3" }); livreTx(D, hor ? [m[0], m[1] + (m[1] >= cy ? -of : of)] : [m[0] - (m[0] >= cx ? 1 : -1) * (k.t * k0 / 2 + 5), m[1]], k.nome, 2.5, ar4, { passo: 1 }); });
    D.textos(ar.x + 4, ar.y + ar.h - 14, ["Permanente mais variável, sem ponderar. A separação entre as duas e o momento do vento em cada parede estão no memorial, item 7. Somar o peso do baldrame e da fundação."], 2.5, { wmax: ar.w - 8 });
    return { escala: "1:" + es };
  }

  function ferroPadrao(p) { var m = {}; p.paredes.forEach(function (w) { if (w.g && w.g.cfg && w.pts.length) m[w.g.cfg.barras + "Ø" + String(w.g.cfg.bitola).replace(".", ",")] = 1; }); var l = Object.keys(m); return l.length ? ["Furo com graute: " + l.join(" ou ") + ", salvo onde o desenho indicar outro."] : []; }
  /* ---- NOTAS da coluna ---- */
  function notas(c, p) {
    var mat = c.d.entrada.material, b = p ? p.bloco : null, l = [];
    l.push({ titulo: "NOTAS", numerar: true, itens: ["Medidas em centímetros. Conferir na obra antes de cortar bloco.", "Junta de assentamento de 10 mm, na horizontal e na vertical.", "Parede estrutural não recebe rasgo, tubo de água nem corte depois de pronta.", "Toda ferragem e todo graute saem desta folha: ponto fora dela só com o projetista.", "Bloco, argamassa, graute e prisma têm ensaio antes e durante a obra.",
      { t: "Regras de execução tiradas do Caderno de Encargos da SUDECAP (2025) e de Razente (EESC-USP, 2004). Conferir na NBR 16868-2:2020.", cor: VERM }] });
    if (b) l.push({ titulo: "MATERIAIS", itens: [(mat === "concreto" ? "Bloco de concreto" : "Bloco cerâmico estrutural") + " fbk " + br(b.fbk, 0) + " MPa.", "Argamassa de " + br(b.fa, 0) + " MPa. Graute fgk " + br(b.fgk, 0) + " MPa.", "Prisma oco fpk " + br(b.fpk, 1) + " MPa.", "Aço CA-50. Cinta e contraverga: " + CONSTR + " corrido."].concat(ferroPadrao(p)) });
    else if (!c.d.resultado) l.push({ titulo: "MATERIAIS", itens: [{ t: "Resistências a definir: rode o cálculo da alvenaria estrutural.", cor: VERM }] });
    return l;
  }

  /* ================================================================ PAVIMENTO TIPO (27/12/2026, estudo do edifício de alvenaria: oito andares iguais davam oito jogos de folhas)
     Dois andares dividem a folha quando TUDO o que ela mostra é igual: nome e lugar das paredes, blocos, vãos, graute, ferro, vergas, telas, altura e a resistência do bloco.
     ⚠ A assinatura leva o ferro que sai no desenho, não a carga: a carga muda em todo andar e não aparece na folha. Mudou um ferro, o andar sai do grupo e ganha folha própria. */
  function assinaPav(d, p) {
    var nome = {}, t = function (o) { return JSON.stringify(o, function (k, v) { if (k === "id" || k === "vaoId" || k === "c") return typeof v === "number" ? Math.round(v * 1000) / 1000 : undefined; if (typeof v === "number") return Math.round(v * 1000) / 1000; return typeof v === "string" && nome[v] ? nome[v] : v; }); };
    p.paredes.forEach(function (w) { nome[w.id] = w.nome; }); var b = p.bloco || {};
    return t([p.H, p.espLaje, b.fbk, b.fa, b.fgk, b.fpk, p.telas, p.pontos.length]) + p.paredes.slice().sort(function (a, z) { return natural(a.nome, z.nome); }).map(function (w) {
      return t([w.nome, w.familia, w.l, w.f.cx, w.f.cz, w.f.co, w.f.si, w.f.L, w.f.H, w.entrada, w.pag, w.g && w.g.cfg, w.telas, w.pts, w.pag.vergas.map(function (v) { var r = v.tipo === "verga" ? vergaDe(d, p, w, v) : null; return r ? [r.ok, r.tipo, r.fiadas, r.h, r.apoio, r.barras, r.pele, r.estribo, r.ancoragem && r.ancoragem.dobra, r.viga && [r.viga.ap, r.viga.contato, arr(r.viga.posicoes).map(function (q) { return [q.phi, q.qtd, q.comprimentoCm, q.s]; })]] : 0; })]);
    }).join("|");
  }
  function nomeTipo(l) {
    var n = l.length, o = l.map(function (p) { var m = /^(\d+)º pavimento$/i.exec(p.nome); return m ? Number(m[1]) : null; }); if (n === 1) return l[0].nome;
    if (o.every(function (x, i) { return x != null && (!i || x === o[i - 1] + 1); })) return "pavimento tipo (" + o[0] + "º " + (n > 2 ? "ao" : "e") + " " + o[n - 1] + "º)";
    var s = l.slice(0, -1).map(function (p) { return p.nome; }).join(", ") + " e " + l[n - 1].nome; return "pavimento tipo (" + (s.length > 44 ? n + " iguais, de " + l[0].nome + " a " + l[n - 1].nome : s) + ")";
  }
  /* → um por folha: o andar que serve de modelo, com o nome do grupo e `iguais` = os andares que ele representa */
  function pavsTipo(d, ps) {
    var g = {}, o = []; ps.forEach(function (p) { var k = assinaPav(d, p); if (g[k]) g[k].push(p); else { g[k] = [p]; o.push(g[k]); } });
    return o.map(function (l) { var c = {}; Object.keys(l[0]).forEach(function (k) { c[k] = l[0][k]; }); c.nome = nomeTipo(l); c.iguais = l; return c; });
  }

  /* ================================================================ O CADERNO */
  function gerar(d, op) {
    op = op || {}; var A = AP(), P = PR(), avisos = arr(d && d.avisos).slice(); if (!d || !d.ok) return { ok: false, folhas: [], avisos: avisos.length ? avisos : ["Sem parede para desenhar."] };
    if (!A || !P) return { ok: false, folhas: [], avisos: ["O motor de pranchas não carregou."] };
    var E = A.estilo(op.padrao), geo = P.geometria(fmtDe(op), "paisagem", "RA"), ps = d.pavs.filter(function (p) { return p.paredes.length; }), q = quantidades(d), defs = [], c0 = { d: d, q: q, geo: geo, avisos: avisos, fam: ps[0].paredes[0].familia, parcial: !!(d.entrada.opcoes && d.entrada.opcoes.argamassa === "parcial") };
    var vgs = []; try { vgs = AR() ? AR().vergas(d) : []; } catch (e) { avisos.push("O detalhamento das vergas não saiu: " + (e && e.message)); }
    /* op.porPavimento: um jogo por andar mesmo que iguais (o teste compara os dois) */
    (op.porPavimento ? ps : pavsTipo(d, ps)).forEach(function (p) {
      defs.push({ id: "f1-" + p.i, titulo: "1ª FIADA - " + p.nome.toUpperCase(), p: p, fn: function (c) { return folhaFiada(c, p, 1); } }); defs.push({ id: "f2-" + p.i, titulo: "2ª FIADA - " + p.nome.toUpperCase(), p: p, fn: function (c) { return folhaFiada(c, p, 2); } });
      /* a fiada de respaldo só ganha folha quando há canaleta J: sem ela, o respaldo é a mesma canaleta U em toda parede */
      if (p.paredes.some(function (w) { return w.pag.canaletaJ; })) defs.push({ id: "fr-" + p.i, titulo: "FIADA DE RESPALDO - " + p.nome.toUpperCase(), p: p, fn: function (c) { return folhaFiada(c, p, "respaldo"); } });
      var pl = planejarElev(c0, p); pl.folhas.forEach(function (f, i) { defs.push({ id: "el-" + p.i + "-" + i, titulo: "ELEVAÇÕES - " + p.nome.toUpperCase(), p: p, fn: function (c) { return folhaElev(c, p, pl, i); } }); });
    });
    if (vgs.length) AR().folhasVergas(vgs, fmtDe(op)).forEach(function (f) { defs.push(f); });
    /* a armação da laje (27/12/2026, pedido do Rogério): o que não fechou entra nos avisos e sai marcado no desenho */
    var LD = dep("AlvLajeDes", "./alvlajedes.js"), LC = dep("AlvLaje", "./alvlaje.js"); if (LD && LC && arr(d.entrada.lajes).length) try { var rl = op.laje || LC.calcular(d.entrada, op.lajeOpcoes); LD.folhas(rl, fmtDe(op)).forEach(function (f) { defs.push(f); }); arr(rl.avisos).forEach(function (t) { avisos.push(t); }); } catch (e) { avisos.push("A armação da laje não saiu: " + (e && e.message)); }
    defs.push({ id: "det", titulo: "DETALHES DE MONTAGEM", fn: folhaDetalhes }); if (DL()) defs.push({ id: "detlaje", titulo: "LAJE, CINTA E CANALETAS", fn: function (c) { return DL().folha(c, { caixa: caixa, poli: poli, ferro: ferro, bola: bola, jDoProjeto: jDoProjeto, CONSTR: CONSTR }); } }); if (TD() && ps.some(function (p) { return arr(p.telas).length; })) defs.push({ id: "tela", titulo: "TELA DE AMARRAÇÃO", fn: function (c) { return TD().folha(c, { caixa: caixa, poli: poli, ferro: ferro }); } }); defs.push({ id: "quadros", titulo: "QUADROS DE MATERIAIS", fn: folhaQuadros }); if (d.resultado && arr(d.resultado.trechos).length) defs.push({ id: "cargas", titulo: "CARGAS NA BASE", fn: folhaCargas });
    /* a fundação escolhida na aba (27/12/2026): sai logo no começo, porque é o que se executa primeiro */
    if (FD() && op.fundacao && op.fundacao.quant) defs.unshift({ id: "fund", titulo: "FUNDAÇÃO", fn: function (c) { c.fund = op.fundacao; c.acoLista = dt && dt.ok ? AR().pesoFund(dt) : null; return FD().folha(c, { caixa: caixa, poli: poli, ferro: ferro, bola: bola, livreTx: livreTx }); } });
    /* logo depois da planta da fundação, a armação dela barra a barra (js/alvfundacaodet.js), com as esperas dos furos grauteados */
    var dt = AR() && op.fundacao && op.fundacao.quant ? detalheFund(d, op.fundacao, avisos) : null; if (dt) defs.splice.apply(defs, [FD() ? 1 : 0, 0].concat(AR().folhasFundacao(dt, fmtDe(op))));
    c0.obraPadrao = d.entrada.obra; var saida = folhasDe(defs, c0, op, { id: "alvcaderno", nome: "Alvenaria estrutural - caderno de montagem", codigo: "EST-ALV", notas: notas }); saida.quant = q; return saida;
  }
  function detalheFund(d, R, avisos) { var X = dep("AlvFundacaoDet", "./alvfundacaodet.js"), dt = null; if (!X || !AR()) return null; try { dt = X.detalhar(R, { esperas: AR().esperas(d) }); } catch (e) { avisos.push("O detalhamento da fundação não saiu: " + (e && e.message)); return null; } dt.avisos.forEach(function (t) { avisos.push(t); }); return dt; }
  /* a folha do desenho de armação usa as penas EST-*, que já são as do DXF */
  function camadasDe(E) { var o = {}; Object.keys(E.camadas).forEach(function (k) { o[k] = /^EST-/.test(k) ? k : "EST-LINHA-FINA"; }); return o; }
  /* O TAMANHO DA FOLHA (27/12/2026, pedido do Rogério: "gerar a prancha nas folhas A1, A0, A2"). op.formato = A0 | A1 | A2 | auto; sem nada, A1.
     ⚠ Em A2 algumas folhas não cabem: o texto sai da área ou cai em cima de outro. Essa folha sobe sozinha para o tamanho seguinte e o caderno avisa;
     folha ilegível no tamanho pedido não serve na obra. Automático: a menor folha que mantém a escala do A1; a planta que passa de 1:50 vai para A0. */
  var ORDEM = ["A2", "A1", "A0"];
  function fmtDe(op) { var f = String((op && op.formato) || "A1").toUpperCase(); return ORDEM.indexOf(f) >= 0 ? f : "A1"; }
  function ruim(D, geo) {   /* textos fora da área + pares de textos que se cruzam */
    var a = geo.area, l = [], n = 0, i, j; arr(D.caixas).forEach(function (cx) { var q = cx.p, X = q.map(function (p) { return p[0]; }), Y = q.map(function (p) { return p[1]; }), b = [Math.min.apply(null, X), Math.min.apply(null, Y), Math.max.apply(null, X), Math.max.apply(null, Y)]; if (b[0] < a.x - 1 || b[1] < a.y - 1 || b[2] > a.x + a.w + 1 || b[3] > a.y + a.h + 1) n++; l.push(b); });
    l.sort(function (p, q) { return p[0] - q[0]; }); for (i = 0; i < l.length; i++) for (j = i + 1; j < l.length && l[j][0] < l[i][2] - 0.3; j++) if (Math.min(l[i][3], l[j][3]) - Math.max(l[i][1], l[j][1]) > 0.3 && Math.min(l[i][2], l[j][2]) - l[j][0] > 0.3) n++;
    return n;
  }
  /* as folhas com carimbo e coluna de notas a partir das definições [{ id, titulo, p, fn(c) }]: o caderno e a prancha de contenção (js/alvarrimodes.js) usam a mesma */
  function folhasDe(defs, c0, op, cfg) {
    op = op || {}; var A = AP(), P = PR(); if (!A || !P) return { ok: false, folhas: [], avisos: ["O motor de pranchas não carregou."] }; var E = A.estilo(op.padrao), fmt = fmtDe(op), auto = String(op.formato || "").toLowerCase() === "auto", geos = {}, avisos = c0.avisos = c0.avisos || []; function geoDe(k) { return geos[k] || (geos[k] = P.geometria(k, "paisagem", "RA")); } c0.geo = geoDe(fmt);
    var mede = !!op.depurar || auto || fmt === "A2";
    function desenhar(f, k) { var geo = geoDe(k), D = f.novoD ? f.novoD(mede) : new A.Desenho(E, mede ? [] : null), r = {}, c = {}; Object.keys(c0).forEach(function (k) { c[k] = c0[k]; }); c.D = D; c.geo = geo; try { r = f.fn(c) || {}; } catch (e) { avisos.push("Folha " + f.titulo + ": " + (e && e.message)); D.texto(geo.area.x + 10, geo.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", E.T.titulo, { cor: VERM }); r.erro = true; } return { def: f, D: D, fmt: k, geo: geo, escala: r.escala || "INDICADA", erro: !!r.erro }; }
    function esc1(q) { var m = /1:(\d+)/.exec(String(q.escala)); return m ? Number(m[1]) : 0; }
    var feitas = defs.map(function (f) {
      var a = desenhar(f, fmt), base, p, q; if (fmt === "A1" && !auto) return a;
      if (auto) { q = desenhar(f, "A2"); if (!q.erro && esc1(q) === esc1(a) && ruim(q.D, q.geo) <= ruim(a.D, a.geo)) return q; if (esc1(a) > 50) { q = desenhar(f, "A0"); if (!q.erro && esc1(q) < esc1(a)) return q; } return a; }
      if (fmt === "A2") { base = desenhar(f, "A1"); p = ruim(base.D, base.geo); if (a.erro && !base.erro || ruim(a.D, a.geo) > p || (esc1(a) > 50 && esc1(base) < esc1(a))) { avisos.push("A folha " + f.titulo + " saiu em A1: em A2 ela não fica legível."); return base; } }
      return a;
    });
    var emp = op.empresa && typeof op.empresa === "object" ? op.empresa : null, cod = txt(op.codigo).trim() || cfg.codigo, rev = (txt(op.revisao).trim() || "R00").toUpperCase(), data = txt(op.data).trim() || hoje();
    var pr = P.normalizar({ id: cfg.id, nome: cfg.nome, formato: fmt, orientacao: "paisagem", origem: "alvenaria", carimbo: { modelo: "RA", empresa: emp ? "" : txt(op.empresa), responsavel: txt(op.responsavel), registro: txt(op.registro), titulo: txt(op.tituloProfissional), obra: txt(op.obra || c0.obraPadrao), proprietario: txt(op.proprietario), contratante: txt(op.contratante), local: txt(op.local), codigo: cod, data: data, revisoes: [[rev.replace(/^R/i, "") || "00", "EMISSÃO INICIAL", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: cod + " " + rev }; }) });
    var folhas = feitas.map(function (f, i) {
      var geo = f.geo, F = new A.Desenho(E, null), rot = dois(i + 1), numero = cod + "-" + rot; F.ret(geo.moldura.x, geo.moldura.y, geo.moldura.w, geo.moldura.h, "MET-MOLDURA"); A.colunaNotas(F, geo, cfg.notas(c0, f.def.p)); A.carimbo(F, pr, pr.folhas[i], geo, emp, op.logo || null, rot + "/" + dois(feitas.length));
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + geo.papel.w + 'mm" height="' + geo.papel.h + 'mm" viewBox="0 0 ' + geo.papel.w + " " + geo.papel.h + '" font-family="' + A.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '"><title>' + esc(numero + " - " + f.def.titulo) + '</title><rect width="' + geo.papel.w + '" height="' + geo.papel.h + '" fill="#fff"/><g data-corpo="1">' + f.D.svg() + "</g>" + F.svg() + "</svg>";
      if (/NaN|undefined/.test(svg)) avisos.push("Folha " + numero + ": há valor inválido no desenho.");
      var o = { id: f.def.id, rotulo: rot, numero: numero, titulo: f.def.titulo, formato: f.fmt, escala: f.escala, svg: svg, erro: f.erro }; o.dxf = { familia: "alvenaria", pr: pr, folha: pr.folhas[i], geo: geo, empresa: emp, rotulo: rot + "/" + dois(feitas.length), logo: !!op.logo, padrao: op.padrao || null, camadas: f.def.novoD ? misto(A.PADRAO_ACO.camadas, camadasDe(f.D.E)) : A.PADRAO_ACO.camadas, tituloH: E.T.titulo, codigo: cod };
      if (op.depurar) o.caixasTexto = f.D.caixas; return o;
    });
    return { ok: !folhas.some(function (f) { return f.erro; }), folhas: folhas, avisos: avisos };
  }
  function misto(a, b) { var o = {}; [a, b].forEach(function (q) { Object.keys(q).forEach(function (k) { o[k] = q[k]; }); }); return o; }
  /* cada folha imprime no tamanho dela: página nomeada por formato (o caderno pode misturar A1 e A2) */
  function html(folhas, titulo) {
    var P = PR(), us = {}, cs = "", pr1 = ""; folhas.forEach(function (f) { us[f.formato || "A1"] = 1; }); Object.keys(us).forEach(function (k) { var g = (P && P.FORMATOS[k]) || [841, 594], m = "width:" + g[0] + "mm;height:" + g[1] + "mm"; cs += "@page " + k + "{size:" + g[0] + "mm " + g[1] + "mm;margin:0}"; pr1 += ".f." + k + "{page:" + k + ";" + m + "}.f." + k + " svg{" + m + "}"; });
    return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + esc(titulo || "Caderno de montagem") + '</title><style>' + cs + 'body{margin:0;background:#5b6470;font-family:Arial,Helvetica,sans-serif}.f{background:#fff;margin:14px auto;width:96vw;box-shadow:0 2px 12px rgba(0,0,0,.35)}.f svg{display:block;width:100%;height:auto}.b{position:sticky;top:0;background:#0D1420;color:#fff;padding:8px 14px;display:flex;gap:12px;align-items:center;z-index:2;font-size:14px}.b button{font:inherit;padding:5px 12px;border:0;border-radius:6px;background:#1463C7;color:#fff;cursor:pointer}@media print{.b{display:none}body{background:#fff}.f{margin:0;box-shadow:none;page-break-after:always;overflow:hidden}' + pr1 + '}</style></head><body><div class="b"><b>' +
      esc(titulo || "Caderno de montagem") + "</b><span>" + folhas.length + (folhas.length > 1 ? " folhas " : " folha ") + Object.keys(us).sort().join(" e ") + '</span><button onclick="window.print()">Imprimir ou salvar em PDF</button></div>' + folhas.map(function (f) { return '<div class="f ' + (f.formato || "A1") + '">' + f.svg + "</div>"; }).join("") + "</body></html>";
  }
  var AlvCaderno = { montar: montar, gerar: gerar, pavsTipo: pavsTipo, nomeTipo: nomeTipo, quantidades: quantidades, html: html, folhasDe: folhasDe, CANETA: { caixa: caixa, poli: poli, ferro: ferro, bola: bola, livreTx: livreTx }, tipoPeca: tipoPeca, vergaDe: vergaDe, extremos: extremos, detalheFund: detalheFund };
  global.AlvCaderno = AlvCaderno;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvCaderno;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
