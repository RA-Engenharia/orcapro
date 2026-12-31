/*RA:72df46a3f29924871546b3887c9422b7:9fcbc691f8ff7bcc656152fe2c0a9e3d*/
(function (a) {
"use strict";
var b = null;
function c() { return (b && b.ownerDocument) || a.document; }
function d(da, ea) { if (a.InfJanela) a.InfJanela.ouvir("inf-sup", da, ea); else a.addEventListener(da, ea); }
function e() { return a.InfSuperficie || null; }
function f() { return a.BimTerreno || null; }
function g() { return a.InfLandXML || null; }
function h() { return a.BIM || null; }
function i() { return a.BimTerrenoUI || null; }
function j() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (da) { return false; } }
function k(da) { return Array.isArray(da) ? da : []; }
function l(da) { return da == null ? "" : String(da); }
function m(da, ea) { var fa = Number(da); return isFinite(fa) ? fa.toFixed(ea == null ? 2 : ea).replace(".", ",") : "—"; }
function n(da) { return l(da).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function o() { var da = h(), ea = da && da.editarEstado ? da.editarEstado() : null; return ea ? ea.estado : null; }
function p(da, ea) { try { if (a.UI && a.UI.toast) a.UI.toast(da, ea || "ok"); } catch (fa) {} }
var q = { crista: "#b3261e", pe: "#1565c0", meiofio: "#6a1b9a", agua: "#00838f", diagonal: "#555555", outra: "#e65100" };
var r = { crista: "Crista", pe: "Pé", meiofio: "Meio-fio", agua: "Borda d'água", outra: "Outra" };
var s = [["ver", "Malha e curvas"], ["declividade", "Declividade em faixas"], ["cotas", "Cotas em faixas"], ["escoamento", "Escoamento e talvegues"], ["bacia", "Bacia de contribuição"], ["calor", "Comparar: mapa de calor"]];
var t = { aberto: false, sel: null, ref: null, vis: {}, modo: "ver", tool: null, pts: [], msg: [], tipoQuebra: "crista", cotaManual: "", passoCotas: "", limites: "3, 8, 15, 30", erroSimp: "0,05",
exutorio: null, view: null, cache: {}, el: {}, legenda: "", relatorio: "" };
function u() { var da = o(); return da && da.terreno && e() ? e().listar(da.terreno) : []; }
function v() {
var da = u(); if (!da.length) return null;
var ea = da.filter(function (fa) { return String(fa.id) === String(t.sel); })[0];
if (!ea) { ea = da[0]; t.sel = ea.id; }
return ea;
}
function w() {
var da = u(), ea = v(); if (!ea) return null;
var fa = da.filter(function (ha) { return String(ha.id) === String(t.ref) && String(ha.id) !== String(ea.id); })[0];
if (!fa) { var ga = da.filter(function (ha) { return String(ha.id) !== String(ea.id); }); fa = ga.filter(function (ha) { return ha.papel === "projeto" || ha.papel === "final"; })[0] || ga[0] || null; }
return fa || null;
}
function x(da, ea) { if (!(da in t.cache)) t.cache[da] = ea(); return t.cache[da]; }
function y(da) { return da.id + "|" + da.S.P.length + "|" + da.S.T.length + "|" + da.S.areaProjetada.toFixed(4) + "|" + da.S.zmin.toFixed(4) + "|" + da.S.zmax.toFixed(4) + "|" + (da.S.fixas ? da.S.fixas.length : 0); }
function z(da) { var ea = i(); if (ea && ea._enviar) return ea._enviar(da); return false; }
function A() { var da = i(); return da && da._novoId ? da._novoId() : "t" + Date.now().toString(36); }
function B() {
if (c().getElementById("inf-sup-css")) return;
var da = c().createElement("style"); da.id = "inf-sup-css";
da.textContent =
"#inf-sup{position:fixed;left:50%;top:54px;transform:translateX(-50%);width:min(1180px,calc(100vw - 24px));height:min(700px,calc(100vh - 70px));background:#fff;color:#1b2a1b;border:1px solid #9bb59a;border-radius:10px;box-shadow:0 14px 48px rgba(0,0,0,.35);z-index:9500;display:flex;flex-direction:column;font:13px/1.35 'Segoe UI',system-ui,sans-serif}" +
"#inf-sup .is-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:#3E7D3A;color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}" +
"#inf-sup .is-topo span{flex:1}#inf-sup .is-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
"#inf-sup .is-corpo{flex:1;display:flex;min-height:0}" +
"#inf-sup .is-esq{width:318px;border-right:1px solid #d5e0d4;overflow:auto;padding:10px 12px;background:#f6f9f5}" +
"#inf-sup .is-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
"#inf-sup h4{margin:10px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#4d6b4b}" +
"#inf-sup .is-sup{display:flex;align-items:center;gap:6px;padding:4px 6px;border:1px solid transparent;border-radius:6px;cursor:pointer}#inf-sup .is-sup.on{background:#e3efe1;border-color:#9bb59a}" +
"#inf-sup .is-sup b{flex:1;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#inf-sup select,#inf-sup input[type=text]{font:inherit;padding:2px 4px;border:1px solid #b9c9b8;border-radius:4px;background:#fff;color:inherit}" +
"#inf-sup .is-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 9px;border:1px solid #9bb59a;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#1b2a1b}#inf-sup .is-bt:hover{background:#eaf3e8}#inf-sup .is-bt.on{background:#3E7D3A;color:#fff;border-color:#3E7D3A}" +
"#inf-sup .is-barra{display:flex;gap:6px;align-items:center;padding:7px 10px;border-bottom:1px solid #d5e0d4;flex-wrap:wrap}" +
"#inf-sup .is-cv{flex:1;min-height:0;position:relative;background:#fbfcfa}#inf-sup canvas{position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair}" +
"#inf-sup .is-leg{max-height:210px;overflow:auto;border-top:1px solid #d5e0d4;padding:8px 12px;background:#fff}" +
"#inf-sup .is-leg table{border-collapse:collapse;width:100%}#inf-sup .is-leg td{padding:2px 6px;border-bottom:1px solid #eef3ee}#inf-sup .is-sw{display:inline-block;width:16px;height:12px;border:1px solid rgba(0,0,0,.25);vertical-align:middle}" +
"#inf-sup .is-msg{margin-top:8px;font-size:12px;color:#33502f;white-space:pre-wrap}#inf-sup .is-aviso{color:#8a4b00}";
c().head.appendChild(da);
}
function C() {
var da = c(); B();
var ea = da.getElementById("inf-sup"); if (ea) return ea;
ea = da.createElement("div"); ea.id = "inf-sup"; b = ea;
ea.innerHTML = "<div class='is-topo'><span>Superfícies do terreno</span><button class='is-x' data-is='fechar' title='Fechar'>&times;</button></div>" +
"<div class='is-corpo'><div class='is-esq' id='is-esq'></div><div class='is-dir'><div class='is-barra' id='is-barra'></div><div class='is-cv' id='is-cv'><canvas id='is-canvas'></canvas></div><div class='is-leg' id='is-leg'></div></div></div>";
da.body.appendChild(ea);
ea.addEventListener("click", function (ga) {
var ha = ga.target; if (ha && (ha.tagName === "SELECT" || ha.tagName === "INPUT" || ha.tagName === "OPTION")) return;
while (ha && ha !== ea && !(ha.getAttribute && ha.getAttribute("data-is"))) ha = ha.parentNode;
if (ha && ha !== ea && ha.getAttribute) F(ha.getAttribute("data-is"), ha);
});
ea.addEventListener("change", function (ga) { var ha = ga.target; if (ha && ha.getAttribute && ha.getAttribute("data-isc")) G(ha.getAttribute("data-isc"), ha); });
var fa = da.getElementById("is-canvas");
fa.addEventListener("click", function (ga) { var ha = fa.getBoundingClientRect(); J(ga.clientX - ha.left, ga.clientY - ha.top, ga); });
fa.addEventListener("dblclick", function (ga) { if (t.tool === "quebra" || t.tool === "contorno" || t.tool === "ilha") { K(); } });
d("resize", function () { if (t.aberto) _(); });
return ea;
}
function D() {
var da = c(), ea = u(), fa = v(), ga = [];
ga.push("<h4>Superfícies da obra</h4>");
if (!ea.length) ga.push("<div class='is-msg'>Nenhuma superfície ainda. Use o botão <b>Importar LandXML</b> abaixo, ou crie o terreno em Massa e terreno (Topossólido, Curvas do DXF ou Pontos do levantamento).</div>");
ea.forEach(function (la) {
var ma = fa && String(la.id) === String(fa.id);
ga.push("<div class='is-sup" + (ma ? " on" : "") + "' data-is='sel' data-id='" + n(la.id) + "'><input type='checkbox' data-isc='vis' data-id='" + n(la.id) + "'" + (t.vis[la.id] !== false ? " checked" : "") + " title='Visível'>" +
"<b title='" + n(la.nome) + "'>" + n(la.nome) + "</b><select data-isc='papel' data-id='" + n(la.id) + "'>" + Object.keys(e().PAPEIS).map(function (na) { return "<option value='" + na + "'" + (la.papel === na ? " selected" : "") + ">" + e().PAPEIS[na] + "</option>"; }).join("") + "</select></div>");
});
if (fa) ga.push("<div class='is-msg'>" + m(fa.S.areaProjetada, 1) + " m² projetados · " + fa.S.P.length + " pontos · " + fa.S.T.length + " triângulos · cotas " + m(fa.S.zmin) + " a " + m(fa.S.zmax) + " m" +
(fa.S.fixas && fa.S.fixas.length ? " · " + fa.S.fixas.length + " arestas fixas" : "") + "</div>");
if (fa && fa.el && fa.el.geo && a.InfMapa) ga.push("<div class='is-msg is-aviso'>" + n(a.InfMapa.resumo(fa.el.geo)) + "<br><b>Atenção:</b> " + n(fa.el.geo.aviso || a.InfMapa.AVISO) + "</div>");
ga.push("<h4>Linhas de quebra, contorno e ilhas</h4>");
ga.push("<button class='is-bt" + (t.tool === "quebra" ? " on" : "") + "' data-is='tool' data-t='quebra'>Linha de quebra</button><select data-isc='tipoQuebra'>" + Object.keys(r).map(function (la) { return "<option value='" + la + "'" + (t.tipoQuebra === la ? " selected" : "") + ">" + r[la] + "</option>"; }).join("") + "</select>");
ga.push("<div style='margin:3px 0'>Cota da quebra: <input type='text' size='6' data-isc='cotaManual' value='" + n(t.cotaManual) + "' placeholder='do terreno'> m</div>");
ga.push("<button class='is-bt" + (t.tool === "contorno" ? " on" : "") + "' data-is='tool' data-t='contorno'>Contorno</button><button class='is-bt" + (t.tool === "ilha" ? " on" : "") + "' data-is='tool' data-t='ilha'>Ilha (buraco)</button>");
if (t.tool === "quebra" || t.tool === "contorno" || t.tool === "ilha") ga.push("<div><button class='is-bt' data-is='concluir'>Concluir (" + t.pts.length + " pontos)</button><button class='is-bt' data-is='cancelar'>Cancelar</button></div>");
if (fa && fa.el) {
var ha = k(fa.el.quebras).length, ia = k(fa.el.ilhas).length, ja = k(fa.el.limite).length;
ga.push("<div class='is-msg'>" + ha + " linha(s) de quebra · contorno " + (ja ? "sim" : "não") + " · " + ia + " ilha(s)</div>");
if (ha || ja || ia) ga.push("<button class='is-bt' data-is='limpar'>Remover quebras e contorno</button>");
}
ga.push("<h4>Analisar</h4>");
s.forEach(function (la) { ga.push("<button class='is-bt" + (t.modo === la[0] && !t.tool ? " on" : "") + "' data-is='modo' data-m='" + la[0] + "'>" + la[1] + "</button>"); });
ga.push("<div style='margin-top:3px'>Faixas de declividade (%): <input type='text' size='14' data-isc='limites' value='" + n(t.limites) + "'></div>");
ga.push("<div>Passo das cotas (m): <input type='text' size='5' data-isc='passoCotas' value='" + n(t.passoCotas) + "' placeholder='auto'></div>");
var ka = ea.filter(function (la) { return fa && String(la.id) !== String(fa.id); });
if (ka.length) ga.push("<div style='margin-top:3px'>Comparar com: <select data-isc='ref'>" + ka.map(function (la) { var ma = w(); return "<option value='" + n(la.id) + "'" + (ma && String(ma.id) === String(la.id) ? " selected" : "") + ">" + n(la.nome) + " (" + e().PAPEIS[la.papel] + ")</option>"; }).join("") + "</select></div>");
ga.push("<h4>Edição e qualidade</h4>");
ga.push("<button class='is-bt' data-is='qualidade'>Relatório de qualidade</button><button class='is-bt" + (t.tool === "cota" ? " on" : "") + "' data-is='tool' data-t='cota'>Editar cota</button><button class='is-bt" + (t.tool === "diagonal" ? " on" : "") + "' data-is='tool' data-t='diagonal'>Trocar diagonal</button>");
ga.push("<div>Simplificar com erro máximo <input type='text' size='5' data-isc='erroSimp' value='" + n(t.erroSimp) + "'> m <button class='is-bt' data-is='simplificar'>Simplificar</button></div>");
if (t.tool === "cota") ga.push("<div>Nova cota: <input type='text' size='7' data-isc='cotaManual' value='" + n(t.cotaManual) + "'> m (clique no ponto)</div>");
ga.push("<h4>LandXML 1.2</h4><button class='is-bt' data-is='importar'>Importar LandXML</button><button class='is-bt' data-is='exportar'>Exportar LandXML</button>");
ga.push("<div class='is-msg' id='is-msg'>" + t.msg.map(function (la) { return /^!/.test(la) ? "<span class='is-aviso'>" + n(la.slice(1)) + "</span>" : n(la); }).join("\n") + "</div>");
da.getElementById("is-esq").innerHTML = ga.join("");
da.getElementById("is-barra").innerHTML = "<b>" + (t.tool ? "Ferramenta: " + ({ quebra: "linha de quebra", contorno: "contorno", ilha: "ilha", cota: "editar cota", diagonal: "trocar diagonal" }[t.tool]) + " — clique na planta" + (t.tool === "quebra" || t.tool === "contorno" || t.tool === "ilha" ? " (duplo clique conclui)" : "")
: (s.filter(function (la) { return la[0] === t.modo; })[0] || ["", ""])[1]) + "</b>" + (t.modo === "bacia" && !t.tool ? "<span>— clique o exutório na planta</span>" : "");
}
function E(da, ea) { t.msg.push((ea ? "!" : "") + da); if (t.msg.length > 8) t.msg.shift(); }
function F(da, ea) {
var fa = v();
if (da === "fechar") { ba(); return; }
if (da === "sel") { t.sel = ea.getAttribute("data-id"); t.pts = []; t.exutorio = null; t.cache = {}; $(); return; }
if (da === "tool") { t.tool = t.tool === ea.getAttribute("data-t") ? null : ea.getAttribute("data-t"); t.man = false; t.pts = []; $(); return; }
if (da === "modo") { t.modo = ea.getAttribute("data-m"); t.tool = null; t.pts = []; $(); return; }
if (da === "concluir") { K(); return; }
if (da === "cancelar") { t.man = false; t.pts = []; t.tool = null; $(); return; }
if (!fa && da !== "importar") { E("Sem superfície ativa.", true); $(); return; }
if (da === "limpar") { var ga = f().op("topossolido", fa.id, { quebras: null, limite: null, ilhas: null }); z(ga); E("Quebras, contorno e ilhas removidos de " + fa.nome + "."); I(); return; }
if (da === "qualidade") { L(fa); return; }
if (da === "simplificar") { M(fa); return; }
if (da === "exportar") { O(); return; }
if (da === "importar") { Q(); return; }
}
function G(da, ea) {
var fa = ea.value;
if (da === "vis") { t.vis[ea.getAttribute("data-id")] = !!ea.checked; _(); return; }
if (da === "papel") { var ga = u().filter(function (ha) { return String(ha.id) === ea.getAttribute("data-id"); })[0]; if (ga) { z(f().op("topossolido", ga.id, { papel: fa })); E("Papel de " + ga.nome + ": " + e().PAPEIS[fa] + "."); I(); } return; }
if (da === "tipoQuebra") t.tipoQuebra = fa;
else if (da === "cotaManual") t.cotaManual = fa;
else if (da === "limites") { t.limites = fa; t.cache = {}; $(); }
else if (da === "passoCotas") { t.passoCotas = fa; t.cache = {}; $(); }
else if (da === "erroSimp") t.erroSimp = fa;
else if (da === "ref") { t.ref = fa; t.cache = {}; $(); }
}
function H(da) { var ea = parseFloat(String(da).replace(",", ".")); return isFinite(ea) ? ea : NaN; }
function I() { t.cache = {}; a.setTimeout(function () { if (t.aberto) $(); }, 450); }
function J(da, ea, fa) {
var ga = v(); if (!ga || !t.view) return;
var ha = S(da, ea), ia = ga.S;
if (t.tool === "quebra" || t.tool === "contorno" || t.tool === "ilha") {
var ja = U(ia, da, ea, 8), ka = ja ? ia.P[ja.i][0] : ha[0], la = ja ? ia.P[ja.i][1] : ha[1], ma = ja ? ia.P[ja.i][2] : f().cota(ia, ka, la);
if (t.tool === "quebra") {
var na = H(t.cotaManual); if (isFinite(na)) { ma = na; t.man = true; }
if (ma == null) { E("Esse ponto está fora do levantamento: informe a Cota da quebra.", true); $(); return; }
t.pts.push({ x: Math.round(ka * 1e4) / 1e4, z: Math.round(la * 1e4) / 1e4, y: Math.round(ma * 1e4) / 1e4 });
} else t.pts.push({ x: Math.round(ka * 1e4) / 1e4, z: Math.round(la * 1e4) / 1e4 });
$(); return;
}
if (t.tool === "cota") {
var oa = U(ia, da, ea, 10), pa = H(t.cotaManual);
if (!oa) { E("Clique perto de um ponto do levantamento.", true); $(); return; }
if (!isFinite(pa)) { E("Digite a nova cota antes de clicar no ponto.", true); $(); return; }
var qa = ia.P[oa.i], ra = ga.el, sa = k(ra.pontos), ta = e().editarCota(sa, qa[0], qa[1], pa);
if (!ta) { E("Esse ponto é vértice de quebra ou contorno (sem cota própria no levantamento): edite a quebra.", true); $(); return; }
z(f().op("topossolido", ga.id, { pontos: ta })); E("Ponto (" + m(qa[0]) + "; " + m(qa[1]) + "): cota " + m(qa[2]) + " → " + m(pa) + " m. Ctrl+Z desfaz."); I(); return;
}
if (t.tool === "diagonal") {
var ua = V(ia, da, ea, 8);
if (!ua) { E("Clique perto de uma aresta.", true); $(); return; }
var va = e().trocarDiagonal(ia, ua[0], ua[1]);
if (!va.ok) { E(va.motivo, true); $(); return; }
var wa = k(ga.el.quebras).concat([{ id: "d" + Date.now().toString(36), tipo: "diagonal", pts: va.quebra.pts }]);
z(f().op("topossolido", ga.id, { quebras: wa })); E("Diagonal trocada (guardada como aresta fixa)."); I(); return;
}
if (t.modo === "bacia") { t.exutorio = ha; t.cache = {}; $(); }
}
function K() {
var da = v(); if (!da) return;
var ea = t.pts.length;
if (t.tool === "quebra") {
if (ea < 2) { E("A linha de quebra precisa de 2 pontos ou mais.", true); $(); return; }
var fa = t.pts.slice();
if (!t.man) { var ga = e().densificarQuebra(da.S, fa); if (ga.length <= 2000) fa = ga; }
t.man = false; ea = fa.length;
var ha = k(da.el.quebras).concat([{ id: "q" + Date.now().toString(36), tipo: t.tipoQuebra, pts: fa }]);
if (!z(f().op("topossolido", da.id, { quebras: ha }))) E("A obra recusou a linha (limite de pontos?).", true); else E("Linha de quebra (" + r[t.tipoQuebra] + ", " + ea + " pontos) gravada em " + da.nome + ".");
} else if (t.tool === "contorno") {
if (ea < 3) { E("O contorno precisa de 3 pontos ou mais.", true); $(); return; }
z(f().op("topossolido", da.id, { limite: t.pts.slice() })); E("Contorno externo (" + ea + " vértices) gravado: o que fica fora dele sai da superfície.");
} else if (t.tool === "ilha") {
if (ea < 3) { E("A ilha precisa de 3 pontos ou mais.", true); $(); return; }
z(f().op("topossolido", da.id, { ilhas: k(da.el.ilhas).concat([{ nome: "Ilha " + (k(da.el.ilhas).length + 1), pts: t.pts.slice() }]) })); E("Ilha (" + ea + " vértices) gravada: vira buraco na superfície.");
}
t.pts = []; I();
}
function L(da) {
var ea = e().qualidade(da.S, { pontos: da.el.pontos });
var fa = ["Qualidade de " + da.nome + ": " + (ea.ok ? "sem problemas." : "ATENÇÃO.")];
fa.push(ea.resumo.pontos + " pontos, " + ea.resumo.triangulos + " triângulos, menor ângulo " + m(ea.resumo.menorAngulo, 2) + "°, maior aresta " + m(ea.resumo.maiorAresta, 1) + " m.");
ea.avisos.forEach(function (ga) { fa.push("! " + ga); });
t.relatorio = ea;
E(fa.join("\n").replace(/\n! /g, "\n!"));
$();
}
function M(da) {
var ea = H(t.erroSimp); if (!(ea > 0)) { E("Informe o erro máximo em metros (ex.: 0,05).", true); $(); return; }
E("Simplificando " + da.nome + " com erro máximo " + m(ea, 3) + " m...");
$();
a.setTimeout(function () {
var fa = e().simplificar(da.el.pontos, ea, { quebras: da.el.quebras, limite: da.el.limite, ilhas: da.el.ilhas });
var ga = f().op("topossolido", A(), { pontos: fa.pontos, quebras: da.el.quebras || undefined, limite: da.el.limite || undefined, ilhas: da.el.ilhas || undefined, nome: da.nome + " (simplificada " + m(ea, 3) + " m)", papel: da.papel, origem: "pontos" });
if (!ga) { E("Resultado inválido.", true); $(); return; }
z(ga);
E("Nova superfície: " + fa.antes + " → " + fa.depois + " pontos (" + fa.removidos + " removidos). Erro máximo medido nos pontos do levantamento: " + m(fa.erroReal, 4) + " m (limite " + m(ea, 3) + ").");
I();
}, 30);
}
function N(da, ea, fa) {
var ga = c(), ha = new a.Blob([ea], { type: fa || "application/xml" }), ia = a.URL.createObjectURL(ha), ja = ga.createElement("a");
ja.href = ia; ja.download = da; ga.body.appendChild(ja); ja.click(); ga.body.removeChild(ja); a.setTimeout(function () { a.URL.revokeObjectURL(ia); }, 2000);
}
function O() {
var da = u().filter(function (fa) { return t.vis[fa.id] !== false; });
if (!da.length) { E("Nada visível para exportar.", true); $(); return; }
var ea = g().escrever(da.map(function (fa) { return { nome: fa.nome, desc: e().PAPEIS[fa.papel], S: fa.S, quebras: fa.el.quebras }; }), { projeto: "Obra" });
t.ultimoXml = ea;
N("superficies-landxml.xml", ea);
E("LandXML 1.2 gravado: " + da.length + " superfície(s), coordenadas locais da obra (N = −z, E = x).");
$();
}
function P(da, ea) {
var fa = g().ler(da, { origem: "auto" });
if (!fa.ok) { E(fa.motivo || "Arquivo inválido.", true); $(); return fa; }
var ga = 0, ha = 5000;
fa.superficies.forEach(function (ka) {
var la = g().paraOp(ka), ma = la.pontos, na = null;
if (ma.length < 3) { E("Superfície \"" + ka.nome + "\" sem pontos suficientes.", true); return; }
if (ma.length > ha) { na = e().simplificar(ma, 0.05, { quebras: la.quebras }); ma = na.pontos; E("\"" + ka.nome + "\": " + la.pontos.length + " pontos passam do limite de " + ha + " por superfície; simplificada com erro máximo 0,05 m (" + ma.length + " pontos, erro medido " + m(na.erroReal, 4) + " m).", true); }
var oa = f().op("topossolido", A(), { pontos: ma, quebras: la.quebras.length ? la.quebras : undefined, nome: (ka.nome || ea || "LandXML").slice(0, 80), origem: "pontos", papel: "existente" });
if (!oa) { E("Superfície \"" + ka.nome + "\" fora dos limites do modelo.", true); return; }
z(oa); ga++;
});
if (!fa.superficies.length && fa.cgpoints.length >= 3) {
var ia = fa.cgpoints.filter(function (ka) { return isFinite(ka.y); }).map(function (ka) { return { x: ka.x, z: ka.z, y: ka.y }; });
var ja = ia.length >= 3 ? f().op("topossolido", A(), { pontos: ia.slice(0, 5000), nome: (ea || "CgPoints").replace(/\.xml$/i, "").slice(0, 80), origem: "pontos", papel: "existente" }) : null;
if (ja) { z(ja); ga++; E("Pontos de levantamento (CgPoints): " + Math.min(5000, ia.length) + " pontos viraram uma superfície."); }
}
E("LandXML lido: " + ga + " superfície(s)" + (fa.origem ? "; origem local E " + fa.origem.e + " N " + fa.origem.n + " (coordenadas muito grandes foram deslocadas)." : "."));
fa.avisos.forEach(function (ka) { E(ka, true); });
I();
return fa;
}
function Q() {
var da = c(), ea = da.createElement("input"); ea.type = "file"; ea.accept = ".xml,.landxml";
ea.onchange = function () { var fa = ea.files && ea.files[0]; if (!fa) return; var ga = new a.FileReader(); ga.onload = function () { P(String(ga.result || ""), fa.name); }; ga.readAsText(fa); };
ea.click();
}
function R() {
var da = u().filter(function (ja) { return t.vis[ja.id] !== false; }), ea = v(), fa = Infinity, ga = Infinity, ha = -Infinity, ia = -Infinity;
if (ea && da.indexOf(ea) < 0) da.push(ea);
da.forEach(function (ja) { ja.S.P.forEach(function (ka) { if (ka[0] < fa) fa = ka[0]; if (ka[0] > ha) ha = ka[0]; if (ka[1] < ga) ga = ka[1]; if (ka[1] > ia) ia = ka[1]; }); });
return isFinite(fa) ? [fa, ga, ha, ia] : null;
}
function S(da, ea) { var fa = t.view; return [fa.x0 + (da - fa.ox) / fa.k, fa.z0 + (ea - fa.oy) / fa.k]; }
function T(da, ea) { var fa = t.view; return [fa.ox + (da - fa.x0) * fa.k, fa.oy + (ea - fa.z0) * fa.k]; }
function U(da, ea, fa, ga) {
var ha = null, ia = ga * ga;
for (var ja = 0; ja < da.P.length; ja++) { var ka = T(da.P[ja][0], da.P[ja][1]), la = ka[0] - ea, ma = ka[1] - fa, na = la * la + ma * ma; if (na <= ia) { ia = na; ha = { i: ja }; } }
return ha;
}
function V(da, ea, fa, ga) {
var ha = S(ea, fa), ia = e().triDe(da, ha[0], ha[1]), ja = null, ka = ga;
if (ia < 0) return null;
var la = da.T[ia];
for (var ma = 0; ma < 3; ma++) {
var na = T(da.P[la[ma]][0], da.P[la[ma]][1]), oa = T(da.P[la[(ma + 1) % 3]][0], da.P[la[(ma + 1) % 3]][1]);
var pa = oa[0] - na[0], qa = oa[1] - na[1], ra = pa * pa + qa * qa, sa = ra > 0 ? Math.max(0, Math.min(1, ((ea - na[0]) * pa + (fa - na[1]) * qa) / ra)) : 0;
var ta = Math.sqrt(Math.pow(na[0] + sa * pa - ea, 2) + Math.pow(na[1] + sa * qa - fa, 2));
if (ta <= ka) { ka = ta; ja = [la[ma], la[(ma + 1) % 3]]; }
}
return ja;
}
function W() {
var da = c().getElementById("is-canvas"), ea = c().getElementById("is-cv"); if (!da || !ea) return null;
var fa = a.devicePixelRatio || 1, ga = ea.clientWidth, ha = ea.clientHeight;
if (da.width !== Math.round(ga * fa) || da.height !== Math.round(ha * fa)) { da.width = Math.round(ga * fa); da.height = Math.round(ha * fa); }
var ia = R(); if (!ia) return { cv: da, r: fa, w: ga, h: ha };
var ja = 28, ka = (ia[2] - ia[0]) || 1, la = (ia[3] - ia[1]) || 1, ma = Math.min((ga - 2 * ja) / ka, (ha - 2 * ja) / la);
t.view = { k: ma, x0: ia[0], z0: ia[1], ox: (ga - ka * ma) / 2, oy: (ha - la * ma) / 2, w: ga, h: ha };
return { cv: da, r: fa, w: ga, h: ha };
}
function X(da, ea, fa, ga, ha) {
if (!ea.length) return; da.beginPath();
ea.forEach(function (ia, ja) { var ka = T(ia[0], ia[1]); if (ja) da.lineTo(ka[0], ka[1]); else da.moveTo(ka[0], ka[1]); });
da.closePath(); if (fa) { da.fillStyle = fa; da.fill(); } if (ga) { da.strokeStyle = ga; da.lineWidth = ha || 1; da.stroke(); }
}
function Y(da, ea, fa, ga, ha, ia, ja) {
var ka = T(ea, fa), la = ia, ma = ka[0] - ga * la / 2, na = ka[1] - ha * la / 2, oa = ka[0] + ga * la / 2, pa = ka[1] + ha * la / 2;
da.strokeStyle = ja; da.fillStyle = ja; da.lineWidth = 1.4; da.beginPath(); da.moveTo(ma, na); da.lineTo(oa, pa); da.stroke();
var qa = 4.2, ra = -ha, sa = ga; da.beginPath(); da.moveTo(oa, pa); da.lineTo(oa - ga * qa * 1.6 + ra * qa * 0.8, pa - ha * qa * 1.6 + sa * qa * 0.8); da.lineTo(oa - ga * qa * 1.6 - ra * qa * 0.8, pa - ha * qa * 1.6 - sa * qa * 0.8); da.closePath(); da.fill();
}
function Z() { var da = t.limites.split(/[;,\s]+/).map(H).filter(function (ea) { return isFinite(ea) && ea > 0; }); return da.length ? da : e().LIMITES_DECLIVIDADE; }
function _() {
var da = c(); if (!t.aberto || !da.getElementById("is-canvas")) return;
var ea = v(), fa = W(); if (!fa) return;
var ga = fa.cv.getContext("2d"); ga.setTransform(fa.r, 0, 0, fa.r, 0, 0); ga.clearRect(0, 0, fa.w, fa.h);
ga.fillStyle = "#fbfcfa"; ga.fillRect(0, 0, fa.w, fa.h);
var ha = "";
if (!ea || !t.view) { ga.fillStyle = "#6b7d6a"; ga.font = "14px sans-serif"; ga.fillText("Sem superfície para desenhar.", 24, 40); da.getElementById("is-leg").innerHTML = "<div class='is-msg'>Importe um LandXML ou crie o terreno em Massa e terreno.</div>"; return; }
var ia = ea.S, ja = y(ea), ka = ia.P, la = ia.T;
u().forEach(function (Ga) { if (String(Ga.id) === String(ea.id) || t.vis[Ga.id] === false) return; var Ha = x("curvas|" + y(Ga), function () { return f().curvas(Ga.S, Math.max(0.5, (Ga.S.zmax - Ga.S.zmin) / 12)); }); ga.strokeStyle = "rgba(100,100,120,.45)"; ga.lineWidth = 1; Ha.forEach(function (Ia) { ga.beginPath(); Ia.pts.forEach(function (Ja, Ka) { var La = T(Ja[0], Ja[1]); if (Ka) ga.lineTo(La[0], La[1]); else ga.moveTo(La[0], La[1]); }); ga.stroke(); }); });
if (t.modo === "declividade" && !t.tool) {
var ma = Z(), na = x("decl|" + ja + "|" + ma.join(","), function () { return e().declividade(ia, ma); });
la.forEach(function (Ga, Ha) { X(ga, [ka[Ga[0]], ka[Ga[1]], ka[Ga[2]]], na.faixas[na.tri[Ha]].cor, null); });
ha = "<b>Declividade (inclinação do terreno por triângulo)</b><table>" + na.faixas.map(function (Ga) { return "<tr><td><span class='is-sw' style='background:" + Ga.cor + "'></span></td><td>" + n(Ga.loteamento ? "30% ou mais" : Ga.rotulo) + (Ga.loteamento ? " <b>— faixa de atenção do loteamento (referência da Lei 6.766/79)</b>" : "") + "</td><td align='right'>" + m(Ga.areaProj, 1) + " m²</td><td align='right'>" + m(Ga.pct, 1) + "%</td><td align='right'>" + Ga.n + " tri.</td></tr>"; }).join("") + "</table>" +
"<div class='is-msg'>Máxima " + m(na.maxPct, 1) + "% · média ponderada pela área " + m(na.mediaPct, 1) + "% · área projetada " + m(na.areaProj, 1) + " m² · área da superfície " + m(na.areaSup, 1) + " m².</div>";
} else if (t.modo === "cotas" && !t.tool) {
var oa = H(t.passoCotas), pa = x("cotas|" + ja + "|" + oa, function () { return e().cotasFaixas(ia, { passo: oa > 0 ? oa : 0, n: 8 }); });
pa.pecas.forEach(function (Ga) { X(ga, Ga.poly, pa.faixas[Ga.f].cor, null); });
ha = "<b>Cotas em faixas</b><table>" + pa.faixas.map(function (Ga) { return "<tr><td><span class='is-sw' style='background:" + Ga.cor + "'></span></td><td>" + m(Ga.lo) + " a " + m(Ga.hi) + " m</td><td align='right'>" + m(Ga.area, 1) + " m²</td></tr>"; }).join("") + "</table>";
} else if (t.modo === "calor" && !t.tool) {
var qa = w();
if (!qa) ha = "<div class='is-msg is-aviso'>Para comparar é preciso uma segunda superfície (papel Projeto ou Final).</div>";
else {
var ra = x("calor|" + ja + "|" + y(qa), function () { return e().mapaCalor(ia, qa.S); }), sa = x("vol|" + ja + "|" + y(qa), function () { return e().volumeEntre(ia, qa.S); });
ra.pecas.forEach(function (Ga) { X(ga, Ga.poly, ra.faixas[Ga.f].cor, null); });
ha = "<b>" + n(ea.nome) + " (" + e().PAPEIS[ea.papel] + ") contra " + n(qa.nome) + " (" + e().PAPEIS[qa.papel] + ")</b> — corte onde a primeira está ACIMA da segunda" +
"<div class='is-msg' style='font-size:13px'><b>Corte " + m(sa.corte, 2) + " m³ · Aterro " + m(sa.aterro, 2) + " m³ · Líquido " + m(sa.liquido, 2) + " m³</b> · área comum " + m(sa.areaComum, 1) + " m² (só na 1ª: " + m(sa.areaSoA, 1) + " m²; só na 2ª: " + m(sa.areaSoB, 1) + " m²)</div>" +
"<table>" + ra.faixas.filter(function (Ga) { return Ga.area > 1e-9; }).map(function (Ga) { return "<tr><td><span class='is-sw' style='background:" + Ga.cor + "'></span></td><td>" + n(Ga.rotulo) + "</td><td align='right'>" + m(Ga.area, 1) + " m²</td><td align='right'>" + m(Ga.vol, 1) + " m³</td></tr>"; }).join("") + "</table>";
}
} else {
ga.strokeStyle = "rgba(90,120,90,.28)"; ga.lineWidth = 0.6; ga.beginPath();
if (la.length <= 6000) la.forEach(function (Ga) { var Ha = T(ka[Ga[0]][0], ka[Ga[0]][1]), Ia = T(ka[Ga[1]][0], ka[Ga[1]][1]), Ja = T(ka[Ga[2]][0], ka[Ga[2]][1]); ga.moveTo(Ha[0], Ha[1]); ga.lineTo(Ia[0], Ia[1]); ga.lineTo(Ja[0], Ja[1]); ga.lineTo(Ha[0], Ha[1]); });
ga.stroke();
var ta = Math.max(0.1, Math.round(((ia.zmax - ia.zmin) / 12) * 4) / 4 || 0.5), ua = x("curvas|" + ja, function () { return f().curvas(ia, ta, 5); });
ua.forEach(function (Ga) { ga.strokeStyle = Ga.mestra ? "#7a5a2b" : "#b8996a"; ga.lineWidth = Ga.mestra ? 1.5 : 0.8; ga.beginPath(); Ga.pts.forEach(function (Ha, Ia) { var Ja = T(Ha[0], Ha[1]); if (Ia) ga.lineTo(Ja[0], Ja[1]); else ga.moveTo(Ja[0], Ja[1]); }); ga.stroke(); });
if (t.modo === "escoamento" && !t.tool) {
var va = x("esc|" + ja, function () { return e().escoamento(ia); }), wa = x("tv|" + ja, function () { return e().talvegues(ia); }), xa = Math.max(1, Math.ceil(va.length / 700));
va.forEach(function (Ga, Ha) { if (Ha % xa === 0 && !Ga.plano) Y(ga, Ga.cx, Ga.cz, Ga.dx, Ga.dz, 15, "#0b4f8a"); });
wa.linhas.forEach(function (Ga) { ga.strokeStyle = "#0097e6"; ga.lineWidth = 3; ga.beginPath(); Ga.pts.forEach(function (Ha, Ia) { var Ja = T(Ha[0], Ha[1]); if (Ia) ga.lineTo(Ja[0], Ja[1]); else ga.moveTo(Ja[0], Ja[1]); }); ga.stroke(); });
ha = "<b>Escoamento</b>: cada seta é a direção de descida do triângulo (" + va.length + " triângulos" + (xa > 1 ? ", 1 seta a cada " + xa : "") + "); a <span style='color:#0097e6'><b>linha azul grossa</b></span> são os talvegues (arestas onde a água dos dois lados se encontra): " + wa.linhas.length + " linha(s), " + m(wa.comprimento, 1) + " m no total.";
}
if (t.modo === "bacia" && !t.tool) {
if (!t.exutorio) ha = "<div class='is-msg'>Clique na planta o ponto de saída da água (o exutório): a bacia que escoa até ele se acende.</div>";
else {
var ya = x("bacia|" + ja + "|" + t.exutorio.join(","), function () { return e().bacia(ia, t.exutorio[0], t.exutorio[1]); }), za = x("cam|" + ja + "|" + t.exutorio.join(","), function () { return e().caminho(ia, t.exutorio[0], t.exutorio[1]); });
ya.triangulos.forEach(function (Ga) { var Ha = la[Ga]; X(ga, [ka[Ha[0]], ka[Ha[1]], ka[Ha[2]]], "rgba(0,151,230,.30)", null); });
ga.strokeStyle = "#0b4f8a"; ga.lineWidth = 2; ya.borda.forEach(function (Ga) { var Ha = T(Ga[0][0], Ga[0][1]), Ia = T(Ga[1][0], Ga[1][1]); ga.beginPath(); ga.moveTo(Ha[0], Ha[1]); ga.lineTo(Ia[0], Ia[1]); ga.stroke(); });
ga.strokeStyle = "#e65100"; ga.lineWidth = 2.5; ga.beginPath(); za.pts.forEach(function (Ga, Ha) { var Ia = T(Ga[0], Ga[1]); if (Ha) ga.lineTo(Ia[0], Ia[1]); else ga.moveTo(Ia[0], Ia[1]); }); ga.stroke();
var Aa = T(ya.exutorio[0], ya.exutorio[1]); ga.fillStyle = "#e65100"; ga.beginPath(); ga.arc(Aa[0], Aa[1], 5, 0, 6.2832); ga.fill();
ha = "<b>Bacia de contribuição</b> do exutório em (" + m(ya.exutorio[0], 1) + "; " + m(ya.exutorio[1], 1) + ") cota " + m(ya.exutorio[2]) + " m: <b>" + m(ya.area, 1) + " m²</b> (" + ya.triangulos.length + " triângulos, " + ya.vertices + " vértices). A linha laranja é o caminho da água a partir do clique até o ponto mais baixo (" + m(za.comprimento, 1) + " m).";
}
}
if (!ha) ha = "<b>Malha e curvas de nível</b> (curvas a cada " + m(ta) + " m, mestras a cada 5). As linhas coloridas são as quebras: " + Object.keys(r).map(function (Ga) { return "<span style='color:" + q[Ga] + "'><b>" + r[Ga] + "</b></span>"; }).join(", ") + "; em tracejado o contorno e as ilhas.";
}
k(ea.el.quebras).forEach(function (Ga) { ga.strokeStyle = q[Ga.tipo] || q.outra; ga.lineWidth = 2.4; ga.beginPath(); k(Ga.pts).forEach(function (Ha, Ia) { var Ja = T(Ha.x, Ha.z); if (Ia) ga.lineTo(Ja[0], Ja[1]); else ga.moveTo(Ja[0], Ja[1]); }); ga.stroke(); });
function Ba(Ga, Ha) { if (k(Ga).length < 3) return; ga.setLineDash([7, 4]); X(ga, Ga.map(function (Ia) { return [Ia.x, Ia.z]; }), null, Ha, 2); ga.setLineDash([]); }
Ba(ea.el.limite, "#1b5e20"); k(ea.el.ilhas).forEach(function (Ga) { Ba(Ga.pts, "#b71c1c"); });
if (t.pts.length) {
ga.strokeStyle = "#ff6f00"; ga.fillStyle = "#ff6f00"; ga.lineWidth = 2; ga.beginPath();
t.pts.forEach(function (Ga, Ha) { var Ia = T(Ga.x, Ga.z); if (Ha) ga.lineTo(Ia[0], Ia[1]); else ga.moveTo(Ia[0], Ia[1]); }); ga.stroke();
t.pts.forEach(function (Ga) { var Ha = T(Ga.x, Ga.z); ga.beginPath(); ga.arc(Ha[0], Ha[1], 3.5, 0, 6.2832); ga.fill(); });
}
var Ca = 110 / t.view.k, Da = Math.pow(10, Math.floor(Math.log(Ca) / Math.LN10)), Ea = [1, 2, 5, 10].map(function (Ga) { return Ga * Da; }).filter(function (Ga) { return Ga <= Ca; }).pop() || Da, Fa = Ea * t.view.k;
ga.strokeStyle = "#2b3d2a"; ga.lineWidth = 2; ga.fillStyle = "#2b3d2a"; ga.font = "11px sans-serif";
ga.beginPath(); ga.moveTo(14, fa.h - 14); ga.lineTo(14 + Fa, fa.h - 14); ga.moveTo(14, fa.h - 19); ga.lineTo(14, fa.h - 9); ga.moveTo(14 + Fa, fa.h - 19); ga.lineTo(14 + Fa, fa.h - 9); ga.stroke();
ga.fillText(m(Ea, Ea < 1 ? 1 : 0) + " m   (x para a direita, z para baixo, como no modelo)", 20 + Fa, fa.h - 10);
da.getElementById("is-leg").innerHTML = ha || "";
}
function $() { if (!t.aberto) return; C(); D(); _(); }
function aa() {
if (b && a.InfJanela && a.InfJanela.destacada(b)) { try { b.ownerDocument.defaultView.focus(); } catch (ea) {} return true; }
if (!c() || !e()) return false;
t.aberto = true; C(); c().getElementById("inf-sup").style.display = "flex";
try { if (a.InfJanela) a.InfJanela.adotar(c().getElementById("inf-sup"), { tipo: "inf-sup", aoFechar: ba, aoRedimensionar: _ }); } catch (ea) {}
var da = u(); if (!t.msg.length && da.length) E("Escolha a ferramenta ou a análise. Tudo o que muda a superfície é uma edição só (Ctrl+Z desfaz).");
$(); a.setTimeout($, 60); return true;
}
function ba() { if (a.InfJanela) a.InfJanela.voltar(b); t.aberto = false; var da = c().getElementById("inf-sup"); if (da) da.style.display = "none"; }
var ca = {
ativo: j, abrir: aa, fechar: ba, atualizar: $, _U: t, importarTexto: P, exportar: O, concluir: K,
modo: function (da) { t.modo = da; t.tool = null; t.pts = []; $(); },
ferramenta: function (da) { t.tool = da; t.man = false; t.pts = []; $(); },
clicarMundo: function (da, ea) { if (!t.view) return false; var fa = T(da, ea); J(fa[0], fa[1]); return true; },
paraTela: function (da, ea) { return t.view ? T(da, ea) : null; },
registrar: function (da, ea) {
var fa = a.BimRibbon;
if (!j() || !fa || !e() || !da) return false;
fa.acrescentar("massa-terreno", "Massa e terreno", "Superfícies", [
{ id: "inf-sup-abrir", rotulo: "Superfícies", icone: "planta", grande: true, dica: "Janela das superfícies do terreno: várias por obra (existente, projeto, final), linhas de quebra, contorno e ilhas, declividade em faixas (inclui a de 30%), cotas em faixas, setas de escoamento, talvegues, bacia de contribuição, comparação com volume e mapa de calor, relatório de qualidade e LandXML." },
{ id: "inf-sup-calor", rotulo: "Comparar\nsuperfícies", icone: "corte", grande: true, dica: "Volume de corte e aterro entre duas superfícies (exato, triângulo a triângulo) e o mapa de calor na planta." },
{ id: "inf-sup-xml", rotulo: "LandXML", icone: "importar", grande: true, dica: "Importa pontos e superfícies de um LandXML 1.2 ou exporta as superfícies visíveis." }
], "anotar");
da["inf-sup-abrir"] = function () { aa(); return true; };
da["inf-sup-calor"] = function () { t.modo = "calor"; t.tool = null; aa(); return true; };
da["inf-sup-xml"] = function () { aa(); return true; };
return true;
}
};
a.InfSuperficieUI = ca;
if (typeof module !== "undefined" && module.exports) module.exports = ca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
