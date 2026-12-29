/* =====================================================================
 * ifcp3.js — o IFC de SAÍDA do TELHADO, das BORDAS do telhado e da
 * FUNDAÇÃO (Fase P3, Frente D do plano do BIM). Motor puro.
 *
 * Quem chama é o js/ifcsaida.js (gancho "P3" no gerar), passando as
 * ferramentas do escritor dele (api): este arquivo só sabe COMO cada peça
 * da P3 vira IFC — o resto (cabeçalho, níveis, tipos, Psets do registro)
 * continua lá. As classes são as do arquivo de exportação do Revit
 * (exportlayers-ifc-IAI.txt) e da tabela do IMPORTADOR do Revit 2027
 * (revit-ifc, Source/Revit.IFC.Import/Utility/IFCCategoryUtil.cs, ramo
 * Release_27.x.x, lido em 09/10/2026):
 *   · TELHADO → IfcRoof (o conjunto, SEM corpo próprio) AGREGANDO um
 *     IfcSlab .ROOF. por água (IfcRelAggregates; cada água com o placement
 *     relativo ao do telhado) — o telhado vai por partes, uma laje por água.
 *     Importador: IfcRoof → OST_Roofs; (IfcSlab, ROOF) → OST_Roofs.
 *     Cada água é o polígono dela NO PLANO DA ÁGUA, extrudado na normal pela
 *     espessura do tipo (volume = área inclinada × espessura, a conta do motor).
 *   · CALHA → IfcPipeSegment .GUTTER. (Telhados/Calhas no arquivo de
 *     exportação; o importador leva IfcPipeSegment para Tubulação — ver
 *     a nota de limitações do importador de IFC); RUFO e TESTEIRA →
 *     IfcCovering .MOLDING. (Telhados/Bordas); INTRADORSO → IfcCovering
 *     .CLADDING. (Telhados/Intradorsos de telhado) — o importador não tem
 *     linha para MOLDING/CLADDING: Modelos genéricos.
 *   · SAPATA → IfcFooting .PAD_FOOTING.; BLOCO → IfcFooting .PILE_CAP. +
 *     um IfcPile .BORED. por estaca; ESTACA → IfcPile .BORED.; BALDRAME →
 *     IfcFooting .FOOTING_BEAM.; RADIER → IfcSlab .BASESLAB. (a linha do
 *     arquivo de exportação para Fundações estruturais). Importador:
 *     IfcFooting, IfcPile e (IfcSlab, BASESLAB) → OST_StructuralFoundation.
 * Psets/Qtos do registro (js/bimparam.js) entram pelo ifcsaida; aqui vão os
 * Qto de classe (Qto_SlabBaseQuantities, Qto_FootingBaseQuantities,
 * Qto_PileBaseQuantities) e o OrcaPRO_Origem.
 *
 * Teste: node tools/test-bimtelhado.js e node tools/test-bimfundacao.js
 * (IFC reaberto no web-ifc) e o teste do mapa de classes do IFC [7].
 * ===================================================================== */
