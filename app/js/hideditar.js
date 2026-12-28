/* =====================================================================
 * hideditar.js — EDITAR O TUBO (motor puro, ES5, Node-testável; 01/12/2026, noite do fluxo à mão, frente F3). Global: HidEditar.
 * A fiação é js/hideditarui.js (botão direito no tubo e painel "Editar" da aba do tubo). Aqui não há tela nem estado: cada função recebe o
 * estado do editor ({ instalacoes, familias }) e devolve  { ok, ops, avisos, motivo, mensagem, ids, apagados, ... }  — as ops vão num
 * lote só (um Ctrl+Z desfaz o gesto inteiro). Recusa = { ok:false, motivo, erro (o mesmo texto), ops:[] }.
 *
 * IDEIAS: plugins de MEP (pesquisa de 01/12): dividir/alinhar cota (BIM-IT Pipe), desvio de 2 joelhos de 45° e ponto de inspeção (BIM9_Connect).
 *
 *   dividir(estado, id, onde, o)     parte o tubo em dois, no ponto clicado (planta) ou a uma distância da ponta. SEM luva: as duas pontas do
 *                                    corte levam a marca partidoFim/partidoIni (biminst.js) e a rede não deduz conexão nenhuma no nó.
 *   unir(estado, idA, idB, o)        dois trechos em linha, mesmo sistema/DN/material, nó só deles → um trecho (o de montante guarda o id).
 *   estender(estado, id, idAlvo, o)  a ponta solta cresce na PRÓPRIA direção até o eixo do outro tubo e liga (água: tê; esgoto: junção 45°).
 *   desvio(estado, id, onde, o)      45° + reta paralela + 45° (lateral, todo sistema) ou por cima/por baixo (só pressão: água fria/quente).
 *   alinharCota(estado, ids, ref, o) vários tubos de água ficam na cota do de referência (centro/topo/fundo); usa o HidSubirTubo por tubo.
 *   inspecao(estado, id, onde, o)    tê de inspeção no esgoto deitado (a peça em linha que o catálogo já tem: NBR 8160 4.2.5.5).
 *
 * REGRAS (não se quebram): nenhuma conexão a mais (cada função CONFERE a rede antes e depois e recusa se a conta não fecha); esgoto nunca
 * sobe contra o escoamento e respeita BimInst.declMinDn; ângulos só 45° e 90°. Nenhum valor de norma aqui: a declividade é do biminst/HidNormas.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }   // hid:ok o biminst grava x e z com 4 casas (0,1 mm)
  function r6(v) { return Math.round(v * 1e6) / 1e6; }       // hid:ok e a cota com 6
  function cp(o) { return JSON.parse(JSON.stringify(o)); }
  function d3(a, b) { var x = a.x - b.x, y = a.y - b.y, z = a.z - b.z; return Math.sqrt(x * x + y * y + z * z); }
  function hz(a, b) { var x = a.x - b.x, z = a.z - b.z; return Math.sqrt(x * x + z * z); }
  function cm(v) { return String(Math.round(Math.abs(v) * 1000) / 10).replace(".", ","); }   // hid:ok m → cm com 1 casa
  function pct(v) { return String(Math.round(v * 100) / 100).replace(".", ","); }            // hid:ok % com 2 casas
  function listaIds(a) { return a.length > 1 ? a.slice(0, -1).join(", ") + " e " + a[a.length - 1] : String(a[0]); }
  function pct3(v) { return String(Math.round(v * 1000) / 1000).replace(".", ","); }          // hid:ok % com 3 casas: "foi de 2% para 2%" não diz nada, então 2% → 2,004%
  function pm(v, ref) { return pct(v) === pct(ref) ? pct3(v) : pct(v); }   // hid:ok "está com 2%, abaixo da mínima de 2%" não diz nada: com as 2 casas iguais, 3 casas
  function setaPara(a, b) { var t = pct(a) === pct(b); return (t ? pct3(a) : pct(a)) + "% → " + (t ? pct3(b) : pct(b)) + "%"; }   // hid:ok mesma regra do dePara, em seta
  /* a queda perdida em mm quando nem as 3 casas mostram a diferença (tubo comprido: "0,5% → 0,5%" não diz o que se perde) */
  function perdaMm(L, a, b) { return L > 0 && pct3(a / L * 100) === pct3(b / L * 100) ? ": " + String(Math.max(0.1, Math.round((a - b) * 1e4) / 10)).replace(".", ",") + " mm de queda a menos" : ""; }   // hid:ok % · m → mm com 1 casa
  function dePara(a, b) { var t = pct(a) === pct(b); return "de " + (t ? pct3(a) : pct(a)) + "% para " + (t ? pct3(b) : pct(b)) + "%"; }

  /* GEOMETRIA DE DESENHO (não é norma) */
  var MIN_DIVISAO = 0.05;        // hid:ok cada metade de um tubo dividido tem pelo menos 5 cm (o biminst recusa menos de 5 mm; a queda mínima genérica é a mesma)
  var COMP_DESLOCADO = 0.30;     // hid:ok padrão do comprimento da parte deslocada do desvio (pedido do Rogério: 30 cm)
  var MARGEM_NO_PADRAO = 0.08;   // hid:ok mesmo valor do HidRota.GEO.margemNo: distância mínima entre nós
  var FOLGA_PADRAO = 0.03;       // hid:ok mesmo valor do HidRota.GEO.folga
  var COS_LINHA = 0.9994;        // hid:ok dois tubos "em linha": ângulo entre eles menor que ~2°
  var SEN_MIN_ESTENDER = 0.5;    // hid:ok o tubo e o alvo precisam cruzar a mais de 30° (seno ≥ 0,5): quase paralelos não se ligam
  var FORA = { eletrica: 1, ar: 1, frigorigeno: 1, bandeja: 1 };   // sistemas que não são hidrossanitários
  var PRESSAO = { agua_fria: 1, agua_quente: 1 };                    // sistemas de pressão: podem subir e descer num desvio
  var DERIVADOS = ["comprimento", "comprimentoH", "desnivel", "inclinacao", "vertical", "diametro", "avisos", "aplicacaoAuto"];   // o biminst recalcula
  var CAMPOS_PONTA = ["continua", "juntaIni", "juntaFim", "pecaIni", "pecaFim", "partidoIni", "partidoFim"];

  function geo() { var H = dep("HidRota", "./hidrota.js"); return (H && H.GEO) || {}; }
  function margemNo() { return num(geo().margemNo, MARGEM_NO_PADRAO); }
  function folga() { return num(geo().folga, FOLGA_PADRAO); }

  function recusa(motivo, avisos) { return { ok: false, motivo: motivo, erro: motivo, ops: [], avisos: arr(avisos), ids: [], apagados: [], mensagem: motivo }; }
  function tirarId(id) { return String(id == null ? "" : id).replace(/^edit:/, ""); }
  function trechosDe(estado) { return arr(estado && estado.instalacoes && estado.instalacoes.trechos); }
  function porIdDe(estado) { var m = {}; trechosDe(estado).forEach(function (t) { m[t.id] = t; }); return m; }
  function nomeSis(s) { var B = BI(); return (B && B.SISTEMAS[s] && B.SISTEMAS[s].nome ? B.SISTEMAS[s].nome : String(s)).toLowerCase(); }
  function gravidade(s) { var B = BI(); return !!(B && B.SISTEMAS[s] && B.SISTEMAS[s].gravidade); }
  function deTubo(t) {
    var G = dep("BimInstGeo", "./biminstgeo.js");
    try { var c = G && G.cotasTubo ? G.cotasTubo(t.material, t.dn) : null; if (c && c.de > 0) return c.de / 1000; } catch (e) {}
    return num(t.dn, 0) / 1000;
  }
  /* o tubo serve para editar? (rígido, hidrossanitário, de seção redonda) → motivo ou null */
  function motivoNaoServe(t, id) {
    var B = BI(); if (!t) return "Tubo " + id + " não encontrado nas instalações.";
    if (FORA[t.sistema]) return "Editar tubo vale para o hidrossanitário (o " + id + " é de " + nomeSis(t.sistema) + ").";
    var M = B.MATERIAIS && B.MATERIAIS[t.material];
    if (M && (M.flexivel || M.secao)) return "O tubo " + id + " é " + (M.flexivel ? "flexível" : "de seção retangular") + ": a ferramenta vale para tubo rígido redondo.";
    return null;
  }

  /* a op completa de um trecho (todos os campos gravados, sem os derivados) com os pontos dados */
  function opCompleta(t, p1, p2) {
    var o = { op: "trecho" };
    Object.keys(t).forEach(function (k) { if (DERIVADOS.indexOf(k) < 0 && t[k] !== undefined) o[k] = cp(t[k]); });
    o.p1 = { x: p1.x, y: p1.y, z: p1.z }; o.p2 = { x: p2.x, y: p2.y, z: p2.z };
    if (t.aplicacaoAuto) delete o.aplicacao;   /* a aplicação automática continua automática */
    return o;
  }
  function limparPontas(o) { CAMPOS_PONTA.forEach(function (k) { delete o[k]; }); return o; }
  /* o que a ponta `srcLado` ("p1"/"p2") do tubo t carrega (continua, junta, peça em linha, marca de divisão) passa para a ponta `dstLado` da op */
  function herdarPonta(o, t, srcLado, dstLado) {
    var sf = srcLado === "p1" ? "Ini" : "Fim", df = dstLado === "p1" ? "Ini" : "Fim";
    ["junta", "peca", "partido"].forEach(function (k) { var v = t[k + sf]; if (v != null && v !== "" && v !== false) o[k + df] = v; });
    if (t.continua === "ambos" || t.continua === srcLado) o.continua = o.continua && o.continua !== dstLado ? "ambos" : dstLado;
  }
  /* o id novo do pedaço: BimInst.idLivre (nenhum id de trecho, etiqueta, nome de prumada ou de sistema, nem do histórico de ops quando o.ops vem) */
  function novoId(usados, base, estado) {
    var B = BI(); if (B && B.idLivre) return B.idLivre(estado, base, { sufixo: "-e", usados: usados });
    for (var i = 1; i < 10000; i++) { var id = base + "-e" + i; if (!usados[id]) { usados[id] = 1; return id; } }   // hid:ok laço de segurança
    return base + "-e" + Date.now().toString(36);
  }
  function usadosDe(estado, ops) {
    var u = {}; trechosDe(estado).forEach(function (t) { u[t.id] = 1; });
    var ins = (estado && estado.instalacoes) || {};
    arr(ins.pecas).forEach(function (k) { u[k.id] = 1; }); arr(ins.acessorios).forEach(function (a) { u[a.id] = 1; });
    var B = BI(); if (B && B.idsCitados && arr(ops).length) { var h = B.idsCitados(null, ops); Object.keys(h).forEach(function (k) { u[k] = 1; }); }   /* o histórico: ids que já existiram e foram apagados */
    return u;
  }

  /* o estado depois das ops (trecho / apagar), sem refazer o projeto: abre as instalações, aplica e fecha */
  function estadoCom(estado, ops) {
    var B = BI(), ins = (estado && estado.instalacoes) || {}, st = B.novoEstado();
    arr(ins.trechos).forEach(function (t) { st.trechos[t.id] = cp(t); st.ordemT.push(t.id); });
    arr(ins.pecas).forEach(function (k) { st.pecas[k.id] = cp(k); st.ordemP.push(k.id); });
    arr(ins.acessorios).forEach(function (a) { st.acessorios[a.id] = cp(a); st.ordemAc.push(a.id); });
    for (var i = 0; i < ops.length; i++) if (!B.aplicarOp(st, ops[i])) return null;
    var f = B.fechar(st), novoIns = {};
    Object.keys(ins).forEach(function (k) { novoIns[k] = ins[k]; });
    novoIns.trechos = f.trechos; novoIns.pecas = f.pecas;
    if (f.acessorios) novoIns.acessorios = f.acessorios; else delete novoIns.acessorios;
    var novo = {}; Object.keys(estado || {}).forEach(function (k) { novo[k] = estado[k]; });
    novo.instalacoes = novoIns;
    return novo;
  }
  /* a rede de conexões: quantas, de que tipo, quantas pontas soltas */
  function contar(estado, aval) {
    var R = BI().rede(estado, aval || null), tipos = {}, n = 0;
    /* a luva da JUNTA (juntaDe: a ponta de joelho/tê de esgoto que o tubo seguinte recebe) é da conexão, não do tubo: não entra na conta de "conexões do nó" */
    arr(R.conexoes).forEach(function (c) { if (c.juntaDe != null) return; tipos[c.tipo] = (tipos[c.tipo] || 0) + 1; n++; });
    return { n: n, luvasQto: arr(R.luvasQto).length, livres: arr(R.pontasLivres).length, tipos: tipos, R: R };
  }
  function conexoesEm(R, P, tol) { return arr(R.conexoes).filter(function (c) { return d3(c, P) <= tol; }); }
  function avisosNovos(R0, R1) {
    var antes = {}; arr(R0.avisos).forEach(function (a) { antes[String(a.texto || a)] = 1; });
    return arr(R1.avisos).map(function (a) { return String(a.texto || a); }).filter(function (t) { return !antes[t]; });
  }
  /* o auditor de projetista (viga, pilar, abertura…): o que a edição cria de PROIBIDO recusa; o resto vira aviso. Devolve { falha, avisos } */
  function auditar(estado, estadoNovo, ids, aval, o) {
    var HC = o && o.auditor === false ? null : dep("HidCriterios", "./hidcriterios.js"), out = { falha: null, avisos: [] };
    if (!HC || !HC.auditar || !HC.doEstado) return out;
    try {
      var chave = function (a) { return a.regra + "|" + arr(a.ids).join(",") + "|" + (a.obstaculo || ""); };
      var E0 = HC.doEstado(estado, aval, { escopo: ids }), E1 = HC.doEstado(estadoNovo, aval, { escopo: ids });
      if (o && o.obstaculos) { E0.obstaculos = o.obstaculos; E1.obstaculos = o.obstaculos; }
      var A0 = {}; arr((HC.auditar(E0) || {}).apontamentos).forEach(function (a) { A0[chave(a)] = 1; });
      arr((HC.auditar(E1) || {}).apontamentos).forEach(function (a) {
        if (A0[chave(a)] || out.falha) return;
        if (a.gravidade === "dura") out.falha = String(a.texto || a.titulo).replace(/\.$/, "");
        else out.avisos.push(a.titulo + ": " + a.texto);
      });
    } catch (e) { out.avisos.push("O auditor de projetista não rodou (" + (e && e.message ? e.message : e) + "): confira viga, pilar e abertura à mão."); }
    return out;
  }

  /* o ponto do tubo (em 3D) a `s` metros de p1 ao longo do eixo */
  function pontoEm(t, s) {
    var L = t.comprimento, f = L > 0 ? s / L : 0;
    return { x: r4(t.p1.x + (t.p2.x - t.p1.x) * f), y: r6(t.p1.y + (t.p2.y - t.p1.y) * f), z: r4(t.p1.z + (t.p2.z - t.p1.z) * f) };
  }
  /* a distância (ao longo do eixo, a partir de p1) do ponto clicado em PLANTA: projeta {x,z} na direção horizontal do tubo */
  function sDoPonto(t, ponto) {
    var Lh = t.comprimentoH; if (!(Lh > 0.01)) return null;
    var hx = (t.p2.x - t.p1.x) / Lh, hzv = (t.p2.z - t.p1.z) / Lh;
    var sh = (ponto.x - t.p1.x) * hx + (ponto.z - t.p1.z) * hzv;
    return sh * t.comprimento / Lh;
  }

  /* PARTE o tubo t no ponto J (já no eixo): [op da metade de p1, op da metade de p2]. O id fica com a metade que o registro (acessório) usa
     como "trecho"/"novoId" — senão apagar o registro não emendaria mais o tubo. → { ops, idP1, idP2 } | { erro } */
  function partir(estado, t, J, usados) {
    var ac = arr(estado.instalacoes.acessorios);
    var comoTrecho = ac.some(function (a) { return String(a.trecho) === String(t.id); });
    var comoNovo = ac.some(function (a) { return a.novoId != null && String(a.novoId) === String(t.id); });
    if (comoTrecho && comoNovo) return { erro: "O tubo " + t.id + " está entre dois registros: divida só depois de apagar um deles." };
    var oA = opCompleta(t, t.p1, J), oB = opCompleta(t, J, t.p2), nid = novoId(usados, t.id, estado);
    limparPontas(oA); limparPontas(oB);
    herdarPonta(oA, t, "p1", "p1"); herdarPonta(oB, t, "p2", "p2");
    if (comoTrecho) { oB.id = t.id; oA.id = nid; } else { oA.id = t.id; oB.id = nid; }
    return { ops: [oA, oB], idP1: oA.id, idP2: oB.id };
  }

  /* ================================================================== DIVIDIR
   * onde = { ponto: {x, z} }                       o clique em planta (projeta no eixo do tubo)
   *      | { distancia: m, daPonta: "p1"|"p2"|"perto" }   a distância (ao longo do eixo) da ponta; "perto" usa o ponto, se veio, para saber qual
   * o = { avaliarFam, semMarca (true = parte sem a marca de divisão: usado pela inspeção), minimo (m) } */
  function localizar(t, onde) {
    onde = onde || {}; var L = t.comprimento, s = null, de = null;
    if (onde.distancia != null) {
      var d = num(onde.distancia, NaN); if (!(d > 0)) return { erro: "Informe a distância (maior que zero)." };
      var lado = onde.daPonta || "p1";
      if (lado === "perto") {
        var sp = onde.ponto ? sDoPonto(t, onde.ponto) : null;
        lado = sp != null && sp > L / 2 ? "p2" : "p1";
      }
      s = lado === "p2" ? L - d : d; de = lado;
    } else if (onde.ponto) {
      s = sDoPonto(t, onde.ponto);
      if (s == null) return { erro: "O tubo está na vertical: informe a distância a partir de uma ponta." };
    } else if (onde.fracao != null) { s = L * num(onde.fracao, 0.5); }
    else s = L / 2;
    return { s: s, de: de };
  }
  function dividir(estado, id, onde, o) {
    o = o || {}; id = tirarId(id);
    var B = BI(); if (!B) return recusa("O motor das instalações não está carregado.");
    var t = porIdDe(estado)[id], mn = motivoNaoServe(t, id); if (mn) return recusa(mn);
    var loc = localizar(t, onde); if (loc.erro) return recusa(loc.erro);
    var L = t.comprimento, s = loc.s, minimo = num(o.minimo, MIN_DIVISAO);
    if (!(s >= minimo - 1e-9 && s <= L - minimo + 1e-9))
      return recusa("Não dá para dividir ali: o tubo " + id + " tem " + cm(L) + " cm e o corte ficaria a " + cm(Math.min(s, L - s) > 0 ? Math.min(s, L - s) : 0) + " cm de uma ponta (mínimo " + cm(minimo) + " cm de cada lado).");
    var J = pontoEm(t, s), usados = usadosDe(estado, o.ops), pr = partir(estado, t, J, usados);
    if (pr.erro) return recusa(pr.erro);
    var oA = pr.ops[0], oB = pr.ops[1];
    if (!o.semMarca) { oA.partidoFim = true; oB.partidoIni = true; }
    var ops = [oA, oB], novo = estadoCom(estado, ops); if (!novo) return recusa("O editor recusaria a divisão (geometria inválida).");
    var antes = contar(estado, o.avaliarFam), depois = contar(novo, o.avaliarFam), avisos = [];
    if (!o.semMarca) {
      if (depois.n !== antes.n || depois.luvasQto !== antes.luvasQto || depois.livres !== antes.livres)
        return recusa("A divisão criaria conexão no nó (" + antes.n + " → " + depois.n + " conexões, " + antes.luvasQto + " → " + depois.luvasQto + " luvas contadas): nada foi dividido.");
    }
    var dA = s, dB = L - s;
    return { ok: true, motivo: null, erro: null, ops: ops, avisos: avisos, ids: [pr.idP1, pr.idP2], apagados: [], estado: novo, ponto: J, idP1: pr.idP1, idP2: pr.idP2,
             rede: { antes: antes.n, depois: depois.n, luvasAntes: antes.luvasQto, luvasDepois: depois.luvasQto },
             mensagem: "Dividiu o tubo " + id + " em " + cm(dA) + " cm + " + cm(dB) + " cm" + (o.semMarca ? "" : ", sem luva (nenhuma conexão a mais)") };
  }

  /* as ops que limpam o rastro de um id que vai embora (ele guarda etiqueta, nome de sistema e nome de prumada no replay): desidentificar (por vista), nome do
     sistema vazio e, no nome de prumada, a chave passa para o trecho que FICA (`herdeiro`). Vem antes do apagar (o instSistema/instPrumada exigem o trecho vivo). */
  function rastroDoId(estado, id, herdeiro, ops) {
    var ins = (estado && estado.instalacoes) || {}, antes = [], depois = [], porVista = {};
    arr(estado && estado.identificadores).forEach(function (x) { if (x && String(x.alvo) === String(id)) { (porVista[x.vista] = porVista[x.vista] || {})[String(id)] = 1; } });
    Object.keys(porVista).forEach(function (v) { depois.push({ op: "desidentificar", vista: v, alvos: porVista[v] }); });
    if (ins.nomesSistema && ins.nomesSistema[id] != null) antes.push({ op: "instSistema", id: id, nome: "" });
    if (ins.nomesPrumada && ins.nomesPrumada[id] != null) {
      var nm = ins.nomesPrumada[id], cad = arr(ins.nomesPrumadaIds && ins.nomesPrumadaIds[id]).filter(function (x) { return String(x) !== String(id); });
      if (herdeiro != null && !(ins.nomesPrumada[herdeiro] != null && String(ins.nomesPrumada[herdeiro]).trim())) antes.push({ op: "instPrumada", id: herdeiro, nome: nm, ids: cad.concat([String(herdeiro)]) });
      antes.push({ op: "instPrumada", id: id, nome: "" });
    }
    if (!antes.length && !depois.length) return ops;
    var out = [], ia = ops.length - 1;   /* o último é o apagar do trecho que sai */
    for (var i = 0; i < ia; i++) out.push(ops[i]);
    antes.forEach(function (o) { out.push(o); }); out.push(ops[ia]); depois.forEach(function (o) { out.push(o); });
    return out;
  }

  /* ================================================================== UNIR
   * dois trechos em linha viram um. idB pode faltar: com um tubo só, procura o vizinho que serve numa das pontas. */
  function noDe(t, P, tol) { return d3(t.p1, P) <= tol ? "p1" : (d3(t.p2, P) <= tol ? "p2" : null); }
  function outroLado(l) { return l === "p1" ? "p2" : "p1"; }
  function unir(estado, idA, idB, o) {
    o = o || {}; idA = tirarId(idA); idB = idB == null || idB === "" ? null : tirarId(idB);
    var B = BI(); if (!B) return recusa("O motor das instalações não está carregado.");
    var TOL = B.TOL || 0.02, T = trechosDe(estado), por = porIdDe(estado), A = por[idA];
    var mn = motivoNaoServe(A, idA); if (mn) return recusa(mn);
    if (idB == null) {
      var viz = T.filter(function (x) { return x.id !== idA && x.sistema === A.sistema && (noDe(x, A.p1, TOL) || noDe(x, A.p2, TOL)); });
      if (viz.length !== 1) return recusa(viz.length ? "O tubo " + idA + " encosta em " + viz.length + " tubos: selecione os dois que quer unir." : "O tubo " + idA + " não encosta em outro tubo do mesmo sistema: selecione o outro tubo.");
      idB = viz[0].id;
    }
    if (idA === idB) return recusa("Escolha dois tubos diferentes.");
    var Bt = por[idB]; mn = motivoNaoServe(Bt, idB); if (mn) return recusa(mn);
    if (arr(estado.instalacoes.acessorios).some(function (a) { return (String(a.trecho) === idA && String(a.novoId) === idB) || (String(a.trecho) === idB && String(a.novoId) === idA); })) return recusa("Há um registro ou válvula entre os tubos " + idA + " e " + idB + ": apague o registro (o tubo se emenda sozinho) em vez de unir.");
    if (A.sistema !== Bt.sistema) return recusa("Os tubos são de sistemas diferentes (" + nomeSis(A.sistema) + " × " + nomeSis(Bt.sistema) + "): não se unem.");
    if (Math.abs(A.dn - Bt.dn) > 0.5) return recusa("Os tubos têm diâmetros diferentes (DN " + A.dn + " × DN " + Bt.dn + "): a união pede uma redução, não um tubo só.");
    if (A.material !== Bt.material) return recusa("Os tubos são de materiais diferentes (" + A.material + " × " + Bt.material + "): não se unem.");
    var difere = ["classe", "pn", "iso", "serie", "linha"].filter(function (k) { return String(A[k] == null ? "" : A[k]) !== String(Bt[k] == null ? "" : Bt[k]); });
    if (difere.length) return recusa("Os tubos diferem em " + difere.join(", ") + ": não se unem.");
    /* o nó comum */
    var ka = null, kb = null;
    ["p1", "p2"].forEach(function (a1) { ["p1", "p2"].forEach(function (b1) { if (ka == null && d3(A[a1], Bt[b1]) <= TOL) { ka = a1; kb = b1; } }); });
    if (ka == null) return recusa("Os tubos " + idA + " e " + idB + " não se tocam: só se unem dois tubos com a ponta no mesmo nó.");
    var N = { x: (A[ka].x + Bt[kb].x) / 2, y: (A[ka].y + Bt[kb].y) / 2, z: (A[ka].z + Bt[kb].z) / 2 };
    var FA = A[outroLado(ka)], FB = Bt[outroLado(kb)];
    var ua = { x: FA.x - N.x, y: FA.y - N.y, z: FA.z - N.z }, ub = { x: FB.x - N.x, y: FB.y - N.y, z: FB.z - N.z };
    var la = Math.sqrt(ua.x * ua.x + ua.y * ua.y + ua.z * ua.z), lb = Math.sqrt(ub.x * ub.x + ub.y * ub.y + ub.z * ub.z);
    var cosAng = (ua.x * ub.x + ua.y * ub.y + ua.z * ub.z) / (la * lb);
    if (cosAng > -COS_LINHA) return recusa("Os tubos " + idA + " e " + idB + " não estão em linha (o ângulo entre eles é " + Math.round(Math.acos(Math.max(-1, Math.min(1, cosAng))) * 180 / Math.PI) + "°, não 180°): nesse nó há uma conexão de verdade, não uma emenda.");
    /* só os dois no nó: nenhum outro tubo (na ponta ou passando), peça, registro, ponto de aparelho, espera ou peça em linha */
    var outros = T.filter(function (x) {
      if (x.id === idA || x.id === idB) return false;
      if (noDe(x, N, TOL)) return true;
      var ux = x.p2.x - x.p1.x, uy = x.p2.y - x.p1.y, uz = x.p2.z - x.p1.z, L2 = ux * ux + uy * uy + uz * uz; if (!(L2 > 0)) return false;
      var sp = ((N.x - x.p1.x) * ux + (N.y - x.p1.y) * uy + (N.z - x.p1.z) * uz) / L2; if (sp <= 0 || sp >= 1) return false;
      return d3({ x: x.p1.x + ux * sp, y: x.p1.y + uy * sp, z: x.p1.z + uz * sp }, N) <= TOL;
    });
    if (outros.length) return recusa("Há outro tubo no nó (" + outros.map(function (x) { return x.id; }).join(", ") + "): o nó é uma derivação, não uma emenda.");
    var ins = estado.instalacoes;
    if (arr(ins.pecas).some(function (k) { var h = k.hub; return h && hz(N, h) <= h.r + 1e-6 && N.y <= h.yTop + 1e-6 && N.y >= h.yBot - 1e-6; })) return recusa("O nó está dentro de uma peça (caixa ou ralo): não é emenda.");
    if (arr(ins.acessorios).some(function (a) { return (a.a && d3(a.a, N) <= TOL) || (a.b && d3(a.b, N) <= TOL); })) return recusa("Há um registro ou válvula no nó: não é emenda.");
    var conect = []; try { conect = B.conectoresDoEstado(estado, o.avaliarFam) || []; } catch (eC) { conect = []; }
    if (conect.some(function (q) { return d3(q, N) <= (B.TOL_CONECTOR || 0.03); })) return recusa("Há um ponto de ligação de aparelho no nó: não é emenda.");
    var pecaA = A["peca" + (ka === "p1" ? "Ini" : "Fim")], pecaB = Bt["peca" + (kb === "p1" ? "Ini" : "Fim")];
    if (pecaA || pecaB) return recusa("Há uma peça em linha escolhida no nó (" + (pecaA || pecaB).replace(/_/g, " ") + "): volte o nó ao automático antes de unir.");
    if ((A.continua === ka || A.continua === "ambos") || (Bt.continua === kb || Bt.continua === "ambos")) return recusa("Uma das pontas do nó é uma espera (o tubo continua fora do modelo): não é emenda.");
    /* quem guarda o id: o de MONTANTE (no esgoto/pluvial, o que tem a ponta de longe mais alta); o resto, o primeiro. Registro que usa o id do outro fica com ele. */
    var mont = A, jus = Bt, km = ka, kj = kb;
    if (gravidade(A.sistema) && FB.y > FA.y + 1e-6) { mont = Bt; jus = A; km = kb; kj = ka; }
    var ac = arr(ins.acessorios);
    function usaId(t) { return ac.some(function (a) { return String(a.trecho) === String(t.id) || (a.novoId != null && String(a.novoId) === String(t.id)); }); }
    if (usaId(mont) && usaId(jus)) return recusa("Os dois tubos fazem parte de registros: apague um registro antes de unir.");
    if (usaId(jus)) { var tmp = mont; mont = jus; jus = tmp; var tk = km; km = kj; kj = tk; }
    var fm = outroLado(km), fj = outroLado(kj);   // as pontas de LONGE: a do que guarda o id e a do que sai
    var P1, P2, srcP1, srcP2;
    if (fm === "p1") { P1 = mont[fm]; P2 = jus[fj]; srcP1 = { t: mont, l: fm }; srcP2 = { t: jus, l: fj }; }
    else { P1 = jus[fj]; P2 = mont[fm]; srcP1 = { t: jus, l: fj }; srcP2 = { t: mont, l: fm }; }
    var op = opCompleta(mont, { x: P1.x, y: P1.y, z: P1.z }, { x: P2.x, y: P2.y, z: P2.z });
    limparPontas(op); herdarPonta(op, srcP1.t, srcP1.l, "p1"); herdarPonta(op, srcP2.t, srcP2.l, "p2");
    var pas = arr(mont.passantes).concat(arr(jus.passantes)); if (pas.length) op.passantes = cp(pas);
    if (gravidade(A.sistema)) {
      var Lh = hz(P1, P2), im = B.declMinDn(A.sistema, mont.dn), inc = Lh > 0.02 ? (P1.y - P2.y) / Lh * 100 : null;
      if (inc != null && inc < im - 1e-3) return recusa("O tubo unido ficaria com " + pct(inc) + "% de declividade (mínimo " + pct(im) + "% para o DN " + mont.dn + "): nada foi unido.");
    }
    var ops = [op, { op: "apagar", id: jus.id }], novo = estadoCom(estado, ops); if (!novo) return recusa("O editor recusaria a união (geometria inválida).");
    /* o que ficou guardado POR ID no trecho que sai (etiquetas de tubo, nome do sistema, nome da prumada) não pode voltar quando o id for reaproveitado:
       sai junto (o nome da prumada passa para o trecho que fica) */
    ops = rastroDoId(estado, jus.id, mont.id, ops);
    var antes = contar(estado, o.avaliarFam), depois = contar(novo, o.avaliarFam);
    if (depois.n > antes.n || depois.livres > antes.livres) return recusa("A união criaria conexão ou ponta solta (" + antes.n + " → " + depois.n + " conexões): nada foi unido.");
    return { ok: true, motivo: null, erro: null, ops: ops, avisos: [], ids: [mont.id], apagados: [jus.id], estado: novo, idMantido: mont.id, idApagado: jus.id,
             rede: { antes: antes.n, depois: depois.n, luvasAntes: antes.luvasQto, luvasDepois: depois.luvasQto },
             mensagem: "Uniu " + idA + " e " + idB + " num tubo só (" + mont.id + ", " + cm(la + lb) + " cm)" + (antes.n > depois.n ? "; a luva do nó saiu do orçamento" : "") };
  }

  /* ================================================================== ESTENDER ATÉ
   * o = { avaliarFam, ponta ("p1"|"p2": qual ponta solta) } */
  function estender(estado, idA, idAlvo, o) {
    o = o || {}; idA = tirarId(idA); idAlvo = tirarId(idAlvo);
    var B = BI(); if (!B) return recusa("O motor das instalações não está carregado.");
    var TOL = B.TOL || 0.02, por = porIdDe(estado), A = por[idA], Al = por[idAlvo];
    var mn = motivoNaoServe(A, idA); if (mn) return recusa(mn);
    mn = motivoNaoServe(Al, idAlvo); if (mn) return recusa(mn);
    if (idA === idAlvo) return recusa("Escolha dois tubos diferentes.");
    if (A.sistema !== Al.sistema) return recusa("Os tubos são de sistemas diferentes (" + nomeSis(A.sistema) + " × " + nomeSis(Al.sistema) + "): não se ligam.");
    if (A.vertical || !(A.comprimentoH > 0.05)) return recusa("O tubo " + idA + " é vertical: estender até vale para tubo deitado.");
    if (Al.vertical || !(Al.comprimentoH > 0.05)) return recusa("O tubo alvo " + idAlvo + " é vertical: escolha um tubo deitado.");
    var gr = gravidade(A.sistema), antes = contar(estado, o.avaliarFam);
    /* a ponta solta */
    var livres = [];
    arr(antes.R.pontasLivres).forEach(function (l) { if (String(l.trecho) !== idA) return; var k = noDe(A, l, TOL); if (k && livres.indexOf(k) < 0) livres.push(k); });
    var ponta = o.ponta;
    if (ponta && livres.indexOf(ponta) < 0) return recusa("A ponta " + (ponta === "p1" ? "inicial" : "final") + " do tubo " + idA + " não está solta (já tem tubo, peça ou é uma espera).");
    if (!ponta) {
      if (!livres.length) return recusa("O tubo " + idA + " não tem ponta solta: as duas já estão ligadas.");
      if (livres.length === 1) ponta = livres[0];
      else ponta = gr ? (A.p1.y < A.p2.y ? "p1" : "p2") : "p2";   // as duas soltas: no esgoto, a de jusante (a mais baixa)
    }
    var E = A[ponta], Oo = A[outroLado(ponta)], LhA = hz(E, Oo);
    var ux = (E.x - Oo.x) / LhA, uz = (E.z - Oo.z) / LhA;
    var LB = Al.comprimentoH, bx = (Al.p2.x - Al.p1.x) / LB, bz = (Al.p2.z - Al.p1.z) / LB;
    var cruz = ux * bz - uz * bx;
    if (Math.abs(cruz) < SEN_MIN_ESTENDER) return recusa("O tubo " + idA + " e o alvo " + idAlvo + " ficam quase paralelos (" + Math.round(Math.asin(Math.min(1, Math.abs(cruz))) * 180 / Math.PI) + "°): a ponta não encontra o eixo dele.");
    var Wx = Al.p1.x - E.x, Wz = Al.p1.z - E.z, s = (Wx * bz - Wz * bx) / cruz, w = (Wx * uz - Wz * ux) / cruz;
    if (s < -TOL) return recusa("O tubo alvo " + idAlvo + " fica ATRÁS da ponta do " + idA + " (a " + cm(-s) + " cm para o outro lado): o tubo cresce na própria direção, não volta.");
    if (s <= TOL) return recusa("A ponta do tubo " + idA + " já está no eixo do " + idAlvo + ".");
    if (w < -TOL || w > LB + TOL) return recusa("A reta do tubo " + idA + " passa a " + cm(w < 0 ? -w : w - LB) + " cm da ponta do " + idAlvo + ", fora dele: o tubo não o encontra.");
    var MN = margemNo();
    if (s < MN) return recusa("A extensão seria de só " + cm(s) + " cm (mínimo " + cm(MN) + " cm entre nós).");
    /* a cota da chegada */
    var yB = Al.p1.y + (Al.p2.y - Al.p1.y) * Math.max(0, Math.min(1, w / LB)), yJ, extra = [];
    var sl = (Oo.y - E.y) / LhA;   // queda por metro em planta, no sentido da ponta (positivo = desce até a ponta)
    var yA;
    if (gr) {
      var im = B.declMinDn(A.sistema, A.dn);
      if (sl < -1e-6) return recusa("A ponta solta do tubo " + idA + " é a de MONTANTE (o esgoto escoa para o outro lado): estender por ela faria o esgoto subir. Estenda a outra ponta.");
      if (sl * 100 < im - 1e-3) return recusa("O tubo " + idA + " tem " + pct(sl * 100) + "% de declividade (mínimo " + pct(im) + "% para o DN " + A.dn + "): corrija a declividade antes de estender.");
      yA = E.y - sl * s;
    } else yA = E.y - sl * s;
    var delta = yA - yB;
    if (Math.abs(delta) > TOL + 1e-9) {
      return recusa((delta < 0 ? "A chegada ficaria " + cm(-delta) + " cm ABAIXO do eixo do alvo" : "A chegada ficaria " + cm(delta) + " cm ACIMA do eixo do alvo") + " (cota " + String(r4(yA)).replace(".", ",") + " m contra " + String(r4(yB)).replace(".", ",") +
        " m do " + idAlvo + (gr ? "; o " + nomeSis(A.sistema) + " não sobe e a declividade do ramal é " + pct(sl * 100) + "%" : "") + "). Ajuste a altura (Subir/descer trecho) ou ligue pela altura (Conectar pela altura).");
    }
    yJ = yB;
    if (gr) {
      var iNovo = (E.y - yJ) / s * 100;
      if (iNovo < B.declMinDn(A.sistema, A.dn) - 1e-3) return recusa("Para chegar na cota do alvo (" + String(r4(yJ)).replace(".", ",") + " m) o trecho novo teria " + pct(iNovo) + "% de declividade, abaixo do mínimo de " + pct(B.declMinDn(A.sistema, A.dn)) + "% (DN " + A.dn + ").");
      if (A.dn > Al.dn + 0.5) return recusa("O ramal (DN " + A.dn + ") é mais largo que o tubo que o recebe (DN " + Al.dn + "): no esgoto o diâmetro não diminui a jusante.");
    }
    /* o ângulo da chegada */
    var angLinha = Math.acos(Math.max(-1, Math.min(1, ux * bx + uz * bz))) * 180 / Math.PI;   // entre a direção do ramal e o sentido p1→p2 do alvo
    var agudo = Math.min(angLinha, 180 - angLinha), tipoEsperado;
    if (gr) {
      var fbx = bx, fbz = bz; if (Al.p1.y < Al.p2.y - 1e-6) { fbx = -bx; fbz = -bz; }   // sentido do escoamento do alvo
      var angFluxo = Math.acos(Math.max(-1, Math.min(1, ux * fbx + uz * fbz))) * 180 / Math.PI;
      if (!(angFluxo >= 35 && angFluxo <= 55)) {   // hid:ok junção a 45° ± 10° (a regra de ângulos do traçado: 45° e 90°)
        return recusa("No esgoto o ramal entra no coletor em JUNÇÃO de 45° a favor do escoamento; este chegaria a " + Math.round(angFluxo) + "° em relação ao sentido do escoamento do " + idAlvo +
          (angFluxo >= 80 && angFluxo <= 100 ? " (um tê a 90°, que a NBR 8160 não aceita no esgoto horizontal)" : angFluxo > 100 ? " (contra o fluxo)" : "") + ". Gire o ramal para 45° (Girar joelho) ou ligue com Ligar A → B.");   // hid:ok 80–100° = tê
      }
      tipoEsperado = ["juncao", "juncao_reducao"];
    } else {
      if (agudo < 80) return recusa("Na água o ramal liga no meio do tubo em TÊ a 90°; este chegaria a " + Math.round(agudo) + "° (os ângulos aceitos são 45° e 90°, e 45° só em mudança de direção).");   // hid:ok tê a 90° ± 10°
      tipoEsperado = ["te", "te_reducao"];
    }
    /* as ops: A cresce até J; o alvo é dividido em J (se J não está numa ponta dele) */
    var J = { x: r4(E.x + ux * s), y: r6(yJ), z: r4(E.z + uz * s) }, ops = [], ids = [A.id], usados = usadosDe(estado, o.ops), nodeB = null;
    if (w <= TOL) nodeB = Al.p1; else if (w >= LB - TOL) nodeB = Al.p2;
    if (nodeB) { J = { x: nodeB.x, y: nodeB.y, z: nodeB.z }; }
    else {
      var dv = partir(estado, Al, J, usados); if (dv.erro) return recusa(dv.erro);
      if (Math.min(w, LB - w) < MN) return recusa("O ponto de chegada ficaria a " + cm(Math.min(w, LB - w)) + " cm da ponta do " + idAlvo + " (mínimo " + cm(MN) + " cm).");
      ops = ops.concat(dv.ops); ids.push(dv.idP1, dv.idP2);
    }
    var oA = opCompleta(A, ponta === "p1" ? J : A.p1, ponta === "p2" ? J : A.p2);
    CAMPOS_PONTA.forEach(function (k) { if (k === "continua") return; if (/Ini$/.test(k) === (ponta === "p1") && /(Ini|Fim)$/.test(k)) delete oA[k]; });
    if (oA.continua === ponta) delete oA.continua; else if (oA.continua === "ambos") oA.continua = outroLado(ponta);
    ops.push(oA);
    var novo = estadoCom(estado, ops); if (!novo) return recusa("O editor recusaria a extensão (geometria inválida).");
    var depois = contar(novo, o.avaliarFam), cxJ = conexoesEm(depois.R, J, TOL * 1.5).filter(function (c) { return tipoEsperado.indexOf(c.tipo) >= 0; });
    if (!cxJ.length) {
      var achadas = conexoesEm(depois.R, J, TOL * 1.5).map(function (c) { return c.tipo; });
      return recusa("A rede deduziria " + (achadas.length ? achadas.join(" + ").replace(/_/g, " ") : "nenhuma conexão") + " no nó, e não " + (gr ? "a junção de 45°" : "o tê") + ": nada foi estendido.");
    }
    if (depois.livres > antes.livres - 1 && !nodeB) return recusa("A extensão deixaria ponta solta (" + antes.livres + " → " + depois.livres + "): nada foi estendido.");
    var av = avisosNovos(antes.R, depois.R);
    return { ok: true, motivo: null, erro: null, ops: ops, avisos: av, ids: ids, apagados: [], estado: novo, ponto: J, conexao: cxJ[0].tipo, ponta: ponta, comprimentoNovo: s,
             rede: { antes: antes.n, depois: depois.n }, cotaChegada: yJ,
             mensagem: "Estendeu o tubo " + idA + " em " + cm(s) + " cm até o eixo do " + idAlvo + " (" + (gr ? "junção de 45° a favor do escoamento" : "tê") + ", cota " + String(r4(yJ)).replace(".", ",") + " m" +
               (gr ? ", declividade do trecho novo " + pct((E.y - yJ) / s * 100) + "%" : "") + ")" };
  }

  /* ================================================================== UNIR À CONEXÃO (18/12/2026, pedido do Rogério: "parametrização de conexões")
   * 1º clique = o que fica ESTÁTICO em planta; 2º clique = o tubo, que VEM até o ponto de ligação livre mais perto mantendo a inclinação que tinha. Quem pensa a cota é este motor.
   * O 1º clique aceita QUATRO tipos de elemento (unirConexao descobre pelo id):
   *   · "peca"     caixa sifonada / ralo do traçado (bocas do HidBocas; altura = rebaixo do catálogo; a caixa de inspeção 600/300 não tem boca);
   *   · "familia"  caixa/ralo de FAMÍLIA (hid-caixa-*, hid-ralo*): pontos = conectores da família; altura = parâmetro Prolongador, PROVADO pelo motor
   *                (+0,1 → a boca desce 0,1; sem prolongador desenhado a opção A não dá e a B segue);
   *   · "conexao"  nó da rede (joelho, tê, junção, luva — id "cx…"): fica parado; joelho→junção (esgoto, 45° a favor do escoamento) ou →tê (água) é aceito SÓ nesse nó
   *                (a rede deduz o tipo; qualquer outra mudança de tipo na rede recusa);
   *   · "aparelho" família com conector hidráulico que não é caixa/ralo: ponto FIXO — na A a OUTRA ponta do tubo e o que vem depois dela é que se reposicionam.
   *   · ⚠ O ELEMENTO NUNCA SOBE (19/12/2026: o dono clicou Unir e a caixa sifonada subiu 16,5 cm; o tubo é que tinha de chegar até ela). Ele só BAIXA. Se manter a inclinação
   *     exigiria a boca subir, ele fica parado e a A "traz o tubo": a outra ponta do tubo desce e a rede ligada nela vai junto (a cascata do aparelho, "ancora");
   *   · esgoto/pluvial (gravidade), elemento SEM nada ligado: ele baixa o necessário para o tubo manter a declividade (A direto, se nenhum outro tubo muda de inclinação);
   *   · elemento COM tubos ligados, ou A que mexe na inclinação de algum tubo, ou A que não dá: modo "auto" devolve { ok:false, pergunta:true, opcoes }.
   *     ⚠ o "auto" NUNCA escolhe sozinho o que muda a inclinação de um tubo (pedido do Rogério: "não quero perder a inclinação de ambas as partes");
   *       "tudo"  A — mover tudo junto: todo tubo DEITADO que a cascata alcança anda INTEIRO (as duas pontas o mesmo tanto: a inclinação dele fica a MESMA, inclusive o que
   *               CHEGA no elemento); tubo de queda e tomada de ventilação esticam/encolhem. O tubo cuja OUTRA ponta é ponto fixo (aparelho, espera que continua, outra
   *               caixa) só gira em torno dela e só se GANHAR inclinação — aí é NOMEADO no texto e no resumo (resumo.mudaram); se perderia, A RECUSA dizendo o tubo e o
   *               ponto fixo. Texto final: "todas as inclinações mantidas" quando nenhuma mudou. ⚠ NÃO se usa o BimInstArr.arrastar aqui: ele reparte a queda pela jusante
   *               e arredonda a cota em 4 casas (revisão Opus 18/12: 3% virava 2,9994%, 3% virava 2%, 1,5% virava 1%; trecho na mínima exata era recusado à toa);
   *       "tubo"  B — ajustar só o tubo: o elemento não mexe; a inclinação do tubo muda (o texto diz de quanto para quanto); se cair abaixo da mínima do DN, RECUSA e sugere A;
   *   · água (pressão): une na cota da boca e não mexe em mais nada.
   * o = { modo: "auto"|"tudo"|"tubo", boca (id da boca), avaliarFam, ops (histórico, p/ ids) }
   * → { ok, ops, avisos, ids, mensagem, resumo } | recusa | { ok:false, pergunta:true, opcoes:[{ modo, ok, texto }], ... } */
  function tiposOrd(t) { var o = {}; Object.keys(t || {}).sort().forEach(function (k) { o[k] = t[k]; }); return JSON.stringify(o); }
  function nomeTipo(k) { return String(k).replace(/_/g, " "); }
  function diffTipos(a, b) {
    var perde = [], ganha = [];
    Object.keys(a).concat(Object.keys(b)).filter(function (k, i, x) { return x.indexOf(k) === i; }).forEach(function (k) {
      var d = (b[k] || 0) - (a[k] || 0); if (d < 0) perde.push(-d + " " + nomeTipo(k)); else if (d > 0) ganha.push(d + " " + nomeTipo(k));
    });
    return (perde.length ? "a rede perderia " + perde.join(" e ") : "") + (perde.length && ganha.length ? " e " : "") + (ganha.length ? "ganharia " + ganha.join(" e ") : "");
  }
  /* as famílias que são CAIXA/RALO (descem por prolongador). ⚠ lista explícita: por nome (/caixa|ralo/) a bacia com caixa acoplada, a caixa d'água e a caixa de descarga embutida caíam como caixa */
  var FAMILIAS_CAIXA = { "hid-caixa-sifonada": 1, "hid-ralo": 1, "hid-ralo-linear": 1, "hid-caixa-gordura": 1, "hid-caixa-inspecao": 1, "hid-caixa-areia": 1,
    "hid-tg-girafacil": 1, "hid-tg-ralo-conico": 1, "hid-tg-ralo-cilindrico": 1, "hid-tg-ralo-quadrado": 1, "hid-tg-ralo-articulado": 1 };
  var REDE_GRAV = { esgoto: 1, pluvial: 1, ventilacao: 1 };   /* os sistemas que se tocam nos nós da caixa de esgoto/pluvial */

  /* A cascata da opção A: quem se move quando os pontos da caixa vão dy (m; < 0 desce). → { ok, mov:{id:novoTrecho}, segue, ...} | { erro } */
  function cascataA(estado, idC, idT, dy, R, aval, cfg) {
    cfg = cfg || {};
    var B = BI(), TOL = B.TOL || 0.02, ins = estado.instalacoes, T = trechosDe(estado), nova = {}, mov = {}, segue = {}, pivo = {}, erro = null, ordem = [];   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
    var conect = []; try { conect = B.conectoresDoEstado(estado, aval) || []; } catch (e0) { conect = []; }
    if (cfg.famProp != null) conect = conect.filter(function (q) { return String(q.famInst) !== String(cfg.famProp); });   /* os pontos da própria caixa de família que anda não são ponto fixo */
    function get(t) { if (!nova[t.id]) nova[t.id] = { t: t, p1: { x: t.p1.x, y: t.p1.y, z: t.p1.z }, p2: { x: t.p2.x, y: t.p2.y, z: t.p2.z } }; return nova[t.id]; }
    var fixoAlvo = false;
    function falha(m) { if (!erro) erro = m; }
    function nomeS(t) { return nomeSis(t.sistema); }
    function jusEnd(t) { return t.p1.y < t.p2.y - 1e-6 ? "p1" : "p2"; }   /* a ponta de jusante: a mais baixa (empate: p2) */   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
    function fixoEm(P, t, k) {
      if (t.continua === k || t.continua === "ambos") return "a ponta do tubo " + t.id + " é uma espera (continua fora do modelo, cota fixa)";
      var c = conect.filter(function (q) { return d3(q, P) <= TOL + (B.TOL_CONECTOR || 0.03); })[0];   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
      if (c && cfg.alvoFam != null && String(c.famInst) === String(cfg.alvoFam)) { fixoAlvo = true; return (cfg.alvoFem ? "a " : "o ") + cfg.alvoNome + " fica parad" + (cfg.alvoFem ? "a" : "o") + " e o tubo " + t.id + " chega " + (cfg.alvoFem ? "nela" : "nele"); }   /* o próprio elemento da união (ciclo: o tubo volta a ele por outra boca): é ELE, não "o ponto do aparelho" */
      if (c) return "o ponto do aparelho " + (c.famInst != null ? c.famInst : "") + " é fixo (o tubo " + t.id + " chegaria nele)";
      var pk2 = arr(ins.pecas).filter(function (q) { var h = q.hub; return String(q.id) !== String(idC) && h && hz(P, h) <= h.r + 0.01 && P.y <= h.yTop + 0.01 && P.y >= h.yBot - 0.01; })[0];   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
      if (pk2) return "a " + ((B.PECAS[pk2.peca] || {}).nome || "peça").toLowerCase() + " " + pk2.id + " fica no caminho (ela é fixa: o tubo " + t.id + " termina nela)";
      return null;
    }
    function segueTubo(t, k) {
      if (mov[t.id] || segue[t.id]) return;
      /* ⚠ sempre a partir da cota ORIGINAL (nunca somando por cima do que já está em `nova`): num laço (A→B direto e A→D→B) o mesmo trecho é alcançado por dois
         caminhos e a soma dupla deixava o resultado depender da ordem (revisão Opus, 2ª volta, R1c: q2 ficava 10 mm abaixo do nó) */
      var n = get(t); n[k].y = r6(t[k].y + dy); segue[t.id] = k;
      if (t.vertical) {
        var c0 = Math.abs(t.p1.y - t.p2.y), c1 = Math.abs(n.p1.y - n.p2.y);
        /* ⚠ com SINAL: o pé que passa do topo inverte o vertical (o esgoto do ramal SOBE) e o módulo não via isso (R5: pé −0,3135 → −0,1914, topo −0,2835) */
        if ((t.p1.y - t.p2.y) * (n.p1.y - n.p2.y) <= 0) falha("o tubo vertical " + t.id + " (" + nomeS(t) + ") ficaria de cabeça para baixo (o pé passaria acima do topo) com a subida de " + cm(dy) + " cm: o esgoto dele subiria");   // hid:ok produto de sinais
        else if (c1 < MIN_DIVISAO - 1e-9) falha("o tubo vertical " + t.id + " (" + nomeS(t) + ") ficaria com " + cm(c1) + " cm (mínimo " + cm(MIN_DIVISAO) + " cm) com a descida/subida de " + cm(dy) + " cm: a ligação dele com o trecho se desfaria");   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
      }
    }
    function mover(t) {
      if (mov[t.id]) return;
      if (arr(ins.acessorios).some(function (a) { return String(a.trecho) === String(t.id) || (a.novoId != null && String(a.novoId) === String(t.id)); })) { falha("o tubo " + t.id + " tem um registro/válvula e andaria junto: apague o registro antes ou ajuste só o tubo"); return; }
      mov[t.id] = 1; var n = get(t); n.p1.y = r6(t.p1.y + dy); n.p2.y = r6(t.p2.y + dy); ordem.push(t.id);
      ["p1", "p2"].forEach(function (k) { var f = fixoEm(t[k], t, k); if (f && ligadoNaCaixa[t.id] !== k) falha(f); });
      if (erro) return;
      noVizinhos(t.p1, t.id); noVizinhos(t.p2, t.id);
      /* quem termina no MEIO deste tubo (tê/junção/tomada) anda com ele */
      T.forEach(function (u) {
        if (u.id === t.id || mov[u.id] || !REDE_GRAV[u.sistema]) return;
        ["p1", "p2"].forEach(function (k) {
          if (erro || d3(u[k], t.p1) <= TOL || d3(u[k], t.p2) <= TOL) return;
          var ux = t.p2.x - t.p1.x, uy = t.p2.y - t.p1.y, uz = t.p2.z - t.p1.z, L2 = ux * ux + uy * uy + uz * uz; if (!(L2 > 0)) return;
          var s = ((u[k].x - t.p1.x) * ux + (u[k].y - t.p1.y) * uy + (u[k].z - t.p1.z) * uz) / L2; if (s <= 0 || s >= 1) return;
          if (d3({ x: t.p1.x + ux * s, y: t.p1.y + uy * s, z: t.p1.z + uz * s }, u[k]) <= TOL) ponta(u, k);
        });
      });
    }
    /* o que termina no nó P (de um tubo que anda): cada um reage conforme o papel da ponta dele */
    function noVizinhos(P, deId) {
      T.forEach(function (u) {
        if (erro || u.id === deId || !REDE_GRAV[u.sistema]) return;
        ["p1", "p2"].forEach(function (k) { if (!erro && d3(u[k], P) <= TOL) ponta(u, k); });
        if (erro || mov[u.id] || d3(u.p1, P) <= TOL || d3(u.p2, P) <= TOL) return;
        var ux = u.p2.x - u.p1.x, uy = u.p2.y - u.p1.y, uz = u.p2.z - u.p1.z, L2 = ux * ux + uy * uy + uz * uz; if (!(L2 > 0)) return;
        var s = ((P.x - u.p1.x) * ux + (P.y - u.p1.y) * uy + (P.z - u.p1.z) * uz) / L2;
        if (s > 0 && s < 1 && d3({ x: u.p1.x + ux * s, y: u.p1.y + uy * s, z: u.p1.z + uz * s }, P) <= TOL) falha("o tubo " + u.id + " passa por esse nó sem terminar nele (a derivação ficaria no ar): ajuste só o tubo");
      });
      arr(ins.pecas).forEach(function (q) {
        var h = q.hub; if (erro || String(q.id) === String(idC) || !h) return;
        if (hz(P, h) <= h.r + 0.01 && P.y <= h.yTop + 0.01 && P.y >= h.yBot - 0.01) falha("a " + ((B.PECAS[q.peca] || {}).nome || "peça").toLowerCase() + " " + q.id + " fica no caminho (ela é fixa)");   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
      });
    }
    /* o tubo deitado cuja OUTRA ponta é ponto fixo (aparelho, espera, outra caixa): só gira em torno dela, e só se GANHAR inclinação — senão a opção A recusa dizendo qual tubo e qual ponto fixo */
    function pivotar(t, k, fixo) {
      if (mov[t.id] || segue[t.id]) return;
      T.forEach(function (u) {   /* ramal que chega no MEIO do tubo que giraria ficaria no ar */
        if (erro || u.id === t.id) return;
        ["p1", "p2"].forEach(function (kk) {
          if (d3(u[kk], t.p1) <= TOL || d3(u[kk], t.p2) <= TOL) return;
          var ux = t.p2.x - t.p1.x, uy = t.p2.y - t.p1.y, uz = t.p2.z - t.p1.z, L2 = ux * ux + uy * uy + uz * uz; if (!(L2 > 0)) return;
          var ss = ((u[kk].x - t.p1.x) * ux + (u[kk].y - t.p1.y) * uy + (u[kk].z - t.p1.z) * uz) / L2; if (ss <= 0 || ss >= 1) return;
          if (d3({ x: t.p1.x + ux * ss, y: t.p1.y + uy * ss, z: t.p1.z + uz * ss }, u[kk]) <= TOL) falha("o ramal " + u.id + " chega no meio do tubo " + t.id + ", que giraria em torno de um ponto fixo (" + fixo + "): o ramal ficaria no ar");
        });
      });
      if (erro) return;
      var n = get(t); n[k].y = r6(t[k].y + dy); segue[t.id] = k; pivo[t.id] = fixo;
      var Lh = hz(t.p1, t.p2), jus = jusEnd(t), q0 = jus === "p2" ? t.p1.y - t.p2.y : t.p2.y - t.p1.y, q1 = jus === "p2" ? n.p1.y - n.p2.y : n.p2.y - n.p1.y;
      if (q1 < q0 - 1e-6) falha(fixoAlvo && String(fixo).indexOf(" " + cfg.alvoNome + " fica") === 1 ? "o tubo " + t.id + " (" + nomeS(t) + ") chega " + (cfg.alvoFem ? "na " : "no ") + cfg.alvoNome + ", que fica parad" + (cfg.alvoFem ? "a" : "o") + ", e perderia inclinação (" + setaPara(Lh > 0 ? q0 / Lh * 100 : 0, Lh > 0 ? q1 / Lh * 100 : 0) + perdaMm(Lh, q0, q1) + ")" : "o tubo " + t.id + " (" + nomeS(t) + ") sai de um ponto fixo (" + fixo + ") e perderia inclinação (" + setaPara(Lh > 0 ? q0 / Lh * 100 : 0, Lh > 0 ? q1 / Lh * 100 : 0) + perdaMm(Lh, q0, q1) + ")");   // hid:ok tolerância de cota (m) e % de declividade
    }
    /* a ponta k do tubo t, num nó que vai dy: o tubo deitado ANDA INTEIRO (as duas pontas o mesmo tanto: a inclinação dele fica a mesma) */
    function ponta(t, k) {
      if (erro || mov[t.id] || String(t.id) === String(idT)) { if (String(t.id) === String(idT) && !cfg.inicio) falha("o tubo " + idT + " faz parte da rede que andaria com a caixa (ele se ligaria a si mesmo)"); return; }   /* aparelho parado: o tubo da união é reposicionado pelo motor, a cascata o ignora */
      /* ⚠ a vertical NUNCA translada nem propaga: a ponta que está no nó estica/encolhe, a outra fica (senão o tubo de queda arrastava o pavimento de baixo: subcoletor e ramais desciam junto) */
      if (t.vertical) { segueTubo(t, k); return; }
      if (!gravidade(t.sistema) || !(t.comprimentoH > 0.05)) { falha("o tubo " + t.id + " (" + nomeS(t) + ") é horizontal sem declividade de escoamento: não sei acompanhá-lo; ajuste só o tubo"); return; }   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
      var ou = outroLado(k), f = ligadoNaCaixa[t.id] === ou ? null : fixoEm(t[ou], t, ou);
      if (f) pivotar(t, k, f); else mover(t);
    }
    var ligadoNaCaixa = {};
    arr(cfg.ligados).forEach(function (l) { if (String(l.trecho) !== String(idT)) ligadoNaCaixa[l.trecho] = l.k; });
    Object.keys(ligadoNaCaixa).forEach(function (id) { if (!erro) ponta(T.filter(function (x) { return String(x.id) === String(id); })[0], ligadoNaCaixa[id]); });
    if (cfg.inicio && !erro) noVizinhos(cfg.inicio.P, idT);   /* o aparelho que fica parado: a cascata nasce no outro lado do tubo */
    if (erro) return { erro: erro };
    var ids = Object.keys(nova);
    return { ok: true, nova: nova, mov: mov, segue: segue, pivo: pivo, ids: ids, nMov: Object.keys(mov).length, nSegue: Object.keys(segue).length };
  }

  /* uma distância curta em palavras: "menos de 1 mm", "6 mm" ou "2,5 cm" (nunca "0 cm") */
  function dist(v) {
    var a = Math.abs(v);
    if (a < 0.0005) return "menos de 1 mm";   // hid:ok meio milímetro: abaixo disso o número em cm sai "0"
    if (a < 0.01) return Math.round(a * 1000) + " mm";   // hid:ok 1 cm: abaixo disso o texto fala em mm
    return cm(a) + " cm";
  }
  function mmTxt(v) { return String(Math.round(Math.abs(v) * 10000) / 10).replace(".", ",") + " mm"; }   // hid:ok m → mm com 1 casa
  function distSeg(P, a, b) {
    var ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z, L2 = ux * ux + uy * uy + uz * uz;
    var s = L2 > 0 ? ((P.x - a.x) * ux + (P.y - a.y) * uy + (P.z - a.z) * uz) / L2 : 0; s = Math.max(0, Math.min(1, s));
    return d3(P, { x: a.x + ux * s, y: a.y + uy * s, z: a.z + uz * s });
  }
  /* o ramal que termina no MEIO do tubo t (dentro da tolerância da rede) e que ficaria no ar se o tubo passar de t para tn → o id do ramal ou null */
  function ramalNoAr(T, t, tn, tol) {
    var achado = null;
    T.forEach(function (u) {
      if (achado || String(u.id) === String(t.id) || u.sistema !== t.sistema) return;
      ["p1", "p2"].forEach(function (k) {
        if (achado) return;
        var Pn = u[k]; if (d3(Pn, t.p1) <= tol || d3(Pn, t.p2) <= tol) return;
        if (distSeg(Pn, t.p1, t.p2) > tol) return;   /* não estava no meio do tubo */
        if (distSeg(Pn, tn.p1, tn.p2) > tol) achado = u.id;
      });
    });
    return achado;
  }
  /* O MÍNIMO DA DESCIDA/SUBIDA vem da REDE, não de número do motor: o trecho vertical novo termina no joelho/curva do canto, e a mesma conta do 3D (HidGeo.no — a que a rede
     usa para "nem a ponta direto na bolsa cabe") diz a que distância do vértice ficam o fundo da bolsa (recuo) e a boca dela (face). Descida menor que o fundo dá tubo de
     comprimento negativo; menor que a boca deixa a bolsa da conexão acima da saída do aparelho. → { min, recuo, face, tipo } (ou null sem a conta). */
  function minDescidaRede(R, cx, idV, lado, tol) {
    var G = dep("HidGeo", "./biminstgeo.js"); if (!G || !G.no) G = dep("BimInstGeo", "./biminstgeo.js");
    if (!G || !G.no) return null;
    var porId = {}; arr(R.trechos).forEach(function (t) { porId[t.id] = t; });
    var lista = arr(R.conexoes).filter(function (c) { return c.sistema === cx.sistema && d3(c, cx) <= tol; }), g = null;
    try { g = G.no(lista, porId, { tol: tol }); } catch (e) { g = null; }
    if (!g || !g.recuos) return null;
    var k = idV + ":" + lado, rec = num(g.recuos[k], 0), fc = num(g.faces && g.faces[k], 0);
    return { recuo: rec, face: fc, min: Math.max(MIN_DIVISAO, rec, fc), tipo: cx.tipo };
  }

  function unirConexao(estado, idConexao, idTubo, o) {
    o = o || {}; var idC = tirarId(idConexao), idT = tirarId(idTubo);
    var B = BI(), HB = dep("HidBocas", "./hidbocas.js");
    if (!B) return recusa("O motor das instalações não está carregado.");
    if (!HB || !HB.bocas) return recusa("O motor das bocas (js/hidbocas.js) não está carregado.");
    var ins = (estado && estado.instalacoes) || {}, pk = arr(ins.pecas).filter(function (k) { return String(k.id) === idC; })[0];
    var fam = !pk ? arr(estado && estado.familias).filter(function (f) { return f && String(f.id) === idC; })[0] : null;
    var antes = contar(estado, o.avaliarFam), cxN = (!pk && !fam) ? arr(antes.R.conexoes).filter(function (c) { return String(c.id) === idC; })[0] : null;
    if (!pk && !fam && !cxN) return recusa("O elemento " + idC + " não é caixa, ralo, peça, conexão nem aparelho do traçado hidrossanitário.");
    var t = porIdDe(estado)[idT], mn = motivoNaoServe(t, idT); if (mn) return recusa(mn);
    var kind = pk ? "peca" : (fam ? (FAMILIAS_CAIXA[String(fam.famId)] ? "familia" : "aparelho") : "conexao");
    var jaUnido = kind === "conexao" ? arr(cxN.ramos).some(function (r) { return String(r) === idT; })
      : arr(antes.R.ligacoes).some(function (l) { return String(l.trecho) === idT && (kind === "peca" ? (l.tipo === "peca" && String(l.alvo) === idC) : String(l.famInst) === idC); });
    if (jaUnido) return recusa("O tubo " + idT + " já está unido a esta " + (kind === "conexao" ? "conexão" : kind === "aparelho" ? "aparelho" : "caixa") + " (" + idC + ").");
    if (t.vertical || !(t.comprimentoH > 0.05)) return recusa("O tubo " + idT + " é vertical: unir à conexão vale para tubo deitado.");   // hid:ok 5 cm: tubo deitado (geometria)
    var gr = gravidade(t.sistema), P = kind === "peca" ? (B.PECAS && B.PECAS[pk.peca]) : null;
    if (kind === "peca" && !(P && arr(P.sistemas).indexOf(t.sistema) >= 0)) return recusa("A peça " + idC + " não é de " + nomeSis(t.sistema) + ": o tubo " + idT + " (" + nomeSis(t.sistema) + ") não se une a ela.");
    if (kind === "conexao" && cxN.sistema !== t.sistema) return recusa("A conexão " + idC + " é de " + nomeSis(cxN.sistema) + " e o tubo " + idT + " é de " + nomeSis(t.sistema) + ": não se unem.");
    if (gr && (t.p1.y < t.p2.y - 1e-6)) return recusa("O tubo " + idT + " está desenhado ao contrário (a ponta inicial é mais baixa que a final): inverta o sentido dele antes de unir à conexão.");   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
    var TOL = B.TOL || 0.02, MN = margemNo(), ocupadas = {}, bocas;   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
    arr(antes.R.ligacoes).forEach(function (l) { ocupadas[String(l.alvo)] = 1; });
    if (kind === "peca") bocas = arr(HB.bocas(estado, pk));
    else if (kind === "conexao") bocas = [{ id: cxN.id, papel: null, x: cxN.x, y: cxN.y, z: cxN.z, dir: null, dn: num(cxN.dn, 0), ocupada: false }];
    else {
      var cs = []; try { cs = B.conectoresDoEstado(estado, o.avaliarFam) || []; } catch (eC) { cs = []; }
      bocas = cs.filter(function (c) { return String(c.famInst) === idC && c.sistema === t.sistema; }).map(function (c) {
        var d = c.dirTubo && Math.hypot(c.dirTubo.x, c.dirTubo.z) > 0.05 ? { x: c.dirTubo.x / Math.hypot(c.dirTubo.x, c.dirTubo.z), z: c.dirTubo.z / Math.hypot(c.dirTubo.x, c.dirTubo.z) } : null;   // hid:ok 5 cm/0,05: direção sem componente horizontal (geometria)
        return { id: c.id, nome: c.nome || null, papel: c.papel || null, x: c.x, y: c.y, z: c.z, dir: d, vert: !!(c.dirTubo && !d && Math.abs(c.dirTubo.y) > 0.5), vy: c.dirTubo ? num(c.dirTubo.y, 0) : 0, dn: num(c.dn, 0), ocupada: !!ocupadas[String(c.id)] };   // hid:ok 0,5: componente vertical dominante do eixo da boca
      });
    }
    var nomeCx0 = function () { return kind === "peca" ? (P ? P.nome.toLowerCase() : "peça") + " " + idC : kind === "familia" ? (/ralo/.test(String(fam.famId)) ? "ralo" : "caixa") + " " + idC : kind === "aparelho" ? "aparelho " + idC : "conexão " + idC + " (" + nomeTipo(cxN.tipo) + ")"; };
    var nomeCx = nomeCx0, fem = /^(caixa|conex|peça)/.test(nomeCx0()), A_ = fem ? "A" : "O", a_ = fem ? "a" : "o", da_ = fem ? "da" : "do", na_ = fem ? "na" : "no";   /* o artigo concorda com o nome (o ralo, a caixa, a conexão) */
    var semId = function () { return nomeCx().replace(/ \S+( \(.*\))?$/, ""); };
    if (!bocas.length) return recusa(kind === "peca" ? "A peça " + idC + " não tem bocas de catálogo: o tubo não tem onde ligar nela." : A_ + " " + nomeCx() + " não tem ponto de ligação de " + nomeSis(t.sistema) + ".");
    var livres = [];
    arr(antes.R.pontasLivres).forEach(function (l) { if (String(l.trecho) !== idT) return; var k = noDe(t, l, TOL); if (k && livres.indexOf(k) < 0) livres.push(k); });
    if (!livres.length) return recusa("O tubo " + idT + " não tem ponta solta: as duas já estão ligadas (desligue uma antes de unir à conexão).");
    /* o que já está ligado ao elemento (a cascata da opção A começa por esses tubos) */
    var T0a = trechosDe(estado), ligCasc = [], ligIds = [];
    function perto(tt, X) { return d3(tt.p1, X) <= d3(tt.p2, X) ? "p1" : "p2"; }
    function addLig(id, X) { var tt = T0a.filter(function (x) { return String(x.id) === String(id); })[0]; if (!tt || String(id) === idT || ligIds.indexOf(String(id)) >= 0) return; ligIds.push(String(id)); ligCasc.push({ trecho: tt.id, k: perto(tt, X) }); }
    if (kind === "conexao") arr(cxN.ramos).forEach(function (r) { addLig(r, cxN); });
    else arr(antes.R.ligacoes).forEach(function (l) { if (kind === "peca" ? (l.tipo === "peca" && String(l.alvo) === idC) : (kind === "familia" && String(l.famInst) === idC)) addLig(l.trecho, l); });
    var ligados = Math.max(ligIds.length, bocas.filter(function (b) { return b.ocupada; }).length);
    function desce(k) { var Q = t[outroLado(k)]; return t[k].y < Q.y - 1e-6 || (Math.abs(t[k].y - Q.y) <= 1e-6 && k === "p2"); }   /* a ponta de jusante: a mais baixa (empate: p2) */   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
    var dnMax = 0; if (kind === "conexao") arr(cxN.ramos).forEach(function (r) { var tt = T0a.filter(function (x) { return String(x.id) === String(r); })[0]; if (tt) dnMax = Math.max(dnMax, num(tt.dn, 0)); });
    /* a ponta do tubo + a boca livre: no esgoto a de jusante entra numa ENTRADA e a de montante sai de uma SAÍDA; o tubo tem de chegar NO EIXO da boca
       (cos ≥ 0,92 ≈ 23°, o mesmo critério do HidBocas.ocupada); entre as que servem, a mais perto em planta */
    /* ⚠ (19/12/2026, caso real do dono: tubo plano ao lado da SAÍDA da caixa de inspeção recusava "a 180° do eixo"): a boca se escolhe pela GEOMETRIA (o eixo aponta para o tubo, ~23°);
       o SENTIDO do escoamento vem do PAPEL dela — saída: o tubo sai da caixa e desce para longe; entrada: o tubo chega descendo. Tubo plano (0%) vai à mínima do DN no sentido do papel
       (isso muda a inclinação: pergunta, nomeado); tubo inclinado ao contrário do papel NÃO se inverte sozinho: recusa dizendo a verdade. */
    var cand = [], motivos = [], motivosPapel = [];
    livres.forEach(function (k) {
      var Qk = t[outroLado(k)];
      bocas.forEach(function (b) {
        if (o.boca && String(b.id) !== String(o.boca)) return;
        if (b.ocupada) { motivos.push("a boca " + b.id + " já tem tubo"); return; }
        if (kind === "conexao") { if (gr && num(t.dn, 0) > dnMax + 0.5) { motivos.push("o tubo é DN " + t.dn + " e a conexão só tem tubos de até DN " + dnMax + " (no esgoto o diâmetro não diminui a jusante)"); return; } }   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
        else if (num(b.dn, 0) > 0 && Math.abs(num(b.dn, 0) - num(t.dn, 0)) > 0.5) {   /* DN 0 = o tipo não declara: aceita o do tubo (aparelho: sem aviso, como a rede; CAIXA/RALO: aceita COM aviso — ver dnZero) */ motivos.push("a boca " + b.id + " é DN " + b.dn + " e o tubo é DN " + t.dn + " (nenhuma redução é posta)"); return; }   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
        var vx = Qk.x - b.x, vz = Qk.z - b.z, vL = Math.sqrt(vx * vx + vz * vz), co = b.dir ? (vL > 1e-6 ? (vx * b.dir.x + vz * b.dir.z) / vL : 0) : 1;   /* boca VERTICAL (b.dir nulo): o tubo chega de qualquer lado e a união monta a descida */   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
        if (co < 0.92) { motivos.push(co < 0 ? "a boca " + b.id + " aponta para o lado oposto ao do tubo" : "o tubo chegaria na boca " + b.id + " a " + Math.round(Math.acos(Math.max(-1, Math.min(1, co))) * 180 / Math.PI) + "° do eixo dela (o máximo é ~23°)"); return; }   // hid:ok 0,92 = ~23° (HidBocas.ocupada)
        /* só a ponta MAIS PERTO da boca liga nela: a outra atravessaria a boca (e, no esgoto, trocaria o sentido do fluxo em silêncio) */
        if (gr && hz(t[k], b) > hz(Qk, b) + 1e-6) { motivos.push("a ponta " + k + " do tubo " + idT + " está mais longe da boca " + b.id + " que a outra ponta"); return; }   // hid:ok 1e-6 m: tolerância de geometria
        var jusK = desce(k), inverte = false;
        /* ⚠ boca VERTICAL (ralo, caixa) também: antes só conferia o papel em silêncio e deixava a ponta LONGE ir ao ralo — o tubo desenhado PARA o ralo girava 180° e perdia 2 m de comprimento (revisão, cen23/cen25) */
        if (gr && b.papel) {
          var querJus = b.papel === "entrada", plano = Math.abs(t.p1.y - t.p2.y) <= 1e-6;   // hid:ok 1e-6 m: tubo plano
          if (plano) { inverte = querJus !== jusK; jusK = querJus; }
          else if (querJus !== jusK) {
            motivosPapel.push(querJus
              ? "a boca " + b.id + " virada para o tubo " + idT + " é uma ENTRADA " + da_ + " " + nomeCx() + ", mas o tubo sai dela descendo para longe: não é uma entrada. Se ele é a saída, ligue na boca de saída; se é uma entrada, inverta o sentido dele"
              : "a boca " + b.id + " virada para o tubo " + idT + " é a SAÍDA " + da_ + " " + nomeCx() + ", mas o tubo desce em direção a ela: ele chegaria contra o escoamento. Se ele é a saída, inverta o sentido dele; se é uma entrada, ligue na boca de entrada do outro lado");
            return;
          }
        }
        cand.push({ jus: jusK, inverte: inverte, k: k, b: b, d: Math.sqrt(Math.pow(t[k].x - b.x, 2) + Math.pow(t[k].z - b.z, 2)), co: co, pen: (b.vert && !gr && (t[k].y - b.y) * b.vy <= 0) ? 1 : 0, dnZero: (kind === "peca" || kind === "familia") && !(num(b.dn, 0) > 0) });
      });
    });
    if (!cand.length) { var msC = motivosPapel.length ? motivosPapel : motivos; return recusa(motivosPapel.length ? "O tubo " + idT + " não liga " + na_ + " " + nomeCx() + ": " + msC[0] + "." : "O tubo " + idT + " não encontra boca livre " + na_ + " " + nomeCx() + (msC.length ? ": " + msC.filter(function (x, i, a) { return a.indexOf(x) === i; }).join("; ") : "") + "." + (kind !== "conexao" && msC.some(function (x) { return /lado oposto|do eixo dela/.test(x); }) ? " Gire " + (kind === "familia" || kind === "peca" ? "a peça" : "a caixa") + " até a boca ficar de frente para o tubo e una de novo." : "")); }
    cand.sort(function (a, b) { return a.pen - b.pen || a.d - b.d || b.co - a.co; });
    var K = cand[0].k, Bc = cand[0].b, Q = t[outroLado(K)], Lh = hz({ x: Q.x, z: Q.z }, { x: Bc.x, z: Bc.z }), dnZero = !!cand[0].dnZero, vertB = !!Bc.vert, inverte = !!cand[0].inverte;
    if (Lh < MN) return recusa("Entre a ponta do tubo " + idT + " e a boca " + Bc.id + " sobrariam " + cm(Lh) + " cm em planta (mínimo " + cm(MN) + " cm entre nós).");
    if (!gr && !vertB && Math.abs(t[K].y - Bc.y) > TOL) return recusa("O tubo " + idT + " (" + nomeSis(t.sistema) + ") está " + cm(t[K].y - Bc.y) + " cm " + (t[K].y > Bc.y ? "acima" : "abaixo") + " da boca " + Bc.id + ": água não vira diagonal. Ajuste a altura do tubo (Subir/descer trecho).");
    var imin = gr ? B.declMinDn(t.sistema, t.dn) : 0, Lh0 = hz(t.p1, t.p2);
    var i0 = gr && Lh0 > 0.02 ? Math.abs(t.p1.y - t.p2.y) / Lh0 * 100 : 0, jus = cand[0].jus;   // hid:ok 2 cm: tubo sem comprimento horizontal (geometria)
    /* DESCIDA com o tubo ABAIXO da mínima do DN (19/12/2026, pedido do Rogério: "a inclinação só muda se eu escolher"): o motor não escolhe — pergunta
       "manter" (o tubo fica como está, com aviso) ou "minima" (vai à mínima do DN; a descida muda de tamanho). Mesma regra da caixa. */
    var abaixoV = gr && vertB && i0 > 5e-4 && i0 < imin - 1e-3;   // hid:ok 5e-4 %: tubo sem inclinação; 1e-3 %: tolerância de declividade
    /* ⚠ REGRA DO DONO (19/12/2026): NENHUMA inclinação muda sem ele escolher. Tubo abaixo da mínima do DN (caso dele: 1,96% com mínima 2%) NÃO vai à mínima sozinho em nenhum elemento:
       "tudo"/"manter" = trazer o tubo MANTENDO a inclinação; "tudomin"/"minima" = ir à mínima, nomeado. Só o tubo PLANO (sem inclinação nenhuma) vai à mínima: não há o que manter. */
    var abaixoT = gr && !vertB && i0 > 5e-4 && i0 < imin - 1e-3;   // hid:ok 5e-4 %: tubo sem inclinação; 1e-3 %: tolerância de declividade
    var quermin = o.modo === "minima" || o.modo === "tudomin";
    var iT = i0 > 5e-4 && !((abaixoV || abaixoT) && quermin) ? i0 : Math.max(i0, imin);   // hid:ok 5e-4 %: tubo sem inclinação
    var yAlvo = gr ? (jus ? Q.y - iT / 100 * Lh : Q.y + iT / 100 * Lh) : Bc.y;   /* a cota que a ponta teria SEGUINDO a inclinação do tubo */
    var dd = r6(Bc.y - yAlvo);   /* > 0: a boca está ACIMA do que o tubo pede → o elemento tem de DESCER dd */
    /* APARELHO: ponto FIXO. A "Q" do tubo (a outra ponta) é que se reposiciona, seguindo a inclinação a partir da boca; o que vem depois dela acompanha */
    /* ⚠ (19/12/2026, dono: "a caixa sifonada SUBIU; o tubo é que tinha de chegar até ela"): o elemento clicado fica ESTÁTICO. Ele só BAIXA (caixa sem ligados, ou na escolha A); nunca sobe.
       Se manter a inclinação exigiria a boca SUBIR (ela está abaixo de onde o tubo chega), o elemento não mexe e a opção A "traz o tubo": a OUTRA ponta do tubo desce e a rede ligada nela
       vai junto (a mesma cascata do aparelho). O ponto "âncora" = aparelho, ou qualquer elemento cuja boca teria de subir. */
    var ancora = gr && !vertB && (kind === "aparelho" || dd < -1e-4);   // hid:ok 1e-4 m: a grade de gravação (0,1 mm) — abaixo disso é zero; nenhuma tolerância de ALTURA para cima — a faixa de −0,5 mm a 0 subia a caixa 0,3 mm e mudava o tubo de 2% para 2,25% sem nomear (revisor, 19/12/2026)
    var yQn = gr ? (jus ? Bc.y + iT / 100 * Lh : Bc.y - iT / 100 * Lh) : Q.y, dyO = ancora ? r6(yQn - Q.y) : 0;
    var boca = Bc.id;
    /* BOCA VERTICAL (ralo, bacia, válvula, ducha): o tubo deitado não chega nela — a união monta a DESCIDA/SUBIDA: um tubo vertical novo da boca até a cota que mantém a inclinação do tubo (esgoto)
       ou até a cota do tubo (água, no sentido do eixo da boca); a ponta do tubo vai ao pé/topo dele e a rede deduz o joelho/curva do canto (a ÚNICA conexão nova aceita). Nada mais anda. */
    var vFoot = null, vLen = 0, vSobe = false;
    if (vertB) {
      vFoot = gr ? yAlvo : t[K].y;
      if (gr) vLen = jus ? vFoot - Bc.y : Bc.y - vFoot;
      else { vSobe = Bc.vy > 0; vLen = vSobe ? vFoot - Bc.y : Bc.y - vFoot; }
      if (vLen < MIN_DIVISAO - 1e-9) {   // hid:ok 1e-9: tolerância numérica do mínimo de 5 cm
        var cV = String(r4(vFoot)).replace(".", ","), bV = String(r4(Bc.y)).replace(".", ",");
        return recusa(vLen <= 0
          ? "A boca " + Bc.id + " é vertical (cota " + bV + " m) e o tubo " + idT + " pede a cota " + cV + " m ali" + (gr ? " para manter " + pct(iT) + "%: o esgoto teria de SUBIR da boca até o tubo" : ": o eixo da boca aponta para " + (vSobe ? "cima" : "baixo") + " e o tubo está do outro lado, " + cm(vLen) + " cm") + ". Ajuste a altura do tubo."
          : "A boca " + Bc.id + " é vertical e a " + (gr || !vSobe ? "descida" : "subida") + " até o tubo " + idT + " ficaria com " + cm(vLen) + " cm (cota " + bV + " m → " + cV + " m; mínimo " + cm(MIN_DIVISAO) + " cm). Ajuste a altura do tubo.");
      }
    }
    function incEm(y) { return (jus ? Q.y - y : y - Q.y) / Lh * 100; }
    /* o controle de altura: PEÇA = rebaixo; CAIXA/RALO de família = parâmetro Prolongador (provado pelo próprio motor: +0,1 → a boca desce 0,1) */
    function yFam(v) {
      if (typeof o.avaliarFam !== "function") return null;
      var inst = cp(fam.inst || {}); inst.Prolongador = v, av = null; var av;
      try { av = o.avaliarFam(fam.famId, fam.tipoId, inst); } catch (eA) { av = null; }
      if (!av) return null;
      var c = B.conectoresDe(av, { id: fam.id, x: num(fam.x, 0), y: num(fam.y, 0), z: num(fam.z, 0), rotY: num(fam.rotY, 0) }).filter(function (q) { return q.id === Bc.id; })[0];
      return c ? c.y : null;
    }
    var pl0 = kind === "familia" ? num(fam.inst && fam.inst.Prolongador, 0) : 0, temPl = false;
    if (kind === "familia") { var yA0 = yFam(pl0), yA1 = yFam(pl0 + 0.1); temPl = yA0 != null && yA1 != null && Math.abs((yA0 - yA1) - 0.1) <= 1e-4; }   // hid:ok 0,1 m: passo da prova do prolongador / 0,1 mm de tolerância

    /* o tubo com a ponta K na boca (cota yE); yQ opcional: a outra ponta também muda de cota */
    function opTubo(yE, yQ) {
      var Pn = { x: Bc.x, y: r6(yE), z: Bc.z }, Qn = yQ == null ? Q : { x: Q.x, y: r6(yQ), z: Q.z }, op = opCompleta(t, K === "p1" ? Pn : Qn, K === "p2" ? Pn : Qn);
      CAMPOS_PONTA.forEach(function (c) { if (c === "continua") return; if (/Ini$/.test(c) === (K === "p1") && /(Ini|Fim)$/.test(c)) delete op[c]; });
      if (op.continua === K) delete op.continua; else if (op.continua === "ambos") op.continua = outroLado(K);
      /* ⚠ (revisor, 19/12/2026: o tubo PLANO unido saía AO CONTRÁRIO — p1 mais baixo que p2 — e a rede acusava "o trecho SOBE no sentido do escoamento"): o sentido de um tubo plano é do desenho
         e não do escoamento; quando o papel da boca manda o contrário, o mesmo tubo é gravado com p1 ↔ p2 trocados (e continua, junta, peça e marca de divisão junto), como o HidCriterios.corrigirInclinacao faz */
      if (inverte && gr) {
        var tmp = op.p1; op.p1 = op.p2; op.p2 = tmp;
        if (op.continua === "p1") op.continua = "p2"; else if (op.continua === "p2") op.continua = "p1";
        ["junta", "peca", "partido"].forEach(function (b) {
          var a1 = op[b + "Ini"], a2 = op[b + "Fim"]; delete op[b + "Ini"]; delete op[b + "Fim"];
          if (a2 !== undefined) op[b + "Ini"] = a2; if (a1 !== undefined) op[b + "Fim"] = a1;
        });
      }
      return op;
    }
    function opPeca(rb) { var q = { op: "peca" }; Object.keys(pk).forEach(function (k) { if (k !== "hub" && k !== "corpo" && pk[k] !== undefined) q[k] = cp(pk[k]); }); q.rebaixo = rb; return q; }
    /* o estado com as ops: as de tubo/peça vão ao motor do traçado; a do parâmetro da família é aplicada na instância */
    function estadoOps(ops) {
      var s1 = estadoCom(estado, ops.filter(function (q) { return q.op !== "instancia"; })); if (!s1) return null;
      var ii = ops.filter(function (q) { return q.op === "instancia"; }); if (!ii.length) return s1;
      s1.familias = arr(s1.familias).map(function (f) {
        var m = ii.filter(function (q) { return String(q.id) === String(f.id); })[0]; if (!m) return f;
        var g = cp(f); g.inst = cp(f.inst || {}); Object.keys(m.inst || {}).forEach(function (k) { g.inst[k] = m.inst[k]; }); return g;
      });
      return s1;
    }
    /* tenta um modo ("tudo" | "tubo"): devolve o resultado completo ou uma recusa */
    function tentar(modo) {
      var ops = [], avisos = [], yE, yQ = null, dMov = 0, casc = null, moveuElem = false, vid = null;
      if (vertB) {
        /* a descida/subida nova: gravidade p1 = o ponto de cima (o esgoto desce de p1 a p2); água: p1 na boca */
        yE = vFoot; vid = novoId(usadosDe(estado, o.ops), idT, estado);
        var pB = { x: Bc.x, y: r6(Bc.y), z: Bc.z }, pF = { x: Bc.x, y: r6(vFoot), z: Bc.z }, vo = limparPontas(opCompleta(t, gr && jus ? pF : pB, gr && jus ? pB : pF));
        vo.id = vid; ops.push(vo);
        if (gr && i0 > 5e-4 && i0 < imin - 1e-3 && modo !== "minima") avisos.push("o tubo " + idT + " já estava com " + pm(i0, imin) + "%, abaixo da mínima de " + pm(imin, i0) + "% do DN " + t.dn + ": mantive a inclinação dele, confira");   // hid:ok tolerância de declividade (%)
      }
      else if (!gr) { yE = Bc.y; }
      else if (modo === "tubo") {
        yE = Bc.y;
        var queda = jus ? Q.y - yE : yE - Q.y, inc = queda / Lh * 100;
        if (queda <= 1e-9) return recusa("Ajustando só o tubo " + idT + ", ele " + (jus ? "chegaria na boca " + Bc.id + " mais alto que a outra ponta (o esgoto subiria)" : "sairia da boca " + Bc.id + " mais baixo que a outra ponta (o esgoto subiria)") + ". Mova tudo junto" + (ancora ? " (o outro lado do tubo acompanha)." : " (a caixa ajusta a altura)."));   // hid:ok tolerância de geometria (m)
        if (inc < imin - 1e-3) return recusa("Ajustando só o tubo " + idT + " a declividade ficaria " + pm(inc, imin) + "% (mínimo " + pm(imin, inc) + "% para o DN " + t.dn + "; ele tinha " + pm(i0, imin) + "%). Mova tudo junto: " + (ancora ? "o outro lado do tubo acompanha" : a_ + " " + nomeCx() + " e o que está ligado acompanham") + " e cada trecho mantém a declividade.");   // hid:ok tolerância de declividade (%): a mínima vem do declMinDn
        if (Math.abs(inc - i0) > 0.005) avisos.push("a declividade do tubo " + idT + " mudou " + dePara(i0, inc));   // hid:ok 0,005%: só avisa mudança visível
      } else if (ancora) {
        yE = Bc.y; yQ = yQn;
        if (Math.abs(dyO) > 1e-4) {   // hid:ok 1e-4 m (grade de gravação): qualquer deslocamento da outra ponta leva a rede dela junto (a inclinação do tubo não pode mudar em silêncio)
          var fq = (t.continua === outroLado(K) || t.continua === "ambos") ? "a ponta do tubo " + idT + " é uma espera (continua fora do modelo, cota fixa)" : (function () { var cq = (B.conectoresDoEstado(estado, o.avaliarFam) || []).filter(function (q) { return String(q.famInst) !== idC && d3(q, Q) <= TOL + (B.TOL_CONECTOR || 0.03); })[0]; return cq ? "a outra ponta do tubo " + idT + " está no ponto do aparelho " + cq.famInst : null; })();   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma
          if (fq) return recusa("Mover o outro lado do tubo não é possível: " + fq + ". Ajuste só o tubo.");
          casc = cascataA(estado, null, idT, dyO, antes.R, o.avaliarFam, { inicio: { P: Q }, alvoFam: (kind === "familia" || kind === "aparelho") ? idC : null, alvoNome: nomeCx(), alvoFem: fem });
          if (casc.erro) return recusa("Mover tudo junto não é possível: " + casc.erro + ". Ajuste só o tubo.");
          casc.ids.forEach(function (id) { var n = casc.nova[id]; ops.push(opCompleta(n.t, n.p1, n.p2)); });
          dMov = dyO;
        }
      } else {
        var rb = kind === "familia" ? pl0 : num(pk && pk.rebaixo, 0), lim = kind === "familia" ? 1e3 : (kind === "peca" ? num(HB.limiteRebaixo(pk), 0) : 0), achou = null;   // hid:ok 1e3: sem teto declarado (o Prolongador não tem máximo de catálogo no motor)
        if (dd >= -1e-4 && dd <= 1e-4 && incEm(Bc.y) >= iT - 5e-4) achou = { y: Bc.y, op: null };   // hid:ok meio milímetro / 5e-4 %: tolerância de cota e de declividade
        if (!achou && kind === "conexao") achou = { y: r6(yAlvo), op: null, semOp: true };
        if (!achou && kind === "familia" && !temPl) return recusa(A_ + " " + nomeCx() + " não tem prolongador desenhado neste tipo (a boca não desce nem sobe): não dá para mover tudo junto. Ajuste só o tubo, ou use o tipo com prolongador.");
        if (!achou && rb + dd > lim + 1e-6) return recusa(A_ + " " + nomeCx() + " só desce mais " + cm(Math.max(0, lim - rb)) + " cm (prolongador do catálogo, limite " + cm(lim) + " cm) e o tubo " + idT + " pede " + cm(dd) + " cm para manter " + pct(iT) + "%. Ajuste só o tubo ou baixe o tubo " + idT + " na outra ponta.");   // hid:ok 1e-6: tolerância numérica
        /* ⚠ o rebaixo é gravado em 0,1 mm e a boca também: arredonda A FAVOR da declividade (ponta de jusante: a boca desce; de montante: sobe) e confere a boca REAL
           — senão o trecho exatamente na mínima caía abaixo dela por 0,05 mm e era recusado (S11 do revisor) */
        for (var st = 0; st <= 4 && !achou; st++) {   // hid:ok até 4 passos de 0,1 mm
          var base = rb + dd, rbN = jus ? Math.ceil(base * 1e4 - 1e-7) / 1e4 : Math.floor(base * 1e4 + 1e-7) / 1e4;   // hid:ok 1e4 = 0,1 mm (a gravação do rebaixo)
          rbN = r4(rbN + (jus ? 1 : -1) * st * 1e-4);   // hid:ok tolerância de geometria/desenho (m, graus ou cos), não é valor de norma. A cota da boca da família também é gravada em 0,1 mm (conectoresDe): o valor "exato" NÃO zera o resíduo, só a grade o faz
          if (rbN > lim + 1e-6 || rbN < -1e-6) break;   // hid:ok tolerância numérica
          if (kind === "familia") { var yF = yFam(rbN); if (yF != null && incEm(yF) >= iT - 5e-4) achou = { y: yF, op: { op: "instancia", id: fam.id, inst: { Prolongador: rbN } } }; continue; }   // hid:ok 5e-4 %: tolerância de declividade
          var opP = opPeca(rbN), s1 = estadoCom(estado, [opP]); if (!s1) break;
          var pk1 = arr(s1.instalacoes.pecas).filter(function (k) { return String(k.id) === idC; })[0], b1 = pk1 ? arr(HB.bocas(s1, pk1)).filter(function (x) { return String(x.id) === String(boca); })[0] : null;
          if (b1 && incEm(b1.y) >= iT - 5e-4) achou = { y: b1.y, op: opP };   // hid:ok 5e-4 %: tolerância de declividade
        }
        if (!achou) return recusa(A_ + " " + nomeCx() + " não consegue deixar a boca " + Bc.id + " na cota que mantém " + pct(iT) + "% dentro do " + (kind === "familia" ? "prolongador" : "prolongador do catálogo (limite " + cm(lim) + " cm)") + ". Ajuste só o tubo.");
        yE = achou.y; dMov = r6(Bc.y - achou.y);
        if (achou.semOp && Math.abs(dMov) > 0.0005) {   // hid:ok meio milímetro
          /* ⚠ o nó que o aparelho/a espera/a outra peça prende NÃO anda: a conexão fica no ponto fixo e o tubo sairia dele (revisão: cen9) */
          var fixoNo = null;
          (B.conectoresDoEstado(estado, o.avaliarFam) || []).forEach(function (q) { if (!fixoNo && d3(q, cxN) <= TOL + (B.TOL_CONECTOR || 0.03)) fixoNo = "o nó está no ponto do aparelho " + q.famInst; });   // hid:ok tolerância de geometria
          ligCasc.forEach(function (l) { var tt = T0a.filter(function (x) { return String(x.id) === String(l.trecho); })[0]; if (!fixoNo && tt && (tt.continua === l.k || tt.continua === "ambos")) fixoNo = "a ponta do tubo " + tt.id + " no nó é uma espera (continua fora do modelo, cota fixa)"; });
          arr(ins.pecas).forEach(function (q) { var h = q.hub; if (!fixoNo && h && hz(cxN, h) <= h.r + 0.01 && cxN.y <= h.yTop + 0.01 && cxN.y >= h.yBot - 0.01) fixoNo = "o nó está dentro da peça " + q.id; });   // hid:ok tolerância de geometria
          if (fixoNo) return recusa("Mover tudo junto não é possível: " + fixoNo + " (ponto fixo). Ajuste só o tubo.");
        }
        if (achou.op || achou.semOp) {
          if (achou.op) ops.push(achou.op);
          moveuElem = true;
          casc = cascataA(estado, kind === "peca" ? idC : null, idT, -dMov, antes.R, o.avaliarFam, { ligados: ligCasc, famProp: kind === "familia" ? idC : null });
          if (casc.erro) return recusa("Mover tudo junto não é possível: " + casc.erro + ". Ajuste só o tubo.");
          casc.ids.forEach(function (id) { var n = casc.nova[id]; ops.push(opCompleta(n.t, n.p1, n.p2)); });
        }
      }
      ops.push(opTubo(yE, yQ));
      var novo = estadoOps(ops); if (!novo) return recusa("O editor recusaria a união (geometria inválida).");
      /* o ramal que chega no MEIO do tubo que vai mudar de lugar (gira para a boca) ficaria no ar: diz QUAL (a rede só contaria "ponta solta 3 → 3") */
      var tNovo = porIdDe(novo)[idT], noAr = tNovo ? ramalNoAr(trechosDe(estado), t, tNovo, TOL) : null;
      if (noAr) return recusa("O ramal " + noAr + " chega no meio do tubo " + idT + ", e o tubo " + idT + " muda de lugar para chegar na boca " + Bc.id + ": o ramal " + noAr + " ficaria no ar. Ligue o ramal " + noAr + " de novo depois da união.");
      var depois = contar(novo, o.avaliarFam), trocaOutro = null;
      /* a ÚNICA diferença de tipos aceita no B: a conexão do nó da outra ponta do tubo (luva → curva de 45°/90°). Devolve { antes, depois, outro } ou null */
      function trocaDoOutroLado() {
        var cA = conexoesEm(antes.R, Q, TOL * 1.5)[0], cD = conexoesEm(depois.R, Q, TOL * 1.5)[0];   // hid:ok 1,5 × a tolerância (o raio do estender)
        if (!cA || !cD || cA.tipo === cD.tipo || !/^(joelho|curva)(45|90)$/.test(cD.tipo)) return null;   // hid:ok 45°/90°: os ângulos padrão da conexão (a faixa do conferidor de tipos)
        var te = cp(antes.tipos); te[cA.tipo] = (te[cA.tipo] || 0) - 1; te[cD.tipo] = (te[cD.tipo] || 0) + 1;
        Object.keys(te).forEach(function (k) { if (!te[k]) delete te[k]; });
        if (tiposOrd(te) !== tiposOrd(depois.tipos)) return null;
        var ou = arr(cD.ramos).map(String).filter(function (r) { return r !== idT; })[0];
        return { antes: cA.tipo, depois: cD.tipo, outro: ou || null };
      }
      function nomeLig(k) { return /45/.test(k) ? "curva de 45°" : /90/.test(k) ? "curva de 90°" : nomeTipo(k); }   // hid:ok 45°/90°: só o nome da conexão para o texto
      if (gr && depois.livres > antes.livres - 1) return recusa("A união não ligou a ponta do tubo na boca (pontas soltas " + antes.livres + " → " + depois.livres + "): nada foi unido.");
      if (depois.livres > antes.livres) return recusa("A união deixaria ponta solta nova (" + antes.livres + " → " + depois.livres + "): nada foi unido.");
      if (depois.n > antes.n + (vertB ? 1 : 0)) return recusa("A união criaria conexão a mais (" + antes.n + " → " + depois.n + "): nada foi unido.");
      if (kind === "conexao") {
        /* ⚠ a conexão do nó muda de tipo (joelho vira junção/tê): só ISSO é aceito, e só neste nó — a rede toda segue igual */
        var tipoEsp = gr ? ["juncao", "juncao_reducao"] : ["te", "te_reducao"], nodeN = { x: Bc.x, y: yE, z: Bc.z };
        var cxs = conexoesEm(depois.R, nodeN, TOL * 1.5).filter(function (c) { return tipoEsp.indexOf(c.tipo) >= 0; });   // hid:ok 1,5 × a tolerância: o mesmo raio do estender para achar a conexão do nó
        if (!cxs.length) return recusa("A rede deduziria " + (conexoesEm(depois.R, nodeN, TOL * 1.5).map(function (c) { return nomeTipo(c.tipo); }).join(" + ") || "nenhuma conexão") + " no nó, e não " + (gr ? "a junção de 45° a favor do escoamento (o tê de 90° a NBR 8160 não aceita no esgoto horizontal)" : "o tê") + ": nada foi unido. Ajuste o ângulo do tubo.");   // hid:ok 45°/90°: a regra de ângulos do traçado
        /* ⚠ o tipo deduzido NÃO basta (T1/T3 do revisor: a rede dava "junção" sem dois tubos alinhados, só com um aviso): mesmo critério do estender — um par ALINHADO (até ~15°),
           um ENTRANDO e outro SAINDO do nó, e o tubo que sobra entrando a 35°–55° do sentido de quem sai (a favor do escoamento) */
        var semAl = avisosNovos(antes.R, depois.R).filter(function (x) { return /sem dois alinhados/.test(x); });
        if (semAl.length) return recusa("A rede avisa \"" + semAl[0] + "\" neste nó: o tubo " + idT + " não faz junção com os que já estão nele. Gire o tubo ou ligue por Ligar A → B.");
        if (gr) {
          var fl = [];
          trechosDe(novo).forEach(function (u) {
            if (u.sistema !== t.sistema || u.vertical) return;
            ["p1", "p2"].forEach(function (k) {
              if (d3(u[k], nodeN) > TOL) return;
              var far = u[outroLado(k)], entra = u[k].y <= far.y, dx = entra ? u[k].x - far.x : far.x - u[k].x, dz = entra ? u[k].z - far.z : far.z - u[k].z, L = Math.sqrt(dx * dx + dz * dz);
              if (L > 1e-6) fl.push({ id: u.id, entra: entra, x: dx / L, z: dz / L });   // hid:ok 1e-6 m: guarda de divisão por zero (tubo sem comprimento no plano)
            });
          });
          var okJ = false, ang = function (a, b) { return Math.acos(Math.max(-1, Math.min(1, a.x * b.x + a.z * b.z))) * 180 / Math.PI; };   // hid:ok rad → graus
          fl.forEach(function (ent) { fl.forEach(function (sai) {
            if (okJ || !ent.entra || sai.entra || ang(ent, sai) > 15) return;   // hid:ok 15°: o par é "alinhado" (o mesmo critério do estender)
            var resto = fl.filter(function (q) { return q !== ent && q !== sai; });
            if (resto.length === 1 && resto[0].entra && ang(resto[0], sai) >= 35 && ang(resto[0], sai) <= 55) okJ = true;   // hid:ok 35°–55°: junção a 45° a favor do escoamento (o mesmo do estender)
          }); });
          if (fl.length === 3 && !okJ) return recusa("Neste nó o tubo " + idT + " não faria junção de 45° a favor do escoamento: precisa haver um par de tubos alinhados (um entrando e outro saindo) e o " + idT + " (ou o outro ramal) entrando a 45° do sentido de quem sai. Gire o tubo ou ligue por Ligar A → B.");   // hid:ok 3 tubos no nó
        }
        var ta = cp(antes.tipos), td = cp(depois.tipos); ta[cxN.tipo] = (ta[cxN.tipo] || 0) - 1; td[cxs[0].tipo] = (td[cxs[0].tipo] || 0) - 1;
        [ta, td].forEach(function (m) { Object.keys(m).forEach(function (k) { if (!m[k]) delete m[k]; }); });
        if (tiposOrd(ta) !== tiposOrd(td)) return recusa("A união desfaria ligações da rede: " + diffTipos(ta, td) + "." + (modo === "tubo" ? "" : " Ajuste só o tubo."));
      } else if (vertB) {
        /* ⚠ a ÚNICA conexão nova aceita é o joelho/curva de 90° do canto da descida; qualquer outra mudança na rede recusa */
        var cant = conexoesEm(depois.R, { x: Bc.x, y: yE, z: Bc.z }, TOL * 1.5).filter(function (c) { return c.juntaDe == null && /^(joelho|curva)/.test(c.tipo) && !/45/.test(c.tipo); })[0];   // hid:ok 1,5 × a tolerância (o raio do estender)
        if (!cant) return recusa("A rede não deduziu joelho/curva de 90° no canto da " + (gr || !vSobe ? "descida" : "subida") + " de " + cm(vLen) + " cm (a perna da conexão pode ser maior que ela): nada foi unido. Ajuste a altura do tubo.");
        var teV = cp(antes.tipos); teV[cant.tipo] = (teV[cant.tipo] || 0) + 1;
        if (tiposOrd(teV) !== tiposOrd(depois.tipos)) return recusa("A união mexeria em outras ligações da rede: " + diffTipos(teV, depois.tipos) + ".");
        /* ⚠ o mínimo da descida é o MAIOR entre 5 cm e o que a conexão do canto exige da rede (revisor, 18/12: bacia DN 100 com 5,5 cm dava tubo de −3 mm e com 8,5 cm a boca da bolsa ficava
           2,5 cm acima da saída): lido do HidGeo.no, nunca de número do motor */
        var mr = minDescidaRede(depois.R, cant, vid, gr && jus ? 0 : 1, TOL * 1.5);   // hid:ok 1,5 × a tolerância (o raio do estender); o lado do trecho vertical onde está o canto
        if (mr && vLen < mr.min - 1e-4) return recusa("A " + (gr || !vSobe ? "descida" : "subida") + " da boca " + Bc.id + " até o tubo " + idT + " ficaria com " + mmTxt(vLen) + " (cota " + String(r4(Bc.y)).replace(".", ",") + " m → " + String(r4(vFoot)).replace(".", ",") + " m), e " + (/^curva/.test(mr.tipo) ? "a curva" : "o joelho") + " de 90° DN " + t.dn + " do canto precisa de pelo menos " + mmTxt(mr.min) + " (o fundo da bolsa fica a " + mmTxt(mr.recuo) + " do vértice e a boca dela a " + mmTxt(mr.face) + "): " + (vLen < mr.recuo ? "o pedaço de tubo sairia com comprimento negativo" : "a bolsa passaria da saída da boca") + ". Ajuste a altura do tubo.");   // hid:ok 1e-4 m: 0,1 mm de tolerância (a rede grava em 0,1 mm)
      } else if (gr && modo === "tubo" && tiposOrd(depois.tipos) !== tiposOrd(antes.tipos) && (trocaOutro = trocaDoOutroLado())) {
        /* B pode mudar a conexão da OUTRA ponta quando o ângulo novo cai num padrão (45°/90°, a mesma faixa do conferidor de tipos): a troca é NOMEADA (o caso do dono: a luva t272–t273 vira curva de 45°) */
      } else if (tiposOrd(depois.tipos) !== tiposOrd(antes.tipos)) return recusa("A união desfaria ligações da rede: " + diffTipos(antes.tipos, depois.tipos) + "." + (modo === "tubo" ? "" : " Ajuste só o tubo."));
      /* ⚠ U2 (caso real do dono, 19/12/2026: "mudança de direção de 30°: fora de 45°/90° — conexão de 45° assumida" na prévia): o tubo que GIRA em planta para chegar na boca muda o ângulo da
         conexão da outra ponta (um joelho de 45° vira 30°) sem trocar o TIPO dela — o conferidor de tipos não pega. Curva nova fora de 45°/90° recusa, com o ângulo; nunca só aviso. */
      /* ⚠ POR NÓ (revisão, 2ª volta: contar avisos deixava um nó BOM virar ruim se, na mesma operação, outro nó ruim virasse bom): cada nó de depois com ângulo fora de 45°/90° precisa JÁ ser
         um nó fora do padrão de antes (mesma posição em planta, ~5 cm — o caso do dono: 26° → 30°, que segue com o aviso visível); nó bom que vira ruim, ou nó novo ruim, recusa */
      var reDir = /(?:mudança de direção de|sem dois alinhados \(o mais próximo desvia) \d+°/, reAng = /(?:de|desvia) (\d+)°/;   /* curva fora de 45°/90° (2 ramos) E tê/junção sem dois ramos alinhados (3 ramos, biminst "o mais próximo desvia N°"): o mesmo laço, nunca só aviso */
      /* ⚠ a identidade do nó é o SISTEMA + os TRECHOS que se encontram nele (e não a posição): um nó fora do padrão no pavimento de cima, ou de outro sistema, no mesmo x,z, não desculpa o nó novo (cen27) */
      var noDe = function (R, a) { var c = arr(R.conexoes).filter(function (q) { return d3(q, a) <= 0.01; })[0]; return { chave: c ? String(c.sistema) + "|" + arr(c.ramos).map(String).sort().join(",") : "pos|" + a.x + "|" + a.y + "|" + a.z, ramos: c ? arr(c.ramos).map(String).sort() : [] }; };   // hid:ok 1 cm: o aviso e a conexão nascem do mesmo ponto
      var dirNos = function (R) { return arr(R.avisos).filter(function (a) { return reDir.test(String(a.texto || a)) && a.x != null && a.z != null; }).map(function (a) { var n = noDe(R, a); return { chave: n.chave, ramos: n.ramos, texto: String(a.texto || a) }; }); };
      var dirAntesN = dirNos(antes.R), dirNova = [], dirMantida = [];
      var dirDepoisN = dirNos(depois.R);
      /* ângulo REAL do nó de 3 ramos (o par mais alinhado, a mesma medida do "o mais próximo desvia N°" do motor), sem o arredondamento do texto: 15,4987° → 15,507° é só o grau de texto que passou de 15 a 16 */
      var chaveNo = function (q) { return String(q.sistema) + "|" + arr(q.ramos).map(String).sort().join(","); };
      var desvioMin = function (R, Tm, chave, ids) {
        var c = arr(R.conexoes).filter(function (q) { return chaveNo(q) === chave; })[0]; if (!c) return null;
        var vs = ids.map(function (id) { var tt = Tm[id]; if (!tt) return null; var far = d3(tt.p1, c) <= d3(tt.p2, c) ? tt.p2 : tt.p1, L = d3(far, c); return L > 1e-6 ? { x: (far.x - c.x) / L, y: (far.y - c.y) / L, z: (far.z - c.z) / L } : null; }), melhor = null;   // hid:ok 1e-6 m: guarda de divisão por zero
        for (var i = 0; i < vs.length; i++) for (var j = i + 1; j < vs.length; j++) { if (!vs[i] || !vs[j]) return null; var dv = 180 - Math.acos(Math.max(-1, Math.min(1, vs[i].x * vs[j].x + vs[i].y * vs[j].y + vs[i].z * vs[j].z))) * 180 / Math.PI; if (melhor == null || dv < melhor) melhor = dv; }   // hid:ok rad → graus; 180°: volta ao reto
        return melhor;
      };
      /* a curva que ERA fora do padrão e VIRA padrão também é nomeada (cen35: o nó de 20° passa a ~48° na B); o tê/junção que ERA desalinhado e fica alinhado também ("que desviava 16°, fica alinhada") */
      dirAntesN.forEach(function (a0) {
        if (dirDepoisN.some(function (q) { return q.chave === a0.chave; })) return;
        if (a0.ramos.length > 2) { var gT = reAng.exec(a0.texto); if (gT) dirMantida.push({ ramos: a0.ramos, de: gT[1], alinhada: true }); return; }   // hid:ok 2: curva; mais de 2 ramos: tê/junção
        if (a0.ramos.length !== 2) return;   // hid:ok 2: o ângulo da curva só vale para 2 ramos
        var cD0 = arr(depois.R.conexoes).filter(function (q) { return String(q.sistema) + "|" + arr(q.ramos).map(String).sort().join(",") === a0.chave; })[0], Tz = porIdDe(novo); if (!cD0) return;
        var vs = a0.ramos.map(function (id) { var tt = Tz[id]; if (!tt) return null; var far = d3(tt.p1, cD0) <= d3(tt.p2, cD0) ? tt.p2 : tt.p1, L = d3(far, cD0); return L > 1e-6 ? { x: (far.x - cD0.x) / L, y: (far.y - cD0.y) / L, z: (far.z - cD0.z) / L } : null; });   // hid:ok 1e-6 m: guarda de divisão por zero
        var gA = reAng.exec(a0.texto); if (!vs[0] || !vs[1] || !gA) return;
        var dv = 180 - Math.acos(Math.max(-1, Math.min(1, vs[0].x * vs[1].x + vs[0].y * vs[1].y + vs[0].z * vs[1].z))) * 180 / Math.PI;   // hid:ok rad → graus; 180°: volta ao reto
        dirMantida.push({ ramos: a0.ramos, de: gA[1], para: String(Math.round(dv)), padrao: true });
      });
      dirDepoisN.forEach(function (d) {
        var a0 = dirAntesN.filter(function (q) { return q.chave === d.chave; })[0];
        if (!a0) { dirNova.push(d); return; }
        var ga = reAng.exec(a0.texto), gd = reAng.exec(d.texto);
        if (d.ramos.length > 2 && ga && gd) {   /* tê/junção que PIORA o desalinhamento em 1° ou mais (ângulo REAL, não o do texto): recusa como o nó novo; abaixo disso só nomeia */   // hid:ok 2: mais de 2 ramos
          var aReal = desvioMin(antes.R, porIdDe(estado), d.chave, d.ramos), dReal = desvioMin(depois.R, porIdDe(novo), d.chave, d.ramos);
          if (aReal != null && dReal != null ? dReal - aReal >= 1 : +gd[1] - +ga[1] >= 1) { dirNova.push({ ramos: d.ramos, chave: d.chave, texto: d.texto, antesTxt: ga[1] }); return; }   // hid:ok 1°: piora que o projetista enxerga
        }
        if (ga && gd && ga[1] !== gd[1]) dirMantida.push({ ramos: d.ramos, de: ga[1], para: gd[1], desvia: d.ramos.length > 2 });   // hid:ok 2: tê/junção
      });
      if (gr && dirNova.length) {
        var angN = reAng.exec(dirNova[0].texto), nTe = dirNova[0].ramos.length > 2, tN = tNovo || t, gR = Math.abs(Math.atan2(tN.p2.z - tN.p1.z, tN.p2.x - tN.p1.x) - Math.atan2((inverte ? t.p1 : t.p2).z - (inverte ? t.p2 : t.p1).z, (inverte ? t.p1 : t.p2).x - (inverte ? t.p2 : t.p1).x)) * 180 / Math.PI;   // hid:ok rad → graus
        if (gR > 180) gR = 360 - gR;   // hid:ok graus: volta do círculo
        return recusa("A união faria " + (nTe ? "a junção entre " + listaIds(dirNova[0].ramos) + (dirNova[0].antesTxt ? ", que já desviava " + dirNova[0].antesTxt + "°, passar a desviar " : " ficar com a linha principal desviando ") + (angN ? angN[1] : "?") + "° (tê/junção só em linha reta)" : (dirNova[0].ramos.indexOf(String(idT)) >= 0 ? "a outra ponta do tubo " + idT : "uma conexão da rede") + " ficar com uma curva de " + (angN ? angN[1] : "?") + "° (fora de 45°/90°)") + (dirNova.length > 1 ? " e mais " + (dirNova.length - 1) + " nó(s) assim" : "") + (gR > 2 ? ": o tubo giraria " + Math.round(gR) + "° em planta" : "") + (nTe ? ". Alinhe" : ". Só valem 45° e 90°. Alinhe") + " o tubo com a boca antes" + (modo === "tubo" ? "." : ", ou ajuste só o tubo."));   // hid:ok 2°: abaixo disso é arredondamento
      }
      var T0 = porIdDe(estado), T1 = porIdDe(novo), tocados = [], mudaram = [];
      ops.forEach(function (q) { if (q.op === "trecho" && tocados.indexOf(q.id) < 0) tocados.push(q.id); });
      var nMov = casc ? casc.nMov : 0, nSegue = casc ? Object.keys(casc.segue).filter(function (id) { return !casc.mov[id]; }).length : 0;
      if (gr) {
        var perdeu = null;
        tocados.forEach(function (id) {
          if (perdeu || id === idT) return;
          var a = T0[id], b = T1[id]; if (!a || !b || b.vertical || !(hz(b.p1, b.p2) > 0.02) || !gravidade(b.sistema)) return;   // hid:ok 2 cm: trecho sem comprimento horizontal (geometria)
          var ia = hz(a.p1, a.p2) > 0.02 ? (a.p1.y - a.p2.y) / hz(a.p1, a.p2) * 100 : 0, ib = (b.p1.y - b.p2.y) / hz(b.p1, b.p2) * 100, im = B.declMinDn(b.sistema, b.dn);   // hid:ok 2 cm: idem
          if (ib < ia - 1e-3 || (ib < im - 1e-3 && ib < ia - 1e-6)) perdeu = "o trecho " + id + " perderia declividade (" + setaPara(ia, ib) + ")";   // hid:ok tolerância de declividade (%): a mínima vem do declMinDn
          else if (Math.abs(ib - ia) > 0.005) { mudaram.push(id); avisos.push("o ramal " + id + (casc && casc.pivo[id] ? " sai de um ponto fixo (" + casc.pivo[id] + ") e" : "") + " ganhou queda: " + setaPara(ia, ib)); }   // hid:ok 0,005%: só avisa mudança visível
        });
        if (perdeu) return recusa("Mover tudo junto não manteve a declividade: " + perdeu + ". Ajuste só o tubo.");
      }
      if (casc) Object.keys(casc.segue).forEach(function (id) { var a = T0[id], b = T1[id]; if (a && b && a.vertical && !casc.mov[id]) avisos.push("o tubo vertical " + id + " " + (Math.abs(b.p1.y - b.p2.y) > Math.abs(a.p1.y - a.p2.y) ? "esticou " : "encolheu ") + cm(Math.abs(Math.abs(b.p1.y - b.p2.y) - Math.abs(a.p1.y - a.p2.y))) + " cm"); });
      var audit = auditar(estado, novo, tocados, o.avaliarFam, o);
      if (audit.falha) return recusa(audit.falha.charAt(0).toUpperCase() + audit.falha.slice(1) + " — a união cria esse PROIBIDO de projetista: nada foi aplicado.");
      var Tn = T1[idT], incN = gr && hz(Tn.p1, Tn.p2) > 0.02 ? Math.abs(Tn.p1.y - Tn.p2.y) / hz(Tn.p1, Tn.p2) * 100 : null;   // hid:ok 2 cm (geometria)
      var giro = Math.abs(Math.atan2(Tn.p2.z - Tn.p1.z, Tn.p2.x - Tn.p1.x) - Math.atan2((inverte ? t.p1 : t.p2).z - (inverte ? t.p2 : t.p1).z, (inverte ? t.p1 : t.p2).x - (inverte ? t.p2 : t.p1).x)) * 180 / Math.PI;   // hid:ok rad → graus
      if (giro > 180) giro = 360 - giro;   // hid:ok graus: volta do círculo
      if (giro > 2) avisos.push("o tubo " + idT + " girou " + Math.round(giro) + "° em planta para chegar na boca: confira o ângulo");   // hid:ok 2°: abaixo disso é arredondamento
      var outros = tocados.filter(function (id) { return id !== idT && id !== vid; }).length;
      /* o tubo unido que estava ABAIXO da mínima do DN vai à mínima: isso é mudança de inclinação (entra na pergunta, nomeado) e o texto nunca diz "manteve" */
      var mudouUnido = gr && (modo === "tudo" || (vertB && modo === "minima")) && i0 < imin - 1e-3 && (i0 <= 5e-4 || quermin);   // hid:ok tolerância de declividade (%); 5e-4 %: tubo plano
      if (mudouUnido) { mudaram.push(idT); avisos.push("o tubo " + idT + " estava com " + pm(i0, imin) + "%, abaixo da mínima de " + pm(imin, i0) + "% do DN " + t.dn + ": vai a " + pct(incN) + "%"); }
      /* ⚠ o que cabe na GRADE de gravação (até ~1 mm de cota na boca: 4 passos de 0,1 mm) NÃO é mudança de inclinação: 2% → 2,0075% num tubo de 30 cm é arredondamento, não pergunta nem "foi de…" (revisão, 2ª volta, cen30/cen31) */
      var LhN = Tn && hz(Tn.p1, Tn.p2) > 0.02 ? hz(Tn.p1, Tn.p2) : 1, mudouIncl = gr && !vertB && !mudouUnido && modo === "tudo" && incN != null && Math.abs(incN - i0) / 100 * LhN > 1e-4 + 1e-6;   // hid:ok 0,005%: só nomeia mudança visível; 1e-3 m: a grade da gravação (até 4 passos de 0,1 mm + arredondamento)
      if (gr && !vertB && abaixoT && !quermin && !mudouIncl && modo === "tudo") avisos.push("o tubo " + idT + " está com " + pm(i0, imin) + "%, abaixo da mínima de " + pm(imin, i0) + "% do DN " + t.dn + ": mantive a inclinação dele (escolha sua), confira");
      if (mudouIncl) { mudaram.push(idT); avisos.push("o tubo " + idT + " foi " + dePara(i0, incN) + " para chegar na boca"); }
      var mantTubo = mudouIncl ? "o tubo foi " + dePara(i0, incN) : mudouUnido ? "o tubo foi " + dePara(i0, incN) + " (estava abaixo da mínima do DN)" : (i0 > 5e-4 && pct(incN) !== pct(i0) ? "o tubo ficou com " + pct(incN) + "% (era " + pct(i0) + "%: a altura é gravada de 0,1 em 0,1 mm)" : "o tubo manteve " + pct(i0 > 5e-4 ? i0 : incN) + "%");   // hid:ok 5e-4 %: tubo sem inclinação
      var resumo = { descida: vid ? { id: vid, comprimento: vLen, sobe: !gr && vSobe } : null, dnSemDeclarar: dnZero, modo: gr ? modo : "agua", tipo: kind, boca: boca, conexao: idC, tubo: idT, deslocamento: dMov, trechosAcompanharam: nMov + nSegue, trechosTranslados: nMov, trechosSeguiram: nSegue, outros: outros, mudaram: mudaram, declividadeAntes: gr ? i0 : null, declividadeDepois: incN, cotaBoca: yE, ligados: ligados };
      if (trocaOutro) avisos.push("a conexão da outra ponta do tubo " + idT + (trocaOutro.outro ? " (com " + trocaOutro.outro + ")" : "") + " mudou de " + nomeTipo(trocaOutro.antes) + " para " + nomeTipo(trocaOutro.depois) + ": confira");
      var txt = "Uniu o tubo " + idT + " à boca " + Bc.id + " " + da_ + " " + nomeCx() + " (cota " + String(r4(yE)).replace(".", ",") + " m)";
      if (vertB) txt += "; montei " + (gr || !vSobe ? "a descida " : "a subida ") + vid + " de " + cm(vLen) + " cm da boca até o tubo (joelho/curva de 90° no canto; " + (gr ? mantTubo : "água: nada mais foi mexido") + ")";
      else if (!gr) txt += "; água: nada mais foi mexido";
      else if (modo === "tubo") txt += "; só o tubo se ajustou, " + (pct3(i0) === pct3(incN) && pct(i0) === pct(incN) ? "declividade mantida em " + pct(i0) + "%" : "declividade " + setaPara(i0, incN)) + (trocaOutro ? "; a " + nomeLig(trocaOutro.antes).replace(/^curva/, "conexão") + " " + (trocaOutro.outro ? "entre " + trocaOutro.outro + " e " + idT : "da outra ponta do tubo " + idT) + " vira " + nomeLig(trocaOutro.depois) : "");
      else if (ancora) txt += "; " + a_ + " " + semId() + " ficou parad" + (fem ? "a" : "o") + (Math.abs(dMov) > 1e-6 ? ", a outra ponta do tubo " + (dMov > 0 ? "subiu " : "baixou ") + dist(dMov) + (outros ? " e " + outros + (outros === 1 ? " trecho foi junto" : " trechos foram juntos") : "") : "") + "; " + mantTubo;   // hid:ok meio milímetro
      else txt += (Math.abs(dMov) > 0.0005 || moveuElem) ? "; " + a_ + " " + semId() + " " + (Math.abs(dMov) <= 0.0005 ? "foi ajustad" + (fem ? "a" : "o") + " em menos de 1 mm" : (dMov > 0 ? "baixou " : "subiu ") + cm(dMov) + " cm") + (nMov ? " e " + nMov + (nMov === 1 ? " trecho foi junto, inteiro" : " trechos foram juntos, inteiros") : "") + (nSegue ? "; " + nSegue + (nSegue === 1 ? " ligação só acompanhou a ponta" : " ligações só acompanharam a ponta") : "") + "; " + mantTubo : "; sem mover " + (fem ? "a " : "o ") + semId() + ", " + mantTubo;   // hid:ok meio milímetro
      /* o nó que JÁ era fora do padrão e muda de ângulo: segue (nomeado), nunca em silêncio (cen29) */
      dirMantida.forEach(function (q) { var tx = q.alinhada ? "a junção entre " + listaIds(q.ramos) + ", que desviava " + q.de + "°, fica alinhada" : q.desvia ? "a junção entre " + listaIds(q.ramos) + ", que desviava " + q.de + "°, fica desviando " + q.para + "°" : "a curva entre " + q.ramos.join(" e ") + ", que " + (q.padrao ? "era" : "já era") + " de " + q.de + "° (fora do padrão), fica com " + q.para + "°"; avisos.push(tx); txt += "; " + tx; });
      /* a boca escolhida de um aparelho de ÁGUA é a SAÍDA dele (a válvula com o tubo abaixo liga na "descarga", que leva à bacia): nada na tela dizia isso */
      if (!gr && Bc.papel === "saida") {
        var avSd = "a boca " + Bc.id + " é a SAÍDA (" + String(Bc.nome || Bc.id).toLowerCase() + ") " + da_ + " " + nomeCx() + ": confira se o tubo é o que sai dela, e não o de entrada de água";
        avisos.push(avSd); txt += "; atenção: " + avSd;
      }
      if (dnZero) { var avDn = "o tipo " + da_ + " " + nomeCx() + " não declara o DN da boca " + Bc.id + ": confira se o tubo DN " + t.dn + " cabe nela (nenhuma redução foi posta)"; avisos.push(avDn); txt += "; atenção: " + avDn; }
      if (gr && !vertB && modo === "tudo" && (outros || mudaram.length)) txt += mudaram.length ? "; inclinação mudou em: " + mudaram.join(", ") : "; todas as inclinações mantidas";
      return { ok: true, motivo: null, erro: null, ops: ops, avisos: audit.avisos.concat(avisos).concat(avisosNovos(antes.R, depois.R)), ids: tocados.concat([idT]).filter(function (x, i, a) { return a.indexOf(x) === i; }), apagados: [], estado: novo, resumo: resumo, boca: boca, mensagem: txt };
    }
    /* DESCIDA com o tubo abaixo da mínima: o motor não escolhe a inclinação por ele (a mesma regra da caixa). A escolha explícita roda; sem ela PERGUNTA, com os números reais */
    if (abaixoV) {
      if (o.modo === "manter" || o.modo === "minima") return tentar(o.modo);
      /* cada opção roda DE NOVO por inteiro (a inclinação-alvo, a cota do pé e o comprimento da descida dependem da escolha) */
      var oAs = function (m) { var q = {}; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); q.modo = m; return unirConexao(estado, idConexao, idTubo, q); };
      var oM = oAs("manter"), oN = oAs("minima");
      if (!oM.ok && !oN.ok) return recusa(oM.motivo === oN.motivo ? oM.motivo : "Mantendo " + pm(i0, imin) + "% a descida não dá: " + oM.motivo + " Indo a " + pm(imin, i0) + "% também não dá: " + oN.motivo);
      var dDif = oM.ok && oN.ok ? oN.resumo.descida.comprimento - oM.resumo.descida.comprimento : 0, dEsc = "da boca " + Bc.id + " até o tubo " + idT;
      return { ok: false, pergunta: true, motivo: "escolha", erro: "escolha", ops: [], avisos: [], ids: [], apagados: [], deslocamento: 0, ligados: ligados, boca: boca, descida: true,
               mensagem: "O tubo " + idT + " está com " + pm(i0, imin) + "%, abaixo da mínima de " + pm(imin, i0) + "% do DN " + t.dn + ". O sistema não muda a inclinação sozinho: para a descida " + dEsc + ", manter " + pm(i0, imin) + "% ou ir a " + pm(imin, i0) + "%?",
               opcoes: [{ modo: "manter", ok: oM.ok, texto: oM.ok ? "A — manter " + pm(i0, imin) + "% (abaixo da mínima de " + pm(imin, i0) + "% do DN " + t.dn + "): a descida fica com " + cm(oM.resumo.descida.comprimento) + " cm" : "A — manter " + pm(i0, imin) + "%: não dá (" + oM.motivo + ")" },
                        { modo: "minima", ok: oN.ok, texto: oN.ok ? "B — ir a " + pm(imin, i0) + "% (a descida fica " + dist(dDif) + " " + (dDif < 0 ? "mais curta" : "mais longa") + ", com " + cm(oN.resumo.descida.comprimento) + " cm)" : "B — ir a " + pm(imin, i0) + "%: não dá (" + oN.motivo + ")" }] };
    }
    if (o.modo === "tudomin") return tentar("tudo");
    /* TUBO ABAIXO DA MÍNIMA em caixa/conexão/família/aparelho: pergunta A (manter) × A2 (ir à mínima, nomeado) × B (só o tubo). Cada opção roda de novo por inteiro */
    if (abaixoT && o.modo !== "tudo" && o.modo !== "tubo") {
      var oAs2 = function (m) { var q = {}; Object.keys(o).forEach(function (k) { q[k] = o[k]; }); q.modo = m; return unirConexao(estado, idConexao, idTubo, q); };
      var pA = oAs2("tudo"), pA2 = oAs2("tudomin"), pB = oAs2("tubo");
      if (!pA.ok && !pA2.ok && !pB.ok) return recusa("Nenhuma das três opções dá: mantendo " + pct(i0) + "%: " + pA.motivo + " Indo à mínima: " + pA2.motivo + " Só o tubo: " + pB.motivo);
      /* ⚠ com a caixa que ANDA o botão não pode dizer só "trazer o tubo": diz o quanto (a caixa baixa N); parada, é a outra ponta do tubo que anda */
      var mvT = function (x) { var d = x.ok && x.resumo ? x.resumo.deslocamento : 0; if (!(Math.abs(d) > 1e-4)) return ""; return ancora ? "a outra ponta dele " + (d > 0 ? "sobe " : "baixa ") + dist(d) : a_ + " " + semId() + (d > 0 ? " baixa " : " sobe ") + dist(d); };   // hid:ok 1e-4 m: grade de gravação
      var rtA = function (x, base, resto) { var m = mvT(x); return (ancora ? "A" + base + " — trazer o tubo " : "A" + base + " — Mover tudo junto, ") + resto + (m ? " [" + m + "]" : "") + ": "; };
      var cl = function (x, rot, nome) { return { modo: nome, ok: x.ok, texto: x.ok ? rot + x.mensagem : rot.replace(/:.*$/, "") + ": não dá (" + x.motivo + ")" }; };
      return { ok: false, pergunta: true, motivo: "escolha", erro: "escolha", ops: [], avisos: [], ids: [], apagados: [], deslocamento: ancora ? dyO : dd, ligados: ligados, boca: boca, abaixoMinima: true,
               mensagem: "O tubo " + idT + " está com " + pm(i0, imin) + "%, abaixo da mínima de " + pm(imin, i0) + "% do DN " + t.dn + ". O sistema não muda a inclinação sozinho: para o tubo chegar na boca " + Bc.id + ", trazer o tubo mantendo " + pm(i0, imin) + "%, ir à mínima de " + pm(imin, i0) + "% ou ajustar só o tubo?",
               opcoes: [cl(pA, rtA(pA, "", "mantendo " + pm(i0, imin) + "% (abaixo da mínima de " + pm(imin, i0) + "% do DN " + t.dn + ")"), "tudo"),
                        cl(pA2, rtA(pA2, "2", "indo à mínima de " + pm(imin, i0) + "% (o tubo " + idT + " vai de " + pm(i0, imin) + "% para " + pm(imin, i0) + "%)"), "tudomin"),
                        cl(pB, "B — ajustar só o tubo: ", "tubo")] };
    }
    if (!gr || o.modo === "tudo" || o.modo === "tubo") return tentar(!gr ? "tudo" : o.modo);
    /* boca vertical: A e B dão o MESMO resultado (o trecho vertical absorve a diferença): uma tentativa só, e a recusa diz o motivo UMA vez, em palavras de descida */
    if (vertB) return tentar("tudo");
    /* auto: NUNCA escolhe sozinho o que muda a inclinação de algum tubo — pergunta */
    var oa = tentar("tudo");
    /* direto só quando NADA muda de inclinação além do arredondamento a favor e nada ligado se mexe (ou o elemento não tem ligados) */
    var nadaMexe = oa.ok && !oa.resumo.mudaram.length && (ancora ? !oa.resumo.outros : (!ligados || Math.abs(oa.resumo.deslocamento) <= 0.0005));   // hid:ok meio milímetro
    if (nadaMexe) return oa;
    var ob = tentar("tubo");
    /* as duas recusas: mostra os DOIS motivos SEM os conselhos de cada uma (um mandava fazer a outra, que também não dá) */
    if (!oa.ok && !ob.ok) { var lm = function (m) { return String(m).replace(/^Mover tudo junto não (é possível|manteve a declividade): ?/, "").replace(/[\s:;,]*\b(ajuste só o tubo|mova tudo junto)\b[^.]*\.?/ig, "").replace(/\s+$/, "").replace(/\.?$/, "."); }; return recusa("Mover tudo junto não dá: " + lm(oa.motivo) + " E ajustar só o tubo também não dá: " + lm(ob.motivo)); }
    var pedido = ancora ? "o outro lado do tubo " + (dyO > 0 ? "subir " : "baixar ") + dist(dyO) + " (e o que está ligado ali acompanha)" : a_ + " " + semId() + " " + (dd > 0 ? "baixar " : "subir ") + dist(dd);
    var cab = ancora ? (kind === "aparelho" ? "O aparelho " + idC : A_ + " " + nomeCx()) + " fica parad" + (kind === "aparelho" || !fem ? "o" : "a") + "." : A_ + " " + nomeCx() + (ligados ? " já tem " + ligados + (ligados === 1 ? " ligação." : " ligações.") : " não tem nada ligado, mas mover tudo junto " + (oa.ok ? (oa.resumo.mudaram.some(function (id) { return id !== idT; }) ? "muda a inclinação de outros tubos." : "muda a inclinação do próprio tubo.") : "não dá."));
    /* ⚠ com o elemento PARADO o botão não pode dizer "mover tudo junto" (nada do elemento se move: o tubo é que vem); com ele andando diz quanto */
    var rotA = ancora ? "A — trazer o tubo (a outra ponta dele " + (dyO > 0 ? "sobe " : "baixa ") + dist(dyO) + "): " : "A — Mover tudo junto (" + a_ + " " + semId() + (dd > 0 ? " baixa " : " sobe ") + dist(dd) + "): ";
    return { ok: false, pergunta: true, motivo: "escolha", erro: "escolha", ops: [], avisos: [], ids: [], apagados: [], deslocamento: ancora ? dyO : dd, ligados: ligados, boca: boca,
             mensagem: cab + " Para o tubo " + idT + " chegar na boca " + Bc.id + (i0 <= 5e-4 ? " levando-o de " + pct(i0) + "% à mínima de " + pct(iT) + "%" : " mantendo " + pct(iT) + "%") + ", precisaria " + pedido + ". Mover tudo junto, ou ajustar só o tubo (que muda a inclinação dele)?",   // hid:ok 5e-4 %: tubo sem inclinação
             opcoes: [{ modo: "tudo", ok: oa.ok, texto: oa.ok ? rotA + oa.mensagem : rotA.replace(/ \(.*$/, ": ").replace(/:\s*$/, "") + ": não dá (" + oa.motivo + ")" },
                      { modo: "tubo", ok: ob.ok, texto: ob.ok ? "B — Ajustar só o tubo: " + ob.mensagem : "B — Ajustar só o tubo: não dá (" + ob.motivo + ")" }] };
  }

  /* ================================================================== DESVIO (45° + reta paralela + 45°)
   * onde = { ponto: {x, z} } | { distancia: m (do início) }; sem nada, o meio do tubo.
   * o = { modo: "lateral"|"cima"|"baixo", lado: 1|-1 (esquerda do sentido p1→p2 = 1), afastamento (m), comprimento (m, a parte deslocada), avaliarFam } */
  function desvio(estado, id, onde, o) {
    o = o || {}; id = tirarId(id);
    var B = BI(); if (!B) return recusa("O motor das instalações não está carregado.");
    var t = porIdDe(estado)[id], mn = motivoNaoServe(t, id); if (mn) return recusa(mn);
    var modo = o.modo === "cima" || o.modo === "baixo" ? o.modo : "lateral", vertical = modo !== "lateral";
    if (t.vertical || !(t.comprimentoH > 0.05)) return recusa("O tubo " + id + " é vertical: o desvio vale para tubo deitado.");
    if (vertical && !PRESSAO[t.sistema]) {
      if (t.sistema === "esgoto" || t.sistema === "pluvial") return recusa("Esgoto não pode subir; para descer o resto do trecho use Subir/descer trecho.");
      return recusa("O desvio por " + (modo === "cima" ? "cima" : "baixo") + " vale só para água fria e quente (sistemas de pressão); o " + nomeSis(t.sistema) + " desvia pelo lado.");
    }
    var Lh = t.comprimentoH, MN = margemNo(), c = num(o.comprimento, COMP_DESLOCADO), a = num(o.afastamento, NaN);
    var padrao = Math.max(2 * (deTubo(t) / 2) + folga(), MN / (vertical ? 1 : Math.SQRT2));
    if (!isFinite(a)) a = padrao;
    if (!(a > 0)) return recusa("Informe o afastamento do desvio (maior que zero).");
    if (!(c >= MN)) return recusa("A parte deslocada tem de ter pelo menos " + cm(MN) + " cm entre os joelhos (informado " + cm(c) + " cm).");
    if (!vertical && a * Math.SQRT2 < MN - 1e-9) return recusa("Com afastamento de " + cm(a) + " cm a perna a 45° teria " + cm(a * Math.SQRT2) + " cm, menos que o mínimo entre nós (" + cm(MN) + " cm).");
    if (vertical && a < MN - 1e-9) return recusa("Com afastamento de " + cm(a) + " cm a perna a 45° teria " + cm(a * Math.SQRT2) + " cm de comprimento e " + cm(a) + " cm em planta, menos que o mínimo entre nós (" + cm(MN) + " cm).");
    /* onde, em planta: a distância do início até o CENTRO da parte deslocada */
    var sh = null;
    if (onde && onde.ponto) { sh = (onde.ponto.x - t.p1.x) * (t.p2.x - t.p1.x) / Lh + (onde.ponto.z - t.p1.z) * (t.p2.z - t.p1.z) / Lh; }
    else if (onde && onde.distancia != null) sh = num(onde.distancia, Lh / 2);
    else sh = Lh / 2;
    var avisos = [], lo = MN + c / 2 + a, hi = Lh - MN - c / 2 - a;
    if (lo > hi + 1e-9) return recusa("O desvio ocupa " + cm(MN * 2 + c + 2 * a) + " cm de tubo (2 pernas de " + cm(a) + " cm, parte deslocada de " + cm(c) + " cm e " + cm(MN) + " cm de reta em cada ponta) e o tubo " + id + " tem " + cm(Lh) + " cm em planta.");
    if (sh < lo - 1e-9 || sh > hi + 1e-9) { avisos.push("O ponto clicado ficava perto demais da ponta: o desvio foi deslocado " + cm(sh < lo ? lo - sh : sh - hi) + " cm para dentro."); sh = Math.max(lo, Math.min(hi, sh)); }
    var d0 = sh - c / 2 - a, hx = (t.p2.x - t.p1.x) / Lh, hzv = (t.p2.z - t.p1.z) / Lh, nx = -hzv, nz = hx, lado = o.lado === -1 ? -1 : 1;
    /* os vértices: [distância em planta do início, deslocamento lateral, deslocamento vertical] */
    var sg = modo === "baixo" ? -1 : 1;
    var V = [[0, 0, 0], [d0, 0, 0], [d0 + a, vertical ? 0 : a, vertical ? sg * a : 0], [d0 + a + c, vertical ? 0 : a, vertical ? sg * a : 0], [d0 + 2 * a + c, 0, 0], [Lh, 0, 0]];
    /* a cota de cada vértice: no desvio lateral o caminho é mais LONGO e a queda se reparte por ele (a declividade igual de ponta a ponta);
       no vertical, a do tubo na posição + o deslocamento */
    var comprim = [0], k;
    for (k = 1; k < V.length; k++) comprim.push(comprim[k - 1] + Math.sqrt(Math.pow(V[k][0] - V[k - 1][0], 2) + Math.pow(V[k][1] - V[k - 1][1], 2)));
    var Ltot = comprim[comprim.length - 1], pts = [];
    for (k = 0; k < V.length; k++) {
      var base = vertical ? t.p1.y + (t.p2.y - t.p1.y) * V[k][0] / Lh : t.p1.y + (t.p2.y - t.p1.y) * comprim[k] / Ltot;
      pts.push({ x: r4(t.p1.x + hx * V[k][0] + nx * V[k][1] * lado), y: r6(base + V[k][2]), z: r4(t.p1.z + hzv * V[k][0] + nz * V[k][1] * lado) });
    }
    pts[0] = { x: t.p1.x, y: t.p1.y, z: t.p1.z }; pts[5] = { x: t.p2.x, y: t.p2.y, z: t.p2.z };
    var inc = null;
    if (gravidade(t.sistema)) {
      var imin = B.declMinDn(t.sistema, t.dn), queda = t.p1.y - t.p2.y;
      inc = queda / Ltot * 100;
      if (queda <= 1e-9) return recusa("O tubo " + id + " não desce no sentido do traço: o desvio de " + nomeSis(t.sistema) + " pede declividade.");
      if (inc < imin - 1e-3) return recusa("O desvio alonga o caminho em " + cm(Ltot - Lh) + " cm e a declividade ficaria " + pct(inc) + "% (era " + pct(queda / Lh * 100) + "%), abaixo do mínimo de " + pct(imin) + "% para o DN " + t.dn + ". Use um afastamento menor ou suba o início do tubo.");
    }
    /* os 5 trechos */
    var usados = usadosDe(estado, o.ops), ops = [], ids = [], i;
    var ac = arr(estado.instalacoes.acessorios);
    if (ac.some(function (q) { return String(q.trecho) === String(t.id) || (q.novoId != null && String(q.novoId) === String(t.id)); })) return recusa("O tubo " + id + " faz parte de um registro: aplique o desvio no outro trecho.");
    for (i = 0; i < 5; i++) {
      var op = opCompleta(t, pts[i], pts[i + 1]); limparPontas(op);
      if (i === 0) herdarPonta(op, t, "p1", "p1");
      if (i === 4) herdarPonta(op, t, "p2", "p2");
      op.id = i === 0 ? t.id : novoId(usados, t.id, estado); ids.push(op.id); ops.push(op);
    }
    var novo = estadoCom(estado, ops); if (!novo) return recusa("O editor recusaria o desvio (geometria inválida).");
    var antes = contar(estado, o.avaliarFam), depois = contar(novo, o.avaliarFam);
    var dj = (depois.tipos.joelho45 || 0) - (antes.tipos.joelho45 || 0);
    if (depois.n - antes.n !== 4 || dj !== 4 || depois.livres !== antes.livres)
      return recusa("A rede deduziria " + (depois.n - antes.n) + " conexões novas (" + dj + " joelhos de 45°) em vez dos 4 joelhos de 45° do desvio: nada foi aplicado.");
    var audit = auditar(estado, novo, ids, o.avaliarFam, o);
    if (audit.falha) return recusa(audit.falha.charAt(0).toUpperCase() + audit.falha.slice(1) + " — o desvio cria esse PROIBIDO de projetista: nada foi aplicado.", avisos);
    avisos = avisos.concat(audit.avisos).concat(avisosNovos(antes.R, depois.R));
    var lbl = vertical ? "por " + (modo === "cima" ? "cima" : "baixo") + " (" + cm(a) + " cm)" : "pelo lado " + (lado === 1 ? "A" : "B") + " (" + cm(a) + " cm; Tab troca de lado)";
    return { ok: true, motivo: null, erro: null, ops: ops, avisos: avisos, ids: ids, apagados: [], estado: novo, modo: modo, afastamento: a, comprimentoDeslocado: c, joelhos: 4, declividade: inc, pontos: pts,
             rede: { antes: antes.n, depois: depois.n }, padraoAfastamento: padrao,
             mensagem: "Desvio " + lbl + " no tubo " + id + ": 4 joelhos de 45° e " + cm(c) + " cm de reta deslocada" + (inc != null ? "; declividade " + pct(inc) + "% pelo caminho mais longo (+" + cm(Ltot - Lh) + " cm)" : "") };
  }

  /* ================================================================== ALINHAR COTA
   * ids = os tubos a alinhar; ref = o tubo de referência (de água); o = { modo: "centro"|"topo"|"fundo", avaliarFam }
   * → { ok, ops, alinhados:[ids], fora:[{ id, motivo }], ... } (ok se ao menos um alinhou) */
  function alinharCota(estado, ids, ref, o) {
    o = o || {}; ref = tirarId(ref);
    var B = BI(), HS = dep("HidSubirTubo", "./hidsubirtubo.js"); if (!B || !HS) return recusa("O motor de subir/descer trecho (js/hidsubirtubo.js) não está carregado.");
    var modo = o.modo === "topo" || o.modo === "fundo" ? o.modo : "centro";
    var T0 = porIdDe(estado), R = T0[ref], mn = motivoNaoServe(R, ref); if (mn) return recusa(mn);
    if (!PRESSAO[R.sistema]) return recusa("O tubo de referência " + ref + " é de " + nomeSis(R.sistema) + ": alinhar cota vale para água (pressão); no esgoto a cota vem da declividade.");
    if (Math.abs(R.p1.y - R.p2.y) > 0.002) return recusa("O tubo de referência " + ref + " não está na horizontal (" + cm(Math.abs(R.p1.y - R.p2.y)) + " cm de diferença entre as pontas).");
    var yRef = (R.p1.y + R.p2.y) / 2, deR = deTubo(R), yTopo = yRef + deR / 2, yFundo = yRef - deR / 2;
    var lista = [], vistos = {}; arr(ids).forEach(function (i) { i = tirarId(i); if (i !== ref && !vistos[i]) { vistos[i] = 1; lista.push(i); } });
    if (!lista.length) return recusa("Selecione os tubos a alinhar e, por último, o tubo de referência.");
    var fora = [], alinhados = [], ja = [], ops = [], atual = estado, avisos = [], idsMov = [];
    lista.forEach(function (id) {
      var t = por(atual)[id];
      function f(m) { fora.push({ id: id, motivo: m }); }
      if (!T0[id]) return f("não encontrado nas instalações");
      if (gravidade(T0[id].sistema)) return f(nomeSis(T0[id].sistema) + ": a cota vem da declividade (use Subir/descer trecho)");
      if (!PRESSAO[T0[id].sistema]) return f("é de " + nomeSis(T0[id].sistema) + ": alinhar cota vale só para água");
      if (T0[id].sistema !== R.sistema) return f("é de " + nomeSis(T0[id].sistema) + " e a referência é de " + nomeSis(R.sistema));
      var m2 = motivoNaoServe(t, id); if (m2) return f(m2);
      if (t.vertical) return f("é vertical");
      if (Math.abs(t.p1.y - t.p2.y) > 0.002) return f("não está na horizontal (" + cm(Math.abs(t.p1.y - t.p2.y)) + " cm de diferença entre as pontas)");
      var y = (t.p1.y + t.p2.y) / 2, de = deTubo(t), alvo = modo === "topo" ? yTopo - de / 2 : (modo === "fundo" ? yFundo + de / 2 : yRef), dz = alvo - y;
      if (Math.abs(dz) < 0.0005) { ja.push(id); return; }   // hid:ok meio milímetro: já está na cota
      var r = HS.subirTrecho(atual, id, dz, { avaliarFam: o.avaliarFam, auditor: o.auditor });
      if (!r.ok) return f(r.erro);
      var Rn = porIdDe(r.estado)[ref];
      if (!Rn || Math.abs((Rn.p1.y + Rn.p2.y) / 2 - yRef) > 0.0005) return f("está ligado ao tubo de referência sem uma vertical no meio: o trecho todo subiria junto, inclusive a referência");
      atual = r.estado; alinhados.push(id); ops = ops.concat(r.ops); r.ids.forEach(function (x) { if (idsMov.indexOf(x) < 0) idsMov.push(x); });
      arr(r.avisos).forEach(function (x) { if (avisos.indexOf(x) < 0) avisos.push(x); });
    });
    function por(e) { return porIdDe(e); }
    if (!alinhados.length) {
      var motivo = ja.length && !fora.length ? "Os tubos já estão na cota do " + ref + "." : "Nenhum tubo pôde ser alinhado: " + fora.map(function (x) { return x.id + " (" + x.motivo + ")"; }).join("; ") + (ja.length ? "; já estavam na cota: " + ja.join(", ") : "") + ".";
      var rr = recusa(motivo, avisos); rr.fora = fora; rr.ja = ja; return rr;
    }
    /* um op por trecho (o último vale) e as ops de registro (dy) na ordem */
    var ultimo = {}; ops.forEach(function (op, i) { if (op.op === "trecho") ultimo[op.id] = i; });
    ops = ops.filter(function (op, i) { return op.op !== "trecho" || ultimo[op.id] === i; });
    var nov = estadoCom(estado, ops.filter(function (x) { return x.op === "trecho"; }));
    return { ok: true, motivo: null, erro: null, ops: ops, avisos: avisos, ids: idsMov, apagados: [], estado: atual, alinhados: alinhados, fora: fora, ja: ja, modo: modo, cota: yRef,
             mensagem: "Alinhou " + alinhados.length + (alinhados.length === 1 ? " tubo" : " tubos") + " na cota " + (modo === "centro" ? "do eixo" : modo === "topo" ? "do topo" : "do fundo") + " do " + ref + " (" + String(r4(modo === "topo" ? yTopo : modo === "fundo" ? yFundo : yRef)).replace(".", ",") + " m; as verticais ligadas esticaram ou encolheram)" +
               (fora.length ? "; ficaram de fora: " + fora.map(function (x) { return x.id + " (" + x.motivo + ")"; }).join("; ") : "") + (ja.length ? "; já estavam na cota: " + ja.join(", ") : "") };
  }

  /* ================================================================== PONTO DE INSPEÇÃO (tê de inspeção)
   * Só vale se a peça EXISTE no catálogo do material e do DN (BimInst.pecaLinhaExiste: ficha de cotas, SINAPI ou referência de mercado) —
   * a peça é a de sempre, a "peça em linha" do nó. */
  function inspecao(estado, id, onde, o) {
    o = o || {}; id = tirarId(id);
    var B = BI(); if (!B) return recusa("O motor das instalações não está carregado.");
    var t = porIdDe(estado)[id], mn = motivoNaoServe(t, id); if (mn) return recusa(mn);
    if (t.sistema !== "esgoto") return recusa("O ponto de inspeção vale para o esgoto (NBR 8160): o tubo " + id + " é de " + nomeSis(t.sistema) + ".");
    if (t.vertical || !(t.comprimentoH > 0.05)) return recusa("O tubo " + id + " é vertical: a inspeção entra no tubo deitado.");
    if (!B.pecaLinhaExiste || !B.pecaLinhaExiste("te_inspecao", t.material, t.dn))
      return recusa("Não há tê de inspeção de " + ((B.MATERIAIS[t.material] || {}).nome || t.material) + " DN " + t.dn + " no catálogo dos fabricantes (existe nos DN 75, 100 e 150 de PVC esgoto): troque o DN ou use uma caixa de inspeção.");
    var minimo = num(o.minimo, 2 * margemNo()), r = dividir(estado, id, onde, { avaliarFam: o.avaliarFam, semMarca: true, minimo: minimo });
    if (!r.ok) return r;
    var oA = r.ops[0]; oA.pecaFim = "te_inspecao";
    var novo = estadoCom(estado, r.ops); if (!novo) return recusa("O editor recusaria a inspeção (geometria inválida).");
    var antes = contar(estado, o.avaliarFam), depois = contar(novo, o.avaliarFam), cx = conexoesEm(depois.R, r.ponto, (B.TOL || 0.02) * 1.5).filter(function (c) { return c.tipo === "te_inspecao"; });
    if (!cx.length) return recusa("A rede não montou o tê de inspeção no nó (" + (conexoesEm(depois.R, r.ponto, (B.TOL || 0.02) * 1.5).map(function (c) { return c.tipo; }).join(", ") || "nenhuma conexão") + "): nada foi inserido.");
    if (depois.n > antes.n + 1) return recusa("A inspeção criaria mais de uma conexão (" + antes.n + " → " + depois.n + "): nada foi inserido.");
    return { ok: true, motivo: null, erro: null, ops: r.ops, avisos: avisosNovos(antes.R, depois.R), ids: r.ids, apagados: [], estado: novo, ponto: r.ponto, conexao: "te_inspecao", rede: { antes: antes.n, depois: depois.n },
             mensagem: "Tê de inspeção DN " + t.dn + " no tubo " + id + ", a " + cm(Math.sqrt(Math.pow(r.ponto.x - t.p1.x, 2) + Math.pow(r.ponto.y - t.p1.y, 2) + Math.pow(r.ponto.z - t.p1.z, 2))) + " cm do início (a peça do catálogo, no orçamento)" };
  }

  /* ================================================================== APAGAR O CAMINHO ENTRE DUAS PEÇAS (26/12/2026, B6)
   * Duas peças escolhidas (aparelho, caixa/ralo, conexão ou tubo): sai, em cada sistema em que as duas estão ligadas, o trajeto mais curto de tubos entre elas.
   * O que o trajeto não usa fica: o tubo que passa por um tê é encurtado, não apagado. Nada além do caminho some e nada se religa por conta
   * própria. o = { avaliarFam, nome(id) → texto para o recado }. */
  function apagarCaminho(estado, uidA, uidB, o) {
    o = o || {}; var A = tirarId(uidA), Bq = tirarId(uidB), B = BI();
    if (!B) return recusa("O motor das instalações não está carregado.");
    if (!A || !Bq || A === Bq) return recusa("Escolha duas peças diferentes (Ctrl+clique soma).");
    var TOL = B.TOL || 0.02, T = trechosDe(estado), R = B.rede(estado, o.avaliarFam), ins = (estado && estado.instalacoes) || {};
    var nome = function (id) { return o.nome ? o.nome(id) : id; };
    var acess = {}; arr(ins.acessorios).forEach(function (a) { acess[a.id] = 1; }); arr(R.acessorios).forEach(function (a) { acess[a.id] = 1; });
    var sistemas = {}; T.forEach(function (t) { (sistemas[t.sistema] = sistemas[t.sistema] || []).push(t); });
    var ops = [], saem = [], apagados = [], tocados = [], textos = [], avisos = [], achou = false, temA = false, temB = false, usados = {};
    var proj = function (t, P) { var v = { x: t.p2.x - t.p1.x, y: t.p2.y - t.p1.y, z: t.p2.z - t.p1.z }, L2 = v.x * v.x + v.y * v.y + v.z * v.z;
      var s = L2 > 0 ? Math.max(0, Math.min(1, ((P.x - t.p1.x) * v.x + (P.y - t.p1.y) * v.y + (P.z - t.p1.z) * v.z) / L2)) : 0;
      return { s: s, L: Math.sqrt(L2), d: d3(P, { x: t.p1.x + v.x * s, y: t.p1.y + v.y * s, z: t.p1.z + v.z * s }) }; };
    var em = function (t, s) { return { x: r4(t.p1.x + (t.p2.x - t.p1.x) * s), y: r6(t.p1.y + (t.p2.y - t.p1.y) * s), z: r4(t.p1.z + (t.p2.z - t.p1.z) * s) }; };
    Object.keys(sistemas).forEach(function (sis) {
      var lista = sistemas[sis], nos = [], arestas = [], rot = {}, porT = {}, doT = {};
      var no = function (P) { for (var i = 0; i < nos.length; i++) if (d3(nos[i], P) <= TOL + 0.001) return i; nos.push({ x: P.x, y: P.y, z: P.z }); return nos.length - 1; };   // hid:ok 1 mm de folga numérica
      var ids = {}; lista.forEach(function (t) { ids[t.id] = t; });
      var lig = arr(R.ligacoes).filter(function (l) { return ids[l.trecho]; });
      lista.forEach(function (t) {
        var cortes = [0, 1];
        var corta = function (P) { var q = proj(t, P); if (q.d <= TOL && q.s * q.L > TOL && (1 - q.s) * q.L > TOL) cortes.push(q.s); };
        lista.forEach(function (u) { if (u !== t) { corta(u.p1); corta(u.p2); } });
        lig.forEach(function (l) { if (l.trecho === t.id && l.y != null) corta(l); });
        cortes.sort(function (a, b) { return a - b; });
        var L = d3(t.p1, t.p2), ant = 0; porT[t.id] = [];
        cortes.slice(1).forEach(function (s) {
          if ((s - ant) * L <= TOL) return;
          var e = { t: t, s0: ant, s1: s, a: no(em(t, ant)), b: no(em(t, s)), len: (s - ant) * L };
          arestas.push(e); porT[t.id].push(e); ant = s;
        });
      });
      var marca = function (n, chave) { (rot[chave] = rot[chave] || {})[n] = 1; };
      var perto = function (tid, P, max) { var m = null, dm = max; arr(porT[tid]).forEach(function (e) { [e.a, e.b].forEach(function (n) { var d = d3(nos[n], P); if (d < dm) { dm = d; m = n; } }); }); return m; };
      lig.forEach(function (l) {
        var k = l.tipo === "peca" ? l.alvo : l.famInst; if (k == null) return;
        var n = l.y != null ? perto(l.trecho, l, 1e9) : null; if (n != null) marca(n, String(k));
      });
      arr(R.conexoes).forEach(function (c) { if (c.sistema !== sis) return; arestas.forEach(function (e) { [e.a, e.b].forEach(function (n) { if (d3(nos[n], c) <= 0.05) marca(n, String(c.id)); }); }); });   // hid:ok 5 cm: o nó da conexão
      lista.forEach(function (t) { arr(porT[t.id]).forEach(function (e) { marca(e.a, String(t.id)); marca(e.b, String(t.id)); }); });
      var de = Object.keys(rot[A] || {}).map(Number), ate = rot[Bq] || {};
      if (de.length) temA = true; if (Object.keys(ate).length) temB = true;
      if (!de.length || !Object.keys(ate).length) return;
      /* menor caminho (comprimento); dentro de uma mesma peça (caixa, aparelho, registro) anda-se de graça */
      var viz = nos.map(function () { return []; });
      arestas.forEach(function (e) { viz[e.a].push({ n: e.b, e: e, len: e.len }); viz[e.b].push({ n: e.a, e: e, len: e.len }); });
      Object.keys(rot).forEach(function (k) { if (ids[k]) return; var l = Object.keys(rot[k]).map(Number); l.forEach(function (x) { l.forEach(function (y) { if (x !== y) viz[x].push({ n: y, e: null, len: 0 }); }); }); });
      var dist = {}, veio = {}, fila = [], fim = null;
      de.forEach(function (n) { dist[n] = 0; fila.push(n); });
      while (fila.length) {
        fila.sort(function (x, y) { return dist[x] - dist[y]; });
        var n = fila.shift(); if (ate[n]) { fim = n; break; }
        viz[n].forEach(function (v) { var d = dist[n] + v.len; if (dist[v.n] == null || d < dist[v.n] - 1e-9) { dist[v.n] = d; veio[v.n] = { de: n, e: v.e }; if (fila.indexOf(v.n) < 0) fila.push(v.n); } });
      }
      if (fim == null) return;
      var sai = [];
      for (var k = fim; veio[k]; k = veio[k].de) if (veio[k].e) sai.push(veio[k].e);
      [A, Bq].forEach(function (id) { arr(porT[id]).forEach(function (e) { if (sai.indexOf(e) < 0) sai.push(e); }); });   /* o tubo escolhido sai inteiro */
      if (!sai.length) return;
      achou = true;
      var fora = function (e) { return sai.indexOf(e) >= 0; };
      sai.forEach(function (e) { doT[e.t.id] = 1; saem.push({ op: "trecho", id: "sai-" + saem.length, sistema: sis, material: e.t.material, dn: e.t.dn, p1: em(e.t, e.s0), p2: em(e.t, e.s1) }); });   /* só para a prévia */
      /* o que sobra de cada tubo mexido: os pedaços seguidos fora do trajeto ficam como estão (nada some além do caminho) */
      var metros = 0, n2 = 0, restos = [];
      Object.keys(doT).forEach(function (tid) {
        var t = ids[tid], pedacos = [], atual = null;
        porT[tid].forEach(function (e) { if (fora(e)) { atual = null; return; } if (!atual) pedacos.push(atual = []); atual.push(e); });
        restos.push({ t: t, fica: pedacos });
      });
      restos.forEach(function (r) {
        var t = r.t, L = d3(t.p1, t.p2), fica = r.fica, sobra = fica.reduce(function (s, p) { return s + p.reduce(function (q, e) { return q + e.len; }, 0); }, 0);
        metros += L - sobra; n2++;
        if (!fica.length) { ops.push({ op: "apagar", id: t.id }); apagados.push(t.id); return; }
        tocados.push(t.id);
        fica.forEach(function (p, i) {
          var q = B.opDoTrecho(t), s0 = p[0].s0, s1 = p[p.length - 1].s1;
          if (i > 0) q.id = novoId(usados, String(t.id), estado);
          q.p1 = em(t, s0); q.p2 = em(t, s1);
          if (s0 > 0) delete q.pecaIni; if (s1 < 1) delete q.pecaFim;
          ops.push(q);
        });
      });
      textos.push(nomeSis(sis) + ": " + n2 + (n2 > 1 ? " trechos" : " trecho") + ", " + (Math.round(metros * 100) / 100).toFixed(2).replace(".", ",") + " m");
      /* quem perde a ligação neste sistema (aparelho ou caixa que não é nenhuma das duas escolhidas) */
      var vivo = function (x) { return arestas.some(function (e) { return !fora(e) && (e.a === x || e.b === x); }); };
      Object.keys(rot).forEach(function (k) {
        if (ids[k] || k === A || k === Bq || acess[k] || arr(R.conexoes).some(function (c) { return String(c.id) === k; })) return;
        var l = Object.keys(rot[k]).map(Number);
        if (l.some(function (x) { return sai.some(function (e) { return e.a === x || e.b === x; }); }) && !l.some(vivo)) avisos.push(nome(k) + " fica sem a ligação de " + nomeSis(sis) + ".");
      });
    });
    if (!achou) return recusa(!temA || !temB ? "Uma das duas peças não tem tubo ligado: não há caminho para apagar." : "Não há caminho de tubos entre as duas peças escolhidas.");
    return { ok: true, ops: ops, saem: saem, apagados: apagados, tocados: tocados, ids: apagados.concat(tocados), textos: textos, avisos: avisos, motivo: "", mensagem: "Sai o caminho: " + textos.join("; ") + "." };
  }

  /* APAGAR E RELIGAR (26/12/2026): o trecho do MEIO entre dois tubos (chanfro, desvio) sai e os dois de fora são prolongados até o cruzamento, num lote só.
     uid = o trecho do meio ou um joelho dele. DN e material de ninguém mudam; a conexão do cruzamento é a que a rede deduz. No esgoto e no pluvial o tubo de
     baixo mantém o caimento; o de cima só se ajusta enquanto ficar na mínima, e em planta não se muda mais de 60° de uma vez (só há peça de até 45°, NBR 8160). */
  function religar(estado, uid, o) {
    o = o || {}; var B = BI(), id = tirarId(uid);
    if (!B) return recusa("O motor das instalações não está carregado.");
    var T = trechosDe(estado), ins = (estado && estado.instalacoes) || {}, R = B.rede(estado, o.avaliarFam), TOL = (B.TOL || 0.02) + 0.001, porId = {};   // hid:ok 1 mm
    T.forEach(function (t) { porId[t.id] = t; });
    var NAO_HA = "Este trecho não está entre dois tubos: não há o que religar (use Delete).", TRES = "Há um tê com os três ramais ligados numa ponta: apague o ramal antes de religar.";
    var num = function (v, c) { return String((Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c)).replace(".", ","); };
    var vizinhos = function (t, P) { return T.filter(function (u) { return u.id !== t.id && u.sistema === t.sistema && (d3(u.p1, P) <= TOL || d3(u.p2, P) <= TOL); }); };
    var outra = function (t, P) { return d3(t.p1, P) <= d3(t.p2, P) ? "p2" : "p1"; };   /* a ponta de t do outro lado de P */
    var M = porId[id];
    if (!M) {
      var cx = arr(R.conexoes).filter(function (c) { return String(c.id) === id; })[0];
      if (!cx) return recusa("Selecione o trecho do meio (ou um joelho dele).");
      var ramos = arr(cx.ramos).filter(function (r) { return porId[r]; });
      if (ramos.length > 2) return recusa("O tê tem os três ramais ligados: apague o ramal antes de religar.");
      var cand = ramos.map(function (r) { return porId[r]; }).filter(function (t) {
        var longe = d3(t.p1, cx) >= d3(t.p2, cx) ? t.p1 : t.p2; return vizinhos(t, longe).length === 1;
      }).sort(function (a, b) { return d3(a.p1, a.p2) - d3(b.p1, b.p2); });
      if (ramos.length < 2 || !cand.length) return recusa("Este joelho já é o encontro dos dois tubos: não há trecho do meio para tirar (o Delete apaga o joelho).");
      M = cand[0];
    }
    /* a cadeia para cada lado: até 3 tubos em sequência por ligações de dois */
    var cadeia = function (ponta) {
      var out = [], t = M, P = M[ponta], n = 0;
      while (n++ < 3) {
        var v = vizinhos(t, P); if (v.length !== 1) { out.fim = v.length; break; }
        var k = outra(v[0], P); out.push({ t: v[0], perto: k === "p1" ? "p2" : "p1" }); t = v[0]; P = v[0][k];
      }
      return out;
    };
    var LA = cadeia("p1"), LB = cadeia("p2");
    if (!LA.length || !LB.length) return recusa((!LA.length && LA.fim > 1) || (!LB.length && LB.fim > 1) ? TRES : NAO_HA);
    var dirPara = function (q) { var a = q.t[q.perto === "p1" ? "p2" : "p1"], b = q.t[q.perto]; var v = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z }, L = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z) || 1; return { x: v.x / L, y: v.y / L, z: v.z / L }; };   /* do longe para o perto */
    var esc = function (a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; };
    var vet = function (a, b) { var x = a.y * b.z - a.z * b.y, y = a.z * b.x - a.x * b.z, z = a.x * b.y - a.y * b.x; return Math.sqrt(x * x + y * y + z * z); };
    var fora = function (q) { return q.t[q.perto === "p1" ? "p2" : "p1"]; };
    var alinhados = function (qa, qb) {
      var dA = dirPara(qa), dB = dirPara(qb), a = fora(qa), b = fora(qb), w = { x: b.x - a.x, y: b.y - a.y, z: b.z - a.z };
      return vet(dA, dB) < 0.002 && esc(dA, dB) < 0 && vet(w, dA) <= 0.005;   // hid:ok 0,1° e 5 mm: a mesma reta
    };
    var A = LA[0], Bq = LB[0], sai = [M];
    /* DESVIO: três trechos (45° + reta paralela + 45°) entre dois tubos alinhados, com qualquer um dos três escolhido → os de fora viram um só */
    if (!alinhados(A, Bq)) {
      [[1, 1], [2, 0], [0, 2]].some(function (p) {
        var qa = LA[p[0]], qb = LB[p[1]]; if (!qa || !qb || !alinhados(qa, qb)) return false;
        var tira = [M].concat(LA.slice(0, p[0]).map(function (q) { return q.t; }), LB.slice(0, p[1]).map(function (q) { return q.t; }));
        var d = dirPara(qa), incl = tira.map(function (t) { var v = { x: t.p2.x - t.p1.x, y: t.p2.y - t.p1.y, z: t.p2.z - t.p1.z }; return Math.acos(Math.min(1, Math.abs(esc(v, d)) / (Math.sqrt(esc(v, v)) || 1))) * 180 / Math.PI; });
        if (incl.filter(function (g) { return Math.abs(g - 45) <= 3; }).length !== 2 || incl.filter(function (g) { return g <= 3; }).length !== 1) return false;   // hid:ok graus
        A = qa; Bq = qb; sai = tira; return true;
      });
    }
    var ta = A.t, tb = Bq.t;
    if (ta.id === tb.id || sai.indexOf(ta) >= 0 || sai.indexOf(tb) >= 0) return recusa(NAO_HA);
    if (ta.material !== tb.material) return recusa("Os dois tubos são de materiais diferentes: não há peça para juntar.");
    var ids = {}; sai.forEach(function (t) { ids[t.id] = 1; });
    if (arr(ins.acessorios).some(function (a) { return ids[a.trecho]; })) return recusa("Há registro ou acessório no trecho que sairia: tire-o antes.");
    if (arr(R.ligacoes).some(function (l) { return ids[l.trecho]; })) return recusa("O trecho que sairia alimenta um ponto de aparelho ou peça.");
    var noMeio = function (t, P) { var v = { x: t.p2.x - t.p1.x, y: t.p2.y - t.p1.y, z: t.p2.z - t.p1.z }, L2 = esc(v, v), s = L2 > 0 ? ((P.x - t.p1.x) * v.x + (P.y - t.p1.y) * v.y + (P.z - t.p1.z) * v.z) / L2 : 0, L = Math.sqrt(L2);
      return s * L > TOL && (1 - s) * L > TOL && d3(P, { x: t.p1.x + v.x * s, y: t.p1.y + v.y * s, z: t.p1.z + v.z * s }) <= TOL; };
    if (T.some(function (u) { return !ids[u.id] && sai.some(function (t) { return u.sistema === t.sistema && (noMeio(t, u.p1) || noMeio(t, u.p2)); }); })) return recusa("Há um ramal ligado no trecho que sairia: apague o ramal antes.");
    var dA = dirPara(A), dB = dirPara(Bq), aF = fora(A), bF = fora(Bq), aN = ta[A.perto], bN = tb[Bq.perto];
    var grav = ta.sistema === "esgoto" || ta.sistema === "pluvial", deitado = Math.abs(dA.y) < 0.2 && Math.abs(dB.y) < 0.2;
    var ops = sai.map(function (t) { return { op: "apagar", id: t.id }; }), J = null, umSo = false, notas = [];
    var caimento = function (cima, baixo) { var h = Math.hypot(baixo.x - cima.x, baixo.z - cima.z); return h > 1e-6 ? (cima.y - baixo.y) / h * 100 : null; };
    var minimo = function (t) { return B.inclinacaoMinima(t.sistema, t.dn); };
    var poe = function (q, P) { var op = B.opDoTrecho(q.t); op[q.perto] = { x: r4(P.x), y: r6(P.y), z: r4(P.z) }; delete op[q.perto === "p1" ? "pecaIni" : "pecaFim"]; return op; };
    if (vet(dA, dB) < 0.002) {   // hid:ok 0,1°: paralelos
      if (!alinhados(A, Bq)) return recusa("Os dois tubos são paralelos e não alinhados: não há cruzamento para religar.");
      if (Math.abs(ta.dn - tb.dn) <= 0.5) {
        umSo = true;
        if (grav && deitado) { var i1 = caimento(aF.y >= bF.y ? aF : bF, aF.y >= bF.y ? bF : aF); if (i1 != null && B.abaixoDaMinima(ta.sistema, ta.dn, i1)) return recusa("Num tubo só o caimento ficaria em " + num(i1, 1) + " % (mínimo " + num(minimo(ta), 1) + " % no DN " + ta.dn + "): não religo."); }
        ops.push(poe(A, bF)); ops.push({ op: "apagar", id: tb.id });
        J = null;
      } else { J = bN; ops.push(poe(A, bN)); }
    } else {
      var w = { x: aF.x - bF.x, y: aF.y - bF.y, z: aF.z - bF.z }, sA, sB;
      if (grav && deitado) {   /* o cruzamento em PLANTA; a cota sai do tubo de baixo */
        var den = dA.x * dB.z - dA.z * dB.x; if (Math.abs(den) < 1e-6) return recusa("Os dois tubos não se cruzam em planta: não há como religar.");
        sA = ((bF.x - aF.x) * dB.z - (bF.z - aF.z) * dB.x) / den; sB = ((bF.x - aF.x) * dA.z - (bF.z - aF.z) * dA.x) / den;
      } else {
        var c = esc(dA, dB), d0 = esc(dA, w), e0 = esc(dB, w), n = 1 - c * c;
        sA = (c * e0 - d0) / n; sB = (e0 - c * d0) / n;
        var folga2 = d3({ x: aF.x + dA.x * sA, y: aF.y + dA.y * sA, z: aF.z + dA.z * sA }, { x: bF.x + dB.x * sB, y: bF.y + dB.y * sB, z: bF.z + dB.z * sB });
        if (folga2 > 0.005) return recusa("Os eixos dos dois tubos não se cruzam (passam a " + num(folga2 * 100, 1) + " cm um do outro): não há como religar.");   // hid:ok 5 mm
      }
      if (sA < MIN_DIVISAO || sB < MIN_DIVISAO) return recusa("O cruzamento fica para trás de um dos tubos: não há como religar.");
      var JA = { x: aF.x + dA.x * sA, y: aF.y + dA.y * sA, z: aF.z + dA.z * sA }, JB = { x: bF.x + dB.x * sB, y: bF.y + dB.y * sB, z: bF.z + dB.z * sB };
      if (grav && deitado) {
        var aCima = aN.y >= bN.y, cima = aCima ? A : Bq, baixoJ = aCima ? JB : JA, cimaF = fora(cima);
        J = { x: baixoJ.x, y: baixoJ.y, z: baixoJ.z };
        var iNovo = caimento(cimaF, J), iVelho = caimento(cimaF, cima.t[cima.perto]);
        if (iNovo == null || B.abaixoDaMinima(cima.t.sistema, cima.t.dn, iNovo)) return recusa("O caimento do tubo de cima cairia para " + num(iNovo || 0, 1) + " % (mínimo " + num(minimo(cima.t), 1) + " % no DN " + cima.t.dn + "): não religo.");
        if (iVelho != null && Math.abs(iNovo - iVelho) > 0.05) notas.push("o caimento do tubo de cima passa de " + num(iVelho, 2) + " % para " + num(iNovo, 2) + " %");   // hid:ok % : só diz o que mudou
        var u1 = Math.hypot(J.x - cimaF.x, J.z - cimaF.z) || 1, bxF = fora(aCima ? Bq : A), u2 = Math.hypot(bxF.x - J.x, bxF.z - J.z) || 1;
        var cosP = ((J.x - cimaF.x) * (bxF.x - J.x) + (J.z - cimaF.z) * (bxF.z - J.z)) / (u1 * u2);
        if (cosP < 0.5) return recusa("No horizontal o " + (ta.sistema === "pluvial" ? "pluvial" : "esgoto") + " só muda de direção com peça de até 45° (NBR 8160); o cruzamento pediria " + Math.round(Math.acos(Math.max(-1, cosP)) * 180 / Math.PI) + "°: não religo.");
      } else J = JA;
      ops.push(poe(A, J)); ops.push(poe(Bq, J));
    }
    /* a prova: a rede do resultado tem de saber fazer a junta */
    var novo = estadoCom(estado, ops); if (!novo) return recusa("O editor não aceita este religamento.");
    var R2 = B.rede(novo, o.avaliarFam), perto = function (q) { return J && d3(q, J) <= 0.06; };   // hid:ok 6 cm
    var antes = {}; arr(R.avisos).forEach(function (a) { antes[a.texto] = 1; });
    var novos = arr(R2.avisos).filter(function (a) { return !antes[a.texto] && (perto(a) || (!J && ids[a.trecho] == null && (a.trecho === ta.id))); });
    var nJ = J ? arr(R2.conexoes).filter(function (c) { return perto(c) && c.sistema === ta.sistema; }) : [];
    if (J && (!nJ.length || novos.length)) return recusa(novos.length ? "Não há peça para este encontro: " + novos[0].texto + "." : "Não há peça para este encontro de tubos: não religo.");
    var nomes = nJ.filter(function (c) { return c.juntaDe == null; }).map(function (c) { return String(c.nome || c.tipo); });
    var msg = "Religado: " + (sai.length > 1 ? "saem " + sai.length + " trechos" : "sai o trecho do meio") + (umSo ? " e os dois de fora viram um tubo só" : (nomes.length ? " e entra " + nomes.join(" + ") : "")) + (notas.length ? " (" + notas.join("; ") + ")" : "") + ".";
    return { ok: true, ops: ops, apagados: sai.map(function (t) { return t.id; }).concat(umSo ? [tb.id] : []), ids: [ta.id].concat(umSo ? [] : [tb.id]), J: J, umSo: umSo, conexoes: nomes, avisos: notas, motivo: "", mensagem: msg };
  }

  var HidEditar = { VERSAO: 1, COMP_DESLOCADO: COMP_DESLOCADO, MIN_DIVISAO: MIN_DIVISAO, dividir: dividir, unir: unir, estender: estender, unirConexao: unirConexao, apagarCaminho: apagarCaminho, religar: religar, desvio: desvio, alinharCota: alinharCota, inspecao: inspecao,
                    _int: { estadoCom: estadoCom, contar: contar, opCompleta: opCompleta, partir: partir, deTubo: deTubo, localizar: localizar, afastamentoPadrao: function (t) { return Math.max(deTubo(t) + folga(), margemNo() / Math.SQRT2); } } };
  global.HidEditar = HidEditar;
  if (typeof module !== "undefined" && module.exports) module.exports = HidEditar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
