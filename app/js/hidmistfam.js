/* =====================================================================
 * hidmistfam.js — FAMÍLIA "MISTURADOR DE EMBUTIR" (pedido do Rogério, 29/12/2026: "Sempre que tem água quente e água fria, tem um
 * misturador. Você precisa criar esse misturador real, paramétrico").
 *
 * Antes disto o chuveiro com água quente só desenhava uma canopla solta na altura do ponto de AQ: a água quente morria ali, sem se
 * juntar com a fria. A peça que faltava é a de verdade: o BRUTO que fica dentro da parede (corpo com as entradas de AQ e AF e a saída
 * misturada) e o ACABAMENTO que aparece (volantes ou placa com alavanca), em sólidos separados, com os conectores do bruto.
 *
 * Motor PURO (ES5, Node-testável), como o js/hidhidrometro.js. Quem usa:
 *   js/hidfamilias.js   → todas() junta a família ao catálogo
 *   js/hidlouca.js      → recebe os geradores de forma (HidLouca.acrescentar)
 *   js/hidmistura.js    → escolhe o tipo pelo cenário e pelo DN e monta a rede em volta
 *
 *   HidMistFam.FAM_ID · HidMistFam.familia() · HidMistFam.modelos() · HidMistFam.modelo(id)
 *   HidMistFam.escolher({ cenario, dn, material, forma })  → o modelo do catálogo que atende (ou null)
 *
 * ORIGEM da família = o eixo das entradas, NA FACE ACABADA da parede. X ao longo da parede (+X = direita de quem olha a parede = ÁGUA
 * FRIA; −X = ÁGUA QUENTE), Y para cima, Z para fora da parede. O bruto fica em z = −Embutimento; o acabamento sai de z = 0.
 *
 * ⚠ TODA COTA TEM FONTE. A fonte é o Catálogo Geral Docol (o mesmo que js/hidfichadesenho.js usa), página em cada modelo:
 *   · pág. 202 — misturadores de dois registros DBC e DocolBase (tabela A, B, C, D, E, F, G, H, I, J)
 *   · pág. 80  — base monocomando 1/2" e 3/4" (00545800) e AP/BP alta vazão 3/4" (00330406)
 *   · pág. 81  — base monocomando banheira/chuveiro 1/2" (00237300) e ducha higiênica (00545900)
 *   · pág. 233 — misturador baseTec PPR para chuveiro 20 e 25 mm (00557700 e 00557800)
 *   · pág. 71  — acabamentos monocomando Epic (placa 160 × 160 × 8 mm)
 *   · pág. 44  — acabamento DocolBase (canopla Ø 58 × 40 mm, volante Ø 57 × 25 mm)
 *   A cota que o desenho NÃO traz vai no `conferir` do tipo, com o que foi usado no lugar. Nada entra calado.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, arq) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  /* o mesmo arquivo dos outros metais Docol (js/hidfamilias.js); a edição não vem impressa nele */
  var LINK = "https://api.aecweb.com.br/cls/catalogos/docol/catalogo_geral_de_produtos.pdf";
  var FAM_ID = "hid-misturador-embutir", GRUPO = "Catálogo", LATAO = "Latão", CROMO = "Metal cromado", VERDE = "Polietileno verde", VERMELHO = "Vermelho", BRANCO = "Branco";
  var CATALOGO = "Docol, Catálogo Geral";
  /* ⚠ PREÇO DO MODELO SEM COMPOSIÇÃO (29/12/2026). A SINAPI só tem o monocomando de chuveiro (89354). Nos outros, o tipo declara as referências de mercado que o formam e a
     composição de que sai a mão de obra: o quadro (tools/gerar-hid-pecas.js) e o orçamento do modelo (js/orcmodelo.js) leem a MESMA declaração, então não divergem. O valor
     nunca fica aqui — vem da tabela conferida (dados-fonte/hidro/precos-mercado/misturadores-embutir.json).
     Os corpos de dois registros (DBC, DocolBase e baseTec PPR) não trazem o acabamento, e sem ele o misturador sairia mais barato que o registro que ele substitui: entram 2
     acabamentos de REFERÊNCIA, o Docol Trio para base DocolBase (o da pág. 44, o mesmo que o 3D desenha; a pág. 233 diz que o misturador aceita qualquer acabamento
     DocolBase). O vendido hoje é o Nova Trio 01257906. */
  var ACAB_REF = "01257906", MO_VIZINHA = "89354";

  /* hid:geometria-inicio — cotas do catálogo (mm) e proporções do desenho das peças; nenhuma é valor de norma nem de dimensionamento */
  /* FORMAS: 1 dois registros com a saída para cima · 2 dois registros com a saída para a frente · 3 baseTec PPR · 4 monocomando 3 vias ·
     5 monocomando alta vazão · 6 monocomando com desviador (banheira e chuveiro) · 7 monocomando da ducha higiênica */
  var FORMA = { DOIS_CIMA: 1, DOIS_FRENTE: 2, PPR: 3, MONO: 4, ALTA: 5, DESVIADOR: 6, DUCHA: 7 };
  /* cotas: A entre os dois comandos · B de face a face das entradas · Ha do eixo das entradas à boca da saída de cima · Hb do eixo ao fundo (ou à saída de baixo) ·
     R raio do corpo · D do eixo à ponta da haste · E0/E1 do eixo à face acabada, mínimo e máximo · Hf do eixo à boca da saída frontal · Yc comando acima das entradas ·
     Yd desviador acima das entradas */
  var MODELOS = [
    { id: "dbc-12", codigo: "00394200", nome: "DBC para chuveiro 1/2\" (dois registros)", cenario: "chuveiro", forma: 1, pag: 202, A: 190, B: 248, C: 103.6, D: 88.5, E0: 37, E1: 47, I: 49.5, G: 91, rosca: "1/2", roscaSaida: "1/2", dn: 20, vazao: 13.23, vazaoP: 20, pmax: 1400, tmax: 70 },
    { id: "dbc-34", codigo: "00393900", nome: "DBC para chuveiro 3/4\" (dois registros)", cenario: "chuveiro", forma: 1, pag: 202, A: 194, B: 252, C: 105.8, D: 88.5, E0: 36, E1: 46, I: 53.5, G: 92, rosca: "3/4", roscaSaida: "1/2", dn: 25, vazao: 13.23, vazaoP: 20, pmax: 1400, tmax: 70 },
    { id: "docolbase-34", codigo: "00169300", nome: "DocolBase para chuveiro ou banheira 3/4\" (dois registros)", cenario: "chuveiro", forma: 1, pag: 202, A: 194, B: 252, C: 105.8, D: 88.5, E0: 36, E1: 46, I: 53.5, G: 92, rosca: "3/4", roscaSaida: "1/2", dn: 25, vazao: 15.93, vazaoP: 20, pmax: 1400, tmax: 70 },
    { id: "ppr-20", codigo: "00557700", nome: "baseTec PPR para chuveiro 20 mm (corpo único, termofusão)", cenario: "chuveiro", forma: 3, pag: 233, A: 190, B: 266, D: 95, E0: 41, E1: 51, sobe: 32, alto: 56, Dm: 51, solda: "ppr", dn: 20, pmin: 20, pmax: 600, tmax: 80 },
    { id: "ppr-25", codigo: "00557800", nome: "baseTec PPR para chuveiro 25 mm (corpo único, termofusão)", cenario: "chuveiro", forma: 3, pag: 233, A: 190, B: 266, D: 94.8, E0: 41, E1: 51, sobe: 38, alto: 61.7, Dm: 51, solda: "ppr", dn: 25, pmin: 20, pmax: 600, tmax: 80 },
    { id: "mono-34", codigo: "00545800", nome: "Monocomando para chuveiro ou banheira 1/2\" e 3/4\"", cenario: "chuveiro", forma: 4, pag: 80, A: 0, B: 74, sobe: 43, desce: 37, D: 88, E0: 34, E1: 50, rosca: "3/4", roscaSaida: "3/4", dn: 25, pmin: 40, vazao: 13, vazaoP: 40, tmax: 70, sinapi: "89354", acab: "00635706",
      conferir: ["a ponta da haste do comando não é cotada no desenho da pág. 80 (usada a proporção do desenho, 88 mm do eixo)", "o adaptador de 1/2\" que vem com a base aumenta a distância entre as faces e o desenho não cota quanto"] },
    { id: "alta-34", codigo: "00330406", nome: "Monocomando para chuveiro AP/BP alta vazão 3/4\"", cenario: "chuveiro", forma: 5, pag: 80, A: 0, B: 90, sobe: 54.5, desce: 24.2, Yc: 5.5, Dm: 58.4, D: 91.6, E0: 28.5, E1: 44.5, rosca: "3/4", roscaSaida: "3/4", dn: 25, pmin: 20, vazao: 14, vazaoP: 20, tmax: 70, sinapi: "89354", acab: "00636706" },
    { id: "desviador-12", codigo: "00237300", nome: "Monocomando para banheira e chuveiro 1/2\" (com desviador)", cenario: "chuveiro_ducha", forma: 6, pag: 81, A: 0, B: 56, sobe: 89.8, desce: 54.2, Yc: 4.9, Yd: 51.4, Dm: 45, D: 91.8, E0: 23.9, E1: 45.5, rosca: "1/2", roscaSaida: "1/2", dn: 20, pmin: 50, vazao: 9, vazaoP: 50, tmax: 70, acab: "00635906" },
    { id: "dbc-ducha-12", codigo: "00416800", nome: "DBC para banheira ou ducha higiênica 1/2\" (dois registros)", cenario: "ducha_higienica", forma: 2, pag: 202, A: 190, B: 248, C: 103.6, D: 88.5, E0: 37, E1: 47, I: 49.5, G: 91, rosca: "1/2", roscaSaida: "1/2", dn: 20, vazao: 7, vazaoP: 20, pmax: 1400, tmax: 70 },
    { id: "dbc-ducha-34", codigo: "00416700", nome: "DBC para banheira ou ducha higiênica 3/4\" (dois registros)", cenario: "ducha_higienica", forma: 2, pag: 202, A: 194, B: 252, C: 105.8, D: 88.5, E0: 36, E1: 46, I: 55.5, G: 92, rosca: "3/4", roscaSaida: "1/2", dn: 25, vazao: 7, vazaoP: 20, pmax: 1400, tmax: 70 },
    { id: "docolbase-ducha-34", codigo: "00132300", nome: "DocolBase para ducha higiênica ou banheira 3/4\" (dois registros)", cenario: "ducha_higienica", forma: 2, pag: 202, A: 194, B: 252, C: 105.8, D: 88.5, E0: 36, E1: 46, I: 55.5, G: 92, rosca: "3/4", roscaSaida: "1/2", dn: 25, vazao: 12.09, vazaoP: 20, pmax: 1400, tmax: 70 },
    { id: "mono-ducha", codigo: "00545900", nome: "Monocomando para ducha higiênica AP/BP 1/2\" e 3/4\"", cenario: "ducha_higienica", forma: 7, pag: 81, A: 0, B: 115, sobe: 56, desce: 110, D: 99, E0: 36, E1: 52, rosca: "3/4", roscaSaida: "1/2", dn: 25, pmin: 20, vazao: 8, vazaoP: 20, tmax: 70, acab: "00635706", Hf: 45, fundo: 19,
      conferir: ["o quanto o joelho da saída avança para a frente não é cotado no desenho da pág. 81 (usada a proporção do desenho, 45 mm do eixo)"] }
  ];
  /* acabamentos com cota lida: DocolBase (pág. 44) e a placa Epic (pág. 71) */
  var ACAB = { canoplaD: 58, canoplaH: 40, volanteD: 57, volanteH: 25, pagDois: 44, placa: 160, placaE: 8, pagMono: 71, desviador: 46 };

  /* cota derivada com a conta escrita: o raio do corpo e a altura da saída vêm da própria tabela */
  function cotas(m) {
    var c = { A: m.A || 0, B: m.B, D: m.D, E0: m.E0, E1: m.E1, Yc: m.Yc || 0, Yd: m.Yd || 0, R: 0, Ha: 0, Hb: 0, Hf: 0, Rb: 0, conta: [] };
    if (m.forma === 1 || m.forma === 2) {
      c.R = m.C - m.D; c.conta.push("raio do corpo = C − D = " + txtN(m.C) + " − " + txtN(m.D) + " = " + txtN(c.R) + " mm");
      if (m.forma === 1) { c.Ha = m.I - c.R; c.conta.push("do eixo à boca da saída = I − raio = " + txtN(m.I) + " − " + txtN(c.R) + " = " + txtN(c.Ha) + " mm"); }
      else { c.Hf = m.I - c.R; c.Ha = c.R; c.conta.push("do eixo à boca da saída frontal = I − raio = " + txtN(m.I) + " − " + txtN(c.R) + " = " + txtN(c.Hf) + " mm"); }
      c.Hb = c.R;
    } else {
      c.Ha = m.sobe; c.Hb = m.forma === 3 ? m.alto - m.sobe : m.desce;
      c.R = m.forma === 3 ? m.alto - m.sobe : (m.rosca === "3/4" ? 16.5 : 13.5); c.Rb = (m.Dm || 58) / 2;
      if (m.forma === 3) c.conta.push("raio do corpo = altura − saída = " + txtN(m.alto) + " − " + txtN(m.sobe) + " = " + txtN(c.R) + " mm");
    }
    c.Emb = (m.E0 + m.E1) / 2;
    return c;
  }
  function txtN(v) { return String(Math.round(v * 10) / 10).replace(".", ","); }

  /* =================================================================== FORMA */
  function ferramentas() { var L = dep("HidLouca", "./hidlouca.js"); return L ? L._f : null; }
  function parte(F, id, nome, mat, acess) { return { id: id, nome: nome, material: mat, acessorio: !!acess, m: F.Malha() }; }
  function haste(F, m, a, b, r, n) {
    var d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]), ch = Math.min(r * 0.2, L * 0.2);
    F.torno(m, [[0, 0], [r - ch, 0, 1], [r, ch, 1], [r, L - ch, 1], [r - ch, L, 1], [0, L]], n, { c: a, eixo: d });
  }
  /* bolsa com a boca ABERTA (rosca fêmea ou solda): parede de fora, a beira, o furo e o fundo, para o tubo entrar de verdade no desenho */
  function bolsa(F, m, fundo, boca, r, ri, prof, n, sextavada) {
    var d = [boca[0] - fundo[0], boca[1] - fundo[1], boca[2] - fundo[2]], L = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]), pr = Math.min(prof, L * 0.95);
    F.torno(m, [[0, 0], [r * 0.9, 0, 1], [r, L * 0.12, 1], [r, L - 0.001, 1], [r - 0.001, L, 1], [ri, L, 1], [ri, L - pr, 1], [0, L - pr]], sextavada ? 6 : n, { c: fundo, eixo: d });
  }
  function comando(F, m, x, y, z0, ponta, raio, n) {
    /* castelo do registro: porca, corpo roscado e a haste estriada até a ponta (cota D) */
    F.torno(m, [[0, 0], [raio, 0, 1], [raio, 0.012, 1], [raio * 0.84, 0.0125, 1], [raio * 0.84, ponta * 0.42, 1], [raio * 0.5, ponta * 0.43, 1], [raio * 0.5, ponta * 0.70, 1], [raio * 0.3, ponta * 0.71, 1], [raio * 0.3, ponta - 0.0008], [raio * 0.24, ponta, 1], [0, ponta]], n, { c: [x, y, z0], eixo: [0, 0, 1] });
  }
  /* o BRUTO. Origem no eixo das entradas; z = 0 no eixo (a família o põe em −Embutimento) */
  function geoBruto(P, q) {
    var F = ferramentas(), n = q.N >= 32 ? 20 : (q.N >= 20 ? 12 : 8), f = Math.round(P.forma), s, out = [];
    var A = P.A, B = P.B, R = P.R, Ha = P.Ha, Hb = P.Hb, D = P.D, corpo = parte(F, "corpo", f === 3 ? "Corpo PPR" : "Corpo bruto", f === 3 ? VERDE : LATAO), m = corpo.m;
    var ri = P.ri; out.push(corpo);
    if (f === 1 || f === 2) {
      var hs = parte(F, "castelos", "Castelos dos registros", LATAO); out.push(hs);
      for (s = -1; s <= 1; s += 2) {
        haste(F, m, [s * (A / 2 - 0.021), 0, 0], [s * (A / 2 + 0.021), 0, 0], R * 0.93, n);                     /* o corpo de cada registro */
        bolsa(F, m, [s * (A / 2 + 0.008), 0, 0], [s * B / 2, 0, 0], R, ri, 0.014, n, true);                       /* a entrada sextavada, rosca fêmea */
        bolsa(F, m, [s * (A / 2 - 0.018), 0, 0], [s * (A / 2 - 0.045), 0, 0], R * 0.95, R * 0.62, 0.004, n);       /* a luva soldada no tubo do meio */
        comando(F, hs.m, s * A / 2, 0, R * 0.55, D - R * 0.55, R * 0.86, n);
      }
      if (f === 1) {
        F.tubo(m, [[-A / 2 + 0.042, 0, 0], [-0.034, 0, 0], [0, R * 0.42, 0], [0.034, 0, 0], [A / 2 - 0.042, 0, 0]], R * 0.66, n, { rc: 0.03, arco: q.arco, up: [0, 0, 1] });   /* o tubo do meio, arqueado como na foto */
        bolsa(F, m, [0, R * 0.2, 0], [0, Ha, 0], R * 0.86, ri * 0.82, 0.014, n);
      } else {
        F.tubo(m, [[-A / 2 + 0.042, 0, 0], [-0.034, 0, 0], [0, 0, R * 0.42], [0.034, 0, 0], [A / 2 - 0.042, 0, 0]], R * 0.66, n, { rc: 0.03, arco: q.arco, up: [0, 1, 0] });
        bolsa(F, m, [0, 0, R * 0.2], [0, 0, P.Hf], R * 0.86, ri * 0.82, 0.014, n);
      }
    } else if (f === 3) {
      var pr = parte(F, "protetores", "Protetores da obra", VERMELHO), lt = parte(F, "castelos", "Castelos dos registros", LATAO), rt = R * 0.72; out.push(pr, lt);
      haste(F, m, [-A / 2, 0, 0], [A / 2, 0, 0], rt, n);
      for (s = -1; s <= 1; s += 2) {
        F.torno(m, [[0, -R], [R * 0.96, -R, 1], [R, -R * 0.5], [P.Rb * 0.92, R * 0.7], [P.Rb * 0.92, P.Zr, 1], [0, P.Zr]], n, { c: [s * A / 2, 0, 0], eixo: [0, 0, 1] });
        bolsa(F, m, [s * (A / 2 + R * 0.6), 0, 0], [s * B / 2, 0, 0], R * 0.82, ri, 0.0145, n);
        F.torno(pr.m, [[0, 0], [P.Rb, 0, 1], [P.Rb, 0.010, 1], [P.Rb * 0.8, 0.0105, 1], [P.Rb * 0.7, 0.026, 1], [0, 0.026]], n, { c: [s * A / 2, 0, P.Zr], eixo: [0, 0, 1] });
        comando(F, lt.m, s * A / 2, 0, P.Zr + 0.024, D - P.Zr - 0.024, 0.011, n);
      }
      bolsa(F, m, [0, 0, 0], [0, Ha, 0], R * 0.82, ri, 0.0145, n);
    } else {
      var hm = parte(F, "comando", "Haste do cartucho", BRANCO), y1 = f === 7 ? -0.012 : Ha; out.push(hm);
      /* o barril do cartucho, à frente do corpo; as entradas dos lados */
      F.torno(m, [[0, 0], [P.Rb * 0.93, 0, 1], [P.Rb, 0.003], [P.Rb, D * 0.55, 1], [P.Rb * 0.88, D * 0.6], [P.Rb * 0.62, D * 0.72, 1], [0, D * 0.72]], q.N, { c: [0, P.Yc, R * 0.35], eixo: [0, 0, 1] });
      F.torno(hm.m, [[0, 0], [0.0062, 0, 1], [0.0062, D * 0.28 - R * 0.35, 1], [0, D * 0.28 - R * 0.35]], 8, { c: [0, P.Yc, D * 0.72 + R * 0.35], eixo: [0, 0, 1] });
      haste(F, m, [-B / 2 + 0.016, 0, 0], [B / 2 - 0.016, 0, 0], R * 0.9, n);
      for (s = -1; s <= 1; s += 2) bolsa(F, m, [s * (B / 2 - 0.018), 0, 0], [s * B / 2, 0, 0], R, ri, 0.013, n, f === 4 || f === 7);
      if (f === 7) {
        /* a saída desce por um tubo curvo e vira para a frente (joelho com rosca 1/2"); em cima, o tampão */
        F.tubo(m, [[0, 0, 0], [0, -Hb, 0], [0, -Hb, P.Hf]], R * 0.55, n, { rc: 0.022, arco: q.arco, up: [1, 0, 0] });
        bolsa(F, m, [0, -Hb, P.Hf - 0.018], [0, -Hb, P.Hf], R * 0.86, ri * 0.8, 0.012, n);
        haste(F, m, [0, 0, 0], [0, Ha, 0], R * 0.8, n);
      } else {
        bolsa(F, m, [0, 0, 0], [0, y1, 0], R, P.ris, 0.013, n);
        if (f === 6) {
          bolsa(F, m, [0, 0, 0], [0, -Hb, 0], R, P.ris, 0.013, n);
          F.torno(m, [[0, 0], [0.017, 0, 1], [0.017, 0.026, 1], [0.010, 0.027, 1], [0, 0.027]], n, { c: [0, P.Yd, R * 0.4], eixo: [0, 0, 1] });
          F.torno(hm.m, [[0, 0], [0.0035, 0, 1], [0.0035, 0.034, 1], [0, 0.034]], 8, { c: [0, P.Yd, R * 0.4 + 0.026], eixo: [0, 0, 1] });
        } else haste(F, m, [0, 0, 0], [0, -Hb, 0], f === 4 ? R : R * 0.98, f === 4 ? 6 : n);   /* o tampão G 3/4" da base de 3 vias, ou o fundo do corpo */
      }
    }
    return out;
  }
  /* o ACABAMENTO: z = 0 na face acabada. forma 1 = dois volantes com canopla (DocolBase); 2 = placa com alavanca (Epic) */
  function geoAcab(P, q) {
    var F = ferramentas(), n = q.N, pt = parte(F, "acabamento", "Acabamento cromado", CROMO), m = pt.m, s, k;
    if (Math.round(P.acab) === 1) {
      for (s = -1; s <= 1; s += 2) {
        var c = [s * P.A / 2, 0, 0], rc = P.cD / 2, rv = P.vD / 2, h = P.cH, hv = P.vH;
        F.torno(m, [[0, 0], [rc * 0.97, 0, 1], [rc, 0.0016], [rc * 0.985, 0.005, 1], [rc * 0.72, h * 0.34], [rc * 0.52, h * 0.7], [rc * 0.5, h, 1], [0, h]], n, { c: c, eixo: [0, 0, 1] });
        F.torno(m, [[0, 0], [rv * 0.55, 0, 1], [rv * 0.94, hv * 0.14], [rv, hv * 0.45], [rv * 0.97, hv * 0.82], [rv * 0.82, hv, 1], [0, hv]], n, { c: [c[0], 0, h], eixo: [0, 0, 1] });
        /* os vincos de pega do volante */
        if (q.N >= 20) for (k = 0; k < 6; k++) { var a = Math.PI * 2 * k / 6 + 0.26; haste(F, m, [c[0] + rv * 0.965 * Math.cos(a), rv * 0.965 * Math.sin(a), h + hv * 0.2], [c[0] + rv * 0.965 * Math.cos(a), rv * 0.965 * Math.sin(a), h + hv * 0.8], 0.0024, 5); }
      }
    } else {
      F.caixaR(m, { x0: -P.L / 2, x1: P.L / 2, y0: P.Yp - P.L / 2, y1: P.Yp + P.L / 2, z0: 0, z1: P.esp, r: 0.0015, rad: 0.009 }, { k: 4, kv: 1 });
      /* a capa cromada cobre o barril do cartucho que passa da parede; o cubo da alavanca cobre a ponta da haste */
      var zc = Math.max(P.esp + 0.012, P.Zb + 0.002), zh = Math.max(zc + 0.014, P.Zh + 0.004), rb = P.Rb + 0.003;
      F.torno(m, [[0, 0], [rb, 0, 1], [rb, zc - P.esp - 0.002], [rb - 0.002, zc - P.esp, 1], [0, zc - P.esp]], n, { c: [0, P.Yc, P.esp], eixo: [0, 0, 1] });
      F.torno(m, [[0, 0], [0.024, 0, 1], [0.0235, zh - zc - 0.004], [0.020, zh - zc, 1], [0, zh - zc]], n, { c: [0, P.Yc, zc], eixo: [0, 0, 1] });
      /* a alavanca pende do cubo, curva para fora na ponta */
      F.tubo(m, [[0, P.Yc + 0.010, zh - 0.009], [0, P.Yc - 0.030, zh - 0.003], [0, P.Yc - 0.090, zh + 0.018]], 0.0095, 10, { rc: 0.03, arco: q.arco, up: [1, 0, 0] });
      if (P.Yd > 0) F.torno(m, [[0, 0], [0.006, 0, 1], [0.006, 0.014], [0.009, 0.018], [0.009, 0.026], [0.006, 0.030, 1], [0, 0.030]], n, { c: [0, P.Yd, P.esp], eixo: [0, 0, 1] });
      /* as marcas de quente (esquerda) e fria (direita), como na placa do catálogo */
      if (q.N >= 20) {
        var vq = parte(F, "marca-quente", "Marca de água quente", VERMELHO, true), vf = parte(F, "marca-fria", "Marca de água fria", "Azul", true);
        for (k = 0; k < 3; k++) {
          F.caixaR(vq.m, { x0: -0.046, x1: -0.034 - k * 0.0025, y0: P.Yc - 0.012 - k * 0.006, y1: P.Yc - 0.009 - k * 0.006, z0: P.esp - 0.0004, z1: P.esp + 0.0005, r: 0.0001, rad: 0.0002 }, { k: 1, kv: 1 });
          F.caixaR(vf.m, { x0: 0.034 + k * 0.0025, x1: 0.046, y0: P.Yc - 0.012 - k * 0.006, y1: P.Yc - 0.009 - k * 0.006, z0: P.esp - 0.0004, z1: P.esp + 0.0005, r: 0.0001, rad: 0.0002 }, { k: 1, kv: 1 });
        }
        return [pt, vq, vf];
      }
    }
    return [pt];
  }
  function registrar() {
    var L = dep("HidLouca", "./hidlouca.js"); if (!L || !L.acrescentar) return false;
    L.acrescentar("misturador_bruto", geoBruto, 4200); L.acrescentar("misturador_acabamento", geoAcab, 3200);
    return true;
  }

  /* ================================================================= FAMÍLIA */
  function P(nome, tipoDado, valor, grupo, descricao, escopo) { return { nome: nome, tipoDado: tipoDado, escopo: escopo || "tipo", valor: valor, grupo: grupo || GRUPO, descricao: descricao }; }
  function parametros() {
    var T = "Medidas do catálogo", I = "Instalação", U = "Uso e desempenho";
    return [
      P("Fabricante", "texto", "Docol", GRUPO, "Fabricante"), P("Linha", "texto", "", GRUPO, "Linha"), P("Codigo", "texto", "", GRUPO, "Código do bruto no catálogo do fabricante (não é código SINAPI)"),
      P("Codigo_acabamento", "texto", "", GRUPO, "Código do acabamento no catálogo do fabricante (vazio = a linha de acabamento é escolha do projeto)"),
      P("Ref_mercado", "texto", "", GRUPO, "Referência de mercado do bruto, quando não há composição SINAPI (vazio = o preço é o da composição)"),
      P("Ref_acab", "texto", "", GRUPO, "Referência de mercado do acabamento que entra no preço"),
      P("Ref_acab_qtd", "inteiro", 0, GRUPO, "Quantos acabamentos entram no preço (2 nos corpos de dois registros)"),
      P("Mo_composicao", "texto", "", GRUPO, "Composição SINAPI de que sai só a mão de obra quando o material é a referência de mercado"),
      P("Descricao_ficha", "texto", "", GRUPO, "Descrição como no catálogo"), P("Link_ficha", "texto", "", GRUPO, "Endereço da ficha"), P("Edicao_ficha", "texto", CATALOGO, GRUPO, "Edição da ficha"),
      P("Pagina_ficha", "inteiro", 0, GRUPO, "Página da ficha"), P("Pagina_cotas", "inteiro", 0, GRUPO, "Página do desenho cotado"), P("Cotas_ficha", "texto", "", GRUPO, "Cotas do desenho e as contas feitas com elas"),
      P("A_conferir", "simnao", false, GRUPO, "Sim = há cota que o catálogo não dá"), P("Conferir", "texto", "", GRUPO, "O que conferir neste modelo"), P("Sistemas_RA", "texto", "agua_fria, agua_quente", GRUPO, "Sistemas dos conectores"),
      P("Forma", "inteiro", 1, T, "Forma do bruto: 1 dois registros (saída para cima), 2 dois registros (saída para a frente), 3 corpo único PPR, 4 monocomando, 5 monocomando alta vazão, 6 monocomando com desviador, 7 monocomando da ducha higiênica"),
      P("Entre_registros", "comprimento", 0.19, T, "Entre os eixos dos dois registros (m; 0 = monocomando)"), P("Face_a_face", "comprimento", 0.248, T, "De face a face das duas entradas (m)"),
      P("Saida_acima", "comprimento", 0.0344, T, "Do eixo das entradas à boca da saída de cima (m)"), P("Fundo_abaixo", "comprimento", 0.0151, T, "Do eixo das entradas ao fundo do corpo ou à saída de baixo (m)"),
      P("Saida_frontal", "comprimento", 0, T, "Do eixo das entradas à boca da saída frontal (m; 0 = não tem)"), P("Raio_corpo", "comprimento", 0.0151, T, "Raio do corpo nas entradas (m)"), P("Raio_barril", "comprimento", 0, T, "Raio do barril do comando (m)"),
      P("Ponta_haste", "comprimento", 0.0885, T, "Do eixo à ponta da haste do comando (m)"), P("Comando_acima", "comprimento", 0, T, "Comando acima do eixo das entradas (m)"), P("Desviador_acima", "comprimento", 0, T, "Desviador acima do eixo das entradas (m; 0 = não tem)"),
      P("Furo_entrada", "comprimento", 0.0095, T, "Raio do furo da entrada, para o desenho (m)"), P("Furo_saida", "comprimento", 0.0078, T, "Raio do furo da saída, para o desenho (m)"),
      P("Embutimento_minimo", "comprimento", 0.037, T, "Menor distância do eixo à face acabada (m)"), P("Embutimento_maximo", "comprimento", 0.047, T, "Maior distância do eixo à face acabada (m)"),
      P("DN_agua", "numero", 20, T, "DN do tubo soldável que liga nas entradas (mm)"), P("DN_saida", "numero", 20, T, "DN do tubo da água misturada (mm)"),
      P("Rosca_entrada", "texto", "1/2", T, "Rosca fêmea das entradas (vazio = solda por termofusão)"), P("Rosca_saida", "texto", "1/2", T, "Rosca fêmea da saída (vazio = solda por termofusão)"), P("Solda", "texto", "", T, "Material que solda direto no corpo (ppr) — vazio nas peças de rosca"),
      P("Pressao_min_kPa", "numero", 0, U, "Pressão mínima de funcionamento publicada (kPa; 0 = o catálogo não diz)"), P("Pressao_max_kPa", "numero", 0, U, "Pressão máxima publicada (kPa; 0 = o catálogo não diz)"),
      P("Vazao_L_min", "numero", 0, U, "Vazão publicada (L/min) na pressão ao lado"), P("Vazao_pressao_kPa", "numero", 0, U, "Pressão da vazão publicada (kPa)"), P("Temperatura_max_C", "numero", 70, U, "Temperatura máxima da água (°C)"),
      P("Embutimento", "comprimento", 0.042, I, "Do eixo do misturador à face acabada da parede (m): dentro do campo do catálogo", "instancia"),
      P("Com_acabamento", "simnao", true, I, "Mostra o acabamento (volantes ou placa); desligado = só o bruto, como na fase de obra", "instancia"),
      P("Ponto", "texto", "", I, "Aparelho que este misturador serve (o programa preenche)", "instancia"),
      P("Uso", "texto", "chuveiro", I, "Uso do ponto: chuveiro, ducha_higienica ou banheira", "instancia"),
      P("Nome", "texto", "", I, "Identificação na prancha (ex.: MIST-01)", "instancia"),
      P("Placa_lado", "comprimento", ACAB.placa / 1000, T, "Lado da placa do acabamento monocomando (pág. 71)"), P("Placa_espessura", "comprimento", ACAB.placaE / 1000, T, "Espessura da placa do acabamento monocomando (pág. 71)"),
      P("Canopla_diametro", "comprimento", ACAB.canoplaD / 1000, T, "Diâmetro da canopla (DocolBase, pág. 44)"), P("Canopla_altura", "comprimento", ACAB.canoplaH / 1000, T, "Altura da canopla (DocolBase, pág. 44)"),
      P("Volante_diametro", "comprimento", ACAB.volanteD / 1000, T, "Diâmetro do volante (DocolBase, pág. 44)"), P("Volante_altura", "comprimento", ACAB.volanteH / 1000, T, "Altura do volante (DocolBase, pág. 44)")
    ];
  }
  function mil(v) { return Math.round(v * 10) / 10000; }
  function tipos() {
    return MODELOS.map(function (m) {
      var c = cotas(m), conf = (m.conferir || []).slice(), dois = m.forma <= 3;
      if (!m.solda) conf.push("a liga do corpo não é informada na página do misturador (desenhado na cor do latão)");
      if (!(m.pmin > 0)) conf.push("o catálogo não publica a pressão mínima deste modelo; publica a vazão de " + txtN(m.vazao) + " L/min a " + txtN(m.vazaoP) + " kPa");
      if (m.forma >= 4 && !m.Dm) conf.push("o diâmetro do barril do cartucho não é cotado na pág. " + m.pag + " (usado Ø 58 mm, o do modelo de alta vazão da pág. 80)");
      if (m.forma === 4 || m.forma === 5 || m.forma === 6 || m.forma === 7) conf.push("o diâmetro externo das bocas de rosca não é cotado (desenho pela rosca " + m.rosca + "\")");
      var leg = "B " + txtN(m.B) + "; " + (m.A ? "A " + txtN(m.A) + "; " : "") + (m.C ? "C " + txtN(m.C) + "; " : "") + "D " + txtN(m.D) + "; parede de " + txtN(m.E0) + " a " + txtN(m.E1) + " mm" + (m.I ? "; I " + txtN(m.I) : "") + (c.conta.length ? ". " + c.conta.join("; ") : "");
      return {
        id: m.id, nome: m.nome, fonte: CATALOGO + ", pág. " + m.pag + ", código " + m.codigo, avisos: [], conferir: conf, codigo: m.sinapi || "",
        valores: {
          Fabricante: "Docol", Linha: m.forma === 3 ? "baseTec PPR" : (m.forma >= 4 ? "Base monocomando" : (/^docolbase/.test(m.id) ? "DocolBase" : "DBC")), Codigo: m.codigo, Codigo_acabamento: m.acab || "", Descricao_ficha: m.nome, Link_ficha: LINK,
          Ref_mercado: m.sinapi ? "" : "misturador_embutir|" + m.codigo, Ref_acab: m.sinapi ? "" : "misturador_embutir_acab|" + (m.acab || ACAB_REF),
          Ref_acab_qtd: m.sinapi ? 0 : (m.acab ? 1 : 2), Mo_composicao: m.sinapi ? "" : MO_VIZINHA,
          Edicao_ficha: CATALOGO, Pagina_ficha: m.pag, Pagina_cotas: m.pag, Cotas_ficha: leg, A_conferir: conf.length > 0, Conferir: conf.join("; "),
          Forma: m.forma, Entre_registros: mil(c.A), Face_a_face: mil(c.B), Saida_acima: mil(c.Ha), Fundo_abaixo: mil(c.Hb), Saida_frontal: mil(m.Hf || c.Hf), Raio_corpo: mil(c.R), Raio_barril: mil(c.Rb),
          Ponta_haste: mil(c.D), Comando_acima: mil(c.Yc), Desviador_acima: mil(c.Yd), Furo_entrada: m.solda ? mil(m.dn / 2 - 0.25) : (m.rosca === "3/4" ? 0.0125 : 0.0098), Furo_saida: m.solda ? mil(m.dn / 2 - 0.25) : (m.roscaSaida === "3/4" ? 0.0125 : 0.0098),
          Embutimento_minimo: mil(m.E0), Embutimento_maximo: mil(m.E1), Embutimento: mil(c.Emb), DN_agua: m.dn, DN_saida: m.solda || m.roscaSaida === "3/4" ? m.dn : 20,
          Rosca_entrada: m.solda ? "" : m.rosca, Rosca_saida: m.solda ? "" : m.roscaSaida, Solda: m.solda || "",
          Pressao_min_kPa: m.pmin || 0, Pressao_max_kPa: m.pmax || 0, Vazao_L_min: m.vazao || 0, Vazao_pressao_kPa: m.vazaoP || 0, Temperatura_max_C: m.tmax, Uso: m.cenario === "ducha_higienica" ? "ducha_higienica" : "chuveiro"
        }
      };
    });
  }
  function solidos() {
    var pB = { forma: "Forma", A: "Entre_registros", B: "Face_a_face", R: "Raio_corpo", Ha: "Saida_acima", Hb: "Fundo_abaixo", Hf: "Saida_frontal", D: "Ponta_haste", ri: "Furo_entrada", ris: "Furo_saida", Rb: "Raio_barril", Yc: "Comando_acima", Yd: "Desviador_acima", Zr: "Embutimento_minimo - 0.008" };
    return [
      { id: "bruto", nome: "Misturador bruto (embutido)", forma: "gerada", gerador: "misturador_bruto", p: pB, x: "0", y: "0", z: "-Embutimento", rot: "0", material: LATAO,
        env: { x: "-Face_a_face/2", y: "-Fundo_abaixo", z: "-Raio_corpo", dx: "Face_a_face", dy: "Fundo_abaixo + Saida_acima", dz: "Raio_corpo + Ponta_haste" } },
      { id: "acabamento-dois", nome: "Acabamento dos dois registros (aparente)", forma: "gerada", gerador: "misturador_acabamento", visivel: "se(Com_acabamento; se(Forma <= 3; 1; 0); 0)", material: CROMO, x: "0", y: "0", z: "0", rot: "0",
        p: { acab: "1", A: "Entre_registros", cD: "Canopla_diametro", cH: "Canopla_altura", vD: "Volante_diametro", vH: "Volante_altura" },
        env: { x: "-Entre_registros/2 - Canopla_diametro/2", y: "-Canopla_diametro/2", z: "0", dx: "Entre_registros + Canopla_diametro", dy: "Canopla_diametro", dz: "Canopla_altura + Volante_altura" } },
      { id: "acabamento-mono", nome: "Acabamento monocomando (aparente)", forma: "gerada", gerador: "misturador_acabamento", visivel: "se(Com_acabamento; se(Forma >= 4; 1; 0); 0)", material: CROMO, x: "0", y: "0", z: "0", rot: "0",
        p: { acab: "2", L: "Placa_lado", esp: "Placa_espessura", Yc: "Comando_acima", Yp: "se(Desviador_acima > 0; Comando_acima + 0.0112; Comando_acima)", Yd: "Desviador_acima", Rb: "Raio_barril", Zb: "Ponta_haste*0.72 + Raio_corpo*0.35 - Embutimento", Zh: "Ponta_haste + Raio_corpo*0.35 - Embutimento" },
        env: { x: "-Placa_lado/2", y: "Comando_acima - Placa_lado/2", z: "0", dx: "Placa_lado", dy: "Placa_lado", dz: "Ponta_haste - Embutimento + 0.03" } }
    ];
  }
  /* AF à direita e AQ à esquerda de quem olha a parede (fotos das págs. 80 e 81). A saída é do sistema de água quente: a água misturada vai de 38 a 40 °C e o tubo
     tem de ser o da água quente; não existe sistema "misturada" (decisão registrada no js/hidmistura.js) */
  function conectores() {
    var lado = function (s) { return { x: s, y: 0, z: 0 }; };
    return [
      { id: "af", nome: "Água fria (direita de quem olha)", sistema: "agua_fria", dn: "DN_agua", x: "Face_a_face/2", y: "0", z: "-Embutimento", papel: "entrada", dir: lado(1), rosca: "@Rosca_entrada", roscaFemea: true, solda: "@Solda", origemPos: "ficha" },
      { id: "aq", nome: "Água quente (esquerda de quem olha)", sistema: "agua_quente", dn: "DN_agua", x: "-Face_a_face/2", y: "0", z: "-Embutimento", papel: "entrada", dir: lado(-1), rosca: "@Rosca_entrada", roscaFemea: true, solda: "@Solda", origemPos: "ficha" },
      { id: "mist", nome: "Água misturada (saída para o chuveiro)", sistema: "agua_quente", dn: "DN_saida", x: "0", y: "Saida_acima", z: "-Embutimento", visivel: "se(Forma = 2; 0; se(Forma = 7; 0; 1))", papel: "saida", dir: { x: 0, y: 1, z: 0 }, rosca: "@Rosca_saida", roscaFemea: true, solda: "@Solda", origemPos: "ficha" },
      { id: "mist2", nome: "Água misturada (saída para a banheira ou a ducha manual)", sistema: "agua_quente", dn: "DN_saida", x: "0", y: "-Fundo_abaixo", z: "-Embutimento", visivel: "se(Forma = 6; 1; 0)", papel: "saida", dir: { x: 0, y: -1, z: 0 }, rosca: "@Rosca_saida", roscaFemea: true, solda: "@Solda", opcional: true, origemPos: "ficha" }
    ];
  }
  var CACHE = null;
  function familia() {
    if (CACHE) return copia(CACHE);
    registrar();
    CACHE = {
      id: FAM_ID, nome: "Misturador de embutir (água fria + quente)", categoria: "loucas", hospedagem: "livre", pset: "RA_Hidro", origem: "HidMistFam", aparelhoPrograma: null, faceParede: 0, embutido: true,
      descricao: "Misturador de embutir para chuveiro, banheira e ducha higiênica: o bruto dentro da parede (duas entradas e a saída misturada) e o acabamento aparente. Água quente à esquerda e água fria à direita de quem olha a parede. " +
        "Origem no eixo das entradas, na face acabada. O programa coloca e liga sozinho em todo ponto que recebe as duas águas. [Gerada por HidMistFam — não editar à mão.]",
      avisos: ["Cotas do Catálogo Geral Docol, páginas 71, 80, 81, 202 e 233. O que o desenho não cota está no Conferir de cada tipo."],
      sistemas: ["agua_fria", "agua_quente"], parametros: parametros(), tipos: tipos(), solidos: solidos(), conectores: conectores(),
      quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Misturador de embutir para água fria e quente, bruto e acabamento" }
    };
    return copia(CACHE);
  }
  /* hid:geometria-fim */

  function modelos() { return copia(MODELOS); }
  function modelo(id) { var i; for (i = 0; i < MODELOS.length; i++) if (MODELOS[i].id === id) { var m = copia(MODELOS[i]); m.cotas = cotas(MODELOS[i]); return m; } return null; }
  /* O TIPO PELO CENÁRIO. Dois registros (DBC) é o padrão: serve PVC na fria e PPR na quente sem peça especial e o catálogo dá vazão já a 0,2 kgf/cm², a pressão de casa com
     caixa d'água. O monocomando de 3 vias pede 0,4 kgf/cm² (4 m de coluna de água) e fica como escolha do projetista. O corpo PPR só entra quando as DUAS redes são PPR. */
  function escolher(o) {
    o = o || {}; var cen = o.cenario || "chuveiro", dn = Number(o.dn) || 0, forma = o.forma || "dois", alvo = dn > 20 ? 25 : 20, lista;   // hid:ok DN comercial: 20 = 1/2", 25 = 3/4"
    var quer = { dois: { 1: 1, 2: 1 }, ppr: { 3: 1 }, mono: { 4: 1, 5: 1, 6: 1, 7: 1 } }[forma] || { 1: 1, 2: 1 };   // hid:ok número da forma
    lista = MODELOS.filter(function (m) { return m.cenario === cen && quer[m.forma]; });
    if (!lista.length) lista = MODELOS.filter(function (m) { return m.cenario === cen; });
    var ex = lista.filter(function (m) { return m.dn === alvo; });
    var m = (ex.length ? ex : lista)[0]; return m ? modelo(m.id) : null;
  }
  function ehMisturador(famId) { return famId === FAM_ID; }

  var HidMistFam = { VERSAO: 1, FAM_ID: FAM_ID, FORMA: FORMA, familia: familia, modelos: modelos, modelo: modelo, escolher: escolher, ehMisturador: ehMisturador, registrar: registrar };
  global.HidMistFam = HidMistFam;
  if (typeof module !== "undefined" && module.exports) module.exports = HidMistFam;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
