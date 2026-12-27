/* =====================================================================
 * alvconferir.js — O QUADRO "CONFERIR" DA ALVENARIA ESTRUTURAL QUE LEVA À PEÇA E CONSERTA (motor puro, ES5, Node-testável).
 *
 * Pedido do Rogério (27/12/2026), com a foto do quadro: "ter a opção de ver no 3D ou na planta e a opção de corrigir se for preciso".
 * O cálculo (js/alvestrutural.js) devolve cada aviso e cada erro como FRASE. Aqui a frase vira:
 *   itens(o)  → [{ texto, erro, pecas:[ids], pav, y0, corr:[{ id, rotulo, dica }] }]   (o = { estado, m, r, f, niveis: [{ id, elevacao }] })
 *   ops(o, item, corrId, novoId) → { ok, ops, texto, form, acao, motivo }
 *     ops  = operações do editor (entram num lote só: um Ctrl+Z desfaz);  form = campos do formulário;  acao = comando da janela
 * ⚠ Calcular e gerar documento nunca mudam o desenho; só o clique em Corrigir muda. Onde o conserto é decisão de projeto (viga de
 *   transição, balanço, apoio de verga), não há botão Corrigir: só Ver. Botão que "corrige" sem resolver é pior que nenhum.
 * VERGA QUE NÃO PASSA (27/12/2026, pedido do Rogério com a porta de 3,00 m): o cálculo já tentou a canaleta com todas as fiadas até a laje;
 *   o botão troca por VIGA DE CONCRETO, já dimensionada e com apoio dos dois lados (js/alvvergaconc.js). Só aparece quando a viga passa.
 * Teste: node tools/test-alvconferir.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, a) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(a); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function nBR(s) { return Number(String(s).replace(",", ".")); }

  /* de quem a frase fala. ⚠ O nome da parede se repete na prumada (P1 é a mesma parede em todos os andares, js/alvestrutural.js): quem separa é o nome do pavimento, que vem na frase.
     Vale o nome mais comprido que aparece, senão "11º pavimento" virava "1º pavimento" */
  function pecasDe(o, t) {
    var out = [], m = o.m || {}, ent = m.entrada || {}, pav = null, por = {};
    function poe(id) { id = String(id); if (out.indexOf(id) < 0) out.push(id); }
    Object.keys(m.paredes || {}).forEach(function (id) { var w = m.paredes[id]; (por[w.nome] = por[w.nome] || []).push({ id: id, pav: w.pav }); });
    function qual(l) { var me = l[0], c = 0; if (l.length > 1) l.forEach(function (w) { var n = String((arr(ent.pavimentos)[w.pav] || {}).nome || ""); if (n.length > c && String(t).indexOf(n) >= 0) { c = n.length; me = w; } }); return me; }
    (String(t).match(/\bP\d+\b/g) || []).forEach(function (n) { if (por[n]) { var w = qual(por[n]); poe(w.id); if (pav == null) pav = w.pav; } });
    /* o vão citado: a porta ou a janela entra na seleção junto com a parede dela */
    var vao = /vão de (\d+,\d+) m/.exec(t);
    if (vao && out.length) arr(ent.paredes).forEach(function (w) { if (String(w.id) !== out[0]) return; var c = arr(w.vaos).filter(function (v) { return br(v.x1 - v.x0, 2) === vao[1]; }); if (c.length === 1 && c[0].id != null) poe(c[0].id); });
    var l = /^Laje (.+?): /.exec(t);
    if (l) arr(ent.lajes).forEach(function (q) { if (String(q.nome) !== l[1] && String(q.id) !== l[1]) return; pav = q.pav; if (!/^laje suposta/.test(String(q.id))) poe(q.id); });
    arr(ent.lineares).forEach(function (q) { if (q.nome && t.indexOf(q.nome) === 0 && q.id != null) { poe(q.grupo || q.id); pav = q.pav; } });
    if (!out.length) arr(ent.pavimentos).forEach(function (p, i) {
      if (pav != null && pav !== i) return;
      if (pav == null && t.indexOf(p.nome + ":") !== 0 && t.indexOf("Pavimento " + p.nome + ":") !== 0 && t.indexOf("sobre a laje do " + p.nome + ":") < 0) return;
      pav = i; Object.keys(m.paredes || {}).forEach(function (id) { if (m.paredes[id].pav === i) poe(id); });
    });
    return { ids: out, pav: pav };
  }
  function caixa(o, id) { return arr(o.estado && o.estado.caixas).filter(function (c) { return c && String(c.id) === String(id); })[0] || null; }
  function pavDe(o, i) { return arr(o.m && o.m.entrada && o.m.entrada.pavimentos)[i] || null; }

  function dimCm(v) { var n = Math.round(v * 1000) / 10; return String(n).replace(".", ","); }
  /* a verga de que a frase fala: a parede, o vão e o pavimento */
  function vergaDaFrase(o, t) {
    var m = /[Vv](?:erga do v)?ão de (\d+,\d+) m da parede (P\d+) \((.+?)\): /.exec(t), a = m ? { vao: m[1], nome: m[2], pav: m[3] } : null, k;
    if (!a) { k = /^Parede (P\d+), (.+?), vão de (\d+,\d+) m: /.exec(t); if (!k) return null; a = { vao: k[3], nome: k[1], pav: k[2] }; }
    var pv = arr(o.r && o.r.pavimentos), l = arr(o.r && o.r.vergas).filter(function (v) { return v.nome === a.nome && br(v.vao, 2) === a.vao && pv[v.pav] && pv[v.pav].nome === a.pav; });
    /* duas portas iguais na mesma parede: a frase é uma só para as duas; vale a que ainda não passa */
    return l.filter(function (v) { return !v.ok; })[0] || l[0] || null;
  }
  function correcoes(o, t, ps) {
    var c = [], q, H, P;
    if (/^Verga do vão de/.test(t) && (q = vergaDaFrase(o, t)) && q.vaoId != null && q.proposta && q.proposta.ok) {
      P = q.proposta; H = q.canaleta || {};
      c.push({ id: "vigaconcreto", rotulo: q.tipo === "concreto" ? "Refazer a viga de concreto" : "Trocar por viga de concreto",
        dica: (H.MdLimite && H.Md > H.MdLimite ? "Na canaleta, mais ferro não resolve: o bloco esmaga com " + br(H.MdLimite, 1) + " kN·m e o vão pede " + br(H.Md, 1) + ". " : "") + "Viga de " + dimCm(arrLarg(o, q)) + " x " + dimCm(P.h) + " cm, concreto " + br(P.fck, 0) + " MPa, " + P.barras.texto.replace("φ", "Ø") + " embaixo, com " + dimCm(P.ap) + " cm de apoio de cada lado." });
    }
    if (/a canaleta também passa aqui/.test(t) && (q = vergaDaFrase(o, t)) && q.vaoId != null) c.push({ id: "canaleta", rotulo: "Voltar para canaleta", dica: "Tira a viga de concreto deste vão." });
    if (/não há laje modelada|não há laje\. Sem ela/.test(t)) c.push({ id: "laje", rotulo: "Modelar a laje", dica: "Cria a laje no contorno das paredes deste pavimento, em cima delas." });
    if ((q = /tem (\d+,\d+) m e o pavimento, (\d+,\d+) m: ela não chega à laje/.exec(t))) {
      H = nBR(q[1]); P = nBR(q[2]);
      c.push({ id: "altura", rotulo: (P > H ? "Subir até a laje" : "Baixar até a laje"), dica: "A parede passa de " + q[1] + " m para " + q[2] + " m de altura." });
      c.push({ id: "desmarcar", rotulo: "Não é estrutural", dica: "Tira a parede do cálculo: ela passa a contar como vedação." });
    }
    if ((q = /passa (\d+,\d+) m da altura da laje/.exec(t)) && !(num(o.f && o.f.platibanda, 0) > 0)) c.push({ id: "platibanda", rotulo: "Contar como platibanda", dica: "Põe " + q[1] + " m no campo Platibanda e calcula de novo." });
    if (/sem junta de controle/.test(t) && ps.ids.length) c.push({ id: "junta", rotulo: "Criar a junta", dica: "Divide a parede em duas, separadas, num lugar sem porta, janela nem encontro, na medida do bloco." });
    if (/cm fora do eixo da/.test(t) && ps.ids.length) c.push({ id: "alinhar", rotulo: "Alinhar com a de baixo", dica: "Move a parede para o eixo da parede de baixo." });
    if (/^Vento não considerado|sem velocidade básica V0/.test(t)) c.push({ id: "vento", rotulo: "Informar o vento", dica: "Liga o vento e leva ao campo V0." });
    if (/marcada como externa/.test(t)) return c;
    if (/^Nenhuma parede marcada como|Marque a parede de apoio/.test(t)) c.push({ id: "marcar", rotulo: "Escolher paredes", dica: "Abre a lista de paredes estruturais." });
    if (/trecho de .* a .* m: |fora da tabela/.test(t) && arr(o.f && o.f.fbkLista).length) c.push({ id: "fbk", rotulo: "Deixar o programa escolher o bloco", dica: "Limpa o fbk digitado; o cálculo escolhe o menor bloco que passa." });
    return c;
  }
  function arrLarg(o, v) { var w = arr(o.m && o.m.entrada && o.m.entrada.paredes).filter(function (p) { return String(p.id) === String(v.parede); })[0]; return w ? w.t : 0.14; }
  function itens(o) {
    function um(t, erro) { var p = pecasDe(o, t), v = pavDe(o, p.pav); return { texto: t, erro: !!erro, pecas: p.ids, pav: p.pav, y0: v ? v.y0 : null, corr: correcoes(o, t, p) }; }
    return arr(o.r && o.r.erros).map(function (t) { return um(t, true); }).concat(arr(o.m && o.m.avisos).concat(arr(o.r && o.r.avisos)).map(function (t) { return um(t, false); }));
  }

  /* ================================================================ OS CONSERTOS */
  function rec(m) { return { ok: false, motivo: m }; }
  /* a altura em que a laje entra: a das paredes que somam mais comprimento. ⚠ Não é a da mais alta: uma platibanda de 3,30 m no meio das de 2,80 m punha a laje no ar */
  function alturaComum(L) {
    var g = []; L.forEach(function (c) { var H = num(c.altura, 0), k = g.filter(function (q) { return Math.abs(q.H - H) <= 0.05; })[0]; if (!k) g.push(k = { H: H, L: 0 }); k.L += num(c.comprimento, 0); });
    g.sort(function (a, b) { return b.L - a.L || b.H - a.H; }); return g.length ? g[0].H : 0;
  }
  function modelarLaje(o, it, novoId) {
    var BC = dep("BimContorno", "./bimcontorno.js"), BA = dep("BimArq", "./bimarq.js"), pv = pavDe(o, it.pav); if (!BC || !BA) return rec("O modelador não carregou. Recarregue a página.");
    var ids = Object.keys(o.m.paredes).filter(function (id) { return o.m.paredes[id].pav === it.pav; }), L = ids.map(function (id) { return caixa(o, id); }).filter(Boolean); if (!L.length || !pv) return rec("Não achei as paredes deste pavimento.");
    var ct = BC.contornoDeParedes(o.estado.caixas, ids, { alinhar: "externa" });
    /* as estruturais sozinhas podem não fechar (uma divisória comum no meio): vale o contorno da edificação naquela altura */
    if (!ct.ok) ct = BC.contornoDeParedes(o.estado.caixas, arr(o.estado.caixas).filter(function (c) { return c && c.tipo === "parede" && Math.abs(num(c.cy, 0) - num(c.altura, 0) / 2 - pv.y0) < 0.8; }).map(function (c) { return c.id; }), { alinhar: "externa" });
    if (!ct.ok) return rec("As paredes não fecham um contorno. Desenhe a laje em Arquitetura › Piso.");
    var esp = num(pv.espLaje, 0.10), H = alturaComum(L), ops = [], area = 0, c0 = L[0];
    arr(ct.contornos).forEach(function (k) {
      var cx = BA.lajeContorno(k.pts || k, { espessura: esp, topo: pv.y0 + H + esp }); if (!cx) return;
      if (c0.nivelId != null) cx.nivelId = String(c0.nivelId);
      cx.tipoPiso = "laje"; area += num(cx.area, 0); ops.push({ op: "criar", id: novoId("e"), caixa: BA.paraOp ? BA.paraOp(cx) : cx });
    });
    return ops.length ? { ok: true, ops: ops, texto: "Laje de " + br(esp * 100, 0) + " cm modelada em cima das paredes (" + br(area, 1) + " m²)." } : rec("O contorno das paredes não deu uma laje válida. Desenhe em Arquitetura › Piso.");
  }
  /* o lugar da junta: longe de vão, de encontro e das pontas; os dois lados dentro do limite; e, entre os que servem, o que serra menos bloco */
  function lugarDaJunta(o, id, lim) {
    var W = arr(o.m.entrada.paredes), w = W.filter(function (q) { return String(q.id) === String(id); })[0], A = dep("AlvAssentamento", "./alvassentamento.js"); if (!w) return null;
    var dx = w.b.x - w.a.x, dz = w.b.z - w.a.z, L = Math.sqrt(dx * dx + dz * dz), ux = dx / L, uz = dz / L, ruim = [], FO = 0.6, MIN = 0.8, fam = o.m.paredes[id].familia;
    arr(w.vaos).forEach(function (v) { ruim.push([v.x0 - FO, v.x1 + FO]); });
    arr(o.estado.caixas).forEach(function (c) {
      if (!c || c.tipo !== "parede" || String(c.id) === String(id) || Math.abs(num(c.cy, 0) - num(caixa(o, id).cy, 0)) > 1.5) return;
      var h = num(c.comprimento, 0) / 2, co = Math.cos(num(c.rotY, 0)), si = Math.sin(num(c.rotY, 0));
      if (Math.abs(ux * -si - uz * co) < 0.17) return;   /* paralela */
      [-1, 1, 0].forEach(function (k) {   /* a ponta que encosta; a que atravessa pega pelo cruzamento */
        var x = c.cx + k * h * co - w.a.x, z = c.cz - k * h * si - w.a.z, s = x * ux + z * uz, d = Math.abs(x * uz - z * ux);
        if (k && d <= w.t + 0.1) ruim.push([s - FO, s + FO]);
        if (!k) { var den = ux * -si - uz * co, t = (x * -si - z * co) / den, r = Math.abs((x * uz - z * ux) / den); if (r <= h) ruim.push([t - FO, t + FO]); }
      });
    });
    function custo(L2, v0, v1) { if (!A || !fam) return 0; var r = A.paginar({ id: "j", L: L2, H: 0.61, familia: fam, ini: { tipo: "livre" }, fim: { tipo: "livre" }, interrupcoes: [], fixas: [], vaos: [] }); return r && r.ok ? num(r.custo, 0) : 1e6; }
    var c = []; for (var k = Math.ceil(MIN / 0.05); k * 0.05 <= L - MIN + 1e-9; k++) { var s = r4(k * 0.05); if (!ruim.some(function (q) { return s > q[0] && s < q[1]; })) c.push({ s: s, maior: Math.max(s, L - s) }); }
    if (!c.length) return null;
    var bons = c.filter(function (q) { return q.maior <= lim + 1e-6; }); if (!bons.length) bons = c.sort(function (a, b) { return a.maior - b.maior; }).slice(0, 1);
    bons.sort(function (a, b) { return a.maior - b.maior; }); bons = bons.slice(0, 16); bons.forEach(function (q) { q.c = custo(q.s) + custo(L - q.s); });
    bons.sort(function (a, b) { return a.c - b.c || a.maior - b.maior; }); var m = bons[0];
    return { s: m.s, L: L, x: r4(w.a.x + ux * m.s), z: r4(w.a.z + uz * m.s), resolve: m.maior <= lim + 1e-6 };
  }
  function ops(o, it, corr, novoId) {
    novoId = novoId || function (p) { return (p || "l") + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36); };
    var id = it.pecas[0], c = id != null ? caixa(o, id) : null, q, pv = pavDe(o, it.pav), nome = c && o.m.paredes[id] ? o.m.paredes[id].nome : "";
    if (c && c.fixo && corr !== "desmarcar" && corr !== "laje") return rec("A parede " + nome + " está fixada. Desafixe antes de corrigir.");
    if (corr === "laje") return modelarLaje(o, it, novoId);
    if (corr === "marcar") return { ok: true, acao: "paredes" };
    if (corr === "vento") return { ok: true, form: { ventoAtivo: true }, foco: "v0" };
    if (corr === "fbk") return { ok: true, form: { fbk: "" }, texto: "O programa escolhe o bloco de cada pavimento." };
    if (corr === "platibanda") { q = /passa (\d+,\d+) m/.exec(it.texto); return { ok: true, form: { platibanda: q[1] }, texto: "Platibanda de " + q[1] + " m no cálculo." }; }
    if (!c) return rec("Esta parede não existe mais no desenho. Clique em Calcular.");
    if (corr === "altura") {
      var H = pv.altura, base = num(c.cy, 0) - num(c.altura, 0) / 2, rs = { restricaoSuperior: null, deslocSuperior: 0, alturaNaoConectada: r4(H) };
      if (c.nivelBase != null && c.deslocBase != null) { rs.nivelBase = String(c.nivelBase); rs.deslocBase = c.deslocBase; }
      else if (c.nivelId == null) {   /* parede sem nível (projeto antigo) não aceita altura: entra no nível mais perto e a base fica onde está */
        var nv = null; arr(o.niveis).forEach(function (k) { if (!nv || Math.abs(num(k.elevacao, 0) - base) < Math.abs(num(nv.elevacao, 0) - base)) nv = k; });
        if (!nv) return rec("A parede " + nome + " não está em nenhum nível. Escolha o nível dela nas Propriedades e tente de novo."); rs.nivelBase = String(nv.id); rs.deslocBase = r4(base - num(nv.elevacao, 0));
      }
      return { ok: true, ops: [{ op: "ajustar", id: c.id, campos: { restricoes: rs } }], texto: "Parede " + nome + " com " + br(H, 2) + " m, até a laje.", confere: { H: H, base: base } };
    }
    if (corr === "vigaconcreto" || corr === "canaleta") {
      var vg = it.verga || vergaDaFrase(o, it.texto), VC = dep("AlvVergaConc", "./alvvergaconc.js"), mp; if (!vg || vg.vaoId == null || !VC) return rec("Não achei o vão no cálculo. Clique em Calcular.");
      mp = VC.lerEscolhas(c.graute && c.graute.vergas);
      if (corr === "canaleta") delete mp[vg.vaoId];
      else { if (!vg.proposta || !vg.proposta.ok) return rec("Não achei uma viga de concreto que passe neste vão."); mp[vg.vaoId] = { h: vg.proposta.h, ap: vg.proposta.ap, w: vg.proposta.w, arm: vg.proposta.arm }; }
      return { ok: true, ops: [{ op: "graute", id: c.id, campos: { vergas: VC.gravarEscolhas(mp) } }], texto: corr === "canaleta" ? "O vão da parede " + nome + " voltou para verga em canaleta." : "Viga de concreto de " + dimCm(arrLarg(o, vg)) + " x " + dimCm(vg.proposta.h) + " cm no vão da parede " + nome + ", com " + dimCm(vg.proposta.ap) + " cm de apoio de cada lado." };
    }
    if (corr === "desmarcar") return { ok: true, ops: [{ op: "graute", id: c.id, campos: { ativo: false } }], texto: "Parede " + nome + " fora do cálculo: agora é vedação." };
    if (corr === "alinhar") {
      var i = it.pav, W = o.m.entrada.paredes, w = W.filter(function (k) { return String(k.id) === String(id); })[0], best = null; if (!w) return rec("Não achei a parede no cálculo.");
      var ex = w.b.x - w.a.x, ez = w.b.z - w.a.z, L = Math.sqrt(ex * ex + ez * ez); ex /= L; ez /= L;
      W.forEach(function (v) {
        if (v.pav !== i - 1) return; var vx = v.b.x - v.a.x, vz = v.b.z - v.a.z, M = Math.sqrt(vx * vx + vz * vz); if (Math.abs(ex * vz - ez * vx) / M > 0.05) return;
        var x = v.a.x - (w.a.x + w.b.x) / 2, z = v.a.z - (w.a.z + w.b.z) / 2, d = -x * ez + z * ex, s0 = x * ex + z * ez, s1 = s0 + (vx * ex + vz * ez);
        if (Math.max(s0, s1) < -L / 2 || Math.min(s0, s1) > L / 2 || Math.abs(d) > 0.3) return; if (!best || Math.abs(d) < Math.abs(best)) best = d;
      });
      if (best == null) return rec("Não achei a parede de baixo para alinhar.");
      return { ok: true, ops: [{ op: "mover", id: c.id, cx: r4(c.cx - ez * best), cz: r4(c.cz + ex * best) }], texto: "Parede " + nome + " alinhada com a de baixo (andou " + br(Math.abs(best) * 100, 1) + " cm)." };
    }
    if (corr === "junta") {
      q = /limite aqui é (\d+,\d+) m/.exec(it.texto); var j = lugarDaJunta(o, id, q ? nBR(q[1]) : 6), n = novoId("e");
      if (!j) return rec("Não há lugar para a junta na parede " + nome + ": ela fica a 60 cm de porta, janela e encontro. Mova um vão ou use armadura horizontal nas juntas.");
      return { ok: true, ops: [{ op: "dividir", id: c.id, novo: n, x: j.x, z: j.z }, { op: "vinculoPonta", id: c.id, ponta: "b", solto: true }, { op: "vinculoPonta", id: n, ponta: "a", solto: true }],
        texto: "Junta de controle na parede " + nome + ", a " + br(j.s, 2) + " m da ponta (" + br(j.s, 2) + " + " + br(j.L - j.s, 2) + " m)." + (j.resolve ? "" : " Um dos lados ainda passa do limite: clique de novo nele."), novo: n };
    }
    return rec("Este ponto não tem correção automática.");
  }
  /* a caixa em planta das peças (para centrar a vista) */
  function caixaPlanta(estado, ids) {
    var b = null; arr(estado && estado.caixas).forEach(function (c) {
      if (!c || ids.indexOf(String(c.id)) < 0) return; var h = num(c.comprimento, 0) / 2, t = num(c.espessura, 0) / 2, co = Math.abs(Math.cos(num(c.rotY, 0))), si = Math.abs(Math.sin(num(c.rotY, 0))), ax = h * co + t * si, az = h * si + t * co;
      if (!b) b = { x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9 }; b.x0 = Math.min(b.x0, c.cx - ax); b.x1 = Math.max(b.x1, c.cx + ax); b.z0 = Math.min(b.z0, c.cz - az); b.z1 = Math.max(b.z1, c.cz + az);
    }); return b;
  }
  var X = { itens: itens, ops: ops, pecasDe: pecasDe, lugarDaJunta: lugarDaJunta, alturaComum: alturaComum, caixaPlanta: caixaPlanta };
  global.AlvConferir = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
