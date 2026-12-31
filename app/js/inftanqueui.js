/*RA:a6719557a4367d387b4fcc13897afb08:b78e90437c428c2f88aa5eca8badf316*/
(function (a) {
"use strict";
var b = null;
function c() { return (b && b.ownerDocument) || a.document; }
function d(eb, fb) { if (a.InfJanela) a.InfJanela.ouvir("inf-tanque", eb, fb); else a.addEventListener(eb, fb); }
function e() { return a.InfTanque || null; }
function f() { return a.BIM || null; }
function g() { return a.InfTanqueAuto || null; }
function h() { return a.InfTanqueCotas || null; }
function i() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (eb) { return false; } }
function j(eb) { return Array.isArray(eb) ? eb : []; }
function k(eb) { return eb == null ? "" : String(eb); }
function l(eb) { return k(eb).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m(eb) { return typeof eb === "number" && isFinite(eb); }
function n(eb, fb) { var gb = Number(eb); return eb != null && eb !== "" && isFinite(gb) ? gb.toFixed(fb == null ? 2 : fb).replace(".", ",") : "—"; }
function o(eb) { var fb = Number(String(eb == null ? "" : eb).replace(",", ".")); return isFinite(fb) && String(eb).trim() !== "" ? fb : NaN; }
function p(eb) { return c().getElementById(eb); }
function q(eb, fb) { try { if (a.UI && a.UI.toast) a.UI.toast(eb, fb || "ok"); } catch (gb) {} }
function r() { var eb = f(), fb = eb && eb.editarEstado ? eb.editarEstado() : null; return fb ? fb.estado : null; }
function s(eb) { return JSON.parse(JSON.stringify(eb)); }
function t(eb) { return Math.round(eb * 100) / 100; }
var u = ["cotaFundo", "cotaNA", "profMax", "declFundo", "dirFundo", "taludeInt", "taludeExt", "crista", "bordaLivre", "fonteCriterio", "fh", "espessuraVegetal", "revTipo", "revAbr", "revEsp"];
var v = ["cx", "cz", "comp", "larg", "giro"];
var w = ["Q", "perdas"];
var x = ["fonte", "K", "a", "b", "c", "Tr", "duracaoMin", "passoMin", "mmh", "n", "cn", "dx", "tFimMin"];
var y = ["Q", "areaHa", "C", "CN", "tc", "cargaMax", "cotaSoleira", "L", "cotaTubo", "Cw"];
var z = ["evap", "chuva", "infilt", "abast"];
function A(eb, fb) { var gb = {}; eb.forEach(function (hb) { gb[hb] = fb && fb[hb] != null ? fb[hb] : ""; }); return gb; }
var B = {
aberto: false, id: "tanque1", nome: "Tanque escavado", aba: "planta", ferr: "ret", cont: { tipo: "retangulo", pts: [] }, r: A(v), p: A(u, { revAbr: "fundo-talude-total" }), grade: { on: false, passo: "10" }, linha: null, linha0: null, solo: "", veiculo: false, orig: {}, auto: false, ajuda: "",
enc: A(w), ch: A(x, { dx: "1" }), ex: A(y), bal: A(z), poli: [], quina: null, mouse: null, dreno: null,
alertas: [], res: null, encR: null, chR: null, exR: null, balR: null, v: null, msg: [], cena: null, sujo: false, memorial: "", folhas: null, raioX: true, nivel3d: null
};
function C() { var eb = r(), fb = a.BimTerreno; try { var gb = eb && eb.terreno; if (gb && j(gb.topos).length && fb && fb.superficieDe) { var hb = fb.superficieDe(eb, gb.topos[0].id); return hb && hb.ok ? hb : null; } } catch (ib) {} return null; }
function D() { var eb = C(), fb = a.BimTerreno; if (eb && fb && fb.cota) return function (gb, hb) { var ib = fb.cota(eb, gb, hb); return ib == null || !isFinite(ib) ? null : ib; }; return null; }
function E() { var eb = C(), fb = Infinity, gb = -Infinity, hb = Infinity, ib = -Infinity; if (!eb) return null; j(eb.P).forEach(function (jb) { if (jb[0] < fb) fb = jb[0]; if (jb[0] > gb) gb = jb[0]; if (jb[1] < hb) hb = jb[1]; if (jb[1] > ib) ib = jb[1]; }); return isFinite(fb) ? [fb, hb, gb, ib] : null; }
function F(eb, fb) { var gb = f(), hb = []; try { hb = gb && gb.editarOps ? gb.editarOps() : []; } catch (kb) {} var ib = {}, jb = {}; j(hb).forEach(function (kb) { if (kb.op === eb && kb.id != null) ib[kb.id] = kb; else if (kb.op === fb && kb.alvo != null) jb[kb.alvo] = 1; }); return Object.keys(ib).filter(function (kb) { return !jb[kb]; }).map(function (kb) { return ib[kb]; }); }
function G(eb, fb) { var gb = {}; fb.forEach(function (hb) { var ib = o(eb[hb]); if (m(ib)) gb[hb] = ib; }); return gb; }
function H() { return G(B.r, v); }
function I() {
var eb = e(); if (!eb) return null;
if (B.cont.tipo === "retangulo") { var fb = H(); fb.giro = fb.giro || 0; var gb = eb.retanguloPontos(fb); return gb; }
return B.cont.pts.length >= 3 ? B.cont.pts : null;
}
function J() {
var eb = G(B.p, ["cotaFundo", "cotaNA", "profMax", "declFundo", "dirFundo", "taludeInt", "taludeExt", "crista", "bordaLivre", "fh", "espessuraVegetal"]);
if (B.cont.tipo === "retangulo") { var fb = H(); fb.tipo = "retangulo"; if (fb.giro == null) fb.giro = 0; eb.contorno = fb; } else eb.contorno = { tipo: "poligono", pts: s(B.cont.pts) };
eb.fonteCriterio = B.p.fonteCriterio; eb.origemCriterios = s(B.orig);
if (B.p.revTipo.trim() && !/^sem revestimento/i.test(B.p.revTipo.trim())) { eb.revestimento = { tipo: B.p.revTipo.trim(), abrangencia: B.p.revAbr }; var gb = o(B.p.revEsp); if (m(gb)) eb.revestimento.espessura = gb; }
return eb;
}
function K() { B.alertas = []; B.res = null; B.encR = null; B.chR = null; B.exR = null; B.balR = null; B.memorial = ""; B.folhas = null; B.sujo = true; if (B.cena) $a(true); }
function L(eb) { B.msg = eb ? (Array.isArray(eb) ? eb : [eb]) : []; var fb = p("it-msg"); if (fb) fb.textContent = B.msg.join("\n"); }
function M() {
var eb = e(), fb = C();
if (!eb) { L("O motor do tanque não carregou."); return false; }
if (!fb) { L("Não há terreno medido na obra: crie a superfície (aba Massa e terreno) antes de calcular o tanque."); return false; }
var gb = eb.calcular(fb, J(), { passosCurva: 24 });
B.res = gb; B.encR = null; B.chR = null; B.exR = null; B.balR = null; B.memorial = ""; B.folhas = null; B.alertas = [];
if (gb.ok && g()) {
try { var hb = g().sugestaoFundo(ia()); B.alertas = g().alertas(gb.g, D(), gb.alturas && gb.alturas.aterroMax, hb); } catch (ib) { B.alertas = []; }
gb.avisos = B.alertas.concat(j(gb.avisos));
}
if (!gb.ok) { L([gb.motivo].concat(j(gb.pendencias).filter(function (ib) { return ib !== gb.motivo; }))); ab(); return false; }
L([].concat(B.alertas, ["Tanque calculado: escavação " + n(gb.volumes.escavacao, 1) + " m³, aterro " + n(gb.volumes.aterro, 1) + " m³, volume d'água no NA " + n(gb.agua.volume, 1) + " m³."], j(gb.avisos).filter(function (ib) { return B.alertas.indexOf(ib) < 0; }), j(gb.pendencias).map(function (ib) { return "Pendência: " + ib; })));
ab(); return true;
}
function N() { if (B.res && B.res.ok) return true; return M(); }
function O() { var eb = G(B.ch, ["K", "a", "b", "c"]); eb.fonte = B.ch.fonte; return eb; }
function P() { var eb = G(B.ex, ["L", "cotaSoleira", "Cw"]); return eb; }
function Q() { if (!N()) return; var eb = e(); B.encR = eb.encher(B.res, o(B.enc.Q), o(B.enc.perdas)); L(B.encR.ok ? (B.encR.enche ? "Tempo de enchimento: " + n(B.encR.horas, 1) + " h (" + n(B.encR.dias, 2) + " dia(s))." : B.encR.aviso) : B.encR.motivo); ab(); }
function R() {
if (!N()) return; var eb = e(), fb = C(); L("Simulando a chuva sobre a superfície escavada (INF-H1)... pode levar alguns segundos."); B.chR = { rodando: true };
ab();
a.setTimeout(function () {
var gb = { chuva: { fonte: B.ch.fonte, duracaoMin: o(B.ch.duracaoMin), passoMin: o(B.ch.passoMin), Tr: o(B.ch.Tr), idf: O() }, material: { n: o(B.ch.n), cn: o(B.ch.cn) }, dx: o(B.ch.dx) || 1, extravasor: P() };
var hb = o(B.ch.mmh); if (m(hb) && hb > 0) gb.chuva.mmh = hb;
var ib = o(B.ch.tFimMin); if (m(ib) && ib > 0) gb.tFimMin = ib;
try { B.chR = eb.chuva(fb, B.res, gb); } catch (jb) { B.chR = { ok: false, motivo: "A simulação falhou: " + jb.message, pendencias: [] }; }
B.sujo = true;
L(B.chR.ok ? ["Chuva simulada: extravasou " + n(B.chR.extravasado, 1) + " m³, nível máximo " + n(B.chR.nivelMax, 2) + " m" + (B.chR.passaDaCrista ? " (TRANSBORDA)" : "") + "."].concat(j(B.chR.avisos)) : [B.chR.motivo].concat(j(B.chR.pendencias).filter(function (jb) { return jb !== B.chR.motivo; })));
ab();
}, 40);
}
function S() {
if (!N()) return; var eb = e(), fb = G(B.ex, ["Q", "cargaMax", "cotaSoleira", "L", "cotaTubo", "Cw"]), gb = G(B.ex, ["areaHa", "C", "CN", "tc"]);
if (gb.areaHa > 0) fb.bacia = gb; fb.idf = O(); fb.Tr = o(B.ch.Tr); fb.metodo = "auto";
B.exR = eb.extravasor(B.res, fb); B.sujo = true; L(B.exR.ok ? ["Extravasor: vazão de pico " + n(B.exR.Q, 3) + " m³/s" + (B.exR.vertedorDimensionado ? "; largura mínima do vertedor " + n(B.exR.vertedorDimensionado.L, 2) + " m." : ".")].concat(j(B.exR.avisos)) : [B.exR.motivo].concat(j(B.exR.pendencias).filter(function (hb) { return hb !== B.exR.motivo; }))); ab();
}
function T(eb) { return k(eb).split(/[;\s]+/).filter(function (fb) { return fb !== ""; }).map(o); }
function U() {
if (!N()) return; var eb = e();
B.balR = eb.balancoMensal(B.res, { evapMm: T(B.bal.evap), chuvaMm: T(B.bal.chuva), infiltMmDia: o(B.bal.infilt), abastLps: o(B.bal.abast) }); B.sujo = true;
L(B.balR.ok ? ["Balanço mensal calculado (área do espelho constante no NA)."].concat(j(B.balR.avisos)) : [B.balR.motivo].concat(j(B.balR.pendencias).filter(function (fb) { return fb !== B.balR.motivo; }))); ab();
}
function V() { var eb = r(); return { nome: B.nome, res: B.res, S: C(), par: J(), encher: B.encR && B.encR.ok ? B.encR : null, chuva: B.chR && B.chR.ok ? B.chR : null, extravasor: B.exR && B.exR.ok ? B.exR : null, balanco: B.balR && B.balR.ok ? B.balR : null, obra: eb && eb.obra ? eb.obra : null }; }
function W(eb, fb, gb) {
try { var hb = new a.Blob([fb], { type: gb || "text/plain;charset=utf-8" }), ib = c().createElement("a"); ib.href = a.URL.createObjectURL(hb); ib.download = eb; c().body.appendChild(ib); ib.click(); a.setTimeout(function () { try { c().body.removeChild(ib); a.URL.revokeObjectURL(ib.href); } catch (jb) {} }, 500); return true; } catch (jb) { return false; }
}
function X(eb) {
if (!N()) return; var fb = a.InfTanqueMemorial; if (!fb) { L("O módulo do memorial não carregou."); return; }
var gb = V(), hb = fb.gerar(gb, { obra: gb.obra || {} });
if (!hb.ok) { L(hb.motivo || "Memorial não gerado."); return; }
B.memorial = hb.html; B.pendMemorial = j(hb.pendencias);
if (eb) { try { var ib = a.open("", "_blank"); if (ib) { ib.document.write(hb.html); ib.document.close(); } else W("memorial-tanque.html", hb.html, "text/html;charset=utf-8"); } catch (jb) { W("memorial-tanque.html", hb.html, "text/html;charset=utf-8"); } }
L(["Memorial gerado (" + B.pendMemorial.length + " pendência(s) declarada(s))."]); ab();
}
function Y() {
if (!N()) return; var eb = a.InfTanquePranchas, fb = a.SvgPdf; if (!eb) { L("O módulo das pranchas não carregou."); return; }
var gb = V(), hb = r(), ib = eb.gerar(gb, { obra: hb && hb.obra && hb.obra.nome ? hb.obra.nome : "", empresa: "RA Engenharia" });
if (!ib.ok) { L(j(ib.avisos).length ? ib.avisos : "Pranchas não geradas."); return; }
B.folhas = ib.folhas;
if (!fb) { L("O gerador de PDF não carregou."); return; }
W("pranchas-tanque.pdf", fb.pdf(ib.folhas.map(function (jb) { return jb.svg; }), { titulo: "Tanque escavado" }), "application/pdf"); L(["Pranchas geradas: " + ib.folhas.length + " folha(s)."].concat(j(ib.avisos)));
}
function Z() {
var eb = f(), fb = { op: "infTanque", id: B.id, nome: B.nome, cont: s(B.cont), r: s(B.r), p: s(B.p), solo: B.solo, veiculo: B.veiculo, orig: s(B.orig), auto: B.auto, dreno: B.dreno, enc: s(B.enc), ch: s(B.ch), ex: s(B.ex), bal: s(B.bal) };
try { if (eb && eb.instOp) { eb.instOp(fb); B.sujo = false; q("Tanque salvo na obra."); return true; } } catch (gb) { L("Não foi possível salvar: " + gb.message); return false; }
L("O projeto não está aberto: o tanque não foi salvo na obra."); return false;
}
function _() {
var eb = F("infTanque", "infTanqueApagar"), fb = eb.filter(function (gb) { return gb.id === B.id; })[0] || eb[eb.length - 1]; if (!fb) return false;
B.id = fb.id; B.nome = fb.nome || B.nome; B.cont = fb.cont ? s(fb.cont) : B.cont; B.r = A(v, fb.r); B.p = A(u, fb.p); B.solo = fb.solo != null ? fb.solo : B.solo; B.veiculo = fb.veiculo === true; B.orig = fb.orig ? s(fb.orig) : {}; B.auto = fb.auto === true; B.dreno = fb.dreno || null;
B.enc = A(w, fb.enc); B.ch = A(x, fb.ch); B.ex = A(y, fb.ex); B.bal = A(z, fb.bal); return true;
}
function $() {
if (p("inf-tanque-css")) return;
var eb = c().createElement("style"); eb.id = "inf-tanque-css";
eb.textContent =
"#inf-tanque{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1380px,calc(100vw - 20px));height:min(830px,calc(100vh - 56px));background:#fff;color:#1c2733;border:1px solid #7fa0c4;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
"#inf-tanque .it-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#0f5a73,#1f8aa6);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-tanque .it-topo span{flex:1}#inf-tanque .it-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
"#inf-tanque .it-corpo{flex:1;display:flex;min-height:0}#inf-tanque .it-esq{width:350px;border-right:1px solid #cfe1e8;overflow:auto;padding:8px 12px 14px;background:#f3f9fb}#inf-tanque .it-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
"#inf-tanque h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#1d6b82}" +
"#inf-tanque select,#inf-tanque input[type=text],#inf-tanque textarea{font:inherit;padding:2px 4px;border:1px solid #92b7c4;border-radius:4px;background:#fff;color:#1c2733;box-sizing:border-box}" +
"#inf-tanque .it-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-tanque .it-l label{width:150px;color:#2f5260;flex:none;font-size:12px}#inf-tanque .it-l input[type=text]{width:80px}#inf-tanque .it-l input.it-w{flex:1;width:auto}" +
"#inf-tanque .it-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #84aebd;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#16313c}#inf-tanque .it-bt:hover{background:#e1f0f5}#inf-tanque .it-bt.on{background:#0f5a73;color:#fff;border-color:#0f5a73}#inf-tanque .it-bt.pri{background:#0f6b3a;color:#fff;border-color:#0f6b3a}" +
"#inf-tanque .it-abas{display:flex;gap:4px;padding:7px 10px;border-bottom:1px solid #cfe1e8;flex-wrap:wrap;background:#fbfeff}" +
"#inf-tanque .it-vista{flex:1;min-height:0;position:relative;background:#f4f8fa;overflow:hidden}#inf-tanque canvas.it-cv{position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair}#inf-tanque .it-tab{position:absolute;left:0;top:0;right:0;bottom:0;overflow:auto;padding:8px 12px;background:#fff}" +
"#inf-tanque .it-leg{position:absolute;right:10px;top:10px;background:rgba(255,255,255,.94);border:1px solid #92b7c4;border-radius:8px;padding:6px 10px;min-width:210px;font-size:11px}" +
"#inf-tanque table.it-t{border-collapse:collapse;font-size:12px}#inf-tanque table.it-t td,#inf-tanque table.it-t th{border-bottom:1px solid #d6e5ea;padding:2px 7px;text-align:right;white-space:nowrap}#inf-tanque table.it-t th{background:#e2eef2;position:sticky;top:0}#inf-tanque table.it-t td:first-child,#inf-tanque table.it-t th:first-child{text-align:left}" +
"#inf-tanque .it-msg{padding:6px 12px;border-top:1px solid #cfe1e8;min-height:34px;max-height:92px;overflow:auto;font-size:12px;color:#16313c;white-space:pre-wrap}#inf-tanque .it-pend{color:#8a4b00;font-size:12px;margin:2px 0}#inf-tanque .it-ok{color:#1d6b32}#inf-tanque .it-ruim{color:#a00000;font-weight:600}#inf-tanque .it-dica{color:#2f5260;font-size:11px;margin:2px 0 4px}" +
"#inf-tanque .it-grande{display:block;width:100%;margin:6px 0;padding:9px 10px;font-size:14px;font-weight:600}#inf-tanque .it-veic{font-size:12px;color:#2f5260}#inf-tanque .it-veic input{margin:0}" +
"#inf-tanque .it-q{flex:none;width:20px;height:20px;border-radius:50%;border:1px solid #1d6b82;background:#fff;color:#1d6b82;font:700 12px/1 'Segoe UI',Arial,sans-serif;cursor:pointer;padding:0}#inf-tanque .it-q:hover{background:#1d6b82;color:#fff}" +
"#inf-tanque input.it-v-auto{background:#e8f5ec}#inf-tanque input.it-v-premissa{background:#fff3d1}#inf-tanque input.it-v-editado{background:#e6ecfa}" +
"#inf-tanque .it-selo{margin:-1px 0 5px 0;font-size:10.5px;line-height:1.25;color:#47606b}#inf-tanque .it-selo b{display:inline-block;white-space:nowrap;padding:0 6px;border-radius:8px;color:#fff;background:#2e7d4f;font-weight:600}#inf-tanque .it-s-premissa b{background:#b36b00}#inf-tanque .it-s-editado b{background:#3c5aa6}" +
"#inf-tanque .it-aj{margin:4px 0 8px;padding:6px 8px;border:1px solid #92b7c4;border-radius:6px;background:#fff;font-size:11.5px}#inf-tanque .it-aj p{margin:3px 0}#inf-tanque .it-aj svg{display:block;max-width:100%;height:auto;margin-bottom:4px}" +
"#inf-tanque .it-cota{position:absolute;left:10px;bottom:10px;background:rgba(255,255,255,.94);border:1px solid #92b7c4;border-radius:8px;padding:4px 9px;font-size:12px;color:#16313c;pointer-events:none}#inf-tanque .it-dica-cur{position:absolute;display:none;pointer-events:none;background:#16313c;color:#fff;border-radius:4px;padding:2px 7px;font-size:12px;white-space:nowrap;z-index:5;box-shadow:0 2px 6px rgba(0,0,0,.3)}#inf-tanque .it-sug{margin:-1px 0 6px 0;font-size:11px;line-height:1.3;color:#16313c;background:#eef6f9;border:1px solid #cfe1e8;border-radius:5px;padding:3px 6px}#inf-tanque .it-alerta{margin:6px 0;padding:6px 8px;border:2px solid #b00020;background:#fdecee;color:#7a0016;border-radius:6px;font-size:12px;font-weight:600}" +
"#inf-tanque .it-oferta{margin:6px 0;padding:6px 8px;border:1px solid #c9a227;background:#fff8dc;border-radius:6px;font-size:12px}#inf-tanque .it-pl{margin:3px 0 0 16px;padding:0}#inf-tanque .it-pl li{margin:2px 0}" +
"#inf-tanque-cena{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99985;display:none;align-items:center;gap:8px;padding:8px 12px;background:rgba(255,255,255,.96);color:#16313c;border:1px solid #7fa0c4;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:13px/1.3 'Segoe UI',Arial,sans-serif}" +
"#inf-tanque-cena button{font:inherit;padding:4px 9px;border:1px solid #84aebd;border-radius:6px;background:#fff;cursor:pointer}";
c().head.appendChild(eb);
}
function aa() {
var eb = c(); $();
var fb = p("inf-tanque"); if (fb) return fb;
fb = eb.createElement("div"); fb.id = "inf-tanque"; b = fb;
fb.innerHTML = "<div class='it-topo'><span>Tanque escavado / lago — piscicultura: volumes, água e testes</span><button class='it-x' data-it='fechar' title='Fechar'>&times;</button></div>" +
"<div class='it-corpo'><div class='it-esq' id='it-esq'></div><div class='it-dir'><div class='it-abas' id='it-abas'></div>" +
"<div class='it-vista' id='it-vista'><canvas class='it-cv' id='it-cv'></canvas><div class='it-tab' id='it-tab' style='display:none'></div><div class='it-leg' id='it-leg'></div><div class='it-cota' id='it-cota'></div><div class='it-dica-cur' id='it-dica-cur'></div></div>" +
"<div class='it-msg' id='it-msg'></div></div></div>";
eb.body.appendChild(fb);
fb.addEventListener("click", function (hb) {
var ib = hb.target; if (ib && (ib.tagName === "SELECT" || ib.tagName === "INPUT" || ib.tagName === "OPTION" || ib.tagName === "CANVAS" || ib.tagName === "TEXTAREA" || ib.tagName === "IFRAME")) return;
while (ib && ib !== fb && !(ib.getAttribute && ib.getAttribute("data-it"))) ib = ib.parentNode;
if (ib && ib !== fb && ib.getAttribute) Sa(ib.getAttribute("data-it"), ib);
});
fb.addEventListener("change", function (hb) { var ib = hb.target; if (ib && ib.getAttribute && ib.getAttribute("data-itc")) wa(ib.getAttribute("data-itc"), ib); });
fb.addEventListener("focusin", function (hb) { var ib = hb.target, jb = ib && ib.getAttribute ? ib.getAttribute("data-itc") : null, kb = jb && /^p_(.+)$/.exec(jb); if (B.ajuda && kb && kb[1] !== B.ajuda && g() && g().AJUDA[kb[1]]) { B.ajuda = kb[1]; va(); } });
var gb = p("it-cv");
gb.addEventListener("mousedown", function (hb) { La(hb, "down"); }); gb.addEventListener("mousemove", function (hb) { La(hb, "move"); });
d("resize", function () { if (B.aberto) Ea(); });
return fb;
}
function ba(eb, fb, gb, hb, ib) { return "<div class='it-l'><label title='" + l(hb || "") + "'>" + l(eb) + "</label><input type='text' data-itc='" + fb + "' value='" + l(gb) + "' placeholder='" + l(ib || "") + "'></div>"; }
function ca(eb, fb, gb, hb) { return "<div class='it-l'><label>" + l(eb) + "</label><input type='text' class='it-w' data-itc='" + fb + "' value='" + l(gb) + "' placeholder='" + l(hb || "") + "'></div>"; }
function da(eb, fb, gb, hb) { return "<div class='it-l'><label>" + l(eb) + "</label><select data-itc='" + fb + "'>" + hb.map(function (ib) { return "<option value='" + l(ib[0]) + "'" + (String(gb) === String(ib[0]) ? " selected" : "") + ">" + l(ib[1]) + "</option>"; }).join("") + "</select></div>"; }
function ea(eb) { return eb ? n(eb[0], 1) + " a " + n(eb[1], 1) : "—"; }
function fa() {
var eb = e(); if (!eb) return ""; var fb = o(B.p.cotaFundo), gb = o(B.p.cotaNA), hb = o(B.p.profMax), ib = m(gb) && m(fb) ? gb - fb : hb; if (!m(ib) || !(ib > 0)) return "Informe a cota do fundo e o NA (ou a profundidade) para ver a faixa da Tabela 3.";
var jb = eb.faixaTabela3(ib), kb = eb.CRITERIOS_EMBRAPA.tabela3, lb = B.solo ? kb.solos[B.solo] : null;
if (!jb) return "Profundidade de " + n(ib, 2) + " m fora das faixas da Tabela 3 (1,0 a 2,5 m): sem faixa de referência.";
return "Referência, NÃO preenchida (" + kb.doc + ", Tabela " + kb.tabela + ", p. " + kb.pagina + "): profundidade " + ea(jb.prof) + " m → crista " + ea(jb.crista) + " m, borda livre " + ea(jb.bordaLivre) + " m" + (lb ? "; solo " + lb.rotulo + ": talude interno " + ea(lb.interno) + ":1, externo " + ea(lb.externo) + ":1." : ". Escolha o solo para ver os taludes.");
}
var ga = ["cotaFundo", "cotaNA", "profMax", "taludeInt", "taludeExt", "crista", "bordaLivre", "declFundo", "fonteCriterio", "fh", "espessuraVegetal", "revTipo"];
function ha() {
var eb = C(), fb = D(); if (!eb || !fb) return { tem: false, cota: null };
var gb = I(); if (!gb || !gb.length) return { tem: true, cota: null };
if (B.dreno) { var hb = fb(B.dreno[0], B.dreno[1]); if (m(hb)) return { tem: true, cota: hb, onde: "ponto do dreno" }; }
var ib = null; gb.forEach(function (jb) { var kb = fb(jb[0], jb[1]); if (m(kb) && (ib == null || kb < ib)) ib = kb; });
return { tem: true, cota: ib, onde: "ponto mais baixo do contorno" };
}
function ia() { var eb = {}; ga.forEach(function (fb) { eb[fb] = B.p[fb]; }); return { valores: eb, orig: B.orig, solo: B.solo, veiculo: B.veiculo, terreno: ha() }; }
function ja() { var eb = {}; ga.forEach(function (fb) { eb[fb] = B.p[fb]; }); return { valores: eb, orig: B.orig }; }
function ka() { var eb = g(); if (!eb || !B.auto) return null; try { var fb = eb.diferencas(ja(), ia()); return fb.campos.length ? fb : null; } catch (gb) { return null; } }
function la(eb) { ga.forEach(function (fb) { if (eb.valores[fb] != null) B.p[fb] = eb.valores[fb]; }); B.orig = eb.orig; }
function ma() {
var eb = g(); if (!eb) { L("O módulo do preenchimento automático não carregou."); return; }
var fb = eb.preencher(ia()), gb = eb.aplicar(ja(), fb);
la(gb); B.auto = true; K();
var hb = ["Critérios preenchidos com a fonte de cada valor (selo ao lado de cada campo). Profundidade usada: " + fb.profundidade.texto + "."];
if (gb.preservados.length) hb.push("Mantidos como você já tinha digitado: " + gb.preservados.map(eb.rotulo).join(", ") + ".");
fb.pendentes.slice(0, 1).forEach(function (ib) { if (/^Cota do fundo|^Borda livre/.test(ib.item)) hb.push("Pendente: " + ib.item + ". " + ib.explica + " " + ib.quem); });
j(fb.avisos).forEach(function (ib) { hb.push(ib); });
L(hb); ab();
}
function na() {
var eb = g(); if (!eb) return; var fb = eb.diferencas(ja(), ia()); la(fb.aplicado); K();
L(["Critérios atualizados pelos novos dados: " + (fb.campos.length ? fb.campos.map(eb.rotulo).join(", ") : "nada mudou") + "." + (fb.preservados.length ? " Mantidos como você editou: " + fb.preservados.map(eb.rotulo).join(", ") + "." : "")]); ab();
}
function oa() {
var eb = r(), fb = eb && eb.terreno, gb = fb && j(fb.topos)[0], hb = gb && gb.geo;
if (hb && hb.datum) return "Referencial: altitude absoluta em metros, " + hb.datum + " (terreno pelo mapa). O fundo digitado tem de estar nessa mesma altitude.";
return "Referencial: a cota do terreno do projeto, em metros. Se o levantamento foi importado com cota de referência (origem 0), ela é RELATIVA e o fundo deve ser digitado nela; confira com a curva de nível da planta.";
}
function pa() {
var eb = g(); if (!eb) return "";
var fb = eb.sugestaoFundo(ia());
if (!fb.ok) return "<div class='it-sug'>" + l(fb.motivo) + "</div>";
return "<div class='it-sug'>" + l(fb.texto) + " <button class='it-bt' data-it='usar-fundo' title='Põe a cota sugerida no campo, com o selo auto'>usar</button><br><span style='color:#47606b'>" + l(oa()) + "</span></div>";
}
function qa() {
var eb = g(), fb = eb && eb.usarFundo(ia()); if (!fb) { L("Sem terreno medido ou sem contorno: não há sugestão de fundo."); return; }
B.p.cotaFundo = fb.valor; B.orig.cotaFundo = fb.orig;
var gb = eb.preencher(ia()), hb = eb.aplicar(ja(), gb, { campos: ["cotaNA"] }); la(hb);
K(); L(["Cota do fundo " + fb.valor + " m: " + fb.orig.nota + ". O NA operacional foi recalculado se estava vazio ou automático; se você o digitou, confira-o."]); ab();
}
function ra(eb, fb, gb, hb) {
var ib = g(), jb = B.orig[eb], kb = ib && jb ? ib.seloDe(jb) : null, lb = ib && ib.AJUDA[eb], mb = [];
var nb = (hb ? "it-w" : "") + (kb ? " it-v-" + kb.classe : "");
mb.push("<div class='it-l'><label title='" + l(gb || "") + "'>" + l(fb) + "</label><input type='text'" + (nb ? " class='" + nb.trim() + "'" : "") + " data-itc='p_" + eb + "' value='" + l(B.p[eb]) + "'>" + (lb ? "<button class='it-q' data-it='ajuda' data-k='" + eb + "' title='O que é isto?'>?</button>" : "") + "</div>");
if (kb) mb.push("<div class='it-selo it-s-" + kb.classe + "' title='" + l(jb.nota || "") + "'><b>" + l(kb.texto) + "</b>" + (eb === "fonteCriterio" || !jb.nota ? "" : " — " + l(jb.nota)) + "</div>");
if (lb && B.ajuda === eb) mb.push("<div class='it-aj'>" + (lb.croqui ? ib.croqui(lb.croqui) : "") + "<p><b>" + l(lb.rot) + ".</b> " + l(lb.oque) + "</p><p><b>Para que serve:</b> " + l(lb.serve) + "</p><p><b>Se errar:</b> " + l(lb.erro) + "</p><p><b>Valor típico:</b> " + l(lb.tipico) + "</p><p><b>Fonte:</b> " + l(lb.fonte) + "</p><button class='it-bt' data-it='ajuda' data-k='" + eb + "'>Fechar</button></div>");
return mb.join("");
}
function sa() {
var eb = p("it-esq"); if (!eb) return; var fb = [], gb = e(), hb = gb ? gb.CRITERIOS_EMBRAPA : null;
fb.push("<h4>1. Contorno (base do talude interno)</h4>");
[["ret", "Retângulo"], ["pol", "Polígono"], ["dreno", "Dreno"], ["perfil", "Linha de perfil"]].forEach(function (lb) { fb.push("<button class='it-bt" + (B.ferr === lb[0] ? " on" : "") + "' data-it='ferr' data-f='" + lb[0] + "'>" + lb[1] + "</button>"); });
fb.push("<button class='it-bt' data-it='limpar-cont'>Apagar contorno</button>");
fb.push("<div class='it-l'><button class='it-bt" + (B.grade.on ? " on" : "") + "' data-it='grade' title='Escreve a cota do terreno a cada N m sobre o contorno e em volta (planta de pontos cotados)'>Grade de cotas</button><label style='width:auto'>a cada</label><input type='text' data-itc='g_passo' value='" + l(B.grade.passo) + "' style='width:44px'><span>m</span></div>");
fb.push("<div class='it-pend'>" + ({ ret: "Dois cliques: cantos opostos (depois ajuste o giro).", pol: "Clique em cada vértice (contorno convexo); depois Fechar contorno.", dreno: "Clique no ponto do dreno (monge): o fundo cai do lado oposto para ele.", perfil: "Dois cliques: início e fim da linha. Abre o gráfico do perfil do terreno (aba Perfil)." }[B.ferr] || "") + "</div>");
if (B.ferr === "pol") fb.push("<button class='it-bt pri' data-it='fechar-pol'>Fechar contorno (" + B.poli.length + " vértices)</button><button class='it-bt' data-it='cancelar-pol'>Cancelar</button>");
if (B.cont.tipo === "retangulo") { fb.push(ba("Centro x (m)", "r_cx", B.r.cx)); fb.push(ba("Centro z (m)", "r_cz", B.r.cz)); fb.push(ba("Comprimento (m)", "r_comp", B.r.comp)); fb.push(ba("Largura (m)", "r_larg", B.r.larg)); fb.push(ba("Giro (graus)", "r_giro", B.r.giro, "Rotação do retângulo em torno do centro")); }
else fb.push("<div class='it-dica'>Polígono com " + B.cont.pts.length + " vértices.</div>");
var ib = g(), jb = ka();
fb.push("<h4>2. Fundo e nível d'água</h4>");
fb.push(ra("cotaFundo", "Cota do fundo no dreno (m)", "Ponto mais fundo, junto ao monge")); fb.push(pa());
fb.push(ra("cotaNA", "Cota do NA operacional (m)", "")); fb.push(ra("profMax", "ou profundidade máx. (m)", "Vale se a cota do NA estiver vazia: NA = fundo + profundidade"));
fb.push(ra("declFundo", "Declividade do fundo (m/m)", "0 = fundo plano")); fb.push(ba("Direção do dreno (graus)", "p_dirFundo", B.p.dirFundo, "A partir de +x para +z; o ferramenta Dreno preenche"));
if (hb) fb.push("<div class='it-dica'>Faixas lidas: fundo 0,5 a 2 % (" + l(hb.declFundo2015.doc) + ", p. " + hb.declFundo2015.pagina + "); 0,5 a 3 % (" + l(hb.declFundo2013.doc) + ", p. " + hb.declFundo2013.pagina + ").</div>");
fb.push("<h4>3. Critérios (o número só entra quando você clica, sempre com a fonte)</h4>");
if (ib) {
fb.push("<button class='it-bt pri it-grande' data-it='auto' title='Preenche de uma vez o fundo, o NA, os taludes, a crista, a borda livre, a declividade, a fonte e as premissas da seção 4, cada um com a fonte. O que você já digitou ou editou não é trocado.'>Preencher automaticamente (Embrapa)</button>");
fb.push("<label class='it-l it-veic'><input type='checkbox' data-itc='veiculo'" + (B.veiculo ? " checked" : "") + "> Passagem de veículo no dique (crista de 5 m, Embrapa 2015 p. 17)</label>");
if (jb) fb.push("<div class='it-oferta'>Os dados mudaram (solo, profundidade, veículo ou terreno). Atualizar pelos novos dados? <button class='it-bt pri' data-it='atualizar-auto'>Atualizar</button><div class='it-dica'>Muda: " + l(jb.campos.map(ib.rotulo).join(", ")) + "." + (jb.preservados.length ? " Mantidos como você editou: " + l(jb.preservados.map(ib.rotulo).join(", ")) + "." : "") + "</div></div>");
}
fb.push(ra("taludeInt", "Talude interno (H:V)", "")); fb.push(ra("taludeExt", "Talude externo (H:V)", "")); fb.push(ra("crista", "Largura da crista (m)", "")); fb.push(ra("bordaLivre", "Borda livre (m)", ""));
fb.push(ra("fonteCriterio", "Fonte dos critérios", "documento, tabela e página", true));
if (hb) {
fb.push("<button class='it-bt' data-it='emb2015' title='Preenche só os dois taludes com a proporção impressa no manual da Embrapa (2015, p. 17); edite se o projeto pedir outro'>Só os taludes Embrapa 2015 (3:1 e 2:1, p. 17)</button>");
fb.push(da("Solo (taludes da Tabela 3)", "solo", B.solo, [["", "— não escolhido (Embrapa 2015) —"]].concat(Object.keys(hb.tabela3.solos).map(function (lb) { return [lb, hb.tabela3.solos[lb].rotulo]; }))));
fb.push("<div class='it-dica'>" + l(fa()) + "</div>");
if (B.auto && ib) {
var kb = ib.preencher(ia()).pendentes;
fb.push("<div class='it-pend'><b>Segue pendente (nenhuma fonte tem número):</b><ul class='it-pl'>" + kb.map(function (lb) { return "<li><b>" + l(lb.item) + ".</b> " + l(lb.explica) + " <i>Quem resolve: " + l(lb.quem) + "</i></li>"; }).join("") + "</ul></div>");
} else fb.push("<div class='it-pend'>Sem número em nenhuma das duas fontes: " + l(hb.pendentes.join("; ")) + ".</div>");
}
fb.push("<h4>4. Terraplenagem e acabamento</h4>");
fb.push(ra("fh", "Fh (empolamento/compact.)", "Fator de homogeneização: m³ de corte por m³ de aterro compactado")); fb.push(ra("espessuraVegetal", "Camada vegetal (m)", "Opcional: decapagem da área de intervenção"));
fb.push(ra("revTipo", "Revestimento (tipo)", "opcional", true)); fb.push("<button class='it-bt' data-it='geomembrana' title='Troca o padrão (sem revestimento) por geomembrana; a espessura vem do fabricante e fica por sua conta'>Usar geomembrana (opção)</button>"); fb.push(da("Abrangência", "p_revAbr", B.p.revAbr, [["fundo-talude-total", "Fundo e talude inteiro"], ["fundo-talude-molhado", "Fundo e talude molhado"], ["talude", "Só talude"]])); fb.push(ba("Espessura (m)", "p_revEsp", B.p.revEsp));
fb.push("<h4>Etapas e saídas</h4>");
if (B.alertas.length) fb.push("<div class='it-alerta'>" + B.alertas.map(l).join("<br><br>") + "</div>");
fb.push("<button class='it-bt pri' data-it='calcular'>Calcular tanque</button><button class='it-bt' data-it='cena3d'>Ver na cena 3D</button><button class='it-bt' data-it='memorial'>Memorial</button><button class='it-bt' data-it='pranchas'>Pranchas (PDF)</button>");
fb.push("<h4>Projeto</h4><button class='it-bt' data-it='novo'>Novo tanque</button><button class='it-bt' data-it='salvar'>Salvar na obra</button>");
eb.innerHTML = fb.join("");
}
var ta = [["planta", "Planta"], ["volumes", "Volumes"], ["curva", "Curva cota-volume"], ["encher", "Encher"], ["chuva", "Chuva"], ["extravasor", "Extravasor"], ["balanco", "Balanço mensal"], ["perfil", "Perfil"], ["memorial", "Memorial"]];
function ua() { var eb = p("it-abas"); if (!eb) return; eb.innerHTML = ta.map(function (fb) { return "<button class='it-bt" + (B.aba === fb[0] ? " on" : "") + "' data-it='aba' data-a='" + fb[0] + "'>" + fb[1] + "</button>"; }).join(""); }
function va() { var eb = c().activeElement, fb = eb && eb.getAttribute ? eb.getAttribute("data-itc") : null; sa(); if (fb) { var gb = c().querySelector("#it-esq [data-itc='" + fb + "']"); if (gb && gb.focus) gb.focus(); } }
function wa(eb, fb) {
var gb = fb.value;
if (eb === "solo") { B.solo = gb; B.sujo = true; va(); return; }
if (eb === "veiculo") { B.veiculo = !!fb.checked; B.sujo = true; va(); return; }
var hb = /^([a-z]+)_(.+)$/.exec(eb), ib = hb ? hb[1] : "", jb = hb ? hb[2] : eb;
if (ib === "g") { B.grade.passo = gb; Ea(); return; }
if (ib === "p") { B.p[jb] = gb; if (B.orig[jb] && g()) B.orig = g().editar(B.orig, jb, gb); K(); va(); Ea(); return; }
if (ib === "r") { B.r[jb] = gb; K(); va(); Ea(); return; }
var kb = { e: B.enc, c: B.ch, x: B.ex, b: B.bal }[ib]; if (kb) { kb[jb] = gb; B.sujo = true; if (ib === "e") B.encR = null; if (ib === "c") B.chR = null; if (ib === "x") B.exR = null; if (ib === "b") B.balR = null; if (ib === "x") B.chR = null; }
}
function xa() {
var eb = E(), fb = I(), gb = Infinity, hb = Infinity, ib = -Infinity, jb = -Infinity;
if (eb) { gb = eb[0]; hb = eb[1]; ib = eb[2]; jb = eb[3]; }
(fb || B.poli).forEach(function (kb) { gb = Math.min(gb, kb[0] - 10); hb = Math.min(hb, kb[1] - 10); ib = Math.max(ib, kb[0] + 10); jb = Math.max(jb, kb[1] + 10); });
return isFinite(gb) ? [gb, hb, ib, jb] : [-50, -50, 50, 50];
}
function ya(eb, fb, gb) { var hb = 30, ib = Math.max(gb[2] - gb[0], 20), jb = Math.max(gb[3] - gb[1], 20), kb = Math.min((eb - 2 * hb) / ib, (fb - 2 * hb) / jb); if (!(kb > 0)) kb = 1; return { k: kb, ox: gb[0] - (eb / kb - ib) / 2, oz: gb[1] - (fb / kb - jb) / 2, w: eb, h: fb }; }
function za(eb, fb, gb) { return [(fb - eb.ox) * eb.k, (gb - eb.oz) * eb.k]; }
function Aa(eb, fb, gb) { return [fb / eb.k + eb.ox, gb / eb.k + eb.oz]; }
function Ba() { var eb = p("it-cv"), fb = eb.getBoundingClientRect(), gb = Math.max(200, Math.round(fb.width)), hb = Math.max(150, Math.round(fb.height)); if (eb.width !== gb || eb.height !== hb) { eb.width = gb; eb.height = hb; } return [gb, hb]; }
function Ca(eb) { var fb = eb.zmax - eb.zmin, gb = [0.05, 0.1, 0.25, 0.5, 1, 2, 5], hb; for (hb = 0; hb < gb.length; hb++) if (fb / gb[hb] <= 24) return gb[hb]; return 5; }
function Da(eb, fb, gb, hb, ib) {
eb.beginPath(); gb.forEach(function (jb, kb) { var lb = za(fb, jb[0], jb[1]); if (kb) eb.lineTo(lb[0], lb[1]); else eb.moveTo(lb[0], lb[1]); }); if (ib !== false) eb.closePath();
if (hb.fill) { eb.fillStyle = hb.fill; eb.fill(); } if (hb.stroke) { eb.strokeStyle = hb.stroke; eb.lineWidth = hb.w || 1; eb.setLineDash(hb.dash || []); eb.stroke(); eb.setLineDash([]); }
}
function Ea() {
var eb = p("it-cv"), fb = p("it-tab"); if (!eb) return;
var gb = B.aba !== "planta"; eb.style.display = gb ? "none" : "block"; fb.style.display = gb ? "block" : "none"; p("it-leg").style.display = B.aba === "planta" ? "block" : "none"; p("it-cota").style.display = B.aba === "planta" ? "block" : "none"; if (B.aba !== "planta") { var hb = p("it-dica-cur"); if (hb) hb.style.display = "none"; }
if (gb) { Qa(); return; }
var ib = Ba(), jb = eb.getContext("2d"), kb = e(), lb = C(); jb.clearRect(0, 0, ib[0], ib[1]); jb.fillStyle = "#f4f8fa"; jb.fillRect(0, 0, ib[0], ib[1]);
var mb = xa(), nb = ya(ib[0], ib[1], mb); B.v = nb;
if (!lb) { jb.fillStyle = "#4b6580"; jb.font = "13px sans-serif"; jb.textAlign = "center"; jb.fillText("Não há terreno medido na obra: crie a superfície na aba Massa e terreno.", ib[0] / 2, ib[1] / 2); Ka(); Ja(); return; }
var ob = Ca(lb), pb = a.BimTerreno;
try { pb.curvas(lb, ob).forEach(function (Bb) { Da(jb, nb, Bb.pts, { stroke: Bb.mestra ? "#7d8a93" : "#b6c0c6", w: Bb.mestra ? 1.2 : 0.7 }, Bb.fechada); }); } catch (Bb) {}
var qb = B.res && B.res.ok ? B.res : null, rb = I();
if (qb) {
var sb = qb.g; Da(jb, nb, sb.Cout, { stroke: "#9a6b2e", w: 1.4, dash: [6, 3] }); Da(jb, nb, sb.C, { stroke: "#b8860b", w: 1.4 });
try { kb.curvasProjeto(qb.pecas, ob).forEach(function (Bb) { var Cb = za(nb, Bb.a[0], Bb.a[1]), Db = za(nb, Bb.b[0], Bb.b[1]); jb.strokeStyle = Bb.tipo === "corte" ? "#a15c2a" : "#c8a440"; jb.lineWidth = 0.9; jb.beginPath(); jb.moveTo(Cb[0], Cb[1]); jb.lineTo(Db[0], Db[1]); jb.stroke(); }); } catch (Bb) {}
if (j(qb.agua.poligonoNA).length >= 3) Da(jb, nb, qb.agua.poligonoNA, { fill: "rgba(40,130,190,.35)", stroke: "#1f6fa0", w: 1.3 });
}
if (rb) Da(jb, nb, rb, { stroke: "#0f5a73", w: 2 });
if (B.poli.length) { Da(jb, nb, B.poli, { stroke: "#1d4ed8", w: 1.5, dash: [5, 3] }, false); B.poli.forEach(function (Bb) { var Cb = za(nb, Bb[0], Bb[1]); jb.fillStyle = "#1d4ed8"; jb.fillRect(Cb[0] - 3, Cb[1] - 3, 6, 6); }); }
if (B.quina) { var tb = B.quina, ub = B.mouse || B.quina; Da(jb, nb, [[tb[0], tb[1]], [ub[0], tb[1]], [ub[0], ub[1]], [tb[0], ub[1]]], { stroke: "#1d4ed8", w: 1.5, dash: [5, 3] }); }
if (rb) { var vb = Fa(rb), wb = o(B.p.dirFundo), xb = za(nb, vb[0], vb[1]); if (m(wb)) { var yb = Math.cos(wb * Math.PI / 180), zb = Math.sin(wb * Math.PI / 180), Ab = [xb[0] + yb * 46, xb[1] + zb * 46]; jb.strokeStyle = "#c2410c"; jb.lineWidth = 2; jb.beginPath(); jb.moveTo(xb[0], xb[1]); jb.lineTo(Ab[0], Ab[1]); jb.stroke(); jb.beginPath(); jb.arc(Ab[0], Ab[1], 5, 0, 7); jb.fillStyle = "#c2410c"; jb.fill(); jb.font = "11px sans-serif"; jb.textAlign = "left"; jb.fillText("dreno", Ab[0] + 8, Ab[1] + 4); } }
Ga(jb, nb); Ha(jb, nb);
Ka(); Ja();
}
function Fa(eb) { var fb = 0, gb = 0; eb.forEach(function (hb) { fb += hb[0]; gb += hb[1]; }); return [fb / eb.length, gb / eb.length]; }
function Ga(eb, fb) {
var gb = h(), hb = D(); if (!B.grade.on || !gb || !hb) return;
var ib = o(B.grade.passo); if (!m(ib) || ib < 0.5) { eb.fillStyle = "#a00000"; eb.font = "11px sans-serif"; eb.textAlign = "left"; eb.fillText("Grade de cotas: passo mínimo 0,5 m", 10, 18); return; }
var jb = I(), kb = E(), lb = 2 * ib, mb = kb;
if (jb) { var nb = Infinity, ob = Infinity, pb = -Infinity, qb = -Infinity; jb.forEach(function (ub) { nb = Math.min(nb, ub[0]); ob = Math.min(ob, ub[1]); pb = Math.max(pb, ub[0]); qb = Math.max(qb, ub[1]); }); mb = [nb - lb, ob - lb, pb + lb, qb + lb]; }
if (!mb) return;
var rb = gb.gradeCotas(hb, mb, ib, 3000); eb.font = "10px 'Segoe UI',Arial,sans-serif"; eb.textAlign = "left"; eb.textBaseline = "alphabetic";
var sb = rb.pts.map(function (ub) { var vb = za(fb, ub.x, ub.z), wb = n(ub.y, 2); return { x: vb[0] + 3, y: vb[1] - 12, w: eb.measureText(wb).width, h: 11, t: wb, sx: vb[0], sy: vb[1] }; });
var tb = gb.semSobreposicao(sb, 1);
sb.forEach(function (ub, vb) { eb.fillStyle = "#0f5a73"; eb.beginPath(); eb.arc(ub.sx, ub.sy, 2, 0, 6.2832); eb.fill(); if (tb[vb]) { eb.fillStyle = "rgba(255,255,255,.75)"; eb.fillRect(ub.x - 1, ub.y, ub.w + 2, 11); eb.fillStyle = "#16313c"; eb.fillText(ub.t, ub.x, ub.y + 9); } });
if (rb.truncado) { eb.fillStyle = "#a00000"; eb.fillText("Grade limitada a 3000 pontos: aumente o passo.", 10, 18); }
}
function Ha(eb, fb) {
var gb = B.linha ? B.linha[0] : B.linha0, hb = B.linha ? B.linha[1] : B.mouse; if (!gb || !hb) return;
var ib = za(fb, gb[0], gb[1]), jb = za(fb, hb[0], hb[1]);
eb.strokeStyle = "#b0238f"; eb.lineWidth = 2; eb.setLineDash(B.linha ? [] : [5, 3]); eb.beginPath(); eb.moveTo(ib[0], ib[1]); eb.lineTo(jb[0], jb[1]); eb.stroke(); eb.setLineDash([]);
eb.fillStyle = "#b0238f"; eb.fillRect(ib[0] - 3, ib[1] - 3, 6, 6); eb.fillRect(jb[0] - 3, jb[1] - 3, 6, 6);
if (B.linha) { eb.font = "11px 'Segoe UI',Arial,sans-serif"; eb.textAlign = "left"; eb.fillText("A", ib[0] + 6, ib[1] - 6); eb.fillText("B", jb[0] + 6, jb[1] - 6); }
}
function Ia(eb, fb, gb) {
var hb = p("it-dica-cur"), ib = D(), jb = p("it-vista"); if (!hb || !jb) return;
if (!ib) { hb.style.display = "none"; return; }
var kb = ib(fb, gb), lb = jb.getBoundingClientRect(); hb.textContent = m(kb) ? "terreno " + n(kb, 2) + " m" : "fora da superfície";
hb.style.left = Math.round(eb.clientX - lb.left + 14) + "px"; hb.style.top = Math.round(eb.clientY - lb.top + 16) + "px"; hb.style.display = "block";
}
function Ja(eb, fb) {
var gb = p("it-cota"); if (!gb) return; var hb = D(), ib = g(), jb = [];
if (!hb) { gb.innerHTML = "Sem terreno medido na obra"; return; }
if (eb != null) { var kb = hb(eb, fb); jb.push("terreno: <b>" + (m(kb) ? n(kb, 2) + " m" : "fora da superfície") + "</b>"); } else jb.push("terreno: passe o mouse");
var lb = I(); if (lb && ib) { var mb = ib.estatTerreno(hb, lb, 30); B.estat = mb; if (mb) jb.push("no contorno: mín " + n(mb.min, 2) + " · média " + n(mb.media, 2) + " · máx " + n(mb.max, 2) + " m"); }
gb.innerHTML = jb.join("<br>");
}
function Ka() {
var eb = p("it-leg"); if (!eb) return; var fb = B.res && B.res.ok ? B.res : null;
if (!fb) { eb.innerHTML = "<b>Sem cálculo</b><div style='color:#4b6580'>Desenhe o contorno, informe os parâmetros e clique em Calcular tanque.</div>"; return; }
eb.innerHTML = "<b>" + l(B.nome) + "</b><div>Escavação " + n(fb.volumes.escavacao, 1) + " m³</div><div>Aterro " + n(fb.volumes.aterro, 1) + " m³</div><div>Volume d'água " + n(fb.agua.volume, 1) + " m³</div><div>Espelho " + n(fb.agua.espelho, 1) + " m²</div><div style='color:#1f6fa0'>Azul: espelho no NA</div><div style='color:#b8860b'>Crista · tracejado: pé do dique</div><div style='color:#0f5a73'>Verde-azulado: base do talude</div>";
}
function La(eb, fb) {
if (!B.aberto || B.aba !== "planta") return;
var gb = p("it-cv"), hb = gb.getBoundingClientRect(), ib = (eb.clientX - hb.left) * gb.width / hb.width, jb = (eb.clientY - hb.top) * gb.height / hb.height, kb = B.v; if (!kb) return;
var lb = Aa(kb, ib, jb), mb = t(lb[0]), nb = t(lb[1]);
if (fb === "move") { Ja(mb, nb); Ia(eb, mb, nb); if (B.quina || B.linha0) { B.mouse = [mb, nb]; Ea(); } return; }
if (B.ferr === "perfil") {
if (!B.linha0) { B.linha0 = [mb, nb]; B.mouse = null; L("Clique no ponto final da linha de perfil."); Ea(); }
else { var ob = B.linha0; B.linha0 = null; B.mouse = null; if (Math.hypot(mb - ob[0], nb - ob[1]) < 0.5) { L("Linha de perfil sem comprimento."); Ea(); return; } B.linha = [ob, [mb, nb]]; B.aba = "perfil"; ua(); Ea(); L("Perfil do terreno ao longo da linha (aba Perfil)."); }
return;
}
if (B.ferr === "ret") {
if (!B.quina) { B.quina = [mb, nb]; B.mouse = null; L("Clique no canto oposto do retângulo."); Ea(); }
else { var pb = B.quina, qb = Math.abs(mb - pb[0]), rb = Math.abs(nb - pb[1]); B.quina = null; B.mouse = null; if (qb < 0.5 || rb < 0.5) { L("Retângulo sem tamanho."); Ea(); return; } B.cont = { tipo: "retangulo", pts: [] }; B.r = { cx: String(t((mb + pb[0]) / 2)).replace(".", ","), cz: String(t((nb + pb[1]) / 2)).replace(".", ","), comp: String(t(qb)).replace(".", ","), larg: String(t(rb)).replace(".", ","), giro: "0" }; K(); L("Retângulo " + n(qb, 1) + " x " + n(rb, 1) + " m (base do talude interno). Informe fundo, NA e critérios."); ab(); }
} else if (B.ferr === "pol") { B.poli.push([mb, nb]); sa(); Ea(); }
else if (B.ferr === "dreno") {
var sb = I(); if (!sb) { L("Desenhe o contorno antes de marcar o dreno."); return; }
var tb = Fa(sb); B.dreno = [mb, nb]; B.p.dirFundo = String(t(Math.atan2(nb - tb[1], mb - tb[0]) * 180 / Math.PI)).replace(".", ","); K(); L("Direção do dreno: " + B.p.dirFundo + " graus (do centro para o ponto clicado)."); ab();
}
}
function Ma(eb, fb) { var gb = ["<table class='it-t'><tr>" + eb.map(function (hb) { return "<th>" + l(hb) + "</th>"; }).join("") + "</tr>"]; fb.forEach(function (hb) { gb.push("<tr>" + hb.map(function (ib) { return "<td>" + (typeof ib === "object" && ib && ib.html ? ib.html : l(ib)) + "</td>"; }).join("") + "</tr>"); }); gb.push("</table>"); return gb.join(""); }
function Na(eb, fb) { j(fb).forEach(function (gb) { eb.push("<div class='it-pend'>• " + l(gb) + "</div>"); }); }
function Oa(eb, fb) {
var gb = fb.w || 520, hb = fb.h || 230, ib = eb.map(function (sb) { return sb[0]; }), jb = eb.map(function (sb) { return sb[1]; }), kb = Math.min.apply(null, ib), lb = Math.max.apply(null, ib), mb = fb.y0 != null ? fb.y0 : Math.min.apply(null, jb), nb = Math.max.apply(null, jb), ob, pb = [];
if (!(lb > kb)) lb = kb + 1; if (!(nb > mb)) nb = mb + 1;
function qb(sb) { return 52 + (sb - kb) / (lb - kb) * (gb - 68); } function rb(sb) { return hb - 30 - (sb - mb) / (nb - mb) * (hb - 52); }
for (ob = 0; ob < eb.length; ob++) pb.push(qb(eb[ob][0]).toFixed(1) + "," + rb(eb[ob][1]).toFixed(1));
return "<svg width='" + gb + "' height='" + hb + "' style='border:1px solid #cfe1e8;background:#fff'><polyline fill='none' stroke='" + (fb.cor || "#1f6fa0") + "' stroke-width='2' points='" + pb.join(" ") + "'/>" +
"<line x1='52' y1='" + (hb - 30) + "' x2='" + (gb - 16) + "' y2='" + (hb - 30) + "' stroke='#555'/><line x1='52' y1='10' x2='52' y2='" + (hb - 30) + "' stroke='#555'/>" +
"<text x='" + (gb - 16) + "' y='" + (hb - 10) + "' font-size='11' text-anchor='end' fill='#16313c'>" + l(fb.ex) + ": " + n(kb, 2) + " a " + n(lb, 2) + "</text><text x='58' y='22' font-size='11' fill='#16313c'>" + l(fb.ey) + ": " + n(mb, 2) + " a " + n(nb, 2) + "</text></svg>";
}
function Pa() { return "<div class='it-pend'>Calcule o tanque para ver esta aba.</div>"; }
function Qa() {
var eb = p("it-tab"), fb = [], gb = B.res && B.res.ok ? B.res : null;
if (B.aba === "volumes") {
if (!gb) fb.push(Pa()); else {
var hb = gb.volumes, ib = gb.agua, jb = gb.superficies;
fb.push("<div style='margin-bottom:6px'>Volumes exatos sobre o terreno medido (cada triângulo do terreno recortado pelos planos do tanque, como a terraplenagem INF-2). Compensação: corte − Fh × aterro.</div>");
fb.push(Ma(["Grandeza", "Valor", "Un"], [["Corte no terreno natural", n(hb.corte, 1), "m³"], ["Camada vegetal descontada do corte", n(hb.vegetalNoCorte, 1), "m³"], ["Escavação (sem a camada vegetal)", n(hb.escavacao, 1), "m³"], ["Aterro do dique", n(hb.aterro, 1), "m³"], ["Fh usado", n(hb.fh, 3), ""], ["Saldo (escavação − Fh × aterro)", n(hb.saldo, 1), "m³"], ["Situação", hb.situacao, ""], ["Área em corte", n(hb.areaCorte, 1), "m²"], ["Área em aterro", n(hb.areaAterro, 1), "m²"], ["Área de intervenção", n(hb.areaIntervencao, 1), "m²"],
["Cota do fundo (dreno)", n(ib.cotaFundo, 2), "m"], ["Cota do NA", n(ib.NA, 2), "m"], ["Cota da crista", n(ib.Zc, 2), "m"], ["Profundidade máxima", n(ib.profMax, 2), "m"], ["Profundidade mínima (lado raso)", n(ib.profMin, 2), "m"], ["Profundidade média", n(ib.profMedia, 2), "m"], ["Espelho d'água no NA", n(ib.espelho, 1), "m²"], ["Volume d'água no NA", n(ib.volume, 1), "m³"], ["Volume até a crista", n(ib.volumeAteCrista, 1), "m³"],
["Fundo (superfície)", n(jb.fundo, 1), "m²"], ["Talude molhado", n(jb.taludeMolhado, 1), "m²"], ["Talude da borda livre", n(jb.taludeBordaLivre, 1), "m²"], ["Crista", n(jb.crista, 1), "m²"]]));
fb.push("<h4 style='margin-top:10px'>Quantitativos</h4>" + Ma(["Chave", "Descrição", "Un", "Quantidade"], gb.quantitativos.map(function (ub) { return [ub.chave, ub.descricao, ub.un, n(ub.qtd, 2)]; })));
fb.push("<div class='it-pend'>Sem código de composição: a ligação com a base de preços (SINAPI) fica a cargo do orçamento; nenhum código é assumido aqui.</div>");
Na(fb, gb.avisos); Na(fb, gb.pendencias);
}
} else if (B.aba === "curva") {
if (!gb) fb.push(Pa()); else {
fb.push("<div style='margin-bottom:6px'>Curva cota × área × volume exata (polígono do espelho e volume por semiplanos em cada cota).</div>");
fb.push("<div style='display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start'><div style='max-height:520px;overflow:auto'>" + Ma(["Cota (m)", "Lâmina (m)", "Espelho (m²)", "Volume (m³)"], gb.curva.map(function (ub) { return [n(ub.h, 3), n(ub.h - gb.agua.cotaFundo, 2), n(ub.A, 1), n(ub.V, 1)]; })) + "</div><div>" +
Oa(gb.curva.map(function (ub) { return [ub.V, ub.h]; }), { ex: "volume (m³)", ey: "cota (m)", cor: "#1f6fa0" }) + "<div style='height:8px'></div>" + Oa(gb.curva.map(function (ub) { return [ub.A, ub.h]; }), { ex: "espelho (m²)", ey: "cota (m)", cor: "#0f6b3a" }) + "</div></div>");
}
} else if (B.aba === "encher") {
fb.push("<div style='margin-bottom:6px'>Tempo para encher do fundo ao NA com a vazão de abastecimento informada. Sem perdas informadas o tempo é o MÍNIMO.</div>");
fb.push(ba("Vazão de abastecimento (L/s)", "e_Q", B.enc.Q)); fb.push(ba("Perdas (mm/dia, opcional)", "e_perdas", B.enc.perdas, "Evaporação + infiltração, com fonte")); fb.push("<button class='it-bt pri' data-it='encher'>Calcular enchimento</button>");
var kb = B.encR; if (!gb) fb.push(Pa());
if (kb && !kb.ok) fb.push("<div class='it-pend'>" + l(kb.motivo) + "</div>");
else if (kb && kb.ok) {
fb.push("<div style='margin-top:8px'>" + (kb.enche ? "<b>Enche em " + n(kb.horas, 1) + " h (" + n(kb.dias, 2) + " dia(s))</b> — volume " + n(kb.volume, 1) + " m³ a " + n(kb.Q, 2) + " L/s." : "<span class='it-ruim'>" + l(kb.aviso) + "</span>") + "</div>");
if (kb.aviso && kb.enche) fb.push("<div class='it-pend'>" + l(kb.aviso) + "</div>");
fb.push("<div style='display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;margin-top:6px'><div style='max-height:380px;overflow:auto'>" + Ma(["Cota (m)", "Tempo (h)", "Volume (m³)"], kb.serie.map(function (ub) { return [n(ub.h, 2), n(ub.t / 3600, 2), n(ub.V, 1)]; })) + "</div><div>" + Oa(kb.serie.map(function (ub) { return [ub.t / 3600, ub.h]; }), { ex: "tempo (h)", ey: "cota (m)" }) + "</div></div>");
}
} else if (B.aba === "chuva") {
fb.push("<div style='margin-bottom:6px'>Chuva sobre a superfície JÁ ESCAVADA (motor INF-H1, águas rasas): quanto entra pela bacia do tanque e se a água passa da cota do extravasor. O tanque parte cheio no NA. Chuva, n e CN começam vazios, com a fonte.</div>");
fb.push("<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 18px;max-width:980px'>" + [["fonte", "Fonte da chuva (IDF, estudo)"], ["K", "IDF: K"], ["a", "IDF: a"], ["b", "IDF: b"], ["c", "IDF: c"], ["Tr", "Tempo de retorno (anos)"], ["duracaoMin", "Duração (min)"], ["passoMin", "Passo dos blocos (min)"], ["mmh", "ou intensidade constante (mm/h)"], ["n", "n de Manning do terreno"], ["cn", "CN do terreno (SCS)"], ["dx", "Resolução da grade (m)"], ["tFimMin", "Tempo simulado (min, opcional)"]].map(function (ub) { return ba(ub[1], "c_" + ub[0], B.ch[ub[0]]); }).join("") + "</div>");
fb.push("<div class='it-dica'>O vertedor (largura e cota da soleira) vem da aba Extravasor. i = K·Tr^a / (t + b)^c, t em min, i em mm/h.</div><button class='it-bt pri' data-it='chuva'>Simular chuva</button>");
var lb = B.chR; if (!gb) fb.push(Pa());
if (lb && lb.rodando) fb.push("<div class='it-pend'>Simulando...</div>");
else if (lb && !lb.ok) { fb.push("<div class='it-pend'>" + l(lb.motivo) + "</div>"); Na(fb, j(lb.pendencias).filter(function (ub) { return ub !== lb.motivo; })); }
else if (lb && lb.ok) {
fb.push("<div style='margin-top:8px'><b>Resultado</b></div><div style='display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start'><div>" + Ma(["Grandeza", "Valor"], [["Chuva total (mm)", n(lb.chuvaMm, 1)], ["Pico da chuva (mm/h)", n(lb.picoMmh, 1)], ["Chuva direta no espelho (m³)", n(lb.chuvaDiretaNoEspelho, 1)], ["Vindo da bacia (m³)", n(lb.vindoDaBacia, 1)], ["Bacia total que contribui (ha)", n(lb.bacia.areaHa, 3)], ["  de fora (D8) (ha)", n(lb.bacia.areaForaHa, 3)], ["  dentro da crista (ha)", n(lb.bacia.areaDentroHa, 3)], ["Extravasou (m³)", n(lb.extravasado, 1)], ["Pico no extravasor (m³/s)", n(lb.qPicoExtravasor, 3)], ["Nível máximo (m)", n(lb.nivelMax, 2)], ["Cota do extravasor (m)", n(lb.cotaExtravasor, 2)], ["Cota da crista (m)", n(lb.cotaCrista, 2)], ["Passa do extravasor", lb.passaDoExtravasor ? "SIM" : "não"], ["Passa da crista", lb.passaDaCrista ? "SIM — TRANSBORDA" : "não"], ["Erro do balanço de massa", n(lb.balanco.erroRel * 100, 3) + " %"]]) + "</div><div>" +
Oa(lb.serie.map(function (ub) { return [ub.t / 60, ub.nivel]; }), { ex: "tempo (min)", ey: "nível médio (m)" }) + "</div></div>"); Na(fb, lb.avisos);
}
} else if (B.aba === "extravasor") {
fb.push("<div style='margin-bottom:6px'>Vertedor retangular (HEC-22 eq. 10.32, p. 209) e orifício (eq. 10.23, p. 204), motor da detenção da drenagem. A vazão de pico vem da bacia (método racional ou SCS, com a IDF e o Tr da aba Chuva) ou é informada. Nenhum Tr é assumido.</div>");
fb.push("<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 18px;max-width:980px'>" + [["Q", "Vazão de pico informada (m³/s)"], ["areaHa", "Bacia: área (ha)"], ["C", "Bacia: C (racional)"], ["CN", "Bacia: CN (SCS)"], ["tc", "Bacia: tc (min)"], ["cargaMax", "Carga máxima sobre o vertedor (m)"], ["cotaSoleira", "Cota da soleira (m)"], ["L", "Largura do vertedor (m)"], ["cotaTubo", "Cota do tubo (geratriz inf.)"], ["Cw", "Cw (vazio = padrão do motor)"]].map(function (ub) { return ba(ub[1], "x_" + ub[0], B.ex[ub[0]]); }).join("") + "</div>");
if (B.chR && B.chR.ok) fb.push("<button class='it-bt' data-it='usar-bacia'>Usar a bacia da simulação (" + n(B.chR.bacia.areaHa, 3) + " ha)</button>");
fb.push("<button class='it-bt pri' data-it='extravasor'>Dimensionar extravasor</button>"); if (!gb) fb.push(Pa());
var mb = B.exR;
if (mb && !mb.ok) { fb.push("<div class='it-pend'>" + l(mb.motivo) + "</div>"); Na(fb, j(mb.pendencias).filter(function (ub) { return ub !== mb.motivo; })); }
else if (mb && mb.ok) {
var nb = [["Vazão de pico (m³/s)", n(mb.Q, 3)], ["Origem da vazão", mb.origemQ], ["Cota da soleira (m)", n(mb.cotaSoleira, 2)]];
if (mb.hidrologia) nb.push(["i (mm/h) · tc (min)", n(mb.hidrologia.i, 1) + " · " + n(mb.hidrologia.tc, 1)]);
if (mb.nivelProjeto != null) { nb.push(["Nível de projeto: soleira + carga (m)", n(mb.nivelProjeto, 2)]); nb.push(["Borda livre consumida / restante (m)", n(mb.bordaLivreConsumida, 2) + " / " + n(mb.bordaLivreRestante, 2)]); nb.push(["Situação", mb.reprovado ? "REPROVADO: chega à crista" : "dentro da crista"]); }
if (mb.vertedorDimensionado) { nb.push(["Largura mínima do vertedor (m)", n(mb.vertedorDimensionado.L, 2)]); nb.push(["Para a carga de (m)", n(mb.vertedorDimensionado.cargaMax, 2)]); nb.push(["Cw", n(mb.vertedorDimensionado.Cw, 3)]); }
if (mb.vertedorInformado) { nb.push(["Vertedor informado: carga (m)", n(mb.vertedorInformado.carga, 3)]); nb.push(["Nível máximo (m)", n(mb.vertedorInformado.cotaNivelMax, 2)]); nb.push(["Passa sem chegar à crista", mb.vertedorInformado.passa ? "sim" : "NÃO"]); }
if (mb.tubo) { nb.push(["Tubo/orifício: diâmetro (m)", n(mb.tubo.diam, 3)]); nb.push(["Nível usado (m)", n(mb.tubo.nivelUsado, 2)]); }
fb.push("<div style='margin-top:8px'>" + Ma(["Grandeza", "Valor"], nb) + "</div>"); Na(fb, mb.avisos); Na(fb, mb.pendencias);
}
} else if (B.aba === "balanco") {
fb.push("<div style='margin-bottom:6px'>Balanço hídrico mensal: perdas (evaporação + infiltração) × ganhos. Só com dado INFORMADO: nenhuma evaporação ou permeabilidade é assumida.</div>");
fb.push(ca("Evaporação, mm/mês (12 valores, separe por ;)", "b_evap", B.bal.evap, "jan; fev; ...; dez")); fb.push(ca("Chuva, mm/mês (12 valores, opcional)", "b_chuva", B.bal.chuva, "jan; fev; ...; dez")); fb.push(ba("Infiltração (mm/dia)", "b_infilt", B.bal.infilt, "Permeabilidade do fundo e taludes, com fonte (ensaio no local)")); fb.push(ba("Abastecimento (L/s, opcional)", "b_abast", B.bal.abast));
fb.push("<button class='it-bt pri' data-it='balanco'>Calcular balanço</button>"); if (!gb) fb.push(Pa());
var ob = B.balR;
if (ob && !ob.ok) { fb.push("<div class='it-pend'>" + l(ob.motivo) + "</div>"); Na(fb, j(ob.pendencias).filter(function (ub) { return ub !== ob.motivo; })); }
else if (ob && ob.ok) { fb.push(Ma(["Mês", "Evap. (mm)", "Chuva (mm)", "Perdas (m³)", "Chuva (m³)", "Falta (m³)", "Vazão necessária (L/s)", "Saldo (m³)"], ob.meses.map(function (ub) { return [ub.mes, n(ub.evap, 0), ub.chuva == null ? "—" : n(ub.chuva, 0), n(ub.perdasM3, 1), n(ub.chuvaM3, 1), n(ub.faltaM3, 1), n(ub.vazaoNecessariaLps, 3), ub.saldoM3 == null ? "—" : n(ub.saldoM3, 1)]; }))); Na(fb, ob.avisos); Na(fb, ob.pendencias); }
} else if (B.aba === "perfil") {
fb.push("<button class='it-bt' data-it='perfil-nova' title='Volta à planta para dar dois cliques'>Desenhar outra linha</button><button class='it-bt pri' data-it='perfil-dreno' title='Linha pelo centro do tanque, na direção do dreno'>Perfil pelo dreno (sugestão)</button>");
var pb = h(), qb = C();
if (!pb || !qb) fb.push("<div class='it-pend'>Sem terreno medido na obra: extraia o terreno pelo mapa ou importe o levantamento.</div>");
else if (!B.linha) fb.push("<div class='it-pend'>Nenhuma linha ainda: na Planta use a ferramenta Linha de perfil (dois cliques) ou o botão Perfil pelo dreno.</div>");
else {
var rb = pb.perfilLinha(qb, B.linha[0], B.linha[1], 5);
if (!rb.ok) fb.push("<div class='it-pend'>" + l(rb.motivo) + "</div>");
else {
var sb = pb.perfilDados(rb, gb ? gb.g : null, gb ? gb.agua.poligonoNA : null);
fb.push("<div style='margin:6px 0'>Comprimento <b>" + n(rb.L, 2) + " m</b> · cota mínima <b>" + n(rb.min.y, 2) + " m</b> (a " + n(rb.min.s, 1) + " m do ponto A) · cota máxima <b>" + n(rb.max.y, 2) + " m</b> (a " + n(rb.max.s, 1) + " m) · desnível " + n(rb.max.y - rb.min.y, 2) + " m</div>");
fb.push(pb.perfilSvg(sb, { w: 680, h: 340 }));
fb.push("<div class='it-dica'>" + (gb ? "Fundo, NA e crista do tanque calculado, no mesmo gráfico." : "Calcule o tanque para ver o fundo, o NA e a crista neste gráfico.") + " " + l(oa()) + " Motor: " + l(rb.motor) + ".</div>");
}
}
} else if (B.aba === "memorial") {
fb.push("<button class='it-bt pri' data-it='memorial-gerar'>Gerar memorial</button><button class='it-bt' data-it='memorial'>Abrir em outra janela</button><button class='it-bt' data-it='pranchas'>Pranchas (PDF)</button>");
if (!B.memorial) fb.push("<div class='it-pend'>Calcule o tanque e gere o memorial: critérios com fonte e página, método, volumes, testes de água, conferências e pendências.</div>");
else { fb.push("<div class='it-pend'>" + j(B.pendMemorial).length + " pendência(s) declarada(s) no memorial.</div><iframe id='it-memo' style='width:100%;height:calc(100% - 70px);min-height:420px;border:1px solid #cfe1e8'></iframe>"); }
}
eb.innerHTML = fb.join("");
if (B.aba === "memorial" && B.memorial) { var tb = p("it-memo"); if (tb) tb.srcdoc = B.memorial; }
}
function Ra() { B.cont = { tipo: "retangulo", pts: [] }; B.r = A(v); B.poli = []; B.quina = null; B.dreno = null; K(); }
function Sa(eb, fb) {
if (eb === "fechar") cb();
else if (eb === "ferr") { B.ferr = fb.getAttribute("data-f"); B.poli = []; B.quina = null; B.linha0 = null; sa(); Ea(); }
else if (eb === "aba") { B.aba = fb.getAttribute("data-a"); ua(); Ea(); }
else if (eb === "limpar-cont") { Ra(); L("Contorno apagado."); ab(); }
else if (eb === "fechar-pol") { if (B.poli.length < 3) { L("O contorno precisa de ao menos 3 vértices."); return; } B.cont = { tipo: "poligono", pts: B.poli.map(function (ob) { return [ob[0], ob[1]]; }) }; B.poli = []; B.ferr = "dreno"; K(); L("Contorno fechado. Marque o dreno (ferramenta Dreno) e informe os parâmetros."); ab(); }
else if (eb === "cancelar-pol") { B.poli = []; sa(); Ea(); }
else if (eb === "emb2015") {
var gb = g(), hb = ia(); hb.solo = ""; var ib = gb.preencher(hb), jb = gb.aplicar(ja(), ib, { campos: ["taludeInt", "taludeExt"] });
la(jb); K();
L(["Taludes preenchidos com a proporção impressa na p. 17 do manual da Embrapa (2015). Crista, borda livre e declividade: use o botão Preencher automaticamente, ou informe por sua conta, com a fonte."].concat(jb.preservados.length ? ["Mantidos como você já tinha digitado: " + jb.preservados.map(gb.rotulo).join(", ") + "."] : [])); ab();
}
else if (eb === "auto") ma();
else if (eb === "usar-fundo") qa();
else if (eb === "grade") { B.grade.on = !B.grade.on; sa(); Ea(); }
else if (eb === "perfil-nova") { B.ferr = "perfil"; B.linha0 = null; B.aba = "planta"; ua(); sa(); Ea(); L("Dois cliques na planta: início e fim da linha de perfil."); }
else if (eb === "perfil-dreno") {
var kb = I(), lb = kb && h() ? h().linhaPeloDreno(kb, B.dreno, o(B.p.dirFundo)) : null;
if (!lb) { L("Desenhe o contorno (e marque o dreno ou informe a direção do fundo) para sugerir a linha pelo dreno."); return; }
B.linha = lb; B.linha0 = null; B.aba = "perfil"; ua(); Ea(); L("Perfil pelo centro do tanque, na direção do dreno.");
}
else if (eb === "atualizar-auto") na();
else if (eb === "ajuda") { var mb = fb.getAttribute("data-k"); B.ajuda = B.ajuda === mb ? "" : mb; sa(); }
else if (eb === "geomembrana") { B.p.revTipo = "geomembrana"; B.p.revEsp = ""; if (B.orig.revTipo) { var nb = g().editar(B.orig, "revTipo", "geomembrana"); B.orig = nb; } K(); L("Revestimento: geomembrana. A espessura vem do fabricante: informe no campo Espessura (nenhum valor foi assumido)."); ab(); }
else if (eb === "calcular") M();
else if (eb === "encher") Q();
else if (eb === "chuva") R();
else if (eb === "extravasor") S();
else if (eb === "balanco") U();
else if (eb === "usar-bacia") { if (B.chR && B.chR.ok) { B.ex.areaHa = String(Math.round(B.chR.bacia.areaHa * 1000) / 1000).replace(".", ","); L("Área TOTAL da bacia (D8 de fora + a área dentro da crista, onde a chuva também cai) copiada para a aba Extravasor: informe C ou CN e tc."); ab(); } }
else if (eb === "memorial-gerar") X(false);
else if (eb === "memorial") X(true);
else if (eb === "pranchas") Y();
else if (eb === "cena3d") { if (B.cena) $a(); else _a(); }
else if (eb === "novo") { Ra(); B.p = A(u, { revAbr: "fundo-talude-total" }); B.orig = {}; B.auto = false; B.ajuda = ""; B.enc = A(w); B.ch = A(x, { dx: "1" }); B.ex = A(y); B.bal = A(z); L("Tanque novo."); ab(); }
else if (eb === "salvar") Z();
}
function Ta() {
var eb = p("inf-tanque-cena");
if (!eb) { eb = c().createElement("div"); eb.id = "inf-tanque-cena"; c().body.appendChild(eb); eb.addEventListener("click", function (fb) { var gb = fb.target; while (gb && gb !== eb && !(gb.getAttribute && gb.getAttribute("data-it3"))) gb = gb.parentNode; if (gb && gb !== eb) Wa(gb.getAttribute("data-it3"), gb); }); eb.addEventListener("input", function (fb) { var gb = fb.target; if (gb && gb.getAttribute && gb.getAttribute("data-it3") === "nivel") Wa("nivel", gb); }); }
return eb;
}
function Ua() {
var eb = Ta(), fb = B.res; if (!fb) return;
eb.innerHTML = "<b>Tanque na cena 3D</b><button data-it3='raiox' title='Mostra o tanque por dentro do terreno'>Raio-X: " + (B.raioX ? "ligado" : "desligado") + "</button><label>Nível <input type='range' min='0' max='100' value='" + Math.round(100 * (B.nivel3d == null ? 1 : B.nivel3d)) + "' data-it3='nivel' style='vertical-align:middle'></label><span id='it-nv'></span><button data-it3='encher'>Encher</button>" + (a.InfCenaSolidos ? a.InfCenaSolidos.botoesHtml("it3", B, { resultado: false, corte: false }) : "") + "<button data-it3='janela'>Voltar à janela</button><button data-it3='desligar'>Desligar</button>";
Va();
}
function Va() { var eb = p("it-nv"), fb = B.res; if (eb && fb && B.cena) eb.textContent = "cota " + n(B.cena.h, 2) + " m · " + n(B.cena.vol, 1) + " m³"; }
function Wa(eb, fb) {
if (a.InfCenaSolidos && a.InfCenaSolidos.acaoUI(eb, B, { religar: function () { $a(true); _a(); }, redesenhar: Ua, trecho: function () { return null; }, msg: L })) return;
if (eb === "raiox") { B.raioX = !B.raioX; if (B.cena) B.cena.raioX(B.raioX); Ua(); }
else if (eb === "nivel") { if (B.cena) { B.nivel3d = Number(fb.value) / 100; B.cena.nivel(B.nivel3d); Va(); } }
else if (eb === "encher") Ya();
else if (eb === "janela") { $a(true); var gb = p("inf-tanque"); if (gb) gb.style.display = "flex"; B.aberto = true; ab(); }
else if (eb === "desligar") $a();
}
var Xa = null;
function Ya() {
if (!B.cena) return; if (Xa) { a.clearInterval(Xa); Xa = null; } var eb = 0, fb = 60; B.cena.nivel(0); B.nivel3d = 0;
Xa = a.setInterval(function () { eb++; B.nivel3d = Math.min(1, eb / fb); if (B.cena) { B.cena.nivel(B.nivel3d); var gb = p("inf-tanque-cena"); if (gb) { var hb = gb.querySelector("input[type=range]"); if (hb) hb.value = Math.round(B.nivel3d * 100); } Va(); } if (eb >= fb || !B.cena) { a.clearInterval(Xa); Xa = null; } }, 100);
}
function Za(eb, fb, gb) {
var hb = eb && eb.THREE, ib = eb && eb.scene, jb = e();
if (!hb || !ib) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
if (a.InfCenaSolidos && gb.esquematico !== true) { var kb = a.InfCenaSolidos.tanque(eb, fb, { raioX: gb.raioX, ex: gb.ex, dreno: gb.dreno }); if (kb && kb.ok) { kb.solidos = true; return kb; } }
var lb = new hb.Group(), mb = [], nb = fb.g, ob = gb.raioX !== false, pb = null;
lb.name = "inf-tanque";
function qb(Cb, Db) { var Eb = new hb.MeshStandardMaterial({ color: Cb, side: hb.DoubleSide, transparent: Db < 1, opacity: Db, roughness: 0.9, metalness: 0 }); mb.push(Eb); return Eb; }
function rb(Cb) { var Db = [], Eb; Cb.forEach(function (Gb) { Gb.forEach(function (Hb) { Db.push(Hb[0], Hb[1], Hb[2]); }); }); var Fb = new hb.BufferGeometry(); Fb.setAttribute("position", new hb.BufferAttribute(new Float32Array(Db), 3)); Fb.computeVertexNormals(); void Eb; return Fb; }
var sb = [], tb = [];
j(fb.pecas).forEach(function (Cb) { var Db = jb.triangulos(Cb.poly, Cb.pl), Eb = Cb.tipo === "corte" ? sb : tb; Db.forEach(function (Fb) { Eb.push(Fb); }); });
var ub = qb(0x8a6038, 1), vb = qb(0xc9a66b, 1), wb = qb(0x2b86c0, 0.72);
var xb = new hb.Mesh(rb(sb), ub), yb = new hb.Mesh(rb(tb), vb); xb.raycast = function () {}; yb.raycast = function () {}; lb.add(xb); lb.add(yb);
function zb() { [[ub, 996], [vb, 997], [wb, 998]].forEach(function (Cb) { Cb[0].depthTest = !ob; Cb[0].needsUpdate = true; }); xb.renderOrder = ob ? 996 : 0; yb.renderOrder = ob ? 997 : 0; if (pb) pb.renderOrder = ob ? 998 : 0; }
var Ab = { ok: true, grupo: lb, h: nb.NA, vol: fb.agua.volume };
function Bb(Cb) {
if (pb) { lb.remove(pb); pb.geometry.dispose(); pb = null; }
var Db = jb.nivel(nb, Cb); Ab.h = Cb; Ab.vol = Db.V; if (Db.poly.length < 3) return;
var Eb = [], Fb; for (Fb = 1; Fb + 1 < Db.poly.length; Fb++) Eb.push([[Db.poly[0][0], Cb, Db.poly[0][1]], [Db.poly[Fb][0], Cb, Db.poly[Fb][1]], [Db.poly[Fb + 1][0], Cb, Db.poly[Fb + 1][1]]]);
pb = new hb.Mesh(rb(Eb), wb); pb.raycast = function () {}; lb.add(pb); zb();
}
Ab.nivel = function (Cb) { var Db = nb.cotaFundo + (nb.NA - nb.cotaFundo) * Math.max(0, Math.min(1, Cb)); Bb(Math.max(Db, nb.cotaFundo + 1e-4)); };
Ab.raioX = function (Cb) { ob = !!Cb; zb(); };
Bb(nb.NA); zb(); ib.add(lb);
Ab.destruir = function () { ib.remove(lb); lb.traverse(function (Cb) { if (Cb.geometry && Cb.geometry.dispose) Cb.geometry.dispose(); }); mb.forEach(function (Cb) { Cb.dispose(); }); };
return Ab;
}
function _a() { if (a.InfJanela) a.InfJanela.voltar(b);
var eb = f(), fb = eb && eb.cenaApresentacao ? eb.cenaApresentacao() : null;
if (!N()) return false;
if (!fb) { L("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
var gb = Za(fb, B.res, { raioX: B.raioX, esquematico: B.esquematico === true, ex: G(B.ex, ["cotaSoleira", "L"]), dreno: B.dreno }); if (!gb.ok) { L(gb.motivo); return false; }
B.cena = gb; B.nivel3d = 1; try { if (eb.desenharSempre) eb.desenharSempre(true); } catch (nb) {}
try {
var hb = fb.camera, ib = fb.orbit, jb = B.res.g, kb = Fa(jb.F), lb = 0; jb.Cout.forEach(function (nb) { lb = Math.max(lb, Math.hypot(nb[0] - kb[0], nb[1] - kb[1])); }); lb = Math.max(lb, 8);
if (hb && ib) { B.camSalva = { p: hb.position.clone(), t: ib.target.clone() }; ib.target.set(kb[0], jb.NA - 0.5, kb[1]); hb.position.set(kb[0] + lb * 1.5, jb.NA + lb * 1.1, kb[1] + lb * 1.5); if (hb.far < lb * 40) { hb.far = lb * 40; hb.updateProjectionMatrix(); } ib.update(); }
} catch (nb) {}
var mb = p("inf-tanque"); if (mb) mb.style.display = "none"; Ua(); Ta().style.display = "flex"; return true;
}
function $a(eb) {
if (Xa) { a.clearInterval(Xa); Xa = null; }
var fb = p("inf-tanque-cena"); if (fb) fb.style.display = "none";
if (B.cena) { try { B.cena.destruir(); } catch (jb) {} B.cena = null; try { var gb = f().cenaApresentacao(); if (B.camSalva && gb && gb.camera && gb.orbit) { gb.camera.position.copy(B.camSalva.p); gb.orbit.target.copy(B.camSalva.t); gb.orbit.update(); } } catch (jb) {} B.camSalva = null; try { var hb = f(); if (hb && hb.desenharSempre) hb.desenharSempre(false); } catch (jb) {} }
if (!eb) { B.aberto = true; var ib = p("inf-tanque"); if (ib) { ib.style.display = "flex"; ab(); } }
}
function ab() { if (!B.aberto) return; aa(); sa(); ua(); Ea(); var eb = p("it-msg"); if (eb) eb.textContent = B.msg.join("\n"); }
function bb() {
if (b && a.InfJanela && a.InfJanela.destacada(b)) { try { b.ownerDocument.defaultView.focus(); } catch (eb) {} return true; }
if (!c() || !e()) return false;
if (!B.res && !B.sujo) _();
B.aberto = true; aa(); p("inf-tanque").style.display = "flex";
try { if (a.InfJanela) a.InfJanela.adotar(p("inf-tanque"), { tipo: "inf-tanque", aoFechar: cb, aoRedimensionar: Ea }); } catch (eb) {}
ab(); a.setTimeout(ab, 60); return true;
}
function cb() { if (a.InfJanela) a.InfJanela.voltar(b); if (B.sujo && I()) { try { Z(); } catch (fb) {} } $a(true); B.aberto = false; var eb = p("inf-tanque"); if (eb) eb.style.display = "none"; }
var db = {
ativo: i, abrir: bb, fechar: cb, atualizar: ab, calcular: M, _U: B, _dados: V, _terreno: D, _acao: Sa, _entradaAuto: ia, _salvar: Z, _carregar: _, _paraTela: za, _paraMundo: Aa,
configurar: function (eb) { Object.keys(eb || {}).forEach(function (fb) { if (["p", "r", "enc", "ch", "ex", "bal"].indexOf(fb) >= 0) Object.keys(eb[fb]).forEach(function (gb) { B[fb][gb] = String(eb[fb][gb]); }); else B[fb] = eb[fb]; }); K(); ab(); },
aba: function (eb) { B.aba = eb; ua(); Ea(); }, cena3d: function (eb) { return eb === false ? ($a(), true) : _a(); },
registrar: function (eb) {
var fb = a.BimRibbon;
if (!i() || !fb || !e() || !eb) return false;
fb.acrescentar("massa-terreno", "Massa e terreno", "Lagos e tanques", [
{ id: "inf-tanque-abrir", rotulo: "Tanque\nescavado", icone: "planta", grande: true, dica: "Projete um tanque escavado ou lago (piscicultura) sobre o terreno medido: desenhe o contorno, informe o fundo, o nível d'água e os critérios (com a fonte), veja a escavação, o aterro do dique, o volume d'água e a curva cota-volume; faça os testes de água (encher, chuva, extravasor, balanço mensal) e gere memorial e pranchas." }
], "anotar");
eb["inf-tanque-abrir"] = function () { bb(); return true; };
return true;
}
};
a.InfTanqueUI = db;
if (typeof module !== "undefined" && module.exports) module.exports = db;
})(typeof window !== "undefined" ? window : this);
