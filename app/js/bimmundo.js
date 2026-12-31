/*RA:0c0a09ffd67d2d6a1282172430c61f7e:4266b61c31bad7703aa39d5f435f7f0a*/
(function (a) {
"use strict";
var b = Math.PI / 180;
var c = ["#ffd528", "#8fd45a", "#2fc08a", "#3f9bff"], d = "#4b6a8f";
function e(u, v) { var w = Math.cos(v * b); return [w * Math.cos(u * b), w * Math.sin(u * b), Math.sin(v * b)]; }
function f(u, v) {
var w = u * b, x = v * b, y = Math.cos(w), z = Math.sin(w), A = Math.cos(x), B = Math.sin(x);
return [-z, y, 0, -B * y, -B * z, A, A * y, A * z, B];
}
function g(u, v) { return [u[0] * v[0] + u[1] * v[1], -(u[3] * v[0] + u[4] * v[1] + u[5] * v[2]), u[6] * v[0] + u[7] * v[1] + u[8] * v[2]]; }
function h(u, v, w) {
var x = v * v + w * w; if (x > 1) return null;
var y = Math.sqrt(1 - x), z = [u[0] * v - u[3] * w + u[6] * y, u[1] * v - u[4] * w + u[7] * y, -u[5] * w + u[8] * y];
return [Math.atan2(z[1], z[0]) / b, Math.asin(Math.max(-1, Math.min(1, z[2]))) / b];
}
function i(u, v, w) { var x = ((v[0] - u[0]) % 360 + 540) % 360 - 180; return [u[0] + x * w, u[1] + (v[1] - u[1]) * w]; }
function j(u) { u = u < 0 ? 0 : (u > 1 ? 1 : u); return u * u * (3 - 2 * u); }
function k(u, v) {
var w = 0, x = 0, y = new Float32Array(u.length / 2 * 3), z, A;
for (z = 0; z < u.length; z += 2) { w += u[z]; x += u[z + 1]; A = e(w / v, x / v); y[z / 2 * 3] = A[0]; y[z / 2 * 3 + 1] = A[1]; y[z / 2 * 3 + 2] = A[2]; }
return y;
}
function l(u, v, w, x) {
var y = 0, z = 0, A, B, C = null, D, E = false, F, G, H;
for (F = 0; F < u.length; F += 2) {
y += u[F]; z += u[F + 1]; A = y / v; B = z / v;
if (C === null) { G = A; H = B; } else if ((B > x) !== (D > x) && w < (C - A) * (x - B) / (D - B) + A) E = !E;
C = A; D = B;
}
if ((H > x) !== (D > x) && w < (C - G) * (x - H) / (D - H) + G) E = !E;
return E;
}
function m(u) { return u.slice().sort(function (v, w) { return (v.desde || 9999) - (w.desde || 9999) || String(v.nome).localeCompare(String(w.nome), "pt-BR"); }); }
function n(u, v) { var w; if (!u) return -1; for (w = 0; w < v.length; w++) if (u <= v[w]) return w; return v.length; }
function o(u, v) { var w = n(u, v); return w < 0 ? d : c[w]; }
function p(u) {
return u.map(function (v, w) { return w ? (u[w - 1] + 1 === v ? String(v) : (u[w - 1] + 1) + " a " + v) : "até " + v; }).concat(["desde " + (u[u.length - 1] + 1)]).map(function (v, w) { return { texto: v, cor: c[w] }; });
}
function q(u, v, w) { var x = document.createElement(u); if (v) x.className = v; if (w != null) x.innerHTML = w; return x; }
function r(u) { return String(u == null ? "" : u).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function s(u, v, w) {
var x = {
mundo: { nome: "No mundo", lista: m(v.paises), cortes: v.cortes.mundo, zoom: 1, de: [-20, 18], nota: v.notas.mundo },
estados: { nome: "Estados do Brasil", lista: m(v.estados), cortes: v.cortes.estados, zoom: 3.05, de: [-53, -15], nota: v.notas.estados },
cidades: { nome: "Cidades do Brasil", lista: m(v.cidades), cortes: v.cortes.cidades, zoom: 3.05, de: [-53, -15], nota: v.notas.cidades }
};
var y = w.paises.map(function (oa) { return { id: oa.id, r: oa.r.map(function (pa) { return k(pa, 10); }) }; });
var z = w.estados.map(function (oa) { return { uf: oa.uf, r: oa.r.map(function (pa) { return k(pa, 100); }) }; });
var A = [], B, C, D;
for (B = -180; B < 180; B += 30) { D = []; for (C = -80; C <= 80; C += 5) D.push(e(B, C)); A.push(D); }
for (C = -60; C <= 60; C += 30) { D = []; for (B = -180; B <= 180; B += 5) D.push(e(B, C)); A.push(D); }
u.innerHTML = "";
var E = q("canvas", "bm-tela"), F = q("div", "bm-esq"), G = q("div", "bm-ficha"), H = q("div", "bm-abas"), I = q("ol", "bm-lista"), J = q("div", "bm-legenda"), K = q("div", "bm-zoom");
E.setAttribute("role", "img"); E.setAttribute("aria-label", "Globo com os países e estados que já exigem BIM. A lista ao lado traz os mesmos lugares.");
H.setAttribute("role", "tablist"); H.setAttribute("aria-label", "O que o globo mostra");
Object.keys(x).forEach(function (oa) { if (!x[oa].lista.length) return; var pa = q("button", "bm-aba", x[oa].nome); pa.type = "button"; pa.setAttribute("role", "tab"); pa.setAttribute("data-bm-modo", oa); H.appendChild(pa); });
K.innerHTML = '<button type="button" data-bm-zoom="1" aria-label="Aproximar">+</button><button type="button" data-bm-zoom="-1" aria-label="Afastar">−</button>';
G.setAttribute("aria-live", "polite");
F.appendChild(H); F.appendChild(I); F.appendChild(J);
u.appendChild(E); u.appendChild(F); u.appendChild(G); u.appendChild(K);
var L = "mundo", M = -1, N = [-60, 10], O = 0.86, P = null, Q = 0, R = 0, S = 0, T = false, U = true, V = 0, W = null, X = -1, Y = false;
var Z = 0;
try { Y = !!(a.matchMedia && a.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (oa) {}
function _() { return (a.performance && a.performance.now) ? a.performance.now() : Date.now(); }
function $() { return x[L]; }
function aa() {
var oa = E.clientWidth, pa = E.clientHeight, qa = oa < 900;
return { W: oa, H: pa, estreito: qa, cx: qa ? oa / 2 : oa * 0.445, cy: qa ? pa * 0.5 : pa * 0.5, R: Math.min(pa * 0.44, qa ? oa * 0.42 : oa * 0.24) * O };
}
function ba(oa, pa, qa, ra, sa, ta) {
var ua, va, wa, xa, ya, za = false, Aa = qa.length;
for (ua = 0; ua < Aa; ua += 3) if (pa[6] * qa[ua] + pa[7] * qa[ua + 1] + pa[8] * qa[ua + 2] > 0) { za = true; break; }
if (!za) return false;
for (ua = 0; ua < Aa; ua += 3) {
va = pa[0] * qa[ua] + pa[1] * qa[ua + 1]; wa = -(pa[3] * qa[ua] + pa[4] * qa[ua + 1] + pa[5] * qa[ua + 2]); xa = pa[6] * qa[ua] + pa[7] * qa[ua + 1] + pa[8] * qa[ua + 2];
if (xa < 0) { ya = Math.sqrt(va * va + wa * wa) || 1; va /= ya; wa /= ya; }
if (ua) oa.lineTo(sa + va * ra, ta + wa * ra); else oa.moveTo(sa + va * ra, ta + wa * ra);
}
oa.closePath(); return true;
}
function ca() {
var oa = aa(); if (!oa.W || !oa.H) return;
var pa = (E.ownerDocument && E.ownerDocument.defaultView) || a, qa = Math.min(2, pa.devicePixelRatio || 1);
if (E.width !== Math.round(oa.W * qa) || E.height !== Math.round(oa.H * qa)) { E.width = Math.round(oa.W * qa); E.height = Math.round(oa.H * qa); }
var ra = E.getContext("2d"); if (!ra) return;
var sa = f(N[0], N[1]), ta = oa.R, ua = oa.cx, va = oa.cy, wa = $().lista, xa = $().cortes, ya = {}, za, Aa, Ba, Ca;
if (L === "mundo") wa.forEach(function (Pa, Qa) { ya[Pa.id] = Qa; }); else if (L === "estados") wa.forEach(function (Pa, Qa) { ya[Pa.uf] = Qa; });
ra.setTransform(qa, 0, 0, qa, 0, 0); ra.clearRect(0, 0, oa.W, oa.H);
Ba = ra.createRadialGradient(ua, va, ta * 0.96, ua, va, ta * 1.16); Ba.addColorStop(0, "rgba(88,168,255,.42)"); Ba.addColorStop(0.35, "rgba(64,140,240,.16)"); Ba.addColorStop(1, "rgba(40,110,220,0)");
ra.fillStyle = Ba; ra.beginPath(); ra.arc(ua, va, ta * 1.16, 0, 7); ra.fill();
Ba = ra.createRadialGradient(ua - ta * 0.42, va - ta * 0.5, ta * 0.08, ua, va, ta * 1.05); Ba.addColorStop(0, "#1c5b9e"); Ba.addColorStop(0.5, "#0e3767"); Ba.addColorStop(1, "#061a36");
ra.fillStyle = Ba; ra.beginPath(); ra.arc(ua, va, ta, 0, 7); ra.fill();
ra.save(); ra.beginPath(); ra.arc(ua, va, ta, 0, 7); ra.clip();
ra.lineWidth = 0.6; ra.strokeStyle = "rgba(140,190,245,.16)"; ra.beginPath();
A.forEach(function (Pa) { var Qa = false; Pa.forEach(function (Ra) { var Sa = g(sa, Ra); if (Sa[2] > 0) { if (Qa) ra.lineTo(ua + Sa[0] * ta, va + Sa[1] * ta); else ra.moveTo(ua + Sa[0] * ta, va + Sa[1] * ta); Qa = true; } else Qa = false; }); });
ra.stroke();
ra.lineJoin = "round";
y.forEach(function (Pa) {
var Qa = ya[Pa.id], Ra = L === "mundo" && Qa != null, Sa = Pa.id === "076";
if (Sa && Z > 0.98) return;
ra.beginPath(); var Ta = false; Pa.r.forEach(function (Ua) { Ta = ba(ra, sa, Ua, ta, ua, va) || Ta; }); if (!Ta) return;
ra.globalAlpha = Ra ? (Qa === M ? 1 : 0.86) : (L === "mundo" ? 1 : 0.62);
ra.fillStyle = Ra ? o(wa[Qa].desde, xa) : "#24507f"; ra.fill();
ra.globalAlpha = 1; ra.lineWidth = Qa === M && Ra ? 2 : 0.6; ra.strokeStyle = Qa === M && Ra ? "#ffffff" : "rgba(6,22,46,.75)"; ra.stroke();
});
if (Z > 0.02) z.forEach(function (Pa) {
var Qa = ya[Pa.uf], Ra = L === "estados" && Qa != null;
ra.beginPath(); var Sa = false; Pa.r.forEach(function (Ta) { Sa = ba(ra, sa, Ta, ta, ua, va) || Sa; }); if (!Sa) return;
ra.globalAlpha = Z; ra.fillStyle = Ra ? o(wa[Qa].desde, xa) : "#33659c"; ra.fill();
ra.lineWidth = Ra && Qa === M ? 2.4 : 0.8; ra.strokeStyle = Ra && Qa === M ? "#ffffff" : "rgba(6,22,46,.8)"; ra.stroke(); ra.globalAlpha = 1;
});
if (L === "estados" && M >= 0) { Ca = wa[M]; z.forEach(function (Pa) { if (Pa.uf !== Ca.uf) return; ra.beginPath(); Pa.r.forEach(function (Qa) { ba(ra, sa, Qa, ta, ua, va); }); ra.lineWidth = 2.4; ra.strokeStyle = "#ffffff"; ra.stroke(); }); }
Ba = ra.createRadialGradient(ua - ta * 0.3, va - ta * 0.36, ta * 0.35, ua, va, ta); Ba.addColorStop(0, "rgba(255,255,255,.07)"); Ba.addColorStop(0.55, "rgba(0,0,0,0)"); Ba.addColorStop(1, "rgba(2,10,26,.62)");
ra.fillStyle = Ba; ra.fillRect(ua - ta, va - ta, 2 * ta, 2 * ta);
ra.restore();
ra.lineWidth = 1; ra.strokeStyle = "rgba(160,208,255,.5)"; ra.beginPath(); ra.arc(ua, va, ta, 0, 7); ra.stroke();
for (za = 0; za < wa.length; za++) {
Aa = g(sa, wa[za]._v || (wa[za]._v = e(wa[za].lon, wa[za].lat))); wa[za]._t = Aa[2] > 0.03 ? [ua + Aa[0] * ta, va + Aa[1] * ta] : null;
if (!wa[za]._t || za === M) continue;
ra.beginPath(); ra.arc(wa[za]._t[0], wa[za]._t[1], za === X ? 5 : (L === "cidades" ? 4.4 : 2.6), 0, 7); ra.fillStyle = L === "cidades" ? o(wa[za].desde, xa) : "#ffffff"; ra.fill(); ra.lineWidth = 1.2; ra.strokeStyle = "rgba(6,22,46,.9)"; ra.stroke();
if (L === "estados" && ta > 420) { ra.font = "600 11px " + ea(); ra.textAlign = "center"; ra.textBaseline = "bottom"; ra.lineWidth = 3; ra.strokeStyle = "rgba(6,22,46,.75)"; ra.strokeText(wa[za].uf, wa[za]._t[0], wa[za]._t[1] - 4); ra.fillStyle = "#fff"; ra.fillText(wa[za].uf, wa[za]._t[0], wa[za]._t[1] - 4); }
}
Ca = wa[M];
if (Ca && Ca._t) {
var Da = Ca._t, Ea = o(Ca.desde, xa), Fa = 1 - (_() - S) / 900;
if (Fa > 0) { ra.beginPath(); ra.arc(Da[0], Da[1], 6 + 22 * (1 - Fa), 0, 7); ra.globalAlpha = Fa; ra.lineWidth = 2; ra.strokeStyle = Ea; ra.stroke(); ra.globalAlpha = 1; }
if (!oa.estreito && R > 0) {
var Ga = E.getBoundingClientRect(), Ha = G.getBoundingClientRect(), Ia = Ha.left - Ga.left - 5, Ja = Ha.top - Ga.top + 30, Ka = Math.max(Da[0] + 10, Ia - Math.max(26, Math.abs(Ja - Da[1]) * 0.55)), La = Math.hypot(Ka - Da[0], Ja - Da[1]), Ma = Ia - Ka, Na = (La + Ma) * R, Oa;
ra.beginPath(); ra.moveTo(Da[0], Da[1]); Oa = Math.min(1, Na / La); ra.lineTo(Da[0] + (Ka - Da[0]) * Oa, Da[1] + (Ja - Da[1]) * Oa); if (Na > La) ra.lineTo(Ka + Math.min(Ma, Na - La), Ja);
ra.lineWidth = 4; ra.strokeStyle = "rgba(4,16,36,.6)"; ra.stroke(); ra.lineWidth = 1.8; ra.strokeStyle = Ea; ra.stroke();
if (R >= 1) { ra.beginPath(); ra.moveTo(Ia + 3, Ja); ra.lineTo(Ia - 7, Ja - 5); ra.lineTo(Ia - 7, Ja + 5); ra.closePath(); ra.fillStyle = Ea; ra.fill(); }
}
ra.beginPath(); ra.arc(Da[0], Da[1], 5.5, 0, 7); ra.fillStyle = Ea; ra.fill(); ra.lineWidth = 2.2; ra.strokeStyle = "#fff"; ra.stroke();
ra.font = "600 13px " + ea(); ra.textAlign = "right"; ra.textBaseline = "middle"; ra.lineWidth = 4; ra.strokeStyle = "rgba(4,16,36,.8)"; ra.strokeText(Ca.nome, Da[0] - 12, Da[1]); ra.fillStyle = "#fff"; ra.fillText(Ca.nome, Da[0] - 12, Da[1]);
}
}
var da = ""; function ea() { if (!da) { try { da = getComputedStyle(u).fontFamily; } catch (oa) {} da = da || "sans-serif"; } return da; }
function fa() {
Q = 0; if (!T || document.hidden) return;
var oa = _(), pa = false, qa;
if (P) {
qa = j((oa - P.t0) / P.dura); N = i(P.de, P.para, qa); O = P.z0 + (P.z1 - P.z0) * qa; Z = P.v0 + (P.v1 - P.v0) * qa;
if (qa < 1) pa = true; else { P = null; S = oa; }
}
if (!P && !W && M >= 0 && R < 1) { R = Y ? 1 : j((oa - S) / 520); pa = true; }
if (!P && M >= 0 && oa - S < 950) pa = true;
ca(); if (pa) ga();
}
function ga() { if (!Q) Q = requestAnimationFrame(fa); }
function ha(oa, pa, qa) { P = { de: N.slice(), para: oa, t0: _(), dura: Y ? 1 : 1150, z0: O, z1: pa, v0: Z, v1: qa }; R = 0; ga(); }
function ia(oa) {
var pa = oa.fontes || [], qa = o(oa.desde, $().cortes);
G.style.setProperty("--bm-cor", qa);
G.innerHTML = '<p class="bm-f-lugar">' + r(oa.nome) + (oa.uf && L === "cidades" ? " · " + r(oa.uf) : "") + "</p>" +
'<div class="bm-f-ano">' + (oa.desde ? "<b>" + oa.desde + "</b><span>" + r(oa.marco || "primeira exigência") + "</span>" : "<b>Em uso</b><span>" + r(oa.marco || "não achamos exigência nacional") + "</span>") + "</div>" +
"<h4>" + r(oa.titulo) + "</h4><p>" + r(oa.texto) + "</p>" + (oa.situacao ? '<p class="bm-f-hoje"><strong>Hoje:</strong> ' + r(oa.situacao) + "</p>" : "") +
(oa.orgao ? '<p class="bm-f-org">' + r(oa.orgao) + "</p>" : "") +
(pa.length ? '<p class="bm-f-fontes">' + pa.map(function (ra) { return '<a href="' + r(ra.url) + '" target="_blank" rel="noopener noreferrer" data-bi-abre="' + r(ra.url) + '" data-bi-nome="' + r(ra.nome) + '">' + r(ra.nome) + "</a>"; }).join("") + "</p>" : "");
}
function ja(oa, pa) {
var qa = $().lista; if (!qa[oa]) return; M = oa; ia(qa[oa]);
[].forEach.call(I.children, function (ta, ua) { var va = ta.firstChild; va.setAttribute("aria-pressed", ua === oa ? "true" : "false"); if (ua === oa && !pa) { var wa = ta.offsetTop - I.offsetTop; if (wa < I.scrollTop || wa + ta.offsetHeight > I.scrollTop + I.clientHeight) I.scrollTop = Math.max(0, wa - I.clientHeight / 2 + ta.offsetHeight / 2); var xa = ta.offsetLeft - I.offsetLeft; if (xa < I.scrollLeft || xa + ta.offsetWidth > I.scrollLeft + I.clientWidth) I.scrollLeft = Math.max(0, xa - 20); } });
var ra = $().zoom, sa = qa[oa];
ha(ra > 1 ? [-53 + (sa.lon + 53) * 0.45, -15 + (sa.lat + 15) * 0.45] : [sa.lon + 14, Math.max(-35, Math.min(42, sa.lat * 0.72))], ra * 0.95, ra > 1 ? 1 : 0);
}
function ka(oa, pa) {
if (!x[oa]) return; L = oa; M = -1; X = -1;
[].forEach.call(H.children, function (ra) { var sa = ra.getAttribute("data-bm-modo") === oa; ra.setAttribute("aria-selected", sa ? "true" : "false"); ra.tabIndex = sa ? 0 : -1; });
var qa = $();
I.innerHTML = qa.lista.map(function (ra, sa) { return '<li><button type="button" class="bm-item" data-bm-item="' + sa + '" aria-pressed="false"><i style="background:' + o(ra.desde, qa.cortes) + '"></i><span>' + r(ra.nome) + "</span><b>" + (ra.desde || "—") + "</b></button></li>"; }).join("");
J.innerHTML = "<p>" + r(qa.nota) + "</p>" + p(qa.cortes).map(function (ra) { return '<span><i style="background:' + ra.cor + '"></i>' + ra.texto + "</span>"; }).join("") + (qa.lista.some(function (ra) { return !ra.desde; }) ? '<span><i style="background:' + d + '"></i>sem prazo</span>' : "");
I.scrollTop = 0; if (!pa) ja(0);
}
function la() { clearTimeout(V); if (!U || !T) return; V = setTimeout(function () { if (U && T && !document.hidden) ja((M + 1) % $().lista.length); la(); }, 6500); }
function ma() { U = false; clearTimeout(V); }
H.addEventListener("click", function (oa) { var pa = oa.target.closest ? oa.target.closest("[data-bm-modo]") : null; if (pa) { ma(); ka(pa.getAttribute("data-bm-modo")); } });
H.addEventListener("keydown", function (oa) { var pa = oa.key === "ArrowRight" ? 1 : (oa.key === "ArrowLeft" ? -1 : 0); if (!pa) return; oa.preventDefault(); var qa = [].slice.call(H.children), ra = 0; qa.forEach(function (sa, ta) { if (sa.getAttribute("aria-selected") === "true") ra = ta; }); ra = (ra + pa + qa.length) % qa.length; ma(); ka(qa[ra].getAttribute("data-bm-modo")); qa[ra].focus(); });
I.addEventListener("click", function (oa) { var pa = oa.target.closest ? oa.target.closest("[data-bm-item]") : null; if (pa) { ma(); ja(+pa.getAttribute("data-bm-item"), true); } });
K.addEventListener("click", function (oa) { var pa = oa.target.closest ? oa.target.closest("[data-bm-zoom]") : null; if (!pa) return; ma(); var qa = Math.max(0.7, Math.min(5, (P ? P.z1 : O) * (pa.getAttribute("data-bm-zoom") === "1" ? 1.35 : 1 / 1.35))); ha(P ? P.para : N, qa, L === "mundo" ? 0 : 1); });
function na(oa) {
var pa = E.getBoundingClientRect(), qa = oa.clientX - pa.left, ra = oa.clientY - pa.top, sa = $().lista, ta = aa(), ua, va, wa = -1, xa = 15, ya, za;
for (ya = 0; ya < sa.length; ya++) if (sa[ya]._t) { za = Math.hypot(sa[ya]._t[0] - qa, sa[ya]._t[1] - ra); if (za < xa) { xa = za; wa = ya; } }
if (wa >= 0 || L === "cidades") return wa;
ua = f(N[0], N[1]); va = h(ua, (qa - ta.cx) / ta.R, (ra - ta.cy) / ta.R); if (!va) return -1;
if (L === "mundo") w.paises.forEach(function (Aa) { if (wa < 0 && Aa.r.some(function (Ba) { return l(Ba, 10, va[0], va[1]); })) sa.forEach(function (Ba, Ca) { if (Ba.id === Aa.id) wa = Ca; }); });
else w.estados.forEach(function (Aa) { if (wa < 0 && Aa.r.some(function (Ba) { return l(Ba, 100, va[0], va[1]); })) sa.forEach(function (Ba, Ca) { if (Ba.uf === Aa.uf) wa = Ca; }); });
return wa;
}
E.addEventListener("pointerdown", function (oa) { if (oa.button) return; var pa = aa(), qa = E.getBoundingClientRect(); if (Math.hypot(oa.clientX - qa.left - pa.cx, oa.clientY - qa.top - pa.cy) > pa.R * 1.05) return; W = { x: oa.clientX, y: oa.clientY, o: N.slice(), andou: false, id: oa.pointerId }; P = null; try { E.setPointerCapture(oa.pointerId); } catch (ra) {} });
E.addEventListener("pointermove", function (oa) {
if (!W) { var pa = na(oa); if (pa !== X) { X = pa; ga(); } E.style.cursor = pa >= 0 ? "pointer" : "grab"; return; }
var qa = oa.clientX - W.x, ra = oa.clientY - W.y, sa = 57.3 / aa().R; if (Math.abs(qa) + Math.abs(ra) > 4) { W.andou = true; ma(); }
if (W.andou) { E.style.cursor = "grabbing"; N = [W.o[0] - qa * sa, Math.max(-80, Math.min(80, W.o[1] + ra * sa))]; ga(); }
});
E.addEventListener("pointerup", function (oa) { var pa = W, qa; W = null; if (!pa) return; if (!pa.andou && (qa = na(oa)) >= 0) { ma(); ja(qa); } else ga(); });
E.addEventListener("pointercancel", function () { W = null; });
E.addEventListener("pointerleave", function () { if (X >= 0) { X = -1; ga(); } });
if (a.IntersectionObserver) new a.IntersectionObserver(function (oa) { var pa = oa[oa.length - 1].isIntersecting; if (pa === T) return; T = pa; if (pa) { ga(); la(); } else clearTimeout(V); }, { threshold: 0.12 }).observe(u); else T = true;
if (a.ResizeObserver) { try { new a.ResizeObserver(function () { ga(); }).observe(E); } catch (oa) {} }
document.addEventListener("visibilitychange", function () { if (!document.hidden && T) ga(); });
ka("mundo");
return { ir: ja, modo: ka, parar: ma, estado: function () { return { modo: L, sel: M, olho: N.slice(), zoom: O, tour: U, puxa: R, anda: !!Q, aVista: T }; } };
}
var t = { CORES: c, vetor: e, eixos: f, projetar: g, desprojetar: h, meioCaminho: i, dentro: l, ordenar: m, faixa: n, cor: o, legenda: p, globo: s };
a.BimMundo = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
