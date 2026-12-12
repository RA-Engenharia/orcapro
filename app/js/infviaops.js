/* =====================================================================
 * infviaops.js — OPS E RESULTADO DAS VIAS (INF-4, NativBIM Infra). Motor PURO (ES5, Node-testável), sem tela.
 *
 * AS OPS (todas com prefixo inf + id; lista de objetos, NUNCA lista dentro de lista; a última op de cada id vale; "…Apagar" remove):
 *   infSecaoTipo      a seção-tipo (js/infviasecao.js: opSecaoTipo)                     infSecaoTipoApagar   { id, alvo }
 *   infCorredor       { id, nome, eixoId, tipoPadrao, passo, talude{ativo,corteH,aterroH,bAlturaH,bLargura}, fh, regioes[{s0,s1,tipo,transicao}] }
 *   infIntersecao     { id, tipo "T"|"cruz", corredorA (principal), corredorB (secundária), raio, lado }
 *   infFamiliaVia     { id, familia "boca_lobo"|"pv"|"rampa", corredorId, s, lado ±1, h, tipoBL, D, largura, direcional }
 *   infPavimento      { id, nome, metodo "flexivel"|"intertravado"|"permeavel", entrada{…}, camadas[{id,nome,material,espessura,excesso}], fonteCamadas, densidadeCBUQ, revestimentoTipo,
 *                       premissa, pendencias[], alvo{tipo,corredores[]} } (INF-9, js/infpavaplic.js): o REGISTRO do dimensionamento; as camadas vão à seção-tipo (infSecaoTipo derivado)
 * VALIDAÇÃO: este arquivo se registra no replay do BimEdit (BimEdit.estender) ANTES do js/infops.js (que aceita qualquer op inf* sem olhar dentro):
 *   a op de via malformada é descartada no sanear; a bem formada passa e o replay a guarda em `saida.infVias.ops` (não enumerável: fora do JSON).
 * RESULTADO (`resolver`): das ops + do estado (terreno) sai o que a tela e o orçamento usam — corredores calculados, interseções montadas, famílias,
 *   recorte do terreno e linhas de orçamento. A geometria grande (malhas, seções) fica no objeto de resultado, NUNCA na op (como o `_sup` do bimterreno);
 *   o resultado é guardado em cache pela assinatura das ops e do terreno.
 * Teste: node tools/test-infviaops.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function EU() { return dep("InfEixoUI", "./infeixoui.js"); }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function VS() { return dep("InfViaSecao", "./infviasecao.js"); }
  function CO() { return dep("InfViaCorredor", "./infviacorredor.js"); }
  function IT() { return dep("InfViaInterseccao", "./infviainterseccao.js"); }
  function FM() { return dep("InfFamilias", "./inffamilias.js"); }
  function OR() { return dep("InfViaOrc", "./infviaorc.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function lado1(v) { return Number(v) < 0 ? -1 : 1; }
  var LIMITE = 256 * 1024;
  var OPS = ["infSecaoTipo", "infSecaoTipoApagar", "infCorredor", "infCorredorApagar", "infIntersecao", "infIntersecaoApagar", "infFamiliaVia", "infFamiliaViaApagar", "infPavimento", "infPavimentoApagar"];
  var FAMILIAS = { boca_lobo: "Boca de lobo", pv: "Poço de visita", rampa: "Rampa de acessibilidade" };
  function ehVia(o) { return !!o && typeof o.op === "string" && OPS.indexOf(o.op) >= 0; }
  function ehInf(o) { return !!o && typeof o.op === "string" && /^inf[A-Z]/.test(o.op); }

  /* ------------------------------------------------------------------ CONSTRUTORES */
  function opCorredor(def) {
    def = def || {}; if (def.id == null || def.eixoId == null || !txt(def.tipoPadrao)) return null;
    var t = def.talude || {};
    return { op: "infCorredor", id: String(def.id), nome: txt(def.nome).slice(0, 80), eixoId: String(def.eixoId), tipoPadrao: txt(def.tipoPadrao), passo: num(def.passo, 0) > 0 ? num(def.passo, 0) : undefined,
      talude: { ativo: t.ativo !== false, corteH: num(t.corteH, 1), aterroH: num(t.aterroH, 1.5), bAlturaH: num(t.bAlturaH, 0), bLargura: num(t.bLargura, 0) }, fh: num(def.fh, null),
      regioes: arr(def.regioes).slice(0, 50).map(function (r) { return { s0: r4(num(r && r.s0, 0)), s1: r4(num(r && r.s1, 0)), tipo: txt(r && r.tipo), transicao: Math.max(0, r4(num(r && r.transicao, 0))) }; }) };
  }
  function opIntersecao(def) {
    def = def || {}; if (def.id == null || def.corredorA == null || def.corredorB == null || String(def.corredorA) === String(def.corredorB)) return null;
    var r = num(def.raio, null), o = { op: "infIntersecao", id: String(def.id), tipo: def.tipo === "T" ? "T" : "cruz", corredorA: String(def.corredorA), corredorB: String(def.corredorB) };
    if (r != null && r > 0) o.raio = r4(r);
    if (def.lado != null && def.lado !== "") o.lado = lado1(def.lado);
    return o;
  }
  function opFamiliaVia(def) {
    def = def || {}; if (def.id == null || def.corredorId == null || !FAMILIAS[def.familia] || !fin(num(def.s, NaN))) return null;
    var o = { op: "infFamiliaVia", id: String(def.id), familia: def.familia, corredorId: String(def.corredorId), s: r4(num(def.s, 0)), lado: lado1(def.lado) };
    if (def.familia === "boca_lobo") { o.tipoBL = def.tipoBL === "BLG" ? "BLG" : "BLS"; o.h = Math.min(1.5, Math.max(0.5, num(def.h, 1))); }
    if (def.familia === "pv") o.D = [40, 60, 80, 100, 120, 150].indexOf(num(def.D, 80)) >= 0 ? num(def.D, 80) : 80;
    if (def.familia === "rampa") { o.largura = Math.max(0.9, num(def.largura, 1.5)); o.direcional = def.direcional === true; }
    return o;
  }
  function opApagar(tipo, id, alvo) { return { op: tipo, id: String(id || ("ap" + Date.now().toString(36))), alvo: String(alvo) }; }

  /* ------------------------------------------------------------------ VALIDAÇÃO */
  function semListaDeLista(v, prof) {
    if (prof > 12) return false;
    if (Array.isArray(v)) { for (var i = 0; i < v.length; i++) { if (Array.isArray(v[i])) return false; if (v[i] && typeof v[i] === "object" && !semListaDeLista(v[i], prof + 1)) return false; } return true; }
    if (v && typeof v === "object") { var k; for (k in v) { if (Array.isArray(v[k]) ? !semListaDeLista(v[k], prof + 1) : (v[k] && typeof v[k] === "object" && !semListaDeLista(v[k], prof + 1))) return false; } }
    return true;
  }
  function numOuNulo(v) { return v == null || fin(v); }
  function valida(o) {
    if (!ehVia(o)) return undefined;
    var n; try { n = JSON.stringify(o).length; } catch (e) { return false; }
    if (n > LIMITE || !semListaDeLista(o, 0)) return false;
    if (o.id == null) return false;
    if (/Apagar$/.test(o.op)) return o.alvo != null;
    var V = VS(), i;
    if (o.op === "infSecaoTipo") {
      if (!Array.isArray(o.lado) || !o.lado.length || o.lado.length > 30) return false;
      for (i = 0; i < o.lado.length; i++) {
        var e = o.lado[i]; if (!e || typeof e !== "object" || (V && !V.TIPOS[e.tipo])) return false;
        if (!numOuNulo(e.largura) || !numOuNulo(e.caimento) || !numOuNulo(e.altura) || !numOuNulo(e.faixaServico) || !numOuNulo(e.faixaLivre) || !numOuNulo(e.faixaAcesso)) return false;
        if (fin(e.largura) && (e.largura < 0 || e.largura > 60)) return false;
      }
      if (o.ladoE != null && (!Array.isArray(o.ladoE) || o.ladoE.length > 30)) return false;
      if (!Array.isArray(o.camadas) || o.camadas.length > 20) return false;
      for (i = 0; i < o.camadas.length; i++) { if (!o.camadas[i] || !fin(o.camadas[i].espessura) || o.camadas[i].espessura < 0) return false; }
      if (o.camadasCalcada != null && (!Array.isArray(o.camadasCalcada) || o.camadasCalcada.length > 20)) return false;
      return true;
    }
    if (o.op === "infCorredor") {
      if (o.eixoId == null || !txt(o.tipoPadrao)) return false;
      if (o.passo != null && !(fin(o.passo) && o.passo > 0 && o.passo <= 200)) return false;
      if (o.regioes != null) { if (!Array.isArray(o.regioes) || o.regioes.length > 50) return false; for (i = 0; i < o.regioes.length; i++) { var g = o.regioes[i]; if (!g || !fin(g.s0) || !fin(g.s1) || !(g.s1 > g.s0) || !txt(g.tipo)) return false; } }
      if (o.talude != null) { var t = o.talude; if (typeof t !== "object" || !numOuNulo(t.corteH) || !numOuNulo(t.aterroH) || (fin(t.corteH) && t.corteH <= 0) || (fin(t.aterroH) && t.aterroH <= 0)) return false; }
      return o.fh == null || fin(o.fh);
    }
    if (o.op === "infIntersecao") {
      if (o.tipo !== "T" && o.tipo !== "cruz") return false;
      if (o.corredorA == null || o.corredorB == null || String(o.corredorA) === String(o.corredorB)) return false;
      if (o.raio != null && !(fin(o.raio) && o.raio >= 0.5 && o.raio <= 100)) return false;
      return o.lado == null || o.lado === 1 || o.lado === -1;
    }
    if (o.op === "infPavimento") {
      if (o.metodo !== "flexivel" && o.metodo !== "intertravado" && o.metodo !== "permeavel") return false;
      if (!Array.isArray(o.camadas) || !o.camadas.length || o.camadas.length > 20) return false;
      for (i = 0; i < o.camadas.length; i++) { if (!o.camadas[i] || !fin(o.camadas[i].espessura) || o.camadas[i].espessura < 0 || o.camadas[i].espessura > 3) return false; }
      if (o.entrada != null && (typeof o.entrada !== "object" || Array.isArray(o.entrada))) return false;
      if (o.densidadeCBUQ != null && !(fin(o.densidadeCBUQ) && o.densidadeCBUQ > 0 && o.densidadeCBUQ < 10)) return false;
      return o.alvo == null || (typeof o.alvo === "object" && (o.alvo.corredores == null || Array.isArray(o.alvo.corredores)));
    }
    if (o.op === "infFamiliaVia") {
      if (!FAMILIAS[o.familia] || o.corredorId == null || !fin(o.s) || !(o.lado === 1 || o.lado === -1)) return false;
      if (o.h != null && !(fin(o.h) && o.h >= 0.3 && o.h <= 3)) return false;
      if (o.D != null && !fin(o.D)) return false;
      return o.largura == null || (fin(o.largura) && o.largura >= 0.5 && o.largura <= 10);
    }
    return false;
  }

  /* a lista de ops → o que vale (a última op de cada id; apagar remove), na ordem de criação */
  function ultimas(ops, nome) {
    var M = {}, ordem = [];
    arr(ops).forEach(function (o) {
      if (!o || typeof o.op !== "string") return;
      if (o.op === nome && o.id != null) { if (!M[o.id]) ordem.push(String(o.id)); M[o.id] = o; }
      else if (o.op === nome + "Apagar" && o.alvo != null) { delete M[o.alvo]; ordem = ordem.filter(function (k) { return k !== String(o.alvo); }); }
    });
    var v = {}; return ordem.filter(function (k) { if (v[k] || !M[k]) return false; v[k] = 1; return true; }).map(function (k) { return M[k]; });
  }
  function dasOps(ops) {
    return { secoes: ultimas(ops, "infSecaoTipo"), corredores: ultimas(ops, "infCorredor"), intersecoes: ultimas(ops, "infIntersecao"), familias: ultimas(ops, "infFamiliaVia"), pavimentos: ultimas(ops, "infPavimento") };
  }

  /* ------------------------------------------------------------------ FAMÍLIAS NA VIA */
  function estacaoPerto(R, s) {
    var m = null, d = 1e18;
    arr(R && R.estacoes).forEach(function (e) { if (e.ok && e.perfil) { var dd = Math.abs(e.s - s); if (dd < d) { d = dd; m = e; } } });
    return m;
  }
  function trechoMF(st, lado) { var t = null; st.perfil.trechos.forEach(function (x) { if (x.cls === "meio_fio" && x.lado === lado && x.sinal > 0 && !t) t = x; }); return t; }
  function colocar(op, R) {
    var F = FM(), r = { id: op.id, op: op, ok: false, grupos: [], medidas: null, pendencias: [], avisos: [], chaves: [], pegada: null };
    var st = estacaoPerto(R, op.s);
    if (!F || !st) { r.motivo = "Sem seção calculada perto da estaca " + op.s + " (o corredor não tem essa estaca ou o greide falta)."; return r; }
    var tang = [st.nn[1], -st.nn[0]], lado = op.lado, fora = [st.nn[0] * lado, st.nn[1] * lado];
    r.x = st.x; r.z = st.z; r.s = st.s;
    try {
      if (op.familia === "pv") {
        var pv = F.pocoVisita({ D: op.D || 80, centro: [st.x, st.z], y: st.cotaEixo });
        r.grupos = pv.grupos; r.medidas = pv.medidas; r.pendencias = pv.pendencias || []; r.chaves = pv.chaves || []; r.ok = true; r.pos = [st.x, st.z];
        return r;
      }
      var t = trechoMF(st, lado);
      if (!t) { r.motivo = "A seção-tipo não tem meio-fio deste lado."; return r; }
      var off = lado > 0 ? t.off0 : t.off1, y = lado > 0 ? t.y0 : t.y1, px = st.x + st.nn[0] * off, pz = st.z + st.nn[1] * off;
      r.pos = [px, pz];
      if (op.familia === "boca_lobo") {
        var bl = F.bocaDeLobo({ ponto: [px, pz], yRua: y, tang: tang, fora: fora, tipo: op.tipoBL, h: op.h });
        r.grupos = bl.grupos; r.medidas = bl.medidas; r.pendencias = bl.pendencias || []; r.chaves = bl.chaves || []; r.pegada = bl.recorte; r.ok = true;
        if (op.tipoBL !== "BLG") r.rebaixo = { lado: lado, s: st.s, largura: F.BOCA_LOBO.abertura, altura: 0, rampa: 0.03 };   /* o meio-fio contínuo é aberto onde há a abertura da boca (guia-chapéu sobre o vão) */
      } else {
        var alt = Math.abs(t.y1 - t.y0) || 0.15, rp = F.rampaAcessibilidade({ ponto: [px, pz], yRua: y, tang: tang, fora: fora, altura: alt, largura: op.largura, direcional: op.direcional });
        r.grupos = rp.grupos; r.medidas = rp.medidas; r.pendencias = rp.pendencias || []; r.avisos = rp.avisos || []; r.ok = true;
        r.chaves = [{ chave: "piso_tatil", unidade: "m2", quantidade: rp.medidas && rp.medidas.alerta ? rp.medidas.alerta.area : 0 }];
        r.rebaixo = { lado: lado, s: st.s, largura: op.largura || 1.5, altura: 0.015, rampa: rp.medidas.abaAoLongoDoMeioFio || 0.3 };   /* rebaixo do meio-fio: a rampa e as duas abas */
        var W = op.largura / 2, L = rp.medidas.comprimento, a = rp.medidas.abaAoLongoDoMeioFio || 0;
        r.pegada = [[px + tang[0] * (-W - a) , pz + tang[1] * (-W - a)], [px + tang[0] * (W + a), pz + tang[1] * (W + a)], [px + tang[0] * (W + a) + fora[0] * L, pz + tang[1] * (W + a) + fora[1] * L], [px + tang[0] * (-W - a) + fora[0] * L, pz + tang[1] * (-W - a) + fora[1] * L]];
      }
    } catch (e) { r.ok = false; r.motivo = "Falha ao montar a família: " + (e && e.message ? e.message : e); }
    return r;
  }

  /* ------------------------------------------------------------------ RESULTADO */
  /* resolver(ops, st) → { ok, tipos, corredores[], intersecoes[], familias[], recortes{topoId}, avisos, pendencias, resumo }
     (st = estado do replay: o terreno vem de st.terreno; sem terreno os corredores saem sem volume de corte e aterro, com a pendência) */
  function resolver(ops, st) {
    var res = { ok: true, tipos: {}, corredores: [], intersecoes: [], familias: [], pavimentos: [], recortes: {}, avisos: [], pendencias: [], resumo: null };
    var V = VS(), C = CO(), I = IT(), U = EU(), B = BT(); if (!V || !C || !U) { res.ok = false; res.avisos.push("Os motores das vias não carregaram."); return res; }
    var D = dasOps(ops);
    var lib = V.biblioteca(); Object.keys(lib).forEach(function (k) { res.tipos[k] = lib[k]; });
    D.secoes.forEach(function (o) { var T = V.normalizar(o); res.tipos[T.id] = T; });
    res.pavimentos = D.pavimentos;   /* INF-9: o registro do dimensionamento (a densidade do CBUQ e o tipo de revestimento vão ao orçamento) */
    var eixos = {}; U.eixosDasOps(ops).forEach(function (p) { eixos[p.eixo.id] = p; });
    var cor = {};   /* id → { op, dado, ext } */
    D.corredores.forEach(function (o) {
      var p = eixos[o.eixoId];
      if (!p) { res.avisos.push("Corredor " + (o.nome || o.id) + ": o eixo " + o.eixoId + " não existe (apagado?)."); return; }
      if (!res.tipos[o.tipoPadrao]) { res.avisos.push("Corredor " + (o.nome || o.id) + ": seção-tipo '" + o.tipoPadrao + "' não existe."); return; }
      var d; try { d = U.dadosDe(p, st); } catch (e) { res.avisos.push("Corredor " + (o.nome || o.id) + ": " + (e && e.message ? e.message : e)); return; }
      if (!d.A.ok || !d.G || !d.G.ok) { res.avisos.push("Corredor " + (o.nome || o.id) + ": " + (!d.A.ok ? (d.A.motivo || "eixo inválido") : "falta o greide do eixo (aba Perfil e greide)") + "."); return; }
      cor[o.id] = { op: o, dado: d, ext: { aberturas: [], estacoesExtras: [], cortes: [], sIni: null, sFim: null }, tipos: {} };
    });
    /* as interseções: o plano de cada uma devolve a janela na principal e o corte na secundária */
    D.intersecoes.forEach(function (o) {
      var a = cor[o.corredorA], b = cor[o.corredorB], r = { id: o.id, op: o, ok: false, plano: null, M: null, avisos: [], pendencias: [] };
      res.intersecoes.push(r);
      if (!a || !b) { r.motivo = "Interseção: o corredor " + (!a ? o.corredorA : o.corredorB) + " não existe ou não está calculado."; res.avisos.push(r.motivo); return; }
      var pl; try { pl = I.planejar({ tipo: o.tipo, A1: a.dado.A, A2: b.dado.A, raio: o.raio, lado: o.lado, tipoA: res.tipos[a.op.tipoPadrao], tipoB: res.tipos[b.op.tipoPadrao] }); } catch (e) { pl = { ok: false, motivo: e && e.message ? e.message : String(e) }; }
      r.plano = pl; if (!pl.ok) { r.motivo = pl.motivo || "Não foi possível planejar a interseção."; res.avisos.push("Interseção " + o.id + ": " + r.motivo); return; }
      pl.principal.aberturas.forEach(function (j) { a.ext.aberturas.push(j); }); pl.principal.estacoesExtras.forEach(function (v) { a.ext.estacoesExtras.push(v); });
      var sc = pl.secundaria; sc.estacoesExtras.forEach(function (v) { b.ext.estacoesExtras.push(v); });
      if (sc.sIni != null) b.ext.sIni = b.ext.sIni == null ? sc.sIni : Math.max(b.ext.sIni, sc.sIni);
      if (sc.sFim != null) b.ext.sFim = b.ext.sFim == null ? sc.sFim : Math.min(b.ext.sFim, sc.sFim);
      sc.cortes.forEach(function (c) { b.ext.cortes.push(c); });
      pl.avisos.forEach(function (v) { r.avisos.push(v); }); pl.pendencias.forEach(function (v) { r.pendencias.push(v); });
    });
    /* os corredores */
    Object.keys(cor).forEach(function (id) {
      var c = cor[id], o = c.op, d = c.dado, tipos = {};
      tipos[o.tipoPadrao] = res.tipos[o.tipoPadrao]; arr(o.regioes).forEach(function (g) { if (res.tipos[g.tipo]) tipos[g.tipo] = res.tipos[g.tipo]; });
      var def = { A: d.A, G: d.G, tipos: tipos, tipoPadrao: o.tipoPadrao, passo: o.passo, talude: o.talude, fh: o.fh != null ? o.fh : d.eixo.fh, regioes: o.regioes,
        super: d.eixo.secao && d.eixo.secao.super, superelevMax: d.eixo.secao && d.eixo.secao.superelevMax, aberturas: c.ext.aberturas, estacoesExtras: c.ext.estacoesExtras, cortes: c.ext.cortes };
      if (c.ext.sIni != null) def.sIni = c.ext.sIni; if (c.ext.sFim != null) def.sFim = c.ext.sFim;
      var R; try { R = C.calcular(def, d.S); } catch (e) { R = { ok: false, motivo: e && e.message ? e.message : String(e), avisos: [], pendencias: [], estacoes: [] }; }
      var item = { id: id, op: o, nome: o.nome || ("Corredor " + id), dado: d, R: R, S: d.S, topoId: d.topoId, ok: !!R.ok, motivo: R.motivo || "" };
      res.corredores.push(item);
      if (!R.ok) res.avisos.push("Corredor " + item.nome + ": " + (R.motivo || "falhou"));
      else { arr(R.avisos).forEach(function (a) { if (res.avisos.indexOf(a) < 0) res.avisos.push(a); }); arr(R.pendencias).forEach(function (a) { if (res.pendencias.indexOf(a) < 0) res.pendencias.push(a); }); }
      c.item = item;
    });
    /* as esquinas montadas */
    res.intersecoes.forEach(function (r) {
      if (!r.plano || !r.plano.ok) return;
      var a = cor[r.op.corredorA], b = cor[r.op.corredorB]; if (!a || !b || !a.item || !b.item || !a.item.ok || !b.item.ok) { r.motivo = "Corredor da interseção sem cálculo."; return; }
      var S = a.item.S, M;
      try { M = I.montar(r.plano, a.item.R, b.item.R, { cota: function (x, z) { return S && B ? B.cota(S, x, z) : null; } }); } catch (e) { M = { ok: false, motivo: e && e.message ? e.message : String(e), grupos: [], pegadas: [], avisos: [], pendencias: [], quant: null }; }
      r.M = M; r.ok = !!M.ok; if (!M.ok) { r.motivo = M.motivo || "A esquina não foi montada."; res.avisos.push("Interseção " + r.id + ": " + r.motivo); }
      else { arr(M.avisos).forEach(function (v) { if (r.avisos.indexOf(v) < 0) r.avisos.push(v); }); arr(M.pendencias).forEach(function (v) { if (r.pendencias.indexOf(v) < 0) r.pendencias.push(v); }); }
      r.pendencias.forEach(function (v) { if (res.pendencias.indexOf(v) < 0) res.pendencias.push(v); });
      r.avisos.forEach(function (v) { if (res.avisos.indexOf(v) < 0) res.avisos.push(v); });
    });
    /* as famílias */
    D.familias.forEach(function (o) {
      var c = cor[o.corredorId], f;
      if (!c || !c.item || !c.item.ok) { f = { id: o.id, op: o, ok: false, grupos: [], pendencias: [], motivo: "O corredor " + o.corredorId + " não existe ou não está calculado." }; }
      else f = colocar(o, c.item.R);
      res.familias.push(f);
      if (!f.ok) res.avisos.push((FAMILIAS[o.familia] || "Família") + " " + o.id + ": " + f.motivo);
      else arr(f.pendencias).forEach(function (v) { if (res.pendencias.indexOf(v) < 0) res.pendencias.push(v); });
    });
    /* o terreno recortado na pegada pela superfície final, por terreno (o do eixo) */
    var porTopo = {};
    res.corredores.forEach(function (c) { if (c.ok && c.S && c.S.ok) { var k = String(c.topoId); (porTopo[k] = porTopo[k] || { S: c.S, Rs: [], extras: [] }).Rs.push(c.R); } });
    res.intersecoes.forEach(function (r) { if (r.ok && r.M) { var a = cor[r.op.corredorA]; if (a && a.item && a.item.S) { var g = porTopo[String(a.item.topoId)]; if (g) arr(r.M.pegadas).forEach(function (pg) { g.extras.push(pg); }); } } });
    res.familias.forEach(function (f) { if (f.ok && f.pegada) { var c = cor[f.op.corredorId]; if (c && c.item) { var g = porTopo[String(c.item.topoId)]; if (g) g.extras.push(f.pegada); } } });
    Object.keys(porTopo).forEach(function (k) { var g = porTopo[k]; try { res.recortes[k] = C.recorteTerreno(g.S, g.Rs, g.extras); } catch (e) { res.avisos.push("Recorte do terreno: " + (e && e.message ? e.message : e)); } });
    res.resumo = resumir(res);
    return res;
  }

  /* totais para a tela: corte, aterro, comprimento, áreas */
  function resumir(res) {
    var o = { comprimento: 0, corte: 0, aterro: 0, revestimento: 0, calcada: 0, meioFioM: 0, sarjetaM: 0, taludeArea: 0, pisoTatilM2: 0, nBocas: 0, nPvs: 0, nRampas: 0, areaEsquinas: 0 };
    arr(res.corredores).forEach(function (c) {
      if (!c.ok) return; var t = c.R.totais || {};
      o.comprimento += t.comprimento || 0; o.corte += c.R.volCorte || 0; o.aterro += c.R.volAterro || 0; o.revestimento += t.revestimento || 0; o.calcada += t.calcada || 0; o.meioFioM += t.meioFioM || 0; o.sarjetaM += t.sarjetaM || 0; o.taludeArea += t.taludeArea || 0;
    });
    arr(res.intersecoes).forEach(function (r) {
      if (!r.ok || !r.M || !r.M.quant) return; var q = r.M.quant;
      o.meioFioM += q.meioFioM; o.sarjetaM += q.sarjetaM; o.calcada += q.calcadaM2; o.revestimento += q.revestimentoM2; o.pisoTatilM2 += q.pisoTatilM2; o.nRampas += q.nRampas;
      arr(r.M.lados).forEach(function (L) { o.areaEsquinas += L.areaPavimento || 0; });
    });
    arr(res.familias).forEach(function (f) {
      if (!f.ok) return;
      if (f.op.familia === "boca_lobo") o.nBocas++; else if (f.op.familia === "pv") o.nPvs++;
      else { o.nRampas++; o.pisoTatilM2 += f.medidas && f.medidas.alerta ? f.medidas.alerta.area : 0; }
    });
    Object.keys(o).forEach(function (k) { o[k] = r4(o[k]); });
    return o;
  }

  /* ------------------------------------------------------------------ ORÇAMENTO */
  /* linhas do orçamento do modelo: as do InfViaOrc (PENDENTES com a quantidade; chave estável), com as quantidades da esquina somadas às do corredor.
     `base` opcional: lista [{codigo, descricao, unidade, grupo}] da base SINAPI carregada — só para listar os candidatos (nunca se escolhe código). */
  function linhasOrc(res, base) {
    var O = OR(); if (!O || !res) return [];
    var t = { camadas: {}, camadasCalcada: {}, meioFioM: 0, sarjetaM: 0, calcada: 0, revestimento: 0, taludeArea: 0 }, corte = 0, aterro = 0, pisoTatil = 0, algum = false;
    function somaCamadas(dest, orig) {
      Object.keys(orig || {}).forEach(function (id) {
        var c = orig[id], k = id, n = 1;
        /* ⚠ M5: a chave leva também a ESPESSURA — duas vias com o mesmo material e espessuras diferentes não podem somar na mesma linha (a área = volume ÷ espessura sairia errada) */
        while (dest[k] && (dest[k].material !== c.material || Math.abs(num(dest[k].espessura, 0) - num(c.espessura, 0)) > 1e-9)) { n++; k = id + "~" + n; }
        if (!dest[k]) dest[k] = { volume: 0, material: c.material, nome: c.nome, espessura: c.espessura };
        dest[k].volume += c.volume;
      });
    }
    arr(res.corredores).forEach(function (c) {
      if (!c.ok || !c.R.totais) return; var x = c.R.totais; algum = true;
      t.meioFioM += x.meioFioM || 0; t.sarjetaM += x.sarjetaM || 0; t.calcada += x.calcada || 0; t.revestimento += x.revestimento || 0; t.taludeArea += x.taludeArea || 0;
      somaCamadas(t.camadas, x.camadas); somaCamadas(t.camadasCalcada, x.camadasCalcada); corte += c.R.volCorte || 0; aterro += c.R.volAterro || 0;
    });
    arr(res.intersecoes).forEach(function (r) {
      if (!r.ok || !r.M || !r.M.quant) return; var q = r.M.quant;
      t.meioFioM += q.meioFioM; t.sarjetaM += q.sarjetaM; t.calcada += q.calcadaM2; t.revestimento += q.revestimentoM2; pisoTatil += q.pisoTatilM2;
      somaCamadas(t.camadas, q.camadas); somaCamadas(t.camadasCalcada, q.camadasCalcada);
    });
    var bocas = [], pvs = [];
    arr(res.familias).forEach(function (f) {
      if (!f.ok) return;
      if (f.op.familia === "boca_lobo") bocas.push({ profundidade_m: f.op.h == null ? 1 : f.op.h, quantidade: 1 });
      else if (f.op.familia === "pv") pvs.push({ altura_m: f.medidas && f.medidas.H ? f.medidas.H : 1.3, quantidade: 1 });
      else if (f.medidas && f.medidas.alerta) pisoTatil += f.medidas.alerta.area;
    });
    if (!algum && !bocas.length && !pvs.length) return [];
    /* INF-9: a densidade do CBUQ e o tipo de revestimento vêm do pavimento aplicado (a última op infPavimento que tem o dado); sem densidade informada a linha em t fica PENDENTE */
    var densidade = null, tipoRev = "";
    arr(res.pavimentos).forEach(function (p) { if (p.densidadeCBUQ > 0) densidade = p.densidadeCBUQ; if (p.revestimentoTipo === "tsd") tipoRev = "tratamento superficial betuminoso"; });
    /* B1: a densidade é DO PAVIMENTO e vale só para os corredores dele (alvo.corredores; a interseção segue o corredor A); o CBUQ de via sem pavimento aplicado fica SEM densidade (pendente), nunca com a de outra via */
    var densDoCorredor = {};
    arr(res.pavimentos).forEach(function (p) { arr(p.alvo && p.alvo.corredores).forEach(function (id) { densDoCorredor[String(id)] = p.densidadeCBUQ > 0 ? p.densidadeCBUQ : 0; }); });
    var BET = O.BETUMINOSO, cb = { t: 0, volComDens: 0, volSemDens: 0, material: null, densidades: {} };
    function acumulaRev(rv, dd) { if (!rv || !BET.test(String(rv.material))) return; var v = num(rv.volume, 0); cb.material = cb.material || rv.material; if (dd > 0) { cb.t += v * dd; cb.volComDens += v; cb.densidades[dd] = (cb.densidades[dd] || 0) + v; } else cb.volSemDens += v; }
    arr(res.corredores).forEach(function (c) { if (c.ok && c.R && c.R.totais) acumulaRev(c.R.totais.camadas && c.R.totais.camadas.rev, densDoCorredor[String(c.id)] || 0); });
    arr(res.intersecoes).forEach(function (r) { if (r.ok && r.M && r.M.quant) acumulaRev(r.M.quant.camadas && r.M.quant.camadas.rev, densDoCorredor[String(r.op && r.op.corredorA)] || 0); });
    /* sobrelargura pendente (M4): camadas que o pavimento diz que a pessoa não informou */
    var sobrePend = {}; arr(res.pavimentos).forEach(function (p) { arr(p.sobrelarguraPendente).forEach(function (id) { sobrePend[String(id)] = 1; }); });
    var ls = O.linhas({ totais: t, volCorte: corte, volAterro: aterro }, { bocasLobo: bocas, pvs: pvs, pisoTatilM2: pisoTatil, densidadeCBUQ: densidade, cbuq: cb, sobrelarguraPendente: Object.keys(sobrePend), tipoRevestimento: tipoRev, pavimentado: arr(res.pavimentos).length > 0 });
    return base ? O.comCandidatos(ls, base) : ls;
  }

  /* ------------------------------------------------------------------ CACHE */
  var _cache = { sig: null, res: null };
  function terrenoSig(st) {
    var tr = st && st.terreno, s = ""; if (!tr) return "";
    arr(tr.topos).forEach(function (t) { s += "|" + t.id + ":" + arr(t.pontos).length + ":" + (t.volume == null ? "" : t.volume) + ":" + (t.areaSuperficie == null ? "" : t.areaSuperficie); });
    return s;
  }
  function assinatura(ops, st) {
    var s = ""; arr(ops).forEach(function (o) { if (ehInf(o)) s += JSON.stringify(o) + "\n"; });
    return s ? s + terrenoSig(st) : "";
  }
  function obter(ops, st) {
    var sig = assinatura(ops, st); if (!sig) return null;
    if (_cache.sig === sig && _cache.res) return _cache.res;
    var r = resolver(ops, st); _cache = { sig: sig, res: r }; return r;
  }
  function limparCache() { _cache = { sig: null, res: null }; }
  /* o orçamento do modelo: o estado do replay leva `infVias.ops` */
  function linhasOrcDe(estado, base) {
    var ops = estado && estado.infVias && estado.infVias.ops; if (!ops || !ops.length) return [];
    var res = obter(ops, estado); if (!res || !res.corredores.length) return [];
    return linhasOrc(res, base);
  }

  /* ------------------------------------------------------------------ REPLAY */
  var Ext = {
    nome: "infViaOps",
    valida: valida,
    aplicar: function (o, ctx) {
      if (!ehInf(o) || o.id == null) return false;
      if (ctx) { (ctx.__infOps = ctx.__infOps || []).push(o); }
      return ehVia(o) && valida(o) === true;   /* a op de via bem formada é reconhecida; as de eixo seguem para o js/infops.js */
    },
    fim: function (ctx, saida) {
      if (!ctx || !saida || !ctx.__infOps || !ctx.__infOps.length) return;
      try { Object.defineProperty(saida, "infVias", { value: { ops: ctx.__infOps }, enumerable: false, configurable: true, writable: true }); } catch (e) {}
    }
  };
  function registrar() {
    var BE = global.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (e) { return null; } })() : null);
    if (!BE || !BE.estender) return false;
    BE.estender(Ext);
    /* o js/infops.js aceita qualquer op inf* sem olhar dentro: tem de vir DEPOIS deste, senão a op de via malformada passaria */
    var IO = global.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (e) { return null; } })() : null);
    if (IO && IO.registrar) IO.registrar();
    return true;
  }
  registrar();

  var InfViaOps = { VERSAO: 1, OPS: OPS, FAMILIAS: FAMILIAS, opCorredor: opCorredor, opIntersecao: opIntersecao, opFamiliaVia: opFamiliaVia, opApagar: opApagar, valida: valida, dasOps: dasOps, ultimas: ultimas,
    resolver: resolver, obter: obter, limparCache: limparCache, resumir: resumir, linhasOrc: linhasOrc, linhasOrcDe: linhasOrcDe, colocar: colocar, estacaoPerto: estacaoPerto, registrar: registrar, ehVia: ehVia };
  global.InfViaOps = InfViaOps;
  if (typeof module !== "undefined" && module.exports) module.exports = InfViaOps;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
