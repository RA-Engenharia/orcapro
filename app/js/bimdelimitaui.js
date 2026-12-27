/* =====================================================================
 * bimdelimitaui.js (BimDelimitaUI) — A ABA DE DELIMITAR: A PAREDE DE FRENTE,
 * COM A TEXTURA, E AS FERRAMENTAS DE DESENHO POR CIMA (24/12/2026, ES5)
 *
 * Pedido do RT da RA: "delimitar com ferramentas de delimitação… fazer a textura
 * ficar só onde ele delimitou… retas, curvas, arcos etc. O usuário clica na
 * parede em que lançou a textura e ela abre em corte, para ele fazer isso em uma
 * aba só de edição de delimitação, com tudo que precisa".
 *
 * A aba mostra a face como quem está em pé na frente dela: as paredes vizinhas
 * cortadas, a porta e a janela no lugar e as MESMAS pedras que estão no 3D (a
 * foto usa a semente da aplicação). O que se desenha recorta a foto na hora.
 *
 * Aqui mora a TELA. A conta é de outros:
 *   js/bimdelimita.js    as formas, o encaixe e o traço que parte a parede em duas
 *   js/bimaplicar.js     a face de frente, os m² e a op que grava
 *   js/bimprecisaoui.js  BIM.precisao().revest: frente, foto, corteDe, previa, mudar
 *
 * ⚠ Tudo aqui está em METROS DA TELA (x da esquerda para a direita de quem olha,
 * y da base para cima), não no referencial gravado: a face externa é espelhada.
 * A volta (formaDe) só acontece na hora de medir e de gravar.
 * ⚠ Nada é gravado enquanto se desenha: o desfazer da aba é dela, e Concluir faz
 * UMA op — um Ctrl+Z no modelo desfaz a delimitação inteira.
 *
 * Teste: node tools/test-bimdelimitaui.js (contas) e tools/e2e-bim-revest.js (a tela)
 * ===================================================================== */
