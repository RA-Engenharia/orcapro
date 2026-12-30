/* =====================================================================
 * familiasesq.js — AS PORTAS E JANELAS MAIS USADAS, como FAMÍLIA (24/12/2026)
 *
 * Pedido do RT da RA: "as mais utilizadas aí. Se tiver vidro, com o render do vidro; se for janela, também."
 *
 * A biblioteca tinha 3 portas e 2 janelas. Aqui entram os modelos que mais aparecem em casa, apartamento e sala comercial, no
 * mesmo formato das famílias RA (js/familiasra.js chama `lista` e soma à dele). O DESENHO de cada uma é do js/esquadriareal.js e
 * do js/esquadriamodelos.js; o que mora aqui é o que vai para a conta: medidas, vão na parede, partes que abrem, quantitativo.
 *
 *   CÓPIA de uma família que já existe (porta de madeira lisa/frisada/almofadada…, correr branca/preta): os mesmos sólidos, com
 *   `esquadria` = o id da família-mãe. ⚠ Os sólidos têm de continuar IGUAIS aos da mãe: é por eles que o motor sabe que a peça é a
 *   da biblioteca (EsquadriaReal.serve). Muda só o parâmetro (modelo da folha, material) e a lista de tamanhos.
 *   PRÓPRIA (pivotante, alumínio, temperado, corta-fogo, veneziana, persiana…): sólidos simples, na medida da peça desenhada.
 *
 * MEDIDAS: `Fonte_cota` diz de onde vem cada uma (SINAPI, catálogo, varejo) e o que é prática de modelagem. Código de orçamento em
 * branco, como em toda família RA: quem casa o código é o orçamento, nunca a família.
 * Teste: node tools/test-esquadriamodelos.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function S(v) { return typeof v === "number" ? String(v) : v; }
  function cx(id, nome, x, y, z, dx, dy, dz, mat, vis) { var o = { id: id, nome: nome, forma: "caixa", x: S(x), y: S(y), z: S(z), dx: S(dx), dy: S(dy), dz: S(dz), material: mat }; if (vis) o.visivel = vis; return o; }
  function cl(id, nome, eixo, x, y, z, raio, alt, mat, vis) { var o = { id: id, nome: nome, forma: "cilindro", eixo: eixo, x: S(x), y: S(y), z: S(z), raio: S(raio), altura: S(alt), material: mat }; if (vis) o.visivel = vis; return o; }
  /* a moldura e a ferragem da folha são EXTRUSÃO de contorno: a área que abre (js/esqabertura.js) mede as CAIXAS da parte que gira, e a moldura em caixa contava duas vezes o vidro */
  function mold(id, nome, x0, y0, z, w, h, esp, m) { return { id: id, nome: nome, forma: "extrusao", plano: "frente", x: S(x0), y: S(y0), z: "(" + S(z) + ") - (" + S(esp) + ")/2", altura: S(esp), contorno: [["0", "0"], [S(w), "0"], [S(w), S(h)], ["0", S(h)]], material: m }; }
  function P(nome, tipoDado, escopo, valor, grupo, descricao) { var o = { nome: nome, tipoDado: tipoDado, escopo: escopo, valor: valor, grupo: grupo }; if (descricao) o.descricao = descricao; return o; }
  function F(nome, tipoDado, escopo, formula, grupo, descricao) { var o = { nome: nome, tipoDado: tipoDado, escopo: escopo, formula: formula, grupo: grupo }; if (descricao) o.descricao = descricao; return o; }
  function V(x, y, z) { return { x: S(x), y: S(y), z: S(z) }; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function dim(nome, valor, descricao) { return P(nome, "comprimento", "tipo", valor, "Dimensões", descricao); }
  function mat(nome, valor) { return P(nome, "material", "tipo", valor, "Materiais"); }

  function parede() { return P("Espessura_parede", "comprimento", "instancia", 0.15, "Hospedeiro", "Vem da parede onde a peça é colocada"); }
  function lado(fora) {
    return [P("Abre_para_fora", "simnao", "instancia", !!fora, "Construção", "Lado: ligado = folha/abertura para fora; desligado = para dentro"),
            F("Lado_folha", "numero", "instancia", "se(Abre_para_fora; 1; -1)", "Construção")];
  }
  function mao() {
    return [P("Mao_direita", "simnao", "instancia", false, "Construção", "Mão: ligado = dobradiça (ou o lado em que a folha corre) à direita. Espelha a folha, a maçaneta, o arco da planta e o giro."),
            F("Sinal_mao", "numero", "instancia", "se(Mao_direita; -1; 1)", "Construção")];
  }
  function estado() {
    return [P("Aberto", "simnao", "instancia", false, "Abertura", "Posição para o 3D: aberto. Não muda o quantitativo."),
            P("Abertura", "numero", "instancia", 0, "Abertura", "Fração aberta de 0 (fechado) a 1 (aberto), quando 'Aberto' está desligado")];
  }
  function fonte(txt, nivel) {
    return [P("Fonte_cota", "texto", "tipo", txt, "Fonte", "De onde vem a cota deste tipo; o que é prática de modelagem está dito"),
            P("Nivel_fonte", "texto", "tipo", nivel || "B", "Fonte", "A ficha lida · B varejo/tabela publicada · C prática de modelagem, a conferir")];
  }
  function tam(id, L, H, extra) { var v = { Largura: L, Altura: H }; Object.keys(extra || {}).forEach(function (k) { v[k] = extra[k]; }); return { id: id, nome: L.toFixed(2).replace(".", ",") + " × " + H.toFixed(2).replace(".", ","), valores: v }; }
  function qto(un, desc) { return { unidade: un, quantidade: un === "m2" ? "Largura * Altura" : "1", codigo: "", fonte: "", descricao: desc }; }

  var PRATICA = " Perfil, ferragem e espessuras: prática de modelagem (C), sem ficha: conferir a linha do fabricante.";
  var FOLHA_MADEIRA = "Folha 210 × 60/70/80/90 (kits de porta de madeira, docs/arquitetura/esquadrias/REGRAS-PORTAS.md; SINAPI 06/2026, portas de madeira 60 a 90 × 210). Espessura da folha 35 mm, batente 50 mm, desenho dos frisos, almofadas e ripas: prática de modelagem (C). Conferir o kit comprado.";

  /* --------------------------------------------- as cópias da biblioteca */
  function copia(achar, base, id, nome, descricao, valores, extra, tipos, txtFonte, qtoDesc) {
    var b = achar(base); if (!b) return null;
    var f = clone(b); delete f.idsLegado; delete f.miniatura;
    f.id = id; f.nome = nome; f.descricao = descricao; f.esquadria = base; f.previa = "modelador";
    f.parametros.forEach(function (p) {
      if (Object.prototype.hasOwnProperty.call(valores, p.nome)) p.valor = valores[p.nome];
      if (p.nome === "Fonte_cota" && txtFonte) p.valor = txtFonte;
    });
    f.parametros = f.parametros.concat(extra || []);
    f.tipos = tipos; f.quantitativo.descricao = qtoDesc || nome;
    return f;
  }
  var MODELO = "0 lisa · 1 frisada · 2 almofadada · 3 com vidro · 4 veneziana · 5 ripada";
  function madeira(achar, id, nome, modelo, cor, descricao, extra) {
    return copia(achar, "ra-porta-giro", id, nome, "Porta de abrir de uma folha, " + descricao + ", com batente, guarnição dos dois lados, dobradiças e maçaneta de alavanca. Abre o vão na parede.",
      { Material_folha: cor, Material_batente: cor }, [P("Modelo_folha", "inteiro", "tipo", modelo, "Construção", MODELO)].concat(extra || []),
      [tam("p60", 0.60, 2.10), tam("p70", 0.70, 2.10), tam("p80", 0.80, 2.10), tam("p90", 0.90, 2.10)], FOLHA_MADEIRA, nome);
  }

  /* ------------------------------------------------- sólidos que se repetem */
  var B1 = "Batente", EP = "Espessura_parede";
  function batentes(m) {
    return [cx("be", "Batente esquerdo", "-(Largura + Batente)/2", 0, 0, B1, "Altura + Batente", EP, m), cx("bd", "Batente direito", "(Largura + Batente)/2", 0, 0, B1, "Altura + Batente", EP, m),
            cx("bs", "Batente superior", 0, "Altura", 0, "Largura", B1, EP, m)];
  }
  function guarnicoes(m) {
    var o = [];
    [["1", 1], ["2", -1]].forEach(function (l) {
      var z = "(Espessura_parede/2 + Guarnicao_esp/2)*" + l[1];
      o.push(cx("gi_e" + l[0], "Guarnição esquerda (lado " + l[0] + ")", "-(Largura/2 + Guarnicao_larg/2)", 0, z, "Guarnicao_larg", "Altura", "Guarnicao_esp", m),
        cx("gi_d" + l[0], "Guarnição direita (lado " + l[0] + ")", "(Largura/2 + Guarnicao_larg/2)", 0, z, "Guarnicao_larg", "Altura", "Guarnicao_esp", m),
        cx("gi_s" + l[0], "Guarnição superior (lado " + l[0] + ")", 0, "Altura", z, "Largura + 2*Guarnicao_larg", "Guarnicao_larg", "Guarnicao_esp", m));
    });
    return o;
  }
  function guarn() { return [F("Guarnicao_larg", "comprimento", "tipo", "Batente", "Dimensões", "Largura da guarnição (alizar): a do batente"), dim("Guarnicao_esp", 0.012, "Espessura da guarnição")]; }
  /* o marco de quatro lados (janela) ou três (porta), de profundidade dz */
  function marcos(base, alt, dz, m, porta) {
    var o = [cx("me", "Marco esquerdo", "-(Largura - Marco)/2", base, 0, "Marco", alt, dz, m), cx("md", "Marco direito", "(Largura - Marco)/2", base, 0, "Marco", alt, dz, m),
             cx("ms", "Marco superior", 0, base === "0" ? alt + " - Marco" : base + " + " + alt + " - Marco", 0, "Largura - 2*Marco", "Marco", dz, m)];
    if (!porta) o.unshift(cx("mi", "Marco inferior", 0, base, 0, "Largura - 2*Marco", "Marco", dz, m));
    return o;
  }
  /* folha de vidro com quadro: a caixa da folha (é ela que mede a área que abre) e os quatro perfis */
  function envidracada(i, nome, x, y, z, w, h, esp, mm, mv) {
    var pf = "Perfil_folha", e2 = S(esp) + " + 0.004", x0 = x + " - (" + w + ")/2";
    return [cx("v" + i, nome, x, y, z, w, h, esp, mv),
      mold("pe" + i, "Perfil esquerdo da folha " + i, x0, y, z, pf, h, e2, mm), mold("pd" + i, "Perfil direito da folha " + i, x + " + (" + w + ")/2 - Perfil_folha", y, z, pf, h, e2, mm),
      mold("pb" + i, "Perfil de baixo da folha " + i, x0, y, z, w, pf, e2, mm), mold("pc" + i, "Perfil de cima da folha " + i, x0, y + " + " + h + " - Perfil_folha", z, w, pf, e2, mm)];
  }
  function daFolha(i) { return ["v" + i, "pe" + i, "pd" + i, "pb" + i, "pc" + i]; }
  function peitoril() { return cx("pi", "Pingadeira", 0, "Peitoril - 0.02", "Lado_fora*Espessura_parede/2", "Largura + 0.04", 0.02, 0.06, "Granito", "Com_pingadeira"); }
  function comPeitoril(alt, invertido) {
    return [P("Peitoril", "comprimento", "instancia", alt, "Dimensões", "Altura do piso até a base do vão"), P("Com_pingadeira", "simnao", "tipo", true, "Construção", "Peitoril de granito com pingadeira"),
            F("Lado_fora", "numero", "instancia", invertido ? "Lado_folha" : "-Lado_folha", "Construção", "De que lado da parede é a rua (o peitoril pinga para lá)")];
  }
  function correr(id, nome, sinal, solidos, curso) { return { id: id, nome: nome, tipo: "correr", solidos: solidos, vetor: V(sinal, 0, 0), curso: curso }; }
  function gira(id, nome, tipo, solidos, x, y, z, ang, sentido) { return { id: id, nome: nome, tipo: tipo, solidos: solidos, eixo: V(x, y, z), angulo: S(ang), sentido: sentido }; }
  function fam(o) { o.previa = "modelador"; o.hospedagem = "parede"; if (!o.abertura) o.abertura = { largura: "Largura", altura: "Altura", peitoril: o.categoria === "janela" ? "Peitoril" : "0" }; return o; }

  /* ================================================================ PORTAS */
  function pivotante() {
    var s = batentes("Material_batente").concat(guarnicoes("Material_batente"));
    s.push(cx("fo", "Folha", 0, 0.010, 0, "Largura - 0.008", "Altura - 0.015", "Espessura_folha", "Material_folha"));
    s.push(cl("ma", "Puxador (lado 1)", "y", "Sinal_mao*(Largura/2 - 0.10)", "1.05 - Puxador_alt/2 + max(0; Puxador_alt/2 - 0.90)", "Espessura_folha/2 + 0.055", 0.016, "Puxador_alt", "Material_puxador"));
    s.push(cl("mb", "Puxador (lado 2)", "y", "Sinal_mao*(Largura/2 - 0.10)", "1.05 - Puxador_alt/2 + max(0; Puxador_alt/2 - 0.90)", "-(Espessura_folha/2 + 0.055)", 0.016, "Puxador_alt", "Material_puxador"));
    return fam({
      id: "ra-porta-pivotante", nome: "Porta pivotante (entrada)", categoria: "porta",
      descricao: "Porta de entrada larga que gira num pivô no piso e em cima, com folha ripada e puxador tubular nos dois lados. Abre o vão na parede.",
      parametros: [dim("Largura", 1.00, "Largura da folha"), dim("Altura", 2.10), dim("Espessura_folha", 0.045), dim("Batente", 0.05), dim("Pivo_dist", 0.15, "Do batente ao pivô: a parte da folha que gira para o outro lado"), dim("Puxador_alt", 1.20, "Comprimento do puxador"),
        P("Modelo_folha", "inteiro", "tipo", 5, "Construção", MODELO), parede()].concat(lado(false), mao(), [mat("Material_folha", "Madeira nogueira"), mat("Material_batente", "Madeira nogueira"), mat("Material_puxador", "Metal preto"), mat("Material_vidro", "Vidro"),
        F("Area_vao", "area", "tipo", "(Largura + 2*Batente) * (Altura + Batente)", "Quantidades")], guarn(),
        fonte("Pivotante de 1,00 e 1,20 × 2,10 e de 1,20 × 2,40: medidas de varejo (MadeiraMadeira, Lar Pontual, 12/2026). Distância do pivô, espessura da folha e puxador: prática de modelagem (C), conferir a porta comprada."), estado()),
      tipos: [tam("v100", 1.00, 2.10), tam("v120", 1.20, 2.10), tam("v120a", 1.20, 2.40)],
      abertura: { largura: "Largura + 2*Batente", altura: "Altura + Batente", peitoril: "0" }, solidos: s,
      partesMoveis: [gira("folha", "Folha da porta", "pivotante", ["fo", "ma", "mb"], "-Sinal_mao*(Largura/2 - Pivo_dist)", 0.010, 0, 90, "-Lado_folha*Sinal_mao")],
      quantitativo: qto("un", "Porta pivotante de madeira, com puxador")
    });
  }

  function aluminio(id, nome, desc, vidro) {
    var z = "Lado_folha*(Espessura_parede - Espessura_folha)/2", s = marcos("0", "Altura", EP, "Material_marco", true);
    s.push(cx("fo", "Folha", 0, 0.008, z, "Folha_larg - 0.006", "Altura - Marco - 0.012", "Espessura_folha", vidro ? "Material_vidro" : "Material_marco"));
    var x0 = "-(Folha_larg - 0.006)/2", e2 = "Espessura_folha + 0.002";
    if (vidro) s.push(mold("qe", "Perfil esquerdo", x0, 0.008, z, 0.068, "Altura - Marco - 0.012", e2, "Material_marco"), mold("qd", "Perfil direito", "(Folha_larg - 0.006)/2 - 0.068", 0.008, z, 0.068, "Altura - Marco - 0.012", e2, "Material_marco"),
      mold("qb", "Perfil de baixo", x0, 0.008, z, "Folha_larg - 0.006", 0.14, e2, "Material_marco"), mold("qc", "Perfil de cima", x0, "Altura - Marco - 0.004 - 0.068", z, "Folha_larg - 0.006", 0.068, e2, "Material_marco"));
    [0.156, "(Altura - Marco)/2 - 0.044", "Altura - Marco - 0.244"].forEach(function (y, i) { s.push(cl("dob" + i, "Dobradiça " + (i + 1), "y", "-Sinal_mao*(Folha_larg/2 - 0.003)", y, "Lado_folha*Espessura_parede/2", 0.006, 0.088, "Metal cromado")); });
    s.push(cl("ma", "Maçaneta (lado 1)", "x", "Sinal_mao*(Folha_larg/2 - 0.037) - 0.0575*(1 + Sinal_mao)", 1.05, z + " + (Espessura_folha/2 + 0.045)", 0.008, 0.115, "Metal cromado"));
    s.push(cl("mb", "Maçaneta (lado 2)", "x", "Sinal_mao*(Folha_larg/2 - 0.037) - 0.0575*(1 + Sinal_mao)", 1.05, z + " - (Espessura_folha/2 + 0.045)", 0.008, 0.115, "Metal cromado"));
    var par = [dim("Largura", 0.80, "Largura do vão (por fora do marco)"), dim("Altura", 2.10), dim("Marco", 0.045), dim("Espessura_folha", 0.032), F("Folha_larg", "comprimento", "tipo", "Largura - 2*Marco", "Dimensões", "Largura da folha"), parede()]
      .concat(lado(false), mao(), [mat("Material_marco", "Alumínio branco")]);
    if (vidro) par.push(mat("Material_vidro", "Vidro"));
    par = par.concat([F("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")], fonte("Porta de alumínio de abrir: SINAPI 06/2026 (94805 e 106145, 87 × 210, para vidro; 91341, veneziana, por m²); demais larguras pela grade de varejo." + PRATICA), estado());
    return fam({
      id: id, nome: nome, categoria: "porta", descricao: desc + " Abre o vão na parede.", parametros: par,
      tipos: [tam("a80", 0.80, 2.10), tam("a80p", 0.80, 2.10, { Material_marco: "Alumínio preto" }), tam("a90", 0.90, 2.10), tam("a90p", 0.90, 2.10, { Material_marco: "Alumínio preto" })].map(function (t) { t.nome += t.valores.Material_marco ? " preta" : " branca"; return t; }),
      solidos: s, partesMoveis: [gira("folha", "Folha da porta", "giro", ["fo", "ma", "mb"].concat(vidro ? ["qe", "qd", "qb", "qc"] : []), "Sinal_mao*(-Folha_larg/2 + 0.003)", 0.008, "Lado_folha*Espessura_parede/2", 90, "-Lado_folha*Sinal_mao")],
      quantitativo: qto("un", nome)
    });
  }

  function correrMais(nf) {
    var li = "(Largura - 2*Marco)", w = li + "/" + nf + " + 0.04", h = "Altura - Marco - 0.02", s = marcos("0", "Altura", "Espessura_parede", "Material_marco", true), partes, X, Z, i;
    if (nf === 3) { X = ["Sinal_mao*" + li + "/3", "0", "-Sinal_mao*" + li + "/3"]; Z = ["-Lado_folha*0.048", "0", "Lado_folha*0.048"]; }
    else { X = ["-3*" + li + "/8", "-" + li + "/8", li + "/8", "3*" + li + "/8"]; Z = ["-Lado_folha*0.024", "Lado_folha*0.024", "Lado_folha*0.024", "-Lado_folha*0.024"]; }
    for (i = 0; i < nf; i++) s = s.concat(envidracada(i + 1, "Folha " + (i + 1), X[i], "0.01", Z[i], w, h, 0.030, "Material_marco", "Material_folha"));
    partes = nf === 3 ? [correr("folha2", "Folha 2", "Sinal_mao", daFolha(2), li + "/3 - 0.02"), correr("folha3", "Folha 3", "Sinal_mao", daFolha(3), "2*" + li + "/3 - 0.04")]
                      : [correr("folha2", "Folha 2", -1, daFolha(2), li + "/4 - 0.02"), correr("folha3", "Folha 3", 1, daFolha(3), li + "/4 - 0.02")];
    return fam({
      id: "ra-porta-correr-" + nf + "f", nome: "Porta de correr " + nf + " folhas (alumínio e vidro)", categoria: "porta",
      descricao: nf === 3 ? "Porta de correr de três folhas em três trilhos: uma parada e duas que recolhem sobre ela, abrindo dois terços do vão. Abre o vão na parede."
                          : "Porta de correr de quatro folhas: as das pontas são paradas e as duas do meio correm para os lados, abrindo metade do vão no centro. Abre o vão na parede.",
      parametros: [dim("Largura", nf === 3 ? 2.40 : 3.00, "Largura do vão"), dim("Altura", 2.10), dim("Marco", 0.05), dim("Perfil_folha", 0.04, "Largura do perfil da folha"), parede()].concat(lado(false), nf === 3 ? mao() : [],
        [mat("Material_marco", "Alumínio branco"), mat("Material_folha", "Vidro"), F("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
        fonte("Porta de correr de " + nf + " folhas: dimensões de obra, feitas sob medida, sem tabela de fabricante lida." + PRATICA, "C"), estado()),
      tipos: nf === 3 ? [tam("t240", 2.40, 2.10), tam("t300", 3.00, 2.10), tam("t300a", 3.00, 2.40), tam("t300p", 3.00, 2.40, { Material_marco: "Alumínio preto" })].map(corDoAluminio)
                      : [tam("q300", 3.00, 2.10), tam("q400", 4.00, 2.10), tam("q400a", 4.00, 2.40), tam("q400p", 4.00, 2.40, { Material_marco: "Alumínio preto" })].map(corDoAluminio),
      solidos: s, partesMoveis: partes, quantitativo: qto("m2", "Porta de correr de " + nf + " folhas em alumínio com vidro")
    });
  }
  function corDoAluminio(t) { t.nome += /preto/i.test(t.valores.Material_marco || "") ? " preta" : ""; return t; }

  function aparente() {
    var s = batentes("Material_batente").concat(guarnicoes("Material_batente")), z = "Lado_folha*(Espessura_parede/2 + Guarnicao_esp + 0.010 + Espessura_folha/2)", zt = "Lado_folha*(Espessura_parede/2 + Guarnicao_esp + 0.010 + Espessura_folha/2)";
    s.push(cx("fo", "Folha", 0, 0.012, z, "Largura + 0.10", "Altura + 0.018", "Espessura_folha", "Material_folha"));
    s.push(cx("tr", "Trilho aparente", "-Sinal_mao*(Largura + 0.05)/2", "Altura + Batente + 0.055", zt, "2*Largura + 0.21", 0.04, 0.006, "Material_trilho"));
    s.push(cl("ma", "Puxador", "y", "Sinal_mao*(Largura/2 - 0.02)", 0.90, "Lado_folha*(Espessura_parede/2 + Guarnicao_esp + 0.050 + Espessura_folha)", 0.010, 0.30, "Material_trilho"));
    ["-1", "1"].forEach(function (d, i) { s.push(cx("ro" + i, "Roldana " + (i + 1), d + "*(Largura/2 - 0.07)", "Altura - 0.17", "Lado_folha*(Espessura_parede/2 + Guarnicao_esp + 0.0135 + Espessura_folha)", 0.04, "Batente + 0.31", 0.006, "Material_trilho")); });
    return fam({
      id: "ra-porta-correr-aparente", nome: "Porta de correr com trilho aparente", categoria: "porta",
      descricao: "Porta de correr de uma folha de madeira que corre por fora da parede, pendurada em roldanas no trilho aparente (tipo celeiro). Pede a parede livre ao lado do vão, na largura da folha. Abre o vão na parede.",
      parametros: [dim("Largura", 0.90, "Largura livre do vão"), dim("Altura", 2.10), dim("Espessura_folha", 0.035), dim("Batente", 0.05), P("Modelo_folha", "inteiro", "tipo", 0, "Construção", MODELO), parede()].concat(lado(false), mao(),
        [mat("Material_folha", "Madeira"), mat("Material_batente", "Madeira"), mat("Material_trilho", "Metal preto"), mat("Material_vidro", "Vidro"), F("Area_vao", "area", "tipo", "(Largura + 2*Batente) * (Altura + Batente)", "Quantidades")], guarn(),
        fonte("Porta de madeira de correr com trilho: SINAPI 06/2026 (106148). Sobra da folha (5 cm de cada lado), trilho de 40 × 6 mm e roldanas: prática de modelagem (C), conferir o kit comprado."), estado()),
      tipos: [tam("r80", 0.80, 2.10), tam("r90", 0.90, 2.10), tam("r100", 1.00, 2.10)],
      abertura: { largura: "Largura + 2*Batente", altura: "Altura + Batente", peitoril: "0" }, solidos: s,
      partesMoveis: [correr("folha", "Folha da porta", "-Sinal_mao", ["fo", "ma", "ro0", "ro1"], "Largura + 0.05")],
      quantitativo: qto("un", "Porta de madeira de correr com trilho aparente")
    });
  }

  function temperado(nf) {
    var s = [], d2 = nf === 2, partes = [];
    (d2 ? [["1", "Folha esquerda (vidro)", "-Largura/4", "-1", "1"], ["2", "Folha direita (vidro)", "Largura/4", "1", "-1"]] : [["1", "Folha (vidro)", "0", "-Sinal_mao", "Sinal_mao"]]).forEach(function (f) {
      var w = d2 ? "Largura/2 - 0.006" : "Largura - 0.008", ferr = "*(Largura/2 - 0.0865)", xp = d2 ? f[4] + "*(-0.152)" : "Sinal_mao*(Largura/2 - 0.154)";
      s.push(cx("fo" + f[0], f[1], f[2], 0.010, 0, w, "Altura - 0.016", "Espessura_folha", "Material_vidro"),
        mold("fb" + f[0], "Dobradiça de baixo " + f[0], f[3] + ferr + " - 0.0825", 0.006, 0, 0.165, 0.054, 0.032, "Material_ferragem"), mold("fc" + f[0], "Dobradiça de cima " + f[0], f[3] + ferr + " - 0.0825", "Altura - 0.056", 0, 0.165, 0.054, 0.032, "Material_ferragem"),
        cl("ma" + f[0], "Puxador " + f[0] + " (lado 1)", "y", xp, 0.80, 0.050, 0.0125, 0.45, "Material_ferragem"), cl("mb" + f[0], "Puxador " + f[0] + " (lado 2)", "y", xp, 0.80, -0.050, 0.0125, 0.45, "Material_ferragem"));
      var meus = ["fo", "fb", "fc", "ma", "mb"].map(function (q) { return q + f[0]; });
      partes.push(d2 ? gira(f[0] === "1" ? "folha_e" : "folha_d", f[0] === "1" ? "Folha esquerda" : "Folha direita", "pivotante", meus, f[3] + "*(Largura/2 - Pivo_dist)", 0.010, 0, 90, f[0] === "1" ? "-Lado_folha" : "Lado_folha")
                     : gira("folha", "Folha da porta", "pivotante", meus, "-Sinal_mao*(Largura/2 - Pivo_dist)", 0.010, 0, 90, "-Lado_folha*Sinal_mao"));
    });
    return fam({
      id: "ra-porta-vidro-temperado" + (d2 ? "-2f" : ""), nome: "Porta de vidro temperado" + (d2 ? " 2 folhas" : ""), categoria: "porta",
      descricao: (d2 ? "Porta de duas folhas de vidro temperado de 10 mm" : "Porta de abrir de vidro temperado de 10 mm") + ", sem quadro: dobradiças de canto, mola de piso, fechadura e puxador tubular. Abre o vão na parede.",
      parametros: [dim("Largura", d2 ? 1.80 : 0.90, "Largura do vão"), dim("Altura", 2.10), dim("Espessura_folha", 0.010, "Espessura do vidro"), dim("Pivo_dist", 0.055, "Da borda ao pivô da mola de piso"), parede()].concat(lado(false), d2 ? [] : mao(),
        [mat("Material_vidro", "Vidro temperado"), mat("Material_ferragem", "Metal cromado"), F("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
        fonte(d2 ? "Porta de vidro temperado de 10 mm, 2 folhas de 90 × 210: SINAPI 06/2026 (102185). Ferragens, puxador e mola: prática de modelagem (C), conferir o conjunto comprado."
                 : "Porta de vidro temperado de 10 mm: SINAPI 06/2026 (106318, 70 × 210; 106319, 80 × 210; 102184, 90 × 210; 106320, 120 × 210). Ferragens, puxador e mola: prática de modelagem (C), conferir o conjunto comprado.", "B"), estado()),
      tipos: d2 ? [tam("g160", 1.60, 2.10), tam("g180", 1.80, 2.10)] : [tam("g70", 0.70, 2.10), tam("g80", 0.80, 2.10), tam("g90", 0.90, 2.10), tam("g120", 1.20, 2.10)],
      solidos: s, partesMoveis: partes, quantitativo: qto("un", "Porta de vidro temperado de 10 mm" + (d2 ? ", 2 folhas" : ", 1 folha") + ", com ferragens e mola de piso")
    });
  }

  function cortaFogo(nf) {
    var s = batentes("Material_batente"), d2 = nf === 2, z = "Lado_folha*(Espessura_parede - Espessura_folha)/2", zb = "Lado_folha*(Espessura_parede/2 - Espessura_folha - 0.055)", zf = "Lado_folha*(Espessura_parede/2 + 0.040)", partes = [];
    (d2 ? [["e", "Folha esquerda", "-Largura/4", "-1", "1"], ["d", "Folha direita", "Largura/4", "1", "-1"]] : [["o", "Folha", "0", "-Sinal_mao", "Sinal_mao"]]).forEach(function (f) {
      var w = d2 ? "(Largura/2 - 0.006)" : "(Largura - 0.008)", xm = d2 ? f[4] + "*(-0.077)" : "Sinal_mao*(Largura/2 - 0.079)";
      s.push(cx("f" + f[0], f[1], f[2], 0.008, z, w, "Altura - 0.012", "Espessura_folha", "Material_folha"),
        cl("ma" + f[0], "Maçaneta " + f[0], "x", xm + " - 0.06", 1.05, zf, 0.009, 0.12, "Metal cromado", d2 && f[0] === "e" ? "nao Barra_antipanico" : null),
        cl("bp" + f[0], "Barra antipânico " + f[0], "x", f[2] + " - (" + w + " - 0.12)/2", 1.0, zb, 0.0125, w + " - 0.12", "Metal cromado", "Barra_antipanico"));
      [0.185, "Altura/2 - 0.065", "Altura - 0.315"].forEach(function (y, i) { s.push(cl("dob" + f[0] + i, "Dobradiça " + f[0] + (i + 1), "y", f[3] + "*(Largura/2 - 0.004)", y, "Lado_folha*Espessura_parede/2", 0.010, 0.13, "Metal cromado")); });
      partes.push(gira(d2 ? "folha_" + f[0] : "folha", f[1] + (d2 ? "" : " da porta"), "giro", ["f" + f[0], "ma" + f[0], "bp" + f[0]], f[3] + "*(Largura/2 - 0.004)", 0.008, "Lado_folha*Espessura_parede/2", 90, d2 ? (f[0] === "e" ? "-Lado_folha" : "Lado_folha") : "-Lado_folha*Sinal_mao"));
    });
    return fam({
      id: "ra-porta-corta-fogo" + (d2 ? "-2f" : ""), nome: "Porta corta-fogo" + (d2 ? " 2 folhas" : ""), categoria: "porta",
      descricao: (d2 ? "Porta corta-fogo de duas folhas" : "Porta corta-fogo de uma folha") + " de aço pintado, com batente de chapa. Tem tipos com barra antipânico do lado de quem empurra. Abre o vão na parede.",
      parametros: [dim("Largura", d2 ? 1.60 : 0.90, "Largura livre"), dim("Altura", 2.10), dim("Espessura_folha", 0.05), dim("Batente", 0.05), P("Barra_antipanico", "simnao", "tipo", d2, "Construção", "Barra antipânico do lado de quem empurra a folha"), P("Tempo_fogo", "texto", "tipo", "", "Construção", "Classe de resistência ao fogo: P-60, P-90 ou P-120 (do projeto de incêndio; vazio = não definida)"), parede()].concat(lado(false), d2 ? [] : mao(),
        [mat("Material_folha", "Aço pintado cinza"), mat("Material_batente", "Aço pintado cinza"), F("Area_vao", "area", "tipo", "(Largura + 2*Batente) * (Altura + Batente)", "Quantidades")],
        fonte("Porta corta-fogo de 5 cm: SINAPI 06/2026 (" + (d2 ? "106141, 160 × 210, com barra antipânico" : "106139 e 106140, 80 × 210, sem e com barra antipânico; 90838, 90 × 210") + "). Classe de resistência ao fogo (P-60, P-90, P-120): escolha no tipo; é do projeto de incêndio. Batente e ferragens: prática de modelagem (C)."), estado()),
      tipos: d2 ? [tam("k160", 1.60, 2.10), tam("k180", 1.80, 2.10)].map(function (t) { t.nome += " com barra antipânico"; return t; })
                : [tam("k80", 0.80, 2.10), tam("k90", 0.90, 2.10), tam("k80b", 0.80, 2.10, { Barra_antipanico: true }), tam("k90b", 0.90, 2.10, { Barra_antipanico: true }),
                   /* Fase 3 das folhas nas normas (29/12/2026): a planta do Bombeiro (IT 03, Anexo D.14) tem um símbolo por classe */
                   tam("p60-90", 0.90, 2.10, { Tempo_fogo: "P-60" }), tam("p90-90", 0.90, 2.10, { Tempo_fogo: "P-90" }), tam("p120-90", 0.90, 2.10, { Tempo_fogo: "P-120" }), tam("p60-90b", 0.90, 2.10, { Tempo_fogo: "P-60", Barra_antipanico: true }), tam("p90-90b", 0.90, 2.10, { Tempo_fogo: "P-90", Barra_antipanico: true })
                  ].map(function (t) { if (t.valores.Tempo_fogo) t.nome = t.valores.Tempo_fogo + " " + t.nome; if (t.valores.Barra_antipanico) t.nome += " com barra antipânico"; return t; }),
      abertura: { largura: "Largura + 2*Batente", altura: "Altura + Batente", peitoril: "0" }, solidos: s, partesMoveis: partes,
      quantitativo: qto("un", "Porta corta-fogo" + (d2 ? ", 2 folhas" : ", 1 folha"))
    });
  }

  /* =============================================================== JANELAS */
  var LIV = "(Largura - 2*Marco)";
  function janelaCorrer4() {
    var s = marcos("Peitoril", "Altura", 0.078, "Material_marco"), w = LIV + "/4 + 0.03", X = ["-3*" + LIV + "/8", "-" + LIV + "/8", LIV + "/8", "3*" + LIV + "/8"], Z = ["-Lado_folha*0.0195", "Lado_folha*0.0195", "Lado_folha*0.0195", "-Lado_folha*0.0195"], i;
    for (i = 0; i < 4; i++) s = s.concat(envidracada(i + 1, "Folha " + (i + 1) + " (vidro)", X[i], "Peitoril + Marco", Z[i], w, "Altura - 2*Marco", 0.020, "Material_marco", "Material_vidro"));
    s.push(peitoril());
    return fam({
      id: "ra-janela-correr-4f", nome: "Janela de correr 4 folhas", categoria: "janela",
      descricao: "Janela de correr de quatro folhas de vidro: as das pontas são paradas e as duas do meio correm para os lados. Com peitoril. Abre o vão na parede.",
      parametros: [dim("Largura", 2.00), dim("Altura", 1.20), dim("Marco", 0.045), dim("Perfil_folha", 0.03, "Largura do perfil da folha"), parede()].concat(comPeitoril(1.10), lado(false),
        [mat("Material_marco", "Alumínio branco"), mat("Material_vidro", "Vidro"), F("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
        fonte("Janela de 4 folhas: Esquadrivax 100 × 100/120/150/200 (docs/arquitetura/esquadrias/REGRAS-JANELAS.md); SINAPI 06/2026 (105809, 150 × 120)." + PRATICA), estado()),
      tipos: [tam("n1510", 1.50, 1.00), tam("n1512", 1.50, 1.20), tam("n2012", 2.00, 1.20), tam("n2012p", 2.00, 1.20, { Material_marco: "Alumínio preto" })].map(corDoAluminio),
      solidos: s, partesMoveis: [correr("folha2", "Folha 2", -1, daFolha(2), LIV + "/4 - 0.02"), correr("folha3", "Folha 3", 1, daFolha(3), LIV + "/4 - 0.02")],
      quantitativo: qto("m2", "Janela de correr de 4 folhas em alumínio com vidro")
    });
  }

  function veneziana() {
    var s = marcos("Peitoril", "Altura", 0.108, "Material_marco"), w = LIV + "/2 + 0.02", h = "Altura - 2*Marco", y = "Peitoril + Marco";
    s = s.concat(envidracada(1, "Folha 1 (vidro)", "-Sinal_mao*" + LIV + "/4", y, "Lado_folha*0.036", w, h, 0.020, "Material_marco", "Material_vidro"));
    s.push(cx("v2", "Folha 2 (veneziana)", "-Sinal_mao*" + LIV + "/4", y, 0, w, h, 0.020, "Material_marco"), cx("v3", "Folha 3 (veneziana parada)", "Sinal_mao*" + LIV + "/4", y, "-Lado_folha*0.036", w, h, 0.020, "Material_marco"), peitoril());
    return fam({
      id: "ra-janela-veneziana", nome: "Janela veneziana 3 folhas", categoria: "janela",
      descricao: "Janela de quarto em três trilhos: veneziana parada por fora, veneziana que corre no meio e folha de vidro por dentro. Com peitoril. Abre o vão na parede.",
      parametros: [dim("Largura", 1.20), dim("Altura", 1.00), dim("Marco", 0.045), dim("Perfil_folha", 0.03, "Largura do perfil da folha"), parede()].concat(comPeitoril(1.10), lado(false), mao(),
        [mat("Material_marco", "Alumínio branco"), mat("Material_vidro", "Vidro"), F("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
        fonte("Veneziana de 3 folhas: Sasazaki Alumifort 120 × 100, 150 × 100 e 150 × 120 (docs/arquitetura/esquadrias/REGRAS-JANELAS.md); SINAPI 06/2026 (94572, 100 × 120, 2 venezianas e 1 vidro)." + PRATICA), estado()),
      tipos: [tam("w1012", 1.00, 1.20), tam("w1210", 1.20, 1.00), tam("w1510", 1.50, 1.00), tam("w1512", 1.50, 1.20), tam("w1512p", 1.50, 1.20, { Material_marco: "Alumínio preto" })].map(corDoAluminio),
      solidos: s, partesMoveis: [correr("folha1", "Folha de vidro", "Sinal_mao", daFolha(1), LIV + "/2 - 0.02"), correr("folha2", "Veneziana que corre", "Sinal_mao", ["v2"], LIV + "/2 - 0.02")],
      quantitativo: qto("m2", "Janela veneziana de 3 folhas em alumínio (2 venezianas e 1 vidro)")
    });
  }

  function integrada() {
    var s = [cx("mi", "Marco inferior", 0, "Peitoril", 0, LIV, "Marco", 0.117, "Material_marco"), cx("me", "Marco esquerdo", "-(Largura - Marco)/2", "Peitoril", 0, "Marco", "Altura - Caixa_persiana", 0.117, "Material_marco"), cx("md", "Marco direito", "(Largura - Marco)/2", "Peitoril", 0, "Marco", "Altura - Caixa_persiana", 0.117, "Material_marco"),
             cx("cp", "Caixa da persiana", 0, "Peitoril + Altura - Caixa_persiana", 0, "Largura", "Caixa_persiana", 0.137, "Material_marco")], w = LIV + "/2 + 0.02", h = "Altura - Caixa_persiana - Marco", y = "Peitoril + Marco";
    s = s.concat(envidracada(1, "Folha 1 (vidro)", "-Sinal_mao*" + LIV + "/4", y, "Lado_folha*0.039", w, h, 0.020, "Material_marco", "Material_vidro"), envidracada(2, "Folha 2 (vidro)", "Sinal_mao*" + LIV + "/4", y, "0", w, h, 0.020, "Material_marco", "Material_vidro"));
    s.push(cx("ps", "Persiana", 0, "Peitoril + Altura - Caixa_persiana - (Altura - Caixa_persiana - Marco)*Persiana_baixada", "-Lado_folha*0.039", LIV, "(Altura - Caixa_persiana - Marco)*Persiana_baixada", 0.010, "Material_persiana", "(Altura - Caixa_persiana - Marco)*Persiana_baixada > 0.05"), peitoril());
    return fam({
      id: "ra-janela-integrada", nome: "Janela com persiana integrada", categoria: "janela",
      descricao: "Janela de duas folhas de vidro com a persiana de enrolar no mesmo conjunto: a caixa fica em cima e as lâminas descem por fora. Com peitoril. Abre o vão na parede.",
      parametros: [dim("Largura", 1.20), dim("Altura", 1.20, "Altura do vão, com a caixa da persiana"), dim("Marco", 0.045), dim("Perfil_folha", 0.03, "Largura do perfil da folha"), dim("Caixa_persiana", 0.17, "Altura da caixa da persiana"),
        P("Persiana_baixada", "numero", "instancia", 0.3, "Abertura", "Quanto da persiana está baixado: 0 recolhida, 1 fechada. Só no desenho."), parede()].concat(comPeitoril(1.10), lado(false), mao(),
        [mat("Material_marco", "Alumínio branco"), mat("Material_vidro", "Vidro"), mat("Material_persiana", "Alumínio branco"), F("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
        fonte("Janela com persiana integrada de 120 × 120: SINAPI 06/2026 (94571); demais tamanhos pela mesma grade das janelas de correr. Caixa da persiana (17 cm) e lâminas: prática de modelagem (C), conferir a linha do fabricante."), estado()),
      tipos: [tam("i1212", 1.20, 1.20), tam("i1512", 1.50, 1.20), tam("i1512p", 1.50, 1.20, { Material_marco: "Alumínio preto", Material_persiana: "Alumínio preto" }), tam("i2012", 2.00, 1.20)].map(corDoAluminio),
      solidos: s, partesMoveis: [correr("folha1", "Folha 1 (corre sobre a folha 2)", "Sinal_mao", daFolha(1), LIV + "/2 - 0.02")],
      quantitativo: qto("m2", "Janela de correr em alumínio com persiana integrada")
    });
  }

  function maximAr() {
    var s = marcos("Peitoril", "Altura", 0.060, "Material_marco");
    s = s.concat(envidracada(1, "Folha (vidro)", "0", "Peitoril + Marco", "Lado_folha*0.008", LIV, "Altura - 2*Marco", 0.020, "Material_marco", "Material_vidro"), [peitoril()]);
    return fam({
      id: "ra-janela-maxim-ar", nome: "Janela maxim-ar", categoria: "janela",
      descricao: "Janela de uma folha presa em cima, que projeta para fora (banheiro, lavabo, cozinha). Com peitoril. Abre o vão na parede.",
      parametros: [dim("Largura", 0.80), dim("Altura", 0.60), dim("Marco", 0.035), dim("Perfil_folha", 0.035, "Largura do perfil da folha"), parede()].concat(comPeitoril(1.50, true), lado(true),
        [mat("Material_marco", "Alumínio branco"), mat("Material_vidro", "Vidro"), F("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
        fonte("Maxim-ar de uma folha: Sasazaki Alumifit 60 × 60, varejo 60 × 100 e 80 × 60 (docs/arquitetura/esquadrias/REGRAS-JANELAS.md; Telhanorte, 12/2026); SINAPI 06/2026 (94569, 60 × 80). Ângulo de abertura (70°)." + PRATICA), estado()),
      tipos: [tam("x6060", 0.60, 0.60), tam("x8060", 0.80, 0.60), tam("x10060", 1.00, 0.60), tam("x6080", 0.60, 0.80), tam("x8060p", 0.80, 0.60, { Material_marco: "Alumínio preto" })].map(corDoAluminio),
      solidos: s, partesMoveis: [gira("folha", "Folha", "basculante", daFolha(1), 0, "Peitoril + Altura - Marco", 0, 70, "-Lado_folha")],
      quantitativo: qto("m2", "Janela maxim-ar em alumínio com vidro")
    });
  }

  function vidroFixo() {
    var s = marcos("Peitoril", "Altura", 0.050, "Material_marco");
    s.push(cx("v1", "Vidro fixo", 0, "Peitoril + Marco", 0, LIV, "Altura - 2*Marco", 0.006, "Material_vidro"), peitoril());
    return fam({
      id: "ra-janela-vidro-fixo", nome: "Vidro fixo (caixilho)", categoria: "janela",
      descricao: "Caixilho de alumínio com vidro que não abre: ilumina, mas não ventila. Com peitoril. Abre o vão na parede.",
      parametros: [dim("Largura", 1.00), dim("Altura", 1.00), dim("Marco", 0.035), P("Vidro_fixo", "simnao", "tipo", true, "Construção", "Não abre: não conta para a ventilação do ambiente"), parede()].concat(comPeitoril(1.10), lado(false),
        [mat("Material_marco", "Alumínio preto"), mat("Material_vidro", "Vidro"), F("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
        fonte("Caixilho fixo de alumínio: SINAPI 06/2026 (100674, por m²); tamanhos sob medida, sem tabela de fabricante lida." + PRATICA, "C")),
      tipos: [tam("f6060", 0.60, 0.60), tam("f1010", 1.00, 1.00), tam("f1212", 1.20, 1.20), tam("f1510", 1.50, 1.00), tam("f2004", 2.00, 0.40)],
      solidos: s, quantitativo: qto("m2", "Caixilho fixo em alumínio com vidro")
    });
  }

  function abrirMadeira() {
    var z = "Lado_folha*(Espessura_parede - Espessura_folha)/2", W = "(Largura - 2*Batente)", y = "Peitoril + Batente", h = "Altura - 2*Batente";
    var s = [cx("mi", "Batente inferior", 0, "Peitoril", 0, W, B1, EP, "Material_batente"), cx("ms", "Batente superior", 0, "Peitoril + Altura - Batente", 0, W, B1, EP, "Material_batente"), cx("me", "Batente esquerdo", "-(Largura - Batente)/2", "Peitoril", 0, B1, "Altura", EP, "Material_batente"), cx("md", "Batente direito", "(Largura - Batente)/2", "Peitoril", 0, B1, "Altura", EP, "Material_batente"),
      cx("f1", "Folha esquerda", "-" + W + "/4", y, z, W + "/2 - 0.004", h, "Espessura_folha", "Material_folha"), cx("f2", "Folha direita", W + "/4", y, z, W + "/2 - 0.004", h, "Espessura_folha", "Material_folha"), peitoril()];
    return fam({
      id: "ra-janela-abrir-madeira", nome: "Janela de madeira de abrir", categoria: "janela",
      descricao: "Janela de madeira de duas folhas de abrir, com vidro em quadros ou veneziana, batente e guarnição. Com peitoril. Abre o vão na parede.",
      parametros: [dim("Largura", 1.20), dim("Altura", 1.20), dim("Batente", 0.045), dim("Espessura_folha", 0.035), P("Modelo_folha", "inteiro", "tipo", 3, "Construção", "3 vidro em quadros · 4 veneziana"), parede()].concat(comPeitoril(1.00, true), lado(true),
        [mat("Material_folha", "Madeira"), mat("Material_batente", "Madeira"), mat("Material_vidro", "Vidro"), F("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
        fonte("Janela de madeira de 2 folhas de abrir com venezianas: SINAPI 06/2026 (100665 a 100667); tamanhos da grade comum de janela. Travessas, palhetas e seções: prática de modelagem (C), conferir a marcenaria."), estado()),
      tipos: [tam("d1010", 1.00, 1.00), tam("d1212", 1.20, 1.20), tam("d1512", 1.50, 1.20), tam("d1212v", 1.20, 1.20, { Modelo_folha: 4 }), tam("d1512v", 1.50, 1.20, { Modelo_folha: 4 })].map(function (t) { t.nome += t.valores.Modelo_folha === 4 ? " veneziana" : " com vidro"; return t; }),
      solidos: s, partesMoveis: [gira("folha_e", "Folha esquerda", "giro", ["f1"], "-" + W + "/2 + 0.003", y, "Lado_folha*Espessura_parede/2", 90, "-Lado_folha"), gira("folha_d", "Folha direita", "giro", ["f2"], W + "/2 - 0.003", y, "Lado_folha*Espessura_parede/2", 90, "Lado_folha")],
      quantitativo: qto("m2", "Janela de madeira de 2 folhas de abrir")
    });
  }

  function janelaTemperada(nf) {
    var d4 = nf === 4, s = [cx("mi", "Trilho de baixo", 0, "Peitoril", 0, "Largura", 0.024, 0.052, "Material_marco"), cx("ms", "Trilho de cima", 0, "Peitoril + Altura - 0.045", 0, "Largura", 0.045, 0.052, "Material_marco"), cx("me", "Perfil U esquerdo", "-Largura/2 + 0.010", "Peitoril + 0.024", 0, 0.020, "Altura - 0.069", 0.052, "Material_marco"), cx("md", "Perfil U direito", "Largura/2 - 0.010", "Peitoril + 0.024", 0, 0.020, "Altura - 0.069", 0.052, "Material_marco")];
    var X = d4 ? ["-3*Largura/8", "-Largura/8", "Largura/8", "3*Largura/8"] : ["-Sinal_mao*(Largura/4 - 0.0155)", "Sinal_mao*(Largura/4 - 0.0155)"], Z = d4 ? ["-Lado_folha*0.012", "Lado_folha*0.012", "Lado_folha*0.012", "-Lado_folha*0.012"] : ["Lado_folha*0.012", "-Lado_folha*0.012"], i;
    for (i = 0; i < nf; i++) s.push(cx("v" + (i + 1), "Folha " + (i + 1) + " (vidro)", X[i], "Peitoril + 0.012", Z[i], d4 ? "Largura/4 + 0.02" : "Largura/2 + 0.019", "Altura - 0.039", "Espessura_vidro", "Material_vidro"));
    s.push(peitoril());
    return fam({
      id: "ra-janela-temperado-" + nf + "f", nome: "Janela de vidro temperado " + nf + " folhas", categoria: "janela",
      descricao: (d4 ? "Janela de correr de vidro temperado de 8 mm, quatro folhas: as das pontas são paradas e as do meio correm para os lados."
                     : "Janela de correr de vidro temperado de 8 mm, duas folhas: uma parada e uma que corre.") + " Sem quadro nas folhas, com trilhos e perfis de alumínio e fecho de bater. Com peitoril. Abre o vão na parede.",
      parametros: [dim("Largura", d4 ? 2.00 : 1.20), dim("Altura", d4 ? 1.20 : 1.00), dim("Espessura_vidro", 0.008), parede()].concat(comPeitoril(1.10), lado(false), d4 ? [] : mao(),
        [mat("Material_marco", "Alumínio"), mat("Material_vidro", "Vidro temperado"), mat("Material_ferragem", "Metal cromado"), F("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
        fonte("Vidro temperado de 8 mm em perfil U: SINAPI 06/2026 (102180, por m²); tamanhos sob medida (vidraçaria), sem tabela de fabricante lida. Trilhos e fecho: prática de modelagem (C), conferir o kit.", "C"), estado()),
      tipos: d4 ? [tam("z1512", 1.50, 1.20), tam("z2012", 2.00, 1.20), tam("z2012p", 2.00, 1.20, { Material_marco: "Alumínio preto", Material_ferragem: "Metal preto" }), tam("z3012", 3.00, 1.20)].map(corDoAluminio)
                : [tam("y1010", 1.00, 1.00), tam("y1210", 1.20, 1.00), tam("y1512", 1.50, 1.20), tam("y1210p", 1.20, 1.00, { Material_marco: "Alumínio preto", Material_ferragem: "Metal preto" })].map(corDoAluminio),
      solidos: s, partesMoveis: d4 ? [correr("folha2", "Folha 2", -1, ["v2"], "Largura/4 - 0.03"), correr("folha3", "Folha 3", 1, ["v3"], "Largura/4 - 0.03")] : [correr("folha1", "Folha 1 (corre sobre a folha 2)", "Sinal_mao", ["v1"], "Largura/2 - 0.04")],
      quantitativo: qto("m2", "Janela de vidro temperado de 8 mm, " + nf + " folhas")
    });
  }

  /* ================================================================ A LISTA */
  function lista(achar) {
    var CORRER = [tam("c160", 1.60, 2.10), tam("c200", 2.00, 2.10), tam("c240", 2.40, 2.10), tam("c200a", 2.00, 2.40)], JAN = [tam("j1010", 1.00, 1.00), tam("j1210", 1.20, 1.00), tam("j1510", 1.50, 1.00), tam("j1512", 1.50, 1.20), tam("j2012", 2.00, 1.20)];
    function cor(base, id, nome, material, tipos, desc) { return copia(achar, base, id, nome, desc, { Material_marco: material }, [], clone(tipos), null, nome); }
    var dc = "Porta de correr de duas folhas em alumínio ", dj = "Janela de correr de duas folhas em alumínio ", fim = " com vidro. Abre o vão na parede.";
    return [
      madeira(achar, "ra-porta-lisa-branca", "Porta lisa branca", 0, "Laca branca", "lisa, pintada de branco"),
      madeira(achar, "ra-porta-frisada", "Porta frisada branca", 1, "Laca branca", "com frisos horizontais, pintada de branco"),
      madeira(achar, "ra-porta-almofadada", "Porta almofadada", 2, "Madeira", "de madeira com almofadas"),
      madeira(achar, "ra-porta-com-vidro", "Porta de madeira com vidro", 3, "Madeira", "de madeira com vidro na parte de cima", [mat("Material_vidro", "Vidro")]),
      madeira(achar, "ra-porta-madeira-veneziana", "Porta de madeira veneziana", 4, "Madeira", "de madeira com palhetas de ventilação"),
      madeira(achar, "ra-porta-ripada", "Porta ripada", 5, "Madeira nogueira", "de madeira com ripas em pé"),
      pivotante(),
      aluminio("ra-porta-aluminio-vidro", "Porta de alumínio com vidro", "Porta de abrir de alumínio com vidro e travessa larga embaixo.", true),
      aluminio("ra-porta-aluminio-veneziana", "Porta de alumínio veneziana", "Porta de abrir de alumínio com palhetas de ventilação."),
      aluminio("ra-porta-aluminio-lambril", "Porta de alumínio lambril", "Porta de abrir de alumínio fechada, com réguas deitadas."),
      cor("ra-porta-correr", "ra-porta-correr-branca", "Porta de correr 2 folhas branca", "Alumínio branco", CORRER, dc + "branco" + fim),
      cor("ra-porta-correr", "ra-porta-correr-preta", "Porta de correr 2 folhas preta", "Alumínio preto", CORRER, dc + "preto" + fim),
      correrMais(3), correrMais(4), aparente(), temperado(1), temperado(2), cortaFogo(1), cortaFogo(2),
      cor("ra-janela-correr", "ra-janela-correr-branca", "Janela de correr 2 folhas branca", "Alumínio branco", JAN, dj + "branco" + fim),
      cor("ra-janela-correr", "ra-janela-correr-preta", "Janela de correr 2 folhas preta", "Alumínio preto", JAN, dj + "preto" + fim),
      janelaCorrer4(), veneziana(), integrada(), maximAr(), janelaTemperada(2), janelaTemperada(4), vidroFixo(), abrirMadeira()
    ].filter(Boolean);
  }

  var FamiliasEsq = { lista: lista };
  global.FamiliasEsq = FamiliasEsq;
  if (typeof module !== "undefined" && module.exports) module.exports = FamiliasEsq;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
