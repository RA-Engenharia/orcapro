/* =====================================================================
 * hidtracofora.js — O TRAÇAR CALCULADO FORA DA TELA (30/12/2026, pedido 290 do Rogério).
 *
 * O defeito: na casa de dois pavimentos o "Refazer do zero" prendia a tela 45 s de cada vez; o navegador abria "Esta página não está respondendo" e quem usa
 * achava que travou e fechava. A barra só andava entre um aparelho e outro.
 *
 * Aqui o MESMO motor (js/hidkitui.js planejarPassosTentando) roda num processo paralelo do navegador (Web Worker). A tela continua livre: gira o 3D, a barra anda,
 * Cancelar vale na hora. UM ARQUIVO, DOIS LADOS (como o js/madengworker.js):
 *   · na página: HidTracoFora.planejar(opções, avisa, espera) → Promise com o plano; sem Worker, com módulo faltando ou com o modelo lido diferente, calcula na tela, como antes;
 *   · como Worker: carrega MOTORES com importScripts e responde.
 * ⚠ O MODELO TEM DE SER O MESMO: o Worker monta o estado pelas mesmas ops e compara a assinatura com a da página. Uma extensão do replay que falte aqui mudaria o
 *   traçado sem ninguém ver; com a assinatura diferente ele devolve "diferente" e a conta roda na tela. Quem criar extensão nova do BimEdit inclui em MOTORES.
 * ⚠ PERGUNTA: o Worker não tem janela. A pergunta volta para a página, a pessoa responde, e o cálculo recomeça sabendo a resposta (elas saem todas na leitura do modelo).
 * ===================================================================== */
