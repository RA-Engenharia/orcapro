/* =====================================================================
 * infredeui.js — FERRAMENTA "REDE DE AGUA" (INF-8, NativBIM Infra; previa `?previa=modelador`). Janela flutuante: planta para desenhar a rede (nos, tubos, reservatorio), com captura no eixo
 * de rua se houver (InfEixoUI) e cota do terreno lida da superficie; Calcular (js/infrede.js, metodo do gradiente global, regime permanente ou periodo estendido de 24 h); mapa de cores
 * de pressao e de velocidade com legenda na planta e na cena 3D (tubo ENTERRADO na profundidade informada); tabelas de nos e trechos; dimensionamento assistido (so PROPOE: nada muda
 * sem o botao Aplicar); quantitativos e orcamento (js/infredeqto.js); memorial e pranchas; exportar/importar .inp do EPANET.
 * Os CRITERIOS (pressao, velocidade, diametro minimo) sao campos do projetista com a fonte: o programa nao assume valor de norma.
 * PERSISTENCIA: op `infRede` (uma por rede; a ultima de cada id vale; `infRedeApagar` apaga), lista de objetos, nunca lista dentro de lista; o js/infops.js a preserva.
 * Sem emoji, sem dado de cliente. A logica de vista e de captura vive em js/infredeviz.js (testada em Node); aqui so a tela.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* JANELA SEPARADA (js/infjanela.js): o nó raiz pode estar em OUTRO documento (2º monitor). Nada aqui busca por global.document: DOC() é o documento do próprio nó,
     e mousemove/mouseup/resize passam por OUVIR, que liga o mesmo ouvinte também à janela nova. ⚠ Voltar a usar global.document quebra o canvas na janela separada. */
  var RAIZ = null;
  function DOC() { return (RAIZ && RAIZ.ownerDocument) || global.document; }
  function OUVIR(ev, fn) { if (global.InfJanela) global.InfJanela.ouvir("inf-rede", ev, fn); else global.addEventListener(ev, fn); }
  function R() { return global.InfRede || null; }
  function Z() { return global.InfRedeViz || null; }
  function B() { return global.BIM || null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n2(v, c) { var x = Number(v); return v != null && isFinite(x) ? x.toFixed(c == null ? 2 : c).replace(".", ",") : "—"; }
  function pnum(s) { var v = Number(String(s == null ? "" : s).replace(",", ".")); return isFinite(v) && String(s).trim() !== "" ? v : NaN; }
  function el(id) { return DOC().getElementById(id); }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }
  function estado() { var b = B(), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  var U = {
    aberto: false, id: "rede1", nome: "Rede de água", m: null, sim: null, k: 0, modo: "pressao", ferr: "sel", de: null, sel: { no: null, trecho: null }, aba: "planta",
    crit: { pMin: "", pMax: "", velMin: "", velMax: "", diamMin: "", jMax: "", k3: "", fonte: "" }, prof: "1,2", largura: "0,6", escoramentoAPartir: "", tipoEscoramento: "", formula: "HW", duracao: "24", material: "plastico", dn: "100", demandaNo: "0,5", altRes: "20",
    dim: null, qto: null, msg: [], tocando: false, cena: null, ult: null, sujo: false, pend: null
  };
  var DN_PADRAO = [50, 75, 100, 150, 200, 250, 300];

  /* ---------------------------------------------------------- terreno e eixos */
  function terrenoFn() {
    var st = estado(), BT = global.BimTerreno, S = null;
    try { var t = st && st.terreno; if (t && arr(t.topos).length && BT && BT.superficieDe) S = BT.superficieDe(st, t.topos[0].id); } catch (e) { S = null; }
    if (S && S.ok && BT.cota) return function (x, z) { var y = BT.cota(S, x, z); return y == null || !isFinite(y) ? null : y; };
    return null;
  }
  function superficie() { var st = estado(), BT = global.BimTerreno; try { var t = st && st.terreno; if (t && arr(t.topos).length && BT && BT.superficieDe) { var S = BT.superficieDe(st, t.topos[0].id); return S && S.ok ? S : null; } } catch (e) {} return null; }
  function extensaoTerreno() { var S = superficie(), x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; if (!S) return null; arr(S.P).forEach(function (q) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < z0) z0 = q[1]; if (q[1] > z1) z1 = q[1]; }); return isFinite(x0) ? [x0, z0, x1, z1] : null; }
  function eixosRua() {
    var out = [], UI = global.InfEixoUI, X = global.InfEixo;
    try { if (UI && UI.lista && X && X.polilinha) UI.lista().forEach(function (d) { if (d.A && d.A.ok) out.push(X.polilinha(d.A, 5).map(function (q) { return { x: q.x, z: q.z }; })); }); } catch (e) {}
    return out;
  }
  function cotaTerreno(x, z) { var f = terrenoFn(); var y = f ? f(x, z) : null; return y == null ? 0 : Math.round(y * 100) / 100; }

  /* ---------------------------------------------------------- modelo */
  function modeloVazio() {
    return { nome: U.nome, nos: [], trechos: [], padroes: [], curvas: [], controles: [], opcoes: { formula: U.formula, viscosidade: 1.0219e-6, duracao: 0, passoHid: 1, passoPadrao: 1, passoRel: 1, padraoPadrao: "", multDemanda: 1 } };
  }
  function proxId(pref, lista) { var i = lista.length + 1; function ex(id) { return lista.some(function (x) { return x.id === id; }); } while (ex(pref + i)) i++; return pref + i; }
  function noPorId(id) { return arr(U.m.nos).filter(function (n) { return n.id === id; })[0] || null; }
  function trPorId(id) { return arr(U.m.trechos).filter(function (t) { return t.id === id; })[0] || null; }
  function rugPadrao(mat) { var T = global.InfRedeTabelas, r = T && T.rugosidadeSugerida ? T.rugosidadeSugerida(mat, U.formula) : null; return r && fin(r.valor) ? r.valor : 140; }
  function comp3d(a, b) { var dx = b.x - a.x, dz = b.z - a.z, dy = (b.cota || 0) - (a.cota || 0); return Math.round(Math.sqrt(dx * dx + dz * dz + dy * dy) * 100) / 100; }
  function novoNo(x, z, tipo) {
    var cota = cotaTerreno(x, z), n = { id: proxId(tipo === "juncao" ? "N" : "R", U.m.nos), tipo: tipo, x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, cota: cota };
    if (tipo === "juncao") n.demanda = pnum(U.demandaNo) >= 0 ? pnum(U.demandaNo) : 0;
    else n.carga = Math.round((cota + (pnum(U.altRes) || 0)) * 100) / 100;   /* valor inicial de desenho: o projetista ajusta na seleção */
    U.m.nos.push(n); return n;
  }
  function novoTrecho(a, b) {
    if (a.id === b.id || arr(U.m.trechos).some(function (t) { return (t.de === a.id && t.para === b.id) || (t.de === b.id && t.para === a.id); })) return null;
    var t = { id: proxId("T", U.m.trechos), tipo: "tubo", de: a.id, para: b.id, comp: comp3d(a, b), diam: pnum(U.dn) || 100, rug: rugPadrao(U.material), kLocal: 0, material: U.material };
    U.m.trechos.push(t); return t;
  }
  function recomp(noId) { arr(U.m.trechos).forEach(function (t) { if (t.tipo === "tubo" && (t.de === noId || t.para === noId)) { var a = noPorId(t.de), b = noPorId(t.para); if (a && b) t.comp = comp3d(a, b); } }); }
  function apagarSel() {
    if (U.sel.trecho) { U.m.trechos = U.m.trechos.filter(function (t) { return t.id !== U.sel.trecho; }); }
    else if (U.sel.no) { var id = U.sel.no; U.m.nos = U.m.nos.filter(function (n) { return n.id !== id; }); U.m.trechos = U.m.trechos.filter(function (t) { return t.de !== id && t.para !== id; }); }
    U.sel = { no: null, trecho: null }; invalidar();
  }
  function invalidar() { U.sim = null; U.dim = null; U.qto = null; U.sujo = true; if (U.cena) desligar3d(true); }
  function criterioNum() { var c = {}; ["pMin", "pMax", "velMin", "velMax", "diamMin", "jMax", "k3"].forEach(function (k) { var v = pnum(U.crit[k]); if (fin(v)) c[k] = v; }); c.fonte = U.crit.fonte; return c; }
  function opcoesModelo() { U.m.opcoes = U.m.opcoes || {}; U.m.opcoes.formula = U.formula; var d = pnum(U.duracao); U.m.opcoes.duracao = fin(d) && d >= 0 ? d : 0; if (U.m.opcoes.duracao > 0 && arr(U.m.padroes).length && !U.m.opcoes.padraoPadrao) U.m.opcoes.padraoPadrao = U.m.padroes[0].id; }

  /* ---------------------------------------------------------- exemplo (rede pequena, reservatorio elevado) — so para conhecer a ferramenta */
  function exemplo() {
    var m = modeloVazio(), ix, iz, ox = 0, oz = 0, id, c = 0;
    m.opcoes.duracao = 24; m.padroes = [{ id: "dia", mult: [0.5, 0.4, 0.4, 0.4, 0.5, 0.8, 1.2, 1.5, 1.4, 1.2, 1.1, 1.2, 1.3, 1.1, 1.0, 1.0, 1.1, 1.3, 1.5, 1.4, 1.2, 1.0, 0.8, 0.6] }]; m.opcoes.padraoPadrao = "dia";
    function cota(x, z) { return cotaTerreno(x, z); }
    var terr = terrenoFn();
    function cz(x, z, d) { return terr ? cota(x, z) : d; }
    var rx = -120, rz = 100, rc = cz(rx, rz, 560);
    m.nos.push({ id: "RES", tipo: "tanque", x: rx, z: rz, cota: rc + 18, nivelIni: 4, nivelMin: 1, nivelMax: 6, diam: 8 });
    for (iz = 0; iz < 3; iz++) for (ix = 0; ix < 4; ix++) { id = "N" + ix + iz; m.nos.push({ id: id, tipo: "juncao", x: ix * 100, z: iz * 100, cota: cz(ix * 100, iz * 100, 540 - ix * 2 + iz), demanda: 0.6 }); }
    function tub(a, b, d) { var A = m.nos.filter(function (n) { return n.id === a; })[0], Bn = m.nos.filter(function (n) { return n.id === b; })[0]; m.trechos.push({ id: "T" + (++c), tipo: "tubo", de: a, para: b, comp: comp3d(A, Bn), diam: d, rug: rugPadrao(U.material), kLocal: 0, material: U.material }); }
    tub("RES", "N01", 200);
    for (iz = 0; iz < 3; iz++) for (ix = 0; ix < 3; ix++) tub("N" + ix + iz, "N" + (ix + 1) + iz, ix === 0 ? 150 : 100);
    for (iz = 0; iz < 2; iz++) for (ix = 0; ix < 4; ix++) tub("N" + ix + iz, "N" + ix + (iz + 1), 75);
    return m;
  }

  /* ---------------------------------------------------------- calcular */
  function calcular() {
    if (!U.m || !arr(U.m.nos).length) { msg("Desenhe a rede (nós, tubos e ao menos um reservatório) antes de calcular."); return false; }
    opcoesModelo(); var r;
    try { r = R().simular(clone(U.m)); } catch (e) { msg("O cálculo falhou: " + e.message); return false; }
    if (!r || !r.ok) { msg(arr(r && r.avisos).length ? r.avisos : [(r && r.motivo) || "A rede não pôde ser calculada."]); return false; }
    U.sim = r; U.k = piorInstante(); U.dim = null; U.qto = null;
    var av = arr(r.avisos).slice(); if (r.naoConvergiu) av.unshift("ATENÇÃO: o cálculo não convergiu em algum instante: não use o resultado.");
    msg(av.length ? av : ["Rede calculada: " + r.passos.length + " instante(s)."]); atualizar(); return true;
  }
  function piorInstante() { var s = U.sim, k = 0, mn = Infinity; arr(s && s.passos).forEach(function (p, i) { arr(U.m.nos).forEach(function (n, j) { if (n.tipo === "juncao" && p.pressao[j] != null && p.pressao[j] < mn) { mn = p.pressao[j]; k = i; } }); }); return k; }
  function hora(k) { var p = U.sim && U.sim.passos[k]; if (!p) return "—"; var t = p.t, h = Math.floor(t / 3600), mi = Math.round((t - h * 3600) / 60); return (h < 10 ? "0" : "") + h + ":" + (mi < 10 ? "0" : "") + mi; }

  /* ---------------------------------------------------------- persistencia */
  function opsRede() { var b = B(), o = []; try { o = b && b.editarOps ? b.editarOps() : []; } catch (e) {} var E = {}, ap = {}; arr(o).forEach(function (x) { if (x.op === "infRede" && x.id != null) E[x.id] = x; else if (x.op === "infRedeApagar" && x.alvo != null) ap[x.alvo] = 1; }); return Object.keys(E).filter(function (k) { return !ap[k]; }).map(function (k) { return E[k]; }); }
  function salvar() {
    if (!U.m) return false; opcoesModelo(); var b = B();
    var op = { op: "infRede", id: U.id, nome: U.nome, modelo: clone(U.m), criterio: criterioNum(), prof: pnum(U.prof), largura: pnum(U.largura), material: U.material, dn: pnum(U.dn), formula: U.formula, duracao: pnum(U.duracao) };
    delete op.modelo.extras;
    try { if (b && b.instOp) { b.instOp(op); U.sujo = false; toast("Rede salva na obra."); return true; } } catch (e) { msg("Não foi possível salvar: " + e.message); return false; }
    msg("O projeto não está aberto: a rede não foi salva na obra."); return false;
  }
  function carregarDaObra() {
    var L = opsRede(), o = L.filter(function (x) { return x.id === U.id; })[0] || L[L.length - 1]; if (!o || !o.modelo) return false;
    U.id = o.id; U.nome = o.nome || U.nome; U.m = clone(o.modelo); var c = o.criterio || {};
    ["pMin", "pMax", "velMin", "velMax", "diamMin", "jMax", "k3"].forEach(function (k) { U.crit[k] = c[k] == null ? "" : String(c[k]).replace(".", ","); }); U.crit.fonte = c.fonte || "";
    if (fin(o.prof)) U.prof = String(o.prof).replace(".", ","); if (fin(o.largura)) U.largura = String(o.largura).replace(".", ","); if (o.material) U.material = o.material; if (fin(o.dn)) U.dn = String(o.dn); if (o.formula) U.formula = o.formula; if (fin(o.duracao)) U.duracao = String(o.duracao);
    return true;
  }
  function baixar(nome, dados, tipo) {
    try { var blob = new global.Blob([dados], { type: tipo || "text/plain;charset=utf-8" }), a = DOC().createElement("a"); a.href = global.URL.createObjectURL(blob); a.download = nome; DOC().body.appendChild(a); a.click(); global.setTimeout(function () { try { DOC().body.removeChild(a); global.URL.revokeObjectURL(a.href); } catch (e) {} }, 500); return true; } catch (e) { return false; }
  }

  /* ---------------------------------------------------------- janela */
  function css() {
    if (el("inf-rede-css")) return;
    var st = DOC().createElement("style"); st.id = "inf-rede-css";
    st.textContent =
      "#inf-rede{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1360px,calc(100vw - 20px));height:min(820px,calc(100vh - 56px));background:#fff;color:#1b2a1b;border:1px solid #8fb0c4;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
      "#inf-rede .ir-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#0f4c75,#1b6ca8);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-rede .ir-topo span{flex:1}#inf-rede .ir-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      "#inf-rede .ir-corpo{flex:1;display:flex;min-height:0}#inf-rede .ir-esq{width:330px;border-right:1px solid #cfdde6;overflow:auto;padding:8px 12px 14px;background:#f5f9fc}#inf-rede .ir-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
      "#inf-rede h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#3a6a8a}" +
      "#inf-rede select,#inf-rede input[type=text]{font:inherit;padding:2px 4px;border:1px solid #aac2d0;border-radius:4px;background:#fff;color:#1b2a1b;box-sizing:border-box}" +
      "#inf-rede .ir-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-rede .ir-l label{width:118px;color:#3b556a;flex:none}#inf-rede .ir-l input[type=text]{width:74px}#inf-rede .ir-l input.ir-w{flex:1;width:auto}" +
      "#inf-rede .ir-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #7fa6bd;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#12324a}#inf-rede .ir-bt:hover{background:#e6f1f8}#inf-rede .ir-bt.on{background:#1b6ca8;color:#fff;border-color:#1b6ca8}#inf-rede .ir-bt.pri{background:#0f6b3a;color:#fff;border-color:#0f6b3a}" +
      "#inf-rede .ir-abas{display:flex;gap:4px;padding:7px 10px;border-bottom:1px solid #cfdde6;flex-wrap:wrap;background:#fbfdfe}" +
      "#inf-rede .ir-vista{flex:1;min-height:0;position:relative;background:#f4f7f9;overflow:hidden}#inf-rede canvas{position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair}#inf-rede .ir-tab{position:absolute;left:0;top:0;right:0;bottom:0;overflow:auto;padding:8px 12px;background:#fff}" +
      "#inf-rede .ir-leg{position:absolute;right:10px;top:10px;background:rgba(255,255,255,.94);border:1px solid #b6cad6;border-radius:8px;padding:6px 10px;min-width:190px;font-size:11px}#inf-rede .ir-rampa{height:10px;border:1px solid rgba(0,0,0,.25);border-radius:3px}#inf-rede .ir-rn{display:flex;justify-content:space-between;font-size:10px;margin-top:2px}" +
      "#inf-rede table.ir-t{border-collapse:collapse;font-size:12px}#inf-rede table.ir-t td,#inf-rede table.ir-t th{border-bottom:1px solid #dbe6ed;padding:2px 8px;text-align:right}#inf-rede table.ir-t th{background:#eef4f8;position:sticky;top:0}#inf-rede table.ir-t td:first-child,#inf-rede table.ir-t th:first-child{text-align:left}#inf-rede tr.fora td{color:#a00000;font-weight:600}" +
      "#inf-rede .ir-tempo{display:flex;align-items:center;gap:8px;padding:7px 12px;border-top:1px solid #cfdde6;background:#fbfdfe}#inf-rede .ir-tempo input[type=range]{flex:1}#inf-rede .ir-msg{padding:6px 12px;border-top:1px solid #cfdde6;min-height:34px;max-height:92px;overflow:auto;font-size:12px;color:#12324a;white-space:pre-wrap}" +
      "#inf-rede .ir-pend{color:#8a4b00;font-size:12px;margin:2px 0}#inf-rede .ir-ok{color:#1d6b32}" +
      "#inf-rede-cena{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99985;display:none;align-items:center;gap:8px;padding:8px 12px;background:rgba(255,255,255,.96);color:#12324a;border:1px solid #8fb0c4;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:13px/1.3 'Segoe UI',Arial,sans-serif}" +
      "#inf-rede-cena button,#inf-rede-cena select{font:inherit;padding:4px 9px;border:1px solid #7fa6bd;border-radius:6px;background:#fff;cursor:pointer}#inf-rede-cena input[type=range]{width:240px}#inf-rede-cena .ir-leg{position:static;display:block}";
    DOC().head.appendChild(st);
  }
  function montar() {
    var d = DOC(); css();
    var e = el("inf-rede"); if (e) return e;
    e = d.createElement("div"); e.id = "inf-rede"; RAIZ = e;
    e.innerHTML = "<div class='ir-topo'><span>Rede de água — abastecimento público</span><button class='ir-x' data-ir='fechar' title='Fechar'>&times;</button></div>" +
      "<div class='ir-corpo'><div class='ir-esq' id='ir-esq'></div><div class='ir-dir'><div class='ir-abas' id='ir-abas'></div>" +
      "<div class='ir-vista' id='ir-vista'><canvas id='ir-cv'></canvas><div class='ir-tab' id='ir-tab' style='display:none'></div><div class='ir-leg' id='ir-leg'></div></div>" +
      "<div class='ir-tempo' id='ir-tempo'></div><div class='ir-msg' id='ir-msg'></div></div></div>";
    d.body.appendChild(e);
    e.addEventListener("click", function (ev) {
      var t = ev.target; if (t && (t.tagName === "SELECT" || t.tagName === "INPUT" || t.tagName === "OPTION" || t.tagName === "CANVAS")) return;
      while (t && t !== e && !(t.getAttribute && t.getAttribute("data-ir"))) t = t.parentNode;
      if (t && t !== e && t.getAttribute) acao(t.getAttribute("data-ir"), t);
    });
    e.addEventListener("change", function (ev) { var t = ev.target; if (t && t.getAttribute && t.getAttribute("data-irc")) mudou(t.getAttribute("data-irc"), t); });
    e.addEventListener("input", function (ev) { var t = ev.target; if (t && t.getAttribute && t.getAttribute("data-irt") === "t") { U.k = Number(t.value); U.tocando = false; desenhar(); rotuloTempo(); } });
    var cv = el("ir-cv");
    cv.addEventListener("mousedown", function (ev) { mouse(ev, "down"); }); cv.addEventListener("mousemove", function (ev) { mouse(ev, "move"); }); OUVIR("mouseup", function (ev) { mouse(ev, "up"); });
    OUVIR("resize", function () { if (U.aberto) desenhar(); });
    return e;
  }
  function campo(rot, chave, val, dica, larg) { return "<div class='ir-l'><label title='" + esc(dica || "") + "'>" + esc(rot) + "</label><input type='text' data-irc='" + chave + "' value='" + esc(val) + "'" + (larg ? " class='ir-w'" : "") + "></div>"; }
  function sel(rot, chave, val, opts) { return "<div class='ir-l'><label>" + esc(rot) + "</label><select data-irc='" + chave + "'>" + opts.map(function (o) { return "<option value='" + esc(o[0]) + "'" + (String(val) === String(o[0]) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></div>"; }
  function painel() {
    var e = el("ir-esq"); if (!e) return; var h = [], T = global.InfRedeTabelas, mats = T && T.MATERIAIS ? T.MATERIAIS : [];
    h.push("<h4>Desenhar</h4>");
    [["sel", "Selecionar"], ["no", "Nó"], ["res", "Reservatório"], ["tubo", "Tubo"]].forEach(function (b) { h.push("<button class='ir-bt" + (U.ferr === b[0] ? " on" : "") + "' data-ir='ferr' data-f='" + b[0] + "'>" + b[1] + "</button>"); });
    h.push("<button class='ir-bt' data-ir='apagar'>Apagar seleção</button><button class='ir-bt' data-ir='cotas' title='Relê a cota do terreno de todas as junções'>Cotas do terreno</button>");
    h.push("<div class='ir-pend' id='ir-dica'>" + dicaFerr() + "</div>");
    h.push(campo("Demanda do nó (L/s)", "demandaNo", U.demandaNo, "Demanda base das novas junções")); h.push(campo("Reservatório: altura (m)", "altRes", U.altRes, "Carga inicial do reservatório novo = cota do terreno + altura (valor de desenho: ajuste na seleção)"));
    h.push(sel("Material", "material", U.material, mats.map(function (m) { return [m.id, m.nome]; }))); h.push(campo("DN do tubo (mm)", "dn", U.dn, "Diâmetro dos tubos novos"));
    h.push("<h4>Seleção</h4>"); h.push(selecao());
    h.push("<h4>Cálculo</h4>"); h.push(sel("Perda de carga", "formula", U.formula, [["HW", "Hazen-Williams"], ["DW", "Darcy-Weisbach"]])); h.push(campo("Período (h; 0 = permanente)", "duracao", U.duracao, "Período estendido: com padrão de consumo, a rede é calculada hora a hora"));
    h.push("<h4>Critérios (informe a fonte)</h4>");
    h.push(campo("Pressão mínima (mca)", "c_pMin", U.crit.pMin)); h.push(campo("Pressão estática máx. (mca)", "c_pMax", U.crit.pMax)); h.push(campo("Velocidade mín. (m/s)", "c_velMin", U.crit.velMin)); h.push(campo("Perda de carga unit. máx. (m/km)", "c_jMax", U.crit.jMax)); h.push(campo("Velocidade máx. (m/s), opcional", "c_velMax", U.crit.velMax)); h.push(campo("Diâmetro mínimo (mm)", "c_diamMin", U.crit.diamMin)); h.push(campo("K3 (pressão noturna), opcional", "c_k3", U.crit.k3));
    h.push("<div class='ir-l'><button class='ir-bt' data-ir='preset-12218' title='Preenche os campos com os valores da NBR 12218:2017 (5.3.1, 5.6.2, 5.6.4, 5.2.7). Todos continuam editáveis. Valor conferido no texto da norma (exemplar de consulta, não licenciado à RA); conferir a edição vigente antes de assinar.'>Preencher com a NBR 12218:2017</button></div>");
    h.push("<div class='ir-l'><label>Fonte</label><input type='text' class='ir-w' data-irc='c_fonte' value='" + esc(U.crit.fonte) + "' placeholder='norma, concessionária ou projeto'></div>");
    var pend = global.InfRedeTabelas && global.InfRedeTabelas.pendenciasCriterio ? global.InfRedeTabelas.pendenciasCriterio(criterioNum()) : []; pend.forEach(function (p) { h.push("<div class='ir-pend'>• " + esc(p) + "</div>"); });
    h.push("<h4>Vala e pavimento</h4>"); h.push(campo("Profundidade (m)", "prof", U.prof, "Profundidade da geratriz inferior em relação ao terreno")); h.push(campo("Largura da vala (m)", "largura", U.largura, "Usada quando não há tipo de escoramento, ou quando o DN está fora da Tabela B.2")); h.push(campo("Escorar a partir de (m)", "escoramentoAPartir", U.escoramentoAPartir, "Decisão do projetista. Vazio = 1,25 m (NBR 17015:2023 4.2.6.1; valor conferido no texto da norma, exemplar de consulta não licenciado à RA — conferir a edição vigente antes de assinar)")); h.push(sel("Tipo de escoramento (largura pela Tabela B.2)", "tipoEscoramento", U.tipoEscoramento, [["", "(largura informada)"], ["pontaletes", "Pontaletes"], ["continuo", "Contínuo e descontínuo"], ["especial", "Especial"], ["metalico", "Metálico-madeira"]]));
    h.push("<h4>Resultados e saídas</h4>");
    h.push("<button class='ir-bt pri' data-ir='calcular'>Calcular</button><button class='ir-bt' data-ir='dimensionar'>Dimensionar</button><button class='ir-bt' data-ir='quant'>Quantitativos</button>");
    h.push("<button class='ir-bt' data-ir='memorial'>Memorial</button><button class='ir-bt' data-ir='pranchas'>Pranchas (PDF)</button><button class='ir-bt' data-ir='cena3d'>Ver na cena 3D</button>");
    h.push("<button class='ir-bt' data-ir='inp'>Exportar .inp</button><label class='ir-bt' style='display:inline-block'>Importar .inp<input type='file' id='ir-arq' accept='.inp,.txt' style='display:none'></label>");
    h.push("<h4>Rede</h4><button class='ir-bt' data-ir='exemplo'>Carregar exemplo</button><button class='ir-bt' data-ir='limpar'>Nova rede</button><button class='ir-bt' data-ir='salvar'>Salvar na obra</button>");
    e.innerHTML = h.join("");
    var f = el("ir-arq"); if (f) f.addEventListener("change", function () { lerArquivo(f); });
  }
  function dicaFerr() {
    return { sel: "Clique num nó ou tubo para editar; arraste um nó para movê-lo.", no: "Clique na planta para criar uma junção (cota lida do terreno; fica sobre o eixo de rua se estiver perto).", res: "Clique na planta para pôr o reservatório.", tubo: U.de ? "Clique no nó de destino." : "Clique no nó de origem (ou num ponto livre: o nó é criado)." }[U.ferr] || "";
  }
  function selecao() {
    var h = [], n = U.sel.no ? noPorId(U.sel.no) : null, t = U.sel.trecho ? trPorId(U.sel.trecho) : null;
    if (n) {
      h.push("<div><b>" + esc(n.id) + "</b> — " + (n.tipo === "juncao" ? "junção" : (n.tipo === "tanque" ? "tanque" : "reservatório")) + "</div>"); h.push(campo("Cota do terreno (m)", "s_cota", n2(n.cota, 2)));
      if (n.tipo === "juncao") h.push(campo("Demanda (L/s)", "s_demanda", n2(n.demanda, 3)));
      else if (n.tipo === "reservatorio") h.push(campo("Carga (m)", "s_carga", n2(n.carga, 2), "Cota da superfície livre da água"));
      else { h.push(campo("Nível inicial (m)", "s_nivelIni", n2(n.nivelIni, 2))); h.push(campo("Nível mín. (m)", "s_nivelMin", n2(n.nivelMin, 2))); h.push(campo("Nível máx. (m)", "s_nivelMax", n2(n.nivelMax, 2))); h.push(campo("Diâmetro (m)", "s_diamT", n2(n.diam, 2))); }
    } else if (t) {
      h.push("<div><b>" + esc(t.id) + "</b> — " + esc(t.de) + " &rarr; " + esc(t.para) + " (" + esc(t.tipo) + ")</div>");
      if (t.tipo === "tubo") { h.push(campo("DN (mm)", "s_diam", n2(t.diam, 0))); h.push(campo("Comprimento 3D (m)", "s_comp", n2(t.comp, 2))); h.push(campo("Rugosidade", "s_rug", n2(t.rug, 3), U.formula === "HW" ? "Coeficiente C" : "Rugosidade em mm")); h.push(campo("Perda localizada K", "s_kLocal", n2(t.kLocal, 2))); h.push(sel("Material", "s_material", t.material || "", [["", "(não informado)"]].concat((global.InfRedeTabelas ? global.InfRedeTabelas.MATERIAIS : []).map(function (m) { return [m.id, m.nome]; })))); }
    } else h.push("<div class='ir-pend'>Nada selecionado.</div>");
    return h.join("");
  }
  function barraAbas() {
    var e = el("ir-abas"); if (!e) return;
    var A = [["planta", "Planta"], ["tab-nos", "Nós"], ["tab-trechos", "Trechos"], ["dim", "Dimensionamento"], ["qto", "Quantitativos"]];
    e.innerHTML = A.map(function (a) { return "<button class='ir-bt" + (U.aba === a[0] ? " on" : "") + "' data-ir='aba' data-a='" + a[0] + "'>" + a[1] + "</button>"; }).join("") +
      "<span style='flex:1'></span><button class='ir-bt" + (U.modo === "pressao" ? " on" : "") + "' data-ir='modo' data-m='pressao'>Mapa: pressão</button><button class='ir-bt" + (U.modo === "velocidade" ? " on" : "") + "' data-ir='modo' data-m='velocidade'>Mapa: velocidade</button>";
  }
  function msg(m) { U.msg = m ? (Array.isArray(m) ? m : [m]) : []; var e = el("ir-msg"); if (e) e.textContent = U.msg.join("\n"); }
  function mudou(k, t) {
    var v = t.value;
    if (k.indexOf("c_") === 0) { U.crit[k.slice(2)] = v; U.sujo = true; painelDepois(); desenhar(); return; }
    if (k.indexOf("s_") === 0) { aplicarSel(k.slice(2), v); return; }
    if (k === "material" || k === "formula" || k === "dn" || k === "demandaNo" || k === "altRes" || k === "duracao" || k === "prof" || k === "largura" || k === "escoramentoAPartir" || k === "tipoEscoramento") { U[k] = v; if (k === "formula" || k === "duracao" || k === "prof" || k === "largura") { invalidar(); atualizar(); } else U.sujo = true; }
  }
  function painelDepois() { var f = DOC().activeElement, id = f && f.getAttribute ? f.getAttribute("data-irc") : null; painel(); if (id) { var n = DOC().querySelector("#ir-esq [data-irc='" + id + "']"); if (n && n.focus) n.focus(); } }
  function aplicarSel(c, v) {
    var n = U.sel.no ? noPorId(U.sel.no) : null, t = U.sel.trecho ? trPorId(U.sel.trecho) : null, x = pnum(v);
    if (n) { if (!fin(x)) { painel(); return; } if (c === "cota") { n.cota = x; recomp(n.id); } else if (c === "demanda") n.demanda = x; else if (c === "carga") n.carga = x; else if (c === "nivelIni") n.nivelIni = x; else if (c === "nivelMin") n.nivelMin = x; else if (c === "nivelMax") n.nivelMax = x; else if (c === "diamT") n.diam = x; }
    else if (t) { if (c === "material") { t.material = v; var rr = rugPadrao(v); if (v && fin(rr)) t.rug = rr; } else if (fin(x)) { if (c === "diam") t.diam = x; else if (c === "comp") t.comp = x; else if (c === "rug") t.rug = x; else if (c === "kLocal") t.kLocal = x; } }
    invalidar(); atualizar();
  }

  /* ---------------------------------------------------------- planta */
  function tamanhoCanvas() { var cv = el("ir-cv"), r = cv.getBoundingClientRect(), w = Math.max(200, Math.round(r.width)), h = Math.max(150, Math.round(r.height)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return [w, h]; }
  function desenhar() {
    var cv = el("ir-cv"), tab = el("ir-tab"); if (!cv) return;
    var emTab = U.aba !== "planta"; cv.style.display = emTab ? "none" : "block"; tab.style.display = emTab ? "block" : "none"; el("ir-leg").style.display = U.aba === "planta" || U.aba === "3d" ? "block" : "none";
    if (emTab) { tabelas(); legenda(); return; }
    var wh = tamanhoCanvas(), c = cv.getContext("2d"), V = Z(); c.clearRect(0, 0, wh[0], wh[1]); c.fillStyle = "#f4f7f9"; c.fillRect(0, 0, wh[0], wh[1]);
    if (!U.m || (!arr(U.m.nos).length && !extensaoTerreno())) { c.fillStyle = "#52707f"; c.font = "13px sans-serif"; c.textAlign = "center"; c.fillText("Escolha Nó, Reservatório e Tubo e clique aqui para desenhar a rede — ou carregue o exemplo.", wh[0] / 2, wh[1] / 2); legenda(); return; }
    var v = V.vista(U.m, wh[0], wh[1], 40, extensaoTerreno()); U.v = v;
    V.desenharPlano(c, U.m, U.sim, v, { modo: U.modo, k: U.k, crit: criterioNum(), sel: U.sel, eixos: eixosRua(), pendente: U.mouse, de: U.de });
    legenda();
  }
  function legenda() {
    var e = el("ir-leg"), V = Z(); if (!e) return;
    if (!U.sim) { e.innerHTML = "<b>Sem resultado</b><div style='color:#52707f'>Calcule a rede para ver o mapa de cores.</div>"; return; }
    var lim = V.limites(U.m, U.sim, U.modo, U.k), lg = V.legenda(U.modo, lim, criterioNum());
    e.innerHTML = "<b>" + lg.titulo + " (" + lg.un + ") — " + hora(U.k) + "</b><div class='ir-rampa' style='background:linear-gradient(90deg," + lg.stops.map(function (s) { return s.cor + " " + Math.round(s.f * 100) + "%"; }).join(",") + ")'></div><div class='ir-rn'><span>" + n2(lg.min, 1) + "</span><span>" + n2((lg.min + lg.max) / 2, 1) + "</span><span>" + n2(lg.max, 1) + "</span></div>" +
      lg.marcas.map(function (q) { return "<div>critério " + esc(q.rot) + " " + lg.un + "</div>"; }).join("") + "<div style='color:#a00000'>Vermelho: fora do critério informado</div>";
  }
  function mouse(ev, tipo) {
    if (!U.aberto || !U.m || U.aba !== "planta") { if (tipo === "up") U.arr = null; return; }
    var cv = el("ir-cv"), r = cv.getBoundingClientRect(), px = ev.clientX - r.left, py = ev.clientY - r.top, V = Z(), v = U.v;
    if (tipo === "up") { if (U.arr) { var an = noPorId(U.arr.id); if (an) { recomp(an.id); invalidar(); atualizar(); } U.arr = null; } return; }
    if (ev.target !== cv && !U.arr) return;
    if (!v) { v = V.vista(U.m, cv.width, cv.height, 40, extensaoTerreno()); U.v = v; }
    var cap = V.capturar(U.m, v, px, py, { raio: 12, eixos: eixosRua() });
    if (tipo === "move") {
      if (U.arr) { var no = noPorId(U.arr.id); if (no) { no.x = Math.round(cap.x * 100) / 100; no.z = Math.round(cap.z * 100) / 100; no.cota = cotaTerreno(no.x, no.z) || no.cota; desenhar(); } }
      else if (U.ferr === "tubo" && U.de) { U.mouse = { x: cap.x, z: cap.z }; desenhar(); }
      return;
    }
    /* down */
    if (U.ferr === "sel") {
      if (cap.tipo === "no") { U.sel = { no: cap.noId, trecho: null }; U.arr = { id: cap.noId }; }
      else { var tid = V.trechoEm(U.m, v, px, py, 8); U.sel = { no: null, trecho: tid }; }
      painel(); desenhar();
    } else if (U.ferr === "no" || U.ferr === "res") {
      if (cap.tipo === "no") { U.sel = { no: cap.noId, trecho: null }; painel(); desenhar(); return; }
      var nn = novoNo(cap.x, cap.z, U.ferr === "no" ? "juncao" : "reservatorio"); U.sel = { no: nn.id, trecho: null }; invalidar(); atualizar();
    } else if (U.ferr === "tubo") {
      var alvo = cap.tipo === "no" ? noPorId(cap.noId) : novoNo(cap.x, cap.z, "juncao");
      if (!U.de) { U.de = alvo.id; U.mouse = null; invalidar(); }
      else { var a = noPorId(U.de), t = novoTrecho(a, alvo); U.de = alvo.id; U.mouse = null; if (t) U.sel = { no: null, trecho: t.id }; invalidar(); }
      atualizar();
    }
  }

  /* ---------------------------------------------------------- tabelas e abas de resultado */
  function tabelas() {
    var e = el("ir-tab"), V = Z(), h = [];
    if (!U.m) { e.innerHTML = "<div class='ir-pend'>Sem rede.</div>"; return; }
    var crit = criterioNum();
    if (U.aba === "tab-nos") {
      h.push("<div style='margin-bottom:6px'>Instante: <b>" + hora(U.k) + "</b>. Pressão e carga do instante escolhido na linha do tempo; vermelho = fora do critério informado.</div><table class='ir-t'><tr><th>Nó</th><th>Tipo</th><th>Cota (m)</th><th>Demanda (L/s)</th><th>Carga (m)</th><th>Pressão (mca)</th></tr>");
      V.tabelaNos(U.m, U.sim, U.k).forEach(function (r) { h.push("<tr" + (V.foraNo(r.pressao, crit) ? " class='fora'" : "") + "><td>" + esc(r.id) + "</td><td>" + esc(r.tipo) + "</td><td>" + n2(r.cota, 2) + "</td><td>" + n2(r.demanda, 3) + "</td><td>" + n2(r.carga, 2) + "</td><td>" + n2(r.pressao, 2) + "</td></tr>"); });
      h.push("</table>");
    } else if (U.aba === "tab-trechos") {
      h.push("<div style='margin-bottom:6px'>Instante: <b>" + hora(U.k) + "</b>. Vazão positiva = de &rarr; para.</div><table class='ir-t'><tr><th>Trecho</th><th>De</th><th>Para</th><th>Tipo</th><th>DN (mm)</th><th>L (m)</th><th>Vazão (L/s)</th><th>Veloc. (m/s)</th><th>Perda (m)</th><th>J (m/km)</th><th>Estado</th></tr>");
      V.tabelaTrechos(U.m, U.sim, U.k).forEach(function (r) { h.push("<tr" + (V.foraTr(Math.abs(r.velocidade), crit) ? " class='fora'" : "") + "><td>" + esc(r.id) + "</td><td>" + esc(r.de) + "</td><td>" + esc(r.para) + "</td><td>" + esc(r.tipo) + "</td><td>" + n2(r.diam, 0) + "</td><td>" + n2(r.comp, 1) + "</td><td>" + n2(r.vazao, 2) + "</td><td>" + n2(r.velocidade, 2) + "</td><td>" + n2(r.perda, 2) + "</td><td>" + n2(r.gradiente, 2) + "</td><td>" + esc(r.status || "") + "</td></tr>"); });
      h.push("</table>");
    } else if (U.aba === "dim") {
      var d = U.dim;
      if (!d) h.push("<div class='ir-pend'>Informe os critérios e clique em Dimensionar. O programa só PROPÕE: nada muda na rede sem o botão Aplicar.</div>");
      else if (!d.ok) { h.push("<div class='ir-pend'>" + esc(d.motivo || "Não foi possível dimensionar.") + "</div>"); arr(d.pendencias).forEach(function (p) { h.push("<div class='ir-pend'>• " + esc(p) + "</div>"); }); }
      else {
        h.push("<div>" + (d.converge ? "<span class='ir-ok'>Os critérios informados foram atendidos com a série de diâmetros abaixo.</span>" : "<span style='color:#a00000'>Os critérios NÃO foram atendidos com a série de diâmetros: ver os avisos.</span>") + "</div>");
        h.push("<div style='margin:4px 0'>Série de diâmetros (editável, sem fonte de catálogo): " + esc(arr(d.serie).map(function (s) { return s.dn; }).join(", ")) + " mm. " + esc(d.fonteSerie || "") + "</div>");
        h.push("<table class='ir-t'><tr><th>Trecho</th><th>DN atual (mm)</th><th>DN proposto (mm)</th><th>Motivo</th></tr>");
        arr(d.mudancas).forEach(function (c) { h.push("<tr><td>" + esc(c.trecho) + "</td><td>" + n2(c.de, 0) + "</td><td>" + n2(c.para, 0) + "</td><td style='text-align:left'>" + esc(arr(c.motivos).join("; ")) + "</td></tr>"); });
        h.push("</table>"); if (!arr(d.mudancas).length) h.push("<div class='ir-ok'>Nenhuma troca de diâmetro necessária.</div>");
        arr(d.avisos).forEach(function (p) { h.push("<div class='ir-pend'>• " + esc(p) + "</div>"); }); arr(d.pendencias).forEach(function (p) { h.push("<div class='ir-pend'>• " + esc(p) + "</div>"); });
        if (arr(d.mudancas).length) h.push("<button class='ir-bt pri' data-ir='aplicar-dim'>Aplicar as trocas propostas</button>");
      }
    } else if (U.aba === "qto") {
      var q = U.qto;
      if (!q) h.push("<div class='ir-pend'>Clique em Quantitativos para levantar tubos, conexões, registros, vala, reaterro e pavimento a recompor a partir do traçado.</div>");
      else if (!arr(q.itens).length) { h.push("<div class='ir-pend'>Não há itens: desenhe ao menos um tubo.</div>"); arr(q.pendencias).forEach(function (p) { h.push("<div class='ir-pend'>• " + esc(p) + "</div>"); }); }
      else {
        h.push("<table class='ir-t'><tr><th>Chave</th><th>Descrição</th><th>Un</th><th>Quantidade</th><th>Situação</th><th>Código</th></tr>");
        arr(q.itens).forEach(function (i) { h.push("<tr><td style='text-align:left'>" + esc(i.chave) + "</td><td style='text-align:left'>" + esc(i.descricao) + "</td><td>" + esc(i.un) + "</td><td>" + n2(i.qtd, 2) + "</td><td>" + esc(i.status || "PENDENTE") + "</td><td>" + esc(i.codigo || "—") + "</td></tr>"); });
        h.push("</table>"); arr(q.pendencias).forEach(function (p) { h.push("<div class='ir-pend'>• " + esc(p) + "</div>"); });
        h.push("<div class='ir-pend'>Código de composição só aparece com UM candidato na base carregada; com zero ou mais de um, a linha fica PENDENTE com a quantidade.</div>");
      }
    }
    e.innerHTML = h.join("");
  }

  /* ---------------------------------------------------------- linha do tempo */
  function rotuloTempo() { var r = el("ir-rel"); if (r) r.textContent = U.sim ? "Instante " + hora(U.k) + " (" + (U.k + 1) + "/" + U.sim.passos.length + ")" : ""; }
  function barraTempo() {
    var e = el("ir-tempo"); if (!e) return; var n = U.sim ? U.sim.passos.length : 0;
    if (n < 2) { e.innerHTML = "<span style='color:#52707f'>" + (U.sim ? "Regime permanente: um instante." : "Calcule a rede para habilitar a linha do tempo (período estendido).") + "</span><span class='ir-rel' id='ir-rel' style='margin-left:auto'></span>"; rotuloTempo(); return; }
    e.innerHTML = "<button class='ir-bt' data-ir='play'>" + (U.tocando ? "Pausar" : "Reproduzir") + "</button><button class='ir-bt' data-ir='pior' title='Ir ao instante de menor pressão'>Pior pressão</button><input type='range' id='ir-slider' data-irt='t' min='0' max='" + (n - 1) + "' step='1' value='" + U.k + "'><span id='ir-rel' style='min-width:170px;text-align:right;font-weight:600'></span>";
    rotuloTempo();
  }
  function tocar() { if (U.tocando) return; U.tocando = true; barraTempo(); (function laco() { if (!U.tocando || !U.sim) return; U.k = (U.k + 1) % U.sim.passos.length; var s = el("ir-slider"); if (s) s.value = U.k; desenhar(); rotuloTempo(); if (U.cena) U.cena.atualizar(U.k, U.modo, criterioNum()); global.setTimeout(laco, 450); })(); }

  /* ---------------------------------------------------------- acoes */
  function lerArquivo(f) {
    var a = f.files && f.files[0]; if (!a) return; var fr = new global.FileReader();
    fr.onload = function () {
      var r = global.InfRedeInp ? global.InfRedeInp.ler(String(fr.result)) : null;
      if (!r || !r.ok) { msg(["Não foi possível ler o .inp."].concat(arr(r && r.erros))); return; }
      U.m = r.modelo; U.nome = a.name.replace(/\.[^.]*$/, ""); if (U.m.opcoes && U.m.opcoes.formula) U.formula = U.m.opcoes.formula; if (U.m.opcoes && fin(U.m.opcoes.duracao)) U.duracao = String(U.m.opcoes.duracao);
      invalidar(); msg(["Importado: " + U.m.nos.length + " nós e " + U.m.trechos.length + " trechos."].concat(arr(r.avisos))); atualizar();
    };
    fr.readAsText(a);
  }
  function dadosDoc() {
    var st = estado(), crit = criterioNum();
    return { nome: U.nome, modelo: U.m, sim: U.sim, criterio: crit, terreno: terrenoFn(), S: superficie(), prof: pnum(U.prof), qto: U.qto, dim: U.dim, obra: st && st.obra ? st.obra : null };
  }
  function acao(a, t) {
    if (a === "fechar") fechar();
    else if (a === "ferr") { U.ferr = t.getAttribute("data-f"); U.de = null; U.mouse = null; painel(); desenhar(); }
    else if (a === "aba") { U.aba = t.getAttribute("data-a"); barraAbas(); desenhar(); }
    else if (a === "modo") { U.modo = t.getAttribute("data-m"); barraAbas(); desenhar(); if (U.cena) U.cena.atualizar(U.k, U.modo, criterioNum()); }
    else if (a === "apagar") { apagarSel(); atualizar(); }
    else if (a === "cotas") { arr(U.m && U.m.nos).forEach(function (n) { if (n.tipo === "juncao") n.cota = cotaTerreno(n.x, n.z) || n.cota; }); arr(U.m && U.m.nos).forEach(function (n) { recomp(n.id); }); invalidar(); msg("Cotas das junções relidas da superfície do terreno" + (terrenoFn() ? "." : " (não há superfície no projeto: cotas mantidas).")); atualizar(); }
    else if (a === "calcular") calcular();
    else if (a === "preset-12218") { var T8 = global.InfRedeTabelas, pr = T8 && T8.preset("nbr12218"); if (!pr) return; Object.keys(pr.criterio).forEach(function (k) { U.crit[k] = String(pr.criterio[k]).replace(".", ","); }); U.sujo = true; painelDepois(); desenhar(); toast("Critérios preenchidos pela NBR 12218:2017 (editáveis). " + T8.RESSALVA_12218); }
    else if (a === "dimensionar") dimensionar();
    else if (a === "aplicar-dim") aplicarDim();
    else if (a === "quant") quantitativos();
    else if (a === "memorial") memorial();
    else if (a === "pranchas") pranchas();
    else if (a === "cena3d") { if (U.cena) desligar3d(); else ligar3d(); }
    else if (a === "inp") { if (!U.m || !arr(U.m.nos).length) { msg("Não há rede para exportar."); return; } opcoesModelo(); baixar((U.nome || "rede") + ".inp", global.InfRedeInp.escrever(U.m), "text/plain;charset=utf-8"); toast("Arquivo .inp baixado (unidades: L/s, m, mm)."); }
    else if (a === "exemplo") { U.m = exemplo(); U.nome = "Rede de exemplo"; U.formula = "HW"; U.duracao = "24"; U.crit = { pMin: "", pMax: "", velMin: "", velMax: "", diamMin: "", jMax: "", k3: "", fonte: "" }; U.sel = { no: null, trecho: null }; invalidar(); msg(["Exemplo carregado: reservatório elevado, malha 4x3 e padrão de consumo de exemplo (não é de norma nem de concessionária).", "Informe os critérios e calcule."]); atualizar(); }
    else if (a === "limpar") { U.m = modeloVazio(); U.sel = { no: null, trecho: null }; U.de = null; invalidar(); msg("Rede nova."); atualizar(); }
    else if (a === "salvar") salvar();
    else if (a === "play") { if (U.tocando) { U.tocando = false; barraTempo(); } else tocar(); }
    else if (a === "pior") { U.k = piorInstante(); barraTempo(); desenhar(); }
  }
  function dimensionar() {
    if (!U.sim) { if (!calcular()) return; }
    var D = global.InfRedeDim; if (!D) { msg("O módulo de dimensionamento não carregou."); return; }
    var c = criterioNum(), dn = [];
    U.dim = D.dimensionar(clone(U.m), c, {}); U.aba = "dim"; barraAbas(); desenhar();
    msg(U.dim.ok ? "Proposta pronta: confira a aba Dimensionamento e aplique se concordar." : (U.dim.motivo || "Sem proposta."));
  }
  function aplicarDim() {
    var d = U.dim; if (!d || !d.ok) return;
    arr(d.mudancas).forEach(function (c) { var t = trPorId(c.trecho), novo = c.para; if (t && fin(novo)) t.diam = novo; });
    invalidar(); msg("Trocas aplicadas. Calcule de novo para ver a rede com os novos diâmetros."); U.aba = "planta"; barraAbas(); atualizar();
  }
  function baseAnalitica() { var A = global.Analitico; if (!A || !A.carregado || !A._porCodigo) return null; return Object.keys(A._porCodigo).map(function (k) { return A._porCodigo[k]; }); }
  function quantitativos() {
    var Q = global.InfRedeQto; if (!Q) { msg("O módulo de quantitativos não carregou."); return; }
    var pr = pnum(U.prof), lg = pnum(U.largura), terr = terrenoFn();
    var q = Q.quantitativos(clone(U.m), { terreno: terr, prof: fin(pr) ? pr : null, folga: fin(lg) ? lg : null, escoramentoAPartir: pnum(U.escoramentoAPartir), tipoEscoramento: U.tipoEscoramento || null });
    var base = baseAnalitica(); if (q && arr(q.itens).length && base && Q.candidatar) Q.candidatar(q.itens, base);
    else if (q) { q.pendencias = arr(q.pendencias).concat(["Base de composições não carregada: todas as linhas ficam PENDENTES, com a quantidade."]); }
    U.qto = q; U.aba = "qto"; barraAbas(); desenhar(); msg(q && arr(q.itens).length ? arr(q.itens).length + " item(ns) levantados do traçado." : "Sem itens: desenhe ao menos um tubo.");
  }
  function memorial() {
    if (!U.sim && !calcular()) return; var M = global.InfRedeMemorial; if (!M) { msg("O módulo do memorial não carregou."); return; }
    if (!U.qto) quantitativos();
    var d = dadosDoc(), r = M.gerar({ nome: d.nome, modelo: d.modelo, sim: d.sim, criterio: d.criterio, qto: d.qto, prof: d.prof, terreno: d.terreno, dim: U.dim && U.dim.ok ? U.dim : null }, { obra: d.obra || {} });
    if (!r.ok) { msg(r.motivo || "Memorial não gerado."); return; }
    try { var w = global.open("", "_blank"); if (w) { w.document.write(r.html); w.document.close(); } else baixar("memorial-rede-agua.html", r.html, "text/html;charset=utf-8"); } catch (e) { baixar("memorial-rede-agua.html", r.html, "text/html;charset=utf-8"); }
    msg(["Memorial gerado."].concat(arr(r.pendencias).map(function (p) { return "Pendência: " + p; })));
  }
  function pranchas() {
    if (!U.sim && !calcular()) return; var P = global.InfRedePranchas, PDF = global.SvgPdf; if (!P) { msg("O módulo das pranchas não carregou."); return; }
    if (!U.qto) quantitativos();
    var d = dadosDoc(), st = estado(), r = P.gerar(d, { obra: st && st.obra && st.obra.nome ? st.obra.nome : "", empresa: "RA Engenharia" });
    if (!r.ok) { msg(arr(r.avisos).length ? r.avisos : "Pranchas não geradas."); return; }
    if (!PDF) { msg("O gerador de PDF não carregou."); return; }
    baixar("pranchas-rede-agua.pdf", PDF.pdf(r.folhas.map(function (f) { return f.svg; }), { titulo: "Rede de água" }), "application/pdf"); msg(["Pranchas geradas: " + r.folhas.length + " folha(s)."].concat(arr(r.avisos)));
  }

  /* ---------------------------------------------------------- cena 3D do BIM */
  function faixa() {
    var f = el("inf-rede-cena");
    if (!f) {
      f = DOC().createElement("div"); f.id = "inf-rede-cena"; DOC().body.appendChild(f);
      f.addEventListener("click", function (e) { var t = e.target; while (t && t !== f && !(t.getAttribute && t.getAttribute("data-ir3"))) t = t.parentNode; if (t && t !== f) acao3d(t.getAttribute("data-ir3")); });
      f.addEventListener("input", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-ir3") === "t") { U.k = Number(t.value); if (U.cena) U.cena.atualizar(U.k, U.modo, criterioNum()); faixaLeg(); } });
    }
    return f;
  }
  function faixaLeg() { var l = el("ir3-leg"), V = Z(); if (!l || !U.sim) return; var lim = V.limites(U.m, U.sim, U.modo, U.k), lg = V.legenda(U.modo, lim, criterioNum()); l.innerHTML = "<b>" + lg.titulo + " (" + lg.un + ") " + hora(U.k) + "</b> " + n2(lg.min, 1) + " <span style='display:inline-block;width:120px;height:9px;vertical-align:middle;border:1px solid #888;background:linear-gradient(90deg," + lg.stops.map(function (s) { return s.cor + " " + Math.round(s.f * 100) + "%"; }).join(",") + ")'></span> " + n2(lg.max, 1); }
  function barraFaixa() {
    var f = faixa(), n = U.sim ? U.sim.passos.length : 1;
    f.innerHTML = "<b>Rede de água na cena 3D</b><button data-ir3='modo'>Mapa: " + (U.modo === "pressao" ? "pressão" : "velocidade") + "</button><button data-ir3='raiox' title='Mostra o tubo enterrado por dentro do terreno'>Raio-X: " + (U.raioX !== false ? "ligado" : "desligado") + "</button>" + (n > 1 ? "<input type='range' data-ir3='t' min='0' max='" + (n - 1) + "' value='" + U.k + "'>" : "") + "<span id='ir3-leg' class='ir-leg'></span>" + (global.InfCenaSolidos ? global.InfCenaSolidos.botoesHtml("ir3", U) : "") + "<button data-ir3='janela'>Voltar à janela</button><button data-ir3='desligar'>Desligar</button>";
    faixaLeg();
  }
  function acao3d(a) {
    if (global.InfCenaSolidos && global.InfCenaSolidos.acaoUI(a, U, { religar: function () { desligar3d(true); ligar3d(); }, redesenhar: barraFaixa, trecho: function () { return U.m && U.m.trechos.filter(function (t) { return t.tipo === "tubo"; })[0] ? U.m.trechos.filter(function (t) { return t.tipo === "tubo"; })[0].id : null; }, terreno: terrenoFn, msg: msg })) return;
    if (a === "modo") { U.modo = U.modo === "pressao" ? "velocidade" : "pressao"; barraFaixa(); if (U.cena) U.cena.atualizar(U.k, U.modo, criterioNum()); }
    else if (a === "raiox") { U.raioX = U.raioX === false; if (U.cena) U.cena.raioX(U.raioX); barraFaixa(); }
    else if (a === "janela") { desligar3d(true); var e = el("inf-rede"); if (e) e.style.display = "flex"; U.aberto = true; atualizar(); }
    else if (a === "desligar") desligar3d();
  }
  function ligar3d() { if (global.InfJanela) global.InfJanela.voltar(RAIZ);   /* a cena 3D usa o documento principal */
    var b = B(), c = b && b.cenaApresentacao ? b.cenaApresentacao() : null;
    if (!U.sim) { if (!calcular()) return false; }
    if (!c) { msg("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
    var r = Z().cena3d(c, U.m, U.sim, { prof: pnum(U.prof) || 0, exag: 8, raioX: U.raioX !== false, esquematico: U.esquematico === true, terreno: terrenoFn() }); if (!r.ok) { msg(r.motivo); return false; }
    U.cena = r; r.atualizar(U.k, U.modo, criterioNum()); try { if (b.desenharSempre) b.desenharSempre(true); } catch (e) {}
    var e2 = el("inf-rede"); if (e2) e2.style.display = "none"; barraFaixa(); faixa().style.display = "flex"; return true;
  }
  function desligar3d(manterJanela) {
    var f = el("inf-rede-cena"); if (f) f.style.display = "none";
    if (U.cena) { try { U.cena.destruir(); } catch (e) {} U.cena = null; try { var b = B(); if (b && b.desenharSempre) b.desenharSempre(false); } catch (e2) {} }
    if (!manterJanela) { U.aberto = true; var e = el("inf-rede"); if (e) { e.style.display = "flex"; atualizar(); } }
  }

  /* ---------------------------------------------------------- abrir e fechar */
  function atualizar() { if (!U.aberto) return; montar(); painel(); barraAbas(); barraTempo(); desenhar(); msgAtual(); }
  function msgAtual() { var e = el("ir-msg"); if (e) e.textContent = U.msg.join("\n"); }
  function abrir() {
    if (RAIZ && global.InfJanela && global.InfJanela.destacada(RAIZ)) { try { RAIZ.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }   /* já está na janela separada */
    if (!DOC() || !R() || !Z()) return false;
    if (!U.m) { if (!carregarDaObra()) U.m = modeloVazio(); }
    U.aberto = true; montar(); el("inf-rede").style.display = "flex";
    try { if (global.InfJanela) global.InfJanela.adotar(el("inf-rede"), { tipo: "inf-rede", aoFechar: fechar, aoRedimensionar: desenhar }); } catch (eJan) {}
    atualizar(); global.setTimeout(atualizar, 60); return true;
  }
  function fechar() { if (global.InfJanela) global.InfJanela.voltar(RAIZ); U.tocando = false; if (U.sujo && U.m && arr(U.m.nos).length) { try { salvar(); } catch (e) {} } desligar3d(true); U.aberto = false; var e = el("inf-rede"); if (e) e.style.display = "none"; }

  var InfRedeUI = {
    ativo: previa, abrir: abrir, fechar: fechar, atualizar: atualizar, calcular: calcular, _U: U, _dados: dadosDoc, _terreno: terrenoFn, _exemplo: exemplo, _acao: acao, _salvar: salvar, _carregar: carregarDaObra,
    carregarModelo: function (m, nome) { U.m = clone(m); U.nome = nome || U.nome; if (U.m.opcoes && U.m.opcoes.formula) U.formula = U.m.opcoes.formula; if (U.m.opcoes && fin(U.m.opcoes.duracao)) U.duracao = String(U.m.opcoes.duracao); invalidar(); atualizar(); return true; },
    configurar: function (o) { Object.keys(o || {}).forEach(function (k) { if (k === "crit") Object.keys(o.crit).forEach(function (j) { U.crit[j] = String(o.crit[j]); }); else U[k] = o[k]; }); U.sujo = true; atualizar(); },
    aba: function (a) { U.aba = a; barraAbas(); desenhar(); }, modo: function (m) { U.modo = m; barraAbas(); desenhar(); }, instante: function (k) { U.k = k; barraTempo(); desenhar(); }, cena3d: function (on) { return on === false ? (desligar3d(), true) : ligar3d(); },
    registrar: function (reg) {
      var Rb = global.BimRibbon;
      if (!previa() || !Rb || !R() || !reg) return false;
      Rb.acrescentar("massa-terreno", "Massa e terreno", "Rede de água", [
        { id: "inf-rede-abrir", rotulo: "Rede de\nágua", icone: "planta", grande: true, dica: "Desenhe a rede pública de abastecimento (nós, tubos, reservatório) sobre o terreno, calcule pelo método do gradiente global (regime permanente ou período de 24 h), veja o mapa de pressão e de velocidade na planta e na cena 3D, dimensione com os critérios que você informar, levante os quantitativos e gere memorial e pranchas." }
      ], "anotar");
      reg["inf-rede-abrir"] = function () { abrir(); return true; };
      return true;
    }
  };
  global.InfRedeUI = InfRedeUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfRedeUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
