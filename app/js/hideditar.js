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

  var HidEditar = { VERSAO: 1, COMP_DESLOCADO: COMP_DESLOCADO, MIN_DIVISAO: MIN_DIVISAO, dividir: dividir, unir: unir, estender: estender, desvio: desvio, alinharCota: alinharCota, inspecao: inspecao,
                    _int: { estadoCom: estadoCom, contar: contar, opCompleta: opCompleta, partir: partir, deTubo: deTubo, localizar: localizar, afastamentoPadrao: function (t) { return Math.max(deTubo(t) + folga(), margemNo() / Math.SQRT2); } } };
  global.HidEditar = HidEditar;
  if (typeof module !== "undefined" && module.exports) module.exports = HidEditar;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
