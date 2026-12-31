/*RA:ba148d44352fbe79128fa610e06770b4:775f3b9a7320f1ea8f23e5c9875d5bb5*/
(function (a) {
"use strict";
var b = null;
function c() { return (b && b.ownerDocument) || a.document; }
function d(Y) { return c().getElementById(Y); }
function e() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (Y) { return false; } }
function f(Y) { return Array.isArray(Y) ? Y : []; }
function g(Y) { return Y == null ? "" : String(Y); }
function h(Y) { return g(Y).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(Y) { return typeof Y === "number" && isFinite(Y); }
function j(Y) { var Z = g(Y).trim(); if (Z === "") return null; var _ = Number(Z.replace(",", ".")); return isFinite(_) ? _ : null; }
function k(Y, Z) { var _ = Number(Y); return Y != null && Y !== "" && isFinite(_) ? _.toFixed(Z == null ? 2 : Z).replace(".", ",") : "—"; }
function l(Y) { return Y == null ? Y : JSON.parse(JSON.stringify(Y)); }
function m(Y, Z) { try { if (a.UI && a.UI.toast) a.UI.toast(Y, Z || "ok"); } catch (_) {} }
function n() { return a.InfViaUI || null; }
function o() { return a.InfViaSecao || null; }
function p() { return a.InfPavAplic || null; }
function q() {
return { id: "pav1", nome: "Pavimento da via", alvo: "via", corredor: "", metodo: "flexivel", densidade: "",
modo: "vmd", Ndireto: "", fonteN: "", periodo: "", anoInicial: "", metodoFC: "usace", crescimento: "anual", taxa: "", c: "", classes: "",
cbrSub: "", expSub: "", revMat: "cbuq", revCm: "", baseMat: "granular", baseCbr: "", baseExp: "", baseLL: "", baseIP: "", baseEA: "",
subMat: "granular", subCbr: "", subExp: "", subIG: "", refUsar: "nao", refCbr: "", refExp: "",
altRev: "", altCol: "", altBase: "", altSub: "", baseSobre: "", subSobre: "", refSobre: "", conf12: "nao", confirma: "nao" };
}
var r = { aberto: false, f: q(), res: null, msg: [], svg: "", memorial: "" };
function s() { var Y = a.BIM; try { return Y && Y.editarOps ? f(Y.editarOps()) : []; } catch (Z) { return []; } }
function t() { var Y = n(); return Y ? f(Y.corredores()) : []; }
function u() { var Y = a.InfLoteOps; try { return Y && Y.dasOps ? (Y.dasOps(s())[0] || null) : null; } catch (Z) { return null; } }
function v() {
var Y = t();
if (r.f.alvo === "loteamento") { var Z = u(), _ = {}; if (!Z) return []; f(Z.ruas).forEach(function ($) { _[String($.eixoId)] = 1; }); return Y.filter(function ($) { return _[String($.eixoId)]; }).map(function ($) { return String($.id); }); }
return r.f.corredor ? [String(r.f.corredor)] : [];
}
function w(Y) {
var Z = n(), _ = Z ? Z.resultado() : null, $ = {}; if (!_) return $;
f(_.corredores).forEach(function (aa) {
if (!aa.ok || !aa.R || !aa.R.totais || Y.indexOf(String(aa.id)) < 0) return;
var ba = aa.R.totais.camadas || {};
Object.keys(ba).forEach(function (ca) {
var da = ba[ca], ea = ca, fa = 1; while ($[ea] && ($[ea].material !== da.material || Math.abs(($[ea].espessura || 0) - (da.espessura || 0)) > 1e-9)) { fa++; ea = ca + "~" + fa; }
if (!$[ea]) $[ea] = { volume: 0, material: da.material, nome: da.nome, espessura: da.espessura }; $[ea].volume += da.volume || 0;
});
});
return $;
}
function x() {
return g(r.f.classes).split(/\r?\n/).map(function (Y) { return Y.trim(); }).filter(function (Y) { return Y; }).map(function (Y) { var Z = Y.split(";"); return { nome: g(Z[0]).trim(), vmd: j(Z[1]), fv: j(Z[2]) }; });
}
function y() {
var Y = r.f;
if (Y.modo === "direto") return { modo: "direto", Ndireto: j(Y.Ndireto), fonteN: Y.fonteN };
return { modo: "vmd", periodo: j(Y.periodo), anoInicial: j(Y.anoInicial), metodoFC: Y.metodoFC, crescimento: Y.crescimento, taxa: j(Y.taxa), c: j(Y.c), classes: x() };
}
function z() {
var Y = r.f, Z = { ok: false, metodo: Y.metodo, pendencias: [], avisos: [] }, _ = a.InfPavTrafego, $ = a.InfPavFlex, aa = a.InfPavAlt;
r.res = Z; r.svg = "";
if (Y.metodo === "flexivel") {
if (!_ || !$) { Z.motivo = "Os motores do pavimento (js/infpavtrafego.js, js/infpavflex.js) não carregaram."; return false; }
var ba = _.calcularN(y()); Z.trafego = ba;
if (!ba.ok) { Z.motivo = ba.motivo || "Tráfego incompleto."; Z.pendencias = f(ba.pendencias).slice(); return false; }
var ca = { N: ba.N, cbrSubleito: j(Y.cbrSub), expSubleito: j(Y.expSub), revestimento: { material: Y.revMat }, base: { material: Y.baseMat, cbr: j(Y.baseCbr), exp: j(Y.baseExp), ll: j(Y.baseLL), ip: j(Y.baseIP), ea: j(Y.baseEA), sobrelargura: j(Y.baseSobre) },
subBase: { material: Y.subMat, cbr: j(Y.subCbr), exp: j(Y.subExp), ig: j(Y.subIG), sobrelargura: j(Y.subSobre) }, reforco: { usar: Y.refUsar === "sim", material: "granular", cbr: j(Y.refCbr), exp: j(Y.refExp), sobrelargura: j(Y.refSobre) }, conservador12H20: Y.conf12 === "sim" };
if (j(Y.revCm) != null) ca.revestimento.espessuraCm = j(Y.revCm);
var da = $.dimensionar(ca); Z.flex = da;
if (!da.ok) { Z.motivo = da.motivo || "Dimensionamento não concluído."; Z.pendencias = f(da.pendencias).slice(); Z.sugestoes = f(da.sugestoes); Z.reprovadas = f(da.reprovadas); return false; }
Z.camadas = da.camadas; Z.sobrePend = f(da.sobrelarguraPendente); Z.fonteCamadas = da.fonteCamadas || f(da.fontes).join("; "); Z.pendencias = f(da.pendencias).concat(f(ba.pendencias)); Z.avisos = f(da.avisos).concat(f(ba.avisos));
Z.tsd = !!(da.R && da.R.tsd); Z.ok = true; return true;
}
if (!aa) { Z.motivo = "O módulo js/infpavalt.js não carregou."; return false; }
var ea = {}; if (Y.altRev !== "") ea.rev = Y.altRev; if (Y.altCol !== "") ea.col = Y.altCol; if (Y.altBase !== "") ea.base = Y.altBase; if (Y.altSub !== "") ea.sub = Y.altSub;
var fa = aa.estruturaTipo(Y.metodo, ea, { confirmaPremissa: Y.confirma === "sim" }); Z.alt = fa;
if (!fa.ok) { Z.motivo = fa.motivo || "Informe as espessuras."; Z.pendencias = f(fa.pendencias).slice(); return false; }
Z.camadas = fa.camadas; Z.fonteCamadas = fa.fonteCamadas; Z.pendencias = f(fa.pendencias).slice(); Z.avisos = []; Z.ok = true; return true;
}
function A() { var Y = j(r.f.densidade); return Y != null && Y > 0 ? Y : null; }
function B(Y) {
var Z = p(), _ = r.res; if (!Z || !_ || !_.ok) return null;
return Z.opPavimento({ id: r.f.id || "pav1", nome: r.f.nome, metodo: r.f.metodo, entrada: { f: l(r.f) }, camadas: _.camadas, fonteCamadas: _.fonteCamadas, densidadeCBUQ: A(), revestimentoTipo: _.tsd ? "tsd" : "",
pendencias: _.pendencias, sobrelarguraPendente: _.sobrePend || [], confirmaPremissa: r.f.metodo !== "flexivel" && r.f.confirma === "sim", alvo: { tipo: r.f.alvo === "loteamento" ? "loteamento" : "via", corredores: Y || [] } });
}
function C() {
var Y = p(), Z = n(); if (!Y || !Z) { L(["O módulo de aplicação não carregou."]); return; }
if (!z()) { L([r.res.motivo || "Dimensionamento incompleto."]); R(); return; }
var _ = v(); if (!_.length) { L([r.f.alvo === "loteamento" ? "O loteamento não tem ruas que já viraram corredor (use Corredor primeiro)." : "Escolha a via (corredor)."]); return; }
var $ = B(_); if (!$) { L(["Pavimento não montado."]); return; }
var aa = Y.aplicar({ pav: $, tipos: Z.tipos(), corredores: t(), alvos: _, lote: r.f.alvo === "loteamento" ? u() : null });
if (!aa.ok) { L([aa.motivo || "Nada foi aplicado."].concat(aa.avisos)); R(); return; }
aa.ops.forEach(function (ba) { Z.gravar(ba); });
m("Pavimento aplicado a " + aa.corredores.length + " via(s)."); L(["Pavimento aplicado a " + aa.corredores.length + " via(s) (seção derivada " + aa.secoes.join(", ") + ")."].concat(aa.avisos));
R();
}
function D(Y) {
var Z = r.res, _ = p(), $ = _.quadro(w(Y), { densidadeCBUQ: A() });
return { nome: r.f.nome, metodo: r.f.metodo, trafego: Z.trafego, flex: Z.flex, alt: Z.alt, quadro: $, densidadeCBUQ: A(), alvo: (r.f.alvo === "loteamento" ? "Todas as ruas do loteamento (" : "Via: ") + Y.join(", ") + (r.f.alvo === "loteamento" ? ")" : ""), secoes: [], entrada: { f: r.f } };
}
function E(Y) {
var Z = n(), _ = o(), $ = t(), aa = $.filter(function (da) { return String(da.id) === String(Y[0]); })[0]; if (!aa || !_) return null;
var ba = Z.tipos()[String(aa.tipoPadrao)]; if (!ba) return null;
var ca = _.clone(_.normalizar(ba)); ca.camadas = l(r.res.camadas); return ca;
}
function F(Y, Z, _) {
try { var $ = new a.Blob([Z], { type: _ || "text/plain;charset=utf-8" }), aa = c().createElement("a"); aa.href = a.URL.createObjectURL($); aa.download = Y; c().body.appendChild(aa); aa.click(); a.setTimeout(function () { try { c().body.removeChild(aa); a.URL.revokeObjectURL(aa.href); } catch (ba) {} }, 500); return true; } catch (ba) { return false; }
}
function G() {
if (!z()) { L([r.res.motivo || "Dimensionamento incompleto."]); R(); return; }
var Y = a.InfPavMemorial, Z = v(); if (!Y) { L(["O módulo do memorial não carregou."]); return; }
var _ = a.BIM, $ = _ && _.editarEstado ? (_.editarEstado() || {}).estado : null, aa = Y.gerar(D(Z), { obra: { nome: $ && $.obra && $.obra.nome ? $.obra.nome : "" } });
if (!aa.ok) { L([aa.motivo || "Memorial não gerado."]); return; }
r.memorial = aa.html;
try { var ba = a.open("", "_blank"); if (ba) { ba.document.write(aa.html); ba.document.close(); } else F("memorial-pavimento.html", aa.html, "text/html;charset=utf-8"); } catch (ca) { F("memorial-pavimento.html", aa.html, "text/html;charset=utf-8"); }
L(["Memorial gerado."].concat(f(aa.pendencias).map(function (ca) { return "Pendência: " + ca; })));
}
function H(Y) {
if (!z()) { L([r.res.motivo || "Dimensionamento incompleto."]); R(); return; }
var Z = a.InfPavPranchas, _ = v(); if (!Z) { L(["O módulo da prancha não carregou."]); return; }
if (!_.length) { L(["Escolha a via para a prancha."]); return; }
var $ = E(_); if (!$) { L(["Não achei a seção-tipo da via escolhida."]); return; }
var aa = D(_); aa.tipo = $; var ba = a.BIM, ca = ba && ba.editarEstado ? (ba.editarEstado() || {}).estado : null;
var da = Z.gerar(aa, { obra: ca && ca.obra && ca.obra.nome ? ca.obra.nome : "", empresa: "RA Engenharia" });
if (!da.ok || !f(da.folhas).length) { L(f(da.avisos).length ? da.avisos : ["Prancha não gerada."]); return; }
r.svg = da.folhas[0].svg; R();
if (Y && a.SvgPdf) F("prancha-pavimento.pdf", a.SvgPdf.pdf([r.svg], { titulo: "Pavimento" }), "application/pdf");
L(["Prancha gerada (prévia na janela)."].concat(f(da.avisos)));
}
function I() { var Y = K(); return f(Y && Y.terreno && Y.terreno.topos).map(function (Z) { return "edit:" + Z.id; }); }
function J(Y) {
var Z = a.BIM; if (!Z || !Z.ocultarUids || !Z.mostrarTudo) { L(["O 3D não está disponível para esconder o terreno."]); return false; }
if (Y === false) { if (r.corte) Z.mostrarTudo(); r.corte = false; R(); return true; }
var _ = I(); if (!_.length) { L(["Não há terreno na obra para esconder."]); return false; }
var $ = Z.ocultarUids(_); r.corte = $ > 0; L([$ > 0 ? "Terreno escondido: o corte das camadas aparece nas pontas da via. Use 'Mostrar o terreno' para voltar." : "Não consegui esconder o terreno."]); R(); return $ > 0;
}
function K() { var Y = a.BIM, Z = Y && Y.editarEstado ? Y.editarEstado() : null; return Z ? Z.estado : null; }
function L(Y) { r.msg = f(Y); var Z = d("ip-msg"); if (Z) Z.textContent = r.msg.join("\n"); }
function M() {
if (d("inf-pav-css")) return;
var Y = c().createElement("style"); Y.id = "inf-pav-css";
Y.textContent = "#inf-pav{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1100px,calc(100vw - 20px));height:min(800px,calc(100vh - 56px));background:#fff;color:#1c2733;border:1px solid #7fa0c4;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
"#inf-pav .ip-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#1f4e79,#2f78b5);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-pav .ip-topo span{flex:1}#inf-pav .ip-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer}" +
"#inf-pav .ip-corpo{flex:1;display:flex;min-height:0}#inf-pav .ip-esq{width:420px;border-right:1px solid #d3e0ee;overflow:auto;padding:8px 12px 14px;background:#f5f9fd}#inf-pav .ip-dir{flex:1;display:flex;flex-direction:column;min-width:0;overflow:auto;padding:10px 14px}" +
"#inf-pav h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#3b6a99}#inf-pav .ip-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-pav .ip-l label{flex:0 0 150px;font-size:12px;color:#34495e}#inf-pav .ip-l input,#inf-pav .ip-l select{flex:1;min-width:0;padding:3px 5px;border:1px solid #b9c9da;border-radius:4px;font:inherit}" +
"#inf-pav textarea{width:100%;box-sizing:border-box;min-height:64px;border:1px solid #b9c9da;border-radius:4px;font:12px Consolas,monospace;padding:4px}#inf-pav .ip-bt{padding:5px 10px;border:1px solid #2f78b5;background:#fff;color:#1f4e79;border-radius:5px;cursor:pointer;font:inherit;margin:2px 4px 2px 0}#inf-pav .ip-bt.pri{background:#2f78b5;color:#fff}" +
"#inf-pav .ip-msg{white-space:pre-wrap;color:#7a2d2d;font-size:12px;margin:8px 0;min-height:16px}#inf-pav table{border-collapse:collapse;margin:6px 0;font-size:12px}#inf-pav td,#inf-pav th{border:1px solid #c9d0d6;padding:2px 7px}#inf-pav th{background:#eceff2}#inf-pav .ip-p{color:#b91c1c}#inf-pav .ip-prev{border:1px solid #d3e0ee;margin-top:8px;overflow:auto;max-height:420px}#inf-pav .ip-prev svg{width:100%;height:auto;display:block}";
c().head.appendChild(Y);
}
function N(Y, Z, _) { return "<div class='ip-l'><label title='" + h(_ || "") + "'>" + h(Y) + "</label><input type='text' data-ipc='" + Z + "' value='" + h(r.f[Z]) + "'></div>"; }
function O(Y, Z, _) { return "<div class='ip-l'><label>" + h(Y) + "</label><select data-ipc='" + Z + "'>" + _.map(function ($) { return "<option value='" + h($[0]) + "'" + (String(r.f[Z]) === String($[0]) ? " selected" : "") + ">" + h($[1]) + "</option>"; }).join("") + "</select></div>"; }
function P() { var Y = a.InfPavFlex; return Y && Y.MATERIAIS ? Object.keys(Y.MATERIAIS).map(function (Z) { return [Z, Y.MATERIAIS[Z].rotulo]; }) : [["cbuq", "CBUQ"], ["granular", "Camada granular"]]; }
function Q() {
var Y = c(); M(); var Z = d("inf-pav"); if (Z) return Z;
Z = Y.createElement("div"); Z.id = "inf-pav"; b = Z;
Z.innerHTML = "<div class='ip-topo'><span>Pavimentação - tráfego, dimensionamento, camadas na via, memorial e prancha</span><button class='ip-x' data-ip='fechar' title='Fechar'>&times;</button></div><div class='ip-corpo'><div class='ip-esq' id='ip-esq'></div><div class='ip-dir' id='ip-dir'></div></div>";
Y.body.appendChild(Z);
Z.addEventListener("click", function (_) { var $ = _.target; if ($ && ($.tagName === "SELECT" || $.tagName === "INPUT" || $.tagName === "OPTION" || $.tagName === "TEXTAREA")) return; while ($ && $ !== Z && !($.getAttribute && $.getAttribute("data-ip"))) $ = $.parentNode; if ($ && $ !== Z && $.getAttribute) T($.getAttribute("data-ip")); });
Z.addEventListener("change", function (_) { var $ = _.target, aa = $ && $.getAttribute ? $.getAttribute("data-ipc") : null; if (!aa) return; r.f[aa] = $.type === "checkbox" ? ($.checked ? "sim" : "nao") : $.value; if (aa === "metodo" || aa === "alvo" || aa === "modo") R(); });
return Z;
}
function R() {
var Y = r.f, Z = [], _ = t(), $ = u();
Z.push("<h4>1 Onde aplicar</h4>" + N("Nome do pavimento", "nome") + N("Identificador", "id", "Reaplicar o mesmo identificador regrava o mesmo pavimento (não duplica).") +
O("Aplicar a", "alvo", [["via", "Uma via (corredor)"], ["loteamento", "Todas as ruas do loteamento"]]) +
(Y.alvo === "via" ? O("Via", "corredor", [["", "- escolha -"]].concat(_.map(function (aa) { return [String(aa.id), aa.nome || ("Corredor " + aa.id)]; }))) : "<div class='ip-l'><label>Loteamento</label><span>" + ($ ? h($.nome || $.id) + ": " + v().length + " via(s) com corredor" : "não há loteamento na obra") + "</span></div>"));
Z.push("<h4>2 Método</h4>" + O("Método", "metodo", [["flexivel", "Flexível (DNER, IPR-719)"], ["intertravado", "Intertravado (PREMISSA)"], ["permeavel", "Permeável (PREMISSA)"]]));
if (Y.metodo === "flexivel") {
Z.push("<h4>3 Tráfego (IPR-723)</h4>" + O("Origem do N", "modo", [["vmd", "Calcular por VMD e fator de veículo"], ["direto", "Informar o N"]]));
if (Y.modo === "direto") Z.push(N("N (eixo-padrão 8,2 tf)", "Ndireto") + N("Fonte do N", "fonteN"));
else Z.push(N("Período (anos)", "periodo") + N("Ano inicial", "anoInicial", "Opcional") + O("Fator de carga", "metodoFC", [["usace", "USACE (Tab. 42)"], ["aashto", "AASHTO (Tab. 41)"]]) +
O("Crescimento", "crescimento", [["anual", "Anual (IPR-723, com c)"], ["aritmetica", "Aritmético (IPR-719 p. 143)"], ["geometrica", "Geométrico (IPR-719 p. 143)"]]) + N("Taxa (% ao ano)", "taxa") + N("c (% na faixa)", "c", "Percentual de veículos na faixa de projeto: sem valor padrão (Tabela 43 do IPR-723 é só sugestão).") +
"<div style='font-size:12px;color:#34495e;margin-top:4px' title='IPR-723, Tabela 43, p. 246: no modo anual o VMD é dos DOIS sentidos (o c leva à faixa de projeto). No modo aritmético/geométrico do IPR-719 o VMD é de UM sentido.'>Classes, uma por linha: <b>nome; VMD (DOIS sentidos no modo anual — IPR-723, Tab. 43, p. 246; UM sentido no modo do IPR-719); FV</b></div><textarea data-ipc='classes'>" + h(Y.classes) + "</textarea>");
Z.push("<h4>4 Solo e materiais (ensaios)</h4>" + N("CBR do subleito (%)", "cbrSub") + N("Expansão do subleito (%)", "expSub") +
O("Revestimento", "revMat", P().filter(function (aa) { return /cbuq|pre_|penet/.test(aa[0]); }).concat([["tsd", "Tratamento superficial betuminoso (só N ≤ 10^6, Tabela 32)"]])) + N("Espessura do revest. (cm)", "revCm", "Vazio = mínimo da Tabela 32 (IPR-719, p. 147).") +
O("Base", "baseMat", P().filter(function (aa) { return !/cbuq|pre_|penet/.test(aa[0]); })) + N("Base: CBR (%)", "baseCbr") + N("Base: expansão (%)", "baseExp") + N("Base: LL (%)", "baseLL") + N("Base: IP (%)", "baseIP") + N("Base: equiv. de areia", "baseEA") + N("Base: sobrelargura (m/lado)", "baseSobre", "PREMISSA do projetista: quanto a base passa da borda da pista/sarjeta, de cada lado. Vazio = fica PENDENTE no orçamento (não vira zero em silêncio).") +
O("Sub-base", "subMat", P().filter(function (aa) { return !/cbuq|pre_|penet/.test(aa[0]); })) + N("Sub-base: CBR (%)", "subCbr") + N("Sub-base: expansão (%)", "subExp") + N("Sub-base: IG", "subIG") + N("Sub-base: sobrelargura (m/lado)", "subSobre", "PREMISSA do projetista (vazio = pendente no orçamento).") +
O("Reforço do subleito", "refUsar", [["nao", "Sem reforço"], ["sim", "Com reforço"]]) + (Y.refUsar === "sim" ? N("Reforço: CBR (%)", "refCbr") + N("Reforço: expansão (%)", "refExp") + N("Reforço: sobrelargura (m/lado)", "refSobre") : "") +
O("Opção conservadora 1,2·H20", "conf12", [["nao", "Desligada (padrão)"], ["sim", "Ligada (N > 10^7) — fonte DNER 1981, NÃO conferida na biblioteca"]]));
} else {
Z.push("<h4>3 Estrutura (premissa do projetista)</h4><div class='ip-p' style='font-size:12px'>" + h(a.InfPavAlt ? a.InfPavAlt.PEDIDO : "") + "</div>" + N("Revestimento (cm)", "altRev") + N("Colchão / assentamento (cm)", "altCol") + N("Base (cm)", "altBase") + N("Sub-base (cm)", "altSub") +
"<div class='ip-l' style='align-items:flex-start'><label style='flex:0 0 150px'>Confirmação</label><span style='flex:1'><input type='checkbox' data-ipc='confirma' " + (Y.confirma === "sim" ? "checked" : "") + "> <b>Confirmo</b> que esta estrutura (as espessuras acima, ou as iniciais do programa) é PREMISSA minha, sem dimensionamento por norma (NBR 15953 / NBR 16416 / ABCP ET-27 fora da biblioteca). Sem marcar, não aplica.</span></div>");
}
Z.push("<h4>Densidade</h4>" + N("Densidade do CBUQ (t/m³)", "densidade", "Do projeto da mistura ou do ensaio. Sem valor, a linha em toneladas fica pendente."));
Z.push("<div style='margin-top:10px'><button class='ip-bt' data-ip='calcular'>Dimensionar</button><button class='ip-bt pri' data-ip='aplicar' id='ip-aplicar'" + (r.res && !r.res.ok ? " disabled title='Dimensionamento reprovado: corrija os dados'" : "") + ">Aplicar à(s) via(s)</button><button class='ip-bt' data-ip='memorial'>Memorial</button><button class='ip-bt' data-ip='prancha'>Prancha (prévia)</button><button class='ip-bt' data-ip='pdf'>Prancha (PDF)</button><button class='ip-bt' data-ip='corte'>" + (r.corte ? "Mostrar o terreno" : "Ver corte no 3D (esconde o terreno)") + "</button></div>");
d("ip-esq").innerHTML = Z.join(""); S();
}
function S() {
var Y = r.res, Z = []; if (!Y) Z.push("<p>Preencha os dados e clique em <b>Dimensionar</b>. O programa não assume nenhum valor de tráfego, CBR ou densidade.</p>");
else if (!Y.ok) { Z.push("<p class='ip-p'><b>NÃO APLICA: " + h(Y.motivo || "Dimensionamento incompleto.") + "</b></p>"); if (Y.flex && f(Y.flex.verificacoes).length) Z.push("<div style='font-size:12px'>" + Y.flex.verificacoes.map(function (ea) { return "<span style='color:" + (ea.ok ? "#1b5e20" : "#b91c1c") + "'>" + (ea.ok ? "atende" : "NÃO ATENDE") + ": " + h(ea.texto) + "</span>"; }).join("<br>") + "</div>"); if (f(Y.sugestoes).length) Z.push("<h4>O que fazer</h4><ul>" + Y.sugestoes.map(function (ea) { return "<li>" + h(ea) + "</li>"; }).join("") + "</ul>"); if (f(Y.pendencias).length) Z.push("<ul>" + Y.pendencias.map(function (ea) { return "<li class='ip-p'>" + h(ea) + "</li>"; }).join("") + "</ul>"); }
else {
var _ = p(), $ = v(), aa = $.length > 0 && t().filter(function (ea) { return $.indexOf(String(ea.id)) >= 0; }).every(function (ea) { return g(ea.tipoPadrao).slice(-(g(r.f.id).length + 1)) === "@" + g(r.f.id); }), ba = _.quadro(aa ? w($) : {}, { densidadeCBUQ: A() }), ca = Y.flex, da = Y.trafego;
if (da) Z.push("<p><b>N = " + Number(da.N).toExponential(2).replace(".", ",") + "</b>" + (da.FVmedio != null ? " · FV médio " + k(da.FVmedio, 3) : "") + "</p>");
if (ca) Z.push("<p>Hm = " + k(ca.H.Hm, 1) + " cm · H20 = " + k(ca.H.H20, 1) + " cm" + (ca.H.Hn != null ? " · Hn = " + k(ca.H.Hn, 1) + " cm" : "") + " · espessura total " + k(ca.espessuraPavimentoCm, 0) + " cm</p>");
Z.push("<table><tr><th>Camada</th><th>Material</th><th>Espessura (cm)</th></tr>" + Y.camadas.map(function (ea) { return "<tr><td>" + h(ea.nome) + "</td><td>" + h(ea.material) + "</td><td style='text-align:right'>" + k(ea.espessura * 100, 1) + "</td></tr>"; }).join("") + "</table>");
if (ca && f(ca.verificacoes).length) Z.push("<div style='font-size:12px'>" + ca.verificacoes.map(function (ea) { return h(typeof ea === "string" ? ea : (ea.texto || ea.t || JSON.stringify(ea))); }).join("<br>") + "</div>");
if (ba.linhas.length) Z.push("<h4>Quadro de camadas (da via com este pavimento aplicado)</h4><table><tr><th>Camada</th><th>Esp. (cm)</th><th>Área (m²)</th><th>Volume (m³)</th><th>Massa (t)</th></tr>" + ba.linhas.map(function (ea) { return "<tr><td>" + h(ea.nome) + "</td><td>" + k(ea.espessura * 100, 1) + "</td><td>" + k(ea.areaM2, 1) + "</td><td>" + k(ea.volumeM3, 2) + "</td><td>" + (ea.betuminosa ? (ea.massaT == null ? "pendente" : k(ea.massaT, 1)) : "-") + "</td></tr>"; }).join("") + "</table>");
f(ba.pendencias).concat(f(Y.pendencias), f(Y.avisos)).forEach(function (ea) { Z.push("<div class='ip-p'>" + h(ea) + "</div>"); });
}
Z.push("<div class='ip-msg' id='ip-msg'>" + h(r.msg.join("\n")) + "</div>"); if (r.svg) Z.push("<div class='ip-prev' id='ip-prev'>" + r.svg + "</div>");
d("ip-dir").innerHTML = Z.join("");
}
function T(Y) {
if (Y === "fechar") W(); else if (Y === "calcular") { z(); R(); } else if (Y === "aplicar") C(); else if (Y === "memorial") G(); else if (Y === "prancha") H(false); else if (Y === "pdf") H(true); else if (Y === "corte") J(!r.corte);
}
function U() {
var Y = p(), Z = Y ? f(Y.pavimentosDasOps(s())) : [], _ = Z.filter(function (aa) { return aa.id === r.f.id; })[0] || Z[Z.length - 1];
if (_ && _.entrada && _.entrada.f) { var $ = q(); Object.keys(_.entrada.f).forEach(function (aa) { if (aa in $) $[aa] = g(_.entrada.f[aa]); }); r.f = $; }
}
function V() {
if (b && a.InfJanela && a.InfJanela.destacada(b)) { try { b.ownerDocument.defaultView.focus(); } catch (Y) {} return true; }
if (!c() || !p() || !n()) return false;
U(); if (r.f.alvo === "via" && !r.f.corredor && t().length) r.f.corredor = String(t()[0].id);
r.aberto = true; r.res = null; r.svg = ""; r.msg = []; Q(); d("inf-pav").style.display = "flex";
try { if (a.InfJanela) a.InfJanela.adotar(d("inf-pav"), { tipo: "inf-pav", aoFechar: W, aoRedimensionar: function () {} }); } catch (Y) {}
R(); return true;
}
function W() { if (r.corte) J(false); if (a.InfJanela && b) a.InfJanela.voltar(b); r.aberto = false; var Y = d("inf-pav"); if (Y) Y.style.display = "none"; }
var X = {
ativo: e, abrir: V, fechar: W, _U: r, _calcular: z, _aplicar: C, _painel: R, corte3d: J, _alvos: v,
configurar: function (Y) { Object.keys(Y || {}).forEach(function (Z) { r.f[Z] = String(Y[Z]); }); if (r.aberto) R(); },
registrar: function (Y) {
var Z = a.BimRibbon;
if (!e() || !Z || !Y) return false;
Z.acrescentar("massa-terreno", "Massa e terreno", "Pavimentação", [
{ id: "inf-pav-abrir", rotulo: "Pavimen-\ntação", icone: "regua", grande: true, dica: "Dimensiona o pavimento flexível pelo método do DNER (tráfego N pelo IPR-723, espessuras pelo IPR-719) com os dados que você informar, grava as camadas na seção-tipo da via (ou de todas as ruas do loteamento), mostra o corte em 3D, soma volumes por camada no orçamento da via e gera o memorial e a prancha. Intertravado e permeável entram só como premissa marcada." }
], "anotar");
Y["inf-pav-abrir"] = function () { V(); return true; };
return true;
}
};
a.InfPavUI = X;
if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
