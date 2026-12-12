/* =====================================================================
 * infredeqto.js — QUANTITATIVOS E ORCAMENTO DA REDE DE AGUA (INF-8, NativBIM Infra). Motor puro ES5.
 * Tudo sai do TRACADO: tubos por material e diametro (m, comprimento 3D do modelo), conexoes por GEOMETRIA nos nos (te, cruzeta, curva com o angulo mais proximo do usual, reducao,
 * tampao na ponta seca, adaptador de fonte), registros marcados nos trechos, e a VALA: largura x profundidade INFORMADAS, volume EXATO pelo terreno (integral da profundidade ao
 * longo do trecho com a cota do terreno amostrada de metro em metro), reaterro (vala menos o volume do tubo) e pavimento a recompor onde a vala cruza via.
 *   modo da vala "paralela": o fundo acompanha o terreno (profundidade constante H);   "linear": o fundo e a reta entre os fundos dos dois nos (terreno - H em cada no) e a profundidade
 *   varia com o terreno entre eles.  Volume = largura * integral da profundidade na DISTANCIA HORIZONTAL (a secao e vertical).
 * O que nao esta informado (profundidade, largura, terreno) NAO e inventado: a quantidade de vala sai PENDENTE.
 * Cada item tem uma CHAVE ESTAVEL (ex.: "tubo:plastico:DN100", "conexao:te:DN100x75", "vala:ate1,5"), na linha do MOV_TERRA (js/bimterreno.js): o mapa propoe CANDIDATOS da base
 * carregada; sem candidato inequivoco (zero ou mais de um) a linha sai PENDENTE com a quantidade. Nunca escolhe codigo sozinho onde houver ambiguidade.
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function BT() { return global.BimTerreno || (typeof require === "function" ? (function () { try { return require("./bimterreno.js"); } catch (e) { return null; } })() : null); }
  function VD() { return global.InfValaDados || (typeof require === "function" ? (function () { try { return require("./infvaladados.js"); } catch (e) { return null; } })() : null); }
  var ANGULOS = [11.25, 22.5, 45, 90];   /* curvas usuais (angulo de deflexao) */

  function dentro(P, x, z) { var d = false, a, b; for (a = 0, b = P.length - 1; a < P.length; b = a++) if (((P[a][1] > z) !== (P[b][1] > z)) && (x < (P[b][0] - P[a][0]) * (z - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0])) d = !d; return d; }
  function rotuloFaixa(faixas, h) { var i; for (i = 0; i < faixas.length; i++) if (h <= faixas[i]) return i; return faixas.length; }
  function nomeFaixa(faixas, i) { function f(v) { return String(v).replace(".", ","); } if (i === 0) return "ate" + f(faixas[0]); if (i >= faixas.length) return "acima" + f(faixas[faixas.length - 1]); return f(faixas[i - 1]) + "a" + f(faixas[i]); }

  /* p: {terreno: function(x,z)->cota|null, prof (m), folga (m, soma dos dois lados), modo, faixasProf [m], vias:[{id, poligono:[[x,z]]}], espBase (m, recomposicao), passo (m)} */
  function quantitativos(m, p) {
    p = p || {};
    var nos = arr(m.nos), tr = arr(m.trechos), ix = {}, i, k, pend = [], itens = {};
    nos.forEach(function (n, j) { ix[n.id] = j; });
    function soma(chave, desc, un, q, extra) { var it = itens[chave]; if (!it) { it = itens[chave] = { chave: chave, descricao: desc, un: un, qtd: 0 }; if (extra) Object.keys(extra).forEach(function (e) { it[e] = extra[e]; }); } it.qtd += q; return it; }
    /* tubos */
    tr.forEach(function (t) {
      if (t.tipo !== "tubo") return;
      var dn = Math.round(num(t.diam, 0)), mat = t.material || "sem-material";
      soma("tubo:" + mat + ":DN" + dn, "Tubo " + mat + " DN " + dn + " (assentamento e fornecimento)", "M", num(t.comp, 0), { dn: dn, material: mat });
      if (!t.material) pend.push("Trecho " + t.id + " sem material informado: tubo agrupado como 'sem-material'.");
      if (t.registro) soma("registro:DN" + dn, "Registro DN " + dn, "UN", 1, { dn: dn });
    });
    /* conexoes por geometria */
    var inc = {}; nos.forEach(function (n) { inc[n.id] = []; });
    tr.forEach(function (t) { if (t.tipo !== "tubo" && t.tipo !== "valvula") return; if (inc[t.de]) inc[t.de].push({ t: t, outro: t.para }); if (inc[t.para]) inc[t.para].push({ t: t, outro: t.de }); });
    nos.forEach(function (n) {
      var l = inc[n.id], g = l.length;
      if (n.tipo !== "juncao" && n.tipo) { if (g) soma("conexao:adaptador-fonte:DN" + Math.round(num(l[0].t.diam, 0)), "Conexao ao " + n.tipo + " " + n.id + " (adaptador/flange)", "UN", g, { dn: Math.round(num(l[0].t.diam, 0)) }); return; }
      var dns = l.map(function (e) { return Math.round(num(e.t.diam, 0)); }).sort(function (a, b) { return b - a; });
      if (g === 1) soma("conexao:tampao:DN" + dns[0], "Tampao DN " + dns[0] + " (ponta seca no no " + n.id + ")", "UN", 1, { dn: dns[0] });
      else if (g === 2) {
        var a = ang(nos, ix, n, l[0].outro, l[1].outro), def = 180 - a;   /* deflexao */
        if (dns[0] !== dns[1]) soma("conexao:reducao:DN" + dns[0] + "x" + dns[1], "Reducao DN " + dns[0] + "x" + dns[1], "UN", 1, { dn: dns[0], dn2: dns[1] });
        if (def > (p.tolReta != null ? p.tolReta : 5)) {
          var ap = ANGULOS.reduce(function (b, x) { return Math.abs(x - def) < Math.abs(b - def) ? x : b; }, ANGULOS[0]);
          soma("conexao:curva" + String(ap).replace(".", ",") + ":DN" + dns[1], "Curva " + String(ap).replace(".", ",") + " graus DN " + dns[1] + " (deflexao medida " + r3(def) + " graus)", "UN", 1, { dn: dns[1], angulo: ap, deflexaoReal: def });
        }
      } else if (g === 3) soma("conexao:te:DN" + dns[0] + "x" + dns[2], "Te DN " + dns[0] + "x" + dns[2], "UN", 1, { dn: dns[0], dn2: dns[2] });
      else if (g >= 4) soma("conexao:cruzeta:DN" + dns[0] + "x" + dns[g - 1], "Cruzeta DN " + dns[0] + "x" + dns[g - 1] + (g > 4 ? " (" + g + " ramais: conferir)" : ""), "UN", 1, { dn: dns[0], dn2: dns[g - 1] });
    });
    /* vala */
    var faixas = arr(p.faixasProf).length ? p.faixasProf.map(Number).sort(function (a, b) { return a - b; }) : [1.5, 3];
    var H = num(p.prof, NaN), folga = num(p.folga, NaN), T = p.terreno, passo = num(p.passo, 1), modo = p.modo === "linear" ? "linear" : "paralela";
    var vala = null, vd = VD(), tipoEsc = p.tipoEscoramento && vd ? String(p.tipoEscoramento) : null, escDe = num(p.escoramentoAPartir, null), avisos = [], avisoVistos = {};
    if (escDe == null && vd) { escDe = vd.ESCORAR_A_PARTIR; avisos.push("Escoramento: valor padrao de " + String(escDe).replace(".", ",") + " m (" + vd.FONTE_ESCORAMENTO + "); editavel, e a decisao final de escorar e do projetista."); }
    if (vd) avisos.push("Reaterro: " + vd.REATERRO.texto + ".");
    var folgaOk = fin(folga) && folga >= 0;
    if (!fin(H) || !(H > 0)) pend.push("Informar a profundidade de assentamento (m) para quantificar a vala.");
    if (!folgaOk && !tipoEsc) pend.push("Informar a folga lateral total da vala (m, soma dos dois lados) ou o tipo de escoramento (largura pela NBR 17015:2023, Tabela B.2) para quantificar a vala.");
    if (typeof T !== "function") pend.push("Sem superficie de terreno: vala nao quantificada (nada foi estimado).");
    if (fin(H) && H > 0 && (folgaOk || tipoEsc) && typeof T === "function") {
      vala = { escavado: 0, tubos: 0, area: 0, porFaixa: {}, paredes: {}, semTerreno: 0 };
      tr.forEach(function (t) {
        if (t.tipo !== "tubo") return;
        var a = nos[ix[t.de]], b = nos[ix[t.para]], dx = b.x - a.x, dz = b.z - a.z, Lh = Math.sqrt(dx * dx + dz * dz); if (!(Lh > 0)) return;
        var w = folgaOk ? num(t.diam, 0) / 1000 + folga : NaN, n = Math.max(2, Math.ceil(Lh / passo) + 1), s, vTrecho = 0, ta = T(a.x, a.z), tb = T(b.x, b.z), ok = true;
        var prev = null, anterior = null;
        if (tipoEsc) { var Lt = vd.largura("agua", Math.round(num(t.diam, 0)), H, tipoEsc); if (Lt.ok) w = Lt.largura; else { var ak = "Trecho " + t.id + ": " + Lt.motivo + (fin(w) ? "; usada a largura DN + folga (" + String(Math.round(w * 100) / 100).replace(".", ",") + " m)" : "; sem folga informada") + "."; if (!avisoVistos[ak]) { avisoVistos[ak] = 1; avisos.push(ak); } } }
        if (!fin(w)) { pend.push("Trecho " + t.id + ": sem largura de vala (DN fora da tabela e folga nao informada): vala nao quantificada neste trecho."); return; }
        for (s = 0; s < n; s++) {
          var f = s / (n - 1), x = a.x + dx * f, z = a.z + dz * f, ty = T(x, z); if (ty == null) { ok = false; break; }
          var fundo = modo === "paralela" ? ty - H : (ta - H) + ((tb - H) - (ta - H)) * f, prof = ty - fundo;
          if (prof < 0) prof = 0;
          if (anterior != null) { var seg = Lh / (n - 1), area = (anterior + prof) / 2 * seg * w; vTrecho += area; var fx = rotuloFaixa(faixas, (anterior + prof) / 2), nm = nomeFaixa(faixas, fx); vala.porFaixa[nm] = (vala.porFaixa[nm] || 0) + area; vala.paredes[nm] = (vala.paredes[nm] || 0) + 2 * (anterior + prof) / 2 * seg; }
          anterior = prof;
        }
        if (!ok || ta == null || tb == null) { vala.semTerreno++; pend.push("Trecho " + t.id + " fora da superficie do terreno: vala nao quantificada neste trecho."); return; }
        vala.escavado += vTrecho; vala.tubos += Math.PI * Math.pow(num(t.diam, 0) / 1000, 2) / 4 * Lh;
        /* pavimento a recompor: parte horizontal do trecho dentro de via (amostrada) x largura da vala */
        arr(p.vias).forEach(function (v) {
          var pol = arr(v.poligono); if (pol.length < 3) return; var ndv = Math.max(2, Math.ceil(Lh / 0.25)), q, cont = 0;
          for (q = 0; q < ndv; q++) { var fq = (q + 0.5) / ndv; if (dentro(pol, a.x + dx * fq, a.z + dz * fq)) cont++; }
          var comp = Lh * cont / ndv; if (comp > 0) { vala.area += comp * w; vala.viasCruzadas = vala.viasCruzadas || {}; vala.viasCruzadas[v.id] = (vala.viasCruzadas[v.id] || 0) + comp * w; }
        });
      });
      Object.keys(vala.porFaixa).forEach(function (nm) { soma("vala:" + nm, "Escavacao de vala, profundidade " + nm.replace("ate", "ate ").replace("acima", "acima de ").replace("a", " a ").replace(/  +/g, " ").trim() + " m", "M3", vala.porFaixa[nm], { faixa: nm }); });
      Object.keys(vala.paredes).forEach(function (nm) {
        var nomes = faixas.map(function (v, k) { return nomeFaixa(faixas, k); }).concat([nomeFaixa(faixas, faixas.length)]), i = nomes.indexOf(nm), sup = i < faixas.length ? faixas[i] : Infinity;
        if (escDe != null && sup <= escDe) return;   /* faixa inteira abaixo do limite de escoramento: nao escora */
        soma("escoramento:" + nm, "Escoramento de vala, profundidade " + nm.replace("ate", "ate ").replace("acima", "acima de ").replace(/(\d)a(\d)/, "$1 a $2") + " m (area das duas paredes) — A DECIDIR pelo projetista", "M2", vala.paredes[nm], { faixa: nm, decisao: true });
      });
      if (vala.escavado > 0) {
        soma("reaterro:vala", "Reaterro de vala (vala menos volume do tubo)", "M3", Math.max(0, vala.escavado - vala.tubos));
        if (vala.area > 0) soma("pavimento:recompor", "Pavimento a recompor sobre a vala (area)", "M2", vala.area, { vias: vala.viasCruzadas });
        if (vala.area > 0 && !(num(p.espBase, 0) > 0)) pend.push("Ha pavimento a recompor (" + r3(vala.area) + " m2): informar a espessura da base para o volume.");
        else if (vala.area > 0) soma("pavimento:base-m3", "Recomposicao de base sobre a vala (volume)", "M3", vala.area * num(p.espBase, 0));
      }
    }
    var lista = Object.keys(itens).map(function (k2) { var it = itens[k2]; it.qtd = r3(it.qtd); it.status = "PENDENTE"; it.candidatos = []; it.codigo = null; return it; });
    lista.sort(function (a, b) { return a.chave < b.chave ? -1 : 1; });
    return { itens: lista, pendencias: pend, avisos: avisos, vala: vala ? { escavado: r3(vala.escavado), volumeTubos: r3(vala.tubos), reaterro: r3(Math.max(0, vala.escavado - vala.tubos)), areaPavimento: r3(vala.area), modo: modo, faixas: faixas } : null };
  }
  function ang(nos, ix, c, o1, o2) {
    var a = nos[ix[o1]], b = nos[ix[o2]], v1x = a.x - c.x, v1z = a.z - c.z, v2x = b.x - c.x, v2z = b.z - c.z, l1 = Math.sqrt(v1x * v1x + v1z * v1z), l2 = Math.sqrt(v2x * v2x + v2z * v2z);
    if (!(l1 > 0 && l2 > 0)) return 180;
    var cs = (v1x * v2x + v1z * v2z) / (l1 * l2); cs = Math.max(-1, Math.min(1, cs)); return Math.acos(cs) * 180 / Math.PI;
  }

  /* MAPA: chave -> filtro da base carregada (so FILTRA; nada e escolhido sozinho). A regra de DN exige o numero inteiro (DN 100 nao casa com DN 1000). */
  function reDN(dn) { return new RegExp("\\bDN " + dn + "\\b"); }
  function filtroDe(it) {
    var c = it.chave, dn = it.dn;
    if (/^tubo:/.test(c)) return { un: "M", f: function (d) { return /^ASSENTAMENTO DE TUBO/.test(d) && /REDE DE [ÁA]GUA/.test(d) && reDN(dn).test(d); } };
    if (/^conexao:/.test(c) && !/adaptador|tampao/.test(c)) { var ac = /:te:/.test(c) ? /3 ACESSOS/ : (/:cruzeta:/.test(c) ? /4 ACESSOS/ : (/:reducao:/.test(c) ? /REDU[ÇC][ÃA]O/ : /CURVA|DESALINHADO/)); return { un: "UN", f: function (d) { return /^ASSENTAMENTO DE CONEX[ÃA]O/.test(d) && /REDE DE [ÁA]GUA/.test(d) && reDN(dn).test(d) && ac.test(d); } }; }
    if (/^registro:/.test(c)) return { un: "UN", f: function (d) { return /^(ASSENTAMENTO DE )?(REGISTRO|V[ÁA]LVULA)/.test(d) && /REDE DE [ÁA]GUA/.test(d) && reDN(dn).test(d); } };
    if (/^escoramento:/.test(c)) return { un: "M2", f: function (d) { return /ESCORAMENTO/.test(d) && /VALA/.test(d); } };
    if (/^vala:/.test(c)) return { un: "M3", mov: "corte", f: function (d) { return /VALA/.test(d); } };
    if (c === "reaterro:vala") return { un: "M3", mov: "aterro", f: function (d) { return /VALA/.test(d); } };
    if (c === "pavimento:recompor") return { un: "M2", f: function (d) { return /(PAVIMENTA|CBUQ|CONCRETO BETUMINOSO|REVESTIMENTO ASF|RECOMPOSI[ÇC][ÃA]O DE PAVIMENT)/.test(d); } };
    if (c === "pavimento:base-m3") return { un: "M3", f: function (d) { return /^RECOMPOSI[ÇC][ÃA]O DE BASE/.test(d); } };
    return null;
  }
  /* lista da base: [{codigo, descricao, unidade, grupo}]. Preenche candidatos e status: SUGERIDO so quando ha exatamente UM candidato; senao PENDENTE (com a quantidade). */
  function candidatar(itens, base) {
    var T = BT();
    arr(itens).forEach(function (it) {
      var fl = filtroDe(it); it.candidatos = []; it.codigo = null; it.status = "PENDENTE";
      if (!fl) { it.motivo = "Sem regra de mapa para esta chave: escolher na composicao."; return; }
      var lista = arr(base);
      if (fl.mov && T && T.candidatos) lista = T.candidatos(lista, fl.mov);   /* o mesmo caminho do MOV_TERRA */
      it.candidatos = lista.filter(function (c) { return String(c.unidade || "").toUpperCase().replace("³", "3") === fl.un && fl.f(String(c.descricao || "").toUpperCase()); }).map(function (c) { return { codigo: String(c.codigo), descricao: String(c.descricao || ""), unidade: c.unidade }; });
      if (it.candidatos.length === 1) { it.codigo = it.candidatos[0].codigo; it.status = "SUGERIDO"; it.motivo = "Unico candidato da base carregada: confirmar."; }
      else it.motivo = it.candidatos.length ? it.candidatos.length + " candidatos: escolher (a regra nao decide sozinha)." : "Nenhum candidato na base carregada: PENDENTE (quantidade mantida).";
    });
    return itens;
  }

  var Qto = { VERSAO: 1, quantitativos: quantitativos, candidatar: candidatar, filtroDe: filtroDe };
  global.InfRedeQto = Qto;
  if (typeof module !== "undefined" && module.exports) module.exports = Qto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
