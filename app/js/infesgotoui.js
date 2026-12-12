/* =====================================================================
 * infesgotoui.js — FERRAMENTA "ESGOTO" (INF-7, NativBIM Infra; previa `?previa=modelador`). Janela flutuante: planta para desenhar a rede coletora (PV, TIL, exutorio e trechos; o SENTIDO DO DESENHO e o do
 * escoamento), com captura no eixo de rua se houver (InfEixoUI) e cota do terreno lida da superficie; Calcular (js/infesgoto.js: Manning em secao circular parcial, tensao trativa, cotas de fundo,
 * degrau/tubo de queda); mapa de cores (y/D, tensao trativa, velocidade, profundidade) na planta e na cena 3D (tubo enterrado, PV com tampao, raio-X); planilha de calculo e de PVs com CSV; perfil do coletor;
 * dimensionamento assistido (so PROPOE: nada muda sem Aplicar); auditor de interferencia com a rede de agua e o eixo; quantitativos e orcamento; memorial e pranchas.
 * Os CRITERIOS e os COEFICIENTES (tensao trativa, lamina, declividade, K1, K2, retorno, infiltracao, per capita, n de Manning, recobrimento...) sao campos do projetista com a fonte: o programa nao assume valor de norma.
 * PERSISTENCIA: op `infEsgoto` (uma por rede; a ultima de cada id vale; `infEsgotoApagar` apaga), lista de objetos, nunca lista dentro de lista; o js/infops.js a preserva.
 * Sem emoji, sem dado de cliente. A logica de vista e captura vive em js/infesgotoviz.js (testada em Node); aqui so a tela.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* JANELA SEPARADA (js/infjanela.js): o nó raiz pode estar em OUTRO documento (2º monitor). Nada aqui busca por global.document: DOC() é o documento do próprio nó,
     e mousemove/mouseup/resize passam por OUVIR, que liga o mesmo ouvinte também à janela nova. ⚠ Voltar a usar global.document quebra o canvas na janela separada. */
  var RAIZ = null;
  function DOC() { return (RAIZ && RAIZ.ownerDocument) || global.document; }
  function OUVIR(ev, fn) { if (global.InfJanela) global.InfJanela.ouvir("inf-esgoto", ev, fn); else global.addEventListener(ev, fn); }
  function R() { return global.InfEsgoto || null; }
  function Z() { return global.InfEsgotoViz || null; }
  function B() { return global.BIM || null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n2(v, c) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x.toFixed(c == null ? 2 : c).replace(".", ",") : "—"; }
  function pnum(s) { var v = Number(String(s == null ? "" : s).replace(",", ".")); return isFinite(v) && String(s).trim() !== "" ? v : NaN; }
  function el(id) { return DOC().getElementById(id); }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }
  function estado() { var b = B(), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var CRIT = ["tauMin", "yDmax", "declMin", "diamMin", "recobMin", "recobMinVia", "recobMinPasseio", "velMax", "kVc", "yDmaxVc", "alturaQueda"];
  var OPC = ["perCapita", "perCapitaIni", "perCapitaFim", "retorno", "k1", "k2", "k2Ini", "k3", "infiltracao", "qMin", "perdaPV", "espParede"];
  var AUD = ["distVert", "distHor", "distEixoMin"];

  var U = {
    aberto: false, id: "esgoto1", nome: "Rede de esgoto", m: null, res: null, modo: "lamina", ferr: "sel", de: null, sel: { no: null, trecho: null }, aba: "planta",
    crit: { tauMin: "", yDmax: "", declMin: "", diamMin: "", recobMin: "", recobMinVia: "", recobMinPasseio: "", velMax: "", kVc: "", yDmaxVc: "", alturaQueda: "", degrauTabela: null, fonte: "" },
    op: { perCapita: "", perCapitaIni: "", perCapitaFim: "", retorno: "", k1: "", k2: "", k2Ini: "", k3: "", infiltracao: "", qMin: "", perdaPV: "", espParede: "", concordancia: "" },
    aud: { distVert: "", distHor: "", distEixoMin: "" },
    material: "pvc", dn: "150", nManning: "", pop: "", densIni: "", densFim: "", folga: "0,6", berco: "", escoramentoAPartir: "", tipoEscoramento: "", profAgua: "",
    dim: null, qto: null, interf: null, msg: [], cena: null, sujo: false, coletor: 0
  };

  /* ---------------------------------------------------------- terreno, eixos, rede de agua */
  function superficie() { var st = estado(), BT = global.BimTerreno; try { var t = st && st.terreno; if (t && arr(t.topos).length && BT && BT.superficieDe) { var S = BT.superficieDe(st, t.topos[0].id); return S && S.ok ? S : null; } } catch (e) {} return null; }
  function terrenoFn() { var S = superficie(), BT = global.BimTerreno; if (S && BT && BT.cota) return function (x, z) { var y = BT.cota(S, x, z); return y == null || !isFinite(y) ? null : y; }; return null; }
  function extensaoTerreno() { var S = superficie(), x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; if (!S) return null; arr(S.P).forEach(function (q) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < z0) z0 = q[1]; if (q[1] > z1) z1 = q[1]; }); return isFinite(x0) ? [x0, z0, x1, z1] : null; }
  function eixosRua() {
    var out = [], UI = global.InfEixoUI, X = global.InfEixo;
    try { if (UI && UI.lista && X && X.polilinha) UI.lista().forEach(function (d) { if (d.A && d.A.ok) out.push(X.polilinha(d.A, 5).map(function (q) { return { x: q.x, z: q.z }; })); }); } catch (e) {}
    return out;
  }
  function cotaTerreno(x, z) { var f = terrenoFn(); var y = f ? f(x, z) : null; return y == null ? 0 : Math.round(y * 100) / 100; }
  function opsDe(nome, apagar) { var b = B(), o = []; try { o = b && b.editarOps ? b.editarOps() : []; } catch (e) {} var E = {}, ap = {}; arr(o).forEach(function (x) { if (x.op === nome && x.id != null) E[x.id] = x; else if (x.op === apagar && x.alvo != null) ap[x.alvo] = 1; }); return Object.keys(E).filter(function (k) { return !ap[k]; }).map(function (k) { return E[k]; }); }
  function redeAgua() { var L = opsDe("infRede", "infRedeApagar"), o = L[L.length - 1]; if (!o || !o.modelo) return null; return { modelo: o.modelo, prof: o.prof }; }

  /* ---------------------------------------------------------- modelo */
  function modeloVazio() { return { nome: U.nome, nos: [], trechos: [], opcoes: {}, criterio: {} }; }
  function proxId(pref, lista) { var i = lista.length + 1; function ex(id) { return lista.some(function (x) { return x.id === id; }); } while (ex(pref + i)) i++; return pref + i; }
  function noPorId(id) { return arr(U.m.nos).filter(function (n) { return n.id === id; })[0] || null; }
  function trPorId(id) { return arr(U.m.trechos).filter(function (t) { return t.id === id; })[0] || null; }
  function dist(a, b) { var dx = b.x - a.x, dz = b.z - a.z; return Math.sqrt(dx * dx + dz * dz); }
  function novoNo(x, z, tipo) {
    var n = { id: proxId(tipo === "exutorio" ? "EX" : (tipo === "til" ? "TIL" : "PV"), U.m.nos), tipo: tipo, x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, cota: cotaTerreno(x, z) };
    U.m.nos.push(n); return n;
  }
  function novoTrecho(a, b) {
    if (a.id === b.id || arr(U.m.trechos).some(function (t) { return (t.de === a.id && t.para === b.id) || (t.de === b.id && t.para === a.id); })) return null;
    if (arr(U.m.trechos).some(function (t) { return t.de === a.id; })) { msg("O PV " + a.id + " já tem um trecho de saída: a rede é ramificada (um só trecho sai de cada PV)."); return null; }
    var L = Math.round(dist(a, b) * 100) / 100, sl = L > 0 ? (a.cota - b.cota) / L : 0;
    var t = { id: proxId("T", U.m.trechos), de: a.id, para: b.id, comp: L, diam: pnum(U.dn) || 150, material: U.material, decl: Math.max(0.005, Math.round(sl * 1e5) / 1e5) };   /* declividade PROVISORIA de desenho: use Dimensionar */
    var nn = pnum(U.nManning); if (fin(nn) && nn > 0) t.n = nn;
    var p = pnum(U.pop); if (fin(p)) { t.popIni = p; t.popFim = p; }
    var d1 = pnum(U.densIni), d2 = pnum(U.densFim); if (fin(d1) && fin(d2) && !fin(p)) { t.densIni = d1; t.densFim = d2; }
    U.m.trechos.push(t); return t;
  }
  function recomp(noId) { arr(U.m.trechos).forEach(function (t) { if (t.de === noId || t.para === noId) { var a = noPorId(t.de), b = noPorId(t.para); if (a && b) t.comp = Math.round(dist(a, b) * 100) / 100; } }); }
  function apagarSel() {
    if (U.sel.trecho) U.m.trechos = U.m.trechos.filter(function (t) { return t.id !== U.sel.trecho; });
    else if (U.sel.no) { var id = U.sel.no; U.m.nos = U.m.nos.filter(function (n) { return n.id !== id; }); U.m.trechos = U.m.trechos.filter(function (t) { return t.de !== id && t.para !== id; }); }
    U.sel = { no: null, trecho: null }; invalidar();
  }
  function invalidar() { U.res = null; U.dim = null; U.qto = null; U.interf = null; U.sujo = true; if (U.cena) desligar3d(true); }
  function numeros(src, chaves) { var c = {}; chaves.forEach(function (k) { var v = pnum(src[k]); if (fin(v)) c[k] = v; }); return c; }
  function criterioNum() { var c = numeros(U.crit, CRIT); c.fonte = U.crit.fonte; if (U.crit.degrauTabela && typeof U.crit.degrauTabela === "object") c.degrauTabela = U.crit.degrauTabela; return c; }
  function opcoesNum() { var o = numeros(U.op, OPC); if (U.op.concordancia) o.concordancia = U.op.concordancia; return o; }
  function sincronizar() { U.m.opcoes = opcoesNum(); U.m.criterio = criterioNum(); }

  /* ---------------------------------------------------------- exemplo: rede de loteamento pequena (ruas em grade), so para conhecer a ferramenta */
  function exemplo() {
    var m = modeloVazio(), id = 0, nn = {}, terr = terrenoFn();
    function pv(nome, x, z, tipo, dc) { var c = terr ? cotaTerreno(x, z) : dc; nn[nome] = { id: nome, tipo: tipo || "pv", x: x, z: z, cota: c }; m.nos.push(nn[nome]); }
    pv("PV1", 40, 40, "til", 100); pv("PV2", 40, 140, "pv", 99); pv("PV3", 140, 140, "pv", 98); pv("PV4", 240, 140, "pv", 97); pv("PV5", 240, 40, "til", 98); pv("PV6", 140, 240, "pv", 97); pv("PV7", 240, 240, "pv", 96); pv("EX1", 340, 140, "exutorio", 96);
    function tr(a, b, pop) { var A = nn[a], Bn = nn[b]; m.trechos.push({ id: "T" + (++id), de: a, para: b, comp: Math.round(dist(A, Bn) * 100) / 100, diam: 150, material: U.material, n: pnum(U.nManning) || null, decl: 0.01, popIni: pop[0], popFim: pop[1] }); }
    tr("PV1", "PV2", [60, 120]); tr("PV2", "PV3", [60, 120]); tr("PV3", "PV4", [60, 120]); tr("PV4", "EX1", [40, 80]); tr("PV5", "PV4", [60, 120]); tr("PV6", "PV3", [50, 100]); tr("PV7", "PV4", [50, 100]);
    m.trechos.forEach(function (t) { if (t.n == null) delete t.n; });
    return m;
  }

  /* ---------------------------------------------------------- calcular */
  function calcular() {
    if (!U.m || !arr(U.m.nos).length) { msg("Desenhe a rede (PVs e trechos, no sentido do escoamento) antes de calcular."); return false; }
    sincronizar(); var r;
    try { r = R().calcular(clone(U.m)); } catch (e) { msg("O cálculo falhou: " + e.message); return false; }
    if (!r || !r.ok) { msg([r && r.motivo || "A rede não pôde ser calculada."].concat(arr(r && r.pendencias))); return false; }
    U.res = r; U.dim = null; U.qto = null; U.interf = null;
    var av = []; if (r.foraCriterio.length) av.push("FORA DO CRITÉRIO: " + r.foraCriterio.join(", ")); arr(r.avisos).forEach(function (a) { av.push(a); }); arr(r.pendencias).forEach(function (p) { av.push("Pendência: " + p); });
    msg(av.length ? av : ["Rede calculada: " + r.listaTrechos.length + " trecho(s), " + n2(r.extensaoTotal, 1) + " m."]); atualizar(); return true;
  }

  /* ---------------------------------------------------------- persistencia */
  function salvar() {
    if (!U.m) return false; sincronizar(); var b = B();
    var op = { op: "infEsgoto", id: U.id, nome: U.nome, modelo: clone(U.m), material: U.material, dn: pnum(U.dn), nManning: pnum(U.nManning), folga: pnum(U.folga), berco: pnum(U.berco), profAgua: pnum(U.profAgua), aud: numeros(U.aud, AUD) };
    try { if (b && b.instOp) { b.instOp(op); U.sujo = false; toast("Rede de esgoto salva na obra."); return true; } } catch (e) { msg("Não foi possível salvar: " + e.message); return false; }
    msg("O projeto não está aberto: a rede não foi salva na obra."); return false;
  }
  function carregarDaObra() {
    var L = opsDe("infEsgoto", "infEsgotoApagar"), o = L.filter(function (x) { return x.id === U.id; })[0] || L[L.length - 1]; if (!o || !o.modelo) return false;
    U.id = o.id; U.nome = o.nome || U.nome; U.m = clone(o.modelo); var c = U.m.criterio || {}, p = U.m.opcoes || {};
    CRIT.forEach(function (k) { U.crit[k] = c[k] == null ? "" : String(c[k]).replace(".", ","); }); U.crit.fonte = c.fonte || ""; U.crit.degrauTabela = c.degrauTabela || null;
    OPC.forEach(function (k) { U.op[k] = p[k] == null ? "" : String(p[k]).replace(".", ","); }); U.op.concordancia = p.concordancia || "";
    AUD.forEach(function (k) { U.aud[k] = o.aud && o.aud[k] != null ? String(o.aud[k]).replace(".", ",") : ""; });
    if (o.material) U.material = o.material; if (fin(o.dn)) U.dn = String(o.dn); if (fin(o.nManning)) U.nManning = String(o.nManning).replace(".", ","); if (fin(o.folga)) U.folga = String(o.folga).replace(".", ","); if (fin(o.berco)) U.berco = String(o.berco).replace(".", ","); if (fin(o.profAgua)) U.profAgua = String(o.profAgua).replace(".", ",");
    return true;
  }
  function baixar(nome, dados, tipo) {
    try { var blob = new global.Blob([dados], { type: tipo || "text/plain;charset=utf-8" }), a = DOC().createElement("a"); a.href = global.URL.createObjectURL(blob); a.download = nome; DOC().body.appendChild(a); a.click(); global.setTimeout(function () { try { DOC().body.removeChild(a); global.URL.revokeObjectURL(a.href); } catch (e) {} }, 500); return true; } catch (e) { return false; }
  }

  /* ---------------------------------------------------------- janela */
  function css() {
    if (el("inf-esgoto-css")) return;
    var st = DOC().createElement("style"); st.id = "inf-esgoto-css";
    st.textContent =
      "#inf-esgoto{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1380px,calc(100vw - 20px));height:min(830px,calc(100vh - 56px));background:#fff;color:#2a2118;border:1px solid #b79a73;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
      "#inf-esgoto .ie-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#6b4a1f,#a0742f);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-esgoto .ie-topo span{flex:1}#inf-esgoto .ie-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      "#inf-esgoto .ie-corpo{flex:1;display:flex;min-height:0}#inf-esgoto .ie-esq{width:340px;border-right:1px solid #e2d3bd;overflow:auto;padding:8px 12px 14px;background:#fbf7f0}#inf-esgoto .ie-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
      "#inf-esgoto h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#8a6a3a}" +
      "#inf-esgoto select,#inf-esgoto input[type=text]{font:inherit;padding:2px 4px;border:1px solid #cdb68f;border-radius:4px;background:#fff;color:#2a2118;box-sizing:border-box}" +
      "#inf-esgoto .ie-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-esgoto .ie-l label{width:136px;color:#5b4a35;flex:none;font-size:12px}#inf-esgoto .ie-l input[type=text]{width:74px}#inf-esgoto .ie-l input.ie-w{flex:1;width:auto}" +
      "#inf-esgoto .ie-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #c2a679;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#3b2d1a}#inf-esgoto .ie-bt:hover{background:#f6ecdb}#inf-esgoto .ie-bt.on{background:#8a5f1f;color:#fff;border-color:#8a5f1f}#inf-esgoto .ie-bt.pri{background:#0f6b3a;color:#fff;border-color:#0f6b3a}" +
      "#inf-esgoto .ie-abas{display:flex;gap:4px;padding:7px 10px;border-bottom:1px solid #e2d3bd;flex-wrap:wrap;background:#fffdf9}" +
      "#inf-esgoto .ie-vista{flex:1;min-height:0;position:relative;background:#f7f4ee;overflow:hidden}#inf-esgoto canvas.ie-cv{position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair}#inf-esgoto .ie-tab{position:absolute;left:0;top:0;right:0;bottom:0;overflow:auto;padding:8px 12px;background:#fff}" +
      "#inf-esgoto .ie-leg{position:absolute;right:10px;top:10px;background:rgba(255,255,255,.94);border:1px solid #cdb68f;border-radius:8px;padding:6px 10px;min-width:200px;font-size:11px}#inf-esgoto .ie-rampa{height:10px;border:1px solid rgba(0,0,0,.25);border-radius:3px}#inf-esgoto .ie-rn{display:flex;justify-content:space-between;font-size:10px;margin-top:2px}" +
      "#inf-esgoto table.ie-t{border-collapse:collapse;font-size:12px}#inf-esgoto table.ie-t td,#inf-esgoto table.ie-t th{border-bottom:1px solid #ece2d0;padding:2px 7px;text-align:right;white-space:nowrap}#inf-esgoto table.ie-t th{background:#f4ecdd;position:sticky;top:0}#inf-esgoto table.ie-t td:first-child,#inf-esgoto table.ie-t th:first-child{text-align:left}#inf-esgoto tr.fora td{color:#a00000;font-weight:600}" +
      "#inf-esgoto .ie-msg{padding:6px 12px;border-top:1px solid #e2d3bd;min-height:34px;max-height:92px;overflow:auto;font-size:12px;color:#3b2d1a;white-space:pre-wrap}#inf-esgoto .ie-pend{color:#8a4b00;font-size:12px;margin:2px 0}#inf-esgoto .ie-ok{color:#1d6b32}" +
      "#inf-esgoto-cena{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99985;display:none;align-items:center;gap:8px;padding:8px 12px;background:rgba(255,255,255,.96);color:#3b2d1a;border:1px solid #b79a73;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:13px/1.3 'Segoe UI',Arial,sans-serif}" +
      "#inf-esgoto-cena button,#inf-esgoto-cena select{font:inherit;padding:4px 9px;border:1px solid #c2a679;border-radius:6px;background:#fff;cursor:pointer}";
    DOC().head.appendChild(st);
  }
  function montar() {
    var d = DOC(); css();
    var e = el("inf-esgoto"); if (e) return e;
    e = d.createElement("div"); e.id = "inf-esgoto"; RAIZ = e;
    e.innerHTML = "<div class='ie-topo'><span>Esgoto sanitário — rede coletora por gravidade</span><button class='ie-x' data-ie='fechar' title='Fechar'>&times;</button></div>" +
      "<div class='ie-corpo'><div class='ie-esq' id='ie-esq'></div><div class='ie-dir'><div class='ie-abas' id='ie-abas'></div>" +
      "<div class='ie-vista' id='ie-vista'><canvas class='ie-cv' id='ie-cv'></canvas><div class='ie-tab' id='ie-tab' style='display:none'></div><div class='ie-leg' id='ie-leg'></div></div>" +
      "<div class='ie-msg' id='ie-msg'></div></div></div>";
    d.body.appendChild(e);
    e.addEventListener("click", function (ev) {
      var t = ev.target; if (t && (t.tagName === "SELECT" || t.tagName === "INPUT" || t.tagName === "OPTION" || t.tagName === "CANVAS")) return;
      while (t && t !== e && !(t.getAttribute && t.getAttribute("data-ie"))) t = t.parentNode;
      if (t && t !== e && t.getAttribute) acao(t.getAttribute("data-ie"), t);
    });
    e.addEventListener("change", function (ev) { var t = ev.target; if (t && t.getAttribute && t.getAttribute("data-iec")) mudou(t.getAttribute("data-iec"), t); });
    var cv = el("ie-cv");
    cv.addEventListener("mousedown", function (ev) { mouse(ev, "down"); }); cv.addEventListener("mousemove", function (ev) { mouse(ev, "move"); }); OUVIR("mouseup", function (ev) { mouse(ev, "up"); });
    OUVIR("resize", function () { if (U.aberto) desenhar(); });
    return e;
  }
  function campo(rot, chave, val, dica) { return "<div class='ie-l'><label title='" + esc(dica || "") + "'>" + esc(rot) + "</label><input type='text' data-iec='" + chave + "' value='" + esc(val) + "'></div>"; }
  function sel(rot, chave, val, opts) { return "<div class='ie-l'><label>" + esc(rot) + "</label><select data-iec='" + chave + "'>" + opts.map(function (o) { return "<option value='" + esc(o[0]) + "'" + (String(val) === String(o[0]) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></div>"; }
  function painel() {
    var e = el("ie-esq"); if (!e) return; var h = [], T = global.InfEsgotoTabelas, mats = T && T.MATERIAIS ? T.MATERIAIS : [];
    h.push("<h4>Desenhar (no sentido do escoamento)</h4>");
    [["sel", "Selecionar"], ["pv", "PV"], ["til", "TIL"], ["exutorio", "Exutório"], ["tubo", "Trecho"]].forEach(function (b) { h.push("<button class='ie-bt" + (U.ferr === b[0] ? " on" : "") + "' data-ie='ferr' data-f='" + b[0] + "'>" + b[1] + "</button>"); });
    h.push("<button class='ie-bt' data-ie='apagar'>Apagar seleção</button><button class='ie-bt' data-ie='cotas' title='Relê a cota do terreno de todos os PVs'>Cotas do terreno</button>");
    h.push("<div class='ie-pend'>" + dicaFerr() + "</div>");
    h.push(sel("Material", "material", U.material, mats.map(function (m) { return [m.id, m.nome]; }))); h.push(campo("DN do trecho (mm)", "dn", U.dn)); h.push(campo("n de Manning", "nManning", U.nManning, "Coeficiente de rugosidade do material: informe com a fonte (catálogo ou norma)"));
    h.push(campo("Habitantes por trecho", "pop", U.pop, "Contribuição própria do trecho (mesmo valor no início e no fim de plano; ajuste na seleção)")); h.push(campo("Densidade início (hab/m)", "densIni", U.densIni)); h.push(campo("Densidade fim (hab/m)", "densFim", U.densFim));
    h.push("<h4>Seleção</h4>"); h.push(selecao());
    h.push("<h4>Vazão e concordância (informe a fonte)</h4>");
    h.push(campo("Per capita (L/hab.dia)", "o_perCapita", U.op.perCapita, "Valor unico para o inicio e o fim de plano (se os dois abaixo estiverem vazios)")); h.push(campo("Per capita inicial (opc.)", "o_perCapitaIni", U.op.perCapitaIni, "NBR 9649 A-2.5: consumo efetivo inicial; vazio = usa o per capita")); h.push(campo("Per capita final (opc.)", "o_perCapitaFim", U.op.perCapitaFim, "NBR 9649 A-2.5: consumo efetivo final; vazio = usa o per capita")); h.push(campo("Coef. de retorno", "o_retorno", U.op.retorno)); h.push(campo("K1", "o_k1", U.op.k1)); h.push(campo("K2", "o_k2", U.op.k2)); h.push(campo("K2 no início (opc.)", "o_k2Ini", U.op.k2Ini, "Se vazio, usa o K2")); h.push(campo("K3 (informativo)", "o_k3", U.op.k3, "Coeficiente da vazão mínima horária (NBR 9649 A-2.4): não entra no cálculo"));
    h.push(campo("Infiltração (L/s.km)", "o_infiltracao", U.op.infiltracao)); h.push(campo("Vazão mínima (L/s)", "o_qMin", U.op.qMin)); h.push(campo("Perda mínima no PV (m)", "o_perdaPV", U.op.perdaPV, "Queda mínima de fundo atravessando o PV")); h.push(campo("Espessura da parede (m)", "o_espParede", U.op.espParede));
    h.push(sel("Concordância dos PVs", "o_concordancia", U.op.concordancia, [["", "(informar)"], ["geratriz", "Geratriz inferior"], ["lamina", "Lâmina"], ["coroa", "Geratriz superior"]]));
    h.push("<h4>Critérios (informe a fonte)</h4>");
    h.push("<div class='ie-l'><button class='ie-bt' data-ie='preset' data-p='nbr9649' title='Preenche os campos com os valores da NBR 9649:1986 (itens 5.1.x e 5.2.x e Anexo A-8). Todos continuam editáveis. Valor conferido no texto da norma (exemplar de consulta, não licenciado à RA); conferir a edição vigente antes de assinar.'>Preencher com a NBR 9649:1986</button><button class='ie-bt' data-ie='preset' data-p='nbr14486' title='Troca a tensão trativa (0,6 Pa), o n (0,010) e o degrau pela tabela 2 da NBR 14486:2000 (PVC). Combine com o preset da NBR 9649. Valor conferido no texto da norma (exemplar de consulta, não licenciado à RA); conferir a edição vigente antes de assinar.'>Preencher com a NBR 14486:2000 (PVC)</button></div>");
    h.push(campo("Tensão trativa mín. (Pa)", "c_tauMin", U.crit.tauMin)); h.push(campo("Lâmina máxima y/D", "c_yDmax", U.crit.yDmax)); h.push(campo("Declividade mín. (m/m)", "c_declMin", U.crit.declMin)); h.push(campo("Diâmetro mín. (mm)", "c_diamMin", U.crit.diamMin)); h.push(campo("Recobrimento mín. (m)", "c_recobMin", U.crit.recobMin, "Valor geral; os dois abaixo valem para trechos marcados 'via' ou 'passeio'")); h.push(campo("Recobrimento mín. na via (m)", "c_recobMinVia", U.crit.recobMinVia, "NBR 9649 5.2.8: 0,90 m no leito da via de tráfego")); h.push(campo("Recobrimento mín. no passeio (m)", "c_recobMinPasseio", U.crit.recobMinPasseio, "NBR 9649 5.2.8: 0,65 m no passeio"));
    h.push(campo("Velocidade máx. (m/s)", "c_velMax", U.crit.velMax)); h.push(campo("Coef. veloc. crítica", "c_kVc", U.crit.kVc, "Vc = k raiz(g Rh)")); h.push(campo("y/D máx. se V > Vc", "c_yDmaxVc", U.crit.yDmaxVc)); h.push(campo("Degrau p/ tubo de queda (m)", "c_alturaQueda", U.crit.alturaQueda));
    h.push("<div class='ie-l'><label>Fonte</label><input type='text' class='ie-w' data-iec='c_fonte' value='" + esc(U.crit.fonte) + "' placeholder='NBR 9649, edição e item, ou concessionária'></div>");
    var pend = global.InfEsgotoTabelas ? global.InfEsgotoTabelas.pendenciasCriterio(criterioNum(), opcoesNum()) : []; pend.forEach(function (p) { h.push("<div class='ie-pend'>• " + esc(p) + "</div>"); });
    h.push("<h4>Vala, interferência e cena</h4>"); h.push(campo("Folga lateral total (m)", "folga", U.folga)); h.push(campo("Berço (m)", "berco", U.berco)); h.push(campo("Escorar a partir de (m)", "escoramentoAPartir", U.escoramentoAPartir, "Decisão do projetista. Vazio = 1,25 m (NBR 17015:2023 4.2.6.1; valor conferido no texto da norma, exemplar de consulta não licenciado à RA — conferir a edição vigente antes de assinar)")); h.push(sel("Tipo de escoramento (largura pela Tabela B.1)", "tipoEscoramento", U.tipoEscoramento, [["", "(largura = DN + folga)"], ["pontaletes", "Pontaletes"], ["continuo", "Contínuo e descontínuo"], ["especial", "Especial"], ["metalico", "Metálico-madeira"]]));
    h.push(campo("Prof. da rede de água (m)", "profAgua", U.profAgua, "Geratriz inferior da rede de água em relação ao terreno (vazio = usa a da obra)")); h.push(campo("Afast. vertical mín. (m)", "a_distVert", U.aud.distVert)); h.push(campo("Afast. horizontal mín. (m)", "a_distHor", U.aud.distHor)); h.push(campo("Afast. mín. do eixo (m)", "a_distEixoMin", U.aud.distEixoMin));
    h.push("<h4>Resultados e saídas</h4>");
    h.push("<button class='ie-bt pri' data-ie='calcular'>Calcular</button><button class='ie-bt' data-ie='dimensionar'>Dimensionar</button><button class='ie-bt' data-ie='auditar'>Interferências</button><button class='ie-bt' data-ie='quant'>Quantitativos</button>");
    h.push("<button class='ie-bt' data-ie='csv'>Planilha (CSV)</button><button class='ie-bt' data-ie='memorial'>Memorial</button><button class='ie-bt' data-ie='pranchas'>Pranchas (PDF)</button><button class='ie-bt' data-ie='cena3d'>Ver na cena 3D</button>");
    h.push("<h4>Rede</h4><button class='ie-bt' data-ie='exemplo'>Carregar exemplo</button><button class='ie-bt' data-ie='limpar'>Nova rede</button><button class='ie-bt' data-ie='salvar'>Salvar na obra</button>");
    e.innerHTML = h.join("");
  }
  function dicaFerr() {
    return { sel: "Clique num PV ou trecho para editar; arraste um PV para movê-lo.", pv: "Clique na planta para criar um PV (cota lida do terreno; fica sobre o eixo de rua se estiver perto).", til: "Clique na planta para um terminal de inspeção e limpeza (início de linha).", exutorio: "Clique na planta para o ponto de lançamento ou ligação à rede existente.",
      tubo: U.de ? "Clique no PV de jusante (o escoamento vai do primeiro para o segundo)." : "Clique no PV de montante (ou num ponto livre: o PV é criado)." }[U.ferr] || "";
  }
  function selecao() {
    var h = [], n = U.sel.no ? noPorId(U.sel.no) : null, t = U.sel.trecho ? trPorId(U.sel.trecho) : null;
    if (n) {
      h.push("<div><b>" + esc(n.id) + "</b> — " + esc(n.tipo) + "</div>"); h.push(campo("Cota do terreno (m)", "s_cota", n2(n.cota, 2)));
      h.push(campo("Vazão concentrada (L/s)", "s_qConc", n.qConc == null ? "" : n2(n.qConc, 2))); h.push(campo("Profundidade inicial (m)", "s_profInicial", n.profInicial == null ? "" : n2(n.profInicial, 2), "Só PV de cabeceira; vazio = pelo recobrimento mínimo")); h.push(campo("Fundo de saída fixo (m)", "s_cotaFundoSaida", n.cotaFundoSaida == null ? "" : n2(n.cotaFundoSaida, 3), "Fixa a cota do fundo (ex.: ligação em rede existente)"));
    } else if (t) {
      h.push("<div><b>" + esc(t.id) + "</b> — " + esc(t.de) + " &rarr; " + esc(t.para) + "</div>"); h.push(campo("DN (mm)", "s_diam", n2(t.diam, 0))); h.push(campo("Comprimento (m)", "s_comp", n2(t.comp, 2))); h.push(campo("Declividade (m/m)", "s_decl", n2(t.decl, 5))); h.push(campo("n de Manning", "s_n", t.n == null ? "" : n2(t.n, 4)));
      h.push(campo("Hab. início de plano", "s_popIni", t.popIni == null ? "" : n2(t.popIni, 0))); h.push(campo("Hab. fim de plano", "s_popFim", t.popFim == null ? "" : n2(t.popFim, 0)));
      h.push(sel("Material", "s_material", t.material || "", [["", "(não informado)"]].concat((global.InfEsgotoTabelas ? global.InfEsgotoTabelas.MATERIAIS : []).map(function (m) { return [m.id, m.nome]; }))));
      h.push(sel("Assentamento", "s_assentamento", t.assentamento || "", [["", "(recobrimento geral)"], ["via", "Leito da via de tráfego"], ["passeio", "Passeio"]]));
      h.push("<div><label><input type='checkbox' data-iec='s_travado'" + (t.travado ? " checked" : "") + "> travar (o dimensionamento não muda)</label></div>");
    } else h.push("<div class='ie-pend'>Nada selecionado.</div>");
    return h.join("");
  }
  var ABAS = [["planta", "Planta"], ["pvs", "PVs"], ["trechos", "Planilha"], ["perfil", "Perfil"], ["dim", "Dimensionamento"], ["interf", "Interferências"], ["qto", "Quantitativos"]];
  var MODOS = [["lamina", "Mapa: y/D"], ["tensao", "Mapa: tensão"], ["velocidade", "Mapa: velocidade"], ["profundidade", "Mapa: profundidade"]];
  function barraAbas() {
    var e = el("ie-abas"); if (!e) return;
    e.innerHTML = ABAS.map(function (a) { return "<button class='ie-bt" + (U.aba === a[0] ? " on" : "") + "' data-ie='aba' data-a='" + a[0] + "'>" + a[1] + "</button>"; }).join("") + "<span style='flex:1'></span>" +
      MODOS.map(function (a) { return "<button class='ie-bt" + (U.modo === a[0] ? " on" : "") + "' data-ie='modo' data-m='" + a[0] + "'>" + a[1] + "</button>"; }).join("");
  }
  function msg(m) { U.msg = m ? (Array.isArray(m) ? m : [m]) : []; var e = el("ie-msg"); if (e) e.textContent = U.msg.join("\n"); }
  function mudou(k, t) {
    var v = t.type === "checkbox" ? t.checked : t.value;
    if (k.indexOf("c_") === 0) { U.crit[k.slice(2)] = v; U.sujo = true; painelDepois(); desenhar(); return; }
    if (k.indexOf("o_") === 0) { U.op[k.slice(2)] = v; U.sujo = true; invalidarCalculo(); painelDepois(); return; }
    if (k.indexOf("a_") === 0) { U.aud[k.slice(2)] = v; U.sujo = true; return; }
    if (k.indexOf("s_") === 0) { aplicarSel(k.slice(2), v); return; }
    if (["material", "dn", "nManning", "pop", "densIni", "densFim", "folga", "berco", "escoramentoAPartir", "tipoEscoramento", "profAgua"].indexOf(k) >= 0) { U[k] = v; U.sujo = true; }
  }
  /* preset de norma: SO preenche (e so quando o usuario clica); tudo continua editavel; a ressalva de exemplar de consulta vai no campo Fonte e no aviso */
  function aplicarPreset(pr) {
    var T9 = global.InfEsgotoTabelas;
    Object.keys(pr.criterio).forEach(function (k) { if (k === "degrauTabela") U.crit.degrauTabela = JSON.parse(JSON.stringify(pr.criterio[k])); else if (k === "fonte") { var fa = String(U.crit.fonte || "").trim(); U.crit.fonte = fa && fa.indexOf(pr.criterio.fonte) < 0 && !/^\s*$/.test(fa) ? fa + " | " + pr.criterio.fonte : pr.criterio.fonte; } else U.crit[k] = String(pr.criterio[k]).replace(".", ","); });
    Object.keys(pr.opcoes || {}).forEach(function (k) { U.op[k] = String(pr.opcoes[k]).replace(".", ","); });
    if (pr.nManning != null) U.nManning = String(pr.nManning).replace(".", ",");
    U.sujo = true; invalidarCalculo(); painel(); toast("Critérios preenchidos pela " + pr.rotulo + " (editáveis). " + (pr.notas && pr.notas.length ? pr.notas[pr.notas.length - 1] : ""), "ok");
  }
  function invalidarCalculo() { U.res = null; U.dim = null; U.qto = null; U.interf = null; desenhar(); }
  function painelDepois() { var f = DOC().activeElement, id = f && f.getAttribute ? f.getAttribute("data-iec") : null; painel(); if (id) { var n = DOC().querySelector("#ie-esq [data-iec='" + id + "']"); if (n && n.focus) n.focus(); } }
  function aplicarSel(c, v) {
    var n = U.sel.no ? noPorId(U.sel.no) : null, t = U.sel.trecho ? trPorId(U.sel.trecho) : null, x = pnum(v), vazio = String(v).trim() === "";
    if (n) {
      if (c === "cota") { if (!fin(x)) { painel(); return; } n.cota = x; recomp(n.id); }
      else if (c === "qConc" || c === "profInicial" || c === "cotaFundoSaida") { if (vazio) delete n[c]; else if (fin(x)) n[c] = x; }
    } else if (t) {
      if (c === "material") { t.material = v; }
      else if (c === "assentamento") { if (v === "via" || v === "passeio") t.assentamento = v; else delete t.assentamento; }
      else if (c === "travado") { t.travado = !!v; }
      else if (c === "popIni" || c === "popFim" || c === "n") { if (vazio) delete t[c]; else if (fin(x)) t[c] = x; }
      else if (fin(x)) { if (c === "diam") t.diam = x; else if (c === "comp") t.comp = x; else if (c === "decl") t.decl = x; }
    }
    invalidar(); atualizar();
  }

  /* ---------------------------------------------------------- planta */
  function tamanhoCanvas() { var cv = el("ie-cv"), r = cv.getBoundingClientRect(), w = Math.max(200, Math.round(r.width)), h = Math.max(150, Math.round(r.height)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return [w, h]; }
  function aguasPlanta() { var a = redeAgua(), out = []; if (!a) return out; var ix = {}; arr(a.modelo.nos).forEach(function (n) { ix[n.id] = n; }); arr(a.modelo.trechos).forEach(function (t) { if (t.tipo === "tubo" && ix[t.de] && ix[t.para]) out.push([{ x: ix[t.de].x, z: ix[t.de].z }, { x: ix[t.para].x, z: ix[t.para].z }]); }); return out; }
  function desenhar() {
    var cv = el("ie-cv"), tab = el("ie-tab"); if (!cv) return;
    var emTab = U.aba !== "planta"; cv.style.display = emTab ? "none" : "block"; tab.style.display = emTab ? "block" : "none"; el("ie-leg").style.display = U.aba === "planta" ? "block" : "none";
    if (emTab) { tabelas(); return; }
    var wh = tamanhoCanvas(), c = cv.getContext("2d"), V = Z(); c.clearRect(0, 0, wh[0], wh[1]); c.fillStyle = "#f7f4ee"; c.fillRect(0, 0, wh[0], wh[1]);
    if (!U.m || (!arr(U.m.nos).length && !extensaoTerreno())) { c.fillStyle = "#7a6648"; c.font = "13px sans-serif"; c.textAlign = "center"; c.fillText("Escolha PV, TIL, Exutório e Trecho e clique aqui para desenhar a rede — ou carregue o exemplo.", wh[0] / 2, wh[1] / 2); legenda(); return; }
    var v = V.vista(U.m, wh[0], wh[1], 44, extensaoTerreno()); U.v = v;
    V.desenharPlano(c, U.m, U.res, v, { modo: U.modo, sel: U.sel, eixos: eixosRua(), pendente: U.mouse, de: U.de, aguas: aguasPlanta(), conflitos: U.interf ? U.interf.todos : [] });
    legenda();
  }
  function legenda() {
    var e = el("ie-leg"), V = Z(); if (!e) return;
    if (!U.res || !U.res.ok) { e.innerHTML = "<b>Sem resultado</b><div style='color:#7a6648'>Calcule a rede para ver o mapa de cores.</div>"; return; }
    var lg = V.legenda(U.res, U.modo, criterioNum()), dec = V.MODOS[U.modo].dec;
    e.innerHTML = "<b>" + esc(lg.titulo) + (lg.un ? " (" + lg.un + ")" : "") + "</b><div class='ie-rampa' style='background:linear-gradient(90deg," + lg.stops.map(function (s) { return s.cor + " " + Math.round(s.f * 100) + "%"; }).join(",") + ")'></div><div class='ie-rn'><span>" + n2(lg.min, dec) + "</span><span>" + n2((lg.min + lg.max) / 2, dec) + "</span><span>" + n2(lg.max, dec) + "</span></div>" +
      lg.marcas.map(function (q) { return "<div>critério " + esc(q.rot) + "</div>"; }).join("") + "<div style='color:#a00000'>Vermelho: trecho fora do critério informado</div><div style='color:#1e64c8'>Azul tracejado: rede de água (se houver)</div>";
  }
  function mouse(ev, tipo) {
    if (!U.aberto || !U.m || U.aba !== "planta") { if (tipo === "up") U.arr = null; return; }
    var cv = el("ie-cv"), r = cv.getBoundingClientRect(), px = ev.clientX - r.left, py = ev.clientY - r.top, V = Z(), v = U.v;
    if (tipo === "up") { if (U.arr) { var an = noPorId(U.arr.id); if (an) { recomp(an.id); invalidar(); atualizar(); } U.arr = null; } return; }
    if (ev.target !== cv && !U.arr) return;
    if (!v) { v = V.vista(U.m, cv.width, cv.height, 44, extensaoTerreno()); U.v = v; }
    var cap = V.capturar(U.m, v, px, py, { raio: 12, eixos: eixosRua() });
    if (tipo === "move") {
      if (U.arr) { var no = noPorId(U.arr.id); if (no) { no.x = Math.round(cap.x * 100) / 100; no.z = Math.round(cap.z * 100) / 100; no.cota = cotaTerreno(no.x, no.z) || no.cota; desenhar(); } }
      else if (U.ferr === "tubo" && U.de) { U.mouse = { x: cap.x, z: cap.z }; desenhar(); }
      return;
    }
    if (U.ferr === "sel") {
      if (cap.tipo === "no") { U.sel = { no: cap.noId, trecho: null }; U.arr = { id: cap.noId }; }
      else { var tid = V.trechoEm(U.m, v, px, py, 8); U.sel = { no: null, trecho: tid }; }
      painel(); desenhar();
    } else if (U.ferr === "pv" || U.ferr === "til" || U.ferr === "exutorio") {
      if (cap.tipo === "no") { U.sel = { no: cap.noId, trecho: null }; painel(); desenhar(); return; }
      var nn = novoNo(cap.x, cap.z, U.ferr); U.sel = { no: nn.id, trecho: null }; invalidar(); atualizar();
    } else if (U.ferr === "tubo") {
      var alvo = cap.tipo === "no" ? noPorId(cap.noId) : novoNo(cap.x, cap.z, "pv");
      if (!U.de) { U.de = alvo.id; U.mouse = null; invalidar(); }
      else { var a = noPorId(U.de), t = novoTrecho(a, alvo); U.de = alvo.id; U.mouse = null; if (t) U.sel = { no: null, trecho: t.id }; invalidar(); }
      atualizar();
    }
  }

  /* ---------------------------------------------------------- tabelas e abas */
  function tabela(cab, linhas, foraIdx) {
    var h = ["<table class='ie-t'><tr>" + cab.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>"];
    linhas.forEach(function (l, i) { h.push("<tr" + (foraIdx && foraIdx[i] ? " class='fora'" : "") + ">" + l.map(function (c) { return "<td>" + esc(c) + "</td>"; }).join("") + "</tr>"); });
    h.push("</table>"); return h.join("");
  }
  function tabelas() {
    var e = el("ie-tab"), h = [], r = U.res;
    if (!U.m) { e.innerHTML = "<div class='ie-pend'>Sem rede.</div>"; return; }
    function precisaCalc() { return "<div class='ie-pend'>Calcule a rede para ver esta aba.</div>"; }
    if (U.aba === "pvs") {
      if (!r) h.push(precisaCalc()); else {
        h.push("<div style='margin-bottom:6px'>Cota do terreno, cota do fundo de saída e profundidade de cada PV; degraus na chegada (tubo de queda quando passa da altura informada).</div>");
        h.push(tabela(["PV", "Tipo", "CT (m)", "CF saída (m)", "Prof. (m)", "Origem do fundo", "Chegadas e degraus (m)"], r.listaNos.map(function (n) { return [n.id, n.tipo, n2(n.cota, 3), n2(n.cotaFundoSaida, 3), n2(n.profundidade, 2), n.origem, n.degraus.map(function (d) { return d.trecho + ": " + n2(d.altura, 2) + (d.tuboQueda ? " (tubo de queda)" : ""); }).join("; ")]; })));
      }
    } else if (U.aba === "trechos") {
      if (!r) h.push(precisaCalc()); else { var p = R().planilha(r); h.push("<div style='margin-bottom:6px'>Planilha de cálculo (uma linha por trecho). Vermelho = fora do critério informado. CT = cota do terreno; CF = cota do fundo (geratriz inferior).</div>"); h.push(tabela(p.cab, p.linhas, r.listaTrechos.map(function (t) { return t.fora; }))); }
    } else if (U.aba === "perfil") {
      if (!r) h.push(precisaCalc()); else {
        var cs = R().coletores(r);
        h.push("<div class='ie-l'><label>Coletor</label><select id='ie-col' data-iec='coletor'>" + cs.map(function (c, i) { return "<option value='" + i + "'" + (i === U.coletor ? " selected" : "") + ">" + esc(c.id + ": " + c.nos[0] + " até " + c.nos[c.nos.length - 1] + (c.ramalDe ? " (ramal do " + c.ramalDe + ")" : "")) + "</option>"; }).join("") + "</select></div>");
        h.push("<canvas id='ie-cvp' width='1100' height='400' style='width:100%;max-width:1100px;border:1px solid #e2d3bd;background:#fff'></canvas>");
      }
    } else if (U.aba === "dim") {
      var d = U.dim;
      if (!d) h.push("<div class='ie-pend'>Informe os critérios e clique em Dimensionar. O programa só PROPÕE: nada muda na rede sem o botão Aplicar.</div>");
      else if (!d.ok) { h.push("<div class='ie-pend'>" + esc(d.motivo || "Não foi possível dimensionar.") + "</div>"); arr(d.pendencias).forEach(function (p) { h.push("<div class='ie-pend'>• " + esc(p) + "</div>"); }); }
      else {
        h.push("<div>" + (d.converge ? "<span class='ie-ok'>Os critérios informados foram atendidos com a série de diâmetros abaixo.</span>" : "<span style='color:#a00000'>Os critérios NÃO foram atendidos: ver os avisos e os trechos fora do critério (" + esc(d.foraCriterio.join(", ")) + ").</span>") + "</div>");
        h.push("<div style='margin:4px 0'>Série de diâmetros (editável, sem fonte de catálogo): " + esc(arr(d.serie).map(function (s) { return s.dn; }).join(", ")) + " mm. " + esc(d.fonteSerie || "") + "</div>");
        h.push(tabela(["Trecho", "DN atual", "DN proposto", "Decl. atual", "Decl. proposta", "Motivo"], arr(d.mudancas).map(function (c) { return [c.trecho, n2(c.de.diam, 0), n2(c.para.diam, 0), n2(c.de.decl, 5), n2(c.para.decl, 5), arr(c.motivos).join("; ")]; })));
        if (!arr(d.mudancas).length) h.push("<div class='ie-ok'>Nenhuma troca necessária.</div>");
        arr(d.avisos).forEach(function (p) { h.push("<div class='ie-pend'>• " + esc(p) + "</div>"); });
        if (arr(d.mudancas).length) h.push("<button class='ie-bt pri' data-ie='aplicar-dim'>Aplicar as trocas propostas</button>");
      }
    } else if (U.aba === "interf") {
      var q = U.interf;
      if (!q) h.push("<div class='ie-pend'>Clique em Interferências para cruzar o esgoto com a rede de água salva na obra e com o eixo das ruas. Os afastamentos mínimos são campos seus (com a fonte).</div>");
      else {
        h.push("<div>" + q.resumo.pares + " par(es) de tubos verificados, " + q.resumo.cruzamentos + " cruzamento(s), <b>" + q.resumo.conflitos + " conflito(s)</b>" + (q.resumo.colisoes ? " (" + q.resumo.colisoes + " colisão)" : "") + ".</div>");
        if (q.semAgua) h.push("<div class='ie-pend'>Não há rede de água salva na obra (ou falta a profundidade dela): o cruzamento com a água não foi feito.</div>");
        h.push(tabela(["Tipo", "Esgoto", "Outro", "Local (x; z)", "Folga vertical (m)", "Afast. horizontal (m)", "Situação"], q.todos.map(function (c) { return [c.tipo, c.a, c.b, c.x == null ? "—" : n2(c.x, 2) + "; " + n2(c.z, 2), c.vertical == null ? "—" : n2(c.vertical, 3), c.horizontal == null ? "—" : n2(c.horizontal, 3), c.conflito ? "CONFLITO" : "ok"]; }), q.todos.map(function (c) { return c.conflito; })));
        arr(q.eixo).forEach(function (x) { h.push("<div>Eixo " + esc(x.eixo) + ": " + esc(x.tubo) + " a " + n2(x.min, 2) + " a " + n2(x.max, 2) + " m, lado " + esc(x.lado) + (x.conflito ? " — CONFLITO" : "") + "</div>"); });
        arr(q.pendencias).forEach(function (p) { h.push("<div class='ie-pend'>• " + esc(p) + "</div>"); });
      }
    } else if (U.aba === "qto") {
      var qq = U.qto;
      if (!qq) h.push("<div class='ie-pend'>Clique em Quantitativos para levantar tubos, PVs por faixa de profundidade, vala, escoramento, reaterro e pavimento a recompor a partir do traçado calculado.</div>");
      else if (!arr(qq.itens).length) { h.push("<div class='ie-pend'>Não há itens.</div>"); arr(qq.pendencias).forEach(function (p) { h.push("<div class='ie-pend'>• " + esc(p) + "</div>"); }); }
      else {
        h.push(tabela(["Chave", "Descrição", "Un", "Quantidade", "Situação", "Código"], qq.itens.map(function (i) { return [i.chave, i.descricao, i.un, n2(i.qtd, 2), i.status || "PENDENTE", i.codigo || "—"]; })));
        arr(qq.pendencias).forEach(function (p) { h.push("<div class='ie-pend'>• " + esc(p) + "</div>"); });
        h.push("<div class='ie-pend'>Código de composição só aparece com UM candidato na base carregada; com zero ou mais de um, a linha fica PENDENTE com a quantidade. O escoramento é decisão do projetista.</div>");
      }
    }
    e.innerHTML = h.join("");
    if (U.aba === "perfil" && r) {
      var cs2 = R().coletores(r), c = cs2[Math.min(U.coletor, cs2.length - 1)], cvp = el("ie-cvp"), sc = el("ie-col");
      if (sc) sc.addEventListener("change", function () { U.coletor = Number(sc.value); tabelas(); });
      if (c && cvp) Z().desenharPerfil(cvp.getContext("2d"), cvp.width, cvp.height, R().perfil(r, c, terrenoFn(), 2), "Perfil do coletor " + c.id + " — terreno, fundo e topo do tubo, cotas dos PVs");
    }
  }

  /* ---------------------------------------------------------- acoes */
  function dadosDoc() {
    var st = estado(); sincronizar();
    return { nome: U.nome, modelo: U.m, res: U.res, criterio: criterioNum(), opcoes: opcoesNum(), terreno: terrenoFn(), S: superficie(), qto: U.qto, dim: U.dim, interf: U.interf, obra: st && st.obra ? st.obra : null, folga: pnum(U.folga), berco: pnum(U.berco) };
  }
  function acao(a, t) {
    if (a === "fechar") fechar();
    else if (a === "ferr") { U.ferr = t.getAttribute("data-f"); U.de = null; U.mouse = null; painel(); desenhar(); }
    else if (a === "aba") { U.aba = t.getAttribute("data-a"); barraAbas(); desenhar(); }
    else if (a === "modo") { U.modo = t.getAttribute("data-m"); barraAbas(); desenhar(); if (U.cena) U.cena.atualizar(U.modo, criterioNum()); }
    else if (a === "apagar") { apagarSel(); atualizar(); }
    else if (a === "cotas") { arr(U.m && U.m.nos).forEach(function (n) { n.cota = cotaTerreno(n.x, n.z) || n.cota; }); arr(U.m && U.m.nos).forEach(function (n) { recomp(n.id); }); invalidar(); msg("Cotas dos PVs relidas da superfície do terreno" + (terrenoFn() ? "." : " (não há superfície no projeto: cotas mantidas).")); atualizar(); }
    else if (a === "preset") { var T9 = global.InfEsgotoTabelas, pr = T9 && T9.preset(t.getAttribute("data-p")); if (!pr) return; aplicarPreset(pr); }
    else if (a === "calcular") calcular();
    else if (a === "dimensionar") dimensionar();
    else if (a === "aplicar-dim") aplicarDim();
    else if (a === "auditar") auditar();
    else if (a === "quant") quantitativos();
    else if (a === "csv") { if (!U.res && !calcular()) return; baixar((U.nome || "esgoto") + "-planilha.csv", R().csv(U.res), "text/csv;charset=utf-8"); toast("Planilha de cálculo baixada (CSV)."); }
    else if (a === "memorial") memorial();
    else if (a === "pranchas") pranchas();
    else if (a === "cena3d") { if (U.cena) desligar3d(); else ligar3d(); }
    else if (a === "exemplo") { U.m = exemplo(); U.nome = "Rede de exemplo"; U.sel = { no: null, trecho: null }; invalidar(); msg(["Exemplo carregado: 8 PVs e 7 trechos em grade, com população de exemplo (não é de norma nem de concessionária).", "Informe o n de Manning, os coeficientes e os critérios, calcule e dimensione."]); atualizar(); }
    else if (a === "limpar") { U.m = modeloVazio(); U.sel = { no: null, trecho: null }; U.de = null; invalidar(); msg("Rede nova."); atualizar(); }
    else if (a === "salvar") salvar();
  }
  function dimensionar() {
    var D = global.InfEsgotoDim; if (!D) { msg("O módulo de dimensionamento não carregou."); return; }
    sincronizar(); U.dim = D.dimensionar(clone(U.m), criterioNum(), {}); U.aba = "dim"; barraAbas(); desenhar();
    msg(U.dim.ok ? "Proposta pronta: confira a aba Dimensionamento e aplique se concordar." : (U.dim.motivo || "Sem proposta."));
  }
  function aplicarDim() {
    var d = U.dim; if (!d || !d.ok) return;
    arr(d.mudancas).forEach(function (c) { var t = trPorId(c.trecho); if (t) { t.diam = c.para.diam; t.decl = c.para.decl; } });
    invalidar(); msg("Trocas aplicadas. Calculando a rede com os novos diâmetros e declividades."); U.aba = "planta"; barraAbas(); calcular();
  }
  function auditar() {
    var A = global.InfEsgotoAud; if (!A) { msg("O módulo do auditor não carregou."); return; }
    if (!U.res && !calcular()) return;
    var ag = redeAgua(), pa = pnum(U.profAgua), prof = fin(pa) ? pa : (ag ? ag.prof : NaN), esp = pnum(U.op.espParede) || 0, A1 = A.tubulacoesEsgoto(U.res, U.m.nos, { espParede: esp }), B1 = ag && fin(Number(prof)) ? A.tubulacoesAgua(ag.modelo, Number(prof), {}) : [];
    var eix = eixosRua().map(function (p, i) { return { id: "E" + (i + 1), pol: p }; });
    var q = A.auditar(A1, B1, numeros(U.aud, AUD), { eixos: eix }); q.semAgua = !B1.length; U.interf = q; U.aba = "interf"; barraAbas(); desenhar();
    msg([q.resumo.conflitos + " conflito(s) em " + q.resumo.pares + " par(es) de tubos."].concat(arr(q.pendencias)));
  }
  function baseAnalitica() { var A = global.Analitico; if (!A || !A.carregado || !A._porCodigo) return null; return Object.keys(A._porCodigo).map(function (k) { return A._porCodigo[k]; }); }
  function quantitativos() {
    var Q = global.InfEsgotoQto; if (!Q) { msg("O módulo de quantitativos não carregou."); return; }
    if (!U.res && !calcular()) return;
    var q = Q.quantitativos(U.res, U.m.nos, { terreno: terrenoFn(), folga: pnum(U.folga), berco: pnum(U.berco), escoramentoAPartir: pnum(U.escoramentoAPartir), tipoEscoramento: U.tipoEscoramento || null, espParede: pnum(U.op.espParede) || 0 });
    var base = baseAnalitica(); if (q && arr(q.itens).length && base && Q.candidatar) Q.candidatar(q.itens, base);
    else if (q) q.pendencias = arr(q.pendencias).concat(["Base de composições não carregada: todas as linhas ficam PENDENTES, com a quantidade."]);
    U.qto = q; U.aba = "qto"; barraAbas(); desenhar(); msg(q && arr(q.itens).length ? arr(q.itens).length + " item(ns) levantados do traçado." : "Sem itens.");
  }
  function memorial() {
    if (!U.res && !calcular()) return; var M = global.InfEsgotoMemorial; if (!M) { msg("O módulo do memorial não carregou."); return; }
    if (!U.qto) quantitativos();
    var d = dadosDoc(), r = M.gerar(d, { obra: d.obra || {} });
    if (!r.ok) { msg(r.motivo || "Memorial não gerado."); return; }
    try { var w = global.open("", "_blank"); if (w) { w.document.write(r.html); w.document.close(); } else baixar("memorial-esgoto.html", r.html, "text/html;charset=utf-8"); } catch (e) { baixar("memorial-esgoto.html", r.html, "text/html;charset=utf-8"); }
    msg(["Memorial gerado."].concat(arr(r.pendencias).map(function (p) { return "Pendência: " + p; })));
  }
  function pranchas() {
    if (!U.res && !calcular()) return; var P = global.InfEsgotoPranchas, PDF = global.SvgPdf; if (!P) { msg("O módulo das pranchas não carregou."); return; }
    if (!U.qto) quantitativos();
    var d = dadosDoc(), st = estado(), r = P.gerar(d, { obra: st && st.obra && st.obra.nome ? st.obra.nome : "", empresa: "RA Engenharia" });
    if (!r.ok) { msg(arr(r.avisos).length ? r.avisos : "Pranchas não geradas."); return; }
    if (!PDF) { msg("O gerador de PDF não carregou."); return; }
    baixar("pranchas-esgoto.pdf", PDF.pdf(r.folhas.map(function (f) { return f.svg; }), { titulo: "Rede de esgoto" }), "application/pdf"); msg(["Pranchas geradas: " + r.folhas.length + " folha(s)."].concat(arr(r.avisos)));
  }

  /* ---------------------------------------------------------- cena 3D do BIM */
  function faixa() {
    var f = el("inf-esgoto-cena");
    if (!f) {
      f = DOC().createElement("div"); f.id = "inf-esgoto-cena"; DOC().body.appendChild(f);
      f.addEventListener("click", function (e) { var t = e.target; while (t && t !== f && !(t.getAttribute && t.getAttribute("data-ie3"))) t = t.parentNode; if (t && t !== f) acao3d(t.getAttribute("data-ie3")); });
    }
    return f;
  }
  function barraFaixa() {
    var f = faixa(), lg = U.res ? Z().legenda(U.res, U.modo, criterioNum()) : null, dec = Z().MODOS[U.modo].dec;
    f.innerHTML = "<b>Esgoto na cena 3D</b><button data-ie3='modo'>" + esc(MODOS.filter(function (m) { return m[0] === U.modo; })[0][1]) + "</button><button data-ie3='raiox' title='Mostra o tubo enterrado por dentro do terreno'>Raio-X: " + (U.raioX !== false ? "ligado" : "desligado") + "</button>" +
      (lg ? "<span>" + n2(lg.min, dec) + " <span style='display:inline-block;width:120px;height:9px;vertical-align:middle;border:1px solid #888;background:linear-gradient(90deg," + lg.stops.map(function (s) { return s.cor + " " + Math.round(s.f * 100) + "%"; }).join(",") + ")'></span> " + n2(lg.max, dec) + "</span>" : "") + (global.InfCenaSolidos ? global.InfCenaSolidos.botoesHtml("ie3", U) : "") + "<button data-ie3='janela'>Voltar à janela</button><button data-ie3='desligar'>Desligar</button>";
  }
  function acao3d(a) {
    if (global.InfCenaSolidos && global.InfCenaSolidos.acaoUI(a, U, { religar: function () { desligar3d(true); ligar3d(); }, redesenhar: barraFaixa, trecho: function () { return U.sel && U.sel.trecho != null ? U.sel.trecho : (U.res && U.res.listaTrechos[0] ? U.res.listaTrechos[0].id : null); }, terreno: terrenoFn, msg: msg })) return;
    if (a === "modo") { var i = MODOS.map(function (m) { return m[0]; }).indexOf(U.modo); U.modo = MODOS[(i + 1) % MODOS.length][0]; barraFaixa(); if (U.cena) U.cena.atualizar(U.modo, criterioNum()); }
    else if (a === "raiox") { U.raioX = U.raioX === false; if (U.cena) U.cena.raioX(U.raioX); barraFaixa(); }
    else if (a === "janela") { desligar3d(true); var e = el("inf-esgoto"); if (e) e.style.display = "flex"; U.aberto = true; atualizar(); }
    else if (a === "desligar") desligar3d();
  }
  function ligar3d() { if (global.InfJanela) global.InfJanela.voltar(RAIZ);   /* a cena 3D usa o documento principal */
    var b = B(), c = b && b.cenaApresentacao ? b.cenaApresentacao() : null;
    if (!U.res && !calcular()) return false;
    if (!c) { msg("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
    var r = Z().cena3d(c, U.m, U.res, { exag: 6, raioX: U.raioX !== false, esquematico: U.esquematico === true, criarPV: global.InfFamilias && global.InfFamilias.criarPV ? global.InfFamilias.criarPV : null }); if (!r.ok) { msg(r.motivo); return false; }
    U.cena = r; r.atualizar(U.modo, criterioNum()); try { if (b.desenharSempre) b.desenharSempre(true); } catch (e) {}
    var e2 = el("inf-esgoto"); if (e2) e2.style.display = "none"; barraFaixa(); faixa().style.display = "flex"; return true;
  }
  function desligar3d(manterJanela) {
    var f = el("inf-esgoto-cena"); if (f) f.style.display = "none";
    if (U.cena) { try { U.cena.destruir(); } catch (e) {} U.cena = null; try { var b = B(); if (b && b.desenharSempre) b.desenharSempre(false); } catch (e2) {} }
    if (!manterJanela) { U.aberto = true; var e = el("inf-esgoto"); if (e) { e.style.display = "flex"; atualizar(); } }
  }

  /* ---------------------------------------------------------- abrir e fechar */
  function atualizar() { if (!U.aberto) return; montar(); painel(); barraAbas(); desenhar(); var e = el("ie-msg"); if (e) e.textContent = U.msg.join("\n"); }
  function abrir() {
    if (RAIZ && global.InfJanela && global.InfJanela.destacada(RAIZ)) { try { RAIZ.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }   /* já está na janela separada */
    if (!DOC() || !R() || !Z()) return false;
    if (!U.m) { if (!carregarDaObra()) U.m = modeloVazio(); }
    U.aberto = true; montar(); el("inf-esgoto").style.display = "flex";
    try { if (global.InfJanela) global.InfJanela.adotar(el("inf-esgoto"), { tipo: "inf-esgoto", aoFechar: fechar, aoRedimensionar: desenhar }); } catch (eJan) {}
    atualizar(); global.setTimeout(atualizar, 60); return true;
  }
  function fechar() { if (global.InfJanela) global.InfJanela.voltar(RAIZ); if (U.sujo && U.m && arr(U.m.nos).length) { try { salvar(); } catch (e) {} } desligar3d(true); U.aberto = false; var e = el("inf-esgoto"); if (e) e.style.display = "none"; }

  var InfEsgotoUI = {
    ativo: previa, abrir: abrir, fechar: fechar, atualizar: atualizar, calcular: calcular, _U: U, _dados: dadosDoc, _terreno: terrenoFn, _exemplo: exemplo, _acao: acao, _salvar: salvar, _carregar: carregarDaObra,
    carregarModelo: function (m, nome) { U.m = clone(m); U.nome = nome || U.nome; var c = U.m.criterio || {}, p = U.m.opcoes || {}; CRIT.forEach(function (k) { U.crit[k] = c[k] == null ? "" : String(c[k]).replace(".", ","); }); U.crit.fonte = c.fonte || ""; U.crit.degrauTabela = c.degrauTabela || null; OPC.forEach(function (k) { U.op[k] = p[k] == null ? "" : String(p[k]).replace(".", ","); }); U.op.concordancia = p.concordancia || ""; invalidar(); atualizar(); return true; },
    configurar: function (o) { Object.keys(o || {}).forEach(function (k) { if (k === "crit" || k === "op" || k === "aud") Object.keys(o[k]).forEach(function (j) { U[k][j] = String(o[k][j]); }); else U[k] = o[k]; }); U.sujo = true; atualizar(); },
    aba: function (a) { U.aba = a; barraAbas(); desenhar(); }, modo: function (m) { U.modo = m; barraAbas(); desenhar(); }, cena3d: function (on) { return on === false ? (desligar3d(), true) : ligar3d(); },
    registrar: function (reg) {
      var Rb = global.BimRibbon;
      if (!previa() || !Rb || !R() || !reg) return false;
      Rb.acrescentar("massa-terreno", "Massa e terreno", "Esgoto", [
        { id: "inf-esgoto-abrir", rotulo: "Rede de\nesgoto", icone: "planta", grande: true, dica: "Desenhe a rede coletora de esgoto por gravidade (PVs, TILs e trechos, no sentido do escoamento) sobre o terreno, calcule a lâmina, a velocidade e a tensão trativa de cada trecho com os critérios que você informar, veja o mapa na planta e na cena 3D, dimensione declividade e diâmetro, audite as interferências com a rede de água, levante os quantitativos e gere planilha, memorial, perfis e pranchas." }
      ], "anotar");
      reg["inf-esgoto-abrir"] = function () { abrir(); return true; };
      return true;
    }
  };
  global.InfEsgotoUI = InfEsgotoUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfEsgotoUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
