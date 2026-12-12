/* =====================================================================
 * inftanqueui.js - TANQUE ESCAVADO / LAGO (INF-TANQUE, NativBIM Infra; previa `?previa=visual,modelador`). JANELA + CENA 3D.
 *   Desenha o tanque sobre o terreno medido da obra (retangulo em dois cliques ou poligono convexo), recebe os parametros (todos VAZIOS: criterio sem fonte = "pendente"),
 *   mostra volumes (corte, aterro, agua), a curva cota x area x volume, os testes de agua (encher, chuva, extravasor, balanco mensal), o memorial e as pranchas.
 *   Motores: js/inftanque.js (geometria, volumes, testes), js/inftanquememorial.js, js/inftanquepranchas.js. Salva como op `infTanque` (protegida pelo js/infops.js).
 *   Os numeros que a tela OFERECE (faixas da Embrapa) so entram quando o usuario clica; cada um traz documento e pagina.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* JANELA SEPARADA (js/infjanela.js): o nó raiz pode estar em OUTRO documento (2º monitor). Nada aqui busca por global.document: DOC() é o documento do próprio nó,
     e mousemove/mouseup/resize passam por OUVIR, que liga o mesmo ouvinte também à janela nova. ⚠ Voltar a usar global.document quebra o canvas na janela separada. */
  var RAIZ = null;
  function DOC() { return (RAIZ && RAIZ.ownerDocument) || global.document; }
  function OUVIR(ev, fn) { if (global.InfJanela) global.InfJanela.ouvir("inf-tanque", ev, fn); else global.addEventListener(ev, fn); }
  function IT() { return global.InfTanque || null; }
  function B() { return global.BIM || null; }
  function AUT() { return global.InfTanqueAuto || null; }
  function COT() { return global.InfTanqueCotas || null; }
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
  function r2(v) { return Math.round(v * 100) / 100; }

  var CAMPOS_P = ["cotaFundo", "cotaNA", "profMax", "declFundo", "dirFundo", "taludeInt", "taludeExt", "crista", "bordaLivre", "fonteCriterio", "fh", "espessuraVegetal", "revTipo", "revAbr", "revEsp"];
  var CAMPOS_R = ["cx", "cz", "comp", "larg", "giro"];
  var CAMPOS_ENC = ["Q", "perdas"];
  var CAMPOS_CH = ["fonte", "K", "a", "b", "c", "Tr", "duracaoMin", "passoMin", "mmh", "n", "cn", "dx", "tFimMin"];
  var CAMPOS_EX = ["Q", "areaHa", "C", "CN", "tc", "cargaMax", "cotaSoleira", "L", "cotaTubo", "Cw"];
  var CAMPOS_BAL = ["evap", "chuva", "infilt", "abast"];
  function vazio(l, v) { var o = {}; l.forEach(function (k) { o[k] = v && v[k] != null ? v[k] : ""; }); return o; }

  var U = {
    aberto: false, id: "tanque1", nome: "Tanque escavado", aba: "planta", ferr: "ret", cont: { tipo: "retangulo", pts: [] }, r: vazio(CAMPOS_R), p: vazio(CAMPOS_P, { revAbr: "fundo-talude-total" }), grade: { on: false, passo: "10" }, linha: null, linha0: null, solo: "", veiculo: false, orig: {}, auto: false, ajuda: "",
    enc: vazio(CAMPOS_ENC), ch: vazio(CAMPOS_CH, { dx: "1" }), ex: vazio(CAMPOS_EX), bal: vazio(CAMPOS_BAL), poli: [], quina: null, mouse: null, dreno: null,
    alertas: [], res: null, encR: null, chR: null, exR: null, balR: null, v: null, msg: [], cena: null, sujo: false, memorial: "", folhas: null, raioX: true, nivel3d: null
  };

  /* ---------------------------------------------------------- terreno */
  function superficie() { var st = estado(), BT = global.BimTerreno; try { var t = st && st.terreno; if (t && arr(t.topos).length && BT && BT.superficieDe) { var S = BT.superficieDe(st, t.topos[0].id); return S && S.ok ? S : null; } } catch (e) {} return null; }
  function terrenoFn() { var S = superficie(), BT = global.BimTerreno; if (S && BT && BT.cota) return function (x, z) { var y = BT.cota(S, x, z); return y == null || !isFinite(y) ? null : y; }; return null; }
  function extensaoTerreno() { var S = superficie(), x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; if (!S) return null; arr(S.P).forEach(function (q) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < z0) z0 = q[1]; if (q[1] > z1) z1 = q[1]; }); return isFinite(x0) ? [x0, z0, x1, z1] : null; }
  function opsDe(nome, apagar) { var b = B(), o = []; try { o = b && b.editarOps ? b.editarOps() : []; } catch (e) {} var E = {}, ap = {}; arr(o).forEach(function (x) { if (x.op === nome && x.id != null) E[x.id] = x; else if (x.op === apagar && x.alvo != null) ap[x.alvo] = 1; }); return Object.keys(E).filter(function (k) { return !ap[k]; }).map(function (k) { return E[k]; }); }

  /* ---------------------------------------------------------- parametros e calculo */
  function numeros(src, chaves) { var c = {}; chaves.forEach(function (k) { var v = pnum(src[k]); if (fin(v)) c[k] = v; }); return c; }
  function rectNum() { return numeros(U.r, CAMPOS_R); }
  function contornoPts() {
    var T = IT(); if (!T) return null;
    if (U.cont.tipo === "retangulo") { var c = rectNum(); c.giro = c.giro || 0; var P = T.retanguloPontos(c); return P; }
    return U.cont.pts.length >= 3 ? U.cont.pts : null;
  }
  function parametros() {
    var p = numeros(U.p, ["cotaFundo", "cotaNA", "profMax", "declFundo", "dirFundo", "taludeInt", "taludeExt", "crista", "bordaLivre", "fh", "espessuraVegetal"]);
    if (U.cont.tipo === "retangulo") { var c = rectNum(); c.tipo = "retangulo"; if (c.giro == null) c.giro = 0; p.contorno = c; } else p.contorno = { tipo: "poligono", pts: clone(U.cont.pts) };
    p.fonteCriterio = U.p.fonteCriterio; p.origemCriterios = clone(U.orig);   /* origem de cada critério (auto Embrapa, premissa RA, editado): o memorial lista */
    if (U.p.revTipo.trim() && !/^sem revestimento/i.test(U.p.revTipo.trim())) {   /* "sem revestimento (solo compactado)" é a premissa de piscicultura: não gera quantitativo de revestimento */ p.revestimento = { tipo: U.p.revTipo.trim(), abrangencia: U.p.revAbr }; var e = pnum(U.p.revEsp); if (fin(e)) p.revestimento.espessura = e; }
    return p;
  }
  function invalidar() { U.alertas = []; U.res = null; U.encR = null; U.chR = null; U.exR = null; U.balR = null; U.memorial = ""; U.folhas = null; U.sujo = true; if (U.cena) desligar3d(true); }
  function msg(m) { U.msg = m ? (Array.isArray(m) ? m : [m]) : []; var e = el("it-msg"); if (e) e.textContent = U.msg.join("\n"); }
  function calcular() {
    var T = IT(), S = superficie();
    if (!T) { msg("O motor do tanque não carregou."); return false; }
    if (!S) { msg("Não há terreno medido na obra: crie a superfície (aba Massa e terreno) antes de calcular o tanque."); return false; }
    var r = T.calcular(S, parametros(), { passosCurva: 24 });
    U.res = r; U.encR = null; U.chR = null; U.exR = null; U.balR = null; U.memorial = ""; U.folhas = null; U.alertas = [];
    if (r.ok && AUT()) {   /* coerência com o terreno: fundo acima do terreno natural e dique alto demais (entram nos avisos do resultado e do memorial) */
      try { var sg = AUT().sugestaoFundo(entradaAuto()); U.alertas = AUT().alertas(r.g, terrenoFn(), r.alturas && r.alturas.aterroMax, sg); } catch (eAl) { U.alertas = []; }
      r.avisos = U.alertas.concat(arr(r.avisos));
    }
    if (!r.ok) { msg([r.motivo].concat(arr(r.pendencias).filter(function (p) { return p !== r.motivo; }))); atualizar(); return false; }
    msg([].concat(U.alertas, ["Tanque calculado: escavação " + n2(r.volumes.escavacao, 1) + " m³, aterro " + n2(r.volumes.aterro, 1) + " m³, volume d'água no NA " + n2(r.agua.volume, 1) + " m³."], arr(r.avisos).filter(function (q) { return U.alertas.indexOf(q) < 0; }), arr(r.pendencias).map(function (p) { return "Pendência: " + p; })));
    atualizar(); return true;
  }
  function precisaRes() { if (U.res && U.res.ok) return true; return calcular(); }
  function idfNum() { var i = numeros(U.ch, ["K", "a", "b", "c"]); i.fonte = U.ch.fonte; return i; }
  function exvParam() { var e = numeros(U.ex, ["L", "cotaSoleira", "Cw"]); return e; }
  function encher() { if (!precisaRes()) return; var T = IT(); U.encR = T.encher(U.res, pnum(U.enc.Q), pnum(U.enc.perdas)); msg(U.encR.ok ? (U.encR.enche ? "Tempo de enchimento: " + n2(U.encR.horas, 1) + " h (" + n2(U.encR.dias, 2) + " dia(s))." : U.encR.aviso) : U.encR.motivo); atualizar(); }
  function simularChuva() {
    if (!precisaRes()) return; var T = IT(), S = superficie(); msg("Simulando a chuva sobre a superfície escavada (INF-H1)... pode levar alguns segundos."); U.chR = { rodando: true };
    atualizar();
    global.setTimeout(function () {
      var p = { chuva: { fonte: U.ch.fonte, duracaoMin: pnum(U.ch.duracaoMin), passoMin: pnum(U.ch.passoMin), Tr: pnum(U.ch.Tr), idf: idfNum() }, material: { n: pnum(U.ch.n), cn: pnum(U.ch.cn) }, dx: pnum(U.ch.dx) || 1, extravasor: exvParam() };
      var mm = pnum(U.ch.mmh); if (fin(mm) && mm > 0) p.chuva.mmh = mm;
      var tf = pnum(U.ch.tFimMin); if (fin(tf) && tf > 0) p.tFimMin = tf;
      try { U.chR = T.chuva(S, U.res, p); } catch (e) { U.chR = { ok: false, motivo: "A simulação falhou: " + e.message, pendencias: [] }; }
      U.sujo = true;
      msg(U.chR.ok ? ["Chuva simulada: extravasou " + n2(U.chR.extravasado, 1) + " m³, nível máximo " + n2(U.chR.nivelMax, 2) + " m" + (U.chR.passaDaCrista ? " (TRANSBORDA)" : "") + "."].concat(arr(U.chR.avisos)) : [U.chR.motivo].concat(arr(U.chR.pendencias).filter(function (q) { return q !== U.chR.motivo; })));
      atualizar();
    }, 40);
  }
  function dimExtravasor() {
    if (!precisaRes()) return; var T = IT(), e = numeros(U.ex, ["Q", "cargaMax", "cotaSoleira", "L", "cotaTubo", "Cw"]), a = numeros(U.ex, ["areaHa", "C", "CN", "tc"]);
    if (a.areaHa > 0) e.bacia = a; e.idf = idfNum(); e.Tr = pnum(U.ch.Tr); e.metodo = "auto";
    U.exR = T.extravasor(U.res, e); U.sujo = true; msg(U.exR.ok ? ["Extravasor: vazão de pico " + n2(U.exR.Q, 3) + " m³/s" + (U.exR.vertedorDimensionado ? "; largura mínima do vertedor " + n2(U.exR.vertedorDimensionado.L, 2) + " m." : ".")].concat(arr(U.exR.avisos)) : [U.exR.motivo].concat(arr(U.exR.pendencias).filter(function (q) { return q !== U.exR.motivo; }))); atualizar();
  }
  function listaMes(s) { return txt(s).split(/[;\s]+/).filter(function (q) { return q !== ""; }).map(pnum); }
  function balanco() {
    if (!precisaRes()) return; var T = IT();
    U.balR = T.balancoMensal(U.res, { evapMm: listaMes(U.bal.evap), chuvaMm: listaMes(U.bal.chuva), infiltMmDia: pnum(U.bal.infilt), abastLps: pnum(U.bal.abast) }); U.sujo = true;
    msg(U.balR.ok ? ["Balanço mensal calculado (área do espelho constante no NA)."].concat(arr(U.balR.avisos)) : [U.balR.motivo].concat(arr(U.balR.pendencias).filter(function (q) { return q !== U.balR.motivo; }))); atualizar();
  }

  /* ---------------------------------------------------------- documentos */
  function dadosDoc() { var st = estado(); return { nome: U.nome, res: U.res, S: superficie(), par: parametros(), encher: U.encR && U.encR.ok ? U.encR : null, chuva: U.chR && U.chR.ok ? U.chR : null, extravasor: U.exR && U.exR.ok ? U.exR : null, balanco: U.balR && U.balR.ok ? U.balR : null, obra: st && st.obra ? st.obra : null }; }
  function baixar(nome, dados, tipo) {
    try { var blob = new global.Blob([dados], { type: tipo || "text/plain;charset=utf-8" }), a = DOC().createElement("a"); a.href = global.URL.createObjectURL(blob); a.download = nome; DOC().body.appendChild(a); a.click(); global.setTimeout(function () { try { DOC().body.removeChild(a); global.URL.revokeObjectURL(a.href); } catch (e) {} }, 500); return true; } catch (e) { return false; }
  }
  function memorial(abrirJanela) {
    if (!precisaRes()) return; var M = global.InfTanqueMemorial; if (!M) { msg("O módulo do memorial não carregou."); return; }
    var d = dadosDoc(), r = M.gerar(d, { obra: d.obra || {} });
    if (!r.ok) { msg(r.motivo || "Memorial não gerado."); return; }
    U.memorial = r.html; U.pendMemorial = arr(r.pendencias);
    if (abrirJanela) { try { var w = global.open("", "_blank"); if (w) { w.document.write(r.html); w.document.close(); } else baixar("memorial-tanque.html", r.html, "text/html;charset=utf-8"); } catch (e) { baixar("memorial-tanque.html", r.html, "text/html;charset=utf-8"); } }
    msg(["Memorial gerado (" + U.pendMemorial.length + " pendência(s) declarada(s))."]); atualizar();
  }
  function pranchas() {
    if (!precisaRes()) return; var P = global.InfTanquePranchas, PDF = global.SvgPdf; if (!P) { msg("O módulo das pranchas não carregou."); return; }
    var d = dadosDoc(), st = estado(), r = P.gerar(d, { obra: st && st.obra && st.obra.nome ? st.obra.nome : "", empresa: "RA Engenharia" });
    if (!r.ok) { msg(arr(r.avisos).length ? r.avisos : "Pranchas não geradas."); return; }
    U.folhas = r.folhas;
    if (!PDF) { msg("O gerador de PDF não carregou."); return; }
    baixar("pranchas-tanque.pdf", PDF.pdf(r.folhas.map(function (f) { return f.svg; }), { titulo: "Tanque escavado" }), "application/pdf"); msg(["Pranchas geradas: " + r.folhas.length + " folha(s)."].concat(arr(r.avisos)));
  }

  /* ---------------------------------------------------------- persistencia (op infTanque) */
  function salvar() {
    var b = B(), op = { op: "infTanque", id: U.id, nome: U.nome, cont: clone(U.cont), r: clone(U.r), p: clone(U.p), solo: U.solo, veiculo: U.veiculo, orig: clone(U.orig), auto: U.auto, dreno: U.dreno, enc: clone(U.enc), ch: clone(U.ch), ex: clone(U.ex), bal: clone(U.bal) };
    try { if (b && b.instOp) { b.instOp(op); U.sujo = false; toast("Tanque salvo na obra."); return true; } } catch (e) { msg("Não foi possível salvar: " + e.message); return false; }
    msg("O projeto não está aberto: o tanque não foi salvo na obra."); return false;
  }
  function carregarDaObra() {
    var L = opsDe("infTanque", "infTanqueApagar"), o = L.filter(function (x) { return x.id === U.id; })[0] || L[L.length - 1]; if (!o) return false;
    U.id = o.id; U.nome = o.nome || U.nome; U.cont = o.cont ? clone(o.cont) : U.cont; U.r = vazio(CAMPOS_R, o.r); U.p = vazio(CAMPOS_P, o.p); U.solo = o.solo != null ? o.solo : U.solo; U.veiculo = o.veiculo === true; U.orig = o.orig ? clone(o.orig) : {}; U.auto = o.auto === true; U.dreno = o.dreno || null;
    U.enc = vazio(CAMPOS_ENC, o.enc); U.ch = vazio(CAMPOS_CH, o.ch); U.ex = vazio(CAMPOS_EX, o.ex); U.bal = vazio(CAMPOS_BAL, o.bal); return true;
  }

  /* ---------------------------------------------------------- janela */
  function css() {
    if (el("inf-tanque-css")) return;
    var st = DOC().createElement("style"); st.id = "inf-tanque-css";
    st.textContent =
      "#inf-tanque{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1380px,calc(100vw - 20px));height:min(830px,calc(100vh - 56px));background:#fff;color:#1c2733;border:1px solid #7fa0c4;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
      "#inf-tanque .it-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#0f5a73,#1f8aa6);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-tanque .it-topo span{flex:1}#inf-tanque .it-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      "#inf-tanque .it-corpo{flex:1;display:flex;min-height:0}#inf-tanque .it-esq{width:350px;border-right:1px solid #cfe1e8;overflow:auto;padding:8px 12px 14px;background:#f3f9fb}#inf-tanque .it-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
      "#inf-tanque h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#1d6b82}" +
      "#inf-tanque select,#inf-tanque input[type=text],#inf-tanque textarea{font:inherit;padding:2px 4px;border:1px solid #92b7c4;border-radius:4px;background:#fff;color:#1c2733;box-sizing:border-box}" +
      "#inf-tanque .it-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-tanque .it-l label{width:150px;color:#2f5260;flex:none;font-size:12px}#inf-tanque .it-l input[type=text]{width:80px}#inf-tanque .it-l input.it-w{flex:1;width:auto}" +
      "#inf-tanque .it-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #84aebd;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#16313c}#inf-tanque .it-bt:hover{background:#e1f0f5}#inf-tanque .it-bt.on{background:#0f5a73;color:#fff;border-color:#0f5a73}#inf-tanque .it-bt.pri{background:#0f6b3a;color:#fff;border-color:#0f6b3a}" +
      "#inf-tanque .it-abas{display:flex;gap:4px;padding:7px 10px;border-bottom:1px solid #cfe1e8;flex-wrap:wrap;background:#fbfeff}" +
      "#inf-tanque .it-vista{flex:1;min-height:0;position:relative;background:#f4f8fa;overflow:hidden}#inf-tanque canvas.it-cv{position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair}#inf-tanque .it-tab{position:absolute;left:0;top:0;right:0;bottom:0;overflow:auto;padding:8px 12px;background:#fff}" +
      "#inf-tanque .it-leg{position:absolute;right:10px;top:10px;background:rgba(255,255,255,.94);border:1px solid #92b7c4;border-radius:8px;padding:6px 10px;min-width:210px;font-size:11px}" +
      "#inf-tanque table.it-t{border-collapse:collapse;font-size:12px}#inf-tanque table.it-t td,#inf-tanque table.it-t th{border-bottom:1px solid #d6e5ea;padding:2px 7px;text-align:right;white-space:nowrap}#inf-tanque table.it-t th{background:#e2eef2;position:sticky;top:0}#inf-tanque table.it-t td:first-child,#inf-tanque table.it-t th:first-child{text-align:left}" +
      "#inf-tanque .it-msg{padding:6px 12px;border-top:1px solid #cfe1e8;min-height:34px;max-height:92px;overflow:auto;font-size:12px;color:#16313c;white-space:pre-wrap}#inf-tanque .it-pend{color:#8a4b00;font-size:12px;margin:2px 0}#inf-tanque .it-ok{color:#1d6b32}#inf-tanque .it-ruim{color:#a00000;font-weight:600}#inf-tanque .it-dica{color:#2f5260;font-size:11px;margin:2px 0 4px}" +
      "#inf-tanque .it-grande{display:block;width:100%;margin:6px 0;padding:9px 10px;font-size:14px;font-weight:600}#inf-tanque .it-veic{font-size:12px;color:#2f5260}#inf-tanque .it-veic input{margin:0}" +
      "#inf-tanque .it-q{flex:none;width:20px;height:20px;border-radius:50%;border:1px solid #1d6b82;background:#fff;color:#1d6b82;font:700 12px/1 'Segoe UI',Arial,sans-serif;cursor:pointer;padding:0}#inf-tanque .it-q:hover{background:#1d6b82;color:#fff}" +
      "#inf-tanque input.it-v-auto{background:#e8f5ec}#inf-tanque input.it-v-premissa{background:#fff3d1}#inf-tanque input.it-v-editado{background:#e6ecfa}" +
      "#inf-tanque .it-selo{margin:-1px 0 5px 0;font-size:10.5px;line-height:1.25;color:#47606b}#inf-tanque .it-selo b{display:inline-block;white-space:nowrap;padding:0 6px;border-radius:8px;color:#fff;background:#2e7d4f;font-weight:600}#inf-tanque .it-s-premissa b{background:#b36b00}#inf-tanque .it-s-editado b{background:#3c5aa6}" +
      "#inf-tanque .it-aj{margin:4px 0 8px;padding:6px 8px;border:1px solid #92b7c4;border-radius:6px;background:#fff;font-size:11.5px}#inf-tanque .it-aj p{margin:3px 0}#inf-tanque .it-aj svg{display:block;max-width:100%;height:auto;margin-bottom:4px}" +
      "#inf-tanque .it-cota{position:absolute;left:10px;bottom:10px;background:rgba(255,255,255,.94);border:1px solid #92b7c4;border-radius:8px;padding:4px 9px;font-size:12px;color:#16313c;pointer-events:none}#inf-tanque .it-dica-cur{position:absolute;display:none;pointer-events:none;background:#16313c;color:#fff;border-radius:4px;padding:2px 7px;font-size:12px;white-space:nowrap;z-index:5;box-shadow:0 2px 6px rgba(0,0,0,.3)}#inf-tanque .it-sug{margin:-1px 0 6px 0;font-size:11px;line-height:1.3;color:#16313c;background:#eef6f9;border:1px solid #cfe1e8;border-radius:5px;padding:3px 6px}#inf-tanque .it-alerta{margin:6px 0;padding:6px 8px;border:2px solid #b00020;background:#fdecee;color:#7a0016;border-radius:6px;font-size:12px;font-weight:600}" +
      "#inf-tanque .it-oferta{margin:6px 0;padding:6px 8px;border:1px solid #c9a227;background:#fff8dc;border-radius:6px;font-size:12px}#inf-tanque .it-pl{margin:3px 0 0 16px;padding:0}#inf-tanque .it-pl li{margin:2px 0}" +
      "#inf-tanque-cena{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99985;display:none;align-items:center;gap:8px;padding:8px 12px;background:rgba(255,255,255,.96);color:#16313c;border:1px solid #7fa0c4;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:13px/1.3 'Segoe UI',Arial,sans-serif}" +
      "#inf-tanque-cena button{font:inherit;padding:4px 9px;border:1px solid #84aebd;border-radius:6px;background:#fff;cursor:pointer}";
    DOC().head.appendChild(st);
  }
  function montar() {
    var d = DOC(); css();
    var e = el("inf-tanque"); if (e) return e;
    e = d.createElement("div"); e.id = "inf-tanque"; RAIZ = e;
    e.innerHTML = "<div class='it-topo'><span>Tanque escavado / lago — piscicultura: volumes, água e testes</span><button class='it-x' data-it='fechar' title='Fechar'>&times;</button></div>" +
      "<div class='it-corpo'><div class='it-esq' id='it-esq'></div><div class='it-dir'><div class='it-abas' id='it-abas'></div>" +
      "<div class='it-vista' id='it-vista'><canvas class='it-cv' id='it-cv'></canvas><div class='it-tab' id='it-tab' style='display:none'></div><div class='it-leg' id='it-leg'></div><div class='it-cota' id='it-cota'></div><div class='it-dica-cur' id='it-dica-cur'></div></div>" +
      "<div class='it-msg' id='it-msg'></div></div></div>";
    d.body.appendChild(e);
    e.addEventListener("click", function (ev) {
      var t = ev.target; if (t && (t.tagName === "SELECT" || t.tagName === "INPUT" || t.tagName === "OPTION" || t.tagName === "CANVAS" || t.tagName === "TEXTAREA" || t.tagName === "IFRAME")) return;
      while (t && t !== e && !(t.getAttribute && t.getAttribute("data-it"))) t = t.parentNode;
      if (t && t !== e && t.getAttribute) acao(t.getAttribute("data-it"), t);
    });
    e.addEventListener("change", function (ev) { var t = ev.target; if (t && t.getAttribute && t.getAttribute("data-itc")) mudou(t.getAttribute("data-itc"), t); });
    e.addEventListener("focusin", function (ev) { var t = ev.target, k = t && t.getAttribute ? t.getAttribute("data-itc") : null, m = k && /^p_(.+)$/.exec(k); if (U.ajuda && m && m[1] !== U.ajuda && AUT() && AUT().AJUDA[m[1]]) { U.ajuda = m[1]; painelDepois(); } });   /* com a ajuda aberta, o croqui acompanha o campo em foco */
    var cv = el("it-cv");
    cv.addEventListener("mousedown", function (ev) { mouse(ev, "down"); }); cv.addEventListener("mousemove", function (ev) { mouse(ev, "move"); });
    OUVIR("resize", function () { if (U.aberto) desenhar(); });
    return e;
  }
  function campo(rot, chave, val, dica, ph) { return "<div class='it-l'><label title='" + esc(dica || "") + "'>" + esc(rot) + "</label><input type='text' data-itc='" + chave + "' value='" + esc(val) + "' placeholder='" + esc(ph || "") + "'></div>"; }
  function campoW(rot, chave, val, ph) { return "<div class='it-l'><label>" + esc(rot) + "</label><input type='text' class='it-w' data-itc='" + chave + "' value='" + esc(val) + "' placeholder='" + esc(ph || "") + "'></div>"; }
  function sel(rot, chave, val, opts) { return "<div class='it-l'><label>" + esc(rot) + "</label><select data-itc='" + chave + "'>" + opts.map(function (o) { return "<option value='" + esc(o[0]) + "'" + (String(val) === String(o[0]) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></div>"; }
  function faixaTxt(f) { return f ? n2(f[0], 1) + " a " + n2(f[1], 1) : "—"; }
  function dicaTabela3() {
    var T = IT(); if (!T) return ""; var cf = pnum(U.p.cotaFundo), na = pnum(U.p.cotaNA), pm = pnum(U.p.profMax), prof = fin(na) && fin(cf) ? na - cf : pm; if (!fin(prof) || !(prof > 0)) return "Informe a cota do fundo e o NA (ou a profundidade) para ver a faixa da Tabela 3.";
    var F = T.faixaTabela3(prof), t3 = T.CRITERIOS_EMBRAPA.tabela3, so = U.solo ? t3.solos[U.solo] : null;
    if (!F) return "Profundidade de " + n2(prof, 2) + " m fora das faixas da Tabela 3 (1,0 a 2,5 m): sem faixa de referência.";
    return "Referência, NÃO preenchida (" + t3.doc + ", Tabela " + t3.tabela + ", p. " + t3.pagina + "): profundidade " + faixaTxt(F.prof) + " m → crista " + faixaTxt(F.crista) + " m, borda livre " + faixaTxt(F.bordaLivre) + " m" + (so ? "; solo " + so.rotulo + ": talude interno " + faixaTxt(so.interno) + ":1, externo " + faixaTxt(so.externo) + ":1." : ". Escolha o solo para ver os taludes.");
  }
  /* ---------------------------------------------------------- preenchimento automatico (motor: js/inftanqueauto.js) */
  var AUTO_CAMPOS = ["cotaFundo", "cotaNA", "profMax", "taludeInt", "taludeExt", "crista", "bordaLivre", "declFundo", "fonteCriterio", "fh", "espessuraVegetal", "revTipo"];
  /* cota do terreno natural no ponto do dreno (o marcado; senão o mais baixo do contorno) */
  function terrenoDoDreno() {
    var S = superficie(), f = terrenoFn(); if (!S || !f) return { tem: false, cota: null };
    var P = contornoPts(); if (!P || !P.length) return { tem: true, cota: null };
    if (U.dreno) { var y0 = f(U.dreno[0], U.dreno[1]); if (fin(y0)) return { tem: true, cota: y0, onde: "ponto do dreno" }; }
    var mn = null; P.forEach(function (q) { var y = f(q[0], q[1]); if (fin(y) && (mn == null || y < mn)) mn = y; });
    return { tem: true, cota: mn, onde: "ponto mais baixo do contorno" };
  }
  function entradaAuto() { var v = {}; AUTO_CAMPOS.forEach(function (c) { v[c] = U.p[c]; }); return { valores: v, orig: U.orig, solo: U.solo, veiculo: U.veiculo, terreno: terrenoDoDreno() }; }
  function atualAuto() { var v = {}; AUTO_CAMPOS.forEach(function (c) { v[c] = U.p[c]; }); return { valores: v, orig: U.orig }; }
  function ofertaAtualizar() { var A = AUT(); if (!A || !U.auto) return null; try { var d = A.diferencas(atualAuto(), entradaAuto()); return d.campos.length ? d : null; } catch (e) { return null; } }
  function gravarAuto(r) { AUTO_CAMPOS.forEach(function (c) { if (r.valores[c] != null) U.p[c] = r.valores[c]; }); U.orig = r.orig; }
  function preencherAuto() {
    var A = AUT(); if (!A) { msg("O módulo do preenchimento automático não carregou."); return; }
    var novo = A.preencher(entradaAuto()), r = A.aplicar(atualAuto(), novo);
    gravarAuto(r); U.auto = true; invalidar();
    var m = ["Critérios preenchidos com a fonte de cada valor (selo ao lado de cada campo). Profundidade usada: " + novo.profundidade.texto + "."];
    if (r.preservados.length) m.push("Mantidos como você já tinha digitado: " + r.preservados.map(A.rotulo).join(", ") + ".");
    novo.pendentes.slice(0, 1).forEach(function (q) { if (/^Cota do fundo|^Borda livre/.test(q.item)) m.push("Pendente: " + q.item + ". " + q.explica + " " + q.quem); });
    arr(novo.avisos).forEach(function (a) { m.push(a); });
    msg(m); atualizar();
  }
  function atualizarAuto() {
    var A = AUT(); if (!A) return; var d = A.diferencas(atualAuto(), entradaAuto()); gravarAuto(d.aplicado); invalidar();
    msg(["Critérios atualizados pelos novos dados: " + (d.campos.length ? d.campos.map(A.rotulo).join(", ") : "nada mudou") + "." + (d.preservados.length ? " Mantidos como você editou: " + d.preservados.map(A.rotulo).join(", ") + "." : "")]); atualizar();
  }
  /* a cota do terreno é a da superfície do projeto: a extraída pelo mapa é altitude absoluta (datum no geo); a importada de levantamento pode ter cota de referência (relativa) */
  function referencialTerreno() {
    var st = estado(), t = st && st.terreno, tp = t && arr(t.topos)[0], geo = tp && tp.geo;
    if (geo && geo.datum) return "Referencial: altitude absoluta em metros, " + geo.datum + " (terreno pelo mapa). O fundo digitado tem de estar nessa mesma altitude.";
    return "Referencial: a cota do terreno do projeto, em metros. Se o levantamento foi importado com cota de referência (origem 0), ela é RELATIVA e o fundo deve ser digitado nela; confira com a curva de nível da planta.";
  }
  function sugestaoHtml() {
    var A = AUT(); if (!A) return "";
    var sg = A.sugestaoFundo(entradaAuto());
    if (!sg.ok) return "<div class='it-sug'>" + esc(sg.motivo) + "</div>";
    return "<div class='it-sug'>" + esc(sg.texto) + " <button class='it-bt' data-it='usar-fundo' title='Põe a cota sugerida no campo, com o selo auto'>usar</button><br><span style='color:#47606b'>" + esc(referencialTerreno()) + "</span></div>";
  }
  function usarFundo() {
    var A = AUT(), u = A && A.usarFundo(entradaAuto()); if (!u) { msg("Sem terreno medido ou sem contorno: não há sugestão de fundo."); return; }
    U.p.cotaFundo = u.valor; U.orig.cotaFundo = u.orig;
    var d = A.preencher(entradaAuto()), r = A.aplicar(atualAuto(), d, { campos: ["cotaNA"] }); gravarAuto(r);
    invalidar(); msg(["Cota do fundo " + u.valor + " m: " + u.orig.nota + ". O NA operacional foi recalculado se estava vazio ou automático; se você o digitou, confira-o."]); atualizar();
  }
  /* campo de critério com selo (auto / premissa / editado), nota e ajuda "?" */
  function campoCrit(nome, rot, dica, largo) {
    var A = AUT(), o = U.orig[nome], sl = A && o ? A.seloDe(o) : null, aj = A && A.AJUDA[nome], h = [];
    var cls = (largo ? "it-w" : "") + (sl ? " it-v-" + sl.classe : "");
    h.push("<div class='it-l'><label title='" + esc(dica || "") + "'>" + esc(rot) + "</label><input type='text'" + (cls ? " class='" + cls.trim() + "'" : "") + " data-itc='p_" + nome + "' value='" + esc(U.p[nome]) + "'>" + (aj ? "<button class='it-q' data-it='ajuda' data-k='" + nome + "' title='O que é isto?'>?</button>" : "") + "</div>");
    if (sl) h.push("<div class='it-selo it-s-" + sl.classe + "' title='" + esc(o.nota || "") + "'><b>" + esc(sl.texto) + "</b>" + (nome === "fonteCriterio" || !o.nota ? "" : " — " + esc(o.nota)) + "</div>");
    if (aj && U.ajuda === nome) h.push("<div class='it-aj'>" + (aj.croqui ? A.croqui(aj.croqui) : "") + "<p><b>" + esc(aj.rot) + ".</b> " + esc(aj.oque) + "</p><p><b>Para que serve:</b> " + esc(aj.serve) + "</p><p><b>Se errar:</b> " + esc(aj.erro) + "</p><p><b>Valor típico:</b> " + esc(aj.tipico) + "</p><p><b>Fonte:</b> " + esc(aj.fonte) + "</p><button class='it-bt' data-it='ajuda' data-k='" + nome + "'>Fechar</button></div>");
    return h.join("");
  }
  function painel() {
    var e = el("it-esq"); if (!e) return; var h = [], T = IT(), CR = T ? T.CRITERIOS_EMBRAPA : null;
    h.push("<h4>1. Contorno (base do talude interno)</h4>");
    [["ret", "Retângulo"], ["pol", "Polígono"], ["dreno", "Dreno"], ["perfil", "Linha de perfil"]].forEach(function (b) { h.push("<button class='it-bt" + (U.ferr === b[0] ? " on" : "") + "' data-it='ferr' data-f='" + b[0] + "'>" + b[1] + "</button>"); });
    h.push("<button class='it-bt' data-it='limpar-cont'>Apagar contorno</button>");
    h.push("<div class='it-l'><button class='it-bt" + (U.grade.on ? " on" : "") + "' data-it='grade' title='Escreve a cota do terreno a cada N m sobre o contorno e em volta (planta de pontos cotados)'>Grade de cotas</button><label style='width:auto'>a cada</label><input type='text' data-itc='g_passo' value='" + esc(U.grade.passo) + "' style='width:44px'><span>m</span></div>");
    h.push("<div class='it-pend'>" + ({ ret: "Dois cliques: cantos opostos (depois ajuste o giro).", pol: "Clique em cada vértice (contorno convexo); depois Fechar contorno.", dreno: "Clique no ponto do dreno (monge): o fundo cai do lado oposto para ele.", perfil: "Dois cliques: início e fim da linha. Abre o gráfico do perfil do terreno (aba Perfil)." }[U.ferr] || "") + "</div>");
    if (U.ferr === "pol") h.push("<button class='it-bt pri' data-it='fechar-pol'>Fechar contorno (" + U.poli.length + " vértices)</button><button class='it-bt' data-it='cancelar-pol'>Cancelar</button>");
    if (U.cont.tipo === "retangulo") { h.push(campo("Centro x (m)", "r_cx", U.r.cx)); h.push(campo("Centro z (m)", "r_cz", U.r.cz)); h.push(campo("Comprimento (m)", "r_comp", U.r.comp)); h.push(campo("Largura (m)", "r_larg", U.r.larg)); h.push(campo("Giro (graus)", "r_giro", U.r.giro, "Rotação do retângulo em torno do centro")); }
    else h.push("<div class='it-dica'>Polígono com " + U.cont.pts.length + " vértices.</div>");
    var A = AUT(), of = ofertaAtualizar();
    h.push("<h4>2. Fundo e nível d'água</h4>");
    h.push(campoCrit("cotaFundo", "Cota do fundo no dreno (m)", "Ponto mais fundo, junto ao monge")); h.push(sugestaoHtml());
    h.push(campoCrit("cotaNA", "Cota do NA operacional (m)", "")); h.push(campoCrit("profMax", "ou profundidade máx. (m)", "Vale se a cota do NA estiver vazia: NA = fundo + profundidade"));
    h.push(campoCrit("declFundo", "Declividade do fundo (m/m)", "0 = fundo plano")); h.push(campo("Direção do dreno (graus)", "p_dirFundo", U.p.dirFundo, "A partir de +x para +z; o ferramenta Dreno preenche"));
    if (CR) h.push("<div class='it-dica'>Faixas lidas: fundo 0,5 a 2 % (" + esc(CR.declFundo2015.doc) + ", p. " + CR.declFundo2015.pagina + "); 0,5 a 3 % (" + esc(CR.declFundo2013.doc) + ", p. " + CR.declFundo2013.pagina + ").</div>");
    h.push("<h4>3. Critérios (o número só entra quando você clica, sempre com a fonte)</h4>");
    if (A) {
      h.push("<button class='it-bt pri it-grande' data-it='auto' title='Preenche de uma vez o fundo, o NA, os taludes, a crista, a borda livre, a declividade, a fonte e as premissas da seção 4, cada um com a fonte. O que você já digitou ou editou não é trocado.'>Preencher automaticamente (Embrapa)</button>");
      h.push("<label class='it-l it-veic'><input type='checkbox' data-itc='veiculo'" + (U.veiculo ? " checked" : "") + "> Passagem de veículo no dique (crista de 5 m, Embrapa 2015 p. 17)</label>");
      if (of) h.push("<div class='it-oferta'>Os dados mudaram (solo, profundidade, veículo ou terreno). Atualizar pelos novos dados? <button class='it-bt pri' data-it='atualizar-auto'>Atualizar</button><div class='it-dica'>Muda: " + esc(of.campos.map(A.rotulo).join(", ")) + "." + (of.preservados.length ? " Mantidos como você editou: " + esc(of.preservados.map(A.rotulo).join(", ")) + "." : "") + "</div></div>");
    }
    h.push(campoCrit("taludeInt", "Talude interno (H:V)", "")); h.push(campoCrit("taludeExt", "Talude externo (H:V)", "")); h.push(campoCrit("crista", "Largura da crista (m)", "")); h.push(campoCrit("bordaLivre", "Borda livre (m)", ""));
    h.push(campoCrit("fonteCriterio", "Fonte dos critérios", "documento, tabela e página", true));
    if (CR) {
      h.push("<button class='it-bt' data-it='emb2015' title='Preenche só os dois taludes com a proporção impressa no manual da Embrapa (2015, p. 17); edite se o projeto pedir outro'>Só os taludes Embrapa 2015 (3:1 e 2:1, p. 17)</button>");
      h.push(sel("Solo (taludes da Tabela 3)", "solo", U.solo, [["", "— não escolhido (Embrapa 2015) —"]].concat(Object.keys(CR.tabela3.solos).map(function (k) { return [k, CR.tabela3.solos[k].rotulo]; }))));
      h.push("<div class='it-dica'>" + esc(dicaTabela3()) + "</div>");
      if (U.auto && A) {
        var pd = A.preencher(entradaAuto()).pendentes;
        h.push("<div class='it-pend'><b>Segue pendente (nenhuma fonte tem número):</b><ul class='it-pl'>" + pd.map(function (q) { return "<li><b>" + esc(q.item) + ".</b> " + esc(q.explica) + " <i>Quem resolve: " + esc(q.quem) + "</i></li>"; }).join("") + "</ul></div>");
      } else h.push("<div class='it-pend'>Sem número em nenhuma das duas fontes: " + esc(CR.pendentes.join("; ")) + ".</div>");
    }
    h.push("<h4>4. Terraplenagem e acabamento</h4>");
    h.push(campoCrit("fh", "Fh (empolamento/compact.)", "Fator de homogeneização: m³ de corte por m³ de aterro compactado")); h.push(campoCrit("espessuraVegetal", "Camada vegetal (m)", "Opcional: decapagem da área de intervenção"));
    h.push(campoCrit("revTipo", "Revestimento (tipo)", "opcional", true)); h.push("<button class='it-bt' data-it='geomembrana' title='Troca o padrão (sem revestimento) por geomembrana; a espessura vem do fabricante e fica por sua conta'>Usar geomembrana (opção)</button>"); h.push(sel("Abrangência", "p_revAbr", U.p.revAbr, [["fundo-talude-total", "Fundo e talude inteiro"], ["fundo-talude-molhado", "Fundo e talude molhado"], ["talude", "Só talude"]])); h.push(campo("Espessura (m)", "p_revEsp", U.p.revEsp));
    h.push("<h4>Etapas e saídas</h4>");
    if (U.alertas.length) h.push("<div class='it-alerta'>" + U.alertas.map(esc).join("<br><br>") + "</div>");
    h.push("<button class='it-bt pri' data-it='calcular'>Calcular tanque</button><button class='it-bt' data-it='cena3d'>Ver na cena 3D</button><button class='it-bt' data-it='memorial'>Memorial</button><button class='it-bt' data-it='pranchas'>Pranchas (PDF)</button>");
    h.push("<h4>Projeto</h4><button class='it-bt' data-it='novo'>Novo tanque</button><button class='it-bt' data-it='salvar'>Salvar na obra</button>");
    e.innerHTML = h.join("");
  }
  var ABAS = [["planta", "Planta"], ["volumes", "Volumes"], ["curva", "Curva cota-volume"], ["encher", "Encher"], ["chuva", "Chuva"], ["extravasor", "Extravasor"], ["balanco", "Balanço mensal"], ["perfil", "Perfil"], ["memorial", "Memorial"]];
  function barraAbas() { var e = el("it-abas"); if (!e) return; e.innerHTML = ABAS.map(function (a) { return "<button class='it-bt" + (U.aba === a[0] ? " on" : "") + "' data-it='aba' data-a='" + a[0] + "'>" + a[1] + "</button>"; }).join(""); }
  function painelDepois() { var f = DOC().activeElement, id = f && f.getAttribute ? f.getAttribute("data-itc") : null; painel(); if (id) { var n = DOC().querySelector("#it-esq [data-itc='" + id + "']"); if (n && n.focus) n.focus(); } }
  function mudou(k, t) {
    var v = t.value;
    if (k === "solo") { U.solo = v; U.sujo = true; painelDepois(); return; }
    if (k === "veiculo") { U.veiculo = !!t.checked; U.sujo = true; painelDepois(); return; }
    var m = /^([a-z]+)_(.+)$/.exec(k), pre = m ? m[1] : "", nome = m ? m[2] : k;
    if (pre === "g") { U.grade.passo = v; desenhar(); return; }
    if (pre === "p") { U.p[nome] = v; if (U.orig[nome] && AUT()) U.orig = AUT().editar(U.orig, nome, v); invalidar(); painelDepois(); desenhar(); return; }
    if (pre === "r") { U.r[nome] = v; invalidar(); painelDepois(); desenhar(); return; }
    var alvo = { e: U.enc, c: U.ch, x: U.ex, b: U.bal }[pre]; if (alvo) { alvo[nome] = v; U.sujo = true; if (pre === "e") U.encR = null; if (pre === "c") U.chR = null; if (pre === "x") U.exR = null; if (pre === "b") U.balR = null; if (pre === "x") U.chR = null; }
  }

  /* ---------------------------------------------------------- planta (canvas) */
  function extensaoPlanta() {
    var ext = extensaoTerreno(), P = contornoPts(), x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    if (ext) { x0 = ext[0]; z0 = ext[1]; x1 = ext[2]; z1 = ext[3]; }
    (P || U.poli).forEach(function (q) { x0 = Math.min(x0, q[0] - 10); z0 = Math.min(z0, q[1] - 10); x1 = Math.max(x1, q[0] + 10); z1 = Math.max(z1, q[1] + 10); });
    return isFinite(x0) ? [x0, z0, x1, z1] : [-50, -50, 50, 50];
  }
  function vista(w, h, ext) { var pad = 30, dx = Math.max(ext[2] - ext[0], 20), dz = Math.max(ext[3] - ext[1], 20), k = Math.min((w - 2 * pad) / dx, (h - 2 * pad) / dz); if (!(k > 0)) k = 1; return { k: k, ox: ext[0] - (w / k - dx) / 2, oz: ext[1] - (h / k - dz) / 2, w: w, h: h }; }
  function paraTela(v, x, z) { return [(x - v.ox) * v.k, (z - v.oz) * v.k]; }
  function paraMundo(v, px, py) { return [px / v.k + v.ox, py / v.k + v.oz]; }
  function tamanhoCanvas() { var cv = el("it-cv"), r = cv.getBoundingClientRect(), w = Math.max(200, Math.round(r.width)), h = Math.max(150, Math.round(r.height)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return [w, h]; }
  function passoCurvas(S) { var dz = S.zmax - S.zmin, lst = [0.05, 0.1, 0.25, 0.5, 1, 2, 5], i; for (i = 0; i < lst.length; i++) if (dz / lst[i] <= 24) return lst[i]; return 5; }
  function poligono(c, v, P, estilo, fechar) {
    c.beginPath(); P.forEach(function (q, i) { var s = paraTela(v, q[0], q[1]); if (i) c.lineTo(s[0], s[1]); else c.moveTo(s[0], s[1]); }); if (fechar !== false) c.closePath();
    if (estilo.fill) { c.fillStyle = estilo.fill; c.fill(); } if (estilo.stroke) { c.strokeStyle = estilo.stroke; c.lineWidth = estilo.w || 1; c.setLineDash(estilo.dash || []); c.stroke(); c.setLineDash([]); }
  }
  function desenhar() {
    var cv = el("it-cv"), tab = el("it-tab"); if (!cv) return;
    var emTab = U.aba !== "planta"; cv.style.display = emTab ? "none" : "block"; tab.style.display = emTab ? "block" : "none"; el("it-leg").style.display = U.aba === "planta" ? "block" : "none"; el("it-cota").style.display = U.aba === "planta" ? "block" : "none"; if (U.aba !== "planta") { var dc = el("it-dica-cur"); if (dc) dc.style.display = "none"; }
    if (emTab) { tabelas(); return; }
    var wh = tamanhoCanvas(), c = cv.getContext("2d"), T = IT(), S = superficie(); c.clearRect(0, 0, wh[0], wh[1]); c.fillStyle = "#f4f8fa"; c.fillRect(0, 0, wh[0], wh[1]);
    var ext = extensaoPlanta(), v = vista(wh[0], wh[1], ext); U.v = v;
    if (!S) { c.fillStyle = "#4b6580"; c.font = "13px sans-serif"; c.textAlign = "center"; c.fillText("Não há terreno medido na obra: crie a superfície na aba Massa e terreno.", wh[0] / 2, wh[1] / 2); legenda(); cotaBox(); return; }
    var passo = passoCurvas(S), BT = global.BimTerreno;
    try { BT.curvas(S, passo).forEach(function (cu) { poligono(c, v, cu.pts, { stroke: cu.mestra ? "#7d8a93" : "#b6c0c6", w: cu.mestra ? 1.2 : 0.7 }, cu.fechada); }); } catch (e) {}
    var res = U.res && U.res.ok ? U.res : null, P = contornoPts();
    if (res) {
      var g = res.g; poligono(c, v, g.Cout, { stroke: "#9a6b2e", w: 1.4, dash: [6, 3] }); poligono(c, v, g.C, { stroke: "#b8860b", w: 1.4 });
      try { T.curvasProjeto(res.pecas, passo).forEach(function (sg) { var a = paraTela(v, sg.a[0], sg.a[1]), b = paraTela(v, sg.b[0], sg.b[1]); c.strokeStyle = sg.tipo === "corte" ? "#a15c2a" : "#c8a440"; c.lineWidth = 0.9; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); }); } catch (e2) {}
      if (arr(res.agua.poligonoNA).length >= 3) poligono(c, v, res.agua.poligonoNA, { fill: "rgba(40,130,190,.35)", stroke: "#1f6fa0", w: 1.3 });
    }
    if (P) poligono(c, v, P, { stroke: "#0f5a73", w: 2 });
    if (U.poli.length) { poligono(c, v, U.poli, { stroke: "#1d4ed8", w: 1.5, dash: [5, 3] }, false); U.poli.forEach(function (q) { var s = paraTela(v, q[0], q[1]); c.fillStyle = "#1d4ed8"; c.fillRect(s[0] - 3, s[1] - 3, 6, 6); }); }
    if (U.quina) { var a0 = U.quina, a1 = U.mouse || U.quina; poligono(c, v, [[a0[0], a0[1]], [a1[0], a0[1]], [a1[0], a1[1]], [a0[0], a1[1]]], { stroke: "#1d4ed8", w: 1.5, dash: [5, 3] }); }
    if (P) { var ct = centroDe(P), dg = pnum(U.p.dirFundo), s0 = paraTela(v, ct[0], ct[1]); if (fin(dg)) { var ux = Math.cos(dg * Math.PI / 180), uz = Math.sin(dg * Math.PI / 180), s1 = [s0[0] + ux * 46, s0[1] + uz * 46]; c.strokeStyle = "#c2410c"; c.lineWidth = 2; c.beginPath(); c.moveTo(s0[0], s0[1]); c.lineTo(s1[0], s1[1]); c.stroke(); c.beginPath(); c.arc(s1[0], s1[1], 5, 0, 7); c.fillStyle = "#c2410c"; c.fill(); c.font = "11px sans-serif"; c.textAlign = "left"; c.fillText("dreno", s1[0] + 8, s1[1] + 4); } }
    desenharGrade(c, v); desenharLinha(c, v);
    legenda(); cotaBox();
  }
  function centroDe(P) { var x = 0, z = 0; P.forEach(function (q) { x += q[0]; z += q[1]; }); return [x / P.length, z / P.length]; }
  /* cota do terreno sob o mouse e mín/média/máx dentro do contorno (o mesmo terreno que o tanque usa) */
  /* grade de cotas: pontos cotados a cada N m sobre o contorno e em volta; rótulo que toca outro é omitido (o ponto fica) */
  function desenharGrade(c, v) {
    var K = COT(), f = terrenoFn(); if (!U.grade.on || !K || !f) return;
    var passo = pnum(U.grade.passo); if (!fin(passo) || passo < 0.5) { c.fillStyle = "#a00000"; c.font = "11px sans-serif"; c.textAlign = "left"; c.fillText("Grade de cotas: passo mínimo 0,5 m", 10, 18); return; }
    var P = contornoPts(), ext = extensaoTerreno(), m = 2 * passo, e = ext;
    if (P) { var x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity; P.forEach(function (q) { x0 = Math.min(x0, q[0]); z0 = Math.min(z0, q[1]); x1 = Math.max(x1, q[0]); z1 = Math.max(z1, q[1]); }); e = [x0 - m, z0 - m, x1 + m, z1 + m]; }
    if (!e) return;
    var g = K.gradeCotas(f, e, passo, 3000); c.font = "10px 'Segoe UI',Arial,sans-serif"; c.textAlign = "left"; c.textBaseline = "alphabetic";
    var itens = g.pts.map(function (q) { var s = paraTela(v, q.x, q.z), t = n2(q.y, 2); return { x: s[0] + 3, y: s[1] - 12, w: c.measureText(t).width, h: 11, t: t, sx: s[0], sy: s[1] }; });
    var fica = K.semSobreposicao(itens, 1);
    itens.forEach(function (q, i) { c.fillStyle = "#0f5a73"; c.beginPath(); c.arc(q.sx, q.sy, 2, 0, 6.2832); c.fill(); if (fica[i]) { c.fillStyle = "rgba(255,255,255,.75)"; c.fillRect(q.x - 1, q.y, q.w + 2, 11); c.fillStyle = "#16313c"; c.fillText(q.t, q.x, q.y + 9); } });
    if (g.truncado) { c.fillStyle = "#a00000"; c.fillText("Grade limitada a 3000 pontos: aumente o passo.", 10, 18); }
  }
  /* linha de perfil na planta (e o elástico até o mouse) */
  function desenharLinha(c, v) {
    var a = U.linha ? U.linha[0] : U.linha0, b = U.linha ? U.linha[1] : U.mouse; if (!a || !b) return;
    var s0 = paraTela(v, a[0], a[1]), s1 = paraTela(v, b[0], b[1]);
    c.strokeStyle = "#b0238f"; c.lineWidth = 2; c.setLineDash(U.linha ? [] : [5, 3]); c.beginPath(); c.moveTo(s0[0], s0[1]); c.lineTo(s1[0], s1[1]); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#b0238f"; c.fillRect(s0[0] - 3, s0[1] - 3, 6, 6); c.fillRect(s1[0] - 3, s1[1] - 3, 6, 6);
    if (U.linha) { c.font = "11px 'Segoe UI',Arial,sans-serif"; c.textAlign = "left"; c.fillText("A", s0[0] + 6, s0[1] - 6); c.fillText("B", s1[0] + 6, s1[1] - 6); }
  }
  /* dica grudada no cursor: "terreno 812,35 m" */
  function dicaCursor(ev, x, z) {
    var d = el("it-dica-cur"), f = terrenoFn(), vis = el("it-vista"); if (!d || !vis) return;
    if (!f) { d.style.display = "none"; return; }
    var y = f(x, z), r = vis.getBoundingClientRect(); d.textContent = fin(y) ? "terreno " + n2(y, 2) + " m" : "fora da superfície";
    d.style.left = Math.round(ev.clientX - r.left + 14) + "px"; d.style.top = Math.round(ev.clientY - r.top + 16) + "px"; d.style.display = "block";
  }
  function cotaBox(x, z) {
    var e = el("it-cota"); if (!e) return; var f = terrenoFn(), A = AUT(), h = [];
    if (!f) { e.innerHTML = "Sem terreno medido na obra"; return; }
    if (x != null) { var y = f(x, z); h.push("terreno: <b>" + (fin(y) ? n2(y, 2) + " m" : "fora da superfície") + "</b>"); } else h.push("terreno: passe o mouse");
    var P = contornoPts(); if (P && A) { var es = A.estatTerreno(f, P, 30); U.estat = es; if (es) h.push("no contorno: mín " + n2(es.min, 2) + " · média " + n2(es.media, 2) + " · máx " + n2(es.max, 2) + " m"); }
    e.innerHTML = h.join("<br>");
  }
  function legenda() {
    var e = el("it-leg"); if (!e) return; var r = U.res && U.res.ok ? U.res : null;
    if (!r) { e.innerHTML = "<b>Sem cálculo</b><div style='color:#4b6580'>Desenhe o contorno, informe os parâmetros e clique em Calcular tanque.</div>"; return; }
    e.innerHTML = "<b>" + esc(U.nome) + "</b><div>Escavação " + n2(r.volumes.escavacao, 1) + " m³</div><div>Aterro " + n2(r.volumes.aterro, 1) + " m³</div><div>Volume d'água " + n2(r.agua.volume, 1) + " m³</div><div>Espelho " + n2(r.agua.espelho, 1) + " m²</div><div style='color:#1f6fa0'>Azul: espelho no NA</div><div style='color:#b8860b'>Crista · tracejado: pé do dique</div><div style='color:#0f5a73'>Verde-azulado: base do talude</div>";
  }
  function mouse(ev, tipo) {
    if (!U.aberto || U.aba !== "planta") return;
    var cv = el("it-cv"), r = cv.getBoundingClientRect(), px = (ev.clientX - r.left) * cv.width / r.width, py = (ev.clientY - r.top) * cv.height / r.height, v = U.v; if (!v) return;
    var m = paraMundo(v, px, py), x = r2(m[0]), z = r2(m[1]);
    if (tipo === "move") { cotaBox(x, z); dicaCursor(ev, x, z); if (U.quina || U.linha0) { U.mouse = [x, z]; desenhar(); } return; }
    if (U.ferr === "perfil") {
      if (!U.linha0) { U.linha0 = [x, z]; U.mouse = null; msg("Clique no ponto final da linha de perfil."); desenhar(); }
      else { var l0 = U.linha0; U.linha0 = null; U.mouse = null; if (Math.hypot(x - l0[0], z - l0[1]) < 0.5) { msg("Linha de perfil sem comprimento."); desenhar(); return; } U.linha = [l0, [x, z]]; U.aba = "perfil"; barraAbas(); desenhar(); msg("Perfil do terreno ao longo da linha (aba Perfil)."); }
      return;
    }
    if (U.ferr === "ret") {
      if (!U.quina) { U.quina = [x, z]; U.mouse = null; msg("Clique no canto oposto do retângulo."); desenhar(); }
      else { var a = U.quina, comp = Math.abs(x - a[0]), larg = Math.abs(z - a[1]); U.quina = null; U.mouse = null; if (comp < 0.5 || larg < 0.5) { msg("Retângulo sem tamanho."); desenhar(); return; } U.cont = { tipo: "retangulo", pts: [] }; U.r = { cx: String(r2((x + a[0]) / 2)).replace(".", ","), cz: String(r2((z + a[1]) / 2)).replace(".", ","), comp: String(r2(comp)).replace(".", ","), larg: String(r2(larg)).replace(".", ","), giro: "0" }; invalidar(); msg("Retângulo " + n2(comp, 1) + " x " + n2(larg, 1) + " m (base do talude interno). Informe fundo, NA e critérios."); atualizar(); }
    } else if (U.ferr === "pol") { U.poli.push([x, z]); painel(); desenhar(); }
    else if (U.ferr === "dreno") {
      var P = contornoPts(); if (!P) { msg("Desenhe o contorno antes de marcar o dreno."); return; }
      var ct = centroDe(P); U.dreno = [x, z]; U.p.dirFundo = String(r2(Math.atan2(z - ct[1], x - ct[0]) * 180 / Math.PI)).replace(".", ","); invalidar(); msg("Direção do dreno: " + U.p.dirFundo + " graus (do centro para o ponto clicado)."); atualizar();
    }
  }

  /* ---------------------------------------------------------- tabelas e abas */
  function tabela(cab, linhas) { var h = ["<table class='it-t'><tr>" + cab.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>"]; linhas.forEach(function (l) { h.push("<tr>" + l.map(function (c) { return "<td>" + (typeof c === "object" && c && c.html ? c.html : esc(c)) + "</td>"; }).join("") + "</tr>"); }); h.push("</table>"); return h.join(""); }
  function pendList(h, l) { arr(l).forEach(function (p) { h.push("<div class='it-pend'>• " + esc(p) + "</div>"); }); }
  function grafico(pts, o) {
    var w = o.w || 520, hh = o.h || 230, xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = o.y0 != null ? o.y0 : Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), i, a = [];
    if (!(x1 > x0)) x1 = x0 + 1; if (!(y1 > y0)) y1 = y0 + 1;
    function X(x) { return 52 + (x - x0) / (x1 - x0) * (w - 68); } function Y(y) { return hh - 30 - (y - y0) / (y1 - y0) * (hh - 52); }
    for (i = 0; i < pts.length; i++) a.push(X(pts[i][0]).toFixed(1) + "," + Y(pts[i][1]).toFixed(1));
    return "<svg width='" + w + "' height='" + hh + "' style='border:1px solid #cfe1e8;background:#fff'><polyline fill='none' stroke='" + (o.cor || "#1f6fa0") + "' stroke-width='2' points='" + a.join(" ") + "'/>" +
      "<line x1='52' y1='" + (hh - 30) + "' x2='" + (w - 16) + "' y2='" + (hh - 30) + "' stroke='#555'/><line x1='52' y1='10' x2='52' y2='" + (hh - 30) + "' stroke='#555'/>" +
      "<text x='" + (w - 16) + "' y='" + (hh - 10) + "' font-size='11' text-anchor='end' fill='#16313c'>" + esc(o.ex) + ": " + n2(x0, 2) + " a " + n2(x1, 2) + "</text><text x='58' y='22' font-size='11' fill='#16313c'>" + esc(o.ey) + ": " + n2(y0, 2) + " a " + n2(y1, 2) + "</text></svg>";
  }
  function precisaCalc() { return "<div class='it-pend'>Calcule o tanque para ver esta aba.</div>"; }
  function tabelas() {
    var e = el("it-tab"), h = [], r = U.res && U.res.ok ? U.res : null;
    if (U.aba === "volumes") {
      if (!r) h.push(precisaCalc()); else {
        var vo = r.volumes, ag = r.agua, sf = r.superficies;
        h.push("<div style='margin-bottom:6px'>Volumes exatos sobre o terreno medido (cada triângulo do terreno recortado pelos planos do tanque, como a terraplenagem INF-2). Compensação: corte − Fh × aterro.</div>");
        h.push(tabela(["Grandeza", "Valor", "Un"], [["Corte no terreno natural", n2(vo.corte, 1), "m³"], ["Camada vegetal descontada do corte", n2(vo.vegetalNoCorte, 1), "m³"], ["Escavação (sem a camada vegetal)", n2(vo.escavacao, 1), "m³"], ["Aterro do dique", n2(vo.aterro, 1), "m³"], ["Fh usado", n2(vo.fh, 3), ""], ["Saldo (escavação − Fh × aterro)", n2(vo.saldo, 1), "m³"], ["Situação", vo.situacao, ""], ["Área em corte", n2(vo.areaCorte, 1), "m²"], ["Área em aterro", n2(vo.areaAterro, 1), "m²"], ["Área de intervenção", n2(vo.areaIntervencao, 1), "m²"],
          ["Cota do fundo (dreno)", n2(ag.cotaFundo, 2), "m"], ["Cota do NA", n2(ag.NA, 2), "m"], ["Cota da crista", n2(ag.Zc, 2), "m"], ["Profundidade máxima", n2(ag.profMax, 2), "m"], ["Profundidade mínima (lado raso)", n2(ag.profMin, 2), "m"], ["Profundidade média", n2(ag.profMedia, 2), "m"], ["Espelho d'água no NA", n2(ag.espelho, 1), "m²"], ["Volume d'água no NA", n2(ag.volume, 1), "m³"], ["Volume até a crista", n2(ag.volumeAteCrista, 1), "m³"],
          ["Fundo (superfície)", n2(sf.fundo, 1), "m²"], ["Talude molhado", n2(sf.taludeMolhado, 1), "m²"], ["Talude da borda livre", n2(sf.taludeBordaLivre, 1), "m²"], ["Crista", n2(sf.crista, 1), "m²"]]));
        h.push("<h4 style='margin-top:10px'>Quantitativos</h4>" + tabela(["Chave", "Descrição", "Un", "Quantidade"], r.quantitativos.map(function (q) { return [q.chave, q.descricao, q.un, n2(q.qtd, 2)]; })));
        h.push("<div class='it-pend'>Sem código de composição: a ligação com a base de preços (SINAPI) fica a cargo do orçamento; nenhum código é assumido aqui.</div>");
        pendList(h, r.avisos); pendList(h, r.pendencias);
      }
    } else if (U.aba === "curva") {
      if (!r) h.push(precisaCalc()); else {
        h.push("<div style='margin-bottom:6px'>Curva cota × área × volume exata (polígono do espelho e volume por semiplanos em cada cota).</div>");
        h.push("<div style='display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start'><div style='max-height:520px;overflow:auto'>" + tabela(["Cota (m)", "Lâmina (m)", "Espelho (m²)", "Volume (m³)"], r.curva.map(function (p) { return [n2(p.h, 3), n2(p.h - r.agua.cotaFundo, 2), n2(p.A, 1), n2(p.V, 1)]; })) + "</div><div>" +
          grafico(r.curva.map(function (p) { return [p.V, p.h]; }), { ex: "volume (m³)", ey: "cota (m)", cor: "#1f6fa0" }) + "<div style='height:8px'></div>" + grafico(r.curva.map(function (p) { return [p.A, p.h]; }), { ex: "espelho (m²)", ey: "cota (m)", cor: "#0f6b3a" }) + "</div></div>");
      }
    } else if (U.aba === "encher") {
      h.push("<div style='margin-bottom:6px'>Tempo para encher do fundo ao NA com a vazão de abastecimento informada. Sem perdas informadas o tempo é o MÍNIMO.</div>");
      h.push(campo("Vazão de abastecimento (L/s)", "e_Q", U.enc.Q)); h.push(campo("Perdas (mm/dia, opcional)", "e_perdas", U.enc.perdas, "Evaporação + infiltração, com fonte")); h.push("<button class='it-bt pri' data-it='encher'>Calcular enchimento</button>");
      var en = U.encR; if (!r) h.push(precisaCalc());
      if (en && !en.ok) h.push("<div class='it-pend'>" + esc(en.motivo) + "</div>");
      else if (en && en.ok) {
        h.push("<div style='margin-top:8px'>" + (en.enche ? "<b>Enche em " + n2(en.horas, 1) + " h (" + n2(en.dias, 2) + " dia(s))</b> — volume " + n2(en.volume, 1) + " m³ a " + n2(en.Q, 2) + " L/s." : "<span class='it-ruim'>" + esc(en.aviso) + "</span>") + "</div>");
        if (en.aviso && en.enche) h.push("<div class='it-pend'>" + esc(en.aviso) + "</div>");
        h.push("<div style='display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;margin-top:6px'><div style='max-height:380px;overflow:auto'>" + tabela(["Cota (m)", "Tempo (h)", "Volume (m³)"], en.serie.map(function (s) { return [n2(s.h, 2), n2(s.t / 3600, 2), n2(s.V, 1)]; })) + "</div><div>" + grafico(en.serie.map(function (s) { return [s.t / 3600, s.h]; }), { ex: "tempo (h)", ey: "cota (m)" }) + "</div></div>");
      }
    } else if (U.aba === "chuva") {
      h.push("<div style='margin-bottom:6px'>Chuva sobre a superfície JÁ ESCAVADA (motor INF-H1, águas rasas): quanto entra pela bacia do tanque e se a água passa da cota do extravasor. O tanque parte cheio no NA. Chuva, n e CN começam vazios, com a fonte.</div>");
      h.push("<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 18px;max-width:980px'>" + [["fonte", "Fonte da chuva (IDF, estudo)"], ["K", "IDF: K"], ["a", "IDF: a"], ["b", "IDF: b"], ["c", "IDF: c"], ["Tr", "Tempo de retorno (anos)"], ["duracaoMin", "Duração (min)"], ["passoMin", "Passo dos blocos (min)"], ["mmh", "ou intensidade constante (mm/h)"], ["n", "n de Manning do terreno"], ["cn", "CN do terreno (SCS)"], ["dx", "Resolução da grade (m)"], ["tFimMin", "Tempo simulado (min, opcional)"]].map(function (q) { return campo(q[1], "c_" + q[0], U.ch[q[0]]); }).join("") + "</div>");
      h.push("<div class='it-dica'>O vertedor (largura e cota da soleira) vem da aba Extravasor. i = K·Tr^a / (t + b)^c, t em min, i em mm/h.</div><button class='it-bt pri' data-it='chuva'>Simular chuva</button>");
      var cr = U.chR; if (!r) h.push(precisaCalc());
      if (cr && cr.rodando) h.push("<div class='it-pend'>Simulando...</div>");
      else if (cr && !cr.ok) { h.push("<div class='it-pend'>" + esc(cr.motivo) + "</div>"); pendList(h, arr(cr.pendencias).filter(function (q) { return q !== cr.motivo; })); }
      else if (cr && cr.ok) {
        h.push("<div style='margin-top:8px'><b>Resultado</b></div><div style='display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start'><div>" + tabela(["Grandeza", "Valor"], [["Chuva total (mm)", n2(cr.chuvaMm, 1)], ["Pico da chuva (mm/h)", n2(cr.picoMmh, 1)], ["Chuva direta no espelho (m³)", n2(cr.chuvaDiretaNoEspelho, 1)], ["Vindo da bacia (m³)", n2(cr.vindoDaBacia, 1)], ["Bacia total que contribui (ha)", n2(cr.bacia.areaHa, 3)], ["  de fora (D8) (ha)", n2(cr.bacia.areaForaHa, 3)], ["  dentro da crista (ha)", n2(cr.bacia.areaDentroHa, 3)], ["Extravasou (m³)", n2(cr.extravasado, 1)], ["Pico no extravasor (m³/s)", n2(cr.qPicoExtravasor, 3)], ["Nível máximo (m)", n2(cr.nivelMax, 2)], ["Cota do extravasor (m)", n2(cr.cotaExtravasor, 2)], ["Cota da crista (m)", n2(cr.cotaCrista, 2)], ["Passa do extravasor", cr.passaDoExtravasor ? "SIM" : "não"], ["Passa da crista", cr.passaDaCrista ? "SIM — TRANSBORDA" : "não"], ["Erro do balanço de massa", n2(cr.balanco.erroRel * 100, 3) + " %"]]) + "</div><div>" +
          grafico(cr.serie.map(function (s) { return [s.t / 60, s.nivel]; }), { ex: "tempo (min)", ey: "nível médio (m)" }) + "</div></div>"); pendList(h, cr.avisos);
      }
    } else if (U.aba === "extravasor") {
      h.push("<div style='margin-bottom:6px'>Vertedor retangular (HEC-22 eq. 10.32, p. 209) e orifício (eq. 10.23, p. 204), motor da detenção da drenagem. A vazão de pico vem da bacia (método racional ou SCS, com a IDF e o Tr da aba Chuva) ou é informada. Nenhum Tr é assumido.</div>");
      h.push("<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 18px;max-width:980px'>" + [["Q", "Vazão de pico informada (m³/s)"], ["areaHa", "Bacia: área (ha)"], ["C", "Bacia: C (racional)"], ["CN", "Bacia: CN (SCS)"], ["tc", "Bacia: tc (min)"], ["cargaMax", "Carga máxima sobre o vertedor (m)"], ["cotaSoleira", "Cota da soleira (m)"], ["L", "Largura do vertedor (m)"], ["cotaTubo", "Cota do tubo (geratriz inf.)"], ["Cw", "Cw (vazio = padrão do motor)"]].map(function (q) { return campo(q[1], "x_" + q[0], U.ex[q[0]]); }).join("") + "</div>");
      if (U.chR && U.chR.ok) h.push("<button class='it-bt' data-it='usar-bacia'>Usar a bacia da simulação (" + n2(U.chR.bacia.areaHa, 3) + " ha)</button>");
      h.push("<button class='it-bt pri' data-it='extravasor'>Dimensionar extravasor</button>"); if (!r) h.push(precisaCalc());
      var ex = U.exR;
      if (ex && !ex.ok) { h.push("<div class='it-pend'>" + esc(ex.motivo) + "</div>"); pendList(h, arr(ex.pendencias).filter(function (q) { return q !== ex.motivo; })); }
      else if (ex && ex.ok) {
        var lin = [["Vazão de pico (m³/s)", n2(ex.Q, 3)], ["Origem da vazão", ex.origemQ], ["Cota da soleira (m)", n2(ex.cotaSoleira, 2)]];
        if (ex.hidrologia) lin.push(["i (mm/h) · tc (min)", n2(ex.hidrologia.i, 1) + " · " + n2(ex.hidrologia.tc, 1)]);
        if (ex.nivelProjeto != null) { lin.push(["Nível de projeto: soleira + carga (m)", n2(ex.nivelProjeto, 2)]); lin.push(["Borda livre consumida / restante (m)", n2(ex.bordaLivreConsumida, 2) + " / " + n2(ex.bordaLivreRestante, 2)]); lin.push(["Situação", ex.reprovado ? "REPROVADO: chega à crista" : "dentro da crista"]); }
        if (ex.vertedorDimensionado) { lin.push(["Largura mínima do vertedor (m)", n2(ex.vertedorDimensionado.L, 2)]); lin.push(["Para a carga de (m)", n2(ex.vertedorDimensionado.cargaMax, 2)]); lin.push(["Cw", n2(ex.vertedorDimensionado.Cw, 3)]); }
        if (ex.vertedorInformado) { lin.push(["Vertedor informado: carga (m)", n2(ex.vertedorInformado.carga, 3)]); lin.push(["Nível máximo (m)", n2(ex.vertedorInformado.cotaNivelMax, 2)]); lin.push(["Passa sem chegar à crista", ex.vertedorInformado.passa ? "sim" : "NÃO"]); }
        if (ex.tubo) { lin.push(["Tubo/orifício: diâmetro (m)", n2(ex.tubo.diam, 3)]); lin.push(["Nível usado (m)", n2(ex.tubo.nivelUsado, 2)]); }
        h.push("<div style='margin-top:8px'>" + tabela(["Grandeza", "Valor"], lin) + "</div>"); pendList(h, ex.avisos); pendList(h, ex.pendencias);
      }
    } else if (U.aba === "balanco") {
      h.push("<div style='margin-bottom:6px'>Balanço hídrico mensal: perdas (evaporação + infiltração) × ganhos. Só com dado INFORMADO: nenhuma evaporação ou permeabilidade é assumida.</div>");
      h.push(campoW("Evaporação, mm/mês (12 valores, separe por ;)", "b_evap", U.bal.evap, "jan; fev; ...; dez")); h.push(campoW("Chuva, mm/mês (12 valores, opcional)", "b_chuva", U.bal.chuva, "jan; fev; ...; dez")); h.push(campo("Infiltração (mm/dia)", "b_infilt", U.bal.infilt, "Permeabilidade do fundo e taludes, com fonte (ensaio no local)")); h.push(campo("Abastecimento (L/s, opcional)", "b_abast", U.bal.abast));
      h.push("<button class='it-bt pri' data-it='balanco'>Calcular balanço</button>"); if (!r) h.push(precisaCalc());
      var bl = U.balR;
      if (bl && !bl.ok) { h.push("<div class='it-pend'>" + esc(bl.motivo) + "</div>"); pendList(h, arr(bl.pendencias).filter(function (q) { return q !== bl.motivo; })); }
      else if (bl && bl.ok) { h.push(tabela(["Mês", "Evap. (mm)", "Chuva (mm)", "Perdas (m³)", "Chuva (m³)", "Falta (m³)", "Vazão necessária (L/s)", "Saldo (m³)"], bl.meses.map(function (q) { return [q.mes, n2(q.evap, 0), q.chuva == null ? "—" : n2(q.chuva, 0), n2(q.perdasM3, 1), n2(q.chuvaM3, 1), n2(q.faltaM3, 1), n2(q.vazaoNecessariaLps, 3), q.saldoM3 == null ? "—" : n2(q.saldoM3, 1)]; }))); pendList(h, bl.avisos); pendList(h, bl.pendencias); }
    } else if (U.aba === "perfil") {
      h.push("<button class='it-bt' data-it='perfil-nova' title='Volta à planta para dar dois cliques'>Desenhar outra linha</button><button class='it-bt pri' data-it='perfil-dreno' title='Linha pelo centro do tanque, na direção do dreno'>Perfil pelo dreno (sugestão)</button>");
      var K = COT(), S0 = superficie();
      if (!K || !S0) h.push("<div class='it-pend'>Sem terreno medido na obra: extraia o terreno pelo mapa ou importe o levantamento.</div>");
      else if (!U.linha) h.push("<div class='it-pend'>Nenhuma linha ainda: na Planta use a ferramenta Linha de perfil (dois cliques) ou o botão Perfil pelo dreno.</div>");
      else {
        var pf = K.perfilLinha(S0, U.linha[0], U.linha[1], 5);
        if (!pf.ok) h.push("<div class='it-pend'>" + esc(pf.motivo) + "</div>");
        else {
          var dd = K.perfilDados(pf, r ? r.g : null, r ? r.agua.poligonoNA : null);
          h.push("<div style='margin:6px 0'>Comprimento <b>" + n2(pf.L, 2) + " m</b> · cota mínima <b>" + n2(pf.min.y, 2) + " m</b> (a " + n2(pf.min.s, 1) + " m do ponto A) · cota máxima <b>" + n2(pf.max.y, 2) + " m</b> (a " + n2(pf.max.s, 1) + " m) · desnível " + n2(pf.max.y - pf.min.y, 2) + " m</div>");
          h.push(K.perfilSvg(dd, { w: 680, h: 340 }));
          h.push("<div class='it-dica'>" + (r ? "Fundo, NA e crista do tanque calculado, no mesmo gráfico." : "Calcule o tanque para ver o fundo, o NA e a crista neste gráfico.") + " " + esc(referencialTerreno()) + " Motor: " + esc(pf.motor) + ".</div>");
        }
      }
    } else if (U.aba === "memorial") {
      h.push("<button class='it-bt pri' data-it='memorial-gerar'>Gerar memorial</button><button class='it-bt' data-it='memorial'>Abrir em outra janela</button><button class='it-bt' data-it='pranchas'>Pranchas (PDF)</button>");
      if (!U.memorial) h.push("<div class='it-pend'>Calcule o tanque e gere o memorial: critérios com fonte e página, método, volumes, testes de água, conferências e pendências.</div>");
      else { h.push("<div class='it-pend'>" + arr(U.pendMemorial).length + " pendência(s) declarada(s) no memorial.</div><iframe id='it-memo' style='width:100%;height:calc(100% - 70px);min-height:420px;border:1px solid #cfe1e8'></iframe>"); }
    }
    e.innerHTML = h.join("");
    if (U.aba === "memorial" && U.memorial) { var fr = el("it-memo"); if (fr) fr.srcdoc = U.memorial; }
  }

  /* ---------------------------------------------------------- acoes */
  function limparContorno() { U.cont = { tipo: "retangulo", pts: [] }; U.r = vazio(CAMPOS_R); U.poli = []; U.quina = null; U.dreno = null; invalidar(); }
  function acao(a, t) {
    if (a === "fechar") fechar();
    else if (a === "ferr") { U.ferr = t.getAttribute("data-f"); U.poli = []; U.quina = null; U.linha0 = null; painel(); desenhar(); }
    else if (a === "aba") { U.aba = t.getAttribute("data-a"); barraAbas(); desenhar(); }
    else if (a === "limpar-cont") { limparContorno(); msg("Contorno apagado."); atualizar(); }
    else if (a === "fechar-pol") { if (U.poli.length < 3) { msg("O contorno precisa de ao menos 3 vértices."); return; } U.cont = { tipo: "poligono", pts: U.poli.map(function (q) { return [q[0], q[1]]; }) }; U.poli = []; U.ferr = "dreno"; invalidar(); msg("Contorno fechado. Marque o dreno (ferramenta Dreno) e informe os parâmetros."); atualizar(); }
    else if (a === "cancelar-pol") { U.poli = []; painel(); desenhar(); }
    else if (a === "emb2015") {
      var A = AUT(), en = entradaAuto(); en.solo = ""; var n15 = A.preencher(en), r15 = A.aplicar(atualAuto(), n15, { campos: ["taludeInt", "taludeExt"] });
      gravarAuto(r15); invalidar();
      msg(["Taludes preenchidos com a proporção impressa na p. 17 do manual da Embrapa (2015). Crista, borda livre e declividade: use o botão Preencher automaticamente, ou informe por sua conta, com a fonte."].concat(r15.preservados.length ? ["Mantidos como você já tinha digitado: " + r15.preservados.map(A.rotulo).join(", ") + "."] : [])); atualizar();
    }
    else if (a === "auto") preencherAuto();
    else if (a === "usar-fundo") usarFundo();
    else if (a === "grade") { U.grade.on = !U.grade.on; painel(); desenhar(); }
    else if (a === "perfil-nova") { U.ferr = "perfil"; U.linha0 = null; U.aba = "planta"; barraAbas(); painel(); desenhar(); msg("Dois cliques na planta: início e fim da linha de perfil."); }
    else if (a === "perfil-dreno") {
      var Pd = contornoPts(), ln = Pd && COT() ? COT().linhaPeloDreno(Pd, U.dreno, pnum(U.p.dirFundo)) : null;
      if (!ln) { msg("Desenhe o contorno (e marque o dreno ou informe a direção do fundo) para sugerir a linha pelo dreno."); return; }
      U.linha = ln; U.linha0 = null; U.aba = "perfil"; barraAbas(); desenhar(); msg("Perfil pelo centro do tanque, na direção do dreno.");
    }
    else if (a === "atualizar-auto") atualizarAuto();
    else if (a === "ajuda") { var kk = t.getAttribute("data-k"); U.ajuda = U.ajuda === kk ? "" : kk; painel(); }
    else if (a === "geomembrana") { U.p.revTipo = "geomembrana"; U.p.revEsp = ""; if (U.orig.revTipo) { var og = AUT().editar(U.orig, "revTipo", "geomembrana"); U.orig = og; } invalidar(); msg("Revestimento: geomembrana. A espessura vem do fabricante: informe no campo Espessura (nenhum valor foi assumido)."); atualizar(); }
    else if (a === "calcular") calcular();
    else if (a === "encher") encher();
    else if (a === "chuva") simularChuva();
    else if (a === "extravasor") dimExtravasor();
    else if (a === "balanco") balanco();
    else if (a === "usar-bacia") { if (U.chR && U.chR.ok) { U.ex.areaHa = String(Math.round(U.chR.bacia.areaHa * 1000) / 1000).replace(".", ","); msg("Área TOTAL da bacia (D8 de fora + a área dentro da crista, onde a chuva também cai) copiada para a aba Extravasor: informe C ou CN e tc."); atualizar(); } }
    else if (a === "memorial-gerar") memorial(false);
    else if (a === "memorial") memorial(true);
    else if (a === "pranchas") pranchas();
    else if (a === "cena3d") { if (U.cena) desligar3d(); else ligar3d(); }
    else if (a === "novo") { limparContorno(); U.p = vazio(CAMPOS_P, { revAbr: "fundo-talude-total" }); U.orig = {}; U.auto = false; U.ajuda = ""; U.enc = vazio(CAMPOS_ENC); U.ch = vazio(CAMPOS_CH, { dx: "1" }); U.ex = vazio(CAMPOS_EX); U.bal = vazio(CAMPOS_BAL); msg("Tanque novo."); atualizar(); }
    else if (a === "salvar") salvar();
  }

  /* ---------------------------------------------------------- cena 3D do BIM */
  function faixa() {
    var f = el("inf-tanque-cena");
    if (!f) { f = DOC().createElement("div"); f.id = "inf-tanque-cena"; DOC().body.appendChild(f); f.addEventListener("click", function (e) { var t = e.target; while (t && t !== f && !(t.getAttribute && t.getAttribute("data-it3"))) t = t.parentNode; if (t && t !== f) acao3d(t.getAttribute("data-it3"), t); }); f.addEventListener("input", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-it3") === "nivel") acao3d("nivel", t); }); }
    return f;
  }
  function barraFaixa() {
    var f = faixa(), r = U.res; if (!r) return;
    f.innerHTML = "<b>Tanque na cena 3D</b><button data-it3='raiox' title='Mostra o tanque por dentro do terreno'>Raio-X: " + (U.raioX ? "ligado" : "desligado") + "</button><label>Nível <input type='range' min='0' max='100' value='" + Math.round(100 * (U.nivel3d == null ? 1 : U.nivel3d)) + "' data-it3='nivel' style='vertical-align:middle'></label><span id='it-nv'></span><button data-it3='encher'>Encher</button>" + (global.InfCenaSolidos ? global.InfCenaSolidos.botoesHtml("it3", U, { resultado: false, corte: false }) : "") + "<button data-it3='janela'>Voltar à janela</button><button data-it3='desligar'>Desligar</button>";
    nivelTxt();
  }
  function nivelTxt() { var e = el("it-nv"), r = U.res; if (e && r && U.cena) e.textContent = "cota " + n2(U.cena.h, 2) + " m · " + n2(U.cena.vol, 1) + " m³"; }
  function acao3d(a, t) {
    if (global.InfCenaSolidos && global.InfCenaSolidos.acaoUI(a, U, { religar: function () { desligar3d(true); ligar3d(); }, redesenhar: barraFaixa, trecho: function () { return null; }, msg: msg })) return;
    if (a === "raiox") { U.raioX = !U.raioX; if (U.cena) U.cena.raioX(U.raioX); barraFaixa(); }
    else if (a === "nivel") { if (U.cena) { U.nivel3d = Number(t.value) / 100; U.cena.nivel(U.nivel3d); nivelTxt(); } }
    else if (a === "encher") encherAnimado();
    else if (a === "janela") { desligar3d(true); var e = el("inf-tanque"); if (e) e.style.display = "flex"; U.aberto = true; atualizar(); }
    else if (a === "desligar") desligar3d();
  }
  var anim = null;
  function encherAnimado() {
    if (!U.cena) return; if (anim) { global.clearInterval(anim); anim = null; } var k = 0, passos = 60; U.cena.nivel(0); U.nivel3d = 0;
    anim = global.setInterval(function () { k++; U.nivel3d = Math.min(1, k / passos); if (U.cena) { U.cena.nivel(U.nivel3d); var s = el("inf-tanque-cena"); if (s) { var inp = s.querySelector("input[type=range]"); if (inp) inp.value = Math.round(U.nivel3d * 100); } nivelTxt(); } if (k >= passos || !U.cena) { global.clearInterval(anim); anim = null; } }, 100);
  }
  function cena3d(cena, res, opc) {
    var T = cena && cena.THREE, sc = cena && cena.scene, I = IT();
    if (!T || !sc) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
    if (global.InfCenaSolidos && opc.esquematico !== true) { var ST = global.InfCenaSolidos.tanque(cena, res, { raioX: opc.raioX, ex: opc.ex, dreno: opc.dreno }); if (ST && ST.ok) { ST.solidos = true; return ST; } }   /* INF-R2: talude, dique, monge e extravasor sólidos */
    var g = new T.Group(), mats = [], g0 = res.g, raioX = opc.raioX !== false, malha = null;
    g.name = "inf-tanque";
    function material(cor, op) { var m = new T.MeshStandardMaterial({ color: cor, side: T.DoubleSide, transparent: op < 1, opacity: op, roughness: 0.9, metalness: 0 }); mats.push(m); return m; }
    function geom(tris) { var pos = [], i; tris.forEach(function (tr) { tr.forEach(function (q) { pos.push(q[0], q[1], q[2]); }); }); var ge = new T.BufferGeometry(); ge.setAttribute("position", new T.BufferAttribute(new Float32Array(pos), 3)); ge.computeVertexNormals(); void i; return ge; }
    var corte = [], aterro = [];
    arr(res.pecas).forEach(function (pc) { var tr = I.triangulos(pc.poly, pc.pl), alvo = pc.tipo === "corte" ? corte : aterro; tr.forEach(function (q) { alvo.push(q); }); });
    var mC = material(0x8a6038, 1), mA = material(0xc9a66b, 1), mW = material(0x2b86c0, 0.72);
    var meC = new T.Mesh(geom(corte), mC), meA = new T.Mesh(geom(aterro), mA); meC.raycast = function () {}; meA.raycast = function () {}; g.add(meC); g.add(meA);
    function raioXAplica() { [[mC, 996], [mA, 997], [mW, 998]].forEach(function (p) { p[0].depthTest = !raioX; p[0].needsUpdate = true; }); meC.renderOrder = raioX ? 996 : 0; meA.renderOrder = raioX ? 997 : 0; if (malha) malha.renderOrder = raioX ? 998 : 0; }
    var ctrl = { ok: true, grupo: g, h: g0.NA, vol: res.agua.volume };
    function agua(h) {
      if (malha) { g.remove(malha); malha.geometry.dispose(); malha = null; }
      var R = I.nivel(g0, h); ctrl.h = h; ctrl.vol = R.V; if (R.poly.length < 3) return;
      var tris = [], i; for (i = 1; i + 1 < R.poly.length; i++) tris.push([[R.poly[0][0], h, R.poly[0][1]], [R.poly[i][0], h, R.poly[i][1]], [R.poly[i + 1][0], h, R.poly[i + 1][1]]]);
      malha = new T.Mesh(geom(tris), mW); malha.raycast = function () {}; g.add(malha); raioXAplica();
    }
    ctrl.nivel = function (f) { var h = g0.cotaFundo + (g0.NA - g0.cotaFundo) * Math.max(0, Math.min(1, f)); agua(Math.max(h, g0.cotaFundo + 1e-4)); };
    ctrl.raioX = function (on) { raioX = !!on; raioXAplica(); };
    agua(g0.NA); raioXAplica(); sc.add(g);
    ctrl.destruir = function () { sc.remove(g); g.traverse(function (o) { if (o.geometry && o.geometry.dispose) o.geometry.dispose(); }); mats.forEach(function (m) { m.dispose(); }); };
    return ctrl;
  }
  function ligar3d() { if (global.InfJanela) global.InfJanela.voltar(RAIZ);   /* a cena 3D usa o documento principal */
    var b = B(), c = b && b.cenaApresentacao ? b.cenaApresentacao() : null;
    if (!precisaRes()) return false;
    if (!c) { msg("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
    var r = cena3d(c, U.res, { raioX: U.raioX, esquematico: U.esquematico === true, ex: numeros(U.ex, ["cotaSoleira", "L"]), dreno: U.dreno }); if (!r.ok) { msg(r.motivo); return false; }
    U.cena = r; U.nivel3d = 1; try { if (b.desenharSempre) b.desenharSempre(true); } catch (e) {}
    try {   /* enquadra o tanque (a camera do BIM costuma olhar a origem, no nivel 0): guarda a posicao para devolver ao desligar */
      var cam = c.camera, ob = c.orbit, g0 = U.res.g, ct = centroDe(g0.F), R = 0; g0.Cout.forEach(function (q) { R = Math.max(R, Math.hypot(q[0] - ct[0], q[1] - ct[1])); }); R = Math.max(R, 8);
      if (cam && ob) { U.camSalva = { p: cam.position.clone(), t: ob.target.clone() }; ob.target.set(ct[0], g0.NA - 0.5, ct[1]); cam.position.set(ct[0] + R * 1.5, g0.NA + R * 1.1, ct[1] + R * 1.5); if (cam.far < R * 40) { cam.far = R * 40; cam.updateProjectionMatrix(); } ob.update(); }
    } catch (eC) {}
    var e2 = el("inf-tanque"); if (e2) e2.style.display = "none"; barraFaixa(); faixa().style.display = "flex"; return true;
  }
  function desligar3d(manterJanela) {
    if (anim) { global.clearInterval(anim); anim = null; }
    var f = el("inf-tanque-cena"); if (f) f.style.display = "none";
    if (U.cena) { try { U.cena.destruir(); } catch (e) {} U.cena = null; try { var cc = B().cenaApresentacao(); if (U.camSalva && cc && cc.camera && cc.orbit) { cc.camera.position.copy(U.camSalva.p); cc.orbit.target.copy(U.camSalva.t); cc.orbit.update(); } } catch (eR) {} U.camSalva = null; try { var b = B(); if (b && b.desenharSempre) b.desenharSempre(false); } catch (e2) {} }
    if (!manterJanela) { U.aberto = true; var e = el("inf-tanque"); if (e) { e.style.display = "flex"; atualizar(); } }
  }

  /* ---------------------------------------------------------- abrir e fechar */
  function atualizar() { if (!U.aberto) return; montar(); painel(); barraAbas(); desenhar(); var e = el("it-msg"); if (e) e.textContent = U.msg.join("\n"); }
  function abrir() {
    if (RAIZ && global.InfJanela && global.InfJanela.destacada(RAIZ)) { try { RAIZ.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }   /* já está na janela separada */
    if (!DOC() || !IT()) return false;
    if (!U.res && !U.sujo) carregarDaObra();
    U.aberto = true; montar(); el("inf-tanque").style.display = "flex";
    try { if (global.InfJanela) global.InfJanela.adotar(el("inf-tanque"), { tipo: "inf-tanque", aoFechar: fechar, aoRedimensionar: desenhar }); } catch (eJan) {}
    atualizar(); global.setTimeout(atualizar, 60); return true;
  }
  function fechar() { if (global.InfJanela) global.InfJanela.voltar(RAIZ); if (U.sujo && contornoPts()) { try { salvar(); } catch (e) {} } desligar3d(true); U.aberto = false; var e = el("inf-tanque"); if (e) e.style.display = "none"; }

  var InfTanqueUI = {
    ativo: previa, abrir: abrir, fechar: fechar, atualizar: atualizar, calcular: calcular, _U: U, _dados: dadosDoc, _terreno: terrenoFn, _acao: acao, _entradaAuto: entradaAuto, _salvar: salvar, _carregar: carregarDaObra, _paraTela: paraTela, _paraMundo: paraMundo,
    configurar: function (o) { Object.keys(o || {}).forEach(function (k) { if (["p", "r", "enc", "ch", "ex", "bal"].indexOf(k) >= 0) Object.keys(o[k]).forEach(function (j) { U[k][j] = String(o[k][j]); }); else U[k] = o[k]; }); invalidar(); atualizar(); },
    aba: function (a) { U.aba = a; barraAbas(); desenhar(); }, cena3d: function (on) { return on === false ? (desligar3d(), true) : ligar3d(); },
    registrar: function (reg) {
      var Rb = global.BimRibbon;
      if (!previa() || !Rb || !IT() || !reg) return false;
      Rb.acrescentar("massa-terreno", "Massa e terreno", "Lagos e tanques", [
        { id: "inf-tanque-abrir", rotulo: "Tanque\nescavado", icone: "planta", grande: true, dica: "Projete um tanque escavado ou lago (piscicultura) sobre o terreno medido: desenhe o contorno, informe o fundo, o nível d'água e os critérios (com a fonte), veja a escavação, o aterro do dique, o volume d'água e a curva cota-volume; faça os testes de água (encher, chuva, extravasor, balanço mensal) e gere memorial e pranchas." }
      ], "anotar");
      reg["inf-tanque-abrir"] = function () { abrir(); return true; };
      return true;
    }
  };
  global.InfTanqueUI = InfTanqueUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfTanqueUI;
})(typeof window !== "undefined" ? window : this);
