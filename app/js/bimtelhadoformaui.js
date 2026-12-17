/* =====================================================================
 * bimtelhadoformaui.js — PROPRIEDADES DO TELHADO: a FORMA (arco, cúpula, shed, lanternim…), a COR DA TELHA e a
 * ESTRUTURA que segue a curva. Fiação fina sobre o motor js/bimtelhadoforma.js (ES5, DOM só pelo BimShell).
 *
 * Pedido do Rogério (17/12/2026): "tudo tem que ser paramétrico, esse vai ser o nosso diferencial".
 *   · Cada parâmetro da forma é um campo: mudou, a op `telhado` recebe a forma nova e o replay refaz a telha, a
 *     estrutura e as medidas (um Ctrl+Z desfaz). Os campos saem da lista TIPOS do motor — tipo novo aparece sozinho.
 *   · A cor vale para QUALQUER telhado (de águas planas também): paleta da telha (RAL do fabricante, tons de
 *     referência) ou cor livre. "Padrão do produto" apaga a cor (null).
 *   · Prefixo dos campos: "tfo:" (o js/gestao.js encaminha para cá).
 * ===================================================================== */
(function (global) {
  "use strict";
  function TF() { return global.BimTelhadoForma || null; }
  function TM() { return global.BimTelhado || null; }
  function B() { return global.BIM || null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n2(v, c) { c = c == null ? 2 : c; var x = Number(v); return isFinite(x) ? x.toFixed(c).replace(".", ",") : "—"; }
  function tidDe(uid) { var m = /^edit:(.+)$/.exec(String(uid || "")); return m ? m[1] : null; }
  function estado() { var b = B(), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function telhado(tid) { var s = estado(); return s ? arr(s.telhados).filter(function (t) { return t && String(t.id) === String(tid); })[0] || null : null; }
  function ro(id, rot, v) { return { id: id, rotulo: rot, leitura: true, valor: v == null || v === "" ? "—" : v }; }
  function aplicar(o) {
    var b = B(); if (!b || !b.b2Op) return false;
    var ok = false; try { ok = !!b.b2Op(o); } catch (e) { ok = false; }
    if (!ok) try { if (global.BimShell && global.BimShell.status) global.BimShell.status("Não deu para aplicar: valor fora do permitido para este telhado."); } catch (e2) {}
    return ok;
  }
  /* perfis do catálogo para a estrutura (formados a frio e tubos — o que se usa em cobertura curva) */
  function opcoesPerfil(prefixos, atual) {
    var P = global.PerfisAco, l = [];
    if (P && P.buscar) prefixos.forEach(function (pf) { arr(P.buscar(pf)).slice(0, 60).forEach(function (n) { if (l.indexOf(n) < 0) l.push(n); }); });
    if (atual && l.indexOf(atual) < 0) l.unshift(atual);
    return l.map(function (n) { return { id: n, rotulo: n }; });
  }

  var BimTelhadoFormaUI = {
    /* as seções do telhado selecionado (vazio se não for telhado) */
    secoes: function (info) {
      var T = TF(), tid = tidDe(info && info.uid), t = tid ? telhado(tid) : null;
      if (!T || !t) return [];
      var secs = [], tel = TM() && TM().telha ? TM().telha(t.tipoId) : null;
      /* ------------------------------------------------ COR DA TELHA (todo telhado) */
      var pal = T.paleta(tel), cor = T.corValida(t.cor) ? t.cor : null, corId = "padrao";
      if (cor) { var achou = pal.filter(function (c) { return String(c.hex).toUpperCase() === String(cor.hex).toUpperCase(); })[0]; corId = achou ? achou.id : "livre"; }
      var opc = [{ id: "padrao", rotulo: "Padrão do produto" }].concat(pal.map(function (c) { return { id: c.id, rotulo: c.nome + (c.ral && String(c.nome).indexOf(c.ral) < 0 ? " — " + c.ral : "") + (c.codigo ? " (" + c.codigo + ")" : ""),
                                                                    grupo: /^fab-/.test(c.id) ? "Cores de fábrica — " + (tel && tel.fabricante || "fabricante") : "Paleta de referência" }; })).concat([{ id: "livre", rotulo: "Cor livre (escolha ao lado)" }]);
      var pc = [
        { id: "tfo:corPaleta", rotulo: "Cor da telha", tipo: "lista", valor: corId, opcoes: opc },
        { id: "tfo:corLivre", rotulo: "Cor (seletor)", tipo: "cor", valor: cor ? cor.hex : "#B9BEC2" }
      ];
      if (cor) {
        var sel = pal.filter(function (c) { return c.id === corId; })[0];
        pc.push(ro("tfo:corInfo", "Cor aplicada", (cor.nome || "cor livre") + " · " + cor.hex + (cor.ral ? " · " + cor.ral : "") + (sel && sel.aproximado ? " (o catálogo só dá o NOME da cor: tom aproximado — confira a amostra do fabricante)" : sel && sel.hexDeRal ? " (tom do RAL — confira no mostruário do fabricante)" : (sel && sel.obs ? " (" + sel.obs + ")" : ""))));
      }
      secs.push({ nome: "Cor da telha", params: pc });
      /* ------------------------------------------------ A TELHA DO CATÁLOGO (o que o fabricante garante) */
      if (tel && tel.fabricante) {
        var ct = [ro("tfo:tprod", "Telha", (tel.produto || "") + " — " + tel.fabricante)];
        if (arr(tel.espessurasMm).length) ct.push(ro("tfo:tesp", "Espessuras de fábrica", tel.espessurasMm.map(function (e) { return n2(e, 2); }).join(" · ") + " mm (o tipo usa " + n2(tel.espessuraMm, 2) + ")"));
        if (tel.curvavel) ct.push(ro("tfo:traio", "Raio mínimo de curvatura", fin(tel.raioMinM) ? n2(tel.raioMinM, 2) + " m" + (tel.raioMinPorEspM ? " (" + Object.keys(tel.raioMinPorEspM).map(function (k) { return n2(Number(k), 2) + " mm: " + n2(tel.raioMinPorEspM[k], 2) + " m"; }).join(" · ") + ")" : "") : "não verificado — confira com o fabricante"));
        ct.push(ro("tfo:tvao", tel.autoportante ? "Vão máximo em arco (autoportante)" : "Vão máximo entre apoios", fin(tel.vaoMaxEntreApoios) ? n2(tel.vaoMaxEntreApoios, 2) + " m" : "não verificado"));
        if (fin(tel.pesoKgM2)) ct.push(ro("tfo:tpeso", "Peso", n2(tel.pesoKgM2, 2) + " kg/m²"));
        if (fin(tel.inclinacaoMinPct)) ct.push(ro("tfo:tinc", "Inclinação mínima", n2(tel.inclinacaoMinPct, 1) + " %"));
        if (arr(tel.coresTexto).length) ct.push(ro("tfo:tcod", "Outras cores do catálogo", tel.coresTexto.join(", ") + " — sem RAL no catálogo: use a cor livre conferindo a amostra"));
        if (tel.fonte) ct.push(ro("tfo:tfonte", "Fonte", tel.fonte));
        secs.push({ nome: "Telha do catálogo", params: ct });
      }
      /* ------------------------------------------------ FORMA */
      if (!t.forma) {
        secs.push({ nome: "Forma do telhado", params: [ro("tfo:fx", "Forma", "Águas planas (por perímetro ou extrusão)"),
          ro("tfo:fdica", "Telhado curvo, cúpula, shed…", "Ferramenta Telhado › Forma do telhado: escolha a forma e desenhe o retângulo")] });
        return secs;
      }
      var nf = T.normalizar(t.forma), Tp = T.tipo(t.forma.tipo), ps = [];
      ps.push({ id: "tfo:tipo", rotulo: "Forma", tipo: "lista", valor: t.forma.tipo, opcoes: T.TIPOS.filter(function (x) { return x.grupo === Tp.grupo; }).map(function (x) { return { id: x.id, rotulo: x.rotulo }; }) });
      ps.push(ro("tfo:desc", "Sobre", Tp.descricao));
      if (Tp.grupo === "perfil") ps.push({ id: "tfo:comprimento", rotulo: "Comprimento", unidade: "m", tipo: "numero", passo: "0.1", valor: Math.round((Number(t.fim) - Number(t.inicio)) * 1000) / 1000 });
      Tp.params.forEach(function (p) {
        ps.push({ id: "tfo:p_" + p.k, rotulo: p.rotulo + (p.un ? " (" + p.un + ")" : ""), tipo: "numero", passo: String(p.passo || 0.05), valor: nf.forma[p.k] == null ? "" : nf.forma[p.k], title: p.dica || (p.min + " a " + p.max) });
      });
      ps.push({ id: "tfo:ang", rotulo: "Rotação", unidade: "°", tipo: "numero", passo: "1", valor: Math.round(Number(t.ang || 0) * 100) / 100 });
      secs.push({ nome: "Forma do telhado — " + Tp.rotulo, params: ps });
      /* ------------------------------------------------ MEDIDAS + ESTRUTURA */
      var rs = T.resumo(t), md = [
        ro("tfo:area", "Área de telha (desenvolvida)", n2(t.area, 2) + " m²"),
        ro("tfo:proj", "Área em projeção", n2(t.areaProjecao, 2) + " m²"),
        ro("tfo:topo", "Cota do topo", n2(t.cotaCumeeira, 3) + " m")
      ];
      if (t.cumeeira > 0) md.push(ro("tfo:cum", "Cumeeira", n2(t.cumeeira, 2) + " m"));
      if (rs && rs.curvatura) md.push(ro("tfo:raio", "Menor raio da curva", n2(rs.curvatura.raioM, 2) + " m (" + rs.curvatura.onde + ")"));
      if (t.calhaCentral > 0) md.push(ro("tfo:calha", "Calha (vale/centro)", n2(t.calhaCentral, 2) + " m"));
      secs.push({ nome: "Medidas", params: md });
      var est = T.estrutura(t), pf = est.perfis || {}, pe = [
        { id: "tfo:estrutura", rotulo: "Desenhar a estrutura", tipo: "lista", valor: t.forma.estrutura === 0 ? "0" : "1", opcoes: [{ id: "1", rotulo: "Sim — treliça seguindo a forma + terças" }, { id: "0", rotulo: "Não — só a telha" }] },
        { id: "tfo:perfilTerca", rotulo: "Terça", tipo: "lista", valor: pf.terca || T.PERFIS_PADRAO.terca, opcoes: opcoesPerfil(["Ue 1", "Ue 2", "Z "], pf.terca) },
        { id: "tfo:perfilBanzo", rotulo: "Banzos da treliça", tipo: "lista", valor: pf.banzo || T.PERFIS_PADRAO.banzo, opcoes: opcoesPerfil(["Ue 1", "U 1", "TQ ", "2L "], pf.banzo) },
        { id: "tfo:perfilDiagonal", rotulo: "Diagonais e montantes", tipo: "lista", valor: pf.diagonal || T.PERFIS_PADRAO.diagonal, opcoes: opcoesPerfil(["TQ 4", "TQ 5", "TR ", "2L ", "L "], pf.diagonal) }
      ];
      if (est.ok) {
        pe.push(ro("tfo:kg", "Aço da estrutura", n2(est.kg, 0) + " kg" + (rs && fin(rs.kgPorM2) ? " · " + n2(rs.kgPorM2, 1) + " kg/m² de telha" : "")));
        Object.keys(est.porGrupo).forEach(function (g) { var o = est.porGrupo[g]; pe.push(ro("tfo:g_" + g, { terca: "Terças", banzoSup: "Banzo superior", banzoInf: "Banzo inferior", montante: "Montantes", diagonal: "Diagonais", apoio: "Vigas de apoio do arco", tirante: "Tirantes" }[g] || g, o.n + " peças · " + n2(o.m, 1) + " m · " + (fin(o.kgm) ? n2(o.kg, 0) + " kg (" + o.perfil + ")" : o.perfil + " — sem peso no catálogo"))); });
        pe.push(ro("tfo:vt", "Espaçamento das terças", "até " + n2(est.vaoTerca, 2) + " m no arco — " + est.vaoFonte));
      }
      arr(rs ? rs.avisos : est.avisos).forEach(function (a, i) { pe.push(ro("tfo:av" + i, "Aviso", a)); });
      secs.push({ nome: "Estrutura (pré-lançamento)", params: pe });
      return secs;
    },

    mudar: function (uid, pid, valor) {
      var T = TF(), tid = tidDe(uid), t = tid ? telhado(tid) : null, k = String(pid).replace(/^tfo:/, "");
      if (!T || !t) return false;
      if (k === "corPaleta") {
        if (valor === "padrao") return aplicar({ op: "telhado", id: tid, cor: null });
        if (valor === "livre") return true;   /* o seletor ao lado grava */
        var tel = TM() && TM().telha ? TM().telha(t.tipoId) : null, c = T.paleta(tel).filter(function (x) { return x.id === valor; })[0];
        if (!c || !c.hex) return false;
        var o = { hex: c.hex, nome: String(c.nome).slice(0, 80), id: c.id };   /* ⚠ a op recusa nome > 80 (a cor some calada) */ if (c.ral) o.ral = c.ral; if (c.codigo) o.codigo = c.codigo; if (fin(c.transparencia)) o.transparencia = c.transparencia;
        return aplicar({ op: "telhado", id: tid, cor: o });
      }
      if (k === "corLivre") { if (!/^#[0-9a-fA-F]{6}$/.test(String(valor))) return false; return aplicar({ op: "telhado", id: tid, cor: { hex: String(valor).toUpperCase(), nome: "Cor livre" } }); }
      if (!t.forma) return false;
      var f = {}; for (var q in t.forma) if (Object.prototype.hasOwnProperty.call(t.forma, q)) f[q] = t.forma[q];
      if (k === "comprimento") { var L = Number(valor); if (!(L > 0.3)) return false; return aplicar({ op: "telhado", id: tid, fim: Math.round((Number(t.inicio || 0) + L) * 1e6) / 1e6 }); }
      if (k === "ang") { var a = Number(valor); if (!fin(a)) return false; return aplicar({ op: "telhado", id: tid, ang: a }); }
      if (k === "tipo") {
        var Tn = T.tipo(valor); if (!Tn) return false;
        var nf2 = { tipo: Tn.id }; Tn.params.forEach(function (p) { if (f[p.k] != null) nf2[p.k] = f[p.k]; });   /* o que é comum (vão, beiral, treliça) passa para a forma nova */
        ["perfilTerca", "perfilBanzo", "perfilDiagonal", "estrutura"].forEach(function (x) { if (f[x] != null) nf2[x] = f[x]; });
        f = nf2;
      } else if (k === "estrutura") f.estrutura = valor === "0" ? 0 : 1;
      else if (/^perfil(Terca|Banzo|Diagonal)$/.test(k)) f[k] = String(valor);
      else if (/^p_/.test(k)) { var pk = k.slice(2); f[pk] = valor === "" || valor == null || !isFinite(Number(valor)) ? null : Number(valor); }
      else return false;
      var po = T.paraOp(f); if (!po) return false;
      var BT = TM(), perfil = null;
      try { var o2 = BT.op("tmp", { modo: "extrusao", origem: t.origem, ang: t.ang, inicio: t.inicio, fim: t.fim, forma: po }); perfil = o2 ? o2.perfil : null; } catch (e) { perfil = null; }
      var op = { op: "telhado", id: tid, forma: po }; if (perfil) op.perfil = perfil;
      return aplicar(op);
    }
  };
  global.BimTelhadoFormaUI = BimTelhadoFormaUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimTelhadoFormaUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
