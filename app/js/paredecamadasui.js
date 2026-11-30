/* =====================================================================
 * paredecamadasui.js — A PAREDE PARAMÉTRICA nas Propriedades (29/11/2026).
 *
 * Pedido do Rogério: "eu quero que tenha essas paredes já presetadas, mas se eu
 * quiser entrar numa parede dessa e falar que vai ser um tijolo específico, ou um
 * tijolo de 9, só que de 29… eu vou poder. Espessura de massa: deixa presetado
 * de acordo com a norma, mas paramétrico — para essa obra 1 cm, outra 1,2."
 *
 * O QUE MORA AQUI
 *   · RECEITA (puro, Node-testável): a foto da parede (js/bimarq.js tipoParede)
 *     ↔ a receita do js/alvtipos.js (núcleo + pilhas de cada face + espessuras +
 *     sistema seco + alvenaria). Editar = mudar a receita e remontar a foto — o
 *     catálogo (espessura padrão, peso, fonte) continua o do alvtipos.
 *   · SEÇÕES das Propriedades da parede selecionada: o núcleo (tijolo/bloco/
 *     sistema), a unidade de assentamento e a junta, o quadro seco (montante,
 *     espaçamento, montante duplo, lã), cada camada (trocar, tirar, espessura),
 *     acrescentar camada, o peso por m², a conferência NBR 13749 e o sistema
 *     tabelado do drywall (altura máxima, dB, fogo).
 *   · TIPOS E PADRÕES DA OBRA: "Salvar como tipo da obra" (vira opção do seletor
 *     de tipo) e as espessuras padrão de revestimento e a junta da obra (valem
 *     para a parede nova; "Aplicar a todas as paredes" refaz as que existem num
 *     lote só — um desfazer só). Guardado por obra em
 *     `orcapro:bim:paredes-obra:<obra>` (a forma do js/bim2dui.js desenho2d).
 *
 * As ops são as de sempre: {op:'ajustar', id, campos:{tipoParede: foto}} — o
 * replay dá a mesma parede mesmo que o catálogo mude depois (a foto é o dado).
 * Wood frame fica no editor dele (Editar tipo › Wood Frame).
 *
 * Teste: node tools/test-paredecamadasui.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { var n = typeof v === "number" ? v : parseFloat(String(v == null ? "" : v).replace(",", ".")); return isFinite(n) ? n : (d == null ? 0 : d); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function T() { return global.AlvTipos || null; }
  function A() { return global.BimArq || null; }
  function PS() { return global.ParedeSeca || null; }
  function n1(v) { return String(Math.round(num(v) * 10) / 10).replace(".", ","); }

  /* -------------------------------------------- grupos de troca: a camada só troca por outra do mesmo papel */
  var GRUPOS = {
    base: ["chapisco"],
    argamassa: ["emboco", "reboco", "massa_unica", "gesso_liso", "basecoat"],
    acabamento: ["massa_corrida", "massa_acrilica", "textura", "pintura_latex", "pintura_acril", "ceramica", "porcelanato", "ceramica_seca"],
    chapa: ["chapa_st_125", "chapa_st_15", "chapa_ru_125", "chapa_ru_15", "chapa_rf_125", "chapa_rf_15", "chapa_habito_125", "chapa_glasroc_125", "cimenticia_6", "cimenticia_8", "cimenticia_10", "cimenticia_12", "gesso_acart", "gesso_acart_ru"],
    placa: ["osb_95", "osb", "osb_151", "osb_183"],
    filme: ["membrana_hidrofuga", "barreira_vapor", "impermeabilizacao_wf"]
  };
  function grupoDe(id) { for (var g in GRUPOS) if (GRUPOS[g].indexOf(id) >= 0) return g; return null; }

  /* -------------------------------------------- RECEITA ↔ FOTO */
  /* o tipo de ORIGEM de uma foto editada: "custom:<tipo>#<assinatura>" (o # separa — o id do tipo da obra já tem ":") */
  function baseDe(id) { return String(id || "").replace(/^custom:/, "").replace(/#[a-z0-9]+$/, ""); }
  /* assinatura curta da composição (camadas, espessuras, quadro, alvenaria): duas paredes editadas DIFERENTES não dividem o mesmo id
     (revisão 29/11, M1: a chave do IFC e as tabelas de tipo juntavam composições diferentes) */
  function assinatura(f) {
    var s = JSON.stringify([arr(f.camadas).map(function (k) { return [k.id, Math.round(num(k.e) * 1e5)]; }), f.seco || null, f.alv || null]), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }
  function receitaDe(foto) {
    if (!foto || !arr(foto.camadas).length) return null;
    var cam = arr(foto.camadas), iN = -1;
    cam.forEach(function (k, i) { if (k.face === "nucleo" && iN < 0) iN = i; });
    if (iN < 0) return null;
    var fora = cam.slice(0, iN).reverse(), dentro = cam.slice(iN + 1), esp = {};
    fora.forEach(function (k) { esp["fora:" + k.id] = Math.round(num(k.e) * 1e5) / 100; });
    dentro.forEach(function (k) { esp["dentro:" + k.id] = Math.round(num(k.e) * 1e5) / 100; });
    var base = baseDe(foto.id);
    return { base: base, rotulo: String(foto.rotulo || "").replace(/ \(editado\)$/, ""), nucleo: cam[iN].id, espNucleo: Math.round(num(cam[iN].e) * 1e5) / 100,
             fora: fora.map(function (k) { return k.id; }), dentro: dentro.map(function (k) { return k.id; }), espessuras: esp,
             seco: foto.seco ? clone(foto.seco) : null, alv: foto.alv ? clone(foto.alv) : null, wf: foto.wf ? clone(foto.wf) : null,
             funcao: foto.funcao || (T() && T().TIPOS[base] ? T().TIPOS[base].funcao : null) || null };
  }
  function fotoDe(r, editado) {
    var t = T(), a = A(); if (!t || !a || !r) return null;
    var TP = t.TIPOS[r.base], funcao = r.funcao || (TP ? TP.funcao : undefined);
    var nu = t.NUCLEOS[r.nucleo];
    var mt = t.montar({ id: r.base, base: TP ? r.base : null, rotulo: r.rotulo + (editado ? " (editado)" : ""), funcao: funcao,
                        nucleo: r.nucleo, fora: r.fora, dentro: r.dentro, espessuras: r.espessuras, seco: r.seco, alv: r.alv, wf: r.wf,
                        espessuraNucleo: nu && nu.tipo === "woodframe" ? undefined : (r.espNucleo && nu && Math.abs(r.espNucleo - nu.e) > 0.01 && nu.tipo !== "seco" ? r.espNucleo : undefined) });
    if (!mt.ok) return { erro: mt.motivo };
    var f = a.tipoParede(mt);
    if (f && editado) f.id = "custom:" + r.base + "#" + assinatura(f);
    return f;
  }

  /* classes de bloco que têm composição em alguma família (4,5 / 8 / 14 MPa no SINAPI 06/2026 — 89453 / 104441 / 89455 …) */
  var CLASSES_FBK = { "4.5": 1, "8": 1, "14": 1 };
  function rotFbk(k) { return String(k).replace(".", ",") + " MPa"; }
  /* -------------------------------------------- MUDAR a receita (puro) */
  function mudar(r0, pid, valor) {
    var r = clone(r0), t = T(); if (!r || !t) return null;
    var p = String(pid).replace(/^b2:/, "").split(":");   /* pc:<oque>:… */
    if (p[0] !== "pc") return null;
    var o = p[1];
    if (o === "nucleo") {
      var nn = t.NUCLEOS[valor]; if (!nn) return null;
      var era = t.NUCLEOS[r.nucleo] || {};
      r.nucleo = String(valor); r.espNucleo = nn.e;
      if (nn.tipo !== "seco") r.seco = null; else if (era.tipo !== "seco" || (r.seco && r.seco.montante && nn.seco && r.seco.montante !== nn.seco.montante)) r.seco = { espac: r.seco ? r.seco.espac : 0.6, la: r.seco ? r.seco.la : null };
      if (nn.tipo !== "bloco") r.alv = null; else if (r.alv) delete r.alv.familia;   /* outro bloco: a unidade volta a ser a do núcleo */
      return r;
    }
    if (o === "alv") {
      r.alv = r.alv || {};
      if (p[2] === "familia") { if (valor) r.alv.familia = String(valor); else delete r.alv.familia; }
      else if (p[2] === "junta") { var j = num(valor, 10); if (!(j >= 3 && j <= 30)) return null; r.alv.junta = j; }
      /* classe do bloco (fbk, MPa) — só as classes que têm composição SINAPI (js/alvunidades.js compPorClasse); "" volta à padrão */
      else if (p[2] === "fbk") { if (!valor) delete r.alv.fbk; else if (CLASSES_FBK[String(valor)]) r.alv.fbk = String(valor); else return null; }
      return r;
    }
    if (o === "seco") {
      r.seco = r.seco || {};
      if (p[2] === "espac") { var e = num(valor, 600); if (!(e >= 200 && e <= 800)) return null; r.seco.espac = e / 1000; }
      else if (p[2] === "montante") r.seco.montante = String(valor);
      else if (p[2] === "md") r.seco.md = valor === true || valor === "true";
      else if (p[2] === "la") r.seco.la = valor ? String(valor) : null;
      return r;
    }
    if (o === "esp-nucleo") { var en = num(valor); if (!(en > 10 && en < 600)) return null; r.espNucleo = en; return r; }
    var face = p[2], idx = parseInt(p[3], 10), lista = face === "fora" ? r.fora : (face === "dentro" ? r.dentro : null);
    if (!lista) return null;
    if (o === "e") {   /* espessura de uma camada (mm): vale para as camadas iguais daquela face (a chave do alvtipos é face:id) */
      var mm = num(valor, -1); if (!(mm >= 0 && mm <= 200) || idx < 0 || idx >= lista.length) return null;
      r.espessuras[face + ":" + lista[idx]] = mm;
      return r;
    }
    if (o === "c") {   /* trocar (ou tirar, com valor vazio) a camada idx */
      if (idx < 0 || idx >= lista.length) return null;
      if (!valor) { lista.splice(idx, 1); return r; }
      if (!t.CAMADAS[valor]) return null;
      lista[idx] = String(valor); return r;
    }
    if (o === "add") { if (!t.CAMADAS[valor]) return null; lista.push(String(valor)); return r; }
    return null;
  }

  /* -------------------------------------------- OBRA: padrões e tipos guardados */
  var PREF = "orcapro:bim:paredes-obra:";
  function obraKey() { try { return String((global.Gestao && global.Gestao._bimSel) || "geral"); } catch (e) { return "geral"; } }
  function lerObra() { try { var s = global.localStorage && global.localStorage.getItem(PREF + obraKey()); var o = s ? JSON.parse(s) : null; return o && typeof o === "object" ? o : { padroes: {}, tipos: {} }; } catch (e) { return { padroes: {}, tipos: {} }; } }
  function gravarObra(o) { try { global.localStorage.setItem(PREF + obraKey(), JSON.stringify(o)); } catch (e) {} aplicarObra(o); }
  /* os padrões da obra entram no alvtipos (montar usa quando a espessura não foi digitada) e os tipos da obra viram opções do seletor */
  function aplicarObra(o) {
    var t = T(); if (!t) return;
    o = o || lerObra();
    t.padroesObra = o.padroes || {};
    Object.keys(t.TIPOS).forEach(function (k) { if (/^obra:/.test(k)) delete t.TIPOS[k]; });
    /* A3 (revisão 29/11): o tipo da obra leva a espessura do núcleo e a função — sem elas o núcleo de 190 voltava 140 pelo seletor */
    Object.keys(o.tipos || {}).forEach(function (k) { var r = o.tipos[k], nu = t.NUCLEOS[r.nucleo] || {}; t.TIPOS[k] = { grupoLista: "Tipos desta obra", rotulo: "Obra · " + r.rotulo, funcao: r.funcao || "vedacao", nucleo: r.nucleo, fora: r.fora, dentro: r.dentro, espessuras: r.espessuras, seco: r.seco, alv: r.alv, obra: true,
      espessuraNucleo: nu.tipo === "bloco" || nu.tipo === "concreto" ? r.espNucleo : undefined }; });
    /* M6: o padrão de espessura é lido NA HORA de montar (a obra trocou, o padrão troca junto) */
    t.padroesObraFn = function () { return (lerObra().padroes) || {}; };
  }

  /* -------------------------------------------- AS SEÇÕES das Propriedades */
  function ro(id, rot, v) { return { id: id, rotulo: rot, leitura: true, valor: v == null || v === "" ? "—" : v }; }
  function opcoesCamadas(grupo) {
    var t = T(); return (grupo ? GRUPOS[grupo] : Object.keys(t.CAMADAS)).filter(function (k) { return t.CAMADAS[k]; }).map(function (k) { return { id: k, rotulo: t.CAMADAS[k].rotulo }; });
  }
  function secoes(c) {
    var t = T(); if (!t || !c || !c.tipoParede || c.tipoParede.wf) return [];
    var r = receitaDe(c.tipoParede); if (!r) return [];
    var nu = t.NUCLEOS[r.nucleo] || {}, ps = [], sec = [];
    var opN = Object.keys(t.NUCLEOS).filter(function (k) { var n = t.NUCLEOS[k]; return n.tipo !== "woodframe" && n.tipo !== "blocok" && k !== "drywall_70"; })
      .map(function (k) { return { id: k, rotulo: t.NUCLEOS[k].rotulo }; });
    ps.push({ id: "b2:pc:nucleo", rotulo: "Núcleo (tijolo, bloco ou sistema)", tipo: "lista", valor: r.nucleo, opcoes: opN });
    if (nu.tipo === "bloco") {
      var AU = global.AlvUnidades;
      if (AU && AU.FAMILIAS) {
        var opF = [{ id: "", rotulo: "A do núcleo" }].concat(Object.keys(AU.FAMILIAS).map(function (k) { return { id: k, rotulo: AU.FAMILIAS[k].rotulo }; }));
        ps.push({ id: "b2:pc:alv:familia", rotulo: "Unidade assentada (peça)", tipo: "lista", valor: (r.alv && r.alv.familia) || "", opcoes: opF });
      }
      /* M4 (30/11): classe do bloco só onde a família tem composição por classe (bloco de concreto estrutural 14×19×39 e 14×19×29) */
      var fam4 = global.AlvAssentamento3D && global.AlvAssentamento3D.familiaDe ? global.AlvAssentamento3D.familiaDe(c, false) : null,
          F4 = fam4 && AU && AU.familia ? AU.familia(fam4) : null;
      if (F4 && F4.compPorClasse) {
        var padK = Object.keys(F4.compPorClasse).filter(function (k) { return F4.compPorClasse[k] === F4.comp; })[0];
        var opC = [{ id: "", rotulo: (padK ? rotFbk(padK) : "a da composição") + " (padrão)" }].concat(Object.keys(F4.compPorClasse).filter(function (k) { return k !== padK; })
          .map(function (k) { return { id: k, rotulo: rotFbk(k) + " (SINAPI " + F4.compPorClasse[k] + ")" }; }));
        ps.push({ id: "b2:pc:alv:fbk", rotulo: "Classe do bloco (fbk)", tipo: "lista", valor: (r.alv && r.alv.fbk) || "", opcoes: opC });
      }
      ps.push({ id: "b2:pc:alv:junta", rotulo: "Junta de assentamento", unidade: "mm", tipo: "numero", passo: "1", valor: (r.alv && r.alv.junta) || 10 });
      ps.push({ id: "b2:pc:esp-nucleo", rotulo: "Espessura do núcleo", unidade: "mm", tipo: "numero", passo: "5", valor: r.espNucleo });
    }
    if (nu.tipo === "seco") {
      var sist = (r.seco && r.seco.sistema) || (nu.seco && nu.seco.sistema) || "drywall", P = PS();
      var opM = P ? Object.keys(P.PERFIS).filter(function (k) { return P.PERFIS[k].papel === "montante" && P.PERFIS[k].sist === sist; }).map(function (k) { return { id: k, rotulo: P.PERFIS[k].rotulo }; }) : [];
      ps.push({ id: "b2:pc:seco:montante", rotulo: "Montante", tipo: "lista", valor: (r.seco && r.seco.montante) || (nu.seco && nu.seco.montante), opcoes: opM });
      ps.push({ id: "b2:pc:seco:espac", rotulo: "Espaçamento dos montantes", tipo: "lista", valor: String(Math.round(num(r.seco && r.seco.espac, 0.6) * 1000)), opcoes: [{ id: "400", rotulo: "400 mm" }, { id: "600", rotulo: "600 mm" }] });
      ps.push({ id: "b2:pc:seco:md", rotulo: "Montante duplo", tipo: "sim-nao", valor: !!(r.seco && r.seco.md) });
      var opL = [{ id: "", rotulo: "Sem lã" }].concat(P ? Object.keys(P.LAS).map(function (k) { return { id: k, rotulo: P.LAS[k].rotulo }; }) : []);
      ps.push({ id: "b2:pc:seco:la", rotulo: "Lã mineral na cavidade", tipo: "lista", valor: (r.seco && r.seco.la) || "", opcoes: opL });
    }
    sec.push({ nome: "Composição da parede", params: ps });
    /* as camadas de cada face: trocar (mesmo papel), tirar, espessura */
    ["fora", "dentro"].forEach(function (face) {
      var lp = [];
      r[face].forEach(function (id, i) {
        var cat = t.CAMADAS[id] || {}, g = grupoDe(id), e = r.espessuras[face + ":" + id];
        lp.push({ id: "b2:pc:c:" + face + ":" + i, rotulo: (i + 1) + "ª · " + (cat.rotulo || id), tipo: "lista", valor: id, opcoes: opcoesCamadas(g).concat([{ id: "", rotulo: "(tirar esta camada)" }]) });
        if (num(cat.e) > 0.05) lp.push({ id: "b2:pc:e:" + face + ":" + i, rotulo: "   espessura", unidade: "mm", tipo: "numero", passo: "1", valor: e != null ? e : cat.e });
      });
      lp.push({ id: "b2:pc:add:" + face + ":0", rotulo: "Acrescentar camada", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "—" }].concat(opcoesCamadas(null)) });
      sec.push({ nome: "Camadas — face " + (face === "fora" ? "de fora" : "de dentro") + " (do núcleo para fora)", params: lp });
    });
    /* peso, norma, sistema tabelado */
    var info = [], mt = t.montar({ nucleo: r.nucleo, fora: r.fora, dentro: r.dentro, espessuras: r.espessuras, seco: r.seco, alv: r.alv });
    if (mt.ok) {
      var pq = t.pesoPorM2(mt);
      info.push(ro("b2:pc:peso", "Peso por m² (parede pronta)", pq.peso != null ? n1(pq.peso) + " kg/m²" + (pq.completo ? "" : " (sem o núcleo — " + pq.aviso + ")") : "—"));
      var tb = t.TIPOS[r.base], cf = t.conferir(mt, { faceExterna: tb && tb.interna ? null : "fora" });   /* tipo interno: nenhuma face ao tempo */
      cf.erros.concat(cf.avisos).forEach(function (m, i) { info.push(ro("b2:pc:av" + i, i < cf.erros.length ? "Erro" : "Atenção", m)); });
    }
    var qtd = [];
    if (nu.tipo === "seco" && PS()) {
      try {
        /* os vãos ACEITOS da parede (porta/janela hospedadas): o quadro tem ombreira, verga e o recorte das chapas */
        var vzs = [];
        try { var bb = B(), ee = bb && bb.editarEstado ? bb.editarEstado() : null; if (ee && global.BimEdit) { var vm = global.BimEdit.vaosDasParedes(ee.estado, bb.familiaAvaliar ? function (f, t, i) { return bb.familiaAvaliar(f, t, i); } : null); vzs = vm[c.id] ? vm[c.id].aceitos : []; } } catch (eV) { vzs = []; }
        var q = PS().paraParede(c, vzs);
        if (q && q.ok) {
          if (q.sistemaTabela) { var d = q.sistemaTabela.dados; info.push(ro("b2:pc:sist", "Sistema " + q.sistemaTabela.chave, "altura máx. " + n1(d.alt) + " m · " + d.db[0] + "/" + d.db[1] + " dB (sem/com lã) · fogo " + d.fogo[0] + "/" + d.fogo[1] + " min")); }
          info.push(ro("b2:pc:quadro", "Quadro", q.quant.montante.pecas + " montantes (" + n1(q.quant.montante.metros) + " m) · guia " + n1(q.quant.guia.metros) + " m · " + q.quant.chapas.length + " camadas de chapa"));
          q.avisos.forEach(function (m, i) { info.push(ro("b2:pc:qa" + i, "Atenção", m)); });
          /* O QUANTITATIVO DO QUADRO — o que se compra para montar esta parede (consumos do fabricante citados no js/paredeseca.js) */
          var Q = q.quant;
          qtd.push(ro("b2:pc:q:area", "Área líquida (sem vãos)", n1(Q.areaLiquida) + " m²"));
          qtd.push(ro("b2:pc:q:mont", Q.montante.perfil, n1(Q.montante.metros) + " m · " + Q.montante.pecas + " peças · " + Q.montante.barras + " barras"));
          qtd.push(ro("b2:pc:q:guia", Q.guia.perfil, n1(Q.guia.metros) + " m · " + Q.guia.barras + " barras" + (Q.guia.sinapiInsumo ? " (insumo SINAPI " + Q.guia.sinapiInsumo + ")" : "")));
          Q.chapas.forEach(function (ch, i) { qtd.push(ro("b2:pc:q:ch" + i, ch.rotulo + " · " + (ch.face === "fora" ? "fora" : "dentro"), n1(ch.area) + " m² · " + ch.pecas + " peças (" + ch.inteiras + " inteiras, módulo " + String(ch.modulo).replace(/\./g, ",") + " m) · " + n1(ch.peso) + " kg")); });
          qtd.push(ro("b2:pc:q:paraf", "Parafusos", Q.parafusos.chapaPerfil25 + " chapa-perfil 25" + (Q.parafusos.chapaPerfil35 ? " + " + Q.parafusos.chapaPerfil35 + " de 35" : "") + " · " + Q.parafusos.metalMetal + " metal-metal"));
          qtd.push(ro("b2:pc:q:junta", "Tratamento de juntas", n1(Q.massaJuntaKg) + " kg de massa · " + n1(Q.fitaM) + " m de fita"));
          qtd.push(ro("b2:pc:q:banda", "Banda acústica", n1(Q.bandaAcusticaM) + " m"));
          if (Q.la) qtd.push(ro("b2:pc:q:la", Q.la.rotulo, n1(Q.la.area) + " m² (SINAPI " + Q.la.sinapi + ")"));
          qtd.push(ro("b2:pc:q:peso", "Peso do sistema", n1(Q.peso.total) + " kg (" + n1(Q.peso.porM2) + " kg/m²)"));
          qtd.push(ro("b2:pc:q:sinapi", "Composição SINAPI", Q.sinapi ? Q.sinapi + " (" + Q.faces + ") — " + Q.sinapiObs : Q.sinapiObs));
        }
      } catch (eQ) {}
    }
    var obra = lerObra();
    info.push({ id: "b2:pc:salvar", rotulo: "Tipo da obra", tipo: "botao", rotuloBotao: "Salvar como tipo da obra", fn: function () { ParedeCamadasUI.salvarTipo(c); } });
    info.push({ id: "b2:pc:igualar", rotulo: "Paredes do mesmo tipo", tipo: "botao", rotuloBotao: "Aplicar esta composição a todas", fn: function () { ParedeCamadasUI.aplicarATodas(c); } });
    /* F8 — a COMPOSIÇÃO DO TIPO no orçamento do modelo: o código que o próprio tipo determina (o quadro seco ou a família assentada) */
    try {
      var cmp = ParedeCamadasUI.composicaoDoTipo(c);
      if (cmp && cmp.ok) {
        var rotC = global.OrcModeloUI && OrcModeloUI.rotuloCod ? OrcModeloUI.rotuloCod(cmp.codigo) : cmp.codigo;
        var ja = arr(c.servicos).some(function (s) { return String(s.codigo) === cmp.codigo; });
        var velha = arr(c.servicos).filter(function (s) { return s.rotulo === ROT_TIPO && String(s.codigo) !== cmp.codigo; })[0];
        if (velha) info.push(ro("b2:pc:orcVelha", "Atenção — orçamento", "a composição do tipo gravada nesta parede (" + velha.codigo + ") não é mais a dela (" + cmp.codigo + "): a parede mudou (vão, área ou tipo). Clique em \"Usar a composição do tipo\" para trocar."));
        info.push(ro("b2:pc:orc", "Composição do tipo (orçamento)", rotC + " · por m² de parede (área líquida)" + (cmp.obs ? " — " + cmp.obs : "") + (ja ? " · já está no orçamento desta parede" : "")));
        if (!ja) info.push({ id: "b2:pc:orcUsar", rotulo: "Orçamento do modelo", tipo: "botao", rotuloBotao: "Usar a composição do tipo nesta parede", fn: function () { ParedeCamadasUI.usarComposicao(c); } });
      } else if (cmp && cmp.motivo) info.push(ro("b2:pc:orc", "Composição do tipo (orçamento)", cmp.motivo));
    } catch (eCmp) {}
    /* a prancha de paginação (js/paredepaginacao.js): a elevação numerada que vai para a obra */
    if (global.ParedePaginacao && (nu.tipo === "seco" || nu.tipo === "bloco" || nu.alv || nu.alvPorFuncao))
      info.push({ id: "b2:pc:paginacao", rotulo: "Paginação", tipo: "botao", rotuloBotao: "Abrir a elevação numerada (imprimir / PDF)", fn: function () { ParedeCamadasUI.abrirPaginacao(c); } });
    sec.push({ nome: "Peso, norma e sistema", params: info });
    if (qtd.length) sec.push({ nome: "Quantitativo do quadro (compra)", params: qtd });
    /* padrões de espessura da obra (valem para a parede nova; o botão refaz as que existem) */
    var pd = [];
    [["chapisco", "Chapisco"], ["emboco", "Emboço (fachada)"], ["massa_unica", "Massa única (interna)"], ["reboco", "Reboco"], ["gesso_liso", "Gesso liso"], ["ceramica", "Cerâmica + colante"]].forEach(function (x) {
      var cat = t.CAMADAS[x[0]]; if (!cat) return;
      pd.push({ id: "b2:pc:padrao:" + x[0], rotulo: x[1], unidade: "mm", tipo: "numero", passo: "1", valor: obra.padroes && obra.padroes[x[0]] != null ? obra.padroes[x[0]] : cat.e });
    });
    pd.push({ id: "b2:pc:padrao:junta", rotulo: "Junta de assentamento", unidade: "mm", tipo: "numero", passo: "1", valor: obra.padroes && obra.padroes.junta != null ? obra.padroes.junta : 10 });
    pd.push({ id: "b2:pc:padraoTodas", rotulo: "Paredes existentes", tipo: "botao", rotuloBotao: "Aplicar os padrões a todas as paredes", fn: function () { ParedeCamadasUI.aplicarPadroes(); } });
    sec.push({ nome: "Padrões desta obra (NBR 13749)", params: pd });
    return sec;
  }

  /* -------------------------------------------- AÇÕES (gravam pelas ops do editor) */
  function B() { return global.BIM || null; }
  function status(m) { try { if (global.BimShell && BimShell.status) BimShell.status(m); } catch (e) {} }
  function paredes() { var e = B() && B().editarEstado ? B().editarEstado() : null; return e && e.estado ? arr(e.estado.caixas).filter(function (c) { return c && c.tipo === "parede" && c.b2 && c.tipoParede && !c.tipoParede.wf; }) : []; }
  /* a receita com os padrões da obra no lugar das espessuras de revestimento (e a junta) */
  function comPadroes(r, pad) {
    var x = clone(r);
    ["fora", "dentro"].forEach(function (face) { x[face].forEach(function (id) { if (pad[id] != null) x.espessuras[face + ":" + id] = num(pad[id]); }); });
    if (pad.junta != null && T().NUCLEOS[x.nucleo] && T().NUCLEOS[x.nucleo].tipo === "bloco") { x.alv = x.alv || {}; x.alv.junta = num(pad.junta); }
    return x;
  }
  /* o serviço que o botão "Usar a composição do tipo" grava leva este rótulo — é por ele que a troca acha o que é dela (revisão 30/11, A2) */
  var ROT_TIPO = "Composição do tipo";
  /* ⚠ revisão 30/11 (A1): composição com preço ZERO na base carregada (ex.: 101160 solo-cimento em MG 06/2026) não entra calada a R$ 0 */
  function conferirPreco(r) {
    try {
      var sx = global.Sinapi && Sinapi.obter ? Sinapi.obter(r.codigo) : null;
      if (sx && sx.custoUnitario != null && !(Number(sx.custoUnitario) > 0)) return { ok: false, motivo: "a composição " + r.codigo + " está sem preço (R$ 0,00) na base carregada: orce a peça por outra composição ou pela cotação do fornecedor." };
    } catch (eP) {}
    return r;
  }
  var ParedeCamadasUI = {
    GRUPOS: GRUPOS, baseDe: baseDe, receitaDe: receitaDe, fotoDe: fotoDe, mudarReceita: mudar, comPadroes: comPadroes, secoes: secoes,
    lerObra: lerObra, aplicarObra: aplicarObra,
    /* a op de uma propriedade "b2:pc:…" da parede c → { campos } para o BimArqUI.mudar gravar, ou null */
    campos: function (c, pid, valor) {
      var p = String(pid).replace(/^b2:/, "");
      if (/^pc:padrao:/.test(p)) {   /* padrão da obra: não é op da parede — grava na obra e não repinta a parede */
        var k = p.slice(10), v = num(valor, -1); if (!(v >= 0 && v <= 60)) return null;
        var o = lerObra(); o.padroes = o.padroes || {}; o.padroes[k] = v; gravarObra(o);
        status("Padrão da obra: " + k + " = " + n1(v) + " mm. Vale para a parede nova; \"Aplicar os padrões a todas as paredes\" refaz as que existem.");
        return { soObra: true };
      }
      var r = receitaDe(c && c.tipoParede); if (!r) return null;
      var r2 = mudar(r, p, valor); if (!r2) return null;
      var f = fotoDe(r2, true); if (!f || f.erro) { status(f && f.erro ? f.erro : "Não deu para montar essa composição."); return null; }
      return { tipoParede: f };
    },
    /* A PRANCHA DE PAGINAÇÃO da parede: alvenaria pelo MESMO assentamento do corte (cantos, T, vãos do modelo); parede seca pelo
       quadro do js/paredeseca.js. Devolve o HTML (o teste lê) e abre numa aba para imprimir — sem aba (bloqueada), baixa o arquivo. */
    paginacao: function (c) {
      var PP = global.ParedePaginacao, bb = B(), ee = bb && bb.editarEstado ? bb.editarEstado() : null; if (!PP || !c) return null;
      var st = ee ? ee.estado : null, cc = (st && arr(st.caixas).filter(function (x) { return x.id === c.id; })[0]) || c, tp = cc.tipoParede || {};
      var nucleo = arr(tp.camadas).filter(function (k) { return k.face === "nucleo"; })[0] || {};
      var vzs = [];
      try { if (st && global.BimEdit) { var vm = global.BimEdit.vaosDasParedes(st, bb.familiaAvaliar ? function (f, t2, i) { return bb.familiaAvaliar(f, t2, i); } : null); vzs = vm[cc.id] ? vm[cc.id].aceitos : []; } } catch (eV) { vzs = []; }
      var d = { paredeId: cc.id, paredeNome: cc.nome || cc.id, tipoRotulo: tp.rotulo || "", data: new Date().toLocaleDateString("pt-BR"), vistaAlv: cc.inverterFaces ? "fora" : "dentro" };
      try { if (global.Gestao && Gestao.obraAtual) { var ob = Gestao.obraAtual(); if (ob && ob.nome) d.obra = ob.nome; } } catch (eOb) {}
      if (tp.seco && PS()) {
        d.seca = PS().paraParede(cc, vzs); d.chapas = PS().CHAPAS;
        if (!d.seca || !d.seca.ok) d.motivo = "o quadro seco não fechou (" + ((d.seca && d.seca.motivo) || "sem quadro") + ").";
      } else if (global.AlvAssentamento3D && st) {
        var pg = global.AlvAssentamento3D.paginacaoDe(st, cc.id);
        if (pg && pg.res) {
          d.alvenaria = pg.res;
          d.vaos = arr(pg.entrada && pg.entrada.vaos);
        } else d.motivo = (pg && pg.motivo) || ("o núcleo \"" + (nucleo.rotulo || nucleo.id || "?") + "\" não é uma alvenaria de peça assentada.");
      }
      return { html: PP.documento(d), dados: d };
    },
    /* F8 (30/11/2026) — A COMPOSIÇÃO DO TIPO. Só o código que o TIPO determina sozinho, sem escolha por semelhança (regra 1 do
       js/bimorc.js): parede seca → a composição do quadro (faces de chapa + vão + área, js/paredeseca.js quantificar, conferida na base
       em tools/test-paredeseca.js); alvenaria → a composição da família de assentamento (js/alvunidades.js, conferida em
       tools/test-alvunidades.js). Acabamentos (reboco, pintura, cerâmica) ficam com quem orça: cada um tem várias composições.
       Devolve { ok, codigo, medida: "area", origem, obs } ou { ok: false, motivo }. */
    composicaoDoTipo: function (c) {
      var bb = B(), ee = bb && bb.editarEstado ? bb.editarEstado() : null, st = ee ? ee.estado : null;
      var cc = (st && arr(st.caixas).filter(function (x) { return x.id === c.id; })[0]) || c, tp = cc && cc.tipoParede;
      if (!tp) return { ok: false, motivo: "parede sem tipo: escolha um tipo para o código sair dele." };
      if (tp.seco) {
        if (!PS()) return null;
        var vzs = [];
        try { if (st && global.BimEdit) { var vm = global.BimEdit.vaosDasParedes(st, bb.familiaAvaliar ? function (f, t2, i) { return bb.familiaAvaliar(f, t2, i); } : null); vzs = vm[cc.id] ? vm[cc.id].aceitos : []; } } catch (eV) { vzs = []; }
        var q = PS().paraParede(cc, vzs); if (!q || !q.ok) return { ok: false, motivo: "o quadro seco não fechou." };
        if (!q.quant.sinapi) return { ok: false, motivo: q.quant.sinapiObs };
        /* ⚠ revisão 30/11 (A4): as composições de drywall do SINAPI (96358… 104724) são TODAS de chapa ST 12,5 em montante M70 a ~600 mm
           (analítico MG: 39413 + 39422 2,0006 m/m²). RU, RF, Hábito, montante 48/90, 400 mm ou montante duplo custam outra coisa: sem código. */
        var sq = tp.seco || {}, chapas = arr(q.quant.chapas).map(function (k) { return k.camada; });
        var fora = [];
        if (String(sq.montante || "") !== "M70") fora.push("montante " + (sq.montante || "?") + " (a composição é M70)");
        if (Math.abs(num(sq.espac, 0) - 0.6) > 1e-6) fora.push("montante a " + Math.round(num(sq.espac, 0) * 1000) + " mm (a composição é 600)");
        if (sq.md) fora.push("montante duplo");
        if (!chapas.every(function (k) { return k === "chapa_st_125"; })) fora.push("chapa que não é ST 12,5 (" + chapas.filter(function (k) { return k !== "chapa_st_125"; }).join(", ") + ")");
        if (fora.length) return { ok: false, motivo: "a composição SINAPI de drywall (" + q.quant.sinapi + ") é de chapa ST 12,5 em montante M70 a 600 mm; esta parede tem " + fora.join(", ") + " — orce pelo quadro (perfis e chapas) ou ajuste a composição no analítico." };
        return conferirPreco({ ok: true, codigo: String(q.quant.sinapi), medida: "area", origem: "drywall",
                 obs: "chapa ST 12,5, montante M70 a 600 mm" + (q.quant.la ? "; a lã (SINAPI " + q.quant.la.sinapi + ") é serviço à parte" : "") });
      }
      var A3 = global.AlvAssentamento3D, AU = global.AlvUnidades;
      var fam = A3 && A3.familiaDe ? A3.familiaDe(cc, false) : null, F = fam && AU ? AU.familia(fam) : null;
      if (!F) return { ok: false, motivo: "o núcleo não é alvenaria de peça assentada nem quadro seco: sem composição do tipo." };
      if (!F.comp) return { ok: false, motivo: (arr(F.conferir)[0]) || "a família não tem composição SINAPI." };
      /* ⚠ revisão 30/11 (A3): a "Unidade assentada" é livre no seletor — a composição só vale se a peça tem a largura do núcleo e a função do tipo */
      var uI = AU.unidade(F.pecas.inteiro), nuc = arr(tp.camadas).filter(function (k) { return k.face === "nucleo"; })[0], eN = nuc ? num(nuc.e, 0) : 0;
      if (uI && eN > 0 && Math.abs(uI.l - eN) > 0.005) return { ok: false, motivo: "a unidade escolhida (" + F.rotulo + ", " + Math.round(uI.l * 1000) + " mm) não tem a largura do núcleo (" + Math.round(eN * 1000) + " mm): acerte a unidade ou a espessura do núcleo." };
      var fT = tp.funcao || "vedacao";
      if (F.funcao && F.funcao !== fT) return { ok: false, motivo: "a unidade escolhida é de " + (F.funcao === "estrutural" ? "alvenaria estrutural" : "vedação") + " e a parede é de " + (fT === "estrutural" ? "alvenaria estrutural" : "vedação") + ": a composição da unidade não serve para esta função." };
      /* M4 (30/11): a classe do bloco (fbk) escolhida na parede decide o código; classe sem composição nesta família → sem código */
      var kF = tp.alv && tp.alv.fbk ? String(tp.alv.fbk) : "";
      if (kF && !(F.compPorClasse && F.compPorClasse[kF])) return { ok: false, motivo: "a família " + F.rotulo + " não tem composição SINAPI para fbk " + rotFbk(kF) + (F.compPorClasse ? " (tem: " + Object.keys(F.compPorClasse).map(rotFbk).join(", ") + ")" : "") + ": escolha outra classe ou orce à parte." };
      var codA = kF ? F.compPorClasse[kF] : F.comp;
      var padF = F.compPorClasse ? Object.keys(F.compPorClasse).filter(function (k) { return F.compPorClasse[k] === F.comp; })[0] : null;
      var obsA = F.rotulo + (F.compPorClasse ? " — fbk " + rotFbk(kF || padF) + (kF ? "" : " (padrão; troque a classe nas Propriedades)") : "");
      return conferirPreco({ ok: true, codigo: String(codA), medida: "area", origem: "alvenaria", obs: obsA });
    },
    /* os códigos que são "composição do tipo" (qualquer quadro seco ou família) — a troca de um pelo outro não deixa os dois */
    ROT_TIPO: "Composição do tipo",
    codigosDoTipo: function () {
      var out = {};
      if (PS()) Object.keys(PS().SINAPI).forEach(function (k) { var v = PS().SINAPI[k]; if (v && typeof v === "object") Object.keys(v).forEach(function (q) { out[String(v[q])] = 1; }); });
      var AU = global.AlvUnidades;
      if (AU) Object.keys(AU.FAMILIAS).forEach(function (k) { var F = AU.FAMILIAS[k]; if (F.comp) out[String(F.comp)] = 1; if (F.compPorClasse) Object.keys(F.compPorClasse).forEach(function (q) { out[String(F.compPorClasse[q])] = 1; }); });
      return out;
    },
    /* põe a composição do tipo nos serviços da parede (uma op "orcar": Ctrl+Z desfaz). A que já era do tipo (ex.: 96358 antes da porta)
       é TROCADA no mesmo lugar; os serviços que o usuário escolheu ficam como estão. Idempotente. */
    usarComposicao: function (c) {
      var r = this.composicaoDoTipo(c), bb = B();
      if (!r || !r.ok) { status((r && r.motivo) || "Sem composição do tipo."); return false; }
      if (!bb || !bb.elementoOrcar) return false;
      var ee = bb.editarEstado ? bb.editarEstado() : null, cc = (ee && arr(ee.estado.caixas).filter(function (x) { return x.id === c.id; })[0]) || c;
      var lista = JSON.parse(JSON.stringify(arr(cc.servicos))), trocou = false;
      if (lista.some(function (s) { return String(s.codigo) === r.codigo; })) { status("A composição " + r.codigo + " já está no orçamento desta parede."); return false; }
      /* ⚠ revisão 30/11 (A2): troca SÓ o serviço que este botão gravou (rotulo "Composição do tipo") — o que o usuário escolheu, mesmo com
         código de drywall/alvenaria, fica intocado. O fator dele (perda) é preservado; a medida volta a ser a área líquida. */
      lista.forEach(function (s) { if (!trocou && s.rotulo === ROT_TIPO) { s.codigo = r.codigo; s.medida = "area"; trocou = true; } });
      if (!trocou) lista.unshift({ codigo: r.codigo, medida: "area", fator: 1, rotulo: ROT_TIPO });
      var ok = bb.elementoOrcar(cc.id, lista);
      if (ok) status((trocou ? "Composição do tipo trocada por " : "Composição do tipo no orçamento: ") + r.codigo + " (m² de parede, área líquida).");
      return ok;
    },
    abrirPaginacao: function (c) {
      var r = this.paginacao(c); if (!r) return null;
      var w = null; try { w = global.open("", "_blank"); } catch (eW) { w = null; }
      if (w && w.document) { w.document.open(); w.document.write(r.html); w.document.close(); status("Paginação aberta numa aba nova: Imprimir / salvar PDF."); return "aba"; }
      try {
        var a = global.document.createElement("a"); a.href = URL.createObjectURL(new Blob([r.html], { type: "text/html" }));
        a.download = "paginacao-" + String(c.id).replace(/[^a-z0-9_-]/gi, "") + ".html"; global.document.body.appendChild(a); a.click(); a.remove();
        status("A aba nova foi bloqueada: a paginação foi baixada como arquivo.");
      } catch (eB) {}
      return "arquivo";
    },
    salvarTipo: function (c) {
      var r = receitaDe(c && c.tipoParede); if (!r) return false;
      var nome = r.rotulo;
      try { if (global.prompt) nome = global.prompt("Nome do tipo para esta obra:", r.rotulo) || ""; } catch (e) {}
      if (!nome) return false;
      var o = lerObra(), id = "obra:" + Date.now().toString(36);
      r.rotulo = nome; o.tipos = o.tipos || {}; o.tipos[id] = r; gravarObra(o);
      status("Tipo \"" + nome + "\" salvo nesta obra — aparece no seletor de Tipo das paredes.");
      return id;
    },
    /* "Editar tipo" do Revit: a composição desta parede vale para todas as paredes do MESMO tipo (o id base) — num lote, um desfazer só */
    aplicarATodas: function (c) {
      var base = baseDe(c.tipoParede.id), ops = [];
      paredes().forEach(function (x) { if (x.id !== c.id && baseDe(x.tipoParede.id) === base) ops.push({ op: "ajustar", id: x.id, campos: { tipoParede: clone(c.tipoParede) } }); });
      if (!ops.length) { status("Não há outra parede do tipo \"" + c.tipoParede.rotulo + "\"."); return 0; }
      if (B() && B().editarLote) B().editarLote({ op: "lote", id: "pc" + Date.now().toString(36), origem: "paredes", pedido: "Composição de parede em " + ops.length + " paredes", ops: ops });
      status(ops.length + " paredes do tipo \"" + c.tipoParede.rotulo + "\" com a mesma composição (Ctrl+Z desfaz tudo).");
      return ops.length;
    },
    aplicarPadroes: function () {
      var pad = (lerObra().padroes) || {}, ops = [];
      paredes().forEach(function (x) {
        var r = receitaDe(x.tipoParede); if (!r) return;
        var f = fotoDe(comPadroes(r, pad), /^custom:/.test(String(x.tipoParede.id)) || true);
        function assinatura(t) { return JSON.stringify([arr(t.camadas).map(function (k) { return [k.id, Math.round(num(k.e) * 1e5)]; }), t.alv && t.alv.junta]); }
        if (f && !f.erro && assinatura(f) !== assinatura(x.tipoParede)) ops.push({ op: "ajustar", id: x.id, campos: { tipoParede: f } });
      });
      if (!ops.length) { status("Todas as paredes já estão nos padrões da obra."); return 0; }
      if (B() && B().editarLote) B().editarLote({ op: "lote", id: "pp" + Date.now().toString(36), origem: "paredes", pedido: "Padrões de revestimento da obra", ops: ops });
      status(ops.length + " paredes refeitas com os padrões da obra (Ctrl+Z desfaz tudo).");
      return ops.length;
    }
  };
  try { aplicarObra(); } catch (eA) {}
  global.ParedeCamadasUI = ParedeCamadasUI;
  if (typeof module !== "undefined" && module.exports) module.exports = ParedeCamadasUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
