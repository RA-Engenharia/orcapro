/* =====================================================================
 * infpavui.js — FERRAMENTA "PAVIMENTAÇÃO" (INF-9, NativBIM Infra; prévia `?previa=modelador`). Janela flutuante (InfJanela.adotar) na aba Massa e terreno, grupo Pavimentação.
 * Fluxo: 1 ONDE (uma via = um corredor, ou todas as ruas do loteamento)  ->  2 TRÁFEGO (N direto ou VMD × FV, IPR-723)  ->  3 DIMENSIONAR (flexível pelo método do DNER, IPR-719; intertravado e
 * permeável só como PREMISSA marcada)  ->  4 APLICAR (camadas vão para a seção-tipo da via; o 3D mostra o corte; o orçamento da via passa a ter o pavimento)  ->  5 memorial e prancha.
 * A conta vive nos motores (js/infpavtrafego.js, infpavflex.js, infpavalt.js, infpavaplic.js, infpavmemorial.js, infpavpranchas.js, testados em Node); aqui a tela só chama e mostra.
 * O programa NÃO assume valor: VMD, FV (ou cargas), taxa, período, c, CBR, expansão, limites do material e a densidade do CBUQ são campos da pessoa. Sem densidade a linha em toneladas fica PENDENTE.
 * PERSISTÊNCIA: op `infPavimento` (a última de cada id vale) + a seção-tipo derivada e o corredor re-emitidos pelo InfPavAplic.aplicar. `entrada.f` guarda os campos da tela (texto, sem lista de listas).
 * Sem emoji, sem dado de cliente.
 * ===================================================================== */
