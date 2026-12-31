/*RA:5e657abdab7c812e03552c8406c89ca7:3475f8f543c9b6f515506ac41eb9e994*/
(function (a) {
"use strict";
var b = "https://ra-engenharia.github.io/orcapro/bim-radar.json", c = "orcapro:bimradar:v1", d = 12 * 3600 * 1000;
var e = ["gov.br", "planalto.gov.br", "bimforum.org.br", "cbic.org.br", "abdi.com.br", "caubr.gov.br", "confea.org.br", "buildingsmart.org", "ibge.gov.br", "orcaprogestao.com.br", "certamepro.com.br"];
var f = ["orcaprogestao.com.br", "bimforum.org.br", "cbic.org.br"];
function g(z) { var A = /^https:\/\/([a-z0-9.-]+)(?::\d+)?(?:[\/?#]|$)/i.exec(String(z || "")); return A ? A[1].toLowerCase() : ""; }
function h(z, A) { var B = g(z); return !!B && A.some(function (C) { return B === C || B.slice(-(C.length + 1)) === "." + C; }); }
function i(z, A) { return typeof z === "string" ? z.replace(/<[^>]*>/g, " ").replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, A) : ""; }
function j(z) { var A = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(z || "")); if (!A) return ""; var B = new Date(+A[1], +A[2] - 1, +A[3]); return B.getMonth() === +A[2] - 1 && B.getDate() === +A[3] ? A[0] : ""; }
function k(z) {
var A = { em: j(z && z.em), noticias: [], eventos: [] };
if (!z || typeof z !== "object") return A;
(Array.isArray(z.noticias) ? z.noticias : []).slice(0, 60).forEach(function (B) {
if (!B || !h(B.url, e)) return;
var C = i(B.t, 180); if (C.length < 8) return;
A.noticias.push({ t: C, f: i(B.f, 60), data: j(B.data), url: String(B.url), resumo: i(B.resumo, 320), corpo: (Array.isArray(B.corpo) ? B.corpo : []).slice(0, 40).map(function (D) { return i(D, 1800); }).filter(function (D) { return D; }), licenca: i(B.licenca, 160) });
});
(Array.isArray(z.eventos) ? z.eventos : []).slice(0, 60).forEach(function (B) {
if (!B || !g(B.url) || !j(B.inicio)) return;
var C = i(B.nome, 140); if (C.length < 4) return;
A.eventos.push({ nome: C, inicio: j(B.inicio), fim: j(B.fim) || j(B.inicio), local: i(B.local, 90), organizador: i(B.organizador, 90), url: String(B.url) });
});
return A;
}
function l(z, A) {
var B = {}, C = [], D = [];
(A.noticias || []).concat(z.noticias || []).forEach(function (E) { if (B[E.url]) return; B[E.url] = 1; C.push(E); });
B = {}; (A.eventos || []).concat(z.eventos || []).forEach(function (E) { var F = E.nome.toLowerCase() + E.inicio; if (B[F]) return; B[F] = 1; D.push(E); });
C.sort(function (E, F) { return String(F.data || "").localeCompare(String(E.data || "")); });
D.sort(function (E, F) { return E.inicio.localeCompare(F.inicio); });
return { em: A.em || z.em || "", noticias: C, eventos: D };
}
function m(z) { return z.getFullYear() + "-" + ("0" + (z.getMonth() + 1)).slice(-2) + "-" + ("0" + z.getDate()).slice(-2); }
function n(z, A) { var B = m(A); return (z || []).filter(function (C) { return (C.fim || C.inicio) >= B; }); }
var o = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
function p(z) { return z.split("-").map(Number); }
function q(z) { if (!j(z)) return ""; var A = p(z); return A[2] + (A[2] === 1 ? "º" : "") + " de " + o[A[1] - 1] + " de " + A[0]; }
function r(z, A) {
var B = p(z), C = p(A || z);
if (z === A || !A) return q(z);
if (B[0] === C[0] && B[1] === C[1]) return B[2] + " a " + C[2] + " de " + o[B[1] - 1] + " de " + B[0];
return B[2] + " de " + o[B[1] - 1] + " a " + q(A);
}
function s() { try { var z = JSON.parse(a.localStorage.getItem(c) || "null"); return z && z.quando ? z : null; } catch (A) { return null; } }
function t(z, A) {
var B = s(), C = l(z, B ? k(B.dados) : { noticias: [], eventos: [] });
if (B && Date.now() - B.quando < d) return C;
if (!a.fetch || (a.navigator && a.navigator.onLine === false)) return C;
var D = a.AbortController ? new a.AbortController() : null, E = setTimeout(function () { if (D) D.abort(); }, 9000);
a.fetch(b, { cache: "no-cache", credentials: "omit", referrerPolicy: "no-referrer", signal: D ? D.signal : undefined }).then(function (F) { if (!F.ok) throw new Error(F.status); return F.json(); }).then(function (F) {
clearTimeout(E); var G = k(F); if (!G.noticias.length && !G.eventos.length) return;
try { a.localStorage.setItem(c, JSON.stringify({ quando: Date.now(), dados: G })); } catch (H) {}
if (A) A(l(z, G));
})["catch"](function () { clearTimeout(E); });
return C;
}
function u(z) { return String(z == null ? "" : z).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var v = null;
function w() {
if (!v) return; var z = v; v = null;
document.removeEventListener("keydown", z.tecla, true); a.removeEventListener("resize", z.mede);
if (z.no.parentNode) z.no.parentNode.removeChild(z.no);
try { if (z.volta && document.contains(z.volta)) z.volta.focus({ preventScroll: true }); } catch (A) {}
}
function x(z, A) {
w();
var B = document.createElement("div"), C = !A.corpo && !A.html && h(A.url, f), D = document.activeElement;
B.className = "bi-leitor"; B.setAttribute("role", "dialog"); B.setAttribute("aria-modal", "true"); B.setAttribute("aria-label", A.titulo);
B.innerHTML = '<div class="bi-l-folha' + (C ? " bi-l-larga" : "") + '"><header><button type="button" class="bi-l-volta" data-bi-fecha>Voltar</button><p>' + u(A.fonte || "") + "</p>" +
(A.url ? '<a href="' + u(A.url) + '" target="_blank" rel="noopener noreferrer">Abrir no navegador</a>' : "") + '</header><div class="bi-l-corpo" tabindex="0">' +
(C ? '<iframe title="' + u(A.titulo) + '" src="' + u(A.url) + '" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer"></iframe><p class="bi-l-espera">Carregando a página. Sem internet ela não aparece.</p>'
: "<article><h2>" + u(A.titulo) + "</h2>" + (A.html || (A.corpo || []).map(function (H) { return "<p>" + u(H) + "</p>"; }).join("")) + (A.licenca ? '<p class="bi-l-licenca">' + u(A.licenca) + "</p>" : "") + "</article>") + "</div></div>";
function E() { var H = z.getBoundingClientRect(); B.style.left = H.left + "px"; B.style.top = H.top + "px"; B.style.width = H.width + "px"; B.style.height = H.height + "px"; }
function F(H) {
if (H.key === "Escape") { H.preventDefault(); H.stopPropagation(); w(); return; }
if (H.key !== "Tab") return;
var I = [].slice.call(B.querySelectorAll("button,a[href],iframe,[tabindex='0']")), J = I.indexOf(document.activeElement);
if (H.shiftKey ? J <= 0 : J === I.length - 1) { H.preventDefault(); I[H.shiftKey ? I.length - 1 : 0].focus(); }
}
B.addEventListener("click", function (H) { if (H.target === B || (H.target.closest && H.target.closest("[data-bi-fecha]"))) w(); });
z.parentNode.appendChild(B); E(); document.addEventListener("keydown", F, true); a.addEventListener("resize", E);
v = { no: B, volta: D, tecla: F, mede: E };
var G = B.querySelector("iframe"); if (G) G.addEventListener("load", function () { B.classList.add("bi-l-pronto"); });
B.querySelector("[data-bi-fecha]").focus();
return B;
}
var y = { URL: b, FONTES: e, hostDe: g, ehDe: h, limpar: k, juntar: l, proximos: n, porExtenso: q, periodo: r, carregar: t, ler: x, fechar: w, embute: function (z) { return h(z, f); }, aberto: function () { return !!v; } };
a.BimRadar = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
