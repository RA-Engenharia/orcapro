/*RA:a2ec0e3a1376c964991c8a09558a5b41:d88bc2367a11e60a858e8aacfce5983c*/
(function (a) {
"use strict";
function b() { return a.PranchaViva; }
function c() { return a.PranchaVivaModulo; }
function d() { return a.BIM || null; }
function e() { return a.Gestao || null; }
function f(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
function g(v) { return v == null ? "" : String(v); }
function h(v) { return g(v).replace(/[&<>"]/g, function (w) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[w]; }); }
function i(v, w) { var x = Math.pow(10, w == null ? 2 : w); return (Math.round(v * x) / x).toFixed(w == null ? 2 : w).replace(".", ","); }
function j(v, w, x) { return Math.max(w, Math.min(x, v)); }
function k(v, w) { try { if (a.UI && UI.toast) UI.toast(v, w || "info"); } catch (x) {} }
function l(v, w) { try { return a.Icones ? Icones.get(v, w || 16) : ""; } catch (x) { return ""; } }
function m() { return (a.performance && performance.now) ? performance.now() : Date.now(); }
function n(v) { return (a.requestAnimationFrame || function (w) { return setTimeout(function () { w(m()); }, 16); })(v); }
var o = 96 / 25.4;
var p = "#eef2f6", q = "#2d6a9c";
var r = [
".pviva-app{--pv-fundo:" + p + ";--pv-cartao:#ffffff;--pv-cartao2:#f8fafc;--pv-borda:#d9e1ea;--pv-texto:#1c2733;--pv-sub:#5b6875;--pv-aco:" + q + ";--pv-aco-claro:#e3eef8;--pv-hover:#f2f6fa;--pv-sombra:rgba(28,39,51,.16);" +
"position:fixed;z-index:9000;display:flex;flex-direction:column;font:13px/1.35 Inter,Segoe UI,Arial,sans-serif;color:var(--pv-texto);pointer-events:none}",
".pviva-app.pviva-escuro{--pv-fundo:#0b1a2b;--pv-cartao:#12263b;--pv-cartao2:#0f2236;--pv-borda:#24435f;--pv-texto:#e3edf7;--pv-sub:#9fb2c8;--pv-aco:#5aa9e6;--pv-aco-claro:#173a5a;--pv-hover:#18324d;--pv-sombra:rgba(0,0,0,.5)}",
".pviva-app.pviva-link{z-index:2147483005}",
".pviva-app.pviva-com-recado .pviva-dica{visibility:hidden}",
".pviva-app *{box-sizing:border-box}",
".pviva-app [hidden]{display:none!important}",
".pviva-app button{font:inherit;cursor:pointer}",
".pviva-topo{pointer-events:auto;display:flex;align-items:center;gap:8px;padding:8px 12px;padding-top:calc(env(safe-area-inset-top,0px) + 8px);background:var(--pv-cartao);border-bottom:1px solid var(--pv-borda);min-height:48px;flex-wrap:nowrap;overflow:hidden}",
".pviva-topo>*{flex:0 0 auto}",
".pviva-topo .pviva-marca{display:flex;align-items:center;gap:6px;font-weight:700;color:var(--pv-aco)}",
".pviva-topo .pviva-tit{font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:40vw;flex:0 1 auto}",
".pviva-topo .pviva-sub{color:var(--pv-sub);font-size:12px;flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
".pviva-topo .pviva-esp{flex:1 1 0;min-width:0}",
"body.pviva-aberta #rvv-barra,body.pviva-aberta #rvv-topo,body.pviva-aberta #rvv-card,body.pviva-aberta #rvv-recado,body.pviva-aberta #rvv-trena,body.pviva-aberta #rvv-folha{visibility:hidden!important}",
".pviva-bt{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--pv-borda);background:var(--pv-cartao);color:var(--pv-texto);border-radius:8px;padding:6px 10px;min-height:34px}",
".pviva-bt:hover{background:var(--pv-hover)}.pviva-bt:focus-visible{outline:2px solid var(--pv-aco);outline-offset:2px}",
".pviva-bt.prim{background:var(--pv-aco);border-color:var(--pv-aco);color:#fff}.pviva-bt.prim:hover{filter:brightness(.92)}",
".pviva-bt.ligado{background:var(--pv-aco-claro);border-color:var(--pv-aco);color:var(--pv-aco)}",
".pviva-bt[disabled]{opacity:.5;cursor:default}",
".pviva-corpo{flex:1;display:flex;min-height:0}",
".pviva-lista{pointer-events:auto;width:250px;flex:0 0 250px;background:var(--pv-cartao2);border-right:1px solid var(--pv-borda);overflow:auto;padding:8px}",
".pviva-lista h3{font-size:11px;letter-spacing:.04em;text-transform:uppercase;color:var(--pv-sub);margin:10px 4px 4px}",
".pviva-folha-bt{display:block;width:100%;text-align:left;border:1px solid transparent;background:transparent;border-radius:8px;padding:7px 8px;margin:2px 0;color:var(--pv-texto)}",
".pviva-folha-bt:hover{background:var(--pv-hover)}.pviva-folha-bt[aria-current=true]{background:var(--pv-aco-claro);border-color:var(--pv-aco)}",
".pviva-folha-bt small{display:block;color:var(--pv-sub);font-size:11px}",
".pviva-folha-bt .pviva-lig{display:inline-block;margin-left:4px;font-size:10px;padding:1px 6px;border-radius:99px;background:#e1f1e7;color:#1d6b3a}",
".pviva-folha-bt .pviva-lig.nao{background:#f6ecd9;color:#7a4b00}",
".pviva-lista .pviva-acoes-modelo{margin:12px 4px 4px;display:flex;flex-direction:column;gap:6px}",
".pviva-lista .pviva-acoes-modelo .pviva-bt{width:100%;justify-content:center}",
".pviva-lista .pviva-nota{font-size:11.5px;color:var(--pv-sub)}",
".pviva-palco{pointer-events:auto;position:relative;flex:1;overflow:hidden;background:var(--pv-fundo);touch-action:none;cursor:grab;transition:opacity .25s;-webkit-user-select:none;user-select:none}",
".pviva-papel{position:absolute;left:0;top:0;transform-origin:0 0;background:#fff;box-shadow:0 2px 14px var(--pv-sombra)}",
".pviva-escuro .pviva-papel,.pviva-escuro .pviva-vet{filter:invert(.92) hue-rotate(180deg)}",
".pviva-vet{position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;pointer-events:none;user-select:none;-webkit-user-drag:none;background:#fff}",
".pviva-ligarea{position:absolute;border:0.6mm dashed rgba(45,106,156,.55);border-radius:1mm;background:rgba(45,106,156,.04);pointer-events:none}",
".pviva-ligarea b{position:absolute;left:1mm;top:-6mm;font:bold 4mm Arial,sans-serif;color:" + q + ";background:#fff;padding:0 1.5mm;border-radius:1mm;white-space:nowrap}",
".pviva-amb{position:absolute;transform:translate(-50%,-50%);border:1px solid #b7cfe6;background:rgba(255,255,255,.92);color:#16324a;border-radius:99px;padding:2px 8px;font-size:11px;white-space:nowrap;pointer-events:auto}",
".pviva-amb:hover{background:#e3eef8}",
".pviva-mk{position:absolute;transform:translate(-50%,-50%);min-width:28px;height:28px;padding:0;border:0;background:transparent;pointer-events:auto;display:flex;align-items:center;justify-content:center}",
".pviva-mk i{display:flex;align-items:center;justify-content:center;font:700 10px/1 Inter,Arial,sans-serif;font-style:normal;color:#fff;background:" + q + ";border:2px solid #fff;border-radius:50%;width:20px;height:20px;box-shadow:0 1px 4px rgba(0,0,0,.35)}",
".pviva-mk.janela i{background:#3b8b6e}.pviva-mk.escada i,.pviva-mk.rampa i{background:#8a5bb5}",
".pviva-mk.comodo{height:auto;min-height:28px}",
".pviva-mk.comodo i{width:auto;height:auto;border-radius:99px;padding:3px 9px;background:rgba(255,255,255,.94);color:#16324a;border:1px solid #9fc0de;font-weight:600;font-size:11px;white-space:nowrap}",
".pviva-mk:hover i,.pviva-mk:focus-visible i{transform:scale(1.15);outline:none}",
".pviva-pulso{position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;border:3px solid var(--pv-aco);pointer-events:none;animation:pvivapulso .8s ease-out forwards}",
"@keyframes pvivapulso{from{transform:scale(.3);opacity:1}to{transform:scale(1.8);opacity:0}}",
".pviva-dica{position:absolute;left:50%;top:10px;transform:translateX(-50%);background:var(--pv-cartao);border:1px solid var(--pv-borda);border-radius:99px;padding:6px 14px;color:var(--pv-texto);font-size:12.5px;pointer-events:none;max-width:92%;text-align:center;opacity:.96}",
".pviva-barra2d{position:absolute;right:12px;bottom:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);display:flex;gap:6px;pointer-events:auto}",
".pviva-vazio{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:24px}",
".pviva-vazio>div{max-width:540px;background:var(--pv-cartao);border:1px solid var(--pv-borda);border-radius:12px;padding:18px;line-height:1.5}",
".pviva-carga{position:absolute;left:50%;bottom:58px;transform:translateX(-50%);background:var(--pv-cartao);border:1px solid var(--pv-borda);border-radius:99px;padding:6px 14px;font-size:12px;color:var(--pv-texto);pointer-events:none;max-width:92%;text-align:center}",
".pviva-recado{position:absolute;left:50%;top:52px;transform:translateX(-50%);max-width:min(560px,92%);background:var(--pv-cartao);border:1px solid var(--pv-borda);border-left:4px solid var(--pv-aco);border-radius:10px;padding:8px 12px;font-size:12.5px;line-height:1.4;color:var(--pv-texto);box-shadow:0 6px 18px var(--pv-sombra);pointer-events:auto;z-index:5}",
".pviva-recado.aviso{border-left-color:#d68a00}.pviva-recado.erro{border-left-color:#c0392b}",
".pviva-faixa{position:absolute;left:12px;right:12px;bottom:60px;bottom:calc(env(safe-area-inset-bottom,0px) + 60px);margin:0 auto;max-width:620px;background:var(--pv-cartao);border:1px solid var(--pv-borda);border-radius:12px;padding:10px 12px;font-size:12.5px;line-height:1.45;color:var(--pv-texto);box-shadow:0 6px 18px var(--pv-sombra);pointer-events:auto;z-index:4}",
".pviva-faixa .pviva-bt{margin:6px 6px 0 0;min-height:30px}",
".pviva-faixa .pviva-barra-prog{height:4px;border-radius:2px;background:var(--pv-borda);margin-top:6px;overflow:hidden}",
".pviva-faixa .pviva-barra-prog i{display:block;height:100%;width:40%;background:var(--pv-aco);animation:pvivaprog 1.2s ease-in-out infinite alternate}",
"@keyframes pvivaprog{from{margin-left:0}to{margin-left:60%}}",
".pviva-guia{position:absolute;left:12px;bottom:60px;bottom:calc(env(safe-area-inset-bottom,0px) + 60px);width:330px;max-width:calc(100% - 24px);background:var(--pv-cartao);border:1px solid var(--pv-borda);border-radius:14px;padding:12px 14px;box-shadow:0 10px 30px var(--pv-sombra);pointer-events:auto;z-index:6;color:var(--pv-texto)}",
".pviva-guia h4{margin:0 0 8px;font-size:14px;color:var(--pv-aco)}",
".pviva-guia ol{margin:0;padding:0;list-style:none;counter-reset:pvg}",
".pviva-guia li{counter-increment:pvg;position:relative;padding:0 0 8px 30px;line-height:1.4;font-size:12.5px}",
".pviva-guia li:before{content:counter(pvg);position:absolute;left:0;top:0;width:21px;height:21px;border-radius:50%;background:var(--pv-aco);color:#fff;font-weight:700;font-size:11.5px;display:flex;align-items:center;justify-content:center}",
".pviva-3d{position:absolute;inset:0;pointer-events:none}",
".pviva-barra3d{position:absolute;left:50%;bottom:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);transform:translateX(-50%);display:flex;gap:6px;flex-wrap:wrap;justify-content:center;pointer-events:auto;background:var(--pv-cartao);border:1px solid var(--pv-borda);border-radius:12px;padding:6px;box-shadow:0 4px 16px var(--pv-sombra);max-width:96%;opacity:.98}",
".pviva-cortebox{position:absolute;left:14px;bottom:76px;pointer-events:auto;background:var(--pv-cartao);border:1px solid var(--pv-borda);border-radius:10px;padding:8px 10px;width:230px;opacity:.97}",
".pviva-cortebox input{width:100%}",
".pviva-disc{position:absolute;left:14px;top:62px;pointer-events:auto;background:var(--pv-cartao);border:1px solid var(--pv-borda);border-radius:10px;padding:8px;min-width:240px;max-height:calc(100% - 160px);overflow:auto}",
".pviva-disc label{display:flex;align-items:center;gap:8px;padding:4px 2px;flex:1;min-width:0}",
".pviva-disc .pviva-disc-l{display:flex;align-items:center;gap:6px}",
".pviva-disc .pviva-so{border:1px solid var(--pv-borda);background:var(--pv-cartao);color:var(--pv-aco);border-radius:6px;font-size:11px;padding:2px 7px;min-height:26px}",
".pviva-info{position:absolute;right:14px;top:62px;pointer-events:auto;background:var(--pv-cartao);border:1px solid var(--pv-borda);border-radius:12px;padding:12px;width:330px;max-width:calc(100% - 28px);max-height:calc(100% - 150px);overflow:auto;box-shadow:0 6px 22px var(--pv-sombra)}",
".pviva-info h3{margin:2px 0 6px;font-size:15px}",
".pviva-info dl{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:6px 0}",
".pviva-info dt{color:var(--pv-sub)}.pviva-info dd{margin:0;word-break:break-word}",
".pviva-info .pviva-guid{font-family:Consolas,monospace;font-size:11.5px}",
".pviva-info .pviva-sec{border-top:1px solid var(--pv-borda);margin-top:8px;padding-top:8px}",
".pviva-info .pviva-sec b{display:block;font-size:11px;text-transform:uppercase;letter-spacing:.04em;color:var(--pv-sub);margin-bottom:3px}",
".pviva-info .pviva-pend{background:#fff8e6;border:1px solid #f3c77a;color:#6b4300;border-radius:8px;padding:6px 8px;margin-top:6px}",
".pviva-info .pviva-pend .pviva-bt{margin:6px 6px 0 0;min-height:30px;padding:4px 8px}",
".pviva-app:not(.pviva-cenario) [data-pviva-cen]{display:none}",
".pviva-app.pviva-cenario [data-pviva-acao=corte],.pviva-app.pviva-cenario [data-pviva-acao=voltar],.pviva-app.pviva-cenario .pviva-cortebox{display:none}",
".pviva-cenmodos{display:inline-flex;gap:4px;flex-wrap:wrap}",
".pviva-bt[disabled]{opacity:.45;cursor:not-allowed}",
".pviva-info .pviva-furos{width:100%;border-collapse:collapse;font-size:12px;margin-top:4px}.pviva-info .pviva-furos th{text-align:left;color:var(--pv-sub);font-weight:600;padding:2px 4px 2px 0}.pviva-info .pviva-furos td{padding:2px 4px 2px 0;border-top:1px solid var(--pv-borda)}",
".pviva-info .pviva-lig-lista{margin:4px 0 0;padding-left:16px}",
".pviva-ficha{position:absolute;inset:0;z-index:40;display:flex;flex-direction:column;background:rgba(10,16,24,.9);pointer-events:auto}",
".pviva-ficha-topo{display:flex;align-items:center;gap:6px;padding:8px 10px;background:var(--pv-cartao);border-bottom:1px solid var(--pv-borda);color:var(--pv-texto);flex-wrap:wrap}.pviva-ficha-topo b{flex:1;min-width:140px}",
".pviva-ficha-palco{position:relative;flex:1;overflow:hidden;touch-action:none;cursor:grab}.pviva-ficha-palco img{position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;user-select:none;-webkit-user-drag:none;background:#fff}",
".pviva-ficha-erro{position:absolute;left:12px;right:12px;top:70px;background:#fff8e6;border:1px solid #f3c77a;color:#6b4300;border-radius:10px;padding:12px}",
".pviva-alca{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:#fff;border:2px solid " + q + ";box-shadow:0 2px 8px rgba(0,0,0,.2);pointer-events:auto;cursor:ns-resize;display:flex;align-items:center;justify-content:center;touch-action:none}",
".pviva-alca svg{width:18px;height:18px;stroke:" + q + ";stroke-width:2.4;fill:none}",
".pviva-pino{position:absolute;transform:translate(-50%,-100%);pointer-events:none;text-align:center}",
".pviva-pino b{display:block;background:var(--pv-cartao);border:1px solid var(--pv-borda);border-radius:8px;padding:3px 8px;font-size:12px;color:var(--pv-texto);white-space:nowrap}",
".pviva-pino b small{display:block;font-weight:400;color:var(--pv-sub)}",
".pviva-pino i{display:block;width:2px;height:18px;margin:0 auto;background:var(--pv-aco)}",
".pviva-app.pviva-em3d .pviva-lista,.pviva-app.pviva-trans .pviva-lista{visibility:hidden}",
".pviva-app.pviva-em3d .pviva-palco{opacity:0;pointer-events:none}",
".pviva-app.pviva-trans .pviva-palco{transition:none;pointer-events:none}",
"@media (max-width:760px){.pviva-lista{position:absolute;z-index:2;left:0;right:0;top:auto;width:auto;flex:none;height:auto;max-height:96px;display:flex;gap:4px;overflow-x:auto;border-right:0;border-bottom:1px solid var(--pv-borda);padding:4px}" +
".pviva-lista h3,.pviva-lista .pviva-nota{display:none}.pviva-lista .pviva-acoes-modelo{flex-direction:row;margin:0;flex:0 0 auto}.pviva-lista .pviva-acoes-modelo .pviva-bt{width:auto}" +
".pviva-folha-bt{flex:0 0 auto;width:auto;max-width:200px}.pviva-corpo{flex-direction:column}.pviva-palco{margin-top:0}" +
".pviva-info{left:8px;right:8px;width:auto;top:56px;bottom:auto;max-height:42%}.pviva-cortebox{left:8px;right:8px;width:auto;top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 70px);padding:6px 10px}.pviva-cortebox>div:last-child{display:none}" +
".pviva-disc{left:8px;top:56px;max-height:50%}.pviva-barra3d{flex-wrap:nowrap;gap:4px;padding:5px;bottom:calc(env(safe-area-inset-bottom,0px) + 10px)}.pviva-barra3d .pviva-bt{padding:6px 9px}.pviva-barra3d .pviva-bt.prim .pviva-rot{display:inline}" +
".pviva-topo .pviva-sub{display:none}.pviva-topo .pviva-tit{max-width:46vw}.pviva-barra3d .pviva-rot,.pviva-barra2d .pviva-rot{display:none}.pviva-barra3d .pviva-bt.prim .pviva-rot{display:inline}" +
".pviva-topo .pviva-rot{display:none}.pviva-topo{gap:6px;padding-left:8px;padding-right:8px}.pviva-dica{top:auto;bottom:62px}.pviva-recado{top:104px}.pviva-guia{bottom:auto;top:104px}}"
].join("\n");
function s() {
var v = a.document; if (!v || v.getElementById("pviva-estilo")) return;
var w = v.createElement("style"); w.id = "pviva-estilo"; w.textContent = r; (v.head || v.documentElement).appendChild(w);
}
var t = ["abrir", "compartilhar", "importar", "ra", "gerarDoModelo", "baixarPacote"];
var u = {
PUBLICAS: t,
_st: null, _G: null,
registrar: function (v, w) {
var x = a.BimRibbon, y = this;
if (!v) return false;
this._G = w || null;
if (x && x.acrescentar) x.acrescentar("anotar", "Anotar", "Documentar", [
{ id: "prancha-viva", rotulo: "Prancha\nViva", icone: "prancha", grande: true,
dica: "A prancha que abre o 3D no ponto tocado: toque na planta, no corte ou na fachada e o prédio sai da folha ali — corte na cota, disciplinas, medir, a peça com o item do orçamento e a etapa do cronograma. Volta para a folha no mesmo ponto." }
]);
v["prancha-viva"] = function () { return y.abrir(); };
return true;
},
porta: function (v, w) {
var x = c(), y = x ? x.guarda(v) : { ok: false, motivo: "módulo não carregado" };
if (y.ok) { try { if (a.TesteModulo && TesteModulo.tocar) TesteModulo.tocar("pranchaviva"); } catch (z) {} return w(); }
this.oferta(y);
return false;
},
oferta: function (v) {
if (v && v.teste1h && a.TesteModuloUI) { try { return TesteModuloUI.oferta("pranchaviva"); } catch (C) {} }
var w = c(), x = (v && v.oferta) || (w && w.OFERTA) || {};
var y = false; try { y = !!(a.Modela && Modela.status && Modela.status().play); } catch (C) { y = false; }
var z = '<div style="font-size:13px;line-height:1.5;max-width:560px"><p style="margin:0 0 8px"><b>' + h(x.subtitulo) + '</b></p><ul style="margin:0 0 10px 18px;padding:0">' +
f(x.itens).map(function (C) { return "<li>" + h(C) + "</li>"; }).join("") + '</ul>' + (x.incluidoNoBim ? '<p class="muted" style="margin:0 0 8px">' + h(x.incluidoNoBim) + "</p>" : "") +
'<div id="pviva-oferta-venda" class="muted">' + (v && v.testeEncerrado ? "O seu teste de 7 dias terminou. " : "") + h(y ? "Este aplicativo não faz contratações. Quando o módulo for liberado para a sua conta, ele aparece aqui sozinho." : x.vendaFechada) + "</div></div>";
var A = [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }];
if (v && v.podeTestar && w) A.unshift({ texto: "Começar o teste de 7 dias", classe: "primary", onClick: function () { w.iniciarTeste(function () {}); UI.fecharModal(); k("Teste de 7 dias da Prancha Viva começado.", "ok"); } });
if (a.UI && UI.modal) UI.modal(x.titulo || "Prancha Viva", z, A);
try {
var B = !y && a.Modela && Modela._servidor ? Modela._servidor() : "";
if (B && a.fetch && w) a.fetch(B + "/api/modela/oferta", { cache: "no-store" }).then(function (C) { return C.json(); }).then(function (C) {
var D = w.planosAVenda(C), E = a.document && a.document.getElementById("pviva-oferta-venda"); if (!D.length || !E) return;
var F = ""; try { F = a.Licenca && Licenca.chave ? Licenca.chave() : ""; } catch (G) { F = ""; }
E.innerHTML = D.map(function (G) { return '<p style="margin:0 0 6px">' + h(w.textoPlano(G)) + '</p><a class="btn primary" target="_blank" rel="noopener" href="' + h(B + "/modelagem?plano=" + encodeURIComponent(G.id) + (F ? "#lic=" + encodeURIComponent(F) : "")) + '">Comprar a Prancha Viva</a>'; }).join(" ");
}, function () {});
} catch (C) {}
return false;
},
abrir: function (v) {
v = v || {};
var w = this;
if (v.fonte === "link") return this._abrir(v);
return this.porta("abrir", function () { return w._abrir(v); });
},
_esperarBim: function (v) {
var w = this, x = a.App, y = m();
if (v._esperou || !x || !x.irPara) return false;
try { if (x.view !== "bim") x.irPara("bim"); } catch (z) { return false; }
k("Abrindo o BIM para a Prancha Viva…", "info");
(function z() {
var A = d();
if (A && A.pranchaVivaApi && A.pranchaVivaApi()) { var B = {}; Object.keys(v).forEach(function (C) { B[C] = v[C]; }); B._esperou = true; w._abrir(B); return; }
if (m() - y > 30000) { k("O BIM não abriu a tempo. Entre em BIM e toque em Prancha Viva de novo.", "erro"); return; }
setTimeout(z, 300);
})();
return true;
},
_temModelo: function () {
var v = d(); try { return ((v && v.elementos) || []).length > 0; } catch (w) { return false; }
},
_abrir: function (v) {
if (!a.document || !b()) return false;
var w = d();
if (!w || !w.pranchaVivaApi || !w.pranchaVivaApi()) {
if (v.fonte !== "link" && this._esperarBim(v)) return true;
k("Abra o BIM com o modelo da obra: a Prancha Viva mostra a prancha e o 3D do mesmo projeto.", "aviso"); return false;
}
if (this._st && this._st.el && this._st.fonte === "obra" && this._st.obra !== this._obraAtual()) this.fechar();
if (this._st && this._st.el) {
this._mostrar(true); if (this._st.modo === "2d") this._pausar3d(true);
if (this._st.fonte === "obra" && this._st.modo === "2d" && this._st.atual >= 0 && this._st.sigModelo !== this.assinaturaModelo()) this.abrirFolha(this._st.atual);
return true;
}
s();
var x = this._st = { fonte: v.fonte === "link" ? "link" : "obra", obra: this._obraAtual(), folhas: [], atual: -1, modo: "2d", v: { s: 1, tx: 0, ty: 0 }, ligs: [], ocupado: false,
corteOn: true, off: 0, offMin: -10, offMax: 10, salvo: null, discOff: {}, medindo: false, sel: null, tick: null, tickPos: null,
espera3d: null, pendente: null, uidDaChave: typeof v.uidDaChave === "function" ? v.uidDaChave : null, marcasOn: true, visor: !!v.visor };
if (v.esperando3d) x.espera3d = { motivo: "carregando", texto: g(v.textoCarga) || "Baixando o modelo 3D…" };
else if (x.fonte === "obra" && !this._temModelo()) x.espera3d = { motivo: "sem-modelo" };
try { var y = e(); if (x.fonte === "obra" && y && y._bimVxEst && y._bimVxAtivar && y._bimVxEst().ativa !== "3d") { x.abaAntes = y._bimVxEst().ativa; y._bimVxAtivar("3d"); } } catch (A) {}
this._montarDom();
if (x.fonte === "link") x.folhas = this._folhasDoLink(v.folhas);
else x.folhas = this._folhasDaObra();
this._pintarLista();
var z = 0;
if (v.folhaId) x.folhas.forEach(function (A, B) { if (A.id === v.folhaId) z = B; });
if (x.folhas.length) this.abrirFolha(z);
else this._vazio();
this._pintarFaixa();
if (x.espera3d && x.espera3d.motivo === "sem-modelo") this._vigiarModelo();
if (x.folhas.length && !this._guiaVista()) this.guia(true);
try { if (a.Auditoria && Auditoria.registrar) Auditoria.registrar("prancha-viva", "abrir", { fonte: x.fonte, folhas: x.folhas.length }); } catch (A) {}
return true;
},
progresso3d: function (v) {
var w = this._st; if (!w) return;
if (!w.espera3d) w.espera3d = { motivo: "carregando" };
w.espera3d.motivo = "carregando"; w.espera3d.texto = g(v) || w.espera3d.texto || "Baixando o modelo 3D…";
this._pintarFaixa();
},
pronto3d: function () {
var v = this._st; if (!v) return false;
var w = !!v.espera3d; v.espera3d = null; this._pintarFaixa();
if (w && v.fonte === "obra" && v.modo === "2d" && v.atual >= 0) this.abrirFolha(v.atual);
var x = v.pendente; v.pendente = null;
if (x && v.modo === "2d") { this._carga(""); return this.irPara3D(x.lig, x.x, x.y, x.extra || {}); }
return true;
},
_vigiarModelo: function () {
var v = this, w = this._st, x = -1, y = m();
if (!w || w._vigia) return;
w._vigia = setInterval(function () {
if (v._st !== w) { clearInterval(w._vigia); return; }
var z = 0; try { z = ((d() && d().elementos) || []).length; } catch (A) { z = 0; }
if (z > 0 && z === x) { clearInterval(w._vigia); w._vigia = null; v.pronto3d(); return; }
x = z;
if (m() - y > 600000) { clearInterval(w._vigia); w._vigia = null; }
}, 1200);
},
_pintarFaixa: function () {
var v = this._st, w = this.q("faixa"), x = this; if (!w) return;
try { var y = this.q("dica"); if (y) setTimeout(function () { if (x._st === v) y.style.visibility = w.hidden ? "" : "hidden"; }, 0); } catch (D) {}
var z = v.espera3d, A = v.folhas && v.folhas[v.atual];
if (!z && A && A._desatualizada && v.modo === "2d") {
w.innerHTML = "<b>O modelo mudou depois que esta folha foi desenhada.</b> O toque continua levando ao ponto certo do 3D, mas o desenho é o de antes." +
'<div><button type="button" class="pviva-bt prim" data-pviva-acao="refazer-desenho">' + l("ciclo", 14) + "Atualizar o desenho com o modelo</button></div>";
w.hidden = false; return;
}
if (!z) { w.hidden = true; w.innerHTML = ""; return; }
if (z.motivo === "carregando") {
w.innerHTML = "<b>O 3D está chegando.</b> " + h(z.texto || "Baixando o modelo 3D…") + "<br>Já dá para ler e aproximar a prancha. " +
(v.pendente ? "<b>O ponto que você tocou abre assim que o 3D terminar.</b>" : "Toque num ponto: ele abre no 3D assim que o modelo terminar de chegar.") +
'<div class="pviva-barra-prog"><i></i></div>';
} else {
var B = false;
try { var C = e(); B = !!(C && C._bimSel && a.Store && (Store.listar(a.Auth && Auth.empresaId ? Auth.empresaId() : null, "bim_modelos") || []).some(function (D) { return D && String(D.obraId) === String(C._bimSel); })); } catch (D) {}
w.innerHTML = "<b>O modelo 3D desta obra não está aberto.</b> A prancha aparece, mas o toque precisa do modelo para abrir o 3D no ponto" +
" — e as vistas posicionadas na folha são desenhadas dele.<div>" +
(B ? '<button type="button" class="pviva-bt prim" data-pviva-acao="abrir-modelos">' + l("abrir", 14) + "Abrir os modelos desta obra</button>" : "") +
'<button type="button" class="pviva-bt' + (B ? "" : " prim") + '" data-pviva-acao="abrir-ifc">' + l("importar", 14) + "Abrir um arquivo IFC</button></div>";
}
w.hidden = false;
},
_abrirModelosDaObra: function () {
var v = this, w = e(), x = a.BimProjetosUI, y = this._st; if (!y) return;
if (!w || !w._bimSel || !x || !x.abrirModelosDaObra) { this._msg("Não consegui abrir os modelos daqui: use a tela inicial do BIM (Modelos IFC salvos na obra).", "aviso"); return; }
var z = w._bimSel;
this.fechar();
x.abrirModelosDaObra(z).then(function (A) {
if (!A) return;
var B = m();
(function C() { if (v._temModelo()) { v.abrir(); return; } if (m() - B < 180000) setTimeout(C, 800); })();
});
},
_abrirIfc: function () {
var v = this, w = d(), x = a.document; if (!w || !w.abrirArquivo || !x) return;
var y = x.createElement("input"); y.type = "file"; y.accept = ".ifc,.IFC"; y.multiple = true;
y.onchange = function () {
var z = [].slice.call(y.files || []); if (!z.length) return;
z.forEach(function (A, B) { setTimeout(function () { try { w.abrirArquivo(A); } catch (C) {} }, B * 400); });
if (v._st) { v.progresso3d("Abrindo " + (z.length === 1 ? z[0].name : z.length + " arquivos IFC") + "…"); v._vigiarModelo(); }
};
y.click();
},
_msg: function (v, w) {
var x = this._st, y = this.q("recado");
if (!x || !y) { k(v, w); return; }
y.className = "pviva-recado" + (w === "aviso" || w === "erro" ? " " + w : "");
y.textContent = v; y.hidden = false;
try { x.el.classList.add("pviva-com-recado"); } catch (z) {}
clearTimeout(x._tMsg); x._tMsg = setTimeout(function () { y.hidden = true; try { x.el.classList.remove("pviva-com-recado"); } catch (z) {} }, w === "erro" ? 9000 : 6000);
if (x.fonte === "obra") k(v, w);
},
TEMA: "orcapro:pviva:tema",
_temaEscuro: function (v) {
var w = ""; try { w = a.localStorage.getItem(this.TEMA) || ""; } catch (x) { w = ""; }
if (w === "escuro") return true; if (w === "claro") return false;
return !!v;
},
tema: function (v) {
var w = this._st; if (!w || !w.el) return false;
if (v == null) v = !w.el.classList.contains("pviva-escuro");
w.el.classList.toggle("pviva-escuro", !!v);
try { a.localStorage.setItem(this.TEMA, v ? "escuro" : "claro"); } catch (x) {}
Array.prototype.forEach.call(w.el.querySelectorAll('[data-pviva-acao="tema"]'), function (x) { x.setAttribute("aria-pressed", String(!!v)); x.classList.toggle("ligado", !!v); });
return !!v;
},
GUIA: "orcapro:pviva:guia:v1",
_guiaVista: function () { try { return a.localStorage.getItem(this.GUIA) === "1"; } catch (v) { return true; } },
guia: function (v) {
var w = this.q("guia"), x = this; if (!w) return;
if (v == null) v = w.hidden;
if (!v) { w.hidden = true; try { a.localStorage.setItem(this.GUIA, "1"); } catch (y) {} return; }
w.innerHTML = "<h4>Prancha Viva em 3 passos</h4><ol>" +
"<li><b>Escolha a prancha</b> na lista" + (this._st && this._st.fonte === "link" ? "" : " (as vistas ligadas ao modelo têm o contorno azul)") + ". Arraste para mover; role ou pince com dois dedos para aproximar.</li>" +
"<li><b>Toque num ponto</b> da planta, do corte ou da fachada — ou num marcador (porta, janela, cômodo): o prédio sai da folha e o 3D abre ali, com o corte na cota certa.</li>" +
"<li><b>No 3D</b> gire, meça, ligue e desligue as disciplinas, toque numa peça para ver o que ela é. <b>Voltar à prancha</b> leva ao mesmo ponto.</li></ol>" +
'<div style="display:flex;justify-content:flex-end;gap:6px"><button type="button" class="pviva-bt prim" data-pviva-acao="guia-ok">Entendi</button></div>';
w.hidden = false;
},
aberto: function () { return !!(this._st && this._st.el); },
fechar: function () {
var v = this._st; if (!v) return false;
try { if (v._vigia) clearInterval(v._vigia); clearTimeout(v._tMsg); clearTimeout(v.vetT); if (v.vetUrl) URL.revokeObjectURL(v.vetUrl); } catch (x) {}
try { if (v.cenario) this._cenarioLimpar(); } catch (x) {}
try { this._restaurarCena(); } catch (x) {}
this._ligarCanvas(false);
try { if (v.ro) v.ro.disconnect(); } catch (x) {}
try { a.removeEventListener("resize", v.onResize); a.removeEventListener("keydown", v.onKey, true); } catch (x) {}
if (v.el && v.el.parentNode) v.el.parentNode.removeChild(v.el);
try { a.document.body.classList.remove("pviva-aberta"); } catch (x) {}
(v.urls || []).forEach(function (x) { try { URL.revokeObjectURL(x); } catch (y) {} });
this._pausar3d(false);
try { var w = e(); if (v.abaAntes && w && w._bimVxAtivar && w._bimVxAchar && w._bimVxAchar(v.abaAntes)) w._bimVxAtivar(v.abaAntes); } catch (x) {}
this._st = null;
return true;
},
_folhasDaObra: function () {
var v = e(), w = a.Prancha, x = [];
if (!v || !w) return x;
var y = []; try { y = v._prRegs() || []; } catch (z) { y = []; }
y.forEach(function (z) {
var A = w.normalizar(z);
A.folhas.forEach(function (B) {
var C = w.geometriaDe(A, B);
var D = (B.pv ? 1 : 0) + B.blocos.filter(function (E) { return E.tipo === "viewport" || E.tipo === "vista"; }).length;
x.push({ id: z.id + "--" + B.id, regId: z.id, reg: z, pr: A, folha: B, geo: C, titulo: (w.numeroFolha ? w.numeroFolha(A, B) + " · " : "") + (B.conteudo || A.nome || "Folha"),
grupo: A.nome || "Pranchas", nLig: D, wMm: C.papel.w, hMm: C.papel.h });
});
});
return x;
},
_folhasDoLink: function (v) {
var w = b();
return f(v).map(function (x) {
return { id: g(x.id), titulo: g(x.titulo) || "Folha", grupo: "Pranchas do projeto", link: x, wMm: +x.wMm, hMm: +x.hMm,
nLig: f(x.ligs).length, ligsProntas: f(x.ligs).map(function (y) { return w.ligacaoDoLink(y); }).filter(Boolean) };
}).filter(function (x) { return x.wMm > 0 && x.hMm > 0; });
},
ligacoes: function (v, w) {
if (v.ligsProntas) return v.ligsProntas;
var x = b(), y = a.Bim2D, z = a.BimFolhaUI, A = [], B = [];
try { B = e() && e()._bimVistaDaObra ? e()._bimVistaDaObra() || [] : []; } catch (I) { B = []; }
if (v.folha.pv) {
var C = null; try { C = d()._coordMatriz ? d()._coordMatriz() : null; } catch (I) { C = null; }
if (!(f(C).length === 16)) C = null;
var D = x.ligacaoMatriz(v.folha.pv, C, { nome: v.folha.pv.titulo || v.folha.conteudo || "Folha" });
if (D) { D.textura = { tipo: "img", chave: v.folha.imagemInteira }; A.push(D); }
}
var E = this.assinaturaModelo(), F = this, G = !!(w && w.refazer), H = this._obraAtual();
this._sigVista = this._sigVista || {};
v._desatualizada = false;
v.folha.blocos.forEach(function (I, J) {
if (I.tipo === "viewport" && y && z && z.desenho) {
var K = null, L = null, M = null;
try {
K = y.def(I.vistaId);
var N = H + "|" + I.vistaId, O = F._sigVista[N];
L = K ? (z.desenhoVp ? z.desenhoVp(I, G && F._temModelo()) : z.desenho(I.vistaId, G && F._temModelo())) : null;
if (L && F._temModelo()) { if (G || !O) F._sigVista[N] = E; else if (O !== E) v._desatualizada = true; }
var M = (L && L.def) || K;
if (L && L.def && JSON.stringify(L.def) !== JSON.stringify(K)) v._desatualizada = true;
} catch (U) { K = null; }
if (!K || !L || !L.vb) return;
var P = x.planoDaVista(M || K), Q = x.vbDoBloco(I, L.vb);
var R = P ? x.ligacaoViewport(I, Q, P, { nome: I.tituloVista || K.nome || "Vista", vistaId: I.vistaId, bloco: J }) : null;
if (R) { R.textura = { tipo: "svg", vistaId: I.vistaId, bloco: I }; A.push(R); }
} else if (I.tipo === "vista") {
var S = B.filter(function (U) { return U.id === I.vistaId || (I.origemVista && U.origemId === I.origemVista); })[0];
var T = S && S.camera ? x.ligacaoCamera(I, S.camera, { nome: I.titulo || S.nome || "Ponto de vista", vistaId: S.id, bloco: J }) : null;
if (T) A.push(T);
}
});
return A;
},
_montarDom: function () {
var v = a.document, w = this._st, x = this, y = null;
try { y = d().host ? d().host() : null; } catch (A) { y = null; }
w.host = y || v.body;
var z = w.el = v.createElement("div");
z.className = "pviva-app" + (w.visor ? " pviva-link" : "") + (this._temaEscuro(w.visor) ? " pviva-escuro" : "");
z.id = "pviva-app"; z.setAttribute("role", "dialog"); z.setAttribute("aria-label", "Prancha Viva");
z.innerHTML =
'<div class="pviva-topo"><span class="pviva-marca">' + l("prancha", 18) + '<span class="pviva-rot">Prancha Viva</span></span>' +
'<span class="pviva-tit" data-pviva="tit"></span><span class="pviva-sub" data-pviva="sub"></span><span class="pviva-esp"></span>' +
(w.fonte === "obra" ? '<button type="button" class="pviva-bt" data-pviva-acao="compartilhar" title="O link e o QR da obra para o celular do cliente, com as pranchas leves">' + l("celular", 16) + '<span class="pviva-rot">Compartilhar</span></button>' : "") +
'<button type="button" class="pviva-bt" data-pviva-acao="ra" title="A maquete do projeto em realidade aumentada (no celular)">' + l("vr", 16) + '<span class="pviva-rot">Realidade aumentada</span></button>' +
'<button type="button" class="pviva-bt" data-pviva-acao="tema" aria-pressed="' + this._temaEscuro(w.visor) + '" title="Modo escuro / claro (fica guardado neste aparelho)">' + l("tema", 16) + '<span class="pviva-rot">Escuro</span></button>' +
'<button type="button" class="pviva-bt" data-pviva-acao="guia" title="Como usar: os 3 passos">?</button>' +
'<button type="button" class="pviva-bt" data-pviva-acao="fechar" title="Fechar a Prancha Viva (Esc)">' + l("fechar", 16) + '<span class="pviva-rot">Fechar</span></button></div>' +
'<div class="pviva-corpo"><aside class="pviva-lista" data-pviva="lista" aria-label="Folhas"></aside>' +
'<main class="pviva-palco" data-pviva="palco" tabindex="0" aria-label="A folha: toque num ponto para abrir o 3D ali">' +
'<div class="pviva-papel" data-pviva="papel"></div><img class="pviva-vet" data-pviva="vet" alt="" hidden><div data-pviva="marcas" style="position:absolute;inset:0;pointer-events:none"></div>' +
'<div class="pviva-dica" data-pviva="dica">Toque num ponto da planta, do corte ou da fachada — ou numa porta, num cômodo: o 3D abre exatamente ali.</div>' +
'<div class="pviva-barra2d"><button type="button" class="pviva-bt ligado" data-pviva-acao="marcas" aria-pressed="true" title="Mostrar/esconder os marcadores (portas, janelas, cômodos, escadas)">' + l("alvo", 15) + '<span class="pviva-rot">Marcadores</span></button>' +
'<button type="button" class="pviva-bt" data-pviva-acao="menos" title="Afastar" aria-label="Afastar">−</button><button type="button" class="pviva-bt" data-pviva-acao="mais" title="Aproximar" aria-label="Aproximar">+</button>' +
'<button type="button" class="pviva-bt" data-pviva-acao="ajustar" title="A folha inteira">' + l("expandir", 15) + '<span class="pviva-rot">Ajustar</span></button></div>' +
'<div class="pviva-carga" data-pviva="carga" hidden></div>' +
'<div class="pviva-recado" data-pviva="recado" role="status" aria-live="polite" hidden></div>' +
'<div class="pviva-faixa" data-pviva="faixa" hidden></div>' +
'<div class="pviva-guia" data-pviva="guia" hidden></div></main></div>' +
'<div class="pviva-3d" data-pviva="3d" hidden>' +
'<div class="pviva-barra3d" role="toolbar" aria-label="Ferramentas do 3D">' +
'<button type="button" class="pviva-bt prim" data-pviva-cen="1" data-pviva-acao="cen-explodir" title="Afasta as peças do modelo (o afastamento que o projeto traz)">' + l("camadas", 16) + '<span class="pviva-rot">Explodir</span></button>' +
'<button type="button" class="pviva-bt" data-pviva-cen="1" data-pviva-acao="cen-montar" title="Devolve as peças ao lugar">' + l("voltar", 16) + '<span class="pviva-rot">Montar</span></button>' +
'<span class="pviva-cenmodos" data-pviva-cen="1" data-pviva="cen-modos" role="group" aria-label="Modo da explodida"></span>' +
'<button type="button" class="pviva-bt" data-pviva-cen="1" data-pviva-acao="cen-cotas" aria-pressed="false" title="As cotas vivas: medem cada módulo na tela, na aresta de silhueta">' + l("medir", 16) + '<span class="pviva-rot">Cotas</span></button>' +
'<button type="button" class="pviva-bt prim" data-pviva-cen="1" data-pviva-acao="cen-voltar" title="Volta à lista (Esc)">' + l("voltar", 16) + '<span class="pviva-rot">Voltar</span></button>' +
'<button type="button" class="pviva-bt prim" data-pviva-acao="voltar" title="Volta para a folha no mesmo ponto (Esc)">' + l("voltar", 16) + '<span class="pviva-rot">Voltar à prancha</span></button>' +
'<button type="button" class="pviva-bt ligado" data-pviva-acao="corte" aria-pressed="true" title="O corte na cota da prancha">' + l("corte", 16) + '<span class="pviva-rot">Corte</span></button>' +
'<button type="button" class="pviva-bt" data-pviva-acao="disc" aria-pressed="false" title="Ligar e desligar disciplinas">' + l("camadas", 16) + '<span class="pviva-rot">Disciplinas</span></button>' +
'<button type="button" class="pviva-bt ligado" data-pviva-acao="estilo" aria-pressed="true" data-pviva="estilo-bt" title="Materiais e texturas do projeto (Realista) ou só a cor de cada material (Sombreado). Fica guardado neste aparelho.">' + l("camadas", 16) + '<span class="pviva-rot">Realista</span></button>' +
'<button type="button" class="pviva-bt" data-pviva-acao="medir" aria-pressed="false" title="A trena: toque em dois pontos do modelo">' + l("medir", 16) + '<span class="pviva-rot">Medir</span></button>' +
'<button type="button" class="pviva-bt" data-pviva-acao="inicio" title="O modelo inteiro">' + l("casa", 16) + '<span class="pviva-rot">Início</span></button></div>' +
'<div class="pviva-cortebox" data-pviva="cortebox"><div data-pviva="cortetxt" style="font-weight:600;margin-bottom:4px"></div>' +
'<input type="range" min="0" max="1000" value="500" data-pviva="corterange" aria-label="Posição do corte"><div style="font-size:11px;color:#5b6875;margin-top:2px">Arraste a alça no 3D ou o controle acima.</div></div>' +
'<div class="pviva-disc" data-pviva="disc" hidden></div>' +
'<div class="pviva-info" data-pviva="info" hidden></div>' +
'<div data-pviva="sobre" style="position:absolute;inset:0;pointer-events:none"></div></div>';
v.body.appendChild(z);
try { v.body.classList.add("pviva-aberta"); } catch (A) {}
this._posicionar();
w.onResize = function () { x._posicionar(); if (w.modo === "2d") x._pintar2d(); };
a.addEventListener("resize", w.onResize);
try { if (a.ResizeObserver && w.host !== v.body) { w.ro = new ResizeObserver(w.onResize); w.ro.observe(w.host); } } catch (A) {}
w.onKey = function (A) {
if (!x._st || A.key !== "Escape") return;
var B = A.target && A.target.tagName; if (/^(INPUT|TEXTAREA|SELECT)$/.test(B || "")) return;
if (a.document.getElementById("modal-bg")) return;
A.stopPropagation(); A.preventDefault();
if (x.q("ficha")) { x._fecharFicha(); return; }
try { if (d() && d().grupoEsc && d().grupoEsc()) return; } catch (C) {}
if (w.medindo) x._medir(false); else if (w.modo === "3d") x.voltar(); else if (w.modo === "2d") x.fechar();
};
a.addEventListener("keydown", w.onKey, true);
z.addEventListener("click", function (A) {
var B = A.target && A.target.closest ? A.target.closest("[data-pviva-acao]") : null; if (!B) return;
x._acao(B.getAttribute("data-pviva-acao"), B);
});
this._ligarPalco();
this._ligarCorte();
},
_mostrar: function (v) {
var w = this._st; if (!w || !w.el) return;
w.el.style.display = v ? "" : "none";
try { a.document.body.classList.toggle("pviva-aberta", !!v); } catch (x) {}
},
q: function (v) { var w = this._st; return w && w.el ? w.el.querySelector('[data-pviva="' + v + '"]') : null; },
_pausar3d: function (v) { try { var w = d(); if (w && w.principalOculta) w.principalOculta(!!v); } catch (x) {} },
_posicionar: function () {
var v = this._st; if (!v || !v.el) return;
var w = v.host && v.host !== a.document.body ? v.host.getBoundingClientRect() : null;
if (!w || w.width < 320 || w.height < 260) w = { left: 0, top: 0, width: a.innerWidth, height: a.innerHeight };
var x = v.el.style; x.left = w.left + "px"; x.top = w.top + "px"; x.width = Math.max(200, w.width) + "px"; x.height = Math.max(200, w.height) + "px";
},
_pintarLista: function () {
var v = this._st, w = this.q("lista"); if (!w) return;
var x = {}, y = [];
v.folhas.forEach(function (C, D) { if (!x[C.grupo]) { x[C.grupo] = []; y.push(C.grupo); } x[C.grupo].push(D); });
var z = "";
if (this._temVol()) z += '<h3>Cenários</h3><button type="button" class="pviva-folha-bt" data-pviva-cenario="peca" aria-current="' + (v.cenario === "peca") + '"><span>Peça a peça</span>' +
'<small>Explodir, medir e abrir a ficha de cada peça</small></button>';
y.forEach(function (C) {
z += "<h3>" + h(C) + "</h3>";
x[C].forEach(function (D) {
var E = v.folhas[D];
z += '<button type="button" class="pviva-folha-bt" data-pviva-folha="' + D + '" aria-current="' + (D === v.atual) + '"><span>' + h(E.titulo) + "</span>" +
'<small>' + (E.nLig ? '<span class="pviva-lig">' + E.nLig + " vista" + (E.nLig === 1 ? "" : "s") + " ligada" + (E.nLig === 1 ? "" : "s") + "</span>" : '<span class="pviva-lig nao">sem ligação com o modelo</span>') + "</small></button>";
});
});
if (v.fonte === "obra") {
var A = v.folhas.some(function (C) { return C.folha && C.folha.auto; });
z += '<div class="pviva-acoes-modelo">' +
'<button type="button" class="pviva-bt' + (v.folhas.some(function (C) { return C.nLig > 0; }) ? "" : " prim") + '" data-pviva-acao="gerar-modelo" title="Plantas de cada nível, cortes e elevações do modelo aberto, cada vista ligada ao 3D. Gerar de novo ATUALIZA as mesmas folhas (não duplica) e não mexe nas feitas à mão">' +
l("prancha", 15) + (A ? "Atualizar do modelo" : "Gerar as pranchas do modelo") + "</button>" +
'<button type="button" class="pviva-bt" data-pviva-acao="baixar-pacote" title="Um arquivo .json com as folhas ligadas (imagem + matriz de cada vista): abre na Prancha Viva de quem tiver o mesmo modelo">' + l("baixar", 15) + "Baixar o pacote</button>" +
'<div class="pviva-nota">Folhas prontas de outro programa, com a matriz de ligação (pranchas.json):</div>' +
'<button type="button" class="pviva-bt" data-pviva-acao="importar">' + l("importar", 15) + "Importar pranchas ligadas</button></div>";
}
w.innerHTML = z;
var B = this;
Array.prototype.forEach.call(w.querySelectorAll("[data-pviva-cenario]"), function (C) {
C.onclick = function () { if (v.ocupado) return; B.abrirCenario(C.getAttribute("data-pviva-cenario")); };
});
Array.prototype.forEach.call(w.querySelectorAll("[data-pviva-folha]"), function (C) {
C.onclick = function () { var D = +C.getAttribute("data-pviva-folha"); if (v.ocupado) return; if (v.modo === "3d") B.voltar(true).then(function () { B.abrirFolha(D); }); else B.abrirFolha(D); };
});
},
_vazio: function () {
var v = this.q("palco"); if (!v) return;
var w = a.document.createElement("div"); w.className = "pviva-vazio";
var x = this._st, y = x && x.fonte === "link", z = this._temModelo();
if (this._temVol()) {
w.innerHTML = "<div><b>" + (y ? "Este link não trouxe pranchas." : "Esta obra ainda não tem prancha.") + "</b><br>Mas o modelo traz as peças com marca, medidas e ficha: abra o cenário <b>Peça a peça</b> na lista." +
'<div style="margin-top:10px"><button type="button" class="pviva-bt prim" data-pviva-cenario-ir="peca">' + l("camadas", 15) + "Abrir a Peça a peça</button></div></div>";
v.appendChild(w);
var A = w.querySelector("[data-pviva-cenario-ir]"), B = this; if (A) A.onclick = function () { B.abrirCenario("peca"); };
this.q("dica").hidden = true; this._tit("Sem folhas", "");
return;
}
w.innerHTML = y ? "<div><b>Este link não trouxe pranchas.</b><br>Peça a quem enviou um link novo com a opção <b>Pranchas (Prancha Viva)</b> marcada. O 3D do projeto continua no visualizador: feche esta tela.</div>" :
"<div><b>Esta obra ainda não tem prancha.</b><br>" +
(z ? "O modelo está aberto: <b>Gerar as pranchas do modelo</b> monta as plantas de cada nível, os cortes e as elevações, cada vista ligada ao 3D — é só tocar." :
"A Prancha Viva abre as folhas da obra e o 3D do mesmo projeto. Abra o modelo da obra (botões abaixo) e gere as pranchas dele num clique.") +
'<div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">' +
(z ? '<button type="button" class="pviva-bt prim" data-pviva-acao="gerar-modelo">' + l("prancha", 15) + "Gerar as pranchas do modelo</button>" : "") +
'<button type="button" class="pviva-bt" data-pviva-acao="ir-pranchas">' + l("prancha", 15) + "Abrir as Pranchas do projeto</button>" +
'<button type="button" class="pviva-bt" data-pviva-acao="importar">' + l("importar", 15) + "Importar pranchas ligadas</button></div></div>";
v.appendChild(w);
this.q("dica").hidden = true;
this._tit("Sem folhas", "");
},
_tit: function (v, w) { var x = this.q("tit"), y = this.q("sub"); if (x) x.textContent = v || ""; if (y) y.textContent = w || ""; },
_carga: function (v) { var w = this.q("carga"); if (!w) return; w.hidden = !v; w.textContent = v || ""; },
abrirFolha: function (v, w) {
var x = this._st, y = this, z = x.folhas[v]; if (!z) return Promise.resolve(false);
if (!x.cenario) this._montarJa();
x.atual = v;
Array.prototype.forEach.call(x.el.querySelectorAll("[data-pviva-folha]"), function (B) { B.setAttribute("aria-current", String(+B.getAttribute("data-pviva-folha") === v)); });
this._tit(z.titulo, z.nLig ? "toque num ponto para abrir o 3D" : "esta folha não tem vista ligada ao modelo");
this._carga("Montando a folha…");
var A = this.q("papel"); A.style.width = z.wMm + "mm"; A.style.height = z.hMm + "mm"; A.innerHTML = "";
this._vetLimpar();
return new Promise(function (B) { setTimeout(B, 30); }).then(function () {
if (y._st !== x || x.atual !== v) return false;
if (w && w.refazer) y._carga("Desenhando a folha com o modelo de agora…");
x.ligs = y.ligacoes(z, w);
x.sigModelo = y.assinaturaModelo();
try { y._calcMarcas(x.ligs); } catch (B) {}
return y._htmlFolha(z, true).then(function (B) {
if (y._st !== x || x.atual !== v) return false;
A.innerHTML = B + y._htmlLigacoes(x.ligs);
y._carga("");
y._posicionar();
y.ajustar();
if (x.modo === "2d") y._pausar3d(true);
y._marcasAmbientes();
y._pintarFaixa();
return true;
});
})["catch"](function (B) {
y._carga("");
if (y._st === x) A.innerHTML = '<div style="padding:24mm;font:16pt Arial,sans-serif;color:#7a4b00">Não consegui montar esta folha (' + h(B && B.message || B) + ').<br>Escolha outra na lista ou abra a folha em Pranchas do projeto para conferir.</div>';
y._msg("Não consegui montar a folha: " + (B && B.message || B), "erro"); return false;
});
},
assinaturaModelo: function () {
var v = d(), w = [], x = [], y = 0;
try { w = (v && v.elementos) || []; x = ((v && v.modelos) || []).map(function (A) { return (A && (A.modeloId || A.nome)) || ""; }); y = v && v.editarOps ? (v.editarOps() || []).length : 0; } catch (A) {}
var z = w.length ? w[w.length - 1].uid : "";
return b().assinatura([w.length, z, x, y]);
},
assinatura: function () {
var v = [], w = this; try { v = this._folhasDaObra(); } catch (x) { v = []; }
return b().assinatura([v.map(function (x) { return [x.id, x.folha && x.folha.blocos, w._vistasDaFolha(x), x.folha && x.folha.pv, x.folha && x.folha.imagemInteira, x.wMm, x.hMm]; }), this.assinaturaModelo()]);
},
_vistasDaFolha: function (v) {
var w = a.Bim2D, x = this; if (!w || !v || !v.folha) return null;
return f(v.folha.blocos).filter(function (y) { return y && y.tipo === "viewport"; }).map(function (y) {
var z = null, A = null; try { z = w.def ? w.def(y.vistaId) : null; A = w.estilo ? w.estilo(y.vistaId) : null; } catch (B) {}
return [y.vistaId, z, A, x._desenhoVelho(y.vistaId, z) ? 1 : 0];
});
},
_desenhoVelho: function (v, w) {
var x = a.BimFolhaUI, y = null;
try { y = x && x._desenhosObra === x.obraKey() ? x._desenhos[v] : null; } catch (A) { y = null; }
if (!y) return false;
var z = (this._sigVista || {})[this._obraAtual() + "|" + v];
if (z && this._temModelo() && z !== this.assinaturaModelo()) return true;
try { return !!(y.def && w && JSON.stringify(y.def) !== JSON.stringify(w)); } catch (A) { return false; }
},
_obraAtual: function () { var v = e(); return String((v && v._bimSel) || ""); },
_itensMarca: function () {
var v = d(); if (!v) return [];
var w = this.assinaturaModelo();
if (this._cacheMarca && this._cacheMarca.sig === w) return this._cacheMarca.itens;
var x = b(), y = []; try { y = (v.elementos || []).filter(function (B) { return B && B.uid && x.tipoMarca(B.tipo); }); } catch (B) { y = []; }
var z = {}; try { z = y.length && v.caixasDe ? v.caixasDe(y.map(function (B) { return B.uid; })) : {}; } catch (B) { z = {}; }
var A = y.map(function (B) { var C = z[B.uid]; return C ? { uid: B.uid, chave: B.chave || "", tipo: B.tipo, nome: B.nome || "", min: C.min, max: C.max } : null; }).filter(Boolean);
this._cacheMarca = { sig: w, itens: A };
return A;
},
_calcMarcas: function (v) {
var w = this._st, x = b();
if (w && w.fonte === "link") return;
var y = this._temModelo() ? this._itensMarca() : [];
f(v).forEach(function (z) { if (z.tipo === "plano") { var A = x.marcadores(z, y); z.marcas = f(z.ambientes).length ? A.filter(function (B) { return B.tipo !== "comodo"; }) : A; } });
},
_htmlFolha: function (v, w, x) {
var y = this._st, z = this;
if (v.link) return Promise.resolve('<img alt="" src="' + h(v.link.img) + '" style="position:absolute;left:0;top:0;width:' + v.wMm + "mm;height:" + v.hMm + 'mm">');
var A = a.BimFolhaUI, B = a.PranchaUI;
if (!B) return Promise.resolve('<div style="padding:20mm">O desenho de prancha não carregou.</div>');
var C = { imagens: {}, vistas: {}, viewports: {} };
try { if (A && A.recursos) C = A.recursos({ folha: v.folha }, false); } catch (G) {}
try { if (!C.logo && a.Empresa && Empresa.logo) C.logo = Empresa.logo(); if (!C.empresa && a.Empresa && Empresa.dados) C.empresa = Empresa.dados(); } catch (G) {}
var D = {};
if (v.folha.imagemInteira) D[v.folha.imagemInteira] = 1;
v.folha.blocos.forEach(function (G) { if (G.tipo === "imagem") D[G.chave] = 1; });
f(v.pr.carimbo && v.pr.carimbo.logos).forEach(function (G) { D[G] = 1; });
y.urls = y.urls || [];
var E = Object.keys(D).map(function (G) {
if (!a.Idb) return Promise.resolve();
return Idb.get(G).then(function (H) {
if (!H) return;
if (typeof H === "string") C.imagens[G] = H;
else { var I = URL.createObjectURL(H instanceof Blob ? H : new Blob([H])); y.urls.push(I); C.imagens[G] = I; }
})["catch"](function () {});
});
var F = v.folha.blocos.filter(function (G) { return G.tipo === "vista"; });
return Promise.all(E).then(function () {
if (!F.length || !e() || !e()._prFotografarVistas) return null;
if (!v._fotos) return e()._prFotografarVistas(F, C).then(function () { v._fotos = C.vistas; });
C.vistas = v._fotos; return null;
}).then(function () {
if (w) y.rec = C;
if (x) x.rec = C;
return B.folha(v.pr, v.folha, C, v.geo);
});
},
_htmlLigacoes: function (v) {
return f(v).map(function (w) {
var x = w.rect;
return '<div class="pviva-ligarea" style="left:' + x.x + "mm;top:" + x.y + "mm;width:" + x.w + "mm;height:" + x.h + 'mm"><b>' + h(w.nome || "Vista") + " · 3D</b></div>";
}).join("");
},
_marcasAmbientes: function () {
var v = this._st, w = this.q("marcas"), x = this; if (!w) return;
w.innerHTML = "";
var y = a.document, z = { porta: "Porta", janela: "Janela", escada: "Escada", rampa: "Rampa", comodo: "Ambiente" };
v.ligs.forEach(function (A) {
f(A.ambientes).forEach(function (B) {
if (!isFinite(B.x) || !isFinite(B.y)) return;
var C = y.createElement("button"); C.type = "button"; C.className = "pviva-amb"; C.textContent = B.nome + (B.area ? " · " + i(B.area) + " m²" : "");
C.setAttribute("aria-label", B.nome + ": ver no 3D"); C._mm = { x: B.x, y: B.y }; C._nivel = 0.9;
C.addEventListener("pointerdown", function (D) { D.stopPropagation(); });
C.addEventListener("click", function (D) { D.stopPropagation(); x.tocarMm(B.x, B.y, { ambiente: B }); });
w.appendChild(C);
});
f(A.marcas).forEach(function (B) {
if (!isFinite(B.x) || !isFinite(B.y)) return;
var C = y.createElement("button"); C.type = "button"; C.className = "pviva-mk " + B.tipo; C.setAttribute("data-pviva-mk", B.tipo);
var D = (B.nome || z[B.tipo] || "Peça");
C.innerHTML = "<i>" + h(B.rotulo || "•") + "</i>"; C.title = (z[B.tipo] || "Peça") + (B.tipo === "comodo" ? "" : ": " + D) + " — ver no 3D";
C.setAttribute("aria-label", C.title);
C._mm = { x: B.x, y: B.y }; C._nivel = B.tipo === "comodo" ? 0.9 : 1.7;
C.addEventListener("pointerdown", function (E) { E.stopPropagation(); });
C.addEventListener("click", function (E) { E.stopPropagation(); x.tocarMm(B.x, B.y, { marca: B }); });
w.appendChild(C);
});
});
this._posMarcas();
},
_posMarcas: function () {
var v = this._st, w = this.q("marcas"); if (!w) return;
var x = v.v, y = v.marcasOn !== false;
Array.prototype.forEach.call(w.querySelectorAll(".pviva-amb,.pviva-mk"), function (z) {
z.style.left = (x.tx + z._mm.x * x.s) + "px"; z.style.top = (x.ty + z._mm.y * x.s) + "px"; z.hidden = !y || x.s < (z._nivel || 0.9);
});
},
ajustar: function () {
var v = this._st, w = v.folhas[v.atual], x = this.q("palco"); if (!w || !x) return;
var y = x.clientWidth || 800, z = x.clientHeight || 600, A = y < 600 ? 10 : 28;
var B = Math.min((y - 2 * A) / w.wMm, (z - 2 * A - 30) / w.hMm);
v.sMin = B * 0.5; v.sMax = 40; v.sFit = B;
v.v = { s: B, tx: (y - w.wMm * B) / 2, ty: (z - w.hMm * B) / 2 + 12 };
this._pintar2d();
},
_zoom: function (v, w, x) {
var y = this._st, z = y.v, A = j(z.s * x, y.sMin || 0.05, y.sMax || 40), B = A / z.s;
z.tx = v - (v - z.tx) * B; z.ty = w - (w - z.ty) * B; z.s = A; this._pintar2d();
},
_pintar2d: function () {
var v = this._st, w = this.q("papel"); if (!w) return;
var x = v.v, y = x.s / o;
w.style.transform = "translate(" + x.tx + "px," + x.ty + "px) scale(" + y + ")";
this._posMarcas();
try { this._vetAtualizar(); } catch (z) {}
},
VET_MAX_PX: 12000000,
_vetLimpar: function () {
var v = this._st; if (!v) return;
clearTimeout(v.vetT); v.vetCur = null; v.vetSeq = (v.vetSeq || 0) + 1;
var w = this.q("vet"); if (w) { w.hidden = true; w.removeAttribute("src"); }
if (v.vetUrl) { try { URL.revokeObjectURL(v.vetUrl); } catch (x) {} v.vetUrl = null; }
},
_vetFonte: function (v) {
var w = this;
if (v.link) return v.link.svgz ? this._gunzip(v.link.svgz) : Promise.resolve(null);
return this._svgFolha(v);
},
_vetAtualizar: function () {
var v = this._st, w = this.q("vet"), x = this; if (!v || !w || v.modo !== "2d") return;
var y = v.folhas[v.atual]; if (!y) return;
var z = v.v, A = Math.min(a.devicePixelRatio || 1, 4);
var B = !!(y.link && y.link.svgz) && z.s * A > 0.8 * ((+y.link.px || 2400) / y.wMm);
if (!B) { if (!w.hidden) this._vetLimpar(); return; }
if (y._vetS === undefined) {
y._vetS = 0;
this._vetFonte(y).then(function (K) { y._vetS = K || ""; if (x._st === v) x._vetAtualizar(); }, function () { y._vetS = ""; });
return;
}
if (!y._vetS) return;
if (v.vetCur) this._vetPosicionar();
var C = v.vetCur, D = this.q("palco").clientWidth, E = this.q("palco").clientHeight;
var F = -z.tx / z.s, G = -z.ty / z.s, H = D / z.s, I = E / z.s;
var J = C && F >= C.R.x - 1e-6 && G >= C.R.y - 1e-6 && F + H <= C.R.x + C.R.w + 1e-6 && G + I <= C.R.y + C.R.h + 1e-6 && Math.abs(C.s / z.s - 1) < 0.02;
if (C && J) return;
clearTimeout(v.vetT);
v.vetT = setTimeout(function () { if (x._st === v) x._vetRender(y); }, 150);
},
_vetPosicionar: function () {
var v = this._st, w = this.q("vet"), x = v && v.vetCur; if (!x || !w) return;
var y = v.v;
w.style.width = (x.R.w * y.s) + "px"; w.style.height = (x.R.h * y.s) + "px";
w.style.transform = "translate(" + (y.tx + x.R.x * y.s) + "px," + (y.ty + x.R.y * y.s) + "px)";
w.hidden = false;
},
_vetRender: function (v) {
var w = this._st, x = this, y = this.q("vet"), z = this.q("palco"); if (!w || !y || !z || !v._vetS) return;
var A = { s: w.v.s, tx: w.v.tx, ty: w.v.ty }, B = Math.min(a.devicePixelRatio || 1, 4);
var C = z.clientWidth, D = z.clientHeight, E = -A.tx / A.s, F = -A.ty / A.s, G = C / A.s, H = D / A.s, I = G * 0.3, J = H * 0.3;
var K = Math.max(0, E - I), L = Math.max(0, F - J), M = Math.min(v.wMm, E + G + I), N = Math.min(v.hMm, F + H + J);
if (!(M - K > 0.01 && N - L > 0.01)) return;
var O = { x: K, y: L, w: M - K, h: N - L }, P = O.w * A.s * B, Q = O.h * A.s * B;
if (P * Q > this.VET_MAX_PX) { var R = Math.sqrt(this.VET_MAX_PX / (P * Q)); P *= R; Q *= R; }
var S = ++w.vetSeq;
var T = f(w.ligs).map(function (X) { var Y = X.rect; return Y ? '<rect x="' + Y.x + '" y="' + Y.y + '" width="' + Y.w + '" height="' + Y.h + '" rx="1" fill="#2d6a9c" fill-opacity=".04" stroke="#2d6a9c" stroke-opacity=".55" stroke-width=".6" stroke-dasharray="2 1"/>' : ""; }).join("");
var U = v._vetS.replace(/^<svg\b[^>]*>/, function (X) {
return X.replace(/\swidth="[^"]*"/, ' width="' + Math.round(P) + '"').replace(/\sheight="[^"]*"/, ' height="' + Math.round(Q) + '"')
.replace(/viewBox="[^"]*"/, 'viewBox="' + O.x.toFixed(3) + " " + O.y.toFixed(3) + " " + O.w.toFixed(3) + " " + O.h.toFixed(3) + '"');
}).replace(/<\/svg>\s*$/, T + "</svg>");
var V = URL.createObjectURL(new Blob([U], { type: "image/svg+xml" })), W = new a.Image();
W.onload = function () {
if (x._st !== w || S !== w.vetSeq) { try { URL.revokeObjectURL(V); } catch (Y) {} return; }
var X = function () {
if (x._st !== w || S !== w.vetSeq) { try { URL.revokeObjectURL(V); } catch (Z) {} return; }
var Y = w.vetUrl; y.src = V; w.vetUrl = V; w.vetCur = { R: O, s: A.s, pw: Math.round(P), ph: Math.round(Q) };
x._vetPosicionar();
if (Y) setTimeout(function () { try { URL.revokeObjectURL(Y); } catch (Z) {} }, 400);
};
if (W.decode) W.decode().then(X, X); else X();
};
W.onerror = function () { try { URL.revokeObjectURL(V); } catch (X) {} if (x._st === w && S === w.vetSeq) { v._vetS = ""; x._vetLimpar(); } };
W.src = V;
},
_gzip: function (v) {
if (!a.CompressionStream || !a.Response || !a.Blob) return Promise.resolve("");
return new a.Response(new a.Blob([v]).stream().pipeThrough(new a.CompressionStream("gzip"))).arrayBuffer().then(function (w) {
var x = new Uint8Array(w), y = "", z = 0x8000; for (var A = 0; A < x.length; A += z) y += String.fromCharCode.apply(null, x.subarray(A, A + z));
return a.btoa(y);
})["catch"](function () { return ""; });
},
_gunzip: function (v) {
if (!a.DecompressionStream || !a.Response || !a.Blob) return Promise.resolve(null);
try {
var w = a.atob(v), x = new Uint8Array(w.length); for (var y = 0; y < w.length; y++) x[y] = w.charCodeAt(y);
return new a.Response(new a.Blob([x]).stream().pipeThrough(new a.DecompressionStream("gzip"))).text().then(function (z) { return /^<svg\b/.test(z) ? z : null; })["catch"](function () { return null; });
} catch (z) { return Promise.resolve(null); }
},
_imgParaData: function (v) {
if (/^data:/.test(v)) return Promise.resolve(v);
return a.fetch(v).then(function (w) { return w.blob(); }).then(function (w) {
return new Promise(function (x) { var y = new a.FileReader(); y.onload = function () { x(y.result); }; y.onerror = function () { x(""); }; y.readAsDataURL(w); });
})["catch"](function () { return ""; });
},
_svgFolha: function (v) {
var w = this, x = a.FolhaPdf, y = a.PranchaUI;
if (v._svgTxt !== undefined) return Promise.resolve(v._svgTxt);
if (!x || !x.svgDaFolha || !y || v.link || !v.folha || v.folha.imagemInteira) return Promise.resolve(null);
var z = this._st, A = !z; if (A) this._st = { fonte: "obra", folhas: [v], atual: 0, urls: [] };
var B = {}, C = this._st;
function D(E) { if (A) { (C.urls || []).forEach(function (F) { try { URL.revokeObjectURL(F); } catch (G) {} }); if (w._st === C) w._st = null; } return E; }
return this._htmlFolha(v, false, B).then(function () {
var E = B.rec; if (!E) return null;
var F = x.svgDaFolha(y, v.pr, v.folha, E, v.geo, null, null, null), G = Object.keys(F.imagens || {}), H = {}, I = {};
return Promise.all(G.map(function (J) {
return w._imgParaData(F.imagens[J]).then(function (K) {
H[J] = K; if (!K) return;
return new Promise(function (L) { var M = new a.Image(); M.onload = function () { I[J] = { w: M.naturalWidth, h: M.naturalHeight }; L(); }; M.onerror = function () { L(); }; M.src = K; });
});
})).then(function () {
var J = x.svgDaFolha(y, v.pr, v.folha, E, v.geo, I, null, null), K = J.svg;
K = K.replace(/<image data-im="([^"]+)"/g, function (L, M) { return H[M] ? '<image xlink:href="' + H[M] + '"' : '<image'; });
K = K.replace(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/, '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" font-family="Arial,Helvetica,sans-serif"');
return K;
});
}).then(function (E) { v._svgTxt = E; return D(E); }, function () { v._svgTxt = null; return D(null); });
},
_rasterDeSvg: function (v, w, x, y) {
var z = a.document, A = Math.round(w), B = Math.round(w * y / x);
var C = v.replace(/^<svg[^>]*>/, function (D) { return D.replace(/\swidth="[^"]*"/, ' width="' + A + '"').replace(/\sheight="[^"]*"/, ' height="' + B + '"'); });
return new Promise(function (D) {
var E = URL.createObjectURL(new a.Blob([C], { type: "image/svg+xml" })), F = new a.Image();
F.onload = function () {
var G = z.createElement("canvas"); G.width = A; G.height = B; var H = G.getContext("2d");
H.fillStyle = "#fff"; H.fillRect(0, 0, A, B);
var I = null; try { H.drawImage(F, 0, 0, A, B); I = G.toDataURL("image/jpeg", 0.82); } catch (J) { I = null; }
try { URL.revokeObjectURL(E); } catch (J) {} D(I);
};
F.onerror = function () { try { URL.revokeObjectURL(E); } catch (G) {} D(null); };
F.src = E;
});
},
_svgz: function (v) {
var w = this, x = b().MAX_SVGZ_FOLHA;
return this._svgFolha(v).then(function (y) { return y ? w._gzip(y) : ""; }).then(function (y) { return y && y.length <= x ? y : ""; }, function () { return ""; });
},
mmDe: function (v, w) { var x = this._st, y = this.q("palco").getBoundingClientRect(); return { x: (v - y.left - x.v.tx) / x.v.s, y: (w - y.top - x.v.ty) / x.v.s }; },
telaDeMm: function (v, w) { var x = this._st, y = this.q("palco").getBoundingClientRect(); return { x: y.left + x.v.tx + v * x.v.s, y: y.top + x.v.ty + w * x.v.s }; },
_ligarPalco: function () {
var v = this.q("palco"), w = this, x = {}, y = 0, z = null, A = null;
function B() { return Object.keys(x).map(function (D) { return x[D]; }); }
v.addEventListener("pointerdown", function (D) {
var E = w._st; if (!E || E.modo !== "2d" || E.ocupado) return;
if (D.target && D.target.closest && D.target.closest("button")) return;
try { v.setPointerCapture(D.pointerId); } catch (I) {}
x[D.pointerId] = { x: D.clientX, y: D.clientY }; y = B().length;
var F = v.getBoundingClientRect();
if (y === 1) z = { x: D.clientX, y: D.clientY, t: D.timeStamp || m(), tx: E.v.tx, ty: E.v.ty, moveu: false };
if (y === 2) { var G = B()[0], H = B()[1]; A = { d: Math.hypot(G.x - H.x, G.y - H.y) || 1, s: E.v.s, mx: (G.x + H.x) / 2 - F.left, my: (G.y + H.y) / 2 - F.top, tx: E.v.tx, ty: E.v.ty }; if (z) z.moveu = true; }
});
v.addEventListener("pointermove", function (D) {
var E = w._st; if (!E || !x[D.pointerId]) return;
x[D.pointerId] = { x: D.clientX, y: D.clientY };
var F = v.getBoundingClientRect();
if (B().length === 2 && A) {
var G = B()[0], H = B()[1], I = Math.hypot(G.x - H.x, G.y - H.y), J = (G.x + H.x) / 2 - F.left, K = (G.y + H.y) / 2 - F.top;
var L = j(A.s * I / A.d, E.sMin || 0.05, E.sMax || 40), M = L / A.s;
E.v.s = L; E.v.tx = J - (A.mx - A.tx) * M; E.v.ty = K - (A.my - A.ty) * M; w._pintar2d();
} else if (z) {
var N = D.clientX - z.x, O = D.clientY - z.y;
if (Math.hypot(N, O) > 7) z.moveu = true;
if (z.moveu) { E.v.tx = z.tx + N; E.v.ty = z.ty + O; w._pintar2d(); }
}
});
function C(D) {
var E = w._st; if (!E || !x[D.pointerId]) return;
delete x[D.pointerId];
if (B().length < 2) A = null;
if (B().length === 1) { var F = B()[0]; z = { x: F.x, y: F.y, t: m(), tx: E.v.tx, ty: E.v.ty, moveu: true }; }
if (!B().length && z && D.type === "pointerup") {
var G = !z.moveu && (D.timeStamp || m()) - z.t < 900; z = null;
if (G) w.tocarTela(D.clientX, D.clientY);
}
}
v.addEventListener("pointerup", C); v.addEventListener("pointercancel", C);
v.addEventListener("wheel", function (D) {
var E = w._st; if (!E || E.modo !== "2d") return; D.preventDefault();
var F = v.getBoundingClientRect(); w._zoom(D.clientX - F.left, D.clientY - F.top, Math.exp(-D.deltaY * (D.ctrlKey ? 0.01 : 0.0016)));
}, { passive: false });
},
tocarTela: function (v, w) {
var x = this.mmDe(v, w), y = this.q("palco"), z = y.getBoundingClientRect();
var A = a.document.createElement("i"); A.className = "pviva-pulso"; A.style.left = (v - z.left) + "px"; A.style.top = (w - z.top) + "px";
this.q("marcas").appendChild(A); setTimeout(function () { if (A.parentNode) A.parentNode.removeChild(A); }, 800);
return this.tocarMm(x.x, x.y);
},
tocarMm: function (v, w, x) {
var y = this._st; if (!y || y.ocupado || y.modo !== "2d") return Promise.resolve(false);
try { if (y.fonte === "obra" && a.TesteModulo && TesteModulo.tocar) TesteModulo.tocar("pranchaviva"); } catch (B) {}
this.guia(false);
var z = b().ligacaoEm(y.ligs, v, w);
if (!z) {
var A = y.folhas[y.atual];
this._msg(y.ligs.length ? "Esse ponto fica fora das vistas ligadas ao modelo (os quadros com o contorno azul). Toque dentro de um deles." :
(A && A.folha && A.folha.imagemInteira ? "Esta folha é uma imagem pronta sem a matriz de ligação: importe-a com o pranchas.json do gerador (Importar pranchas ligadas)." :
y.fonte === "link" ? "Esta folha não tem vista ligada ao modelo. Escolha outra prancha na lista." :
y.espera3d && y.espera3d.motivo === "sem-modelo" ? "As vistas desta folha são desenhadas do modelo: abra o modelo da obra (botões abaixo) para tocar nela." :
"Esta folha não tem vista do modelo: use Gerar as pranchas do modelo (na lista), posicione uma planta ou um corte nela (Pranchas do projeto), ou monte a prancha com pontos de vista."), "aviso");
return Promise.resolve(false);
}
if (y.espera3d) {
if (y.espera3d.motivo === "carregando") {
y.pendente = { lig: z, x: v, y: w, extra: x || {} };
this._pintarFaixa();
this._msg("Guardei o ponto: ele abre no 3D assim que o modelo terminar de chegar.", "info");
} else this._msg("O modelo 3D desta obra não está aberto: abra os modelos da obra ou um arquivo IFC (botões abaixo).", "aviso");
return Promise.resolve(false);
}
return this.irPara3D(z, v, w, x || {});
},
_api: function () { var v = d(); return v && v.pranchaVivaApi ? v.pranchaVivaApi() : null; },
_guardarCena: function () {
var v = this._st, w = d(), x = this._api(); if (v.salvo || !x) return;
var y = null; try { y = w.estadoVista ? w.estadoVista() : null; } catch (z) { y = null; }
v.salvo = { est: y, clip: (x.renderer.clippingPlanes || []).slice(), local: !!x.renderer.localClippingEnabled, fov: x.camera.fov,
pos: x.camera.position.toArray(), alvo: x.orbit ? x.orbit.target.toArray() : null };
try { if (w.corteEstado && w.corteEstado().on && w.corte) w.corte(false); } catch (z) {}
try { if (w.planta) w.planta(false); } catch (z) {}
try { if (w.caixaCorteAtiva && w.caixaCorteAtiva() && w.caixaCorte) w.caixaCorte(false); } catch (z) {}
this._ligarTick(true);
this._ligarCanvas(true);
try { this._estiloEntrar(); } catch (z) {}
},
_estiloPref: function () { try { return a.localStorage.getItem("orcapro:pranchaviva:estilo3d") === "sombreado" ? "sombreado" : "realista"; } catch (v) { return "realista"; } },
_estiloEntrar: function () {
var v = this._st, w = d(); if (!v || !w || !w.estiloVisual || !w.estiloVisualEstado) return;
var x = null; try { x = w.estiloVisualEstado(); } catch (z) { x = null; }
if (!x) return;
if (v.estiloAntes == null) v.estiloAntes = x.modo;
var y = this._estiloPref(); v.estilo3d = y;
if (x.modo !== y) w.estiloVisual(y, { naoGravar: true });
this._pintarEstilo();
},
_estiloSair: function () {
var v = this._st, w = d(); if (!v || !w || v.estiloAntes == null) return;
var x = v.estiloAntes; v.estiloAntes = null;
if (v.fonte === "link") return;
try { var y = w.estiloVisualEstado(); if (y && y.modo !== x && w.estiloVisual) w.estiloVisual(x, { naoGravar: true }); } catch (z) {}
},
_estiloTrocar: function () {
var v = this._st, w = d(); if (!v || !w || !w.estiloVisual) return false;
var x = v.estilo3d === "realista" ? "sombreado" : "realista"; v.estilo3d = x;
try { a.localStorage.setItem("orcapro:pranchaviva:estilo3d", x); } catch (y) {}
this._pintarEstilo();
this._msg(x === "realista" ? "Realista: materiais e texturas do projeto." : "Sombreado: só a cor de cada material.", "ok");
return w.estiloVisual(x, { naoGravar: true });
},
_pintarEstilo: function () {
var v = this._st, w = this.q("estilo-bt"); if (!w || !v) return;
var x = v.estilo3d !== "sombreado"; w.setAttribute("aria-pressed", String(x)); w.classList.toggle("ligado", x);
var y = w.querySelector(".pviva-rot"); if (y) y.textContent = x ? "Realista" : "Sombreado";
},
_restaurarCena: function () {
var v = this._st, w = d(), x = this._api(); if (!v || !v.salvo) return;
this._medir(false);
this._tirarDesenho();
this._ligarTick(false);
var y = v.salvo; v.salvo = null;
try { this._estiloSair(); } catch (z) {}
if (x) {
x.renderer.clippingPlanes = y.clip; x.renderer.localClippingEnabled = y.local;
x.camera.fov = y.fov; x.camera.updateProjectionMatrix();
if (x.orbit) x.orbit.enabled = true;
}
if (v.selFeita) { try { w.selecionar([], "trocar"); } catch (z) {} v.selFeita = false; }
Object.keys(v.discOff).forEach(function (z) { try { w.disciplinaVisivel(z, true); } catch (A) {} });
v.discOff = {};
try { if (y.est && w.aplicarVista && a.BimVista) w.aplicarVista(BimVista.vista({ nome: "_antes", completa: true, camera: y.est.camera, cortes: y.est.cortes, visibilidade: y.est.visibilidade, aparencias: y.est.aparencias, modelos: y.est.modelos, estilo: y.est.estilo, medidas: y.est.medidas, cotaRede: y.est.cotaRede })); }
catch (z) { if (x && y.alvo) { x.camera.position.fromArray(y.pos); x.orbit.target.fromArray(y.alvo); } }
},
_planos: function (v, w) {
var x = this._st, y = this._api(); if (!y) return;
var z = y.THREE, A = x.ligCorte || x.lig;
if (!x.corteOn || !A) { y.renderer.clippingPlanes = []; return; }
var B = b().planosCorte(A, v, w);
x._pl = x._pl || [new z.Plane(), new z.Plane()];
var C = B.map(function (D, E) { x._pl[E].normal.set(D.normal[0], D.normal[1], D.normal[2]); x._pl[E].constant = D.constante; return x._pl[E]; });
y.renderer.localClippingEnabled = true;
y.renderer.clippingPlanes = C;
},
_desenho: function (v) {
var w = this._st, x = this._api(), y = this; if (!x || !v || v.tipo !== "plano") return Promise.resolve(null);
var z = x.THREE, A = v.enc ? { x: v.enc.ox, y: v.enc.oy, w: v.vb.w * v.enc.k, h: v.vb.h * v.enc.k } : v.rect;
var B = v.n, C = 0.003;
var D = [[A.x, A.y], [A.x + A.w, A.y], [A.x + A.w, A.y + A.h], [A.x, A.y + A.h]].map(function (H) { var I = b().doPapel(v, H[0], H[1]); return new z.Vector3(I[0] + B[0] * C, I[1] + B[1] * C, I[2] + B[2] * C); });
var E = new z.BufferGeometry();
E.setAttribute("position", new z.Float32BufferAttribute([].concat.apply([], D.map(function (H) { return [H.x, H.y, H.z]; })), 3));
E.setAttribute("uv", new z.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 0], 2));
E.setIndex([0, 1, 2, 0, 2, 3]);
var F = new z.Mesh(E, new z.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 1, side: z.DoubleSide, depthTest: false, depthWrite: false, toneMapped: false }));
F.renderOrder = 9000; F.raycast = function () {};
var G = new z.Group(); G.add(F); G.name = "prancha-viva";
x.scene.add(G);
w.quad = { grp: G, papel: F, tinta: null, geo: E };
return this._imagemDoDesenho(v, A).then(function (H) {
if (!H || !w.quad || w.quad.grp !== G) return null;
var I = new z.CanvasTexture(H); try { I.colorSpace = z.SRGBColorSpace; } catch (K) {}
try { I.anisotropy = x.renderer.capabilities.getMaxAnisotropy(); } catch (K) {}
var J = new z.Mesh(E, new z.MeshBasicMaterial({ map: I, transparent: true, side: z.DoubleSide, depthTest: false, depthWrite: false, toneMapped: false }));
J.renderOrder = 9001; J.raycast = function () {};
G.add(J); w.quad.tinta = J; w.quad.tex = I;
if (w.quad.opTinta != null) J.material.opacity = w.quad.opTinta;
return J;
})["catch"](function () { return null; });
},
_tirarDesenho: function () {
var v = this._st, w = this._api(); if (!v || !v.quad) return;
var x = v.quad; v.quad = null;
try { if (w) w.scene.remove(x.grp); } catch (y) {}
try { x.geo.dispose(); x.papel.material.dispose(); if (x.tinta) { x.tinta.material.dispose(); } if (x.tex) x.tex.dispose(); } catch (y) {}
},
_imagemDoDesenho: function (v, w) {
var x = this._st, y = x.folhas[x.atual], z = a.document;
var A = v.textura || {};
function B(L, M, N, O) {
return new Promise(function (P) {
var Q = new Image(); Q.decoding = "async";
Q.onload = function () {
var R = z.createElement("canvas"); R.width = M; R.height = N;
var S = R.getContext("2d"); S.imageSmoothingEnabled = true; S.imageSmoothingQuality = "high";
try { if (O) S.drawImage(Q, O.x, O.y, O.w, O.h, 0, 0, M, N); else S.drawImage(Q, 0, 0, M, N); } catch (T) { P(null); return; }
P(R);
};
Q.onerror = function () { P(null); };
Q.src = L;
});
}
var C = Math.min(4, 4096 / Math.max(w.w, w.h)), D = Math.max(8, Math.round(w.w * C)), E = Math.max(8, Math.round(w.h * C));
if (A.tipo === "svg" && a.PranchaUI && a.BimFolhaUI) {
var F = null; try { F = (A.bloco && BimFolhaUI.desenhoVp) ? BimFolhaUI.desenhoVp(A.bloco) : BimFolhaUI.desenho(A.vistaId); } catch (L) { F = null; }
if (!F) return Promise.resolve(null);
var G = A.bloco, H = v.vb;
var I = PranchaUI.viewportSvg(F, G)
.replace(/<rect[^>]*class="d2-papel"[^>]*\/>/g, "")
.replace(/width="100%" height="100%"/, 'width="' + D + '" height="' + E + '"')
.replace(/viewBox="[^"]*"/, 'viewBox="' + H.x + " " + H.y + " " + H.w + " " + H.h + '"');
var J = URL.createObjectURL(new Blob([I], { type: "image/svg+xml" }));
return B(J, D, E, null).then(function (L) { try { URL.revokeObjectURL(J); } catch (M) {} return L; });
}
if (A.tipo === "img" || (y && y.link)) {
var K = y && y.link ? y.link.img : (x.rec && x.rec.imagens ? x.rec.imagens[A.chave] : "");
if (!K) return Promise.resolve(null);
return new Promise(function (L) {
var M = new Image(); M.onload = function () {
var N = M.naturalWidth / y.wMm, O = M.naturalHeight / y.hMm;
var P = z.createElement("canvas"); P.width = D; P.height = E;
var Q = P.getContext("2d");
try { Q.drawImage(M, w.x * N, w.y * O, w.w * N, w.h * O, 0, 0, D, E); } catch (V) { L(null); return; }
try { var R = Q.getImageData(0, 0, D, E), S = R.data; for (var T = 0; T < S.length; T += 4) { var U = (S[T] + S[T + 1] + S[T + 2]) / 3; if (U > 235) S[T + 3] = 0; else S[T + 3] = Math.min(255, (255 - U) * 1.6); } Q.putImageData(R, 0, 0); } catch (V) {}
L(P);
};
M.onerror = function () { L(null); }; M.src = K;
});
}
return Promise.resolve(null);
},
_ligarTick: function (v) {
var w = this._st, x = this._api(), y = this; if (!w || !x) return;
function z(A, B) { var C = A.indexOf(B); if (C >= 0) A.splice(C, 1); }
if (!v) { if (w.tick) z(x.tickExtra, w.tick); if (w.tickPos) z(x.tickPos, w.tickPos); w.tick = w.tickPos = null; return; }
if (w.tick) return;
w.tick = function () { if (w.anim) { try { w.anim(m()); } catch (A) { w.anim = null; } } };
w.tickPos = function () { if (w.modo === "3d") { try { y._sobreposicoes(); } catch (A) {} } };
x.tickExtra.push(w.tick); x.tickPos.push(w.tickPos);
},
_aplicarCam: function (v, w) {
var x = this._api(); if (!x) return;
var y = b().posDe(v), z = x.camera;
if (w != null && Math.abs(z.fov - w) > 1e-6) { z.fov = w; z.updateProjectionMatrix(); }
z.up.set(0, 1, 0); z.position.set(y[0], y[1], y[2]); z.lookAt(v.alvo[0], v.alvo[1], v.alvo[2]);
if (x.orbit) x.orbit.target.set(v.alvo[0], v.alvo[1], v.alvo[2]);
},
_camAtual: function () {
var v = this._api(), w = v.camera, x = v.orbit ? v.orbit.target : null;
return b().esferico(x ? [x.x, x.y, x.z] : [0, 0, 0], [w.position.x, w.position.y, w.position.z]);
},
_animar: function (v, w) {
var x = this._st;
v = v * (x.lento || 1);
return new Promise(function (y) {
var z = null;
x.anim = function (A) {
if (z == null) z = A;
var B = x.congela != null ? +x.congela : Math.min(1, (A - z) / v);
w(B);
if (B >= 1) { x.anim = null; y(); }
};
});
},
_caixa: function () {
var v = d(), w = null; try { w = v.pavimentos2d ? v.pavimentos2d().caixa : null; } catch (x) { w = null; }
return w;
},
_raio: function (v) {
var w = this._api(); if (!w) return null;
var x = w.THREE, y = new x.Raycaster(new x.Vector3(v.origem[0], v.origem[1], v.origem[2]), new x.Vector3(v.dir[0], v.dir[1], v.dir[2]));
var z = y.intersectObjects(w.modelRoot.children, true);
for (var A = 0; A < z.length; A++) { var B = z[A].object, C = true; while (B) { if (B.visible === false) { C = false; break; } B = B.parent; } if (C) return [z[A].point.x, z[A].point.y, z[A].point.z]; }
return null;
},
_montarJa: function () {
var v = d(), w = null;
try { w = v && v.explodirMontar ? v.explodirMontar({ agora: true }) : null; } catch (x) { w = null; }
if (w && w.desfeita) k("A vista explodida foi desfeita: a folha mostra o modelo montado.", "aviso");
return !!(w && w.desfeita);
},
irPara3D: function (v, w, x, y) {
var z = this._st, A = this, B = this._api(), C = b();
if (!z.cenario) this._montarJa();
if (!B) { k("O visualizador 3D não está aberto.", "erro"); return Promise.resolve(false); }
z.ocupado = true;
this._pausar3d(false);
this._guardarCena();
var D = B.canvas.getBoundingClientRect(), E;
if (v.tipo === "plano") E = C.doPapel(v, w, x);
else {
var F = C.raioDoPapel(v, w, x);
E = this._raio(F);
if (!E) { var G = Math.sqrt(Math.pow(v.cam.alvo[0] - v.cam.pos[0], 2) + Math.pow(v.cam.alvo[1] - v.cam.pos[1], 2) + Math.pow(v.cam.alvo[2] - v.cam.pos[2], 2)); E = [F.origem[0] + F.dir[0] * G, F.origem[1] + F.dir[1] * G, F.origem[2] + F.dir[2] * G]; }
}
var H = this._caixa(), I = H ? Math.sqrt(Math.pow(H.max[0] - H.min[0], 2) + Math.pow(H.max[1] - H.min[1], 2) + Math.pow(H.max[2] - H.min[2], 2)) : 40;
var J = z.salvo && z.salvo.fov ? z.salvo.fov : B.camera.fov, K = J, L;
if (v.tipo === "plano") {
var M = this.mmDe(D.left + D.width / 2, D.top + D.height / 2);
L = C.esfericoDaFolha(C.camDaFolha(v, M, z.v.s, D.height, J));
z.ligCorte = null;
} else {
L = C.esferico(v.cam.alvo, v.cam.pos);
var N = Math.max(20, v.rect.h * z.v.s);
K = j(2 * Math.atan(Math.tan(v.cam.fov * Math.PI / 360) * D.height / N) * 180 / Math.PI, 5, 150);
z.ligCorte = { tipo: "plano", vista: "planta", M: [[1, 0, 0], [0, 0, E[1] + 1.1], [0, 1, 0]], n: [0, -1, 0], rect: { x: E[0] - 1, y: E[2] - 1, w: 2, h: 2 }, mmPorM: 1, cota: E[1] + 1.1 };
}
var O = C.camFinal(v, E, L, I);
var P = C.extensao(z.ligCorte || v, H);
var Q = y && y.marca ? y.marca : null;
z.lig = v; z.alvo = { P: E, mm: { x: w, y: x }, nome: y && y.ambiente ? y.ambiente.nome : Q ? (Q.nome || Q.rotulo || "") : "", area: y && y.ambiente ? y.ambiente.area : 0, marca: Q };
z.off = 0; z.offMin = Math.min(-0.05, P.kmin + 0.2); z.offMax = Math.max(0.05, P.kmax - 0.5);
z.corteOn = v.tipo === "plano"; z.sel = null;
this._painelInfo(null);
if (v.tipo === "plano") this._desenho(v);
z.cam0 = { e: L, fov: K }; z.fovBase = J;
this._planos(0, 0.005);
this._aplicarCam(L, K);
if (B.orbit) B.orbit.enabled = false;
z.modo = "trans"; z.el.classList.add("pviva-trans");
var R = this.q("palco"), S = this.q("dica"); if (S) S.hidden = true;
this._tit(z.folhas[z.atual].titulo, "saindo da prancha…");
return this._animar(2300, function (T) {
var U = C.suave(j(T / 0.92, 0, 1));
A._aplicarCam(C.interp(L, O, U), K + (J - K) * U);
R.style.opacity = String(1 - C.suave(j(T / 0.3, 0, 1)));
if (z.quad) {
z.quad.papel.material.opacity = 1 - C.suave(j((T - 0.05) / 0.5, 0, 1));
var V = T < 0.7 ? 1 : 1 - 0.85 * C.suave((T - 0.7) / 0.3); z.quad.opTinta = V; if (z.quad.tinta) z.quad.tinta.material.opacity = V;
}
if (v.tipo === "plano") A._planos(0, T >= 1 ? null : Math.max(0.005, P.kmax * C.suave(j((T - 0.12) / 0.88, 0, 1))));
}).then(function () {
if (A._st !== z) return false;
A._aplicarCam(O, J);
if (B.orbit) { B.orbit.enabled = true; try { B.orbit.update(); } catch (T) {} }
z.modo = "3d"; z.el.classList.remove("pviva-trans"); z.el.classList.add("pviva-em3d");
R.style.opacity = "";
A.q("3d").hidden = false;
A.moverCorte(0);
A._pintarBotoes();
A._tit(z.folhas[z.atual].titulo + " · 3D", "arraste para girar · role ou pince para aproximar · toque numa peça");
A._montarSobre();
z.ocupado = false;
if (Q) { try { A._escolherMarca(Q); } catch (T) {} }
try { if (a.Auditoria && Auditoria.registrar) Auditoria.registrar("prancha-viva", "3d", { vista: v.nome || "", tipo: v.vista || v.tipo, marca: Q ? Q.tipo : "" }); } catch (T) {}
return true;
});
},
pontoDeVolta: function () {
var v = this._st, w = this._api();
if (v.sel && v.sel.P) return v.sel.P;
var x = w && w.orbit ? w.orbit.target : null;
return x ? [x.x, x.y, x.z] : (v.alvo ? v.alvo.P : [0, 0, 0]);
},
mmDeVolta: function (v) {
var w = this._st, x = w.lig, y = b(), z;
if (!x) return null;
z = y.paraPapel(x, v);
var A = x.rect;
if (!isFinite(z.x) || !isFinite(z.y)) z = { x: A.x + A.w / 2, y: A.y + A.h / 2 };
return { x: j(z.x, A.x, A.x + A.w), y: j(z.y, A.y, A.y + A.h), fora: !(z.x >= A.x && z.y >= A.y && z.x <= A.x + A.w && z.y <= A.y + A.h) };
},
voltar: function (v) {
var w = this._st, x = this, y = this._api(), z = b();
if (w && w.cenario) return this.fecharCenario(v);
if (!w || w.modo !== "3d" || w.ocupado || !y) return Promise.resolve(false);
w.ocupado = true;
this._medir(false); this._painelInfo(null); this._abrirDisc(false);
var A = this.pontoDeVolta(), B = this.mmDeVolta(A), C = w.lig;
var D = y.canvas.getBoundingClientRect(), E = this.q("palco").getBoundingClientRect();
w.v.tx = D.left + D.width / 2 - E.left - B.x * w.v.s; w.v.ty = D.top + D.height / 2 - E.top - B.y * w.v.s;
this._pintar2d();
var F = this._camAtual(), G, H = w.fovBase;
if (C.tipo === "plano") G = z.esfericoDaFolha(z.camDaFolha(C, B, w.v.s, D.height, w.fovBase));
else { G = w.cam0.e; H = w.cam0.fov; }
this.q("3d").hidden = true; this.q("sobre").innerHTML = "";
w.el.classList.remove("pviva-em3d"); w.el.classList.add("pviva-trans");
var I = this.q("palco"); I.style.opacity = "0";
if (y.orbit) y.orbit.enabled = false;
var J = w.off, K = z.extensao(C.tipo === "plano" ? C : null, this._caixa());
w.corteOn = C.tipo === "plano";
if (!w.quad && C.tipo === "plano") this._desenho(C);
this._tit(w.folhas[w.atual].titulo, "voltando para a folha…");
return this._animar(v ? 650 : 1500, function (L) {
var M = z.suave(L);
x._aplicarCam(z.interp(F, G, M), w.fovBase + (H - w.fovBase) * M);
if (C.tipo === "plano") x._planos(J * (1 - M), Math.max(0.005, K.kmax * (1 - z.suave(j(L / 0.85, 0, 1)))));
if (w.quad && C.n) { var N = J * (1 - M); w.quad.grp.position.set(C.n[0] * N, C.n[1] * N, C.n[2] * N); w.quad.grp.visible = true; }
if (w.quad) { w.quad.papel.material.opacity = z.suave(j((L - 0.35) / 0.6, 0, 1)); w.quad.opTinta = 1; if (w.quad.tinta) w.quad.tinta.material.opacity = 1; }
I.style.opacity = String(z.suave(j((L - 0.72) / 0.28, 0, 1)));
}).then(function () {
if (x._st !== w) return false;
w.modo = "2d"; w.el.classList.remove("pviva-trans"); I.style.opacity = "";
x._tirarDesenho();
if (y) { y.renderer.clippingPlanes = []; }
var L = x.q("dica"); if (L) L.hidden = false;
x._tit(w.folhas[w.atual].titulo, "toque num ponto para abrir o 3D");
var M = x.telaDeMm(B.x, B.y), N = I.getBoundingClientRect();
var O = a.document.createElement("i"); O.className = "pviva-pulso"; O.style.left = (M.x - N.left) + "px"; O.style.top = (M.y - N.top) + "px";
x.q("marcas").appendChild(O); setTimeout(function () { if (O.parentNode) O.parentNode.removeChild(O); }, 900);
w.volta = { mm: B, P: A };
x._pausar3d(true);
w.ocupado = false;
return true;
});
},
moverCorte: function (v) {
var w = this._st; if (!w) return;
w.off = j(+v || 0, w.offMin, w.offMax);
this._planos(w.off, null);
var x = w.ligCorte || w.lig, y = this.q("corterange"), z = this.q("cortetxt");
var A = (w.off - w.offMin) / Math.max(1e-6, w.offMax - w.offMin);
if (y) y.value = String(Math.round(((x && (x.vista === "planta")) ? 1 - A : A) * 1000));
if (z) z.textContent = w.corteOn ? b().textoCorte(x, w.off) : "Corte desligado";
if (w.quad) {
var B = Math.abs(w.off) > 0.02;
w.quad.opTinta = B ? 0.12 : 0.15; if (w.quad.tinta) w.quad.tinta.material.opacity = w.quad.opTinta;
var C = x.n; w.quad.grp.position.set(C[0] * w.off, C[1] * w.off, C[2] * w.off);
w.quad.grp.visible = w.corteOn;
}
},
_ligarCorte: function () {
var v = this, w = this.q("corterange"); if (!w) return;
w.addEventListener("input", function () {
var x = v._st; if (!x) return;
var y = x.ligCorte || x.lig, z = (+w.value) / 1000;
v.moverCorte(x.offMin + (x.offMax - x.offMin) * ((y && y.vista === "planta") ? 1 - z : z));
});
},
_pontoAlca: function () {
var v = this._st, w = v.ligCorte || v.lig, x = w.n, y = v.alvo ? v.alvo.P : [0, 0, 0];
var z = b().planosCorte(w, v.off, null)[0];
if (!z) return y;
var A = x[0] * y[0] + x[1] * y[1] + x[2] * y[2] + z.constante;
return [y[0] - x[0] * A, y[1] - x[1] * A, y[2] - x[2] * A];
},
_montarSobre: function () {
var v = this._st, w = this.q("sobre"), x = this; if (!w) return;
w.innerHTML = "";
var y = a.document, z = y.createElement("div"); z.className = "pviva-pino"; z.setAttribute("data-pviva", "pino");
var A = v.alvo.P;
z.innerHTML = "<b>" + h(v.alvo.nome || "Ponto tocado na prancha") + "<small>" + (v.alvo.area ? i(v.alvo.area) + " m² · " : "") + "X " + i(A[0]) + " · Y " + i(-A[2]) + " · Z " + i(A[1]) + " m</small></b><i></i>";
w.appendChild(z);
var B = y.createElement("div"); B.className = "pviva-alca"; B.setAttribute("data-pviva", "alca"); B.setAttribute("role", "slider"); B.setAttribute("aria-label", "Arrastar o plano de corte"); B.title = "Arraste para mover o corte";
B.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4"/></svg>';
w.appendChild(B);
var C = null;
B.addEventListener("pointerdown", function (E) {
E.stopPropagation(); E.preventDefault(); try { B.setPointerCapture(E.pointerId); } catch (O) {}
var F = x._api(), G = v.ligCorte || v.lig, H = x._pontoAlca(), I = G.n, J = d();
var K = J.telaDe(H[0], H[1], H[2]), L = J.telaDe(H[0] + I[0], H[1] + I[1], H[2] + I[2]);
var M = L.x - K.x, N = L.y - K.y;
C = { x: E.clientX, y: E.clientY, off: v.off, vx: M, vy: N, l2: M * M + N * N || 1 };
if (F && F.orbit) F.orbit.enabled = false;
});
B.addEventListener("pointermove", function (E) { if (!C) return; x.moverCorte(C.off + ((E.clientX - C.x) * C.vx + (E.clientY - C.y) * C.vy) / C.l2); });
function D() { if (!C) return; C = null; var E = x._api(); if (E && E.orbit) E.orbit.enabled = true; }
B.addEventListener("pointerup", D); B.addEventListener("pointercancel", D);
this._sobreposicoes();
},
_sobreposicoes: function () {
var v = this._st, w = d(); if (!v || v.modo !== "3d" || !w || !w.telaDe) return;
var x = v.el.getBoundingClientRect(), y = this.q("pino"), z = this.q("alca");
if (y && v.alvo) { var A = w.telaDe(v.alvo.P[0], v.alvo.P[1], v.alvo.P[2]); y.style.left = (A.x - x.left) + "px"; y.style.top = (A.y - x.top) + "px"; y.hidden = !!A.atras; }
if (z) {
if (!v.corteOn) { z.hidden = true; return; }
var B = this._pontoAlca(), C = w.telaDe(B[0], B[1], B[2]); z.style.left = (C.x - x.left) + "px"; z.style.top = (C.y - x.top) + "px"; z.hidden = !!C.atras;
}
},
_abrirDisc: function (v) {
var w = this._st, x = this.q("disc"), y = d(); if (!x) return;
if (v == null) v = x.hidden;
x.hidden = !v;
if (v) {
var z = []; try { z = y.disciplinas ? y.disciplinas() : []; } catch (B) { z = []; }
x.innerHTML = '<div style="font-weight:600;margin-bottom:4px">Disciplinas</div>' + (z.length ? z.map(function (B) {
return '<div class="pviva-disc-l"><label><input type="checkbox" data-pviva-disc="' + h(B.chave) + '"' + (B.oculta ? "" : " checked") + "> " + h(B.nome) + ' <small style="color:var(--pv-sub)">(' + (B.n || 0) + ")</small></label>" +
(z.length > 1 ? '<button type="button" class="pviva-so" data-pviva-so="' + h(B.chave) + '" title="Mostrar só esta disciplina (isolar)">só esta</button>' : "") + "</div>";
}).join("") + (z.length > 1 ? '<div style="margin-top:6px"><button type="button" class="pviva-so" data-pviva-so="*">mostrar todas</button></div>' : "") : '<div style="color:var(--pv-sub)">Só um modelo aberto.</div>');
function liga(B, C) { try { y.disciplinaVisivel(B, C); } catch (D) {} if (C) delete w.discOff[B]; else w.discOff[B] = 1; }
Array.prototype.forEach.call(x.querySelectorAll("[data-pviva-disc]"), function (B) {
B.onchange = function () { liga(B.getAttribute("data-pviva-disc"), B.checked); if (w.sel && !B.checked) A._painelInfo(null); };
});
Array.prototype.forEach.call(x.querySelectorAll("[data-pviva-so]"), function (B) {
B.onclick = function () {
var C = B.getAttribute("data-pviva-so");
z.forEach(function (D) { liga(D.chave, C === "*" || D.chave === C); });
Array.prototype.forEach.call(x.querySelectorAll("[data-pviva-disc]"), function (D) { D.checked = C === "*" || D.getAttribute("data-pviva-disc") === C; });
w.sel = null; A._painelInfo(null);
};
});
}
var A = this; this._pintarBotoes();
},
_medir: function (v) {
var w = this._st, x = d(); if (!w) return;
if (v == null) v = !w.medindo;
if (v === w.medindo) return;
w.medindo = !!v;
try { if (x && x.medir) x.medir(!!v); } catch (y) {}
if (v) { this._painelInfo(null); this._tit(w.folhas[w.atual].titulo + " · 3D", "Medir: toque em dois pontos do modelo (Esc sai)"); }
else if (w.modo === "3d") this._tit(w.folhas[w.atual].titulo + " · 3D", "arraste para girar · role ou pince para aproximar · toque numa peça");
this._pintarBotoes();
},
_pintarBotoes: function () {
var v = this._st; if (!v || !v.el) return;
function w(z, A) { Array.prototype.forEach.call(v.el.querySelectorAll('[data-pviva-acao="' + z + '"]'), function (B) { B.classList.toggle("ligado", !!A); B.setAttribute("aria-pressed", String(!!A)); }); }
w("corte", v.corteOn); w("medir", v.medindo); var x = this.q("disc"); w("disc", x && !x.hidden);
var y = this.q("cortebox"); if (y) y.hidden = !v.corteOn;
},
_inicio: function () {
var v = this._st, w = this, x = this._caixa(), y = b(); if (!x || v.ocupado) return;
var z = [(x.min[0] + x.max[0]) / 2, x.min[1] + 1.5, (x.min[2] + x.max[2]) / 2], A = Math.sqrt(Math.pow(x.max[0] - x.min[0], 2) + Math.pow(x.max[2] - x.min[2], 2));
var B = this._camAtual(), C = { alvo: z, r: j(A * 1.25, 10, 2000), phi: 52 * Math.PI / 180, theta: B.theta };
var D = this._api(); if (D.orbit) D.orbit.enabled = false; v.ocupado = true;
this._animar(1100, function (E) { w._aplicarCam(y.interp(B, C, y.suave(E))); }).then(function () { if (D.orbit) D.orbit.enabled = true; v.ocupado = false; });
},
_ligarCanvas: function (v) {
var w = this._st, x = this._api(), y = this; if (!w || !x) return;
var z = x.canvas;
if (!v) { if (w.cvDown) { z.removeEventListener("pointerdown", w.cvDown, true); z.removeEventListener("pointerup", w.cvUp, true); } w.cvDown = w.cvUp = null; return; }
if (w.cvDown) return;
var A = null;
w.cvDown = function (B) { if (B.isPrimary !== false) A = { x: B.clientX, y: B.clientY, t: B.timeStamp || m() }; };
w.cvUp = function (B) {
if (!A || !y._st || w.modo !== "3d" || w.medindo) { A = null; return; }
var C = Math.hypot(B.clientX - A.x, B.clientY - A.y) < 6 && (B.timeStamp || m()) - A.t < 500; A = null;
if (!C) return;
y.selecionarEm(B.clientX, B.clientY);
};
z.addEventListener("pointerdown", w.cvDown, true); z.addEventListener("pointerup", w.cvUp, true);
},
selecionarEm: function (v, w) {
var x = this._st, y = d(), z = this._api(); if (!x || !y || !z) return null;
try { if (x.fonte === "obra" && a.TesteModulo && TesteModulo.tocar) TesteModulo.tocar("pranchaviva"); } catch (L) {}
var A = z.raycast ? z.raycast(v, w) : null, B = null;
try { B = y.uidEm ? y.uidEm(v, w) : null; } catch (L) { B = null; }
if (x.cenario) {
if (!A || !B) { try { if (y.focoSair) y.focoSair(); if (y.grupoFechar) y.grupoFechar(); } catch (L) {} x.sel = null; this._painelInfo(null); return null; }
var C = null; try { C = y.dadosPeca ? y.dadosPeca(B) : null; } catch (L) { C = null; }
if (C) {
var D = null; try { D = y.explodirEstado ? y.explodirEstado() : null; } catch (L) { D = null; }
if (D && D.alvo === 1 && y.grupoEscolher) {
var E = D.grupo || {}, F = !!(E.aberto && (E.uids || []).indexOf(B) >= 0);
if (!F) {
try { if (E.escolhido && y.grupoDaPeca) { var G = y.grupoDaPeca(B); if (!G || G.modulo !== E.modulo || G.mid !== E.mid) y.grupoFechar(); } } catch (L) {}
var H = null; try { H = y.grupoEscolher(B); } catch (L) { H = null; }
if (H && H.ok) { x.sel = null; this._painelInfo(null); return null; }
}
}
x.sel = { uid: B, P: [A.point.x, A.point.y, A.point.z] };
try { y.focoPeca(B); } catch (L) {}
var I = this.infoDaPeca(B);
this._painelInfo(I);
return I;
}
}
if (!A || !B) { x.sel = null; this._painelInfo(null); return null; }
var J = [A.point.x, A.point.y, A.point.z];
x.sel = { uid: B, P: J };
try { if (y.selecionar) { y.selecionar([B], "trocar"); x.selFeita = true; } } catch (L) {}
var K = this.infoDaPeca(B);
this._painelInfo(K, J);
return K;
},
_escolherMarca: function (v) {
var w = this._st, x = d(); if (!w || !x || !v) return null;
var y = w.fonte === "link" ? (w.uidDaChave && v.chave ? w.uidDaChave(v.chave) : "") : v.uid;
if (!y) return null;
var z = null; try { z = x.caixaUids ? x.caixaUids([y]) : null; } catch (C) { z = null; }
var A = z ? [(z.min[0] + z.max[0]) / 2, (z.min[1] + z.max[1]) / 2, (z.min[2] + z.max[2]) / 2] : (w.alvo ? w.alvo.P : null);
w.sel = { uid: y, P: A };
try { if (x.selecionar) { x.selecionar([y], "trocar"); w.selFeita = true; } } catch (C) {}
var B = this.infoDaPeca(y);
this._painelInfo(B, A);
return B;
},
infoDaPeca: function (v) {
var w = d(), x = e(), y = null;
try { (w.elementos || []).some(function (I) { if (I.uid === v) { y = I; return true; } return false; }); } catch (I) {}
y = y || { uid: v };
var z = null, A = [], B = null, C = [], D = "";
if (this._st && this._st.fonte === "obra" && x) {
try { (x._bimPlano && x._bimPlano.elementos || []).some(function (I) { if (I.id === v) { z = I; return true; } return false; }); } catch (I) {}
try { A = (x._b4F && x._b4F.r && x._b4F.r.etapas) || []; } catch (I) {}
try {
var E = x._bimOrcCtx ? x._bimOrcCtx() : null;
if (E && !E.erro && E.orc) {
var F = [];
f(E.orc.etapas).forEach(function (I) { f(I.itens).forEach(function (J) { if (J) F.push({ id: J.id, codigo: J.codigo, descricao: J.descricao, unidade: J.unidade, quantidade: J.quantidade, etapaNome: I.nome }); }); });
B = { itens: F }; C = E.vinculos || [];
}
} catch (I) {}
try { var G = a.BimQto && BimQto._classificarTipo ? BimQto._classificarTipo(y.tipo) : null; D = G ? G.cat : ""; } catch (I) {}
}
var H = null; try { H = w.dadosPeca ? w.dadosPeca(v) : null; } catch (I) { H = null; }
return b().infoPeca({ el: y, vol: H, plano4d: z, etapas: A, orc: B, vinculos: C, categoria: D, nomeCat: function (I) { try { return a.BIM4D ? BIM4D.nomeCat(I) : I; } catch (J) { return I; } } });
},
_temVol: function () { var v = d(); try { return ((v && v.elementos) || []).some(function (w) { return !!w.vol; }); } catch (w) { return false; } },
abrirCenario: function (v) {
var w = this._st, x = d(), y = this._api(), z = this;
if (!w || !x || !y) { k("O visualizador 3D não está aberto.", "erro"); return Promise.resolve(false); }
if (w.cenario) return Promise.resolve(true);
if (!this._temVol()) { k("Este modelo não traz a volumetria das peças.", "aviso"); return Promise.resolve(false); }
if (w.modo !== "2d") return this.voltar(true).then(function () { return z.abrirCenario(v); });
w.cenario = v; w.cenModo = null; w.cenCotasOff = false; w.sel = null;
try { w.cenGrp = x.grupoOpcoes({}); } catch (C) { w.cenGrp = null; }
try { x.grupoOpcoes({ clique: false, base: (window.innerWidth >= 600 ? 160 : 70), topo: null, cotasAuto: true }); } catch (C) {}
try { if (x.grupoOuvir) x.grupoOuvir(function () { var C = z._st, D = d(); if (!C || !C.cenario || !C.sel || !D) return; var E = null; try { E = D.explodirEstado(); } catch (F) { E = null; } if (E && E.foco) return; C.sel = null; z._painelInfo(null); }); } catch (C) {}
this._pausar3d(false);
this._guardarCena();
w.modo = "3d"; w.corteOn = false; w.lig = null; w.ligCorte = null;
try { y.renderer.clippingPlanes = []; } catch (C) {}
if (y.orbit) y.orbit.enabled = true;
w.el.classList.add("pviva-em3d", "pviva-cenario");
this.q("3d").hidden = false; this._painelInfo(null); this._tit("Peça a peça", "toque numa peça · explodir mostra cada uma");
try { if (x.home) x.home(); } catch (C) {}
this._pintarCen();
var A = this.q("dica"); if (A) A.hidden = true;
var B = this.q("faixa"); if (B) { B.hidden = true; }
try { if (a.Auditoria && Auditoria.registrar) Auditoria.registrar("prancha-viva", "cenario", { id: v }); } catch (C) {}
return Promise.resolve(true);
},
_cenarioLimpar: function () {
var v = d(), w = this._st;
try { this._fecharFicha(); } catch (y) {}
try { if (v.focoSair) v.focoSair(); } catch (y) {}
try { if (v.explodirMontar) v.explodirMontar({ semEnquadrar: true }); } catch (y) {}
try { if (v.cotasVivas) v.cotasVivas(false); } catch (y) {}
var x = w && w.cenGrp;
try { if (v.grupoOuvir) v.grupoOuvir(null); } catch (y) {}
try { if (v.grupoFechar) v.grupoFechar(); if (v.grupoOpcoes) v.grupoOpcoes({ clique: x ? x.clique : true, base: x ? x.base : 0, topo: x ? x.topo : null, cotasAuto: x ? x.cotasAuto : true }); } catch (y) {}
if (w) { w.cenario = null; w.cenModo = null; w.cenGrp = null; }
},
fecharCenario: function () {
var v = this._st, w = this;
if (!v || !v.cenario) return Promise.resolve(false);
this._cenarioLimpar();
this._painelInfo(null);
v.el.classList.remove("pviva-cenario", "pviva-em3d");
this.q("3d").hidden = true; this.q("sobre").innerHTML = "";
this._restaurarCena();
v.modo = "2d"; v.sel = null;
var x = this.q("dica"); if (x) x.hidden = !v.folhas.length;
this._tit(v.folhas[v.atual] ? v.folhas[v.atual].titulo : "Sem folhas", v.folhas[v.atual] ? "toque num ponto para abrir o 3D" : "");
this._pausar3d(true);
this._pintarLista();
return Promise.resolve(true);
},
_pintarCen: function () {
var v = this._st, w = d(); if (!v || !v.cenario || !w) return;
var x = w.explodirInfo ? w.explodirInfo() : { modos: [], motivo: "" }, y = w.explodirEstado ? w.explodirEstado() : null;
var z = this.q("cen-modos"), A = this;
if (z) z.innerHTML = x.modos.map(function (E) {
return '<button type="button" class="pviva-bt' + (y && y.ativo && y.modo === E.id ? " ligado" : "") + '" data-pviva-acao="cen-modo" data-modo="' + h(E.id) + '" aria-pressed="' + !!(y && y.ativo && y.modo === E.id) + '">' + h(E.nome) + "</button>";
}).join("");
var B = !x.modos.length;
Array.prototype.forEach.call(v.el.querySelectorAll('[data-pviva-acao="cen-explodir"],[data-pviva-acao="cen-montar"]'), function (E) { E.disabled = B; E.title = B ? x.motivo : E.title; });
var C = v.el.querySelector('[data-pviva-acao="cen-cotas"]'); if (C) { var D = !!(y && y.cotas); C.classList.toggle("ligado", D); C.setAttribute("aria-pressed", String(D)); }
},
cenExplodir: function (v) {
var w = this._st, x = d(); if (!w || !w.cenario || !x) return false;
var y = x.explodir(v || w.cenModo || undefined);
if (!y || !y.ok) { k((y && y.motivo) || "Não há o que explodir neste modelo.", "aviso"); this._pintarCen(); return false; }
w.cenModo = y.modo;
if (!w.cenCotasOff) { try { x.cotasVivas(true); } catch (z) {} }
this._pintarCen();
return true;
},
cenMontar: function () { var v = this._st, w = d(); if (!v || !v.cenario || !w) return false; w.explodirMontar(); this._pintarCen(); return true; },
cenCotas: function () {
var v = this._st, w = d(); if (!v || !v.cenario || !w) return false;
var x = w.explodirEstado ? w.explodirEstado() : null, y = !(x && x.cotas);
w.cotasVivas(y); v.cenCotasOff = !y; try { w.grupoOpcoes({ cotasAuto: y }); } catch (z) {}
this._pintarCen(); return y;
},
_htmlVol: function (v) {
if (!v) return "";
var w = '<div class="pviva-sec" data-pviva="vol"><b>Peça ' + h(v.marca) + '</b><dl>' +
(v.tipo ? "<dt>Tipo</dt><dd>" + h(v.tipo) + "</dd>" : "") + (v.secao ? "<dt>Seção</dt><dd>" + h(v.secao) + "</dd>" : "") +
(v.comprimentoTxt ? "<dt>Comprimento</dt><dd>" + h(v.comprimentoTxt) + "</dd>" : "") + "<dt>Furos</dt><dd>" + v.nFuros + "</dd></dl>";
if (v.nFuros) {
w += '<table class="pviva-furos" data-pviva="furos"><tr><th>s</th><th>ø</th><th>Face</th><th>Ligação</th></tr>' +
v.furos.map(function (x) { return "<tr><td>" + h(x.sTxt) + "</td><td>" + h(x.dTxt) + "</td><td>" + h(x.face) + (x.profTxt ? " · " + h(x.profTxt) : "") + "</td><td>" + h(x.ligacao || "—") + "</td></tr>"; }).join("") + "</table>";
}
if (v.ligacoes.length) w += '<div style="margin-top:6px"><span style="color:var(--pv-sub)">Ligações</span><ul class="pviva-lig-lista" data-pviva="ligacoes">' + v.ligacoes.map(function (x) { return "<li><b>" + h(x.codigo) + "</b> · " + h(x.tipo) + "</li>"; }).join("") + "</ul></div>";
if (v.ficha) w += '<div style="margin-top:8px"><button type="button" class="pviva-bt prim" data-pviva-acao="ficha" title="' + h(v.ficha.rotulo) + '">' + l("prancha", 14) + "Abrir a ficha</button></div>";
return w + "</div>";
},
_abrirFicha: function (v) {
var w = this._st, x = a.document, y = this.q("info") && this.q("info")._info, z = y && y.vol && y.vol.ficha, A = this;
if (!w || !z) return false;
this._fecharFicha(); this._cartaoGrupo(false);
var B = x.createElement("div"); B.className = "pviva-ficha"; B.setAttribute("data-pviva", "ficha"); B.setAttribute("role", "dialog"); B.setAttribute("aria-label", "Ficha da peça");
B.innerHTML = '<div class="pviva-ficha-topo"><b data-pviva="ficha-tit">' + h(z.rotulo) + '</b>' +
'<button type="button" class="pviva-bt" data-pviva-acao="ficha-menos" aria-label="Afastar">−</button><button type="button" class="pviva-bt" data-pviva-acao="ficha-mais" aria-label="Aproximar">+</button>' +
'<button type="button" class="pviva-bt" data-pviva-acao="ficha-ajustar">Ajustar</button><button type="button" class="pviva-bt prim" data-pviva-acao="ficha-fechar">Fechar</button></div>' +
'<div class="pviva-ficha-palco" data-pviva="ficha-palco"><img alt="" data-pviva="ficha-img"></div><div class="pviva-ficha-erro" data-pviva="ficha-erro" hidden></div>';
w.el.appendChild(B);
var C = this.q("ficha-palco"), D = this.q("ficha-img"), E = this.q("ficha-erro");
w.fichaV = { s: 1, tx: 0, ty: 0 };
D.onload = function () { A._fichaAjustar(); };
D.onerror = function () {
E.innerHTML = "<b>Não consegui abrir a ficha pela rede.</b><br>" + h(z.titulo) + (z.pagina ? ", página " + h(z.pagina) : "") + ". Confira a conexão e tente de novo.<div style='margin-top:8px'><button type='button' class='pviva-bt' data-pviva-acao='ficha-tentar'>Tentar de novo</button></div>";
E.hidden = false;
};
D.src = z.url + (v ? (z.url.indexOf("?") < 0 ? "?" : "&") + "t=" + Date.now() : "");
C.addEventListener("wheel", function (G) { G.preventDefault(); var H = C.getBoundingClientRect(); A._fichaZoom(G.deltaY < 0 ? 1.2 : 1 / 1.2, G.clientX - H.left, G.clientY - H.top); }, { passive: false });
var F = null;
C.addEventListener("pointerdown", function (G) { F = { x: G.clientX, y: G.clientY, tx: w.fichaV.tx, ty: w.fichaV.ty }; try { C.setPointerCapture(G.pointerId); } catch (H) {} });
C.addEventListener("pointermove", function (G) { if (!F) return; w.fichaV.tx = F.tx + G.clientX - F.x; w.fichaV.ty = F.ty + G.clientY - F.y; A._fichaPintar(); });
C.addEventListener("pointerup", function () { F = null; });
return true;
},
_fichaPintar: function () { var v = this._st, w = this.q("ficha-img"); if (!v || !v.fichaV || !w) return; var x = v.fichaV; w.style.transform = "translate(" + x.tx + "px," + x.ty + "px) scale(" + x.s + ")"; },
_fichaAjustar: function () {
var v = this._st, w = this.q("ficha-palco"), x = this.q("ficha-img"); if (!v || !w || !x || !x.naturalWidth) return;
var y = Math.min(w.clientWidth / x.naturalWidth, w.clientHeight / x.naturalHeight, 1) || 1;
v.fichaV = { s: y, tx: (w.clientWidth - x.naturalWidth * y) / 2, ty: (w.clientHeight - x.naturalHeight * y) / 2 };
this._fichaPintar();
},
_fichaZoom: function (v, w, x) {
var y = this._st; if (!y || !y.fichaV) return;
var z = y.fichaV, A = j(z.s * v, 0.05, 12), B = A / z.s;
z.tx = w - (w - z.tx) * B; z.ty = x - (x - z.ty) * B; z.s = A; this._fichaPintar();
},
_cartaoGrupo: function (v) { try { if (a.BIM && a.BIM.grupoOpcoes) a.BIM.grupoOpcoes({ cartao: v }); } catch (w) {} },
_fecharFicha: function () { var v = this.q("ficha"); if (v && v.parentNode) { v.parentNode.removeChild(v); this._cartaoGrupo(true); } if (this._st) this._st.fichaV = null; },
_painelInfo: function (v) {
var w = this._st, x = this.q("info"), y = this; if (!x) return;
if (!v) { x.hidden = true; x.innerHTML = ""; return; }
var z = w.fonte === "link";
var A = '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div><span style="font-size:11px;color:#5b6875">' + h(v.disciplina || "Peça") + "</span><h3>" + h(w.cenario && v.vol ? v.vol.marca : v.tipoPt) + '</h3></div><button type="button" class="pviva-bt" data-pviva-acao="info-fechar" title="Fechar" style="min-height:28px;padding:2px 6px">' + l("fechar", 14) + "</button></div>" +
"<dl>" + (v.nome ? "<dt>Nome</dt><dd>" + h(v.nome) + "</dd>" : "") + "<dt>Classe IFC</dt><dd>" + h(v.tipo || "—") + "</dd>" +
'<dt>GUID</dt><dd><span class="pviva-guid" data-pviva="guid">' + h(v.guid || "—") + "</span>" + (v.guid ? ' <button type="button" class="pviva-bt" data-pviva-acao="copiar-guid" style="min-height:24px;padding:1px 6px;font-size:11px">copiar</button>' : "") + "</dd></dl>";
var B = this._htmlVol(v.vol), C = A.indexOf("<dl>");
if (w.cenario && v.vol && C > -1) A = A.slice(0, C) + B + A.slice(C); else A += B;
if (!z) {
var D = v.item;
A += '<div class="pviva-sec" data-pviva="item"><b>Item do orçamento</b>' + (D ? "<div>" + h(D.descricao || "—") + "</div><div style='color:#5b6875;font-size:12px'>" + (D.codigo ? "código " + h(D.codigo) + " · " : "") +
(D.quantidade != null ? i(D.quantidade) + " " + h(D.unidade) : "") + (D.etapaNome ? " · " + h(D.etapaNome) : "") + "<br>ligado pelo " + h(D.como) + "</div>" : "<div style='color:#5b6875'>—</div>") + "</div>";
var E = v.etapa;
A += '<div class="pviva-sec" data-pviva="etapa"><b>Etapa do cronograma</b>' + (E ? "<div>" + h(E.nome) + "</div><div style='color:#5b6875;font-size:12px'>" + (E.inicio != null && E.fim != null ? "semanas " + h(E.inicio) + " a " + h(E.fim) + " · " : "") + h(E.como) + (E.ilustrativa ? " (sequência ilustrativa)" : "") + "</div>" : "<div style='color:#5b6875'>—</div>") + "</div>";
f(v.pendencias).forEach(function (F) {
A += '<div class="pviva-pend" data-pviva-pend="' + h(F.id) + '">' + h(F.texto) + '<div><button type="button" class="pviva-bt" data-pviva-acao="corrigir" data-pviva-alvo="' + h(F.acao) + '">' + l("editar", 14) + h(F.rotulo || "Corrigir") + '</button><button type="button" class="pviva-bt" data-pviva-acao="mostrar-3d">' + l("olho", 14) + "Mostrar no 3D</button></div></div>";
});
}
x.innerHTML = A; x.hidden = false;
x._info = v;
},
_corrigir: function (v) {
var w = a.BimShell;
try { this._mostrar(false); } catch (y) {}
this._pausar3d(false);
var x = this;
setTimeout(function () { k("Prancha Viva fica guardada: toque em Prancha Viva de novo para voltar.", "info"); }, 50);
if (v === "quatro-d") { try { w.executar("quatro-d"); } catch (y) {} }
else if (v === "orc-obra") { try { w.executar("orc-modelo"); } catch (y) {} k("Ligue a obra a um orçamento em Obras → editar → Vincular a um orçamento.", "aviso"); }
else { try { w.executar("orc-modelo"); } catch (y) {} }
x._fecharPorCorrecao = true;
},
_acao: function (v, w) {
var x = this._st, y = this, z = d(); if (!x) return;
if (v === "fechar") return this.fechar();
if (v === "tema") return this.tema();
if (v === "guia") return this.guia();
if (v === "guia-ok") return this.guia(false);
if (v === "marcas") { x.marcasOn = !x.marcasOn; w.classList.toggle("ligado", x.marcasOn); w.setAttribute("aria-pressed", String(x.marcasOn)); return this._posMarcas(); }
if (v === "abrir-modelos") return this._abrirModelosDaObra();
if (v === "abrir-ifc") return this._abrirIfc();
if (v === "gerar-modelo") return this.gerarDoModelo();
if (v === "refazer-desenho") return this.abrirFolha(x.atual, { refazer: true });
if (v === "baixar-pacote") return this.baixarPacote();
if (v === "ajustar") return this.ajustar();
if (v === "mais" || v === "menos") { var A = this.q("palco"); return this._zoom(A.clientWidth / 2, A.clientHeight / 2, v === "mais" ? 1.5 : 1 / 1.5); }
if (v === "voltar") return this.voltar();
if (v === "corte") { x.corteOn = !x.corteOn; this.moverCorte(x.off); this._pintarBotoes(); return; }
if (v === "estilo") return this._estiloTrocar();
if (v === "disc") return this._abrirDisc();
if (v === "medir") return this._medir();
if (v === "inicio") return this._inicio();
if (v === "info-fechar") { x.sel = null; return this._painelInfo(null); }
if (v === "copiar-guid") { var B = this.q("guid"); try { a.navigator.clipboard.writeText(B.textContent).then(function () { w.textContent = "copiado"; }, function () {}); } catch (D) {} return; }
if (v === "mostrar-3d") { if (x.sel) { try { z.enquadrarUids([x.sel.uid]); } catch (D) {} } return; }
if (v === "corrigir") return this._corrigir(w.getAttribute("data-pviva-alvo"));
if (v === "compartilhar") return this.compartilhar();
if (v === "ra") return this.ra();
if (v === "importar") return this.importar();
if (v === "cen-explodir") return this.cenExplodir();
if (v === "cen-montar") return this.cenMontar();
if (v === "cen-modo") return this.cenExplodir(w.getAttribute("data-modo"));
if (v === "cen-cotas") return this.cenCotas();
if (v === "cen-voltar") return this.fecharCenario();
if (v === "ficha") return this._abrirFicha();
if (v === "ficha-fechar") return this._fecharFicha();
if (v === "ficha-mais" || v === "ficha-menos") { var C = this.q("ficha-palco"); return this._fichaZoom(v === "ficha-mais" ? 1.4 : 1 / 1.4, C.clientWidth / 2, C.clientHeight / 2); }
if (v === "ficha-ajustar") return this._fichaAjustar();
if (v === "ficha-tentar") return this._abrirFicha(true);
if (v === "ir-pranchas") { this.fechar(); try { if (e() && e().bimPranchas) e().bimPranchas(); } catch (D) {} return; }
},
compartilhar: function () {
var v = this;
if (this._st && this._st.fonte === "link") return false;
return this.porta("compartilhar", function () {
var w = e(); if (!w || !w.bimQRImersivo) { k("O compartilhamento do projeto não carregou nesta tela.", "erro"); return false; }
if (v._st && v._st.modo === "3d") { v.voltar(true).then(function () { v.compartilhar(); }); return true; }
try { var x = w._rvOpcoes ? w._rvOpcoes() : {}; x.pranchas = true; if (w._rvGuardarOpcoes) w._rvGuardarOpcoes(x); } catch (y) {}
try { v._mostrar(false); } catch (y) {}
v._pausar3d(false);
w.bimQRImersivo();
setTimeout(function () {
var y = a.document.getElementById("rv-qr-ov");
if (!y) { try { v._mostrar(true); } catch (A) {} return; }
var z = setInterval(function () { if (!a.document.getElementById("rv-qr-ov")) { clearInterval(z); try { if (v._st) v._mostrar(true); } catch (A) {} } }, 400);
}, 60);
return true;
});
},
ra: function () {
var v = this, w = d();
var x = function () {
var y = false; try { y = (a.matchMedia && matchMedia("(pointer:coarse)").matches) || (a.navigator && navigator.maxTouchPoints > 1 && /Mobi|Android|iPhone|iPad/.test(navigator.userAgent)); } catch (z) {}
if (y || v._st.fonte === "link") { try { v._mostrar(false); } catch (z) {} v._pausar3d(false); try { w.abrirXR(); } catch (z) {} setTimeout(function () { var z = setInterval(function () { if (!(w.painelXRAberto && w.painelXRAberto()) && !(w.imersivoAtivo && w.imersivoAtivo())) { clearInterval(z); try { if (v._st) v._mostrar(true); } catch (A) {} } }, 500); }, 500); return true; }
return v.compartilhar();
};
if (this._st && this._st.fonte === "link") return x();
return this.porta("ra", x);
},
pacoteLink: function (v) {
var w = this, x = b(), y = this._folhasDaObra().filter(function (E) { return E.nLig > 0; }).slice(0, x.MAX_FOLHAS_LINK), z = [], A = 0, B = 0, C = 0;
function D() {
if (A >= y.length || z.length >= x.MAX_FOLHAS_LINK) { var E = x.pranchasParaLink(z); E.desatualizadas = C; E.cortadas += Math.max(0, w._folhasDaObra().filter(function (I) { return I.nLig > 0; }).length - y.length); v(E); return; }
var F = y[A++], G = [];
try { G = w.ligacoes(F); w._calcMarcas(G); } catch (I) { G = []; }
if (!G.length) return D();
if (F._desatualizada) C++;
var H = G.map(function (I) { return { tipo: I.tipo, vista: I.vista, rect: I.rect, M: I.M, n: I.n, mmPorM: I.mmPorM, cota: I.cota, nome: I.nome, cam: I.cam, marcas: x.marcasParaLink(I.marcas) }; });
w._svgz(F).then(function (I) {
var J = Math.max(150000, (x.MAX_BYTES_LINK - B - I.length) / Math.max(1, y.length - A + 1)), K = x.larguraRaster(F.wMm, F.hMm, J), L = 0;
if (I) K = Math.min(K, 2400);
function M() {
(I && F._svgTxt ? w._rasterDeSvg(F._svgTxt, K, F.wMm, F.hMm).then(function (N) { return N || w._rasterFolha(F, K); }) : w._rasterFolha(F, K)).then(function (N) {
var O = N ? { id: F.id, titulo: F.titulo, wMm: F.wMm, hMm: F.hMm, img: N, ligs: H, px: K } : null;
if (O && I) O.svgz = I;
var P = O ? JSON.stringify(O).length : 0;
if (O && B + P > x.MAX_BYTES_LINK && L < 2 && K > 1600) { L++; K = Math.max(1600, Math.round(K * 0.7)); return M(); }
if (O && I && B + P > x.MAX_BYTES_LINK) { delete O.svgz; I = ""; P = JSON.stringify(O).length; }
if (O && B + P <= x.MAX_BYTES_LINK) { z.push(O); B += P; }
setTimeout(D, 0);
}, function () { setTimeout(D, 0); });
}
M();
});
}
D();
},
organizarVistas: function (v) {
var w = a.Bim2D, x = { cortesNovos: 0, cortesAjustados: 0, elevNovas: 0, elevAjustadas: 0, caixa: null };
var y = v ? (v.caixaEdif || v.caixa) : null;
if (!w || !y || !y.min || !y.max) return x;
x.caixa = y;
var z = (y.min[0] + y.max[0]) / 2, A = (y.min[2] + y.max[2]) / 2, B = y.max[0] - y.min[0], C = y.max[2] - y.min[2], D = 1;
var E = [y.min[0] - D, A, y.max[0] + D, A], F = [z, y.min[2] - D, z, y.max[2] + D];
var G = B >= C ? [E, F] : [F, E];
function H(Q, R, S, T) {
var U = 0.5;
for (var V = 0; V <= 20; V++) {
var W = V / 20, X = Q + (S - Q) * W, Y = R + (T - R) * W;
if (X >= y.min[0] - U && X <= y.max[0] + U && Y >= y.min[2] - U && Y <= y.max[2] + U) return true;
}
return false;
}
var I = w.cortes ? (w.cortes() || []) : [];
if (!I.length) {
if (w.criarCorte) { G.forEach(function (Q) { w.criarCorte(Q[0], Q[1], Q[2], Q[3], { silencioso: true, pvAuto: true }); }); x.cortesNovos = 2; }
} else {
var J = 0;
I.forEach(function (Q) {
if (!(Q.pvAuto || !H(Q.ax, Q.az, Q.bx, Q.bz)) || J >= 2) return;
var R = G[J++];
if (Math.abs(Q.ax - R[0]) + Math.abs(Q.az - R[1]) + Math.abs(Q.bx - R[2]) + Math.abs(Q.bz - R[3]) < 0.01 && Q.pvAuto) return;
if (w.moverCorte && w.moverCorte(Q.id, R[0], R[1], R[2], R[3], true)) x.cortesAjustados++;
});
}
var K = a.BimModeloVista;
if (K && K.ativo && K.ativo() && w.criarElevacao && w.linhaElevacao) {
var L = K.estado(), M = L.vistas || {}, N = {}, O = false;
var P = Math.max(B, C, 5);
Object.keys(M).forEach(function (Q) {
var R = M[Q]; if (!R || R.tipo !== "elevacao" || R.interior || !R.linha) return;
var S = R.pvDir || ((/Elevação (Norte|Sul|Leste|Oeste)/.exec(R.nome || "") || [])[1] || "").toLowerCase();
if (["norte", "sul", "leste", "oeste"].indexOf(S) < 0) return;
var T = w.linhaElevacao(S, y), U = R.linha;
var V = Math.sqrt(Math.pow((U.ax + U.bx) / 2 - (T.ax + T.bx) / 2, 2) + Math.pow((U.az + U.bz) / 2 - (T.az + T.bz) / 2, 2));
if (!N[S]) N[S] = Q;
if (V > 0.25 * P || R.pvAuto) {
if (V > 0.01) { R.linha = { ax: T.ax, az: T.az, bx: T.bx, bz: T.bz, inv: !!T.inv, prof: T.prof }; x.elevAjustadas++; O = true; }
if (!R.pvAuto) { R.pvAuto = true; R.pvDir = S; O = true; }
}
});
if (O) { K.gravar(); try { Object.keys(w._cache).forEach(function (Q) { if (/^d2v-/.test(Q)) w.redesenhar(Q, false); }); w._avisarMudou(); } catch (Q) {} }
["norte", "sul", "leste", "oeste"].forEach(function (Q) {
if (N[Q]) return;
if (w.criarElevacao(Q, { abrir: false, silencioso: true, caixa: y, pvAuto: true })) x.elevNovas++;
});
}
return x;
},
gerarDoModelo: function (v) {
var w = this; v = v || {};
return this.porta("gerar", function () {
var x = d(), y = a.BimFolhaUI, z = a.Bim2D, A = w._st;
if (!w._temModelo()) { w._msg("Abra o modelo da obra primeiro: as pranchas são desenhadas dele.", "aviso"); return false; }
if (!y || !y.gerar || !z) { w._msg("O gerador de pranchas não carregou nesta tela. Recarregue o app.", "erro"); return false; }
var B = 0, C = null, D = null;
try { D = x.pavimentos2d ? x.pavimentos2d() : null; C = w.organizarVistas(D); B = C ? C.cortesNovos : 0; } catch (I) { C = null; }
var E = null;
try { E = y.gerar({ abrir: false, pranchaViva: true, formato: "auto", incluirAuto: Array.isArray(v.incluirAuto) ? v.incluirAuto : null }); } catch (I) { E = null; w._msg("Não consegui gerar as pranchas: " + (I && I.message || I), "erro"); return false; }
if (!E || !E.ok) { w._msg("Nenhuma prancha gerada: o modelo não tem planta, corte ou elevação para pôr em folha. Confira os níveis do modelo (Navegador › Vistas).", "aviso"); return false; }
w._sigVista = {};
try { if (a.Auditoria && Auditoria.registrar) Auditoria.registrar("prancha-viva", "gerar", { criadas: E.criadas, atualizadas: E.atualizadas, cortesNovos: B }); } catch (I) {}
if (A && w._st === A) {
A.folhas = w._folhasDaObra(); w._pintarLista();
var F = A.el.querySelector(".pviva-vazio"); if (F) F.parentNode.removeChild(F);
var G = w.q("dica"); if (G) G.hidden = false;
var H = 0; A.folhas.some(function (I, J) { if (String(I.regId) === String(E.id) && I.folha && I.folha.auto) { H = J; return true; } return false; });
if (A.folhas.length) w.abrirFolha(H);
}
w._msg("Pranchas do modelo: " + E.criadas + " folha(s) nova(s), " + E.atualizadas + " atualizada(s)" + (B ? ", com 2 cortes novos pelo meio da edificação" : "") + (C && C.cortesAjustados ? ", " + C.cortesAjustados + " corte(s) reposto(s) no meio da edificação" : "") + (C && (C.elevNovas || C.elevAjustadas) ? ", elevações das 4 faces (" + C.elevNovas + " nova(s), " + C.elevAjustadas + " reposta(s))" : "") + (E.puladas && E.puladas.length ? "; fora: " + E.puladas.map(function (I) { return I.nome; }).join(", ") : "") + "." + (D && D.entorno && D.entorno.excluidos ? " " + D.entorno.texto : "") + (E.aviso ? " " + E.aviso : "") + (E.soltas && E.soltas.length ? " Escala solta do modelo de vista RA em " + E.soltas.length + " vista(s) para caber." : ""), E.puladas && E.puladas.length ? "aviso" : "ok");
return E;
});
},
FORMATO_PACOTE: "orcapro-prancha-viva",
baixarPacote: function () {
var v = this;
return this.porta("baixar", function () {
if (v._st && v._st.modo === "3d") { v.voltar(true).then(function () { v.baixarPacote(); }); return true; }
v._msg("Montando o pacote das pranchas ligadas…", "info");
v.pacoteLink(function (w) {
if (!w.folhas.length) { v._msg("Nenhuma folha ligada ao modelo para pôr no pacote. Use Gerar as pranchas do modelo primeiro.", "aviso"); return; }
var x = e(), y = null; try { y = x && x._bimSel && a.Store ? Store.obter(a.Auth && Auth.empresaId ? Auth.empresaId() : null, "obras", x._bimSel) : null; } catch (E) {}
var z = String((y && y.nome) || "projeto").normalize ? String((y && y.nome) || "projeto").normalize("NFD").replace(/[̀-ͯ]/g, "") : String((y && y.nome) || "projeto");
var A = { formato: v.FORMATO_PACOTE, versao: 1, obra: (y && y.nome) || "", geradoEm: new Date().toISOString(), assinatura: v.assinatura(), folhas: w.folhas };
var B = "prancha-viva-" + z.replace(/[^\w-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "").toLowerCase().slice(0, 50) + ".json";
try {
var C = URL.createObjectURL(new Blob([JSON.stringify(A)], { type: "application/json" })), D = a.document.createElement("a");
D.href = C; D.download = B; a.document.body.appendChild(D); D.click(); setTimeout(function () { try { URL.revokeObjectURL(C); D.parentNode.removeChild(D); } catch (E) {} }, 1500);
} catch (E) { v._msg("Não consegui baixar o pacote: " + (E && E.message || E), "erro"); return; }
v._ultimoPacote = A;
try { if (a.Auditoria && Auditoria.registrar) Auditoria.registrar("prancha-viva", "baixar-pacote", { folhas: w.folhas.length, bytes: w.bytes }); } catch (E) {}
v._msg("Pacote baixado: " + B + " (" + w.folhas.length + " folha(s), " + Math.round(w.bytes / 1024) + " KB" + (w.cortadas ? "; " + w.cortadas + " ficaram de fora pelo tamanho" : "") + ").", w.cortadas ? "aviso" : "ok");
});
return true;
});
},
_rasterFolha: function (v, w) {
var x = this, y = a.document;
var z = this._st, A = !z;
if (A) this._st = { fonte: "obra", folhas: [v], atual: 0, urls: [] };
return this._htmlFolha(v).then(function (B) {
var C = Math.round(w), D = Math.round(w * v.hMm / v.wMm), E = C / (v.wMm * o);
var F = y.createElement("div"); F.innerHTML = B;
var G = [].slice.call(F.querySelectorAll("img")).filter(function (H) { return /^blob:/.test(H.getAttribute("src") || ""); });
return Promise.all(G.map(function (H) {
return a.fetch(H.getAttribute("src")).then(function (I) { return I.blob(); }).then(function (I) {
return new Promise(function (J) { var K = new FileReader(); K.onload = function () { H.setAttribute("src", K.result); J(); }; K.onerror = function () { J(); }; K.readAsDataURL(I); });
})["catch"](function () {});
})).then(function () {
var H = new XMLSerializer().serializeToString(F);
var I = '<svg xmlns="http://www.w3.org/2000/svg" width="' + C + '" height="' + D + '"><foreignObject x="0" y="0" width="' + (v.wMm * o) + '" height="' + (v.hMm * o) + '" transform="scale(' + E + ')">' + H + "</foreignObject></svg>";
return new Promise(function (J) {
var K = new Image();
K.onload = function () {
var L = y.createElement("canvas"); L.width = C; L.height = D; var M = L.getContext("2d");
M.fillStyle = "#fff"; M.fillRect(0, 0, C, D);
try { M.drawImage(K, 0, 0); J(L.toDataURL("image/jpeg", 0.82)); } catch (N) { J(null); }
};
K.onerror = function () { J(null); };
K.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(I);
});
});
}).then(function (B) { if (A) x._st = null; return B; }, function () { if (A) x._st = null; return null; });
},
importar: function () {
var v = this;
return this.porta("importar", function () {
var w = a.document.createElement("input"); w.type = "file"; w.multiple = true; w.accept = ".json,.webp,.png,.jpg,.jpeg";
w.onchange = function () { v.importarArquivos([].slice.call(w.files || [])); };
w.click();
return true;
});
},
importarArquivos: function (v) {
var w = this, x = e(), y = null, z = {};
v.forEach(function (A) { if (/\.json$/i.test(A.name)) y = A; else z[A.name.toLowerCase()] = A; });
if (!y) { w._msg("Escolha o pranchas.json junto com as imagens das folhas.", "aviso"); return Promise.resolve({ ok: false, erro: "sem json" }); }
if (!x || !a.Store || !a.Idb) { w._msg("O armazenamento das pranchas não carregou.", "erro"); return Promise.resolve({ ok: false, erro: "sem armazenamento" }); }
return y.text().then(function (A) {
var B = JSON.parse(A);
if (B && B.formato === w.FORMATO_PACOTE && f(B.folhas).length) {
if (w._st) w.fechar();
var C = d();
w.abrir({ fonte: "link", folhas: B.folhas, uidDaChave: function (I) { var J = ""; try { (C.elementos || []).some(function (K) { if (K.chave === I) { J = K.uid; return true; } return false; }); } catch (K) {} return J; } });
return { ok: true, pacote: true, folhas: B.folhas.length };
}
var D = b().pranchasDoJson(B), E = String(x._bimSel || ""), F = [], G = [];
var H = Promise.resolve();
D.forEach(function (I, J) {
var K = String(I.img || "").split("/").pop().toLowerCase(), L = z[K];
var M = b().normPv(I);
if (!M) { G.push((I.titulo || I.id || ("folha " + (J + 1))) + " (matriz inválida)"); return; }
if (!L) { G.push((I.titulo || I.id) + " (imagem " + K + " não escolhida)"); return; }
H = H.then(function () {
var N = "pviva-img-" + E + "-" + String(I.id || J).replace(/[^\w-]/g, "_");
return Idb.set(N, L).then(function () {
F.push({ id: "pv" + String(I.id || J).replace(/[^\w-]/g, "_"), n: +I.folha || F.length + 1, conteudo: String(I.titulo || I.id || "Folha"), escala: B.escala ? "1:" + B.escala : "indicada", imagemInteira: N, pv: I });
});
});
});
return H.then(function () {
if (!D.length) { w._msg("Este pranchas.json não traz folhas com a matriz de ligação (pixel → modelo). Use o do gerador de pranchas.", "erro"); return { ok: false, erro: "sem folhas", faltou: G }; }
if (!F.length) { w._msg("Nenhuma folha importada: " + G.join("; "), "erro"); return { ok: false, faltou: G }; }
var I = (F[0].pv && F[0].pv.papel_mm) || [841, 594], J = "A1";
var K = a.Prancha && Prancha.FORMATOS ? Prancha.FORMATOS : {};
Object.keys(K).forEach(function (Q) { if (Math.abs(K[Q][0] - I[0]) < 2 && Math.abs(K[Q][1] - I[1]) < 2) J = Q; });
var L = Prancha.normalizar({ nome: (B.obra ? String(B.obra) + " — " : "") + "pranchas ligadas", formato: J, origem: "pranchaviva", folhas: F, carimbo: {} });
L.obraId = E; L.criadoEm = new Date().toISOString(); delete L.id;
var M = Store.salvar(a.Auth && Auth.empresaId ? Auth.empresaId() : null, "bim_pranchas", L);
if (!M) { w._msg("Não consegui salvar as pranchas (armazenamento cheio?).", "erro"); return { ok: false }; }
try { if (a.Auditoria && Auditoria.registrar) Auditoria.registrar("prancha-viva", "importar", { folhas: F.length, faltou: G.length }); } catch (Q) {}
w._msg(F.length + " folha(s) ligada(s) importada(s)" + (G.length ? "; ficaram de fora: " + G.join("; ") : "") + ".", G.length ? "aviso" : "ok");
if (w._st) { var N = w._st; N.folhas = w._folhasDaObra(); w._pintarLista(); var O = N.el.querySelector(".pviva-vazio"); if (O) O.parentNode.removeChild(O); var P = 0; N.folhas.forEach(function (Q, R) { if (Q.regId === M.id && !P) P = R; }); w.abrirFolha(P); }
return { ok: true, folhas: F.length, faltou: G, id: M.id };
});
})["catch"](function (A) { w._msg("Não consegui ler o pranchas.json: " + (A && A.message || A), "erro"); return { ok: false, erro: String(A && A.message || A) }; });
},
_estado: function () {
var v = this._st; if (!v) return null;
var w = this._api(), x = w ? w.camera : null, y = w && w.orbit ? w.orbit.target : null;
return { modo: v.modo, fonte: v.fonte, folhas: v.folhas.length, atual: v.atual, ligs: v.ligs.map(function (z) { return { tipo: z.tipo, vista: z.vista, nome: z.nome, rect: z.rect, origem: z.origem }; }),
v: v.v, off: v.off, corteOn: v.corteOn, alvo: v.alvo ? { P: v.alvo.P, mm: v.alvo.mm } : null, volta: v.volta || null, sel: v.sel,
cam: x ? { pos: [x.position.x, x.position.y, x.position.z], alvo: y ? [y.x, y.y, y.z] : null, fov: x.fov } : null,
planos: w ? (w.renderer.clippingPlanes || []).map(function (z) { return [z.normal.x, z.normal.y, z.normal.z, z.constant]; }) : [], quad: !!(v.quad && v.quad.tinta), ocupado: v.ocupado,
vet: v.vetCur ? { pw: v.vetCur.pw, ph: v.vetCur.ph, R: v.vetCur.R, s: v.vetCur.s, visivel: !!(this.q("vet") && !this.q("vet").hidden) } : null };
}
};
a.PranchaVivaUI = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
