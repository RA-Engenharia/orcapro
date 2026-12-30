/* =====================================================================
 * biminstarr.js — ARRASTAR O TUBO COM A REDE ACOMPANHANDO (pedido do Rogério, 18/10/2026).
 *
 * "Clicar no tubo e poder arrastar ele para o lado; todas as peças conectadas nele já vêm arrastadas,
 *  parametrizadas. Se ele tiver inclinação, já ajusta o restante, com os parâmetros corretos, para não perder nada
 *  de posicionamento do restante."
 *
 * MOTOR PURO (ES5, Node-testável):
 *   BimInstArr.arrastar(estado, avaliarFam, alvos, d, opts) → { ok, erro, ops[], avisos[], conflitos[], corrigir[],
 *        confirmar, curtos[], quebras[], trocas[], mudaram[], pontes[] }
 *     alvos = uids/ids de TRECHOS (arrasta paralelo), CONEXÕES (cx…, move o nó) e PEÇAS (caixa: anda junto);
 *     d = {x, y, z} (m) — planta/3D: y = 0; corte: o deslocamento no plano do corte;
 *     opts.ponta = "p1"|"p2" (um trecho só): arrastar a PONTA estica/encurta só aquele trecho (no eixo dele);
 *     opts.inclinacao = "manter" (padrão) | "aceitar" (só a mínima do DN) | "mudarSaida" (a saída fixa desce junto);
 *     opts.confirmar = true aplica mesmo com tubo curto ou ligação desfeita (a tela pergunta antes);
 *     opts.manterAngulos = true (o arraste da TELA, 19/12/2026): a regra da referência — ver "MANTER OS ÂNGULOS" abaixo.
 *   Regras (o padrão dos programas BIM de mercado):
 *     · o trecho arrastado anda PARALELO a si mesmo; a ponta presa (louça, caixa não selecionada, espera que continua
 *       fora do modelo) fica — o trecho gira em torno dela; a ponta no MEIO de outro tubo DESLIZA nele;
 *     · o VIZINHO ligado na ponta: paralelo ao movimento → ESTICA/ENCURTA (mesma direção); de lado → GIRA em torno da
 *       outra ponta (a conexão é trocada: 90° → 45°, com aviso); ponta solta do outro lado → anda junto; tubo VERTICAL
 *       (descida da louça, tubo de queda) arrastado de lado → fica de pé e ganha uma PERNA horizontal (joelhos novos);
 *     · ramal que chega no MEIO do tubo arrastado anda com ele (o tê/junção vai junto) e o ramal estica;
 *     · louças e peças NÃO selecionadas não se movem;
 *     · ESGOTO/PLUVIAL: o trecho arrastado mantém a inclinação; o vizinho que esticou mantém a DELE (nunca abaixo da
 *       mínima do DN) e a jusante inteira DESCE o que for preciso (o ramal que chega só ganha queda; o tubo vertical
 *       absorve). Se a descida bate numa saída FIXA (espera que continua fora, caixa, ponto de louça), nada é
 *       aplicado: volta o CONFLITO com as opções do Corrigir (aceitar a inclinação menor dentro da mínima, descer a
 *       cota de saída, rota alternativa pelo traçado automático);
 *     · tubo que fica mais CURTO que as bolsas das conexões, ou ligação que se desfaz → pede confirmação;
 *     · todas as ops num lote (a tela grava como UMA op: um Ctrl+Z desfaz o arraste inteiro).
 *   BimInstArr.encaixe(estado, alvos, d, opts) → { d, guia, distParede } — o encaixe magnético do arraste: alinha o
 *     eixo com outro tubo paralelo, encosta na face da parede (DE/2), no eixo da parede (embutido) e nos eixos da
 *     grade; devolve também a distância à face da parede mais perto (a cota temporária).
 *
 * A TELA (só no navegador, abaixo): o arraste no 3D (js/bim.js), na planta e no corte (js/bimselecao.js) e pela alça
 * do meio do tubo (js/biminstcon.js); prévia azul, cota temporária com a distância (digitável), Corrigir e
 * confirmação; Esc cancela.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HG() { return dep("HidGeo", "./biminstgeo.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function txt(v) { return v == null ? "" : String(v); }
  function cp(p) { return { x: p.x, y: p.y, z: p.z }; }
  function r4p(p) { return { x: r4(p.x), y: r4(p.y), z: r4(p.z) }; }
  function add(a, b) { return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z }; }
  function sub(a, b) { return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }; }
  function mul(a, s) { return { x: a.x * s, y: a.y * s, z: a.z * s }; }
  function dot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  function dist(a, b) { return len(sub(a, b)); }
  function hlen(a, b) { return Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.z - a.z, 2)); }
  function unit(a, b) { var v = sub(b, a), L = len(v) || 1; return mul(v, 1 / L); }
  function igual(a, b) { return dist(a, b) <= 1e-6; }
  function fmt(v, c) { return (Math.round(v * Math.pow(10, c == null ? 2 : c)) / Math.pow(10, c == null ? 2 : c)).toFixed(c == null ? 2 : c).replace(".", ","); }
  var ZERO = { x: 0, y: 0, z: 0 };
  /* as caixas do catálogo que são FAMÍLIA (gordura, inspeção, sifonada, areia — js/hidfamilias.js): arrastam com a rede, como a caixa-peça */
  var FAM_CAIXA = /^hid-caixa-/;
  function ehCaixaFam(uid) {
    var s = String(uid || ""); if (!/^edit:/.test(s) || !global.BIM || !global.BIM.editarEstado) return false;
    var e = null; try { e = global.BIM.editarEstado(); } catch (x) { e = null; }
    var id = s.slice(5); return !!(e && e.estado && arr(e.estado.familias).some(function (f) { return f && String(f.id) === id && FAM_CAIXA.test(String(f.famId || "")); }));
  }
  /* PONTO ELÉTRICO (28/12/2026, Rogério: "se eu quiser arrastar, vai arrastar tudo"): tomada, interruptor, luminária, quadro e ponto de força são
     famílias; arrastam como a caixa-família, levando a caixa de embutir e o eletroduto */
  function ehPontoEle(famId) {
    var ES = global.EleSimbolos; if (!ES && typeof require === "function") { try { ES = require("./elesimbolos.js"); } catch (e) { ES = null; } }
    var t = ES ? ES.tipoDe(famId) : ""; return !!t && t !== "passagem";
  }
  function ehPontoFam(uid) {
    var s = String(uid || ""); if (!/^edit:/.test(s) || !global.BIM || !global.BIM.editarEstado) return false;
    var e = null; try { e = global.BIM.editarEstado(); } catch (x) { e = null; }
    var id = s.slice(5); return !!(e && e.estado && arr(e.estado.familias).some(function (f) { return f && String(f.id) === id && ehPontoEle(f.famId); }));
  }
  /* parâmetro do ponto q no INTERIOR do segmento a–b (longe das pontas) a menos de tol do eixo; senão null */
  function interior(q, a, b, tol) {
    var ab = sub(b, a), L2 = dot(ab, ab); if (!(L2 > 1e-12)) return null;
    var s = dot(sub(q, a), ab) / L2, L = Math.sqrt(L2);
    if (s * L <= tol || (1 - s) * L <= tol) return null;
    return dist(add(a, mul(ab, s)), q) <= tol ? s : null;
  }
  /* campos da instância que a op "trecho" (recriar) não pode perder */
  var EXTRAS = ["juntaIni", "juntaFim", "juntaMotivo", "emenda", "comentarios", "faseCriada", "faseDemolida"];
  function opTrecho(I, t, p1, p2) {
    var o = I.opDoTrecho(t); o.p1 = r4p(p1); o.p2 = r4p(p2);
    EXTRAS.forEach(function (k) { if (t[k] != null && t[k] !== "") o[k] = t[k]; });
    return o;
  }
  function opPeca(p, y) {
    var o = { op: "peca", id: p.id, peca: p.peca, sistema: p.sistema, material: p.material, dn: p.dn, x: p.x, y: r4(y), z: p.z, rotY: p.rotY || 0 };
    /* ⚠ a op "peca" SUBSTITUI a peça inteira: campo que não vai aqui se perde. Sem tipoCaixa/tampa/nome/nivelId, arrastar a caixa Tigre CI-01 a devolvia de alvenaria, sem nome e fora do pavimento (30/12/2026) */
    ["prof", "alturaPiso", "saidaGirada", "rebaixo", "tipoCaixa", "tampa", "nome", "nivelId", "aplicacao", "capacidade", "aquecimento", "comentarios", "faseCriada", "faseDemolida"].forEach(function (k) { if (p[k] != null && p[k] !== "") o[k] = p[k]; });
    return o;
  }
  /* o que a ponta da conexão "come" do tubo (mm → m) e a bolsa do tubo: o tubo é CURTO se o que sobra livre entre as
     duas conexões não enche uma bolsa (js/biminstgeo.js; sem ele, a proporção do DN) */
  function zConexao(c, dn) {
    var H = HG(), mm = null;
    if (H && H.cotasConexao && c) { try { var k = H.cotasConexao(c.material, c.tipo, c.dn || dn, c.dn2); mm = Math.max(num(k.z, 0), num(k.zb, 0), num(k.zp, 0), num(k.zr, 0)) || num(k.pb, 0); } catch (e) { mm = null; } }
    if (!(mm > 0)) mm = 0.6 * num(dn, 50);
    return mm / 1000;
  }
  function bolsaTubo(t) {
    var H = HG(), mm = null;
    if (H && H.cotasTubo) { try { mm = num(H.cotasTubo(t.material, t.dn).pb, null); } catch (e) { mm = null; } }
    if (!(mm > 0)) mm = 0.5 * num(t.dn, 50);
    return mm / 1000;
  }

  /* A REDE DO MODELO PARADO (pedido 276, 30/12/2026): durante o arraste o modelo é o mesmo e só o deslocamento muda, mas a rede dele era montada de novo a cada movimento do mouse
     (casa exemplo, 340 tubos: 25 ms, e o tubo que leva a rede montava quatro). ⚠ A chave é o CONTEÚDO, não o objeto: quem mexe no estado sem trocar o objeto não recebe a rede velha.
     ⚠ A rede ESCREVE em cada caixa o corpo que ela tem ali (`corpo`: base, prolongador), e a rede da prévia passa pelas mesmas caixas: ele fica fora da chave (senão nunca acharia)
     e volta ao do modelo parado quando a guardada é usada. Quem recebe só lê: não alterar o que volta daqui. */
  var _redes = [];
  function redeDe(estado, avaliarFam) {
    var I = BI(), ins = (estado && estado.instalacoes) || {}, PS = arr(ins.pecas), i, s, ch;
    function semCorpo(p) { if (!p || p.corpo === undefined) return p; var q = {}, k; for (k in p) if (k !== "corpo") q[k] = p[k]; return q; }
    ch = JSON.stringify([ins.trechos || null, PS.map(semCorpo), ins.acessorios || null, (estado && estado.familias) || null]);
    for (i = 0; i < _redes.length; i++) {
      s = _redes[i]; if (s.I !== I || s.av !== avaliarFam || s.ch !== ch) continue; if (i) { _redes.splice(i, 1); _redes.unshift(s); }
      PS.forEach(function (p, n) { if (s.corpos[n] === undefined) delete p.corpo; else p.corpo = s.corpos[n]; }); return s.R;
    }
    s = { I: I, av: avaliarFam, ch: ch, R: I.rede(estado, avaliarFam) }; s.corpos = PS.map(function (p) { return p.corpo; }); _redes.unshift(s); if (_redes.length > 3) _redes.pop(); return s.R;
  }
  function arrastar(estado, avaliarFam, alvos, d, opts) {
    opts = opts || {};
    var I = BI(); if (!I) return { ok: false, erro: "Motor das instalações não carregado.", ops: [], avisos: [] };
    var ins = (estado && estado.instalacoes) || { trechos: [], pecas: [] }, TS = arr(ins.trechos), PS = arr(ins.pecas), TOL = I.TOL;
    var modo = opts.inclinacao === "aceitar" || opts.inclinacao === "mudarSaida" ? opts.inclinacao : "manter";
    d = { x: num(d && d.x, 0), y: num(d && d.y, 0), z: num(d && d.z, 0) };
    function falha(e) { return { ok: false, erro: e, ops: [], avisos: [], conflitos: [], corrigir: [], curtos: [], quebras: [], trocas: [], mudaram: [], pontes: [] }; }
    if (len(d) < 1e-4) return falha("Arraste sem deslocamento.");
    /* A CAIXA ARRASTADA DE LADO (pedido 276, js/hidligado.js): antes o tubo que chegava de lado GIRAVA em torno da outra ponta e o eixo saía da boca. Agora ele anda paralelo e
       a rede acompanha. Ao longo do tubo segue a conta de sempre (o tubo estica e a caixa desce com ele). Tab (sem manterAngulos) continua girando. */
    var HLg = opts.manterAngulos && Math.abs(d.y) < 1e-4 ? dep("HidLigado", "./hidligado.js") : null;
    if (HLg && HLg.arrastarCaixa) { var rLg = HLg.arrastarCaixa(estado, avaliarFam, alvos, d); if (rLg) return rLg; }
    var R0 = redeDe(estado, avaliarFam), porT = {}, porP = {}, M = {}, MP = {}, nos = [], avisos = [], deConexao = false;
    /* ⚠ A CAIXA QUE É FAMÍLIA (16/12/2026, pedido do Rogério: "caixa de gordura, de extensão, sifonada… movimentar a caixa, o tubo aumenta e a
       caixa vai descendo de acordo com a inclinação do tubo"). A caixa de gordura do catálogo Tigre é FAMÍLIA (hid-caixa-*), não peça do grafo:
       o arraste comum da família não levava os tubos presos nos conectores. Aqui ela anda como a caixa-peça: os tubos ligados nos conectores
       acompanham e, se o tubo que chega esticar, a família DESCE para ele manter a inclinação (ramo da família no abaixar). */
    var porF = {}, MF = {}, FCH = {};
    arr(estado && estado.familias).forEach(function (f) { if (f && f.id != null && (FAM_CAIXA.test(String(f.famId || "")) || ehPontoEle(f.famId))) porF[String(f.id)] = f; });
    TS.forEach(function (t) { porT[t.id] = t; }); PS.forEach(function (p) { porP[p.id] = p; });
    arr(alvos).forEach(function (a) {
      a = txt(a).replace(/^edit:/, "");
      if (porT[a]) M[a] = 1;
      else if (porP[a]) MP[a] = 1;
      else if (porF[a]) MF[a] = porF[a];
      else {
        var c = R0.conexoes.filter(function (x) { return x.id === a; })[0];
        if (c) {
          var N = { x: c.x, y: c.y, z: c.z }, Dh0 = Math.sqrt(d.x * d.x + d.z * d.z), deLado = [];
          TS.forEach(function (t) {
            if (t.sistema !== c.sistema || !(dist(t.p1, N) <= TOL || dist(t.p2, N) <= TOL)) return;
            var Lh0 = hlen(t.p1, t.p2), par;
            if (Lh0 <= TOL) par = Dh0 <= 1e-4;
            else { var ux0 = (t.p2.x - t.p1.x) / Lh0, uz0 = (t.p2.z - t.p1.z) / Lh0; par = Math.abs(d.x * uz0 - d.z * ux0) <= 0.01 * Dh0 + 1e-5; }
            if (!par) deLado.push(t.id);
          });
          if (deLado.length) { deLado.forEach(function (id) { M[id] = 1; }); deConexao = true; }
          else nos.push({ x: c.x, y: c.y, z: c.z, sistema: c.sistema, id: c.id });
        }
        else if (arr(ins.acessorios).some(function (x) { return x.id === a; })) avisos.push("o registro " + a + " anda com o tubo dele (arraste o tubo)");
      }
    });
    /* a caixa de embutir do ponto anda com ele: a que a rede liga por ela e a "<ponto>-cx" do lançamento */
    var EM = dep("EleManual", "./elemanual.js");
    function ficaNaParede(pid) { return !!(EM && EM.serveOutra && porP[pid] && /^caixa_4x/.test(txt(porP[pid].peca)) && EM.serveOutra(estado, avaliarFam, porP[pid], MF)); }   /* 30/12/2026: a caixa que serve outra peça parada não sai do lugar */
    Object.keys(MF).forEach(function (fid) {
      if (!ehPontoEle(MF[fid].famId)) return;
      R0.ligacoes.forEach(function (l) { if (l.pelaCaixa && String(l.famInst) === fid && porP[l.pelaCaixa] && !ficaNaParede(l.pelaCaixa)) MP[l.pelaCaixa] = 1; });
      if (porP[fid + "-cx"] && !ficaNaParede(fid + "-cx")) MP[fid + "-cx"] = 1;
    });
    if (!Object.keys(M).length && !Object.keys(MP).length && !Object.keys(MF).length && !nos.length && !opts.seguir) return falha("Nada para arrastar: selecione um tubo, uma conexão ou uma caixa.");
    /* --- o que é FIXO na ponta de um trecho (pela rede de antes) */
    function ligEm(tid, P) { return R0.ligacoes.filter(function (l) { return l.trecho === tid && dist(l, P) <= TOL + I.TOL_CONECTOR; })[0] || null; }
    function fixoPonta(t, k) {
      var l = ligEm(t.id, t[k]);
      if (l) { if (l.tipo === "peca" && MP[l.alvo]) return null; if (l.famInst != null && MF[String(l.famInst)]) return null; return { tipo: l.tipo, id: l.alvo, trecho: t.id }; }
      if (R0.continuacoes.some(function (c) { return c.trecho === t.id && c.ponta === k; })) return { tipo: "continua", id: t.id, trecho: t.id };
      return null;
    }
    function hostEm(P, sis, fora) {
      for (var i = 0; i < TS.length; i++) { var h = TS[i]; if (fora[h.id] || h.sistema !== sis) continue; if (interior(P, h.p1, h.p2, TOL) != null) return h; }
      return null;
    }
    function livreEm(t, k) { return R0.pontasLivres.some(function (l) { return l.trecho === t.id && dist(l, t[k]) <= TOL; }); }
    /* --- ARRASTAR A PONTA (um trecho só): no eixo dele. Ponta solta: estica só ele; ligada: o nó anda no eixo */
    var idsM = Object.keys(M);
    if (opts.ponta === "p1" || opts.ponta === "p2") {
      if (idsM.length !== 1 || nos.length || Object.keys(MP).length) return falha("Arrastar a ponta: um tubo só.");
      var tp = porT[idsM[0]], kp = opts.ponta, fp = kp === "p1" ? "p2" : "p1", up = unit(tp[fp], tp[kp]);
      var dd = mul(up, dot(d, up));
      if (len(dd) < 1e-4) return falha("A ponta só anda no eixo do tubo.");
      var fxp = fixoPonta(tp, kp);
      if (fxp && fxp.tipo !== "continua") return falha("A ponta está ligada " + (fxp.tipo === "aparelho" ? "no aparelho" : "na " + fxp.tipo) + ": arraste o tubo, não a ponta.");
      var ocupada = !livreEm(tp, kp) && !fxp;
      if (!ocupada) {
        var nk = add(tp[kp], dd);
        if (dot(sub(nk, tp[fp]), up) < 0.01) return falha("O tubo " + tp.id + " ficaria sem comprimento.");
        idsM = []; M = {};
        nos.push({ x: tp[kp].x, y: tp[kp].y, z: tp[kp].z, sistema: tp.sistema, disp: dd, so: tp.id, ponta: kp });
      } else {
        idsM = []; M = {};
        nos.push({ x: tp[kp].x, y: tp[kp].y, z: tp[kp].z, sistema: tp.sistema, disp: dd });
      }
      d = dd;
    }
    /* --- a geometria de trabalho */
    var G = {}; TS.forEach(function (t) { G[t.id] = { t: t, p1: cp(t.p1), p2: cp(t.p2), mudou: false, transl: false }; });
    var MOV = [], pontes = [], PCH = {}, erros = [], rotacoes = [];
    function movEm(P, sis) { for (var i = 0; i < MOV.length; i++) if (MOV[i].sis === sis && dist(MOV[i].P0, P) <= TOL) return MOV[i]; return null; }
    /* ⚠ MANTER OS ÂNGULOS — A REGRA DOS ÂNGULOS (19/12/2026, o Rogério: "quando eu selecionar um tubo e arrastar para cima ou para os lados, SOMENTE
       esse tubo vai estar paramétrico movendo, como é na referência, onde ele vai diminuir ou aumentar de tamanho mas NUNCA vai tirar a outra tubulação
       de angulação"). Antes, o vizinho de lado GIRAVA em torno da outra ponta (90° → 63,4°, um aviso de "conexão trocada"). Agora, com
       opts.manterAngulos (o arraste da tela; um tubo só):
         · cada ponta do tubo arrastado anda até o ponto que está, ao mesmo tempo, na RETA NOVA dele e na RETA DO VIZINHO
           (d = t·uVizinho − s·uTubo, em planta): o vizinho só estica/encurta na direção dele e o tubo arrastado continua paralelo — só muda
           de comprimento; nenhuma conexão troca de ângulo;
         · vizinho ALINHADO com o tubo (colinear) ou dois vizinhos em direções diferentes no mesmo nó: não existe posição sem dobrar → RECUSA
           com o motivo (a porta: Tab no arraste = o modo antigo, que gira o vizinho);
         · ponta presa (louça, caixa, espera que continua fora) com o arraste de lado: recusa (girar em torno dela muda o ângulo) — ao longo do
           eixo, a outra ponta anda e o tubo estica/encurta;
         · vizinho VERTICAL (descida, tubo de queda) com o arraste de lado: ele fica de pé e ganha a perna horizontal — no ESGOTO a 45° do tubo
           (nunca 90° na planta, nbr8160.json), na água a 90°;
         · ÁGUA arrastada na vertical com vizinho deitado: o vizinho não inclina — nasce um trecho VERTICAL no nó (dois joelhos 90°);
           o esgoto segue a regra de inclinação de sempre (a jusante desce, o conflito vai ao Corrigir). */
    /* ⚠ VÁRIOS TUBOS SELECIONADOS (21/12/2026, backlog da noite 19→20/12: "arrastar vários tubos"): a mesma regra, com a seleção andando
       como um bloco. O nó ENTRE dois selecionados anda o arraste inteiro (o dispManter devolve d quando não há vizinho de fora); o nó da
       BORDA (selecionado × tubo de fora, ponta presa, tê no meio de outro) usa a solução de sempre — o selecionado estica na direção dele
       e o de fora na dele. Dois selecionados que pedem posições DIFERENTES para o mesmo nó (direções diferentes e um tubo de fora ali)
       não têm posição sem dobrar um deles → RECUSA com o motivo (Tab gira, como no tubo único). Antes, com 2+ tubos, o MA desligava e o
       motor GIRAVA os vizinhos enquanto a cota da tela dizia "[ângulos mantidos]".
       O arraste da CONEXÃO (que vira os tubos "de lado" por dentro, deConexao) segue a regra dele, sem mudança. tools/test-hid-arrastar-angulos.js [11] */
    var MA = !!opts.manterAngulos && idsM.length >= 1 && !(deConexao && idsM.length > 1) && !nos.length && !Object.keys(MP).length && !Object.keys(MF).length;
    var noMA = [];   /* os nós já resolvidos { P, sis, D, id }: vários tubos no mesmo nó (dentro da TOL) têm de pedir o mesmo deslocamento */
    function noMAEm(P, sis) { for (var i = 0; i < noMA.length; i++) if (noMA[i].sis === sis && dist(noMA[i].P, P) <= TOL) return noMA[i]; return null; }
    function dirPlanta(a, b) { var L = hlen(a, b); return L > TOL ? { x: (b.x - a.x) / L, z: (b.z - a.z) / L } : null; }
    function paralelos(u, v) { return Math.abs(u.x * v.z - u.z * v.x) <= 0.01; }   // hid:ok ~0,6°: tolerância de desenho para "mesma direção"
    /* o deslocamento de UM nó do tubo t (ponta k ou ponto interno P) que mantém os ângulos: { D } | { erro } | { ponte } */
    function dispManter(t, P, k, fora) {
      var uB = dirPlanta(t.p1, t.p2), dH = { x: d.x, z: d.z }, dHl = Math.sqrt(d.x * d.x + d.z * d.z), grv = !!(I.SISTEMAS[t.sistema] && I.SISTEMAS[t.sistema].gravidade);
      /* ⚠ A PONTA PRESA PRIMEIRO, também no tubo VERTICAL (revisão cruzada do Codex, 20/12/2026, item 2): o "vertical anda inteiro" saía daqui
         antes de olhar a ponta — uma espera de água (continua "p1") andou 0,50 m de lado e o motor devolveu sucesso, sem quebra nenhuma.
         No vertical, "de lado" é qualquer parte horizontal do arraste (incliná-lo em torno da ponta presa muda o ângulo); ao longo do eixo
         (subir/descer) a ponta presa fica e o tubo estica/encurta. tools/test-hid-arrastar-angulos.js [8] */
      if (k && !uB) {
        var fxV = fixoPonta(t, k);
        if (fxV) {
          if (dHl > 1e-4) return { erro: "a ponta de " + t.id + " está presa (" + (fxV.tipo === "aparelho" ? "no aparelho" : (fxV.tipo === "continua" ? "na espera que continua fora do modelo" : "na " + fxV.tipo + " " + fxV.id)) + "): arrastar o tubo vertical de lado o inclinaria — arraste na vertical, ou use Tab para girar em torno da ponta presa" };
          return { D: ZERO };
        }
      }
      if (!uB) return { D: d };   /* o arrastado é vertical: anda inteiro (os vizinhos deitados esticam/encurtam ou giram pela regra de sempre) */
      var perp = Math.abs(dH.x * uB.z - dH.z * uB.x);   /* a parte do arraste que é DE LADO (a ao longo do eixo não muda ângulo nenhum) */
      var duros = [], moles = [], verticais = [];
      if (k) {
        var fx = fixoPonta(t, k);
        if (fx) {
          if (perp > 1e-4) return { erro: "a ponta de " + t.id + " está presa (" + (fx.tipo === "aparelho" ? "no aparelho" : (fx.tipo === "continua" ? "na espera que continua fora do modelo" : "na " + fx.tipo + " " + fx.id)) + "): arrastar de lado giraria o tubo e mudaria o ângulo — arraste ao longo do eixo, ou use Tab para girar em torno da ponta presa" };
          if (Math.abs(d.y) > 1e-4) return { erro: "a ponta de " + t.id + " está presa: subir/descer o tubo mudaria o ângulo dele — use Tab para girar em torno da ponta presa" };
          return { D: ZERO };
        }
        var h = hostEm(P, t.sistema, M); if (h) { var uh0 = dirPlanta(h.p1, h.p2); if (uh0) duros.push({ u: uh0, id: h.id, host: true }); }
      }
      TS.forEach(function (v) {
        if (v.id === t.id || fora[v.id] || M[v.id] || v.sistema !== t.sistema) return;
        var kv = dist(v.p1, P) <= TOL ? "p1" : (dist(v.p2, P) <= TOL ? "p2" : null); if (!kv) return;
        var fv = kv === "p1" ? "p2" : "p1", uv = dirPlanta(v[kv], v[fv]);
        if (livreEm(v, fv)) { moles.push(v); return; }   /* a outra ponta solta: ele anda inteiro junto (nenhum ângulo muda) */
        if (!uv) { verticais.push(v); return; }
        duros.push({ u: uv, id: v.id });
      });
      /* água subindo/descendo com vizinho deitado: a ponte vertical (o vizinho não inclina) */
      if (Math.abs(d.y) > 1e-4 && !grv && duros.length) {
        if (dHl > 1e-4) return { erro: "arraste num eixo de cada vez (de lado OU na vertical) para os ângulos ficarem" };
        return { D: d, ponte: true };
      }
      if (dHl <= 1e-4) return { D: d };
      if (!duros.length) {
        if (verticais.length && grv && perp > 1e-4) {   /* a perna do vertical a 45° do tubo (esgoto): a ponta anda também ao longo do eixo, para DENTRO — a perna (do pé do vertical à ponta nova) segue o sentido do tubo a 45°; para fora ela voltaria por cima dele (135°) */
          var sg = (dot(sub(P, k === "p1" ? t.p2 : t.p1), { x: uB.x, y: 0, z: uB.z }) >= 0 ? -1 : 1) * (k ? 1 : 0);
          if (sg) return { D: { x: d.x + uB.x * sg * perp, y: d.y, z: d.z + uB.z * sg * perp }, perna45: true };
        }
        return { D: d };
      }
      var u0 = duros[0].u;
      for (var i = 1; i < duros.length; i++) if (!paralelos(duros[i].u, u0)) return { erro: "o nó de " + t.id + " liga " + duros[0].id + " e " + duros[i].id + " em direções diferentes: não há posição que mantenha os dois ângulos — arraste um deles, ou use Tab para girar" };
      if (paralelos(u0, uB)) {
        if (perp > 1e-4) return { erro: "o tubo " + duros[0].id + " está ALINHADO com " + t.id + ": arrastar de lado exigiria dobrar a linha — selecione os dois para mover juntos, ou use Tab para girar" };
        return { D: d };
      }
      /* d = tA·uA − s·uB (planta) → o nó novo = P + tA·uA */
      var det = u0.x * (-uB.z) - u0.z * (-uB.x), tA = (d.x * (-uB.z) - d.z * (-uB.x)) / det;
      return { D: { x: u0.x * tA, y: d.y, z: u0.z * tA }, solucao: true };
    }
    var ptsMA = [];
    /* trechos arrastados */
    idsM.forEach(function (id) {
      var g = G[id], t = g.t, disp = {};
      if (MA) {
        var mOk = true;
        ["p1", "p2"].forEach(function (k) {
          if (!mOk) return;
          var rm = dispManter(t, t[k], k, {});
          if (rm.erro) { erros.push(rm.erro); mOk = false; return; }
          var ja = noMAEm(t[k], t.sistema);
          if (ja && !igual(ja.D, rm.D)) { erros.push("o nó entre " + ja.id + " e " + id + " (selecionados) teria de ir a dois lugares para os ângulos ficarem: os dois seguem direções diferentes e há um tubo de fora ali — selecione também esse tubo, arraste um de cada vez, ou use Tab para girar"); mOk = false; return; }
          disp[k] = rm.D;
          if (!ja) noMA.push({ P: cp(t[k]), sis: t.sistema, D: rm.D, id: id });
          if (rm.ponte && !ptsMA.some(function (q) { return igual(q.P0, t[k]); })) ptsMA.push({ P0: cp(t[k]), P1: add(t[k], rm.D), base: t });
          if (rm.perna45) avisos.push("a perna nova do vertical na ponta " + k + " de " + id + " saiu a 45° (nunca 90° na planta)");
        });
        if (!mOk) return;
        if (dot(sub(add(t.p2, disp.p2), add(t.p1, disp.p1)), sub(t.p2, t.p1)) < 0.01 * len(sub(t.p2, t.p1))) { erros.push("o tubo " + id + " ficaria sem comprimento (o arraste de lado é maior do que ele comporta mantendo os ângulos)"); return; }   // hid:ok 1% do comprimento: o mínimo para não inverter
        g.p1 = add(t.p1, disp.p1); g.p2 = add(t.p2, disp.p2); g.mudou = true; g.transl = igual(disp.p1, disp.p2);
        if (!g.transl && !igual(disp.p1, disp.p2)) {
          var dL = hlen(g.p1, g.p2) - hlen(t.p1, t.p2);
          if (Math.abs(dL) > 1e-4) avisos.push("o tubo " + id + " " + (dL > 0 ? "esticou " : "encurtou ") + fmt(Math.abs(dL) * 100, 1) + " cm e manteve a direção (os vizinhos mantiveram os ângulos)");
        }
        ["p1", "p2"].forEach(function (k) {
          if (len(disp[k]) <= 1e-6) return;
          if (ptsMA.some(function (q) { return igual(q.P0, t[k]); })) return;   /* nó com ponte vertical: os vizinhos ficam */
          MOV.push({ P0: cp(t[k]), disp: disp[k], sis: t.sistema });
        });
        /* o ramal no MEIO do tubo: o tê desliza nele para o ramal só esticar */
        TS.forEach(function (v) {
          if (M[v.id]) return;
          var tomada = t.sistema === "esgoto" && v.sistema === "ventilacao" && !!v.continua;
          if (v.sistema !== t.sistema && !tomada) return;
          ["p1", "p2"].forEach(function (k) {
            if (tomada && !(v.continua === "ambos" || v.continua === k)) return;
            var s = interior(v[k], t.p1, t.p2, TOL); if (s == null) return;
            var Dr = add(mul(disp.p1, 1 - s), mul(disp.p2, s));
            if (!tomada) { var rr = dispManter(t, v[k], null, {}); if (rr.erro) { erros.push(rr.erro); return; } if (rr.solucao || rr.ponte) Dr = rr.D; }
            MOV.push({ P0: cp(v[k]), disp: Dr, sis: v.sistema });
          });
        });
        return;
      }
      ["p1", "p2"].forEach(function (k) {
        var fx = fixoPonta(t, k), h;
        if (fx) { disp[k] = ZERO; avisos.push("a ponta de " + id + " está presa (" + (fx.tipo === "aparelho" ? "aparelho" : (fx.tipo === "continua" ? "espera que continua fora do modelo" : fx.tipo + " " + fx.id)) + "): o tubo gira em torno dela"); }
        else if ((h = hostEm(t[k], t.sistema, M))) { var uh = unit(h.p1, h.p2); disp[k] = mul(uh, dot(d, uh)); if (len(sub(d, disp[k])) > 1e-4) avisos.push("a ponta de " + id + " está no meio do tubo " + h.id + ": desliza ao longo dele"); }
        else disp[k] = d;
      });
      if (len(disp.p1) < 1e-6 && len(disp.p2) < 1e-6) { erros.push("o tubo " + id + " está preso nas duas pontas"); return; }
      g.p1 = add(t.p1, disp.p1); g.p2 = add(t.p2, disp.p2); g.mudou = true; g.transl = igual(disp.p1, disp.p2);
      if (!g.transl) rotacoes.push(id);
      ["p1", "p2"].forEach(function (k) { if (len(disp[k]) > 1e-6) MOV.push({ P0: cp(t[k]), disp: disp[k], sis: t.sistema }); });
      /* o ramal que chega no MEIO do tubo arrastado: o tê/junção anda junto */
      /* ⚠ (frente A, 19/10/2026) e a TOMADA DA VENTILAÇÃO no meio do esgoto arrastado (a ponta "continua" que faz o tê): anda junto.
         Antes ela ficava para trás, solta, e a marca "continua" escondia do verificador (tools/test-bim-alinhar-inst.js [4]) */
      TS.forEach(function (v) {
        if (M[v.id]) return;
        var tomada = t.sistema === "esgoto" && v.sistema === "ventilacao" && !!v.continua;
        if (v.sistema !== t.sistema && !tomada) return;
        ["p1", "p2"].forEach(function (k) { if (tomada && !(v.continua === "ambos" || v.continua === k)) return; var s = interior(v[k], t.p1, t.p2, TOL); if (s != null) MOV.push({ P0: cp(v[k]), disp: add(mul(disp.p1, 1 - s), mul(disp.p2, s)), sis: v.sistema }); });
      });
    });
    /* peças selecionadas (caixa) andam; os tubos ligados nelas acompanham */
    Object.keys(MP).forEach(function (pid) {
      var p = porP[pid]; PCH[pid] = { x: p.x + d.x, y: p.y + d.y, z: p.z + d.z };
      R0.ligacoes.forEach(function (l) {
        if (l.tipo !== "peca" || l.alvo !== pid || M[l.trecho]) return;
        var t = porT[l.trecho]; if (!t) return;
        var k = dist(t.p1, l) <= dist(t.p2, l) ? "p1" : "p2";
        MOV.push({ P0: cp(t[k]), disp: d, sis: t.sistema });
      });
    });
    /* a CAIXA-FAMÍLIA anda; os tubos presos nos conectores dela acompanham */
    Object.keys(MF).forEach(function (fid) {
      var fi = MF[fid]; FCH[fid] = { x: num(fi.x, 0) + d.x, y: num(fi.y, 0) + d.y, z: num(fi.z, 0) + d.z };
      R0.ligacoes.forEach(function (l) {
        if (l.famInst == null || String(l.famInst) !== fid || M[l.trecho] || (l.pelaCaixa && MP[l.pelaCaixa])) return;   /* pela caixa: ela já leva o tubo */
        var t = porT[l.trecho]; if (!t) return;
        var k = dist(t.p1, l) <= dist(t.p2, l) ? "p1" : "p2";
        MOV.push({ P0: cp(t[k]), disp: d, sis: t.sistema });
      });
    });
    /* nós (conexão selecionada; ponta ligada) */
    nos.forEach(function (n) {
      var disp = n.disp || d, h = hostEm(n, n.sistema, {});
      if (h && !n.so) { var uh = unit(h.p1, h.p2); disp = mul(uh, dot(disp, uh)); if (len(disp) < 1e-4) { erros.push("a conexão está no meio do tubo " + h.id + " e só desliza ao longo dele"); return; } }
      var preso = TS.filter(function (t) { return t.sistema === n.sistema && (dist(t.p1, n) <= TOL || dist(t.p2, n) <= TOL); }).map(function (t) { return fixoPonta(t, dist(t.p1, n) <= TOL ? "p1" : "p2"); }).filter(function (f) { return f && f.tipo !== "continua"; })[0];
      if (preso) { erros.push("a conexão está ligada " + (preso.tipo === "aparelho" ? "no aparelho" : "na " + preso.tipo + " " + preso.id) + ": não anda"); return; }
      if (n.so) { var gS = G[n.so]; gS[n.ponta] = add(gS[n.ponta], disp); gS.mudou = true; return; }
      MOV.push({ P0: { x: n.x, y: n.y, z: n.z }, disp: disp, sis: n.sistema });
    });
    if (erros.length && !MOV.length && !Object.keys(PCH).length && !idsM.some(function (id) { return G[id].mudou; }) && !TS.some(function (t) { return G[t.id].mudou; })) return falha(erros[0] + ".");
    /* --- os VIZINHOS */
    var seqP = 0;
    function idPonte(base) { var id; do { id = base + "-pt" + (++seqP); } while (porT[id] || pontes.some(function (p) { return p.id === id; })); return id; }
    TS.forEach(function (v) {
      if (M[v.id]) return;
      var g = G[v.id], m1 = movEm(v.p1, v.sistema), m2 = movEm(v.p2, v.sistema);
      if (!m1 && !m2) return;
      if (m1 && m2) {
        g.p1 = add(v.p1, m1.disp); g.p2 = add(v.p2, m2.disp); g.mudou = true; g.transl = igual(m1.disp, m2.disp);
        if (!g.transl) rotacoes.push(v.id);
        return;
      }
      var k = m1 ? "p1" : "p2", f = m1 ? "p2" : "p1", D = (m1 || m2).disp, near = v[k], far = v[f];
      var Dh = Math.sqrt(D.x * D.x + D.z * D.z), Lh = hlen(near, far);
      if (Lh <= TOL) {   /* VERTICAL */
        if (Dh <= 1e-4) {
          var ny = near.y + D.y;
          if ((ny - far.y) * (near.y - far.y) <= 0 || Math.abs(ny - far.y) < 0.01) { erros.push("o tubo vertical " + v.id + " ficaria sem comprimento"); return; }
          g[k] = { x: near.x, y: ny, z: near.z }; g.mudou = true; return;
        }
        if (livreEm(v, f)) { g.p1 = add(v.p1, D); g.p2 = add(v.p2, D); g.mudou = true; g.transl = true; return; }
        /* fica de pé; a PERNA horizontal liga o pé dele à ponta que andou (no sentido do escoamento) */
        var a0 = cp(near), a1 = add(near, D), entra = k === "p2";   /* entra = o vertical CHEGA no nó (desce da louça) */
        /* a TOMADA da ventilação que andou com o esgoto: a perna nova leva a marca (a ponta no esgoto continua sendo o tê) */
        var tomP = v.sistema === "ventilacao" && v.continua && (v.continua === "ambos" || v.continua === k) ? (entra ? "p2" : "p1") : null;
        pontes.push({ id: idPonte(v.id), base: v, p1: entra ? a0 : a1, p2: entra ? a1 : a0, nova: true, tomada: tomP });
        avisos.push("o tubo vertical " + v.id + " ficou de pé: ganhou uma perna horizontal de " + fmt(Dh) + " m (joelhos novos)");
        return;
      }
      /* horizontal (ou inclinado): paralelo ao movimento → estica; de lado → gira em torno da outra ponta */
      var uh = { x: (near.x - far.x) / Lh, z: (near.z - far.z) / Lh }, cruz = Math.abs(D.x * uh.z - D.z * uh.x);
      if (cruz <= 0.01 * Dh + 1e-5) {
        var nn = add(near, D), dotH = (nn.x - far.x) * uh.x + (nn.z - far.z) * uh.z;
        if (dotH < 0.01) { erros.push("o tubo " + v.id + " ficaria sem comprimento (arraste maior que ele)"); return; }
        g[k] = nn; g.mudou = true; return;
      }
      if (livreEm(v, f)) { g.p1 = add(v.p1, D); g.p2 = add(v.p2, D); g.mudou = true; g.transl = true; return; }
      /* ⚠ O TRECHO A 45° NÃO ABRE (pedido do Rogério, 14/11/2026): "quando eu puxo um que tem um 45, ele tinha que vir seguindo
         aquela linha do 45 — não pode abrir e sair do ângulo, senão estrangula a conexão". Antes o vizinho diagonal girava em torno
         da outra ponta: o Z reta–45°–reta arrastado 0,5 m de lado ficava a 63,4° (conexão que não existe) e só um aviso saía.
         Agora: se a outra ponta dele é um JOELHO solto (um tubo só, deitado, não preso, que não anda) e o vizinho é DIAGONAL a esse
         tubo (30° a 60°), o deslocamento se decompõe em "ao longo do 45°" + "ao longo do tubo de lá": o 45° mantém a direção, só
         muda de comprimento, e a ponta dele DESLIZA no tubo de lá, que estica ou encurta. O L de 90° continua como era (gira). */
      if (!fixoPonta(v, f)) {
        var ws = TS.filter(function (w) { return w !== v && !M[w.id] && w.sistema === v.sistema && (dist(w.p1, far) <= TOL || dist(w.p2, far) <= TOL); });
        var w = ws.length === 1 ? ws[0] : null, kw = w ? (dist(w.p1, far) <= TOL ? "p1" : "p2") : null, wo = w ? w[kw === "p1" ? "p2" : "p1"] : null;
        var Lw = w ? hlen(far, wo) : 0;
        if (w && Lw > TOL && !movEm(wo, w.sistema) && !G[w.id].mudou && !fixoPonta(w, kw)) {
          var wd = { x: (wo.x - far.x) / Lw, z: (wo.z - far.z) / Lw }, cosVW = Math.abs(uh.x * wd.x + uh.z * wd.z);
          if (cosVW > 0.5 && cosVW < 0.866) {   // hid:ok diagonal: entre 30° e 60° do tubo de lá
            var det = uh.x * wd.z - uh.z * wd.x, bW = (uh.x * D.z - uh.z * D.x) / det;
            var far2 = { x: far.x + wd.x * bW, y: far.y + (wo.y - far.y) / Lw * bW, z: far.z + wd.z * bW }, near2 = add(near, D);
            var Lv2 = (near2.x - far2.x) * uh.x + (near2.z - far2.z) * uh.z, Lw2 = (wo.x - far2.x) * wd.x + (wo.z - far2.z) * wd.z;
            if (Lv2 < 0.01) { erros.push("o trecho a 45° " + v.id + " ficaria sem comprimento (arraste maior que ele)"); return; }
            if (Lw2 < 0.01) { erros.push("o tubo " + w.id + " ficaria sem comprimento: o trecho a 45° " + v.id + " escorregaria além dele (o movimento passa da próxima conexão; mova até " + fmt(Math.max(0, Lw - 0.01) * Dh / Math.max(1e-6, Math.abs(bW)), 2) + " m ou refaça o traçado do ambiente com a peça no lugar novo)"); return; }
            /* a cota da ponta que desliza segue a reta do tubo de lá (inclinação dele mantida); a do 45° a inclinação passa abaixo */
            g[k] = near2; g[f] = far2; g.mudou = true;
            var gw = G[w.id]; gw[kw] = cp(far2); gw.mudou = true;
            avisos.push("o trecho " + v.id + " manteve o ângulo de 45°: a ponta dele deslizou " + fmt(Math.abs(bW)) + " m ao longo do " + w.id + ", que " + (bW > 0 ? "encurtou" : "esticou"));
            return;
          }
        }
      }
      g[k] = add(near, D); g.mudou = true; rotacoes.push(v.id);
    });
    /* MANTER OS ÂNGULOS: a ponte vertical da água (o nó subiu/desceu; o vizinho deitado ficou onde estava) */
    ptsMA.forEach(function (q) {
      var sobe = q.P1.y > q.P0.y;
      pontes.push({ id: idPonte(q.base.id), base: q.base, p1: sobe ? q.P0 : q.P1, p2: sobe ? q.P1 : q.P0, nova: true });
      avisos.push("nasceu um trecho vertical de " + fmt(Math.abs(q.P1.y - q.P0.y) * 100, 1) + " cm na ponta de " + q.base.id + " (o vizinho não inclina)");
    });
    /* A PAREDE PUXADA (27/12/2026, js/hidseguirparede.js): quem resolve a planta e as cotas é ele; daqui para baixo valem as mesmas ops e as mesmas
       conferências do arraste (tubo mínimo, ligação desfeita, ângulo sem conexão, tubo curto) */
    var NOVA = { f: {}, p: {} };
    if (opts.seguir) {
      var sg = opts.seguir({ I: I, TS: TS, PS: PS, R0: R0, TOL: TOL, interior: interior });
      if (!sg || sg.erro) return falha((sg && sg.erro) || "Não deu para ajustar os tubos.");
      Object.keys(sg.trechos).forEach(function (id) { var gs = G[id]; if (!gs) return; gs.p1 = sg.trechos[id].p1; gs.p2 = sg.trechos[id].p2; gs.mudou = true; gs.transl = true; });
      sg.novas.forEach(function (q) { pontes.push({ id: idPonte(q.base.id), base: q.base, p1: q.p1, p2: q.p2, nova: true, pronta: true }); });
      /* cada peça pode andar um tanto diferente ({x, z}: a caixa que só acompanha de lado, js/hidligado.js); a posta pela pessoa já vem no lugar (famNova/pecaNova) e a op é a dela */
      function andou(v) { return v && typeof v === "object" ? v : d; }
      Object.keys(sg.pecas).forEach(function (id) { var pg = porP[id], dp = andou(sg.pecas[id]); if (pg) PCH[id] = { x: pg.x + dp.x, y: pg.y, z: pg.z + dp.z }; });
      Object.keys(sg.prof || {}).forEach(function (id) { var pg = porP[id]; if (!pg) return; if (!PCH[id]) PCH[id] = { x: pg.x, y: pg.y, z: pg.z }; PCH[id].prof = r4(num(pg.prof, 0) + sg.prof[id]); });
      arr(estado && estado.familias).forEach(function (f) { if (f && sg.familias[String(f.id)]) { var df = andou(sg.familias[String(f.id)]); MF[String(f.id)] = f; FCH[String(f.id)] = { x: num(f.x, 0) + df.x, y: num(f.y, 0), z: num(f.z, 0) + df.z }; } });
      NOVA = { f: sg.famNova || {}, p: sg.pecaNova || {} };
    }
    if (erros.length) return falha(erros[0] + ".");
    /* --- ESGOTO/PLUVIAL: inclinação de cada trecho que mudou de forma; a jusante desce */
    var conflitos = [], baixou = {}, desceuP = {};
    function grav(sis) { return !!(I.SISTEMAS[sis] && I.SISTEMAS[sis].gravidade); }
    function perto(a, b) { return dist(a, b) <= TOL; }
    function horiz(g) { return hlen(g.p1, g.p2) > TOL; }
    function pecaNo(P, sis) {
      for (var i = 0; i < PS.length; i++) {
        var q = PS[i], hb = q.hub; if (!hb || q.sistema !== sis) continue;
        /* ⚠ (16/12/2026) a caixa ARRASTADA está no lugar novo: o corpo dela é procurado lá, não onde ela estava —
           sem isso o nó do tubo esticado não achava a caixa e ela ficava na cota antiga, solta do tubo */
        var o = MP[q.id] && PCH[q.id] ? { x: PCH[q.id].x - q.x, y: PCH[q.id].y - q.y, z: PCH[q.id].z - q.z } : ZERO;
        if (Math.sqrt(Math.pow(P.x - hb.x - o.x, 2) + Math.pow(P.z - hb.z - o.z, 2)) <= (hb.r || 0) + TOL && P.y <= hb.yTop + o.y + TOL && P.y >= hb.yBot + o.y - TOL) return q;
      }
      return null;
    }
    function abaixar(P, dl, sis, visto, pular) {
      var key = r4(P.x) + "," + r4(P.y) + "," + r4(P.z); if (visto[key]) return true; visto[key] = 1;
      var P0 = cp(P);
      /* o que está FIXO neste nó */
      var pc = pecaNo(P0, sis);
      /* ⚠ (16/12/2026, pedido do Rogério) a CAIXA QUE O USUÁRIO ARRASTOU desce com o tubo que esticou: a inclinação do
         tubo fica 100% e quem se adapta é a caixa; tudo o que está ligado nela desce o mesmo tanto (o que sai dela
         desce inteiro e leva a jusante junto). Antes ela ficava na cota antiga e o tubo chegava abaixo dela */
      var lf = null;
      Object.keys(MF).forEach(function (fid) {
        if (lf) return; var o = { x: FCH[fid].x - num(MF[fid].x, 0), y: FCH[fid].y - num(MF[fid].y, 0), z: FCH[fid].z - num(MF[fid].z, 0) };
        lf = R0.ligacoes.filter(function (l) { return l.famInst != null && String(l.famInst) === fid && dist(P0, { x: l.x + o.x, y: l.y + o.y, z: l.z + o.z }) <= TOL + I.TOL_CONECTOR; })[0] || null;
      });
      if (lf) {
        var fidD = String(lf.famInst), jaF = desceuP["f:" + fidD] || 0, exF = r4(dl - jaF); if (exF <= 1e-6) return true;   // hid:ok 0,001 mm
        desceuP["f:" + fidD] = r4(jaF + exF); FCH[fidD].y = r4(FCH[fidD].y - exF);
        avisos.push("a caixa " + fidD + " desceu " + fmt(desceuP["f:" + fidD] * 100, 1) + " cm para o tubo manter a inclinação");
        var okF = true;
        R0.ligacoes.forEach(function (l) {
          if (l.famInst == null || String(l.famInst) !== fidD || l.trecho === pular || !G[l.trecho]) return;
          var gg = G[l.trecho], kk = dist(gg.p1, l) <= dist(gg.p2, l) ? "p1" : "p2";
          if (kk === "p1") { var p2f = cp(gg.p2); gg.p1.y = r4(gg.p1.y - exF); gg.p2.y = r4(gg.p2.y - exF); gg.mudou = true; baixou[l.trecho] = 1; if (!abaixar(p2f, exF, sis, visto, l.trecho)) okF = false; }
          else { gg.p2.y = r4(gg.p2.y - exF); gg.mudou = true; baixou[l.trecho] = 1; }
        });
        return okF;
      }
      if (pc && MP[pc.id] && PCH[pc.id]) {
        var ja = desceuP[pc.id] || 0, ex = r4(dl - ja); if (ex <= 1e-6) return true;
        desceuP[pc.id] = r4(ja + ex); PCH[pc.id].y = r4(PCH[pc.id].y - ex);
        avisos.push("a " + (I.PECAS[pc.peca] ? I.PECAS[pc.peca].nome.toLowerCase() : "peça") + " " + pc.id + " desceu " + fmt(desceuP[pc.id] * 100, 1) + " cm para o tubo manter a inclinação");
        var okM = true;
        R0.ligacoes.forEach(function (l) {
          if (l.tipo !== "peca" || l.alvo !== pc.id || l.trecho === pular || !G[l.trecho]) return;
          var gg = G[l.trecho], kk = dist(gg.p1, l) <= dist(gg.p2, l) ? "p1" : "p2";
          if (kk === "p1") { var p2m = cp(gg.p2); gg.p1.y = r4(gg.p1.y - ex); gg.p2.y = r4(gg.p2.y - ex); gg.mudou = true; baixou[l.trecho] = 1; if (!abaixar(p2m, ex, sis, visto, l.trecho)) okM = false; }
          else { gg.p2.y = r4(gg.p2.y - ex); gg.mudou = true; baixou[l.trecho] = 1; }
        });
        return okM;
      }
      if (pc && !PCH[pc.id]) {
        if (P0.y - dl >= pc.hub.yBot - 1e-6 && P0.y - dl <= pc.hub.yTop + 1e-6) { avisos.push("a entrada na " + (I.PECAS[pc.peca] ? I.PECAS[pc.peca].nome.toLowerCase() : "peça") + " " + pc.id + " desceu " + fmt(dl * 100, 1) + " cm (dentro do corpo dela)"); return true; }
        if (modo !== "mudarSaida") { conflitos.push({ tipo: "peca", id: pc.id, trecho: pular, falta: r4(dl), x: r4(P0.x), y: r4(P0.y), z: r4(P0.z), texto: "a " + (I.PECAS[pc.peca] ? I.PECAS[pc.peca].nome.toLowerCase() : "peça") + " " + pc.id + " é fixa (a cota da entrada não desce " + fmt(dl * 100, 1) + " cm)" }); return false; }
        PCH[pc.id] = { x: pc.x, y: pc.y - dl, z: pc.z };
        avisos.push("a " + (I.PECAS[pc.peca] ? I.PECAS[pc.peca].nome.toLowerCase() : "peça") + " " + pc.id + " desceu " + fmt(dl * 100, 1) + " cm (cota de saída)");
        var okP = true;
        R0.ligacoes.forEach(function (l) {
          if (l.tipo !== "peca" || l.alvo !== pc.id || l.trecho === pular || !G[l.trecho]) return;
          var gg = G[l.trecho], kk = dist(gg.p1, l) <= dist(gg.p2, l) ? "p1" : "p2";
          if (kk === "p1") { var p2a = cp(gg.p2); gg.p1.y = r4(gg.p1.y - dl); gg.p2.y = r4(gg.p2.y - dl); gg.mudou = true; baixou[l.trecho] = 1; if (!abaixar(p2a, dl, sis, visto, l.trecho)) okP = false; }
          else { gg.p2.y = r4(gg.p2.y - dl); gg.mudou = true; baixou[l.trecho] = 1; }
        });
        return okP;
      }
      var lc = R0.ligacoes.filter(function (l) { return l.tipo === "aparelho" && dist(l, P0) <= TOL + I.TOL_CONECTOR; })[0];
      if (lc) { conflitos.push({ tipo: "aparelho", id: lc.alvo, trecho: pular, falta: r4(dl), x: r4(P0.x), y: r4(P0.y), z: r4(P0.z), texto: "o ponto do aparelho é fixo" }); return false; }
      var hostH = null; TS.forEach(function (h) { if (!hostH && h.sistema === sis && horiz(G[h.id]) && interior(P0, G[h.id].p1, G[h.id].p2, TOL) != null) hostH = h; });
      if (hostH) { conflitos.push({ tipo: "tubo", id: hostH.id, trecho: pular, falta: r4(dl), x: r4(P0.x), y: r4(P0.y), z: r4(P0.z), texto: "a junção no tubo " + hostH.id + " não desce sozinha" }); return false; }
      var ok = true;
      Object.keys(G).forEach(function (id) {
        var g = G[id]; if (g.t.sistema !== sis || id === pular) return;
        if (!horiz(g)) {
          var cima = g.p1.y >= g.p2.y ? "p1" : "p2";
          if (perto(g[cima], P0)) { g[cima].y = r4(g[cima].y - dl); g.mudou = true; baixou[id] = 1; }
          return;
        }
        var kc = perto(g.p1, P0) ? "p1" : (perto(g.p2, P0) ? "p2" : null); if (!kc) return;
        var cont = R0.continuacoes.filter(function (c) { return c.trecho === id; })[0];
        if (kc === "p1") {
          /* a JUSANTE absorve o que puder: só a ponta de montante desce enquanto o trecho fica na inclinação mínima do
             DN; o que faltar desce a ponta de jusante (e segue). O tubo ARRASTADO desce inteiro (mantém a dele). */
          var LhJ = hlen(g.p1, g.p2), needJ = I.declMinDn(sis, g.t.dn) / 100 * LhJ, q2 = (g.p1.y - dl) - g.p2.y;
          var dl2 = M[id] || g.transl ? dl : (q2 >= needJ - 1e-6 ? 0 : Math.ceil((needJ - q2) * 10000 - 1e-6) / 10000);
          var p2b = cp(g.p2), saiFixa = !!(cont && cont.ponta === "p2");
          if (dl2 > 0 && saiFixa && modo !== "mudarSaida") { conflitos.push({ tipo: "continua", id: id, trecho: id, falta: r4(dl2), x: r4(g.p2.x), y: r4(g.p2.y), z: r4(g.p2.z), texto: "a espera " + id + " continua fora do modelo numa cota fixa" }); ok = false; return; }
          g.p1.y = r4(g.p1.y - dl); if (dl2 > 0) g.p2.y = r4(g.p2.y - dl2); g.mudou = true; baixou[id] = 1;
          if (dl2 > 0 && saiFixa) avisos.push("a cota de saída da espera " + id + " desceu " + fmt(dl2 * 100, 1) + " cm");
          if (dl2 > 0 && !saiFixa && !abaixar(p2b, dl2, sis, visto, id)) ok = false;
        } else { g.p2.y = r4(g.p2.y - dl); g.mudou = true; baixou[id] = 1; }
      });
      return ok;
    }
    /* SUBIR A MONTANTE (arraste na vertical, no corte): o tubo que CHEGA no nó que o usuário subiu fica na inclinação
       dele subindo a ponta de cima — o tubo vertical (a descida da louça) encurta; nunca se desfaz o que o usuário pôs */
    function elevar(P, dl, sis, visto, pular) {
      var key = r4(P.x) + "," + r4(P.y) + "," + r4(P.z); if (visto[key]) return true; visto[key] = 1;
      var P0 = cp(P);
      var lc = R0.ligacoes.filter(function (l) { return (l.tipo === "aparelho" || l.tipo === "acessorio") && dist(l, P0) <= TOL + I.TOL_CONECTOR; })[0];
      if (lc) { conflitos.push({ tipo: "aparelho", id: lc.alvo, trecho: pular, falta: r4(dl), x: r4(P0.x), y: r4(P0.y), z: r4(P0.z), texto: "o ponto do aparelho é fixo (o tubo que chega nele não sobe)" }); return false; }
      var pc = pecaNo(P0, sis);
      if (pc && !PCH[pc.id]) {
        if (P0.y + dl <= pc.hub.yTop + 1e-6) return true;
        conflitos.push({ tipo: "peca", id: pc.id, trecho: pular, falta: r4(dl), x: r4(P0.x), y: r4(P0.y), z: r4(P0.z), texto: "a saída da " + (I.PECAS[pc.peca] ? I.PECAS[pc.peca].nome.toLowerCase() : "peça") + " " + pc.id + " é fixa" }); return false;
      }
      var ok = true;
      Object.keys(G).forEach(function (id) {
        var g = G[id]; if (g.t.sistema !== sis || id === pular || M[id]) return;
        if (!horiz(g)) {
          var baixo = g.p1.y <= g.p2.y ? "p1" : "p2", cima = baixo === "p1" ? "p2" : "p1";
          if (!perto(g[baixo], P0)) return;
          if (g[cima].y - (g[baixo].y + dl) < 0.02) { conflitos.push({ tipo: "tubo", id: id, trecho: pular, falta: r4(dl), x: r4(P0.x), y: r4(P0.y), z: r4(P0.z), texto: "o tubo vertical " + id + " ficaria sem comprimento" }); ok = false; return; }
          g[baixo].y = r4(g[baixo].y + dl); g.mudou = true; avisos.push("o tubo vertical " + id + " encurtou " + fmt(dl * 100, 1) + " cm (a montante subiu)");
          return;
        }
        var kc = perto(g.p2, P0) ? "p2" : (perto(g.p1, P0) ? "p1" : null); if (!kc) return;
        if (kc === "p1") { g.p1.y = r4(g.p1.y + dl); g.mudou = true; return; }   /* outro ramal que SAI do nó: ganha queda */
        var Lh = hlen(g.p1, g.p2), need = I.declMinDn(sis, g.t.dn) / 100 * Lh, q = g.p1.y - (g.p2.y + dl);
        var dl1 = q >= need - 1e-6 ? 0 : Math.ceil((need - q) * 10000 - 1e-6) / 10000, p1b = cp(g.p1);
        if (dl1 > 0 && R0.continuacoes.some(function (c) { return c.trecho === id && c.ponta === "p1"; })) { conflitos.push({ tipo: "continua", id: id, trecho: id, falta: r4(dl1), x: r4(g.p1.x), y: r4(g.p1.y), z: r4(g.p1.z), texto: "a chegada " + id + " vem de fora do modelo numa cota fixa" }); ok = false; return; }
        g.p2.y = r4(g.p2.y + dl); if (dl1 > 0) g.p1.y = r4(g.p1.y + dl1); g.mudou = true;
        if (dl1 > 0 && !elevar(p1b, dl1, sis, visto, id)) ok = false;
      });
      return ok;
    }
    var CH = Object.keys(G).filter(function (id) { return G[id].mudou && !G[id].transl; });
    pontes.forEach(function (p) { if (!p.pronta) CH.push(p); });
    CH.sort(function (a, b) { var ga = typeof a === "string" ? G[a] : a, gb = typeof b === "string" ? G[b] : b; return Math.max(gb.p1.y, gb.p2.y) - Math.max(ga.p1.y, ga.p2.y); });
    CH.forEach(function (it) {
      var g = typeof it === "string" ? G[it] : it, t = typeof it === "string" ? g.t : it.base, sis = t.sistema;
      if (!grav(sis) || !horiz(g)) return;
      var Lh = hlen(g.p1, g.p2), dn = t.dn, imin = I.declMinDn(sis, dn), i0 = typeof it === "string" && horiz(G[it].t) ? (t.p1.y - t.p2.y) / hlen(t.p1, t.p2) * 100 : imin;
      var alvo = modo === "aceitar" ? imin : Math.max(i0, imin), precisa = alvo / 100 * Lh, queda = g.p1.y - g.p2.y;
      if (queda >= precisa - 1e-6) return;
      var dl = Math.ceil((precisa - queda) * 10000 - 1e-6) / 10000;
      var P2 = cp(g.p2), nC = conflitos.length, idC = typeof it === "string" ? it : null;
      /* a ponta de jusante DELE é a espera que continua fora do modelo: cota fixa */
      if (idC && R0.continuacoes.some(function (c) { return c.trecho === idC && c.ponta === "p2"; })) {
        if (modo !== "mudarSaida") { conflitos.push({ tipo: "continua", id: idC, trecho: idC, falta: r4(dl), x: r4(g.p2.x), y: r4(g.p2.y), z: r4(g.p2.z), texto: "a espera " + idC + " continua fora do modelo numa cota fixa" }); return; }
        g.p2.y = r4(g.p2.y - dl); g.mudou = true; avisos.push("a cota de saída da espera " + idC + " desceu " + fmt(dl * 100, 1) + " cm"); return;
      }
      /* o usuário SUBIU/DESCEU o nó de jusante deste tubo (arraste na vertical): ele sobe a ponta de montante */
      if (idC && !M[idC] && Math.abs(d.y) > 1e-4 && movEm(g.t.p2, sis)) {
        var P1u = cp(g.p1), nE = conflitos.length;
        if (elevar(P1u, dl, sis, {}, idC)) { g.p1.y = r4(g.p1.y + dl); g.mudou = true; }
        if (conflitos.length === nE) avisos.push("trecho " + idC + ": manteve " + fmt(alvo, 2) + "% — a ponta de montante subiu " + fmt(dl * 100, 1) + " cm");
        return;
      }
      var okA = abaixar(P2, dl, sis, {}, typeof it === "string" ? it : null);
      if (okA || modo === "mudarSaida") { g.p2.y = r4(g.p2.y - dl); g.mudou = true; }
      if (conflitos.length === nC && dl > 1e-4) avisos.push((typeof it === "string" ? "trecho " + it : "a perna nova") + ": " + (modo === "aceitar" ? "na inclinação mínima do DN " + dn + " (" + fmt(imin, 1) + "%)" : "manteve " + fmt(alvo, 2) + "%") + " — a jusante desceu " + fmt(dl * 100, 1) + " cm");
    });
    /* --- o resultado: as ops e o estado novo (para conferir na rede) */
    /* ⚠ TODA op de trecho tem de ser válida para o editor (revisão cruzada do Codex, 20/12/2026, item 3). Antes: `normTrecho(o) || t` e
       `if (n) tNovos.push(n)` — subir 3 mm um tubo de água preso nos vizinhos deitados devolvia SUCESSO com uma ponte vertical de 3 mm que o
       normTrecho recusa (o tubo mínimo é de 5 mm). A op inválida ia no lote e ficava FORA da rede usada para conferi-lo (o editor a descartava
       e o nó ficava aberto). Agora o arraste inteiro é recusado com o motivo. tools/test-hid-arrastar-angulos.js [9] */
    var ops = [], mudaram = [], tNovos = [], invalidos = [];
    TS.forEach(function (t) {
      var g = G[t.id];
      if (g.mudou && !(igual(g.p1, t.p1) && igual(g.p2, t.p2))) { var o = opTrecho(I, t, g.p1, g.p2), n0 = I.normTrecho(o); ops.push(o); mudaram.push(t.id); if (n0) tNovos.push(n0); else { invalidos.push("o tubo " + t.id + " ficaria com " + fmt(dist(g.p1, g.p2) * 100, 1) + " cm (menos que o mínimo de 0,5 cm)"); tNovos.push(t); } }
      else tNovos.push(t);
    });
    pontes.forEach(function (p) {
      var b = p.base, o = { op: "trecho", id: p.id, sistema: b.sistema, material: b.material, dn: b.dn, p1: r4p(p.p1), p2: r4p(p.p2) };
      ["pn", "classe", "serie", "iso"].forEach(function (k) { if (b[k] != null && b[k] !== "") o[k] = b[k]; });
      if (p.tomada) { o.continua = p.tomada; if (b.tomada) o.tomada = b.tomada; }
      ops.push(o); var n = I.normTrecho(o); if (n) tNovos.push(n);
      else invalidos.push("o trecho " + (Math.abs(p.p1.x - p.p2.x) + Math.abs(p.p1.z - p.p2.z) <= TOL ? "vertical" : "novo") + " na ponta de " + b.id + " teria " + fmt(dist(p.p1, p.p2) * 100, 1) + " cm — não cabe (o tubo mínimo é de 0,5 cm); arraste mais, ou use Tab para o modo antigo");
    });
    if (invalidos.length) return falha("Arraste recusado: " + invalidos[0] + ".");
    var pNovos = PS.map(function (p) {
      if (NOVA.p[p.id]) return NOVA.p[p.id];
      var ch = PCH[p.id]; if (!ch) return p;
      var o = opPeca(p, ch.y); o.x = r4(ch.x); o.z = r4(ch.z); if (ch.prof != null) o.prof = ch.prof; ops.push(o);
      return I.normPeca(o) || p;
    });
    var E1 = {}; Object.keys(estado || {}).forEach(function (k) { E1[k] = estado[k]; });
    E1.instalacoes = {}; Object.keys(ins).forEach(function (k) { E1.instalacoes[k] = ins[k]; });
    E1.instalacoes.trechos = tNovos; E1.instalacoes.pecas = pNovos;
    /* a caixa-família: "mover" (planta) + "elevar" (cota) — as ops de sempre do editor (js/bimedit.js, js/bimelevar.js) */
    if (Object.keys(MF).length || Object.keys(NOVA.f).length) {
      E1.familias = arr(estado.familias).map(function (f) {
        if (f && NOVA.f[String(f.id)]) return NOVA.f[String(f.id)];
        var ch = f && FCH[String(f.id)]; if (!ch) return f;
        var dyF = r4(ch.y - num(f.y, 0));
        ops.push({ op: "mover", id: f.id, cx: r4(ch.x), cz: r4(ch.z) });
        if (Math.abs(dyF) > 1e-6) ops.push({ op: "elevar", ids: [f.id], dy: dyF });   // hid:ok 0,001 mm
        var f2 = {}; Object.keys(f).forEach(function (k) { f2[k] = f[k]; }); f2.x = r4(ch.x); f2.y = r4(ch.y); f2.z = r4(ch.z); return f2;
      });
    }
    var R1 = I.rede(E1, avaliarFam);
    /* conexões trocadas (o ângulo mudou) */
    function chave(c) { return arr(c.ramos).slice().sort().join("|") + "@" + c.sistema; }
    var antes = {}; R0.conexoes.forEach(function (c) { (antes[chave(c)] = antes[chave(c)] || []).push(c.tipo); });
    var trocas = [];
    R1.conexoes.forEach(function (c) {
      var a = antes[chave(c)]; if (!a || a.indexOf(c.tipo) >= 0) return;
      if (!arr(c.ramos).some(function (id) { return mudaram.indexOf(id) >= 0; })) return;
      trocas.push({ id: c.id, de: a[0], para: c.tipo, ramos: c.ramos, x: c.x, y: c.y, z: c.z });
      avisos.push("conexão trocada: " + I.nomeConexao(a[0], c.material).toLowerCase() + " → " + I.nomeConexao(c.tipo, c.material).toLowerCase() + " (" + c.ramos.join(" × ") + ")");
    });
    /* ÂNGULO SEM CONEXÃO: no nó de dois tubos que mudou, o ângulo entre eles tem de ser o de uma conexão (reta, 22,5°,
       45°, 90°) — a rede escolhe o joelho pelo mais perto, então um 135° viraria um "joelho 90°" que não existe */
    var angulos = [], PADRAO = [180, 157.5, 135, 90], porT1 = {}, vistos = {};
    tNovos.forEach(function (t) { porT1[t.id] = t; });
    R1.conexoes.forEach(function (c) {
      var rs = arr(c.ramos); if (rs.length !== 2 || !rs.some(function (id) { return mudaram.indexOf(id) >= 0 || pontes.some(function (p) { return p.id === id; }); })) return;
      var k = rs.slice().sort().join("|"); if (vistos[k]) return; vistos[k] = 1;
      var t1 = porT1[rs[0]], t2 = porT1[rs[1]]; if (!t1 || !t2) return;
      var N = { x: c.x, y: c.y, z: c.z };
      if (interior(N, t1.p1, t1.p2, TOL) != null || interior(N, t2.p1, t2.p2, TOL) != null) return;
      function fora(t) { return dist(t.p1, N) <= dist(t.p2, N) ? unit(t.p1, t.p2) : unit(t.p2, t.p1); }
      var ang = Math.acos(Math.max(-1, Math.min(1, dot(fora(t1), fora(t2))))) * 180 / Math.PI;
      if (!PADRAO.some(function (a) { return Math.abs(ang - a) <= 2.5; })) {
        angulos.push({ ramos: rs, angulo: Math.round(ang * 10) / 10, x: c.x, y: c.y, z: c.z });
        avisos.push("ângulo de " + fmt(180 - ang, 1) + "° entre " + rs.join(" × ") + ": não existe conexão (só 22,5°, 45° e 90°)");
      }
    });
    /* ligação desfeita (ponta solta nova) e tubo curto demais para as conexões */
    var n0 = {}; R0.pontasLivres.forEach(function (l) { n0[l.trecho] = (n0[l.trecho] || 0) + 1; });
    var n1 = {}; R1.pontasLivres.forEach(function (l) { n1[l.trecho] = (n1[l.trecho] || 0) + 1; });
    var quebras = Object.keys(n1).filter(function (id) { return n1[id] > (n0[id] || 0); });
    var curtos = [];
    tNovos.forEach(function (t) {
      if (mudaram.indexOf(t.id) < 0 && !pontes.some(function (p) { return p.id === t.id; })) return;
      var L = dist(t.p1, t.p2), zp = { p1: 0, p2: 0 };
      R1.conexoes.forEach(function (c) {
        if (arr(c.ramos).indexOf(t.id) < 0) return;
        ["p1", "p2"].forEach(function (k) { if (dist(c, t[k]) <= TOL) zp[k] = Math.max(zp[k], zConexao(c, t.dn)); });
      });
      var z = zp.p1 + zp.p2;
      var livre = L - z, pb = bolsaTubo(t);
      /* (13/11/2026) o tubo que NÃO ficou mais curto que antes não é "curto por causa do arraste": o vertical de 0,38 m entre duas curvas longas DN 50
         só ANDOU de lado e era acusado (falso positivo). O aviso fica para o que o arraste encurtou */
      var t0c = porT[t.id]; if (t0c && L >= dist(t0c.p1, t0c.p2) - TOL) return;
      if (livre < pb) curtos.push({ id: t.id, comprimento: r4(L), livre: r4(livre), bolsa: r4(pb) });
    });
    curtos.forEach(function (c) { avisos.push("o tubo " + c.id + " ficou CURTO: " + fmt(c.comprimento * 100, 1) + " cm, sobram " + fmt(Math.max(0, c.livre) * 100, 1) + " cm entre as conexões (a bolsa pede " + fmt(c.bolsa * 100, 1) + " cm)"); });
    quebras.forEach(function (id) { avisos.push("a ligação do tubo " + id + " se desfaz (ponta solta nova)"); });
    var res = { ok: true, erro: "", ops: ops, avisos: avisos, conflitos: conflitos, corrigir: [], confirmar: false, curtos: curtos, quebras: quebras, trocas: trocas, angulos: angulos,
                mudaram: mudaram, pontes: pontes.map(function (p) { return p.id; }), d: r4p(d), modo: modo, estado1: E1 };
    if (conflitos.length && modo !== "mudarSaida") {
      res.ok = false; res.ops = [];
      res.erro = "Não cabe: " + conflitos[0].texto + " — a jusante precisa descer " + fmt(conflitos[0].falta * 100, 1) + " cm.";
      if (!opts._semCorrigir) res.corrigir = corrigir(estado, avaliarFam, alvos, d, opts, res);
      return res;
    }
    if ((curtos.length || quebras.length || angulos.length) && !opts.confirmar) {
      res.ok = false; res.confirmar = true;
      res.erro = (curtos.length ? "O tubo " + curtos[0].id + " fica mais curto que as bolsas das conexões" : (quebras.length ? "A ligação do tubo " + quebras[0] + " se desfaz" :
        "Fica um ângulo de " + fmt(180 - angulos[0].angulo, 1) + "° entre " + angulos[0].ramos.join(" × ") + " sem conexão que o faça")) + ": confirme para aplicar mesmo assim.";
    }
    return res;
  }
  /* as opções do Corrigir quando a descida bate na saída fixa — cada uma já com as ops (a tela só aplica) */
  function corrigir(estado, avaliarFam, alvos, d, opts, res0) {
    var out = [], base = {}; Object.keys(opts || {}).forEach(function (k) { base[k] = opts[k]; }); base._semCorrigir = true; base.confirmar = true;
    function com(m) { var o = {}; Object.keys(base).forEach(function (k) { o[k] = base[k]; }); o.inclinacao = m; return o; }
    var I = BI(), c0 = res0.conflitos[0];
    var ra = arrastar(estado, avaliarFam, alvos, d, com("aceitar"));
    out.push({ id: "aceitar", rotulo: "Aceitar a inclinação menor (na mínima do DN)", ok: !!ra.ok, ops: ra.ok ? ra.ops : [], avisos: ra.avisos, erro: ra.ok ? "" : (ra.erro || "ainda não cabe") });
    var rm = arrastar(estado, avaliarFam, alvos, d, com("mudarSaida"));
    var aparelho = rm.conflitos && rm.conflitos.some(function (c) { return c.tipo === "aparelho" || c.tipo === "tubo"; });
    out.push({ id: "mudarSaida", rotulo: "Descer a cota de saída (" + fmt(c0.falta * 100, 1) + " cm)", ok: !!rm.ops.length && !aparelho, ops: !aparelho ? rm.ops : [], avisos: rm.avisos, erro: aparelho ? "a saída é ponto de aparelho ou junção num tubo: não desce" : "" });
    /* rota alternativa: o trecho que chega na saída fixa é refeito pelo traçado automático (js/hidligar.js) */
    var L = dep("HidLigar", "./hidligar.js"), rr = null, W = c0 && c0.trecho ? (res0.estado1.instalacoes.trechos.filter(function (t) { return t.id === c0.trecho; })[0]) : null;
    if (L && L.ligar && W && (c0.tipo === "peca" || c0.tipo === "continua")) {
      try {
        var semW = {}; Object.keys(res0.estado1).forEach(function (k) { semW[k] = res0.estado1[k]; });
        semW.instalacoes = {}; Object.keys(res0.estado1.instalacoes).forEach(function (k) { semW.instalacoes[k] = res0.estado1.instalacoes[k]; });
        semW.instalacoes.trechos = res0.estado1.instalacoes.trechos.filter(function (t) { return t.id !== W.id; });
        var A = { tipo: "ponta", trecho: W.id, x: W.p1.x, y: W.p1.y, z: W.p1.z, sistema: W.sistema, dn: W.dn };
        var Bp = c0.tipo === "peca" ? { tipo: "peca", id: c0.id, x: c0.x, y: c0.y, z: c0.z, sistema: W.sistema, dn: W.dn } : { tipo: "ponta", x: W.p2.x, y: W.p2.y, z: W.p2.z, sistema: W.sistema, dn: W.dn };
        rr = L.ligar(semW, avaliarFam, A, Bp, { piso: W.p1.y, semSeguir: true });   /* a rota alternativa: sem o "seguir o tubo" (que arrasta a caixa e voltaria aqui) */
      } catch (e) { rr = null; }
    }
    if (rr && rr.ok && rr.opcoes.length) {
      var ra2 = arrastar(estado, avaliarFam, alvos, d, com("mudarSaida"));
      /* o arraste sem a descida da saída: as ops de antes do conflito, sem o trecho W (a rota o substitui) */
      var manter = arrastar(estado, avaliarFam, alvos, d, com("aceitar"));
      var baseOps = (manter.ops.length ? manter.ops : ra2.ops).filter(function (o) { return o.id !== W.id && !(o.op === "peca" && o.id === c0.id); });
      out.push({ id: "rota", rotulo: "Rota alternativa até a saída (" + rr.opcoes[0].nome + ")", ok: true, ops: baseOps.concat([{ op: "apagar", id: W.id }]).concat(rr.opcoes[0].ops), avisos: rr.opcoes[0].avisos || [] });
    } else out.push({ id: "rota", rotulo: "Rota alternativa até a saída", ok: false, ops: [], erro: rr && rr.erro ? rr.erro : "o traçado automático não achou outra rota" });
    return out;
  }

  /* ================================================================ ENCAIXE MAGNÉTICO
   * O eixo do tubo arrastado (ou o ponto, no tubo vertical/conexão) encaixa: em outro tubo PARALELO (alinhado), na
   * face da parede (tubo encostado: o eixo a DE/2 da face), no eixo da parede (embutido) e nos eixos da grade.
   * opts.tol (m), opts.ref = { a, b } (o eixo arrastado, em planta) ou { p } (ponto). Só a componente NORMAL ao eixo
   * é encaixada (a de ao longo do eixo fica como o mouse). */
  function linhasDe(estado, fora, de, extra) {
    var L = [], ins = (estado && estado.instalacoes) || {};
    /* 25/12/2026: o eixo do tubo arrastado também alinha com a boca da louça, a caixa e a coluna (js/hidguias.js) */
    arr(extra).forEach(function (l) { if (l.tipo !== "boca" && l.tipo !== "caixa" && l.tipo !== "coluna") return; L.push({ a: l.a, b: l.b, tipo: l.tipo, texto: "alinhado " + l.rotulo }); });
    arr(ins.trechos).forEach(function (t) { if (fora[t.id] || hlen(t.p1, t.p2) <= 0.02) return; L.push({ a: { x: t.p1.x, z: t.p1.z }, b: { x: t.p2.x, z: t.p2.z }, tipo: "tubo", texto: "alinhado ao tubo " + t.id }); });
    arr(estado && estado.caixas).forEach(function (c) {
      if (c.tipo !== "parede" || !(c.comprimento > 0)) return;
      var co = Math.cos(c.rotY || 0), si = Math.sin(c.rotY || 0), ux = co, uz = -si, nx = -uz, nz = ux, h = c.comprimento / 2, e = (c.espessura || 0) / 2;
      function lin(off, tipo, texto) { L.push({ a: { x: c.cx - ux * h + nx * off, z: c.cz - uz * h + nz * off }, b: { x: c.cx + ux * h + nx * off, z: c.cz + uz * h + nz * off }, tipo: tipo, texto: texto, parede: c.id, face: Math.abs(off) - (tipo === "face" ? 0 : 0) }); }
      lin(0, "eixoParede", "no eixo da parede (embutido)");
      [1, -1].forEach(function (s) { lin(s * (e + de / 2), "face", "encostado na parede (face a " + fmt(de / 2 * 100, 1) + " cm do eixo)"); L[L.length - 1].faceOff = s * e; L[L.length - 1].cx = c; });
    });
    arr(estado && estado.eixos).forEach(function (e) { L.push({ a: { x: e.x0, z: e.z0 }, b: { x: e.x1, z: e.z1 }, tipo: "eixo", texto: "no eixo " + e.nome }); });
    return L;
  }
  function encaixe(estado, alvos, d, opts) {
    opts = opts || {};
    var tol = num(opts.tol, 0.08), fora = {}, ins = (estado && estado.instalacoes) || {}, porT = {};
    arr(ins.trechos).forEach(function (t) { porT[t.id] = t; });
    arr(alvos).forEach(function (a) { fora[txt(a).replace(/^edit:/, "")] = 1; });
    var ref = opts.ref, de = num(opts.de, 0.05);
    if (!ref) {
      var t0 = arr(alvos).map(function (a) { return porT[txt(a).replace(/^edit:/, "")]; }).filter(Boolean)[0];
      if (t0) { de = num(opts.de, 0) || (t0.dn || 50) / 1000; ref = hlen(t0.p1, t0.p2) > 0.02 ? { a: { x: t0.p1.x, z: t0.p1.z }, b: { x: t0.p2.x, z: t0.p2.z } } : { p: { x: t0.p1.x, z: t0.p1.z } }; }
    }
    var out = { d: { x: d.x, y: d.y || 0, z: d.z }, guia: null, distParede: null };
    if (!ref) return out;
    var L = linhasDe(estado, fora, de, opts.extra);
    function nrm(a, b) { var dx = b.x - a.x, dz = b.z - a.z, l = Math.sqrt(dx * dx + dz * dz) || 1; return { ux: dx / l, uz: dz / l, nx: -dz / l, nz: dx / l }; }
    var cands = [];
    if (ref.a) {
      var R = nrm(ref.a, ref.b), A = { x: ref.a.x + d.x, z: ref.a.z + d.z };
      L.forEach(function (l) {
        var N = nrm(l.a, l.b); if (Math.abs(R.ux * N.uz - R.uz * N.ux) > 0.01) return;   /* só paralela */
        var delta = (A.x - l.a.x) * R.nx + (A.z - l.a.z) * R.nz;
        cands.push({ l: l, delta: delta, n: { x: R.nx, z: R.nz } });
      });
    } else {
      var Q = { x: ref.p.x + d.x, z: ref.p.z + d.z };
      L.forEach(function (l) { var N = nrm(l.a, l.b); cands.push({ l: l, delta: (Q.x - l.a.x) * N.nx + (Q.z - l.a.z) * N.nz, n: { x: N.nx, z: N.nz } }); });
    }
    /* a distância à face de parede mais perto (a cota temporária), com ou sem encaixe */
    cands.forEach(function (c) { if (c.l.tipo === "face") { var df = Math.abs(c.delta) + de / 2; if (out.distParede == null || df < out.distParede) out.distParede = r4(df); } });
    var ok = cands.filter(function (c) { return Math.abs(c.delta) <= tol; }).sort(function (a, b) { return Math.abs(a.delta) - Math.abs(b.delta); });
    if (!ok.length) return out;
    var c1 = ok[0]; out.d.x = r4(d.x - c1.delta * c1.n.x); out.d.z = r4(d.z - c1.delta * c1.n.z); out.guia = { tipo: c1.l.tipo, texto: c1.l.texto, a: c1.l.a, b: c1.l.b };
    if (!ref.a) {   /* ponto: um segundo encaixe numa linha que cruza a primeira */
      var Q2 = { x: ref.p.x + out.d.x, z: ref.p.z + out.d.z }, n1 = c1.n;
      var c2 = ok.slice(1).filter(function (c) { return Math.abs(c.n.x * n1.z - c.n.z * n1.x) > 0.5; })[0];
      if (c2) { var del2 = (Q2.x - c2.l.a.x) * c2.n.x + (Q2.z - c2.l.a.z) * c2.n.z; out.d.x = r4(out.d.x - del2 * c2.n.x); out.d.z = r4(out.d.z - del2 * c2.n.z); out.guia.texto += " · " + c2.l.texto; }
    }
    if (c1.l.tipo === "face") out.distParede = r4(de / 2);
    return out;
  }

  /* =================================================================================================================
   * TUBO COM REGISTRO (27/10/2026): o registro/válvula mora NO EIXO do tubo e DIVIDE o trecho em duas metades (a de antes
   * termina na face 1, a de depois começa na face 2). Mover uma metade deixava a ponta presa no registro (o tubo girava em
   * torno dele). Agora, quando o movimento afeta um trecho que tem registro, o arraste pergunta:
   *   "junto"  — o registro ANDA com o tubo, na mesma posição relativa (tira o registro, junta as metades, move o tubo inteiro
   *              e põe o registro de volta no mesmo ponto proporcional do eixo);
   *   "lugar"  — o registro FICA; a metade movida desgruda da face e uma perna nova (trecho) religa a face à ponta nova — as
   *              conexões (joelhos/tês) nascem da geometria, pelo motor do hidro (BimInst.rede), nada fica solto;
   *   (cancelar é da tela: nada muda).
   * Tudo no MESMO lote do arraste (um Ctrl+Z desfaz o movimento, as pernas e o registro).
   * ================================================================================================================= */
  function idsDe(alvos) { return arr(alvos).map(function (a) { return txt(a).replace(/^edit:/, ""); }); }
  function tolReg(I) { return (I.TOL || 0.001) + 0.002; }
  function estadoCom(estado, trechos, acessorios) {
    var E1 = {}; Object.keys(estado || {}).forEach(function (k) { E1[k] = estado[k]; });
    var ins = {}; Object.keys((estado && estado.instalacoes) || {}).forEach(function (k) { ins[k] = estado.instalacoes[k]; });
    if (trechos) ins.trechos = trechos;
    if (acessorios) { if (acessorios.length) ins.acessorios = acessorios; else delete ins.acessorios; }
    E1.instalacoes = ins; return E1;
  }
  /* os registros cujas metades o arraste move: [{ id, nome, sistema, lados: {a, b}, antes, depois }] */
  function registrosAfetados(estado, alvos) {
    var I = BI(); if (!I) return [];
    var ins = (estado && estado.instalacoes) || {}, ids = idsDe(alvos), TS = arr(ins.trechos), tol = tolReg(I), out = [];
    arr(ins.acessorios).forEach(function (a) {
      if (!a || !a.a || !a.b) return;
      var ant = null, dep = null;
      TS.forEach(function (t) {
        if (t.sistema !== a.sistema) return;
        if (!ant && dist(t.p2, a.a) <= tol && dist(t.p1, a.a) > tol) ant = t;   /* a metade de ANTES termina na face 1 */
        if (!dep && dist(t.p1, a.b) <= tol && dist(t.p2, a.b) > tol) dep = t;   /* a de DEPOIS começa na face 2 */
      });
      var lados = { a: ant && ids.indexOf(ant.id) >= 0 ? ant.id : null, b: dep && ids.indexOf(dep.id) >= 0 ? dep.id : null };
      if (lados.a || lados.b) out.push({ id: a.id, nome: a.nome || "registro", sistema: a.sistema, lados: lados, antes: ant ? ant.id : null, depois: dep ? dep.id : null });
    });
    return out;
  }
  function falhaReg(e) { return { ok: false, erro: e, ops: [], avisos: [], conflitos: [], corrigir: [], curtos: [], quebras: [], trocas: [], mudaram: [], pontes: [] }; }
  function opDoResultado(r, id) { return arr(r.ops).filter(function (o) { return o.op === "trecho" && o.id === id; })[0] || null; }

  function moverJunto(estado, avaliarFam, alvos, d, opts, regs) {
    var I = BI(), ins = estado.instalacoes, tol = tolReg(I), acs = arr(ins.acessorios);
    var TS = arr(ins.trechos).map(function (t) { var c = {}; Object.keys(t).forEach(function (k) { c[k] = t[k]; }); return c; }), mapa = {};
    function res(id) { while (mapa[id] != null) id = mapa[id]; return id; }
    function tr(id) { return TS.filter(function (t) { return t.id === id; })[0] || null; }
    var lista = regs.map(function (r) { return { r: r, acc: acs.filter(function (x) { return x.id === r.id; })[0] }; }).filter(function (q) { return q.acc && q.r.antes && q.r.depois; });
    if (lista.length !== regs.length) return falhaReg("Não deu para juntar as metades do tubo ao redor do registro.");
    var u0 = lista[0].acc.dir;
    lista.sort(function (p, q) { return dot(p.acc.centro, u0) - dot(q.acc.centro, u0); });
    var raizes = {};
    lista.forEach(function (q) {
      var ant = tr(res(q.r.antes)), dep = tr(res(q.r.depois));
      if (!ant || !dep || ant.id === dep.id) return;
      ant.p2 = { x: dep.p2.x, y: dep.p2.y, z: dep.p2.z }; mapa[dep.id] = ant.id; TS.splice(TS.indexOf(dep), 1);
    });
    lista.forEach(function (q) {
      var raiz = tr(res(q.r.antes)); if (!raiz) return;
      var L0 = dist(raiz.p1, raiz.p2), u = unit(raiz.p1, raiz.p2);
      q.raiz = raiz.id; q.frac = L0 > 1e-9 ? dot(sub(q.acc.centro, raiz.p1), u) / L0 : 0.5;
      raizes[raiz.id] = 1;
    });
    var ids = []; idsDe(alvos).forEach(function (a) { var x = res(a); if (ids.indexOf(x) < 0) ids.push(x); });
    var E1 = estadoCom(estado, TS, []);
    var r = arrastar(E1, avaliarFam, ids, d, opts);
    if (!r.ok) return r;
    var apagar = [], repor = [];
    for (var i = lista.length - 1; i >= 0; i--) apagar.push({ op: "apagar", id: lista[i].acc.id });   /* de trás para frente: cada apagar emenda a metade seguinte */
    for (var j = 0; j < lista.length; j++) {
      var q2 = lista[j], a2 = q2.acc, rt = opDoResultado(r, q2.raiz) || (function () { var t0 = tr(q2.raiz); return { p1: t0.p1, p2: t0.p2 }; })();
      var Ln = dist(rt.p1, rt.p2), un = unit(rt.p1, rt.p2), sn = q2.frac * Ln, Lr = a2.comprimento;
      if (sn - Lr / 2 < tol * 2 || sn + Lr / 2 > Ln - tol * 2) return falhaReg("O registro " + a2.id + " não cabe no tubo depois deste movimento (sobraria menos tubo que o corpo dele). Mova menos ou escolha \"Deixar no lugar\".");
      var c = add(rt.p1, mul(un, sn));
      var o = { op: "acessorio", id: a2.id, famId: a2.famId, tipoId: a2.tipoId, x: r4(c.x), y: r4(c.y), z: r4(c.z), comprimento: a2.comprimento, trecho: q2.r.antes, novoId: q2.r.depois };
      if (a2.giro) o.giro = a2.giro;
      repor.push(o);
    }
    var out = {}; Object.keys(r).forEach(function (k) { out[k] = r[k]; });
    out.ops = apagar.concat(arr(r.ops), repor);
    out.avisos = arr(r.avisos).concat(lista.map(function (q) { return "o registro " + q.acc.id + " andou junto com o tubo"; }));
    out.registroModo = "junto"; out.registros = regs;
    return out;
  }

  function deixarNoLugar(estado, avaliarFam, alvos, d, opts, regs) {
    var I = BI(), ins = estado.instalacoes, tol = tolReg(I), acs = arr(ins.acessorios);
    var tira = {}; regs.forEach(function (r) { tira[r.id] = 1; });
    var E1 = estadoCom(estado, null, acs.filter(function (a) { return !tira[a.id]; }));   /* sem o registro a ponta do tubo é solta: anda paralela, não gira em torno dele */
    var r = arrastar(E1, avaliarFam, alvos, d, opts);
    if (!r.ok) return r;
    var ops = arr(r.ops).slice(), seq = 0, novos = [], falhou = null;
    function idPerna(base) { var id; do { id = base + "-rg" + (++seq); } while (arr(ins.trechos).some(function (t) { return t.id === id; }) || ops.some(function (o) { return o.id === id; }) || novos.some(function (o) { return o.id === id; })); return id; }
    var LIMPAR = ["continua", "juntaIni", "juntaFim", "juntaMotivo", "comentarios", "pecaIni", "pecaFim", "tomada", "faseCriada", "faseDemolida"];
    function perna(opMeia, p1, p2) {
      var o = {}; Object.keys(opMeia).forEach(function (k) { o[k] = opMeia[k]; });
      LIMPAR.forEach(function (k) { delete o[k]; });
      o.id = idPerna(opMeia.id); o.p1 = r4p(p1); o.p2 = r4p(p2); return o;
    }
    /* a religação: um TOCO reto saindo da face do registro (no eixo dele) + a perna até a ponta nova do tubo; a ponta do tubo
       encurta o tamanho do toco, para a perna fechar certinho. Assim há tubo reto entre a face e a curva: os dois joelhos
       (face -> perna e perna -> tubo) nascem da geometria, pelo motor (BimInst.rede). Movimento só ao longo do eixo: uma perna reta. */
    function trocar(o) { for (var q = 0; q < ops.length; q++) if (ops[q].id === o.id && ops[q].op === "trecho") { ops[q] = o; return; } }
    for (var i = 0; i < regs.length; i++) {
      var rg = regs[i], acc = acs.filter(function (x) { return x.id === rg.id; })[0]; if (!acc) continue;
      var Ls = Math.max(0.10, 3 * num(acc.dn, 25) / 1000);
      [{ lado: "b", face: acc.b, k: "p1", sinal: 1 }, { lado: "a", face: acc.a, k: "p2", sinal: -1 }].forEach(function (z) {
        var id = rg.lados[z.lado]; if (!id) return;
        var o0 = opDoResultado(r, id); if (!o0 || dist(o0[z.k], z.face) <= tol) return;
        var o = {}; Object.keys(o0).forEach(function (kk) { o[kk] = o0[kk]; });
        var v = sub(o[z.k], z.face), reto = len(v) > 1e-9 && len({ x: v.y * acc.dir.z - v.z * acc.dir.y, y: v.z * acc.dir.x - v.x * acc.dir.z, z: v.x * acc.dir.y - v.y * acc.dir.x }) <= 1e-4 * len(v) + 1e-6;
        if (reto) {   /* o tubo só correu ao longo do eixo do registro: uma perna reta basta (não precisa de curva) */
          if (dot(v, acc.dir) * z.sinal < 0) { falhou = "O tubo entraria no corpo do registro " + rg.id + "."; return; }
          novos.push(z.sinal > 0 ? perna(o0, z.face, o[z.k]) : perna(o0, o[z.k], z.face)); return;
        }
        var outra = z.k === "p1" ? "p2" : "p1", u = unit(o[z.k], o[outra]), Lo = dist(o.p1, o.p2);
        if (Lo < Ls + 0.10) { falhou = "O trecho " + id + " ficaria curto demais para religar o registro " + rg.id + " (precisa de ao menos " + fmt((Ls + 0.10) * 100, 0) + " cm)."; return; }
        var ponta = add(o[z.k], mul(u, Ls)), S = add(z.face, mul(acc.dir, z.sinal * Ls));
        o[z.k] = r4p(ponta); trocar(o);
        if (z.sinal > 0) { novos.push(perna(o0, z.face, S)); novos.push(perna(o0, S, ponta)); }
        else { novos.push(perna(o0, ponta, S)); novos.push(perna(o0, S, z.face)); }
      });
    }
    if (falhou) return falhaReg(falhou);
    ops = ops.concat(novos);
    /* a conferência: depois disto nenhuma face do registro pode ficar sem tubo ligado nela */
    var tNovos = arr(ins.trechos).map(function (t) { var o = opDoResultado({ ops: ops }, t.id); return o ? (I.normTrecho(o) || t) : t; });
    novos.forEach(function (o) { var n = I.normTrecho(o); if (n) tNovos.push(n); });
    var R2 = I.rede(estadoCom(estado, tNovos, null), avaliarFam), soltas = [];
    regs.forEach(function (rg) { arr(R2.conectoresLivres).forEach(function (c) { if (c && (c.famInst === rg.id || String(c.id || "").indexOf(rg.id + ":") === 0)) soltas.push(c.id); }); });
    if (soltas.length) return falhaReg("Deixar o registro no lugar deixaria a face dele solta (" + soltas.join(", ") + "): nada foi aplicado.");
    var out = {}; Object.keys(r).forEach(function (k) { out[k] = r[k]; });
    out.ops = ops;
    out.avisos = arr(r.avisos).concat(regs.map(function (g) { return "o registro " + g.id + " ficou no lugar; " + novos.length + " perna(s) de tubo religam as faces dele"; }));
    out.registroModo = "lugar"; out.registros = regs; out.pernas = novos.map(function (o) { return o.id; });
    return out;
  }
  /* O ARRASTE DA TELA (pedido 276, 30/12/2026): primeiro a conta de sempre; se ela recusa o tubo de lado ("a ponta está presa no aparelho", "está ALINHADO com…"), o tubo anda
     paralelo e leva a rede ligada nele, com um desvio curto se preciso (js/hidligado.js): a mesma conta do Mover. A prévia mostra antes de soltar, e Tab continua sendo o modo
     em que o vizinho gira. Conflito e confirmação seguem no Corrigir, sem mudança. */
  function arrastarOuLevar(estado, avaliarFam, alvos, d, opts) {
    var r = arrastar(estado, avaliarFam, alvos, d, opts); if (r.ok || r.confirmar || arr(r.conflitos).length || !opts || !opts.manterAngulos || opts.ponta) return r;
    var H = dep("HidLigado", "./hidligado.js"), q = H && H.arrastarTubo ? H.arrastarTubo(estado, avaliarFam, alvos, d) : null; return q || r;
  }
  /* o arraste que conhece o registro. opts.registro = "junto" | "lugar"; sem a escolha devolve { ok:false, pergunta:true, registros } */
  function arrastarComRegistro(estado, avaliarFam, alvos, d, opts) {
    opts = opts || {};
    var I = BI(), regs = I && !opts.ponta ? registrosAfetados(estado, alvos) : [];
    if (!regs.length) return arrastar(estado, avaliarFam, alvos, d, opts);
    if (opts.registro !== "junto" && opts.registro !== "lugar") { var f = falhaReg("O trecho tem registro (" + regs.map(function (g) { return g.nome; }).join(", ") + "): escolha mover junto ou deixar no lugar."); f.pergunta = true; f.registros = regs; return f; }
    return opts.registro === "junto" ? moverJunto(estado, avaliarFam, alvos, d, opts, regs) : deixarNoLugar(estado, avaliarFam, alvos, d, opts, regs);
  }

  /* =====================================================================
   * GIRAR O JOELHO (F2 da noite de 29/11/2026) — "se eu clicar no joelho e puxar para um lado, ele puxa fácil, reposiciona
   * de acordo com o que é aceito: 45, 90, 180 graus."
   *   BimInstArr.girarJoelho(estado, avaliarFam, cxId, cursor{x,z}, opts) → o mesmo formato do arrastar
   *     { ok, erro, ops[], avisos[], confirmar, curtos[], quebras[], angulos[], trocas[], mudaram[], d, modo:"girar",
   *       angulo (90|135|180: o ângulo do joelho entre as pernas), reto, N2, estado1 }
   *   Vale para a conexão com EXATAMENTE 2 trechos do mesmo sistema, deitados (nenhum vertical). As pontas de lá (A e B) ficam
   *   FIXAS; o canto N vai para N' — o candidato mais perto do cursor (planta) entre:
   *     · as interseções das retas por A e por B nas 8 direções (de 45° em 45°) em que o joelho fica a 90° ou 135°
   *       (conexão de 90° ou de 45°; o agudo de 45° não existe) e as pernas têm ≥ 5 cm;
   *     · RETO (180°): N' sobre o segmento AB, se AB está numa direção de 45° em 45° — as duas pernas viram UM trecho só
   *       (o de montante guarda o id, o outro é apagado) e o joelho some, sem luva.
   *   Cota: sem gravidade, interpolada de A a B (igual à de N quando A e B estão na mesma cota). Esgoto/pluvial: as duas pernas
   *   ficam com a MESMA declividade de A a B; abaixo da mínima do DN → recusa (nunca sobe contra o escoamento).
   *   Cursor a mais de 1,5 m de todos os candidatos → recusa. */
  var S45 = Math.SQRT1_2, DIR8 = [{ x: 1, z: 0 }, { x: S45, z: S45 }, { x: 0, z: 1 }, { x: -S45, z: S45 }, { x: -1, z: 0 }, { x: -S45, z: -S45 }, { x: 0, z: -1 }, { x: S45, z: -S45 }];
  var GIRAR_MAX = 1.5, GIRAR_PERNA = 0.05;
  function falhaG(e) { return { ok: false, erro: e, ops: [], avisos: [], conflitos: [], corrigir: [], confirmar: false, curtos: [], quebras: [], trocas: [], angulos: [], mudaram: [], pontes: [], modo: "girar" }; }
  function nomeAngulo(ang) { return ang >= 179 ? "reto: o joelho sai" : (ang >= 134 ? "joelho 45°" : "joelho 90°"); }
  /* a conexão serve para girar? { erro } ou { I, R0, c, N, grav, legs[2] = { t, kN, far, kFar } } */
  function girarPrep(estado, avaliarFam, cxId) {
    var I = BI(); if (!I) return { erro: "Motor das instalações não carregado." };
    var ins = (estado && estado.instalacoes) || { trechos: [] }, TS = arr(ins.trechos), TOL = I.TOL, id = txt(cxId).replace(/^edit:/, "");
    var R0 = I.rede(estado, avaliarFam), c = R0.conexoes.filter(function (x) { return x.id === id; })[0];
    if (!c) return { erro: "Conexão não encontrada." };
    var N = { x: c.x, y: c.y, z: c.z }, legs = [];
    TS.forEach(function (t) {
      if (t.sistema !== c.sistema) return;
      var k = dist(t.p1, N) <= TOL ? "p1" : (dist(t.p2, N) <= TOL ? "p2" : null);
      if (k) legs.push({ t: t, kN: k, kFar: k === "p1" ? "p2" : "p1", far: cp(t[k === "p1" ? "p2" : "p1"]) });
      else if (interior(N, t.p1, t.p2, TOL) != null) legs.push({ t: t, kN: null });
    });
    if (legs.length !== 2 || legs.some(function (l) { return !l.kN; })) return { erro: "Só o joelho de 2 trechos gira (esta conexão tem " + legs.length + ")." };
    var ids = legs.map(function (l) { return l.t.id; });
    if (R0.ligacoes.some(function (l) { return ids.indexOf(l.trecho) >= 0 && dist(l, N) <= TOL + I.TOL_CONECTOR; })) return { erro: "O joelho está ligado a um aparelho ou caixa: não gira." };
    if (R0.continuacoes.some(function (k) { return ids.indexOf(k.trecho) >= 0 && dist(k, N) <= TOL; })) return { erro: "O joelho é a espera de um trecho que continua fora do modelo: não gira." };
    var vertical = legs.some(function (l) { var h = hlen(l.t.p1, l.t.p2); return h <= 0.02 || Math.abs(l.t.p1.y - l.t.p2.y) > 0.15 * h; });
    if (vertical) return { erro: "Uma das pernas é vertical ou muito inclinada: o joelho só gira entre tubos deitados." };
    if (arr(ins.acessorios).some(function (a) { return a && (ids.indexOf(txt(a.trecho)) >= 0 || (a.a && a.b && legs.some(function (l) { return dist(l.t.p1, a.a) <= 0.05 || dist(l.t.p2, a.a) <= 0.05 || dist(l.t.p1, a.b) <= 0.05 || dist(l.t.p2, a.b) <= 0.05; }))); })) return { erro: "Há registro numa das pernas: use o arraste do tubo." };
    var sis = I.SISTEMAS[c.sistema], grav = !!(sis && sis.gravidade);
    if (grav && legs[0].kN === legs[1].kN) return { erro: "As pernas não seguem o mesmo sentido do escoamento: o joelho não gira." };
    return { I: I, R0: R0, c: c, N: N, grav: grav, legs: legs, ins: ins, TS: TS };
  }
  function girarPossivel(estado, avaliarFam, cxId) {
    var p = girarPrep(estado, avaliarFam, cxId); if (p.erro) return { ok: false, erro: p.erro };
    return { ok: true, N: p.N, ids: p.legs.map(function (l) { return l.t.id; }) };
  }
  function girarJoelho(estado, avaliarFam, cxId, cursor, opts) {
    opts = opts || {};
    var pr = girarPrep(estado, avaliarFam, cxId); if (pr.erro) return falhaG(pr.erro);
    var I = pr.I, R0 = pr.R0, c = pr.c, N = pr.N, grav = pr.grav, TS = pr.TS, TOL = I.TOL;
    var cur = { x: num(cursor && cursor.x, NaN), z: num(cursor && cursor.z, NaN) };
    if (!isFinite(cur.x) || !isFinite(cur.z)) return falhaG("Cursor inválido.");
    /* f = a perna de montante (o N no fim dela); s = a de jusante */
    var f = pr.legs[0], s = pr.legs[1]; if (s.kN === "p2" && f.kN === "p1") { f = pr.legs[1]; s = pr.legs[0]; }
    var A = f.far, B = s.far, w = { x: B.x - A.x, z: B.z - A.z }, Lw = Math.sqrt(w.x * w.x + w.z * w.z), cands = [];
    function tem(P) { return cands.some(function (q) { return Math.abs(q.x - P.x) < 1e-3 && Math.abs(q.z - P.z) < 1e-3; }); }
    DIR8.forEach(function (da) {
      DIR8.forEach(function (db) {
        var cr = da.x * db.z - da.z * db.x; if (Math.abs(cr) < 1e-9) return;
        var dp = da.x * db.x + da.z * db.z, ang = Math.abs(dp) < 1e-6 ? 90 : (Math.abs(dp + S45) < 1e-6 ? 135 : 0); if (!ang) return;
        var sa = (w.x * db.z - w.z * db.x) / cr, sb = (w.x * da.z - w.z * da.x) / cr;
        if (sa < GIRAR_PERNA || sb < GIRAR_PERNA) return;
        var P = { x: A.x + sa * da.x, z: A.z + sa * da.z }; if (tem(P)) return;
        P.angulo = ang; P.reto = false; P.d = Math.sqrt(Math.pow(cur.x - P.x, 2) + Math.pow(cur.z - P.z, 2)); cands.push(P);
      });
    });
    var angAB = Math.atan2(w.z, w.x) * 180 / Math.PI;
    if (Lw >= 2 * GIRAR_PERNA && Math.abs(angAB / 45 - Math.round(angAB / 45)) * 45 <= 0.5) {
      var u = { x: w.x / Lw, z: w.z / Lw }, sc = Math.max(GIRAR_PERNA, Math.min(Lw - GIRAR_PERNA, (cur.x - A.x) * u.x + (cur.z - A.z) * u.z));
      var Pr = { x: A.x + u.x * sc, z: A.z + u.z * sc, angulo: 180, reto: true }; Pr.d = Math.sqrt(Math.pow(cur.x - Pr.x, 2) + Math.pow(cur.z - Pr.z, 2)); cands.push(Pr);
    }
    if (!cands.length) return falhaG("Com as pontas de lá onde estão, nenhum ângulo aceito (90°, 45° ou reto) fecha o joelho.");
    cands.sort(function (a, b) { return a.d - b.d; });
    var P = cands[0];
    if (P.d > GIRAR_MAX) return falhaG("O cursor está a " + fmt(P.d) + " m da posição aceita mais perto: puxe para perto dela (90°, 45° ou reto).");
    /* a cota de N' */
    var sA = Math.sqrt(Math.pow(P.x - A.x, 2) + Math.pow(P.z - A.z, 2)), sB = Math.sqrt(Math.pow(B.x - P.x, 2) + Math.pow(B.z - P.z, 2)), tot = sA + sB, yN;
    if (grav) {
      var decl = (A.y - B.y) / tot * 100, dmin = Math.max(I.declMinDn(c.sistema, f.t.dn), I.declMinDn(c.sistema, s.t.dn));
      if (decl < dmin - 1e-9) return falhaG("A declividade de ponta a ponta ficaria em " + fmt(decl, 2) + "% e a mínima do DN " + Math.max(num(f.t.dn, 0), num(s.t.dn, 0)) + " é " + fmt(dmin, 2) + "%: não gira (o esgoto não sobe contra o escoamento).");
      yN = A.y - (A.y - B.y) * sA / tot;
    } else yN = A.y + (B.y - A.y) * sA / tot;
    var N2 = { x: P.x, y: yN, z: P.z }, ops = [], mudaram = [], tNovos = [], E1 = {}, apagado = null, avisos = [], idMerge = f.t.id;
    if (P.reto) {
      var CH = ["material", "dn", "pn", "classe", "serie", "iso", "aplicacao"];
      if (CH.some(function (k) { return txt(f.t[k]) !== txt(s.t[k]); })) return falhaG("As duas pernas são de material, DN ou classe diferentes: o joelho não vira reto sem luva/redução.");
      var o = opTrecho(I, f.t, A, B);
      var um = function (t, key) { return key === "p1" ? { j: t.juntaIni, pc: t.pecaIni, cn: t.continua === "p1" || t.continua === "ambos" } : { j: t.juntaFim, pc: t.pecaFim, cn: t.continua === "p2" || t.continua === "ambos" }; };
      var e1 = um(f.t, f.kFar), e2 = um(s.t, s.kFar);
      ["juntaIni", "juntaFim", "juntaMotivo", "emenda", "pecaIni", "pecaFim", "continua"].forEach(function (k) { delete o[k]; });
      if (e1.j != null && e1.j !== "") o.juntaIni = e1.j;
      if (e2.j != null && e2.j !== "") o.juntaFim = e2.j;
      if (e1.pc != null && e1.pc !== "") o.pecaIni = e1.pc;
      if (e2.pc != null && e2.pc !== "") o.pecaFim = e2.pc;
      if (e1.cn || e2.cn) o.continua = e1.cn && e2.cn ? "ambos" : (e1.cn ? "p1" : "p2");
      ops.push(o); ops.push({ op: "apagar", id: s.t.id }); mudaram.push(f.t.id); apagado = s.t.id;
      var nm = I.normTrecho(o);
      TS.forEach(function (t) { if (t.id === f.t.id) tNovos.push(nm || t); else if (t.id !== s.t.id) tNovos.push(t); });
    } else {
      var novas = {};
      [f, s].forEach(function (l) {
        var p1 = cp(l.t.p1), p2 = cp(l.t.p2); if (l.kN === "p1") p1 = N2; else p2 = N2;
        var o2 = opTrecho(I, l.t, p1, p2); ops.push(o2); mudaram.push(l.t.id); novas[l.t.id] = I.normTrecho(o2) || l.t;
      });
      TS.forEach(function (t) { tNovos.push(novas[t.id] || t); });
    }
    var dN = dist(N2, N);
    var res = { ok: true, erro: "", ops: ops, avisos: avisos, conflitos: [], corrigir: [], confirmar: false, curtos: [], quebras: [], trocas: [], angulos: [], mudaram: mudaram, pontes: [], modo: "girar",
                angulo: P.angulo, reto: !!P.reto, N: cp(N), N2: r4p(N2), d: r4p({ x: N2.x - N.x, y: N2.y - N.y, z: N2.z - N.z }), apagado: apagado, rotulo: nomeAngulo(P.angulo) };
    if (dN < 1e-3 && !P.reto) { res.ops = []; res.mudaram = []; res.avisos.push("o joelho já está nessa posição"); return res; }
    Object.keys(estado || {}).forEach(function (k) { E1[k] = estado[k]; });
    E1.instalacoes = {}; Object.keys(pr.ins).forEach(function (k) { E1.instalacoes[k] = pr.ins[k]; }); E1.instalacoes.trechos = tNovos;
    res.estado1 = E1;
    var R1 = I.rede(E1, avaliarFam), tipo0 = c.tipo;
    var cN = R1.conexoes.filter(function (x) { return !P.reto && x.sistema === c.sistema && dist(x, N2) <= TOL && arr(x.ramos).length === 2; })[0];
    if (cN && cN.tipo !== tipo0) avisos.push("conexão trocada: " + I.nomeConexao(tipo0, c.material).toLowerCase() + " → " + I.nomeConexao(cN.tipo, cN.material).toLowerCase());
    /* VARREDURA F4 (29/11/2026): girar para 90° no horizontal do esgoto/pluvial é permitido (o projetista manda), mas a prévia AVISA como o verificador avisará (NBR 8160: no
       horizontal, mudança de direção por peças de ângulo central até 45°). Só quando a conexão NOVA é de 90° e as duas pernas estão deitadas. */
    if (cN && cN.tipo !== tipo0 && /^(joelho90|curva90)$/.test(cN.tipo) && I.SISTEMAS[c.sistema] && I.SISTEMAS[c.sistema].gravidade && arr(cN.ramos).every(function (id9) {
      var t9 = tNovos.filter(function (q) { return q.id === id9; })[0], u9 = t9 ? unit(t9.p1, t9.p2) : null; return !!u9 && Math.abs(u9.y) < 0.15;   // hid:ok 15 %: perna deitada (a declividade do esgoto é de 1-5 %; vertical ≈ 100 %)
    })) avisos.push("joelho de 90° no horizontal do esgoto: a NBR 8160 pede peças de ângulo central até 45° — prefira o joelho de 45°");
    if (P.reto) avisos.push("o joelho sai: " + f.t.id + " e " + s.t.id + " viram um trecho só (" + f.t.id + ")");
    res.tipoNovo = cN ? cN.tipo : null;
    /* ângulo sem conexão nos nós das pernas (A, B e N') */
    var PADRAO = [180, 157.5, 135, 90], porT1 = {}, vistos = {};
    tNovos.forEach(function (t) { porT1[t.id] = t; });
    R1.conexoes.forEach(function (x) {
      var rs = arr(x.ramos); if (rs.length !== 2 || !rs.some(function (i2) { return mudaram.indexOf(i2) >= 0; })) return;
      var k = rs.slice().sort().join("|"); if (vistos[k]) return; vistos[k] = 1;
      var t1 = porT1[rs[0]], t2 = porT1[rs[1]]; if (!t1 || !t2) return;
      var Nx = { x: x.x, y: x.y, z: x.z };
      if (interior(Nx, t1.p1, t1.p2, TOL) != null || interior(Nx, t2.p1, t2.p2, TOL) != null) return;
      var fora = function (t) { return dist(t.p1, Nx) <= dist(t.p2, Nx) ? unit(t.p1, t.p2) : unit(t.p2, t.p1); };
      var ang = Math.acos(Math.max(-1, Math.min(1, dot(fora(t1), fora(t2))))) * 180 / Math.PI;
      if (!PADRAO.some(function (a) { return Math.abs(ang - a) <= 2.5; })) { res.angulos.push({ ramos: rs, angulo: Math.round(ang * 10) / 10, x: x.x, y: x.y, z: x.z }); avisos.push("ângulo de " + fmt(180 - ang, 1) + "° entre " + rs.join(" × ") + ": não existe conexão (só 22,5°, 45° e 90°)"); }
    });
    var n0 = {}; R0.pontasLivres.forEach(function (l) { var i3 = apagado && l.trecho === apagado ? idMerge : l.trecho; n0[i3] = (n0[i3] || 0) + 1; });
    var n1 = {}; R1.pontasLivres.forEach(function (l) { n1[l.trecho] = (n1[l.trecho] || 0) + 1; });
    res.quebras = Object.keys(n1).filter(function (i4) { return n1[i4] > (n0[i4] || 0); });
    tNovos.forEach(function (t) {
      if (mudaram.indexOf(t.id) < 0 || P.reto) return;
      var t0 = TS.filter(function (q) { return q.id === t.id; })[0], L = dist(t.p1, t.p2), zp = { p1: 0, p2: 0 };
      R1.conexoes.forEach(function (x) { if (arr(x.ramos).indexOf(t.id) < 0) return; ["p1", "p2"].forEach(function (k) { if (dist(x, t[k]) <= TOL) zp[k] = Math.max(zp[k], zConexao(x, t.dn)); }); });
      var livre = L - zp.p1 - zp.p2, pb = bolsaTubo(t);
      if (t0 && L >= dist(t0.p1, t0.p2) - TOL) return;
      if (livre < pb) res.curtos.push({ id: t.id, comprimento: r4(L), livre: r4(livre), bolsa: r4(pb) });
    });
    res.curtos.forEach(function (x) { avisos.push("o tubo " + x.id + " ficou CURTO: " + fmt(x.comprimento * 100, 1) + " cm, sobram " + fmt(Math.max(0, x.livre) * 100, 1) + " cm entre as conexões (a bolsa pede " + fmt(x.bolsa * 100, 1) + " cm)"); });
    res.quebras.forEach(function (i5) { avisos.push("a ligação do tubo " + i5 + " se desfaz (ponta solta nova)"); });
    if ((res.curtos.length || res.quebras.length || res.angulos.length) && !opts.confirmar) {
      res.ok = false; res.confirmar = true;
      res.erro = res.curtos.length ? "O tubo " + res.curtos[0].id + " fica mais curto que as bolsas das conexões: confirme para aplicar mesmo assim."
        : (res.quebras.length ? "A ligação do tubo " + res.quebras[0] + " se desfaz: confirme para aplicar mesmo assim."
        : "Fica um ângulo de " + fmt(180 - res.angulos[0].angulo, 1) + "° entre " + res.angulos[0].ramos.join(" × ") + " sem conexão que o faça: confirme para aplicar mesmo assim.");
    }
    return res;
  }

  var BimInstArr = { VERSAO: 2, girarJoelho: girarJoelho, girarPossivel: girarPossivel, arrastar: arrastar, arrastarOuLevar: arrastarOuLevar, encaixe: encaixe, _interior: interior, _opTrecho: opTrecho, _opPeca: opPeca, _redeDe: redeDe, registrosAfetados: registrosAfetados, arrastarComRegistro: arrastarComRegistro, ehCaixaFam: ehCaixaFam, ehPontoEle: ehPontoEle };

  /* ================================================================ A TELA (navegador) */
  if (typeof document !== "undefined") {
    var B = function () { return global.BIM || null; };
    var status = function (t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} };
    var UI = {
      _a: null, _ultimo: null, _painel: null, _cota: null, _rot: null,
      /* este uid se arrasta? (tubo, conexão ou caixa das instalações; não o registro) */
      pode: function (uid) {
        var U = global.BimInstUI, b = B(), s = txt(uid);
        if (!U || !U.ehInst || !b || !/^edit:/.test(s) || /^edit:ac\d/.test(s)) return false;
        if (U._previaHidro && !U._previaHidro()) return false;   /* P8 (junção 18/10/2026): arrastar o tubo com a rede só com a prévia hidro */
        try { var e = b.editarEstado ? b.editarEstado() : null; if (!e || !e.estado) return false; } catch (x) { return false; }
        return !!U.ehInst(s) || ehCaixaFam(s) || ehPontoFam(s);
      },
      _est: function () { var b = B(); try { var e = b.editarEstado(); return e ? e.estado : null; } catch (x) { return null; } },
      _aval: function () { var b = B(); return function (f, t, i) { return b.familiaAvaliar(f, t, i); }; },
      _def: function (vis) { var D = global.Bim2D; return D && D.def ? D.def(vis) : null; },
      /* o ponto do MUNDO sob o mouse na vista do arraste */
      _ponto: function (ev) {
        var a = this._a, b = B(); if (!a || !ev) return null;
        if (a.vista === "3d") { var q = b && b.pontoPlanoY ? b.pontoPlanoY(ev.clientX, ev.clientY, a.y0) : null; return q ? { x: q.x, y: a.y0, z: q.z } : null; }
        var D = global.Bim2D, c = D && D._cache ? D._cache[a.vista] : null, sv = c && (c.svg || (c.el && c.el.querySelector ? c.el.querySelector("svg") : null));
        if (!sv || !sv.getScreenCTM) return null;
        var m = sv.getScreenCTM(); if (!m) return null;
        var pt = sv.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; var p = pt.matrixTransform(m.inverse()), def = this._def(a.vista);
        if (!def) return null;
        if (def.tipo === "planta") return { x: (def.p6 === "forro" || def.p6base === "forro") ? -p.x : p.x, y: a.y0, z: p.y };
        var K = global.BimInstCon; return K && K.doDesenho ? K.doDesenho(def, { x: p.x, y: p.y }) : null;
      },
      /* o arraste começa (o gancho da vista chama: vista = "3d" ou o id da vista 2D; P = o ponto do 3D, se houver) */
      iniciar: function (vista, uid, ev, P) {
        var b = B(), U = global.BimInstUI; if (!b || !U || !this.pode(uid)) return false;
        this.fecharPainel(); this._fecharCota();
        var sel = (b.selecao().uids || []).filter(function (u) { return /^edit:/.test(u) && !/^edit:ac\d/.test(u) && (U.ehInst(u) || ehCaixaFam(u) || ehPontoFam(u)); });
        if (sel.indexOf(uid) < 0) { b.selecionar([uid], "trocar"); sel = [uid]; }
        var E = this._est(); if (!E) return false;
        var id = uid.slice(5), t = arr(E.instalacoes && E.instalacoes.trechos).filter(function (x) { return x.id === id; })[0];
        this._regEscolha = null;   /* TUBO COM REGISTRO: cada arraste pergunta de novo */
        this._a = { vista: vista, uid: uid, alvos: sel.slice(), E: E, y0: 0, base: null, d: { x: 0, y: 0, z: 0 }, dig: "", res: null, ponta: null, t: t, ev: null };
        var a = this._a;
        a.y0 = P && isFinite(P.y) ? P.y : (t ? (t.p1.y + t.p2.y) / 2 : 0);
        /* GIRAR O JOELHO (F2, 29/11/2026): a conexão de 2 trechos deitados se arrasta no modo "girar" (45/90/reto); Tab alterna "deslocar" */
        var gp = sel.length === 1 && !t ? girarPossivel(E, this._aval(), id) : null;
        a.giravel = !!(gp && gp.ok); a.modo = a.giravel ? "girar" : "deslocar"; a.cx = a.giravel ? id : null; a.N = a.giravel ? gp.N : null;
        if (a.giravel) a.y0 = gp.N.y;
        var base = vista === "3d" ? (P ? { x: P.x, y: a.y0, z: P.z } : this._ponto(ev)) : this._ponto(ev);
        if (!base) { this._a = null; return false; }
        a.base = base;
        /* ARRASTE ORTOGONAL NO 3D (27/10/2026, js/bimeixo.js): o eixo (X, Z ou Y) se escolhe nos primeiros ~8 px do mouse e fica travado */
        if (vista === "3d" && ev && ev.clientX != null && global.BimEixo) { a.p0px = { x: ev.clientX, y: ev.clientY }; a.eixo = null; a.shiftAnt = false; a.vet = global.BimEixo.vetores(function (x, y, z) { return b.telaDe(x, y, z); }, base); }
        /* PONTA: um tubo só, pegado perto da ponta → estica/encurta só ele */
        if (t && sel.length === 1) {
          var L = dist(t.p1, t.p2), lim = Math.max(0.12, 0.15 * L), pl = vista === "3d" || this._def(vista) && this._def(vista).tipo === "planta";
          var dd = function (q) { return pl ? hlen(base, q) : dist(base, q); };
          if (!(pl && hlen(t.p1, t.p2) <= 0.02) && L > 3 * lim / 1.5) { if (dd(t.p1) <= lim) a.ponta = "p1"; else if (dd(t.p2) <= lim) a.ponta = "p2"; }
        }
        if (a.giravel) status("Girando o joelho — puxe para o ângulo aceito (90°, 45° ou reto); Tab alterna 'deslocar'; Esc cancela.");
        else status((a.ponta ? "Esticando a ponta do tubo " + id : "Arrastando " + (sel.length > 1 ? sel.length + " peças" : (t ? "o tubo " + id : "a peça"))) + " — digite a distância e Enter; Esc cancela.");
        this._teclas(true);
        return true;
      },
      /* o deslocamento do mouse, com a trava (paralelo ao tubo), o encaixe e a distância digitada */
      _desloc: function (P, livre) {
        var a = this._a, d = sub(P, a.base), t = a.t;
        if ((a.vista === "3d" && !a.eixo) || (a.vista !== "3d" && this._def(a.vista) && this._def(a.vista).tipo === "planta")) d.y = 0;
        else if (!livre) { var h = Math.sqrt(d.x * d.x + d.z * d.z); if (h < 0.35 * Math.abs(d.y)) { d.x = 0; d.z = 0; } else if (Math.abs(d.y) < 0.35 * h) d.y = 0; }
        if (t && !a.ponta && a.vista !== "3d" && !(this._def(a.vista) && this._def(a.vista).tipo === "planta")) { /* corte: como está */ }
        else if (t && !a.ponta && hlen(t.p1, t.p2) > 0.02 && !livre) {
          var u = unit({ x: t.p1.x, y: 0, z: t.p1.z }, { x: t.p2.x, y: 0, z: t.p2.z }), ax = d.x * u.x + d.z * u.z, nx = -u.z, nz = u.x, no = d.x * nx + d.z * nz;
          if (Math.abs(ax) < 0.4 * Math.abs(no)) ax = 0; else if (Math.abs(no) < 0.4 * Math.abs(ax)) no = 0;
          d.x = ax * u.x + no * nx; d.z = ax * u.z + no * nz;
        }
        var guia = null, dp = null;
        this._guias = null;
        if (!a.ponta && (d.y === 0) && !livre) {
          var px = this._pxM(); var en = encaixe(a.E, a.alvos, d, { tol: 12 * px, extra: this._refsArr(a).linhas });
          d = en.d; guia = en.guia; dp = en.distParede;
          if (guia) this._guias = [{ a: { x: guia.a.x, y: null, z: guia.a.z }, b: { x: guia.b.x, z: guia.b.z }, tipo: guia.tipo, rotulo: guia.texto.replace(/^alinhado /, "") }];
        } else if (a.ponta && a.t && !livre && global.HidGuias) {
          /* PONTA PUXADA (25/12/2026): ela anda no eixo do tubo; a guia diz onde parar (coluna, boca, parede, outro eixo) */
          var fx = a.ponta === "p1" ? a.t.p2 : a.t.p1, mv = a.t[a.ponta], vx = mv.x - fx.x, vz = mv.z - fx.z, Lv = Math.sqrt(vx * vx + vz * vz);
          if (Lv > 0.02) {
            var al = global.HidGuias.encaixar({ x: mv.x + d.x, z: mv.z + d.z }, this._refsArr(a), { tol: 10 * this._pxM(), de: fx, dir: { x: vx / Lv, z: vz / Lv } });
            if (al) { d = { x: al.p.x - mv.x, y: d.y, z: al.p.z - mv.z }; this._guias = al.guias; }
          }
        }
        var Ld = Math.sqrt(d.x * d.x + d.y * d.y + d.z * d.z);
        if (a.dig && Ld > 1e-6) { var v = num(a.dig.replace(",", "."), NaN); if (isFinite(v) && v > 0) d = mul(d, v / Ld); }
        return { d: d, guia: guia, distParede: dp };
      },
      /* ARRASTE ORTOGONAL NO 3D (27/10/2026): o deslocamento SEMPRE sobre um eixo do mundo. Os ~8 px primeiros escolhem o eixo
         (o que mais se alinha com o mouse na tela); Shift troca; o encaixe magnético vale nos eixos horizontais e o resultado é
         reprojetado no eixo (nunca sai dele); a distância digitada vale ao longo dele. A linha-guia colorida mostra eixo e metros. */
      _deslocEixo: function (a) {
        var E = global.BimEixo, mov = { x: a.ev.clientX - a.p0px.x, y: a.ev.clientY - a.p0px.y };
        var sh = !!a.ev.shiftKey; if (sh && !a.shiftAnt && a.eixo) a.eixo = E.proximo(a.eixo); a.shiftAnt = sh;
        if (!a.eixo) a.eixo = E.escolher(mov, a.vet);
        if (!a.eixo) { E.esconderGuia(); return { d: { x: 0, y: 0, z: 0 }, guia: null, distParede: null }; }
        var m = E.distancia(mov, a.vet[a.eixo]), u = E.UNIT[a.eixo], d = { x: u.x * m, y: u.y * m, z: u.z * m }, guia = null, dp = null;
        if (a.eixo !== "y" && !a.ev.altKey && len(d) > 1e-6) { var en = encaixe(a.E, a.alvos, d, { tol: 12 * this._pxM() }); d = E.travar(en.d, a.eixo); guia = en.guia; dp = en.distParede; }
        var Ld = len(d);
        if (a.dig && Ld > 1e-6) { var v = num(a.dig.replace(",", "."), NaN); if (isFinite(v) && v > 0) d = mul(d, v / Ld); }
        m = d.x * u.x + d.y * u.y + d.z * u.z;
        E.mostrarGuia(a.eixo, a.base, add(a.base, d), m);
        return { d: d, guia: guia, distParede: dp };
      },
      /* as referências de alinhamento do arraste (sem o que está sendo arrastado): montadas uma vez por arraste */
      _refsArr: function (a) {
        if (a.refs) return a.refs;
        var H = global.HidGuias, I = BI(), cs = [];
        if (!H) return (a.refs = { linhas: [], cotas: [] });
        try { cs = I.conectoresDoEstado(a.E, this._aval()); } catch (e) { cs = []; }
        return (a.refs = H.referencias(a.E, { conectores: cs, fora: a.alvos }));
      },
      /* metros por pixel na vista do arraste (o encaixe é de ~12 px) */
      _pxM: function () {
        var a = this._a, b = B();
        if (a.vista === "3d") { var q1 = b.telaDe(a.base.x, a.base.y, a.base.z), q2 = b.telaDe(a.base.x + 1, a.base.y, a.base.z); var px = q1 && q2 ? Math.sqrt(Math.pow(q2.x - q1.x, 2) + Math.pow(q2.y - q1.y, 2)) : 100; return 1 / Math.max(px, 1); }
        var D = global.Bim2D, c = D && D._cache ? D._cache[a.vista] : null, sv = c && (c.svg || (c.el && c.el.querySelector ? c.el.querySelector("svg") : null)), m = sv && sv.getScreenCTM ? sv.getScreenCTM() : null;
        return m && m.a > 0 ? 1 / m.a : 0.01;
      },
      mover: function (ev) {
        var a = this._a; if (!a) return false;
        a.ev = { clientX: ev.clientX, clientY: ev.clientY, shiftKey: !!ev.shiftKey, altKey: !!ev.altKey };
        if (a.raf) return true;
        var self = this;
        a.raf = (typeof requestAnimationFrame === "function" ? requestAnimationFrame : setTimeout)(function () { a.raf = null; self._calcular(); }, 16);
        return true;
      },
      _calcular: function () {
        var a = this._a, b = B(); if (!a || !a.ev) return;
        var r;
        if (a.modo === "girar") {
          var Pg = this._ponto(a.ev); if (!Pg) return;
          if (global.BimEixo) { try { global.BimEixo.esconderGuia(); } catch (eG) {} }
          var rg = girarJoelho(a.E, this._aval(), a.cx, { x: Pg.x - (a.base.x - a.N.x), z: Pg.z - (a.base.z - a.N.z) }, {});   /* o alvo = o nó + o quanto o mouse andou */
          a.res = rg; a.guia = null; a.distParede = null;
          a.d = (rg.ok || rg.confirmar) && rg.d ? { x: rg.d.x, y: rg.d.y, z: rg.d.z } : { x: 0, y: 0, z: 0 };
          try { b.editarPreviaInst(rg.ops && rg.ops.length ? rg.ops : []); } catch (eP) {}
          this._tubos(a); this._rotulo(a.ev, a); return;
        }
        if (a.p0px && a.vista === "3d" && !a.ponta) r = this._deslocEixo(a);
        else { var P = this._ponto(a.ev); if (!P) return; r = this._desloc(P, a.ev.shiftKey || a.ev.altKey); }
        a.d = r.d; a.guia = r.guia; a.distParede = r.distParede;
        this._simbolo(a, a.d);
        if (global.HidGuias) global.HidGuias.desenhar(this._guias, a.y0, function () { return !!global.BimInstArr._a; });
        /* a prévia sem as opções do Corrigir (elas rodam o traçado automático: só no soltar) */
        a.res = len(a.d) > 1e-4 ? arrastarOuLevar(a.E, this._aval(), a.alvos, a.d, { ponta: a.ponta, _semCorrigir: true, manterAngulos: !a.livre }) : null;
        try { b.editarPreviaInst(a.res && a.res.ops.length ? a.res.ops : []); } catch (e) {}
        this._tubos(a); this._rotulo(a.ev, a);
      },
      /* o símbolo do ponto (e os rótulos e o realce dele) anda junto do cursor, antes de soltar */
      _simbolo: function (a, d) {
        var D = global.Bim2D, c = a && D && D._cache ? D._cache[a.vista] : null, def = c ? this._def(a.vista) : null;
        if (!c || !c.el || !c.el.querySelectorAll || !def || def.tipo !== "planta") return;
        var sx = (def.p6 === "forro" || def.p6base === "forro") ? -1 : 1;
        arr(Array.prototype.slice.call(c.el.querySelectorAll("[data-d2-peca],[data-sl-simbolo]"))).forEach(function (e) {
          var u = e.getAttribute("data-d2-peca") || e.getAttribute("data-sl-simbolo");
          e.style.translate = d && a.alvos.indexOf(u) >= 0 ? (sx * d.x) + "px " + d.z + "px" : "";
        });
      },
      /* O TUBO DE VERDADE durante o arraste (25/12/2026, js/bimtuboarraste.js): a prévia 3D acima não existe na planta nem no corte — lá só aparecia
         a distância. Recusado pelo motor (sem ops), desenha-se o arraste cru, em vermelho: a pessoa vê onde estava tentando pôr o tubo. */
      _tubos: function (a) {
        var T = global.BimTuboArraste; if (!T) return;
        a.medida = "";
        var r = a.res;
        if (!r) { T.limpar(); return; }
        var ops = r.ops && r.ops.length ? r.ops : null, erro = !r.ok && !r.confirmar;
        if (!ops) { if (r.ok) { T.limpar(); return; } ops = T.translado(a.E, a.alvos, a.d, a.ponta); erro = true; }
        var q = T.quadro(a.E, ops), meu = q.tubos.filter(function (t) { return (a.t && t.id === a.t.id) || a.alvos.indexOf("edit:" + t.id) >= 0; })[0] || q.tubos[0];
        a.medida = meu ? T.medida(meu) : "";
        T.desenhar(q, { erro: erro });
      },
      /* a cota TEMPORÁRIA ao lado do cursor: a distância movida (ou a digitada), a parede e o encaixe */
      _rotulo: function (ev, a) {
        if (!this._rot) { this._rot = document.createElement("div"); this._rot.className = "bim-inst-arr-cota"; this._rot.style.cssText = "position:fixed;z-index:60;pointer-events:none;background:#0b3b5c;color:#fff;font:600 12px/1.3 sans-serif;padding:3px 7px;border-radius:4px;box-shadow:0 1px 4px rgba(0,0,0,.35);white-space:nowrap;white-space:pre-line"; document.body.appendChild(this._rot); }
        if (a.modo === "girar") {
          var rg2 = a.res, tg = !rg2 ? "…" : (rg2.ok ? (rg2.ops && rg2.ops.length ? rg2.rotulo + (rg2.avisos.filter(function (x) { return !/^conexão trocada/.test(x); }).length ? " · " + rg2.avisos.filter(function (x) { return !/^conexão trocada/.test(x); })[0] : "") : "sem mudança") : (rg2.confirmar ? rg2.rotulo + " · ⚠ " + rg2.erro : "⚠ " + rg2.erro));
          tg += " · Tab: deslocar";
          this._rot.textContent = (a.medida ? a.medida + "\n" : "") + tg; this._rot.style.left = (ev.clientX + 16) + "px"; this._rot.style.top = (ev.clientY + 14) + "px"; this._rot.style.display = "block";
          this._rot.setAttribute("data-dist", String(r4(len(a.d)))); this._rot.setAttribute("data-modo", "girar"); this._rot.setAttribute("data-angulo", rg2 && rg2.angulo ? String(rg2.angulo) : "");
          status("Girando o joelho: " + tg + " (Esc cancela).");
          return;
        }
        this._rot.setAttribute("data-modo", "deslocar"); this._rot.setAttribute("data-manter", a.livre || a.ponta ? "0" : "1");
        var Ld = len(a.d), t = (a.ponta ? "" : (a.livre ? "[girando vizinhos · Tab: manter ângulos] " : "[ângulos mantidos · Tab: girar vizinhos] ")) + (a.dig ? "⌨ " + a.dig + " m" : "↔ " + fmt(Ld) + " m") + (a.distParede != null ? " · parede " + fmt(a.distParede * 100, 1) + " cm" : "") + (a.guia ? " · " + a.guia.texto : "");
        if (a.res && !a.res.ok && a.res.erro) t += " · ⚠ " + a.res.erro;
        else if (a.res && a.res.trocas && a.res.trocas.length) t += " · ⚠ conexão trocada";
        this._rot.textContent = (a.medida ? a.medida + "\n" : "") + t; this._rot.style.left = (ev.clientX + 16) + "px"; this._rot.style.top = (ev.clientY + 14) + "px"; this._rot.style.display = "block";
        this._rot.setAttribute("data-dist", String(r4(Ld)));
        status("Arrastando: " + t + " (Esc cancela).");
      },
      _tirarRotulo: function () { if (this._rot) this._rot.style.display = "none"; if (global.BimTuboArraste) global.BimTuboArraste.limpar(); if (global.HidGuias) global.HidGuias.limpar(); this._guias = null; },
      /* digitar a distância durante o arraste */
      _teclas: function (on) {
        var self = this;
        if (!this._tk) this._tk = function (e) {
          var a = self._a; if (!a) return;
          if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); self.cancelar(); return; }
          if (e.key === "Tab" && a.giravel) { e.preventDefault(); e.stopPropagation(); a.modo = a.modo === "girar" ? "deslocar" : "girar"; a.dig = ""; self._calcular(); return; }
          /* ⚠ A PORTA DA REGRA DOS ÂNGULOS (19/12/2026): manter os ângulos é o padrão; Tab alterna para o modo antigo (o vizinho de lado GIRA em torno da
             outra ponta, com aviso de conexão trocada) — quando a recusa ("vizinho alinhado", "ponta presa") não serve, a pessoa tem a saída */
          if (e.key === "Tab" && !a.giravel && !a.ponta) { e.preventDefault(); e.stopPropagation(); a.livre = !a.livre; self._calcular(); return; }
          if (a.modo === "girar" && e.key !== "Enter") return;
          if (/^[0-9]$/.test(e.key) || e.key === "," || e.key === ".") { a.dig += e.key; }
          else if (e.key === "Backspace") a.dig = a.dig.slice(0, -1);
          else if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); self._calcular(); self.soltar(null); return; }
          else return;
          e.preventDefault(); e.stopPropagation(); self._calcular();
        };
        if (on) document.addEventListener("keydown", this._tk, true); else document.removeEventListener("keydown", this._tk, true);
      },
      cancelar: function () {
        var a = this._a, b = B(); if (!a) return false;
        this._a = null; this._simbolo(a, null); this._teclas(false); this._tirarRotulo(); if (global.BimEixo) global.BimEixo.esconderGuia();
        try { b.editarPreviaInst([]); } catch (e) {}
        status("Arraste cancelado.");
        return true;
      },
      /* soltar: aplica (um lote), ou abre o Corrigir / a confirmação */
      soltar: function (ev) {
        var a = this._a, b = B(); if (!a) return false;
        if (ev && ev.clientX != null) { a.ev = { clientX: ev.clientX, clientY: ev.clientY, shiftKey: !!ev.shiftKey, altKey: !!ev.altKey }; this._calcular(); }
        this._a = null; this._teclas(false); this._tirarRotulo(); if (global.BimEixo) global.BimEixo.esconderGuia();
        try { b.editarPreviaInst([]); } catch (e) {}
        if (a.modo === "girar") {
          var rg = a.res, gi = { alvos: rg ? arr(rg.mudaram).map(function (i) { return "edit:" + i; }) : [], d: a.d, ponta: null, girar: true, rotulo: rg && rg.rotulo, x: a.ev ? a.ev.clientX : 200, y: a.ev ? a.ev.clientY : 200 };
          if (!rg) { status("Nada foi movido."); return true; }
          if (rg.ok) { if (!rg.ops.length) { status("O joelho já está nessa posição."); return true; } this.aplicar(rg.ops, rg.avisos, gi); return true; }
          if (rg.confirmar) { this.painel(rg, gi); return true; }
          status("Girar o joelho: " + rg.erro); return true;
        }
        if (len(a.d) < 1e-4) { this._simbolo(a, null); status("Nada foi movido."); return true; }
        var info = { alvos: a.alvos, d: a.d, ponta: a.ponta, x: a.ev ? a.ev.clientX : 200, y: a.ev ? a.ev.clientY : 200 }, self = this;
        /* TUBO COM REGISTRO (27/10/2026): se o movimento afeta um trecho que tem registro, pergunta antes (junto / no lugar / cancelar) */
        info.manterAngulos = !a.livre;
        this._resolver(a.E, a.alvos, a.d, { ponta: a.ponta, manterAngulos: !a.livre }, info, function (r) {
          if (r.ok) { self.aplicar(r.ops, r.avisos, info); return; }
          if (r.conflitos && r.conflitos.length) { self.painel(r, info); return; }
          if (r.confirmar) { self.painel(r, info); return; }
          self._simbolo(a, null); status("Arrastar: " + r.erro);
        });
        return true;
      },
      /* TUBO COM REGISTRO (27/10/2026): "O trecho tem registro (<nome>). Mover o registro junto?" — [Mover junto] [Deixar no lugar]
         [Cancelar]. A escolha vale para o arraste inteiro e para as setas; toques seguidos (até 2,5 s entre um e outro) não
         perguntam de novo; um arraste novo pergunta de novo. cont(resultado do motor) só roda se não cancelou. */
      _regEscolha: null,
      _regVale: function () { var m = this._regEscolha; if (m && Date.now() - m.t < 2500) { m.t = Date.now(); return m.v; } return null; },
      _resolver: function (E, alvos, d, opts, info, cont) {
        var regs = opts && opts.ponta ? [] : registrosAfetados(E, alvos), self = this;
        if (!regs.length) { cont(arrastarOuLevar(E, this._aval(), alvos, d, opts)); return; }
        function com(esc) {
          self._regEscolha = { v: esc, t: Date.now() };
          var o = {}; Object.keys(opts || {}).forEach(function (k) { o[k] = opts[k]; }); o.registro = esc;
          cont(arrastarComRegistro(E, self._aval(), alvos, d, o));
        }
        var v = this._regVale(); if (v) { com(v); return; }
        this._perguntarRegistro(regs, info && info.x, info && info.y, function (esc) { if (!esc) { status("Cancelado: nada mudou."); return; } com(esc); });
      },
      _perguntarRegistro: function (regs, x, y, cb) {
        this._fecharPerguntaReg();
        var self = this, w = document.createElement("div"), nomes = regs.map(function (g) { return g.nome + (g.id ? " " + g.id : ""); }).join(", ");
        w.className = "bim-inst-arr-registro"; w.setAttribute("role", "dialog"); w.setAttribute("data-bim", "registro-pergunta");
        w.style.cssText = "position:fixed;z-index:63;left:50%;bottom:64px;transform:translateX(-50%);max-width:560px;background:#fff;border:2px solid #0b3b5c;border-radius:8px;padding:10px 12px;font:13px/1.35 sans-serif;color:#222;box-shadow:0 4px 18px rgba(0,0,0,.3)";
        w.innerHTML = '<div style="font-weight:700;margin-bottom:6px" data-reg-texto>O trecho tem registro (' + nomes.replace(/[<>&]/g, "") + '). Mover o registro junto?</div>' +
          '<div style="color:#555;font-size:12px;margin-bottom:8px">Junto: o registro anda com o tubo. No lugar: o registro fica e o tubo se religa nas faces dele, com as conexões.</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" class="btn sm" data-reg-op="junto">Mover junto</button><button type="button" class="btn sm" data-reg-op="lugar">Deixar no lugar</button><button type="button" class="btn sm" data-reg-op="cancelar">Cancelar</button></div>';
        document.body.appendChild(w); this._perguntaReg = w;
        function fim(esc) { self._fecharPerguntaReg(); cb(esc); }
        w.addEventListener("click", function (e) { var bt = e.target && e.target.closest ? e.target.closest("[data-reg-op]") : null; if (!bt) return; var k = bt.getAttribute("data-reg-op"); fim(k === "junto" || k === "lugar" ? k : null); });
        this._kReg = function (e) { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); fim(null); } };
        document.addEventListener("keydown", this._kReg, true);
        status("O trecho tem registro (" + nomes + "): mover junto, deixar no lugar ou cancelar?");
      },
      _fecharPerguntaReg: function () {
        if (this._perguntaReg && this._perguntaReg.parentNode) this._perguntaReg.parentNode.removeChild(this._perguntaReg);
        this._perguntaReg = null;
        if (this._kReg) { document.removeEventListener("keydown", this._kReg, true); this._kReg = null; }
      },
      aplicar: function (ops, avisos, info) {
        var b = B(); if (!ops || !ops.length) { status("Nada mudou."); return false; }
        var ok = b.editarLote({ op: "lote", id: "hid-arrastar-" + Date.now(), origem: "hidarrastar", ops: JSON.parse(JSON.stringify(ops)) });
        var t = ok && info.girar ? "Joelho ajustado (" + (info.rotulo || "girado") + "): " + ops.length + " peça(s)" + (avisos && avisos.length ? " — " + avisos.slice(0, 3).join("; ") : "") + " (um Ctrl+Z desfaz)." : ok ? "Arrastado " + fmt(len(info.d)) + " m: " + ops.length + " peça(s) ajustada(s)" + (avisos && avisos.length ? " — " + avisos.slice(0, 3).join("; ") : "") + " (um Ctrl+Z desfaz)." : "Não foi possível gravar o arraste.";
        status(t);
        if (ok) { try { b.selecionar(info.alvos, "trocar"); } catch (e) {} if (info.girar) this._ultimo = null; else { this._ultimo = info; this._mostrarCota(info); } }
        return ok;
      },
      /* depois de soltar: a cota da distância fica EDITÁVEL (digite e Enter refaz o arraste com o valor exato) */
      _mostrarCota: function (info) {
        this._fecharCota();
        var self = this, w = document.createElement("div");
        w.className = "bim-inst-arr-editar"; w.style.cssText = "position:fixed;z-index:61;left:" + (info.x + 16) + "px;top:" + (info.y + 14) + "px;background:#fff;border:1px solid #0b3b5c;border-radius:4px;padding:2px 4px;font:12px sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.3)";
        w.innerHTML = '↔ <input data-arr-dist type="text" inputmode="decimal" style="width:5em;font:12px sans-serif" value="' + fmt(len(info.d), 3) + '"> m';
        document.body.appendChild(w); this._cota = w;
        var inp = w.querySelector("input");
        inp.addEventListener("keydown", function (e) {
          if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); self.refazerCom(num(inp.value.replace(",", "."), NaN)); }
          else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); self._fecharCota(); }
        });
        this._tCota = setTimeout(function () { if (self._cota === w && global.document.activeElement !== inp) self._fecharCota(); }, 8000);
      },
      _fecharCota: function () { if (this._cota && this._cota.parentNode) this._cota.parentNode.removeChild(this._cota); this._cota = null; if (this._tCota) clearTimeout(this._tCota); },
      /* desfaz o último arraste e refaz com a distância digitada, na mesma direção */
      refazerCom: function (v) {
        var u = this._ultimo, b = B(); if (!u || !(v > 0)) return false;
        var L = len(u.d); if (L < 1e-6) return false;
        if (!b.desfazer()) return false;
        var E = this._est(), d = mul(u.d, v / L), r = arrastarOuLevar(E, this._aval(), u.alvos, d, { ponta: u.ponta, confirmar: true, manterAngulos: u.manterAngulos !== false && !u.ponta });
        this._fecharCota();
        if (!r.ok) { status("Arrastar " + fmt(v, 3) + " m: " + r.erro); this.painel(r, { alvos: u.alvos, d: d, ponta: u.ponta, x: u.x, y: u.y }); return false; }
        return this.aplicar(r.ops, r.avisos, { alvos: u.alvos, d: d, ponta: u.ponta, x: u.x, y: u.y });
      },
      /* o CORRIGIR (o que é + as opções + Mostrar) e a confirmação de tubo curto / ligação desfeita */
      painel: function (r, info) {
        this.fecharPainel();
        var self = this, w = document.createElement("div"), I = BI();
        w.className = "bim-inst-arr-painel"; w.setAttribute("role", "dialog");
        w.style.cssText = "position:fixed;z-index:62;left:50%;bottom:64px;transform:translateX(-50%);max-width:560px;background:#fff;border:2px solid #b45309;border-radius:8px;padding:10px 12px;font:13px/1.35 sans-serif;color:#222;box-shadow:0 4px 18px rgba(0,0,0,.3)";
        var h = '<div style="font-weight:700;margin-bottom:4px">⚠ ' + (r.conflitos && r.conflitos.length ? "O arraste não cabe" : "Confirmar o arraste") + "</div><div data-arr-erro>" + r.erro + "</div>";
        if (r.avisos && r.avisos.length) h += '<div style="color:#555;font-size:12px;margin-top:4px">' + r.avisos.slice(0, 4).join("<br>") + "</div>";
        h += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">';
        if (r.conflitos && r.conflitos.length) arr(r.corrigir).forEach(function (o) { h += '<button type="button" class="btn sm" data-arr-op="' + o.id + '"' + (o.ok ? "" : ' disabled title="' + txt(o.erro).replace(/"/g, "'") + '"') + ">" + o.rotulo + "</button>"; });
        else h += '<button type="button" class="btn sm" data-arr-op="confirmar">Aplicar mesmo assim</button>';
        h += '<button type="button" class="btn sm" data-arr-op="mostrar">Mostrar</button><button type="button" class="btn sm" data-arr-op="cancelar">Cancelar</button></div>';
        w.innerHTML = h; document.body.appendChild(w); this._painel = w; this._painelR = r;
        w.addEventListener("click", function (e) {
          var bt = e.target && e.target.closest ? e.target.closest("[data-arr-op]") : null; if (!bt || bt.disabled) return;
          var k = bt.getAttribute("data-arr-op"), b = B();
          if (k === "cancelar") { self.fecharPainel(); status("Arraste cancelado: nada mudou."); return; }
          if (k === "mostrar") {
            var c = r.conflitos && r.conflitos[0], alvo = c ? (c.trecho || c.id) : (r.curtos[0] ? r.curtos[0].id : r.quebras[0]);
            try { if (alvo) b.selecionar(["edit:" + alvo], "trocar"); if (alvo && b.focar) b.focar("edit:" + alvo); } catch (eM) {}
            return;
          }
          if (k === "confirmar") { self.fecharPainel(); self.aplicar(r.ops, r.avisos, info); return; }
          var o = arr(r.corrigir).filter(function (x) { return x.id === k; })[0];
          if (o && o.ok) { self.fecharPainel(); self.aplicar(o.ops, o.avisos, info); }
        });
        status("Arrastar: " + r.erro);
      },
      fecharPainel: function () { if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; },
      /* a ALÇA do meio do tubo (js/biminstcon.js): arrasta na vista ativa com os eventos do documento */
      iniciarAlca: function (uid, ev, P) {
        var tela = document.querySelector('.bim-tela[data-ativa="1"]'), vis = tela ? tela.getAttribute("data-vista") : "3d";
        if (!vis) vis = "3d";
        if (!this.iniciar(vis, uid, ev, vis === "3d" ? P : null)) return false;
        this._a.ponta = null;
        var self = this;
        function mv(e) { self.mover(e); }
        function up(e) { document.removeEventListener("pointermove", mv, true); document.removeEventListener("pointerup", up, true); self.soltar(e); }
        document.addEventListener("pointermove", mv, true); document.addEventListener("pointerup", up, true);
        return true;
      },
      /* AS SETAS DO TECLADO (27/10/2026, js/bimsetas.js): a MESMA op do arraste (`arrastar`, com o encaixe e as ligações), com o
         deslocamento d = { x, y, z } em metros. Se o arraste pediria confirmação ou tem conflito, as setas não decidem: pedem o arraste. */
      moverDelta: function (uids, d) {
        var b = B(), U = global.BimInstUI, E = this._est(); if (!b || !U || !E) return { ok: false, erro: "Sem editor." };
        var alvos = arr(uids).filter(function (u) { return /^edit:/.test(u) && !/^edit:ac\d/.test(u) && (U.ehInst(u) || ehCaixaFam(u)); });   /* a caixa do catálogo é família: sem o ehCaixaFam as setas diziam "Nada para andar" (30/12/2026) */
        if (!alvos.length) return { ok: false, erro: "Nada para andar." };
        var self = this, dd = { x: d.x, y: d.y, z: d.z }, regs = registrosAfetados(E, alvos), r;
        if (regs.length) {   /* TUBO COM REGISTRO: a mesma pergunta do arraste; a escolha vale para os toques seguidos */
          var v = this._regVale();
          if (!v) {
            this._perguntarRegistro(regs, 200, 200, function (esc) { if (!esc) { status("Cancelado: nada mudou."); return; } self._regEscolha = { v: esc, t: Date.now() }; self.moverDelta(uids, d); });
            return { ok: false, erro: "o trecho tem registro: responda à pergunta na tela (mover junto, deixar no lugar ou cancelar)." };
          }
          r = arrastarComRegistro(E, this._aval(), alvos, dd, { ponta: null, registro: v, manterAngulos: true });
        } else r = arrastar(E, this._aval(), alvos, dd, { ponta: null, manterAngulos: true });   /* as setas também mantêm os ângulos (a regra da referência) */
        if (!r.ok) return { ok: false, erro: (r.conflitos && r.conflitos.length) || r.confirmar ? "O tubo pede decisão (conflito ou ligação): use o arraste." : (r.erro || "Não deu para mover o tubo.") };
        if (!r.ops || !r.ops.length) return { ok: false, erro: "Nada mudou." };
        var ok = b.editarLote({ op: "lote", id: "hid-seta-" + Date.now() + "-" + Math.random().toString(36).slice(2, 5), origem: "hidarrastar", ops: JSON.parse(JSON.stringify(r.ops)) });
        if (ok) { try { b.selecionar(alvos, "trocar"); } catch (e) {} }
        return ok ? { ok: true } : { ok: false, erro: "Não foi possível gravar." };
      },
      arrastando: function () { return !!this._a; }
    };
    Object.keys(UI).forEach(function (k) { BimInstArr[k] = UI[k]; });
  }

  global.BimInstArr = BimInstArr;
  if (typeof module !== "undefined" && module.exports) module.exports = BimInstArr;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
