/*RA:2057f9586c884006fa80908d5e1bab36:7dbab496df7ece8a28ea4cd07f31479e*/
(function (a) {
"use strict";
var b = { galpao: "deGalpao", livre: "deLivre", tanque: "deTanque" };
function c(j) { return String(j == null ? "" : j).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function d(j, k) { if (j == null || !isFinite(j)) return "-"; return (Math.round(j * Math.pow(10, k || 0)) / Math.pow(10, k || 0)).toFixed(k || 0).replace(".", ","); }
function e(j, k) {
var l = { falha: 0, atencao: 0, ok: 0 }, m = null;
j.verificacoes.forEach(function (o) { l[o.sit === "pendente" ? "atencao" : o.sit]++; if (o.razao != null && isFinite(o.razao) && (!m || o.razao > m.razao)) m = o; });
var n = [["Verificações", j.verificacoes.length], ["Não atendem", l.falha], ["Pendências", j.pendencias.length], ["Maior aproveitamento", m ? d(m.razao * 100, 0) + " %" : "-"]];
if (k && k.peso) n.push(["Aço dos perfis", d(k.peso, 0) + " kg"]);
return '<div class="nc-destaques">' + n.map(function (o) { return "<div><span>" + c(o[0]) + "</span><b>" + c(o[1]) + "</b></div>"; }).join("") + "</div>" +
(m ? '<p class="nc-vazio">Maior aproveitamento: ' + c(m.nome) + "</p>" : "");
}
function f(j) {
if (!j) return "";
var k = a.MetalNativ.corRazao, l = [[k(0.5), "até 70 %"], [k(0.8), "70 a 90 %"], [k(0.95), "90 a 100 %"], [k(1.5), "não atende"], [k(null), "sem verificação"]];
var m = '<div class="nc-legenda">' + l.map(function (n) { return '<span><i style="width:12px;background:' + n[0] + '"></i> ' + n[1] + "</span>"; }).join("") + "</div>";
if (j.deformada) m += '<p class="nc-vazio">Deformada ampliada ' + j.deformada.fator + " vezes (combinação " + c(j.deformada.comb) + ", " + d(j.deformada.dmaxMm, 1) + " mm). Terças, travessas e ligações não entram neste desenho.</p>";
return m;
}
function g(j, k, l) {
var m = a.MetalNativ, n = m[b[j]](l), o = m.cena(j, l), p = j === "tanque";
return {
id: "metal-" + j, titulo: m.TITULOS[j] + " — verificações", chave: "raerp:metalica:", dados: [], cargas: [],
abas: o ? ["resultados", "simulacao", "docs"] : ["resultados", "docs"],
resultado: function () { return n; },
velho: k.velho || function () { return false; },
entrada: function () { return {}; },
resumo: function (q) { return e(q, l); },
cena: function () { return o; },
opcoes3d: p ? [["concreto", "Transparente", true]] : [["aco", "Estrutura", true], ["deformada", "Deformada ampliada", false]],
legenda3d: function () { return p ? '<p class="nc-vazio">Cada anel do costado na cor do aproveitamento da verificação dele.</p>' : f(o); },
memorial: function (q) { return m.memorial(j, l, q); },
podeMemorial: k.podeMemorial,
docsTexto: "Memorial no padrão NativBIM: situação, premissas, verificações com a norma e pendências.",
extras: k.completo ? [{ rotulo: "Memorial completo (passo a passo)", fn: k.completo }] : []
};
}
function h(j, k) {
if (!a.NativCalcUI || !a.MetalNativ || !b[j]) return null;
k = k || {};
return a.NativCalcUI.abrir(g(j, k, k.resultado ? k.resultado() : null));
}
var i = { abrir: h, ferramenta: g };
a.MetalNativUI = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
