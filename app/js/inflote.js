/* =====================================================================
 * inflote.js — LOTEAMENTO (INF-5, NativBIM Infra). Motor PURO (ES5, Node-testável), sem DOM. A tela é js/inflotesui.js.
 *
 * O QUE FAZ (nada é recalculado aqui que outra ferramenta já calcula: as ruas vêm dos eixos da INF-3 e das seções-tipo da INF-4, a declividade da superfície da INF-1):
 *   gleba (polígono) → restrições desenhadas e DESCONTADAS da área loteável, cada uma com a fonte legal → sistema viário → quadras →
 *   lotes (frente-alvo × profundidade, ou número de lotes) → áreas públicas → quadro de áreas que FECHA em 100 % (ou reprova).
 *
 * AS RESTRIÇÕES (texto vigente lido no planalto.gov.br em 06/12/2026 — compilados L6766compilado e L12651compilado):
 *   · APP de curso d'água — Lei 12.651/2012, art. 4º, I: faixa marginal, medida da borda da CALHA DO LEITO REGULAR, de 30 m (curso com menos de 10 m de largura),
 *     50 m (10 a 50 m), 100 m (50 a 200 m), 200 m (200 a 600 m) e 500 m (mais de 600 m). Só perene e intermitente (os efêmeros não geram APP).
 *     Em ÁREA URBANA CONSOLIDADA (art. 3º, XXVI) o município pode definir faixa diferente — art. 4º, §10 (Lei 14.285/2021) — e a Lei 6.766/1979, art. 4º, III-B
 *     (incluído pela Lei 14.285/2021) manda a lei municipal definir a faixa não edificável de cada trecho de margem. O motor SÓ troca os 30/50/100/200/500 m
 *     quando a pessoa marca "área urbana consolidada" E informa a faixa do município; sem isso vale o Código Florestal.
 *   · Faixa não edificável de RODOVIA — Lei 6.766/1979, art. 4º, III (redação da Lei 13.913/2019): 15 m de cada lado da faixa de domínio, que lei municipal pode
 *     reduzir até 5 m. De FERROVIA — art. 4º, III-A (Lei 14.285/2021): 15 m de cada lado da faixa de domínio. (O pedido citava "III e III-A" para águas e faixas:
 *     no texto vigente o III é a rodovia, o III-A a ferrovia e o III-B os cursos d'água — o motor cita assim.)
 *   · Declividade ≥ 30 % — Lei 6.766/1979, art. 3º, parágrafo único, III: não se parcela "salvo exigências específicas das autoridades competentes".
 *   · Lote — art. 4º, II: 125 m² e frente de 5 m, "salvo quando o loteamento se destinar a urbanização específica" (ou HIS aprovado). A legislação estadual/municipal mais
 *     restritiva SOBREPÕE: os campos do município (lote mínimo, frente mínima) valem quando maiores.
 *   · Áreas de circulação, equipamentos e espaços livres — art. 4º, I: "proporcionais à densidade prevista pelo plano diretor ou por lei municipal". NENHUM percentual
 *     é inventado: os campos do município começam vazios e o quadro diz "parâmetro do município — informe".
 *
 * GEOMETRIA: js/infloteregiao.js (região = lista de anéis com rótulo por aresta). A ORDEM de precedência para o quadro não contar nada duas vezes:
 *   APP → faixa não edificável → declividade → sistema viário → áreas públicas desenhadas → lotes → remanescente de quadra. A soma fecha com a gleba (confere no quadro).
 * CONVENÇÕES: x leste, z sul (o norte do projeto é −z); azimute horário a partir do norte do projeto; anguloNorte da implantação leva ao norte verdadeiro (js/infeixo.js).
 * Teste: node tools/test-inflote.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function GR() { return dep("InfLoteRegiao", "./infloteregiao.js"); }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function VS() { return dep("InfViaSecao", "./infviasecao.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function fm(v, c) { return fin(Number(v)) && v != null ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function dois(k) { return (k < 10 ? "0" : "") + k; }

  /* ---------- as fontes legais (texto que vai ao memorial e à tela) ---------- */
  var LEIS = {
    l6766: "https://www.planalto.gov.br/ccivil_03/leis/l6766compilado.htm",
    l12651: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651compilado.htm"
  };
  var FONTES = {
    app: "Lei 12.651/2012, art. 4º, I, alíneas a a e (faixa marginal de curso d'água natural perene ou intermitente, medida da borda da calha do leito regular)",
    appUrbana: "Lei 12.651/2012, art. 4º, §10 (área urbana consolidada: faixa marginal definida por lei municipal, ouvidos os conselhos de meio ambiente) e Lei 6.766/1979, art. 4º, III-B",
    rodovia: "Lei 6.766/1979, art. 4º, III (redação da Lei 13.913/2019): faixa não edificável de, no mínimo, 15 m de cada lado da faixa de domínio, que lei municipal ou distrital pode reduzir até 5 m",
    ferrovia: "Lei 6.766/1979, art. 4º, III-A (redação da Lei 14.285/2021): faixa não edificável de, no mínimo, 15 m de cada lado da faixa de domínio",
    nascente: "Lei 12.651/2012, art. 4º, IV: área no entorno das nascentes e dos olhos d'água perenes, qualquer que seja a situação topográfica, no raio mínimo de 50 m",
    decl: "Lei 6.766/1979, art. 3º, parágrafo único, III: terreno com declividade igual ou superior a 30 %, salvo exigências específicas das autoridades competentes",
    lote: "Lei 6.766/1979, art. 4º, II: lote de, no mínimo, 125 m² e frente de 5 m, salvo urbanização específica ou conjunto habitacional de interesse social aprovado (e legislação estadual ou municipal mais restritiva)",
    publicas: "Lei 6.766/1979, art. 4º, I: áreas para sistema viário, equipamentos urbanos e comunitários e espaços livres de uso público proporcionais à densidade prevista pelo plano diretor ou por lei municipal (os percentuais são do município)",
    comunitarios: "Lei 6.766/1979, art. 4º, §2º: equipamentos comunitários são os públicos de educação, cultura, saúde, lazer e similares",
    zona: "Lei 6.766/1979, art. 4º, §1º: usos permitidos e índices urbanísticos (lotes, coeficientes) são da legislação municipal de cada zona"
  };
  var MIN_FEDERAL = { area: 125, frente: 5 };
  var PARAM_MUNICIPIO = [
    { k: "loteMinM2", rot: "Lote mínimo do município (m²)", dica: "Legislação municipal ou estadual mais restritiva que os 125 m² da Lei 6.766, art. 4º, II" },
    { k: "frenteMinM", rot: "Frente mínima do município (m)", dica: "Idem, mais restritiva que os 5 m do art. 4º, II" },
    { k: "pctAreaPublica", rot: "Áreas públicas total — mínimo (%)", dica: "Plano diretor ou lei municipal (art. 4º, I)" },
    { k: "pctViario", rot: "Sistema viário (%)", dica: "Se a lei municipal fixar" },
    { k: "pctVerde", rot: "Área verde / espaço livre — mínimo (%)", dica: "Se a lei municipal fixar" },
    { k: "pctInstitucional", rot: "Institucional / equipamento comunitário — mínimo (%)", dica: "Se a lei municipal fixar" },
    { k: "recuoFrontal", rot: "Recuo frontal (m)", dica: "Lei de uso e ocupação do município" },
    { k: "recuoLateral", rot: "Recuo lateral (m)", dica: "Idem" },
    { k: "recuoFundos", rot: "Recuo de fundos (m)", dica: "Idem" },
    { k: "taxaOcupacao", rot: "Taxa de ocupação máxima (%)", dica: "Idem" },
    { k: "coefAproveitamento", rot: "Coeficiente de aproveitamento máximo", dica: "Idem" },
    { k: "acrescimoEsquina", rot: "Acréscimo de frente em lote de esquina (m)", dica: "Se a lei municipal exigir lote de esquina maior" },
    { k: "faixaMarginalUrbana", rot: "Faixa marginal de curso d'água em área urbana consolidada (m)", dica: "Lei municipal — Lei 12.651, art. 4º, §10; Lei 6.766, art. 4º, III-B" },
    { k: "reducaoRodovia", rot: "Faixa não edificável de rodovia reduzida por lei municipal (m, 5 a 15)", dica: "Lei 6.766, art. 4º, III (Lei 13.913/2019)" }
  ];
  var TIPOS_AREA = { viario: "Sistema viário", verde: "Área verde / espaço livre", institucional: "Institucional (equipamento comunitário)", app: "APP" };

  /* faixa de APP pela largura do curso d'água (Lei 12.651, art. 4º, I). Nos limites 10, 50 e 200 m a lei é ambígua ("de 10 a 50", "de 50 a 200", "de 200 a 600"); 600 é só da alínea d ("superior a 600" é a e):
     vale a faixa MAIOR (lado da proteção) — e o motor diz isso. */
  function faixaApp(largura) {
    var l = num(largura, NaN);
    if (!fin(l) || l <= 0) return null;
    if (l < 10) return { m: 30, alinea: "a", regra: "menos de 10 m de largura" };
    if (l < 50) return { m: 50, alinea: "b", regra: "de 10 a 50 m de largura" };
    if (l < 200) return { m: 100, alinea: "c", regra: "de 50 a 200 m de largura" };
    if (l <= 600) return { m: 200, alinea: "d", regra: "de 200 a 600 m de largura" };   /* 600 exato é da alínea d; a e é "superior a 600" */
    return { m: 500, alinea: "e", regra: "mais de 600 m de largura" };
  }
  function faixaAppComBorda(largura) {
    var l = num(largura, NaN), f = faixaApp(l);
    if (f && (l === 10 || l === 50 || l === 200)) { f = faixaApp(l + 1e-9); f.regra += " (largura exatamente no limite: adotada a faixa maior, a da alínea seguinte)"; }
    return f;
  }

  /* ---------- a definição normalizada ---------- */
  function pt(q) { return { x: r4(num(q && q.x, 0)), z: r4(num(q && q.z, 0)) }; }
  function normalizar(d) {
    d = d || {};
    var P = d.parcelamento || {}, M = d.municipio || {}, m = {};
    PARAM_MUNICIPIO.forEach(function (p) { m[p.k] = num(M[p.k], null); });
    m.base = M.base === "loteavel" ? "loteavel" : "gleba";
    return {
      id: txt(d.id), nome: txt(d.nome) || "Loteamento",
      gleba: arr(d.gleba).map(pt),
      cursos: arr(d.cursos).map(function (c, i) { return { id: txt(c.id) || ("c" + (i + 1)), nome: txt(c.nome) || ("Curso d'água " + (i + 1)), largura: num(c.largura, null), regime: c.regime === "efemero" ? "efemero" : (c.regime === "intermitente" ? "intermitente" : "perene"), nasce: c.nasce === true, pts: arr(c.pts).map(pt) }; }),
      faixas: arr(d.faixas).map(function (f, i) { return { id: txt(f.id) || ("f" + (i + 1)), nome: txt(f.nome) || ("Faixa " + (i + 1)), tipo: f.tipo === "ferrovia" ? "ferrovia" : "rodovia", dominio: num(f.dominio, null), pts: arr(f.pts).map(pt) }; }),
      areas: arr(d.areas).map(function (a, i) { return { id: txt(a.id) || ("a" + (i + 1)), tipo: TIPOS_AREA[a.tipo] ? a.tipo : "verde", nome: txt(a.nome) || ("Área " + (i + 1)), pts: arr(a.pts).map(pt) }; }),
      ruas: arr(d.ruas).map(function (r, i) { return { eixoId: txt(r.eixoId), nome: txt(r.nome), secaoId: txt(r.secaoId), largura: num(r.largura, null) }; }),
      urbanaConsolidada: d.urbanaConsolidada === true,
      declividade: { ativa: !(d.declividade && d.declividade.ativa === false), limite: num(d.declividade && d.declividade.limite, 30), ilhaMin: num(d.declividade && d.declividade.ilhaMin, 100) },
      parcelamento: { modo: P.modo === "numero" ? "numero" : "frente", frente: num(P.frente, null), prof: num(P.prof, null), n: num(P.n, null) },
      municipio: m
    };
  }

  /* ---------- rumo e distância de cada lado ---------- */
  function ladosDe(p, norte) {
    var X = EX(), out = [], n = p.length, i;
    for (i = 0; i < n; i++) {
      var a = p[i], b = p[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz), az = Math.atan2(dx, -dz); if (az < 0) az += 2 * Math.PI;
      var g = ((az * 180 / Math.PI + num(norte, 0)) % 360 + 360) % 360;
      out.push({ de: i + 1, para: (i + 1) % n + 1, dist: r2(L), distExata: L, azimute: g, az: X ? X.azTxt(az, norte) : fm(g, 4), rumo: X ? X.rumoTxt(az, norte) : "" });
    }
    return out;
  }

  /* ---------- cadeias de frente (lados rotulados "via", seguidos, sem curva de mais de 20°) ---------- */
  function giroEntre(a0, a1, b0, b1) {
    var d1 = Math.atan2(a1[1] - a0[1], a1[0] - a0[0]), d2 = Math.atan2(b1[1] - b0[1], b1[0] - b0[0]), g = d2 - d1;
    while (g > Math.PI) g -= 2 * Math.PI; while (g < -Math.PI) g += 2 * Math.PI;
    return Math.abs(g) * 180 / Math.PI;
  }
  function cadeiasDeFrente(an, rotulo, giroMax) {
    rotulo = rotulo || "via"; giroMax = giroMax == null ? 20 : giroMax;
    var p = an.p, t = an.t, n = p.length, i, ini = [], cad = [];
    function eh(i) { return t[(i + n) % n] === rotulo; }
    function quebra(i) { return !eh(i - 1) || giroEntre(p[(i - 1 + n) % n], p[i], p[i], p[(i + 1) % n]) > giroMax; }
    for (i = 0; i < n; i++) if (eh(i) && quebra(i)) ini.push(i);
    if (!ini.length && n && eh(0)) ini.push(0);
    ini.forEach(function (i0) {
      var pts = [p[i0].slice()], k = i0, comp = 0, guarda = 0;
      while (guarda++ <= n) {
        var a = p[k % n], b = p[(k + 1) % n]; pts.push(b.slice()); comp += Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2));
        var prox = (k + 1) % n;
        if (!eh(prox) || prox === i0 || giroEntre(a, b, b, p[(prox + 1) % n]) > giroMax) break;
        k++;
      }
      var antes = (i0 - 1 + n) % n, depois = (k + 1) % n;
      cad.push({ pts: pts, comp: comp, i0: i0, iN: k % n, cantoIni: eh(antes), cantoFim: eh(depois) });
    });
    return cad;
  }
  function ponto2(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  /* ponto e normal (à esquerda do sentido, que é para dentro da quadra) a s metros do início da cadeia */
  function emCadeia(cad, s) {
    var P = cad.pts, acc = 0, i;
    for (i = 0; i + 1 < P.length; i++) {
      var dx = P[i + 1][0] - P[i][0], dz = P[i + 1][1] - P[i][1], L = Math.sqrt(dx * dx + dz * dz);
      if (s <= acc + L + 1e-9 || i + 2 === P.length) { var t = L > 0 ? Math.max(0, Math.min(1, (s - acc) / L)) : 0; return { p: ponto2(P[i], P[i + 1], t), n: [-dz / L, dx / L], i: i }; }
      acc += L;
    }
    return null;
  }
  /* o pedaço da cadeia entre s0 e s1 e o desvio para dentro, a prof metros: polígono (a faixa que vira o lote) */
  function celulaDe(cad, s0, s1, prof) {
    var P = cad.pts, acc = [0], i, a = emCadeia(cad, s0), b = emCadeia(cad, s1), frente = [a], nor = [a.n];
    for (i = 1; i < P.length; i++) acc.push(acc[i - 1] + Math.sqrt(Math.pow(P[i][0] - P[i - 1][0], 2) + Math.pow(P[i][1] - P[i - 1][1], 2)));
    for (i = 1; i + 1 < P.length; i++) {
      if (acc[i] > s0 + 1e-9 && acc[i] < s1 - 1e-9) {
        var d1 = [P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]], d2 = [P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]], l1 = Math.sqrt(d1[0] * d1[0] + d1[1] * d1[1]), l2 = Math.sqrt(d2[0] * d2[0] + d2[1] * d2[1]);
        var n1 = [-d1[1] / l1, d1[0] / l1], n2 = [-d2[1] / l2, d2[0] / l2], bx = n1[0] + n2[0], bz = n1[1] + n2[1], lb = Math.sqrt(bx * bx + bz * bz) || 1, cos = Math.max(0.5, lb / 2);
        frente.push(P[i].slice()); nor.push([bx / lb / cos, bz / lb / cos]);
      }
    }
    frente.push(b); nor.push(b.n);
    var anel = frente.map(function (q) { return q.p || q; });
    var fundo = [], k;
    for (k = frente.length - 1; k >= 0; k--) { var q = frente[k].p || frente[k], nn = nor[k]; fundo.push([q[0] + nn[0] * prof, q[1] + nn[1] * prof]); }
    return anel.concat(fundo);
  }

  /* ---------- lote: medidas e verificação ---------- */
  /* `ger` = a cadeia de frente da QUADRA em que o lote foi gerado: a frente do lote (e o mínimo de 5 m) é o que ele tem NESSA cadeia, não o lado maior — o lote de esquina
     tem outro lado na rua transversal, que não é a frente que o parcelamento lhe deu. Sem `ger` (lote avulso) vale a maior cadeia. */
  function medirLote(an, G, ger) {
    var cad = cadeiasDeFrente(an, "via", 20).filter(function (c) { return c.comp >= 1; }).sort(function (a, b) { return b.comp - a.comp; });
    var area = G.areaPts(an.p), per = G.perimetroPts(an.p), frente = cad.length ? cad[0].comp : 0;
    if (ger && ger.pts && cad.length) {
      var soma = 0, n = an.p.length, i;
      for (i = 0; i < n; i++) {
        if (an.t[i] !== "via") continue;
        var a = an.p[i], b = an.p[(i + 1) % n], mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
        if (G.distPolilinha(mx, mz, ger.pts) < 1e-3) soma += Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2));
      }
      frente = soma;
    }
    return { area: area, perimetro: per, frente: frente, nFrentes: cad.length, esquina: cad.length >= 2, fundoMedio: frente > 0 ? area / frente : 0 };
  }
  function verificarLote(l, min) {
    var motivos = [];
    if (l.frente <= 0) motivos.push("sem frente para via pública (nenhum lado dá para a rua)");
    if (l.area + 1e-9 < min.area) motivos.push("área de " + fm(l.area, 2) + " m² abaixo do mínimo de " + fm(min.area, 2) + " m² (" + min.fonteArea + ")");
    if (l.frente > 0 && l.frente + 1e-9 < min.frente) motivos.push("frente de " + fm(l.frente, 2) + " m abaixo do mínimo de " + fm(min.frente, 2) + " m (" + min.fonteFrente + ")");
    return motivos;
  }
  function minimos(m) {
    var a = MIN_FEDERAL.area, f = MIN_FEDERAL.frente, fa = "Lei 6.766/1979, art. 4º, II", ff = "Lei 6.766/1979, art. 4º, II";
    if (fin(m.loteMinM2) && m.loteMinM2 > a) { a = m.loteMinM2; fa = "mínimo do município"; }
    if (fin(m.frenteMinM) && m.frenteMinM > f) { f = m.frenteMinM; ff = "mínimo do município"; }
    return { area: a, frente: f, fonteArea: fa, fonteFrente: ff };
  }

  /* ---------- dividir uma quadra em lotes ---------- */
  function dividirQuadra(quadra, par, G, minimo, acrescimoEsquina) {
    var rem = quadra.regiao, lotes = [], cads = [];
    var contorno = quadra.regiao.filter(function (a) { return G.areaPts(a.p) > 0; });
    contorno.forEach(function (a) { cadeiasDeFrente(a, "via", 20).forEach(function (c) { if (c.comp >= 1) cads.push(c); }); });
    cads.sort(function (a, b) { return b.comp - a.comp; });
    if (!(par.prof > 0) || (par.modo === "frente" && !(par.frente > 0)) || (par.modo === "numero" && !(par.n > 0)) || !cads.length) return { lotes: [], resto: rem };
    var soma = cads.reduce(function (s, c) { return s + c.comp; }, 0);
    cads.forEach(function (c) {
      var n = par.modo === "numero" ? Math.max(1, Math.round(par.n * c.comp / soma)) : Math.max(1, Math.round(c.comp / par.frente)), w = [], i;
      var acr = fin(acrescimoEsquina) && acrescimoEsquina > 0 ? acrescimoEsquina : 0, base = c.comp / n, nc = (c.cantoIni ? 1 : 0) + (c.cantoFim ? 1 : 0);
      if (acr > 0 && nc > 0 && n > nc) { var nb = (c.comp - nc * (base + acr)) / (n - nc); for (i = 0; i < n; i++) w.push((i === 0 && c.cantoIni) || (i === n - 1 && c.cantoFim) ? base + acr : nb); }
      else for (i = 0; i < n; i++) w.push(base);
      var s0 = 0;
      for (i = 0; i < n; i++) {
        var s1 = i === n - 1 ? c.comp : s0 + w[i], cel = G.regiao(celulaDe(c, s0, s1, par.prof), "");
        s0 = s1;
        if (!cel.length) continue;
        var parte = G.intersecao(rem, cel).filter(function (a) { return G.areaPts(a.p) > 1e-6; });
        if (!parte.length) continue;
        parte.sort(function (a, b) { return G.areaPts(b.p) - G.areaPts(a.p); });
        var an = parte[0], ar = G.areaPts(an.p);
        if (ar < 0.5) continue;
        lotes.push({ anel: an, ordem: lotes.length, cadeia: c });
        rem = G.diferenca(rem, [an]);
      }
    });
    return { lotes: lotes, resto: rem };
  }

  /* prolonga a 1ª e a última perna da linha (curso, rodovia) em `m` metros quando a ponta está FORA da gleba ou sobre a divisa: o curso continua para além do desenho e a
     faixa de uma saída OBLÍQUA tem de cobrir o canto; o recorte pela gleba limpa o excesso. Ponta DENTRO da gleba fica como está (o curso acaba ali). `nasce` = o 1º ponto é a
     nascente: ali a ponta não é prolongada (o raio de 50 m é somado à parte). */
  function prolongar(pp, m, fechado, G0, G, nasce) {
    var P = pp.map(function (q) { return [q[0], q[1]]; }), n = P.length;
    if (n < 2 || !(m > 0)) return P;
    function livre(q) { return !(G.contem(G0, q[0], q[1]) && G.distPolilinha(q[0], q[1], fechado) > 0.5); }
    function alem(a, b) { var dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz); return L > 1e-9 ? [b[0] + dx / L * m, b[1] + dz / L * m] : null; }
    var fim = livre(P[n - 1]) ? alem(P[n - 2], P[n - 1]) : null, ini = !nasce && livre(P[0]) ? alem(P[1], P[0]) : null;
    P.capFim = !fim; P.capIni = !ini;   /* ponta que ficou DENTRO da gleba: a faixa fecha com meio círculo (lado seguro: nunca mais curta que a lei) */
    if (fim) P.push(fim);
    if (ini) P.unshift(ini);
    return P;
  }
  /* círculo de raio r CIRCUNSCRITO (128 lados: nunca menor que o raio da lei) */
  function circulo(c, r, tag, G) {
    var n = 128, R = r / Math.cos(Math.PI / n), P = [], i;
    for (i = 0; i < n; i++) P.push([c[0] + R * Math.cos(2 * Math.PI * i / n), c[1] + R * Math.sin(2 * Math.PI * i / n)]);
    return G.regiao(P, tag);
  }

  /* ---------- a conta toda ---------- */
  /* ctx = { eixos: { id: { nome, pts:[{x,z}] } }, secoes: { id: { largura, nome } }, declividade: { tris:[[[x,z],[x,z],[x,z]]…], pct:[…] } | { S } , anguloNorte } */
  function calcular(defIn, ctx) {
    var G = GR(), d = normalizar(defIn), c = ctx || {}, avisos = [], pend = [];
    var out = { ok: false, def: d, avisos: avisos, pendencias: pend, fontes: [], leis: LEIS, norte: num(c.anguloNorte, 0) };
    if (!G) { out.motivo = "O motor de geometria (js/infloteregiao.js) não carregou."; return out; }
    if (d.gleba.length < 3) { out.motivo = "Desenhe a gleba (polígono com 3 vértices ou mais) ou traga a divisa do terreno."; return out; }
    var gp = d.gleba.map(function (q) { return [q.x, q.z]; }), G0 = G.regiao(gp, "gleba");
    if (seCruza(gp)) { out.motivo = "O contorno da gleba se cruza: redesenhe sem cruzar as linhas."; return out; }   /* antes da área: a gravata simétrica tem área ZERO e a mensagem certa é a do cruzamento */
    if (!G0.length) { out.motivo = "A gleba tem área nula."; return out; }
    var A0 = G.area(G0), mun = d.municipio, min = minimos(mun);
    out.gleba = { anel: G0[0], area: A0, perimetro: G.perimetro(G0), lados: ladosDe(G0[0].p, out.norte), vertices: G0[0].p.length };

    /* 1. leito, APP e faixa não edificável de curso d'água / rodovia / ferrovia */
    var fechado = G0[0].p.concat([G0[0].p[0]]);
    var leitoL = [], domL = [], appL = [], faixaL = [], restr = [];
    d.cursos.forEach(function (cu) {
      if (cu.pts.length < 2) return;
      var pp0 = G.simplificar(cu.pts.map(function (q) { return [q.x, q.z]; }), 0.05);
      if (cu.regime === "efemero") { avisos.push(cu.nome + ": curso EFÊMERO não gera APP (Lei 12.651, art. 4º, I: só perenes e intermitentes) — nada foi descontado."); restr.push({ id: cu.id, nome: cu.nome, tipo: "app", descontado: false, fonte: FONTES.app }); return; }
      var largura = cu.largura, fa = faixaAppComBorda(largura), urb = d.urbanaConsolidada && fin(mun.faixaMarginalUrbana) && mun.faixaMarginalUrbana >= 0, w, fonte, cat;
      if (!fa) { pend.push(cu.nome + ": largura do curso d'água não informada — usada a faixa MÍNIMA da lei (30 m, alínea a). Informe a largura: se o curso tiver 10 m ou mais a faixa é maior."); largura = 0; fa = faixaApp(1); }
      if (urb) { w = mun.faixaMarginalUrbana; fonte = FONTES.appUrbana; cat = "faixa"; }
      else { w = fa.m; fonte = FONTES.app + " — " + fa.regra + ": " + fa.m + " m"; cat = "app"; }
      if (d.urbanaConsolidada && !urb) pend.push("Área urbana consolidada marcada, mas a faixa marginal do município não foi informada: vale a APP do Código Florestal (" + fa.m + " m). Informe o parâmetro do município (Lei 12.651, art. 4º, §10).");
      var meia = (largura || 0) / 2 + w, nasce = cu.nasce === true && cu.regime === "perene";
      if (cu.nasce === true && !nasce) avisos.push(cu.nome + ": só nascente PERENE gera o raio de 50 m (Lei 12.651, art. 4º, IV); o curso é intermitente — nascente ignorada.");
      var pp = prolongar(pp0, meia, fechado, G0, G, nasce);
      var alvo = appL_ou_faixa(cat), cap = [pp.capIni ? pp[0] : null, pp.capFim ? pp[pp.length - 1] : null];
      alvo.push(G.buffer(pp, meia, { tag: cat, juncao: "redondo" }));
      if (largura > 0) leitoL.push(G.buffer(pp, largura / 2, { tag: "leito", juncao: "redondo" }));
      cap.forEach(function (q) { if (q) { alvo.push(circulo(q, meia, cat, G)); if (largura > 0) leitoL.push(circulo(q, largura / 2, "leito", G)); } });
      if (nasce) { appL.push(circulo(pp0[0], 50, "app", G)); restr.push({ id: cu.id + "-nasc", nome: cu.nome + " (nascente)", tipo: "app", raio: 50, descontado: true, fonte: FONTES.nascente }); }
      restr.push({ id: cu.id, nome: cu.nome, tipo: cat, largura: largura, faixa: w, meia: meia, fonte: fonte, descontado: true, regime: cu.regime, regra: fa.regra });
    });
    function appL_ou_faixa(cat) { return cat === "app" ? appL : faixaL; }
    d.areas.filter(function (a) { return a.tipo === "app"; }).forEach(function (a) { var r = G.regiao(a.pts.map(function (q) { return [q.x, q.z]; }), "app"); if (r.length) { appL.push(r); restr.push({ id: a.id, nome: a.nome, tipo: "app", descontado: true, fonte: "polígono de APP desenhado (a fonte é da pessoa que o desenhou)" }); } });
    d.faixas.forEach(function (f) {
      if (f.pts.length < 2) return;
      var dom = f.dominio, ferr = f.tipo === "ferrovia", w = 15, fonte = ferr ? FONTES.ferrovia : FONTES.rodovia;
      if (!fin(dom) || dom < 0) { pend.push(f.nome + ": largura da faixa de domínio não informada — a faixa não edificável foi medida a partir do EIXO. Informe a faixa de domínio."); dom = 0; }
      if (!ferr && fin(mun.reducaoRodovia)) { if (mun.reducaoRodovia >= 5 && mun.reducaoRodovia <= 15) { w = mun.reducaoRodovia; fonte += " — reduzida pelo município para " + fm(w, 2) + " m"; } else pend.push("Redução de rodovia fora do intervalo da lei (5 a 15 m): ignorada, vale 15 m."); }
      /* ⚠ a faixa NÃO EDIFICÁVEL é de 15 m de cada lado DA FAIXA DE DOMÍNIO (Lei 6.766, art. 4º, III e III-A): o domínio é do órgão (linha própria no quadro) e a faixa começa na borda dele */
      var pp = prolongar(G.simplificar(f.pts.map(function (q) { return [q.x, q.z]; }), 0.05), dom / 2 + w, fechado, G0, G, false);
      if (dom > 0) domL.push(G.buffer(pp, dom / 2, { tag: "dominio", juncao: "redondo" }));
      faixaL.push(G.buffer(pp, dom / 2 + w, { tag: "faixa", juncao: "redondo" })); restr.push({ id: f.id, nome: f.nome, tipo: "faixa", faixa: w, dominio: dom, meia: dom / 2 + w, fonte: fonte, descontado: true });
    });
    var LEITOr = G.uniaoLista(leitoL), DOMr = G.uniaoLista(domL), APPr = G.uniaoLista(appL), FXr = G.uniaoLista(faixaL);
    /* cada parcela é medida por INTERSEÇÃO com o que sobrou (conta independente da subtração): se a geometria perder um anel, a soma deixa de fechar */
    var leito_r = G.intersecao(G0, LEITOr), R0 = G.diferenca(G0, LEITOr), areaLeito = G.area(leito_r);
    var dom_r = G.intersecao(R0, DOMr), R0b = G.diferenca(R0, DOMr), areaDom = G.area(dom_r);
    if (areaDom > 0.01) avisos.push("A faixa de domínio (" + fm(areaDom, 2) + " m²) está DENTRO da gleba desenhada: ela é do órgão (DNIT, DER, concessionária) e normalmente não faz parte da matrícula. Confira a gleba; se ela já exclui o domínio, apague a faixa de domínio daqui e informe só a não edificável.");
    var app_r = G.intersecao(R0b, APPr), R1 = G.diferenca(R0b, APPr), areaAPP = G.area(app_r);
    var fx_r = G.intersecao(R1, FXr), R2 = G.diferenca(R1, FXr), areaFaixa = G.area(fx_r);

    /* 2. declividade ≥ limite */
    var DEC = null, R3 = R2, areaDecl = 0, dec_r = [], declInfo = { verificada: false };
    if (d.declividade.ativa) {
      var dc = c.declividade;
      if (dc && arr(dc.tris).length) {
        var lim = d.declividade.limite, tri = [], k;
        for (k = 0; k < dc.tris.length; k++) if (dc.pct[k] >= lim - 1e-9) tri.push(dc.tris[k]);
        var todos = G.deTriangulos(tri, "decl"), ilhas = 0, areaIlhas = 0, soltos = [];
        todos.forEach(function (a) { var ar = G.areaPts(a.p); if (ar > 0 && ar < d.declividade.ilhaMin) { ilhas++; areaIlhas += ar; soltos.push(a); } });
        /* ⚠ ilha descartada leva o SEU furo junto: um furo sem o contorno de fora subtrairia área que nunca foi tirada */
        DEC = todos.filter(function (a) { var ar = G.areaPts(a.p); if (ar > 0) return soltos.indexOf(a) < 0; return !soltos.some(function (o) { return G.contem([o], a.p[0][0], a.p[0][1]); }); });
        dec_r = G.intersecao(R2, G.uniaoLista([DEC]));
        R3 = G.diferenca(R2, DEC); areaDecl = G.area(dec_r);
        declInfo = { verificada: true, limite: lim, trianguloAcima: tri.length, triangulosTotal: dc.tris.length, ilhasIgnoradas: ilhas, areaIlhas: areaIlhas, ilhaMin: d.declividade.ilhaMin, anel: DEC };
        if (ilhas) avisos.push(ilhas + " mancha(s) isolada(s) com declividade ≥ " + lim + " % e menos de " + d.declividade.ilhaMin + " m² (soma " + fm(areaIlhas, 1) + " m²) NÃO foram descontadas da área loteável: pequenas demais para tirar um lote; o projetista decide.");
      } else pend.push("Sem superfície do terreno: a declividade ≥ " + d.declividade.limite + " % (Lei 6.766, art. 3º, parágrafo único, III) NÃO foi verificada. Importe ou crie a superfície (Terreno pelo mapa ou levantamento).");
    }

    /* 3. sistema viário */
    var corredores = [], ruasInfo = [], extraVia = [];
    d.ruas.forEach(function (r, i) {
      var eixo = c.eixos && c.eixos[r.eixoId], sec = c.secoes && c.secoes[r.secaoId], w = fin(r.largura) && r.largura > 0 ? r.largura : (sec ? sec.largura : null);
      if (!eixo || arr(eixo.pts).length < 2) { pend.push("Rua " + (r.nome || r.eixoId) + ": o eixo não existe mais ou não tem 2 pontos."); return; }
      if (!(w > 0)) { pend.push("Rua " + (r.nome || eixo.nome || r.eixoId) + ": informe a seção-tipo (ou a largura total da via)."); return; }
      var nome = r.nome || eixo.nome || ("Rua " + (i + 1)), pp = G.simplificar(eixo.pts.map(function (q) { return [q.x, q.z]; }), 0.05);
      corredores.push(G.buffer(pp, w / 2, { tag: "via", juncao: "bisel" }));
      ruasInfo.push({ eixoId: r.eixoId, nome: nome, largura: w, secao: sec ? sec.nome : "largura informada", pts: pp, comprimento: comp(pp) });
    });
    d.areas.filter(function (a) { return a.tipo === "viario"; }).forEach(function (a) { var rr = G.regiao(a.pts.map(function (q) { return [q.x, q.z]; }), "via"); if (rr.length) extraVia.push(rr); });
    var VIA = G.uniaoLista(corredores.concat(extraVia)), via_r = G.intersecao(R3, VIA), R4 = G.diferenca(R3, VIA), areaViario = G.area(via_r);
    /* rua que passa por cima de leito, APP, faixa ou declividade: a área sai do viário e é contada na restrição — o quadro diz isso, não esconde */
    var viaG = G.intersecao(G0, VIA), viaSob = { leito: G.area(G.intersecao(viaG, LEITOr)), dominio: G.area(G.intersecao(viaG, DOMr)), app: G.area(G.intersecao(viaG, G.diferenca(G.diferenca(APPr, LEITOr), DOMr))), faixa: G.area(G.intersecao(viaG, G.diferenca(G.diferenca(FXr, DOMr), G.uniaoLista([LEITOr, APPr])))), decl: DEC ? G.area(G.intersecao(viaG, G.uniaoLista([DEC]))) : 0 };
    if (viaSob.leito > 0.01 || viaSob.app > 0.01) avisos.push("Rua sobre curso d'água/APP: " + fm(viaSob.leito + viaSob.app, 2) + " m² do traçado caem no leito ou na APP e estão contados lá, NÃO no sistema viário (o % de viário do quadro não os inclui). Intervenção em APP só nos casos de utilidade pública, interesse social ou baixo impacto, com autorização do órgão ambiental (Lei 12.651/2012, art. 8º).");
    if (viaSob.decl > 0.01) avisos.push("Rua sobre declividade ≥ " + d.declividade.limite + " %: " + fm(viaSob.decl, 2) + " m² do traçado estão contados como declividade, NÃO no sistema viário (Lei 6.766/1979, art. 3º, parágrafo único, III: só com exigências específicas das autoridades).");
    if (viaSob.faixa > 0.01) avisos.push("Rua sobre faixa não edificável: " + fm(viaSob.faixa, 2) + " m² do traçado estão contados na faixa, NÃO no sistema viário.");

    /* 4. áreas públicas desenhadas */
    var pubs = [], R5 = R4, areaVerde = 0, areaInst = 0;
    ["verde", "institucional"].forEach(function (tp) {
      var L = [], inf = [];
      d.areas.filter(function (a) { return a.tipo === tp; }).forEach(function (a) {
        var r = G.regiao(a.pts.map(function (q) { return [q.x, q.z]; }), tp === "verde" ? "verde" : "inst"); if (!r.length) return;
        var dentro = G.area(G.intersecao(R5, r)), tot = G.area(r);
        inf.push({ id: a.id, nome: a.nome, area: dentro, desenhada: tot });
        if (tot - dentro > 0.01) avisos.push("Área \"" + a.nome + "\": " + fm(tot - dentro, 1) + " m² do polígono caem sobre a gleba excluída, a APP, a faixa, a declividade ou a rua e foram contados lá, não aqui.");
        L.push(r);
      });
      if (!L.length) return;
      var reg = G.uniaoLista(L), parte = G.intersecao(R5, reg), area = G.area(parte); R5 = G.diferenca(R5, reg);
      if (tp === "verde") areaVerde = area; else areaInst = area;
      pubs.push({ tipo: tp, regiao: parte, itens: inf, area: area });
    });

    /* 5. quadras */
    var aneis = R5.filter(function (a) { return G.areaPts(a.p) > 0; }), furos = R5.filter(function (a) { return G.areaPts(a.p) < 0; });
    var quadras = aneis.map(function (a) {
      var meus = furos.filter(function (f) { return G.contem([a], f.p[0][0], f.p[0][1]); });
      return { anel: a, regiao: [a].concat(meus), area: G.area([a].concat(meus)), centro: G.centroide(a.p) };
    });
    quadras.sort(function (a, b) { var ba = Math.round(a.centro[1] / 80), bb = Math.round(b.centro[1] / 80); return ba !== bb ? ba - bb : a.centro[0] - b.centro[0]; });
    quadras.forEach(function (q, i) { q.num = i + 1; q.id = "Q" + dois(i + 1); q.nome = "Quadra " + dois(i + 1); });

    /* 6. lotes */
    var todosLotes = [], resto = [], par = d.parcelamento, acr = mun.acrescimoEsquina;
    if (!(par.prof > 0) || (par.modo === "frente" ? !(par.frente > 0) : !(par.n > 0))) pend.push("Parcelamento não definido: informe a profundidade e a " + (par.modo === "frente" ? "frente-alvo" : "quantidade de lotes") + " — as quadras ficam sem lotes e a área toda vai para \"remanescente de quadra\".");
    quadras.forEach(function (q) {
      var r = dividirQuadra(q, par, G, min, acr), seq = 0;
      q.lotes = r.lotes.map(function (l) {
        seq++;
        var m = medirLote(l.anel, G, l.cadeia), lt = { id: q.id + "-L" + dois(seq), quadra: q.id, quadraNum: q.num, num: seq, anel: l.anel, area: m.area, perimetro: m.perimetro, frente: m.frente, esquina: m.esquina, nFrentes: m.nFrentes, fundoMedio: m.fundoMedio };
        lt.motivos = verificarLote(lt, min); lt.ok = lt.motivos.length === 0;
        todosLotes.push(lt); return lt;
      });
      q.resto = r.resto.filter(function (a) { return Math.abs(G.areaPts(a.p)) > 1e-6; });   /* ⚠ furo (área negativa) também fica: sem ele o remanescente contava a ilha por cima */
      q.areaLotes = q.lotes.reduce(function (s, l) { return s + l.area; }, 0); q.areaResto = G.area(q.resto);
      resto = resto.concat(q.resto);
    });
    var areaLotes = todosLotes.reduce(function (s, l) { return s + l.area; }, 0), areaResto = G.area(resto);

    /* 7. confrontantes de cada lado dos lotes */
    var idx = [];
    todosLotes.forEach(function (l) { l.anel.p.forEach(function (q, i) { idx.push({ lote: l, a: q, b: l.anel.p[(i + 1) % l.anel.p.length] }); }); });
    function nomeRua(m) {
      var melhor = null, dm = Infinity; ruasInfo.forEach(function (r) { var dd = G.distPolilinha(m[0], m[1], r.pts) - r.largura / 2; if (dd < dm) { dm = dd; melhor = r; } });
      return melhor && dm < 2 ? melhor.nome : "via pública";
    }
    todosLotes.forEach(function (l) {
      l.lados = ladosDe(l.anel.p, out.norte);
      l.lados.forEach(function (ld, i) {
        var a = l.anel.p[i], b = l.anel.p[(i + 1) % l.anel.p.length], tg = l.anel.t[i], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], cf = "";
        if (tg === "via") cf = "frente para " + nomeRua(m);
        else if (tg === "gleba") cf = "divisa da gleba (confrontante: [informar])";
        else if (tg === "app") cf = "Área de Preservação Permanente";
        else if (tg === "faixa") cf = "faixa não edificável";
        else if (tg === "decl") cf = "área de declividade igual ou superior a " + d.declividade.limite + " %";
        else if (tg === "verde") cf = "área verde / espaço livre";
        else if (tg === "inst") cf = "área institucional";
        else {
          var viz = null; idx.forEach(function (e) { if (!viz && e.lote !== l && G.distSeg(m[0], m[1], e.a, e.b) < 1e-4) viz = e.lote; });
          cf = viz ? "Lote " + dois(viz.num) + " da Quadra " + dois(viz.quadraNum) : "remanescente da quadra (área não parcelada)";
        }
        ld.confrontante = cf; ld.rotulo = tg;
      });
    });
    quadras.forEach(function (q) { q.lados = ladosDe(q.anel.p, out.norte); });

    /* 8. o quadro de áreas e o fechamento — cada linha é uma área MEDIDA (interseção, lote, remanescente); a soma é conferida com a gleba */
    var Aloteavel = A0 - areaLeito - areaDom - areaAPP - areaFaixa - areaDecl;
    var linhas = [
      { id: "gleba", nome: "Gleba (área total)", area: A0, grupo: "total" },
      { id: "leito", nome: "Curso d'água (leito)", area: areaLeito, grupo: "restricao", fonte: "a APP é medida desde a borda da calha do leito regular (Lei 12.651/2012, art. 4º, I): o leito não é APP, mas também não é lotável" },
      { id: "dominio", nome: "Faixa de domínio (área do órgão)", area: areaDom, grupo: "restricao", fonte: "faixa de domínio de rodovia/ferrovia: pertence ao órgão (a faixa não edificável de 15 m começa na borda dela)" },
      { id: "app", nome: "APP — curso d'água, nascente e polígonos de APP", area: areaAPP, grupo: "restricao", fonte: FONTES.app },
      { id: "faixa", nome: "Faixa não edificável", area: areaFaixa, grupo: "restricao", fonte: restr.some(function (r) { return r.tipo === "faixa" && /Lei 12/.test(r.fonte || ""); }) ? FONTES.appUrbana + "; " + FONTES.rodovia + "; " + FONTES.ferrovia : FONTES.rodovia + "; " + FONTES.ferrovia },
      { id: "decl", nome: "Declividade igual ou superior a " + d.declividade.limite + " %", area: areaDecl, grupo: "restricao", fonte: FONTES.decl },
      { id: "viario", nome: "Sistema viário", area: areaViario, grupo: "publica", fonte: FONTES.publicas },
      { id: "verde", nome: "Áreas verdes / espaços livres de uso público", area: areaVerde, grupo: "publica", fonte: FONTES.publicas },
      { id: "inst", nome: "Áreas institucionais (equipamentos comunitários)", area: areaInst, grupo: "publica", fonte: FONTES.comunitarios },
      { id: "lotes", nome: "Lotes (" + todosLotes.length + ")", area: areaLotes, grupo: "lotes" },
      { id: "resto", nome: "Remanescente de quadra (não parcelado)", area: areaResto, grupo: "resto" }
    ];
    var soma = linhas.reduce(function (s, l) { return l.id === "gleba" ? s : s + l.area; }, 0), tol = Math.max(0.01, A0 * 1e-7), erro = A0 - soma;
    linhas.forEach(function (l) { l.pctGleba = A0 > 0 ? 100 * l.area / A0 : 0; l.pctLoteavel = Aloteavel > 0 && l.grupo !== "restricao" && l.id !== "gleba" ? 100 * l.area / Aloteavel : null; });
    var publica = areaViario + areaVerde + areaInst;
    var cmp = comparar(mun, { gleba: A0, loteavel: Aloteavel, viario: areaViario, verde: areaVerde, inst: areaInst, publica: publica });
    var notas = ["Azimutes e rumos referidos ao norte verdadeiro, pela implantação da obra (ângulo do norte: " + fm(out.norte, 4) + "°). Vértices numerados no sentido horário (visto na planta, com o norte para cima), a partir do vértice 1.", "Distâncias e áreas medidas no plano topográfico local do modelo, sem projeção UTM e sem correção de convergência meridiana. Memorial para REGISTRO exige levantamento topográfico e georreferenciamento feitos por profissional habilitado: este memorial é de estudo/projeto."];
    out.notasTecnicas = notas;
    out.quadro = { viarioEmRestricao: viaSob, linhas: linhas, soma: soma, erro: erro, tolerancia: tol, fecha: Math.abs(erro) <= tol, areaLoteavel: Aloteavel, areaPublica: publica, comparacao: cmp, base: mun.base };
    if (!out.quadro.fecha) avisos.push("O QUADRO DE ÁREAS NÃO FECHA: sobram " + fm(erro, 4) + " m² entre a gleba e a soma das parcelas. Não emita o memorial até achar a diferença.");

    out.ok = true; out.restricoes = restr; out.declividadeInfo = declInfo; out.ruas = ruasInfo; out.quadras = quadras; out.lotes = todosLotes; out.minimos = min; out.publicas = pubs;
    out.regioes = { gleba: G0, leito: leito_r, dominio: dom_r, app: app_r, faixa: fx_r, decl: dec_r, via: via_r, loteavel: R3, resto: resto };
    out.resumo = { gleba: A0, lotes: todosLotes.length, lotesFora: todosLotes.filter(function (l) { return !l.ok; }).length, quadras: quadras.length, ruas: ruasInfo.length, comprimentoRuas: ruasInfo.reduce(function (s, r) { return s + r.comprimento; }, 0) };
    FONTES_USADAS(out, d);
    return out;
  }
  function FONTES_USADAS(out, d) {
    var f = [FONTES.lote, FONTES.publicas, FONTES.zona];
    if (d.cursos.length || d.areas.some(function (a) { return a.tipo === "app"; })) f.push(FONTES.app);
    if (d.urbanaConsolidada) f.push(FONTES.appUrbana);
    if (d.faixas.some(function (x) { return x.tipo === "rodovia"; })) f.push(FONTES.rodovia);
    if (d.faixas.some(function (x) { return x.tipo === "ferrovia"; })) f.push(FONTES.ferrovia);
    if (d.declividade.ativa) f.push(FONTES.decl);
    out.fontes = f;
  }
  function comp(pp) { var s = 0, i; for (i = 0; i + 1 < pp.length; i++) s += Math.sqrt(Math.pow(pp[i + 1][0] - pp[i][0], 2) + Math.pow(pp[i + 1][1] - pp[i][1], 2)); return s; }
  function seCruza(p) {
    function o(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    var n = p.length, i, j;
    for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
      if (Math.abs(i - j) === 1 || (i === 0 && j === n - 1)) continue;
      var a = p[i], b = p[(i + 1) % n], c = p[j], dd = p[(j + 1) % n];
      if (o(a, b, c) * o(a, b, dd) < 0 && o(c, dd, a) * o(c, dd, b) < 0) return true;
    }
    return false;
  }
  /* percentuais informados × o que o desenho deu; só compara o que a pessoa informou */
  function comparar(m, v) {
    var base = m.base === "loteavel" ? v.loteavel : v.gleba, rot = m.base === "loteavel" ? "da área loteável" : "da gleba", out = [];
    function lin(k, nome, valor, sentido) {
      var ref = m[k], pct = base > 0 ? 100 * valor / base : 0;
      if (!fin(ref)) { out.push({ k: k, nome: nome, pct: pct, ref: null, situacao: "parâmetro do município — informe", ok: null }); return; }
      var ok = sentido === "min" ? pct + 1e-9 >= ref : pct <= ref + 1e-9;
      out.push({ k: k, nome: nome, pct: pct, ref: ref, situacao: (ok ? "atende" : "NÃO ATENDE") + ": " + fm(pct, 2) + " % " + rot + (sentido === "min" ? " (mínimo " : " (máximo ") + fm(ref, 2) + " %)", ok: ok });
    }
    lin("pctAreaPublica", "Áreas públicas (viário + verde + institucional)", v.publica, "min");
    lin("pctViario", "Sistema viário", v.viario, "max");
    lin("pctVerde", "Área verde / espaço livre", v.verde, "min");
    lin("pctInstitucional", "Institucional", v.inst, "min");
    return out;
  }

  /* ---------- seção-tipo → largura total (a via inteira, com calçadas) ---------- */
  function resumoSecao(tipo) {
    var V = VS(); if (!V || !tipo) return null;
    var T = V.normalizar(tipo), total = V.larguraLado(T.ladoE) + V.larguraLado(T.lado), pista = V.larguraPista(T.ladoE) + V.larguraPista(T.lado);
    return { id: T.id, nome: T.nome, largura: r4(total), pista: r4(pista) };
  }

  var InfLote = { VERSAO: 1, LEIS: LEIS, FONTES: FONTES, MIN_FEDERAL: MIN_FEDERAL, PARAM_MUNICIPIO: PARAM_MUNICIPIO, TIPOS_AREA: TIPOS_AREA, normalizar: normalizar, calcular: calcular, faixaApp: faixaAppComBorda, ladosDe: ladosDe,
    cadeiasDeFrente: cadeiasDeFrente, celulaDe: celulaDe, dividirQuadra: dividirQuadra, medirLote: medirLote, verificarLote: verificarLote, minimos: minimos, comparar: comparar, resumoSecao: resumoSecao, seCruza: seCruza };
  global.InfLote = InfLote;
  if (typeof module !== "undefined" && module.exports) module.exports = InfLote;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
