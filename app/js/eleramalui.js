/*RA:e9fe41b1ab52df851414f62e2cb8e2d5:e9393bc712c703cf4659531bed0ef334*/
(function (a) {
"use strict";
var b = "ele-ponto-padrao", c = "ele-ramal-cartao", d = "orcapro:ele:padrao-entrada", e = null, f = false, g = false, h = { ponto: null, montagem: "aco", faixa: "auto", modo: "auto" };
function i(G) { return Array.isArray(G) ? G : []; }
function j(G) { return String(G == null ? "" : G).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(G) { if (a.BimSubFerr) a.BimSubFerr.status(G); }
function l() { var G = a.BIM; return G && G.familiaAvaliar ? function (H, I, J) { return G.familiaAvaliar(H, I, J); } : null; }
function m() { var G = a.BIM, H = a.BimEdit; return G && G.editarOps && H ? H.aplicar(JSON.parse(JSON.stringify(G.editarOps()))) : null; }
function n() { try { var G = a.ElePadrao.achar(m(), l()); return G[0] || null; } catch (H) { return null; } }
function o(G) { try { var H = a.EleCircuitos.quadroDe(G, l()), I = H && a.ElePadrao.medir({ estado: G, quadro: H, avaliarFam: l() }); return !!(I && !I.estimado); } catch (J) { return false; } }
var p = [["auto", "Pela demanda do projeto"], ["A1", "Monofásico 63 A"], ["B1", "Bifásico 63 A"], ["C1", "Trifásico 63 A"], ["C2", "Trifásico 80 A"], ["C3", "Trifásico 100 A"]];
function q(G, H) { return G.map(function (I) { return '<option value="' + I[0] + '"' + (I[0] === H ? " selected" : "") + ">" + j(I[1]) + "</option>"; }).join(""); }
function r(G) {
var H = a.EleRamal.naParede(h.montagem), I = H ? p.slice(0, 4) : p;
return '<div class="er-cab"><b>Poste e entrada de energia</b><button type="button" data-er="fechar" aria-label="Fechar">×</button></div>' +
(G ? "<p>O padrão de entrada já está no modelo. Falta o eletroduto dele até o quadro.</p>" : "<p>Clique onde fica o poste da entrada. O sistema leva o eletroduto e o cabo até o quadro e coloca as caixas de passagem.</p>" +
'<div class="er-l"><div><b>Lugar</b><span>' + (h.ponto ? "Marcado." : H ? "Em cima do muro ou da parede, do lado da rua." : "Na divisa, do lado da rua.") + '</span></div><button type="button" class="btn sm' + (h.ponto ? "" : " primary") + '" data-er="marcar">' + (h.ponto ? "Mudar" : "Marcar") + "</button></div>" +
'<label class="er-l"><b>Modelo</b><select class="inp" data-er-k="montagem">' + q(a.EleRamal.MONTAGENS, h.montagem) + "</select></label>" +
'<label class="er-l"><b>Ligação</b><select class="inp" data-er-k="faixa">' + q(I, h.faixa) + "</select></label>") +
'<fieldset><legend>Caminho do cabo até o quadro</legend>' + [["auto", "Automático", "O caminho mais curto que atende à norma"], ["chao", "Pelo chão", "Vala com areia e fita de aviso, até embaixo do quadro"], ["alto", "Por cima", "Sobe por dentro da parede e segue pelo teto"]].map(function (J) {
return '<label><input type="radio" name="er-modo" value="' + J[0] + '"' + (h.modo === J[0] ? " checked" : "") + "> <span><b>" + J[1] + "</b>. " + J[2] + ".</span></label>"; }).join("") + "</fieldset>" +
'<div class="er-bt"><button type="button" class="btn sm" data-er="sem">' + (e && e.soRamal ? "Cancelar" : "Seguir sem o poste") + '</button><button type="button" class="btn sm primary" data-er="ok"' + (G || h.ponto ? "" : " disabled") + ">" + (e && e.soRamal ? "Ligar ao quadro" : "Continuar") + "</button></div>";
}
var s = "#" + c + "{position:fixed;right:16px;top:120px;z-index:100000;box-sizing:border-box;width:min(380px,calc(100vw - 32px));max-height:72vh;overflow:auto;background:var(--surface,#fff);color:var(--texto,#1a1a1a);border:1px solid var(--border,#c3d0df);border-radius:10px;box-shadow:0 10px 28px rgba(0,0,0,.22);padding:10px 14px 0;font-size:13px;line-height:1.45}" +
"#" + c + " .er-cab{display:flex;justify-content:space-between;align-items:center;font-size:14px}#" + c + " .er-cab button{background:transparent;border:0;font-size:20px;line-height:1;cursor:pointer;color:inherit;padding:4px 8px}#" + c + " p{margin:4px 0 8px}" +
"#" + c + " .er-l{display:flex;gap:10px;justify-content:space-between;align-items:center;padding:8px 0;border-top:1px solid var(--border,#d9e2ec)}#" + c + " .er-l span{display:block;font-size:12px}#" + c + " .er-l select{width:230px;max-width:62%}" +
"#" + c + " fieldset{border:0;border-top:1px solid var(--border,#d9e2ec);margin:0;padding:8px 0}#" + c + " legend{font-weight:600;padding:0;float:left;width:100%;margin-bottom:4px}#" + c + " fieldset label{display:flex;gap:8px;align-items:flex-start;padding:3px 0;clear:both}" +
"#" + c + " .er-bt{position:sticky;bottom:0;display:flex;gap:8px;justify-content:flex-end;margin:0 -14px;padding:10px 14px;background:var(--surface,#fff);border-top:1px solid var(--border,#d9e2ec)}";
function t() { var G = a.document && a.document.getElementById(c); if (G) G.innerHTML = r(G._pad); if (a.BimMarcas) a.BimMarcas.pintar(); }
function u() { if (!g) return; g = false; try { a.BIM.editarArmar(null); } catch (G) {} }
function v() { var G = a.document, H = G && G.getElementById(c); if (H) H.parentNode.removeChild(H); u(); if (a.BimMarcas) a.BimMarcas.esconder(c); var I = e; e = null; return I; }
function w(G) {
if (!G) return false; var H = a.EleRamal, I, J, K;
try { var L = m(); I = a.EleAuto.leitura(L, l()); J = H._int.casaDe(I); K = H._int.posicionar(I, J, G, h.montagem, 0); } catch (M) { K = null; }
if (K && K.motivo) { k(K.motivo); return false; }
h.ponto = { x: G.x, z: G.z }; g = false; return true;
}
function x() { return a.EleRamal.naParede(h.montagem) ? "Clique no muro ou na parede que recebe a caixa do medidor. Esc cancela." : "Clique onde fica o poste da entrada, na divisa, do lado da rua. Esc cancela."; }
var y = {
rotulo: "Marcar o poste da entrada", dica: x,
clique: function (G, H, I) { var J = H && H.point ? { x: H.point.x, z: H.point.z } : I ? { x: I.x, z: I.z } : null; if (!g || !J) return; if (w(J)) { try { a.BIM.editarArmar(null); } catch (K) {} t(); k("Poste marcado."); } },
previaPlanta: function (G) { if (!G || !g) return []; var H = [], I; for (I = 0; I < 24; I++) H.push({ x: G.x + 0.2 * Math.cos(I * Math.PI / 12), z: G.z + 0.2 * Math.sin(I * Math.PI / 12) }); return [{ pts: H, cls: "prov", fechar: true }]; },
aoSub: function (G) { if (G !== b && g && !f) { g = false; t(); } }
};
function z() {
var G = a.BimSubFerr, H = false; if (!G) return; if (!G.tem(b)) G.registrar(b, y);
g = f = true; try { H = G.atual() === b || G.armar(b); } finally { f = false; }
if (!H) { g = false; k("Abra a planta ou o 3D para marcar o poste."); return; } k(x());
}
function A(G) {
var H = G.target && G.target.closest ? G.target.closest("[data-er]") : null; if (!H) return; var I = H.getAttribute("data-er"), J;
if (I === "marcar") z();
else if (I === "fechar") { v(); k("Projeto elétrico não iniciado."); }
else if (I === "sem") { J = v(); if (J && !J.soRamal) J.seguir(null); }
else if (I === "ok") { try { a.localStorage.setItem(d, JSON.stringify({ montagem: h.montagem, modo: h.modo })); } catch (K) {} J = v(); if (J) J.seguir({ x: h.ponto && h.ponto.x, z: h.ponto && h.ponto.z, montagem: h.montagem, faixa: h.faixa, modo: h.modo }); }
}
function B(G, H, I) {
var J = a.document; if (!J || !J.body) return false; v(); e = { seguir: G, soRamal: !!I }; h.ponto = null; h.faixa = "auto";
try { var K = JSON.parse(a.localStorage.getItem(d) || "{}"); if (a.EleRamal.MONTAGENS.some(function (N) { return N[0] === K.montagem; })) h.montagem = K.montagem; if (/^(auto|chao|alto)$/.test(K.modo)) h.modo = K.modo; } catch (N) {}
if (!J.getElementById(c + "-css")) { var L = J.createElement("style"); L.id = c + "-css"; L.textContent = s; J.head.appendChild(L); }
var M = J.createElement("div"); M.id = c; M.setAttribute("role", "dialog"); M.setAttribute("aria-label", "Poste e entrada de energia"); M._pad = H; J.body.appendChild(M); M.addEventListener("click", A);
M.addEventListener("change", function (N) { var O = N.target.getAttribute("data-er-k"), P = h.montagem; if (O) h[O] = N.target.value; else if (N.target.name === "er-modo") h.modo = N.target.value; else return;
if (O === "montagem") { if (a.EleRamal.naParede(P) !== a.EleRamal.naParede(h.montagem)) h.ponto = null; if (a.EleRamal.naParede(h.montagem) && /^C[23]$/.test(h.faixa)) h.faixa = "auto"; } t(); });
t(); if (a.BimMarcas) a.BimMarcas.mostrar(c, function () { return h.ponto ? [{ x: h.ponto.x, y: 0, z: h.ponto.z, t: "Poste da entrada", ok: true }] : []; }); return true;
}
function C(G) {
if (F.desligado || !a.EleRamal || !a.ElePadrao || !a.document) return false; var H = null, I = null; try { H = m(); I = n(); } catch (J) { return false; }
if (!H || !i(H.ambientes).length || (I && o(H))) return false; return B(G, I);
}
function D(G) {
if (!G || !G.ok) return ""; var H = String(G.padrao && G.padrao.tipoId || "").split("-")[0], I = i(a.EleRamal.MONTAGENS).filter(function (J) { return J[0] === H; })[0];
return (I ? I[1] + ": " : "") + String(G.comprimento.toFixed(1)).replace(".", ",") + " m de eletroduto até o quadro, " + (G.modo === "alto" ? "por cima" : "pelo chão") + ", com " + G.caixas + " caixa(s) de passagem";
}
function E() {
var G = a.BIM; if (!G || !G.editarOps || !a.EleRamal) { k("O editor 3D não está aberto."); return false; } var H = a.EleProjetoUI; if (H && H.liberada && !H.liberada()) { H.projeto(); return false; }
if (!a.EleCircuitos.quadroDe(m(), l())) { k("O quadro ainda não está no modelo: use o Projeto elétrico completo, que já pergunta o lugar do poste."); return false; }
return B(function (I) { var J; try { J = a.EleRamal.completar({ estado: m(), avaliarFam: l(), entrada: I }); } catch (L) { J = { ok: false, motivo: "Não consegui traçar: " + (L && L.message ? L.message : L) }; }
if (!J.ok) { k(J.motivo); return; } var K = G.editarLote({ op: "lote", id: "eleramal-" + Date.now().toString(36), origem: "eletrica-ramal", pedido: "Padrão de entrada até o quadro", ops: J.ops }); k(K ? D(J) + ". Ctrl+Z desfaz." + (J.avisos.length ? " " + J.avisos.join(" ") : "") : "Não foi possível aplicar no editor."); }, n(), true);
}
var F = { SUB: b, desligado: false, perguntar: C, abrir: B, fechar: v, soLigar: E, resumo: D, _html: r, _r: h, _marcar: w };
a.EleRamalUI = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
