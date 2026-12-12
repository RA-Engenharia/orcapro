/* =====================================================================
 * infpavaplic.js — APLICA O PAVIMENTO ÀS VIAS E TIRA O QUADRO DE CAMADAS (INF-9, NativBIM Infra). Motor PURO (ES5, Node-testável), sem DOM.
 *
 * O PAVIMENTO É DADO (op `infPavimento`, validada em js/infviaops.js):
 *   { op, id, nome, metodo "flexivel"|"intertravado"|"permeavel", entrada{…o que a pessoa informou: tráfego, CBR, materiais…}, camadas:[{id,nome,material,espessura(m),excesso}],
 *     fonteCamadas, densidadeCBUQ (t/m³, informada; sem valor padrão), revestimentoTipo ("tsd" | ""), premissa (bool), alvo{ tipo "via"|"loteamento", corredores:[ids] }, pendencias:[texto] }
 *   Guarda o que foi decidido para o memorial e para o orçamento; as CAMADAS vão de verdade para a seção-tipo da via (op infSecaoTipo) — é por ali que o corredor, o sólido 3D
 *   e o orçamento (js/infviaorc.js) já leem as camadas. Nada aqui recalcula volume: o volume por camada sai do corredor (js/infviacorredor.js).
 * APLICAÇÃO sem estragar o que existe: a seção-tipo da via pode ser compartilhada (vários corredores, ou a biblioteca). Em vez de alterar o tipo, cria-se um tipo DERIVADO
 *   (`<tipo>@<id do pavimento>`, mesma geometria, camadas do pavimento) e o corredor passa a usá-lo. "Uma via" = um corredor; "todas as ruas do loteamento" = os corredores
 *   dos eixos das ruas do loteamento (e a seção de cada rua do loteamento passa a apontar para o derivado). Idempotente: reaplicar o mesmo pavimento regrava os mesmos ids.
 * QUADRO DE CAMADAS: do total do corredor (`totais.camadas[id] = { volume, material, nome, espessura }`) — área = volume ÷ espessura; massa = volume × densidade, SÓ onde a camada é
 *   betuminosa E a densidade foi informada (sem densidade, a linha de toneladas fica pendente: nada de 2,4 "de cabeça").
 * Teste: node tools/test-infpavaplic.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function VS() { return dep("InfViaSecao", "./infviasecao.js"); }
  function VO() { return dep("InfViaOps", "./infviaops.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  var METODOS = { flexivel: "Flexível (método do DNER)", intertravado: "Intertravado (premissa)", permeavel: "Permeável (premissa)" };
  /* materiais cuja camada é betuminosa (a densidade vale só para elas) */
  var BETUMINOSO = /CBUQ|BETUMIN|CONCRETO ASF|PR[ÉE]-?MISTURADO|PENETRA[ÇC][ÃA]O/i;

  function opPavimento(def) {
    def = def || {}; if (def.id == null || !METODOS[def.metodo]) return null;
    var cam = arr(def.camadas).slice(0, 20).map(function (c, i) { return { id: txt(c && c.id) || ("c" + (i + 1)), nome: txt(c && c.nome).slice(0, 80), material: txt(c && c.material).slice(0, 120), espessura: Math.max(0, r4(num(c && c.espessura, 0))), excesso: Math.max(0, num(c && c.excesso, 0)) }; });
    var al = def.alvo || {}, o = { op: "infPavimento", id: String(def.id), nome: txt(def.nome).slice(0, 80), metodo: def.metodo, entrada: clone(def.entrada || {}), camadas: cam, fonteCamadas: txt(def.fonteCamadas).slice(0, 500),
      revestimentoTipo: def.revestimentoTipo === "tsd" ? "tsd" : "", premissa: def.metodo !== "flexivel", pendencias: arr(def.pendencias).slice(0, 40).map(function (p) { return txt(p).slice(0, 300); }),
      alvo: { tipo: al.tipo === "loteamento" ? "loteamento" : "via", corredores: arr(al.corredores).slice(0, 200).map(String) } };
    var d = num(def.densidadeCBUQ, null); if (d != null && d > 0) o.densidadeCBUQ = r4(d);
    if (arr(def.sobrelarguraPendente).length) o.sobrelarguraPendente = arr(def.sobrelarguraPendente).slice(0, 10).map(function (x) { return txt(x).slice(0, 20); });   /* M4: ids das camadas sem sobrelargura informada: o orçamento mostra a pendência */
    if (def.confirmaPremissa === true) o.confirmaPremissa = true;   /* B5: a pessoa confirmou a premissa do intertravado/permeável */
    if (def.resumo) o.resumo = clone(def.resumo);
    return o;
  }

  /* aplicar(c) → { ok, ops:[…], avisos[], secoes:[ids], corredores:[ids] }
     c: { pav: op infPavimento (de opPavimento), tipos: { id: seção-tipo normalizada (InfViaSecao.normalizar) }, corredores: [op infCorredor], alvos: [ids de corredor], lote: op infLoteamento (opcional) } */
  function aplicar(c) {
    var V = VS(), out = { ok: false, ops: [], avisos: [], secoes: [], corredores: [] };
    if (!V) { out.motivo = "O motor das seções (js/infviasecao.js) não carregou."; return out; }
    var pav = c && c.pav; if (!pav || pav.op !== "infPavimento" || !arr(pav.camadas).length) { out.motivo = "Sem camadas de pavimento para aplicar."; return out; }
    if (pav.premissa && pav.confirmaPremissa !== true) { out.motivo = "Pavimento " + (METODOS[pav.metodo] || pav.metodo) + " é PREMISSA do projetista (sem dimensionamento por norma): confirme a premissa antes de aplicar."; return out; }
    var alvos = arr(c.alvos).map(String), porId = {}, derivados = {}, cors = arr(c.corredores);
    cors.forEach(function (x) { porId[String(x.id)] = x; });
    if (!alvos.length) { out.motivo = "Escolha a via (ou o loteamento com ruas que já viraram corredor)."; return out; }
    alvos.forEach(function (id) {
      var co = porId[id]; if (!co) { out.avisos.push("Corredor " + id + " não existe: ignorado."); return; }
      var baseId = txt(co.tipoPadrao), base = c.tipos && c.tipos[baseId];
      if (!base) { out.avisos.push("Corredor " + id + ": a seção-tipo '" + baseId + "' não foi encontrada: ignorado."); return; }
      /* ⚠ idempotência: se o corredor JÁ usa um derivado (`rua_local@p1`), a raiz é `rua_local`; sem isto reaplicar geraria `rua_local@p1@p1` e a seção cresceria a cada aplicação */
      var raiz = baseId.replace(/@[^@]*$/, ""), novoId = raiz + "@" + pav.id;
      if (!derivados[novoId]) {
        var T = V.clone(V.normalizar(base)); T.id = novoId; T.nome = (txt(base.nome) || baseId).replace(/ — pavimento .*$/, "") + " — pavimento " + (pav.nome || pav.id);
        T.camadas = clone(pav.camadas); T.fonteCamadas = pav.fonteCamadas || ""; derivados[novoId] = T;
        var op = V.opSecaoTipo(T); if (!op) { out.avisos.push("Não consegui montar a seção derivada de " + baseId + "."); return; }
        out.ops.push(op); out.secoes.push(novoId);
      }
      var nc = clone(co); nc.tipoPadrao = novoId;
      arr(nc.regioes).forEach(function (r) { if (txt(r.tipo) === baseId) r.tipo = novoId; else if (txt(r.tipo)) out.avisos.push("Corredor " + id + ": a região s " + r.s0 + "–" + r.s1 + " usa a seção '" + r.tipo + "', que NÃO recebeu o pavimento (é outro tipo de seção)."); });
      out.ops.push(nc); out.corredores.push(id);
    });
    if (!out.corredores.length) { out.motivo = "Nenhum corredor recebeu o pavimento."; return out; }
    if (c.lote && c.lote.op === "infLoteamento") {
      var L = clone(c.lote), alvoEixo = {}; out.corredores.forEach(function (id) { alvoEixo[String(porId[id].eixoId)] = id; });
      var mudou = 0; arr(L.ruas).forEach(function (r) { var id = alvoEixo[String(r.eixoId)]; if (id) { var b = txt(porId[id].tipoPadrao).replace(/@[^@]*$/, ""), nid = b + "@" + pav.id; if (r.secaoId !== nid) { r.secaoId = nid; mudou++; } } });
      if (mudou) out.ops.push(L);
    }
    var p = clone(pav); p.alvo = { tipo: pav.alvo && pav.alvo.tipo === "loteamento" ? "loteamento" : "via", corredores: out.corredores.slice() };
    out.ops.push(p); out.ok = true;
    return out;
  }

  /* quadro(camadas, opc) → { linhas:[{ id, nome, material, espessura, areaM2, volumeM3, massaT, betuminosa }], totalVolumeM3, pendencias[] }
     camadas: totais.camadas do corredor (ou a soma das vias); opc: { densidadeCBUQ (t/m³) } */
  function quadro(camadas, opc) {
    opc = opc || {}; var dens = num(opc.densidadeCBUQ, null), out = { linhas: [], totalVolumeM3: 0, pendencias: [] }, falta = false;
    Object.keys(camadas || {}).forEach(function (id) {
      var c = camadas[id]; if (!c) return;
      var esp = num(c.espessura, 0), vol = num(c.volume, 0), area = esp > 1e-9 ? vol / esp : 0, bet = BETUMINOSO.test(txt(c.material)) && id.split("~")[0] === "rev", massa = null;
      if (bet) { if (dens != null && dens > 0) massa = vol * dens; else falta = true; }
      out.linhas.push({ id: id, nome: txt(c.nome), material: txt(c.material), espessura: esp, areaM2: r4(area), volumeM3: r4(vol), massaT: massa == null ? null : r4(massa), betuminosa: bet });
      out.totalVolumeM3 += vol;
    });
    out.totalVolumeM3 = r4(out.totalVolumeM3);
    if (falta) out.pendencias.push("Densidade do CBUQ não informada: a quantidade em toneladas fica PENDENTE (informar a densidade da mistura, do projeto da mistura ou do ensaio).");
    return out;
  }
  function pavimentosDasOps(ops) { var O = VO(); return O && O.dasOps ? O.dasOps(ops).pavimentos : arr(ops).filter(function (o) { return o && o.op === "infPavimento"; }); }

  var InfPavAplic = { VERSAO: 1, METODOS: METODOS, opPavimento: opPavimento, aplicar: aplicar, quadro: quadro, pavimentosDasOps: pavimentosDasOps, BETUMINOSO: BETUMINOSO };
  global.InfPavAplic = InfPavAplic;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPavAplic;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
