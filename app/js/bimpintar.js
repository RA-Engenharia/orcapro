/* =====================================================================
 * bimpintar.js — PINTAR E DIVIDIR FACE do modelador (motor PURO, ES5).
 *
 * Plano do BIM, fase P4, frente D (09/10/2026). "Pintar"
 * põe um MATERIAL numa face da peça sem mudar o tipo dela, e
 * "Dividir face" corta a face em regiões que se pintam separadas (o barrado
 * de azulejo até 1,50 m e a pintura daí para cima). Cada
 * região pintada tem a SUA ÁREA — líquida dos vãos de porta e janela, dos
 * encostos de T/X e do que um pilar unido tirou da face — e entra no
 * orçamento como uma linha em m² (js/orcmodelo.js, bloco "P4").
 *
 * AS OPS (extensão do replay do js/bimedit.js — `BimEdit.estender`):
 *   {op:"pintar", id, face, regiao?, material, codigo?}
 *   {op:"removerPintura", id, face, regiao?}         (sem regiao: a face toda)
 *   {op:"dividirFace", id, face, alturas:[h…]}       (barrado; [] desfaz)
 *   {op:"pintar", id, face, regiao:8, camada, material, codigo?, rev?, de?, ate?, forma?, ordem?}
 *         APLICAÇÃO (24/12/2026): um revestimento POR CIMA da face, com altura e
 *         contorno próprios. Ver "APLICAÇÕES" abaixo.
 *   {op:"removerPintura", id, face, regiao:8, camada}
 *   face: parede "fora" | "dentro" (a face externa/interna da parede);
 *         laje   "topo" | "fundo".
 *   regiao: 0 = a de baixo; com alturas [1,5] a face tem 0 (até 1,50 m
 *         da base) e 1 (de 1,50 m ao topo). Alturas em metros a partir da
 *         base da parede, crescentes, até 8 cortes.
 * Na peça fica só a FONTE (pinturas: {"fora|0": {material, codigo}},
 * divFaces: {fora: [1.5]}) — mapa de valores simples, sem lista dentro de
 * lista na op. A área se calcula onde os vãos são conhecidos (registro de
 * parâmetros, orçamento, tela): `regioes(c, aceitos)`.
 *
 * REGRAS DA CASA: o material é texto (o nome que vai para o orçamento e para
 * o IFC, Pset OrcaPRO_Pintura); a composição (codigo) é opcional — sem ela a
 * linha sai "sem composição" com os m², nunca some. O preço vem da base
 * vigente (regra 3 do js/orcmodelo.js).
 *
 * Teste: node tools/test-p4-paredes.js (grupo [pintar]) e
 *        tools/e2e-bim-p4.js (pintar a face → m² no orçamento).
 * ===================================================================== */
