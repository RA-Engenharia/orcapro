/*RA:a2110df30ab5cf23b74ac03349cf1be9:ba427eeeb6fe6cbf9eacd8be49557067*/
(function (a) {
"use strict";
function b(E, F) { if (a[E]) return a[E]; if (typeof require === "function") { try { return require(F); } catch (G) {} } return null; }
function c(E) { return Array.isArray(E) ? E : []; }
function d(E) { return String(E == null ? "" : E).replace(/[&<>"']/g, function (F) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[F]; }); }
function e(E, F) { return Number(E).toFixed(F).replace(".", ","); }
var f = 20;
var g = ["Tirar o cesto para limpar", "Pôr o cesto de volta"];
var h = 0.005;
function i() { return b("HidSim", "./hidsim.js"); }
function j(E, F, G) { var H, I; for (H = 0; H < G.length; H++) { if (G[H] <= E.dn) continue; I = i().tubo({ Q: E.Q, dn: G[H], material: F, i: E.i }); if (I.ok && (I.situacao === "ok" || I.situacao === "limite")) return G[H]; } return null; }
function k(E, F) {
var G = E.pior; if (!G || !(E.Q > 0)) return { tom: "nada", titulo: "Tudo fechado", texto: "A caixa está cheia até o fundo do tubo de saída. Ela nunca esvazia: é essa água parada que segura a gordura em cima. Abra uma pia." };
var H = Math.round(G.hD * 100), I = G.situacao === "acima" || G.situacao === "cheio" ? j(G, F || "pvc_esgoto", i().dns()) : null, J = I ? " Para esta vazão, o primeiro que passa é o DN " + I + "." : "";
var K = G.Qnorma != null ? "a norma aceita até " + e(G.Qnorma, 2) + " L/s no DN " + G.dn + " com " + e(G.i, 1) + " % de caimento" : "";
if (G.situacao === "cheio") return { tom: "ruim", titulo: "O tubo DN " + G.dn + " encheu", texto: "Passam " + e(G.Q, 2) + " L/s e ele leva no máximo " + e(G.Qcheio, 2) + " L/s (" + K + "). Sem espaço para o ar, a água se acumula no ramal" + (l(E) >= h ? " até " + e(l(E) * 100, 1) + " cm acima do tubo" : "") + " e pode puxar a água do sifão das pias." + J };
if (G.situacao === "acima") return { tom: "ruim", titulo: "DN " + G.dn + " é pequeno para isto", texto: "Passam " + e(G.Q, 2) + " L/s; " + K + ". A água já ocupa " + H + " % da altura e falta espaço para o ar." + J };
if (G.situacao === "limite") return { tom: "meio", titulo: "DN " + G.dn + " no limite", texto: "Passam " + e(G.Q, 2) + " L/s; " + K + ". Mais um aparelho aberto já passa do limite." };
if (G.situacao === "sem-limite") return { tom: "meio", titulo: "Caimento fora da tabela", texto: "Passam " + e(G.Q, 2) + " L/s e a água ocupa " + H + " % da altura do DN " + G.dn + ". A tabela da norma não traz o caimento de " + e(G.i, 1) + " % para este tubo: não dá para dizer se passa." };
return { tom: "bom", titulo: "O tubo dá conta", texto: "No trecho mais cheio (DN " + G.dn + ") passam " + e(G.Q, 2) + " L/s; " + K + ". Sobra espaço para o ar." };
}
function l(E) { var F = 0; Object.keys(E.trechos).forEach(function (G) { F = Math.max(F, E.trechos[G].alturaRepresa || 0); }); return F; }
function m(E, F, G) {
if (G) return { tom: "nada", titulo: "A limpeza da caixa", texto: "A tampa sai e o cesto sobe pela alça, trazendo a gordura que endureceu e a sobra de comida. Esse resíduo vai embalado para o lixo comum, nunca para o ralo. Depois o cesto volta para o lugar, encaixado no sifão. De quanto em quanto tempo limpar depende da gordura que a casa gera." };
var H = 0, I = 0; E.fontes.forEach(function (J) { if (!F[J.id]) return; if (i().sabao(J.aparelho)) H++; else I++; });
if (H) return { tom: "ruim", titulo: "Sabão na caixa de gordura", texto: "O sabão quebra a gordura em gotas tão finas que ela para de boiar. A água fica leitosa e leva a gordura embora pelo sifão; mais à frente ela esfria e gruda no tubo. A espuma enche a caixa. A máquina de lavar tem de ir para a caixa sifonada." };
if (I) return { tom: "bom", titulo: "A gordura fica, a água passa", texto: "A gordura é mais leve e sobe. A boca do sifão fica lá embaixo, então só sai a água limpa do fundo." + (I > 2 ? " Com muitas pias abertas a água passa depressa e remexe a camada." : "") };
return { tom: "nada", titulo: "Gordura parada em cima", texto: "Sem água entrando, a camada endurece na superfície. A limpeza é tirar essa placa antes que ela chegue na boca do sifão." };
}
function n(E) {
if (E.getElementById("hs-estilo")) return; var F = E.createElement("style"); F.id = "hs-estilo";
F.textContent = [
".hs{grid-template-rows:minmax(0,1fr) auto;--hs-t:#16242c;--hs-s:#50626c;--hs-l:#cfd8dc;--hs-f:#fff;--hs-c:#0b6e8a;display:grid;grid-template-columns:minmax(0,1fr) 348px;height:100%;min-height:0;color:var(--hs-t);background:var(--hs-f);font:15px/1.45 'IBM Plex Sans','Segoe UI',Arial,sans-serif}",
".hs *{box-sizing:border-box}.hs-3d{position:relative;min-height:0;min-width:0;background:#dfe6ea;overflow:hidden}.hs-3d canvas{cursor:grab}.hs-3d canvas:active{cursor:grabbing}",
".hs-nomes{position:absolute;inset:0;pointer-events:none;overflow:hidden}.hs-n{position:absolute;left:0;top:0;white-space:nowrap;font-size:13px;font-weight:600;padding:2px 8px;border-radius:3px;background:rgba(255,255,255,.90);color:#16242c}.hs-n-o{background:#f3d27c}.hs-n-a{background:#c9e6ec}",
".hs-dm{grid-column:1;padding:10px 16px 12px;border-top:1px solid var(--hs-l)}.hs-dm p{margin:0;max-width:75ch}.hs-dm b.t{display:block;font-size:18px;line-height:1.25}.hs-dm[data-tom=ruim] b.t{color:#b3261e}.hs-dm[data-tom=bom] b.t{color:#0b6e4f}",
".hs-v{position:absolute;left:12px;top:12px;display:flex;gap:6px;flex-wrap:wrap;max-width:calc(100% - 24px)}",
".hs button{font:inherit;color:inherit;min-height:44px;padding:0 14px;border:1px solid var(--hs-l);border-radius:4px;background:#fff;cursor:pointer}.hs button:hover{border-color:var(--hs-c)}.hs button:focus-visible,.hs input:focus-visible{outline:3px solid #0b6e8a66;outline-offset:1px}.hs button[aria-pressed=true]{background:var(--hs-c);border-color:var(--hs-c);color:#fff}",
".hs-p{grid-column:2;grid-row:1/3;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:16px;border-left:1px solid var(--hs-l)}.hs-p h3{margin:0 0 8px;font-size:15px;font-weight:600}.hs-p p{margin:0}",
".hs-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.hs-g button{padding:0 4px}.hs-g .w2{grid-column:span 2}.hs-g .w4{grid-column:span 4}",
".hs-r{display:flex;align-items:center;gap:10px;font-size:14px;color:var(--hs-s)}.hs-r input{flex:1;min-width:0;accent-color:var(--hs-c);height:28px}",
".hs-q{border-top:1px solid var(--hs-l);padding-top:14px}.hs-k{display:block;font-size:13px;color:var(--hs-s);margin-bottom:4px}.hs-q b.t{display:block;font-size:20px;line-height:1.2;margin-bottom:4px}.hs-q[data-tom=ruim] b.t{color:#b3261e}.hs-q[data-tom=meio] b.t{color:#8a5a00}.hs-q[data-tom=bom] b.t{color:#0b6e4f}",
".hs-tb{display:grid;grid-template-columns:104px minmax(0,1fr);gap:14px;align-items:center;margin:12px 0}.hs-tb svg{display:block;width:104px;height:104px}.hs-tb dl{margin:0;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px 8px;font-size:14px}.hs-tb dt{color:var(--hs-s)}.hs-tb dd{margin:0;font-weight:600;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}",
".hs-o{font-size:13px;color:var(--hs-s)}.hs-av{background:#fdecea;color:#7c1d17;padding:10px 12px;border-radius:4px;font-size:14px}",
"@media(max-width:820px){.hs{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(240px,46%) auto minmax(0,1fr)}.hs-dm{padding:8px 12px;font-size:14px}.hs-dm b.t{font-size:16px}.hs-p{grid-column:1;grid-row:3;border-left:0;border-top:1px solid var(--hs-l);padding:12px}.hs-v{left:8px;top:8px;gap:4px}.hs-v button{padding:0 10px;font-size:14px}}"
].join("\n"); E.head.appendChild(F);
}
function o(E) {
var F = 44, G = 4, H = E && E.hD > 0 ? E.hD : 0, I = 2 * F * H, J = 52 + F - I, K = Math.sqrt(Math.max(0, F * F - Math.pow(F - I, 2))), L = E && /acima|cheio/.test(E.situacao), M;
M = H >= 0.999 ? "M" + (52 - F) + " 52a" + F + " " + F + " 0 1 0 " + 2 * F + " 0a" + F + " " + F + " 0 1 0 " + -2 * F + " 0" : H > 0 ? "M" + (52 - K) + " " + J + "A" + F + " " + F + " 0 " + (H > 0.5 ? 1 : 0) + " 0 " + (52 + K) + " " + J + "Z" : "";
return '<svg viewBox="0 0 104 104" role="img" aria-label="Tubo visto de frente: água em ' + Math.round(H * 100) + ' % da altura"><circle cx="52" cy="52" r="' + (F + G / 2) + '" fill="#f4f6f6" stroke="#5f7079" stroke-width="' + G + '"/>' + (M ? '<path d="' + M + '" fill="' + (L ? "#c9483e" : "#3a9db8") + '"/>' : "") + '<path d="M8 52H96" stroke="#16242c" stroke-dasharray="4 4"/><text x="52" y="' + (H > 0.42 && H < 0.62 ? 32 : 47) + '" text-anchor="middle" font-size="15" font-weight="600" fill="' + (H > 0.75 ? "#fff" : "#16242c") + '">' + Math.round(H * 100) + " %</text></svg>";
}
function p(E, F) {
var G = E.ownerDocument, H = {}, I = null, J = null, K = null, L = null, M = ""; n(G);
E.innerHTML = '<div class="hs"><div class="hs-3d"><div class="hs-v"><button type="button" data-vista="caixa" aria-pressed="true">Caixa em corte</button><button type="button" data-vista="ramal" aria-pressed="false">Tubo</button><button type="button" data-vista="no" aria-pressed="false" title="Cada clique mostra a próxima conexão do projeto, da caixa para trás">Conexões</button><button type="button" data-vista="tudo" aria-pressed="false">Tudo</button><button type="button" data-nomes aria-pressed="true">Nomes</button><button type="button" data-som aria-pressed="false">Som</button></div></div><div class="hs-dm" data-demo></div><div class="hs-p"></div></div>';
var N = E.querySelector(".hs-3d"), O = E.querySelector(".hs-v"), P = E.querySelector(".hs-p");
function Q() {
var Z; try { Z = F.projeto(I); } catch (_) { Z = { erro: _ && _.message }; } if (!Z || Z.erro || !Z.cena || !Z.cena.ok) { P.innerHTML = '<p class="hs-av">' + d(Z && (Z.erro || Z.cena && Z.cena.motivo) || "Não consegui montar esta caixa em corte.") + "</p>"; return false; }
J = Z; if (!K) { K = b("HidSimVista", "./hidsimvista.js").criar(F.THREE, N, { base: F.base, piso: F.piso, pixel: F.pixel }); N.appendChild(O); K.aoQuadro = T; K.aoErro = function (_) { var $ = P.querySelector("[data-erro]"); if ($) { $.hidden = false; $.textContent = _; } }; }
K.projeto({ cenario: Z.cenario, cena: Z.cena, mantemVista: !!L }); L = true; return true;
}
function R() {
var Z = J.cenario, _ = Z.fontes.filter(function (ba) { return !i().sabao(ba.aparelho); }), $ = Z.fontes.filter(function (ba) { return i().sabao(ba.aparelho); });
function aa(ba, ca) { return '<button type="button" id="hs-f-' + d(ba.id) + '" class="' + ca + '" data-fonte="' + d(ba.id) + '" aria-pressed="' + !!H[ba.id] + '">' + d(ba.nome) + "</button>"; }
P.innerHTML = '<section><h3>Abrir</h3><div class="hs-g">' + _.map(function (ba) { return aa(ba, _.length > 4 || ba.nome.length > 8 ? "w2" : ""); }).join("") + (_.length > 1 ? '<button type="button" class="w2" data-todas="1">Abrir todas</button><button type="button" class="w2" data-todas="0">Fechar tudo</button>' : "") + $.map(function (ba) { return aa(ba, "w4"); }).join("") + "</div></section>" +
(F.dns ? '<section><h3>Trocar o tubo para comparar</h3><div class="hs-g">' + F.dns.map(function (ba) { return '<button type="button" id="hs-dn-' + d(ba[0] || "p") + '" class="' + (ba[0] ? "" : "w2") + '" data-dn="' + d(ba[0] || "") + '" aria-pressed="' + (String(I || "") === String(ba[0] || "")) + '">' + d(ba[1]) + "</button>"; }).join("") + "</div></section>" : "") +
'<label class="hs-r" for="hs-gord">Gordura acumulada<input id="hs-gord" type="range" min="0" max="100" value="' + (F._g == null ? f : F._g) + '"></label>' + (J.cena.cesto ? '<div class="hs-g"><button type="button" class="w4" id="hs-cesto" data-cesto aria-pressed="' + K.limpando() + '">' + g[K.limpando() ? 1 : 0] + "</button></div>" : "") +
'<p class="hs-av" data-erro hidden></p><section class="hs-q" data-calc></section>' + (c(Z.avisos).concat(c(J.cena.avisos)).length ? '<section class="hs-q"><span class="hs-k">Avisos deste projeto</span>' + c(Z.avisos).concat(c(J.cena.avisos)).map(function (ba) { return "<p>" + d(ba) + "</p>"; }).join("") + "</section>" : "");
M = ""; S();
}
function S() {
var Z = K.ligar(H), _ = k(Z), $ = m(J.cenario, H, K.limpando()), aa = Z.Q > 0 ? Z.pior : null, ba = Z.caixa || {}, ca = P.querySelector("[data-calc]"), da = E.querySelector("[data-demo]");
ca.setAttribute("data-tom", _.tom); da.setAttribute("data-tom", $.tom);
ca.innerHTML = '<span class="hs-k">Cálculo</span><b class="t" role="status">' + d(_.titulo) + "</b><p>" + d(_.texto) + '</p><div class="hs-tb">' + o(aa) + "<dl>" + [["Água no tubo", aa ? e(Z.pior.Q, 2) + " L/s" : "0"], ["Velocidade", aa ? e(aa.v, 2) + " m/s" : "0"], ["Chega na caixa", '<span data-chega>0,00 L/s</span>', 1], ["Nível sobe", ba.sobe ? e(ba.sobe * 100, 1) + " cm" : "0"], ["Água na caixa", ba.litros ? e(ba.litros, 1) + " L" : "—"], ["Troca a água em", ba.tempo ? Math.round(ba.tempo) + " s" : "—"]].map(function (ea) { return "<dt>" + d(ea[0]) + "</dt><dd>" + (ea[2] ? ea[1] : d(ea[1])) + "</dd>"; }).join("") + '</dl></div><p class="hs-o">Vazão de cada aparelho e limite de meia seção: NBR 8160:1999, Tabelas B.4 e B.6. Altura da água: Manning, n da mesma norma e diâmetro interno da NBR 5688. A linha tracejada é a metade do tubo.</p>';
da.innerHTML = '<span class="hs-k">Demonstração, não é cálculo</span><b class="t">' + d($.titulo) + "</b><p>" + d($.texto) + "</p>";
}
function T(Z) { var _ = e(Z.chega, 2) + " L/s", $ = P.querySelector("[data-chega]"); if ($ && _ !== M) { $.textContent = _; M = _; } }
var U = false, V = O.querySelector("[data-som]"); function W(Z) { var _ = !!K.som(Z); V.setAttribute("aria-pressed", _); return _; }
function X(Z) {
var _ = Z.target.closest ? Z.target.closest("button") : null, $; if (!_ || !J) return;
if (_.hasAttribute("data-som")) { U = true; W(V.getAttribute("aria-pressed") !== "true"); return; }
if (!U && (_.hasAttribute("data-fonte") || _.hasAttribute("data-todas") || _.hasAttribute("data-cesto"))) { U = true; W(true); }
if (_.hasAttribute("data-cesto")) { var aa = !K.limpando(); K.limpar(aa); _.setAttribute("aria-pressed", aa); _.textContent = g[aa ? 1 : 0]; Array.prototype.forEach.call(O.querySelectorAll("[data-vista]"), function (ea) { ea.setAttribute("aria-pressed", !aa && ea.getAttribute("data-vista") === "caixa"); }); if (aa) { F._g = 0; P.querySelector("#hs-gord").value = 0; } S(); return; }
if (_.hasAttribute("data-fonte")) { $ = _.getAttribute("data-fonte"); H[$] = !H[$]; _.setAttribute("aria-pressed", !!H[$]); S(); }
else if (_.hasAttribute("data-todas")) { var ba = _.getAttribute("data-todas") === "1"; J.cenario.fontes.forEach(function (ea) { if (!ba) H[ea.id] = false; else H[ea.id] = !i().sabao(ea.aparelho); }); Array.prototype.forEach.call(P.querySelectorAll("[data-fonte]"), function (ea) { ea.setAttribute("aria-pressed", !!H[ea.getAttribute("data-fonte")]); }); S(); }
else if (_.hasAttribute("data-dn")) { I = _.getAttribute("data-dn") || null; var ca = _.id; if (Q()) { R(); var da = G.getElementById(ca); if (da) da.focus(); } }
else if (_.hasAttribute("data-vista")) { Array.prototype.forEach.call(O.querySelectorAll("[data-vista]"), function (ea) { ea.setAttribute("aria-pressed", ea === _); }); K.vista(_.getAttribute("data-vista")); }
else if (_.hasAttribute("data-nomes")) { K.nomes = !K.nomes; _.setAttribute("aria-pressed", K.nomes); }
}
function Y(Z) { if (Z.target.id === "hs-gord" && K) { F._g = +Z.target.value; K.gordura(F._g / 100); } }
E.addEventListener("click", X); E.addEventListener("change", Y);
c(F.inicial).forEach(function (Z) { H[Z] = true; });
if (Q()) { K.gordura((F._g == null ? f : F._g) / 100); R(); }
return { vista: K, ligadas: H, destruir: function () { E.removeEventListener("click", X); E.removeEventListener("change", Y); if (K) K.destruir(); E.textContent = ""; } };
}
function q() { var E = a.BIM, F = null; try { F = E && E.editarEstado ? E.editarEstado() : null; } catch (G) { F = null; } return F && F.estado ? { estado: F.estado, avaliarFam: E.familiaAvaliar } : null; }
function r(E) { var F = String(E == null ? "" : E).replace(/^edit:/, ""), G = q(); if (!G || !F) return null; var H = c(G.estado.familias).filter(function (I) { return String(I.id) === F; })[0]; return H && H.famId === "hid-caixa-gordura" ? H : null; }
function s(E) { try { if (a.UI && a.UI.toast) { a.UI.toast(E, "aviso"); return; } } catch (F) {} try { a.BimShell.status(E); } catch (F) {} }
function t(E, F, G) {
var H = JSON.parse(JSON.stringify(E)), I = {}; F.trechos.forEach(function (J) { if (!J.vertical && J.L > 0.15) I[J.trecho] = 1; }); c(H.instalacoes && H.instalacoes.trechos).forEach(function (J) { if (I[J.id]) J.dn = Number(G); }); return H;
}
var u = null;
function v() { if (!u) return; var E = u; u = null; E.m.destruir(); if (E.j.parentNode) E.j.parentNode.removeChild(E.j); a.removeEventListener("keydown", E.k, true); if (E.foco && E.foco.focus) E.foco.focus(); }
function w(E) {
var F = a.document, G = q(), H = G && i().doModelo({ estado: G.estado, avaliarFam: G.avaliarFam, caixaId: E }); if (!G) return false;
if (!H.ok) { s(H.motivo); return false; } v();
var I = (function () { var J = F.querySelector('script[src*="js/"]'), K = J ? J.getAttribute("src") : "js/"; return K.slice(0, K.indexOf("js/") + 3); })();
return x(I).then(function (J) {
var K = F.createElement("div"), L = F.activeElement; K.setAttribute("role", "dialog"); K.setAttribute("aria-modal", "true"); K.setAttribute("aria-label", "Simular em corte"); K.style.cssText = "position:fixed;inset:0;z-index:100000;display:flex;flex-direction:column;background:#fff";
K.innerHTML = '<div style="display:flex;align-items:center;gap:12px;padding:6px 8px 6px 16px;background:#14323f;color:#fff;font:600 16px/1.3 \'Segoe UI\',Arial,sans-serif"><span style="flex:1">Simular em corte: caixa de gordura</span><button type="button" data-fechar style="min-height:44px;padding:0 16px;border:1px solid #7fa3b1;border-radius:4px;background:none;color:#fff;font:inherit;cursor:pointer">Fechar</button></div><div style="flex:1;min-height:0" data-miolo></div>';
F.body.appendChild(K);
var M = p(K.querySelector("[data-miolo]"), { THREE: J, base: I, dns: [["", "Do projeto"], ["40", "DN 40"], ["50", "DN 50"], ["75", "DN 75"]], inicial: H.fontes.filter(function (O) { return !i().sabao(O.aparelho); }).slice(0, 1).map(function (O) { return O.id; }), projeto: function (O) { var P = O ? t(G.estado, H, O) : G.estado, Q = i().doModelo({ estado: P, avaliarFam: G.avaliarFam, caixaId: E }); return Q.ok ? { cenario: Q, cena: b("HidSimCena", "./hidsimcena.js").montar({ estado: P, avaliarFam: G.avaliarFam, cenario: Q }) } : { erro: Q.motivo }; } });
var N = function (O) { if (O.key === "Escape") { O.stopPropagation(); O.preventDefault(); v(); } }; u = { j: K, m: M, k: N, foco: L }; a.addEventListener("keydown", N, true);
K.querySelector("[data-fechar]").onclick = v; K.querySelector("[data-fechar]").focus(); return true;
}, function () { s("O desenho 3D não carregou. Abra a tela do BIM e tente de novo."); return false; });
}
function x(E) { var F = new URL(E + "../bim/vendor/three.module.js", a.document.baseURI).href; return new Function("u", "return import(u)")(F); }
var y = "hid-simular-corte", z = "Abre a caixa de gordura no eixo e mostra a água, a gordura e o tubo com as pias deste projeto: uma, duas ou todas. Não altera o modelo.";
function A(E) { var F = r(E && E.uid); return F ? [{ id: y, rotulo: "Simular em corte", topo: true, fn: function () { w(F.id); } }] : []; }
function B() {
var E = q(), F = [], G; try { F = c(a.BIM && a.BIM.selecao ? a.BIM.selecao().uids : []); } catch (H) { F = []; }
G = F.map(r).filter(Boolean); if (!G.length && E) G = c(E.estado.familias).filter(function (H) { return H.famId === "hid-caixa-gordura"; });
if (G.length === 1) { w(G[0].id); return true; }
s(G.length ? "Há " + G.length + " caixas de gordura. Selecione a que você quer simular." : "Não há caixa de gordura no modelo. Ponha uma em Hidrossanitário › Aparelho e ligue as pias nela."); return true;
}
function C(E, F) {
F = F || a.BimRibbon; if (!F || !E) return false;
if (!(F.comando && F.comando(y))) try { F.acrescentar("instalacoes", "Instalações", "Verificar e documentar", [{ id: "hid-simular-corte", rotulo: "Simular\nem corte", icone: "corte", dica: z }]); } catch (G) {}
E[y] = B; try { if (a.BimDisciplinas && a.BimDisciplinas.declarar) a.BimDisciplinas.declarar([y], "hidraulica"); } catch (G) {} return true;
}
var D = { VERSAO: 1, montar: p, abrir: w, fechar: v, itensMenu: A, registrar: C, veredito: k, demonstra: m, comDn: t, _secao: o, _aberta: function () { return u && u.m; } };
(function () { var E = a.HidKitUI, F; if (!E || E._hidSimEmbrulho || typeof E.registrar !== "function") return; E._hidSimEmbrulho = true; F = E.registrar; E.registrar = function (G, H) { var I = F.apply(this, arguments); try { C(G, H); } catch (J) {} return I; }; })();
a.HidSimUI = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
