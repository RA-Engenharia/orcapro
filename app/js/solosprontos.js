/* =====================================================================
 * solosprontos.js — O SOLO JÁ COM AS PROPRIEDADES (motor puro, ES5, Node-testável). 27/12/2026.
 * Pedido do Rogério: "os solos devem vir já com as configurações e propriedades; se tiver um SPT ele vai reconhecer e trazer de acordo com ele;
 * se não tiver, vai ser pelo nome escolhido pelo usuário".
 *
 *   SolosProntos.tipos()                  → [{ id, nome, grupo }] (os mesmos nomes da sondagem do programa, js/sondagem.js)
 *   SolosProntos.estados(tipo)            → [{ id, nome, N }] a compacidade (areia) ou a consistência (argila e silte argiloso)
 *   SolosProntos.porNome(tipo, estado)    → propriedades { N, gama, gsat, phi, cu, sigAdm, kv, avisos, origem: "nome" }
 *   SolosProntos.porN(tipo, N)            → idem, com o N do ensaio
 *   SolosProntos.doSPT(furo, prof, B)     → idem, com o N do bulbo (2·B abaixo da cota de apoio, mínimo 2 m) e o tipo da camada
 *     ⚠ N do bulbo = o menor entre a média (cada N limitado a 20) e o N da cota de apoio: 5, 6 e 40 dava média 17 e escondia a camada fraca
 *       sob a base (revisão de 27/12/2026). Solo orgânico ou aterro dentro do bulbo recusa a fundação rasa.
 *
 * FONTES (todas são correlação para estudo preliminar; o próprio material diz isso e a tela repete):
 *   · peso específico por N: Godoy (1972); φ = 28° + 0,4·N na areia: Godoy (1983); cu = 10·N kPa na argila: Teixeira e Godoy (1996).
 *     As três transcritas em Cintra et al. (2003), no texto de aula "Parâmetros dos solos para cálculo de fundações".
 *   · tensão admissível em kgf/cm²: N/5 (e N/7,5 na argila arenosa ou siltosa mista): Moraes (1978), no mesmo texto; N/5 também na UNIPAMPA (TCC do radier).
 *   · mola do solo kv pela tensão admissível: tabela de Morrison (1993), transcrita no TCC da UNIPAMPA.
 *   · nomes e faixas de N: js/sondagem.js (NBR 6484:2020, anexo A).
 * ⚠ Pelo NOME usa-se o MENOR N da faixa: quem não tem sondagem não pode ganhar resistência no chute.
 * ⚠ N acima de 20 não aumenta a tensão (critério do programa) e N abaixo de 5 não recebe tensão: ali a fundação rasa depende de ensaio.
 * Teste: node tools/test-solosprontos.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function r1(v) { return Math.round(v * 10) / 10; }
  var KGF = 98.0665, N_MIN = 5, N_MAX = 20;
  var IDS = ["areia", "areia_siltosa", "areia_argilosa", "areia_silto_argilosa", "silte_arenoso", "silte", "silte_argiloso", "argila_arenosa", "argila_siltosa", "argila", "aterro", "argila_organica"];
  var EST = {
    areia: [{ id: "fofa", nome: "Fofa", N: 2 }, { id: "pouco", nome: "Pouco compacta", N: 5 }, { id: "medio", nome: "Medianamente compacta", N: 9 }, { id: "compacta", nome: "Compacta", N: 19 }, { id: "muito", nome: "Muito compacta", N: 41 }],
    argila: [{ id: "muito_mole", nome: "Muito mole", N: 1 }, { id: "mole", nome: "Mole", N: 3 }, { id: "media", nome: "Média", N: 6 }, { id: "rija", nome: "Rija", N: 11 }, { id: "dura", nome: "Muito rija a dura", N: 20 }]
  };
  /* Morrison (1993): tensão admissível (kgf/cm²) → kv (kgf/cm³) */
  var KV = [[0.25, 0.65], [0.5, 1.3], [0.75, 1.75], [1, 2.2], [1.25, 2.65], [1.5, 3.1], [1.75, 3.55], [2, 4], [2.25, 4.5], [2.5, 5], [2.75, 5.5], [3, 6], [3.25, 6.5], [3.5, 7], [3.75, 7.5], [4, 8]];

  function kvDe(sigKPa) {                               /* kN/m³ */
    var s = sigKPa / KGF, i; if (!(s > 0)) return null;
    if (s <= KV[0][0]) return KV[0][1] * s / KV[0][0] * 9806.65;
    for (i = 1; i < KV.length; i++) if (s <= KV[i][0]) return (KV[i - 1][1] + (KV[i][1] - KV[i - 1][1]) * (s - KV[i - 1][0]) / (KV[i][0] - KV[i - 1][0])) * 9806.65;
    return KV[KV.length - 1][1] * 9806.65;
  }
  function tipos() { var S = dep("Sondagem", "./sondagem.js"), T = S ? S.TIPOS : {}; return IDS.filter(function (k) { return T[k]; }).map(function (k) { return { id: k, nome: T[k].nome, grupo: T[k].grupo }; }); }
  function grupoDe(tipo) { var S = dep("Sondagem", "./sondagem.js"), T = S && S.TIPOS[tipo]; return T ? T.grupo : "areia"; }
  function porN(tipo, N, origem) {
    var S = dep("Sondagem", "./sondagem.js"), T = S && S.TIPOS[tipo], g = T ? T.grupo : null, av = [], o;
    if (!T || !(Number(N) >= 0)) return { ok: false, motivo: !T ? "Tipo de solo desconhecido." : "Falta o N do SPT." };
    N = Number(N); o = { ok: true, tipo: tipo, nome: T.nome, grupo: g, N: r1(N), estado: S.designacao(N, g), origem: origem || "N" };
    if (g === "argila") { o.gama = N <= 2 ? 13 : (N <= 5 ? 15 : (N <= 10 ? 17 : (N <= 19 ? 19 : 21))); o.gsat = o.gama; o.phi = 0; o.cu = 10 * N; }
    else { o.gama = N <= 8 ? 18 : (N <= 18 ? 19 : 20); o.gsat = o.gama + 1; o.phi = r1(28 + 0.4 * Math.min(N, 40)); o.cu = 0; }
    var div = tipo === "argila_arenosa" || tipo === "silte_argiloso" ? 7.5 : 5;
    o.sigAdm = N < N_MIN || T.organica || tipo === "aterro" ? null : r1(Math.min(N, N_MAX) / div * KGF);
    o.kv = o.sigAdm ? Math.round(kvDe(o.sigAdm) / 100) * 100 : null;
    if (T.organica) av.push("Argila orgânica não serve de apoio para fundação rasa: trocar o solo ou ir para estacas.");
    else if (tipo === "aterro") av.push("Aterro sem controle não serve de apoio para fundação rasa. Se foi compactado e ensaiado, informe a tensão admissível do laudo.");
    else if (N < N_MIN) av.push("Solo " + o.estado + " (N " + r1(N) + "): a tensão admissível depende de ensaio. Considerar estacas ou melhorar o solo.");
    if (N > N_MAX) av.push("N acima de 20: a tensão ficou limitada à de N 20.");
    o.avisos = av;
    return o;
  }
  function estados(tipo) { return EST[grupoDe(tipo)].map(function (e) { return { id: e.id, nome: e.nome, N: e.N }; }); }
  function porNome(tipo, estado) {
    var e = EST[grupoDe(tipo)].filter(function (x) { return x.id === estado; })[0]; if (!e) return { ok: false, motivo: "Escolha a compacidade ou a consistência do solo." };
    var o = porN(tipo, e.N, "nome"); if (o.ok) o.avisos.push("Solo escolhido pelo nome, sem sondagem: valores do menor N da faixa. A NBR 6122 pede investigação do terreno antes da obra."); return o;
  }
  /* furo normalizado (Sondagem.normalizar): { spt: [{ prof, N }], camadas: [{ de, ate, tipo }], na } */
  function doSPT(furo, prof, B) {
    var alt = Math.max(2, 2 * (Number(B) || 1)), S = dep("Sondagem", "./sondagem.js"), ns = arr(furo && furo.spt).filter(function (s) { return s.N != null && s.prof >= prof - 0.05 && s.prof <= prof + alt + 0.05; });
    if (!ns.length || !S) return { ok: false, motivo: "O furo não tem SPT entre " + r1(prof) + " e " + r1(prof + alt) + " m." };
    var md = ns.reduce(function (s, q) { return s + Math.min(q.N, N_MAX); }, 0) / ns.length, m = Math.min(md, ns.slice().sort(function (a, b) { return a.prof - b.prof; })[0].N), cam = arr(furo.camadas).filter(function (c) { return prof + 0.01 >= c.de && prof + 0.01 < c.ate; })[0] || arr(furo.camadas).slice(-1)[0];
    var o = porN(cam ? cam.tipo : "areia", m, "spt"); if (!o.ok) return o;
    var ruim = arr(furo.camadas).filter(function (c) { var t = S.TIPOS[c.tipo]; return c.ate > prof + 0.05 && c.de < prof + alt - 0.05 && (c.tipo === "aterro" || (t && t.organica)); })[0];
    if (ruim && o.sigAdm) { o.sigAdm = null; o.kv = null; o.avisos.push("Há " + S.TIPOS[ruim.tipo].nome.toLowerCase() + " de " + r1(ruim.de) + " a " + r1(ruim.ate) + " m, dentro do solo que recebe a carga: não serve para fundação rasa."); }
    o.furo = furo.id; o.prof = prof; o.ate = prof + alt; o.na = furo.na == null ? null : furo.na;
    /* CADA CAMADA DO BULBO TEM DE AGUENTAR O QUE CHEGA NELA (27/12/2026, revisão do cálculo): N 10, 3, 3 e 20 dava 196 kPa com um aviso de recalque, e a
       argila de N 3 estava perto da ruptura. A pressão se espalha 1 para 2 só na largura (a favor da segurança). Camada com N abaixo de 5 não tem tensão
       admissível pela fórmula: sem ensaio, não dá para usar fundação rasa em cima dela. */
    ns.forEach(function (s) {
      if (!o.sigAdm) return; var z = Math.max(0, s.prof - prof), c = arr(furo.camadas).filter(function (c) { return s.prof + 0.01 >= c.de && s.prof + 0.01 < c.ate; })[0] || cam, a = porN(c ? c.tipo : "areia", s.N, "spt"), b = Number(B) || 1;
      if (s.N < N_MIN) { o.sigAdm = null; o.kv = null; o.avisos.push("Há camada com N " + s.N + " a " + r1(s.prof) + " m, dentro do solo que recebe a carga: a tensão admissível depende de ensaio. Apoiar mais fundo, usar estacas ou informar a tensão do laudo."); return; }
      var lim = a.sigAdm ? r1(a.sigAdm * (b + z) / b) : 0; if (lim && lim < o.sigAdm) { o.sigAdm = lim; o.kv = Math.round(kvDe(lim) / 100) * 100; o.avisos.push("A tensão foi reduzida para " + String(lim).replace(".", ",") + " kPa por causa da camada com N " + s.N + " a " + r1(s.prof) + " m."); }
    });
    if (ns[ns.length - 1].prof < prof + alt - 1.05) o.avisos.push("A sondagem termina antes do fim do bulbo de pressão (" + r1(prof + alt) + " m).");
    if (o.na != null && o.na < prof + alt) o.avisos.push("Nível d'água a " + r1(o.na) + " m, dentro do solo que recebe a carga.");
    return o;
  }

  /* O SOLO ATRÁS DE UMA PAREDE: peso e ângulo de atrito efetivo para o empuxo (js/alvarrimo.js, 27/12/2026). Tabela de JOPPERT Jr. (2007, p. 99), conferida igual em
     duas transcrições (UFMA e UFU). [N até, γ natural, γ saturado (tf/m³, aqui × 10 em kN/m³), φ' (graus), c' (tf/m²)]. ⚠ c' fica só para informar: o empuxo despreza a
     coesão. ⚠ φ' não é o φ do quadro de cima: aquele vale para a estaca e para o radier, sem drenagem, e em argila é zero. */
  var JOPPERT = {
    areia: [[4, 1.7, 1.8, 25, 0], [8, 1.8, 1.9, 30, 0], [18, 1.9, 2.0, 32, 0], [40, 2.0, 2.1, 35, 0], [1e9, 2.0, 2.1, 38, 0]],
    areia_argilosa: [[4, 1.7, 1.8, 25, 0], [8, 1.8, 1.9, 28, 0.5], [18, 1.9, 2.0, 30, 0.75], [1e9, 2.0, 2.1, 32, 1]],
    argila_siltosa: [[2, 1.7, 1.8, 20, 0.75], [5, 1.8, 1.9, 23, 1.5], [10, 1.9, 1.9, 24, 2], [19, 1.9, 1.9, 24, 3], [30, 2.0, 2.0, 25, 4], [1e9, 2.0, 2.0, 25, 5]],
    argila_arenosa: [[2, 1.5, 1.7, 15, 1], [5, 1.7, 1.8, 15, 2], [10, 1.8, 1.9, 18, 3.5], [19, 1.9, 1.9, 20, 5], [1e9, 2.0, 2.0, 25, 6.5]],
    organica: [[1, 1.1, 1.1, 15, 0.5], [1e9, 1.2, 1.2, 15, 1]],
    silte_arenoso: [[8, 1.8, 1.9, 25, 1.5], [18, 1.9, 2.0, 26, 2], [40, 2.0, 2.0, 27, 3], [1e9, 2.1, 2.1, 28, 5]]
  };
  var LINHA = { areia: "areia", areia_siltosa: "areia", areia_argilosa: "areia_argilosa", areia_silto_argilosa: "areia_argilosa", silte_arenoso: "silte_arenoso", silte: "silte_arenoso", silte_argiloso: "argila_siltosa", argila_siltosa: "argila_siltosa", argila: "argila_siltosa", argila_arenosa: "argila_arenosa", argila_organica: "organica", aterro: "areia_argilosa" };
  function empuxo(tipo, N) {
    var S = dep("Sondagem", "./sondagem.js"), T = S && S.TIPOS[tipo], k = LINHA[tipo], av = [], l; if (!T || !k || !(Number(N) >= 0)) return { ok: false, motivo: !T || !k ? "Escolha o tipo de solo atrás da parede." : "Falta o N do SPT." };
    N = Number(N); if (tipo === "aterro") { N = Math.min(N, 4); av.push("Aterro sem ensaio: calculado como areia argilosa fofa, que é a que mais empurra. Se for compactado e ensaiado, informe o ângulo de atrito."); }
    if (k === "silte_arenoso" && N < 5) k = "argila_siltosa";   /* a tabela não traz silte com N abaixo de 5 */
    if (T.organica) av.push("Argila orgânica atrás da parede: trocar por areia ou brita antes de reaterrar.");
    l = JOPPERT[k].filter(function (q) { return N <= q[0]; })[0]; return { ok: true, tipo: tipo, nome: T.nome, N: r1(N), estado: S.designacao(N, T.grupo), gama: r1(l[1] * 10), gsat: r1(l[2] * 10), phi: l[3], c: l[4] * 10, avisos: av };
  }
  function empuxoPorNome(tipo, estado) {
    var e = EST[grupoDe(tipo)].filter(function (x) { return x.id === estado; })[0]; if (!e) return { ok: false, motivo: "Escolha a compacidade ou a consistência do solo." };
    var o = empuxo(tipo, e.N); if (o.ok) o.avisos.push("Solo escolhido pelo nome, sem sondagem: valores do menor N da faixa."); return o;
  }
  /* o perfil do furo atrás de uma parede com h metros de terra: uma camada por solo, com o menor N dela; topo = altura acima da base da parede */
  function perfil(furo, h) {
    var out = [], av = {}, ns = arr(furo && furo.spt).filter(function (s) { return s.N != null; }), pior = null; if (!ns.length) return { ok: false, motivo: "O furo não tem SPT." };
    arr(furo.camadas).forEach(function (c) {
      var a = Math.max(0, c.de), b = Math.min(h, c.ate); if (b - a < 0.05) return; var l = ns.filter(function (s) { return s.prof >= c.de - 0.05 && s.prof < c.ate + 0.01; }), N = l.length ? Math.min.apply(null, l.map(function (s) { return s.N; })) : ns.slice().sort(function (p, q) { return Math.abs(p.prof - (a + b) / 2) - Math.abs(q.prof - (a + b) / 2); })[0].N, e = empuxo(c.tipo, N);
      if (!e.ok) { pior = e; return; } e.avisos.forEach(function (t) { av[t] = 1; }); out.push({ nome: e.nome, tipo: e.tipo, N: e.N, gama: e.gama, gsat: e.gsat, phi: e.phi, topo: Math.round((h - a) * 1000) / 1000 });
    });
    if (pior) return pior; if (!out.length) return { ok: false, motivo: "O furo não diz qual é o solo nos primeiros " + r1(h) + " m." };
    return { ok: true, furo: furo.id, camadas: out, na: furo.na != null && furo.na < h ? Math.round((h - furo.na) * 1000) / 1000 : null, avisos: Object.keys(av) };
  }

  var SolosProntos = { empuxo: empuxo, empuxoPorNome: empuxoPorNome, perfil: perfil, FONTE_EMPUXO: "JOPPERT Jr., I. Fundações e contenções de edifícios. São Paulo: PINI, 2007, p. 99, transcrito em trabalhos da UFMA e da UFU", tipos: tipos, estados: estados, porN: porN, porNome: porNome, doSPT: doSPT, kvDe: kvDe, FONTE: "Godoy (1972, 1983), Teixeira e Godoy (1996) e Moraes (1978), transcritos em Cintra et al. (2003); mola do solo de Morrison (1993)" };
  global.SolosProntos = SolosProntos;
  if (typeof module !== "undefined" && module.exports) module.exports = SolosProntos;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
