/* =====================================================================
 * hidcaimento.js — O CAIMENTO CABE? A conta do esgoto ANTES de traçar (26/12/2026). Global: HidCaimento. ES5, puro.
 *
 * POR QUE: o motor da rota (js/hidrota.js) só descobria que faltava altura depois de procurar o caminho em todas as estratégias, e dizia "falta 3 cm no
 * enchimento" sem dizer as saídas. Aqui a conta sai em milésimos de segundo, com as MESMAS medidas da rota (HidRota.GEO, a declividade do BimInst.declMinDn, a
 * entrada da caixa e a viga baldrame do HidRede): saída do aparelho, caminho, viga, chegada. E diz o que mudar, com o número.
 *
 * A CONTA: de onde o tubo pode partir (o topo do enchimento, ou o ponto do aparelho com a descida mínima), menos o que o caimento come no caminho, menos o que
 * a viga obriga a descer, contra o mais fundo em que ele pode chegar (o fundo do enchimento, a laje, o fundo da caixa, a base do tubo de queda).
 * ⚠ O caminho ainda não existe: a conta usa a LINHA RETA (o mínimo possível) e o caminho pelos cantos (dx + dz).
 *   não cabe nem em linha reta  → "nao"   (nenhuma rota é mais curta que a reta; a entrada do tubo na conexão devolve até 1 cm, por isso a FOLGA_CONTA)
 *   só cabe perto da linha reta → "justo" (a rota pode fechar ou não; o traçado diz)
 *   cabe até pelos cantos       → "cabe"
 * ⚠ Trocar DN ou caimento é decisão de quem desenhou: aparece como opção, com pedeSim, e nunca é aplicado daqui.
 * Teste: tools/test-hid-caimento.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var EPS = 1e-6, FOLGA_CONTA = 0.01, FOLGA_MM = 0.001;   // hid:ok 1 cm: o que a entrada na conexão e o lugar do tubo de queda no shaft mudam na conta (medido contra a rota) · 1 mm: a folga da rota (FOLGA_LIMITE)
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok arredondamento a 0,1 mm
  function cm(v) { return String(Math.round(v * 1000) / 10).replace(".", ","); }   // hid:ok m → cm com uma casa, no texto
  function cmTeto(v) { return String(Math.ceil(v * 100 - 1e-6)); }   // hid:ok m → cm cheio para cima: o número que a obra usa
  function m2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }   // hid:ok m com duas casas, no texto
  function pc(v) { return String(Math.round(v * 100) / 100).replace(".", ",") + " %"; }   // hid:ok declividade com duas casas, no texto
  function deO(t) { return /^o /.test(t) ? "do " + t.slice(2) : /^a /.test(t) ? "da " + t.slice(2) : "de " + t; }
  function mai(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function reta(a, b) { var dx = a.x - b.x, dz = a.z - b.z; return Math.sqrt(dx * dx + dz * dz); }
  function cantos(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.z - b.z); }

  /* e = { nome, terreo, piso, pontos: [{ ref, nome, x, y, z, dn, naCaixa }], caixa: { id, x, z, dn } | null, dnTronco (o maior DN do ramal final),
           destino: { id, nome, x, z, yBase, fundo, topo } | null, viga: function (a, b, dn) → { id, yMax } | null (o tubo a→b passa por baixo até yMax, no eixo),
           cruzaViga: function (a, b, dn, y) → [ids] (no andar: a viga na altura do tubo, no caminho reto), laje: { id, topo } | null (a que apoia o enchimento), decl: function (dn) → %, raio: function (dn) → m, dns: [comerciais],
           cobrimento, quedaMin, alturaEnchimento, margem, profMax (a profundidade em que a caixa de inspeção vira poço de visita) } */
  function conferir(e) {
    e = e || {};
    var out = { estado: "cabe", nome: e.nome || "o ambiente", amb: e.amb || null, sobra: null, texto: "", mudar: [], conta: null, elementos: [] };
    var pts = arr(e.pontos);
    if (!pts.length) { out.estado = "sem_esgoto"; out.texto = out.nome + ": sem ponto de esgoto a ligar."; return out; }
    var D = e.destino;
    if (!D) { out.estado = "sem_destino"; out.texto = out.nome + ": ainda não há para onde levar o esgoto (tubo de queda ou caixa de inspeção)."; return out; }
    var topoF = e.piso - num(e.cobrimento, 0), fundoF = e.terreo ? null : e.piso - num(e.alturaEnchimento, 0), quemFundo = "o fundo do enchimento", idFundo = null, semRebaixo = false;
    if (fundoF != null && e.laje && e.laje.topo > fundoF + EPS) { fundoF = e.laje.topo; quemFundo = "a laje " + e.laje.id; idFundo = String(e.laje.id); semRebaixo = e.piso - e.laje.topo <= num(e.cobrimento, 0) + EPS; }

    /* o caminho de um ponto: ponto → caixa sifonada → destino, ou direto. dnFim troca o DN do trecho final (a opção "aumentar o DN") */
    function conta(p, medir, dnFim, semViga) {
      var dn1 = p.dn, dn2 = dnFim || Math.max(num(e.dnTronco, 0), p.naCaixa && e.caixa ? num(e.caixa.dn, p.dn) : p.dn), legs = [], noMeio = p.naCaixa && e.caixa;
      if (noMeio) legs.push({ a: p, b: e.caixa, dn: dn1 });
      legs.push({ a: noMeio ? e.caixa : p, b: D, dn: dn2 });
      var y0 = Math.min(topoF - Math.max.apply(null, legs.map(function (l) { return e.raio(l.dn); })), num(p.y, Infinity) - num(e.quedaMin, 0)), y = y0, come = 0, L = 0, viga = null, is = [];
      legs.forEach(function (l) {
        var i = e.decl(l.dn) / 100, comp = medir(l.a, l.b); L += comp; if (comp > 0.05 && is.indexOf(i) < 0) is.push(i);   // hid:ok 5 cm: trecho que conta no texto

        var v = !semViga && e.viga ? e.viga(l.a, l.b, l.dn) : null;
        /* a viga no caminho: o tubo tem de estar por baixo dela já no começo da travessia (t = a fração do trecho até ela) */
        if (v) { var yV = y - num(v.t, 0) * comp * i; if (yV > v.yMax + EPS) { var dV = yV - v.yMax; y -= dV; if (!viga || dV > viga.desce) viga = { id: v.id, desce: r4(dV) }; } }
        y -= comp * i; come += comp * i;
      });
      return { p: p, y0: y0, y: y, come: come, L: L, viga: viga, dn: dn2, i: e.decl(dn2), is: is.length ? is : [e.decl(dn2) / 100] };
    }
    function pior(medir, dnFim, semViga) { return pts.map(function (p) { return conta(p, medir, dnFim, semViga); }).sort(function (a, b) { return a.y - b.y; })[0]; }
    /* o mais fundo em que o eixo pode chegar, e quem manda */
    function limite(dn) {
      var L = [], r = e.raio(dn);
      if (fundoF != null) L.push({ y: fundoF + r, quem: quemFundo, tipo: semRebaixo ? "laje" : "enchimento", id: idFundo });
      if (D.yBase != null) L.push({ y: D.yBase + num(e.margem, 0), quem: "a base " + deO(D.nome || String(D.id)), tipo: "queda", id: D.id });
      if (D.fundo != null) L.push({ y: D.fundo + r, quem: "o fundo " + deO(D.nome || String(D.id)), tipo: "caixa", id: D.id });
      return L.sort(function (a, b) { return b.y - a.y; })[0] || null;
    }
    var cR = pior(reta), cC = pior(cantos), lim = limite(cR.dn), sR = lim ? cR.y - lim.y : Infinity, sC = lim ? cC.y - lim.y : Infinity;
    out.estado = sR < -FOLGA_CONTA ? "nao" : (sC < -FOLGA_MM ? "justo" : "cabe");
    var c = out.estado === "cabe" ? cC : cR, falta = out.estado === "nao" ? -sR : Math.max(0, -sC), chega = D.topo != null ? D.topo : e.piso;
    var alto = lim && lim.tipo === "caixa" && D.topo != null ? D.topo : e.piso;
    out.sobra = lim ? r4(out.estado === "nao" ? sR : sC) : null;
    out.conta = { de: c.p.ref, ate: D.id || null, comprimento: r4(c.L), cantos: r4(cC.L), declividade: c.i, dn: c.dn, come: r4(c.come), partida: r4(c.y0), chegada: r4(c.y), limite: lim ? r4(lim.y) : null, quem: lim ? lim.quem : null,
      /* as duas alturas da barra: do piso (ou da tampa da caixa) até a geratriz de baixo do tubo e até quem manda — a medida que a obra confere com a trena */
      disponivel: lim ? r4(alto - lim.y + e.raio(c.dn)) : null, precisa: r4(alto - c.y + e.raio(c.dn)), viga: c.viga, profundidade: r4(chega - c.y + e.raio(c.dn)) };
    out.elementos = [c.p.ap || c.p.ref].concat(D.id ? [D.id] : []).concat(c.viga ? [c.viga.id] : []).concat(idFundo ? [idFundo] : []);
    var trajeto = (c.p.nome || c.p.ref) + " até " + (D.nome || D.id || "a saída") + ": " + m2(c.L) + " m a " + c.is.map(function (v) { return pc(v * 100); }).join(" e ") + " comem " + cm(c.come) + " cm" + (c.viga ? ", e a viga " + c.viga.id + " obriga a descer mais " + cm(c.viga.desce) + " cm" : "");   // hid:ok fração → %
    if (out.estado === "cabe") {
      naViga(); out.texto = out.nome + ": cabe. " + mai(trajeto) + (lim ? "; sobram " + cm(sC) + " cm até " + lim.quem : "; chega a " + m2(out.conta.profundidade) + " m de profundidade") + ".";
      /* no térreo sem fundo definido o limite é a profundidade da caixa de inspeção: passou, a caixa vira poço de visita */
      if (!lim && num(e.profMax, 0) > 0 && out.conta.profundidade > e.profMax + EPS) {
        out.estado = "justo"; out.texto = out.nome + ": cabe, mas chega fundo. " + mai(trajeto) + "; chega a " + m2(out.conta.profundidade) + " m de profundidade e a caixa de inspeção vai até " + m2(e.profMax) + " m (acima disso é poço de visita).";
        falta = out.conta.profundidade - e.profMax; perto(falta); tubada(falta);
      }
      return out;
    }
    if (semRebaixo) out.texto = out.nome + ": não cabe sobre a laje. A laje " + e.laje.id + " não tem rebaixo e o esgoto precisa de " + cmTeto(num(e.cobrimento, 0) + 2 * e.raio(c.dn) + c.come) + " cm sob o piso (" + trajeto + ").";
    else out.texto = out.nome + (out.estado === "nao" ? ": não cabe" + (lim.tipo === "enchimento" ? " no enchimento" : "") + ", faltam " + cm(falta) + " cm. " : ": apertado, só fecha perto da linha reta (pelos cantos faltam " + cm(falta) + " cm). ") + mai(trajeto) + ". Com o tubo, precisa de " + cm(out.conta.precisa) + " cm " + (lim.tipo === "caixa" ? "de profundidade" : "sob o piso") + " e só há " + cm(out.conta.disponivel) + " cm até " + lim.quem + ".";

    if (lim.tipo === "enchimento" || lim.tipo === "laje") {
      var hoje = e.piso - fundoF, novo = Math.ceil((hoje + falta) * 100 - 1e-6) / 100;   // hid:ok cm cheio para cima
      out.mudar.push({ id: "rebaixo", valor: r4(novo - hoje), para: r4(novo), texto: (idFundo ? "Rebaixe a laje " + idFundo : "Aumente o enchimento") + " mais " + cmTeto(novo - hoje) + " cm (de " + cm(hoje) + " para " + cm(novo) + " cm sob o piso).", elementos: idFundo ? [idFundo] : [] });
    }
    if (lim.tipo === "caixa") { var pH = num(D.topo, e.piso) - D.fundo, pN = Math.ceil((pH + falta) * 100 - 1e-6) / 100; out.mudar.push({ id: "caixa_funda", valor: r4(pN - pH), para: r4(pN), texto: "Aprofunde " + (D.nome || D.id) + " em " + cmTeto(pN - pH) + " cm (de " + m2(pH) + " para " + m2(pN) + " m).", elementos: [D.id] }); }   // hid:ok cm cheio para cima
    if (lim.tipo === "queda") out.mudar.push({ id: "base_queda", valor: r4(falta), texto: "Desça a base " + deO(D.nome || String(D.id)) + " em " + cmTeto(falta) + " cm.", elementos: [D.id] });
    perto(falta); tubada(falta); naViga();
    if (!e.terreo) out.mudar.push({ id: "sob_laje", texto: "Ou deixe o Traçar passar por baixo da laje: o forro do andar de baixo precisa de pelo menos " + cmTeto(num(e.cobrimento, 0) * 2 + 2 * e.raio(c.dn) + c.come) + " cm livres.", elementos: [] });
    return out;

    /* no andar a viga não se passa por baixo: a rota contorna ou leva furo — só aviso, porque o caminho de verdade pode ser outro */
    function naViga() {
      if (e.terreo || !e.cruzaViga) return; var L = c.p.naCaixa && e.caixa ? [[c.p, e.caixa], [e.caixa, D]] : [[c.p, D]], ids = [];
      L.forEach(function (q) { arr(e.cruzaViga(q[0], q[1], c.dn, c.y0)).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); }); });
      if (ids.length) out.mudar.push({ id: "viga_andar", texto: "No caminho reto há viga na altura do tubo (" + ids.join(", ") + "): o traçado contorna; se não houver volta, é furo previsto com o projeto estrutural.", elementos: ids });
    }
    /* aproximar o destino: quantos metros o caminho pode ter com a altura que há */
    function perto(f) {
      var Lmax = c.L - f / (c.i / 100); if (!(Lmax > 0.3)) return;   // hid:ok menos de 30 cm de caminho não é opção de projeto
      out.mudar.push({ id: "aproximar", valor: r4(Lmax), texto: "Traga " + (D.nome || D.id || "a saída") + " para até " + m2(Math.floor(Lmax * 10) / 10) + " m de " + (c.p.nome || c.p.ref) + " (hoje " + m2(c.L) + " m em linha reta).", elementos: D.id ? [D.id] : [] });   // hid:ok arredonda para baixo a 10 cm
    }
    function tubada(f) {
      if (c.viga && pior(reta, null, true).y - (lim ? lim.y : chega - e.profMax + e.raio(c.dn)) >= -EPS) out.mudar.push({ id: "atravessar_viga", pedeSim: true, texto: "Atravesse a viga " + c.viga.id + " com tubo-camisa em vez de passar por baixo (o projeto estrutural confere o furo).", elementos: [c.viga.id] });
      var maior = arr(e.dns).filter(function (d) { return d > c.dn && e.decl(d) < c.i - EPS; }).sort(function (a, b) { return a - b; })[0];
      if (maior == null) return;
      var c2 = pior(reta, maior), l2 = limite(maior), s2 = l2 ? c2.y - l2.y : e.profMax - (chega - c2.y + e.raio(maior));
      if (s2 >= -EPS) out.mudar.push({ id: "dn", pedeSim: true, valor: maior, texto: "Ou o ramal em DN " + maior + ", com caimento de " + pc(e.decl(maior)) + " no lugar de " + pc(c.i) + ": só com o seu sim, o traçado não troca o DN sozinho.", elementos: [] });
    }
  }
  /* o que aparece primeiro: quem não cabe, depois o apertado, depois os outros */
  var ORDEM = { nao: 0, sob_laje: 1, justo: 1, sem_destino: 2, cabe: 3, sem_esgoto: 4 };   // hid:ok ordem da lista na tela
  function ordenar(L) { return arr(L).filter(Boolean).slice().sort(function (a, b) { return ORDEM[a.estado] - ORDEM[b.estado]; }); }
  function resumo(L) {
    var n = { nao: 0, sob_laje: 0, justo: 0, cabe: 0, sem_destino: 0, sem_esgoto: 0 }; arr(L).forEach(function (x) { if (x) n[x.estado]++; });
    var t = [n.nao ? n.nao + (n.nao === 1 ? " não cabe" : " não cabem") : "", n.sob_laje ? n.sob_laje + " por baixo da laje" : "", n.justo ? n.justo + (n.justo === 1 ? " apertado" : " apertados") : "", n.cabe ? n.cabe + (n.cabe === 1 ? " cabe" : " cabem") : "", n.sem_destino ? n.sem_destino + " sem destino" : ""].filter(Boolean).join(", ");
    return { contagem: n, texto: t || "nenhum ponto de esgoto a ligar", pior: n.nao ? "nao" : n.sob_laje ? "sob_laje" : (n.justo ? "justo" : (n.sem_destino ? "sem_destino" : "cabe")) };
  }
  var API = { conferir: conferir, ordenar: ordenar, resumo: resumo };
  global.HidCaimento = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
