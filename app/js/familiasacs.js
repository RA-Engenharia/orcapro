/* =====================================================================
 * familiasacs.js — AS FAMÍLIAS DE ACESSIBILIDADE (Fase 5 das folhas nas normas, 29/12/2026)
 *
 * Já existiam: barra de apoio reta e em L (js/familiasinc.js, acs-barra), bacia e lavatório de catálogo (js/hidfamilias.js; a bacia de
 * 0,43 e 0,45 m e o lavatório de coluna suspensa são de lá, para a água e o esgoto continuarem ligando) e as portas (js/familiasesq.js).
 * Aqui entram: cadeira de rodas (manual e motorizada, vazia ou com pessoa sentada), barra lateral do lavatório, alarme do sanitário,
 * espelho, acessórios, banco articulado, ducha manual, ferragem da porta, placas, piso tátil, vaga, rebaixo de calçada, balcão,
 * bebedouro, plataforma, área de resgate e maca de troca.
 *
 * COMO: a mesma máquina do mobiliário (geometria "mob", js/mobgeo.js). O Símbolo Internacional de Acesso é o MESMO desenho da placa S15 da
 * IT 15 (js/incsimbolos.js), então placa, vaga e folha nunca divergem.
 *
 * ⚠ REGRAS (cada uma por um defeito que ela impede):
 *  1. MEDIDA COM FONTE. Medida_fonte diz o item da norma ou o documento lido; o que não foi lido sai "PENDENTE: conferir" (Medida_pendente).
 *  2. PREÇO: composição SINAPI com preço; senão o MAIOR preço público lido, provisório, com a fonte; sem preço lido, sai SEM preço.
 *  3. A CADEIRA E A PESSOA SÃO AMBIENTAÇÃO: não entram no orçamento (quantitativo.ambientacao, a mesma marca do carro).
 *  4. Peça de parede: origem no piso, na face da parede (Z = 0), frente em +Z.
 * ES5, IIFE, sem DOM.  Teste: node tools/test-acessibilidade.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }
  var FM = dep("FamiliasMob", "./familiasmob.js"), IS = dep("IncSimbolos", "./incsimbolos.js"), Mob = dep("Mob", "./mobgeo.js");
  if (!FM || !IS || !Mob) return;
  var P = FM.P, DATA = "2026-12-29", PI = Math.PI, IDS = [], PEND = "PENDENTE: conferir";
  var N9 = "ABNT NBR 9050:2020 ", N16 = "ABNT NBR 16537:2024 ", CTR = "Resolução Contran 965/2022, Anexo I, ";
  var AZ = "sinalização azul", BR = "sinalização branca", VM = "vermelho", PT = "preto", CR = "metal cromado", INOX = "aço inox", LOU = "louça branca", CONC = "concreto", BORR = "borracha preta", VID = "vidro", PLB = "branco", GALV = "aço galvanizado";
  /* cor das miniaturas; o 3D usa a tabela do js/bim.js (o teste confere que as duas dizem a mesma cor) */
  var NOVAS = { "sinalização azul": "#0b4ea2", "pele clara": "#e3b596", "pele morena": "#b57f58", "pele negra": "#6f4630", "cabelo": "#2b1d16", "piso tátil amarelo": "#e0b11c", "piso tátil preto": "#33353a" };
  Object.keys(NOVAS).forEach(function (k) { FM.CORES[k] = NOVAS[k]; });

  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function f2(v) { return num(v, 0).toFixed(2).replace(".", ","); }
  var PRECO = [
    P("Preco_unitario", "numero", 0, "Catálogo e preço", "R$ por unidade, SEM BDI, só quando o tipo não tem composição SINAPI com preço (provisório = o maior preço público lido)"),
    P("Fonte_preco", "texto", "", "Catálogo e preço", "De onde veio o preço"), P("Data_preco", "texto", "", "Catálogo e preço", "Data da consulta (AAAA-MM-DD)"),
    P("Peca_catalogo", "texto", "", "Catálogo e preço", "Identificador da peça na referência de mercado"), P("Preco_provisorio", "simnao", false, "Catálogo e preço", "Preço provisório: cotar com o fornecedor"),
    P("Motivo_preco", "texto", "", "Catálogo e preço", "Por que o preço é provisório"),
    P("Medida_fonte", "texto", PEND, "Catálogo e preço", "De onde vieram as medidas (documento, item)"), P("Medida_pendente", "simnao", false, "Catálogo e preço", "Medida sem fonte lida: conferir antes de executar"),
    P("Fabricante", "texto", "", "Catálogo e preço", "Fabricante da ficha de onde saíram as medidas (referência: pode ser outro equivalente)"), P("Modelo", "texto", "", "Catálogo e preço", "Modelo da ficha"), P("Link_ficha", "texto", "", "Catálogo e preço", "Endereço da ficha do fabricante")
  ];
  /* AS FICHAS LIDAS (29/12/2026). ⚠ o tamanho sai da ficha; a ALTURA de instalação sai sempre da NBR 9050, nunca do catálogo */
  var FICHA = {
    d100: ["Dellamed", "D100", "63 × 102 × 89 cm, assento a 49 cm (40 × 46 cm), rodas de 59 e 20 cm, 15 kg, até 120 kg", "https://www.araujo.com.br/cadeira-de-rodas-manual-dobravel-dellamed-d100/110342.html"],
    d1000: ["Dellamed", "D1000", "107,5 × 68 × 94,5 cm, assento de 45 cm entre 48 e 52 cm do piso, rodas de 32 e 20 cm, giro de 100 cm", "https://www.drogaraia.com.br/cadeira-de-rodas-motorizada-em-aluminio-dobravel-ate-120-kg-assento-de-45-cm-d1000-dellamed-prata-1451238.html"],
    slim: ["Levevida", "Alarme PCD Slim, sem fio", "acionador de 8 × 6 × 8 cm e sirene de 14 × 8 × 8 cm", "https://www.aecweb.com.br/produto/alarme-pcd-pne-audiovisual-sem-fio-wireless-slim/59272"],
    easy: ["TK Elevator", "Easy, de 2 a 4 m", "cabine de 800 × 1.400 mm, caixa de vidro de 1.340 × 1.620 mm, portas de 800 × 2.000 mm, 275 a 325 kg, última parada com 2,20 m", "https://www.tkelevator.com/media/brasil/on_elevadores_e_escadas/catalogo-easy_plataformas_verticais.pdf"],
    koala: ["Koala Kare", "KB200", "894 mm de largura, 589 mm aberto, superfície a 838 mm do piso", "https://cdn11.bigcommerce.com/s-6en05n3m/content/pdf/kb200_tds.pdf"]
  };
  function fic(k, norma) { return { ficha: FICHA[k], norma: norma || "" }; }
  function T(id, nome, v, m, p, cod) {
    var q = m && m.ficha; if (q) { v.Fabricante = q[0]; v.Modelo = q[1]; v.Link_ficha = q[3]; }
    v.Medida_fonte = q ? (m.norma ? m.norma + "; " : "") + q[0] + " " + q[1] + ": " + q[2] : (m || PEND); v.Medida_pendente = !m;
    var t = { id: id, nome: nome, valores: v };
    if (cod) { t.codigo = cod[0]; t.fonte = cod[1]; }
    else if (p) { v.Preco_unitario = p[0]; v.Fonte_preco = "PROVISÓRIO: maior preço público lido, " + p[1]; v.Data_preco = DATA; v.Peca_catalogo = "ACS-" + id.toUpperCase(); v.Preco_provisorio = true; v.Motivo_preco = p[2] || "sem composição SINAPI com preço: cotar com o fornecedor"; }
    return t;
  }
  function fam(o) {
    var f = FM.def({ id: o.id, nome: o.nome, categoria: o.categoria || "equipamento", descricao: o.descricao, semOrigem: true, centro: o.centro, parametros: o.parametros.concat(PRECO), tipos: o.tipos, gerar: o.gerar, moveis: o.moveis });
    f.descricao = o.descricao; f.disciplina = "acessibilidade"; delete f.previa;
    f.quantitativo = { unidade: o.unidade || "un", quantidade: o.quantidade || "1", codigo: "", fonte: "", descricao: o.quant || o.nome };
    if (o.ambientacao) f.quantitativo.ambientacao = true;
    if (o.avisos) f.avisos = o.avisos;
    IDS.push(o.id); return f;
  }
  var ALT = function (nome, v, d) { return P(nome, "comprimento", v, "Restrições", d, "instancia"); };
  var PAREDE = " Origem no piso, na face da parede; a frente aponta para dentro do ambiente.";

  /* ------------------------------------------------------------ formas que faltavam na máquina do mobiliário */
  var tubo = Mob.tubo, anel = Mob.anel;
  function V(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function nrm(a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function crz(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function dst(a, b) { var d = V(a, b); return Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]); }
  /* tronco do corpo: seções ovais [y, x, z, meia largura, meia profundidade] ligadas em curva */
  function tronco(c, mat, secs, o) {
    o = o || {}; var K = 24, v = [], f = [], S = [], i, j, k, d = o.suave || 4;
    for (i = 0; i + 1 < secs.length; i++) { var a = secs[Math.max(0, i - 1)], b = secs[i], e = secs[i + 1], g = secs[Math.min(secs.length - 1, i + 2)]; for (j = 0; j < d; j++) { var t = j / d; S.push(b.map(function (x, z) { return 0.5 * (2 * x + (e[z] - a[z]) * t + (2 * a[z] - 5 * x + 4 * e[z] - g[z]) * t * t + (3 * x - a[z] - 3 * e[z] + g[z]) * t * t * t); })); } }
    S.push(secs[secs.length - 1]);
    S.forEach(function (s) { for (k = 0; k < K; k++) { var w = k / K * 2 * PI, cx = Math.cos(w), cz = Math.sin(w), m = 2 / (o.n || 2.4); v.push(s[1] + (cx < 0 ? -1 : 1) * Math.pow(Math.abs(cx), m) * Math.max(0.002, s[3]), s[0], s[2] + (cz < 0 ? -1 : 1) * Math.pow(Math.abs(cz), m) * Math.max(0.002, s[4])); } });
    for (i = 0; i + 1 < S.length; i++) for (j = 0; j < K; j++) { var j2 = (j + 1) % K; f.push(i * K + j, (i + 1) * K + j2, i * K + j2, i * K + j, (i + 1) * K + j, (i + 1) * K + j2); }
    var c0 = v.length / 3; v.push(S[0][1], S[0][0], S[0][2]); for (j = 0; j < K; j++) f.push(c0, j, (j + 1) % K);
    var q = S.length - 1, c1 = v.length / 3; v.push(S[q][1], S[q][0], S[q][2]); for (j = 0; j < K; j++) f.push(c1, q * K + (j + 1) % K, q * K + j);
    c._add(mat, v, f, {});
  }
  /* o Símbolo Internacional de Acesso, chapado: na parede (x, y) ou no piso (deitado). L = lado; x0,y0 = canto de baixo à esquerda */
  var CADEIRA = null;
  function pictograma() { if (!CADEIRA) { var z = IS.placa("S15"); CADEIRA = z.prims.slice(0, 4); } return CADEIRA; }
  function polis(prims) { var o = []; prims.forEach(function (p) { if (p.cc) { var a = [], i; for (i = 0; i < 24; i++) a.push([p.cc[0] + p.cc[2] * Math.cos(i / 24 * 2 * PI), p.cc[1] + p.cc[2] * Math.sin(i / 24 * 2 * PI)]); o.push(a); } else if (p.p) o.push(p.p); else if (p.l) IS.pontos({ l: p.l, w: p.w || 0.04 }).forEach(function (q) { if (q.length > 2) o.push(q); }); }); return o; }
  function chapado(c, mat, ps, fn) {
    var v = [], f = [];
    ps.forEach(function (p) { var b = v.length / 3, w = p.map(fn); w.forEach(function (a) { v.push(a[0], a[1], a[2]); }); Mob.orelha(p).forEach(function (t) { var a = p[t[0]], d = p[t[1]], e = p[t[2]], s = (d[0] - a[0]) * (e[1] - a[1]) - (d[1] - a[1]) * (e[0] - a[0]); if (s >= 0) f.push(b + t[0], b + t[1], b + t[2]); else f.push(b + t[0], b + t[2], b + t[1]); }); });
    c._add(mat, v, f, { aberta: true, volume: 0 });
  }
  function caixaSIA(ps) { var b = [9, 9, -9, -9]; ps.forEach(function (p) { p.forEach(function (a) { b[0] = Math.min(b[0], a[0]); b[1] = Math.min(b[1], a[1]); b[2] = Math.max(b[2], a[0]); b[3] = Math.max(b[3], a[1]); }); }); return b; }
  /* poligonais do símbolo dentro de um quadrado de lado 1 (margem de 12 %): a planta e a folha usam as mesmas */
  function siaPolis() { var ps = polis(pictograma()), b = caixaSIA(ps), k = 0.76 / Math.max(b[2] - b[0], b[3] - b[1]), ox = 0.5 - (b[0] + b[2]) / 2 * k, oy = 0.5 - (b[1] + b[3]) / 2 * k; return ps.map(function (p) { return p.map(function (a) { return [ox + a[0] * k, oy + a[1] * k]; }); }); }
  function sia(c, x0, y0, z, L, piso, fundo) {
    if (fundo !== false) { if (piso) c.caixa(AZ, x0 + L / 2, z, y0 - L / 2, L, 0.002, L); else c.caixa(AZ, x0 + L / 2, y0, z + 0.001, L, L, 0.002); }
    chapado(c, BR, siaPolis(), piso ? function (a) { return [x0 + a[0] * L, z + 0.0026, y0 - a[1] * L]; } : function (a) { return [x0 + a[0] * L, y0 + a[1] * L, z + 0.0026]; });
  }
  function escrita(c, mat, x, y, z, h, s, m, piso) {
    var ps = []; IS.tracosTexto(0, 0, h, s, m).forEach(function (t) { IS.pontos(t).forEach(function (p) { if (p.length > 2) ps.push(p); }); });
    chapado(c, mat, ps, piso ? function (a) { return [x + a[0], z, y - a[1]]; } : function (a) { return [x + a[0], y + a[1], z]; });
  }

  /* BRAILLE DE VERDADE: letra → pontos da cela (1 a 3 na coluna da esquerda, 4 a 6 na da direita), alfabeto da grafia da língua portuguesa, com as vogais acentuadas e o ç.
     ⚠ antes os pontos eram um desenho qualquer: placa com Braille que não diz nada engana justamente quem lê com o dedo. Caractere fora da tabela fica em branco. */
  var BRL = { a: "1", b: "12", c: "14", d: "145", e: "15", f: "124", g: "1245", h: "125", i: "24", j: "245", k: "13", l: "123", m: "134", n: "1345", o: "135", p: "1234", q: "12345", r: "1235", s: "234", t: "2345", u: "136", v: "1236", w: "2456", x: "1346", y: "13456", z: "1356",
    "á": "12356", "é": "123456", "í": "34", "ó": "346", "ú": "23456", "â": "16", "ê": "126", "ô": "1456", "ã": "345", "õ": "246", "à": "1246", "ç": "12346" };
  function celas(t) { var o = [], num1 = false; String(t).toLowerCase().split("").forEach(function (q) { if (/[0-9]/.test(q)) { if (!num1) o.push("3456"); num1 = true; o.push(BRL["jabcdefghi".charAt(+q)]); } else { num1 = false; o.push(BRL[q] || ""); } }); return o; }
  function braille(c, t, x, y, z, k) { var L = celas(t), p = 0.0066 * k, d = 0.0027 * k; L.forEach(function (s, i) { s.split("").forEach(function (q) { var n = +q - 1; c.elipsoide(BR, x + (i - (L.length - 1) / 2) * p + (n > 2 ? d / 2 : -d / 2), y + (1 - n % 3) * d, z, 0.001 * k, 0.001 * k, 0.0008, { seg: 6, aneis: 3 }); }); }); }

  /* ------------------------------------------------------------ PESSOA SENTADA
   * Proporções do corpo em fração da estatura; braço resolvido por dois ossos (ombro, cotovelo, mão), então a mão cai SEMPRE no aro, seja qual for a
   * altura da pessoa ou da cadeira. ⚠ A coxa fica acima do assento e o tronco à frente do encosto pela meia espessura do corpo: sem isso a malha atravessa a cadeira. */
  function pessoa(c, o) {
    var H = o.estatura, M = o.sexo !== "mulher", k = H / 1.72, pele = o.pele, rc = (M ? 0.078 : 0.080) * k, yq = o.assento + rc + 0.002, zq = o.encosto + (M ? 0.125 : 0.120) * k, joX = (M ? 0.095 : 0.085) * k;
    var coxa = 0.245 * H, perna = 0.246 * H, zj = zq + coxa, pe = o.pe, camisa = o.camisa, calca = o.calca;
    var yj = yq + 0.004, ombY = yq + 0.288 * H;
    /* tornozelo: no apoio dos pés, à distância da perna; se a perna é curta para o apoio, o pé fica onde a perna alcança */
    var yt = Math.max(pe + 0.075 * k, yj - perna * 0.985), dz = Math.sqrt(Math.max(0.0004, perna * perna - (yj - yt) * (yj - yt))), zt = zj + Math.min(dz, 0.16);
    [-1, 1].forEach(function (s) {
      tubo(c, calca, [[s * joX * 0.95, yq, zq - 0.02 * k], [s * joX, yq + 0.004, zq + coxa * 0.5], [s * joX, yj, zj]], [0.082 * k, 0.074 * k, 0.056 * k], { seg: 16 });
      tubo(c, calca, [[s * joX, yj - 0.004, zj], [s * joX, (yj + yt) / 2 + 0.02, zj + (zt - zj) * 0.42 - 0.008], [s * joX, yt + 0.02, zt]], [0.056 * k, 0.053 * k, 0.036 * k], { seg: 16 });
      /* sapato */
      c.caixaR(o.sapato, s * joX, pe + 0.004, zt + 0.055 * k, 0.092 * k, 0.05 * k, 0.262 * k, 0.022 * k, { k: 3 }); c.elipsoide(o.sapato, s * joX, pe + 0.052 * k, zt + 0.004, 0.046 * k, 0.045 * k, 0.062 * k, { seg: 14 });
    });
    /* quadril, tronco e pescoço */
    c.elipsoide(calca, 0, yq + 0.012, zq + 0.004, 0.172 * k * (M ? 0.98 : 1.03), 0.088 * k, 0.125 * k, { seg: 22 });
    var L = ombY - yq, busto = M ? 0 : 0.012 * k;
    tronco(c, camisa, [[yq + 0.01, 0, zq, 0.158 * k, 0.108 * k], [yq + L * 0.2, 0, zq + 0.004, (M ? 0.152 : 0.14) * k, 0.104 * k], [yq + L * 0.45, 0, zq + 0.004, (M ? 0.158 : 0.136) * k, 0.103 * k], [yq + L * 0.72, 0, zq + 0.008 + busto, (M ? 0.178 : 0.156) * k, 0.11 * k + busto], [yq + L * 0.92, 0, zq + 0.004, (M ? 0.185 : 0.164) * k, 0.092 * k], [ombY + 0.024 * k, 0, zq, 0.105 * k, 0.066 * k], [ombY + 0.05 * k, 0, zq + 0.004, 0.058 * k, 0.055 * k]]);
    tubo(c, pele, [[0, ombY + 0.03 * k, zq + 0.002], [0, ombY + 0.105 * k, zq + 0.014]], [0.052 * k, 0.048 * k], { seg: 16 });
    /* cabeça */
    var yc = ombY + 0.202 * k, zc = zq + 0.026 * k;
    tronco(c, pele, [[yc - 0.112 * k, 0, zc + 0.034 * k, 0.028 * k, 0.03 * k], [yc - 0.092 * k, 0, zc + 0.022 * k, 0.05 * k, 0.062 * k], [yc - 0.04 * k, 0, zc + 0.008 * k, 0.067 * k, 0.086 * k], [yc + 0.02 * k, 0, zc, 0.074 * k, 0.094 * k], [yc + 0.07 * k, 0, zc - 0.004 * k, 0.066 * k, 0.082 * k], [yc + 0.102 * k, 0, zc - 0.006 * k, 0.034 * k, 0.044 * k]], { n: 2.1 });
    c.elipsoide(pele, 0, yc - 0.022 * k, zc + 0.095 * k, 0.012 * k, 0.02 * k, 0.017 * k, { seg: 10 }); [-1, 1].forEach(function (s) { c.elipsoide(pele, s * 0.076 * k, yc - 0.008 * k, zc - 0.006 * k, 0.008 * k, 0.028 * k, 0.017 * k, { seg: 10 }); c.elipsoide("cabelo", s * 0.028 * k, yc + 0.012 * k, zc + 0.086 * k, 0.0085 * k, 0.005 * k, 0.004 * k, { seg: 8 }); });
    if (M) c.elipsoide("cabelo", 0, yc + 0.028 * k, zc - 0.014 * k, 0.083 * k, 0.092 * k, 0.096 * k, { seg: 22, meia: true });
    else { c.elipsoide("cabelo", 0, yc + 0.02 * k, zc - 0.014 * k, 0.086 * k, 0.1 * k, 0.099 * k, { seg: 22, meia: true }); tronco(c, "cabelo", [[yc - 0.17 * k, 0, zc - 0.062 * k, 0.05 * k, 0.018 * k], [yc - 0.1 * k, 0, zc - 0.066 * k, 0.078 * k, 0.03 * k], [yc + 0.0 * k, 0, zc - 0.05 * k, 0.084 * k, 0.05 * k], [yc + 0.05 * k, 0, zc - 0.036 * k, 0.078 * k, 0.05 * k]]); }
    if (!M) c.elipsoide("cabelo", 0, yc + 0.02 * k, zc - 0.03 * k, 0.082 * k, 0.03 * k, 0.082 * k, { seg: 18 }); else c.elipsoide("cabelo", 0, yc + 0.012 * k, zc - 0.036 * k, 0.078 * k, 0.05 * k, 0.074 * k, { seg: 18 });
    /* braços */
    [-1, 1].forEach(function (s) {
      var A = [s * (M ? 0.114 : 0.104) * H, ombY - 0.02 * k, zq], B = [s * o.mao[0], o.mao[1], o.mao[2]], a = 0.186 * H, b = 0.176 * H, d = dst(A, B), i;
      if (d > (a + b) * 0.985) { var w = nrm(V(B, A)); B = [0, 1, 2].map(function (z) { return A[z] + w[z] * (a + b) * 0.985; }); d = (a + b) * 0.985; }
      var u = nrm(V(B, A)), x = (d * d + a * a - b * b) / (2 * d), h = Math.sqrt(Math.max(0, a * a - x * x)), p0 = [s * 0.55, 0.1, -1], dt = p0[0] * u[0] + p0[1] * u[1] + p0[2] * u[2], p = nrm([p0[0] - u[0] * dt, p0[1] - u[1] * dt, p0[2] - u[2] * dt]);
      var E = [0, 1, 2].map(function (z) { return A[z] + u[z] * x + p[z] * h; });
      function em(P1, P2, t) { return [0, 1, 2].map(function (z) { return P1[z] + (P2[z] - P1[z]) * t; }); }
      c.elipsoide(camisa, A[0] - s * 0.022 * k, A[1] + 0.002, A[2], 0.07 * k, 0.058 * k, 0.062 * k, { seg: 18 });
      tubo(c, camisa, [A, em(A, E, 0.55)], [0.05 * k, 0.046 * k], { seg: 14, reto: false }); tubo(c, pele, [em(A, E, 0.5), E], [0.04 * k, 0.035 * k], { seg: 14 });
      tubo(c, pele, [E, em(E, B, 0.35), em(E, B, 0.88)], [0.036 * k, 0.036 * k, 0.024 * k], { seg: 14 });
      c.elipsoide(pele, B[0], B[1], B[2], 0.024 * k, 0.036 * k, 0.046 * k, { seg: 12 }); for (i = 0; i < 1; i++) c.elipsoide(pele, B[0] - s * 0.02 * k, B[1] + 0.012 * k, B[2] + 0.02 * k, 0.012 * k, 0.012 * k, 0.03 * k, { seg: 8 });
    });
    return { topo: yc + 0.12 * k, joelho: yj + 0.056 * k };
  }

  /* ------------------------------------------------------------ CADEIRA DE RODAS (frente em +Z, centro na origem) */
  function cadeira(c, v) {
    var L = num(v.Largura, 0.65), C = num(v.Comprimento, 1.05), hs = num(v.Altura_assento, 0.5), Q = v.Cor_quadro || "azul marinho", TC = v.Cor_assento || "tecido grafite", mot = v.Motorizada === true || v.Motorizada === 1;
    var R = mot ? Math.min(0.16, C * 0.17) : Math.min(0.295, hs * 0.61), r = 0.1, zf = C / 2, zt = -C / 2 + R, xr = L / 2 - 0.028, la = L - (mot ? 0.18 : 0.2), pa = Math.min(0.43, C * 0.41), ze = mot ? -C / 2 + 0.24 : zt + 0.0, hb = num(v.Altura_braco, 0.72), hm = num(v.Altura_manopla, 0.92), tb = 0.0125, xq = la / 2 + 0.012, zc0 = zf - 0.3, pe = 0.11;
    /* assento, encosto e almofada */
    c.caixaR(TC, 0, hs - 0.055, ze + 0.035 + pa / 2, la - 0.01, 0.055, pa, 0.02, { k: 3 });
    var heB = hs + 0.04, heT = hm - (mot ? -0.02 : 0.06); c.caixaR(TC, 0, heB, ze - 0.004, la - 0.012, heT - heB, mot ? 0.05 : 0.026, 0.012, { k: 3 });
    /* quadro dos dois lados */
    [-1, 1].forEach(function (s) {
      var x = s * xq;
      if (mot) { tubo(c, Q, [[x, hs - 0.07, ze - 0.012], [x, hm - 0.02, ze - 0.022]], tb, { seg: 10 }); tubo(c, Q, [[x, hs - 0.07, ze - 0.02], [x, hs - 0.07, ze + pa + 0.03]], tb, { seg: 10 }); }
      else {
        tubo(c, Q, [[x, R * 0.62, zt + 0.0], [x, hs - 0.06, ze - 0.018], [x, hm - 0.03, ze - 0.03], [x, hm, ze - 0.05], [x, hm, ze - 0.115]], tb, { seg: 10, suave: 5 });
        tubo(c, Q, [[x, hs - 0.066, ze - 0.02], [x, hs - 0.066, ze + pa + 0.015], [x, hs - 0.12, ze + pa + 0.05], [x * 0.86, pe + 0.08, zf - 0.17], [x * 0.84, pe + 0.02, zf - 0.13]], tb, { seg: 10, suave: 5 });
        tubo(c, Q, [[x, R * 0.62, zt], [x, R * 0.62, zc0]], tb, { seg: 10 }); tubo(c, Q, [[x, R * 0.62, zc0], [x, hs - 0.066, zc0]], tb, { seg: 10 });
        c.cilH(BORR, x, hm, ze - 0.1, 0.017, 0.1, "z", { seg: 14 });   /* manopla */
        /* freio */
        tubo(c, CR, [[x + s * 0.02, hs - 0.09, zt + R * 0.78], [x + s * 0.025, hs + 0.02, zt + R * 0.92]], 0.006, { seg: 8 }); c.elipsoide(BORR, x + s * 0.025, hs + 0.03, zt + R * 0.94, 0.011, 0.02, 0.011, { seg: 10 });
      }
      /* braço */
      tubo(c, Q, [[x, hs - 0.06, ze + pa - 0.06], [x, hb - 0.03, ze + pa - 0.06], [x, hb - 0.02, ze + pa - 0.09], [x, hb - 0.02, ze + 0.01]], tb * 0.9, { seg: 10, suave: 4 }); c.caixaR(BORR, x, hb - 0.012, ze + pa * 0.5, 0.05, 0.026, pa * 0.72, 0.012, { k: 2 });
      c.caixa(TC, x - s * 0.004, hs - 0.03, ze + pa * 0.43, 0.004, hb - hs, pa * 0.62);   /* protetor de roupa */
      /* apoio de pé: placa por perna */
      c.caixaR(PT, s * la * 0.21, pe - 0.012, zf - 0.085, la * 0.36, 0.012, 0.17, 0.005, { k: 1, rotX: 0 });
      if (mot) tubo(c, Q, [[s * la * 0.3, hs - 0.09, ze + pa + 0.02], [s * la * 0.27, pe, zf - 0.13]], tb, { seg: 10 });
      /* roda dianteira (rodízio) */
      var xc = s * (la / 2 - (mot ? -0.02 : 0.005)), zr = mot ? zf - 0.24 : zc0 + 0.0; anel(c, BORR, xc, r, zr, r - 0.018, 0.018, 24, 8); c.cilH("roda de liga", xc, r, zr, r - 0.022, 0.024, "x", { seg: 20 });
      if (mot) { tubo(c, Q, [[xc, r * 2 + 0.03, zr + 0.02], [s * 0.12, r * 2 + 0.03, zr - 0.1]], tb, { seg: 10 }); }
      [-1, 1].forEach(function (q) { tubo(c, CR, [[xc + q * 0.022, r, zr], [xc + q * 0.02, r * 2 + 0.02, zr + 0.022]], 0.006, { seg: 8 }); }); c.cil(CR, xc, r * 2 + 0.015, zr + 0.022, 0.016, Math.max(0.02, (mot ? 0.04 : R * 0.62 - r * 2 - 0.005)), { seg: 12 });
      /* roda traseira: pneu, aro, raios e aro de impulsão */
      var xw = s * (mot ? xr - 0.02 : xr - 0.012); anel(c, BORR, xw, R, zt, R - (mot ? 0.04 : 0.016), mot ? 0.04 : 0.016, 44, 8);
      if (mot) c.cilH("roda de liga", xw, R, zt, R - 0.06, 0.05, "x", { seg: 24 });
      else {
        anel(c, INOX, xw, R, zt, R - 0.034, 0.009, 44, 8); c.cilH(CR, xw, R, zt, 0.028, 0.06, "x", { seg: 18 });
        for (var i = 0; i < 18; i++) { var a = i / 18 * 2 * PI; tubo(c, CR, [[xw + s * 0.014 * (i % 2 ? 1 : -1), R + Math.sin(a) * 0.02, zt + Math.cos(a) * 0.02], [xw, R + Math.sin(a + 0.2) * (R - 0.036), zt + Math.cos(a + 0.2) * (R - 0.036)]], 0.0016, { seg: 5, reto: true }); }
        anel(c, INOX, s * (L / 2 - 0.009), R, zt, R - 0.045, 0.009, 44, 8); for (var j = 0; j < 6; j++) { var g = j / 6 * 2 * PI; tubo(c, INOX, [[xw, R + Math.sin(g) * (R - 0.036), zt + Math.cos(g) * (R - 0.036)], [s * (L / 2 - 0.009), R + Math.sin(g) * (R - 0.045), zt + Math.cos(g) * (R - 0.045)]], 0.004, { seg: 6, reto: true }); }
      }
    });
    /* travessas */
    if (mot) {
      c.caixaR(PT, 0, 0.12, ze + 0.17, la * 0.72, 0.2, 0.44, 0.03, { k: 3 }); c.caixaR(Q, 0, 0.32, ze + 0.17, la * 0.66, 0.03, 0.4, 0.012, { k: 2 }); c.cil(PT, 0, 0.34, ze + 0.2, 0.045, hs - 0.4, { seg: 18 });
      c.caixaR(PT, xq, hb + 0.012, ze + pa * 0.86, 0.06, 0.03, 0.12, 0.012, { k: 2 }); c.cil(PT, xq, hb + 0.04, ze + pa * 0.88, 0.006, 0.045, { seg: 10 }); c.elipsoide(PT, xq, hb + 0.09, ze + pa * 0.88, 0.014, 0.014, 0.014, { seg: 12 });
    } else {
      [-1, 1].forEach(function (s) { tubo(c, Q, [[-s * (xq - 0.01), R * 0.62 + 0.02, ze + pa * 0.45 + s * 0.012], [s * (xq - 0.01), hs - 0.075, ze + pa * 0.45 + s * 0.012]], tb * 0.85, { seg: 10 }); });
      c.cilH(CR, 0, R, zt, 0.009, 2 * xr - 0.06, "x", { seg: 10 });
    }
    return { R: R, zt: zt, ze: ze, hs: hs, L: L, pe: pe, mot: mot, xq: xq, hb: hb, pa: pa, aro: R - 0.045 };
  }
  var PCAD = [
    P("Largura", "comprimento", 0.63, "Dimensões", "Largura total da cadeira aberta"), P("Comprimento", "comprimento", 1.02, "Dimensões", "Comprimento total, com o apoio dos pés"),
    P("Altura_assento", "comprimento", 0.49, "Dimensões", "Do piso ao topo do assento"), P("Altura_braco", "comprimento", 0.683, "Dimensões", "Do piso ao apoio de braço"), P("Altura_manopla", "comprimento", 0.875, "Dimensões", "Do piso à manopla de quem empurra"),
    P("Motorizada", "simnao", false, "Construção", "Cadeira motorizada, com bateria e comando no braço"), P("Pessoa", "texto", "", "Construção", "vazio, homem ou mulher", "instancia"), P("Estatura", "comprimento", 1.72, "Construção", "Altura da pessoa em pé: o corpo sentado é calculado dela", "instancia"),
    P("Tom_pele", "material", "pele morena", "Materiais", "pele clara, pele morena ou pele negra", "instancia"), P("Cor_quadro", "material", "azul marinho", "Materiais", "Pintura do quadro"), P("Cor_assento", "material", "tecido grafite", "Materiais", "Assento e encosto"),
    P("Modulo_largura", "comprimento", 0.8, "Norma", "Módulo de referência, largura (NBR 9050:2020 4.2.2)"), P("Modulo_comprimento", "comprimento", 1.2, "Norma", "Módulo de referência, comprimento (NBR 9050:2020 4.2.2)")
  ];
  fam({
    id: "acs-cadeira", nome: "Cadeira de rodas", categoria: "equipamento", centro: true, ambientacao: true, parametros: PCAD, quant: "Cadeira de rodas (ambientação, fora do orçamento)",
    descricao: "Cadeira de rodas manual ou motorizada, vazia ou com uma pessoa sentada. Serve para conferir a passagem e para mostrar o uso no 3D. Na planta aparece com o módulo de 0,80 × 1,20 m. Não entra no orçamento. Origem no piso, no centro da cadeira; a frente aponta para a vista frontal.",
    avisos: ["A cadeira tem a medida de um modelo de catálogo. O espaço que o projeto reserva é o módulo de 0,80 × 1,20 m, esse sim lido no item 4.2.2."],
    tipos: [
      T("manual", "Manual, vazia", { Pessoa: "" }, fic("d100")), T("manual-homem", "Manual, com homem", { Pessoa: "homem", Estatura: 1.74 }, fic("d100")), T("manual-mulher", "Manual, com mulher", { Pessoa: "mulher", Estatura: 1.62, Tom_pele: "pele clara", Cor_quadro: "vermelho" }, fic("d100")),
      T("motorizada", "Motorizada, vazia", { Motorizada: true, Largura: 0.68, Comprimento: 1.075, Altura_assento: 0.5, Altura_manopla: 0.945, Altura_braco: 0.74 }, fic("d1000")), T("motorizada-homem", "Motorizada, com homem", { Motorizada: true, Largura: 0.68, Comprimento: 1.075, Altura_assento: 0.5, Altura_manopla: 0.945, Altura_braco: 0.74, Pessoa: "homem", Estatura: 1.78, Tom_pele: "pele negra" }, fic("d1000")),
      T("motorizada-mulher", "Motorizada, com mulher", { Motorizada: true, Largura: 0.68, Comprimento: 1.075, Altura_assento: 0.5, Altura_manopla: 0.945, Altura_braco: 0.74, Pessoa: "mulher", Estatura: 1.6 }, fic("d1000"))
    ],
    gerar: function (c, v) {
      var g = cadeira(c, v), q = String(v.Pessoa || "").toLowerCase(); if (v.Largura > 0.8 || v.Comprimento > 1.2) c.avisos = ["a cadeira de " + f2(v.Largura) + " × " + f2(v.Comprimento) + " m passa do módulo de 0,80 × 1,20 m da NBR 9050"];
      if (q !== "homem" && q !== "mulher") return;
      var a = 0.62 * PI / 2 + 0.35, mao = g.mot ? [g.xq, g.hb + 0.045, g.ze + g.pa * 0.72] : [g.L / 2 - 0.002, g.R + Math.sin(a) * g.aro + 0.02, g.zt + Math.cos(a) * g.aro + 0.01];
      pessoa(c, { sexo: q, estatura: Math.max(1.4, Math.min(2, num(v.Estatura, 1.72))), assento: g.hs, encosto: g.ze + 0.028, pe: g.pe, mao: mao, pele: v.Tom_pele || "pele morena", camisa: q === "homem" ? "tecido azul" : "tecido terracota", calca: q === "homem" ? "tecido grafite" : "azul marinho", sapato: q === "homem" ? "couro caramelo" : "preto" });
    }
  });

  /* ------------------------------------------------------------ BARRA LATERAL DO LAVATÓRIO (em U, sai da parede) */
  fam({
    id: "acs-barra-lav", nome: "Barra lateral do lavatório, em U (NBR 9050)", parametros: [
      P("Comprimento", "comprimento", 0.4, "Dimensões", "Da parede à ponta da barra"), P("Altura_u", "comprimento", 0.24, "Dimensões", "Altura do U"), P("Diametro", "comprimento", 0.032, "Dimensões", "Diâmetro da seção: 30 a 45 mm (NBR 9050 4.6.5)"),
      ALT("Altura_montagem", 0.79, "Do piso à face de cima da barra: 0,78 a 0,80 m (NBR 9050 7.8.1)")],
    descricao: "Barra de apoio em U para os lados do lavatório acessível. Vai uma de cada lado, com a ponta a no máximo 0,20 m da borda da frente do lavatório." + PAREDE, quant: "Barra de apoio lateral do lavatório, em U",
    tipos: [T("u-40", "U de 40 cm", { Comprimento: 0.4 }, N9 + "7.8.1 e 4.6.5; comprimento de catálogo de mercado", [164.74, "CPOS-SP 08/2026 003863 (barra em U para lavatório 24 × 40 cm); ORSE-SE 05/2026 14020 R$ 138,04"]), T("u-30", "U de 30 cm", { Comprimento: 0.3, Altura_u: 0.2 }, N9 + "7.8.1 e 4.6.5; comprimento de catálogo de mercado", [154.74, "CPOS-SP 08/2026 003960 (barra em U para lavatório 20 × 30 cm); ORSE-SE 05/2026 13873 R$ 147,93"])],
    gerar: function (c, v) {
      var C = v.Comprimento, r = v.Diametro / 2, y = num(v.Altura_montagem, 0.79) - r, y0 = y - v.Altura_u + 2 * r, q = 0.05, i, p = [[0, y, 0.004]]; v.Ponta = C;
      p.push([0, y, C - r - q]); for (i = 1; i <= 5; i++) p.push([0, y - q + q * Math.cos(i / 5 * PI / 2), C - r - q + q * Math.sin(i / 5 * PI / 2)]); for (i = 0; i <= 5; i++) p.push([0, y0 + q - q * Math.sin(i / 5 * PI / 2), C - r - q + q * Math.cos(i / 5 * PI / 2)]); p.push([0, y0, 0.004]);
      tubo(c, INOX, p, r, { seg: 16, reto: true }); [y, y0].forEach(function (h) { c.cilH(INOX, 0, h, 0.003, 0.038, 0.006, "z", { seg: 24 }); });
    }
  });
  /* ------------------------------------------------------------ ALARME DO SANITÁRIO */
  fam({
    id: "acs-alarme", nome: "Alarme do sanitário acessível", moveis: false, parametros: [P("Modelo_alarme", "texto", "botao", "Construção", "botao (dentro, a 0,40 m) ou avisador (fora, sobre a porta)"), P("Largura", "comprimento", 0.09, "Dimensões"), P("Altura", "comprimento", 0.12, "Dimensões"), P("Profundidade", "comprimento", 0.04, "Dimensões"), ALT("Altura_montagem", 0.4, "Do piso ao centro do botão: 0,40 m (NBR 9050 5.6.4.1); avisador acima da verga")],
    descricao: "Alarme de emergência do sanitário acessível: botão a 0,40 m do piso, perto da bacia e dentro do boxe, e avisador com som e luz do lado de fora." + PAREDE, quant: "Alarme de emergência do sanitário acessível",
    tipos: [T("avisador", "Avisador com som e luz, do lado de fora (conjunto com o botão)", { Modelo_alarme: "avisador", Largura: 0.08, Altura: 0.14, Profundidade: 0.08, Altura_montagem: 2.3 }, fic("slim", N9 + "5.6.4.1 (existência e altura do botão)"), [551.08, "ORSE-SE 05/2026 11961 (alarme de banheiro PNE com acionador)"]), T("botao", "Botão a 0,40 m (vem no conjunto do avisador)", { Modelo_alarme: "botao", Largura: 0.08, Altura: 0.08, Profundidade: 0.06, Altura_montagem: 0.4 }, fic("slim", N9 + "5.6.4.1 (botão a 0,40 m)"), null)],
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, D = v.Profundidade, y = num(v.Altura_montagem, 0.4) - H / 2;
      if (v.Modelo_alarme === "avisador") { c.caixaR(PLB, 0, y, D * 0.45, L, H, D * 0.9, 0.008, { k: 2 }); c.elipsoide(VM, 0, y + H * 0.7, D * 0.9, L * 0.3, H * 0.2, 0.03, { seg: 18 }); for (var i = 0; i < 4; i++) c.caixa(PT, 0, y + H * 0.14 + i * 0.011, D * 0.9 + 0.0005, L * 0.55, 0.004, 0.001); return; }
      c.caixaR(PLB, 0, y, D * 0.25, L, H, D * 0.5, 0.006, { k: 2 }); c.cilH(VM, 0, y + H * 0.58, D * 0.72, Math.min(L * 0.3, H * 0.28), D * 0.54, "z", { seg: 30 }); c.cilH(BR, 0, y + H * 0.58, D * 0.5, Math.min(L * 0.36, H * 0.34), 0.004, "z", { seg: 26 }); escrita(c, VM, 0, y + H * 0.07, D * 0.5 + 0.001, H * 0.1, "SOS", L * 0.5);
    }
  });
  /* ------------------------------------------------------------ ESPELHO, ACESSÓRIOS, BANCO, DUCHA */
  fam({
    id: "acs-espelho", nome: "Espelho do sanitário acessível", parametros: [P("Largura", "comprimento", 0.5, "Dimensões"), P("Altura", "comprimento", 0.9, "Dimensões"), ALT("Altura_base", 0.9, "Do piso à borda de baixo: no máximo 0,90 m (NBR 9050 7.11)")],
    descricao: "Espelho plano com a borda de baixo a no máximo 0,90 m do piso, para a pessoa sentada se ver." + PAREDE, quant: "Espelho cristal 4 mm",
    tipos: [T("50x90", "0,50 × 0,90 m", {}, N9 + "7.11 (altura da borda); tamanho de projeto", [263.48, "AGESUL-MS 06/2026 1801000120 (espelho cristal 4 mm, R$ 585,50/m² × 0,45 m²)"]), T("60x100", "0,60 × 1,00 m", { Largura: 0.6, Altura: 1 }, N9 + "7.11 (altura da borda); tamanho de projeto", [351.3, "AGESUL-MS 06/2026 1801000120 (espelho cristal 4 mm, R$ 585,50/m² × 0,60 m²)"])],
    gerar: function (c, v) { var y = num(v.Altura_base, 0.9); c.caixa("alumínio fundido", 0, y, 0.005, v.Largura, v.Altura, 0.01); c.caixa("espelho", 0, y + 0.006, 0.0105, v.Largura - 0.012, v.Altura - 0.012, 0.004); if (y > 0.9 + 1e-6) c.avisos = ["a borda do espelho está a " + f2(y) + " m (NBR 9050 7.11: no máximo 0,90 m)"]; }
  });
  fam({
    id: "acs-acessorio", nome: "Acessório do sanitário acessível", parametros: [P("Modelo_acessorio", "texto", "papeleira", "Construção", "papeleira, saboneteira, toalheiro, cabide ou porta-objetos"), P("Largura", "comprimento", 0.15, "Dimensões"), P("Altura", "comprimento", 0.12, "Dimensões"), P("Profundidade", "comprimento", 0.08, "Dimensões"), ALT("Altura_montagem", 1.0, "Do piso ao centro: entre 0,80 e 1,20 m (NBR 9050 7.11)")],
    descricao: "Papeleira, saboneteira, toalheiro, cabide e porta-objetos na faixa de alcance de 0,80 a 1,20 m do piso." + PAREDE, quant: "Acessório de sanitário",
    tipos: [
      T("papeleira", "Papeleira", { Modelo_acessorio: "papeleira", Largura: 0.14, Altura: 0.1, Profundidade: 0.09 }, N9 + "7.11 (altura); tamanho do produto a conferir", [63.42, "AGESUL-MS 06/2026 1301002030 (papeleira para rolão, com instalação)"]),
      T("saboneteira", "Saboneteira para sabonete líquido", { Modelo_acessorio: "saboneteira", Largura: 0.11, Altura: 0.22, Profundidade: 0.1 }, N9 + "7.11 (altura); tamanho do produto a conferir", [63.87, "AGESUL-MS 06/2026 1301004065 (SINAPI 95547, saboneteira de 800 a 1.500 mL)"]),
      T("toalheiro", "Toalheiro para papel interfolhado", { Modelo_acessorio: "toalheiro", Largura: 0.26, Altura: 0.3, Profundidade: 0.12 }, N9 + "7.11 (altura); tamanho do produto a conferir", [63.42, "AGESUL-MS 06/2026 1301004064 (toalheiro para papel interfolhado)"]),
      T("cabide", "Cabide", { Modelo_acessorio: "cabide", Largura: 0.05, Altura: 0.07, Profundidade: 0.06 }, N9 + "7.11 (altura); tamanho do produto a conferir", [92.2, "IOPES-ES 05/2026 170524 (cabide simples cromado)"]),
      T("porta-objetos", "Porta-objetos", { Modelo_acessorio: "porta-objetos", Largura: 0.3, Altura: 0.03, Profundidade: 0.12, Altura_montagem: 0.9 }, N9 + "7.11 (altura); tamanho do produto a conferir", null)
    ],
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, D = v.Profundidade, ym = num(v.Altura_montagem, 1), y = ym - H / 2, m = v.Modelo_acessorio;
      if (ym < 0.8 - 1e-6 || ym > 1.2 + 1e-6) c.avisos = ["acessório a " + f2(ym) + " m do piso (NBR 9050 7.11: de 0,80 a 1,20 m)"];
      if (m === "cabide") { c.caixaR(CR, 0, y, 0.004, L, H, 0.008, 0.003, { k: 1 }); tubo(c, CR, [[0, y + H * 0.7, 0.008], [0, y + H * 0.35, D * 0.6], [0, y + H * 0.42, D - 0.008], [0, y + H * 0.8, D - 0.006]], 0.006, { seg: 10, suave: 5 }); return; }
      if (m === "papeleira") { [-1, 1].forEach(function (s) { c.caixaR(CR, s * (L / 2 - 0.004), y + H * 0.2, D * 0.45, 0.006, H * 0.55, D * 0.9, 0.002, { k: 1 }); }); c.caixaR(CR, 0, y + H * 0.85, D * 0.5, L, 0.006, D, 0.002, { k: 1 }); c.caixa(CR, 0, y, 0.003, L * 0.8, H, 0.006); c.cilH(PLB, 0, y + H * 0.45, D * 0.5, D * 0.44, L - 0.02, "x", { seg: 26 }); c.cilH(PT, 0, y + H * 0.45, D * 0.5, 0.012, L - 0.012, "x", { seg: 14 }); return; }
      if (m === "porta-objetos") { c.caixaR(INOX, 0, y, D / 2, L, 0.006, D, 0.003, { k: 1 }); c.caixa(INOX, 0, y, 0.003, L, H * 1.6, 0.006); tubo(c, INOX, [[-L / 2 + 0.008, y + 0.03, 0.004], [-L / 2 + 0.008, y + 0.03, D - 0.008], [L / 2 - 0.008, y + 0.03, D - 0.008], [L / 2 - 0.008, y + 0.03, 0.004]], 0.004, { seg: 8 }); return; }
      c.caixaR(PLB, 0, y, D / 2, L, H, D, 0.014, { k: 3 }); c.caixaR("plástico", 0, y + H * 0.1, D + 0.0005, L * 0.3, H * 0.26, 0.002, 0.0009, { k: 1 });
      if (m === "saboneteira") c.caixaR(CR, 0, y + 0.004, D * 0.72, L * 0.6, 0.016, D * 0.6, 0.004, { k: 1 }); else c.caixa(PT, 0, y - 0.0005, D * 0.55, L * 0.7, 0.002, D * 0.35);
    }
  });
  fam({
    id: "acs-banco", nome: "Banco articulado do boxe (NBR 9050)", moveis: false, parametros: [P("Largura", "comprimento", 0.7, "Dimensões", "Ao longo da parede (NBR 9050 7.12: 0,70 m)"), P("Profundidade", "comprimento", 0.45, "Dimensões", "Da parede para fora (NBR 9050 7.12: 0,45 m)"), P("Aberto_uso", "simnao", true, "Construção", "Sim = baixado para uso; não = levantado na parede", "instancia"), ALT("Altura_assento", 0.46, "Do piso ao assento: 0,46 m (NBR 9050 7.12)")],
    descricao: "Banco articulado de 0,70 × 0,45 m, com o assento a 0,46 m do piso, para o boxe acessível." + PAREDE, quant: "Banco articulado para PCD",
    tipos: [T("inox", "Aço inox, 0,70 × 0,45 m (SINAPI 100875)", {}, N9 + "7.12", null, ["100875", "SINAPI 06/2026 100875 — BANCO ARTICULADO, EM AÇO INOX, PARA PCD, FIXADO NA PAREDE - FORNECIMENTO E INSTALAÇÃO"])],
    gerar: function (c, v) {
      var L = v.Largura, D = v.Profundidade, y = num(v.Altura_assento, 0.46), i;
      if (v.Aberto_uso === false || v.Aberto_uso === 0) { c.caixaR(PLB, 0, y, 0.05, L, D - 0.05, 0.02, 0.008, { k: 2 }); c.cilH(INOX, 0, y, 0.03, 0.014, L, "x", { seg: 14 }); return; }
      tubo(c, INOX, [[-L / 2 + 0.016, y - 0.03, 0.01], [-L / 2 + 0.016, y - 0.03, D - 0.016], [L / 2 - 0.016, y - 0.03, D - 0.016], [L / 2 - 0.016, y - 0.03, 0.01]], 0.014, { seg: 12 });
      for (i = 0; i < 5; i++) c.caixaR(PLB, 0, y - 0.016, 0.055 + i * (D - 0.08) / 4.6, L - 0.012, 0.016, (D - 0.08) / 5.6, 0.005, { k: 2 });
      [-1, 1].forEach(function (s) { tubo(c, INOX, [[s * (L / 2 - 0.06), y - 0.03, D - 0.05], [s * (L / 2 - 0.06), 0.012, D - 0.05]], 0.011, { seg: 12 }); c.cil(BORR, s * (L / 2 - 0.06), 0, D - 0.05, 0.016, 0.02, { seg: 14 }); c.caixaR(INOX, s * (L / 2 - 0.016), y - 0.09, 0.004, 0.06, 0.12, 0.008, 0.003, { k: 1 }); });
    }
  });
  fam({
    id: "acs-ducha", nome: "Chuveiro com ducha manual (boxe acessível)", parametros: [P("Altura_haste", "comprimento", 0.75, "Dimensões", "Comprimento da haste deslizante"), ALT("Altura_montagem", 1.0, "Do piso ao registro (NBR 9050 4.6: comandos de 0,80 a 1,20 m)"), P("Altura_chuveiro", "comprimento", 2.1, "Restrições", "Do piso ao chuveiro fixo", "instancia")],
    descricao: "Chuveiro fixo com desviador e ducha manual em haste deslizante, para o banho sentado." + PAREDE, quant: "Chuveiro com desviador e ducha manual",
    tipos: [T("ducha", "Com desviador e haste", {}, null, [1125.49, "AGESUL-MS 06/2026 2401001022 (ducha manual com desviador); IOPES-ES 05/2026 170357 R$ 866,56"])],
    gerar: function (c, v) {
      var y = num(v.Altura_montagem, 1), hc = num(v.Altura_chuveiro, 2.1), h = v.Altura_haste; c.cilH(CR, 0, y, 0.004, 0.035, 0.008, "z", { seg: 22 }); c.cilH(CR, 0, y, 0.03, 0.018, 0.05, "z", { seg: 16 }); c.caixaR(CR, 0.03, y - 0.008, 0.055, 0.1, 0.014, 0.014, 0.004, { k: 1 });
      tubo(c, CR, [[0.14, y + 0.12, 0.05], [0.14, y + 0.12 + h, 0.05]], 0.011, { seg: 12 }); [0.02, h - 0.02].forEach(function (d) { c.cilH(CR, 0.14, y + 0.12 + d, 0.022, 0.012, 0.044, "z", { seg: 12 }); });
      tubo(c, CR, [[0.14, y + 0.35, 0.075], [0.14, y + 0.52, 0.12]], [0.012, 0.016], { seg: 12 }); c.cil(CR, 0.14, y + 0.53, 0.135, 0.045, 0.02, { seg: 22, rotX: 65 });
      tubo(c, "metal cromado acetinado", [[0.02, y - 0.03, 0.045], [0.06, y - 0.32, 0.07], [0.17, y - 0.3, 0.09], [0.16, y + 0.1, 0.09], [0.14, y + 0.35, 0.075]], 0.006, { seg: 8, suave: 8 });
      tubo(c, CR, [[0, hc + 0.06, 0.004], [0, hc + 0.06, 0.2], [0, hc + 0.03, 0.24]], 0.01, { seg: 12 }); c.cil(CR, 0, hc, 0.245, 0.075, 0.03, { r2: 0.02, seg: 26 });
    }
  });
  /* ------------------------------------------------------------ FERRAGEM DA PORTA */
  fam({
    id: "acs-porta-ferragem", nome: "Ferragem da porta acessível (puxador e chapa)", parametros: [P("Largura_folha", "comprimento", 0.9, "Dimensões", "Largura da folha da porta"), P("Puxador", "comprimento", 0.4, "Dimensões", "Comprimento do puxador horizontal: no mínimo 0,40 m (NBR 9050 4.6.6.3)"), P("Altura_chapa", "comprimento", 0.4, "Dimensões", "Chapa de proteção até 0,40 m do piso (NBR 9050 6.11.2.6); 0 = sem chapa"), P("Mao", "inteiro", 1, "Construção", "1 = dobradiça à esquerda de quem olha; -1 = à direita", "instancia"), ALT("Altura_montagem", 0.95, "Do piso ao puxador: 0,80 a 1,10 m (NBR 9050 4.6.6)")],
    descricao: "Puxador horizontal de no mínimo 0,40 m e chapa de proteção contra batida, no lado oposto à abertura da folha. A porta continua sendo a do projeto. Origem no piso, na face da folha, no centro da largura.", quant: "Puxador para PCD, fixado na porta",
    tipos: [T("puxador-chapa", "Puxador de 40 cm e chapa de 40 cm (SINAPI 100874, só o puxador)", {}, N9 + "4.6.6.3, 6.11.2.6 e 6.11.2.7", null, ["100874", "SINAPI 06/2026 100874 — PUXADOR PARA PCD, FIXADO NA PORTA - FORNECIMENTO E INSTALAÇÃO (a chapa de proteção não tem composição lida: orçar à parte)"]), T("puxador", "Só o puxador de 40 cm (SINAPI 100874)", { Altura_chapa: 0 }, N9 + "4.6.6.3 e 6.11.2.7", null, ["100874", "SINAPI 06/2026 100874 — PUXADOR PARA PCD, FIXADO NA PORTA - FORNECIMENTO E INSTALAÇÃO"])],
    gerar: function (c, v) {
      var L = v.Largura_folha, p = v.Puxador, y = num(v.Altura_montagem, 0.95), s = num(v.Mao, 1) < 0 ? -1 : 1, xc = -s * (L / 2 - 0.1 - p / 2), r = 0.0155;
      tubo(c, INOX, [[xc - p / 2, y, 0.002], [xc - p / 2, y, 0.05], [xc - p / 2 + 0.02, y, 0.0555 + r * 0], [xc + p / 2 - 0.02, y, 0.0555], [xc + p / 2, y, 0.05], [xc + p / 2, y, 0.002]], r, { seg: 14, reto: true }); [-1, 1].forEach(function (q) { c.cilH(INOX, xc + q * p / 2, y, 0.003, 0.03, 0.005, "z", { seg: 20 }); });
      if (v.Altura_chapa > 0) c.caixa(INOX, 0, 0.01, 0.0008, L - 0.03, v.Altura_chapa - 0.01, 0.0016);
      if (p < 0.4 - 1e-6) c.avisos = ["puxador de " + f2(p) + " m (NBR 9050 4.6.6.3: no mínimo 0,40 m)"];
    }
  });
  /* ------------------------------------------------------------ PLACAS */
  fam({
    id: "acs-placa", nome: "Placa de acessibilidade", parametros: [P("Modelo_placa", "texto", "sia", "Sinalização", "sia, tatil, pavimento ou mapa"), P("Texto", "texto", "", "Sinalização", "Texto em relevo da placa tátil", "instancia"), P("Largura", "comprimento", 0.2, "Dimensões"), P("Altura", "comprimento", 0.2, "Dimensões"), ALT("Altura_base", 1.4, "Do piso à base da placa. A altura da seção 5 da NBR 9050 não foi lida: conferir")],
    descricao: "Símbolo Internacional de Acesso para a porta, placa com texto em relevo e Braille para a parede ao lado da maçaneta, placa de pavimento e mapa tátil." + PAREDE, quant: "Placa de sinalização de acessibilidade",
    avisos: ["Altura de instalação da placa tátil (seção 5 da NBR 9050) não lida: conferir antes de executar.", "O Braille sai letra por letra do texto da placa. A distância entre pontos segue o que o fabricante da placa usar: conferir na compra."],
    tipos: [
      T("sia-20", "Símbolo Internacional de Acesso, 20 × 20 cm", { Modelo_placa: "sia" }, N9 + "5.5.2.2 (mínimo 15 × 15 cm); altura a conferir", [44.89, "AGESUL-MS 06/2026 1401000173 (placa de sinalização)"]),
      T("tatil", "Placa tátil com Braille", { Modelo_placa: "tatil", Largura: 0.2, Altura: 0.1, Texto: "SANITÁRIO" }, null, [86.22, "SEINFRA-CE 028.1 C4648 (placa com Braille)"]),
      T("mapa", "Mapa tátil em pedestal", { Modelo_placa: "mapa", Largura: 0.6, Altura: 0.4, Altura_base: 0.9 }, null, [984.57, "SEINFRA-CE 028.1 I8635 (placa em acrílico 60 × 40 cm com Braille e alto relevo, sem o pedestal)"])
    ],
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, y = num(v.Altura_base, 1.4), i, j;
      if (v.Modelo_placa === "sia") { sia(c, -L / 2, y, 0, L); return; }
      if (v.Modelo_placa === "mapa") {
        c.cil(INOX, 0, 0, 0.3, 0.16, 0.012, { seg: 30 }); c.cil(INOX, 0, 0.01, 0.3, 0.03, y - 0.05, { seg: 18 });
        c.empilhar(0, y, 0.3, 0); c.caixaR(AZ, 0, 0, 0, L, 0.02, H, 0.006, { k: 2, rotX: 20 }); c.desempilhar();
        var g = 20 * PI / 180, no = function (a) { var u = (a[1] - 0.5) * H, h = 0.0208; return [(a[0] - 0.5) * L, y + h * Math.cos(g) + u * Math.sin(g), 0.3 + h * Math.sin(g) - u * Math.cos(g)]; };
        function rt(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
        chapado(c, BR, [rt(0.08, 0.12, 0.92, 0.15), rt(0.08, 0.85, 0.92, 0.88), rt(0.08, 0.15, 0.1, 0.85), rt(0.9, 0.15, 0.92, 0.85), rt(0.4, 0.15, 0.42, 0.6), rt(0.1, 0.58, 0.3, 0.6), rt(0.62, 0.4, 0.9, 0.42), rt(0.62, 0.55, 0.64, 0.85)], no); return;
      }
      c.caixaR(AZ, 0, y, 0.0025, L, H, 0.005, 0.002, { k: 1 }); escrita(c, BR, 0, y + H * 0.5, 0.0058, Math.min(0.032, H * 0.32), String(v.Texto || "SANITÁRIO").toUpperCase(), L * 0.86);
      braille(c, String(v.Texto || "SANITÁRIO"), 0, y + H * 0.2, 0.0052, Math.min(1, L * 0.86 / (String(v.Texto || "SANITÁRIO").length * 0.0066)));
    }
  });
  /* ------------------------------------------------------------ PISO TÁTIL (relevos nas medidas da NBR 16537, Tabelas 1 e 3) */
  fam({
    id: "acs-piso-tatil", nome: "Piso tátil (NBR 16537)", centro: true, unidade: "m2", quantidade: "Comprimento * Largura", parametros: [P("Tipo_piso", "texto", "alerta", "Construção", "alerta ou direcional"), P("Comprimento", "comprimento", 1.2, "Dimensões", "Ao longo da faixa", "instancia"), P("Largura", "comprimento", 0.25, "Dimensões", "Largura da faixa: alerta de 0,25 a 0,60 m; direcional de 0,25 a 0,40 m", "instancia"), P("Espessura", "comprimento", 0.004, "Dimensões", "Altura do relevo: 3 a 5 mm"), P("Cor_piso", "material", "piso tátil amarelo", "Materiais", "Diferença de luminância de no mínimo 30 pontos para o piso ao lado (NBR 16537 5.6.1)")],
    descricao: "Faixa de piso tátil de alerta (relevo em pontos) ou direcional (relevo em barras). Alerta no começo e no fim de escada e de rampa com 5 % ou mais. Origem no piso, no centro da faixa.", quant: "Piso podotátil",
    tipos: [T("alerta", "De alerta (SINAPI 104658)", { Tipo_piso: "alerta" }, N16 + "Tabela 1, 5.6 e 6.4", null, ["104658", "SINAPI 06/2026 104658 — PISO PODOTÁTIL DE CONCRETO"]), T("direcional", "Direcional (SINAPI 104658)", { Tipo_piso: "direcional" }, N16 + "Tabela 3 e 7.3", null, ["104658", "SINAPI 06/2026 104658 — PISO PODOTÁTIL DE CONCRETO"])],
    gerar: function (c, v) {
      var C = Math.max(0.1, num(v.Comprimento, 1.2)), L = Math.max(0.1, num(v.Largura, 0.25)), e = v.Espessura, m = v.Cor_piso || "piso tátil amarelo", dir = v.Tipo_piso === "direcional", i, j, y = 0.002; c.caixa(m, 0, 0, 0, C, y, L);
      if (dir) { var n = Math.max(1, Math.round(L / 0.083)), pz = L / n; for (i = 0; i < n; i++) c.tronco(m, 0, y, -L / 2 + (i + 0.5) * pz, C - 0.01, 0.03, C - 0.02, 0.025, e); }
      else {
        /* ⚠ faixa longa: acima de 400 pontos o relevo sai espaçado em dobro no 3D (a medida e o quantitativo não mudam); sem o teto, 20 m de faixa pesavam mais que a casa inteira */
        var p = 0.05; while ((C / p) * (L / p) > 400) p *= 2; var nx = Math.max(1, Math.round(C / p)), nz = Math.max(1, Math.round(L / p)); for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) c.cil(m, -C / 2 + (i + 0.5) * C / nx, y, -L / 2 + (j + 0.5) * L / nz, 0.0125, e, { r2: 0.008, seg: 8 });
      }
      if (L < 0.25 - 1e-6 || L > (dir ? 0.4 : 0.6) + 1e-6) c.avisos = ["faixa tátil de " + f2(L) + " m de largura (NBR 16537: " + (dir ? "0,25 a 0,40" : "0,25 a 0,60") + " m)"];
    }
  });
  /* ------------------------------------------------------------ VAGA, REBAIXO, RESGATE */
  fam({
    id: "acs-vaga", nome: "Vaga acessível com faixa de embarque", centro: true, parametros: [P("Largura", "comprimento", 2.4, "Dimensões", "Largura da vaga: no mínimo 2,40 m (perpendicular)", "instancia"), P("Comprimento", "comprimento", 5, "Dimensões", "Comprimento da vaga: no mínimo 5,00 m", "instancia"), P("Faixa", "comprimento", 1.2, "Dimensões", "Área de embarque ao lado da vaga: no mínimo 1,20 m; 0 = vaga larga sem faixa", "instancia"), P("Faixa_esquerda", "simnao", false, "Construção", "Faixa do lado esquerdo de quem entra", "instancia"), P("Linha", "comprimento", 0.1, "Dimensões", "Largura da linha branca: 0,10 a 0,20 m"), P("Simbolo_lado", "comprimento", 1, "Dimensões", "Lado do símbolo no piso: mínimo 0,80 m, recomendado 1,00 m")],
    descricao: "Pintura da vaga reservada para pessoa com deficiência, com o símbolo no piso e a área zebrada de embarque. Origem no piso, no centro da vaga (sem a faixa); a entrada fica na frente.", quant: "Pintura de vaga acessível",
    tipos: [T("perpendicular", "Perpendicular, 2,40 × 5,00 m com faixa de 1,20 m", {}, CTR + "itens 1.1 a 1.3 e 3.2.1 (figuras 13 e 14)", null), T("larga", "Perpendicular sem faixa, 3,60 × 5,00 m", { Largura: 3.6, Faixa: 0 }, CTR + "item 3.2.1 (figura 14)", null), T("paralela", "Paralela à rua, 2,20 × 5,00 m com faixa de 1,20 m", { Largura: 2.2 }, CTR + "item 3.1 (figuras 11 e 12)", null)],
    gerar: function (c, v) {
      var L = num(v.Largura, 2.4), C = num(v.Comprimento, 5), F = num(v.Faixa, 1.2), t = v.Linha, s = v.Faixa_esquerda ? -1 : 1, e = 0.003, q = v.Simbolo_lado, i;
      [-1, 1].forEach(function (k) { c.caixa(BR, k * (L / 2 - t / 2), 0, 0, t, e, C); }); c.caixa(BR, 0, 0, -C / 2 + t / 2, L - 2 * t, e, t); sia(c, -q / 2, C / 2 - 0.55, 0.001, q, true);
      if (F > 0) {
        var x0 = s * (L / 2), x1 = s * (L / 2 + F), a = Math.min(x0, x1), b = Math.max(x0, x1), n = Math.ceil((C + F) / 0.6), ps = []; c.caixa(BR, x1 - s * t / 2, 0, 0, t, e, C); [-1, 1].forEach(function (k) { c.caixa(BR, (a + b) / 2 - s * t / 2, 0, k * (C / 2 - t / 2), F - t, e, t); });
        for (i = 0; i < n; i++) { var z = -C / 2 + i * 0.6, w = 0.14, p = [[a, z], [b, z - F], [b, z - F + w], [a, z + w]], zi = -C / 2 + t, zf = C / 2 - t; p = corta(corta(p, zi, 1), zf, -1); if (p.length > 2) ps.push(p.map(function (k) { return [k[0], -k[1]]; })); }
        chapado(c, BR, ps, function (k) { return [k[0], e, -k[1]]; });
      }
      var m = []; if (F === 0 && L < 3.6 - 1e-6) m.push("vaga sem faixa com " + f2(L) + " m de largura (Contran 965/2022: 3,60 m)"); if (L < 2.2 - 1e-6 || C < 5 - 1e-6) m.push("vaga de " + f2(L) + " × " + f2(C) + " m abaixo do mínimo da Contran 965/2022"); if (F > 0 && F < 1.2 - 1e-6) m.push("faixa de embarque de " + f2(F) + " m (mínimo 1,20 m)"); if (m.length) c.avisos = m;
    }
  });
  function corta(p, z, s) { var o = [], i; for (i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length], da = (a[1] - z) * s, db = (b[1] - z) * s; if (da >= 0) o.push(a); if (da * db < 0) { var t = da / (da - db); o.push([a[0] + (b[0] - a[0]) * t, z]); } } return o; }
  fam({
    id: "acs-rebaixo", nome: "Rebaixo de calçada para travessia", centro: true, parametros: [P("Largura", "comprimento", 1.5, "Dimensões", "Largura da rampa"), P("Altura", "comprimento", 0.15, "Dimensões", "Altura da calçada sobre a rua"), P("Inclinacao", "numero", 8.33, "Dimensões", "Inclinação da rampa em %: no máximo 8,33"), P("Aba", "comprimento", 1.5, "Dimensões", "Largura de cada aba lateral")],
    descricao: "Rampa na calçada com abas laterais e piso tátil de alerta. O recuo sai da altura e da inclinação. Origem no nível da rua, no meio-fio, no centro da largura; a rua fica na frente.", quant: "Rampa de acessibilidade em calçada",
    avisos: ["A folga livre da calçada atrás da rampa e a inclinação da aba (item 6.12 da NBR 9050) não foram lidas: conferir."],
    tipos: [T("150", "Largura de 1,50 m", {}, null, [1346.48, "SINAPI-MG 06/2026 105001 (rampa de acessibilidade a 8,33 %, por metro) como teto provisório", "composição de rampa em calçada é por unidade com outra largura: cotar"])],
    gerar: function (c, v) {
      var L = v.Largura, H = v.Altura, i = Math.max(1, num(v.Inclinacao, 8.33)) / 100, D = H / i, A = v.Aba, w = [[-L / 2, 0, 0], [L / 2, 0, 0], [L / 2, H, -D], [-L / 2, H, -D], [-L / 2 - A, H, 0], [L / 2 + A, H, 0], [-L / 2, 0, -D], [L / 2, 0, -D], [-L / 2 - A, 0, 0], [L / 2 + A, 0, 0]];
      function sol(ids, fs) { var vv = []; ids.forEach(function (k) { vv.push(w[k][0], w[k][1], w[k][2]); }); c._add(CONC, vv, fs, {}); }
      sol([0, 1, 7, 6, 3, 2], [0, 1, 5, 0, 5, 4, 0, 3, 2, 0, 2, 1, 1, 2, 5, 0, 4, 3, 3, 4, 5, 3, 5, 2]);
      sol([0, 4, 3, 8, 6], [0, 2, 1, 0, 1, 3, 3, 1, 2, 3, 2, 4, 0, 4, 2, 0, 3, 4]); sol([1, 5, 2, 9, 7], [0, 1, 2, 0, 3, 1, 3, 2, 1, 3, 4, 2, 0, 2, 4, 0, 4, 3]);
      var a = Math.atan(i) * 180 / PI, z = -0.45; c.empilhar(0, -z * i + 0.002, z, 0); c.caixa("piso tátil amarelo", 0, 0, 0, L, 0.006, 0.4, { rotX: a }); c.desempilhar(); v.Recuo = D;
      if (num(v.Inclinacao, 8.33) > 8.33 + 1e-6) c.avisos = ["rebaixo com " + f2(v.Inclinacao) + " % (máximo 8,33 %)"];
    }
  });
  fam({
    id: "acs-resgate", nome: "Área de resgate para cadeira de rodas", centro: true, parametros: [P("Largura", "comprimento", 0.8, "Dimensões", "0,80 m (módulo de referência)"), P("Comprimento", "comprimento", 1.2, "Dimensões", "1,20 m (módulo de referência)")],
    descricao: "Demarcação azul no piso com o Símbolo Internacional de Acesso, para a espera protegida do resgate. Origem no piso, no centro.", quant: "Demarcação de área de resgate", tipos: [T("mr", "0,80 × 1,20 m", {}, "CBMMG IT 08 5.13; " + N9 + "6.4.2", null)],
    gerar: function (c, v) { var L = v.Largura, C = v.Comprimento, t = 0.05; [-1, 1].forEach(function (s) { c.caixa(AZ, s * (L / 2 - t / 2), 0, 0, t, 0.003, C); c.caixa(AZ, 0, 0, s * (C / 2 - t / 2), L - 2 * t, 0.003, t); }); sia(c, -0.2, 0.2, 0.001, 0.4, true); }
  });
  /* ------------------------------------------------------------ BALCÃO, BEBEDOURO, PLATAFORMA, MACA */
  fam({
    id: "acs-balcao", nome: "Balcão de atendimento com parte acessível", parametros: [P("Comprimento", "comprimento", 2.4, "Dimensões"), P("Comprimento_acessivel", "comprimento", 0.9, "Dimensões", "Trecho baixo"), P("Profundidade", "comprimento", 0.6, "Dimensões"), P("Altura_alta", "comprimento", 1.05, "Dimensões"), P("Altura_acessivel", "comprimento", 0.8, "Dimensões", "Tampo do trecho baixo"), P("Livre_inferior", "comprimento", 0.73, "Dimensões", "Vão livre para os joelhos"), P("Cor_corpo", "material", "madeira freijo", "Materiais"), P("Cor_tampo", "material", "quartzo branco", "Materiais")],
    descricao: "Balcão com um trecho baixo e vão livre embaixo para a aproximação de frente. O público fica na frente." + PAREDE, quant: "Balcão de atendimento acessível", avisos: ["Medidas do balcão (seção 9 da NBR 9050) não lidas: conferir."], tipos: [T("240", "2,40 m com 0,90 m acessível", {}, null, null)],
    gerar: function (c, v) {
      var L = v.Comprimento, a = v.Comprimento_acessivel, D = v.Profundidade, H = v.Altura_alta, h = v.Altura_acessivel, e = Math.min(0.05, h - v.Livre_inferior), x0 = -L / 2, xa = L / 2 - a;
      c.caixa(v.Cor_corpo, (x0 + xa) / 2, 0.08, D / 2, xa - x0, H - 0.12, D - 0.04); c.caixa(PT, (x0 + xa) / 2, 0, D / 2, xa - x0 - 0.06, 0.08, D - 0.12); c.caixaR(v.Cor_tampo, (x0 + xa) / 2, H - 0.04, D / 2, xa - x0 + 0.02, 0.04, D + 0.02, 0.006, { k: 2 });
      c.caixaR(v.Cor_tampo, xa + a / 2 + 0.01, h - e, D / 2, a, e, D + 0.02, 0.006, { k: 2 }); c.caixa(v.Cor_corpo, L / 2 - 0.0125 + 0.01, 0, D / 2, 0.025, h - e, D - 0.04); c.caixa(v.Cor_corpo, xa + a / 2, 0.08, 0.02, a - 0.04, h - e - 0.08, 0.02); sia(c, xa + a / 2 - 0.075, h - e - 0.25, 0.031, 0.15);
    }
  });
  fam({
    id: "acs-bebedouro", nome: "Bebedouro acessível com duas bicas", parametros: [P("Largura", "comprimento", 0.7, "Dimensões"), P("Profundidade", "comprimento", 0.38, "Dimensões"), P("Altura_bica_baixa", "comprimento", 0.9, "Dimensões", "Bica para a pessoa sentada"), P("Altura_bica_alta", "comprimento", 1.05, "Dimensões", "Bica para a pessoa em pé"), P("Livre_inferior", "comprimento", 0.73, "Dimensões", "Vão livre embaixo da bica baixa")],
    descricao: "Bebedouro de parede com duas alturas de bica e vão livre embaixo da mais baixa." + PAREDE, quant: "Bebedouro acessível", avisos: ["Alturas do bebedouro (seção 8 da NBR 9050) não lidas: conferir."], tipos: [T("duplo", "Duas bicas, aço inox", {}, null, [3389.02, "IOPES-ES 05/2026 170562 (bebedouro para acessibilidade)"])],
    gerar: function (c, v) {
      var L = v.Largura, D = v.Profundidade; [[-1, v.Altura_bica_alta], [1, v.Altura_bica_baixa]].forEach(function (q) {
        var x = q[0] * L / 4, h = q[1], yb = q[0] > 0 ? Math.min(v.Livre_inferior, h - 0.14) : h - 0.32; c.caixaR(INOX, x, yb, D / 2, L / 2 - 0.008, h - 0.03 - yb, D, 0.02, { k: 3 }); c.torno("metal cromado acetinado", x, h - 0.0295, D * 0.52, [[0.004, 0], [0.09, 0.0008], [0.115, 0.003]], { seg: 28, aberto: true }); tubo(c, CR, [[x - 0.08, h - 0.035, D * 0.3], [x - 0.08, h - 0.005, D * 0.34], [x - 0.066, h, D * 0.4]], 0.008, { seg: 10, suave: 4 }); c.caixaR(PT, x, h - 0.1, D + 0.004, 0.09, 0.03, 0.01, 0.004, { k: 1 });
      });
      sia(c, L / 4 - 0.05, v.Livre_inferior + 0.01, D + 0.001, 0.05);
    }
  });
  fam({
    id: "acs-plataforma", nome: "Plataforma elevatória e elevador acessível (cabine)", centro: true, moveis: true, parametros: [P("Modelo_cabine", "texto", "plataforma", "Construção", "plataforma ou elevador"), P("Largura", "comprimento", 0.8, "Dimensões", "Largura interna da cabine"), P("Comprimento", "comprimento", 1.4, "Dimensões", "Comprimento interno da cabine"),
      P("Largura_caixa", "comprimento", 1.34, "Dimensões", "Largura da caixa (torre)"), P("Comprimento_caixa", "comprimento", 1.62, "Dimensões", "Comprimento da caixa (torre)"), P("Largura_porta", "comprimento", 0.8, "Dimensões", "Vão livre da porta"), P("Altura_porta", "comprimento", 2, "Dimensões"),
      P("Percurso", "comprimento", 3, "Dimensões", "Altura vencida, do piso de baixo ao de cima", "instancia"), P("Ultima_parada", "comprimento", 2.2, "Dimensões", "Altura livre na última parada"), P("Altura_cabine", "comprimento", 2.2, "Dimensões", "Altura da cabine do elevador")],
    descricao: "Plataforma elevatória vertical em torre de vidro, com porta em cada parada, cabine com piso antiderrapante, corrimão e comando; ou cabine de elevador. Origem no piso de baixo, no centro; as portas ficam na frente.", quant: "Plataforma elevatória vertical",
    avisos: ["Medidas do modelo de catálogo. A NBR ISO 9386-1 e a NBR NM 313 não foram lidas: confirmar poço, casa de máquinas e carga com o fabricante."], tipos: [T("plataforma", "Plataforma em torre de vidro, cabine de 0,80 × 1,40 m", {}, fic("easy"), [37000, "SCO-RJ 09/2026 AP 19.05.0200 (plataforma de transporte vertical, percurso de 3,17 m, 230 kg)"]), T("elevador", "Cabine de elevador de 1,10 × 1,40 m", { Modelo_cabine: "elevador", Largura: 1.1, Largura_caixa: 1.2, Comprimento_caixa: 1.5 }, null, null)],
    gerar: function (c, v) {
      var L = v.Largura, C = v.Comprimento, H = v.Altura_cabine, e = 0.05, elev = v.Modelo_cabine === "elevador", W = Math.max(L + 0.1, v.Largura_caixa), D = Math.max(C + 0.1, v.Comprimento_caixa), pc = num(v.Percurso, 3), T0 = pc + num(v.Ultima_parada, 2.2), z0 = D / 2 - 0.08 - C / 2, x0 = elev ? 0 : W / 2 - 0.1 - L / 2;
      function painel(x, y) { c.caixaR("metal preto", x, y, z0 + 0.05, 0.02, 0.28, 0.12, 0.004, { k: 1 }); [0.05, 0.12, 0.19].forEach(function (h, i) { c.cilH(i === 0 ? VM : CR, x - 0.012, y + h, z0 + 0.05, 0.016, 0.006, "x", { seg: 18 }); }); }
      if (elev) {
        c.caixaR(BORR, 0, 0.02, 0, L, 0.05, C, 0.006, { k: 1 }); [-1, 1].forEach(function (s) { [-1, 1].forEach(function (q) { c.caixa(INOX, s * (L / 2 + e / 2), 0, q * (C / 2 + e / 2), e, H, e); }); c.caixa(INOX, s * (L / 2 + e / 2), 0.06, 0, 0.012, H - 0.1, C); });
        c.caixa("espelho", 0, 0.06, -C / 2 - e / 2, L, H - 0.1, 0.012); c.caixa(INOX, 0, H, 0, L + 2 * e, 0.04, C + 2 * e); z0 = 0;
        tubo(c, INOX, [[-L / 2 + 0.012, 0.9, -C / 2 + 0.2], [-L / 2 + 0.05, 0.9, -C / 2 + 0.22], [-L / 2 + 0.05, 0.9, C / 2 - 0.22], [-L / 2 + 0.012, 0.9, C / 2 - 0.2]], 0.018, { seg: 14 }); painel(L / 2 - 0.012, 0.9); return;
      }
      /* TORRE: montantes, travessas em cada piso e vidro; a máquina (fuso ou pistão) sobe do lado esquerdo */
      var niveis = [0, pc], ys = [0.05, pc - 0.12, pc + 1.05, T0 - 0.06].filter(function (y, i, a) { return i === 0 || y > a[i - 1] + 0.3; });
      [-1, 1].forEach(function (s) { [-1, 1].forEach(function (q) { c.caixa(INOX, s * (W / 2 - e / 2), 0, q * (D / 2 - e / 2), e, T0, e); }); c.caixa(VID, s * (W / 2 - e / 2), 0.06, 0, 0.01, T0 - 0.1, D - 2 * e); ys.forEach(function (y) { c.caixa(INOX, s * (W / 2 - e / 2), y, 0, e, 0.06, D - 2 * e); }); });
      c.caixa(VID, 0, 0.06, -D / 2 + e / 2, W - 2 * e, T0 - 0.1, 0.01); ys.forEach(function (y) { c.caixa(INOX, 0, y, -D / 2 + e / 2, W - 2 * e, 0.06, e); }); c.caixa(INOX, 0, T0 - 0.06, D / 2 - e / 2, W - 2 * e, 0.06, e); c.caixa(INOX, 0, T0, 0, W, 0.03, D);
      [-0.22, 0.22].forEach(function (q) { c.caixaR(GALV, -W / 2 + 0.1, 0.02, q, 0.05, T0 - 0.1, 0.06, 0.004, { k: 1 }); }); c.cil(INOX, -W / 2 + 0.11, 0.02, 0, 0.028, T0 - 0.12, { seg: 16 }); c.caixaR(PLB, -W / 2 + 0.13, 0.02, 0, 0.16, 0.34, 0.3, 0.01, { k: 2 });
      /* cabine no piso de baixo: estrado, rodapé, guarda de três lados e braços presos nas guias */
      c.caixaR(BORR, x0, 0.02, z0, L, 0.05, C, 0.006, { k: 1 }); [-1, 1].forEach(function (s) { c.caixa(PLB, x0 + s * (L / 2 + 0.012), 0.02, z0, 0.024, 1.12, C); }); c.caixa(PLB, x0, 0.02, z0 - C / 2 - 0.012, L + 0.048, 1.12, 0.024); [-0.22, 0.22].forEach(function (q) { c.caixa(GALV, (x0 - L / 2 - W / 2 + 0.1) / 2, 0.08, q, Math.max(0.05, x0 - L / 2 + W / 2 - 0.12), 0.08, 0.05); });
      tubo(c, INOX, [[x0 - L / 2 + 0.006, 0.9, z0 - C / 2 + 0.2], [x0 - L / 2 + 0.05, 0.9, z0 - C / 2 + 0.22], [x0 - L / 2 + 0.05, 0.9, z0 + C / 2 - 0.22], [x0 - L / 2 + 0.006, 0.9, z0 + C / 2 - 0.2]], 0.018, { seg: 14 }); painel(x0 + L / 2 - 0.01, 0.82);
      /* porta de cada parada, com botoeira de chamada no batente */
      niveis.forEach(function (y, i) {
        var Lp = Math.min(v.Largura_porta, W - 0.24), Hp = Math.min(v.Altura_porta, T0 - y - 0.1), zp = D / 2 - e / 2, xe = x0 - Lp / 2;
        [-1, 1].forEach(function (s) { c.caixa(INOX, x0 + s * (Lp / 2 + 0.03), y, zp, 0.06, Hp + 0.06, e); }); c.caixa(INOX, x0, y + Hp, zp, Lp, 0.06, e); var xl = -W / 2 + e, xb = xe - 0.06; if (xb - xl > 0.03) c.caixa(VID, (xl + xb) / 2, y + 0.02, zp, xb - xl, (i ? T0 : pc) - y - 0.14, 0.01);
        c.parte("porta" + (i + 1), { nome: i ? "Porta do piso de cima" : "Porta do piso de baixo", tipo: "giro", eixo: [xe, y, D / 2], dir: [0, 1, 0], angulo: 90, sentido: -1 }, function (q) {
          [-1, 1].forEach(function (s) { q.caixa(INOX, x0 + s * (Lp / 2 - 0.04), y + 0.01, zp, 0.08, Hp - 0.015, 0.04); }); q.caixa(INOX, x0, y + 0.01, zp, Lp - 0.16, 0.2, 0.04); q.caixa(INOX, x0, y + Hp - 0.085, zp, Lp - 0.16, 0.08, 0.04); q.caixa(VID, x0, y + 0.21, zp, Lp - 0.16, Hp - 0.295, 0.01);
          tubo(q, INOX, [[x0 + Lp / 2 - 0.04, y + 0.86, zp + 0.02], [x0 + Lp / 2 - 0.04, y + 0.86, zp + 0.07], [x0 + Lp / 2 - 0.04, y + 1.2, zp + 0.07], [x0 + Lp / 2 - 0.04, y + 1.2, zp + 0.02]], 0.012, { seg: 12 });
        });
        c.caixaR("metal preto", xe - 0.03, y + 0.92, zp + 0.03, 0.045, 0.14, 0.012, 0.003, { k: 1 }); c.cilH(CR, xe - 0.03, y + 0.99, zp + 0.038, 0.013, 0.006, "z", { seg: 16 });
      });
    }
  });
  fam({
    id: "acs-maca", nome: "Maca de troca (fraldas)", parametros: [P("Largura", "comprimento", 0.9, "Dimensões", "Ao longo da parede"), P("Profundidade", "comprimento", 0.55, "Dimensões"), ALT("Altura_montagem", 0.85, "Do piso ao topo")],
    descricao: "Superfície de troca de fraldas fixada na parede, para o sanitário familiar." + PAREDE, quant: "Trocador de fraldas", avisos: ["Medidas do trocador (item 7.9 da NBR 9050) não lidas: conferir."], tipos: [T("infantil", "Infantil de parede, 0,89 × 0,59 m aberto", { Largura: 0.894, Profundidade: 0.589, Altura_montagem: 0.838 }, fic("koala"), null), T("adulto", "Adulto, 1,80 × 0,80 m a 0,46 m do piso", { Largura: 1.8, Profundidade: 0.8, Altura_montagem: 0.46 }, null, null)],
    gerar: function (c, v) {
      var L = v.Largura, D = v.Profundidade, y = num(v.Altura_montagem, 0.85), PB = "polipropileno branco";
      if (L < 1.2) {   /* trocador dobrável: corpo na parede, cama côncava, cinta e pistão */
        c.caixaR(PB, 0, y - 0.02, 0.05, L, 0.5, 0.1, 0.03, { k: 4 }); c.caixaR("tecido cinza", 0, y + 0.03, 0.101, L - 0.12, 0.4, 0.004, 0.002, { k: 2 }); sia(c, L * 0.2, y + 0.24, 0.103, 0.12, false);
        c.caixaR(PB, 0, y - 0.07, 0.09 + (D - 0.09) / 2, L, 0.07, D - 0.09, 0.03, { k: 4 }); c.caixaR(PB, 0, y - 0.004, D - 0.03, L - 0.03, 0.045, 0.05, 0.02, { k: 3 }); [-1, 1].forEach(function (s) { c.caixaR(PB, s * (L / 2 - 0.03), y - 0.004, 0.09 + (D - 0.1) / 2, 0.05, 0.045, D - 0.12, 0.02, { k: 3 }); });
        c.caixaR("tecido cinza", 0, y - 0.002, 0.09 + (D - 0.09) / 2 - 0.02, L - 0.13, 0.008, D - 0.2, 0.003, { k: 2 }); tubo(c, PT, [[-0.02, y + 0.006, 0.12], [-0.01, y + 0.03, D * 0.5], [-0.02, y + 0.008, D - 0.06]], 0.018, { seg: 12, suave: 6, ex: [1, 0.16] }); c.caixaR(PT, -0.012, y + 0.026, D * 0.52, 0.05, 0.012, 0.035, 0.004);
        [-1, 1].forEach(function (s) { tubo(c, CR, [[s * (L / 2 - 0.05), y - 0.2, 0.03], [s * (L / 2 - 0.05), y - 0.07, D * 0.55]], 0.009, { seg: 10 }); }); return;
      }
      c.caixaR(PB, 0, y - 0.07, D / 2, L, 0.05, D, 0.02, { k: 3 }); c.caixaR("tecido azul", 0, y - 0.03, D / 2, L - 0.06, 0.03, D - 0.06, 0.014, { k: 3 });
      [-1, 1].forEach(function (s) { tubo(c, INOX, [[s * (L / 2 - 0.08), y - 0.36, 0.01], [s * (L / 2 - 0.08), y - 0.08, D - 0.1]], 0.012, { seg: 10 }); c.caixaR(INOX, s * (L / 2 - 0.08), y - 0.4, 0.004, 0.05, 0.34, 0.008, 0.003, { k: 1 }); });
    }
  });

  FM.registrar();
  var FamiliasAcs = { IDS: IDS, MATERIAIS: NOVAS, DATA_PRECO: DATA, siaPolis: siaPolis, celas: celas };
  global.FamiliasAcs = FamiliasAcs;
  if (typeof module !== "undefined" && module.exports) module.exports = FamiliasAcs;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
