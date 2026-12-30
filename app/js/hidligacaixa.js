/* =====================================================================
 * hidligacaixa.js (HidLigaCaixa) — A CAIXA POSTA À MÃO JÁ ENTRA LIGADA (pedidos 274 e 275, 30/12/2026). Motor PURO, ES5, Node-testável.
 *
 * O pedido do Rogério: "o importante é ela ter um ímã que vai conectar na peça. E vai pegar o tubo do outro lado que estava ali, naquele próximo, e vai
 * conectar também nela… ali vai ser entrada e o outro que está virando para o outro lado vai ser a saída." E, quando o segundo tubo não está no eixo:
 * "ele vai automaticamente já alinhar ela com a outra… vai puxar ela para cá, vai diminuir o comprimento desse tubo. A outra opção… movimentar o tubo, a
 * caixa de [inspeção], mais o comprimento do outro tubo que estava conectado na outra."
 *
 * A imagem: um tubo Ø100 sai do banheiro com a ponta solta; outro, solto também, vem de uma caixa que já existe e aponta para o mesmo canto. A pessoa põe a
 * caixa na ponta do primeiro. Antes ela ficava parada ali, sem ligar em nada, e o segundo tubo passava 20 cm ao lado da boca.
 *
 *   propor(ctx, item, cur, o) → null (nenhum tubo perto: a caixa entra onde a pessoa clicar, como sempre)
 *                             | { ok, pose{x,y,z,rotY,inst}, bocas[], ligados[], soltos[], ops[], textos[], avisos[], modo, desvio, opcoes, caimento }
 *     ctx  = { estado, avaliarFam, ops }
 *     item = { tipo: "familia", famId, tipoId, inst } | { tipo: "peca", peca, sistema, tipoCaixa, dn }
 *     cur  = { x, z } o cursor em planta
 *     o    = { raio (m), trocar (Espaço: a boca de saída no lugar da de entrada), modo: "esta" | "outra" | "ficar", yPiso, id, caimento (o sim da pessoa) }
 *   alternativas(ctx, item, cur, o) → { esta, outra, ficar }: as três contas da barra, cada uma { ok, motivo, proposta }
 *   alinhar(ctx, idCaixa, o) → a mesma conta para a caixa que JÁ está no modelo (menu da peça)
 *
 * REGRAS, e como uma mexe na outra:
 *  · O SENTIDO vem do tubo (p1 → p2): a ponta final chega (entrada), a inicial sai (saída). Por isso o padrão é entrar pela entrada; o tubo que já nasce
 *    descendo para fora pede a saída. O Espaço troca a boca, não o sentido do tubo.
 *  · EIXO NA BOCA: a ponta vai para a boca, no eixo dela. As bocas ficam em cruz: tubo a 45° não tem boca, e fica solto com o motivo.
 *  · DN e CAIMENTO do tubo desenhado não mudam. O tubo estica, encurta, e pode subir ou descer inteiro com o que está ligado nele (comecaEm e acompanha).
 *    Se a cota não fecha assim, o segundo tubo fica solto e a proposta traz `caimento`: a correção que a pessoa aceita ou não.
 *  · ALTURA: a tampa fica no piso e as bocas descem pelo prolongador (família) ou pela profundidade (peça). Boca do catálogo mais funda que o tubo: a tampa
 *    sobe, e o aviso diz quanto.
 *  · ALINHAR (padrão): a caixa corre pelo eixo do primeiro tubo até o cruzamento com o eixo do segundo. Não corre para dentro da casa, para cima de parede ou
 *    de outra caixa, nem deixa tubo menor que o encaixe: aí a opção sai apagada, com o motivo.
 *  · ALINHAR A OUTRA: quem anda é o segundo tubo com a caixa dele, pelo motor do arraste (js/biminstarr.js). Só vale quando os outros tubos dessa caixa esticam
 *    no próprio eixo; se algum tivesse de girar, a opção sai apagada.
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }   // hid:ok arredondamento (0,1 mm)
  function r5(v) { return Math.round(v * 1e5) / 1e5; }   // hid:ok arredondamento do giro (rad)
  function piso4(v) { return Math.floor(v * 1e4 + 1e-6) / 1e4; }   // hid:ok arredonda para baixo: o caimento nunca sai menor
  function teto4(v) { return Math.ceil(v * 1e4 - 1e-6) / 1e4; }    // hid:ok arredonda para cima, no começo do tubo que sai
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function d2(a, b) { return Math.hypot(a.x - b.x, a.z - b.z); }
  function d3(a, b) { return Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) + (a.z - b.z) * (a.z - b.z)); }
  function dir(a, b) { var L = d2(a, b) || 1; return { x: (b.x - a.x) / L, z: (b.z - a.z) / L }; }
  function cm(v) { var c = Math.round(v * 1000) / 10; return String(c).replace(".", ","); }   // hid:ok m → cm, 1 casa
  function pc(i) { return (Math.round(i * 1e4) / 100).toFixed(2).replace(".", ","); }          // hid:ok fração → %, 2 casas
  function outra(k) { return k === "p1" ? "p2" : "p1"; }
  function H90() { return dep("HidCaixa90", "./hidcaixa90.js"); }
  var EPS = 1e-6;   // hid:ok folga numérica
  var GEO = {
    raio: 0.60,        // hid:ok m: do cursor à ponta (ou ao eixo) do tubo que o ímã pega
    gruda: 0.30,       // hid:ok m: até aqui da posição justa, a boca encosta na ponta que o tubo já tem
    meioTubo: 0.35,    // hid:ok m: do cursor ao eixo, para partir o tubo no meio
    frente: 3.0,       // hid:ok m: o segundo tubo pode estar a até isto da boca, na direção em que ele aponta
    alinha: 1.5,       // hid:ok m: quanto a caixa (ou a outra) anda para os eixos coincidirem
    reta: 0.10,        // hid:ok m: o tubo não fica mais curto que isto entre a boca e a outra ponta
    noEixo: 0.002,     // hid:ok m: eixo a eixo, daqui para baixo é o mesmo
    grau: 1.0,         // hid:ok °: diferença entre o tubo e a boca
    no: 0.03,          // hid:ok m: duas pontas no mesmo nó (js/hidcaixa90.js GEO.no)
    fecha: 0.0006,     // hid:ok m: cota que já fecha
    pisca: 0.02        // hid:ok m: a tampa sobe até aqui sem aviso
  };
  var FAMS = /^hid-caixa-(inspecao|gordura|sifonada|areia)$/, PECAS = { caixa_inspecao: 1, caixa_sifonada: 1 };
  var NOMES = { "hid-caixa-inspecao": "caixa de inspeção", "hid-caixa-gordura": "caixa de gordura", "hid-caixa-sifonada": "caixa sifonada", "hid-caixa-areia": "caixa de areia", caixa_inspecao: "caixa de inspeção", caixa_sifonada: "caixa sifonada" };

  /* ------------------------------------------------------------------ a peça que está na mão */
  function aceita(item) { return !!item && (item.tipo === "familia" ? FAMS.test(txt(item.famId)) : !!PECAS[txt(item.peca)]); }
  function nome(item) { return NOMES[item.famId || item.peca] || "caixa"; }
  /* as bocas deitadas da família, no desenho dela sem giro: { id, papel, dn, r (do centro à ponta), ang, y } */
  function bocasDaFam(av) {
    return arr(av && av.conectores).map(function (c) { var x = num(c.x, 0), z = num(c.z, 0); return { id: c.id, papel: c.papel || (/^entrada/.test(c.id) ? "entrada" : "saida"), dn: num(c.dn, 0), r: Math.hypot(x, z), ang: Math.atan2(z, x), y: num(c.y, 0), sistema: c.sistema, opcional: !!c.opcional }; })
      .filter(function (b) { return b.r > 0.03; });   // hid:ok 3 cm: a boca do fundo (no centro) não recebe tubo deitado
  }
  function giroDif(a, b) { var g = (a - b) % (2 * Math.PI); if (g > Math.PI) g -= 2 * Math.PI; if (g < -Math.PI) g += 2 * Math.PI; return Math.abs(g) * 180 / Math.PI; }   // hid:ok volta inteira e graus
  function noMundo(ang, rot) { return ang - rot; }   /* o ângulo em planta (atan2(z, x)) de uma direção da família depois do giro: a mesma conta do BimInst.conectoresDe */
  function angDe(u) { return Math.atan2(u.z, u.x); }

  /* ------------------------------------------------------------------ o que há perto do cursor */
  function solta(W, t, k, menos) {
    var P = t[k], n = false; if (t.continua === k || t.continua === "ambos") return false;
    W.lista().forEach(function (u) { if (n || u === t || u.sistema !== t.sistema || (menos && menos[txt(u.id)])) return; if (d3(u.p1, P) <= GEO.no || d3(u.p2, P) <= GEO.no) { n = true; return; } if (H90()._int.deitado(u)) { var e = H90()._int.noEixo(u, P); if (e.s > GEO.no && e.s < e.L - GEO.no && e.lado <= GEO.no && Math.abs(e.y - P.y) <= GEO.no) n = true; } });
    return !n && !presa(W, P, t.sistema);
  }
  /* a ponta já está numa caixa, num ralo ou no ponto de uma louça */
  function presa(W, P, sis) {
    var I = H90()._int; if (I.caixaEm(W, P, sis) || I.bocaFixa(W, P, sis)) return true;
    return Object.keys(W.K).some(function (id) { var k = W.K[id], Pk = pecaDoCat(k.peca); return k.peca !== "caixa_inspecao" && Pk && num(Pk.captura, 0) > 0 && d2(k, P) <= Pk.captura && Math.abs(num(k.y, 0) - P.y) <= num(Pk.prof, 0) + 0.05; });   // hid:ok 5 cm: a ponta logo acima do corpo
  }
  function pecaDoCat(p) { var B = dep("BimInst", "./biminst.js"); return B && B.PECAS ? B.PECAS[p] : null; }
  /* o alvo do ímã: a ponta solta, o nó (a conexão que a caixa substitui) ou o meio de um tubo */
  function alvoDe(W, sis, cur, raio) {
    var I = H90()._int, best = null, L = W.lista().filter(function (t) { return sis[t.sistema] && I.deitado(t); });
    L.forEach(function (t) { ["p1", "p2"].forEach(function (k) { var d = d2(t[k], cur); if (d <= raio && (!best || d < best.d) && !presa(W, t[k], t.sistema)) best = { d: d, t: t, k: k }; }); });
    if (best) {
      var N = best.t[best.k], v = I.verticeDe({ instalacoes: { trechos: W.lista() } }, [{ x: N.x, y: N.y, z: N.z }], [], best.t.sistema);
      if (v.pontas.length === 1 && !v.passa.length) return { tipo: "ponta", v: v, t: best.t, k: best.k, sistema: best.t.sistema };
      if (v.pontas.some(function (q) { return !I.deitado(W.T[q.id]); })) return { tipo: "pe", sistema: best.t.sistema };   /* um tubo em pé desce ali: a caixa vai no pé dele, e quem faz isso é o Traçar */
      return { tipo: "no", v: v, sistema: best.t.sistema };
    }
    L.forEach(function (t) { var e = I.noEixo(t, cur); if (e.s > GEO.reta && e.s < e.L - GEO.reta && e.lado <= GEO.meioTubo && (!best || e.lado < best.d)) best = { d: e.lado, t: t, e: e }; });
    return best ? { tipo: "meio", t: best.t, v: { nos: [{ x: best.e.x, y: best.e.y, z: best.e.z }], passa: [txt(best.t.id)], pontas: [], some: [] }, sistema: best.t.sistema } : null;
  }
  /* os outros tubos soltos que apontam para a caixa: { t, k, X (cruzamento com o eixo do primeiro), lado (do centro ao eixo), frente } */
  function vizinhos(W, sis, C, fora, eixo) {
    var I = H90()._int, out = [];
    W.lista().forEach(function (t) {
      if (t.sistema !== sis || fora[txt(t.id)] || !I.deitado(t)) return; var bom = null;
      ["p1", "p2"].forEach(function (k) {
        var P = t[k], u = dir(t[outra(k)], P), f = (C.x - P.x) * u.x + (C.z - P.z) * u.z, lado = Math.abs((C.x - P.x) * u.z - (C.z - P.z) * u.x), L = d2(t.p1, t.p2);
        if (f > GEO.frente || f < -(L - GEO.reta) || lado > GEO.alinha + EPS || (f < 0 && lado > GEO.raio)) return;   /* aponta para trás, longe ou para o lado */
        if (!solta(W, t, k, fora)) return;
        var X = eixo ? I.cruza(eixo, t) : null, nota = Math.abs(f) + 2 * lado;   // hid:ok peso do desalinho na escolha
        if (!bom || nota < bom.nota) bom = { t: t, k: k, X: X, lado: lado, frente: f, nota: nota };
      });
      if (bom) out.push(bom);
    });
    return out.sort(function (a, b) { return a.nota - b.nota; });
  }
  /* o pedaço novo do tubo atravessa uma parede? */
  function furaParede(W, A, B2) {
    return W.b.paredes.filter(function (q) {
      function lado(p, a, b) { return (b.x - a.x) * (p.z - a.z) - (b.z - a.z) * (p.x - a.x); }
      return lado(A, q.p1, q.p2) * lado(B2, q.p1, q.p2) < 0 && lado(q.p1, A, B2) * lado(q.p2, A, B2) < 0;
    })[0] || null;
  }

  /* ------------------------------------------------------------------ a altura que o tubo acompanha */
  /* o tubo t vai com a ponta k para a cota y, no caimento que tem: a outra ponta e o que está ligado nela sobem ou descem o mesmo tanto.
     → null (deu) ou o motivo. Para baixo, saindo da caixa, é o comecaEm (a jusante só usa a sobra de caimento que tiver). */
  function levar(W, id, k, y, prof) {
    var I = H90()._int, t = W.T[id], dy = y - t[k].y; if (Math.abs(dy) <= GEO.fecha) { t[k].y = r4(y); W.mudou[id] = 1; return null; }
    if (prof > 8) return "a rede ligada nele é longa demais para acompanhar";   // hid:ok trava do laço
    if (W.temAcessorio(id)) return "o tubo " + id + " tem uma peça montada nele";
    if (!I.deitado(t)) { t[k].y = r4(y); W.mudou[id] = 1; return t.p1.y > t.p2.y + 0.05 ? null : "o tubo em pé " + id + " ficaria sem altura"; }   // hid:ok 5 cm de tubo em pé
    if (k === "p1" && dy < 0) return I.comecaEm(W, id, r4(y), 0);
    var o = outra(k), P0 = { x: t[o].x, y: t[o].y, z: t[o].z }, y2 = r4(t[o].y + dy), c = I.caixaEm(W, P0, t.sistema), falha = null, tocou = false;
    if (c && c.fonte === "familia") return "a caixa " + c.id + ", na outra ponta do tubo " + id + ", tem a boca na cota dela";
    if (c) {
      /* na caixa de alvenaria ou do traçado a cota do tubo é livre, desde que quem sai continue abaixo de quem entra e o tubo passe sob a tampa */
      var k0 = W.peca(c.id), HR = W.b.HR, ym = HR && HR.yMaxEntrada ? HR.yMaxEntrada(W.b.par, num(t.dn, 0), num(k0.y, 0), { tipoCaixa: k0.tipoCaixa }) : Infinity;
      if (y2 > ym + EPS && dy > 0) return "o tubo " + id + " bateria na tampa da caixa " + (k0.nome || c.id);
      W.lista().forEach(function (u) {
        if (falha || u === t || u.sistema !== t.sistema) return; var ent = d2(u.p2, c) <= H90().GEO.captura, sai = d2(u.p1, c) <= H90().GEO.captura; if (ent === sai) return;
        if (o === "p1" && ent && y2 > u.p2.y + EPS) falha = "o tubo " + id + " sairia da caixa " + (k0.nome || c.id) + " acima do que entra nela";
        if (o === "p2" && sai && y2 < u.p1.y - EPS) falha = I.comecaEm(W, txt(u.id), y2, 0);
      });
      if (falha) return falha; W.kMudou[c.id] = W.kMudou[c.id] || 1;
    } else {
      if (I.bocaFixa(W, P0, t.sistema)) return "a outra ponta do tubo " + id + " está num ponto fixo";
      if (t.continua === o || t.continua === "ambos") return "a outra ponta do tubo " + id + " continua fora do modelo";
    }
    t[k].y = r4(y); t[o].y = y2; W.mudou[id] = 1;
    if (!c) W.lista().forEach(function (u) {
      if (falha || u === t || u.sistema !== t.sistema) return;
      ["p1", "p2"].forEach(function (q) { if (!falha && d3(u[q], P0) <= GEO.no) { tocou = true; falha = levar(W, txt(u.id), q, y2, prof + 1); } });
      if (!falha && !tocou && I.deitado(u)) { var e = I.noEixo(u, P0); if (e.s > GEO.no && e.s < e.L - GEO.no && e.lado <= GEO.no && Math.abs(e.y - P0.y) <= GEO.no) falha = "o tubo " + id + " está ligado no meio do trecho " + u.id; }
    });
    return falha;
  }

  /* o sim da pessoa para o tubo que desce para o lado errado: ele vira a saída. A ponta que está na outra caixa fica na cota dela e o caimento é o mesmo,
     só que para lá; a cota na boca nova sai da conta de sempre */
  function inverter(W, id, al) {
    var t = W.T[id], q = al.t && txt(al.t.id) === id, I = H90()._int; if (!I.deitado(t)) return;
    var A = t.p1, B2 = t.p2, i = (A.y - B2.y), mao = t.pecaIni; t.p1 = { x: B2.x, y: r4(A.y + i), z: B2.z }; t.p2 = { x: A.x, y: A.y, z: A.z };
    if (t.pecaFim != null) t.pecaIni = t.pecaFim; else delete t.pecaIni; if (mao != null) t.pecaFim = mao; else delete t.pecaFim;
    if (t.continua === "p1" || t.continua === "p2") t.continua = outra(t.continua);
    W.G0[id] = { p1: copia(t.p1), p2: copia(t.p2), inv: true }; W.mudou[id] = 1; if (q) al.k = outra(al.k);
  }

  /* ==================================================================== A CONTA */
  function base(ctx, o) {   /* a leitura das paredes e do terreno não muda enquanto o modelo é o mesmo: o mouse pergunta a cada movimento */
    if (base._e === ctx.estado && base._p === (o && o.parametros)) return base._b;
    base._e = ctx.estado; base._p = o && o.parametros; base._b = H90()._int.base(ctx.estado, o); return base._b;
  }
  function propor(ctx, item, cur, o) {
    o = o || {}; var H = H90(), I = H && H._int; if (!H || !aceita(item) || !ctx || !ctx.estado || !cur) return null;
    var av = item.tipo === "familia" ? ctx.avaliarFam(item.famId, item.tipoId, item.inst || {}) : null, bocas = av ? bocasDaFam(av) : null; if (item.tipo === "familia" && !(bocas && bocas.length)) return null;
    var sis = {}; if (bocas) bocas.forEach(function (b) { sis[b.sistema] = 1; }); else sis[item.sistema || "esgoto"] = 1;
    var W = I.oficina(ctx, { parametros: o.parametros, base: base(ctx, o), manterCaimento: true }); W.aval = ctx.avaliarFam;
    var al = alvoDe(W, sis, cur, num(o.raio, GEO.raio)); if (!al || al.tipo === "pe") return null;
    var S = al.sistema, r = { ok: true, avisos: [], textos: [], ligados: [], soltos: [], modo: o.modo || "esta", sistema: S, alvo: al.tipo, desvio: 0, caimento: null, W: W, item: item, bocas: [] };
    (Array.isArray(o.inverter) ? o.inverter : (o.inverter ? [o.inverter] : [])).forEach(function (id) { if (W.T[txt(id)]) inverter(W, txt(id), al); });
    var lig = [], C, P0 = null, u1, R0 = bocas ? null : 0;   /* a peça do traçado recebe o tubo no centro */
    function raioBoca(papel) { if (!bocas) return 0; var b = bocas.filter(function (q) { return q.papel === papel; })[0] || bocas[0]; return b.r; }
    /* 1) o primeiro tubo: o que a pessoa apontou */
    if (al.tipo === "ponta") lig.push({ t: al.t, k: al.k });
    else {   /* no meio do tubo ele vira dois, com a caixa entre eles; no nó, a caixa fica no lugar da conexão (o js/hidcaixa90.js faz as duas contas) */
      var ps = I.partes(W, al.v); lig = ps.entram.concat(ps.saem); C = { x: al.v.nos[0].x, z: al.v.nos[0].z }; r.partiu = ps.partiu || null;
    }
    lig.sort(function (a, b) { return (a.k === "p2" ? 0 : 1) - (b.k === "p2" ? 0 : 1); });   /* quem chega vem primeiro */
    var pr = lig[0], troca = !!o.trocar, papelDe = function (s) { return (s.k === "p2") !== troca ? "entrada" : "saida"; };
    var eixo1 = { p1: copia(pr.t.p1), p2: copia(pr.t.p2) };
    if (al.tipo === "ponta") {
      var P = pr.t[pr.k], F1 = pr.t[outra(pr.k)], rb = bocas ? raioBoca(papelDe(pr)) : 0, a, L1 = d2(pr.t.p1, pr.t.p2); u1 = dir(F1, P); P0 = copia(P);
      a = (cur.x - P.x) * u1.x + (cur.z - P.z) * u1.z; if (Math.abs(a - rb) <= GEO.gruda) a = rb;   /* a boca encosta na ponta que o tubo tem; de longe, vai para onde o cursor está */
      if (L1 + a - rb < GEO.reta) a = rb + GEO.reta - L1;
      C = { x: P.x + u1.x * a, z: P.z + u1.z * a };
    } else u1 = dir(pr.t[outra(pr.k)], C);
    var onde = { x: C.x, z: C.z };   /* onde a pessoa pôs, antes de alinhar */
    /* 2) os outros tubos soltos que apontam para ela */
    var fora = {}; lig.forEach(function (s) { fora[txt(s.t.id)] = 1; });
    var viz = o.semVizinho ? [] : vizinhos(W, S, C, fora, eixo1), alvoAl = null;
    if (al.tipo === "ponta" || al.tipo === "meio") viz.forEach(function (q) {
      if (alvoAl || q.lado <= GEO.noEixo) return; var ang = giroDif(angDe(dir(q.t.p1, q.t.p2)), angDe(u1)) % 90; if (Math.min(ang, 90 - ang) > GEO.grau && bocas) return;   // hid:ok 90°: as bocas ficam em cruz
      alvoAl = q;
    });
    if (alvoAl) { r.desvio = alvoAl.lado; r.outroTubo = txt(alvoAl.t.id); r.outraCaixa = caixaDaPonta(W, alvoAl.t, outra(alvoAl.k)); }
    if (alvoAl && r.modo === "esta") {
      var m = correr(W, item, pr, al, alvoAl, C, bocas ? raioBoca(papelDe(pr)) : 0);
      if (m.motivo) { r.recusaEsta = m.motivo; r.modo = "ficar"; } else C = m.C;
    }
    C = { x: r4(C.x), z: r4(C.z) }; r.andou = d2(C, onde);
    /* 3) quem liga: a boca certa para cada tubo */
    if (bocas) {
      var saiu = lig.filter(function (s) { return papelDe(s) === "saida"; })[0], cand = viz.filter(function (q) { return ladoDe(q.t, C) <= GEO.noEixo; }), dirA, bA;
      /* sem saída entre os tubos apontados, a boca de saída olha para o vizinho que sai (ou, faltando, para o que resta em ângulo) */
      var vs = saiu ? null : cand.filter(function (q) { return (q.k === "p1") !== troca; })[0] || cand[0] || null;
      if (saiu) { dirA = dir(C, saiu.t[outra(saiu.k)]); bA = "saida"; } else if (vs) { dirA = dir(C, vs.t[outra(vs.k)]); bA = "saida"; r.saidaPor = txt(vs.t.id); } else { dirA = dir(C, pr.t[outra(pr.k)]); bA = papelDe(pr); }
      var b0 = bocas.filter(function (b) { return b.papel === bA; })[0] || bocas[0], rot = b0.ang - angDe(dirA), usadas = {};
      if (vs && !bocaPara(bocas, rot, dir(C, pr.t[outra(pr.k)]), {}, "entrada")) { vs = null; r.saidaPor = null; b0 = bocas.filter(function (b) { return b.papel === papelDe(pr); })[0] || bocas[0]; rot = b0.ang - angDe(dir(C, pr.t[outra(pr.k)])); }   /* bocas em linha: manda o tubo que a pessoa apontou */
      R0 = Math.atan2(Math.sin(rot), Math.cos(rot)); if (R0 < 0) R0 += 2 * Math.PI; R0 = r5(R0 > 2 * Math.PI - 1e-4 ? 0 : R0);   // hid:ok volta inteira
      lig.concat(cand.map(function (q) { return { t: q.t, k: q.k, viz: q }; })).forEach(function (s) {
        var d = dir(C, s.t[outra(s.k)]), b = bocaPara(bocas, R0, d, usadas, s === saiu || (vs && s.t === vs.t) ? "saida" : null);
        if (!b) { r.soltos.push({ id: txt(s.t.id), motivo: "não há boca livre na direção do tubo " + s.t.id }); return; }
        if (b.dn && num(s.t.dn, 0) > b.dn) { r.soltos.push({ id: txt(s.t.id), motivo: "o tubo " + s.t.id + " é DN " + s.t.dn + " e a boca é DN " + b.dn }); return; }
        usadas[b.id] = 1; s.b = b; s.principal = lig.indexOf(s) >= 0; r.ligados.push(s);
      });
    } else {
      lig.forEach(function (s) { s.principal = true; r.ligados.push(s); });
      viz.forEach(function (q) { if (ladoDe(q.t, C) + num(q.t.dn, 0) / 2000 <= H.GEO.captura) r.ligados.push({ t: q.t, k: q.k, viz: q }); });   // hid:ok DN mm → raio m
    }
    if (!r.ligados.length || !r.ligados.some(function (s) { return s.principal; })) return null;
    /* uma saída só: a segunda ponta que sai fica de fora */
    var saem = r.ligados.filter(function (s) { return s.k === "p1"; }); if (saem.length > 1) saem.slice(1).forEach(function (s) { if (s.principal) return; r.ligados.splice(r.ligados.indexOf(s), 1); r.soltos.push({ id: txt(s.t.id), motivo: "a caixa já tem a saída (" + saem[0].t.id + ")" }); });
    /* 4) as pontas em planta e as cotas */
    var foto = W.foto(), falhou = null;
    r.ligados.slice().forEach(function (s) { var m = esticar(W, s, C); if (m) { if (s.principal && s === r.ligados[0]) falhou = m; r.ligados.splice(r.ligados.indexOf(s), 1); r.soltos.push({ id: txt(s.t.id), motivo: m }); } });
    if (falhou) return { ok: false, motivo: falhou, pose: null };
    var alt = bocas ? alturaFam(W, r, item, av, bocas, C, o) : alturaPeca(W, r, item, C, o); if (alt) { W.volta(foto); return { ok: false, motivo: alt, pose: null }; }
    var ma = I.assentar(W); if (ma) { W.volta(foto); return { ok: false, motivo: ma, pose: null }; }
    r.pose.rotY = R0; r.C = C; r.onde = onde;
    marcas(r, bocas, R0, C, troca);
    fechar(ctx, W, r, item, al, P0, C, o);
    return r;
  }
  function ladoDe(t, C) { return H90()._int.noEixo(t, C).lado; }
  function bocaPara(bocas, rot, d, usadas, papel) {
    var L = bocas.filter(function (b) { return !usadas[b.id] && giroDif(noMundo(b.ang, rot), angDe(d)) <= GEO.grau; });
    return (papel ? L.filter(function (b) { return b.papel === papel; })[0] : null) || L[0] || null;
  }
  function caixaDaPonta(W, t, k) { var c = H90()._int.caixaEm(W, t[k], t.sistema); if (c) return { id: c.id, nome: c.nome || c.id }; var f = famDaBoca(W, t[k], t.sistema); return f ? { id: f, nome: f } : null; }
  function famDaBoca(W, P, sis) {
    H90()._int.bocaFixa(W, P, sis); var c = arr(W._con).filter(function (q) { return q.sistema === sis && d3(q, P) <= 0.03; })[0]; if (!c || c.famInst == null) return null;   // hid:ok 3 cm: a folga do conector (TOL_CONECTOR do js/biminst.js)
    var f = W.F.filter(function (q) { return txt(q.id) === txt(c.famInst); })[0]; return f && FAMS.test(txt(f.famId)) ? txt(f.id) : null;
  }
  /* ALINHAR ESTA CAIXA: corre pelo eixo do primeiro tubo até o eixo do segundo */
  function correr(W, item, pr, al, q, C, rb) {
    var X = q.X; if (!X) return { motivo: "o tubo " + q.t.id + " corre paralelo ao primeiro, " + cm(q.lado) + " cm ao lado: correr pelo eixo não junta os dois" };
    var anda = d2(X, C); if (anda > GEO.alinha) return { motivo: "a caixa teria de andar " + cm(anda) + " cm" };
    var F = pr.t[outra(pr.k)], P = pr.t[pr.k], u = dir(F, P), L = (X.x - F.x) * u.x + (X.z - F.z) * u.z - rb; if (al.tipo === "meio") L = Math.min(L, 1e9);   // hid:ok 1e9 = sem limite de comprimento
    if (L < GEO.reta) return { motivo: "o tubo " + pr.t.id + " ficaria com " + cm(Math.max(0, L)) + " cm até a boca" };
    var F2 = q.t[outra(q.k)], u2 = dir(F2, q.t[q.k]), L2 = (X.x - F2.x) * u2.x + (X.z - F2.z) * u2.z - rb; if (L2 < GEO.reta) return { motivo: "o tubo " + q.t.id + " ficaria com " + cm(Math.max(0, L2)) + " cm até a boca" };
    var g = lugar(W, item, X), g0 = lugar(W, item, C); if (g && !(g0 && !g.dentro)) return { motivo: g.motivo };   /* se a pessoa já a pôs encostada, o aviso basta; para dentro da casa não vai */
    var w = furaParede(W, C, X) || (d2(q.t[q.k], X) > rb ? furaParede(W, q.t[q.k], X) : null); if (w) return { motivo: "a parede " + w.id + " fica no caminho" };
    return { C: X };
  }
  function lugar(W, item, C) {
    var f = item.famId || "", p = item.peca || ""; if (/sifonada/.test(f + p)) return null;   /* a sifonada é do piso do cômodo: parede perto e dentro da casa são o lugar dela */
    return H90()._int.semLugar(W, C, item.id || null, /gordura/.test(f) ? "CG" : (item.tipo === "familia" ? "tigre" : item.tipoCaixa || "tigre"));
  }
  /* a ponta do tubo vai para a boca, no eixo dele; a cota segue o caimento que ele tem */
  function esticar(W, s, C) {
    var t = s.t, F = t[outra(s.k)], P = t[s.k], L0 = d2(t.p1, t.p2), i0 = (t.p1.y - t.p2.y) / L0, u = dir(F, P), rb = s.b ? s.b.r : 0, L = (C.x - F.x) * u.x + (C.z - F.z) * u.z - rb, min = s.b ? GEO.reta : H90().GEO.raioTigre + GEO.reta;
    if (W.temAcessorio(t.id)) return "o tubo " + t.id + " tem uma peça montada nele (registro, válvula)";
    if (L < min) return "o tubo " + t.id + " ficaria com " + cm(Math.max(0, s.b ? L : L - H90().GEO.raioTigre)) + " cm até a caixa";
    var N = { x: r4(F.x + u.x * L), z: r4(F.z + u.z * L) }, w = L > L0 + 0.01 ? furaParede(W, P, N) : null; if (w && s.viz) return "a parede " + w.id + " fica entre o tubo " + t.id + " e a caixa";   // hid:ok 1 cm
    s.L0 = L0; s.L = L; s.i0 = i0; s.y = s.k === "p2" ? piso4(F.y - i0 * L) : teto4(F.y + i0 * L);
    t[s.k] = { x: N.x, y: s.y, z: N.z }; H90()._int.tirarFim(t, s.k); W.mudou[txt(t.id)] = 1; return null;
  }
  /* a cota do tubo s tem de ser `y` na boca: anda inteiro; se a rede não acompanha, volta e fica anotado o caimento que fecharia */
  function acertaCota(W, r, s, y, o) {
    var id = txt(s.t.id), foto = W.foto(), m = levar(W, id, s.k, y, 0); if (!m) { r.textos.push("o tubo " + id + " " + (y < s.y ? "desceu " : "subiu ") + cm(Math.abs(y - s.y)) + " cm e guarda o caimento"); return null; }
    W.volta(foto); r.ligados.forEach(function (q) { q.t = W.T[txt(q.t.id)]; });
    var t = s.t, F = t[outra(s.k)], iN = s.k === "p2" ? (F.y - y) / s.L : (y - F.y) / s.L, B = dep("BimInst", "./biminst.js"), im = 0.01; try { im = num(B.declMinDn(t.sistema, num(t.dn, 0)), 1) / 100; } catch (e) { im = 0.01; }   // hid:ok % → fração; 1 % só sem o motor
    if (iN >= Math.min(im, Math.max(s.i0, 0)) - 1e-5 && iN <= 0.05 + EPS) {   // hid:ok 5 %: NBR 8160:1999, 4.2.5 (o teto do coletor)
      if (o.caimento) { t[s.k].y = r4(y); W.mudou[id] = 1; r.textos.push("o tubo " + id + " passou de " + pc(s.i0) + "% para " + pc(iN) + "% de caimento"); return null; }
      if (!r.caimento) r.caimento = { id: id, de: s.i0, para: iN, texto: "Mudar o caimento do tubo " + id + " de " + pc(s.i0) + "% para " + pc(iN) + "%" };
    }
    return m;
  }
  /* FAMÍLIA: as bocas têm cota fixa entre si; a caixa desce pelo prolongador até a cota do primeiro tubo e os outros vêm a ela */
  function alturaFam(W, r, item, av, bocas, C, o) {
    var pr = r.ligados[0], yT = num(o.yPiso, NaN); if (!isFinite(yT)) yT = H90()._int.tampaEm(W.b, C);
    var ref = pr.t[pr.k].y - pr.b.y;   /* a cota da origem da família que põe a boca no eixo do tubo, sem prolongador a mais */
    r.ligados.slice(1).forEach(function (s) {
      var y = r4(ref + s.b.y), dif = s.t[s.k].y - y; if (Math.abs(dif) <= GEO.fecha) { s.t[s.k].y = y; return; }
      var m = acertaCota(W, r, s, y, o); if (m) { r.ligados.splice(r.ligados.indexOf(s), 1); r.soltos.push({ id: txt(s.t.id), motivo: m, cota: dif }); desligar(W, s); }
    });
    pr = r.ligados[0];
    var inst = copia(item.inst || {}), p0 = num(inst.Prolongador, 0), prol = r4(yT - ref + p0), y = yT;
    if (prol < -EPS) { y = r4(ref - p0); prol = 0; if (y - yT > GEO.pisca) r.avisos.push("o tubo está raso: a tampa fica " + cm(y - yT) + " cm acima do piso"); }
    if (Math.abs(prol - p0) > EPS) {
      inst.Prolongador = prol; var a2 = W.aval(item.famId, item.tipoId, inst), b2 = bocasDaFam(a2).filter(function (b) { return b.id === pr.b.id; })[0];
      if (!b2 || Math.abs((pr.b.y - b2.y) - (prol - p0)) > 1e-3) {   // hid:ok 1 mm: o tipo sem as medidas da ficha não tem prolongador
        inst = copia(item.inst || {}); y = r4(ref); prol = p0; r.avisos.push("este modelo não tem prolongador: a caixa inteira desceu " + cm(yT - y) + " cm. Use o tipo com as medidas da ficha");
      }
    }
    r.pose = { x: C.x, y: r4(y), z: C.z, rotY: 0, inst: inst }; r.prolongador = prol; r.fundo = r4(ref + pr.b.y);
    if (prol > p0 + 0.005) r.textos.push("prolongador de " + cm(prol) + " cm");   // hid:ok 5 mm
    return null;
  }
  function desligar(W, s) { var g = W.G0[txt(s.t.id)]; if (!g) return; s.t.p1 = copia(g.p1); s.t.p2 = copia(g.p2); delete W.mudou[txt(s.t.id)]; }   /* o tubo que não fechou fica como estava */
  /* PEÇA do traçado: cada tubo na cota dele; quem sai não fica acima de quem entra */
  function alturaPeca(W, r, item, C, o) {
    var I = H90()._int, yT = num(o.yPiso, NaN); if (!isFinite(yT)) yT = I.tampaEm(W.b, C);
    var ent = r.ligados.filter(function (s) { return s.k === "p2"; }), sai = r.ligados.filter(function (s) { return s.k === "p1"; })[0];
    if (sai && ent.length) {
      var yE = Math.min.apply(null, ent.map(function (s) { return s.t.p2.y; }));
      if (sai.t.p1.y > yE + EPS) { var m = acertaCota(W, r, sai, yE, o); if (m) { if (sai.principal) return m; r.ligados.splice(r.ligados.indexOf(sai), 1); r.soltos.push({ id: txt(sai.t.id), motivo: m, cota: sai.y - yE }); desligar(W, sai); } }
    }
    var cotas = r.ligados.map(function (s) { return s.t[s.k].y; }), k = { id: "__nova", peca: item.peca, sistema: r.sistema, x: C.x, y: r4(yT), z: C.z };
    r.pose = { x: C.x, y: r4(yT), z: C.z, rotY: 0 };
    if (item.peca === "caixa_inspecao") {
      var ac = I.acertarCaixa(W, k, item.tipoCaixa || (r.sistema === "pluvial" ? "alvenaria" : W.b.par.tipoCaixa || "tigre")); if (ac) { r.peca = { prof: k.prof, tipoCaixa: k.tipoCaixa, tampa: k.tampa }; r.textos.push("profundidade de " + cm(k.prof) + " cm"); if (ac.naoTigre) r.avisos.push("a caixa é a de alvenaria (" + ac.naoTigre + ")"); }
      var alto = r.ligados.filter(function (s) { return s.t[s.k].y + num(s.t.dn, 0) / 2000 > yT; })[0]; if (alto) r.avisos.push("o tubo " + alto.t.id + " passa acima da tampa");   // hid:ok DN mm → raio m
    } else { var Pk = pecaDoCat(item.peca), fd = yT - Math.min.apply(null, cotas); if (Pk && fd > num(Pk.prof, 0)) r.avisos.push("o tubo está " + cm(fd) + " cm abaixo da grelha, e a caixa com prolongador chega a " + cm(Pk.prof) + " cm"); }
    r.fundo = Math.min.apply(null, cotas);
    return null;
  }
  /* as setas da prévia: ENTRADA e SAÍDA, na boca de cada tubo ligado; sem tubo ligado na saída, a boca de saída que ficou livre. O rótulo é o da BOCA (o que o
     Espaço troca); se o tubo desce ao contrário do que ela pede, sai o aviso e a oferta de inverter: o sentido de um tubo desenhado só muda com o sim */
  function marcas(r, bocas, rot, C, troca) {
    var y = r.fundo, M = [];
    r.ligados.forEach(function (s) { var d = dir(C, s.t[outra(s.k)]), rb = s.b ? s.b.r : H90().GEO.raioTigre; M.push({ papel: s.b ? s.b.papel : (s.k === "p2" ? "entrada" : "saida"), boca: s.b ? s.b.id : null, x: C.x + d.x * rb, y: y, z: C.z + d.z * rb, d: d, ligado: txt(s.t.id) }); });
    if (bocas) bocas.forEach(function (b) { if (b.opcional || M.some(function (m) { return m.boca === b.id; })) return; var a = noMundo(b.ang, rot), d = { x: Math.cos(a), z: Math.sin(a) }; M.push({ papel: b.papel, boca: b.id, x: C.x + d.x * b.r, y: y, z: C.z + d.z * b.r, d: d, ligado: null }); });
    else if (!M.some(function (m) { return m.papel === "saida"; })) { var e = M[0].d; M.push({ papel: "saida", boca: null, x: C.x - e.x * H90().GEO.raioTigre, y: y, z: C.z - e.z * H90().GEO.raioTigre, d: { x: -e.x, z: -e.z }, ligado: null }); }
    r.bocas = M;
    var cs = r.ligados.filter(function (s) { return s.b && s.b.papel === (s.k === "p2" ? "saida" : "entrada") && Math.abs(num(s.i0, 0)) > 1e-4; }), contra = cs[0];   // hid:ok tubo em nível não tem sentido
    if (contra) r.avisos.push("o tubo " + contra.t.id + (contra.k === "p2" ? " desce para a caixa, e está na boca de saída" : " desce para fora da caixa, e está na boca de entrada"));
    var entram = r.ligados.filter(function (s) { return s.k === "p2"; }), viz = entram.filter(function (s) { return s.viz; })[0];
    if (contra) r.inverte = { ids: cs.map(function (s) { return txt(s.t.id); }), trocar: false, texto: cs.length > 1 ? "Inverter os tubos " + cs.map(function (s) { return s.t.id; }).join(" e ") : "Inverter o tubo " + contra.t.id + ": ele vira a " + (contra.b.papel === "saida" ? "saída" : "entrada") };
    if (r.ligados.length > 1 && entram.length === r.ligados.length) {
      if (!contra) r.avisos.push("os dois tubos descem para a caixa: falta a saída");
      if (viz && !(contra && contra !== viz)) r.inverte = { ids: [txt(viz.t.id)], trocar: troca, texto: "Inverter o tubo " + viz.t.id + ": ele vira a saída" };
    }
  }
  /* as ops: os tubos, as caixas que sentiram a mudança e, no fim, a caixa nova */
  function fechar(ctx, W, r, item, al, P0, C, o) {
    var I = H90()._int;
    Object.keys(W.kMudou).forEach(function (id) { var k = W.K[id]; if (!k || k.peca !== "caixa_inspecao") return; var p0 = num(k.prof, 0); if (I.acertarCaixa(W, k, k.tipoCaixa) && W.kMudou[id] !== 2) k.prof = Math.max(p0, k.prof); });   // hid:ok 2 = mudou de lugar
    var s = I.emOps(ctx, W, {}); r.ops = s.ops; r.mudados = s.mudados;
    var idC = o.id || W.livreId(item.tipo === "familia" ? "cxf" : "cxp"), q;
    if (item.tipo === "familia") q = { op: "familia", id: idC, famId: item.famId, tipoId: item.tipoId, x: r.pose.x, y: r.pose.y, z: r.pose.z, rotY: r.pose.rotY, inst: r.pose.inst };
    else { q = { op: "peca", id: idC, peca: item.peca, sistema: r.sistema, x: r.pose.x, y: r.pose.y, z: r.pose.z }; if (item.dn) q.dn = item.dn; if (item.nome) q.nome = item.nome; if (r.peca) { q.prof = r.peca.prof; q.tipoCaixa = r.peca.tipoCaixa; if (r.peca.tampa && r.peca.tampa !== "pvc") q.tampa = r.peca.tampa; } }
    r.opCaixa = q; r.idCaixa = idC;
    var pr = r.ligados[0]; if (al.tipo === "ponta" && pr) { var dL = pr.L - pr.L0; if (Math.abs(dL) > 0.005) r.textos.unshift("o tubo " + pr.t.id + " " + (dL > 0 ? "esticou " : "encurtou ") + cm(Math.abs(dL)) + " cm"); }   // hid:ok 5 mm
    if (r.partiu) r.textos.unshift("o tubo " + r.partiu + " foi dividido na caixa");
    r.ligados.slice(1).forEach(function (q2) { if (q2.viz) { var d = q2.L - q2.L0; r.textos.push("o tubo " + q2.t.id + " foi ligado" + (Math.abs(d) > 0.005 ? " (" + (d > 0 ? "esticou " : "encurtou ") + cm(Math.abs(d)) + " cm)" : "")); } });   // hid:ok 5 mm
    r.eixos = r.ligados.map(function (q2) { return { id: txt(q2.t.id), lado: r4(ladoDe(q2.t, C)) }; });
    r.texto = texto(r, item); delete r.W;
  }
  function texto(r, item) {
    var n = nome(item), L = [n.charAt(0).toUpperCase() + n.slice(1) + " ligada em " + r.ligados.length + (r.ligados.length === 1 ? " tubo" : " tubos")];
    if (r.modo === "esta" && r.andou > GEO.noEixo && r.desvio > GEO.noEixo) L.push("andou " + cm(r.andou) + " cm para ficar no eixo do tubo " + r.outroTubo);
    r.textos.forEach(function (t) { L.push(t); }); return L.join("; ");
  }

  /* ==================================================================== AS TRÊS ESCOLHAS DA BARRA */
  function com(o, mais) { var q = {}; Object.keys(o || {}).forEach(function (k) { q[k] = o[k]; }); Object.keys(mais).forEach(function (k) { q[k] = mais[k]; }); return q; }
  function alternativas(ctx, item, cur, o) {
    var esta = propor(ctx, item, cur, com(o, { modo: "esta" })), ficar, out; if (!esta || !esta.ok) return { esta: { ok: false, motivo: esta ? esta.motivo : "nenhum tubo perto" }, outra: null, ficar: null, desvio: 0 };
    if (!(esta.desvio > GEO.noEixo)) return { esta: { ok: true, proposta: esta }, outra: null, ficar: null, desvio: 0 };
    ficar = propor(ctx, item, cur, com(o, { modo: "ficar" })); out = moverOutra(ctx, item, cur, o, ficar);
    return { desvio: esta.desvio, outroTubo: esta.outroTubo, outraCaixa: esta.outraCaixa, esta: esta.recusaEsta ? { ok: false, motivo: esta.recusaEsta } : { ok: true, proposta: esta }, outra: out, ficar: ficar && ficar.ok ? { ok: true, proposta: ficar } : { ok: false, motivo: ficar ? ficar.motivo : "" } };
  }
  /* ALINHAR A OUTRA: o segundo tubo e a caixa dele andam até o eixo da caixa nova, que fica onde a pessoa clicou */
  function moverOutra(ctx, item, cur, o, fica) {
    if (!fica || !fica.ok) return { ok: false, motivo: "a caixa não liga onde foi posta" };
    var A = dep("BimInstArr", "./biminstarr.js"), BE = dep("BimEdit", "./bimedit.js"), H = H90(), I = H._int; if (!A || !BE) return { ok: false, motivo: "o motor do arraste não está carregado" };
    var t = arr(ctx.estado.instalacoes.trechos).filter(function (q) { return txt(q.id) === fica.outroTubo; })[0], cx = fica.outraCaixa, e = I.noEixo(t, fica.C), D = { x: fica.C.x - e.x, y: 0, z: fica.C.z - e.z }, L = Math.hypot(D.x, D.z);
    if (L > GEO.alinha) return { ok: false, motivo: "a outra caixa teria de andar " + cm(L) + " cm" };
    var trav = cx ? travada(ctx, cx.id) : travada(ctx, txt(t.id)); if (trav) return { ok: false, motivo: trav };
    var R = null; try { R = A.arrastar(ctx.estado, ctx.avaliarFam, [txt(t.id)].concat(cx ? [cx.id] : []), D, {}); } catch (x) { R = { ok: false, erro: "não consegui mover a outra caixa" }; }
    if (!R || !R.ok) return { ok: false, motivo: (R && (R.erro || (arr(R.conflitos)[0] || {}).texto)) || "a rede da outra caixa não acompanha" };
    if (arr(R.trocas).length || arr(R.quebras).length || arr(R.curtos).length || arr(R.pontes).length) return { ok: false, motivo: "um tubo ligado na outra caixa teria de girar ou sair do lugar" };
    var est1 = BE.aplicar(arr(ctx.ops).concat([{ op: "lote", id: "previa-outra", ops: R.ops }])), giro = virou(ctx.estado, est1, R.ops); if (giro) return { ok: false, motivo: "o tubo " + giro + ", ligado na outra caixa, sairia da direção dele" };
    var ctx1 = { estado: est1, avaliarFam: ctx.avaliarFam, ops: arr(ctx.ops).concat([{ op: "lote", id: "previa-outra", ops: R.ops }]) };
    if (cx) {   /* a outra caixa cabe no lugar novo? Se já estava encostada, só não pode piorar para dentro da casa */
      var W1 = I.oficina(ctx1, { parametros: o && o.parametros }), c1 = W1.b.caixas.filter(function (q) { return q.id === cx.id; })[0], g = c1 ? I.semLugar(W1, c1, cx.id, "tigre") : null, W0 = I.oficina(ctx, { parametros: o && o.parametros }), c0 = W0.b.caixas.filter(function (q) { return q.id === cx.id; })[0], g0 = c0 ? I.semLugar(W0, c0, cx.id, "tigre") : null;
      if (g && !g0) return { ok: false, motivo: "a outra caixa não cabe no lugar novo: " + g.motivo };
      if (c0 && c1) { var w = furaParede(W0, c0, c1); if (w) return { ok: false, motivo: "a parede " + w.id + " fica no caminho da outra caixa" }; }
    }
    var p = propor(ctx1, item, cur, com(o, { modo: "ficar" })); if (!p || !p.ok) return { ok: false, motivo: p ? p.motivo : "a caixa nova não liga com a outra no lugar novo" };
    if (!p.ligados.some(function (s) { return txt(s.t.id) === fica.outroTubo; })) return { ok: false, motivo: (p.soltos[0] || {}).motivo || "o tubo não chega na boca" };
    p.ops = juntarOps(R.ops, p.ops); p.modo = "outra"; p.desvio = fica.desvio; p.outroTubo = fica.outroTubo; p.outraCaixa = cx;
    p.textos.unshift((cx ? "a caixa " + cx.nome + " andou " : "o tubo " + t.id + " andou ") + cm(L) + " cm"); p.texto = texto(p, item);
    return { ok: true, proposta: p };
  }
  /* o tubo que esticou continua na direção que tinha? */
  function virou(e0, e1, ops) {
    var A = {}, r = null; arr(e0.instalacoes.trechos).forEach(function (t) { A[txt(t.id)] = t; });
    arr(e1.instalacoes.trechos).forEach(function (t) { var a = A[txt(t.id)]; if (r || !a || d2(a.p1, a.p2) < 0.05 || d2(t.p1, t.p2) < 0.05) return; var g = giroDif(angDe(dir(a.p1, a.p2)), angDe(dir(t.p1, t.p2))); if (g > 0.3) r = txt(t.id); });   // hid:ok 5 cm: tubo em pé; 0,3° de folga de desenho
    return r;
  }
  function juntarOps(a, b) {   /* a segunda versão do mesmo tubo vale; o resto fica na ordem */
    var de = {}; b.forEach(function (q) { if (q.op === "trecho") de[txt(q.id)] = 1; }); return a.filter(function (q) { return !(q.op === "trecho" && de[txt(q.id)]); }).concat(b);
  }
  /* a peça fixada pela pessoa não anda (op "fixar", js/bimprecisao.js) */
  function travada(ctx, id) {
    var f = arr(ctx.estado.familias).concat(arr(ctx.estado.instalacoes && ctx.estado.instalacoes.pecas), arr(ctx.estado.instalacoes && ctx.estado.instalacoes.trechos)).filter(function (q) { return txt(q.id) === id; })[0];
    return f && f.fixo ? "a peça " + (f.nome || id) + " está fixada (Desafixar solta a peça)" : null;
  }

  /* ==================================================================== A CAIXA QUE JÁ ESTÁ NO MODELO
   * A conta é a mesma: a caixa sai (só na cópia de trabalho), as pontas dela ficam soltas, e ela volta alinhada — com o mesmo id e as mesmas propriedades. */
  function alinhar(ctx, id, o) {
    o = o || {}; id = txt(id).replace(/^edit:/, ""); var BE = dep("BimEdit", "./bimedit.js"), f = arr(ctx.estado.familias).filter(function (q) { return txt(q.id) === id; })[0], k = arr(ctx.estado.instalacoes && ctx.estado.instalacoes.pecas).filter(function (q) { return txt(q.id) === id; })[0];
    var item = f ? { tipo: "familia", famId: f.famId, tipoId: f.tipoId, inst: f.inst || {} } : k ? { tipo: "peca", peca: k.peca, sistema: k.sistema, tipoCaixa: k.tipoCaixa, dn: k.dn, nome: k.nome } : null; if (!item || !aceita(item)) return { ok: false, motivo: "Selecione uma caixa de inspeção, de gordura, sifonada ou de areia." };
    var x = f || k, trav = travada(ctx, id);
    /* ⚠ o "apagar" de peça fixada é recusado pelo js/bimedit.js: sem soltar antes NA CÓPIA, a caixa ficava no caminho de si mesma e a conta dizia que não havia tubo */
    var w = arr(ctx.ops).concat([{ op: "fixar", ids: [id], fixo: false }, { op: "apagar", id: id }]), c1 = { estado: BE.aplicar(w), avaliarFam: ctx.avaliarFam, ops: w };
    var a = alternativas(c1, item, { x: num(x.x, 0), z: num(x.z, 0) }, com(o, { yPiso: num(x.y, 0), id: id })); if (!a.esta.ok && !a.outra) return { ok: false, motivo: "Não achei tubo ligado nesta caixa: " + a.esta.motivo };
    if (!(a.desvio > GEO.noEixo)) return { ok: false, motivo: "Os tubos já passam pelo eixo desta caixa." };
    if (trav) a.esta = { ok: false, motivo: trav };
    ["esta", "outra", "ficar"].forEach(function (m) {
      var p = a[m] && a[m].proposta; if (!p) return; var q = p.opCaixa, L = [];
      if (Math.abs(q.x - num(x.x, 0)) > EPS || Math.abs(q.z - num(x.z, 0)) > EPS) L.push({ op: "mover", id: id, cx: q.x, cz: q.z });
      if (f) { var ins = {}; if (num((q.inst || {}).Prolongador, 0) !== num((f.inst || {}).Prolongador, 0)) ins.Prolongador = num((q.inst || {}).Prolongador, 0); var oi = { op: "instancia", id: id, rotY: q.rotY }; if (Object.keys(ins).length) oi.inst = ins; L.push(oi); if (Math.abs(q.y - num(f.y, 0)) > EPS) L.push({ op: "elevar", ids: [id], dy: r4(q.y - num(f.y, 0)) }); }
      else { var al = { op: "instAlterar", id: id }; if (q.prof != null) al.prof = q.prof; if (q.tipoCaixa) al.tipoCaixa = q.tipoCaixa; L.push(al); }
      p.opCaixa = null; p.ops = p.ops.concat(L);
    });
    return { ok: true, alternativas: a, item: item };
  }

  var API = { VERSAO: 1, GEO: GEO, aceita: aceita, nome: nome, propor: propor, alternativas: alternativas, alinhar: alinhar, _int: { alvoDe: alvoDe, vizinhos: vizinhos, levar: levar, bocasDaFam: bocasDaFam, solta: solta, travada: travada, virou: virou, furaParede: furaParede } };
  global.HidLigaCaixa = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
