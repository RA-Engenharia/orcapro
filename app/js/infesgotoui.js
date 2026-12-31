/*RA:f2b04f529ab0ec2e2a9fd1d146d2d794:3d43e021da1650c5e3539feb2d11ac3c*/
(function (a) {
"use strict";
var b = null;
function c() { return (b && b.ownerDocument) || a.document; }
function d(Ja, Ka) { if (a.InfJanela) a.InfJanela.ouvir("inf-esgoto", Ja, Ka); else a.addEventListener(Ja, Ka); }
function e() { return a.InfEsgoto || null; }
function f() { return a.InfEsgotoViz || null; }
function g() { return a.BIM || null; }
function h() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (Ja) { return false; } }
function i(Ja) { return Array.isArray(Ja) ? Ja : []; }
function j(Ja) { return Ja == null ? "" : String(Ja); }
function k(Ja) { return j(Ja).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function l(Ja) { return typeof Ja === "number" && isFinite(Ja); }
function m(Ja, Ka) { var La = Number(Ja); return Ja != null && Ja !== "" && isFinite(La) ? La.toFixed(Ka == null ? 2 : Ka).replace(".", ",") : "—"; }
function n(Ja) { var Ka = Number(String(Ja == null ? "" : Ja).replace(",", ".")); return isFinite(Ka) && String(Ja).trim() !== "" ? Ka : NaN; }
function o(Ja) { return c().getElementById(Ja); }
function p(Ja, Ka) { try { if (a.UI && a.UI.toast) a.UI.toast(Ja, Ka || "ok"); } catch (La) {} }
function q() { var Ja = g(), Ka = Ja && Ja.editarEstado ? Ja.editarEstado() : null; return Ka ? Ka.estado : null; }
function r(Ja) { return JSON.parse(JSON.stringify(Ja)); }
var s = ["tauMin", "yDmax", "declMin", "diamMin", "recobMin", "recobMinVia", "recobMinPasseio", "velMax", "kVc", "yDmaxVc", "alturaQueda"];
var t = ["perCapita", "perCapitaIni", "perCapitaFim", "retorno", "k1", "k2", "k2Ini", "k3", "infiltracao", "qMin", "perdaPV", "espParede"];
var u = ["distVert", "distHor", "distEixoMin"];
var v = {
aberto: false, id: "esgoto1", nome: "Rede de esgoto", m: null, res: null, modo: "lamina", ferr: "sel", de: null, sel: { no: null, trecho: null }, aba: "planta",
crit: { tauMin: "", yDmax: "", declMin: "", diamMin: "", recobMin: "", recobMinVia: "", recobMinPasseio: "", velMax: "", kVc: "", yDmaxVc: "", alturaQueda: "", degrauTabela: null, fonte: "" },
op: { perCapita: "", perCapitaIni: "", perCapitaFim: "", retorno: "", k1: "", k2: "", k2Ini: "", k3: "", infiltracao: "", qMin: "", perdaPV: "", espParede: "", concordancia: "" },
aud: { distVert: "", distHor: "", distEixoMin: "" },
material: "pvc", dn: "150", nManning: "", pop: "", densIni: "", densFim: "", folga: "0,6", berco: "", escoramentoAPartir: "", tipoEscoramento: "", profAgua: "",
dim: null, qto: null, interf: null, msg: [], cena: null, sujo: false, coletor: 0
};
function w() { var Ja = q(), Ka = a.BimTerreno; try { var La = Ja && Ja.terreno; if (La && i(La.topos).length && Ka && Ka.superficieDe) { var Ma = Ka.superficieDe(Ja, La.topos[0].id); return Ma && Ma.ok ? Ma : null; } } catch (Na) {} return null; }
function x() { var Ja = w(), Ka = a.BimTerreno; if (Ja && Ka && Ka.cota) return function (La, Ma) { var Na = Ka.cota(Ja, La, Ma); return Na == null || !isFinite(Na) ? null : Na; }; return null; }
function y() { var Ja = w(), Ka = Infinity, La = -Infinity, Ma = Infinity, Na = -Infinity; if (!Ja) return null; i(Ja.P).forEach(function (Oa) { if (Oa[0] < Ka) Ka = Oa[0]; if (Oa[0] > La) La = Oa[0]; if (Oa[1] < Ma) Ma = Oa[1]; if (Oa[1] > Na) Na = Oa[1]; }); return isFinite(Ka) ? [Ka, Ma, La, Na] : null; }
function z() {
var Ja = [], Ka = a.InfEixoUI, La = a.InfEixo;
try { if (Ka && Ka.lista && La && La.polilinha) Ka.lista().forEach(function (Ma) { if (Ma.A && Ma.A.ok) Ja.push(La.polilinha(Ma.A, 5).map(function (Na) { return { x: Na.x, z: Na.z }; })); }); } catch (Ma) {}
return Ja;
}
function A(Ja, Ka) { var La = x(); var Ma = La ? La(Ja, Ka) : null; return Ma == null ? 0 : Math.round(Ma * 100) / 100; }
function B(Ja, Ka) { var La = g(), Ma = []; try { Ma = La && La.editarOps ? La.editarOps() : []; } catch (Pa) {} var Na = {}, Oa = {}; i(Ma).forEach(function (Pa) { if (Pa.op === Ja && Pa.id != null) Na[Pa.id] = Pa; else if (Pa.op === Ka && Pa.alvo != null) Oa[Pa.alvo] = 1; }); return Object.keys(Na).filter(function (Pa) { return !Oa[Pa]; }).map(function (Pa) { return Na[Pa]; }); }
function C() { var Ja = B("infRede", "infRedeApagar"), Ka = Ja[Ja.length - 1]; if (!Ka || !Ka.modelo) return null; return { modelo: Ka.modelo, prof: Ka.prof }; }
function D() { return { nome: v.nome, nos: [], trechos: [], opcoes: {}, criterio: {} }; }
function E(Ja, Ka) { var La = Ka.length + 1; function Ma(Na) { return Ka.some(function (Oa) { return Oa.id === Na; }); } while (Ma(Ja + La)) La++; return Ja + La; }
function F(Ja) { return i(v.m.nos).filter(function (Ka) { return Ka.id === Ja; })[0] || null; }
function G(Ja) { return i(v.m.trechos).filter(function (Ka) { return Ka.id === Ja; })[0] || null; }
function H(Ja, Ka) { var La = Ka.x - Ja.x, Ma = Ka.z - Ja.z; return Math.sqrt(La * La + Ma * Ma); }
function I(Ja, Ka, La) {
var Ma = { id: E(La === "exutorio" ? "EX" : (La === "til" ? "TIL" : "PV"), v.m.nos), tipo: La, x: Math.round(Ja * 100) / 100, z: Math.round(Ka * 100) / 100, cota: A(Ja, Ka) };
v.m.nos.push(Ma); return Ma;
}
function J(Ja, Ka) {
if (Ja.id === Ka.id || i(v.m.trechos).some(function (Sa) { return (Sa.de === Ja.id && Sa.para === Ka.id) || (Sa.de === Ka.id && Sa.para === Ja.id); })) return null;
if (i(v.m.trechos).some(function (Sa) { return Sa.de === Ja.id; })) { ea("O PV " + Ja.id + " já tem um trecho de saída: a rede é ramificada (um só trecho sai de cada PV)."); return null; }
var La = Math.round(H(Ja, Ka) * 100) / 100, Ma = La > 0 ? (Ja.cota - Ka.cota) / La : 0;
var Na = { id: E("T", v.m.trechos), de: Ja.id, para: Ka.id, comp: La, diam: n(v.dn) || 150, material: v.material, decl: Math.max(0.005, Math.round(Ma * 1e5) / 1e5) };
var Oa = n(v.nManning); if (l(Oa) && Oa > 0) Na.n = Oa;
var Pa = n(v.pop); if (l(Pa)) { Na.popIni = Pa; Na.popFim = Pa; }
var Qa = n(v.densIni), Ra = n(v.densFim); if (l(Qa) && l(Ra) && !l(Pa)) { Na.densIni = Qa; Na.densFim = Ra; }
v.m.trechos.push(Na); return Na;
}
function K(Ja) { i(v.m.trechos).forEach(function (Ka) { if (Ka.de === Ja || Ka.para === Ja) { var La = F(Ka.de), Ma = F(Ka.para); if (La && Ma) Ka.comp = Math.round(H(La, Ma) * 100) / 100; } }); }
function L() {
if (v.sel.trecho) v.m.trechos = v.m.trechos.filter(function (Ka) { return Ka.id !== v.sel.trecho; });
else if (v.sel.no) { var Ja = v.sel.no; v.m.nos = v.m.nos.filter(function (Ka) { return Ka.id !== Ja; }); v.m.trechos = v.m.trechos.filter(function (Ka) { return Ka.de !== Ja && Ka.para !== Ja; }); }
v.sel = { no: null, trecho: null }; M();
}
function M() { v.res = null; v.dim = null; v.qto = null; v.interf = null; v.sujo = true; if (v.cena) Ea(true); }
function N(Ja, Ka) { var La = {}; Ka.forEach(function (Ma) { var Na = n(Ja[Ma]); if (l(Na)) La[Ma] = Na; }); return La; }
function O() { var Ja = N(v.crit, s); Ja.fonte = v.crit.fonte; if (v.crit.degrauTabela && typeof v.crit.degrauTabela === "object") Ja.degrauTabela = v.crit.degrauTabela; return Ja; }
function P() { var Ja = N(v.op, t); if (v.op.concordancia) Ja.concordancia = v.op.concordancia; return Ja; }
function Q() { v.m.opcoes = P(); v.m.criterio = O(); }
function R() {
var Ja = D(), Ka = 0, La = {}, Ma = x();
function Na(Pa, Qa, Ra, Sa, Ta) { var Ua = Ma ? A(Qa, Ra) : Ta; La[Pa] = { id: Pa, tipo: Sa || "pv", x: Qa, z: Ra, cota: Ua }; Ja.nos.push(La[Pa]); }
Na("PV1", 40, 40, "til", 100); Na("PV2", 40, 140, "pv", 99); Na("PV3", 140, 140, "pv", 98); Na("PV4", 240, 140, "pv", 97); Na("PV5", 240, 40, "til", 98); Na("PV6", 140, 240, "pv", 97); Na("PV7", 240, 240, "pv", 96); Na("EX1", 340, 140, "exutorio", 96);
function Oa(Pa, Qa, Ra) { var Sa = La[Pa], Ta = La[Qa]; Ja.trechos.push({ id: "T" + (++Ka), de: Pa, para: Qa, comp: Math.round(H(Sa, Ta) * 100) / 100, diam: 150, material: v.material, n: n(v.nManning) || null, decl: 0.01, popIni: Ra[0], popFim: Ra[1] }); }
Oa("PV1", "PV2", [60, 120]); Oa("PV2", "PV3", [60, 120]); Oa("PV3", "PV4", [60, 120]); Oa("PV4", "EX1", [40, 80]); Oa("PV5", "PV4", [60, 120]); Oa("PV6", "PV3", [50, 100]); Oa("PV7", "PV4", [50, 100]);
Ja.trechos.forEach(function (Pa) { if (Pa.n == null) delete Pa.n; });
return Ja;
}
function S() {
if (!v.m || !i(v.m.nos).length) { ea("Desenhe a rede (PVs e trechos, no sentido do escoamento) antes de calcular."); return false; }
Q(); var Ja;
try { Ja = e().calcular(r(v.m)); } catch (La) { ea("O cálculo falhou: " + La.message); return false; }
if (!Ja || !Ja.ok) { ea([Ja && Ja.motivo || "A rede não pôde ser calculada."].concat(i(Ja && Ja.pendencias))); return false; }
v.res = Ja; v.dim = null; v.qto = null; v.interf = null;
var Ka = []; if (Ja.foraCriterio.length) Ka.push("FORA DO CRITÉRIO: " + Ja.foraCriterio.join(", ")); i(Ja.avisos).forEach(function (La) { Ka.push(La); }); i(Ja.pendencias).forEach(function (La) { Ka.push("Pendência: " + La); });
ea(Ka.length ? Ka : ["Rede calculada: " + Ja.listaTrechos.length + " trecho(s), " + m(Ja.extensaoTotal, 1) + " m."]); Fa(); return true;
}
function T() {
if (!v.m) return false; Q(); var Ja = g();
var Ka = { op: "infEsgoto", id: v.id, nome: v.nome, modelo: r(v.m), material: v.material, dn: n(v.dn), nManning: n(v.nManning), folga: n(v.folga), berco: n(v.berco), profAgua: n(v.profAgua), aud: N(v.aud, u) };
try { if (Ja && Ja.instOp) { Ja.instOp(Ka); v.sujo = false; p("Rede de esgoto salva na obra."); return true; } } catch (La) { ea("Não foi possível salvar: " + La.message); return false; }
ea("O projeto não está aberto: a rede não foi salva na obra."); return false;
}
function U() {
var Ja = B("infEsgoto", "infEsgotoApagar"), Ka = Ja.filter(function (Na) { return Na.id === v.id; })[0] || Ja[Ja.length - 1]; if (!Ka || !Ka.modelo) return false;
v.id = Ka.id; v.nome = Ka.nome || v.nome; v.m = r(Ka.modelo); var La = v.m.criterio || {}, Ma = v.m.opcoes || {};
s.forEach(function (Na) { v.crit[Na] = La[Na] == null ? "" : String(La[Na]).replace(".", ","); }); v.crit.fonte = La.fonte || ""; v.crit.degrauTabela = La.degrauTabela || null;
t.forEach(function (Na) { v.op[Na] = Ma[Na] == null ? "" : String(Ma[Na]).replace(".", ","); }); v.op.concordancia = Ma.concordancia || "";
u.forEach(function (Na) { v.aud[Na] = Ka.aud && Ka.aud[Na] != null ? String(Ka.aud[Na]).replace(".", ",") : ""; });
if (Ka.material) v.material = Ka.material; if (l(Ka.dn)) v.dn = String(Ka.dn); if (l(Ka.nManning)) v.nManning = String(Ka.nManning).replace(".", ","); if (l(Ka.folga)) v.folga = String(Ka.folga).replace(".", ","); if (l(Ka.berco)) v.berco = String(Ka.berco).replace(".", ","); if (l(Ka.profAgua)) v.profAgua = String(Ka.profAgua).replace(".", ",");
return true;
}
function V(Ja, Ka, La) {
try { var Ma = new a.Blob([Ka], { type: La || "text/plain;charset=utf-8" }), Na = c().createElement("a"); Na.href = a.URL.createObjectURL(Ma); Na.download = Ja; c().body.appendChild(Na); Na.click(); a.setTimeout(function () { try { c().body.removeChild(Na); a.URL.revokeObjectURL(Na.href); } catch (Oa) {} }, 500); return true; } catch (Oa) { return false; }
}
function W() {
if (o("inf-esgoto-css")) return;
var Ja = c().createElement("style"); Ja.id = "inf-esgoto-css";
Ja.textContent =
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
c().head.appendChild(Ja);
}
function X() {
var Ja = c(); W();
var Ka = o("inf-esgoto"); if (Ka) return Ka;
Ka = Ja.createElement("div"); Ka.id = "inf-esgoto"; b = Ka;
Ka.innerHTML = "<div class='ie-topo'><span>Esgoto sanitário — rede coletora por gravidade</span><button class='ie-x' data-ie='fechar' title='Fechar'>&times;</button></div>" +
"<div class='ie-corpo'><div class='ie-esq' id='ie-esq'></div><div class='ie-dir'><div class='ie-abas' id='ie-abas'></div>" +
"<div class='ie-vista' id='ie-vista'><canvas class='ie-cv' id='ie-cv'></canvas><div class='ie-tab' id='ie-tab' style='display:none'></div><div class='ie-leg' id='ie-leg'></div></div>" +
"<div class='ie-msg' id='ie-msg'></div></div></div>";
Ja.body.appendChild(Ka);
Ka.addEventListener("click", function (Ma) {
var Na = Ma.target; if (Na && (Na.tagName === "SELECT" || Na.tagName === "INPUT" || Na.tagName === "OPTION" || Na.tagName === "CANVAS")) return;
while (Na && Na !== Ka && !(Na.getAttribute && Na.getAttribute("data-ie"))) Na = Na.parentNode;
if (Na && Na !== Ka && Na.getAttribute) sa(Na.getAttribute("data-ie"), Na);
});
Ka.addEventListener("change", function (Ma) { var Na = Ma.target; if (Na && Na.getAttribute && Na.getAttribute("data-iec")) fa(Na.getAttribute("data-iec"), Na); });
var La = o("ie-cv");
La.addEventListener("mousedown", function (Ma) { oa(Ma, "down"); }); La.addEventListener("mousemove", function (Ma) { oa(Ma, "move"); }); d("mouseup", function (Ma) { oa(Ma, "up"); });
d("resize", function () { if (v.aberto) ma(); });
return Ka;
}
function Y(Ja, Ka, La, Ma) { return "<div class='ie-l'><label title='" + k(Ma || "") + "'>" + k(Ja) + "</label><input type='text' data-iec='" + Ka + "' value='" + k(La) + "'></div>"; }
function Z(Ja, Ka, La, Ma) { return "<div class='ie-l'><label>" + k(Ja) + "</label><select data-iec='" + Ka + "'>" + Ma.map(function (Na) { return "<option value='" + k(Na[0]) + "'" + (String(La) === String(Na[0]) ? " selected" : "") + ">" + k(Na[1]) + "</option>"; }).join("") + "</select></div>"; }
function _() {
var Ja = o("ie-esq"); if (!Ja) return; var Ka = [], La = a.InfEsgotoTabelas, Ma = La && La.MATERIAIS ? La.MATERIAIS : [];
Ka.push("<h4>Desenhar (no sentido do escoamento)</h4>");
[["sel", "Selecionar"], ["pv", "PV"], ["til", "TIL"], ["exutorio", "Exutório"], ["tubo", "Trecho"]].forEach(function (Oa) { Ka.push("<button class='ie-bt" + (v.ferr === Oa[0] ? " on" : "") + "' data-ie='ferr' data-f='" + Oa[0] + "'>" + Oa[1] + "</button>"); });
Ka.push("<button class='ie-bt' data-ie='apagar'>Apagar seleção</button><button class='ie-bt' data-ie='cotas' title='Relê a cota do terreno de todos os PVs'>Cotas do terreno</button>");
Ka.push("<div class='ie-pend'>" + $() + "</div>");
Ka.push(Z("Material", "material", v.material, Ma.map(function (Oa) { return [Oa.id, Oa.nome]; }))); Ka.push(Y("DN do trecho (mm)", "dn", v.dn)); Ka.push(Y("n de Manning", "nManning", v.nManning, "Coeficiente de rugosidade do material: informe com a fonte (catálogo ou norma)"));
Ka.push(Y("Habitantes por trecho", "pop", v.pop, "Contribuição própria do trecho (mesmo valor no início e no fim de plano; ajuste na seleção)")); Ka.push(Y("Densidade início (hab/m)", "densIni", v.densIni)); Ka.push(Y("Densidade fim (hab/m)", "densFim", v.densFim));
Ka.push("<h4>Seleção</h4>"); Ka.push(aa());
Ka.push("<h4>Vazão e concordância (informe a fonte)</h4>");
Ka.push(Y("Per capita (L/hab.dia)", "o_perCapita", v.op.perCapita, "Valor unico para o inicio e o fim de plano (se os dois abaixo estiverem vazios)")); Ka.push(Y("Per capita inicial (opc.)", "o_perCapitaIni", v.op.perCapitaIni, "NBR 9649 A-2.5: consumo efetivo inicial; vazio = usa o per capita")); Ka.push(Y("Per capita final (opc.)", "o_perCapitaFim", v.op.perCapitaFim, "NBR 9649 A-2.5: consumo efetivo final; vazio = usa o per capita")); Ka.push(Y("Coef. de retorno", "o_retorno", v.op.retorno)); Ka.push(Y("K1", "o_k1", v.op.k1)); Ka.push(Y("K2", "o_k2", v.op.k2)); Ka.push(Y("K2 no início (opc.)", "o_k2Ini", v.op.k2Ini, "Se vazio, usa o K2")); Ka.push(Y("K3 (informativo)", "o_k3", v.op.k3, "Coeficiente da vazão mínima horária (NBR 9649 A-2.4): não entra no cálculo"));
Ka.push(Y("Infiltração (L/s.km)", "o_infiltracao", v.op.infiltracao)); Ka.push(Y("Vazão mínima (L/s)", "o_qMin", v.op.qMin)); Ka.push(Y("Perda mínima no PV (m)", "o_perdaPV", v.op.perdaPV, "Queda mínima de fundo atravessando o PV")); Ka.push(Y("Espessura da parede (m)", "o_espParede", v.op.espParede));
Ka.push(Z("Concordância dos PVs", "o_concordancia", v.op.concordancia, [["", "(informar)"], ["geratriz", "Geratriz inferior"], ["lamina", "Lâmina"], ["coroa", "Geratriz superior"]]));
Ka.push("<h4>Critérios (informe a fonte)</h4>");
Ka.push("<div class='ie-l'><button class='ie-bt' data-ie='preset' data-p='nbr9649' title='Preenche os campos com os valores da NBR 9649:1986 (itens 5.1.x e 5.2.x e Anexo A-8). Todos continuam editáveis. Valor conferido no texto da norma (exemplar de consulta, não licenciado à RA); conferir a edição vigente antes de assinar.'>Preencher com a NBR 9649:1986</button><button class='ie-bt' data-ie='preset' data-p='nbr14486' title='Troca a tensão trativa (0,6 Pa), o n (0,010) e o degrau pela tabela 2 da NBR 14486:2000 (PVC). Combine com o preset da NBR 9649. Valor conferido no texto da norma (exemplar de consulta, não licenciado à RA); conferir a edição vigente antes de assinar.'>Preencher com a NBR 14486:2000 (PVC)</button></div>");
Ka.push(Y("Tensão trativa mín. (Pa)", "c_tauMin", v.crit.tauMin)); Ka.push(Y("Lâmina máxima y/D", "c_yDmax", v.crit.yDmax)); Ka.push(Y("Declividade mín. (m/m)", "c_declMin", v.crit.declMin)); Ka.push(Y("Diâmetro mín. (mm)", "c_diamMin", v.crit.diamMin)); Ka.push(Y("Recobrimento mín. (m)", "c_recobMin", v.crit.recobMin, "Valor geral; os dois abaixo valem para trechos marcados 'via' ou 'passeio'")); Ka.push(Y("Recobrimento mín. na via (m)", "c_recobMinVia", v.crit.recobMinVia, "NBR 9649 5.2.8: 0,90 m no leito da via de tráfego")); Ka.push(Y("Recobrimento mín. no passeio (m)", "c_recobMinPasseio", v.crit.recobMinPasseio, "NBR 9649 5.2.8: 0,65 m no passeio"));
Ka.push(Y("Velocidade máx. (m/s)", "c_velMax", v.crit.velMax)); Ka.push(Y("Coef. veloc. crítica", "c_kVc", v.crit.kVc, "Vc = k raiz(g Rh)")); Ka.push(Y("y/D máx. se V > Vc", "c_yDmaxVc", v.crit.yDmaxVc)); Ka.push(Y("Degrau p/ tubo de queda (m)", "c_alturaQueda", v.crit.alturaQueda));
Ka.push("<div class='ie-l'><label>Fonte</label><input type='text' class='ie-w' data-iec='c_fonte' value='" + k(v.crit.fonte) + "' placeholder='NBR 9649, edição e item, ou concessionária'></div>");
var Na = a.InfEsgotoTabelas ? a.InfEsgotoTabelas.pendenciasCriterio(O(), P()) : []; Na.forEach(function (Oa) { Ka.push("<div class='ie-pend'>• " + k(Oa) + "</div>"); });
Ka.push("<h4>Vala, interferência e cena</h4>"); Ka.push(Y("Folga lateral total (m)", "folga", v.folga)); Ka.push(Y("Berço (m)", "berco", v.berco)); Ka.push(Y("Escorar a partir de (m)", "escoramentoAPartir", v.escoramentoAPartir, "Decisão do projetista. Vazio = 1,25 m (NBR 17015:2023 4.2.6.1; valor conferido no texto da norma, exemplar de consulta não licenciado à RA — conferir a edição vigente antes de assinar)")); Ka.push(Z("Tipo de escoramento (largura pela Tabela B.1)", "tipoEscoramento", v.tipoEscoramento, [["", "(largura = DN + folga)"], ["pontaletes", "Pontaletes"], ["continuo", "Contínuo e descontínuo"], ["especial", "Especial"], ["metalico", "Metálico-madeira"]]));
Ka.push(Y("Prof. da rede de água (m)", "profAgua", v.profAgua, "Geratriz inferior da rede de água em relação ao terreno (vazio = usa a da obra)")); Ka.push(Y("Afast. vertical mín. (m)", "a_distVert", v.aud.distVert)); Ka.push(Y("Afast. horizontal mín. (m)", "a_distHor", v.aud.distHor)); Ka.push(Y("Afast. mín. do eixo (m)", "a_distEixoMin", v.aud.distEixoMin));
Ka.push("<h4>Resultados e saídas</h4>");
Ka.push("<button class='ie-bt pri' data-ie='calcular'>Calcular</button><button class='ie-bt' data-ie='dimensionar'>Dimensionar</button><button class='ie-bt' data-ie='auditar'>Interferências</button><button class='ie-bt' data-ie='quant'>Quantitativos</button>");
Ka.push("<button class='ie-bt' data-ie='csv'>Planilha (CSV)</button><button class='ie-bt' data-ie='memorial'>Memorial</button><button class='ie-bt' data-ie='pranchas'>Pranchas (PDF)</button><button class='ie-bt' data-ie='cena3d'>Ver na cena 3D</button>");
Ka.push("<h4>Rede</h4><button class='ie-bt' data-ie='exemplo'>Carregar exemplo</button><button class='ie-bt' data-ie='limpar'>Nova rede</button><button class='ie-bt' data-ie='salvar'>Salvar na obra</button>");
Ja.innerHTML = Ka.join("");
}
function $() {
return { sel: "Clique num PV ou trecho para editar; arraste um PV para movê-lo.", pv: "Clique na planta para criar um PV (cota lida do terreno; fica sobre o eixo de rua se estiver perto).", til: "Clique na planta para um terminal de inspeção e limpeza (início de linha).", exutorio: "Clique na planta para o ponto de lançamento ou ligação à rede existente.",
tubo: v.de ? "Clique no PV de jusante (o escoamento vai do primeiro para o segundo)." : "Clique no PV de montante (ou num ponto livre: o PV é criado)." }[v.ferr] || "";
}
function aa() {
var Ja = [], Ka = v.sel.no ? F(v.sel.no) : null, La = v.sel.trecho ? G(v.sel.trecho) : null;
if (Ka) {
Ja.push("<div><b>" + k(Ka.id) + "</b> — " + k(Ka.tipo) + "</div>"); Ja.push(Y("Cota do terreno (m)", "s_cota", m(Ka.cota, 2)));
Ja.push(Y("Vazão concentrada (L/s)", "s_qConc", Ka.qConc == null ? "" : m(Ka.qConc, 2))); Ja.push(Y("Profundidade inicial (m)", "s_profInicial", Ka.profInicial == null ? "" : m(Ka.profInicial, 2), "Só PV de cabeceira; vazio = pelo recobrimento mínimo")); Ja.push(Y("Fundo de saída fixo (m)", "s_cotaFundoSaida", Ka.cotaFundoSaida == null ? "" : m(Ka.cotaFundoSaida, 3), "Fixa a cota do fundo (ex.: ligação em rede existente)"));
} else if (La) {
Ja.push("<div><b>" + k(La.id) + "</b> — " + k(La.de) + " &rarr; " + k(La.para) + "</div>"); Ja.push(Y("DN (mm)", "s_diam", m(La.diam, 0))); Ja.push(Y("Comprimento (m)", "s_comp", m(La.comp, 2))); Ja.push(Y("Declividade (m/m)", "s_decl", m(La.decl, 5))); Ja.push(Y("n de Manning", "s_n", La.n == null ? "" : m(La.n, 4)));
Ja.push(Y("Hab. início de plano", "s_popIni", La.popIni == null ? "" : m(La.popIni, 0))); Ja.push(Y("Hab. fim de plano", "s_popFim", La.popFim == null ? "" : m(La.popFim, 0)));
Ja.push(Z("Material", "s_material", La.material || "", [["", "(não informado)"]].concat((a.InfEsgotoTabelas ? a.InfEsgotoTabelas.MATERIAIS : []).map(function (Ma) { return [Ma.id, Ma.nome]; }))));
Ja.push(Z("Assentamento", "s_assentamento", La.assentamento || "", [["", "(recobrimento geral)"], ["via", "Leito da via de tráfego"], ["passeio", "Passeio"]]));
Ja.push("<div><label><input type='checkbox' data-iec='s_travado'" + (La.travado ? " checked" : "") + "> travar (o dimensionamento não muda)</label></div>");
} else Ja.push("<div class='ie-pend'>Nada selecionado.</div>");
return Ja.join("");
}
var ba = [["planta", "Planta"], ["pvs", "PVs"], ["trechos", "Planilha"], ["perfil", "Perfil"], ["dim", "Dimensionamento"], ["interf", "Interferências"], ["qto", "Quantitativos"]];
var ca = [["lamina", "Mapa: y/D"], ["tensao", "Mapa: tensão"], ["velocidade", "Mapa: velocidade"], ["profundidade", "Mapa: profundidade"]];
function da() {
var Ja = o("ie-abas"); if (!Ja) return;
Ja.innerHTML = ba.map(function (Ka) { return "<button class='ie-bt" + (v.aba === Ka[0] ? " on" : "") + "' data-ie='aba' data-a='" + Ka[0] + "'>" + Ka[1] + "</button>"; }).join("") + "<span style='flex:1'></span>" +
ca.map(function (Ka) { return "<button class='ie-bt" + (v.modo === Ka[0] ? " on" : "") + "' data-ie='modo' data-m='" + Ka[0] + "'>" + Ka[1] + "</button>"; }).join("");
}
function ea(Ja) { v.msg = Ja ? (Array.isArray(Ja) ? Ja : [Ja]) : []; var Ka = o("ie-msg"); if (Ka) Ka.textContent = v.msg.join("\n"); }
function fa(Ja, Ka) {
var La = Ka.type === "checkbox" ? Ka.checked : Ka.value;
if (Ja.indexOf("c_") === 0) { v.crit[Ja.slice(2)] = La; v.sujo = true; ia(); ma(); return; }
if (Ja.indexOf("o_") === 0) { v.op[Ja.slice(2)] = La; v.sujo = true; ha(); ia(); return; }
if (Ja.indexOf("a_") === 0) { v.aud[Ja.slice(2)] = La; v.sujo = true; return; }
if (Ja.indexOf("s_") === 0) { ja(Ja.slice(2), La); return; }
if (["material", "dn", "nManning", "pop", "densIni", "densFim", "folga", "berco", "escoramentoAPartir", "tipoEscoramento", "profAgua"].indexOf(Ja) >= 0) { v[Ja] = La; v.sujo = true; }
}
function ga(Ja) {
var Ka = a.InfEsgotoTabelas;
Object.keys(Ja.criterio).forEach(function (La) { if (La === "degrauTabela") v.crit.degrauTabela = JSON.parse(JSON.stringify(Ja.criterio[La])); else if (La === "fonte") { var Ma = String(v.crit.fonte || "").trim(); v.crit.fonte = Ma && Ma.indexOf(Ja.criterio.fonte) < 0 && !/^\s*$/.test(Ma) ? Ma + " | " + Ja.criterio.fonte : Ja.criterio.fonte; } else v.crit[La] = String(Ja.criterio[La]).replace(".", ","); });
Object.keys(Ja.opcoes || {}).forEach(function (La) { v.op[La] = String(Ja.opcoes[La]).replace(".", ","); });
if (Ja.nManning != null) v.nManning = String(Ja.nManning).replace(".", ",");
v.sujo = true; ha(); _(); p("Critérios preenchidos pela " + Ja.rotulo + " (editáveis). " + (Ja.notas && Ja.notas.length ? Ja.notas[Ja.notas.length - 1] : ""), "ok");
}
function ha() { v.res = null; v.dim = null; v.qto = null; v.interf = null; ma(); }
function ia() { var Ja = c().activeElement, Ka = Ja && Ja.getAttribute ? Ja.getAttribute("data-iec") : null; _(); if (Ka) { var La = c().querySelector("#ie-esq [data-iec='" + Ka + "']"); if (La && La.focus) La.focus(); } }
function ja(Ja, Ka) {
var La = v.sel.no ? F(v.sel.no) : null, Ma = v.sel.trecho ? G(v.sel.trecho) : null, Na = n(Ka), Oa = String(Ka).trim() === "";
if (La) {
if (Ja === "cota") { if (!l(Na)) { _(); return; } La.cota = Na; K(La.id); }
else if (Ja === "qConc" || Ja === "profInicial" || Ja === "cotaFundoSaida") { if (Oa) delete La[Ja]; else if (l(Na)) La[Ja] = Na; }
} else if (Ma) {
if (Ja === "material") { Ma.material = Ka; }
else if (Ja === "assentamento") { if (Ka === "via" || Ka === "passeio") Ma.assentamento = Ka; else delete Ma.assentamento; }
else if (Ja === "travado") { Ma.travado = !!Ka; }
else if (Ja === "popIni" || Ja === "popFim" || Ja === "n") { if (Oa) delete Ma[Ja]; else if (l(Na)) Ma[Ja] = Na; }
else if (l(Na)) { if (Ja === "diam") Ma.diam = Na; else if (Ja === "comp") Ma.comp = Na; else if (Ja === "decl") Ma.decl = Na; }
}
M(); Fa();
}
function ka() { var Ja = o("ie-cv"), Ka = Ja.getBoundingClientRect(), La = Math.max(200, Math.round(Ka.width)), Ma = Math.max(150, Math.round(Ka.height)); if (Ja.width !== La || Ja.height !== Ma) { Ja.width = La; Ja.height = Ma; } return [La, Ma]; }
function la() { var Ja = C(), Ka = []; if (!Ja) return Ka; var La = {}; i(Ja.modelo.nos).forEach(function (Ma) { La[Ma.id] = Ma; }); i(Ja.modelo.trechos).forEach(function (Ma) { if (Ma.tipo === "tubo" && La[Ma.de] && La[Ma.para]) Ka.push([{ x: La[Ma.de].x, z: La[Ma.de].z }, { x: La[Ma.para].x, z: La[Ma.para].z }]); }); return Ka; }
function ma() {
var Ja = o("ie-cv"), Ka = o("ie-tab"); if (!Ja) return;
var La = v.aba !== "planta"; Ja.style.display = La ? "none" : "block"; Ka.style.display = La ? "block" : "none"; o("ie-leg").style.display = v.aba === "planta" ? "block" : "none";
if (La) { qa(); return; }
var Ma = ka(), Na = Ja.getContext("2d"), Oa = f(); Na.clearRect(0, 0, Ma[0], Ma[1]); Na.fillStyle = "#f7f4ee"; Na.fillRect(0, 0, Ma[0], Ma[1]);
if (!v.m || (!i(v.m.nos).length && !y())) { Na.fillStyle = "#7a6648"; Na.font = "13px sans-serif"; Na.textAlign = "center"; Na.fillText("Escolha PV, TIL, Exutório e Trecho e clique aqui para desenhar a rede — ou carregue o exemplo.", Ma[0] / 2, Ma[1] / 2); na(); return; }
var Pa = Oa.vista(v.m, Ma[0], Ma[1], 44, y()); v.v = Pa;
Oa.desenharPlano(Na, v.m, v.res, Pa, { modo: v.modo, sel: v.sel, eixos: z(), pendente: v.mouse, de: v.de, aguas: la(), conflitos: v.interf ? v.interf.todos : [] });
na();
}
function na() {
var Ja = o("ie-leg"), Ka = f(); if (!Ja) return;
if (!v.res || !v.res.ok) { Ja.innerHTML = "<b>Sem resultado</b><div style='color:#7a6648'>Calcule a rede para ver o mapa de cores.</div>"; return; }
var La = Ka.legenda(v.res, v.modo, O()), Ma = Ka.MODOS[v.modo].dec;
Ja.innerHTML = "<b>" + k(La.titulo) + (La.un ? " (" + La.un + ")" : "") + "</b><div class='ie-rampa' style='background:linear-gradient(90deg," + La.stops.map(function (Na) { return Na.cor + " " + Math.round(Na.f * 100) + "%"; }).join(",") + ")'></div><div class='ie-rn'><span>" + m(La.min, Ma) + "</span><span>" + m((La.min + La.max) / 2, Ma) + "</span><span>" + m(La.max, Ma) + "</span></div>" +
La.marcas.map(function (Na) { return "<div>critério " + k(Na.rot) + "</div>"; }).join("") + "<div style='color:#a00000'>Vermelho: trecho fora do critério informado</div><div style='color:#1e64c8'>Azul tracejado: rede de água (se houver)</div>";
}
function oa(Ja, Ka) {
if (!v.aberto || !v.m || v.aba !== "planta") { if (Ka === "up") v.arr = null; return; }
var La = o("ie-cv"), Ma = La.getBoundingClientRect(), Na = Ja.clientX - Ma.left, Oa = Ja.clientY - Ma.top, Pa = f(), Qa = v.v;
if (Ka === "up") { if (v.arr) { var Ra = F(v.arr.id); if (Ra) { K(Ra.id); M(); Fa(); } v.arr = null; } return; }
if (Ja.target !== La && !v.arr) return;
if (!Qa) { Qa = Pa.vista(v.m, La.width, La.height, 44, y()); v.v = Qa; }
var Sa = Pa.capturar(v.m, Qa, Na, Oa, { raio: 12, eixos: z() });
if (Ka === "move") {
if (v.arr) { var Ta = F(v.arr.id); if (Ta) { Ta.x = Math.round(Sa.x * 100) / 100; Ta.z = Math.round(Sa.z * 100) / 100; Ta.cota = A(Ta.x, Ta.z) || Ta.cota; ma(); } }
else if (v.ferr === "tubo" && v.de) { v.mouse = { x: Sa.x, z: Sa.z }; ma(); }
return;
}
if (v.ferr === "sel") {
if (Sa.tipo === "no") { v.sel = { no: Sa.noId, trecho: null }; v.arr = { id: Sa.noId }; }
else { var Ua = Pa.trechoEm(v.m, Qa, Na, Oa, 8); v.sel = { no: null, trecho: Ua }; }
_(); ma();
} else if (v.ferr === "pv" || v.ferr === "til" || v.ferr === "exutorio") {
if (Sa.tipo === "no") { v.sel = { no: Sa.noId, trecho: null }; _(); ma(); return; }
var Va = I(Sa.x, Sa.z, v.ferr); v.sel = { no: Va.id, trecho: null }; M(); Fa();
} else if (v.ferr === "tubo") {
var Wa = Sa.tipo === "no" ? F(Sa.noId) : I(Sa.x, Sa.z, "pv");
if (!v.de) { v.de = Wa.id; v.mouse = null; M(); }
else { var Xa = F(v.de), Ya = J(Xa, Wa); v.de = Wa.id; v.mouse = null; if (Ya) v.sel = { no: null, trecho: Ya.id }; M(); }
Fa();
}
}
function pa(Ja, Ka, La) {
var Ma = ["<table class='ie-t'><tr>" + Ja.map(function (Na) { return "<th>" + k(Na) + "</th>"; }).join("") + "</tr>"];
Ka.forEach(function (Na, Oa) { Ma.push("<tr" + (La && La[Oa] ? " class='fora'" : "") + ">" + Na.map(function (Pa) { return "<td>" + k(Pa) + "</td>"; }).join("") + "</tr>"); });
Ma.push("</table>"); return Ma.join("");
}
function qa() {
var Ja = o("ie-tab"), Ka = [], La = v.res;
if (!v.m) { Ja.innerHTML = "<div class='ie-pend'>Sem rede.</div>"; return; }
function Ma() { return "<div class='ie-pend'>Calcule a rede para ver esta aba.</div>"; }
if (v.aba === "pvs") {
if (!La) Ka.push(Ma()); else {
Ka.push("<div style='margin-bottom:6px'>Cota do terreno, cota do fundo de saída e profundidade de cada PV; degraus na chegada (tubo de queda quando passa da altura informada).</div>");
Ka.push(pa(["PV", "Tipo", "CT (m)", "CF saída (m)", "Prof. (m)", "Origem do fundo", "Chegadas e degraus (m)"], La.listaNos.map(function (Wa) { return [Wa.id, Wa.tipo, m(Wa.cota, 3), m(Wa.cotaFundoSaida, 3), m(Wa.profundidade, 2), Wa.origem, Wa.degraus.map(function (Xa) { return Xa.trecho + ": " + m(Xa.altura, 2) + (Xa.tuboQueda ? " (tubo de queda)" : ""); }).join("; ")]; })));
}
} else if (v.aba === "trechos") {
if (!La) Ka.push(Ma()); else { var Na = e().planilha(La); Ka.push("<div style='margin-bottom:6px'>Planilha de cálculo (uma linha por trecho). Vermelho = fora do critério informado. CT = cota do terreno; CF = cota do fundo (geratriz inferior).</div>"); Ka.push(pa(Na.cab, Na.linhas, La.listaTrechos.map(function (Wa) { return Wa.fora; }))); }
} else if (v.aba === "perfil") {
if (!La) Ka.push(Ma()); else {
var Oa = e().coletores(La);
Ka.push("<div class='ie-l'><label>Coletor</label><select id='ie-col' data-iec='coletor'>" + Oa.map(function (Wa, Xa) { return "<option value='" + Xa + "'" + (Xa === v.coletor ? " selected" : "") + ">" + k(Wa.id + ": " + Wa.nos[0] + " até " + Wa.nos[Wa.nos.length - 1] + (Wa.ramalDe ? " (ramal do " + Wa.ramalDe + ")" : "")) + "</option>"; }).join("") + "</select></div>");
Ka.push("<canvas id='ie-cvp' width='1100' height='400' style='width:100%;max-width:1100px;border:1px solid #e2d3bd;background:#fff'></canvas>");
}
} else if (v.aba === "dim") {
var Pa = v.dim;
if (!Pa) Ka.push("<div class='ie-pend'>Informe os critérios e clique em Dimensionar. O programa só PROPÕE: nada muda na rede sem o botão Aplicar.</div>");
else if (!Pa.ok) { Ka.push("<div class='ie-pend'>" + k(Pa.motivo || "Não foi possível dimensionar.") + "</div>"); i(Pa.pendencias).forEach(function (Wa) { Ka.push("<div class='ie-pend'>• " + k(Wa) + "</div>"); }); }
else {
Ka.push("<div>" + (Pa.converge ? "<span class='ie-ok'>Os critérios informados foram atendidos com a série de diâmetros abaixo.</span>" : "<span style='color:#a00000'>Os critérios NÃO foram atendidos: ver os avisos e os trechos fora do critério (" + k(Pa.foraCriterio.join(", ")) + ").</span>") + "</div>");
Ka.push("<div style='margin:4px 0'>Série de diâmetros (editável, sem fonte de catálogo): " + k(i(Pa.serie).map(function (Wa) { return Wa.dn; }).join(", ")) + " mm. " + k(Pa.fonteSerie || "") + "</div>");
Ka.push(pa(["Trecho", "DN atual", "DN proposto", "Decl. atual", "Decl. proposta", "Motivo"], i(Pa.mudancas).map(function (Wa) { return [Wa.trecho, m(Wa.de.diam, 0), m(Wa.para.diam, 0), m(Wa.de.decl, 5), m(Wa.para.decl, 5), i(Wa.motivos).join("; ")]; })));
if (!i(Pa.mudancas).length) Ka.push("<div class='ie-ok'>Nenhuma troca necessária.</div>");
i(Pa.avisos).forEach(function (Wa) { Ka.push("<div class='ie-pend'>• " + k(Wa) + "</div>"); });
if (i(Pa.mudancas).length) Ka.push("<button class='ie-bt pri' data-ie='aplicar-dim'>Aplicar as trocas propostas</button>");
}
} else if (v.aba === "interf") {
var Qa = v.interf;
if (!Qa) Ka.push("<div class='ie-pend'>Clique em Interferências para cruzar o esgoto com a rede de água salva na obra e com o eixo das ruas. Os afastamentos mínimos são campos seus (com a fonte).</div>");
else {
Ka.push("<div>" + Qa.resumo.pares + " par(es) de tubos verificados, " + Qa.resumo.cruzamentos + " cruzamento(s), <b>" + Qa.resumo.conflitos + " conflito(s)</b>" + (Qa.resumo.colisoes ? " (" + Qa.resumo.colisoes + " colisão)" : "") + ".</div>");
if (Qa.semAgua) Ka.push("<div class='ie-pend'>Não há rede de água salva na obra (ou falta a profundidade dela): o cruzamento com a água não foi feito.</div>");
Ka.push(pa(["Tipo", "Esgoto", "Outro", "Local (x; z)", "Folga vertical (m)", "Afast. horizontal (m)", "Situação"], Qa.todos.map(function (Wa) { return [Wa.tipo, Wa.a, Wa.b, Wa.x == null ? "—" : m(Wa.x, 2) + "; " + m(Wa.z, 2), Wa.vertical == null ? "—" : m(Wa.vertical, 3), Wa.horizontal == null ? "—" : m(Wa.horizontal, 3), Wa.conflito ? "CONFLITO" : "ok"]; }), Qa.todos.map(function (Wa) { return Wa.conflito; })));
i(Qa.eixo).forEach(function (Wa) { Ka.push("<div>Eixo " + k(Wa.eixo) + ": " + k(Wa.tubo) + " a " + m(Wa.min, 2) + " a " + m(Wa.max, 2) + " m, lado " + k(Wa.lado) + (Wa.conflito ? " — CONFLITO" : "") + "</div>"); });
i(Qa.pendencias).forEach(function (Wa) { Ka.push("<div class='ie-pend'>• " + k(Wa) + "</div>"); });
}
} else if (v.aba === "qto") {
var Ra = v.qto;
if (!Ra) Ka.push("<div class='ie-pend'>Clique em Quantitativos para levantar tubos, PVs por faixa de profundidade, vala, escoramento, reaterro e pavimento a recompor a partir do traçado calculado.</div>");
else if (!i(Ra.itens).length) { Ka.push("<div class='ie-pend'>Não há itens.</div>"); i(Ra.pendencias).forEach(function (Wa) { Ka.push("<div class='ie-pend'>• " + k(Wa) + "</div>"); }); }
else {
Ka.push(pa(["Chave", "Descrição", "Un", "Quantidade", "Situação", "Código"], Ra.itens.map(function (Wa) { return [Wa.chave, Wa.descricao, Wa.un, m(Wa.qtd, 2), Wa.status || "PENDENTE", Wa.codigo || "—"]; })));
i(Ra.pendencias).forEach(function (Wa) { Ka.push("<div class='ie-pend'>• " + k(Wa) + "</div>"); });
Ka.push("<div class='ie-pend'>Código de composição só aparece com UM candidato na base carregada; com zero ou mais de um, a linha fica PENDENTE com a quantidade. O escoramento é decisão do projetista.</div>");
}
}
Ja.innerHTML = Ka.join("");
if (v.aba === "perfil" && La) {
var Sa = e().coletores(La), Ta = Sa[Math.min(v.coletor, Sa.length - 1)], Ua = o("ie-cvp"), Va = o("ie-col");
if (Va) Va.addEventListener("change", function () { v.coletor = Number(Va.value); qa(); });
if (Ta && Ua) f().desenharPerfil(Ua.getContext("2d"), Ua.width, Ua.height, e().perfil(La, Ta, x(), 2), "Perfil do coletor " + Ta.id + " — terreno, fundo e topo do tubo, cotas dos PVs");
}
}
function ra() {
var Ja = q(); Q();
return { nome: v.nome, modelo: v.m, res: v.res, criterio: O(), opcoes: P(), terreno: x(), S: w(), qto: v.qto, dim: v.dim, interf: v.interf, obra: Ja && Ja.obra ? Ja.obra : null, folga: n(v.folga), berco: n(v.berco) };
}
function sa(Ja, Ka) {
if (Ja === "fechar") Ha();
else if (Ja === "ferr") { v.ferr = Ka.getAttribute("data-f"); v.de = null; v.mouse = null; _(); ma(); }
else if (Ja === "aba") { v.aba = Ka.getAttribute("data-a"); da(); ma(); }
else if (Ja === "modo") { v.modo = Ka.getAttribute("data-m"); da(); ma(); if (v.cena) v.cena.atualizar(v.modo, O()); }
else if (Ja === "apagar") { L(); Fa(); }
else if (Ja === "cotas") { i(v.m && v.m.nos).forEach(function (Na) { Na.cota = A(Na.x, Na.z) || Na.cota; }); i(v.m && v.m.nos).forEach(function (Na) { K(Na.id); }); M(); ea("Cotas dos PVs relidas da superfície do terreno" + (x() ? "." : " (não há superfície no projeto: cotas mantidas).")); Fa(); }
else if (Ja === "preset") { var La = a.InfEsgotoTabelas, Ma = La && La.preset(Ka.getAttribute("data-p")); if (!Ma) return; ga(Ma); }
else if (Ja === "calcular") S();
else if (Ja === "dimensionar") ta();
else if (Ja === "aplicar-dim") ua();
else if (Ja === "auditar") va();
else if (Ja === "quant") xa();
else if (Ja === "csv") { if (!v.res && !S()) return; V((v.nome || "esgoto") + "-planilha.csv", e().csv(v.res), "text/csv;charset=utf-8"); p("Planilha de cálculo baixada (CSV)."); }
else if (Ja === "memorial") ya();
else if (Ja === "pranchas") za();
else if (Ja === "cena3d") { if (v.cena) Ea(); else Da(); }
else if (Ja === "exemplo") { v.m = R(); v.nome = "Rede de exemplo"; v.sel = { no: null, trecho: null }; M(); ea(["Exemplo carregado: 8 PVs e 7 trechos em grade, com população de exemplo (não é de norma nem de concessionária).", "Informe o n de Manning, os coeficientes e os critérios, calcule e dimensione."]); Fa(); }
else if (Ja === "limpar") { v.m = D(); v.sel = { no: null, trecho: null }; v.de = null; M(); ea("Rede nova."); Fa(); }
else if (Ja === "salvar") T();
}
function ta() {
var Ja = a.InfEsgotoDim; if (!Ja) { ea("O módulo de dimensionamento não carregou."); return; }
Q(); v.dim = Ja.dimensionar(r(v.m), O(), {}); v.aba = "dim"; da(); ma();
ea(v.dim.ok ? "Proposta pronta: confira a aba Dimensionamento e aplique se concordar." : (v.dim.motivo || "Sem proposta."));
}
function ua() {
var Ja = v.dim; if (!Ja || !Ja.ok) return;
i(Ja.mudancas).forEach(function (Ka) { var La = G(Ka.trecho); if (La) { La.diam = Ka.para.diam; La.decl = Ka.para.decl; } });
M(); ea("Trocas aplicadas. Calculando a rede com os novos diâmetros e declividades."); v.aba = "planta"; da(); S();
}
function va() {
var Ja = a.InfEsgotoAud; if (!Ja) { ea("O módulo do auditor não carregou."); return; }
if (!v.res && !S()) return;
var Ka = C(), La = n(v.profAgua), Ma = l(La) ? La : (Ka ? Ka.prof : NaN), Na = n(v.op.espParede) || 0, Oa = Ja.tubulacoesEsgoto(v.res, v.m.nos, { espParede: Na }), Pa = Ka && l(Number(Ma)) ? Ja.tubulacoesAgua(Ka.modelo, Number(Ma), {}) : [];
var Qa = z().map(function (Sa, Ta) { return { id: "E" + (Ta + 1), pol: Sa }; });
var Ra = Ja.auditar(Oa, Pa, N(v.aud, u), { eixos: Qa }); Ra.semAgua = !Pa.length; v.interf = Ra; v.aba = "interf"; da(); ma();
ea([Ra.resumo.conflitos + " conflito(s) em " + Ra.resumo.pares + " par(es) de tubos."].concat(i(Ra.pendencias)));
}
function wa() { var Ja = a.Analitico; if (!Ja || !Ja.carregado || !Ja._porCodigo) return null; return Object.keys(Ja._porCodigo).map(function (Ka) { return Ja._porCodigo[Ka]; }); }
function xa() {
var Ja = a.InfEsgotoQto; if (!Ja) { ea("O módulo de quantitativos não carregou."); return; }
if (!v.res && !S()) return;
var Ka = Ja.quantitativos(v.res, v.m.nos, { terreno: x(), folga: n(v.folga), berco: n(v.berco), escoramentoAPartir: n(v.escoramentoAPartir), tipoEscoramento: v.tipoEscoramento || null, espParede: n(v.op.espParede) || 0 });
var La = wa(); if (Ka && i(Ka.itens).length && La && Ja.candidatar) Ja.candidatar(Ka.itens, La);
else if (Ka) Ka.pendencias = i(Ka.pendencias).concat(["Base de composições não carregada: todas as linhas ficam PENDENTES, com a quantidade."]);
v.qto = Ka; v.aba = "qto"; da(); ma(); ea(Ka && i(Ka.itens).length ? i(Ka.itens).length + " item(ns) levantados do traçado." : "Sem itens.");
}
function ya() {
if (!v.res && !S()) return; var Ja = a.InfEsgotoMemorial; if (!Ja) { ea("O módulo do memorial não carregou."); return; }
if (!v.qto) xa();
var Ka = ra(), La = Ja.gerar(Ka, { obra: Ka.obra || {} });
if (!La.ok) { ea(La.motivo || "Memorial não gerado."); return; }
try { var Ma = a.open("", "_blank"); if (Ma) { Ma.document.write(La.html); Ma.document.close(); } else V("memorial-esgoto.html", La.html, "text/html;charset=utf-8"); } catch (Na) { V("memorial-esgoto.html", La.html, "text/html;charset=utf-8"); }
ea(["Memorial gerado."].concat(i(La.pendencias).map(function (Na) { return "Pendência: " + Na; })));
}
function za() {
if (!v.res && !S()) return; var Ja = a.InfEsgotoPranchas, Ka = a.SvgPdf; if (!Ja) { ea("O módulo das pranchas não carregou."); return; }
if (!v.qto) xa();
var La = ra(), Ma = q(), Na = Ja.gerar(La, { obra: Ma && Ma.obra && Ma.obra.nome ? Ma.obra.nome : "", empresa: "RA Engenharia" });
if (!Na.ok) { ea(i(Na.avisos).length ? Na.avisos : "Pranchas não geradas."); return; }
if (!Ka) { ea("O gerador de PDF não carregou."); return; }
V("pranchas-esgoto.pdf", Ka.pdf(Na.folhas.map(function (Oa) { return Oa.svg; }), { titulo: "Rede de esgoto" }), "application/pdf"); ea(["Pranchas geradas: " + Na.folhas.length + " folha(s)."].concat(i(Na.avisos)));
}
function Aa() {
var Ja = o("inf-esgoto-cena");
if (!Ja) {
Ja = c().createElement("div"); Ja.id = "inf-esgoto-cena"; c().body.appendChild(Ja);
Ja.addEventListener("click", function (Ka) { var La = Ka.target; while (La && La !== Ja && !(La.getAttribute && La.getAttribute("data-ie3"))) La = La.parentNode; if (La && La !== Ja) Ca(La.getAttribute("data-ie3")); });
}
return Ja;
}
function Ba() {
var Ja = Aa(), Ka = v.res ? f().legenda(v.res, v.modo, O()) : null, La = f().MODOS[v.modo].dec;
Ja.innerHTML = "<b>Esgoto na cena 3D</b><button data-ie3='modo'>" + k(ca.filter(function (Ma) { return Ma[0] === v.modo; })[0][1]) + "</button><button data-ie3='raiox' title='Mostra o tubo enterrado por dentro do terreno'>Raio-X: " + (v.raioX !== false ? "ligado" : "desligado") + "</button>" +
(Ka ? "<span>" + m(Ka.min, La) + " <span style='display:inline-block;width:120px;height:9px;vertical-align:middle;border:1px solid #888;background:linear-gradient(90deg," + Ka.stops.map(function (Ma) { return Ma.cor + " " + Math.round(Ma.f * 100) + "%"; }).join(",") + ")'></span> " + m(Ka.max, La) + "</span>" : "") + (a.InfCenaSolidos ? a.InfCenaSolidos.botoesHtml("ie3", v) : "") + "<button data-ie3='janela'>Voltar à janela</button><button data-ie3='desligar'>Desligar</button>";
}
function Ca(Ja) {
if (a.InfCenaSolidos && a.InfCenaSolidos.acaoUI(Ja, v, { religar: function () { Ea(true); Da(); }, redesenhar: Ba, trecho: function () { return v.sel && v.sel.trecho != null ? v.sel.trecho : (v.res && v.res.listaTrechos[0] ? v.res.listaTrechos[0].id : null); }, terreno: x, msg: ea })) return;
if (Ja === "modo") { var Ka = ca.map(function (Ma) { return Ma[0]; }).indexOf(v.modo); v.modo = ca[(Ka + 1) % ca.length][0]; Ba(); if (v.cena) v.cena.atualizar(v.modo, O()); }
else if (Ja === "raiox") { v.raioX = v.raioX === false; if (v.cena) v.cena.raioX(v.raioX); Ba(); }
else if (Ja === "janela") { Ea(true); var La = o("inf-esgoto"); if (La) La.style.display = "flex"; v.aberto = true; Fa(); }
else if (Ja === "desligar") Ea();
}
function Da() { if (a.InfJanela) a.InfJanela.voltar(b);
var Ja = g(), Ka = Ja && Ja.cenaApresentacao ? Ja.cenaApresentacao() : null;
if (!v.res && !S()) return false;
if (!Ka) { ea("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
var La = f().cena3d(Ka, v.m, v.res, { exag: 6, raioX: v.raioX !== false, esquematico: v.esquematico === true, criarPV: a.InfFamilias && a.InfFamilias.criarPV ? a.InfFamilias.criarPV : null }); if (!La.ok) { ea(La.motivo); return false; }
v.cena = La; La.atualizar(v.modo, O()); try { if (Ja.desenharSempre) Ja.desenharSempre(true); } catch (Na) {}
var Ma = o("inf-esgoto"); if (Ma) Ma.style.display = "none"; Ba(); Aa().style.display = "flex"; return true;
}
function Ea(Ja) {
var Ka = o("inf-esgoto-cena"); if (Ka) Ka.style.display = "none";
if (v.cena) { try { v.cena.destruir(); } catch (Na) {} v.cena = null; try { var La = g(); if (La && La.desenharSempre) La.desenharSempre(false); } catch (Na) {} }
if (!Ja) { v.aberto = true; var Ma = o("inf-esgoto"); if (Ma) { Ma.style.display = "flex"; Fa(); } }
}
function Fa() { if (!v.aberto) return; X(); _(); da(); ma(); var Ja = o("ie-msg"); if (Ja) Ja.textContent = v.msg.join("\n"); }
function Ga() {
if (b && a.InfJanela && a.InfJanela.destacada(b)) { try { b.ownerDocument.defaultView.focus(); } catch (Ja) {} return true; }
if (!c() || !e() || !f()) return false;
if (!v.m) { if (!U()) v.m = D(); }
v.aberto = true; X(); o("inf-esgoto").style.display = "flex";
try { if (a.InfJanela) a.InfJanela.adotar(o("inf-esgoto"), { tipo: "inf-esgoto", aoFechar: Ha, aoRedimensionar: ma }); } catch (Ja) {}
Fa(); a.setTimeout(Fa, 60); return true;
}
function Ha() { if (a.InfJanela) a.InfJanela.voltar(b); if (v.sujo && v.m && i(v.m.nos).length) { try { T(); } catch (Ka) {} } Ea(true); v.aberto = false; var Ja = o("inf-esgoto"); if (Ja) Ja.style.display = "none"; }
var Ia = {
ativo: h, abrir: Ga, fechar: Ha, atualizar: Fa, calcular: S, _U: v, _dados: ra, _terreno: x, _exemplo: R, _acao: sa, _salvar: T, _carregar: U,
carregarModelo: function (Ja, Ka) { v.m = r(Ja); v.nome = Ka || v.nome; var La = v.m.criterio || {}, Ma = v.m.opcoes || {}; s.forEach(function (Na) { v.crit[Na] = La[Na] == null ? "" : String(La[Na]).replace(".", ","); }); v.crit.fonte = La.fonte || ""; v.crit.degrauTabela = La.degrauTabela || null; t.forEach(function (Na) { v.op[Na] = Ma[Na] == null ? "" : String(Ma[Na]).replace(".", ","); }); v.op.concordancia = Ma.concordancia || ""; M(); Fa(); return true; },
configurar: function (Ja) { Object.keys(Ja || {}).forEach(function (Ka) { if (Ka === "crit" || Ka === "op" || Ka === "aud") Object.keys(Ja[Ka]).forEach(function (La) { v[Ka][La] = String(Ja[Ka][La]); }); else v[Ka] = Ja[Ka]; }); v.sujo = true; Fa(); },
aba: function (Ja) { v.aba = Ja; da(); ma(); }, modo: function (Ja) { v.modo = Ja; da(); ma(); }, cena3d: function (Ja) { return Ja === false ? (Ea(), true) : Da(); },
registrar: function (Ja) {
var Ka = a.BimRibbon;
if (!h() || !Ka || !e() || !Ja) return false;
Ka.acrescentar("massa-terreno", "Massa e terreno", "Esgoto", [
{ id: "inf-esgoto-abrir", rotulo: "Rede de\nesgoto", icone: "planta", grande: true, dica: "Desenhe a rede coletora de esgoto por gravidade (PVs, TILs e trechos, no sentido do escoamento) sobre o terreno, calcule a lâmina, a velocidade e a tensão trativa de cada trecho com os critérios que você informar, veja o mapa na planta e na cena 3D, dimensione declividade e diâmetro, audite as interferências com a rede de água, levante os quantitativos e gere planilha, memorial, perfis e pranchas." }
], "anotar");
Ja["inf-esgoto-abrir"] = function () { Ga(); return true; };
return true;
}
};
a.InfEsgotoUI = Ia;
if (typeof module !== "undefined" && module.exports) module.exports = Ia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
