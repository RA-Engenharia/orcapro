/*RA:fcc880f6bc061ee3ebc905e194920e9c:d3fa4c1a568e135b8dbe826b808162b3*/
(function (a) {
"use strict";
var b = null;
function c() { return (b && b.ownerDocument) || a.document; }
function d(Ga, Ha) { if (a.InfJanela) a.InfJanela.ouvir("inf-rede", Ga, Ha); else a.addEventListener(Ga, Ha); }
function e() { return a.InfRede || null; }
function f() { return a.InfRedeViz || null; }
function g() { return a.BIM || null; }
function h() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (Ga) { return false; } }
function i(Ga) { return Array.isArray(Ga) ? Ga : []; }
function j(Ga) { return Ga == null ? "" : String(Ga); }
function k(Ga) { return j(Ga).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function l(Ga) { return typeof Ga === "number" && isFinite(Ga); }
function m(Ga, Ha) { var Ia = Number(Ga); return Ga != null && isFinite(Ia) ? Ia.toFixed(Ha == null ? 2 : Ha).replace(".", ",") : "—"; }
function n(Ga) { var Ha = Number(String(Ga == null ? "" : Ga).replace(",", ".")); return isFinite(Ha) && String(Ga).trim() !== "" ? Ha : NaN; }
function o(Ga) { return c().getElementById(Ga); }
function p(Ga, Ha) { try { if (a.UI && a.UI.toast) a.UI.toast(Ga, Ha || "ok"); } catch (Ia) {} }
function q() { var Ga = g(), Ha = Ga && Ga.editarEstado ? Ga.editarEstado() : null; return Ha ? Ha.estado : null; }
function r(Ga) { return JSON.parse(JSON.stringify(Ga)); }
var s = {
aberto: false, id: "rede1", nome: "Rede de água", m: null, sim: null, k: 0, modo: "pressao", ferr: "sel", de: null, sel: { no: null, trecho: null }, aba: "planta",
crit: { pMin: "", pMax: "", velMin: "", velMax: "", diamMin: "", jMax: "", k3: "", fonte: "" }, prof: "1,2", largura: "0,6", escoramentoAPartir: "", tipoEscoramento: "", formula: "HW", duracao: "24", material: "plastico", dn: "100", demandaNo: "0,5", altRes: "20",
dim: null, qto: null, msg: [], tocando: false, cena: null, ult: null, sujo: false, pend: null
};
var t = [50, 75, 100, 150, 200, 250, 300];
function u() {
var Ga = q(), Ha = a.BimTerreno, Ia = null;
try { var Ja = Ga && Ga.terreno; if (Ja && i(Ja.topos).length && Ha && Ha.superficieDe) Ia = Ha.superficieDe(Ga, Ja.topos[0].id); } catch (Ka) { Ia = null; }
if (Ia && Ia.ok && Ha.cota) return function (Ka, La) { var Ma = Ha.cota(Ia, Ka, La); return Ma == null || !isFinite(Ma) ? null : Ma; };
return null;
}
function v() { var Ga = q(), Ha = a.BimTerreno; try { var Ia = Ga && Ga.terreno; if (Ia && i(Ia.topos).length && Ha && Ha.superficieDe) { var Ja = Ha.superficieDe(Ga, Ia.topos[0].id); return Ja && Ja.ok ? Ja : null; } } catch (Ka) {} return null; }
function w() { var Ga = v(), Ha = Infinity, Ia = -Infinity, Ja = Infinity, Ka = -Infinity; if (!Ga) return null; i(Ga.P).forEach(function (La) { if (La[0] < Ha) Ha = La[0]; if (La[0] > Ia) Ia = La[0]; if (La[1] < Ja) Ja = La[1]; if (La[1] > Ka) Ka = La[1]; }); return isFinite(Ha) ? [Ha, Ja, Ia, Ka] : null; }
function x() {
var Ga = [], Ha = a.InfEixoUI, Ia = a.InfEixo;
try { if (Ha && Ha.lista && Ia && Ia.polilinha) Ha.lista().forEach(function (Ja) { if (Ja.A && Ja.A.ok) Ga.push(Ia.polilinha(Ja.A, 5).map(function (Ka) { return { x: Ka.x, z: Ka.z }; })); }); } catch (Ja) {}
return Ga;
}
function y(Ga, Ha) { var Ia = u(); var Ja = Ia ? Ia(Ga, Ha) : null; return Ja == null ? 0 : Math.round(Ja * 100) / 100; }
function z() {
return { nome: s.nome, nos: [], trechos: [], padroes: [], curvas: [], controles: [], opcoes: { formula: s.formula, viscosidade: 1.0219e-6, duracao: 0, passoHid: 1, passoPadrao: 1, passoRel: 1, padraoPadrao: "", multDemanda: 1 } };
}
function A(Ga, Ha) { var Ia = Ha.length + 1; function Ja(Ka) { return Ha.some(function (La) { return La.id === Ka; }); } while (Ja(Ga + Ia)) Ia++; return Ga + Ia; }
function B(Ga) { return i(s.m.nos).filter(function (Ha) { return Ha.id === Ga; })[0] || null; }
function C(Ga) { return i(s.m.trechos).filter(function (Ha) { return Ha.id === Ga; })[0] || null; }
function D(Ga) { var Ha = a.InfRedeTabelas, Ia = Ha && Ha.rugosidadeSugerida ? Ha.rugosidadeSugerida(Ga, s.formula) : null; return Ia && l(Ia.valor) ? Ia.valor : 140; }
function E(Ga, Ha) { var Ia = Ha.x - Ga.x, Ja = Ha.z - Ga.z, Ka = (Ha.cota || 0) - (Ga.cota || 0); return Math.round(Math.sqrt(Ia * Ia + Ja * Ja + Ka * Ka) * 100) / 100; }
function F(Ga, Ha, Ia) {
var Ja = y(Ga, Ha), Ka = { id: A(Ia === "juncao" ? "N" : "R", s.m.nos), tipo: Ia, x: Math.round(Ga * 100) / 100, z: Math.round(Ha * 100) / 100, cota: Ja };
if (Ia === "juncao") Ka.demanda = n(s.demandaNo) >= 0 ? n(s.demandaNo) : 0;
else Ka.carga = Math.round((Ja + (n(s.altRes) || 0)) * 100) / 100;
s.m.nos.push(Ka); return Ka;
}
function G(Ga, Ha) {
if (Ga.id === Ha.id || i(s.m.trechos).some(function (Ja) { return (Ja.de === Ga.id && Ja.para === Ha.id) || (Ja.de === Ha.id && Ja.para === Ga.id); })) return null;
var Ia = { id: A("T", s.m.trechos), tipo: "tubo", de: Ga.id, para: Ha.id, comp: E(Ga, Ha), diam: n(s.dn) || 100, rug: D(s.material), kLocal: 0, material: s.material };
s.m.trechos.push(Ia); return Ia;
}
function H(Ga) { i(s.m.trechos).forEach(function (Ha) { if (Ha.tipo === "tubo" && (Ha.de === Ga || Ha.para === Ga)) { var Ia = B(Ha.de), Ja = B(Ha.para); if (Ia && Ja) Ha.comp = E(Ia, Ja); } }); }
function I() {
if (s.sel.trecho) { s.m.trechos = s.m.trechos.filter(function (Ha) { return Ha.id !== s.sel.trecho; }); }
else if (s.sel.no) { var Ga = s.sel.no; s.m.nos = s.m.nos.filter(function (Ha) { return Ha.id !== Ga; }); s.m.trechos = s.m.trechos.filter(function (Ha) { return Ha.de !== Ga && Ha.para !== Ga; }); }
s.sel = { no: null, trecho: null }; J();
}
function J() { s.sim = null; s.dim = null; s.qto = null; s.sujo = true; if (s.cena) Aa(true); }
function K() { var Ga = {}; ["pMin", "pMax", "velMin", "velMax", "diamMin", "jMax", "k3"].forEach(function (Ha) { var Ia = n(s.crit[Ha]); if (l(Ia)) Ga[Ha] = Ia; }); Ga.fonte = s.crit.fonte; return Ga; }
function L() { s.m.opcoes = s.m.opcoes || {}; s.m.opcoes.formula = s.formula; var Ga = n(s.duracao); s.m.opcoes.duracao = l(Ga) && Ga >= 0 ? Ga : 0; if (s.m.opcoes.duracao > 0 && i(s.m.padroes).length && !s.m.opcoes.padraoPadrao) s.m.opcoes.padraoPadrao = s.m.padroes[0].id; }
function M() {
var Ga = z(), Ha, Ia, Ja = 0, Ka = 0, La, Ma = 0;
Ga.opcoes.duracao = 24; Ga.padroes = [{ id: "dia", mult: [0.5, 0.4, 0.4, 0.4, 0.5, 0.8, 1.2, 1.5, 1.4, 1.2, 1.1, 1.2, 1.3, 1.1, 1.0, 1.0, 1.1, 1.3, 1.5, 1.4, 1.2, 1.0, 0.8, 0.6] }]; Ga.opcoes.padraoPadrao = "dia";
function Na(Ua, Va) { return y(Ua, Va); }
var Oa = u();
function Pa(Ua, Va, Wa) { return Oa ? Na(Ua, Va) : Wa; }
var Qa = -120, Ra = 100, Sa = Pa(Qa, Ra, 560);
Ga.nos.push({ id: "RES", tipo: "tanque", x: Qa, z: Ra, cota: Sa + 18, nivelIni: 4, nivelMin: 1, nivelMax: 6, diam: 8 });
for (Ia = 0; Ia < 3; Ia++) for (Ha = 0; Ha < 4; Ha++) { La = "N" + Ha + Ia; Ga.nos.push({ id: La, tipo: "juncao", x: Ha * 100, z: Ia * 100, cota: Pa(Ha * 100, Ia * 100, 540 - Ha * 2 + Ia), demanda: 0.6 }); }
function Ta(Ua, Va, Wa) { var Xa = Ga.nos.filter(function (Za) { return Za.id === Ua; })[0], Ya = Ga.nos.filter(function (Za) { return Za.id === Va; })[0]; Ga.trechos.push({ id: "T" + (++Ma), tipo: "tubo", de: Ua, para: Va, comp: E(Xa, Ya), diam: Wa, rug: D(s.material), kLocal: 0, material: s.material }); }
Ta("RES", "N01", 200);
for (Ia = 0; Ia < 3; Ia++) for (Ha = 0; Ha < 3; Ha++) Ta("N" + Ha + Ia, "N" + (Ha + 1) + Ia, Ha === 0 ? 150 : 100);
for (Ia = 0; Ia < 2; Ia++) for (Ha = 0; Ha < 4; Ha++) Ta("N" + Ha + Ia, "N" + Ha + (Ia + 1), 75);
return Ga;
}
function N() {
if (!s.m || !i(s.m.nos).length) { aa("Desenhe a rede (nós, tubos e ao menos um reservatório) antes de calcular."); return false; }
L(); var Ga;
try { Ga = e().simular(r(s.m)); } catch (Ia) { aa("O cálculo falhou: " + Ia.message); return false; }
if (!Ga || !Ga.ok) { aa(i(Ga && Ga.avisos).length ? Ga.avisos : [(Ga && Ga.motivo) || "A rede não pôde ser calculada."]); return false; }
s.sim = Ga; s.k = O(); s.dim = null; s.qto = null;
var Ha = i(Ga.avisos).slice(); if (Ga.naoConvergiu) Ha.unshift("ATENÇÃO: o cálculo não convergiu em algum instante: não use o resultado.");
aa(Ha.length ? Ha : ["Rede calculada: " + Ga.passos.length + " instante(s)."]); Ba(); return true;
}
function O() { var Ga = s.sim, Ha = 0, Ia = Infinity; i(Ga && Ga.passos).forEach(function (Ja, Ka) { i(s.m.nos).forEach(function (La, Ma) { if (La.tipo === "juncao" && Ja.pressao[Ma] != null && Ja.pressao[Ma] < Ia) { Ia = Ja.pressao[Ma]; Ha = Ka; } }); }); return Ha; }
function P(Ga) { var Ha = s.sim && s.sim.passos[Ga]; if (!Ha) return "—"; var Ia = Ha.t, Ja = Math.floor(Ia / 3600), Ka = Math.round((Ia - Ja * 3600) / 60); return (Ja < 10 ? "0" : "") + Ja + ":" + (Ka < 10 ? "0" : "") + Ka; }
function Q() { var Ga = g(), Ha = []; try { Ha = Ga && Ga.editarOps ? Ga.editarOps() : []; } catch (Ka) {} var Ia = {}, Ja = {}; i(Ha).forEach(function (Ka) { if (Ka.op === "infRede" && Ka.id != null) Ia[Ka.id] = Ka; else if (Ka.op === "infRedeApagar" && Ka.alvo != null) Ja[Ka.alvo] = 1; }); return Object.keys(Ia).filter(function (Ka) { return !Ja[Ka]; }).map(function (Ka) { return Ia[Ka]; }); }
function R() {
if (!s.m) return false; L(); var Ga = g();
var Ha = { op: "infRede", id: s.id, nome: s.nome, modelo: r(s.m), criterio: K(), prof: n(s.prof), largura: n(s.largura), material: s.material, dn: n(s.dn), formula: s.formula, duracao: n(s.duracao) };
delete Ha.modelo.extras;
try { if (Ga && Ga.instOp) { Ga.instOp(Ha); s.sujo = false; p("Rede salva na obra."); return true; } } catch (Ia) { aa("Não foi possível salvar: " + Ia.message); return false; }
aa("O projeto não está aberto: a rede não foi salva na obra."); return false;
}
function S() {
var Ga = Q(), Ha = Ga.filter(function (Ja) { return Ja.id === s.id; })[0] || Ga[Ga.length - 1]; if (!Ha || !Ha.modelo) return false;
s.id = Ha.id; s.nome = Ha.nome || s.nome; s.m = r(Ha.modelo); var Ia = Ha.criterio || {};
["pMin", "pMax", "velMin", "velMax", "diamMin", "jMax", "k3"].forEach(function (Ja) { s.crit[Ja] = Ia[Ja] == null ? "" : String(Ia[Ja]).replace(".", ","); }); s.crit.fonte = Ia.fonte || "";
if (l(Ha.prof)) s.prof = String(Ha.prof).replace(".", ","); if (l(Ha.largura)) s.largura = String(Ha.largura).replace(".", ","); if (Ha.material) s.material = Ha.material; if (l(Ha.dn)) s.dn = String(Ha.dn); if (Ha.formula) s.formula = Ha.formula; if (l(Ha.duracao)) s.duracao = String(Ha.duracao);
return true;
}
function T(Ga, Ha, Ia) {
try { var Ja = new a.Blob([Ha], { type: Ia || "text/plain;charset=utf-8" }), Ka = c().createElement("a"); Ka.href = a.URL.createObjectURL(Ja); Ka.download = Ga; c().body.appendChild(Ka); Ka.click(); a.setTimeout(function () { try { c().body.removeChild(Ka); a.URL.revokeObjectURL(Ka.href); } catch (La) {} }, 500); return true; } catch (La) { return false; }
}
function U() {
if (o("inf-rede-css")) return;
var Ga = c().createElement("style"); Ga.id = "inf-rede-css";
Ga.textContent =
"#inf-rede{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1360px,calc(100vw - 20px));height:min(820px,calc(100vh - 56px));background:#fff;color:#1b2a1b;border:1px solid #8fb0c4;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
"#inf-rede .ir-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#0f4c75,#1b6ca8);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-rede .ir-topo span{flex:1}#inf-rede .ir-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
"#inf-rede .ir-corpo{flex:1;display:flex;min-height:0}#inf-rede .ir-esq{width:330px;border-right:1px solid #cfdde6;overflow:auto;padding:8px 12px 14px;background:#f5f9fc}#inf-rede .ir-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
"#inf-rede h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#3a6a8a}" +
"#inf-rede select,#inf-rede input[type=text]{font:inherit;padding:2px 4px;border:1px solid #aac2d0;border-radius:4px;background:#fff;color:#1b2a1b;box-sizing:border-box}" +
"#inf-rede .ir-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-rede .ir-l label{width:118px;color:#3b556a;flex:none}#inf-rede .ir-l input[type=text]{width:74px}#inf-rede .ir-l input.ir-w{flex:1;width:auto}" +
"#inf-rede .ir-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #7fa6bd;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#12324a}#inf-rede .ir-bt:hover{background:#e6f1f8}#inf-rede .ir-bt.on{background:#1b6ca8;color:#fff;border-color:#1b6ca8}#inf-rede .ir-bt.pri{background:#0f6b3a;color:#fff;border-color:#0f6b3a}" +
"#inf-rede .ir-abas{display:flex;gap:4px;padding:7px 10px;border-bottom:1px solid #cfdde6;flex-wrap:wrap;background:#fbfdfe}" +
"#inf-rede .ir-vista{flex:1;min-height:0;position:relative;background:#f4f7f9;overflow:hidden}#inf-rede canvas{position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair}#inf-rede .ir-tab{position:absolute;left:0;top:0;right:0;bottom:0;overflow:auto;padding:8px 12px;background:#fff}" +
"#inf-rede .ir-leg{position:absolute;right:10px;top:10px;background:rgba(255,255,255,.94);border:1px solid #b6cad6;border-radius:8px;padding:6px 10px;min-width:190px;font-size:11px}#inf-rede .ir-rampa{height:10px;border:1px solid rgba(0,0,0,.25);border-radius:3px}#inf-rede .ir-rn{display:flex;justify-content:space-between;font-size:10px;margin-top:2px}" +
"#inf-rede table.ir-t{border-collapse:collapse;font-size:12px}#inf-rede table.ir-t td,#inf-rede table.ir-t th{border-bottom:1px solid #dbe6ed;padding:2px 8px;text-align:right}#inf-rede table.ir-t th{background:#eef4f8;position:sticky;top:0}#inf-rede table.ir-t td:first-child,#inf-rede table.ir-t th:first-child{text-align:left}#inf-rede tr.fora td{color:#a00000;font-weight:600}" +
"#inf-rede .ir-tempo{display:flex;align-items:center;gap:8px;padding:7px 12px;border-top:1px solid #cfdde6;background:#fbfdfe}#inf-rede .ir-tempo input[type=range]{flex:1}#inf-rede .ir-msg{padding:6px 12px;border-top:1px solid #cfdde6;min-height:34px;max-height:92px;overflow:auto;font-size:12px;color:#12324a;white-space:pre-wrap}" +
"#inf-rede .ir-pend{color:#8a4b00;font-size:12px;margin:2px 0}#inf-rede .ir-ok{color:#1d6b32}" +
"#inf-rede-cena{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99985;display:none;align-items:center;gap:8px;padding:8px 12px;background:rgba(255,255,255,.96);color:#12324a;border:1px solid #8fb0c4;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:13px/1.3 'Segoe UI',Arial,sans-serif}" +
"#inf-rede-cena button,#inf-rede-cena select{font:inherit;padding:4px 9px;border:1px solid #7fa6bd;border-radius:6px;background:#fff;cursor:pointer}#inf-rede-cena input[type=range]{width:240px}#inf-rede-cena .ir-leg{position:static;display:block}";
c().head.appendChild(Ga);
}
function V() {
var Ga = c(); U();
var Ha = o("inf-rede"); if (Ha) return Ha;
Ha = Ga.createElement("div"); Ha.id = "inf-rede"; b = Ha;
Ha.innerHTML = "<div class='ir-topo'><span>Rede de água — abastecimento público</span><button class='ir-x' data-ir='fechar' title='Fechar'>&times;</button></div>" +
"<div class='ir-corpo'><div class='ir-esq' id='ir-esq'></div><div class='ir-dir'><div class='ir-abas' id='ir-abas'></div>" +
"<div class='ir-vista' id='ir-vista'><canvas id='ir-cv'></canvas><div class='ir-tab' id='ir-tab' style='display:none'></div><div class='ir-leg' id='ir-leg'></div></div>" +
"<div class='ir-tempo' id='ir-tempo'></div><div class='ir-msg' id='ir-msg'></div></div></div>";
Ga.body.appendChild(Ha);
Ha.addEventListener("click", function (Ja) {
var Ka = Ja.target; if (Ka && (Ka.tagName === "SELECT" || Ka.tagName === "INPUT" || Ka.tagName === "OPTION" || Ka.tagName === "CANVAS")) return;
while (Ka && Ka !== Ha && !(Ka.getAttribute && Ka.getAttribute("data-ir"))) Ka = Ka.parentNode;
if (Ka && Ka !== Ha && Ka.getAttribute) oa(Ka.getAttribute("data-ir"), Ka);
});
Ha.addEventListener("change", function (Ja) { var Ka = Ja.target; if (Ka && Ka.getAttribute && Ka.getAttribute("data-irc")) ba(Ka.getAttribute("data-irc"), Ka); });
Ha.addEventListener("input", function (Ja) { var Ka = Ja.target; if (Ka && Ka.getAttribute && Ka.getAttribute("data-irt") === "t") { s.k = Number(Ka.value); s.tocando = false; fa(); ja(); } });
var Ia = o("ir-cv");
Ia.addEventListener("mousedown", function (Ja) { ha(Ja, "down"); }); Ia.addEventListener("mousemove", function (Ja) { ha(Ja, "move"); }); d("mouseup", function (Ja) { ha(Ja, "up"); });
d("resize", function () { if (s.aberto) fa(); });
return Ha;
}
function W(Ga, Ha, Ia, Ja, Ka) { return "<div class='ir-l'><label title='" + k(Ja || "") + "'>" + k(Ga) + "</label><input type='text' data-irc='" + Ha + "' value='" + k(Ia) + "'" + (Ka ? " class='ir-w'" : "") + "></div>"; }
function X(Ga, Ha, Ia, Ja) { return "<div class='ir-l'><label>" + k(Ga) + "</label><select data-irc='" + Ha + "'>" + Ja.map(function (Ka) { return "<option value='" + k(Ka[0]) + "'" + (String(Ia) === String(Ka[0]) ? " selected" : "") + ">" + k(Ka[1]) + "</option>"; }).join("") + "</select></div>"; }
function Y() {
var Ga = o("ir-esq"); if (!Ga) return; var Ha = [], Ia = a.InfRedeTabelas, Ja = Ia && Ia.MATERIAIS ? Ia.MATERIAIS : [];
Ha.push("<h4>Desenhar</h4>");
[["sel", "Selecionar"], ["no", "Nó"], ["res", "Reservatório"], ["tubo", "Tubo"]].forEach(function (Ma) { Ha.push("<button class='ir-bt" + (s.ferr === Ma[0] ? " on" : "") + "' data-ir='ferr' data-f='" + Ma[0] + "'>" + Ma[1] + "</button>"); });
Ha.push("<button class='ir-bt' data-ir='apagar'>Apagar seleção</button><button class='ir-bt' data-ir='cotas' title='Relê a cota do terreno de todas as junções'>Cotas do terreno</button>");
Ha.push("<div class='ir-pend' id='ir-dica'>" + Z() + "</div>");
Ha.push(W("Demanda do nó (L/s)", "demandaNo", s.demandaNo, "Demanda base das novas junções")); Ha.push(W("Reservatório: altura (m)", "altRes", s.altRes, "Carga inicial do reservatório novo = cota do terreno + altura (valor de desenho: ajuste na seleção)"));
Ha.push(X("Material", "material", s.material, Ja.map(function (Ma) { return [Ma.id, Ma.nome]; }))); Ha.push(W("DN do tubo (mm)", "dn", s.dn, "Diâmetro dos tubos novos"));
Ha.push("<h4>Seleção</h4>"); Ha.push(_());
Ha.push("<h4>Cálculo</h4>"); Ha.push(X("Perda de carga", "formula", s.formula, [["HW", "Hazen-Williams"], ["DW", "Darcy-Weisbach"]])); Ha.push(W("Período (h; 0 = permanente)", "duracao", s.duracao, "Período estendido: com padrão de consumo, a rede é calculada hora a hora"));
Ha.push("<h4>Critérios (informe a fonte)</h4>");
Ha.push(W("Pressão mínima (mca)", "c_pMin", s.crit.pMin)); Ha.push(W("Pressão estática máx. (mca)", "c_pMax", s.crit.pMax)); Ha.push(W("Velocidade mín. (m/s)", "c_velMin", s.crit.velMin)); Ha.push(W("Perda de carga unit. máx. (m/km)", "c_jMax", s.crit.jMax)); Ha.push(W("Velocidade máx. (m/s), opcional", "c_velMax", s.crit.velMax)); Ha.push(W("Diâmetro mínimo (mm)", "c_diamMin", s.crit.diamMin)); Ha.push(W("K3 (pressão noturna), opcional", "c_k3", s.crit.k3));
Ha.push("<div class='ir-l'><button class='ir-bt' data-ir='preset-12218' title='Preenche os campos com os valores da NBR 12218:2017 (5.3.1, 5.6.2, 5.6.4, 5.2.7). Todos continuam editáveis. Valor conferido no texto da norma (exemplar de consulta, não licenciado à RA); conferir a edição vigente antes de assinar.'>Preencher com a NBR 12218:2017</button></div>");
Ha.push("<div class='ir-l'><label>Fonte</label><input type='text' class='ir-w' data-irc='c_fonte' value='" + k(s.crit.fonte) + "' placeholder='norma, concessionária ou projeto'></div>");
var Ka = a.InfRedeTabelas && a.InfRedeTabelas.pendenciasCriterio ? a.InfRedeTabelas.pendenciasCriterio(K()) : []; Ka.forEach(function (Ma) { Ha.push("<div class='ir-pend'>• " + k(Ma) + "</div>"); });
Ha.push("<h4>Vala e pavimento</h4>"); Ha.push(W("Profundidade (m)", "prof", s.prof, "Profundidade da geratriz inferior em relação ao terreno")); Ha.push(W("Largura da vala (m)", "largura", s.largura, "Usada quando não há tipo de escoramento, ou quando o DN está fora da Tabela B.2")); Ha.push(W("Escorar a partir de (m)", "escoramentoAPartir", s.escoramentoAPartir, "Decisão do projetista. Vazio = 1,25 m (NBR 17015:2023 4.2.6.1; valor conferido no texto da norma, exemplar de consulta não licenciado à RA — conferir a edição vigente antes de assinar)")); Ha.push(X("Tipo de escoramento (largura pela Tabela B.2)", "tipoEscoramento", s.tipoEscoramento, [["", "(largura informada)"], ["pontaletes", "Pontaletes"], ["continuo", "Contínuo e descontínuo"], ["especial", "Especial"], ["metalico", "Metálico-madeira"]]));
Ha.push("<h4>Resultados e saídas</h4>");
Ha.push("<button class='ir-bt pri' data-ir='calcular'>Calcular</button><button class='ir-bt' data-ir='dimensionar'>Dimensionar</button><button class='ir-bt' data-ir='quant'>Quantitativos</button>");
Ha.push("<button class='ir-bt' data-ir='memorial'>Memorial</button><button class='ir-bt' data-ir='pranchas'>Pranchas (PDF)</button><button class='ir-bt' data-ir='cena3d'>Ver na cena 3D</button>");
Ha.push("<button class='ir-bt' data-ir='inp'>Exportar .inp</button><label class='ir-bt' style='display:inline-block'>Importar .inp<input type='file' id='ir-arq' accept='.inp,.txt' style='display:none'></label>");
Ha.push("<h4>Rede</h4><button class='ir-bt' data-ir='exemplo'>Carregar exemplo</button><button class='ir-bt' data-ir='limpar'>Nova rede</button><button class='ir-bt' data-ir='salvar'>Salvar na obra</button>");
Ga.innerHTML = Ha.join("");
var La = o("ir-arq"); if (La) La.addEventListener("change", function () { ma(La); });
}
function Z() {
return { sel: "Clique num nó ou tubo para editar; arraste um nó para movê-lo.", no: "Clique na planta para criar uma junção (cota lida do terreno; fica sobre o eixo de rua se estiver perto).", res: "Clique na planta para pôr o reservatório.", tubo: s.de ? "Clique no nó de destino." : "Clique no nó de origem (ou num ponto livre: o nó é criado)." }[s.ferr] || "";
}
function _() {
var Ga = [], Ha = s.sel.no ? B(s.sel.no) : null, Ia = s.sel.trecho ? C(s.sel.trecho) : null;
if (Ha) {
Ga.push("<div><b>" + k(Ha.id) + "</b> — " + (Ha.tipo === "juncao" ? "junção" : (Ha.tipo === "tanque" ? "tanque" : "reservatório")) + "</div>"); Ga.push(W("Cota do terreno (m)", "s_cota", m(Ha.cota, 2)));
if (Ha.tipo === "juncao") Ga.push(W("Demanda (L/s)", "s_demanda", m(Ha.demanda, 3)));
else if (Ha.tipo === "reservatorio") Ga.push(W("Carga (m)", "s_carga", m(Ha.carga, 2), "Cota da superfície livre da água"));
else { Ga.push(W("Nível inicial (m)", "s_nivelIni", m(Ha.nivelIni, 2))); Ga.push(W("Nível mín. (m)", "s_nivelMin", m(Ha.nivelMin, 2))); Ga.push(W("Nível máx. (m)", "s_nivelMax", m(Ha.nivelMax, 2))); Ga.push(W("Diâmetro (m)", "s_diamT", m(Ha.diam, 2))); }
} else if (Ia) {
Ga.push("<div><b>" + k(Ia.id) + "</b> — " + k(Ia.de) + " &rarr; " + k(Ia.para) + " (" + k(Ia.tipo) + ")</div>");
if (Ia.tipo === "tubo") { Ga.push(W("DN (mm)", "s_diam", m(Ia.diam, 0))); Ga.push(W("Comprimento 3D (m)", "s_comp", m(Ia.comp, 2))); Ga.push(W("Rugosidade", "s_rug", m(Ia.rug, 3), s.formula === "HW" ? "Coeficiente C" : "Rugosidade em mm")); Ga.push(W("Perda localizada K", "s_kLocal", m(Ia.kLocal, 2))); Ga.push(X("Material", "s_material", Ia.material || "", [["", "(não informado)"]].concat((a.InfRedeTabelas ? a.InfRedeTabelas.MATERIAIS : []).map(function (Ja) { return [Ja.id, Ja.nome]; })))); }
} else Ga.push("<div class='ir-pend'>Nada selecionado.</div>");
return Ga.join("");
}
function $() {
var Ga = o("ir-abas"); if (!Ga) return;
var Ha = [["planta", "Planta"], ["tab-nos", "Nós"], ["tab-trechos", "Trechos"], ["dim", "Dimensionamento"], ["qto", "Quantitativos"]];
Ga.innerHTML = Ha.map(function (Ia) { return "<button class='ir-bt" + (s.aba === Ia[0] ? " on" : "") + "' data-ir='aba' data-a='" + Ia[0] + "'>" + Ia[1] + "</button>"; }).join("") +
"<span style='flex:1'></span><button class='ir-bt" + (s.modo === "pressao" ? " on" : "") + "' data-ir='modo' data-m='pressao'>Mapa: pressão</button><button class='ir-bt" + (s.modo === "velocidade" ? " on" : "") + "' data-ir='modo' data-m='velocidade'>Mapa: velocidade</button>";
}
function aa(Ga) { s.msg = Ga ? (Array.isArray(Ga) ? Ga : [Ga]) : []; var Ha = o("ir-msg"); if (Ha) Ha.textContent = s.msg.join("\n"); }
function ba(Ga, Ha) {
var Ia = Ha.value;
if (Ga.indexOf("c_") === 0) { s.crit[Ga.slice(2)] = Ia; s.sujo = true; ca(); fa(); return; }
if (Ga.indexOf("s_") === 0) { da(Ga.slice(2), Ia); return; }
if (Ga === "material" || Ga === "formula" || Ga === "dn" || Ga === "demandaNo" || Ga === "altRes" || Ga === "duracao" || Ga === "prof" || Ga === "largura" || Ga === "escoramentoAPartir" || Ga === "tipoEscoramento") { s[Ga] = Ia; if (Ga === "formula" || Ga === "duracao" || Ga === "prof" || Ga === "largura") { J(); Ba(); } else s.sujo = true; }
}
function ca() { var Ga = c().activeElement, Ha = Ga && Ga.getAttribute ? Ga.getAttribute("data-irc") : null; Y(); if (Ha) { var Ia = c().querySelector("#ir-esq [data-irc='" + Ha + "']"); if (Ia && Ia.focus) Ia.focus(); } }
function da(Ga, Ha) {
var Ia = s.sel.no ? B(s.sel.no) : null, Ja = s.sel.trecho ? C(s.sel.trecho) : null, Ka = n(Ha);
if (Ia) { if (!l(Ka)) { Y(); return; } if (Ga === "cota") { Ia.cota = Ka; H(Ia.id); } else if (Ga === "demanda") Ia.demanda = Ka; else if (Ga === "carga") Ia.carga = Ka; else if (Ga === "nivelIni") Ia.nivelIni = Ka; else if (Ga === "nivelMin") Ia.nivelMin = Ka; else if (Ga === "nivelMax") Ia.nivelMax = Ka; else if (Ga === "diamT") Ia.diam = Ka; }
else if (Ja) { if (Ga === "material") { Ja.material = Ha; var La = D(Ha); if (Ha && l(La)) Ja.rug = La; } else if (l(Ka)) { if (Ga === "diam") Ja.diam = Ka; else if (Ga === "comp") Ja.comp = Ka; else if (Ga === "rug") Ja.rug = Ka; else if (Ga === "kLocal") Ja.kLocal = Ka; } }
J(); Ba();
}
function ea() { var Ga = o("ir-cv"), Ha = Ga.getBoundingClientRect(), Ia = Math.max(200, Math.round(Ha.width)), Ja = Math.max(150, Math.round(Ha.height)); if (Ga.width !== Ia || Ga.height !== Ja) { Ga.width = Ia; Ga.height = Ja; } return [Ia, Ja]; }
function fa() {
var Ga = o("ir-cv"), Ha = o("ir-tab"); if (!Ga) return;
var Ia = s.aba !== "planta"; Ga.style.display = Ia ? "none" : "block"; Ha.style.display = Ia ? "block" : "none"; o("ir-leg").style.display = s.aba === "planta" || s.aba === "3d" ? "block" : "none";
if (Ia) { ia(); ga(); return; }
var Ja = ea(), Ka = Ga.getContext("2d"), La = f(); Ka.clearRect(0, 0, Ja[0], Ja[1]); Ka.fillStyle = "#f4f7f9"; Ka.fillRect(0, 0, Ja[0], Ja[1]);
if (!s.m || (!i(s.m.nos).length && !w())) { Ka.fillStyle = "#52707f"; Ka.font = "13px sans-serif"; Ka.textAlign = "center"; Ka.fillText("Escolha Nó, Reservatório e Tubo e clique aqui para desenhar a rede — ou carregue o exemplo.", Ja[0] / 2, Ja[1] / 2); ga(); return; }
var Ma = La.vista(s.m, Ja[0], Ja[1], 40, w()); s.v = Ma;
La.desenharPlano(Ka, s.m, s.sim, Ma, { modo: s.modo, k: s.k, crit: K(), sel: s.sel, eixos: x(), pendente: s.mouse, de: s.de });
ga();
}
function ga() {
var Ga = o("ir-leg"), Ha = f(); if (!Ga) return;
if (!s.sim) { Ga.innerHTML = "<b>Sem resultado</b><div style='color:#52707f'>Calcule a rede para ver o mapa de cores.</div>"; return; }
var Ia = Ha.limites(s.m, s.sim, s.modo, s.k), Ja = Ha.legenda(s.modo, Ia, K());
Ga.innerHTML = "<b>" + Ja.titulo + " (" + Ja.un + ") — " + P(s.k) + "</b><div class='ir-rampa' style='background:linear-gradient(90deg," + Ja.stops.map(function (Ka) { return Ka.cor + " " + Math.round(Ka.f * 100) + "%"; }).join(",") + ")'></div><div class='ir-rn'><span>" + m(Ja.min, 1) + "</span><span>" + m((Ja.min + Ja.max) / 2, 1) + "</span><span>" + m(Ja.max, 1) + "</span></div>" +
Ja.marcas.map(function (Ka) { return "<div>critério " + k(Ka.rot) + " " + Ja.un + "</div>"; }).join("") + "<div style='color:#a00000'>Vermelho: fora do critério informado</div>";
}
function ha(Ga, Ha) {
if (!s.aberto || !s.m || s.aba !== "planta") { if (Ha === "up") s.arr = null; return; }
var Ia = o("ir-cv"), Ja = Ia.getBoundingClientRect(), Ka = Ga.clientX - Ja.left, La = Ga.clientY - Ja.top, Ma = f(), Na = s.v;
if (Ha === "up") { if (s.arr) { var Oa = B(s.arr.id); if (Oa) { H(Oa.id); J(); Ba(); } s.arr = null; } return; }
if (Ga.target !== Ia && !s.arr) return;
if (!Na) { Na = Ma.vista(s.m, Ia.width, Ia.height, 40, w()); s.v = Na; }
var Pa = Ma.capturar(s.m, Na, Ka, La, { raio: 12, eixos: x() });
if (Ha === "move") {
if (s.arr) { var Qa = B(s.arr.id); if (Qa) { Qa.x = Math.round(Pa.x * 100) / 100; Qa.z = Math.round(Pa.z * 100) / 100; Qa.cota = y(Qa.x, Qa.z) || Qa.cota; fa(); } }
else if (s.ferr === "tubo" && s.de) { s.mouse = { x: Pa.x, z: Pa.z }; fa(); }
return;
}
if (s.ferr === "sel") {
if (Pa.tipo === "no") { s.sel = { no: Pa.noId, trecho: null }; s.arr = { id: Pa.noId }; }
else { var Ra = Ma.trechoEm(s.m, Na, Ka, La, 8); s.sel = { no: null, trecho: Ra }; }
Y(); fa();
} else if (s.ferr === "no" || s.ferr === "res") {
if (Pa.tipo === "no") { s.sel = { no: Pa.noId, trecho: null }; Y(); fa(); return; }
var Sa = F(Pa.x, Pa.z, s.ferr === "no" ? "juncao" : "reservatorio"); s.sel = { no: Sa.id, trecho: null }; J(); Ba();
} else if (s.ferr === "tubo") {
var Ta = Pa.tipo === "no" ? B(Pa.noId) : F(Pa.x, Pa.z, "juncao");
if (!s.de) { s.de = Ta.id; s.mouse = null; J(); }
else { var Ua = B(s.de), Va = G(Ua, Ta); s.de = Ta.id; s.mouse = null; if (Va) s.sel = { no: null, trecho: Va.id }; J(); }
Ba();
}
}
function ia() {
var Ga = o("ir-tab"), Ha = f(), Ia = [];
if (!s.m) { Ga.innerHTML = "<div class='ir-pend'>Sem rede.</div>"; return; }
var Ja = K();
if (s.aba === "tab-nos") {
Ia.push("<div style='margin-bottom:6px'>Instante: <b>" + P(s.k) + "</b>. Pressão e carga do instante escolhido na linha do tempo; vermelho = fora do critério informado.</div><table class='ir-t'><tr><th>Nó</th><th>Tipo</th><th>Cota (m)</th><th>Demanda (L/s)</th><th>Carga (m)</th><th>Pressão (mca)</th></tr>");
Ha.tabelaNos(s.m, s.sim, s.k).forEach(function (Ma) { Ia.push("<tr" + (Ha.foraNo(Ma.pressao, Ja) ? " class='fora'" : "") + "><td>" + k(Ma.id) + "</td><td>" + k(Ma.tipo) + "</td><td>" + m(Ma.cota, 2) + "</td><td>" + m(Ma.demanda, 3) + "</td><td>" + m(Ma.carga, 2) + "</td><td>" + m(Ma.pressao, 2) + "</td></tr>"); });
Ia.push("</table>");
} else if (s.aba === "tab-trechos") {
Ia.push("<div style='margin-bottom:6px'>Instante: <b>" + P(s.k) + "</b>. Vazão positiva = de &rarr; para.</div><table class='ir-t'><tr><th>Trecho</th><th>De</th><th>Para</th><th>Tipo</th><th>DN (mm)</th><th>L (m)</th><th>Vazão (L/s)</th><th>Veloc. (m/s)</th><th>Perda (m)</th><th>J (m/km)</th><th>Estado</th></tr>");
Ha.tabelaTrechos(s.m, s.sim, s.k).forEach(function (Ma) { Ia.push("<tr" + (Ha.foraTr(Math.abs(Ma.velocidade), Ja) ? " class='fora'" : "") + "><td>" + k(Ma.id) + "</td><td>" + k(Ma.de) + "</td><td>" + k(Ma.para) + "</td><td>" + k(Ma.tipo) + "</td><td>" + m(Ma.diam, 0) + "</td><td>" + m(Ma.comp, 1) + "</td><td>" + m(Ma.vazao, 2) + "</td><td>" + m(Ma.velocidade, 2) + "</td><td>" + m(Ma.perda, 2) + "</td><td>" + m(Ma.gradiente, 2) + "</td><td>" + k(Ma.status || "") + "</td></tr>"); });
Ia.push("</table>");
} else if (s.aba === "dim") {
var Ka = s.dim;
if (!Ka) Ia.push("<div class='ir-pend'>Informe os critérios e clique em Dimensionar. O programa só PROPÕE: nada muda na rede sem o botão Aplicar.</div>");
else if (!Ka.ok) { Ia.push("<div class='ir-pend'>" + k(Ka.motivo || "Não foi possível dimensionar.") + "</div>"); i(Ka.pendencias).forEach(function (Ma) { Ia.push("<div class='ir-pend'>• " + k(Ma) + "</div>"); }); }
else {
Ia.push("<div>" + (Ka.converge ? "<span class='ir-ok'>Os critérios informados foram atendidos com a série de diâmetros abaixo.</span>" : "<span style='color:#a00000'>Os critérios NÃO foram atendidos com a série de diâmetros: ver os avisos.</span>") + "</div>");
Ia.push("<div style='margin:4px 0'>Série de diâmetros (editável, sem fonte de catálogo): " + k(i(Ka.serie).map(function (Ma) { return Ma.dn; }).join(", ")) + " mm. " + k(Ka.fonteSerie || "") + "</div>");
Ia.push("<table class='ir-t'><tr><th>Trecho</th><th>DN atual (mm)</th><th>DN proposto (mm)</th><th>Motivo</th></tr>");
i(Ka.mudancas).forEach(function (Ma) { Ia.push("<tr><td>" + k(Ma.trecho) + "</td><td>" + m(Ma.de, 0) + "</td><td>" + m(Ma.para, 0) + "</td><td style='text-align:left'>" + k(i(Ma.motivos).join("; ")) + "</td></tr>"); });
Ia.push("</table>"); if (!i(Ka.mudancas).length) Ia.push("<div class='ir-ok'>Nenhuma troca de diâmetro necessária.</div>");
i(Ka.avisos).forEach(function (Ma) { Ia.push("<div class='ir-pend'>• " + k(Ma) + "</div>"); }); i(Ka.pendencias).forEach(function (Ma) { Ia.push("<div class='ir-pend'>• " + k(Ma) + "</div>"); });
if (i(Ka.mudancas).length) Ia.push("<button class='ir-bt pri' data-ir='aplicar-dim'>Aplicar as trocas propostas</button>");
}
} else if (s.aba === "qto") {
var La = s.qto;
if (!La) Ia.push("<div class='ir-pend'>Clique em Quantitativos para levantar tubos, conexões, registros, vala, reaterro e pavimento a recompor a partir do traçado.</div>");
else if (!i(La.itens).length) { Ia.push("<div class='ir-pend'>Não há itens: desenhe ao menos um tubo.</div>"); i(La.pendencias).forEach(function (Ma) { Ia.push("<div class='ir-pend'>• " + k(Ma) + "</div>"); }); }
else {
Ia.push("<table class='ir-t'><tr><th>Chave</th><th>Descrição</th><th>Un</th><th>Quantidade</th><th>Situação</th><th>Código</th></tr>");
i(La.itens).forEach(function (Ma) { Ia.push("<tr><td style='text-align:left'>" + k(Ma.chave) + "</td><td style='text-align:left'>" + k(Ma.descricao) + "</td><td>" + k(Ma.un) + "</td><td>" + m(Ma.qtd, 2) + "</td><td>" + k(Ma.status || "PENDENTE") + "</td><td>" + k(Ma.codigo || "—") + "</td></tr>"); });
Ia.push("</table>"); i(La.pendencias).forEach(function (Ma) { Ia.push("<div class='ir-pend'>• " + k(Ma) + "</div>"); });
Ia.push("<div class='ir-pend'>Código de composição só aparece com UM candidato na base carregada; com zero ou mais de um, a linha fica PENDENTE com a quantidade.</div>");
}
}
Ga.innerHTML = Ia.join("");
}
function ja() { var Ga = o("ir-rel"); if (Ga) Ga.textContent = s.sim ? "Instante " + P(s.k) + " (" + (s.k + 1) + "/" + s.sim.passos.length + ")" : ""; }
function ka() {
var Ga = o("ir-tempo"); if (!Ga) return; var Ha = s.sim ? s.sim.passos.length : 0;
if (Ha < 2) { Ga.innerHTML = "<span style='color:#52707f'>" + (s.sim ? "Regime permanente: um instante." : "Calcule a rede para habilitar a linha do tempo (período estendido).") + "</span><span class='ir-rel' id='ir-rel' style='margin-left:auto'></span>"; ja(); return; }
Ga.innerHTML = "<button class='ir-bt' data-ir='play'>" + (s.tocando ? "Pausar" : "Reproduzir") + "</button><button class='ir-bt' data-ir='pior' title='Ir ao instante de menor pressão'>Pior pressão</button><input type='range' id='ir-slider' data-irt='t' min='0' max='" + (Ha - 1) + "' step='1' value='" + s.k + "'><span id='ir-rel' style='min-width:170px;text-align:right;font-weight:600'></span>";
ja();
}
function la() { if (s.tocando) return; s.tocando = true; ka(); (function Ga() { if (!s.tocando || !s.sim) return; s.k = (s.k + 1) % s.sim.passos.length; var Ha = o("ir-slider"); if (Ha) Ha.value = s.k; fa(); ja(); if (s.cena) s.cena.atualizar(s.k, s.modo, K()); a.setTimeout(Ga, 450); })(); }
function ma(Ga) {
var Ha = Ga.files && Ga.files[0]; if (!Ha) return; var Ia = new a.FileReader();
Ia.onload = function () {
var Ja = a.InfRedeInp ? a.InfRedeInp.ler(String(Ia.result)) : null;
if (!Ja || !Ja.ok) { aa(["Não foi possível ler o .inp."].concat(i(Ja && Ja.erros))); return; }
s.m = Ja.modelo; s.nome = Ha.name.replace(/\.[^.]*$/, ""); if (s.m.opcoes && s.m.opcoes.formula) s.formula = s.m.opcoes.formula; if (s.m.opcoes && l(s.m.opcoes.duracao)) s.duracao = String(s.m.opcoes.duracao);
J(); aa(["Importado: " + s.m.nos.length + " nós e " + s.m.trechos.length + " trechos."].concat(i(Ja.avisos))); Ba();
};
Ia.readAsText(Ha);
}
function na() {
var Ga = q(), Ha = K();
return { nome: s.nome, modelo: s.m, sim: s.sim, criterio: Ha, terreno: u(), S: v(), prof: n(s.prof), qto: s.qto, dim: s.dim, obra: Ga && Ga.obra ? Ga.obra : null };
}
function oa(Ga, Ha) {
if (Ga === "fechar") Ea();
else if (Ga === "ferr") { s.ferr = Ha.getAttribute("data-f"); s.de = null; s.mouse = null; Y(); fa(); }
else if (Ga === "aba") { s.aba = Ha.getAttribute("data-a"); $(); fa(); }
else if (Ga === "modo") { s.modo = Ha.getAttribute("data-m"); $(); fa(); if (s.cena) s.cena.atualizar(s.k, s.modo, K()); }
else if (Ga === "apagar") { I(); Ba(); }
else if (Ga === "cotas") { i(s.m && s.m.nos).forEach(function (Ka) { if (Ka.tipo === "juncao") Ka.cota = y(Ka.x, Ka.z) || Ka.cota; }); i(s.m && s.m.nos).forEach(function (Ka) { H(Ka.id); }); J(); aa("Cotas das junções relidas da superfície do terreno" + (u() ? "." : " (não há superfície no projeto: cotas mantidas).")); Ba(); }
else if (Ga === "calcular") N();
else if (Ga === "preset-12218") { var Ia = a.InfRedeTabelas, Ja = Ia && Ia.preset("nbr12218"); if (!Ja) return; Object.keys(Ja.criterio).forEach(function (Ka) { s.crit[Ka] = String(Ja.criterio[Ka]).replace(".", ","); }); s.sujo = true; ca(); fa(); p("Critérios preenchidos pela NBR 12218:2017 (editáveis). " + Ia.RESSALVA_12218); }
else if (Ga === "dimensionar") pa();
else if (Ga === "aplicar-dim") qa();
else if (Ga === "quant") sa();
else if (Ga === "memorial") ta();
else if (Ga === "pranchas") ua();
else if (Ga === "cena3d") { if (s.cena) Aa(); else za(); }
else if (Ga === "inp") { if (!s.m || !i(s.m.nos).length) { aa("Não há rede para exportar."); return; } L(); T((s.nome || "rede") + ".inp", a.InfRedeInp.escrever(s.m), "text/plain;charset=utf-8"); p("Arquivo .inp baixado (unidades: L/s, m, mm)."); }
else if (Ga === "exemplo") { s.m = M(); s.nome = "Rede de exemplo"; s.formula = "HW"; s.duracao = "24"; s.crit = { pMin: "", pMax: "", velMin: "", velMax: "", diamMin: "", jMax: "", k3: "", fonte: "" }; s.sel = { no: null, trecho: null }; J(); aa(["Exemplo carregado: reservatório elevado, malha 4x3 e padrão de consumo de exemplo (não é de norma nem de concessionária).", "Informe os critérios e calcule."]); Ba(); }
else if (Ga === "limpar") { s.m = z(); s.sel = { no: null, trecho: null }; s.de = null; J(); aa("Rede nova."); Ba(); }
else if (Ga === "salvar") R();
else if (Ga === "play") { if (s.tocando) { s.tocando = false; ka(); } else la(); }
else if (Ga === "pior") { s.k = O(); ka(); fa(); }
}
function pa() {
if (!s.sim) { if (!N()) return; }
var Ga = a.InfRedeDim; if (!Ga) { aa("O módulo de dimensionamento não carregou."); return; }
var Ha = K(), Ia = [];
s.dim = Ga.dimensionar(r(s.m), Ha, {}); s.aba = "dim"; $(); fa();
aa(s.dim.ok ? "Proposta pronta: confira a aba Dimensionamento e aplique se concordar." : (s.dim.motivo || "Sem proposta."));
}
function qa() {
var Ga = s.dim; if (!Ga || !Ga.ok) return;
i(Ga.mudancas).forEach(function (Ha) { var Ia = C(Ha.trecho), Ja = Ha.para; if (Ia && l(Ja)) Ia.diam = Ja; });
J(); aa("Trocas aplicadas. Calcule de novo para ver a rede com os novos diâmetros."); s.aba = "planta"; $(); Ba();
}
function ra() { var Ga = a.Analitico; if (!Ga || !Ga.carregado || !Ga._porCodigo) return null; return Object.keys(Ga._porCodigo).map(function (Ha) { return Ga._porCodigo[Ha]; }); }
function sa() {
var Ga = a.InfRedeQto; if (!Ga) { aa("O módulo de quantitativos não carregou."); return; }
var Ha = n(s.prof), Ia = n(s.largura), Ja = u();
var Ka = Ga.quantitativos(r(s.m), { terreno: Ja, prof: l(Ha) ? Ha : null, folga: l(Ia) ? Ia : null, escoramentoAPartir: n(s.escoramentoAPartir), tipoEscoramento: s.tipoEscoramento || null });
var La = ra(); if (Ka && i(Ka.itens).length && La && Ga.candidatar) Ga.candidatar(Ka.itens, La);
else if (Ka) { Ka.pendencias = i(Ka.pendencias).concat(["Base de composições não carregada: todas as linhas ficam PENDENTES, com a quantidade."]); }
s.qto = Ka; s.aba = "qto"; $(); fa(); aa(Ka && i(Ka.itens).length ? i(Ka.itens).length + " item(ns) levantados do traçado." : "Sem itens: desenhe ao menos um tubo.");
}
function ta() {
if (!s.sim && !N()) return; var Ga = a.InfRedeMemorial; if (!Ga) { aa("O módulo do memorial não carregou."); return; }
if (!s.qto) sa();
var Ha = na(), Ia = Ga.gerar({ nome: Ha.nome, modelo: Ha.modelo, sim: Ha.sim, criterio: Ha.criterio, qto: Ha.qto, prof: Ha.prof, terreno: Ha.terreno, dim: s.dim && s.dim.ok ? s.dim : null }, { obra: Ha.obra || {} });
if (!Ia.ok) { aa(Ia.motivo || "Memorial não gerado."); return; }
try { var Ja = a.open("", "_blank"); if (Ja) { Ja.document.write(Ia.html); Ja.document.close(); } else T("memorial-rede-agua.html", Ia.html, "text/html;charset=utf-8"); } catch (Ka) { T("memorial-rede-agua.html", Ia.html, "text/html;charset=utf-8"); }
aa(["Memorial gerado."].concat(i(Ia.pendencias).map(function (Ka) { return "Pendência: " + Ka; })));
}
function ua() {
if (!s.sim && !N()) return; var Ga = a.InfRedePranchas, Ha = a.SvgPdf; if (!Ga) { aa("O módulo das pranchas não carregou."); return; }
if (!s.qto) sa();
var Ia = na(), Ja = q(), Ka = Ga.gerar(Ia, { obra: Ja && Ja.obra && Ja.obra.nome ? Ja.obra.nome : "", empresa: "RA Engenharia" });
if (!Ka.ok) { aa(i(Ka.avisos).length ? Ka.avisos : "Pranchas não geradas."); return; }
if (!Ha) { aa("O gerador de PDF não carregou."); return; }
T("pranchas-rede-agua.pdf", Ha.pdf(Ka.folhas.map(function (La) { return La.svg; }), { titulo: "Rede de água" }), "application/pdf"); aa(["Pranchas geradas: " + Ka.folhas.length + " folha(s)."].concat(i(Ka.avisos)));
}
function va() {
var Ga = o("inf-rede-cena");
if (!Ga) {
Ga = c().createElement("div"); Ga.id = "inf-rede-cena"; c().body.appendChild(Ga);
Ga.addEventListener("click", function (Ha) { var Ia = Ha.target; while (Ia && Ia !== Ga && !(Ia.getAttribute && Ia.getAttribute("data-ir3"))) Ia = Ia.parentNode; if (Ia && Ia !== Ga) ya(Ia.getAttribute("data-ir3")); });
Ga.addEventListener("input", function (Ha) { var Ia = Ha.target; if (Ia && Ia.getAttribute && Ia.getAttribute("data-ir3") === "t") { s.k = Number(Ia.value); if (s.cena) s.cena.atualizar(s.k, s.modo, K()); wa(); } });
}
return Ga;
}
function wa() { var Ga = o("ir3-leg"), Ha = f(); if (!Ga || !s.sim) return; var Ia = Ha.limites(s.m, s.sim, s.modo, s.k), Ja = Ha.legenda(s.modo, Ia, K()); Ga.innerHTML = "<b>" + Ja.titulo + " (" + Ja.un + ") " + P(s.k) + "</b> " + m(Ja.min, 1) + " <span style='display:inline-block;width:120px;height:9px;vertical-align:middle;border:1px solid #888;background:linear-gradient(90deg," + Ja.stops.map(function (Ka) { return Ka.cor + " " + Math.round(Ka.f * 100) + "%"; }).join(",") + ")'></span> " + m(Ja.max, 1); }
function xa() {
var Ga = va(), Ha = s.sim ? s.sim.passos.length : 1;
Ga.innerHTML = "<b>Rede de água na cena 3D</b><button data-ir3='modo'>Mapa: " + (s.modo === "pressao" ? "pressão" : "velocidade") + "</button><button data-ir3='raiox' title='Mostra o tubo enterrado por dentro do terreno'>Raio-X: " + (s.raioX !== false ? "ligado" : "desligado") + "</button>" + (Ha > 1 ? "<input type='range' data-ir3='t' min='0' max='" + (Ha - 1) + "' value='" + s.k + "'>" : "") + "<span id='ir3-leg' class='ir-leg'></span>" + (a.InfCenaSolidos ? a.InfCenaSolidos.botoesHtml("ir3", s) : "") + "<button data-ir3='janela'>Voltar à janela</button><button data-ir3='desligar'>Desligar</button>";
wa();
}
function ya(Ga) {
if (a.InfCenaSolidos && a.InfCenaSolidos.acaoUI(Ga, s, { religar: function () { Aa(true); za(); }, redesenhar: xa, trecho: function () { return s.m && s.m.trechos.filter(function (Ia) { return Ia.tipo === "tubo"; })[0] ? s.m.trechos.filter(function (Ia) { return Ia.tipo === "tubo"; })[0].id : null; }, terreno: u, msg: aa })) return;
if (Ga === "modo") { s.modo = s.modo === "pressao" ? "velocidade" : "pressao"; xa(); if (s.cena) s.cena.atualizar(s.k, s.modo, K()); }
else if (Ga === "raiox") { s.raioX = s.raioX === false; if (s.cena) s.cena.raioX(s.raioX); xa(); }
else if (Ga === "janela") { Aa(true); var Ha = o("inf-rede"); if (Ha) Ha.style.display = "flex"; s.aberto = true; Ba(); }
else if (Ga === "desligar") Aa();
}
function za() { if (a.InfJanela) a.InfJanela.voltar(b);
var Ga = g(), Ha = Ga && Ga.cenaApresentacao ? Ga.cenaApresentacao() : null;
if (!s.sim) { if (!N()) return false; }
if (!Ha) { aa("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
var Ia = f().cena3d(Ha, s.m, s.sim, { prof: n(s.prof) || 0, exag: 8, raioX: s.raioX !== false, esquematico: s.esquematico === true, terreno: u() }); if (!Ia.ok) { aa(Ia.motivo); return false; }
s.cena = Ia; Ia.atualizar(s.k, s.modo, K()); try { if (Ga.desenharSempre) Ga.desenharSempre(true); } catch (Ka) {}
var Ja = o("inf-rede"); if (Ja) Ja.style.display = "none"; xa(); va().style.display = "flex"; return true;
}
function Aa(Ga) {
var Ha = o("inf-rede-cena"); if (Ha) Ha.style.display = "none";
if (s.cena) { try { s.cena.destruir(); } catch (Ka) {} s.cena = null; try { var Ia = g(); if (Ia && Ia.desenharSempre) Ia.desenharSempre(false); } catch (Ka) {} }
if (!Ga) { s.aberto = true; var Ja = o("inf-rede"); if (Ja) { Ja.style.display = "flex"; Ba(); } }
}
function Ba() { if (!s.aberto) return; V(); Y(); $(); ka(); fa(); Ca(); }
function Ca() { var Ga = o("ir-msg"); if (Ga) Ga.textContent = s.msg.join("\n"); }
function Da() {
if (b && a.InfJanela && a.InfJanela.destacada(b)) { try { b.ownerDocument.defaultView.focus(); } catch (Ga) {} return true; }
if (!c() || !e() || !f()) return false;
if (!s.m) { if (!S()) s.m = z(); }
s.aberto = true; V(); o("inf-rede").style.display = "flex";
try { if (a.InfJanela) a.InfJanela.adotar(o("inf-rede"), { tipo: "inf-rede", aoFechar: Ea, aoRedimensionar: fa }); } catch (Ga) {}
Ba(); a.setTimeout(Ba, 60); return true;
}
function Ea() { if (a.InfJanela) a.InfJanela.voltar(b); s.tocando = false; if (s.sujo && s.m && i(s.m.nos).length) { try { R(); } catch (Ha) {} } Aa(true); s.aberto = false; var Ga = o("inf-rede"); if (Ga) Ga.style.display = "none"; }
var Fa = {
ativo: h, abrir: Da, fechar: Ea, atualizar: Ba, calcular: N, _U: s, _dados: na, _terreno: u, _exemplo: M, _acao: oa, _salvar: R, _carregar: S,
carregarModelo: function (Ga, Ha) { s.m = r(Ga); s.nome = Ha || s.nome; if (s.m.opcoes && s.m.opcoes.formula) s.formula = s.m.opcoes.formula; if (s.m.opcoes && l(s.m.opcoes.duracao)) s.duracao = String(s.m.opcoes.duracao); J(); Ba(); return true; },
configurar: function (Ga) { Object.keys(Ga || {}).forEach(function (Ha) { if (Ha === "crit") Object.keys(Ga.crit).forEach(function (Ia) { s.crit[Ia] = String(Ga.crit[Ia]); }); else s[Ha] = Ga[Ha]; }); s.sujo = true; Ba(); },
aba: function (Ga) { s.aba = Ga; $(); fa(); }, modo: function (Ga) { s.modo = Ga; $(); fa(); }, instante: function (Ga) { s.k = Ga; ka(); fa(); }, cena3d: function (Ga) { return Ga === false ? (Aa(), true) : za(); },
registrar: function (Ga) {
var Ha = a.BimRibbon;
if (!h() || !Ha || !e() || !Ga) return false;
Ha.acrescentar("massa-terreno", "Massa e terreno", "Rede de água", [
{ id: "inf-rede-abrir", rotulo: "Rede de\nágua", icone: "planta", grande: true, dica: "Desenhe a rede pública de abastecimento (nós, tubos, reservatório) sobre o terreno, calcule pelo método do gradiente global (regime permanente ou período de 24 h), veja o mapa de pressão e de velocidade na planta e na cena 3D, dimensione com os critérios que você informar, levante os quantitativos e gere memorial e pranchas." }
], "anotar");
Ga["inf-rede-abrir"] = function () { Da(); return true; };
return true;
}
};
a.InfRedeUI = Fa;
if (typeof module !== "undefined" && module.exports) module.exports = Fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
