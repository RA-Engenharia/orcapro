/*RA:f7239adbd1d1abad6c0d806f4f8ba3bd:9aa3d1c5e40ff2a61cef7e470ede5c3a*/
(function (a) {
"use strict";
function b(l) { return String(l == null ? "" : l).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function c(l) { return Array.isArray(l) ? l : []; }
function d(l, m) { return Number(l).toFixed(m == null ? 2 : m).replace(".", ","); }
function e(l) { var m = String(l == null ? "" : l).trim().replace(/\s/g, ""); if (!m) return null; if (m.indexOf(",") >= 0) m = m.replace(/\./g, "").replace(",", "."); var n = Number(m); return isFinite(n) ? n : NaN; }
var f = { atende: "#1f7a3a", isenta: "#7b8794", naoatende: "#c0392b", semensaio: "#c77700", semtempo: "#7b8794" };
var g = { residencial: "A", escritorio: "D", loja: "C", deposito: "J2" };
function h(l, m) {
var n = { papel: {}, estado: l.estado || "MG", divisao: l.divisao || g[m] || "A", subsolo: l.subsolo || "", nSub: l.nSub || 1, garagem: Array.isArray(l.garagem) ? l.garagem : [] }, o = [], p, q = { altura: [0, 400, "Altura da edificação"], area: [1, 1000000, "Área total construída"], digitado: [15, 360, "Tempo exigido"] };
for (p in q) { var r = e(l[p]); if (r == null) { n[p] = null; continue; } if (isNaN(r) || r < q[p][0] || r > q[p][1]) { o.push(q[p][2] + ": use de " + q[p][0] + " a " + q[p][1] + "."); n[p] = null; } else n[p] = r; }
for (p in l.papel || {}) n.papel[p] = l.papel[p]; var s = a.AlvFogo.ESTADOS[n.estado]; if (s && !s.linhas.some(function (t) { return t[0] === n.divisao; })) n.divisao = n.estado === "GO" && n.divisao === "GA" ? "G" : ""; n.erros = o; return n;
}
function i(l, m, n, o, p) { var q = h(o || {}, p), r = a.AlvFogo.avaliar(l, m, n, q); r.nomesPav = c(m && m.pavimentos).map(function (s) { return s.nome; }); if (q.erros.length) { r.ok = false; r.falta = q.erros.join(" "); } return r; }
function j(l, m, n, o) {
var p = [], q = {}, r = {}; m.linhas.forEach(function (E) { q[E.id] = E; }); c(o).forEach(function (E) { r[E.id] = E; });
c(l.paredes).forEach(function (E) { if (E.pav === n) p.push({ a: E.a, b: E.b, t: E.t, l: q[E.id] }); });
m.linhas.forEach(function (E) { if (E.estrutural || E.pav !== n || !r[E.id]) return; var F = r[E.id], G = Number(F.rotY) || 0, H = F.comprimento / 2, I = Math.cos(G) * H, J = -Math.sin(G) * H; p.push({ a: { x: F.cx - I, z: F.cz - J }, b: { x: F.cx + I, z: F.cz + J }, t: F.espessura, l: E }); });
if (!p.length) return ""; var s = 1e9, t = -1e9, u = 1e9, v = -1e9; p.forEach(function (E) { [E.a, E.b].forEach(function (F) { s = Math.min(s, F.x); t = Math.max(t, F.x); u = Math.min(u, F.z); v = Math.max(v, F.z); }); });
var w = 760, x = 34, y = Math.min((w - 2 * x) / Math.max(0.5, t - s), (400 - 2 * x) / Math.max(0.5, v - u)), z = Math.round((v - u) * y + 2 * x), A = (w - (t - s) * y) / 2; function B(E) { return (A + (E - s) * y).toFixed(1); } function C(E) { return (x + (E - u) * y).toFixed(1); }
var D = p.map(function (E) { return '<line x1="' + B(E.a.x) + '" y1="' + C(E.a.z) + '" x2="' + B(E.b.x) + '" y2="' + C(E.b.z) + '" stroke="' + f[E.l.situacao] + '" stroke-width="' + Math.max(6, E.t * y).toFixed(1) + '"><title>' + b(E.l.nome + ": " + a.AlvFogo.SITUACAO[E.l.situacao]) + "</title></line>"; });
p.forEach(function (E) { D.push('<text x="' + B((E.a.x + E.b.x) / 2) + '" y="' + C((E.a.z + E.b.z) / 2) + '" dy="4" font-size="12" font-weight="700" text-anchor="middle" fill="#14233B" stroke="#fff" stroke-width="3.5" paint-order="stroke">' + b(E.l.nome) + (E.l.trf ? ": " + E.l.trf + " min" : "") + "</text>"); });
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + z + '" width="100%" role="img" aria-label="Planta com a resistência ao fogo de cada parede" font-family="Arial,Helvetica,sans-serif"><rect width="' + w + '" height="' + z + '" fill="#fff"/>' + D.join("") + "</svg>";
}
var k = {
CSS: ".afg-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px 14px;margin:0 0 12px}.afg-f label{display:grid;gap:3px;align-content:end;font-size:12.5px}.afg-f .inp{width:100%;min-width:0}.afg-g{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;margin:0 0 12px;font-size:12.5px}.afg-g label{display:inline-flex;gap:5px;align-items:center}.afg-l{display:flex;flex-wrap:wrap;gap:4px 16px;margin:6px 0 12px;font-size:12.5px}.afg-l i{display:inline-block;width:12px;height:12px;border-radius:2px;margin-right:6px;vertical-align:-1px}.afg-d{border:1px solid var(--borda,#ccd);border-radius:8px;overflow:hidden;background:#fff}.afg-t select.inp{min-width:150px;font-size:12px;padding:3px 6px}.afg-s{font-weight:600}",
calcular: i, campos: h, planta: j,
resultado: function (l, m, n, o, p) { return o && o.usado && a.AlvFogo ? i(l, m, n, o, p) : null; },
_pav: 0,
montar: function (l, m) {
var n = this, o = a.AlvFogo, p = m.f || {}, q, r; if (!l || !o) return; if (!p.usado) { p.usado = true; m.gravar(p); } if (!p.papel) p.papel = {};
function s(u) {
var v = h(p, m.uso), w = c(m.r.pavimentos), x = o.ESTADOS[v.estado], y = c(m.caixas()); r = i(m.E, m.r, y, p, m.uso); n._R = r; if (n._pav >= w.length) n._pav = 0;
function z(G, H, I, J) { return "<label><span>" + H + '</span><select class="inp" data-afg-c="' + G + '">' + I.map(function (K) { return '<option value="' + b(K[0]) + '"' + (String(K[0]) === String(J) ? " selected" : "") + ">" + b(K[1]) + "</option>"; }).join("") + "</select></label>"; }
function A(G, H, I) { return "<label><span>" + H + '</span><input class="inp" inputmode="decimal" data-afg-c="' + G + '" value="' + b(p[G] == null ? "" : p[G]) + '" placeholder="' + b(I) + '"></label>'; }
q = '<div class="afg-f">' + z("estado", "Tabela dos Bombeiros", Object.keys(o.ESTADOS).map(function (G) { return [G, o.ESTADOS[G].nome]; }).concat([["OUTRO", "Outro estado: digitar o tempo"]]), v.estado);
if (x) q += z("divisao", "Uso da edificação", (v.divisao ? [] : [["", "Escolha o uso"]]).concat(x.linhas.map(function (G) { return [G[0], G[1]]; })), v.divisao) + A("altura", v.estado === "MG" ? "Altura, da saída ao piso do último pavimento (m)" : "Altura, do piso mais baixo ao último (m)", d(o.alturaDe(m.E))) + A("area", "Área total construída (m²)", "para ver a isenção") + z("subsolo", "Subsolo no modelo", [["", "Não tem"], ["raso", "Até 10 m de profundidade"], ["fundo", "Mais de 10 m de profundidade"]], v.subsolo) + (v.subsolo ? z("nSub", "Pavimentos no subsolo", w.map(function (G, H) { return [H + 1, H + 1]; }), v.nSub) : ""); else q += A("digitado", "Tempo exigido (min)", "ex.: 60");
q += "</div>";
if (x) q += '<div class="afg-g" role="group" aria-label="Pavimentos com garagem"><span>Garagem em:</span>' + w.map(function (G, H) { return [String(H), G.nome]; }).concat([["fora", "pavimento fora do modelo"]]).map(function (G) { return '<label><input type="checkbox" data-afg-g="' + G[0] + '"' + (v.garagem.indexOf(G[0]) >= 0 ? " checked" : "") + "> " + b(G[1]) + "</label>"; }).join("") + "</div>";
if (r.falta) { l.innerHTML = q + '<div class="st av" data-afg="situacao"><b>' + b(r.falta) + "</b></div>"; t(u); return; }
var B = r.conta, C = r.exigencias.comum; q += '<div class="st' + (r.ok ? "" : B.naoatende || B.semensaio ? " ruim" : " av") + '" data-afg="situacao"><b>' + (C.consultar ? "" : C.isento ? "Paredes estruturais isentas. " : "Tempo exigido: " + r.trrf + " min. ") + (r.ok ? "Todas as paredes atendem." : [[B.naoatende, "não atende", "não atendem"], [B.semensaio, "sem ensaio", "sem ensaio"], [B.semtempo, "sem tempo definido", "sem tempo definido"]].filter(function (G) { return G[0]; }).map(function (G) { return G[0] + " " + (G[0] > 1 ? "paredes " + G[2] : "parede " + G[1]); }).join(", ") + ".") + "</b><div>" + b(C.texto) + " Fonte: " + b(r.fonte) + ".</div></div>";
var D = {}, E = []; r.linhas.forEach(function (G) { if (G.situacao !== "naoatende" && G.situacao !== "semensaio") return; o.solucoes(G, a.AlvTipos).forEach(function (H) { if (!D[H.id]) { D[H.id] = { t: H, l: [], fbk: {}, fm: 0 }; E.push(H.id); } D[H.id].l.push(G.id); if (H.fbk) { D[H.id].fbk[G.pav] = Math.max(D[H.id].fbk[G.pav] || 0, H.fbk); D[H.id].fm = Math.max(D[H.id].fm, H.fbk); } }); });
if (E.length) q += "<h4>Trocar pela parede resistente ao fogo</h4>" + '<div class="rs">' + E.map(function (G) { return '<button type="button" class="btn sm" data-afg-ac="trocar:' + b(G) + '">' + b((E.some(function (H) { return D[H].t.rotulo.split(" · ")[0] !== D[E[0]].t.rotulo.split(" · ")[0]; }) ? D[G].t.rotulo.split(" · ")[0] + ", " : "") + D[G].t.rotulo.split(" · ").slice(1).join(" · ")) + (D[G].fm ? ", com bloco de " + D[G].fm + " MPa" : "") + " (" + D[G].l.length + (D[G].l.length > 1 ? " paredes" : " parede") + ")</button>"; }).join("") + "</div>"; n._S = D;
var F = r.linhas.filter(function (G) { return (G.situacao === "naoatende" || G.situacao === "semensaio") && !o.solucoes(G, a.AlvTipos).length; }); if (F.length) q += '<p class="muted">Sem parede ensaiada que resolva: ' + b(F.slice(0, 12).map(function (G) { return G.nome; }).join(", ")) + (F.length > 12 ? " e mais " + (F.length - 12) : "") + ". Peça ao fabricante do bloco o relatório de ensaio com carga.</p>";
q += '<div class="mp-t"><b>' + b((w[n._pav] || {}).nome || "") + '</b><span class="mp-ss">' + (w.length > 1 ? '<label class="mp-s"><span>Pavimento</span><select class="inp" data-afg-v="pav">' + w.map(function (G, H) { return '<option value="' + H + '"' + (H === n._pav ? " selected" : "") + ">" + b(G.nome) + "</option>"; }).join("") + "</select></label>" : "") + '</span></div><div class="afg-d" data-afg="planta">' + j(m.E, r, n._pav, y) + '</div><div class="afg-l">' + [["atende", "Atende"], ["naoatende", "Não atende"], ["semensaio", "Sem ensaio com carga"], ["isenta", "Isenta"]].map(function (G) { return '<span><i style="background:' + f[G[0]] + '"></i>' + G[1] + "</span>"; }).join("") + "</div>";
q += '<h4>Paredes</h4><p class="muted" style="margin:-4px 0 6px">Diga o que cada parede faz no incêndio: escada e isolamento de risco pedem 120 min; entre apartamentos, 60 min. Parede de vedação: selecione no desenho e use o botão embaixo da lista.</p><div class="rol afg-t"><table class="tbl" data-afg="paredes"><thead><tr><th>Parede</th><th>Pavimento</th><th>Função no incêndio</th><th class="n">Carga (kN/m)</th><th class="n">Exigido</th><th class="n">Aguenta</th><th>Resultado</th></tr></thead><tbody>' +
r.linhas.map(function (G) { return '<tr data-afg-p="' + b(G.id) + '"><td><button type="button" class="btn sm" data-afg-ac="ver:' + b(G.id) + '" title="Mostra esta parede no 3D">' + b(G.nome) + "</button></td><td>" + b((w[G.pav] || {}).nome || "") + '</td><td><select class="inp" data-afg-papel="' + b(G.id) + '" aria-label="Função da parede ' + b(G.nome) + ' no incêndio">' + o.PAPEIS.map(function (H) { return '<option value="' + H[0] + '"' + (H[0] === G.papel ? " selected" : "") + ">" + b(!G.estrutural && H[0] === "comum" ? "Nenhuma: tirar da lista" : H[1]) + "</option>"; }).join("") + '</select></td><td class="n">' + (G.estrutural ? d(G.carga, 1) : "-") + '</td><td class="n">' + (G.situacao === "isenta" ? "isenta" : G.exigido == null ? "-" : G.exigido + " min") + '</td><td class="n">' + (G.trf ? G.trf + " min" : "-") + '</td><td><span class="afg-s" style="color:' + f[G.situacao] + '">' + b(o.SITUACAO[G.situacao]) + "</span>" + (G.motivo ? "<br>" + b(G.motivo) : "") + (G.situacao === "atende" && G.ensaio ? '<br><span class="muted">' + b(G.ensaio.rev + ". " + G.ensaio.fonte) + "</span>" : "") + "</td></tr>"; }).join("") + "</tbody></table></div>" +
'<div class="rs"><button type="button" class="btn sm" data-afg-ac="somar">Incluir as paredes selecionadas no desenho</button></div>';
q += '<h4>Conferir</h4><div class="st av"><ul>' + r.avisos.map(function (G) { return "<li>" + b(G) + "</li>"; }).join("") + "</ul></div>"; l.innerHTML = q; t(u);
}
function t(u) { if (!u) return; var v = l.querySelector(u); if (v) v.focus({ preventScroll: true }); }
l.onchange = function (u) {
var v = u.target, w; if (!v || !v.getAttribute) return; if (v.hasAttribute("data-afg-v")) { n._pav = +v.value || 0; s('[data-afg-v="pav"]'); return; }
if ((w = v.getAttribute("data-afg-c"))) { p[w] = v.value; m.gravar(p); s('[data-afg-c="' + w + '"]'); return; }
if ((w = v.getAttribute("data-afg-g"))) { p.garagem = c(p.garagem).filter(function (x) { return x !== w; }); if (v.checked) p.garagem.push(w); m.gravar(p); s('[data-afg-g="' + w + '"]'); return; }
if ((w = v.getAttribute("data-afg-papel"))) { if (v.value === "comum") delete p.papel[w]; else p.papel[w] = v.value; m.gravar(p); s('[data-afg-papel="' + w + '"]'); }
};
l.onclick = function (u) {
var v = u.target && u.target.closest ? u.target.closest("[data-afg-ac]") : null, w, x; if (!v) return; w = v.getAttribute("data-afg-ac"); x = w.indexOf(":");
if (w === "somar") { var y = 0; c(m.sel()).forEach(function (z) { if (!p.papel[z] && !r.linhas.some(function (A) { return A.id === String(z); })) { p.papel[z] = "compart"; y++; } }); if (y) { m.gravar(p); s(); } else m.aviso("Selecione no desenho uma parede de vedação e clique de novo."); return; }
if (w.slice(0, x) === "ver") { m.ver(w.slice(x + 1)); return; } if (w.slice(0, x) === "trocar" && n._S[w.slice(x + 1)]) m.trocar(n._S[w.slice(x + 1)].l, w.slice(x + 1), n._S[w.slice(x + 1)].t.rotulo, n._S[w.slice(x + 1)].fbk);
};
s();
}
};
a.AlvFogoUI = k; if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : globalThis);
