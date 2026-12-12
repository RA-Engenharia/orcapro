/* =====================================================================
 * infilum.js — ILUMINAÇÃO VIÁRIA: A OP E O RESULTADO (INF-11, NativBIM Infra). Motor PURO (ES5, Node-testável), sem tela.
 * A tela (janela, 3D, planta, prancha) é do js/infilumui.js; o leitor IES/LDT é do js/infilumies.js; postes, fotometria e rede são do js/infilumcalc.js.
 * AS OPS (prefixo inf + id; a última op de cada id vale; "…Apagar" remove — o mesmo contrato do js/infbueiro.js):
 *   infIluminacao       { id, nome?, eixoId, s0?, s1?, disposicao "unilateral"|"bilateral"|"alternada", lado "E"|"D", espacamento, recuo, altura, braco, inclinacao?, primeiro?, maxDesloc?,
 *                         larguraPistaE?, larguraPistaD?, larguraCalcE?, larguraCalcD?, evitar?:[x,z,raio,...] (achatado), passoGrade?, fm? (fator de manutenção), lmReal?,
 *                         fot?:{ formato, nome, tipo, angV[], angH[], cd[] (achatado), lm, pot, mult, simetria, absoluta },
 *                         requisito?:{ classe, EmedMin, U0Min, fonte }, reqCalcada?:{…}, rede?:{ V, fases "1"|"3", fp, secao, rho, potencia, maxPostes, quedaMax, tipo "subterranea"|"aerea" } }
 *   infIluminacaoApagar { id, alvo }
 * O resultado (postes, grade, rede) NÃO é guardado: sai da op + do eixo (op infEixo da mesma lista) em `resolver`. NADA do que é dado da concessionária ou da norma é preenchido por padrão.
 * ⚠ Este arquivo se registra no replay do BimEdit e põe o js/infops.js de novo no fim da fila (o infops aceita qualquer op inf*): a op malformada é descartada no sanear.
 * O replay guarda as ops em `saida.infIlum.ops` (não enumerável, fora do JSON), como o das vias — o orçamento do modelo lê dali.
 * Teste: node tools/test-infilum.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function CA() { return dep("InfIlumCalc", "./infilumcalc.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  var LIMITE = 256 * 1024;
  var OPS = ["infIluminacao", "infIluminacaoApagar"];
  function ehIlum(o) { return !!o && typeof o.op === "string" && OPS.indexOf(o.op) >= 0; }
  var FAIXA = { espacamento: [1, 200], recuo: [-5, 20], altura: [2, 40], braco: [0, 8], inclinacao: [-15, 45], primeiro: [0, 200], maxDesloc: [0, 50], larguraPistaE: [0, 30], larguraPistaD: [0, 30], larguraCalcE: [0, 15], larguraCalcD: [0, 15], passoGrade: [0.1, 5], fm: [0.01, 1], lmReal: [1, 1e6] };
  var ROTULO = { espacamento: "Espaçamento entre postes (m)", recuo: "Recuo da borda da pista ao poste (m)", altura: "Altura de montagem (m)", braco: "Projeção do braço (m)", inclinacao: "Inclinação da luminária (°)", primeiro: "1º poste a partir do início (m)", maxDesloc: "Deslocamento máximo para fugir de acesso/árvore (m)",
    larguraPistaE: "Pista à esquerda (m)", larguraPistaD: "Pista à direita (m)", larguraCalcE: "Calçada à esquerda (m)", larguraCalcD: "Calçada à direita (m)", passoGrade: "Passo da grade (m)", fm: "Fator de manutenção (0 a 1)", lmReal: "Fluxo real da luminária (lm)" };

  function fotOk(f) {
    if (!f || typeof f !== "object") return false;
    if (!Array.isArray(f.angV) || !Array.isArray(f.angH) || !Array.isArray(f.cd)) return false;
    if (f.angV.length < 2 || f.angH.length < 1 || f.cd.length !== f.angV.length * f.angH.length || f.cd.length > 40000) return false;
    return f.cd.every(function (v) { return fin(v) && v >= 0; }) && f.angV.every(fin) && f.angH.every(fin);
  }
  function opIlum(def) {
    def = def || {}; if (def.id == null || def.eixoId == null || def.eixoId === "") return null;
    var o = { op: "infIluminacao", id: String(def.id), eixoId: String(def.eixoId), disposicao: def.disposicao === "bilateral" || def.disposicao === "alternada" ? def.disposicao : "unilateral", lado: def.lado === "D" ? "D" : "E" };
    if (txt(def.nome)) o.nome = txt(def.nome).slice(0, 80);
    Object.keys(FAIXA).forEach(function (k) { var v = num(def[k], NaN); if (fin(v)) o[k] = r4(Math.min(FAIXA[k][1], Math.max(FAIXA[k][0], v))); });
    ["s0", "s1"].forEach(function (k) { var v = num(def[k], NaN); if (fin(v)) o[k] = r4(v); });
    var ev = arr(def.evitar), flat = [], i;
    if (ev.length && Array.isArray(ev[0])) ev.forEach(function (p) { flat.push(r4(num(p[0], 0)), r4(num(p[1], 0)), r4(num(p[2], 1))); }); else ev.forEach(function (v) { flat.push(r4(num(v, 0))); });
    if (flat.length && flat.length % 3 === 0 && flat.length <= 3000 && flat.every(fin)) o.evitar = flat;
    if (def.fot && fotOk(def.fot)) {
      var f = def.fot; o.fot = { formato: txt(f.formato).slice(0, 8), nome: txt(f.nome).slice(0, 120), tipo: "C", angV: f.angV.slice(), angH: f.angH.slice(), cd: f.cd.map(function (v) { return r4(v); }), lm: fin(num(f.lm, NaN)) ? num(f.lm, 0) : null, pot: fin(num(f.pot, NaN)) ? num(f.pot, 0) : null, mult: fin(num(f.mult, NaN)) ? num(f.mult, 1) : 1, simetria: txt(f.simetria).slice(0, 20), absoluta: !!f.absoluta };
    }
    ["requisito", "reqCalcada"].forEach(function (k) {
      var q = def[k]; if (q && typeof q === "object") { var r = { classe: txt(q.classe).slice(0, 40), fonte: txt(q.fonte).slice(0, 200) }; ["EmedMin", "U0Min"].forEach(function (c) { var v = num(q[c], NaN); if (fin(v)) r[c] = v; }); o[k] = r; }
    });
    if (def.rede && typeof def.rede === "object") {
      var d = def.rede, r2 = { fases: d.fases === "3" || d.fases === 3 ? "3" : "1", tipo: d.tipo === "aerea" ? "aerea" : "subterranea" };
      ["V", "fp", "secao", "rho", "potencia", "maxPostes", "quedaMax"].forEach(function (c) { var v = num(d[c], NaN); if (fin(v)) r2[c] = v; });
      o.rede = r2;
    }
    return o;
  }
  function opApagar(id) { return { op: "infIluminacaoApagar", id: "ap" + String(id) + "-" + Date.now().toString(36), alvo: String(id) }; }
  function valida(o) {
    if (!ehIlum(o)) return undefined;
    var n; try { n = JSON.stringify(o).length; } catch (e) { return false; }
    if (n > LIMITE || o.id == null) return false;
    if (o.op === "infIluminacaoApagar") return o.alvo != null;
    if (o.eixoId == null || o.eixoId === "") return false;
    if (o.disposicao !== "unilateral" && o.disposicao !== "bilateral" && o.disposicao !== "alternada") return false;
    if (o.lado !== "E" && o.lado !== "D") return false;
    var k; for (k in FAIXA) { if (o[k] != null && !(fin(o[k]) && o[k] >= FAIXA[k][0] && o[k] <= FAIXA[k][1])) return false; }
    if (o.fot != null && !fotOk(o.fot)) return false;
    if (o.evitar != null && !(Array.isArray(o.evitar) && o.evitar.length % 3 === 0 && o.evitar.every(fin))) return false;
    if (o.nome != null && (typeof o.nome !== "string" || o.nome.length > 80)) return false;
    return true;
  }
  function ultimas(ops) {
    var M = {}, ordem = [];
    arr(ops).forEach(function (o) {
      if (!o || typeof o.op !== "string") return;
      if (o.op === "infIluminacao" && o.id != null) { if (!M[o.id]) ordem.push(String(o.id)); M[o.id] = o; }
      else if (o.op === "infIluminacaoApagar" && o.alvo != null) { delete M[o.alvo]; ordem = ordem.filter(function (q) { return q !== String(o.alvo); }); }
    });
    var v = {}; return ordem.filter(function (q) { if (v[q] || !M[q]) return false; v[q] = 1; return true; }).map(function (q) { return M[q]; });
  }
  function ajustar(opAtual, campos) { var d = {}, k; for (k in opAtual) d[k] = opAtual[k]; for (k in campos) d[k] = campos[k]; return opIlum(d); }

  /* o eixo (op infEixo) da mesma lista de ops → A (InfEixo.calcular) */
  function eixoDe(ops, eixoId) {
    var X = EX(), e = null;
    arr(ops).forEach(function (o) {
      if (!o || typeof o.op !== "string") return;
      if (o.op === "infEixo" && String(o.id) === String(eixoId)) e = o;
      else if (o.op === "infEixoApagar" && String(o.alvo) === String(eixoId)) e = null;
    });
    if (!e || !X) return null;
    var A = X.calcular(e); return A && A.ok ? A : null;
  }
  function resolver(op, ops) {
    var C = CA(), r = { tipo: "iluminacao", id: String(op.id), nome: txt(op.nome) || "Iluminação viária", op: op, ok: false, avisos: [], pendencias: [] }, A = eixoDe(ops, op.eixoId);
    if (!A) { r.pendencias.push("pendente: eixo " + txt(op.eixoId) + " não existe ou não calcula (INF-3)."); return r; }
    r.A = A;
    var P = C.postes(A, op); r.postes = P; r.avisos = r.avisos.concat(P.avisos); r.pendencias = r.pendencias.concat(P.pendencias);
    if (!P.ok) return r;
    var F = C.calcular(A, op, P); r.fotometria = F; r.avisos = r.avisos.concat(arr(F.avisos)); r.pendencias = r.pendencias.concat(arr(F.pendencias));
    var R = C.rede(P, op, op.fot); r.rede = R; r.avisos = r.avisos.concat(arr(R.avisos)); r.pendencias = r.pendencias.concat(arr(R.pendencias));
    r.pendencias.push("NBR 5101: não verificado contra a norma — o exemplar não está na biblioteca; classe de via e valores mínimos são premissa do projetista, fonte não conferida.");
    r.pendencias.push("SINAPI: composições pendentes (nenhum código é escolhido pelo programa).");
    r.ok = true; return r;
  }
  function resolverTodas(ops) { return ultimas(ops).map(function (op) { try { return resolver(op, ops); } catch (e) { return { tipo: "iluminacao", id: String(op.id), nome: txt(op.nome) || "Iluminação viária", op: op, ok: false, avisos: ["Falha ao calcular: " + (e && e.message ? e.message : e)], pendencias: [] }; } }); }

  var Ext = {
    nome: "infIlum",
    valida: valida,
    aplicar: function (o, ctx) {
      if (!ehIlum(o)) { if (o && ctx && (o.op === "infEixo" || o.op === "infEixoApagar") && o.id != null) (ctx.__ilumEixos = ctx.__ilumEixos || []).push(o); return false; }
      if (o.id == null || valida(o) !== true) return false;
      if (ctx) (ctx.__ilumOps = ctx.__ilumOps || []).push(o); return true;
    },
    fim: function (ctx, saida) {
      if (!ctx || !saida || !ctx.__ilumOps || !ctx.__ilumOps.length) return;
      try { Object.defineProperty(saida, "infIlum", { value: { ops: ctx.__ilumOps.concat(arr(ctx.__ilumEixos)) }, enumerable: false, configurable: true, writable: true }); } catch (e) {}
    }
  };
  function registrar() {
    var BE = global.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (e) { return null; } })() : null);
    if (!BE || !BE.estender) return false;
    BE.estender(Ext);
    var IO = global.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (e) { return null; } })() : null);
    if (IO && IO.registrar) IO.registrar();
    return true;
  }
  registrar();

  /* o orçamento do modelo: as linhas PENDENTES (sem código) */
  function linhasOrcDe(estado, base) {
    var ops = estado && estado.infIlum && estado.infIlum.ops; if (!ops || !ops.length) return [];
    var C = CA(); return C ? C.linhasOrc(resolverTodas(ops), base) : [];
  }

  var InfIlum = { VERSAO: 1, OPS: OPS, FAIXA: FAIXA, ROTULO: ROTULO, ehIlum: ehIlum, opIlum: opIlum, opApagar: opApagar, valida: valida, ultimas: ultimas, ajustar: ajustar, eixoDe: eixoDe, resolver: resolver, resolverTodas: resolverTodas, linhasOrcDe: linhasOrcDe, registrar: registrar, LIMITE: LIMITE };
  global.InfIlum = InfIlum;
  if (typeof module !== "undefined" && module.exports) module.exports = InfIlum;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
