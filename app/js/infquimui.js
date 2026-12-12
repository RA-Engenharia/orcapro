/* =====================================================================
 * infquimui.js — A TELA "QUÍMICA E SEDIMENTO" (INF-H3, NativBIM Infra; prévia `?previa=modelador`), aba "Massa e terreno" / disciplina Infraestrutura.
 * O motor é js/infquim.js (puro), a corrida roda em js/infaguaworker.js (a água da INF-H1 com o gancho da qualidade), o memorial em js/infquimmemorial.js,
 * as pranchas A1 em js/infquimpranchas.js e o mapa de calor na cena 3D em js/infquimcena.js.
 *
 * USA A SUPERFÍCIE, A CHUVA, A GRADE, AS BORDAS E OS MATERIAIS DA JANELA "SIMULAR CHUVA" (js/infaguaui.js, INF-H1): a água é a mesma; aqui entram o USO DO SOLO por área,
 * os parâmetros de acúmulo e lavagem por poluente, o K, C e P da MUSLE, as sub-bacias e o método do LS. NADA muda o modelo: é só leitura da superfície.
 *
 * REGRA DOS NÚMEROS: NENHUM valor típico é embutido. Bmax, KB, NB, C1, C2, K, C e P são ENTRADA do projetista, com a fonte (obra, tabela, página); a fonte em branco vai como pendência no memorial e na prancha.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* JANELA SEPARADA (js/infjanela.js): o nó raiz pode estar em OUTRO documento (2º monitor). Nada aqui busca por global.document: DOC() é o documento do próprio nó. */
  var RAIZ = null;
  function DOC() { return (RAIZ && RAIZ.ownerDocument) || global.document; }
  function OUVIR(ev, fn) { if (global.InfJanela) global.InfJanela.ouvir("inf-quim", ev, fn); else global.addEventListener(ev, fn); }
  function HU() { return global.InfAguaUI || null; }
  function IQ() { return global.InfQuim || null; }
  function B() { return global.BIM || null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function n2(v, c) { var x = Number(v); return isFinite(x) ? x.toFixed(c == null ? 2 : c).replace(".", ",") : "—"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function pnum(s) { var v = Number(String(s == null ? "" : s).replace(",", ".")); return isFinite(v) && String(s).trim() !== "" ? v : NaN; }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }
  function el(id) { return DOC().getElementById(id); }

  var POLS = [{ id: "SST", nome: "Sólidos suspensos totais (SST)" }, { id: "DBO", nome: "DBO" }, { id: "N", nome: "Nitrogênio (N)" }, { id: "P", nome: "Fósforo (P)" }, { id: "MET", nome: "Metais" }];
  var FORMAS = [["exp", "Exponencial"], ["pot", "Potência"], ["sat", "Saturação"]];
  var Q = {
    aberto: false, aba: "acum", pol: { SST: true }, polMapa: "SST", par: {}, extras: [], subs: [], diasSecos: "", lsMetodo: "desmet-govers", mMB: "0,4", nMB: "1,3", musle: true, unidadeK: "", a: "11,8", b: "0,56", SDR: "1",
    rodando: false, prog: 0, msg: [], resultado: null, hidro: null, grade: null, cfgUsada: null, job: null, cena: null
  };

  /* ---------------------------------------------------------- dados */
  function usos() { var h = HU(); return (h && h._nomesMateriais ? h._nomesMateriais() : []).concat(Q.extras.map(function (e, i) { return txt(e.nome).trim() || ("Uso " + (i + 1)); })); }
  function parDe(uso) {
    var P = Q.par[uso]; if (!P) P = Q.par[uso] = { pol: {}, musle: { K: "", C: "", P: "", fonte: "" } };
    return P;
  }
  function linha(uso, pid) { var P = parDe(uso); if (!P.pol[pid]) P.pol[pid] = { nao: false, tipo: "exp", Bmax: "", KB: "", NB: "", C1: "", C2: "", fonte: "" }; return P.pol[pid]; }
  function selecionados() { return POLS.filter(function (p) { return Q.pol[p.id]; }); }
  function poligono(s) {
    var pts = []; txt(s).split(/[;\n]/).forEach(function (par) { var m = par.trim().split(/[\s]+/); if (m.length >= 2) { var x = pnum(m[0]), z = pnum(m[1]); if (isFinite(x) && isFinite(z)) pts.push([x, z]); } });
    return pts;
  }
  function dentro(P, x, z) { var d = false; for (var a = 0, b = P.length - 1; a < P.length; b = a++) if (((P[a][1] > z) !== (P[b][1] > z)) && (x < (P[b][0] - P[a][0]) * (z - P[a][1]) / (P[b][1] - P[a][1]) + P[a][0])) d = !d; return d; }
  function num(s) { var v = pnum(s); return isFinite(v) ? v : ""; }

  /* monta o que o motor precisa: o mapa de uso do solo, as sub-bacias, o LS e os parâmetros. { erro } se a água da H1 não monta. */
  function montar(semLS) {
    var h = HU(), Mq = IQ(); if (!h || !Mq) return { erro: "O motor da química ou a janela da água não carregou." };
    var m = h._montarCfg(); if (!m) return { erro: "Complete a superfície e a chuva na janela Simular chuva (ver as pendências dela)." }; if (m.erro) return { erro: m.erro };
    var g = m.grade, N = g.nx * g.nz, c, i, j, k, nomes = m.entrada.nomes.slice(), lu = new Uint8Array(N), sub = new Uint8Array(N), erros = [];
    for (c = 0; c < N; c++) lu[c] = g.mat[c];
    Q.extras.forEach(function (e, ix) {
      var P = poligono(e.poly), idx = nomes.length; nomes.push(txt(e.nome).trim() || ("Uso " + (ix + 1)));
      if (P.length < 3) { erros.push("Uso '" + nomes[idx] + "': o polígono precisa de 3 pontos ou mais (x z; x z; ...)."); return; }
      for (j = 0; j < g.nz; j++) for (i = 0; i < g.nx; i++) { c = j * g.nx + i; if (g.ativo[c] && dentro(P, g.x0 + (i + 0.5) * g.dx, g.z0 + (j + 0.5) * g.dx)) lu[c] = idx; }
    });
    var subNomes = ["Toda a área"];
    if (Q.subs.length) {
      subNomes = ["Demais áreas"];
      Q.subs.forEach(function (s, ix) {
        var P = poligono(s.poly); subNomes.push(txt(s.nome).trim() || ("Sub-bacia " + (ix + 1)));
        if (P.length < 3) { erros.push("Sub-bacia '" + subNomes[ix + 1] + "': o polígono precisa de 3 pontos ou mais."); return; }
        for (j = 0; j < g.nz; j++) for (i = 0; i < g.nx; i++) { c = j * g.nx + i; if (g.ativo[c] && dentro(P, g.x0 + (i + 0.5) * g.dx, g.z0 + (j + 0.5) * g.dx)) sub[c] = ix + 1; }
      });
    }
    var cont = new Float64Array(nomes.length); for (c = 0; c < N; c++) if (g.ativo[c]) cont[lu[c]]++;
    var P0 = selecionados(), classes = nomes.map(function (nm, ix) {
      var pr = parDe(nm), area = cont[ix] * g.dx * g.dx / 1e4, o = { nome: nm, areaHa: area, poluentes: {}, musle: { K: 0, C: 0, P: 0, fonte: "" } };
      if (!(cont[ix] > 0)) { P0.forEach(function (p) { o.poluentes[p.id] = null; }); return o; }   /* uso sem célula na grade: nada a exigir */
      P0.forEach(function (p) {
        var L = linha(nm, p.id); if (L.nao) { o.poluentes[p.id] = null; return; }
        o.poluentes[p.id] = { tipo: L.tipo, Bmax: num(L.Bmax), KB: num(L.KB), NB: num(L.NB), C1: num(L.C1), C2: num(L.C2), fonte: txt(L.fonte).trim() };
      });
      o.musle = { K: num(pr.musle.K), C: num(pr.musle.C), P: num(pr.musle.P), fonte: txt(pr.musle.fonte).trim() };
      return o;
    });
    var ls = null;
    if (Q.musle) {
      if (semLS) ls = new Float32Array(N);
      else { var r = Mq.fatorLS(g, { metodo: Q.lsMetodo, mMB: isFinite(pnum(Q.mMB)) ? pnum(Q.mMB) : 0.4, nMB: isFinite(pnum(Q.nMB)) ? pnum(Q.nMB) : 1.3 }); ls = r.ls; }
    }
    var cfgQ = { poluentes: P0.map(function (p) { return { id: p.id, nome: p.nome }; }), classes: classes, lu: lu, diasSecos: pnum(Q.diasSecos), sub: sub, subNomes: subNomes, ls: ls,
      musle: { ativo: !!Q.musle, a: isFinite(pnum(Q.a)) ? pnum(Q.a) : 11.8, b: isFinite(pnum(Q.b)) ? pnum(Q.b) : 0.56, SDR: isFinite(pnum(Q.SDR)) ? pnum(Q.SDR) : 1, unidadeK: Q.unidadeK } };
    return { m: m, cfgQ: cfgQ, erros: erros };
  }
  /* pendência de FONTE não impede rodar (os números são do usuário); campo em branco impede */
  function impeditivas(p) { return p.filter(function (s) { return !/FONTE|fonte dos valores/.test(s); }); }
  function pendenciasLeves() {
    var p = [], brancos = 0, h = HU(), semFonte = 0;
    if (h) impeditivas(h._pendencias()).forEach(function (s) { p.push("Água (Simular chuva): " + s); });
    if (!selecionados().length) p.push("Escolha ao menos um poluente.");
    if (Q.musle && Q.unidadeK !== "us" && Q.unidadeK !== "si") p.push("Informe a unidade do K da MUSLE (americano ou SI).");
    if (!(pnum(Q.diasSecos) >= 0)) p.push("Informe os dias secos antes da chuva (acúmulo inicial).");
    usos().forEach(function (u) {
      selecionados().forEach(function (pl) {
        var L = linha(u, pl.id); if (L.nao) return;
        ["Bmax", "KB", "C1", "C2"].concat(L.tipo === "pot" ? ["NB"] : []).forEach(function (k) { if (!isFinite(pnum(L[k]))) brancos++; });
        if (!txt(L.fonte).trim()) semFonte++;
      });
      if (Q.musle) { var mu = parDe(u).musle; ["K", "C", "P"].forEach(function (k) { if (!isFinite(pnum(mu[k]))) brancos++; }); if (!txt(mu.fonte).trim()) semFonte++; }
    });
    if (brancos) p.push(brancos + " parâmetro(s) em branco nos usos do solo (os usos sem célula na grade são dispensados ao rodar).");
    if (semFonte) p.push("FONTE em branco em " + semFonte + " linha(s): o memorial e a prancha saem com pendência.");
    return p;
  }

  /* ---------------------------------------------------------- janela */
  function css() {
    if (DOC().getElementById("inf-quim-css")) return;
    var st = DOC().createElement("style"); st.id = "inf-quim-css";
    st.textContent =
      "#inf-quim{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1360px,calc(100vw - 20px));height:min(820px,calc(100vh - 56px));background:#fff;color:#2a2418;border:1px solid #c9a96a;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
      "#inf-quim .iq-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#7c3f0c,#b45309);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-quim .iq-topo span{flex:1}" +
      "#inf-quim .iq-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      "#inf-quim .iq-corpo{flex:1;display:flex;min-height:0}#inf-quim .iq-esq{width:430px;border-right:1px solid #e2d3b6;overflow:auto;padding:8px 12px 14px;background:#fbf7ef}#inf-quim .iq-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
      "#inf-quim h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#8a5a1c}" +
      "#inf-quim select,#inf-quim input[type=text]{font:inherit;padding:2px 4px;border:1px solid #cdb48a;border-radius:4px;background:#fff;color:#2a2418;box-sizing:border-box}" +
      "#inf-quim .iq-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-quim .iq-l label{width:110px;color:#6b5636;flex:none}#inf-quim .iq-l input[type=text]{width:70px}#inf-quim .iq-l input.iq-w{flex:1;width:auto}" +
      "#inf-quim .iq-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #b99a5f;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#4a3410}#inf-quim .iq-bt:hover{background:#f6ead2}#inf-quim .iq-bt.on{background:#b45309;color:#fff;border-color:#b45309}#inf-quim .iq-bt.pri{background:#b45309;color:#fff;border-color:#8c3f06;font-weight:600}#inf-quim .iq-bt[disabled]{opacity:.5;cursor:default}" +
      "#inf-quim .iq-uso{border:1px solid #e2d3b6;border-radius:6px;padding:4px 6px;margin:5px 0;background:#fff}#inf-quim .iq-uso b{color:#7c3f0c}" +
      "#inf-quim .iq-mt{border-collapse:collapse;width:100%;font-size:12px}#inf-quim .iq-mt td,#inf-quim .iq-mt th{border-bottom:1px solid #efe3cb;padding:2px 2px;text-align:left}#inf-quim .iq-mt input[type=text]{width:42px}#inf-quim .iq-mt input.iq-f{width:100%}#inf-quim .iq-mt select{width:84px}" +
      "#inf-quim .iq-abas{display:flex;gap:4px;padding:7px 10px;border-bottom:1px solid #e2d3b6;flex-wrap:wrap;background:#fffdf8;align-items:center}" +
      "#inf-quim .iq-vista{flex:1;min-height:0;position:relative;background:#efe8d8}#inf-quim .iq-vista canvas{position:absolute;left:0;top:0;width:100%;height:100%}" +
      "#inf-quim .iq-vleg{position:absolute;right:10px;top:10px;background:rgba(255,255,255,.92);border:1px solid #d2bd93;border-radius:8px;padding:6px 10px;min-width:210px;font-size:11px}" +
      "#inf-quim .ia-leg b{display:block;margin-bottom:3px;font-size:11px}#inf-quim .ia-rampa{height:10px;border:1px solid rgba(0,0,0,.25);border-radius:3px}#inf-quim .ia-rampa-n{display:flex;justify-content:space-between;font-size:10px;margin-top:2px}#inf-quim .ia-leg small{color:#7a6642}" +
      "#inf-quim .iq-res{padding:8px 12px;border-top:1px solid #e2d3b6;min-height:96px;max-height:170px;overflow:auto;background:#fff}#inf-quim .iq-res table{border-collapse:collapse}#inf-quim .iq-res td{padding:1px 14px 1px 0}#inf-quim .iq-res td:nth-child(odd){color:#7a6642}" +
      "#inf-quim .iq-barra{height:8px;background:#efe3cb;border-radius:4px;overflow:hidden;margin:6px 0}#inf-quim .iq-barra i{display:block;height:100%;width:0;background:#b45309}" +
      "#inf-quim .iq-msg{margin-top:6px;font-size:12px;color:#4a3410;white-space:pre-wrap}#inf-quim .iq-pend{color:#8a4b00;font-size:12px;margin:2px 0}#inf-quim .iq-ok{color:#1d6b32}";
    DOC().head.appendChild(st);
  }
  function criarJanela() {
    var d = DOC(); css();
    var e = d.getElementById("inf-quim"); if (e) return e;
    e = d.createElement("div"); e.id = "inf-quim"; RAIZ = e;
    e.innerHTML = "<div class='iq-topo'><span>Química e sedimento — o que a chuva leva da superfície</span><button class='iq-x' data-iq='fechar' title='Fechar'>&times;</button></div>" +
      "<div class='iq-corpo'><div class='iq-esq' id='iq-esq'></div><div class='iq-dir'><div class='iq-abas' id='iq-abas'></div>" +
      "<div class='iq-vista' id='iq-vista'><canvas id='iq-cv'></canvas><div class='iq-vleg' id='iq-vleg'></div></div><div class='iq-res' id='iq-res'></div></div></div>";
    d.body.appendChild(e);
    e.addEventListener("click", function (ev) {
      var t = ev.target; if (t && (t.tagName === "SELECT" || t.tagName === "INPUT" || t.tagName === "OPTION")) return;
      while (t && t !== e && !(t.getAttribute && t.getAttribute("data-iq"))) t = t.parentNode;
      if (t && t !== e && t.getAttribute) acao(t.getAttribute("data-iq"), t);
    });
    e.addEventListener("change", function (ev) { var t = ev.target; if (t && t.getAttribute && t.getAttribute("data-iqc")) mudou(t.getAttribute("data-iqc"), t); });
    OUVIR("resize", function () { if (Q.aberto) desenhar(); });
    return e;
  }
  function campo(rot, chave, val, dica, larg) {
    return "<div class='iq-l'><label>" + rot + "</label><input type='text' data-iqc='" + chave + "' value='" + esc(val) + "'" + (dica ? " placeholder='" + esc(dica) + "'" : "") + (larg ? " class='iq-w'" : "") + "></div>";
  }
  function entrada(uso, pid, k, v, ph, tit) { return "<input type='text' data-iqc='par' data-uso='" + esc(uso) + "' data-p='" + pid + "' data-k='" + k + "' value='" + esc(v) + "' placeholder='" + (ph || "?") + "'" + (tit ? " title='" + esc(tit) + "'" : "") + ">"; }
  function painel() {
    var h = [], e = el("iq-esq"); if (!e) return; var rol = e.scrollTop, hu = HU(), pls = selecionados();
    h.push("<h4>Água (da janela Simular chuva)</h4>");
    h.push("<div class='iq-msg' style='margin:0'>A superfície, a chuva, a grade, as bordas e as perdas (n, CN) vêm da janela <b>Simular chuva</b>. Aqui entram o uso do solo e a química.</div>");
    h.push("<button class='iq-bt' data-iq='abrir-agua'>Abrir Simular chuva</button>");
    h.push("<h4>Poluentes</h4>");
    h.push(POLS.map(function (p) { return "<div class='iq-l'><input type='checkbox' id='iq-p-" + p.id + "' data-iqc='pol' data-id='" + p.id + "'" + (Q.pol[p.id] ? " checked" : "") + "> <label for='iq-p-" + p.id + "' style='width:auto'>" + esc(p.nome) + "</label></div>"; }).join(""));
    h.push(campo("Dias secos antes", "diasSecos", Q.diasSecos, "dias"));
    h.push("<h4>Usos do solo e parâmetros (valores com fonte)</h4>");
    h.push("<div class='iq-msg' style='margin:0 0 3px'>Acúmulo (kg/ha, t em dias): exponencial B = Bmax(1 − e<sup>−KB·t</sup>) · potência B = min(Bmax, KB·t<sup>NB</sup>) · saturação B = Bmax·t/(KB + t). Lavagem: w = C1·q<sup>C2</sup>·B (q em mm/h). SWMM, Vol. III (EPA/600/R-16/093), cap. 3 e 4. <b>Nenhum valor típico vem preenchido:</b> digite o seu e anote a fonte.</div>");
    usos().forEach(function (u) {
      var P = parDe(u);
      h.push("<div class='iq-uso'><b>" + esc(u) + "</b>");
      if (pls.length) {
        h.push("<table class='iq-mt'><tr><th>Poluente</th><th>Forma</th><th>Bmax</th><th>KB</th><th>NB</th><th>C1</th><th>C2</th></tr>");
        pls.forEach(function (p) {
          var L = linha(u, p.id), ne = esc(u);
          h.push("<tr><td>" + p.id + "<br><label style='font-size:10px'><input type='checkbox' data-iqc='nao' data-uso='" + ne + "' data-p='" + p.id + "'" + (L.nao ? " checked" : "") + "> não gera</label></td>" +
            (L.nao ? "<td colspan='6' style='color:#7a6642'>este uso não gera " + p.id + "</td></tr>" :
              "<td><select data-iqc='par' data-uso='" + ne + "' data-p='" + p.id + "' data-k='tipo'>" + FORMAS.map(function (f) { return "<option value='" + f[0] + "'" + (L.tipo === f[0] ? " selected" : "") + ">" + f[1] + "</option>"; }).join("") + "</select></td>" +
              "<td>" + entrada(u, p.id, "Bmax", L.Bmax, "kg/ha") + "</td><td>" + entrada(u, p.id, "KB", L.KB, "", L.tipo === "exp" ? "1/dia" : (L.tipo === "pot" ? "kg/ha por dia^NB" : "dias")) + "</td><td>" + (L.tipo === "pot" ? entrada(u, p.id, "NB", L.NB) : "—") + "</td><td>" + entrada(u, p.id, "C1", L.C1) + "</td><td>" + entrada(u, p.id, "C2", L.C2) + "</td></tr>" +
              "<tr><td colspan='7'><input class='iq-f' type='text' data-iqc='par' data-uso='" + ne + "' data-p='" + p.id + "' data-k='fonte' value='" + esc(L.fonte) + "' placeholder='fonte: livro, tabela, página, ou ensaio da obra'></td></tr>"));
        });
        h.push("</table>");
      }
      if (Q.musle) {
        h.push("<div class='iq-l'><label style='width:60px'>MUSLE</label>K <input type='text' data-iqc='mu' data-uso='" + esc(u) + "' data-k='K' value='" + esc(P.musle.K) + "' placeholder='?' style='width:44px'> C <input type='text' data-iqc='mu' data-uso='" + esc(u) + "' data-k='C' value='" + esc(P.musle.C) + "' placeholder='?' style='width:44px'> P <input type='text' data-iqc='mu' data-uso='" + esc(u) + "' data-k='P' value='" + esc(P.musle.P) + "' placeholder='?' style='width:44px'></div>");
        h.push("<input class='iq-f' type='text' style='width:100%' data-iqc='mu' data-uso='" + esc(u) + "' data-k='fonte' value='" + esc(P.musle.fonte) + "' placeholder='fonte do K, C e P (e a unidade do K)'>");
      }
      h.push("</div>");
    });
    h.push("<h4>Usos desenhados por área (polígono)</h4>");
    h.push("<div class='iq-msg' style='margin:0 0 3px'>Cada polígono vira um uso próprio por cima do material do terreno. Escreva os pontos em metros do projeto: <i>x z; x z; x z</i>.</div>");
    Q.extras.forEach(function (x, i) {
      h.push("<div class='iq-l'><input type='text' data-iqc='ex-nome' data-i='" + i + "' value='" + esc(x.nome) + "' placeholder='nome (ex.: Estacionamento)' style='width:120px'><input class='iq-w' type='text' data-iqc='ex-poly' data-i='" + i + "' value='" + esc(x.poly) + "' placeholder='x z; x z; x z'><button class='iq-bt' data-iq='ex-del' data-i='" + i + "'>x</button></div>");
    });
    h.push("<button class='iq-bt' data-iq='ex-add'>Adicionar uso por polígono</button>");
    h.push("<h4>Sub-bacias (MUSLE)</h4>");
    h.push("<div class='iq-msg' style='margin:0 0 3px'>Sem polígonos: uma só sub-bacia (toda a área). Com polígonos: um resultado por sub-bacia, e o que ficar fora vira \"Demais áreas\".</div>");
    Q.subs.forEach(function (x, i) {
      h.push("<div class='iq-l'><input type='text' data-iqc='sb-nome' data-i='" + i + "' value='" + esc(x.nome) + "' placeholder='nome' style='width:120px'><input class='iq-w' type='text' data-iqc='sb-poly' data-i='" + i + "' value='" + esc(x.poly) + "' placeholder='x z; x z; x z'><button class='iq-bt' data-iq='sb-del' data-i='" + i + "'>x</button></div>");
    });
    h.push("<button class='iq-bt' data-iq='sb-add'>Adicionar sub-bacia</button>");
    h.push("<h4>Erosão (MUSLE)</h4>");
    h.push("<div class='iq-l'><input type='checkbox' id='iq-mu' data-iqc='musle'" + (Q.musle ? " checked" : "") + "> <label for='iq-mu' style='width:auto'>Calcular a erosão (sed = a·(Q·qp)<sup>b</sup>·K·LS·C·P)</label></div>");
    if (Q.musle) {
      h.push("<div class='iq-l'><label>Método do LS</label><select data-iqc='lsMetodo'><option value='desmet-govers'" + (Q.lsMetodo === "desmet-govers" ? " selected" : "") + ">Desmet e Govers (1996)</option><option value='moore-burch'" + (Q.lsMetodo === "moore-burch" ? " selected" : "") + ">Moore e Burch (1986)</option></select></div>");
      if (Q.lsMetodo === "moore-burch") h.push(campo("m · n", "mMB", Q.mMB) .replace("</div>", "<input type='text' data-iqc='nMB' value='" + esc(Q.nMB) + "' style='width:48px'></div>"));
      h.push(campo("a · b", "a", Q.a).replace("</div>", "<input type='text' data-iqc='b' value='" + esc(Q.b) + "' style='width:48px'></div>"));
      h.push("<div class='iq-l'><label>Unidade do K</label><select data-iqc='unidadeK'><option value=''" + (!Q.unidadeK ? " selected" : "") + ">— escolha —</option><option value='us'" + (Q.unidadeK === "us" ? " selected" : "") + ">Americano: t·acre·h/(100 acre·pé·tonf·pol)</option><option value='si'" + (Q.unidadeK === "si" ? " selected" : "") + ">SI: t·h/(MJ·mm) (divide por 0,1317)</option></select></div>");
      h.push(campo("SDR", "SDR", Q.SDR));
      if (isFinite(pnum(Q.SDR)) && pnum(Q.SDR) !== 1) h.push("<div class='iq-pend'>• SDR diferente de 1: a MUSLE já estima o sedimento ENTREGUE na saída; o SDR conta a perda duas vezes.</div>");
      h.push("<div class='iq-msg' style='margin:0'>a = 11,8 e b = 0,56 (Q em m³, qp em m³/s, sedimento em t, K americano). K, C e P são seus, com a fonte; em SI o K é dividido por 0,1317. qp: com uma só sub-bacia é o pico na saída; com várias é o pico gerado, que tende a superestimar. LS com rampa limitada a 333 m (Winchell e Jackson, 2008, p. 107).</div>");
    }
    h.push("<h4>Executar</h4>");
    h.push(Q.rodando ? "<button class='iq-bt' data-iq='cancelar'>Cancelar</button>" : "<button class='iq-bt pri' data-iq='rodar'>Simular chuva com química</button>");
    var ok = Q.resultado && Q.resultado.ok;
    h.push("<button class='iq-bt' data-iq='memorial'" + (ok ? "" : " disabled") + ">Memorial</button><button class='iq-bt' data-iq='prancha'" + (ok ? "" : " disabled") + ">Prancha A1 (PDF)</button><button class='iq-bt' data-iq='csv'" + (ok ? "" : " disabled") + ">Baixar CSV</button>");
    h.push("<div class='iq-barra'><i id='iq-prog' style='width:" + Math.round(Q.prog * 100) + "%'></i></div>");
    pendenciasLeves().forEach(function (p) { h.push("<div class='iq-pend'>• " + esc(p) + "</div>"); });
    if (Q.msg.length) h.push("<div class='iq-msg' id='iq-msg'>" + esc(Q.msg.join("\n")) + "</div>");
    e.innerHTML = h.join(""); e.scrollTop = rol;
  }
  function msg(m) { Q.msg = m ? (Array.isArray(m) ? m : [m]) : []; var e = el("iq-msg"); if (e) e.textContent = Q.msg.join("\n"); else painel(); }

  function mudou(k, t) {
    var v = t.value, uso = t.getAttribute("data-uso"), i = Number(t.getAttribute("data-i"));
    if (k === "pol") { Q.pol[t.getAttribute("data-id")] = !!t.checked; if (!Q.pol[Q.polMapa]) { var s = selecionados()[0]; Q.polMapa = s ? s.id : "SST"; } Q.resultado = null; }
    else if (k === "nao") linha(uso, t.getAttribute("data-p")).nao = !!t.checked;
    else if (k === "par") linha(uso, t.getAttribute("data-p"))[t.getAttribute("data-k")] = v;
    else if (k === "mu") parDe(uso).musle[t.getAttribute("data-k")] = v;
    else if (k === "ex-nome") Q.extras[i].nome = v; else if (k === "ex-poly") Q.extras[i].poly = v;
    else if (k === "sb-nome") Q.subs[i].nome = v; else if (k === "sb-poly") Q.subs[i].poly = v;
    else if (k === "musle") Q.musle = !!t.checked;
    else if (k === "polMapa") { Q.polMapa = v; aplicarCena(); desenhar(); resumo(); return; }
    else Q[k] = v;
    salvar(); painel(); barraAbas();
  }
  function salvar() {
    try { global.localStorage.setItem("orcapro:infquim:v1", JSON.stringify({ pol: Q.pol, par: Q.par, extras: Q.extras, subs: Q.subs, diasSecos: Q.diasSecos, lsMetodo: Q.lsMetodo, mMB: Q.mMB, nMB: Q.nMB, musle: Q.musle, unidadeK: Q.unidadeK, a: Q.a, b: Q.b, SDR: Q.SDR })); } catch (e) {}
  }
  function carregarSalvo() {
    try { var s = JSON.parse(global.localStorage.getItem("orcapro:infquim:v1") || "null"); if (s) Object.keys(s).forEach(function (k) { Q[k] = s[k]; }); } catch (e) {}
  }

  /* ---------------------------------------------------------- vistas */
  var ABAS = [["acum", "Acúmulo antes da chuva"], ["lav", "Massa lavada"], ["eros", "Sedimento da MUSLE repartido (t/ha)"], ["ls", "Fator LS"], ["pol", "Polutograma"], ["sed", "Sedimentograma"], ["ff", "Primeira chuva"]];
  function barraAbas() {
    var e = el("iq-abas"); if (!e) return;
    e.innerHTML = ABAS.map(function (a) { return "<button class='iq-bt" + (Q.aba === a[0] ? " on" : "") + "' data-iq='aba' data-a='" + a[0] + "'>" + a[1] + "</button>"; }).join("") +
      "<span style='flex:1'></span><select data-iqc='polMapa' title='Poluente mostrado'>" + selecionados().map(function (p) { return "<option value='" + p.id + "'" + (Q.polMapa === p.id ? " selected" : "") + ">" + p.id + "</option>"; }).join("") + "</select>" +
      "<button class='iq-bt' data-iq='cena3d' title='Pinta o mapa de calor (acúmulo, massa lavada ou erosão) sobre o terreno na vista 3D do projeto' " + (Q.resultado && Q.resultado.ok ? "" : "disabled") + ">Mapa de calor na cena 3D: " + (Q.cena ? "ligado" : "desligado") + "</button>";
  }
  function indPol() { var r = Q.resultado, k, ix = 0; if (!r) return 0; for (k = 0; k < r.poluentes.length; k++) if (r.poluentes[k].id === Q.polMapa) ix = k; return ix; }
  function campoMapa() {
    var r = Q.resultado; if (!r || !r.ok) return null; var ip = indPol(), a = Q.aba;
    if (a === "acum") return { campo: r.mapas.acumuloInicial[ip], rampa: "acumulo", rot: "Acúmulo antes da chuva — " + Q.polMapa, un: "kg/ha" };
    if (a === "lav") return { campo: r.mapas.lavado[ip], rampa: "acumulo", rot: "Massa lavada no evento — " + Q.polMapa, un: "kg/ha" };
    if (a === "eros" && r.sedimento) return { campo: r.sedimento.erosao, rampa: "erosao", rot: "Sedimento da MUSLE repartido pelas células (total da sub-bacia, não a erosão bruta)", un: "t/ha" };
    if (a === "ls" && r.sedimento) return { campo: r.sedimento.ls, rampa: "erosao", rot: "Fator LS (" + (Q.lsMetodo === "moore-burch" ? "Moore e Burch" : "Desmet e Govers") + ")", un: "adimensional" };
    return null;
  }
  /* gráfico de linhas num retângulo do canvas; fundo = área suave (a vazão) normalizada */
  function grafico(c, x0, y0, w, h, o) {
    var xs = o.x, xm = 0, ym = 0, i, s, k;
    xs.forEach(function (v) { if (v > xm) xm = v; }); o.series.forEach(function (S) { S.y.forEach(function (v) { if (v > ym) ym = v; }); }); if (!(xm > 0)) xm = 1; if (!(ym > 0)) ym = 1; ym *= 1.1;
    c.strokeStyle = "#c9b48a"; c.lineWidth = 1; c.fillStyle = "#fffdf8"; c.fillRect(x0, y0, w, h); c.strokeRect(x0, y0, w, h);
    function X(v) { return x0 + v / xm * w; } function Y(v) { return y0 + h - v / ym * h; }
    if (o.fundo) { var fm = 0; o.fundo.y.forEach(function (v) { if (v > fm) fm = v; }); if (fm > 0) { c.fillStyle = "rgba(60,130,200,.18)"; c.beginPath(); c.moveTo(X(xs[0]), y0 + h); for (i = 0; i < xs.length; i++) c.lineTo(X(xs[i]), y0 + h - o.fundo.y[i] / fm * h * 0.5); c.lineTo(X(xs[xs.length - 1]), y0 + h); c.closePath(); c.fill(); } }
    c.font = "11px sans-serif"; c.fillStyle = "#6b5636";
    for (k = 0; k <= 4; k++) { c.fillText(n2(ym * k / 4, ym < 0.1 ? 3 : (ym < 10 ? 2 : 0)), x0 - 46, y0 + h - k / 4 * h + 4); c.fillText(n2(xm * k / 4, 0), x0 + k / 4 * w - 6, y0 + h + 14); }
    c.fillText(o.titulo + " (" + o.un + ")", x0, y0 - 6); c.fillText(o.xr || "min", x0 + w - 24, y0 + h + 28);
    o.series.forEach(function (S) { c.strokeStyle = S.cor; c.lineWidth = 2; c.beginPath(); for (i = 0; i < xs.length; i++) { if (i) c.lineTo(X(xs[i]), Y(S.y[i])); else c.moveTo(X(xs[i]), Y(S.y[i])); } c.stroke(); });
    if (o.extra) o.extra(c, X, Y);
  }
  function vazios(c, cv, texto) { c.fillStyle = "#efe8d8"; c.fillRect(0, 0, cv.width, cv.height); c.fillStyle = "#6b5636"; c.font = "14px sans-serif"; c.fillText(texto, 20, 30); }
  function desenhar() {
    var cv = el("iq-cv"), leg = el("iq-vleg"), Z = global.InfAguaViz; if (!cv) return;
    var r = Q.resultado, cl = [], a = Q.aba, W = cv.clientWidth || 800, H = cv.clientHeight || 500;
    if (!r || !r.ok) { cv.width = W; cv.height = H; vazios(cv.getContext("2d"), cv, "Preencha os usos do solo e clique em Simular chuva com química."); leg.style.display = "none"; return; }
    var ip = indPol();
    if (a === "acum" || a === "lav" || a === "eros" || a === "ls") {
      var cm = campoMapa();
      if (cm && Q.grade && Z) { var L = Z.mapa(cv, Q.grade, cm.campo, { rampa: cm.rampa, limiar: 0 }); cl.push(Z.legendaHtml(L, cm.rot, cm.un, a === "ls" ? 1 : 2)); }
      else { cv.width = W; cv.height = H; vazios(cv.getContext("2d"), cv, "Erosão e LS exigem a MUSLE ligada (caixa em Erosão)."); }
    } else {
      var dpr = Math.min(global.devicePixelRatio || 1, 2); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); var c = cv.getContext("2d"); c.scale(dpr, dpr); c.fillStyle = "#efe8d8"; c.fillRect(0, 0, W, H);
      var S = r.serie, tmin = S.t.map(function (t) { return t / 60; }), px = 70, pw = W - px - 270, hh = (H - 120) / 2;
      if (a === "pol") {
        var con = S.conc[ip], car = S.carga[ip];
        grafico(c, px, 30, pw, hh, { titulo: "Concentração no exutório — " + Q.polMapa, un: "mg/L", x: tmin, series: [{ y: con, cor: "#b45309" }], fundo: { y: S.Q } });
        grafico(c, px, 30 + hh + 60, pw, hh, { titulo: "Carga no exutório — " + Q.polMapa, un: "kg/s", x: tmin, series: [{ y: car, cor: "#7c3f0c" }], fundo: { y: S.Q } });
        cl.push("<div class='ia-leg'><b>Polutograma</b><small>Azul claro: vazão de saída (forma). A \"primeira chuva\" aparece como a concentração alta no começo da curva; veja a aba Primeira chuva.</small></div>");
      } else if (a === "sed") {
        if (!r.sedimento) { vazios(c, cv, "Sem MUSLE: ligue a erosão e rode de novo."); }
        else {
          var sg = r.sedimento.sedimentograma;
          grafico(c, px, 30, pw, hh, { titulo: "Sedimentograma", un: "t/h", x: sg.t.map(function (t) { return t / 60; }), series: [{ y: sg.tph, cor: "#b91c1c" }], fundo: { y: S.Q } });
          grafico(c, px, 30 + hh + 60, pw, hh, { titulo: "Concentração de sedimento", un: "mg/L", x: sg.t.map(function (t) { return t / 60; }), series: [{ y: sg.conc, cor: "#7f1d1d" }], fundo: { y: S.Q } });
          cl.push("<div class='ia-leg'><b>Sedimentograma</b><small>A MUSLE dá o total por evento; ele chega ao exutório na forma da vazão de saída (limitação declarada); por isso a concentração de sedimento é constante enquanto há vazão.</small></div>");
        }
      } else if (a === "ff") {
        var cvv = r.primeiraChuva[ip] ? r.primeiraChuva[ip].curva : [[0, 0]], ffv = r.primeiraChuva[ip] ? r.primeiraChuva[ip].ff30 : null;
        grafico(c, px, 30, Math.min(pw, H - 120), H - 120, { titulo: "Massa acumulada x volume acumulado — " + Q.polMapa, un: "fração", x: cvv.map(function (p) { return p[0] * 100; }), xr: "% do volume", series: [{ y: cvv.map(function (p) { return p[1]; }), cor: "#b45309" }, { y: cvv.map(function (p) { return p[0]; }), cor: "#9ca3af" }],
          extra: function (cc, X, Y) { cc.strokeStyle = "#d9534f"; cc.beginPath(); cc.moveTo(X(30), Y(0)); cc.lineTo(X(30), Y(1.1)); cc.stroke(); } });
        cl.push("<div class='ia-leg'><b>Primeira chuva (first flush)</b><small>Cinza: linha 1:1 (carga uniforme). " + (ffv == null ? "Sem carga exportada." : "FF30 = " + n2(ffv * 100, 1) + " % da carga nos primeiros 30 % do volume (linha vermelha).") + "</small></div>");
      }
    }
    leg.innerHTML = cl.join(""); leg.style.display = cl.length ? "block" : "none";
  }
  function resumo() {
    var e = el("iq-res"); if (!e) return; var r = Q.resultado;
    if (!r) { e.innerHTML = "<div class='iq-msg'>Preencha os dados e clique em Simular chuva com química.</div>"; return; }
    if (!r.ok) { e.innerHTML = "<div class='iq-msg'>" + esc(r.erro || "Falhou.") + "</div>"; return; }
    var ip = indPol(), T = r.totais[ip], F = r.primeiraChuva[ip], sd = r.sedimento;
    e.innerHTML = "<table><tr><td>" + esc(T.nome) + " no solo (antes)</td><td>" + n2(T.M0, 2) + " kg</td><td>Lavado no evento</td><td>" + n2(T.lavado, 2) + " kg (" + n2(T.M0 + T.adicionado > 0 ? T.lavado / (T.M0 + T.adicionado) * 100 : 0, 1) + " %)</td></tr>" +
      "<tr><td>Saiu pelo exutório</td><td>" + n2(T.exportado, 2) + " kg</td><td>Nas bocas de lobo</td><td>" + n2(T.sumidouros, 2) + " kg</td></tr>" +
      "<tr><td>Ainda na água da superfície</td><td>" + n2(T.naAgua, 2) + " kg</td><td>Restante no solo</td><td>" + n2(T.restante, 2) + " kg</td></tr>" +
      "<tr><td>Primeira chuva (FF30)</td><td>" + (F && F.ff30 != null ? n2(F.ff30 * 100, 1) + " %" : "—") + "</td><td>Erro do balanço de massa</td><td>acúmulo " + n2(T.erroAcumulo * 100, 6) + " % · transporte " + n2(T.erroTransporte * 100, 6) + " %</td></tr>" +
      (sd ? "<tr><td>Sedimento (MUSLE), total</td><td>" + n2(sd.total, 3) + " t</td><td>Sub-bacias</td><td>" + sd.subbacias.map(function (s) { return esc(s.nome) + ": " + n2(s.sed, 3) + " t"; }).join(" · ") + "</td></tr>" : "<tr><td>Sedimento</td><td colspan='3'>MUSLE desligada</td></tr>") +
      (sd && sd.avisoSemSaida ? "<tr><td colspan='4' style='color:#8a4b00'>" + esc(sd.avisoSemSaida) + "</td></tr>" : "") + "</table>" +
      "<div class='iq-msg'>Limitação declarada: o transporte é contabilizado no exutório e nas bocas de lobo da janela Simular chuva; a rede de galerias não leva qualidade.</div>";
  }

  /* ---------------------------------------------------------- ações */
  function rodar() {
    if (Q.rodando) return false;
    var h = HU(), Mq = IQ(), Wk = global.InfAguaWorker; if (!h || !Mq || !Wk) { msg("O motor da água ou da química não carregou."); return false; }
    var pl = pendenciasLeves().filter(function (s) { return !/FONTE/.test(s) && !/parâmetro\(s\) em branco/.test(s); });
    if (pl.length) { msg(["Não dá para simular ainda:"].concat(pl.slice(0, 6))); return false; }
    var b = montar(false); if (b.erro) { msg(b.erro); return false; } if (b.erros.length) { msg(b.erros); return false; }
    var pv = Mq.validar(b.cfgQ, b.m.cfg); if (pv.length) { msg(["Não dá para simular ainda:"].concat(pv.slice(0, 8))); return false; }
    var m = b.m, cfg = m.cfg; cfg.qualidade = b.cfgQ;
    desligarCena(); Q.resultado = null; Q.hidro = null; Q.prog = 0; Q.rodando = true; Q.cfgUsada = b; Q.grade = { x0: m.grade.x0, z0: m.grade.z0, dx: m.grade.dx, nx: m.grade.nx, nz: m.grade.nz, zb: m.grade.zb, ativo: m.grade.ativo };
    Q.msg = [m.grade.nAtivas + " células ativas de " + n2(m.grade.dx, 2) + " m; simulando " + n2(cfg.tFim / 60, 0) + " min com química…"].concat(m.grade.avisos || []);
    painel(); barraAbas(); resumo(); desenhar();
    Q.job = Wk.rodar(cfg, { quadros: 2, naPagina: m.dren ? "a captação da drenagem roda na página" : "" }, {
      onProgresso: function (t, tf) { Q.prog = t / tf; var bar = el("iq-prog"); if (bar) bar.style.width = Math.round(Q.prog * 100) + "%"; },
      onFim: function (r) {
        Q.rodando = false; Q.job = null; Q.prog = 1;
        if (r.ok && r.quim && r.quim.ok) { Q.resultado = r.quim; Q.hidro = r.resumo; var s0 = selecionados()[0]; if (!Q.pol[Q.polMapa] && s0) Q.polMapa = s0.id; Q.msg = ["Pronto em " + n2(r.ms / 1000, 1) + " s (" + (r.modo === "worker" ? "processo paralelo" : "na página") + ")."].concat(r.quim.avisos || []).concat(r.avisos || []); }
        else { Q.resultado = { ok: false, erro: (r.quim && r.quim.erro) || r.erro || "Falhou." }; Q.msg = [Q.resultado.erro].concat(r.pendencias || []); }
        painel(); barraAbas(); resumo(); desenhar();
      }
    });
    return true;
  }
  function cancelar() { if (Q.job && Q.job.cancelar) Q.job.cancelar(); Q.job = null; Q.rodando = false; msg("Simulação cancelada."); painel(); }
  function baixar(nome, dados, tipo) {
    try { var blob = new global.Blob([dados], { type: tipo || "text/csv;charset=utf-8" }), a = DOC().createElement("a"); a.href = global.URL.createObjectURL(blob); a.download = nome; DOC().body.appendChild(a); a.click(); global.setTimeout(function () { try { DOC().body.removeChild(a); global.URL.revokeObjectURL(a.href); } catch (e) {} }, 500); return true; } catch (e) { return false; }
  }
  function csv() {
    var r = Q.resultado; if (!r || !r.ok) return null; var S = r.serie, cab = ["tempo_min", "vazao_saida_m3_s"], l, k, p;
    r.poluentes.forEach(function (pp) { cab.push("conc_" + pp.id + "_mg_L"); cab.push("carga_" + pp.id + "_kg_s"); });
    if (r.sedimento) { cab.push("sedimento_t_h"); cab.push("sedimento_mg_L_CONSTANTE_POR_CONSTRUCAO"); }
    l = [cab.join(";")];
    function f(v) { return (Math.round(v * 1e6) / 1e6).toString().replace(".", ","); }
    for (k = 0; k < S.t.length; k++) { var row = [f(S.t[k] / 60), f(S.Q[k])]; for (p = 0; p < r.poluentes.length; p++) { row.push(f(S.conc[p][k])); row.push(f(S.carga[p][k])); } if (r.sedimento) { row.push(f(r.sedimento.sedimentograma.tph[k])); row.push(f(r.sedimento.sedimentograma.conc[k])); } l.push(row.join(";")); }
    return l.join("\r\n");
  }
  function dadosDoc() {
    var b = Q.cfgUsada, r = Q.resultado, h = HU(), U = h && h._U ? h._U : {}; if (!b || !r || !r.ok) return null;
    var m = b.m, hs = Q.hidro || {};
    return { superficie: m.entrada.nome, grade: { x0: m.grade.x0, z0: m.grade.z0, dx: m.grade.dx, nx: m.grade.nx, nz: m.grade.nz, ativas: m.grade.nAtivas, ativo: m.grade.ativo }, chuva: { totalMm: m.chuva.totalMm, picoMmh: m.chuva.picoMmh, durMin: pnum(U.durMin) },
      tFimMin: m.cfg.tFim / 60, diasSecos: b.cfgQ.diasSecos, lsMetodo: Q.lsMetodo, lsParametros: { mMB: pnum(Q.mMB), nMB: pnum(Q.nMB) }, classes: b.cfgQ.classes, poluentes: b.cfgQ.poluentes, quim: r, musle: b.cfgQ.musle, avisos: (m.grade.avisos || []).concat(r.avisos || []), poluenteMapa: indPol(), hidro: hs };
  }
  function obraNome() { var bb = B(), e = bb && bb.editarEstado ? bb.editarEstado() : null; return e && e.estado && e.estado.obra && e.estado.obra.nome ? e.estado.obra.nome : ""; }
  function memorial() {
    var M = global.InfQuimMemorial, d = dadosDoc(); if (!M || !d) { msg("Rode a simulação antes do memorial."); return; }
    var r = M.gerar(d, { obra: obraNome() }); if (!r.ok) { msg(r.motivo || "Memorial não gerado."); return; }
    Q.pendMemorial = r.pendencias || [];
    try { var w = global.open("", "_blank"); if (w) { w.document.write(r.html); w.document.close(); } else baixar("memorial-quimica.html", r.html, "text/html;charset=utf-8"); } catch (e) { baixar("memorial-quimica.html", r.html, "text/html;charset=utf-8"); }
    msg(["Memorial gerado."].concat(arr(r.pendencias).slice(0, 6).map(function (p) { return "Pendência: " + p; })));
  }
  function prancha() {
    var P = global.InfQuimPranchas, M = global.InfQuimMemorial, d = dadosDoc(); if (!P || !d) { msg("Rode a simulação antes da prancha."); return; }
    if (M) { var mm = M.gerar(d, {}); d.pendencias = mm.pendencias || []; }
    var hoje = new Date(), dd = ("0" + hoje.getDate()).slice(-2) + "/" + ("0" + (hoje.getMonth() + 1)).slice(-2) + "/" + hoje.getFullYear();
    var r = P.gerar(d, { obra: obraNome(), codigo: "QUI-001", revisao: "R00", data: dd, empresa: "RA Engenharia" });
    if (!r.ok || !arr(r.folhas).length) { msg(arr(r.avisos).length ? r.avisos : ["Prancha não gerada."]); return; }
    if (!global.SvgPdf) { msg("O gerador de PDF não carregou."); return; }
    baixar("prancha-quimica-sedimento.pdf", global.SvgPdf.pdf(r.folhas.map(function (f) { return f.svg; }), { titulo: "Química e sedimento" }), "application/pdf");
    msg(["Prancha A1 gerada (" + r.folhas.length + " folhas)."].concat(arr(r.avisos)));
  }
  function acao(a, t) {
    if (a === "fechar") fechar();
    else if (a === "rodar") rodar();
    else if (a === "cancelar") cancelar();
    else if (a === "abrir-agua") { var h = HU(); if (h) h.abrir(); }
    else if (a === "aba") { Q.aba = t.getAttribute("data-a"); barraAbas(); aplicarCena(); desenhar(); }
    else if (a === "memorial") memorial();
    else if (a === "prancha") prancha();
    else if (a === "csv") { var s = csv(); if (s) { baixar("qualidade-saida.csv", s); toast("CSV baixado."); } }
    else if (a === "cena3d") { if (Q.cena) desligarCena(); else ligarCena(); barraAbas(); }
    else if (a === "ex-add") { Q.extras.push({ nome: "", poly: "" }); salvar(); painel(); }
    else if (a === "ex-del") { Q.extras.splice(Number(t.getAttribute("data-i")), 1); salvar(); painel(); }
    else if (a === "sb-add") { Q.subs.push({ nome: "", poly: "" }); salvar(); painel(); }
    else if (a === "sb-del") { Q.subs.splice(Number(t.getAttribute("data-i")), 1); salvar(); painel(); }
  }

  /* ---------------------------------------------------------- mapa de calor na CENA 3D (js/infquimcena.js) */
  function campoCena() {
    var cm = campoMapa(); if (cm) return cm;
    var r = Q.resultado; if (!r || !r.ok) return null; var ip = indPol();
    return { campo: r.mapas.acumuloInicial[ip], rampa: "acumulo", rot: "Acúmulo — " + Q.polMapa, un: "kg/ha" };
  }
  function ligarCena() {
    if (global.InfJanela) global.InfJanela.voltar(RAIZ);   /* a cena 3D usa o documento principal */
    var Ce = global.InfQuimCena, b = B(), c = b && b.cenaApresentacao ? b.cenaApresentacao() : null;
    if (!Ce) { msg("O módulo do mapa de calor na cena não carregou."); return false; }
    if (!c) { msg("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
    var cc = campoCena(); if (!cc || !Q.grade) { msg("Rode a simulação antes de pintar a cena."); return false; }
    var r = Ce.ligar(c, Q.grade, cc.campo, { rampa: cc.rampa }); if (!r.ok) { msg(r.motivo); return false; }
    Q.cena = r; try { if (b.desenharSempre) b.desenharSempre(true); } catch (e) {}
    msg("Mapa de calor ligado na cena 3D (" + cc.rot + "). Troque a aba ou o poluente para pintar outro campo."); return true;
  }
  function aplicarCena() { if (!Q.cena) return; var cc = campoCena(); if (cc) { Q.cena.info.rampa = cc.rampa; Q.cena.setCampo(cc.campo, 0); } }
  function desligarCena() {
    if (Q.cena) { try { Q.cena.destruir(); } catch (e) {} Q.cena = null; try { var b = B(); if (b && b.desenharSempre) b.desenharSempre(false); } catch (e2) {} }
  }

  function atualizar() { if (!Q.aberto) return; criarJanela(); painel(); barraAbas(); resumo(); desenhar(); }
  function abrir() {
    if (RAIZ && global.InfJanela && global.InfJanela.destacada(RAIZ)) { try { RAIZ.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }   /* já está na janela separada */
    if (!DOC() || !IQ()) return false;
    carregarSalvo(); Q.aberto = true; criarJanela(); el("inf-quim").style.display = "flex";
    try { if (global.InfJanela) global.InfJanela.adotar(el("inf-quim"), { tipo: "inf-quim", aoFechar: fechar, aoRedimensionar: desenhar }); } catch (eJan) {}
    atualizar(); global.setTimeout(atualizar, 60); return true;
  }
  function fechar() { if (global.InfJanela) global.InfJanela.voltar(RAIZ); desligarCena(); Q.aberto = false; var e = el("inf-quim"); if (e) e.style.display = "none"; }

  var InfQuimUI = {
    ativo: previa, abrir: abrir, fechar: fechar, atualizar: atualizar, rodar: rodar, cena3d: function (on) { return on === false ? (desligarCena(), true) : ligarCena(); }, _Q: Q, _montar: montar, _csv: csv, _dadosDoc: dadosDoc, _pendencias: pendenciasLeves,
    aba: function (a) { Q.aba = a; barraAbas(); aplicarCena(); desenhar(); },
    configurar: function (o) { Object.keys(o || {}).forEach(function (k) { if (k === "par") Object.keys(o.par).forEach(function (u) { var P = parDe(u); if (o.par[u].musle) Object.keys(o.par[u].musle).forEach(function (j) { P.musle[j] = o.par[u].musle[j]; }); Object.keys(o.par[u].pol || {}).forEach(function (pid) { var L = linha(u, pid); Object.keys(o.par[u].pol[pid]).forEach(function (j) { L[j] = o.par[u].pol[pid][j]; }); }); }); else Q[k] = o[k]; }); atualizar(); },
    registrar: function (reg) {
      var R = global.BimRibbon;
      if (!previa() || !R || !IQ() || !reg) return false;
      R.acrescentar("massa-terreno", "Massa e terreno", "Qualidade da água", [
        { id: "inf-quim-abrir", rotulo: "Química e\nsedimento", icone: "planta", grande: true, dica: "Acúmulo e lavagem de poluentes por uso do solo (modelo do SWMM) e erosão pela MUSLE, acoplados à água da chuva: polutograma, sedimentograma, primeira chuva, mapas de calor e prancha A1. Todos os parâmetros são informados por você, com a fonte." }
      ], "anotar");
      reg["inf-quim-abrir"] = function () { abrir(); return true; };
      return true;
    }
  };
  global.InfQuimUI = InfQuimUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfQuimUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
