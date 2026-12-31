/*RA:a66ca99ba59960901a92bca354a08b69:4889813d4044b461f1a52b5d09d58f6b*/
(function (a) {
"use strict";
function b(k) { return Array.isArray(k) ? k : []; }
function c(k, l) { return typeof k === "number" && isFinite(k) ? k.toFixed(l == null ? 2 : l).replace(".", ",") : "-"; }
var d = { duas: "Duas direções", uma: "Uma direção", balanco: "Balanço", pendente: "Sem apoio" };
var e = { "A+x": "Embaixo, no vão menor", "A+y": "Embaixo, no vão maior", "A-x": "Em cima, na parede do balanço", "A-y": "Distribuição da negativa", "A+x-anticolapso": "Embaixo, no balanço", "A-x1": "Em cima, 1º apoio do vão menor", "A-x2": "Em cima, 2º apoio do vão menor", "A-y1": "Em cima, 1º apoio do vão maior", "A-y2": "Em cima, 2º apoio do vão maior" };
function f(k) { return String(k || "").replace(/((?:Tabela|Figura|NBR \d+) )?\d+(?:\.\d+)+/g, function (l, m) { return m || l.split(".").length > 2 ? l : l.replace(".", ","); }); }
function g(k) { return String(k || "").replace(/A[+-][xy][12]?(-anticolapso)?/g, function (l) { return (e[l] || l).toLowerCase(); }); }
function h(k) {
var l = []; b(k && k.pavs).forEach(function (m) {
m.paineis.forEach(function (n) {
var o = n.r, p = n.x === "u" ? n.du : n.dv, q = n.x === "u" ? n.dv : n.du, r = { pav: m.nome, i: m.i, nome: n.nome, tipo: n.vigota && n.classe !== "pendente" ? "Vigotas" : d[n.classe] || n.classe, vao: c(p) + " x " + c(q), h: n.h * 100, armacao: "", uso: null, governa: "", ok: !!n.atende, motivo: "", sugere: n.hSugerido || null };
if (n.vigota) r.armacao = n.serie ? n.serie.nome : ""; else b(n.det && n.det.posicoes).forEach(function (s) { if (s.tipo === "positiva" || s.tipo === "negativa-balanco") r.armacao += (r.armacao ? " / " : "") + "ø" + c(s.phi, s.phi % 1 ? 1 : 0) + " c/" + c(s.s, s.s % 1 ? 1 : 0); });
if (o && o.ok) { r.uso = o.aproveitamento; r.governa = g(o.governa); } if (!r.ok) r.motivo = n.classe === "pendente" ? n.motivo : n.falha ? g(n.falha) : "não fechou"; l.push(r);
});
}); return l;
}
function i(k, l) {
if (!k || !k.ok) return ""; var m = ["<h2>7.2 Laje de concreto</h2>"], n = k.opcoes, o = l.f, p = l.esc, q = h(k), r = q.filter(function (z) { return !z.ok; }), s = null, t = [];
k.pavs.forEach(function (z) { z.paineis.forEach(function (A) { if (A.r && A.r.ok) { t.push({ P: z, p: A }); if (!s || A.r.aproveitamento > s.p.r.aproveitamento) s = { P: z, p: A }; } }); });
if (r.length) m.push('<div class="er"><b>Laje a resolver.</b><ul>' + r.map(function (z) { return "<li>" + p(z.pav + ", " + z.nome + ": " + z.motivo + "." + (z.sugere ? " Passa com " + z.sugere + " cm." : "")) + "</li>"; }).join("") + "</ul></div>");
if (t.length) {
var u = t[0].p.r.entrada; m.push("<p>Laje maciça, concreto de f<sub>ck</sub> " + o(n.fck, 0) + " MPa, aço CA-50, classe de agressividade " + ["", "I", "II", "III", "IV"][n.caa] + ", cobrimento de " + o(u.cobrimentoPos, 1) + " cm. Cada painel vai de parede a parede. " + (n.continua ? "A borda só foi considerada engastada onde a laje continua com a vizinha em pelo menos 2/3 do lado." : "Todas as bordas foram consideradas apoiadas, sem continuidade, com a armadura mínima em cima.") + " Momentos pelas tabelas de Bares nas lajes em duas direções. No encontro de duas lajes não há compensação de momentos: a armadura é a da maior das duas (NBR 6118, 14.7.6.2).</p>");
}
m.push(l.tab(["Pavimento", "Laje", "Tipo", "Vãos (m)", "Altura (cm)", "Armação principal", "Uso", "O que manda", "Resultado"], q.map(function (z) { return [p(z.pav), p(z.nome), p(z.tipo), p(z.vao), o(z.h, 0), p(z.armacao || "-"), z.uso == null ? "-" : o(z.uso * 100, 0) + "%", p(z.governa || "-"), z.ok ? "passa" : '<span class="ph">não passa</span>']; }), [4, 6]));
if (t.some(function (z) { return z.p.sacada; })) m.push("<p>Balanço de piso calculado como sacada: " + o(t.filter(function (z) { return z.p.sacada; })[0].p.q, 1) + " kN/m² de uso (NBR 6120:2019, Tabela 10) e " + o(n.parapeito, 1) + " kN/m na borda do guarda-corpo.</p>");
if (t.length) {
m.push("<h3>Armadura de cada painel, por metro de laje</h3>" + l.tab(["Laje", "Onde", "M<sub>d</sub> (kN·m/m)", "A<sub>s</sub> da conta (cm²/m)", "A<sub>s</sub> mínima (cm²/m)", "Barras", "A<sub>s</sub> colocada (cm²/m)"], [].concat.apply([], t.map(function (z) {
return z.p.r.armaduras.filter(function (A) { return A.barras && A.barras.ok; }).map(function (A) { return [p(z.P.nome + ", " + z.p.nome), p(e[A.id] || A.nome || A.id), o((A.Md || 0) / 100, 2), o(A.AsCalc || 0, 2), o(A.AsMin, 2), "ø" + c(A.barras.phi, A.barras.phi % 1 ? 1 : 0) + " c/" + c(A.barras.s, A.barras.s % 1 ? 1 : 0), o(A.barras.AsEf, 2)]; }); })), [2, 3, 4, 6]));
m.push("<h3>Flecha, cortante e fissura</h3>" + l.tab(["Laje", "Carga permanente e variável (kN/m²)", "Flecha final / limite (mm)", "Cortante V<sub>Sd</sub> / V<sub>Rd1</sub> (kN/m)", "Fissura w<sub>k</sub> / limite (mm)"], t.map(function (z) { var A = z.p.r, B = A.fissuracao || {}; return [p(z.P.nome + ", " + z.p.nome), o(A.cargas.g, 2) + " e " + o(A.cargas.q, 2), o(A.flecha.at * 10, 1) + " / " + o(A.flecha.limite * 10, 1), o(A.cortante.Vsd, 1) + " / " + o(A.cortante.Vrd1, 1), (B.wk ? o(B.wk, 2) : "sem fissura") + " / " + o(B.limite, 1)]; }), [1, 2, 3, 4]));
var v = s.p.r, w = /A[+-][xy][12]?/.exec(v.governa || ""), x = (w ? w[0] : v.armaduras[0].id) + "."; m.push("<h3>A conta aberta da laje mais solicitada: " + p(s.P.nome + ", " + s.p.nome) + "</h3>" + l.tab(["Passo", "Conta", "Valor", "Base"], v.passos.filter(function (z) { return (/^(ln|bs|mu|M|vs|fh)\./.test(z.id) || z.id.indexOf(x) === 0) && z.id !== "bs.tipo" && isFinite(z.valor); }).map(function (z) { return [p(f(z.nome)), p(f(z.formula)), o(z.valor, Math.abs(z.valor) < 0.1 ? 4 : Math.abs(z.valor) > 1000 ? 0 : 2) + (z.unidade && z.unidade !== "-" ? " " + p(z.unidade) : ""), p(z.item)]; }), [2]));
}
var y = []; k.pavs.forEach(function (z) { z.paineis.forEach(function (A) { if (A.vigota && A.serie) y.push([p(z.nome), p(A.nome), o(A.vao, 2), p(A.serie.nome), o(A.serie.h, 0), o(A.serie.intereixo, 0), String(A.nVig), p(A.serie.fonte)]); }); });
if (y.length) m.push("<h3>Vigotas</h3>" + l.tab(["Pavimento", "Laje", "Vão (m)", "Série", "Altura (cm)", "Entre eixos (cm)", "Vigotas", "Catálogo"], y, [2, 4, 5, 6]) + "<p>A série é a do catálogo que vence o vão com a carga daqui. O reforço, a malha da capa e o escoramento seguem o projeto do fabricante da laje.</p>");
m.push("<p>Não verificado na laje: armadura de canto (momentos volventes), carga concentrada, vibração, furo de instalação aberto depois e escoramento.</p>"); if (b(k.avisos).length) m.push('<div class="av"><ul>' + k.avisos.map(function (z) { return "<li>" + p(z) + "</li>"; }).join("") + "</ul></div>"); return m.join("\n");
}
var j = { html: i, linhas: h };
a.AlvLajeMem = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