(function (global) {
  "use strict";

  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }
  function AV() { return global.BimAcabVis || (typeof require === "function" ? (function () { try { return require("./bimacabvis.js"); } catch (e) { return null; } })() : null); }
  function PC() { return global.BimPintarCat || (typeof require === "function" ? (function () { try { return require("./bimpintarcat.js"); } catch (e) { return null; } })() : null); }
  function dep(nome, arq) { return global[nome] || (typeof require === "function" ? (function () { try { return require(arq); } catch (e) { return null; } })() : null); }
  function RC() { return dep("BimRevestCena", "./bimrevestcena.js"); }
  function DL() { return dep("BimDelimita", "./bimdelimita.js"); }
  function A() { return global.BimArq || (typeof require === "function" ? (function () { try { return require("./bimarq.js"); } catch (e) { return null; } })() : null); }

  /* materiais de acabamento da RA (nome + cor do desenho). O usuário pode
     digitar outro nome: o que vale para o orçamento é a composição. */
  var MATERIAIS = [
    { id: "pintura-acrilica", rotulo: "Pintura acrílica", cor: "#e4ddcc" },
    { id: "textura", rotulo: "Textura acrílica", cor: "#cdb994" },
    { id: "azulejo", rotulo: "Revestimento cerâmico (azulejo)", cor: "#9ec3d6" },
    { id: "porcelanato", rotulo: "Porcelanato", cor: "#bdb4a5" },
    { id: "pastilha", rotulo: "Pastilha", cor: "#5f9fb6" },
    { id: "pedra", rotulo: "Pedra (granito, ardósia)", cor: "#7b7873" },
    { id: "reboco", rotulo: "Reboco aparente", cor: "#c2baa9" },
    { id: "verniz", rotulo: "Verniz / stain", cor: "#a26f3d" }
  ];
  /* ACABAMENTO VISUAL (19/10/2026, js/bimacabvis.js): a paleta de fachada e de interior (grafite, off-white, concreto aparente,
     ripado, cimentício, pedra, porcelanato amadeirado, tijolinho, metal preto). Cada um tem NOME fixo, cor sRGB e a textura da
     biblioteca que o Realista veste — o mesmo `pintar`, sem um segundo jeito de pôr material na parede. */
  (function () {
    var V = AV(); if (!V) return;
    V.CATALOGO.forEach(function (e) { if (e.grupo === "fachada" || e.grupo === "metal") MATERIAIS.push({ id: e.id, rotulo: e.rotulo, cor: e.cor }); });
  })();
  /* PILAR (27/10/2026): 4 faces nomeadas pelo giro (rotY) do próprio pilar — frente = o lado +w do pilar, direita = +u; o pilar de AÇO tem
     acabamento próprio (js/metalacab.js) e não entra. PLATIBANDA (a do telhado, js/bimcobertura.js): face externa e interna, sem faixas. */
  var FACES = { parede: ["fora", "dentro"], laje: ["topo", "fundo"], pilar: ["frente", "fundo-pilar", "direita", "esquerda"], viga: ["fundo-viga", "lateral-a", "lateral-b", "cabeceira-ini", "cabeceira-fim"], platibanda: ["fora", "dentro"] };
  var ROTULO_FACE = { fora: "Face externa", dentro: "Face interna", topo: "Face superior", fundo: "Face inferior", "fundo-viga": "Fundo da viga", "lateral-a": "Lateral A da viga", "lateral-b": "Lateral B da viga", "cabeceira-ini": "Cabeceira do início", "cabeceira-fim": "Cabeceira do fim", frente: "Face da frente", "fundo-pilar": "Face de trás", direita: "Face da direita", esquerda: "Face da esquerda" };
  function tipoDe(c) { return c && (c.tipo || (c.telhado != null && !c.contorno && !c.tipoBorda ? "platibanda" : null)); }
  function existente(c) { return String(c && c.faseCriada == null ? "" : c.faseCriada).trim().toLowerCase() === "existente"; }
  var OPS = ["pintar", "removerPintura", "dividirFace"];
  var MAX_CORTES = 8;

  function corDe(material) {
    var s = txt(material).toLowerCase(), V = AV(), ac = V ? V.porNome(material) : null;
    if (ac) return ac.cor;
    for (var i = 0; i < MATERIAIS.length; i++) if (MATERIAIS[i].rotulo.toLowerCase() === s || MATERIAIS[i].id === s) return MATERIAIS[i].cor;
    var h = 0; for (var k = 0; k < s.length; k++) h = (h * 31 + s.charCodeAt(k)) % 360;   /* outro nome: uma cor estável pelo nome */
    return "hsl(" + h + ", 35%, 70%)";
  }
  function faceOk(c, face) { var t = tipoDe(c); return !!c && !!FACES[t] && FACES[t].indexOf(face) >= 0 && !((t === "pilar" || t === "viga") && c.material === "aco"); }
  function alturasOk(l) {
    if (!Array.isArray(l) || l.length > MAX_CORTES) return false;
    for (var i = 0; i < l.length; i++) { if (!fin(l[i]) || l[i] <= 0 || l[i] > 30) return false; if (i && !(l[i] > l[i - 1] + 1e-6)) return false; }
    return true;
  }

  /* ------------------------------------------------ APLICAÇÕES (24/12/2026)
     Pedido do RT da RA: "a parede tem 3 metros, mas eu quero pintar ela só até 1,10 m… na hora que aplicar ela vai" e "podendo fazer a textura
     ficar só onde ele delimitou". A aplicação é uma camada POR CIMA da face: a tinta de baixo continua lá (com a área descontada do que a pedra
     cobre) e cada uma guarda a SUA altura (de/ate, metros da base) e o SEU contorno (`forma`, js/bimdelimita.js). `rev` é a receita do
     revestimento com volume (js/bimrevest.js); sem ele a aplicação é lisa (azulejo ou tinta delimitados).
     Fica em c.revests["fora|r12"]; a de `ordem` maior passa por cima das outras (a de baixo é recortada, nunca cobrada duas vezes).
     ⚠ POR QUE `regiao: 8`: a versão anterior do programa aceita a FORMA desta op (regiao até 8) e não a aplica (a face não tem 9 faixas). Com uma op
     de nome novo, a peneira do carregamento (BimEdit.sanear) jogaria a aplicação fora, e salvar lá apagaria a pedra do projeto. */
  var REG_APLIC = 8;
  /* a receita: objeto PLANO de números, textos curtos e booleanos (a nuvem recusa lista dentro de lista) */
  function revOk(v) {
    if (!v || typeof v !== "object" || Array.isArray(v)) return false;
    var ks = Object.keys(v); if (!ks.length || ks.length > 40) return false;
    return ks.every(function (k) { var x = v[k]; return /^[A-Za-z][A-Za-z0-9]{0,23}$/.test(k) && (fin(x) || typeof x === "boolean" || (typeof x === "string" && x.length <= 60)); }) && typeof v.tipo === "string";
  }
  function copiaRev(v) { var r = {}; Object.keys(v).sort().forEach(function (k) { r[k] = v[k]; }); return r; }
  function aplicOk(o) {
    return typeof o.camada === "string" && /^[A-Za-z][A-Za-z0-9_-]{0,31}$/.test(o.camada) && (o.rev == null || revOk(o.rev)) &&
      (o.de == null || (fin(o.de) && o.de >= 0 && o.de <= 100)) && (o.ate == null || (fin(o.ate) && o.ate > 0 && o.ate <= 100)) && !(fin(o.de) && fin(o.ate) && o.ate - o.de < 0.009) &&
      (o.forma == null || (typeof o.forma === "string" && o.forma.length <= 6000 && (!DL() || DL().valida(o.forma)))) && (o.ordem == null || fin(o.ordem));
  }
  function semCamada(R, chave) { var o = {}, k; for (k in (R || {})) if (k !== chave) o[k] = R[k]; return o; }
  function ordens(alvo, face) { var l = []; Object.keys((alvo && alvo.revests) || {}).forEach(function (k) { if (k.split("|")[0] === face) l.push(num(alvo.revests[k].ordem, 0)); }); return l; }
  /* `alvo` = a caixa ou a platibanda. Refazer a mesma camada (outra altura, outro contorno) mantém a ordem dela */
  function aplicarCamada(o, alvo) {
    var k = o.face + "|" + o.camada, m = alvo.revests;
    if (o.op === "removerPintura") { if (!m || !m[k]) return false; delete m[k]; if (!Object.keys(m).length) delete alvo.revests; return true; }
    if (o.op !== "pintar") return false;
    var p = { material: o.material.trim() }, L = ordens(alvo, o.face);
    if (o.codigo != null && String(o.codigo).trim()) p.codigo = String(o.codigo).trim();
    if (o.rev) p.rev = copiaRev(o.rev);
    if (num(o.de, 0) > 0) p.de = r4(o.de);
    if (o.ate != null) p.ate = r4(o.ate);
    if (o.forma) p.forma = o.forma;
    p.ordem = fin(o.ordem) ? o.ordem : (m && m[k] ? num(m[k].ordem, 0) : (L.length ? Math.max.apply(null, L) + 1 : 1));
    (alvo.revests = m || {})[k] = p;
    return true;
  }

  /* ---------------------------------------------------------- forma da op */
  function validaOp(o) {
    if (!o || OPS.indexOf(o.op) < 0) return undefined;
    var idOk = (typeof o.id === "string" && o.id.length > 0) || fin(o.id);
    var faceOk2 = typeof o.face === "string" && ROTULO_FACE.hasOwnProperty(o.face);
    var regOk = o.regiao == null || (fin(o.regiao) && o.regiao >= 0 && o.regiao <= MAX_CORTES && o.regiao === Math.floor(o.regiao));
    if (!idOk || !faceOk2 || !regOk) return false;
    if (o.op === "pintar") return typeof o.material === "string" && o.material.trim().length > 0 && o.material.length <= 80 && (o.codigo == null || ((typeof o.codigo === "string" || fin(o.codigo)) && String(o.codigo).length <= 24)) && (o.camada == null || aplicOk(o));
    if (o.op === "dividirFace") return alturasOk(o.alturas);
    return true;
  }

  /* ------------------------------------------------------------- replay */
  function aplicarOp(o, ctx) {
    if (!o || OPS.indexOf(o.op) < 0 || validaOp(o) !== true) return false;
    var c = ctx && ctx.caixas && ctx.caixas[o.id];
    var plat = !c && ctx && ctx.cob && ctx.cob.plat && ctx.cob.plat[o.id];
    if (plat) return aplicarPlat(o, plat);
    if (!faceOk(c, o.face)) return false;
    if (o.camada != null) return aplicarCamada(o, c);
    var reg = o.regiao == null ? 0 : o.regiao, k = o.face + "|" + reg;
    if (o.op === "pintar") {
      var nCortes = arr(c.divFaces && c.divFaces[o.face]).length;
      if (reg > nCortes) return false;   /* a região não existe (divida a face antes) */
      var p = { material: o.material.trim() };
      if (o.codigo != null && String(o.codigo).trim()) p.codigo = String(o.codigo).trim();
      (c.pinturas = c.pinturas || {})[k] = p;
      return true;
    }
    if (o.op === "removerPintura") {
      var saiuA = 0;   /* sem região: a face toda — as aplicações dela saem junto */
      if (o.regiao == null && c.revests) { Object.keys(c.revests).forEach(function (q) { if (q.split("|")[0] === o.face) { delete c.revests[q]; saiuA++; } }); if (!Object.keys(c.revests).length) delete c.revests; }
      if (!c.pinturas) return saiuA > 0;
      var antes = Object.keys(c.pinturas).length + saiuA;
      Object.keys(c.pinturas).forEach(function (q) { if (o.regiao == null ? q.split("|")[0] === o.face : q === k) delete c.pinturas[q]; });
      if (!Object.keys(c.pinturas).length) delete c.pinturas;
      return antes !== (c.pinturas ? Object.keys(c.pinturas).length : 0);
    }
    /* dividirFace: só parede (a laje não tem barrado) */
    if (c.tipo !== "parede") return false;
    var dv = c.divFaces || {};
    if (!o.alturas.length) delete dv[o.face]; else dv[o.face] = o.alturas.slice();
    if (Object.keys(dv).length) c.divFaces = dv; else delete c.divFaces;
    /* a pintura de uma região que deixou de existir sai junto */
    if (c.pinturas) {
      Object.keys(c.pinturas).forEach(function (q) { var pr = q.split("|"); if (pr[0] === o.face && Number(pr[1]) > o.alturas.length) delete c.pinturas[q]; });
      if (!Object.keys(c.pinturas).length) delete c.pinturas;
    }
    return true;
  }
  /* a platibanda do telhado (ctx.cob.plat[id], js/bimcobertura.js): só a face inteira (regiao 0); a pintura fica na própria fonte da platibanda */
  function aplicarPlat(o, p) {
    if (FACES.platibanda.indexOf(o.face) >= 0 && o.camada != null) return aplicarCamada(o, p);
    if (FACES.platibanda.indexOf(o.face) < 0 || (o.regiao != null && o.regiao !== 0) || o.op === "dividirFace") return false;
    var k = o.face + "|0";
    if (o.op === "pintar") {
      var q = { material: o.material.trim() };
      if (o.codigo != null && String(o.codigo).trim()) q.codigo = String(o.codigo).trim();
      (p.pinturas = p.pinturas || {})[k] = q; return true;
    }
    if (!p.pinturas || !p.pinturas[k]) return false;
    delete p.pinturas[k]; if (!Object.keys(p.pinturas).length) delete p.pinturas; return true;
  }
  function registrar(BE) {
    if (!BE || typeof BE.estender !== "function") return false;
    BE.estender({ nome: "pintar", aplicar: aplicarOp, valida: validaOp });
    return true;
  }

  /* ------------------------------------------------------ as áreas */
  /* a faixa de alturas da região k de uma face de parede: [ya, yb] ABSOLUTAS */
  function faixa(c, face, k) {
    var base = num(c.cy, 0) - num(c.altura, 0) / 2, cortes = arr(c.divFaces && c.divFaces[face]);
    return [k === 0 ? -1e9 : base + cortes[k - 1], k >= cortes.length ? 1e9 : base + cortes[k]];
  }
  /* a área da face da parede entre as cotas ya e yb (absolutas), LÍQUIDA:
     − vãos (aceitos do BimEdit.vaosNaParede, no local da parede),
     − encostos de T/X (o trecho coberto pela outra parede),
     − o que uma peça UNIDA (pilar, viga) tirou da face (P4-B, cortesFace) */
  function areaFaixaParede(c, face, ya, yb, aceitos) {
    var Ar = A(); if (!Ar) return 0;
    var f = Ar.frameDe(c), t = f.t, inv = !!c.inverterFaces, s = (face === "dentro") !== inv ? 1 : -1, w = s * t / 2, un = c.uniao || {};
    function uEm(l, ww) { return l.c0 + l.c1 * ww; }
    var FA = un.faceIni || un.ini || { c0: -f.L / 2, c1: 0 }, FB = un.faceFim || un.fim || { c0: f.L / 2, c1: 0 };
    var uIni = uEm(FA, w), uFim = uEm(FB, w);
    var gaps = arr(un.cruz).map(function (g) { return [uEm(g.a, w), uEm(g.b, w)]; }).sort(function (a, b) { return a[0] - b[0]; });
    var trechos = [], cur = uIni;
    gaps.forEach(function (g) { if (g[0] > cur) trechos.push([cur, Math.min(g[0], uFim)]); cur = Math.max(cur, g[1]); });
    if (uFim > cur) trechos.push([cur, uFim]);
    var lo = Math.max(f.y0, ya), tot = 0;
    trechos.forEach(function (tr) { if (tr[1] - tr[0] > 1e-9) tot += Ar._integrarFace(c, tr[0], tr[1], yb, lo); });
    arr(un.abut).forEach(function (ab) {
      if ((ab.lado > 0 ? 1 : -1) !== s) return;
      tot -= Ar._integrarFace(c, ab.u0, ab.u1, Math.min(num(ab.topo, 1e9), yb), Math.max(f.y0, num(ab.base, f.y0), ya));
    });
    arr(c.cortesFace).forEach(function (ct) {
      arr(ct.trechos).forEach(function (q) { if (q.face !== face) return; tot -= Ar._integrarFace(c, q.u0, q.u1, Math.min(q.topo, yb), Math.max(q.base, lo)); });
    });
    arr(aceitos).forEach(function (v) {
      var v0 = f.y0 + num(v.y0, 0), v1 = f.y0 + num(v.y1, 0), h = Math.min(v1, yb) - Math.max(v0, ya);
      if (h > 0 && v.nicho) {
        /* NICHO (aceitos[i].nicho): a face FECHADA não perde nada; a ABERTA troca o vão pelo fundo (mesma área) e ganha as laterais */
        if (v.nicho.face === face) {
          var wN = num(v.x1, 0) - num(v.x0, 0), pN = num(v.nicho.prof, 0);
          /* as laterais são as do nicho FÍSICO: o teto só existe se o nicho não chega ao topo da parede (o motor corta o vão em H e não há verga), o piso só se ele tem peitoril */
          var temTeto = num(v.y1, 0) < num(c.altura, 0) - 1e-6 && v1 <= yb + 1e-9, temPiso = num(v.y0, 0) > 1e-6 && v0 >= ya - 1e-9;
          tot += 2 * h * pN + (temTeto ? wN * pN : 0) + (temPiso ? wN * pN : 0);
        }
      } else if (h > 0) tot -= (num(v.x1, 0) - num(v.x0, 0)) * h;
    });
    return Math.max(0, tot);
  }
  /* todas as regiões pintadas de uma peça: [{ face, regiao, rotuloFace,
     material, codigo, cor, area, ya, yb }] — `aceitos` = vãos da parede */
  /* PILAR: a área exposta de uma face = largura da face x altura - o que a parede unida cobre (o cortesFace da parede, com = id do pilar).
     A face que a parede toca é a de maior alinhamento com a direção pilar -> parede; sem dado nenhum de encosto, vale a LATERAL INTEIRA e a
     região diz isso (premissa visível no orçamento). */
  function normalPilar(c, face) {
    var f = A().frameDe(c);
    return { frente: [f.si, f.co], "fundo-pilar": [-f.si, -f.co], direita: [f.co, -f.si], esquerda: [-f.co, f.si] }[face];
  }
  /* o que a parede unida cobre de uma face lateral de peça linear (pilar e viga): o cortesFace da parede (com = id da peça) vai para a face
     horizontal de maior alinhamento com a direção peça → parede; `normal(k)` dá a normal de cada face; achou = havia dado de encosto */
  function descEncosto(c, face, faces, normal, estado) {
    var desc = 0, achou = false;
    arr(estado && estado.caixas).forEach(function (w) {
      if (!w || w.tipo !== "parede") return;
      arr(w.cortesFace).forEach(function (ct) {
        if (String(ct.com) !== String(c.id)) return;
        achou = true;
        var d = [num(w.cx, 0) - num(c.cx, 0), num(w.cz, 0) - num(c.cz, 0)], melhor = null, mv = -Infinity;
        faces.forEach(function (k) { var n = normal(c, k), v = n[0] * d[0] + n[1] * d[1]; if (v > mv) { mv = v; melhor = k; } });
        if (melhor === face) desc += Math.max(num(ct.fora, 0), num(ct.dentro, 0));
      });
    });
    return { desc: desc, achou: achou };
  }
  /* VIGA (concreto e arquitetura; a de aço tem acabamento próprio): fundo = comprimento x largura; lateral = comprimento x altura; cabeceira = largura x altura.
     A face de CIMA não se pinta (laje apoiada / apoio). Desconta o encosto de parede (cortesFace); sem esse dado vale a área exposta típica
     (fundo + 2 laterais) e a região diz isso (premissa visível no orçamento). */
  var FACES_VIGA_H = ["lateral-a", "lateral-b", "cabeceira-ini", "cabeceira-fim"];
  function normalViga(c, face) {
    var f = A().frameDe(c);
    return { "lateral-a": [f.si, f.co], "lateral-b": [-f.si, -f.co], "cabeceira-ini": [-f.co, f.si], "cabeceira-fim": [f.co, -f.si] }[face];
  }
  function areaViga(c, face, estado) {
    var f = A().frameDe(c), bruta = face === "fundo-viga" ? f.L * f.t : ((face === "lateral-a" || face === "lateral-b") ? f.L * f.H : f.t * f.H), e = { desc: 0, achou: false };
    if (face !== "fundo-viga") e = descEncosto(c, face, FACES_VIGA_H, normalViga, estado);
    return { area: Math.max(0, bruta - e.desc), bruta: bruta,
             premissa: e.achou ? "área exposta descontando o encosto das paredes unidas (cortes de face da parede); a face de cima (laje apoiada) não se pinta"
                               : "área exposta típica (fundo + 2 laterais): sem dado de encosto em parede, pilar ou laje apoiada (premissa — confira o que encosta)" };
  }
  function areaPilar(c, face, estado) {
    var f = A().frameDe(c), larg = (face === "frente" || face === "fundo-pilar") ? f.L : f.t, bruta = larg * f.H, e = descEncosto(c, face, ["frente", "fundo-pilar", "direita", "esquerda"], normalPilar, estado), desc = e.desc, achou = e.achou;
    return { area: Math.max(0, bruta - desc), bruta: bruta,
             premissa: achou ? "área da lateral descontando o encosto das paredes unidas (cortes de face da parede)" : "lateral inteira: sem dado de encosto em parede (premissa — confira se há parede encostada)" };
  }
  function regioes(c, aceitos, estado) {
    if (!c || (!c.pinturas && !c.revests)) return [];
    var out = [], aplics = c.revests && RC() ? RC().aplicacoes(c, aceitos) : [];
    function cobre(face, ya, yb) { var s = 0; aplics.forEach(function (q) { if (q.face === face) s += RC().areaEm(q, ya, yb); }); return s; }   /* o que as aplicações tapam desta faixa */
    Object.keys(c.pinturas || {}).sort().forEach(function (k) {
      var pr = k.split("|"), face = pr[0], reg = Number(pr[1]) || 0, p = c.pinturas[k];
      if (!faceOk(c, face)) return;
      var area = 0, ya = null, yb = null, premissa = "";
      if (tipoDe(c) === "pilar") { var ap = areaPilar(c, face, estado); area = ap.area; premissa = ap.premissa; }
      else if (tipoDe(c) === "viga") { var av = areaViga(c, face, estado); area = av.area; premissa = av.premissa; }
      else if (tipoDe(c) === "platibanda") { area = num(c.area, 0); }   /* a área de UMA face = comprimento x altura */
      else if (c.tipo === "parede") { var fx = faixa(c, face, reg); ya = fx[0]; yb = fx[1]; area = areaFaixaParede(c, face, fx[0], fx[1], aceitos); }
      else {
        var X = c._exato; area = X && fin(X.area) ? X.area : num(c.area, 0);
      }
      if (aplics.length) { area = Math.max(0, area - cobre(face, ya, yb)); if (area < 1e-3) return; }   /* toda embaixo da pedra: não há tinta para cobrar nem para desenhar */
      var cortes = arr(c.divFaces && c.divFaces[face]).length;
      out.push({ face: face, regiao: reg, rotuloFace: ROTULO_FACE[face] + (cortes ? " (faixa " + (reg + 1) + " de " + (cortes + 1) + ")" : ""),
                 material: txt(p.material), codigo: p.codigo ? txt(p.codigo) : "", cor: corDe(p.material), area: area, premissa: premissa,
                 ya: ya != null && ya > -1e8 ? r6(ya) : null, yb: yb != null && yb < 1e8 ? r6(yb) : null });
    });
    /* as aplicações: a área é a do contorno (líquida de vão, encosto e do que passa por cima); em pilar e viga, na proporção da lateral que não encosta em parede */
    aplics.forEach(function (q) {
      var t = tipoDe(c), x = t === "pilar" ? areaPilar(c, q.face, estado) : (t === "viga" ? areaViga(c, q.face, estado) : null), y0 = num(c.cy, 0) - num(c.altura, 0) / 2;
      out.push({ face: q.face, regiao: REG_APLIC, camada: q.camada, rotuloFace: ROTULO_FACE[q.face] + rotuloAplic(q.p), material: txt(q.p.material), codigo: q.p.codigo ? txt(q.p.codigo) : "", cor: corDe(q.p.material),
                 area: q.area * (x && x.bruta > 0 ? x.area / x.bruta : 1), premissa: x ? x.premissa : "", rev: q.p.rev || null, aplic: q.p,
                 ya: t === "parede" && q.p.de != null ? r6(y0 + q.p.de) : null, yb: t === "parede" && q.p.ate != null ? r6(y0 + q.p.ate) : null });
    });
    return out;
  }
  function vg(v) { var s = String(Math.round(v * 1000) / 1000).replace(".", ","), i = s.indexOf(","); return i < 0 ? s + ",00" : (s.length - i < 3 ? s + "0" : s); }
  function rotuloAplic(p) { return p.forma ? " (contorno delimitado)" : (p.de != null && p.ate != null ? " (de " + vg(p.de) + " a " + vg(p.ate) + " m)" : (p.ate != null ? " (até " + vg(p.ate) + " m)" : (p.de != null ? " (de " + vg(p.de) + " m ao topo)" : ""))); }
  /* o que vai para o orçamento: uma linha por região pintada (m²) */
  function servicosOrc(estado, vaos) {
    var out = [];
    var CAT = PC();   /* 27/10/2026 (js/bimpintarcat.js): o material do catálogo novo diz se é pintura ou revestimento e se está "a orçar" (sem composição) */
    function rotuloPeca(c) { return c.tipo === "laje" ? "laje" : (c.tipo === "pilar" ? "pilar" : (c.tipo === "viga" ? "viga" : "parede")); }
    /* a platibanda do telhado pintada: uma linha por face; a fase "Existente" não orça construção (nem a pintura dela) */
    arr(estado && estado.platibandas).forEach(function (p) {
      if (!p || !p.ok || (!p.pinturas && !p.revests) || existente(p)) return;
      regioes(p, null, estado).forEach(function (r) {
        var sv = CAT && CAT.servicoDe ? CAT.servicoDe(r.material) : null;
        out.push({ servicoTipo: sv ? sv.servico : "", aOrcar: !!(sv && sv.aOrcar && !r.codigo), id: p.id + ":pintura:" + r.face + ":" + (r.camada || 0), peca: p.id, face: r.face, regiao: r.regiao, camada: r.camada, codigo: r.codigo, material: r.material, unidade: "m2",
                   quantidade: r4(r.area), exato: r.area, premissa: "", rotulo: r.material + " — " + r.rotuloFace.toLowerCase() + " (platibanda " + p.id + ")" });
      });
    });
    arr(estado && estado.caixas).forEach(function (c) {
      if (!c || (!c.pinturas && !c.revests)) return;
      var ac = vaos && vaos[c.id] ? vaos[c.id].aceitos : null;
      regioes(c, ac, estado).forEach(function (r) {
        var sv = CAT && CAT.servicoDe ? CAT.servicoDe(r.material) : null;
        out.push({ servicoTipo: sv ? sv.servico : "", aOrcar: !!(sv && sv.aOrcar && !r.codigo), id: c.id + ":pintura:" + r.face + ":" + (r.camada || r.regiao), peca: c.id, face: r.face, regiao: r.regiao, camada: r.camada, codigo: r.codigo, material: r.material, unidade: "m2",
                   quantidade: r4(r.area), exato: r.area, premissa: r.premissa || "", rotulo: r.material + " — " + r.rotuloFace.toLowerCase() + " (" + rotuloPeca(c) + " " + c.id + ")" });
      });
    });
    return out;
  }
  /* a face clicada: o ponto do 3D (x, y, z) → { face, regiao, camada?, u, h } da peça (u e h: o ponto na face, em metros do início e da base) */
  function faceDoPonto(c, p) {
    var o = faceSob(c, p); if (!o || (c && c.tipo === "parede")) return o;
    var q = pontoNaFace(c, o.face, p); if (!q) return o;
    o.u = q[0]; o.h = q[1]; var ca = camadaEm(c, o.face, q[0], q[1]); if (ca) o.camada = ca; return o;
  }
  /* o ponto do mundo na face de pilar, viga, laje e platibanda (na parede quem mede é a faceSob: lá há o arco) */
  function pontoNaFace(c, face, p) {
    var Ar = A(), t = tipoDe(c), d;
    if (t === "platibanda") return [0, num(p.y, 0) - num(c.base, 0)];   /* um trecho por lado do telhado: só a altura vale */
    if (t === "laje" || face === "fundo-viga") {   /* a forma no plano é a planta, medida do 1º vértice do contorno (js/bimrevestcena.js basePlana) */
      var f0 = Ar.frameDe(c), o0 = c.contorno && c.contorno[0] ? [num(c.contorno[0].x, 0), num(c.contorno[0].z, 0)] : Ar.aMundo(f0, -f0.L / 2, -f0.t / 2);
      return [num(p.x, 0) - o0[0], num(p.z, 0) - o0[1]];
    }
    d = desenhoRegiao(c, face, 0, null); if (!d || !d.frame) return null;
    return [Ar.aLocal(d.frame, num(p.x, 0), num(p.z, 0))[0] + d.frame.L / 2, num(p.y, 0) - d.frame.y0];
  }
  function faceSob(c, p) {
    var Ar = A(); if (!c || !p || !Ar) return null;
    if (tipoDe(c) === "pilar") {
      if (c.material === "aco") return null;
      var fp = Ar.frameDe(c), lp = Ar.aLocal(fp, num(p.x, 0), num(p.z, 0)), ru = lp[0] / Math.max(fp.L / 2, 1e-6), rw = lp[1] / Math.max(fp.t / 2, 1e-6);
      return { face: Math.abs(rw) >= Math.abs(ru) ? (rw > 0 ? "frente" : "fundo-pilar") : (ru > 0 ? "direita" : "esquerda"), regiao: 0 };
    }
    if (tipoDe(c) === "viga") {
      if (c.material === "aco") return null;
      var fv = Ar.frameDe(c), lv = Ar.aLocal(fv, num(p.x, 0), num(p.z, 0)), rU = lv[0] / Math.max(fv.L / 2, 1e-6), rW = lv[1] / Math.max(fv.t / 2, 1e-6);
      if (num(p.y, 1e9) <= fv.y0 + 0.02) return { face: "fundo-viga", regiao: 0 };
      return { face: Math.abs(rU) >= Math.abs(rW) ? (rU > 0 ? "cabeceira-fim" : "cabeceira-ini") : (rW > 0 ? "lateral-a" : "lateral-b"), regiao: 0 };
    }
    if (tipoDe(c) === "platibanda") {
      var best = null, bd = Infinity;
      arr(c.segs).forEach(function (s) {
        var qq = s.quad; if (!qq) return;
        var mx = qq[0].x - qq[3].x, mz = qq[0].z - qq[3].z, ml = Math.sqrt(mx * mx + mz * mz) || 1, hx = mx / ml * ml / 2, hz = mz / ml * ml / 2;   /* a LINHA DO MEIO da espessura: o trecho mais perto dela */
        var ax = s.a.x - hx, az = s.a.z - hz, bx = s.b.x - hx, bz = s.b.z - hz, dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1e-9;
        var t = Math.max(0, Math.min(1, ((num(p.x, 0) - ax) * dx + (num(p.z, 0) - az) * dz) / L2)), ex = ax + t * dx - num(p.x, 0), ez = az + t * dz - num(p.z, 0), d = ex * ex + ez * ez;
        if (d < bd) { bd = d; best = s; }
      });
      if (!best || !best.quad) return null;
      var q = best.quad, nx = q[0].x - q[3].x, nz = q[0].z - q[3].z, ln = Math.sqrt(nx * nx + nz * nz) || 1; nx /= ln; nz /= ln;
      var dot = (num(p.x, 0) - best.a.x) * nx + (num(p.z, 0) - best.a.z) * nz;
      return { face: dot > -num(c.espessuraEf, 0.15) / 2 ? "dentro" : "fora", regiao: 0 };
    }
    if (c.tipo === "laje") return { face: num(p.y, 0) >= num(c.cy, 0) ? "topo" : "fundo", regiao: 0 };
    if (c.tipo !== "parede") return null;
    var f = Ar.frameDe(c), l = Ar.aLocal(f, num(p.x, 0), num(p.z, 0)), wc = c.arco && RC() && RC().wDoPonto ? RC().wDoPonto(c, p) : null, s = (wc != null ? wc : l[1]) < 0 ? -1 : 1;   /* ⚠ na parede curva o lado se mede do ARCO: pela corda, o miolo da curva caía sempre do mesmo lado */
    var face = (s > 0) !== !!c.inverterFaces ? "dentro" : "fora";
    var cortes = arr(c.divFaces && c.divFaces[face]), h = num(p.y, 0) - f.y0, reg = 0;
    while (reg < cortes.length && h > cortes[reg]) reg++;
    var u = l[0] + f.L / 2; if (c.arco && RC() && RC().uDoPonto) { var uc = RC().uDoPonto(c, p); if (uc != null) u = uc; }
    var o = { face: face, regiao: reg, h: h, u: u }, ca = camadaEm(c, face, u, h); if (ca) o.camada = ca;
    return o;
  }
  /* a aplicação que está no ponto (a de cima primeiro) */
  function camadaEm(c, face, u, h) {
    var D = DL(), m = (c && c.revests) || {}, best = null, bo = -Infinity; if (!D) return null;
    Object.keys(m).forEach(function (k) { var pr = k.split("|"), q = m[k]; if (pr[0] !== face || num(q.ordem, 0) < bo || !D.contem(q, u, h)) return; bo = num(q.ordem, 0); best = pr[1]; });
    return best;
  }
  /* o desenho da região na face: polígonos no plano local (u, y) + o w da
     face (o 3D desloca 3 mm para fora) e os vãos como furos */
  function desenhoRegiao(c, face, reg, aceitos) {
    var Ar = A(); if (!Ar || !c) return null;
    if (tipoDe(c) === "pilar") {   /* a face do pilar como uma parede de 1 face: o mesmo desenho (frame + w) do 3D */
      var fq = Ar.frameDe(c), ang = { frente: 0, "fundo-pilar": Math.PI, direita: Math.PI / 2, esquerda: -Math.PI / 2 }[face], lado = (face === "frente" || face === "fundo-pilar");
      var ps = { id: c.id, tipo: "parede", cx: c.cx, cz: c.cz, cy: c.cy, altura: c.altura, rotY: num(c.rotY, 0) + ang, comprimento: lado ? fq.L : fq.t, espessura: lado ? fq.t : fq.L };
      return desenhoRegiao(ps, "dentro", 0, null);
    }
    if (tipoDe(c) === "viga") {   /* laterais e cabeceiras: a face como uma parede de 1 face; o fundo: a película horizontal sob a viga */
      var fg = Ar.frameDe(c);
      if (face === "fundo-viga") return { laje: true, y: fg.y0 - 0.003 };
      var angV = { "lateral-a": 0, "lateral-b": Math.PI, "cabeceira-fim": Math.PI / 2, "cabeceira-ini": -Math.PI / 2 }[face], ladoV = (face === "lateral-a" || face === "lateral-b");
      return desenhoRegiao({ id: c.id, tipo: "parede", cx: c.cx, cz: c.cz, cy: c.cy, altura: c.altura, rotY: num(c.rotY, 0) + angV, comprimento: ladoV ? fg.L : fg.t, espessura: ladoV ? fg.t : fg.L }, "dentro", 0, null);
    }
    if (tipoDe(c) === "platibanda") return null;   /* a platibanda tem o seu desenho (quadsPlatibanda) */
    var f = Ar.frameDe(c);
    if (c.tipo === "laje") return { laje: true, y: face === "topo" ? f.y1 + 0.003 : f.y0 - 0.003 };
    var fx = faixa(c, face, reg), inv = !!c.inverterFaces, s = (face === "dentro") !== inv ? 1 : -1, w = s * (f.t / 2 + 0.003), un = c.uniao || {};
    function uEm(l, ww) { return l.c0 + l.c1 * ww; }
    var FA = un.faceIni || un.ini || { c0: -f.L / 2, c1: 0 }, FB = un.faceFim || un.fim || { c0: f.L / 2, c1: 0 };
    var u0 = uEm(FA, s * f.t / 2), u1 = uEm(FB, s * f.t / 2), ylo = Math.max(f.y0, fx[0]);
    var qs = [u0, u1];
    arr(c.topo).forEach(function (sg) { [sg.u0, sg.u1].forEach(function (u) { if (u > u0 && u < u1) qs.push(u); }); });
    qs.sort(function (a, b) { return a - b; });
    var topo = qs.map(function (u) { return [u, Math.max(ylo, Math.min(Ar.topoEm(c, u), fx[1]))]; });
    var poli = [[u0, ylo], [u1, ylo]].concat(topo.slice().reverse());
    var furos = arr(aceitos).map(function (v) {
      if (v.nicho && v.nicho.face !== face) return null;   /* NICHO: a face FECHADA não tem furo (o fundo cobre o vão) */
      var a = Math.max(f.y0 + num(v.y0, 0), ylo), b = Math.min(f.y0 + num(v.y1, 0), fx[1]);
      return b - a > 1e-6 ? [[num(v.x0, 0), a], [num(v.x1, 0), a], [num(v.x1, 0), b], [num(v.x0, 0), b]] : null;
    }).filter(Boolean);
    return { w: w, poli: poli, furos: furos, frame: f };
  }

  /* a película de uma face da platibanda: um quadrilátero 3D por trecho, 3 mm para fora da face */
  function quadsPlatibanda(p, face) {
    var out = [];
    arr(p && p.segs).forEach(function (s) {
      var q = s.quad; if (!q || q.length < 4) return;
      var nx = q[0].x - q[3].x, nz = q[0].z - q[3].z, ln = Math.sqrt(nx * nx + nz * nz) || 1; nx /= ln; nz /= ln;
      var e = 0.003, A0 = face === "dentro" ? q[0] : q[3], B0 = face === "dentro" ? q[1] : q[2], k = face === "dentro" ? e : -e;
      out.push([[A0.x + nx * k, p.base, A0.z + nz * k], [B0.x + nx * k, p.base, B0.z + nz * k], [B0.x + nx * k, p.topo, B0.z + nz * k], [A0.x + nx * k, p.topo, A0.z + nz * k]]);
    });
    return out;
  }
  /* REQUADRO DO VÃO POR FACE (29/10/2026) — "a face de fora no requadro de fora, a de dentro no de dentro".
     As ombreiras, a verga e o peitoril de cada vão (porta/janela hospedada) são as faces da ESPESSURA da parede em volta da
     esquadria. O PLANO DO CAIXILHO (a posição da peça hospedada na espessura: w local do centro da instância) divide o requadro:
     da face externa até o caixilho = o acabamento pintado da face "fora"; do caixilho até a face interna = o da face "dentro"
     (com "Inverter faces" os lados trocam, como em desenhoRegiao). A região da face é a da altura do trecho (barrado/divisão de
     face). Face SEM pintura, com a outra face pintada: o corpo da parede leva a cor da face pintada (js/bim.js › acabBaseParede), então
     a metade sem pintura leva o reboco neutro (`neutro: true`) — sem isto o acabamento de uma face apareceria na metade da outra.
     Nenhuma face pintada = nada é desenhado (fica como hoje). Devolve, por trecho:
       { face, regiao, material, cor, parte: "ombreira-esq"|"ombreira-dir"|"verga"|"peitoril", vao: id, quad: [[x,y,z]×4] }
     A película fica 3 mm para dentro do vão (como as películas de face ficam 3 mm para fora). Parede curva: não desenha. */
  function requadros(c, aceitos, estado) {
    var Ar = A(), out = [];
    if (!Ar || !c || c.tipo !== "parede" || c.arco || !c.pinturas || !arr(aceitos).length) return out;
    var f = Ar.frameDe(c), t = f.t, inv = !!c.inverterFaces, sD = inv ? -1 : 1, e = 0.003;
    /* ⚠ a aplicação não entra no requadro: a pedra termina na quina do vão, com a espessura à vista, e o batente segue da cor da parede */
    var reg = {}; regioes(c, aceitos, estado).forEach(function (r) { if (!r.camada) reg[r.face + "|" + r.regiao] = r; });
    function regiaoEm(face, y) { var cortes = arr(c.divFaces && c.divFaces[face]), h = y - f.y0, k = 0; while (k < cortes.length && h > cortes[k]) k++; return k; }
    function cortesEm(face, ya, yb) {   /* [ya, yb] partido nas alturas de divisão da face */
      var pts = [ya]; arr(c.divFaces && c.divFaces[face]).forEach(function (h) { var y = f.y0 + h; if (y > ya + 1e-6 && y < yb - 1e-6) pts.push(y); }); pts.push(yb);
      return pts;
    }
    function Q(u1, w1, y1, u2, w2, y2) {   /* retângulo: (u1,w1,y1) → (u2,w2,y2) em que um dos três eixos é fixo */
      function P(u, w, y) { var m = Ar.aMundo(f, u, w); return [r6(m[0]), r6(y), r6(m[1])]; }
      if (u1 === u2) return [P(u1, w1, y1), P(u1, w2, y1), P(u1, w2, y2), P(u1, w1, y2)];     /* ombreira: plano u fixo */
      return [P(u1, w1, y1), P(u2, w1, y1), P(u2, w2, y1), P(u1, w2, y1)];                      /* verga/peitoril: plano y fixo */
    }
    arr(aceitos).forEach(function (v) {
      var fi = arr(estado && estado.familias).filter(function (x) { return String(x.id) === String(v.id); })[0], wc = 0;
      if (fi && fin(Number(fi.x)) && fin(Number(fi.z))) wc = Math.max(-t / 2, Math.min(t / 2, Ar.aLocal(f, Number(fi.x), Number(fi.z))[1]));
      var yA = f.y0 + num(v.y0, 0), yB = f.y0 + num(v.y1, 0), x0 = num(v.x0, 0), x1 = num(v.x1, 0);
      if (!(yB - yA > 1e-3) || !(x1 - x0 > 1e-3)) return;
      /* os dois lados da espessura: "dentro" (w do sD) e "fora" (o oposto), cada um do caixilho até a face da parede */
      [["dentro", wc, sD * t / 2], ["fora", wc, -sD * t / 2]].forEach(function (L) {
        /* NICHO: o requadro é só o da face ABERTA, da face até o plano do fundo (profundidade); a fechada não tem */
        if (v.nicho) { if (L[0] !== v.nicho.face) return; L = [L[0], L[2] - (L[2] < 0 ? -1 : 1) * num(v.nicho.prof, 0), L[2]]; }
        var face = L[0], wa = Math.min(L[1], L[2]), wb = Math.max(L[1], L[2]);
        if (wb - wa < 0.002 || !faceOk(c, face)) return;
        function poe(parte, yRef, quad) {
          var k = regiaoEm(face, yRef), r = reg[face + "|" + k], neutro = false;
          if (!r) {   /* sem pintura nesta região: neutro só se a OUTRA face está pintada (o corpo da parede está tingido por ela) */
            var outra = face === "fora" ? "dentro" : "fora";
            if (!Object.keys(reg).some(function (q) { return q.indexOf(outra + "|") === 0; }) && !Object.keys(reg).some(function (q) { return q.indexOf(face + "|") === 0; })) return;
            if (Object.keys(reg).some(function (q) { return q.indexOf(face + "|") === 0; })) return;   /* a face tem pintura em outra região: esta fica como hoje */
            r = { material: "Reboco aparente", cor: corDe("Reboco aparente") }; neutro = true; k = 0;
          }
          out.push({ face: face, regiao: k, material: r.material, cor: r.cor, neutro: neutro, parte: parte, vao: String(v.id), quad: quad });
        }
        var ys = cortesEm(face, yA, yB);
        for (var i = 0; i + 1 < ys.length; i++) {
          var ym = (ys[i] + ys[i + 1]) / 2;
          poe("ombreira-esq", ym, Q(x0 + e, wa, ys[i], x0 + e, wb, ys[i + 1]));
          poe("ombreira-dir", ym, Q(x1 - e, wa, ys[i], x1 - e, wb, ys[i + 1]));
        }
        if (!(v.nicho && num(v.y1, 0) >= num(c.altura, 0) - 1e-6)) poe("verga", yB, Q(x0, wa, yB - e, x1, wb, yB - e));   /* nicho até o topo: sem verga (o motor não a deixa) */
        if (num(v.y0, 0) > 1e-6) poe("peitoril", yA, Q(x0, wa, yA + e, x1, wb, yA + e));
      });
    });
    return out;
  }
  /* ------------------------------------------------------- as ops da tela */
  function alturaDaParede(c) { var h = num(c.altura, 0); arr(c.topo).forEach(function (t) { [t.y0, t.y1].forEach(function (y) { if (fin(y)) h = Math.max(h, y - (num(c.cy, 0) - num(c.altura, 0) / 2)); }); }); return h; }
  /* a altura da face em pé; null = deitada (laje, fundo de viga), onde altura não existe */
  function alturaDaFace(c, face) {
    var t = tipoDe(c); if (t === "parede") return alturaDaParede(c);
    if (t === "pilar" || (t === "viga" && face !== "fundo-viga")) return num(c.altura, 0);
    return t === "platibanda" ? Math.max(0, num(c.topo, 0) - num(c.base, 0)) : null;
  }
  var NOME_PECA = { parede: "A parede", pilar: "O pilar", viga: "A viga", platibanda: "A platibanda" };
  function novaCamada(alvo, face, novoId) { var id = typeof novoId === "function" ? txt(novoId("r")).replace(/[^A-Za-z0-9_-]/g, "") : ""; if (!/^[A-Za-z]/.test(id)) id = "r" + id; id = id.slice(0, 30); var n = 1, m = (alvo && alvo.revests) || {}, b = id === "r" ? "r1" : id; while (m[face + "|" + b]) b = (id === "r" ? "r" : id + "_") + (++n); return b; }
  /* de/ate digitados, conferidos contra a peça. Vazio = da base ao topo. No piso e no teto a altura não se aplica: a face inteira recebe o material */
  function altura(c, face, de, ate) {
    var H = alturaDaFace(c, face); if (H == null) return {};
    var a = Math.max(0, r4(num(de, 0))), b = ate == null || ate === "" ? null : r4(num(ate, H)), r = {};
    if (a >= H - 0.005) return { erro: NOME_PECA[tipoDe(c)] + " tem " + vg(H) + " m: a altura inicial (" + vg(a) + " m) passa do topo." };
    if (b != null && b >= H - 0.005) b = null;   /* até o topo: sem número, a pedra acompanha se a parede crescer */
    if (b != null && b - a < 0.01) return { erro: "A altura final (" + vg(b) + " m) precisa ser maior que a inicial (" + vg(a) + " m)." };
    if (a > 0) r.de = a; if (b != null) r.ate = b; return r;
  }
  /* PINTAR UMA FACE: novo = { material, codigo, rev }, o = { regiao, camada (a que está no ponto), de, ate }.
       · soltar em cima de uma aplicação TROCA o material dela e mantém a altura e o contorno (a altura digitada agora manda);
       · com volume ou com altura vira aplicação; a lisa na face toda continua sendo a pintura da região, como sempre foi;
       · em parede que já tem aplicação, a nova entra por BAIXO e completa o que sobrou (não cobre a pedra que já está lá).
     → { op, camada } ou { erro } */
  function opAplicar(alvo, face, novo, o, novoId) {
    o = o || {}; if (!faceOk(alvo, face)) return { erro: "Esta face não recebe revestimento." };
    var tem = o.camada && alvo.revests && alvo.revests[face + "|" + o.camada], h = altura(alvo, face, o.de, o.ate); if (h.erro) return h;
    var digitou = ((o.ate != null && o.ate !== "") || num(o.de, 0) > 0) && alturaDaFace(alvo, face) != null;
    if (!tem && !novo.rev && !digitou) { var b = { op: "pintar", id: alvo.id, face: face, regiao: o.regiao || 0, material: novo.material }; if (novo.codigo) b.codigo = novo.codigo; return { op: b }; }
    var L = ordens(alvo, face), r = { op: "pintar", id: alvo.id, face: face, regiao: REG_APLIC, camada: tem ? o.camada : novaCamada(alvo, face, novoId), material: novo.material };
    if (novo.codigo) r.codigo = novo.codigo; if (novo.rev) r.rev = copiaRev(novo.rev);
    if (tem && !digitou) { ["de", "ate", "forma"].forEach(function (k) { if (tem[k] != null) r[k] = tem[k]; }); } else { if (h.de != null) r.de = h.de; if (h.ate != null) r.ate = h.ate; }
    r.ordem = tem ? num(tem.ordem, 0) : (L.length ? Math.min.apply(null, L) - 1 : 1);
    return { op: r, camada: r.camada, trocou: !!tem };
  }
  /* DELIMITAR: refaz a aplicação com outro contorno. A pintura da região (sem camada) vira aplicação: fora do contorno a parede volta à cor dela.
     o.topo: true = passa para a frente das outras aplicações da face; false = vai para trás de todas; sem ele, fica na ordem em que estava */
  function opDelimitar(alvo, face, o, novoId) {
    var h = altura(alvo, face, o.de, o.ate); if (h.erro) return h;
    if (o.forma && DL() && !DL().valida(o.forma)) return { erro: "O contorno não pôde ser lido. Refaça a forma." };
    var tem = o.camada && alvo.revests && alvo.revests[face + "|" + o.camada], L = ordens(alvo, face);
    var r = { op: "pintar", id: alvo.id, face: face, regiao: REG_APLIC, camada: tem ? o.camada : novaCamada(alvo, face, novoId), material: o.material };
    if (o.codigo) r.codigo = o.codigo; if (o.rev) r.rev = copiaRev(o.rev); if (h.de != null) r.de = h.de; if (h.ate != null) r.ate = h.ate; if (o.forma) r.forma = o.forma;
    r.ordem = tem ? num(tem.ordem, 0) : (L.length ? Math.max.apply(null, L) + 1 : 1);
    if (o.topo != null) { L = ordens({ revests: semCamada(alvo.revests, face + "|" + (o.camada || "")) }, face); if (L.length) r.ordem = o.topo ? Math.max(tem ? r.ordem : -Infinity, Math.max.apply(null, L) + 1) : Math.min(tem ? r.ordem : Infinity, Math.min.apply(null, L) - 1); }
    if (tem || o.regiao == null) return { op: r, camada: r.camada };
    return { op: { op: "lote", id: typeof novoId === "function" ? novoId("l") : "l" + Date.now().toString(36), origem: "modificar", pedido: "Delimitar " + o.material, ops: [{ op: "removerPintura", id: alvo.id, face: face, regiao: o.regiao }, r] }, camada: r.camada };
  }

  /* a peça COMO FICARIA com a op, sem gravar: { c (cópia rasa), camada }. A pintura da região (sem camada) entra por baixo de tudo, na faixa dela */
  function simular(alvo, o) {
    var c = {}, k, L; for (k in alvo) c[k] = alvo[k];
    c.revests = {}; for (k in (alvo.revests || {})) c.revests[k] = alvo.revests[k];
    if (o.camada != null) return aplicarCamada(o, c) ? { c: c, camada: o.camada } : null;
    var cortes = arr(c.divFaces && c.divFaces[o.face]), reg = o.regiao || 0, p = { material: txt(o.material) }; L = ordens(alvo, o.face); p.ordem = L.length ? Math.min.apply(null, L) - 1 : 0;
    if (reg > 0) p.de = cortes[reg - 1]; if (reg < cortes.length) p.ate = cortes[reg];
    c.revests[o.face + "|previa"] = p; return { c: c, camada: "previa" };
  }

  var BimPintar = {
    opAplicar: opAplicar, opDelimitar: opDelimitar, simular: simular, alturaDaFace: alturaDaFace, pontoNaFace: pontoNaFace, camadaEm: camadaEm, alturaDaParede: alturaDaParede, revOk: revOk, copiaRev: copiaRev, rotuloAplic: rotuloAplic, REG_APLIC: REG_APLIC, faceOk: faceOk,
    requadros: requadros,
    quadsPlatibanda: quadsPlatibanda, areaPilar: areaPilar, normalPilar: normalPilar, tipoDe: tipoDe,
    MATERIAIS: MATERIAIS, FACES: FACES, ROTULO_FACE: ROTULO_FACE, OPS: OPS, MAX_CORTES: MAX_CORTES,
    corDe: corDe, validaOp: validaOp, aplicarOp: aplicarOp, registrar: registrar,
    faixa: faixa, areaFaixaParede: areaFaixaParede, regioes: regioes, servicosOrc: servicosOrc, faceDoPonto: faceDoPonto, desenhoRegiao: desenhoRegiao
  };
  if (global.BimEdit) registrar(global.BimEdit);
  global.BimPintar = BimPintar;
  if (typeof module !== "undefined" && module.exports) module.exports = BimPintar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
