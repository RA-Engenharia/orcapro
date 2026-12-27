/* =====================================================================
 * steelframe.js — PAREDE DE STEEL FRAME (perfis formados a frio), 27/12/2026. Motor PURO (ES5, sem DOM).
 *   SteelFrame.calcular(e) → resultado no contrato do js/nativcalc.js (+ .dados para a tela, o 3D e o memorial).
 *
 * O QUE CALCULA: montante biapoiado sob carga vertical e vento perpendicular à parede (NBR 14762 pelo
 * js/acodim14762.js, com a ampliação de 2ª ordem B1), montantes da extremidade do painel contraventado (com o
 * binário da força horizontal), flecha, fita de aço em X (tração), deslocamento do painel, arrancamento na base e
 * quantidades.
 *
 * ⚠ NÃO CALCULA (sai como pendência): parafusos e ligações, chumbadores, vergas e aberturas, vigas de piso, o
 *   travamento pelas chapas de fechamento (não é considerado) e a guia como peça carregada.
 * Conferido: os montantes passam pelo motor de formados a frio da casa (conferido em tools/test-aco-14762*.js);
 *   esforços, flecha e fita conferidos à mão em tools/test-steelframe.js. Não há exemplo publicado de parede inteira.
 * Unidades: m e kN na entrada; mm, N e MPa no cálculo.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; c = c == null ? 2 : c; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }

  var E = 200000;   /* MPa */
  /* montantes usuais de steel frame (NBR 15253): alma × mesa × enrijecedor × espessura (mm). ⚠ conferir a tabela do fabricante */
  var MONTANTES = {};
  [90, 140, 200].forEach(function (bw) { [0.8, 0.95, 1.25].forEach(function (t) { MONTANTES["Ue " + bw + " x 40 x 12 x " + br(t, 2)] = { bw: bw, bf: 40, D: 12, t: t }; }); });

  function normalizar(e) {
    return {
      H: num(e.H, 0), L: num(e.L, 0), s: num(e.s, 600), montante: e.montante || "Ue 90 x 40 x 12 x 0,95", aco: e.aco || "NBR 7008-3 ZAR230",
      trav: Math.round(num(e.trav, 1)), g: num(e.g, 0), q: num(e.q, 0), psi0: num(e.psi0, 0.5), p: num(e.p, 0),
      V: num(e.V, 0), Lp: num(e.Lp, 0), nP: Math.round(num(e.nP, 1)), fitaB: num(e.fitaB, 80), fitaT: num(e.fitaT, 0.95),
      nFuros: Math.round(num(e.nFuros, 2)), nFil: Math.round(num(e.nFil, 3)), gParaf: num(e.gParaf, 40), dParaf: num(e.dParaf, 4.8), duplo: e.duplo !== "nao" && e.duplo !== false, flDiv: num(e.flDiv, 350)
    };
  }
  function validar(o, sec, aco) {
    if (!(o.H >= 1 && o.H <= 6)) return "Altura da parede entre 1 e 6 m.";
    if (!(o.L >= 0.6 && o.L <= 30)) return "Comprimento da parede entre 0,6 e 30 m.";
    if (!(o.s >= 200 && o.s <= 600)) return "Espaçamento dos montantes entre 200 e 600 mm.";
    if (!sec) return "Escolha o montante.";
    if (!aco) return "Escolha o aço.";
    if (!(o.trav >= 0 && o.trav <= 4)) return "Linhas de travamento (bloqueadores): de 0 a 4.";
    if (!(o.g >= 0 && o.q >= 0 && o.p >= 0 && o.V >= 0)) return "As cargas não podem ser negativas.";
    if (!(o.g + o.q + o.p > 0)) return "Informe a carga vertical ou o vento.";
    if (o.V > 0 && !(o.Lp >= 0.6 && o.Lp <= o.L + 1e-9)) return "Informe a largura do painel contraventado (entre 0,6 m e o comprimento da parede).";
    if (o.V > 0 && !(o.nP >= 1 && o.nP * o.Lp <= o.L + 1e-9)) return "Os painéis contraventados não cabem no comprimento da parede.";
    if (o.V > 0 && !(o.nFuros >= 1 && o.nFil >= 1 && o.dParaf > 0 && o.fitaT > 0 && o.fitaB > o.nFuros * (o.dParaf + 1.5) && (o.nFuros === 1 || (o.gParaf >= 3 * o.dParaf && (o.nFuros - 1) * o.gParaf < o.fitaB)))) return "Confira a fita: a largura tem de comportar os parafusos, com espaçamento transversal de pelo menos 3 diâmetros.";
    if (!(o.flDiv > 0)) return "Limite de flecha: informe o divisor (ex.: 350 para H/350).";
    return null;
  }

  function calcular(e) {
    var N = NC(), o = normalizar(e || {});
    var S = dep("AcoSecao", "./acosecao.js"), D = dep("AcoDim14762", "./acodim14762.js"), M = dep("AcoMateriais", "./acomateriais.js");
    if (!S || !D || !M) return N.invalido("parede-steel-frame", "Faltam os motores de perfis formados a frio.");
    var dm = MONTANTES[o.montante], sec = dm ? S.formadoFrio("Ue", { bw: dm.bw, bf: dm.bf, D: dm.D, t: dm.t, ri: dm.t }) : null, aco = M.aco(o.aco);
    var erro = validar(o, sec, aco); if (erro) return N.invalido("parede-steel-frame", erro);
    var B = N.novo("parede-steel-frame");
    var Hm = o.H * 1000, sm = o.s / 1000, Lt = Hm / (o.trav + 1);

    /* ------------------------------ montantes: C1 (uso principal) e C2 (vento principal) */
    var combos = [{ id: "C1", nome: "1,4·g + 1,5·q + 1,4·0,6·vento", ng: (1.4 * o.g + 1.5 * o.q) * sm, w: 1.4 * 0.6 * o.p * sm },
                  { id: "C2", nome: "1,4·g + 1,4·vento + 1,5·ψ0·q", ng: (1.4 * o.g + 1.5 * o.psi0 * o.q) * sm, w: 1.4 * o.p * sm }];
    /* binário da força horizontal no montante da extremidade do painel (cálculo) */
    var binario = o.V > 0 ? 1.4 * (o.V / o.nP) * o.H / o.Lp : 0;
    var partes = o.duplo ? 2 : 1;
    var casos = [];
    combos.forEach(function (c) { casos.push({ peca: "corrente", c: c, N: c.ng, w: c.w }); });
    if (binario > 0) combos.forEach(function (c) { casos.push({ peca: "extremidade", c: c, N: (c.ng + binario) / partes, w: c.w / partes }); });
    var piores = {}, ordem = [];
    casos.forEach(function (k) {
      var NSd = k.N, wk = k.w, MSd = wk * o.H * o.H / 8, VSd = wk * o.H / 2;
      var Nex = Math.PI * Math.PI * E * sec.Ix / (Hm * Hm) / 1000;
      var B1 = NSd < Nex ? 1 / (1 - NSd / Nex) : Infinity;
      k.MSd = MSd; k.B1 = B1; k.Mamp = MSd * B1; k.VSd = VSd; k.Nex = Nex;
      var r = D.verificar(sec, aco, { N: -NSd, Mx: isFinite(B1) ? k.Mamp : 1e6, Vy: VSd }, { Lx: Hm, Ly: Lt, Lt: Lt }, {});
      k.r = r;
      r.verificacoes.forEach(function (v) {
        var chave = k.peca + "|" + v.nome;
        if (!piores[chave]) ordem.push(chave);
        if (!piores[chave] || v.razao > piores[chave].v.razao) piores[chave] = { v: v, k: k };
      });
      (r.avisos || []).forEach(function (a) { B.aviso(a); });
    });
    var ROT = { corrente: "Montante", extremidade: "Montante de extremidade" + (o.duplo ? " (duplo)" : "") };
    ordem.forEach(function (ch) {
      var x = piores[ch], v = x.v;
      /* a lista curta: flexo-compressão, compressão, flexão, cortante e esbeltez */
      /* ⚠ a interação M + V tem outro nome no motor ("Momento fletor em x + cortante em y") e ficava de fora, mesmo reprovada.
         O que passa de 1 aparece sempre, tenha o nome que tiver */
      if (!/Flexo|Compressão|Flexão em x|Força cortante|\+ cortante/.test(v.nome) && !(v.razao > 1)) return;
      B.ver(ROT[x.k.peca] + ": " + v.nome.charAt(0).toLowerCase() + v.nome.slice(1), v.solicitante, v.resistencia, v.unidade === "—" ? "" : v.unidade,
        { item: v.item, obs: x.k.c.id + " · N = " + br(x.k.N, 2) + " kN · M = " + br(x.k.Mamp, 3) + " kN·m" });
    });

    /* ------------------------------ flecha do montante (vento característico) */
    var wc = o.p * sm, delta = 5 * wc * Math.pow(Hm, 4) / (384 * E * sec.Ix);
    if (o.p > 0) B.ver("Montante: flecha sob o vento característico", delta, Hm / o.flDiv, "mm", { item: "limite informado H/" + br(o.flDiv, 0), obs: "critério do projeto: conferir o do revestimento", soAviso: true });

    /* ------------------------------ fita em X */
    var fita = null, deslP = null, arr = 0;
    if (o.V > 0) {
      var th = Math.atan(o.H / o.Lp), Ld = Math.sqrt(o.H * o.H + o.Lp * o.Lp);
      var T = 1.4 * (o.V / o.nP) / Math.cos(th);
      var Ag = o.fitaB * o.fitaT, df = o.dParaf + 1.5, An = 0.9 * (Ag - o.nFuros * df * o.fitaT), gm = D.GAMA;
      /* ⚠ Ct da CHAPA parafusada sai do mesmo motor das barras (NBR 14762, 9.6); com 1 parafuso por fileira, g = largura */
      var ct = D.coefCt({ tipo: "parafusada", elemento: "chapa", d: o.dParaf, g: o.nFuros > 1 ? o.gParaf : o.fitaB, parafusosNaDirecao: o.nFil, mesmaSecao: o.nFil <= 1 }, sec, []);
      var Ny = Ag * aco.fy / gm.tracEsc / 1000, Nu = ct.Ct * An * aco.fu / gm.tracRupLig / 1000;
      fita = { T: T, th: th * 180 / Math.PI, Ld: Ld, NtRd: Math.min(Ny, Nu), Ny: Ny, Nu: Nu, Ag: Ag, An: An, Ct: ct.Ct, expr: ct.expr };
      B.ver("Fita em X: tração", T, fita.NtRd, "kN", { item: "NBR 14762:2010, 9.6", obs: "escoamento " + br(Ny, 2) + " kN · ruptura na ligação " + br(Nu, 2) + " kN (Ct = " + br(ct.Ct, 2) + ": " + ct.expr + ")" });
      deslP = (o.V / o.nP) * 1000 * Ld * 1000 / (E * Ag * Math.pow(Math.cos(th), 2));
      B.ver("Painel contraventado: deslocamento no topo (só o alongamento da fita)", deslP, Hm / 300, "mm", { item: "limite adotado H/300", obs: "sem folga de parafuso nem deformação dos montantes", soAviso: true });
      arr = Math.max(0, binario - 0.9 * o.g * sm / 2);
    }

    /* ------------------------------ quantidades (parede inteira) */
    var nMont = Math.ceil(o.L * 1000 / o.s - 1e-9) + 1, nExtra = o.V > 0 && o.duplo ? 2 * o.nP : 0;
    var mLin = sec.A * 7850e-6;                                                 /* kg/m */
    var guia = { bw: dm.bw + 2, bf: 38, t: dm.t }, Ag2 = (guia.bw + 2 * guia.bf - 4 * guia.t) * guia.t, mGuia = Ag2 * 7850e-6;
    var Qt = {
      montantes: nMont + nExtra, montanteM: (nMont + nExtra) * o.H, montanteKg: (nMont + nExtra) * o.H * mLin,
      guiaM: 2 * o.L, guiaKg: 2 * o.L * mGuia, travM: o.trav * o.L, travKg: o.trav * o.L * mGuia,
      fitaM: fita ? 2 * fita.Ld * o.nP : 0, fitaKg: fita ? 2 * fita.Ld * o.nP * fita.Ag * 7850e-6 : 0
    };
    Qt.totalKg = Qt.montanteKg + Qt.guiaKg + Qt.travKg + Qt.fitaKg;

    B.premissa("Cargas", "g = " + br(o.g, 2) + " kN/m · q = " + br(o.q, 2) + " kN/m no topo · vento " + br(o.p, 2) + " kN/m² · força horizontal " + br(o.V, 2) + " kN", "informadas");
    B.premissa("Combinações", "1,4·g + 1,5·q + 1,4·0,6·W e 1,4·g + 1,4·W + 1,5·" + br(o.psi0, 1) + "·q", "NBR 8681 / NBR 14762");
    B.premissa("Montante", "biapoiado, Kx = Ky = Kz = 1; travamento a cada " + br(Lt / 1000, 2) + " m; chapas de fechamento NÃO consideradas", "adotado");
    if (fita) B.premissa("Ligação da fita", o.nFil + " fileira(s) de " + o.nFuros + " parafuso(s) Ø " + br(o.dParaf, 1) + " mm, espaçamento transversal " + br(o.gParaf, 0) + " mm; An = 0,9·(Ag − furos)", "informado");
    B.premissa("Perfil", o.montante + " (NBR 15253), raio interno = t", "conferir a tabela do fabricante");
    B.premissa("2ª ordem", "M ampliado por B1 = 1/(1 − N/Ne), Cm = 1", "NBR 8800, 4.9 (a NBR 14762 remete à 8800)");
    B.pendencia("Parafusos, ligações e chumbadores não verificados" + (arr > 0 ? " (arrancamento de cálculo na extremidade do painel: " + br(arr, 1) + " kN)" : "") + ".");
    B.pendencia("Furos de instalações na alma dos montantes não considerados: a conta é do perfil sem furo.");
    B.pendencia("Arrancamento da cobertura pelo vento (sucção para cima) não calculado: aqui só entram cargas para baixo.");
    if (o.V > 0) B.pendencia("Fita em uma face só: a excentricidade no montante da extremidade não foi considerada.");
    B.pendencia("Vergas, aberturas e vigas de piso não calculadas nesta parede.");
    B.norma("NBR 14762:2010"); B.norma("NBR 15253");

    var piorC = null, piorE = null;
    ordem.forEach(function (ch) { var x = piores[ch]; if (x.k.peca === "corrente") piorC = piorC == null ? x.v.razao : Math.max(piorC, x.v.razao); else piorE = piorE == null ? x.v.razao : Math.max(piorE, x.v.razao); });
    return B.fechar({
      assinatura: N.assinatura(e),
      dados: { entrada: o, sec: sec, dm: dm, aco: aco, guia: guia, casos: casos.map(function (k) { return { peca: k.peca, c: k.c.id, N: k.N, w: k.w, MSd: k.MSd, B1: k.B1, Mamp: k.Mamp, VSd: k.VSd, razao: k.r.razao }; }),
        piorCorrente: piorC, piorExtremidade: piorE, delta: delta, fita: fita, deslPainel: deslP, arrancamento: arr, quantidades: Qt, binario: binario }
    });
  }

  var SteelFrame = { calcular: calcular, MONTANTES: MONTANTES };
  global.SteelFrame = SteelFrame;
  if (typeof module !== "undefined" && module.exports) module.exports = SteelFrame;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
