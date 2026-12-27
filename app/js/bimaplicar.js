/* =====================================================================
 * bimaplicar.js (BimAplicar) — ONDE O REVESTIMENTO VAI, O QUE ELE COBRE E A
 * OP QUE GRAVA (24/12/2026, motor PURO, ES5, sem DOM e sem three.js)
 *
 * Pedido do RT da RA: "vai ter a aba que vai mostrar as texturas em uma bola, o
 * usuário vai puxar ela até a parede e automaticamente vai pintar… se quiser
 * muda a altura… ou delimita". Clicar com a ferramenta Pintar, soltar a bola e a
 * barrinha que aparece depois são três telas para a MESMA conta, e ela mora
 * aqui: qual face está sob o cursor, quantos m² vai cobrir e qual op grava.
 *
 * O ALVO (`alvo`) é a face da peça que o raio do cursor tocou. No chão e no teto
 * é o CÔMODO: a laje costuma ser uma só para a casa inteira, e soltar o piso do
 * banheiro nela pintava a sala também. O ambiente entra quando o item tem
 * volume, quando vem da aba das bolas ou quando não há laje por baixo.
 *
 * A PRÉVIA (`previa`) monta a peça como ficaria com a op e devolve só a pele do
 * que ela cobre: o realce e o m² da etiqueta saem da mesma conta do orçamento,
 * com vão descontado e com o que já está por cima recortado.
 *
 *   PURO: alvo(estado, toque, raio, op), op(estado, alvo, item, altura, novoId),
 *         refazer(alvo, muda, novoId), remover(alvo), dados(alvo),
 *         previa(alvo, item, altura, ctx), rotulo(alvo, op)
 *     toque = { id, p: {x, y, z}, dist } | null ; raio = { o: {x,y,z}, d: {x,y,z} }
 *     item  = { material, codigo?, rev? }       ; altura = { de?, ate? } em m da base
 * Teste: node tools/test-bimaplicar.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function BP() { return dep("BimPintar", "./bimpintar.js"); }
  function RC() { return dep("BimRevestCena", "./bimrevestcena.js"); }
  function RV() { return dep("BimRevest", "./bimrevest.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function m2(v) { return (Math.round(num(v, 0) * 100) / 100).toFixed(2).replace(".", ","); }
  function mt(v) { var s = String(Math.round(num(v, 0) * 1000) / 1000).replace(".", ","), i = s.indexOf(","); return i < 0 ? s + ",00" : (s.length - i < 3 ? s + "0" : s); }

  var FOLGA_PISO = 0.3;   /* o contrapiso e a laje podem ficar até 30 cm abaixo ou acima da base do ambiente: o clique ainda é no piso dele */

  function peca(st, id) {
    return arr(st && st.caixas).filter(function (c) { return c && String(c.id) === String(id); })[0] || arr(st && st.platibandas).filter(function (p) { return p && p.ok && String(p.id) === String(id); })[0] || null;
  }
  function dentro(P, x, z) { var d = false, i, j; for (i = 0, j = P.length - 1; i < P.length; j = i++) if (((P[i].z > z) !== (P[j].z > z)) && (x < (P[j].x - P[i].x) * (z - P[i].z) / (P[j].z - P[i].z) + P[i].x)) d = !d; return d; }
  function naPlanta(c, x, z) { return dentro(c.contorno, x, z) && !arr(c.furos).some(function (F) { return F && F.length > 2 && dentro(F, x, z); }); }

  /* o cômodo cujo piso (cursor olhando para baixo) ou teto (para cima) está na frente do que o raio tocou */
  function comodo(st, raio, toque) {
    if (!raio || !raio.o || !raio.d || Math.abs(raio.d.y) < 1e-6) return null;
    var piso = raio.d.y < 0, melhor = null, dist = toque && isFinite(toque.dist) ? toque.dist : Infinity;
    arr(st && st.ambientes).forEach(function (a) {
      var c = a && a.calc; if (!c || !c.contorno || c.contorno.length < 3) return;
      var y = piso ? num(c.base, 0) : num(c.topo, NaN); if (!isFinite(y)) return;
      var t = (y - raio.o.y) / raio.d.y; if (!(t > 1e-6)) return;
      var x = raio.o.x + raio.d.x * t, z = raio.o.z + raio.d.z * t, na = t <= dist + 1e-3 && naPlanta(c, x, z);
      /* a laje fica rente (ou um pouco acima) da base do ambiente: o raio toca nela antes de chegar ao plano do piso */
      if (!na && toque && toque.p && Math.abs(num(toque.p.y, 1e9) - y) <= FOLGA_PISO && naPlanta(c, num(toque.p.x, 0), num(toque.p.z, 0))) { na = true; t = dist; x = toque.p.x; z = toque.p.z; }
      if (na && (!melhor || t < melhor.t)) melhor = { a: a, t: t, p: { x: x, y: y, z: z } };
    });
    if (!melhor) return null;
    /* PARTE DO PISO: em cima de uma parte delimitada, o alvo é ela (camada = o id da parte) */
    var parte = piso ? RC().parteNoPonto(melhor.a, melhor.p.x, melhor.p.z) : "";
    return { tipo: "ambiente", id: melhor.a.id, campo: piso ? "acabPiso" : "acabForro", caixa: melhor.a, p: melhor.p, camada: parte, face: piso ? "topo" : "fundo" };
  }

  /* PORTA E JANELA: o cursor em cima delas vale como a face da parede onde estão, do lado de quem olha. A fachada costuma ter mais vão do que parede
     livre no meio da tela, e a bola solta na janela respondia "aponte para uma parede" a quem estava apontando para uma. */
  function daParede(st, toque, raio) {
    var f = arr(st && st.familias).filter(function (x) { return x && x.host && String(x.id) === String(toque.id); })[0], c = f ? peca(st, f.host.id) : null; if (!c || c.tipo !== "parede") return null;
    var Ar = dep("BimArq", "./bimarq.js"), F = Ar && !c.arco ? Ar.frameDe(c) : null, o = raio && raio.o, d = raio && raio.d, p = toque.p, a, b, t;
    if (F && o && d) {   /* a folha fica no meio da espessura: o ponto vai para o plano da face, senão o lado saía da conta de milímetros */
      a = Ar.aLocal(F, o.x, o.z); b = Ar.aLocal(F, o.x + d.x, o.z + d.z); t = ((a[1] >= 0 ? 1 : -1) * F.t / 2 - a[1]) / (b[1] - a[1]);
      if (isFinite(t) && t > 0) p = { x: o.x + d.x * t, y: o.y + d.y * t, z: o.z + d.z * t };
    }
    return { id: c.id, p: p, dist: toque.dist, vao: f.id };
  }

  /* o que está sob o cursor. op.comodo = no chão e no teto vale o cômodo, mesmo havendo laje. Volta vao = o id da porta ou janela em que o cursor está */
  function alvo(st, toque, raio, op) {
    if (toque && toque.id != null && !peca(st, toque.id)) toque = daParede(st, toque, raio) || toque;
    var P = BP(), c = toque && toque.id != null ? peca(st, toque.id) : null, t = c ? P.tipoDe(c) : null, faces = (t && P.FACES[t]) || [];
    var fd = c && faces.length ? P.faceDoPonto(c, toque.p) : null, deitada = !!fd && P.alturaDaFace(c, fd.face) == null;
    if (!fd || deitada) { var q = comodo(st, raio, toque); if (q && (!fd || (op && op.comodo))) return q; }
    if (!c) return { erro: "Aponte para uma parede, muro, piso, laje, pilar ou viga criada no OrçaPRO." };
    if (!fd) return { erro: (t === "pilar" || t === "viga") && c.material === "aco" ? "Pilar e viga de aço têm acabamento próprio: use Metálica, Acabamento." : "Esta peça não recebe revestimento. Aponte para parede, muro, piso, laje, pilar ou viga." };
    return { tipo: t, id: c.id, face: fd.face, regiao: fd.regiao || 0, camada: fd.camada || "", h: fd.h, u: fd.u, caixa: c, p: toque.p, vao: toque.vao != null ? toque.vao : null };
  }
  /* o alvo de uma face que já se conhece (a barrinha, Propriedades, a aba de delimitar) */
  function alvoDe(st, id, face, camada, regiao) {
    var c = peca(st, id); if (c) return { tipo: BP().tipoDe(c), id: c.id, face: face, regiao: regiao || 0, camada: camada || "", caixa: c };
    var a = arr(st && st.ambientes).filter(function (x) { return x && String(x.id) === String(id); })[0];
    return a ? { tipo: "ambiente", id: a.id, campo: face === "fundo" ? "acabForro" : "acabPiso", caixa: a, camada: face === "fundo" ? "" : (camada || ""), face: face === "fundo" ? "fundo" : "topo" } : null;
  }

  /* ------------------------------------------------ PARTE DO PISO (25/12/2026) */
  function parteDe(q) { return q && q.tipo === "ambiente" && q.camada ? RC().partesDe(q.caixa).filter(function (p) { return String(p.id) === String(q.camada); })[0] || null : null; }
  /* a lista das partes como texto simples (só os campos que o modelo aceita) */
  function copiaPartes(a) {
    return RC().partesDe(a).map(function (p) { var o = { id: String(p.id), material: txt(p.material) }; ["forma", "rev", "codigo"].forEach(function (k) { if (p[k]) o[k] = txt(p[k]); }); return o; });
  }
  function textoRev(rev) { return rev ? JSON.stringify(RV().compacta(rev)) : null; }
  function opPartes(id, lista, mais) {
    var c = mais || {}; c.partesPiso = lista.length ? lista : null;
    return { op: "ajustarAmbiente", id: id, campos: c };
  }
  /* a parte com o material, a receita e o código trocados; a forma e o lugar na pilha ficam */
  function mudarParte(q, muda) {
    var L = copiaPartes(q.caixa), i = -1, k; L.forEach(function (p, n) { if (p.id === String(q.camada)) i = n; });
    if (i < 0) return { erro: "Esta parte do piso não está mais no modelo." };
    var p = L[i];
    if (muda.material != null) p.material = txt(muda.material);
    for (k in { forma: 1, codigo: 1 }) if (muda.hasOwnProperty(k)) { if (muda[k]) p[k] = txt(muda[k]); else delete p[k]; }
    if (muda.hasOwnProperty("rev")) { var r = textoRev(muda.rev); if (r) p.rev = r; else delete p.rev; }
    if (p.forma && !dep("BimDelimita", "./bimdelimita.js").valida(p.forma)) return { erro: "O contorno não pôde ser lido. Refaça a forma." };
    if (muda.topo != null) { L.splice(i, 1); if (muda.topo) L.push(p); else L.unshift(p); }
    return { op: opPartes(q.id, L), camada: p.id };
  }
  /* "SÓ UMA PARTE": o material que acabou de cobrir o piso vira uma parte (ainda do tamanho do piso, para a pessoa desenhar em cima) e o piso
     volta ao que era antes. Uma op só: um Ctrl+Z desfaz. antes = { material, rev } do piso antes de a bola cair; sem ele, o resto fica sem acabamento */
  function opParte(q, antes, codigo, novoId) {
    if (!q || q.erro || q.tipo !== "ambiente" || q.campo !== "acabPiso" || q.camada) return { erro: "Delimitar uma parte vale para o piso de um cômodo." };
    var m = txt(q.caixa.acabPiso).trim(); if (!m) return { erro: "Ponha antes o revestimento no piso." };
    var L = copiaPartes(q.caixa); if (L.length >= 12) return { erro: "Este cômodo já tem 12 partes de piso: apague uma antes." };
    var usado = {}, n = 1, id; L.forEach(function (p) { usado[p.id] = 1; }); while (usado["pp" + n]) n++; id = "pp" + n;
    var nova = { id: id, material: m }, rev = q.caixa.params && q.caixa.params[RC().PARAM.acabPiso], v = RC().volumeDoComodo(q.caixa, "acabPiso");
    if (v && rev) nova.rev = typeof rev === "string" ? rev : JSON.stringify(rev);
    if (codigo) nova.codigo = String(codigo).slice(0, 24);
    antes = antes || {}; var pr = {}; pr[RC().PARAM.acabPiso] = antes.rev || null;
    L.push(nova);
    return { op: opPartes(q.id, L, { acabPiso: antes.material || null, params: pr }), camada: id, onde: "numa parte do piso de " + nomeComodo(q.caixa) };
  }

  function nomeComodo(a) { return txt(a && a.nome).trim() || "ambiente"; }
  /* "na face externa, até 1,10 m" / "no piso de Cozinha" */
  function rotulo(q, r) {
    if (!q) return "";
    if (q.tipo === "ambiente") return (q.camada ? "numa parte do piso de " : (q.campo === "acabPiso" ? "no piso de " : "no teto de ")) + nomeComodo(q.caixa);
    var s = "na " + txt(BP().ROTULO_FACE[q.face] || "face").toLowerCase(), de = r && num(r.de, 0) > 0 ? r.de : null, ate = r && r.ate != null ? r.ate : null;
    if (/^na (fundo|lateral|cabeceira)/.test(s)) s = s.replace(/^na fundo/, "no fundo");
    if (r && r.forma) return s + ", só no contorno delimitado";
    return s + (de != null && ate != null ? ", de " + mt(de) + " a " + mt(ate) + " m" : (ate != null ? ", até " + mt(ate) + " m" : (de != null ? ", de " + mt(de) + " m ao topo" : "")));
  }

  /* o que já está aplicado no alvo: { material, codigo, rev, de, ate, forma, regiao? } ou null */
  function dados(q) {
    if (!q || q.erro) return null;
    if (q.tipo === "ambiente" && q.camada) {
      var pp = parteDe(q), rv = pp ? RC().revDaParte(pp) : null;
      return pp ? { material: txt(pp.material), codigo: txt(pp.codigo), rev: rv ? RV().receita(rv) : null, forma: txt(pp.forma), de: null, ate: null, parte: true } : null;
    }
    if (q.tipo === "ambiente") { var m = txt(q.caixa[q.campo]).trim(), v = RC().volumeDoComodo(q.caixa, q.campo); return m ? { material: m, codigo: "", rev: v ? RV().receita(v.rev) : null } : null; }
    var p = q.camada && q.caixa.revests ? q.caixa.revests[q.face + "|" + q.camada] : null, o = {}, k;
    if (p) { for (k in p) o[k] = p[k]; return o; }
    p = q.caixa.pinturas ? q.caixa.pinturas[q.face + "|" + (q.regiao || 0)] : null; if (!p) return null;
    o = { material: p.material, codigo: p.codigo || "", rev: null, regiao: q.regiao || 0 };
    var cortes = arr(q.caixa.divFaces && q.caixa.divFaces[q.face]); if (q.regiao > 0) o.de = cortes[q.regiao - 1]; if (q.regiao < cortes.length) o.ate = cortes[q.regiao];
    return o;
  }

  /* a camada de cima de uma face (a de maior ordem), ou "" */
  function camadaDe(st, id, face) {
    var c = peca(st, id), R = (c && c.revests) || {}, m = "", o = -Infinity; Object.keys(R).forEach(function (k) { var p = k.split("|"), v = num(R[k].ordem, 0); if (p[0] === face && v >= o) { o = v; m = p[1]; } }); return m;
  }

  function opComodo(q, material, rev) {
    var c = {}, pr = {}; c[q.campo] = material; pr[RC().PARAM[q.campo]] = rev ? JSON.stringify(RV().compacta(rev)) : null; c.params = pr;
    return { op: "ajustarAmbiente", id: q.id, campos: c };
  }
  /* PÔR o material no alvo → { op, camada, trocou, onde } ou { erro } */
  function op(q, item, altura, novoId) {
    if (!q || q.erro) return { erro: (q && q.erro) || "Aponte para a face que vai receber o material." };
    if (!item || !txt(item.material).trim()) return { erro: "Escolha antes o revestimento." };
    altura = altura || {};
    if (q.tipo === "ambiente" && q.camada) { var mp = mudarParte(q, { material: item.material, codigo: item.codigo || "", rev: item.rev || null }); if (mp.erro) return mp; mp.trocou = true; mp.onde = rotulo(q); return mp; }
    if (q.tipo === "ambiente") return { op: opComodo(q, item.material, item.rev), camada: "", trocou: !!txt(q.caixa[q.campo]).trim(), onde: rotulo(q) };
    var r = BP().opAplicar(q.caixa, q.face, item, { regiao: q.regiao, camada: q.camada, de: altura.de, ate: altura.ate }, novoId); if (r.erro) return r;
    r.onde = rotulo(q, r.op); return r;
  }
  /* MUDAR o que já está lá: { material?, codigo?, rev?, de?, ate?, forma?, topo? } (null apaga o campo; topo = na frente ou atrás das outras texturas da face) */
  function refazer(q, muda, novoId) {
    var d = dados(q), k; if (!d) return { erro: "Não há revestimento nesta face para mudar." };
    for (k in (muda || {})) d[k] = muda[k];
    if (q.tipo === "ambiente" && q.camada) { var mp = mudarParte(q, muda || {}); if (mp.erro) return mp; mp.onde = rotulo(q); return mp; }
    if (q.tipo === "ambiente") return { op: opComodo(q, d.material, d.rev), camada: "", onde: rotulo(q) };
    var r = BP().opDelimitar(q.caixa, q.face, { camada: q.camada || null, regiao: q.camada ? null : (q.regiao || 0), material: d.material, codigo: d.codigo, rev: d.rev, de: d.de, ate: d.ate, forma: d.forma, topo: d.topo }, novoId); if (r.erro) return r;
    r.onde = rotulo(q, r.op.op === "lote" ? r.op.ops[1] : r.op); return r;
  }
  function remover(q) {
    if (!dados(q)) return { erro: "Não há pintura nem revestimento neste ponto." };
    if (q.tipo === "ambiente" && q.camada) return { op: opPartes(q.id, copiaPartes(q.caixa).filter(function (p) { return p.id !== String(q.camada); })) };
    if (q.tipo === "ambiente") { var c = {}, pr = {}; c[q.campo] = null; pr[RC().PARAM[q.campo]] = null; c.params = pr; return { op: { op: "ajustarAmbiente", id: q.id, campos: c } }; }
    var o = { op: "removerPintura", id: q.id, face: q.face, regiao: q.camada ? BP().REG_APLIC : (q.regiao || 0) }; if (q.camada) o.camada = q.camada; return { op: o };
  }

  /* o que a op VAI cobrir: { trechos (a pele de cada pedaço, js/bimrevestcena.js), area, onde } ou { erro }. ctx = { vaos: BimEdit.vaosDasParedes(estado), ralos }.
     muda = true: a prévia de refazer() em vez de op() */
  function previa(q, item, altura, ctx, muda) {
    ctx = ctx || {}; if (!q || q.erro) return { erro: (q && q.erro) || "" };
    var C = RC(), P = BP(), L, area = 0, r;
    if (q.tipo === "ambiente" && q.camada) {   /* a parte do piso como ficaria: o m² é o mesmo do orçamento (sem o que está por cima dela) */
      r = muda ? refazer(q, item) : op(q, item, altura); if (r.erro) return r;
      var a2 = comPartes(q.caixa, r.op.campos.partesPiso), ap = C.areasDoPiso(a2);
      if (!ap) return { erro: "O cômodo não está fechado: confira as paredes em volta." };
      ap.partes.forEach(function (z) { if (z.id === String(q.camada)) area = z.area; });
      L = C.trechos({ ambientes: [a2] }, {}, { ralos: ctx.ralos }).filter(function (z) { return z.camada === String(q.camada); });
    } else if (q.tipo === "ambiente") {
      L = C.planoDoComodo(q.caixa, q.campo, ctx.ralos); if (!L) return { erro: "O cômodo não está fechado: confira as paredes em volta." };
      L.limites = q.campo === "acabPiso" && C.partesDe(q.caixa).length ? C.regioesDoPiso(q.caixa, L).resto : [];
      area = RV().regiao(L.poli, L.furos, L.limites).area; L = [L]; r = { onde: rotulo(q) };
    } else {
      r = muda ? refazer(q, item, idPrevia) : op(q, item, altura, idPrevia); if (r.erro) return r;
      var o = r.op.op === "lote" ? r.op.ops[1] : r.op, s = P.simular(q.caixa, o); if (!s) return { erro: "Não deu para aplicar aqui." };
      var so = q.tipo === "platibanda" ? { platibandas: [s.c] } : { caixas: [s.c] }, ac = ctx.vaos && ctx.vaos[q.id] ? ctx.vaos[q.id].aceitos : null;
      L = C.trechos(so, ctx.vaos, { ralos: ctx.ralos }).filter(function (z) { return z.face === q.face && z.camada === s.camada; });
      C.aplicacoes(s.c, ac, { ralos: ctx.ralos }).forEach(function (z) { if (z.face === q.face && z.camada === s.camada) area += z.area; });
    }
    L.forEach(function (z) { z.rev = C.PELE; if (!z.semente) z.semente = 1; });
    return { trechos: L, area: area, onde: r.onde };
  }
  /* A FACE DE FRENTE, para a aba de delimitar (js/bimdelimitaui.js). Tudo na TELA: metros, x da esquerda para a direita de quem olha a face, y da base
     para cima. → { larg, alt, caixa, L, mapa (da forma gravada para a tela), poli, furos, trechos: { cheia, abaixo, acima }, dx, k, M, plano, tinta } ou null.
       cheia  = o revestimento desta aplicação na face INTEIRA, com a mesma semente: a pedra que aparece na aba é a mesma que fica na parede
       abaixo, acima = as outras aplicações da face, como estão
     Os trechos continuam no plano da própria face (js/bimrevestcena.js): x da tela = x do trecho − dx.
     ⚠ PAREDE CURVA: a forma é gravada no eixo, mas a tela mede na FACE: quem digita 2,00 m tem 2,00 m de pedra na parede, não 2,04. */
  function comPartes(a, lista) { var o = {}, k; for (k in a) o[k] = a[k]; if (lista && lista.length) o.partesPiso = lista; else delete o.partesPiso; return o; }

  /* o piso do cômodo visto de cima, para delimitar a parte q.camada. A forma é gravada nas coordenadas do trecho; na tela ela anda até a origem */
  function frentePiso(q, ctx) {
    var C = RC(), D = dep("BimDelimita", "./bimdelimita.js"), d = dados(q), a = q.caixa, base, L, i = -1, out = { cheia: null, abaixo: [], acima: [] }; if (!d) return null;
    base = C.planoDoComodo(a, "acabPiso", ctx.ralos); if (!base) return null;
    L = copiaPartes(a); L.forEach(function (p, n) { if (p.id === String(q.camada)) i = n; }); if (i < 0) return null;
    function doPiso(amb) { return C.trechos({ ambientes: [amb] }, {}, { ralos: ctx.ralos }).filter(function (z) { return z.face === "topo"; }); }
    /* a parte sozinha e inteira: a textura é a mesma que fica no piso (a semente não depende da forma) */
    var so = {}, k; for (k in L[i]) if (k !== "forma") so[k] = L[i][k];
    var sozinha = comPartes(a, [so]); delete sozinha.acabPiso; out.cheia = doPiso(sozinha)[0]; if (!out.cheia) return null;
    /* o piso de baixo (inteiro, sem os recortes) e as outras partes: o que está por cima é desenhado por cima */
    var chao = comPartes(a, []), liso = txt(a.acabPiso).trim();
    if (liso) { var t = doPiso(chao)[0]; if (!t) { t = C.planoDoComodo(a, "acabPiso", ctx.ralos); t.limites = []; t.id = a.id; t.face = "topo"; t.material = liso; t.liso = true; t.rev = C.PELE; t.semente = 1; t.n = 0; } t.camada = ""; t.base = true; out.abaixo.push(t); }
    L.forEach(function (p, n) { if (n === i) return; var sozinha2 = comPartes(a, [p]); delete sozinha2.acabPiso; var z = doPiso(sozinha2)[0]; if (z) out[n < i ? "abaixo" : "acima"].push(z); });
    var bb = [Infinity, Infinity, -Infinity, -Infinity];
    base.poli.forEach(function (p) { bb[0] = Math.min(bb[0], p[0]); bb[1] = Math.min(bb[1], p[1]); bb[2] = Math.max(bb[2], p[0]); bb[3] = Math.max(bb[3], p[1]); });
    function leva(p) { return p.map(function (c) { return [c[0] - bb[0], c[1] - bb[1]]; }); }
    var mapa = { ax: -bb[0], bx: 1, ay: -bb[1], by: 1 };
    return { larg: bb[2] - bb[0], alt: bb[3] - bb[1], caixa: [0, 0, bb[2] - bb[0], bb[3] - bb[1]], mapa: mapa, poli: leva(base.poli), furos: base.furos.map(leva), trechos: out, dx: bb[0], dy: bb[1], y0: 0, L: 0,
             plano: true, comodo: true, curva: false, M: out.cheia.M, tinta: "", formas: D.levar(d.forma ? D.ler(d.forma) || [] : [], mapa), de: null, ate: null };
  }

  function frente(st, q, ctx) {
    ctx = ctx || {}; if (q && !q.erro && q.tipo === "ambiente") return q.camada ? frentePiso(q, ctx) : null;
    if (!q || q.erro || q.tipo === "platibanda") return null;
    var C = RC(), P = BP(), D = dep("BimDelimita", "./bimdelimita.js"), d = dados(q), v = ctx.vaos && ctx.vaos[q.id] ? ctx.vaos[q.id].aceitos : null, b, s, m, r, t; if (!d) return null;
    b = C.baseDaFace(q.caixa, q.face, q.tipo === "parede" ? v : { ralos: ctx.ralos }); if (!b) return null; m = b.m; s = m.plano ? 1 : b.s;
    r = refazer(q, { forma: null, de: null, ate: null }, idPrevia); if (r.erro) return null; t = P.simular(q.caixa, r.op.op === "lote" ? r.op.ops[1] : r.op); if (!t) return null;
    /* os vizinhos do canto continuam: é por eles que a pedra avança ou recua na quina. A peça simulada entra no lugar da verdadeira, uma vez só com esta
       aplicação (inteira) e outra só com as demais: na aba uma não recorta a outra, a de cima é desenhada por cima */
    var meu = t.camada, ord = {}, viz = {}, k, out = { cheia: null, abaixo: [], acima: [] }; arr(q.caixa.uniao && q.caixa.uniao.juntas).forEach(function (j) { viz[j.com] = 1; });
    function com(serve) {
      var x = {}, z; for (z in t.c) x[z] = t.c[z]; x.revests = {};
      for (z in t.c.revests) if (z.split("|")[0] === q.face && serve(z.split("|")[1])) x.revests[z] = t.c.revests[z];
      return C.trechos({ caixas: arr(st && st.caixas).filter(function (c) { return c && viz[c.id]; }).concat([x]) }, ctx.vaos, { ralos: ctx.ralos }).filter(function (y) { return y.id === q.id && y.face === q.face; });
    }
    for (k in t.c.revests) if (k.split("|")[0] === q.face) ord[k.split("|")[1]] = num(t.c.revests[k].ordem, 0);
    out.cheia = com(function (c) { return c === meu; })[0]; if (!out.cheia) return null;
    com(function (c) { return c !== meu; }).forEach(function (z) { out[ord[z.camada] < ord[meu] ? "abaixo" : "acima"].push(z); });
    var esc = m.plano ? 1 : num(m.k, 1), bb = [Infinity, Infinity, -Infinity, -Infinity], y0 = m.plano ? 0 : num(m.y0, 0), X, Y, dx, mapa;
    b.poli.forEach(function (p) { bb[0] = Math.min(bb[0], p[0]); bb[1] = Math.min(bb[1], p[1]); bb[2] = Math.max(bb[2], p[0]); bb[3] = Math.max(bb[3], p[1]); });
    if (m.plano) {
      dx = bb[0]; X = function (x) { return x - bb[0]; }; Y = function (y) { return y - bb[1]; };
      mapa = { ax: m.dx - bb[0], bx: 1, ay: m.dy - bb[1], by: m.vira ? -1 : 1 };
    } else {   /* a parede: do início ao fim do eixo; a ponta que passa do eixo (canto) fica à esquerda do zero */
      dx = -num(m.L, 0) / 2 * esc; X = function (x) { return s > 0 ? x - dx : -dx - x; }; Y = function (y) { return y - y0; };
      mapa = { ax: s > 0 ? 0 : -2 * dx, bx: s > 0 ? esc : -esc, ay: 0, by: 1 };
    }
    function leva(p) { var z = p.map(function (c) { return [X(c[0]), Y(c[1])]; }); return !m.plano && s < 0 ? z.reverse() : z; }
    var poli = leva(b.poli), cx = [Infinity, Infinity, -Infinity, -Infinity]; poli.forEach(function (p) { cx[0] = Math.min(cx[0], p[0]); cx[1] = Math.min(cx[1], p[1]); cx[2] = Math.max(cx[2], p[0]); cx[3] = Math.max(cx[3], p[1]); });
    return { larg: cx[2] - cx[0], alt: cx[3] - cx[1], caixa: cx, mapa: mapa, poli: poli, furos: b.furos.map(leva), trechos: out, dx: dx, dy: m.plano ? bb[1] : 0, y0: y0, L: m.plano ? 0 : -2 * dx, plano: !!m.plano, curva: !!b.W, M: out.cheia.M, tinta: tintaDe(q),
             formas: D.levar(D.ler(d.forma) || [], mapa), de: d.de != null ? d.de : null, ate: d.ate != null ? d.ate : null };
  }
  /* a pintura lisa da face, que aparece onde o revestimento não está: a aba mostra a parede da cor certa */
  function tintaDe(q) { var p = q.caixa.pinturas ? q.caixa.pinturas[q.face + "|0"] : null; return p ? txt(p.material) : ""; }
  /* de volta: as formas da tela → o texto que a op grava ("" = a face inteira) */
  function formaDe(formas, mapa) { var D = dep("BimDelimita", "./bimdelimita.js"); return D.escrever(D.levar(formas, D.inverso(mapa))); }

  function idPrevia(p) { return p + "Previa"; }
  function etiqueta(p) { return m2(p.area) + " m² " + p.onde; }

  var BimAplicar = { opParte: opParte, alvo: alvo, alvoDe: alvoDe, comodo: comodo, dados: dados, camadaDe: camadaDe, op: op, refazer: refazer, remover: remover, previa: previa, frente: frente, formaDe: formaDe, rotulo: rotulo, etiqueta: etiqueta, peca: peca, m2: m2, mt: mt };
  if (typeof module !== "undefined" && module.exports) module.exports = BimAplicar;
  global.BimAplicar = BimAplicar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
