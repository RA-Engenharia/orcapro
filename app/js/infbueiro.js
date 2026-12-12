/* =====================================================================
 * infbueiro.js — BUEIRO SOB A VIA: A PEÇA, A OP E OS QUANTITATIVOS (INF-13, NativBIM Infra). Motor PURO (ES5, Node-testável), sem tela.
 * A tela (janela, 3D, perfil, planta) é do js/infbueiroui.js. A hidrologia/hidráulica é do js/infbueirohid.js; a bacia, do js/infbueirobacia.js; os dados com fonte, do js/infbueirodados.js.
 *
 * A PEÇA: um bueiro tubular (BSTC/BDTC/BTTC) ou celular (BSCC/BDCC/BTCC) do álbum de projetos-tipo do DNIT (IPR-736) cruzando o eixo da via em (x, z), com a direção `ang` (montante → jusante, em planta),
 *   comprimento L e as cotas de FUNDO INTERNO de montante e de jusante. Cada boca (alas abertas a 30°, testa, soleira) é montada com as dimensões do desenho-tipo; a vala, o berço e o reaterro seguem o terreno.
 * ⚠ OS NÚMEROS DO ÁLBUM SÃO OS DA EDIÇÃO 2018 (a Emenda 3/4 que os substituiu não está no site do DNIT): tudo que sai deles carrega esse aviso. Celular: boca e caixa coletora sem quantitativo de projeto-tipo → PENDENTE.
 * ⚠ GEOMETRIA ILUSTRATIVA: o sólido 3D é montado com as dimensões do desenho (a, b, c, e, h, L). A espessura da soleira (ESP_LAJE_ILUSTRATIVA) e da ala não vêm do que foi lido: o 3D é para ver e conferir a implantação;
 *   o QUANTITATIVO de concreto e fôrma da boca sai do QUADRO do desenho-tipo, nunca da soma dos sólidos.
 * ⚠ PREMISSAS EDITÁVEIS (padrão do projetista RA, não de norma): folga lateral da vala (0,30 m cada lado) e espessura do berço sob o tubo (0,15 m): a escavação e o reaterro dependem delas. Vala de paredes verticais, sem escoramento.
 * AS OPS (prefixo inf + id; a última op de cada id vale; "…Apagar" remove — o mesmo contrato do js/infcerca.js):
 *   infBueiro       { id, nome?, x, z, ang, L, cotaMont, cotaJus, forma, tipo, dn | (B, H), keId?, nM?, TW?, HWadm?, cotaGreide?, recobrimentoMin?, folgaVala?, espBerco?, topoId?, eixoId?,
 *                     caixa?:{ B, C, H }, bacia?:{ areaKm2, L_km, H_m, exutorio:[x,z,y], contorno?:[x,z,x,z,...] (achatado) }, chuva?:{ idf:{K,a,b,c,fonte}, Tr, TrVerif? },
 *                     hid?:{ metodo, tcMetodo, K, pr, C, CN, QManual, duracaoMin, tcMinimo, distribuicao, limiteRacionalKm2, tcManual }, carga?: kN/m (carga de projeto do tubo, p/ classe NBR 8890) }
 *   infBueiroApagar { id, alvo }
 * ⚠ Este arquivo se registra no replay do BimEdit e depois põe o js/infops.js de novo no fim da fila (o infops aceita QUALQUER op inf*): uma op de bueiro malformada é descartada no sanear, a bem formada é preservada.
 * Teste: node tools/test-infbueiro.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function DD() { return dep("InfBueiroDados", "./infbueirodados.js"); }
  function HD() { return dep("InfBueiroHid", "./infbueirohid.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function r3(v) { return Math.round(v * 1e3) / 1e3; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function br(v, c) { v = Number(v); return isFinite(v) ? v.toFixed(c).replace(".", ",") : "?"; }
  var LIMITE = 256 * 1024;
  var OPS = ["infBueiro", "infBueiroApagar"];
  function ehBueiro(o) { return !!o && typeof o.op === "string" && OPS.indexOf(o.op) >= 0; }

  var PADRAO = { folgaVala: 0.30, espBerco: 0.15, nM: 0.015 };
  var FAIXA = { L: [1, 200], folgaVala: [0, 2], espBerco: [0, 0.6], nM: [0.008, 0.04], TW: [0, 50], HWadm: [0.05, 30], recobrimentoMin: [0, 10], carga: [0, 2000], folgaGreide: [0, 5] };
  var ROTULO = { L: "Comprimento do bueiro (m)", folgaVala: "Folga lateral da vala (m)", espBerco: "Espessura do berço sob o tubo (m)", nM: "n de Manning", TW: "Altura d'água de jusante TW (m)", HWadm: "HW admissível (m)", recobrimentoMin: "Recobrimento mínimo (m)", folgaGreide: "Folga da água sob o greide (m)", carga: "Carga de projeto do tubo (kN/m)" };

  /* ---------- as ops ---------- */
  function secaoOk(op) {
    var D = DD(), forma = op.forma === "celular" ? "celular" : "tubular", fam = D && (forma === "celular" ? D.CELULAR : D.TUBULAR)[op.tipo];
    if (!fam) return "tipo de bueiro desconhecido";
    if (forma === "tubular") { return fam.dn.map(D.chaveDN).indexOf(D.chaveDN(op.dn)) >= 0 ? null : "diâmetro sem projeto-tipo em " + op.tipo; }
    return fam.secoes.some(function (s) { return Math.abs(s[0] - op.B) < 1e-9 && Math.abs(s[1] - op.H) < 1e-9; }) ? null : "seção celular sem projeto-tipo em " + op.tipo;
  }
  function opBueiro(def) {
    def = def || {}; if (def.id == null) return null;
    var x = num(def.x, NaN), z = num(def.z, NaN), ang = num(def.ang, NaN), L = num(def.L, NaN), zm = num(def.cotaMont, NaN), zj = num(def.cotaJus, NaN);
    if (![x, z, ang, L, zm, zj].every(fin)) return null;
    var forma = def.forma === "celular" ? "celular" : "tubular", o = { op: "infBueiro", id: String(def.id), x: r4(x), z: r4(z), ang: r4(ang), L: r3(Math.min(FAIXA.L[1], Math.max(FAIXA.L[0], L))), cotaMont: r3(zm), cotaJus: r3(zj), forma: forma, tipo: txt(def.tipo) };
    if (forma === "tubular") o.dn = r3(num(def.dn, NaN)); else { o.B = r3(num(def.B, NaN)); o.H = r3(num(def.H, NaN)); }
    if (txt(def.nome)) o.nome = txt(def.nome).slice(0, 80);
    ["keId", "topoId", "eixoId"].forEach(function (k) { if (def[k] != null && def[k] !== "") o[k] = String(def[k]).slice(0, 120); });
    Object.keys(FAIXA).forEach(function (k) { if (k === "L") return; var v = num(def[k], NaN); if (fin(v)) o[k] = r4(Math.min(FAIXA[k][1], Math.max(FAIXA[k][0], v))); });
    var cg = num(def.cotaGreide, NaN); if (fin(cg)) o.cotaGreide = r3(cg);
    if (def.caixa && fin(num(def.caixa.B, NaN)) && fin(num(def.caixa.C, NaN)) && fin(num(def.caixa.H, NaN))) o.caixa = { B: r3(num(def.caixa.B, 0)), C: r3(num(def.caixa.C, 0)), H: r3(num(def.caixa.H, 0)) };
    if (def.bacia && fin(num(def.bacia.areaKm2, NaN))) {
      var b = def.bacia; o.bacia = { areaKm2: r4(num(b.areaKm2, 0)), L_km: r4(num(b.L_km, 0)), H_m: r3(num(b.H_m, 0)) };
      if (arr(b.exutorio).length === 3) o.bacia.exutorio = b.exutorio.map(function (v) { return r3(num(v, 0)); });
      /* ⚠ o contorno vai ACHATADO [x,z,x,z,...]: lista dentro de lista não cabe na nuvem (OrçaPRO guarda a op em lista simples). Aceita os dois formatos na entrada. */
      var cp = b.contorno, flat = [];
      if (arr(cp).length && Array.isArray(cp[0])) cp.forEach(function (p) { flat.push(r3(num(p[0], 0)), r3(num(p[1], 0))); }); else arr(cp).forEach(function (v) { flat.push(r3(num(v, 0))); });
      if (flat.length >= 6 && flat.length <= 8000 && flat.length % 2 === 0) o.bacia.contorno = flat;
    }
    if (def.chuva && def.chuva.idf) { var f = def.chuva.idf; o.chuva = { idf: { K: num(f.K, NaN), a: num(f.a, NaN), b: num(f.b, NaN), c: num(f.c, NaN), fonte: txt(f.fonte).slice(0, 200) }, Tr: num(def.chuva.Tr, NaN) }; if (fin(num(def.chuva.TrVerif, NaN))) o.chuva.TrVerif = num(def.chuva.TrVerif, 0); }
    /* tabela P x D do posto (metodologia A / chuva por tabela): ACHATADA [D(min), P(mm), D, P, ...], lista simples (a nuvem não aceita lista dentro de lista) */
    if (def.chuva && arr(def.chuva.tabela).length >= 4 && arr(def.chuva.tabela).length <= 200 && arr(def.chuva.tabela).length % 2 === 0) { var tb = arr(def.chuva.tabela).map(function (v) { return num(v, NaN); }); if (tb.every(fin)) { o.chuva = o.chuva || { Tr: num(def.chuva.Tr, NaN) }; o.chuva.tabela = tb.map(function (v) { return r3(v); }); if (!o.chuva.idf) o.chuva.idf = { K: NaN, a: NaN, b: NaN, c: NaN, fonte: "" }; } }
    if (def.hid && typeof def.hid === "object") { o.hid = {}; ["metodo", "tcMetodo", "metodoHut"].forEach(function (k) { if (def.hid[k]) o.hid[k] = String(def.hid[k]).slice(0, 30); });
      ["K", "pr", "C", "CN", "QManual", "duracaoMin", "tcMinimo", "limiteRacionalKm2", "tcManual", "duMin", "tpcMin", "pmMmH", "intensidadeMmH", "duracaoChuvaMin"].forEach(function (k) { var v = num(def.hid[k], NaN); if (fin(v)) o.hid[k] = v; });
      /* ⚠ o fator de distribuição n = A^-0,10 só vale se o projetista LIGAR (padrão desligado: os exemplos do manual não o aplicam) */
      if (def.hid.distribuicao === true) o.hid.distribuicao = true; }
    return o;
  }
  function opApagar(id) { return { op: "infBueiroApagar", id: "ap" + String(id) + "-" + Date.now().toString(36), alvo: String(id) }; }
  function valida(o) {
    if (!ehBueiro(o)) return undefined;
    var n; try { n = JSON.stringify(o).length; } catch (e) { return false; }
    if (n > LIMITE || o.id == null) return false;
    if (o.op === "infBueiroApagar") return o.alvo != null;
    if (![o.x, o.z, o.ang, o.L, o.cotaMont, o.cotaJus].every(fin) || Math.abs(o.x) > 1e6 || Math.abs(o.z) > 1e6) return false;
    if (o.L < FAIXA.L[0] || o.L > FAIXA.L[1]) return false;
    if (o.forma !== "tubular" && o.forma !== "celular") return false;
    var D = DD(); if (D && secaoOk(o)) return false;
    var k; for (k in FAIXA) { if (k === "L") continue; if (o[k] != null && !(fin(o[k]) && o[k] >= FAIXA[k][0] && o[k] <= FAIXA[k][1])) return false; }
    if (o.nome != null && (typeof o.nome !== "string" || o.nome.length > 80)) return false;
    return true;
  }
  function ultimas(ops) {
    var M = {}, ordem = [];
    arr(ops).forEach(function (o) {
      if (!o || typeof o.op !== "string") return;
      if (o.op === "infBueiro" && o.id != null) { if (!M[o.id]) ordem.push(String(o.id)); M[o.id] = o; }
      else if (o.op === "infBueiroApagar" && o.alvo != null) { delete M[o.alvo]; ordem = ordem.filter(function (q) { return q !== String(o.alvo); }); }
    });
    var v = {}; return ordem.filter(function (q) { if (v[q] || !M[q]) return false; v[q] = 1; return true; }).map(function (q) { return M[q]; });
  }
  function ajustar(opAtual, campos) { var d = {}, k; for (k in opAtual) d[k] = opAtual[k]; for (k in campos) d[k] = campos[k]; return opBueiro(d); }

  /* ---------- a bacia -> tc -> vazão (com tudo que falta listado) ---------- */
  function hidrologia(op) {
    var Hd = HD(), h = op.hid || {}, b = op.bacia, ch = op.chuva, pend = [], av = [];
    if (fin(num(h.QManual, NaN))) return { ok: true, Q: h.QManual, manual: true, metodo: "vazão informada pelo projetista (sem cálculo de bacia)", avisos: ["Vazão informada à mão: o programa não verificou a hidrologia."], pendencias: [], Tr: ch && ch.Tr };
    if (!b) { pend.push("pendente: bacia de contribuição (clique o eixo no talvegue para delimitar) ou a vazão informada."); return { ok: false, pendencias: pend, avisos: av }; }
    /* ⚠ o tc padrão depende do MÉTODO da vazão: racional = Kirpich; hidrograma unitário = Kirpich modificada (a p. 86 justifica os +50 % só para o HUT) */
    var mEsc = Hd.escolherMetodo({ areaKm2: b.areaKm2, CN: h.CN }, { metodo: h.metodo || "auto", limiteRacionalKm2: h.limiteRacionalKm2 }), padrao = Hd.TC_PADRAO[mEsc], tcM = h.tcMetodo && h.tcMetodo !== "padrao" ? h.tcMetodo : padrao, tc;
    if (fin(num(h.tcManual, NaN))) tc = { ok: true, tcMin: h.tcManual, formula: "informado", fonte: "projetista", avisos: [], pendencias: [] };
    else { tc = Hd.tempoConcentracao(tcM, { L: b.L_km, H: b.H_m, A: b.areaKm2, K: h.K, pr: h.pr }); if (tc.ok) { tc.padraoDoMetodo = tcM === padrao && (!h.tcMetodo || h.tcMetodo === "padrao"); tc.avisos = arr(tc.avisos).concat(tc.padraoDoMetodo ? ["tc pela " + tc.formula + ", padrão do método " + (mEsc === "hut" ? "hidrograma unitário" : "racional") + " (IPR-715, p. 84-86)."] : []); } }
    if (!tc.ok) return { ok: false, pendencias: tc.pendencias.slice(), avisos: av, tc: tc };
    var q = Hd.vazao({ areaKm2: b.areaKm2, C: h.C, CN: h.CN, tcMin: tc.tcMin }, { idf: ch && ch.idf, tabela: ch && ch.tabela, Tr: ch && ch.Tr, metodo: h.metodo || "auto", duracaoMin: h.duracaoMin, tcMinimo: h.tcMinimo, distribuicao: h.distribuicao, limiteRacionalKm2: h.limiteRacionalKm2, metodoHut: h.metodoHut, duMin: h.duMin, tpcMin: h.tpcMin, pmMmH: h.pmMmH, intensidadeMmH: h.intensidadeMmH, duracaoChuvaMin: h.duracaoChuvaMin });
    if (tc.tcMin != null && h.tcMinimo != null && tc.tcMin < h.tcMinimo && mEsc === "hut") q.avisos = arr(q.avisos).concat(["tcMinimo vale só para o racional."]);
    if (!q.ok) return { ok: false, pendencias: q.pendencias.slice(), avisos: arr(q.avisos), tc: tc };
    return { ok: true, Q: q.Q, tc: tc, vazao: q, metodo: q.metodo, escolha: q.escolha, avisos: arr(tc.avisos).concat(arr(q.avisos)), pendencias: [], Tr: ch.Tr };
  }

  /* ---------- a geometria em planta/perfil (para 3D, planta, perfil e quantitativos) ---------- */
  function geometria(op, sec, bocaD, aval) {
    var D = DD(), n = aval ? aval.linhas : (op.forma === "celular" ? D.CELULAR[op.tipo].linhas : D.TUBULAR[op.tipo].linhas);
    var ux = Math.cos(op.ang), uz = Math.sin(op.ang), vx = -uz, vz = ux, L = op.L, cx = op.x, cz = op.z;
    var e = op.forma === "celular" ? D.CEL_PAREDE : (D.TUBO_E[D.chaveDN(op.dn)] != null ? D.TUBO_E[D.chaveDN(op.dn)] : null);
    var Hint = op.forma === "celular" ? op.H : op.dn, Bint = op.forma === "celular" ? op.B : op.dn;
    var De = Bint + 2 * (e || 0), Hex = Hint + 2 * (e || 0), passo = De + D.ESPACO_TUBOS, ls = [], j;
    var M = [cx - ux * L / 2, cz - uz * L / 2], J = [cx + ux * L / 2, cz + uz * L / 2];
    for (j = 0; j < n; j++) { var o = (j - (n - 1) / 2) * passo; ls.push({ ini: [M[0] + vx * o, M[1] + vz * o], fim: [J[0] + vx * o, J[1] + vz * o], off: o }); }
    var larg = n * De + (n - 1) * D.ESPACO_TUBOS;
    var g = { ux: ux, uz: uz, vx: vx, vz: vz, M: M, J: J, linhas: ls, n: n, e: e, Hint: Hint, Bint: Bint, De: De, Hex: Hex, larguraTotal: larg, forma: op.forma, eAprox: !!(D.E_ESTIMADO && D.E_ESTIMADO[D.chaveDN(op.dn)]) };
    g.fundoM = op.cotaMont; g.fundoJ = op.cotaJus;
    /* BOCAS: dimensões do desenho-tipo (tubular). Celular: sem desenho lido → só o contorno da testa, sem alas (pendente). */
    g.bocas = [];
    var bd = op.forma === "tubular" ? D.BOCA[D.chaveDN(op.dn)] : null;
    if (bd) {
      var extra = (n - 1) * passo, ang30 = Math.PI / 6, eAla = bd.e != null ? bd.e : (D.E_ESTIMADO[D.chaveDN(op.dn)] || 0.2);
      [["montante", M, -1, op.cotaMont], ["jusante", J, 1, op.cotaJus]].forEach(function (q) {
        var P = q[1], s = q[2], base = q[3] - D.ESP_LAJE_ILUSTRATIVA;
        var ponta = function (lado) { return [P[0] + s * ux * (bd.c * Math.cos(ang30)) + lado * vx * (bd.a / 2 + extra / 2 + bd.c * Math.sin(ang30)), P[1] + s * uz * (bd.c * Math.cos(ang30)) + lado * vz * (bd.a / 2 + extra / 2 + bd.c * Math.sin(ang30))]; };
        /* s = -1 em montante: a boca fica FORA do aterro, antes do tubo (u aponta para jusante) */
        g.bocas.push({ lado: q[0], P: P, sinal: s, a: bd.a + extra, b: bd.b, c: bd.c, h: bd.h, e: eAla, L: bd.L + extra, base: base, topoTesta: base + bd.h, topoPonta: base + eAla,
          /* testa: retângulo em planta (4 cantos), a face interna encostada na ponta do tubo */
          testa: retangulo(P, ux, uz, vx, vz, s, bd.b, bd.a + extra),
          alas: [1, -1].map(function (lado) { var ini = [P[0] + vx * lado * (bd.a + extra) / 2 + ux * s * bd.b, P[1] + vz * lado * (bd.a + extra) / 2 + uz * s * bd.b]; var fim = ponta(lado); fim = [fim[0] + ux * s * bd.b, fim[1] + uz * s * bd.b]; return { ini: ini, fim: fim, esp: bd.b }; }) });
      });
    } else g.bocasPendente = op.forma === "celular" ? D.CEL_AVISO_DADOS : "sem desenho de boca para este diâmetro";
    if (op.caixa) g.caixa = { B: op.caixa.B, C: op.caixa.C, H: op.caixa.H, P: M, s: -1 };
    g.zFundoVala = function (t) { return (op.cotaMont + (op.cotaJus - op.cotaMont) * t) - (e || 0) - (op.espBerco != null ? op.espBerco : PADRAO.espBerco); };
    g.cotaFundo = function (t) { return op.cotaMont + (op.cotaJus - op.cotaMont) * t; };
    return g;
  }
  /* retângulo da testa: a face do lado do tubo fica em P (ponta do tubo); a testa recua `esp` para FORA do tubo (sentido s do eixo) */
  function retangulo(P, ux, uz, vx, vz, s, esp, larg) {
    var h = larg / 2, c = [[-h, 0], [h, 0], [h, esp], [-h, esp]];
    return c.map(function (q) { return [P[0] + vx * q[0] + ux * s * q[1], P[1] + vz * q[0] + uz * s * q[1]]; });
  }

  /* ---------- quantitativos ---------- */
  function quantitativos(op, g, aval, cotaTerr) {
    var D = DD(), pend = [], av = [], q = { tubo_m: null, concretoBocas: null, formaBocas: null, berco: null, bercoForma: null, escavacao: null, reaterro: null, pendencias: pend, avisos: av };
    var n = g.n, L = op.L, folga = op.folgaVala != null ? op.folgaVala : PADRAO.folgaVala, larguraVala = g.larguraTotal + 2 * folga;
    q.tubo_m = r2(L * n); q.larguraVala = r3(larguraVala); q.comprimento = L;
    if (op.forma === "tubular") {
      var chave = D.chaveDN(op.dn), bocaD = n === 1 ? D.BOCA[chave] : (D.BOCA_N[op.tipo] || {})[chave], b1 = D.BOCA[chave];
      if (bocaD) { q.concretoBocas = r3(2 * bocaD.conc); q.formaBocas = r2(2 * bocaD.forma); q.fonteBocas = "IPR-736, desenhos 6.5/6.7/6.9 (edição 2018, substituída pela Emenda 3): quadro por boca x 2"; }
      else pend.push("pendente: concreto e fôrma das bocas deste diâmetro");
      var bm = (D.BERCO_M[op.tipo] || {})[chave];
      if (bm) { q.berco = r3(bm[0] * L); q.bercoForma = r2(bm[1] * L); q.fonteBerco = "IPR-736, desenho 6.1 (edição 2018): concreto por metro x comprimento"; } else pend.push("pendente: berço deste tipo e diâmetro");
      if (b1 && b1.e == null) av.push("Altura da ala (e) do Ø 80 cm ilegível no álbum: estimada; o concreto da boca vem do quadro do desenho.");
    } else { pend.push("pendente: concreto e fôrma das bocas e do berço celular (desenhos 6.11 a 7.79 do IPR-736 substituídos pela Emenda 4 e não obtidos)."); }
    pend.push("pendente: caixa coletora de talvegue — quantitativo do desenho-tipo (Emenda 3) não obtido." );
    /* escavação e reaterro por estações ao longo do bueiro, com o terreno (ou o greide, sem terreno) */
    /* ⚠ SEM superfície do terreno a escavação NÃO é medida (revisão adversarial: medir pelo greide inventava um terreno): fica pendente com o motivo */
    var N = Math.max(2, Math.ceil(L / 1)), i, esc = 0, vTuboAbaixo = 0;
    function areaCircAbaixo(R, d) { if (d <= 0) return 0; if (d >= 2 * R) return Math.PI * R * R; return R * R * Math.acos((R - d) / R) - (R - d) * Math.sqrt(2 * R * d - d * d); }
    for (i = 0; i < N; i++) {
      var t = (i + 0.5) / N, px = g.M[0] + (g.J[0] - g.M[0]) * t, pz = g.M[1] + (g.J[1] - g.M[1]) * t, zt = cotaTerr ? cotaTerr(px, pz) : null;
      if (zt == null) { pend.push("pendente: sem a superfície do terreno sob o bueiro (ou a estação a " + br(t * L, 1) + " m cai fora dela): escavação e reaterro NÃO foram medidos."); esc = null; break; }
      var prof = zt - g.zFundoVala(t); if (prof > 0) esc += prof * larguraVala * (L / N);
      /* só a parte do tubo ABAIXO do terreno ocupa a vala (o resto está no aterro novo, que não é reaterro de vala) */
      var zb = g.cotaFundo(t) - (g.e || 0), dEmb = zt - zb;
      vTuboAbaixo += n * (op.forma === "celular" ? g.De * Math.max(0, Math.min(dEmb, g.Hex)) : areaCircAbaixo(g.De / 2, dEmb)) * (L / N);
    }
    if (esc != null) {
      q.escavacao = r2(esc);
      var vTubo = op.forma === "celular" ? (g.De * g.Hex) * L * n : Math.PI * g.De * g.De / 4 * L * n;
      q.volumeObra = r2(vTubo); q.volumeTuboEnterrado = r2(vTuboAbaixo);
      q.reaterro = r2(Math.max(0, esc - vTuboAbaixo - (q.berco || 0)));
      av.push("Escavação com paredes verticais e folga de " + br(folga, 2) + " m por lado, berço de " + br(op.espBerco != null ? op.espBerco : PADRAO.espBerco, 2) + " m sob o tubo: premissas do projetista RA (editáveis), sem escoramento nem talude de vala.");
    }
    return q;
  }

  /* ---------- o resolver: a op → o elemento completo ---------- */
  function resolver(op, ctx) {
    ctx = ctx || {}; var D = DD(), Hd = HD(), el = { tipo: "bueiro", id: String(op.id), nome: txt(op.nome) || "Bueiro", ok: false, op: op, avisos: [], pendencias: [], fonte: "IPR-715, IPR-724, IPR-736 (edição 2018), HDS-5" };
    var inc = secaoOk(op); if (inc) { el.avisos.push(inc); return el; }
    var hi = hidrologia(op); el.hidrologia = hi; el.pendencias = el.pendencias.concat(arr(hi.pendencias)); el.avisos = el.avisos.concat(arr(hi.avisos));
    var cfg = { forma: op.forma, tipo: op.tipo, dn: op.dn, B: op.B, H: op.H, Q: hi.ok ? hi.Q : null, L: op.L, cotaMont: op.cotaMont, cotaJus: op.cotaJus, nM: op.nM != null ? op.nM : D.N_CONCRETO, keId: op.keId, TW: op.TW, HWadm: op.HWadm, cotaGreide: op.cotaGreide, recobrimentoMin: op.recobrimentoMin, folgaGreide: op.folgaGreide };
    var av = Hd.avaliar(cfg); el.avaliacao = av;
    if (!av.ok) { el.pendencias = el.pendencias.concat(arr(av.pendencias)); if (!hi.ok) { /* a peça existe, a verificação é que falta */ } }
    else { el.avisos = el.avisos.concat(arr(av.avisos)); }
    var g = geometria(op, null, null, av.ok ? av : null);
    Object.defineProperty(el, "_g", { value: g, enumerable: false, configurable: true, writable: true });   /* a geometria pesada fica FORA do JSON do estado */
    var rc = Hd.recobrimento({ forma: op.forma, dn: op.dn, H: op.H, cotaMont: op.cotaMont, cotaJus: op.cotaJus, cotaGreide: op.cotaGreide, recobrimentoMin: op.recobrimentoMin });
    el.recobrimento = rc; if (rc.pendencias) el.pendencias = el.pendencias.concat(rc.pendencias); if (!rc.ok) el.pendencias.push(rc.motivo);
    if (rc.ok && rc.ok2 === false) el.avisos.push("Recobrimento de " + br(rc.recobrimento, 2) + " m abaixo do mínimo de " + br(rc.minimo, 2) + " m.");
    if (op.forma === "tubular") el.classeNBR8890 = Hd.classeNBR8890(op.dn, op.carga);
    el.quantitativos = quantitativos(op, g, av, ctx.cota || null);
    el.pendencias = el.pendencias.concat(el.quantitativos.pendencias); el.avisos = el.avisos.concat(el.quantitativos.avisos);
    if (g.bocasPendente) el.pendencias.push("pendente: boca — " + g.bocasPendente);
    if (op.caixa == null) el.pendencias.push("pendente: caixa coletora de talvegue — informe as dimensões (o desenho-tipo da Emenda 3 não foi obtido).");
    el.avisos.push("Números de boca, berço e tubo da EDIÇÃO 2018 do IPR-736 (substituída pelas Emendas 3 e 4): conferir antes de assinar.");
    if (g.eAprox) el.avisos.push("Espessura de parede do tubo Ø 80 cm estimada (sem leitura no álbum).");
    el.params = { forma: op.forma, tipo: op.tipo, dn: op.dn, B: op.B, H: op.H, L: op.L, linhas: g.n, Q: hi.ok ? hi.Q : null, Tr: op.chuva ? op.chuva.Tr : null };
    el.ok = true; return el;
  }

  /* ---------- contexto de terreno e o replay ---------- */
  function superficieDo(estado, op) {
    var T = BT(), tr = estado && estado.terreno; if (!T || !tr || !arr(tr.topos).length) return null;
    var cand = arr(tr.topos), i, S;
    function boa(t) { var s = T.superficieDe(estado, t.id); return s && s.ok ? s : null; }
    if (op && op.topoId != null) for (i = 0; i < cand.length; i++) if (String(cand[i].id) === String(op.topoId)) { S = boa(cand[i]); if (S) return S; }
    for (i = 0; i < cand.length; i++) if (cand[i].papel === "existente" || !cand[i].papel) { S = boa(cand[i]); if (S) return S; }
    for (i = 0; i < cand.length; i++) { S = boa(cand[i]); if (S) return S; }
    return null;
  }
  /* ⚠ a superfície do terreno EXISTENTE (papel existente, ou sem papel): a bacia, a escavação e a prévia da tela saem SEMPRE dela — a mesma que o replay usa ao salvar.
     Sem nenhuma existente cai na primeira superfície válida e AVISA (fallback). → { S, papel, topoId, fallback } ou null */
  function superficieExistente(estado) {
    var T = BT(), tr = estado && estado.terreno; if (!T || !tr || !arr(tr.topos).length) return null;
    var cand = arr(tr.topos), i, S;
    function boa(t) { var s = T.superficieDe(estado, t.id); return s && s.ok ? s : null; }
    for (i = 0; i < cand.length; i++) if (cand[i].papel === "existente" || !cand[i].papel) { S = boa(cand[i]); if (S) return { S: S, papel: cand[i].papel || "existente", topoId: cand[i].id, fallback: false }; }
    for (i = 0; i < cand.length; i++) { S = boa(cand[i]); if (S) return { S: S, papel: cand[i].papel || "?", topoId: cand[i].id, fallback: true }; }
    return null;
  }
  function resolverTodas(ops, estado) {
    return ultimas(ops).map(function (op) {
      var r, S = superficieDo(estado, op), T = BT();
      try { r = resolver(op, { cota: S && T ? function (x, z) { return T.cota(S, x, z); } : null }); }
      catch (e) { r = { tipo: "bueiro", id: String(op.id), nome: txt(op.nome) || "Bueiro", ok: false, avisos: ["Falha ao calcular o bueiro: " + (e && e.message ? e.message : e)], pendencias: [] }; }
      r.op = op; return r;
    });
  }
  var Ext = {
    nome: "infBueiro",
    valida: valida,
    aplicar: function (o, ctx) { if (!ehBueiro(o) || o.id == null || valida(o) !== true) return false; if (ctx) (ctx.__bueiroOps = ctx.__bueiroOps || []).push(o); return true; },
    fim: function (ctx, saida) {
      if (!ctx || !saida || !ctx.__bueiroOps || !ctx.__bueiroOps.length) return;
      try { saida.bueiros = resolverTodas(ctx.__bueiroOps, saida); } catch (e) { saida.bueiros = []; }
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

  /* ---------- orçamento (INF-13): linhas PENDENTES com candidatos da base carregada; NUNCA se escolhe código ---------- */
  var RE_ORC = {
    tubo: /^TUBO DE CONCRETO.*(PONTA E BOLSA|ARMADO|PA-?\d)|^TUBO DE CONCRETO PARA REDES COLETORAS DE [AÁ]GUAS PLUVIAIS/,
    concreto: /^CONCRETO (FCK|USINADO|ESTRUTURAL)|^CONCRETO .*FCK/,
    forma: /^(FABRICA[CÇ][AÃ]O|MONTAGEM).*FORMA|^FORMA/,
    escavacao: /^ESCAVA[CÇ][AÃ]O MEC[AÂ]NIZADA|^ESCAVA[CÇ][AÃ]O MANUAL DE VALA/,
    reaterro: /^REATERRO MECANIZADO|^REATERRO MANUAL/
  };
  function candidatos(base, re, unidades) {
    return arr(base).filter(function (c) { return c && re.test(String(c.descricao || "").toUpperCase()) && unidades.indexOf(String(c.unidade || "").toUpperCase()) >= 0; })
      .map(function (c) { return { codigo: String(c.codigo), descricao: String(c.descricao || ""), unidade: String(c.unidade || ""), grupo: String(c.grupo || "") }; }).sort(function (a, b) { return Number(a.codigo) - Number(b.codigo); }).slice(0, 40);
  }
  function linhasOrc(bueiros, base) {
    var out = [];
    arr(bueiros).forEach(function (e) {
      if (!e || !e.ok || !e.quantitativos) return; var q = e.quantitativos, nm = e.nome || "Bueiro";
      function add(chave, medida, desc, un, qtd, re, unids, extra) {
        if (!(qtd > 0)) return;
        var cands = candidatos(base, re, unids), av = ["escolha a composição entre os candidatos da base SINAPI carregada; nada foi escolhido automaticamente", "quantitativo do álbum IPR-736 edição 2018 (substituída pelas Emendas 3 e 4)"].concat(extra || []);
        if (!cands.length) av.push("pendente: sem composição SINAPI na base carregada");
        out.push({ codigo: "", medida: "bueiro", chave: "bueiro:" + e.id + ":" + chave, atributos: { bueiro: e.id }, descricao: "Bueiro " + nm + ": " + desc, unidade: "", unidadeQto: un, quantidade: qtd, avisos: av, status: "pendente", candidatos: cands });
      }
      add("tubo", "tubo", e.params.tipo + " " + (e.params.dn ? "Ø " + Math.round(e.params.dn * 100) + " cm" : e.params.B + " x " + e.params.H + " m") + " (tubo)", "m", q.tubo_m, RE_ORC.tubo, ["M"]);
      add("concreto-bocas", "concreto", "concreto das bocas (2 bocas)", "m³", q.concretoBocas, RE_ORC.concreto, ["M3"]);
      add("forma-bocas", "forma", "fôrma das bocas (2 bocas)", "m²", q.formaBocas, RE_ORC.forma, ["M2"]);
      add("berco", "concreto", "concreto do berço", "m³", q.berco, RE_ORC.concreto, ["M3"]);
      add("escavacao", "escavacao", "escavação da vala", "m³", q.escavacao, RE_ORC.escavacao, ["M3"]);
      add("reaterro", "reaterro", "reaterro da vala", "m³", q.reaterro, RE_ORC.reaterro, ["M3"]);
    });
    return out;
  }
  function somar(lista) {
    var s = { n: 0, tubo_m: 0, concretoBocas: 0, formaBocas: 0, berco: 0, escavacao: 0, reaterro: 0, pendencias: 0 };
    arr(lista).forEach(function (e) { if (!e || !e.ok) return; var q = e.quantitativos; s.n++; ["tubo_m", "concretoBocas", "formaBocas", "berco", "escavacao", "reaterro"].forEach(function (k) { s[k] += q[k] || 0; }); s.pendencias += arr(e.pendencias).length; });
    ["tubo_m", "concretoBocas", "formaBocas", "berco", "escavacao", "reaterro"].forEach(function (k) { s[k] = r2(s[k]); }); return s;
  }

  var InfBueiro = { VERSAO: 1, OPS: OPS, PADRAO: PADRAO, FAIXA: FAIXA, ROTULO: ROTULO, ehBueiro: ehBueiro, opBueiro: opBueiro, opApagar: opApagar, valida: valida, ultimas: ultimas, ajustar: ajustar, hidrologia: hidrologia,
    geometria: geometria, quantitativos: quantitativos, resolver: resolver, resolverTodas: resolverTodas, superficieDo: superficieDo, superficieExistente: superficieExistente, linhasOrc: linhasOrc, somar: somar, registrar: registrar, LIMITE: LIMITE };
  global.InfBueiro = InfBueiro;
  if (typeof module !== "undefined" && module.exports) module.exports = InfBueiro;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