(function (global) {
  "use strict";
  var NO_WORKER = typeof global.importScripts === "function" && typeof global.document === "undefined";
  var MOTORES = [
    "bimvolume.js", "bimedit.js", "escadaformas.js", "bimcurva.js", "bimestrut.js", "bimparam.js", "bimambiente.js", "bimforro.js", "bimcontorno.js", "bimarq.js", "bimtelhado.js", "bimfundacao.js",
    "biminstrede.js", "infops.js", "bimprecisao.js", "bimpintar.js", "bimgraute.js", "bimarmadura.js", "metalpeca.js", "metalacab.js", "metalcriar.js",
    "metalelemento.js", "acoligobra.js", "bimgrupomovel.js", "familia.js", "biminstbiblioteca.js", "bimima.js", "infviaops.js", "bimterreno.js", "infcerca.js", "infcont.js",
    "infponte.js", "infbueiro.js", "infilum.js", "infsinal.js", "bimcobertura.js", "bimforrodrywall.js", "bimrodape.js", "bimtabela.js", "bimanot.js", "bimcotas.js", "bimfases.js",
    "bimgrupos.js", "bimopcoes.js", "piscinaderiv.js", "biminstsinapi.js", "biminstpadraodados.js", "biminst.js", "biminstpiscina.js", "biminstgeodados.js", "biminstportas.js",
    "biminsttransp.js", "biminstprodutodados.js", "biminstgeoreal.js", "hidacabamento.js", "hidpecamotor.js", "biminstgeo.js", "biminstgeoreal-agua.js", "biminstgeoreal-quente.js",
    "biminstgeoreal-linhas.js", "biminstembutido.js", "biminstcolocar.js", "biminstprevia.js", "biminstnivel.js", "biminstpadrao.js", "hidnormasdados.js", "hidnormas.js", "hidpecasdados.js", "hidgaleria.js",
    "hidpecas.js", "hidhidraulica.js", "hidperda.js", "hidprograma.js", "hidgrafo.js", "hidaf.js", "hides.js", "hidrota.js", "hidencaixe.js", "hidcriterios.js", "hidbocas.js",
    "hidcaixaficha.js", "hidfambocas.js", "hidligar.js", "hidmao.js", "hidsugestao.js", "hidperfil.js", "hidlinharef.js", "hidkitdados.js", "hidkit.js", "hidcaimento.js",
    "hidambiente.js", "hidtracoinv.js", "hidventprimario.js", "hidjaligado.js", "hidopcoes.js", "hidmanter.js", "hidsemsubir.js", "hidreligar.js", "hidimplantacao.js",
    "hidnivel.js", "hidcidados.js", "hidcigeo.js", "hidventgeo.js", "hidprecomercadodados.js", "hidprecomercado.js", "hidrede.js", "hidpredio.js", "hidbombas.js",
    "hidpressaodados.js", "hidpressao.js", "hidhidrometro.js", "hidaq.js", "hidap.js", "hidpluvial.js", "hidcaixas.js", "hidcaixa90.js", "hidligacaixa.js", "hidautocorrige.js",
    "hidinc.js", "hiddimensionar.js", "hiddncoerente.js", "hidcatalogo.js", "hidloucaforma.js", "hidlouca.js", "hidcatalogosn.js", "hidcatalogotg.js", "hidcatalogoam.js",
    "hidfichadesenho.js", "hidmistfam.js", "hidfamilias.js", "hidtrat.js", "hidete.js", "hideta.js", "hidtanques.js", "hidind.js", "hidchuva.js", "hidtextodoc.js",
    "hidmemorial.js", "hidplanilhas.js", "hidprumadas.js", "hidisometrico.js", "hidquadro.js", "hidpecareal.js", "hiddetreal.js", "hidparedes.js", "hidrender3d.js",
    "hidvistaiso.js", "hidtemplates.js", "hidmanual.js", "hiddoclinks.js", "hidbanheira.js", "hidgas.js", "hidgasfam.js", "hidgasrede.js", "hidaqtraco.js", "hidpressaocores.js",
    "hidbarrilete.js", "hidbaseapoio.js", "hidlimpar.js", "hidloucapresa.js", "hidkitui.js", "hidequipar.js", "hidsubirtubo.js", "hideditar.js", "hidcanto.js", "hidlados.js",
    "hidguias.js", "hidpontas.js", "hideditarui.js", "hidcadtubo.js", "hidparede.js", "hidcaixareligar.js", "hidconflito.js", "hidtransformar.js", "hidpavimentos.js",
    "hidpiscinadados.js", "hidpiscina.js", "hidpiscinafam.js", "hidpiscinarede.js", "hidpiscinadoc.js", "hidpiscinaui.js", "hidcalcvivo.js", "hidselecao.js", "hidfichapeca.js",
    "hidsubstituir.js", "hidselrede.js", "hidtrava.js", "hidsetas.js", "hidvistacalc.js", "hidmistura.js", "hidtranspauto.js", "hidcalcui.js", "hidpropsdados.js", "hidpeso.js",
    "hidmanualpecas.js", "hidprops.js", "bimmodelovista.js", "biminsttipos.js", "biminstcomponentes.js", "biminstcon.js", "biminstarr.js", "bimalinharinst.js", "infloteops.js",
    "biminstconectar.js", "biminstpartir.js", "bimunidades.js", "bimvinculos.js", "hidseguirparede.js", "hidligado.js", "bimelevar.js", "biminstjanela.js",
    "util.js", "bimacabvis.js", "bimdelimita.js", "bimuniao.js", "partesmoveis.js", "familiamalha.js", "mobgeo.js", "bimtelhadoparam.js", "familiaspiscina.js", "familiasra.js", "familiasmob.js", "familiasandaime.js", "marmorariadados.js", "marmoraria.js", "marcenaria.js", "bimcoreshid.js", "hidpecafoto.js", "elefoto.js", "elesimbolos.js", "hidralofoto.js", "hidcaixafoto.js", "climfamilias.js", "esquadriareal.js", "bimpintarcat.js", "bimeixo.js", "elecatalogodados.js", "elefamiliasgeo.js", "elefamilias.js", "elegeo.js"
  ];
  var ENTRADAS = ["uso", "valores", "populacao", "alim", "rec", "opcAF", "aq", "ap", "inc", "tr", "ind", "clima", "destinosAP", "hidTemplate"];
  var ESPERA_CARGA_MS = 40000, OCIOSO_MS = 180000;   // hid:ok ms: carregar os módulos; soltar a memória depois de 3 min sem uso
  function arr(a) { return Array.isArray(a) ? a : []; }
  function copia(x) { return x === undefined ? undefined : JSON.parse(JSON.stringify(x)); }
  /* a assinatura do modelo: por coleção, o tamanho e a soma do texto. Barata (ms) e muda com qualquer número diferente */
  function assinatura(est) {
    var o = {};
    Object.keys(est || {}).sort().forEach(function (k) { if (typeof est[k] === "function") return; var t; try { t = JSON.stringify(est[k]); } catch (e) { t = "?"; } if (t === undefined) return; var h = 0; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; o[k] = t.length + ":" + h; });
    return o;
  }
  function difere(a, b) { var d = []; Object.keys(a).concat(Object.keys(b)).forEach(function (k) { if (a[k] !== b[k] && d.indexOf(k) < 0) d.push(k); }); return d; }

  /* ⚠ A PEÇA TAMBÉM TEM DE SER A MESMA (30/12/2026): sem o módulo da marmoraria a cuba saía 3 mm fora e o ramal ia junto; sem os da mobília, 47 peças da casa
   * de exemplo saíam diferentes e a conta voltava para a tela. A página manda PRONTA a medida de cada peça que já está no projeto (é o que ela mesma usaria);
   * o Worker só calcula a que ele próprio criar ou mudar. A malha de desenho não vai: o traçado não a lê e ela pesa. */
  function chavePeca(id, tipo, inst) { return id + "|" + (tipo || "") + "|" + JSON.stringify(inst || {}); }
  function medidas(est, aval) {
    var o = {}; arr(est && est.familias).forEach(function (f) {
      var k = chavePeca(f.famId, f.tipoId, f.inst); if (o[k] !== undefined) return; var r = null; try { r = aval(f.famId, f.tipoId, f.inst); } catch (e) { return; }
      if (!r) return; var t = {}; Object.keys(r).forEach(function (q) { if (q !== "mob" && q !== "simboloPlanta") t[q] = r[q]; }); o[k] = copia(t);
    }); return o;
  }

  /* ---------------------------------------------------------------- a PÁGINA */
  var W = null, solta = null;
  function larga() { if (W) { try { W.terminate(); } catch (e) {} } W = null; }
  function U() { return global.HidKitUI; }
  /* os dados simples da tela do Traçar (tipo da caixa, baldrame, alturas…): tudo que não é função nem prévia em curso */
  function dadosDe(o) { var d = {}; Object.keys(o || {}).forEach(function (k) { var v = o[k]; if (typeof v === "function" || v instanceof RegExp || /^_(plano|previa|tracando|cx|vistos|ag|oc|sig)/i.test(k) || k === "ultimo") return; try { var c = copia(v); if (c !== undefined) d[k] = c; } catch (e) {} }); return d; }
  function pedido(o) {
    var b = global.BIM, c = U()._ctx(), G = global.Gestao, HC = global.HidCalcUI, HP = global.HidPiscinaUI, ops0 = b.editarOps(), fams = {}, ls = {}, obra = null, E = HC && HC.estado, ent = {};
    arr(c.estado.familias).forEach(function (f) { if (!(f.famId in fams)) fams[f.famId] = b.familiaDef ? copia(b.familiaDef(f.famId)) : null; });
    try { for (var i = 0; i < global.localStorage.length; i++) { var k = global.localStorage.key(i); if (/^orcapro:(hid|ta)[:\-]/.test(k) || k === U().CHAVE_ZERO) ls[k] = global.localStorage.getItem(k); } } catch (e) {}
    try { var ob = G && G._bimSel && global.Store && global.Auth ? global.Store.obter(global.Auth.empresaId(), "obras", G._bimSel) : null; if (ob) obra = { id: ob.id, criadoEm: ob.criadoEm, cidade: ob.cidade, uf: ob.uf, local: ob.cidade ? "" : ob.local }; } catch (e2) {}
    if (E) ENTRADAS.forEach(function (k2) { ent[k2] = copia(E[k2]); });
    var op = {}; Object.keys(o).forEach(function (k3) { if (k3 !== "_ctl" && o[k3] !== undefined) op[k3] = copia(o[k3]); });
    return { tipo: "tracar", opcoes: op, ops: copia(ops0), extra: c.ops !== ops0 ? copia(c.ops.slice(0, c.ops.length - ops0.length)) : null, assina: assinatura(c.estado), medidas: medidas(c.estado, b.familiaAvaliar), fams: fams, ls: ls, obra: obra, obraSel: G && G._bimSel || "",
      obraAtual: b.obraAtual ? copia(b.obraAtual()) : null, ent: ent, U: dadosDe(U()), pisc: HP && HP.params ? copia(HP.params) : null, piscIfc: HP && HP._elementosIfc ? copia(HP._elementosIfc()) : null, nOps: ops0.length };
  }
  function scriptBase() { return "js/hidtracofora.js" + (global.ORCAPRO_VER ? "?v=" + global.ORCAPRO_VER : ""); }
  function podeFora() { return typeof global.Worker !== "undefined" && !!global.document && !!global.location && /^https?:$/.test(global.location.protocol) && !HidTracoFora.desligado; }

  function planejar(o, avisa, espera) {
    var H = U(), ctl = o._ctl || {}; HidTracoFora.ultimo = { fora: false, motivo: "" };
    function naTela(m) { HidTracoFora.ultimo = { fora: false, motivo: m }; try { console.warn("Traçar: calculando na tela (" + m + ")"); } catch (e) {} return H.planejarPassosTentando(o, avisa, espera); }
    if (!podeFora()) return naTela("sem processo paralelo");
    var ped; try { ped = pedido(o); } catch (e) { return naTela("não consegui preparar: " + (e && e.message)); }
    ped.respostas = {}; clearTimeout(solta);
    return new Promise(function (ok, falha) {
      var fim = false, relogio = null, vigia = null, id = String(Math.random()).slice(2), carregou = false;
      function acaba(fn, x, matar) { if (fim) return; fim = true; clearTimeout(relogio); clearInterval(vigia); if (matar) larga(); else solta = setTimeout(larga, OCIOSO_MS); fn(x); }
      function volta(m) { if (fim) return; if (ctl.pedido === "cancelar") { acaba(falha, H._erroCancelado(), true); return; } acaba(function () { naTela(m).then(ok, falha); }, null, true); }
      try { if (!W) W = new global.Worker(scriptBase()); } catch (e) { fim = true; naTela("o navegador recusou").then(ok, falha); return; }
      relogio = setTimeout(function () { volta("os módulos não carregaram a tempo"); }, ESPERA_CARGA_MS);
      W.onerror = function (e) { volta("erro no processo paralelo: " + (e && e.message)); };
      W.onmessage = function (ev) {
        var m = ev.data || {}; if (m.id !== id || fim) return;
        if (m.tipo === "carregou") { carregou = true; clearTimeout(relogio); return; }
        if (m.tipo === "avisa") { if (ctl.pedido !== "cancelar" && avisa) avisa(m.f, m.t); return; }
        if (m.tipo === "pode") { ctl.pode = m.q; if (typeof ctl.aoPoder === "function") ctl.aoPoder(m.q); return; }
        if (m.tipo === "pergunta") { ped.respostas[m.texto] = !!H._confirmar(m.texto); W.postMessage(ped); return; }
        if (m.tipo === "diferente") { volta(m.motivo); return; }
        if (m.tipo === "erro") { volta(m.motivo); return; }
        if (m.tipo === "fim") {
          HidTracoFora.ultimo = { fora: true, motivo: "", ms: m.ms };
          if (global.BIM.editarOps().length !== ped.nOps) { acaba(falha, new Error("o modelo mudou enquanto eu calculava. Nada foi gravado: trace de novo.")); return; }
          acaba(ok, m.plano);
        }
      };
      /* ⚠ CANCELAR É NA HORA: encerra o processo, sem esperar o aparelho da vez terminar. "Usar o que já ficou pronto" espera o fim do aparelho em curso */
      var avisado = false; vigia = setInterval(function () { if (ctl.pedido === "cancelar") acaba(falha, H._erroCancelado(), true); else if (ctl.pedido && !avisado) { avisado = true; W.postMessage({ tipo: "parar", pedido: ctl.pedido, id: id }); } }, 80);   // hid:ok ms
      ped.id = id; if (avisa) avisa(0, "Preparando o cálculo"); W.postMessage(ped);
    });
  }

  /* ---------------------------------------------------------------- o WORKER */
  function ligarWorker() {
    var ver = (/\?.*$/.exec(String(global.location && global.location.search || "")) || [""])[0], faltou = null, ls = {}, vivo = null, cache = {}, defs = {};
    var guarda = { getItem: function (k) { return Object.prototype.hasOwnProperty.call(ls, k) ? ls[k] : null; }, setItem: function (k, v) { ls[k] = String(v); }, removeItem: function (k) { delete ls[k]; }, key: function (i) { return Object.keys(ls)[i] || null; } };
    try { Object.defineProperty(guarda, "length", { get: function () { return Object.keys(ls).length; } }); Object.defineProperty(global, "localStorage", { value: guarda, configurable: true }); } catch (e) {}
    if (typeof global.window === "undefined") global.window = global;
    function diz(m) { m.id = vivo && vivo.id; global.postMessage(m); }
    function carregar() { if (faltou) return; faltou = []; MOTORES.forEach(function (a) { try { global.importScripts(a + ver); } catch (e) { faltou.push(a + " (" + (e && e.message) + ")"); } }); }
    function rodar(p) {
      vivo = { id: p.id, ctl: { pedido: null, pode: null, aoPoder: function (q) { diz({ tipo: "pode", q: q }); } } }; var eu = vivo, t0 = Date.now();
      carregar(); if (faltou.length) { diz({ tipo: "erro", motivo: "faltou módulo: " + faltou.slice(0, 3).join(", ") }); return; }
      diz({ tipo: "carregou" }); ls = p.ls || {}; defs = p.fams || {}; cache = {};
      var BE = global.BimEdit, H = global.HidKitUI, est = null, rf = null, HC = global.HidCalcUI, sem = null;
      function fam(id) { return defs[id] || (global.HidFamilias && global.HidFamilias.porId ? global.HidFamilias.porId(id) : null); }
      global.Gestao = { _bimSel: p.obraSel }; global.Auth = { empresaId: function () { return ""; } }; global.Store = { obter: function () { return p.obra; }, listar: function () { return []; } };
      global.BIM = {
        editarOps: function () { return p.ops; }, editarEstado: function () { est = est || BE.aplicar(p.ops); return { estado: est, ops: p.ops.length }; }, selecao: function () { return { uids: [] }; }, obraAtual: function () { return p.obraAtual; },
        refIfcContexto: function () { if (!p.extra || !p.extra.length) return null; if (!rf) { var t = p.extra.concat(p.ops); rf = { ops: t, estado: BE.aplicar(t) }; } return rf; },
        familiaBase: function (id) { var f = fam(id); return f && f.mob || null; },
        familiaAvaliar: function (id, tipo, inst) { var f = fam(id); if (!f) return null; var k = chavePeca(id, tipo, inst); if (p.medidas && p.medidas[k]) return p.medidas[k]; return cache[k] || (cache[k] = global.Familia.avaliar(f, tipo, inst || {})); }
      };
      var c = H._ctx(), dif = difere(p.assina, assinatura(c.estado)); if (dif.length) { diz({ tipo: "diferente", motivo: "o modelo lido saiu diferente em " + dif.slice(0, 6).join(", ") }); return; }
      Object.keys(p.U || {}).forEach(function (k) { H[k] = p.U[k]; });
      if (HC) { try { var E = HC.estado; Object.keys(p.ent || {}).forEach(function (k) { if (p.ent[k] !== undefined) E[k] = p.ent[k]; }); } catch (e) {} }
      if (global.HidPiscinaUI) { if (p.pisc) global.HidPiscinaUI.params = p.pisc; global.HidPiscinaUI._elementosIfc = function () { return p.piscIfc || []; }; }
      H._confirmar = function (t) { if (Object.prototype.hasOwnProperty.call(p.respostas, t)) return p.respostas[t]; if (!sem) sem = t; return false; };
      var o = p.opcoes; o._ctl = vivo.ctl;
      H.planejarPassosTentando(o, function (f, t) { if (eu === vivo && !sem) diz({ tipo: "avisa", f: f, t: t }); }, function (fn) { setTimeout(function () { if (eu !== vivo) return; if (sem) { diz({ tipo: "pergunta", texto: sem }); vivo = { id: p.id }; return; } fn(); }, 0); }).then(function (P) {
        if (eu !== vivo) return; if (sem) { diz({ tipo: "pergunta", texto: sem }); return; }
        diz({ tipo: "fim", plano: P, ms: Date.now() - t0 });
      }).catch(function (e) { if (eu === vivo) diz({ tipo: "erro", motivo: String(e && e.message || e) }); });
    }
    /* os módulos podem pendurar um onmessage deles: só este atende */
    global.addEventListener("message", function (ev) { var m = ev.data || {}; if (m.tipo === "parar") { if (vivo && vivo.id === m.id && vivo.ctl) vivo.ctl.pedido = m.pedido; return; } if (m.tipo === "tracar") { try { rodar(m); } catch (e) { diz({ tipo: "erro", motivo: String(e && e.message || e) }); } } });
  }

  var HidTracoFora = { planejar: planejar, MOTORES: MOTORES, assinatura: assinatura, difere: difere, desligado: false, ultimo: null, _pedido: pedido, _larga: larga };
  global.HidTracoFora = HidTracoFora;
  if (NO_WORKER) ligarWorker();
  else if (typeof module !== "undefined" && module.exports) module.exports = HidTracoFora;
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : global));
