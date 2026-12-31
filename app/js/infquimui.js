/*RA:b969ba6199f994e12402b66596612a0d:8fa88b981111636e7e517b268dc4fa64*/
(function (a) {
"use strict";
var b = null;
function c() { return (b && b.ownerDocument) || a.document; }
function d(ia, ja) { if (a.InfJanela) a.InfJanela.ouvir("inf-quim", ia, ja); else a.addEventListener(ia, ja); }
function e() { return a.InfAguaUI || null; }
function f() { return a.InfQuim || null; }
function g() { return a.BIM || null; }
function h() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (ia) { return false; } }
function i(ia) { return Array.isArray(ia) ? ia : []; }
function j(ia) { return ia == null ? "" : String(ia); }
function k(ia, ja) { var ka = Number(ia); return isFinite(ka) ? ka.toFixed(ja == null ? 2 : ja).replace(".", ",") : "—"; }
function l(ia) { return j(ia).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m(ia) { var ja = Number(String(ia == null ? "" : ia).replace(",", ".")); return isFinite(ja) && String(ia).trim() !== "" ? ja : NaN; }
function n(ia, ja) { try { if (a.UI && a.UI.toast) a.UI.toast(ia, ja || "ok"); } catch (ka) {} }
function o(ia) { return c().getElementById(ia); }
var p = [{ id: "SST", nome: "Sólidos suspensos totais (SST)" }, { id: "DBO", nome: "DBO" }, { id: "N", nome: "Nitrogênio (N)" }, { id: "P", nome: "Fósforo (P)" }, { id: "MET", nome: "Metais" }];
var q = [["exp", "Exponencial"], ["pot", "Potência"], ["sat", "Saturação"]];
var r = {
aberto: false, aba: "acum", pol: { SST: true }, polMapa: "SST", par: {}, extras: [], subs: [], diasSecos: "", lsMetodo: "desmet-govers", mMB: "0,4", nMB: "1,3", musle: true, unidadeK: "", a: "11,8", b: "0,56", SDR: "1",
rodando: false, prog: 0, msg: [], resultado: null, hidro: null, grade: null, cfgUsada: null, job: null, cena: null
};
function s() { var ia = e(); return (ia && ia._nomesMateriais ? ia._nomesMateriais() : []).concat(r.extras.map(function (ja, ka) { return j(ja.nome).trim() || ("Uso " + (ka + 1)); })); }
function t(ia) {
var ja = r.par[ia]; if (!ja) ja = r.par[ia] = { pol: {}, musle: { K: "", C: "", P: "", fonte: "" } };
return ja;
}
function u(ia, ja) { var ka = t(ia); if (!ka.pol[ja]) ka.pol[ja] = { nao: false, tipo: "exp", Bmax: "", KB: "", NB: "", C1: "", C2: "", fonte: "" }; return ka.pol[ja]; }
function v() { return p.filter(function (ia) { return r.pol[ia.id]; }); }
function w(ia) {
var ja = []; j(ia).split(/[;\n]/).forEach(function (ka) { var la = ka.trim().split(/[\s]+/); if (la.length >= 2) { var ma = m(la[0]), na = m(la[1]); if (isFinite(ma) && isFinite(na)) ja.push([ma, na]); } });
return ja;
}
function x(ia, ja, ka) { var la = false; for (var ma = 0, na = ia.length - 1; ma < ia.length; na = ma++) if (((ia[ma][1] > ka) !== (ia[na][1] > ka)) && (ja < (ia[na][0] - ia[ma][0]) * (ka - ia[ma][1]) / (ia[na][1] - ia[ma][1]) + ia[ma][0])) la = !la; return la; }
function y(ia) { var ja = m(ia); return isFinite(ja) ? ja : ""; }
function z(ia) {
var ja = e(), ka = f(); if (!ja || !ka) return { erro: "O motor da química ou a janela da água não carregou." };
var la = ja._montarCfg(); if (!la) return { erro: "Complete a superfície e a chuva na janela Simular chuva (ver as pendências dela)." }; if (la.erro) return { erro: la.erro };
var ma = la.grade, na = ma.nx * ma.nz, oa, pa, qa, ra, sa = la.entrada.nomes.slice(), ta = new Uint8Array(na), ua = new Uint8Array(na), va = [];
for (oa = 0; oa < na; oa++) ta[oa] = ma.mat[oa];
r.extras.forEach(function (Da, Ea) {
var Fa = w(Da.poly), Ga = sa.length; sa.push(j(Da.nome).trim() || ("Uso " + (Ea + 1)));
if (Fa.length < 3) { va.push("Uso '" + sa[Ga] + "': o polígono precisa de 3 pontos ou mais (x z; x z; ...)."); return; }
for (qa = 0; qa < ma.nz; qa++) for (pa = 0; pa < ma.nx; pa++) { oa = qa * ma.nx + pa; if (ma.ativo[oa] && x(Fa, ma.x0 + (pa + 0.5) * ma.dx, ma.z0 + (qa + 0.5) * ma.dx)) ta[oa] = Ga; }
});
var wa = ["Toda a área"];
if (r.subs.length) {
wa = ["Demais áreas"];
r.subs.forEach(function (Da, Ea) {
var Fa = w(Da.poly); wa.push(j(Da.nome).trim() || ("Sub-bacia " + (Ea + 1)));
if (Fa.length < 3) { va.push("Sub-bacia '" + wa[Ea + 1] + "': o polígono precisa de 3 pontos ou mais."); return; }
for (qa = 0; qa < ma.nz; qa++) for (pa = 0; pa < ma.nx; pa++) { oa = qa * ma.nx + pa; if (ma.ativo[oa] && x(Fa, ma.x0 + (pa + 0.5) * ma.dx, ma.z0 + (qa + 0.5) * ma.dx)) ua[oa] = Ea + 1; }
});
}
var xa = new Float64Array(sa.length); for (oa = 0; oa < na; oa++) if (ma.ativo[oa]) xa[ta[oa]]++;
var ya = v(), za = sa.map(function (Da, Ea) {
var Fa = t(Da), Ga = xa[Ea] * ma.dx * ma.dx / 1e4, Ha = { nome: Da, areaHa: Ga, poluentes: {}, musle: { K: 0, C: 0, P: 0, fonte: "" } };
if (!(xa[Ea] > 0)) { ya.forEach(function (Ia) { Ha.poluentes[Ia.id] = null; }); return Ha; }
ya.forEach(function (Ia) {
var Ja = u(Da, Ia.id); if (Ja.nao) { Ha.poluentes[Ia.id] = null; return; }
Ha.poluentes[Ia.id] = { tipo: Ja.tipo, Bmax: y(Ja.Bmax), KB: y(Ja.KB), NB: y(Ja.NB), C1: y(Ja.C1), C2: y(Ja.C2), fonte: j(Ja.fonte).trim() };
});
Ha.musle = { K: y(Fa.musle.K), C: y(Fa.musle.C), P: y(Fa.musle.P), fonte: j(Fa.musle.fonte).trim() };
return Ha;
});
var Aa = null;
if (r.musle) {
if (ia) Aa = new Float32Array(na);
else { var Ba = ka.fatorLS(ma, { metodo: r.lsMetodo, mMB: isFinite(m(r.mMB)) ? m(r.mMB) : 0.4, nMB: isFinite(m(r.nMB)) ? m(r.nMB) : 1.3 }); Aa = Ba.ls; }
}
var Ca = { poluentes: ya.map(function (Da) { return { id: Da.id, nome: Da.nome }; }), classes: za, lu: ta, diasSecos: m(r.diasSecos), sub: ua, subNomes: wa, ls: Aa,
musle: { ativo: !!r.musle, a: isFinite(m(r.a)) ? m(r.a) : 11.8, b: isFinite(m(r.b)) ? m(r.b) : 0.56, SDR: isFinite(m(r.SDR)) ? m(r.SDR) : 1, unidadeK: r.unidadeK } };
return { m: la, cfgQ: Ca, erros: va };
}
function A(ia) { return ia.filter(function (ja) { return !/FONTE|fonte dos valores/.test(ja); }); }
function B() {
var ia = [], ja = 0, ka = e(), la = 0;
if (ka) A(ka._pendencias()).forEach(function (ma) { ia.push("Água (Simular chuva): " + ma); });
if (!v().length) ia.push("Escolha ao menos um poluente.");
if (r.musle && r.unidadeK !== "us" && r.unidadeK !== "si") ia.push("Informe a unidade do K da MUSLE (americano ou SI).");
if (!(m(r.diasSecos) >= 0)) ia.push("Informe os dias secos antes da chuva (acúmulo inicial).");
s().forEach(function (ma) {
v().forEach(function (oa) {
var pa = u(ma, oa.id); if (pa.nao) return;
["Bmax", "KB", "C1", "C2"].concat(pa.tipo === "pot" ? ["NB"] : []).forEach(function (qa) { if (!isFinite(m(pa[qa]))) ja++; });
if (!j(pa.fonte).trim()) la++;
});
if (r.musle) { var na = t(ma).musle; ["K", "C", "P"].forEach(function (oa) { if (!isFinite(m(na[oa]))) ja++; }); if (!j(na.fonte).trim()) la++; }
});
if (ja) ia.push(ja + " parâmetro(s) em branco nos usos do solo (os usos sem célula na grade são dispensados ao rodar).");
if (la) ia.push("FONTE em branco em " + la + " linha(s): o memorial e a prancha saem com pendência.");
return ia;
}
function C() {
if (c().getElementById("inf-quim-css")) return;
var ia = c().createElement("style"); ia.id = "inf-quim-css";
ia.textContent =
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
c().head.appendChild(ia);
}
function D() {
var ia = c(); C();
var ja = ia.getElementById("inf-quim"); if (ja) return ja;
ja = ia.createElement("div"); ja.id = "inf-quim"; b = ja;
ja.innerHTML = "<div class='iq-topo'><span>Química e sedimento — o que a chuva leva da superfície</span><button class='iq-x' data-iq='fechar' title='Fechar'>&times;</button></div>" +
"<div class='iq-corpo'><div class='iq-esq' id='iq-esq'></div><div class='iq-dir'><div class='iq-abas' id='iq-abas'></div>" +
"<div class='iq-vista' id='iq-vista'><canvas id='iq-cv'></canvas><div class='iq-vleg' id='iq-vleg'></div></div><div class='iq-res' id='iq-res'></div></div></div>";
ia.body.appendChild(ja);
ja.addEventListener("click", function (ka) {
var la = ka.target; if (la && (la.tagName === "SELECT" || la.tagName === "INPUT" || la.tagName === "OPTION")) return;
while (la && la !== ja && !(la.getAttribute && la.getAttribute("data-iq"))) la = la.parentNode;
if (la && la !== ja && la.getAttribute) $(la.getAttribute("data-iq"), la);
});
ja.addEventListener("change", function (ka) { var la = ka.target; if (la && la.getAttribute && la.getAttribute("data-iqc")) I(la.getAttribute("data-iqc"), la); });
d("resize", function () { if (r.aberto) R(); });
return ja;
}
function E(ia, ja, ka, la, ma) {
return "<div class='iq-l'><label>" + ia + "</label><input type='text' data-iqc='" + ja + "' value='" + l(ka) + "'" + (la ? " placeholder='" + l(la) + "'" : "") + (ma ? " class='iq-w'" : "") + "></div>";
}
function F(ia, ja, ka, la, ma, na) { return "<input type='text' data-iqc='par' data-uso='" + l(ia) + "' data-p='" + ja + "' data-k='" + ka + "' value='" + l(la) + "' placeholder='" + (ma || "?") + "'" + (na ? " title='" + l(na) + "'" : "") + ">"; }
function G() {
var ia = [], ja = o("iq-esq"); if (!ja) return; var ka = ja.scrollTop, la = e(), ma = v();
ia.push("<h4>Água (da janela Simular chuva)</h4>");
ia.push("<div class='iq-msg' style='margin:0'>A superfície, a chuva, a grade, as bordas e as perdas (n, CN) vêm da janela <b>Simular chuva</b>. Aqui entram o uso do solo e a química.</div>");
ia.push("<button class='iq-bt' data-iq='abrir-agua'>Abrir Simular chuva</button>");
ia.push("<h4>Poluentes</h4>");
ia.push(p.map(function (oa) { return "<div class='iq-l'><input type='checkbox' id='iq-p-" + oa.id + "' data-iqc='pol' data-id='" + oa.id + "'" + (r.pol[oa.id] ? " checked" : "") + "> <label for='iq-p-" + oa.id + "' style='width:auto'>" + l(oa.nome) + "</label></div>"; }).join(""));
ia.push(E("Dias secos antes", "diasSecos", r.diasSecos, "dias"));
ia.push("<h4>Usos do solo e parâmetros (valores com fonte)</h4>");
ia.push("<div class='iq-msg' style='margin:0 0 3px'>Acúmulo (kg/ha, t em dias): exponencial B = Bmax(1 − e<sup>−KB·t</sup>) · potência B = min(Bmax, KB·t<sup>NB</sup>) · saturação B = Bmax·t/(KB + t). Lavagem: w = C1·q<sup>C2</sup>·B (q em mm/h). SWMM, Vol. III (EPA/600/R-16/093), cap. 3 e 4. <b>Nenhum valor típico vem preenchido:</b> digite o seu e anote a fonte.</div>");
s().forEach(function (oa) {
var pa = t(oa);
ia.push("<div class='iq-uso'><b>" + l(oa) + "</b>");
if (ma.length) {
ia.push("<table class='iq-mt'><tr><th>Poluente</th><th>Forma</th><th>Bmax</th><th>KB</th><th>NB</th><th>C1</th><th>C2</th></tr>");
ma.forEach(function (qa) {
var ra = u(oa, qa.id), sa = l(oa);
ia.push("<tr><td>" + qa.id + "<br><label style='font-size:10px'><input type='checkbox' data-iqc='nao' data-uso='" + sa + "' data-p='" + qa.id + "'" + (ra.nao ? " checked" : "") + "> não gera</label></td>" +
(ra.nao ? "<td colspan='6' style='color:#7a6642'>este uso não gera " + qa.id + "</td></tr>" :
"<td><select data-iqc='par' data-uso='" + sa + "' data-p='" + qa.id + "' data-k='tipo'>" + q.map(function (ta) { return "<option value='" + ta[0] + "'" + (ra.tipo === ta[0] ? " selected" : "") + ">" + ta[1] + "</option>"; }).join("") + "</select></td>" +
"<td>" + F(oa, qa.id, "Bmax", ra.Bmax, "kg/ha") + "</td><td>" + F(oa, qa.id, "KB", ra.KB, "", ra.tipo === "exp" ? "1/dia" : (ra.tipo === "pot" ? "kg/ha por dia^NB" : "dias")) + "</td><td>" + (ra.tipo === "pot" ? F(oa, qa.id, "NB", ra.NB) : "—") + "</td><td>" + F(oa, qa.id, "C1", ra.C1) + "</td><td>" + F(oa, qa.id, "C2", ra.C2) + "</td></tr>" +
"<tr><td colspan='7'><input class='iq-f' type='text' data-iqc='par' data-uso='" + sa + "' data-p='" + qa.id + "' data-k='fonte' value='" + l(ra.fonte) + "' placeholder='fonte: livro, tabela, página, ou ensaio da obra'></td></tr>"));
});
ia.push("</table>");
}
if (r.musle) {
ia.push("<div class='iq-l'><label style='width:60px'>MUSLE</label>K <input type='text' data-iqc='mu' data-uso='" + l(oa) + "' data-k='K' value='" + l(pa.musle.K) + "' placeholder='?' style='width:44px'> C <input type='text' data-iqc='mu' data-uso='" + l(oa) + "' data-k='C' value='" + l(pa.musle.C) + "' placeholder='?' style='width:44px'> P <input type='text' data-iqc='mu' data-uso='" + l(oa) + "' data-k='P' value='" + l(pa.musle.P) + "' placeholder='?' style='width:44px'></div>");
ia.push("<input class='iq-f' type='text' style='width:100%' data-iqc='mu' data-uso='" + l(oa) + "' data-k='fonte' value='" + l(pa.musle.fonte) + "' placeholder='fonte do K, C e P (e a unidade do K)'>");
}
ia.push("</div>");
});
ia.push("<h4>Usos desenhados por área (polígono)</h4>");
ia.push("<div class='iq-msg' style='margin:0 0 3px'>Cada polígono vira um uso próprio por cima do material do terreno. Escreva os pontos em metros do projeto: <i>x z; x z; x z</i>.</div>");
r.extras.forEach(function (oa, pa) {
ia.push("<div class='iq-l'><input type='text' data-iqc='ex-nome' data-i='" + pa + "' value='" + l(oa.nome) + "' placeholder='nome (ex.: Estacionamento)' style='width:120px'><input class='iq-w' type='text' data-iqc='ex-poly' data-i='" + pa + "' value='" + l(oa.poly) + "' placeholder='x z; x z; x z'><button class='iq-bt' data-iq='ex-del' data-i='" + pa + "'>x</button></div>");
});
ia.push("<button class='iq-bt' data-iq='ex-add'>Adicionar uso por polígono</button>");
ia.push("<h4>Sub-bacias (MUSLE)</h4>");
ia.push("<div class='iq-msg' style='margin:0 0 3px'>Sem polígonos: uma só sub-bacia (toda a área). Com polígonos: um resultado por sub-bacia, e o que ficar fora vira \"Demais áreas\".</div>");
r.subs.forEach(function (oa, pa) {
ia.push("<div class='iq-l'><input type='text' data-iqc='sb-nome' data-i='" + pa + "' value='" + l(oa.nome) + "' placeholder='nome' style='width:120px'><input class='iq-w' type='text' data-iqc='sb-poly' data-i='" + pa + "' value='" + l(oa.poly) + "' placeholder='x z; x z; x z'><button class='iq-bt' data-iq='sb-del' data-i='" + pa + "'>x</button></div>");
});
ia.push("<button class='iq-bt' data-iq='sb-add'>Adicionar sub-bacia</button>");
ia.push("<h4>Erosão (MUSLE)</h4>");
ia.push("<div class='iq-l'><input type='checkbox' id='iq-mu' data-iqc='musle'" + (r.musle ? " checked" : "") + "> <label for='iq-mu' style='width:auto'>Calcular a erosão (sed = a·(Q·qp)<sup>b</sup>·K·LS·C·P)</label></div>");
if (r.musle) {
ia.push("<div class='iq-l'><label>Método do LS</label><select data-iqc='lsMetodo'><option value='desmet-govers'" + (r.lsMetodo === "desmet-govers" ? " selected" : "") + ">Desmet e Govers (1996)</option><option value='moore-burch'" + (r.lsMetodo === "moore-burch" ? " selected" : "") + ">Moore e Burch (1986)</option></select></div>");
if (r.lsMetodo === "moore-burch") ia.push(E("m · n", "mMB", r.mMB) .replace("</div>", "<input type='text' data-iqc='nMB' value='" + l(r.nMB) + "' style='width:48px'></div>"));
ia.push(E("a · b", "a", r.a).replace("</div>", "<input type='text' data-iqc='b' value='" + l(r.b) + "' style='width:48px'></div>"));
ia.push("<div class='iq-l'><label>Unidade do K</label><select data-iqc='unidadeK'><option value=''" + (!r.unidadeK ? " selected" : "") + ">— escolha —</option><option value='us'" + (r.unidadeK === "us" ? " selected" : "") + ">Americano: t·acre·h/(100 acre·pé·tonf·pol)</option><option value='si'" + (r.unidadeK === "si" ? " selected" : "") + ">SI: t·h/(MJ·mm) (divide por 0,1317)</option></select></div>");
ia.push(E("SDR", "SDR", r.SDR));
if (isFinite(m(r.SDR)) && m(r.SDR) !== 1) ia.push("<div class='iq-pend'>• SDR diferente de 1: a MUSLE já estima o sedimento ENTREGUE na saída; o SDR conta a perda duas vezes.</div>");
ia.push("<div class='iq-msg' style='margin:0'>a = 11,8 e b = 0,56 (Q em m³, qp em m³/s, sedimento em t, K americano). K, C e P são seus, com a fonte; em SI o K é dividido por 0,1317. qp: com uma só sub-bacia é o pico na saída; com várias é o pico gerado, que tende a superestimar. LS com rampa limitada a 333 m (Winchell e Jackson, 2008, p. 107).</div>");
}
ia.push("<h4>Executar</h4>");
ia.push(r.rodando ? "<button class='iq-bt' data-iq='cancelar'>Cancelar</button>" : "<button class='iq-bt pri' data-iq='rodar'>Simular chuva com química</button>");
var na = r.resultado && r.resultado.ok;
ia.push("<button class='iq-bt' data-iq='memorial'" + (na ? "" : " disabled") + ">Memorial</button><button class='iq-bt' data-iq='prancha'" + (na ? "" : " disabled") + ">Prancha A1 (PDF)</button><button class='iq-bt' data-iq='csv'" + (na ? "" : " disabled") + ">Baixar CSV</button>");
ia.push("<div class='iq-barra'><i id='iq-prog' style='width:" + Math.round(r.prog * 100) + "%'></i></div>");
B().forEach(function (oa) { ia.push("<div class='iq-pend'>• " + l(oa) + "</div>"); });
if (r.msg.length) ia.push("<div class='iq-msg' id='iq-msg'>" + l(r.msg.join("\n")) + "</div>");
ja.innerHTML = ia.join(""); ja.scrollTop = ka;
}
function H(ia) { r.msg = ia ? (Array.isArray(ia) ? ia : [ia]) : []; var ja = o("iq-msg"); if (ja) ja.textContent = r.msg.join("\n"); else G(); }
function I(ia, ja) {
var ka = ja.value, la = ja.getAttribute("data-uso"), ma = Number(ja.getAttribute("data-i"));
if (ia === "pol") { r.pol[ja.getAttribute("data-id")] = !!ja.checked; if (!r.pol[r.polMapa]) { var na = v()[0]; r.polMapa = na ? na.id : "SST"; } r.resultado = null; }
else if (ia === "nao") u(la, ja.getAttribute("data-p")).nao = !!ja.checked;
else if (ia === "par") u(la, ja.getAttribute("data-p"))[ja.getAttribute("data-k")] = ka;
else if (ia === "mu") t(la).musle[ja.getAttribute("data-k")] = ka;
else if (ia === "ex-nome") r.extras[ma].nome = ka; else if (ia === "ex-poly") r.extras[ma].poly = ka;
else if (ia === "sb-nome") r.subs[ma].nome = ka; else if (ia === "sb-poly") r.subs[ma].poly = ka;
else if (ia === "musle") r.musle = !!ja.checked;
else if (ia === "polMapa") { r.polMapa = ka; ca(); R(); S(); return; }
else r[ia] = ka;
J(); G(); M();
}
function J() {
try { a.localStorage.setItem("orcapro:infquim:v1", JSON.stringify({ pol: r.pol, par: r.par, extras: r.extras, subs: r.subs, diasSecos: r.diasSecos, lsMetodo: r.lsMetodo, mMB: r.mMB, nMB: r.nMB, musle: r.musle, unidadeK: r.unidadeK, a: r.a, b: r.b, SDR: r.SDR })); } catch (ia) {}
}
function K() {
try { var ia = JSON.parse(a.localStorage.getItem("orcapro:infquim:v1") || "null"); if (ia) Object.keys(ia).forEach(function (ja) { r[ja] = ia[ja]; }); } catch (ja) {}
}
var L = [["acum", "Acúmulo antes da chuva"], ["lav", "Massa lavada"], ["eros", "Sedimento da MUSLE repartido (t/ha)"], ["ls", "Fator LS"], ["pol", "Polutograma"], ["sed", "Sedimentograma"], ["ff", "Primeira chuva"]];
function M() {
var ia = o("iq-abas"); if (!ia) return;
ia.innerHTML = L.map(function (ja) { return "<button class='iq-bt" + (r.aba === ja[0] ? " on" : "") + "' data-iq='aba' data-a='" + ja[0] + "'>" + ja[1] + "</button>"; }).join("") +
"<span style='flex:1'></span><select data-iqc='polMapa' title='Poluente mostrado'>" + v().map(function (ja) { return "<option value='" + ja.id + "'" + (r.polMapa === ja.id ? " selected" : "") + ">" + ja.id + "</option>"; }).join("") + "</select>" +
"<button class='iq-bt' data-iq='cena3d' title='Pinta o mapa de calor (acúmulo, massa lavada ou erosão) sobre o terreno na vista 3D do projeto' " + (r.resultado && r.resultado.ok ? "" : "disabled") + ">Mapa de calor na cena 3D: " + (r.cena ? "ligado" : "desligado") + "</button>";
}
function N() { var ia = r.resultado, ja, ka = 0; if (!ia) return 0; for (ja = 0; ja < ia.poluentes.length; ja++) if (ia.poluentes[ja].id === r.polMapa) ka = ja; return ka; }
function O() {
var ia = r.resultado; if (!ia || !ia.ok) return null; var ja = N(), ka = r.aba;
if (ka === "acum") return { campo: ia.mapas.acumuloInicial[ja], rampa: "acumulo", rot: "Acúmulo antes da chuva — " + r.polMapa, un: "kg/ha" };
if (ka === "lav") return { campo: ia.mapas.lavado[ja], rampa: "acumulo", rot: "Massa lavada no evento — " + r.polMapa, un: "kg/ha" };
if (ka === "eros" && ia.sedimento) return { campo: ia.sedimento.erosao, rampa: "erosao", rot: "Sedimento da MUSLE repartido pelas células (total da sub-bacia, não a erosão bruta)", un: "t/ha" };
if (ka === "ls" && ia.sedimento) return { campo: ia.sedimento.ls, rampa: "erosao", rot: "Fator LS (" + (r.lsMetodo === "moore-burch" ? "Moore e Burch" : "Desmet e Govers") + ")", un: "adimensional" };
return null;
}
function P(ia, ja, ka, la, ma, na) {
var oa = na.x, pa = 0, qa = 0, ra, sa, ta;
oa.forEach(function (xa) { if (xa > pa) pa = xa; }); na.series.forEach(function (xa) { xa.y.forEach(function (ya) { if (ya > qa) qa = ya; }); }); if (!(pa > 0)) pa = 1; if (!(qa > 0)) qa = 1; qa *= 1.1;
ia.strokeStyle = "#c9b48a"; ia.lineWidth = 1; ia.fillStyle = "#fffdf8"; ia.fillRect(ja, ka, la, ma); ia.strokeRect(ja, ka, la, ma);
function ua(xa) { return ja + xa / pa * la; } function va(xa) { return ka + ma - xa / qa * ma; }
if (na.fundo) { var wa = 0; na.fundo.y.forEach(function (xa) { if (xa > wa) wa = xa; }); if (wa > 0) { ia.fillStyle = "rgba(60,130,200,.18)"; ia.beginPath(); ia.moveTo(ua(oa[0]), ka + ma); for (ra = 0; ra < oa.length; ra++) ia.lineTo(ua(oa[ra]), ka + ma - na.fundo.y[ra] / wa * ma * 0.5); ia.lineTo(ua(oa[oa.length - 1]), ka + ma); ia.closePath(); ia.fill(); } }
ia.font = "11px sans-serif"; ia.fillStyle = "#6b5636";
for (ta = 0; ta <= 4; ta++) { ia.fillText(k(qa * ta / 4, qa < 0.1 ? 3 : (qa < 10 ? 2 : 0)), ja - 46, ka + ma - ta / 4 * ma + 4); ia.fillText(k(pa * ta / 4, 0), ja + ta / 4 * la - 6, ka + ma + 14); }
ia.fillText(na.titulo + " (" + na.un + ")", ja, ka - 6); ia.fillText(na.xr || "min", ja + la - 24, ka + ma + 28);
na.series.forEach(function (xa) { ia.strokeStyle = xa.cor; ia.lineWidth = 2; ia.beginPath(); for (ra = 0; ra < oa.length; ra++) { if (ra) ia.lineTo(ua(oa[ra]), va(xa.y[ra])); else ia.moveTo(ua(oa[ra]), va(xa.y[ra])); } ia.stroke(); });
if (na.extra) na.extra(ia, ua, va);
}
function Q(ia, ja, ka) { ia.fillStyle = "#efe8d8"; ia.fillRect(0, 0, ja.width, ja.height); ia.fillStyle = "#6b5636"; ia.font = "14px sans-serif"; ia.fillText(ka, 20, 30); }
function R() {
var ia = o("iq-cv"), ja = o("iq-vleg"), ka = a.InfAguaViz; if (!ia) return;
var la = r.resultado, ma = [], na = r.aba, oa = ia.clientWidth || 800, pa = ia.clientHeight || 500;
if (!la || !la.ok) { ia.width = oa; ia.height = pa; Q(ia.getContext("2d"), ia, "Preencha os usos do solo e clique em Simular chuva com química."); ja.style.display = "none"; return; }
var qa = N();
if (na === "acum" || na === "lav" || na === "eros" || na === "ls") {
var ra = O();
if (ra && r.grade && ka) { var sa = ka.mapa(ia, r.grade, ra.campo, { rampa: ra.rampa, limiar: 0 }); ma.push(ka.legendaHtml(sa, ra.rot, ra.un, na === "ls" ? 1 : 2)); }
else { ia.width = oa; ia.height = pa; Q(ia.getContext("2d"), ia, "Erosão e LS exigem a MUSLE ligada (caixa em Erosão)."); }
} else {
var ta = Math.min(a.devicePixelRatio || 1, 2); ia.width = Math.round(oa * ta); ia.height = Math.round(pa * ta); var ua = ia.getContext("2d"); ua.scale(ta, ta); ua.fillStyle = "#efe8d8"; ua.fillRect(0, 0, oa, pa);
var va = la.serie, wa = va.t.map(function (Fa) { return Fa / 60; }), xa = 70, ya = oa - xa - 270, za = (pa - 120) / 2;
if (na === "pol") {
var Aa = va.conc[qa], Ba = va.carga[qa];
P(ua, xa, 30, ya, za, { titulo: "Concentração no exutório — " + r.polMapa, un: "mg/L", x: wa, series: [{ y: Aa, cor: "#b45309" }], fundo: { y: va.Q } });
P(ua, xa, 30 + za + 60, ya, za, { titulo: "Carga no exutório — " + r.polMapa, un: "kg/s", x: wa, series: [{ y: Ba, cor: "#7c3f0c" }], fundo: { y: va.Q } });
ma.push("<div class='ia-leg'><b>Polutograma</b><small>Azul claro: vazão de saída (forma). A \"primeira chuva\" aparece como a concentração alta no começo da curva; veja a aba Primeira chuva.</small></div>");
} else if (na === "sed") {
if (!la.sedimento) { Q(ua, ia, "Sem MUSLE: ligue a erosão e rode de novo."); }
else {
var Ca = la.sedimento.sedimentograma;
P(ua, xa, 30, ya, za, { titulo: "Sedimentograma", un: "t/h", x: Ca.t.map(function (Fa) { return Fa / 60; }), series: [{ y: Ca.tph, cor: "#b91c1c" }], fundo: { y: va.Q } });
P(ua, xa, 30 + za + 60, ya, za, { titulo: "Concentração de sedimento", un: "mg/L", x: Ca.t.map(function (Fa) { return Fa / 60; }), series: [{ y: Ca.conc, cor: "#7f1d1d" }], fundo: { y: va.Q } });
ma.push("<div class='ia-leg'><b>Sedimentograma</b><small>A MUSLE dá o total por evento; ele chega ao exutório na forma da vazão de saída (limitação declarada); por isso a concentração de sedimento é constante enquanto há vazão.</small></div>");
}
} else if (na === "ff") {
var Da = la.primeiraChuva[qa] ? la.primeiraChuva[qa].curva : [[0, 0]], Ea = la.primeiraChuva[qa] ? la.primeiraChuva[qa].ff30 : null;
P(ua, xa, 30, Math.min(ya, pa - 120), pa - 120, { titulo: "Massa acumulada x volume acumulado — " + r.polMapa, un: "fração", x: Da.map(function (Fa) { return Fa[0] * 100; }), xr: "% do volume", series: [{ y: Da.map(function (Fa) { return Fa[1]; }), cor: "#b45309" }, { y: Da.map(function (Fa) { return Fa[0]; }), cor: "#9ca3af" }],
extra: function (Fa, Ga, Ha) { Fa.strokeStyle = "#d9534f"; Fa.beginPath(); Fa.moveTo(Ga(30), Ha(0)); Fa.lineTo(Ga(30), Ha(1.1)); Fa.stroke(); } });
ma.push("<div class='ia-leg'><b>Primeira chuva (first flush)</b><small>Cinza: linha 1:1 (carga uniforme). " + (Ea == null ? "Sem carga exportada." : "FF30 = " + k(Ea * 100, 1) + " % da carga nos primeiros 30 % do volume (linha vermelha).") + "</small></div>");
}
}
ja.innerHTML = ma.join(""); ja.style.display = ma.length ? "block" : "none";
}
function S() {
var ia = o("iq-res"); if (!ia) return; var ja = r.resultado;
if (!ja) { ia.innerHTML = "<div class='iq-msg'>Preencha os dados e clique em Simular chuva com química.</div>"; return; }
if (!ja.ok) { ia.innerHTML = "<div class='iq-msg'>" + l(ja.erro || "Falhou.") + "</div>"; return; }
var ka = N(), la = ja.totais[ka], ma = ja.primeiraChuva[ka], na = ja.sedimento;
ia.innerHTML = "<table><tr><td>" + l(la.nome) + " no solo (antes)</td><td>" + k(la.M0, 2) + " kg</td><td>Lavado no evento</td><td>" + k(la.lavado, 2) + " kg (" + k(la.M0 + la.adicionado > 0 ? la.lavado / (la.M0 + la.adicionado) * 100 : 0, 1) + " %)</td></tr>" +
"<tr><td>Saiu pelo exutório</td><td>" + k(la.exportado, 2) + " kg</td><td>Nas bocas de lobo</td><td>" + k(la.sumidouros, 2) + " kg</td></tr>" +
"<tr><td>Ainda na água da superfície</td><td>" + k(la.naAgua, 2) + " kg</td><td>Restante no solo</td><td>" + k(la.restante, 2) + " kg</td></tr>" +
"<tr><td>Primeira chuva (FF30)</td><td>" + (ma && ma.ff30 != null ? k(ma.ff30 * 100, 1) + " %" : "—") + "</td><td>Erro do balanço de massa</td><td>acúmulo " + k(la.erroAcumulo * 100, 6) + " % · transporte " + k(la.erroTransporte * 100, 6) + " %</td></tr>" +
(na ? "<tr><td>Sedimento (MUSLE), total</td><td>" + k(na.total, 3) + " t</td><td>Sub-bacias</td><td>" + na.subbacias.map(function (oa) { return l(oa.nome) + ": " + k(oa.sed, 3) + " t"; }).join(" · ") + "</td></tr>" : "<tr><td>Sedimento</td><td colspan='3'>MUSLE desligada</td></tr>") +
(na && na.avisoSemSaida ? "<tr><td colspan='4' style='color:#8a4b00'>" + l(na.avisoSemSaida) + "</td></tr>" : "") + "</table>" +
"<div class='iq-msg'>Limitação declarada: o transporte é contabilizado no exutório e nas bocas de lobo da janela Simular chuva; a rede de galerias não leva qualidade.</div>";
}
function T() {
if (r.rodando) return false;
var ia = e(), ja = f(), ka = a.InfAguaWorker; if (!ia || !ja || !ka) { H("O motor da água ou da química não carregou."); return false; }
var la = B().filter(function (qa) { return !/FONTE/.test(qa) && !/parâmetro\(s\) em branco/.test(qa); });
if (la.length) { H(["Não dá para simular ainda:"].concat(la.slice(0, 6))); return false; }
var ma = z(false); if (ma.erro) { H(ma.erro); return false; } if (ma.erros.length) { H(ma.erros); return false; }
var na = ja.validar(ma.cfgQ, ma.m.cfg); if (na.length) { H(["Não dá para simular ainda:"].concat(na.slice(0, 8))); return false; }
var oa = ma.m, pa = oa.cfg; pa.qualidade = ma.cfgQ;
da(); r.resultado = null; r.hidro = null; r.prog = 0; r.rodando = true; r.cfgUsada = ma; r.grade = { x0: oa.grade.x0, z0: oa.grade.z0, dx: oa.grade.dx, nx: oa.grade.nx, nz: oa.grade.nz, zb: oa.grade.zb, ativo: oa.grade.ativo };
r.msg = [oa.grade.nAtivas + " células ativas de " + k(oa.grade.dx, 2) + " m; simulando " + k(pa.tFim / 60, 0) + " min com química…"].concat(oa.grade.avisos || []);
G(); M(); S(); R();
r.job = ka.rodar(pa, { quadros: 2, naPagina: oa.dren ? "a captação da drenagem roda na página" : "" }, {
onProgresso: function (qa, ra) { r.prog = qa / ra; var sa = o("iq-prog"); if (sa) sa.style.width = Math.round(r.prog * 100) + "%"; },
onFim: function (qa) {
r.rodando = false; r.job = null; r.prog = 1;
if (qa.ok && qa.quim && qa.quim.ok) { r.resultado = qa.quim; r.hidro = qa.resumo; var ra = v()[0]; if (!r.pol[r.polMapa] && ra) r.polMapa = ra.id; r.msg = ["Pronto em " + k(qa.ms / 1000, 1) + " s (" + (qa.modo === "worker" ? "processo paralelo" : "na página") + ")."].concat(qa.quim.avisos || []).concat(qa.avisos || []); }
else { r.resultado = { ok: false, erro: (qa.quim && qa.quim.erro) || qa.erro || "Falhou." }; r.msg = [r.resultado.erro].concat(qa.pendencias || []); }
G(); M(); S(); R();
}
});
return true;
}
function U() { if (r.job && r.job.cancelar) r.job.cancelar(); r.job = null; r.rodando = false; H("Simulação cancelada."); G(); }
function V(ia, ja, ka) {
try { var la = new a.Blob([ja], { type: ka || "text/csv;charset=utf-8" }), ma = c().createElement("a"); ma.href = a.URL.createObjectURL(la); ma.download = ia; c().body.appendChild(ma); ma.click(); a.setTimeout(function () { try { c().body.removeChild(ma); a.URL.revokeObjectURL(ma.href); } catch (na) {} }, 500); return true; } catch (na) { return false; }
}
function W() {
var ia = r.resultado; if (!ia || !ia.ok) return null; var ja = ia.serie, ka = ["tempo_min", "vazao_saida_m3_s"], la, ma, na;
ia.poluentes.forEach(function (qa) { ka.push("conc_" + qa.id + "_mg_L"); ka.push("carga_" + qa.id + "_kg_s"); });
if (ia.sedimento) { ka.push("sedimento_t_h"); ka.push("sedimento_mg_L_CONSTANTE_POR_CONSTRUCAO"); }
la = [ka.join(";")];
function oa(qa) { return (Math.round(qa * 1e6) / 1e6).toString().replace(".", ","); }
for (ma = 0; ma < ja.t.length; ma++) { var pa = [oa(ja.t[ma] / 60), oa(ja.Q[ma])]; for (na = 0; na < ia.poluentes.length; na++) { pa.push(oa(ja.conc[na][ma])); pa.push(oa(ja.carga[na][ma])); } if (ia.sedimento) { pa.push(oa(ia.sedimento.sedimentograma.tph[ma])); pa.push(oa(ia.sedimento.sedimentograma.conc[ma])); } la.push(pa.join(";")); }
return la.join("\r\n");
}
function X() {
var ia = r.cfgUsada, ja = r.resultado, ka = e(), la = ka && ka._U ? ka._U : {}; if (!ia || !ja || !ja.ok) return null;
var ma = ia.m, na = r.hidro || {};
return { superficie: ma.entrada.nome, grade: { x0: ma.grade.x0, z0: ma.grade.z0, dx: ma.grade.dx, nx: ma.grade.nx, nz: ma.grade.nz, ativas: ma.grade.nAtivas, ativo: ma.grade.ativo }, chuva: { totalMm: ma.chuva.totalMm, picoMmh: ma.chuva.picoMmh, durMin: m(la.durMin) },
tFimMin: ma.cfg.tFim / 60, diasSecos: ia.cfgQ.diasSecos, lsMetodo: r.lsMetodo, lsParametros: { mMB: m(r.mMB), nMB: m(r.nMB) }, classes: ia.cfgQ.classes, poluentes: ia.cfgQ.poluentes, quim: ja, musle: ia.cfgQ.musle, avisos: (ma.grade.avisos || []).concat(ja.avisos || []), poluenteMapa: N(), hidro: na };
}
function Y() { var ia = g(), ja = ia && ia.editarEstado ? ia.editarEstado() : null; return ja && ja.estado && ja.estado.obra && ja.estado.obra.nome ? ja.estado.obra.nome : ""; }
function Z() {
var ia = a.InfQuimMemorial, ja = X(); if (!ia || !ja) { H("Rode a simulação antes do memorial."); return; }
var ka = ia.gerar(ja, { obra: Y() }); if (!ka.ok) { H(ka.motivo || "Memorial não gerado."); return; }
r.pendMemorial = ka.pendencias || [];
try { var la = a.open("", "_blank"); if (la) { la.document.write(ka.html); la.document.close(); } else V("memorial-quimica.html", ka.html, "text/html;charset=utf-8"); } catch (ma) { V("memorial-quimica.html", ka.html, "text/html;charset=utf-8"); }
H(["Memorial gerado."].concat(i(ka.pendencias).slice(0, 6).map(function (ma) { return "Pendência: " + ma; })));
}
function _() {
var ia = a.InfQuimPranchas, ja = a.InfQuimMemorial, ka = X(); if (!ia || !ka) { H("Rode a simulação antes da prancha."); return; }
if (ja) { var la = ja.gerar(ka, {}); ka.pendencias = la.pendencias || []; }
var ma = new Date(), na = ("0" + ma.getDate()).slice(-2) + "/" + ("0" + (ma.getMonth() + 1)).slice(-2) + "/" + ma.getFullYear();
var oa = ia.gerar(ka, { obra: Y(), codigo: "QUI-001", revisao: "R00", data: na, empresa: "RA Engenharia" });
if (!oa.ok || !i(oa.folhas).length) { H(i(oa.avisos).length ? oa.avisos : ["Prancha não gerada."]); return; }
if (!a.SvgPdf) { H("O gerador de PDF não carregou."); return; }
V("prancha-quimica-sedimento.pdf", a.SvgPdf.pdf(oa.folhas.map(function (pa) { return pa.svg; }), { titulo: "Química e sedimento" }), "application/pdf");
H(["Prancha A1 gerada (" + oa.folhas.length + " folhas)."].concat(i(oa.avisos)));
}
function $(ia, ja) {
if (ia === "fechar") ga();
else if (ia === "rodar") T();
else if (ia === "cancelar") U();
else if (ia === "abrir-agua") { var ka = e(); if (ka) ka.abrir(); }
else if (ia === "aba") { r.aba = ja.getAttribute("data-a"); M(); ca(); R(); }
else if (ia === "memorial") Z();
else if (ia === "prancha") _();
else if (ia === "csv") { var la = W(); if (la) { V("qualidade-saida.csv", la); n("CSV baixado."); } }
else if (ia === "cena3d") { if (r.cena) da(); else ba(); M(); }
else if (ia === "ex-add") { r.extras.push({ nome: "", poly: "" }); J(); G(); }
else if (ia === "ex-del") { r.extras.splice(Number(ja.getAttribute("data-i")), 1); J(); G(); }
else if (ia === "sb-add") { r.subs.push({ nome: "", poly: "" }); J(); G(); }
else if (ia === "sb-del") { r.subs.splice(Number(ja.getAttribute("data-i")), 1); J(); G(); }
}
function aa() {
var ia = O(); if (ia) return ia;
var ja = r.resultado; if (!ja || !ja.ok) return null; var ka = N();
return { campo: ja.mapas.acumuloInicial[ka], rampa: "acumulo", rot: "Acúmulo — " + r.polMapa, un: "kg/ha" };
}
function ba() {
if (a.InfJanela) a.InfJanela.voltar(b);
var ia = a.InfQuimCena, ja = g(), ka = ja && ja.cenaApresentacao ? ja.cenaApresentacao() : null;
if (!ia) { H("O módulo do mapa de calor na cena não carregou."); return false; }
if (!ka) { H("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
var la = aa(); if (!la || !r.grade) { H("Rode a simulação antes de pintar a cena."); return false; }
var ma = ia.ligar(ka, r.grade, la.campo, { rampa: la.rampa }); if (!ma.ok) { H(ma.motivo); return false; }
r.cena = ma; try { if (ja.desenharSempre) ja.desenharSempre(true); } catch (na) {}
H("Mapa de calor ligado na cena 3D (" + la.rot + "). Troque a aba ou o poluente para pintar outro campo."); return true;
}
function ca() { if (!r.cena) return; var ia = aa(); if (ia) { r.cena.info.rampa = ia.rampa; r.cena.setCampo(ia.campo, 0); } }
function da() {
if (r.cena) { try { r.cena.destruir(); } catch (ja) {} r.cena = null; try { var ia = g(); if (ia && ia.desenharSempre) ia.desenharSempre(false); } catch (ja) {} }
}
function ea() { if (!r.aberto) return; D(); G(); M(); S(); R(); }
function fa() {
if (b && a.InfJanela && a.InfJanela.destacada(b)) { try { b.ownerDocument.defaultView.focus(); } catch (ia) {} return true; }
if (!c() || !f()) return false;
K(); r.aberto = true; D(); o("inf-quim").style.display = "flex";
try { if (a.InfJanela) a.InfJanela.adotar(o("inf-quim"), { tipo: "inf-quim", aoFechar: ga, aoRedimensionar: R }); } catch (ia) {}
ea(); a.setTimeout(ea, 60); return true;
}
function ga() { if (a.InfJanela) a.InfJanela.voltar(b); da(); r.aberto = false; var ia = o("inf-quim"); if (ia) ia.style.display = "none"; }
var ha = {
ativo: h, abrir: fa, fechar: ga, atualizar: ea, rodar: T, cena3d: function (ia) { return ia === false ? (da(), true) : ba(); }, _Q: r, _montar: z, _csv: W, _dadosDoc: X, _pendencias: B,
aba: function (ia) { r.aba = ia; M(); ca(); R(); },
configurar: function (ia) { Object.keys(ia || {}).forEach(function (ja) { if (ja === "par") Object.keys(ia.par).forEach(function (ka) { var la = t(ka); if (ia.par[ka].musle) Object.keys(ia.par[ka].musle).forEach(function (ma) { la.musle[ma] = ia.par[ka].musle[ma]; }); Object.keys(ia.par[ka].pol || {}).forEach(function (ma) { var na = u(ka, ma); Object.keys(ia.par[ka].pol[ma]).forEach(function (oa) { na[oa] = ia.par[ka].pol[ma][oa]; }); }); }); else r[ja] = ia[ja]; }); ea(); },
registrar: function (ia) {
var ja = a.BimRibbon;
if (!h() || !ja || !f() || !ia) return false;
ja.acrescentar("massa-terreno", "Massa e terreno", "Qualidade da água", [
{ id: "inf-quim-abrir", rotulo: "Química e\nsedimento", icone: "planta", grande: true, dica: "Acúmulo e lavagem de poluentes por uso do solo (modelo do SWMM) e erosão pela MUSLE, acoplados à água da chuva: polutograma, sedimentograma, primeira chuva, mapas de calor e prancha A1. Todos os parâmetros são informados por você, com a fonte." }
], "anotar");
ia["inf-quim-abrir"] = function () { fa(); return true; };
return true;
}
};
a.InfQuimUI = ha;
if (typeof module !== "undefined" && module.exports) module.exports = ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
