/* =====================================================================
 * infilumcalc.js — POSTES, FOTOMETRIA PONTO A PONTO E REDE DA ILUMINAÇÃO VIÁRIA (INF-11, NativBIM Infra). Motor PURO (ES5, Node-testável), sem tela.
 *
 * 1) POSTES (postes): ao longo do eixo (A = InfEixo.calcular), com espaçamento S entre postes consecutivos (unilateral e alternada) ou entre PARES (bilateral), recuo r da borda da
 *    PISTA ao eixo do poste, braço b (projeção horizontal do braço para a pista) e altura de montagem H. Poste do lado direito: afastamento +(semipista + r); esquerdo: −(…).
 *    A luminária fica em afastamento = poste ∓ b (para dentro). Pontos a evitar (acesso de lote, árvore) vêm em `evitar` [x, z, raio]: o poste que cai dentro do raio é DESLOCADO ao longo do
 *    eixo, de 0,25 em 0,25 m, para o lado de menor deslocamento, até no máximo `maxDesloc` (padrão S/4); o aviso diz quanto. Sem saída → o poste fica e o aviso diz que conflita.
 * 2) FOTOMETRIA (calcular): E = I(γ, C) · cos θi / d²  (iluminância horizontal no ponto; d = distância luminária–ponto; cos θi = H/d). Com a luminária SEM inclinação isto é
 *    E = I(γ, C) · cos³γ / H² (a fórmula clássica ponto a ponto), γ = ângulo a partir do nadir. Soma de TODAS as luminárias. Fator de manutenção informado pela pessoa (vazio → só o inicial).
 *    CONVENÇÃO DE C (do BIM; confira com o desenho do fabricante): C0 = sentido crescente da estaca para o poste do lado ESQUERDO e C90 = direção da luminária para a pista; o poste do lado
 *    DIREITO é a mesma luminária girada 180° (C0 = sentido decrescente da estaca, C90 = para a pista). INCLINAÇÃO θ = luminária inclinada para a pista (o eixo óptico gira de θ para o lado da pista).
 *    GRADE: células de `passoGrade` m sobre a pista e a calçada de cada lado, em UM período do arranjo (entre dois postes consecutivos do meio da fila: S, ou 2S na alternada);
 *    fila curta demais → a fila toda, com aviso. Cada região devolve Emed, Emin, Emax, U0 = Emin/Emed e Emin/Emax. A cota do terreno NÃO entra (plano horizontal na altura de montagem H).
 * 3) NBR 5101: a classe de via e os valores mínimos SÓ entram com a página da norma. O exemplar não está na biblioteca: os requisitos são PREMISSA EDITÁVEL do projetista, marcada
 *    "fonte não conferida"; o resultado diz "não verificado contra a norma" mesmo quando os valores informados são atendidos.
 * 4) REDE (rede): circuitos de no máximo `maxPostes` postes, alimentados pelo 1º poste de cada um (premissa: ajustar ao ponto de entrega da concessionária); queda de tensão acumulada
 *    ΔU = k · ρ · L · I · cosφ / S por trecho, com I = (postes a jusante) · P / (V · cosφ [· √3]); k = 2 (monofásico fase-neutro) ou √3 (trifásico equilibrado); reatância desprezada
 *    (premissa declarada). Dados da concessionária (tensão, limite de queda, seção, ρ, cosφ, potência da luminária) são INFORMADOS: campo vazio → pendente, nenhum número de memória.
 * Teste: node tools/test-infilumcalc.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function IES() { return dep("InfIlumIES", "./infilumies.js"); }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  var RAD = Math.PI / 180;

  /* ---------- 1) postes ---------- */
  function semiPista(op, A) {
    var s = A && A.def && A.def.secao ? A.def.secao : (op && op.secaoEixo) || {};
    return { E: fin(num(op.larguraPistaE, NaN)) ? num(op.larguraPistaE, 0) : num(s.larguraE, 3.5), D: fin(num(op.larguraPistaD, NaN)) ? num(op.larguraPistaD, 0) : num(s.larguraD, 3.5) };
  }
  function conflito(x, z, evitar) {
    for (var i = 0; i + 2 < evitar.length; i += 3) { var dx = x - evitar[i], dz = z - evitar[i + 1]; if (Math.sqrt(dx * dx + dz * dz) < evitar[i + 2]) return i / 3 + 1; }
    return 0;
  }
  function postes(A, op) {
    var X = EX(), avisos = [], pend = [], out = [];
    if (!X || !A || !A.ok) return { ok: false, postes: [], avisos: avisos, pendencias: ["pendente: eixo da via (INF-3) não calculado."] };
    var S = num(op.espacamento, NaN), rec = num(op.recuo, NaN), H = num(op.altura, NaN), br = num(op.braco, NaN);
    if (!(S > 0)) pend.push("pendente: espaçamento entre postes.");
    if (!fin(rec)) pend.push("pendente: recuo do poste (da borda da pista ao eixo do poste).");
    if (!(H > 0)) pend.push("pendente: altura de montagem da luminária.");
    if (!fin(br) || br < 0) pend.push("pendente: projeção horizontal do braço (0 = luminária sobre o poste).");
    if (pend.length) return { ok: false, postes: [], avisos: avisos, pendencias: pend };
    var disp = op.disposicao === "bilateral" || op.disposicao === "alternada" ? op.disposicao : "unilateral", lado0 = op.lado === "D" ? "D" : "E";
    var sp = semiPista(op, A), s0 = fin(num(op.s0, NaN)) ? num(op.s0, 0) : A.def.estacaInicial, s1 = fin(num(op.s1, NaN)) ? num(op.s1, 0) : A.sFim;
    if (s1 <= s0) return { ok: false, postes: [], avisos: avisos, pendencias: ["pendente: trecho de estacas vazio (s1 ≤ s0)."] };
    var ev = arr(op.evitar), maxD = fin(num(op.maxDesloc, NaN)) ? num(op.maxDesloc, 0) : S / 4, n = 0, k, s;
    var primeiro = fin(num(op.primeiro, NaN)) ? num(op.primeiro, 0) : 0;
    for (k = 0; ; k++) {
      s = s0 + primeiro + k * S; if (s > s1 + 1e-9) break;
      var lados = disp === "bilateral" ? ["E", "D"] : (disp === "alternada" ? [(k % 2 === 0) === (lado0 === "E") ? "E" : "D"] : [lado0]);
      lados.forEach(function (ld) {
        var sg = ld === "D" ? 1 : -1, offP = sg * ((ld === "D" ? sp.D : sp.E) + rec), sx = s, desl = 0, q = X.coordenada(A, sx, offP), c = conflito(q.x, q.z, ev), passo = 0.25, d, ok = true;
        if (c) {
          ok = false;
          for (d = passo; d <= maxD + 1e-9; d += passo) {
            var cand = [sx + d, sx - d], j;
            for (j = 0; j < 2; j++) { if (cand[j] < s0 - 1e-9 || cand[j] > s1 + 1e-9) continue; var q2 = X.coordenada(A, cand[j], offP); if (!conflito(q2.x, q2.z, ev)) { sx = cand[j]; desl = sx - s; q = q2; ok = true; break; } }
            if (ok) break;
          }
          if (ok) avisos.push("Poste " + (out.length + 1) + " (estaca " + r2(s) + " m, lado " + ld + "): deslocado " + r2(desl) + " m para sair de um ponto a evitar (acesso/árvore " + c + ").");
          else avisos.push("Poste " + (out.length + 1) + " (estaca " + r2(s) + " m, lado " + ld + "): CONFLITA com o ponto a evitar " + c + " e nenhum deslocamento até " + r2(maxD) + " m resolve; mantido no lugar.");
        }
        var offL = offP - sg * br, ql = X.coordenada(A, sx, offL);
        out.push({ n: out.length + 1, s: r3(sx), sNominal: r3(s), lado: ld, x: q.x, z: q.z, lx: ql.x, lz: ql.z, az: q.az, off: offP, offL: offL, desloc: r3(desl), conflita: !ok });
        n++;
      });
      if (n > 4000) { avisos.push("Mais de 4000 postes: truncado (confira o espaçamento)."); break; }
    }
    return { ok: out.length > 0, postes: out, avisos: avisos, pendencias: pend, semiPista: sp, disposicao: disp };
  }

  /* ---------- 2) fotometria ---------- */
  /* a luminária (poste p) no ponto (qx, qz): E horizontal (lux) com a intensidade do arquivo */
  function eluminaria(fot, p, op, qx, qz, escala) {
    var I_ = IES(), X = EX(), H = num(op.altura, 0), th = num(op.inclinacao, 0) * RAD, t = X.dirDe(p.az), r = X.dirDireita(p.az);
    var esq = p.lado === "E", ax = esq ? t[0] : -t[0], az = esq ? t[1] : -t[1], bx = esq ? r[0] : -r[0], bz = esq ? r[1] : -r[1];
    var dx = qx - p.lx, dz = qz - p.lz, a = dx * ax + dz * az, b = dx * bx + dz * bz, c = -H, d2 = a * a + b * b + c * c, d = Math.sqrt(d2);
    if (d < 1e-9) return 0;
    var st = Math.sin(th), ct = Math.cos(th), cosg = (b * st - c * ct) / d; if (cosg > 1) cosg = 1; if (cosg < -1) cosg = -1;
    var gama = Math.acos(cosg) / RAD, bl = b * ct + c * st, C = Math.atan2(bl, a) / RAD; if (C < 0) C += 360;
    var I = I_.candela(fot, gama, C) * (escala || 1);
    return I * (H / d) / d2;
  }
  function janelaPeriodo(P, op, disp) {
    var ss = [], i; P.forEach(function (p) { if (ss.length === 0 || Math.abs(ss[ss.length - 1] - p.sNominal) > 1e-6) ss.push(p.sNominal); });
    var passo = disp === "alternada" ? 2 : 1, avisos = [];
    if (ss.length < passo + 3) { avisos.push("Poucos postes (" + ss.length + " posições): a grade cobre a fila toda, com os efeitos de ponta."); return { a: ss[0], b: ss[ss.length - 1], avisos: avisos, periodo: false }; }
    i = Math.floor((ss.length - passo) / 2);
    return { a: ss[i], b: ss[i + passo], avisos: avisos, periodo: true };
  }
  function stats(vs) {
    if (!vs.length) return null;
    var s = 0, mn = Infinity, mx = -Infinity, i; for (i = 0; i < vs.length; i++) { s += vs[i]; if (vs[i] < mn) mn = vs[i]; if (vs[i] > mx) mx = vs[i]; }
    var med = s / vs.length; return { n: vs.length, Emed: med, Emin: mn, Emax: mx, U0: med > 0 ? mn / med : 0, Uh: mx > 0 ? mn / mx : 0 };
  }
  /* o requisito é informado: { classe, EmedMin, U0Min, fonte } */
  function verificar(est, req, rotulo) {
    var r = req || {}, em = num(r.EmedMin, NaN), u0 = num(r.U0Min, NaN), itens = [];
    if (!est) return { status: "pendente", linhas: [rotulo + ": sem pontos na grade."] };
    if (!fin(em) && !fin(u0)) return { status: "nao-verificado", linhas: [rotulo + ": NÃO VERIFICADO contra a NBR 5101 (nenhum requisito informado; a norma não está na biblioteca)."] };
    if (fin(em)) itens.push({ nome: "Emed ≥ " + r2(em) + " lx", ok: est.Emed >= em - 1e-9 });
    if (fin(u0)) itens.push({ nome: "U0 ≥ " + r2(u0), ok: est.U0 >= u0 - 1e-9 });
    var todos = itens.every(function (i) { return i.ok; });
    return { status: todos ? "atende-informado" : "nao-atende-informado", itens: itens, linhas: [rotulo + (r.classe ? " (classe " + r.classe + ")" : "") + ": " + (todos ? "atende" : "NÃO atende") + " aos valores informados — fonte NÃO conferida; NÃO VERIFICADO contra a norma."] };
  }
  function calcular(A, op, P, opc) {
    opc = opc || {};
    var X = EX(), fot = op.fot, avisos = [], pend = [];
    if (!P || !P.ok) return { ok: false, avisos: avisos, pendencias: arr(P && P.pendencias).concat(["pendente: postes não posicionados."]) };
    if (!fot || !arr(fot.cd).length) return { ok: false, postes: P, avisos: avisos, pendencias: ["pendente: arquivo fotométrico (IES/LDT) do fabricante — sem ele não há cálculo (nenhuma luminária genérica é inventada)."] };
    var passo = num(op.passoGrade, 1); if (!(passo > 0.05)) passo = 1;
    var escala = 1, fm = num(op.fm, NaN);
    if (fin(num(op.lmReal, NaN)) && num(op.lmReal, 0) > 0) { if (fin(fot.lm) && fot.lm > 0 && !fot.absoluta) escala = num(op.lmReal, 0) / fot.lm; else pend.push("pendente: fluxo informado não pôde escalar a curva (o arquivo não traz os lúmens de medição)."); }
    if (!fin(fm)) pend.push("pendente: fator de manutenção (valores MANTIDOS não calculados; saem só os INICIAIS).");
    else if (!(fm > 0 && fm <= 1)) { pend.push("pendente: fator de manutenção fora de (0, 1]."); fm = NaN; }
    var sp = P.semiPista, cE = num(op.larguraCalcE, 0), cD = num(op.larguraCalcD, 0), Lum = P.postes;
    var jan = janelaPeriodo(Lum, op, P.disposicao); avisos = avisos.concat(jan.avisos);
    var regs = [{ id: "pista", rot: "Pista", o0: -sp.E, o1: sp.D }];
    if (cE > 0) regs.push({ id: "calcE", rot: "Calçada esquerda", o0: -(sp.E + cE), o1: -sp.E });
    if (cD > 0) regs.push({ id: "calcD", rot: "Calçada direita", o0: sp.D, o1: sp.D + cD });
    var nl = Math.max(1, Math.round((jan.b - jan.a) / passo)), dl = (jan.b - jan.a) / nl, grade = [];
    regs.forEach(function (rg) {
      var no = Math.max(1, Math.round((rg.o1 - rg.o0) / passo)), dof = (rg.o1 - rg.o0) / no, vs = [], i, j, cel = [];
      for (i = 0; i < nl; i++) for (j = 0; j < no; j++) {
        var s = jan.a + (i + 0.5) * dl, off = rg.o0 + (j + 0.5) * dof, q = X.coordenada(A, s, off), E = 0, k;
        for (k = 0; k < Lum.length; k++) E += eluminaria(fot, Lum[k], op, q.x, q.z, escala);
        vs.push(E); cel.push({ s: s, off: off, x: q.x, z: q.z, E: E });
      }
      var est = stats(vs), em = null;
      if (est && fin(fm)) em = { Emed: est.Emed * fm, Emin: est.Emin * fm, Emax: est.Emax * fm, U0: est.U0, Uh: est.Uh };
      grade.push({ id: rg.id, rotulo: rg.rot, o0: rg.o0, o1: rg.o1, nl: nl, no: no, dl: dl, dof: dof, celulas: cel, ini: est, mantido: em });
    });
    var verPista = verificar(grade[0].mantido || grade[0].ini, op.requisito, "Pista" + (grade[0].mantido ? " (mantido)" : " (inicial: sem fator de manutenção)"));
    var verCalcE = null, verCalcD = null;
    grade.forEach(function (g) {
      if (g.id === "calcE") verCalcE = verificar(g.mantido || g.ini, op.reqCalcada, g.rotulo);
      if (g.id === "calcD") verCalcD = verificar(g.mantido || g.ini, op.reqCalcada, g.rotulo);
    });
    /* "calcada" = a pior das calçadas (compatibilidade); cada lado tem a sua verificação (calcE, calcD) */
    var PESO = { "nao-atende-informado": 3, "pendente": 2, "nao-verificado": 1, "atende-informado": 0 };
    var verCalc = verCalcE && verCalcD ? (PESO[verCalcD.status] > PESO[verCalcE.status] ? verCalcD : verCalcE) : (verCalcE || verCalcD);
    avisos.push("A iluminância é calculada no plano horizontal ao nível do terreno plano sob a luminária (cotas do terreno e do greide não entram).");
    return { ok: true, janela: { a: jan.a, b: jan.b, periodo: jan.periodo }, grade: grade, fm: fin(fm) ? fm : null, escala: escala, verificacao: { pista: verPista, calcada: verCalc, calcE: verCalcE, calcD: verCalcD }, avisos: avisos, pendencias: pend, normaConferida: false };
  }

  /* ---------- 4) rede ---------- */
  function rede(P, op, fot) {
    var rd = op.rede || {}, pend = [], avisos = [], V = num(rd.V, NaN), fp = num(rd.fp, NaN), S = num(rd.secao, NaN), rho = num(rd.rho, NaN), Pw = num(rd.potencia, NaN), maxP = Math.round(num(rd.maxPostes, NaN)), fases = rd.fases === "3" ? 3 : 1, lim = num(rd.quedaMax, NaN);
    if (!fin(Pw) && fot && fin(fot.pot)) { Pw = fot.pot; avisos.push("Potência por luminária = " + r2(Pw) + " W lida do arquivo fotométrico (potência de entrada); confirme com o fabricante."); }
    if (!(Pw > 0)) pend.push("pendente: potência por luminária (W), informada pela pessoa ou lida do arquivo.");
    if (!(V > 0)) pend.push("pendente: tensão (V) da concessionária (fase-neutro no monofásico; entre fases no trifásico).");
    if (!(fp > 0 && fp <= 1)) pend.push("pendente: fator de potência da luminária+reator/driver.");
    if (!(S > 0)) pend.push("pendente: seção do condutor (mm²).");
    if (!(rho > 0)) pend.push("pendente: resistividade do condutor (Ω·mm²/m) na temperatura de projeto.");
    if (!(maxP >= 1)) pend.push("pendente: número máximo de postes por circuito (o limite da concessionária).");
    if (!P || !P.ok) return { ok: false, circuitos: [], pendencias: pend.concat(["pendente: postes."]), avisos: avisos };
    var ordem = P.postes.slice().sort(function (a, b) { return a.sNominal - b.sNominal || (a.lado < b.lado ? -1 : 1); }), porLado = { E: [], D: [] }, nf = fases === 3 ? 4 : 2, subt = rd.tipo !== "aerea";
    var cabo = 0, eletro = 0, circuitos = [], i, c = null, tot = ordem.length;
    var dados = pend.length === 0, k = fases === 3 ? Math.sqrt(3) : 2, I1 = dados ? Pw / (V * fp * (fases === 3 ? Math.sqrt(3) : 1)) : NaN;
    var gmax = maxP >= 1 ? maxP : tot;
    ordem.forEach(function (p) { porLado[p.lado === "D" ? "D" : "E"].push(p); });
    /* um circuito (ou mais, pelo limite de postes) por LADO da via: o cabo nunca atravessa a pista em zigue-zague */
    ["E", "D"].forEach(function (ld) {
    var ordL = porLado[ld];
    for (i = 0; i < ordL.length; i += gmax) {
      var grupo = ordL.slice(i, i + gmax), L = [], du = 0, tr = [], j, comp = 0;
      for (j = 0; j + 1 < grupo.length; j++) {
        var dx = grupo[j + 1].x - grupo[j].x, dz = grupo[j + 1].z - grupo[j].z, l = Math.sqrt(dx * dx + dz * dz), aval = grupo.length - 1 - j, Itr = dados ? I1 * aval : NaN, d = dados ? k * rho * l * Itr * fp / S : NaN;
        tr.push({ de: grupo[j].n, para: grupo[j + 1].n, L: l, I: Itr, dU: d }); comp += l; if (dados) du += d;
      }
      circuitos.push({ n: circuitos.length + 1, lado: ld, postes: grupo.map(function (p) { return p.n; }), trechos: tr, comprimento: comp, corrente: dados ? I1 * grupo.length : NaN, dU: dados ? du : NaN, dUpct: dados ? du / V * 100 : NaN, potenciaW: fin(Pw) ? Pw * grupo.length : NaN });
      cabo += comp * nf; if (subt) eletro += comp;
    }
    });
    circuitos.forEach(function (c0) { c0.status = !dados ? "pendente" : (fin(lim) ? (c0.dUpct <= lim + 1e-9 ? "atende-informado" : "nao-atende-informado") : "sem-limite"); });
    if (dados && !fin(lim)) pend.push("pendente: limite de queda de tensão da concessionária (%): as quedas saem calculadas, sem veredito.");
    if (porLado.E.length && porLado.D.length) avisos.push("Rede bilateral/alternada: um circuito por lado da via (premissa); cada circuito segue só os postes do seu lado, sem atravessar a pista. Se a concessionária exigir alimentação cruzada, a travessia entra à parte.");
    avisos.push("Um relé fotoelétrico por circuito (premissa); se a concessionária pedir um por luminária, ajuste a quantidade no orçamento.");
    if (!(num(op.braco, 0) > 0)) avisos.push("Braço de projeção = 0: a luminária fica direto no poste; nenhum braço entra no orçamento.");
    avisos.push("Alimentação no 1º poste de cada circuito (premissa): ajuste ao ponto de entrega da concessionária. Reatância desprezada; distâncias em linha reta entre postes (sem sobra de descida).");
    return { ok: true, circuitos: circuitos, quantitativos: { postes: tot, bracos: num(op.braco, 0) > 0 ? tot : 0, luminarias: tot, reles: circuitos.length, cabo_m: r2(cabo), eletroduto_m: r2(eletro), condutores: nf, tipo: subt ? "subterrânea" : "aérea" }, pendencias: pend, avisos: avisos, fases: fases, limite: fin(lim) ? lim : null, dados: dados };
  }

  /* ---------- quantitativos e orçamento ---------- */
  var RE_ORC = {
    poste: /^POSTE\b/, luminaria: /^(LUMIN[AÁ]RIA|REFLETOR|LUMINARIA)\b/, braco: /^(BRA[CÇ]O|SUPORTE)\b.*(ILUMINA|LUMIN)/, rele: /^REL[EÉ]\b.*(FOTO|FOTOEL)/, cabo: /^CABO DE COBRE/, eletroduto: /^ELETRODUTO\b/
  };
  function candidatos(base, re, unids) {
    return arr(base).filter(function (c) { return c && re.test(String(c.descricao || "").toUpperCase()) && unids.indexOf(String(c.unidade || "").toUpperCase()) >= 0; })
      .map(function (c) { return { codigo: String(c.codigo), descricao: String(c.descricao || ""), unidade: String(c.unidade || ""), grupo: String(c.grupo || "") }; }).sort(function (a, b) { return Number(a.codigo) - Number(b.codigo); }).slice(0, 40);
  }
  function linhasOrc(els, base) {
    var out = [];
    arr(els).forEach(function (e) {
      if (!e || !e.ok || !e.rede || !e.rede.quantitativos) return; var q = e.rede.quantitativos;
      function add(chave, desc, un, qtd, re, unids) {
        if (!(qtd > 0)) return; var cands = candidatos(base, re, unids), av = ["escolha a composição entre os candidatos da base SINAPI carregada; nada foi escolhido automaticamente"];
        if (!cands.length) av.push("pendente: sem composição SINAPI na base carregada");
        out.push({ codigo: "", medida: "iluminacao", chave: "iluminacao:" + e.id + ":" + chave, atributos: { iluminacao: e.id }, descricao: "Iluminação viária " + (e.nome || "") + ": " + desc, unidade: "", unidadeQto: un, quantidade: qtd, avisos: av, status: "pendente", candidatos: cands });
      }
      add("poste", "postes", "un", q.postes, RE_ORC.poste, ["UN"]); add("luminaria", "luminárias", "un", q.luminarias, RE_ORC.luminaria, ["UN"]); add("braco", "braços", "un", q.bracos, RE_ORC.braco, ["UN"]);
      add("rele", "relés fotoelétricos", "un", q.reles, RE_ORC.rele, ["UN"]); add("cabo", "cabo (" + q.condutores + " condutores)", "m", q.cabo_m, RE_ORC.cabo, ["M"]); add("eletroduto", "eletroduto", "m", q.eletroduto_m, RE_ORC.eletroduto, ["M"]);
    });
    return out;
  }

  var InfIlumCalc = { VERSAO: 1, postes: postes, calcular: calcular, rede: rede, eluminaria: eluminaria, verificar: verificar, stats: stats, linhasOrc: linhasOrc, semiPista: semiPista, janelaPeriodo: janelaPeriodo };
  global.InfIlumCalc = InfIlumCalc;
  if (typeof module !== "undefined" && module.exports) module.exports = InfIlumCalc;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