(function (global) {
  "use strict";
  var ID = "dl-1", PEGA = 9, ANDA = 4, SOBRA = 0.5, MAX_HIST = 100, S = null;

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } } return null; }
  function DL() { return dep("BimDelimita", "./bimdelimita.js"); }
  function api() { try { var p = global.BIM && global.BIM.precisao ? global.BIM.precisao() : null; return p ? p.revest : null; } catch (e) { return null; } }
  function G() { return global.Gestao || null; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function lim(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function r4(v) { v = Math.round(v * 1e4) / 1e4; return v === 0 ? 0 : v; }
  function px(v) { return Math.round(v * 10) / 10; }
  function dist(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
  function mt(v) { var s = String(Math.round(v * 1000) / 1000).replace(".", ","), i = s.indexOf(","); return i < 0 ? s + ",00" : (s.length - i < 3 ? s + "0" : s); }
  function m2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function ico(n, t) { var I = global.IconesBim; return (I && I.get(n, t || 16)) || (global.Icones && global.Icones.solo ? global.Icones.solo(n, t || 16) : ""); }
  function status(t) { try { if (global.BimShell && t) global.BimShell.status(t); } catch (e) { /* sem casca */ } }
  /* a mesma aba desenha no piso do cômodo (PARTE DO PISO, visto de cima): a frase fala do que está na tela */
  function oque() { return S && S.fr && S.fr.comodo ? { a: "o piso", na: "no piso", da: "do piso", desta: "deste piso", nesta: "neste piso", toda: "Piso inteiro", todo: "o piso inteiro", ficou: "o piso ficou como estava", nome: "Piso" }
    : { a: "a parede", na: "na parede", da: "da parede", desta: "desta parede", nesta: "nesta parede", toda: "Parede toda", todo: "a parede toda", ficou: "a parede ficou como estava", nome: "Parede" }; }

  var FER = [
    ["sel", "Selecionar", "V", "modificar", "Clique numa forma para mover, puxar os pontos ou digitar a medida."],
    ["ret", "Retângulo", "R", "dlRet", "Clique num canto e depois no canto oposto. Pode digitar a medida: 1,50 x 1,10."],
    ["reta", "Retas", "L", "dlRetas", "Clique ponto a ponto. Volte ao primeiro ponto para fechar, ou vá de uma borda à outra para partir a face em duas."],
    ["arco", "Arco", "A", "dlArco", "Clique onde o arco começa, onde termina e depois puxe para dar a curva."],
    ["curva", "Curva", "U", "dlCurva", "Clique os pontos por onde a curva passa. Enter termina."],
    ["circ", "Círculo", "C", "dlCirc", "Clique no centro e depois na borda. Pode digitar o raio."],
    ["elip", "Elipse", "E", "dlElipse", "Clique num canto e no canto oposto da caixa da elipse."],
    ["alt", "Altura", "H", "dlAltura", "Clique na altura em que o revestimento para, ou digite: 1,10."]
  ];
  /* a altura é da parede: no piso e na laje, visto de cima, ela não existe */
  function ferramentas() { return FER.filter(function (f) { return !(S && S.fr.plano && f[0] === "alt"); }); }
  var LADO = { reta: "L", arco: "A", curva: "S" }, NOME_LADO = { L: "Reta", A: "Arco", S: "Curva" };

  /* ============================================================ CONTAS (PURO) */
  /* "1,50 x 1,10" → [1.5, 1.1] ; "110 cm" → [1.1] ; o que não é medida → null */
  function lerMedida(t) {
    var P = dep("BimPrecisao", "./bimprecisao.js"), ps = String(t == null ? "" : t).split(/[xX×*;]/), out = [], i, n; if (!P) return null;
    for (i = 0; i < ps.length; i++) { n = P.lerNumero(ps[i]); if (n == null || !(n >= 0) || n > 100) return null; out.push(n); }
    return out.length < 3 ? out : null;
  }
  /* a grade do cursor acompanha o zoom: de longe anda de 10 em 10 cm, de perto de 5 em 5 mm */
  function passoDe(k) { var L = [0.005, 0.01, 0.05, 0.1], i; for (i = 0; i < L.length; i++) if (k * L[i] >= 5) return L[i]; return 0.1; }

  /* os lugares em que o cursor encaixa: cantos e meios da face, cantos dos vãos, as outras formas, a altura digitada. fora = a forma que está sendo mexida */
  function alvosDe(fr, F, fora, de, ate) {
    var P = [], U = [], Y = [], c = fr.caixa, D = DL();
    function caixa(p) { var b = [Infinity, Infinity, -Infinity, -Infinity]; p.forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); }); return b; }
    fr.poli.forEach(function (p, i) { var q = fr.poli[(i + 1) % fr.poli.length]; P.push([p[0], p[1], "canto"], [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, "meio"]); });
    U.push([c[0], "borda"], [c[2], "borda"], [(c[0] + c[2]) / 2, fr.comodo ? "meio do piso" : "meio da parede"]); Y.push([c[1], fr.plano ? "borda" : "piso"], [c[3], fr.plano ? "borda" : "topo"]);
    fr.furos.forEach(function (f) { var b = caixa(f); f.forEach(function (p) { P.push([p[0], p[1], "canto do vão"]); }); U.push([b[0], "no vão"], [b[2], "no vão"], [(b[0] + b[2]) / 2, "meio do vão"]); Y.push([b[1], "no vão"], [b[3], "no vão"]); });
    F.forEach(function (f, i) {
      if (i === fora) return; if (f.t === "p") f.v.forEach(function (v) { P.push([v.p[0], v.p[1], "ponto"]); }); else if (f.t !== "r") P.push([f.c[0], f.c[1], "centro"]); else P.push([f.a[0], f.a[1], "canto"], [f.b[0], f.a[1], "canto"], [f.b[0], f.b[1], "canto"], [f.a[0], f.b[1], "canto"]);
      var b = D.caixa(f); U.push([b[0], "alinhado"], [b[2], "alinhado"]); Y.push([b[1], "alinhado"], [b[3], "alinhado"]);
    });
    if (de != null) Y.push([de, "altura"]); if (ate != null) Y.push([ate, "altura"]);
    return { pontos: P, us: U, ys: Y, u0: c[0], y0: c[1] };
  }
  /* arrastando a forma inteira: o que encaixa são as bordas e o meio dela → { dx, dy, guias } */
  function encaixarCaixa(b, A, tol, passo) {
    function eixo(v, L) { var m = tol, r = null; v.forEach(function (x) { L.forEach(function (q) { var d = q[0] - x; if (Math.abs(d) < m) { m = Math.abs(d); r = { d: d, v: q[0], rot: q[1] }; } }); }); return r; }
    var u = eixo([b[0], b[2], (b[0] + b[2]) / 2], A.us), y = eixo([b[1], b[3], (b[1] + b[3]) / 2], A.ys), g = [];
    if (u) g.push({ e: "u", v: u.v, rot: u.rot }); if (y) g.push({ e: "y", v: y.v, rot: y.rot });
    return { dx: u ? u.d : (passo ? Math.round((b[0] - (A.u0 || 0)) / passo) * passo + (A.u0 || 0) - b[0] : 0), dy: y ? y.d : (passo ? Math.round((b[1] - (A.y0 || 0)) / passo) * passo + (A.y0 || 0) - b[1] : 0), guias: g };
  }

  /* os polígonos que a máscara da foto pinta, na ordem. ⚠ É a MESMA conta do recorte do 3D (js/bimdelimita.js limites): a forma encostada na borda passa
     dela, e a faixa de altura corta o desenho — a aba não pode mostrar uma coisa e a parede sair com outra */
  function recorte(fr, F, de, ate) {
    var D = DL(), c = fr.caixa, h = fr.L / 2; if (fr.plano) return D.limites({ forma: F }, { plano: true, dx: 0, dy: 0 });
    return D.limites({ forma: F, de: de, ate: ate }, { L: fr.L, u0: c[0] - h, u1: c[2] - h, y0: 0, H: c[3], k: 1 }).map(function (l) { return { s: l.s, p: l.p.map(function (p) { return [p[0] + h, p[1]]; }) }; });
  }
  /* SOMAR uma forma fora da faixa de altura não mostrava nada (a faixa corta o desenho todo): antes, a faixa vira desenho também → { F, de, ate } */
  function somar(e, nova, c) {
    var F = e.F, y0 = e.de != null ? e.de : c[1], y1 = e.ate != null ? e.ate : c[3];
    function r(s, a, b) { return { s: s, t: "r", a: [r4(c[0]), r4(a)], b: [r4(c[2]), r4(b)] }; }
    if (!(nova.s > 0) || (e.de == null && e.ate == null)) return { F: F.concat([nova]), de: e.de, ate: e.ate };
    if (!F.length || F[0].s < 0) F = [r(1, y0, y1)].concat(F);
    else F = F.concat(e.de != null ? [r(-1, c[1], y0)] : [], e.ate != null ? [r(-1, y1, c[3])] : []);
    return { F: F.concat([nova]), de: null, ate: null };
  }

  /* a ponta do traço está na borda da face? → { p: o ponto na borda, sobe: o ponto na caixa da face | null } ou null.
     A parede que acompanha o telhado tem o topo inclinado: a ponta fica nele e o traço sobe em pé até o topo da caixa (o que passa da parede não existe para o recorte) */
  function naBorda(fr, p, tol) {
    var B = fr.caixa, m = tol, q = null, i, n = fr.poli.length;
    if (p[0] <= B[0] || p[0] >= B[2] || p[1] <= B[1] || p[1] >= B[3]) return { p: [lim(p[0], B[0], B[2]), lim(p[1], B[1], B[3])], sobe: null };
    [[p[0] - B[0], [B[0], p[1]]], [B[2] - p[0], [B[2], p[1]]], [p[1] - B[1], [p[0], B[1]]], [B[3] - p[1], [p[0], B[3]]]].forEach(function (x) { if (x[0] <= m) { m = x[0]; q = { p: x[1], sobe: null }; } });
    if (q) return q;
    for (i = 0; i < n; i++) {
      var a = fr.poli[i], b = fr.poli[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], t = lim(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1), c = [a[0] + t * dx, a[1] + t * dy], d = dist(p, c);
      if (d <= m) { m = d; q = { p: c, sobe: Math.abs(dx) >= Math.abs(dy) ? [c[0], c[1] > (B[1] + B[3]) / 2 ? B[3] : B[1]] : [c[0] > (B[0] + B[2]) / 2 ? B[2] : B[0], c[1]] }; }
    }
    return q;
  }
  /* o traço que vai de borda a borda parte a face em duas → [ladoA, ladoB] ou null */
  function partir(fr, v, tol) {
    if (v.length < 2) return null; var a = naBorda(fr, v[0].p, tol), b = naBorda(fr, v[v.length - 1].p, tol), V; if (!a || !b) return null;
    V = v.map(function (x) { var o = { p: x.p.slice(), l: x.l }; if (x.m) o.m = x.m.slice(); return o; });
    V[0].p = a.p.map(r4); V[V.length - 1] = { p: b.p.map(r4), l: "L" }; if (a.sobe) V.unshift({ p: a.sobe.map(r4), l: "L" }); if (b.sobe) V.push({ p: b.sobe.map(r4), l: "L" });
    return DL().dividir(V, fr.caixa, 0.002);
  }

  /* as delimitações que o pedreiro mais faz, já na medida desta parede: { id, rot, de?, ate?, F? } */
  function prontas(fr) {
    var D = DL(), c = fr.caixa, W = c[2] - c[0], H = c[3] - c[1], m = (c[0] + c[2]) / 2, L = [{ id: "toda", rot: fr.comodo ? "Piso inteiro" : "Parede toda", F: [] }], pw = r4(Math.round(W * 0.4 / 0.05) * 0.05) || W / 2;
    function ret(x0, y0, x1, y1) { return { s: 1, t: "r", a: [r4(Math.max(c[0], x0)), r4(Math.max(c[1], y0))], b: [r4(Math.min(c[2], x1)), r4(Math.min(c[3], y1))] }; }
    if (!fr.plano && H > 1.3) L.push({ id: "meia", rot: "Até 1,10 m", ate: 1.1 });
    L.push({ id: "faixa", rot: "Faixa", F: [ret(c[0], c[1] + H * 0.35, c[2], c[1] + H * 0.6)] }, { id: "painel", rot: "Painel no meio", F: [ret(m - pw / 2, c[1], m + pw / 2, c[3])] },
      { id: "arco", rot: "Arco no topo", F: [D.pronta("arco-topo", r4(m - pw / 2), c[1], pw, r4(H * 0.85))] }, { id: "circulo", rot: "Círculo", F: [{ s: 1, t: "c", c: [r4(m), r4((c[1] + c[3]) / 2)], r: r4(Math.min(W, H) * 0.35) }] },
      { id: "onda", rot: "Onda", F: [D.pronta("onda", r4(c[0]), r4(c[1]), r4(W), r4(H * 0.6))] }, { id: "diagonal", rot: "Diagonal", F: [D.pronta("diagonal", r4(c[0]), r4(c[1]), r4(W), r4(H))] });
    if (fr.furos.length) L.push({ id: "vaos", rot: "Em volta dos vãos", F: fr.furos.map(function (f) { var x = f.map(function (p) { return p[0]; }), y = f.map(function (p) { return p[1]; }); return ret(Math.min.apply(null, x) - 0.3, Math.min.apply(null, y) - 0.3, Math.max.apply(null, x) + 0.3, Math.max.apply(null, y) + 0.3); }) });
    return L;
  }
  /* a forma que está nascendo entre dois cliques. alt = quadrado (Shift) */
  function daCaixa(fer, a, b, s, quad) {
    var dx = b[0] - a[0], dy = b[1] - a[1], l; if (fer === "circ") return { s: s, t: "c", c: [r4(a[0]), r4(a[1])], r: r4(dist(a, b)) };
    if (quad) { l = Math.max(Math.abs(dx), Math.abs(dy)); dx = dx < 0 ? -l : l; dy = dy < 0 ? -l : l; }
    if (fer === "elip") return { s: s, t: "e", c: [r4(a[0] + dx / 2), r4(a[1] + dy / 2)], ru: r4(Math.abs(dx) / 2), ry: r4(Math.abs(dy) / 2), g: 0 };
    return { s: s, t: "r", a: [r4(Math.min(a[0], a[0] + dx)), r4(Math.min(a[1], a[1] + dy))], b: [r4(Math.max(a[0], a[0] + dx)), r4(Math.max(a[1], a[1] + dy))] };
  }

  /* ================================================================ ESTADO */
  function X(x) { return S.v.x + x * S.v.k; }
  function Y(y) { return S.v.y - y * S.v.k; }
  function chave(F, de, ate) { return DL().escrever(F) + "|" + (de == null ? "" : de) + "|" + (ate == null ? "" : ate); }
  function pendente() { return !!S && (chave(S.F, S.de, S.ate) !== S.ini || S.topo !== S.topo0); }
  /* o que muda na parede. DUAS TEXTURAS NA MESMA FACE: topo = esta passa na frente das outras. Só vai quando mudou: sem ele a ordem delas fica como estava */
  function mudanca(F, de, ate) { var m = { forma: texto(F) || null, de: de, ate: ate }; if (S.topo !== S.topo0) m.topo = S.topo; return m; }
  function foto1() { return JSON.stringify({ F: S.F, de: S.de, ate: S.ate, topo: S.topo }); }
  function totalizar() { var p = null; try { p = api().previa(S.ref, mudanca([], null, null)); } catch (e) { p = null; } S.total = p && !p.erro ? p.area : 0; }
  function ativa() { return !!(S && S.tela && S.tela.getAttribute("data-ativa") === "1" && S.tela.getClientRects().length); }
  function guardar() { S.hist.push(foto1()); if (S.hist.length > MAX_HIST) S.hist.shift(); S.fut = []; }
  function passoHist(de, para) {
    if (!S) return false; if (S.tr || S.cx || S.partes) { voltarPonto(); return true; }
    if (!de.length) { aviso("Nada para " + (de === S.hist ? "desfazer" : "refazer") + " nesta aba."); return true; }
    para.push(foto1()); var o = JSON.parse(de.pop()); S.F = o.F; S.de = o.de; S.ate = o.ate; S.sel = S.lado = S.vert = null; if (S.topo !== o.topo) porTopo(o.topo); mudou(); return true;
  }
  function desfazer() { return S ? passoHist(S.hist, S.fut) : false; }
  function refazer() { return S ? passoHist(S.fut, S.hist) : false; }

  /* -------------------------------------------------------- abrir e fechar */
  function abrir(ref) {
    var a = api(), g = G(), d, fr, tela, nome; if (!a || !g || !ref) return false;
    if (S) { if (S.ref.id === ref.id && S.ref.face === ref.face && S.ref.camada === ref.camada && (S.ref.regiao || 0) === (ref.regiao || 0)) { g._bimVxAtivar(ID); return true; } if (!concluir()) return false; }
    d = a.dados(ref); fr = d ? a.frente(ref) : null; var volta = g._bimVxEst().ativa;
    if (!fr) { status(d ? "Esta face não abre para delimitar: use a altura (De, até) na ficha." : "Não há revestimento nesta face para delimitar."); return false; }
    nome = "Delimitar: " + d.material; tela = g._bimVxCriarTela(ID, nome); if (!tela) return false;
    try { if (global.BIM.selecionar) global.BIM.selecionar([]); } catch (e) { /* a seleção do 3D fica: as teclas daqui não chegam nela */ }
    S = { id: ID, nome: nome, ref: { id: ref.id, face: ref.face, camada: ref.camada, regiao: ref.regiao || 0, comodo: !!ref.comodo, voltar: ref.voltar || null, original: ref.original || null }, d: d, fr: fr, F: fr.formas, de: fr.de, ate: fr.ate, ini: chave(fr.formas, fr.de, fr.ate), total: 0, area: 0,
      fer: fr.formas.length ? "sel" : "ret", sinal: 1, sel: null, lado: null, vert: null, tr: null, cx: null, arr: null, partes: null, sobre: null, dig: "", p: null, bruto: null, guias: [], rot: "", hist: [], fut: [], v: null, livre: false, foto: {}, corte: null, tem: 0, toques: {}, q: 0, volta: volta === ID ? "3d" : volta };
    S.topo = S.topo0 = !fr.trechos.acima.length; totalizar();
    montar(tela, ID); g._bimVxEst().lista.push({ id: ID, nome: nome, janela: null, tipo: "delim" }); g._bimVxAtivar(ID); if (g._nivArvore) g._nivArvore();
    fundo(); return true;
  }
  /* o corte por trás e as fotos chegam depois da aba: ela abre na hora, com a cor do material, e a pedra entra em cima em menos de um segundo */
  function fundo() {
    var a = api(), s = S, fr = S.fr, c = fr.caixa, T = fr.trechos, n = ++S.tem, jan;
    S.J = [c[0] - 0.1, c[1] - 0.05, c[2] + 0.1, c[3] + 0.05]; jan = [fr.dx + S.J[0], fr.dy + S.J[1], fr.dx + S.J[2], fr.dy + S.J[3]];   /* a mesma janela no plano do trecho */
    function vale() { return S === s && S.tem === n; }
    function pedir(nome, L) {
      if (!L.length) { trocarFoto(nome, null); return; }
      a.foto(L, jan, {}).then(function (r) { if (!vale()) { if (r) URL.revokeObjectURL(r.url); return; } trocarFoto(nome, r ? r.url : null); mundo(); });
    }
    global.setTimeout(function () { if (!vale()) return; S.corte = a.corteDe(fr); mundo(); pedir("cheia", [T.cheia]); pedir("baixo", T.abaixo); pedir("cima", T.acima); }, 30);
  }
  function trocarFoto(nome, url) { if (S.foto[nome]) { try { URL.revokeObjectURL(S.foto[nome]); } catch (e) { /* já solta */ } } S.foto[nome] = url; }

  /* grava o desenho na parede. → true (gravou ou não havia o que gravar) ; false = fica na aba, com o motivo na tela */
  function gravar() {
    if (!pendente()) return true;
    var a = api(), muda = a ? mudanca(S.F, S.de, S.ate) : null, p = a ? a.previa(S.ref, muda) : null, r;
    if (!a) return false; if (!p || p.erro) { aviso((p && p.erro) || "Não deu para aplicar o desenho."); return false; }
    if (!(p.area > 0.0005)) { aviso("O desenho tirou o revestimento " + (S.fr.comodo ? "do piso inteiro" : "da parede toda") + ". Desfaça a última forma, ou cancele e use Remover."); return false; }
    S.gravando = true; try { r = a.mudar(S.ref, muda, S.d.material); } finally { S.gravando = false; }
    if (!r || !r.ok) { aviso((r && r.erro) || "Não deu para gravar o desenho."); return false; }
    S.ini = chave(S.F, S.de, S.ate); S.topo0 = S.topo; S.ref = { id: r.ref.id, face: r.ref.face, camada: r.ref.camada, regiao: r.ref.regiao || 0, comodo: !!r.ref.comodo }; S.feito = r.texto; return true;
  }
  function concluir() {
    if (!S) return true; S.tr = S.cx = S.partes = null; if (!gravar()) return false;
    var r = S.ref, t = S.feito; sair(); if (t) status(t + " (Ctrl+Z desfaz.)");
    try { if (global.BimRevestUI && global.BimRevestUI.aoAplicar) global.BimRevestUI.aoAplicar(r); } catch (e) { /* a ficha se atualiza no próximo clique */ }
    return true;
  }
  /* ⚠ a parte que acabou de nascer e não foi concluída é desfeita: senão o "Cancelar" deixava o piso dividido, com a parte sem composição e o resto
     orçado em zero. O x da aba não passa por aqui: ele grava o que estiver desenhado */
  function cancelar() {
    if (!S) return; var a = api(), nova = S.ref.voltar ? S.ref : null, m = !!nova || pendente(), ficou = oque().ficou, r = null;
    if (nova && a && a.voltarParte) { S.gravando = true; try { r = a.voltarParte(nova); } finally { S.gravando = false; } }
    sair(); if (r && r.ok) { try { if (global.BimRevestUI && global.BimRevestUI.aoAplicar) global.BimRevestUI.aoAplicar(r.ref); } catch (e) { /* a ficha se atualiza no próximo clique */ } }
    if (m) status("Delimitação cancelada: " + ficou + ".");
  }
  function sair() { var g = G(), v = S.volta || "3d"; S.fim = true; if (g) { g._bimVxFechar(ID); g._bimVxAtivar(v); } else desmontar(ID); }
  /* o x da aba, o Fechar do Navegador e a troca de projeto chegam aqui sem passar pelo Concluir: o que foi desenhado vai para a parede (Ctrl+Z desfaz) */
  function desmontar(id) {
    if (!S || id !== S.id) return; if (!S.fim) { try { if (!gravar()) status("O desenho não foi aplicado " + oque().na + ". " + (S.erro || "")); else if (S.feito) status(S.feito + " (Ctrl+Z desfaz.)"); } catch (e) { /* o modelo já saiu */ } }
    if (S.q) global.cancelAnimationFrame(S.q); if (S.ro) S.ro.disconnect(); ["cheia", "baixo", "cima"].forEach(function (k) { trocarFoto(k, null); }); S = null;
  }
  function encerrar() { if (S && !concluir()) cancelar(); }

  /* o modelo mudou por fora (Ctrl+Z na outra vista, parede esticada, medida da pedra trocada na ficha) */
  function chaveFace(fr) { return JSON.stringify([fr.poli, fr.furos, fr.tinta, fr.trechos.cheia.rev, fr.trechos.cheia.material, fr.trechos.abaixo.concat(fr.trechos.acima).map(function (t) { return [t.camada, t.material, t.rev, t.limites]; })]); }
  function modeloMudou() {
    if (!S || S.gravando) return; var a = api(), d = a && a.dados(S.ref), fr = d ? a.frente(S.ref) : null, D = DL(), mexeu = pendente(), ini;
    if (!fr) { S.fim = true; sair(); status("O revestimento saiu " + oque().desta + ": a aba de delimitar foi fechada."); return; }
    ini = chave(fr.formas, fr.de, fr.ate);
    if (!mexeu && ini !== S.ini) { S.F = fr.formas; S.de = fr.de; S.ate = fr.ate; S.sel = S.lado = S.vert = null; S.hist = []; S.fut = []; }
    if (S.cf === chaveFace(fr) && ini === S.ini) return;
    if (mexeu) S.F = D.levar(D.levar(S.F, D.inverso(S.fr.mapa)), fr.mapa);   /* a parede mudou de comprimento: na face espelhada a forma anda com ela */
    S.ini = ini; S.fr = fr; S.d = d; S.cf = chaveFace(fr); var t = a.previa(S.ref, { forma: null, de: null, ate: null }); S.total = t && !t.erro ? t.area : S.total;
    titulo(); if (!S.livre) enquadrar(); fundo(); mudou();
  }
  function texto(F) { return api().formaDe(F, S.fr.mapa); }

  /* ================================================================= A TELA */
  function bolaDe(d) { var P = global.BimPintarCat, t = P ? P.porNome(d.material) : null, U = global.BimRevestUI; return t && U && U.bola ? U.bola(t) : ""; }
  function montar(tela, id) {
    if (!S || id !== S.id) return; var s = S, d = document.createElement("div"); tela.classList.add("bim-tela-delim"); s.tela = tela; s.cf = chaveFace(s.fr); d.className = "dl"; d.tabIndex = -1;
    d.innerHTML = '<div class="dl-topo"><div class="dl-tit"></div><div class="dl-area"></div><div class="dl-fim"><button type="button" class="rvt-bt" data-dl="cancelar" title="Sai sem mudar ' + oque().a + '">Cancelar</button><button type="button" class="rvt-bt rvt-bt-forte" data-dl="concluir" title="Aplica o desenho na parede e volta ao 3D (Enter)">Concluir</button></div></div>' +
      '<div class="dl-meio"><div class="dl-fer" role="toolbar" aria-orientation="vertical" aria-label="Ferramentas de delimitar">' +
      ferramentas().map(function (f) { return '<button type="button" data-fer="' + f[0] + '" title="' + esc(f[1] + " (" + f[2] + "): " + f[4]) + '">' + ico(f[3], 20) + "<span>" + f[1] + "</span></button>"; }).join("") +
      '<button type="button" data-dl="prontas" aria-haspopup="true" title="Prontas (P): até 1,10 m, faixa, painel, arco, onda, em volta da porta">' + ico("dlProntas", 20) + "<span>Prontas</span></button></div>" +
      '<div class="dl-palco"><svg class="dl-svg" role="img" aria-label="' + (S.fr.comodo ? "O piso visto de cima" : "A parede de frente") + ', com o revestimento"><defs><mask id="dl-masc" maskUnits="userSpaceOnUse"></mask></defs><g class="dl-mundo"></g><g class="dl-sobre"></g></svg>' +
      '<div class="dl-modo"><div class="dl-sinal" role="group" aria-label="O que o desenho faz"><button type="button" data-sinal="1" title="O revestimento fica dentro do desenho (Espaço troca)">' + ico("dlPor", 16) + 'Colocar</button><button type="button" data-sinal="-1" title="O revestimento sai de dentro do desenho (Espaço troca)">' + ico("dlTirar", 16) + "Tirar</button></div>" +
      '<button type="button" class="dl-ic" data-dl="desfazer" title="Desfazer (Ctrl+Z)" aria-label="Desfazer">' + ico("desfazer", 16) + '</button><button type="button" class="dl-ic" data-dl="refazer" title="Refazer (Ctrl+Y)" aria-label="Refazer">' + ico("refazer", 16) + '</button><button type="button" class="dl-ic" data-dl="enquadrar" title="Enquadrar a parede (F)" aria-label="Enquadrar">' + ico("expandir", 16) + "</button></div>" +
      '<div class="dl-prontas" hidden></div><div class="dl-dig" hidden></div></div></div>' +
      '<div class="dl-pe"><div class="dl-campos"></div><p class="dl-dica" aria-live="polite"></p></div>';
    tela.appendChild(d); function q(c) { return d.querySelector(c); }
    s.no = { raiz: d, tit: q(".dl-tit"), area: q(".dl-area"), fer: q(".dl-fer"), palco: q(".dl-palco"), svg: q(".dl-svg"), masc: q("mask"), mundo: q(".dl-mundo"), sobre: q(".dl-sobre"), modo: q(".dl-modo"), prontas: q(".dl-prontas"), dig: q(".dl-dig"), campos: q(".dl-campos"), dica: q(".dl-dica") }; s.ctxPe = "";
    var p = s.no.palco; p.addEventListener("pointerdown", descer); p.addEventListener("pointermove", mover); p.addEventListener("pointerup", soltar); p.addEventListener("pointercancel", soltar);
    p.addEventListener("pointerleave", function () { if (S && !S.arr && !S.cx && !S.tr) { S.p = null; agendar(); } }); p.addEventListener("wheel", roda, { passive: false }); p.addEventListener("dblclick", duplo); p.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    d.addEventListener("click", clicou); d.addEventListener("change", trocou); d.addEventListener("keydown", function (e) { if (/^(INPUT|SELECT)$/.test(e.target.tagName)) { e.stopPropagation(); if (e.key === "Enter" || e.key === "Escape") { if (e.key === "Escape") e.target.value = e.target.defaultValue; e.target.blur(); foco(); } } });
    if (global.ResizeObserver) { if (s.ro) s.ro.disconnect(); s.ro = new global.ResizeObserver(function () { if (S === s) { d.setAttribute("data-estreito", d.clientWidth && d.clientWidth < 640 ? "1" : "0"); if (!S.livre || !S.v) enquadrar(); else agendar(); } }); s.ro.observe(p); }
    titulo(); enquadrar(); mundo(); mudou();
  }
  function foco() { try { S.no.raiz.focus({ preventScroll: true }); } catch (e) { /* sem foco: as teclas chegam pelo window */ } }
  function titulo() { var B = global.BimAplicar, onde = B ? B.rotulo({ tipo: "face", face: S.ref.face }, null) : ""; if (S.fr && S.fr.comodo) onde = "piso";   /* "Face superior" não diz nada para quem está no piso */
    S.no.tit.innerHTML = bolaDe(S.d) + "<div><b>" + esc(S.d.material) + "</b><span>" + esc(onde.replace(/^na |^no /, "").replace(/^./, function (c) { return c.toUpperCase(); })) + "</span></div>"; }

  function enquadrar() {
    var p = S.no.palco, w = p.clientWidth, h = p.clientHeight, c = S.fr.caixa, T = 50, k; if (!w || !h) return;
    k = lim(Math.min((w - 20) / (c[2] - c[0] + 2 * SOBRA), (h - T - 16) / (c[3] - c[1] + 1.4 * SOBRA)), 3, 4000);
    S.v = { k: k, x: w / 2 - (c[0] + c[2]) / 2 * k, y: T + (h - T - 8) / 2 + (c[1] + c[3]) / 2 * k }; S.livre = false; agendar();
  }
  function zoom(f, x, y) { var v = S.v, k = lim(v.k * f, 3, 6000), r = k / v.k; S.v = { k: k, x: x - (x - v.x) * r, y: y - (y - v.y) * r }; S.livre = true; agendar(); }

  /* o que não muda enquanto se desenha: o corte por trás, a parede, as fotos. Coordenadas em metros, y para baixo */
  function cam(P) { return "M" + P.map(function (p) { return r4(p[0]) + " " + r4(-p[1]); }).join("L") + "Z"; }
  function mundo() {
    if (!S || !S.no) return; var fr = S.fr, J = S.J || fr.caixa, P = global.BimPintarCat, h = "", f = S.foto, C = S.corte, t = fr.tinta && P ? P.porNome(fr.tinta) : null, cor = P ? (P.porNome(S.d.material) || {}).cor : null;
    function img(u, cls, mais) { return '<image class="' + cls + '" href="' + u + '" x="' + r4(J[0]) + '" y="' + r4(-J[3]) + '" width="' + r4(J[2] - J[0]) + '" height="' + r4(J[3] - J[1]) + '" preserveAspectRatio="none"' + (mais || "") + "/>"; }
    if (C) h += '<path class="dl-cortado" d="' + C.cortes.map(function (c) { return "M" + c.map(function (p) { return r4(p[0]) + " " + r4(p[1]); }).join("L") + "Z"; }).join("") + '"/>';
    h += '<path class="dl-face"' + (t && t.cor ? ' style="fill:' + esc(t.cor) + '"' : "") + ' fill-rule="evenodd" d="' + cam(fr.poli) + fr.furos.map(cam).join("") + '"/>';
    /* as outras texturas da face, na ordem em que elas vão ficar na parede: a que está atrás é pintada antes */
    var minha = f.cheia ? img(f.cheia, "dl-fantasma") + img(f.cheia, "dl-foto", ' mask="url(#dl-masc)"') : '<g mask="url(#dl-masc)"><path class="dl-cor" style="fill:' + esc(cor || "#a9a29a") + '" fill-rule="evenodd" d="' + cam(fr.poli) + fr.furos.map(cam).join("") + '"/></g>', baixo = f.baixo ? img(f.baixo, "dl-outra") : "", cima = f.cima ? img(f.cima, "dl-outra") : "";
    h += S.topo ? baixo + cima + minha : S.topo0 ? minha + baixo + cima : baixo + minha + cima;
    if (C) h += '<path class="dl-linha" d="' + C.linhas.map(function (l) { return "M" + r4(l[0]) + " " + r4(l[1]) + "L" + r4(l[2]) + " " + r4(l[3]); }).join("") + '"/>';
    S.no.mundo.innerHTML = h; mascara(); agendar();
  }
  /* o desenho com a forma que ainda está sendo feita: a textura já responde antes do segundo clique */
  function comPrevia() { var n = nascendo(), e = { F: S.F, de: S.de, ate: S.ate }; return n && DL().existe(n) ? somar(e, n, S.fr.caixa) : e; }
  function nascendo() { return S.cx && S.p ? daCaixa(S.fer, S.cx.a, S.p, S.sinal, S.quad) : null; }
  function mascara() {
    if (!S || !S.no) return; var J = S.J || S.fr.caixa, e = comPrevia(), L = recorte(S.fr, e.F, e.de, e.ate), m = S.no.masc, cheio = !L.length || L[0].s < 0;
    var x = r4(J[0]), y = r4(-J[3]), w = r4(J[2] - J[0]), h = r4(J[3] - J[1]); m.setAttribute("x", x); m.setAttribute("y", y); m.setAttribute("width", w); m.setAttribute("height", h);
    m.innerHTML = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (cheio ? "#fff" : "#000") + '"/>' + L.map(function (l) { return '<path d="' + cam(l.p) + '" fill="' + (l.s > 0 ? "#fff" : "#000") + '"/>'; }).join("");
  }
  function agendar() { if (S && !S.q) S.q = global.requestAnimationFrame(function () { if (!S) return; S.q = 0; quadro(); }); }
  function quadro() {
    if (!S.v || !S.no) return; S.no.mundo.setAttribute("transform", "matrix(" + S.v.k + " 0 0 " + S.v.k + " " + S.v.x + " " + S.v.y + ")");
    if (S.vivo) { mascara(); medir(); } sobre(); dica(); digitado();
  }
  /* o desenho mudou: a foto recortada, os m², os campos e os botões */
  function mudou() { if (!S || !S.no) return; S.alvos = null; S.vivo = false; mascara(); medir(); botoes(); campos(true); agendar(); lateral(); }
  /* o painel Propriedades acompanha o desenho (a área e as formas), sem repintar a cada tecla */
  function lateral() { var s = S; global.clearTimeout(s.tp); s.tp = global.setTimeout(function () { if (S === s && ativa() && global.BimShell && global.BimShell.pintarProps) { try { global.BimShell.pintarProps(null); } catch (e) { /* sem painel */ } } }, 160); }
  function medir() {
    var a = api(), e = comPrevia(), p = null; try { p = a.previa(S.ref, mudanca(e.F, e.de, e.ate)); } catch (x) { p = null; }
    S.area = p && !p.erro ? p.area : 0; S.no.area.innerHTML = "<b>" + m2(S.area) + " m²</b> de " + m2(S.total) + " m²";
  }
  function botoes() {
    [].forEach.call(S.no.fer.querySelectorAll("[data-fer]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-fer") === S.fer ? "true" : "false"); });
    var s = S.sel != null ? S.F[S.sel].s : S.sinal; [].forEach.call(S.no.modo.querySelectorAll("[data-sinal]"), function (b) { b.setAttribute("aria-pressed", +b.getAttribute("data-sinal") === s ? "true" : "false"); });
    S.no.modo.querySelector('[data-dl="desfazer"]').disabled = !S.hist.length && !S.tr && !S.cx; S.no.modo.querySelector('[data-dl="refazer"]').disabled = !S.fut.length;
    S.no.palco.setAttribute("data-fer", S.partes ? "lado" : S.fer);
  }

  /* ---------------------------------------- o desenho por cima (em pixels) */
  function cp(P, fecha) { return "M" + P.map(function (p) { return px(X(p[0])) + " " + px(Y(p[1])); }).join("L") + (fecha ? "Z" : ""); }
  function linha(cls, a, b) { return '<path class="' + cls + '" d="' + cp([a, b]) + '"/>'; }
  function chip(x, y, t, cls, campo) { var w = Math.round(String(t).length * 6.4 + 12), W = S.no.palco.clientWidth, H = S.no.palco.clientHeight; x = lim(x, w / 2 + 4, W - w / 2 - 4); y = lim(y, 14, H - 14); return '<g class="dl-chip' + (cls ? " " + cls : "") + '"' + (campo ? ' data-campo="' + campo + '"' : "") + ' transform="translate(' + px(x) + " " + px(y) + ')"><rect x="' + -w / 2 + '" y="-10" width="' + w + '" height="20" rx="4"/><text y="4">' + esc(t) + "</text></g>"; }
  function sobre() {
    var D = DL(), h = "", g0 = "", c = S.fr.caixa, n = nascendo(), i;
    if (S.partes) { S.partes.forEach(function (f, j) { h += '<path class="dl-parte" data-em="' + (S.sobre === j ? 1 : 0) + '" data-s="' + S.sinal + '" d="' + cp(D.contorno(f), true) + '"/>'; }); h += '<path class="dl-halo" d="' + cp(tracoPts(S.tr.v)) + '"/><path class="dl-traco" d="' + cp(tracoPts(S.tr.v)) + '"/>'; }
    h += faixa();
    for (i = 0; i < S.F.length; i++) { var P = cp(D.contorno(S.F[i]), true); h += '<path class="dl-halo" d="' + P + '"/><path class="dl-forma" data-s="' + S.F[i].s + '" data-sel="' + (S.sel === i ? 1 : 0) + '" d="' + P + '"/>'; }
    if (n) { P = cp(D.contorno(n), true); h += '<path class="dl-halo" d="' + P + '"/><path class="dl-forma" data-s="' + n.s + '" data-sel="1" d="' + P + '"/>' + (D.existe(n) ? cotas(n, false) : ""); }
    if (S.tr && !S.partes) h += traco();
    if (S.sel != null && !n && !S.tr) h += escolhida(S.F[S.sel]);
    if (S.fer === "alt" && S.p) { n = S.dig ? lerMedida(S.dig) : null; n = lim(n ? n[0] : S.p[1], 0, c[3]); h += linha("dl-halo", [c[0], n], [c[2], n]) + linha("dl-faixa", [c[0], n], [c[2], n]) + (S.dig ? "" : chip(X((c[0] + c[2]) / 2), Y(n) - 14, (S.sinal > 0 ? "até " : "a partir de ") + mt(n) + " m")); }   /* digitando, a linha já vai para a altura digitada */
    S.guias.forEach(function (g) { g0 += g.e === "u" ? '<path class="dl-guia" d="M' + px(X(g.v)) + " 0V" + S.no.palco.clientHeight + '"/>' : '<path class="dl-guia" d="M0 ' + px(Y(g.v)) + "H" + S.no.palco.clientWidth + '"/>'; });
    if (S.p && S.fer !== "sel" && S.fer !== "alt" && !S.partes) h += '<circle class="dl-mira" cx="' + px(X(S.p[0])) + '" cy="' + px(Y(S.p[1])) + '" r="4"/>';
    if (S.p && S.rot && (S.fer !== "sel" || S.arr)) h += '<text class="dl-rot" x="' + px(X(S.p[0]) + 10) + '" y="' + px(Y(S.p[1]) + 18) + '">' + esc(S.rot) + "</text>";
    S.no.sobre.innerHTML = g0 + h;   /* as guias por baixo: a linha tracejada riscava o número da medida */
  }
  /* a altura digitada: a linha se puxa com o mouse. Sem altura, a alça fica no topo e na base, para puxar dali */
  function faixa() {
    if (S.fr.plano) return ""; var c = S.fr.caixa, m = X((c[0] + c[2]) / 2), h = "", livre = S.fer === "sel" && S.sel == null;
    [["ate", S.ate, c[3]], ["de", S.de, c[1]]].forEach(function (f) {
      var y = f[1] != null ? f[1] : f[2]; if (f[1] == null && !(livre && !S.F.length)) return; if (f[1] != null) h += linha("dl-halo", [c[0], y], [c[2], y]) + linha("dl-faixa", [c[0], y], [c[2], y]);
      if (livre) h += '<g class="dl-puxa" data-faixa="' + f[0] + '"><rect x="' + px(m - 17) + '" y="' + px(Y(y) - 7) + '" width="34" height="14" rx="7"/><path d="M' + px(m - 6) + " " + px(Y(y) - 2) + "h12M" + px(m - 6) + " " + px(Y(y) + 2) + 'h12"/></g>';
      if (f[1] != null) h += chip(m + 60, Y(y), mt(y) + " m", "", f[0]);
    });
    return h;
  }
  /* a largura e a altura da forma, e a distância até a quina e o piso; clicar no número leva ao campo dele */
  function cotas(f, campo) {
    var b = DL().caixa(f).map(r4), c = S.fr.caixa, x0 = X(b[0]), x1 = X(b[2]), y0 = Y(b[1]), y1 = Y(b[3]), h = "", H = S.no.palco.clientHeight, W = S.no.palco.clientWidth, cy = y1 - 20 > 54 ? y1 - 20 : (y0 + 20 < H - 8 ? y0 + 20 : y1 + 20), cx = x1 + 22 < W - 30 ? x1 + 22 : x0 - 22;
    function r(a) { return '<path class="dl-halo dl-fino" d="' + a + '"/><path class="dl-cota" d="' + a + '"/>'; }
    if (f.t === "c") return r("M" + px(X(f.c[0])) + " " + px(Y(f.c[1])) + "H" + px(X(f.c[0] + f.r))) + chip(X(f.c[0] + f.r / 2), Y(f.c[1]) - 13, "raio " + mt(f.r), "", campo ? "raio" : "");
    h += r("M" + px(x0) + " " + px(cy) + "H" + px(x1) + "M" + px(x0) + " " + px(cy - 5) + "v10M" + px(x1) + " " + px(cy - 5) + "v10") + chip((x0 + x1) / 2, cy, mt(b[2] - b[0]), "", campo ? "larg" : "");
    h += r("M" + px(cx) + " " + px(y0) + "V" + px(y1) + "M" + px(cx - 5) + " " + px(y0) + "h10M" + px(cx - 5) + " " + px(y1) + "h10") + chip(cx, (y0 + y1) / 2, mt(b[3] - b[1]), "", campo ? "alt" : "");
    if (campo && b[0] - c[0] > 0.03) h += r("M" + px(X(c[0])) + " " + px((y0 + y1) / 2) + "H" + px(x0)) + chip((X(c[0]) + x0) / 2, (y0 + y1) / 2, mt(b[0] - c[0]), "dl-fraco", "esq");
    if (campo && b[1] - c[1] > 0.03) h += r("M" + px((x0 + x1) / 2) + " " + px(Y(c[1])) + "V" + px(y0)) + chip((x0 + x1) / 2, (Y(c[1]) + y0) / 2, mt(b[1] - c[1]), "dl-fraco", "base");
    return h;
  }
  function escolhida(f) {
    var D = DL(), h = S.arr && S.arr.t === "alca" ? cotas(f, false) : cotas(f, true), l;
    if (S.lado != null) { l = D.lados(f).filter(function (x) { return x.i === S.lado; })[0]; if (l) h += '<path class="dl-lado" d="' + cp(l.pts) + '"/>'; }
    if (S.fer === "sel") D.alcas(f).forEach(function (a) { var x = px(X(a.p[0])), y = px(Y(a.p[1])), v = a.id === "v" + S.vert ? " dl-alca-em" : ""; h += a.tipo === "lado" ? '<rect class="dl-alca" x="' + (x - (/l[02]/.test(a.id) ? 8 : 3)) + '" y="' + (y - (/l[02]/.test(a.id) ? 3 : 8)) + '" width="' + (/l[02]/.test(a.id) ? 16 : 6) + '" height="' + (/l[02]/.test(a.id) ? 6 : 16) + '" rx="3"/>' : a.tipo === "vertice" ? '<rect class="dl-alca' + v + '" x="' + (x - 5) + '" y="' + (y - 5) + '" width="10" height="10" rx="1.5"/>' : '<circle class="dl-alca dl-alca-' + a.tipo + '" cx="' + x + '" cy="' + y + '" r="5.5"/>'; });
    return h;
  }
  /* o traço aberto: os pontos já marcados, com os arcos e as curvas de cada trecho */
  function tracoPts(v) {
    var D = DL(), out = [], i = 0, j; if (!v.length) return out;
    while (i < v.length - 1) {
      if (v[i].l === "S") { j = i; while (j < v.length - 1 && v[j].l === "S") j++; D.pontosCurva(v.slice(i, j + 1).map(function (q) { return q.p; }), false).forEach(function (p) { out.push(p); }); i = j; continue; }
      (v[i].l === "A" && v[i].m ? D.pontosArco(v[i].p, v[i].m, v[i + 1].p) : [v[i].p, v[i + 1].p]).forEach(function (p) { out.push(p); }); i++;
    }
    return out.length ? out : [v[0].p];
  }
  function traco() {
    var t = S.tr, l = LADO[S.fer] || "L", u = t.v[t.v.length - 1], v = t.v.map(function (x) { return { p: x.p, l: x.l, m: x.m }; }), h, comp = "";
    if (S.p) {
      if (t.fim) { v[v.length - 1].l = "A"; v[v.length - 1].m = S.p; v.push({ p: t.fim, l: "L" }); } else { v[v.length - 1].l = l === "S" ? "S" : "L"; v.push({ p: S.p, l: "L" }); }
      if (!t.fim && dist(u.p, S.p) > 0.02) comp = chip((X(u.p[0]) + X(S.p[0])) / 2, (Y(u.p[1]) + Y(S.p[1])) / 2 - 14, mt(dist(u.p, S.p)));
      else if (t.fim && DL().arco3(u.p, S.p, t.fim)) comp = chip(X(S.p[0]), Y(S.p[1]) - 16, "raio " + mt(DL().arco3(u.p, S.p, t.fim).r));
    }
    h = '<path class="dl-halo" d="' + cp(tracoPts(v)) + '"/><path class="dl-traco" data-s="' + S.sinal + '" d="' + cp(tracoPts(v)) + '"/>';
    t.v.forEach(function (q, i) { h += '<circle class="dl-ponto" data-1="' + (i ? 0 : 1) + '" cx="' + px(X(q.p[0])) + '" cy="' + px(Y(q.p[1])) + '" r="' + (i ? 3.5 : 5.5) + '"/>'; });
    if (t.fim) h += '<circle class="dl-ponto" data-1="0" cx="' + px(X(t.fim[0])) + '" cy="' + px(Y(t.fim[1])) + '" r="3.5"/>';
    return h + comp;
  }
  function dica() {
    var t = "", f = FER.filter(function (x) { return x[0] === S.fer; })[0]; if (S.erro && Date.now() < S.erroAte) { if (S.no.dica.textContent !== S.erro) S.no.dica.textContent = S.erro; S.no.dica.setAttribute("data-erro", "1"); return; }
    S.erro = ""; S.no.dica.removeAttribute("data-erro");
    if (S.partes) t = S.sinal > 0 ? "Clique no lado que FICA com o revestimento. Esc continua o traço." : "Clique no lado de onde o revestimento SAI. Esc continua o traço.";
    else if (S.cx) t = S.fer === "circ" ? "Clique na borda do círculo, ou digite o raio e Enter." : (S.cx.larg ? "Largura " + mt(S.cx.larg) + " m. Agora digite a altura e Enter, ou clique." : "Clique no canto oposto, ou digite largura x altura (1,50 x 1,10) e Enter.");
    else if (S.tr) t = S.fer === "arco" ? (S.tr.fim ? "Puxe o meio do arco e clique, ou digite a altura do arco (a flecha) e Enter." : "Clique onde o arco termina.") : (S.fer === "curva" ? "Clique o próximo ponto da curva. Enter termina, Backspace volta um ponto." : "Clique o próximo ponto, ou digite o comprimento e Enter. Shift deixa no esquadro, Backspace volta um ponto.");
    else if (S.fer === "sel") t = S.sel != null ? (S.vert != null ? "Puxe o ponto para mudar de lugar. Delete tira o ponto." : S.lado != null ? "Este lado pode virar arco ou curva: escolha embaixo." : "Arraste para mover, puxe os pontos ou digite a medida. Clique num lado para dobrar em arco ou curva.") : (S.F.length || S.de != null || S.ate != null ? f[4] : "Escolha uma ferramenta ao lado, ou puxe a alça do topo da parede para mudar a altura.");
    else t = f[4];
    if (S.no.dica.textContent !== t) S.no.dica.textContent = t;
  }
  function aviso(t) { if (!S) { status(t); return; } S.erro = t; S.erroAte = Date.now() + 6000; agendar(); global.setTimeout(agendar, 6100); }
  function digitado() { var d = S.no.dig, on = !!S.dig && !!S.p; if (d.hidden === on) d.hidden = !on; if (!on) return; d.textContent = S.dig; d.style.left = px(lim(X(S.p[0]) + 16, 4, S.no.palco.clientWidth - 110)) + "px"; d.style.top = px(lim(Y(S.p[1]) - 40, 4, S.no.palco.clientHeight - 34)) + "px"; }

  /* ------------------------------------------------ a barra de baixo */
  function campoNum(k, rot, v, hol) { return "<label>" + rot + '<input data-dlc="' + k + '" inputmode="decimal" value="' + (v == null ? "" : mt(v)) + '"' + (hol ? ' placeholder="' + hol + '"' : "") + "></label>"; }
  function bt(ac, ic, rot, dc) { return '<button type="button" class="rvt-bt" data-dl="' + ac + '" title="' + esc(dc) + '">' + (ic ? ico(ic, 14) : "") + "<span>" + esc(rot) + "</span></button>"; }
  function campos(forca) {
    var c = S.no.campos, f = S.sel != null ? S.F[S.sel] : null, m, l, k, h = "", F = S.fr.caixa; k = S.partes ? "partes" : S.tr || S.cx ? "traco" : f ? "forma" + S.sel + f.t + "/" + S.lado + "/" + S.vert : "faixa" + (S.F.length ? 1 : 0);
    if (k === S.ctxPe && !forca) return; if (c.contains(document.activeElement) && k === S.ctxPe && !forca) return; S.ctxPe = k;
    if (S.partes || S.tr || S.cx) h = (S.tr && !S.partes ? bt("terminar", "check", "Terminar", "Termina o traço (Enter ou duplo clique)") + bt("voltar", "voltar", "Voltar um ponto", "Tira o último ponto (Backspace)") : "") + bt("desistir", "fechar", "Desistir", "Larga este desenho (Esc)");
    else if (f) {
      m = DL().medidas(f); h = campoNum("esq", "Da esquerda", m.esq - F[0]) + campoNum("base", S.fr.plano ? "De baixo" : "Do piso", m.base - F[1]) + (f.t === "c" ? campoNum("raio", "Raio", f.r) : campoNum("larg", "Largura", m.larg) + campoNum("alt", "Altura", m.alt)) + "<i>m</i>";
      if (S.vert != null) h += bt("tirar-ponto", "lixeira", "Tirar ponto", "Tira este ponto do contorno (Delete)");
      else if (S.lado != null && (f.t === "r" || f.t === "p")) { l = f.t === "r" ? "L" : f.v[S.lado].l; h += '<span class="dl-seg" role="group" aria-label="Este lado">' + ["L", "A", "S"].map(function (x) { return '<button type="button" data-lado="' + x + '" aria-pressed="' + (x === l ? "true" : "false") + '">' + NOME_LADO[x] + "</button>"; }).join("") + "</span>" + bt("mais-ponto", "mais", "Ponto", "Põe um ponto no meio deste lado"); }
      h += '<span class="dl-dir">' + bt("duplicar", "copiar", "Duplicar", "Faz uma cópia ao lado (Ctrl+D)") + bt("espelhar", "espelhar", "Espelhar", "Faz uma cópia do outro lado do meio " + oque().da) + bt("excluir", "lixeira", "Excluir", "Tira esta forma (Delete)") + "</span>";
    } else h = (S.fr.plano ? "" : campoNum("de", "Revestimento de", S.de, "base") + campoNum("ate", "até", S.ate, "topo") + "<i>m</i>") + (S.F.length || S.de != null || S.ate != null ? '<span class="dl-dir">' + bt("limpar", "restaurar", oque().toda, "Tira todo o desenho e a altura: o revestimento volta a cobrir " + (S.fr.comodo ? "o piso inteiro" : "a parede inteira")) + "</span>" : "");
    if (!f && !(S.partes || S.tr || S.cx) && outras().length) {
      l = outras(); m = l.every(function (t) { return t.material === l[0].material; }) ? l[0].material : "outras texturas"; l = '<span class="dl-ordem"><label title="Vale onde as duas se encontram">Sobre ' + esc(m) + '</label><span class="dl-seg" role="group" aria-label="Sobre ' + esc(m) + '">' + [["1", "Na frente"], ["0", "Atrás"]].map(function (x) { return '<button type="button" data-topo="' + x[0] + '" aria-pressed="' + ((x[0] === "1") === !!S.topo ? "true" : "false") + '">' + x[1] + "</button>"; }).join("") + "</span></span>";
      h = h.indexOf('<span class="dl-dir">') < 0 ? h + l : h.replace('<span class="dl-dir">', l + '<span class="dl-dir">');
    }
    c.innerHTML = h;
  }
  function focar(k) { var i = S.no.campos.querySelector('[data-dlc="' + k + '"]'); if (i) { i.focus(); i.select(); } }
  function trocou(e) {
    var i = e.target, k = i && i.getAttribute ? i.getAttribute("data-dlc") : null, t, v, f, n, F = S.fr.caixa; if (!k) return; t = i.value.trim(); v = t ? lerMedida(t) : null;
    if (t && (!v || v.length > 1)) { aviso("Não entendi a medida. Escreva em metros (1,10) ou em centímetros (110 cm)."); campos(true); return; } v = v ? v[0] : null;
    if (k === "de" || k === "ate") {
      if (v != null && ((k === "de" && v < 0.005) || (k === "ate" && v > F[3] - 0.005))) v = null; var de = k === "de" ? v : S.de, ate = k === "ate" ? v : S.ate;
      if (de != null && ate != null && ate - de < 0.01) { aviso("O “até” precisa ficar acima do “de”."); campos(true); return; } guardar(); S.de = de; S.ate = ate; mudou(); return;
    }
    f = S.F[S.sel]; if (!f || v == null) { campos(true); return; } n = DL().ajustar(f, k, k === "esq" ? v + F[0] : k === "base" ? v + F[1] : v);
    if (!n) { aviso("Medida pequena demais: use pelo menos 1 cm."); campos(true); return; } guardar(); S.F[S.sel] = n; mudou();
  }

  /* -------------------------------------------------------- mouse, dedo, roda */
  function local(e) { var r = S.no.palco.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function metros(e) { var l = local(e); return [(l[0] - S.v.x) / S.v.k, (S.v.y - l[1]) / S.v.k]; }
  function encaixe(p, e, fora) {
    var t = S.tr, A, r; S.quad = !!e.shiftKey; if (e.ctrlKey || e.metaKey) return { p: [r4(p[0]), r4(p[1])], guias: [], rot: "" };
    if (e.shiftKey && t && !t.fim) { r = DL().esquadro(t.v[t.v.length - 1].p, p); var g = passoDe(S.v.k), o = S.fr.caixa; return { p: [r4(Math.abs(r[0] - p[0]) < 1e-9 ? Math.round((r[0] - o[0]) / g) * g + o[0] : r[0]), r4(Math.abs(r[1] - p[1]) < 1e-9 ? Math.round((r[1] - o[1]) / g) * g + o[1] : r[1])], guias: [], rot: "no esquadro" }; }
    if (!S.alvos || S.alvos.fora !== fora) { S.alvos = alvosDe(S.fr, S.F, fora, S.de, S.ate); S.alvos.fora = fora; }
    A = { pontos: S.alvos.pontos, us: S.alvos.us, ys: S.alvos.ys, u0: S.alvos.u0, y0: S.alvos.y0, passo: passoDe(S.v.k) };
    if (t) { A.pontos = [[t.v[0].p[0], t.v[0].p[1], t.v.length > 2 ? "fechar aqui" : "começo"]].concat(A.pontos); A.us = t.v.map(function (v) { return [v.p[0], "em pé"]; }).concat(A.us); A.ys = t.v.map(function (v) { return [v.p[1], "em nível"]; }).concat(A.ys); }
    /* o passo conta a partir do ponto já marcado: o que sai redondo é a MEDIDA da forma, e não o lugar do segundo canto */
    r = S.cx ? S.cx.a : (t ? t.v[t.v.length - 1].p : null); if (r) { A.u0 = r[0]; A.y0 = r[1]; }
    if (S.cx && S.fer === "circ") {
      A.passo = 0; var q = DL().encaixar(p, A, PEGA / S.v.k), d = dist(r, p), g1 = passoDe(S.v.k), n = Math.max(g1, Math.round(d / g1) * g1);
      return q.ponto || q.guias.length || d < 1e-6 ? q : { p: [r4(r[0] + (p[0] - r[0]) / d * n), r4(r[1] + (p[1] - r[1]) / d * n)], guias: [], rot: "" };
    }
    return DL().encaixar(p, A, PEGA / S.v.k);
  }
  function mirar(e, fora) { S.bruto = metros(e); var r = encaixe(S.bruto, e, fora); S.p = r.p; S.guias = r.guias; S.rot = r.rot; }
  function semMira() { S.guias = []; S.rot = ""; }

  /* o que está sob o cursor na ferramenta Selecionar: a alça da forma escolhida, a linha da altura, a forma */
  function sob(p, alvo) {
    var D = DL(), t = PEGA / S.v.k, f = S.sel != null ? S.F[S.sel] : null, m = t * 1.2, r = null, q = alvo && alvo.closest ? alvo.closest("[data-faixa]") : null;
    if (f) D.alcas(f).forEach(function (a) { var d = dist(p, a.p); if (d < m || (d < t * 1.2 && a.tipo === "vertice" && r && r.a.tipo === "lado")) { m = d; r = { t: "alca", a: a }; } }); if (r) return r;
    if (q) return { t: "faixa", k: q.getAttribute("data-faixa") };
    q = D.sob(S.F, p, t); if (q) return { t: "forma", i: q.f, lado: q.lado };
    if (p[0] > S.fr.caixa[0] && p[0] < S.fr.caixa[2]) { if (S.ate != null && Math.abs(p[1] - S.ate) < t * 0.7) return { t: "faixa", k: "ate" }; if (S.de != null && Math.abs(p[1] - S.de) < t * 0.7) return { t: "faixa", k: "de" }; }
    return null;
  }
  function descer(e) {
    if (!S || !S.v || (e.target.closest && e.target.closest(".dl-modo,.dl-prontas"))) return; S.no.prontas.hidden = true; foco(); S.toques[e.pointerId] = [e.clientX, e.clientY];
    var n = Object.keys(S.toques).length, campo, q, D = DL(); if (n > 1) { if (S.tr && !S.partes && Date.now() - S.marcou < 500) voltarPonto(); S.arr = { t: "pinca" }; S.cx = null; pinca(true); return; }   /* dois dedos: aproximar e andar; o ponto que o primeiro dedo marcou sai */
    try { S.no.palco.setPointerCapture(e.pointerId); } catch (x) { /* o ponteiro já soltou */ }
    if (e.button === 1) { e.preventDefault(); S.arr = { t: "vista", x: e.clientX, y: e.clientY, v: S.v }; return; } if (e.button === 2) { if (S.tr && !S.partes) terminar(); return; } if (e.button) return;
    campo = e.target.closest ? e.target.closest("[data-campo]") : null; if (campo) { var k = campo.getAttribute("data-campo"); e.preventDefault(); if (k === "de" || k === "ate") { S.sel = S.lado = S.vert = null; campos(true); } focar(k); return; }
    S.bruto = metros(e); if (S.partes) { escolherLado(S.bruto); return; }
    if (S.fer !== "sel") {
      mirar(e); if (S.fer === "alt") porAltura(S.p[1]); else if (LADO[S.fer]) { S.marcou = Date.now(); clicarTraco(S.p); } else if (S.cx) fecharCaixa(S.p); else { S.sel = S.lado = S.vert = null; S.cx = { a: S.p, x: e.clientX, y: e.clientY }; S.vivo = true; }
      botoes(); campos(); agendar(); return;
    }
    q = sob(S.bruto, e.target); S.arr = { t: "vista", x: e.clientX, y: e.clientY, v: S.v, nada: true };
    if (q && q.t === "alca") S.arr = { t: "alca", id: q.a.id, tipo: q.a.tipo, x: e.clientX, y: e.clientY, f: S.F[S.sel] };
    else if (q && q.t === "faixa") S.arr = { t: "faixa", k: q.k, x: e.clientX, y: e.clientY };
    else if (q) { S.arr = { t: "forma", i: q.i, lado: q.lado, ja: S.sel === q.i, x: e.clientX, y: e.clientY, p: S.bruto, f: S.F[q.i], b: D.caixa(S.F[q.i]) }; S.sel = q.i; S.lado = S.vert = null; }
    botoes(); campos(); agendar();
  }
  function mover(e) {
    if (!S || !S.v) return; if (S.toques[e.pointerId]) S.toques[e.pointerId] = [e.clientX, e.clientY]; var a = S.arr, D = DL(), p, r;
    if (a && a.t === "pinca") { pinca(); return; }
    if (a && !a.on && Math.abs(e.clientX - a.x) + Math.abs(e.clientY - a.y) < ANDA) return;
    if (a && a.t === "vista") { a.on = true; S.v = { k: a.v.k, x: a.v.x + e.clientX - a.x, y: a.v.y + e.clientY - a.y }; S.livre = true; agendar(); return; }
    if (a) {
      if (!a.on) { a.on = true; guardar(); S.vivo = true; }
      if (a.t === "faixa") { mirar(e); p = lim(S.p[1], 0, S.fr.caixa[3]); if (a.k === "ate") S.ate = p > S.fr.caixa[3] - 0.005 ? null : Math.max(p, (S.de || 0) + 0.01); else S.de = p < 0.005 ? null : Math.min(p, (S.ate != null ? S.ate : S.fr.caixa[3]) - 0.01); S.guias = S.guias.filter(function (g) { return g.e === "y"; }); }
      else if (a.t === "alca") { mirar(e, S.sel); r = D.moverAlca(a.f, a.id, S.p); if (D.existe(r)) S.F[S.sel] = r; S.vert = a.tipo === "vertice" && r.t === "p" ? +a.id.slice(1) : null; if (a.tipo === "lado") S.guias = S.guias.filter(function (g) { return g.e === (/l[02]/.test(a.id) ? "y" : "u"); }); }
      else {
        p = metros(e); r = [p[0] - a.p[0], p[1] - a.p[1]]; if (e.shiftKey) { if (Math.abs(r[0]) > Math.abs(r[1])) r[1] = 0; else r[0] = 0; }
        var b = [a.b[0] + r[0], a.b[1] + r[1], a.b[2] + r[0], a.b[3] + r[1]], c = e.ctrlKey ? { dx: 0, dy: 0, guias: [] } : encaixarCaixa(b, alvosDe(S.fr, S.F, a.i, S.de, S.ate), PEGA / S.v.k, passoDe(S.v.k));
        S.F[a.i] = D.deslocar(a.f, r[0] + (e.shiftKey && !r[0] ? 0 : c.dx), r[1] + (e.shiftKey && !r[1] ? 0 : c.dy)); S.p = p; S.guias = c.guias; S.rot = c.guias.map(function (g) { return g.rot; }).join(" · ");
      }
      campos(true); agendar(); return;
    }
    if (S.partes) { p = metros(e); S.sobre = D.dentroDe(D.contorno(S.partes[0]), p[0], p[1]) ? 0 : (D.dentroDe(D.contorno(S.partes[1]), p[0], p[1]) ? 1 : null); agendar(); return; }
    if (S.fer !== "sel") { mirar(e); if (S.fer === "alt") { S.rot = S.guias.filter(function (g) { return g.e === "y"; }).map(function (g) { return g.rot; }).join(""); S.guias = []; } if (S.cx) S.vivo = true; agendar(); return; }
    p = metros(e); S.p = p; semMira(); r = sob(p, e.target); var cur = !r ? "" : r.t === "faixa" ? "ns-resize" : r.t === "forma" ? "move" : r.a.tipo === "lado" ? (/l[02]/.test(r.a.id) ? "ns-resize" : "ew-resize") : "crosshair"; if (e.target.closest && e.target.closest("[data-campo]")) cur = "text"; if (S.no.palco.style.cursor !== cur) S.no.palco.style.cursor = cur;
  }
  function soltar(e) {
    if (!S) return; delete S.toques[e.pointerId]; var a = S.arr, c = S.cx; S.arr = a && a.t === "pinca" && Object.keys(S.toques).length ? a : null; try { S.no.palco.releasePointerCapture(e.pointerId); } catch (x) { /* já solto */ }
    /* apertou, arrastou e soltou: o retângulo sai num gesto só; clicar duas vezes também vale */
    if (c && !c.solto) { c.solto = true; if (e.type === "pointerup" && Math.abs(e.clientX - c.x) + Math.abs(e.clientY - c.y) > 8) fecharCaixa(S.p); return; }
    if (!a) return; semMira();
    if (a.on && a.t !== "vista" && a.t !== "pinca") { mudou(); return; }
    if (a.t === "alca" && a.tipo === "vertice" && a.f.t === "p") { S.vert = +a.id.slice(1); S.lado = null; }
    else if (a.t === "alca" && (a.tipo === "lado" || a.tipo === "arco")) { S.lado = +a.id.slice(1); S.vert = null; }   /* clicar na alça sem puxar escolhe o lado dela: é ali, no meio, que a pessoa clica */
    else if (a.t === "forma" && a.ja) { S.lado = a.lado; S.vert = null; } else if (a.nada && !a.on) { S.sel = S.lado = S.vert = null; }
    botoes(); campos(); agendar();
  }
  function pinca(ini) {
    var k = Object.keys(S.toques), a, b, r, m, d; if (k.length < 2) return; a = S.toques[k[0]]; b = S.toques[k[1]]; r = S.no.palco.getBoundingClientRect(); m = [(a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top]; d = Math.max(10, dist(a, b));
    if (ini || !S.pin) { S.pin = { m: m, d: d }; return; } S.v = { k: S.v.k, x: S.v.x + m[0] - S.pin.m[0], y: S.v.y + m[1] - S.pin.m[1] }; zoom(d / S.pin.d, m[0], m[1]); S.pin = { m: m, d: d };
  }
  function roda(e) { if (!S || !S.v || (e.target.closest && e.target.closest(".dl-prontas"))) return; e.preventDefault(); e.stopPropagation(); var l = local(e); zoom(Math.exp(-lim(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * 0.0016), l[0], l[1]); }
  function duplo(e) { if (!S || (e.target.closest && e.target.closest(".dl-modo,.dl-prontas"))) return; if (S.tr && !S.partes) terminar(); }

  /* ------------------------------------------------------------- desenhar */
  function escolherFer(f) {
    if (LADO[f] && S.tr && !S.partes) { S.tr.fim = null; S.fer = f; } else { S.tr = S.cx = S.partes = null; S.fer = f; if (f !== "sel") S.sel = S.lado = S.vert = null; }
    S.dig = S.erro = ""; semMira(); S.no.palco.style.cursor = ""; mudou();
  }
  function adicionar(f, fica) {
    var m = DL().problema(f), e; if (m) { aviso(m); return false; } if (S.F.length >= DL().MAX_FORMAS) { aviso("Chegou ao limite de " + DL().MAX_FORMAS + " formas " + oque().nesta + "."); return false; }
    if (!fica) guardar(); e = somar({ F: S.F, de: S.de, ate: S.ate }, f, S.fr.caixa); S.F = e.F; S.de = e.de; S.ate = e.ate; if (!S.topo && !S.quis && S.F[0].s > 0) porTopo(true);   /* o que se desenha aparece: a forma nova não nasce escondida atrás da outra textura */
    S.tr = S.cx = S.partes = null; S.dig = S.erro = ""; S.fer = "sel"; S.sel = S.F.length - 1; S.lado = S.vert = null; semMira(); mudou(); return true;
  }
  function outras() { return S.fr.trechos.abaixo.concat(S.fr.trechos.acima).filter(function (t) { return !t.base; }); }   /* o piso de baixo fica sempre embaixo: não entra na ordem */
  function porTopo(v) { S.topo = v; totalizar(); mundo(); }
  function fecharCaixa(p) { var f = daCaixa(S.fer, S.cx.a, p, S.sinal, S.quad); if (!DL().existe(f)) return; adicionar(f); }
  function porAltura(y) {
    var H = S.fr.caixa[3]; y = lim(r4(y), 0, H); guardar();
    if (S.sinal > 0) { S.ate = y > H - 0.005 || y < 0.01 ? null : y; if (S.de != null && S.ate != null && S.de >= S.ate) S.de = null; } else { S.de = y < 0.005 || y > H - 0.01 ? null : y; if (S.ate != null && S.de != null && S.ate <= S.de) S.ate = null; }
    S.fer = "sel"; S.sel = null; S.dig = ""; mudou();
  }
  function clicarTraco(p) {
    var D = DL(), l = LADO[S.fer], t = S.tr, u; S.erro = ""; S.sel = S.lado = S.vert = null; if (!t) { S.tr = { v: [{ p: p, l: l }], fim: null }; return; } u = t.v[t.v.length - 1];
    if (l === "A") {
      if (!t.fim) { if (dist(p, u.p) > 0.01) t.fim = p; return; }
      if (!D.arco3(u.p, p, t.fim)) { aviso("Puxe o meio do arco para um dos lados: em cima da linha ele não tem curva."); return; }
      u.l = "A"; u.m = p; p = t.fim; t.fim = null;
    } else { if (dist(p, u.p) < 0.01) return; u.l = l; delete u.m; }
    if (dist(p, t.v[0].p) < 0.012 && (t.v.length > 2 || (t.v.length === 2 && t.v.some(function (v) { return v.l !== "L"; })))) { adicionar({ s: S.sinal, t: "p", v: t.v }); return; }
    t.v.push({ p: p, l: "L" }); if (t.v.length > 1) tentarPartir(0.004);
  }
  function tentarPartir(tol) { var L = partir(S.fr, S.tr.v, tol); if (!L) return false; S.partes = L; S.sobre = null; S.dig = ""; semMira(); botoes(); campos(); agendar(); return true; }
  function escolherLado(p) {
    var D = DL(), i = D.dentroDe(D.contorno(S.partes[0]), p[0], p[1]) ? 0 : (D.dentroDe(D.contorno(S.partes[1]), p[0], p[1]) ? 1 : -1), f; if (i < 0) return;
    f = S.partes[S.sinal > 0 ? 1 - i : i]; f.s = -1; var sel = S.sinal; if (adicionar(f)) { S.sel = null; S.sinal = sel; mudou(); }   /* o traço é uma faca: grava-se sempre o lado que SAI */
  }
  /* Enter, duplo clique ou botão direito */
  function terminar() {
    var t = S.tr; if (!t) return; if (t.fim) { aviso("Falta dar a curva do arco: mova o mouse e clique."); return; } if (t.v.length < 2) { S.tr = null; mudou(); return; }
    if (tentarPartir(2 * PEGA / S.v.k)) return;
    if (t.v.length < 3 && t.v[0].l === "L") { aviso("Uma linha sozinha precisa ir de uma borda à outra " + oque().da + ". Continue o traço até a borda, ou feche no primeiro ponto."); return; }
    t.v[t.v.length - 1].l = t.v.every(function (v, i) { return i === t.v.length - 1 || v.l === "S"; }) ? "S" : "L"; adicionar({ s: S.sinal, t: "p", v: t.v });
  }
  function voltarPonto() {
    if (S.partes) { S.partes = null; S.tr.v.pop(); } else if (S.cx) S.cx = null; else if (S.tr) { if (S.tr.fim) S.tr.fim = null; else { S.tr.v.pop(); if (S.tr.v.length) { delete S.tr.v[S.tr.v.length - 1].m; S.tr.v[S.tr.v.length - 1].l = "L"; } else S.tr = null; } }
    S.dig = ""; mudou();
  }
  function aplicarDig() {
    var v = lerMedida(S.dig), p = S.p || [0, 0], c = S.cx, t = S.tr, u, d, n; S.dig = ""; if (!v) { aviso("Não entendi a medida. Escreva em metros: 1,10 ou 1,50 x 1,10."); return; }
    if (S.fer === "alt") { porAltura(v[0]); return; }
    if (c && S.fer === "circ") { fecharCaixa([c.a[0] + v[0], c.a[1]]); return; }
    if (c) {
      if (v.length < 2 && !c.larg) { c.larg = v[0]; agendar(); return; } u = c.larg || v[0]; d = c.larg ? v[0] : v[1]; S.quad = false;
      fecharCaixa([c.a[0] + (p[0] < c.a[0] ? -u : u), c.a[1] + (p[1] < c.a[1] ? -d : d)]); return;
    }
    if (t) {
      u = t.v[t.v.length - 1].p;
      if (t.fim) { d = dist(u, t.fim); n = [-(t.fim[1] - u[1]) / d, (t.fim[0] - u[0]) / d]; d = (p[0] - u[0]) * n[0] + (p[1] - u[1]) * n[1] < 0 ? -v[0] : v[0]; clicarTraco([(u[0] + t.fim[0]) / 2 + n[0] * d, (u[1] + t.fim[1]) / 2 + n[1] * d]); }
      else { d = dist(u, p); if (d < 1e-6) { aviso("Aponte a direção com o mouse e digite o comprimento."); return; } clicarTraco([r4(u[0] + (p[0] - u[0]) / d * v[0]), r4(u[1] + (p[1] - u[1]) / d * v[0])]); }
      botoes(); campos(); agendar(); return;
    }
    aviso(LADO[S.fer] ? "Clique antes no primeiro ponto; depois digite o comprimento." : "Clique antes no primeiro ponto; depois digite a medida.");
  }
  /* o lado escolhido vira reta, arco ou curva. A curva entre dois pontos é uma reta: ela já nasce com um ponto no meio, para fora, pronto para puxar */
  function virarLado(f, i, l) {
    var D = DL(), n = f.t === "p" ? f.v.length : 4, ja = f.t === "p" ? f.v[i].l : "L", a, m; if (ja === l) return null; if (l !== "S") return { f: D.trocarLado(f, i, l) };
    a = ja === "A" ? f : D.trocarLado(f, i, "A"); m = a.v[i].m; a = D.trocarLado(f, i, "S"); if (a.v[(i + n - 1) % n].l === "S" || a.v[(i + 1) % n].l === "S") return { f: a }; return { f: D.inserirVertice(a, i, m), vert: i + 1 };
  }
  function trocarSinal(s) { S.sinal = s; if (S.sel != null && S.F[S.sel].s !== s) { guardar(); S.F[S.sel] = JSON.parse(JSON.stringify(S.F[S.sel])); S.F[S.sel].s = s; } mudou(); }
  function excluir() {
    if (S.sel == null) return; var f = S.F[S.sel], n; if (S.vert != null) { n = DL().removerVertice(f, S.vert); if (!n) { aviso("Com três pontos não dá para tirar mais um: exclua a forma inteira."); return; } guardar(); S.F[S.sel] = n; S.vert = null; mudou(); return; }
    guardar(); S.F.splice(S.sel, 1); S.sel = S.lado = S.vert = null; mudou();
  }
  function duplicar(espelho) {
    if (S.sel == null) return; var D = DL(), f = S.F[S.sel], c = S.fr.caixa, b = D.caixa(f), n; if (espelho) n = D.levar([f], { ax: c[0] + c[2], bx: -1, ay: 0, by: 1 })[0]; else n = D.deslocar(f, b[2] + 0.2 + (b[2] - b[0]) <= c[2] ? b[2] - b[0] + 0.2 : 0.2, 0);
    if (S.F.length >= D.MAX_FORMAS) { aviso("Chegou ao limite de " + D.MAX_FORMAS + " formas " + oque().nesta + "."); return; } guardar(); S.F.push(n); S.sel = S.F.length - 1; S.lado = S.vert = null; mudou();
  }
  function colar() { if (!S.copia) return; if (S.F.length >= DL().MAX_FORMAS) { aviso("Chegou ao limite de " + DL().MAX_FORMAS + " formas " + oque().nesta + "."); return; } guardar(); S.copia = DL().deslocar(S.copia, 0.1, 0.1); S.F.push(S.copia); S.sel = S.F.length - 1; S.lado = S.vert = null; mudou(); }
  function limpar() { guardar(); S.F = []; S.de = S.ate = null; S.sel = S.lado = S.vert = null; mudou(); }
  function porPronta(id) {
    var p = prontas(S.fr).filter(function (x) { return x.id === id; })[0]; S.no.prontas.hidden = true; if (!p) return; guardar(); S.tr = S.cx = S.partes = null;
    if (p.id === "toda") { S.F = []; S.de = S.ate = null; S.sel = null; S.fer = "sel"; mudou(); return; } if (p.ate != null) { S.F = []; S.sel = null; S.de = S.sinal < 0 ? p.ate : null; S.ate = S.sinal < 0 ? null : p.ate; S.fer = "sel"; mudou(); return; }
    p.F.forEach(function (f) { f.s = S.sinal; adicionar(f, true); });
  }
  function abrirProntas() {
    var d = S.no.prontas, c = S.fr.caixa, W = c[2] - c[0], H = c[3] - c[1], k = Math.min(78 / W, 46 / H); if (!d.hidden) { d.hidden = true; return; }
    function mini(p) {
      var L = recorte(S.fr, p.F || [], null, p.ate != null ? p.ate : null), cheio = !L.length || L[0].s < 0; function P(q) { return "M" + q.map(function (z) { return px((z[0] - c[0]) * k) + " " + px((c[3] - z[1]) * k); }).join("L") + "Z"; }
      return '<svg width="' + px(W * k) + '" height="' + px(H * k) + '" viewBox="0 0 ' + px(W * k) + " " + px(H * k) + '"><path class="' + (cheio ? "dl-mi-on" : "dl-mi-off") + '" d="' + P(S.fr.poli) + '"/>' + L.map(function (l) { return '<path class="' + (l.s > 0 ? "dl-mi-on" : "dl-mi-off") + '" d="' + P(l.p) + '"/>'; }).join("") + S.fr.furos.map(function (f) { return '<path class="dl-mi-vao" d="' + P(f) + '"/>'; }).join("") + "</svg>";
    }
    d.innerHTML = prontas(S.fr).map(function (p) { return '<button type="button" data-pronta="' + p.id + '">' + mini(p) + "<span>" + esc(p.rot) + "</span></button>"; }).join(""); d.hidden = false;
  }
  function clicou(e) {
    var b = e.target && e.target.closest ? e.target.closest("button") : null, a, f, l, p; if (!b || !S) return; a = b.getAttribute("data-dl"); if (a !== "prontas") S.no.prontas.hidden = true;
    if (b.hasAttribute("data-fer")) { escolherFer(b.getAttribute("data-fer")); foco(); return; }
    if (b.hasAttribute("data-sinal")) { trocarSinal(+b.getAttribute("data-sinal")); foco(); return; }
    if (b.hasAttribute("data-pronta")) { porPronta(b.getAttribute("data-pronta")); foco(); return; }
    if (b.hasAttribute("data-topo")) { p = b.getAttribute("data-topo") === "1"; if (p !== S.topo) { guardar(); S.quis = true; porTopo(p); mudou(); } foco(); return; }
    if (b.hasAttribute("data-lado")) { f = virarLado(S.F[S.sel], S.lado, b.getAttribute("data-lado")); if (f) { guardar(); S.F[S.sel] = f.f; if (f.vert != null) { S.vert = f.vert; S.lado = null; } mudou(); } foco(); return; }
    if (a === "cancelar") { cancelar(); return; } if (a === "concluir") { concluir(); return; } if (a === "prontas") { abrirProntas(); return; }
    if (a === "desfazer") desfazer(); else if (a === "refazer") refazer(); else if (a === "enquadrar") enquadrar(); else if (a === "terminar") terminar(); else if (a === "voltar") voltarPonto(); else if (a === "desistir") { S.tr = S.cx = S.partes = null; S.dig = ""; mudou(); }
    else if (a === "duplicar") duplicar(false); else if (a === "espelhar") duplicar(true); else if (a === "excluir") { S.vert = null; excluir(); } else if (a === "tirar-ponto") excluir(); else if (a === "limpar") limpar();
    else if (a === "mais-ponto") { l = DL().lados(S.F[S.sel]).filter(function (x) { return x.i === S.lado; })[0]; if (l) { p = l.pts.length > 2 ? l.pts[Math.floor(l.pts.length / 2)] : [(l.pts[0][0] + l.pts[1][0]) / 2, (l.pts[0][1] + l.pts[1][1]) / 2]; guardar(); S.F[S.sel] = DL().inserirVertice(S.F[S.sel], S.lado, p); S.lado = null; mudou(); } }
    if (S) foco();
  }

  /* ---------------------------------------------------------------- teclado */
  /* um Esc, um passo para trás: a medida digitada, o traço, a ferramenta, a escolha. A aba não fecha no Esc: seria fácil perder o desenho */
  function escapar() {
    if (!S.no.prontas.hidden) S.no.prontas.hidden = true; else if (S.dig) S.dig = ""; else if (S.partes) { S.partes = null; } else if (S.cx || S.tr) { S.cx = S.tr = null; } else if (S.fer !== "sel") S.fer = "sel"; else if (S.vert != null || S.lado != null) S.vert = S.lado = null; else if (S.sel != null) S.sel = null; else aviso("Use Concluir para aplicar na parede, ou Cancelar para sair sem mudar.");
    semMira(); mudou();
  }
  function empurrar(dx, dy) { if (S.sel == null) return false; guardar(); S.F[S.sel] = DL().deslocar(S.F[S.sel], dx, dy); mudou(); return true; }
  /* ⚠ no window e na captura, e segurando também a letra que não é daqui: "P" e "A" seguidos armam a ferramenta Parede do modelador, atrás desta aba */
  function tecla(e) {
    if (!ativa() || e.isComposing || e.defaultPrevented) return; var t = e.target, k = e.key, c = e.ctrlKey || e.metaKey, L, p, usou = true;
    if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable || (t.closest && t.closest('[role="dialog"],[role="menu"],dialog,[aria-modal="true"],.modal-bg')))) return;
    if (t && t.tagName === "BUTTON" && S.no.raiz.contains(t) && (k === "Enter" || k === " " || k === "Tab")) return;
    if (c) {
      if (/^z$/i.test(k)) { if (e.shiftKey) refazer(); else desfazer(); } else if (/^y$/i.test(k)) refazer(); else if (/^d$/i.test(k)) duplicar(false); else if (/^c$/i.test(k)) S.copia = S.sel != null ? S.F[S.sel] : S.copia; else if (/^v$/i.test(k)) colar(); else if (!/^[xa]$/i.test(k)) return;   /* ⚠ sem isto o Ctrl+V colava uma peça no modelo, atrás da aba */
    } else if (e.altKey || /^F\d/.test(k) || k === "Tab" || k === "Shift") return;
    else if (k === "Escape") escapar();
    else if (k === "Enter") { if (S.dig) aplicarDig(); else if (S.tr && !S.partes) terminar(); else if (S.cx || S.partes) aviso(S.partes ? "Clique num dos dois lados." : "Clique no outro canto, ou digite a medida."); else { concluir(); } }
    else if (k === "Backspace" && S.dig) S.dig = S.dig.slice(0, -1);
    else if (k === "Backspace" && (S.tr || S.cx)) voltarPonto();
    else if (k === "Delete" || k === "Backspace") excluir();
    else if (k === " ") trocarSinal((S.sel != null ? S.F[S.sel].s : S.sinal) > 0 ? -1 : 1);
    else if (/^Arrow/.test(k)) { p = e.shiftKey ? 0.1 : 0.01; empurrar(k === "ArrowLeft" ? -p : k === "ArrowRight" ? p : 0, k === "ArrowDown" ? -p : k === "ArrowUp" ? p : 0); }
    else if (/^[0-9.,]$/.test(k) || (S.dig && /^[xX*cm ]$/.test(k))) { if (S.fer !== "sel") S.dig += k; }
    else if (k.length === 1) {
      L = k.toUpperCase(); p = ferramentas().filter(function (f) { return f[2] === L; })[0];
      if (p) escolherFer(p[0]); else if (L === "P") abrirProntas(); else if (L === "F") enquadrar(); else if (L === "+") trocarSinal(1); else if (L === "-") trocarSinal(-1);
    } else usou = false;
    if (usou) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); if (S) agendar(); }
  }
  if (global.addEventListener && global.document) {
    global.addEventListener("keydown", tecla, true);
    /* fechou a janela com a aba aberta: o desenho entra na parede antes de o modelo ser gravado (na captura: a gravação do modelo escuta o mesmo aviso) */
    ["beforeunload", "pagehide"].forEach(function (n) { global.addEventListener(n, function () { try { if (S && !S.fim && !S.tr && !S.cx) gravar(); } catch (e) { /* sem cena */ } }, true); });
  }

  /* Propriedades com a aba na frente */
  function props(id) {
    if (!S || id !== S.id) return null; var c = S.fr.caixa;
    return { daVista: true, semEditarTipo: true, titulo: S.nome, icone: "editar", secoes: [
      { nome: "Revestimento", params: [{ id: "dl-mat", rotulo: "Material", leitura: true, valor: S.d.material }, { id: "dl-face", rotulo: "Face", leitura: true, valor: S.no.tit.querySelector("span:not(.rvt-esf)").textContent }, { id: "dl-area", rotulo: "Área com revestimento", leitura: true, valor: m2(S.area) + " m²" }, { id: "dl-total", rotulo: "Área " + oque().da, leitura: true, valor: m2(S.total) + " m²" }] },
      { nome: "Desenho", params: [{ id: "dl-formas", rotulo: "Formas", leitura: true, valor: String(S.F.length) }, { id: "dl-med", rotulo: oque().nome, leitura: true, valor: mt(c[2] - c[0]) + " x " + mt(c[3] - c[1]) + " m" }, { id: "dl-ok", rotulo: "Aplicar " + oque().na, tipo: "botao", rotuloBotao: "Concluir", fn: function () { concluir(); } }] }
    ], onMudar: function () { return props(id); } };
  }

  var BimDelimitaUI = {
    abrir: abrir, montar: montar, desmontar: desmontar, concluir: concluir, cancelar: cancelar, encerrar: encerrar,
    /* salvar o projeto com a aba aberta: o desenho entra no modelo e a aba continua. soltar = a cena vai trocar, nada mais se grava */
    guardar: function () { return S && !S.tr && !S.cx ? gravar() : true; }, soltar: function () { if (S) S.fim = true; }, modeloMudou: modeloMudou, props: props, ativa: ativa, desfazer: desfazer, refazer: refazer, ID: ID,
    /* para o e2e e o suporte */
    estado: function () { return S ? { ref: S.ref, fer: S.fer, sinal: S.sinal, F: JSON.parse(JSON.stringify(S.F)), de: S.de, ate: S.ate, sel: S.sel, lado: S.lado, vert: S.vert, traco: S.tr ? S.tr.v.length : 0, pontos: S.tr ? S.tr.v.map(function (v) { return v.p.slice(); }) : [], partes: !!S.partes, dig: S.dig, area: S.area, total: S.total, fotos: ["cheia", "baixo", "cima"].filter(function (k) { return !!S.foto[k]; }), corte: !!S.corte, pendente: pendente(), topo: S.topo, hist: S.hist.length, erro: S.erro || "" } : null; },
    /* o ponto da parede (m) na janela do navegador, para o teste clicar onde a pessoa clicaria */
    naJanela: function (x, y) { if (!S || !S.v) return null; var r = S.no.palco.getBoundingClientRect(); return { x: r.left + X(x), y: r.top + Y(y) }; },
    _p: { lerMedida: lerMedida, passoDe: passoDe, alvosDe: alvosDe, encaixarCaixa: encaixarCaixa, recorte: recorte, somar: somar, naBorda: naBorda, partir: partir, virarLado: virarLado, prontas: prontas, daCaixa: daCaixa, FER: FER }
  };
  if (typeof module !== "undefined" && module.exports) module.exports = BimDelimitaUI;
  global.BimDelimitaUI = BimDelimitaUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
