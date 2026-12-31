/*RA:4a9d4ad8a9718bc6a4c125405fad8c80:aa350e83d1e87f27ab45c919e396ebda*/
(function (a) {
"use strict";
var b = null;
function c() { return (b && b.ownerDocument) || a.document; }
function d(la, ma) { if (a.InfJanela) a.InfJanela.ouvir("inf-lote", la, ma); else a.addEventListener(la, ma); }
function e() { return a.InfLote || null; }
function f() { return a.InfLoteRegiao || null; }
function g() { return a.InfLoteOps || null; }
function h() { return a.BIM || null; }
function i() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (la) { return false; } }
function j(la) { return Array.isArray(la) ? la : []; }
function k(la) { return la == null ? "" : String(la); }
function l(la) { return k(la).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m(la) { return typeof la === "number" && isFinite(la); }
function n(la, ma) { var na = Number(la); return la != null && la !== "" && isFinite(na) ? na.toFixed(ma == null ? 2 : ma).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".") : "—"; }
function o(la) { var ma = String(la == null ? "" : la).trim(); if (ma === "") return null; var na = Number(ma.replace(",", ".")); return isFinite(na) ? na : null; }
function p(la) { return c().getElementById(la); }
function q(la) { return JSON.parse(JSON.stringify(la)); }
function r() { var la = h(), ma = la && la.editarEstado ? la.editarEstado() : null; return ma ? ma.estado : null; }
function s() { var la = h(); try { return la && la.editarOps ? la.editarOps() : []; } catch (ma) { return []; } }
function t(la) { var ma = h(); if (x.ui && x.ui._enviar) return x.ui._enviar(la); return !!(ma && ma.instOp && ma.instOp(la)); }
function u(la, ma) { try { if (a.UI && a.UI.toast) a.UI.toast(la, ma || "ok"); } catch (na) {} }
var v = { gleba: "#1f2937", app: "#2e7d32", faixa: "#8d6e63", decl: "#e67e22", via: "#b0b7c0", lote: "#1565c0", loteRuim: "#c62828", quadra: "#64748b", verde: "#66bb6a", institucional: "#ab47bc", viario: "#90a4ae" };
function w() {
return { id: "lote1", nome: "Loteamento", gleba: [], cursos: [], faixas: [], areas: [], ruas: [], urbanaConsolidada: false,
declividade: { ativa: true, limite: 30, ilhaMin: 100 }, parcelamento: { modo: "frente", frente: null, prof: null, n: null }, municipio: { base: "gleba" } };
}
var x = {
aberto: false, ui: null, aba: "gleba", ferr: "nav", rasc: [], areaTipo: "verde", def: w(), R: null, ctx: null,
vista: { cx: 0, cz: 0, esc: 1, w: 800, h: 600 }, mouse: null, msg: [], sujo: false, avisosCtx: [], arrasto: null, folhas: null, eixosLista: [], secoesLista: [], ajustou: false
};
function y() {
var la = r(), ma = a.BimTerreno; try { var na = la && la.terreno; if (na && j(na.topos).length && ma && ma.superficieDe) { var oa = ma.superficieDe(la, na.topos[0].id); return oa && oa.ok ? oa : null; } } catch (pa) {}
return null;
}
function z() { var la = r(), ma = la && la.terreno && la.terreno.implantacao; return ma && m(Number(ma.anguloNorte)) ? Number(ma.anguloNorte) : 0; }
function A() { var la = r(), ma = la && la.terreno && la.terreno.implantacao; if (!ma || ma.lat == null || ma.lon == null || ma.lat === "" || ma.lon === "") return null; return { lat: Number(ma.lat), lon: Number(ma.lon), anguloNorte: Number(ma.anguloNorte) || 0 }; }
function B() {
var la = y(), ma = f(); if (!la) return null;
var na = null, oa = r(), pa = oa.terreno.topos[0];
if (j(pa.limite).length >= 3) na = pa.limite.map(function (Aa) { return { x: Aa.x, z: Aa.z }; });
else if (j(la.borda).length >= 3) na = la.borda.map(function (Aa) { return { x: la.P[Aa][0], z: la.P[Aa][1] }; });
if (!na) return null;
if (na.length > 400 && ma && ma.simplificar) { var qa = ma.simplificar(na.map(function (Aa) { return [Aa.x, Aa.z]; }).concat([[na[0].x, na[0].z]]), 0.5); qa.pop(); na = qa.map(function (Aa) { return { x: Aa[0], z: Aa[1] }; }); }
var ra = na.slice(), sa = true;
while (sa && ra.length > 3) {
sa = false;
for (var ta = 0; ta < ra.length && ra.length > 3; ta++) {
var ua = ra[(ta + ra.length - 1) % ra.length], va = ra[ta], wa = ra[(ta + 1) % ra.length], xa = wa.x - ua.x, ya = wa.z - ua.z, za = Math.sqrt(xa * xa + ya * ya);
if (za > 0 && Math.abs(xa * (ua.z - va.z) - (ua.x - va.x) * ya) / za < 0.02) { ra.splice(ta, 1); ta--; sa = true; }
}
}
return ra;
}
function C() {
var la = y(), ma = a.BimTerreno; if (!la || !ma || !ma.plano) return null;
var na = [], oa = [];
la.T.forEach(function (pa, qa) { var ra = la.P[pa[0]], sa = la.P[pa[1]], ta = la.P[pa[2]], ua = ma.plano(la, qa); if (!ua || !isFinite(ua.b) || !isFinite(ua.c)) return; na.push([[ra[0], ra[1]], [sa[0], sa[1]], [ta[0], ta[1]]]); oa.push(100 * Math.sqrt(ua.b * ua.b + ua.c * ua.c)); });
return na.length ? { tris: na, pct: oa } : null;
}
function D() {
var la = a.InfEixoUI, ma = a.InfEixo, na = a.InfViaSecao, oa = r(), pa = e(), qa = {}, ra = [], sa = {}, ta = [];
if (na && pa) {
var ua = na.biblioteca ? na.biblioteca() : {}; Object.keys(ua).forEach(function (va) { var wa = pa.resumoSecao(ua[va]); if (wa) { sa[va] = wa; } });
j(na.tiposDasOps ? na.tiposDasOps(s()) : []).forEach(function (va) { var wa = pa.resumoSecao(va); if (wa) sa[va.id] = wa; });
Object.keys(sa).forEach(function (va) { ta.push({ id: va, nome: sa[va].nome || va, largura: sa[va].largura }); });
}
if (la && ma && oa) j(la.eixosDasOps(s())).forEach(function (va) {
try {
var wa = la.dadosDe(va, oa); if (!wa.A || !wa.A.ok) return;
var xa = ma.polilinha(wa.A, 2).map(function (ya) { return { x: ya.x, z: ya.z }; });
qa[String(va.eixo.id)] = { nome: va.eixo.nome || ("Eixo " + va.eixo.id), pts: xa };
ra.push({ id: String(va.eixo.id), nome: va.eixo.nome || ("Eixo " + va.eixo.id), pts: xa.length });
} catch (ya) {}
});
x.eixosLista = ra; x.secoesLista = ta; return { eixos: qa, secoes: sa };
}
function E() { var la = D(); return { eixos: la.eixos, secoes: la.secoes, declividade: C(), anguloNorte: z() }; }
function F() {
var la = e(); if (!la) { x.R = null; return; }
x.ctx = E();
try { x.R = la.calcular(x.def, x.ctx); } catch (ma) { x.R = { ok: false, motivo: "Falha no cálculo: " + (ma && ma.message || ma), avisos: [], pendencias: [] }; }
if (x.R && x.R.ok && !x.ajustou) { x.ajustou = true; I(); }
x.folhas = null;
}
function G(la) { x.msg = la ? (Array.isArray(la) ? la : [la]) : []; var ma = p("il-msg"); if (ma) ma.textContent = x.msg.join("\n"); }
function H(la) { x.sujo = true; if (la !== false) F(); V(); N(); }
function I() {
var la = x.def.gleba; if (la.length < 3) return;
var ma = Infinity, na = Infinity, oa = -Infinity, pa = -Infinity; la.forEach(function (ta) { ma = Math.min(ma, ta.x); oa = Math.max(oa, ta.x); na = Math.min(na, ta.z); pa = Math.max(pa, ta.z); });
var qa = Math.max(x.vista.w, 100), ra = Math.max(x.vista.h, 100), sa = Math.min((qa - 40) / Math.max(oa - ma, 1), (ra - 40) / Math.max(pa - na, 1));
x.vista.esc = sa > 0 && isFinite(sa) ? sa : 1; x.vista.cx = (ma + oa) / 2; x.vista.cz = (na + pa) / 2;
}
function J(la, ma) { var na = x.vista; return [na.w / 2 + (la - na.cx) * na.esc, na.h / 2 + (ma - na.cz) * na.esc]; }
function K(la, ma) { var na = x.vista; return [na.cx + (la - na.w / 2) / na.esc, na.cz + (ma - na.h / 2) / na.esc]; }
function L(la, ma, na) { ma.forEach(function (oa, pa) { var qa = J(oa[0], oa[1]); if (pa) la.lineTo(qa[0], qa[1]); else la.moveTo(qa[0], qa[1]); }); if (na) la.closePath(); }
function M(la, ma, na, oa) {
la.save(); la.globalAlpha = oa; la.fillStyle = na; la.beginPath();
j(ma).forEach(function (pa) { if (pa.p && pa.p.length >= 3) L(la, pa.p, true); });
la.fill("evenodd"); la.restore();
}
function N() {
var la = p("il-cv"); if (!la) return;
var ma = la.parentNode.getBoundingClientRect(), na = 1;
if (ma.width < 10 || ma.height < 10) return;
la.width = Math.round(ma.width * na); la.height = Math.round(ma.height * na); x.vista.w = ma.width; x.vista.h = ma.height;
var oa = la.getContext("2d"); oa.clearRect(0, 0, la.width, la.height); oa.fillStyle = "#f7faf7"; oa.fillRect(0, 0, la.width, la.height);
var pa = x.R, qa = x.def, ra = x.vista;
function sa(va, wa, xa, ya, za) { if (va.length < 2) return; oa.save(); oa.strokeStyle = wa; oa.lineWidth = xa; if (za) oa.setLineDash(za); oa.beginPath(); L(oa, va.map(function (Aa) { return Array.isArray(Aa) ? Aa : [Aa.x, Aa.z]; }), ya); oa.stroke(); oa.restore(); }
if (pa && pa.ok) {
M(oa, pa.regioes.leito, "#1565c0", 0.45); M(oa, pa.regioes.dominio, "#795548", 0.3); M(oa, pa.regioes.app, v.app, 0.35); M(oa, pa.regioes.faixa, v.faixa, 0.35); M(oa, pa.regioes.decl, v.decl, 0.35); M(oa, pa.regioes.via, v.via, 0.7);
j(pa.publicas).forEach(function (va) { M(oa, va.regiao || (va.anel ? [va.anel] : []), v[va.tipo] || v.verde, 0.45); });
pa.quadras.forEach(function (va) { va.regiao.forEach(function (wa) { oa.save(); oa.strokeStyle = v.quadra; oa.lineWidth = 1.5; oa.beginPath(); L(oa, wa.p, true); oa.stroke(); oa.restore(); }); });
pa.lotes.forEach(function (va) { oa.save(); oa.fillStyle = va.ok ? "rgba(21,101,192,.10)" : "rgba(198,40,40,.25)"; oa.strokeStyle = va.ok ? v.lote : v.loteRuim; oa.lineWidth = 1; oa.beginPath(); L(oa, va.anel.p, true); oa.fill(); oa.stroke(); oa.restore(); });
if (ra.esc > 2.2) { var ta = f(); oa.save(); oa.font = "11px Segoe UI,Arial"; oa.textAlign = "center"; oa.textBaseline = "middle"; pa.lotes.forEach(function (va) { var wa = ta.centroide(va.anel.p), xa = J(wa[0], wa[1]); oa.fillStyle = va.ok ? "#0d3b73" : "#a00"; oa.fillText(String(va.num), xa[0], xa[1]); }); oa.restore(); }
pa.ruas.forEach(function (va) { sa(va.pts, "#455a64", 1, false, [6, 4]); });
}
if (qa.gleba.length >= 2) sa(qa.gleba, v.gleba, 2.2, qa.gleba.length >= 3);
if (pa && pa.ok) { oa.save(); oa.font = "bold 11px Segoe UI,Arial"; oa.fillStyle = "#1f2937"; pa.gleba.anel.p.forEach(function (va, wa) { var xa = J(va[0], va[1]); oa.beginPath(); oa.arc(xa[0], xa[1], 3, 0, 6.2832); oa.fill(); oa.fillText("V" + (wa + 1), xa[0] + 5, xa[1] - 5); }); oa.restore(); }
qa.cursos.forEach(function (va) { sa(va.pts, "#1565c0", 2.5, false); });
qa.faixas.forEach(function (va) { sa(va.pts, "#6d4c41", 2, false, [8, 4]); });
qa.areas.forEach(function (va) { sa(va.pts, v[va.tipo] || v.verde, 2, true, [3, 3]); });
x.eixosLista.forEach(function (va) { var wa = x.ctx && x.ctx.eixos[va.id]; if (wa && !qa.ruas.some(function (xa) { return xa.eixoId === va.id; })) sa(wa.pts, "#9aa5ad", 1, false, [2, 4]); });
if (x.rasc.length) { sa(x.rasc.map(function (va) { return [va.x, va.z]; }).concat(x.mouse ? [x.mouse] : []), "#d81b60", 2, false, [5, 3]); x.rasc.forEach(function (va) { var wa = J(va.x, va.z); oa.fillStyle = "#d81b60"; oa.fillRect(wa[0] - 3, wa[1] - 3, 6, 6); }); }
var ua = p("il-coord"); if (ua) ua.textContent = x.mouse ? "x " + n(x.mouse[0], 1) + "  z " + n(x.mouse[1], 1) + "  |  1 px = " + n(1 / ra.esc, 2) + " m" : "";
}
function O(la) { x.ferr = la; x.rasc = []; var ma = p("il-cv"); if (ma) ma.style.cursor = la === "nav" ? "grab" : "crosshair"; V(); }
function P() {
var la = x.ferr, ma = x.rasc.map(function (na) { return { x: Math.round(na.x * 1000) / 1000, z: Math.round(na.z * 1000) / 1000 }; });
if (la === "gleba") { if (ma.length < 3) { G("A gleba precisa de 3 vértices ou mais."); return; } x.def.gleba = ma; x.ajustou = false; }
else if (la === "curso") { if (ma.length < 2) { G("O curso d'água precisa de 2 pontos ou mais."); return; } x.def.cursos.push({ id: "c" + Date.now().toString(36), nome: "Curso d'água " + (x.def.cursos.length + 1), largura: null, regime: "perene", pts: ma }); }
else if (la === "faixa") { if (ma.length < 2) { G("A faixa precisa de 2 pontos ou mais."); return; } x.def.faixas.push({ id: "f" + Date.now().toString(36), nome: "Faixa " + (x.def.faixas.length + 1), tipo: "rodovia", dominio: null, pts: ma }); }
else if (la === "area") { if (ma.length < 3) { G("A área precisa de 3 vértices ou mais."); return; } x.def.areas.push({ id: "a" + Date.now().toString(36), tipo: x.areaTipo, nome: (e().TIPOS_AREA[x.areaTipo] || "Área") + " " + (x.def.areas.length + 1), pts: ma }); }
else return;
x.rasc = []; x.ferr = "nav"; G(""); H();
}
function Q() { var la = B(); if (!la) { G("O projeto não tem terreno com contorno. Desenhe a gleba na planta ou crie o terreno (Terreno pelo mapa / Superfícies)."); return; } x.def.gleba = la; x.ajustou = false; G("Gleba = divisa do terreno do projeto (" + la.length + " vértices)."); H(); }
function R() {
var la = (p("il-gtxt") || {}).value || "", ma = [];
la.split(/\n/).forEach(function (na) { var oa = na.replace(/;/g, " ").trim().split(/[\s]+/); if (oa.length >= 2) { var pa = o(oa[0]), qa = o(oa[1]); if (pa != null && qa != null) ma.push({ x: pa, z: qa }); } });
if (ma.length < 3) { G("Digite um vértice por linha: x z (metros do projeto, x leste, z sul)."); return; }
x.def.gleba = ma; x.ajustou = false; G("Gleba com " + ma.length + " vértices."); H();
}
function S() {
var la = a.InfMapaUI, ma = la && la.cursosMarcados ? la.cursosMarcados() : [];
if (!ma.length) { G("Nenhum curso d'água marcado no Terreno pelo mapa. Marque lá ou desenhe aqui."); return; }
ma.forEach(function (na, oa) { x.def.cursos.push({ id: "m" + Date.now().toString(36) + oa, nome: "Curso d'água (mapa) " + (oa + 1), largura: null, regime: "perene", pts: na.pts }); });
G(ma.length + " curso(s) d'água trazido(s) do mapa. Informe a largura de cada um."); H();
}
var T = [["gleba", "Gleba"], ["restr", "Restrições"], ["ruas", "Ruas"], ["parc", "Parcelamento"], ["mun", "Município"], ["res", "Resultado"], ["saidas", "Saídas"]];
function U(la, ma, na, oa, pa) { return "<div class='il-l'><label title='" + l(oa || "") + "'>" + l(la) + "</label><input type='text' style='width:" + (pa || 90) + "px' data-ilc='" + ma + "' value='" + l(na == null ? "" : String(na).replace(".", ",")) + "'></div>"; }
function V() {
var la = p("il-lado"); if (!la) return;
var ma = p("il-abas"); if (ma) ma.innerHTML = T.map(function (va) { return "<button class='il-bt" + (x.aba === va[0] ? " on" : "") + "' data-il='aba' data-v='" + va[0] + "'>" + va[1] + "</button>"; }).join("");
var na = [], oa = x.def, pa = x.R, qa = e();
if (x.aba === "gleba") {
na.push("<h4>Gleba</h4><div class='il-n'>A gleba é o terreno a lotear. Traga a divisa do terreno do projeto, desenhe o polígono na planta ou digite os vértices.</div>");
na.push("<button class='il-bt' data-il='divisa'>Usar a divisa do terreno</button><button class='il-bt" + (x.ferr === "gleba" ? " on" : "") + "' data-il='ferr' data-v='gleba'>Desenhar na planta</button>");
na.push("<div class='il-n'>Ou digite (x z por linha, em metros):</div><textarea id='il-gtxt' rows='4' style='width:96%'>" + l(oa.gleba.map(function (va) { return va.x + " " + va.z; }).join("\n")) + "</textarea><br><button class='il-bt' data-il='gdigitada'>Aplicar vértices</button>");
if (pa && pa.ok) {
na.push("<h4>Medidas</h4><div class='il-n'>Área: <b>" + n(pa.gleba.area, 2) + " m²</b> (" + n(pa.gleba.area / 10000, 4) + " ha) · Perímetro: <b>" + n(pa.gleba.perimetro, 2) + " m</b> · Vértices: " + pa.gleba.vertices + "</div>");
na.push("<table class='il-t'><tr><th>Lado</th><th>Rumo / azimute</th><th>Distância</th></tr>" + pa.gleba.lados.map(function (va, wa) { return "<tr><td>" + (wa + 1) + "</td><td>" + l(va.rumo || "") + (va.azimute != null ? " (" + l(va.az || n(va.azimute, 4)) + ")" : "") + "</td><td>" + n(va.dist, 2) + " m</td></tr>"; }).join("") + "</table>");
na.push("<div class='il-n'>Vértices numerados no sentido <b>horário</b> (planta com o norte para cima), a partir do 1. " + j(pa.notasTecnicas).map(l).join(" ") + "</div>");
}
} else if (x.aba === "restr") {
na.push("<h4>Cursos d'água (APP — Lei 12.651/2012, art. 4º, I)</h4>");
oa.cursos.forEach(function (va, wa) {
na.push("<div class='il-cx'><b>" + l(va.nome) + "</b> <button class='il-bt' data-il='del' data-k='cursos' data-i='" + wa + "'>Apagar</button>" +
U("Largura do curso (m)", "cursos." + wa + ".largura", va.largura, "A faixa de APP depende da largura: <10 m = 30 m de cada lado...") +
"<div class='il-l'><label title='Lei 12.651, art. 4º, IV: raio mínimo de 50 m em volta de nascente ou olho d&#39;água PERENE'><input type='checkbox' data-ilc='cursos." + wa + ".nasce'" + (va.nasce ? " checked" : "") + "> A nascente fica no 1º ponto</label></div>" +
"<div class='il-l'><label>Regime</label><select data-ilc='cursos." + wa + ".regime'><option value='perene'" + (va.regime === "perene" ? " selected" : "") + ">perene</option><option value='intermitente'" + (va.regime === "intermitente" ? " selected" : "") + ">intermitente</option><option value='efemero'" + (va.regime === "efemero" ? " selected" : "") + ">efêmero (não gera APP)</option></select></div></div>");
});
na.push("<button class='il-bt" + (x.ferr === "curso" ? " on" : "") + "' data-il='ferr' data-v='curso'>Desenhar curso d'água</button><button class='il-bt' data-il='cursosmapa'>Trazer do mapa</button>");
na.push("<div class='il-l'><label><input type='checkbox' data-ilc='urbanaConsolidada'" + (oa.urbanaConsolidada ? " checked" : "") + "> Área urbana consolidada</label></div>");
na.push(U("Faixa marginal do município (m)", "municipio.faixaMarginalUrbana", oa.municipio.faixaMarginalUrbana, "Parâmetro do município — informe (art. 4º, §10)"));
na.push("<h4>Faixa não edificável (Lei 6.766/1979, art. 4º, III rodovia e III-A ferrovia)</h4>");
oa.faixas.forEach(function (va, wa) {
na.push("<div class='il-cx'><b>" + l(va.nome) + "</b> <button class='il-bt' data-il='del' data-k='faixas' data-i='" + wa + "'>Apagar</button>" +
"<div class='il-l'><label>Tipo</label><select data-ilc='faixas." + wa + ".tipo'><option value='rodovia'" + (va.tipo === "rodovia" ? " selected" : "") + ">rodovia</option><option value='ferrovia'" + (va.tipo === "ferrovia" ? " selected" : "") + ">ferrovia</option></select></div>" +
U("Faixa de domínio (m)", "faixas." + wa + ".dominio", va.dominio, "Largura total da faixa de domínio (documento do órgão). Os 15 m não edificáveis são medidos da BORDA dela; a área do domínio é do órgão e aparece à parte no quadro") + "</div>");
});
na.push("<button class='il-bt" + (x.ferr === "faixa" ? " on" : "") + "' data-il='ferr' data-v='faixa'>Desenhar rodovia/ferrovia</button>");
na.push("<h4>Declividade (Lei 6.766/1979, art. 3º, parágrafo único, III)</h4><div class='il-l'><label><input type='checkbox' data-ilc='declividade.ativa'" + (oa.declividade.ativa ? " checked" : "") + "> Descontar terreno íngreme</label></div>");
na.push(U("Limite (%)", "declividade.limite", oa.declividade.limite, "A lei fala em 30 % ou mais") + U("Mancha mínima (m²)", "declividade.ilhaMin", oa.declividade.ilhaMin, "Manchas menores não são descontadas (o projetista decide)"));
na.push("<h4>Áreas públicas desenhadas</h4>");
oa.areas.forEach(function (va, wa) { na.push("<div class='il-cx'>" + l(va.nome) + " <button class='il-bt' data-il='del' data-k='areas' data-i='" + wa + "'>Apagar</button></div>"); });
na.push("<select id='il-atipo' data-il='atipo'>" + Object.keys(qa.TIPOS_AREA).map(function (va) { return "<option value='" + va + "'" + (x.areaTipo === va ? " selected" : "") + ">" + l(qa.TIPOS_AREA[va]) + "</option>"; }).join("") + "</select> <button class='il-bt" + (x.ferr === "area" ? " on" : "") + "' data-il='ferr' data-v='area'>Desenhar área</button>");
} else if (x.aba === "ruas") {
na.push("<h4>Ruas do loteamento</h4><div class='il-n'>As ruas são os eixos da ferramenta Eixos e greides (INF-3) com a seção-tipo da ferramenta Vias (INF-4). Marque os eixos que são ruas deste loteamento.</div>");
if (!x.eixosLista.length) na.push("<div class='il-av'>O projeto não tem eixos. Crie-os em Eixos e greides e volte aqui.</div>");
x.eixosLista.forEach(function (va, wa) {
var xa = oa.ruas.filter(function (za) { return za.eixoId === va.id; })[0], ya = xa ? xa.secaoId : "";
na.push("<div class='il-cx'><label><input type='checkbox' data-il='rua' data-v='" + l(va.id) + "'" + (xa ? " checked" : "") + "> <b>" + l(va.nome) + "</b></label>" + (xa ?
"<div class='il-l'><label>Seção-tipo</label><select data-ilc='ruas." + oa.ruas.indexOf(xa) + ".secaoId'><option value=''>— escolha —</option>" + x.secoesLista.map(function (za) { return "<option value='" + l(za.id) + "'" + (ya === za.id ? " selected" : "") + ">" + l(za.nome) + " (" + n(za.largura, 2) + " m)</option>"; }).join("") + "</select></div>" +
U("Largura total (m)", "ruas." + oa.ruas.indexOf(xa) + ".largura", xa.largura, "Vazio = a da seção-tipo") + U("Nome da rua", "ruas." + oa.ruas.indexOf(xa) + ".nome", xa.nome, "", 140) : "") + "</div>");
});
} else if (x.aba === "parc") {
var ra = oa.parcelamento;
na.push("<h4>Parcelamento</h4><div class='il-l'><label>Modo</label><select data-ilc='parcelamento.modo'><option value='frente'" + (ra.modo === "frente" ? " selected" : "") + ">Frente × profundidade</option><option value='numero'" + (ra.modo === "numero" ? " selected" : "") + ">Número de lotes por quadra</option></select></div>");
if (ra.modo === "frente") na.push(U("Frente do lote (m)", "parcelamento.frente", ra.frente, "Largura do lote voltada para a rua") + U("Profundidade (m)", "parcelamento.prof", ra.prof, "Distância da rua ao fundo"));
else na.push(U("Lotes por quadra", "parcelamento.n", ra.n, "") + U("Profundidade (m)", "parcelamento.prof", ra.prof, "Distância da rua ao fundo"));
na.push("<div class='il-n'>Lote mínimo federal: " + qa.MIN_FEDERAL.area + " m² e " + qa.MIN_FEDERAL.frente + " m de frente (Lei 6.766/1979, art. 4º, II). Lote abaixo do mínimo fica VERMELHO, com o motivo.</div>");
} else if (x.aba === "mun") {
na.push("<h4>Parâmetros do município</h4><div class='il-n'>Nenhum valor é pré-preenchido: o que o município fixa em lei, você informa. Vazio = “parâmetro do município — informe” e a comparação fica pendente.</div>");
qa.PARAM_MUNICIPIO.forEach(function (va) { na.push(U(va.rot, "municipio." + va.k, oa.municipio[va.k], va.dica, 80)); });
na.push("<div class='il-l'><label>Base dos percentuais</label><select data-ilc='municipio.base'><option value='gleba'" + (oa.municipio.base !== "loteavel" ? " selected" : "") + ">área da gleba</option><option value='loteavel'" + (oa.municipio.base === "loteavel" ? " selected" : "") + ">área loteável</option></select></div>");
} else if (x.aba === "res") {
if (!pa) na.push("<div class='il-av'>Sem cálculo.</div>");
else if (!pa.ok) na.push("<div class='il-av'>" + l(pa.motivo || "Sem resultado.") + "</div>");
else {
var sa = pa.quadro;
na.push("<h4>Quadro de áreas</h4><table class='il-t'><tr><th>Item</th><th>m²</th><th>% gleba</th></tr>" + sa.linhas.map(function (va) { return "<tr><td>" + l(va.nome) + "</td><td>" + n(va.area, 2) + "</td><td>" + n(va.pctGleba, 2) + "</td></tr>"; }).join("") + "</table>");
na.push(sa.fecha ? "<div class='il-ok'>O quadro fecha com a área da gleba (erro " + n(sa.erro, 4) + " m²).</div>" : "<div class='il-av'>⚠ O QUADRO NÃO FECHA: diferença de " + n(sa.erro, 4) + " m². Resultado reprovado.</div>");
na.push("<h4>Comparação com o município</h4><table class='il-t'>" + sa.comparacao.map(function (va) { return "<tr><td>" + l(va.nome) + "</td><td class='" + (va.ok === false ? "ruim" : "") + "'>" + l(va.situacao) + "</td></tr>"; }).join("") + "</table>");
na.push("<h4>Lotes (" + pa.lotes.length + ")</h4><div class='il-n'>Quadras: " + pa.quadras.length + " · Lotes abaixo do mínimo: " + pa.lotes.filter(function (va) { return !va.ok; }).length + "</div>");
na.push("<div class='il-tab'><table class='il-t'><tr><th>Q</th><th>Lote</th><th>Área</th><th>Frente</th><th>Situação</th></tr>" + pa.lotes.map(function (va) { return "<tr class='" + (va.ok ? "" : "ruim") + "'><td>" + l(va.quadraNum != null ? va.quadraNum : va.quadra) + "</td><td>" + va.num + (va.esquina ? " (esq.)" : "") + "</td><td>" + n(va.area, 2) + "</td><td>" + n(va.frente, 2) + "</td><td>" + (va.ok ? "atende" : l(j(va.motivos).join("; "))) + "</td></tr>"; }).join("") + "</table></div>");
j(pa.avisos).forEach(function (va) { na.push("<div class='il-av'>⚠ " + l(va) + "</div>"); });
j(pa.pendencias).forEach(function (va) { na.push("<div class='il-pe'>Pendente: " + l(va) + "</div>"); });
}
} else if (x.aba === "saidas") {
var ta = !!(pa && pa.ok);
na.push("<h4>Documentos</h4><div class='il-n'>Só saem de um cálculo que fecha. " + (ta ? "" : "<b>Calcule o loteamento primeiro.</b>") + "</div>");
na.push("<button class='il-bt pri' data-il='memorial'>Memorial (HTML)</button><button class='il-bt' data-il='pranchas'>Pranchas (PDF)</button><button class='il-bt' data-il='pranchasvg'>Pranchas (SVG)</button>");
na.push("<h4>Georreferenciado</h4><button class='il-bt' data-il='kml'>KML</button><button class='il-bt' data-il='geojson'>GeoJSON</button><button class='il-bt' data-il='shp'>Shapefile (.zip)</button>" + (A() ? "" : "<div class='il-av'>A implantação do projeto não tem latitude/longitude: sem isso o KML/SHP não sai georreferenciado. Ligue a obra ao mapa.</div>"));
na.push("<h4>Salvar no projeto</h4><button class='il-bt pri' data-il='salvar'>Salvar o loteamento</button><button class='il-bt' data-il='excluir'>Excluir do projeto</button>");
na.push("<h4>Fluxo integrado</h4><div class='il-n'>Cria operações nas ferramentas que já existem (nada é recalculado aqui). Cada botão acrescenta o que ainda não existe.</div>");
na.push("<button class='il-bt' data-il='fx-terra'>Terraplenagem das ruas</button><button class='il-bt' data-il='fx-plato'>Platôs dos lotes</button><button class='il-bt' data-il='fx-dren'>Rede de drenagem</button><button class='il-bt' data-il='fx-esgoto'>Rede de esgoto</button><button class='il-bt' data-il='fx-agua'>Rede de água</button>");
na.push("<h4>Base legal</h4><div class='il-n'>" + j(pa && pa.fontes).map(l).join("<br>") + "</div>");
}
la.innerHTML = na.join("");
var ua = p("il-ferr"); if (ua) ua.innerHTML = [["nav", "Navegar"], ["gleba", "Gleba"], ["curso", "Curso d'água"], ["faixa", "Rodovia/ferrovia"], ["area", "Área pública"]].map(function (va) { return "<button class='il-bt" + (x.ferr === va[0] ? " on" : "") + "' data-il='ferr' data-v='" + va[0] + "'>" + va[1] + "</button>"; }).join("") +
(x.rasc.length ? " <button class='il-bt pri' data-il='concluir'>Concluir (" + x.rasc.length + " pts)</button><button class='il-bt' data-il='desfazer'>Desfazer ponto</button>" : "") + " <button class='il-bt' data-il='enq'>Enquadrar</button>";
}
function W(la, ma, na) {
var oa = la.split("."), pa = x.def, qa;
if (/\.nasce$/.test(la)) { x.def.cursos[+oa[1]].nasce = !!na.checked; return; }
if (la === "urbanaConsolidada" || la === "declividade.ativa") { var ra = !!na.checked; if (oa.length === 1) pa[oa[0]] = ra; else pa[oa[0]][oa[1]] = ra; return; }
for (qa = 0; qa < oa.length - 1; qa++) pa = pa[oa[qa]]; var sa = oa[oa.length - 1];
if (/\.(regime|tipo|secaoId|modo|base|nome)$/.test("." + la)) pa[sa] = ma;
else pa[sa] = o(ma);
}
function X(la, ma, na) {
try { var oa = new a.Blob([ma], { type: na || "text/plain;charset=utf-8" }), pa = c().createElement("a"); pa.href = a.URL.createObjectURL(oa); pa.download = la; c().body.appendChild(pa); pa.click(); a.setTimeout(function () { try { c().body.removeChild(pa); a.URL.revokeObjectURL(pa.href); } catch (qa) {} }, 500); return true; } catch (qa) { return false; }
}
function Y() { if (!x.R || !x.R.ok) { G("Calcule o loteamento antes (aba Gleba)."); return false; } var la = x.R.quadro.linhas.reduce(function (ma, na) { return na.id === "gleba" ? ma : ma + (Number(na.area) || 0); }, 0); if (!x.R.quadro.fecha || !(Math.abs(x.R.gleba.area - la) <= (x.R.quadro.tolerancia || 0.01))) { G("O quadro de áreas NÃO fecha: corrija antes de emitir documentos."); return false; } return true; }
function Z() { var la = r(); return { nome: (la && la.projeto && la.projeto.nome) || "", local: "" }; }
function _() {
if (!Y()) return; var la = a.InfLoteRelatorio; if (!la) { G("O módulo do memorial não carregou."); return; }
var ma = la.gerar(x.R, { obra: Z() }); if (!ma.ok) { G(ma.motivo || "Memorial não gerado."); return; }
X("memorial-loteamento.html", ma.html, "text/html;charset=utf-8"); G("Memorial gerado" + (ma.pendencias && ma.pendencias.length ? " com " + ma.pendencias.length + " pendência(s) em vermelho." : "."));
}
function $(la) {
if (!Y()) return; var ma = a.InfLotePranchas, na = a.SvgPdf; if (!ma) { G("O módulo das pranchas não carregou."); return; }
var oa = ma.gerar(x.R, { obra: Z().nome }); if (!oa.ok) { G(j(oa.avisos).join(" ") || "Pranchas não geradas."); return; } x.folhas = oa.folhas;
if (la || !na) { oa.folhas.forEach(function (pa, qa) { X("loteamento-" + (qa + 1) + ".svg", pa.svg, "image/svg+xml"); }); }
else X("pranchas-loteamento.pdf", na.pdf(oa.folhas.map(function (pa) { return pa.svg; }), { titulo: "Loteamento" }), "application/pdf");
G(["Pranchas geradas: " + oa.folhas.length + " folha(s)."].concat(j(oa.avisos)));
}
function aa(la) {
if (!Y()) return; var ma = a.InfLoteExport; if (!ma) { G("O módulo de exportação não carregou."); return; }
var na = A(); if (!na) { G("A implantação do projeto não tem latitude/longitude: ligue a obra ao mapa (Terreno pelo mapa) para georreferenciar."); return; }
var oa = la === "kml" ? ma.kml(x.R, na) : la === "geojson" ? ma.geojson(x.R, na) : ma.shapefileZip(x.R, na);
if (!oa.ok) { G(oa.motivo || "Exportação falhou."); return; }
if (la === "kml") X("loteamento.kml", oa.kml, "application/vnd.google-earth.kml+xml"); else if (la === "geojson") X("loteamento.geojson", oa.json, "application/geo+json");
else X("loteamento-shp.zip", oa.zip, "application/zip");
V();
G("Arquivo " + la.toUpperCase() + " gravado (datum SIRGAS 2000, lido como WGS84 — diferença de poucos centímetros).");
}
function ba() {
var la = g(); if (!la) return false; if (x.def.gleba.length < 3) { G("Defina a gleba antes de salvar."); return false; }
var ma = la.opLoteamento(x.def); if (!ma) { G("Loteamento incompleto: não salvou."); return false; }
t(ma); x.sujo = false; G("Loteamento salvo no projeto (op infLoteamento)."); return true;
}
function ca() { var la = g(); if (!la) return; t(la.opApagar(x.def.id)); G("Loteamento excluído do projeto."); }
function da(la) {
if (!Y()) return; var ma = g(); if (!ma) return; ba();
var na = { ops: s(), eixos: x.ctx.eixos, S: y(), passo: 40 }, oa;
if (la === "terra") oa = ma.opsTerraplenagemRuas(x.R, na); else if (la === "plato") oa = ma.opsPlataformas(x.R, na); else oa = ma.opsRede(la, x.R, na);
j(oa.ops).forEach(function (pa) { t(pa); });
G([oa.ops.length + " operação(ões) criada(s)." + (oa.criados != null ? " Corredores novos: " + oa.criados + " (já existiam " + oa.jaExistiam + ")." : "")].concat(j(oa.avisos)));
}
function ea(la, ma) {
var na = ma.getAttribute("data-v");
if (la === "aba") { x.aba = na; V(); }
else if (la === "ferr") O(na);
else if (la === "concluir") P();
else if (la === "desfazer") { x.rasc.pop(); V(); N(); }
else if (la === "enq") { I(); N(); }
else if (la === "divisa") Q();
else if (la === "gdigitada") R();
else if (la === "cursosmapa") S();
else if (la === "del") { x.def[ma.getAttribute("data-k")].splice(+ma.getAttribute("data-i"), 1); H(); }
else if (la === "rua") { if (ma.checked) { var oa = x.eixosLista.filter(function (pa) { return pa.id === na; })[0]; x.def.ruas.push({ eixoId: na, nome: oa ? oa.nome : "", secaoId: "", largura: null }); } else x.def.ruas = x.def.ruas.filter(function (pa) { return pa.eixoId !== na; }); H(); }
else if (la === "atipo") { x.areaTipo = ma.value; }
else if (la === "memorial") _(); else if (la === "pranchas") $(false); else if (la === "pranchasvg") $(true);
else if (la === "kml") aa("kml"); else if (la === "geojson") aa("geojson"); else if (la === "shp") aa("shp");
else if (la === "salvar") ba(); else if (la === "excluir") ca();
else if (la === "fx-terra") da("terra"); else if (la === "fx-plato") da("plato"); else if (la === "fx-dren") da("dren"); else if (la === "fx-esgoto") da("esgoto"); else if (la === "fx-agua") da("agua");
else if (la === "fechar") ja();
}
function fa() {
if (p("inf-lote-css")) return;
var la = c().createElement("style"); la.id = "inf-lote-css";
la.textContent =
"#inf-lote{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1380px,calc(100vw - 20px));height:min(840px,calc(100vh - 56px));background:#fff;color:#1c2733;border:1px solid #8aa88a;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
"#inf-lote .il-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#2c5d2a,#4f9a4a);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-lote .il-topo span{flex:1}#inf-lote .il-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
"#inf-lote .il-corpo{flex:1;display:flex;min-height:0}#inf-lote .il-esq{flex:1;display:flex;flex-direction:column;min-width:0}#inf-lote .il-dir{width:400px;border-left:1px solid #cfe0cf;display:flex;flex-direction:column;background:#f5faf5}" +
"#inf-lote .il-abas,#inf-lote .il-ferr{display:flex;gap:4px;padding:6px 8px;flex-wrap:wrap;border-bottom:1px solid #d6e4d6;background:#fbfdfb}" +
"#inf-lote .il-lado{flex:1;overflow:auto;padding:4px 12px 14px}#inf-lote .il-vista{flex:1;position:relative;min-height:0;overflow:hidden;background:#f7faf7}#inf-lote canvas{position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair}" +
"#inf-lote h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#2c5d2a}#inf-lote .il-n{color:#44614a;font-size:12px;margin:3px 0}" +
"#inf-lote .il-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #8fb08f;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#1c3a1f}#inf-lote .il-bt:hover{background:#e4f1e4}#inf-lote .il-bt.on,#inf-lote .il-bt.pri{background:#2c5d2a;color:#fff;border-color:#2c5d2a}" +
"#inf-lote .il-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-lote .il-l label{width:170px;flex:none;font-size:12px;color:#2f4f33}#inf-lote input[type=text],#inf-lote select,#inf-lote textarea{font:inherit;padding:2px 4px;border:1px solid #9bbd9b;border-radius:4px;background:#fff;color:#1c2733;box-sizing:border-box}" +
"#inf-lote .il-cx{border:1px solid #cfe0cf;background:#fff;border-radius:6px;padding:5px 8px;margin:5px 0}#inf-lote .il-av{background:#fdecea;border:1px solid #e5b4b4;color:#8a1c1c;padding:5px 8px;border-radius:6px;margin:4px 0;font-size:12px}#inf-lote .il-pe{color:#8a5a00;font-size:12px;margin:3px 0}#inf-lote .il-ok{background:#eaf6ea;border:1px solid #b7d6b3;color:#1e5a21;padding:5px 8px;border-radius:6px;margin:4px 0}" +
"#inf-lote .il-t{border-collapse:collapse;width:100%;font-size:12px}#inf-lote .il-t th,#inf-lote .il-t td{border:1px solid #d3e0d3;padding:2px 6px;text-align:left}#inf-lote .il-t tr.ruim td,#inf-lote .il-t td.ruim{background:#fdecea;color:#8a1c1c}#inf-lote .il-tab{max-height:260px;overflow:auto}" +
"#inf-lote .il-msg{border-top:1px solid #d6e4d6;padding:5px 12px;font-size:12px;color:#2f4f33;white-space:pre-wrap;min-height:18px;max-height:90px;overflow:auto}#inf-lote .il-coord{position:absolute;left:8px;bottom:6px;font-size:11px;color:#44614a;background:rgba(255,255,255,.85);padding:1px 6px;border-radius:4px}";
c().head.appendChild(la);
}
function ga() {
var la = c(); fa();
var ma = p("inf-lote"); if (ma) return ma;
ma = la.createElement("div"); ma.id = "inf-lote"; b = ma;
ma.innerHTML = "<div class='il-topo'><span>Loteamento — gleba, restrições, ruas, lotes, quadro de áreas e memorial</span><button class='il-x' data-il='fechar' title='Fechar'>&times;</button></div>" +
"<div class='il-corpo'><div class='il-esq'><div class='il-ferr' id='il-ferr'></div><div class='il-vista'><canvas id='il-cv'></canvas><div class='il-coord' id='il-coord'></div></div></div>" +
"<div class='il-dir'><div class='il-abas' id='il-abas'></div><div class='il-lado' id='il-lado'></div></div></div><div class='il-msg' id='il-msg'></div>";
la.body.appendChild(ma);
ma.addEventListener("click", function (pa) {
var qa = pa.target; if (qa && (qa.tagName === "SELECT" || qa.tagName === "OPTION" || qa.tagName === "CANVAS" || qa.tagName === "TEXTAREA" || (qa.tagName === "INPUT" && qa.type === "text"))) return;
while (qa && qa !== ma && !(qa.getAttribute && qa.getAttribute("data-il"))) qa = qa.parentNode;
if (qa && qa !== ma && qa.getAttribute) ea(qa.getAttribute("data-il"), qa);
});
ma.addEventListener("change", function (pa) {
var qa = pa.target; if (!qa || !qa.getAttribute) return;
if (qa.getAttribute("data-il") === "atipo") { x.areaTipo = qa.value; return; }
var ra = qa.getAttribute("data-ilc"); if (ra) { W(ra, qa.value, qa); H(); }
});
var na = ma.querySelector("#il-cv");
function oa(pa) { var qa = na.getBoundingClientRect(); return [pa.clientX - qa.left, pa.clientY - qa.top]; }
na.addEventListener("mousedown", function (pa) { if (pa.button !== 0) return; var qa = oa(pa); if (x.ferr === "nav" || pa.altKey) { x.arrasto = { x: qa[0], y: qa[1], cx: x.vista.cx, cz: x.vista.cz, mov: false }; na.style.cursor = "grabbing"; } });
d("mousemove", function (pa) {
if (!x.aberto || !p("il-cv")) return; var qa = p("il-cv").getBoundingClientRect(), ra = pa.clientX - qa.left, sa = pa.clientY - qa.top;
if (x.arrasto) { x.vista.cx = x.arrasto.cx - (ra - x.arrasto.x) / x.vista.esc; x.vista.cz = x.arrasto.cz - (sa - x.arrasto.y) / x.vista.esc; x.arrasto.mov = true; N(); }
else if (ra >= 0 && sa >= 0 && ra <= qa.width && sa <= qa.height) { x.mouse = K(ra, sa); if (x.rasc.length) N(); else { var ta = p("il-coord"); if (ta) ta.textContent = "x " + n(x.mouse[0], 1) + "  z " + n(x.mouse[1], 1); } }
});
d("mouseup", function () { if (x.arrasto) { x.arrasto = null; var pa = p("il-cv"); if (pa) pa.style.cursor = x.ferr === "nav" ? "grab" : "crosshair"; } });
na.addEventListener("click", function (pa) {
if (x.ferr === "nav") return; var qa = oa(pa), ra = K(qa[0], qa[1]); x.rasc.push({ x: ra[0], z: ra[1] }); V(); N();
});
na.addEventListener("dblclick", function () { if (x.rasc.length > 1) { x.rasc.pop(); P(); } });
na.addEventListener("contextmenu", function (pa) { pa.preventDefault(); if (x.rasc.length) { x.rasc.pop(); V(); N(); } });
na.addEventListener("wheel", function (pa) { pa.preventDefault(); var qa = oa(pa), ra = K(qa[0], qa[1]), sa = pa.deltaY < 0 ? 1.2 : 1 / 1.2; x.vista.esc = Math.min(Math.max(x.vista.esc * sa, 0.02), 400); var ta = K(qa[0], qa[1]); x.vista.cx += ra[0] - ta[0]; x.vista.cz += ra[1] - ta[1]; N(); });
ma.addEventListener("keydown", function (pa) { if (pa.key === "Escape" && x.rasc.length) { x.rasc = []; V(); N(); } else if (pa.key === "Enter" && x.rasc.length) P(); });
return ma;
}
function ha() {
var la = g(); if (!la) return; var ma = la.dasOps(s());
if (ma.length) { var na = ma[0], oa = w(); Object.keys(na).forEach(function (pa) { if (pa !== "op") oa[pa] = q(na[pa]); }); oa.municipio = oa.municipio || { base: "gleba" }; oa.declividade = oa.declividade || w().declividade; oa.parcelamento = oa.parcelamento || w().parcelamento; x.def = oa; }
}
function ia() {
if (b && a.InfJanela && a.InfJanela.destacada(b)) { try { b.ownerDocument.defaultView.focus(); } catch (la) {} return true; }
if (!e() || !f()) return false;
ha(); x.aberto = true; x.ajustou = false; ga(); p("inf-lote").style.display = "flex";
try { if (a.InfJanela) a.InfJanela.adotar(p("inf-lote"), { tipo: "inf-lote", aoFechar: ja, aoRedimensionar: function () { N(); } }); } catch (la) {}
F(); V(); a.setTimeout(function () { N(); if (x.def.gleba.length >= 3) { I(); N(); } }, 60); return true;
}
function ja() { if (a.InfJanela && b) a.InfJanela.voltar(b); x.aberto = false; var la = p("inf-lote"); if (la) la.style.display = "none"; }
var ka = {
VERSAO: 1, ativo: i, abrir: ia, fechar: ja, recalcular: F, _U: x, _acao: ea, _salvar: ba, _fluxo: da, _def: function (la) { x.def = la; x.ajustou = false; F(); V(); N(); },
registrar: function (la, ma) {
var na = a.BimRibbon; if (!i() || !na || !na.acrescentar || !la) return false; x.ui = ma;
na.acrescentar("massa-terreno", "Massa e terreno", "Loteamento", [
{ id: "inf-lote-abrir", rotulo: "Loteamento", icone: "planta", grande: true, dica: "Loteamento: a gleba (da divisa do terreno ou desenhada), as restrições descontadas com a lei citada (APP, faixa não edificável, declividade), as ruas dos seus eixos e seções-tipo, as quadras, os lotes por frente × profundidade (lote abaixo do mínimo fica vermelho, com o motivo), o quadro de áreas, memorial, pranchas, KML e Shapefile. Os percentuais do município não são presumidos: você informa." }
], "anotar");
la["inf-lote-abrir"] = function () { ia(); return true; };
return true;
}
};
a.InfLoteUI = ka;
if (typeof module !== "undefined" && module.exports) module.exports = ka;
})(typeof window !== "undefined" ? window : globalThis);
