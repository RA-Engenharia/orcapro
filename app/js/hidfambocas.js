/* =====================================================================
 * hidfambocas.js — OS LIMITES DAS BOCAS DAS FAMÍLIAS DE CAIXA/RALO (18/12/2026, uso real do Rogério na 1.2.580).
 *
 * O DEFEITO: numa caixa sifonada da ficha (Tigre 27019919) ele gravou à mão, nas Propriedades, "Entrada prof" = 0,20 m e "Prolongador" = 0,20 m. O corpo
 * da caixa tem 0,10 m: a entrada ficou 0,20 m ABAIXO do topo, muito abaixo da saída (que fica a 0,055 m do fundo) — uma boca de entrada sob a saída não guarda
 * o fecho hídrico (o esgoto da saída volta pela entrada), e o conector ficou longe do corpo. Nada no painel impedia o número.
 *
 * AS TRÊS COISAS DESTE MOTOR (puro, ES5, Node-testável; a tela é a seção das Propriedades no fim do arquivo):
 *   · limites(famId, av)            a faixa válida de cada parâmetro que mexe numa boca (Entrada_prof, Saida_altura, Bocas_abaixo_topo);
 *   · validarEdicao(...)            o que o painel chama ANTES de gravar: valor fora da faixa NÃO é gravado, e a mensagem traz os números;
 *   · diagnostico(...)              o dado JÁ gravado fora da faixa (projeto salvo, ou o que o Rogério gravou): o painel avisa e oferece duas saídas,
 *                                   cada uma numa op só (um Ctrl+Z desfaz). NUNCA corrige sozinho: o desenho segue o conector (js/hidlouca.js bocasDe).
 *
 * A REGRA do limite de Entrada_prof junta duas coisas, as duas da mesma conta do desenho (js/hidfamilias.js ligarBocas → conector.cabe):
 *   · NO CORPO: a bolsa (raio = meia DN + 8 mm) cabe inteira entre o piso (topo, ou o porta-grelha) e o fundo do corpo → mínimo = raio da bolsa − Prolongador (nada acima do
 *     piso; antes era 0, e a bolsa furava o piso) e máximo = Altura − raio;
 *   · FECHO HÍDRICO (js/hidbocas.js yMinEntrada): a cota mais baixa do EIXO da entrada é a geratriz de baixo da entrada no nível da geratriz de baixo da saída →
 *     yMin = y(saída) − DN(saída)/2 + DN(entrada)/2.
 * Entrada_prof não é "profundidade da caixa": para descer a caixa inteira o parâmetro é o PROLONGADOR (a peça real que existe, SINAPI 11735) — por isso a
 * mensagem manda para ele e as automações (Unir à conexão, Ajustar caixa ao tubo, Ligar) nunca usam Entrada_prof para ajustar.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok arredondamento a 0,1 mm (formatação)
  /* as famílias de caixa/ralo — a mesma lista de FAMILIAS_CAIXA do js/hideditar.js (aquela não é exportada) */
  var FAMILIAS = { "hid-caixa-sifonada": 1, "hid-ralo": 1, "hid-ralo-linear": 1, "hid-caixa-gordura": 1, "hid-caixa-inspecao": 1, "hid-caixa-areia": 1,
    "hid-tg-girafacil": 1, "hid-tg-ralo-conico": 1, "hid-tg-ralo-cilindrico": 1, "hid-tg-ralo-quadrado": 1, "hid-tg-ralo-articulado": 1 };
  var TOL_LIGADO = 0.02;   // hid:ok tolerância de ligação (geometria, 2 cm)
  /* o raio da bolsa de uma boca: meia DN + 8 mm (a luva da ficha, js/biminstgeo.js cotasConexao od) — o MESMO número do conector.cabe (js/hidfamilias.js cabeDa). DN 0 = o dimensionamento define: 100 */
  /* o TOPO da entrada: o tubo (meia DN) fica 5 mm abaixo do topo — a convenção da ficha (Entrada_prof padrão = meia DN + 5 mm = 0,025 m no DN 40); mudar isso moveria os conectores dos clientes */
  function eixoTopo(dn) { return ((dn > 0 ? dn : 100) / 2 + 5) / 1000; }   // hid:ok meia DN + 5 mm da ficha (mm → m)
  function rBolsa(dn) { return ((dn > 0 ? dn : 100) + 16) / 2000; }   // hid:ok meia DN + 8 mm (mm → m)
  function tipoLegado(famId, tipoId) {
    var H = dep("HidFamilias", "./hidfamilias.js"), f = H && H.porId ? H.porId(famId) : null;
    /* ⚠ "-ficha" substituído por outro "-ficha" fica escondido, mas as bocas dele continuam vindo dos parâmetros: o conserto vale */
    return !!(f && !/-ficha$/.test(String(tipoId)) && arr(f.tipos).some(function (t) { return t.id === tipoId && t.legado; }));
  }
  /* "vai de A a B m", ou "só A m" quando a faixa é um ponto só */
  function faixa(a, b) { return Math.abs(b - a) < 0.0005 ? "só " + m3(a) + " m" : "vai de " + m3(a) + " a " + m3(b) + " m"; }   // hid:ok 0,5 mm = metade da casa de 1 mm do texto (formatação)
  function m3(v) { return (Math.round(v * 1000) / 1000).toFixed(3).replace(".", ","); }   // hid:ok 3 casas no texto (formatação)
  function nomeParam(p) { return String(p).replace(/_/g, " "); }
  function conector(av, id) { return arr(av && av.conectores).filter(function (k) { return k.id === id; })[0] || null; }

  /* as faixas: { Parametro: { min, max, aceita0, texto(n) } } — vazio quando a família não tem o parâmetro */
  function limites(famId, av) {
    var L = {}, v = (av && av.valores) || {};
    if (!FAMILIAS[famId] || !av) return L;
    if (famId === "hid-caixa-sifonada") {
      var e = conector(av, "entrada"), s = conector(av, "saida");
      if (!e || !s) return L;
      var dnE = num(e.dn, 0), dnS = num(s.dn, 0), ep = num(v.Entrada_prof, 0), alt = num(v.Altura, 0), pl = num(v.Prolongador, 0), rE = rBolsa(dnE), rS = rBolsa(dnS);
      /* yMinEntrada (js/hidbocas.js): s.y − s.dn/2000 + dnE/2000. Prolongador sai da conta (sobe e desce as duas bocas juntas) */
      var yMin = s.y - dnS / 2000 + dnE / 2000;   // hid:ok meio-DN (mm → m)
      var fecho = ep + (e.y - yMin);
      var epMin = r4(eixoTopo(dnE))   /* FIXO (meia DN + 5 mm): o Prolongador desce o corpo e as bocas juntos, o topo de referência anda com ele */, epMax = Math.max(epMin, r4(Math.min(fecho, alt - rE)));
      L.Entrada_prof = { min: epMin, max: epMax, texto: function (n) {
        return nomeParam("Entrada_prof") + " " + faixa(epMin, epMax) + " nesta caixa (o tubo da entrada fica 5 mm abaixo do topo, como na ficha, e a bolsa tem de caber no corpo, e acima da saída para guardar o fecho hídrico). Para descer a caixa inteira use o Prolongador."; } };
      /* a saída: 0 = no fundo (como a ficha); com valor, o eixo fica com a bolsa inteira no corpo (de um raio acima do fundo até um raio abaixo do piso) e com a entrada ainda acima dela (mesma regra do fecho) */
      var sMin = r4(rS), sMax = Math.max(sMin, r4(Math.min(alt - rS, alt - ep + (dnS - dnE) / 2000)));   // hid:ok meio-DN (mm → m)
      L.Saida_altura = { min: sMin, max: sMax, aceita0: true, texto: function (n) {
        return nomeParam("Saida_altura") + " " + faixa(sMin, sMax) + " nesta caixa (ou 0 = no fundo): a bolsa da saída tem de caber no corpo e a entrada ficar acima dela para guardar o fecho hídrico. Para descer a caixa inteira use o Prolongador."; } };
      return L;
    }
    if ((famId === "hid-caixa-gordura" || famId === "hid-caixa-inspecao") && v.Estilo_tigre) {
      /* as bocas Tigre ficam a Bocas_abaixo_topo do topo do corpo (letra C da ficha); 0 = a regra antiga (Altura) */
      var corpo = num(v.Corpo_altura, 0), dnM = Math.max(num(v.DN_entrada, 0), num(v.DN_saida, 0), 100), r = dnM / 2000;   // hid:ok meio-DN (mm → m); 100 = DN da ficha quando o tipo não traz
      var bMin = r4(r), bMax = r4(corpo - r);
      if (bMax >= bMin) L.Bocas_abaixo_topo = { min: bMin, max: bMax, aceita0: true, texto: function (n) {
        return nomeParam("Bocas_abaixo_topo") + " vai de " + m3(bMin) + " a " + m3(bMax) + " m (ou 0 = a regra antiga): a boca tem de ficar dentro do corpo de " + m3(corpo) + " m. Para descer a caixa inteira use o Prolongador."; } };
    }
    return L;
  }
  function famDe(estado, id) { id = String(id).replace(/^edit:/, ""); return arr(estado && estado.familias).filter(function (f) { return String(f.id) === id; })[0] || null; }
  function avaliar(avaliarFam, fi) { try { return avaliarFam(fi.famId, fi.tipoId, fi.inst || {}); } catch (e) { return null; } }

  /* ANTES de gravar: { ok } | { ok:false, erro } — o painel chama pelo nome do parâmetro de instância */
  function validarEdicao(estado, avaliarFam, ids, nome, valor) {
    var n = Number(valor); if (valor === "" || valor == null || !isFinite(n)) return { ok: true };
    for (var i = 0; i < arr(ids).length; i++) {
      var fi = famDe(estado, ids[i]); if (!fi || !FAMILIAS[fi.famId]) continue;
      var lim = HidFamBocas.limites(fi.famId, avaliar(avaliarFam, fi))[nome]; if (!lim) continue;
      if (n === 0 && lim.aceita0) continue;
      if (n < lim.min - 1e-9 || n > lim.max + 1e-9) return { ok: false, erro: lim.texto(n) };   // hid:ok folga de ponto flutuante
    }
    return { ok: true };
  }

  /* o que está ligado em cada boca: a MESMA busca do resto do hidro (BimInst.rede → ligacoes, alvo = id do conector) */
  function ligadosPorBoca(estado, avaliarFam, id) {
    var I = BI(), out = {}; if (!I) return out;
    var R = I.rede(estado, avaliarFam);
    arr(R.ligacoes).forEach(function (l) { if (String(l.famInst) === String(id) && l.alvo) { var b = String(l.alvo).split(":").pop(); (out[b] = out[b] || []).push(l.trecho); } });
    return out;
  }
  function ehEntrada(b) { return /^entrada/.test(b); }
  function lista(ts) { var u = ts.filter(function (t, i, a) { return a.indexOf(t) === i; }); return u.length ? u.slice(0, 6).join(", ") + (u.length > 6 ? " e mais " + (u.length - 6) : "") : ""; }   // hid:ok no máximo 6 nomes no texto (formatação)

  /* a PARÂMETRO DE TIPO (Saida_altura, Bocas_abaixo_topo, Entrada_prof editados em "Editar tipo"): { Nome: valor } → null | texto do erro. Mesmo limite e mesma mensagem da instância. */
  function validarValoresTipo(estado, avaliarFam, fi, valores) {
    if (!fi || !FAMILIAS[fi.famId]) return null;
    /* a FAIXA é a da caixa DEPOIS da edição: mudar Altura e Saida_altura no mesmo "Editar tipo" é julgado pela Altura nova (o corpo já terá o tamanho novo) */
    var fi2 = { id: fi.id, famId: fi.famId, tipoId: fi.tipoId, inst: JSON.parse(JSON.stringify(fi.inst || {})) }, tv = fi2.inst.$tipo = fi2.inst.$tipo || {};
    Object.keys(valores || {}).forEach(function (k) { if (valores[k] !== "" && valores[k] != null) tv[String(k).replace(/^fam:/, "")] = valores[k]; });
    var avD = avaliar(avaliarFam, fi2) || avaliar(avaliarFam, fi);
    var lim = HidFamBocas.limites(fi.famId, avD), erro = null;
    Object.keys(valores || {}).forEach(function (k) {
      var nome = String(k).replace(/^fam:/, ""), l = lim[nome], n = Number(valores[k]); if (erro || !l || !isFinite(n) || valores[k] === "" || valores[k] == null) return;
      if (n === 0 && l.aceita0) return;
      if (n < l.min - 1e-9 || n > l.max + 1e-9) erro = l.texto(n);   // hid:ok folga de ponto flutuante
    });
    return erro;
  }

  /* as bocas FORA DO CORPO (conector.cabe = 0, js/hidfamilias.js ligarBocas): o anel do conector fica onde o tubo liga, e a bolsa é desenhada na altura da ficha (como antes) */
  function bocasFora(av) { return arr(av && av.conectores).filter(function (k) { return k.cabe === 0; }); }

  /* o que mostrar para a caixa: null | { id, param, atual, min, max, desvio, texto, opcoes:[{ id, rotulo, ops, soltos:[trechos], texto }], fora:[{id,y,dn}], semBotao:bool }.
     ⚠ Nunca corrige sozinho. Botões SÓ onde um parâmetro conserta (Entrada_prof da sifonada que não é legada); onde a posição vem fixa da fórmula da família o aviso diz que a
     correção vem numa versão futura — botão sem efeito não existe. */
  function diagnostico(estado, avaliarFam, id) {
    var fi = famDe(estado, id); if (!fi || !FAMILIAS[fi.famId]) return null;
    var av = avaliar(avaliarFam, fi); if (!av) return null;
    var fora = bocasFora(av); if (!fora.length) return null;
    var v = av.valores || {}, comFicha = /-ficha$/.test(String(fi.tipoId));
    var onde = function (k) { return Math.abs(k.y) < 0.0005 ? "anel no piso" : "anel a " + m3(Math.abs(k.y)) + " m " + (k.y > 0 ? "acima" : "abaixo") + " do piso"; };   // hid:ok 0,5 mm = metade da casa de 1 mm do texto (formatação)
    var ond = fora.slice(0, 4).map(function (k) { return String(k.nome || k.id) + " (" + onde(k) + ")"; }).join("; ");   // hid:ok no máximo 4 bocas no texto (formatação)
    var base = "Boca fora do corpo: " + ond + ". A bolsa dela não cabe inteira entre o piso e o fundo do corpo, então o anel do conector (onde o tubo liga) e a bolsa desenhada (" + (comFicha ? "na altura da ficha" : "onde ela sempre ficou") + ") ficam em cotas diferentes. ";
    var lim = fi.famId === "hid-caixa-sifonada" ? limites(fi.famId, av).Entrada_prof : null, ep = num(v.Entrada_prof, 0), pro = num(v.Prolongador, 0);
    var consertaPorParametro = !!lim && !tipoLegado(fi.famId, fi.tipoId) && (ep > lim.max + 1e-6 || ep < lim.min - 1e-6);   // hid:ok folga de ponto flutuante
    if (!consertaPorParametro) {
      /* NOTA discreta (não aviso): a posição da boca vem fixa da fórmula e nenhum parâmetro a conserta — o usuário não tem o que fazer, então nada de cor de alerta nem de "versão futura" */
      var todasNoPiso = fora.every(function (k) { return Math.abs(k.y) < 0.0005; });   // hid:ok 0,5 mm = metade da casa de 1 mm do texto (formatação)
      return { id: fi.id, param: null, atual: null, min: null, max: null, desvio: 0, fora: fora.map(function (k) { return { id: k.id, y: k.y, dn: k.dn }; }), semBotao: true, nota: true, opcoes: [],
        texto: "Posição das bocas: a conferir — " + "a ficha não cota a altura" + "; " + (todasNoPiso ? "o anel está no piso" : fora.slice(0, 4).map(function (k) { return String(k.nome || k.id) + ": " + onde(k); }).join("; ")) };   // hid:ok no máximo 4 bocas no texto (formatação)
    }
    var lig = ligadosPorBoca(estado, avaliarFam, fi.id), nEnt = [], nOut = [];
    Object.keys(lig).forEach(function (b) { (ehEntrada(b) ? nEnt : nOut).push.apply(ehEntrada(b) ? nEnt : nOut, lig[b]); });
    var dif = r4(ep - lim.max), opcoes = [];
    if (ep > lim.max) {
      /* (a) a entrada fica ONDE ESTÁ (mesma cota absoluta: Entrada_prof cai e o Prolongador sobe o mesmo tanto); o corpo e a saída descem */
      opcoes.push({ id: "descer", rotulo: "Descer a caixa até a entrada", ops: [{ op: "instancia", id: fi.id, inst: { Entrada_prof: lim.max, Prolongador: r4(pro + dif) } }], soltos: nOut,
        texto: "a boca de entrada fica na mesma cota; o corpo e a saída descem " + m3(dif) + " m (Prolongador " + m3(pro) + " → " + m3(pro + dif) + " m)" + (nOut.length ? " e os tubos da saída (" + lista(nOut) + ") ficam soltos" : " (nenhum tubo ligado na saída)") });
    }
    /* (b) a entrada volta para dentro do corpo: sobe (ou desce, se estava acima do mínimo) */
    var alvoB = ep > lim.max ? lim.max : lim.min;
    opcoes.push({ id: "voltar", rotulo: "Voltar a entrada para o corpo", ops: [{ op: "instancia", id: fi.id, inst: { Entrada_prof: alvoB } }], soltos: nEnt,
      texto: "a entrada " + (alvoB < ep ? "sobe " : "desce ") + m3(Math.abs(ep - alvoB)) + " m (Entrada prof " + m3(ep) + " → " + m3(alvoB) + " m)" + (nEnt.length ? " e os tubos das entradas (" + lista(nEnt) + ") ficam soltos" : " (nenhum tubo ligado nas entradas)") });
    return { id: fi.id, param: "Entrada_prof", atual: ep, min: lim.min, max: lim.max, desvio: dif, fora: fora.map(function (k) { return { id: k.id, y: k.y, dn: k.dn }; }), semBotao: false,
      texto: base + nomeParam("Entrada_prof") + " = " + m3(ep) + " m, mas nesta caixa vai de " + m3(lim.min) + " a " + m3(lim.max) + " m. Nada foi alterado: escolha abaixo.",
      opcoes: opcoes };
  }

  /* TELA: a seção "Bocas da caixa" nas Propriedades — o aviso e os dois botões (cada um, uma op só: um Ctrl+Z desfaz) */
  function secaoPaleta(ids) {
    if (arr(ids).length !== 1 || !global.BIM || !global.BIM.editarEstado) return null;
    var id = String(ids[0]).replace(/^edit:/, ""), es = null; try { es = global.BIM.editarEstado(); } catch (e) { return null; }
    var est = es && es.estado, d = null; if (!est) return null;
    try { d = diagnostico(est, global.BIM.familiaAvaliar, id); } catch (e2) { return null; }
    if (!d) return null;
    if (d.nota) return { nome: "Bocas da caixa", params: [{ id: "hfb:nota", rotulo: "Posição das bocas", leitura: true, valor: d.texto.replace(/^Posição das bocas: /, "") }] };   /* nota discreta: sem "Aviso" */
    var params = [{ id: "hfb:aviso", rotulo: "Aviso", leitura: true, valor: d.texto }];
    d.opcoes.forEach(function (o) {
      params.push({ id: "hfb:txt-" + o.id, rotulo: o.rotulo, leitura: true, valor: "Ao escolher: " + o.texto + "." });
      params.push({ id: "hfb:" + o.id, rotulo: "Corrigir", tipo: "botao", rotuloBotao: o.rotulo, fn: function () {
        var msg;
        try {
          var ok = global.BimPropsUI && global.BimPropsUI.despachar && global.BimPropsUI.despachar(o.ops, o.rotulo);
          msg = ok ? o.rotulo + ": feito (" + o.texto + "). Ctrl+Z desfaz." : "O editor recusou a correção.";
        } catch (eD) { msg = "Não consegui corrigir (" + eD.message + ")."; }
        try { if (global.BimShell && global.BimShell.status) global.BimShell.status(msg); else if (global.alert) global.alert(msg); } catch (e3) {}
      } });
    });
    return { nome: "Bocas da caixa", params: params };
  }
  /* ⚠ validarEdicao/diagnostico chamam HidFamBocas.limites (não a local) para o teste poder quebrar a faixa de propósito (controle negativo) */
  var HidFamBocas = { FAMILIAS: FAMILIAS, limites: limites, validarEdicao: validarEdicao, validarValoresTipo: validarValoresTipo, bocasFora: bocasFora, rBolsa: rBolsa, eixoTopo: eixoTopo, diagnostico: diagnostico, ligadosPorBoca: ligadosPorBoca, secaoPaleta: secaoPaleta };
  global.HidFamBocas = HidFamBocas;
  if (typeof module !== "undefined" && module.exports) module.exports = HidFamBocas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
