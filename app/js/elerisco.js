/* =====================================================================
 * elerisco.js — ANÁLISE DE RISCO E DE FREQUÊNCIA DE DANOS das descargas atmosféricas (28/12/2026). Motor PURO (ES5).
 * ABNT NBR 5419-2:2026. Entrada é o objeto plano da janela (chaves z1…, l_…, s_…); saída no contrato do NativCalc.
 *
 *   EleRisco.calcular(e) → R1 (vida), R3 (patrimônio cultural) e F (danos aos sistemas internos) por zona, em cada
 *                          combinação de proteção; indica a primeira que atende a todos os limites.
 *
 * ⚠ NADA é presumido em silêncio: dado essencial em branco vira pendência e NÃO sai indicação. Campo opcional em branco
 *   (blindagem, estrutura na outra ponta, patrimônio) vale "não tem", o lado desfavorável, e aparece nas premissas.
 * ⚠ A densidade NG só pode ser a do Anexo F da norma (A.1.3). O programa não embute o mapa: o usuário digita.
 * Teste: node tools/test-ele-risco.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function S() { return dep("EleSpda", "./elespda.js"); }
  function N2(item) { return "ABNT NBR 5419-2:2026, " + item; }
  function num(v) {
    var t = typeof v === "string" ? v.trim() : v;
    if (typeof t === "string" && /^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "");
    var n = typeof t === "string" ? Number(t.replace(",", ".")) : Number(t); return v != null && v !== "" && isFinite(n) ? n : NaN;
  }
  function cien(v) { return S().cien(v); }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function vazio(v) { return v == null || v === ""; }

  var ZMAX = 4;
  var RT1 = 1e-5, RT3 = 1e-4, FT_CRITICO = 0.1, FT_COMUM = 1;                       /* 5.3 Tabela 4; 7.3.4 */
  var CD = { cercada: 0.25, vizinha: 0.5, isolada: 1, morro: 2 };                    /* Tabela A.1 */
  var CI = { aerea: 1, enterrada: 0.5, malha: 0.01 };                                /* Tabela A.2 */
  var CT = { bt: 1, at: 0.2 };                                                       /* Tabela A.3 */
  var CE = { rural: 1, suburbano: 0.5, urbano: 0.1, denso: 0.01 };                   /* Tabela A.4 */
  var PTA = { nenhuma: 1, aviso: 0.1, isolacao: 0.01, solo: 0.01, natural: 0.001, restricao: 0 }; /* Tabela B.1 */
  var PTU = { nenhuma: 1, aviso: 0.1, isolacao: 0.01, restricao: 0 };                /* Tabela B.6 */
  var PB = { IV: 0.2, III: 0.1, II: 0.05, I: 0.02 };                                  /* Tabela B.2 */
  var PEB = { IV: 0.05, III: 0.05, II: 0.02, I: 0.01 };                               /* Tabela B.7 */
  var PSPD = { IV: 0.05, III: 0.05, II: 0.02, I: 0.01 };                              /* Tabela B.3 */
  var KS3 = { nenhum: 1, grandes: 0.5, medios: 0.2, pequenos: 0.01, blindado: 0.0001 }; /* Tabela B.5 */
  var UW = ["0.35", "0.5", "1", "1.5", "2.5", "4", "6"];
  /* Tabela B.8: PLD com blindagem ligada ao mesmo barramento do equipamento, por resistência da blindagem (Ω/km) */
  var PLD = { acima: [1, 1, 1, 1, 1, 1, 1], alta: [1, 1, 1, 1, 0.95, 0.9, 0.8], media: [1, 1, 0.9, 0.8, 0.6, 0.3, 0.1], baixa: [1, 0.85, 0.6, 0.4, 0.2, 0.04, 0.02] };
  /* Tabela B.9 (UW abaixo de 1 kV fica em 1) */
  var PLI = { energia: { "1": 1, "1.5": 0.6, "2.5": 0.3, "4": 0.16, "6": 0.1 }, sinal: { "1": 1, "1.5": 0.5, "2.5": 0.2, "4": 0.08, "6": 0.04 } };
  var RT_PISO = { agricola: 1e-2, marmore: 1e-3, brita: 1e-4, asfalto: 1e-5 };       /* Tabela C.3 */
  var RP = { nenhuma: 1, manual: 0.5, automatica: 0.2 };                              /* Tabela C.4 */
  var RF = { nenhum: 0, baixo: 1e-3, normal: 1e-2, alto: 1e-1, ex2: 1e-3, ex1: 1e-1, ex0: 1 }; /* Tabela C.5 */
  var HZ = { nenhum: 1, panicoBaixo: 2, panicoMedio: 5, dificil: 5, panicoAlto: 10 };  /* Tabela C.6 */
  var LF = { outro: 1e-2, industrial: 2e-2, reuniao: 5e-2, hospital: 1e-1 };          /* Tabela C.2 */
  var LF_EXPL = 1e-1, LT = 1e-2, LF3 = 1e-1;                                          /* Tabelas C.2 e C.9 */
  var LO = { nao: 0, uti: 1e-2, outro: 1e-3, explosao: 1e-1 };                        /* Tabela C.2 */
  var RS_C = { simples: 2, robusta: 1 };                                              /* Tabela C.7 */

  /* combinações avaliadas, da menor para a maior proteção; np = classe do SPDA, eb = DPS classe I na entrada,
     coord = sistema coordenado de DPS */
  var CASOS = [
    { id: "nenhum", rot: "Sem proteção" },
    { id: "eb", rot: "Só DPS classe I na entrada", eb: "IV" },
    { id: "coord", rot: "DPS classe I e DPS coordenados, sem SPDA", eb: "IV", coord: "IV" }];
  /* Figura 1, nota a: antes de pedir SPDA, testar DPS de níveis melhores (II e I) sem ele */
  ["II", "I"].forEach(function (n) {
    CASOS.push({ id: "eb" + n, rot: "Só DPS classe I na entrada, para NP " + n, eb: n });
    CASOS.push({ id: "coord" + n, rot: "DPS classe I e DPS coordenados para NP " + n + ", sem SPDA", eb: n, coord: n });
  });
  ["IV", "III", "II", "I"].forEach(function (n) {
    CASOS.push({ id: n, rot: "SPDA classe " + n + " e DPS classe I", np: n, eb: n });
    CASOS.push({ id: n + "c", rot: "SPDA classe " + n + ", DPS classe I e DPS coordenados", np: n, eb: n, coord: n });
  });

  /* -------------------------------------------------- leitura e conferência da entrada */
  function ler(entrada) {
    var e = entrada || {}, faltam = [], erros = [], o = { zonas: [] };
    function falta(t) { if (faltam.indexOf(t) < 0) faltam.push(t); }
    function pos(k, rot, min, max) {
      if (vazio(e[k])) { falta(rot); return NaN; }
      var n = num(e[k]); if (!(n > min && n < max)) erros.push(rot + ": valor fora do esperado (" + e[k] + ")"); return n;
    }
    function opcao(k, tab, rot, padrao) {
      var v = vazio(e[k]) ? padrao : String(e[k]);
      if (vazio(v)) { falta(rot); return null; }
      if (tab[v] == null) { erros.push("Opção não reconhecida em " + rot + ": " + v); return null; }
      return v;
    }
    function escolha(k, lista, rot, padrao) { var t = {}; lista.forEach(function (x) { t[x] = 1; }); return opcao(k, t, rot, padrao); }
    function opcional(k, rot, max) {
      if (vazio(e[k])) return 0;
      var n = num(e[k]); if (!(n >= 0 && n < max)) { erros.push(rot + ": valor fora do esperado (" + e[k] + ")"); return 0; } return n;
    }
    o.L = pos("L", "comprimento da edificação (m)", 0, 1e4);
    o.W = pos("W", "largura da edificação (m)", 0, 1e4);
    o.H = pos("H", "altura da edificação (m)", 0, 1000);
    o.HP = opcional("HP", "altura do topo da saliência mais alta, a partir do solo (m)", 1000);
    /* ⚠ quem digitava só a altura da antena (5 m num prédio de 10 m) não via efeito nenhum: A.2.1.3 mede do solo */
    if (o.HP > 0 && o.H > 0 && o.HP <= o.H) erros.push("A saliência é medida a partir do solo: informe a altura do topo dela (maior que " + o.H + " m) ou deixe vazio");
    o.ng = pos("ng", "densidade de descargas NG (Anexo F da norma)", 0, 100);
    o.cd = opcao("cd", CD, "posição da edificação");
    o.rs = opcao("rs", RS_C, "tipo de construção");
    o.nt = pos("nt", "número total de pessoas na edificação", 0, 1e6);
    o.wm1 = opcional("wm1", "largura da malha de blindagem da estrutura (m)", 1000);

    /* linhas */
    function linha(p, sinal) {
      var nome = sinal ? "linha de sinal" : "linha de energia";
      var tem = escolha(p + "e", ["sim", "nao"], "existe " + nome + "?");
      if (tem !== "sim") return { tem: false, sinal: sinal };
      var l = { tem: true, sinal: sinal, nome: nome };
      l.inst = opcao(p + "_inst", CI, "instalação da " + nome);
      l.amb = opcao(p + "_amb", CE, "ambiente da " + nome);
      l.ct = sinal ? "bt" : opcao(p + "_ct", CT, "tipo da linha de energia (BT ou AT com transformador)");
      l.comp = vazio(e[p + "_L"]) ? null : opcional(p + "_L", "comprimento da " + nome + " (m)", 1e6);
      l.blind = escolha(p + "_blind", sinal ? ["nenhuma", "naoLigada", "ligada", "duto", "isolante"] : ["nenhuma", "multi", "naoLigada", "ligada", "duto", "isolante"], "blindagem da " + nome);
      l.rsh = l.blind === "ligada" ? escolha(p + "_rsh", ["acima", "alta", "media", "baixa"], "resistência da blindagem da " + nome) : null;
      var adj = escolha(p + "_adj", ["nao", "sim"], "estrutura na outra ponta da " + nome, "nao");
      l.adj = adj === "sim" ? { L: pos(p + "_aL", "comprimento da estrutura na outra ponta (" + nome + ")", 0, 1e4), W: pos(p + "_aW", "largura da estrutura na outra ponta (" + nome + ")", 0, 1e4),
        H: pos(p + "_aH", "altura da estrutura na outra ponta (" + nome + ")", 0, 1000), cd: opcao(p + "_aCD", CD, "posição da estrutura na outra ponta (" + nome + ")") } : null;
      return l;
    }
    o.le = linha("l", false); o.ls = linha("s", true);
    o.mesma = o.le.tem && o.ls.tem ? escolha("mesmaRota", ["sim", "nao"], "as duas linhas seguem o mesmo caminho?") : "nao";
    var enterrada = (o.le.tem && o.le.inst === "enterrada") || (o.ls.tem && o.ls.inst === "enterrada");
    o.rho = enterrada ? pos("rho", "resistividade do solo (linha enterrada)", 0, 1e6) : NaN;

    /* zonas */
    var nz = vazio(e.nzonas) ? 1 : Math.floor(num(e.nzonas));
    if (!(nz >= 1 && nz <= ZMAX)) { erros.push("Número de zonas de 1 a " + ZMAX); nz = 1; }
    var usaE = false, usaS = false, somaNz = 0, somaCult = 0;
    for (var i = 1; i <= nz; i++) {
      var p = "z" + i, Z = "zona " + i, z = { i: i };
      z.nome = vazio(e[p + "nome"]) ? (nz === 1 ? "Edificação inteira" : "Zona " + i) : String(e[p + "nome"]);
      z.nz = vazio(e[p + "nz"]) ? (falta("pessoas na " + Z), NaN) : opcional(p + "nz", "pessoas na " + Z, 1e6);
      z.tz = vazio(e[p + "tz"]) ? (falta("horas por ano com pessoas na " + Z), NaN) : opcional(p + "tz", "horas por ano na " + Z, 8760.5);
      z.piso = opcao(p + "piso", RT_PISO, "piso ou solo da " + Z);
      z.tipo = opcao(p + "tipo", LF, "uso da " + Z);
      z.rf = opcao(p + "rf", RF, "risco de incêndio ou explosão da " + Z);
      z.expl = !!z.rf && z.rf.indexOf("ex") === 0;
      z.rp = z.expl ? "nenhuma" : opcao(p + "rp", RP, "proteção contra incêndio da " + Z);
      z.hz = opcao(p + "hz", HZ, "perigo especial da " + Z);
      z.vital = z.expl ? "explosao" : escolha(p + "vital", ["nao", "uti", "outro"], "falha de equipamento põe vida em risco na " + Z + "?");
      var patr = escolha(p + "patr", ["nao", "sim"], "patrimônio cultural na " + Z + "?");
      z.cult = patr === "sim" ? pos(p + "cult", "parte do valor da edificação que é patrimônio na " + Z + " (%)", 0, 100.5) : 0;
      z.pta = opcao(p + "pta", PTA, "proteção contra toque e passo na " + Z, "nenhuma");
      z.ptu = opcao(p + "ptu", PTU, "proteção contra toque nas linhas na " + Z, "nenhuma");
      z.sis = escolha(p + "sis", ["ambos", "energia", "sinal", "nenhum"], "sistemas internos da " + Z);
      z.temE = z.sis === "ambos" || z.sis === "energia"; z.temS = z.sis === "ambos" || z.sis === "sinal";
      usaE = usaE || z.temE; usaS = usaS || z.temS;
      z.ks3e = z.temE ? opcao(p + "ks3e", KS3, "fiação de energia da " + Z) : null;
      z.ks3s = z.temS ? opcao(p + "ks3s", KS3, "fiação de sinal da " + Z) : null;
      z.wm2 = opcional(p + "wm2", "malha de blindagem interna da " + Z + " (m)", 1000);
      if (z.temE || z.temS) {
        z.critico = escolha(p + "critico", ["sim", "nao"], "sistema crítico na " + Z + "?");
        z.expo = escolha(p + "expo", ["sim", "nao"], "equipamento exposto ao raio direto na " + Z + "?");
      }
      somaNz += z.nz || 0; somaCult += z.cult || 0;
      o.zonas.push(z);
    }
    o.uwE = usaE ? escolha("uwE", UW, "tensão suportável dos equipamentos de energia (kV)") : null;
    o.uwS = usaS ? escolha("uwS", UW, "tensão suportável dos equipamentos de sinal (kV)") : null;
    /* ⚠ pessoa fora de qualquer zona some do risco e a edificação "não precisava" de SPDA */
    if (o.nt > 0 && !faltam.length && somaNz < o.nt - 1e-9) erros.push("Faltam " + Math.round((o.nt - somaNz) * 100) / 100 + " pessoa(s) nas zonas: a soma tem de dar o total (" + o.nt + "), contando quem fica até 3 m do lado de fora");
    if (o.nt > 0 && somaNz > o.nt + 1e-9) erros.push("As zonas somam " + somaNz + " pessoas, mais que o total da edificação (" + o.nt + ")");
    if (somaCult > 100 + 1e-9) erros.push("O patrimônio cultural das zonas passa de 100% do valor da edificação");
    return { o: o, faltam: faltam, erros: erros };
  }

  /* -------------------------------------------------- Anexo A */
  function area(L, W, H, HP) {
    var a = L * W + 2 * (3 * H) * (L + W) + Math.PI * Math.pow(3 * H, 2);
    return HP > H ? Math.max(a, Math.PI * Math.pow(3 * HP, 2)) : a;      /* A.2.1.3: saliência mais alta */
  }
  function eventosLinha(l, o) {
    if (!l.tem) return null;
    var LL = l.comp == null ? 1000 : l.comp;                           /* A.4.1: desconhecido vale 1.000 m */
    var AL = 40 * LL;
    /* ⚠ nota da Tabela A.2: enterrada em solo acima de 400 Ω·m usa 0,6·√ρ·LL. Nunca deixa a área menor que a do caso base */
    if (l.inst !== "aerea" && o.rho > 400) AL = Math.max(AL, 0.6 * Math.sqrt(o.rho) * LL);
    var k = CI[l.inst] * CE[l.amb] * CT[l.ct] * 1e-6;
    var x = { LL: LL, comprimentoNorma: l.comp == null, AL: AL, NL: o.ng * AL * k, NI: o.ng * 4000 * LL * k, NDJ: 0 };
    if (l.adj) x.NDJ = o.ng * area(l.adj.L, l.adj.W, l.adj.H, 0) * CD[l.adj.cd] * CT[l.ct] * 1e-6;
    return x;
  }
  /* -------------------------------------------------- Anexo B: fatores da linha (Tabela B.4) */
  function blindagem(l) {
    if (!l.tem) return { cld: 0, cli: 0 };
    if (l.blind === "multi") return { cld: 1, cli: 0.2 };
    if (l.blind === "naoLigada") return { cld: 1, cli: l.inst === "aerea" ? 0.1 : 0.3 };
    if (l.blind === "ligada") return { cld: 1, cli: 0 };
    if (l.blind === "duto" || l.blind === "isolante") return { cld: 0, cli: 0 };
    return { cld: 1, cli: 1 };
  }
  function pld(l, uw) { return l.blind === "ligada" ? PLD[l.rsh][UW.indexOf(uw)] : 1; }
  function pli(l, uw) { var t = PLI[l.sinal ? "sinal" : "energia"]; return t[uw] != null ? t[uw] : 1; }

  /* -------------------------------------------------- um caso de proteção: riscos e frequências */
  function avaliar(caso, o, N) {
    var pb = caso.np ? PB[caso.np] : 1, peb = caso.eb ? PEB[caso.eb] : 1;
    var comp = { RA: 0, RB: 0, RC: 0, RM: 0, RU: 0, RV: 0, RW: 0, RZ: 0 }, r3 = 0, zonas = [];
    var linhas = [o.le, o.ls];
    o.zonas.forEach(function (z) {
      var base = (z.nz / o.nt) * (z.tz / 8760) * RS_C[o.rs];
      var LA = RT_PISO[z.piso] * LT * base;
      var LFz = z.expl ? LF_EXPL : LF[z.tipo];
      var LB = RP[z.rp] * RF[z.rf] * HZ[z.hz] * LFz * base;
      var LC = LO[z.vital] * base;
      var LB3 = z.cult > 0 ? RP[z.rp] * RF[z.rf] * LF3 * z.cult / 100 : 0;
      /* ⚠ Tabela B.1, nota 1 e B.3, nota 1: medidas de toque/passo e DPS coordenado só reduzem a probabilidade na
         estrutura com SPDA ou com descida natural (metálica/concreto armado) */
      var protegida = !!caso.np || z.pta === "natural";
      var PA = (protegida ? PTA[z.pta] : 1) * pb;
      var pspdC = caso.coord && protegida ? PSPD[caso.coord] : 1;
      var pspd = caso.coord ? PSPD[caso.coord] : 1;
      /* sistemas internos da zona (6.9.1.2 b: PC e PM combinados) */
      var naoC = 1, naoM = 1;
      [[z.temE, o.le, o.uwE, z.ks3e], [z.temS, o.ls, o.uwS, z.ks3s]].forEach(function (s) {
        if (!s[0]) return;
        var l = s[1], uw = s[2], ks3 = KS3[s[3]], b = blindagem(l);
        /* B.4.4: CLD da Tabela B.4 só vale para fiação interna blindada; sem blindagem, CLD = 1 */
        /* ⚠ a interface isolante não zera o PC sozinha: sem fiação interna blindada, CLD = 1 (B.4.4) */
        var cldInt = s[3] === "blindado" ? b.cld : 1;
        var ks1 = o.wm1 > 0 ? Math.min(1, 0.12 * o.wm1) : 1, ks2 = z.wm2 > 0 ? Math.min(1, 0.12 * z.wm2) : 1;
        var ks4 = Math.min(1, 1 / Number(uw));
        var pms = l.tem && l.blind === "isolante" ? 0 : Math.pow(ks1 * ks2 * ks3 * ks4, 2);
        naoC *= 1 - pspdC * cldInt; naoM *= 1 - pspd * pms;
      });
      var PC = 1 - naoC, PM = 1 - naoM;
      var zc = { RA: N.ND * PA * LA, RB: N.ND * pb * LB, RC: N.ND * PC * LC, RM: N.NM * PM * LC, RU: 0, RV: 0, RW: 0, RZ: 0 };
      var zr3 = N.ND * pb * LB3, f = { FB: 0, FC: 0, FM: 0, FV: 0, FW: 0, FZ: 0 };
      var porLinha = [];
      linhas.forEach(function (l, k) {
        if (!l.tem) return;
        var x = k ? N.ls : N.le, uw = (k ? o.uwS : o.uwE) || "1", b = blindagem(l), P_LD = pld(l, uw), NLJ = x.NL + x.NDJ;
        var PV = peb * P_LD * b.cld, noSis = k ? z.temS : z.temE;
        var q = { RU: NLJ * PTU[z.ptu] * PV * LA, RV: NLJ * PV * LB, R3V: NLJ * PV * LB3, RW: 0, RZ: 0, FV: 0, FW: 0, FZ: 0 };
        if (noSis) {
          var PW = pspd * P_LD * b.cld, PZ = pspd * pli(l, uw) * b.cli;
          q.RW = NLJ * PW * LC; q.RZ = x.NI * PZ * LC;
          q.FV = NLJ * peb; q.FW = NLJ * PW; q.FZ = x.NI * PZ;          /* Tabela 7 */
        }
        porLinha.push(q);
      });
      /* 6.4.4/6.4.5: caminhos diferentes somam; o mesmo caminho fica com o pior */
      ["RU", "RV", "R3V", "RW", "RZ", "FV", "FW", "FZ"].forEach(function (k) {
        var v = 0; porLinha.forEach(function (q) { v = o.mesma === "sim" ? Math.max(v, q[k]) : v + q[k]; });
        if (k === "R3V") zr3 += v; else if (k.charAt(0) === "R") zc[k] = v; else f[k] = v;
      });
      var F = null, FT = null;
      if (z.temE || z.temS) {
        f.FB = z.expo === "sim" ? N.ND * pb : 0; f.FC = N.ND * PC; f.FM = N.NM * PM;
        F = f.FB + f.FC + f.FM + f.FV + f.FW + f.FZ; FT = z.critico === "sim" ? FT_CRITICO : FT_COMUM;
      }
      var r1z = 0; Object.keys(comp).forEach(function (k) { comp[k] += zc[k]; r1z += zc[k]; });
      r3 += zr3;
      zonas.push({ i: z.i, nome: z.nome, comp: zc, R1: r1z, R3: zr3, F: F, FT: FT, freq: f, PC: PC, PM: PM });
    });
    var r1 = 0; Object.keys(comp).forEach(function (k) { r1 += comp[k]; });
    var temPatr = o.zonas.some(function (z) { return z.cult > 0; });
    var okF = zonas.every(function (z) { return z.F == null || z.F <= z.FT * (1 + 1e-9); });
    return { id: caso.id, rot: caso.rot, np: caso.np || null, eb: caso.eb || null, coord: caso.coord || null, comp: comp, R1: r1, R3: temPatr ? r3 : null,
      zonas: zonas, okR1: r1 <= RT1 * (1 + 1e-9), okR3: !temPatr || r3 <= RT3 * (1 + 1e-9), okF: okF,
      ok: r1 <= RT1 * (1 + 1e-9) && (!temPatr || r3 <= RT3 * (1 + 1e-9)) && okF };
  }

  function calcular(entrada) {
    var NativCalc = NC(), lido = ler(entrada), o = lido.o;
    if (lido.erros.length) return NativCalc.invalido("ele-spda-risco", lido.erros.join(". ") + ".");
    var R = NativCalc.novo("ele-spda-risco");
    if (lido.faltam.length) {
      lido.faltam.forEach(function (t) { R.pendencia("Informe: " + t + "."); });
      R.aviso("Sem esses dados não há indicação: a análise não presume valor.");
      return R.fechar({ assinatura: NativCalc.assinatura(entrada), incompleto: true, faltam: lido.faltam, casos: [] });
    }
    var N = { AD: area(o.L, o.W, o.H, o.HP), AM: 2 * 500 * (o.L + o.W) + Math.PI * 250000 };
    N.ND = o.ng * N.AD * CD[o.cd] * 1e-6; N.NM = o.ng * N.AM * 1e-6;
    N.le = eventosLinha(o.le, o); N.ls = eventosLinha(o.ls, o);
    var casos = CASOS.map(function (c) { return avaliar(c, o, N); });
    var escolhido = null; for (var i = 0; i < casos.length; i++) if (casos[i].ok) { escolhido = casos[i]; break; }
    var alvo = escolhido || casos[casos.length - 1];
    R.ver("Risco de perda de vida R1", alvo.R1 * 1e5, 1, "× 10⁻⁵/ano", { norma: N2("5.3, 5.4 e Tabela 4"), obs: alvo.rot });
    if (alvo.R3 != null) R.ver("Risco de perda de patrimônio cultural R3", alvo.R3 * 1e4, 1, "× 10⁻⁴/ano", { norma: N2("5.4 e Tabela 4"), obs: alvo.rot });
    alvo.zonas.forEach(function (z) {
      if (z.F == null) return;
      R.ver("Frequência de danos aos sistemas F: " + z.nome, z.F, z.FT, "/ano", { norma: N2("7.3"), obs: (z.FT === FT_CRITICO ? "sistema crítico, " : "sistema não crítico, ") + alvo.rot });
    });
    if (!escolhido) R.aviso("Nenhuma combinação avaliada atende. Informe o proprietário, adote a classe I com DPS coordenados (5.4.6 e 7.3.8) e estude medidas adicionais: blindagem de linhas e fiação, piso isolante, combate automático a incêndio, compartimentação em zonas.");
    else if (!escolhido.np) R.aviso(escolhido.id === "nenhum" ? "Pela análise, a edificação não precisa de SPDA nem de DPS por risco ou frequência de danos. Exigências legais ou do Corpo de Bombeiros continuam valendo." :
      "Pela análise, um SPDA completo não é necessário: " + escolhido.rot.toLowerCase() + " (Figura 1, nota a).");
    else R.aviso("Projete o SPDA classe " + escolhido.np + " na ferramenta SPDA (NBR 5419-3) e os DPS conforme a NBR 5419-4.");
    var expl = o.zonas.some(function (z) { return z.expl; });
    if (expl && (!alvo.np || alvo.np === "IV" || alvo.np === "III")) R.aviso("Há risco de explosão: se a autoridade exigir proteção, a classe mínima é a II (5.4.7).");
    if (o.zonas.some(function (z) { return z.pta === "isolacao" || z.pta === "solo" || z.ptu === "isolacao"; })) R.aviso("Isolação protege só contra tensão de toque e a malha no solo só contra tensão de passo (Tabela B.1): onde houver pessoas, cubra as duas.");
    R.premissa("Linhas consideradas", "uma de energia e uma de sinal; havendo mais linhas, avaliar cada uma (4.2.4.1, nota 1)", N2("4.2.4.1"));
    if (o.zonas.some(function (z) { return (z.temE && !o.le.tem) || (z.temS && !o.ls.tem); })) R.premissa("Sistema interno sem linha externa", "tensão suportável considerada 1 kV", "");
    if (alvo.coord) R.aviso("O DPS coordenado precisa seguir a NBR 5419-4 (seleção, coordenação e instalação).");
    if (o.wm1 > 0 || o.zonas.some(function (z) { return z.wm2 > 0; })) R.aviso("A blindagem em malha vale para laços internos afastados dela ao menos a largura da malha (B.4.12 e B.4.13).");
    R.aviso("As perdas usadas são os valores típicos do Anexo C; o projetista pode ajustar com o proprietário. Danos ao entorno e ao meio ambiente (LE) não entram.");
    R.premissa("Densidade de descargas NG", f2(o.ng) + " /km²·ano (só a do Anexo F, A.1.3)", N2("Anexo F"));
    R.premissa("Área de exposição AD / AM", Math.round(N.AD) + " / " + Math.round(N.AM) + " m²", N2("A.2 e A.3"));
    R.premissa("Eventos por ano na estrutura ND / perto NM", cien(N.ND) + " / " + cien(N.NM), N2("A.2 e A.3"));
    [["le", "Linha de energia"], ["ls", "Linha de sinal"]].forEach(function (x) {
      var n = N[x[0]];
      if (!n) { R.premissa(x[1], "não há linha externa", ""); return; }
      R.premissa(x[1], Math.round(n.LL) + " m" + (n.comprimentoNorma ? " (desconhecido: valor da norma, A.4.1)" : "") + "; NL " + cien(n.NL) + ", NI " + cien(n.NI) + (n.NDJ ? ", NDJ " + cien(n.NDJ) : ", sem estrutura na outra ponta"), N2("A.4 e A.5"));
    });
    if (o.mesma === "sim") R.premissa("Linhas no mesmo caminho", "vale a pior das duas em cada componente", N2("6.4.5 e 6.5.5"));
    if (!(o.wm1 > 0)) R.premissa("Blindagem em malha da estrutura", "não informada: nenhuma (KS1 = 1)", N2("B.4"));
    R.premissa("Riscos toleráveis", "R1 10⁻⁵/ano; R3 10⁻⁴/ano; F 0,1/ano (crítico) ou 1/ano (não crítico)", N2("Tabela 4 e 7.3.4"));
    return R.fechar({ assinatura: NativCalc.assinatura(entrada), incompleto: false, faltam: [], casos: casos, indicado: escolhido, alvo: alvo,
      AD: N.AD, AM: N.AM, ND: N.ND, NM: N.NM, linhas: { energia: N.le, sinal: N.ls }, RT1: RT1, RT3: RT3, zonas: o.zonas, e: o });
  }

  var EleRisco = { calcular: calcular, CASOS: CASOS, ZMAX: ZMAX, UW: UW };
  global.EleRisco = EleRisco;
  if (typeof module !== "undefined" && module.exports) module.exports = EleRisco;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
