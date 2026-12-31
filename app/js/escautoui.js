/*RA:b725deaf52d4a60558634d217cd09962:3b4730898f4dc3eea95583da64875fd4*/
(function (a) {
"use strict";
function b(D) { return Array.isArray(D) ? D : []; }
function c(D) { return String(D == null ? "" : D).replace(/[&<>"]/g, function (E) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[E]; }); }
function d(D) { var E = Number(D); return isFinite(E) ? E.toFixed(2).replace(".", ",") : "—"; }
function e() { return a.IncAcsUI && a.IncAcsUI._ui; }
function f() { return a.EscadaAuto; }
function g(D) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(D); } catch (E) {} }
var h = "Escadas e rampas", i = null, j = false;
var k = { modelo: "u", giro: "direita", largura: "", material: "", de: null, ate: null, desnivel: "0,60", inclinacao: "" }, l = null, m = null;
function n() { try { return b(i && i.niveis && i.niveis()).slice().sort(function (D, E) { return D.elevacao - E.elevacao; }); } catch (D) { return []; } }
function o(D) { var E = parseFloat(String(D == null ? "" : D).replace(",", ".")); return isFinite(E) ? E : null; }
function p() {
var D = n(), E = i && i.nivelAtivo ? i.nivelAtivo() : null, F, G = D.filter(function (J) { return String(J.id) === String(k.de); })[0] || E, H = D.filter(function (J) { return String(J.id) === String(k.ate); })[0];
if (!G) return { base: 0, topo: 2.88, nomeDe: "piso", nomeAte: "2,88 m" }; var I = Number(G.elevacao) || 0;
if (!H || H.elevacao <= I + 0.3) for (F = 0, H = null; F < D.length; F++) if (D[F].elevacao > I + 0.3) { H = D[F]; break; }
return { base: I, topo: H ? Number(H.elevacao) : I + (Number(G.peDireito) || 2.88), nivelId: String(G.id), nivelTopoId: H ? String(H.id) : null, nomeDe: G.nome, nomeAte: H ? H.nome : "pé-direito" };
}
function q(D) {
var E = f().modelo(k.modelo), F = p(), G = { estado: e().estado(), avaliarFam: e().avaliar(), modelo: k.modelo, giro: k.giro, base: F.base, topo: F.topo, nivelId: F.nivelId, nivelTopoId: F.nivelTopoId };
if (E.tipo !== "escada") { G.topo = F.base + (o(k.desnivel) || 0); G.nivelTopoId = null; } if (o(k.largura) > 0) G.largura = o(k.largura); if (o(k.inclinacao) > 0 && E.tipo === "rampa") G.inclinacao = o(k.inclinacao); if (k.material) G.material = k.material;
Object.keys(D || {}).forEach(function (H) { G[H] = D[H]; }); return G;
}
var r = {};
function s(D) {
if (r[D.id] != null) return r[D.id]; var E = "";
try { if (D.tipo === "escada" || D.tipo === "rampa") { var F = f().resolver({ estado: { caixas: [] }, modelo: D.id, x: 0, z: 0, ang: 0, giro: "direita", base: 0, topo: D.tipo === "escada" ? 2.88 : (D.soleira ? 0.06 : 0.5) }); if (F.peca) E = f().svg(F, null, true); } } catch (G) { E = ""; }
if (!E) E = '<div style="height:74px;display:flex;align-items:center;justify-content:center;background:#fff;color:#51606f;font-size:12px">' + c(D.id === "marinheiro" ? "vertical, com gaiola" : "peça pronta") + "</div>";
return (r[D.id] = E);
}
function t() {
if (!e() || !f()) { g("Escadas e rampas não carregou. Recarregue a página."); return null; } if (e().trancou(h, ["civil"])) return null;
j = false; var D = e().estado(); if (!D) { g("O editor 3D não está aberto."); return null; }
var E = f().modelo(k.modelo), F = n(), G = p(), H = {}, I = "";
f().MODELOS.forEach(function (O) { (H[O.grupo] = H[O.grupo] || []).push(O); });
I += '<p style="margin:0 0 8px">Escolha o modelo, clique em <b>Marcar no desenho</b> e depois clique o <b>começo</b> e a <b>direção</b> da subida.</p>';
Object.keys(H).forEach(function (O) {
I += '<h4 style="margin:10px 0 6px">' + c(O) + '</h4><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px">' + H[O].map(function (P) {
var Q = P.id === E.id; return '<button type="button" data-esc-mod="' + P.id + '" aria-pressed="' + Q + '" style="text-align:left;cursor:pointer;border:2px solid ' + (Q ? "var(--primary,#1f5fbf)" : "var(--border,#d5dae1)") + ';border-radius:10px;padding:6px;background:var(--surface,#fff);color:inherit">' + s(P) + '<div style="font-weight:600;font-size:13px;margin-top:6px">' + c(P.nome) + '</div><div style="font-size:12px;color:var(--muted,#51606f)">' + (P.rota ? "Rota acessível" : P.id === "marinheiro" ? "Acesso técnico" : "Não é rota acessível") + "</div></button>";
}).join("") + "</div>";
});
function J(O, P, Q, R) { return '<label>' + c(P) + ' <select data-esc-op="' + O + '">' + Q.map(function (S) { return '<option value="' + c(S[0]) + '"' + (String(S[0]) === String(R == null ? "" : R) ? " selected" : "") + ">" + c(S[1]) + "</option>"; }).join("") + "</select></label>"; }
function K(O, P, Q, R) { return '<label>' + c(P) + ' <input type="text" inputmode="decimal" data-esc-op="' + O + '" value="' + c(Q) + '" placeholder="' + c(R) + '" style="width:74px"></label>'; }
I += '<div style="display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;margin:14px 0 8px">';
if (F.length) I += J("de", E.tipo === "escada" ? "Do nível" : "No nível", F.map(function (O) { return [O.id, O.nome + " (" + d(O.elevacao) + " m)"]; }), G.nivelId);
if (E.tipo === "escada" && F.length > 1) I += J("ate", "Até o nível", F.filter(function (O) { return O.elevacao > G.base + 0.3; }).map(function (O) { return [O.id, O.nome + " (" + d(O.elevacao) + " m)"]; }), G.nivelTopoId);
if (E.tipo === "rampa") I += K("desnivel", "Desnível (m)", k.desnivel, "0,60") + K("inclinacao", "Inclinação (%)", k.inclinacao, "8,33");
if (E.tipo !== "familia" && E.tipo !== "comando") { I += K("largura", "Largura (m)", k.largura, d(E.largura || 1.2)) + J("material", "Material", [["", "o do modelo"], ["concreto", "Concreto"], ["aco", "Aço"]].concat(E.tipo === "escada" ? [["madeira", "Madeira"]] : []), k.material); if (["reta", "retaP"].indexOf(E.forma) < 0) I += J("giro", "Vira para a", [["direita", "Direita"], ["esquerda", "Esquerda"]], k.giro); }
I += "</div>"; if (E.saida) I += "<p>" + c(E.saida) + "</p>";
I += '<p><button type="button" class="btn primary" data-esc-marcar>' + (E.tipo === "comando" ? "Abrir a ferramenta" : "Marcar no desenho") + "</button></p>";
var L = b(D.caixas).filter(function (O) { var P = O && (O.escada || O.rampa); return P && P.par && P.par.modelo; });
if (L.length) I += '<h4 style="margin:14px 0 4px">Já no modelo</h4><ul style="margin:0 0 0 18px;padding:0">' + L.map(function (O) { var P = O.escada || O.rampa, Q = f().modelo(P.par.modelo); return "<li>" + c(O.id + ": " + (Q ? Q.nome : "")) + ' <button type="button" class="btn ghost sm" data-esc-ver="' + c(O.id) + '">Conferir ou trocar</button></li>'; }).join("") + "</ul>";
var M = e().janela(h, I); if (!M) return I;
function N() { Array.prototype.slice.call(M.querySelectorAll("[data-esc-op]")).forEach(function (O) { k[O.getAttribute("data-esc-op")] = O.value; }); }
M.addEventListener("change", function (O) { var P = O.target; if (!P || !P.getAttribute || !P.getAttribute("data-esc-op")) return; N(); if (P.getAttribute("data-esc-op") === "de") { k.ate = null; t(); } });
M.addEventListener("click", function (O) {
var P = O.target && O.target.closest ? O.target.closest("[data-esc-mod],[data-esc-marcar],[data-esc-ver]") : null; if (!P) return; N();
if (P.hasAttribute("data-esc-mod")) { k.modelo = P.getAttribute("data-esc-mod"); k.largura = ""; k.material = ""; t(); return; }
if (P.hasAttribute("data-esc-ver")) { w(P.getAttribute("data-esc-ver")); return; }
u();
});
return I;
}
function u() {
var D = f().modelo(k.modelo); l = null; m = null;
if (D.tipo === "comando") { try { a.BimShell.executar(D.comando); } catch (E) { g("Abra a aba Estrutura metálica, painel Acessos, e escolha Marinheiro."); } return false; }
try { a.BIM.selecionar([]); } catch (E) {}
if (!i || !i.armar("escada")) { g("O editor 3D não está aberto."); return false; }
j = true; try { if (a.JanelasFlut && a.JanelasFlut.minimizar) a.JanelasFlut.minimizar("inc-modal"); } catch (E) {}
g(D.nome + ": clique o começo e depois a direção da subida."); return true;
}
function v(D) {
j = false; try { if (a.BIM && a.BIM.editarArmar) a.BIM.editarArmar(null); } catch (I) {}
var E = Math.PI / 2, F = Math.round(D.ang / E) * E; if (Math.abs(D.ang - F) < 0.105) D.ang = F;
l = { x: D.x, z: D.z, ang: D.ang }; var G = f().modelo(k.modelo); if (G.tipo !== "familia") { var H = f().encostar(e().estado(), q(l)); l.x = H.x; l.z = H.z; }
return A();
}
function w(D) {
var E = b(e().estado().caixas).filter(function (H) { return String(H.id) === String(D); })[0], F = E && (E.escada || E.rampa); if (!F) return null; var G = F.par;
k.modelo = G.modelo; k.giro = G.giro || "direita"; k.largura = d(G.largura); k.material = G.material || ""; k.de = E.nivelBase || E.nivelId || null; k.ate = E.restricaoSuperior || null; if (E.rampa) { k.desnivel = String(G.desnivel).replace(".", ","); k.inclinacao = String(G.inclinacao || "").replace(".", ","); }
l = { x: G.x, z: G.z, ang: G.ang, id: String(D) }; return A();
}
function x(D) {
if (!D.length) return ""; return '<table class="tbl" style="width:100%;font-size:13px;border-collapse:collapse"><thead><tr>' + ["Item", "Exigido", "Projeto", "", "Fonte"].map(function (E) { return '<th style="text-align:left;padding:4px 6px;border-bottom:1px solid var(--border,#d5dae1)">' + E + "</th>"; }).join("") + "</tr></thead><tbody>" + D.map(function (E) {
var F = E.ok === true ? ["#1e7a3c", "atende"] : E.ok === false ? ["#b3261e", "não atende"] : ["#8a5a00", /serve/.test(E.projeto) ? "informação" : "conferir"]; return "<tr>" + [E.item, E.exigido, E.projeto].map(function (G) { return '<td style="padding:4px 6px;border-bottom:1px solid var(--border,#eceff3)">' + c(G) + "</td>"; }).join("") + '<td style="padding:4px 6px;border-bottom:1px solid var(--border,#eceff3);color:' + F[0] + ';font-weight:600;white-space:nowrap">' + F[1] + '</td><td style="padding:4px 6px;border-bottom:1px solid var(--border,#eceff3);font-size:12px">' + c(E.fonte) + "</td></tr>";
}).join("") + "</tbody></table>";
}
function y(D, E) { return E && E.length ? '<h4 style="margin:12px 0 4px">' + c(D) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + E.map(function (F) { return "<li>" + c(F) + "</li>"; }).join("") + "</ul>" : ""; }
function z(D) {
var E = D.calc, F = D.peca; if (!F) return D.modelo.nome; if (F.escada) return E.n + " espelhos de " + (Math.round(E.e * 1000) / 10).toFixed(1).replace(".", ",") + " cm e piso de " + (Math.round(E.p * 1000) / 10).toFixed(1).replace(".", ",") + " cm, largura de " + d(F.escada.par.largura) + " m, altura de " + d(F.escada.par.desnivel) + " m";
return E.segmentos + " segmento(s) de " + d(E.comprimentoSegmento) + " m a " + d(E.inclinacao) + "%, desnível de " + d(F.rampa.par.desnivel) + " m, largura de " + d(F.rampa.par.largura) + " m";
}
function A() {
var D = f().resolver(q(l)); m = D; var E = "", F = D.guardas || {};
if (D.ok) {
E += '<p style="margin:0 0 8px"><b>' + c(D.modelo.nome) + ":</b> " + c(z(D)) + ".</p>";
if (D.peca) { var G = []; if (D.vaoArea) G.push("abre um vão de " + d(D.vaoArea) + " m² na laje"); if (F.guarda) G.push(F.guarda + " trecho(s) de guarda-corpo"); if (F.corrimao) G.push(F.corrimao + " trecho(s) de corrimão na parede"); G.push("piso tátil no pé e no topo"); E += '<p style="margin:0 0 8px">Junto vai: ' + c(G.join(", ")) + ".</p>"; }
} else E += '<p style="margin:0 0 8px;color:#b3261e"><b>' + c(D.motivo) + "</b></p>";
E += D.peca ? f().svg(D, e().estado()) : "";
if (!D.ok) {
E += y("O que falta", b(D.faltam).slice(1).map(function (J) { return J.texto; })); var H = "";
if (D.sugestao) H += '<button type="button" class="btn primary sm" data-esc-mover>' + c(D.sugestao.texto) + "</button> "; b(D.alternativas).forEach(function (J, K) { H += '<button type="button" class="btn sm" data-esc-alt="' + K + '">' + c(J.nome) + "</button> "; });
E += H ? '<h4 style="margin:12px 0 6px">Cabe assim</h4><div style="display:flex;flex-wrap:wrap;gap:8px">' + H + "</div>" : "<p>Não achei posição a menos de 3 m nem outro modelo que caiba aqui. Escolha outro ponto.</p>";
}
E += '<div style="display:flex;flex-wrap:wrap;gap:8px;margin:12px 0">' + (D.ok ? '<button type="button" class="btn primary" data-esc-por>' + (l.id ? "Trocar" : "Colocar") + "</button>" : "") + '<button type="button" class="btn" data-esc-virar>Virar para o outro lado</button><button type="button" class="btn" data-esc-modelos>Outro modelo</button><button type="button" class="btn ghost" data-esc-marcar>Marcar outro ponto</button></div>';
E += x(b(D.medidas)) + y("Avisos", D.avisos) + (D.ok ? y("Falta conferir", D.conferencia) : "");
var I = e().janela(h, E); if (!I) return D;
I.addEventListener("click", function (J) {
var K = J.target && J.target.closest ? J.target.closest("button") : null; if (!K) return;
if (K.hasAttribute("data-esc-por")) B(); else if (K.hasAttribute("data-esc-virar")) { k.giro = k.giro === "direita" ? "esquerda" : "direita"; A(); } else if (K.hasAttribute("data-esc-modelos")) t(); else if (K.hasAttribute("data-esc-marcar")) u();
else if (K.hasAttribute("data-esc-mover")) { l.x = D.sugestao.x; l.z = D.sugestao.z; A(); } else if (K.hasAttribute("data-esc-alt")) { var L = D.alternativas[+K.getAttribute("data-esc-alt")]; k.modelo = L.modelo; k.giro = L.giro; k.largura = ""; k.material = ""; A(); }
});
return D;
}
function B() {
if (!l || !m || !m.ok) return false; var D = f().resolver(q(l)); if (!D.ok || JSON.stringify(D.ops) !== JSON.stringify(m.ops)) { g("O modelo mudou com a janela aberta: confira de novo."); A(); return false; }
var E = l.id; if (!e().aplicar(D.lote, ["civil"])) { g("Não foi possível colocar a escada."); return false; } l.id = D.id;
g(D.modelo.nome + (E ? " trocada" : " colocada") + " (" + D.id + "). Ctrl+Z desfaz tudo de uma vez."); w(D.peca ? D.id : null); if (!D.peca) t(); return true;
}
var C = {
registrar: function (D, E) {
var F = a.BimRibbon; i = E || i; if (!F || !D || !f()) return false;
F.acrescentar("arquitetura", "Arquitetura", "Circulação", [{ id: "esc-auto", rotulo: "Escadas e\nrampas", icone: "varinha", grande: true, dica: "Escolha entre 21 modelos, clique o começo e a direção: o programa calcula os degraus, abre a laje, põe patamar, guarda-corpo, corrimão duplo e piso tátil, e diz quanto falta quando não cabe" }, { id: "esc-folhas", rotulo: "Folhas de\nescadas", icone: "prancha", grande: true, dica: "Gera a folha de cada escada e rampa do modelo: plantas, cortes, guarda-corpo, corrimão, degrau, perspectiva, quadro exigido x projeto e quantitativo" }]);
D["esc-auto"] = function () { t(); return true; };
D["esc-folhas"] = function () { if (e() && e().trancou("Folhas de escadas", ["civil"])) return true; if (a.ArqPranchasUI && a.ArqPranchasUI.abrir) a.ArqPranchasUI.abrir(null, "escadas"); return true; }; return true;
},
abrir: t, marcar: u, armada: function () { return j; }, soltar: function () { j = false; }, ponto: v, rever: w, colocar: B, escolher: function (D) { Object.keys(D || {}).forEach(function (E) { k[E] = D[E]; }); }, resultado: function () { return m; }
};
a.EscadaAutoUI = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
