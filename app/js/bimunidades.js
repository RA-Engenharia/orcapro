/* =====================================================================
 * bimunidades.js — UNIDADES DO PROJETO (Gerenciar): comprimento em m, cm ou
 * mm e área em m², cm² ou mm², com casas decimais. Vale nas Propriedades e
 * nas cotas novas.
 *
 * ⚠ É SÓ EXIBIÇÃO E DIGITAÇÃO. O que é gravado, calculado e orçado continua
 * em metro e metro quadrado: o campo mostra "250" em cm e a operação gravada
 * é 2,5. Quem digita volta a metro AQUI (ler), nunca no motor. No padrão
 * (m e m² com 2 casas) este módulo não toca em nada.
 *
 * A escolha é uma operação do projeto ({op:"unidades"}): viaja com ele, volta
 * ao reabrir e um Ctrl+Z desfaz.
 *
 * Teste: node tools/test-bimunidades.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var SUB = "unidades", CMD = "unidades-projeto";
  var BASE = { comprimento: "m", area: "m²" };
  var FATOR = { comprimento: { m: 1, cm: 100, mm: 1000 }, area: { "m²": 1, "cm²": 10000, "mm²": 1000000 } };
  /* casas que cada unidade aceita: a cota em cm mostra no máximo 1 e em mm nenhuma */
  var CASAS = { m: 3, cm: 1, mm: 0, "m²": 3, "cm²": 1, "mm²": 0 };
  var COMPRIDAS = { linear: 1, alinhada: 1, radial: 1, diametro: 1, arco: 1 };

  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function padrao() { return { comprimento: { un: "m", casas: 2 }, area: { un: "m²", casas: 2 } }; }
  function normUm(v, dado) {
    var p = padrao()[dado];
    if (!v || !FATOR[dado][v.un]) return p;
    var c = Math.round(num(v.casas, p.casas));
    return { un: v.un, casas: Math.max(0, Math.min(CASAS[v.un], c)) };
  }
  function normalizar(v) { return { comprimento: normUm(v && v.comprimento, "comprimento"), area: normUm(v && v.area, "area") }; }
  /* ao trocar de unidade as casas voltam ao usual dela */
  function comUnidade(cfg, dado, un) { var r = normalizar(cfg); if (FATOR[dado][un]) r[dado] = { un: un, casas: un === BASE[dado] ? 2 : 0 }; return r; }

  var atual = padrao();
  function usar(estado) { atual = normalizar(estado && estado.unidades); return atual; }

  /* a definição de parâmetro é de comprimento ou área NESTA escolha? (no padrão: não) */
  function dadoDe(def) {
    var d = def && def.dado; if (d !== "comprimento" && d !== "area") return null;
    if (def.un && def.un !== BASE[d]) return null;
    var c = atual[d]; if (c.un === BASE[d] && c.casas === 2) return null;
    return d;
  }
  function br(v, casas, milhar) {
    var s = (Math.round(v * Math.pow(10, casas)) / Math.pow(10, casas)).toFixed(casas), neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    var p = s.split("."), i = milhar ? p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") : p[0];
    if (neg && !/[1-9]/.test(p[0] + (p[1] || ""))) neg = false;
    return (neg ? "-" : "") + i + (p[1] ? "," + p[1] : "");
  }
  /* em metro o milímetro continua visível quando conta (espelho de 0,175 m), como sempre foi */
  function casasDe(d, v) {
    var c = atual[d];
    if (c.un === "m" && c.casas === 2 && Math.abs(v * 100 - Math.round(v * 100)) > 1e-6) return 3;
    return c.casas;
  }
  function valido(v) { return v !== null && v !== "" && isFinite(Number(v)); }
  function formatar(v, def) {
    var d = dadoDe(def); if (!d || !valido(v)) return null;
    return br(Number(v) * FATOR[d][atual[d].un], casasDe(d, Number(v)), true) + " " + atual[d].un;
  }
  /* o número dentro do campo. ⚠ sem separador de milhar: na leitura um ponto sozinho é decimal, e "2.500" mm voltaria 2,5 mm.
     ⚠ nunca arredonda o que já está gravado só de mostrar: o campo só grava se o texto mudar */
  function campo(v, def) {
    var d = dadoDe(def); if (!d || !valido(v)) return null;
    return br(Number(v) * FATOR[d][atual[d].un], casasDe(d, Number(v)), false);
  }
  function un(def) { var d = dadoDe(def); return d ? atual[d].un : null; }
  /* o que foi digitado → metro (ou m²). null = não é comigo (segue a leitura de sempre) */
  function ler(bruto, def) {
    var d = dadoDe(def); if (!d) return null;
    var s = String(bruto == null ? "" : bruto).trim().replace(/\s+/g, " ");
    if (!s) return { ok: false, erro: "Digite um valor." };
    var m = /^(-?[\d.,]+)\s*(mm²|cm²|m²|mm2|cm2|m2|mm|cm|m)?$/i.exec(s);
    if (!m) return { ok: false, erro: "Número inválido: \"" + s + "\"." };
    var n = m[1];
    if (n.indexOf(",") >= 0) n = n.replace(/\./g, "").replace(",", ".");
    else if ((n.match(/\./g) || []).length > 1) n = n.replace(/\./g, "");
    var v = parseFloat(n);
    if (!isFinite(v)) return { ok: false, erro: "Número inválido: \"" + s + "\"." };
    var u = (m[2] || "").toLowerCase().replace("2", "²") || atual[d].un;
    if (!FATOR[d][u]) return { ok: false, erro: "Unidade \"" + m[2] + "\" não serve aqui (o parâmetro é de " + (d === "area" ? "área" : "comprimento") + ")." };
    return { ok: true, valor: Math.round(v / FATOR[d][u] * 1e6) / 1e6 };
  }
  /* as linhas da paleta: a unidade ao lado do campo e o texto do que é só leitura */
  function linhas(secoes) {
    (secoes || []).forEach(function (s) {
      (s.linhas || []).forEach(function (l) {
        var d = dadoDe(l.def); if (!d) return;
        l.unOrc = l.un; l.un = atual[d].un;
        if (!l.varios) { var t = formatar(l.valor, l.def); if (t != null) l.texto = t; }
      });
    });
    return secoes;
  }
  /* cota NOVA nasce na unidade do projeto, a menos que a pessoa tenha escolhido um tipo (ou padrão) de outra unidade */
  function carimbarCota(o, estado) {
    if (!o) return o;
    if (o.op === "lote") { (o.ops || []).forEach(function (x) { carimbarCota(x, estado); }); return o; }
    var eh = (o.op === "anot2d" && o.tipo === "cota" && COMPRIDAS[o.cota]) || (o.op === "cota3d" && (o.k === "linear" || o.k === "alinhada"));
    if (!eh || o.unidade != null || o.casas != null || o.padrao != null || /-(cm|mm)$/.test(String(o.tipoCota || ""))) return o;
    var c = normalizar(estado && estado.unidades).comprimento;
    if (c.un === "m" && c.casas === 2) return o;
    o.unidade = c.un; o.casas = c.casas;
    return o;
  }

  /* ---------- a operação do projeto ---------- */
  function validaOp(o) {
    if (!o || o.op !== "unidades") return undefined;
    var v = o.valor;
    return !!(o.id != null && v && JSON.stringify(normalizar(v)) === JSON.stringify(v));
  }
  function aplicarOp(o, ctx) { if (!o || o.op !== "unidades" || !validaOp(o)) return false; ctx.ext.unidades = normalizar(o.valor); return true; }
  function fimOp(ctx, saida) { if (ctx.ext && ctx.ext.unidades) saida.unidades = ctx.ext.unidades; }
  function registrarOp(BE) { if (!BE || typeof BE.estender !== "function") return false; return BE.estender({ nome: "unidades", aplicar: aplicarOp, valida: validaOp, fim: fimOp }); }

  /* ---------- a tela: a ferramenta mostra os campos na barra de opções ---------- */
  var seq = 0;
  function estadoAtual() { try { return global.BIM.editarEstado().estado; } catch (e) { return null; } }
  function cfgAtual() { return normalizar((estadoAtual() || {}).unidades); }
  function dica() { return "Unidades do projeto: escolha comprimento, área e casas na barra de opções. Vale nas Propriedades e nas cotas novas; o que é gravado e orçado não muda. Esc fecha."; }
  function opcoesUn(dado) {
    var R = dado === "area" ? [["m²", "m²"], ["cm²", "cm²"], ["mm²", "mm²"]] : [["m", "metro (m)"], ["cm", "centímetro (cm)"], ["mm", "milímetro (mm)"]];
    return R.map(function (o) { return { id: o[0], rotulo: o[1] }; });
  }
  function opcoesCasas(u) { var L = [], i; for (i = 0; i <= CASAS[u]; i++) L.push({ id: String(i), rotulo: String(i) }); return L; }
  function campos(campoNum, campoSel) {
    var c = cfgAtual();
    return campoSel("ex:comp", "Comprimento", opcoesUn("comprimento"), c.comprimento.un, "Unidade de comprimento nas Propriedades e nas cotas novas") +
      campoSel("ex:compCasas", "Casas", opcoesCasas(c.comprimento.un), c.comprimento.casas, "Casas decimais do comprimento") +
      campoSel("ex:area", "Área", opcoesUn("area"), c.area.un, "Unidade de área nas Propriedades") +
      campoSel("ex:areaCasas", "Casas", opcoesCasas(c.area.un), c.area.casas, "Casas decimais da área");
  }
  function gravar(cfg) {
    var F = global.BimSubFerr; if (!F) return false;
    var id = "un" + Date.now().toString(36) + (++seq);
    if (!F.gravar(id, [{ op: "unidades", id: id, valor: cfg }])) return false;
    usar({ unidades: cfg });
    try { if (global.BimShell && global.BimShell.repintarVista) global.BimShell.repintarVista(); } catch (e) {}
    F.status("Unidades do projeto: comprimento em " + cfg.comprimento.un + " (" + cfg.comprimento.casas + " casas), área em " + cfg.area.un + " (" + cfg.area.casas + " casas). Ctrl+Z desfaz.");
    return true;
  }
  function mudar(k, valor) {
    var c = cfgAtual(), n;
    if (k === "comp") n = comUnidade(c, "comprimento", valor);
    else if (k === "area") n = comUnidade(c, "area", valor);
    else if (k === "compCasas") n = normalizar({ comprimento: { un: c.comprimento.un, casas: valor }, area: c.area });
    else if (k === "areaCasas") n = normalizar({ comprimento: c.comprimento, area: { un: c.area.un, casas: valor } });
    else return false;
    return JSON.stringify(n) === JSON.stringify(c) ? false : gravar(n);
  }
  function registrar(reg) {
    var R = global.BimRibbon, F = global.BimSubFerr;
    if (!R || !reg || !F) return false;
    F.registrar(SUB, { comando: CMD, rotulo: "Unidades", dica: dica, campos: campos, mudar: mudar });
    R.acrescentar("gerenciar", "Gerenciar", "Configurações", [
      { id: "unidades-projeto", rotulo: "Unidades\ndo projeto", icone: "regua", grande: true, tipo: "alterna", dica: "Comprimento em m, cm ou mm e área, com casas decimais. Só muda o que se mostra e se digita." }
    ]);
    if (R._EXCLUSIVOS && R._EXCLUSIVOS.indexOf(CMD) < 0) R._EXCLUSIVOS.push(CMD);
    reg[CMD] = function () { if (F.armar(SUB)) F.status(dica()); return true; };
    return true;
  }

  var BimUnidades = { padrao: padrao, normalizar: normalizar, comUnidade: comUnidade, usar: usar, formatar: formatar, campo: campo, un: un, ler: ler, linhas: linhas,
    carimbarCota: carimbarCota, validaOp: validaOp, registrarOp: registrarOp, registrar: registrar, mudar: mudar };
  global.BimUnidades = BimUnidades;
  if (typeof module !== "undefined" && module.exports) module.exports = BimUnidades;
  var BEu = global.BimEdit || null; if (!BEu && typeof require === "function") { try { BEu = require("./bimedit.js"); } catch (eB) {} }
  if (BEu) registrarOp(BEu);
})(typeof window !== "undefined" ? window : globalThis);
