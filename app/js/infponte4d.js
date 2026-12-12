/* =====================================================================
 * infponte4d.js — NativBIM Infra, INF-14O: CANTEIRO 4D da ponte. Motor PURO (ES5, Node-testável, sem DOM, sem THREE). Autônomo: NÃO usa bim4d.js nem o Cronograma do OrçaPRO.
 *
 * O QUE FAZ
 *   Sequência construtiva: fundações → encontros → pilares/travessas → aparelhos de apoio → (pré-moldagem em paralelo) → lançamento das longarinas por vão → transversinas → laje
 *   por vão → cura → barreiras/passeios/guarda-corpo → pavimento → juntas → desmobilização. Cada atividade amarra as MALHAS 3D da parte 1 pelas etiquetas v (vão), k (apoio), i (longarina)
 *   e pelo grupo — nunca pelo nome da peça.
 *   ⚠ DURAÇÃO SÓ da produtividade informada (bloco `obra`). Produtividade 0 = não informada: a atividade fica PENDENTE e o cronograma NÃO inventa prazo; o slider passa ao modo
 *   "etapas" (a sequência aparece, sem data). Nada de produtividade de memória.
 *   Estado por tempo: futuro (invisível/fantasma) → em execução → concluído.
 *   Canteiro: pré-moldagem (retângulo = pistas × largura × comprimento da longarina), guindaste (círculo do RAIO informado; alcance necessário calculado pela geometria; peso × capacidade
 *   só se os dois forem informados), acesso (premissa simples declarada) e fundações (volume ILUSTRATIVO, sem dimensionamento).
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  var ROTULO = "Planejamento de apoio — a duração vem SÓ da produtividade informada; o responsável pela obra confere e assina";

  function qtdPeca(el, peca) { var s = 0; arr(el.quantitativos && el.quantitativos.pecas).forEach(function (p) { if (p.peca === peca && p.grupo === "concreto" && fin(p.quantidade)) s += p.quantidade; }); return s; }
  function dias(qtd, prod, div) { if (!(qtd > 1e-9)) return 0; if (!(prod > 0)) return null; return Math.max(1, Math.ceil(qtd / (prod * (div > 0 ? div : 1)) - 1e-9)); }

  /* ---------------------------------------------------------------- cronograma ---------------------------------------------------------------- */
  function cronograma(el, opc) {
    opc = opc || {};
    var out = { ok: false, rotulo: ROTULO, atividades: [], pendencias: [], avisos: [], modo: "etapas", total: null, nEtapas: 0 };
    if (!el || !el._g) { out.motivo = "Sem ponte resolvida."; return out; }
    var g = el._g, P = g.P, ob = P.obra || {}, tipo = el.op.tipo, G = g.G, N = g.vaos.length, apoios = g.apoios, A = out.atividades, byId = {};
    function ativ(id, nome, grupo, dur, pred, extra) {
      var a = { id: id, nome: nome, grupo: grupo, dur: dur, pred: pred || [], pendente: dur === null, ini: null, fim: null, etapa: 0 };
      if (extra) Object.keys(extra).forEach(function (k) { a[k] = extra[k]; });
      A.push(a); byId[id] = a; if (dur === null) out.pendencias.push("Duração pendente: " + nome + " — informe a produtividade (" + (extra && extra.prodCampo || "obra") + ")."); return a;
    }
    var nEnc = apoios.filter(function (a) { return a.tipo === "encontro"; }).length, nPilEixo = apoios.filter(function (a) { return a.tipo !== "encontro"; }).length;
    var volEnc = qtdPeca(el, "encontro-parede") + qtdPeca(el, "cortina") + qtdPeca(el, "ala"), volTrans = qtdPeca(el, "laje-transicao"), volPil = qtdPeca(el, "pilar") + qtdPeca(el, "travessa");
    var nLong = G.n, volViga = qtdPeca(el, "viga"), nAp = arr(el.quantitativos && el.quantitativos.pecas).filter(function (p) { return p.grupo === "apoio"; }).reduce(function (t, p) { return t + (p.quantidade || 0); }, 0);
    var volTv = qtdPeca(el, "transversina"), volLaje = qtdPeca(el, "laje"), mBarr = arr(el.quantitativos.pecas).filter(function (p) { return p.grupo === "linear" && /Barreiras/.test(p.item); }).reduce(function (t, p) { return t + p.quantidade; }, 0) + arr(el.quantitativos.pecas).filter(function (p) { return p.peca === "passeio"; }).length * 0;
    var volBar = qtdPeca(el, "barreira") + qtdPeca(el, "passeio"), areaPav = arr(el.quantitativos.pecas).filter(function (p) { return /Pavimento \(área\)/.test(p.item); }).reduce(function (t, p) { return t + p.quantidade; }, 0), mJunta = (N + 1) * G.B;
    var Lvtot = g.vaos.reduce(function (t, v) { return t + v.Lv; }, 0), mBar = (el.quantitativos.pecas.filter(function (p) { return p.grupo === "linear" && /Barreiras|Guarda-corpo/.test(p.item); }).reduce(function (t, p) { return t + p.quantidade; }, 0)) || Lvtot * 2;
    var pistas = ob.pistas > 0 ? ob.pistas : 1;

    ativ("canteiro", "Canteiro: mobilização e acessos", "canteiro", ob.diasCanteiro > 0 ? Math.round(ob.diasCanteiro) : null, [], { prodCampo: "dias de canteiro" });
    apoios.forEach(function (a) { ativ("fund" + a.k, "Fundações do apoio " + (a.k + 1) + " (volume ilustrativo)", "fundacao", ob.diasFundApoio > 0 ? Math.round(ob.diasFundApoio) : null, ["canteiro"], { k: a.k, prodCampo: "dias por apoio de fundação" }); });
    apoios.forEach(function (a) {
      if (a.tipo === "encontro") ativ("enc" + a.k, "Encontro " + (a.k === 0 ? "inicial" : "final"), "encontro", dias(volEnc / Math.max(1, nEnc), ob.prodEncontro), ["fund" + a.k], { k: a.k, prodCampo: "prodEncontro (m³/dia)", qtd: volEnc / Math.max(1, nEnc), un: "m³" });
      else ativ("pil" + a.k, "Pilares e travessa do eixo " + (a.k + 1), "pilar", dias(volPil / Math.max(1, nPilEixo), ob.prodPilar), ["fund" + a.k], { k: a.k, prodCampo: "prodPilar (m³/dia)", qtd: volPil / Math.max(1, nPilEixo), un: "m³" });
    });
    /* ⚠ laje de transição: só depois do ATERRO do encontro (ela se apoia no aterro compactado). O aterro é duração informada (diasAterro); sem ela, fica pendente */
    apoios.forEach(function (a) {
      if (a.tipo !== "encontro") return;
      ativ("aterro" + a.k, "Aterro compactado atrás do encontro " + (a.k === 0 ? "inicial" : "final"), "aterro", ob.diasAterro > 0 ? Math.round(ob.diasAterro) : null, ["enc" + a.k], { k: a.k, prodCampo: "dias de aterro do encontro" });
      ativ("trans" + a.k, "Laje de transição do encontro " + (a.k === 0 ? "inicial" : "final"), "transicao", dias(volTrans / Math.max(1, nEnc), ob.prodEncontro), ["aterro" + a.k], { k: a.k, prodCampo: "prodEncontro (m³/dia)", qtd: volTrans / Math.max(1, nEnc), un: "m³" });
    });
    var predMeso = apoios.map(function (a) { return (a.tipo === "encontro" ? "enc" : "pil") + a.k; });
    ativ("aparelhos", "Aparelhos de apoio (" + nAp + " un)", "aparelho", dias(nAp, ob.prodAparelho), predMeso, { prodCampo: "prodAparelho (un/dia)", qtd: nAp, un: "un" });
    if (tipo !== "laje") ativ("premold", tipo === "mista" ? "Fabricação das longarinas de aço (paralela)" : "Pré-moldagem das longarinas (paralela, " + pistas + " pista(s))", "premold", tipo === "mista" ? dias(volViga || 1, ob.prodPremold, pistas) : dias(volViga, ob.prodPremold, pistas), ["canteiro"], { prodCampo: "prodPremold (m³/dia por pista) e pistas", qtd: volViga, un: "m³" });
    var ultLanc = null, ultLaje = null;
    g.vaos.forEach(function (v, iv) {
      var pr = [];
      if (tipo !== "laje") { pr = ["aparelhos", "premold"]; if (ultLanc) pr.push(ultLanc); ativ("lanc" + v.n, "Lançamento das " + nLong + " longarinas do vão " + v.n, "lancamento", dias(nLong, ob.prodLanc), pr, { v: v.n, prodCampo: "prodLanc (longarinas/dia)", qtd: nLong, un: "un" }); ultLanc = "lanc" + v.n; }
      var base = tipo !== "laje" ? ["lanc" + v.n] : ["aparelhos"];
      if (tipo !== "laje") { ativ("transv" + v.n, "Transversinas do vão " + v.n, "transversina", dias(volTv / N, ob.prodTransv), base, { v: v.n, prodCampo: "prodTransv (m³/dia)", qtd: volTv / N, un: "m³" }); base = ["transv" + v.n]; }
      if (ultLaje) base = base.concat([ultLaje]);
      ativ("laje" + v.n, "Laje do tabuleiro do vão " + v.n, "laje", dias(volLaje / N, ob.prodLaje), base, { v: v.n, prodCampo: "prodLaje (m³/dia)", qtd: volLaje / N, un: "m³" }); ultLaje = "laje" + v.n;
    });
    ativ("cura", "Cura da laje", "cura", ob.diasCura > 0 ? Math.round(ob.diasCura) : null, [ultLaje], { prodCampo: "diasCura" });
    /* ⚠ barreiras/passeios só DEPOIS da cura da última laje (premissa de dias: diasCura); a laje ainda verde não recebe a carga/fixação */
    ativ("barreiras", "Barreiras, passeios e guarda-corpo", "barreira", dias(mBar, ob.prodBarreira), ["cura"], { prodCampo: "prodBarreira (m/dia)", qtd: mBar, un: "m" });
    ativ("pav", "Pavimento", "pavimento", dias(areaPav, ob.prodPav), ["cura", "barreiras"], { prodCampo: "prodPav (m²/dia)", qtd: areaPav, un: "m²" });
    ativ("juntas", "Juntas de dilatação", "junta", dias(mJunta, ob.prodJunta), ["pav"], { prodCampo: "prodJunta (m/dia)", qtd: mJunta, un: "m" });
    ativ("desmob", "Desmobilização do canteiro", "desmob", ob.diasDesmob > 0 ? Math.round(ob.diasDesmob) : null, ["juntas"], { prodCampo: "diasDesmob" });

    /* etapa = nível topológico (sempre existe, mesmo sem durações) */
    A.forEach(function (a) { a.etapa = 0; });
    var mudou = true, guard = 0; while (mudou && guard++ < 200) { mudou = false; A.forEach(function (a) { a.pred.forEach(function (p) { if (byId[p].etapa + 1 > a.etapa) { a.etapa = byId[p].etapa + 1; mudou = true; } }); }); }
    out.nEtapas = A.reduce(function (m, a) { return Math.max(m, a.etapa); }, 0) + 1;
    /* datas: só quando TODAS as durações vêm de produtividade/dias informados */
    var tudo = A.every(function (a) { return a.dur !== null; });
    if (tudo) {
      A.forEach(function (a) { var ini = 0; a.pred.forEach(function (p) { if (byId[p].fim > ini) ini = byId[p].fim; }); a.ini = ini; a.fim = ini + a.dur; });
      out.total = A.reduce(function (m, a) { return Math.max(m, a.fim); }, 0); out.modo = "datas";
    } else { out.avisos.push("Há atividade sem duração informada: a animação segue por ETAPAS (sem datas). Nenhum prazo foi inventado."); }
    out.canteiro = canteiro(el, out);
    out.pendencias = out.pendencias.concat(out.canteiro.pendencias);
    out.ok = true;
    return out;
  }

  /* ---------------------------------------------------------------- calendário (dias úteis) ---------------------------------------------------------------- */
  function parseData(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || "")); if (!m) return null; var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])); return isNaN(d.getTime()) ? null : d; }
  /* dia útil n (0 = a data inicial, que cai no 1º dia útil na/após ela) → Date UTC; diasSemana = 5 (seg-sex), 6 (seg-sáb), 7 */
  function dataDoDia(dataIni, n, diasSemana) {
    var d = parseData(dataIni); if (!d) return null; var ds = Math.max(1, Math.min(7, Math.round(diasSemana || 5))), k = 0, guard = 0;
    function util(x) { var w = x.getUTCDay(); return ds >= 7 || (w >= 1 && w <= ds); }
    while (!util(d) && guard++ < 10) d = new Date(d.getTime() + 86400000);
    n = Math.max(0, Math.floor(n)); while (k < n && guard++ < 100000) { d = new Date(d.getTime() + 86400000); if (util(d)) k++; }
    return d;
  }
  function fmtData(d) { if (!d) return ""; var p = function (x) { return (x < 10 ? "0" : "") + x; }; return p(d.getUTCDate()) + "/" + p(d.getUTCMonth() + 1) + "/" + d.getUTCFullYear(); }

  /* ---------------------------------------------------------------- estado por tempo ---------------------------------------------------------------- */
  /* t: dias úteis (modo datas) ou etapa (modo etapas, 0..nEtapas). Devolve { id: "futuro" | "execucao" | "concluido" } */
  function estadoEm(cron, t) {
    var o = {}; if (!cron) return o;
    cron.atividades.forEach(function (a) {
      var i0 = cron.modo === "datas" ? a.ini : a.etapa, i1 = cron.modo === "datas" ? a.fim : a.etapa + 1;
      if (t >= i1 - 1e-9 && (i1 > i0 || t >= i0)) o[a.id] = "concluido"; else if (t >= i0 - 1e-9 && t < i1 - 1e-9) o[a.id] = "execucao"; else o[a.id] = "futuro";
    });
    return o;
  }
  /* a qual atividade pertence uma malha (por etiqueta e grupo) */
  function atividadeDaMalha(m, cron) {
    var g = m.grupo, v = m.v, k = m.k, ids = {}; cron.atividades.forEach(function (a) { ids[a.id] = true; });
    var id = null;
    if (g === "laje") id = "laje" + v; else if (g === "pavimento") id = "pav"; else if (g === "viga" || g === "aco") id = "lanc" + v; else if (g === "transversina") id = "transv" + v;
    else if (g === "neoprene") id = "aparelhos"; else if (g === "barreira" || g === "passeio" || g === "guarda") id = "barreiras"; else if (g === "junta") id = "juntas";
    else if (g === "encontro" || g === "ala") id = "enc" + k; else if (g === "transicao") id = "trans" + k; else if (g === "pilar" || g === "travessa") id = "pil" + k;
    return id && ids[id] ? id : null;
  }

  /* ---------------------------------------------------------------- canteiro (proxies e checagens) ---------------------------------------------------------------- */
  function canteiro(el, cron) {
    var g = el._g, G = g.G, P = g.P, ob = P.obra || {}, T = g.T, apoios = g.apoios, out = { proxies: [], guindaste: null, pendencias: [], premissas: [], pistas: null, acesso: null, fundacoes: [] };
    var Lv0 = g.vaos[0], v1 = g.vaos[0], sMid = (v1.s0 + v1.s1) / 2, offDir = G.xR;
    /* fundações: volume ilustrativo sob cada apoio (sem dimensionamento) */
    apoios.forEach(function (a) {
      if (a.base == null) return;
      var big = a.tipo === "encontro" ? P.encontro.bT / 2 + 0.6 : Math.max(P.pilar.D, P.pilar.bT) * 0.9, B = a.travessa ? a.travessa.B : G.B;
      out.proxies.push({ tipo: "fundacao", atividade: "fund" + a.k, k: a.k, s0: a.s - big, s1: a.s + big, off0: -B / 2, off1: B / 2, y0: a.base - 1.2, y1: a.base, ilustrativo: true, nome: "Fundação (ilustrativa) do apoio " + (a.k + 1) });
    });
    out.premissas.push("Fundações: volume ILUSTRATIVO sob cada apoio (1,2 m de altura, largura da travessa/encontro): não é dimensionamento.");
    /* pré-moldagem */
    if (el.op.tipo !== "laje") {
      if (ob.pistas > 0 && ob.larguraPista > 0) {
        var s0 = apoios[0].s - 10, comp = v1.Lv + 2, wTot = ob.pistas * ob.larguraPista, offA = offDir + 6;
        var tY = apoios[0].terreno != null ? apoios[0].terreno : (apoios[0].yGreide - 5);
        out.pistas = { s0: s0 - comp, s1: s0, off0: offA, off1: offA + wTot, y: tY, pistas: ob.pistas, larguraPista: ob.larguraPista, comprimento: comp };
        out.proxies.push({ tipo: "premold", atividade: "premold", s0: s0 - comp, s1: s0, off0: offA, off1: offA + wTot, y0: tY, y1: tY + 0.3, nome: "Área de pré-moldagem (" + ob.pistas + " pista(s) × " + ob.larguraPista + " m)", ilustrativo: false });
      } else out.pendencias.push("Pré-moldagem: informe o nº de pistas e a largura da pista (bloco obra) para desenhar a área.");
    }
    /* guindaste */
    var raio = ob.guindRaio > 0 ? ob.guindRaio : null, cx = sMid, cOff = offDir + 8, nec = 0;
    g.vaos.forEach(function (v) {
      var worst = 0; [v.s0, v.s1, (v.s0 + v.s1) / 2].forEach(function (s) { [G.xL, G.xR, G.xs[0], G.xs[G.n - 1]].forEach(function (o) { var d = Math.sqrt(Math.pow(s - cx, 2) + Math.pow(o - cOff, 2)); if (d > worst) worst = d; }); });
      if (v.n === 1) nec = worst;
    });
    var pesoLong = el.op.tipo === "laje" ? null : (qtdPeca(el, "viga") / Math.max(1, G.n * g.vaos.length)) * (P.premissas.gammaC / 9.81);
    var gu = { centro: { s: cx, off: cOff }, raioNecessario1: r2(nec), raio: raio, capacidadeInformada: ob.guindCap > 0 ? ob.guindCap : null, pesoLongarina: pesoLong != null ? r2(pesoLong) : null, alcance: null, capacidade: null };
    if (raio == null) out.pendencias.push("Guindaste: raio não informado (guindRaio): o círculo do canteiro não é desenhado; o alcance necessário geométrico é só um número de apoio (" + gu.raioNecessario1 + " m para o vão 1, com o guindaste a 8 m da borda — premissa).");
    else gu.alcance = raio + 1e-9 >= nec ? "atende" : "NÃO atende (alcance " + raio + " m < necessário " + gu.raioNecessario1 + " m para o vão 1 nesta posição)";
    if (pesoLong != null) { if (ob.guindCap > 0 && raio != null) gu.capacidade = ob.guindCap + 1e-9 >= pesoLong ? "atende" : "NÃO atende (peso da longarina " + gu.pesoLongarina + " t > capacidade informada " + ob.guindCap + " t no raio informado)"; else gu.capacidade = "não conferida (informe raio e capacidade no raio)"; }
    out.guindaste = gu;
    if (raio != null) out.proxies.push({ tipo: "guindaste", atividade: "lancamento", s: cx, off: cOff, raio: raio, nome: "Guindaste (raio " + raio + " m, posição premissa)", ilustrativo: false });
    out.premissas.push("Posição do guindaste: no eixo do vão 1, a 8 m da borda direita do tabuleiro (premissa; editável na próxima versão). A capacidade só é conferida com o raio E a capacidade no raio informados — a tabela de carga do guindaste não está no programa.");
    /* acesso */
    out.acesso = { s0: apoios[0].s - 30, s1: apoios[apoios.length - 1].s + 30, off0: offDir + 2, off1: offDir + 6, largura: 4 };
    out.proxies.push({ tipo: "acesso", atividade: "canteiro", s0: out.acesso.s0, s1: out.acesso.s1, off0: out.acesso.off0, off1: out.acesso.off1, y0: (apoios[0].terreno != null ? apoios[0].terreno : apoios[0].yGreide - 5), y1: (apoios[0].terreno != null ? apoios[0].terreno : apoios[0].yGreide - 5) + 0.05, nome: "Acesso de serviço (premissa: faixa de 4 m ao lado direito)", ilustrativo: true });
    out.premissas.push("Acesso: faixa de serviço de 4 m paralela ao lado direito do tabuleiro (premissa simples, sem traçado de rampa nem drenagem).");
    return out;
  }

  var InfPonte4D = { cronograma: cronograma, estadoEm: estadoEm, atividadeDaMalha: atividadeDaMalha, dataDoDia: dataDoDia, fmtData: fmtData, parseData: parseData, canteiro: canteiro, ROTULO: ROTULO };
  global.InfPonte4D = InfPonte4D;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPonte4D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
