/* =====================================================================
 * infesgotoqto.js — QUANTITATIVOS E ORCAMENTO DA REDE DE ESGOTO (INF-7, NativBIM Infra). Motor puro ES5. Mesmo padrao do js/infredeqto.js.
 * Tudo sai do resultado do calculo (InfEsgoto.calcular): tubos por material e DN (comprimento do trecho), PVs por FAIXA de profundidade (profundidade = terreno - fundo de saida do PV),
 * TIL/TL, degraus e tubos de queda (os que o criterio informado marcou), e a VALA: largura (DN + folga lateral informada) x profundidade EXATA pelo terreno (fundo da vala = fundo do tubo
 * - berco informado; o fundo do tubo varia linearmente entre os dois PVs), integrada de metro em metro; escoramento (area das duas paredes) por faixa de profundidade — MARCADO, a decisao
 * de escorar e do projetista; reaterro (vala - tubo - berco) e pavimento a recompor onde a vala cruza via.
 * Terreno: a funcao `terreno(x,z)` quando existir; sem ela, interpola as cotas de terreno dos dois PVs do trecho (dado do proprio modelo). Nada de dimensao e inventado: folga ausente = vala PENDENTE.
 * Cada item tem CHAVE ESTAVEL (ex.: "tubo:pvc:DN200", "pv:ate1,5", "vala:1,5a3", "escoramento:acima3"); candidatar() so FILTRA a base carregada: com UM candidato e SUGERIDO, senao PENDENTE com a quantidade.
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function VD() { return global.InfValaDados || (typeof require === "function" ? (function () { try { return require("./infvaladados.js"); } catch (e) { return null; } })() : null); }
  function BT() { return global.BimTerreno || (typeof require === "function" ? (function () { try { return require("./bimterreno.js"); } catch (e) { return null; } })() : null); }
  function dentro(P, x, z) { var d = false, a, b; for (a = 0, b = P.length - 1; a < P.length; b = a++) if (((P[a][1] > z) !== (P[b][1] > z)) && (x < (P[b][0] - P[a][0]) * (z - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0])) d = !d; return d; }
  function fx(v) { return String(v).replace(".", ","); }
  function idxFaixa(faixas, h) { var i; for (i = 0; i < faixas.length; i++) if (h <= faixas[i]) return i; return faixas.length; }
  function nomeFaixa(faixas, i) { if (i === 0) return "ate" + fx(faixas[0]); if (i >= faixas.length) return "acima" + fx(faixas[faixas.length - 1]); return fx(faixas[i - 1]) + "a" + fx(faixas[i]); }
  function textoFaixa(nm) { return nm.replace(/^ate/, "ate ").replace(/^acima/, "acima de ").replace(/^([\d,]+)a([\d,]+)$/, "$1 a $2") + " m"; }

  /* res = InfEsgoto.calcular(...); nos = modelo.nos; p = { terreno, folga, berco, faixasVala, faixasPV, escoramentoAPartir, vias, espBase, passo, espParede } */
  function quantitativos(res, nos, p) {
    p = p || {};
    var itens = {}, pend = [], pos = {};
    arr(nos).forEach(function (n) { pos[String(n.id)] = n; });
    function soma(chave, desc, un, q, extra) { var it = itens[chave]; if (!it) { it = itens[chave] = { chave: chave, descricao: desc, un: un, qtd: 0 }; if (extra) Object.keys(extra).forEach(function (e) { it[e] = extra[e]; }); } it.qtd += q; return it; }
    if (!res || !res.ok) return { itens: [], pendencias: ["Sem calculo da rede: calcule antes de levantar quantitativos."], vala: null };
    var faixasV = arr(p.faixasVala).length ? p.faixasVala.map(Number).sort(function (a, b) { return a - b; }) : [1.5, 3], faixasP = arr(p.faixasPV).length ? p.faixasPV.map(Number).sort(function (a, b) { return a - b; }) : [1.5, 3];
    /* tubos */
    arr(res.listaTrechos).forEach(function (r) {
      var mat = r.material || "sem-material", dn = Math.round(r.diam);
      soma("tubo:" + mat + ":DN" + dn, "Tubo de esgoto " + mat + " DN " + dn + " (assentamento e fornecimento)", "M", r.comp, { dn: dn, material: mat });
      if (!r.material) pend.push("Trecho " + r.id + " sem material informado: tubo agrupado como 'sem-material'.");
    });
    /* PVs, TIL/TL, degraus */
    arr(res.listaNos).forEach(function (n) {
      var tipo = n.tipo;
      if (tipo === "til" || tipo === "tl") soma(tipo, (tipo === "til" ? "Terminal de inspecao e limpeza (TIL)" : "Tubo de limpeza (TL)"), "UN", 1);
      else if (tipo === "exutorio") { /* ponto de lancamento / ligacao a rede existente: nao e PV de obra */ }
      else { var nm = nomeFaixa(faixasP, idxFaixa(faixasP, n.profundidade)); soma("pv:" + nm, "Poco de visita (PV), profundidade " + textoFaixa(nm), "UN", 1, { faixa: nm }); }
      arr(n.degraus).forEach(function (d) {
        if (d.tuboQueda) { soma("tubo-queda", "Tubo de queda no PV (degrau acima da altura informada)", "UN", 1); soma("tubo-queda:altura", "Tubo de queda: altura total", "M", d.altura); }
        else if (d.altura > 1e-6) soma("degrau", "Degrau no PV (abaixo da altura de tubo de queda)", "UN", 1);
      });
    });
    /* vala */
    var folga = num(p.folga, NaN), berco = num(p.berco, null), T = p.terreno, passo = num(p.passo, 1), esp = Math.max(0, num(p.espParede, 0)), escDe = num(p.escoramentoAPartir, null), vala = null, vd = VD(), tipoEsc = p.tipoEscoramento && vd ? String(p.tipoEscoramento) : null, avisos = [], avisoVistos = {};
    if (escDe == null && vd) { escDe = vd.ESCORAR_A_PARTIR; avisos.push("Escoramento: valor padrao de " + String(escDe).replace(".", ",") + " m (" + vd.FONTE_ESCORAMENTO + "); editavel, e a decisao final de escorar e do projetista."); }
    var folgaOk = fin(folga) && folga >= 0;
    if (!folgaOk && !tipoEsc) pend.push("Informar a folga lateral total da vala (m, soma dos dois lados) ou o tipo de escoramento (largura pela NBR 17015:2023, Tabela B.1) para quantificar a vala.");
    if (berco == null) pend.push("Informar a altura do berco (m): a vala foi quantificada SEM berco.");
    if (escDe == null) pend.push("Informar a profundidade a partir da qual a vala e escorada (decisao do projetista): o escoramento sai para TODAS as faixas, marcado a decidir.");
    if (vd) avisos.push("Reaterro: " + vd.REATERRO.texto + ".");
    if (folgaOk || tipoEsc) {
      vala = { escavado: 0, tubos: 0, berco: 0, area: 0, porFaixa: {}, paredes: {} };
      var bc = berco == null ? 0 : berco;
      arr(res.listaTrechos).forEach(function (r) {
        var a = pos[r.de], b = pos[r.para], dx = b.x - a.x, dz = b.z - a.z, Lh = Math.sqrt(dx * dx + dz * dz), Ld = r.comp; if (!(Lh > 0)) return;
        var wBase = folgaOk ? r.diam / 1000 + 2 * esp + folga : NaN, w = wBase, n = Math.max(2, Math.ceil(Lh / passo) + 1), s, anterior = null, vT = 0, foraSup = false, wSoma = 0, semLarg = false;
        function larguraEm(pm) {   /* NBR 17015:2023 Tabela B.1 (esgoto) por DN x profundidade x tipo de escoramento; fora da tabela: DN + folga, com aviso */
          if (tipoEsc) { var Lt = vd.largura("esgoto", Math.round(r.diam), pm, tipoEsc); if (Lt.ok) return Lt.largura; var ak = "Trecho " + r.id + ": " + Lt.motivo + (fin(wBase) ? "; usada a largura DN + folga (" + String(Math.round(wBase * 100) / 100).replace(".", ",") + " m)" : "; sem folga informada") + "."; if (!avisoVistos[ak]) { avisoVistos[ak] = 1; avisos.push(ak); } }
          return wBase;
        }
        for (s = 0; s < n; s++) {
          var f = s / (n - 1), x = a.x + dx * f, z = a.z + dz * f, ty = typeof T === "function" ? T(x, z) : (a.cota + (b.cota - a.cota) * f);
          if (ty == null) { foraSup = true; break; }
          var fundo = r.cotaFundoMont + (r.cotaFundoJus - r.cotaFundoMont) * f - esp - bc, prof = Math.max(0, ty - fundo);
          if (anterior != null) {
            var seg = Ld / (n - 1), pm = (anterior + prof) / 2, wk = larguraEm(pm); if (!fin(wk)) { semLarg = true; break; } wSoma += wk * seg; var area = pm * seg * wk, nm = nomeFaixa(faixasV, idxFaixa(faixasV, pm));
            vT += area; vala.porFaixa[nm] = (vala.porFaixa[nm] || 0) + area; vala.paredes[nm] = (vala.paredes[nm] || 0) + 2 * pm * seg;
          }
          anterior = prof;
        }
        if (semLarg) { pend.push("Trecho " + r.id + ": sem largura de vala (DN fora da tabela e folga nao informada): vala nao quantificada neste trecho."); return; }
        if (Ld > 0 && wSoma > 0) w = wSoma / Ld;
        if (foraSup) { pend.push("Trecho " + r.id + " fora da superficie do terreno: vala nao quantificada neste trecho."); return; }
        vala.escavado += vT; vala.tubos += Math.PI * Math.pow(r.diam / 1000 + 2 * esp, 2) / 4 * Ld;   /* ⚠ o tubo ocupa a vala pelo diametro EXTERNO (interno + 2 paredes); com o interno o reaterro saia alto (DN 1000, parede 0,10: 0,346 m3 por metro) */ vala.berco += bc * w * Ld;
        arr(p.vias).forEach(function (v) {
          var pol = arr(v.poligono); if (pol.length < 3) return; var ndv = Math.max(2, Math.ceil(Lh / 0.25)), q, cont = 0;
          for (q = 0; q < ndv; q++) { var fq = (q + 0.5) / ndv; if (dentro(pol, a.x + dx * fq, a.z + dz * fq)) cont++; }
          var comp = Lh * cont / ndv; if (comp > 0) { vala.area += comp * w; vala.vias = vala.vias || {}; vala.vias[v.id] = (vala.vias[v.id] || 0) + comp * w; }
        });
      });
      Object.keys(vala.porFaixa).forEach(function (nm) { soma("vala:" + nm, "Escavacao de vala, profundidade " + textoFaixa(nm), "M3", vala.porFaixa[nm], { faixa: nm }); });
      Object.keys(vala.paredes).forEach(function (nm) {
        var nomes = faixasV.map(function (v, k) { return nomeFaixa(faixasV, k); }).concat([nomeFaixa(faixasV, faixasV.length)]), i = nomes.indexOf(nm), sup = i < faixasV.length ? faixasV[i] : Infinity;
        if (escDe != null && sup <= escDe) return;   /* faixa inteira acima do limite de escoramento: nao escora */
        soma("escoramento:" + nm, "Escoramento de vala, profundidade " + textoFaixa(nm) + " (area das duas paredes) — A DECIDIR pelo projetista", "M2", vala.paredes[nm], { faixa: nm, decisao: true });
      });
      if (vala.escavado > 0) {
        if (vala.berco > 0) soma("berco:m3", "Berco de assentamento (volume)", "M3", vala.berco);
        soma("reaterro:vala", "Reaterro de vala (vala menos tubo e berco)", "M3", Math.max(0, vala.escavado - vala.tubos - vala.berco));
        if (vala.area > 0) soma("pavimento:recompor", "Pavimento a recompor sobre a vala (area)", "M2", vala.area, { vias: vala.vias });
        if (vala.area > 0 && !(num(p.espBase, 0) > 0)) pend.push("Ha pavimento a recompor (" + r3(vala.area) + " m2): informar a espessura da base para o volume.");
        else if (vala.area > 0) soma("pavimento:base-m3", "Recomposicao de base sobre a vala (volume)", "M3", vala.area * num(p.espBase, 0));
      }
    }
    var lista = Object.keys(itens).map(function (k) { var it = itens[k]; it.qtd = r3(it.qtd); it.status = "PENDENTE"; it.candidatos = []; it.codigo = null; return it; });
    lista.sort(function (a, b) { return a.chave < b.chave ? -1 : 1; });
    return { itens: lista, pendencias: pend, avisos: avisos, vala: vala ? { escavado: r3(vala.escavado), volumeTubos: r3(vala.tubos), volumeBerco: r3(vala.berco), reaterro: r3(Math.max(0, vala.escavado - vala.tubos - vala.berco)), areaPavimento: r3(vala.area), faixas: faixasV, porFaixa: vala.porFaixa } : null };
  }
  function reDN(dn) { return new RegExp("\\bDN " + dn + "\\b"); }
  function filtroDe(it) {
    var c = it.chave, dn = it.dn;
    if (/^tubo:/.test(c)) return { un: "M", f: function (d) { return /^ASSENTAMENTO DE TUBO/.test(d) && /(ESGOTO|COLETOR)/.test(d) && reDN(dn).test(d); } };
    if (/^pv:/.test(c)) return { un: "UN", f: function (d) { return /(PO[ÇC]O DE VISITA|\bPV\b)/.test(d) && /ESGOTO/.test(d); } };
    if (c === "til" || c === "tl") return { un: "UN", f: function (d) { return /(TERMINAL DE INSPE|TUBO DE LIMPEZA)/.test(d) && /ESGOTO/.test(d); } };
    if (c === "tubo-queda") return { un: "UN", f: function (d) { return /(TUBO DE QUEDA|DEGRAU)/.test(d) && /ESGOTO/.test(d); } };
    if (/^vala:/.test(c)) return { un: "M3", mov: "corte", f: function (d) { return /VALA/.test(d); } };
    if (c === "reaterro:vala") return { un: "M3", mov: "aterro", f: function (d) { return /VALA/.test(d); } };
    if (/^escoramento:/.test(c)) return { un: "M2", f: function (d) { return /ESCORAMENTO/.test(d) && /VALA/.test(d); } };
    if (c === "berco:m3") return { un: "M3", f: function (d) { return /(BER[ÇC]O|LASTRO)/.test(d) && /(AREIA|TUBO|VALA)/.test(d); } };
    if (c === "pavimento:recompor") return { un: "M2", f: function (d) { return /(PAVIMENTA|CBUQ|CONCRETO BETUMINOSO|REVESTIMENTO ASF|RECOMPOSI[ÇC][ÃA]O DE PAVIMENT)/.test(d); } };
    if (c === "pavimento:base-m3") return { un: "M3", f: function (d) { return /^RECOMPOSI[ÇC][ÃA]O DE BASE/.test(d); } };
    return null;
  }
  function candidatar(itens, base) {
    var T = BT();
    arr(itens).forEach(function (it) {
      var fl = filtroDe(it); it.candidatos = []; it.codigo = null; it.status = "PENDENTE";
      if (!fl) { it.motivo = "Sem regra de mapa para esta chave: escolher na composicao."; return; }
      var lista = arr(base);
      if (fl.mov && T && T.candidatos) lista = T.candidatos(lista, fl.mov);
      it.candidatos = lista.filter(function (c) { return String(c.unidade || "").toUpperCase().replace("³", "3") === fl.un && fl.f(String(c.descricao || "").toUpperCase()); }).map(function (c) { return { codigo: String(c.codigo), descricao: String(c.descricao || ""), unidade: c.unidade }; });
      if (it.candidatos.length === 1) { it.codigo = it.candidatos[0].codigo; it.status = "SUGERIDO"; it.motivo = "Unico candidato da base carregada: confirmar."; }
      else it.motivo = it.candidatos.length ? it.candidatos.length + " candidatos: escolher (a regra nao decide sozinha)." : "Nenhum candidato na base carregada: PENDENTE (quantidade mantida).";
    });
    return itens;
  }
  var Qto = { VERSAO: 1, quantitativos: quantitativos, candidatar: candidatar, filtroDe: filtroDe };
  global.InfEsgotoQto = Qto;
  if (typeof module !== "undefined" && module.exports) module.exports = Qto;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
