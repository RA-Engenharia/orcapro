/* =====================================================================
 * infcontdados.js — DADOS COM FONTE da CONTENÇÃO E TALUDES (INF-10, NativBIM Infra). Motor PURO (ES5, Node-testável).
 * Só guarda: as fontes (documento + página), os rótulos dos métodos, as faixas válidas e a lista do que o PROJETISTA tem de informar.
 * ⚠ NENHUM valor de γ, c', φ', FS mínimo, σ adm ou preço está aqui: faltou → "pendente" (regra do produto). A NBR 11682 e a NBR 16920-1 NÃO estão na biblioteca da RA
 *   (conferido em 06/12/2026: só aparecem CITADAS na NBR 15575-1/-2; a NBR 8044:2018, cópia de consulta, não traz tabela de FS): o FS mínimo é PREMISSA DO PROJETISTA, fonte não conferida.
 * ===================================================================== */
(function (global) {
  "use strict";
  var FONTES = {
    acads: { doc: "ACADS — Giam & Donald (1989), problema 1(a), conforme reproduzido em Rocscience, RS2 Slope Stability Verification Manual, Parte 1, seção 1", pag: "p. 2", obs: "geometria (20,20) (20,25) (30,25) (50,35) (70,35) (70,20); c' 3,0 kPa; φ' 19,6°; γ 20,0 kN/m³; FS de referência (árbitro) 1,00; média de 18 Bishop 0,993" },
    yamagami: { doc: "Yamagami & Ueta (1988), problema 17, conforme Rocscience, RS2 Slope Stability Verification Manual, Parte 4", pag: "p. 40 (geometria) e p. 41 (resultados)", obs: "(0,5) (5,5) (15,10) (25,10), base em y = 0; c' 9,8 kPa; φ' 10°; γ 17,64 kN/m³; Bishop simplificado 1,348; Fellenius/ordinário 1,282" },
    gersc: { doc: "Gerscovich, D. M. S. — Estruturas de Contenção: Empuxos de Terra (FEUERJ/PGECIV, 08/11/2010)", pag: "Rankine p. 15 (seção 2.2) e exemplo p. 19-20; maciço estratificado com N.A. e sobrecarga, exemplo p. 25-26; Coulomb p. 31-36 (p. 35: sem atrito solo-muro, Coulomb = Rankine)", obs: "φ' 10°, c' 10,5 kPa, γ 17,52 kN/m³, H 6,5 m: Ka 0,704, σ(z=0) −17,64 kPa, z0 1,43 m, σ(6,5 m) 62,53 kPa, Ea 158,52 kN/m a 1,69 m da base (desprezando a zona de tração)" },
    gerscLivro: { doc: "Gerscovich, Danziger & Saramago (2016). Contenções: teoria e aplicações em obras. Oficina de Textos", pag: "cap. 6 (muros): amostra pública sem os números dos exemplos 6.1 e 6.2", obs: "usado só para os tipos de muro e para os modos de ruptura (tombamento, deslizamento, capacidade de carga, ruptura global)" },
    fellenius: { doc: "Fellenius, W. (1936). Calculation of the stability of earth dams. 2nd Congress on Large Dams, Washington, v. 4", pag: "página da equação NÃO conferida (obra original não consultada)", obs: "método das fatias ordinário: FS = Σ[c·l + (W·cosα − u·l)·tgφ] / Σ(W·senα)" },
    bishop: { doc: "Bishop, A. W. (1955). The use of the slip circle in the stability analysis of slopes. Géotechnique 5(1)", pag: "página da equação NÃO conferida (obra original não consultada)", obs: "Bishop simplificado: FS = Σ{[c·b + (W − u·b)·tgφ]/mα} / Σ(W·senα), mα = cosα + senα·tgφ/FS" },
    nbr11682: { doc: "ABNT NBR 11682 — Estabilidade de encostas", pag: "NÃO está na biblioteca da RA", obs: "FS mínimo: premissa do projetista, fonte não conferida" },
    nbr16920: { doc: "ABNT NBR 16920-1 — Muros e taludes em solo reforçado, parte 1", pag: "NÃO está na biblioteca da RA", obs: "solo reforçado: pendência (sem a norma não se calcula)" },
    nbr6122: { doc: "ABNT NBR 6122:2022 — Projeto e execução de fundações", pag: "(biblioteca da RA, edição 2022)", obs: "tensão admissível da base do muro: dado do projetista (não calculado aqui)" }
  };
  var METODOS = { fellenius: { nome: "Fellenius (ordinário)", fonte: "fellenius" }, bishop: { nome: "Bishop simplificado", fonte: "bishop" } };
  /* o que o projetista PRECISA informar (campo vazio = pendente) */
  var OBRIGATORIOS_SOLO = ["gamma", "c", "phi"];
  var ROTULO_SOLO = { gamma: "γ (kN/m³)", gsat: "γ saturado (kN/m³)", c: "c' (kPa)", phi: "φ' (°)" };
  var FAIXA = { gamma: [5, 30], gsat: [5, 30], c: [0, 500], phi: [0, 60], ru: [0, 1], q: [0, 2000], fsMin: [1, 10] };
  var GAMMA_AGUA = 9.81;   /* kN/m³ — constante física (g · 1000 kg/m³), não premissa */
  var InfContDados = { VERSAO: 1, FONTES: FONTES, METODOS: METODOS, OBRIGATORIOS_SOLO: OBRIGATORIOS_SOLO, ROTULO_SOLO: ROTULO_SOLO, FAIXA: FAIXA, GAMMA_AGUA: GAMMA_AGUA };
  global.InfContDados = InfContDados;
  if (typeof module !== "undefined" && module.exports) module.exports = InfContDados;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