(function (global) {
  "use strict";
  var RAIZ = null;
  function DOC() { return (RAIZ && RAIZ.ownerDocument) || global.document; }
  function el(id) { return DOC().getElementById(id); }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function pn(s) { var t = txt(s).trim(); if (t === "") return null; var v = Number(t.replace(",", ".")); return isFinite(v) ? v : null; }
  function n2(v, c) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x.toFixed(c == null ? 2 : c).replace(".", ",") : "—"; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }
  function VU() { return global.InfViaUI || null; }
  function VS() { return global.InfViaSecao || null; }
  function PA() { return global.InfPavAplic || null; }

  /* campos da tela (tudo texto): nada vem preenchido por valor de norma, exceto as ESCOLHAS de método e material */
  function padrao() {
    return { id: "pav1", nome: "Pavimento da via", alvo: "via", corredor: "", metodo: "flexivel", densidade: "",
      modo: "vmd", Ndireto: "", fonteN: "", periodo: "", anoInicial: "", metodoFC: "usace", crescimento: "anual", taxa: "", c: "", classes: "",
      cbrSub: "", expSub: "", revMat: "cbuq", revCm: "", baseMat: "granular", baseCbr: "", baseExp: "", baseLL: "", baseIP: "", baseEA: "",
      subMat: "granular", subCbr: "", subExp: "", subIG: "", refUsar: "nao", refCbr: "", refExp: "",
      altRev: "", altCol: "", altBase: "", altSub: "", baseSobre: "", subSobre: "", refSobre: "", conf12: "nao", confirma: "nao" };
  }
  var U = { aberto: false, f: padrao(), res: null, msg: [], svg: "", memorial: "" };

  /* ------------------------------------------------------------ dados da obra */
  function opsObra() { var b = global.BIM; try { return b && b.editarOps ? arr(b.editarOps()) : []; } catch (e) { return []; } }
  function corredores() { var v = VU(); return v ? arr(v.corredores()) : []; }
  function loteamento() { var LO = global.InfLoteOps; try { return LO && LO.dasOps ? (LO.dasOps(opsObra())[0] || null) : null; } catch (e) { return null; } }
  function alvos() {
    var cs = corredores();
    if (U.f.alvo === "loteamento") { var L = loteamento(), eixos = {}; if (!L) return []; arr(L.ruas).forEach(function (r) { eixos[String(r.eixoId)] = 1; }); return cs.filter(function (c) { return eixos[String(c.eixoId)]; }).map(function (c) { return String(c.id); }); }
    return U.f.corredor ? [String(U.f.corredor)] : [];
  }
  function totaisCamadas(ids) {
    var v = VU(), r = v ? v.resultado() : null, out = {}; if (!r) return out;
    arr(r.corredores).forEach(function (c) {
      if (!c.ok || !c.R || !c.R.totais || ids.indexOf(String(c.id)) < 0) return;
      var t = c.R.totais.camadas || {};
      Object.keys(t).forEach(function (id) {
        /* M5: mesma camada com ESPESSURA diferente em outra via não soma na mesma linha (a área = volume ÷ espessura sairia errada) */
        var x = t[id], k = id, n = 1; while (out[k] && (out[k].material !== x.material || Math.abs((out[k].espessura || 0) - (x.espessura || 0)) > 1e-9)) { n++; k = id + "~" + n; }
        if (!out[k]) out[k] = { volume: 0, material: x.material, nome: x.nome, espessura: x.espessura }; out[k].volume += x.volume || 0;
      });
    });
    return out;
  }

  /* ------------------------------------------------------------ cálculo */
  function classesDe() {
    return txt(U.f.classes).split(/\r?\n/).map(function (l) { return l.trim(); }).filter(function (l) { return l; }).map(function (l) { var p = l.split(";"); return { nome: txt(p[0]).trim(), vmd: pn(p[1]), fv: pn(p[2]) }; });
  }
  function entradaTrafego() {
    var f = U.f;
    if (f.modo === "direto") return { modo: "direto", Ndireto: pn(f.Ndireto), fonteN: f.fonteN };
    return { modo: "vmd", periodo: pn(f.periodo), anoInicial: pn(f.anoInicial), metodoFC: f.metodoFC, crescimento: f.crescimento, taxa: pn(f.taxa), c: pn(f.c), classes: classesDe() };
  }
  function calcular() {
    var f = U.f, res = { ok: false, metodo: f.metodo, pendencias: [], avisos: [] }, T = global.InfPavTrafego, X = global.InfPavFlex, A = global.InfPavAlt;
    U.res = res; U.svg = "";
    if (f.metodo === "flexivel") {
      if (!T || !X) { res.motivo = "Os motores do pavimento (js/infpavtrafego.js, js/infpavflex.js) não carregaram."; return false; }
      var tr = T.calcularN(entradaTrafego()); res.trafego = tr;
      if (!tr.ok) { res.motivo = tr.motivo || "Tráfego incompleto."; res.pendencias = arr(tr.pendencias).slice(); return false; }
      var e = { N: tr.N, cbrSubleito: pn(f.cbrSub), expSubleito: pn(f.expSub), revestimento: { material: f.revMat }, base: { material: f.baseMat, cbr: pn(f.baseCbr), exp: pn(f.baseExp), ll: pn(f.baseLL), ip: pn(f.baseIP), ea: pn(f.baseEA), sobrelargura: pn(f.baseSobre) },
        subBase: { material: f.subMat, cbr: pn(f.subCbr), exp: pn(f.subExp), ig: pn(f.subIG), sobrelargura: pn(f.subSobre) }, reforco: { usar: f.refUsar === "sim", material: "granular", cbr: pn(f.refCbr), exp: pn(f.refExp), sobrelargura: pn(f.refSobre) }, conservador12H20: f.conf12 === "sim" };
      if (pn(f.revCm) != null) e.revestimento.espessuraCm = pn(f.revCm);
      var fx = X.dimensionar(e); res.flex = fx;
      /* A1: material reprovado (ou inequação) trava o pavimento: o motivo traz o número e a saída; a tela mostra as verificações e bloqueia o Aplicar */
      if (!fx.ok) { res.motivo = fx.motivo || "Dimensionamento não concluído."; res.pendencias = arr(fx.pendencias).slice(); res.sugestoes = arr(fx.sugestoes); res.reprovadas = arr(fx.reprovadas); return false; }
      res.camadas = fx.camadas; res.sobrePend = arr(fx.sobrelarguraPendente); res.fonteCamadas = fx.fonteCamadas || arr(fx.fontes).join("; "); res.pendencias = arr(fx.pendencias).concat(arr(tr.pendencias)); res.avisos = arr(fx.avisos).concat(arr(tr.avisos));
      res.tsd = !!(fx.R && fx.R.tsd); res.ok = true; return true;
    }
    if (!A) { res.motivo = "O módulo js/infpavalt.js não carregou."; return false; }
    var ed = {}; if (f.altRev !== "") ed.rev = f.altRev; if (f.altCol !== "") ed.col = f.altCol; if (f.altBase !== "") ed.base = f.altBase; if (f.altSub !== "") ed.sub = f.altSub;
    var al = A.estruturaTipo(f.metodo, ed, { confirmaPremissa: f.confirma === "sim" }); res.alt = al;
    if (!al.ok) { res.motivo = al.motivo || "Informe as espessuras."; res.pendencias = arr(al.pendencias).slice(); return false; }
    res.camadas = al.camadas; res.fonteCamadas = al.fonteCamadas; res.pendencias = arr(al.pendencias).slice(); res.avisos = []; res.ok = true; return true;
  }
  function dens() { var d = pn(U.f.densidade); return d != null && d > 0 ? d : null; }
  function opDoPavimento(ids) {
    var P = PA(), r = U.res; if (!P || !r || !r.ok) return null;
    return P.opPavimento({ id: U.f.id || "pav1", nome: U.f.nome, metodo: U.f.metodo, entrada: { f: clone(U.f) }, camadas: r.camadas, fonteCamadas: r.fonteCamadas, densidadeCBUQ: dens(), revestimentoTipo: r.tsd ? "tsd" : "",
      pendencias: r.pendencias, sobrelarguraPendente: r.sobrePend || [], confirmaPremissa: U.f.metodo !== "flexivel" && U.f.confirma === "sim", alvo: { tipo: U.f.alvo === "loteamento" ? "loteamento" : "via", corredores: ids || [] } });
  }
  function aplicar() {
    var P = PA(), v = VU(); if (!P || !v) { msg(["O módulo de aplicação não carregou."]); return; }
    if (!calcular()) { msg([U.res.motivo || "Dimensionamento incompleto."]); painel(); return; }
    var ids = alvos(); if (!ids.length) { msg([U.f.alvo === "loteamento" ? "O loteamento não tem ruas que já viraram corredor (use Corredor primeiro)." : "Escolha a via (corredor)."]); return; }
    var pav = opDoPavimento(ids); if (!pav) { msg(["Pavimento não montado."]); return; }
    var a = P.aplicar({ pav: pav, tipos: v.tipos(), corredores: corredores(), alvos: ids, lote: U.f.alvo === "loteamento" ? loteamento() : null });
    if (!a.ok) { msg([a.motivo || "Nada foi aplicado."].concat(a.avisos)); painel(); return; }
    a.ops.forEach(function (o) { v.gravar(o); });
    toast("Pavimento aplicado a " + a.corredores.length + " via(s)."); msg(["Pavimento aplicado a " + a.corredores.length + " via(s) (seção derivada " + a.secoes.join(", ") + ")."].concat(a.avisos));
    painel();
  }
  function dadosDoc(ids) {
    var r = U.res, P = PA(), q = P.quadro(totaisCamadas(ids), { densidadeCBUQ: dens() });
    return { nome: U.f.nome, metodo: U.f.metodo, trafego: r.trafego, flex: r.flex, alt: r.alt, quadro: q, densidadeCBUQ: dens(), alvo: (U.f.alvo === "loteamento" ? "Todas as ruas do loteamento (" : "Via: ") + ids.join(", ") + (U.f.alvo === "loteamento" ? ")" : ""), secoes: [], entrada: { f: U.f } };
  }
  function tipoPrevia(ids) {
    var v = VU(), V = VS(), cs = corredores(), c = cs.filter(function (x) { return String(x.id) === String(ids[0]); })[0]; if (!c || !V) return null;
    var base = v.tipos()[String(c.tipoPadrao)]; if (!base) return null;
    var T = V.clone(V.normalizar(base)); T.camadas = clone(U.res.camadas); return T;
  }
  function baixar(nome, dados, tipo) {
    try { var blob = new global.Blob([dados], { type: tipo || "text/plain;charset=utf-8" }), a = DOC().createElement("a"); a.href = global.URL.createObjectURL(blob); a.download = nome; DOC().body.appendChild(a); a.click(); global.setTimeout(function () { try { DOC().body.removeChild(a); global.URL.revokeObjectURL(a.href); } catch (e) {} }, 500); return true; } catch (e) { return false; }
  }
  function memorial() {
    if (!calcular()) { msg([U.res.motivo || "Dimensionamento incompleto."]); painel(); return; }
    var M = global.InfPavMemorial, ids = alvos(); if (!M) { msg(["O módulo do memorial não carregou."]); return; }
    var b = global.BIM, st = b && b.editarEstado ? (b.editarEstado() || {}).estado : null, r = M.gerar(dadosDoc(ids), { obra: { nome: st && st.obra && st.obra.nome ? st.obra.nome : "" } });
    if (!r.ok) { msg([r.motivo || "Memorial não gerado."]); return; }
    U.memorial = r.html;
    try { var w = global.open("", "_blank"); if (w) { w.document.write(r.html); w.document.close(); } else baixar("memorial-pavimento.html", r.html, "text/html;charset=utf-8"); } catch (e) { baixar("memorial-pavimento.html", r.html, "text/html;charset=utf-8"); }
    msg(["Memorial gerado."].concat(arr(r.pendencias).map(function (p) { return "Pendência: " + p; })));
  }
  function prancha(baixa) {
    if (!calcular()) { msg([U.res.motivo || "Dimensionamento incompleto."]); painel(); return; }
    var P = global.InfPavPranchas, ids = alvos(); if (!P) { msg(["O módulo da prancha não carregou."]); return; }
    if (!ids.length) { msg(["Escolha a via para a prancha."]); return; }
    var tipo = tipoPrevia(ids); if (!tipo) { msg(["Não achei a seção-tipo da via escolhida."]); return; }
    var d = dadosDoc(ids); d.tipo = tipo; var b = global.BIM, st = b && b.editarEstado ? (b.editarEstado() || {}).estado : null;
    var r = P.gerar(d, { obra: st && st.obra && st.obra.nome ? st.obra.nome : "", empresa: "RA Engenharia" });
    if (!r.ok || !arr(r.folhas).length) { msg(arr(r.avisos).length ? r.avisos : ["Prancha não gerada."]); return; }
    U.svg = r.folhas[0].svg; painel();
    if (baixa && global.SvgPdf) baixar("prancha-pavimento.pdf", global.SvgPdf.pdf([U.svg], { titulo: "Pavimento" }), "application/pdf");
    msg(["Prancha gerada (prévia na janela)."].concat(arr(r.avisos)));
  }
  /* VISTA DE CORTE (revisão 06/12): as camadas do pavimento ficam ABAIXO da superfície do terreno, então no 3D o corte não aparece com o terreno ligado. O botão esconde só o terreno (BIM.ocultarUids, o mesmo "Ocultar" do programa);
     "Mostrar o terreno" (ou fechar a janela) devolve tudo (BIM.mostrarTudo). As faces de corte nas pontas do corredor vêm de js/infpavsolido.js. */
  function uidsTerreno() { var st = estado(); return arr(st && st.terreno && st.terreno.topos).map(function (t) { return "edit:" + t.id; }); }
  function corte3d(on) {
    var b = global.BIM; if (!b || !b.ocultarUids || !b.mostrarTudo) { msg(["O 3D não está disponível para esconder o terreno."]); return false; }
    if (on === false) { if (U.corte) b.mostrarTudo(); U.corte = false; painel(); return true; }
    var u = uidsTerreno(); if (!u.length) { msg(["Não há terreno na obra para esconder."]); return false; }
    var n = b.ocultarUids(u); U.corte = n > 0; msg([n > 0 ? "Terreno escondido: o corte das camadas aparece nas pontas da via. Use 'Mostrar o terreno' para voltar." : "Não consegui esconder o terreno."]); painel(); return n > 0;
  }
  function estado() { var b = global.BIM, e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function msg(l) { U.msg = arr(l); var e = el("ip-msg"); if (e) e.textContent = U.msg.join("\n"); }

  /* ------------------------------------------------------------ tela */
  function css() {
    if (el("inf-pav-css")) return;
    var st = DOC().createElement("style"); st.id = "inf-pav-css";
    st.textContent = "#inf-pav{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1100px,calc(100vw - 20px));height:min(800px,calc(100vh - 56px));background:#fff;color:#1c2733;border:1px solid #7fa0c4;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
      "#inf-pav .ip-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#1f4e79,#2f78b5);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-pav .ip-topo span{flex:1}#inf-pav .ip-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer}" +
      "#inf-pav .ip-corpo{flex:1;display:flex;min-height:0}#inf-pav .ip-esq{width:420px;border-right:1px solid #d3e0ee;overflow:auto;padding:8px 12px 14px;background:#f5f9fd}#inf-pav .ip-dir{flex:1;display:flex;flex-direction:column;min-width:0;overflow:auto;padding:10px 14px}" +
      "#inf-pav h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#3b6a99}#inf-pav .ip-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-pav .ip-l label{flex:0 0 150px;font-size:12px;color:#34495e}#inf-pav .ip-l input,#inf-pav .ip-l select{flex:1;min-width:0;padding:3px 5px;border:1px solid #b9c9da;border-radius:4px;font:inherit}" +
      "#inf-pav textarea{width:100%;box-sizing:border-box;min-height:64px;border:1px solid #b9c9da;border-radius:4px;font:12px Consolas,monospace;padding:4px}#inf-pav .ip-bt{padding:5px 10px;border:1px solid #2f78b5;background:#fff;color:#1f4e79;border-radius:5px;cursor:pointer;font:inherit;margin:2px 4px 2px 0}#inf-pav .ip-bt.pri{background:#2f78b5;color:#fff}" +
      "#inf-pav .ip-msg{white-space:pre-wrap;color:#7a2d2d;font-size:12px;margin:8px 0;min-height:16px}#inf-pav table{border-collapse:collapse;margin:6px 0;font-size:12px}#inf-pav td,#inf-pav th{border:1px solid #c9d0d6;padding:2px 7px}#inf-pav th{background:#eceff2}#inf-pav .ip-p{color:#b91c1c}#inf-pav .ip-prev{border:1px solid #d3e0ee;margin-top:8px;overflow:auto;max-height:420px}#inf-pav .ip-prev svg{width:100%;height:auto;display:block}";
    DOC().head.appendChild(st);
  }
  function campo(rot, k, dica) { return "<div class='ip-l'><label title='" + esc(dica || "") + "'>" + esc(rot) + "</label><input type='text' data-ipc='" + k + "' value='" + esc(U.f[k]) + "'></div>"; }
  function sel(rot, k, opts) { return "<div class='ip-l'><label>" + esc(rot) + "</label><select data-ipc='" + k + "'>" + opts.map(function (o) { return "<option value='" + esc(o[0]) + "'" + (String(U.f[k]) === String(o[0]) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></div>"; }
  function materiais() { var X = global.InfPavFlex; return X && X.MATERIAIS ? Object.keys(X.MATERIAIS).map(function (k) { return [k, X.MATERIAIS[k].rotulo]; }) : [["cbuq", "CBUQ"], ["granular", "Camada granular"]]; }
  function montar() {
    var d = DOC(); css(); var e = el("inf-pav"); if (e) return e;
    e = d.createElement("div"); e.id = "inf-pav"; RAIZ = e;
    e.innerHTML = "<div class='ip-topo'><span>Pavimentação - tráfego, dimensionamento, camadas na via, memorial e prancha</span><button class='ip-x' data-ip='fechar' title='Fechar'>&times;</button></div><div class='ip-corpo'><div class='ip-esq' id='ip-esq'></div><div class='ip-dir' id='ip-dir'></div></div>";
    d.body.appendChild(e);
    e.addEventListener("click", function (ev) { var t = ev.target; if (t && (t.tagName === "SELECT" || t.tagName === "INPUT" || t.tagName === "OPTION" || t.tagName === "TEXTAREA")) return; while (t && t !== e && !(t.getAttribute && t.getAttribute("data-ip"))) t = t.parentNode; if (t && t !== e && t.getAttribute) acao(t.getAttribute("data-ip")); });
    e.addEventListener("change", function (ev) { var t = ev.target, k = t && t.getAttribute ? t.getAttribute("data-ipc") : null; if (!k) return; U.f[k] = t.type === "checkbox" ? (t.checked ? "sim" : "nao") : t.value; if (k === "metodo" || k === "alvo" || k === "modo") painel(); });
    return e;
  }
  function painel() {
    var f = U.f, h = [], cs = corredores(), L = loteamento();
    h.push("<h4>1 Onde aplicar</h4>" + campo("Nome do pavimento", "nome") + campo("Identificador", "id", "Reaplicar o mesmo identificador regrava o mesmo pavimento (não duplica).") +
      sel("Aplicar a", "alvo", [["via", "Uma via (corredor)"], ["loteamento", "Todas as ruas do loteamento"]]) +
      (f.alvo === "via" ? sel("Via", "corredor", [["", "- escolha -"]].concat(cs.map(function (c) { return [String(c.id), c.nome || ("Corredor " + c.id)]; }))) : "<div class='ip-l'><label>Loteamento</label><span>" + (L ? esc(L.nome || L.id) + ": " + alvos().length + " via(s) com corredor" : "não há loteamento na obra") + "</span></div>"));
    h.push("<h4>2 Método</h4>" + sel("Método", "metodo", [["flexivel", "Flexível (DNER, IPR-719)"], ["intertravado", "Intertravado (PREMISSA)"], ["permeavel", "Permeável (PREMISSA)"]]));
    if (f.metodo === "flexivel") {
      h.push("<h4>3 Tráfego (IPR-723)</h4>" + sel("Origem do N", "modo", [["vmd", "Calcular por VMD e fator de veículo"], ["direto", "Informar o N"]]));
      if (f.modo === "direto") h.push(campo("N (eixo-padrão 8,2 tf)", "Ndireto") + campo("Fonte do N", "fonteN"));
      else h.push(campo("Período (anos)", "periodo") + campo("Ano inicial", "anoInicial", "Opcional") + sel("Fator de carga", "metodoFC", [["usace", "USACE (Tab. 42)"], ["aashto", "AASHTO (Tab. 41)"]]) +
        sel("Crescimento", "crescimento", [["anual", "Anual (IPR-723, com c)"], ["aritmetica", "Aritmético (IPR-719 p. 143)"], ["geometrica", "Geométrico (IPR-719 p. 143)"]]) + campo("Taxa (% ao ano)", "taxa") + campo("c (% na faixa)", "c", "Percentual de veículos na faixa de projeto: sem valor padrão (Tabela 43 do IPR-723 é só sugestão).") +
        "<div style='font-size:12px;color:#34495e;margin-top:4px' title='IPR-723, Tabela 43, p. 246: no modo anual o VMD é dos DOIS sentidos (o c leva à faixa de projeto). No modo aritmético/geométrico do IPR-719 o VMD é de UM sentido.'>Classes, uma por linha: <b>nome; VMD (DOIS sentidos no modo anual — IPR-723, Tab. 43, p. 246; UM sentido no modo do IPR-719); FV</b></div><textarea data-ipc='classes'>" + esc(f.classes) + "</textarea>");
      h.push("<h4>4 Solo e materiais (ensaios)</h4>" + campo("CBR do subleito (%)", "cbrSub") + campo("Expansão do subleito (%)", "expSub") +
        sel("Revestimento", "revMat", materiais().filter(function (m) { return /cbuq|pre_|penet/.test(m[0]); }).concat([["tsd", "Tratamento superficial betuminoso (só N ≤ 10^6, Tabela 32)"]])) + campo("Espessura do revest. (cm)", "revCm", "Vazio = mínimo da Tabela 32 (IPR-719, p. 147).") +
        sel("Base", "baseMat", materiais().filter(function (m) { return !/cbuq|pre_|penet/.test(m[0]); })) + campo("Base: CBR (%)", "baseCbr") + campo("Base: expansão (%)", "baseExp") + campo("Base: LL (%)", "baseLL") + campo("Base: IP (%)", "baseIP") + campo("Base: equiv. de areia", "baseEA") + campo("Base: sobrelargura (m/lado)", "baseSobre", "PREMISSA do projetista: quanto a base passa da borda da pista/sarjeta, de cada lado. Vazio = fica PENDENTE no orçamento (não vira zero em silêncio).") +
        sel("Sub-base", "subMat", materiais().filter(function (m) { return !/cbuq|pre_|penet/.test(m[0]); })) + campo("Sub-base: CBR (%)", "subCbr") + campo("Sub-base: expansão (%)", "subExp") + campo("Sub-base: IG", "subIG") + campo("Sub-base: sobrelargura (m/lado)", "subSobre", "PREMISSA do projetista (vazio = pendente no orçamento).") +
        sel("Reforço do subleito", "refUsar", [["nao", "Sem reforço"], ["sim", "Com reforço"]]) + (f.refUsar === "sim" ? campo("Reforço: CBR (%)", "refCbr") + campo("Reforço: expansão (%)", "refExp") + campo("Reforço: sobrelargura (m/lado)", "refSobre") : "") +
        sel("Opção conservadora 1,2·H20", "conf12", [["nao", "Desligada (padrão)"], ["sim", "Ligada (N > 10^7) — fonte DNER 1981, NÃO conferida na biblioteca"]]));
    } else {
      h.push("<h4>3 Estrutura (premissa do projetista)</h4><div class='ip-p' style='font-size:12px'>" + esc(global.InfPavAlt ? global.InfPavAlt.PEDIDO : "") + "</div>" + campo("Revestimento (cm)", "altRev") + campo("Colchão / assentamento (cm)", "altCol") + campo("Base (cm)", "altBase") + campo("Sub-base (cm)", "altSub") +
        "<div class='ip-l' style='align-items:flex-start'><label style='flex:0 0 150px'>Confirmação</label><span style='flex:1'><input type='checkbox' data-ipc='confirma' " + (f.confirma === "sim" ? "checked" : "") + "> <b>Confirmo</b> que esta estrutura (as espessuras acima, ou as iniciais do programa) é PREMISSA minha, sem dimensionamento por norma (NBR 15953 / NBR 16416 / ABCP ET-27 fora da biblioteca). Sem marcar, não aplica.</span></div>");
    }
    h.push("<h4>Densidade</h4>" + campo("Densidade do CBUQ (t/m³)", "densidade", "Do projeto da mistura ou do ensaio. Sem valor, a linha em toneladas fica pendente."));
    h.push("<div style='margin-top:10px'><button class='ip-bt' data-ip='calcular'>Dimensionar</button><button class='ip-bt pri' data-ip='aplicar' id='ip-aplicar'" + (U.res && !U.res.ok ? " disabled title='Dimensionamento reprovado: corrija os dados'" : "") + ">Aplicar à(s) via(s)</button><button class='ip-bt' data-ip='memorial'>Memorial</button><button class='ip-bt' data-ip='prancha'>Prancha (prévia)</button><button class='ip-bt' data-ip='pdf'>Prancha (PDF)</button><button class='ip-bt' data-ip='corte'>" + (U.corte ? "Mostrar o terreno" : "Ver corte no 3D (esconde o terreno)") + "</button></div>");
    el("ip-esq").innerHTML = h.join(""); resultado();
  }
  function resultado() {
    var r = U.res, h = []; if (!r) h.push("<p>Preencha os dados e clique em <b>Dimensionar</b>. O programa não assume nenhum valor de tráfego, CBR ou densidade.</p>");
    else if (!r.ok) { h.push("<p class='ip-p'><b>NÃO APLICA: " + esc(r.motivo || "Dimensionamento incompleto.") + "</b></p>"); if (r.flex && arr(r.flex.verificacoes).length) h.push("<div style='font-size:12px'>" + r.flex.verificacoes.map(function (v) { return "<span style='color:" + (v.ok ? "#1b5e20" : "#b91c1c") + "'>" + (v.ok ? "atende" : "NÃO ATENDE") + ": " + esc(v.texto) + "</span>"; }).join("<br>") + "</div>"); if (arr(r.sugestoes).length) h.push("<h4>O que fazer</h4><ul>" + r.sugestoes.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"); if (arr(r.pendencias).length) h.push("<ul>" + r.pendencias.map(function (p) { return "<li class='ip-p'>" + esc(p) + "</li>"; }).join("") + "</ul>"); }
    else {
      var P = PA(), ids = alvos(), aplicado = ids.length > 0 && corredores().filter(function (c) { return ids.indexOf(String(c.id)) >= 0; }).every(function (c) { return txt(c.tipoPadrao).slice(-(txt(U.f.id).length + 1)) === "@" + txt(U.f.id); }), q = P.quadro(aplicado ? totaisCamadas(ids) : {}, { densidadeCBUQ: dens() }), fx = r.flex, tr = r.trafego;
      if (tr) h.push("<p><b>N = " + Number(tr.N).toExponential(2).replace(".", ",") + "</b>" + (tr.FVmedio != null ? " · FV médio " + n2(tr.FVmedio, 3) : "") + "</p>");
      if (fx) h.push("<p>Hm = " + n2(fx.H.Hm, 1) + " cm · H20 = " + n2(fx.H.H20, 1) + " cm" + (fx.H.Hn != null ? " · Hn = " + n2(fx.H.Hn, 1) + " cm" : "") + " · espessura total " + n2(fx.espessuraPavimentoCm, 0) + " cm</p>");
      h.push("<table><tr><th>Camada</th><th>Material</th><th>Espessura (cm)</th></tr>" + r.camadas.map(function (c) { return "<tr><td>" + esc(c.nome) + "</td><td>" + esc(c.material) + "</td><td style='text-align:right'>" + n2(c.espessura * 100, 1) + "</td></tr>"; }).join("") + "</table>");
      if (fx && arr(fx.verificacoes).length) h.push("<div style='font-size:12px'>" + fx.verificacoes.map(function (v) { return esc(typeof v === "string" ? v : (v.texto || v.t || JSON.stringify(v))); }).join("<br>") + "</div>");
      if (q.linhas.length) h.push("<h4>Quadro de camadas (da via com este pavimento aplicado)</h4><table><tr><th>Camada</th><th>Esp. (cm)</th><th>Área (m²)</th><th>Volume (m³)</th><th>Massa (t)</th></tr>" + q.linhas.map(function (l) { return "<tr><td>" + esc(l.nome) + "</td><td>" + n2(l.espessura * 100, 1) + "</td><td>" + n2(l.areaM2, 1) + "</td><td>" + n2(l.volumeM3, 2) + "</td><td>" + (l.betuminosa ? (l.massaT == null ? "pendente" : n2(l.massaT, 1)) : "-") + "</td></tr>"; }).join("") + "</table>");
      arr(q.pendencias).concat(arr(r.pendencias), arr(r.avisos)).forEach(function (p) { h.push("<div class='ip-p'>" + esc(p) + "</div>"); });
    }
    h.push("<div class='ip-msg' id='ip-msg'>" + esc(U.msg.join("\n")) + "</div>"); if (U.svg) h.push("<div class='ip-prev' id='ip-prev'>" + U.svg + "</div>");
    el("ip-dir").innerHTML = h.join("");
  }
  function acao(a) {
    if (a === "fechar") fechar(); else if (a === "calcular") { calcular(); painel(); } else if (a === "aplicar") aplicar(); else if (a === "memorial") memorial(); else if (a === "prancha") prancha(false); else if (a === "pdf") prancha(true); else if (a === "corte") corte3d(!U.corte);
  }
  function carregarSalvo() {
    var P = PA(), l = P ? arr(P.pavimentosDasOps(opsObra())) : [], o = l.filter(function (x) { return x.id === U.f.id; })[0] || l[l.length - 1];
    if (o && o.entrada && o.entrada.f) { var p = padrao(); Object.keys(o.entrada.f).forEach(function (k) { if (k in p) p[k] = txt(o.entrada.f[k]); }); U.f = p; }
  }
  function abrir() {
    if (RAIZ && global.InfJanela && global.InfJanela.destacada(RAIZ)) { try { RAIZ.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }
    if (!DOC() || !PA() || !VU()) return false;
    carregarSalvo(); if (U.f.alvo === "via" && !U.f.corredor && corredores().length) U.f.corredor = String(corredores()[0].id);
    U.aberto = true; U.res = null; U.svg = ""; U.msg = []; montar(); el("inf-pav").style.display = "flex";
    try { if (global.InfJanela) global.InfJanela.adotar(el("inf-pav"), { tipo: "inf-pav", aoFechar: fechar, aoRedimensionar: function () {} }); } catch (eJan) {}
    painel(); return true;
  }
  function fechar() { if (U.corte) corte3d(false); if (global.InfJanela && RAIZ) global.InfJanela.voltar(RAIZ); U.aberto = false; var e = el("inf-pav"); if (e) e.style.display = "none"; }

  var InfPavUI = {
    ativo: previa, abrir: abrir, fechar: fechar, _U: U, _calcular: calcular, _aplicar: aplicar, _painel: painel, corte3d: corte3d, _alvos: alvos,
    configurar: function (o) { Object.keys(o || {}).forEach(function (k) { U.f[k] = String(o[k]); }); if (U.aberto) painel(); },
    registrar: function (reg) {
      var Rb = global.BimRibbon;
      if (!previa() || !Rb || !reg) return false;
      Rb.acrescentar("massa-terreno", "Massa e terreno", "Pavimentação", [
        { id: "inf-pav-abrir", rotulo: "Pavimen-\ntação", icone: "regua", grande: true, dica: "Dimensiona o pavimento flexível pelo método do DNER (tráfego N pelo IPR-723, espessuras pelo IPR-719) com os dados que você informar, grava as camadas na seção-tipo da via (ou de todas as ruas do loteamento), mostra o corte em 3D, soma volumes por camada no orçamento da via e gera o memorial e a prancha. Intertravado e permeável entram só como premissa marcada." }
      ], "anotar");
      reg["inf-pav-abrir"] = function () { abrir(); return true; };
      return true;
    }
  };
  global.InfPavUI = InfPavUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPavUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
