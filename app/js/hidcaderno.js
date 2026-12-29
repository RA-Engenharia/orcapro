/* =====================================================================
 * hidcaderno.js — CADERNO HIDROSSANITÁRIO POR AMBIENTE + o BLOCO DE AMBIENTE das pranchas (Casa 487, R01, 29/10/2026).
 * Motor PURO, ES5, sem DOM. Usa os internos do js/hidpranchas.js (HidPranchas._int).
 *
 *   HidCaderno.gerar(resultado, modelo, opcoes) → { ok, paginas: [{ numero, titulo, svg, tipo }], ambientes, avisos, verificacao }
 *   HidCaderno.exportar(r, "pdf")                 PDF vetorial (js/svgpdf.js)
 *   HidCaderno.ambientesDoModelo(c, pv)           os ambientes (cômodos do modelo) que têm instalação hidráulica
 *   HidCaderno.blocoAmbiente(c, D, A, am, pv, o)  desenha o BLOCO de um ambiente (planta + isométrico + tabelas) no retângulo A da folha D
 *   HidCaderno.folhaAmbientes(c, def)             a folha de pranchas (A1) com 2 blocos de ambiente
 *
 * O BLOCO DE AMBIENTE segue a folha de referência do padrão RA (esgoto da lavanderia)
 * (PADRAO-HIDRO.md §4): planta do ambiente à esquerda, ISOMÉTRICO 30° no centro com o BALÃO DE CÓDIGO (S-1, F-2…) em cada peça, e à direita as
 * tabelas "Tubos" e "Conexões" (quantidade · descrição · código) e as notas. Cores dos tubos = padrão RA hidráulica v1.0.
 * NADA É INVENTADO: tubo, conexão, DN, comprimento e altura vêm da rede (BimInst.rede) e do resultado do cálculo.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — módulo de DESENHO (mm de papel, px, proporção de vista, cores): nenhum valor de norma aqui (valor de norma vem só da biblioteca de normas, fora deste módulo) */

  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  function HP() { return dep("HidPranchas", "./hidpranchas.js"); }
  function I() { var h = HP(); return h && h._int ? h._int : null; }
  function PDFm() { return dep("SvgPdf", "./svgpdf.js"); }
  function BIm() { return dep("BimInst", "./biminst.js"); }
  function GEOa() { return dep("ArqGeo", "./arqgeo.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }

  /* hid:fisica-inicio — geometria de desenho do caderno (mm de papel) e a paleta da casa (08_cores\paleta_casa487_R00.html): nenhum valor de norma */
  var K = {
    cabCurto: { "Abrev.": "Abr.", "DN (mm)": "DN", "Compr. (m)": "m", "Descrição": "Descr.", "Código": "Cód." },   /* a forma curta do cabeçalho quando nem a letra a 70 % cabe na coluna (tabelaCaderno) */
    cor: { tinta: "#2E4050", offwhite: "#F1EDE4", areia: "#D4C3A0", terracota: "#B5694A", terracotaEsc: "#9C4F36", grafite: "#2b2b2b", cinza: "#7a7a7a", faixa: "#E7E2D6" },
    A3: [420, 297], margem: 10, cabecalho: 15, rodape: 12,
    denComShaft: 25,   /* até que escala a planta do cômodo cede para mostrar a coluna que corre fora dele */
    escalasPlanta: [20, 25, 50, 75, 100],   /* a maior que cabe (23/12/2026): na 1:75 e na 1:100 os rótulos do banheiro se amontoavam com metade da coluna vazia */ colunaPlanta: 15, colunaPlantaSem: 3,
    /* R05 (Casa 487): a planta do ambiente NÃO leva balão de conexão (como a folha da Tânia: os S-n/F-n ficam no isométrico e nas tabelas); só DN, cotas e setas */
    baloesNaPlanta: false,
    foraDaPlanta: /janela|porta|cortina|lustre|luminaria|coifa|tapete|espelho|(^|-)tv|painel|ripado|carro|piscina|^hid-pisc|^hid-tubo|^hid-conex/i,
    /* LIMPEZA das pranchas (17/11/2026, casa de 84 folhas): folha com tubo/peça mínima não sai; ambiente duplicado (mesmo nome, caixas sobrepostas) é um só */
    limpeza: { tuboMinM: 0.5, sobrepoe: 0.5 },
    pontosVistaMin: 2,   /* a vista cotada só entra com 2 pontos ou mais do sistema na parede; senão a planta ocupa a coluna */ folgaPlanta: 0.15, folgaAmbMax: 1.1, plantaMax: { x: 5.2, z: 3.6 },   /* até que tamanho (m) o recorte cresce para mostrar a parede de onde a cota sai: o que ainda cabe na 1:50 */
    colunas: [0.30, 0.43, 0.27], gapBloco: 4, hTitBloco: 11, tituloK: 0.45,   /* o título de vista da referência (8,5 mm) encolhido para o bloco do caderno: nome 3,8 mm, círculo de 5,9 mm */
    perspKMax: 70, perspMargem: 4, faixaTituloIso: 9, folgaTituloIso: 8,   /* hid:ok mm de papel entre o fim do desenho e o título dele */
   
    /* HIDRO-3D (29/10/2026): página/bloco por AMBIENTE e GRUPO DE SISTEMA (água | esgoto+ventilação | pluvial | gás), como a folha da Tânia ("ESGOTO - LAVANDERIA"):
       planta de detalhe na 1:25 (ou a primeira escala que couber), vista cotada, isométrico maior e tabelas só do grupo */
    denAlvo: 50, gapFolha: 6,   /* a escala que a planta e as elevações do cômodo procuram; o respiro entre os dois blocos da folha (mm) */
    maxElevacoes: 3, folgaCelula: 0.5,   /* quantas elevações a folha do cômodo traz no máximo (a planta divide a coluna com elas) e a folga em volta de cada uma (mm) */
    ladoALado: 150, fracPlanta: 0.44,   /* mm de coluna a partir dos quais planta e elevação ficam lado a lado; a parte da planta */
    semTabela: 0.52,   /* fração da largura para planta + elevação quando as tabelas saem do bloco (o resto é do isométrico) */
    semTabelaOpcoes: [0.52, 0.56, 0.60, 0.64],
    denPlantaBoa: 25,   /* a planta do cômodo já está boa na 1:25: acima disso (1:20) só se não custar escala de elevação */
    fTElev: 0.60,   /* até esta largura a coluna cresce também por causa de uma elevação; acima dela, só se a PLANTA ganhar escala (o isométrico não encolhe por uma elevação) */   /* a coluna de planta + elevação cresce (o isométrico cede) só quando isso melhora uma escala (paredesDaFolha) */
    folgaSob: 6,   /* mm: a cadeia de cotas da elevação desce quando o número dela cai num rótulo, e embaixo desta não há outra vista para absorver: o título saía por fora da moldura */
    folgaIso: 14,   /* mm em volta do isométrico, além da margem, para o balão da coluna e os rótulos de cima e de baixo */
    detalhe: { cortaY: 2.4, denMin: 20, colunas: [0.36, 0.38, 0.26], fPlanta: 0.50, fVista: 0.38, perspKMax: 110 },
    linhaTab: 4.6, notaH: 2.5, entreLinhas: 1.35,
    ptAltura: 0.6,   /* altura de ponto padrão (m), só como texto de nota quando o ponto não traz y */
    /* COTAS DE LOCAÇÃO (14/11/2026, pedido do Rogério, referência "Det. Esgoto - Banheiro 1:20"): da face interna da parede ao EIXO de cada ponto
       (aparelho, ralo, caixa sifonada) e de cada mudança de direção do esgoto, nas duas direções. Geometria de papel (mm) e de modelo (m); nenhum valor de norma. */
    cotaLocacao: true,                       /* desliga o bloco (controle negativo dos testes) */
    cotaLocOff0: 6, cotaLocPasso: 6,         /* afastamento da 1ª cadeia do contorno e passo entre cadeias empilhadas (mm de papel) */
    cotaLocMargem: 12,                       /* faixa reservada por lado do papel para a 1ª cadeia (mm); cada cadeia a mais soma o passo */
    cotaLocFolgaTexto: 3, cotaLocTentativas: 4, cotaLocFora: 3.5,   /* faixa de texto da cota (mm) para desviar de rótulos, e quantos passos a cadeia pode se afastar para isso */
    cotaLocChamada: 2.5,                     /* comprimento da linha de chamada junto da cadeia (mm) */
    cotaLocMinCm: 10,                        /* distância mínima (cm) entre duas cotas da mesma cadeia (pré-filtro; o ajuste fino é pela escala, afinarLocacao) */
    cotaLocFolgaTraco: 2.6,                  /* sobra (mm) que o trecho precisa ter além da largura do texto: os dois traços oblíquos da cota */
    cotaLocAlcance: 0.3,                     /* o raio procura a parede no máximo até a caixa do cômodo + esta folga (m) */
    cotaLocPeca: /^(ralo|caixa_sifonada)/,   /* peças de esgoto que levam cota de eixo */
    cotaLocCx: /^(joelho|curva|juncao|te)/,   /* conexões de esgoto que mudam a direção do tubo */
    /* QR DA FOLHA DE AMBIENTE (15/11/2026): lado do QR (mm), folga, altura do texto do rótulo e as linhas do rodapé (frações da altura) */
    qr: 22, qrFolga: 3, qrTexto: 2.6, qrRotY: 0.28, qrPagY: 0.72,
    /* ETIQUETAS DA TELA NO CADERNO (rodada 2 do Hidro, frente 3): sobreposição (mm de papel) a partir da qual duas etiquetas se atrapalham */
    etiqTela: { folga: 0.3 },
    tetoPonto: 0.3, tetoLaje: 0.2            /* até quanto acima do teto do cômodo (m) um ponto de consumo e um tubo ainda são dele: a espessura da laje e o contrapiso de cima */
  };
  /* hid:fisica-fim */
  /* ⚠ 17/12/2026: o código da prancha de referência — letra + número SEM hífen (F5, E6): F = água fria, E = esgoto/ventilação/pluvial (era S-n/P-n) */
  var PREFIXO_COD = { agua_fria: "F", agua_quente: "Q", esgoto: "E", ventilacao: "E", pluvial: "E", gas: "G", industrial: "I", incendio: "N" };
  var ORDEM_SIS = ["agua_fria", "agua_quente", "esgoto", "ventilacao", "pluvial", "gas", "industrial", "incendio"];
  var ROT_SIS = { agua_fria: "Água fria", agua_quente: "Água quente", esgoto: "Esgoto", ventilacao: "Ventilação", pluvial: "Águas pluviais", gas: "Gás GLP", industrial: "Fluido industrial", incendio: "Incêndio" };
  var SIGLA = { agua_fria: "AF", agua_quente: "AQ", esgoto: "ES", ventilacao: "VE", pluvial: "AP", gas: "GAS", industrial: "IND", incendio: "IN" };

  function hoje() { var dt = new Date(); function d2(k) { return ("0" + k).slice(-2); } return d2(dt.getDate()) + "/" + d2(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  function dois(k) { return ("0" + k).slice(-2); }
  function br(v, c) { if (v == null || !isFinite(v)) return "-"; return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }   // hid:ok formatação decimal
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function n(v) { return (typeof v === "number" && isFinite(v)) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  /* quebra o texto em linhas que cabem em w (mm) na altura h */
  function quebra(II, s, h, w) {
    var pal = txt(s).split(/\s+/), L = [], cur = "";
    pal.forEach(function (p) {
      var t = cur ? cur + " " + p : p;
      if (II.larg(t, h) <= w || !cur) cur = t; else { L.push(cur); cur = p; }
    });
    if (cur) L.push(cur);
    return L;
  }

  /* ------------------------------------------------------------ geometria: recorte de polígono por caixa (Sutherland-Hodgman) */
  function clipPoly(pts, b) {
    var out = pts.slice();
    function passa(entrada, dentro, inter) {
      var res = [];
      for (var i = 0; i < entrada.length; i++) {
        var a = entrada[i], c = entrada[(i + 1) % entrada.length], da = dentro(a), dc = dentro(c);
        if (da) res.push(a);
        if (da !== dc) res.push(inter(a, c));
      }
      return res;
    }
    out = passa(out, function (p) { return p[0] >= b.x0; }, function (a, c) { var t = (b.x0 - a[0]) / (c[0] - a[0]); return [b.x0, a[1] + t * (c[1] - a[1])]; });
    if (out.length) out = passa(out, function (p) { return p[0] <= b.x1; }, function (a, c) { var t = (b.x1 - a[0]) / (c[0] - a[0]); return [b.x1, a[1] + t * (c[1] - a[1])]; });
    if (out.length) out = passa(out, function (p) { return p[1] >= b.z0; }, function (a, c) { var t = (b.z0 - a[1]) / (c[1] - a[1]); return [a[0] + t * (c[0] - a[0]), b.z0]; });
    if (out.length) out = passa(out, function (p) { return p[1] <= b.z1; }, function (a, c) { var t = (b.z1 - a[1]) / (c[1] - a[1]); return [a[0] + t * (c[0] - a[0]), b.z1]; });
    return out;
  }

  /* ------------------------------------------------------------ os AMBIENTES do modelo que têm instalação hidráulica */
  /* recorte de segmento (x, z) na caixa — Liang–Barsky; null se fica todo fora */
  function clipSeg(x0, z0, x1, z1, b) {
    var t0 = 0, t1 = 1, dx = x1 - x0, dz = z1 - z0, P = [-dx, dx, -dz, dz], Q = [x0 - b.x0, b.x1 - x0, z0 - b.z0, b.z1 - z0];
    for (var i = 0; i < 4; i++) {
      if (P[i] === 0) { if (Q[i] < 0) return null; continue; }
      var r = Q[i] / P[i]; if (P[i] < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
    }
    return [x0 + t0 * dx, z0 + t0 * dz, x0 + t1 * dx, z0 + t1 * dz];
  }
  function listaCaixa(pts) { var xs = pts.map(function (p) { return p[0]; }), zs = pts.map(function (p) { return p[1]; }); return { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), z0: Math.min.apply(null, zs), z1: Math.max.apply(null, zs) }; }
  /* 17/11/2026 (casa real: "2x Banho Social, 2x Banho Suíte"): o MESMO cômodo desenhado duas vezes (duas regiões do BIM, ou aparelhos que deram caixas quase
     iguais) não vira dois ambientes. Mesmo nome e caixas que se sobrepõem em pelo menos K.limpeza.sobrepoe da MENOR (ou o mesmo cômodo do BIM) → um só: a caixa une
     as duas, os aparelhos somam sem repetir. Cômodos de mesmo nome em lugares diferentes seguem separados (e numerados depois). */
  function areaCaixa(b) { return Math.max(0, b.x1 - b.x0) * Math.max(0, b.z1 - b.z0); }
  function sobreposicaoCaixas(a, b) {
    var w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0), h = Math.min(a.z1, b.z1) - Math.max(a.z0, b.z0);
    if (!(w > 0 && h > 0)) return 0;
    var menor = Math.min(areaCaixa(a), areaCaixa(b));
    return menor > 0 ? (w * h) / menor : 1;
  }
  function unificarAmbientes(lista) {
    var out = [];
    arr(lista).forEach(function (a) {
      var dono = null;
      out.forEach(function (o) {
        if (dono) return;
        if (o.pavCota !== a.pavCota) return;   /* só do MESMO pavimento: o banho empilhado no sobrado são dois ambientes */
        var mesmoBim = a.ambienteBim != null && o.ambienteBim != null && a.ambienteBim === o.ambienteBim;
        if (mesmoBim || (txt(o.nome).toUpperCase() === txt(a.nome).toUpperCase() && sobreposicaoCaixas(o, a) >= K.limpeza.sobrepoe)) dono = o;
      });
      if (!dono) { out.push(a); return; }
      dono.x0 = Math.min(dono.x0, a.x0); dono.x1 = Math.max(dono.x1, a.x1); dono.z0 = Math.min(dono.z0, a.z0); dono.z1 = Math.max(dono.z1, a.z1);
      var ids = {}; arr(dono.aparelhos).concat(arr(a.aparelhos)).forEach(function (i) { ids[txt(i)] = i; });
      dono.aparelhos = Object.keys(ids).map(function (k) { return ids[k]; });
      if (dono.pontos != null || a.pontos != null) dono.pontos = dono.aparelhos.length;
      if (dono.sala && a.sala) dono.sala = { x0: Math.min(dono.sala.x0, a.sala.x0), x1: Math.max(dono.sala.x1, a.sala.x1), z0: Math.min(dono.sala.z0, a.sala.z0), z1: Math.max(dono.sala.z1, a.sala.z1) };
      dono.unificados = (dono.unificados || 1) + 1;
    });
    return out;
  }
  /* ⚠ O QUE CORRE ACIMA DO TETO NÃO É DO CÔMODO (25/12/2026, casa de referência): no último pavimento a faixa de altura do ambiente ia até o infinito. O barrilete, o anel de água quente e o
     aquecedor em cima da laje entravam na tabela de tubos e na planta do quarto que está embaixo, e a CIRCULAÇÃO ganhava uma folha inteira por causa do aquecedor da cobertura. O teto é o do
     cômodo desenhado no BIM (a altura dele; o forro rebaixado não corta, o tubo do entreforro é do cômodo); o que passa disso sai rotulado no isométrico geral. */
  function tetoDoComodo(c, a) {
    if (!a) return Infinity;
    var h = isFinite(+a.pe) ? +a.pe : 0, est = c.modelo && c.modelo.estado;
    arr(est && est.ambientes).forEach(function (q) { if (q && String(q.id) === String(a.id) && q.calc && +q.calc.altura > h) h = +q.calc.altura; });
    return h > 0 && isFinite(+a.base) ? +a.base + h : Infinity;
  }
  /* ⚠ A PLANTA VAI ATÉ A PAREDE DE ONDE A COTA SAI (25/12/2026, casa de referência, "COZINHA E JANTAR"): em cômodo grande o recorte para a 1,1 m dos aparelhos, e a cota de locação media a partir
     da parede do outro lado da sala, que não aparece: a linha de 2,77 m saía da moldura da folha. O recorte cresce até a parede que serve de referência (e traz o tubo que vem dela); se com
     isso a planta deixaria de caber na 1:50, fica como estava e a cota sem parede à vista não é desenhada (cotasLocacao com o recorte). */
  function ateAReferencia(c, am, pv) {
    var f = K.folgaPlanta, falta = [];
    cotasLocacao(c, am, pv, dadosAmbiente(c, am, pv), { x0: am.x0 - f, x1: am.x1 + f, z0: am.z0 - f, z1: am.z1 + f }, falta);
    falta.sort(function (a, b) { return a.t - b.t; }).forEach(function (g) {
      var k = g.eixo + (g.lado === "a" ? "0" : "1"), v = g.face + (g.lado === "a" ? -f : f);
      if ((g.lado === "a" ? am[k] - v : v - am[k]) <= 0) return;   /* já entrou com a parede de outro ponto */
      if ((g.lado === "a" ? am[g.eixo + "1"] - v : v - am[g.eixo + "0"]) <= K.plantaMax[g.eixo]) am[k] = v;
    });
    am.ate = I().caixaCom(am, dadosAmbiente(c, am, pv).trs);
    return am;
  }
  function ambientesDoModelo(c, pv) {
    var II = I(), La = II.listasArq(c, pv), G = GEOa(), out = [];
    if (!La) return out;
    var rede = c.rede, b0 = pv.base != null ? pv.base : pv.cota - 0.6, b1 = pv.sup != null ? pv.sup : pv.topo;
    var trPorId = {}; arr(rede.trechos).forEach(function (t) { trPorId[t.id] = t; });
    /* os PONTOS do ambiente: aparelhos (ligações), caixas/ralos e registros — o que põe a instalação "dentro" do cômodo */
    var pts = [], pecasAmb = [], famPorId = {}, estado = c.modelo && c.modelo.estado;
    arr(estado && estado.familias).forEach(function (f) { famPorId[f.id] = f; });
    function ehReserv(id) { var f = famPorId[famDoPonto(id)]; return !!(f && /caixa-dagua|reservatorio/.test(txt(f.famId))); }
    function ehCaixaRede(id) { var f = famPorId[famDoPonto(id)]; return !!(f && (II.RE_CAIXA_REDE.test(txt(f.famId)) || /hidrometro/.test(txt(f.famId)))); }
    /* o cômodo da peça primeiro (js/hidpranchas.js donoDaPeca: a boca embutida no eixo da parede não cai em polígono nenhum e a pia ficava fora da folha da cozinha); sem ele, o ponto */
    var donoP = II.donoDaPeca(c), daqui = {}; arr(La.ambientes).forEach(function (a) { daqui[String(a.id)] = 1; });
    function noComodo(p, a) { return p.dono != null && daqui[p.dono] ? p.dono === String(a.id) : G.pontoEmPol([p.x, p.z], a.pts); }
    /* o ambiente é o cômodo que tem APARELHO (louça, pia, tanque, máquina, hidromassagem…): reservatório, caixa de inspeção e terminal de ventilação não fazem ambiente */
    arr(rede.ligacoes).forEach(function (l) { if (l.tipo === "aparelho" && l.y >= b0 - 0.05 && l.y < b1 && !ehReserv(l.alvo) && !/^bar-/.test(txt(l.alvo))) pts.push({ x: l.x, z: l.z, y: l.y, tipo: l.tipo, id: l.alvo, dono: donoP(l.famInst || famDoPonto(l.alvo)) }); });
    arr(rede.pecas).forEach(function (k) { if (k.y >= b0 - 0.05 && k.y < b1 && k.sistema === "esgoto" && /^(ralo|caixa_sifonada)/.test(txt(k.peca))) pecasAmb.push({ x: k.x, z: k.z, y: k.y, tipo: "peca", id: k.id }); });
    /* ⚠ CHAMADAS DE DETALHE DO USUÁRIO (16/12/2026): com elas (js/hidpranchas.js ambientesDeChamadas), os ambientes do caderno SÃO as chamadas deste
       pavimento, na ordem em que foram feitas — o retângulo puxado na planta, sem recortar por cômodo (o "DETALHE BANHEIROS" pega os dois banheiros).
       Sem `arq`, quem decide o que é do detalhe é a caixa (sala). Sem chamadas, os cômodos da arquitetura, como antes. */
    var chs = arr(c.ambientes).filter(function (a) { return a && a.chamada; });
    if (chs.length) {
      chs.forEach(function (a) {
        if (isFinite(a.pavCota) && !(a.pavCota >= b0 - 0.05 && a.pavCota < b1)) return;   /* hid:ok a mesma tolerância de piso desta função */
        var dentroCh = pts.concat(pecasAmb).filter(function (p) { return p.x >= a.x0 && p.x <= a.x1 && p.z >= a.z0 && p.z <= a.z1; });
        if (!dentroCh.length) return;   /* retângulo sem nenhum ponto de hidro neste pavimento: folha vazia não entra */
        var sala = { x0: a.x0, x1: a.x1, z0: a.z0, z1: a.z1 };
        out.push({ id: a.id, nome: txt(a.nome).toUpperCase(), x0: a.x0, x1: a.x1, z0: a.z0, z1: a.z1, sala: sala, area: (a.x1 - a.x0) * (a.z1 - a.z0), pontos: dentroCh.length,
          aparelhos: dentroCh.map(function (p) { return p.id; }), arq: null, chamada: a.chamada, numero: a.numero, sistemas: arr(a.sistemas) });
      });
      return out;
    }
    La.ambientes.forEach(function (a) {
      var teto = tetoDoComodo(c, a) + K.tetoPonto, dentro = pts.filter(function (p) { return p.y <= teto && noComodo(p, a); });
      /* 23/12/2026 (casa real: "ISOMÉTRICO POR AMBIENTE - JARDIM 2" com a folha vazia): só caixa de passagem no cômodo não faz ambiente; ela já está na planta e no isométrico geral */
      if (!dentro.some(function (p) { return !ehCaixaRede(p.id); })) return;
      dentro = dentro.concat(pecasAmb.filter(function (p) { return p.y <= teto && G.pontoEmPol([p.x, p.z], a.pts); }));
      var bb = listaCaixa(a.pts), px = dentro.map(function (p) { return p.x; }), pz = dentro.map(function (p) { return p.z; });
      var m = K.folgaAmbMax, box = { x0: Math.max(bb.x0 - 0.15, Math.min.apply(null, px) - m), x1: Math.min(bb.x1 + 0.15, Math.max.apply(null, px) + m), z0: Math.max(bb.z0 - 0.15, Math.min.apply(null, pz) - m), z1: Math.min(bb.z1 + 0.15, Math.max.apply(null, pz) + m) };
      out.push(ateAReferencia(c, { id: "amb-" + a.id, nome: txt(a.nome).toUpperCase(), x0: box.x0, x1: box.x1, z0: box.z0, z1: box.z1, sala: bb, area: a.area, pontos: dentro.length, aparelhos: dentro.map(function (p) { return p.id; }), arq: a }, pv));
    });
    out = unificarAmbientes(out);
    /* sem repetir o mesmo nome (dois cômodos "BANHEIRO"): numera */
    var cont = {}; out.forEach(function (a) { cont[a.nome] = (cont[a.nome] || 0) + 1; });
    var seq = {}; out.forEach(function (a) { if (cont[a.nome] > 1) { seq[a.nome] = (seq[a.nome] || 0) + 1; a.nome = a.nome + " " + seq[a.nome]; } });
    return out.sort(function (a, b) { return a.z0 - b.z0 || a.x0 - b.x0; });
  }

  /* R02: opcoes.pontosPendentes = [{ ambiente, nome, x, z, alt (m do piso), motivo }] — pontos de utilização que o modelo traz (pia da gourmet, cuba da
     bancada da cozinha) cuja ligação ainda não foi traçada. O ambiente que já tem página recebe o marcador; o que não tem ganha uma página só de pendência. */
  function semAcento(t) { return txt(t).toUpperCase().normalize ? txt(t).toUpperCase().normalize("NFD").replace(/[̀-ͯ]/g, "") : txt(t).toUpperCase(); }
  function juntarPendentes(c, pv, ambs, pend) {
    if (!pend.length) return ambs;
    var II = I(), La = II.listasArq(c, pv), G = GEOa();
    pend.forEach(function (q) {
      var am = null; ambs.forEach(function (a) { if (!am && semAcento(a.nome).indexOf(semAcento(q.ambiente)) === 0) am = a; });
      if (!am && La) arr(La.ambientes).forEach(function (a) { if (!am && G.pontoEmPol([q.x, q.z], a.pts)) {
        var bb = listaCaixa(a.pts), m = K.folgaAmbMax;
        am = { id: "amb-" + a.id, nome: txt(a.nome).toUpperCase(), x0: bb.x0 - 0.1, x1: bb.x1 + 0.1, z0: bb.z0 - 0.1, z1: bb.z1 + 0.1, sala: bb, area: a.area, pontos: 0, aparelhos: [], arq: a, semRede: true, pendentes: [] };
        ambs.push(am); } });
      if (am) { (am.pendentes = am.pendentes || []).push(q); } else c.avisos.push("Ponto pendente \"" + q.nome + "\": nenhum ambiente do modelo o contém.");
    });
    return ambs.sort(function (a, b) { return a.z0 - b.z0 || a.x0 - b.x0; });
  }

  /* R04: A QUAL cômodo pertence um ponto (cota/ligação): o polígono que o contém ou o mais perto (até 0,35 m, parede de 14 cm + folga). Sem isto a caixa do ambiente (com folga)
     pegava a bancada do banho vizinho na página da lavanderia e a vista cotada do banheiro saía com a parede da lavanderia. null = nenhum cômodo perto (vale a caixa). */
  function distSeg(px, pz, a, b) {
    var dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz, t = L2 > 0 ? ((px - a[0]) * dx + (pz - a[1]) * dz) / L2 : 0;
    t = Math.max(0, Math.min(1, t)); return Math.sqrt(Math.pow(px - (a[0] + t * dx), 2) + Math.pow(pz - (a[1] + t * dz), 2));
  }
  function donoDoPonto(La, G, x, z) {
    var best = null, bd = Infinity;
    arr(La && La.ambientes).forEach(function (a) {
      var P = arr(a.pts), d;
      if (P.length < 3) return;
      if (G.pontoEmPol([x, z], P)) d = 0; else { d = Infinity; for (var i = 0; i < P.length; i++) d = Math.min(d, distSeg(x, z, P[i], P[(i + 1) % P.length])); }
      if (d < bd) { bd = d; best = a.id; }
    });
    return bd <= 0.35 ? best : null;
  }
  /* de quem é a LIGAÇÃO: o cômodo da peça, quando ele é deste pavimento; senão o do ponto */
  function donoDaLigacao(c, La, G, l) {
    var k = l.tipo === "aparelho" ? I().donoDaPeca(c)(l.famInst || famDoPonto(l.alvo)) : null, id = null;
    if (k != null) arr(La && La.ambientes).forEach(function (a) { if (String(a.id) === k) id = a.id; });
    return id != null ? id : donoDoPonto(La, G, l.x, l.z);
  }
  /* ------------------------------------------------------------ o que o ambiente tem (rede dentro da caixa) */
  /* ------------------------------------------------------------ GRUPOS DE SISTEMA (HIDRO-3D): o ambiente sai uma vez por grupo, só com as PEÇAS MODELADAS do grupo */
  var GRUPOS = [
    { id: "agua", nome: "ÁGUA", sis: ["agua_fria", "agua_quente"] },
    { id: "esgoto", nome: "ESGOTO E VENTILAÇÃO", sis: ["esgoto", "ventilacao"] },
    { id: "pluvial", nome: "ÁGUAS PLUVIAIS", sis: ["pluvial"] },
    { id: "gas", nome: "GÁS", sis: ["gas"] }
  ];
  function grupoPorId(id) { var g = null; GRUPOS.forEach(function (q) { if (q.id === id) g = q; }); return g; }
  /* o contexto com a rede FILTRADA pelo grupo (trechos, conexões, peças, acessórios, ligações): todo o desenho do bloco parte dele, nada é acrescentado */
  function contextoGrupo(c, grupoId) {
    var g = grupoPorId(grupoId); if (!g) return c;
    var r = c.rede, ids = {}, ok = {}; g.sis.forEach(function (x) { ok[x] = 1; });
    var trs = arr(r.trechos).filter(function (t) { return ok[t.sistema]; }); trs.forEach(function (t) { ids[t.id] = 1; });
    var trTodos = {}; arr(r.trechos).forEach(function (t) { trTodos[t.id] = t; });
    var rf = {}; for (var k in r) if (Object.prototype.hasOwnProperty.call(r, k)) rf[k] = r[k];
    rf.trechos = trs;
    rf.conexoes = arr(r.conexoes).filter(function (q) { return ok[q.sistema]; });
    rf.pecas = arr(r.pecas).filter(function (q) { return ok[q.sistema]; });
    rf.acessorios = arr(r.acessorios).filter(function (q) { return ok[q.sistema]; });
    rf.ligacoes = arr(r.ligacoes).filter(function (l) { var t = trTodos[l.trecho]; return t ? !!ok[t.sistema] : (grupoId === "esgoto" && l.tipo === "peca"); });
    var cf = {}; for (var k2 in c) if (Object.prototype.hasOwnProperty.call(c, k2)) cf[k2] = c[k2];
    cf.rede = rf; cf.redeTotal = c.redeTotal || r; cf.grupo = g;   /* a câmera automática olha TODOS os sistemas do ambiente: água e esgoto saem na mesma câmera */ cf.denMin = K.detalhe.denMin; cf.cortaY = K.detalhe.cortaY;
    return cf;
  }
  /* quais grupos o ambiente tem (pelos trechos modelados dentro dele); ambiente sem rede traçada não se divide */
  /* o que o grupo de sistema TEM no ambiente: metros de tubo, peças (ralo, caixa) e acessórios (registro) — a folha só sai com conteúdo (17/11/2026: "um único toco de tubo") */
  function conteudoGrupo(c, am, pv, g) {
    var d = dadosAmbiente(c, am, pv), ok = {}; g.sis.forEach(function (x) { ok[x] = 1; });
    var m = 0; d.trs.forEach(function (t) { if (ok[t.sistema] && !t.passante) m += comprimento3d(t); });   /* a coluna que só atravessa o cômodo não faz folha de sistema */
    return { tuboM: m, pecas: d.pecas.filter(function (k) { return ok[k.sistema]; }).length, acess: d.acess.filter(function (a) { return !a.sistema || ok[a.sistema]; }).length };
  }
  function grupoComConteudo(q) { return q.tuboM >= K.limpeza.tuboMinM || q.pecas > 0 || q.acess > 0; }
  function gruposDoAmbiente(c, am, pv) {
    if (am.semRede) return [];
    var d = dadosAmbiente(c, am, pv), out = [];
    GRUPOS.forEach(function (g) { if (d.trs.some(function (t) { return g.sis.indexOf(t.sistema) >= 0; }) && grupoComConteudo(conteudoGrupo(c, am, pv, g))) out.push(g); });
    return out;
  }

  function dadosAmbiente(c, am, pv) {
    var II = I(), rede = c.rede, B = BIm(), tol = 0.05, b0 = pv.base != null ? pv.base : pv.cota - 0.6, b1 = pv.sup != null ? pv.sup : pv.topo, f = 0.12;
    function dentro(p) { return p.x >= am.x0 - f && p.x <= am.x1 + f && p.z >= am.z0 - f && p.z <= am.z1 + f; }
    if (am.arq) b1 = Math.min(b1, tetoDoComodo(c, am.arq) + K.tetoLaje);   /* a laje de cima é do cômodo; o que corre por cima dela, não */
    /* os tubos: a MESMA função da perspectiva (tubosDoComodo), com o tubo em pé cortado na altura do pavimento */
    var TC = II.tubosDoComodo(c, am, pv, rede, { folga: f, teto: true }), FC = II.pecasDoComodo(rede, TC);
    var trs = TC.trs.filter(function (t) { return !(/^rede-pred-/.test(txt(t.id)) && comprimento3d(t) > 2.5); });   /* R03: o coletor predial (trechos longos entre caixas de inspeção) não é do ambiente: atravessava a página da gourmet */
    var cxs = arr(rede.conexoes).filter(function (k) { return k.y >= b0 - tol && k.y < b1 && k.sistema !== "incendio" && FC.cx(k, dentro(k)); });
    var pecas = arr(rede.pecas).filter(function (k) { return k.y >= b0 - tol && k.y < b1 && FC.pc(k, dentro(k)); });
    var acess = arr(rede.acessorios).filter(function (a) { return a.centro && a.centro.y >= b0 - tol && a.centro.y < b1 && FC.ac(a, dentro(a.centro)); });
    var La0 = II.listasArq(c, pv), G0 = GEOa(), meu = am.arq && am.arq.id;   /* R04: só o que é DESTE cômodo */
    var ligs = arr(rede.ligacoes).filter(function (l) { if (!(dentro(l) && l.y >= b0 - tol && l.y < b1)) return false; var d0 = meu && La0 ? donoDaLigacao(c, La0, G0, l) : null; return d0 == null || d0 === meu; });
    var trPorId = {}; arr(rede.trechos).forEach(function (t) { trPorId[t.id] = t; });
    return { trs: trs, cxs: cxs, pecas: pecas, acess: acess, ligs: ligs, trPorId: trPorId, esconder: FC.uids, B: B, II: II };
  }
  function nomeMaterial(B, m) { var x = B && B.MATERIAIS ? B.MATERIAIS[m] : null; return x && x.nome ? x.nome : txt(m).replace(/_/g, " "); }
  /* 15/11/2026 (auditoria do PDF real: a tabela do ambiente dizia DN40 2,71 m e o quadro 2,51 m): o comprimento do trecho é o do QUADRO DE MATERIAIS
     (BimInst.qto: metros por grupo, já com o desconto do encaixe nas conexões) repartido entre os trechos do grupo pelo comprimento do eixo; sem qto, o eixo. */
  function fatoresQto(c) {
    var mo = c && c.modelo, B = BIm(); if (!mo || !mo.estado || !B || !B.qto) return {};
    if (mo._hidQtoFator && mo._hidQtoFator.estado === mo.estado) return mo._hidQtoFator.f;
    var f = {}, q = null; try { q = B.qto(mo.estado, mo.avaliarFam); } catch (e) { q = null; }
    var porId = {}; arr(q && q.rede && q.rede.trechos).forEach(function (t) { porId[t.id] = t; });
    arr(q && q.tubos).forEach(function (g) {
      if (typeof g.metros !== "number") return;
      var ts = arr(g.trechos).map(function (id) { return porId[id]; }).filter(Boolean), s3 = 0;
      ts.forEach(function (t) { s3 += comprimento3d(t); });
      if (s3 > 1e-9) ts.forEach(function (t) { f[t.id] = g.metros / s3; });
    });
    try { mo._hidQtoFator = { estado: mo.estado, f: f }; } catch (e2) { /* objeto congelado: sem cache */ }
    return f;
  }
  function comprimentoEfetivo(c, t) { var k = fatoresQto(c)[t.id]; return comprimento3d(t) * (typeof k === "number" ? k : 1); }
  function comprimento3d(t) { return Math.sqrt(Math.pow(t.p1.x - t.p2.x, 2) + Math.pow(t.p1.y - t.p2.y, 2) + Math.pow(t.p1.z - t.p2.z, 2)); }

  /* a TABELA de conexões com o CÓDIGO (S-n, F-n…) e a de tubos; o código é o do balão do isométrico */
  function tabelasDe(c, d) {
    var II = d.II, B = d.B, cod = {}, linhasCx = [], contPref = {}, mapaCx = {};
    function codigoDe(chave, sistema) {
      if (cod[chave]) return cod[chave]; if (/\|curva_transposicao\|/.test(chave)) { cod[chave] = II.K2.simbCx.sigla; return cod[chave]; }   /* 15/11/2026: a curva de transposição leva a sigla CT no balão e na tabela, não F-n */
      var p = PREFIXO_COD[sistema] || "X"; contPref[p] = (contPref[p] || 0) + 1; cod[chave] = p + contPref[p]; return cod[chave];
    }
    var grupos = {}, ordem = [];
    function add(chave, sistema, nome, y) { if (!grupos[chave]) { grupos[chave] = { chave: chave, sistema: sistema, nome: nome, qtd: 0, acima: 0, ord: ORDEM_SIS.indexOf(sistema) }; ordem.push(chave); } grupos[chave].qtd++; if (c.yCorte != null && y != null && y > c.yCorte + 0.05) grupos[chave].acima++; }   /* HIDRO-3D: peça modelada acima do recorte do isométrico (prumo de ventilação interrompido) segue na tabela, marcada */
    d.cxs.forEach(function (k) {
      var dn = txt(k.dn) + (k.dn2 ? " x " + k.dn2 : "");
      var nome = txt(k.nome || k.tipo) + " " + nomeMaterial(B, k.material) + " DN " + dn;
      var chave = [k.sistema, k.tipo, k.material, k.dn, k.dn2].join("|");
      add(chave, k.sistema, nome, k.y); mapaCx[k.id] = chave;
    });
    d.pecas.forEach(function (k) {
      /* 17/12/2026 (HID-R00 (13): "terminal ventilacao (terminal ventilacao)"): sem rótulo de planta, a descrição é o NOME do catálogo + material + DN, como as conexões */
      var nomeP = (B && B.PECAS && B.PECAS[k.peca] && B.PECAS[k.peca].nome) || txt(k.peca).replace(/_/g, " "), rotP = II.rotuloPecaPlanta(c.rede, k.id);
      var chave = ["peca", k.sistema, k.peca, k.dn].join("|");
      add(chave, k.sistema, rotP ? rotP + " (" + nomeP.toLowerCase() + ")" : nomeP + " " + nomeMaterial(B, k.material) + (k.dn ? " DN " + txt(k.dn) : ""), k.y); mapaCx["peca:" + k.id] = chave;
    });
    /* a ordem dos códigos: por sistema (água antes de esgoto), depois a ordem em que aparece */
    ordem.sort(function (a, b) { return grupos[a].ord - grupos[b].ord; });
    ordem.forEach(function (ch) { var g = grupos[ch]; g.codigo = codigoDe(ch, g.sistema); linhasCx.push([String(g.qtd), g.nome + (g.acima ? (g.acima === g.qtd ? " *" : " (" + g.acima + " *)") : ""), g.codigo]); });
    /* registros e acessórios (sigla do próprio registro: RG/RE/RP/VR) */
    var ac = {};
    d.acess.forEach(function (a) { var s = ({ registro_gaveta: "RG", registro_esfera: "RE", registro_pressao: "RP", valvula_retencao: "VR" })[a.acessorio] || "RG", ch = s + "|" + a.dn + "|" + a.material; if (!ac[ch]) ac[ch] = { qtd: 0, nome: txt(a.nome || a.acessorio) + " DN " + a.dn + " " + nomeMaterial(B, a.material), sigla: s }; ac[ch].qtd++; });
    Object.keys(ac).forEach(function (ch) { linhasCx.push([String(ac[ch].qtd), ac[ch].nome, ac[ch].sigla]); });
    /* tubos: sistema + material + DN, comprimento em m */
    var tg = {}, tOrd = [];
    d.trs.forEach(function (t) {
      var ch = [t.sistema, t.material, t.dn].join("|");
      if (!tg[ch]) { tg[ch] = { sistema: t.sistema, material: t.material, dn: t.dn, L: 0, ord: ORDEM_SIS.indexOf(t.sistema) }; tOrd.push(ch); }
      tg[ch].L += comprimentoEfetivo(c, t);   /* UMA fonte: o mesmo metro do quadro de materiais (qto), repartido pelo comprimento do eixo */
    });
    tOrd.sort(function (a, b) { return tg[a].ord - tg[b].ord || tg[a].dn - tg[b].dn; });
    var linhasTb = tOrd.map(function (ch) { var g = tg[ch]; return [(ROT_SIS[g.sistema] || g.sistema) + " - " + nomeMaterial(B, g.material).replace(/ série normal/i, "").replace(/^PVC /, "PVC "), SIGLA[g.sistema] || "", txt(g.dn), br(g.L, 2)]; });
    return { linhasCx: linhasCx, linhasTb: linhasTb, codigoDe: function (obj, tipo) { var ch = mapaCx[tipo === "peca" ? "peca:" + obj.id : obj.id]; return ch ? grupos[ch].codigo : null; }, grupos: grupos, ordem: ordem };
  }

  /* ------------------------------------------------------------ pedaços do bloco */
  /* ⚠ TÍTULO DE VISTA DA PRANCHA DE REFERÊNCIA (17/12/2026 — o Rogério no HID-R00 (9): "tem vários itens ainda no modelo normal"): no caderno o título
     era o da casa (texto solto "PLANTA DO AMBIENTE / ESC 1:25 - ..."); agora é o MESMO do resto da prancha (círculo numerado, nome sobre a linha fina,
     "1 : n" embaixo), encolhido para o bloco (K.tituloK). Sem o hidpranchas carregado, cai no título da casa. Devolve a altura ocupada. */
  function titV(c, D, x, y, titulo, sub, numero) {
    var HPi = HP() && HP()._int, f = HPi && HPi.tituloVistaRv;
    if (!f) return c.AP.tituloVista(D, x, y, titulo, sub, numero);
    var k0 = D._tituloK; D._tituloK = K.tituloK;
    try { return numero === false ? f(D, x, y, titulo, false, sub) : f(D, x, y, titulo, sub, numero); } finally { D._tituloK = k0; }
  }
  function faixaTitulo(D, x, y, w, h, t, cor, corTxt, hTxt) {
    D.add('<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="' + cor + '" stroke="none"/>');
    D.texto(x + w / 2, y + h / 2, t, hTxt, { al: "C", meio: true, cor: corTxt, peso: 0.14 });
  }
  function tabelaCaderno(c, D, x, y, w, titulo, cab, linhas, colPct, o) {
    var II = I(), hT = 5.2, T = D.E.T;
    faixaTitulo(D, x, y, w, hT, titulo, "#ffffff", "#000000", Math.min(3.0, T.tabelaCab));   /* 17/12/2026: título da tabela sem a faixa areia (referência: só linha fina) */
    D.ret(x, y, w, hT, "MET-TABELA");
    var cols = colPct.map(function (p, i) { return { w: w * p, t: cab[i], al: (o && o.al && o.al[i]) || "C" }; });
    /* 13/11/2026: a descrição longa ("Registro de pressão DN 25 PVC soldável (marrom)") ESTOURAVA a coluna e empurrava o
       código para fora da tabela (prancha do Rogério, folha 07). A letra da tabela desce até caber a célula mais larga
       (mínimo 70% — abaixo disso não se lê plotado); se nem assim couber, o texto é encurtado com "…" na própria coluna. */
    var fs = o && o.fs || 2.5, fsMin = Math.min(fs, 2.1) * 0.7, folgaCel = 1.6;   // hid:ok 28/12/2026 (pedido 241, "textos pequenos"): letra 2,5 quando cabe; o piso continua o de antes (não encurta texto que antes saía inteiro)
    if (II && II.larg) {
      linhas.forEach(function (ln) { cols.forEach(function (cl, i) { var t0 = txt(ln[i]); while (fs > fsMin && II.larg(t0, fs) > cl.w - folgaCel) fs = Math.max(fsMin, fs - 0.05); }); });
      linhas = linhas.map(function (ln) { return ln.map(function (v, i) { var t0 = txt(v), cw = cols[i] ? cols[i].w - folgaCel : 999; if (II.larg(t0, fs) <= cw) return v; while (t0.length > 3 && II.larg(t0 + "…", fs) > cw) t0 = t0.slice(0, -1); return t0 + "…"; }); });
    }
    /* ⚠ O CABEÇALHO TAMBÉM CABE NA COLUNA (17/12/2026, folha A3 do caderno: "Abrev.", "DN (mm)" e "Compr. (m)" saíam uns em cima dos outros — 4 sobreposições).
       A letra do cabeçalho desce até caber (mínimo 70 %); se nem assim, a forma curta da coluna (K.cabCurto). */
    var fsc = 2.5;   // hid:ok cabeçalho no mesmo corpo da linha
    if (II && II.larg) {
      cols.forEach(function (cl) { while (fsc > 2.3 * 0.7 && II.larg(txt(cl.t), fsc) > cl.w - folgaCel) fsc = Math.max(2.3 * 0.7, fsc - 0.05); });
      cols.forEach(function (cl) { if (II.larg(txt(cl.t), fsc) > cl.w - folgaCel && K.cabCurto[cl.t]) cl.t = K.cabCurto[cl.t]; });
    }
    var r = D.tabela(x, y + hT, cols, linhas.length ? linhas : [cols.map(function () { return ""; })], { fs: fs, fsc: fsc, hl: o && o.hl || K.linhaTab });
    return hT + r.h;
  }
  function nota(II, D, x, y, w, t, h, cor) {
    var L = quebra(II, t, h, w), yy = y;
    L.forEach(function (l, i) { D.texto(x, yy + h, l, h, { cor: cor }); yy += h * 1.5; });
    return yy - y + h * 0.5;
  }

  /* os pontos do ambiente com a ALTURA (m do piso acabado) de cada ligação */
  /* DWG POR VIEWPORTS: grupo data-bloco/data-escala da vista (o contrato está em HidPranchas._int.blocoVista); sem D.s (outro tipo de desenho) só executa */
  function blocoV(D, tipo, esc0, r, fn, chave) { var II = I(); return D && D.s && II && II.blocoVista ? II.blocoVista(D, tipo, esc0, r, fn, chave) : fn(); }
  /* ETAPA 3: a chave ESTÁVEL da vista do ambiente (ambiente × grupo × pavimento): o ajuste manual a acha de novo depois de regerar */
  function chaveAmb(pref, am, c, pv, extra) { var X = dep("HidPranchasEdit", "./hidpranchasedit.js"); return X ? X.chaveVista(am, c && c.grupo, pv, pref + (extra || "")) : ""; }
  /* a família do ponto (o "::" do ambiente vindo do DWG faz parte do id — js/biminst.js famDoPonto) */
  function famDoPonto(id) { return /^(?:[^:]|::)*/.exec(txt(id))[0]; }
  function nomePonto(c, id) {
    var II = I(), base = famDoPonto(id), f = null, nm = c.nomeAp(id);
    arr(c.modelo && c.modelo.estado && c.modelo.estado.familias).forEach(function (q) { if (q.id === base) f = q; });
    if (nm && txt(nm) !== txt(id) && txt(nm) !== base) return txt(nm);
    var nf = f ? II.nomeFamilia(f.famId) : ""; if (nf) return nf.toUpperCase();
    return "PONTO";   /* nunca o id interno do modelo na folha */
  }
  function pontosDoAmbiente(c, d, pv, am) {
    var out = [], vistos = {};
    /* 17/12/2026 (HID-R00 (13)): na CHAMADA, a lista só tem as louças de dentro do retângulo (am.aparelhos) — o Detalhe 2 (só a bacia) listava o lavatório do Detalhe 1 */
    var soAps = am && am.chamada && arr(am.aparelhos).length ? am.aparelhos : null;
    d.ligs.forEach(function (l) {
      if (l.tipo !== "aparelho") return;
      if (soAps) { var bse = famDoPonto(l.famInst || l.alvo); if (!soAps.some(function (q) { return famDoPonto(q) === bse; })) return; }   /* alvo e lista vêm "f176:af": compara a FAMÍLIA (antes dos dois-pontos) */
      var t = d.trPorId[l.trecho], sis = t ? t.sistema : "";
      var nm = nomePonto(c, l.famInst || l.alvo), ch = nm + "|" + sis + "|" + Math.round(l.y * 100);
      if (vistos[ch]) return; vistos[ch] = 1;
      out.push({ nome: nm, sistema: sis, alt: l.y - pv.cota, x: l.x, z: l.z, id: l.alvo });
    });
    return out.sort(function (a, b) { return a.nome < b.nome ? -1 : (a.nome > b.nome ? 1 : ORDEM_SIS.indexOf(a.sistema) - ORDEM_SIS.indexOf(b.sistema)); });
  }


  /* ------------------------------------------------------------ COTAS DE LOCAÇÃO (geometria pura, em metros do modelo)
   * Para cada ponto do ambiente (aparelho, ralo, caixa sifonada) e cada conexão de ESGOTO que muda a direção (joelho, curva, junção, tê), lança um raio
   * nas 4 direções (-x, +x, -z, +z) contra as paredes do pavimento: o primeiro cruzamento é a FACE INTERNA da parede. Em cada eixo vale a parede MAIS PRÓXIMA.
   * Os pontos que "olham" para a mesma face entram numa mesma cadeia (face → ponto mais perto → seguinte…), ordenados pela distância, sem repetir cota igual (1 cm).
   * Ponto cravado na espessura de uma parede (tubo embutido) não leva cota: a face interna não é a que o raio acharia.
   * Devolve [{ eixo: "x"|"z", lado: "a"(face no menor valor)|"b", face, cm: [distâncias da face em cm, crescentes], valores: ["0,17", …] }]. */
  /* box (opcional) = o recorte da planta: só vale a parede que aparece nele; falta (opcional, saída) = as faces mais próximas que ficaram fora, quando nenhuma das duas do eixo aparece */
  function cotasLocacao(c, am, pv, d, box, falta) {
    var II = I(), La = II.listasArq(c, pv), G = GEOa(), out = [];
    if (!La || !arr(La.paredes).length || !K.cotaLocacao) return out;   /* sem parede não há face de onde cotar (a lista pode vir só com os cômodos) */
    var sala = am.sala || { x0: am.x0, x1: am.x1, z0: am.z0, z1: am.z1 }, al = K.cotaLocAlcance;
    var lim = { x0: sala.x0 - al, x1: sala.x1 + al, z0: sala.z0 - al, z1: sala.z1 + al };
    var pol = am.arq && am.arq.pts ? am.arq.pts : null, vistos = {}, P = [];
    function noComodo(x, z) { return pol ? G.pontoEmPol([x, z], pol) : (x >= sala.x0 && x <= sala.x1 && z >= sala.z0 && z <= sala.z1); }
    function add(x, z) { if (!isFinite(x) || !isFinite(z) || !noComodo(x, z)) return; var ch = Math.round(x * 100) + "|" + Math.round(z * 100); if (vistos[ch]) return; vistos[ch] = 1; P.push({ x: x, z: z }); }
    arr(d.ligs).forEach(function (l) { if (l.tipo === "aparelho") add(l.x, l.z); });
    arr(d.pecas).forEach(function (k) { if (K.cotaLocPeca.test(txt(k.peca)) && k.sistema === "esgoto") add(k.x, k.z); });
    arr(d.cxs).forEach(function (k) { if (k.sistema === "esgoto" && K.cotaLocCx.test(txt(k.tipo))) add(k.x, k.z); });
    /* primeiro cruzamento do raio (px,pz)+t·(dx,dz), t > 0, com as arestas das paredes; null se nada dentro do alcance */
    function raio(px, pz, dx, dz) {
      var best = null;
      La.paredes.forEach(function (w) {
        var q = w.pts;
        for (var i = 0; i < q.length; i++) {
          var a = q[i], b = q[(i + 1) % q.length], ex = b[0] - a[0], ez = b[1] - a[1], den = dx * ez - dz * ex;
          if (Math.abs(den) < 1e-12) continue;   /* raio paralelo à aresta */
          var t = ((a[0] - px) * ez - (a[1] - pz) * ex) / den, u = ((a[0] - px) * dz - (a[1] - pz) * dx) / den;
          if (t > 1e-6 && u >= 0 && u <= 1 && (best == null || t < best)) best = t;
        }
      });
      if (best == null) return null;
      /* ponto sobre a face (ou dentro) da parede: o 1º cruzamento seria a face de SAÍDA da espessura, não a interna; o meio do raio cai dentro de parede → sem cota nesta direção */
      if (La.paredes.some(function (w) { return G.pontoEmPol([px + dx * best / 2, pz + dz * best / 2], w.pts); })) return null;
      var hx = px + dx * best, hz = pz + dz * best;
      return hx < lim.x0 || hx > lim.x1 || hz < lim.z0 || hz > lim.z1 ? null : { t: best, fora: !!box && (hx < box.x0 || hx > box.x1 || hz < box.z0 || hz > box.z1) };
    }
    var grupos = {};
    P.forEach(function (p) {
      if (La.paredes.some(function (w) { return G.pontoEmPol([p.x, p.z], w.pts); })) return;
      [["x", [-1, 0], [1, 0], p.x], ["z", [0, -1], [0, 1], p.z]].forEach(function (e) {
        var ta = raio(p.x, p.z, e[1][0], e[1][1]), tb = raio(p.x, p.z, e[2][0], e[2][1]);
        var va = ta && !ta.fora ? ta.t : null, vb = tb && !tb.fora ? tb.t : null, some = va == null && vb == null;
        if (some) { va = ta ? ta.t : null; vb = tb ? tb.t : null; if (va == null && vb == null) return; }
        var lado = vb == null || (va != null && va <= vb) ? "a" : "b", t = lado === "a" ? va : vb, face = e[3] + (lado === "a" ? -t : t);
        if (some) { if (falta) falta.push({ eixo: e[0], lado: lado, face: face, t: t }); return; }
        var chave = e[0] + lado + Math.round(face * 100), g = grupos[chave] || (grupos[chave] = { eixo: e[0], lado: lado, face: face, cm: [] });
        var cm = Math.round(t * 100);
        /* legibilidade: a cota que cairia a menos de cotaLocMinCm de outra já na cadeia fica de fora (entram primeiro aparelhos, depois peças, depois conexões) */
        if (cm >= K.cotaLocMinCm && !g.cm.some(function (v) { return Math.abs(v - cm) < K.cotaLocMinCm; })) g.cm.push(cm);   /* a face conta como cota 0: ponto encostado na parede (< mínimo) não cabe como texto */
      });
    });
    Object.keys(grupos).forEach(function (k) {
      var g = grupos[k]; g.cm.sort(function (a, b) { return a - b; });
      g.valores = g.cm.map(function (v, i) { return br((v - (i ? g.cm[i - 1] : 0)) / 100, 2); });
      out.push(g);
    });
    return out.sort(function (a, b) { return a.eixo < b.eixo ? -1 : a.eixo > b.eixo ? 1 : a.lado < b.lado ? -1 : a.lado > b.lado ? 1 : a.face - b.face; });   /* ordem estável */
  }
  /* legibilidade na ESCALA ESCOLHIDA: cota cujo trecho no papel não comporta o texto + os dois traços oblíquos (cotaLocFolgaTraco) fica de fora;
     o trecho seguinte passa a medir a partir da última cota mantida (soma das distâncias, nunca valor inventado). s = mm de papel por metro; h = altura do texto de cota (mm). */
  function afinarLocacao(ch, s, h) {
    var II = I();
    return ch.map(function (g) {
      var cm = [], ult = 0;
      g.cm.forEach(function (v) {
        var val = br((v - ult) / 100, 2), larg = II.larg(val, h);
        if ((v - ult) / 100 * s >= larg + K.cotaLocFolgaTraco) { cm.push(v); ult = v; }
      });
      var o = {}; for (var k in g) o[k] = g[k];
      o.cm = cm; o.valores = cm.map(function (v, i) { return br((v - (i ? cm[i - 1] : 0)) / 100, 2); });
      return o;
    }).filter(function (g) { return g.cm.length; });
  }
  /* faixa (mm de papel) reservada em volta da planta para as cadeias, por lado do papel, conforme quantas cadeias empilham ali.
     eixo x → cadeia horizontal (lado a = em cima, b = embaixo); eixo z → cadeia vertical (lado a = à esquerda, b = à direita) */
  function margemLocacao(ch) {
    var m = { x: { a: 0, b: 0 }, z: { a: 0, b: 0 } };
    ch.forEach(function (g) { m[g.eixo][g.lado]++; });
    function f(k) { return k ? K.cotaLocMargem + (k - 1) * K.cotaLocPasso : 0; }
    return { cima: f(m.x.a), baixo: f(m.x.b), esq: f(m.z.a), dir: f(m.z.b) };
  }
  function desenharLocacao(D, ch, box, s, ox, oy, chk, lim) {
    var cont = { x: { a: 0, b: 0 }, z: { a: 0, b: 0 } }, ult = {};
    ch.forEach(function (g) {
      var k = cont[g.eixo][g.lado]++, off = K.cotaLocOff0 + k * K.cotaLocPasso, P, sinal = g.lado === "a" ? 1 : -1;
      var pos = [g.face].concat(g.cm.map(function (v) { return g.face + sinal * v / 100; }));
      if (g.eixo === "x") { var yE = (g.lado === "a" ? box.z0 : box.z1) * s + oy; P = pos.map(function (xx) { return [xx * s + ox, yE]; }); }
      else { var xE = (g.lado === "a" ? box.x0 : box.x1) * s + ox; P = pos.map(function (zz) { return [xE, zz * s + oy]; }); }
      /* o sentido p0→pn decide de que lado fica o "+off": horizontal p/ a direita (lado a) → em cima; p/ a esquerda (lado b) → embaixo;
         vertical p/ baixo (lado a) → à direita, então a cadeia da esquerda usa −off; vertical p/ cima (lado b) → à esquerda, então a da direita usa −off */
      /* rótulo da planta que passa da caixa do ambiente (ex.: "CS 100x100x50mm") não pode ficar sob a linha de cota nem sob a chamada curta:
         a cadeia se afasta, de passo em passo, até a faixa ficar livre de texto (cotaLocTentativas passos no máximo). A linha de chamada é só um
         cotoco junto da cadeia (cotaLocChamada): uma chamada comprida até a caixa atravessaria os rótulos que passam da caixa */
      var lo = Infinity, hi = -Infinity, hx = g.eixo === "x";
      P.forEach(function (q) { var v = q[hx ? 0 : 1]; if (v < lo) lo = v; if (v > hi) hi = v; });
      lo -= K.cotaLocFolgaTexto; hi += K.cotaLocFolgaTexto;
      /* ⚠ o número do 1º ou do último trecho curto sai PARA FORA da cadeia (DP.cadeia): essa sobra também precisa de faixa livre (25/12/2026, "0,45" escrito em cima do balão "TV-1") */
      [0, g.valores.length - 1].forEach(function (i) {
        var j = i ? P.length - 2 : 0, v = g.valores[i], w = v ? I().larg(v, D.E.T.cota) : 0, seg = Math.abs(P[j + 1][hx ? 0 : 1] - P[j][hx ? 0 : 1]);
        var tq = D.E.tique && D.E.tique.L ? 2 * D.E.tique.L / Math.SQRT2 + 0.4 : 1.6;   /* a mesma conta de "não cabe" do DP.cadeia */
        if (!w || P.length < 3 || w + tq <= seg) return;
        var fim = P[i ? P.length - 1 : 0][hx ? 0 : 1], paraFora = (i ? 1 : -1) * (P[P.length - 1][hx ? 0 : 1] >= P[0][hx ? 0 : 1] ? 1 : -1);
        if (paraFora < 0) lo = Math.min(lo, fim - w - K.cotaLocFolgaTexto); else hi = Math.max(hi, fim + w + K.cotaLocFolgaTexto);
      });
      function faixaLivre(o) {
        var ini = o - K.cotaLocFolgaTexto, fim = o + K.cotaLocFolgaTexto, e0 = hx ? P[0][1] : P[0][0];
        var dirv = hx ? (g.lado === "a" ? -1 : 1) : (g.lado === "a" ? -1 : 1), r0 = e0 + dirv * (ini - K.cotaLocChamada), r1 = e0 + dirv * fim, rmin = Math.min(r0, r1), rmax = Math.max(r0, r1);
        return !arr(D.caixas).some(function (cx) {
          var xs = arr(cx.p).map(function (q) { return q[0]; }), ys = arr(cx.p).map(function (q) { return q[1]; });
          if (!xs.length) return false;
          var a0 = hx ? Math.min.apply(null, xs) : Math.min.apply(null, ys), a1 = hx ? Math.max.apply(null, xs) : Math.max.apply(null, ys), b0 = hx ? Math.min.apply(null, ys) : Math.min.apply(null, xs), b1 = hx ? Math.max.apply(null, ys) : Math.max.apply(null, xs);
          return a0 < hi && a1 > lo && b0 < rmax && b1 > rmin;
        });
      }
      var piso = ult[g.eixo + g.lado] != null ? ult[g.eixo + g.lado] + K.cotaLocPasso : off;
      off = Math.max(off, piso);
      /* ⚠ e não sai do BLOCO (lim = retângulo da planta; 17/12/2026, caderno em A3): desviando dos rótulos a cadeia de cima subiu até a linha do
         cabeçalho "02 BANHEIRO - ESGOTO E VENTILAÇÃO" e os tiques cortavam a linha. O passo seguinte só vale se a cadeia, com o número e o tique, continua
         dentro do bloco; senão ela fica no último lugar que cabe (perto do rótulo, mas dentro da planta). */
      function cabeNoBloco(o) {
        if (!lim) return true;
        var e1 = hx ? P[0][1] : P[0][0], r = e1 + (g.lado === "a" ? -1 : 1) * o, a = hx ? lim.y : lim.x, b = hx ? lim.y + lim.h : lim.x + lim.w;
        return r - K.cotaLocFora >= a && r + K.cotaLocFora <= b;
      }
      for (var tt = 0; tt < K.cotaLocTentativas && !faixaLivre(off) && cabeNoBloco(off + K.cotaLocPasso); tt++) off += K.cotaLocPasso;
      ult[g.eixo + g.lado] = off;
      var of = g.eixo === "x" ? off : -off, n0 = D.sg ? D.sg.length : 0;
      D.cadeia(P, of, g.valores, { desde: P.map(function () { return Math.max(0.5, off - K.cotaLocChamada); }), attrs: g.valores.map(function () { return ' data-cota="locacao"'; }) });
      if (D.sg) for (var q = n0; q < D.sg.length; q++) chk.cotas.push(D.sg[q]);
    });
  }

  /* ------------------------------------------------------------ PLANTA do ambiente (arquitetura inteira recortada na caixa + tubos + alturas dos pontos) */
  /* ETIQUETAS DA TELA NO CADERNO (rodada 2 do Hidro, frente 3). A etiqueta de tubo que a pessoa pôs na planta da tela (js/hidetiquetas.js) já vale na planta da
     folha geral (HidPranchas._int.etiquetasDoPav: texto e lugar, na escala da folha, correção G da rodada anterior). Aqui ela vale também na planta do AMBIENTE do
     caderno: só as etiquetas dos tubos do cômodo (d.trs), na escala da própria folha (den) — a mesma conta do deslocamento. Duas guardas contra a sobreposição:
     a etiqueta cuja caixa sai do recorte do ambiente e a que cairia em cima de outra já aceita VOLTAM ao rótulo automático do tubo (o plantaPrim trata a etiqueta
     aceita como obstáculo dos outros rótulos, a mesma colisão da folha geral). Ligada por padrão (cfg.etiquetasTela !== false). → { idDoTubo: { s, x, y, mx, my, ch } } */
  function etiquetasDoAmbiente(c, d, pv, den, box, am) {
    var II = I(), Hs = dep("HidIsometrico", "./hidisometrico.js"), out = {}, todas = null, ign = [], s = 1000 / den;
    if (!II || !II.etiquetasDoPav || !Hs || !Hs.largTexto || !d || !arr(d.trs).length) return out;
    try { todas = II.etiquetasDoPav(c, d.trs, pv, den); } catch (eE) { todas = null; }
    if (!todas) return out;
    var h = Hs.K.hPeq, hb = h * Hs.K.caixaAlt, aceitas = [], HEt = dep("HidEtiquetas", "./hidetiquetas.js");
    /* RODADA 3 (02/12/2026, e2e-hid-etiquetas-folha): na escala do ambiente os tubos ficam perto uns dos outros e a etiqueta da tela podia cair em cima de um (a conferência da folha
       acusava "rótulo sobre tubo", que o rótulo automático não dava). Os eixos dos tubos do cômodo em mm de papel, com a meia-largura do tubo; a etiqueta que cruzar um volta ao automático. */
    var eixos = [];
    arr(d.trs).forEach(function (t) {
      if (!t || !t.p1 || !t.p2) return;
      var L = Math.sqrt(Math.pow(t.p2.x - t.p1.x, 2) + Math.pow(t.p2.z - t.p1.z, 2)); if (!(L > 0)) return;
      eixos.push({ id: String(t.id), sg: [t.p1.x * s, t.p1.z * s, t.p2.x * s, t.p2.z * s], m: (+t.diametro || 0) / 2 * s });
    });
    Object.keys(todas).sort().forEach(function (id) {
      var fe = todas[id], w = Hs.largTexto(fe.s, h), b0 = [fe.x - w / 2, fe.y - hb / 2, fe.x + w / 2, fe.y + hb / 2];
      var dentro = b0[0] >= box.x0 * s && b0[2] <= box.x1 * s && b0[1] >= box.z0 * s && b0[3] <= box.z1 * s;
      var bate = aceitas.some(function (q) { return Math.min(b0[2], q[2]) - Math.max(b0[0], q[0]) > K.etiqTela.folga && Math.min(b0[3], q[3]) - Math.max(b0[1], q[1]) > K.etiqTela.folga; });
      /* o tubo da própria etiqueta: só o EIXO (a etiqueta nasce encostada na borda dele); os outros: o corpo inteiro (eixo + meia-largura) */
      var sobreTubo = !!HEt && !!HEt.segNaCaixa && eixos.some(function (e) { var m = e.id === String(id) ? 0 : e.m; return HEt.segNaCaixa(e.sg, [b0[0] - m, b0[1] - m, b0[2] + m, b0[3] + m]); });
      if (!dentro || bate || sobreTubo) { ign.push(id); return; }
      aceitas.push(b0); out[id] = fe;
    });
    if (ign.length) c.avisos.push("Ambiente " + am.nome + ": " + ign.length + (ign.length === 1 ? " etiqueta da tela ficou" : " etiquetas da tela ficaram") + " fora do recorte do ambiente ou em cima de outra (etiqueta ou tubo) (" + ign.join(", ") + "): o tubo usa o rótulo automático.");
    return out;
  }
  /* A DIVISÃO DA COLUNA ENTRE PLANTA E ELEVAÇÃO (23/12/2026): era meio a meio fixo, e um banheiro comprido caía para 1:75 com a elevação em 1:100 e sobra de papel embaixo.
     Testa as frações e fica com a que dá as maiores escalas (a pior das duas manda); empate: a mais perto da fração de sempre. */
  var ESC_VISTA = [20, 25, 50, 75, 100], FRACOES = [0.5, 0.45, 0.55, 0.4, 0.6, 0.35, 0.65, 0.52, 0.48, 0.58, 0.62, 0.64, 0.67], FRAC_BLOCO = [0.35, 0.4, 0.43, 0.45, 0.46, 0.47, 0.48, 0.5, 0.52, 0.53, 0.54, 0.55, 0.57, 0.6, 0.65];   // hid:ok escalas de desenho, frações da coluna e da altura da folha (diagramação)
  /* o tamanho (mm) da elevação desenhada na 1:e, com a louça e as cadeias de cota que ela vai ter na folha. Guardado na própria elevação: a folha experimenta várias alturas de bloco */
  function tamElevacao(c, ph, e) {
    var t = ph._tam || (ph._tam = {}), b; ph.louca = true; ph.cotaV = I().K2.elev.cotaV;
    if (!t[e]) { b = bboxPrim(I().desenhoCorte(c, ph, 1000 / e)); t[e] = { w: b.x1 - b.x0, h: b.y1 - b.y0 }; }
    return t[e];
  }
  /* o que vai embaixo do desenho da elevação (mm): a cadeia de cotas e o título, na altura que ele OCUPA no bloco (o círculo e as duas linhas, js/hidpranchas.js tituloVistaRv). Os 9,5 mm de
     K2.elev.alturaTit são os da folha de cortes, com o título duas vezes maior: aqui sobravam ~4 mm por elevação e a terceira do banheiro não cabia (25/12/2026) */
  function rodapeElevacao(D) {
    var EL = I().K2.elev, KT = I().K2.tituloVista, k = Math.max(K.tituloK * (D._kFolha || 1), KT.kMin), r = KT.r * k;
    return EL.folgaH + EL.folgaTit * 2 + Math.max(r, (KT.sobeNome + 0.76 * KT.hNome) * k) + 0.4 + Math.max(r, (KT.desceEsc + KT.hEsc) * k);   // hid:ok a conta do tituloVistaRv (mm de papel)
  }
  /* ⚠ A COLUNA DO SHAFT NÃO MANDA NA ESCALA (25/12/2026, casa de referência, lavabo): am.ate abraça a coluna que corre fora da fachada (tubosDoComodo), e os 17 cm a mais derrubavam a planta de
     1:25 para 1:50. A escala e a divisão da coluna saem do CÔMODO (semShaft); a caixa com o shaft só vale se couber na MESMA escala (plantaAmbiente). Senão a coluna de fora sai da planta e
     segue no isométrico e na tabela. */
  function caixaDaPlanta(am, semShaft) { var b = (!semShaft && am.ate) || am, f = K.folgaPlanta; return { x0: b.x0 - f, x1: b.x1 + f, z0: b.z0 - f, z1: b.z1 + f }; }
  /* a faixa que as cotas de locação pedem em volta da planta: não depende da altura do bloco, mede uma vez */
  function margemDaPlanta(c, am, pv, d) { return d._mgPl || (d._mgPl = margemLocacao(d.trs.length ? cotasLocacao(c, am, pv, d, caixaDaPlanta(am, true)) : [])); }
  /* a planta com a coluna do shaft cabe no retângulo w × h na escala 1:den? (sem shaft ao lado, sempre) */
  function cabeComShaft(am, mg, hT, w, h, den) {
    if (!am.ate) return true;
    var b = caixaDaPlanta(am), s = 1000 / den;
    return (b.x1 - b.x0) * s <= w - 4 - mg.esq - mg.dir && (b.z1 - b.z0) * s <= h - hT - 3 - mg.cima - mg.baixo;
  }
  function dividirColuna(c, D, R, am, pv, d, phs, fPl, fVi, vaoLado) {
    var II = I(), EL = II.K2.elev, tot = fPl + fVi, bPl = caixaDaPlanta(am, true), box = { w: bPl.x1 - bPl.x0, h: bPl.z1 - bPl.z0 }, hT = D.E.T.titulo * 0.76 + D.E.T.escala * 1.3 + 2.6, hRodV = rodapeElevacao(D);
    var mg = margemDaPlanta(c, am, pv, d), tam = phs.map(function (ph) { return ESC_VISTA.map(function (e) { var t = tamElevacao(c, ph, e); return [t.w, t.h]; }); });
    function denPl(h, w) { var r = null; K.escalasPlanta.forEach(function (e) { var s = 1000 / e; if (r == null && e >= (c.denMin || 0) && box.w * s <= w - 4 - mg.esq - mg.dir && box.h * s <= h - hT - 3 - mg.cima - mg.baixo) r = e; }); return r || 200; }   // hid:ok 200 = não coube
    function denVi(h, w) { var hE = (h - 7) / phs.length, pior = 0; tam.forEach(function (t) { var r = 200; for (var i = ESC_VISTA.length - 1; i >= 0; i--) if (t[i][0] + 2 * (EL.cotaV + EL.margemV) <= w && t[i][1] + hRodV + 6 <= hE) r = ESC_VISTA[i]; pior = Math.max(pior, r); }); return pior; }   // hid:ok as mesmas folgas da vistaAmbiente
    var melhor = null;
    /* a pior das duas escalas manda, depois a soma; no empate a PLANTA fica maior (25/12/2026: 1:50 na planta e 1:25 na elevação empatava com o contrário e ganhava por vir antes), e depois a divisão
       em que a coluna do shaft ainda entra na planta */
    function tenta(f, w, h, b, lado) {
      /* ⚠ planta que não cabe em escala nenhuma (200) sai do bloco e escreve no cabeçalho do bloco de baixo: é pior que elevação pequena (25/12/2026, caderno em A3) */
      /* 27/12/2026: a 1:20 não soma melhor que a 1:25 (a mesma regra de paredesDaFolha): a elevação do lavatório ia para a 1:20 e a planta, que é o desenho principal, ficava na 1:50 */
      var bom = K.denPlantaBoa, a = denPl(h, w), nt = [a >= 200 ? 1 : 0, Math.max(a, b), Math.max(a, bom) + Math.max(b, bom), a, cabeComShaft(am, mg, hT, w, h, a) ? 0 : 1];   // hid:ok 200 = não coube
      if (!melhor || menorQue(nt, melhor.n)) melhor = { n: nt, f: f, lado: lado, den: [a, b] };
    }
    /* 23/12/2026: lado a lado com a largura meio a meio, o banheiro comprido saía 1:75 num bloco com espaço sobrando. As frações de largura e o empilhado também concorrem. */
    /* ⚠ além das frações redondas, a fração EXATA que cada escala de planta pede: o lavabo perdia a elevação na 1:25 por 1 mm (26/12/2026) */
    var exatas = K.escalasPlanta.map(function (e) { return (box.w * 1000 / e + 4 + mg.esq + mg.dir + 0.2) / R.w; }).filter(function (f) { return f > 0.25 && f < 0.75; });   // hid:ok faixa da fração da coluna
    if (vaoLado) [K.fracPlanta].concat(FRACOES, exatas).forEach(function (f) { tenta(f, R.w * f, R.h, denVi(R.h, R.w * (1 - f) - vaoLado), true); });
    /* 27/12/2026: e a fração de ALTURA exata, pelo mesmo motivo: no banheiro em A3 a planta na 1:25 e a elevação na 1:50 somavam 251 dos 256 mm, mas nenhuma fração redonda servia e a planta caía para a 1:50 */
    var exatasV = K.escalasPlanta.map(function (e) { return (box.h * 1000 / e + hT + 3 + mg.cima + mg.baixo + 0.2) / (R.h * tot); }).filter(function (f) { return f > 0.25 && f < 0.85; });   // hid:ok faixa da fração da coluna
    [fPl / tot].concat(FRACOES, exatasV).forEach(function (f) { tenta(f, R.w, R.h * tot * f, denVi(R.h * tot * (1 - f), R.w), false); });
    return { fPl: tot * melhor.f, fVi: tot * (1 - melhor.f), lado: melhor.lado, f: melhor.f, den: melhor.den };
  }
  /* comparação em ordem de prioridade: a primeira posição diferente decide */
  function menorQue(a, b) { for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] < b[i]; return false; }
  /* A GRADE DO BLOCO COM MAIS DE UMA ELEVAÇÃO: a planta em cima à esquerda, as elevações em coluna à direita e, sobrando altura embaixo da planta, a última ali. Fica com o maior número de elevações
     em que planta e elevação saem na 1:50 ou maior (ou na escala que cada uma teria no bloco de uma elevação só). → { planta, cel: [rect], den } | null (nem duas cabem) */
  function gradeElevacoes(c, D, R, am, pv, d, phs, fPl, fVi) {
    var EL = I().K2.elev, gap = K.gapBloco, hRod = rodapeElevacao(D) + K.folgaCelula * 2, wCot = 2 * (EL.cotaV + EL.margemV), alvo = K.denAlvo, bx = caixaDaPlanta(am, true), mg = margemDaPlanta(c, am, pv, d);
    var wBox = bx.x1 - bx.x0, hBox = bx.z1 - bx.z0, hT = D.E.T.titulo * 0.76 + D.E.T.escala * 1.3 + 2.6;   // hid:ok a mesma faixa de título da plantaAmbiente
    var tam = phs.map(function (ph) { var o = {}; ESC_VISTA.forEach(function (e) { var t = tamElevacao(c, ph, e); o[e] = { w: t.w + wCot, h: t.h + hRod }; }); return o; });
    var uma = dividirColuna(c, D, R, am, pv, d, phs.slice(0, 1), fPl, fVi, gap).den, limP = Math.max(alvo, uma[0]), limV = Math.max(alvo, uma[1]), melhor = null, n;
    function tenta(n, nD, f, iF) {
      var wl = R.w * f, wr = R.w - wl - gap;
      K.escalasPlanta.forEach(function (eP, iP) {
        var hP = hBox * 1000 / eP + hT + 3 + mg.cima + mg.baixo;   // hid:ok a mesma folga da plantaAmbiente
        if (eP < (c.denMin || 0) || eP > limP || wBox * 1000 / eP + 4 + mg.esq + mg.dir > wl || hP > R.h) return;
        ESC_VISTA.forEach(function (eV, iV) {
          var soma = gap * (nD - 1), cabe = eV <= limV && iV >= iP - 1, q, nota;   /* a elevação no máximo UM degrau maior que a planta (a regra da vistaAmbiente) */
          for (q = 0; q < n && cabe; q++) { if (q < nD) { soma += tam[q][eV].h; cabe = tam[q][eV].w <= wr; } else cabe = tam[q][eV].w <= wl && hP + gap + tam[q][eV].h <= R.h; }
          if (!cabe || soma > R.h) return;
          nota = [Math.max(eP, eV), eP + eV, eP, cabeComShaft(am, mg, hT, wl, R.h, eP) ? 0 : 1, n - nD, iF];
          if (!melhor || menorQue(nota, melhor.nota)) melhor = { nota: nota, n: n, nD: nD, eP: eP, eV: eV, hP: hP, wl: wl, wr: wr, sobra: (R.h - soma) / nD };
        });
      });
    }
    function comN(n) { [n, n - 1].forEach(function (nD) { [K.fracPlanta].concat(FRACOES).forEach(function (f, iF) { tenta(n, nD, f, iF); }); }); }
    for (n = phs.length; n > 1 && !melhor; n--) comN(n);
    if (!melhor) return null;
    var out = { planta: { x: R.x, y: R.y, w: melhor.wl, h: R.h }, cel: [], den: melhor.eV, dens: [melhor.eP, melhor.eV] }, y = R.y, q, h;
    for (q = 0; q < melhor.nD; q++) { h = tam[q][melhor.eV].h + melhor.sobra; out.cel.push({ x: R.x + melhor.wl + gap, y: y, w: melhor.wr, h: h }); y += h + gap; }
    if (melhor.nD < melhor.n) {
      h = tam[melhor.nD][melhor.eV].h; h += (R.h - melhor.hP - gap - h) / 2;
      out.planta.h = R.h - gap - h; out.cel.push({ x: R.x, y: R.y + out.planta.h + gap, w: melhor.wl, h: h });
    }
    return out;
  }
  /* A ALTURA QUE O ISOMÉTRICO USA NA LARGURA w (mm). Acima dela quem limita é a largura: o resto da coluna é papel em branco e serve a uma elevação. */
  function alturaIso(c, am, pv, w, DT) {
    var II = I(), pz = II.perspectivaDe(c, am, pv); if (!pz) return 0;
    var q = II.limitesIso(pz), k = Math.min((w - 2 * K.perspMargem) / Math.max(q.u1 - q.u0, 1e-6), DT ? DT.perspKMax : K.perspKMax);   // hid:ok guarda contra divisão por zero
    return (q.v1 - q.v0) * k + 2 * K.perspMargem + K.folgaIso + K.faixaTituloIso + (DT ? 4 : 0);   // hid:ok a mesma faixa que isoAmbiente tira da altura (mm de papel)
  }
  /* ⚠ UMA ELEVAÇÃO EMBAIXO DO ISOMÉTRICO (27/12/2026, caderno A3): o isométrico do banheiro é tão alto quanto largo e a coluna dele tem o dobro da altura; com as elevações todas espremidas na
     outra coluna, a planta ficava pequena e a segunda elevação ia para outra folha, enquanto 13 cm embaixo do isométrico sobravam em branco. O isométrico não perde nada: a altura que ele usa está
     reservada. → [{ ph: a elevação que desce, phs: as outras, h: altura do isométrico, den: a escala dela, dens: [planta, pior elevação], fo: quantas ficaram de fora, gr }] */
  function elevacaoSobIso(b, D, CB, pv, fP, fV) {
    var R1 = CB.R1, R2 = CB.R2, gap = K.gapBloco, EL = I().K2.elev, wCot = 2 * (EL.cotaV + EL.margemV), hRod = rodapeElevacao(D) + K.folgaCelula * 2, out = [];
    if (b._hIso == null || b._hIsoW !== R2.w) { b._hIso = alturaIso(b.cg, b.am, pv, R2.w, b.DT); b._hIsoW = R2.w; }
    var hL = R2.h - b._hIso - gap; if (!b._hIso || hL <= hRod) return out;
    b.phs.forEach(function (ph, i) {
      var den = null; ESC_VISTA.forEach(function (e) { var t = tamElevacao(b.cg, ph, e); if (den == null && t.w + wCot <= R2.w && t.h + hRod + K.folgaSob <= hL) den = e; });
      if (den == null) return;
      var resto = b.phs.filter(function (q) { return q !== ph; }), gr = null, dv, dens, fo = 0;
      if (resto.length > 1) gr = gradeElevacoes(b.cg, D, R1, b.am, pv, b.d, resto, fP, fV);
      if (gr) { dens = gr.dens; fo = resto.length - gr.cel.length; }
      else { dv = dividirColuna(b.cg, D, R1, b.am, pv, b.d, resto.slice(0, 1), resto.length ? fP : 1, resto.length ? fV : 0, resto.length && R1.w >= K.ladoALado ? gap : 0); dens = resto.length ? dv.den : [dv.den[0]]; fo = Math.max(0, resto.length - 1); }
      var iP = ESC_VISTA.indexOf(dens[0]), dS = iP > 0 ? Math.max(den, ESC_VISTA[iP - 1]) : den;   /* no máximo um degrau maior que a planta (a regra da vistaAmbiente) */
      /* dens com DUAS posições, como a da grade (planta, pior elevação): com uma por elevação a folha que mostra mais perdia para a que mostra menos na soma de paredesDaFolha */
      out.push({ ph: ph, phs: resto.slice(0, gr ? gr.cel.length : 1), h: b._hIso, den: dS, dens: [dens[0], Math.max.apply(null, dens.slice(1).concat([dS]))], fo: fo, gr: gr });
    });
    return out;
  }
  function plantaAmbiente(c, D, R, am, pv, d, pts, chk) {
    var II = I(), a0 = c.avisos;
    var hT = D.E.T.titulo * 0.76 + D.E.T.escala * 1.3 + 2.6;
    /* a escala de uma caixa: cotas de locação — as cadeias ficam POR FORA do contorno do ambiente, então cada lado reserva uma faixa; sem rede/ponto nada é reservado */
    function escalaDa(box, dd) {
      var locCh = am.semRede || !dd.trs.length ? [] : cotasLocacao(c, am, pv, dd, box), mg = margemLocacao(locCh);
      var disp = { w: R.w - 4 - mg.esq - mg.dir, h: R.h - hT - 3 - mg.cima - mg.baixo }, den = null;
      K.escalasPlanta.forEach(function (e) { if (e < (c.denMin || 0)) return; var s = 1000 / e; if (den == null && (box.x1 - box.x0) * s <= disp.w && (box.z1 - box.z0) * s <= disp.h) den = e; });
      var coube = den != null;
      if (!coube) den = K.escalasPlanta[K.escalasPlanta.length - 1];   /* nada coube: a menor escala */
      return { box: box, locCh: locCh, mg: mg, disp: disp, den: den, coube: coube };
    }
    var escolha = escalaDa(caixaDaPlanta(am, true), d);
    if (am.ate) {
      /* ⚠ 26/12/2026: com a 1:20 na lista a coluna de fora (o TV do lavabo) sumia da planta só para o cômodo subir da 1:25; abaixo da 1:25 quem manda é mostrar a coluna */
      var comShaft = escalaDa(caixaDaPlanta(am), d);
      if (comShaft.coube && comShaft.den <= Math.max(escolha.den, K.denComShaft)) escolha = comShaft;
      else if (d.trs.some(function (t) { return t.externo; })) {   /* a coluna de fora fica no isométrico e na tabela; na planta ela sairia cortada na borda */
        var dPl = {}; for (var kd in d) if (Object.prototype.hasOwnProperty.call(d, kd)) dPl[kd] = d[kd];
        dPl.trs = d.trs.filter(function (t) { return !t.externo; }); d = dPl;
        escolha = escalaDa(escolha.box, d);
      }
    }
    var box = escolha.box, locCh = escolha.locCh, mg = escolha.mg, disp = escolha.disp, den = escolha.den;
    var s = 1000 / den, wP = (box.x1 - box.x0) * s, hP = (box.z1 - box.z0) * s;
    /* o nome da planta EMBAIXO do desenho, com a escala (14/11/2026, pedido do Rogério) */
    var ox = R.x + 2 + mg.esq + (disp.w - wP) / 2 - box.x0 * s, oy = R.y + 1 + mg.cima + (disp.h - hP) / 2 - box.z0 * s;
    titV(c, D, R.x + 1, oy + box.z1 * s + 2 + mg.baixo, "PLANTA DO AMBIENTE", "ESC 1:" + den + " - alturas em m do piso acabado");
    /* 1) arquitetura de fundo, recortada na caixa do ambiente */
    /* HIDRO-3D: tudo o que é arquitetura/louça fica RECORTADO no retângulo da caixa do ambiente (móvel e louça que passam do recorte invadiam o cabeçalho) */
    var clipId = "cpamb" + (c.__clipN = (c.__clipN || 0) + 1) + "_" + Math.round(R.x * 10) + "_" + Math.round(R.y * 10);
    D.add('<clipPath id="' + clipId + '"><rect x="' + n(box.x0 * s + ox) + '" y="' + n(box.z0 * s + oy) + '" width="' + n((box.x1 - box.x0) * s) + '" height="' + n((box.z1 - box.z0) * s) + '"/></clipPath><g clip-path="url(#' + clipId + ')">');
    /* ⚠ a PLANTA DO AMBIENTE é a vista de cima do MODELO (14/11/2026 — o Rogério marcou as "caixas cinza" desta planta: "não quero isso
       nunca mais"): com o 3D aberto a foto fica por baixo e o vetor só anota; louça e tubo vetoriais saem (a foto já os tem) */
    var fotoP = null;
    if (!am.semRede && d.trs.length && II.fotoPlanta) fotoP = II.fotoPlanta(c, c.grupo ? String(c.grupo.id) : "", d.trs, pv, { x0: box.x0 * s, x1: box.x1 * s, y0: box.z0 * s, y1: box.z1 * s }, s, { ocultar: d.esconder });
    if (fotoP) D.add('<image data-im="' + fotoP.key + '" x="' + n(box.x0 * s + ox) + '" y="' + n(box.z0 * s + oy) + '" width="' + n((box.x1 - box.x0) * s) + '" height="' + n((box.z1 - box.z0) * s) + '" preserveAspectRatio="none" href="' + fotoP.href + '"/>');
    var La = II.listasArq(c, pv);
    if (La) {
      var L2 = { paredes: [], pilares: [], vaos: [], moveis: [], ambientes: [] };
      La.paredes.forEach(function (w) { var q = clipPoly(w.pts, box); if (q.length >= 3) { var o = {}; for (var k in w) o[k] = w[k]; o.pts = q; L2.paredes.push(o); } });
      La.pilares.forEach(function (w) { var q = clipPoly(w.pts, box); if (q.length >= 3) { var o = {}; for (var k in w) o[k] = w[k]; o.pts = q; L2.pilares.push(o); } });
      La.vaos.forEach(function (v) { if (v.x >= box.x0 && v.x <= box.x1 && v.z >= box.z0 && v.z <= box.z1) L2.vaos.push(v); });
      La.moveis.forEach(function (m) { if (m.x >= box.x0 && m.x <= box.x1 && m.z >= box.z0 && m.z <= box.z1) L2.moveis.push(m); });
      /* o nome do ambiente está no cabeçalho do bloco: a planta do recorte não leva o rótulo (ele caía em cima do tubo) */
      if (fotoP) L2.paredes.concat(L2.pilares).forEach(function (w) { D.poli(w.pts.map(function (q) { return [q[0] * s + ox, q[1] * s + oy]; }), "HID-CONTEXTO", true); });   /* com a foto: só o contorno (o cheio escondia o tubo dentro da parede) */
      else { var fa = II.fundoArquitetura(c, { paredes: L2.paredes, pilares: L2.pilares, vaos: L2.vaos, moveis: L2.moveis, ambientes: L2.ambientes }, s, ox, oy);
      D.add(fa.svg); if (D.caixas) fa.textos.forEach(function (b) { D.caixas.push(b); }); }
    }
    /* louças e metais hidráulicos pelo contorno real (a silhueta da malha vista de cima), só os do recorte */
    /* 22/12/2026: também com a foto — ela agora leva só a instalação (o piso e o móvel deixavam o fundo cinza) */
    var ehL = II.ehLoucaDe ? II.ehLoucaDe(c.redeTotal || c.rede) : function (fi) { return II.APARELHO_RE.test(txt(fi.famId)); };
    try {
      II.linhasLoucas(c.modelo.estado, c.modelo.avaliarFam, [0, 1, 0], function (fi) { return ehL(fi) && !(II.caixaAcima && II.caixaAcima(fi, pv)) && fi.x >= box.x0 && fi.x <= box.x1 && fi.z >= box.z0 && fi.z <= box.z1 && fi.y >= pv.cota - 0.7 && fi.y < pv.topo; })
        .forEach(function (sg) { var qx = [sg[0][0], sg[1][0]], qz = [sg[0][2], sg[1][2]]; if (qx[0] < box.x0 || qx[0] > box.x1 || qx[1] < box.x0 || qx[1] > box.x1 || qz[0] < box.z0 || qz[0] > box.z1 || qz[1] < box.z0 || qz[1] > box.z1) return; D.linha(sg[0][0] * s + ox, sg[0][2] * s + oy, sg[1][0] * s + ox, sg[1][2] * s + oy, "HID-LOUCA"); });
    } catch (eL) { c.avisos.push("Ambiente " + am.nome + ": louças pelo contorno real falharam (" + (eL && eL.message) + ")."); }
    D.add("</g>");   /* fim do recorte */
    /* R02: pontos de utilização lançados no modelo cuja LIGAÇÃO ainda não foi traçada: círculo vermelho tracejado + nome e altura */
    arr(am.pendentes).forEach(function (q) {
      if (q.x < box.x0 || q.x > box.x1 || q.z < box.z0 || q.z > box.z1) return;
      var px = q.x * s + ox, py = q.z * s + oy;
      D.circ(px, py, 2.2, "HID-PEND"); D.circ(px, py, 0.6, "HID-PEND");
      D.texto(px + 3.2, py + 0.8, q.nome + "  " + (q.alt >= 0 ? "+" : "") + br(q.alt, 2) + " - A LIGAR", 2.1, { cor: "#c00000" });
    });
    function rotularCaixasGordura() {
    /* R04: as CAIXAS DE GORDURA (família) com o nome na planta (dentro do círculo): "CG-01" (simples, NBR 8160 5.1.5.1.3 b) ou CGP (pequena) */
    arr(c.modelo && c.modelo.estado && c.modelo.estado.familias).forEach(function (f) {
      if (!f || f.famId !== "hid-caixa-gordura" || f.x < box.x0 || f.x > box.x1 || f.z < box.z0 || f.z > box.z1) return;
      var ins = f.inst || {}, dia = Number(ins.Diametro) || 0.3, qx = f.x * s + ox, qz = f.z * s + oy, cgs = dia >= 0.4 - 1e-9;
      D.circ(qx, qz, dia / 2 * s, "HID-SIMBOLO");
      var nmCg = String(ins.Nome || "CG").split(" ")[0], wCg = nmCg.length * 1.1, rCg = dia / 2 * s, hCg = 1.1;
      function livreCg(r0) {   /* o retângulo do nome não pode tocar texto nem tubo já desenhados */
        var ok = true;
        arr(D.caixas).forEach(function (cx) { var xs = arr(cx.p).map(function (q) { return q[0]; }), ys = arr(cx.p).map(function (q) { return q[1]; }); if (xs.length && Math.min.apply(null, xs) < r0[2] && Math.max.apply(null, xs) > r0[0] && Math.min.apply(null, ys) < r0[3] && Math.max.apply(null, ys) > r0[1]) ok = false; });
        arr(chk && chk.tubos).forEach(function (sg) {   /* segmento × retângulo (Liang-Barsky), com 0,6 mm de folga */
          var x0 = r0[0] - 0.6, x1 = r0[2] + 0.6, y0 = r0[1] - 0.6, y1 = r0[3] + 0.6, dx = sg[2] - sg[0], dy = sg[3] - sg[1], t0 = 0, t1 = 1, P = [-dx, dx, -dy, dy], Q = [sg[0] - x0, x1 - sg[0], sg[1] - y0, y1 - sg[1]], i, dentro = true;
          for (i = 0; i < 4; i++) { if (P[i] === 0) { if (Q[i] < 0) dentro = false; } else { var tt = Q[i] / P[i]; if (P[i] < 0) { if (tt > t1) dentro = false; else if (tt > t0) t0 = tt; } else { if (tt < t0) dentro = false; else if (tt < t1) t1 = tt; } } }
          if (dentro && t0 <= t1) ok = false;
        });
        return ok;
      }
      var cand = [{ r: [qx - rCg - 1 - wCg, qz - hCg, qx - rCg - 1, qz + hCg], x: qx - rCg - 1, al: "D" }, { r: [qx + rCg + 1, qz - hCg, qx + rCg + 1 + wCg, qz + hCg], x: qx + rCg + 1, al: "E" },
                  { r: [qx - wCg / 2, qz - rCg - 1 - 2 * hCg, qx + wCg / 2, qz - rCg - 1], x: qx, y: qz - rCg - 1 - hCg, al: "C" }, { r: [qx - wCg / 2, qz + rCg + 1, qx + wCg / 2, qz + rCg + 1 + 2 * hCg], x: qx, y: qz + rCg + 1 + hCg, al: "C" }];
      var esc0 = cand.filter(function (q) { return livreCg(q.r); })[0];   /* nome ao lado do círculo, onde couber (a especificação CGS/CGP vai na lista e na nota) */
      if (esc0) D.texto(esc0.x, esc0.y != null ? esc0.y : qz, nmCg, 1.8, { al: esc0.al, meio: true, cor: K.cor.tinta, peso: 0.2 });
      else c.avisos.push("Ambiente " + am.nome + ": o nome " + nmCg + " da caixa de gordura não coube na planta (consta na lista e nas notas).");
    });
    }
    if (am.semRede || !d.trs.length) { rotularCaixasGordura(); return { den: den }; }
    /* 2) tubos no nível médio, todos os sistemas do ambiente numa figura só */
    var cc = {}; for (var k in c) if (Object.prototype.hasOwnProperty.call(c, k)) cc[k] = c[k];
    cc.pv = pv; cc.n = 0; cc.D = D;
    var redeAmb = {}; for (var kr in c.rede) if (Object.prototype.hasOwnProperty.call(c.rede, kr)) redeAmb[kr] = c.rede[kr];
    redeAmb.pecas = d.pecas; redeAmb.conexoes = d.cxs; cc.rede = redeAmb;   /* só o que está no recorte da planta */
    var polys = [], segs = [], sisAm = {};
    d.trs.forEach(function (t) { sisAm[t.sistema === "ventilacao" ? "esgoto" : t.sistema] = 1; });
    Object.keys(sisAm).forEach(function (sis) {
      var trsS = d.trs.filter(function (t) { return t.sistema === sis || (sis === "esgoto" && t.sistema === "ventilacao"); });
      cc.sis = sis; cc.trs = trsS;
      var f = II.formasDe(cc, trsS); if (f) { polys = polys.concat(f.polys); segs = segs.concat(f.segs); }
    });
    var fm = { polys: polys, segs: segs };
    D.add('<g clip-path="url(#' + clipId + ')">');   /* HIDRO-3D: o tubo que sai do recorte é cortado na caixa do ambiente */
    if (!fotoP) II.formasPlanta(D, cc, d.trs, s, ox, oy, fm);
    II.marcarVistos(D, d.trs);
    D.add("</g>");
    /* a conferência vê só o que o recorte deixa aparecer: o tubo que sai da caixa do ambiente é cortado no desenho, e as cotas de locação ficam logo fora dela */
    var pBox = { x0: box.x0 * s + ox, x1: box.x1 * s + ox, z0: box.z0 * s + oy, z1: box.z1 * s + oy };
    II.bordasTubo(fm, s, ox, oy).forEach(function (q) { var r = clipSeg(q[0], q[1], q[2], q[3], pBox); if (r) { r.id = q.id; chk.tubos.push(r); } });
    /* 3) rótulos: DN, setas, aparelho + ALTURA do ponto */
    var altPor = {};
    d.ligs.forEach(function (l) { if (l.tipo !== "aparelho") return; var t = d.trPorId[l.trecho]; (altPor[l.alvo] = altPor[l.alvo] || []).push({ s: t ? t.sistema : "", alt: l.y - pv.cota }); });
    function textoPonto(l, nm) {
      var al = altPor[l.alvo]; if (!al || !al.length) return nm;
      var partes = []; al.forEach(function (q) { var t = (SIGLA[q.s === "ventilacao" ? "esgoto" : q.s] || "") + " " + (q.alt >= 0 ? "+" : "") + br(q.alt, 2); if (partes.indexOf(t) < 0) partes.push(t); });
      return nm + "  " + partes.join(" · ");
    }
    var etq = etiquetasDoAmbiente(c, d, pv, den, box, am);   /* as etiquetas da planta da tela (rodada 2, frente 3) */
    /* ⚠ FAIXA DAS COTAS DE LOCAÇÃO RESERVADA (17/12/2026, caderno em A3): a cadeia é desenhada por último e desvia dos rótulos se afastando da planta;
       com o balão "TV-1" posto bem na faixa dela, a cadeia subia até o cabeçalho do bloco (os tiques cortavam a linha) ou, presa ao bloco, encostava no balão.
       Os balões e rótulos da planta passam a tratar a faixa da cadeia (na posição de partida) como obstáculo, e ela fica livre. */
    var obstLoc = [], kLoc = { x: { a: 0, b: 0 }, z: { a: 0, b: 0 } }, fLoc = K.cotaLocFolgaTexto;
    locCh.forEach(function (g) {
      var offL = K.cotaLocOff0 + (kLoc[g.eixo][g.lado]++) * K.cotaLocPasso, sg = g.lado === "a" ? 1 : -1, ps = [g.face].concat(g.cm.map(function (v) { return g.face + sg * v / 100; })).map(function (v) { return v * s; });
      var p0 = Math.min.apply(null, ps) - fLoc, p1 = Math.max.apply(null, ps) + fLoc;
      if (g.eixo === "x") { var yl = (g.lado === "a" ? box.z0 * s - offL : box.z1 * s + offL); obstLoc.push([p0, yl - fLoc, p1, yl + fLoc]); }
      else { var xl = (g.lado === "a" ? box.x0 * s - offL : box.x1 * s + offL); obstLoc.push([xl - fLoc, p0, xl + fLoc, p1]); }
    });
    /* a CF que a planta geral deixou para a ampliada (mesma caixa do cômodo, para nenhuma se perder) */
    var cfAmb = [];
    Object.keys(sisAm).forEach(function (sis) { if (II.cotasFundoDoPav) cfAmb = cfAmb.concat(II.cotasFundoDoPav(c, sis, pv, den, true).filter(function (q) { return q.x >= am.x0 && q.x <= am.x1 && q.y >= am.z0 && q.y <= am.z1; })); });
    var prim = II.plantaPrim(c.rede, c.ix, "", d.trs, c.pavs, s, { medio: true, nome: c.nomeAp, colunas: c.colunas, cotasFundo: cfAmb, obstaculos: II.obstaculosFormas(fm, s).concat(obstLoc, II.pegadaRegistros(c.rede, d.trs, s, function (p, ac) { return d.acess.indexOf(ac) >= 0; })), limite: { x0: R.x - ox, y0: R.y - oy, x1: R.x + R.w - ox, y1: R.y + R.h - oy }, segExtra: II.bordasTubo(fm, s, 0, 0), deTubo: II.deTubo, textoPonto: textoPonto, etiquetas: etq,
      noPapel: function (l, ac) { return (ac ? d.acess : d.ligs).indexOf(ac || l) >= 0; } });   /* a caixa do jardim na ponta do tubo que sai do cômodo dava um "CI 600mm" cortado na borda do recorte */
    arr(prim.avisos).forEach(function (m) { a0.push("Ambiente " + am.nome + ": " + m); });
    if (fotoP) {
      /* com a FOTO do modelo o tubo do papel é o da foto, só no ambiente (folga de 0,12 m, a do dadosAmbiente): o eixo do tubo que segue além da parede até a borda do recorte não está desenhado e não conta na conferência (cai na faixa das cotas de locação) — 17/11/2026 */
      var chk2 = { tubos: [], cotas: chk.cotas, pecas: chk.pecas }, aBox = { x0: (am.x0 - 0.12) * s + ox, x1: (am.x1 + 0.12) * s + ox, z0: (am.z0 - 0.12) * s + oy, z1: (am.z1 + 0.12) * s + oy };   // hid:ok mesma folga do dadosAmbiente
      II.desenhar(D, prim, ox, oy, chk2);
      chk2.tubos.forEach(function (q) { var r = clipSeg(q[0], q[1], q[2], q[3], aBox); if (r) chk.tubos.push(r); });
      if (chk2.pecas && !chk.pecas) chk.pecas = chk2.pecas;
    } else {
      /* o tubo que passa da borda está CORTADO no desenho: inteiro na conferência, ele "cruzava" o título da planta e a cota, e empurrava rótulo de lugar por um tubo que ninguém vê */
      var chk3 = { tubos: [], cotas: chk.cotas, pecas: chk.pecas };
      II.desenhar(D, prim, ox, oy, chk3);
      chk3.tubos.forEach(function (q) { var r = clipSeg(q[0], q[1], q[2], q[3], pBox); if (r) { r.id = q.id; chk.tubos.push(r); } });
      if (chk3.pecas && !chk.pecas) chk.pecas = chk3.pecas;
    }
    c.prims.push(prim);
    desenharLocacao(D, afinarLocacao(locCh, s, D.E.T.cota), box, s, ox, oy, chk, R);   /* por último: as cadeias ficam fora do recorte e desviam dos textos já postos */
    return { den: den, rotularCg: rotularCaixasGordura };   /* o nome da caixa de gordura é desenhado por último (fim do bloco), num lugar livre entre rótulos e tubos */
  }

  /* ------------------------------------------------------------ VISTA COTADA do ambiente (R02): a elevação da parede hidráulica do cômodo,
   * como na referência da Tânia (vista ao lado da planta): parede, louça em meio-tom, tubos na cor do sistema com o DN, pontos com a altura,
   * cota horizontal (cm) entre os pontos e cota VERTICAL (cm) das alturas. Usa o mesmo desenho dos "cortes das paredes hidráulicas" das pranchas. */
  function bboxPrim(d) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    function p(x, y) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    arr(d.linhas).forEach(function (l) { if (l.oculto) return; p(l.x1, l.y1); p(l.x2, l.y2); });
    arr(d.simbolos).forEach(function (q) { if (q.box) { p(q.box[0], q.box[1]); p(q.box[2], q.box[3]); } });
    arr(d.textos).forEach(function (q) { if (q.box) { p(q.box[0], q.box[1]); p(q.box[2], q.box[3]); } });
    return { x0: x0, y0: y0, x1: x1, y1: y1 };
  }
  /* todas: as elevações com ponto DESTE cômodo, até K.maxElevacoes, da mais cheia para a mais vazia (a folha decide quantas cabem: paredesDaFolha); sem ele, só a principal */
  function paredesDoAmbiente(c, am, pv, todas) {
    var II = I(), out = [], m = 0.45, suas = false;
    try {
      II.paredesHidraulicas(c, pv).forEach(function (ph) {
        var w = ph.w, cx = w.c[0] + w.n[0] * ph.lado * (w.esp / 2 + 0.2), cz = w.c[1] + w.n[1] * ph.lado * (w.esp / 2 + 0.2);
        var La1 = II.listasArq(c, pv), G1 = GEOa(), meu1 = am.arq && am.arq.id;
        /* o trecho da parede já sabe de que cômodo é (js/hidpranchas.js partesDoLado). ⚠ O meio dele só decide quando o cômodo é desconhecido: a parede da banheira corre também atrás do closet,
           o meio caía fora do banheiro e a elevação dela ia para a folha dos cortes (25/12/2026) */
        if (meu1 != null && ph.comodo != null) { if (String(ph.comodo) !== String(meu1)) return; }
        else if (cx < am.x0 - m || cx > am.x1 + m || cz < am.z0 - m || cz > am.z1 + m) return;
        ph.pv = pv; ph.nPontosTodos = ph.pts.filter(function (l) { return l.tipo === "aparelho"; }).length;
        ph.nPontos = ph.pts.filter(function (l) { if (l.tipo !== "aparelho") return false; var d1 = meu1 && La1 ? donoDaLigacao(c, La1, G1, l) : null; return d1 == null || d1 === meu1; }).length;
        out.push(ph);
      });
      /* R04: a parede com pontos de outro cômodo não vira a vista deste: só entram as paredes com ponto DESTE cômodo (sem nenhuma, vale a regra antiga) */
      suas = out.some(function (ph) { return ph.nPontos > 0; });
      if (suas) out = out.filter(function (ph) { return ph.nPontos > 0; });
      else out.forEach(function (ph) { ph.nPontos = ph.nPontosTodos; });
    } catch (e) { c.avisos.push("Ambiente " + am.nome + ": paredes hidráulicas para a vista cotada falharam (" + (e && e.message) + ")."); }
    out.sort(function (a, b) { return (b.nPontos * 6 + b.trs.length + b.w.L * 0.05) - (a.nPontos * 6 + a.trs.length + a.w.L * 0.05); });
    out = out.slice(0, todas && suas ? K.maxElevacoes : 1);   /* sem "todas", UMA parede por ambiente: a de mais pontos (a vista cabe em 1:50 com cota e rótulos limpos) */
    if (am && am.chamada) out = out.map(function (ph) { return recortarNaChamada(ph, am); }).filter(Boolean);
    return out;
  }
  /* ⚠ VISTA COTADA DA CHAMADA = SÓ O TRECHO DA PAREDE DENTRO DO RETÂNGULO (17/12/2026 — o Rogério no HID-R00 (13)): o Detalhe 2, desenhado DENTRO do
     Detalhe 1, saía com a vista cotada e a elevação IGUAIS às do Detalhe 1 (a parede inteira, bacia e lavatório), porque a vista escolhia a parede do
     cômodo sem olhar o retângulo. Aqui a faixa da parede vira a projeção do retângulo da chamada (com 10 cm de folga), os pontos e acessórios ficam só
     os de dentro, o tubo é cortado na borda e a louça só entra com o centro dentro (ph.recorteChamada, js/hidpranchas.js desenhoCorte). Sem ponto de aparelho dentro, a chamada fica sem vista cotada (não repete a do vizinho). */
  function recortarNaChamada(ph, am) {
    var w = ph.parede || ph.w, fol = 0.1;
    if (!w || !w.u || !w.c) return ph;
    var sOf = function (p) { return (p.x - w.c[0]) * w.u[0] + (p.z - w.c[1]) * w.u[1]; };
    var ss = [[am.x0, am.z0], [am.x1, am.z0], [am.x0, am.z1], [am.x1, am.z1]].map(function (q) { return sOf({ x: q[0], z: q[1] }); });
    var a = Math.max(-w.L / 2, Math.min.apply(null, ss) - fol), b = Math.min(w.L / 2, Math.max.apply(null, ss) + fol);
    if (ph.faixa) { a = Math.max(a, ph.faixa[0]); b = Math.min(b, ph.faixa[1]); }
    if (!(b - a > 0.05)) return null;
    var den = function (p) { var s = sOf(p); return s >= a - 1e-6 && s <= b + 1e-6; };
    var pts = arr(ph.pts).filter(den), acess = arr(ph.acess).filter(function (x) { return x.centro && den(x.centro); });
    if (!pts.some(function (l) { return l.tipo === "aparelho"; })) return null;
    var corta = function (tr) {
      var s1 = sOf(tr.p1), s2 = sOf(tr.p2), lo = Math.min(s1, s2), hi = Math.max(s1, s2);
      if (hi < a - 1e-6 || lo > b + 1e-6) return null;
      if (lo >= a - 1e-6 && hi <= b + 1e-6) return tr;
      var em = function (sAlvo) { var k = (sAlvo - s1) / (s2 - s1); return { x: tr.p1.x + (tr.p2.x - tr.p1.x) * k, y: tr.p1.y + (tr.p2.y - tr.p1.y) * k, z: tr.p1.z + (tr.p2.z - tr.p1.z) * k }; };
      var n = {}; for (var k in tr) if (Object.prototype.hasOwnProperty.call(tr, k)) n[k] = tr[k];
      n.p1 = s1 < a ? em(a) : (s1 > b ? em(b) : tr.p1); n.p2 = s2 < a ? em(a) : (s2 > b ? em(b) : tr.p2);
      return n;
    };
    var trs = arr(ph.trs).map(corta).filter(Boolean);
    if (!trs.length) return null;
    var r = {}; for (var k2 in ph) if (Object.prototype.hasOwnProperty.call(ph, k2)) r[k2] = ph[k2];
    var wv = {}; for (var k3 in ph.w) if (Object.prototype.hasOwnProperty.call(ph.w, k3)) wv[k3] = ph.w[k3]; wv.L = b - a;
    var sc = (a + b) / 2, d0 = function (p) { return (p.x - w.c[0]) * w.n[0] + (p.z - w.c[1]) * w.n[1]; };
    r.w = wv; r.faixa = [a, b]; r.loc = function (p) { return { s: sOf(p) - sc, d: d0(p) }; };
    r.pts = pts; r.acess = acess; r.trs = trs; r.nPontos = r.nPontosTodos = pts.filter(function (l) { return l.tipo === "aparelho"; }).length; r.recorteChamada = true;
    return r;
  }
  function vistaAmbiente(c, D, R, am, pv, chk, phs, o) {
    o = o || {};
    var II = I(), a0 = c.avisos, n0 = phs.length, hEach = (R.h - 7) / n0, titulo = "VISTA COTADA", gr = o.grade && o.grade.cel.length >= n0 ? o.grade : null;   /* gr: cada elevação na sua célula (gradeElevacoes), todas na mesma escala */
    /* ⚠ 17/12/2026 (HID-R00 (13)): a vista tinha DOIS títulos — "VISTA COTADA" em cima e "ELEVAÇÃO HID - ..." embaixo — e o número da elevação recomeçava em 1
       (a folha saía 1, 2, 1, 3, 4, 1). Agora um título só, embaixo, numerado na sequência da folha (tituloVistaRv), com a unidade da cota. */
    void titulo;
    phs.forEach(function (ph, idx) {
      var Rc = gr ? gr.cel[idx] : { x: R.x, y: R.y + 6 + idx * hEach, w: R.w, h: hEach }, fol = gr ? K.folgaCelula * 2 : 6;
      ph.louca = true; ph.cotaV = II.K2.elev.cotaV; ph.n = idx + 1;
      /* no máximo UM degrau maior que a planta do mesmo bloco: a elevação do tanque saía na 1:25 ao lado da planta na 1:75 (o tubo de queda com 4 cm de largura no papel) */
      var iPl = ESC_VISTA.indexOf(o.denPlanta), EL = II.K2.elev, den = null, d = null, bb = null, esc = gr ? ESC_VISTA.slice(ESC_VISTA.indexOf(gr.den)) : iPl > 1 ? ESC_VISTA.slice(iPl - 1) : ESC_VISTA, padL = EL.cotaV + EL.margemV, padR = padL, hRod = rodapeElevacao(D);   /* as cadeias de cota dos DOIS lados e o título embaixo */
      for (var i = 0; i < esc.length && den == null; i++) {
        var dd = II.desenhoCorte(c, ph, 1000 / esc[i]), b = bboxPrim(dd);
        if (b.x1 - b.x0 + padL + padR <= Rc.w + 1e-6 && b.y1 - b.y0 + hRod + fol <= Rc.h + 1e-6) { den = esc[i]; d = dd; bb = b; }
      }
      if (den == null) { den = esc[esc.length - 1]; d = II.desenhoCorte(c, ph, 1000 / den); bb = bboxPrim(d); a0.push("Ambiente " + am.nome + ": a vista cotada não coube nem na 1:" + den + "."); }
      var ox = Rc.x + padL + (Rc.w - padL - padR - (bb.x1 - bb.x0)) / 2 - bb.x0, oy = Rc.y + 2 - bb.y0;
      blocoV(D, "elevacao", "1:" + den, Rc, function () {   /* DWG por viewports: uma viewport por elevação, na escala dela */
        II.desenhar(D, d, ox, oy, chk);
        var s0 = 1000 / den;
        var cdE = II.cadeiasElevacao(D, d, ph, s0, ox, oy, chk, { folgaH: EL.folgaH, semCotaV: !!o.semCotaV });
        /* o título da elevação EMBAIXO, com o número da parede no círculo e a escala (referência do Rogério: "ELEVAÇÃO HID - WC 1:20") */
        /* ⚠ 17/12/2026 (folha A3 do caderno): a cadeia de cotas DESCE quando o número cai num rótulo, e o título ficava na posição antiga — os tiques cortavam
           "ELEVAÇÃO HID - ..." (medido: cadeia 2,25 mm abaixo do previsto, tiques até 1,5 mm dentro do texto). O título vai abaixo do que a cadeia ocupou de verdade. */
        var yTitE = d.yFundo + oy + EL.folgaH + EL.folgaTit * 2; if (cdE && isFinite(cdE.yMax)) yTitE = Math.max(yTitE, cdE.yMax + EL.folgaTit / 2);   /* o nome do título sobe ~0,3 mm acima do y: meia folga basta e não empurra o rodapé do bloco */
        /* ⚠ e não passa da COLUNA: o título longo ("... - ESGOTO E VENTILAÇÃO") começava no meio da coluna e entrava na do isométrico, por baixo do rótulo "ES ø50 UHC(4)" */
        /*   O título só encolhe até o mínimo legível (kMin); se nem assim cabe a partir do desenho, o começo recua para a esquerda, dentro da coluna. */
        var nomeTE = EL.titulo + " - " + txt(am.nome).toUpperCase() + (ph.letra ? " - PAREDE " + ph.letra : ""),   /* a letra é a da arquitetura: a mesma da elevação da planta */
           KTv = II.K2.tituloVista, kTv = Math.max(K.tituloK * (D._kFolha || 1), KTv.kMin);
        var wTE = (2 * KTv.r + KTv.folgaNome) * kTv + II.larguraNota(nomeTE, KTv.hNome * kTv) + 4, xTitE = Math.max(Rc.x + 1, Math.min(ox + bb.x0, Rc.x + Rc.w - 1 - wTE)), mw0 = D._tituloMaxW;   /* a medida é a da letra que sai (larguraNota), a mesma do título */
        D._tituloMaxW = Rc.x + Rc.w - xTitE - 1;
        try { titV(c, D, xTitE, yTitE, nomeTE, "ESC 1:" + den + " - cotas em m"); } finally { D._tituloMaxW = mw0; }
        if (II.referenciaElev) II.referenciaElev(D, ph);   /* a marca da planta aponta para cá quando a elevação só existe na folha do cômodo */
      });
      arr(d.avisos).forEach(function (m) { a0.push("Ambiente " + am.nome + " (vista): " + m); });
      c.prims.push(d);
    });
    return { n: n0 };
  }

  /* HIDRO-3D: o isométrico do ambiente (vetorial ou render 3D se c.rasters traz a imagem do ambiente × grupo) com os balões do código da tabela */
  function isoAmbiente(c, D, R2, am, pv, tb, chk, DT) {
    var II = I();
    /* HIDRO-3D: a VISTA SALVA no sistema (js/hidvistaiso.js) do ambiente × grupo: quadrante da câmera, caixa de corte, marcações — a folha só a COLOCA (viewport) */
    var vi = c.grupo && c.vistasIso ? (c.vistasIso[(am.id || am.nomeBase || am.nome) + "|" + c.grupo.id] || null) : null;
    if (vi && vi.hidIso) {
      var cv = {}; for (var kc in c) if (Object.prototype.hasOwnProperty.call(c, kc)) cv[kc] = c[kc];
      cv.cfg = {}; for (var kf in c.cfg) if (Object.prototype.hasOwnProperty.call(c.cfg, kf)) cv.cfg[kf] = c.cfg[kf];
      cv.cfg.perspectiva = { vista: vi.hidIso.quadrante || "SE", ambientes: arr(c.cfg && c.cfg.perspectiva && c.cfg.perspectiva.ambientes) };
      c = cv; am = amDaVista(am, vi);
    }
    var pz = II.perspectivaDe(c, am, pv);
    if (pz) {
      var cp = {}; for (var k in c) if (Object.prototype.hasOwnProperty.call(c, k)) cp[k] = c[k];
      cp.vistaIso = vi;
      cp.raster = c.grupo && c.rasters ? (c.rasters[(am.id || am.nomeBase || am.nome) + "|" + c.grupo.id] || null) : null; if (!cp.raster && II.rasterDe) cp.raster = II.rasterDe(pz);   /* 14/11/2026: a FOTO do 3D do BIM (a peça como está na tela) quando a geração roda no app */ cp.agruparBaloes = !!(c.grupo && (cp.raster || c.agruparBaloes)); cp.D = D; cp.persp = pz; cp.areaPersp = { x: R2.x, y: R2.y, w: R2.w, h: R2.h - K.faixaTituloIso - (DT ? 4 : 0) }; cp.semLegenda = true; cp.perspKMax = DT ? DT.perspKMax : K.perspKMax; cp.perspMargem = K.perspMargem; cp.chk = chk; cp.titulo = "";
      var vistosDt = {}, nDt = 0;
      cp.destaque = function (obj, tipo) {   /* peça especial com a chamada em caixa (no máx. 4 por ambiente): redução, inspeção, caixa sifonada, ralo, terminal */
        if (nDt >= 4) return null;
        /* ⚠ 27/12/2026 (caderno A3 de um banheiro): "E3  Redução 100 x 50 mm" e "E9  CS 100x100x50mm" atravessavam o desenho para dizer o que a linha E3 da tabela, na mesma folha, já diz.
           A peça que tem número leva SÓ o número; o nome fica para a que não entrou na tabela. */
        if (cp.codigoConexao(obj)) return null;
        var t = null;
        if (tipo === "cx" && /^(reducao|te_reducao|te_inspecao|uniao|cruzeta)/.test(txt(obj.tipo))) t = txt(obj.nome || obj.tipo) + " " + txt(obj.dn) + (obj.dn2 ? " x " + obj.dn2 : "") + " mm";
        else if (tipo === "peca" && /^(caixa_sifonada|ralo|terminal_ventilacao|caixa_gordura)/.test(txt(obj.peca))) t = (II.rotuloPecaPlanta(c.rede, obj.id) || txt(obj.peca).replace(/_/g, " ")).replace(/^\w/, function (m0) { return m0.toUpperCase(); });
        if (!t || vistosDt[t]) return null;
        vistosDt[t] = 1; nDt++; return t;
      };
      cp.codigoConexao = function (obj) { return obj && obj.peca ? tb.codigoDe(obj, "peca") : tb.codigoDe(obj, "cx"); };
      var iD = arr(D.s).length;
      II.folhaPerspectiva(cp);
      /* 23/12/2026 (folha de referência): o título de toda vista fica EMBAIXO dela.
         ⚠ 27/12/2026: e ENCOSTADO nela. Na faixa alta de uma folha em pé o desenho é limitado pela largura e fica no meio da faixa: o título, preso ao fim da faixa, saía até 80 mm abaixo e
         parecia ser da vista de baixo. Mede o que foi desenhado (traço e texto) e sobe o título; nunca desce além da faixa dele. */
      var bxI = II.caixaDoSvg(arr(D.s).slice(iD).join("")), yF = bxI ? bxI.y1 : Infinity, reT = /<text\b[^>]*? y="([\d.]+)"/g, mT, sI = arr(D.s).slice(iD).join("");
      while ((mT = reT.exec(sI))) if (yF < +mT[1]) yF = +mT[1];
      titV(c, D, R2.x + 1, Math.min(R2.y + R2.h - K.faixaTituloIso, yF + K.folgaTituloIso), "ISOMÉTRICO 30°", "SEM ESCALA (vista " + (pz.vistaNome || pz.vista) + ")");
      chk.nBaloes = cp.nBaloes; chk.nBaloesPecas = cp.nBaloesPecas;
      if (cp.vistaRes) { chk.vistaRes = cp.vistaRes; chk.nBaloes = cp.vistaRes.itens.filter(function (q) { return q.tipo === "codigo"; }).length; chk.kUsado = cp.kUsado; }
    } else c.avisos.push("Ambiente " + am.nome + ": sem tubulação para o isométrico.");
  }
  /* o ambiente com a CAIXA DE CORTE da vista (o usuário pode ter ajustado a caixa; sem ajuste é a do ambiente) */
  function amDaVista(am, vi) {
    var cx = vi && vi.hidIso && vi.hidIso.caixa, q = {}; for (var kk in am) if (Object.prototype.hasOwnProperty.call(am, kk)) q[kk] = am[kk];
    if (cx && isFinite(cx.x0) && isFinite(cx.x1) && isFinite(cx.z0) && isFinite(cx.z1) && cx.x1 > cx.x0 && cx.z1 > cx.z0) { q.x0 = cx.x0; q.x1 = cx.x1; q.z0 = cx.z0; q.z1 = cx.z1; }
    return q;
  }
  /* o contexto 3D da vista (grupo filtrado, quadrante da câmera, caixa de corte) — o MESMO que a folha monta em isoAmbiente: o render e a anotação partem dele */
  function pzDaVista(c, am0, pv, vista) {
    var II = I(), grupoId = vista.hidIso.grupo, gr = grupoPorId(grupoId); if (!gr) return null;
    var cg = contextoGrupo(c, grupoId), am = {}; for (var kk in am0) if (Object.prototype.hasOwnProperty.call(am0, kk)) am[kk] = am0[kk];
    am.nomeBase = am0.nome; am.nome = am0.nome + " - " + gr.nome;
    var pz0 = II.perspectivaDe(cg, am, pv); if (!pz0) return null;
    cg.yCorte = pz0.yT;
    var cv = {}; for (var kc in cg) if (Object.prototype.hasOwnProperty.call(cg, kc)) cv[kc] = cg[kc];
    cv.cfg = {}; for (var kf in c.cfg) if (Object.prototype.hasOwnProperty.call(c.cfg, kf)) cv.cfg[kf] = c.cfg[kf];
    cv.cfg.perspectiva = { vista: vista.hidIso.quadrante || "SE", ambientes: arr(c.cfg && c.cfg.perspectiva && c.cfg.perspectiva.ambientes) };
    var am2 = amDaVista(am, vista), pz = II.perspectivaDe(cv, am2, pv);
    return pz ? { cg: cv, am: am2, pz: pz, chave: (am.id || am.nomeBase || am.nome) + "|" + grupoId } : null;
  }
  /* HIDRO-3D: os INSUMOS da vista "Planta do ambiente": a caixa, a arquitetura cortada da planta do sistema (paredes/pilares recortados na caixa), a louça em linha fina
     (a silhueta da malha real vista de cima) e o plano de corte (acima das louças). O que é instalação (tubo, conexão, peça) vem da MESMA malha 3D do isométrico. */
  function insumosPlanta(c, am, pv, vista) {
    var II = I(), hi = vista && vista.hidIso || {}, box = caixaDaPlanta(am);
    var La = II.listasArq(c, pv), paredes = [], pilares = [], loucas = [], aviso = [], K2 = HP().K2;
    if (La) {
      arr(La.paredes).forEach(function (w) { var q = clipPoly(w.pts, box); if (q.length >= 3) paredes.push({ pts: q }); });
      arr(La.pilares).forEach(function (w) { var q = clipPoly(w.pts, box); if (q.length >= 3) pilares.push({ pts: q }); });
    }
    var corte = num(hi.corte, 1.2);   /* m acima do piso acabado: acima das louças (bancada ~0,9; caixa acoplada ~0,85) */
    try {
      II.linhasLoucas(c.modelo.estado, c.modelo.avaliarFam, [0, 1, 0], function (fi) {
        /* R05: além das louças, a silhueta dos MÓVEIS do modelo abaixo do plano de corte (bancada, ilha, armário, máquina) — o contexto do ambiente, como na folha da Tânia */
        var id = txt(fi.famId), ap = II.APARELHO_RE.test(id), mob = !ap && !K.foraDaPlanta.test(id) && fi.y < pv.cota + corte;
        /* 27/11/2026: a planta do ambiente de UM sistema não leva o contorno da instalação do outro (ralo/caixa na água, registro na de esgoto) — HidPranchas.famForaDoGrupo */
        if (II.famForaDoGrupo && II.famForaDoGrupo(id, grupoPorId(hi.grupo))) return false;
        return (ap || mob) && fi.x >= box.x0 && fi.x <= box.x1 && fi.z >= box.z0 && fi.z <= box.z1 && fi.y >= pv.cota - 0.7 && fi.y < pv.topo; }
        , grupoPorId(hi.grupo)).forEach(function (sg) { var q = clipSeg(sg[0][0], sg[0][2], sg[1][0], sg[1][2], box); if (!q) return; loucas.push([[q[0], pv.cota + corte - 0.01, q[1]], [q[2], pv.cota + corte - 0.01, q[3]]]); });   /* R05: recorta na caixa (a bancada corrida passava da caixa e sumia inteira) */
    } catch (e) { aviso.push("louças pelo contorno real falharam (" + (e && e.message) + ")"); }
    return { box: box, paredes: paredes, pilares: pilares, loucas: loucas, cotaPiso: pv.cota, yCorte: pv.cota + corte, arqCor: (K2 && K2.arq && K2.arq.preench) || "#e4e4e4", arqContorno: (K2 && K2.arq && K2.arq.contorno) || "#8c8c8c", corLouca: (K2 && K2.arq && K2.arq.louca) || "#9a9a9a", avisos: aviso };
  }
  /* o contexto 3D da PLANTA (mesmo grupo filtrado do isométrico; o recorte do pz é a caixa do ambiente) */
  function pzDaPlanta(c, am0, pv, vista) {
    var v2 = { nome: vista.nome, hidIso: {} }; for (var k in vista.hidIso) if (Object.prototype.hasOwnProperty.call(vista.hidIso, k)) v2.hidIso[k] = vista.hidIso[k];
    v2.hidIso.quadrante = "SE"; return pzDaVista(c, am0, pv, v2);
  }
  function APx() { return dep("AcoPranchas", "./acopranchas.js"); }

  /* A PLANTA COMO VISTA: o raster é a vista superior das malhas 3D do sistema; por cima, só ANOTAÇÃO ligada à peça (DN e i% dos trechos, setas de fluxo,
     alturas dos pontos, balões de código) — auto-posicionada ou arrastada. Nenhum símbolo de conexão é desenhado pelo gerador. */
  function plantaVista(c, D, R, am, pv, d, tb, chk, vi, RA) {
    var II = I(), a0 = c.avisos, ins = insumosPlanta(c, am, pv, vi), box = ins.box, HVm = global.HidVistaIso || (typeof require === "function" ? require("./hidvistaiso.js") : null);
    var colP = K.baloesNaPlanta ? K.colunaPlanta : K.colunaPlantaSem, hT = D.E.T.titulo * 0.76 + D.E.T.escala * 1.3 + 2.6, disp = { w: R.w - 4 - 2 * colP, h: R.h - hT - 3 }, den = null;   /* as colunas dos balões ficam nas laterais da planta */
    K.escalasPlanta.forEach(function (e) { if (e < (c.denMin || 0)) return; var s0 = 1000 / e; if (den == null && (box.x1 - box.x0) * s0 <= disp.w && (box.z1 - box.z0) * s0 <= disp.h) den = e; });
    if (den == null) den = K.escalasPlanta[K.escalasPlanta.length - 1];
    var s = 1000 / den, wP = (box.x1 - box.x0) * s, hP = (box.z1 - box.z0) * s, ox = R.x + 2 + colP + (disp.w - wP) / 2 - box.x0 * s, oy = R.y + hT + (disp.h - hP) / 2 - box.z0 * s;
    titV(c, D, R.x + 1, R.y, "PLANTA DO AMBIENTE", "ESC 1:" + den + " - plano de corte a " + br(num(vi.hidIso.corte, 1.2), 2) + " m do piso acabado");
    var px0 = box.x0 * s + ox, py0 = box.z0 * s + oy;
    D.add('<rect x="' + n(px0) + '" y="' + n(py0) + '" width="' + n(wP) + '" height="' + n(hP) + '" fill="#ffffff" stroke="none"/>');
    D.add('<image data-im="' + RA.key + '" x="' + n(px0) + '" y="' + n(py0) + '" width="' + n(wP) + '" height="' + n(hP) + '" preserveAspectRatio="none" href="' + RA.href + '"/>');
    var altPor = {};
    d.ligs.forEach(function (l) { if (l.tipo !== "aparelho") return; var t = d.trPorId[l.trecho]; (altPor[l.alvo] = altPor[l.alvo] || []).push({ s: t ? t.sistema : "", alt: l.y - pv.cota }); });
    function textoPonto(l, nm) {
      var al = altPor[l.alvo]; if (!al || !al.length) return nm;
      var partes = []; al.forEach(function (q) { var t = (SIGLA[q.s === "ventilacao" ? "esgoto" : q.s] || "") + " " + (q.alt >= 0 ? "+" : "") + br(q.alt, 2); if (partes.indexOf(t) < 0) partes.push(t); });
      return nm + "  " + partes.join(" · ");
    }
    var redeAmb = {}; for (var kr in c.rede) if (Object.prototype.hasOwnProperty.call(c.rede, kr)) redeAmb[kr] = c.rede[kr];
    redeAmb.pecas = d.pecas; redeAmb.conexoes = d.cxs;
    var etqV = etiquetasDoAmbiente(c, d, pv, den, box, am);   /* a etiqueta da tela TOMA o lugar do rótulo automático do tubo (sem passá-la ao plantaPrim o DN saía duas vezes: revisão R2, achado 3) */
    var prim = II.plantaPrim(redeAmb, c.ix, "", d.trs, c.pavs, s, { medio: true, nome: c.nomeAp, colunas: c.colunas, deTubo: II.deTubo, textoPonto: textoPonto, devolverPend: true, etiquetas: etqV });
    arr(prim.avisos).forEach(function (m) { a0.push("Ambiente " + am.nome + ": " + m); });
    var pend = arr(prim.pend).map(function (p) { var q = {}; for (var kk in p) if (Object.prototype.hasOwnProperty.call(p, kk)) q[kk] = p[kk]; q.anchors = arr(p.anchors).map(function (a) { return [a[0] + ox, a[1] + oy]; }); return q; });
    /* setas de fluxo (esgoto/pluvial): ligadas ao trecho, sobre o tubo */
    arr(prim.simbolos).forEach(function (q) { if (q.tipo === "seta" && q.pts) D.cheio(q.pts.map(function (p) { return [p[0] + ox, p[1] + oy]; }), "#000"); });
    /* balões de código (S-n): um por conexão/peça da tabela, agrupados quando iguais e próximos */
    var bal = [];
    arr(d.cxs).forEach(function (cx) { var cod = tb.codigoDe(cx, "cx"); if (cod) bal.push({ cod: cod, p: [cx.x * s + ox, cx.z * s + oy], id: cx.id }); });
    arr(d.pecas).forEach(function (pc) { var cod = tb.codigoDe(pc, "peca"); if (cod) bal.push({ cod: cod, p: [pc.x * s + ox, pc.z * s + oy], id: pc.id }); });
    var raios = [3, 5, 8, 12, 18, 26, 38], cl = [];
    for (var ri = 0; ri < raios.length; ri++) {
      cl = [];
      bal.forEach(function (b) { var hit = null; cl.forEach(function (q) { if (!hit && q.cod === b.cod && Math.hypot(q.p[0] - b.p[0], q.p[1] - b.p[1]) <= raios[ri]) hit = q; }); if (hit) { hit.n++; hit.ids.push(b.id); } else cl.push({ cod: b.cod, p: b.p, n: 1, ids: [b.id] }); });
      if (cl.length <= 14) break;
    }
    if (K.baloesNaPlanta) cl.forEach(function (q) { pend.push({ s: q.n > 1 ? q.cod + " x" + q.n : q.cod, cod: q.cod, n: q.n, ids: q.ids, tipo: "codigo", anchors: [q.p], trecho: q.ids[0] }); });
    /* obstáculos dos rótulos: tubo (com a largura do DE em escala), conexão, peça e parede */
    var seg = [], obst = [];
    arr(d.trs).forEach(function (t) {
      var cq = t.vertical ? [t.p1.x, t.p1.z, t.p2.x, t.p2.z] : clipSeg(t.p1.x, t.p1.z, t.p2.x, t.p2.z, box); if (!cq) return;   /* R05: o tubo conta só DENTRO do recorte da planta (fora dele não aparece no desenho) */
      var hw = Math.max(II.deTubo(t) / 1000 * s / 2, 0.4), a = [cq[0] * s + ox, cq[1] * s + oy], b = [cq[2] * s + ox, cq[3] * s + oy];
      if (t.vertical) obst.push([a[0] - hw, a[1] - hw, a[0] + hw, a[1] + hw]); else {
        seg.push([a[0], a[1], b[0], b[1], hw]);
        /* a conferência vê o tubo que a FOTO mostra: o do ambiente (folga de 0,12 m, a do dadosAmbiente); o trecho que segue além da parede até a borda do recorte não está no papel e cai na faixa das cotas de locação (17/11/2026) */
        var cc2 = clipSeg(t.p1.x, t.p1.z, t.p2.x, t.p2.z, { x0: am.x0 - 0.12, x1: am.x1 + 0.12, z0: am.z0 - 0.12, z1: am.z1 + 0.12 });   // hid:ok mesma folga do dadosAmbiente
        if (cc2) chk.tubos.push([cc2[0] * s + ox, cc2[1] * s + oy, cc2[2] * s + ox, cc2[3] * s + oy]);
      }
    });
    arr(d.cxs).forEach(function (cx) { var r = Math.max((cx.dn || 50) / 1000 * s * 0.8, 1); obst.push([cx.x * s + ox - r, cx.z * s + oy - r, cx.x * s + ox + r, cx.z * s + oy + r]); });
    arr(d.pecas).forEach(function (pc) { var r = Math.max(0.1 * s, 1.6); obst.push([pc.x * s + ox - r, pc.z * s + oy - r, pc.x * s + ox + r, pc.z * s + oy + r]); });
    var obstParede = [];
    ins.paredes.concat(ins.pilares).forEach(function (w) { var xs = w.pts.map(function (p) { return p[0] * s + ox; }), zs = w.pts.map(function (p) { return p[1] * s + oy; }); obstParede.push([Math.min.apply(null, xs), Math.min.apply(null, zs), Math.max.apply(null, xs), Math.max.apply(null, zs)]); });
    var HsV = dep("HidIsometrico", "./hidisometrico.js");
    Object.keys(etqV).forEach(function (idE) {   /* a etiqueta da tela é obstáculo dos outros rótulos da vista e é escrita no lugar dela depois */
      var fe = etqV[idE], wE = HsV.largTexto(fe.s, HsV.K.hPeq), hE = HsV.K.hPeq * HsV.K.caixaAlt;
      obst.push([fe.x + ox - wE / 2, fe.y + oy - hE / 2, fe.x + ox + wE / 2, fe.y + oy + hE / 2]);
    });
    var kV = num(vi.hidIso.k, null), larg = function (t0, h0) { var A = APx(); return A && A.largTexto ? A.largTexto(t0, h0) : txt(t0).length * h0 * 0.6; };
    var rv = HVm.compor(D, vi, { pend: pend, obst: obst, obstParede: obstParede, seg: seg, area: { x: R.x, y: R.y + hT, w: R.w, h: R.h - hT }, bbox: { x0: px0, y0: py0, x1: px0 + wP, y1: py0 + hP }, larg: larg, compacto: true, escala: kV ? s / kV : 1 });
    rv.avisos.forEach(function (m) { a0.push("Vista " + (vi.nome || "planta") + ": " + m); });
    Object.keys(etqV).forEach(function (idE) {
      var fe = etqV[idE], hL = HsV.K.hPeq, wL = HsV.largTexto(fe.s, hL), hC = hL * HsV.K.caixaAlt, topo = fe.y + oy - hC / 2;
      D.texto(fe.x + ox, topo + hL * HsV.K.base, fe.s, hL, { al: "C", evitar: true, attr: ' data-rotulo="dn" data-etiqueta="tela"' });
      if (fe.ch || Math.sqrt((fe.x - fe.mx) * (fe.x - fe.mx) + (fe.y - fe.my) * (fe.y - fe.my)) > Math.max(hC, wL / 2) + HsV.K.chamadaMin) {
        var cx0 = Math.max(fe.x + ox - wL / 2, Math.min(fe.mx + ox, fe.x + ox + wL / 2)), cy0 = Math.max(topo, Math.min(fe.my + oy, topo + hC));
        D.linha(fe.mx + ox, fe.my + oy, cx0, cy0, "HID-CHAMADA", "");
      }
    });
    if (c.prims) c.prims.push({ linhas: [], simbolos: [], textos: [], trechos: arr(d.trs).map(function (t) { return t.id; }) });
    return { den: den, vistaRes: rv, k: s };
  }
  /* A PLANTA DO AMBIENTE como vista, na tela: a mesma função da folha, numa folha do tamanho do quadro */
  function vistaPlantaTela(c, am0, pv, vista, o) {
    o = o || {}; var II = I(), AP0 = c.AP, E = c.E, grupoId = vista.hidIso.grupo, gr = grupoPorId(grupoId); if (!gr) return { ok: false, avisos: ["Grupo de sistema desconhecido: " + grupoId] };
    var cg = contextoGrupo(c, grupoId), am = {}; for (var kk in am0) if (Object.prototype.hasOwnProperty.call(am0, kk)) am[kk] = am0[kk];
    am.nomeBase = am0.nome; am.nome = am0.nome + " - " + gr.nome;
    var pz0 = II.perspectivaDe(cg, am, pv); cg.yCorte = pz0 ? pz0.yT : null; cg.avisos = []; cg.prims = [];
    var d = dadosAmbiente(cg, am, pv), tb = tabelasDe(cg, d), W = o.largura || 150, H = o.altura || 120, D = II.marcarCamadas(new AP0.Desenho(E, [])), chk = { tubos: [], cotas: [] };
    var RA = o.rasters && o.rasters[(am.id || am.nomeBase || am.nome) + "|" + grupoId + "|planta"];
    if (!RA) return { ok: false, avisos: ["Sem o render da planta (a vista superior das malhas do modelo): o 3D do BIM precisa estar aberto."] };
    var pl = plantaVista(cg, D, { x: 0, y: 0, w: W, h: H }, am, pv, d, tb, chk, vista, RA);
    return { ok: true, svg: svgPagina(W, H, D, vista.nome || "Planta do ambiente").replace('fill="' + K.cor.offwhite + '"', 'fill="#ffffff"'), W: W, H: H, den: pl.den, res: pl.vistaRes, k: pl.k, avisos: cg.avisos };
  }
  /* A VISTA NA TELA (e o que a folha coloca): o quadro do isométrico — a MESMA função da folha (isoAmbiente), numa folha só do tamanho do quadro.
     Devolve o SVG, as marcações com posição em mm (para arrastar), os órfãos e o k (mm/m) em que a vista foi composta. */
  function vistaIsoTela(c, am0, pv, vista, o) {
    o = o || {}; var II = I(), AP = c.AP, E = c.E, grupoId = vista.hidIso.grupo, gr = grupoPorId(grupoId), DT = K.detalhe;
    if (!gr) return { ok: false, avisos: ["Grupo de sistema desconhecido: " + grupoId] };
    var cg = contextoGrupo(c, grupoId), am = {}; for (var kk in am0) if (Object.prototype.hasOwnProperty.call(am0, kk)) am[kk] = am0[kk];
    am.nomeBase = am0.nome; am.nome = am0.nome + " - " + gr.nome;
    var pz0 = II.perspectivaDe(cg, am, pv); if (!pz0) return { ok: false, avisos: ["Sem tubulação do grupo neste ambiente."] };
    cg.yCorte = pz0.yT; cg.rasters = o.rasters || null; cg.vistasIso = {}; cg.vistasIso[(am.id || am.nomeBase || am.nome) + "|" + grupoId] = vista; cg.agruparBaloes = true;
    var d = dadosAmbiente(cg, am, pv), tb = tabelasDe(cg, d);
    var W = o.largura || 243, H = o.altura || 178, D = II.marcarCamadas(new AP.Desenho(E, [])), chk = { tubos: [], cotas: [] };
    cg.avisos = []; isoAmbiente(cg, D, { x: 0, y: 0, w: W, h: H }, am, pv, tb, chk, DT);
    var svg = svgPagina(W, H, D, vista.nome || "Isométrico do ambiente");
    var res = chk.vistaRes || null;
    return { ok: true, svg: svg, W: W, H: H, res: res, k: chk.kUsado || null, avisos: cg.avisos, pz: pz0, tb: tb, D: D, chk: chk };
  }

  /* ------------------------------------------------------------ BLOCO DE AMBIENTE */
  /* o corpo do bloco (abaixo do cabeçalho) e as três colunas dele; com as tabelas na faixa acima do carimbo o desenho usa a largura toda */
  function colunasDoBloco(A, naFaixa, DT, fT) {
    var fr = fT || K.semTabela, gap = K.gapBloco, b = { x: A.x, y: A.y + K.hTitBloco + gap, w: A.w, h: A.h - K.hTitBloco - gap };
    var cw = naFaixa ? [fr * (b.w - gap), (1 - fr) * (b.w - gap), 0] : (DT ? DT.colunas : K.colunas).map(function (p) { return p * (b.w - 2 * gap); });
    return { corpo: b, cw: cw, R1: { x: b.x, y: b.y, w: cw[0], h: b.h }, R2: { x: b.x + cw[0] + gap, y: b.y, w: cw[1], h: b.h }, R3: { x: b.x + cw[0] + cw[1] + 2 * gap, y: b.y, w: cw[2], h: b.h } };
  }
  function blocoAmbiente(c, D, A, am, pv, o) {
    o = o || {};
    /* HIDRO-3D: com o.grupo o bloco usa só a rede modelada do grupo (água | esgoto | pluvial | gás) e o layout de detalhe (planta 1:25, isométrico maior) */
    var gr = o.grupo ? grupoPorId(o.grupo) : null, DT = gr ? K.detalhe : null;
    if (gr) { c = contextoGrupo(c, gr.id); am = (function (a0) { var q = {}; for (var kk in a0) if (Object.prototype.hasOwnProperty.call(a0, kk)) q[kk] = a0[kk]; q.nomeBase = a0.nome; q.nome = a0.nome + " - " + gr.nome; return q; })(am); }
    var II = I(), chk = o.chk || { tubos: [], cotas: [] }, T = D.E.T;
    if (gr) { var pz0 = II.perspectivaDe(c, am, pv); c.yCorte = pz0 ? pz0.yT : null; }
    var d = dadosAmbiente(c, am, pv), tb = tabelasDe(c, d), pontos = pontosDoAmbiente(c, d, pv, am);
    var hT = K.hTitBloco, gap = K.gapBloco;
    /* cabeçalho do bloco: ambiente + sistemas */
    var sis = []; d.trs.forEach(function (t) { var s = t.sistema === "ventilacao" ? "esgoto" : t.sistema; if (sis.indexOf(s) < 0) sis.push(s); });
    sis.sort(function (a, b) { return ORDEM_SIS.indexOf(a) - ORDEM_SIS.indexOf(b); });
    /* ⚠ 17/12/2026: sem a FAIXA ESCURA (a prancha de referência não tem barra cheia): nome do ambiente em tinta preta sobre a linha fina da largura do bloco */
    D.texto(A.x + 1, A.y + hT / 2, (o.numero ? o.numero + "  " : "") + am.nome, T.titulo * 0.9, { meio: true, cor: "#000000" });
    D.linha(A.x, A.y + hT, A.x + A.w, A.y + hT, HP() && HP()._int ? "HID-TITULO-FINO" : "MET-TABELA");
    D.texto(A.x + A.w - 1, A.y + hT / 2, "HIDROSSANITÁRIO - " + sis.map(function (s) { return (ROT_SIS[s] || s).toUpperCase(); }).join(" - "), 2.4, { meio: true, al: "D", cor: "#7f7f7f" });
    var CB = colunasDoBloco(A, !!o.colTab, DT, o.paredes && o.paredes.fT), body = CB.corpo, cw = CB.cw, R1 = CB.R1, R2 = CB.R2, R3 = CB.R3;
    /* coluna 1: planta (60 %) + os pontos com as alturas */
    if (am.semRede) {
      /* R02: ambiente com ponto de utilização lançado mas SEM rede traçada: planta + lista dos pontos a ligar + a pendência por escrito (nada inventado) */
      var Rp = { x: R1.x, y: R1.y, w: R1.w + cw[1] * 0.35, h: R1.h * 0.9 };
      blocoV(D, "planta", function (r0) { return r0 && r0.den ? "1:" + r0.den : "sem"; }, Rp, function () { return plantaAmbiente(c, D, Rp, am, pv, d, [], chk); }, chaveAmb("planta", am, c, pv));
      var xT = R1.x + R1.w + cw[1] * 0.35 + gap, wT = body.x + body.w - xT, yT = R1.y;
      D.texto(xT, yT + 3, "PONTOS DE UTILIZAÇÃO A LIGAR", 3.2, { peso: 0.25, cor: "#c00000" }); yT += 8;
      arr(am.pendentes).forEach(function (q) {
        yT += nota(II, D, xT, yT, wT, q.nome + " - x " + br(q.x, 2) + " m, z " + br(q.z, 2) + " m, altura " + (q.alt >= 0 ? "+" : "") + br(q.alt, 2) + " m do piso acabado.", 2.5, K.cor.grafite) + 1;
        yT += nota(II, D, xT, yT, wT, q.motivo || "Ligação de água fria, esgoto (caixa de gordura) e ventilação ainda não traçada no modelo.", 2.3, "#c00000") + 3;
      });
      D.texto(xT, yT + 3, "NOTAS DE EXECUÇÃO", 2.8, { peso: 0.2, cor: K.cor.tinta }); yT += 8;
      (o.notas || []).forEach(function (t) { yT += nota(II, D, xT, yT, wT, t, K.notaH, K.cor.grafite) + 0.8; });
      c.avisos.push("Ambiente " + am.nome + ": ponto lançado sem rede traçada (pendência de projeto, ver página).");
      return { den: 0, codigos: 0, tubos: 0 };
    }
    /* o.paredes: a lista já decidida pela folha (paredesDaFolha), que também disse às plantas quais elevações não repetir */
    var phsV = o.semVista ? [] : (o.paredes ? o.paredes.phs : paredesDoAmbiente(c, am, pv)), grade = o.colTab && o.paredes && o.paredes.grade || null;
    var sob = o.colTab && phsV.length && o.paredes && o.paredes.sob || null, phSob = sob ? phsV[phsV.length - 1] : null, R2v = null; if (sob) phsV = phsV.slice(0, -1);
    var fPl = phsV.length ? fracaoPlanta(DT) : sob ? 1 : 0.62, fVi = phsV.length ? fracaoVista(DT) : 0;
    /* com a lista de pontos fora do bloco (tabelas na faixa), planta e elevação empilhadas usam a altura toda (sobravam 12 % em branco) */
    if (o.colTab && phsV.length) { var kT = (R1.h - 3) / R1.h / (fPl + fVi); fPl *= kT; fVi *= kT; }
    /* sem as tabelas no bloco a largura sobra: planta e elevação LADO A LADO, cada uma com a altura toda (uma em cima da outra as duas caíam para 1:75) */
    var aoLado = !!(o.colTab && phsV.length && R1.w >= K.ladoALado), fr = null;
    if (phsV.length && !grade) { try { fr = dividirColuna(c, D, R1, am, pv, d, phsV, fPl, fVi, aoLado ? gap : 0); } catch (eF) { fr = null; } if (fr) { fPl = fr.fPl; fVi = fr.fVi; aoLado = fr.lado; } }
    var wPl = aoLado ? R1.w * (fr ? fr.f : K.fracPlanta) : R1.w; if (aoLado) fPl = 1;
    var R1p = grade ? grade.planta : { x: R1.x, y: R1.y, w: wPl, h: R1.h * fPl };
    var pl = blocoV(D, "planta", function (r0) { return r0 && r0.den ? "1:" + r0.den : "sem"; }, R1p, function () { return plantaAmbiente(c, D, R1p, am, pv, d, pontos, chk); }, chaveAmb("planta", am, c, pv));
    var yP = R1.y + R1p.h + 3;
    if (phsV.length) {
      /* 13/11/2026: a cadeia de cotas da vista sai ABAIXO do desenho (yFundo + 5) e passava do retângulo reservado: o título
         "PONTOS E ALTURAS" caía em cima da cota (folha 07 do Rogério). O texto agora começa abaixo do que a vista de fato
         desenhou (os segmentos novos em D.sg), nunca acima do fim do retângulo. */
      var nSgV = D.sg ? D.sg.length : 0, fimV = yP + R1.h * fVi;
      o.denPlanta = pl && pl.den; o.grade = grade;
      vistaAmbiente(c, D, aoLado ? { x: R1.x + wPl + gap, y: R1.y, w: R1.w - wPl - gap, h: R1.h } : { x: R1.x, y: yP, w: R1.w, h: R1.h * fVi }, am, pv, chk, phsV, o);
      if (D.sg) for (var iv = nSgV; iv < D.sg.length; iv++) fimV = Math.max(fimV, D.sg[iv][1], D.sg[iv][3]);
      yP = fimV + 4;
    }
    else if (!sob) c.avisos.push("Ambiente " + am.nome + ": sem parede hidráulica com ponto para a vista cotada.");
    if (sob) { R2v = { x: R2.x, y: R2.y + sob.h + gap, w: R2.w, h: R2.h - sob.h - gap }; R2 = { x: R2.x, y: R2.y, w: R2.w, h: sob.h }; }
    /* a lista PONTOS E ALTURAS: embaixo da vista, em quantas colunas precisar. ⚠ (22/12/2026) na folha pequena a vista cotada ocupa a altura toda:
       o lavatório era cortado, ou saía o título sem nenhuma linha. O que não cabe ali vai inteiro para a coluna das tabelas, antes das notas. */
    var hP = 2.5, linP = pontos.map(function (p) { return (SIGLA[p.sistema === "ventilacao" ? "esgoto" : p.sistema] || "") + "  " + p.nome + "  " + (p.alt >= 0 ? "+" : "") + br(p.alt, 2); });
    var wP = linP.reduce(function (m, t) { return Math.max(m, t.length * hP * 0.62 + 4); }, 1);
    function cabeLista(R, y) { var n = Math.max(0, Math.floor((R.y + R.h - y - 5.2) / (hP * 1.55))), q = Math.max(1, Math.floor((R.w - 1) / wP)); return { n: n, total: n * q }; }
    function listaPontos(R, y) {
      var k = cabeLista(R, y); if (!k.n) return y;
      D.texto(R.x + 1, y + 2.4, "PONTOS E ALTURAS (m do piso acabado)", 2.4, { peso: 0.2, cor: K.cor.tinta }); y += 5.2;
      linP.slice(0, k.total).forEach(function (t, i) { D.texto(R.x + 1 + Math.floor(i / k.n) * wP, y + hP * 1.55 * (i % k.n) + hP, t, hP, {}); });
      return y + hP * 1.55 * Math.min(k.n, linP.length) + 3;
    }
    var listaAqui = !o.colTab && cabeLista(R1, yP).total >= linP.length;
    if (listaAqui) listaPontos(R1, yP);
    /* coluna 2: o isométrico 30° com o balão de código */
    blocoV(D, "iso", "sem", R2, function () { isoAmbiente(c, D, R2, am, pv, tb, chk, DT); }, chaveAmb("persp", am, c, pv));
    if (sob) vistaAmbiente(c, D, R2v, am, pv, chk, [phSob], { grade: { cel: [R2v], den: sob.den }, denPlanta: pl && pl.den, semCotaV: o.semCotaV });   /* a elevação embaixo do isométrico (paredesDaFolha elevacaoSobIso), depois dele: o número das vistas segue a leitura */
    /* coluna 3: tabelas e notas (ou a faixa acima do carimbo, em folhaAmbientes) */
    if (o.colTab) { R3 = { x: o.colTab.x, y: o.colTab.yLivre, w: o.colTab.w, h: o.colTab.y + o.colTab.h - o.colTab.yLivre }; }
    var yy = R3.y;
    yy += tabelaCaderno(c, D, R3.x, yy, R3.w, "TUBOS - " + (am.nomeBase || am.nome), ["Descrição", "Abrev.", "DN (mm)", "Compr. (m)"], d.trs.length ? tb.linhasTb : [], [0.52, 0.12, 0.16, 0.20], { al: ["E", "C", "C", "C"] }) + 3;
    yy += tabelaCaderno(c, D, R3.x, yy, R3.w, "CONEXÕES E PEÇAS - " + (am.nomeBase || am.nome), ["Qtd.", "Descrição", "Código"], tb.linhasCx, [0.12, 0.69, 0.19], { al: ["C", "E", "C"] }) + 3;
    /* notas do ambiente (só o que o modelo e o cálculo dizem) */
    if (!listaAqui) {
      var kL = cabeLista(R3, yy).total; if (kL < linP.length) c.avisos.push("Ambiente " + am.nome + ": " + (linP.length - kL) + " ponto(s) a mais que a lista cabe (ver planta).");
      yy = listaPontos(R3, yy);
    }
    var yN = yy, hN = K.notaH, resto = R3.y + R3.h - yN;
    if (o.colTab) o.colTab.yLivre = yy + 3;
    if (resto > 14 && !o.semNotas && !(o.colTab && !o.ultimo)) {   /* na faixa, as notas de execução saem uma vez, depois das tabelas de todos os blocos */
      D.texto(R3.x + 1, yN + 2.4, "NOTAS DE EXECUÇÃO", 2.4, { peso: 0.2, cor: K.cor.tinta }); yN += 4.4;
      var temAst = tb.ordem.some(function (ch) { return tb.grupos[ch].acima; }), notas = (o.notas || []).filter(function (t) { return temAst || !/^\*/.test(t); });   /* a nota do "*" só na folha que tem peça marcada com ele */
      notas.forEach(function (t) { if (yN + hN * 1.6 > R3.y + R3.h) return; yN += nota(II, D, R3.x + 1, yN, R3.w - 2, t, hN, K.cor.grafite) + 0.8; });
    }
    if (pl.rotularCg) pl.rotularCg();
    return { den: pl.den, codigos: tb.ordem.length, tubos: d.trs.length };
  }

  /* as notas de execução do ambiente: as NOTAS GERAIS do projeto que valem para qualquer ambiente + o que o ambiente tem */
  function notasDoAmbiente(c, am) {
    var II = I(), out = [];
    arr(am && am.pendentes).forEach(function (q) { if (!am.semRede) out.push("PENDENTE: " + q.nome + " (x " + br(q.x, 2) + " m, z " + br(q.z, 2) + " m, +" + br(q.alt, 2) + " m) - " + (q.motivo || "ligação não traçada no modelo") + "."); });
    out.push("Cotas dos pontos em metros, do piso acabado do pavimento; comprimentos em metros (medidos na rede do modelo).");
    out.push("Os códigos Fn, En (balões do isométrico) são os da tabela de conexões; a lista de material do ambiente é a soma dos tubos e peças desenhados.");
    out.push("Esgoto e ventilação conforme a planta de esgoto; conferir caimento e DN nas pranchas HID antes de executar.");
    out.push("* Peça modelada acima do recorte do isométrico (prumo de ventilação interrompido): consta na tabela, não no desenho.");
    return out;
  }

  /* a altura que as tabelas de um bloco (tubos, conexões, pontos) e as notas ocupam numa largura: o MESMO desenho, num rascunho que se joga fora */
  function alturaTabelas(c, am, pv, grupoId, w) {
    var gr = grupoId ? grupoPorId(grupoId) : null, cg = gr ? contextoGrupo(c, gr.id) : c, D = I().marcarCamadas(new c.AP.Desenho(c.D.E, []));
    if (gr) { var pz0 = I().perspectivaDe(cg, am, pv); cg.yCorte = pz0 ? pz0.yT : null; }
    var d = dadosAmbiente(cg, am, pv), tb = tabelasDe(cg, d), nP = pontosDoAmbiente(cg, d, pv, am).length;
    return tabelaCaderno(cg, D, 0, 0, w, "TUBOS", ["Descrição", "Abrev.", "DN (mm)", "Compr. (m)"], d.trs.length ? tb.linhasTb : [], [0.52, 0.12, 0.16, 0.20], { al: ["E", "C", "C", "C"] }) +
      tabelaCaderno(cg, D, 0, 0, w, "CONEXÕES E PEÇAS", ["Qtd.", "Descrição", "Código"], tb.linhasCx, [0.12, 0.69, 0.19], { al: ["C", "E", "C"] }) + 6 + (nP ? 5.2 + 2.1 * 1.55 * nP + 6 : 3);   // hid:ok as mesmas alturas de letra e de linha da lista de pontos (mm de papel)
  }
  function alturaNotas(II, notas, w) { var D = { texto: function () {}, add: function () {}, linha: function () {} }, h = 8; notas.forEach(function (t) { h += nota(II, D, 0, 0, w - 2, t, K.notaH, "#000") + 0.8; }); return h; }   // hid:ok título das notas (mm de papel)
  /* a parte da coluna que fica com a planta e a que fica com a elevação quando uma vai embaixo da outra */
  function fracaoPlanta(DT) { return DT ? DT.fPlanta : 0.36; }
  function fracaoVista(DT) { return DT ? DT.fVista : 0.42; }
  /* ------------------------------------------------------------ FOLHA DE PRANCHAS com 2 blocos de ambiente (A1) */
  /* alts: a altura de cada bloco, decidida em paredesDaFolha; sem ela, partes iguais */
  function retanguloDoBloco(a, n, i, alts) {
    var gap = K.gapFolha, h = (a.h - gap * (n - 1)) / n, y = a.y, q; if (!alts || alts.length !== n) return { x: a.x, y: a.y + i * (h + gap), w: a.w, h: h };
    for (q = 0; q < i; q++) y += alts[q] + gap;
    return { x: a.x, y: y, w: a.w, h: alts[i] };
  }
  /* ⚠ AS TABELAS NA FAIXA ACIMA DO CARIMBO: só se TODAS couberem nela (e a lista de pontos). Mede num desenho de rascunho, uma vez por folha.
     Quando só as NOTAS DE EXECUÇÃO não cabem (25/12/2026, casa de referência: faltavam 10 mm e o banheiro inteiro caía da 1:50 para a 1:100, com a legenda completa repetida do lado), elas saem uma
     vez nas notas gerais (semNotas) e a folha mantém a faixa. */
  function tabelasNaFaixa(c, def) {
    var rc = def.rectColuna, r = def._faixa, ambs = arr(def.ambientes), tab = 0, nts = 0; if (r && r.rc === rc) return r;
    r = def._faixa = { rc: rc || null, cabe: false, semNotas: false };
    if (!rc || ambs.some(function (q) { return q.semRede || arr(q.pendentes).length; })) return r;
    try { ambs.forEach(function (am, i) { tab += alturaTabelas(c, am, def.pv, def.grupos ? def.grupos[i] : null, rc.w); }); nts = alturaNotas(I(), notasDoAmbiente(c, ambs[0]), rc.w); } catch (eM) { tab = Infinity; }
    r.cabe = tab <= rc.h; r.semNotas = r.cabe && tab + nts > rc.h;
    return r;
  }
  /* ⚠ AS ELEVAÇÕES DO CÔMODO FICAM NA FOLHA DELE (25/12/2026, casa de referência). Roteiro do defeito: a folha do banho trazia só a parede principal; a do chuveiro e a da bacia saíam em "CORTES DAS
     PAREDES HIDRÁULICAS", três folhas antes, uma delas com dois desenhos e o resto em branco. Quem executa o banheiro precisava das duas folhas na mão. A que não couber aqui continua junto das
     plantas, nunca some: js/hidpranchas.js elevacoesDoCaderno lê esta mesma lista. → por bloco da folha: { phs: [elevação], grade: gradeElevacoes() | null }
     ⚠ A ALTURA DA FOLHA SE REPARTE PELA NECESSIDADE (def.alturas). Era metade para cada bloco: a água do banheiro tem três elevações e o esgoto uma, com um tubo só, que subia para a 1:25 para encher a
     metade dele enquanto a terceira elevação da água ia parar numa folha de cortes. Fica a divisão em que menos elevações ficam de fora; depois, as maiores escalas (até a alvo); depois, a proporção do
     que cada bloco tem para desenhar. */
  function paredesDaFolha(c, def) {
    var ambs = arr(def.ambientes), n = ambs.length, a = c.geo.area, fx = tabelasNaFaixa(c, def), total = a.h - K.gapFolha * (n - 1), melhor = null;
    var bl = ambs.map(function (am, i) {
      var g = def.grupos ? def.grupos[i] : null, cg = g ? contextoGrupo(c, g) : c; if (am.semRede) return null;
      return { am: am, cg: cg, DT: g ? K.detalhe : null, d: dadosAmbiente(cg, am, def.pv), phs: paredesDoAmbiente(cg, am, def.pv, true) };
    });
    function notaDe(fo, dn, elvO) { return [fo, Math.max.apply(null, dn.concat(K.denAlvo)), dn.reduce(function (s0, e) { return s0 + Math.max(e, K.denAlvo); }, 0), Math.max(dn[0], K.denPlantaBoa), elvO, dn[0]]; }
    function monta(alts) {
      var fora = 0, pior = 0, soma = 0, plan = 0, elv = 0, out = bl.map(function (b, i) {
        if (!b) return { phs: [], grade: null };
        /* a largura da coluna de planta + elevação: a de sempre, e maior só quando alguma escala melhora (ou uma elevação a mais entra) */
        var ret = retanguloDoBloco(a, n, i, alts), fP = fracaoPlanta(b.DT), fV = fracaoVista(b.DT), esc1 = null;
        if (fx.cabe) { var hC = colunasDoBloco(ret, true, b.DT).R1.h, kT = (hC - 3) / hC / (fP + fV); fP *= kT; fV *= kT; }   /* a mesma conta do blocoAmbiente */
        (fx.cabe && b.phs.length ? K.semTabelaOpcoes : [K.semTabela]).forEach(function (fT) {
          var R1 = colunasDoBloco(ret, fx.cabe, b.DT, fT).R1, gr = null, dn, fo, nt;
          if (fx.cabe && b.phs.length > 1) gr = gradeElevacoes(b.cg, c.D, R1, b.am, def.pv, b.d, b.phs, fP, fV);
          dn = gr ? gr.dens : b.phs.length ? dividirColuna(b.cg, c.D, R1, b.am, def.pv, b.d, b.phs.slice(0, 1), fP, fV, R1.w >= K.ladoALado ? K.gapBloco : 0).den : [0];
          fo = b.phs.length - (gr ? gr.cel.length : Math.min(1, b.phs.length));
          /* primeiro a escala alvo (1:50) para todo mundo; empatou, a PLANTA maior; depois as elevações. ⚠ 26/12/2026 (o Rogério: meia folha em branco no lavabo e na lavanderia com a
             planta minúscula). O empate final fica com a coluna mais estreita. */
          var elvO = dn.slice(1).reduce(function (s0, e) { return s0 + (fT <= K.fTElev ? e : Math.max(e, K.denAlvo)); }, 0);
          nt = notaDe(fo, dn, elvO);
          if (!esc1 || menorQue(nt, esc1.nt)) esc1 = { nt: nt, gr: gr, dn: dn, fo: fo, fT: fT, elvO: elvO };
          if (n === 1 && fx.cabe && b.phs.length) elevacaoSobIso(b, c.D, colunasDoBloco(ret, true, b.DT, fT), def.pv, fP, fV).forEach(function (s1) {
            var eS = Math.max(s1.dens[1], K.denPlantaBoa), n1 = notaDe(s1.fo, s1.dens, eS);   /* a 1:20 na elevação não vale alargar a coluna e encolher o isométrico */
            if (menorQue(n1, esc1.nt)) esc1 = { nt: n1, gr: s1.gr, dn: s1.dens, fo: s1.fo, fT: fT, elvO: eS, sob: s1 };
          });
        });
        fora += esc1.fo;
        esc1.dn.forEach(function (e) { pior = Math.max(pior, e, K.denAlvo); soma += Math.max(e, K.denAlvo); });
        /* a planta grande vai primeiro para o bloco com mais desenho (26/12/2026: a do esgoto da lavanderia, cheia, saía na 1:50 e a da água, quase vazia, na 1:25) */
        plan += Math.max(esc1.dn[0], K.denPlantaBoa) * b.d.trs.reduce(function (s0, t) { return s0 + comprimento3d(t); }, 0); elv += esc1.elvO;
        if (esc1.sob) return { phs: esc1.sob.phs.concat([esc1.sob.ph]), grade: esc1.gr, fT: esc1.fT, sob: { h: esc1.sob.h, den: esc1.sob.den } };   /* a última da lista é a que vai embaixo do isométrico (blocoAmbiente) */
        return { phs: b.phs.slice(0, esc1.gr ? esc1.gr.cel.length : 1), grade: esc1.gr, fT: esc1.fT };
      });
      return { out: out, nota: [fora, pior, soma, plan, elv] };
    }
    def.escalaPior = null;   /* o maior denominador entre planta e elevações da folha (nunca menor que a escala alvo): js/hidpranchas.js defsDoCaderno decide com ele se dois sistemas dividem a folha */
    if (n !== 2 || !fx.cabe || !bl[0] || !bl[1]) { var m1 = monta(null); def.escalaPior = m1.nota[1]; return m1.out; }   // hid:ok posição da pior escala na nota de monta()
    var q0 = bl[0].d.trs.length + bl[0].d.ligs.length, q1 = bl[1].d.trs.length + bl[1].d.ligs.length, alvoF = Math.max(FRAC_BLOCO[0], Math.min(FRAC_BLOCO[FRAC_BLOCO.length - 1], q0 / Math.max(q0 + q1, 1)));
    FRAC_BLOCO.forEach(function (f) {
      var alts = [total * f, total * (1 - f)], m = monta(alts), i; m.nota.push(Math.abs(f - alvoF)); m.alts = alts;
      if (melhor) for (i = 0; i < m.nota.length && Math.abs(m.nota[i] - melhor.nota[i]) < 1e-9; i++);   // hid:ok tolerância numérica
      if (!melhor || (i < m.nota.length && m.nota[i] < melhor.nota[i])) melhor = m;
    });
    def.alturas = melhor.alts; def.escalaPior = melhor.nota[1];   // hid:ok posição da pior escala na nota de monta()
    return melhor.out;
  }
  function folhaAmbientes(c, def) {
    var D = c.D, a = c.geo.area, ambs = def.ambientes, pv = def.pv;
    var esc = [], colTab = null, fx = tabelasNaFaixa(c, def), rc = fx.rc;
    if (fx.cabe) { colTab = { x: rc.x, y: rc.y, w: rc.w, h: rc.h, yLivre: rc.y }; def.usaColuna = true; }
    ambs.forEach(function (am, i) {
      var A = retanguloDoBloco(a, ambs.length, i, def.alturas);
      var r = blocoAmbiente(c, D, A, am, pv, { numero: def.numeros ? def.numeros[i] : "", chk: c.chk, notas: notasDoAmbiente(c, am), grupo: def.grupos ? def.grupos[i] : null, colTab: colTab, ultimo: i === ambs.length - 1, semNotas: fx.semNotas, paredes: def.paredes ? def.paredes[i] : null });
      esc.push("1:" + r.den);
    });
    return { escala: "SEM ESCALA / " + esc.join(" ") };
  }

  /* ------------------------------------------------------------ O CADERNO */
  function rodapePag(D, W, H, ctx, tit, pag, tot, qr) {
    D.add('<rect x="0" y="' + n(H - K.rodape) + '" width="' + n(W) + '" height="' + n(K.rodape) + '" fill="' + K.cor.tinta + '" stroke="none"/>');
    D.texto(K.margem, H - K.rodape / 2, "RA ENGENHARIA ESPECIAL LTDA · " + ctx.obra + " · Hidrossanitário " + ctx.rev, 2.6, { meio: true, cor: "#ffffff" });
    D.texto(W / 2, H - K.rodape / 2, tit, 2.8, { meio: true, al: "C", cor: K.cor.areia, peso: 0.18 });
    if (qr && qr.url) {
      /* o QR do ambiente sai do rodapé para cima (cabe na folga entre o desenho e a barra); o rótulo e a página ficam à esquerda dele */
      var II = I(), xq = W - K.margem - K.qr, yq = H - K.qr - K.qrFolga / 3, xt = xq - K.qrFolga;
      if (II.desenharQr(D, qr.url, xq, yq, K.qr)) {
        D.texto(xt, H - K.rodape * (1 - K.qrRotY), II.rotuloQrAmb(qr.nomes, K.qrTexto, xt - W / 2 - K.margem * 4), K.qrTexto, { meio: true, al: "D", cor: K.cor.areia });
        D.texto(xt, H - K.rodape * (1 - K.qrPagY), "Página " + pag + " de " + tot, 2.8, { meio: true, al: "D", cor: "#ffffff", peso: 0.18 });
        return;
      }
    }
    D.texto(W - K.margem, H - K.rodape / 2, "Página " + pag + " de " + tot, 2.8, { meio: true, al: "D", cor: "#ffffff", peso: 0.18 });
  }
  function svgPagina(W, H, D, tit, qr) {
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + esc(I().FONTE) + '"' + (qr && qr.url ? ' data-qr="' + esc(qr.url) + '" data-qr-ambiente="' + esc(qr.ids.join(I().K2.qrSep)) + '"' : "") + '><title>' + esc(tit) + '</title>' +
      '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="' + K.cor.offwhite + '"/>' + '<g data-corpo="1">' + D.svg() + "</g></svg>";
  }

  function paginaCapa(c, ctx, E, AP) {
    var W = K.A3[0], H = K.A3[1], D = I().marcarCamadas(new AP.Desenho(E, [])), T = D.E.T;
    D.add('<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="' + K.cor.tinta + '" stroke="none"/>');
    D.add('<rect x="0" y="' + n(H * 0.70) + '" width="' + n(W) + '" height="' + n(H * 0.30) + '" fill="' + K.cor.offwhite + '" stroke="none"/>');
    D.add('<polygon points="0,' + n(H * 0.70) + " " + n(W * 0.34) + "," + n(H * 0.70) + " 0," + n(H * 0.70 + 22) + '" fill="' + K.cor.terracota + '" stroke="none"/>');
    D.texto(K.margem + 6, 40, "RA ENGENHARIA ESPECIAL", 5.5, { cor: K.cor.areia, peso: 0.2 });
    D.texto(K.margem + 6, 110, "CADERNO HIDROSSANITÁRIO", 21, { cor: "#ffffff", peso: 0.5 });
    /* R05: o subtítulo diz só os sistemas que a REDE do modelo tem (pluvial fora da emissão = não aparece) */
    var temS = {}; arr(c.rede && c.rede.trechos).forEach(function (t0) { temS[t0.sistema] = true; });
    var nomesS = [["agua_fria", "água"], ["esgoto", "esgoto"], ["ventilacao", "ventilação"], ["pluvial", "águas pluviais"], ["gas", "gás"]].filter(function (q) { return temS[q[0]] || (q[0] === "agua_fria" && temS.agua_quente); }).map(function (q) { return q[1]; });
    var subS = nomesS.length > 1 ? nomesS.slice(0, -1).join(", ") + " e " + nomesS[nomesS.length - 1] : (nomesS[0] || "água e esgoto");
    D.texto(K.margem + 6, 128, "Instalações de " + subS + " - por ambiente", 6.2, { cor: K.cor.areia, peso: 0.2 });
    D.texto(K.margem + 6, H * 0.70 + 36, ctx.obra.toUpperCase(), 9.5, { cor: K.cor.tinta, peso: 0.35 });
    D.texto(K.margem + 6, H * 0.70 + 48, ctx.local, 4.6, { cor: K.cor.grafite });
    D.texto(K.margem + 6, H * 0.70 + 58, "Proprietário: " + ctx.proprietario, 4.2, { cor: K.cor.grafite });
    D.texto(W - K.margem - 6, H * 0.70 + 36, "Revisão " + ctx.rev, 6, { al: "D", cor: K.cor.terracotaEsc, peso: 0.3 });
    D.texto(W - K.margem - 6, H * 0.70 + 48, ctx.data, 4.6, { al: "D", cor: K.cor.grafite });
    D.texto(W - K.margem - 6, H * 0.70 + 58, ctx.responsavel + (ctx.registro ? " - " + ctx.registro : ""), 3.6, { al: "D", cor: K.cor.grafite });
    if (ctx.status) AP.quebrar(ctx.status, 4.2, W - 2 * K.margem - 12).forEach(function (ln, i) { D.texto(K.margem + 6, H * 0.70 + 76 + i * 6, ln, 4.2, { cor: K.cor.terracotaEsc, peso: 0.3 }); });   /* R04: status da emissão na capa */
    return { D: D, tit: "Capa", W: W, H: H, capa: true };
  }

  function paginaAbertura(c, ctx, E, AP, amb, II, pgAmb) {
    var W = K.A3[0], H = K.A3[1], D = II.marcarCamadas(new AP.Desenho(E, [])), x0 = K.margem, y0 = K.margem, hT = 3.1, hS = 3.4;
    D.texto(x0, y0 + 9, "LEGENDA, SISTEMAS E RESERVATÓRIOS", 8, { cor: K.cor.tinta, peso: 0.32 });
    D.add('<rect x="' + n(x0) + '" y="' + n(y0 + 13) + '" width="70" height="1.2" fill="' + K.cor.terracota + '" stroke="none"/>');
    /* 1) legenda (as mesmas linhas da legenda das pranchas) */
    var itens = II.legendaItens(c.r), y = y0 + 28;
    D.texto(x0, y, "LEGENDA DE SÍMBOLOS", 4, { peso: 0.25, cor: K.cor.tinta }); y += 8;
    itens.forEach(function (it) {
      II.simboloLeg(D, it[0], x0 + 7, y - 0.9);
      var L = quebra(II, it[1], hT, 112);
      L.forEach(function (l, i) { D.texto(x0 + 16, y + i * 4.2, l, hT, {}); });
      y += Math.max(6.4, L.length * 4.2 + 2);
    });
    /* 2) sistemas: números da rede do modelo */
    var xs = x0 + 150, ys = y0 + 28;
    D.texto(xs, ys, "SISTEMAS (rede do modelo)", 4, { peso: 0.25, cor: K.cor.tinta }); ys += 8;
    var por = {};
    arr(c.rede.trechos).forEach(function (t) { var s0 = t.sistema; (por[s0] = por[s0] || { L: 0, n: 0, dn: {} }); por[s0].L += comprimento3d(t); por[s0].n++; por[s0].dn[t.dn] = 1; });
    ORDEM_SIS.concat(Object.keys(por).filter(function (s0) { return ORDEM_SIS.indexOf(s0) < 0; })).forEach(function (s0) {
      if (!por[s0]) return;
      D.linha(xs, ys - 1.2, xs + 10, ys - 1.2, "HID-" + (II.CAMADA_SIS[s0] || "AF") + "-TUBO");
      var dns = Object.keys(por[s0].dn).map(Number).sort(function (a, b) { return a - b; }).join(", ");
      var calc = c.r && c.r.sistemas && c.r.sistemas[s0] && arr(c.r.sistemas[s0].trechos).length;   /* R04: o número do memorial (trechos calculados) + os trechos fora do cálculo (extravasor, limpeza, alimentação e ventilação das caixas d'água) */
      var txtN = calc && calc !== por[s0].n ? (calc + " trecho(s) no cálculo + " + (por[s0].n - calc) + " fora do cálculo (" + (s0 === "agua_fria" ? "extravasor, limpeza, respiro e alimentação das caixas d'água: sem vazão de distribuição" : "sem vazão de projeto") + ")") : por[s0].n + " trecho(s)";
      D.texto(xs + 14, ys, (ROT_SIS[s0] || s0) + ": " + br(por[s0].L, 1) + " m, " + txtN + ", DN " + dns, hS, {}); ys += 6.2;
    });
    /* 3) reservação: o que o cálculo recebeu do modelo (caixas d'água) */
    ys += 6;
    D.texto(xs, ys, "RESERVAÇÃO E ABASTECIMENTO", 4, { peso: 0.25, cor: K.cor.tinta }); ys += 8;
    var rv = arr(c.r && c.r.reservatorios && c.r.reservatorios.modelo);
    if (!rv.length) D.texto(xs, ys, "Sem caixa d'água no modelo.", hS, {});
    rv.forEach(function (q, i) {
      var t = "Caixa " + (i + 1) + " (" + q.id + "): " + (q.volume_L ? q.volume_L + " L" : "volume a informar") + (q.diametro_m ? ", Ø " + br(q.diametro_m, 2) + " m" : "") + (q.ySaida_m != null ? ", saída a " + br(q.ySaida_m, 2) + " m do fundo" : "") + (q.dnEntrada ? ", entrada DN " + q.dnEntrada : "");
      quebra(II, t, hS, 118).forEach(function (l, k) { D.texto(xs, ys + k * 4.4, l, hS, {}); ys += k ? 4.4 : 0; }); ys += 6.2;
    });
    var pop = c.r && c.r.programa && c.r.programa.populacao;
    if (pop && pop.valor) { D.texto(xs, ys, "População de projeto: " + pop.valor + " pessoas (" + txt(arr(pop.passos)[0]).replace(/→.*$/, "").slice(0, 60) + ")", hS, {}); ys += 6.2; }
    /* 4) índice por ambiente */
    var yi = Math.max(y, ys) + 12;
    D.texto(x0, yi, "ÍNDICE POR AMBIENTE", 4.6, { peso: 0.25, cor: K.cor.tinta }); yi += 9;
    amb.forEach(function (a, i) {
      var xx = x0 + (i % 3) * 130, yy = yi + Math.floor(i / 3) * 8;
      D.texto(xx, yy, dois(pgAmb && pgAmb[i] ? pgAmb[i] : i + 3), 4, { cor: K.cor.terracotaEsc, peso: 0.3 });
      D.texto(xx + 11, yy, a.nome, 4, { cor: K.cor.grafite });
    });
    D.texto(x0, H - K.rodape - 12, "Cada página de ambiente traz: planta do ambiente (fundo de arquitetura em meio-tom), alturas dos pontos, isométrico 30° com balões de código, tabelas de tubos e conexões e notas de execução.", 3, { cor: K.cor.cinza });
    return { D: D, tit: "Legenda, sistemas e reservatórios", W: W, H: H };
  }

  function paginaAmbiente(c, ctx, E, AP, am, pv, II, seq, grupo) {
    function ruim(r) { return r.rotuloCota + r.sobreposicoes + r.rotuloTubo; }
    var r1 = paginaAmbiente1(c, ctx, E, AP, am, pv, II, seq, 0, grupo);
    /* R03: se a cota da vista cai sobre um rótulo, refaz a página sem a cadeia vertical e, se preciso, só com a cota horizontal (a conferência de sobreposição manda: zero) */
    if (ruim(r1) > 0) {
      var r2 = paginaAmbiente1(c, ctx, E, AP, am, pv, II, seq, 1, grupo), melhor = ruim(r2) < ruim(r1) ? r2 : r1;
      if (ruim(melhor) > 0) { var r3 = paginaAmbiente1(c, ctx, E, AP, am, pv, II, seq, 2, grupo); if (ruim(r3) < ruim(melhor)) melhor = r3; }
      if (melhor !== r1) c.avisos.push("Ambiente " + am.nome + ": a vista cotada foi simplificada para não colidir com rótulo (nível " + (melhor === r2 ? "1: sem cota vertical" : "2: sem vista") + ").");
      return melhor;
    }
    return r1;
  }
  function paginaAmbiente1(c, ctx, E, AP, am, pv, II, seq, nivel, grupo) {
    var W = K.A3[0], H = K.A3[1], D = II.marcarCamadas(new AP.Desenho(E, [])), chk = { tubos: [], cotas: [] };
    var A = { x: K.margem, y: K.margem, w: W - 2 * K.margem, h: H - 2 * K.margem - K.rodape - 2 };
    var cj = {}; for (var k in c) if (Object.prototype.hasOwnProperty.call(c, k)) cj[k] = c[k];
    cj.prims = c.prims;
    var r = blocoAmbiente(cj, D, A, am, pv, { numero: dois(seq), chk: chk, notas: notasDoAmbiente(c, am), semCotaV: nivel >= 1, semVista: nivel >= 2, grupo: grupo || null });
    var cx = D.caixas || [], pares = AP.sobreposicoes(cx), cf = II.conferirFolha(cx, chk);
    return { D: D, tit: am.nome + (grupo ? " - " + (grupoPorId(grupo) || {}).nome : ""), W: W, H: H, sobreposicoes: pares.length, pares: pares.slice(0, 5), rotuloTubo: cf.rotuloTubo.length, exTubo: cf.rotuloTubo.slice(0, 4), rotuloCota: cf.rotuloCota.length, info: r, ambiente: am.nome, qr: qrDoAmbiente(c, am) };
  }

  /* ------------------------------------------------------------ PRÉVIA (HIDRO-3D): UMA folha A3 no padrão da Tânia — planta 1:25 + vista cotada à esquerda,
   * isométrico (render do modelo 3D, balões agrupados) à direita, tabelas de tubos e conexões embaixo e o carimbo RA. */
  /* o QR deste ambiente: portal + ?amb=<id> (sem portal informado não há QR — o aviso sai uma vez no gerar) */
  function qrDoAmbiente(c, am) {
    var II = I(), url = II ? II.linkAmbientes(II.portalDe(c && c.cfg), [am.id || am.nome]) : "";
    return url ? { url: url, nomes: [am.nomeBase || am.nome], ids: [am.id || am.nome] } : null;
  }
  function carimboRA(D, x, y, w, h, ctx, titulo, escala, folha, qr) {
    var T = D.E.T, c1 = w * 0.30, c3 = w * 0.30, c2 = w - c1 - c3;
    D.add('<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" fill="#ffffff" stroke="' + K.cor.tinta + '" stroke-width="0.35"/>');
    D.add('<line x1="' + n(x + c1) + '" y1="' + n(y) + '" x2="' + n(x + c1) + '" y2="' + n(y + h) + '" stroke="' + K.cor.tinta + '" stroke-width="0.25"/>');
    D.add('<line x1="' + n(x + c1 + c2) + '" y1="' + n(y) + '" x2="' + n(x + c1 + c2) + '" y2="' + n(y + h) + '" stroke="' + K.cor.tinta + '" stroke-width="0.25"/>');
    D.add('<rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(c1) + '" height="' + n(h) + '" fill="' + K.cor.tinta + '" stroke="none"/>');
    D.texto(x + 5, y + 9, "RA ENGENHARIA ESPECIAL LTDA", 4.2, { cor: "#ffffff", peso: 0.3 });
    D.texto(x + 5, y + h - 9, ctx.responsavel + (ctx.registro ? " - " + ctx.registro : ""), 2.2, { cor: "#ffffff" });
    D.texto(x + 5, y + h - 4.5, "Hidrossanitário - " + ctx.rev + " - " + ctx.data, 2.2, { cor: K.cor.areia });
    D.texto(x + c1 + c2 / 2, y + h * 0.42, titulo, 8.6, { al: "C", cor: K.cor.tinta, peso: 0.35 });
    D.texto(x + c1 + c2 / 2, y + h * 0.78, "ESCALA " + escala, 3.2, { al: "C", cor: K.cor.grafite });
    D.texto(x + c1 + c2 + 4, y + 7, "Cliente: " + (ctx.proprietario || "-"), 2.6, { cor: K.cor.grafite });
    D.texto(x + c1 + c2 + 4, y + 13, "Obra: " + ctx.obra, 2.6, { cor: K.cor.grafite });
    D.texto(x + c1 + c2 + 4, y + 19, ctx.local || "", 2.2, { cor: K.cor.cinza });
    D.texto(x + w - 6, y + h - 5, "Folha " + folha, 5.2, { al: "D", cor: K.cor.tinta, peso: 0.3 });
    /* o QR do ambiente fica no fim do painel escuro (à esquerda do título), com o rótulo ao lado */
    if (qr && qr.url) {
      var II = I(), xq = x + c1 - K.qr - K.qrFolga, yq = y + (h - K.qr) / 2;
      if (II.desenharQr(D, qr.url, xq, yq, K.qr)) D.texto(xq - K.qrFolga, y + h / 2, II.rotuloQrAmb(qr.nomes, K.qrTexto, c1 - K.qr - 3 * K.qrFolga - 5 * K.qrTexto), K.qrTexto, { meio: true, al: "D", cor: "#ffffff" });
    }
  }
  function paginaPrevia(c, ctx, E, AP, am0, pv, II, grupoId, folhaTxt) {
    var W = K.A3[0], H = K.A3[1], D = II.marcarCamadas(new AP.Desenho(E, [])), chk = { tubos: [], cotas: [] }, gr = grupoPorId(grupoId), DT = K.detalhe;
    var cg = contextoGrupo(c, grupoId), am = {}; for (var kk in am0) if (Object.prototype.hasOwnProperty.call(am0, kk)) am[kk] = am0[kk];
    am.nomeBase = am0.nome; am.nome = am0.nome + " - " + gr.nome;
    var pz0 = II.perspectivaDe(cg, am, pv); cg.yCorte = pz0 ? pz0.yT : null;
    var d = dadosAmbiente(cg, am, pv), tb = tabelasDe(cg, d), pontos = pontosDoAmbiente(cg, d, pv, am);
    var m = 8, yTab = 190, hCar = 26, yCar = H - m - hCar;
    D.add('<rect x="' + n(m) + '" y="' + n(m) + '" width="' + n(W - 2 * m) + '" height="' + n(H - 2 * m) + '" fill="#ffffff" stroke="' + K.cor.tinta + '" stroke-width="0.5"/>');
    /* esquerda: planta de detalhe 1:25 + vista cotada */
    var phs = paredesDoAmbiente(cg, am, pv).filter(function (ph) { return ph.nPontos >= K.pontosVistaMin; });
    var R1p = { x: m + 3, y: m + 3, w: 150, h: phs.length ? 92 : yTab - m - 6 };
    var viP = c.vistasPlanta && c.rasters ? c.vistasPlanta[(am0.id || am0.nome) + "|" + grupoId] : null, raP = viP && c.rasters ? c.rasters[(am0.id || am0.nome) + "|" + grupoId + "|planta"] : null;
    var pl = viP && raP ? plantaVista(cg, D, R1p, am, pv, d, tb, chk, viP, raP) : plantaAmbiente(cg, D, R1p, am, pv, d, pontos, chk);
    if (pl.vistaRes) chk.vistaPlanta = pl.vistaRes;
    if (phs.length) vistaAmbiente(cg, D, { x: m + 3, y: m + 98, w: 150, h: yTab - m - 100 }, am, pv, chk, phs, {});
    /* direita: o isométrico */
    var R2 = { x: m + 158, y: m + 3, w: W - 2 * m - 161, h: yTab - m - 4 };
    isoAmbiente(cg, D, R2, am, pv, tb, chk, DT);
    /* embaixo: tabelas (tubos à esquerda, conexões à direita) */
    var yy = yTab + 1;
    D.add('<line x1="' + n(m) + '" y1="' + n(yTab - 1) + '" x2="' + n(W - m) + '" y2="' + n(yTab - 1) + '" stroke="' + K.cor.tinta + '" stroke-width="0.3"/>');
    var hTub = tabelaCaderno(cg, D, m + 3, yy, 150, "TUBOS RÍGIDOS - " + am.nomeBase + " (" + gr.nome + ")", ["Descrição", "Abrev.", "DN (mm)", "Compr. (m)"], tb.linhasTb, [0.52, 0.12, 0.16, 0.20], { al: ["E", "C", "C", "C"], fs: 1.9, hl: 3.6 });
    var nc = tb.linhasCx.length, colA = tb.linhasCx.slice(0, Math.ceil(nc / 2)), colB = tb.linhasCx.slice(Math.ceil(nc / 2));
    var wC = (W - 2 * m - 161 - 4) / 2;
    tabelaCaderno(cg, D, R2.x, yy, wC, "CONEXÕES - " + am.nomeBase, ["Qtd.", "Descrição", "Cód."], colA, [0.10, 0.74, 0.16], { al: ["C", "E", "C"], fs: 1.8, hl: 3.6 });
    if (colB.length) tabelaCaderno(cg, D, R2.x + wC + 4, yy, wC, "CONEXÕES - " + am.nomeBase + " (cont.)", ["Qtd.", "Descrição", "Cód."], colB, [0.10, 0.74, 0.16], { al: ["C", "E", "C"], fs: 1.8, hl: 3.6 });
    var yN = yy + hTub + 4;
    D.texto(m + 3, yN + 2.4, "NOTAS", 2.4, { peso: 0.2, cor: K.cor.tinta }); yN += 4.6;
    notasDoAmbiente(c, am0).slice(0, 5).forEach(function (t) { if (yN + 6 < yCar - 2) yN += nota(II, D, m + 3, yN, 148, t, K.notaH, K.cor.grafite) + 0.6; });
    carimboRA(D, m, yCar, W - 2 * m, hCar, ctx, (gr.id === "esgoto" ? "ESGOTO" : gr.nome) + " - " + am.nomeBase, "1:" + (pl.den || 25), folhaTxt || "01 / 01", qrDoAmbiente(c, am0));
    var cx = D.caixas || [], pares = AP.sobreposicoes(cx), cf = II.conferirFolha(cx, chk);
    return { D: D, qr: qrDoAmbiente(c, am0), tit: am.nome, W: W, H: H, sobreposicoes: pares.length, pares: pares.slice(0, 5), rotuloTubo: cf.rotuloTubo.length, exTubo: cf.rotuloTubo.slice(0, 4), rotuloCota: cf.rotuloCota.length, ambiente: am.nome, den: pl.den, tb: tb, nBaloes: chk.nBaloes, nBaloesPecas: chk.nBaloesPecas };
  }
  function previa(resultado, modelo, opcoes) {
    var II = I(); opcoes = opcoes || {};
    if (!II) return { ok: false, paginas: [], avisos: ["HidPranchas não carregou."] };
    var c = II.ctxBase(resultado, modelo, opcoes, "A3"), AP = c.AP, E = c.E, avisos = c.avisos, pv = c.pavs[0];
    c.rasters = opcoes.rasters || null; c.agruparBaloes = true; c.vistasIso = opcoes.vistas || null; c.vistasPlanta = opcoes.vistasPlanta || null;
    var ctx = { obra: txt(opcoes.obra) || "Obra", local: txt(opcoes.local), proprietario: txt(opcoes.proprietario), rev: txt(opcoes.revisao) || "R03", data: txt(opcoes.data) || hoje(), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro) };
    var ambs = ambientesDoModelo(c, pv), alvo = txt(opcoes.ambiente).toUpperCase(), am = null;
    ambs.forEach(function (a) { if (!am && txt(a.nome).toUpperCase() === alvo) am = a; });
    if (!am) return { ok: false, paginas: [], avisos: ["Ambiente não achado: " + alvo + " (" + ambs.map(function (a) { return a.nome; }).join(", ") + ")."] };
    var p = paginaPrevia(c, ctx, E, AP, am, pv, II, opcoes.grupo || "esgoto");
    var svg = svgPagina(p.W, p.H, p.D, "PRÉVIA - " + p.tit + " - " + ctx.rev, p.qr);
    if (/NaN|undefined/.test(svg.replace(/href="data:[^"]*"/g, ""))) avisos.push("Valor inválido (NaN/undefined) no desenho.");
    if (p.sobreposicoes) avisos.push(p.sobreposicoes + " par(es) de textos sobrepostos (ex.: " + p.pares.slice(0, 3).map(function (q) { return q[0] + " x " + q[1]; }).join("; ") + ").");
    if (p.rotuloTubo) avisos.push(p.rotuloTubo + " rótulo(s) sobre tubo.");
    var imgs = {}; arr(Object.keys(opcoes.rasters || {})).forEach(function (k) { var r = opcoes.rasters[k]; if (r && r.jpeg) imgs[r.key] = { jpeg: r.jpeg, pxW: r.pxW, pxH: r.pxH }; });
    return { ok: true, paginas: [{ numero: "PREVIA-01", titulo: p.tit, tipo: "ambiente", svg: svg }], avisos: avisos, imagensPorChave: imgs, verificacao: { sobreposicoes: p.sobreposicoes, rotuloTubo: p.rotuloTubo, rotuloCota: p.rotuloCota, exTubo: p.exTubo, pares: p.pares }, den: p.den, nBaloes: p.nBaloes, nBaloesPecas: p.nBaloesPecas, rev: ctx.rev };
  }

  function paginaPendencias(c, ctx, E, AP, II, r) {
    var W = K.A3[0], H = K.A3[1], D = II.marcarCamadas(new AP.Desenho(E, [])), x0 = K.margem, y = K.margem + 8;
    D.texto(x0, y, "NOTAS GERAIS, NORMAS E PENDÊNCIAS", 7, { cor: K.cor.tinta, peso: 0.3 }); y += 12;
    var blocos = II.notasDe({ r: r, cfg: c.cfg }), col = 0, yTop = y;
    blocos.forEach(function (b) {
      var itens = arr(b.itens).map(function (it) { return typeof it === "string" ? { t: it } : it; });
      var hh = 7 + itens.length * 6; if (y + Math.min(hh, 40) > H - K.rodape - 8) { col++; y = yTop; }
      var xx = x0 + col * 135;
      D.texto(xx, y, txt(b.titulo), 3.4, { peso: 0.25, cor: /PEND|CONFIRM/i.test(txt(b.titulo)) ? "#c00000" : K.cor.tinta }); y += 6;
      itens.forEach(function (it, i) {
        var L = quebra(II, (i + 1) + "  " + txt(it.t || it.s || it), 2.3, 125);
        L.forEach(function (l, q) { if (y > H - K.rodape - 6) { col++; y = yTop + 6; } D.texto(x0 + col * 135, y, l, 2.3, { cor: it.cor || K.cor.grafite }); y += 3.6; });
        y += 0.8;
      });
      y += 4;
    });
    return { D: D, tit: "Notas gerais, normas e pendências", W: W, H: H };
  }

  function gerar(resultado, modelo, opcoes) {
    var II = I(); opcoes = opcoes || {};
    if (!II) return { ok: false, paginas: [], avisos: ["HidPranchas não carregou (js/hidpranchas.js)."] };
    var c = II.ctxBase(resultado, modelo, opcoes, "A3"), AP = c.AP, E = c.E, avisos = c.avisos, pv = c.pavs[0];
    var ctx = { obra: txt(opcoes.obra) || "Obra", local: txt(opcoes.local), proprietario: txt(opcoes.proprietario), rev: txt(opcoes.revisao) || "R01", data: txt(opcoes.data) || hoje(), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), status: txt(opcoes.statusEmissao) };
    /* R05: com as VISTAS SALVAS do app (render das malhas 3D + balões ligados às peças), cada ambiente × sistema sai como a folha do padrão da Tânia */
    var r3d = !!opcoes.rasters; c.rasters = opcoes.rasters || null; c.agruparBaloes = r3d; c.vistasIso = opcoes.vistas || null; c.vistasPlanta = opcoes.vistasPlanta || null;
    var ambs = ambientesDoModelo(c, pv);
    ambs = juntarPendentes(c, pv, ambs, arr(opcoes.pontosPendentes));
    if (!ambs.length) avisos.push("Nenhum ambiente do modelo com instalação hidráulica: o caderno sai só com a capa e as notas.");
    else if (!II.portalDe(c.cfg)) avisos.push(II.K2.avisoSemPortal);   /* uma vez só, não por folha */
    var pgs = [];
    pgs.push(paginaCapa(c, ctx, E, AP));
    /* HIDRO-3D: uma página por ambiente e GRUPO DE SISTEMA (água, esgoto e ventilação, pluvial, gás); ambiente sem rede traçada = uma página só */
    var fila = [], pgAmb = [];
    ambs.forEach(function (am) {
      var gs = []; try { gs = gruposDoAmbiente(c, am, pv); } catch (eg) { avisos.push("Ambiente " + am.nome + ": grupos de sistema falharam (" + (eg && eg.message) + ")."); }
      pgAmb.push(fila.length + 3);
      if (!gs.length) fila.push({ am: am, g: null }); else gs.forEach(function (g) { fila.push({ am: am, g: g.id }); });
    });
    pgs.push(paginaAbertura(c, ctx, E, AP, ambs, II, pgAmb));
    fila.forEach(function (q, i) { try {
      var chV = (q.am.id || q.am.nome) + "|" + q.g;
      if (r3d && q.g && c.rasters[chV] && c.vistasIso && c.vistasIso[chV]) { var pp = paginaPrevia(c, ctx, E, AP, q.am, pv, II, q.g, dois(i + 1) + " / " + dois(fila.length)); pp.folhaModelo = true; pp.tit = q.am.nome + " - " + (grupoPorId(q.g) || {}).nome; pgs.push(pp); return; }
      if (r3d && q.g) avisos.push("Ambiente " + q.am.nome + " (" + q.g + "): sem vista salva do modelo 3D — página no desenho anterior.");
      pgs.push(paginaAmbiente(c, ctx, E, AP, q.am, pv, II, i + 1, q.g)); } catch (e) { avisos.push("Ambiente " + q.am.nome + ": " + (e && e.stack ? e.stack.split("\n").slice(0, 3).join(" | ") : e)); } });
    pgs.push(paginaPendencias(c, ctx, E, AP, II, resultado));
    var tot = pgs.length, verif = { sobreposicoes: 0, rotuloTubo: 0, rotuloCota: 0, paginas: [] };
    var paginas = pgs.map(function (p, i) {
      var numero = "CAD-" + dois(i + 1);
      if (!p.capa && !p.folhaModelo) rodapePag(p.D, p.W, p.H, ctx, p.tit.toUpperCase(), i + 1, tot, p.qr);
      var svg = svgPagina(p.W, p.H, p.D, numero + " - " + p.tit + " - " + ctx.rev, p.qr);
      if (/NaN|undefined/.test(svg)) avisos.push("Página " + numero + ": valor inválido (NaN/undefined) no desenho.");
      verif.sobreposicoes += p.sobreposicoes || 0; verif.rotuloTubo += p.rotuloTubo || 0; verif.rotuloCota += p.rotuloCota || 0;
      verif.paginas.push({ numero: numero, titulo: p.tit, sobreposicoes: p.sobreposicoes || 0, pares: p.pares || [], rotuloTubo: p.rotuloTubo || 0, exTubo: p.exTubo || [], rotuloCota: p.rotuloCota || 0 });
      if (p.sobreposicoes) avisos.push("Página " + numero + " (" + p.tit + "): " + p.sobreposicoes + " par(es) de textos sobrepostos (ex.: " + (p.pares || []).slice(0, 3).map(function (q) { return q[0] + " x " + q[1]; }).join("; ") + ").");
      if (p.rotuloTubo) avisos.push("Página " + numero + " (" + p.tit + "): " + p.rotuloTubo + " rótulo(s) sobre tubo (ex.: " + (p.exTubo || []).slice(0, 3).map(function (q) { return q[0]; }).join("; ") + ").");
      return { numero: numero, titulo: p.tit, tipo: p.capa ? "capa" : (p.ambiente ? "ambiente" : "geral"), svg: svg, qr: p.qr ? p.qr.url : "", qrAmbientes: p.qr ? p.qr.ids : [] };
    });
    var imgs = {}; arr(Object.keys(opcoes.rasters || {})).forEach(function (k) { var rr = opcoes.rasters[k]; if (rr && rr.jpeg) imgs[rr.key] = { jpeg: rr.jpeg, pxW: rr.pxW, pxH: rr.pxH }; });
    return { ok: true, paginas: paginas, ambientes: ambs.map(function (a) { return a.nome; }), avisos: avisos, verificacao: verif, rev: ctx.rev, imagensPorChave: imgs };
  }
  function exportar(r, formato) {
    if (!r || !r.ok) return null;
    if (formato === "svg") return r.paginas.map(function (p) { return { nome: p.numero + " " + p.titulo + ".svg", svg: p.svg }; });
    if (formato === "pdf") { var S = PDFm(); return S ? S.pdf(r.paginas.map(function (p) { return p.svg; }), { titulo: "Caderno hidrossanitário", imagensPorChave: r.imagensPorChave || {} }) : null; }
    return null;
  }

  var HidCaderno = { VERSAO: 1, tabelaCaderno: tabelaCaderno, comprimentoEfetivo: comprimentoEfetivo, K: K, gerar: gerar, exportar: exportar, ambientesDoModelo: ambientesDoModelo, blocoAmbiente: blocoAmbiente, previa: previa, vistaIsoTela: vistaIsoTela, vistaPlantaTela: vistaPlantaTela, insumosPlanta: insumosPlanta, pzDaPlanta: pzDaPlanta, pzDaVista: pzDaVista, amDaVista: amDaVista, folhaAmbientes: folhaAmbientes, paredesDaFolha: paredesDaFolha, tabelasNaFaixa: tabelasNaFaixa, notasDoAmbiente: notasDoAmbiente, tabelasDe: tabelasDe, dadosAmbiente: dadosAmbiente, cotasLocacao: cotasLocacao, afinarLocacao: afinarLocacao, GRUPOS: GRUPOS, contextoGrupo: contextoGrupo, gruposDoAmbiente: gruposDoAmbiente, paredesDoAmbiente: paredesDoAmbiente, tetoDoComodo: tetoDoComodo, unificarAmbientes: unificarAmbientes, conteudoGrupo: conteudoGrupo };
  global.HidCaderno = HidCaderno;
  if (typeof module !== "undefined" && module.exports) module.exports = HidCaderno;
  /* hid:geometria-fim */
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
