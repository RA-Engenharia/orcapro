/*RA:88efa396ed676688139391e8a9a986ed:88db81933abc692bac067427abc78e4e*/
(function (a) {
"use strict";
function b() { return a.Unidades || (typeof require === "function" ? require("./unidades.js") : null); }
var c = 'data-un-processado="1"';
var d = {
"kN": { g: "forca", f: 1 }, "N": { g: "forca", f: 0.001 },
"kN·m": { g: "momento", f: 1 }, "kN.m": { g: "momento", f: 1, u: "kN·m" }, "kN·cm": { g: "momento", f: 0.01, tec: ["kgf·cm", "tf·cm"] },
"N·m": { g: "momento", f: 0.001 }, "N·mm": { g: "momento", f: 1e-6, tec: ["kgf·cm", "kgf·cm"] },
"kN/m": { g: "linear", f: 1 }, "N/mm": { g: "linear", f: 1, tec: ["kgf/mm", "kgf/mm"] }, "N/m": { g: "linear", f: 0.001 },
"kN/m²": { g: "superficie", f: 1 }, "kN/m2": { g: "superficie", f: 1, u: "kN/m²" }, "kPa": { g: "superficie", f: 1 }, "N/m²": { g: "superficie", f: 0.001 }, "Pa": { g: "superficie", f: 0.001 },
"kN/cm²": { g: "tensao", f: 10 }, "MPa": { g: "tensao", f: 1 }, "N/mm²": { g: "tensao", f: 1 }, "GPa": { g: "tensao", f: 1000 },
"kN/m³": { g: "peso", f: 1 }, "kN·m/m": { g: "momentoLinear", f: 1 }
};
var e = Object.keys(d).sort(function (L, M) { return M.length - L.length; });
function f(L) { return L.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); }
var g = "[+\\-−]?(?:\\d{1,3}(?:\\.\\d{3})+|\\d+)(?:,\\d+)?";
var h = "(?:\\s|&nbsp;|&#160;|\\u00a0|\\u202f)*";
var i = "(" + e.map(f).join("|") + ")";
var j = "(?![A-Za-zÀ-ÿ0-9²³·/_µ])";
var k = new RegExp("(^|[^\\wÀ-ÿ.,\\-−/·])(" + g + ")" + h + i + j, "g");
var l = new RegExp("(^|[^\\wÀ-ÿ.,\\-−/·])(" + g + ")(?![\\d.,]*\\d)", "g");
var m = new RegExp("^\\s*" + g + "(?:\\s*(?:;|/|–|—| a | e )\\s*" + g + ")*\\s*$");
var n = /(Unidades:|[Vv]alores em)\s+((?:kN(?:·m|\/m²|\/m)?|MPa|kPa|m)(?:(?:,\s*|\s+e\s+)(?:kN(?:·m|\/m²|\/m)?|MPa|kPa|m))*(?:\s*\(tensões em MPa\))?)(?![\wÀ-ÿ·\/²])/g;
var o = new RegExp("^\\s*(" + g + ")\\s+\\(");
var p = new RegExp("\\(\\s*" + i + "\\s*\\)");
var q = /\(([^()]{1,24})\)/g;
var r = /raz[aã]o|η|coef|fator|γ|ψ|%|n\.?\s*º|quant|índice|λ|χ|aproveit|esbelt|perfil|barra|caso|comb|ação|descri|norma|item|tipo|nó|apoio/i;
var s = /^(tr|li|p|div|h[1-6]|caption|table|thead|tbody|tfoot|section|ul|ol|dl|dd|dt|blockquote|figure|figcaption|header|footer|article|aside|main|body|details|summary)$/;
var t = /^(td|th)$/;
var u = /^(script|style|head|title|svg|textarea|code|pre|math|template|noscript)$/;
function v(L) { var M = b(); return M.lerNumero(String(L).replace(/−/g, "-")); }
function w(L, M, N) { var O = b(); return O.numeroBR(L, O.casasAuto(M, L), { menos: (N && N.menos) || "−" }); }
function x(L) { return String(L).replace(/&(?!(?:[a-z]+|#\d+);)/gi, "&amp;").replace(/</g, "&lt;"); }
function y(L, M, N) {
var O = b(), P = O.GRANDEZAS[M]; if (!L[1] || L[0] === L[1]) return L[0];
return Math.abs(O.converter(N, M, P.interna, L[0])) >= 999.995 ? L[1] : L[0];
}
function z(L) { var M = b(); return L.tec || M.GRANDEZAS[L.g].tecnicas; }
function A(L, M, N) { var O = b(); return O.converter(L, M, O.GRANDEZAS[M].interna, N); }
function B(L) {
var M = /<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|<![^>]*>|[^<]+|</g, N = [], O;
while ((O = M.exec(L))) {
var P = O[0], Q = { s: P };
if (P.charAt(0) === "<" && P.length > 1 && P !== "<") {
if (P.slice(0, 4) === "<!--" || P.charAt(1) === "!") Q.tipo = "outro";
else { var R = /^<(\/?)([a-zA-Z][\w-]*)/.exec(P); Q.tipo = "tag"; Q.fecha = !!R[1]; Q.nome = R[2].toLowerCase(); Q.auto = /\/>$/.test(P); }
} else Q.tipo = "txt";
N.push(Q);
}
return N;
}
function C(L, M) { var N = new RegExp("\\s" + M + "\\s*=\\s*(\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i").exec(L); return N ? (N[2] != null ? N[2] : N[3] != null ? N[3] : N[4]) : null; }
function D(L) { return L.replace(/&nbsp;|&#160;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&"); }
function E(L, M) {
M = M || {}; L = String(L == null ? "" : L);
var N = b(); if (!N) return { html: L, convertidos: 0, motivo: "js/unidades.js não carregou" };
if (L.indexOf(c) >= 0) return { html: L, convertidos: 0, ja: true };
var O = B(L);
var P = 0, Q = null, R = 0, S = "", T = [], U = [], V = null;
var W = {};
var X = [];
var Y = 0, Z = 0;
function _(kb, lb) { var mb = Math.abs(lb); if (!(kb in W) || mb > W[kb]) W[kb] = mb; }
function $() { return U.length ? U[U.length - 1] : null; }
function aa(kb, lb) { if (!kb.cols[lb]) kb.cols[lb] = { cab: null, uni: null, herda: true, max: 0, n: 0, cabTok: [] }; return kb.cols[lb]; }
for (var ba = 0; ba < O.length; ba++) {
var ca = O[ba];
if (ca.tipo === "tag") {
if (Q) { if (ca.fecha && ca.nome === Q) Q = null; continue; }
if (u.test(ca.nome) && !ca.auto) {
if (ca.nome === "svg" || ca.nome === "math") { if (ca.fecha) P = Math.max(0, P - 1); else P++; }
else if (!ca.fecha) { Q = ca.nome; }
continue;
}
if (P) continue;
if (s.test(ca.nome) || ca.nome === "br") { R++; S = ""; }
if (t.test(ca.nome)) S = "";
var da = $();
if (ca.nome === "table") {
if (!ca.fecha) U.push({ cols: [], cap: null, capTok: [], emCap: false, emHead: false, temHead: false, linha: -1, col: 0, linhaTh: true, linhaCelulas: [], idx: T.length });
else if (da) { T.push(U.pop()); }
continue;
}
if (!da) continue;
if (ca.nome === "caption") { da.emCap = !ca.fecha; if (ca.fecha) { var ea = p.exec(da.capTexto || ""); if (ea) da.cap = { uni: ea[1], d: d[ea[1]], max: 0, n: 0 }; } continue; }
if (ca.nome === "thead") { da.emHead = !ca.fecha; if (!ca.fecha) da.temHead = true; continue; }
if (ca.nome === "tr") {
if (!ca.fecha) { da.linha++; da.col = 0; da.linhaTh = true; da.linhaCelulas = []; }
else {
var fa = da.emHead || (!da.temHead && da.linha === 0 && da.linhaTh && da.linhaCelulas.length);
da.linhaCelulas.forEach(function (kb) { kb.cab = !!fa; });
if (fa) da.linhaCelulas.forEach(function (kb) {
var lb = kb.texto, mb = p.exec(lb), nb;
for (var ob = 0; ob < kb.span; ob++) {
nb = aa(da, kb.col + ob);
if (mb) { nb.uni = mb[1]; nb.d = d[mb[1]]; nb.cabTok = kb.toks; nb.herda = false; }
else {
var pb = false, qb; q.lastIndex = 0;
while ((qb = q.exec(lb))) { if (/[a-zA-Z%°²³]/.test(qb[1])) pb = true; }
if (pb || r.test(lb)) nb.herda = false;
}
}
});
}
continue;
}
if (t.test(ca.nome)) {
if (!ca.fecha) {
if (ca.nome === "td") da.linhaTh = false;
var ga = Math.max(1, parseInt(C(ca.s, "colspan"), 10) || 1);
V = { col: da.col, span: ga, texto: "", toks: [], tb: da, num: [] };
da.col += ga; da.linhaCelulas.push(V);
} else V = null;
continue;
}
continue;
}
if (ca.tipo !== "txt" || P || Q) continue;
var ha = ca.s, ia = $();
if (ia && ia.emCap) ia.capTexto = (ia.capTexto || "") + D(ha);
if (ia && ia.emCap) ia.capTok.push(ba);
if (V) { V.texto += D(ha); V.toks.push(ba); }
var ja = [], ka, la = 0;
k.lastIndex = 0;
while ((ka = k.exec(ha))) {
var ma = ka.index + ka[1].length, na = ka[2], oa = ka[3], pa = d[oa], qa = ka.index + ka[0].length;
var ra = v(na); if (!isFinite(ra)) continue;
var sa = ra * pa.f, ta = z(pa), ua = R + "|" + pa.g + "|" + ta[0];
var va = D(S + ha.slice(0, ma)), wa = false;
if (/=\s*$/.test(va)) {
var xa = va.replace(/=\s*$/, ""), ya = Math.max(xa.lastIndexOf("="), xa.lastIndexOf(";"), xa.lastIndexOf(":"));
xa = xa.slice(ya + 1);
if (/\d\s*[×x·*\/+−\-]\s*\(?\s*\d/.test(xa) && !new RegExp(g + h + i + j).test(xa)) wa = true;
}
var za = [];
var Aa = ha.slice(la, ma), Ba = "[A-Za-zΣΔ][A-Za-z0-9_,.À-ÿ]{0,14}";
var Ca = new RegExp("((?:" + Ba + "\\s*=\\s*" + g + "\\s*;\\s*)+)(" + Ba + "\\s*=\\s*)$");
var Da = new RegExp("(?:^|\\s)((?:" + g + "\\s*;\\s*){2,})$");
var Ea = Ca.exec(Aa), Fa = Ea || Da.exec(Aa);
if (Ea) { var Ga = Ea[2].charAt(0), Ha = Ea[1].match(new RegExp(Ba + "(?=\\s*=)", "g")) || []; if (Ha.some(function (kb) { return kb.charAt(0) !== Ga; })) Fa = null; }
if (Fa) {
var Ia = la + Fa.index + Fa[0].indexOf(Fa[1]), Ja = Fa[1], Ka;
var La = Ea ? new RegExp("=\\s*(" + g + ")", "g") : new RegExp("(" + g + ")", "g");
while ((Ka = La.exec(Ja))) {
var Ma = Ia + Ka.index + Ka[0].indexOf(Ka[1]), Na = v(Ka[1]);
if (isFinite(Na)) { za.push({ ini: Ma, fim: Ma + Ka[1].length, num: Ka[1], vi: Na * pa.f }); _(ua, Na * pa.f); }
}
}
_(ua, sa);
za.forEach(function (kb) { ja.push({ tipo: "num", ini: kb.ini, fim: kb.fim, orig: kb.num, vi: kb.vi, g: pa.g, chave: ua, tecs: ta }); });
ja.push({ tipo: wa ? "manter" : "q", ini: ma, fim: qa, orig: ha.slice(ma, qa), vi: sa, g: pa.g, chave: ua, tecs: ta });
if (wa) Z++;
la = qa;
}
if (!ja.length && V && !V.toks.slice(0, -1).some(function (kb) { return /\S/.test(O[kb].s); })) {
var Oa = [], Pa, Qa = m.test(D(ha)), Ra = !Qa ? o.exec(ha) : null;
if (Qa) { l.lastIndex = 0; while ((Pa = l.exec(ha))) { var Sa = Pa.index + Pa[1].length, Ta = v(Pa[2]); if (isFinite(Ta)) Oa.push({ ini: Sa, fim: Sa + Pa[2].length, num: Pa[2], v: Ta }); } }
else if (Ra) { var Ua = Ra[0].indexOf(Ra[1]), Va = v(Ra[1]); if (isFinite(Va)) Oa.push({ ini: Ua, fim: Ua + Ra[1].length, num: Ra[1], v: Va }); }
if (Oa.length) ja.push({ tipo: "cel", celula: V, nums: Oa });
}
n.lastIndex = 0; var Wa;
while ((Wa = n.exec(ha))) {
var Xa = Wa.index + Wa[0].length - Wa[2].length, Ya = Xa + Wa[2].length;
if (!ja.some(function (kb) { return kb.ini != null && kb.ini < Ya && kb.fim > Xa; })) ja.push({ tipo: "frase", ini: Xa, fim: Ya, orig: Wa[2] });
}
if (ja.length) X[ba] = ja;
S += ha;
if (S.length > 400) S = S.slice(-400);
}
while (U.length) T.push(U.pop());
var Za = {}, _a = 0;
X.forEach(function (kb, lb) {
if (!kb) return;
kb.forEach(function (mb) {
if (mb.tipo !== "cel") return;
var nb = mb.celula, ob = nb.tb; if (nb.cab) return;
var pb = ob.cols[nb.col], qb = null;
if (pb && pb.d) qb = pb;
else if (ob.cap && ob.cap.d && (!pb || pb.herda) && nb.span === 1) qb = ob.cap;
if (!qb) return;
mb.alvo = qb;
mb.nums.forEach(function (rb) { var sb = rb.v * qb.d.f; rb.vi = sb; if (Math.abs(sb) > qb.max) qb.max = Math.abs(sb); });
qb.n++;
});
});
T.forEach(function (kb) {
var lb = kb.cols.filter(Boolean).concat(kb.cap ? [kb.cap] : []);
lb.forEach(function (mb) { if (mb.d && mb.n) { mb.tecU = y(z(mb.d), mb.d.g, mb.max); _a++; } });
kb.cols.forEach(function (mb) { if (mb && mb.d && mb.n && mb.cabTok) mb.cabTok.forEach(function (nb) { Za[nb] = (Za[nb] || []).concat([mb]); }); });
if (kb.cap && kb.cap.d && kb.cap.n) kb.capTok.forEach(function (mb) { Za[mb] = (Za[mb] || []).concat([kb.cap]); });
});
var $a = [];
function ab(kb, lb) { Y++; return '<span class="un-si">' + kb + '</span><span class="un-tc">' + lb + "</span>"; }
for (var bb = 0; bb < O.length; bb++) {
var cb = O[bb], db = X[bb], eb = Za[bb];
if (!db && !eb) { $a.push(cb.s); continue; }
var fb = cb.s, gb = [], hb = 0;
var ib = [];
(db || []).forEach(function (kb) {
if (kb.tipo === "frase") { ib.push({ ini: kb.ini, fim: kb.fim, html: ab(kb.orig, kb.orig + " (nesta leitura, convertidos para kgf e tf)") }); return; }
if (kb.tipo === "cel") { if (!kb.alvo || !kb.alvo.tecU) return; kb.nums.forEach(function (ob) { ib.push({ ini: ob.ini, fim: ob.fim, html: ab(ob.num, x(w(A(ob.vi, kb.alvo.d.g, kb.alvo.tecU), kb.alvo.tecU))) }); }); return; }
var lb = y(kb.tecs, kb.g, W[kb.chave] || Math.abs(kb.vi)), mb = A(kb.vi, kb.g, lb), nb = w(mb, lb);
if (kb.tipo === "num") ib.push({ ini: kb.ini, fim: kb.fim, html: ab(kb.orig, x(nb)) });
else if (kb.tipo === "manter") ib.push({ ini: kb.ini, fim: kb.fim, html: ab(kb.orig, kb.orig + " (" + x(nb + " " + lb) + ")") });
else ib.push({ ini: kb.ini, fim: kb.fim, html: ab(kb.orig, x(nb + " " + lb)) });
});
if (eb) eb.forEach(function (kb) {
p.lastIndex = 0; var lb = new RegExp("\\(\\s*" + f(kb.uni) + "\\s*\\)").exec(fb);
if (lb && !ib.some(function (nb) { return nb.ini < lb.index + lb[0].length && nb.fim > lb.index; })) {
var mb = lb.index + lb[0].indexOf(kb.uni);
ib.push({ ini: mb, fim: mb + kb.uni.length, html: ab(kb.uni, x(kb.tecU)) });
}
});
ib.sort(function (kb, lb) { return kb.ini - lb.ini; });
ib.forEach(function (kb) { if (kb.ini < hb) return; gb.push(fb.slice(hb, kb.ini)); gb.push(kb.html); hb = kb.fim; });
gb.push(fb.slice(hb));
$a.push(gb.join(""));
}
var jb = $a.join("");
return { html: I(jb, M), convertidos: Y, mantidos: Z, tabelas: T.length, colunas: _a };
}
var F = "html .un-tc{display:none!important}html.un-tec .un-si{display:none!important}html.un-tec .un-tc{display:inline!important}" +
".un-aba{position:sticky;top:0;z-index:60;display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 10px;padding:7px 10px;background:#f3f6f9;border:1px solid #c9d3dd;border-radius:0 0 8px 8px;font:12.5px/1.3 system-ui,'Segoe UI',Arial,sans-serif;color:#1d2733}" +
".un-aba b{font-weight:600;margin-right:2px}.un-aba button{font:inherit;padding:5px 12px;min-height:30px;border:1px solid #9fb0c0;background:#fff;color:#1d2733;border-radius:6px;cursor:pointer}" +
".un-aba button[aria-selected=true]{background:#1f4f78;border-color:#1f4f78;color:#fff}.un-aba button:focus-visible{outline:2px solid #0d6ebd;outline-offset:2px}" +
".un-aba .un-dica{color:#4a5866;font-size:11.5px;flex:1 1 260px}" +
".un-capa{margin-top:10px;font-size:9.5pt;color:#33414f;border-left:3px solid #1f4f78;padding:4px 8px;background:#f7f9fb}" +
"@media print{.un-aba{display:none!important}}";
function G(L) {
return '<p class="un-capa" data-un="capa"><b>Unidades deste documento:</b> <span class="un-si">Sistema Internacional — kN, kN·m, kN/m, kN/m² e MPa (as do cálculo).</span>' +
'<span class="un-tc">técnicas — kgf e tf (kgf·m, tf·m, kgf/m, kgf/m², kgf/cm²), convertidas dos valores do cálculo, que foi feito em SI. ' + L.NOTA_BASE.replace(/^Conversão/, "Conversão") + " As figuras e diagramas ficam em kN.</span></p>";
}
var H = "(function(){var K='orcapro:memorial:unidades',d=document,h=d.documentElement;" +
"function por(m){h.className=h.className.replace(/\\s*\\bun-tec\\b/g,'')+(m==='tec'?' un-tec':'');var b=d.querySelectorAll('[data-un-modo]');for(var i=0;i<b.length;i++)b[i].setAttribute('aria-selected',b[i].getAttribute('data-un-modo')===m?'true':'false');try{localStorage.setItem(K,m)}catch(e){}}" +
"var m0=/\\bun-tec\\b/.test(h.className)?'tec':'si';try{m0=localStorage.getItem(K)||m0}catch(e){}try{var q=/[?&]unidades=(tec|si)/.exec(location.search);if(q)m0=q[1]}catch(e){}" +
"d.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-un-modo]');if(b){ev.preventDefault();por(b.getAttribute('data-un-modo'))}});" +
"d.addEventListener('keydown',function(ev){var b=ev.target.closest&&ev.target.closest('[data-un-modo]');if(b&&(ev.key==='ArrowLeft'||ev.key==='ArrowRight')){var o=b.getAttribute('data-un-modo')==='si'?'tec':'si';por(o);var n=d.querySelector('[data-un-modo='+o+']');if(n)n.focus()}});" +
"window.OrcaUnidades={modo:por,atual:function(){return /\\bun-tec\\b/.test(h.className)?'tec':'si'}};por(m0==='tec'?'tec':'si')})();";
function I(L, M) {
var N = b(), O = M.modo === "tec" ? "tec" : "si";
var P = '<div class="un-aba" role="tablist" aria-label="Unidades do memorial" ' + c + '><b>Unidades:</b>' +
'<button type="button" role="tab" data-un-modo="si" aria-selected="' + (O === "si") + '">SI (kN)</button>' +
'<button type="button" role="tab" data-un-modo="tec" aria-selected="' + (O === "tec") + '">Técnica (kgf / tf)</button>' +
'<span class="un-dica">A técnica mostra força, momento, carga e tensão em quilograma-força e tonelada-força (g = 9,80665 m/s²); o cálculo é o mesmo, em SI. A impressão sai na unidade escolhida.</span></div>';
var Q = '<style id="un-css">' + F + "</style>", R = "<script>" + H + "</script>";
var S = L;
if (O === "tec") S = /<html\b[^>]*>/i.test(S) ? S.replace(/<html\b([^>]*)>/i, function (Z, _) { return /class=/.test(_) ? Z.replace(/class=(["'])/, "class=$1un-tec ") : "<html" + _ + ' class="un-tec">'; }) : S;
if (/<\/head>/i.test(S)) S = S.replace(/<\/head>/i, Q + "</head>"); else S = Q + S;
if (/<body\b[^>]*>/i.test(S)) S = S.replace(/<body\b[^>]*>/i, function (Z) { return Z + P; }); else S = P + S;
var T = S.search(/<section\b[^>]*class=["'][^"']*\bcapa\b/i), U = G(N), V = false;
if (T >= 0) { var W = S.indexOf("</section>", T); if (W > 0) { S = S.slice(0, W) + U + S.slice(W); V = true; } }
if (!V) { var X = S.search(/<\/h1>/i); if (X >= 0) { S = S.slice(0, X + 5) + U + S.slice(X + 5); V = true; } }
if (!V) { var Y = S.indexOf("</div>", S.indexOf(c)); S = S.slice(0, Y + 6) + U + S.slice(Y + 6); }
if (/<\/body>/i.test(S)) S = S.replace(/<\/body>(?![\s\S]*<\/body>)/i, R + "</body>"); else S += R;
return S;
}
function J(L, M) {
try { var N = E(L, M); return N && typeof N.html === "string" && N.html ? N.html : L; }
catch (O) { try { if (a.console) console.error("[unidades] memorial sem a aba de unidades:", O && O.message); } catch (P) {} return L; }
}
var K = { processar: E, preparar: J, SI: d, CSS: F, MARCA: c, _tokenizar: B };
a.UnidadesMemorial = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
