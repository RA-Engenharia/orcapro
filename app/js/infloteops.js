/* =====================================================================
 * infloteops.js — OPS DO LOTEAMENTO E FLUXO INTEGRADO (INF-5, NativBIM Infra). Motor PURO (ES5, Node-testável), sem tela.
 *
 * AS OPS (prefixo inf + id; lista de objetos, NUNCA lista dentro de lista; a última op de cada id vale; "…Apagar" remove):
 *   infLoteamento        { id, nome, gleba:[{x,z}], cursos:[{id,nome,largura,regime,pts:[{x,z}]}], faixas:[{id,nome,tipo,dominio,pts}], areas:[{id,tipo,nome,pts}],
 *                          ruas:[{eixoId,nome,secaoId,largura}], urbanaConsolidada, declividade:{ativa,limite,ilhaMin}, parcelamento:{modo,frente,prof,n}, municipio:{…} }
 *   infLoteamentoApagar  { id, alvo }
 * O resultado (quadras, lotes, quadro) NÃO é guardado: sai da op + do estado em js/inflote.js (como o resultado das vias). A op guarda só o que a pessoa decidiu.
 * VALIDAÇÃO: este arquivo se registra no replay do BimEdit ANTES do js/infops.js (que aceita qualquer inf*): a op malformada é descartada no sanear; a bem formada passa.
 *
 * FLUXO INTEGRADO — "basta criar as ops certas nas ferramentas que já existem; nada é recalculado aqui":
 *   · opsTerraplenagemRuas : cada rua do loteamento vira um corredor (infCorredor, INF-4) sobre o MESMO eixo e a mesma seção-tipo, e cada encontro de duas ruas vira uma
 *                            interseção (infIntersecao). O volume de corte/aterro sai do motor das vias, não daqui.
 *   · opsPlataformas       : cada lote que atende ao mínimo vira uma plataforma (op "plataforma" do terreno, INF-2) na cota de EQUILÍBRIO (corte = aterro no lote, sem talude).
 *                            ⚠ A cota de equilíbrio é só a PRIMEIRA proposta, calculada pelo corteAterro do js/bimterreno.js: quem projeta ajusta (soleira, drenagem do lote).
 *   · opsRede              : as ruas viram a rede inicial (nós a cada `passo` m ao longo do eixo, trechos entre eles) de drenagem, esgoto ou água. Os campos de projeto
 *                            (diâmetro, rugosidade, Manning, declividade, reservatório) entram com os MESMOS valores provisórios de desenho que as telas dessas ferramentas
 *                            usam ao clicar, e a tela de cada rede continua dizendo o que falta (pendências). Em esgoto e drenagem a rede corre para o lado mais baixo do eixo.
 * Teste: node tools/test-infloteops.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function VO() { return dep("InfViaOps", "./infviaops.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  var OPS = ["infLoteamento", "infLoteamentoApagar"], LIMITE = 512 * 1024, MAX_PTS = 800;
  function ehLote(o) { return !!o && typeof o.op === "string" && OPS.indexOf(o.op) >= 0; }
  function ehInf(o) { return !!o && typeof o.op === "string" && /^inf[A-Z]/.test(o.op); }

  function pts(l) { return arr(l).slice(0, MAX_PTS).map(function (q) { return { x: r4(num(q && q.x, 0)), z: r4(num(q && q.z, 0)) }; }); }
  function opLoteamento(def) {
    def = def || {}; if (def.id == null || arr(def.gleba).length < 3) return null;
    var IL = dep("InfLote", "./inflote.js"), N = IL ? IL.normalizar(def) : def;
    var m = {}; Object.keys(N.municipio).forEach(function (k) { if (N.municipio[k] != null) m[k] = N.municipio[k]; });
    return { op: "infLoteamento", id: String(def.id), nome: txt(N.nome).slice(0, 80), gleba: pts(N.gleba),
      cursos: arr(N.cursos).slice(0, 60).map(function (c) { var o = { id: c.id, nome: txt(c.nome).slice(0, 60), regime: c.regime, pts: pts(c.pts) }; if (c.largura != null) o.largura = c.largura; if (c.nasce === true) o.nasce = true; return o; }),
      faixas: arr(N.faixas).slice(0, 40).map(function (f) { var o = { id: f.id, nome: txt(f.nome).slice(0, 60), tipo: f.tipo, pts: pts(f.pts) }; if (f.dominio != null) o.dominio = f.dominio; return o; }),
      areas: arr(N.areas).slice(0, 200).map(function (a) { return { id: a.id, tipo: a.tipo, nome: txt(a.nome).slice(0, 60), pts: pts(a.pts) }; }),
      ruas: arr(N.ruas).slice(0, 200).map(function (r) { var o = { eixoId: r.eixoId, nome: txt(r.nome).slice(0, 60), secaoId: r.secaoId }; if (r.largura != null) o.largura = r.largura; return o; }),
      urbanaConsolidada: N.urbanaConsolidada === true,
      declividade: { ativa: N.declividade.ativa, limite: N.declividade.limite, ilhaMin: N.declividade.ilhaMin },
      parcelamento: { modo: N.parcelamento.modo, frente: N.parcelamento.frente, prof: N.parcelamento.prof, n: N.parcelamento.n },
      municipio: m };
  }
  function opApagar(id) { return { op: "infLoteamentoApagar", id: "ap" + Date.now().toString(36), alvo: String(id) }; }

  /* ---------- validação ---------- */
  function listaPts(l, min) { if (!Array.isArray(l) || l.length < min || l.length > MAX_PTS) return false; for (var i = 0; i < l.length; i++) { if (!l[i] || !fin(l[i].x) || !fin(l[i].z)) return false; } return true; }
  function valida(o) {
    if (!ehLote(o)) return undefined;
    var n; try { n = JSON.stringify(o).length; } catch (e) { return false; }
    if (n > LIMITE || o.id == null) return false;
    if (o.op === "infLoteamentoApagar") return o.alvo != null;
    if (!listaPts(o.gleba, 3)) return false;
    var i;
    if (o.cursos != null) { if (!Array.isArray(o.cursos) || o.cursos.length > 60) return false; for (i = 0; i < o.cursos.length; i++) if (!o.cursos[i] || !listaPts(o.cursos[i].pts, 2) || (o.cursos[i].largura != null && !(fin(o.cursos[i].largura) && o.cursos[i].largura > 0 && o.cursos[i].largura < 20000))) return false; }
    if (o.faixas != null) { if (!Array.isArray(o.faixas) || o.faixas.length > 40) return false; for (i = 0; i < o.faixas.length; i++) if (!o.faixas[i] || !listaPts(o.faixas[i].pts, 2) || (o.faixas[i].dominio != null && !(fin(o.faixas[i].dominio) && o.faixas[i].dominio >= 0))) return false; }
    if (o.areas != null) { if (!Array.isArray(o.areas) || o.areas.length > 200) return false; for (i = 0; i < o.areas.length; i++) if (!o.areas[i] || !listaPts(o.areas[i].pts, 3)) return false; }
    if (o.ruas != null) { if (!Array.isArray(o.ruas) || o.ruas.length > 200) return false; for (i = 0; i < o.ruas.length; i++) if (!o.ruas[i] || o.ruas[i].eixoId == null) return false; }
    var P = o.parcelamento; if (P != null && (typeof P !== "object" || (P.frente != null && !(fin(P.frente) && P.frente > 0)) || (P.prof != null && !(fin(P.prof) && P.prof > 0)) || (P.n != null && !(fin(P.n) && P.n > 0)))) return false;
    if (o.municipio != null && typeof o.municipio !== "object") return false;
    return true;
  }
  /* a lista de ops → os loteamentos que valem (a última op de cada id; apagar remove), na ordem de criação */
  function dasOps(ops) {
    var M = {}, ordem = [];
    arr(ops).forEach(function (o) {
      if (!o || typeof o.op !== "string") return;
      if (o.op === "infLoteamento" && o.id != null) { if (!M[o.id]) ordem.push(String(o.id)); M[o.id] = o; }
      else if (o.op === "infLoteamentoApagar" && o.alvo != null) { delete M[o.alvo]; ordem = ordem.filter(function (k) { return k !== String(o.alvo); }); }
    });
    return ordem.filter(function (k) { return !!M[k]; }).map(function (k) { return M[k]; });
  }

  /* ---------- replay ---------- */
  var Ext = { nome: "infLoteOps", valida: valida, aplicar: function (o) { return ehInf(o) && o.id != null && ehLote(o) && valida(o) === true; }, fim: function () {} };
  function registrar() {
    var BE = global.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (e) { return null; } })() : null);
    if (!BE || !BE.estender) return false;
    BE.estender(Ext);
    var IO = global.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (e) { return null; } })() : null);
    if (IO && IO.registrar) IO.registrar();   /* o js/infops.js aceita qualquer inf*: tem de vir DEPOIS deste */
    return true;
  }
  registrar();

  /* ================================================================== FLUXO INTEGRADO */
  function segInter(a, b, c, d) {
    var rx = b[0] - a[0], rz = b[1] - a[1], sx = d[0] - c[0], sz = d[1] - c[1], den = rx * sz - rz * sx;
    if (Math.abs(den) < 1e-12) return null;
    var t = ((c[0] - a[0]) * sz - (c[1] - a[1]) * sx) / den, u = ((c[0] - a[0]) * rz - (c[1] - a[1]) * rx) / den;
    if (t < -1e-9 || t > 1 + 1e-9 || u < -1e-9 || u > 1 + 1e-9) return null;
    return [a[0] + rx * t, a[1] + rz * t];
  }
  function cruzamento(P, Q) {
    var i, j;
    for (i = 0; i + 1 < P.length; i++) for (j = 0; j + 1 < Q.length; j++) { var x = segInter(P[i], P[i + 1], Q[j], Q[j + 1]); if (x) return x; }
    return null;
  }
  function dist(a, b) { return Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2)); }
  /* ctxF = { ops (as ops da obra), eixos:{id:{nome,pts}}, resultado (InfLote.calcular), greides:{eixoId:true} } */
  function opsTerraplenagemRuas(R, ctxF) {
    var V = VO(), out = { ops: [], avisos: [], criados: 0, jaExistiam: 0, intersecoes: 0 };
    if (!V) { out.avisos.push("O motor das vias (js/infviaops.js) não carregou."); return out; }
    var ex = V.dasOps(arr(ctxF.ops)).corredores, porEixo = {}, idCor = {};
    ex.forEach(function (c) { porEixo[String(c.eixoId)] = c; });
    arr(R.def.ruas).forEach(function (r) {
      var eixoId = String(r.eixoId);
      if (porEixo[eixoId]) { idCor[eixoId] = porEixo[eixoId].id; out.jaExistiam++; return; }
      var op = V.opCorredor({ id: "lot-cor-" + eixoId, nome: "Via " + (r.nome || eixoId), eixoId: eixoId, tipoPadrao: r.secaoId || "rua_local" });
      if (!op) { out.avisos.push("Rua " + (r.nome || eixoId) + ": sem seção-tipo, não virou corredor."); return; }
      if (!(ctxF.greides && ctxF.greides[eixoId])) out.avisos.push("Rua " + (r.nome || eixoId) + ": o eixo ainda não tem greide — o corredor nasce PENDENTE até você criar o greide (Eixos e greides).");
      out.ops.push(op); idCor[eixoId] = op.id; out.criados++;
    });
    var ruas = arr(R.def.ruas).filter(function (r) { return idCor[String(r.eixoId)] && ctxF.eixos && ctxF.eixos[r.eixoId]; }), i, j, jaI = {};
    arr(V.dasOps(arr(ctxF.ops)).intersecoes).forEach(function (it) { jaI[String(it.corredorA) + "|" + String(it.corredorB)] = jaI[String(it.corredorB) + "|" + String(it.corredorA)] = true; });
    for (i = 0; i < ruas.length; i++) for (j = i + 1; j < ruas.length; j++) {
      var Pa = ctxF.eixos[ruas[i].eixoId].pts.map(function (q) { return [q.x, q.z]; }), Pb = ctxF.eixos[ruas[j].eixoId].pts.map(function (q) { return [q.x, q.z]; }), x = cruzamento(Pa, Pb);
      if (!x) continue;
      var a = idCor[String(ruas[i].eixoId)], b = idCor[String(ruas[j].eixoId)];
      if (jaI[a + "|" + b]) continue;
      var fimA = dist(x, Pa[0]) < 1 || dist(x, Pa[Pa.length - 1]) < 1, fimB = dist(x, Pb[0]) < 1 || dist(x, Pb[Pb.length - 1]) < 1, tipo, A = a, B = b;
      if (fimA && !fimB) { tipo = "T"; A = b; B = a; } else if (fimB && !fimA) { tipo = "T"; } else if (fimA && fimB) { tipo = "T"; } else tipo = "cruz";
      var raio = num(ctxF.raioEsquina, null), op = V.opIntersecao({ id: "lot-int-" + A + "-" + B, tipo: tipo, corredorA: A, corredorB: B, raio: raio > 0 ? raio : undefined });
      if (op) { out.ops.push(op); out.intersecoes++; }
    }
    return out;
  }

  /* cota em que corte = aterro dentro do contorno do lote (sem talude) */
  function cotaEquilibrio(S, contorno) {
    var B = BT(); if (!B || !S || !S.ok) return null;
    var lo = S.zmin, hi = S.zmax, it, h = (lo + hi) / 2;
    for (it = 0; it < 40; it++) { h = (lo + hi) / 2; var r = B.corteAterro(S, contorno, h); if (r.liquido > 0) lo = h; else hi = h; if (hi - lo < 1e-4) break; }
    return r2(h);
  }
  /* ctxF = { S (superfície), topoId } */
  function opsPlataformas(R, ctxF) {
    var out = { ops: [], avisos: [], ignorados: 0 };
    if (!ctxF || !ctxF.S || !ctxF.S.ok) { out.avisos.push("Sem superfície do terreno: não há como achar a cota de equilíbrio dos platôs. Importe ou crie a superfície primeiro."); return out; }
    var lotes = arr(R.lotes).filter(function (l) { return l.ok; });
    out.ignorados = arr(R.lotes).length - lotes.length;
    if (lotes.length > 400) { out.avisos.push("São " + lotes.length + " lotes: só os 400 primeiros viram platô nesta rodada (limite de tamanho do projeto). Gere o restante por quadra."); lotes = lotes.slice(0, 400); }
    lotes.forEach(function (l) {
      var c = l.anel.p.map(function (q) { return [q[0], q[1]]; }), h = cotaEquilibrio(ctxF.S, c);
      if (h == null) { out.avisos.push("Lote " + l.id + ": fora do terreno medido, sem platô."); return; }
      var op = { op: "plataforma", id: "lot-pl-" + l.id, contorno: l.anel.p.map(function (q) { return { x: r4(q[0]), z: r4(q[1]) }; }), base: h, nome: "Platô do lote " + l.id };
      if (ctxF.topoId != null) op.topoId = String(ctxF.topoId);
      out.ops.push(op);
    });
    if (out.ignorados) out.avisos.push(out.ignorados + " lote(s) abaixo do mínimo ficaram sem platô.");
    out.avisos.push("Cota de cada platô = cota de EQUILÍBRIO (corte = aterro dentro do lote, sem talude): é só a primeira proposta; ajuste a soleira e o talude na ferramenta de terraplenagem.");
    return out;
  }

  /* as ruas como rede: nós a cada `passo` m (mais o fim), trechos entre eles. kind: "dren" | "esgoto" | "agua" */
  function pontosAoLongo(pts, passo) {
    var P = pts.map(function (q) { return Array.isArray(q) ? q : [q.x, q.z]; }), acc = [0], i, total;
    for (i = 1; i < P.length; i++) acc.push(acc[i - 1] + dist(P[i - 1], P[i]));
    total = acc[acc.length - 1]; var out = [], s, k = 1;
    for (s = 0; s < total - 1e-6; s += passo) { out.push(em(s)); }
    out.push(P[P.length - 1].slice());
    function em(s) { for (var q = 0; q + 1 < P.length; q++) if (s <= acc[q + 1] + 1e-9) { var t = (s - acc[q]) / Math.max(1e-9, acc[q + 1] - acc[q]); return [P[q][0] + (P[q + 1][0] - P[q][0]) * t, P[q][1] + (P[q + 1][1] - P[q][1]) * t]; } return P[P.length - 1].slice(); }
    return out;
  }
  function opsRede(kind, R, ctxF) {
    var out = { ops: [], avisos: [], nos: 0, trechos: 0 }, passo = num(ctxF && ctxF.passo, 40), B = BT(), S = ctxF && ctxF.S && ctxF.S.ok ? ctxF.S : null;
    if (!(passo >= 5)) passo = 40;
    var rot = { dren: "Drenagem", esgoto: "Esgoto", agua: "Água" }[kind]; if (!rot) { out.avisos.push("Rede desconhecida."); return out; }
    var nos = [], trechos = [], contN = 0, contT = 0;
    function cota(x, z) { if (!S || !B) return null; var c = B.cota(S, x, z); return fin(c) ? r2(c) : null; }
    if (!S) out.avisos.push("Sem superfície: os nós saem SEM cota. Informe as cotas na ferramenta da rede.");
    arr(R.ruas).forEach(function (r) {
      var P = pontosAoLongo(r.pts, passo), cs = P.map(function (q) { return cota(q[0], q[1]); });
      if (kind !== "agua" && cs[0] != null && cs[cs.length - 1] != null && cs[0] < cs[cs.length - 1]) { P.reverse(); cs.reverse(); }   /* esgoto e galeria correm para o lado baixo */
      var ids = [];
      P.forEach(function (q, i) {
        contN++; var ultimo = i === P.length - 1, id = (kind === "agua" ? "N" : (ultimo ? "EX" : "PV")) + contN;
        var no = { id: id, tipo: kind === "agua" ? "juncao" : (ultimo ? "exutorio" : "pv"), x: r2(q[0]), z: r2(q[1]) };
        if (cs[i] != null) no.cota = cs[i];
        if (kind === "agua") no.demanda = 0.5;   /* o valor de desenho da tela da rede de água (U.demandaNo) */
        nos.push(no); ids.push(id);
      });
      for (var i = 0; i + 1 < ids.length; i++) {
        contT++; var a = P[i], b = P[i + 1], L = r2(dist(a, b)), t = { id: "T" + contT, de: ids[i], para: ids[i + 1], comp: L };
        if (kind === "agua") { t.tipo = "tubo"; t.diam = 100; t.kLocal = 0; t.material = "plastico"; }
        else {
          t.diam = kind === "dren" ? 400 : 150; t.material = "plastico";
          var dz = cs[i] != null && cs[i + 1] != null && L > 0 ? (cs[i] - cs[i + 1]) / L : 0; t.decl = Math.max(0.005, Math.round(dz * 1e5) / 1e5);   /* PROVISÓRIA de desenho, como nas telas */
          if (kind === "dren") t.forma = "circular";
        }
        trechos.push(t);
      }
    });
    if (!nos.length) { out.avisos.push("O loteamento não tem ruas."); return out; }
    out.nos = nos.length; out.trechos = trechos.length;
    var id = "lot-" + kind + "-" + txt(R.def.id || "1"), nome = rot + " — ruas do " + txt(R.def.nome);
    if (kind === "esgoto") out.ops.push({ op: "infEsgoto", id: id, nome: nome, modelo: { nome: nome, nos: nos, trechos: trechos, opcoes: {}, criterio: {} } });
    else if (kind === "dren") out.ops.push({ op: "infDren", id: id, nome: nome, modelo: { nome: nome, nos: nos, trechos: trechos, opcoes: {}, criterio: {} }, bacias: [], calhas: [] });
    else out.ops.push({ op: "infRede", id: id, nome: nome, modelo: { nome: nome, nos: nos, trechos: trechos, padroes: [], curvas: [], controles: [], opcoes: { formula: "HW", viscosidade: 1.0219e-6, duracao: 0, passoHid: 1, passoPadrao: 1, passoRel: 1, padraoPadrao: "", multDemanda: 1 } } });
    out.avisos.push("Diâmetro, declividade e rugosidade entram com os valores PROVISÓRIOS de desenho das telas da rede (a tela mostra as pendências); a rede coletora e a galeria são ramificadas e as ruas que se cruzam NÃO foram ligadas entre si: ligue os cruzamentos na própria ferramenta.");
    if (kind === "agua") out.avisos.push("A rede de água precisa de um reservatório ou tanque: ponha na ferramenta Rede de água.");
    return out;
  }

  var InfLoteOps = { VERSAO: 1, OPS: OPS, opLoteamento: opLoteamento, opApagar: opApagar, valida: valida, dasOps: dasOps, registrar: registrar, ehLote: ehLote,
    opsTerraplenagemRuas: opsTerraplenagemRuas, opsPlataformas: opsPlataformas, opsRede: opsRede, cotaEquilibrio: cotaEquilibrio, cruzamento: cruzamento, pontosAoLongo: pontosAoLongo };
  global.InfLoteOps = InfLoteOps;
  if (typeof module !== "undefined" && module.exports) module.exports = InfLoteOps;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
