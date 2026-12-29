/* =====================================================================
 * hidhidrometro.js — FAMÍLIA HIDRÔMETRO PARAMÉTRICA (pedido de 21/12/2026: "todos os hidrômetros mais utilizados, paramétricos, bem
 * modelados; hospedados na parede, o recorte e o triângulo certinhos, entrada e saída para ligar sozinho, altura já definida; vai para a prancha").
 * Motor PURO (ES5, Node-testável). A tela só pede `familia()` (js/hidfamilias.js junta ao catálogo, como o js/hidpressao.js) e as vistas/símbolo
 * (js/hidpranchas.js desenha — o detalhe da prancha sai DESTA peça, nada à mão).
 *
 *   HidHidrometro.familia()                 → a família .opfam (id "hid-hidrometro"), hospedagem "parede", vão (nicho) por fórmula, 2 conectores
 *   HidHidrometro.modelos()                 → os modelos (tipos) com dimensão, fonte e pendências
 *   HidHidrometro.ALTURA                    → altura de instalação padrão + faixa + FONTE citada
 *   HidHidrometro.validarAltura(h, av)      → null | texto do aviso (fora da faixa citada / nicho abaixo do piso)
 *   HidHidrometro.vistas(av)                → { elevacao, planta, corte, cotas } em metros, para a prancha desenhar
 *   HidHidrometro.simboloPlanta(fi, av)     → segmentos de mundo do SÍMBOLO de planta (círculo com a letra H + tocos do tubo); linhasPlanta(av) = o mesmo em linhas locais para a planta da tela
 *   HidHidrometro.temNoModelo(estado)       → o projeto tem hidrômetro? (a prancha só ganha o detalhe se tiver)
 *
 * ⚠ NADA É INVENTADO EM SILÊNCIO (regra 1 do js/hidfamilias.js): dimensão sem ficha lida entra com valor de reserva, no `conferir` do tipo, no
 *   aviso da família e na lista de pendências (HidHidrometro.pendencias()). Fontes (lidas em 21/12/2026):
 *   · LAO Indústria, "Hidrômetro Multijato Magnético DN25 DN40 DN50 — Classe B", cat. 4509010, rev. 2015, tabela "Dimensões e Peso"
 *     (laoindustria.com.br/wp-content/uploads/2020/01/Hidrômetro-Multijato-Magnético-DN25_DN40_DN50-Classe-B_Baixa.pdf): DN, Qn, Qmax,
 *     comprimento sem conexões (B), com conexões (C), largura (G), altura com tampa aberta (H), altura superior (I), tubetes (A).
 *   · Saneago, EN00.0236 rev. 01 (15/07/2020) "Especificação de kit cavalete em polipropileno para ligação de água (hidrômetros Qmáx 1,5; 3,0 e 5,0 m³/h)",
 *     Tabela 3 (item 5): "segmento de tubo para espaço do hidrômetro (190 mm) Ø 1\"", registro 3/4", conjunto porca-tubete 3/4"; NTS 161 (DN 20).
 *   · ALTURA POR CONCESSIONÁRIA (parâmetro Concessionaria: 1 = DMAE Uberlândia [padrão], 2 = SABESP, 3 = COPASA; nenhum valor é copiado de uma para outra):
 *     SABESP — OFICIAL: Norma Técnica Sabesp NTS 165, Rev. 05, janeiro/2015, "Instalação da Unidade de Medição de Água – UMA (DN 20 – hidrômetro 1,5 e 3,0 m³/h)",
 *       item 7.1 (pág. 7 do documento): "a altura do nível do piso até a face superior da caixa integrante da unidade de medição deve ser de 0,90 m"; 7.1.2.1 (caixas
 *       sobrepostas): 1,00 m até a face superior da caixa mais elevada. Cópia lida: samaecaxias.com.br (reprodução da NTS 165 rev. 05).
 *     COPASA — OFICIAL: cartilha "Água — Como obter a ligação" (OC001022, v6 out/2022), PDF pág. 3: altura H entre o piso e a BASE do nicho = 50 cm (peça 3 de 100 cm),
 *       25 cm (75 cm) ou 10 cm (60 cm) — depende do comprimento da peça disponível na região (CONFERIR com a Copasa); pág. 5: nicho de no mínimo 60 cm de largura x 50 cm de
 *       altura x 12 cm de profundidade. Topo do nicho = base H + 50 cm (padrão: peça de 100 cm → 1,00 m; o comprimento da peça da região é PENDÊNCIA).
 *     DMAE UBERLÂNDIA — SEM DOCUMENTO OFICIAL LIDO: o PDF oficial "Padrão de medição – Classe I" (uberlandia.mg.gov.br/uploads/cms_b_arquivos/18423.pdf) deu "página não
 *       encontrada" (22/12/2026, já havia dado Access Denied em 21/12) e a página do DMAE negou acesso. Valor 0,80 m = fonte SECUNDÁRIA, e é a altura da BASE do abrigo/caixa
 *       (piso acabado ATÉ A BASE; o topo = base + altura do abrigo) — correção de 22/12/2026, antes o 0,80 era lido como topo:
 *       (1) apostila do concurso DMAE-MG, Agente Comercial (apostilasopcao.com.br, código OP-091JL-26, amostra): "altura de referência de 80 cm até a base do conjunto",
 *           hidrômetro horizontal na parte superior do abrigo;
 *       (2) Scribd "Cavalete Padrão DMAE Classe II e III" (scribd.com/document/423111352): caixa a 80 cm do piso acabado, base de concreto de 12 cm, vão livre de 4 cm entre o
 *           fundo da caixa e o hidrômetro, conexões galvanizadas.
 *       Já havia: TCC UFU 2019 (R. A. da Silva, p. 5-6, "80 centímetros acima do piso acabado", citando DMAE Padrão Classe I dez/2009). Fica marcado
 *       "DMAE Uberlândia — pendente de confirmação (fontes secundárias)" e é editável (parâmetro Base_abrigo_DMAE). A base de concreto de 12 cm e o vão livre de 4 cm NÃO
 *       COMPATIBILIDADE: instância salva na 1.2.599/1.2.600 com Altura_DMAE (então = TOPO): se for diferente de 0,80 (digitada), o topo é mantido (base = Altura_DMAE − altura do abrigo);
 *       0,80 (o padrão antigo) vale a nova regra de base 0,80. O campo antigo não é apagado.
 *       A base de concreto e o vão livre NÃO entram no modelo (a família não tem esses parâmetros; a folga do fundo é a premissa Folga_vertical, 5 cm): pendência a confirmar com o documento oficial.
 *     Fora da lista, só como contexto (NÃO usado): Cagece NIT-0069 rev. 10 item 5.6 (0,60 a 0,90 m). ⚠ NBR 5626 NÃO fixa altura de hidrômetro: é padrão de CONCESSIONÁRIA.
 *   · 23/12/2026 — ABNT Projeto NBR 8194 (nov/2004): Tabela 2 (comprimento c, rosca), Tabela 3 (flange do DN 50), Tabela 4 (porca: chave S, comprimento t) e Tabela 5 (tubete: comprimento c, d2);
 *     FAE Tecnologia, catálogo "delta mtf" (08/2005), p. 3: L, L1, H, H1, h, B. As duas fontes FECHAM: L1 = L + 2 x tubete (165 + 2 x 39 = 243; 190 + 2 x 47 = 284 mm).
 *     A cópia lida da NBR 8194 é o texto do PROJETO de 2004: conferir a edição vigente antes de citar em memorial.
 *   · Carvalho Júnior, "Instalações hidráulicas e o projeto de arquitetura", 14ª ed., p. 31-34: cavalete (Figura 1.2), abrigo (Tabela 1.1), até 1,50 m do alinhamento e visor virado para o passeio.
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok arredondamento a 0,1 mm (formatação)
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  var FAM_ID = "hid-hidrometro", GRUPO = "RA_Hidro";

  /* hid:fisica-inicio — ALTURA DE INSTALAÇÃO e DIMENSÕES DE FICHA (fonte citada em cada bloco; nada aqui é valor de norma ABNT) */
  var CONCESSIONARIAS = [
    { id: 1, nome: "DMAE Uberlândia", oficial: false, base: 0.8, nichoMinL: 0, nichoMinA: 0, nichoMinP: 0,
      fonte: "DMAE Uberlândia — pendente de confirmação (fontes secundárias): 80 cm do piso acabado ATÉ A BASE do abrigo/caixa, topo = base + altura do abrigo (apostila do concurso DMAE-MG Agente Comercial, OP-091JL-26: 'altura de referência de 80 cm até a base do conjunto'; Scribd 'Cavalete Padrão DMAE Classe II e III', scribd.com/document/423111352: caixa a 80 cm do piso acabado, base de concreto 12 cm, vão livre 4 cm entre o fundo da caixa e o hidrômetro; TCC UFU 2019 p. 5-6 citando DMAE Classe I dez/2009). PDF oficial 18423 'página não encontrada'" },
    { id: 2, nome: "SABESP", oficial: true, escopo: { dn: [20], qn: [1.5, 3] }, escopoTxt: "NTS 165 cobre só o DN 20 com hidrômetro de 1,5 e 3,0 m³/h", topo: 0.9, nichoMinL: 0, nichoMinA: 0, nichoMinP: 0,
      fonte: "SABESP NTS 165 rev. 05 (jan/2015), item 7.1, p. 7: piso até a face superior da caixa = 0,90 m (1,00 m com caixas sobrepostas, item 7.1.2.1)" },
    { id: 3, nome: "COPASA", oficial: true, base: 0.5, topo: 1, nichoMinL: 0.6, nichoMinA: 0.5, nichoMinP: 0.12,
      fonte: "COPASA cartilha 'Água — Como obter a ligação' v6 out/2022, p. 3 (altura H da base do nicho: 50/25/10 cm conforme a peça 3 de 100/75/60 cm) e p. 5 (nicho mín. 60 x 50 x 12 cm); topo = base + 50 cm. Comprimento da peça da região: conferir com a Copasa" },
    { id: 4, nome: "Abrigo de cavalete (Tabela 1.1)", oficial: false, base: 0, nichoMinL: 0.65, nichoMinA: 0.85, nichoMinP: 0.3, grande: { dn: 50, L: 0.9, A: 2, P: 0.4 },
      fonte: "Carvalho Júnior, Instalações hidráulicas e o projeto de arquitetura, 14ª ed., Tabela 1.1, p. 33: abrigo de 0,85 x 0,65 x 0,30 m (altura x largura x profundidade; cavalete de 25 a 40 mm) e 2,00 x 0,90 x 0,40 m (cavalete de 50 mm). A tabela não dá a altura da base: 0 = no piso, editável em Base_abrigo_tabela" }
  ];
  var ALTURA = {
    concessionariaPadrao: 1, folgaVertical: 0.05, folgaLateral: 0.05, espessuraParedePadrao: 0.15, min: 0.1, max: 1.2,
    fonte: "Padrão de CONCESSIONÁRIA (NBR 5626 não fixa a altura): " + CONCESSIONARIAS.map(function (c) { return c.nome + " — " + c.fonte; }).join(" | "),
    pendencia: "Altura vem da concessionária (parâmetro Concessionaria): DMAE Uberlândia — pendente de confirmação (fontes secundárias; o PDF oficial não existe mais: 0,80 m é a BASE do abrigo; base de concreto 12 cm e vão livre 4 cm do fundo ficam fora do modelo); COPASA: confirmar o comprimento da peça 3 da região; SABESP é oficial (NTS 165 rev. 05)."
  };
  /* a altura é OFICIAL só dentro do que o documento cobre: a SABESP NTS 165 fala do DN 20 com hidrômetro de 1,5 e 3,0 m³/h; outro DN/vazão é "pendente de confirmação" */
  function oficialPara(c, v) {
    if (!c || !c.oficial) return false;
    if (!c.escopo) return true;
    return c.escopo.dn.indexOf(Math.round(num(v && v.DN_nominal, 0))) >= 0 && c.escopo.qn.some(function (q) { return Math.abs(q - num(v && v.Vazao_nominal_m3h, -1)) < 1e-9; });
  }
  function concessionaria(id) { for (var i = 0; i < CONCESSIONARIAS.length; i++) if (CONCESSIONARIAS[i].id === id) return CONCESSIONARIAS[i]; return null; }
  /* peças do kit do cavalete: comprimento de RESERVA (a ficha da Saneago cita as peças mas não cota o comprimento de cada uma) */
  /* NBR 8194 (projeto nov/2004) por DN: rosca = diâmetro externo da rosca G do hidrômetro (G 3/4, 1, 1 1/4, 1 1/2, 2: ISO 228-1), roscaC = "a" da Tabela 2, chave = S e porca = t da Tabela 4 (DN 40 é oitavada),
     tubete = c e tubeteD = d2 da Tabela 5. DN 50 é flangeado (Tabela 3: flange 165 x 24,5 mm, 4 furos). */
  var NBR = { "15": { rosca: 0.0264, roscaC: 0.01, chave: 0.032, porca: 0.018, tubete: 0.039, tubeteD: 0.021 }, "20": { rosca: 0.0332, roscaC: 0.012, chave: 0.038, porca: 0.023, tubete: 0.047, tubeteD: 0.0264 },
    "25": { rosca: 0.0419, roscaC: 0.012, chave: 0.049, porca: 0.024, tubete: 0.057, tubeteD: 0.0333 }, "40": { rosca: 0.0596, roscaC: 0.012, chave: 0.07, porca: 0.027, tubete: 0.067, tubeteD: 0.0481 },
    "50": { rosca: 0.062, roscaC: 0.0245, chave: 0, porca: 0, tubete: 0, tubeteD: 0.06, flange: 0.165, flangeE: 0.0245 } };
  var KIT = { registro: 0.06, tubete: 0.04, retencao: 0.07, volante: 0.03, joelho: 0.032 };
  /* Dimensões em METROS. L = comprimento (B da LAO), G = largura, I = altura do eixo ao topo da relojoaria, H = altura com tampa aberta, C = comprimento com conexões.
     DN_agua = DN do tubo soldável que liga (correspondência polegada da rosca → DN soldável: 3/4" = 25, 1" = 32, 1 1/2" = 50, 2" = 60). */
  var LAO_FONTE = "LAO Indústria, Hidrômetro Multijato Magnético DN25 DN40 DN50 Classe B (cat. 4509010, rev. 2015), tabela Dimensões e Peso";
  var LAO_LINK = "http://laoindustria.com.br/wp-content/uploads/2020/01/Hidr%C3%B4metro-Multijato-Magn%C3%A9tico-DN25_DN40_DN50-Classe-B_Baixa.pdf";
  var SANEAGO_FONTE = "Saneago EN00.0236 rev. 01 (kit cavalete DN 20: espaço do hidrômetro 190 mm) — comprimento; largura e altura: anúncio de distribuidor (Akvometer 8 x 11 cm), fonte SECUNDÁRIA";
  var DISMED_FONTE = "Dismed Medidores, ficha 'Hidrômetro unijato magnético classe B' (UJB), tabela Dimensões e Peso (p. 3): DN 15: A 13, B 115 (opcional 165), C 196, G 75, I 63 mm; DN 20: A 19, B 115 (opcional 190), C 212 (115) / 287 (190), G 86, I 72 mm; H 124 mm";
  var DISMED_LINK = "https://www.dismedmedidores.com.br/imagens/main/produtos/unijato-magnetico-classe-b.pdf", DISMED_ED = "Dismed, unijato magnético classe B (sem data de edição na ficha)";
  var CONF_DISMED = ["H (altura com tampa aberta) vem em coluna única (124 mm): aplicada a DN 15 e DN 20", "Letras A a I seguem o desenho da ficha: I = do eixo ao topo da relojoaria (conferido no desenho da LAO, mesmo formato de ficha)"];
  var CONF_LAO = ["DN_agua: correspondência rosca → DN soldável (1\" = 32 mm, 1 1/2\" = 50 mm, 2\" = 60 mm)"];
  var FAE_FONTE = "FAE Tecnologia, catálogo Hidrômetro multijato delta mtf (08/2005), p. 3, Características Físicas: L 165/190, L1 243/284, H 77, H1 127,5, h 31, B 85 mm; rosca e tubete conforme NBR 8194";
  var CONF_FAE = ["Catálogo de 08/2005: conferir se o modelo comprado mantém as cotas", "Comprimento do joelho do cavalete: reserva (o catálogo não traz)",
    "Link_ficha: o catálogo não tem endereço público localizado (procurado em 28/12/2026) — pedir o arquivo ao fabricante"];
  function fae(id, dn, qn) {
    var g = dn === 20;
    return { id: id, nome: "FAE delta mtf multijato DN " + dn + " (" + (g ? "3/4" : "1/2") + "\") Qn " + String(qn).replace(".", ",") + " m³/h (Qmáx " + String(qn * 2).replace(".", ",") + ") — " + (g ? 190 : 165) + " mm, com cavalete", dn: dn, dnAgua: g ? 25 : 20, qn: qn, qmax: qn * 2, principio: "multijato",
      fab: "FAE Tecnologia", codigo: "delta mtf " + String(qn * 2).replace(".", ",") + (g ? "x3/4\"x190" : "x1/2\"x165"), L: g ? 0.19 : 0.165, G: 0.085, acima: 0.077, abaixo: 0.031, tampa: 0.1275, C: g ? 0.284 : 0.243, dTubete: g ? 0.019 : 0.013,
      cavalete: true, tubeteFicha: NBR[String(dn)].tubete, fonte: FAE_FONTE, link: "", edicao: "delta mtf, 08/2005", pag: 3, conferir: CONF_FAE };
  }
  var MODELOS = [
    fae("fae-dn20-qn15-multijato", 20, 1.5), fae("fae-dn20-qn25-multijato", 20, 2.5), fae("fae-dn20-qn075-multijato", 20, 0.75), fae("fae-dn15-qn15-multijato", 15, 1.5), fae("fae-dn15-qn075-multijato", 15, 0.75),
    { id: "dn15-qn075-unijato", nome: "Unijato DN 15 (1/2\") Qn 0,75 m³/h (Qmáx 1,5) — 115 mm, classe B", dn: 15, dnAgua: 20, qn: 0.75, qmax: 1.5, principio: "unijato", fab: "Dismed Medidores", codigo: "UJB0",
      L: 0.115, G: 0.075, acima: 0.063, abaixo: 0.019, tampa: 0.124, C: 0.196, dTubete: 0.013, fonte: DISMED_FONTE, link: DISMED_LINK, edicao: DISMED_ED, pag: 3, conferir: CONF_DISMED },
    { id: "dn20-qn15-unijato", nome: "Unijato DN 20 (3/4\") Qn 1,5 m³/h (Qmáx 3,0) — 190 mm, classe B", dn: 20, dnAgua: 25, qn: 1.5, qmax: 3, principio: "unijato", fab: "Dismed Medidores", codigo: "UJB1",
      L: 0.19, G: 0.086, acima: 0.072, abaixo: 0.022, tampa: 0.124, C: 0.287, dTubete: 0.019, fonte: DISMED_FONTE + "; o comprimento de 190 mm também é o espaço do hidrômetro do kit Saneago EN00.0236 rev. 01", link: DISMED_LINK, edicao: DISMED_ED, pag: 3, conferir: CONF_DISMED },
    { id: "dn20-qn25-unijato", nome: "Unijato DN 20 (3/4\") Qn 2,5 m³/h (Qmáx 5,0) — 190 mm, classe B", dn: 20, dnAgua: 25, qn: 2.5, qmax: 5, principio: "unijato", fab: "Dismed Medidores", codigo: "UJB2",
      L: 0.19, G: 0.086, acima: 0.072, abaixo: 0.022, tampa: 0.124, C: 0.287, dTubete: 0.019, fonte: DISMED_FONTE + " (o Qn 2,5 só existe em DN 20 nesta ficha; mesmas cotas da coluna DN 20 / 190 mm)", link: DISMED_LINK, edicao: DISMED_ED, pag: 3, conferir: CONF_DISMED },
    { id: "dn20-qn25-volumetrico", nome: "Volumétrico DN 20 (3/4\") Qn 2,5 m³/h (Qmáx 5,0) — 115 mm", dn: 20, dnAgua: 25, qn: 2.5, qmax: 5, principio: "volumetrico", fab: "Especificação DAE Jundiaí (sem fabricante)", codigo: "ETM-031",
      L: 0.115, G: 0.086, acima: 0.111, tampa: 0, C: 0, dTubete: 0.019, fonte: "DAE Jundiaí, ETM-031 versão 2 (04/12/2025), item 4.1: volumétrico DN 20 (3/4\"), Qn 2,5, comprimento 115 mm; item 4.1.7: altura MÁXIMA de 111 mm entre o eixo e a face superior da relojoaria sem a tampa", link: "https://daejundiai.com.br/wp-content/uploads/2025/12/ETM-31.pdf", edicao: "ETM-031 versão 2 (04/12/2025)", pag: 4,
      conferir: ["Altura_acima_eixo: 111 mm é o MÁXIMO da ETM-031 (item 4.1.7), não a cota de um modelo", "Largura (diâmetro do corpo): a ETM-031 não cota; 86 mm é a reserva do unijato DN 20 da Dismed", "Altura_tampa_aberta, comprimento com conexões e tubete: sem ficha de volumétrico"] },
    { id: "lao-dn25-qn35-multijato", nome: "LAO Multijato magnético DN 25 (1\") Qn 3,5 m³/h (Qmáx 7) — classe B", dn: 25, dnAgua: 32, qn: 3.5, qmax: 7, principio: "multijato", fab: "LAO Indústria", codigo: "MJ9B3 / MJ4B3",
      L: 0.26, G: 0.1, acima: 0.09, abaixo: 0.032, tampa: 0.16, C: 0.378, dTubete: 0.025, fonte: LAO_FONTE, link: LAO_LINK, edicao: "cat. 4509010, rev. 2015", pag: 2, conferir: CONF_LAO },
    { id: "lao-dn25-qn5-multijato", nome: "LAO Multijato magnético DN 25 (1\") Qn 5 m³/h (Qmáx 10) — classe B", dn: 25, dnAgua: 32, qn: 5, qmax: 10, principio: "multijato", fab: "LAO Indústria", codigo: "MJ9B4 / MJ4B4",
      L: 0.26, G: 0.1, acima: 0.09, abaixo: 0.032, tampa: 0.16, C: 0.378, dTubete: 0.025, fonte: LAO_FONTE, link: LAO_LINK, edicao: "cat. 4509010, rev. 2015", pag: 2, conferir: CONF_LAO },
    { id: "lao-dn40-qn10-multijato", nome: "LAO Multijato magnético DN 40 (1 1/2\") Qn 10 m³/h (Qmáx 20) — classe B", dn: 40, dnAgua: 50, qn: 10, qmax: 20, principio: "multijato", fab: "LAO Indústria", codigo: "MJ9B5 / MJ4B5",
      L: 0.3, G: 0.122, acima: 0.103, abaixo: 0.042, tampa: 0.18, C: 0.438, dTubete: 0.038, fonte: LAO_FONTE, link: LAO_LINK, edicao: "cat. 4509010, rev. 2015", pag: 2, conferir: CONF_LAO },
    { id: "lao-dn50-qn15-multijato", nome: "LAO Multijato magnético DN 50 (2\") Qn 15 m³/h (Qmáx 30) — flangeado, classe B", dn: 50, dnAgua: 60, qn: 15, qmax: 30, principio: "multijato", fab: "LAO Indústria", codigo: "MJ9B6 / MJ4B6",
      L: 0.27, G: 0.17, acima: 0.123, abaixo: 0.084, corpo: "Azul", tampa: 0.211, C: 0.34, dTubete: 0.05, fonte: LAO_FONTE, link: LAO_LINK, edicao: "cat. 4509010, rev. 2015", pag: 2,
      conferir: CONF_LAO.concat(["DN 50 é flangeado (contra-flanges): a ligação ao tubo soldável DN 60 depende da conexão escolhida", "Comprimento 270 mm (ficha LAO, B) diverge de outros fabricantes (300 mm): conferir o modelo comprado"]) }
  ];
  /* hid:fisica-fim */

  function modelos() { return copia(MODELOS); }
  function porId(id) { var i; for (i = 0; i < MODELOS.length; i++) if (MODELOS[i].id === id) return MODELOS[i]; return null; }
  /* tudo que ficou sem ficha: o relatório e o aviso da família leem DAQUI (uma lista só) */
  function pendencias() {
    var out = [ALTURA.pendencia, "Comprimentos do registro, do tubete/união e da válvula de retenção do kit, e a altura da tampa do abrigo: reserva (a ficha da Saneago cita as peças e não as cota; catálogos de registro lidos não trazem o desenho cotado).",
      "Nicho parcial: o motor de paredes (BimEdit.vaosNaParede) aceita vão com profundidade; o fundo é peça dele e a parede perde só A × profundidade de volume (parede fina demais para o corpo: o abrigo atravessa, com aviso do auditor). Regra de medição em REGRA_NICHO (js/bimedit.js).",
      "Símbolo de planta (círculo com a letra H): padrão da apostila UFRJ; as legendas de projeto divergem (losango em Águas Lindas de Goiás, só texto no COFFITO): confirmar com o padrão de desenho da casa.",
      "Preço e código SINAPI do hidrômetro e do kit: sem match lido — ficam pendentes no Orçamento do modelo."];
    MODELOS.forEach(function (m) { m.conferir.forEach(function (c) { out.push(m.id + ": " + c); }); });
    return out;
  }

  /* hid:fisica-inicio — a FAMÍLIA, as vistas e o símbolo: valores padrão do modelo (ficha citada no topo), geometria de desenho e proporções (nada é valor de norma ABNT) */
  /* ----------------------------------------------------------------- A FAMÍLIA */
  function P(nome, tipoDado, valor, grupo, descricao, escopo, formula) {
    var p = { nome: nome, tipoDado: tipoDado, escopo: escopo || "tipo", valor: valor, grupo: grupo || GRUPO, descricao: descricao };
    if (formula) { p.formula = formula; p.escopo = "instancia"; }
    return p;
  }
  function minNicho(c, g) { var q = CONCESSIONARIAS[3]; return "se(Concessionaria = 3; " + CONCESSIONARIAS[2][c] + "; se(Concessionaria = 4; se(DN_nominal >= " + q.grande.dn + "; " + q.grande[g] + "; " + q[c] + "); 0))"; }
  function parametros() {
    var T = "Dimensões do modelo", I = "Instalação", K = "Kit do cavalete", C = "Calculado (não editar)";
    return [
      P("Fabricante", "texto", "", GRUPO, "Fabricante do hidrômetro"), P("Linha", "texto", "", GRUPO, "Linha/modelo"), P("Codigo", "texto", "", GRUPO, "Código do fabricante (não é código SINAPI)"),
      P("Descricao_ficha", "texto", "", GRUPO, "Descrição como na ficha"), P("Link_ficha", "texto", "", GRUPO, "Endereço da ficha"), P("Edicao_ficha", "texto", "", GRUPO, "Edição da ficha"),
      P("Pagina_ficha", "inteiro", 0, GRUPO, "Página da ficha (0 = sem ficha)"), P("Pagina_cotas", "inteiro", 0, GRUPO, "Página com a tabela de cotas (0 = não há)"), P("Cotas_ficha", "texto", "", GRUPO, "Cotas da ficha"),
      P("A_conferir", "simnao", true, GRUPO, "Sim = há cota que a ficha não dá"), P("Conferir", "texto", "", GRUPO, "O que conferir neste modelo"), P("Sistemas_RA", "texto", "agua_fria", GRUPO, "Sistemas dos conectores"),
      P("Principio", "texto", "unijato", T, "Princípio de medição: unijato, multijato ou volumetrico"),
      P("Desenho", "inteiro", 1, T, "Forma desenhada: 1 = multijato de corpo compacto (FAE), 2 = unijato (Dismed), 3 = multijato de latão com aro oitavado (LAO), 4 = volumétrico"),
      P("DN_nominal", "numero", 20, T, "DN nominal do hidrômetro (mm): 15, 20, 25, 40, 50"), P("DN_agua", "numero", 25, T, "DN do tubo soldável que liga na entrada e na saída (mm)"),
      P("Vazao_nominal_m3h", "numero", 1.5, T, "Vazão nominal Qn (m³/h)"), P("Vazao_maxima_m3h", "numero", 3, T, "Vazão máxima Qmáx (m³/h)"),
      P("Comprimento", "comprimento", 0.19, T, "Comprimento do corpo sem conexões (m)"), P("Largura", "comprimento", 0.08, T, "Largura (diâmetro) do corpo (m)"),
      P("Altura_acima_eixo", "comprimento", 0.07, T, "Do eixo do tubo ao topo da relojoaria (m)"), P("Altura_tampa_aberta", "comprimento", 0, T, "Altura total com a tampa da relojoaria aberta (m; 0 = sem dado)"),
      P("Comprimento_com_conexoes", "comprimento", 0, T, "Comprimento com as conexões do fabricante (m; 0 = sem dado)"), P("Diametro_tubete", "comprimento", 0.025, T, "Diâmetro do tubete (m)"),
      P("Altura_abaixo_eixo", "comprimento", 0, T, "Do eixo do tubo ao fundo do corpo (m; 0 = metade da largura)"), P("Tubete_ficha", "comprimento", 0, T, "Comprimento do tubete pela NBR 8194, Tabela 5 (m; 0 = usa Comprimento_tubete)"),
      P("Rosca_diametro", "comprimento", 0.0332, T, "Diâmetro externo da rosca do hidrômetro (m)"), P("Rosca_comprimento", "comprimento", 0.012, T, "Comprimento da rosca (m) — NBR 8194, Tabela 2"),
      P("Porca_chave", "comprimento", 0.038, T, "Porca: medida entre faces S (m) — NBR 8194, Tabela 4"), P("Porca_comprimento", "comprimento", 0.023, T, "Porca: comprimento t (m) — NBR 8194, Tabela 4"),
      P("Tubete_diametro_ext", "comprimento", 0.0264, T, "Tubete: diâmetro externo d2 (m) — NBR 8194, Tabela 5"), P("Flange_diametro", "comprimento", 0, T, "Flange (m; 0 = extremidade roscada) — NBR 8194, Tabela 3"), P("Flange_espessura", "comprimento", 0.0245, T, "Espessura do flange (m) — NBR 8194, Tabela 3"),
      P("Com_cavalete", "simnao", false, K, "CAVALETE: a entrada sobe do piso e a saída desce ao piso, com um joelho em cada ponta (as bocas ficam no piso, viradas para baixo). Desligado = bocas na horizontal, nas pontas do kit", "instancia"),
      P("Comprimento_joelho", "comprimento", KIT.joelho, K, "Do eixo da descida até a face do joelho (m) — reserva", "instancia"),
      P("Tampa_relojoaria_aberta", "simnao", false, K, "Mostra a tampa da relojoaria aberta (leitura)", "instancia"),
      P("Base_abrigo_tabela", "comprimento", 0, I, "Abrigo da Tabela 1.1: altura do piso até a BASE (m). A tabela não dá este valor: 0 = no piso", "instancia"),
      P("Concessionaria", "inteiro", ALTURA.concessionariaPadrao, I, "CONCESSIONÁRIA que define a altura e o nicho: 1 = DMAE Uberlândia (pendente de confirmação), 2 = SABESP (NTS 165 rev. 05), 3 = COPASA (cartilha v6 out/2022), 4 = abrigo de cavalete da Tabela 1.1 (Carvalho Júnior, 14ª ed.)", "instancia"),
      P("Base_abrigo_DMAE", "comprimento", CONCESSIONARIAS[0].base, I, "DMAE Uberlândia — pendente de confirmação (fontes secundárias): altura do piso acabado até a BASE do abrigo/caixa (m); o topo é a base + a altura do abrigo. Apostila DMAE-MG (OP-091JL-26) e Scribd 'Cavalete Padrão DMAE Classe II e III'", "instancia"),
      P("Altura_DMAE", "comprimento", 0, I, "LEGADO (1.2.599/1.2.600): na versão antiga era o TOPO do abrigo DMAE. 0 = não existe no dado salvo. Se vier diferente de 0,80 (valor digitado), o topo escolhido é mantido; 0,80 (o padrão antigo) segue a nova regra de base 0,80. O campo antigo nunca é apagado do dado salvo", "instancia"),
      P("Altura_SABESP", "comprimento", CONCESSIONARIAS[1].topo, I, "SABESP: piso até a face superior da caixa (m) — NTS 165 rev. 05 (jan/2015), item 7.1, p. 7", "instancia"),
      P("Base_nicho_COPASA", "comprimento", CONCESSIONARIAS[2].base, I, "COPASA: altura entre o piso e a BASE do nicho (m): 0,50 (peça 3 de 100 cm), 0,25 (75 cm) ou 0,10 (60 cm) — cartilha v6 out/2022, p. 3; confirme a peça da região", "instancia"),
      P("Altura_manual", "comprimento", 0, I, "Altura do topo do abrigo digitada por você (m); 0 = usar a da concessionária escolhida", "instancia"),
      P("Folga_vertical", "comprimento", ALTURA.folgaVertical, I, "Folga entre o hidrômetro e o teto/fundo do abrigo (m)", "instancia"),
      P("Folga_profundidade", "comprimento", 0.01, I, "Folga entre o corpo do hidrômetro e a frente/fundo do nicho (m) — premissa de modelagem, não de norma", "instancia"),
      P("Fundo_min", "comprimento", 0.03, I, "Fundo de parede mínimo que vale deixar (m): com menos que isso o abrigo atravessa a parede (premissa de modelagem)", "instancia"),
      P("Folga_lateral", "comprimento", ALTURA.folgaLateral, I, "Folga entre o kit e a lateral do abrigo (m)", "instancia"),
      P("Espessura_parede", "comprimento", ALTURA.espessuraParedePadrao, I, "Espessura da parede (o editor grava a da parede hospedeira)", "instancia"),
      P("Parede_curva", "simnao", false, I, "1 quando a parede hospedeira é CURVA (o editor grava): o motor de paredes não faz nicho em curva e o abrigo atravessa — sem fundo", "instancia"),
      P("Nome", "texto", "", I, "Nome/identificação na prancha (ex.: HM-01)", "instancia"),
      P("Com_registro_entrada", "simnao", true, K, "Registro ANTES do hidrômetro (registro do cavalete)", "instancia"),
      P("Com_tubete", "simnao", true, K, "Tubete + porca (união) nas duas pontas do hidrômetro", "instancia"),
      P("Com_retencao", "simnao", false, K, "Válvula de retenção DEPOIS do hidrômetro", "instancia"),
      P("Com_registro_saida", "simnao", true, K, "Registro DEPOIS do hidrômetro (registro de uso do cliente)", "instancia"),
      P("Com_tampa", "simnao", false, K, "Desenha a tampa do abrigo fechada (desligada para ver o hidrômetro)", "instancia"),
      P("Comprimento_registro", "comprimento", KIT.registro, K, "Comprimento do registro (m) — reserva", "instancia"),
      P("Comprimento_tubete", "comprimento", KIT.tubete, K, "Comprimento do conjunto tubete + porca (m) — reserva", "instancia"),
      P("Comprimento_retencao", "comprimento", KIT.retencao, K, "Comprimento da válvula de retenção (m) — reserva", "instancia"),
      P("A_reg_e", "comprimento", 0, C, "Trecho do registro de entrada", "instancia", "se(Com_registro_entrada; Comprimento_registro; 0)"),
      P("A_tub", "comprimento", 0, C, "Trecho de cada tubete", "instancia", "se(Com_tubete; se(Tubete_ficha > 0; Tubete_ficha; Comprimento_tubete); 0)"),
      P("A_ret", "comprimento", 0, C, "Trecho da retenção", "instancia", "se(Com_retencao; Comprimento_retencao; 0)"),
      P("A_reg_s", "comprimento", 0, C, "Trecho do registro de saída", "instancia", "se(Com_registro_saida; Comprimento_registro; 0)"),
      P("A_joe", "comprimento", 0, C, "Trecho do joelho de cada ponta do cavalete", "instancia", "se(Com_cavalete; Comprimento_joelho; 0)"),
      P("Abaixo", "comprimento", 0, C, "Do eixo ao fundo do corpo", "instancia", "se(Altura_abaixo_eixo > 0; Altura_abaixo_eixo; Largura/2)"),
      P("Xc", "comprimento", 0, C, "Meio do hidrômetro (x)", "instancia", "X_hid + Comprimento/2"),
      P("Kit_comprimento", "comprimento", 0, C, "Comprimento total do kit (de boca a boca)", "instancia", "A_joe + A_reg_e + A_tub + Comprimento + A_tub + A_ret + A_reg_s + A_joe"),
      P("X0", "comprimento", 0, C, "Início do kit (x)", "instancia", "-Kit_comprimento/2"),
      P("X_hid", "comprimento", 0, C, "Início do hidrômetro (x)", "instancia", "X0 + A_joe + A_reg_e + A_tub"),
      P("X_tub2", "comprimento", 0, C, "Início do 2º tubete (x)", "instancia", "X_hid + Comprimento"),
      P("X_ret", "comprimento", 0, C, "Início da retenção (x)", "instancia", "X_tub2 + A_tub"),
      P("X_reg_s", "comprimento", 0, C, "Início do registro de saída (x)", "instancia", "X_ret + A_ret"),
      P("Altura_concessionaria", "comprimento", 0, C, "Topo do abrigo pela concessionária escolhida (DMAE: base + altura do abrigo; SABESP: face superior; COPASA: base + nicho)", "instancia", "se(Concessionaria = 4; Base_abrigo_tabela + Nicho_altura; se(Concessionaria = 2; Altura_SABESP; se(Concessionaria = 3; Base_nicho_COPASA + max(Altura_acima_eixo + Largura/2 + 2*Folga_vertical; " + CONCESSIONARIAS[2].nichoMinA + "); se(Altura_DMAE > 0; se(Altura_DMAE = 0.8; Base_abrigo_DMAE + max(Altura_acima_eixo + Largura/2 + 2*Folga_vertical; Nicho_min_altura); Altura_DMAE); Base_abrigo_DMAE + max(Altura_acima_eixo + Largura/2 + 2*Folga_vertical; Nicho_min_altura)))))"),
      P("Altura_topo_abrigo", "comprimento", 0, C, "ALTURA DO TOPO DO ABRIGO sobre o piso/calçada (m): a digitada em Altura_manual, ou a da concessionária", "instancia", "se(Altura_manual > 0; Altura_manual; Altura_concessionaria)"),
      P("Nicho_min_largura", "comprimento", 0, C, "Largura mínima do nicho da concessionária (COPASA 0,60 m)", "instancia", minNicho("nichoMinL", "L")),
      P("Nicho_min_altura", "comprimento", 0, C, "Altura mínima do nicho da concessionária (COPASA 0,50 m)", "instancia", minNicho("nichoMinA", "A")),
      P("Nicho_largura", "comprimento", 0, C, "Largura do vão (nicho/abrigo) cortado na parede", "instancia", "max(Kit_comprimento + 2*Folga_lateral; Nicho_min_largura)"),
      P("Nicho_altura", "comprimento", 0, C, "Altura do vão", "instancia", "max(Altura_acima_eixo + Largura/2 + 2*Folga_vertical; Nicho_min_altura)"),
      P("Peitoril", "comprimento", 0, C, "Cota da base do vão sobre o piso", "instancia", "Altura_topo_abrigo - Nicho_altura"),
      P("Nicho_min_profundidade", "comprimento", 0, C, "Profundidade mínima do nicho da concessionária (COPASA 0,12 m)", "instancia", minNicho("nichoMinP", "P")),
      P("Prof_calc", "comprimento", 0, C, "Profundidade do nicho que o corpo pede (limitada à parede)", "instancia", "min(Espessura_parede; max(Nicho_min_profundidade; Largura + 2*Folga_profundidade))"),
      P("Fundo", "comprimento", 0, C, "Espessura de parede que FICA atrás do nicho (0 = o abrigo atravessa a parede)", "instancia", "se(Parede_curva; 0; se(Espessura_parede - Prof_calc < Fundo_min; 0; Espessura_parede - Prof_calc))"),
      P("Profundidade_nicho", "comprimento", 0, C, "Profundidade do nicho a partir da face da frente", "instancia", "Espessura_parede - Fundo"),
      P("Z_eixo", "comprimento", 0, C, "Posição do eixo do tubo na espessura da parede: meio do nicho", "instancia", "Fundo/2"),
      P("Y_eixo", "comprimento", 0, C, "Altura do EIXO do hidrômetro sobre o piso: o conjunto (do fundo do corpo ao topo da relojoaria) CENTRADO no nicho", "instancia", "Peitoril + Nicho_altura/2 - (Altura_acima_eixo - Largura/2)/2"),
      P("R_tubo", "comprimento", 0, C, "Raio do tubo", "instancia", "DN_agua/2000"),
      P("Material", "material", "Latão", "Materiais", "Material de aparência")
    ];
  }
  function cil(id, nome, eixo, x, y, z, raio, altura, mat, vis) {
    var s = { id: id, nome: nome, forma: "cilindro", eixo: eixo, x: x, y: y, z: z, raio: raio, altura: altura, material: mat || "Material" };
    if (vis) s.visivel = vis; return s;
  }
  /* sólido de REVOLUÇÃO (perfil [[raio, altura]…] em fórmula, girado no eixo): o corpo em fuso, o copo, o anel e a porca do hidrômetro de verdade */
  function rev(id, nome, eixo, x, y, z, perfil, mat, vis, seg) {
    var s = { id: id, nome: nome, forma: "revolucao", eixo: eixo, x: x, y: y, z: z, perfil: perfil, material: mat || "Material", segmentos: seg || 16 };
    if (vis) s.visivel = vis; return s;
  }
  /* registro de ESFERA: corpo com o bojo da esfera e as duas pontas sextavadas, pescoço, haste e a alavanca vermelha deitada no sentido do tubo (aberto).
     Os ids são os do registro antigo (castelo, haste, volante) para nada que já os procura quebrar. */
  function registro(lado, nome, x0, comp, vis) {
    var xm = x0 + " + " + comp + "/2", topo = "Y_eixo + R_tubo*1.75 + 0.006";
    return [
      rev("registro_" + lado, "Registro de esfera (" + nome + ")", "x", x0, "Y_eixo", "Z_eixo", [["R_tubo*1.45", "0"], ["R_tubo*1.45", comp + "*0.2"], ["R_tubo*1.2", comp + "*0.22"], ["R_tubo*1.75", comp + "*0.38"], ["R_tubo*1.75", comp + "*0.62"], ["R_tubo*1.2", comp + "*0.78"], ["R_tubo*1.45", comp + "*0.8"], ["R_tubo*1.45", comp]], "Latão", vis, 16),
      cil("castelo_" + lado, "Pescoço do registro (" + nome + ")", "y", xm, "Y_eixo", "Z_eixo", "R_tubo*0.8", "R_tubo*1.75 + 0.006", "Latão", vis),
      cil("haste_" + lado, "Haste do registro (" + nome + ")", "y", xm, topo, "Z_eixo", "0.004", "0.01", "Metal cromado", vis),
      bloco("volante_" + lado, "Alavanca do registro (" + nome + ")", xm + " + " + comp + "*0.42", topo + " + 0.008", "Z_eixo", comp + "*1.05", "0.005", "R_tubo*1.1", "Vermelho", vis)
    ];
  }
  function bloco(id, nome, x, y, z, dx, dy, dz, mat, vis) {
    var s = { id: id, nome: nome, forma: "caixa", x: x, y: y, z: z, dx: dx, dy: dy, dz: dz, material: mat || "Material" };
    if (vis) s.visivel = vis; return s;
  }
  function porca(id, nome, x, seg, vis) { var c = String(r4(1 / Math.cos(Math.PI / seg))), r = "Porca_chave/2*" + c; return rev(id, nome, "x", x, "Y_eixo", "Z_eixo", [[r + "*0.93", "0"], [r, "Porca_comprimento*0.12"], [r, "Porca_comprimento*0.88"], [r + "*0.93", "Porca_comprimento"]], "Latão", vis, seg); }
  function solidos() {
    var RO = "se(Com_tubete; se(Flange_diametro > 0; 0; 1); 0)", SEX = "se(Com_tubete; se(Flange_diametro > 0; 0; se(DN_nominal = 40; 0; 1)); 0)", OIT = "se(Com_tubete; se(Flange_diametro > 0; 0; se(DN_nominal = 40; 1; 0)); 0)";
    var CAV = "se(Com_cavalete; 1; 0)", FL = "se(Flange_diametro > 0; 1; 0)", ABE = "se(Tampa_relojoaria_aberta; 1; 0)", FEC = "se(Tampa_relojoaria_aberta; 0; 1)", xPe = "X_hid - Porca_comprimento + Rosca_comprimento", xPs = "X_tub2 - Rosca_comprimento", H = "Altura_acima_eixo";
    var FC = "se(Desenho = 2; 0.36; 0.45)", FA = "se(Desenho = 3; 0.86; se(Desenho = 4; 0.84; 1))", FH = "se(Desenho = 2; 1.24; se(Desenho = 3; 0.68; se(Desenho = 4; 0.6; 1)))";
    /* a curva do joelho: meia-volta girada, para a ponta não sair cortada reta */
    function curva(id, nome, x) {
      var P0 = [], n = 6, i, a;
      for (i = 0; i <= n; i++) { a = Math.PI * i / n; P0.push(["R_tubo*1.3*" + r4(Math.max(0.02, Math.sin(a))), "R_tubo*1.3*" + r4(1 - Math.cos(a))]); }
      return rev(id, nome, "y", x, "Y_eixo - R_tubo*1.3", "Z_eixo", P0, "PVC", CAV, 12);
    }
    function parede(o) { o.naParede = true; return o; }   /* a prumada do cavalete é embutida: fica fora do volume de obstáculo do traçado */
    return [
      rev("tubo_hid", "Carcaça do hidrômetro (pontas roscadas e fuso)", "x", "X_hid", "Y_eixo", "Z_eixo", [["Rosca_diametro/2", "0"], ["Rosca_diametro/2", "Rosca_comprimento"], ["Rosca_diametro/2*0.86", "Rosca_comprimento + 0.002"], ["max(Abaixo*0.86; Rosca_diametro/2*0.9)", "Comprimento/2"],
        ["Rosca_diametro/2*0.86", "Comprimento - Rosca_comprimento - 0.002"], ["Rosca_diametro/2", "Comprimento - Rosca_comprimento"], ["Rosca_diametro/2", "Comprimento"]], "Material"),
      /* as QUATRO formas saem dos mesmos sólidos (ids iguais): o que muda é o raio e a altura, para o projeto salvo e o quantitativo não perceberem */
      rev("corpo", "Copo da carcaça (câmara de medição)", "y", "Xc", "Y_eixo - Abaixo", "Z_eixo", [["Largura*0.2", "0"], ["Largura*" + FC + "*0.74", "Abaixo*0.12"], ["Largura*" + FC + "*0.92", "Abaixo*0.55"], ["Largura*" + FC + "*0.98", "Abaixo"], ["Largura*" + FC, "Abaixo + " + H + "*se(Desenho = 4; 0.5; 0.28)"]], "Material", "", 24),
      rev("anel", "Caixa da relojoaria (proteção preta)", "y", "Xc", "Y_eixo + " + H + "*se(Desenho = 2; 0.12; se(Desenho = 3; 0.4; se(Desenho = 4; 0.45; 0.24)))", "Z_eixo",
        [["Largura/2*" + FA, "0"], ["Largura/2*" + FA, H + "*0.14*" + FH], ["Largura*0.47*" + FA, H + "*0.16*" + FH], ["Largura*0.47*" + FA, H + "*0.3*" + FH], ["Largura*0.42*" + FA, H + "*0.33*" + FH], ["Largura*0.42*" + FA, H + "*0.5*" + FH]], "Preto", "", 24),
      rev("topo_latao", "Aro de fechamento oitavado", "y", "Xc", "Y_eixo + " + H + "*se(Desenho = 4; 0.34; 0.2)", "Z_eixo", [["Largura/2", "0"], ["Largura/2", H + "*0.16"], ["Largura*0.45", H + "*0.2"], ["Largura*0.45", H + "*0.23"]], "Latão", "se(Desenho = 3; 1; se(Desenho = 4; 1; 0))", 8),
      cil("parafuso_1", "Parafuso do aro", "y", "Xc - Largura*0.3", "Y_eixo + " + H + "*se(Desenho = 4; 0.57; 0.43)", "Z_eixo - Largura*0.3", "0.0045", "0.005", "Metal cromado", "se(Desenho = 3; 1; se(Desenho = 4; 1; 0))"),
      cil("parafuso_2", "Parafuso do aro", "y", "Xc + Largura*0.3", "Y_eixo + " + H + "*se(Desenho = 4; 0.57; 0.43)", "Z_eixo - Largura*0.3", "0.0045", "0.005", "Metal cromado", "se(Desenho = 3; 1; se(Desenho = 4; 1; 0))"),
      cil("parafuso_3", "Parafuso do aro", "y", "Xc + Largura*0.3", "Y_eixo + " + H + "*se(Desenho = 4; 0.57; 0.43)", "Z_eixo + Largura*0.3", "0.0045", "0.005", "Metal cromado", "se(Desenho = 3; 1; se(Desenho = 4; 1; 0))"),
      cil("parafuso_4", "Parafuso do aro", "y", "Xc - Largura*0.3", "Y_eixo + " + H + "*se(Desenho = 4; 0.57; 0.43)", "Z_eixo + Largura*0.3", "0.0045", "0.005", "Metal cromado", "se(Desenho = 3; 1; se(Desenho = 4; 1; 0))"),
      bloco("base", "Base de apoio da carcaça", "Xc", "Y_eixo - Abaixo", "Z_eixo", "Comprimento*0.42", "Abaixo*0.45", "Largura*0.56", "Material", "se(Desenho = 2; 1; 0)"),
      cil("relojoaria", "Relojoaria (mostrador)", "y", "Xc", "Y_eixo + " + H + "*0.7", "Z_eixo", "Largura*0.38", H + "*0.12", "Branco"),
      rev("tampa_rel", "Tampa da relojoaria (fechada)", "y", "Xc", "Y_eixo + " + H + "*0.82", "Z_eixo", [["Largura*0.42", "0"], ["Largura*0.42", H + "*0.13"], ["Largura*0.38", H + "*0.18"]], "Preto", FEC),
      cil("tampa_rel_ab", "Tampa da relojoaria (aberta)", "z", "Xc", "Y_eixo + max(" + H + "; se(Altura_tampa_aberta > " + H + " + Abaixo; Altura_tampa_aberta; " + H + " + Largura*0.6)) - Largura*0.42", "Z_eixo - Largura*0.42", "Largura*0.42", "0.006", "Preto", ABE),
      /* mostrador: a janela dos roletes (m³ inteiros em preto, frações em vermelho), os dois relógios e a cúpula de vidro — acabamento de representação, a ficha não cota */
      bloco("roletes", "Janela dos roletes", "Xc - Largura*0.04", "Y_eixo + " + H + "*0.82", "Z_eixo - Largura*0.13", "Largura*0.34", "0.0008", "Largura*0.11", "Preto", ABE),
      bloco("roletes_frac", "Roletes das frações", "Xc + Largura*0.18", "Y_eixo + " + H + "*0.82", "Z_eixo - Largura*0.13", "Largura*0.09", "0.001", "Largura*0.11", "Vermelho", ABE),
      cil("relogio_1", "Relógio das frações", "y", "Xc - Largura*0.14", "Y_eixo + " + H + "*0.82", "Z_eixo + Largura*0.13", "Largura*0.085", "0.0006", "Metal cromado", ABE),
      cil("relogio_2", "Relógio das frações", "y", "Xc + Largura*0.14", "Y_eixo + " + H + "*0.82", "Z_eixo + Largura*0.13", "Largura*0.085", "0.0006", "Metal cromado", ABE),
      bloco("ponteiro_1", "Ponteiro", "Xc - Largura*0.14", "Y_eixo + " + H + "*0.82", "Z_eixo + Largura*0.105", "Largura*0.016", "0.0014", "Largura*0.085", "Vermelho", ABE),
      bloco("ponteiro_2", "Ponteiro", "Xc + Largura*0.165", "Y_eixo + " + H + "*0.82", "Z_eixo + Largura*0.13", "Largura*0.08", "0.0014", "Largura*0.016", "Vermelho", ABE),
      rev("cupula", "Cúpula de vidro da relojoaria", "y", "Xc", "Y_eixo + " + H + "*0.84", "Z_eixo", [["Largura*0.37", "0"], ["Largura*0.34", H + "*0.05"], ["Largura*0.2", H + "*0.09"]], "Lente cristal", ABE, 24),
      cil("dobradica", "Dobradiça da tampa", "x", "Xc - Largura*0.14", "Y_eixo + " + H + "*0.83", "Z_eixo - Largura*0.42", "0.0035", "Largura*0.28", "Preto"),
      cil("lacre_fio", "Fio do lacre", "y", "X_tub2 + Porca_comprimento*0.3", "Y_eixo - Porca_chave/2 - 0.008", "Z_eixo + Porca_chave*0.35", "0.0008", "0.012", "Metal cromado", SEX),
      bloco("lacre", "Lacre da união", "X_tub2 + Porca_comprimento*0.3", "Y_eixo - Porca_chave/2 - 0.017", "Z_eixo + Porca_chave*0.35", "0.009", "0.01", "0.004", "Anilha verde", SEX),
      { id: "seta", nome: "Seta do sentido do fluxo (na carcaça)", forma: "extrusao", plano: "frente", x: "Xc", y: "Y_eixo", z: "Z_eixo + Largura*" + FC + "*0.97", altura: "0.0015", material: "Preto",
        contorno: [["-Largura*0.16", "-Largura*0.025"], ["Largura*0.04", "-Largura*0.025"], ["Largura*0.04", "-Largura*0.07"], ["Largura*0.17", "0"], ["Largura*0.04", "Largura*0.07"], ["Largura*0.04", "Largura*0.025"], ["-Largura*0.16", "Largura*0.025"]] },
      cil("flange_e", "Flange (entrada)", "x", "X_hid", "Y_eixo", "Z_eixo", "max(Flange_diametro; 0.01)/2", "Flange_espessura", "Material", FL), cil("flange_s", "Flange (saída)", "x", "X_tub2 - Flange_espessura", "Y_eixo", "Z_eixo", "max(Flange_diametro; 0.01)/2", "Flange_espessura", "Material", FL),
      cil("tubete_e", "Tubete (entrada)", "x", "X_hid - A_tub", "Y_eixo", "Z_eixo", "Tubete_diametro_ext/2", "A_tub", "Latão", "se(Com_tubete; 1; 0)"), cil("tubete_s", "Tubete (saída)", "x", "X_tub2", "Y_eixo", "Z_eixo", "Tubete_diametro_ext/2", "A_tub", "Latão", "se(Com_tubete; 1; 0)"),
      porca("porca_e", "Porca sextavada (entrada)", xPe, 6, SEX), porca("porca_s", "Porca sextavada (saída)", xPs, 6, SEX), porca("porca8_e", "Porca oitavada (entrada)", xPe, 8, OIT), porca("porca8_s", "Porca oitavada (saída)", xPs, 8, OIT)
    ].concat(registro("e", "entrada", "X0 + A_joe", "A_reg_e", "se(Com_registro_entrada; 1; 0)"), [
      rev("retencao", "Válvula de retenção", "x", "X_ret", "Y_eixo", "Z_eixo", [["R_tubo*1.4", "0"], ["R_tubo*1.4", "A_ret*0.22"], ["R_tubo*1.7", "A_ret*0.35"], ["R_tubo*1.7", "A_ret*0.65"], ["R_tubo*1.4", "A_ret*0.78"], ["R_tubo*1.4", "A_ret"]], "Latão", "se(Com_retencao; 1; 0)", 24)
    ], registro("s", "saída", "X_reg_s", "A_reg_s", "se(Com_registro_saida; 1; 0)"), [
      cil("joelho_e", "Joelho 90° (entrada)", "x", "X0", "Y_eixo", "Z_eixo", "R_tubo*1.3", "Comprimento_joelho", "PVC", CAV), curva("joelhoc_e", "Joelho 90° (entrada, curva)", "X0"), parede(cil("joelhov_e", "Joelho 90° (entrada, bolsa de baixo)", "y", "X0", "Y_eixo - Comprimento_joelho", "Z_eixo", "R_tubo*1.3", "Comprimento_joelho", "PVC", CAV)),
      cil("joelho_s", "Joelho 90° (saída)", "x", "-X0 - Comprimento_joelho", "Y_eixo", "Z_eixo", "R_tubo*1.3", "Comprimento_joelho", "PVC", CAV), curva("joelhoc_s", "Joelho 90° (saída, curva)", "-X0"), parede(cil("joelhov_s", "Joelho 90° (saída, bolsa de baixo)", "y", "-X0", "Y_eixo - Comprimento_joelho", "Z_eixo", "R_tubo*1.3", "Comprimento_joelho", "PVC", CAV)),
      parede(cil("prumada_e", "Prumada do cavalete (entrada, sobe do piso)", "y", "X0", "0", "Z_eixo", "R_tubo", "Y_eixo", "PVC", CAV)), parede(cil("prumada_s", "Prumada do cavalete (saída, desce ao piso)", "y", "-X0", "0", "Z_eixo", "R_tubo", "Y_eixo", "PVC", CAV)),
      { id: "soleira", nome: "Soleira do abrigo", forma: "caixa", x: "0", y: "Peitoril", z: "Z_eixo", dx: "Nicho_largura", dy: "0.02", dz: "Profundidade_nicho", material: "Concreto" },
      { id: "tampa", nome: "Tampa do abrigo", forma: "caixa", x: "0", y: "Peitoril", z: "Espessura_parede/2 - 0.01", dx: "Nicho_largura", dy: "Nicho_altura", dz: "0.004", material: "Inox", visivel: "se(Com_tampa; 1; 0)" }
    ]);
  }
  /* `solda`: as pontas do kit são tubo e registro soldáveis (PVC colado): o tubo da rede cola direto, sem peça de rosca. Sem isto a lista de material pedia "Peça de ligação do ponto de
     água" nas duas pontas, que não existe na obra (visto no quadro de materiais em 29/12/2026) */
  function conectores() {
    return [
      { id: "entrada", nome: "Entrada (alimentação)", sistema: "agua_fria", dn: "DN_agua", x: "X0", y: "se(Com_cavalete; 0; Y_eixo)", z: "Z_eixo", papel: "entrada", dir: { x: -1, y: 0, z: 0 }, solda: "pvc_soldavel", dirf: { x: "se(Com_cavalete; 0; -1)", y: "se(Com_cavalete; -1; 0)", z: "0" }, origemPos: "desenho", aConferir: "boca na ponta do kit; a posição vem do desenho, não de cota de ficha" },
      { id: "saida", nome: "Saída (distribuição)", sistema: "agua_fria", dn: "DN_agua", x: "-X0", y: "se(Com_cavalete; 0; Y_eixo)", z: "Z_eixo", papel: "saida", dir: { x: 1, y: 0, z: 0 }, solda: "pvc_soldavel", dirf: { x: "se(Com_cavalete; 0; 1)", y: "se(Com_cavalete; -1; 0)", z: "0" }, origemPos: "desenho", aConferir: "boca na ponta do kit; a posição vem do desenho, não de cota de ficha" }
    ];
  }
  function tipos() {
    return MODELOS.map(function (m) {
      var conf = m.conferir.slice(), v = {
        Fabricante: m.fab, Linha: m.principio, Codigo: m.codigo, Descricao_ficha: m.nome, Link_ficha: m.link, Edicao_ficha: m.edicao, Pagina_ficha: m.pag, Pagina_cotas: m.pag,
        Cotas_ficha: "L=" + Math.round(m.L * 1000) + "; G=" + Math.round(m.G * 1000) + "; I=" + Math.round(m.acima * 1000) + (m.tampa ? "; H=" + Math.round(m.tampa * 1000) : "") + (m.C ? "; C=" + Math.round(m.C * 1000) : "") + " mm",
        Principio: m.principio, DN_nominal: m.dn, DN_agua: m.dnAgua, Vazao_nominal_m3h: m.qn, Vazao_maxima_m3h: m.qmax, Comprimento: m.L, Largura: m.G, Altura_acima_eixo: m.acima,
        Altura_tampa_aberta: m.tampa, Comprimento_com_conexoes: m.C, Diametro_tubete: m.dTubete, Sistemas_RA: "agua_fria", A_conferir: conf.length > 0, Conferir: conf.join("; ")
      };
      var nb = NBR[String(m.dn)];
      v.Rosca_diametro = nb.rosca; v.Rosca_comprimento = nb.roscaC; v.Porca_chave = nb.chave; v.Porca_comprimento = nb.porca; v.Tubete_diametro_ext = nb.tubeteD; v.Flange_diametro = nb.flange || 0; if (nb.flangeE) v.Flange_espessura = nb.flangeE;
      /* ⚠ só os modelos NOVOS (FAE) usam o tubete da norma e o cavalete: nos antigos isso mudaria o lugar das bocas e soltaria o tubo de projeto já feito */
      v.Desenho = m.principio === "unijato" ? 2 : m.principio === "volumetrico" ? 4 : /^lao-/.test(m.id) ? 3 : 1;
      if (m.corpo) v.Material = m.corpo;
      conf.push(v.Desenho === 1 ? "Forma do corpo representativa (não foi localizada foto do fabricante); mostrador, lacre, dobradiça e base não são cotados na ficha" : "Mostrador, lacre, dobradiça e parafusos são representação: a ficha não os cota");
      v.A_conferir = true; v.Conferir = conf.join("; ");
      v.Altura_abaixo_eixo = m.abaixo || 0; v.Tubete_ficha = m.tubeteFicha || 0; v.Com_cavalete = !!m.cavalete;
      return { id: "t-" + m.id, nome: m.nome, valores: v, fonte: m.fonte, avisos: [], conferir: conf };
    });
  }
  var CACHE = null;
  function familia() {
    if (CACHE) return copia(CACHE);
    var qtd = function (id, desc, un, q) { return { id: id, descricao: desc, unidade: un, quantidade: q, codigo: "" }; };
    CACHE = {
      id: FAM_ID, nome: "Hidrômetro com abrigo (cavalete)", categoria: "equipamento", hospedagem: "parede", pset: GRUPO, origem: "HidHidrometro", aparelhoPrograma: null,
      descricao: "Hidrômetro residencial/predial (unijato, multijato ou volumétrico) com o kit do cavalete (registro antes, tubete e porca, retenção e registro depois, ligáveis e desligáveis) e o abrigo. " +
        "HOSPEDADO NA PAREDE: ao colocar, o vão do abrigo é aberto e descontado da parede (NICHO PARCIAL: o motor de paredes mantém o fundo atrás do vão e desconta só a profundidade do nicho). Origem = meio do vão, no eixo da parede, no piso; X ao longo da parede (entrada em −X, saída em +X). " +
        "Instalação: hidrômetro na horizontal, seta no sentido do fluxo, visor virado para o passeio, até 1,50 m do alinhamento (Carvalho Júnior, 14ª ed., p. 33). A altura do topo do abrigo (Altura_topo_abrigo) tem padrão de concessionária. [Gerada por HidHidrometro — não editar à mão.]",
      avisos: ["Dimensão sem ficha de fabricante lida está no Conferir de cada tipo: " + pendencias().slice(0, 1)[0], ALTURA.fonte],
      sistemas: ["agua_fria"], parametros: parametros(), tipos: tipos(), solidos: solidos(), conectores: conectores(),
      abertura: { largura: "Nicho_largura", altura: "Nicho_altura", peitoril: "Peitoril", profundidade: "Profundidade_nicho" },   /* NICHO do motor de paredes (BimEdit.vaosNaParede): o fundo e o desconto parcial são dele */
      quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Hidrômetro" },
      servicos: [
        qtd("registro_entrada", "Registro do cavalete (antes do hidrômetro)", "un", "se(Com_registro_entrada; 1; 0)"), qtd("tubete_porca", "Conjunto tubete + porca (união do hidrômetro)", "un", "se(Com_tubete; 2; 0)"),
        qtd("retencao", "Válvula de retenção (depois do hidrômetro)", "un", "se(Com_retencao; 1; 0)"), qtd("registro_saida", "Registro de uso (depois do hidrômetro)", "un", "se(Com_registro_saida; 1; 0)"),
        qtd("abrigo", "Abrigo/caixa do hidrômetro (nicho na parede)", "un", "1"),
        qtd("joelho_cavalete", "Joelho 90° do cavalete", "un", "se(Com_cavalete; 2; 0)"), qtd("tubo_cavalete", "Tubo do cavalete (prumadas de entrada e saída, do piso ao joelho)", "m", "se(Com_cavalete; 2*(Y_eixo - Comprimento_joelho); 0)")
      ]
    };
    return copia(CACHE);
  }

  /* ----------------------------------------------------------------- ALTURA */
  /* null = ok; senão o aviso. `av` = família avaliada (para conferir se o vão cabe sobre o piso). */
  function validarAltura(h, av) {
    var n = Number(h); if (!isFinite(n) || n <= 0) return "Altura do topo do abrigo inválida.";
    var v = av && av.valores || {}, nicho = num(v.Nicho_altura, 0);
    if (nicho > 0 && n < nicho - 1e-9) return "O abrigo (" + nicho.toFixed(2).replace(".", ",") + " m de altura) não cabe com o topo a " + n.toFixed(2).replace(".", ",") + " m do piso: suba o topo ou reduza a folga.";
    var c = concessionaria(Math.round(num(v.Concessionaria, ALTURA.concessionariaPadrao)));
    /* DMAE: o valor de referência é a BASE (0,80); o topo de referência é base + a altura do abrigo desta peça */
    var topoRef = c ? (c.topo != null ? c.topo : (c.base != null ? c.base + nicho : null)) : null;
    if (c && topoRef != null && !oficialPara(c, v) && Math.abs(n - topoRef) < 1e-9) return c.nome + " — " + (c.oficial ? "fora do escopo documentado (" + c.escopoTxt + "), pendente de confirmação: " : "pendente de confirmação: ") + c.fonte;
    if (n < ALTURA.min - 1e-9 || n > ALTURA.max + 1e-9) return "Topo do abrigo a " + n.toFixed(2).replace(".", ",") + " m: fora do que o padrão de concessionária prevê; confirme na sua concessionária.";
    return null;
  }

  /* NICHO: null = ok; senão o aviso. COPASA exige nicho de no mínimo 12 cm de profundidade (cartilha v6 out/2022, p. 5): parede mais fina não comporta. */
  function validarNicho(av) {
    var v = av && av.valores || {}, E = num(v.Espessura_parede, 0), mn = num(v.Nicho_min_profundidade, 0);
    if (mn > 0 && E > 0 && E < mn - 1e-9) return "Parede de " + br(E) + " m não comporta o nicho mínimo de " + br(mn) + " m da concessionária (" + rotuloConcessionaria(v) + "): o abrigo atravessa a parede.";
    if (v.Parede_curva) return "Parede curva: o motor de paredes não faz nicho em curva — o abrigo atravessa a parede, sem fundo.";
    /* sem fundo = o abrigo atravessa: diz o MOTIVO (o corpo não cabe, ou sobra menos que o fundo mínimo) */
    if (E > 0 && num(v.Fundo, 0) <= 0) {
      var corpo = num(v.Largura, 0), folga = num(v.Folga_profundidade, 0), precisa = corpo + 2 * folga, minF = num(v.Fundo_min, 0);
      if (corpo > E + 1e-9) return "O corpo do hidrômetro (" + br(corpo) + " m) é maior que a parede (" + br(E) + " m): o abrigo atravessa e o corpo sai pelas faces — use parede mais grossa ou um abrigo saliente.";
      if (precisa > E + 1e-9) return "Corpo + folgas de " + br(folga) + " m dos dois lados pedem " + br(precisa) + " m de profundidade e a parede tem " + br(E) + " m: o abrigo atravessa a parede.";
      /* ⚠ 21/12/2026 (Codex, rodada 2): a sobra é parede − a profundidade que o modelo REALMENTE pede (Prof_calc, que já leva o mínimo da concessionária), não parede − (corpo + folgas):
         COPASA DN20 em parede de 14 cm pede 12 cm e sobra 2 cm; o texto dizia "0,03 m é menor que 0,03 m". E em 3 casas, para a sobra e o mínimo não saírem iguais por arredondamento. */
      var pede = v.Prof_calc != null ? num(v.Prof_calc, 0) : Math.max(precisa, mn);
      return "A sobra de fundo (" + br3(E - pede) + " m: parede " + br3(E) + " − profundidade pedida " + br3(pede) + ") é menor que o fundo mínimo (" + br3(minF) + " m): o abrigo atravessa a parede, sem fundo.";
    }
    return null;
  }

  /* "DMAE Uberlândia — pendente de confirmação" / "SABESP (NTS 165 rev. 05)" … : o que a prancha e a tabela mostram ao lado da altura. */
  function rotuloConcessionaria(v) {
    var c = concessionaria(Math.round(num(v && v.Concessionaria, ALTURA.concessionariaPadrao)));
    if (!c) return "";
    if (c.id === 4) return c.nome + " — Carvalho Júnior, 14ª ed., p. 33; altura da base a confirmar na concessionária";
    return oficialPara(c, v) ? c.nome : c.nome + (c.oficial ? " — fora do escopo documentado (" + c.escopoTxt + "): pendente de confirmação" : (c.base != null && c.topo == null ? " — pendente de confirmação (fontes secundárias: apostila DMAE-MG OP-091JL-26 e Scribd Cavalete Padrão DMAE Classe II e III; " + br(c.base) + " m do piso até a BASE do abrigo)" : " — pendente de confirmação"));
  }

  /* ----------------------------------------------------------------- VISTAS (do modelo avaliado; metros, y PARA CIMA nas vistas verticais) */
  /* contorno de uma peça de revolução: na vista de LADO, a maior meia-largura de cada nível do eixo (o degrau do anel e o fuso aparecem; o casco convexo os apagava); vista de TOPO = casco convexo */
  function silhueta(pts, plano, id) {
    var eixoX = id === "tubo_hid" || /^(porca|registro|retencao)/.test(id), lado = plano === "xy" || (plano === "xz" && eixoX) || (plano === "zy" && !eixoX);
    if (!lado) return casco(pts);
    var ie = eixoX ? 0 : 1, ir = 1 - ie, niv = {}, ord = [];
    pts.forEach(function (p) { var k = String(r4(p[ie])); if (!niv[k]) { niv[k] = { e: p[ie], a: Infinity, b: -Infinity }; ord.push(niv[k]); } niv[k].a = Math.min(niv[k].a, p[ir]); niv[k].b = Math.max(niv[k].b, p[ir]); });
    ord.sort(function (p, q) { return p.e - q.e; });
    function pt(e, r) { return ie === 0 ? [e, r] : [r, e]; }
    return ord.map(function (n) { return pt(n.e, n.b); }).concat(ord.slice().reverse().map(function (n) { return pt(n.e, n.a); }));
  }
  function casco(pts) {
    var p = pts.slice().sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    function cr(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
    function meia(l) { var h = []; l.forEach(function (q) { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], q) <= 1e-12) h.pop(); h.push(q); }); h.pop(); return h; }
    return meia(p).concat(meia(p.slice().reverse()));
  }
  function projeta(av, plano) {   /* sólidos → retângulos/círculos num plano: "xy" (elevação), "xz" (planta), "zy" (corte) */
    var out = [];
    arr(av && av.solidos).forEach(function (s) {
      var id = txt(s.id || s.nome), vidro = /relojoaria/.test(id), cor = /volante/.test(id) ? "volante" : /soleira|fundo/.test(id) ? "concreto" : /anel|tampa_rel/.test(id) ? "preto" : /tampa/.test(id) ? "tampa" : vidro ? "relojoaria" : /corpo|tubo_hid/.test(id) ? "corpo" : /joelho|prumada/.test(id) ? "tubo" : "metal";
      var x0, x1, y0, y1, z0, z1;
      if (s.forma === "cilindro") {
        var r = num(s.raio, 0), h = num(s.altura, 0);
        if (s.eixo === "x") { x0 = s.x; x1 = s.x + h; y0 = s.y - r; y1 = s.y + r; z0 = s.z - r; z1 = s.z + r; }
        else if (s.eixo === "z") { x0 = s.x - r; x1 = s.x + r; y0 = s.y - r; y1 = s.y + r; z0 = s.z; z1 = s.z + h; }
        else { x0 = s.x - r; x1 = s.x + r; y0 = s.y; y1 = s.y + h; z0 = s.z - r; z1 = s.z + r; }
        if (plano === "xz" && s.eixo === "y") { out.push({ k: "circ", x: s.x, y: s.z, r: r, cor: cor, id: id }); return; }
        if (plano === "zy" && s.eixo === "x") { out.push({ k: "circ", x: s.z, y: s.y, r: r, cor: cor, id: id, x0: x0, x1: x1 }); return; }
      } else if (s.forma === "malha") {   /* peça de revolução: o contorno (silhueta) dela na vista */
        var pts = [], xa = Infinity, xb = -Infinity, iv;
        for (iv = 0; iv + 2 < s.v.length; iv += 3) { var px = s.x + s.v[iv], py = s.y + s.v[iv + 1], pz = s.z + s.v[iv + 2]; xa = Math.min(xa, px); xb = Math.max(xb, px); pts.push(plano === "xy" ? [px, py] : plano === "xz" ? [px, pz] : [pz, py]); }
        out.push({ k: "poli", pts: silhueta(pts, plano, id), x0: xa, x1: xb, cor: cor, id: id }); return;
      } else if (s.forma === "caixa") {
        x0 = s.x - s.dx / 2; x1 = s.x + s.dx / 2; y0 = s.y; y1 = s.y + s.dy; z0 = s.z - s.dz / 2; z1 = s.z + s.dz / 2;
      } else return;
      var a = plano === "xy" ? [x0, y0, x1, y1] : plano === "xz" ? [x0, z0, x1, z1] : [z0, y0, z1, y1];
      out.push({ k: "ret", x0: a[0], y0: a[1], x1: a[2], y1: a[3], cor: cor, id: id });
    });
    return out;
  }
  function vistas(av) {
    var v = av && av.valores || {}, E = num(v.Espessura_parede, ALTURA.espessuraParedePadrao), Nl = num(v.Nicho_largura, 0), Na = num(v.Nicho_altura, 0), Pe = num(v.Peitoril, 0), Ye = num(v.Y_eixo, 0), Fu = num(v.Fundo, 0), Ze = num(v.Z_eixo, 0);
    var Kc = num(v.Kit_comprimento, 0), Ht = num(v.Altura_topo_abrigo, 0), ext = 0.15, Wt = Pe + Na + ext, Xm = Nl / 2 + ext, G = num(v.Largura, 0), Lh = num(v.Comprimento, 0), Xh = num(v.X_hid, 0);
    var el = [], pl = [], co = [];
    /* parede em elevação: abaixo do vão, dos dois lados e acima */
    el.push({ k: "ret", x0: -Xm, y0: 0, x1: Xm, y1: Pe, cor: "parede", hach: true }, { k: "ret", x0: -Xm, y0: Pe, x1: -Nl / 2, y1: Pe + Na, cor: "parede", hach: true },
      { k: "ret", x0: Nl / 2, y0: Pe, x1: Xm, y1: Pe + Na, cor: "parede", hach: true }, { k: "ret", x0: -Xm, y0: Pe + Na, x1: Xm, y1: Wt, cor: "parede", hach: true });
    if (Fu > 0) el.push({ k: "ret", x0: -Nl / 2, y0: Pe, x1: Nl / 2, y1: Pe + Na, cor: "fundo" });   /* o fundo do nicho, visto de frente */
    projeta(av, "xy").forEach(function (q) { el.push(q); });
    /* planta: a parede em faixa (espessura) dos dois lados do vão + o corpo + o símbolo */
    pl.push({ k: "ret", x0: -Xm, y0: -E / 2, x1: -Nl / 2, y1: E / 2, cor: "parede", hach: true }, { k: "ret", x0: Nl / 2, y0: -E / 2, x1: Xm, y1: E / 2, cor: "parede", hach: true });
    if (Fu > 0) pl.push({ k: "ret", x0: -Nl / 2, y0: -E / 2, x1: Nl / 2, y1: -E / 2 + Fu, cor: "parede", hach: true });   /* a parede que fica atrás do nicho */
    projeta(av, "xz").forEach(function (q) { pl.push(q); });
    pl.push({ k: "simbolo", x: Xh + Lh / 2, y: Ze, r: G / 2, dir: 1 });
    /* corte transversal pelo eixo do hidrômetro: a parede com o vão (de z = −E/2 a E/2), o piso, o corpo em círculo, a relojoaria */
    co.push({ k: "ret", x0: -E / 2, y0: 0, x1: E / 2, y1: Pe, cor: "parede", hach: true }, { k: "ret", x0: -E / 2, y0: Pe + Na, x1: E / 2, y1: Wt, cor: "parede", hach: true });
    if (Fu > 0) co.push({ k: "ret", x0: -E / 2, y0: Pe, x1: -E / 2 + Fu, y1: Pe + Na, cor: "parede", hach: true });   /* nicho parcial: o fundo fecha o vão atrás */
    projeta(av, "zy").forEach(function (q) { if ((q.k === "circ" || q.k === "poli") && q.x0 != null && !(q.x0 <= Xh + Lh / 2 && q.x1 >= Xh + Lh / 2)) return; co.push(q); });
    var cotas = [
      { vista: "elevacao", t: "v", a: 0, b: Ht, pos: -Xm - 0.05, txt: "TOPO DO ABRIGO " + br(Ht) + " m" }, { vista: "elevacao", t: "v", a: 0, b: Ye, pos: Xm + 0.05, txt: "EIXO " + br(Ye) + " m" },
      { vista: "elevacao", t: "h", a: -Nl / 2, b: Nl / 2, pos: Wt + 0.05, txt: "VÃO " + br(Nl) + " m" }, { vista: "elevacao", t: "v", a: Pe, b: Pe + Na, pos: Nl / 2 + 0.04, txt: "ALT. VÃO " + br(Na) + " m" },
      { vista: "planta", t: "h", a: -Kc / 2, b: Kc / 2, pos: -E / 2 - 0.05, txt: "KIT " + br(Kc) + " m" }, { vista: "corte", t: "v", a: 0, b: Pe, pos: -E / 2 - 0.05, txt: "PEITORIL " + br(Pe) + " m" },
      { vista: "corte", t: "h", a: -E / 2, b: E / 2, pos: Wt + 0.05, txt: "PAREDE " + br(E) + " m" }
    ];
    function bb(l) { var b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }; l.forEach(function (q) { if (q.k === "poli") { q.pts.forEach(function (p) { b.x0 = Math.min(b.x0, p[0]); b.y0 = Math.min(b.y0, p[1]); b.x1 = Math.max(b.x1, p[0]); b.y1 = Math.max(b.y1, p[1]); }); return; } var r = q.k === "circ" || q.k === "simbolo" ? [q.x - q.r, q.y - q.r, q.x + q.r, q.y + q.r] : [q.x0, q.y0, q.x1, q.y1]; b.x0 = Math.min(b.x0, r[0]); b.y0 = Math.min(b.y0, r[1]); b.x1 = Math.max(b.x1, r[2]); b.y1 = Math.max(b.y1, r[3]); }); return b; }
    return { elevacao: { prims: el, caixa: bb(el), sobe: true, titulo: "ELEVAÇÃO (abrigo na parede)" }, planta: { prims: pl, caixa: bb(pl), sobe: false, titulo: "PLANTA" }, corte: { prims: co, caixa: bb(co), sobe: true, titulo: "CORTE (pelo eixo)" },
      cotas: cotas, resumo: { modelo: txt(v.Descricao_ficha), dn: v.DN_nominal, qn: v.Vazao_nominal_m3h, topo: Ht, eixo: Ye, vao: [Nl, Na], peitoril: Pe, kit: Kc } };
  }
  function br3(v) { return (Math.round(num(v, 0) * 1000) / 1000).toFixed(3).replace(".", ","); }   // hid:ok 3 casas no texto (formatação)
  function br(v) { return (Math.round(num(v, 0) * 100) / 100).toFixed(2).replace(".", ","); }   // hid:ok 2 casas no texto (formatação)

  /* SÍMBOLO DE PLANTA: o círculo do medidor com o TRIÂNGULO no sentido do fluxo (entrada → saída = +X da família) e o eixo do tubo. Mundo: [[p, p], …]. */
  /* SÍMBOLO DE PLANTA (21/12/2026): círculo com a letra H (sigla de hidrômetro) e os dois tocos do tubo que entram e saem. Fontes (lidas): Apostila de Desenho de
     Instalações Hidráulicas Prediais, UFRJ (Prof. R. M. Corrêa) — legenda "H - hidrômetro" e o hidrômetro desenhado entre os registros do cavalete; projeto hidrossanitário
     Águas Lindas de Goiás (legenda "HIDRÔMETRO", losango de dois triângulos); projeto COFFITO (legenda "HIDRÔMETRO - cavalete 3/4"" só em texto). A norma NÃO desenha o símbolo:
     a legenda de cada projeto o define. O triângulo no sentido do fluxo (pedido inicial) não aparece em nenhuma dessas fontes: fica desligado em SIMBOLO.seta. */
  var SIMBOLO = { letra: "H", seta: false };
  /* a letra H em segmentos [x1, y1, x2, y2] centrada em (cx, cy), cabendo num círculo de raio r */
  function glifoH(cx, cy, r) {
    var a = r * 0.32, b = r * 0.5;
    return [[cx - a, cy - b, cx - a, cy + b], [cx + a, cy - b, cx + a, cy + b], [cx - a, cy, cx + a, cy]];
  }
  /* o símbolo no plano LOCAL da peça (x ao longo da parede, z para fora): segmentos [[x1, z1], [x2, z2]] */
  function simboloLocal(av) {
    var v = av && av.valores || {}, G = num(v.Largura, 0), Lh = num(v.Comprimento, 0), Xh = num(v.X_hid, 0), N = 24, out = [];   // hid:ok 24 lados do círculo (desenho)
    if (!(G > 0)) return null;
    var r = G * 0.5, cx = Xh + Lh * 0.5, Kc = num(v.Kit_comprimento, Lh), zc = num(v.Z_eixo, 0), i;   // hid:ok metade (desenho)
    var circ = []; for (i = 0; i <= N; i++) { var t = Math.PI * 2 * i / N; circ.push([cx + r * Math.cos(t), zc + r * Math.sin(t)]); }
    for (i = 0; i + 1 < circ.length; i++) out.push([circ[i], circ[i + 1]]);
    glifoH(cx, zc, r).forEach(function (q) { out.push([[q[0], q[1]], [q[2], q[3]]]); });
    if (SIMBOLO.seta) { var a = r * 0.62, tri = [[cx - a * 0.7, zc - a * 0.8], [cx - a * 0.7, zc + a * 0.8], [cx + a * 0.9, zc]]; for (i = 0; i < 3; i++) out.push([tri[i], tri[(i + 1) % 3]]); }   // hid:ok proporções do triângulo (desenho)
    out.push([[-Kc / 2, zc], [cx - r, zc]], [[cx + r, zc], [Kc / 2, zc]]);   /* o tubo atravessando o medidor */
    return out;
  }
  /* mundo (prancha): segmentos 3D na altura do topo do corpo, girados pela instância */
  function simboloPlanta(fi, av) {
    var loc = simboloLocal(av); if (!loc) return null;
    var yT = num(av && av.caixa && av.caixa.y1, num(av && av.valores && av.valores.Largura, 0) + 0.1), co = Math.cos(num(fi.rotY, 0)), si = Math.sin(num(fi.rotY, 0));   // hid:ok folga sobre o corpo se não há caixa
    function Pw(q) { return [fi.x + q[0] * co + q[1] * si, fi.y + yT, fi.z - q[0] * si + q[1] * co]; }
    return loc.map(function (sg) { return [Pw(sg[0]), Pw(sg[1])]; });
  }
  /* tela (planta 2D do BIM): linhas LOCAIS planas [x1, z1, x2, z2, …] — o bim.js gira pela instância, como faz com as linhas de planta das famílias importadas */
  function linhasPlanta(av) {
    var loc = simboloLocal(av); if (!loc) return null;
    var o = []; loc.forEach(function (sg) { o.push(sg[0][0], sg[0][1], sg[1][0], sg[1][1]); });
    /* nicho parcial: a parede que fica atrás do vão (o motor de paredes abre o vão de lado a lado; o fundo é da família) */
    var v = av.valores, Fu = num(v.Fundo, 0), E = num(v.Espessura_parede, 0), Nl = num(v.Nicho_largura, 0);
    if (Fu > 0 && Nl > 0) { var z0 = -E / 2, z1 = -E / 2 + Fu; o.push(-Nl / 2, z0, Nl / 2, z0, Nl / 2, z0, Nl / 2, z1, Nl / 2, z1, -Nl / 2, z1, -Nl / 2, z1, -Nl / 2, z0); }
    return o;
  }
  /* hid:fisica-fim */
  function temNoModelo(estado) { return arr(estado && estado.familias).some(function (f) { return txt(f.famId) === FAM_ID; }); }

  /* ----------------------------------------------------------------- MALHAS (uma por sólido, para o desenho sombreado da prancha: js/hidpecareal.js vista()) */
  var CORES = { "latão": "#c9a24a", "preto": "#2e3035", "branco": "#f6f5f0", "vermelho": "#c22b24", "pvc": "#dcd6c4", "concreto": "#bdbbb5", "inox": "#c6cacf", "metal cromado": "#d8dbdf", "anilha verde": "#2e8b3a", "lente cristal": "#cfe6f5", "azul": "#2c6fbf" };
  var LADOS = 20;   // hid:ok lados do cilindro desenhado
  function malhaSolido(s) {
    var pos = [], idx = [];
    function V(x, y, z) { pos.push(x, y, z); return pos.length / 3 - 1; } // hid:ok três coordenadas por vértice
    function prisma(A, B) {
      var n = A.length, i, j, a = A.map(function (q) { return V(q[0], q[1], q[2]); }), b = B.map(function (q) { return V(q[0], q[1], q[2]); });
      for (i = 1; i + 1 < n; i++) idx.push(a[0], a[i], a[i + 1], b[0], b[i + 1], b[i]);
      for (i = 0; i < n; i++) { j = (i + 1) % n; idx.push(a[i], a[j], b[j], a[i], b[j], b[i]); }
    }
    var x = num(s.x, 0), y = num(s.y, 0), z = num(s.z, 0), i;
    if (s.v && s.f) { for (i = 0; i + 2 < s.v.length; i += 3) V(x + s.v[i], y + s.v[i + 1], z + s.v[i + 2]); idx = s.f.slice(); } // hid:ok três coordenadas por vértice
    else if (s.forma === "caixa") { var hx = s.dx / 2, hz = s.dz / 2, Q = [[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]]; prisma(Q.map(function (q) { return [x + q[0], y, z + q[1]]; }), Q.map(function (q) { return [x + q[0], y + s.dy, z + q[1]]; })); }
    else if (s.forma === "cilindro") {
      var A = [], B = [], h = num(s.altura, 0);
      for (i = 0; i < LADOS; i++) {
        var t = i / LADOS * Math.PI * 2, c = Math.cos(t) * s.raio, d = Math.sin(t) * s.raio;
        if (s.eixo === "x") { A.push([x, y + c, z + d]); B.push([x + h, y + c, z + d]); }
        else if (s.eixo === "z") { A.push([x + c, y + d, z]); B.push([x + c, y + d, z + h]); }
        else { A.push([x + c, y, z + d]); B.push([x + c, y + h, z + d]); }
      }
      prisma(A, B);
    } else if (s.forma === "extrusao") {
      var fr = s.plano === "frente", P0 = s.contorno.map(function (q) { return fr ? [x + q[0], y + q[1], z] : [x + q[0], y, z + q[1]]; });
      prisma(P0, P0.map(function (q) { return fr ? [q[0], q[1], q[2] + s.altura] : [q[0], q[1] + s.altura, q[2]]; }));
    }
    return { pos: pos, idx: idx };
  }
  /* filtro(id) opcional: o detalhe tira a soleira e a tampa do abrigo, que ele desenha junto com a parede */
  function malhas(av, filtro) {
    var out = [];
    arr(av && av.solidos).forEach(function (s) {
      if (filtro && !filtro(txt(s.id))) return;
      var m = malhaSolido(s); if (!m.idx.length) return;
      m.id = txt(s.id); m.material = txt(s.material); m.cor = CORES[m.material.toLowerCase()] || "#d9d9d9"; out.push(m);
    });
    return out;
  }

  var HidHidrometro = { malhas: malhas, FAM_ID: FAM_ID, ALTURA: ALTURA, CONCESSIONARIAS: CONCESSIONARIAS, concessionaria: concessionaria, rotuloConcessionaria: rotuloConcessionaria, KIT: KIT, modelos: modelos, porId: porId, pendencias: pendencias, familia: familia, validarAltura: validarAltura, validarNicho: validarNicho, vistas: vistas, simboloPlanta: simboloPlanta, linhasPlanta: linhasPlanta, simboloLocal: simboloLocal, glifoH: glifoH, SIMBOLO: SIMBOLO, temNoModelo: temNoModelo };
  global.HidHidrometro = HidHidrometro;
  if (typeof module !== "undefined" && module.exports) module.exports = HidHidrometro;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
