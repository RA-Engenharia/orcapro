/*RA:45391fc171369a2e1a1f193178c9369b:0094810f403bf87a58de19ab3f8fec4e*/
(function (a) {
"use strict";
function b(xa, ya) { return !!xa && Object.prototype.hasOwnProperty.call(xa, ya); }
function c(xa) { return Object.prototype.toString.call(xa) === "[object Array]"; }
function d(xa) { return c(xa) ? xa : []; }
function e(xa) { return (typeof a[xa] !== "undefined") ? a[xa] : null; }
function f() { return (typeof Cronograma !== "undefined") ? Cronograma : e("Cronograma"); }
function g() { return (typeof Util !== "undefined") ? Util : e("Util"); }
function h() {
if (typeof GanttUI !== "undefined") return GanttUI;
var xa = e("GanttUI"); if (xa) return xa;
if (typeof require === "function" && typeof module !== "undefined") { try { return require("./ganttui.js"); } catch (ya) { return null; } }
return null;
}
function i(xa, ya) {
if (typeof a[xa] !== "undefined" && a[xa]) return a[xa];
if (typeof require === "function" && typeof module !== "undefined") { try { return require(ya); } catch (za) { return null; } }
return null;
}
function j() { var xa = i("Paineis", "./paineis.js"); return (xa && typeof xa.limitar === "function") ? xa : null; }
function k() { var xa = i("Modulo", "./modulo.js"); return (xa && typeof xa.secao === "function" && typeof xa.aviso === "function") ? xa : null; }
function l(xa) {
var ya = k();
if (ya) return ya.secao(xa);
return '<section class="mod-sec' + (xa.classe ? " " + o(xa.classe) : "") + '">' + (xa.titulo ? '<div class="mod-sec-cab"><div><h2>' + o(xa.titulo) + '</h2>' +
(xa.sub ? '<p class="mod-sub">' + o(xa.sub) + '</p>' : '') + '</div>' + (xa.acoesHtml ? '<div class="mod-sec-acoes">' + xa.acoesHtml + '</div>' : '') + '</div>' : '') +
'<div class="mod-sec-corpo">' + (xa.corpoHtml || "") + '</div></section>';
}
function m(xa) {
var ya = k();
if (ya) return ya.aviso(xa);
var za = /^(info|alerta|erro|ok)$/.test(xa.tom || "") ? xa.tom : "info";
return '<div class="mod-aviso mod-aviso-' + za + '" role="' + (za === "erro" ? "alert" : "status") + '"><div class="mod-aviso-txt">' + (xa.titulo ? '<b>' + o(xa.titulo) + '</b>' : '') +
(xa.textoHtml || (xa.texto ? '<span>' + o(xa.texto) + '</span>' : '')) + '</div>' + (xa.acaoHtml ? '<div class="mod-aviso-acao">' + xa.acaoHtml + '</div>' : '') + '</div>';
}
function n(xa) { var ya = Number(xa); return isFinite(ya) ? ya : 0; }
function o(xa) {
var ya = g();
if (ya && ya.esc) return ya.esc(xa);
return String(xa == null ? "" : xa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\x22/g, "&quot;").replace(/\x27/g, "&#39;");
}
var p = [
[/\bem\s+\x60ops\x60/g, "na lista"], [/\bde\s+\x60ops\x60/g, "da lista"], [/\x60ops\x60/g, "a lista"],
[/\x60CronoSeq\.sugerir\(\)\.ligacoes\[\]\.dependeDe\x60/g, "as ligações que precisam vir antes, na sugestão de sequência de obra"],
[/\bde\s+\x60dependeDe\x60/g, "que precisam vir antes"], [/\x60dependeDe\x60/g, "as ligações que precisam vir antes"],
[/\bem\s+\x60limites\x60/g, "na tabela de limites"], [/\x60limites\x60/g, "a tabela de limites"],
[/\bde\s+nota\.itens\b/g, "de cada checagem"], [/\bnota\.itens\b/g, "a lista de checagens"]
];
function q(xa) {
var ya = String(xa == null ? "" : xa), za;
for (za = 0; za < p.length; za++) ya = ya.replace(p[za][0], p[za][1]);
return ya;
}
function r(xa) { return o(q(xa)); }
function s(xa) {
var ya = g();
if (ya && ya.fmtMoeda) return ya.fmtMoeda(xa);
return "R$ " + (Math.round((xa || 0) * 100) / 100).toFixed(2).replace(".", ",");
}
function t(xa, ya) {
var za = g();
if (za && za.fmtPct) return za.fmtPct(xa, ya == null ? 1 : ya);
return (Math.round((xa || 0) * 10) / 10).toFixed(ya == null ? 1 : ya).replace(".", ",") + "%";
}
function u(xa) { var ya = (typeof Icones !== "undefined") ? Icones : e("Icones"); try { return ya && ya.get ? ya.get(xa, 15) : ""; } catch (za) { return ""; } }
function v(xa) { return ("0" + xa).slice(-2); }
function w(xa) { return !!xa && typeof xa.getTime === "function" && !isNaN(xa.getTime()); }
function x(xa) { return w(xa) ? v(xa.getDate()) + "/" + v(xa.getMonth() + 1) + "/" + xa.getFullYear() : "—"; }
function y(xa, ya) { return w(xa) ? v(xa.getDate()) + "/" + v(xa.getMonth() + 1) + (ya ? "/" + String(xa.getFullYear()).slice(2) : "") : "—"; }
function z(xa) { return (Math.round(xa * 10) / 10).toFixed(1); }
function A(xa, ya) {
var za = g(), Aa = Number(xa) || 0;
if (za && za.fmtNum) return za.fmtNum(Aa, ya);
return (Math.round(Aa * Math.pow(10, ya)) / Math.pow(10, ya)).toFixed(ya).replace(".", ",");
}
function B(xa) { var ya = /^0*(\d+)(?:\.0+)?$/.exec(String(xa == null ? "" : xa).trim()); return ya ? String(parseInt(ya[1], 10)) : null; }
function C(xa, ya) { xa = String(xa == null ? "" : xa); return xa.length > ya ? xa.slice(0, ya - 1) + "…" : xa; }
function D(xa) {
xa = String(xa == null ? "" : xa);
if (/T\d/.test(xa)) { var ya = new Date(xa); if (w(ya)) return x(ya); }
var za = /^(\d{4})-(\d{2})-(\d{2})/.exec(xa);
return za ? za[3] + "/" + za[2] + "/" + za[1] : "—";
}
function E(xa, ya) {
var za = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(xa == null ? "" : xa));
return za ? za[3] + "/" + za[2] + (ya ? "/" + za[1].slice(2) : "") : "—";
}
function F(xa, ya) { var za = Number(xa); return (xa == null || xa === "" || !isFinite(za)) ? "—" : t(za, ya == null ? 1 : ya); }
function G(xa) { var ya = Number(xa); if (xa == null || !isFinite(ya)) return "—"; return (ya > 0 ? "+" : (ya < 0 ? "−" : "")) + A(Math.abs(ya), 1) + " p.p."; }
function H(xa) {
var ya = Number(xa);
if (xa == null || !isFinite(ya)) return "";
if (ya === 0) return "término no dia da linha de base";
return "término " + Math.abs(ya) + " dia(s) útil(eis) " + (ya > 0 ? "depois" : "antes") + " da linha de base";
}
function I(xa) {
if (!xa) return '<span class="muted">—</span>';
var ya = b(S, xa) ? S[xa] : [xa, "#64748b"];
var za = { "#15803d": "bom", "#0d6ebd": "info", "#b91c1c": "mau" }[ya[1]] || "neutro";
return '<span class="cx-sit cx-sit-' + za + '">' + o(ya[0]) + '</span>';
}
function J(xa) {
var ya = xa.previstoPct, za = xa.realPct, Aa = xa.desvioPP;
if (ya == null && za == null) return '<span class="muted">—</span>';
function Ba(Ea) { var Fa = Number(Ea); return isFinite(Fa) ? Math.max(0, Math.min(100, Fa)) : 0; }
var Ca = Aa == null ? "" : (Aa < 0 ? "cx-pp-mau" : "cx-pp-bom");
var Da = xa.realOrigem ? ' <span class="muted cx-pr-org">(' + o(String(xa.realOrigem)) + ')</span>' : '';
return '<span>previsto ' + F(ya) + ' · real ' + F(za) + Da + (Aa != null ? ' · <b class="' + Ca + '">' + o(G(Aa)) + '</b>' : '') + '</span>' +
'<div class="cx-mb" title="barra = executado; traço = previsto na data">' + (za != null ? '<i style="width:' + z(Ba(za)) + '%"></i>' : '') + (ya != null ? '<em style="left:' + z(Ba(ya)) + '%"></em>' : '') + '</div>';
}
function K(xa) {
xa = String(xa == null ? "" : xa).trim();
if (!xa) return NaN;
if (xa.indexOf(",") > -1) xa = xa.replace(/\./g, "").replace(",", ".");
return /^[+\-]?\d+(\.\d+)?$/.test(xa) ? parseFloat(xa) : NaN;
}
var L = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var M = ["etapa", "subetapa", "servico"];
var N = ["etapa", "folha", "servico"];
var O = { etapa: "Etapa", subetapa: "Subetapa", servico: "Serviço" };
var P = [
{ id: "cronograma", nome: "Cronograma" },
{ id: "fisico", nome: "Físico-financeiro" },
{ id: "real", nome: "Previsto × Realizado", fase: 3 },
{ id: "parametros", nome: "Parâmetros" }
];
var Q = 3;
var R = { ok: 1, "sem-diarios": 1, "sem-inicio": 1 };
var S = {
"concluida": ["concluída", "#15803d"], "adiantada": ["adiantada", "#0d6ebd"], "no prazo": ["no prazo", "#15803d"],
"atrasada": ["atrasada", "#b91c1c"], "nao iniciada": ["não iniciada", "#64748b"], "atrasada (não iniciada)": ["atrasada (não iniciada)", "#b91c1c"]
};
var T = {
usuario: ["✎", "Duração digitada por você"],
ia: ["IA", "Duração sugerida pela IA"],
exec: ["Hh", "Duração do Hh SINAPI (aba Execução → Enviar ao cronograma)"],
subetapas: ["∑", "Duração = vão das subetapas (modo executivo)"],
estimado: ["≈", "Estimada pelo agente: equipe-dias ÷ equipes"],
semBase: ["—", "Sem serviço com quantidade: 1 dia"],
categoria: ["≈", "Produtividade da categoria (heurística do agente)"],
custoMO: ["R$", "Custo de mão de obra ÷ R$/dia-equipe informado por você"],
custoEstimado: ["R$", "Sem categoria nem MO: 35% do custo como mão de obra ÷ R$/dia-equipe (estimativa)"]
};
var U = "#b91c1c", V = "#94a3b8", W = "#b45309", X = "#1e293b", Y = "#64748b";
var Z = "#0d6ebd";
var _ = "#6d28d9";
function $(xa, ya) { var za = Number(xa); return isFinite(za) ? za : ya; }
function aa(xa) { return !!xa && typeof xa === "object" && !c(xa); }
function ba(xa) { var ya = new Date(xa); return ya.getFullYear() + "-" + v(ya.getMonth() + 1) + "-" + v(ya.getDate()); }
function ca(xa) { return '<i class="cx-gleg-am cx-gleg-' + xa + '" aria-hidden="true"></i>'; }
var da =
".cx-comoler{margin:10px 0 0;font-size:var(--t-micro,12px);color:var(--texto-fraco,#516375)}" +
".cx-comoler>summary{cursor:pointer;color:var(--aco,#0d6ebd);font-weight:var(--p-medio,500);width:max-content}" +
".cx-comoler>summary:focus-visible{outline:2px solid var(--aco-claro,#3d92cb);outline-offset:2px;border-radius:4px}" +
".cx-comoler p{margin:6px 0 0;line-height:1.5;max-width:880px}" +
".cx-comoler>.cx-legenda{margin-top:6px;line-height:1.55}";
var ea =
".cx-gleg{display:flex;gap:4px 16px;flex-wrap:wrap;align-items:center;margin-top:8px;font-size:var(--t-micro,12px);color:var(--texto-fraco,#516375)}" +
".cx-gleg>span{display:inline-flex;align-items:center;white-space:nowrap}" +
".cx-gleg-am{display:inline-block;width:16px;height:0;margin-right:6px;flex:0 0 auto;border-top:2px solid var(--linha-forte,#7e95aa)}" +
".cx-gleg-crit{border-top-color:var(--graf-alerta,#b91c1c)}" +
".cx-gleg-int{border-top:2px dashed var(--texto-fraco,#516375)}" +
".cx-gleg-resumo{height:5px;border:0;background:var(--texto,#111d2b)}" +
".cx-gleg-folga,.cx-gleg-base,.cx-gleg-t,.cx-gleg-cal{width:12px;height:10px;border:1px dashed var(--linha-forte,#7e95aa);border-radius:2px}" +
".cx-gleg-base{border-color:var(--texto-fraco,#516375);background:var(--surface-3,#e5ecf4)}" +
".cx-gleg-t{border:1.5px dashed var(--graf-d,#7c3aed)}" +
".cx-gleg-cal{border:0;background:var(--surface-3,#e5ecf4)}" +
".cx-gleg-real{height:4px;border:0;background:var(--texto,#111d2b);opacity:.6}" +
".cx-gleg-falta,.cx-gleg-feito{height:8px;border:0;background:var(--graf-prev,#94a8bd)}.cx-gleg-falta{opacity:.35}" +
".cx-gleg-hoje{border-top:2px dashed var(--graf-aviso,#b45309)}" +
".cx-gleg-nota{color:var(--texto-fraco,#516375)}" +
".cx-gleg-alerta{color:var(--graf-alerta,#b91c1c);white-space:normal!important}" +
".cx-gleg-uso{display:inline-block}" +
".cx-gleg-uso>summary{cursor:pointer;color:var(--aco,#0d6ebd);font-weight:var(--p-medio,500)}" +
".cx-gleg-uso>summary:focus-visible{outline:2px solid var(--aco-claro,#3d92cb);outline-offset:2px;border-radius:4px}" +
".cx-gleg-uso[open]{display:block;flex-basis:100%}" +
".cx-gleg-uso>span{display:block;margin-top:4px;line-height:1.5}";
var fa =
ea + da +
".cx-barra{display:flex;justify-content:space-between;align-items:center;gap:4px 8px;flex-wrap:wrap;margin:0 0 6px}" +
".cx-subs,.cx-acoes{display:flex;gap:6px;flex-wrap:wrap;align-items:center}" +
".cx-acoes{gap:2px;margin-left:auto}" +
".cx-sub{border:0;border-bottom:2px solid transparent;background:transparent;color:var(--texto-fraco,#516375);border-radius:0;padding:7px 12px 5px;font:inherit;font-size:13.5px;line-height:18px;font-weight:500;cursor:pointer}" +
".cx-sub:not(.on):hover{color:var(--texto,inherit);border-bottom-color:var(--linha,#c9d6e4)}" +
".cx-sub.on{color:var(--aco,#0d6ebd);border-bottom-color:var(--aco,#0d6ebd);font-weight:600}" +
".cx-sub:focus-visible{outline:2px solid var(--aco-claro,#5aa9e6);outline-offset:-2px}" +
".cx-faixa{font-size:12px;margin:0 0 6px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}" +
".cx-chip{display:inline-flex;align-items:center;border:1px solid var(--linha,#c9d6e4);border-radius:999px;padding:2px 10px;line-height:18px}" +
".cx-seg{display:inline-flex;gap:4px;flex-wrap:wrap;vertical-align:middle}" +
".cx-seg button{border:1px solid var(--linha,#c9d6e4);background:transparent;border-radius:var(--raio-ctl,8px);padding:6px 12px;font:inherit;font-size:13.5px;line-height:18px;font-weight:400;cursor:pointer;color:inherit}" +
".cx-seg button:not(.on):hover{background:var(--surface-2,#eef2f7);border-color:var(--linha-forte,#7e95aa)}" +
".cx-seg button.on{background:var(--aco,#0d6ebd);border-color:var(--aco,#0d6ebd);color:var(--sobre-aco,#fff);font-weight:600}" +
".cx-toggle{display:inline-flex;gap:8px;align-items:center;border:1px solid var(--linha,#c9d6e4);background:transparent;color:inherit;border-radius:var(--raio-ctl,8px);padding:6px 12px 6px 6px;font:inherit;font-size:13.5px;line-height:18px;font-weight:400;cursor:pointer}" +
"@media (max-width:820px){.cx-sub,.cx-seg button,.cx-toggle{min-height:40px}}" +
".cx-prazo{font-size:var(--t-med,17px);font-weight:600}" +
".cx-rotulo{font-size:12px;font-weight:500}" +
".cx-nota{font-size:12px}" +
".cx .pill.cx-pill-crit{background:rgba(185,28,28,.08);color:var(--graf-alerta,#b91c1c)}" +
".cx .pill.cx-pill-ciclo{background:rgba(245,158,11,.13);color:var(--graf-aviso,#b45309)}" +
".cx .pill.cx-pill-opc{background:rgba(100,116,139,.12);color:var(--texto-fraco,#516375)}" +
".cx .pill.cx-pill-marco{background:rgba(100,116,139,.12);color:var(--texto,#111d2b)}" +
".cx .pill.cx-cat{color:var(--texto,#111d2b)}" +
".cx-mini{font-size:12px}" +
".cx-toggle .cx-knob{width:28px;height:16px;border-radius:99px;background:var(--linha,#c9d6e4);position:relative;flex:none}" +
".cx-toggle .cx-knob:after{content:'';position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff}" +
".cx-toggle.on{border-color:var(--aco,#0d6ebd)}" +
".cx-toggle.on .cx-knob{background:var(--aco,#0d6ebd)}" +
".cx-toggle.on .cx-knob:after{left:14px}" +
".cx-gantt{overflow-x:auto;max-width:100%}" +
".cx .cs{padding:12px 14px;margin:0 0 10px}" +
".cs-cab{display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap}" +
".cs-nota{flex:0 0 auto;border:2px solid var(--linha,#c9d6e4);border-radius:12px;padding:8px 14px;text-align:center;min-width:132px}" +
".cs-num{font-size:var(--t-hero,32px);font-weight:600;line-height:1;font-variant-numeric:tabular-nums}" +
".cs-den{font-size:13.5px;color:var(--texto-fraco,#64748b)}" +
".cs-rot{display:block;font-size:12px;font-weight:600;margin-top:2px}" +
".cs-sub{display:block;font-size:12px;color:var(--texto-fraco,#64748b);margin-top:2px}" +
".cs-formula{flex:1 1 320px;min-width:0;font-size:12px;line-height:1.45}" +
".cs-f{color:var(--texto-fraco,#64748b);margin:2px 0 6px}" +
".cs-teto{color:var(--graf-alerta,#b91c1c);font-weight:600;margin:4px 0}" +
".cs-res,.cs-na,.cs-crit{margin:6px 0 0;padding:6px 10px;border-radius:8px;background:var(--surface-2,#eef2f7)}" +
".cs-acoes{flex:0 0 auto;display:flex;flex-direction:column;gap:6px;align-items:stretch}" +
".cs-piores{margin-top:10px;border-top:1px solid var(--linha,#c9d6e4);padding-top:8px}" +
".cs-piores h5{margin:0 0 2px;font-size:13.5px}" +
".cs-criterio{margin:0 0 6px;font-size:12px;color:var(--texto-fraco,#64748b)}" +
".cs-lista{margin:0;padding-left:20px;font-size:13.5px}" +
".cs-lista li{margin-bottom:7px;line-height:1.45}" +
".cs-pill{display:inline-block;border-radius:999px;padding:0 7px;font-size:12px;font-weight:600;vertical-align:middle}" +
".cs-ir{border:0;background:transparent;color:var(--aco,#0d6ebd);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;padding:0;text-decoration:underline}" +
".cs-dias{white-space:nowrap;font-variant-numeric:tabular-nums}" +
".cs-acao,.cs-heu{font-size:12px;color:var(--texto-fraco,#64748b)}" +
".cx .cs-chip{border:1px solid var(--linha,#c9d6e4);background:transparent;font:inherit;font-size:12px;font-weight:600;line-height:18px;cursor:pointer;padding:2px 10px;font-variant-numeric:tabular-nums}" +
".cs-chip:hover{background:rgba(13,110,189,.08)}" +
".cs-acoes{flex-wrap:wrap;min-width:0}" +
".cs-tog{border:0;background:transparent;color:inherit;font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;padding:0;margin-right:8px}" +
".cs-det{margin:2px 0 4px}" +
".cs-det>summary{cursor:pointer;font-size:12px;font-weight:600;color:var(--aco,#0d6ebd)}" +
".cs-dias{display:inline-block;background:var(--surface-2,#eef2f7);border-radius:6px;padding:0 6px;font-weight:600;margin-right:4px}" +
".nr{margin:0 0 10px;padding:9px 12px;border-left:3px solid var(--aco,#0d6ebd);border-radius:0 8px 8px 0;background:var(--surface-2,#eef2f7)}" +
".nr-cab{font-size:12px;font-weight:600;margin-bottom:3px}" +
".nr-txt{margin:0;font-size:13.5px;line-height:1.55}" +
".nr-falta{margin-top:6px;font-size:11.5px;color:var(--texto-fraco,#64748b)}" +
".nr-sem{border-left-color:#b45309;font-size:12.5px}" +
".cx-mpp-tag{font-weight:600;font-size:12px;letter-spacing:.2px}" +
".sq-carimbo,.sq-eco{font-size:12.5px;margin:0 0 8px;padding:7px 10px;border-radius:8px;background:var(--surface-2,#eef2f7);line-height:1.45}" +
".sq-lista{display:flex;flex-direction:column;gap:6px;max-height:46vh;overflow:auto}" +
".sq-item{display:flex;gap:9px;align-items:flex-start;border:1px solid var(--linha,#c9d6e4);border-radius:8px;padding:7px 10px;cursor:pointer;font-size:12.5px}" +
".sq-item.laco{border-color:#b4530955;background:rgba(245,158,11,.08)}" +
".sq-corpo{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto}" +
".sq-cat,.sq-niv{font-size:10.5px;border:1px solid var(--linha,#c9d6e4);border-radius:99px;padding:0 6px;color:var(--texto-fraco,#64748b)}" +
".sq-porque{color:var(--texto-fraco,#64748b);line-height:1.4}" +
".sq-linha{display:flex;gap:10px;flex-wrap:wrap;align-items:baseline;font-size:11.5px}" +
".sq-dias{font-weight:600}.sq-dias.bom{color:#15803d}.sq-dias.ruim{color:#b45309}" +
".sq-nd,.sq-conf,.sq-hoje{color:var(--texto-fraco,#64748b)}" +
".sq-laco{color:#b45309;font-weight:600}" +
".sq-dep,.sq-aviso,.sq-espera{font-size:11.5px;color:#b45309}" +
".sq-mais,.rp-mais{margin-top:8px;font-size:12.5px}" +
".sq-mais summary,.rp-mais summary{cursor:pointer;font-weight:600}" +
".rp-cab{font-size:13px;margin:0 0 8px}" +
".rp-ord{font-size:12.5px;margin:0 0 6px}" +
".rp-lista{display:flex;flex-direction:column;gap:6px;max-height:44vh;overflow:auto}" +
".rp-item{display:flex;gap:9px;align-items:flex-start;border:1px solid var(--linha,#c9d6e4);border-radius:8px;padding:7px 10px;cursor:pointer;font-size:12.5px}" +
".rp-corpo{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto}" +
".rp-tipo{font-size:10.5px;border:1px solid var(--linha,#c9d6e4);border-radius:99px;padding:0 6px}" +
".rp-dias{color:#15803d}" +
".rp-crit,.rp-porque,.rp-custo,.rp-parcial{font-size:11.5px;color:var(--texto-fraco,#64748b);line-height:1.4}" +
".rp-custo,.rp-parcial{color:#b45309}" +
".rp-comb{margin-top:8px;padding:7px 10px;border-radius:8px;background:var(--surface-2,#eef2f7);font-size:12.5px;line-height:1.45}" +
".dx-lista{display:flex;flex-direction:column;gap:8px}" +
".dx-item{border:1px solid var(--linha,#c9d6e4);border-radius:8px;padding:9px 12px}" +
".dx-item.off{opacity:.75;background:var(--surface-2,#eef2f7)}" +
".dx-nome{font-size:13px}" +
".dx-o{font-size:12px;color:var(--texto-fraco,#64748b);margin:2px 0 6px;line-height:1.4}" +
".dx-acao{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px}" +
".dx-bloq{font-size:12px;color:#b45309}" +
".dx-relato{margin:8px 0;padding:8px 11px;border-radius:8px;background:var(--surface-2,#eef2f7);font-size:12.5px;line-height:1.45}" +
".cx-mpp-sem{font-size:12px;color:var(--texto-fraco,#64748b);max-width:280px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
".cx-aviso{font-size:var(--t-peq,13.5px);line-height:1.5;margin:8px 0;padding:10px 14px;border:1px solid var(--linha,#c9d6e4);border-left:4px solid var(--amarelo,#aa6200);border-radius:var(--raio,10px);background:var(--card-bg,transparent)}" +
".cx-aviso .cx-lista{font-size:inherit}" +
".cx-tabela{overflow:auto;max-width:100%}" +
"table.tbl.cx-eap th,table.tbl.cx-eap td,table.tbl.cx-ff th,table.tbl.cx-ff td{padding:6px 8px;white-space:nowrap}" +
"table.tbl.cx-eap td.cx-nome{width:100%;min-width:300px;white-space:normal}" +
"table.tbl.cx-eap tr.cx-f td{font-size:13.5px}" +
"table.tbl.cx-eap tr.cx-s td{font-size:12px;color:var(--texto-fraco,#64748b)}" +
"table.tbl.cx-ff tr.cx-grupo td{font-weight:600;background:var(--surface-2,#eef2f7)}" +
".cx-n{color:var(--texto-fraco,#64748b);font-variant-numeric:tabular-nums;margin-right:4px}" +
".cx-chev{border:0;background:transparent;cursor:pointer;color:inherit;font:inherit;font-size:12px;width:20px;padding:0;margin-right:2px}" +
".cx-detsub{border:1px dashed var(--aco,#0d6ebd);background:transparent;color:var(--aco,#0d6ebd);border-radius:999px;font:inherit;font-size:12px;line-height:18px;padding:0 7px;margin-right:6px;cursor:pointer;white-space:nowrap}" +
"table.tbl.cx-eap tr.cx-f input.cell{border-color:var(--linha-forte,#b9c7d6);background:var(--surface,#fff)}" +
"table.tbl.cx-eap input.cell[readonly]{border-color:transparent;background:var(--surface-2,#eef2f7);cursor:not-allowed}" +
"table.tbl.cx-ff th:first-child,table.tbl.cx-ff td:first-child{position:sticky;left:0;z-index:1;background:var(--surface,#fff)}" +
"table.tbl.cx-ff tr.cx-grupo td:first-child{background:var(--surface-2,#eef2f7)}" +
".cx-barra .cx-faixa{margin:0;flex:1 1 100%;min-width:0}" +
".cx-faixa{row-gap:6px}" +
".cx-faixa .btn{flex:0 0 auto;white-space:nowrap}" +
".cx-chip{flex:0 1 auto;min-width:0;max-width:100%}" +
".cx-chip-txt{min-width:16em;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
".cx-modo{flex:1 1 100%;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
".cx-faixa-nota{flex:0 1 auto;min-width:8em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}" +
"@media (min-width:821px){.cx .card.cx-cartao .field input:not([type=checkbox]),.cx .card.cx-cartao .field select{padding:6px 8px;height:32px;font-size:13.5px;line-height:18px;border-radius:var(--raio-ctl,8px)}}" +
".cx .card.cx-cartao .field select{padding-right:20px;background-position:right 7px center}" +
"@media (min-width:821px){.cx .card.cx-cartao .field select{padding-left:6px}}" +
".cx .card.cx-cartao .field label.cx-lb{font-size:12px;font-weight:500;margin-bottom:2px}" +
".cx .card.cx-cartao .field .cx-c-ini{width:130px}.cx .card.cx-cartao .field .cx-c-eq{width:52px}.cx .card.cx-cartao .field .cx-c-dias{width:50px}" +
".cx .card.cx-cartao .field .cx-c-paral{width:100px}.cx .card.cx-cartao .field .cx-c-custo{width:72px}" +
".cx-fer-grupo{display:flex;align-items:flex-end;flex-wrap:nowrap;gap:6px;position:relative}" +
".cx-fer{display:inline-block}" +
".cx-fer>summary{list-style:none}" +
".cx-fer>summary::-webkit-details-marker{display:none}" +
".cx-fer-quadro{position:absolute;z-index:30;top:calc(100% + 4px);left:0;width:260px;background:var(--surface,#fff);color:var(--texto,#111d2b);border:1px solid var(--linha,#c9d6e4);border-radius:10px;box-shadow:var(--sombra-lg,0 10px 24px rgba(15,39,64,.15));padding:10px}" +
".cx .cx-fer-quadro textarea{display:block;width:100%;min-height:128px;font:inherit;font-family:var(--fonte-num,monospace);font-size:13.5px;line-height:1.5;padding:6px 8px;border:1px solid var(--linha-forte,#7e95aa);border-radius:var(--raio-ctl,8px);background-color:var(--surface,#fff);color:var(--texto,#111d2b)}" +
".cx-fer-dica{font-size:12px;color:var(--texto-fraco,#516375);margin:6px 0 0;line-height:1.45}" +
"@media (max-width:820px){.cx-fer-grupo{display:contents}.cx-fer{display:block}.cx-fer-quadro{position:static;width:auto;margin-top:6px}}" +
"table.tbl.cx-eap input.cell.cx-in{box-sizing:border-box;height:32px;padding:6px 7px;font-size:13.5px;line-height:18px;text-align:right;border:1px solid var(--linha-forte,#7e95aa);border-radius:var(--raio-ctl,8px);background:var(--surface,#fff)}" +
"table.tbl.cx-eap input.cell.cx-in.cx-in-dig{border-color:var(--aco,#0d6ebd)}" +
"table.tbl.cx-eap input.cell.cx-in[readonly]{border-color:transparent;background:var(--surface-2,#eef2f7)}" +
"table.tbl.cx-eap input.cell.cx-in:focus{border-color:var(--aco,#0d6ebd);box-shadow:0 0 0 3px rgba(46,111,158,.13);outline:none}" +
"table.tbl.cx-eap input.cx-in[data-cron-dur],table.tbl.cx-eap input.cx-in[data-crono-sub-dur]{width:60px}" +
"table.tbl.cx-eap input.cx-in[data-crono-sub-eq]{width:48px}" +
"table.tbl.cx-eap input.cx-in[data-cron-pred]{width:84px}table.tbl.cx-eap input.cx-in[data-crono-sub-pred]{width:96px}" +
".cx-legenda{font-size:12px;margin-top:6px}" +
".cx-legenda .cx-fonte{cursor:default;margin:0 3px 0 0}" +
".gx{--gx-lw:300px;position:relative;border:1px solid var(--linha,#e2e8f0);border-radius:8px;background:#fff;color:#0f172a;margin:0 0 2px}" +
".gx [hidden]{display:none!important}" +
".gx-cab{display:flex;align-items:stretch;background:#f8fafc;border-bottom:1px solid #e2e8f0;border-radius:7px 7px 0 0;overflow:hidden;position:relative}" +
".gx-fixa{position:absolute;left:var(--gx-lw);top:0;height:15px;line-height:15px;padding:0 6px 0 3px;font-size:9.5px;font-weight:600;color:#334155;background:#f8fafc;border-right:1px solid #e2e8f0;border-bottom-right-radius:4px;pointer-events:none;white-space:nowrap;z-index:2}" +
".gx-canto{flex:0 0 var(--gx-lw);box-sizing:border-box;display:flex;gap:4px;align-items:center;padding:4px 6px;border-right:1px solid #e2e8f0;min-width:0;overflow:hidden}" +
".gx-regua{flex:1 1 auto;min-width:0;overflow:hidden}" +
".gx-regua-in{height:30px}" +
".gx-corpo{display:flex;align-items:stretch;position:relative;border-radius:0 0 7px 7px;overflow:hidden}" +
".gx-nomes{flex:0 0 var(--gx-lw);box-sizing:border-box;overflow:hidden;border-right:1px solid #e2e8f0;background:#fff}" +
".gx-plot{flex:1 1 auto;min-width:0;overflow:auto;outline:none;background:#fff}" +
".gx-plot:focus-visible{box-shadow:inset 0 0 0 2px var(--aco,#0d6ebd)}" +
".gx-plot-in{position:relative}" +
".gx-pegando{cursor:grabbing}" +
".gx-hit[data-gx-drag],.gx-alca,.gx-liga{touch-action:none}" +
".gx-fantasma{position:absolute;z-index:3;pointer-events:none;border:1.5px dashed #0f172a;background:rgba(15,23,42,.10);border-radius:3px;box-sizing:border-box}" +
".gx-dica{position:absolute;z-index:5;pointer-events:none;background:#0f172a;color:#fff;font-size:11.5px;line-height:1.4;padding:4px 8px;border-radius:6px;white-space:pre-line;max-width:300px;box-shadow:0 2px 8px rgba(15,23,42,.35)}" +
".gx-zb{flex:0 0 auto;border:1px solid #cbd5e1;background:#fff;color:#0f172a;border-radius:var(--raio-ctl,8px);width:28px;height:28px;padding:0;line-height:1;font:inherit;font-size:15px;cursor:pointer}" +
".gx .gx-zs{flex:1 1 auto;min-width:0;border:1px solid #cbd5e1;background-color:#fff;color:#0f172a;border-radius:var(--raio-ctl,8px);font:inherit;font-size:12px;line-height:18px;height:28px;min-height:0;padding:0 22px 0 8px;background-position:right 7px center;max-width:98px}" +
".gx-undo{flex:1 1 auto;min-width:0;border:1px solid var(--aco,#0d6ebd);background:#fff;color:var(--aco,#0d6ebd);border-radius:var(--raio-ctl,8px);font:inherit;font-size:12px;line-height:18px;height:28px;padding:0 8px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
"body.gx-arrastando,body.gx-arrastando *{cursor:grabbing!important;-webkit-user-select:none;user-select:none}" +
".cx-fonte{display:inline-block;min-width:14px;font-family:var(--fonte,sans-serif);font-size:12px;font-weight:600;color:var(--aco,#0d6ebd);cursor:help;margin-left:3px}" +
".cx-card{margin-bottom:12px}" +
".cx-card h4{margin:0 0 8px;font-size:15px}" +
".cx-lista{margin:4px 0 0;padding-left:18px;font-size:13.5px;line-height:1.6}" +
".cx-modo{background:rgba(13,110,189,.10);border:1px solid rgba(13,110,189,.40);border-radius:8px;padding:2px 8px}" +
".cx-chipnum{font-variant-numeric:tabular-nums}" +
".hx{--gx-lw:300px;position:relative;border:1px solid var(--linha,#e2e8f0);border-radius:8px;background:#fff;color:#0f172a;margin:6px 0 0}" +
".hx-cab{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:4px 8px;background:#f8fafc;border-bottom:1px solid #e2e8f0;border-radius:7px 7px 0 0;font-size:12px;color:#0f172a}" +
".hx-cab.so{border-bottom:0;border-radius:7px}" +
".hx:has(>.hx-cab.so:only-child){background:transparent}" +
".hx>.hx-cab.so{background:var(--card-bg,#f8fafc);color:var(--texto,#0f172a);padding:6px 10px}" +
".hx>.hx-cab.so>.muted{font-size:var(--t-micro,12px)}" +
".hx>.hx-cab.so .hx-tog{flex:0 0 auto;font-size:13.5px}" +
".hx-tog{border:0;background:transparent;color:inherit;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;padding:2px 4px;border-radius:6px}" +
".hx-tog:hover{background:rgba(13,110,189,.10)}" +
".hx-corpo{display:flex;align-items:stretch;border-radius:0 0 7px 7px;overflow:hidden}" +
".hx-eixo{flex:0 0 var(--gx-lw);box-sizing:border-box;overflow:hidden;border-right:1px solid #e2e8f0;background:#fff}" +
".hx-plot{flex:1 1 auto;min-width:0;overflow:hidden;background:#fff}" +
".hx-plot.rola{overflow-x:auto}" +
".hx-plot-in{position:relative}" +
".hx-regua{font-size:11.5px;line-height:1.55;margin:4px 0 0;padding:6px 9px;border:1px solid var(--linha,#c9d6e4);border-radius:8px;background:var(--surface-2,#eef2f7)}" +
".hx-regua b{font-variant-numeric:tabular-nums}" +
".fx-plot{overflow:auto;max-width:100%;border:1px solid var(--linha,#e2e8f0);border-radius:8px;background:#fff;margin:6px 0 0}" +
".fx-in{position:relative}" +
".hx-f{display:block;color:var(--texto-fraco,#64748b)}" +
".hx-f b{color:inherit;font-weight:600}" +
".hx-leg{display:flex;gap:10px;flex-wrap:wrap;font-size:11px;margin:4px 0 0;color:var(--texto-fraco,#64748b);align-items:center}" +
".hx-am{display:inline-block;width:11px;height:11px;border-radius:2px;vertical-align:-1px;margin-right:4px}" +
".hx-link{border:0;background:transparent;color:var(--aco,#0d6ebd);font:inherit;font-size:11.5px;text-decoration:underline;cursor:pointer;padding:0}" +
".hx-cx{font-size:12px;line-height:1.6;margin:6px 0 0;padding:8px 10px;border:1px solid var(--linha,#c9d6e4);border-radius:8px}" +
".hx-cx h5{margin:0 0 4px;font-size:12.5px}" +
".hx-cx ul{margin:4px 0 0;padding-left:18px}" +
".hx-cx li{margin-bottom:2px}" +
".hx-tab{width:100%;border-collapse:collapse;font-size:11.5px;margin-top:4px}" +
".hx-tab th,.hx-tab td{text-align:left;padding:3px 6px;border-bottom:1px solid var(--linha,#e2e8f0);white-space:nowrap}" +
".hx-tab td.w{white-space:normal;width:100%}" +
".hx-rolagem{max-height:230px;overflow:auto}";
var ga =
".cx-evm{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:0;margin:0}" +
".cx-evm-col{padding:0 20px 0 0;min-width:0}" +
".cx-evm-col+.cx-evm-col{padding:0 0 0 20px;border-left:1px solid var(--linha,#c9d6e4)}" +
".cx-evm-t{font-weight:var(--p-forte,600);font-size:var(--t-peq,13.5px);margin:0 0 6px}" +
".cx-evm-tab{width:100%;border-collapse:collapse;font-size:var(--t-peq,13.5px)}" +
".cx-evm-tab tr+tr th,.cx-evm-tab tr+tr td{border-top:1px solid var(--linha,#c9d6e4)}" +
".cx-evm-tab th{width:44px;text-align:left;font-size:var(--t-micro,12px);letter-spacing:.4px;color:var(--texto-fraco,#516375);font-weight:var(--p-forte,600);padding:5px 6px 5px 0;vertical-align:baseline}" +
".cx-evm-tab th abbr{text-decoration:none;cursor:help}" +
".cx-evm-tab td{padding:5px 0;vertical-align:baseline}" +
".cx-evm-v{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap;padding-left:12px}" +
".cx-evm-mau .cx-evm-v{color:var(--vermelho,#d61f26);font-weight:var(--p-forte,600)}.cx-evm-bom .cx-evm-v{color:var(--verde,#15803d);font-weight:var(--p-forte,600)}" +
".cx-evm-cab{margin:0 0 8px;font-size:var(--t-micro,12px);color:var(--texto-fraco,#516375)}" +
"@media (max-width:720px){.cx-evm-col{padding:0}.cx-evm-col+.cx-evm-col{padding:14px 0 0;margin-top:14px;border-left:0;border-top:1px solid var(--linha,#c9d6e4)}}" +
".cx-evm-mot{font-size:var(--t-micro,12px);color:var(--texto-fraco,#516375);margin:10px 0 0;line-height:1.4}" +
da;
var ha =
".cx-pr{font-size:13px}" + ga + ea +
".cx-pr .cx-n{color:var(--texto-fraco,#64748b);font-variant-numeric:tabular-nums;margin-right:5px}" +
".cx-pr-cab{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;margin:0 0 8px;font-size:12.5px}" +
".cx-pr-comp .cx-kpis{display:grid;gap:8px;margin:0 0 10px;grid-template-columns:repeat(auto-fit,minmax(118px,1fr))}" +
".cx-pr-comp .cx-kpi{border:1px solid var(--linha,#c9d6e4);border-radius:10px;padding:8px 10px;background:var(--surface,#fff);min-width:0}" +
".cx-pr-comp .cx-kpi-rot{font-size:11px;color:var(--texto-fraco,#64748b);line-height:1.3}" +
".cx-pr-comp .cx-kpi-v{font-size:19px;font-weight:600;font-variant-numeric:tabular-nums;margin-top:2px}" +
".cx-pr-comp .cx-kpi-sub{font-size:11px;color:var(--texto-fraco,#64748b);margin-top:2px;line-height:1.3}" +
".cx-pr-acoes{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 4px}" +
".cx-pr-sec{margin:14px 0 6px;font-size:13px}" +
".cx-curva{display:block;width:100%;height:auto;background:transparent;border:1px solid var(--linha,#e2e8f0);border-radius:8px}" +
".cx-curva .cx-c-grade{stroke:var(--linha,#e2e8f0)}" +
".cx-curva .cx-c-txt{fill:var(--texto-fraco,#64748b);font-family:inherit}" +
".cx-curva .cx-c-base{stroke:var(--texto-fraco,#64748b)}" +
".cx-curva .cx-c-atual{stroke:var(--aco,#0d6ebd)}" +
".cx-curva .cx-c-exec{stroke:var(--verde,#15803d)}.cx-curva .cx-c-pto{fill:var(--verde,#15803d)}" +
".cx-leg{display:flex;gap:6px 18px;flex-wrap:wrap;font-size:var(--t-micro,12px);margin-top:8px;color:var(--texto-fraco,#64748b);align-items:center}" +
".cx-leg-am{display:inline-block;width:18px;height:0;vertical-align:middle;margin-right:6px;border-top:2px solid var(--texto-fraco,#64748b)}" +
".cx-leg-am.cx-leg-base{border-top-style:dashed}.cx-leg-am.cx-leg-atual{border-top-color:var(--aco,#0d6ebd)}.cx-leg-am.cx-leg-exec{border-top:3px solid var(--verde,#15803d)}" +
".cx-pr .cx-tabela,.cx-pr .cx-gantt{overflow-x:auto;max-width:100%}" +
"table.tbl.cx-pr-tab th,table.tbl.cx-pr-tab td{padding:5px 8px;white-space:nowrap;vertical-align:top}" +
"table.tbl.cx-pr-tab td.cx-nome{white-space:normal;min-width:220px;width:100%}" +
"table.tbl.cx-pr-tab tr.cx-pr-et td{font-weight:600}" +
".cx-pr-ind{display:inline-block;width:14px}" +
".cx-mb{position:relative;height:6px;border-radius:3px;background:var(--surface-2,#eef2f7);margin-top:3px;min-width:120px}" +
".cx-mb i{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--aco,#0d6ebd)}" +
".cx-mb em{position:absolute;top:-2px;bottom:-2px;width:2px;margin-left:-1px;background:var(--texto,#0f172a)}" +
".cx-pp-mau{color:var(--vermelho,#b91c1c)}.cx-pp-bom{color:var(--verde,#15803d)}" +
".cx-sit{display:inline-block;border-radius:99px;padding:1px 8px;font-size:11.5px;font-weight:600;white-space:nowrap;background:var(--surface-2,#eef2f7);color:var(--texto-fraco,#64748b)}" +
".cx-sit-mau{background:var(--tinta-alerta,rgba(214,31,38,.11));color:var(--vermelho,#b91c1c)}" +
".cx-sit-bom{background:var(--tinta-ok,rgba(21,128,61,.12));color:var(--verde,#15803d)}" +
".cx-sit-info{background:var(--tinta-aco,rgba(13,110,189,.12));color:var(--aco,#0d6ebd)}";
function ia(xa) { return M.indexOf(xa) > -1 ? xa : "subetapa"; }
var ja = [];
var ka = [];
var la = null;
function ma(xa) {
for (var ya = 0; ya < ja.length; ya++) if (ja[ya].id === xa) return ja[ya];
return null;
}
function na(xa) { for (var ya = 0; ya < P.length; ya++) if (P[ya].id === xa) return !(P[ya].fase && P[ya].fase > Q); return !!ma(xa); }
function oa(xa, ya, za) {
if (!xa) return false;
if (typeof xa.quando !== "function") return true;
try { return !!xa.quando(ya, za); } catch (Aa) { return false; }
}
function pa(xa) {
var ya = {}, za, Aa;
for (za in xa) if (b(xa, za)) { Aa = xa[za]; ya[za] = w(Aa) ? new Date(Aa.getTime()) : Aa; }
return ya;
}
function qa(xa) {
if (!xa) return xa;
var ya = pa(xa);
ya.etapas = d(xa.etapas).map(pa);
if (c(xa.atividades)) ya.atividades = xa.atividades.map(pa);
return ya;
}
var ra = { chave: null, v: null };
var sa = { chave: null, v: null };
var ta = { chave: null, v: null };
var ua = { chave: null, v: null };
function va(xa) {
var ya = d(xa && xa.atividades), za, Aa, Ba = 0, Ca = ya.length;
for (za = 0; za < Ca; za++) {
Aa = ya[za];
Ba += n(Aa.inicio) * 7 + n(Aa.fim) * 13 + n(Aa.equipeDias) * 3 + n(Aa.quantidade) * 0.5 +
String(Aa.nome == null ? "" : Aa.nome).length + String(Aa.codigo == null ? "" : Aa.codigo).length * 11;
}
return Ca + ":" + Math.round(Ba * 100) + ":" + n(xa && xa.totalDias) + ":" + ((xa && xa.dataInicio && xa.dataInicio.getTime) ? xa.dataInicio.getTime() : 0);
}
var wa = {
DETALHES: M,
SUBS: P,
FASE: Q,
CSS: fa,
CSS_EVM: ga,
preparar: function (xa, ya) {
ya = ya || {};
var za = (ya.tok != null && xa) ? String(ya.tok) + "|" + xa.id : null;
if (za && xa._planoDaObra) za += "|plano:" + xa._planoDaObra;
if (za && ra.chave === za) return this._copiaDados(ra.v);
var Aa = this._calcular(xa);
if (!za) return Aa;
ra.chave = za; ra.v = Aa;
return Aa;
},
_copiaDados: function (xa) { return { r: qa(xa.r), valores: xa.valores, ms: xa.ms, memo: true }; },
_calcular: function (xa) {
var ya = f(), za = (typeof Orcamento !== "undefined") ? Orcamento : e("Orcamento");
var Aa = Date.now(), Ba = null, Ca = null;
try { if (za && za.calcular) Ba = za.calcular(xa); } catch (Fa) { Ba = null; }
try { if (za && za.valoresEAP) Ca = za.valoresEAP(xa); }
catch (Fa) { Ca = { ok: false, motivo: "não consegui calcular o valor de venda por subetapa (" + String((Fa && Fa.message) || Fa) + ")" }; }
var Da = { eap: true };
if (Ba) Da.calc = Ba;
if (Ca && Ca.ok === true) Da.valores = Ca;
var Ea = ya.estimar(xa, null, Da);
return { r: Ea, valores: Ca, ms: Date.now() - Aa };
},
estado: function (xa, ya, za) {
var Aa = ya && ya.id, Ba = (ya && ya.cronograma && ya.cronograma.exec) || {};
function Ca(Oa) { return (xa && xa[Oa] && typeof xa[Oa] === "object" && b(xa[Oa], Aa)) ? xa[Oa][Aa] : null; }
var Da = Ca("_cronoSub"); if (!na(Da)) Da = "cronograma";
var Ea = Ca("_cronoDet");
if (M.indexOf(Ea) < 0) Ea = M.indexOf(Ba.detalhe) > -1 ? Ba.detalhe : "subetapa";
var Fa = Ca("_cronoAbertas"); if (!Fa || typeof Fa !== "object" || c(Fa)) Fa = {};
var Ga = Ca("_cronoFF") || {};
var Ha = Ca("_cronoZoom"); if (!Ha || typeof Ha !== "object" || c(Ha)) Ha = {};
var Ia = this.estadoUso(xa, za || (Aa != null ? "orc:" + Aa : ""));
var Ja = i("CronoPilha", "./cronopilha.js");
var Ka = (Ia.pilha && Ja && Ia.pilha.cursor > 0) ? { resumo: Ja.rotulo(Ia.pilha, "desfazer") } : null;
var La = Ca("_cronoHist"); if (!La || typeof La !== "object" || c(La)) La = {};
var Ma = Ca("_cronoSaude"); if (!Ma || typeof Ma !== "object" || c(Ma)) Ma = {};
var Na = (xa && xa._cronoMpp && typeof xa._cronoMpp === "object") ? xa._cronoMpp : null;
return { sub: Da, detalhe: Ea, abertas: Fa, mpp: Na, uso: Ia,
saude: { aberto: Ma.aberto === true, fundo: Ma.fundo === true, calculando: Ma.calculando === true },
zoom: { nivel: Ha.nivel || "auto", sel: Ha.sel == null ? -1 : Ha.sel, desfazer: (Ka && Ka.resumo) ? String(Ka.resumo) : "",
diasAjuste: (Number(Ha.diasAjuste) >= 1) ? Number(Ha.diasAjuste) : null },
hist: { aberto: La.aberto === true, periodo: La.periodo === "mes" ? "mes" : "semana",
teto: La.teto == null ? "" : String(La.teto), carregando: La.carregando === true,
fora: La.fora === true, lob: (La.lob === true || La.lob === false) ? La.lob : null,
fluxo: La.fluxo === true },
ff: { camada: N.indexOf(Ga.camada) > -1 ? Ga.camada : "etapa", modo: Ga.modo === "pct" ? "pct" : "valor" } };
},
obraDaCadeia: function (xa, ya, za, Aa) {
var Ba = {}, Ca = {}, Da = [], Ea = {}, Fa = xa, Ga = 0;
d(ya).forEach(function (Ua) { if (Ua && Ua.id) Ba[Ua.id] = Ua; });
while (Fa && Fa.id && !b(Ea, Fa.id) && Ga++ < 60) {
Ea[Fa.id] = true; Ca[Fa.id] = Da.length; Da.push(Fa);
var Ha = Fa.revisaoDe;
if (!Ha) break;
if (!b(Ba, Ha)) { if (!b(Ca, Ha)) Ca[Ha] = Da.length; break; }
Fa = Ba[Ha];
}
var Ia = {}, Ja = {}, Ka = [], La = {}, Ma = 0, Na;
d(ya).forEach(function (Ua) { if (Ua && Ua.id && Ua.revisaoDe) (Ia[Ua.revisaoDe] = Ia[Ua.revisaoDe] || []).push(Ua.id); });
for (Na in Ca) if (b(Ca, Na)) { Ja[Na] = true; Ka.push(Na); }
while (Ka.length && Ma++ < 5000) {
var Oa = Ka.shift();
d(Ia[Oa]).forEach(function (Ua) { if (!b(Ja, Ua)) { Ja[Ua] = true; Ka.push(Ua); } });
}
if (xa && xa.id) { Ka = [xa.id]; Ma = 0; while (Ka.length && Ma++ < 5000) { var Pa = Ka.shift(); d(Ia[Pa]).forEach(function (Ua) { if (!b(La, Ua)) { La[Ua] = true; Ka.push(Ua); } }); } }
var Qa = [], Ra = 0, Sa = [], Ta = 0;
d(za).forEach(function (Ua) {
if (!Ua || !Ua.orcamentoId) return;
if (b(Ca, Ua.orcamentoId)) {
if (Aa && !Aa(Ua)) { Ra++; return; }
var Va = Ca[Ua.orcamentoId];
Qa.push({ obra: Ua, nivel: Va, orcNumero: Da[Va] ? (Da[Va].numero || "") : "" });
return;
}
if (!b(Ja, Ua.orcamentoId)) return;
if (Aa && !Aa(Ua)) { Ta++; return; }
var Wa = Ba[Ua.orcamentoId];
Sa.push({ obra: Ua, orcId: String(Ua.orcamentoId), orcNumero: Wa ? (Wa.numero || "") : "", maisNova: b(La, Ua.orcamentoId) });
});
Qa.sort(function (Ua, Va) { return Ua.nivel - Va.nivel; });
return { obras: Qa, ocultas: Ra, cadeia: Da.length, cadeiaIds: Object.keys(Ca),
outras: Sa, ocultasOutras: Ta };
},
cadeiaIds: function (xa, ya) { return this.obraDaCadeia(xa, ya, [], null).cadeiaIds; },
linhas: function (xa, ya) {
ya = ya || {};
var za = ia(ya.detalhe), Aa = ya.abertas || {}, Ba = [], Ca = d(xa && xa.atividades);
if (!Ca.length || za === "etapa") {
d(xa && xa.etapas).forEach(function (Ea, Fa) { Ba.push({ tipo: "etapa", i: Fa, et: Ea, no: null }); });
return wa._linhasTomadas(Ba, xa, ya);
}
var Da = true;
Ca.forEach(function (Ea) {
if (Ea.tipo === "etapa") { Da = Aa[Ea.id] !== false; Ba.push({ tipo: "etapa", i: Ea.etapaIdx, et: xa.etapas[Ea.etapaIdx], no: Ea }); return; }
if (!Da) return;
if (Ea.tipo === "subetapa" || Ea.tipo === "soltos") { Ba.push({ tipo: "folha", no: Ea }); return; }
if (Ea.tipo === "servico" && za === "servico") Ba.push({ tipo: "servico", no: Ea });
});
return wa._linhasTomadas(Ba, xa, ya);
},
_linhasTomadas: function (xa, ya, za) {
if (typeof za.intercalar === "function") {
var Aa = za.intercalar(xa, ya);
if (c(Aa)) xa = Aa;
}
var Ba = za.manter;
if (Ba && typeof Ba === "object") {
xa = xa.filter(function (Ca) {
var Da = Ca && (Ca.no || Ca.et);
return !!Da && b(Ba, Da.id) && !!Ba[Da.id];
});
}
return xa;
},
temFolhas: function (xa) {
var ya = d(xa && xa.atividades);
for (var za = 0; za < ya.length; za++) if (ya[za].tipo === "subetapa" || ya[za].tipo === "soltos") return true;
return false;
},
temFilhos: function (xa, ya) {
var za = this.linhas(xa, { detalhe: ya, abertas: {} });
for (var Aa = 0; Aa < za.length; Aa++) if (za[Aa].tipo !== "etapa") return true;
return false;
},
gantt: function (xa, ya) {
ya = ya || {};
var za = f(), Aa = this;
if (!xa || !d(xa.etapas).length) return "";
var Ba = !!ya.papel, Ca = !!ya.limpo, Da = ia(ya.detalhe);
var Ea = (ya.pro && typeof ya.pro === "object" && ya.pro.e) ? ya.pro : null;
var Fa = Ea ? d(Ea.L) : this.linhas(xa, { detalhe: Da, abertas: ya.abertas, manter: ya.manter, intercalar: ya.intercalar });
var Ga = (ya.camadas && typeof ya.camadas === "object") ? ya.camadas : null;
var Ha = typeof ya.barraDe === "function" ? ya.barraDe : null;
if (!Ea && (ya.de != null || ya.ate != null)) Fa = Fa.slice(ya.de || 0, ya.ate == null ? Fa.length : ya.ate);
var Ia = (ya.base && typeof ya.base === "object") ? ya.base : null;
var Ja = (ya.realizado && typeof ya.realizado === "object") ? ya.realizado : null;
var Ka = {}, La = 0;
if (Ia) {
var Ma = null;
try { Ma = za && za.calendario ? za.calendario(xa) : null; } catch (Qb) { Ma = null; }
var Na = Math.ceil((xa.totalDias || 1) * 4) + 400;
var Oa = function (Qb) {
var Rb = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(Qb || ""));
if (!Rb || !Ma) return null;
var Sb = Ma.indice(new Date(+Rb[1], +Rb[2] - 1, +Rb[3]).getTime(), Na);
return Sb < 0 ? 0 : Sb;
};
Fa.forEach(function (Qb) {
var Rb = Qb.no ? Qb.no.id : Qb.et.id, Sb = b(Ia, Rb) ? Ia[Rb] : null;
if (!Sb || !Sb.ini) return;
var Tb = Oa(Sb.ini), Ub = Oa(Sb.fim || Sb.ini);
if (Tb == null || Ub == null) return;
if (Ub < Tb) Ub = Tb;
Ka[Rb] = { i: Tb, f: Ub, di: Sb.ini, df: Sb.fim || Sb.ini };
if (Ub > La) La = Ub;
});
}
var Pa = Math.max(xa.totalDias || 1, La), Qa = Ba ? 20 : 24, Ra = 30, Sa = Ba ? 250 : 300;
var Ta = 1000, Ua = Ba ? 0 : 3;
var Va = Math.max(Ta, Sa + 14 + Math.ceil(Pa * Ua));
var Wa = Va - Sa - 14, Xa = Wa / Pa;
var Ya = Ra + Fa.length * Qa + 10, Za = (xa.params && xa.params.diasUteisSemana) || 5;
var _a = 0, $a = Fa.length - 1;
if (Ea) {
Qa = Ea.e.rowH; Ra = 0; Sa = 0;
Pa = Ea.e.dias; Xa = Ea.e.pxDia;
Va = Math.max(1, Ea.e.larguraConteudo); Wa = Va;
Ya = Math.max(Qa, Ea.e.alturaConteudo);
_a = Ea.jan.primeiraLinha; $a = Ea.jan.ultimaLinha;
}
var ab = Ea ? 0 : Ra - 2, bb = Ea ? Ya : Ya - 6;
function cb(Qb) { return Sa + Math.max(0, Math.min(Pa, Qb || 0)) * Xa; }
function db(Qb) { return Ra + Qb * Qa; }
function eb(Qb) { return db(Qb) + Qa / 2; }
var fb = {}, gb = {};
xa.etapas.forEach(function (Qb, Rb) { gb[Qb.id] = Rb + 1; });
Fa.forEach(function (Qb, Rb) { fb[Qb.no ? Qb.no.id : Qb.et.id] = Rb; });
var hb = Ea
? '<svg class="gantt' + (Da !== "etapa" ? ' gantt-exec' : '') + '" data-gx="plot-svg" width="' + z(Va) + '" height="' + z(Ya) +
'" viewBox="0 0 ' + z(Va) + ' ' + z(Ya) + '" style="display:block;background:#fff;font-family:inherit">'
: '<svg class="gantt gantt-exec" viewBox="0 0 ' + Va + ' ' + Ya + '" style="width:100%;' + (Va > Ta ? 'min-width:' + Va + 'px;' : '') +
'background:#fff;border:1px solid var(--linha,#e2e8f0);border-radius:8px;font-family:inherit">';
Fa.forEach(function (Qb, Rb) { if (Rb >= _a && Rb <= $a && Qb.tipo === "etapa" && Fa.length > xa.etapas.length) hb += '<rect x="0" y="' + db(Rb) + '" width="' + Va + '" height="' + Qa + '" fill="#f1f5f9"/>'; });
if (Ea && Ea.sel >= _a && Ea.sel <= $a) hb += '<rect x="0" y="' + db(Ea.sel) + '" width="' + z(Va) + '" height="' + z(Qa) + '" fill="#0d6ebd" fill-opacity="0.08"/>';
var ib = Ea ? Ea.cal : null;
if (!Ea) { try { ib = za && za.calendario ? za.calendario(xa) : null; } catch (Qb) { ib = null; } }
if (Ea) {
var jb = Ea.Gu ? Ea.Gu.regua(Ea.e, Ea.cal) : null;
d(jb && jb.marcas).forEach(function (Qb) {
hb += '<line x1="' + z(Qb.x) + '" y1="0" x2="' + z(Qb.x) + '" y2="' + z(Ya) + '" stroke="' + (Qb.forte ? "#cbd5e1" : "#eef2f7") + '" stroke-width="1"/>';
});
} else if (ib) {
var kb = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"], lb = -1, mb = -999;
for (var nb = 0; nb <= Pa; nb++) {
var ob = ib.dia(nb); if (!w(ob)) break;
var pb = ob.getFullYear() * 12 + ob.getMonth();
if (pb !== lb) {
var qb = cb(nb);
hb += '<line x1="' + z(qb) + '" y1="2" x2="' + z(qb) + '" y2="' + (Ya - 6) + '" stroke="#cbd5e1" stroke-width="1"/>';
if (qb - mb >= 34) { hb += '<text x="' + z(qb + 3) + '" y="11" font-size="9" fill="#475569">' + kb[ob.getMonth()] + '/' + String(ob.getFullYear()).slice(2) + '</text>'; mb = qb; }
lb = pb;
}
}
}
if (!Ea) {
var rb = Math.max(1, Math.ceil(Pa / Za)), sb = Math.max(1, Math.ceil(rb / Math.max(1, Math.floor(Wa / 34))));
for (var tb = 0; tb <= rb; tb += sb) {
var ub = cb(tb * Za);
hb += '<line x1="' + z(ub) + '" y1="' + (Ra - 4) + '" x2="' + z(ub) + '" y2="' + (Ya - 6) + '" stroke="#e2e8f0" stroke-width="1"/>';
if (tb < rb) hb += '<text x="' + z(ub + 3) + '" y="' + (Ra - 7) + '" font-size="8.5" fill="#94a3b8">S' + (tb + 1) + '</text>';
}
}
var vb = null;
if (!Ca) {
var wb = null;
try { wb = za.diaUtilDoCorte(xa, ya.hoje); } catch (Qb) { wb = null; }
if (wb != null && wb <= Pa) vb = cb(wb);
}
var xb = ya.rotHoje || "hoje";
if (vb != null) hb += '<line x1="' + z(vb) + '" y1="' + ab + '" x2="' + z(vb) + '" y2="' + bb + '" stroke="' + W + '" stroke-width="1.2" stroke-dasharray="4,3"><title>' + o(xb) + '</title></line>';
function yb(Qb) { return Qb && Qb.numero ? Qb.numero : ""; }
var zb = {};
d(xa.atividades).forEach(function (Qb) { zb[Qb.id] = Qb; });
function Ab(Qb, Rb) {
if (!Qb.preds || !Qb.preds.length) return Rb ? "início da obra" : "início da etapa";
if (Rb) return za.predsTexto(Qb, gb);
var Sb = {}; Qb.preds.forEach(function (Tb) { Sb[Tb] = yb(zb[Tb]); });
return za.predsTextoSub(Qb, Sb);
}
function Bb(Qb, Rb, Sb) {
var Tb = Rb + (Qb.marco ? " — MARCO (sem duração) · " + x(Qb.dataInicio)
: " — " + Qb.duracao + " dia(s) útil(eis) · " + x(Qb.dataInicio) + " → " + x(Qb.dataFim));
if (!Ca && Qb.tipo !== "servico") Tb += Qb.critico ? " · CRÍTICA (sem folga)" : " · folga de " + (Qb.folga || 0) + " dia(s)" + (w(Qb.dataLimite) ? ", até " + x(Qb.dataLimite) : "");
if (!Ca && Qb.tipo !== "servico") Tb += " · depende de: " + Ab(Qb, Sb);
if (Qb.tipo === "subetapa" || Qb.tipo === "soltos") {
if (Qb.escala === "escalada" && Qb.duracaoRede !== Qb.duracao) Tb += " · a rede das subetapas pede " + Qb.duracaoRede + " d; desenhada dentro da duração da etapa";
if (Qb.comprimida) Tb += " · ⚠ etapa curta demais: sobrepõe outra subetapa";
}
if (Qb.tipo === "servico" && T[Qb.fonte]) Tb += " · " + T[Qb.fonte][1];
return o(Tb);
}
if (!Ea) Fa.forEach(function (Qb, Rb) {
var Sb = Qb.no || Qb.et, Tb = Qb.no ? (Qb.no.prof || 0) : 0;
var Ub = Qb.no ? Qb.no.numero : String(Qb.i + 1), Vb = Sb.nome || "";
var Wb = C(Ub + " " + Vb, 48), Xb = db(Rb) + Qa / 2 + 3.5;
var Yb = Qb.tipo === "etapa" ? ' font-weight="600"' : (Sb.critico && !Ca ? ' font-weight="600"' : "");
var Zb = Qb.tipo === "servico" ? "#64748b" : (Qb.tipo === "etapa" ? "#0f172a" : "#334155");
hb += '<text x="' + (6 + Tb * 14) + '" y="' + Xb + '" font-size="' + (Qb.tipo === "servico" ? 9.5 : 10) + '" fill="' + Zb + '"' + Yb + '><title>' + o(Ub + " " + Vb) + '</title>' + o(Wb) + '</text>';
});
if (Ia) Fa.forEach(function (Qb, Rb) {
if (Rb < _a || Rb > $a) return;
var Sb = Qb.no ? Qb.no.id : Qb.et.id, Tb = b(Ka, Sb) ? Ka[Sb] : null;
if (!Tb) return;
hb += '<rect class="gantt-base" x="' + z(cb(Tb.i)) + '" y="' + (db(Rb) + 2) + '" width="' + z(Math.max(3, (Tb.f - Tb.i) * Xa)) + '" height="' + (Qa - 4) +
'" rx="3" fill="#cbd5e1" fill-opacity="0.35" stroke="#475569" stroke-width="1" stroke-dasharray="4,2"><title>' + o("linha de base: " + D(Tb.di) + " → " + D(Tb.df)) + '</title></rect>';
});
function Cb(Qb, Rb, Sb, Tb, Ub) {
if (!Ja || !b(Ja, Qb.id) || Ja[Qb.id] == null) return "";
var Vb = Math.max(0, Math.min(100, Number(Ja[Qb.id]) || 0));
if (!(Vb > 0)) return "";
return '<rect class="gantt-real" x="' + z(Rb) + '" y="' + Tb + '" width="' + z(Math.max(1, Sb * Vb / 100)) + '" height="' + Ub + '" fill="#0f172a" opacity="0.6"><title>' + o("executado: " + t(Vb, 1)) + '</title></rect>';
}
var Db = (Ga || Ha) ? { r: xa, L: Fa, X: cb, yRow: db, yc: eb, rowH: Qa, pxDia: Xa, dias: Pa, W: Va, h: Ya,
lin0: _a, lin1: $a, pro: Ea, papel: Ba, limpo: Ca, labelW: Sa, top: Ra, cal: ib, idx: fb, detalhe: Da } : null;
if (Ga && typeof Ga.antes === "function") hb += String(Ga.antes(Db) || "");
var Eb = "", Fb = ' stroke="#fff" stroke-width="2.4" paint-order="stroke"';
var Gb = "";
Fa.forEach(function (Qb, Rb) {
if (Rb < _a || Rb > $a) return;
var Sb = Qb.no || Qb.et, Tb = db(Rb), Ub = Sb.cor || (za.cat(Sb.categoria) || {}).cor || V;
var Vb = (Qb.no ? Qb.no.numero : String(Qb.i + 1)) + " " + (Sb.nome || "");
var Wb = Qb.tipo === "etapa", Xb = Wb && Qb.no && Qb.no.papel === "resumo" && Da !== "etapa";
var Yb = !!Sb.critico && !Ca;
if (Qb.tipo === "servico" && (Sb.semBase || Sb.inicio == null)) {
hb += '<text x="' + (Sa + 4) + '" y="' + (Tb + Qa / 2 + 3) + '" font-size="8.5" fill="#94a3b8">sem quantidade — sem barra</text>';
return;
}
var Zb = cb(Sb.inicio), _b = Math.max(3, (Math.min(Pa, Sb.fim) - Math.max(0, Sb.inicio)) * Xa);
if (Ea) Gb += Aa._gxAlcas(Ea, Qb, Sb, Rb, Zb, _b, Tb, Qa, Bb(Sb, Vb, Wb));
if (Ha) {
var $b = Ha(Sb, { geo: Db, l: Qb, i: Rb, x: Zb, w: _b, y0: Tb, rot: Vb, ehEtapa: Wb, resumo: Xb, crit: Yb, titulo: Bb(Sb, Vb, Wb) });
if ($b != null) { hb += String($b); return; }
}
if (Sb.marco) {
var ac = Tb + Qa / 2, bc = Qb.tipo === "servico" ? 5 : 7;
hb += '<polygon class="gantt-marco' + (Yb ? ' gantt-critica' : '') + '" points="' + z(Zb) + ',' + (ac - bc) + ' ' + z(Zb + bc) + ',' + ac + ' ' + z(Zb) + ',' + (ac + bc) + ' ' + z(Zb - bc) + ',' + ac + '" fill="' + (Yb ? U : '#0f172a') + '"><title>' + Bb(Sb, Vb, Wb) + '</title></polygon>';
return;
}
if (Xb) {
var cc = Tb + Qa / 2 - 4, dc = Zb + _b;
hb += '<rect class="gantt-resumo' + (Yb ? ' gantt-critica' : '') + '" x="' + z(Zb) + '" y="' + cc + '" width="' + z(_b) + '" height="5" fill="' + X + '"' + (Yb ? ' stroke="' + U + '" stroke-width="1.2"' : '') + '><title>' + Bb(Sb, Vb, true) + '</title></rect>';
hb += Cb(Sb, Zb, _b, cc + 5, 3);
hb += '<polygon class="gantt-colchete" points="' + z(Zb) + ',' + cc + ' ' + z(Zb + 6) + ',' + cc + ' ' + z(Zb) + ',' + (cc + 10) + '" fill="' + X + '"/>';
hb += '<polygon class="gantt-colchete" points="' + z(dc - 6) + ',' + cc + ' ' + z(dc) + ',' + cc + ' ' + z(dc) + ',' + (cc + 10) + '" fill="' + X + '"/>';
Eb += '<text x="' + z(Math.min(Va - 26, dc + 4)) + '" y="' + (cc + 6) + '" font-size="8.5" fill="#475569"' + Fb + ' pointer-events="none">' + Sb.duracao + 'd</text>';
return;
}
var ec = Qb.tipo === "servico" ? 7 : (Wb ? 16 : 13), fc = Tb + (Qa - ec) / 2;
var gc = Sb.folga || 0;
if (gc > 0 && !Ca && Qb.tipo !== "servico") {
var hc = Math.max(2, Math.min(gc, Pa - Sb.fim) * Xa);
if (hc > 0) hb += '<rect class="gantt-folga" x="' + z(Zb + _b) + '" y="' + fc + '" width="' + z(hc) + '" height="' + ec + '" rx="3" fill="' + Ub + '" fill-opacity="0.13" stroke="' + Ub + '" stroke-opacity="0.55" stroke-dasharray="3,3"><title>folga: pode ir até ' + x(Sb.dataLimite) + ' sem atrasar a obra</title></rect>';
}
var ic = Qb.tipo === "servico" ? "gantt-serv" : ("gantt-barra" + (Qb.tipo === "folha" ? " gantt-folha" : "") + (Yb ? " gantt-critica" : ""));
hb += '<rect class="' + ic + '" x="' + z(Zb) + '" y="' + fc + '" width="' + z(_b) + '" height="' + ec + '" rx="' + (Qb.tipo === "servico" ? 2 : 3) + '" fill="' + Ub + '" opacity="' + (Qb.tipo === "servico" ? 0.55 : 0.92) + '"' +
(Yb && Qb.tipo !== "servico" ? ' stroke="' + U + '" stroke-width="1.4"' : '') + '><title>' + Bb(Sb, Vb, Wb) + '</title></rect>';
if (Qb.tipo !== "servico") hb += Cb(Sb, Zb, _b, fc + ec - 4, 4);
if (Qb.tipo !== "servico") {
if (_b >= 30) Eb += '<text x="' + z(Zb + _b - 4) + '" y="' + (fc + ec / 2 + 3) + '" font-size="8.5" font-weight="600" fill="#fff" text-anchor="end" pointer-events="none">' + Sb.duracao + 'd</text>';
else Eb += '<text x="' + z(Math.min(Va - 24, Zb + _b + 3)) + '" y="' + (fc + ec / 2 + 3) + '" font-size="8.5" fill="#64748b"' + Fb + ' pointer-events="none">' + Sb.duracao + 'd</text>';
}
});
function Hb(Qb, Rb, Sb, Tb, Ub, Vb, Wb, Xb) {
return Aa.caminhoElo("TI", Qb, Rb, Sb, Tb, { cor: Ub, cls: Vb, larg: Wb, tracejada: Xb, labelW: Sa, rowH: Qa });
}
function Ib(Qb, Rb) { return Ea && (Qb < _a || Qb > $a) && (Rb < _a || Rb > $a); }
var Jb = ya.eloRotulos !== false, Kb = h();
function Lb(Qb, Rb, Sb) { return { px: cb(Qb === "II" || Qb === "IT" ? Rb.inicio : Rb.fim), sx: cb(Qb === "TT" || Qb === "IT" ? Sb.fim : Sb.inicio) }; }
function Mb(Qb, Rb) { return (Qb === "TT" || Qb === "IT") ? Qb : (Rb && Qb === "II" ? "II" : "TI"); }
function Nb(Qb, Rb, Sb, Tb, Ub) {
if (!Jb) return null;
if (Qb === "TI") return (Sb != null && Ub >= Tb + 12) ? ((Sb >= 0 ? "+" : "") + Sb + "d") : null;
var Vb = Rb != null ? Rb : 0;
return Qb + (Vb > 0 ? "+" + Vb + "d" : (Vb < 0 ? Vb + "d" : ""));
}
function Ob(Qb, Rb, Sb, Tb, Ub) {
return '<text class="gantt-lag" x="' + z((Rb + Sb) / 2) + '" y="' + (Tb - 4) + '" font-size="8.5" fill="' + Ub + '" text-anchor="middle" pointer-events="none">' + o(Qb) + '</text>';
}
if (!Ca) Fa.forEach(function (Qb, Rb) {
var Sb = Qb.no || Qb.et;
if (Qb.tipo === "etapa" || Qb.tipo === "extra") {
(Sb.preds || []).forEach(function (Ub) {
var Vb = fb[Ub]; if (Vb == null || Ib(Rb, Vb)) return;
var Wb = Fa[Vb], Xb = Wb.no || Wb.et;
var Yb = (Sb.predTipoRede && Sb.predTipoRede[Ub]) || ((Qb.tipo === "extra" && Sb.predTipo && Sb.predTipo[Ub]) || "TI");
var Zb = (Kb ? Kb.eloAperta(Sb, Xb, Ub, xa.params)
: Sb.inicio === Math.max(0, Xb.fim + ((Sb.predDesloc && Sb.predDesloc[Ub] != null) ? Sb.predDesloc[Ub] : -Math.floor(((xa.params && xa.params.paralelismo) || 0) * Xb.duracao)))) && Sb.critico && Xb.critico;
var _b = Qb.tipo === "extra" || Wb.tipo === "extra";
var $b = Zb ? U : (_b ? _ : V);
var ac = Lb(Yb, Xb, Sb);
hb += Aa.caminhoElo(Mb(Yb, false), ac.px, eb(Vb), ac.sx, eb(Rb),
{ cor: $b, cls: "gantt-dep" + (Zb ? " gantt-dep-critica" : "") + (_b ? " cx-dep-t" : ""), larg: Zb ? 1.8 : 1.1, tracejada: _b, labelW: Sa, rowH: Qa, limite: Va - 2 });
var bc = Sb.predLag && Sb.predLag[Ub];
var cc = (Sb.predLagTipo && Sb.predLagTipo[Ub] != null) ? Sb.predLagTipo[Ub] : null;
var dc = Nb(Yb, cc, bc == null ? null : bc, ac.px, ac.sx);
if (dc) hb += Ob(dc, ac.px, ac.sx, eb(Vb), $b);
});
if (Sb.predTipoRede || Sb.predLagTipo) {
var Tb = {};
[Sb.predTipoRede, Sb.predLagTipo].forEach(function (Ub) {
if (!Ub) return;
Object.keys(Ub).forEach(function (Vb) {
if (b(Tb, Vb) || (Sb.preds || []).indexOf(Vb) > -1) return;
Tb[Vb] = 1;
var Wb = fb[Vb]; if (Wb == null || Ib(Rb, Wb)) return;
var Xb = Fa[Wb].no || Fa[Wb].et; if (!Xb || Xb.inicio == null) return;
var Yb = (Sb.predTipoRede && Sb.predTipoRede[Vb]) || "TI";
var Zb = Lb(Yb, Xb, Sb);
hb += Aa.caminhoElo(Mb(Yb, false), Zb.px, eb(Wb), Zb.sx, eb(Rb),
{ cor: Z, cls: "gantt-dep cx-dep-cruz", larg: 1.2, tracejada: true, labelW: Sa, rowH: Qa, limite: Va - 2 });
var _b = Nb(Yb, Sb.predLagTipo ? Sb.predLagTipo[Vb] : null, null, Zb.px, Zb.sx);
if (_b) hb += Ob(_b, Zb.px, Zb.sx, eb(Wb), Z);
});
});
}
d(Sb.porExtras).forEach(function (Ub) {
if (!Ub || Ub.id == null) return;
var Vb = fb[Ub.id]; if (Vb == null || Ib(Rb, Vb)) return;
var Wb = Fa[Vb].no || Fa[Vb].et; if (!Wb || Wb.inicio == null) return;
var Xb = Ub.tipo || "TI", Yb = Lb(Xb, Wb, Sb);
hb += Aa.caminhoElo(Mb(Xb, false), Yb.px, eb(Vb), Yb.sx, eb(Rb),
{ cor: _, cls: "gantt-dep cx-dep-t", larg: 1.2, tracejada: true, labelW: Sa, rowH: Qa, limite: Va - 2 });
var Zb = Nb(Xb, Ub.lag != null ? Ub.lag : null, null, Yb.px, Yb.sx);
if (Zb) hb += Ob(Zb, Yb.px, Yb.sx, eb(Vb), _);
});
return;
}
if (Qb.tipo !== "folha") return;
(Sb.preds || []).forEach(function (Ub) {
var Vb = fb[Ub]; if (Vb == null || Ib(Rb, Vb)) return;
var Wb = Fa[Vb].no; if (!Wb || Wb.inicio == null) return;
var Xb = (Sb.predTipoRede && Sb.predTipoRede[Ub]) || ((Sb.predTipo && Sb.predTipo[Ub] === "II") ? "II" : "TI");
var Yb = Sb.critico && Wb.critico, Zb = Yb ? U : Y;
if (Xb === "II") {
var _b = cb(Wb.inicio), $b = cb(Sb.inicio), ac = db(Vb) + Qa - 4, bc = eb(Rb);
hb += Aa.caminhoElo("II", _b, ac, $b, bc, { cor: Zb, cls: "gantt-dep gantt-dep-int", larg: 1, tracejada: true, labelW: Sa, rowH: Qa });
} else if (Xb === "TI") hb += Hb(cb(Wb.fim), eb(Vb), cb(Sb.inicio), eb(Rb), Zb, "gantt-dep gantt-dep-int", 1, true);
else {
var cc = Lb(Xb, Wb, Sb);
hb += Aa.caminhoElo(Mb(Xb, true), cc.px, eb(Vb), cc.sx, eb(Rb),
{ cor: Zb, cls: "gantt-dep gantt-dep-int", larg: 1, tracejada: true, labelW: Sa, rowH: Qa, limite: Va - 2 });
}
var dc = (Sb.predTipoRede && Sb.predTipoRede[Ub]) || null;
if (dc && dc !== "TI") {
var ec = Nb(dc, Sb.predLagTipo ? Sb.predLagTipo[Ub] : null, null, cb(Wb.fim), cb(Sb.inicio));
if (ec) hb += Ob(ec, cb(Wb.fim), cb(Sb.inicio), eb(Vb), Zb);
}
});
});
if (Ga && typeof Ga.depois === "function") hb += String(Ga.depois(Db) || "");
hb += Eb + Gb + '</svg>';
if (Ea) return hb;
var Pb = Ba ? hb : '<div class="cx-gantt">' + hb + '</div>';
if (Ca || ya.semLegenda) return Pb;
return Pb + '<div class="cx-gleg">' +
'<span>' + ca("crit") + 'caminho crítico (sem folga)</span>' +
'<span>' + ca("dep") + 'dependência entre etapas</span>' +
'<span>' + ca("int") + 'dependência entre subetapas</span>' +
'<span>' + ca("resumo") + 'resumo da etapa</span>' +
'<span>' + ca("folga") + 'folga</span>' +
(Ia ? '<span>' + ca("base") + 'linha de base (o combinado)</span>' : '') +
(Ja ? '<span>' + ca("real") + 'executado (faixa escura no pé da barra)</span>' : '') +
(vb != null ? '<span>' + ca("hoje") + o(xb) + '</span>' : '') +
(Va > Ta ? '<span class="cx-gleg-nota">role o desenho para o lado para ver a obra inteira</span>' : '') +
'</div>';
},
caminhoElo: function (xa, ya, za, Aa, Ba, Ca) {
Ca = Ca || {};
var Da = Ca.cor, Ea = Ca.cls, Fa = Ca.larg, Ga, Ha;
var Ia = (Ca.corredor != null && isFinite(Number(Ca.corredor))) ? Number(Ca.corredor) : Ca.rowH / 2;
if (xa === "II") Ga = "M" + z(ya) + "," + za + " V" + Ba + " H" + z(Aa - 1);
else if (xa === "TI") {
if (Aa >= ya + 12) Ga = "M" + z(ya) + "," + za + " H" + z(Aa - 5) + " V" + Ba + " H" + z(Aa - 1);
else {
var Ja = za + (Ba > za ? Ia : -Ia), Ka = Math.max(Ca.labelW + 2, Aa - 6);
Ga = "M" + z(ya) + "," + za + " H" + z(ya + 5) + " V" + Ja + " H" + z(Ka) + " V" + Ba + " H" + z(Aa - 1);
}
} else if (xa === "TT" || xa === "IT") {
if (Aa <= ya - 12) Ga = "M" + z(ya) + "," + za + " H" + z(Aa + 5) + " V" + Ba + " H" + z(Aa + 1);
else {
var La = Math.max(Aa, ya) + 6, Ma = Number(Ca.limite);
if (isFinite(Ma) && Ma > Aa + 6) La = Math.min(Ma, La);
Ga = "M" + z(ya) + "," + za + " H" + z(La) + " V" + Ba + " H" + z(Aa + 1);
}
Ha = '<polygon points="' + z(Aa) + ',' + Ba + ' ' + z(Aa + 5) + ',' + (Ba - 3) + ' ' + z(Aa + 5) + ',' + (Ba + 3) + '" fill="' + Da + '"/>';
} else return "";
return '<path class="' + Ea + '" d="' + Ga + '" fill="none" stroke="' + Da + '" stroke-width="' + Fa + '"' + (Ca.tracejada ? ' stroke-dasharray="3,2"' : '') + ' opacity="0.9"/>' +
(Ha || '<polygon points="' + z(Aa) + ',' + Ba + ' ' + z(Aa - 5) + ',' + (Ba - 3) + ' ' + z(Aa - 5) + ',' + (Ba + 3) + '" fill="' + Da + '"/>');
},
GX_ROWH: 24,
GX_LABELW: 300,
GX_REGUA: 30,
GX_ALTURA: 520,
GX_BARRA: 14,
GX_GRADE_DUR: 50,
GX_GRADE_PRED: 84,
GX_GRADE_LARGURA: 1000,
GX_USO: 40,
GX_CABECALHO: 78,
GX_LEGENDA: 50,
detalheEfetivo: function (xa, ya) {
if (!c(xa && xa.atividades) || (xa.exec && xa.exec.erro)) return "etapa";
var za = ia(ya);
return (za !== "etapa" && this.temFilhos(xa, za)) ? za : "etapa";
},
ganttProLabelW: function (xa, ya, za) {
var Aa = Number(xa);
if (!isFinite(Aa) || Aa <= 0) return this.GX_LABELW;
if (Aa < 560) return Math.max(96, Math.round(Aa * 0.38));
var Ba = (ya != null) ? j() : null;
if (Ba) {
var Ca = Ba.limitar("gxNomes", ya, { larguraWidget: Aa, gradeW: Number(za) > 0 ? Number(za) : 0 });
if (Ca != null && isFinite(Ca) && Ca > 0) return Ca;
}
if (Aa < 920) return 200;
return this.GX_LABELW;
},
ganttProGradeW: function (xa, ya, za) {
if (xa !== true) return 0;
var Aa = Number(ya);
if (isFinite(Aa) && Aa > 0 && Aa < this.GX_GRADE_LARGURA) return 0;
var Ba = c(za) ? za : this.colunasGrade(null, null), Ca = 0, Da;
for (Da = 0; Da < Ba.length; Da++) Ca += Number(Ba[Da].larg) || 0;
return Ca;
},
GX_GRADE_CAL: 78,
GX_GRADE_PCT: 46,
GX_GRADE_DATA: 66,
COL_DUR: { campo: "dur", titulo: "Dur.", dica: "Duração em dias úteis (0 = marco)" },
COL_PRED: { campo: "pred", titulo: "Depende de", dica: "Nº das etapas (ou subetapas) que precisam terminar antes" },
colunasGrade: function (xa, ya) {
ya = ya || {};
if (ya.modoAv === "avancar") return [
{ campo: "pct", larg: this.GX_GRADE_PCT, corte: 6, titulo: "%", dica: "% concluído na data de corte (0 a 100)" },
{ campo: "ir", larg: this.GX_GRADE_DATA, corte: 10, titulo: "Início real", dica: "O dia em que a tarefa começou de verdade (dd/mm/aaaa)" },
{ campo: "fr", larg: this.GX_GRADE_DATA, corte: 10, titulo: "Fim real", dica: "O ÚLTIMO DIA TRABALHADO. Preencher aqui marca a tarefa como concluída (100%)" }
];
var za = [
{ campo: "dur", larg: this.GX_GRADE_DUR, corte: 6, titulo: this.COL_DUR.titulo, dica: this.COL_DUR.dica },
{ campo: "pred", larg: this.GX_GRADE_PRED, corte: 13, titulo: this.COL_PRED.titulo, dica: this.COL_PRED.dica }
];
var Aa = !!(ya && ya.cron && ya.cron.cal && c(ya.cron.cal.lista) && ya.cron.cal.lista.length);
if (Aa || (xa && xa.calendarios && d(xa.calendarios.lista).length))
za.push({ campo: "cal", larg: this.GX_GRADE_CAL, corte: 12, titulo: "Calendário", dica: "A frente em que esta linha trabalha (vazio = a régua da obra)" });
return za;
},
modoGrade: function (xa, ya) {
if (!ya || !ya.plano) return "planejar";
return ya.modoAv === "avancar" ? "avancar" : "planejar";
},
ganttProColW: function (xa) {
if (xa && Number(xa.colW) > 0) return Number(xa.colW);
if (xa && Number(xa.labelW) > 0) return Number(xa.labelW);
return this.GX_LABELW;
},
ganttProCorte: function (xa) { return Math.max(12, Math.round(Number(xa) / 6.25)); },
ganttProEstado: function (xa, ya) {
ya = ya || {};
var za = h(), Aa = f(), Ba = j(), Ca;
var Da = this.detalheEfetivo(xa, ya.detalhe);
var Ea = c(ya.L) ? ya.L : this.linhas(xa, { detalhe: Da, abertas: ya.abertas, intercalar: ya.intercalar,
manter: (ya.manter && typeof ya.manter === "object") ? ya.manter : null });
var Fa = null;
try { Fa = (Aa && Aa.calendario) ? Aa.calendario(xa) : null; } catch (Wa) { Fa = null; }
var Ga = [];
for (Ca = 0; Ca < Ea.length; Ca++) Ga.push(Ea[Ca].no ? Ea[Ca].no.id : Ea[Ca].et.id);
var Ha = this.modoGrade(xa, ya), Ia = this.colunasGrade(xa, { modoAv: Ha, cron: ya.cron });
var Ja = this.ganttProGradeW(ya.colunas === true, ya.larguraWidget, Ia);
var Ka = (Number(ya.labelW) > 0) ? Number(ya.labelW) : this.ganttProLabelW(ya.larguraWidget, ya.labelPref, Ja);
var La = Ka + Ja;
var Ma = Math.min(this.GX_ALTURA, Math.max(3, Ea.length) * this.GX_ROWH + this.GX_BARRA);
var Na = null;
if (!(Number(ya.alturaCaixa) > 0) && Ba) {
if (ya.modo === "preencher") {
Na = Ba.alturaPreencher({ janelaAltura: ya.janelaAltura, linhas: Ea.length, rowH: this.GX_ROWH, barra: this.GX_BARRA,
topoCorpo: ya.topoCorpo != null ? ya.topoCorpo : this.GX_CABECALHO, legenda: ya.legenda != null ? ya.legenda : this.GX_LEGENDA });
} else if (ya.alturaPref != null) {
Na = Ba.limitar("gxAltura", ya.alturaPref, { linhas: Ea.length, rowH: this.GX_ROWH, barra: this.GX_BARRA,
janelaAltura: ya.janelaAltura, cabecalho: this.GX_CABECALHO });
} else if (ya.modo === "tela") {
Na = Ba.alturaPreencher({ janelaAltura: ya.janelaAltura, linhas: Ea.length, rowH: this.GX_ROWH, barra: this.GX_BARRA,
topoCorpo: this.GX_TELA_TOPO, legenda: this.GX_LEGENDA });
}
}
var Oa = Math.max(120, Math.round(Number(ya.alturaCaixa) > 0 ? Number(ya.alturaCaixa)
: (Number(Na) > 0 ? Number(Na) : Ma)));
var Pa = Ba ? Ba.limitar("hxAltura", ya.hxAltura) : null;
var Qa = { e: null, L: Ea, cal: Fa, det: Da, labelW: Ka, gradeW: Ja, colW: La, alturaCaixa: Oa,
cols: Ia, modoAv: Ha, plano: !!ya.plano, cron: (ya.cron && typeof ya.cron === "object" && !c(ya.cron)) ? ya.cron : null,
barraDe: typeof ya.barraDe === "function" ? ya.barraDe : null, cam2A: typeof ya.camadas2A === "function" ? ya.camadas2A : null,
eloRotulos: ya.eloRotulos !== false,
hxAltura: (Number(Pa) > 0) ? Number(Pa) : this.HX_ALTURA,
fxPref: (ya.fxAltura != null) ? ya.fxAltura : null,
alcas: ya.alcas === true, alcaNomes: ya.alcaNomes !== false,
janelaAltura: (Number(ya.janelaAltura) > 0) ? Number(ya.janelaAltura) : null, modo: ya.modo === "preencher" ? "preencher" : "px",
sel: (ya.sel == null || !isFinite(Number(ya.sel))) ? -1 : Math.round(Number(ya.sel)),
travado: !!ya.travado,
desfazer: String(ya.desfazer == null ? "" : ya.desfazer), Gu: za, perm: {}, ctx: {}, ids: Ga, temHoje: false };
if (ya.realce || ya.contexto || ya.fora) {
Qa.uso = { achados: (ya.realce && typeof ya.realce === "object") ? ya.realce : null, atual: ya.atual == null ? null : String(ya.atual),
contexto: (ya.contexto && typeof ya.contexto === "object" && Object.keys(ya.contexto).length) ? ya.contexto : null,
fora: (ya.fora && typeof ya.fora === "object" && Object.keys(ya.fora).length) ? ya.fora : null };
Qa.camadas = this.camadaUso(Qa);
}
if (Qa.cam2A) Qa.camadas = { antes: Qa.camadas ? Qa.camadas.antes : null, depois: Qa.cam2A };
if (!za) { Qa.motivo = "O motor do Gantt interativo (js/ganttui.js) não carregou — o cronograma está sendo desenhado no modo simples."; return Qa; }
var Ra = za.estado({
nivel: ya.nivel, diasAjuste: ya.diasAjuste, dias: Math.max(1, Math.round(xa.totalDias || 1)), linhas: Ea.length, rowH: this.GX_ROWH,
largura: ya.largura, altura: (Number(ya.altura) > 0 ? ya.altura : Oa), labelW: La,
dpw: (xa.params && xa.params.diasUteisSemana) || 5, cal: Fa, idPorLinha: Ga,
scrollLeft: ya.scrollLeft, scrollTop: ya.scrollTop
});
Qa.e = Ra;
Qa.jan = za.janela(Ra);
try { var Sa = Aa.diaUtilDoCorte(xa, ya.hoje); Qa.temHoje = Sa != null && Sa <= Ra.dias; } catch (Wa) { Qa.temHoje = false; }
for (Ca = Qa.jan.primeiraLinha; Ca <= Qa.jan.ultimaLinha; Ca++) {
var Ta = Ea[Ca]; if (!Ta) continue;
var Ua = Ta.no || Ta.et, Va = za.ctxDoNo(xa, Ua, Da);
Va.travado = !!ya.travado;
Qa.ctx[String(Ga[Ca])] = Va;
Qa.perm[String(Ga[Ca])] = za.arrastavel(Ua, Va);
}
return Qa;
},
_gxAlcas: function (xa, ya, za, Aa, Ba, Ca, Da, Ea, Fa) {
var Ga = String(za.id), Ha = xa.perm[Ga] || { motivo: "" };
var Ia = Da + Ea / 2, Ja = !!za.marco;
var Ka = Ja ? Ba - 9 : Ba, La = Ja ? 18 : Math.max(8, Ca);
var Ma = Ha.mover ? " · arraste para mover" : (Ha.motivo ? " · " + Ha.motivo : "");
var Na = ' data-gx-id="' + o(Ga) + '" data-gx-lin="' + Aa + '"';
var Oa = '<rect class="gx-hit"' + Na + (Ha.mover ? ' data-gx-drag="mover" style="cursor:grab"' : '') +
' x="' + z(Ka) + '" y="' + z(Da) + '" width="' + z(La) + '" height="' + z(Ea) + '" fill="transparent">' +
'<title>' + Fa + o(Ma) + '</title></rect>';
if (Ha.inicio) Oa += '<rect class="gx-alca"' + Na + ' data-gx-drag="inicio" style="cursor:ew-resize" x="' + z(Ba - 3) + '" y="' + z(Da + 2) +
'" width="7" height="' + z(Ea - 4) + '" fill="transparent"><title>Arraste esta borda para mudar o INÍCIO (a duração acompanha).</title></rect>';
if (Ha.fim) Oa += '<rect class="gx-alca"' + Na + ' data-gx-drag="fim" style="cursor:ew-resize" x="' + z(Ba + Ca - 4) + '" y="' + z(Da + 2) +
'" width="7" height="' + z(Ea - 4) + '" fill="transparent"><title>Arraste esta borda para mudar a DURAÇÃO.</title></rect>';
if (Ha.ligar) Oa += '<circle class="gx-liga"' + Na + ' data-gx-drag="ligar" style="cursor:crosshair" cx="' + z(Ba + Ca + 6) + '" cy="' + z(Ia) +
'" r="3.6" fill="#fff" stroke="' + Z + '" stroke-width="1.4"><title>Arraste daqui até outra barra para dizer que ela depende desta.</title></circle>';
return Oa;
},
ganttProPartes: function (xa, ya, za) {
za = za || {};
return {
regua: this.ganttProRegua(ya),
nomes: this.ganttProNomes(xa, ya),
plot: (ya.camadas || ya.barraDe)
? this.gantt(xa, { detalhe: ya.det, abertas: za.abertas, hoje: za.hoje, rotHoje: za.rotHoje, pro: ya, semLegenda: true,
camadas: ya.camadas || null, barraDe: ya.barraDe || null, eloRotulos: ya.eloRotulos !== false })
: this.gantt(xa, { detalhe: ya.det, abertas: za.abertas, hoje: za.hoje, rotHoje: za.rotHoje, pro: ya, semLegenda: true }),
larguraConteudo: Math.max(1, ya.e ? ya.e.larguraConteudo : 1),
alturaConteudo: Math.max(ya.e ? ya.e.rowH : 24, ya.e ? ya.e.alturaConteudo : 24)
};
},
ganttProNomes: function (xa, ya) {
if (!ya || !ya.e) return "";
var za = ya.e, Aa = ya.L, Ba = ya.jan, Ca = this.ganttProColW(ya), Da = ya.labelW;
var Ea = Number(ya.gradeW) > 0 ? Number(ya.gradeW) : 0;
var Fa = Math.max(za.rowH, za.alturaConteudo), Ga = Aa.length > d(xa.etapas).length, Ha;
var Ia = !!e("GanttGradeUI") && Da >= 150;
var Ja = this.ganttProCorte(Da) - (Ia ? 2 : 0);
var Ka = '<svg class="gantt gx-nomes-svg" data-gx="nomes-svg" width="' + z(Ca) + '" height="' + z(Fa) +
'" viewBox="0 0 ' + z(Ca) + ' ' + z(Fa) + '" style="display:block;background:#fff;font-family:inherit">';
for (Ha = Ba.primeiraLinha; Ha <= Ba.ultimaLinha; Ha++) {
var La = Aa[Ha]; if (!La) continue;
var Ma = La.no || La.et, Na = La.no ? (La.no.prof || 0) : 0, Oa = Ha * za.rowH;
if (La.tipo === "etapa" && Ga) Ka += '<rect x="0" y="' + z(Oa) + '" width="' + z(Ca) + '" height="' + z(za.rowH) + '" fill="#f1f5f9"/>';
if (Ha === ya.sel) Ka += '<rect x="0" y="' + z(Oa) + '" width="' + z(Ca) + '" height="' + z(za.rowH) + '" fill="#0d6ebd" fill-opacity="0.10"/>';
var Pa = Ma.nome || "";
var Qa = (La.no ? (La.no.numero ? La.no.numero + " " : "") : (Ma.codigo ? Ma.codigo + " " : "")) + Pa;
var Ra = (La.tipo === "etapa" || Ma.critico) ? ' font-weight="600"' : "";
var Sa = La.tipo === "servico" ? "#64748b" : (La.tipo === "etapa" ? "#0f172a" : (La.tipo === "extra" ? _ : "#334155"));
Ka += '<text x="' + (6 + Na * 14) + '" y="' + z(Oa + za.rowH / 2 + 3.5) + '" font-size="' + (La.tipo === "servico" ? 9.5 : 10) +
'" fill="' + Sa + '"' + Ra + '><title>' + o(Qa) + '</title>' + o(C(Qa, Ja)) + '</text>';
if (Ia && La.tipo !== "servico") {
var Ta = Da - 13;
Ka += '<g class="gx-menu" data-gx-menu="' + o(String(Ma.id)) + '" data-gx-linha="' + Ha + '" style="cursor:pointer">' +
'<rect x="' + z(Ta - 6) + '" y="' + z(Oa + 3) + '" width="18" height="' + z(za.rowH - 6) + '" rx="4" fill="transparent"/>' +
'<text x="' + z(Ta + 3) + '" y="' + z(Oa + za.rowH / 2 + 4) + '" font-size="13" fill="#64748b" text-anchor="middle" pointer-events="none">⋯</text>' +
'<title>' + o("Mais opções desta linha: restrição de data, calendário da frente e tarefa sem preço abaixo.") + '</title></g>';
}
if (Ea > 0) Ka += this._gxCelulasSvg(xa, La, Ha, ya, Da, Oa, za.rowH, (La.tipo === "etapa" && Ga) ? "#f1f5f9" : "#fff");
}
return Ka + '</svg>';
},
ganttProCelula: function (xa, ya, za, Aa) {
var Ba = f(), Ca = (Aa && Aa.Gu) || h(), Da = this;
var Ea = { valor: "", vazio: "", dig: false, ro: true, motivo: "", porta: "", portaId: null, dica: "", id: null, alvo: "etapa" };
if (!ya || !xa || !Ba) { Ea.motivo = "O motor do cronograma não carregou nesta tela."; return Ea; }
var Fa = d(xa.atividades), Ga = this._gxNums(xa);
var Ha = ya.tipo === "etapa" ? ya.et : null, Ia = ya.no || null;
if (Ha && !Ia && b(Ga.noEtapa, Ha.id)) Ia = Ga.noEtapa[Ha.id];
var Ja = Ia || Ha;
if (!Ja) { Ea.motivo = "Esta linha não existe mais neste cronograma."; return Ea; }
Ea.id = Ja.id;
var Ka = !!(xa.exec && xa.exec.rede === true);
if (za === "cal" || za === "pct" || za === "ir" || za === "fr") {
Ea.alvo = ya.tipo === "extra" ? "extra" : (ya.tipo === "folha" ? "folha" : (ya.tipo === "servico" ? "servico" : "etapa"));
if (za === "cal") {
var La = Ja.calendarioId ? String(Ja.calendarioId) : "";
var Ma = "";
d(xa.calendarios && xa.calendarios.lista).forEach(function (_a) { if (_a && String(_a.id) === La) Ma = String(_a.nome || La); });
Ea.valor = La ? (Ma || La) : "";
Ea.vazio = "obra";
Ea.dig = !!La;
} else {
var Na = Ja.avanco || null;
if (za === "pct") { Ea.valor = Na && Na.estado !== "nao-iniciada" ? A($(Na.pct, 0), 1) + "%" : ""; Ea.dig = !!Na && Na.estado !== "nao-iniciada"; }
else if (za === "ir") { Ea.valor = (Na && Na.iniReal) ? D(Na.iniReal) : ""; Ea.dig = !!(Na && Na.iniReal); }
else { Ea.valor = (Na && Na.fimReal) ? D(Na.fimReal) : ""; Ea.dig = !!(Na && Na.fimReal); }
Ea.vazio = "—";
}
var Oa = null;
try {
Oa = Ca && typeof Ca.celulaEditavel === "function"
? Ca.celulaEditavel(Ja, za, { travado: !!(Aa && Aa.travado), plano: !!(Aa && Aa.plano), exec: Ka })
: { ok: false, motivo: "O motor da digitação (js/ganttui.js) não carregou — digite na tabela abaixo." };
} catch (_a) { Oa = { ok: false, motivo: "Não consegui conferir se esta célula se edita — por segurança ela fica só leitura." }; }
if (Oa && Oa.ok) {
Ea.ro = false;
Ea.dica = za === "cal" ? "Escolha a frente desta linha · vazio = a régua da obra."
: (za === "pct" ? "% concluído na data de corte (0 a 100) · vazio = apaga o lançamento."
: (za === "ir" ? "O dia em que começou de verdade (dd/mm/aaaa) · vazio = apaga."
: "O ÚLTIMO DIA TRABALHADO (dd/mm/aaaa). Ao preencher, a tarefa fica concluída (100%) — o recado mostra isso antes de gravar."));
} else {
Ea.dig = false;
Ea.motivo = String((Oa && Oa.motivo) || "Esta célula não se edita.");
Ea.porta = String((Oa && Oa.porta) || "");
Ea.portaId = (Oa && Oa.portaId != null) ? Oa.portaId : null;
}
return Ea;
}
if (ya.tipo === "extra") {
Ea.alvo = "extra";
var Pa = {}, Qa = d(xa.etapas).map(function (_a) { return _a && _a.id; });
Qa.forEach(function (_a, $a) { Pa[_a] = $a + 1; });
d(xa.extras).forEach(function (_a) { if (_a) Pa[_a.id] = _a.numero; });
if (za === "nome") { Ea.valor = String(Ja.nome || ""); Ea.dig = true; }
else if (za === "dur") { Ea.valor = String(Ja.marco ? 0 : (Ja.duracao == null ? "" : Ja.duracao)); Ea.dig = true; }
else {
var Ra = d(Ja.preds).map(function (_a) {
return { i: _a, t: (Ja.predTipo && Ja.predTipo[_a]) || "TI", l: (Ja.predLag && Ja.predLag[_a]) || 0, x: true };
});
Ea.valor = (Ba && Ba._textoRede) ? String(Ba._textoRede(Ra, Pa, { vazioExplicito: false }) || "") : "";
Ea.vazio = "início da obra";
Ea.dig = Ra.length > 0;
}
var Sa = null;
try { Sa = Ca && typeof Ca.celulaEditavel === "function" ? Ca.celulaEditavel(Ja, za, { travado: !!(Aa && Aa.travado) }) : null; } catch (_a) { Sa = null; }
if (Sa && Sa.ok) {
Ea.ro = false;
Ea.dica = za === "nome" ? "O nome da tarefa sem preço (até 80 caracteres)."
: (za === "dur" ? "Dias úteis · 0 = marco. A tarefa sem preço não tem estimativa: o número é seu."
: "Nº da etapa (1, 3), de outra tarefa sem preço (T1) · espera 3+5 · tipo 3TT · vazio = começa no início da obra.");
} else {
Ea.dig = false;
Ea.motivo = String((Sa && Sa.motivo) || "Esta célula não se edita.");
Ea.porta = String((Sa && Sa.porta) || "");
}
return Ea;
}
if (Ha) {
var Ta = b(Ga.numEt, Ha.id) ? Ga.numEt[Ha.id] - 1 : 0;
if (za === "dur") { Ea.valor = String(Ha.duracao == null ? "" : Ha.duracao); Ea.dig = !!(Ha.editado || Ha.marco); }
else {
var Ua = d(Ha.porExtras).length > 0;
Ea.valor = (typeof Ba.textoDependeDe === "function") ? Ba.textoDependeDe(Ha, Ga.numEt) : (Ha.predsExplicito ? Ba.predsTexto(Ha, Ga.numEt) : "");
Ea.vazio = Ta > 0 ? String(Ta) : "—"; Ea.dig = !!Ha.predsExplicito || Ua;
}
} else if (ya.tipo === "folha") {
Ea.alvo = "folha";
var Va = Ia.marco ? 0 : (Ia.duracaoRede != null ? Ia.duracaoRede : Ia.duracao);
var Wa = Ga.folhas[Ia.etapaId] || [], Xa = Wa.indexOf(Ia);
if (za === "dur") { Ea.valor = String(Ka ? Va : (Ia.duracao == null ? "" : Ia.duracao)); Ea.dig = Ka && !!(Ia.editado || Ia.marco); }
else if (Ka) { Ea.valor = Ia.predsExplicito ? Ba.predsTextoSub(Ia, Ga.numF) : ""; Ea.vazio = Xa > 0 ? String(Wa[Xa - 1].numero) : "—"; Ea.dig = !!Ia.predsExplicito; }
else Ea.valor = (Ia.preds && Ia.preds.length) ? Ba.predsTextoSub(Ia, Ga.numF) : "início";
} else {
Ea.alvo = "servico";
var Ya = Ia.semBase || Ia.inicio == null;
Ea.valor = za === "dur" ? (Ya ? "—" : String(Ia.duracao == null ? "" : Ia.duracao)) : "—";
}
if (!Ca || typeof Ca.celulaEditavel !== "function") {
Ea.motivo = "O motor da digitação (js/ganttui.js) não carregou — digite na tabela abaixo.";
return Ea;
}
var Za = null;
try {
Za = Ca.celulaEditavel(Ja, za, { travado: !!(Aa && Aa.travado), cron: { exec: { rede: Ka } }, nos: Fa,
motivoEtapaTravada: function (_a, $a, ab) { return Da.motivoEtapaTravada(_a, $a, ab); } });
} catch (_a) { Za = { ok: false, motivo: "Não consegui conferir se esta célula se edita — por segurança ela fica só leitura." }; }
if (Za && Za.ok) {
Ea.ro = false;
Ea.dica = za === "dur"
? "Dias úteis · 0 = marco · vazio = volta à estimativa. Clique (ou Enter na linha) para digitar."
: (Ea.alvo === "folha"
? "Nº de subetapas da MESMA etapa: 2.1, 2.g; 2.1+3 espera; 2.1-1 avanço; 2.1II começa junto; 0 = início da etapa; vazio = a anterior."
: "Nº das etapas que precisam terminar antes (ex.: 1,3). Vazio = a anterior; 0 = começa no início da obra. 1+7 = espera 7 dias úteis; 1-3 = começa 3 dias antes.");
} else {
Ea.dig = false;
Ea.motivo = String((Za && Za.motivo) || "Esta célula não se edita.");
Ea.porta = String((Za && Za.porta) || "");
Ea.portaId = (Za && Za.portaId != null) ? Za.portaId : null;
}
return Ea;
},
_gxNumsMemo: null,
_gxNums: function (xa) {
var ya = this._gxNumsMemo;
if (ya && ya.r === xa && ya.v) return ya.v;
var za = { numEt: {}, numF: {}, folhas: {}, noEtapa: {} };
d(xa && xa.etapas).forEach(function (Aa, Ba) { if (Aa) za.numEt[Aa.id] = Ba + 1; });
d(xa && xa.atividades).forEach(function (Aa) {
if (!Aa) return;
if (Aa.tipo === "etapa") za.noEtapa[Aa.id] = Aa;
if (Aa.numero) za.numF[Aa.id] = Aa.numero;
if (Aa.tipo === "subetapa" || Aa.tipo === "soltos") { if (!b(za.folhas, Aa.etapaId)) za.folhas[Aa.etapaId] = []; za.folhas[Aa.etapaId].push(Aa); }
});
this._gxNumsMemo = { r: xa, v: za };
return za;
},
_gxCelulasSvg: function (xa, ya, za, Aa, Ba, Ca, Da, Ea) {
var Fa = '<rect x="' + z(Ba) + '" y="' + z(Ca) + '" width="' + z(Number(Aa.gradeW)) + '" height="' + z(Da) + '" fill="' + Ea + '"/>';
if (za === Aa.sel) Fa += '<rect x="' + z(Ba) + '" y="' + z(Ca) + '" width="' + z(Number(Aa.gradeW)) + '" height="' + z(Da) + '" fill="#0d6ebd" fill-opacity="0.10"/>';
Fa += '<line x1="' + z(Ba + 0.5) + '" y1="' + z(Ca) + '" x2="' + z(Ba + 0.5) + '" y2="' + z(Ca + Da) + '" stroke="#e2e8f0" stroke-width="1"/>';
var Ga = c(Aa.cols) ? Aa.cols : this.colunasGrade(xa, null), Ha, Ia = Ba;
for (Ha = 0; Ha < Ga.length; Ha++) {
var Ja = Ga[Ha].campo, Ka = Number(Ga[Ha].larg) || 0, La = this.ganttProCelula(xa, ya, Ja, Aa);
var Ma = "gx-cel" + (La.ro ? " gx-cel-ro" : (La.dig ? " gx-cel-dig" : ""));
var Na = La.valor !== "" ? La.valor : La.vazio;
var Oa = La.ro ? "#64748b" : (La.valor === "" ? "#94a3b8" : (La.dig ? "#0d6ebd" : "#0f172a"));
Fa += '<g class="' + Ma + '" data-gx-cel="' + Ja + '" data-gx-id="' + o(La.id == null ? "" : La.id) + '" data-gx-linha="' + za + '"' + (La.ro ? '' : ' style="cursor:text"') + '>' +
'<rect x="' + z(Ia + 2) + '" y="' + z(Ca + 3) + '" width="' + z(Ka - 4) + '" height="' + z(Da - 6) + '" rx="4" fill="' + (La.ro ? "transparent" : "#fff") + '"' +
(La.ro ? '' : ' stroke="' + (La.dig ? "#0d6ebd" : "#cbd5e1") + '" stroke-width="1"') + '/>' +
'<text x="' + z(Ia + Ka - 7) + '" y="' + z(Ca + Da / 2 + 3.5) + '" font-size="10" text-anchor="end" fill="' + Oa + '"' + (La.dig ? ' font-weight="600"' : '') + '>' +
o(C(Na, Number(Ga[Ha].corte) > 0 ? Number(Ga[Ha].corte) : 13)) + '</text>' +
'<title>' + o(La.ro ? La.motivo : (La.valor !== "" ? La.valor + " · " : "") + La.dica) + '</title></g>';
Ia += Ka;
}
return Fa;
},
ganttProUnidades: function (xa) {
var ya = (xa && xa.Gu) || h();
if (!ya || !xa || !xa.e) return { topo: "mes", baixo: null };
var za = ya.unidadeDe(xa.e.nivel, xa.e.pxDia);
return { topo: (za === "mes" || za === "trimestre") ? "trimestre" : "mes", baixo: za === "trimestre" ? null : za };
},
ganttProRotuloFixo: function (xa) {
if (!xa || !xa.e || !xa.cal) return "";
var ya = xa.Gu || h(); if (!ya) return "";
var za = ya.regua(xa.e, xa.cal, this.ganttProUnidades(xa).topo).fixa;
return (za && za.rotulo) ? String(za.rotulo) : "";
},
ganttProRegua: function (xa) {
if (!xa || !xa.e) return "";
var ya = xa.e, za = xa.Gu || h(), Aa = Math.max(1, ya.larguraConteudo), Ba = this.GX_REGUA;
var Ca = '<svg class="gx-regua-svg" data-gx="regua-svg" width="' + z(Aa) + '" height="' + Ba + '" viewBox="0 0 ' + z(Aa) + ' ' + Ba +
'" style="display:block;background:#f8fafc;font-family:inherit">';
if (!za || !xa.cal) return Ca + '<text x="6" y="19" font-size="10" fill="#94a3b8">' + o("sem calendário — não consigo desenhar a régua de datas") + '</text></svg>';
var Da = this.ganttProUnidades(xa), Ea = Da.topo, Fa = Da.baixo;
d(za.regua(ya, xa.cal, Ea).marcas).forEach(function (Ga) {
Ca += '<line x1="' + z(Ga.x) + '" y1="0" x2="' + z(Ga.x) + '" y2="' + Ba + '" stroke="#cbd5e1" stroke-width="1"/>';
if (Ga.rotulo) Ca += '<text x="' + z(Ga.x + 3) + '" y="11" font-size="9.5" font-weight="600" fill="#334155">' + o(Ga.rotulo) + '</text>';
});
if (Fa) d(za.regua(ya, xa.cal, Fa).marcas).forEach(function (Ga) {
Ca += '<line x1="' + z(Ga.x) + '" y1="15" x2="' + z(Ga.x) + '" y2="' + Ba + '" stroke="#e2e8f0" stroke-width="1"/>';
if (Ga.rotulo) Ca += '<text x="' + z(Ga.x + 3) + '" y="26" font-size="8.5" fill="#64748b">' + o(Ga.rotulo) + '</text>';
});
return Ca + '</svg>';
},
ganttProCabe: function (xa) {
var ya = xa && xa.e;
if (!ya || !(ya.larguraConteudo > 0) || !(ya.largura > 0)) return true;
return ya.larguraConteudo <= ya.largura + 2;
},
ganttProTopo: function (xa) {
var ya = xa.Gu || h(), za = (xa.e && xa.e.nivel) || "auto", Aa = ya ? ya.NIVEIS : [], Ba;
var Ca = this.ganttProCabe(xa);
var Da = Ca ? "" : (" Nesta largura a obra inteira NÃO cabe: cabem " + A(Math.round(xa.e.largura / Math.max(0.0001, xa.e.pxDia)), 0) +
" dos " + A(xa.e.dias, 0) + " dias úteis, e o desenho continua à direita (role o painel do tempo).");
var Ea = '<button type="button" class="gx-zb" data-acao="crono-zoom" data-dir="-1" aria-label="Afastar o cronograma" title="Afastar — ver mais tempo na tela (também: Ctrl + roda do mouse, ou a tecla −)">−</button>' +
'<button type="button" class="gx-zb" data-acao="crono-zoom" data-dir="1" aria-label="Aproximar o cronograma" title="Aproximar — ver menos tempo, com mais detalhe (também: Ctrl + roda do mouse, ou a tecla +)">+</button>';
var Fa = !!(xa.e && xa.e.escalaMantida);
var Ga = Fa ? ("Escala mantida enquanto você edita: ela foi ajustada para " + A(xa.e.diasAjuste, 0) + " dias úteis, e a obra agora tem " +
A(xa.e.dias, 0) + " — as barras não saem de baixo do mouse. Escolha Ajustar para caber a obra de agora.") : "";
if (xa.labelW < 200) {
Ea += '<button type="button" class="gx-zb" data-acao="crono-zoom" data-dir="auto" aria-label="' +
o(Fa ? "Ajustar o cronograma à obra de agora (a escala está mantida desde a última edição)"
: (Ca ? "Ajustar o cronograma à largura da tela" : "Ajustar — o máximo que cabe nesta largura; a obra inteira não cabe, role para o lado")) +
'" title="' + o(Fa ? Ga : (Ca ? "Ajustar — a obra inteira cabe na largura da tela"
: "Ajustar — o máximo que cabe sem a barra de um dia sumir." + Da)) + '">⤢</button>';
} else {
Ea += '<select class="gx-zs" data-crono-zoom="1" aria-label="Escala de tempo do cronograma" title="' +
o(Fa ? Ga : (Ca ? "Escala de tempo: Ajustar faz a obra inteira caber na largura da tela"
: "Escala de tempo. Ajustar mostra o máximo que cabe sem a barra de um dia sumir." + Da)) + '">' +
(Fa ? '<option value="mantida" selected>Mantida</option>' : '') +
'<option value="auto"' + (za === "auto" && !Fa ? ' selected' : '') + '>Ajustar</option>';
for (Ba = 0; Ba < Aa.length; Ba++) Ea += '<option value="' + o(Aa[Ba].id) + '"' + (za === Aa[Ba].id ? ' selected' : '') + '>' + o(Aa[Ba].nome) + '</option>';
Ea += '</select>';
}
return this._gxCantoGrade(xa, Ea);
},
_gxCantoGrade: function (xa, ya) {
if (!e("GanttGradeUI")) return ya;
var za = Number(xa.gradeW) > 0 ? Number(xa.gradeW) : 0;
var Aa = (xa.e && Number(xa.e.largura) > 0) ? Number(xa.e.largura) + this.ganttProColW(xa) : 0;
var Ba = za > 0 || !(Aa > 0) || Aa >= this.GX_GRADE_LARGURA;
if (!Ba) return ya;
var Ca = za > 0;
var Da = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style="display:block;margin:auto"><rect x="1.5" y="2.5" width="13" height="11" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/>' +
'<line x1="8" y1="2.5" x2="8" y2="13.5" stroke="currentColor" stroke-width="1.3"/><line x1="11" y1="2.5" x2="11" y2="13.5" stroke="currentColor" stroke-width="1.3"/></svg>';
var Ea = d(xa.cols).map(function (Ka) { return String(Ka.titulo || Ka.campo); });
var Fa = "Mostrar ou esconder " + (Ea.length
? "as colunas " + (Ea.length > 1
? Ea.slice(0, -1).join(", ") + " e " + Ea[Ea.length - 1]
: Ea[0])
: "as colunas da grade");
var Ga = '<button type="button" class="gx-zb gx-col-bt" data-acao="gx-colunas" data-ligar="' + (Ca ? "0" : "1") + '" aria-pressed="' + (Ca ? "true" : "false") +
'" aria-label="' + o(Fa) + '" title="' + o(Fa + (Ca ? " (ligadas: clique para dar a largura ao tempo)" : " (escondidas: duplo clique na barra abre os dois campos)")) + '">' + Da + '</button>';
if (!Ca) return ya + Ga;
var Ha = c(xa.cols) ? xa.cols : this.colunasGrade(null, null), Ia, Ja = "";
for (Ia = 0; Ia < Ha.length; Ia++) {
Ja += '<span class="gx-cab-t" style="width:' + (Number(Ha[Ia].larg) || 0) + 'px" title="' + o(String(Ha[Ia].dica || "")) + '">' + o(String(Ha[Ia].titulo || "")) + '</span>';
}
return '<span class="gx-canto-ctl" style="width:' + z(Math.max(0, xa.labelW - 10)) + 'px">' + ya + Ga + '</span>' +
'<span class="gx-cab-cols" style="width:' + z(za) + 'px">' + Ja + '</span>';
},
ganttProDica: function (xa, ya) {
if (!xa) return "";
var za = ya ? C(String((ya.numero ? ya.numero + " " : "") + (ya.nome || "")).trim(), 34) : "";
if (xa.tipo === "ligar") {
if (!xa.valido) return xa.motivo || "Solte em cima de outra barra.";
return (za ? za + "\n" : "") + "solte para dizer que a barra de baixo do ponteiro depende desta";
}
var Aa = Math.round(Number(xa.deltaDias) || 0), Ba = [];
if (za) Ba.push(za);
Ba.push(D(xa.dataInicio) + " → " + D(xa.dataFim));
if (xa.tipo === "fim" || xa.tipo === "inicio") Ba.push(xa.novaDuracao + " dia(s) útil(eis) de duração");
Ba.push((Aa > 0 ? "+" : "") + Aa + " dia(s) útil(eis)");
if (ya && ya.calendarioId) Ba.push("⚠ esta linha tem calendário próprio: o número acima está em dias úteis da OBRA; a duração na régua da frente é refeita ao soltar");
if (!xa.valido && xa.motivo) Ba.push(xa.motivo);
return Ba.join("\n");
},
ganttProAlcas: function (xa) {
var ya = j();
if (!xa || xa.alcas !== true || !ya || typeof ya.alcaHtml !== "function") return "";
var za = (typeof ya.faixa === "function") ? ya.faixa("gxAltura", { linhas: xa.L ? xa.L.length : 0, rowH: this.GX_ROWH, barra: this.GX_BARRA,
janelaAltura: xa.janelaAltura, cabecalho: this.GX_CABECALHO }) : null;
var Aa = (za && za.max > za.min && xa.modo !== "preencher")
? ya.alcaHtml("gxAltura", "horizontal", "Altura do cronograma", xa.alturaCaixa, za.min, za.max) : "";
if (xa.alcaNomes !== false) {
var Ba = ya.alcaHtml("gxNomes", "vertical", "Largura da coluna de nomes", xa.labelW, ya.NOMES_MIN, ya.NOMES_TETO);
Aa += Ba.replace('<div class="pn-alca pn-alca-v"', '<div class="pn-alca pn-alca-v" style="left:' + z(xa.labelW) + 'px"');
}
return Aa;
},
ganttPro: function (xa, ya) {
ya = ya || {};
if (!xa || !d(xa.etapas).length) return "";
var za = (ya.pro && ya.pro.e) ? ya.pro : this.ganttProEstado(xa, ya);
if (!za || !za.e) return this.gantt(xa, { detalhe: ya.detalhe, abertas: ya.abertas, hoje: ya.hoje, rotHoje: ya.rotHoje });
var Aa = za.e, Ba = this.ganttProPartes(xa, za, ya);
var Ca = z(Ba.larguraConteudo) + "px", Da = z(Ba.alturaConteudo) + "px", Ea = this.ganttProRotuloFixo(za);
var Fa = '<div class="gx" data-gx-wrap="1" style="--gx-lw:' + z(this.ganttProColW(za)) + 'px">' + (ya.topoUso ? String(ya.topoUso) : "") +
'<div class="gx-cab"><div class="gx-canto">' + this.ganttProTopo(za) + '</div>' +
'<div class="gx-regua" data-gx="regua"><div class="gx-regua-in" style="width:' + Ca + '">' + Ba.regua + '</div></div>' +
'<div class="gx-fixa" data-gx="fixa"' + (Ea ? '' : ' hidden') + '>' + o(Ea) + '</div></div>' +
'<div class="gx-corpo" style="height:' + za.alturaCaixa + 'px">' +
'<div class="gx-nomes" data-gx="nomes"><div class="gx-nomes-in" style="height:' + Da + '">' + Ba.nomes + '</div></div>' +
'<div class="gx-plot" data-gx="plot" tabindex="0" role="application" aria-label="' +
o("Cronograma: arraste as barras para mudar as datas, Ctrl com a roda do mouse para o zoom, setas para navegar, Home e End para o início e o fim da obra") + '">' +
'<div class="gx-plot-in" style="width:' + Ca + ';height:' + Da + '">' + Ba.plot +
'<div class="gx-fantasma" hidden></div></div></div></div>' +
this.ganttProAlcas(za) +
'<div class="gx-dica" hidden></div></div>';
return Fa + (za.motivo ? '<div class="cx-aviso">' + o(za.motivo) + '</div>' : '') + this.ganttProLegenda(za, ya);
},
ganttProLegGrade: function (xa) {
return Number(xa) > 0
? "digite a duração e o Depende de nas colunas do Gantt (duplo clique na barra) ou na tabela"
: "duplo clique na barra abre a duração e o Depende de dela (ou digite na tabela)";
},
ganttProLegenda: function (xa, ya) {
ya = ya || {};
if (ya.semLegenda) return "";
var za = xa.det !== "etapa";
var Aa = '<div class="cx-gleg">' +
'<span>' + ca("crit") + 'caminho crítico (sem folga)</span>' +
'<span>' + ca("dep") + (za ? 'dependência entre etapas' : 'dependência') + '</span>';
if (za) Aa += '<span>' + ca("int") + 'dependência entre subetapas</span>' +
'<span>' + ca("resumo") + 'resumo da etapa</span>';
Aa += '<span>' + ca("folga") + 'folga</span>';
if (xa.temHoje) Aa += '<span>' + ca("hoje") + o(ya.rotHoje || "hoje") + '</span>';
var Ba = xa.L, Ca = false, Da = false, Ea = false, Fa;
for (Fa = 0; Fa < Ba.length && !(Ca && Da && Ea); Fa++) {
var Ga = Ba[Fa] && (Ba[Fa].no || Ba[Fa].et);
if (!Ga) continue;
if (Ba[Fa].tipo === "extra") Ca = true;
if (Ga.avanco && Ga.avanco.estado !== "nao-iniciada") Da = true;
if (Ga.calendarioId || (Ba[Fa].et && Ba[Fa].et.calendarioId)) Ea = true;
}
if (Ca) Aa += '<span>' + ca("t") + 'tarefa sem preço (T) — prazo sem custo no orçamento</span>';
if (Da) Aa += '<span>' + ca("falta") + 'o que falta · ' + ca("feito") + 'o que já foi feito</span>' +
'<span>' + ca("hoje") + 'data de corte do avanço (não é hoje)</span>';
if (Ea) Aa += '<span>' + ca("cal") + 'dia em que a frente daquela linha não trabalha</span>';
var Ha = false, Ia, Ja = [];
for (Ia in xa.perm) { if (b(xa.perm, Ia) && (xa.perm[Ia].mover || xa.perm[Ia].inicio || xa.perm[Ia].fim || xa.perm[Ia].ligar)) { Ha = true; break; } }
if (Ha) Ja.push('<span>arraste a barra para mover · as bordas mudam a duração · o ponto da ponta liga uma dependência · Ctrl + roda = zoom</span>');
else Aa += '<span class="cx-gleg-nota">' + o(xa.travado
? "cronograma aprovado — as barras não se movem aqui: crie uma revisão (ou, se a obra existe, replaneje pelo plano de execução dela) · Ctrl + roda = zoom"
: "nenhuma barra desta tela se arrasta — o motivo de cada uma está no toque/parada do ponteiro sobre ela · Ctrl + roda = zoom") + '</span>';
if (e("GanttGradeUI") && !xa.travado) {
Ja.push('<span data-gx-leg-grade="1">' + this.ganttProLegGrade(xa.gradeW) + '</span>');
}
if (Ja.length) Aa += '<details class="cx-gleg-uso"><summary>Como mexer no Gantt</summary>' + Ja.join("") + '</details>';
if (!this.ganttProCabe(xa)) {
Aa += '<span class="cx-gleg-alerta">a obra não cabe nesta largura: cabem ' +
o(A(Math.round(xa.e.largura / Math.max(0.0001, xa.e.pxDia)), 0)) + ' dos ' + o(A(xa.e.dias, 0)) +
' dias úteis — role o painel do tempo para o lado para ver o resto</span>';
}
return Aa + '</div>';
},
hxUltimo: function () { return sa.v; },
lxUltimo: function () { return ta.v; },
HX_ALTURA: 142,
HX_TOPO: 14,
HX_BASE: 12,
HX_CORES: ["#0d6ebd", "#15803d", "#b45309", "#7c3aed", "#0e7490", "#be123c", "#4d7c0f", "#9d174d"],
HX_OUTRAS: "#94a3b8",
HX_MAXPROF: 8,
HX_TETO_COR: "#b91c1c",
hxAlt: function (xa) {
var ya = xa ? Number(xa.hxAltura) : NaN;
return (isFinite(ya) && ya > 0) ? ya : this.HX_ALTURA;
},
hxDados: function (xa, ya) {
var za = xa && xa.r, Aa = (ya && ya.hist) || {};
var Ba = { estado: "sem-motor", motivo: "", h: null, ext: null, cores: null, escala: null };
var Ca = i("Histograma", "./histograma.js"), Da = i("Execucao", "./execucao.js"), Ea = i("Analitico", "./analitico.js"), Fa = f();
if (!Ca || typeof Ca.montar !== "function") {
Ba.motivo = "O motor do histograma (js/histograma.js) não está carregado nesta instalação — sem ele não dá para dizer quantas pessoas a obra pede. Atualize o OrçaPRO.";
return Ba;
}
if (!Da || typeof Da.hhDoItem !== "function") {
Ba.motivo = "O provedor de hora-homem (js/execucao.js) não está carregado — e este gráfico não inventa gente a partir de R$. Atualize o OrçaPRO.";
return Ba;
}
if (!Ea || !Ea.carregado) {
Ba.estado = "sem-base";
Ba.motivo = "As pessoas deste gráfico saem da HORA-HOMEM da composição analítica (SINAPI), lida serviço a serviço. A base analítica do estado ainda não está nesta máquina — são ~18 MB, baixados uma vez só.";
return Ba;
}
var Ga = va(za) + "|" + Aa.periodo + "|" + Aa.teto + "|" + n(xa.jornada) + "|" + n(Ea._total);
if (sa.chave === Ga && sa.v) return sa.v;
var Ha = null;
try { Ha = (Fa && Fa.calendario) ? Fa.calendario(za) : null; } catch (Ka) { Ha = null; }
var Ia = {};
try {
((xa && xa.orc && xa.orc.etapas) || []).forEach(function (Ka) {
((Ka && Ka.itens) || []).forEach(function (La) {
if (La && La.id != null) Ia[String(La.id)] = La.baseFonte || La.origem || "";
});
});
} catch (Ka) { Ia = {}; }
var Ja = null;
try {
Ja = Ca.montar(za, {
hhDoItem: function (Ka, La) {
var Ma = (Ka && Ka.id != null) ? Ia[String(Ka.id)] : "";
if (Ma && Ka && !Ka.baseFonte) { var Na = {}; for (var Oa in Ka) if (Object.prototype.hasOwnProperty.call(Ka, Oa)) Na[Oa] = Ka[Oa]; Na.baseFonte = Ma; Ka = Na; }
return Da.hhDoItem(Ka, La || Ea);
},
analitico: Ea,
periodo: Aa.periodo,
jornadaH: xa.jornada,
tetoPessoas: (Aa.teto === "" || Aa.teto == null) ? null : Aa.teto,
calendario: Ha
});
} catch (Ka) {
Ba.estado = "falhou";
Ba.motivo = "Não consegui montar o histograma: " + String((Ka && Ka.message) || Ka) + ". O cronograma acima continua valendo.";
return Ba;
}
if (!Ja || Ja.ok !== true) {
Ba.estado = "recusou";
Ba.motivo = (Ja && Ja.erro) || "O motor do histograma recusou o cálculo e não disse por quê.";
return Ba;
}
Ba.h = Ja;
Ba.estado = Ja.vazio ? "vazio" : "ok";
if (!Ja.vazio) {
Ba.ext = this.hxExt(za, Ja, Ha);
Ba.cores = this.hxCores(Ja);
Ba.escala = this.hxEscala(Ja);
}
sa.chave = Ga; sa.v = Ba;
return Ba;
},
hxExt: function (xa, ya, za) {
var Aa = i("Histograma", "./histograma.js");
if (!Aa || typeof Aa.baldes !== "function" || !za || typeof za.dia !== "function") return null;
var Ba, Ca, Da, Ea = [];
try { Ba = Aa.baldes(xa, ya.periodo, za); } catch (Fa) { return null; }
if (!Ba || !c(Ba.lista) || Ba.lista.length !== d(ya.baldes).length) return null;
for (Ca = 0; Ca < Ba.lista.length; Ca++) Ea.push({ k0: -1, k1: -1 });
for (Ca = 0; Ca < Ba.doDia.length; Ca++) {
Da = Ba.doDia[Ca];
if (Da < 0 || Da >= Ea.length) continue;
if (Ea[Da].k0 < 0) Ea[Da].k0 = Ca;
Ea[Da].k1 = Ca;
}
return Ea;
},
hxCores: function (xa) {
var ya = d(xa.profissoes), za = {}, Aa = [], Ba;
var Ca = Math.min(ya.length, this.HX_MAXPROF);
for (Ba = 0; Ba < Ca; Ba++) { za[ya[Ba].nome] = this.HX_CORES[Ba % this.HX_CORES.length]; Aa.push(ya[Ba].nome); }
return { cor: za, ordem: Aa, outras: ya.length - Ca, corOutras: this.HX_OUTRAS };
},
hxEscala: function (xa) {
var ya = 0, za, Aa = d(xa.curva);
for (za = 0; za < Aa.length; za++) if (n(Aa[za]) > ya) ya = n(Aa[za]);
if (xa.teto != null && n(xa.teto) > ya) ya = n(xa.teto);
if (!(ya > 0)) ya = 1;
var Ba = [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000];
var Ca = Ba[Ba.length - 1];
for (za = 0; za < Ba.length; za++) if (ya / Ba[za] <= 4) { Ca = Ba[za]; break; }
var Da = Math.ceil(ya / Ca) * Ca;
if (!(Da > 0)) Da = Ca;
var Ea = [], Fa = 0, Ga = 0;
while (Fa <= Da + 1e-9 && Ga++ < 20) { Ea.push(Math.round(Fa * 1000) / 1000); Fa += Ca; }
return { topo: Da, passo: Ca, ticks: Ea, max: ya };
},
hxGeo: function (xa, ya) {
if (xa && xa.e && xa.e.pxDia > 0) return { pxDia: xa.e.pxDia, W: Math.max(1, xa.e.larguraConteudo), doGantt: true };
var za = Math.max(1, Math.round(n(ya) || 1));
return { pxDia: 900 / za, W: 900, doGantt: false };
},
hxMeses: function (xa) {
var ya = [];
if (!xa || !xa.e || !xa.cal || typeof xa.cal.dia !== "function") return ya;
var za = Math.max(1, Math.round(xa.e.dias)), Aa, Ba = null, Ca, Da;
for (Aa = 0; Aa < za && Aa < 4000; Aa++) {
Ca = xa.cal.dia(Aa);
if (!w(Ca)) break;
Da = Ca.getFullYear() * 12 + Ca.getMonth();
if (Ba === null || Da !== Ba) { ya.push({ k: Aa, rotulo: L[Ca.getMonth()] + "/" + String(Ca.getFullYear()).slice(2) }); Ba = Da; }
}
return ya;
},
hxMarcasSvg: function (xa, ya, za, Aa) {
var Ba = "", Ca = -1e9;
this.hxMeses(xa).forEach(function (Da) {
var Ea = Da.k * ya;
if (Ea > 0.5) Ba += '<line x1="' + z(Ea) + '" y1="0" x2="' + z(Ea) + '" y2="' + z(za) + '" stroke="#e2e8f0" stroke-width="1"/>';
if (Ea - Ca < 34) return;
Ca = Ea;
Ba += '<text x="' + z(Ea + 3) + '" y="' + z(Aa) + '" font-size="8.5" fill="#94a3b8">' + o(Da.rotulo) + '</text>';
});
return Ba;
},
hxCasas: function (xa) {
var ya = n(xa);
if (ya >= 1) return (Math.abs(ya - Math.round(ya)) < 1e-9) ? 0 : 1;
return (ya >= 0.1) ? 1 : 2;
},
hxPlot: function (xa, ya) {
var za = this, Aa = xa && xa.h;
if (!Aa || !xa.escala) return "";
var Ba = this.hxGeo(ya, Aa.diasUteis), Ca = xa.escala;
var Da = this.hxAlt(ya), Ea = this.HX_TOPO, Fa = this.HX_BASE, Ga = Da - Ea - Fa;
var Ha = xa.cores.cor, Ia = xa.cores.ordem, Ja = xa.ext;
function Ka(Na) { return Ea + Ga * (1 - (n(Na) / Ca.topo)); }
var La = '<svg class="hx-svg" data-hx="plot-svg" width="' + z(Ba.W) + '" height="' + Da + '" viewBox="0 0 ' + z(Ba.W) + ' ' + Da +
'" style="display:block;background:#fff;font-family:inherit">';
La += this.hxMarcasSvg(ya, Ba.pxDia, Ka(0), Da - 2);
Ca.ticks.forEach(function (Na) {
La += '<line x1="0" y1="' + z(Ka(Na)) + '" x2="' + z(Ba.W) + '" y2="' + z(Ka(Na)) + '" stroke="' + (Na === 0 ? "#cbd5e1" : "#eef2f7") + '" stroke-width="1"/>';
});
d(Aa.baldes).forEach(function (Na, Oa) {
var Pa = Ja ? Ja[Oa] : null;
var Qa, Ra;
if (!(Pa && Pa.k0 >= 0)) return;
Qa = Pa.k0 * Ba.pxDia; Ra = (Pa.k1 + 1) * Ba.pxDia;
var Sa = Math.max(1, Ra - Qa - (Ba.pxDia > 4 ? 1 : 0));
var Ta = 0, Ua = Na.porProfissao || {}, Va = {}, Wa, Xa = 0, Ya = [];
Ia.forEach(function (ab) {
var bb = b(Ua, ab) ? n(Ua[ab].pessoas) : 0;
Va[ab] = 1;
if (!(bb > 0)) return;
var cb = Ka(Ta + bb), db = Ka(Ta);
La += '<rect x="' + z(Qa) + '" y="' + z(cb) + '" width="' + z(Sa) + '" height="' + z(Math.max(0.6, db - cb)) +
'" fill="' + Ha[ab] + '"/>';
Ta += bb; Ya.push(ab + " " + A(bb, 2));
});
for (Wa in Ua) if (b(Ua, Wa) && !b(Va, Wa)) Xa += n(Ua[Wa].pessoas);
if (Xa > 0) {
var Za = Ka(Ta + Xa), _a = Ka(Ta);
La += '<rect x="' + z(Qa) + '" y="' + z(Za) + '" width="' + z(Sa) + '" height="' + z(Math.max(0.6, _a - Za)) +
'" fill="' + za.HX_OUTRAS + '"/>';
Ta += Xa; Ya.push("outras " + A(Xa, 2));
}
if (Na.acimaDoTeto) La += '<rect x="' + z(Qa) + '" y="' + z(Ka(Ta)) + '" width="' + z(Sa) + '" height="' + z(Math.max(0.6, Ka(0) - Ka(Ta))) +
'" fill="none" stroke="' + za.HX_TETO_COR + '" stroke-width="1.5"/>';
var $a = Na.rotuloLongo + "\n" + A(Na.pessoas, 2) + " pessoas/dia · " + A(Na.hh, 1) + " Hh em " + Na.diasUteis + " dia(s) útil(eis)" +
(Na.acimaDoTeto ? "\nACIMA do teto informado (" + A(n(Aa.teto), 2) + ")" : "") +
(Ya.length ? "\n" + Ya.slice(0, 8).join(" · ") : "");
La += '<rect x="' + z(Qa) + '" y="' + Ea + '" width="' + z(Sa) + '" height="' + z(Ga) + '" fill="transparent"><title>' + o($a) + '</title></rect>';
});
if (Aa.teto != null) {
La += '<line x1="0" y1="' + z(Ka(Aa.teto)) + '" x2="' + z(Ba.W) + '" y2="' + z(Ka(Aa.teto)) + '" stroke="' + this.HX_TETO_COR +
'" stroke-width="1.5" stroke-dasharray="6 4"/>';
}
if (Aa.pico && Ja && Ja[Aa.pico.i] && Ja[Aa.pico.i].k0 >= 0) {
var Ma = (Ja[Aa.pico.i].k0 + (Ja[Aa.pico.i].k1 + 1 - Ja[Aa.pico.i].k0) / 2) * Ba.pxDia;
La += '<text x="' + z(Ma) + '" y="10" font-size="9" font-weight="700" fill="#0f172a" text-anchor="middle">▲ pico ' + o(A(Aa.pico.pessoas, 1)) + '</text>';
}
return La + '</svg>';
},
hxEixo: function (xa, ya) {
if (!xa || !xa.escala) return "";
var za = this.ganttProColW(ya);
var Aa = this.hxAlt(ya), Ba = this.HX_TOPO, Ca = this.HX_BASE, Da = Aa - Ba - Ca, Ea = xa.escala;
function Fa(Ia) { return Ba + Da * (1 - (n(Ia) / Ea.topo)); }
var Ga = '<svg class="hx-eixo-svg" data-hx="eixo-svg" width="' + z(za) + '" height="' + Aa + '" viewBox="0 0 ' + z(za) + ' ' + Aa +
'" style="display:block;background:#fff;font-family:inherit">';
Ga += '<text x="6" y="10" font-size="9.5" font-weight="600" fill="#334155">pessoas/dia (equivalente)</text>';
var Ha = this.hxCasas(Ea.passo);
Ea.ticks.forEach(function (Ia) {
Ga += '<line x1="' + z(za - 5) + '" y1="' + z(Fa(Ia)) + '" x2="' + z(za) + '" y2="' + z(Fa(Ia)) + '" stroke="#cbd5e1" stroke-width="1"/>' +
'<text x="' + z(za - 8) + '" y="' + z(Fa(Ia) + 3) + '" font-size="9" fill="#64748b" text-anchor="end">' + o(A(Ia, Ha)) + '</text>';
});
if (xa.h && xa.h.teto != null) {
Ga += '<text x="6" y="' + z(Fa(xa.h.teto) - 3) + '" font-size="9" font-weight="700" fill="' + this.HX_TETO_COR + '">teto ' + o(A(n(xa.h.teto), 2)) + '</text>';
}
return Ga + '</svg>';
},
hxRegua: function (xa) {
var ya = xa.h, za = ya.cobertura || {}, Aa = za.prazo || {};
var Ba = '<div class="hx-regua">';
Ba += '<b>Pico: ' + o(A(n(ya.pico && ya.pico.pessoas), 2)) + ' pessoas/dia</b>' +
(ya.pico ? ' <span class="muted">· ' + o(ya.pico.rotuloLongo) + ' · ' + o(A(ya.pico.hh, 1)) + ' Hh em ' + ya.pico.diasUteis + ' dia(s) útil(eis)</span>' : '') +
' <span class="muted">· média ' + o(A(n(ya.media), 2)) + ' · total ' + o(A(n(ya.totalHh), 1)) + ' Hh</span>';
Ba += '<span class="hx-f"><b>horas (numerador):</b> ' + o(za.fonteHh || "") + '</span>';
Ba += '<span class="hx-f"><b>prazo (denominador):</b> ' + o(n(Aa.heuristicos)) + ' de ' + o(n(Aa.servicos)) +
' serviços (' + o(A(n(Aa.pctHeuristica), 1)) + '%) têm a barra dimensionada por estimativa — ' + o(Aa.fonte || za.fontePrazo || "") + '</span>';
Ba += '<span class="hx-f"><b>jornada:</b> ' + o(ya.fonteJornada || "") + ' · <b>cobertura:</b> ' + o(za.msg || "") + '</span>';
var Ca = d(ya.semBase).length;
if (Ca) {
Ba += '<button type="button" class="hx-link" data-acao="crono-hist-fora" title="Abre a lista dos serviços que não entraram no gráfico, com o motivo de cada um">' +
Ca + ' serviço(s) fora do gráfico — ver a lista e o motivo</button>';
}
return Ba + '</div>';
},
hxFora: function (xa) {
var ya = xa.h, za = d(ya.semBase), Aa = {}, Ba = [], Ca, Da;
for (Ca = 0; Ca < za.length; Ca++) {
Da = String(za[Ca].motivo || "—");
if (!b(Aa, Da)) { Aa[Da] = 0; Ba.push(Da); }
Aa[Da]++;
}
var Ea = '<div class="hx-cx"><h5>' + za.length + ' serviço(s) fora do histograma</h5>' +
'<div class="muted" style="font-size:11.5px">Um serviço só vira pessoa aqui quando a composição dele tem hora-homem rastreável. Os motivos abaixo pedem ações diferentes — “fora da base analítica” é base para baixar, “sem quantidade” é levantamento para fechar.</div><ul class="cx-lista">';
Ba.forEach(function (Fa) { Ea += '<li>' + o(String(Aa[Fa]) + " × ") + o(Fa) + '</li>'; });
Ea += '</ul><div class="hx-rolagem"><table class="hx-tab"><thead><tr><th>Nº</th><th>Serviço</th><th>Código</th><th>Motivo</th></tr></thead><tbody>';
za.slice(0, 300).forEach(function (Fa) {
Ea += '<tr><td>' + o(Fa.numero || "") + '</td><td class="w">' + o(Fa.nome || "") + '</td><td>' + o(Fa.codigo == null ? "—" : Fa.codigo) +
'</td><td>' + o(Fa.motivo || "") + '</td></tr>';
});
Ea += '</tbody></table></div>';
if (za.length > 300) Ea += '<div class="muted" style="font-size:11.5px;margin-top:4px">Mostrando os 300 primeiros de ' + za.length + '.</div>';
return Ea + '</div>';
},
hxLegenda: function (xa) {
var ya = this, za = xa.h, Aa = '<div class="hx-leg">';
d(za.profissoes).slice(0, this.HX_MAXPROF).forEach(function (Ca, Da) {
Aa += '<span title="' + o(Ca.nome + " — " + A(Ca.hh, 1) + " Hh no total, média de " + A(Ca.pessoasMedia, 2) + " pessoa(s)/dia" +
(Ca.pico ? "; pico de " + A(Ca.pico.pessoas, 2) + " em " + Ca.pico.rotulo : "")) + '"><i class="hx-am" style="background:' +
ya.HX_CORES[Da % ya.HX_CORES.length] + '"></i>' + o(Ca.nome) + ' <span class="cx-chipnum">' + o(A(Ca.pessoasMedia, 2)) + '</span></span>';
});
if (xa.cores && xa.cores.outras > 0) {
Aa += '<span title="As demais profissões, somadas numa faixa só."><i class="hx-am" style="background:' + this.HX_OUTRAS + '"></i>outras ' + xa.cores.outras + ' profissão(ões)</span>';
}
if (za.teto != null) Aa += '<span><i class="hx-am" style="background:transparent;border:1.5px solid ' + this.HX_TETO_COR + '"></i>acima do teto (' + o(A(n(za.teto), 2)) + ')</span>';
Aa += '</div>';
var Ba = za.equipamento || {};
Aa += '<div class="hx-f hx-eq" style="font-size:11px;margin-top:3px">';
if (Ba.ok) {
Aa += '<b>Equipamento:</b> ' + o(A(n(Ba.totalH), 1)) + ' h de máquina' +
(Ba.pico ? ', pico de ' + o(A(n(Ba.pico.maquinas), 2)) + ' máquina(s)/dia em ' + o(Ba.pico.rotulo) : '') +
(Ba.motivo ? ' — ' + o(Ba.motivo) : '') + ' · ' + o(Ba.observacao || "");
} else {
Aa += '<b>Equipamento:</b> ' + o(Ba.motivo || "não foi possível separar as horas de equipamento.");
}
return Aa + '</div>';
},
histogramaPainel: function (xa, ya, za) {
var Aa = (ya && ya.hist) || {}, Ba = xa && xa.r;
var Ca = this.ganttProColW(za);
var Da = '<button type="button" class="hx-tog" data-acao="crono-hist" data-hx-abrir="' + (Aa.aberto ? '0' : '1') + '" aria-expanded="' + (Aa.aberto ? 'true' : 'false') +
'" title="Quantas pessoas de cada profissão a obra pede em cada semana (ou mês) — o gráfico com que se dimensiona alojamento, refeição, EPI e ônibus. Abrir baixa a base analítica do estado (~18 MB), uma vez só.">' +
(Aa.aberto ? '▾' : '▸') + ' Mão de obra (histograma)</button>';
if (!Aa.aberto) {
return '<div class="hx" style="--gx-lw:' + z(Ca) + 'px"><div class="hx-cab so">' + Da +
'<span class="muted">quantas pessoas por semana, por profissão — horas do analítico SINAPI, distribuídas pelo prazo ESTIMADO do cronograma</span></div></div>';
}
var Ea = Aa.carregando ? { estado: "carregando" } : this.hxDados(xa, ya);
var Fa = '<span class="cx-seg" role="group" aria-label="Período do histograma">' +
'<button class="' + (Aa.periodo === "semana" ? 'on' : '') + '" data-acao="crono-hist-per" data-per="semana" aria-pressed="' + (Aa.periodo === "semana" ? 'true' : 'false') + '">Semana</button>' +
'<button class="' + (Aa.periodo === "mes" ? 'on' : '') + '" data-acao="crono-hist-per" data-per="mes" aria-pressed="' + (Aa.periodo === "mes" ? 'true' : 'false') + '">Mês</button></span>' +
'<label style="display:inline-flex;gap:5px;align-items:center">Teto de pessoas' +
'<input type="text" inputmode="decimal" data-crono-hist-teto="1" value="' + o(Aa.teto) + '" placeholder="ex.: 12" style="width:70px" ' +
'title="Quantas pessoas a obra comporta (alojamento, refeitório, frente de serviço). Aceita 12 ou 12,5. Os períodos acima do teto saem marcados em vermelho.">' +
'</label>';
var Ga = '', Ha = '';
if (Ea.estado === "carregando") {
Ga = '<div class="hx-cx">Baixando a base analítica do estado (~18 MB, uma vez só) e lendo a composição de cada serviço… O cronograma acima continua valendo.</div>';
} else if (Ea.estado === "sem-base") {
Ga = '<div class="hx-cx">' + o(Ea.motivo) +
'<div style="margin-top:6px"><button class="btn sm primary" data-acao="crono-hist-base" title="Baixa a base analítica da UF ativa e monta o histograma. Nada é gravado no orçamento.">Baixar a base analítica e montar o histograma</button></div></div>';
} else if (Ea.estado === "sem-motor" || Ea.estado === "falhou" || Ea.estado === "recusou") {
Ga = '<div class="hx-cx">' + o(Ea.motivo) + '</div>';
} else if (Ea.estado === "vazio") {
Ga = '<div class="hx-cx"><h5>Sem histograma de mão de obra para mostrar</h5><ul class="cx-lista">';
d(Ea.h.avisos).forEach(function (Ma) { Ga += '<li>' + o(Ma) + '</li>'; });
Ga += '</ul></div>';
} else if (!Ea.ext) {
Ga = '<div class="hx-cx"><h5>Não consigo casar as semanas com o calendário do cronograma</h5>' +
'<div>Os números existem (' + o(A(n(Ea.h.totalHh), 1)) + ' Hh, média de ' + o(A(n(Ea.h.media), 2)) +
' pessoa(s)/dia), mas sem a posição de cada período no eixo de dias úteis o gráfico apontaria o pico para a semana errada — e é o pico que dimensiona alojamento e contratação. Confira a data de início do cronograma.</div></div>';
} else {
var Ia = this.hxGeo(za, Ea.h.diasUteis);
Ha = '<div class="hx-corpo">' +
'<div class="hx-eixo" data-hx="eixo"><div class="hx-eixo-in">' + this.hxEixo(Ea, za) + '</div></div>' +
'<div class="hx-plot' + (Ia.doGantt ? '' : ' rola') + '" data-hx="plot" aria-hidden="true"><div class="hx-plot-in" style="width:' + z(Ia.W) + 'px">' +
this.hxPlot(Ea, za) + '</div></div></div>';
Ga = this.hxRegua(Ea) + this.hxLegenda(Ea) + (Aa.fora ? this.hxFora(Ea) : "");
var Ja = d(Ea.h.avisos);
if (Ja.length) {
Ga += '<div class="cx-aviso"><b>Sobre este gráfico:</b><ul class="cx-lista">';
Ja.slice(0, 4).forEach(function (Ma) { Ga += '<li>' + o(Ma) + '</li>'; });
if (Ja.length > 4) Ga += '<li>e mais ' + (Ja.length - 4) + ' aviso(s)</li>';
Ga += '</ul></div>';
}
}
var Ka = (Ha && za && za.alcas === true) ? j() : null;
var La = Ka ? Ka.alcaHtml("hxAltura", "horizontal", "Altura do histograma", this.hxAlt(za), Ka.HX[0], Ka.HX[1]) : "";
return '<div class="hx" data-hx-wrap="mo" style="--gx-lw:' + z(Ca) + 'px"><div class="hx-cab">' + Da + Fa + '</div>' + Ha + La + '</div>' + Ga;
},
LX_ROWH: 20,
LX_TOPO: 6,
LX_MAXLIN: 12,
LX_CORES: ["#0d6ebd", "#15803d", "#b45309", "#7c3aed", "#0e7490", "#be123c", "#4d7c0f", "#9d174d"],
lxDados: function (xa) {
var ya = xa && xa.r, za = { estado: "sem-motor", motivo: "", plano: null, m: null };
var Aa = i("LOB", "./lob.js"), Ba = f();
if (!Aa || typeof Aa.locaisDe !== "function") {
za.motivo = "O motor da linha de balanço (js/lob.js) não está carregado nesta instalação. Atualize o OrçaPRO.";
return za;
}
var Ca = va(ya);
if (ta.chave === Ca && ta.v) return ta.v;
var Da = null;
try { Da = (Ba && Ba.calendario) ? Ba.calendario(ya) : null; } catch (Ga) { Da = null; }
var Ea = null, Fa = null;
try { Ea = Aa.locaisDe(xa.orc || ya, {}); } catch (Ga) {
za.estado = "falhou";
za.motivo = "Não consegui procurar repetição por local: " + String((Ga && Ga.message) || Ga);
return za;
}
za.plano = Ea;
if (Ea && Ea.temLocais) {
try {
Fa = Aa.montar(ya, Ea, { dia: (Da && Da.dia) ? function (Ga) { return Da.dia(Ga); } : null });
} catch (Ga) { Fa = null; }
}
za.m = Fa;
za.estado = (Fa && Fa.temLob) ? "ok" : "sem-repeticao";
if (za.estado === "sem-repeticao") za.motivo = (Fa && Fa.motivo) || (Ea && Ea.motivo) || "";
ta.chave = Ca; ta.v = za;
return za;
},
lxPlot: function (xa, ya) {
var za = this, Aa = xa && xa.m;
if (!Aa || !Aa.temLob) return "";
var Ba = d(Aa.locais), Ca = d(Aa.servicos).slice(0, this.LX_MAXLIN);
var Da = this.hxGeo(ya, n(Aa.janela && Aa.janela.dias) || 1);
var Ea = this.LX_ROWH, Fa = this.LX_TOPO, Ga = Math.max(1, Ba.length) * Ea, Ha = Fa + Ga + 12;
function Ia(Ka) { return Fa + Ka * Ea + Ea / 2; }
var Ja = '<svg class="lx-svg" data-hx="plot-svg" width="' + z(Da.W) + '" height="' + z(Ha) + '" viewBox="0 0 ' + z(Da.W) + ' ' + z(Ha) +
'" style="display:block;background:#fff;font-family:inherit">';
Ba.forEach(function (Ka, La) {
if (La % 2 === 1) Ja += '<rect x="0" y="' + z(Fa + La * Ea) + '" width="' + z(Da.W) + '" height="' + z(Ea) + '" fill="#f8fafc"/>';
});
Ja += this.hxMarcasSvg(ya, Da.pxDia, Fa + Ga, Ha - 2);
Ca.forEach(function (Ka, La) {
var Ma = za.LX_CORES[La % za.LX_CORES.length], Na = d(Ka.pontos), Oa = null;
Na.forEach(function (Pa) {
var Qa = n(Pa.inicio) * Da.pxDia, Ra = (n(Pa.fim) + 1) * Da.pxDia, Sa = Ia(Pa.idx);
Ja += '<line x1="' + z(Qa) + '" y1="' + z(Sa) + '" x2="' + z(Math.max(Qa + 1.5, Ra)) + '" y2="' + z(Sa) + '" stroke="' + Ma +
'" stroke-width="3.5" stroke-linecap="round"><title>' + o(Ka.nome + "\n" + Pa.local + ": " + Pa.de + " → " + Pa.ate + " (" + (n(Pa.dias) + 1) + " dia(s) útil(eis))") + '</title></line>';
if (Oa && Pa.idx - Oa.idx === 1) {
Ja += '<line x1="' + z((n(Oa.fim) + 1) * Da.pxDia) + '" y1="' + z(Ia(Oa.idx)) + '" x2="' + z(n(Pa.inicio) * Da.pxDia) + '" y2="' + z(Sa) +
'" stroke="' + Ma + '" stroke-width="1.2" stroke-opacity="0.55"/>';
}
Oa = Pa;
});
d(Ka.lacunas).forEach(function (Pa) {
var Qa = Ia(Pa.idx);
Ja += '<circle cx="' + z(6 + La * 9) + '" cy="' + z(Qa) + '" r="2.6" fill="none" stroke="' + Ma + '" stroke-width="1" stroke-dasharray="1.6 1.4">' +
'<title>' + o(Ka.nome + " — " + Pa.rotulo + ": lacuna, " + Pa.motivo + ". Nada foi interpolado.") + '</title></circle>';
});
});
return Ja + '</svg>';
},
lxEixo: function (xa, ya) {
var za = xa && xa.m;
if (!za || !za.temLob) return "";
var Aa = this.ganttProColW(ya), Ba = d(za.locais);
var Ca = this.LX_ROWH, Da = this.LX_TOPO, Ea = Da + Math.max(1, Ba.length) * Ca + 12;
var Fa = this.ganttProCorte(Aa);
var Ga = '<svg class="lx-eixo-svg" data-hx="eixo-svg" width="' + z(Aa) + '" height="' + z(Ea) + '" viewBox="0 0 ' + z(Aa) + ' ' + z(Ea) +
'" style="display:block;background:#fff;font-family:inherit">';
Ba.forEach(function (Ha, Ia) {
if (Ia % 2 === 1) Ga += '<rect x="0" y="' + z(Da + Ia * Ca) + '" width="' + z(Aa) + '" height="' + z(Ca) + '" fill="#f8fafc"/>';
Ga += '<text x="6" y="' + z(Da + Ia * Ca + Ca / 2 + 3.5) + '" font-size="10" fill="#334155"><title>' + o(Ha.rotulo) + '</title>' +
o(C(Ha.rotulo, Fa)) + '</text>';
});
return Ga + '</svg>';
},
lobPainel: function (xa, ya, za) {
var Aa = this, Ba = (ya && ya.hist) || {}, Ca = this.ganttProColW(za);
var Da = this.lxDados(xa), Ea = Da.estado === "ok";
var Fa = Ea ? ((Da.m.locais || []).length + " locais · " + (Da.m.servicos || []).length + " serviços que repetem")
: (Da.estado === "sem-motor" || Da.estado === "falhou" ? "motor indisponível" : "esta obra não tem repetição por local detectável nos nomes");
var Ga = (Ba.lob === true || Ba.lob === false) ? Ba.lob : Ea;
var Ha = '<button type="button" class="hx-tog" data-acao="crono-lob" data-hx-abrir="' + (Ga ? '0' : '1') + '" aria-expanded="' + (Ga ? 'true' : 'false') +
'" title="Eixo Y = local (pavimento, torre, casa), eixo X = tempo. Mostra em que RITMO as equipes sobem e onde elas se atropelam. Só existe em obra repetitiva.">' +
(Ga ? '▾' : '▸') + ' Linha de balanço</button>';
var Ia = '<div class="hx-cab' + (Ga && Ea ? '' : ' so') + '">' + Ha + '<span class="muted">' + o(Fa) + '</span></div>';
if (!Ga) return '<div class="hx" style="--gx-lw:' + z(Ca) + 'px">' + Ia + '</div>';
if (!Ea) {
var Ja = Da.plano || {}, Ka = '<div class="hx-cx"><h5>Esta obra não tem repetição por local detectável</h5>' +
'<div>' + o(Da.motivo || Ja.motivo || "") + '</div>';
if (d(Ja.quase).length) {
Ka += '<div style="margin-top:6px"><b>O que quase passou:</b><ul class="cx-lista">';
d(Ja.quase).slice(0, 4).forEach(function (Ra) {
Ka += '<li>' + o((Ra.palavra ? "“" + Ra.palavra + "” (" + (Ra.eixo || "") + "): " : "") + (Ra.motivo || "")) + '</li>';
});
Ka += '</ul></div>';
}
if (d(Ja.vetados).length) {
Ka += '<div style="margin-top:6px"><b>Trechos que PARECEM local e não são</b> <span class="muted">(' + n(Ja.vetadosTotal) +
' no total; “4 PAVIMENTOS” é quantidade, “BLOCO E SAPATA” é conjunção):</span><ul class="cx-lista">';
d(Ja.vetados).slice(0, 5).forEach(function (Ra) {
Ka += '<li>' + o("“" + (Ra.trecho || "") + "” em " + C(Ra.nome || "", 48) + " — " + (Ra.motivo || "")) + '</li>';
});
Ka += '</ul></div>';
}
Ka += '<div class="muted" style="margin-top:6px;font-size:11.5px">' + o(Ja.rotulo || "") + '</div>' +
'<div class="muted" style="margin-top:2px;font-size:11.5px">Para usar a linha de balanço, nomeie o que repete com o local (ex.: “Alvenaria — Pavimento 1”, “Pavimento 2”, “Pavimento 3”): bastam ' +
n(Ja.minLocais || 3) + ' locais com o mesmo serviço.</div></div>';
return '<div class="hx" style="--gx-lw:' + z(Ca) + 'px">' + Ia + '</div>' + Ka;
}
var La = Da.m, Ma = this.hxGeo(za, n(La.janela && La.janela.dias) || 1);
var Na = '<div class="hx-corpo">' +
'<div class="hx-eixo" data-hx="eixo"><div class="hx-eixo-in">' + this.lxEixo(Da, za) + '</div></div>' +
'<div class="hx-plot' + (Ma.doGantt ? '' : ' rola') + '" data-hx="plot" aria-hidden="true"><div class="hx-plot-in" style="width:' + z(Ma.W) + 'px">' +
this.lxPlot(Da, za) + '</div></div></div>';
var Oa = '<div class="hx-regua">' + o(La.resumo || "") +
'<span class="hx-f"><b>confiança ' + o(A(n(La.confianca) * 100, 0)) + '% (' + o(La.nivel || "") + ')</b> = ' +
o(A(n(La.confiancaDoPlano) * 100, 0)) + '% do plano (lido dos NOMES) × ' + o(A(n(La.coberturaPontos) * 100, 0)) +
'% de cobertura (' + n(La.pontosComData) + ' de ' + n(La.pontosDoPlano) + ' pontos têm data no cronograma)</span>' +
'<span class="hx-f">' + o(La.rotulo || "") + ' · Eixo “' + o(La.palavra || "") + '” (' + o(La.eixo || "") + '). ' +
'Ponto que falta é LACUNA declarada — a linha se interrompe, nada é interpolado.</span>';
if (d(La.servicos).length > this.LX_MAXLIN) {
Oa += '<span class="hx-f">Desenhando as ' + this.LX_MAXLIN + ' primeiras linhas de ' + d(La.servicos).length + ' serviços que repetem.</span>';
}
Oa += '</div>';
var Pa = '<div class="hx-leg">';
d(La.servicos).slice(0, this.LX_MAXLIN).forEach(function (Ra, Sa) {
Pa += '<span title="' + o(Ra.nome + " — " + (Ra.ritmoTexto || "")) + '"><i class="hx-am" style="background:' + Aa.LX_CORES[Sa % Aa.LX_CORES.length] +
'"></i>' + o(C(Ra.nome, 30)) + '</span>';
});
Pa += '</div>';
var Qa = d(La.avisos);
if (Qa.length) {
Pa += '<div class="cx-aviso"><b>Sobre esta leitura:</b><ul class="cx-lista">';
Qa.slice(0, 4).forEach(function (Ra) { Pa += '<li>' + o((Ra && Ra.msg) || "") + '</li>'; });
if (Qa.length > 4) Pa += '<li>e mais ' + (Qa.length - 4) + ' aviso(s)</li>';
Pa += '</ul></div>';
}
return '<div class="hx" data-hx-wrap="lob" style="--gx-lw:' + z(Ca) + 'px">' + Ia + Na + '</div>' + Oa + Pa;
},
FX_MAXNOS: 60,
fxDados: function (xa, ya) {
var za = xa && xa.r, Aa = { estado: "sem-motor", motivo: "", m: null };
var Ba = i("Fluxograma", "./fluxograma.js");
if (!Ba || typeof Ba.montar !== "function") {
Aa.motivo = "O motor do macrofluxo (js/fluxograma.js) não está carregado nesta instalação. Atualize o OrçaPRO.";
return Aa;
}
if (!za || !d(za.etapas).length) { Aa.estado = "sem-dados"; Aa.motivo = "Sem etapas no cronograma — não há rede para desenhar."; return Aa; }
var Ca = false;
try { Ca = c(za.atividades) && this.temFolhas(za); } catch (Fa) { Ca = false; }
var Da = (ya && ya.detalhe && ya.detalhe !== "etapa" && Ca) ? "folha" : "etapa";
var Ea = null;
try { Ea = Ba.montar(za, { nivel: Da }); } catch (Fa) {
Aa.estado = "falhou";
Aa.motivo = "Não consegui montar o macrofluxo: " + String((Fa && Fa.message) || Fa) + ". O cronograma acima continua valendo.";
return Aa;
}
if (!Ea || Ea.ok !== true) { Aa.estado = "recusou"; Aa.motivo = (Ea && Ea.motivo) || "O motor do macrofluxo recusou o desenho e não disse por quê."; return Aa; }
Aa.estado = "ok"; Aa.m = Ea; Aa.nivel = Da;
return Aa;
},
fxSvg: function (xa) {
var ya = this, za = Math.max(1, n(xa.largura)), Aa = Math.max(1, n(xa.altura));
var Ba = '<svg class="fx-svg" width="' + z(za) + '" height="' + z(Aa) + '" viewBox="0 0 ' + z(za) + ' ' + z(Aa) +
'" style="display:block;background:#fff;font-family:inherit">' +
'<defs><marker id="fx-seta" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">' +
'<path d="M0,0 L6,3 L0,6 z" fill="' + V + '"/></marker>' +
'<marker id="fx-seta-c" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">' +
'<path d="M0,0 L6,3 L0,6 z" fill="' + U + '"/></marker></defs>';
d(xa.arestas).forEach(function (Ca) {
var Da = d(Ca.pontos).map(function (Fa) { return z(Fa.x) + "," + z(Fa.y); }).join(" ");
if (!Da) return;
var Ea = Ca.cicloDep ? "#b45309" : (Ca.critico ? U : V);
Ba += '<polyline points="' + Da + '" fill="none" stroke="' + Ea + '" stroke-width="' + (Ca.critico ? 2 : 1.3) + '"' +
(Ca.derivada || Ca.cicloDep ? ' stroke-dasharray="5,3"' : '') +
' marker-end="url(#' + (Ca.critico ? 'fx-seta-c' : 'fx-seta') + ')"><title>' +
o((Ca.cicloDep ? "ELO QUE FECHA O LAÇO (ignorado no cálculo) — " : "") + (Ca.derivada ? "elo derivado do elo entre as etapas — " : "") +
"tipo " + String(Ca.tipo || "TI") + (Ca.lag == null ? "" : ", lag " + A(n(Ca.lag), 0) + " dia(s) úteis")) + '</title></polyline>';
});
d(xa.nos).forEach(function (Ca) {
var Da = n(Ca.x), Ea = n(Ca.y), Fa = n(Ca.w), Ga = n(Ca.h);
var Ha = Ca.critico ? U : (Ca.cat && Ca.cat.cor ? Ca.cat.cor : "#94a3b8");
var Ia = (Ca.numero ? Ca.numero + " " : "") + (Ca.nome || "") +
" — " + n(Ca.duracao) + " dia(s) úteis" +
(Ca.dataInicio ? ", " + x(Ca.dataInicio) + " → " + x(Ca.dataFim) : "") +
(Ca.critico ? " · CAMINHO CRÍTICO (sem folga)" : " · folga " + A(n(Ca.folga), 0) + " dia(s)") +
(Ca.predsExplicito === false ? " · sem “Depende de” declarado: segue a sequência automática" : "") +
(Ca.cicloDep ? " · ⚠ entra numa dependência circular" : "");
Ba += '<g><title>' + o(Ia) + '</title>' +
'<rect x="' + z(Da) + '" y="' + z(Ea) + '" width="' + z(Fa) + '" height="' + z(Ga) + '" rx="6" fill="#fff" stroke="' + Ha +
'" stroke-width="' + (Ca.critico ? 2.2 : 1.2) + '"' + (Ca.opcional ? ' stroke-dasharray="4,3"' : '') + '/>' +
'<rect x="' + z(Da) + '" y="' + z(Ea) + '" width="5" height="' + z(Ga) + '" rx="2" fill="' + (Ca.cat && Ca.cat.cor ? Ca.cat.cor : "#cbd5e1") + '"/>' +
'<text x="' + z(Da + 12) + '" y="' + z(Ea + 19) + '" font-size="11" font-weight="700" fill="#0f172a">' +
o(C((Ca.numero ? Ca.numero + " " : "") + (Ca.nome || ""), 26)) + '</text>' +
'<text x="' + z(Da + 12) + '" y="' + z(Ea + 35) + '" font-size="10" fill="#475569">' +
o(n(Ca.duracao) + " dia(s) úteis" + (Ca.marco ? " · marco" : "")) + '</text>' +
'<text x="' + z(Da + 12) + '" y="' + z(Ea + 50) + '" font-size="9.5" fill="' + (Ca.critico ? U : "#64748b") + '">' +
o(Ca.dataInicio ? x(Ca.dataInicio) + " → " + x(Ca.dataFim) : "sem data") + (Ca.critico ? o(" · crítico") : "") + '</text></g>';
});
return Ba + '</svg>';
},
fxQuadro: function (xa, ya) {
var za = '<div class="fx-in" style="width:' + z(xa.largura) + 'px">' + this.fxSvg(xa) + '</div>';
var Aa = (ya && ya.alcas === true) ? j() : null;
if (!Aa || typeof Aa.alcaHtml !== "function") return '<div class="fx-plot">' + za + '</div>';
var Ba = Math.max(1, Math.round(n(xa.altura))) + this.GX_BARRA;
var Ca = (ya.fxPref != null) ? Aa.limitar("fxAltura", ya.fxPref, { natural: Ba }) : null;
if (Ca == null && ya.janelaAltura > 0) {
var Da = Math.round(0.6 * ya.janelaAltura);
if (Ba > Da) Ca = Math.max(Aa.FX[0], Da);
}
return '<div class="fx-plot"' + (Ca != null ? ' style="height:' + Math.round(Ca) + 'px"' : '') + '>' + za + '</div>' +
Aa.alcaHtml("fxAltura", "horizontal", "Altura do macrofluxo", Ca != null ? Ca : Ba, Aa.FX[0], Math.max(Aa.FX[0], Math.min(Aa.FX[1], Ba)));
},
fluxoPainel: function (xa, ya, za) {
var Aa = (ya && ya.hist) || {}, Ba = this.ganttProColW(za);
var Ca = Aa.fluxo === true;
var Da = Ca ? this.fxDados(xa, ya) : null;
var Ea = xa && xa.r, Fa = d(Ea && Ea.etapas).length;
var Ga = 0, Ha = 0;
d(Ea && Ea.etapas).forEach(function (Oa) {
Ga += d(Oa.preds).length;
if (Oa.predsExplicito === false) Ha++;
});
var Ia = Ca && Da && Da.estado === "ok"
? (n(Da.m.contagem.nos) + " caixas · " + n(Da.m.contagem.arestas) + " elos · " + n(Da.m.contagem.camadas) + " camadas")
: (Fa + " etapas · " + Ga + " elo(s) declarado(s)" + (Ha ? " · " + Ha + " seguem a sequência automática (sem “Depende de”)" : ""));
var Ja = '<button type="button" class="hx-tog" data-acao="crono-fluxo" data-hx-abrir="' + (Ca ? '0' : '1') + '" aria-expanded="' + (Ca ? 'true' : 'false') +
'" title="O macrofluxo da obra: a rede de precedência desenhada como rede (caixas e setas), que é onde se discute SEQUÊNCIA. O Gantt responde “quando”; esta figura responde “o que segura o quê” — e mostra o nó por onde passa metade da obra, que no Gantt fica escondido atrás das setas cruzadas.">' +
(Ca ? '▾' : '▸') + ' Macrofluxo (rede de precedência)</button>';
var Ka = '<div class="hx-cab' + (Ca ? '' : ' so') + '">' + Ja + '<span class="muted">' + o(Ia) + '</span></div>';
if (!Ca) return '<div class="hx" style="--gx-lw:' + z(Ba) + 'px">' + Ka + '</div>';
if (!Da || Da.estado !== "ok") {
return '<div class="hx" style="--gx-lw:' + z(Ba) + 'px">' + Ka + '</div><div class="cx-aviso">' + o(Da ? Da.motivo : "") + '</div>';
}
var La = Da.m, Ma = '<div class="hx" style="--gx-lw:' + z(Ba) + 'px">' + Ka + '</div>';
if (La.denso) {
Ma += '<div class="cx-aviso"><b>Esta rede é grande demais para ser lida como figura.</b> ' + o(String(La.motivoDenso || "")) +
(Da.nivel === "folha" ? ' Troque o <b>Detalhe</b> para <b>Etapa</b>: o macrofluxo passa a desenhar uma caixa por etapa.' : '') + '</div>';
}
Ma += this.fxQuadro(La, za);
var Na = d(La.gargalos);
Ma += '<div class="hx-regua">';
if (Na.length) {
Ma += '<b>Por onde passa mais de um caminho (' + Na.length + '):</b> ' +
o(Na.slice(0, 5).map(function (Oa) { return (Oa.numero ? Oa.numero + " " : "") + C(Oa.nome || "", 24) + " (" + n(Oa.caminhos) + (Oa.aproximado ? "+" : "") + " caminhos)"; }).join(" · ")) +
(Na.length > 5 ? " e mais " + (Na.length - 5) : "") + ".";
}
d(La.avisos).forEach(function (Oa) { Ma += '<span class="hx-f">' + r((Oa && Oa.msg) || "") + '</span>'; });
Ma += '<span class="hx-f">Camada = distância em ELOS até o nó, e não data: uma caixa da coluna 3 pode começar antes de uma da coluna 1 (lag negativo, paralelismo, data fixada). Quem lê tempo lê o Gantt acima. ' +
'Seta tracejada = elo derivado do elo entre as etapas (não foi desenhado por ninguém). Vermelho = caminho crítico.</span>';
Ma += '<span class="hx-f">O desenho tem ' + o(A(Math.round(n(La.largura)), 0)) + ' px de largura: se ele não couber no quadro, role o quadro para o lado — a rede continua à direita.</span>';
Ma += '</div>';
return Ma;
},
CS_SEV: { alta: ["#b91c1c", "grave"], media: ["#b45309", "média"], baixa: ["#64748b", "baixa"] },
csCor: function (xa) {
var ya = Number(xa);
if (!isFinite(ya)) return "#64748b";
return ya >= 85 ? "#15803d" : (ya >= 60 ? "#b45309" : "#b91c1c");
},
csDados: function (xa, ya) {
var za = xa && xa.r, Aa = (ya && ya.saude) || {};
var Ba = { estado: "sem-motor", motivo: "", s: null, fundo: !!Aa.fundo };
var Ca = i("CronoSaude", "./cronosaude.js");
if (!Ca || typeof Ca.checar !== "function") {
Ba.motivo = "O motor da saúde do cronograma (js/cronosaude.js) não está carregado nesta instalação — sem ele não há nota. Atualize o OrçaPRO.";
return Ba;
}
var Da = va(za) + "|" + (Aa.fundo ? "F" : "-") + "|" + (xa && xa.orc ? xa.orc.id : "");
if (ua.chave === Da && ua.v) return ua.v;
var Ea = null;
var Fa = d(xa && xa.pr && xa.pr.painel && xa.pr.painel.nos);
if (Fa.length) {
Ea = {};
Fa.forEach(function (Ha) { if (Ha && Ha.id && Ha.realPct != null) Ea[Ha.id] = Number(Ha.realPct); });
}
var Ga = null;
try {
Ga = Ca.checar(xa.orc, za, { realizado: Ea, hoje: new Date(), criticoTeste: !!Aa.fundo });
} catch (Ha) {
Ba.estado = "falhou";
Ba.motivo = "Não consegui medir a saúde do cronograma: " + String((Ha && Ha.message) || Ha) + ". O cronograma acima continua valendo.";
return Ba;
}
if (!Ga || Ga.ok !== true) {
Ba.estado = "recusou";
Ba.motivo = (Ga && Ga.motivo) || "O motor da saúde recusou a medição e não disse por quê.";
return Ba;
}
Ba.estado = "ok"; Ba.s = Ga;
ua.chave = Da; ua.v = Ba;
return Ba;
},
csUltimo: function () { return ua.v; },
csCritico: function (xa, ya) {
if (!xa || xa.naoPedido === true || !ya) {
return '<div class="cs-crit"><b>Teste do caminho crítico: não foi pedido nesta nota.</b> ' +
'Ele empurra cada tarefa crítica e confere se o fim da obra anda junto — é o que mais pega defeito, e é caro ' +
'(o motor roda o cronograma inteiro até 21 vezes). Use <b>Conferir a fundo</b> para rodá-lo. ' +
'Esta nota <b>não</b> diz que o caminho crítico foi verificado.</div>';
}
if (!xa.ok) {
return '<div class="cs-crit"><b>Teste do caminho crítico: não concluído.</b> ' + o(xa.motivo || "o motor não disse por quê") + '</div>';
}
var za = '<div class="cs-crit"><b>Teste do caminho crítico</b> — camada testada: <b>' + o(String(xa.camadaTestada || "—")) + '</b>. ' +
'Empurrei ' + n(xa.testadasCriticas) + ' de ' + n(xa.criticasTotais) + ' tarefa(s) crítica(s) em ' + n(xa.empurrao) + ' dia(s)' +
' e ' + n(xa.controles) + ' controle(s) dentro da folga (o lado que torna isto uma prova, e não uma cerimônia). ';
za += n(xa.falhas) + ' falha(s) no empurrão e ' + n(xa.controlesFalhos) + ' no controle.';
var Aa = n(xa.criticasNaoTestadas);
if (Aa) za += ' <b>' + Aa + ' tarefa(s) crítica(s) ficaram FORA do teste</b> — a data fixada (restrição) só existe para etapa, e no modo executivo a subetapa crítica não pode ser empurrada.';
return za + '</div>';
},
csPartes: function (xa, ya) {
var za = xa.nota || {}, Aa = d(xa.piores && xa.piores.lista)[0], Ba = [];
var Ca = d(za.ressalvas).length, Da = d(xa.naoAvaliado).length;
if (Ca) Ba.push(Ca + " ressalva(s) sobre o que a nota NÃO diz");
if (Da) Ba.push(Da + " checagem(ns) não avaliada(s)");
if (!ya || !xa.criticoTeste || xa.criticoTeste.naoPedido === true) Ba.push("teste do caminho crítico NÃO feito");
else if (n(xa.criticoTeste.criticasNaoTestadas)) Ba.push(n(xa.criticoTeste.criticasNaoTestadas) + " crítica(s) fora do teste");
return { avisos: Ba, pior: Aa ? (n(Aa.diasCriticos) + " dia(s) em " + String((Aa.no && Aa.no.numero) || "") + " " + C((Aa.no && Aa.no.nome) || "", 26)) : "" };
},
csChip: function (xa, ya) {
var za = (ya && ya.saude) || {}, Aa = this.csDados(xa, ya), Ba = za.aberto === true;
var Ca, Da, Ea = "", Fa = 0;
if (Aa.estado !== "ok" || !Aa.s) {
Da = "Saúde do cronograma: sem nota";
Ca = String(Aa.motivo || "") + " Clique para abrir o cartão.";
} else {
var Ga = Aa.s.nota || {}, Ha = this.csPartes(Aa.s, Aa.fundo);
Fa = Ha.avisos.length;
Ea = this.csCor(Ga.valor);
Da = "Saúde " + A(n(Ga.valor), 0) + "/100 · " + (Fa ? Fa + " aviso(s)" : "sem ressalva");
Ca = (Fa ? Ha.avisos.join(" · ") + ". " : "") + (Ha.pior ? "Pior achado: " + Ha.pior + ". " : "") +
(Ba ? "Clique para fechar o cartão (aberto ele empurra o Gantt para baixo da dobra)."
: "Clique para abrir a nota inteira: a fórmula, todas as ressalvas, as checagens que não deram para avaliar, os três achados que mais custam prazo — e as três ações (conferir a fundo, sugerir a sequência de obra, replanejar depois de um atraso).");
}
var Ia = { "#15803d": "var(--verde,#15803d)", "#b45309": "var(--graf-aviso,#b45309)", "#b91c1c": "var(--graf-alerta,#b91c1c)", "#64748b": "var(--texto-fraco,#64748b)" };
if (Ea && b(Ia, Ea)) Ea = Ia[Ea];
return '<button type="button" class="pill cs-chip" data-acao="crono-saude" data-cs-abrir="' + (Ba ? '0' : '1') +
'" aria-expanded="' + (Ba ? 'true' : 'false') + '" title="' + o(Ca) + '"' +
(Ea ? ' style="border-color:' + Ea + ';color:' + Ea + '"' : '') + '>' +
(Ba ? '▾ ' : '▸ ') + o(Da) + '</button>';
},
saudePainel: function (xa, ya) {
var za = this, Aa = (ya && ya.saude) || {};
var Ba = this.csDados(xa, ya), Ca = Ba.s;
var Da = Aa.aberto === true;
var Ea = '<button type="button" class="cs-tog" data-acao="crono-saude" data-cs-abrir="' + (Da ? '0' : '1') + '" aria-expanded="' + (Da ? 'true' : 'false') + '" title="' +
o(Da ? "Fechar — o cartão inteiro ocupa quase uma tela e empurra o Gantt para baixo da dobra."
: "Abrir a nota inteira: a fórmula, todas as ressalvas, as checagens que não deram para avaliar e os três achados que mais custam prazo, cada um com a porta até o nó.") +
'">' + (Da ? '▾' : '▸') + ' Saúde do cronograma</button>';
var Fa = '<div class="cs-acoes">' +
(Aa.calculando
? '<button class="btn sm" disabled>Conferindo a fundo…</button>'
: '<button class="btn sm' + (Aa.fundo ? '' : ' primary') + '" data-acao="crono-saude-fundo" data-fundo="' + (Aa.fundo ? '0' : '1') + '" title="' +
(Aa.fundo
? 'Refaz a nota SEM o teste do caminho crítico (mais rápido).'
: 'Empurra cada tarefa crítica e confere se o fim da obra anda junto — e empurra tarefas dentro da folga para conferir que NÃO andam. O motor roda o cronograma inteiro até 21 vezes: em orçamento grande demora alguns segundos.') +
'">' + (Aa.fundo ? 'Nota rápida (sem o teste do crítico)' : 'Conferir a fundo') + '</button>') +
'<button class="btn sm" data-acao="crono-seq" title="Compara a rede de hoje com a matriz de precedência de obra (fundação antes de estrutura, revestimento antes de pintura…) e propõe as ligações que faltam — com o ganho em dias MEDIDO pelo motor. Nada é gravado sem você marcar e aplicar.">Sugerir a sequência de obra</button>' +
'<button class="btn sm" data-acao="crono-replan" title="Depois de um atraso: mostra as opções de recuperação com o efeito MEDIDO em dias (o motor roda o cronograma com e sem cada uma) e o que entra no caminho crítico depois.">Replanejar depois de um atraso</button>' +
'</div>';
if (!Da) return "";
if (Ba.estado !== "ok") {
return '<div class="card cx-card cs"><div class="cs-cab"><div class="cs-nota cs-sem"><span class="cs-rot">Saúde do cronograma</span></div>' +
'<div class="cs-formula">' + Ea + o(Ba.motivo) + '</div>' + Fa + '</div></div>';
}
var Ga = Ca.nota || {}, Ha = this.csCor(Ga.valor);
var Ia = '<div class="card cx-card cs"><div class="cs-cab">';
Ia += '<div class="cs-nota" style="border-color:' + Ha + '"><span class="cs-num" style="color:' + Ha + '">' + o(A(n(Ga.valor), 0)) + '</span>' +
'<span class="cs-den">/100</span><span class="cs-rot">Saúde do cronograma</span>' +
'<span class="cs-sub">' + n(Ga.avaliadas) + ' de ' + n(Ga.pontuaveis) + ' checagens avaliadas · ' + n(Ga.reprovadas) + ' reprovada(s)</span></div>';
Ia += '<div class="cs-formula">' + Ea +
'<details class="cs-det"><summary>Como esta nota é feita <span class="muted">(a fórmula é a que o motor publica, palavra por palavra)</span></summary>' +
'<div class="cs-f">' + r(Ga.formula || "") + '</div></details>';
if (Ga.teto) Ia += '<div class="cs-teto">⚠ nota limitada a ' + o(A(n(Ga.teto.valor), 0)) + ' por falha grave: ' + o(String(Ga.teto.por)) + '</div>';
var Ja = d(Ga.ressalvas);
if (Ja.length) {
Ia += '<div class="cs-res"><b>O que esta nota NÃO diz:</b><ul class="cx-lista">';
Ja.forEach(function (Oa) { Ia += '<li>' + o(String(Oa)) + '</li>'; });
Ia += '</ul></div>';
}
var Ka = d(Ca.naoAvaliado);
if (Ka.length) {
Ia += '<div class="cs-na"><b>' + Ka.length + ' checagem(ns) não avaliada(s)</b> — não avaliada não quer dizer que passou: ' +
o(Ka.map(function (Oa) { return String(Oa.nome || Oa.check); }).join(", ")) + '.' +
'<details class="cs-det"><summary>por que cada uma não deu para avaliar</summary><ul class="cx-lista">';
Ka.forEach(function (Oa) { Ia += '<li>' + o(String(Oa.nome || Oa.check)) + ': ' + o(String(Oa.motivo || "sem motivo declarado")) + '</li>'; });
Ia += '</ul></details></div>';
}
Ia += this.csCritico(Ca.criticoTeste, Ba.fundo);
Ia += '</div>' + Fa + '</div>';
var La = Ca.piores || {}, Ma = d(La.lista);
Ia += '<div class="cs-piores"><h5>Os ' + (Ma.length || 3) + ' problemas que mais custam prazo</h5>';
Ia += '<p class="cs-criterio">' + o(String(La.criterio || "")) + '</p>';
if (!Ma.length) {
Ia += '<p class="muted" style="font-size:12.5px;margin:0">Nenhum achado tocou o caminho crítico nesta medição. ' +
(d(Ca.achados).length ? 'Há ' + d(Ca.achados).length + ' achado(s) fora do caminho crítico.' : 'A régua não encontrou achado nenhum.') + '</p>';
} else {
Ia += '<ol class="cs-lista">';
Ma.forEach(function (Oa) {
var Pa = Oa.no || {}, Qa = za.CS_SEV[Oa.severidade] || za.CS_SEV.baixa;
var Ra = null;
d(Ca.achados).forEach(function (Ta) { if (Ta.id === Oa.achadoId) Ra = Ta; });
Ia += '<li><span class="cs-pill" style="background:' + Qa[0] + '18;color:' + Qa[0] + '">' + Qa[1] + '</span> ' +
'<b class="cs-dias" title="' + o(String(La.criterio || "")) + '">' + n(Oa.diasCriticos) + ' d</b>';
if (Pa.id) {
Ia += '<button class="cs-ir" data-acao="crono-ir-no" data-no="' + o(String(Pa.id)) + '" data-etapa="' + o(String(Pa.etapaId || Pa.id)) + '" ' +
'title="Levar o cronograma até esta linha (expande a etapa e centraliza a barra no Gantt)">' +
o(String(Pa.numero == null ? "" : Pa.numero)) + ' ' + o(C(Pa.nome, 44)) + ' ↗</button> ';
}
var Sa = String(Oa.texto || "");
Ia += '<span class="cs-txt" title="' + o(Sa) + '">' + o(C(Sa, 150)) + '</span>';
if (Ra && Ra.acao) Ia += '<div class="cs-acao">→ ' + o(String(Ra.acao)) + '</div>';
if (Ra && Ra.heuristica && Ra.porque) Ia += '<div class="cs-heu" title="' + o(String(Ra.porque)) + '">heurística: ' + o(C(String(Ra.porque), 90)) + '</div>';
Ia += '</li>';
});
Ia += '</ol>';
}
var Na = Ca.resumo || {};
Ia += '<p class="muted" style="font-size:11.5px;margin:6px 0 0">Régua sobre ' + n(Na.nos) + ' nó(s) — ' + n(Na.etapas) + ' etapa(s), ' + n(Na.folhas) + ' folha(s), camada <b>' + o(String(Ca.camada || "")) + '</b>' +
(n(Na.servicosForaDaRegua) ? ' · ' + n(Na.servicosForaDaRegua) + ' serviço(s) ficam fora da régua de rede por construção (o motor distribui serviço sem predecessora)' : '') +
' · ' + d(Ca.achados).length + ' achado(s) ao todo.</p></div></div>';
return Ia;
},
sqConf: function (xa) {
var ya = "confiança " + A(n(xa.conf) * 100, 0) + "% (peso editorial da matriz — não é estatística)";
if (xa.purezaMedida) ya += " × pureza " + A(n(xa.pureza) * 100, 0) + "% (medida: quanto do valor da etapa é mesmo desta categoria)";
else ya += " · pureza não medida nesta etapa";
return ya;
},
sqPredPorExtenso: function (xa) {
var ya = d(xa.preds), za = d(xa.predsNum), Aa = xa.lags || {}, Ba = xa.tipos || {}, Ca = [], Da;
for (Da = 0; Da < ya.length; Da++) {
var Ea = ya[Da], Fa = za[Da] == null ? "?" : String(za[Da]);
var Ga = b(Aa, Ea) ? n(Aa[Ea]) : null;
var Ha = b(Ba, Ea) && String(Ba[Ea]).toUpperCase() === "II";
if (Ha) Ca.push(Ga ? "começa " + A(Math.abs(Ga), 0) + " dia(s) úteis depois de " + Fa + " COMEÇAR" : "começa junto com " + Fa);
else if (Ga == null) Ca.push("começa quando " + Fa + " terminar");
else if (Ga < 0) Ca.push("começa " + A(-Ga, 0) + " dia(s) úteis ANTES de " + Fa + " acabar");
else if (Ga === 0) Ca.push("começa quando " + Fa + " acabar, sem a sobreposição automática do paralelismo");
else Ca.push("começa " + A(Ga, 0) + " dia(s) úteis DEPOIS de " + Fa + " acabar");
}
return Ca.length ? Ca.join(" · ") : "sem predecessora: começa no início da obra";
},
sqGanho: function (xa) {
var ya = xa && xa.sozinha;
if (!ya) return '<span class="sq-nd">ganho sozinha: não medido</span>';
if (ya.fechaLaco === true) {
return '<span class="sq-laco" title="' + r(ya.porqueNaoMedido || "") + '">⚠ sozinha fecha laço — sem ganho próprio</span>';
}
if (!ya.medido) return '<span class="sq-nd" title="' + r(ya.porqueNaoMedido || "") + '">ganho sozinha: não medido</span>';
var za = n(ya.dias);
return '<span class="sq-dias' + (za > 0 ? ' bom' : (za < 0 ? ' ruim' : '')) + '" title="Medido pelo motor: o cronograma foi calculado com e sem ESTA ligação sozinha.">' +
(za > 0 ? '−' + A(za, 0) + ' dia(s)' : (za < 0 ? '+' + A(-za, 0) + ' dia(s)' : 'sem mudança de prazo')) + '</span>';
},
seqHtml: function (xa, ya, za) {
za = za || {};
var Aa = this;
if (!xa || xa.ok !== true) {
return '<p style="font-size:13px">' + o(String((xa && xa.erro) || "Não consegui montar as sugestões de sequência.")) + '</p>';
}
ya = ya || {};
var Ba = d(xa.ligacoes), Ca = "";
Ca += '<p class="sq-carimbo"><b>HEURÍSTICA — confira antes de aplicar.</b> Estas ligações saem de uma matriz de precedência de obra escrita à mão ' +
'(fundação antes de estrutura, revestimento antes de pintura). Ela não conhece a sua obra: é palpite de engenharia, não regra do sistema.</p>';
var Da = xa.economia || {};
var Ea = Ba.length > 0 && Ba.every(function (Ia, Ja) { return ya[Ja] === true; });
Ca += '<div class="sq-eco">';
if (!Da.medido) {
Ca += '<b>Economia do conjunto: não medida.</b> ' + r(Da.porque || "");
} else if (!Ea) {
Ca += '<b>A economia medida vale só para o conjunto inteiro.</b> O motor mediu ' + r(Da.escopo || "") +
' — marcar parte da lista não entrega parte dos dias, e por isso o número só aparece com <b>todas</b> marcadas.';
} else {
var Fa = n(Da.dias);
Ca += '<b>Com as ' + Ba.length + ' ligações aplicadas JUNTAS: ' +
(Da.sentido === "encurta" ? 'a obra encurta ' + A(Fa, 0) + ' dia(s)'
: (Da.sentido === "alonga" ? 'a obra ALONGA ' + A(-Fa, 0) + ' dia(s)' : 'o prazo não muda')) + '.</b> ' +
n(Da.diasAntes) + ' → ' + n(Da.diasDepois) + ' dias úteis. ' + r(Da.porque || "") +
' <span class="muted">(' + r(Da.escopo || "") + ')</span>';
}
Ca += '</div>';
d(xa.avisos).forEach(function (Ia) { Ca += '<div class="cx-aviso">' + r(Ia) + '</div>'; });
if (!Ba.length) return Ca + '<p style="font-size:13px">Nenhuma ligação a propor.</p>';
Ca += '<div class="sq-lista">';
Ba.forEach(function (Ia, Ja) {
var Ka = !!(Ia.sozinha && Ia.sozinha.fechaLaco === true);
var La = d(Ia.dependeDe);
var Ma = ya[Ja] === true;
var Na = String(Ia.alvoNum == null ? "" : Ia.alvoNum);
Ca += '<label class="sq-item' + (Ka ? ' laco' : '') + '">' +
'<input type="checkbox" data-sq-idx="' + Ja + '"' + (Ma ? ' checked' : '') + '>' +
'<span class="sq-corpo">';
var Oa = String(Ia.token || "") || (d(Ia.predsNum).join(", ") || "—");
if (Oa === "0") Oa = "nada (começa no início da obra)";
Ca += '<span class="sq-alvo"><b>' + o(Na) + ' ' + o(C(Ia.alvoNome, 46)) + '</b>' +
' <span class="muted" title="' + o(Aa.sqPredPorExtenso(Ia)) + '">passa a depender de ' + o(Oa) +
(String(Ia.tokenHoje || "") && String(Ia.tokenHoje) !== String(Ia.token) ? ' <span class="sq-hoje">(hoje: ' + o(String(Ia.tokenHoje)) + ')</span>' : '') + '</span>' +
' <span class="sq-cat">' + o(String(Ia.catNome || Ia.cat || "")) + '</span>' +
' <span class="sq-niv">' + o(Ia.nivel === "folha" ? "subetapa" : "etapa") + '</span></span>';
Ca += '<span class="sq-porque">' + r(Ia.motivo || (Ia.op && Ia.op.motivo) || "") + '</span>';
Ca += '<span class="sq-linha">' + Aa.sqGanho(Ia) + ' <span class="sq-conf">' + o(Aa.sqConf(Ia)) + '</span></span>';
if (La.length) {
var Pa = [];
La.forEach(function (Qa) { var Ra = Ba[Qa]; if (Ra) Pa.push(String(Ra.alvoNum)); });
Ca += '<span class="sq-dep">precisa das ligações ' + o(Pa.join(", ")) + ' aplicadas antes — marcar esta marca aquelas junto</span>';
}
if (Ka) Ca += '<span class="sq-aviso">' + r(Ia.sozinha.porqueNaoMedido || "") + '</span>';
d(Ia.espera).forEach(function (Qa) {
if (Qa && Qa.msg) Ca += '<span class="sq-espera">' + r(Qa.msg) + '</span>';
});
Ca += '</span></label>';
});
Ca += '</div>';
var Ga = d(xa.pendentes);
if (Ga.length) {
Ca += '<details class="sq-mais"><summary>' + Ga.length + ' nó(s) que a matriz não decide</summary><ul class="cx-lista">';
Ga.slice(0, 12).forEach(function (Ia) {
Ca += '<li>' + o(String(Ia.num || Ia.alvoNum || "")) + ' ' + o(C(Ia.nome || Ia.alvoNome, 40)) + ' — ' + r(Ia.porque || Ia.motivo || "sem motivo declarado") + '</li>';
});
if (Ga.length > 12) Ca += '<li>e mais ' + (Ga.length - 12) + '</li>';
Ca += '</ul></details>';
}
var Ha = d(xa.paralelismos);
if (Ha.length && za.comParalelos !== false) {
Ca += '<details class="sq-mais"><summary>' + Ha.length + ' frente(s) hoje em fila que poderiam andar juntas</summary><ul class="cx-lista">';
Ha.slice(0, 10).forEach(function (Ia) {
Ca += '<li><b>' + o(String(Ia.aNum)) + ' × ' + o(String(Ia.bNum)) + '</b> ' + o(C(Ia.bNome, 34)) + ' — ' + r(Ia.porque || "") +
(Ia.medido && Ia.dias != null ? ' <b>(' + A(n(Ia.dias), 0) + ' d medidos)</b>' : ' <span class="muted">(sem dia medido' + (Ia.porqueNaoMedido ? ': ' + r(Ia.porqueNaoMedido) : '') + ')</span>') + '</li>';
});
if (Ha.length > 10) Ca += '<li>e mais ' + (Ha.length - 10) + '</li>';
Ca += '</ul></details>';
}
return Ca;
},
nrDados: function (xa) {
if (!xa) return null;
var ya = i("CronoIA", "./cronoia.js");
if (!ya || typeof ya.narrativa !== "function") return null;
try { return ya.narrativa(xa, {}); } catch (za) {
return { ok: false, erro: "não consegui escrever a leitura executiva: " + String((za && za.message) || za) + ". Os números abaixo continuam valendo." };
}
},
nrBase: function (xa, ya) {
var za = xa && xa.ancora;
if (!za || !za.data) return "";
var Aa = za.fonte === "obra" ? "do início da obra" : (za.fonte === "base" ? "do início congelado na linha de base" : "do início do plano/orçamento");
var Ba = "as datas desta leitura saem do cronograma recalculado a partir " + Aa + " (" + D(za.data) + ")";
var Ca = ya && ya.dataInicio ? x(ya.dataInicio) : "";
if (Ca && Ca !== D(za.data)) Ba += " — a sub-aba Cronograma parte de " + Ca + " (o início gravado no orçamento) e por isso termina em outra data";
return Ba;
},
narrativaHtml: function (xa, ya, za) {
if (!xa) return "";
if (xa.ok !== true) {
return '<div class="nr nr-sem"><b>Leitura executiva indisponível.</b> ' + o(String(xa.erro || "o motor não disse por quê")) + '</div>';
}
var Aa = this.nrBase(ya, za);
var Ba = '<div class="nr"><div class="nr-cab">Leitura executiva <span class="muted">— escrita a partir de ' + o(d(xa.fontes).join(", ") || "CronoPlan.painel") + ', sem número novo</span></div>';
Ba += '<p class="nr-txt">' + o(String(xa.texto || "")) + '</p>';
if (Aa) Ba += '<p class="nr-falta" style="margin-top:4px">' + o(Aa) + '</p>';
return Ba + '</div>';
},
narrativaRessalvas: function (xa) {
if (!xa || xa.ok !== true) return "";
var ya = "", za = d(xa.naoDaParaDizer);
if (za.length) {
ya += '<div class="nr nr-ress"><details class="nr-falta"><summary><b>O que a leitura executiva não pôde dizer</b> (' + za.length + ')</summary><ul class="cx-lista">';
za.slice(0, 4).forEach(function (Aa) { ya += '<li>' + o(String(Aa)) + '</li>'; });
if (za.length > 4) ya += '<li>e mais ' + (za.length - 4) + '</li>';
ya += '</ul></details></div>';
}
d(xa.avisos).forEach(function (Aa) { ya += '<div class="cx-aviso">' + o(String(Aa)) + '</div>'; });
return ya;
},
rpNomes: function (xa) {
var ya = [];
d(xa).forEach(function (za) {
if (!za) return;
var Aa = (typeof za === "string") ? za : String(za.nome || "");
if (!Aa && za.id != null) Aa = String(za.id);
if (Aa) ya.push(C(Aa, 34));
});
return ya.length ? ya.join(", ") : "(o motor não nomeou)";
},
RP_TIPO: { duracao: "duração", equipes: "equipes", paralelismo: "paralelismo" },
rpDePara: function (xa) {
var ya = xa.de == null ? "" : String(xa.de), za = xa.para == null ? "" : String(xa.para);
if (xa.tipo === "duracao") return ya === za ? "" : o(ya) + " → " + o(za) + " dias úteis";
if (xa.tipo === "equipes") return ya === za ? "" : o(ya) + " → " + o(za) + " equipe(s)";
var Aa = xa.op || {}, Ba = d(Aa.preds), Ca = Aa.lags || {}, Da = Aa.tipos || {};
var Ea = za ? za.split(",") : [], Fa = [], Ga;
for (Ga = 0; Ga < Ba.length; Ga++) {
var Ha = Ba[Ga], Ia = (Ea[Ga] == null ? "?" : String(Ea[Ga])).replace(/^\s+|\s+$/g, "");
var Ja = b(Ca, Ha) ? n(Ca[Ha]) : null;
var Ka = b(Da, Ha) && String(Da[Ha]).toUpperCase() === "II";
Fa.push(Ia + (Ka ? "II" : "") + (Ja == null ? "" : (Ja < 0 ? "-" + (-Ja) : "+" + Ja)));
}
var La = Fa.join(",");
if (!La || La === ya) return "";
return "depende de " + o(ya || "—") + " → " + o(La);
},
replanHtml: function (xa) {
var ya = this;
if (!xa) return '<p style="font-size:13px">Não consegui montar o replanejamento.</p>';
if (xa.ok !== true) return '<p style="font-size:13px">' + o(String(xa.erro || "o motor não disse por quê")) + '</p>';
var za = '', Aa = xa.alvo || {}, Ba = xa.base || {};
za += '<div class="rp-cab"><b>Atraso a recuperar: ' + n(Aa.dias) + ' dia(s) úteis.</b>' +
(Aa.porque ? ' <span class="muted">' + o(String(Aa.porque)) + '</span>' : '');
if (Aa.foraDaFaixa) za += '<div class="cx-aviso">' + o(String(Aa.foraDaFaixa)) + '</div>';
za += '<div class="muted" style="font-size:12px">Hoje o plano tem ' + n(Ba.dias) + ' dia(s) úteis e ' + n(Ba.criticos) + ' tarefa(s) no caminho crítico. ' +
n(xa.medicoes) + ' medição(ões) rodadas pelo motor (cada uma é um cálculo inteiro do cronograma).</div></div>';
var Ca = d(xa.opcoes);
if (!Ca.length) {
za += '<p style="font-size:13px"><b>Nenhuma opção MEDIDA recuperou prazo.</b> Isto não quer dizer que não há saída — quer dizer que nenhuma das que o motor conseguiu medir mexeu na data de entrega.</p>';
} else {
za += '<p class="rp-ord">As opções abaixo estão ordenadas pelo <b>efeito medido</b> — o motor rodou o cronograma inteiro com e sem cada uma. Marque as que vão ao orçamento.</p>';
za += '<div class="rp-lista">';
Ca.forEach(function (Ga, Ha) {
za += '<label class="rp-item"><input type="checkbox" data-rp-idx="' + Ha + '"><span class="rp-corpo">';
var Ia = ya.rpDePara(Ga);
za += '<span class="rp-tit"><b>' + o(String(Ga.num == null ? "" : Ga.num)) + ' ' + o(C(Ga.nome, 44)) + '</b> ' +
'<span class="rp-tipo">' + o(ya.RP_TIPO[String(Ga.tipo)] || String(Ga.tipo || "")) + '</span> ' +
(Ia ? '<span class="muted">' + Ia + '</span>' : '') + '</span>';
za += '<span class="rp-num"><b class="rp-dias">−' + A(n(Ga.diasRecuperados), 0) + ' dia(s)</b> ' +
'<span class="muted">medido: o plano passa a ' + n(Ga.diasDepois) + ' dias úteis' + (Ga.fimDepois ? ' (término ' + o(x(Ga.fimDepois)) + ')' : '') + '</span></span>';
var Ja = d(Ga.entraramNoCritico), Ka = d(Ga.sairamDoCritico);
if (Ja.length || Ka.length) {
za += '<span class="rp-crit">';
if (Ja.length) za += '<b>entra(m) no caminho crítico:</b> ' + o(ya.rpNomes(Ja)) + '. ';
if (Ka.length) za += '<b>sai(em):</b> ' + o(ya.rpNomes(Ka)) + '.';
za += '</span>';
}
za += '<span class="rp-porque">' + r(Ga.porque || "") + '</span>';
if (Ga.exigeContratar) za += '<span class="rp-custo">⚠ exige contratar mais gente ou mais equipe — o prazo encurta no papel, o custo não está medido aqui</span>';
if (Ga.atendeSozinha === false) za += '<span class="rp-parcial">sozinha NÃO cobre o atraso inteiro</span>';
za += '</span></label>';
});
za += '</div>';
}
var Da = xa.combinado;
if (Da && Da.medido === true && Da.diasRecuperados != null) {
za += '<div class="rp-comb"><b>As ' + n(Da.quantas) + ' melhores JUNTAS: ' + A(n(Da.diasRecuperados), 0) + ' dia(s) recuperados</b> — ' +
'<b>medido de novo</b> pelo motor, não somado' +
(Da.somaDosIndividuais != null ? ' (a soma dos ganhos individuais daria ' + A(n(Da.somaDosIndividuais), 0) + ' dia(s))' : '') + '. ' +
o(String(Da.porque || "")) +
(Da.fimDepois ? ' Término ' + o(x(Da.fimDepois)) + '.' : '') + '</div>';
} else if (Da && Da.porque) {
za += '<div class="rp-comb"><b>Efeito de todas juntas: não medido.</b> ' + o(String(Da.porque)) + '</div>';
}
var Ea = d(xa.inertes), Fa = d(xa.naoMedidos);
if (Ea.length) {
za += '<details class="rp-mais"><summary>' + Ea.length + ' opção(ões) medida(s) que NÃO recuperam prazo</summary><ul class="cx-lista">';
Ea.slice(0, 10).forEach(function (Ga) {
za += '<li>' + o(String(Ga.num == null ? "" : Ga.num)) + ' ' + o(C(Ga.nome, 40)) + ' — ' + r(Ga.porque || "o motor mediu e a data não mudou") + '</li>';
});
if (Ea.length > 10) za += '<li>e mais ' + (Ea.length - 10) + '</li>';
za += '</ul></details>';
}
if (Fa.length) {
za += '<details class="rp-mais"><summary>' + Fa.length + ' opção(ões) que o motor NÃO mediu (nenhum dia é prometido)</summary><ul class="cx-lista">';
Fa.slice(0, 10).forEach(function (Ga) {
za += '<li>' + o(String(Ga.num == null ? "" : Ga.num)) + ' ' + o(C(Ga.nome, 40)) + ' — ' + r(Ga.porqueNaoMedido || "sem motivo declarado") + '</li>';
});
if (Fa.length > 10) za += '<li>e mais ' + (Fa.length - 10) + '</li>';
za += '</ul></details>';
}
d(xa.avisos).forEach(function (Ga) { za += '<div class="cx-aviso">' + o(String(Ga)) + '</div>'; });
d(xa.pendentes).forEach(function (Ga) {
za += '<div class="cx-aviso">' + o(String((Ga && (Ga.porque || Ga.motivo)) || Ga)) + '</div>';
});
return za;
},
DOCS: [
{ id: "fisico-financeiro", nome: "Físico-financeiro em matriz", papel: "a4-paisagem", publico: "cliente",
o: "As etapas nas linhas e os meses nas colunas, com o valor e o percentual de cada mês e o acumulado. É o quadro que a fiscalização pede.", obra: false },
{ id: "relatorio-mensal", nome: "Relatório mensal da obra", papel: "a4-paisagem", publico: "cliente",
o: "O mês fechado: avanço, diários, medições, fotos, clima, restrições e o que ficou de fora — com a verificação item a item.", obra: true },
{ id: "lookahead", nome: "Lookahead de 3 semanas", papel: "a4-paisagem", publico: "canteiro",
o: "As tarefas das próximas 3 semanas, o que está comprometido, o que está travado por restrição e o PPC da semana que passou.", obra: true },
{ id: "resumo-executivo", nome: "Resumo executivo (1 página)", papel: "a4-retrato", publico: "interno",
o: "Uma folha: avanço, prazo, situação, IDP, marcos e os pontos de atenção. É o que vai ao diretor.", obra: true }
],
PAPEIS_ROT: [["a4-retrato", "A4 retrato"], ["a4-paisagem", "A4 paisagem"], ["a3-retrato", "A3 retrato"], ["a3-paisagem", "A3 paisagem"]],
PUBLICOS_ROT: [["interno", "Interno (a equipe da empresa)"], ["canteiro", "Canteiro (a equipe da obra)"],
["fiscalizacao", "Fiscalização"], ["cliente", "Cliente / contratante"]],
docsHtml: function (xa) {
var ya = this, za = !!(xa && xa.pr && xa.pr.painel && xa.obra && xa.obra.alvo && xa.obra.alvo.obra && xa.obra.alvo.nivel === 0);
var Aa = (xa && xa.obra && !xa.obra.podeGestao)
? "Estes três documentos são da OBRA em andamento (diários, medições, restrições) — e a obra é da Gestão de Obras."
: "Nenhuma obra desta revisão está ligada a este orçamento. Ligue a obra (linha de cima da aba) para estes três documentos existirem.";
var Ba = '<p style="font-size:13px;margin:0 0 10px">Cada documento sai pelo mesmo caminho de impressão do resto do app: abre pronto na tela, com <b>Imprimir / Salvar PDF</b> no topo.</p>';
Ba += '<div class="dx-lista">';
this.DOCS.forEach(function (Ca) {
var Da = Ca.obra && !za;
Ba += '<div class="dx-item' + (Da ? ' off' : '') + '"><div class="dx-nome"><b>' + o(Ca.nome) + '</b></div>' +
'<div class="dx-o">' + o(Ca.o) + '</div>';
if (Da) {
Ba += '<div class="dx-bloq">' + o(Aa) + '</div>';
} else {
Ba += '<div class="dx-acao"><label>Papel <select data-dx-papel="' + o(Ca.id) + '">';
ya.PAPEIS_ROT.forEach(function (Ea) {
Ba += '<option value="' + Ea[0] + '"' + (Ea[0] === Ca.papel ? ' selected' : '') + '>' + o(Ea[1]) + '</option>';
});
Ba += '</select></label><label title="' +
o("Quem vai ler decide o que entra no papel: o motor tira do documento de fora o que é recado interno à equipe da empresa. O padrão é o deste documento.") +
'">Para quem <select data-dx-publico="' + o(Ca.id) + '">';
ya.PUBLICOS_ROT.forEach(function (Ea) {
Ba += '<option value="' + Ea[0] + '"' + (Ea[0] === Ca.publico ? ' selected' : '') + '>' + o(Ea[1]) + '</option>';
});
Ba += '</select></label><button class="btn sm primary" data-acao="crono-doc" data-doc="' + o(Ca.id) + '">Gerar</button></div>';
}
Ba += '</div>';
});
return Ba + '</div>';
},
MSP_RELATO: [["recursos", "Gente (profissões e horas)"], ["custo", "Dinheiro (preço de VENDA)"],
["base", "Linha de base (a barra cinza)"], ["avanco", "Avanço da obra"], ["restricoes", "Datas fixadas e prazos-limite"]],
mspRelatoHtml: function (xa) {
if (!xa || typeof xa !== "object") return "";
var ya = this, za = [], Aa = [], Ba = false;
this.MSP_RELATO.forEach(function (Ea) { if (xa[Ea[0]] != null) Ba = true; });
var Ca = xa.opcionais;
if (Ca && Ca.fora > 0) Ba = true;
if (!Ba) return "";
this.MSP_RELATO.forEach(function (Ea) {
var Fa = xa[Ea[0]];
if (Fa == null) { Aa.push(Ea[1] + ": não foi pedido nesta exportação."); return; }
var Ga = String(Fa.motivo || "");
if (Fa.ok === true) za.push('<b>' + o(Ea[1]) + ':</b> ' + o(Ga));
else Aa.push(Ea[1] + ": " + (Ga || "não saiu, e o motor não disse por quê."));
});
var Da = '<div class="dx-relato">';
if (Ca && Ca.fora > 0) {
Da += '<div style="background:#f59e0b1f;border-left:3px solid #b45309;padding:6px 10px;margin-bottom:8px;font-size:12.5px">' +
'<b>' + o(String(Ca.fora)) + ' etapa' + (Ca.fora === 1 ? '' : 's') + ' opcional' + (Ca.fora === 1 ? '' : 'is') +
' não entra' + (Ca.fora === 1 ? '' : 'm') + ' neste arquivo:</b> ' +
o(d(Ca.etapas).map(function (Ea) { return (Ea.numero ? Ea.numero + " " : "") + (Ea.nome || ""); }).join(" · ")) +
'. O prazo e o valor deste arquivo são os do escopo contratado — o mesmo da proposta.' +
'</div>';
}
Da += '<b>O que foi neste arquivo</b> <span class="muted">(medido pelo motor no próprio XML — MSProject opts.relato)</span><ul class="cx-lista">';
if (!za.length) Da += '<li>Nada além das tarefas, das datas e das dependências.</li>';
za.forEach(function (Ea) { Da += '<li>' + Ea + '</li>'; });
Da += '</ul>';
if (Aa.length) {
Da += '<b>O que NÃO foi</b><ul class="cx-lista">';
Aa.forEach(function (Ea) { Da += '<li>' + o(Ea) + '</li>'; });
Da += '</ul>';
}
return Da + '</div>';
},
MPP_CONF: [["tarefas", "tarefas"], ["datas", "datas conferidas"], ["elos", "dependências"],
["feriados", "feriados"], ["recursos", "profissões"], ["alocacoes", "alocações"],
["custoTotal", "custo total (R$)"], ["horas", "horas"], ["bases", "linhas de base"], ["avancos", "avanços"]],
mppConferidoHtml: function (xa, ya, za) {
var Aa = '<div class="dx-relato"><b>O que o MS Project leu de volta do arquivo</b> ' +
'<span class="muted">(números medidos DENTRO do .mpp reaberto, não prometidos)</span><ul class="cx-lista">';
Aa += '<li><b>' + n(xa) + '</b> tarefa(s) no arquivo.</li>';
var Ba = (ya && typeof ya === "object") ? ya : {};
this.MPP_CONF.forEach(function (Da) {
if (Ba[Da[0]] == null) return;
Aa += '<li>' + o(Da[1]) + ': <b>' + o(A(n(Ba[Da[0]]), (Da[0] === "custoTotal" || Da[0] === "horas") ? 2 : 0)) + '</b></li>';
});
Aa += '</ul>';
var Ca = d(za);
if (Ca.length) {
Aa += '<b>O que a ponte NÃO leva para o .mpp</b><ul class="cx-lista">';
Ca.forEach(function (Da) { Aa += '<li>' + o(String(Da)) + '</li>'; });
Aa += '</ul><p class="muted" style="font-size:12px;margin:0">Tudo isto existe no arquivo <b>XML</b> — se precisar de algum deles, use o XML.</p>';
}
return Aa + '</div>';
},
mppAcoes: function (xa) {
if (!xa) {
return '<button class="btn sm n3" data-acao="crono-mpp-status" aria-label="Gerar .mpp — verificar" ' +
'title="Gerar .mpp — verificar: este computador pode gerar o .mpp nativo do MS Project, se o Project estiver instalado aqui. Verificar sobe um Project invisível por alguns segundos — por isso não é feito sozinho ao abrir a aba.">' +
'<span class="cx-mpp-tag">.mpp?</span></button>';
}
if (xa.carregando) return '<button class="btn sm n3" disabled><span class="cx-mpp-tag">.mpp</span> verificando o MS Project…</button>';
if (xa.erro) {
return '<span class="cx-mpp-sem" title="' + o(String(xa.erro)) + '">.mpp: ' + o(C(String(xa.erro), 70)) + '</span>' +
'<button class="btn sm n3" data-acao="crono-mpp-status">tentar de novo</button>';
}
if (xa.temProject && xa.automacao === "ok") {
return '<button class="btn sm n3" data-acao="crono-mpp" aria-label="Gerar .mpp" title="' +
o("Gerar .mpp — gera o arquivo .mpp nativo com o MS Project" + (xa.versao ? " " + xa.versao : "") + " deste computador. Demora cerca de 20 segundos.") + '">' +
'<span class="cx-mpp-tag">.mpp</span></button>';
}
var ya = String(xa.motivo || (xa.verificou === false ? "não consegui verificar se este computador tem o MS Project." : "a automação do MS Project não respondeu neste computador."));
return '<span class="cx-mpp-sem" title="' + o(ya + " O arquivo XML ao lado abre no Project, no ProjectLibre e no GanttProject.") + '">.mpp indisponível: ' + o(C(ya, 70)) + '</span>' +
'<button class="btn sm n3" data-acao="crono-mpp-status" title="Verificar de novo (a resposta anterior vale por 10 minutos)">verificar de novo</button>';
},
GX_TELA_TOPO: 190,
render: function (xa, ya) {
ya = ya || this.estado(null, xa.orc);
if (!(xa.obra && xa.obra.podeGestao)) { ya.semReal = true; if (ya.sub === "real") ya.sub = "cronograma"; }
if (xa.painel === "gantt" || xa.painel === "fisico" || xa.painel === "real" || xa.painel === "parametros") {
var za = '<style>' + fa + '</style><div class="cx cx-painel-so" data-cx-sub="' + o(xa.painel) + '">';
if (xa.painel === "fisico") za += this.fisico(xa, ya);
else if (xa.painel === "real") za += this.real(xa, { janela: true });
else if (xa.painel === "parametros") za += this.parametros(xa, ya);
else { xa.cartao = ""; za += this.cronograma(xa, ya); }
return za + '</div>';
}
var Aa = '<style>' + fa + '</style><div class="cx" data-cx-sub="' + o(ya.sub) + '">';
la = xa;
try { Aa += this.barra(ya, this.faixaObra(xa.obra)); } finally { la = null; }
if (ya.sub === "fisico") Aa += this.fisico(xa, ya);
else if (ya.sub === "parametros") Aa += this.parametros(xa, ya);
else if (ya.sub === "real") Aa += this.real(xa);
else {
var Ba = ma(ya.sub);
if (Ba && oa(Ba, xa, ya) && typeof Ba.render === "function") Aa += String(Ba.render(xa, ya) || "");
else Aa += this.cronograma(xa, ya);
}
return Aa + '</div>';
},
real: function (xa, ya) {
var za = xa.obra || {}, Aa = za.alvo || {}, Ba = !!(ya && ya.janela);
if (Ba && !za.podeGestao) {
return '<div class="card cx-card"><p style="margin:0 0 8px;font-size:13px">' + o("O previsto × realizado compara o cronograma com a obra, e isso é da Gestão de Obras — que não está liberada nesta conta. O Gantt e o físico-financeiro continuam valendo.") + '</p></div>';
}
if (xa.pr && xa.pr.painel) {
var Ca = this.nrDados(xa.pr.painel);
return this.painelPR(xa.pr, { completo: true, origem: "orc",
aposKpis: this.narrativaHtml(Ca, xa.pr.painel, xa.r) + this.narrativaRessalvas(Ca) });
}
var Da, Ea = "";
var Fa = d(za.outras);
if (!d(za.obras).length && !za.ocultas && Fa.length) {
Da = "A obra " + (Fa[0].obra.nome || "") + " está ligada à revisão " + (Fa[0].maisNova ? "mais nova " : "") + (Fa[0].orcNumero || Fa[0].orcId) + " deste orçamento — o previsto × realizado dela é medido sobre aquele orçamento.";
Ea = Ba ? "" : '<button class="btn sm" data-acao="crono-abrir-orc" data-orc="' + o(Fa[0].orcId) + '">Abrir o orçamento ligado à obra</button>';
if (Ba) Da += " Abra aquele orçamento na janela principal.";
} else if (!d(za.obras).length) {
Da = za.ocultas || za.ocultasOutras ? (Number(za.ocultas) || 0) + (Number(za.ocultasOutras) || 0) + " obra(s) ligada(s) a este orçamento (ou a uma revisão dele) que o seu usuário não vê — o previsto × realizado é da obra, e fica com quem pode vê-la."
: "Nenhuma obra ligada a este orçamento. O previsto × realizado compara o planejado com os diários e as medições de uma obra: crie a obra deste orçamento (" + (Ba ? "na janela principal, aba Cronograma" : "botão na linha de cima") + ") para acompanhar.";
} else if (!Aa.obra) Da = d(za.obras).length + " obras ligadas a este orçamento — escolha " + (Ba ? "na janela principal (aba Cronograma)" : "na linha de cima") + " qual acompanhar.";
else if (Aa.nivel > 0) {
Da = "A obra " + (Aa.obra.nome || "") + " está ligada a uma revisão anterior deste orçamento — o previsto × realizado mede sobre o orçamento ligado a ela. Passe a obra para esta revisão (" + (Ba ? "na janela principal" : "linha de cima") + ") ou abra o orçamento ligado a ela.";
if (Aa.obra.orcamentoId && !Ba) Ea = '<button class="btn sm" data-acao="crono-abrir-orc" data-orc="' + o(Aa.obra.orcamentoId) + '">Abrir o orçamento ligado à obra</button>';
} else Da = "Não consegui montar o previsto × realizado da obra " + (Aa.obra.nome || "") + " agora — a sub-aba Cronograma continua valendo. Se persistir, avise o suporte.";
return '<div class="card cx-card"><p style="margin:0 0 8px;font-size:13px">' + o(Da) + '</p>' + Ea + '</div>';
},
faixaObra: function (xa) {
xa = xa || {};
if (!xa.podeGestao) {
return '<div class="cx-faixa muted" title="Aqui fica o cronograma da proposta; o acompanhamento da obra (executado × previsto) é feito na Gestão de Obras.">Previsto × realizado da obra é da <b>Gestão de Obras</b>.</div>';
}
var ya = d(xa.obras), za = xa.alvo || {}, Aa = '<div class="cx-faixa">';
var Ba = d(xa.outras), Ca = Number(xa.ocultasOutras) || 0;
if (!ya.length && !xa.ocultas && (Ba.length || Ca)) return Aa + this._faixaOutras(Ba, Ca) + '</div>';
if (!ya.length && !xa.ocultas) {
return Aa + '<span class="muted" title="O acompanhamento previsto × realizado começa quando uma obra for vinculada a este orçamento (Gestão → Obras).">Nenhuma obra ligada a este orçamento.</span>' +
(xa.podeCriar ? '<button class="btn sm" data-acao="crono-obra-criar" title="Abre o cadastro de obra já preenchido com este orçamento, o início do cronograma e o término que ele calcula. Nada é gravado sem você salvar.">Criar obra deste orçamento</button>' : '') + '</div>';
}
if (!ya.length) return Aa + '<span class="muted">' + xa.ocultas + ' obra(s) ligada(s) que o seu usuário não vê</span></div>';
var Da = null;
if (za.obra) ya.forEach(function (Ha) { if (Ha.obra && Ha.obra.id === za.obra.id) Da = Ha; });
if (!Da && ya.length === 1) Da = ya[0];
if (!Da) {
Aa += '<span><b>' + ya.length + ' obras</b> ligadas a este orçamento — escolha qual acompanhar:</span>';
ya.slice(0, 6).forEach(function (Ha) {
Aa += '<button class="btn sm" data-acao="crono-obra-sel" data-obra="' + o(Ha.obra.id) + '" title="' + o(Ha.obra.nome || "") + '">' + o(C(Ha.obra.nome || "sem nome", 28)) +
(Ha.nivel > 0 ? ' <span class="muted">(revisão ' + o(Ha.orcNumero || "anterior") + ')</span>' : '') + '</button>';
});
if (ya.length > 6) Aa += '<span class="muted">e mais ' + (ya.length - 6) + '</span>';
if (xa.ocultas) Aa += '<span class="muted">' + xa.ocultas + ' obra(s) ligada(s) que o seu usuário não vê</span>';
return Aa + '</div>';
}
var Ea = Da.obra, Fa = o(Ea.nome || "sem nome");
if (za.tipo === "plano") Aa += '<span class="cx-modo" title="Este orçamento está aprovado: o que se edita aqui (durações, dependências, parâmetros, modo executivo, Execução → Enviar) vai para o plano de execução da obra. A proposta aprovada, o PDF da proposta e o desembolso dela ficam como foram.">Editando o <b>PLANO DE EXECUÇÃO</b> da obra <b>' + Fa + '</b> — a proposta aprovada não muda.</span>';
if (Da.nivel > 0) {
Aa += '<span class="cx-chip" title="' + o(Ea.nome || "") + '"><span class="cx-chip-txt">Obra: <b>' + Fa + '</b>';
Aa += ' <span class="muted">· ligada à revisão anterior ' + o(Da.orcNumero || "") + '</span></span></span>';
if (xa.podeEditarObra) Aa += '<button class="btn sm acao-forte" data-acao="crono-obra-passar" data-obra="' + o(Ea.id) + '" title="Mostra o antes → depois das quantidades e pede confirmação. Diários e medições continuam na mesma obra.">Passar a obra para esta revisão</button>';
Aa += '<button class="btn sm" data-gopen="obras:' + o(Ea.id) + '" title="Abrir cadastro da obra — na Gestão de Obras">Cadastro da obra</button>';
} else {
Aa += '<span class="cx-chip" title="' + o("Obra " + (Ea.nome || "") + (xa.chipTitulo ? " — " + xa.chipTitulo : "")) + '"><span class="cx-chip-txt">' +
(xa.chip ? '<span class="cx-chipnum">' + xa.chip + '</span> <span class="muted">·</span> ' : '') + 'Obra <b>' + Fa + '</b></span></span>';
Aa += (xa.chipPorta || '') + '<button class="btn sm" data-acao="crono-planejamento" data-obra="' + o(Ea.id) + '" title="Abrir planejamento da obra — o cronograma da obra: previsto × realizado, linha de base e histórico">Abrir planejamento</button>';
if (za.planoIlegivel) {
Aa += '<span class="cx-faixa-nota" role="alert" data-cx-ilegivel="1" title="' + o(za.planoIlegivel.recado || "") + '">⚠ Planejamento da obra ilegível neste aparelho — nada dele é mostrado nem gravado aqui</span>';
if (za.planoIlegivel.admin) {
Aa += '<button class="btn sm acao-forte" data-acao="backup" title="Abre o backup: restaure o arquivo de antes do problema — o planejamento das obras volta inteiro.">Restaurar um backup</button>' +
'<button class="btn sm" data-acao="liberar-ilegivel" title="Guarda o conteúdo ilegível à parte (nada é apagado) e deixa o planejamento das obras recomeçar vazio. Use quando não houver backup — com a nuvem ligada, ela traz de volta o que tem.">Guardar à parte e recomeçar</button>';
} else Aa += '<span class="muted">Avise o administrador da conta.</span>';
} else if (za.planoAlheio) {
Aa += '<span class="muted cx-faixa-nota" title="O plano de execução da obra foi iniciado a partir do orçamento ' + o(za.planoAlheio.orcNumero || za.planoAlheio.orcamentoId || "") + ', que não é este nem uma revisão dele.">Plano da obra: de outro orçamento (' + o(C(za.planoAlheio.orcNumero || za.planoAlheio.orcamentoId || "", 20)) + ')</span>';
if (xa.podeEditarObra) Aa += '<button class="btn sm acao-forte" data-acao="crono-plano-iniciar" data-obra="' + o(Ea.id) + '" data-reiniciar="1" title="Copia o cronograma deste orçamento para o plano da obra. Mostra antes o que se perde e pede confirmação.">Reiniciar plano a partir deste orçamento</button>';
} else if (za.travado && !za.plano) {
Aa += '<span class="muted cx-faixa-nota" title="Aprovado: o cronograma da proposta não muda — para replanejar a obra, inicie o plano de execução dela.">Aprovado: o cronograma da proposta não muda.</span>';
if (xa.podeEditarObra) Aa += '<button class="btn sm acao-forte" data-acao="crono-plano-iniciar" data-obra="' + o(Ea.id) + '" title="Copia este cronograma para a obra: a partir daí as edições desta aba vão para o plano da obra e a proposta aprovada fica intacta.">Iniciar plano de execução da obra</button>';
} else if (!za.aprovado && !za.travado && za.plano) {
var Ga = za.tipo === "plano";
Aa += '<span class="cx-seg" role="group" aria-label="O que esta aba edita"><button class="' + (Ga ? '' : 'on') + '" data-acao="crono-editar" data-modo="orc" aria-pressed="' + (Ga ? 'false' : 'true') + '" title="O cronograma da proposta (PDF, desembolso)">Proposta</button>' +
'<button class="' + (Ga ? 'on' : '') + '" data-acao="crono-editar" data-modo="plano" aria-pressed="' + (Ga ? 'true' : 'false') + '" title="O plano de execução da obra (previsto × realizado)">Plano da obra</button></span>';
}
}
if (ya.length > 1) Aa += '<button class="btn sm ghost" data-acao="crono-obra-sel" data-obra="" title="Este orçamento tem ' + ya.length + ' obras ligadas — escolher outra">trocar obra (' + ya.length + ')</button>';
if (xa.ocultas) Aa += '<span class="muted">' + xa.ocultas + ' obra(s) ligada(s) que o seu usuário não vê</span>';
return Aa + '</div>';
},
_faixaOutras: function (xa, ya) {
var za = '', Aa = xa[0];
if (Aa) {
za += '<span title="' + o(Aa.obra.nome || "") + '">Obra <b>' + o(C(Aa.obra.nome || "sem nome", 28)) + '</b> <span class="muted">· ligada à revisão ' + (Aa.maisNova ? 'mais nova ' : '') + '<b>' + o(Aa.orcNumero || Aa.orcId) +
'</b> — é por ela que a obra planeja e mede</span></span>';
za += '<button class="btn sm" data-acao="crono-abrir-orc" data-orc="' + o(Aa.orcId) + '" title="Abre o orçamento ligado à obra na aba Cronograma">Abrir o orçamento ligado à obra</button>';
if (xa.length > 1) za += '<span class="muted">e mais ' + (xa.length - 1) + ' obra(s) em outras revisões</span>';
}
if (ya) za += '<span class="muted">' + ya + ' obra(s) ligada(s) a outra revisão deste orçamento que o seu usuário não vê</span>';
return za;
},
barra: function (xa, ya) {
var za = '<div class="cx-barra"><div class="cx-subs" role="tablist">', Aa = la;
function Ba(Ea) {
return '<button class="cx-sub' + (xa.sub === Ea.id ? ' on' : '') + '" role="tab" aria-selected="' + (xa.sub === Ea.id ? 'true' : 'false') + '" data-acao="crono-sub" data-sub="' + o(Ea.id) + '">' + o(Ea.nome) + '</button>';
}
var Ca = {};
function Da(Ea) {
ja.forEach(function (Fa) {
if (Fa.depoisDe !== Ea || Ca[Fa.id] || !oa(Fa, Aa, xa)) return;
Ca[Fa.id] = 1; za += Ba(Fa); Da(Fa.id);
});
}
P.forEach(function (Ea) {
(function () {
if (!na(Ea.id)) return;
if (Ea.id === "real" && xa.semReal) return;
za += '<button class="cx-sub' + (xa.sub === Ea.id ? ' on' : '') + '" role="tab" aria-selected="' + (xa.sub === Ea.id ? 'true' : 'false') + '" data-acao="crono-sub" data-sub="' + Ea.id + '">' + o(Ea.nome) + '</button>';
})();
if (ja.length) Da(Ea.id);
});
ja.forEach(function (Ea) { if (!Ca[Ea.id] && oa(Ea, Aa, xa)) { Ca[Ea.id] = 1; za += Ba(Ea); Da(Ea.id); } });
za += '</div><div class="cx-acoes">' +
'<button class="btn sm icone" data-acao="cron-pdf" aria-label="Imprimir / PDF" title="Imprimir / PDF — abre o cronograma pronto para imprimir ou salvar em PDF (A4 paisagem), no detalhe que está na tela">' + u('imprimir') + '</button>' +
'<button class="btn sm icone" data-acao="crono-docs" aria-label="Documentos" title="Documentos — físico-financeiro em matriz, relatório mensal da obra, lookahead de 3 semanas e resumo executivo de 1 página, com papel e orientação escolhíveis.">' + u('relatorio') + '</button>' +
'<button class="btn sm icone" data-acao="cron-msproject" aria-label="MS Project (XML)" title="MS Project (XML) — exporta as etapas, durações e dependências, no detalhe que está na tela, com o dinheiro (preço de venda), as profissões e horas, a linha de base, o avanço da obra e as datas fixadas. Abre também no Project Libre e no GanttProject.">' + u('exportar') + '</button>' +
this.mppAcoes(xa.mpp) +
'</div>' + (ya || '') + '</div>';
return za;
},
seletorDetalhe: function (xa) {
var ya = '<span class="muted cx-rotulo">Detalhe:</span> <span class="cx-seg" role="group" aria-label="Detalhe do cronograma">';
M.forEach(function (za) {
ya += '<button class="' + (xa === za ? 'on' : '') + '" data-acao="crono-det" data-det="' + za + '" aria-pressed="' + (xa === za ? 'true' : 'false') + '">' + O[za] + '</button>';
});
return ya + '</span>';
},
interruptor: function (xa) {
var ya = !!(xa.exec && xa.exec.rede);
return '<button class="cx-toggle' + (ya ? ' on' : '') + '" data-acao="crono-exec" data-ligar="' + (ya ? '0' : '1') + '" role="switch" aria-checked="' + (ya ? 'true' : 'false') + '" title="' +
(ya ? 'LIGADO: a duração de cada etapa com subetapas é o vão da rede das subetapas (e é esse prazo que vai ao PDF, à proposta e ao desembolso). Clique para ver o antes → depois de desligar.'
: 'DESLIGADO: as subetapas são desenhadas dentro da duração de cada etapa. Clique para ver o antes → depois de ligar — nada é gravado sem você confirmar.') +
'"><span class="cx-knob"></span>Detalhar o prazo pelas subetapas (cronograma executivo)</button>';
},
pillOpcionais: function (xa) {
if (!xa || xa.totalDiasComOpcionais == null || xa.totalDiasComOpcionais === xa.totalDias) return "";
var ya = [];
d(xa.etapas).forEach(function (Ba) { if (Ba && Ba.foraDoPrazo) ya.push(Ba.numero ? (Ba.numero + " " + (Ba.nome || "")) : (Ba.nome || "")); });
var za = ya.length ? ya.join(" · ") : "";
var Aa = xa.dataFimComOpcionais && xa.dataFimComOpcionais.toLocaleDateString
? xa.dataFimComOpcionais.toLocaleDateString("pt-BR") : "";
return '<span class="pill cx-pill-opc" title="' +
o("O prazo acima é o do escopo que o Valor total cobra. Com a" + (ya.length === 1 ? "" : "s") +
" etapa" + (ya.length === 1 ? "" : "s") + " opcional" + (ya.length === 1 ? "" : "is") +
(za ? " (" + za + ")" : "") + " a obra iria a " + xa.totalDiasComOpcionais + " dias úteis" +
(Aa ? ", terminando em " + Aa : "") +
". Para contá-la no prazo, marque “Contar opcionais no prazo” em Parâmetros e clique em Recalcular.") +
'">com as opcionais: ' + o(String(xa.totalDiasComOpcionais)) + ' dias úteis' +
(Aa ? ' (' + o(Aa) + ')' : '') + '</span>';
},
cronograma: function (xa, ya) {
var za = xa.r, Aa = ya.detalhe, Ba = xa.cartao || "";
var Ca = c(za.atividades) && !(za.exec && za.exec.erro), Da = Ca && this.temFolhas(za);
if (!Ca) Aa = "etapa";
var Ea = (za.caminhoCritico || []).length;
Ba += '<div class="flex" style="gap:6px 12px;margin-bottom:4px;align-items:baseline;flex-wrap:wrap"><b class="cx-prazo">⏱ ' + za.totalDias + ' dias úteis (~' + za.totalSemanas + ' semanas)</b>' +
'<span class="muted">' + za.dataInicio.toLocaleDateString("pt-BR") + ' → ' + za.dataFim.toLocaleDateString("pt-BR") + '</span>' +
'<span class="pill cx-pill-crit" title="Etapas sem folga: atrasar qualquer uma delas atrasa a entrega da obra.">caminho crítico: ' + Ea + ' de ' + za.etapas.length + ' etapa' + (za.etapas.length === 1 ? '' : 's') + '</span>' +
(za.temCiclo ? '<span class="pill cx-pill-ciclo" title="Uma etapa depende de outra que, por sua vez, depende dela. O elo que fecha o laço foi ignorado no cálculo.">dependência circular — elo ignorado; revise a coluna “Depende de”</span>' : '') +
(xa.pillFeriados || '') +
this.pillOpcionais(za) +
this.csChip(xa, ya) +
this.prazoExtensoes(xa, ya) +
this.compatChip(xa, ya) +
this._prazoRegistrados(xa, ya) + '</div>';
if (xa.portaInicio) Ba += '<div class="cx-aviso cx-pendente">' + xa.portaInicio + '</div>';
Ba += this.compatFaixa(xa, ya);
Ba += this.saudePainel(xa, ya);
Ba += '<div class="flex" style="gap:6px 12px;margin-bottom:4px;align-items:center;flex-wrap:wrap">' + (Ca ? this.seletorDetalhe(Aa) + (Da ? this.interruptor(za) : '') : '') +
this.modoAvancoBotoes(xa, ya) + this.camadasBotao(xa.camadas) + '</div>';
Ba += this.modoAvancoFaixa(xa, ya);
if (za.exec && za.exec.erro) Ba += '<div class="cx-aviso">' + o(za.exec.erro) + '</div>';
var Fa = d(za.exec && za.exec.avisos), Ga = "", Ha = false;
var Ia = [], Ja = [];
Fa.forEach(function (bb) {
if (bb && bb.tipo === "aprovado-gravado") { Ha = true; Ia.push(bb); }
else Ja.push(bb);
});
Ia = Ia.concat(Ja);
var Ka = !!(xa.obra && xa.obra.podeGestao && d(xa.obra.obras).length);
if (Ia.length) {
Ga += '<div class="cx-aviso"><b>Subetapas:</b><ul class="cx-lista">';
Ia.slice(0, 5).forEach(function (bb) {
var cb = bb.msg;
if (bb.tipo === "aprovado-gravado") {
cb = String(bb.msg || "") + " Para trabalhar com o prazo novo, crie uma revisão" +
(Ka ? " (com obra ligada, a porta de replanejar a obra está na linha de cima)." : ".");
}
Ga += '<li>' + o(cb) + '</li>';
});
if (Ia.length > 5) Ga += '<li>e mais ' + (Ia.length - 5) + ' aviso(s)</li>';
Ga += '</ul>' + (Ha ? '<button class="btn sm" data-acao="crono-revisao" title="Cria a revisão deste orçamento aprovado (o aprovado fica intacto) e abre ela">Criar revisão</button>' : '') + '</div>';
}
var La = d(za.restricoes && za.restricoes.avisos), Ma = "";
var Na = [], Oa = h();
if (Oa && typeof Oa.dataFixadaDomina === "function") {
d(za.etapas).forEach(function (bb, cb) {
var db = null;
try { db = bb ? Oa.dataFixadaDomina(za, bb.id) : null; } catch (eb) { db = null; }
if (db) Na.push({ et: bb, n: cb + 1, dom: db });
});
}
if (La.length || Na.length) {
Ma += '<div class="cx-aviso"><b>Datas fixadas no Gantt:</b><ul class="cx-lista">';
La.slice(0, 5).forEach(function (bb) { Ma += '<li>' + o((bb && bb.msg) || "") + '</li>'; });
if (La.length > 5) Ma += '<li>e mais ' + (La.length - 5) + ' aviso(s)</li>';
Na.forEach(function (bb) {
Ma += '<li>' + o(bb.n + " " + String(bb.et.nome || "") + ": começa em " + bb.dom.dataBR + " porque a data foi fixada no Gantt (não iniciar antes de " + bb.dom.dataBR +
"). Sem ela, a etapa seguiria o “Depende de”.") +
(xa.travado ? '' : ' <button type="button" class="btn sm" data-acao="crono-soltar-data" data-id="' + o(bb.et.id) + '" title="' +
o("Apaga a data fixada de " + bb.n + " " + String(bb.et.nome || "") + ": a etapa volta para onde a rede (o “Depende de” e as durações) a põe.") + '">Soltar a data</button>') + '</li>';
});
Ma += '</ul></div>';
}
var Pa = (xa.gx && typeof xa.gx === "object") ? xa.gx : {};
var Qa = xa.camadas;
var Ra = { detalhe: Aa, abertas: ya.abertas, hoje: ya.hoje,
intercalar: this.intercalarExtras(za), barraDe: this.barraDoPlanejador(za, Qa),
camadas2A: this.camadaDoPlanejador(za, Qa, { cron: xa.cron }),
eloRotulos: Qa == null ? true : this.camadasNorm(Qa).rotulos,
modoAv: xa.modoAv, plano: !!xa.plano, cron: xa.cron,
travado: !!xa.travado, nivel: ya.zoom.nivel, diasAjuste: ya.zoom.diasAjuste, sel: ya.zoom.sel, desfazer: ya.zoom.desfazer,
labelPref: Pa.labelPref, alturaPref: Pa.alturaPref, colunas: xa.colunas === true, janelaAltura: xa.janelaAltura,
modo: xa.modo, alcas: xa.alcas === true, alcaNomes: Pa.alcaNomes, hxAltura: Pa.hxAltura, fxAltura: Pa.fxAltura };
var Sa = xa.filtroUso || null, Ta = ya.uso || null;
if (Sa) {
Ra.manter = Sa.manter; Ra.contexto = Sa.contexto; Ra.fora = Sa.fora;
var Ua = Sa.busca ? d(Sa.busca.ids) : [];
if (Ua.length) {
var Va = {}, Wa = i("CronoFiltro", "./cronofiltro.js");
var Xa = Wa ? Wa.navegaveis(Sa.busca, Sa.manter).ids : Ua;
Ua.forEach(function (bb) { Va[bb] = true; });
Ra.realce = Va;
Ra.atual = Xa.length ? Xa[Math.min(Ta ? Ta.busca.idx : 0, Xa.length - 1)] : null;
}
if (Ta) {
var Ya = {}, Za = this.linhas(za, { detalhe: Aa, abertas: {} });
Za.forEach(function (bb) { var cb = bb.no || bb.et; if (cb && cb.categoria != null && !b(Ya, cb.categoria)) Ya[cb.categoria] = cb.categoriaNome || ((f() && f().cat) ? (f().cat(cb.categoria) || {}).nome : "") || cb.categoria; });
Ta.categorias = Object.keys(Ya).sort().map(function (bb) { return { id: bb, nome: String(Ya[bb]) }; });
Ra.topoUso = this.ganttBarraUso(Ta, null, { fu: Sa });
}
}
var _a = this.ganttProEstado(za, Ra);
Ra.pro = _a;
if (Sa && Sa.res && Sa.res.ativo && !Sa.res.visiveis) {
Ba += '<div class="gx gx-vazio" data-gx-vazio="1">' + (Ra.topoUso || "") +
'<div class="gx-vazio-txt">Nenhuma linha passa neste filtro. <button type="button" class="gx-uso-bt" data-acao="crono-filtro-limpar">Limpar filtro</button></div></div>';
} else Ba += this.ganttPro(za, Ra);
Ba += this.histogramaPainel(xa, ya, _a);
Ba += this.lobPainel(xa, ya, _a);
Ba += this.fluxoPainel(xa, ya, _a);
Ba += Ga + Ma;
if (Ca && Aa !== "etapa") {
var $a = za.atividades.filter(function (bb) { return bb.tipo === "etapa" && bb.papel === "folha"; }).length;
if ($a) Ba += '<div class="muted cx-legenda" style="margin-top:8px">' + $a + ' etapa(s) sem subetapas: o cronograma detalha até onde a planilha detalha — use <b>+ subetapa</b> na linha da etapa para criar subetapas na planilha.</div>';
}
if (Sa && Sa.res && Sa.res.ativo) Ba += this.filtroFaixaHtml(Sa, "tabela");
Ba += this.tabela(za, xa, Sa && Sa.manter ? { detalhe: Aa, abertas: ya.abertas, temF: Da && Aa !== "etapa", manter: Sa.manter }
: { detalhe: Aa, abertas: ya.abertas, temF: Da && Aa !== "etapa" });
var ab = [["subetapas", "vão das subetapas"], ["usuario", "digitada"], ["estimado", "estimada pelo agente"], ["custoMO", "pelo custo de mão de obra"], ["ia", "sugerida pela IA"], ["exec", "do Hh SINAPI"]]
.map(function (bb) { return '<span class="cx-fonte">' + o(T[bb[0]][0]) + '</span>' + o(bb[1]); }).join(' · ');
Ba += '<details class="cx-comoler cx-tab-comoler"><summary>Como ler a tabela</summary><div class="muted cx-legenda"><b>Duração:</b> ' + ab + '.<br><b>Depende de:</b> nº das etapas que precisam terminar antes (ex.: <code>1,3</code>). Vazio = a etapa anterior · <code>0</code> = começa no início da obra · <code>1+7</code> = espera 7 dias úteis depois da 1ª (cura, secagem) · <code>1-3</code> = começa 3 dias antes de a 1ª acabar · sem lag, vale a sobreposição do paralelismo. <b>Duração 0</b> = marco (◆). <b>Folga:</b> quanto a etapa pode atrasar sem mudar a entrega — folga zero é o caminho crítico.' +
(Da ? '<br><b>Subetapas:</b> com “Detalhar o prazo pelas subetapas” ligado, duração, equipes e “Depende de” das subetapas são editáveis e a etapa passa a durar o vão delas; desligado, elas são desenhadas dentro da duração da etapa (só leitura). “Depende de” da subetapa usa o nº da MESMA etapa: <code>2.1</code>, <code>2.g</code> (serviços gerais da etapa), <code>2.1+3</code> espera, <code>2.1-1</code> avanço, <code>2.1II</code> começa junto (início-início), <code>0</code> = início da etapa. Não há elo entre subetapas de etapas diferentes — o elo entre etapas fica na linha da etapa.' : '') + '</div>';
Ba += '<div class="muted cx-legenda" style="margin-top:8px">A planilha Excel do orçamento leva este cronograma por etapa, com fórmulas vivas (aba Gantt).</div></details>';
return Ba;
},
motivoEtapaTravada: function (xa, ya, za) {
if (!(xa && xa.exec && xa.exec.rede === true)) return null;
var Aa = null;
d(ya).forEach(function (Ba) { if (Ba.tipo === "etapa" && Ba.id === za) Aa = Ba; });
if (!Aa || Aa.fonte !== "subetapas") return null;
return "No modo executivo a duração da etapa " + Aa.numero + " (" + C(Aa.nome, 40) + ") é o vão das subetapas (" + Aa.duracao + " dias) — edite a duração das subetapas dela, ou desligue “Detalhar o prazo pelas subetapas”. Nada foi gravado.";
},
tabela: function (xa, ya, za) {
var Aa = this;
var Ba = f(), Ca = za.detalhe;
var Da = this.linhas(xa, { detalhe: Ca, abertas: za.abertas, intercalar: this.intercalarExtras(xa), manter: za.manter || null });
var Ea = !!(xa.exec && xa.exec.rede);
var Fa = ya.iaMotivos || {}, Ga = za.abertas || {}, Ha = w(xa.dataInicio) && w(xa.dataFim) && xa.dataInicio.getFullYear() !== xa.dataFim.getFullYear();
var Ia = false, Ja, Ka = d(xa.etapas), La = d(xa.atividades);
for (Ja = 0; Ja < Ka.length && !Ia; Ja++) if (Ka[Ja] && Ka[Ja].restricao) Ia = true;
for (Ja = 0; Ja < La.length && !Ia; Ja++) if (La[Ja] && La[Ja].restricao) Ia = true;
var Ma = !!(ya.plano && ya.modoAv === "avancar");
var Na = ya.camadas != null;
function Oa(_a, $a) {
if (!Na) return "";
return ' <button type="button" class="cx-menu-bt" data-acao="crono-extra-menu" data-id="' + o(String(_a)) +
'" title="' + o("Mais opções de " + String($a || "") + ": restrição de data, calendário da frente e tarefa sem preço abaixo.") +
'" aria-label="Mais opções desta linha">⋯</button>';
}
function Pa(_a) {
if (!Ia) return "";
var $a = _a && _a.restricao;
if (!$a) return '<td class="num">—</td>';
var ab = h(), bb = (ab && ab._ROT_RESTR && ab._ROT_RESTR[$a.tipo]) ? ab._ROT_RESTR[$a.tipo] : String($a.tipo || "");
var cb = !!(ya.cron && aa(ya.cron.restricoes) && aa(ya.cron.restricoes[_a.id]) && ya.cron.restricoes[_a.id].origem === "mat");
return '<td class="num cx-td-restr"><span class="' + ($a.estourada ? "cx-restr-nok-tx" : (cb ? "cx-restr-mat-tx" : "")) + '" title="' +
o(bb + " " + ($a.data ? D($a.data) : "—") +
($a.estourada ? " — NÃO é cumprida: o plano de hoje termina depois. A restrição avisa; ela não encurta a tarefa nem empurra as outras." : "") +
(cb ? " — escrita pelo app para que aparelhos de versão anterior desenhem a mesma data; o próximo salvar a reescreve." : "")) + '">' +
($a.estourada ? "⚠ " : (cb ? "⧗ " : "")) + o($a.data ? D($a.data) : bb) + '</span></td>';
}
function Qa(_a) {
if (!Ma) return "";
var $a = _a && _a.avanco;
if (!$a || $a.estado === "nao-iniciada") return '<td class="num">—</td><td class="num">—</td><td class="num">—</td>';
return '<td class="num" title="' + o((Aa.AV_FONTE[$a.fonte] || "digitado") + ($a.em ? " · lançado em " + D($a.em) : "")) + '">' + A($($a.pct, 0), 1) + '%</td>' +
'<td class="num">' + ($a.iniReal ? o(D($a.iniReal)) : "—") + '</td>' +
'<td class="num">' + ($a.fimReal ? o(D($a.fimReal)) : "—") + '</td>';
}
function Ra(_a, $a) {
if (_a.critico) return '<td class="num">' + $a(_a) + '</td>';
var ab = $(_a.folgaReal, 0);
if (ab < 0) return '<td class="num"><span class="cx-folga-neg-tx" title="' +
o("folga negativa: a data prometida já não é cumprida por esta cadeia (" + ab + " dias úteis)") + '">' + ab + ' d</span></td>';
var bb = $(_a.folgaLivre, -1), cb = _a.folga || 0;
return '<td class="num">+' + cb + ' d' +
(bb >= 0 && bb !== cb ? ' <span class="muted cx-mini" title="' +
o("folga livre: atrasar até " + bb + " dia(s) útil(eis) não empurra NENHUMA outra tarefa") + '">(livre ' + bb + ')</span>' : "") + '</td>';
}
var Sa = Ha ? "" : (w(xa.dataInicio) ? " (" + xa.dataInicio.getFullYear() + ")" : "");
var Ta = {}, Ua = {}, Va = {}, Wa = {};
xa.etapas.forEach(function (_a, $a) { Ta[_a.id] = $a + 1; });
d(xa.atividades).forEach(function (_a) {
if (_a.tipo === "etapa") Wa[_a.id] = _a;
if (_a.numero) Ua[_a.id] = _a.numero;
if (_a.tipo === "subetapa" || _a.tipo === "soltos") { if (!b(Va, _a.etapaId)) Va[_a.etapaId] = []; Va[_a.etapaId].push(_a); }
});
function Xa(_a) { return '<span class="pill cx-pill-crit" title="Sem folga: atrasar isto atrasa a obra inteira.">crítica</span>'; }
function Ya(_a, $a, ab) {
var bb = T[_a]; if (!bb) return "";
return ' <span class="cx-fonte" title="' + o((ab || bb[1]) + ($a ? " — " + $a : "")) + '">' + o(bb[0]) + '</span>';
}
var Za = '';
if (za.temF) Za += '<div class="flex" style="gap:8px;margin-top:12px;justify-content:flex-end"><button class="btn sm ghost" data-acao="crono-abrir" data-etapa="*" data-valor="1">Expandir tudo</button><button class="btn sm ghost" data-acao="crono-abrir" data-etapa="*" data-valor="0">Recolher tudo</button></div>';
Za += '<div class="cx-tabela"><table class="tbl cx-eap" style="margin-top:' + (za.temF ? 4 : 12) + 'px"><thead><tr><th>Etapa</th><th>Categoria (agente)</th><th class="num" title="Equipe-dias estimados. Na subetapa, no modo executivo: o nº de equipes trabalhando nela.">Eq-dias</th><th class="num" title="Dias úteis. 0 = marco (entrega, vistoria, liberação): sem barra, um losango no Gantt.">Duração (d)</th>' +
'<th class="num" title="Nº das etapas que precisam terminar antes desta (ex.: 1,3). Vazio = a anterior; 0 = começa no início da obra. 1+7 = 7 dias úteis depois da 1ª; 1-3 = começa 3 dias antes de a 1ª acabar.">Depende de</th>' +
(Ia ? '<th class="num" title="A data que alguém pediu para esta tarefa (não iniciar antes de, deve terminar em…). ⚠ = a data NÃO é cumprida pelo plano de hoje; ⧗ = o app escreveu essa data para aparelhos de versão anterior.">Data pedida</th>' : '') +
'<th class="num" title="Quanto a etapa pode atrasar sem mudar a entrega. Folga zero = caminho crítico.">Folga</th><th>Início' + Sa + '</th><th>Fim</th>' +
(Ma ? '<th class="num" title="% concluído na data de corte do avanço (não hoje).">%</th><th class="num" title="O dia em que a tarefa começou de verdade.">Início real</th><th class="num" title="O último dia trabalhado. Preenchido, a tarefa está concluída.">Fim real</th>' : '') +
'</tr></thead><tbody>';
Da.forEach(function (_a) {
if (_a.tipo === "etapa") {
var $a = _a.et, ab = _a.i, bb = _a.no, cb = Ba.cat($a.categoria);
var db = (typeof Ba.textoDependeDe === "function") ? Ba.textoDependeDe($a, Ta) : ($a.predsExplicito ? Ba.predsTexto($a, Ta) : "");
var eb = bb || (b(Wa, $a.id) ? Wa[$a.id] : null);
var fb = bb && bb.papel === "resumo";
var gb = Ea && !!eb && eb.fonte === "subetapas";
var hb = "";
if (bb && Ca !== "etapa") {
if (fb || (Ca === "servico" && bb.filhos && bb.filhos.length))
hb = '<button class="cx-chev" data-acao="crono-abrir" data-etapa="' + o($a.id) + '" title="' + (Ga[$a.id] === false ? 'Expandir' : 'Recolher') + ' esta etapa" aria-expanded="' + (Ga[$a.id] === false ? 'false' : 'true') + '">' + (Ga[$a.id] === false ? '▸' : '▾') + '</button>';
if (!fb) hb += '<button class="cx-detsub" data-acao="crono-detalhar" data-etapa="' + o($a.id) + '" title="Detalhar em subetapas: abre a planilha para criar uma subetapa nesta etapa. O cronograma detalha até onde a planilha detalha." aria-label="Detalhar em subetapas">+ subetapa</button>';
}
var ib = (bb && B($a.codigo) !== String(ab + 1)) ? '<span class="cx-n">' + (ab + 1) + '</span>' : '';
var jb = !!(eb && eb.congelado);
var kb = jb ? (eb.vaoHoje != null ? eb.vaoHoje : $a.duracao) : 0;
var lb = jb && kb === 0
? "hoje as subetapas são todas marco — elas não dão vão nenhum"
: "as subetapas hoje dariam " + kb + " dia(s)";
var mb = Aa.motivoIA(ya, "etapa", $a.id);
var nb = (mb.titulo || Fa[$a.id]) ? ' <span title="' + o(mb.titulo || ("🤖 IA: " + String(Fa[$a.id]))) + '" style="cursor:help">' + u('ia') + '</span>'
: (eb && (eb.fonte === "usuario" || eb.fonte === "exec" || eb.fonte === "subetapas")
? (jb && eb.fonte === "subetapas"
? Ya("subetapas", lb,
"Duração = a data aprovada (o vão das subetapas no dia em que o orçamento foi aprovado)")
: Ya(eb.fonte, eb.fonte === "subetapas" ? "vão de " + (eb.vao != null ? eb.vao : $a.duracao) + " dia(s)" : "")) : "");
var ob = jb
? "Orçamento aprovado: esta é a data aprovada (" + $a.duracao + " dias) e ela não muda — nem aqui, nem na proposta. " +
(kb === 0 ? "Hoje as subetapas são todas marco e não dão vão nenhum" : "As subetapas hoje dariam " + kb + " dias") +
"; para trabalhar com outro prazo, crie uma revisão."
: (gb ? "No modo executivo a duração desta etapa é o vão das subetapas (" + $a.duracao + " dias). Edite as subetapas abaixo, ou desligue “Detalhar o prazo pelas subetapas”." : "Dias úteis · 0 = marco");
Za += '<tr><td class="cx-nome">' + hb + ib + o($a.codigo) + ' ' + o($a.nome) + ($a.marco ? ' <span class="pill cx-pill-marco" title="Marco: evento sem duração (entrega, vistoria, liberação).">◆ marco</span>' : '') + Oa($a.id, (ab + 1) + " " + $a.nome) + '</td>' +
'<td><span class="pill cx-cat" style="background:' + cb.cor + '22">' + o(cb.nome) + '</span></td>' +
'<td class="num" title="Equipe-dias estimados da etapa">' + A($a.equipeDias, 1) + '</td>' +
'<td class="num"><input class="cell cx-in' + (gb ? '' : ($a.editado || $a.marco ? ' cx-in-dig' : '')) + '" type="text" inputmode="numeric" data-cron-dur="' + o($a.id) + '" value="' + $a.duracao + '" title="' + o(ob) + '"' + (gb ? ' readonly aria-readonly="true"' : '') + '>' + nb + '</td>' +
'<td class="num"><input class="cell cx-in' + ($a.predsExplicito ? ' cx-in-dig' : '') + '" type="text" data-cron-pred="' + o($a.id) + '" value="' + o(db) + '" placeholder="' + (ab > 0 ? ab : '—') + '" title="Nº das etapas que precisam terminar antes (ex.: 1,3). Vazio = a anterior; 0 = começa no início da obra. 1+7 = espera 7 dias úteis; 1-3 = começa 3 dias antes."></td>' +
Pa(eb || $a) +
Ra($a, Xa) +
'<td>' + y($a.dataInicio, Ha) + '</td><td>' + y($a.dataFim, Ha) + '</td>' + Qa(eb || $a) + '</tr>';
return;
}
var pb = _a.no, qb = Ba.cat(pb.categoria);
if (_a.tipo === "extra") {
var rb = {}, sb = d(xa.etapas).map(function (Hb) { return Hb && Hb.id; });
sb.forEach(function (Hb, Ib) { rb[Hb] = Ib + 1; });
d(xa.extras).forEach(function (Hb) { if (Hb) rb[Hb.id] = Hb.numero; });
var tb = d(pb.preds).map(function (Hb) {
return { i: Hb, t: (pb.predTipo && pb.predTipo[Hb]) || "TI", l: (pb.predLag && pb.predLag[Hb]) || 0, x: true };
});
var ub = (Ba && Ba._textoRede) ? String(Ba._textoRede(tb, rb, { vazioExplicito: false }) || "") : "";
var vb = Aa.RESP_T[String(pb.resp || "")] || "a construtora";
Za += '<tr class="cx-t"><td class="cx-nome"><span class="cx-n cx-n-t">' + o(String(pb.numero || "T")) + '</span>' +
'<input class="cell cx-in cx-in-nome" type="text" maxlength="80" data-crono-extra-nome="' + o(pb.id) + '" value="' + o(String(pb.nome || "")) +
'" title="' + o("O nome desta tarefa sem preço (até 80 caracteres).") + '">' +
(pb.marco ? ' <span class="pill cx-pill-marco">◆ marco</span>' : '') +
(pb.depoisDaEntrega ? ' <span class="pill cx-pill-t" title="' + o("Esta tarefa termina DEPOIS da entrega da obra: ela não muda o prazo do contrato, mas alguém ainda a deve.") + '">depois da entrega</span>' : '') +
(pb.cicloDep ? ' <span title="Dependência circular — o elo de volta foi ignorado." style="color:#b45309;cursor:help">⟲</span>' : '') +
Oa(pb.id, String(pb.numero || "T") + " " + String(pb.nome || "")) + '</td>' +
'<td><span class="pill cx-pill-t" title="' + o("Quem deve esta tarefa. Tarefa sem preço não tem custo no orçamento — ela só ocupa prazo." +
(pb.proposta ? " Aparece na proposta comercial." : " NÃO aparece na proposta comercial.")) + '">' + o(vb) + (pb.proposta ? " · na proposta" : "") + '</span></td>' +
'<td class="num" title="' + o("Tarefa sem preço não tem equipe-dias: ela não tem serviço no orçamento.") + '">—</td>' +
'<td class="num"><input class="cell cx-in cx-in-dig" type="text" inputmode="numeric" data-crono-extra-dur="' + o(pb.id) + '" value="' + (pb.marco ? 0 : pb.duracao) +
'" title="' + o("Dias úteis · 0 = marco. A tarefa sem preço não tem estimativa: o número é seu.") + '"></td>' +
'<td class="num"><input class="cell cx-in' + (tb.length ? ' cx-in-dig' : '') + '" type="text" data-crono-extra-pred="' + o(pb.id) + '" value="' + o(ub) +
'" placeholder="início da obra" title="' + o("Nº da etapa (1, 3), de outra tarefa sem preço (T1) · espera 3+5 · tipo 3TT · vazio = começa no início da obra.") + '"></td>' +
Pa(pb) + Ra(pb, Xa) +
'<td>' + y(pb.dataInicio, Ha) + '</td><td>' + y(pb.dataFim, Ha) + '</td>' + Qa(pb) + '</tr>';
return;
}
if (_a.tipo === "folha") {
var wb = Va[pb.etapaId] || [], xb = wb.indexOf(pb), yb = {};
(pb.preds || []).forEach(function (Hb) { yb[Hb] = Ua[Hb]; });
var zb = pb.predsExplicito ? Ba.predsTextoSub(pb, yb) : "";
var Ab = pb.marco ? 0 : (pb.duracaoRede != null ? pb.duracaoRede : pb.duracao);
var Bb = "Pela rede das subetapas: " + Ab + " d; desenhada com " + pb.duracao + " d dentro da duração da etapa. Só leitura no modo padrão — para a etapa durar o que as subetapas pedem, ligue “Detalhar o prazo pelas subetapas”.";
var Cb = pb.duracaoDigitada != null;
var Db = Ea
? '<input class="cell cx-in" type="number" min="1" max="50" data-crono-sub-eq="' + o(pb.id) + '" value="' + (pb.equipes || 1) + '" title="' + o(Cb
? "A duração digitada nesta subetapa (" + pb.duracaoDigitada + " d) manda — as equipes só contam depois de apagar a duração. Equipe-dias: " + A(pb.equipeDias, 1)
: "Equipes trabalhando nesta subetapa (vazio = as da obra). Equipe-dias: " + A(pb.equipeDias, 1)) + '"' + (Cb ? ' style="opacity:.6"' : '') + '><span class="muted" style="font-size:10px"> eq.</span>'
: '<span title="' + o("Equipe-dias: " + A(pb.equipeDias, 1) + " · equipes: " + (pb.equipes || 1)) + '">' + A(pb.equipeDias, 1) + '</span>';
var Eb = Ea
? '<input class="cell cx-in' + (pb.editado || pb.marco ? ' cx-in-dig' : '') + '" type="text" inputmode="numeric" data-crono-sub-dur="' + o(pb.id) + '" value="' + Ab + '" title="Dias úteis da subetapa · 0 = marco · vazio = volta à estimativa">' + Ya(pb.fonte === "estimado" ? "" : pb.fonte)
: '<span title="' + o(Bb) + '">' + pb.duracao + (pb.escala === "escalada" && Ab !== pb.duracao ? ' <span class="muted cx-mini">(rede ' + Ab + ')</span>' : '') + '</span>' + Ya(pb.fonte === "estimado" ? "" : pb.fonte);
var Fb = Ea
? '<input class="cell cx-in' + (pb.predsExplicito ? ' cx-in-dig' : '') + '" type="text" data-crono-sub-pred="' + o(pb.id) + '" value="' + o(zb) + '" placeholder="' + (xb > 0 ? o(wb[xb - 1].numero) : '—') + '" title="Nº de subetapas da MESMA etapa: 2.1, 2.g; 2.1+3 espera; 2.1-1 avanço; 2.1II começa junto; 0 = início da etapa; vazio = a anterior.">'
: '<span class="muted" title="Só leitura no modo padrão">' + o((pb.preds && pb.preds.length) ? Ba.predsTextoSub(pb, yb) : "início") + '</span>';
Za += '<tr class="cx-f"><td class="cx-nome"><span style="padding-left:22px"></span><span class="cx-n">' + o(pb.numero) + '</span>' + o(pb.nome) +
(pb.marco ? ' <span class="pill cx-pill-marco">◆ marco</span>' : '') +
(pb.comprimida ? ' <span title="A etapa é curta demais para as subetapas: no desenho elas se sobrepõem além do que a rede pede." style="color:#b45309;cursor:help">⚠</span>' : '') +
(pb.cicloDep ? ' <span title="Dependência circular entre subetapas — o elo de volta foi ignorado." style="color:#b45309;cursor:help">⟲</span>' : '') + Oa(pb.id, pb.numero + " " + pb.nome) + '</td>' +
'<td><span class="pill cx-cat" style="background:' + qb.cor + '22">' + o(qb.nome) + '</span></td>' +
'<td class="num">' + Db + '</td><td class="num">' + Eb + '</td><td class="num">' + Fb + '</td>' +
Pa(pb) + Ra(pb, Xa) +
'<td>' + y(pb.dataInicio, Ha) + '</td><td>' + y(pb.dataFim, Ha) + '</td>' + Qa(pb) + '</tr>';
return;
}
var Gb = pb.semBase || pb.inicio == null;
Za += '<tr class="cx-s"><td class="cx-nome" title="' + o((pb.codigo ? pb.codigo + " · " : "") + pb.nome) + '"><span style="padding-left:' + (pb.prof >= 2 ? 44 : 22) + 'px"></span><span class="cx-n">' + o(pb.numero) + '</span>' + o(C(pb.nome, 110)) + (Gb ? ' <span class="muted cx-mini">(sem quantidade)</span>' : '') + '</td>' +
'<td><span class="cx-mini">' + o(qb.nome) + '</span></td>' +
'<td class="num">' + A(pb.equipeDias || 0, 1) + '</td>' +
'<td class="num" title="Parte da janela da subetapa, pelo peso em equipe-dias. Só leitura.">' + (Gb ? '—' : pb.duracao) + Ya(pb.fonte) + '</td>' +
'<td class="num">—</td>' + (Ia ? '<td class="num">—</td>' : '') + '<td class="num" title="Herdada da subetapa">—</td>' +
'<td>' + (Gb ? '—' : y(pb.dataInicio, Ha)) + '</td><td>' + (Gb ? '—' : y(pb.dataFim, Ha)) + '</td>' +
(Ma ? '<td class="num">—</td><td class="num">—</td><td class="num">—</td>' : '') + '</tr>';
});
return Za + '</tbody></table></div>';
},
fisico: function (xa, ya) {
var za = ya.ff.camada, Aa = ya.ff.modo, Ba = xa.r;
var Ca = '<div class="flex" style="gap:12px;margin-bottom:10px;align-items:center;flex-wrap:wrap"><span class="muted" style="font-size:12.5px">Distribuir por:</span><span class="cx-seg">';
[["etapa", "Etapa"], ["folha", "Subetapa"], ["servico", "Serviço"]].forEach(function (Da) {
Ca += '<button class="' + (za === Da[0] ? 'on' : '') + '" data-acao="crono-ff" data-camada="' + Da[0] + '">' + Da[1] + '</button>';
});
Ca += '</span><span class="cx-seg">' +
'<button class="' + (Aa === 'valor' ? 'on' : '') + '" data-acao="crono-ff" data-modo="valor">R$</button>' +
'<button class="' + (Aa === 'pct' ? 'on' : '') + '" data-acao="crono-ff" data-modo="pct">%</button></span></div>';
if (za === "etapa") return Ca + (xa.fisicoEtapa ? xa.fisicoEtapa(Aa) : '<div class="vazio card">Físico-financeiro por etapa indisponível.</div>');
return Ca + this.fisicoCamada(xa, za, Aa);
},
fisicoCamada: function (xa, ya, za) {
var Aa = f(), Ba = xa.r, Ca = ya === "folha" ? "subetapa" : "serviço";
function Da(Na) { return '<div class="cx-aviso">' + Na + '</div>'; }
if (!c(Ba.atividades) || (Ba.exec && Ba.exec.erro))
return Da("A distribuição por " + Ca + " precisa da árvore do cronograma, que não pôde ser montada" + (Ba.exec && Ba.exec.erro ? ": " + o(Ba.exec.erro) : "") + ". A distribuição por etapa continua valendo.");
if (!xa.valores || xa.valores.ok !== true)
return Da("A distribuição por " + Ca + " usa o <b>valor de venda</b> de cada " + Ca + ", e ele não pôde ser calculado" +
(xa.valores && xa.valores.motivo ? ": " + o(xa.valores.motivo) : "") + ". Custo direto não é mostrado no lugar. A distribuição por etapa continua valendo.");
var Ea;
try { Ea = Aa.periodos(Ba, { camada: ya, valores: xa.valores }); } catch (Na) { Ea = { erro: String((Na && Na.message) || Na) }; }
if (Ea.erro) return Da(o(Ea.erro));
var Fa = d(Ea.lista), Ga = Ea.total || 0, Ha = Ea.porNo || {};
if (!Fa.length) return Da("Sem data de início válida — não há meses para distribuir.");
function Ia(Na) {
if (za === "pct") return Ga ? t((Na / Ga) * 100, 1) : "—";
return Math.abs(Na) > 0.005 ? s(Na) : "—";
}
var Ja = '<div class="muted" style="font-size:11.5px;margin:0 0 8px">' + u('cronograma') + ' ' + o(Ea.rotulo || "") +
'. O desembolso de registro (proposta, contrato, Portal do cliente) continua por <b>etapa</b>.</div>';
Ja += '<div class="cx-tabela"><table class="tbl cx-ff"><thead><tr><th>' + (ya === "folha" ? "Subetapa" : "Serviço") + '</th>';
Fa.forEach(function (Na) { Ja += '<th class="num">' + o(Na.rotulo) + '</th>'; });
Ja += '<th class="num">Total</th></tr></thead><tbody>';
var Ka = null, La = {};
Ba.etapas.forEach(function (Na, Oa) { La[Na.id] = (Oa + 1) + " " + (Na.nome || ""); });
d(Ba.atividades).forEach(function (Na) {
if (!b(Ha, Na.id)) return;
if (Na.etapaId !== Ka && !(Na.tipo === "etapa")) {
Ka = Na.etapaId;
Ja += '<tr class="cx-grupo"><td colspan="' + (Fa.length + 2) + '">' + o(C(La[Na.etapaId] || "", 90)) + '</td></tr>';
} else if (Na.tipo === "etapa") Ka = Na.etapaId;
var Oa = Ha[Na.id], Pa = 0;
Oa.forEach(function (Ra) { Pa += Ra; });
var Qa = (Na.numero ? Na.numero + " " : "") + (Na.nome || "");
Ja += '<tr><td title="' + o(Qa) + '">' + o(C(Qa, 70)) + '</td>';
Oa.forEach(function (Ra) { Ja += '<td class="num">' + Ia(Ra) + '</td>'; });
Ja += '<td class="num"><b>' + Ia(Pa) + '</b></td></tr>';
});
Ja += '</tbody><tfoot><tr class="etapa-row"><td>Total mensal</td>';
var Ma = null;
Fa.forEach(function (Na) { Ja += '<td class="num">' + Ia(Na.valor) + '</td>'; if (!Ma || Na.valor > Ma.valor) Ma = Na; });
Ja += '<td class="num">' + Ia(Ga) + '</td></tr><tr><td class="muted">Acumulado %</td>';
Fa.forEach(function (Na) { Ja += '<td class="num muted">' + t(Na.acumPct, 1) + '</td>'; });
Ja += '<td class="num muted">' + t(Ga ? 100 : 0, 0) + '</td></tr><tr><td class="muted" title="Dias-equipe do mês ÷ dias úteis do mês. É o nº de FRENTES abertas ao mesmo tempo, não o nº de pessoas.">Frentes (média do mês)</td>';
Fa.forEach(function (Na) { Ja += '<td class="num muted">' + (Na.frentes || 0) + '</td>'; });
Ja += '<td></td></tr></tfoot></table></div>';
Ja += '<div class="muted" style="font-size:11.5px;margin-top:6px">' +
(Ma ? 'Mês de maior valor nesta distribuição por ' + Ca + ': <b>' + o(Ma.rotulo) + '</b> (' + Ia(Ma.valor) + ') — o desembolso de registro, por etapa, pode ter o pico em outro mês. ' : '') +
(Ea.mesPico ? 'Pico de frentes: <b>' + o(Ea.mesPico.rotulo) + '</b> (' + Ea.mesPico.frentes + ' frente(s) em média) — frentes = dias-equipe ÷ dias úteis, não é número de pessoas.' : '') + '</div>';
return Ja;
},
parametros: function (xa, ya) {
var za = xa.r, Aa = za.params || {}, Ba = xa.exec || {}, Ca = Ba.rede === true;
var Da = c(za.atividades) && this.temFolhas(za);
var Ea = Math.round(((Aa.paralelismo != null ? Aa.paralelismo : 0.15) || 0) * 100);
function Fa(Ja, Ka, La) { return '<option value="' + Ja + '"' + (String(La) === String(Ja) ? ' selected' : '') + '>' + Ka + '</option>'; }
var Ga = (Ba.paralelismoSub != null && Ba.paralelismoSub !== "") ? Ba.paralelismoSub : "";
var Ha = '<div class="card cx-card"><h4>Modo executivo</h4>';
if (!Da) {
Ha += '<p class="muted" style="font-size:12.5px;margin:0">A planilha deste orçamento não tem subetapas — o cronograma fica por etapa. O cronograma detalha até onde a planilha detalha: crie subetapas na aba Planilha (ou pelo <b>+ subetapa</b> na linha da etapa, sub-aba Cronograma).</p>';
} else {
Ha += '<div class="flex" style="gap:12px;align-items:center;flex-wrap:wrap">' + this.interruptor(za) + '</div>' +
'<p class="muted" style="font-size:12.5px;margin:8px 0 0">' + (Ca
? '<b>Ligado:</b> a duração de cada etapa com subetapas é o vão da rede das subetapas — e é esse prazo que vai ao PDF, à proposta, ao desembolso e à versão antiga do app (fica gravado na etapa com a marca ∑).'
: '<b>Desligado:</b> as subetapas são desenhadas dentro da duração de cada etapa (só visual). Ao ligar, você vê o prazo antes → depois e confirma — nada é gravado sem isso.') + '</p>';
}
Ha += '</div>';
var Ia = f();
if (!(Ia && typeof Ia.recursos === "function" && Ia.recursos().cal === false)) Ha += this.calCartao(xa, ya);
Ha += '<div class="card cx-card"><h4>Subetapas e acompanhamento</h4><div class="flex" style="gap:14px;flex-wrap:wrap;align-items:flex-end">' +
'<div class="field" style="margin:0"><label title="Quanto uma subetapa começa antes de a anterior da mesma etapa terminar (cascata padrão). Vale só entre subetapas.">Paralelismo entre subetapas</label><select id="cronx-parsub">' +
Fa("", "igual ao da obra (" + Ea + "%)", Ga) + Fa(0, "Nenhum", Ga) + Fa(0.15, "Leve 15%", Ga) + Fa(0.3, "Médio 30%", Ga) + Fa(0.5, "Alto 50%", Ga) + '</select></div>' +
'<div class="field" style="margin:0"><label title="Diferença, em pontos percentuais, entre executado e previsto que ainda conta como “no prazo”.">Tolerância (p.p.)</label><input id="cronx-tol" type="number" min="0.1" max="50" step="0.5" value="' + (Number(Ba.toleranciaPP) > 0 ? Ba.toleranciaPP : 1) + '" style="width:80px"></div>' +
'<div class="field" style="margin:0"><label title="Com que detalhe a aba abre neste orçamento. Trocar o detalhe na sub-aba Cronograma não grava nada.">Detalhe padrão da aba</label><select id="cronx-detalhe">' +
Fa("etapa", "Etapa", Ba.detalhe || "subetapa") + Fa("subetapa", "Subetapa", Ba.detalhe || "subetapa") + Fa("servico", "Serviço", Ba.detalhe || "subetapa") + '</select></div>' +
'<div class="field" style="margin:0"><label>Pontos facultativos</label><label style="display:flex;align-items:center;gap:6px;font-weight:400;cursor:pointer" title="Carnaval e Corpus Christi são ponto facultativo, mas param a maioria das obras. Desmarque se a sua obra trabalha nesses dias.">' +
'<input id="cron-facult" type="checkbox"' + (Aa.feriadosFacultativos !== false ? ' checked' : '') + '> contar como dia parado</label></div>' +
'<button class="btn sm primary" data-acao="crono-params">Salvar parâmetros</button></div>' +
'<p class="muted" style="font-size:11.5px;margin:8px 0 0">A tolerância vale para o previsto × realizado da obra (Gestão de Obras). Os pontos facultativos só contam com “Feriados: descontar” ligado no cartão da sub-aba Cronograma.</p></div>';
Ha += '<div class="card cx-card"><h4>De onde vêm os números</h4><ul class="cx-lista">' +
'<li><b>R$/dia-equipe: ' + s(Aa.custoDiaEquipe || 700) + '</b> — informado por você (cartão da sub-aba Cronograma). Converte custo de mão de obra em equipe-dias quando o serviço não tem categoria.</li>' +
'<li><b>Jornada: ' + (xa.jornada != null ? o(xa.jornada) + ' h/dia' : 'a da aba Execução') + '</b> — da aba Execução, que transforma o Hh SINAPI em duração (<a role="button" tabindex="0" style="cursor:pointer;text-decoration:underline" data-aba="execucao">abrir Execução</a>).</li>' +
'<li><b>Produtividade por categoria</b> — heurística do agente (≈ na tabela); a duração digitada por você (✎), pela IA ou pelo Hh da Execução (Hh) manda sobre ela.</li></ul></div>';
Ha += '<div class="card cx-card cx-nao-modelado"><h4>Não modelado nesta versão</h4><ul class="cx-lista">' +
'<li>' + o("Nivelamento de recursos: o cronograma não corta a duração por falta de equipe nem redistribui gente entre frentes.") + '</li>' +
'<li>' + o("Histograma, Last Planner e físico-financeiro contam pelo dia útil da obra, e não pelo dia real de cada frente em calendário próprio.") + '</li>' +
'<li>' + o("Importar cronograma do MS Project (exportar já existe, em Documentos do cronograma).") + '</li>' +
'<li>' + o("A IA sugere duração e dependência entre etapas; ela não edita tipos de ligação, calendários das frentes nem tarefas sem preço.") + '</li>' +
'<li>' + o("Biblioteca de calendários da empresa: cada orçamento guarda os calendários dele.") + '</li></ul></div>';
Ha += this.compatCartao(xa, ya);
return Ha;
},
execDoForm: function (xa) {
var ya = {}, za;
za = xa("cronx-parsub");
if (za) { var Aa = String(za.value == null ? "" : za.value).trim(); ya.paralelismoSub = Aa === "" ? null : Math.max(0, Math.min(0.9, K(Aa) || 0)); }
za = xa("cronx-tol");
if (za) { var Ba = K(za.value); ya.toleranciaPP = Ba > 0 ? Math.min(50, Ba) : null; }
za = xa("cronx-detalhe");
if (za) ya.detalhe = M.indexOf(za.value) > -1 ? za.value : null;
return ya;
},
mesclarExec: function (xa, ya) {
var za = {}, Aa;
if (xa && typeof xa === "object" && !c(xa)) for (Aa in xa) if (b(xa, Aa)) za[Aa] = xa[Aa];
if (ya) for (Aa in ya) if (b(ya, Aa) && Aa !== "rede") { if (ya[Aa] === null) delete za[Aa]; else if (ya[Aa] !== undefined) za[Aa] = ya[Aa]; }
return za;
},
editarFolha: function (xa, ya, za, Aa, Ba) {
var Ca = f(), Da = null;
d(ya).forEach(function (Oa) { if (Oa.id === Aa && (Oa.tipo === "subetapa" || Oa.tipo === "soltos")) Da = Oa; });
if (!Da) return { ok: false, mudou: false, msg: "Essa subetapa não existe mais neste orçamento — nada foi gravado. A tela foi atualizada." };
if (za === "dur" || za === "pred") {
var Ea = h();
if (!Ea || typeof Ea.opsDaDigitacao !== "function" || typeof Ea.aplicarOps !== "function")
return { ok: false, mudou: false, msg: "O motor da digitação (js/ganttui.js) não carregou nesta tela — nada foi gravado. Recarregue a página (Ctrl+F5)." };
var Fa = Ea.opsDaDigitacao({ atividades: d(ya), etapas: [] }, Da, za, Ba, { travado: false, cron: xa, Cronograma: Ca, CronoExecUI: this });
if (!Fa.ok) return { ok: false, mudou: false, msg: Fa.msg };
if (!Fa.ops.length) return { ok: true, mudou: false };
return { ok: true, mudou: Ea.aplicarOps(xa, Fa.ops).mudou };
}
if (!(xa && xa.exec && xa.exec.rede === true))
return { ok: false, mudou: false, msg: "As subetapas só se editam com “Detalhar o prazo pelas subetapas” ligado (aba Cronograma). No modo padrão elas são desenhadas dentro da duração da etapa — nada foi gravado." };
if (!xa.sub || typeof xa.sub !== "object" || c(xa.sub)) xa.sub = {};
var Ga = xa.sub;
function Ha(Oa) { if (!Ga[Oa] || typeof Ga[Oa] !== "object" || c(Ga[Oa])) Ga[Oa] = {}; return Ga[Oa]; }
var Ia = JSON.stringify(Ga), Ja = String(Ba == null ? "" : Ba).trim(), Ka = Da.numero + " (" + C(Da.nome, 40) + ")";
if (za === "eq") {
var La = K(Ja);
if (Ja !== "" && (isNaN(La) || La < 1 || La > 50 || Math.round(La) !== La)) return { ok: false, mudou: false, msg: "“" + Ja + "” não é nº de equipes válido para a subetapa " + Ka + " — use um inteiro de 1 a 50 (vazio = as equipes da obra). Nada foi gravado." };
var Ma = Ha("equipes");
if (Ja === "") delete Ma[Aa]; else Ma[Aa] = La;
var Na = Ga.duracoes && typeof Ga.duracoes === "object" && b(Ga.duracoes, Aa) ? Ga.duracoes[Aa] : null;
if (Ja !== "" && Na != null && JSON.stringify(Ga) !== Ia)
return { ok: true, mudou: true, msg: "Equipes gravadas (" + La + ") na subetapa " + Ka + ", mas a duração digitada nela (" + Na + " d) continua mandando — apague a duração da subetapa para o prazo sair das equipes." };
} else return { ok: false, mudou: false, msg: "campo desconhecido: " + za };
return { ok: true, mudou: JSON.stringify(Ga) !== Ia };
},
decidirAlvo: function (xa) {
xa = xa || {};
var ya = xa.info || {}, za = d(ya.obras), Aa = null;
var Ba = { tipo: "orc", travado: !!xa.travado, aprovado: !!xa.travado, obra: null, nivel: null, plano: null, planoAlheio: null, multi: false, opcoes: [] };
if (!ya.podeGestao) return Ba;
if (za.length === 1) Aa = za[0];
else if (za.length > 1) {
za.forEach(function (Fa) { if (xa.escolha != null && xa.escolha !== "" && Fa && Fa.obra && String(Fa.obra.id) === String(xa.escolha)) Aa = Fa; });
if (!Aa) { Ba.multi = true; Ba.opcoes = za; return Ba; }
}
if (!Aa || !Aa.obra) return Ba;
Ba.obra = Aa.obra; Ba.nivel = Aa.nivel;
if (Aa.nivel !== 0) return Ba;
var Ca = xa.CronoBase, Da = (Ca && typeof Ca.plano === "function") ? Ca.plano(xa.lista, Aa.obra.id) : null;
var Ea = d(ya.cadeiaIds);
if (Da && Da.orcamentoId && Ea.length && Ea.indexOf(String(Da.orcamentoId)) < 0) { Ba.planoAlheio = Da; Da = null; }
Ba.plano = Da || null;
if (Da && (xa.travado || xa.editaPlano === true)) { Ba.tipo = "plano"; Ba.travado = false; }
return Ba;
},
_chipMontar: function (xa, ya) {
if (!xa || !xa.kpis) return { txt: "", porta: "", titulo: "" };
if (!xa.estado || (xa.erro && !b(R, xa.estado))) return { txt: '<span class="muted" title="' + o(xa.erro || "") + '">' + ya + 'previsto × realizado indisponível</span>', porta: "", titulo: String(xa.erro || "") };
var za = xa.kpis, Aa = za.executadoOrcamento || {}, Ba = za.previstoNaData, Ca = [], Da = [];
var Ea = (Ba && Ba.pct != null && Ba.realPct != null) ? Ba.realPct : Aa.pct;
Ca.push("executado " + F(Ea) + (Ba && Ba.pct != null ? " × previsto " + F(Ba.pct) : ""));
var Fa = { contratual: "contratual", aprovada: "aprovada", interna: "interna — sem aprovação", anulada: "aprovação anulada" };
var Ga = xa.base && xa.baseEstado && Fa[xa.baseEstado.estado] ? " (" + Fa[xa.baseEstado.estado] + ")" : "";
Ca.push(xa.base ? "base v" + xa.base.versao + Ga : (xa.baseAlheia ? "base v" + xa.baseAlheia.versao + " de outro orçamento" : "sem linha de base"));
if (xa.base && za.idp && za.idp.valor != null) Ca.push("IDP " + A(za.idp.valor, 2));
var Ha = za.previsaoTermino;
if (Ha && Ha.data) {
var Ia = (Ha.desvioDU == null) ? null : Math.round(n(Ha.desvioDU));
Ca.push("término " + D(Ha.data) + (Ia == null ? "" : " (" + (Ia > 0 ? "+" : "") + Ia + " DU base)"));
Da.push("Término previsto pela rede" + (Ha.comAvanco && Ha.corte ? ", com o avanço lançado até " + D(Ha.corte) : " (sem avanço lançado)") +
": " + D(Ha.data) +
(Ha.base && Ha.base.data ? " · linha de base v" + Ha.base.versao + ": " + D(Ha.base.data) : "") +
(Ia == null ? "" : " · " + Math.abs(Ia) + " dia(s) útil(eis) " + (Ia > 0 ? "depois" : (Ia < 0 ? "antes" : "em cima")) + " da base"));
}
if (Ea !== Aa.pct && Ba) Da.push("executado na régua do previsto (" + (Ba.rotulo || "previsto na data").replace(/^Previsto na data /, "") + "): " + F(Ea));
Da.push((Aa.rotulo || "Executado sobre o orçamento") + ": " + F(Aa.pct));
if (za.portal) Da.push((za.portal.rotulo || "no Portal do cliente") + ": " + F(za.portal.pct));
if (za.medido) Da.push((za.medido.rotulo || "Medido") + ": " + F(za.medido.pct, 0));
if (Ba) Da.push((Ba.rotulo || "Previsto na data") + ": " + F(Ba.pct));
if (xa.dataCorte) Da.push("data de corte: " + D(xa.dataCorte));
var Ja = '<span title="' + o(Da.join(" · ")) + '">' + ya + o(Ca.join(" · ")) + '</span>';
d(xa.avisos).forEach(function (Ma) { if (Ma && (Ma.tipo === "inicio-diverge" || Ma.tipo === "termino-diverge")) { Ja += ' <span class="muted" title="' + o(Ma.msg) + '">· ' + o(String(Ma.msg || "").split(/ — |; /)[0]) + '</span>'; Da.push(String(Ma.msg || "")); } });
var Ka = xa.obra || {}, La = "";
if (Ka.id != null && Ka.id !== "" && !Ka.inicio) La = '<button class="btn sm" data-gopen="obras:' + o(Ka.id) + '" title="Informar início da obra — ela não tem data de início, e é dela que o plano, a linha de base e o previsto contam">Informar início</button>';
return { txt: Ja, porta: La, titulo: Da.join(" · ") };
},
chipNumeros: function (xa) { var ya = this._chipMontar(xa, "· "); return ya.txt + (ya.porta ? " " + ya.porta : ""); },
chipPartes: function (xa) { return this._chipMontar(xa, ""); },
painelPR: function (xa, ya) {
xa = xa || {}; ya = ya || {};
var za = xa.painel || {}, Aa = za.kpis || {}, Ba = !!ya.compacto && !ya.completo;
var Ca = za.obra || xa.obra || {}, Da = Ca.id != null ? String(Ca.id) : "";
var Ea = '<style>' + ha + '</style><div class="cx-pr ' + (Ba ? 'cx-pr-comp' : 'cx-pr-full') + '" data-cx-pr="' + o(Da) + '">';
if (!za.estado || (za.erro && !b(R, za.estado))) {
return Ea + '<div class="cx-aviso">' + o(za.erro || "O previsto × realizado desta obra não pôde ser montado.") + '</div>' + this._prAcoes(za, xa, ya, Ba, true) + '</div>';
}
var Fa = d(za.curva && za.curva.eixo), Ga = Fa.length > 1 && String(Fa[0]).slice(0, 4) !== String(Fa[Fa.length - 1]).slice(0, 4);
var Ha = { informada: "escolhida", ultimoDiario: "último diário publicado", hoje: "hoje — nenhum diário publicado" }, Ia = Ha[za.fonteCorte] || "";
if (!Ba) return Ea + this._prCompleto(za, xa, ya, Ga, Ia) + '</div>';
var Ja = [];
if (!ya.semNomeObra) Ja.push('Obra <b>' + o(C(Ca.nome || "sem nome", 48)) + '</b>');
if (za.orcamento) Ja.push('orçamento ' + o(za.orcamento.numero || ""));
Ja.push(za.plano && za.plano.fonte === "plano" ? 'plano de execução da obra' + (za.plano.atualizadoEm ? ' <span class="muted">(gravado ' + o(D(za.plano.atualizadoEm)) + ')</span>' : '') : 'plano: cronograma do orçamento');
Ja.push(za.base ? 'linha de base <b>v' + o(za.base.versao) + '</b> de ' + o(D(za.base.criadaEm)) + (za.base.motivo ? ' <span class="muted">— ' + o(C(za.base.motivo, 80)) + '</span>' : '') : '<b>sem linha de base</b>');
Ja.push('até <b>' + o(D(za.dataCorte)) + '</b>' + (Ia ? ' <span class="muted">(' + Ia + ')</span>' : ''));
Ea += '<div class="cx-pr-cab">' + Ja.join('<span class="muted">·</span>') + '</div>';
Ea += this._prKpis(za, xa, Ba);
if (ya.aposKpis) Ea += ya.aposKpis;
var Ka = d(za.avisos);
if (Ka.length) {
var La = 3;
Ea += '<div class="cx-aviso"><ul class="cx-lista" style="margin:0">';
Ka.slice(0, La).forEach(function (Na) { Ea += '<li>' + o(Na && Na.msg) + '</li>'; });
if (Ka.length > La) Ea += '<li>e mais ' + (Ka.length - La) + ' aviso(s) — veja no cronograma completo</li>';
Ea += '</ul></div>';
}
Ea += this.curvaS(za.curva, { mini: true });
var Ma = d(za.atencao);
if (Ma.length) {
Ea += '<div class="cx-pr-sec"><b>Pedem atenção</b> <span class="muted">(até 5, da mais atrasada)</span></div><ul class="cx-lista cx-pr-atencao">';
Ma.slice(0, 5).forEach(function (Na) { Ea += '<li><span class="cx-n">' + o(Na.numero) + '</span>' + o(C(Na.nome, 60)) + ' — previsto ' + F(Na.previstoPct) + ', real ' + F(Na.realPct) + ' (' + o(G(Na.desvioPP)) + ')</li>'; });
Ea += '</ul>';
} else if (za.estado === "ok" && Aa.situacao) Ea += '<div class="muted" style="font-size:12px;margin-top:6px">Nenhuma subetapa atrasada nesta data.</div>';
return Ea + this._prAcoes(za, xa, ya, Ba, false) + '</div>';
},
_prCompleto: function (xa, ya, za, Aa, Ba) {
var Ca = xa.obra || ya.obra || {}, Da = Ca.id != null ? String(Ca.id) : "";
var Ea = this._prAvisos(xa) + this._prOrigem(xa, ya, za, Ba, Da) + this._prKpis(xa, ya, false);
if (za.aposKpis) Ea += '<div class="cx-pr-leitura">' + za.aposKpis + '</div>';
var Fa = this._prEvm(xa, ya, { semCab: true });
if (Fa) Ea += l({ titulo: "Prazo × custo", sub: this._prEvmSub((xa.kpis || {}).evm), corpoHtml: Fa, classe: "cx-pr-evm" });
Ea += l({ titulo: "Curva S", sub: "Acumulado mês a mês, em % do valor de venda", corpoHtml: this.curvaS(xa.curva, {}), classe: "cx-pr-curva" });
var Ga = ya.r;
if (Ga && d(Ga.atividades).length) {
var Ha = {}, Ia = {};
d(xa.nos).forEach(function (Ja) {
if (Ja.base && Ja.base.ini) Ha[Ja.id] = { ini: Ja.base.ini, fim: Ja.base.fim || Ja.base.ini };
if (Ja.realPct != null) Ia[Ja.id] = Ja.realPct;
});
Ea += l({ titulo: "Gantt", sub: xa.base ? "Plano atual sobre a linha de base v" + xa.base.versao : "Plano atual, com o executado até a data de corte",
corpoHtml: this.gantt(Ga, { detalhe: "subetapa", base: xa.base ? Ha : null, realizado: Ia, hoje: xa.dataCorte || null, rotHoje: "data de corte" }), classe: "cx-pr-gantt" });
}
return Ea + this._prTabela(xa, Aa) + this._prFora(xa, ya);
},
_prAvisos: function (xa) {
var ya = d(xa.avisos).filter(function (Aa) { return Aa && Aa.msg; });
if (!ya.length) return "";
if (ya.length === 1) return m({ tom: "alerta", texto: String(ya[0].msg) });
var za = ya.slice(0, 12).map(function (Aa) { return '<li>' + o(Aa.msg) + '</li>'; }).join("") + (ya.length > 12 ? '<li>e mais ' + (ya.length - 12) + ' observação(ões)</li>' : '');
return m({ tom: "alerta", textoHtml: '<details class="cx-obs"><summary>' + ya.length + ' observações sobre esta conta</summary><ul class="cx-lista">' + za + '</ul></details>' });
},
_prOrigem: function (xa, ya, za, Aa, Ba) {
var Ca = xa.obra || ya.obra || {}, Da = [];
if (!za.semNomeObra) Da.push('<span>Obra <b>' + o(C(Ca.nome || "sem nome", 48)) + '</b></span>');
if (xa.orcamento) Da.push('<span>Orçamento <b>' + o(xa.orcamento.numero || "") + '</b></span>');
Da.push(xa.plano && xa.plano.fonte === "plano"
? '<span' + (xa.plano.atualizadoEm ? ' title="' + o("Plano de execução gravado em " + D(xa.plano.atualizadoEm)) + '"' : '') + '>Plano de execução da obra</span>'
: '<span title="A obra ainda não tem plano de execução próprio: os números saem do cronograma do orçamento.">Plano do orçamento</span>');
Da.push(xa.base
? '<span' + (xa.base.motivo ? ' title="' + o("Motivo: " + C(xa.base.motivo, 200)) + '"' : '') + '>Linha de base <b>v' + o(xa.base.versao) + '</b> de ' + o(D(xa.base.criadaEm)) + '</span>'
: '<span class="cx-pr-sembase" title="Sem linha de base congelada, a obra é comparada com o plano atual — que muda a cada edição.">Sem linha de base</span>');
var Ea = Ba
? '<label class="cx-pr-corte">Data de corte <input type="date" data-crono-corte="' + o(Ba) + '" value="' + o(xa.dataCorte || "") +
'" title="O dia que os números descrevem: executado, Portal e previsto saem todos desta data. Apague para voltar ao último diário publicado."></label>' + (Aa ? '<span class="muted cx-pr-fc">' + Aa + '</span>' : '')
: '<span>Até <b>' + o(D(xa.dataCorte)) + '</b>' + (Aa ? ' <span class="muted">(' + Aa + ')</span>' : '') + '</span>';
return '<div class="cx-pr-cab cx-pr-origem"><div class="cx-pr-orig">' + Da.join('<i class="cx-pr-sep" aria-hidden="true">·</i>') + '</div>' +
'<div class="cx-pr-orig-dir">' + Ea + this._prAcoes(xa, ya, za, false, false) + '</div></div>';
},
_prKpisKit: function (xa, ya) {
var za = xa.kpis || {}, Aa = za.executadoOrcamento || {}, Ba = za.portal || {}, Ca = za.medido || {}, Da = za.previstoNaData, Ea = za.idp;
var Fa = !!ya.semDinheiro, Ga = ya.podeMedicoes === false, Ha = 0;
function Ia($a) { if (Fa || $a == null || !isFinite(Number($a))) return ""; return s($a); }
function Ja($a, ab, bb, cb, db, eb, fb) {
Ha++;
return '<div class="mod-kpi cx-kpi ' + $a + (db ? ' mod-kpi-' + db : '') + '"' + (eb ? ' title="' + o(eb) + '"' : '') + '>' +
'<span class="mod-kpi-r cx-kpi-rot">' + o(ab) + '</span><b class="mod-kpi-v cx-kpi-v">' + o(bb) + '</b>' +
(cb ? '<span class="mod-kpi-s cx-kpi-sub">' + cb + '</span>' : '') + (fb || '') + '</div>';
}
var Ka = Aa.base === "financeira" ? "pesado pelo valor de venda de cada serviço" : (Aa.base === "simples" ? "média simples — menos de 60% dos serviços têm valor" : "");
var La = Ja("cx-kpi-exec", "Executado", F(Aa.pct), o(Aa.base === "financeira" ? "pelo valor de venda" : (Aa.base === "simples" ? "média simples dos serviços" : "")), "",
(Aa.rotulo || "Executado sobre o orçamento (diários publicáveis)") + (Ka ? " — " + Ka : ""));
var Ma = Number(Ba.servicos) || 0, Na = Number(Ba.doOrcamento) || 0, Oa = "", Pa = Ba.rotulo || "no Portal do cliente";
if (Ba.fonte === "diario") {
Oa = Ma ? (Ba.base === "simples" ? "média de " : "sobre ") + Ma + " serviço(s) lançado(s)" : "o que o cliente vê";
Pa += " — " + (Ba.base === "simples" ? "média simples" : (Ba.base === "financeira" ? "pesado pelo valor" : "sobre")) +
(Ma ? " dos " + Ma + " serviço(s) já lançado(s) nos diários" + (Na ? " (o orçamento tem " + Na + ")" : "") : "") + (Ba.ate ? " — é o que o cliente vê até " + D(Ba.ate) : "");
} else if (Ba.fonte === "cronograma") { Oa = Ba.ate ? "lançado até " + D(Ba.ate) : "avanço lançado"; Pa += Ba.ate ? " — é o que o cliente vê, lançado até " + D(Ba.ate) : ""; }
else if (Ba.fonte) { Oa = "número de hoje"; Pa += " — é o número de hoje (não foi cortado na data)"; }
La += Ja("cx-kpi-portal", "No Portal do cliente", F(Ba.pct), o(Oa), "", Pa);
var Qa = Ca.rotulo || "Medido (boletins aprovados)", Ra;
if (Ga) La += Ja("cx-kpi-medido", "Medido", "—", o("sem acesso a medições"), "", Qa + " — seu usuário não vê medições");
else {
if (Ca.depoisDoCorte) { Ra = "acumulado de hoje"; Qa += " — acumulado de hoje — inclui " + Ca.depoisDoCorte + " boletim(ns) com data depois de " + D(xa.dataCorte); }
else if (Ca.pct == null && (Ca.emValor || Fa)) { Ra = "boletins só em valor, sem %"; Qa += " — boletins só em valor" + (Ia(Ca.emValor) ? " (" + Ia(Ca.emValor) + ")" : "") + ", sem % — não dá para dizer quanto da obra é"; }
else { Ra = Ca.boletins ? Ca.boletins + " boletim(ns) aprovado(s)" : "nenhum boletim aprovado"; Qa += " — " + (Ca.boletins ? Ca.boletins + " boletim(ns) aprovado(s) ou pago(s)" : "nenhum boletim aprovado"); }
La += Ja("cx-kpi-medido", "Medido", F(Ca.pct, 0), o(Ra), "", Qa);
}
var Sa = [], Ta = Da ? (Da.rotulo || "Previsto na data") + (Da.realPct != null ? " — executado na mesma régua: " + F(Da.realPct) : "")
: (xa.estado === "sem-inicio" ? "Sem data de início — não dá para dizer se está atrasada" : "Sem previsto nesta data");
if (za.situacao) {
Sa.push(I(za.situacao));
Ta += " · situação" + (za.situacaoContra ? " contra " + za.situacaoContra : "") + ": " + (S[za.situacao] || [za.situacao])[0] + (H(za.desvioTerminoDias) ? " (" + H(za.desvioTerminoDias) + ")" : "");
} else if (!Da) Sa.push(o(xa.estado === "sem-inicio" ? "sem data de início" : "sem previsto nesta data"));
if (xa.base && Ea && Ea.valor != null) {
Sa.push('<span class="cx-kpi cx-kpi-idp" title="' + o("Índice de desempenho de prazo " + (Ea.rotulo || "") + ": " + (Ia(Ea.va) && Ia(Ea.vp) ? "valor agregado " + Ia(Ea.va) + " ÷ previsto " + Ia(Ea.vp) + ". " : "") +
"Acima de 1 = à frente da linha de base; abaixo de 1 = atrás.") + '"><span class="cx-kpi-rot">IDP</span> <b class="cx-kpi-v">' + o(A(Ea.valor, 2)) + '</b></span>');
}
La += Ja("cx-kpi-prev", "Previsto na data", Da ? F(Da.pct) : "—", Sa.join('<span class="cx-kpi-sep" aria-hidden="true"> · </span>'), "", Ta);
var Ua = za.previsaoTermino;
if (Ua && Ua.data) {
var Va = Ua.comAvanco ? "pela rede, com o avanço até " + D(Ua.corte) : "pela rede do plano atual", Wa = Va, Xa = "", Ya = "";
if (Ua.base && Ua.base.data) {
Wa += " · linha de base v" + Ua.base.versao + ": " + D(Ua.base.data) + (Ua.desvioDU != null && Ua.desvioDU !== 0 ? " (" + (Ua.desvioDU > 0 ? "+" : "") + Ua.desvioDU + " dias úteis)" : "");
if (Ua.desvioDU != null && Ua.desvioDU !== 0) { Ya = (Ua.desvioDU > 0 ? "+" : "−") + Math.abs(Ua.desvioDU) + " dias úteis × base"; Xa = Ua.desvioDU > 0 ? "neg" : "pos"; }
}
var Za = (xa.obra && xa.obra.id != null) ? String(xa.obra.id) : "";
var _a = (Za && ya.podeEditar !== false)
? '<div class="cx-kpi-acao"><button class="btn sm" data-acao="crono-avanco-abrir" data-obra="' + o(Za) + '">' + (Ua.comAvanco ? "Atualizar avanço" : "Lançar avanço") + '</button></div>' : "";
La += Ja("cx-kpi-termino", "Término previsto", D(Ua.data), o(Va) + (Ya ? '<span class="cx-kpi-sep" aria-hidden="true"> · </span>' + o(Ya) : ''), Xa, Wa, _a);
}
return '<div class="mod-kpis cx-kpis" data-n="' + Ha + '">' + La + '</div>';
},
_prKpis: function (xa, ya, za) {
if (!za) return this._prKpisKit(xa, ya);
var Aa = xa.kpis || {}, Ba = Aa.executadoOrcamento || {}, Ca = Aa.portal || {}, Da = Aa.medido || {}, Ea = Aa.previstoNaData, Fa = Aa.idp;
var Ga = !!ya.semDinheiro;
function Ha(Sa) { return (Ga || Sa == null || !isFinite(Number(Sa))) ? "" : s(Sa); }
function Ia(Sa, Ta, Ua, Va) {
return '<div class="cx-kpi ' + Va + '"><div class="cx-kpi-rot">' + o(Sa) + '</div><div class="cx-kpi-v">' + o(Ta) + '</div>' + (Ua ? '<div class="cx-kpi-sub">' + o(Ua) + '</div>' : '') + '</div>';
}
var Ja = Ia(Ba.rotulo || "Executado sobre o orçamento (diários publicáveis)", F(Ba.pct),
Ba.base === "financeira" ? "pesado pelo valor de venda de cada serviço" : (Ba.base === "simples" ? "média simples — menos de 60% dos serviços têm valor" : ""), "cx-kpi-exec");
var Ka = "";
if (Ca.fonte === "diario") {
var La = Number(Ca.servicos) || 0, Ma = Number(Ca.doOrcamento) || 0;
Ka = (Ca.base === "simples" ? "média simples" : (Ca.base === "financeira" ? "pesado pelo valor" : "sobre")) + (La ? " dos " + La + " serviço(s) já lançado(s) nos diários" + (Ma ? " (o orçamento tem " + Ma + ")" : "") : "") +
(Ca.ate ? " — é o que o cliente vê até " + D(Ca.ate) : "");
} else if (Ca.fonte === "cronograma") Ka = Ca.ate ? "avanço lançado até " + D(Ca.ate) : "avanço lançado";
else if (Ca.fonte) Ka = "é o número de hoje (não foi cortado na data)";
Ja += Ia(Ca.rotulo || "no Portal do cliente", F(Ca.pct), Ka, "cx-kpi-portal");
var Na = Da.pct == null && (Da.emValor || Ga) ? "boletins só em valor" + (Ha(Da.emValor) ? " (" + Ha(Da.emValor) + ")" : "") + ", sem % — não dá para dizer quanto da obra é" : (Da.boletins ? Da.boletins + " boletim(ns) aprovado(s) ou pago(s)" : "nenhum boletim aprovado");
if (Da.depoisDoCorte) Na = "acumulado de hoje — inclui " + Da.depoisDoCorte + " boletim(ns) com data depois de " + D(xa.dataCorte);
if (ya.podeMedicoes === false) Ja += Ia(Da.rotulo || "Medido (boletins aprovados)", "—", "seu usuário não vê medições", "cx-kpi-medido");
else Ja += Ia(Da.rotulo || "Medido (boletins aprovados)", F(Da.pct, 0), Na, "cx-kpi-medido");
if (Ea) Ja += Ia(Ea.rotulo || "Previsto na data", F(Ea.pct), Ea.realPct != null ? "executado na mesma régua: " + F(Ea.realPct) : "", "cx-kpi-prev");
else Ja += Ia("Previsto na data", "—", xa.estado === "sem-inicio" ? "sem data de início — não dá para dizer se está atrasada" : "sem previsto nesta data", "cx-kpi-prev");
if (xa.base && Fa && Fa.valor != null) Ja += Ia("IDP " + (Fa.rotulo || ""), A(Fa.valor, 2), (za || !Ha(Fa.va) || !Ha(Fa.vp)) ? "acima de 1 = à frente da linha de base; abaixo de 1 = atrás" : "valor agregado " + Ha(Fa.va) + " ÷ previsto " + Ha(Fa.vp), "cx-kpi-idp");
if (Aa.situacao) Ja += Ia("Situação" + (Aa.situacaoContra ? " — contra " + Aa.situacaoContra : ""), (S[Aa.situacao] || [Aa.situacao])[0], H(Aa.desvioTerminoDias), "cx-kpi-sit");
var Oa = Aa.previsaoTermino;
if (Oa && Oa.data) {
var Pa = [];
Pa.push(Oa.comAvanco ? "pela rede, com o avanço até " + D(Oa.corte) : "pela rede do plano atual");
if (Oa.base && Oa.base.data) {
Pa.push("linha de base v" + Oa.base.versao + ": " + D(Oa.base.data) +
(Oa.desvioDU != null && Oa.desvioDU !== 0 ? " (" + (Oa.desvioDU > 0 ? "+" : "") + Oa.desvioDU + " dias úteis)" : ""));
}
var Qa = (xa.obra && xa.obra.id != null) ? String(xa.obra.id) : "";
var Ra = (!za && Qa && ya.podeEditar !== false)
? '<div class="cx-kpi-acao"><button class="btn sm" data-acao="crono-avanco-abrir" data-obra="' + o(Qa) + '">' +
(Oa.comAvanco ? "Atualizar avanço" : "Lançar avanço") + '</button></div>' : "";
Ja += '<div class="cx-kpi cx-kpi-termino"><div class="cx-kpi-rot">Término previsto</div><div class="cx-kpi-v">' + o(D(Oa.data)) +
'</div><div class="cx-kpi-sub">' + o(Pa.join(" · ")) + '</div>' + Ra + '</div>';
}
return '<div class="cx-kpis">' + Ja + '</div>';
},
_prEvmSub: function (xa) {
if (!xa) return "";
var ya = xa.contra ? String(xa.contra) : "";
if (ya && !/^contra\b/i.test(ya)) ya = "contra " + ya;
return "Valor agregado" + (xa.dataCorte ? " na data de corte " + D(xa.dataCorte) : "") + (ya ? ", " + ya : "");
},
_prEvm: function (xa, ya, za) {
za = za || {};
var Aa = (xa.kpis || {}).evm;
if (!Aa || !Aa.ok || (ya && ya.semDinheiro)) return "";
var Ba = Aa.rotulos || {}, Ca = Aa.regua || {};
function Da(La) { return (La == null || !isFinite(Number(La))) ? "—" : s(La); }
function Ea(La) { return (La == null || !isFinite(Number(La))) ? "—" : A(La, 2); }
function Fa(La, Ma, Na, Oa, Pa) {
return '<tr class="' + (Pa || "") + '" title="' + o(Oa || Ma) + '"><th>' + (La ? '<abbr title="' + o(Ma) + '">' + o(La) + '</abbr>' : '') + '</th><td>' + o(Ma) + '</td><td class="cx-evm-v">' + o(Na) + '</td></tr>';
}
function Ga(La) { return (La == null || !isFinite(Number(La))) ? "" : (Number(La) < 0.995 ? "cx-evm-mau" : (Number(La) > 1.005 ? "cx-evm-bom" : "")); }
function Ha(La) { return (La == null || !isFinite(Number(La))) ? "" : (Number(La) < -0.005 ? "cx-evm-mau" : ""); }
var Ia = za.semCab ? '' : '<p class="cx-evm-cab">' + o(this._prEvmSub(Aa)) + '</p>';
Ia += '<div class="cx-evm"><div class="cx-evm-col"><div class="cx-evm-t">Prazo <span class="muted">· preço de venda</span></div><table class="cx-evm-tab">' +
Fa("VP", "Valor previsto na data", Da(Aa.vp), Ba.vp) + Fa("VA", "Valor agregado (feito)", Da(Aa.va), Ba.va) +
Fa("ONT", "Orçamento no término", Da(Aa.ont), Ba.ont) + Fa("IDP", "Índice de desempenho de prazo", Ea(Aa.idp), Ba.idp, Ga(Aa.idp)) +
Fa("VPR", "Variação de prazo", Da(Aa.vpr), Ba.vpr, Ha(Aa.vpr)) + '</table></div>';
Ia += '<div class="cx-evm-col"><div class="cx-evm-t">Custo <span class="muted">· custo direto (Financeiro)</span></div><table class="cx-evm-tab">' +
Fa("CR", "Custo real (despesas da obra)", Da(Aa.cr), Ba.cr) + Fa("VA", "Valor agregado em custo", Da(Aa.vaCusto), Ba.vaCusto) +
Fa("IDC", "Índice de desempenho de custo", Ea(Aa.idc), Ba.idc, Ga(Aa.idc)) + Fa("VC", "Variação de custo", Da(Aa.vc), Ba.vc, Ha(Aa.vc)) +
Fa("ENT", "Estimativa no término", Da(Aa.ent), Ba.ent) + Fa("VNT", "Variação no término", Da(Aa.vnt), Ba.vnt, Ha(Aa.vnt)) +
Fa("EPT", "Estimativa para terminar", Da(Aa.ept), Ba.ept) +
(Aa.comprometido != null ? Fa("", "Comprometido (pedidos aprovados)", Da(Aa.comprometido), Ba.comprometido) : '') + '</table></div></div>';
var Ja = [];
if (Aa.idp == null && Aa.idpMotivo) Ja.push(String(Aa.idpMotivo));
if (Aa.idc == null && Aa.idcMotivo && Ja.indexOf(String(Aa.idcMotivo)) < 0) Ja.push(String(Aa.idcMotivo));
Ja.forEach(function (La) { Ia += '<p class="cx-evm-mot">' + o(La) + '</p>'; });
if (Aa.cobertura && Aa.cobertura.pctApropriado != null) Ia += '<p class="cx-evm-mot" title="' + o(Aa.cobertura.rotulo || "") + '">Cobertura de apropriação: ' + o(A(Aa.cobertura.pctApropriado, 1)) + '% do gasto tem etapa carimbada' +
(Aa.cobertura.suficiente ? '' : ' — abaixo de ' + o(String(Aa.cobertura.minimo)) + '%: o IDC da obra inteira vale, o custo POR ETAPA ainda não') + '.</p>';
var Ka = String((Ca.venda || "") + " " + (Ca.custo || "")).trim() + (Aa.cr != null ? ' O Custo Real é o de hoje (as despesas da obra não são cortadas na data).' : '');
if (Ka) Ia += '<details class="cx-comoler"><summary>Como ler</summary><p>' + o(Ka) + '</p><p>Cada sigla traz a definição na dica (passe o ponteiro sobre a linha).</p></details>';
return Ia;
},
_prTabela: function (xa, ya) {
var za = d(xa.nos), Aa = "Por etapa e subetapa";
if (!za.length) return l({ titulo: Aa, corpoHtml: '<p class="muted cx-pr-nada">Sem etapas para comparar.</p>', classe: "cx-pr-nos" });
function Ba(Da) { return Da && Da.ini ? E(Da.ini, ya) + "–" + (Da.fim ? E(Da.fim, ya) : "…") : "—"; }
var Ca = '<div class="cx-tabela"><table class="tbl cx-pr-tab"><thead><tr><th>Nº</th><th>Etapa / subetapa</th>' +
'<th title="Janela na linha de base congelada">Base</th><th title="Janela no plano atual">Atual</th>' +
'<th title="Do 1º lançamento nos diários ao último serviço concluído">Real</th><th title="Previsto e executado na data de corte; a barra é o executado e o traço, o previsto">Previsto × real</th><th>Situação</th></tr></thead><tbody>';
za.forEach(function (Da) {
var Ea = Da.tipo === "etapa";
Ca += '<tr class="' + (Ea ? 'cx-pr-et' : 'cx-pr-f') + '" data-no="' + o(Da.id) + '"><td class="cx-n">' + o(Da.numero) + '</td>' +
'<td class="cx-nome" title="' + o(Da.nome + (Da.nomeBase ? " (na linha de base: " + Da.nomeBase + ")" : "")) + '">' + (Ea ? '' : '<span class="cx-pr-ind"></span>') + o(C(Da.nome, 80)) + '</td>' +
'<td>' + Ba(Da.base) + '</td><td>' + Ba(Da.atual) + '</td><td>' + Ba(Da.real) + '</td>' +
'<td>' + J(Da) + '</td><td>' + I(Da.situacao) + '</td></tr>';
});
return l({ titulo: Aa, sub: "Janela de cada etapa na base, no plano atual e no real · previsto × real na data de corte", corpoHtml: Ca + '</tbody></table></div>', classe: "cx-pr-nos" });
},
_prFora: function (xa, ya) {
var za = xa.foraDaConta || {}, Aa = [];
var Ba = d(za.naoApropriadas), Ca = d(za.semQuantidade), Da = d(za.escopoForaDaBase);
var Ea = !!(ya && ya.semDinheiro);
function Fa(Ia) { return (Ea || Ia == null || !isFinite(Number(Ia))) ? "" : s(Ia); }
function Ga(Ia, Ja) { return '<span class="cx-n">' + o(Ia.numero) + '</span>' + o(C(Ia.nome || Ia.descricao, Ja)); }
function Ha(Ia, Ja) { return '<div class="cx-fora-it">' + Ia.slice(0, 5).map(Ja).join('<span class="cx-pr-sep" aria-hidden="true">·</span>') + (Ia.length > 5 ? '<span class="muted"> e mais ' + (Ia.length - 5) + '</span>' : '') + '</div>'; }
if (Ba.length) Aa.push('<b>' + Ba.length + ' linha(s) de diário fora do avanço</b> <span class="muted">— sem vínculo com item, item fora do orçamento ligado ou unidade diferente</span>' +
Ha(Ba, function (Ia) { return '<span' + (Ia.msg ? ' title="' + o(C(Ia.msg, 220)) + '"' : '') + '>' + o(C(Ia.descricao || Ia.refId || "linha", 50)) + '</span>'; }));
if (Ca.length) Aa.push('<b>' + Ca.length + ' serviço(s) sem quantidade no orçamento</b> <span class="muted">— têm lançamento nos diários, mas não entram no %</span>' + Ha(Ca, function (Ia) { return '<span>' + Ga(Ia, 50) + '</span>'; }));
d(za.opcionaisFora).forEach(function (Ia) { Aa.push(Ga(Ia, 50) + (Fa(Ia.valor) ? ' (' + o(Fa(Ia.valor)) + ')' : '') + ' <span class="muted">— ' + o(Ia.msg) + '</span>'); });
if (za.msgForaDaBase) Aa.push(o(Ea ? "escopo fora da linha de base — não entra no IDP." : za.msgForaDaBase) + (Da.length ? Ha(Da, function (Ia) { return '<span>' + Ga(Ia, 40) + '</span>'; }) : ''));
d(za.sumiramDoAtual).forEach(function (Ia) { Aa.push(Ga(Ia, 50) + ' <span class="muted">— ' + o(Ia.msg) + '</span>'); });
d(za.reagrupadas).forEach(function (Ia) { Aa.push(Ga(Ia, 50) + ' <span class="muted">— ' + o(Ia.msg) + '</span>'); });
if (!Aa.length) return '<p class="muted cx-pr-nada">Nada ficou fora da conta.</p>';
return l({ titulo: "O que ficou fora da conta", sub: "Não entra no executado nem nos índices desta tela", corpoHtml: '<ul class="cx-pr-fora">' + Aa.map(function (Ia) { return '<li>' + Ia + '</li>'; }).join("") + '</ul>', classe: "cx-pr-forasec" });
},
_prAcoes: function (xa, ya, za, Aa, Ba) {
var Ca = xa.obra || ya.obra || {}, Da = Ca.id != null ? String(Ca.id) : "", Ea = "", Fa = d(ya.bases).length;
if (!Ba && Da && ya.podeEditar !== false && xa.orcamento) {
if (!xa.base && xa.baseAlheia) Ea += '<button class="btn sm primary" data-acao="crono-congelar" data-obra="' + o(Da) + '" data-reprogramar="1" title="A linha de base ativa foi congelada sobre outro orçamento e não vale para este: grava a versão seguinte, a partir do plano atual, com motivo.">Reprogramar (nova base)</button>';
else if (!xa.base) Ea += '<button class="btn sm primary" data-acao="crono-congelar" data-obra="' + o(Da) + '" title="Congela o plano como está agora: é contra ele que a obra passa a ser comparada (previsto na data e IDP). Linha de base não se regrava — reprogramar cria a versão seguinte.">Congelar linha de base</button>';
else Ea += '<button class="btn sm" data-acao="crono-congelar" data-obra="' + o(Da) + '" data-reprogramar="1" title="Grava a versão seguinte da linha de base, com motivo. A atual fica no histórico.">Reprogramar (nova base)</button>';
}
if (!Ba && Da && (xa.base || Fa)) Ea += '<button class="btn sm ghost" data-acao="crono-historico" data-obra="' + o(Da) + '" title="As versões da linha de base desta obra: a contratual, as aprovações e a comparação entre elas.">Linhas de base' + (Fa ? ' (' + Fa + ')' : '') + '</button>';
if (Aa && Da) Ea += '<button class="btn sm" data-acao="crono-planejamento" data-obra="' + o(Da) + '">Abrir cronograma completo</button>';
if (Ba && ya.planoIlegivel && ya.planoIlegivel.admin && za.origem !== "orc") Ea += '<button class="btn sm acao-forte" data-acao="backup">Restaurar um backup</button><button class="btn sm" data-acao="liberar-ilegivel" title="Guarda o conteúdo ilegível à parte (nada é apagado) e deixa o planejamento das obras recomeçar vazio.">Guardar à parte e recomeçar</button>';
if (za.origem === "obra" && xa.orcamento && xa.orcamento.id) Ea += '<button class="btn sm ghost" data-acao="crono-abrir-orc" data-orc="' + o(xa.orcamento.id) + '" title="Abre o orçamento da obra na aba Cronograma">Abrir cronograma no orçamento</button>';
return Ea ? '<div class="cx-pr-acoes">' + Ea + '</div>' : '';
},
curvaS: function (xa, ya) {
ya = ya || {}; xa = xa || {};
var za = d(xa.rotulos), Aa = za.length, Ba = !!ya.mini;
if (!Aa) return '<p class="muted cx-pr-nada">Sem meses para a curva S (sem data de início, ou sem valor de venda nos serviços).</p>';
var Ca = Ba ? 300 : 1000, Da = Ba ? 78 : 230, Ea = Ba ? 4 : 36, Fa = Ba ? 4 : 12, Ga = 8, Ha = Ba ? 6 : 30;
function Ia(Sa) { return Aa === 1 ? Ea + (Ca - Ea - Fa) / 2 : Ea + Sa * (Ca - Ea - Fa) / (Aa - 1); }
function Ja(Sa) { var Ta = Number(Sa); if (!isFinite(Ta)) Ta = 0; Ta = Math.max(0, Math.min(100, Ta)); return Ga + (Da - Ga - Ha) * (1 - Ta / 100); }
function Ka(Sa) { var Ta = ""; d(Sa).forEach(function (Ua, Va) { if (Ua == null || Va >= Aa) return; Ta += (Ta ? " L" : "M") + z(Ia(Va)) + "," + z(Ja(Ua)); }); return Ta; }
var La = '<svg class="cx-curva' + (Ba ? ' cx-curva-mini' : '') + '" viewBox="0 0 ' + Ca + ' ' + Da + '"' + (Ba ? ' style="max-width:' + Ca + 'px"' : '') + ' role="img" aria-label="Curva S: linha de base, plano atual e executado">';
[0, 50, 100].forEach(function (Sa) {
La += '<line class="cx-c-grade" x1="' + Ea + '" y1="' + z(Ja(Sa)) + '" x2="' + (Ca - Fa) + '" y2="' + z(Ja(Sa)) + '" stroke="#e2e8f0" stroke-width="1"/>';
if (!Ba) La += '<text class="cx-c-txt" x="' + (Ea - 4) + '" y="' + z(Ja(Sa) + 3) + '" font-size="9" fill="#94a3b8" text-anchor="end">' + Sa + '%</text>';
});
if (!Ba) {
var Ma = Math.max(1, Math.ceil(Aa / 12));
za.forEach(function (Sa, Ta) { if (Ta % Ma && Ta !== Aa - 1) return; La += '<text class="cx-c-txt" x="' + z(Ia(Ta)) + '" y="' + (Da - 12) + '" font-size="9" fill="#475569" text-anchor="middle">' + o(Sa) + '</text>'; });
}
var Na = Ka(xa.base), Oa = Ka(xa.atual), Pa = Ka(xa.executado);
if (Na) La += '<path class="cx-c-base" d="' + Na + '" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,3"/>';
if (Oa) La += '<path class="cx-c-atual" d="' + Oa + '" fill="none" stroke="#0d6ebd" stroke-width="1.8"/>';
if (Pa) {
var Qa = d(xa.executado).length - 1;
La += '<path class="cx-c-exec" d="' + Pa + '" fill="none" stroke="#15803d" stroke-width="2.6"/>';
if (Qa >= 0 && Qa < Aa) La += '<circle class="cx-c-pto" cx="' + z(Ia(Qa)) + '" cy="' + z(Ja(xa.executado[Qa])) + '" r="' + (Ba ? 2.5 : 3.5) + '" fill="#15803d"><title>' + o("executado até " + za[Qa] + ": " + F(xa.executado[Qa])) + '</title></circle>';
}
La += '</svg>';
if (Ba) return La;
function Ra(Sa) { return '<i class="cx-leg-am ' + Sa + '" aria-hidden="true"></i>'; }
return La + '<div class="cx-leg">' +
(Na ? '<span>' + Ra('cx-leg-base') + o(xa.fonteBase || "linha de base") + '</span>' : '<span class="muted">sem linha de base</span>') +
'<span>' + Ra('cx-leg-atual') + o(xa.fonteAtual || "plano atual") + '</span>' +
'<span>' + Ra('cx-leg-exec') + 'executado (diários publicados' + (Pa ? '' : ' — nada lançado ainda') + ')</span></div>';
},
diffQuantidades: function (xa, ya) {
if (!xa || !ya) return null;
var za = (typeof Orcamento !== "undefined") ? Orcamento : e("Orcamento"), Aa = g();
function Ba(Ga) { return Aa && Aa.num ? Aa.num(Ga) : (Number(Ga) || 0); }
function Ca(Ga) {
var Ha = {}, Ia = [], Ja = {};
try { if (za && za.calcular) d(za.calcular(Ga).linhas).forEach(function (Ka) { if (Ka && Ka.itemId != null && !b(Ja, Ka.itemId)) Ja[Ka.itemId] = Ka.numero; }); } catch (Ka) {}
d(Ga.etapas).forEach(function (Ka, La) {
d(Ka && Ka.itens).forEach(function (Ma, Na) {
if (!Ma || Ma.id == null || b(Ha, Ma.id)) return;
Ha[Ma.id] = Ma; Ia.push(Ma.id);
if (!b(Ja, Ma.id)) Ja[Ma.id] = (La + 1) + "." + (Na + 1);
});
});
return { m: Ha, ordem: Ia, numero: Ja };
}
var Da = Ca(xa), Ea = Ca(ya), Fa = { mudaram: [], novos: [], removidos: [], iguais: 0 };
Ea.ordem.forEach(function (Ga) {
var Ha = Ea.m[Ga], Ia = { id: Ga, numero: Ea.numero[Ga], descricao: Ha.descricao || "", unidade: Ha.unidade || "", de: null, para: Ba(Ha.quantidade) };
if (!b(Da.m, Ga)) { Fa.novos.push(Ia); return; }
var Ja = Da.m[Ga];
Ia.de = Ba(Ja.quantidade);
if (Math.abs(Ia.de - Ia.para) > 1e-9 || String(Ja.unidade || "") !== String(Ha.unidade || "")) { Ia.unidadeDe = Ja.unidade || ""; Fa.mudaram.push(Ia); }
else Fa.iguais++;
});
Da.ordem.forEach(function (Ga) {
if (b(Ea.m, Ga)) return;
var Ha = Da.m[Ga];
Fa.removidos.push({ id: Ga, numero: Da.numero[Ga], descricao: Ha.descricao || "", unidade: Ha.unidade || "", de: Ba(Ha.quantidade), para: null });
});
return Fa;
},
bloqueioPassarObra: function (xa, ya, za, Aa) {
if (!xa) return null;
var Ba = g(), Ca = 0, Da = 0, Ea = {}, Fa = [];
d(ya).forEach(function (Ha) {
if (!Ha || String(Ha.obraId) !== String(xa.id) || Ha.status === "rejeitada" || !Ha.orcamentoId || String(Ha.orcamentoId) === String(za)) return;
Ca++; Da += Ba && Ba.num ? Ba.num(Ha.valor) : (Number(Ha.valor) || 0);
if (!b(Ea, Ha.orcamentoId)) { Ea[Ha.orcamentoId] = 1; Fa.push(String(Ha.orcamentoId)); }
});
if (!Ca) return null;
var Ga = Fa.map(function (Ha) { return (Aa && Aa[Ha]) || Ha; }).join(", ");
return { n: Ca, valor: Math.round(Da * 100) / 100, orcamentos: Fa,
msg: "A obra " + String(xa.nome || "") + " tem " + Ca + " boletim(ns) de medição feitos sobre o orçamento " + Ga + " (" + s(Da) + "). O acumulado já medido de cada item é contado por orçamento: com a obra nesta revisão, o próximo boletim começaria do zero nos itens já medidos — medição em dobro. Nada foi mudado: a obra continua ligada ao " + Ga + ". Planeje e meça pelo orçamento ligado a ela; para trocar de orçamento uma obra que já tem medição, fale com o suporte da RA." };
},
passarObraHtml: function (xa) {
xa = xa || {};
var ya = xa.obra || {}, za = xa.para || {}, Aa = xa.diff, Ba = '';
Ba += '<p style="font-size:13px;margin:0 0 8px">A obra <b>' + o(ya.nome || "") + '</b> está ligada ao <b>' + o(xa.deNumero || "orçamento anterior") + '</b>. Passando para o <b>' + o(za.numero || "") +
'</b>, os diários e o planejamento da obra passam a medir sobre esta revisão. Os diários e as medições já feitos continuam na mesma obra.</p>';
if (!Aa) Ba += '<div class="cx-aviso">O ' + o(xa.deNumero || "orçamento anterior") + ' não está neste aparelho — não dá para mostrar o antes → depois das quantidades.</div>';
else {
Ba += '<p style="font-size:12.5px;margin:0 0 6px">Quantidades, pelos mesmos itens: <b>' + Aa.mudaram.length + '</b> mudam, <b>' + Aa.novos.length + '</b> entram, <b>' + Aa.removidos.length + '</b> saem e ' + Aa.iguais + ' ficam iguais.</p>';
var Ca = Aa.mudaram.concat(Aa.novos, Aa.removidos);
if (Ca.length) {
Ba += '<div class="cx-tabela" style="max-height:280px"><table class="tbl" style="font-size:12px"><thead><tr><th>Nº</th><th>Serviço</th><th>Un.</th><th class="num">' + o(xa.deNumero || "antes") + '</th><th class="num">' + o(za.numero || "depois") + '</th></tr></thead><tbody>';
Ca.slice(0, 40).forEach(function (Ea) {
Ba += '<tr><td class="cx-n">' + o(Ea.numero) + '</td><td style="white-space:normal">' + o(C(Ea.descricao, 80)) + '</td><td>' + o(Ea.unidade) +
(Ea.unidadeDe != null && Ea.unidadeDe !== Ea.unidade ? ' <span class="muted">(era ' + o(Ea.unidadeDe) + ')</span>' : '') + '</td>' +
'<td class="num">' + (Ea.de == null ? '<span class="muted">entra</span>' : o(A(Ea.de, 2))) + '</td><td class="num">' + (Ea.para == null ? '<span class="muted">sai</span>' : o(A(Ea.para, 2))) + '</td></tr>';
});
if (Ca.length > 40) Ba += '<tr><td colspan="5" class="muted">e mais ' + (Ca.length - 40) + ' item(ns)</td></tr>';
Ba += '</tbody></table></div>';
}
if (Aa.removidos.length) Ba += '<div class="cx-aviso">O que foi lançado nos diários nos ' + Aa.removidos.length + ' item(ns) que saem fica fora do avanço sobre o orçamento ("item fora do orçamento vinculado").</div>';
}
if (xa.temPlano) Ba += '<p class="muted" style="font-size:12px;margin:6px 0 0">O plano de execução da obra passa junto (as etapas e subetapas têm os mesmos ids).</p>';
else if (xa.planoIlegivel) Ba += '<div class="cx-aviso">O planejamento das obras deste aparelho está ilegível: se a obra tem plano de execução, ele NÃO passa junto — continua marcado com o orçamento anterior até o backup ser restaurado.</div>';
var Da = xa.prazo || null;
Ba += '<div class="cx-aviso">O <b>Portal do cliente</b> passa a mostrar o cronograma e a curva planejada do <b>' + o(za.numero || "orçamento novo") + '</b> na próxima publicação (ela é refeita sozinha a cada diário publicado)' +
(Da && Da.de != null && Da.para != null ? (Da.de === Da.para ? ' — o prazo do cronograma continua ' + o(Da.para) + ' dias úteis.' : ': o prazo do cronograma vai de <b>' + o(Da.de) + '</b> para <b>' + o(Da.para) + '</b> dias úteis.') : '.') + '</div>';
return Ba + '<p class="muted" style="font-size:12px;margin:6px 0 0">Fica registrado na obra quem passou e quando.</p>';
},
congelarForm: function (xa) {
xa = xa || {};
var ya = xa.versao || 1, za = xa.sim, Aa = '';
Aa += '<p style="font-size:13px;margin:0 0 10px">' + (ya > 1
? 'Reprogramar grava a <b>linha de base v' + ya + '</b>: a obra passa a ser comparada com ela. A v' + (ya - 1) + ' fica no histórico — linha de base não se apaga nem se regrava.'
: 'A linha de base é o combinado com que a obra passa a ser comparada (previsto na data e IDP). Ela congela ' + (xa.fontePlano === "plano" ? 'o <b>plano de execução da obra</b>' : 'o <b>cronograma do orçamento ' + o(xa.orcNumero || "") + '</b>') +
' como está agora e não se regrava: reprogramar cria a versão seguinte.') + '</p>';
Aa += '<div class="field"><label>Início da obra *</label><input type="date" id="cxb-inicio" value="' + o(xa.inicio || "") + '" style="width:160px">' +
'<div class="muted" style="font-size:11.5px;margin-top:3px">' + (xa.inicio ? 'O do cadastro da obra.' : 'A obra ainda não tem início.') + ' A linha de base conta dele; mudando aqui, o cadastro da obra passa a ter esta data.' +
(xa.inicioPlano && xa.inicio && xa.inicioPlano !== xa.inicio ? ' (O ' + (xa.fontePlano === "plano" ? 'plano' : 'orçamento') + ' dizia ' + o(D(xa.inicioPlano)) + '.)' : '') + '</div></div>';
var Ba = d(xa.opcionais);
if (Ba.length) {
Aa += '<div class="field"><label>Etapas opcionais no avanço</label>';
Ba.forEach(function (Ja, Ka) { Aa += '<label style="display:flex;gap:8px;align-items:center;font-weight:400"><input type="checkbox" id="cxb-opc-' + Ka + '"> ' + o(Ja.numero) + ' ' + o(C(Ja.nome, 60)) + '</label>'; });
Aa += '<div class="muted" style="font-size:11.5px;margin-top:3px">Desmarcada = fora do avanço, do previsto e do IDP, como a proposta, que imprime a opcional fora do total. Marque só a que o cliente contratou.</div></div>';
}
Aa += '<div class="field"><label>Motivo' + (ya > 1 ? ' * <span class="muted" style="font-weight:400">(obrigatório: a v' + ya + ' substitui a v' + (ya - 1) + ')</span>' : ' <span class="muted" style="font-weight:400">(opcional)</span>') +
'</label><textarea id="cxb-motivo" rows="2" maxlength="200" placeholder="' + (ya > 1 ? 'Ex.: chuva atrasou a fundação 10 dias' : 'Ex.: plano assinado com o cliente') + '"></textarea></div>';
var Ca = xa.contratual;
if (Ca && Ca.mostrar) {
Aa += '<div class="field cxb-f-contratual"><label style="display:flex;gap:8px;align-items:center;font-weight:600"><input type="checkbox" id="cxb-contratual"' + (Ca.marcada ? ' checked' : '') + (Ca.admin ? '' : ' disabled') + '> ' +
'Esta é a linha de base CONTRATUAL (a do contrato assinado)</label>' +
'<div class="muted" style="font-size:11.5px;margin-top:3px">Ela não se apaga, não se regrava e nunca é resumida para caber na nuvem. É contra ela que o comparativo de pleito mede.' +
(ya > 1 ? ' Marque apenas se esta reprogramação foi acordada com o contratante e passou a ser o contrato.' : '') +
(Ca.admin ? '' : ' Só o administrador da conta muda esta marca.') + '</div></div>';
} else if (Ca && Ca.atual) {
Aa += '<p class="muted" style="font-size:12px;margin:0 0 8px">A contratual desta obra é a <b>v' + o(Ca.atual.versao) + '</b>' + (Ca.atual.gemeas ? ' (há ' + o(Ca.atual.gemeas) + ' gêmea(s) — vale esta)' : '') + '. A nova versão é uma reprogramação.</p>';
}
var Da = xa.aprovacao;
if (Da) {
var Ea = d(Da.aditivos);
Aa += '<div class="field cxb-f-aprov"><label>Aprovação desta ' + (ya > 1 ? 'reprogramação' : 'linha de base') + '</label>' +
'<label style="display:flex;gap:8px;align-items:center;font-weight:400"><input type="radio" name="cxb-aprov" id="cxb-aprov-c"' + (Da.padrao === "contratante" ? ' checked' : '') + '> Aprovada pelo contratante</label>' +
'<label style="display:flex;gap:8px;align-items:center;font-weight:400"><input type="radio" name="cxb-aprov" id="cxb-aprov-i"' + (Da.padrao === "contratante" ? '' : ' checked') + '> Interna — ainda sem aprovação do contratante</label>' +
'<div class="cxb-f-linha"><label>Aprovada por <input type="text" id="cxb-aprov-por" maxlength="80" placeholder="nome e cargo de quem aprovou"></label>' +
'<label>Em <input type="date" id="cxb-aprov-em" style="width:160px"></label></div>' +
'<div class="cxb-f-linha"><label>Documento <input type="text" id="cxb-aprov-doc" maxlength="120" placeholder="ex.: Termo aditivo 01, carta 023/2026, e-mail de 18/09"></label>' +
(Ea.length ? '<label>Termo aditivo <select id="cxb-aprov-adt"><option value="">— nenhum —</option>' + Ea.map(function (Ja, Ka) { return '<option value="' + Ka + '">' + o(C(Ja.rotulo, 60)) + '</option>'; }).join("") + '</select></label>' : '') + '</div>' +
(ya > 1 ? '<div class="muted" style="font-size:11.5px;margin-top:3px">Interna: a v' + ya + ' passa a ser a base do previsto × realizado e do IDP, mas sai marcada como INTERNA no chip e no impresso — o contratante não a aprovou. A aprovação pode ser registrada depois, na sub-aba Linhas de base.</div>' : '') + '</div>';
}
var Fa = !!xa.semDinheiro;
if (za && za.erro) Aa += '<div class="cx-aviso">Com o início ' + (xa.inicio ? o(D(xa.inicio)) + ' ' : '') + 'a linha de base não sai: ' + o(za.erro) + '</div>';
else if (za) {
var Ga = (ya > 1 && xa.ativa) ? this.oQueMuda(xa.ativa, za) : null;
var Ha = (Ga && xa.contratualBase && xa.contratualBase.id !== xa.ativa.id) ? this.oQueMuda(xa.contratualBase, za) : null;
if (Ga) Aa += this._oQueMudaHtml(Ga, ya, Fa, Ha ? { mq: Ha, versao: xa.contratualBase.versao } : null);
else Aa += '<p class="muted" style="font-size:12px;margin:6px 0 0">Com o início acima e as opcionais desmarcadas: ' + o(za.totalDias) + ' dias úteis, término ' + o(D(za.dataFim)) + (Fa ? '' : ', ' + o(s(za.valor))) + '.</p>';
var Ia = /^\d{4}-\d{2}-\d{2}$/.test(String(xa.termino || "")) ? String(xa.termino) : "";
if (za.dataFim && Ia !== za.dataFim) {
Aa += '<div class="cx-aviso">' + (Ia ? 'Término: o cadastro da obra diz <b>' + o(D(Ia)) + '</b>; esta linha de base termina em <b>' + o(D(za.dataFim)) + '</b> (com o início acima).'
: 'A obra não tem término no cadastro; esta linha de base termina em <b>' + o(D(za.dataFim)) + '</b> (com o início acima).') +
'<label style="display:flex;gap:8px;align-items:center;font-weight:400;margin-top:6px"><input type="checkbox" id="cxb-termino"> ' +
(Ia ? 'Atualizar o término do cadastro da obra para o fim desta linha de base' : 'Gravar no cadastro da obra o término desta linha de base') + '</label></div>';
}
}
return Aa;
},
congelarDoForm: function (xa, ya, za, Aa) {
Aa = Aa || {};
var Ba = xa("cxb-inicio"), Ca = xa("cxb-motivo");
var Da = { dataInicio: Ba ? String(Ba.value == null ? "" : Ba.value).trim() : "",
motivo: Ca ? String(Ca.value == null ? "" : Ca.value).replace(/\s+/g, " ").trim().slice(0, 200) : "", opcionaisIncluidos: [] };
d(ya).forEach(function (Ra, Sa) { var Ta = xa("cxb-opc-" + Sa); if (Ta && Ta.checked) Da.opcionaisIncluidos.push(Ra); });
var Ea = xa("cxb-termino");
Da.atualizarTermino = !!(Ea && Ea.checked);
var Fa = xa("cxb-contratual");
Da.contratual = Fa ? !!Fa.checked : null;
var Ga = xa("cxb-aprov-c");
Da.aprovacao = null;
if (Ga && Ga.checked) {
var Ha = xa("cxb-aprov-por"), Ia = xa("cxb-aprov-em"), Ja = xa("cxb-aprov-doc"), Ka = xa("cxb-aprov-adt");
var La = Ka && Ka.value !== "" && Ka.value != null ? parseInt(Ka.value, 10) : -1;
Da.aprovacao = { tipo: "contratante", por: Ha ? String(Ha.value == null ? "" : Ha.value).replace(/\s+/g, " ").trim().slice(0, 80) : "",
em: Ia ? String(Ia.value == null ? "" : Ia.value).trim() : "", documento: Ja ? String(Ja.value == null ? "" : Ja.value).replace(/\s+/g, " ").trim().slice(0, 120) : "",
aditivoId: (La >= 0 && d(Aa.aditivos)[La] != null) ? String(d(Aa.aditivos)[La]) : null };
}
var Ma = /^(\d{4})-(\d{2})-(\d{2})$/.exec(Da.dataInicio), Na = false;
if (Ma) { var Oa = new Date(+Ma[1], +Ma[2] - 1, +Ma[3]); Na = Oa.getFullYear() === +Ma[1] && Oa.getMonth() === +Ma[2] - 1 && Oa.getDate() === +Ma[3]; }
if (!Na) Da.erro = "Informe a data de início da obra — a linha de base congela as datas a partir dela. Nada foi gravado.";
else if (za > 1 && !Da.motivo) Da.erro = "Informe o motivo da reprogramação — a v" + za + " substitui a v" + (za - 1) + " na comparação da obra. Nada foi gravado.";
else if (Da.aprovacao) {
var Pa = i("CronoSelo", "./cronoselo.js"), Qa = Pa && Pa.validarAprovacao ? Pa.validarAprovacao(Da.aprovacao, Aa.hoje) : null;
if (Qa && Qa.erro) Da.erro = "Aprovação: " + Qa.erro;
else if (Qa) Da.aprovacao = Qa.aprovacao;
}
return Da;
},
oQueMuda: function (xa, ya) {
if (!xa || !ya || ya.erro) return null;
var za = (typeof CronoPlan !== "undefined") ? CronoPlan : e("CronoPlan");
function Aa(Ga, Ha) { if (za && za.dataDaBase) { try { return za.dataDaBase(Ga, Ha); } catch (Ia) { return null; } } return null; }
var Ba = {}, Ca = {}, Da = [], Ea = 0, Fa = 0;
d(xa.nos).forEach(function (Ga) { if (Ga && Ga.id != null) Ba[Ga.id] = Ga; });
d(ya.nos).forEach(function (Ga) {
if (!Ga) return;
Ca[Ga.id] = true;
var Ha = b(Ba, Ga.id) ? Ba[Ga.id] : null;
if (!Ha) { Ea++; return; }
var Ia = Aa(xa, Ha.i), Ja = Aa(xa, Ha.f), Ka = Aa(ya, Ga.i), La = Aa(ya, Ga.f);
if (Ia == null || Ka == null) { if (Ha.i !== Ga.i || Ha.f !== Ga.f) Da.push({ numero: Ga.n, nome: Ga.nm, de: null, para: null }); return; }
if (Ia !== Ka || Ja !== La) Da.push({ numero: Ga.n, nome: Ga.nm, de: [Ia, Ja], para: [Ka, La] });
});
d(xa.nos).forEach(function (Ga) { if (Ga && !b(Ca, Ga.id)) Fa++; });
return { prazo: [xa.totalDias, ya.totalDias], termino: [xa.dataFim, ya.dataFim], valor: [xa.valor, ya.valor],
inicio: [xa.cal && xa.cal.dataInicio, ya.cal && ya.cal.dataInicio], mudaram: Da, novos: Ea, sairam: Fa };
},
_oQueMudaHtml: function (xa, ya, za, Aa) {
var Ba = Aa && Aa.mq ? Aa.mq : null, Ca = Ba ? 'v' + o(Aa.versao) + ' (contratual)' : '';
function Da(Ga, Ha) { return Ba ? '<td class="num">' + o(Ha(Ba[Ga][0])) + '</td>' : ''; }
function Ea(Ga) { return Ga + " dias úteis"; }
var Fa = '<div style="font-size:12.5px;margin-top:6px"><b>O que muda da v' + (ya - 1) + ' para a v' + ya + '</b> <span class="muted">(com o início acima e as opcionais desmarcadas)</span>' +
'<table class="tbl cx-muda" style="font-size:12px;margin:4px 0"><thead><tr><th></th>' + (Ba ? '<th class="num">' + Ca + '</th>' : '') + '<th class="num">v' + (ya - 1) + '</th><th class="num">v' + ya + '</th></tr></thead><tbody>' +
'<tr><td>Início</td>' + Da("inicio", D) + '<td class="num">' + o(D(xa.inicio[0])) + '</td><td class="num">' + o(D(xa.inicio[1])) + '</td></tr>' +
'<tr><td>Prazo</td>' + Da("prazo", Ea) + '<td class="num">' + o(xa.prazo[0]) + ' dias úteis</td><td class="num">' + o(xa.prazo[1]) + ' dias úteis</td></tr>' +
'<tr><td>Término</td>' + Da("termino", D) + '<td class="num">' + o(D(xa.termino[0])) + '</td><td class="num">' + o(D(xa.termino[1])) + '</td></tr>' +
(za ? '' : '<tr><td>Valor</td>' + Da("valor", s) + '<td class="num">' + o(s(xa.valor[0])) + '</td><td class="num">' + o(s(xa.valor[1])) + '</td></tr>') + '</tbody></table>';
if (Ba) Fa += '<div class="muted" style="font-size:11.5px">Contra a contratual (v' + o(Aa.versao) + '): ' + Ba.mudaram.length + ' etapa(s)/subetapa(s) mudam de janela; o prazo vai de ' + o(Ba.prazo[0]) + ' para ' + o(Ba.prazo[1]) + ' dias úteis.</div>';
if (xa.mudaram.length) {
Fa += xa.mudaram.length + ' etapa(s)/subetapa(s) mudam de janela:<ul class="cx-lista">';
xa.mudaram.slice(0, 8).forEach(function (Ga) { Fa += '<li><span class="cx-n">' + o(Ga.numero) + '</span>' + o(C(Ga.nome, 50)) + (Ga.de ? ': ' + o(D(Ga.de[0]) + "–" + D(Ga.de[1]) + " → " + D(Ga.para[0]) + "–" + D(Ga.para[1])) : '') + '</li>'; });
if (xa.mudaram.length > 8) Fa += '<li>e mais ' + (xa.mudaram.length - 8) + '</li>';
Fa += '</ul>';
} else Fa += 'Nenhuma etapa ou subetapa muda de janela.';
if (xa.novos || xa.sairam) Fa += ' <span class="muted">' + (xa.novos ? xa.novos + ' nó(s) entram' : '') + (xa.novos && xa.sairam ? ', ' : '') + (xa.sairam ? xa.sairam + ' saem' : '') + '.</span>';
return Fa + '</div>';
},
historicoBases: function (xa, ya, za, Aa) {
Aa = Aa || {};
var Ba = !!Aa.semDinheiro;
var Ca = d(xa).slice().reverse();
if (!Ca.length) return '<p style="font-size:13px">Esta obra ainda não tem linha de base. Use <b>Congelar linha de base</b> no previsto × realizado da obra.</p>';
var Da = (Aa.estados && typeof Aa.estados === "object") ? Aa.estados : null;
var Ea = { contratual: "contratual", aprovada: "aprovada", interna: "interna — sem aprovação", anulada: "aprovação anulada" };
var Fa = '<p class="muted" style="font-size:12px;margin:0 0 8px">Linha de base não se apaga nem se regrava: reprogramar grava a versão seguinte. Para caber no limite da nuvem, as versões antigas são resumidas sozinhas — nunca a ativa. A contratual nunca é resumida.</p>';
var Ga = null, Ha = {};
Ca.forEach(function (Ia) { if (Ia.id === ya) Ga = Ia; Ha[Ia.versao] = (Ha[Ia.versao] || 0) + 1; });
Fa += '<div class="cx-tabela"><table class="tbl cx-hist" style="font-size:12.5px"><thead><tr><th>Versão</th>' + (Da ? '<th>Estado</th>' : '') + '<th>Congelada em</th><th>Por</th><th>Motivo</th><th class="num">Prazo</th><th>Término</th>' + (Ba ? '' : '<th class="num">Valor</th>') + '<th>O que ficou guardado</th>' + (Da ? '<th>Selo</th>' : '') + '</tr></thead><tbody>';
Ca.forEach(function (Ia) {
var Ja = Ia.id === ya ? '<b>ativa</b> — completa'
: (Ia.arquivada ? 'arquivada: só o cabeçalho (saíram ' + (Number(Ia.etapasArquivadas) || 0) + ' etapa(s), ' + (Number(Ia.folhasResumidas) || 0) + ' subetapa(s) e ' + (Number(Ia.mesesResumidos) || 0) + ' mês(es) de curva)'
: (Ia.resumida ? 'resumida: sem ' + (Number(Ia.folhasResumidas) || 0) + ' subetapa(s) e sem a curva de ' + (Number(Ia.mesesResumidos) || 0) + ' mês(es)' : 'completa'));
if (Ia.id !== ya && Ha[Ia.versao] > 1 && Ga && Ga.versao === Ia.versao) {
Ja = '<b>não vale</b>: outra v' + o(Ia.versao) + ' foi congelada ao mesmo tempo em outro aparelho (' + o(D(Ga.criadaEm)) + (Ga.por ? ', por ' + o(C(Ga.por, 30)) : '') + ') e é ela que vale — para mudar, reprograme. ' + Ja;
}
var Ka = Da ? (Da[Ia.id] || null) : null;
var La = Da ? '<td>' + o(Ka ? (Ea[Ka.estado] || Ka.estado) : "—") + '</td>' : '';
var Ma = Da ? '<td style="white-space:normal">' + o(Ka && Ka.seloTexto ? Ka.seloTexto : "sem selo") + '</td>' : '';
Fa += '<tr><td><b>v' + o(Ia.versao) + '</b></td>' + La + '<td>' + o(D(Ia.criadaEm)) + '</td><td>' + o(C(Ia.por || "—", 30)) + '</td><td style="white-space:normal">' + o(Ia.motivo || "—") +
'</td><td class="num">' + o(Ia.totalDias) + ' d</td><td>' + o(D(Ia.dataFim)) + '</td>' + (Ba ? '' : '<td class="num">' + o(s(Ia.valor)) + '</td>') + '<td style="white-space:normal">' + Ja + '</td>' + Ma + '</tr>';
});
Fa += '</tbody></table></div>';
if (za && za.bytes != null && za.teto) Fa += '<p class="muted" style="font-size:11.5px;margin:6px 0 0">Planejamento das obras desta empresa: ' + o(A(za.bytes / 1024, 0)) + ' KB de ' + o(A(za.teto / 1024, 0)) + ' KB (a nuvem guarda tudo num documento só, de 1 MiB).' +
(Aa.ocupSelo && Aa.ocupSelo.bytes != null ? ' Linhas de base seladas: ' + o(A(Aa.ocupSelo.bytes / 1024, 0)) + ' KB de ' + o(A((Aa.ocupSelo.teto || 921600) / 1024, 0)) + ' KB.' : '') + '</p>';
return Fa;
},
textoSimulacao: function (xa, ya) {
ya = ya || {};
var za = !!xa.ligar, Aa = xa.antes || {}, Ba = xa.depois || {}, Ca = (Ba.totalDias || 0) - (Aa.totalDias || 0);
var Da = { ia: "sugerida pela IA", exec: "do Hh SINAPI (aba Execução)" };
function Ea(Ia) { return Da[Ia] || "digitada"; }
var Fa = '<p style="margin:0 0 10px;font-size:13px">' + (za
? 'Ligando, a duração de cada etapa com subetapas passa a ser o <b>vão da rede das subetapas</b> — e o PDF, a proposta, o desembolso e o MS Project passam a usar esse prazo. A duração que cada etapa tem hoje fica <b>guardada</b> e volta se você desligar.'
: 'Desligando, as etapas com subetapas voltam à duração que tinham <b>antes de ligar</b> (a guardada — se ninguém editou a etapa depois) ou, sem ela, à estimada pelo agente; as subetapas continuam desenhadas dentro delas.') + '</p>';
Fa += '<table class="tbl" style="margin-bottom:10px"><tbody>' +
'<tr><td>Hoje</td><td class="num"><b>' + Aa.totalDias + ' dias úteis</b></td><td>término ' + x(Aa.dataFim) + '</td></tr>' +
'<tr><td>' + (za ? 'Pelas subetapas' : 'Sem o modo executivo') + '</td><td class="num"><b>' + Ba.totalDias + ' dias úteis</b></td><td>término ' + x(Ba.dataFim) + '</td></tr>' +
'</tbody></table>';
Fa += '<p style="margin:0 0 8px;font-size:13px">' + (Ca === 0 ? 'O prazo total não muda.' : 'O prazo ' + (Ca > 0 ? 'aumenta' : 'diminui') + ' <b>' + Math.abs(Ca) + ' dia(s) útil(eis)</b>.') + '</p>';
if (za && xa.arredondamento > 0 && xa.semPiso)
Fa += '<p style="margin:0 0 8px;font-size:12.5px">Desses ' + Ba.totalDias + ' dias, <b>' + xa.arredondamento + '</b> vêm só do arredondamento — cada subetapa dura no mínimo 1 dia inteiro; sem ele a rede daria ' + xa.semPiso.totalDias + ' dias úteis. Não é a obra que ficou mais lenta.</p>';
var Ga = d(xa.etapas);
if (Ga.length) {
Fa += '<div style="font-size:12.5px"><b>Etapas que mudam:</b><ul class="cx-lista">';
Ga.slice(0, 8).forEach(function (Ia) { Fa += '<li>' + o(ya[Ia.etapaId] || "etapa") + ': ' + Ia.antes + ' → ' + Ia.depois + ' dia(s)</li>'; });
if (Ga.length > 8) Fa += '<li>e mais ' + (Ga.length - 8) + '</li>';
Fa += '</ul></div>';
}
d(xa.avisos).forEach(function (Ia) {
Fa += '<div class="cx-aviso">' + o(ya[Ia.etapaId] || "Etapa") + ' tinha a duração <b>' + Ia.digitado + ' dia(s)</b> ' + Ea(Ia.agente) + ' e passa a durar o vão das subetapas: <b>' + Ia.vao + ' dia(s)</b>. Os ' + Ia.digitado + ' dia(s) ficam guardados e voltam se o modo for desligado.</div>';
});
d(xa.restauradas).forEach(function (Ia) {
Fa += '<div class="cx-aviso">' + o(ya[Ia.etapaId] || "Etapa") + ' volta a ' + (Ia.dur != null ? '<b>' + Ia.dur + ' dia(s)</b> ' + Ea(Ia.agente) : 'a duração de antes') + ' — o valor de antes de ligar o modo executivo.</div>';
});
if (d(xa.semVao).length) Fa += '<div class="muted" style="font-size:12px">' + xa.semVao.length + ' etapa(s) só com subetapas marco: a duração delas não vem das subetapas.</div>';
var Ha = xa.prazoTexto;
if (Ha && Ha.msg && (Ha.difere || Ha.ambiguo))
Fa += '<div class="cx-aviso">' + o(Ha.msg) + ' O texto da proposta <b>não</b> é alterado — ajuste o campo “Prazo de execução” dos dados comerciais do orçamento.</div>';
Fa += '<p class="muted" style="font-size:12px;margin:8px 0 0">Nada é gravado até você confirmar.</p>';
return Fa;
},
registrarSub: function (xa) {
if (!xa || typeof xa !== "object" || typeof xa.id !== "string" || !xa.id) return false;
for (var ya = 0; ya < P.length; ya++) if (P[ya].id === xa.id) return false;
var za = { id: xa.id, nome: String(xa.nome == null ? xa.id : xa.nome), depoisDe: xa.depoisDe == null ? null : String(xa.depoisDe),
quando: typeof xa.quando === "function" ? xa.quando : null, render: typeof xa.render === "function" ? xa.render : null };
for (ya = 0; ya < ja.length; ya++) if (ja[ya].id === xa.id) { ja[ya] = za; return true; }
ja.push(za);
return true;
},
subsRegistradas: function () { return ja.map(function (xa) { return { id: xa.id, nome: xa.nome, depoisDe: xa.depoisDe }; }); },
registrarPrazo: function (xa) {
if (!xa || typeof xa !== "object" || typeof xa.id !== "string" || !xa.id || typeof xa.html !== "function") return false;
var ya = { id: xa.id, ordem: isFinite(Number(xa.ordem)) ? Number(xa.ordem) : 0, quando: typeof xa.quando === "function" ? xa.quando : null, html: xa.html }, za;
for (za = 0; za < ka.length; za++) if (ka[za].id === xa.id) { ka.splice(za, 1); break; }
ka.push(ya);
ka.sort(function (Aa, Ba) { return (Aa.ordem - Ba.ordem) || (Aa.id < Ba.id ? -1 : (Aa.id > Ba.id ? 1 : 0)); });
return true;
},
_prazoRegistrados: function (xa, ya) {
if (!ka.length) return "";
var za = "";
ka.forEach(function (Aa) {
try {
if (Aa.quando && !Aa.quando(xa, ya)) return;
var Ba = Aa.html(xa, ya);
if (Ba != null) za += String(Ba);
} catch (Ca) { }
});
return za;
},
_desregistrar: function (xa, ya) {
var za = xa === "sub" ? ja : (xa === "prazo" ? ka : null), Aa;
if (!za) return false;
for (Aa = 0; Aa < za.length; Aa++) if (za[Aa].id === ya) { za.splice(Aa, 1); return true; }
return false;
},
_regBases: 1,
_BASE_ESTADO: { contratual: "CONTRATUAL", aprovada: "APROVADA PELO CONTRATANTE", interna: "INTERNA (sem aprovação)", anulada: "APROVAÇÃO ANULADA" },
basesPainel: function (xa) {
xa = xa || {};
var ya = this, za = '<div class="cxb" data-cx-bases="' + o(xa.obra && xa.obra.id || "") + '">';
if (xa.erro) return za + '<div class="cx-aviso">' + o(xa.erro) + '</div></div>';
var Aa = xa.obra || {}, Ba = String(Aa.id == null ? "" : Aa.id), Ca = d(xa.bases);
za += '<div class="cxb-topo"><div class="cxb-tit">Linhas de base da obra <b>' + o(C(Aa.nome || "sem nome", 60)) + '</b>' +
'<span class="muted"> · ' + Ca.length + ' versão(ões)' + (xa.contratual ? ' · contratual v' + o(xa.contratual.versao) : ' · sem contratual marcada') + '</span></div>';
za += '<div class="cxb-acoes">';
if (xa.podeEditar && xa.podeCongelar) {
za += '<button class="btn sm ' + (Ca.length ? '' : 'primary') + '" data-acao="crono-congelar" data-obra="' + o(Ba) + '"' + (Ca.length ? ' data-reprogramar="1"' : '') + '>' +
(Ca.length ? 'Reprogramar (nova base)' : 'Congelar linha de base') + '</button>';
}
if (xa.admin && xa.contratual && Ca.length > 1) za += '<button class="btn sm ghost" data-acao="crono-bases-trocar" data-obra="' + o(Ba) + '" title="Só o administrador: troca qual versão é a contratual, com motivo e confirmação digitada. A marca antiga fica no histórico.">Trocar a contratual</button>';
if (xa.admin && xa.obraConcluida && xa.temSelo) za += '<button class="btn sm acao-forte" data-acao="crono-bases-encerrar" data-obra="' + o(Ba) + '" title="Obra concluída: gera o resumo e o pacote de conferência e libera o espaço do detalhe por serviço das linhas de base desta obra (a contratual inclusive).">Encerrar planejamento</button>';
za += '</div></div>';
if (xa.recursosDesligados) za += '<div class="cx-aviso">' + o(xa.recursosDesligados) + '</div>';
if (xa.seloNaoChegou) za += '<div class="cx-aviso">' + o(xa.seloNaoChegou + " versão(ões) desta obra estão resumidas aqui e o selo delas ainda não chegou a este aparelho — sincronize para ver as subetapas.") + '</div>';
if (!Ca.length) {
return za + '<p class="cxb-vazio">Esta obra ainda não tem linha de base. ' + (xa.podeEditar ? 'Use <b>Congelar linha de base</b>: a v1 nasce como a contratual.' : 'Quem planeja a obra congela a primeira.') + '</p>' + ya._basesRodape(xa) + '</div>';
}
za += ya._basesCartoes(xa);
za += ya._basesBarra(xa);
var Da = xa.comp;
if (!Da) za += '<p class="cxb-vazio">' + (Ca.length < 2 ? 'Com uma versão só, a comparação é com o <b>plano atual</b> — escolha acima.' : 'Escolha as duas versões acima.') + '</p>';
else if (!Da.ok) za += '<div class="cx-aviso">' + o(Da.erro) + '</div>';
else {
za += ya._basesResumo(Da, xa);
if (xa.r) za += '<div class="cxb-sec"><b>Gantt comparativo</b> <span class="muted">— faixa de cima: ' + o(Da.cab.rotA) + ' · faixa de baixo: ' + o(Da.cab.rotB) +
' · barra: plano atual · faixa escura: executado · linha laranja: data de corte</span></div>' + ya.ganttComparar(xa.r, Da, { realizado: xa.real, corte: xa.corte });
za += ya._basesTabela(Da, xa);
var Ea = d(Da.avisos);
if (Ea.length) za += '<div class="cxb-sec"><b>O que não entrou na comparação</b></div><ul class="cx-lista cxb-fora">' + Ea.map(function (Fa) { return '<li>' + o(Fa.msg) + '</li>'; }).join("") + '</ul>';
za += '<p class="muted cxb-rodape">' + d(Da.rodape).map(o).join(" ") + '</p>';
}
return za + ya._basesRodape(xa) + '</div>';
},
_basesCartoes: function (xa) {
var ya = this, za = xa.obra || {}, Aa = o(za.id == null ? "" : za.id), Ba = '<div class="cxb-versoes" role="list">';
d(xa.bases).forEach(function (Ca) {
var Da = Ca.estado || "interna", Ea = Ca.id === xa.ativaId;
var Fa = "cxb-card cxb-" + Da + (Ea ? " cxb-ativa" : "") + (Ca.gemea ? " cxb-gemea" : "");
Ba += '<div class="' + Fa + '" role="listitem" data-base="' + o(Ca.id) + '">';
Ba += '<div class="cxb-card-cab"><b>v' + o(Ca.versao) + '</b> <span class="cxb-est">' + o(ya._BASE_ESTADO[Da] || Da) + '</span>' + (Ea ? ' <span class="cxb-selo-ativa" title="É contra ela que o previsto × realizado e o IDP comparam.">ATIVA</span>' : '') + '</div>';
if (Ca.gemea) Ba += '<div class="cxb-aviso-linha">' + o(Ca.gemea) + '</div>';
Ba += '<div class="cxb-card-l">congelada ' + o(D(Ca.criadaEm)) + (Ca.por ? ' por ' + o(C(Ca.por, 40)) : '') + '</div>';
Ba += '<div class="cxb-card-l" title="Término = último dia trabalhado, como no MS Project. O recado do congelamento e o histórico mostram o dia útil seguinte a ele.">' + o(Ca.totalDias) + ' dias úteis · ' + o(D(Ca.inicio)) + ' → ' + o(D(Ca.termino)) + ' (último dia)</div>';
if (Ca.motivo) Ba += '<div class="cxb-card-l muted" title="' + o(Ca.motivo) + '">motivo: ' + o(C(Ca.motivo, 70)) + '</div>';
if (Ca.aprovacao) Ba += '<div class="cxb-card-l">aprovada por ' + o(C(Ca.aprovacao.por, 40)) + ' em ' + o(D(Ca.aprovacao.em)) + (Ca.aprovacao.documento ? ' · ' + o(C(Ca.aprovacao.documento, 40)) : '') + '</div>';
if (Ca.anulada) Ba += '<div class="cxb-card-l muted">' + o(Ca.anulada) + '</div>';
Ba += '<div class="cxb-card-l cxb-selo-txt">' + o(Ca.seloTexto || "") + '</div>';
Ba += '<div class="cxb-card-bt">' +
'<button class="btn sm ghost' + (xa.escolha && xa.escolha.a === Ca.id ? ' on' : '') + '" data-acao="crono-bases-comp" data-lado="a" data-obra="' + Aa + '" data-base="' + o(Ca.id) + '" aria-pressed="' + (xa.escolha && xa.escolha.a === Ca.id ? 'true' : 'false') + '">Comparar como A</button>' +
'<button class="btn sm ghost' + (xa.escolha && xa.escolha.b === Ca.id ? ' on' : '') + '" data-acao="crono-bases-comp" data-lado="b" data-obra="' + Aa + '" data-base="' + o(Ca.id) + '" aria-pressed="' + (xa.escolha && xa.escolha.b === Ca.id ? 'true' : 'false') + '">Comparar como B</button>';
if (xa.podeEditar && (Da === "interna" || Da === "anulada")) Ba += '<button class="btn sm" data-acao="crono-bases-aprovar" data-obra="' + Aa + '" data-base="' + o(Ca.id) + '">Registrar aprovação</button>';
if (xa.admin && Ca.aprovacaoId) Ba += '<button class="btn sm ghost" data-acao="crono-bases-anular" data-obra="' + Aa + '" data-base="' + o(Ca.id) + '" data-evento="' + o(Ca.aprovacaoId) + '">Anular aprovação</button>';
if (xa.admin && !xa.contratual) Ba += '<button class="btn sm ghost" data-acao="crono-bases-marcar" data-obra="' + Aa + '" data-base="' + o(Ca.id) + '">Marcar como contratual</button>';
Ba += '</div></div>';
});
return Ba + '</div>';
},
_basesBarra: function (xa) {
var ya = xa.escolha || {}, za = xa.obra || {}, Aa = o(za.id == null ? "" : za.id);
function Ba(Ea, Fa) {
return d(Ea).map(function (Ga) { return '<option value="' + o(Ga.id) + '"' + (Ga.id === Fa ? ' selected' : '') + '>' + o(Ga.rotulo) + '</option>'; }).join("");
}
function Ca(Ea, Fa, Ga) {
return '<span class="cx-seg" role="group">' + Ga.map(function (Ha) {
var Ia = Ha[0] === Fa;
return '<button class="' + (Ia ? 'on' : '') + '" data-acao="crono-bases-' + Ea + '" data-obra="' + Aa + '" data-valor="' + Ha[0] + '" aria-pressed="' + (Ia ? 'true' : 'false') + '">' + o(Ha[1]) + '</button>';
}).join("") + '</span>';
}
var Da = '<div class="cxb-barra">';
Da += '<label>Comparar <select data-acao="crono-bases-a" data-obra="' + Aa + '" aria-label="Linha de base A">' + Ba(xa.opcoesA, ya.a) + '</select></label>';
Da += '<label>com <select data-acao="crono-bases-b" data-obra="' + Aa + '" aria-label="Linha de base B">' + Ba(xa.opcoesB, ya.b) + '</select></label>';
Da += '<span class="muted">realizado até ' + o(D(xa.corte)) + '</span>';
Da += '<span class="cxb-grupo">Detalhe ' + Ca("det", ya.detalhe, [["etapa", "Etapa"], ["folha", "Subetapa"], ["servico", "Serviço"]]) + '</span>';
Da += '<span class="cxb-grupo">Mostrar ' + Ca("filtro", ya.filtro, [["tudo", "Tudo"], ["mudou", "Só o que mudou"], ["critico", "Caminho crítico da A"], ["atrasadas", "Atrasadas"]]) + '</span>';
Da += '<label class="cxb-busca">Buscar <input type="search" data-acao="crono-bases-busca" data-obra="' + Aa + '" value="' + o(ya.busca || "") + '" placeholder="nº ou nome"></label>';
return Da + '</div>';
},
_basesResumo: function (xa, ya) {
var za = xa.totais || {}, Aa = xa.cab.rotA, Ba = xa.cab.rotB;
function Ca(Ha) { return Ha == null ? "—" : (Ha > 0 ? "+" : (Ha < 0 ? "−" : "")) + Math.abs(Ha); }
function Da(Ha, Ia) { return '<div class="cxb-kpi"><div class="cxb-kpi-rot">' + o(Ha) + '</div><div class="cxb-kpi-v">' + Ia + '</div></div>'; }
var Ea = '<div class="cxb-resumo">';
var Fa = za.real ? (za.real.fim ? 'Realizado ' + o(D(za.real.fim)) : (za.real.fimProj ? 'Plano atual ' + o(D(za.real.fimProj)) + ' <span class="muted">(' + o(za.real.rotulo || "") + ')</span>' : '')) : '<span class="muted">sem diário publicado</span>';
Ea += Da("Término", o(Aa) + ' <b>' + o(D(za.A && za.A.fim)) + '</b> · ' + o(Ba) + ' <b>' + o(D(za.B && za.B.fim)) + '</b><br>Δ B−A: <b>' + Ca(za.difTermino && za.difTermino.dc) + ' dia(s) corrido(s)</b> (' + Ca(za.difTermino && za.difTermino.du) + ' útil(eis))<br>' + Fa +
(za.difRealA != null ? '<br>Δ realizado−A: ' + Ca(za.difRealA) + ' dia(s) corrido(s)' : ''));
Ea += Da("Prazo", o(Aa) + ' ' + o(za.A && za.A.du) + ' dias úteis · ' + o(Ba) + ' ' + o(za.B && za.B.du) + ' dias úteis');
Ea += Da("Tarefas", o(za.mudaram) + ' de ' + o(za.total) + ' mudaram de janela · ' + o(za.terminamDepois) + ' terminam depois na ' + o(Ba) + ' · ' + o(za.soB) + ' só na ' + o(Ba) + ' · ' + o(za.soA) + ' só na ' + o(Aa) +
(xa.omitidas ? '<br><span class="muted">' + o(xa.omitidas) + ' linha(s) fora do filtro</span>' : ''));
var Ga = za.critico && za.critico.maiorAtraso;
Ea += Da("Caminho crítico da " + Aa, o(za.critico ? za.critico.n : 0) + ' tarefa(s)' + (Ga && Ga.du > 0 ? '<br>maior atraso no fim: <b>+' + o(Ga.du) + ' dia(s) útil(eis)</b> (' + o(Ga.numero) + ' ' + o(C(Ga.nome, 36)) + ')' : '<br>nenhuma termina depois'));
if (za.cobertura) Ea += Da("Cobertura contratual", o(za.cobertura.texto));
return Ea + '</div>';
},
_basesTabela: function (xa, ya) {
var za = d(xa.linhas), Aa = xa.cab.rotA, Ba = xa.cab.rotB;
function Ca(Ea) { return Ea == null ? "—" : (Ea > 0 ? "+" : (Ea < 0 ? "−" : "")) + Math.abs(Ea); }
var Da = '<div class="cxb-sec"><b>Variações</b> <span class="muted">— ' + za.length + ' linha(s)</span></div>';
if (!za.length) return Da + '<p class="muted cxb-vazio">Nenhuma linha com este filtro.</p>';
Da += '<div class="cx-tabela cxb-tabela"><table class="tbl cxb-tab"><thead><tr><th>Nº</th><th>Etapa / subetapa / serviço</th>' +
'<th>' + o(Aa) + ' início</th><th>' + o(Aa) + ' término</th><th>' + o(Ba) + ' início</th><th>' + o(Ba) + ' término</th>' +
'<th class="num" title="dias corridos">Δ início</th><th class="num" title="dias corridos (dias úteis no calendário da ' + o(Aa) + ')">Δ término</th><th class="num" title="dias úteis">Δ duração</th>' +
'<th>Real início</th><th>Real término</th><th class="num" title="dias corridos do término da ' + o(Aa) + ' ao real (ou ao previsto pelo plano atual)">Δ real × ' + o(Aa) + '</th><th>Situação</th></tr></thead><tbody>';
za.forEach(function (Ea) {
var Fa = [];
if (Ea.presenca === "so-A") Fa.push("só na " + Aa + (Ea.opcional ? " (opcional fora da " + Ba + ")" : " (saiu do escopo)"));
if (Ea.presenca === "so-B") Fa.push("só na " + Ba + (Ea.opcional ? " (opcional incluída só na " + Ba + ")" : ""));
if (Ea.semServico) Fa.push("a " + (Ea.semServico === "B" ? Ba : Aa) + " não guarda serviço");
if (Ea.mudouDeEtapa) Fa.push("mudou de etapa");
if (Ea.mudouDeFolha) Fa.push("mudou de subetapa: " + (Ea.mudouDeFolha[0] || "?") + " → " + (Ea.mudouDeFolha[1] || "?"));
if (!Fa.length && Ea.presenca === "ambas") Fa.push(Ea.mudou ? (Ea.dFimDC > 0 ? "termina depois" : (Ea.dFimDC < 0 ? "termina antes" : "mudou")) : "igual");
if (Ea.atrasada) Fa.push("atrasada");
var Ga = Ea.R ? (Ea.R.fim ? o(D(Ea.R.fim)) : (Ea.R.fimProj ? '<span class="muted" title="' + o(Ea.R.rotulo || "") + '">em andamento — ' + o(D(Ea.R.fimProj)) + ' pelo plano atual</span>' : '<span class="muted">em andamento</span>')) : (Ea.tipo === "servico" ? '<span class="muted" title="O realizado por serviço aparece por subetapa no Previsto × Realizado.">—</span>' : '—');
Da += '<tr class="cxb-l-' + o(Ea.tipo) + (Ea.mudou ? ' cxb-mudou' : '') + '" data-no="' + o(Ea.id) + '"><td class="cx-n">' + o(Ea.numero) + '</td>' +
'<td class="cx-nome" title="' + o(Ea.nome) + '">' + (Ea.tipo === "etapa" ? '' : '<span class="cxb-rec' + (Ea.tipo === "servico" ? '2' : '') + '"></span>') + o(C(Ea.nome, 80)) + '</td>' +
'<td>' + (Ea.A ? o(D(Ea.A.ini)) : '—') + '</td><td>' + (Ea.A ? o(D(Ea.A.fim)) : '—') + '</td>' +
'<td>' + (Ea.B ? o(D(Ea.B.ini)) : '—') + '</td><td>' + (Ea.B ? o(D(Ea.B.fim)) : '—') + '</td>' +
'<td class="num">' + Ca(Ea.dIniDC) + '</td><td class="num">' + Ca(Ea.dFimDC) + (Ea.dFimDU != null && Ea.dFimDU !== Ea.dFimDC ? ' <span class="muted">(' + Ca(Ea.dFimDU) + ' út.)</span>' : '') + '</td>' +
'<td class="num">' + Ca(Ea.dDurDU) + '</td>' +
'<td>' + (Ea.R && Ea.R.ini ? o(D(Ea.R.ini)) : '—') + '</td><td>' + Ga + '</td>' +
'<td class="num">' + Ca(Ea.dRealA) + '</td><td>' + o(Fa.join(" · ")) + '</td></tr>';
});
return Da + '</tbody></table></div>';
},
_basesRodape: function (xa) {
var ya = xa.ocupacao || {}, za = '';
function Aa(Ba) { return Ba == null ? "?" : A(Ba / 1024, 0); }
if (ya.crono || ya.selo) {
za += '<p class="muted cxb-rodape">A contratual nunca é resumida nem perde o detalhe para caber na nuvem. Espaço: planejamento das obras ' + o(Aa(ya.crono && ya.crono.bytes)) + ' de 900 KB' +
' · linhas de base seladas ' + o(Aa(ya.selo && ya.selo.bytes)) + ' de 900 KB' + (ya.selo && ya.selo.comServico != null ? ' (' + o(ya.selo.comServico) + ' com detalhe por serviço)' : '') + '.</p>';
}
if (xa.orfaos && xa.orfaos.n) {
za += '<div class="cx-aviso">' + o(xa.orfaos.n + " registro(s) de linha de base selada de obra(s) que não existem mais neste aparelho ocupam " + Aa(xa.orfaos.bytes) + " KB. Nada é apagado sozinho.") +
(xa.admin ? ' <button class="btn sm" data-acao="crono-bases-orfaos" data-obra="' + o(xa.obra && xa.obra.id || "") + '">Ver e decidir</button>' : ' <span class="muted">O administrador da conta decide o que fazer com eles.</span>') + '</div>';
}
return za;
},
ganttComparar: function (xa, ya, za) {
za = za || {};
var Aa = f(), Ba = i("CronoComp", "./cronocomp.js");
if (!xa || !d(xa.etapas).length || !ya || !ya.ok || !Aa || !Ba) return "";
var Ca = Ba.janelas(ya), Da = null;
try { Da = Aa.calendario(xa); } catch (Qa) { Da = null; }
if (!Da) return "";
var Ea = Math.ceil((xa.totalDias || 1) * 4) + 400, Fa = xa.totalDias || 1;
function Ga(Qa) {
var Ra = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(Qa || ""));
if (!Ra) return null;
var Sa = Da.indice(new Date(+Ra[1], +Ra[2] - 1, +Ra[3]).getTime(), Ea);
return Sa < 0 ? 0 : Sa;
}
function Ha(Qa) {
var Ra = {}, Sa;
for (Sa in Qa) if (b(Qa, Sa)) {
var Ta = Ga(Qa[Sa].ini), Ua = Ga(Qa[Sa].fim);
if (Ta == null || Ua == null) continue;
var Va = Qa[Sa].marco ? Ta : Math.max(Ta, Ua) + 1;
Ra[Sa] = { i: Ta, f: Va, marco: !!Qa[Sa].marco, ini: Qa[Sa].ini, fim: Qa[Sa].fim };
if (Va > Fa) Fa = Va;
}
return Ra;
}
var Ia = Ha(Ca.A), Ja = Ha(Ca.B);
var Ka = xa;
if (Fa > (xa.totalDias || 0)) { Ka = {}; var La; for (La in xa) if (b(xa, La)) Ka[La] = xa[La]; Ka.totalDias = Fa; }
var Ma = ya.cab.rotA, Na = ya.cab.rotB;
function Oa(Qa) {
var Ra = "";
Qa.L.forEach(function (Sa, Ta) {
if (Ta < Qa.lin0 || Ta > Qa.lin1) return;
var Ua = Sa.no ? Sa.no.id : Sa.et.id, Va = Qa.yRow(Ta);
[["A", Ia, Va + 1, "gantt-base-a", "#334155", Ma], ["B", Ja, Va + Qa.rowH - 4, "gantt-base-b", "#0d6ebd", Na]].forEach(function (Wa) {
var Xa = Wa[1][Ua];
if (!Xa) return;
var Ya = '<title>' + o(Wa[5] + ": " + D(Xa.ini) + (Xa.marco ? " (marco)" : " → " + D(Xa.fim))) + '</title>';
if (Xa.marco) {
var Za = Qa.X(Xa.i), _a = Wa[2] + 1.5;
Ra += '<polygon class="' + Wa[3] + ' gantt-base-marco" points="' + z(Za) + ',' + z(_a - 3.5) + ' ' + z(Za + 3.5) + ',' + z(_a) + ' ' + z(Za) + ',' + z(_a + 3.5) + ' ' + z(Za - 3.5) + ',' + z(_a) + '" fill="#fff" stroke="' + Wa[4] + '" stroke-width="1.2">' + Ya + '</polygon>';
} else {
Ra += '<rect class="' + Wa[3] + '" x="' + z(Qa.X(Xa.i)) + '" y="' + z(Wa[2]) + '" width="' + z(Math.max(2, (Xa.f - Xa.i) * Qa.pxDia)) + '" height="3" fill="' + Wa[4] + '">' + Ya + '</rect>';
}
});
});
return Ra;
}
var Pa = ya.detalhe === "etapa" ? "etapa" : (ya.detalhe === "servico" ? "servico" : "subetapa");
return '<div class="cxb-gantt">' + this.gantt(Ka, { detalhe: Pa, camadas: { depois: Oa }, realizado: za.realizado || null, hoje: za.corte || null, rotHoje: "data de corte" }) +
'<div class="cx-leg cxb-leg"><span><i class="cxb-leg-a"></i>faixa de cima: ' + o(Ma) + '</span><span><i class="cxb-leg-b"></i>faixa de baixo: ' + o(Na) + '</span>' +
'<span>barra: plano atual</span><span>faixa escura: executado</span><span>linha laranja: data de corte</span></div></div>';
},
_basesQuando: function (xa) {
var ya = xa && xa.obra, za = ya && ya.alvo;
if (!(ya && ya.podeGestao && za && za.obra && za.nivel === 0)) return false;
var Aa = f();
try { if (Aa && typeof Aa.recursos === "function" && Aa.recursos().bases === false) return false; } catch (Ba) {}
return true;
},
_basesRender: function (xa, ya) {
var za = e("App"), Aa = xa && xa.obra && xa.obra.alvo && xa.obra.alvo.obra;
var Ba = null;
try { Ba = (za && typeof za._cronoBasesDados === "function" && Aa) ? za._cronoBasesDados(Aa.id, ya) : null; } catch (Ca) { Ba = { erro: "Não consegui montar as linhas de base desta obra (" + String((Ca && Ca.message) || Ca) + ") — a sub-aba Cronograma continua valendo." }; }
if (!Ba) Ba = { erro: "As linhas de base desta obra não puderam ser lidas agora — recarregue o app." };
return this.basesPainel(Ba);
},
_regBasesSub: (function () {
ja.push({ id: "bases", nome: "Linhas de base", depoisDe: "real",
quando: function (xa, ya) { return wa._basesQuando(xa, ya); },
render: function (xa, ya) { return wa._basesRender(xa, ya); } });
return 1;
})(),
_regUso: 1,
estadoUso: function (xa, ya) {
function za(Ea) { return (xa && ya && xa[Ea] && typeof xa[Ea] === "object" && b(xa[Ea], ya)) ? xa[Ea][ya] : null; }
var Aa = za("_cronoBusca") || {}, Ba = za("_cronoFiltro") || {};
var Ca = f(), Da = (Ca && typeof Ca.recursos === "function") ? Ca.recursos() : {};
return {
chave: ya ? String(ya) : "",
busca: { texto: String(Aa.texto == null ? "" : Aa.texto), idx: Math.max(0, Math.floor(Number(Aa.idx) || 0)), soAchados: Aa.soAchados === true },
filtro: { critico: Ba.critico === true, atrasadas: Ba.atrasadas === true, naoConcluidas: Ba.naoConcluidas === true,
periodo: (Ba.periodo === "semana" || Ba.periodo === "2semanas") ? Ba.periodo : "tudo", marcos: Ba.marcos === true, fixadas: Ba.fixadas === true,
categorias: d(Ba.categorias).slice(), extras: (Ba.extras === "so" || Ba.extras === "esconder") ? Ba.extras : null,
soAchados: Aa.soAchados === true, fixos: (Ba.fixos && typeof Ba.fixos === "object" && !c(Ba.fixos)) ? Ba.fixos : {} },
pilha: za("_cronoPilha"),
filtroAberto: !!(xa && xa._cronoFiltroAberto === ya && ya),
atual: null,
ligado: { filtro: Da.filtro !== false, pilha: Da.pilha !== false, historico: Da.historico !== false }
};
},
_filtroMemo: null,
filtroDoRender: function (xa, ya, za, Aa) {
var Ba = i("CronoFiltro", "./cronofiltro.js");
var Ca = za && za.uso;
if (!Ba || !Ca || !ya) return null;
var Da = this.detalheEfetivo(ya, za.detalhe), Ea = za.abertas || {};
var Fa = (xa && xa._rtok != null) ? xa._rtok : null;
var Ga = [Fa, Ca.chave, Da, JSON.stringify(Ea), Ba.chave(Ca.filtro, Ca.busca)].join("#");
var Ha = this._filtroMemo;
if (Fa != null && Ha && Ha.ch === Ga) return Ha.v;
var Ia = this.linhas(ya, { detalhe: Da, abertas: Ea });
var Ja = this.linhas(ya, { detalhe: Da, abertas: {} });
var Ka = Ca.busca.texto ? Ba.buscar(ya, Ca.busca.texto, Ja, { detalhe: Da }) : null;
var La = null, Ma = null, Na = Aa && Aa.painel;
if (Na && (Na.estado === "ok" || Na.estado === "sem-diarios")) {
La = {}; Ma = {};
d(Na.nos).forEach(function (Qa) { if (Qa && Qa.id != null) { La[String(Qa.id)] = Qa.situacao || ""; if (Qa.realPct != null) Ma[String(Qa.id)] = Qa.realPct; } });
}
var Oa = Ba.resolver(ya, Ca.filtro, { L: Ia, detalhe: Da, hoje: Ca.hojeData || new Date(), situacao: La, real: Ma,
restricoes: (Ca.restricoes && typeof Ca.restricoes === "object") ? Ca.restricoes : null, busca: Ka });
var Pa = { chave: Ca.chave, det: Da, res: Oa, busca: Ka, manter: Oa.ativo ? Oa.manter : null,
contexto: Oa.contexto || {}, fora: Oa.fora || {}, comSituacao: !!La };
if (Fa != null) this._filtroMemo = { ch: Ga, v: Pa };
return Pa;
},
camadaUso: function (xa) {
var ya = xa && xa.uso;
if (!ya || (!ya.achados && !ya.contexto && !ya.fora)) return null;
return {
antes: function (za) {
var Aa = "", Ba;
for (Ba = za.lin0; Ba <= za.lin1; Ba++) {
var Ca = za.L[Ba]; if (!Ca) continue;
var Da = Ca.no || Ca.et, Ea = String(Da && Da.id), Fa = za.yRow(Ba);
if (ya.contexto && b(ya.contexto, Ea)) Aa += '<rect class="gx-uso-ctx" x="0" y="' + z(Fa) + '" width="' + z(za.W) + '" height="' + z(za.rowH) + '" fill="#e2e8f0" fill-opacity="0.55"/>';
if (ya.fora && b(ya.fora, Ea)) Aa += '<rect class="gx-uso-fora" x="0.5" y="' + z(Fa + 0.5) + '" width="' + z(za.W - 1) + '" height="' + z(za.rowH - 1) + '" fill="none" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"><title>fora do filtro depois da edição — [Reaplicar filtro] na faixa acima</title></rect>';
if (ya.achados && b(ya.achados, Ea)) {
var Ga = ya.atual != null && String(ya.atual) === Ea;
Aa += '<rect class="gx-achado' + (Ga ? ' gx-atual' : '') + '" x="1" y="' + z(Fa + 1) + '" width="' + z(za.W - 2) + '" height="' + z(za.rowH - 2) + '" rx="3" fill="#fde68a" fill-opacity="' + (Ga ? '0.85' : '0.45') +
'" stroke="' + (Ga ? '#92400e' : '#b45309') + '" stroke-width="2"/>';
}
}
return Aa;
}
};
},
ganttBarraUso: function (xa, ya, za) {
if (!xa) return "";
za = za || {};
var Aa = i("CronoPilha", "./cronopilha.js"), Ba = '<div class="gx-uso" data-gx-uso="1">';
if (xa.ligado.filtro) {
var Ca = i("CronoFiltro", "./cronofiltro.js"), Da = xa.busca, Ea = za.fu && za.fu.busca;
var Fa = (Ca && Ea) ? Ca.navegaveis(Ea, za.fu.manter) : { ids: [], fora: 0 }, Ga = Fa.ids.length;
var Ha = Ca ? Ca.textoContador(Da.texto, Da.idx, Fa) : "";
Ba += '<span class="gx-uso-busca" role="search">' +
'<input type="search" class="gx-uso-in" data-crono-busca="1" data-rel-livre="1" autocomplete="off" spellcheck="false" value="' + o(Da.texto) +
'" placeholder="Buscar no cronograma (nº, código ou nome) — Ctrl+F" aria-label="Buscar no cronograma por nº, código ou nome (Ctrl+F com o foco no Gantt)" title="Enter ou F3: próximo · Shift+Enter: anterior · Esc: limpar">' +
'<span class="gx-uso-cont" data-gx-busca-cont="1" aria-live="polite">' + o(Ha) + '</span>' +
'<button type="button" class="gx-zb" data-acao="crono-busca-ant" aria-label="Achado anterior" title="Achado anterior (Shift+Enter)"' + (Ga > 1 ? '' : ' disabled') + '>‹</button>' +
'<button type="button" class="gx-zb" data-acao="crono-busca-prox" aria-label="Próximo achado" title="Próximo achado (Enter ou F3)"' + (Ga > 1 ? '' : ' disabled') + '>›</button>' +
'<label class="gx-uso-so" title="Mostra só as linhas achadas (a mãe de cada uma aparece em cinza, para situar)"><input type="checkbox" data-acao="crono-busca-so"' + (Da.soAchados ? ' checked' : '') + '> Só os achados</label>' +
'</span>';
var Ia = za.fu && za.fu.res, Ja = 0, Ka = "";
d(Ia && Ia.rotulos).forEach(function (Sa) {
if (Sa.k === "soAchados") return;
Ja++;
Ka += '<button type="button" class="gx-uso-chip' + (Sa.indisponivel ? ' gx-uso-chip-ind' : '') + '" data-acao="crono-filtro-tirar" data-crit="' + o(Sa.k) + '" title="' +
o(Sa.indisponivel ? "Este critério não está valendo: " + ((Ia.indisponivel || {})[Sa.k] || "") + " Clique para tirar." : "Tirar este critério do filtro") + '">' + o(Sa.rot) + ' ×</button>';
});
Ba += '<span class="gx-uso-filtro"><button type="button" class="gx-uso-bt" data-acao="crono-filtro-abrir" aria-expanded="' + (xa.filtroAberto ? 'true' : 'false') + '" title="Filtrar as linhas do Gantt e da tabela (só nesta janela)">Filtrar ▾' + (Ja ? ' (' + Ja + ')' : '') + '</button>' + Ka +
(xa.filtroAberto ? this.filtroPainelHtml(xa, za.fu) : '') + '</span>';
}
Ba += '<span class="gx-uso-dir">';
if (xa.ligado.pilha && Aa) {
var La = xa.pilha, Ma = xa.atual;
var Na = Aa.impedimento(La, Ma, "desfazer"), Oa = Aa.impedimento(La, Ma, "refazer");
var Pa = Aa.tituloBotao(La, Ma, "desfazer"), Qa = Aa.tituloBotao(La, Ma, "refazer");
Ba += '<button type="button" class="gx-zb gx-uso-pilha" data-acao="crono-pilha-desfazer" aria-label="Desfazer" aria-disabled="' + (Na ? 'true' : 'false') + '" title="' + o(Pa) + '">↶</button>' +
'<button type="button" class="gx-zb gx-uso-pilha" data-acao="crono-pilha-refazer" aria-label="Refazer" aria-disabled="' + (Oa ? 'true' : 'false') + '" title="' + o(Qa) + '">↷</button>';
}
Ba += '<button type="button" class="gx-uso-bt" data-acao="crono-alt-abrir" title="Histórico de alterações deste cronograma: quem mudou o quê, quando e por onde (sincroniza entre aparelhos)">' + u("relogio") + ' Histórico</button>';
Ba += '</span></div>';
var Ra = za.fu && za.fu.busca ? (i("CronoFiltro", "./cronofiltro.js") || { recadoBusca: function () { return { texto: "" }; } }).recadoBusca(za.fu.busca, za.fu.det) : { texto: "" };
if (xa.ligado.filtro && Ra.texto) {
Ba += '<div class="gx-uso-recado" data-gx-busca-recado="1">' + o(Ra.texto) +
(Ra.porta ? ' <button type="button" class="gx-uso-link" data-acao="crono-busca-detalhe" data-det="' + o(Ra.porta) + '">Ver em ' + (Ra.porta === "servico" ? "Serviço" : "Subetapa") + '</button>' : '') + '</div>';
}
if (xa.ligado.filtro && za.fu && za.fu.res && za.fu.res.ativo) Ba += this.filtroFaixaHtml(za.fu, "gantt");
return Ba;
},
filtroPainelHtml: function (xa, ya) {
var za = xa.filtro, Aa = (ya && ya.res) || {}, Ba = Aa.contagem || {}, Ca = Aa.indisponivel || {};
var Da = i("CronoFiltro", "./cronofiltro.js");
function Ea(Ka, La, Ma) {
var Na = b(Ca, Ka) && (Ka === "atrasadas" || Ka === "naoConcluidas" || Ba[Ka] === 0 || Ka === "extras");
var Oa = Ba[Ka] == null ? "" : (Ba[Ka] + " linha" + (Ba[Ka] === 1 ? "" : "s"));
var Pa = Ka === "extras" ? !!za.extras : za[Ka] === true;
return '<label class="gx-fp-lin' + (Na && !Pa ? ' gx-fp-off' : '') + '"' + (Na ? ' title="' + o(Ca[Ka]) + '"' : '') + '><input type="checkbox" data-acao="crono-filtro-marcar" data-crit="' + Ka + '"' +
(Pa ? ' checked' : '') + (Na && !Pa ? ' disabled' : '') + '> <span>' + o(La) + '</span><span class="gx-fp-n">' + o(Na && !Pa ? Ca[Ka] : Oa) + '</span>' + (Ma || '') + '</label>';
}
var Fa = Da ? Da.janela(xa.hojeData || new Date(), "semana") : null, Ga = Da ? Da.janela(xa.hojeData || new Date(), "2semanas") : null;
function Ha(Ka, La) {
var Ma = Ka === "tudo" ? null : Ba["periodo:" + Ka];
return '<label class="gx-fp-lin"><input type="radio" name="gx-fp-per" data-acao="crono-filtro-periodo" data-per="' + Ka + '"' + (za.periodo === Ka ? ' checked' : '') + '> <span>' + o(La) + '</span>' +
'<span class="gx-fp-n">' + (Ma == null ? '' : o(Ma + " linha" + (Ma === 1 ? "" : "s"))) + '</span></label>';
}
var Ia = d(xa.categorias);
var Ja = '<div class="gx-fp" role="dialog" aria-label="Filtrar o cronograma" data-rel-livre="1">' +
'<div class="gx-fp-tit">Mostrar só</div>' +
Ea("critico", "Caminho crítico") +
Ea("atrasadas", "Atrasadas no previsto × realizado", ya && ya.comSituacao ? ' <span class="gx-fp-dica">(corte do último diário)</span>' : '') +
Ea("naoConcluidas", "Não concluídas") +
'<div class="gx-fp-tit">Período</div>' + Ha("tudo", "Toda a obra") + Ha("semana", "Esta semana" + (Fa ? " (" + Fa.rotulo + ")" : "")) +
Ha("2semanas", "Próximas 2 semanas" + (Ga ? " (" + Ga.rotulo + ")" : "")) +
Ea("marcos", "Marcos") + Ea("fixadas", "Com data fixada no Gantt");
if (!b(Ca, "extras")) {
Ja += '<div class="gx-fp-tit">Tarefas sem preço</div>' +
'<label class="gx-fp-lin"><input type="radio" name="gx-fp-ext" data-acao="crono-filtro-extras" data-ext=""' + (!za.extras ? ' checked' : '') + '> <span>Mostrar junto</span></label>' +
'<label class="gx-fp-lin"><input type="radio" name="gx-fp-ext" data-acao="crono-filtro-extras" data-ext="so"' + (za.extras === "so" ? ' checked' : '') + '> <span>Só tarefas sem preço</span><span class="gx-fp-n">' + o((Ba.extras || 0) + " linha" + (Ba.extras === 1 ? "" : "s")) + '</span></label>' +
'<label class="gx-fp-lin"><input type="radio" name="gx-fp-ext" data-acao="crono-filtro-extras" data-ext="esconder"' + (za.extras === "esconder" ? ' checked' : '') + '> <span>Esconder tarefas sem preço</span></label>';
}
if (Ia.length) {
Ja += '<div class="gx-fp-tit">Categoria</div><div class="gx-fp-cats">';
Ia.forEach(function (Ka) {
Ja += '<label class="gx-fp-lin"><input type="checkbox" data-acao="crono-filtro-cat" data-cat="' + o(Ka.id) + '"' + (za.categorias.indexOf(String(Ka.id)) > -1 ? ' checked' : '') + '> <span>' + o(Ka.nome) + '</span></label>';
});
Ja += '</div>';
}
return Ja + '<div class="gx-fp-acoes"><button type="button" class="gx-uso-bt" data-acao="crono-filtro-limpar">Limpar filtro</button>' +
'<button type="button" class="gx-uso-bt" data-acao="crono-filtro-fechar">Fechar</button></div></div>';
},
filtroFaixaHtml: function (xa, ya) {
var za = i("CronoFiltro", "./cronofiltro.js");
if (!za || !xa || !xa.res || !xa.res.ativo) return "";
var Aa = ya === "gantt" ? "O histograma e os painéis abaixo somam a obra inteira; o PDF e os documentos saem inteiros." : "";
var Ba = Object.keys(xa.res.fora || {}).length > 0;
return '<div class="gx-faixa-filtro" data-gx-faixa="' + o(ya || "") + '" role="status"><span>⚑ ' + o(za.textoFaixa(xa.res, Aa)) + '</span>' +
(Ba ? '<button type="button" class="gx-uso-bt" data-acao="crono-filtro-reaplicar">Reaplicar filtro</button>' : '') +
'<button type="button" class="gx-uso-bt" data-acao="crono-filtro-limpar">Limpar filtro</button></div>';
},
altHtml: function (xa) {
var ya = i("CronoAlt", "./cronoalt.js"), za = xa || {};
if (za.semLeitura) return '<div class="cx-aviso">' + o(za.semLeitura) + '</div>';
var Aa = d(za.eventos), Ba = d(za.lacunas), Ca = za.r, Da = za.nomes || {};
function Ea(Ja) {
var Ka = new Date(String(Ja || ""));
if (isNaN(Ka.getTime())) return "—";
return v(Ka.getDate()) + "/" + v(Ka.getMonth() + 1) + " " + v(Ka.getHours()) + ":" + v(Ka.getMinutes());
}
function Fa(Ja) {
if (!c(Ja) || Ja[0] == null || Ja[1] == null) return "—";
if (Ja[0] === Ja[1]) return A(Ja[1], 0) + " d.u. (sem mudança)";
return A(Ja[0], 0) + " → " + A(Ja[1], 0) + " d.u." + (Ja[2] ? " (entrega " + D(Ja[2]) + ")" : "");
}
function Ga(Ja) {
return '<tr class="cx-alt-lac"><td>⚠ entre ' + o(Ea(Ja.de)) + ' e ' + o(Ja.ate ? Ea(Ja.ate) : "agora") + '</td><td>—</td><td><b>Alteração sem registro.</b> ' +
o("Foi feita num aparelho com o app desatualizado (sem este histórico), em outra janela, por restauração de backup ou por um caminho que não registra. O histórico não sabe o que mudou nem quem mudou.") +
'</td><td>—</td><td>—</td></tr>';
}
var Ha = {};
Ba.forEach(function (Ja) { if (Ja.depoisDe) (Ha[Ja.depoisDe] = Ha[Ja.depoisDe] || []).push(Ja); });
if (!Aa.length) {
return '<p class="muted cx-alt-vazio">' + o("Nenhuma alteração registrada ainda. O histórico começa a ser gravado com a atualização que o trouxe — o que foi feito antes dela não aparece aqui.") + '</p>';
}
var Ia = (za.soLinha ? '<p class="cx-alt-so">Só esta linha (' + o(za.soLinha.n || za.soLinha.id) + ') · <button type="button" class="gx-uso-link" data-acao="crono-alt-tudo">ver tudo</button></p>' : '') +
'<div class="cx-tabela"><table class="tbl cx-alt"><thead><tr><th>Quando</th><th>Quem</th><th>O que mudou</th><th>Prazo da obra</th><th>Por onde</th></tr></thead><tbody>';
Aa.forEach(function (Ja) {
d(Ha[Ja.id]).forEach(function (Oa) { Ia += Ga(Oa); });
var Ka = d(Ja.m).map(function (Oa) {
var Pa = null;
if (ya && Oa.id && /^x_/.test(String(Oa.id))) {
var Qa = ya.numeroHoje(Ca, Oa.id);
if (Qa && Qa.excluida) Pa = "(excluída)";
else if (Qa && Qa.n && Qa.n !== Oa.n) Pa = "hoje " + Qa.n;
}
return '<li>' + o(ya ? ya.textoMudanca(Oa, Da, Pa) : String(Oa.c || "")) + '</li>';
}).join("");
if (Number(Ja.x) > 0) Ka += '<li class="muted">e mais ' + A(Number(Ja.x), 0) + ' alteraç' + (Number(Ja.x) === 1 ? 'ão' : 'ões') + ' nesta sessão</li>';
var La = (ya && ya.ORIGENS[Ja.o]) || String(Ja.o || "");
var Ma = "";
var Na = d(Ja.m).filter(function (Oa) { return Oa && Oa.id; })[0];
if (Na) Ma = ' · <button type="button" class="gx-uso-link" data-acao="crono-alt-ver" data-no="' + o(Na.id) + '">Ver linha</button>';
Ia += '<tr><td>' + o(Ea(Ja.atualizadoEm)) + '</td><td>' + o(Ja.por || "—") + '</td><td><div>' + o(Ja.r || "") + '</div>' + (Ka ? '<ul class="cx-lista cx-alt-m">' + Ka + '</ul>' : '') +
'</td><td>' + o(Fa(Ja.pz)) + '</td><td>' + o(La) + (Ja.ver ? ' <span class="muted">(' + o(Ja.ver) + ')</span>' : '') + Ma + '</td></tr>';
});
Ia += '</tbody></table></div>';
return Ia + '<p class="muted cx-alt-rodape">' + o("O histórico guarda as 60 últimas sessões de alteração deste cronograma (e até 800 na empresa) e viaja pela nuvem. Não guarda valores em R$. Para voltar uma alteração, use Desfazer (nesta janela) ou ajuste pela grade.") + '</p>';
},
_regGantt: 1,
CAMADAS_2A: [
["folgas", "Folga livre e folga negativa", "quanto a tarefa atrasa sem empurrar ninguém, e a folga negativa (a tracejada de sempre não muda)"],
["restricoes", "Datas e restrições", "os colchetes das datas fixadas e o ⧗ do piso escrito pelo app"],
["cal", "Calendários das frentes", "os dias em que a frente daquela linha não trabalha"],
["avanco", "Avanço lançado", "os três trechos da barra e a linha da data de corte"],
["rotulos", "Rótulos das ligações", "o tipo e a espera em cada seta (TT+2d)"],
["base", "Linha de base", "a barra do combinado atrás da barra de hoje"]
],
CAMADAS_PADRAO: { folgas: true, restricoes: true, cal: true, avanco: true, rotulos: true, base: true, apresentar: false },
camadasNorm: function (xa) {
var ya = (xa && typeof xa === "object" && !c(xa)) ? xa : {}, za = { escolhidas: {} }, Aa, Ba;
var Ca = ya.apresentar === true;
for (Aa = 0; Aa < this.CAMADAS_2A.length; Aa++) {
Ba = this.CAMADAS_2A[Aa][0];
var Da = b(ya, Ba) ? ya[Ba] !== false : this.CAMADAS_PADRAO[Ba];
za.escolhidas[Ba] = Da;
za[Ba] = Ca ? false : Da;
}
za.apresentar = Ca;
return za;
},
camadasBotao: function (xa) {
if (xa == null) return "";
var ya = this.camadasNorm(xa), za, Aa = 0;
for (za = 0; za < this.CAMADAS_2A.length; za++) if (ya.escolhidas[this.CAMADAS_2A[za][0]]) Aa++;
var Ba = ya.apresentar ? "Camadas: apresentar"
: (Aa < this.CAMADAS_2A.length ? "Camadas (" + Aa + " de " + this.CAMADAS_2A.length + ")" : "Camadas");
var Ca = ya.apresentar
? "Modo apresentar: folgas, datas, calendários, avanço, rótulos e linha de base estão ESCONDIDOS no desenho, e o chip de compatibilidade também. Os números da tabela e do papel não mudaram. Clique para escolher."
: "Escolha o que o Gantt desenha. Camada desligada some só do desenho — a tabela, os documentos e o cálculo não mudam.";
var Da = '<details class="cx-cam"><summary class="btn sm' + (ya.apresentar ? " cx-cam-ap" : "") + '" title="' + o(Ca) + '">' + o(Ba) + ' ▾</summary>' +
'<div class="cx-cam-caixa">';
for (za = 0; za < this.CAMADAS_2A.length; za++) {
var Ea = this.CAMADAS_2A[za][0];
Da += '<label class="cx-cam-lin" title="' + o(this.CAMADAS_2A[za][2]) + '">' +
'<input type="checkbox" data-acao="crono-camadas-uma" data-camada="' + o(Ea) + '"' + (ya.escolhidas[Ea] ? ' checked' : '') + (ya.apresentar ? ' disabled' : '') + '> ' +
o(this.CAMADAS_2A[za][1]) + '</label>';
}
Da += '<label class="cx-cam-lin cx-cam-ap-lin" title="' + o("Esconde todas as camadas de uma vez e o chip de compatibilidade — o desenho que o cliente vê numa apresentação. Fica lembrado neste aparelho.") + '">' +
'<input type="checkbox" data-acao="crono-camadas-apresentar" data-ligar="' + (ya.apresentar ? "0" : "1") + '"' + (ya.apresentar ? ' checked' : '') + '> Apresentar</label>' +
'<p class="cx-cam-nota">' + o("Camada desligada some do desenho. A tabela, o PDF e o cálculo do prazo não mudam.") + '</p>' +
'</div></details>';
return Da;
},
intercalarExtras: function (xa) {
var ya = d(xa && xa.extras);
if (!ya.length) return null;
var za = this;
return function (Aa) {
var Ba = {}, Ca = [], Da, Ea;
for (Da = 0; Da < ya.length; Da++) {
var Fa = { tipo: "extra", i: -1, et: null, no: za._linhaExtra(ya[Da]) };
Ea = (ya[Da] && ya[Da].apos != null) ? String(ya[Da].apos) : "";
if (Ea) { if (!b(Ba, Ea)) Ba[Ea] = []; Ba[Ea].push(Fa); }
else Ca.push(Fa);
}
var Ga = [], Ha = null;
for (Da = 0; Da < Aa.length; Da++) {
var Ia = Aa[Da];
if (Ia && Ia.tipo === "etapa") {
if (Ha) { Ga = Ga.concat(Ha); Ha = null; }
var Ja = Ia.et ? Ia.et.id : (Ia.no ? Ia.no.id : null);
if (Ja != null && b(Ba, String(Ja))) { Ha = Ba[String(Ja)]; delete Ba[String(Ja)]; }
}
Ga.push(Ia);
}
if (Ha) Ga = Ga.concat(Ha);
for (Ea in Ba) if (b(Ba, Ea)) Ga = Ga.concat(Ba[Ea]);
return Ga.concat(Ca);
};
},
_linhaExtra: function (xa) {
var ya = {}, za;
for (za in xa) if (b(xa, za)) ya[za] = xa[za];
ya.tipo = "extra";
return ya;
},
barraDoPlanejador: function (xa, ya) {
var za = this.camadasNorm(ya), Aa = this;
var Ba = d(xa && xa.extras).length > 0, Ca = !!(xa && xa.avanco);
if (!Ba && !(Ca && za.avanco)) return null;
return function (Da, Ea) {
if (Da && Da.tipo === "extra") return Aa._barraExtra(xa, Da, Ea, za);
if (za.avanco && Da && Da.avanco && Da.avanco.estado !== "nao-iniciada") return Aa._barraAvanco(xa, Da, Ea, za);
return null;
};
},
RESP_T: { cliente: "o contratante", construtora: "a construtora", terceiro: "um terceiro" },
_barraExtra: function (xa, ya, za, Aa) {
var Ba = za.x, Ca = za.w, Da = za.y0, Ea = za.geo.rowH, Fa = ya.critico ? U : _;
var Ga = this.RESP_T[String(ya.resp || "")] || "a construtora";
var Ha = String(ya.numero || "T") + " " + String(ya.nome || "") + " — tarefa sem preço, " + Ga +
(ya.marco ? " · MARCO (sem duração) · " + x(ya.dataInicio)
: " · " + ya.duracao + " dia(s) útil(eis) · " + x(ya.dataInicio) + " → " + x(ya.dataFim)) +
(Aa.folgas ? (ya.critico ? " · CRÍTICA (sem folga)" : " · folga de " + (ya.folga || 0) + " dia(s)") : "") +
(ya.depoisDaEntrega ? " · termina DEPOIS da entrega da obra" : "") +
(ya.proposta ? " · aparece na proposta" : " · não aparece na proposta");
if (ya.marco) {
var Ia = Da + Ea / 2, Ja = 7;
return '<polygon class="cx-t-marco' + (ya.critico ? ' gantt-critica' : '') + '" points="' + z(Ba) + ',' + z(Ia - Ja) + ' ' + z(Ba + Ja) + ',' + z(Ia) + ' ' + z(Ba) + ',' + z(Ia + Ja) + ' ' + z(Ba - Ja) + ',' + z(Ia) +
'" fill="#fff" stroke="' + Fa + '" stroke-width="1.6"><title>' + o(Ha) + '</title></polygon>';
}
var Ka = 13, La = Da + (Ea - Ka) / 2, Ma = "";
if (Aa.folgas && (ya.folga || 0) > 0) {
var Na = Math.max(2, Math.min(ya.folga, Math.max(0, za.geo.dias - ya.fim)) * za.geo.pxDia);
if (Na > 0) Ma += '<rect class="gantt-folga cx-t-folga" x="' + z(Ba + Ca) + '" y="' + z(La) + '" width="' + z(Na) + '" height="' + Ka + '" rx="3" fill="' + Fa + '" fill-opacity="0.10" stroke="' + Fa + '" stroke-opacity="0.45" stroke-dasharray="3,3"/>';
}
return Ma + '<rect class="cx-t-barra' + (ya.critico ? ' gantt-critica' : '') + '" x="' + z(Ba) + '" y="' + z(La) + '" width="' + z(Ca) + '" height="' + Ka +
'" rx="3" fill="#fff" stroke="' + Fa + '" stroke-width="1.6" stroke-dasharray="5,3"><title>' + o(Ha) + '</title></rect>' +
'<text x="' + z(Ba + 4) + '" y="' + z(La + Ka / 2 + 3) + '" font-size="8.5" font-weight="600" fill="' + Fa + '" pointer-events="none">T</text>';
},
AV_EST: { concluida: "concluída", andamento: "em andamento", empurrada: "empurrada pelo corte", "nao-iniciada": "não iniciada" },
AV_FONTE: { digitado: "digitado", diario: "aceito dos diários", medicao: "lançado pela medição" },
_barraAvanco: function (xa, ya, za, Aa) {
var Ba = ya.avanco, Ca = za.x, Da = za.w, Ea = za.y0, Fa = za.geo.rowH, Ga = za.geo.X;
var Ha = f(), Ia = ya.cor || ((Ha && Ha.cat ? Ha.cat(ya.categoria) : null) || {}).cor || V;
var Ja = za.ehEtapa ? 16 : 13, Ka = Ea + (Fa - Ja) / 2;
var La = Math.max(0, Math.min(100, $(Ba.pct, 0)));
var Ma = String(za.rot) + " — " + (this.AV_EST[Ba.estado] || Ba.estado) + " · " + A(La, 1) + "% (" + (this.AV_FONTE[Ba.fonte] || "digitado") + ")" +
(Ba.iniReal ? " · começou em " + D(Ba.iniReal) : "") + (Ba.fimReal ? " · terminou em " + D(Ba.fimReal) : "") +
(Ba.empurradoDias > 0 ? " · empurrada " + Ba.empurradoDias + " dia(s) útil(eis) pelo corte" : "") +
(Ba.foraSeq ? " · começou ANTES do que a rede deixava (fora de sequência)" : "") +
(Ba.naoAtualizado && Ba.em ? " · sem lançamento novo desde " + D(Ba.em) : "") +
" · " + x(ya.dataInicio) + " → " + x(ya.dataFim);
var Na = "";
if ($(Ba.empurradoDias, 0) > 0) {
var Oa = Ga(Math.max(0, ya.inicio - Ba.empurradoDias));
if (Ca > Oa) Na += '<rect class="cx-av-atraso" x="' + z(Oa) + '" y="' + z(Ka + 2) + '" width="' + z(Ca - Oa) + '" height="' + (Ja - 4) +
'" fill="' + U + '" fill-opacity="0.10" stroke="' + U + '" stroke-opacity="0.45" stroke-dasharray="2,2"><title>' +
o("empurrada " + Ba.empurradoDias + " dia(s) útil(eis): a data de corte do avanço passou e esta tarefa ainda não tinha terminado") + '</title></rect>';
}
var Pa = Math.max(0, Math.min(Da, Da * La / 100));
Na += '<rect class="cx-av-total" x="' + z(Ca) + '" y="' + z(Ka) + '" width="' + z(Da) + '" height="' + Ja + '" rx="3" fill="' + Ia + '" opacity="0.35"' +
(za.crit ? ' stroke="' + U + '" stroke-width="1.4"' : '') + '><title>' + o(Ma) + '</title></rect>';
if (Pa > 0) Na += '<rect class="cx-av-feito" x="' + z(Ca) + '" y="' + z(Ka) + '" width="' + z(Pa) + '" height="' + Ja + '" rx="3" fill="' + Ia + '" opacity="0.95"><title>' + o(Ma) + '</title></rect>';
if (Ba.estado === "concluida") Na += '<text x="' + z(Ca + Da - 4) + '" y="' + z(Ka + Ja / 2 + 3) + '" font-size="8.5" font-weight="600" fill="#fff" text-anchor="end" pointer-events="none">✓</text>';
else if (Da >= 30) Na += '<text x="' + z(Ca + Da - 4) + '" y="' + z(Ka + Ja / 2 + 3) + '" font-size="8.5" font-weight="600" fill="#0f172a" text-anchor="end" pointer-events="none">' + A(La, 0) + '%</text>';
if (Ba.foraSeq) Na += '<circle class="cx-av-foraseq" cx="' + z(Ca) + '" cy="' + z(Ea + 4) + '" r="3" fill="#b45309"><title>' + o("começou antes do que a rede deixava (fora de sequência)") + '</title></circle>';
return Na;
},
camadaDoPlanejador: function (xa, ya, za) {
var Aa = this.camadasNorm(ya), Ba = this;
za = za || {};
var Ca = !!(xa && xa.calendarios && d(xa.calendarios.usados).length);
var Da = !!(xa && xa.avanco), Ea = false, Fa = false, Ga;
var Ha = d(xa && xa.atividades), Ia = d(xa && xa.etapas);
for (Ga = 0; Ga < Ia.length && !Ea; Ga++) if (Ia[Ga] && Ia[Ga].restricao) Ea = true;
for (Ga = 0; Ga < Ha.length && !Ea; Ga++) if (Ha[Ga] && Ha[Ga].restricao) Ea = true;
for (Ga = 0; Ga < Ha.length && !Fa; Ga++) if (Ha[Ga] && ($(Ha[Ga].folgaLivre, 0) > 0 || $(Ha[Ga].folgaReal, 0) < 0)) Fa = true;
for (Ga = 0; Ga < Ia.length && !Fa; Ga++) if (Ia[Ga] && $(Ia[Ga].folgaReal, 0) < 0) Fa = true;
if (!(Ca && Aa.cal) && !(Da && Aa.avanco) && !(Ea && Aa.restricoes) && !(Fa && Aa.folgas)) return null;
return function (Ja) {
var Ka = "";
if (Ca && Aa.cal) Ka += Ba._camadaCal(xa, Ja);
if (Fa && Aa.folgas) Ka += Ba._camadaFolgas(xa, Ja);
if (Ea && Aa.restricoes) Ka += Ba._camadaRestricoes(xa, Ja, za.cron);
if (Da && Aa.avanco) Ka += Ba._camadaCorte(xa, Ja);
return Ka;
};
},
_camadaCal: function (xa, ya) {
var za = i("CronoCal", "./cronocal.js");
if (!za || typeof za.contexto !== "function" || !xa.calendarios) return "";
var Aa = ya.cal, Ba = "";
if (!Aa || typeof Aa.dia !== "function") return "";
var Ca = (xa.feriados && xa.feriados.mapa) || {}, Da = null;
try { Da = za.contexto(xa.calendarios, function (Ja) { return !!Ca[ba(Ja)]; }, null); } catch (Ja) { Da = null; }
if (!Da || !Da.ctxDe) return "";
var Ea = Da.ctxDe, Fa = {};
d(xa.calendarios.lista).forEach(function (Ja) { if (Ja && Ja.id != null) Fa[String(Ja.id)] = String(Ja.nome || Ja.id); });
var Ga = [], Ha;
for (Ha = 0; Ha <= ya.dias; Ha++) { var Ia = Aa.dia(Ha); if (!w(Ia)) break; Ga.push(Ia); }
ya.L.forEach(function (Ja, Ka) {
if (Ka < ya.lin0 || Ka > ya.lin1) return;
var La = Ja.no || Ja.et, Ma = (La && La.calendarioId) || (Ja.et && Ja.et.calendarioId);
if (!Ma || !b(Ea, String(Ma))) return;
La = (La && La.calendarioId) ? La : (Ja.et || La);
var Na = Math.max(0, Math.floor($(La.inicio, 0))), Oa = Math.min(Ga.length, Math.ceil($(La.fim, 0)));
var Pa = ya.yRow(Ka), Qa, Ra = Ea[String(Ma)], Sa = Fa[String(Ma)] || String(Ma);
for (Qa = Na; Qa < Oa; Qa++) {
var Ta = 1;
try { Ta = za.capacidade(Ra, Ga[Qa].getTime()); } catch (Ua) { Ta = 1; }
if (Ta > 0) continue;
Ba += '<rect class="cx-cal-parado" x="' + z(ya.X(Qa)) + '" y="' + z(Pa + 2) + '" width="' + z(Math.max(1, ya.pxDia)) + '" height="' + z(ya.rowH - 4) +
'" fill="#0f172a" fill-opacity="0.10"><title>' + o(x(Ga[Qa]) + ": " + Sa + " não trabalha") + '</title></rect>';
}
});
return Ba;
},
_camadaFolgas: function (xa, ya) {
var za = "";
ya.L.forEach(function (Aa, Ba) {
if (Ba < ya.lin0 || Ba > ya.lin1) return;
var Ca = Aa.no || Aa.et;
if (!Ca || Ca.inicio == null) return;
var Da = ya.yRow(Ba), Ea = Math.max(3, ya.rowH - 18);
if ($(Ca.folgaReal, 0) < 0) {
var Fa = Math.min(-Ca.folgaReal, ya.dias);
za += '<rect class="cx-folga-neg" x="' + z(ya.X(Math.max(0, Ca.fim - Fa))) + '" y="' + z(Da + ya.rowH - Ea - 1) + '" width="' + z(Math.max(2, Fa * ya.pxDia)) + '" height="' + z(Ea) +
'" fill="' + U + '" fill-opacity="0.18" stroke="' + U + '" stroke-opacity="0.6" stroke-dasharray="2,2"><title>' +
o("folga negativa: " + Ca.folgaReal + " dia(s) útil(eis) — a data prometida já não é cumprida por esta cadeia") + '</title></rect>';
return;
}
if ($(Ca.folgaLivre, 0) > 0) {
var Ga = Math.min(Ca.folgaLivre, Math.max(0, ya.dias - Ca.fim));
if (Ga <= 0) return;
za += '<line class="cx-folga-livre" x1="' + z(ya.X(Ca.fim)) + '" y1="' + z(Da + ya.rowH - 3.5) + '" x2="' + z(ya.X(Ca.fim + Ga)) + '" y2="' + z(Da + ya.rowH - 3.5) +
'" stroke="#0f766e" stroke-width="2" stroke-linecap="round" opacity="0.75"><title>' +
o("folga livre: " + Ca.folgaLivre + " dia(s) útil(eis) — atrasar até aí não empurra NENHUMA outra tarefa") + '</title></line>';
}
});
return za;
},
_camadaRestricoes: function (xa, ya, za) {
var Aa = h(), Ba = "";
if (!Aa || typeof Aa.dataFixadaDomina !== "function") return "";
ya.L.forEach(function (Ca, Da) {
if (Da < ya.lin0 || Da > ya.lin1) return;
var Ea = Ca.no || Ca.et;
if (!Ea || Ea.inicio == null) return;
var Fa = null;
try { Fa = Aa.dataFixadaDomina(xa, Ea.id, za); } catch (Na) { Fa = null; }
var Ga = Ea.restricao, Ha = ya.yRow(Da), Ia = Ha + ya.rowH / 2;
if (Fa) {
var Ja = ya.X(Ea.inicio);
Ba += '<path class="cx-restr" d="M' + z(Ja - 4) + ',' + z(Ia - 8) + ' H' + z(Ja) + ' V' + z(Ia + 8) + ' H' + z(Ja - 4) + '" fill="none" stroke="#0f172a" stroke-width="1.6"><title>' +
o(Fa.rotulo + " " + Fa.dataBR + " — esta data manda no início desta tarefa") + '</title></path>';
return;
}
if (Ga && Ga.estourada) {
var Ka = ya.X(Math.max(0, Math.min(ya.dias, $(Ga.indice, Ea.fim))));
Ba += '<text class="cx-restr-nok" x="' + z(Ka) + '" y="' + z(Ia + 4) + '" font-size="11" fill="' + U + '" text-anchor="middle" pointer-events="none">⚑</text>' +
'<rect x="' + z(Ka - 6) + '" y="' + z(Ia - 8) + '" width="12" height="16" fill="transparent"><title>' +
o("a restrição “" + (Aa._ROT_RESTR && Aa._ROT_RESTR[Ga.tipo] ? Aa._ROT_RESTR[Ga.tipo] : Ga.tipo) + " " + D(Ga.data) +
"” não é cumprida — o plano termina depois. A restrição avisa; ela não encurta a tarefa nem empurra as outras.") + '</title></rect>';
return;
}
var La = (za && aa(za.restricoes) && aa(za.restricoes[Ea.id])) ? za.restricoes[Ea.id] : null;
if (!La || La.origem !== "mat" || !Ga) return;
var Ma = "";
try { Ma = Aa.motivoDoPiso(xa, Ea.id) || ""; } catch (Na) { Ma = ""; }
Ba += '<text class="cx-restr-mat" x="' + z(ya.X(Ea.inicio) - 7) + '" y="' + z(Ia + 4) + '" font-size="10" fill="' + _ + '" text-anchor="middle" pointer-events="none">⧗</text>' +
'<rect x="' + z(ya.X(Ea.inicio) - 13) + '" y="' + z(Ia - 8) + '" width="12" height="16" fill="transparent"><title>' +
o("o app guardou “não iniciar antes de " + D(Ga.data) + "” aqui para que aparelhos de versão anterior desenhem a mesma data" +
(Ma ? " — " + Ma : " — não consegui dizer o motivo nesta renderização") + ". Não é uma data que você fixou: o próximo salvar a reescreve.") + '</title></rect>';
});
return Ba;
},
prazoExtensoes: function (xa, ya) {
var za = xa.r, Aa = "";
if (!za) return "";
if (za.dataFimComExtras && $(za.totalDiasComExtras, 0) > $(za.totalDias, 0)) {
var Ba = za.totalDiasComExtras - za.totalDias;
Aa += '<span class="pill cx-pill-t" title="' + o("O prazo da obra é " + za.totalDias + " dias úteis. Com as tarefas sem preço (as que dependem do contratante ou de terceiros) a última tarefa do cronograma termina " +
Ba + " dia(s) útil(eis) depois, em " + x(za.dataFimComExtras) + ". O prazo do contrato continua sendo o da obra.") + '">+' + Ba + ' d com as tarefas sem preço</span>';
}
var Ca = d(za.calendarios && za.calendarios.usados);
if (Ca.length) {
var Da = [];
d(za.calendarios.lista).forEach(function (Fa) { if (Fa && Ca.indexOf(Fa.id) > -1) Da.push(String(Fa.nome || Fa.id)); });
Aa += '<span class="pill cx-pill-cal" title="' + o(Da.join(" · ") + " — estas frentes trabalham num calendário próprio (7×7, turnos, sábado). O prazo continua contado na régua da obra.") +
'">' + Ca.length + ' frente' + (Ca.length === 1 ? '' : 's') + ' em calendário próprio</span>';
}
if (za.avanco) {
var Ea = za.avanco.contagem || {};
Aa += '<span class="pill cx-pill-av" title="' + o("Os % lançados descrevem o dia " + D(za.avanco.corte) + " (a data de corte), não hoje. " +
$(Ea.concluidas, 0) + " concluída(s), " + $(Ea.andamento, 0) + " em andamento, " + $(Ea.empurradas, 0) + " empurrada(s) pelo corte.") +
'">Avanço até ' + D(za.avanco.corte) + ($(Ea.empurradas, 0) ? ' · ' + Ea.empurradas + ' empurrada' + (Ea.empurradas === 1 ? '' : 's') : '') + '</span>';
}
return Aa;
},
compatItens: function (xa) {
var ya = xa && xa.r, za = [], Aa = {};
var Ba = d(ya && ya.compat && ya.compat.avisos), Ca = (f() && f().CATALOGO_DIV) || [];
Ba.forEach(function (Ha) {
if (!Ha) return;
var Ia = typeof Ha === "string" ? Ha : String(Ha.tipo || Ha.cod || "");
if (!Ia || b(Aa, Ia + (Ha.id || ""))) return;
Aa[Ia + (Ha.id || "")] = 1;
za.push({ tipo: Ia, id: Ha.id || null, msg: typeof Ha === "string" ? "" : String(Ha.msg || "") });
});
var Da = (xa && xa.cron && aa(xa.cron.mat)) ? xa.cron.mat : null;
var Ea = (Da && aa(Da.div) && c(Da.div.cods)) ? Da.div.cods : [];
Ea.forEach(function (Ha) {
if (!Ha || b(Aa, "cod:" + Ha)) return;
Aa["cod:" + Ha] = 1;
za.push({ tipo: "cod", cod: String(Ha), conhecido: Ca.indexOf(String(Ha)) > -1 });
});
var Fa = (Da && aa(Da.pend)) ? Object.keys(Da.pend) : [];
Fa.forEach(function (Ha) { if (!b(Aa, "pend:" + Ha)) { Aa["pend:" + Ha] = 1; za.push({ tipo: "pend", id: Ha }); } });
if (xa && xa.plano && xa.avancoEm && !b(Aa, "cod:D-AVANCO-PENDENTE")) {
var Ga = Da ? Da.avEm : null;
if (String(Ga || "") !== String(xa.avancoEm)) {
Aa["cod:D-AVANCO-PENDENTE"] = 1;
za.push({ tipo: "cod", cod: "D-AVANCO-PENDENTE", conhecido: true });
}
}
return za;
},
compatPerdePorta: function (xa) {
var ya = false;
(xa || []).forEach(function (za) { if (za && (za.cod === "D-AVANCO-PENDENTE" || za.tipo === "avanco-pendente")) ya = true; });
return ya;
},
compatChip: function (xa, ya) {
var za = this.camadasNorm(xa && xa.camadas);
if (za.apresentar) return "";
var Aa = this.compatItens(xa);
if (!Aa.length) return "";
var Ba = !!(xa && xa.compatAberto);
var Ca = this.compatPerdePorta(Aa);
return '<button type="button" class="pill cx-chip-compat' + (Ba ? " cx-chip-on" : "") + '" data-acao="crono-camadas-compat" data-ligar="' + (Ba ? "0" : "1") +
'" aria-expanded="' + (Ba ? "true" : "false") + '" title="' +
o("O que aparelhos com uma versão anterior do app veem diferente deste cronograma, e o que espera uma escolha sua." +
(Ca ? "" : " Nenhum dado se perde.")) +
'">Compatibilidade (' + Aa.length + ')</button>';
},
compatFaixa: function (xa, ya) {
void ya;
if (!xa || !xa.compatAberto) return "";
var za = this.compatItens(xa), Aa = this;
if (!za.length) return "";
var Ba = za.map(function (Ea) {
if (Ea.tipo === "cod") {
var Fa = Aa.TXT_DIV[Ea.cod];
return '<li>' + o(Fa ? Fa : ("código " + Ea.cod + " — não consigo explicar este código nesta versão; avise o suporte da RA")) +
(Fa ? '' : ' <b>' + o(Ea.cod) + '</b>') + '</li>';
}
if (Ea.tipo === "pend") return '<li>' + o("uma alteração feita num aparelho de versão anterior espera a sua escolha — abra o quadro pelo salvar, ou escolha aqui: ") +
'<button class="btn sm" data-acao="crono-compat-escolher" data-id="' + o(String(Ea.id)) + '" data-escolha="manter">Manter o planejado</button></li>';
return '<li>' + o(Ea.msg || Aa.TXT_COMPAT[Ea.tipo] || Ea.tipo) + '</li>';
}).join("");
var Ca = (xa && typeof xa.portaAtualizarDatas === "string") ? xa.portaAtualizarDatas : "";
var Da = this.compatPerdePorta(za);
return '<div class="cx-compat-faixa"><b>' + o("Compatibilidade com aparelhos de versão anterior") + '</b><ul class="cx-lista">' + Ba + '</ul>' +
(Da ? (Ca || '<p class="muted">' + o("As datas que o avanço lançado mudou entram no próximo salvar deste plano — até lá, aparelhos de versão anterior mostram as datas do último salvar.") + '</p>') : "") +
(Da ? "" : '<p class="muted">' + o("Nada se perde: o valor planejado desta versão continua gravado, e o desta tela é o certo.") + '</p>') + '</div>';
},
TXT_COMPAT: {
"avanco-nao-carregado": "o avanço desta obra não foi carregado nesta tela — as datas mostradas são as do último salvar",
"avanco-fim-sem-100": "uma tarefa tem fim real com menos de 100%: ela foi lida como concluída",
"avanco-100-sem-fim": "uma tarefa está em 100% sem fim real: marque o último dia trabalhado",
"avanco-origem-desconhecida": "uma entrada de avanço veio com uma origem que esta versão não conhece — ela vale como digitada",
"avanco-medicao-sem-lastro": "uma entrada veio da medição sem o boletim que a sustenta — ela vale como digitada",
"editado-versao-anterior": "uma duração foi alterada num aparelho de versão anterior e espera a sua escolha",
"restricao-1281": "uma data fixada foi substituída num aparelho de versão anterior e espera a sua escolha",
"limpeza-1281": "as edições do cronograma foram limpas num aparelho de versão anterior",
"rede-substituida": "uma ligação TT/IT foi alterada num aparelho de versão anterior: vale o que ficou gravado lá"
},
motivoIA: function (xa, ya, za) {
var Aa = { texto: "", fonte: null, titulo: "" };
if (!xa || za == null) return Aa;
var Ba = i("CronoPlan", "./cronoplan.js");
var Ca = (xa.cron && typeof xa.cron === "object" && !c(xa.cron)) ? xa.cron : null;
if (!Ba || typeof Ba.textoIA !== "function" || !Ca) {
return Aa;
}
var Da = null;
try { Da = Ba.textoIA(Ca, xa.cronOrc || null, ya, za); } catch (Ga) { Da = null; }
if (!Da || !Da.texto) {
if (Da && Da.motivo === "orcamento-mudou") return { texto: "", fonte: null,
titulo: "🤖 IA: motivo não guardado no plano (o orçamento de origem mudou desde então)" };
return Aa;
}
var Ea = (xa.orcOrigemNumero ? String(xa.orcOrigemNumero) : "");
var Fa = Da.fonte === "orcamento" ? " (texto do orçamento" + (Ea ? " " + Ea : "") + ")" : "";
return { texto: Da.texto, fonte: Da.fonte, titulo: "🤖 IA: " + Da.texto + Fa };
},
modoAvancoFaixa: function (xa, ya) {
if (!xa || !xa.plano) return "";
void ya;
var za = xa.modoAv === "avancar" ? "avancar" : "planejar";
if (za !== "avancar") return "";
return '<div class="cx-modo-av"><b>Modo Avançar</b> ' +
o("— as colunas Dur. e “Depende de” voltam em") +
' <button type="button" class="btn sm" data-acao="crono-camadas-modo" data-modo="planejar">Voltar a Planejar</button>' +
(xa.r && xa.r.avanco ? ' <span class="muted">' + o("os % descrevem " + D(xa.r.avanco.corte) + ", a data de corte") + '</span>' : "") + '</div>';
},
modoAvancoBotoes: function (xa, ya) {
if (!xa || !xa.plano) return "";
void ya;
var za = xa.modoAv === "avancar" ? "avancar" : "planejar";
return '<div class="cx-modo-bt" role="group" aria-label="Modo do cronograma">' +
'<button type="button" class="btn sm' + (za === "planejar" ? " primary" : "") + '" data-acao="crono-camadas-modo" data-modo="planejar" aria-pressed="' + (za === "planejar") + '" title="' +
o("Planejar: duração, ligações e calendário das frentes.") + '">Planejar</button>' +
'<button type="button" class="btn sm' + (za === "avancar" ? " primary" : "") + '" data-acao="crono-camadas-modo" data-modo="avancar" aria-pressed="' + (za === "avancar") + '" title="' +
o("Avançar: o que já aconteceu — % concluído, início real e fim real na data de corte.") + '">Avançar</button></div>';
},
_camadaCorte: function (xa, ya) {
var za = xa.avanco, Aa = $(za.indiceCorte, -1);
if (!(Aa >= 0) || Aa > ya.dias) return "";
var Ba = ya.X(Aa), Ca = ya.pro ? 0 : ya.top - 2, Da = ya.pro ? ya.h : ya.h - 6;
return '<line class="cx-av-corte" x1="' + z(Ba) + '" y1="' + z(Ca) + '" x2="' + z(Ba) + '" y2="' + z(Da) + '" stroke="#b45309" stroke-width="1.6" stroke-dasharray="6,3"><title>' +
o("data de corte do avanço: " + D(za.corte) + " (os % lançados descrevem este dia, não hoje)") + '</title></line>' +
'<text class="cx-av-corte-rot" x="' + z(Ba + 3) + '" y="' + z(Ca + 9) + '" font-size="8.5" fill="#b45309" pointer-events="none">' + o("corte " + D(za.corte)) + '</text>';
},
_regPaineis: 1,
TXT_DIV: {
"D-FOLHA-INI": "o início desenhado de subetapas empurradas pelo corte ou por frente própria (o fim é o mesmo)",
"D-INICIO-FRENTE": "nada nas datas: a frente em calendário próprio aparece começando no dia útil da obra",
"D-TETO": "o aviso de “terminar até” estourado não aparece (as datas são as mesmas)",
"D-CRIT": "a folga e o caminho crítico de cadeias que passam por tarefa sem preço ou por teto de data",
"D-VAO0": "frente que só trabalha em dia sem obra aparece como marco (losango)",
"D-VELHA": "as datas das sucessoras de uma tarefa que um aparelho de versão anterior editou depois do último salvar daqui",
"D-ESPERA-AVANCO": "nada nas datas: a espera mostrada no “Depende de” de uma tarefa que começou antes do que a rede permitia",
"D-AVANCO-PENDENTE": "as datas reprogramadas pelo avanço lançado depois do último salvar do plano",
"D-INICIO-VELHO": "as datas fixadas ficam na posição do início antigo da obra",
"D-PENDENTE": "o efeito das tarefas sem preço, dos calendários, do “o mais tarde possível” e do avanço nas datas",
"D-SEM-SOMBRA": "as datas das subetapas (este plano foi gravado sem elas, por escolha)",
"D-175": "em aparelhos até a 1.2.75, as tarefas sem preço e o avanço não empurram nenhuma data",
"D-INICIAR-1281": "nenhuma data: “Iniciar plano de execução” e “Reiniciar a partir deste orçamento” recusam com “Avise o suporte”",
"D-IA-TEXTO": "nenhuma data: a etapa cujo texto da IA ficou no orçamento mostra “motivo não guardado (limite do plano)”"
},
compatCartao: function (xa, ya) {
void ya;
var za = f(), Aa = this;
var Ba = (xa && xa.orc) || null, Ca = (Ba && Ba.cronograma && typeof Ba.cronograma === "object") ? Ba.cronograma : {};
var Da = (Ca.mat && typeof Ca.mat === "object" && !c(Ca.mat)) ? Ca.mat : null;
var Ea = (xa && xa.obra && xa.obra.alvo && xa.obra.alvo.plano) || null;
var Fa = !!(xa && xa.obra && xa.obra.alvo && xa.obra.alvo.tipo === "plano");
var Ga = [], Ha = [];
var Ia = (xa && xa.r && xa.r.calendarios && typeof xa.r.calendarios === "object" && !c(xa.r.calendarios)) ? xa.r.calendarios : null;
var Ja = (Ia && Ia.de && typeof Ia.de === "object" && !c(Ia.de)) ? Object.keys(Ia.de).length : 0;
if (Ja) {
Ga.push(o("Aparelhos com o OrçaPRO anterior à " + ((za && za.VERSAO_RECURSO && za.VERSAO_RECURSO.cal) || "1.2.82") +
" veem o mesmo prazo e o mesmo término; as " + Ja + " frente(s) em calendário próprio aparecem neles começando no dia útil da obra (segunda-feira, e não sábado). Atualize os aparelhos da equipe."));
}
var Ka = (Da && Da.div && typeof Da.div === "object") ? Da.div : null;
var La = (Ka && c(Ka.cods)) ? Ka.cods : [];
if (La.length) {
La.forEach(function (cb) {
var db = b(Aa.TXT_DIV, cb) ? Aa.TXT_DIV[cb] : null;
if (!db) Ga.push('<span class="cx-compat-ruim">' + o(String(cb)) + o(" — não consegui dizer o que muda nesses aparelhos. Avise o suporte da RA com este código.") + '</span>');
else Ga.push(o(String(cb) + " — " + db));
});
}
if (Da && Da.semIniciar1281 === 1 && La.indexOf("D-INICIAR-1281") < 0) {
Ga.push(o("D-INICIAR-1281 — " + Aa.TXT_DIV["D-INICIAR-1281"] + " (escolhido por você nesta obra, para o cronograma caber)."));
}
var Ma = (Ea && Ea.iaResumo && typeof Ea.iaResumo === "object") ? Ea.iaResumo : null;
if (Ma && (Ma.texto || Ma.origem)) {
Ga.push(o("D-IA-TEXTO — " + Aa.TXT_DIV["D-IA-TEXTO"] +
(Ma.texto ? " · os textos da IA iguais aos do orçamento ficam só lá" : "") +
(Ma.origem ? " · a origem das ligações da IA não fica no plano" : "") +
(Ma.em ? " (escolhido em " + D(String(Ma.em).slice(0, 10)) + ")" : "") + "."));
}
var Na = (Da && Da.pend && typeof Da.pend === "object" && !c(Da.pend)) ? Da.pend : null;
var Oa = Na ? Object.keys(Na).length : 0;
if (Oa) {
Ha.push('<p class="cx-compat-pend">' + o(Oa + " tarefa(s) foram alteradas num aparelho de versão anterior e esperam a sua escolha. Até você escolher, vale o planejado desta versão — nada do que o outro aparelho gravou se perde.") + '</p>');
}
var Pa = e("CronoAvanco"), Qa = (Ba && Ba._avancoDaObra) || null;
if (Fa && Pa && Qa && typeof Pa.bytes === "function") {
var Ra = Pa.bytes(Qa), Sa = String(Math.round(Ra / 102.4) / 10).replace(".", ","), Ta = Math.round(Pa.TETO / 1024);
Ga.push(o("Avanço lançado: " + Sa + " KB de " + Ta + " KB por obra (" + d(Qa.nos).length +
" tarefa(s)). Perto do limite, use [Resumir o avanço das etapas concluídas] — o realizado nunca é apagado por falta de espaço."));
}
var Ua = (za && typeof za.recursos === "function") ? za.recursos() : {};
var Va = { motor: "as quatro funções de data (a leitura inteira)", rede: "tipos de ligação e restrições de data", cal: "calendários das frentes",
extras: "tarefas sem preço", avanco: "avanço lançado", bases: "linhas de base", historico: "histórico de alterações",
seloTardio: "selo das linhas de base", filtro: "filtros do Gantt", pilha: "desfazer e refazer", sino: "avisos do cronograma" };
var Wa = [], Xa;
for (Xa in Va) if (b(Va, Xa) && Ua[Xa] === false) Wa.push(Va[Xa]);
if (Wa.length) Ga.push('<span class="cx-compat-ruim">' + o("Desligado neste aparelho: " + Wa.join("; ") + ". As datas desta tela não contam com essas funções.") + '</span>');
var Ya = e("Gestao"), Za = {
medAvanco: "o lançamento do avanço pela medição", medAvancoAuto: "o lançamento automático ao aprovar o boletim",
medOrigem: "a procedência “medição” nas entradas de avanço", ccGerar: "gerar centros de custo do orçamento",
ccAgente: "a apropriação automática dos centros de custo", ccDocumentos: "o centro de custo nos documentos de compra",
ccSino: "o aviso de lançamentos sem centro de custo", ccIA: "a sugestão de centro por IA"
};
if (Ya && typeof Ya._medccDesligadas === "function") {
var _a = [], $a;
try { _a = Ya._medccDesligadas() || []; } catch (cb) { _a = []; }
var ab = [];
for ($a = 0; $a < _a.length; $a++) if (b(Za, _a[$a]) && _a[$a] !== "ccIA") ab.push(Za[_a[$a]]);
if (ab.length) {
Ga.push('<span class="cx-compat-ruim">' + o("Desligado nesta instalação: " + ab.join("; ") +
". Nenhum dado gravado foi apagado — o que já está no avanço e nos centros continua valendo.") + '</span>');
}
}
var bb = '<div class="card cx-card cx-compat"><h4>Compatibilidade com aparelhos de versão anterior</h4>';
if (!Da && !Ga.length && !Ha.length) {
return bb + '<p class="muted cx-compat-nada">' +
o("Este cronograma ainda não usa nenhuma das funções novas (tarefas sem preço, calendários das frentes, tipos de ligação ou avanço lançado): aparelhos com a versão anterior veem exatamente as mesmas datas.") + '</p></div>';
}
bb += Ha.join("");
if (Ga.length) {
bb += '<p class="muted cx-compat-lead">' + o("O que um aparelho que ainda não atualizou vê de diferente neste cronograma:") + '</p><ul class="cx-lista">';
Ga.forEach(function (cb) { bb += '<li>' + cb + '</li>'; });
bb += '</ul>';
} else {
bb += '<p class="muted cx-compat-nada">' + o("Nenhuma diferença na última conferência: aparelhos com a versão anterior veem as mesmas datas.") + '</p>';
}
if (Da && Da.em) bb += '<p class="muted cx-compat-em">' + o("Última conferência ao salvar: " + D(String(Da.em).slice(0, 10)) + ".") + '</p>';
return bb + '</div>';
},
calCartao: function (xa, ya) {
void ya;
var za = (xa && xa.orc) || null, Aa = (za && za.cronograma && typeof za.cronograma === "object") ? za.cronograma : {};
var Ba = (Aa.cal && typeof Aa.cal === "object" && !c(Aa.cal)) ? Aa.cal : null;
var Ca = Ba ? d(Ba.lista) : [], Da = (Ba && Ba.de && typeof Ba.de === "object" && !c(Ba.de)) ? Ba.de : {};
var Ea = (xa && xa.r && xa.r.params) || {}, Fa = Ea.diasUteisSemana || 5;
var Ga = {}, Ha;
for (Ha in Da) if (b(Da, Ha)) Ga[Da[Ha]] = (Ga[Da[Ha]] || 0) + 1;
var Ia = '<div class="card cx-card cx-cal-painel"><h4>Calendários das frentes</h4>' +
'<p class="muted cx-cal-lead">' + o("O prazo da obra é contado em dias úteis da obra (" + Fa +
" por semana, com os feriados descontados). Uma frente que trabalha em outro regime — 7 dias por semana, dois turnos, sábado até o meio-dia, só no fim de semana da parada da planta — ganha um calendário próprio: a duração dela passa a ser contada nos dias de trabalho dela.") + '</p>' +
'<table class="tbl cx-cal-tab"><thead><tr><th>Calendário</th><th>Regime</th><th>Frentes</th><th></th></tr></thead><tbody>' +
'<tr class="cx-cal-obra"><td><b>Calendário da obra</b></td><td>' + o((Fa === 7 ? "todos os dias" : (Fa === 6 ? "seg a sáb" : "seg a sex")) +
" · " + (Ea.descontarFeriados === false ? "não desconta feriados" : "segue os feriados da obra")) + '</td><td class="muted">' + o("as demais") +
'</td><td class="muted">' + o("muda em Dias/sem. e Feriados locais, na sub-aba Cronograma") + '</td></tr>';
Ca.forEach(function (Ja) {
if (!Ja || typeof Ja !== "object") return;
var Ka = c(Ja.h) ? Ja.h : [], La = 0, Ma;
for (Ma = 0; Ma < Ka.length; Ma++) if (Number(Ka[Ma]) > 0) La++;
Ia += '<tr data-cal-id="' + o(String(Ja.id)) + '"><td>' + o(C(String(Ja.nome || Ja.id), 40)) + '</td>' +
'<td>' + o(La + " dia(s)/semana" + (Number(Ja.turnos) > 1 ? " · " + Number(Ja.turnos) + " turnos" : "") +
(Ja.fer === "trabalha" ? " · trabalha em feriado" : " · segue os feriados da obra") + (d(Ja.exc).length ? " · " + d(Ja.exc).length + " parada(s)" : "")) + '</td>' +
'<td>' + (Ga[Ja.id] || 0) + '</td>' +
'<td><button class="btn sm ghost" data-acao="crono-cal-abrir" data-cal="' + o(String(Ja.id)) + '">Editar</button></td></tr>';
});
Ia += '</tbody></table><div class="flex" style="gap:8px;margin-top:8px;flex-wrap:wrap">' +
'<button class="btn sm primary" data-acao="crono-cal-abrir">' + o(Ca.length ? "Calendários (" + Ca.length + ")" : "+ Novo calendário") + '</button></div>';
return Ia + '</div>';
},
CAL_MODELOS: [
{ id: "7x7", nome: "Montagem 7x7", h: [8, 8, 8, 8, 8, 8, 8], turnos: 1, fer: "obra", rot: "7 dias por semana (7×7)" },
{ id: "2t", nome: "Dois turnos", h: [0, 8, 8, 8, 8, 8, 0], turnos: 2, fer: "obra", rot: "Dois turnos, seg a sex" },
{ id: "sab", nome: "Com sabado ate 12h", h: [0, 8, 8, 8, 8, 8, 4], turnos: 1, fer: "obra", rot: "Seg a sex + sábado até 12h" },
{ id: "par", nome: "Parada da planta", h: [10, 0, 0, 0, 0, 0, 10], turnos: 2, fer: "trabalha", rot: "Só fim de semana (parada da planta)" },
{ id: "branco", nome: "", h: [0, 8, 8, 8, 8, 8, 0], turnos: 1, fer: "obra", rot: "Em branco" }
],
DIAS_SEM: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
calModalHtml: function (xa) {
xa = xa || {};
var ya = this, za = d(xa.lista), Aa = (xa.de && typeof xa.de === "object" && !c(xa.de)) ? xa.de : {};
function Ba(Ia) {
var Ja = String(Ia || "");
za.forEach(function (Ka) { if (Ka && String(Ka.id) === String(Ia)) Ja = String(Ka.nome || Ka.id); });
return Ja;
}
var Ca = '<div class="cx-cal-modal">';
if (xa.travado) Ca += '<div class="cx-aviso">' + o(String(xa.travado)) + '</div>';
if (xa.erro) Ca += '<div class="cx-aviso cx-compat-ruim">' + o(String(xa.erro)) + '</div>';
var Da = xa.novo || null, Ea;
if (!Da && xa.editando) za.forEach(function (Ia) { if (Ia && String(Ia.id) === String(xa.editando)) Da = Ia; });
if (Da) {
Ca += '<h4 class="cx-cal-tit">' + o("Calendário: " + (Da.nome || "novo")) + '</h4>' +
'<div class="field"><label>Nome</label><input id="cal-nome" class="input" maxlength="60" value="' + o(String(Da.nome || "")) + '"></div>' +
'<div class="field"><label>Horas por dia (0 = não trabalha)</label><div class="flex" style="gap:6px;flex-wrap:wrap">';
for (Ea = 0; Ea < 7; Ea++) {
Ca += '<label class="cx-cal-dia">' + o(ya.DIAS_SEM[Ea]) +
'<input id="cal-h' + Ea + '" type="number" min="0" max="24" step="0.5" value="' + o(String((c(Da.h) && Da.h[Ea] != null) ? Da.h[Ea] : 0)) + '"></label>';
}
Ca += '</div></div><div class="flex" style="gap:14px;flex-wrap:wrap;align-items:flex-end">' +
'<div class="field" style="margin:0"><label title="' + o("Com 2 turnos, a duração ESTIMADA pelo agente cai pela metade; a que você digitou não muda.") + '">Turnos por dia</label>' +
'<select id="cal-turnos"><option value="1"' + (Number(Da.turnos) > 1 ? '' : ' selected') + '>1</option>' +
'<option value="2"' + (Number(Da.turnos) === 2 ? ' selected' : '') + '>2</option>' +
'<option value="3"' + (Number(Da.turnos) === 3 ? ' selected' : '') + '>3</option></select></div>' +
'<div class="field" style="margin:0"><label>Feriados</label><select id="cal-fer">' +
'<option value="obra"' + (Da.fer === "trabalha" ? '' : ' selected') + '>segue os feriados da obra</option>' +
'<option value="trabalha"' + (Da.fer === "trabalha" ? ' selected' : '') + '>trabalha em feriado</option></select></div></div>' +
'<p class="muted cx-cal-nota">' + o("Um dia com menos horas que o dia cheio conta como fração: sábado de 4 h num calendário de 8 h vale meio dia de trabalho.") + '</p>';
if (d(Da.exc).length) {
Ca += '<div class="cx-pr-sec"><b>Paradas e dias extras</b></div><ul class="cx-lista">';
d(Da.exc).forEach(function (Ia) {
Ca += '<li>' + o(D(Ia.de) + (Ia.ate && Ia.ate !== Ia.de ? " a " + D(Ia.ate) : "") + " · " + String(Ia.h) + " h" + (Ia.m ? " · " + String(Ia.m) : "")) + '</li>';
});
Ca += '</ul>';
}
Ca += '<div class="flex" style="gap:8px;margin-top:10px;flex-wrap:wrap">' +
'<button class="btn sm primary" data-acao="crono-cal-salvar" data-cal="' + o(String(Da.id || "")) + '">Salvar calendário</button>' +
(xa.novo ? '' : '<button class="btn sm ghost" data-acao="crono-cal-excluir" data-cal="' + o(String(Da.id || "")) + '">Excluir</button>') +
'<button class="btn sm ghost" data-acao="crono-cal-abrir">Voltar à lista</button></div>';
return Ca + '</div>';
}
Ca += '<p class="muted cx-cal-lead">' + o("A frente com calendário próprio tem a duração contada nos dias de trabalho dela. O prazo da obra continua em dias úteis da obra.") + '</p>';
if (!za.length) Ca += '<p class="muted cx-cal-vazio">' + o("Nenhum calendário criado ainda.") + '</p>';
else {
var Fa = {}, Ga;
for (Ga in Aa) if (b(Aa, Ga)) Fa[Aa[Ga]] = (Fa[Aa[Ga]] || 0) + 1;
Ca += '<table class="tbl"><thead><tr><th>Calendário</th><th>Frentes</th><th></th></tr></thead><tbody>';
za.forEach(function (Ia) {
if (!Ia) return;
Ca += '<tr><td>' + o(C(String(Ia.nome || Ia.id), 40)) + '</td><td>' + (Fa[Ia.id] || 0) + '</td>' +
'<td><button class="btn sm ghost" data-acao="crono-cal-abrir" data-cal="' + o(String(Ia.id)) + '">Editar</button></td></tr>';
});
Ca += '</tbody></table>';
}
Ca += '<div class="cx-pr-sec"><b>Novo calendário</b></div><div class="flex" style="gap:6px;flex-wrap:wrap">';
this.CAL_MODELOS.forEach(function (Ia) {
Ca += '<button class="btn sm ghost" data-acao="crono-cal-novo" data-modelo="' + o(Ia.id) + '">' + o(Ia.rot) + '</button>';
});
Ca += '</div>';
var Ha = d(xa.nos);
if (za.length && Ha.length) {
Ca += '<div class="cx-pr-sec"><b>Aplicar a</b> <span class="muted">' + o("— o antes → depois aparece antes de gravar") + '</span></div>' +
'<div class="flex" style="gap:8px;flex-wrap:wrap;align-items:flex-end"><div class="field" style="margin:0"><label>Frentes</label>' +
'<select id="cal-lote-nos" multiple size="6" class="cx-cal-lote">';
Ha.forEach(function (Ia) {
Ca += '<option value="' + o(String(Ia.id)) + '">' + o(C(String(Ia.numero || "") + " " + String(Ia.nome || ""), 48) +
(b(Aa, Ia.id) ? " (" + Ba(Aa[Ia.id]) + ")" : "")) + '</option>';
});
Ca += '</select></div><div class="field" style="margin:0"><label>Calendário</label><select id="cal-lote-cal"><option value="">Calendário da obra</option>';
za.forEach(function (Ia) { if (Ia) Ca += '<option value="' + o(String(Ia.id)) + '">' + o(C(String(Ia.nome || Ia.id), 40)) + '</option>'; });
Ca += '</select></div><button class="btn sm primary" data-acao="crono-cal-lote">Aplicar</button></div>';
}
return Ca + '</div>';
},
avancoModalHtml: function (xa) {
xa = xa || {};
var ya = '<div class="cx-avanco-painel">';
if (xa.erro) ya += '<div class="cx-aviso cx-compat-ruim">' + o(String(xa.erro)) + '</div>';
if (xa.semInicio) {
return ya + '<p>' + o("O avanço lançado vira data fixa no cronograma. Sem o início da obra fixado, aparelhos com a versão anterior calculariam outra data a cada dia.") +
'</p>' + xa.semInicio + '</div>';
}
ya += '<div class="field"><label>Data de corte</label><input id="av-corte" type="date" value="' + o(String(xa.corte || "")) + '"' +
(xa.hoje ? ' max="' + o(String(xa.hoje)) + '"' : '') + '></div>' +
'<p class="muted cx-av-nota">' + o("O avanço descreve a obra até o FIM deste dia. O que falta recomeça no dia útil seguinte" +
(xa.proximoUtil ? " (" + D(xa.proximoUtil) + ")." : ".")) + '</p>';
var za = [];
if (xa.ultimoDiario) za.push("Último diário publicado: " + D(xa.ultimoDiario));
if (xa.anterior && xa.anterior.corte) za.push("Avanço anterior: " + D(xa.anterior.corte) + " (" + (xa.anterior.nos || 0) + " tarefa(s))");
if (za.length) ya += '<p class="muted cx-av-ctx">' + o(za.join(" · ")) + '</p>';
ya += this.avancoSugestoesHtml(xa.fontes, { corte: xa.corte });
if (xa.antesDepois) ya += '<div class="cx-aviso cx-av-diff">' + o(String(xa.antesDepois)) + '</div>';
if (xa.semBase) {
ya += '<div class="cx-aviso">' + o("Esta obra ainda não tem linha de base. Reprogramando agora, o prazo original só fica visível na proposta.") + '</div>';
}
return ya + '</div>';
},
ROT_FONTE: { diario: "Os diários publicados dizem", medicao: "As medições aprovadas dizem" },
avancoSugestoesHtml: function (xa, ya) {
ya = ya || {};
var za = this, Aa = d(xa), Ba = "", Ca = 0;
Aa.forEach(function (Da) {
if (!Da || typeof Da !== "object") return;
var Ea = d(Da.linhas);
if (!Ea.length) return;
Ca++;
var Fa = String(Da.fonte == null ? "" : Da.fonte);
var Ga = b(za.ROT_FONTE, Fa) ? za.ROT_FONTE[Fa] : ("Sugestões de " + (Fa || "outra fonte"));
Ba += '<div class="cx-pr-sec cx-av-fonte"><b>' + o(Ga + (ya.corte ? " até " + D(ya.corte) : "") + ":") + '</b></div>' +
'<table class="tbl cx-av-sug" data-fonte="' + o(Fa) + '"><thead><tr><th>Tarefa</th><th>No avanço</th><th>' +
o(Fa === "medicao" ? "Nas medições" : "Nos diários") + '</th><th>Usar</th></tr></thead><tbody>';
Ea.forEach(function (Ha) {
if (!Ha || !Ha.id) return;
Ba += '<tr><td>' + o(C(String(Ha.numero || "") + " " + String(Ha.nome || Ha.id), 46)) + '</td>' +
'<td>' + o(Ha.atual == null ? "—" : String(Ha.atual)) + '</td>' +
'<td>' + o(Ha.novo == null ? "—" : String(Ha.novo)) + (Ha.rotulo ? ' <span class="muted">(' + o(String(Ha.rotulo)) + ')</span>' : '') + '</td>' +
'<td><input type="checkbox" data-av-sug="' + o(String(Ha.id)) + '" data-av-fonte="' + o(Fa) + '"' + (Ha.marcada ? ' checked' : '') + '></td></tr>';
});
Ba += '</tbody></table>';
});
if (!Ca) return '<p class="muted cx-av-semsug">' + o("Nenhuma sugestão nesta data: os lançamentos já estão no avanço, ou ainda não há lançamento.") + '</p>';
return Ba;
},
avancoLimparHtml: function (xa) {
xa = xa || {};
return '<p>' + o("Apagar o avanço lançado em " + (xa.nos || 0) + " tarefa(s) (até " + D(xa.corte) +
") e voltar o plano ao que era antes das datas reais?" +
(xa.de && xa.para ? " O término volta de " + D(xa.de) + " para " + D(xa.para) + "." : "")) + '</p>' +
'<p class="muted">' + o("Os diários e as medições não mudam.") + '</p>';
},
_regPrazo2B: (function () {
ka.push({
id: "avanco", ordem: 20,
quando: function (xa) {
var ya = f();
if (ya && typeof ya.recursos === "function" && ya.recursos().avanco === false) return false;
return !!(xa && xa.obra && xa.obra.alvo && xa.obra.alvo.tipo === "plano" && xa.obra.alvo.obra);
},
html: function (xa) {
var ya = xa.obra.alvo.obra, za = (xa.r && xa.r.avanco) || null;
var Aa = (za && za.contagem) || {}, Ba = (Aa.concluidas || 0) + (Aa.andamento || 0);
var Ca = "";
if (za && za.corte) {
Ca = '<span class="pill cx-pill-avanco" title="' + o("O avanço descreve a obra até o fim de " + D(za.corte) +
". O que falta foi reprogramado a partir do dia útil seguinte.") + '">📍 Avanço até ' + o(D(za.corte)) +
(Ba ? o(" · " + Ba + " tarefa(s)") : "") + '</span>';
}
return Ca + '<button class="btn sm' + (za && za.corte ? '' : ' primary') + '" data-acao="crono-avanco-abrir" data-obra="' + o(String(ya.id)) +
'" title="' + o("Lançar o % concluído, o início e o fim reais de cada tarefa, e reprogramar o que falta a partir de uma data de corte. A proposta aprovada não muda.") +
'">' + (za && za.corte ? "Atualizar avanço" : "Lançar avanço") + '</button>';
}
});
ka.push({
id: "cal", ordem: 30,
quando: function (xa) {
var ya = f();
if (ya && typeof ya.recursos === "function" && ya.recursos().cal === false) return false;
return !!(xa && xa.r);
},
html: function (xa) {
var ya = (xa.orc && xa.orc.cronograma && typeof xa.orc.cronograma === "object") ? xa.orc.cronograma : {};
var za = (ya.cal && typeof ya.cal === "object" && !c(ya.cal)) ? ya.cal : null;
var Aa = za ? d(za.lista).length : 0;
return '<button type="button" class="pill cx-pill-cal-bt" data-acao="crono-cal-abrir" title="' +
o(Aa ? "Frentes em calendário próprio: a duração delas é contada nos dias de trabalho da frente."
: "Uma frente que trabalha em outro regime (7×7, dois turnos, sábado até 12h) ganha um calendário próprio.") +
'">' + (Aa ? "Calendários (" + Aa + ")" : "Calendários") + '</button>';
}
});
ka.sort(function (xa, ya) { return (xa.ordem - ya.ordem) || (xa.id < ya.id ? -1 : (xa.id > ya.id ? 1 : 0)); });
return 1;
})(),
_regMedcc6B: 1,
_medccApresentando: function () {
var xa = e("App");
if (!xa) return false;
var ya = null;
try { ya = (typeof xa._cronoCamadasLer === "function") ? xa._cronoCamadasLer() : xa._cronoCamadas; } catch (za) { ya = null; }
return !!(ya && ya.apresentar);
},
medFaixasHtml: function (xa) {
if (!xa) return "";
var ya = "", za = o(String(xa.obraId || ""));
var Aa = '<button class="btn sm ghost cx-med-puxar" data-acao="crono-avanco-med-puxar" data-obra="' + za + '">Puxar das medições</button>';
var Ba = false;
if (xa.sugerir) {
ya += '<span class="pill cx-pill-med cx-med-sugere" title="' +
o("O avanço lançado é atualizado só por quem planeja. Estas tarefas são as que os boletins aprovados completam — o diário continua mandando onde ele fala.") + '">📋 ' +
o(xa.sugerir + " tarefa(s) nas medições" + (xa.corte ? " até " + D(xa.corte) : "")) + '</span> ';
Ba = true;
}
if (xa.aprovadaSemLancar && xa.aprovadaSemLancar.length) {
var Ca = d(xa.aprovadaSemLancar).map(function (Ia) { return String(Ia.numero || Ia.id); });
Ca.sort();
ya += '<span class="pill cx-pill-med cx-med-semlancar" title="' +
o("O boletim foi aprovado com “usar no avanço” e os números dele ainda não estão no avanço lançado. Nada se perde: [Puxar das medições] lança o que ele mede.") + '">📥 ' +
o("medição " + Ca.join(", ") + " aprovada sem lançar") + '</span> ';
Ba = true;
}
if (Ba) ya += Aa;
if (xa.conflito) {
ya += '<span class="pill cx-pill-med cx-med-conflito" title="' +
o("Você lançou um número e a medição aprovada diz outro. Nada foi mudado: abra [Atualizar avanço] para ver os dois lado a lado.") + '">⚖ ' +
o(xa.conflito + " tarefa(s) com número diferente da medição") + '</span>';
}
var Da = function (Ia) {
var Ja = (xa.nomes && xa.nomes[Ia]) || null;
if (!Ja) return String(Ia);
return (Ja.numero ? Ja.numero + " " : "") + C(String(Ja.nome || Ia), 40);
};
if (xa.semLastro && xa.semLastro.length) {
var Ea = xa.semLastro[0], Fa = {}, Ga, Ha = [];
d(xa.semLastro).forEach(function (Ia) { Fa[String(Ia.bNumero || Ia.b)] = (Fa[String(Ia.bNumero || Ia.b)] || 0) + 1; });
for (Ga in Fa) if (b(Fa, Ga)) Ha.push(Ga);
Ha.sort();
ya += '<span class="pill cx-pill-med cx-med-semlastro" title="' +
o("Nada foi mudado no avanço: o número pode estar certo — a obra pode ter sido feita e o boletim recusado por preço. Use [Rever] para decidir tarefa a tarefa.") + '">⚠ ' +
o(xa.semLastro.length + " tarefa(s) com avanço da medição " + Ha.join(", ") + " (" + (Ea.situacao === "reaberta" ? "reaberta" : (Ea.situacao === "rejeitada" ? "rejeitada" : (Ea.situacao === "excluida" ? "excluída" : "fora da conta"))) + ")") +
'</span> <button class="btn sm ghost cx-med-rever" data-acao="crono-avanco-med-rever" data-obra="' + za + '">Rever</button>';
}
if (xa.diarioIlegivel) {
ya += '<span class="pill cx-pill-med cx-med-ilegivel" title="' +
o("A medição não completa tarefa sobre a qual não conseguiu perguntar ao diário. Nada foi lançado e nada foi apagado. Se os diários desta obra abrem normalmente, recarregue o app.") + '">📓 ' +
o("não consegui ler os diários desta obra: " + xa.diarioIlegivel + " tarefa(s) ficaram como estão") + '</span> ';
}
d(xa.diarioChegou).forEach(function (Ia) {
ya += '<span class="pill cx-pill-med cx-med-diario" title="' +
o("O diário mede o que foi FEITO; a medição, o que foi aprovado para pagamento. Quando os dois falam da mesma tarefa, quem planeja costuma querer o do diário.") + '">📓 ' +
o(Da(Ia.id) + " passou a ter lançamento nos diários") + '</span> ' +
'<button class="btn sm ghost" data-acao="crono-avanco-med-usar-diario" data-obra="' + za + '" data-no="' + o(String(Ia.id)) + '">Usar o diário</button> ' +
'<button class="btn sm ghost" data-acao="crono-avanco-med-manter-medicao" data-obra="' + za + '" data-no="' + o(String(Ia.id)) + '">Manter a medição</button>';
});
return ya;
},
_regPrazoMedcc: (function () {
ka.push({
id: "med-avanco", ordem: 25,
quando: function (xa) {
var ya = f();
if (ya && typeof ya.recursos === "function" && ya.recursos().avanco === false) return false;
if (wa._medccApresentando()) return false;
return !!(xa && xa.obra && xa.obra.alvo && xa.obra.alvo.tipo === "plano" && xa.obra.alvo.obra);
},
html: function (xa) {
var ya = e("App"), za = xa.obra.alvo.obra;
if (!ya || typeof ya._medccFaixas !== "function") return "";
var Aa = null;
try { Aa = ya._medccFaixas(String(za.id)); } catch (Ba) { Aa = null; }
if (!Aa) return "";
return wa.medFaixasHtml(Aa);
}
});
ka.sort(function (xa, ya) { return (xa.ordem - ya.ordem) || (xa.id < ya.id ? -1 : (xa.id > ya.id ? 1 : 0)); });
return 1;
})(),
_regFim: 1
};
a.CronoExecUI = wa;
if (typeof module !== "undefined" && module.exports) module.exports = wa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
