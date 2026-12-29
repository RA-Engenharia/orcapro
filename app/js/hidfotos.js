/* =====================================================================
 * hidfotos.js — FOTO, DESENHO COTADO, MEDIDAS E CÓDIGO DO CATÁLOGO para cada peça do hidrossanitário (motor PURO, ES5).
 *
 * Pedido do RT da RA (23/12/2026): "lá onde mostra as peças que tem no projeto, você vai usar essas imagens
 * renderizadas do catálogo, não a nossa modelagem". Os dados (js/hidfotosdados.js) saem dos catálogos dos fabricantes
 * por tools/gerar-hid-fotos.py, com documento, página e endereço de cada um.
 *
 *   daFicha(fc)            ficha do HidPecas → o produto do catálogo (ou null)
 *   daPeca({material,tipo,variante,dn,dn2})  o que o modelo tem → idem, já na bitola
 *   figura(fc)             nome da figura quadrada (WebP) em img/hid-pecas (mesmo canal dos ícones das fichas)
 *
 * ⚠ SÓ PRODUTO EQUIVALENTE. Peça sem foto no catálogo (cobre, válvula de retenção de PVC, registro de pressão roscável)
 *   devolve null e a tela segue com a figura do modelo. Pôr a foto "parecida" faria o encanador comprar a peça errada.
 * ⚠ BITOLA QUE A FICHA NÃO TRAZ fica sem cotas e sem código (nunca a da bitola vizinha): `cotas` e `codigo` nulos.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arquivo) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arquivo); } catch (e) {} }
    return null;
  }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  var PASTA = "img/hid-fotos/", SUF = "--ft";

  /* material|tipo do sistema → tipos do catálogo, na ordem em que se procura a bitola */
  var EQ = {
    "pvc_soldavel|reducao": ["bucha", "bucha_longa", "luva_reducao"], "pvc_soldavel|bucha": ["bucha", "bucha_longa"], "pvc_soldavel|te": ["te", "te_reducao"],
    "pvc_soldavel|joelho90": ["joelho90", "joelho90_reducao"], "pvc_soldavel|luva": ["luva", "luva_reducao"],
    "pvc_esgoto|reducao": ["reducao", "bucha"], "pvc_esgoto|te": ["te", "te_reducao"], "pvc_esgoto|juncao": ["juncao", "juncao_reducao"],
    "pvc_esgoto|joelho90": ["joelho90", "joelho90_bolsa_curta"], "pvc_esgoto|curva90": ["curva90", "curva90_curta"], "pvc_esgoto|curva45": ["curva45", "curva45_curta"],
    "pvc_serie_r|reducao": ["reducao", "bucha"], "pvc_serie_r|te": ["te", "te_reducao"], "pvc_serie_r|juncao": ["juncao", "juncao_reducao"], "pvc_serie_r|curva90": ["curva90_curta", "curva_pe_coluna"],
    "ppr|reducao": ["bucha", "luva_reducao"], "ppr|te": ["te", "te_reducao"],
    "cpvc|reducao": ["bucha", "bucha_maior"], "cpvc|bucha": ["bucha", "bucha_maior"], "cpvc|te": ["te", "te_reducao"]
  };
  var ACES = {
    "registro_esfera|soldavel": "registro_esfera:soldavel", "registro_esfera|roscavel": "registro_esfera:roscavel", "registro_esfera|borboleta": "registro_esfera:monobloco_roscavel",
    "registro_esfera|desmontavel": "registro_esfera:desmontavel",
    "registro_gaveta|bruto": "registro_gaveta:bruto", "registro_gaveta|acabamento": "registro_gaveta:acabamento", "registro_gaveta|europa": "registro_gaveta:europa", "registro_gaveta|soldavel": "registro_gaveta:pvc",
    "registro_pressao|bruto": "registro_pressao:bruto", "registro_pressao|acabamento": "registro_pressao:acabamento", "registro_pressao|soldavel": "registro_pressao:soldavel",
    "valvula_retencao|bronze": "valvula_retencao:bronze", "valvula_retencao|vertical": "valvula_retencao:vertical", "valvula_retencao|pe_crivo": "valvula_retencao:pe_crivo"
  };
  var FAM = { "hid-caixa-sifonada": "caixa_sifonada", "hid-torneira-boia": "torneira_boia", "hid-caixa-gordura": "caixa_gordura", "hid-caixa-inspecao": "caixa_inspecao", "hid-registro-gaveta": "registro_gaveta:acabamento",
              "hid-registro-pressao": "registro_pressao:acabamento", "hid-registro-esfera": "registro_esfera:soldavel" };
  /* louças e metais (24/12/2026): a foto é de UM código. A família tem muitos produtos; só o fotografado a mostra, os outros seguem com a figura do modelo */
  var PROD = { "hid-bacia-caixa-acoplada": 1, "hid-bacia-convencional": 1, "hid-lavatorio-coluna": 1, "hid-lavatorio-suspenso": 1, "hid-cuba-apoio": 1, "hid-tanque-lavar": 1,
               "hid-mictorio": 1, "hid-torneira": 1, "hid-misturador": 1, "hid-ducha-higienica": 1, "hid-chuveiro": 1 };

  var IDX = null;
  function dados() { return dep("HidFotosDados", "./hidfotosdados.js") || { docs: {}, itens: [] }; }
  function indice() {
    if (IDX) return IDX;
    IDX = {}; arr(dados().itens).forEach(function (it) { IDX[txt(it.mat) + "|" + it.tipo] = it; });
    return IDX;
  }
  /* 27/12/2026: a foto por CÓDIGO DO TIPO (js/hidfotosprod.js: metais Docol, louças Celite, válvulas Deca, reservatórios, bombas).
     ⚠ casa família + código INTEIRO: só com os dígitos, "Vertical 50 L" e "MK 500" cairiam no produto errado. */
  var IDC = null;
  function chaveCod(fam, cod) { return txt(fam) + "|" + txt(cod).replace(/\s+/g, " ").trim().toLowerCase(); }
  function doCodigo(fam, cod) {
    if (!cod) return null;
    if (!IDC) {
      IDC = {}; var P = dep("HidFotosProd", "./hidfotosprod.js") || {};
      arr(P.itens).forEach(function (it) { arr(it.cods).forEach(function (c) { IDC[chaveCod(it.fam, c)] = it; }); });
    }
    return IDC[chaveCod(fam, cod)] || null;
  }
  function docDe(it) { var P = it.fam ? dep("HidFotosProd", "./hidfotosprod.js") || {} : dados(); return (P.docs || {})[it.doc] || {}; }
  function reiniciar() { IDX = null; IDC = null; }
  function item(mat, tipo) { return indice()[txt(mat) + "|" + tipo] || null; }

  /* rosca do modelo escreve "1 ¼"; a do catálogo, "1 1/4" */
  function rosca(s) { return txt(s).replace(/\s*¼/, " 1/4").replace(/\s*½/, " 1/2").replace(/\s*¾/, " 3/4").replace(/["”]/g, "").replace(/\s+/g, " ").trim(); }
  function chaves(dn, dn2) {
    var a = rosca(dn), b = !dn2 || dn2 === "0" ? "" : rosca(dn2), o = [];   /* o levantamento escreve dn2 = 0 na peça sem redução */
    if (!b && a.indexOf("x") > 0) return [a];
    if (b && b !== a) { o.push(a + "x" + b, b + "x" + a, a + "x" + a + "x" + b, a + "x" + b + "x" + a); return o; }
    o.push(a, a + "x" + a); return o;
  }
  function achar(it, ks, soCotas) { var c = it.cotas || {}, d = it.cod || {}; for (var i = 0; i < ks.length; i++) if (c[ks[i]] || (!soCotas && d[ks[i]])) return ks[i]; return null; }
  function montar(it, ks) {
    var k = ks ? achar(it, ks) : null, D = docDe(it);
    return { id: it.id, tipo: it.tipo, titulo: it.titulo, figura: it.ic || null, foto: PASTA + it.id + ".jpg", fotoPx: it.foto || null,
             desenho: it.des ? PASTA + it.id + "-d.jpg" : null, desenhoPx: it.des || null, corte: it.corte ? PASTA + it.id + "-c.jpg" : null,
             chave: k, cab: arr(it.cab), cotas: k && it.cotas ? it.cotas[k] || null : null, codigo: k && it.cod ? it.cod[k] || null : null,
             todas: it.cotas || {}, codigos: it.cod || {}, dados: arr(it.dados), nota: it.nota || "",
             fabricante: D.fabricante || "", documento: D.doc || "", url: D.url || "", pagina: it.pag == null ? null : it.pag };
  }
  function daPeca(q) {
    if (!q) return null;
    var ks = q.dn == null ? null : chaves(q.dn, q.dn2);
    if (q.familia) {
      /* a foto do PRÓPRIO código ganha (louças e, desde 26/12/2026, as caixas enterradas Amanco) */
      var pr = q.codigo ? item("", "produto:" + txt(q.codigo).replace(/\D/g, "")) : null;
      if (pr) return montar(pr, pr.cotas && pr.cotas.produto ? ["produto"] : null);
      var px = doCodigo(q.familia, q.codigo);
      if (px) { var r = montar(px, null); r.codigo = txt(q.codigo); r.exato = true; return r; }
      var tf = PROD[q.familia] === 1 ? null : FAM[q.familia], itf = tf ? item("", tf) : null;
      /* ⚠ a foto de FAMÍLIA é de um fabricante só: a caixa Amanco não mostra a foto da Tigre */
      var marca = itf && (dados().docs[itf.doc] || {}).fabricante;
      if (!itf || (q.fabricante && marca && txt(q.fabricante).toLowerCase().split(" ")[0] !== txt(marca).toLowerCase().split(" ")[0])) return null;
      return montar(itf, ks);
    }
    var ac = ACES[txt(q.tipo) + "|" + txt(q.variante)];
    if (ac) return item("", ac) ? montar(item("", ac), ks) : null;
    if (q.tipo === "caixa_sifonada") return item("", "caixa_sifonada") ? montar(item("", "caixa_sifonada"), [txt(q.dn)]) : null;
    if (q.tipo === "caixa_inspecao") return txt(q.dn) === "tigre" && item("", "caixa_inspecao") ? montar(item("", "caixa_inspecao"), null) : null;
    var m = txt(q.material), lista = EQ[m + "|" + q.tipo] || [q.tipo], pri = null, i, it;
    /* primeiro o produto que traz as MEDIDAS da bitola; só depois o que traz apenas o código (a bucha de CPVC tem duas tabelas de cotas e uma de códigos) */
    for (var passo = 0; passo < 2; passo++) for (i = 0; i < lista.length; i++) {
      it = item(m, lista[i]); if (!it) continue;
      if (!pri) pri = it;
      if (ks && achar(it, ks, passo === 0)) return montar(it, ks);
    }
    return pri ? montar(pri, null) : null;
  }
  function daFicha(fc, dn2) {
    if (!fc) return null;
    if (fc.familia) return daPeca({ familia: fc.familia, codigo: fc.codigo });
    return daPeca({ material: fc.material, tipo: fc.tipo, variante: fc.variante, dn: fc.chave != null ? fc.chave : fc.dn, dn2: dn2 });
  }
  function figura(fc) { var p = daFicha(fc); return p ? p.figura : null; }
  function ehFoto(nome) { return txt(nome).slice(-SUF.length) === SUF; }
  function origem(p) { return p ? p.fabricante + ", " + p.documento + (p.pagina ? ", p. " + p.pagina : "") : ""; }

  var API = { daPeca: daPeca, daFicha: daFicha, figura: figura, ehFoto: ehFoto, origem: origem, reiniciar: reiniciar, PASTA: PASTA, itens: function () { return arr(dados().itens); }, docs: function () { return dados().docs; } };
  global.HidFotos = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