(function (global) {
  "use strict";

  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r6(v) { return Math.round(v * 1e6) / 1e6; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cruz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var l = Math.sqrt(dot(a, a)); return l > 1e-12 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 0, 1]; }

  /* IfcRoofTypeEnum pela forma do telhado */
  function tipoTelhado(t) {
    if (t.modo === "extrusao") return arr(t.aguasCalc).length === 2 ? "GABLE_ROOF" : (arr(t.aguasCalc).length === 1 ? "SHED_ROOF" : "FREEFORM");
    var ar = arr(t.arestasCalc), def = ar.filter(function (e) { return e.define; }).length, ag = arr(t.aguasCalc).length;
    if (!def) return "FLAT_ROOF";
    if (ag === 1) return "SHED_ROOF";
    if (def === ar.length && ar.length === 4) return "HIP_ROOF";
    if (ag === 2 && def === 2) return "GABLE_ROOF";
    return "FREEFORM";
  }

  /* ================= T3 (20/10/2026) — o PACOTE do telhado paramétrico no IFC =================
   * O telhado com `modelo` (js/bimtelhadoestrut.js modelar → t.pacote) sai como o IfcRoof AGREGANDO (IfcRelAggregates):
   *   · cada PEÇA da estrutura → IfcMember (terça .PURLIN., caibro/… .RAFTER., ripa/testeira .MEMBER., linha/perna/banzo
   *     .CHORD., pendural/montante .POST., escora/diagonal .STRUT.), IfcBeam .BEAM. (espigão, rincão, viga W) e IfcColumn
   *     .COLUMN. (pontalete, pilar) — a seção do pacote (retângulo, Ue, W) como perfil fechado COMPARTILHADO por seção,
   *     extrudado pelo comprimento da peça (o eixo da peça é o Z do sólido): uma linha de perfil por seção, nada de malha;
   *   · as TELHAS → um IfcCovering .ROOFING. por água: o polígono da água no plano dela, na cota do fundo da telha DAQUELA
   *     água (pk.camadasAgua), extrudado na normal pela espessura da telha (onda + chapa) — a ondulação fica no 3D;
   *   · a base de OSB (shingle) → IfcPlate .SHEET. por água.
   * As lajes .ROOF. por água NÃO saem neste caso: o pacote é o telhado (a laje de 37 cm por cima de tudo dobraria o volume).
   * Cada peça: material, Qto_*BaseQuantities (Length, CrossSectionArea, NetVolume; aço + NetWeight) e OrcaPRO_PecaTelhado
   * (papel, seção, tesoura). Conferido no teste [ifc] do tools/test-telhado-parametrico.js (peças = quantitativo). */
  var PAPEL_IFC = {
    terca: ["IFCMEMBER", "PURLIN", "Terça"], caibro: ["IFCMEMBER", "RAFTER", "Caibro"], ripa: ["IFCMEMBER", "MEMBER", "Ripa"], testeira: ["IFCMEMBER", "MEMBER", "Testeira"],
    linha: ["IFCMEMBER", "CHORD", "Linha (tirante)"], perna: ["IFCMEMBER", "CHORD", "Perna"], banzo: ["IFCMEMBER", "CHORD", "Banzo superior"], "banzo-inferior": ["IFCMEMBER", "CHORD", "Banzo inferior"],
    pendural: ["IFCMEMBER", "POST", "Pendural"], "pendural-aco": ["IFCMEMBER", "POST", "Montante central"], montante: ["IFCMEMBER", "POST", "Montante (sarrafo)"], "montante-aco": ["IFCMEMBER", "POST", "Montante"],
    escora: ["IFCMEMBER", "STRUT", "Escora"], diag: ["IFCMEMBER", "STRUT", "Diagonal"],
    espigao: ["IFCBEAM", "BEAM", "Espigão"], rincao: ["IFCBEAM", "BEAM", "Rincão"], "viga-aco": ["IFCBEAM", "BEAM", "Viga principal"], viga: ["IFCBEAM", "BEAM", "Viga principal (madeira)"], vigadist: ["IFCBEAM", "BEAM", "Viga de distribuição (madeira, sobre coxins)"], coxim: ["IFCMEMBER", "MEMBER", "Coxim de apoio da viga de distribuição"], frechal: ["IFCBEAM", "BEAM", "Frechal"], pilar: ["IFCCOLUMN", "COLUMN", "Pilar (madeira)"], cumeeira: ["IFCBEAM", "BEAM", "Cumeeira"], contravento: ["IFCMEMBER", "BRACE", "Contraventamento"], maofrancesa: ["IFCMEMBER", "BRACE", "Mão-francesa"],
    pontalete: ["IFCCOLUMN", "COLUMN", "Pontalete"], "pilar-aco": ["IFCCOLUMN", "COLUMN", "Pilar da cumeeira"],
    /* CONJUNTO do Telhado paramétrico: barras de contraventamento e correntes (BRACE) e o calço metálico (MEMBER) */
    contravento: ["IFCMEMBER", "BRACE", "Contraventamento em X"], corrente: ["IFCMEMBER", "BRACE", "Corrente"], calco: ["IFCMEMBER", "MEMBER", "Calço metálico"]
  };
  var MAPA_PECA = { IFCMEMBER: "membroTelhado", IFCBEAM: "vigaTelhado", IFCCOLUMN: "pilarTelhado" };
  /* a seção no plano (w, v), v de 0 a h a partir da face de baixo — a MESMA do js/bimtelhadoestrut.js secaoPts (o 3D) */
  function secaoPts(pc) {
    var b = pc.w, h = pc.h;
    if (pc.forma === "ue" && pc.dims) {
      var t = pc.dims.t, D = pc.dims.D, x0 = -b / 2, x1 = b / 2;
      return [[x0, 0], [x1, 0], [x1, D], [x1 - t, D], [x1 - t, t], [x0 + t, t], [x0 + t, h - t], [x1 - t, h - t], [x1 - t, h - D], [x1, h - D], [x1, h], [x0, h]];
    }
    if (pc.forma === "w" && pc.dims) {
      var tf = pc.dims.tf, tw = pc.dims.tw;
      return [[-b / 2, 0], [b / 2, 0], [b / 2, tf], [tw / 2, tf], [tw / 2, h - tf], [b / 2, h - tf], [b / 2, h], [-b / 2, h], [-b / 2, h - tf], [-tw / 2, h - tf], [-tw / 2, tf], [-b / 2, tf]];
    }
    /* BARRA REDONDA (X, correntes): 12 lados centrados no eixo — a MESMA do js/bimtelhadoestrut.js */
    if (pc.forma === "barra") { var rb = b / 2, pb = []; for (var kb = 0; kb < 12; kb++) pb.push([Math.round(rb * Math.cos(kb * Math.PI / 6) * 1e6) / 1e6, Math.round(rb * Math.sin(kb * Math.PI / 6) * 1e6) / 1e6]); return pb; }
    return [[-b / 2, 0], [b / 2, 0], [b / 2, h], [-b / 2, h]];
  }
  function areaPoli(P) { var s = 0; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s / 2); }
  function cm(v) { return String(Math.round(v * 1000) / 10).replace(".", ","); }
  function escreverPacote(A, t, pk, nv, plT, out) {
    var partes = [], volume = 0, resumo = { membros: 0, porEntidade: {}, telhas: 0, placas: 0 };
    var c2i = function (p) { return [p[0], -p[2], p[1] - nv.elevacao]; }, d2i = function (v) { return [v[0], -v[2], v[1]]; };
    var plE = A.placement(plT, [0, 0, 0]), perfis = {}, nPorPapel = {};
    var BTp = A.dep ? A.dep("BimTelhado", "./bimtelhado.js") : null, telC = BTp && BTp.telha ? BTp.telha(t.tipoId) : null;
    arr(pk.pecas).forEach(function (o) {
      var m = PAPEL_IFC[o.p] || ["IFCMEMBER", "MEMBER", String(o.p)], ent = m[0];
      var ax = norm(sub(o.b, o.a)), up = o.up || [0, 1, 0], L = Math.sqrt(dot(sub(o.b, o.a), sub(o.b, o.a)));
      if (!(L > 1e-4)) { A.avisos.push("telhado " + t.id + ": peça " + o.p + " de comprimento nulo — ficou de fora do IFC"); return; }
      if (Math.abs(dot(ax, up)) > 0.999) up = Math.abs(ax[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
      var w = norm(cruz(ax, up));
      var aco = o.mat === "aco", secRot = o.perfil ? String(o.perfil) : cm(o.w) + "×" + cm(o.h) + " cm";
      var kP = [o.forma, o.w, o.h, o.dims ? JSON.stringify(o.dims) : "", secRot].join("|"), S0 = secaoPts(o);
      /* (q_w, q_v) → perfil (q_w, −q_v): com X = w e Z = o eixo, o Y do perfil é Z × X = −v */
      if (!perfis[kP]) perfis[kP] = A.perfilPoli(S0.map(function (q) { return [q[0], -q[1]]; }), null, secRot, "telhado " + t.id + ", seção " + secRot);
      var sol = A.extrudado(perfis[kP], A.pos3(c2i(o.a), d2i(ax), d2i(w)), L), matN = aco ? "Aço" : "Madeira serrada";
      var tipoForma = "SweptSolid";
      /* PEÇA DO MOTOR (js/madtelhadodesenhado.js): o sólido CORTADO (encaixe de carpinteiro) vai como IfcFacetedBrep, como no IFC do módulo Madeira; sem malha = o prisma de sempre */
      if (o.malha && o.malha.length >= 36) {
        var fcs = [], mm = o.malha, ii;
        for (ii = 0; ii + 8 < mm.length; ii += 9) fcs.push([c2i([mm[ii], mm[ii + 1], mm[ii + 2]]), c2i([mm[ii + 6], mm[ii + 7], mm[ii + 8]]), c2i([mm[ii + 3], mm[ii + 4], mm[ii + 5]])]);   /* ordem invertida: a malha do BIM tem volume assinado negativo */
        var br = A.brepFaces ? A.brepFaces(fcs) : null; if (br) { sol = br; tipoForma = "Brep"; }
      }
      A.pintar(sol, matN);
      var k = (nPorPapel[o.p] = (nPorPapel[o.p] || 0) + 1), chave = t.id + ":" + o.p + k, nome = m[2] + " " + k + " do telhado " + t.id;
      var el = A.peca(chave, ent, nome, m[2] + " " + secRot, plE, A.forma([sol], tipoForma), [A.E(m[1])], Math.min(o.a[1], o.b[1]), nv, { parte: t.id, mapa: MAPA_PECA[ent] });
      A.ligarMaterial(el, matN);
      var As = areaPoli(S0), V = As * L, q = [["Length", "L", L], ["CrossSectionArea", "A", As], ["NetVolume", "V", V]];
      if (aco) { var PA = A.dep ? A.dep("PerfisAco", "./perfisaco.js") : null, pf = PA && PA.obter && o.perfil ? PA.obter(o.perfil) : null; if (pf && isFinite(pf.massa)) q.push(["NetWeight", "W", pf.massa * L]); else if (o.p === "contravento" || o.p === "corrente" || o.p === "calco") q.push(["NetWeight", "W", (o.forma === "barra" ? Math.PI * o.w * o.w / 4 : o.w * o.h) * L * 7850]); }   /* conjunto: aço 7.850 kg/m³ × seção */
      A.qto(el, ent === "IFCBEAM" ? "Qto_BeamBaseQuantities" : (ent === "IFCCOLUMN" ? "Qto_ColumnBaseQuantities" : "Qto_MemberBaseQuantities"), q);
      A.pset(el, "OrcaPRO_PecaTelhado", [["Papel", "IFCLABEL", m[2]], ["Secao", "IFCLABEL", secRot], ["Telhado", "IFCIDENTIFIER", String(t.id)], ["Modelo", "IFCLABEL", String(pk.rotulo || t.modelo)],
                                         ["Tesoura", "IFCIDENTIFIER", o.tesoura ? String(o.tesoura) : ""], ["Agua", "IFCINTEGER", o.agua != null ? o.agua + 1 : null]]);
      el.volume = r6(V); el.comprimento = r6(L); volume += V; partes.push(el.ent);
      resumo.membros++; resumo.porEntidade[ent] = (resumo.porEntidade[ent] || 0) + 1;
    });
    /* as TELHAS (uma por água) e a OSB, no plano de cada água inclinada (a mesma ordem do pacote: pecas[].agua) */
    var ags = arr(t.aguasCalc).filter(function (ag) { var p = ag.plano || {}; return Math.abs(p.bx || 0) + Math.abs(p.bz || 0) > 1e-9; });
    var cam = function (ia) { return arr(pk.camadasAgua)[ia] || pk.camadas || {}; };
    var matT = String((telC && telC.produto) || (t.tipoTelhado && t.tipoTelhado.rotulo) || "Telha"), eT = num(pk.telhaEsp, 0.02);
    function noPlano(ag, ia, pts, base, e, sufixo, entidade, pre, mat, nomeTipo, mapa) {
      var pl = ag.plano, nrm = norm([-pl.bx, pl.bz, 1]), X = norm(cruz(nrm, cruz([0, 0, 1], nrm))), Y = cruz(nrm, X), O = [0, 0, pl.a - nv.elevacao + base];
      var P = pts.map(function (q) { var Q = [q[0], -q[1], pl.a + pl.bx * q[0] + pl.bz * q[1] - nv.elevacao + base], d = sub(Q, O); return [dot(d, X), dot(d, Y)]; });
      var ep = e;   /* e: espessura PERPENDICULAR ao plano */
      var sol = A.extrudado(A.perfilPoli(P, null, null, "telhado " + t.id + ", " + sufixo), A.pos3([0, 0, 0]), ep);
      A.pintar(sol, mat);
      var el = A.peca(t.id + ":" + sufixo, entidade, nomeTipo + " — água " + (ia + 1) + " do telhado " + t.id, nomeTipo, A.placement(plT, O, nrm, X), A.forma([sol], "SweptSolid"), [A.E(pre)], num(t.cotaApoio, 0), nv, { parte: t.id, mapa: mapa });
      A.ligarMaterial(el, mat);
      var ar = areaPoli(P);
      el.volume = r6(ar * ep); el.area = ar; volume += ar * ep; partes.push(el.ent);
      return el;
    }
    ags.forEach(function (ag, ia) {
      arr(ag.pecas).forEach(function (pq, ip) {
        var pts = pq.pts.map(function (q) { return [q.x, q.z]; }); if (pts.length < 3) return;
        var suf = "telha" + (ia + 1) + (ag.pecas.length > 1 ? "-" + (ip + 1) : "");
        var el = noPlano(ag, ia, pts, num(cam(ia).telha, 0), eT, suf, "IFCCOVERING", "ROOFING", matT, "Telhas " + matT, "telhaTelhado");
        A.qto(el, "Qto_CoveringBaseQuantities", [["Width", "L", eT], ["NetArea", "A", el.area]]);
        A.pset(el, "OrcaPRO_TelhaTelhado", [["Telha", "IFCLABEL", matT], ["Inclinacao", "IFCREAL", ag.inclinacao], ["Telhado", "IFCIDENTIFIER", String(t.id)]]);
        resumo.telhas++;
      });
    });
    arr(pk.placas).forEach(function (pq, k) {
      var ag = ags[pq.agua]; if (!ag || arr(pq.pts).length < 3) return;
      var el = noPlano(ag, pq.agua, pq.pts, num(pq.base, 0), num(pq.e, 0.0111), "osb" + (k + 1), "IFCPLATE", "SHEET", "OSB", "Base de OSB e = " + String(Math.round(num(pq.e, 0.0111) * 10000) / 10).replace(".", ",") + " mm", "placaTelhado");
      A.qto(el, "Qto_PlateBaseQuantities", [["Width", "L", num(pq.e, 0.0111)], ["NetArea", "A", el.area], ["NetVolume", "V", el.volume]]);
      resumo.placas++;
    });
    /* o total do pacote no IfcRoof: peças por papel, telhas (un) do quantitativo */
    var nTel = 0; arr(pk.quantitativo).forEach(function (q) { if (q.grupo === "Telhas" && q.un === "un") nTel += num(q.qtd, 0); });
    out.membros = (out.membros || 0) + resumo.membros; out.telhasIfc = (out.telhasIfc || 0) + resumo.telhas;
    resumo.telhasUn = nTel;
    return { partes: partes, volume: volume, resumo: resumo, nTelhas: nTel };
  }

  var IfcP3 = {
    PAPEL_IFC: PAPEL_IFC, secaoPts: secaoPts,
    tipoTelhado: tipoTelhado,
    /* api = as ferramentas do js/ifcsaida.js gerar(): w, ref, S, E, L, R, G, OH, peca, placement, pos3,
       extrudado, perfilPoli, circulo, retangulo, forma, brepFaces, pintar, ligarMaterial, ligarCodigos,
       origemPset, pset, qto, nivelDaPeca, cena2ifc, avisos */
    escrever: function (api, st) {
      var A = api, out = { telhados: 0, aguas: 0, bordas: 0, fundacoes: 0, estacas: 0, platibandas: 0 };

      /* ================= TELHADO: IfcRoof + IfcSlab ROOF por água ================= */
      arr(st.telhados).forEach(function (t) {
        if (!t || t.id == null) return;
        if (!t.ok) { A.avisos.push("telhado " + t.id + ": " + (arr(t.avisos)[0] || "não fechou") + " — ficou de fora do IFC"); return; }
        var nv = A.nivelDaPeca(t, num(t.cotaApoio, 0)), plT = A.placement(nv.pl, [0, 0, 0]);
        var tp = t.tipoTelhado || {}, esp = num(t.espessuraTipo != null ? t.espessuraTipo : t.espessura, 0), cam = arr(tp.camadas), matN = String((cam[0] && (cam[0].material || cam[0].rotulo)) || "Telha cerâmica");
        var tipoRef = String(tp.rotulo || "Telhado");
        var er = A.peca(t.id, "IFCROOF", "Telhado " + t.id, tipoRef, plT, null, [A.E(tipoTelhado(t))], num(t.cotaApoio, 0), nv, { mapa: "telhado" });
        A.ligarMaterial(er, matN);
        var partes = [], volTot = 0;
        /* T3 (20/10/2026): telhado com MODELO → as peças do pacote (estrutura + telhas + OSB) no lugar das lajes por água */
        var pk = t.modelo && t.pacote && t.pacote.ok && arr(t.pacote.pecas).length ? t.pacote : null;
        if (pk) {
          var rp = escreverPacote(A, t, pk, nv, plT, out); partes = rp.partes; volTot = rp.volume; er.pacote = rp.resumo;
          A.pset(er, "OrcaPRO_PacoteTelhado", [["Modelo", "IFCLABEL", String(pk.rotulo || t.modelo)], ["Pecas", "IFCINTEGER", rp.resumo.membros], ["TelhasUn", "IFCINTEGER", rp.nTelhas || null]]);
        }
        else arr(t.aguasCalc).forEach(function (ag, ia) {
          var pl = ag.plano;
          ag.pecas.forEach(function (pc, ip) {
            /* o plano da água no IFC: cena (x, y, z) → IFC (x, −z, y); y = a + bx·x + bz·z  →  Z = a + bx·X − bz·Y */
            /* X do perfil = a linha de maior declive da água (plana: o X do IFC) */
            var nrm = norm([-pl.bx, pl.bz, 1]), X = Math.abs(pl.bx) + Math.abs(pl.bz) < 1e-12 ? [1, 0, 0] : norm(cruz(nrm, cruz([0, 0, 1], nrm)));
            var Y = cruz(nrm, X), O = [0, 0, pl.a - nv.elevacao];
            var pts = pc.pts.map(function (q) { var P = [q.x, -q.z, q.y - nv.elevacao], d = sub(P, O); return [dot(d, X), dot(d, Y)]; });
            var chave = t.id + ":agua" + (ia + 1) + (ag.pecas.length > 1 ? "-" + (ip + 1) : "");
            var sol = A.extrudado(A.perfilPoli(pts, null, null, "telhado " + t.id + ", água " + (ia + 1)), A.pos3([0, 0, 0]), esp);
            A.pintar(sol, matN);
            var plA = A.placement(plT, O, nrm, X);
            var sl = A.peca(chave, "IFCSLAB", "Água " + (ia + 1) + " do telhado " + t.id, "Água " + String(ag.inclinacao).replace(".", ",") + " %", plA, A.forma([sol], "SweptSolid"), [A.E("ROOF")], num(t.cotaApoio, 0), nv, { parte: t.id, mapa: "aguaTelhado" });
            A.ligarMaterial(sl, matN);
            var areaI = Math.abs((function (P) { var s = 0; for (var i = 0; i < P.length; i++) { var a = P[i], b = P[(i + 1) % P.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; })(pts));
            A.qto(sl, "Qto_SlabBaseQuantities", [["Width", "L", esp], ["NetArea", "A", areaI], ["NetVolume", "V", areaI * esp]]);
            A.pset(sl, "Pset_SlabCommon", [["Reference", "IFCIDENTIFIER", "Água " + (ia + 1)]]);
            A.pset(sl, "OrcaPRO_AguaTelhado", [["Inclinacao", "IFCREAL", ag.inclinacao], ["Telhado", "IFCIDENTIFIER", String(t.id)]]);
            A.origemPset(sl, [["Telhado", "IFCIDENTIFIER", String(t.id)]]);
            sl.volume = r6(areaI * esp); sl.area = areaI; volTot += areaI * esp; partes.push(sl.ent); out.aguas++;
          });
        });
        A.w("IFCRELAGGREGATES", [A.G("rel:telhado:" + t.id), A.OH, "$", "$", A.ref(er.ent), A.L(partes.map(A.ref))]);
        A.pset(er, "Pset_RoofCommon", [["Reference", "IFCIDENTIFIER", tipoRef]]);
        A.ligarCodigos(er, arr(t.servicos).map(function (s) { return s.codigo; })); A.origemPset(er, [["Modelador", "IFCLABEL", "P3"]]);
        er.volume = r6(volTot); er.partes = partes.length; er.semGeometriaPropria = true; out.telhados++;
      });

      /* ================= BORDAS: calha, rufo, testeira, intradorso ================= */
      var BT = A.dep ? A.dep("BimTelhado", "./bimtelhado.js") : null;
      arr(st.bordas).forEach(function (b) {
        if (!b || b.id == null) return;
        if (!b.ok) { A.avisos.push("borda " + b.id + ": " + (arr(b.avisos)[0] || "sem comprimento") + " — ficou de fora do IFC"); return; }
        var nv = A.nivelDaPeca({ nivelId: b.telhadoNivelId }, 0), pl = A.placement(nv.pl, [0, 0, 0]), itens = [];
        var info = BT && BT.BORDAS[b.tipoBorda] ? BT.BORDAS[b.tipoBorda] : { rotulo: "Borda", ifc: b.ifc, pre: b.ifcPre };
        var mat = b.tipoBorda === "intradorso" ? "Forro do beiral" : "Chapa metálica";
        var lg = num(b.larguraEf, 0.1), al = num(b.alturaEf, 0.1);
        if (b.tipoBorda === "intradorso") {
          arr(b.placas).forEach(function (pq) {
            var pts = pq.pts.map(function (q) { return [q.x, -q.z]; });
            var s = A.extrudado(A.perfilPoli(pts, null, null, "intradorso " + b.id), A.pos3([0, 0, num(pq.y, 0) - nv.elevacao - lg]), lg);
            A.pintar(s, mat); itens.push(s);
          });
        } else {
          arr(b.segs).forEach(function (sg) {
            var a = [sg.a.x, -sg.a.z, sg.a.y - nv.elevacao], c = [sg.b.x, -sg.b.z, sg.b.y - nv.elevacao], d = sub(c, a), Ls = Math.sqrt(dot(d, d));
            if (!(Ls > 1e-6)) return;
            var Z = norm(d), Xh = norm(cruz([0, 0, 1], Z)); if (Math.abs(Z[2]) > 0.999) Xh = [1, 0, 0];
            /* o perfil (largura × altura) centrado na linha, pendurado meia altura abaixo dela */
            var o = [a[0], a[1], a[2] - al / 2];
            var s = A.extrudado(A.retangulo(lg, al), A.pos3(o, Z, Xh), Ls);
            A.pintar(s, mat); itens.push(s);
          });
        }
        if (!itens.length) { A.avisos.push("borda " + b.id + ": sem trecho para desenhar — ficou de fora do IFC"); return; }
        var mapa = b.tipoBorda === "calha" ? "calha" : (b.tipoBorda === "intradorso" ? "intradorso" : "bordaTelhado");
        var tipoRef = info.rotulo + " " + Math.round(lg * 100) + " × " + Math.round(al * 100) + " cm";
        var el = A.peca(b.id, info.ifc, info.rotulo + " " + b.id, tipoRef, pl, A.forma(itens, "SweptSolid"), [A.E(info.pre)], 0, nv, { mapa: mapa });
        A.ligarMaterial(el, mat);
        if (info.ifc === "IFCPIPESEGMENT") A.qto(el, "Qto_PipeSegmentBaseQuantities", [["Length", "L", b.comprimento]]);
        else A.qto(el, "Qto_CoveringBaseQuantities", [["Width", "L", lg], ["NetArea", "A", b.area]]);
        A.pset(el, "OrcaPRO_Borda", [["Tipo", "IFCLABEL", info.rotulo], ["Telhado", "IFCIDENTIFIER", String(b.telhado)]]);
        A.ligarCodigos(el, arr(b.servicos).map(function (s) { return s.codigo; })); A.origemPset(el, [["Modelador", "IFCLABEL", "P3"]]);
        el.comprimento = b.comprimento; out.bordas++;
      });

      /* ================= PLATIBANDA do telhado (js/bimcobertura.js): IfcWall, um sólido por trecho, com o material e a fase.
         A fase (Pset "Fases") e a marca saem do registro de parâmetros (js/bimparam.js, categoria platibanda), como nas demais peças. ================= */
      arr(st.platibandas).forEach(function (p) {
        if (!p || p.id == null || !p.ok) return;
        var nv = A.nivelDaPeca({ nivelId: p.telhadoNivelId }, num(p.base, 0)), pl = A.placement(nv.pl, [0, 0, 0]), itens = [], H = num(p.topo, 0) - num(p.base, 0);
        var mat = arr(p.camadas).length ? String((arr(p.camadas).filter(function (k) { return k && k.face === "nucleo"; })[0] || p.camadas[0]).material || "Alvenaria") : "Alvenaria";
        if (!(H > 1e-6)) { A.avisos.push("platibanda " + p.id + ": sem altura — ficou de fora do IFC"); return; }
        arr(p.segs).forEach(function (sg) {
          if (!sg || !sg.quad || sg.quad.length < 3) return;
          var pts = sg.quad.map(function (q) { return [q.x, -q.z]; });
          var s = A.extrudado(A.perfilPoli(pts, null, null, "platibanda " + p.id), A.pos3([0, 0, num(p.base, 0) - nv.elevacao]), H);
          A.pintar(s, mat); itens.push(s);
        });
        if (!itens.length) { A.avisos.push("platibanda " + p.id + ": sem trecho para desenhar — ficou de fora do IFC"); return; }
        var el = A.peca(p.id, "IFCWALL", "Platibanda " + p.id, "Platibanda " + Math.round(num(p.espessuraEf, 0.15) * 100) + " cm", pl, A.forma(itens, "SweptSolid"), [A.E("PARAPET")], 0, nv, { mapa: "platibanda" });
        A.ligarMaterial(el, mat);
        A.qto(el, "Qto_WallBaseQuantities", [["Length", "L", p.comprimento], ["Width", "L", p.espessuraEf], ["Height", "L", H], ["NetSideArea", "A", p.area], ["NetVolume", "V", p.volume]]);
        A.pset(el, "OrcaPRO_Platibanda", [["Telhado", "IFCIDENTIFIER", String(p.telhado)], ["FaseCriada", "IFCLABEL", String(p.faseCriada || "Construção nova")]]);
        A.origemPset(el, [["Modelador", "IFCLABEL", "P3"]]);
        el.comprimento = p.comprimento; out.platibandas++;
      });

      /* ================= FUNDAÇÃO ================= */
      var MAPA_F = { sapata: "sapata", corrida: "corrida", bloco: "bloco", estaca: "estaca", baldrame: "baldrame", radier: "radier", tubulao: "estaca" };
      arr(st.fundacoes).forEach(function (f) {
        if (!f || f.id == null) return;
        if (!f.ok) { A.avisos.push("fundação " + f.id + ": " + (arr(f.avisos)[0] || "medidas inválidas") + " — ficou de fora do IFC"); return; }
        var nv = A.nivelDaPeca(f, num(f.cotaTopo, 0)), pl = A.placement(nv.pl, [0, 0, 0]), mat = "Concreto armado", itens = [], rep = "SweptSolid";
        var z0 = num(f.cotaFundo, 0) - nv.elevacao, H = num(f.cotaTopo, 0) - num(f.cotaFundo, 0);
        var P = arr(f.planta).map(function (q) { return [q.x, -q.z]; });
        if (f.tipoFundacao === "estaca") {
          var s0 = A.extrudado(A.circulo(num(f.diametroEf, 0) / 2), A.pos3([num(f.x, 0), -num(f.z, 0), z0]), H);
          A.pintar(s0, mat); itens.push(s0);
        } else if (f.tipoFundacao === "sapata" && f.chanfrada) {
          /* rodapé reto + tronco de pirâmide: um sólido de faces planas (IfcFacetedBrep) */
          var g = num(f.giro, 0) * Math.PI / 180, cu = Math.cos(g), su = Math.sin(g), cx = num(f.x, 0), cz = num(f.z, 0);
          var Bh = num(f.largura, 0) / 2, Lh = num(f.comprimento, 0) / 2, bh = num(f.larguraTopoEf, 0) / 2, lh = num(f.comprimentoTopoEf, 0) / 2, zr = z0 + num(f.alturaBaseEf, 0), zt = z0 + H;
          var cant = function (u, w2, zz) { var x = cx + u * cu - w2 * su, z = cz + u * su + w2 * cu; return [x, -z, zz]; };
          var sinal = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
          var Bk = sinal.map(function (s) { return cant(s[0] * Bh, s[1] * Lh, z0); }), Rk = sinal.map(function (s) { return cant(s[0] * Bh, s[1] * Lh, zr); }), Tk = sinal.map(function (s) { return cant(s[0] * bh, s[1] * lh, zt); });
          /* anti-horário visto de cima (+Z do IFC): cena (u, w) gira em −y do IFC — confere pela área */
          var ar2 = 0; for (var i = 0; i < 4; i++) { var a = Bk[i], b2 = Bk[(i + 1) % 4]; ar2 += a[0] * b2[1] - b2[0] * a[1]; }
          if (ar2 < 0) { Bk.reverse(); Rk.reverse(); Tk.reverse(); }
          var faces = [Bk.slice().reverse(), Tk.slice()];
          for (var k = 0; k < 4; k++) { var j = (k + 1) % 4; faces.push([Bk[k], Bk[j], Rk[j], Rk[k]]); faces.push([Rk[k], Rk[j], Tk[j], Tk[k]]); }
          var br = A.brepFaces(faces);
          if (br) { A.pintar(br, mat); itens.push(br); rep = "Brep"; }
        } else if (f.tipoFundacao === "tubulao" && f.aneisTubulao) {
          /* fuste cilíndrico + base (rodapé e tronco) em faces planas */
          var hb = num(f.alturaBaseEf, 0), sf = A.extrudado(A.circulo(num(f.diametroEf, 0) / 2), A.pos3([num(f.x, 0), -num(f.z, 0), z0 + hb]), H - hb);
          A.pintar(sf, mat); itens.push(sf);
          if (hb > 0) {
            var no = function (anel, zz) { return anel.map(function (q) { return [q.x, -q.z, zz]; }); };
            var Bt = no(f.aneisTubulao.base, z0), Rt = no(f.aneisTubulao.base, z0 + num(f.rodapeEf, 0)), Tt = no(f.aneisTubulao.fuste, z0 + hb);
            var as = 0; for (var i2 = 0; i2 < Bt.length; i2++) { var a2 = Bt[i2], b3 = Bt[(i2 + 1) % Bt.length]; as += a2[0] * b3[1] - b3[0] * a2[1]; }
            if (as < 0) { Bt.reverse(); Rt.reverse(); Tt.reverse(); }
            var fc = [Bt.slice().reverse(), Tt.slice()];
            for (var t = 0; t < Bt.length; t++) { var u = (t + 1) % Bt.length; fc.push([Bt[t], Bt[u], Rt[u], Rt[t]]); fc.push([Rt[t], Rt[u], Tt[u], Tt[t]]); }
            var bt2 = A.brepFaces(fc);
            if (bt2) { A.pintar(bt2, mat); itens.push(bt2); rep = "Brep"; }
          }
        } else if (P.length >= 3) {
          var s1 = A.extrudado(A.perfilPoli(P, null, null, "fundação " + f.id), A.pos3([0, 0, z0]), H);
          A.pintar(s1, mat); itens.push(s1);
        }
        if (!itens.length) { A.avisos.push("fundação " + f.id + ": sem geometria — ficou de fora do IFC"); return; }
        var T = f.tipoFundacao, ent = f.ifc, tipoRef = String(f.rotuloTipo || "Fundação");
        var extra = ent === "IFCPILE" ? [A.E(f.ifcPre), "$"] : [A.E(f.ifcPre)];
        var el = A.peca(f.id, ent, tipoRef + " " + f.id, tipoRef, pl, A.forma(itens, rep), extra, num(f.cotaTopo, 0), nv, { mapa: MAPA_F[T] });
        A.ligarMaterial(el, mat);
        if (ent === "IFCPILE") A.qto(el, "Qto_PileBaseQuantities", [["Length", "L", H], ["CrossSectionArea", "A", f.areaBase], ["NetVolume", "V", f.volume]]);
        else if (ent === "IFCSLAB") A.qto(el, "Qto_SlabBaseQuantities", [["Width", "L", H], ["NetArea", "A", f.areaBase], ["Perimeter", "L", f.perimetro], ["NetVolume", "V", f.volume]]);
        else A.qto(el, "Qto_FootingBaseQuantities", [["Length", "L", T === "baldrame" || T === "corrida" ? f.comprimentoPeca : num(f.comprimento, 0)], ["Width", "L", num(f.largura, 0)], ["Height", "L", H], ["NetVolume", "V", f.volume], ["GrossVolume", "V", f.volume]]);
        A.pset(el, ent === "IFCPILE" ? "Pset_PileCommon" : (ent === "IFCSLAB" ? "Pset_SlabCommon" : "Pset_FootingCommon"), [["Reference", "IFCIDENTIFIER", tipoRef], ["LoadBearing", "IFCBOOLEAN", true]]);
        A.ligarCodigos(el, arr(f.servicos).map(function (s) { return s.codigo; })); A.origemPset(el, [["Modelador", "IFCLABEL", "P3"]]);
        el.volume = r6(f.volume); out.fundacoes++;
        /* BLOCO: as estacas, IfcPile .BORED., da ponta ao fundo do bloco */
        if (T === "bloco") {
          var Le = num(f.comprimentoEstacaEf, 0), zp = num(f.cotaPontaEstacas, 0) - nv.elevacao, rEst = num(f.diametroEf, 0) / 2;
          arr(f.estacas).forEach(function (e, ie) {
            var se = A.extrudado(A.circulo(rEst), A.pos3([e.x, -e.z, zp]), Le);
            A.pintar(se, mat);
            var ch = f.id + ":estaca" + (ie + 1);
            var ep = A.peca(ch, "IFCPILE", "Estaca " + (ie + 1) + " do bloco " + f.id, "Estaca Ø " + Math.round(rEst * 200) + " cm", A.placement(nv.pl, [0, 0, 0]), A.forma([se], "SweptSolid"), [A.E("BORED"), "$"], num(f.cotaFundo, 0), nv, { mapa: "estaca" });
            A.ligarMaterial(ep, mat);
            var aE = Math.PI * rEst * rEst;
            A.qto(ep, "Qto_PileBaseQuantities", [["Length", "L", Le], ["CrossSectionArea", "A", aE], ["NetVolume", "V", aE * Le]]);
            A.pset(ep, "Pset_PileCommon", [["Reference", "IFCIDENTIFIER", "Estaca do bloco " + f.id], ["LoadBearing", "IFCBOOLEAN", true]]);
            A.origemPset(ep, [["Bloco", "IFCIDENTIFIER", String(f.id)]]);
            ep.volume = r6(aE * Le); out.estacas++;
          });
        }
      });
      return out;
    }
  };

  global.IfcP3 = IfcP3;
  if (typeof module !== "undefined" && module.exports) module.exports = IfcP3;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
