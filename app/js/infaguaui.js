/* =====================================================================
 * infaguaui.js — A TELA "SIMULAR CHUVA" (INF-H1, NativBIM Infra; prévia `?previa=modelador`), aba "Massa e terreno" / disciplina Infraestrutura.
 * O motor é js/infagua.js (puro), a corrida roda em js/infaguaworker.js, o desenho em js/infaguaviz.js e o memorial em js/infaguamemorial.js.
 *
 * UMA JANELA: à esquerda os dados (superfície, chuva IDF com fonte, tempo, resolução, bordas, materiais com fonte, sumidouros) e o botão Simular
 * (barra de progresso e Cancelar); à direita as vistas — Água em 3D · Lâmina agora · Lâmina máxima · Velocidade máxima · Risco h·v · Hidrograma —
 * com a linha do tempo (play/pause, velocidade, minuto atual) embaixo e o resumo. NADA aqui muda o modelo: é só leitura da superfície escolhida.
 *
 * REGRA DOS NÚMEROS: a IDF é sempre ENTRADA do projetista, com a fonte. O n de Manning e o CN vêm de um PADRÃO EDITÁVEL com fonte e página (js/infaguatabelas.js,
 * TR-55/USDA-NRCS 1986) escolhido pelo nome do material e pelo grupo hidrológico do solo; o que o usuário digitar prevalece e fica marcado como 'informado'.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* JANELA SEPARADA (js/infjanela.js): o nó raiz pode estar em OUTRO documento (2º monitor). Nada aqui busca por global.document: DOC() é o documento do próprio nó,
     e mousemove/mouseup/resize passam por OUVIR, que liga o mesmo ouvinte também à janela nova. ⚠ Voltar a usar global.document quebra o canvas na janela separada. */
  var RAIZ = null;
  function DOC() { return (RAIZ && RAIZ.ownerDocument) || global.document; }
  function OUVIR(ev, fn) { if (global.InfJanela) global.InfJanela.ouvir("inf-agua", ev, fn); else global.addEventListener(ev, fn); }
  function IA() { return global.InfAgua || null; }
  function IS() { return global.InfSuperficie || null; }
  function BTm() { return global.BimTerreno || null; }
  function B() { return global.BIM || null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function n2(v, c) { var x = Number(v); return isFinite(x) ? x.toFixed(c == null ? 2 : c).replace(".", ",") : "—"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function pnum(s) { var v = Number(String(s == null ? "" : s).replace(",", ".")); return isFinite(v) && String(s).trim() !== "" ? v : NaN; }
  function estado() { var b = B(), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }

  var U = {
    aberto: false, supId: null, final: false, grupoSolo: "B", chuvaModo: "idf", idf: { K: "", a: "", b: "", c: "", fonte: "" }, Tr: "", durMin: "60", passoMin: "5", mmh: "", posPico: "0,5",
    tFimMin: "120", res: "2", maxCel: 120000, bordas: { "x-": "parede", "x+": "parede", "z-": "parede", "z+": "parede" }, mat: {}, sumi: [], ligarDren: false, aba: "3d", tempoS: 0, tocando: false, velX: 300,
    rodando: false, prog: 0, msg: [], resultado: null, quadros: [], grade: null, cfgUsada: null, viz: null, job: null, pend: []
  };

  /* ---------------------------------------------------------- dados da obra */
  function listaSup() { var st = estado(); return st && st.terreno && IS() ? IS().listar(st.terreno) : []; }
  function supAtiva() { var L = listaSup(); if (!L.length) return null; var a = L.filter(function (s) { return String(s.id) === String(U.supId); })[0]; if (!a) { a = L[0]; U.supId = a.id; } return a; }
  function plataformasFinais(st, S, topoId) {
    var out = [], T = BTm(); if (!st || !st.terreno || !T) return out;
    arr(st.terreno.plataformas).forEach(function (p) {
      if (!p.ok || String(p.topoHost) !== String(topoId)) return;
      var rt = null; try { rt = p.talude && p.talude.ativo === true ? T.taludeDe(st, p.id) : null; } catch (e) { rt = null; }
      var sf = null;
      if (rt && rt._m && rt.simples && global.InfTerraplenagem) { if (!rt._sf) { try { var s0 = global.InfTerraplenagem.superficieFinal(S, rt); if (s0) Object.defineProperty(rt, "_sf", { value: s0, enumerable: false, configurable: true }); } catch (e2) {} } sf = rt._sf || null; }
      out.push({ id: p.id, cota: p.cota, contorno: arr(p.contorno).map(function (q) { return [q.x, q.z]; }), talude: sf ? arr(sf.talude).map(function (t) { return t.tri; }) : [] });
    });
    return out;
  }
  function dentro(P, x, z) { var d = false; for (var a = 0, b = P.length - 1; a < P.length; b = a++) if (((P[a][1] > z) !== (P[b][1] > z)) && (x < (P[b][0] - P[a][0]) * (z - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0])) d = !d; return d; }
  function naTri(t, x, z) {   /* t = [x,y,z ×3]; devolve a cota ou null */
    var ax = t[0], az = t[2], bx = t[3], bz = t[5], cx = t[6], cz = t[8], den = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(den) < 1e-14) return null;
    var l1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / den, l2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / den, l3 = 1 - l1 - l2;
    if (l1 < -1e-9 || l2 < -1e-9 || l3 < -1e-9) return null;
    return l1 * t[1] + l2 * t[4] + l3 * t[7];
  }
  var NOME_BASE = "Terreno natural", NOME_PLAT = "Plataforma", NOME_TAL = "Talude";
  function nomesMateriais() {
    var st = estado(), a = supAtiva(), nomes = [NOME_BASE];
    arr(st && st.terreno && st.terreno.subregioes).forEach(function (s) { if (s.ok && txt(s.material) && nomes.indexOf(txt(s.material)) < 0 && (!a || String(s.topoHost) === String(a.id))) nomes.push(txt(s.material)); });
    if (U.final && a) { var pf = plataformasFinais(st, a.S, a.id); if (pf.length) nomes.push(NOME_PLAT); if (pf.some(function (p) { return p.talude.length; })) nomes.push(NOME_TAL); }
    return nomes;
  }
  function linhaMat(nome) {
    var L = U.mat[nome];
    if (!L) L = U.mat[nome] = { n: "", metodo: "scs", cn: "", lambda: "0,2", f0: "", fc: "", k: "", fonte: "", auto: true };
    /* linha vazia salva por versão antiga, ou ainda no padrão: recebe/atualiza o padrão com fonte (a mudança do grupo do solo reflete aqui) */
    if (L.auto === undefined && L.n === "" && L.cn === "" && L.fonte === "") L.auto = true;
    if (L.auto) {
      var T = global.InfAguaTabelas, p = T ? T.padraoMaterial(nome, U.grupoSolo) : null;
      if (p) { L.n = String(p.n).replace(".", ","); L.cn = String(p.cn); L.fonte = p.fonte; L.metodo = L.metodo === "horton" ? "horton" : "scs"; }
    }
    return L;
  }
  /* o terreno que a água vê: a superfície escolhida (ou ela com as plataformas e taludes), a cota e o material em cada ponto */
  function montarEntrada() {
    var a = supAtiva(), st = estado(), T = BTm(); if (!a || !T) return null;
    var S = a.S, pf = U.final ? plataformasFinais(st, S, a.id) : [], subs = arr(st && st.terreno && st.terreno.subregioes).filter(function (s) { return s.ok && String(s.topoHost) === String(a.id); });
    var nomes = nomesMateriais(), idx = {}; nomes.forEach(function (n, i) { idx[n] = i; });
    var tri = []; pf.forEach(function (p) { p.talude.forEach(function (t) { tri.push(t); }); });
    function cota(x, z) {
      for (var i = 0; i < pf.length; i++) if (dentro(pf[i].contorno, x, z)) return pf[i].cota;
      for (var k = 0; k < tri.length; k++) { var t = tri[k]; if (x < Math.min(t[0], t[3], t[6]) || x > Math.max(t[0], t[3], t[6]) || z < Math.min(t[2], t[5], t[8]) || z > Math.max(t[2], t[5], t[8])) continue; var y = naTri(t, x, z); if (y != null) return y; }
      return T.cota(S, x, z);
    }
    function mat(x, z) {
      var i, k;
      for (i = 0; i < pf.length; i++) if (dentro(pf[i].contorno, x, z)) return idx[NOME_PLAT];
      for (k = 0; k < tri.length; k++) { var t = tri[k]; if (x < Math.min(t[0], t[3], t[6]) || x > Math.max(t[0], t[3], t[6]) || z < Math.min(t[2], t[5], t[8]) || z > Math.max(t[2], t[5], t[8])) continue; if (naTri(t, x, z) != null) return idx[NOME_TAL]; }
      var m = 0; subs.forEach(function (s) { if (idx[txt(s.material)] != null && dentro(arr(s.contorno).map(function (q) { return [q.x, q.z]; }), x, z)) m = idx[txt(s.material)]; });
      return m;
    }
    var x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    S.P.forEach(function (q) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < z0) z0 = q[1]; if (q[1] > z1) z1 = q[1]; });
    return { S: S, nome: a.nome, cota: cota, mat: mat, nomes: nomes, caixa: [x0, z0, x1, z1], final: U.final && pf.length > 0, plataformas: pf.length };
  }
  function celulasEstimadas() { var e = montarEntrada(); if (!e) return 0; var d = pnum(U.res); if (!(d > 0)) return 0; return Math.ceil((e.caixa[2] - e.caixa[0]) / d) * Math.ceil((e.caixa[3] - e.caixa[1]) / d); }

  /* a chuva */
  function chuvaAtual() {
    var Ia = IA(); if (!Ia) return { ok: false, motivo: "Motor da água não carregou." };
    var dur = pnum(U.durMin), passo = pnum(U.passoMin);
    if (U.chuvaModo === "constante") { var m = pnum(U.mmh); if (!(m > 0) || !(dur > 0)) return { ok: false, motivo: "Informe a intensidade (mm/h) e a duração (min)." }; return Ia.chuvaConstante(m, dur); }
    var idf = { K: pnum(U.idf.K), a: pnum(U.idf.a), b: pnum(U.idf.b), c: pnum(U.idf.c) }, Tr = pnum(U.Tr);
    if (!isFinite(idf.K) || !isFinite(idf.a) || !isFinite(idf.b) || !isFinite(idf.c)) return { ok: false, motivo: "pendente: informe a IDF da cidade com a fonte (K, a, b e c)." };
    if (!(Tr > 0)) return { ok: false, motivo: "pendente: informe o tempo de retorno (Tr) do projeto, com a fonte." };
    return Ia.hietogramaBlocos(idf, Tr, dur, passo, pnum(U.posPico) > 0 ? pnum(U.posPico) : 0.5);
  }
  function pendencias() {
    var p = [], c = chuvaAtual(), e = montarEntrada();
    if (!e) p.push("Não há superfície de terreno na obra (crie em Massa e terreno ou importe um LandXML).");
    if (!c.ok) p.push(c.motivo);
    else if (U.chuvaModo === "idf" && !txt(U.idf.fonte).trim()) p.push("Falta a FONTE da equação IDF (cidade, autor, ano) — o memorial sai com pendência.");
    nomesMateriais().forEach(function (nm) {
      var L = linhaMat(nm);
      if (!(pnum(L.n) > 0)) p.push("'" + nm + "': informar o n de Manning com fonte.");
      if (L.metodo === "scs" && !(pnum(L.cn) > 0 && pnum(L.cn) <= 100)) p.push("'" + nm + "': informar o CN com fonte.");
      if (L.metodo === "horton" && !(pnum(L.f0) >= 0 && pnum(L.fc) >= 0 && pnum(L.k) > 0 && L.f0 !== "" && L.fc !== "")) p.push("'" + nm + "': informar f0, fc e k (Horton) com fonte.");
      if (!txt(L.fonte).trim()) p.push("'" + nm + "': falta a FONTE dos valores (o memorial sai com pendência).");
    });
    if (!(pnum(U.res) > 0)) p.push("Informe a resolução da grade (m).");
    if (!(pnum(U.tFimMin) > 0)) p.push("Informe o tempo total simulado (min).");
    return p;
  }
  /* pendência de FONTE não impede rodar (os números são do usuário); falta de n, CN ou chuva impede */
  function impeditivas(p) { return p.filter(function (s) { return !/FONTE|fonte dos valores/.test(s); }); }

  /* LIGAÇÃO COM A DRENAGEM (INF-6): bocas de lobo e galeria da janela Drenagem pluvial viram sumidouros "dinâmicos" (captam pela lâmina que chega e pela capacidade da galeria). */
  function dadosDren() { var D = global.InfDrenUI; return D && D.acoplamento ? D.acoplamento() : null; }
  function drenStatus() {
    var AC = global.InfDrenAcopla, d = dadosDren();
    if (!AC || !AC.daDrenagem) return { ok: false, motivo: "O acoplamento com a drenagem não carregou." };
    if (!d) return { ok: false, motivo: "A janela Drenagem pluvial não está disponível." };
    var a = AC.daDrenagem(d, {}); return a.ok ? { ok: true, nBocas: a.sumidouros.length, ac: a } : { ok: false, motivo: a.motivo };
  }
  function montarCfg() {
    var e = montarEntrada(), ch = chuvaAtual(), Ia = IA(); if (!e || !ch.ok) return null;
    var g = Ia.montarGrade(e.cota, e.mat, e.caixa, pnum(U.res), { maxCelulas: U.maxCel });
    if (!g.ok) return { erro: g.motivo };
    var mats = e.nomes.map(function (nm) {
      var L = linhaMat(nm), o = { nome: nm, n: pnum(L.n), metodo: L.metodo === "horton" ? "horton" : (L.metodo === "nenhum" ? "nenhum" : "scs") };
      if (o.metodo === "scs") { o.cn = pnum(L.cn); o.lambda = isFinite(pnum(L.lambda)) ? pnum(L.lambda) : 0.2; } else if (o.metodo === "horton") { o.f0 = pnum(L.f0); o.fc = pnum(L.fc); o.k = pnum(L.k); }
      return o;
    });
    var tFim = Math.max(pnum(U.tFimMin), (ch.passoS * ch.mmh.length) / 60) * 60;
    var cfg = { classesRisco: global.InfAguaTabelas ? global.InfAguaTabelas.limitesRisco() : [], x0: g.x0, z0: g.z0, dx: g.dx, nx: g.nx, nz: g.nz, zb: g.zb, ativo: g.ativo, mat: g.mat, materiais: mats, chuva: { mmh: ch.mmh, passoS: ch.passoS }, bordas: U.bordas,
      sumidouros: U.sumi.map(function (s) { return { x: s.x, z: s.z, qmax: s.qmax }; }), tFim: tFim, passoSaidaS: Math.max(10, Math.round(tFim / 200)), avisos: g.avisos };
    var dren = null;
    if (U.ligarDren) {
      var ds = drenStatus();
      if (!ds.ok) return { erro: "Ligar à drenagem: " + ds.motivo };
      dren = ds.ac; cfg.sumidouros = cfg.sumidouros.concat(dren.sumidouros.map(function (s) { return { id: s.id, x: s.x, z: s.z, qmax: s.qmax, qfn: s.qfn }; }));
      cfg.avisos = (cfg.avisos || []).concat(arr(dren.avisos));
    }
    return { cfg: cfg, grade: g, entrada: e, chuva: ch, dren: dren };
  }

  /* ---------------------------------------------------------- janela */
  function css() {
    if (DOC().getElementById("inf-agua-css")) return;
    var st = DOC().createElement("style"); st.id = "inf-agua-css";
    st.textContent =
      "#inf-agua{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1320px,calc(100vw - 20px));height:min(800px,calc(100vh - 56px));background:#fff;color:#1b2a1b;border:1px solid #8fb0c4;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
      "#inf-agua .ia-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#0f4c75,#1b6ca8);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-agua .ia-topo span{flex:1}" +
      "#inf-agua .ia-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      "#inf-agua .ia-corpo{flex:1;display:flex;min-height:0}#inf-agua .ia-esq{width:340px;border-right:1px solid #cfdde6;overflow:auto;padding:8px 12px 14px;background:#f5f9fc}#inf-agua .ia-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
      "#inf-agua h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#3a6a8a}" +
      "#inf-agua select,#inf-agua input[type=text]{font:inherit;padding:2px 4px;border:1px solid #aac2d0;border-radius:4px;background:#fff;color:#1b2a1b;box-sizing:border-box}" +
      "#inf-agua .ia-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-agua .ia-l label{width:92px;color:#3b556a;flex:none}#inf-agua .ia-l input[type=text]{width:70px}#inf-agua .ia-l input.ia-w{flex:1;width:auto}" +
      "#inf-agua .ia-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #7fa6bd;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#12324a}#inf-agua .ia-bt:hover{background:#e6f1f8}#inf-agua .ia-bt.on{background:#1b6ca8;color:#fff;border-color:#1b6ca8}#inf-agua .ia-bt.pri{background:#1b6ca8;color:#fff;border-color:#14537f;font-weight:600}#inf-agua .ia-bt[disabled]{opacity:.5;cursor:default}" +
      "#inf-agua .ia-mt{border-collapse:collapse;width:100%;font-size:12px}#inf-agua .ia-mt td,#inf-agua .ia-mt th{border-bottom:1px solid #dbe6ed;padding:2px 3px;text-align:left}#inf-agua .ia-mt input[type=text]{width:46px}#inf-agua .ia-mt input.ia-f{width:100%}" +
      "#inf-agua .ia-abas{display:flex;gap:4px;padding:7px 10px;border-bottom:1px solid #cfdde6;flex-wrap:wrap;background:#fbfdfe}" +
      "#inf-agua .ia-vista{flex:1;min-height:0;position:relative;background:#cfe0ea}#inf-agua .ia-vista canvas.ia-cv2{position:absolute;left:0;top:0;width:100%;height:100%}" +
      "#inf-agua .ia-vleg{position:absolute;right:10px;top:10px;background:rgba(255,255,255,.92);border:1px solid #b6cad6;border-radius:8px;padding:6px 10px;min-width:210px;font-size:11px}" +
      "#inf-agua .ia-leg b{display:block;margin-bottom:3px;font-size:11px}#inf-agua .ia-rampa{height:10px;border:1px solid rgba(0,0,0,.25);border-radius:3px}#inf-agua .ia-rampa-n{display:flex;justify-content:space-between;font-size:10px;margin-top:2px}#inf-agua .ia-leg small{color:#52707f}" +
      "#inf-agua .ia-tempo{display:flex;align-items:center;gap:8px;padding:7px 12px;border-top:1px solid #cfdde6;background:#fbfdfe}#inf-agua .ia-tempo input[type=range]{flex:1}#inf-agua .ia-rel{font-variant-numeric:tabular-nums;min-width:150px;text-align:right;font-weight:600;color:#12324a}" +
      "#inf-agua .ia-res{display:flex;gap:14px;padding:8px 12px;border-top:1px solid #cfdde6;min-height:96px;max-height:150px;overflow:auto;background:#fff}#inf-agua .ia-res canvas{width:340px;height:90px;flex:none;border:1px solid #cfdde6;border-radius:4px}" +
      "#inf-agua .ia-res table{border-collapse:collapse}#inf-agua .ia-res td{padding:1px 8px 1px 0}#inf-agua .ia-res td:nth-child(odd){color:#52707f}" +
      "#inf-agua .ia-barra{height:8px;background:#dbe6ed;border-radius:4px;overflow:hidden;margin:6px 0}#inf-agua .ia-barra i{display:block;height:100%;width:0;background:#1b6ca8}" +
      "#inf-agua .ia-msg{margin-top:6px;font-size:12px;color:#12324a;white-space:pre-wrap}#inf-agua .ia-pend{color:#8a4b00;font-size:12px;margin:2px 0}#inf-agua .ia-ok{color:#1d6b32}" +
      "#inf-agua-cena{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99985;display:none;align-items:center;gap:8px;padding:8px 12px;background:rgba(255,255,255,.96);color:#12324a;border:1px solid #8fb0c4;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:13px/1.3 'Segoe UI',Arial,sans-serif;max-width:calc(100vw - 20px)}#inf-agua-cena input[type=range]{width:min(360px,30vw)}#inf-agua-cena select,#inf-agua-cena button{font:inherit;padding:4px 9px;border:1px solid #7fa6bd;border-radius:6px;background:#fff;color:#12324a;cursor:pointer}#inf-agua-cena button.pri{background:#1b6ca8;color:#fff;border-color:#14537f}#inf-agua-cena .ia-rel{font-variant-numeric:tabular-nums;min-width:140px;font-weight:600}#inf-agua-cena .ia-tit{font-weight:700;color:#0f4c75}" +
      "#inf-agua .ia-rot{position:absolute;left:10px;bottom:8px;background:rgba(255,255,255,.88);border:1px solid #b6cad6;border-radius:6px;padding:3px 8px;font-size:11px;color:#2b4a5e}";
    DOC().head.appendChild(st);
  }
  function montar() {
    var d = DOC(); css();
    var el = d.getElementById("inf-agua"); if (el) return el;
    el = d.createElement("div"); el.id = "inf-agua"; RAIZ = el;
    el.innerHTML = "<div class='ia-topo'><span>Simular chuva — água correndo na superfície</span><button class='ia-x' data-ia='fechar' title='Fechar'>&times;</button></div>" +
      "<div class='ia-corpo'><div class='ia-esq' id='ia-esq'></div><div class='ia-dir'><div class='ia-abas' id='ia-abas'></div>" +
      "<div class='ia-vista' id='ia-vista'><div id='ia-v3d' style='position:absolute;left:0;top:0;right:0;bottom:0'></div><canvas class='ia-cv2' id='ia-cv2' style='display:none'></canvas><div class='ia-vleg' id='ia-vleg'></div><div class='ia-rot' id='ia-rot'></div></div>" +
      "<div class='ia-tempo' id='ia-tempo'></div><div class='ia-res' id='ia-res'></div></div></div>";
    d.body.appendChild(el);
    el.addEventListener("click", function (e) {
      var t = e.target; if (t && (t.tagName === "SELECT" || t.tagName === "INPUT" || t.tagName === "OPTION")) return;
      while (t && t !== el && !(t.getAttribute && t.getAttribute("data-ia"))) t = t.parentNode;
      if (t && t !== el && t.getAttribute) acao(t.getAttribute("data-ia"), t);
    });
    el.addEventListener("change", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-iac")) mudou(t.getAttribute("data-iac"), t); });
    el.addEventListener("input", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-iat") === "t") { U.tempoS = Number(t.value); U.tocando = false; aplicarTempo(); } });
    OUVIR("resize", function () { if (U.aberto) { desenharVista(); } });
    return el;
  }
  function campo(rot, chave, val, dica, larg) {
    return "<div class='ia-l'><label>" + rot + "</label><input type='text' data-iac='" + chave + "' value='" + esc(val) + "'" + (dica ? " placeholder='" + esc(dica) + "'" : "") + (larg ? " class='ia-w'" : "") + "></div>";
  }
  function painel() {
    var h = [], L = listaSup(), a = supAtiva(), e = el("ia-esq"); if (!e) return;
    var rol = e.scrollTop;
    h.push("<h4>Superfície</h4>");
    if (!L.length) h.push("<div class='ia-msg'>Nenhuma superfície ainda. Crie o terreno em Massa e terreno ou importe um LandXML (botão Superfícies).</div>");
    else {
      h.push("<select data-iac='sup' style='width:100%'>" + L.map(function (s) { return "<option value='" + esc(s.id) + "'" + (a && String(a.id) === String(s.id) ? " selected" : "") + ">" + esc(s.nome) + "</option>"; }).join("") + "</select>");
      h.push("<div class='ia-l'><input type='checkbox' id='ia-final' data-iac='final'" + (U.final ? " checked" : "") + "> <label for='ia-final' style='width:auto'>Com plataformas e taludes (superfície final)</label></div>");
    }
    h.push("<h4>Chuva</h4>");
    h.push("<div class='ia-l'><label>Tipo</label><select data-iac='chuvaModo'><option value='idf'" + (U.chuvaModo === "idf" ? " selected" : "") + ">Chuva de projeto (IDF)</option><option value='constante'" + (U.chuvaModo === "constante" ? " selected" : "") + ">Intensidade constante</option></select></div>");
    if (U.chuvaModo === "idf") {
      h.push("<div class='ia-msg' style='margin:0 0 3px'>i (mm/h) = K · Tr<sup>a</sup> / (t + b)<sup>c</sup>, t em min</div>");
      h.push("<div class='ia-l'><label>K · a · b · c</label><input type='text' size='5' data-iac='idf.K' value='" + esc(U.idf.K) + "' style='width:54px'><input type='text' data-iac='idf.a' value='" + esc(U.idf.a) + "' style='width:44px'><input type='text' data-iac='idf.b' value='" + esc(U.idf.b) + "' style='width:44px'><input type='text' data-iac='idf.c' value='" + esc(U.idf.c) + "' style='width:44px'></div>");
      h.push(campo("Fonte da IDF", "idf.fonte", U.idf.fonte, "cidade, autor, ano", true));
      h.push(campo("Tr (anos)", "Tr", U.Tr));
      h.push(campo("Passo (min)", "passoMin", U.passoMin));
      h.push(campo("Pico em (0–1)", "posPico", U.posPico));
    } else h.push(campo("Intensidade (mm/h)", "mmh", U.mmh));
    h.push(campo("Duração (min)", "durMin", U.durMin));
    var ch = chuvaAtual();
    if (ch.ok) h.push("<div class='ia-msg ia-ok'>Chuva total " + n2(ch.totalMm, 1) + " mm · pico " + n2(ch.picoMmh, 0) + " mm/h</div>");
    h.push("<h4>Simulação</h4>");
    h.push(campo("Tempo total (min)", "tFimMin", U.tFimMin));
    h.push(campo("Resolução (m)", "res", U.res));
    h.push("<div class='ia-msg' style='margin:0'>≈ " + celulasEstimadas() + " células (limite " + U.maxCel + "; passa disso a resolução sobe sozinha)</div>");
    h.push("<h4>Bordas</h4>");
    [["x-", "Oeste (x−)"], ["x+", "Leste (x+)"], ["z-", "Norte (z−)"], ["z+", "Sul (z+)"]].forEach(function (b) {
      h.push("<div class='ia-l'><label>" + b[1] + "</label><select data-iac='borda' data-lado='" + b[0] + "'><option value='parede'" + (U.bordas[b[0]] === "parede" ? " selected" : "") + ">Parede</option><option value='livre'" + (U.bordas[b[0]] === "livre" ? " selected" : "") + ">Saída livre</option></select></div>");
    });
    h.push("<h4>Materiais (valores com fonte)</h4>");
    h.push("<div class='ia-l'><label>Grupo hidrológico do solo</label><select data-iac='grupoSolo'>" + ["A", "B", "C", "D"].map(function (g) { return "<option value='" + g + "'" + (U.grupoSolo === g ? " selected" : "") + ">" + g + "</option>"; }).join("") + "</select></div>");
    h.push("<table class='ia-mt'><tr><th>Material</th><th>n</th><th>Perda</th><th>CN</th><th>Fonte</th></tr>");
    nomesMateriais().forEach(function (nm) {
      var L2 = linhaMat(nm), ne = esc(nm);
      h.push("<tr><td>" + ne + "</td><td><input type='text' data-iac='mat' data-nm='" + ne + "' data-k='n' value='" + esc(L2.n) + "' placeholder='?'></td>" +
        "<td><select data-iac='mat' data-nm='" + ne + "' data-k='metodo'><option value='scs'" + (L2.metodo === "scs" ? " selected" : "") + ">SCS-CN</option><option value='horton'" + (L2.metodo === "horton" ? " selected" : "") + ">Horton</option><option value='nenhum'" + (L2.metodo === "nenhum" ? " selected" : "") + ">Nenhuma</option></select></td>" +
        "<td>" + (L2.metodo === "scs" ? "<input type='text' data-iac='mat' data-nm='" + ne + "' data-k='cn' value='" + esc(L2.cn) + "' placeholder='?'>" : (L2.metodo === "horton" ? "<input type='text' data-iac='mat' data-nm='" + ne + "' data-k='f0' value='" + esc(L2.f0) + "' placeholder='f0' title='f0, mm/h'><input type='text' data-iac='mat' data-nm='" + ne + "' data-k='fc' value='" + esc(L2.fc) + "' placeholder='fc' title='fc, mm/h'><input type='text' data-iac='mat' data-nm='" + ne + "' data-k='k' value='" + esc(L2.k) + "' placeholder='k' title='k, 1/h'>" : "—")) + "</td>" +
        "<td><input class='ia-f' type='text' data-iac='mat' data-nm='" + ne + "' data-k='fonte' value='" + esc(L2.fonte) + "' placeholder='livro, tabela, página'></td></tr>");
    });
    h.push("</table><div class='ia-msg' style='margin-top:2px'>Padrão editável: n da tabela 3-1 (p. 3-3) e CN das tabelas 2-2a (p. 2-5) e 2-2c (p. 2-7) do TR-55, USDA-NRCS, 2ª ed., 1986, para o grupo de solo escolhido (confirme o grupo do SEU solo; o padrão assume B) e para a cobertura que o nome do material sugere. Mude o que não servir e anote a fonte. A perda SCS usa Ia = λ·S com λ = 0,2.</div>");
    h.push("<h4>Sumidouros (boca de lobo)</h4>");
    U.sumi.forEach(function (s, i) { h.push("<div class='ia-l'>x " + n2(s.x, 1) + " · z " + n2(s.z, 1) + " · " + n2(s.qmax * 1000, 0) + " L/s <button class='ia-bt' data-ia='sumi-del' data-i='" + i + "'>remover</button></div>"); });
    h.push("<div class='ia-l'><input type='text' id='ia-sx' placeholder='x' style='width:52px'><input type='text' id='ia-sz' placeholder='z' style='width:52px'><input type='text' id='ia-sq' placeholder='L/s' style='width:52px'><button class='ia-bt' data-ia='sumi-add'>Adicionar</button></div>");
    h.push("<h4>Ligação com a drenagem</h4>");
    var dst = drenStatus();
    h.push("<div class='ia-l'><input type='checkbox' id='ia-dren' data-iac='ligarDren'" + (U.ligarDren ? " checked" : "") + (dst.ok ? "" : " disabled") + "> <label for='ia-dren' style='width:auto'>Ligar à drenagem</label></div>");
    h.push("<div class='ia-msg' style='margin-top:2px'>" + (dst.ok ? dst.nBocas + " boca(s) de lobo da janela Drenagem pluvial: cada uma engole pela lâmina que chega e pela capacidade da galeria; a sobra segue na rua. Roda na página (não no processo paralelo)." : esc(dst.motivo)) + "</div>");
    h.push("<h4>Executar</h4>");
    h.push(U.rodando ? "<button class='ia-bt' data-ia='cancelar'>Cancelar</button>" : "<button class='ia-bt pri' data-ia='simular'>Simular</button>");
    h.push("<button class='ia-bt' data-ia='csv'" + (U.resultado && U.resultado.ok ? "" : " disabled") + ">Baixar CSV</button><button class='ia-bt' data-ia='memorial'" + (U.resultado && U.resultado.ok ? "" : " disabled") + ">Memorial</button>");
    h.push("<div class='ia-barra'><i id='ia-prog' style='width:" + Math.round(U.prog * 100) + "%'></i></div>");
    U.pend = pendencias();
    U.pend.forEach(function (p) { h.push("<div class='ia-pend'>• " + esc(p) + "</div>"); });
    if (U.msg.length) h.push("<div class='ia-msg' id='ia-msg'>" + esc(U.msg.join("\n")) + "</div>");
    e.innerHTML = h.join(""); e.scrollTop = rol;
  }
  function el(id) { return DOC().getElementById(id); }
  function msg(m) { U.msg = m ? (Array.isArray(m) ? m : [m]) : []; var e = el("ia-msg"); if (e) e.textContent = U.msg.join("\n"); else painel(); }

  function mudou(k, t) {
    var v = t.value;
    if (k === "sup") { U.supId = v; U.resultado = null; U.quadros = []; destruirViz(); }
    else if (k === "final") { U.final = !!t.checked; }
    else if (k === "ligarDren") { U.ligarDren = !!t.checked; U.resultado = null; }
    else if (k === "chuvaModo") U.chuvaModo = v;
    else if (k.indexOf("idf.") === 0) U.idf[k.slice(4)] = v;
    else if (k === "borda") U.bordas[t.getAttribute("data-lado")] = v;
    else if (k === "mat") { var nm = t.getAttribute("data-nm"), kk = t.getAttribute("data-k"), LM = linhaMat(nm.replace(/&amp;/g, "&")); LM[kk] = v; if (kk === "n" || kk === "cn" || kk === "fonte") LM.auto = false; }   /* digitou: vale o do usuário */
    else if (k === "grupoSolo") U.grupoSolo = v;
    else U[k] = v;
    try { global.localStorage.setItem("orcapro:infagua:v1", JSON.stringify({ idf: U.idf, Tr: U.Tr, durMin: U.durMin, passoMin: U.passoMin, tFimMin: U.tFimMin, res: U.res, mat: U.mat, grupoSolo: U.grupoSolo, chuvaModo: U.chuvaModo, mmh: U.mmh, bordas: U.bordas })); } catch (e) {}
    painel();
  }
  function carregarSalvo() {
    try { var s = JSON.parse(global.localStorage.getItem("orcapro:infagua:v1") || "null"); if (s) Object.keys(s).forEach(function (k) { U[k] = s[k]; }); } catch (e) {}
  }

  /* ---------------------------------------------------------- vistas */
  var ABAS = [["3d", "Água em 3D"], ["agora", "Lâmina agora"], ["lamina", "Lâmina máxima"], ["vel", "Velocidade máxima"], ["risco", "Risco h·v"], ["hidro", "Hidrograma"]];
  function barraAbas() {
    var e = el("ia-abas"); if (!e) return;
    e.innerHTML = ABAS.map(function (a) { return "<button class='ia-bt" + (U.aba === a[0] ? " on" : "") + "' data-ia='aba' data-a='" + a[0] + "'>" + a[1] + "</button>"; }).join("") +
      "<span style='flex:1'></span><button class='ia-bt' data-ia='cena3d' title='Põe a água animada dentro da vista 3D do projeto, sobre o terreno, as plataformas e os taludes' " + (U.resultado && U.resultado.ok ? "" : "disabled") + ">Mostrar na cena 3D</button><button class='ia-bt' data-ia='fluxo'>Traços: " + (U.particulas === false ? "desligados" : "ligados") + "</button><button class='ia-bt' data-ia='exag'>Exagero: " + (U.exag || 1) + "×</button>";
  }
  function destruirViz() { if (U.viz && U.viz.destruir) U.viz.destruir(); U.viz = null; }
  function garantirViz() {
    if (U.viz || !U.grade) return U.viz;
    var Z = global.InfAguaViz; if (!Z) return null;
    /* ⚠ a simulação continua rodando com a janela fechada (a Cena 3D a consome): sem o contêiner da vista 3D não há o que criar.
       Sem esta guarda o onQuadro de cada quadro estourava "appendChild de null" (e2e-infcena no instalado 0.11.0). */
    var box = el("ia-v3d"); if (!box) return null;
    var v = Z.criar(box, { exagero: U.exag || 1, particulas: U.particulas !== false, depurar: !!U.depurar });
    if (!v.ok) { box.innerHTML = "<div class='ia-msg' style='padding:20px'>" + esc(v.motivo) + " As vistas em planta e o hidrograma continuam disponíveis.</div>"; return null; }
    v.definirGrade(U.grade); U.quadros.forEach(function (q) { v.addQuadro(q); });
    v.aoQuadro = function (dt) { if (U.tocando) avancarTempo(dt); };
    U.viz = v; v.setTempo(U.tempoS); v.iniciar(); return v;
  }
  function tempoMax() { var Q = U.quadros; return Q.length ? Q[Q.length - 1].t : 0; }
  function avancarTempo(dt) {
    var tm = tempoMax(); U.tempoS += dt * U.velX; if (U.tempoS >= tm) { U.tempoS = tm; if (!U.rodando) U.tocando = false; } aplicarTempo();
  }
  function aplicarTempo() {
    if (U.viz) U.viz.setTempo(U.tempoS);
    if (U.cena) U.cena.setTempo(U.tempoS);
    var tm = tempoMax(), s = el("ia-slider"), r = el("ia-rel"), s2 = el("iac-slider"), r2 = el("iac-rel");
    if (s2) { s2.max = tm; s2.value = U.tempoS; }
    if (r2) r2.textContent = "t = " + n2(U.tempoS / 60, 1) + " min de " + n2(tm / 60, 0); if (s) { s.max = tm; s.value = U.tempoS; }
    if (r) r.textContent = "t = " + n2(U.tempoS / 60, 1) + " min de " + n2(tm / 60, 0);
    if (U.aba === "agora" || U.aba === "hidro") { if (U._ultDesenho !== Math.round(U.tempoS / 10)) { U._ultDesenho = Math.round(U.tempoS / 10); desenharVista(); } }
  }
  function barraTempo() {
    var e = el("ia-tempo"); if (!e) return;
    e.innerHTML = "<button class='ia-bt' data-ia='play'>" + (U.tocando ? "Pausar" : "Reproduzir") + "</button><button class='ia-bt' data-ia='inicio'>|&lt;</button>" +
      "<select data-iac='velX'>" + [[60, "1 min/s"], [300, "5 min/s"], [600, "10 min/s"], [1800, "30 min/s"]].map(function (o) { return "<option value='" + o[0] + "'" + (Number(U.velX) === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>" +
      "<input type='range' id='ia-slider' data-iat='t' min='0' max='" + tempoMax() + "' step='1' value='" + U.tempoS + "'><span class='ia-rel' id='ia-rel'></span>";
    aplicarTempo();
  }
  function campoAtual() {
    var q = U.quadros, t = U.tempoS, i = 0; while (i < q.length - 1 && q[i + 1].t <= t) i++;
    var f = q[i]; if (!f) return null; var h = new Float32Array(f.h.length); for (var k = 0; k < h.length; k++) h[k] = f.h[k] / 2000; return h;
  }
  function desenharVista() {
    var cv = el("ia-cv2"), v3 = el("ia-v3d"), leg = el("ia-vleg"), rot = el("ia-rot"), Z = global.InfAguaViz; if (!cv) return;
    var r = U.resultado, g = U.grade;
    v3.style.display = U.aba === "3d" ? "block" : "none"; cv.style.display = U.aba === "3d" ? "none" : "block";
    var cl = [];
    if (U.aba === "3d") {
      if (g && !U.viz) garantirViz();
      if (U.viz) { U.viz.opcoes.particulas = U.particulas !== false; U.viz.opcoes.exagero = U.exag || 1; }
      cl.push("<div class='ia-leg'><b>Profundidade da água</b><div class='ia-rampa' style='background:linear-gradient(90deg,rgb(115,189,219),rgb(8,51,102))'></div><div class='ia-rampa-n'><span>raso</span><span>fundo</span></div><small>Traços e ondulação seguem a velocidade. Velocidade dos traços ampliada " + (U.viz ? U.viz.opcoes.fluxoVisual : 6) + "× (efeito visual).</small></div>");
      rot.textContent = g ? "Arraste: girar · Shift ou botão direito: mover · roda: aproximar" : "Rode a simulação para ver a água";
    } else if (U.aba === "hidro") {
      rot.textContent = ""; desenharHidro(cv);
      cl.push("<div class='ia-leg'><b>Hidrograma na(s) saída(s)</b><small>Azul: chuva (mm/h). Linha: vazão que sai pelas bordas livres (m³/s)." + (r && r.ok ? " Pico " + n2(r.resumo.picoQ, 3) + " m³/s aos " + n2(r.resumo.tPicoS / 60, 1) + " min." : "") + "</small></div>");
    } else if (g && Z) {
      var classes = null, campo = null, ramp = "lamina", un = "m", rotulo = "", casas = 2, max = null;
      if (U.aba === "agora") { campo = campoAtual(); rotulo = "Lâmina de água agora"; max = r && r.ok ? Math.max(r.resumo.hMax, 0.05) : null; }
      else if (r && r.ok) {
        if (U.aba === "lamina") { campo = r.hmax; rotulo = "Lâmina máxima"; }
        else if (U.aba === "vel") { campo = r.vmax; ramp = "velocidade"; un = "m/s"; rotulo = "Velocidade máxima"; }
        else { campo = r.rmax; ramp = "risco"; un = "m²/s"; rotulo = "Risco h·v (lâmina × velocidade) máximo"; if (r.cmax && global.InfAguaTabelas) classes = r.cmax; }
      }
      if (campo) {
        var L = Z.mapa(cv, g, campo, { rampa: ramp, max: max, classes: classes, limiar: ramp === "lamina" ? 0.005 : (ramp === "velocidade" ? 0.01 : 0.002) });
        if (classes) { var TB = global.InfAguaTabelas; cl.push(Z.legendaClassesHtml(TB.risco, r.resumo.areaClasse, TB.riscoFonte)); }
        else cl.push(Z.legendaHtml(L, rotulo, un + (U.aba === "agora" ? " · em t = " + n2(U.tempoS / 60, 1) + " min" : "") + (ramp === "velocidade" ? " — onde a lâmina passou de 1 cm" : ""), casas));
        rot.textContent = "";
      } else { var c2 = cv.getContext("2d"); cv.width = cv.clientWidth; cv.height = cv.clientHeight; c2.fillStyle = "#e8f0f5"; c2.fillRect(0, 0, cv.width, cv.height); c2.fillStyle = "#3b556a"; c2.font = "14px sans-serif"; c2.fillText(r ? "Sem dados." : "Rode a simulação para ver este mapa.", 20, 30); rot.textContent = ""; }
    }
    leg.innerHTML = cl.join(""); leg.style.display = cl.length ? "block" : "none";
    rot.style.display = rot.textContent ? "block" : "none";
  }
  function desenharHidro(cv) {
    var r = U.resultado, c = cv.getContext("2d"), W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(global.devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); c.scale(dpr, dpr); c.fillStyle = "#fbfdfe"; c.fillRect(0, 0, W, H);
    c.font = "12px sans-serif"; c.fillStyle = "#3b556a";
    if (!r || !r.ok) { c.fillText("Rode a simulação para ver o hidrograma.", 20, 30); return; }
    grafico(c, 50, 20, W - 80, H - 60, r.hidrograma, r.resumo.tS, true, U.tempoS);
  }
  /* gráfico: chuva em barras (de cima para baixo) e vazão em linha; marca o instante atual */
  function grafico(c, x0, y0, w, h, hid, tFim, rotulos, tAtual) {
    var qmax = 0, imax = 0; hid.forEach(function (p) { if (p[1] > qmax) qmax = p[1]; if (p[2] > imax) imax = p[2]; }); if (!(qmax > 0)) qmax = 1; if (!(imax > 0)) imax = 1;
    c.strokeStyle = "#9fb7c6"; c.lineWidth = 1; c.strokeRect(x0, y0, w, h);
    function X(t) { return x0 + t / tFim * w; }
    c.fillStyle = "rgba(60,130,200,.45)";
    for (var i = 1; i < hid.length; i++) { var a = hid[i - 1][0], b = hid[i][0], bh = hid[i][2] / imax * h * 0.4; c.fillRect(X(a), y0, Math.max(1, X(b) - X(a)), bh); }
    c.strokeStyle = "#0b3a66"; c.lineWidth = 2; c.beginPath();
    hid.forEach(function (p, k) { var xx = X(p[0]), yy = y0 + h - p[1] / (qmax * 1.1) * h; if (k) c.lineTo(xx, yy); else c.moveTo(xx, yy); }); c.stroke();
    if (tAtual != null) { c.strokeStyle = "#d9534f"; c.lineWidth = 1; c.beginPath(); c.moveTo(X(tAtual), y0); c.lineTo(X(tAtual), y0 + h); c.stroke(); }
    if (rotulos) {
      c.fillStyle = "#3b556a"; c.font = "11px sans-serif";
      for (var k2 = 0; k2 <= 4; k2++) { c.fillText(n2(qmax * 1.1 * k2 / 4, 3), 4, y0 + h - k2 / 4 * h + 4); c.fillText(n2(tFim / 60 * k2 / 4, 0), x0 + k2 / 4 * w - 6, y0 + h + 14); }
      c.fillText("m³/s", 4, y0 - 6); c.fillText("min", x0 + w - 22, y0 + h + 28);
    }
  }
  function resumo() {
    var e = el("ia-res"); if (!e) return; var r = U.resultado;
    if (!r) { e.innerHTML = "<div class='ia-msg'>Preencha os dados e clique em Simular.</div>"; return; }
    if (!r.ok) { e.innerHTML = "<div class='ia-msg'>" + esc(r.erro || "Falhou.") + "</div>"; return; }
    var s = r.resumo, b = s.balanco;
    e.innerHTML = "<table><tr><td>Chuva</td><td>" + n2(b.chuva, 0) + " m³ (" + n2(s.chuvaMm, 1) + " mm)</td><td>Pico na saída</td><td>" + n2(s.picoQ, 3) + " m³/s aos " + n2(s.tPicoS / 60, 1) + " min</td></tr>" +
      "<tr><td>Infiltrado</td><td>" + n2(b.infiltrado, 0) + " m³ (" + n2(b.chuva > 0 ? b.infiltrado / b.chuva * 100 : 0, 0) + " %)</td><td>Lâmina máxima</td><td>" + n2(s.hMax, 2) + " m</td></tr>" +
      "<tr><td>Saiu pelas bordas</td><td>" + n2(b.saida, 0) + " m³</td><td>Velocidade máxima</td><td>" + n2(s.vMax, 2) + " m/s</td></tr>" +
      "<tr><td>Nos sumidouros</td><td>" + n2(b.sumidouros, 0) + " m³</td><td>Risco h·v máximo</td><td>" + n2(s.hvMax, 2) + " m²/s</td></tr>" +
      "<tr><td>Ainda na superfície</td><td>" + n2(b.armazenado, 0) + " m³</td><td>Erro do balanço de massa</td><td>" + n2(b.erroRel * 100, 4) + " %</td></tr>" +
      (U.drenResumo ? "<tr><td>Rede: captado</td><td>" + n2(U.drenResumo.capturado, 0) + " m³</td><td title='indicador, não é volume: por passo, o menor entre a demanda da boca e a água na célula dela, menos o captado; a água empocada é contada de novo a cada passo'>Excedente estimado na rua (indicador)</td><td>" + n2(U.drenResumo.devolvidoARua, 0) + " m³ · " + U.drenResumo.trechosSobrecarregados.length + " trecho(s) sobrecarregado(s)</td></tr>" : "") + "</table><canvas id='ia-hg'></canvas>";
    var cv = el("ia-hg"); if (cv) { var dpr = 1; cv.width = 340; cv.height = 90; var c = cv.getContext("2d"); c.fillStyle = "#fff"; c.fillRect(0, 0, 340, 90); grafico(c, 6, 6, 328, 78, r.hidrograma, s.tS, false, null); }
  }

  /* ---------------------------------------------------------- ações */
  function simular() {
    if (U.rodando) return false;
    var p = pendencias(), imp = impeditivas(p);
    if (imp.length) { msg(["Não dá para simular ainda:"].concat(imp.slice(0, 6))); return false; }
    var m = montarCfg(); if (!m || m.erro) { msg(m && m.erro ? m.erro : "Não foi possível montar a grade."); return false; }
    destruirViz(); U.quadros = []; U.resultado = null; U.tempoS = 0; U.tocando = false; U.prog = 0; U.rodando = true; U.grade = { x0: m.grade.x0, z0: m.grade.z0, dx: m.grade.dx, nx: m.grade.nx, nz: m.grade.nz, zb: m.grade.zb, ativo: m.grade.ativo };
    U.cfgUsada = m; U.t0 = Date.now(); U.msg = [m.grade.nAtivas + " células ativas de " + m.grade.dx.toFixed(2).replace(".", ",") + " m; simulando " + n2(m.cfg.tFim / 60, 0) + " min…"].concat(m.grade.avisos || []);
    painel(); barraTempo(); desenharVista();
    var Wk = global.InfAguaWorker;
    U.job = Wk.rodar(m.cfg, { quadros: 90, naPagina: m.dren ? "a captação da drenagem roda na página" : "" }, {
      onQuadro: function (i, t, q) { U.quadros.push(q); if (U.viz) U.viz.addQuadro(q); else if (U.aba === "3d" && U.grade) garantirViz(); if (U.seguir !== false) { U.tempoS = t; } aplicarTempo(); },
      onProgresso: function (t, tf) { U.prog = t / tf; var b = el("ia-prog"); if (b) b.style.width = Math.round(U.prog * 100) + "%"; },
      onFim: function (r) {
        U.rodando = false; U.job = null; U.prog = 1; U.resultado = r; U.drenResumo = (m.dren && r.ok) ? global.InfDrenAcopla.resumo(m.dren) : null;
        if (r.ok) { U.msg = ["Pronto em " + n2(r.ms / 1000, 1) + " s (" + (r.modo === "worker" ? "processo paralelo" : "na página") + ")."].concat(r.avisos || []); if (U.quadros.length) { U.tempoS = 0; } }
        else U.msg = [r.erro || "Falhou."].concat(r.pendencias || []);
        painel(); barraTempo(); resumo(); desenharVista();
      }
    });
    return true;
  }
  function cancelar() { if (U.job && U.job.cancelar) U.job.cancelar(); U.job = null; U.rodando = false; msg("Simulação cancelada."); painel(); }
  function baixar(nome, texto, tipo) {
    try { var blob = new global.Blob([texto], { type: tipo || "text/csv;charset=utf-8" }), a = DOC().createElement("a"); a.href = global.URL.createObjectURL(blob); a.download = nome; DOC().body.appendChild(a); a.click(); global.setTimeout(function () { try { DOC().body.removeChild(a); global.URL.revokeObjectURL(a.href); } catch (e) {} }, 500); return true; } catch (e) { return false; }
  }
  function csv() {
    var r = U.resultado; if (!r || !r.ok) return null;
    var l = ["tempo_min;vazao_saida_m3_s;intensidade_mm_h"];
    r.hidrograma.forEach(function (p) { l.push([p[0] / 60, p[1], p[2]].map(function (v) { return (Math.round(v * 1e5) / 1e5).toString().replace(".", ","); }).join(";")); });
    return l.join("\r\n");
  }
  function dadosMemorial() {
    var m = U.cfgUsada, r = U.resultado, st = estado(); if (!m || !r || !r.ok) return null;
    return { superficie: m.entrada.nome, final: m.entrada.final, grade: { dx: m.grade.dx, nx: m.grade.nx, nz: m.grade.nz, ativas: m.grade.nAtivas }, chuva: { modo: U.chuvaModo, idf: U.idf, Tr: U.Tr, durMin: U.durMin, passoMin: U.passoMin, mmh: U.mmh, totalMm: m.chuva.totalMm, picoMmh: m.chuva.picoMmh },
      materiais: m.cfg.materiais.map(function (mt) { var L = linhaMat(mt.nome); return { nome: mt.nome, n: mt.n, metodo: mt.metodo, cn: mt.cn, lambda: mt.lambda, f0: mt.f0, fc: mt.fc, k: mt.k, fonte: L.fonte }; }),
      bordas: U.bordas, sumidouros: U.sumi, drenagem: U.drenResumo || null, tFimMin: m.cfg.tFim / 60, resumo: r.resumo, avisos: (m.grade.avisos || []).concat(r.avisos || []), obra: st && st.obra ? st.obra : null };
  }
  function acao(a, t) {
    if (a === "fechar") fechar();
    else if (a === "simular") simular();
    else if (a === "cancelar") cancelar();
    else if (a === "aba") { U.aba = t.getAttribute("data-a"); barraAbas(); desenharVista(); }
    else if (a === "play") { if (!U.quadros.length) return; if (U.tempoS >= tempoMax() - 1e-6 && !U.rodando) U.tempoS = 0; U.tocando = !U.tocando; U.seguir = false; barraTempo(); if (U.aba !== "3d" && U.tocando) tocarSemViz(); }
    else if (a === "inicio") { U.tempoS = 0; aplicarTempo(); }
    else if (a === "fluxo") { U.particulas = U.particulas === false; barraAbas(); desenharVista(); }
    else if (a === "exag") { var seq = [1, 2, 3, 5]; U.exag = seq[(seq.indexOf(U.exag || 1) + 1) % seq.length]; barraAbas(); desenharVista(); }
    else if (a === "cena3d") { if (U.cena) desligarCena(); else ligarCena(); }
    else if (a === "csv") { var s = csv(); if (s) { baixar("hidrograma-chuva.csv", s); toast("Hidrograma baixado."); } }
    else if (a === "memorial") { var Mm = global.InfAguaMemorial, dd = dadosMemorial(); if (Mm && dd) { var rr = Mm.gerar(dd, {}); if (rr.ok) { try { var w = global.open("", "_blank"); if (w) { w.document.write(rr.html); w.document.close(); } else baixar("memorial-chuva.html", rr.html, "text/html;charset=utf-8"); } catch (e) { baixar("memorial-chuva.html", rr.html, "text/html;charset=utf-8"); } } } }
    else if (a === "sumi-add") {
      var x = pnum(el("ia-sx").value), z = pnum(el("ia-sz").value), q = pnum(el("ia-sq").value) / 1000;
      if (isFinite(x) && isFinite(z) && q > 0) { U.sumi.push({ x: x, z: z, qmax: q }); painel(); } else msg("Informe x, z e a vazão máxima em L/s.");
    }
    else if (a === "sumi-del") { U.sumi.splice(Number(t.getAttribute("data-i")), 1); painel(); }
  }
  /* nas vistas em planta o relógio da reprodução roda aqui (a do 3D roda dentro do visualizador) */
  function tocarSemViz() {
    var ult = Date.now();
    (function laco() { if (!U.tocando || U.aba === "3d") return; var n = Date.now(); avancarTempo((n - ult) / 1000); ult = n; barraTempo(); if (U.tocando) global.setTimeout(laco, 120); })();
  }
  function atualizar() { if (!U.aberto) return; montar(); painel(); barraAbas(); barraTempo(); resumo(); desenharVista(); }
  function abrir() {
    if (RAIZ && global.InfJanela && global.InfJanela.destacada(RAIZ)) { try { RAIZ.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }   /* já está na janela separada */
    if (!DOC() || !IA()) return false;
    carregarSalvo(); U.aberto = true; montar(); el("inf-agua").style.display = "flex";
    try { if (global.InfJanela) global.InfJanela.adotar(el("inf-agua"), { tipo: "inf-agua", aoFechar: fechar, aoRedimensionar: desenharVista }); } catch (eJan) {}
    atualizar(); global.setTimeout(atualizar, 60); return true;
  }
  /* ---------------------------------------------------------- a água na CENA 3D do BIM (js/infaguacena.js): a janela some, entra uma faixa com a linha do tempo */
  function faixaCena() {
    var d = DOC(), f = d.getElementById("inf-agua-cena");
    if (!f) {
      f = d.createElement("div"); f.id = "inf-agua-cena"; d.body.appendChild(f);
      f.addEventListener("click", function (e) { var t = e.target; while (t && t !== f && !(t.getAttribute && t.getAttribute("data-iac3"))) t = t.parentNode; if (t && t !== f) acaoCena(t.getAttribute("data-iac3")); });
      f.addEventListener("input", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-iac3") === "t") { U.tempoS = Number(t.value); U.tocando = false; aplicarTempo(); barraFaixa(); } });
      f.addEventListener("change", function (e) { var t = e.target; if (t && t.getAttribute && t.getAttribute("data-iac3") === "vel") { U.velX = Number(t.value); } });
    }
    return f;
  }
  function barraFaixa() {
    var f = faixaCena(), foco = DOC().activeElement, tinha = foco && foco.getAttribute && foco.getAttribute("data-iac3") === "t";
    f.innerHTML = "<span class='ia-tit'>Água na cena 3D</span><button class='pri' data-iac3='play'>" + (U.tocando ? "Pausar" : "Reproduzir") + "</button><button data-iac3='inicio' title='Voltar ao começo'>|&lt;</button>" +
      "<select data-iac3='vel'>" + [[60, "1 min/s"], [300, "5 min/s"], [600, "10 min/s"], [1800, "30 min/s"]].map(function (o) { return "<option value='" + o[0] + "'" + (Number(U.velX) === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>" +
      "<input type='range' id='iac-slider' data-iac3='t' min='0' max='" + tempoMax() + "' step='1' value='" + U.tempoS + "'><span class='ia-rel' id='iac-rel'></span>" +
      "<button data-iac3='tracos'>Traços: " + (U.particulas === false ? "desligados" : "ligados") + "</button><button data-iac3='janela'>Voltar à janela</button><button data-iac3='desligar'>Desligar</button>";
    aplicarTempo(); if (tinha) { var s = el("iac-slider"); if (s) s.focus(); }
  }
  function acaoCena(a) {
    if (a === "play") { if (U.tempoS >= tempoMax() - 1e-6) U.tempoS = 0; U.tocando = !U.tocando; U.seguir = false; barraFaixa(); }
    else if (a === "inicio") { U.tempoS = 0; aplicarTempo(); }
    else if (a === "tracos") { U.particulas = U.particulas === false; if (U.cena) U.cena.setParticulas(U.particulas !== false); barraFaixa(); }
    else if (a === "janela") { var cena = U.cena; desligarCena(true); if (cena) { var e = el("inf-agua"); if (e) e.style.display = "flex"; U.aberto = true; atualizar(); if (U.viz) U.viz.iniciar(); } }
    else if (a === "desligar") desligarCena();
  }
  function ligarCena() { if (global.InfJanela) global.InfJanela.voltar(RAIZ);   /* a cena 3D usa o documento principal */
    var Ce = global.InfAguaCena, b = B(), c = b && b.cenaApresentacao ? b.cenaApresentacao() : null;
    if (!Ce) { msg("O módulo da água na cena não carregou."); return false; }
    if (!c) { msg("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
    if (!U.resultado || !U.resultado.ok || !U.grade || !U.quadros.length) { msg("Rode a simulação antes de mostrar a água na cena."); return false; }
    var r = Ce.ligar(c, U.grade, U.quadros, { tempo: U.tempoS, particulas: U.particulas !== false });
    if (!r.ok) { msg(r.motivo); return false; }
    U.cena = r; r.aoQuadro = function (dt) { if (U.tocando) avancarTempo(dt); };
    try { if (b.desenharSempre) b.desenharSempre(true); } catch (e) {}
    if (U.viz) U.viz.parar();
    var e2 = el("inf-agua"); if (e2) e2.style.display = "none";
    barraFaixa(); faixaCena().style.display = "flex"; return true;
  }
  /* mantemJanela: o botão "Voltar à janela" reabre a janela sem perder o resultado */
  function desligarCena(mantemJanela) {
    var f = DOC().getElementById("inf-agua-cena"); if (f) f.style.display = "none";
    if (U.cena) { try { U.cena.destruir(); } catch (e) {} U.cena = null; try { var b = B(); if (b && b.desenharSempre) b.desenharSempre(false); } catch (e2) {} }
    U.tocando = false; if (!mantemJanela) U.aberto = false;
  }
  function fechar() { if (global.InfJanela) global.InfJanela.voltar(RAIZ); desligarCena(); U.aberto = false; U.tocando = false; if (U.viz) U.viz.parar(); var e = el("inf-agua"); if (e) e.style.display = "none"; }

  var InfAguaUI = {
    ativo: previa, abrir: abrir, fechar: fechar, cena3d: function (on) { return on === false ? (desligarCena(), true) : ligarCena(); }, atualizar: atualizar, simular: simular, _U: U, _linha: linhaMat, _montarCfg: montarCfg, _nomesMateriais: nomesMateriais, _drenStatus: drenStatus, _pendencias: pendencias, _csv: csv, _dadosMemorial: dadosMemorial,
    aba: function (a) { U.aba = a; barraAbas(); desenharVista(); }, tempo: function (t) { U.tempoS = t; U.tocando = false; U.seguir = false; aplicarTempo(); desenharVista(); },
    configurar: function (o) { Object.keys(o || {}).forEach(function (k) { if (k === "idf") Object.keys(o.idf).forEach(function (j) { U.idf[j] = o.idf[j]; }); else if (k === "mat") Object.keys(o.mat).forEach(function (n) { linhaMat(n); Object.keys(o.mat[n]).forEach(function (j) { U.mat[n][j] = o.mat[n][j]; }); }); else if (k === "bordas") Object.keys(o.bordas).forEach(function (j) { U.bordas[j] = o.bordas[j]; }); else U[k] = o[k]; }); atualizar(); },
    registrar: function (reg) {
      var R = global.BimRibbon;
      if (!previa() || !R || !IA() || !reg) return false;
      R.acrescentar("massa-terreno", "Massa e terreno", "Água", [
        { id: "inf-agua-abrir", rotulo: "Simular\nchuva", icone: "planta", grande: true, dica: "Chuva de projeto (equação IDF informada com a fonte) sobre a superfície do terreno: a água escoa pela física de águas rasas (esquema inercial local, Manning por material, infiltração SCS-CN ou Horton), com lâmina, velocidade, risco h·v, hidrograma e a água correndo no 3D. Os valores de n e CN são informados por você, com a fonte." }
      ], "anotar");
      reg["inf-agua-abrir"] = function () { abrir(); return true; };
      return true;
    }
  };
  global.InfAguaUI = InfAguaUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfAguaUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
