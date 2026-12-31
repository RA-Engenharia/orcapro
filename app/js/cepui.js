/*RA:177798206e6c6fa3d1b25f6377680b15:1b138eff31a3c84ba01da37dbaaab713*/
(function (a) {
"use strict";
var b = a.document;
if (!b || !a.Cep) return;
var c = [
{ cep: "g-cep", rua: "g-end", cidade: "g-cidade", uf: "g-uf" },
{ cep: "g-obracep", rua: "g-local", ruaFn: function (l) { return [l.logradouro, l.bairro].filter(Boolean).join(", "); }, cidade: "g-obracidade", uf: "g-obrauf", ibge: "g-obraibge" },
{ cidade: "g-cidade", uf: "g-uf" }
];
var d = null, e = {};
function f(l) { return l ? b.getElementById(l) : null; }
function g(l, m) { var n; for (n = 0; n < c.length; n++) if (c[n][m] && c[n][m] === l.id && f(c[n].uf)) return c[n]; return null; }
function h(l) {
var m = l.parentNode.querySelector("[data-cepmsg]");
if (!m) { m = b.createElement("div"); m.setAttribute("data-cepmsg", "1"); m.className = "muted"; m.style.cssText = "font-size:11.5px;margin-top:3px"; l.parentNode.appendChild(m); }
return m;
}
function i(l, m) { if (!l) return; l.value = m; try { l.dispatchEvent(new a.Event("change", { bubbles: true })); } catch (n) {} }
function j(l, m) {
var n = a.Cep.normalizar(m.value), o = h(m);
if (!n) { o.textContent = ""; return; }
o.textContent = "Consultando o CEP…"; o.style.color = "";
a.Cep.consultarCep(n).then(function (p) {
if (!b.body.contains(m) || a.Cep.normalizar(m.value) !== n) return;
if (!p.ok) { o.textContent = p.erro; o.style.color = "#b45309"; return; }
var q = f(l.cidade), r = f(l.uf), s = f(l.rua), t = f(l.ibge);
i(q, p.cidade); i(r, p.uf);
if (t) t.value = p.ibge;
if (s && !String(s.value).replace(/\s/g, "")) i(s, l.ruaFn ? l.ruaFn(p) : p.logradouro);
o.style.color = "#166534";
o.textContent = "✔ " + [p.logradouro, p.bairro].filter(Boolean).join(", ") + (p.logradouro || p.bairro ? " — " : "") + p.cidade + "/" + p.uf + (p.ibge ? " · IBGE " + p.ibge : "") + " · fonte: ViaCEP" + (p.deCache ? " (guardado neste computador)" : "");
}, function (p) {
if (!b.body.contains(m)) return;
o.style.color = "#b45309"; o.textContent = p && p.message ? p.message : "Não consegui consultar o CEP — preencha à mão.";
});
}
function k(l, m) {
var n = f(l.uf) ? f(l.uf).value : "";
if (!n || e[n]) return;
e[n] = true;
a.Cep.municipios(n).then(function (o) {
e[n] = false;
if (!o.ok || !b.body.contains(m)) return;
var p = "cepui-dl-" + n, q = f(p);
if (!q) { q = b.createElement("datalist"); q.id = p; q.innerHTML = o.lista.map(function (r) { return '<option value="' + r.nome.replace(/&/g, "&amp;").replace(/"/g, "&quot;") + '">'; }).join(""); b.body.appendChild(q); }
m.setAttribute("list", p);
m._cepLista = o.lista;
}, function () { e[n] = false; });
}
b.addEventListener("input", function (l) {
var m = l.target; if (!m || !m.id) return;
var n = g(m, "cep"); if (!n) return;
clearTimeout(d);
d = setTimeout(function () { j(n, m); }, 600);
});
b.addEventListener("focusin", function (l) {
var m = l.target; if (!m || !m.id) return;
var n = g(m, "cidade"); if (n) k(n, m);
});
b.addEventListener("change", function (l) {
var m = l.target; if (!m || !m.id) return;
var n = g(m, "cidade"); if (!n || !n.ibge || !m._cepLista) return;
var o = f(n.ibge), p = a.Cep.ibgeDe(m._cepLista, m.value);
if (o && p) o.value = p;
});
a.CepUI = { FORMS: c, _buscar: j };
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
