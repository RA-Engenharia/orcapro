/* =====================================================================
 * infdrenqto.js - QUANTITATIVOS DA DRENAGEM PLUVIAL (INF-6, NativBIM Infra). Motor puro ES5.                          global InfDrenQto
 * Mesmo padrao do esgoto (js/infesgotoqto.js, reaproveitado para vala/escoramento/reaterro/pavimento, que dependem so da forma do resultado da rede):
 *   galeria: tubos por material e DN (M), celulas retangulares por secao (M) e o concreto das paredes (so com a espessura informada), PVs por faixa de profundidade (UN),
 *   caixas de ligacao (UN), bocas de lobo por tipo e comprimento (UN), escavacao de vala EXATA pelo terreno, escoramento MARCADO (decisao do projetista), reaterro, pavimento a recompor,
 *   detencao (volume util, escavacao dada pelo calculo da superficie).
 * Cada item tem CHAVE ESTAVEL; candidatar() so FILTRA a base carregada: com UM candidato e SUGERIDO, senao PENDENTE com a quantidade. Nenhum codigo e inventado.
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function Q() { return global.InfEsgotoQto || (typeof require === "function" ? require("./infesgotoqto.js") : null); }
  function BT() { return global.BimTerreno || (typeof require === "function" ? (function () { try { return require("./bimterreno.js"); } catch (e) { return null; } })() : null); }
  var TROCA = [[/Tubo de esgoto/, "Tubo de drenagem pluvial"], [/Poco de visita \(PV\)/, "Poco de visita (PV) de drenagem"], [/Escavacao de vala/, "Escavacao de vala de galeria pluvial"], [/Reaterro de vala/, "Reaterro de vala de galeria pluvial"]];
  function renomear(it) { TROCA.forEach(function (t) { it.descricao = it.descricao.replace(t[0], t[1]); }); return it; }

  /* res = InfDrenGaleria.calcular(...); nos = modelo.nos; bocas = InfDrenSarjeta.varrer(...).bocas; p = { terreno, folga, berco, faixasVala, faixasPV, escoramentoAPartir, vias, espBase, passo, espParede, detencao:{volumeUtil, escavacao, area} } */
  function quantitativos(res, nos, p) {
    p = p || {}; var pend = [], itens = [], esp = Math.max(0, num(p.espParede, 0)), bocas = arr(p.bocas);
    if (!res || !res.ok) return { itens: [], pendencias: ["Sem calculo da galeria: calcule antes de levantar quantitativos."], vala: null };
    var celulas = res.listaTrechos.filter(function (r) { return r.forma === "retangular"; }), corr = 0;
    /* nos e trechos que o esgoto sabe quantificar: sem boca de lobo e caixa de ligacao (itens proprios) e com as celulas como "tubo" de largura B (so para a largura da vala) */
    var nosPV = res.listaNos.filter(function (n) { return n.tipo !== "bl" && n.tipo !== "cl"; });
    var trs = res.listaTrechos.map(function (r) { if (r.forma !== "retangular") return r; var c = Object.assign({}, r); c.diam = r.B * 1000; c.material = "celula"; return c; });
    var base = Q().quantitativos(Object.assign({}, res, { listaNos: nosPV, listaTrechos: trs }), nos, p);
    var mapa = {};
    base.itens.forEach(function (it) {
      if (/^tubo:celula:/.test(it.chave)) return;                            /* as celulas viram item proprio */
      renomear(it); if (/^tubo:/.test(it.chave)) it.chave = it.chave.replace(/^tubo:/, "galeria:"); itens.push(it); mapa[it.chave] = it;
    });
    pend = pend.concat(base.pendencias);
    var porSecao = {};
    celulas.forEach(function (r) {
      var k = "celula:" + r.B + "x" + (r.diam / 1000); porSecao[k] = porSecao[k] || { chave: k, descricao: "Galeria celular de concreto " + r.B + " m x " + r.diam / 1000 + " m (interna)", un: "M", qtd: 0, B: r.B, H: r.diam / 1000 };
      porSecao[k].qtd += r.comp; corr += r.comp * (Math.PI * r.B * r.B / 4 - (r.B + 2 * esp) * (r.diam / 1000 + 2 * esp));
      if (esp > 0) { var kc = "celula:concreto"; mapa[kc] = mapa[kc] || { chave: kc, descricao: "Concreto das paredes e laje da galeria celular (volume)", un: "M3", qtd: 0 }; mapa[kc].qtd += ((r.B + 2 * esp) * (r.diam / 1000 + 2 * esp) - r.B * r.diam / 1000) * r.comp; }
    });
    Object.keys(porSecao).forEach(function (k) { itens.push(porSecao[k]); });
    if (celulas.length && !(esp > 0)) pend.push("Ha galeria celular: informar a espessura das paredes (m) para o concreto e o reaterro corretos.");
    if (mapa["celula:concreto"]) itens.push(mapa["celula:concreto"]);
    if (celulas.length && mapa["reaterro:vala"]) mapa["reaterro:vala"].qtd = Math.max(0, mapa["reaterro:vala"].qtd + corr);
    /* caixas de ligacao */
    var ncl = res.listaNos.filter(function (n) { return n.tipo === "cl"; }).length; if (ncl) itens.push({ chave: "caixa-ligacao", descricao: "Caixa de ligacao de galeria pluvial", un: "UN", qtd: ncl });
    /* bocas de lobo por tipo e comprimento */
    var bl = {}; bocas.forEach(function (b) { var k = "boca-lobo:" + (b.tipo || "guia") + (b.L ? ":L" + String(b.L).replace(".", ",") : ""); bl[k] = bl[k] || { chave: k, descricao: "Boca de lobo " + (b.tipo === "grelha" ? "com grelha" : b.tipo === "combinada" ? "combinada (guia e grelha)" : "com abertura na guia") + (b.L ? ", comprimento " + String(b.L).replace(".", ",") + " m" : ""), un: "UN", qtd: 0, tipo: b.tipo || "guia" }; bl[k].qtd += 1; });
    Object.keys(bl).forEach(function (k) { itens.push(bl[k]); });
    var nbl = res.listaNos.filter(function (n) { return n.tipo === "bl"; }).length; if (nbl && !bocas.length) { itens.push({ chave: "boca-lobo", descricao: "Boca de lobo (no da galeria; tipo e comprimento nao informados)", un: "UN", qtd: nbl }); pend.push("Ha nos de boca de lobo sem a lista de bocas: informar tipo e comprimento."); }
    /* ramais de boca de lobo: ligacao da boca ao PV (ja e trecho da galeria quando modelado); se nao, pendencia */
    if (bocas.length && !res.listaTrechos.some(function (r) { return r.ramal; })) pend.push("Os ramais das bocas de lobo ate o PV nao estao na galeria: modelar como trechos (ramal: true) ou informar o comprimento medio para quantificar.");
    /* detencao */
    var d = p.detencao; if (d) {
      if (num(d.volumeUtil, null) != null) itens.push({ chave: "detencao:volume", descricao: "Reservatorio de detencao: volume util (informativo)", un: "M3", qtd: num(d.volumeUtil, 0), informativo: true });
      if (num(d.escavacao, null) != null) itens.push({ chave: "detencao:escavacao", descricao: "Escavacao do reservatorio de detencao (superficie existente x projeto)", un: "M3", qtd: num(d.escavacao, 0) }); else pend.push("Detencao sem escavacao: informar a superficie de projeto do reservatorio.");
      if (num(d.area, null) != null) itens.push({ chave: "detencao:area", descricao: "Reservatorio de detencao: area do fundo e taludes a revestir (informativo)", un: "M2", qtd: num(d.area, 0), informativo: true });
    }
    itens.forEach(function (it) { it.qtd = r3(it.qtd); it.status = it.status || "PENDENTE"; it.candidatos = it.candidatos || []; it.codigo = it.codigo || null; });
    itens.sort(function (a, b) { return a.chave < b.chave ? -1 : 1; });
    return { itens: itens, pendencias: pend, avisos: base.avisos || [], vala: base.vala };
  }
  function reDN(dn) { return new RegExp("\\bDN " + dn + "\\b"); }
  function filtroDe(it) {
    var c = it.chave, dn = it.dn;
    if (/^galeria:/.test(c)) return { un: "M", f: function (d) { return /(TUBO|ASSENTAMENTO)/.test(d) && /(CONCRETO|DRENAGEM|PLUVIAL|GALERIA)/.test(d) && reDN(dn).test(d); } };
    if (/^celula:[\d.]+x/.test(c)) return { un: "M", f: function (d) { return /(GALERIA CELULAR|BUEIRO CELULAR|CELULA)/.test(d); } };
    if (c === "celula:concreto") return { un: "M3", f: function (d) { return /CONCRETO/.test(d) && /(GALERIA|BUEIRO)/.test(d); } };
    if (/^pv:/.test(c)) return { un: "UN", f: function (d) { return /(PO[ÇC]O DE VISITA|\bPV\b)/.test(d) && /(DRENAGEM|PLUVIA|GALERIA)/.test(d); } };
    if (c === "caixa-ligacao") return { un: "UN", f: function (d) { return /CAIXA/.test(d) && /(LIGA[ÇC][ÃA]O|DRENAGEM|PLUVIA)/.test(d); } };
    if (/^boca-lobo/.test(c)) return { un: "UN", f: function (d) { return /BOCA DE LOBO/.test(d) && (it.tipo === "grelha" ? /GRELHA/.test(d) : it.tipo === "combinada" ? /COMBINADA/.test(d) : true); } };
    if (/^vala:/.test(c)) return { un: "M3", mov: "corte", f: function (d) { return /VALA/.test(d); } };
    if (c === "reaterro:vala") return { un: "M3", mov: "aterro", f: function (d) { return /VALA/.test(d); } };
    if (/^escoramento:/.test(c)) return { un: "M2", f: function (d) { return /ESCORAMENTO/.test(d) && /VALA/.test(d); } };
    if (c === "berco:m3") return { un: "M3", f: function (d) { return /(BER[ÇC]O|LASTRO)/.test(d) && /(AREIA|TUBO|VALA)/.test(d); } };
    if (c === "pavimento:recompor") return { un: "M2", f: function (d) { return /(PAVIMENTA|CBUQ|CONCRETO BETUMINOSO|REVESTIMENTO ASF|RECOMPOSI[ÇC][ÃA]O DE PAVIMENT)/.test(d); } };
    if (c === "pavimento:base-m3") return { un: "M3", f: function (d) { return /^RECOMPOSI[ÇC][ÃA]O DE BASE/.test(d); } };
    if (c === "detencao:escavacao") return { un: "M3", mov: "corte", f: function (d) { return /ESCAVA/.test(d); } };
    return null;
  }
  function candidatar(itens, base) {
    var T = BT();
    arr(itens).forEach(function (it) {
      var fl = filtroDe(it); it.candidatos = []; it.codigo = null; it.status = "PENDENTE";
      if (it.informativo) { it.status = "INFORMATIVO"; it.motivo = "Dado do projeto, nao entra no orcamento por si."; return; }
      if (!fl) { it.motivo = "Sem regra de mapa para esta chave: escolher na composicao."; return; }
      var lista = arr(base);
      if (fl.mov && T && T.candidatos) lista = T.candidatos(lista, fl.mov);
      it.candidatos = lista.filter(function (c) { return String(c.unidade || "").toUpperCase().replace("³", "3") === fl.un && fl.f(String(c.descricao || "").toUpperCase()); }).map(function (c) { return { codigo: String(c.codigo), descricao: String(c.descricao || ""), unidade: c.unidade }; });
      if (it.candidatos.length === 1) { it.codigo = it.candidatos[0].codigo; it.status = "SUGERIDO"; it.motivo = "Unico candidato da base carregada: confirmar."; }
      else it.motivo = it.candidatos.length ? it.candidatos.length + " candidatos: escolher (a regra nao decide sozinha)." : "Nenhum candidato na base carregada: PENDENTE (quantidade mantida).";
    });
    return itens;
  }
  var API = { VERSAO: 1, quantitativos: quantitativos, candidatar: candidatar, filtroDe: filtroDe };
  global.InfDrenQto = API; if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
