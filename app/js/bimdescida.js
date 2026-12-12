/* =====================================================================
 * bimdescida.js — POSICIONAR DESCIDA (motor PURO, ES5). 03/12/2026.
 *
 * Pedido de cliente: "o programa que calcula onde é o tubo de queda? Está dando no meio da sala". A descida (op condutor do
 * js/bimcobertura.js) nascia no meio ou nas pontas da calha e não havia como a pessoa dizer onde o tubo desce. Aqui:
 *
 *   BimDescida.reposicionar(ops, id, {x,z}, cfg) → { ok, ops, texto, avisos, estado }
 *       o bocal vai para o ponto da calha mais perto do clique; o tubo desce NO PONTO clicado (a até 15 cm da linha da calha desce
 *       direto do bocal; além disso, toco + trecho deitado com caimento). Perto de uma parede o ponto encaixa no eixo dela.
 *       As irmãs da mesma calha ficam onde estão (manual): sem isso o "Rufos, calhas e descidas" as rearranjaria.
 *       O DN de cada descida da calha é refeito pela NBR 10844 com a nova divisão da água (só sobe; nunca diminui).
 *       O tubo do hidro acompanha; com a rede pluvial até a rua já lançada, ela é replanejada no mesmo lote.
 *   BimDescida.nova(ops, calhaId, {x,z}, cfg)   → o mesmo, criando a descida.
 *   BimDescida.automatico(ops, id, cfg)              → tira a marca de posição escolhida de toda a calha.
 *   BimDescida.noMeioDoAmbiente(estado)         → [{id, ambiente}] tubos soltos dentro de ambiente fechado.
 *   BimDescida.paraParede(estado, id, ops, cfg) → o lote que leva a descida à parede mais perto.
 *   BimDescida.bocalLonge(estado)               → [{id, sobra, ponto}] o telhado mudou e a ligação até o tubo ficou mais comprida do que precisa.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, a) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(a); } catch (e) {} } return null; }
  function BC() { return dep("BimCobertura", "./bimcobertura.js"); }
  function BE() { return dep("BimEdit", "./bimedit.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function virg(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function dd(a, b) { var x = a.x - b.x, z = a.z - b.z; return Math.sqrt(x * x + z * z); }
  var IMA_PAREDE = 0.10;      /* o clique a até 10 cm da FACE de uma parede encaixa no eixo dela */
  var NA_CALHA = 0.15;        /* a até isto da linha da calha o tubo desce direto do bocal */
  var MARGEM_PONTA = 0.15;    /* o bocal a pelo menos 15 cm da ponta da calha (o mesmo do arranjo automático) */
  var SOLTO = 0.30;           /* tubo a mais que isto da face da parede, dentro de um ambiente = no meio dele */
  var EXTERNO = /garagem|varanda|quintal|p[aá]tio|deck|jardim|passagem|[aá]rea externa|piscina|calçada|calcada|passeio|terraço|terraco|sacada/i;

  function aplicarOps(ops, mais) { var E = BE(); return E.aplicar(E.sanear(arr(ops).concat(arr(mais)))); }
  function condutor(st, id) { return arr(st && st.condutores).filter(function (c) { return c && String(c.id) === String(id); })[0] || null; }
  function calhaDe(st, id) { return BC().listarCalhas(st).filter(function (c) { return String(c.id) === String(id); })[0] || null; }
  function paredes(st) {
    return arr(st && st.caixas).filter(function (c) { return c && c.tipo === "parede" && num(c.comprimento, 0) > 0 && !(c.faseDemolida && c.faseDemolida !== "Nenhum"); }).map(function (c) {
      var cs = Math.cos(num(c.rotY, 0)), sn = Math.sin(num(c.rotY, 0)), L = num(c.comprimento, 0), h = L / 2, alt = num(c.altura, 0);
      return { id: String(c.id), p1: { x: num(c.cx, 0) - h * cs, z: num(c.cz, 0) + h * sn }, u: { x: cs, z: -sn }, L: L, hw: num(c.espessura, 0) / 2, base: num(c.cy, 0) - alt / 2, topo: num(c.cy, 0) + alt / 2 };
    });
  }
  function naParede(w, p) {
    var dx = p.x - w.p1.x, dz = p.z - w.p1.z, s = Math.max(0, Math.min(w.L, dx * w.u.x + dz * w.u.z)), q = { x: w.p1.x + w.u.x * s, z: w.p1.z + w.u.z * s };
    return { s: s, q: q, face: dd(p, q) - w.hw };
  }
  /* a posição (0..1) na calha mais perto do ponto, com o bocal longe das pontas da calha */
  function naCalha(cal, p) {
    var tot = 0, ac = 0, m = null, ini = 0, pos = 0, limites = [], segs = arr(cal.segs);
    segs.forEach(function (s) { tot += dd(s.a, s.b); });
    if (!(tot > 0)) return null;
    segs.forEach(function (s, i) {
      if (i && dd(segs[i - 1].b, s.a) > 0.05) { limites.push([ini, pos]); ini = pos; }   /* outro trecho contínuo (a calha de beiral em duas arestas opostas são duas linhas) */
      var L = dd(s.a, s.b); pos += L; if (!(L > 0)) return;
      var u = Math.max(0, Math.min(1, ((p.x - s.a.x) * (s.b.x - s.a.x) + (p.z - s.a.z) * (s.b.z - s.a.z)) / (L * L)));
      var d = dd(p, { x: s.a.x + (s.b.x - s.a.x) * u, z: s.a.z + (s.b.z - s.a.z) * u });
      if (!m || d < m.d - 1e-9) m = { d: d, s: ac + u * L, k: limites.length };   /* k = o trecho do segmento mais perto: no começo do 2º, o s é igual ao fim do 1º */
      ac += L;
    });
    limites.push([ini, pos]);
    var fechada = limites.length === 1 && dd(segs[0].a, segs[segs.length - 1].b) <= 0.05;
    if (!fechada) { var l = limites[m.k], mg = Math.min(MARGEM_PONTA, (l[1] - l[0]) / 4); m.s = Math.max(l[0] + mg, Math.min(l[1] - mg, m.s)); }
    var posR = r4(m.s / tot), q = BC().pontoNaCalha(cal, posR);
    return { pos: posR, s: m.s, tot: tot, q: q, d: dd(p, q) };
  }
  /* onde o clique cai de verdade: no eixo da parede (se perto dela) ou no próprio ponto */
  function destino(st, cal, p) {
    var m = null;
    paredes(st).forEach(function (w) { var n = naParede(w, p); if (n.face <= IMA_PAREDE && (!m || n.face < m.n.face)) m = { w: w, n: n }; });
    var na = naCalha(cal, p), naLinha = na && na.d <= Math.max(NA_CALHA, num(cal.largura, 0) / 2);
    if (m && !(naLinha && m.n.face > 0)) { var na2 = naCalha(cal, m.n.q); return { x: r4(m.n.q.x), z: r4(m.n.q.z), na: na2, parede: m.w.id }; }
    if (naLinha) return { x: r4(na.q.x), z: r4(na.q.z), na: na, parede: null };
    return { x: r4(p.x), z: r4(p.z), na: na, parede: null };
  }

  /* o DN pela NBR 10844 das descidas da calha com a água dividida de novo: só sobe */
  function opsDN(st, cal, cfg, avisos) {
    var C = BC(), out = [], NR = dep("HidNormas", "./hidnormas.js"), BI = dep("BimInst", "./biminst.js");
    var lst = arr(st.condutores).filter(function (c) { return c.ok && String(c.calha) === String(cal.id); });
    if (!lst.length || !lst.some(function (c) { return c.dnEf != null; })) return out;   /* calha ainda não dimensionada: o DN sai do cálculo */
    if (!NR) { avisos.erro = "As tabelas da NBR 10844 ainda não carregaram: sem elas o DN não se confere. Espere um instante e clique de novo. Nada foi mudado."; return out; }
    /* V12 (revisão V7, R1): sem a tabela do vento (ap.chuva_inclinada) nenhuma água entra na área das descidas — antes saía calado; agora diz que o DN NÃO foi conferido */
    if (C.kVento && C.kVento() == null) { avisos.push("Tabela do vento (NBR 10844 5.1.5, ap.chuva_inclinada) não carregada: o DN das descidas NÃO foi conferido — pendente. Recarregue as tabelas e rode de novo \"Rufos, calhas e descidas\"."); return out; }
    var sg = C.saidasComoGerador(st, cal); if (!sg) { avisos.push("Há trecho da calha com água e sem descida: rode \"Rufos, calhas e descidas\" para conferir o DN."); return out; }
    cfg = cfg || {};
    var I = null;
    if (fin(Number(cfg.intensidade_mm_h)) && cfg.intensidade_mm_h != null && cfg.fonteIntensidade) I = Number(cfg.intensidade_mm_h);
    else {
      var T = C.periodoCobertura(cal.tipo === "embutida" ? "sem_extravasamento" : cfg.situacao), r = C.intensidadeNBR(cfg.cidade || C.cidadeDaObra(cfg.obra, cfg.cliente).cidade, T, { postoReferencia: cfg.postoReferencia, postoConfirmado: cfg.postoConfirmado });
      I = r.valor_mm_h; if (r.aviso) avisos.push(r.aviso);
    }
    if (I == null) { avisos.push("Sem intensidade de chuva: DN não conferido."); return out; }
    var dm = NR.consulta("ap.condutor_vertical.di_minimo_mm", null, "valor"), dns = BI && BI.MATERIAIS && BI.MATERIAIS.pvc_serie_r ? BI.MATERIAIS.pvc_serie_r.dns : null;
    var H = num(cal.laminaMm, num(cal.altura, 0) * 1000 / 2);
    lst.forEach(function (c) {
      var g = sg[c.id]; if (!g) return;
      var q = I * g.areaInfluencia_m2 / 60, L = c.alturaM + (c.desvioCalc ? c.desvioCalc.bocal.y - c.yTopo : 0);
      var a = C.dnPeloAbaco(q, H, L, { dnsMat: dns, diMin: dm.ok ? num(dm.valor, null) : null }), dn = a ? a.dn : null;
      if (dn != null && c.desvioCalc) { var h = C.dnDoDesvio(q); dn = h == null ? null : Math.max(dn, h); }
      if (dn == null) { avisos.push("A descida " + c.id + " recebe " + virg(q) + " L/min nesta posição e nenhum DN da tabela leva: ponha mais uma descida nesta calha."); return; }
      if (dn > num(c.dnEf, 0)) out.push({ op: "condutor", id: c.id, dn: dn });
    });
    return out;
  }
  /* o tubo do hidro acompanha a descida; a rede até a rua (ap-*) é replanejada */
  function opsHidro(st, calId, avisos, cfg, novoId) {
    var C = BC(), out = [], ids = {}, rua = false, ligada = false;
    function igual(a, b) { return a && b && dd(a, b) < 1e-3 && Math.abs(num(a.y, 0) - num(b.y, 0)) < 1e-3; }
    function poe(o) {   /* o DN do tubo só sobe, e a descida inteira leva o maior (o Dimensionar pode ter subido antes; nada de 100 depois de 150); tubo que não mudou não se regrava */
      var v = ids[o.id], b = o.id.replace(/-(dv|v)$/, "");
      [b, b + "-dv", b + "-v"].forEach(function (x) { if (ids[x] && num(ids[x].dn, 0) > o.dn) o.dn = num(ids[x].dn, 0); });
      if (!(v && num(v.dn, 0) === o.dn && igual(v.p1, o.p1) && igual(v.p2, o.p2))) out.push(o);
    }
    arr(st.instalacoes && st.instalacoes.trechos).forEach(function (t) { ids[String(t.id)] = t; });
    arr(st.condutores).forEach(function (c) {
      if (!c.ok || String(c.calha) !== String(calId) || c.trecho == null) return;
      var tid = String(c.trecho);
      if (!ids[tid] && !ids[tid + "-v"] && !ids[tid + "-dv"]) return;
      if (tid.indexOf(C.PREFIXO + "ap-") === 0) ligada = true;
      if (/^ap-/.test(tid)) { rua = true; return; }
      if (tid.indexOf(C.PREFIXO + "ap-") !== 0) { avisos.push("O tubo " + tid + " desta descida foi lançado à mão no hidro: mova-o junto."); return; }
      var novos = C.trechosDaDescida(c, tid), tem = {};
      novos.forEach(function (o) { tem[o.id] = 1; });
      [tid + "-dv", tid + "-v"].forEach(function (x) { if (ids[x] && !tem[x]) out.push({ op: "apagar", id: x }); });
      novos.forEach(poe);
    });
    var cn = novoId != null ? condutor(st, novoId) : null;
    if (cn && cn.ok && ligada && !rua) {   /* as irmãs já estão no hidro: a nova entra junto */
      var tn = C.PREFIXO + "ap-m-" + cn.id; C.trechosDaDescida(cn, tn).forEach(poe); out.push({ op: "condutor", id: cn.id, trecho: tn });
    }
    if (rua) {
      var HP = dep("HidPluvial", "./hidpluvial.js"), r = null;
      if (!HP) return { erro: "As ferramentas do pluvial ainda não carregaram: espere um instante e clique de novo. Nada foi mudado." };
      try { r = HP ? HP.planejar(st, { avaliarFam: cfg && cfg.avaliarFam, parametros: {} }) : null; } catch (e) { r = null; }
      if (!r || !arr(r.ops).length || !r.ok) return { erro: "A rede pluvial até a rua não se refaz com a descida neste ponto" + (r && r.pendencias && r.pendencias[0] ? ": " + r.pendencias[0].motivo : "") + ". Nada foi mudado." };
      var porD = {}; Object.keys(ids).forEach(function (x) { var k = (x.match(/^ap-d\d+/) || [x])[0]; porD[k] = Math.max(porD[k] || 0, num(ids[x].dn, 0)); });
      r.ops.forEach(function (o) { var v = o.op === "trecho" ? porD[(String(o.id).match(/^ap-d\d+/) || [o.id])[0]] : 0; if (v && v > num(o.dn, 0)) { o = JSON.parse(JSON.stringify(o)); o.dn = v; } out.push(o); });
      avisos.push("A rede pluvial até a rua foi refeita com a nova posição: rode o Dimensionar (ou Corrigir sozinho) para conferir os DN.");
    }
    return { ops: out, rua: rua };
  }
  function montar(ops, primeiras, id, calId, cfg, novoId) {
    var avisos = [], lote = primeiras.slice(), st0 = aplicarOps(ops), cal0 = calhaDe(st0, calId), st = aplicarOps(ops, lote), c = condutor(st, id), cal = calhaDe(st, calId);
    if (!c || !c.ok || !cal) return { ok: false, motivo: "A descida ficou sem calha." };
    if (!(c.alturaM > 0.05)) return { ok: false, motivo: "Neste ponto o desvio chega abaixo do piso: escolha um ponto mais perto da calha." };
    if (cal0 && BC().saidasComoGerador(st0, cal0) && !BC().saidasComoGerador(st, cal)) return { ok: false, motivo: "Assim um trecho da calha fica sem nenhuma descida e a água dele não tem por onde sair. Crie antes outra descida nesse trecho (clique na calha, longe das descidas) ou escolha um ponto no mesmo trecho. Nada foi mudado." };
    lote = lote.concat(opsDN(st, cal, cfg, avisos));
    if (avisos.erro) return { ok: false, motivo: avisos.erro };
    st = aplicarOps(ops, lote);
    var h = opsHidro(st, calId, avisos, cfg, novoId); if (h.erro) return { ok: false, motivo: h.erro };
    lote = lote.concat(h.ops);
    st = aplicarOps(ops, lote); c = condutor(st, id);
    arr(c.avisos).forEach(function (a) { if (!/a dimensionar/.test(a)) avisos.push(a); });
    return { ok: true, ops: lote, estado: st, condutor: c, avisos: avisos, rua: h.rua };
  }
  function irmas(st, c, menos) { return arr(st.condutores).filter(function (o) { return String(o.calha) === String(c.calha) && String(o.id) !== String(menos) && !o.manual; }).map(function (o) { return { op: "condutor", id: o.id, manual: true }; }); }
  function texto(d, c) {
    return (d.parede && (c.desvioCalc || dd(c, d) < 0.03) ? "Descida na parede " + d.parede : "Descida no ponto escolhido") + (c.desvioCalc ? ", com " + virg(c.desvioCalc.comprimento) + " m de desvio sob a calha" : ", direto do bocal") + (c.dnEf != null ? ", DN " + c.dnEf : "");
  }
  /* direto do bocal = só a posição na calha (o tubo acompanha a calha se o telhado mudar); fora da linha = o ponto da pessoa */
  function opLugar(d) { return dd(d, d.na.q) <= NA_CALHA ? { manual: true, direto: true, desvio: null } : { manual: true, direto: null, desvio: { x: d.x, z: d.z } }; }
  function comLugar(o, d) { var l = opLugar(d), k; o.pos = d.na.pos; for (k in l) o[k] = l[k]; return o; }
  function ocupada(st, cal, d, menos) {
    return arr(st.condutores).filter(function (o) { return o && o.ok && String(o.calha) === String(cal.id) && String(o.id) !== String(menos) && Math.abs(num(o.posEf, 0.5) * d.na.tot - d.na.pos * d.na.tot) < 0.20; })[0] || null;
  }
  function reposicionar(ops, id, ponto, cfg) {
    if (!ponto || !fin(ponto.x) || !fin(ponto.z)) return { ok: false, motivo: "Clique um ponto válido." };
    var st = aplicarOps(ops), c = condutor(st, id); if (!c || !c.ok) return { ok: false, motivo: "Não achei a descida (ou a calha dela não existe mais)." };
    var cal = calhaDe(st, c.calha); if (!cal) return { ok: false, motivo: "A calha desta descida não existe mais." };
    var d = destino(st, cal, ponto); if (!d.na) return { ok: false, motivo: "A calha não tem comprimento." };
    var oc = ocupada(st, cal, d, c.id); if (oc) return { ok: false, motivo: "A descida " + oc.id + " já sai deste ponto da calha: escolha um ponto a 20 cm ou mais dela." };
    var r = montar(ops, [comLugar({ op: "condutor", id: c.id }, d)].concat(irmas(st, c, c.id)), c.id, c.calha, cfg);
    if (r.ok) r.texto = texto(d, r.condutor);
    return r;
  }
  function nova(ops, calhaId, ponto, cfg) {
    var st = aplicarOps(ops), cal = calhaDe(st, calhaId); if (!cal) return { ok: false, motivo: "Não achei a calha." };
    var d = destino(st, cal, ponto); if (!d.na) return { ok: false, motivo: "A calha não tem comprimento." };
    var usados = {}, k = 1; arr(st.condutores).forEach(function (o) { usados[String(o.id)] = 1; });
    while (usados["cd-" + cal.id + "-m" + k]) k++;
    var id = "cd-" + cal.id + "-m" + k;
    var oc = ocupada(st, cal, d, id); if (oc) return { ok: false, motivo: "A descida " + oc.id + " já sai deste ponto da calha: escolha um ponto a 20 cm ou mais dela." };
    var r = montar(ops, [comLugar({ op: "condutor", id: id, calha: String(cal.id) }, d)].concat(irmas(st, { calha: cal.id }, id)), id, cal.id, cfg, id);
    if (r.ok) { r.id = id; r.texto = "Nova descida. " + texto(d, r.condutor); }
    return r;
  }
  function automatico(ops, id, cfg) {
    var st = aplicarOps(ops), c = condutor(st, id); if (!c) return { ok: false, motivo: "Não achei a descida." };
    var l = arr(st.condutores).filter(function (o) { return String(o.calha) === String(c.calha) && (o.manual || o.desvio || o.direto); }).map(function (o) { return { op: "condutor", id: o.id, manual: null, desvio: null, direto: null }; });
    var r = montar(ops, l, id, c.calha, cfg); if (r.ok) r.texto = "Posição escolhida retirada: rode \"Rufos, calhas e descidas\" para o arranjo automático.";
    return r;
  }
  /* a descida dona de um elemento (o condutor ou um dos tubos dela no hidro) */
  function donaDe(st, elId) {
    var s = String(elId == null ? "" : elId).replace(/^edit:/, ""), b = s.replace(/-(dv|v)$/, "");
    return arr(st && st.condutores).filter(function (c) { return c && c.ok && (String(c.id) === s || (c.trecho != null && (String(c.trecho) === s || String(c.trecho) === b))); })[0] || null;
  }
  function maisPerto(st, p, raio) {
    var m = null;
    arr(st && st.condutores).forEach(function (c) {
      if (!c || !c.ok) return;
      var d = Math.min(dd(p, c), c.desvioCalc ? dd(p, c.desvioCalc.bocal) : Infinity); if (d <= raio && (!m || d < m.d)) m = { d: d, c: c };
    });
    return m ? m.c : null;
  }
  function calhaPerto(st, p, raio) {
    var m = null;
    BC().listarCalhas(st).forEach(function (cal) { var n = naCalha(cal, p); if (n && n.d <= raio && (!m || n.d < m.d)) m = { d: n.d, cal: cal }; });
    return m ? m.cal : null;
  }
  function dentro(p, P) {
    var r = false, i, j;
    for (i = 0, j = P.length - 1; i < P.length; j = i++) if (((P[i].z > p.z) !== (P[j].z > p.z)) && p.x < (P[j].x - P[i].x) * (p.z - P[i].z) / (P[j].z - P[i].z) + P[i].x) r = !r;
    return r;
  }
  function noMeioDoAmbiente(st) {
    var Ws = paredes(st), out = [];
    arr(st && st.condutores).forEach(function (c) {
      if (!c || !c.ok || !(c.alturaM > 0.05)) return;
      if (Ws.some(function (w) { return naParede(w, c).face <= SOLTO; })) return;
      var a = arr(st.ambientes).filter(function (x) { return x && x.calc && arr(x.calc.contorno).length >= 3 && !EXTERNO.test(String(x.nome || "")) && dentro(c, x.calc.contorno); })[0];
      if (a) out.push({ id: c.id, ambiente: String(a.nome || "ambiente") });
    });
    return out;
  }
  /* o telhado (ou a calha) mudou depois: o bocal não é mais o ponto da calha mais perto do tubo escolhido */
  function bocalLonge(st) {
    var out = [];
    arr(st && st.condutores).forEach(function (c) {
      if (!c || !c.ok || !c.desvioCalc) return;
      var cal = calhaDe(st, c.calha), na = cal && naCalha(cal, c); if (!na) return;
      var sobra = c.desvioCalc.comprimento - na.d; if (sobra > 0.5) out.push({ id: c.id, sobra: r4(sobra), ponto: { x: c.x, z: c.z } });
    });
    return out;
  }
  function paraParede(st, id, ops, cfg) {
    var c = condutor(st, id), cal = c && calhaDe(st, c.calha); if (!cal || !arr(ops).length) return null;
    var ab = [], HR = dep("HidRota", "./hidrota.js"), Ws = paredes(st), y0 = c.yBase, y1 = c.desvioCalc ? c.desvioCalc.bocal.y : c.yTopo, m = null;
    try { ab = HR ? arr(HR.obstaculosDoBim(st, null).aberturas) : []; } catch (e) { ab = []; }
    function noVao(q) { return ab.some(function (a) { if (!a.p1 || !a.p2) return false; var L = dd(a.p1, a.p2) || 1, t = Math.max(0, Math.min(1, ((q.x - a.p1.x) * (a.p2.x - a.p1.x) + (q.z - a.p1.z) * (a.p2.z - a.p1.z)) / (L * L))); return dd(q, { x: a.p1.x + (a.p2.x - a.p1.x) * t, z: a.p1.z + (a.p2.z - a.p1.z) * t }) < 0.20; }); }
    function semParede(q) { var n = 0, y; for (y = y0 + 0.3; y < y1 - 0.5; y += 1) if (!Ws.some(function (w) { return y >= w.base && y <= w.topo && naParede(w, q).face <= 0; })) n++; return n; }
    Ws.forEach(function (w) {
      for (var s = 0.2; s <= w.L - 0.2 + 1e-9; s += 0.25) {
        var q = { x: w.p1.x + w.u.x * s, z: w.p1.z + w.u.z * s }, na = naCalha(cal, q); if (!na || noVao(q)) continue;
        var custo = na.d + dd(q, c) * 0.2 + semParede(q) * 10;
        if (!m || custo < m.custo) m = { custo: custo, q: q };
      }
    });
    if (!m) return null;
    var r = reposicionar(ops, id, m.q, cfg || {});
    return r.ok && !r.rua ? { ok: true, ops: r.ops, texto: r.texto } : null;
  }
  var BimDescida = { reposicionar: reposicionar, nova: nova, automatico: automatico, donaDe: donaDe, maisPerto: maisPerto, calhaPerto: calhaPerto, destino: destino, calhaDe: calhaDe, noMeioDoAmbiente: noMeioDoAmbiente, bocalLonge: bocalLonge, paraParede: paraParede };
  global.BimDescida = BimDescida;
  if (typeof module !== "undefined" && module.exports) module.exports = BimDescida;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
