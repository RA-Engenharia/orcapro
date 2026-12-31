/*RA:a3a84daa39733971b4f21d057f538d0f:453ce44e5812b3e613864689a6a47e3d*/
(function (a) {
"use strict";
function b(i) { return String(i == null ? "" : i).replace(/[&<>"']/g, function (j) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[j]; }); }
function c(i, j, k) { try { if (a.UI && UI.toast) UI.toast(i, j || "info", k); } catch (l) {} }
function d(i) { try { return a.Icones && Icones.get ? Icones.get(i, 15) : ""; } catch (j) { return ""; } }
var e = { planta: "Planta / vista superior", corte: "Corte / elevação", isometrico: "Isométrico / perspectiva", foto: "Foto de catálogo", outro: "Outra referência" };
var f = 3, g = 1600;
var h = {
PAPEIS: e,
_st: null,
back: function () { try { return (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? String(CONFIG.iaBackend).replace(/\/$/, "") : "http://localhost:3041"; } catch (i) { return "http://localhost:3041"; } },
chave: function () { try { return (typeof Licenca !== "undefined" && Licenca.chave) ? Licenca.chave() : ""; } catch (i) { return ""; } },
post: function (i, j, k) {
var l = null, m = null, n = this;
try { if (typeof AbortController !== "undefined") l = new AbortController(); } catch (o) { l = null; }
if (l && k > 0) m = setTimeout(function () { try { l.abort(); } catch (o) {} }, k);
return fetch(this.back() + i, { method: "POST", headers: { "Content-Type": "application/json", "x-licenca": n.chave() }, body: JSON.stringify(j || {}), signal: l ? l.signal : undefined })
.then(function (o) {
var p = (o && typeof o.status === "number") ? o.status : 200;
return o.json().then(function (q) { return { status: p, j: q || {} }; }, function () { return { status: p, j: {} }; });
}, function (o) { return { status: 0, j: {}, abortou: !!(o && o.name === "AbortError") }; })
.then(function (o) { if (m) clearTimeout(m); return o; });
},
recado: function (i, j) {
var k = (i && i.j) || {}, l = i ? i.status : 0;
if (l === 0) return i && i.abortou ? "A IA demorou demais e o pedido foi cancelado. Tente de novo." : "Sem conexão com o servidor de IA. Confira a internet e tente de novo.";
if (l === 404) return "O servidor de IA ainda não tem " + j + " (versão antiga). Peça a atualização do servidor.";
if (l === 403 && /licen/i.test(k.error || "")) return "Ative sua licença do OrçaPRO para usar a IA.";
var m = String(k.error || ("erro " + l));
return m.charAt(0).toUpperCase() + m.slice(1) + (/[.!?]$/.test(m) ? "" : ".");
},
aceitar: function (i, j) {
var k = a.Familia;
if (!i || typeof i !== "object" || !k) return { ok: false, erros: ["a resposta não trouxe família"] };
var l = JSON.parse(JSON.stringify(i));
l.quantitativo = l.quantitativo || {};
l.quantitativo.codigo = ""; l.quantitativo.fonte = "";
if (!/^fam-/.test(String(l.id || ""))) l.id = "fam-ia-" + Date.now().toString(36);
l._origem = "minha";
l.geradaPorIA = { modelo: String((j && j.modelo) || ""), em: new Date().toISOString() };
var m = (j && j.premissas) || [];
if (m.length) l.descricao = (String(l.descricao || "") + (l.descricao ? " · " : "") + "Premissas da IA: " + m.join("; ")).slice(0, 600);
var n = k.validar(l);
if (!n.ok) return { ok: false, erros: n.erros };
var o = [];
(l.tipos || []).forEach(function (p) { var q = k.avaliar(l, p.id, {}); if (!q.ok) o = o.concat(q.erros); });
if (o.length) return { ok: false, erros: o };
return { ok: true, familia: l };
},
pedir: function (i) {
var j = this;
return this.post("/ia/familia", { pedido: i.pedido || "", categoria: i.categoria || "", imagens: i.imagens || [] }, 170000).then(function (k) {
if (k.status !== 200 || !k.j || !k.j.ok) return { ok: false, erro: j.recado(k, "a família por IA"), erros: (k.j && k.j.erros) || [], cota: k.j && k.j.cota };
var l = j.aceitar(k.j.familia, { modelo: k.j.modelo, premissas: k.j.premissas });
if (!l.ok) return { ok: false, erro: "A família que chegou não passou na conferência do OrçaPRO e foi descartada.", erros: l.erros };
return { ok: true, familia: l.familia, premissas: k.j.premissas || [], avisos: k.j.avisos || [], tentativas: k.j.tentativas || 1, cota: k.j.cota || null, modelo: k.j.modelo || "" };
});
},
lerArquivo: function (i) {
return new Promise(function (j, k) {
var l = new FileReader();
l.onload = function () { j(String(l.result || "")); };
l.onerror = function () { k(new Error("não consegui ler " + (i && i.name))); };
l.readAsDataURL(i);
});
},
reduzir: function (i, j, k) {
j = j || g; k = k || 0.85;
return new Promise(function (l) {
try {
var m = new Image();
m.onload = function () {
try {
var n = Math.min(1, j / Math.max(m.width, m.height));
var o = document.createElement("canvas");
o.width = Math.max(1, Math.round(m.width * n)); o.height = Math.max(1, Math.round(m.height * n));
var p = o.getContext("2d"); p.fillStyle = "#ffffff"; p.fillRect(0, 0, o.width, o.height);
p.drawImage(m, 0, 0, o.width, o.height);
l(o.toDataURL("image/jpeg", k));
} catch (q) { l(i); }
};
m.onerror = function () { l(""); };
m.src = i;
} catch (n) { l(i); }
});
},
cota: function () {
return this.post("/ia/cota", {}, 15000).then(function (i) { return i.status === 200 && i.j && i.j.ok ? i.j : null; });
},
textoCota: function (i, j) {
if (!i || !i[j]) return "";
var k = i[j];
return "Neste mês: " + k.usado + " de " + k.teto + (j === "render" ? " renders" : " famílias por IA") + " usados" + (k.resta === 0 ? " — cota esgotada" : "") + ".";
},
abrir: function (i) {
var j = this;
i = i || {};
if (!a.UI || !UI.modal) return;
var k = this._st = { ctx: i, imagens: (i.imagensIniciais || []).slice(0, f), enviando: false };
var l = (a.Familia && Familia.CATEGORIAS) || {};
var m = '<div class="iaf" data-ia="familia">' +
'<p class="muted" style="margin:0 0 8px;font-size:12.5px">Descreva a peça e, se tiver, anexe a <b>planta</b> (largura e profundidade), o <b>corte</b> (alturas) e um <b>isométrico ou foto</b> (forma). A IA monta a família paramétrica, o OrçaPRO confere e ela abre no editor para você revisar e salvar.</p>' +
'<div class="field"><label>Pedido</label><textarea id="iaf-pedido" rows="4" maxlength="2000" placeholder="Ex.: mesa de jantar em madeira maciça para 6 lugares, tampo 1,80 x 0,90 m com 4 cm, pés quadrados 8 x 8 cm, altura 75 cm; tipos de 4 e 6 lugares">' + b(i.pedidoInicial || "") + "</textarea></div>" +
'<div class="field"><label>Categoria</label><select id="iaf-cat"><option value="">A IA decide</option>' +
Object.keys(l).map(function (o) { return '<option value="' + b(o) + '">' + b(l[o]) + "</option>"; }).join("") + "</select></div>" +
'<div class="field"><label>Imagens (até ' + f + ')</label><input type="file" id="iaf-arq" accept="image/png,image/jpeg,image/webp" multiple></div>' +
'<div id="iaf-imgs"></div>' +
'<p class="muted" style="font-size:11.5px;margin:6px 0 0">O código de orçamento fica vazio: você escolhe na base depois. Medidas em metros.</p>' +
'<div id="iaf-cota" class="muted" style="font-size:11.5px;margin-top:4px"></div>' +
'<div id="iaf-msg" style="margin-top:8px"></div></div>';
UI.modal(d("ia") + " Família por IA", m, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { j._st = null; UI.fecharModal(); } },
{ texto: "Gerar família", classe: "primary", onClick: function () { j._gerar(this); } }
]);
this._pintarImagens();
var n = document.getElementById("iaf-arq");
if (n) n.onchange = function () { j._anexar(n.files); n.value = ""; };
this.cota().then(function (o) { var p = document.getElementById("iaf-cota"); if (p && j._st === k) p.textContent = j.textoCota(o, "familia"); });
},
_anexar: function (i) {
var j = this, k = this._st; if (!k) return;
var l = Array.prototype.slice.call(i || []);
if (k.imagens.length + l.length > f) c("No máximo " + f + " imagens; fiquei com as primeiras.", "aviso");
l = l.slice(0, Math.max(0, f - k.imagens.length));
var m = ["planta", "corte", "isometrico"];
l.reduce(function (n, o) {
return n.then(function () { return j.lerArquivo(o); }).then(function (p) { return j.reduzir(p); }).then(function (p) {
if (p && j._st === k) k.imagens.push({ dados: p, papel: m[k.imagens.length] || "outro", nome: o.name });
})["catch"](function (p) { c(String(p && p.message || p), "erro"); });
}, Promise.resolve()).then(function () { j._pintarImagens(); });
},
_pintarImagens: function () {
var i = this._st, j = document.getElementById("iaf-imgs"), k = this;
if (!i || !j) return;
j.innerHTML = i.imagens.map(function (l, m) {
return '<div class="iaf-img" data-i="' + m + '" style="display:flex;gap:8px;align-items:center;margin:4px 0">' +
'<img src="' + b(l.dados) + '" alt="" style="width:64px;height:48px;object-fit:cover;border-radius:6px;border:1px solid #cbd5e1">' +
'<select data-iaf="papel">' + Object.keys(e).map(function (n) { return '<option value="' + n + '"' + (n === l.papel ? " selected" : "") + ">" + e[n] + "</option>"; }).join("") + "</select>" +
'<button class="btn sm ghost" data-iaf="tirar" title="Tirar a imagem">Tirar</button></div>';
}).join("");
j.onchange = function (l) { var m = l.target; if (m.getAttribute("data-iaf") === "papel") { var n = +m.closest(".iaf-img").getAttribute("data-i"); if (i.imagens[n]) i.imagens[n].papel = m.value; } };
j.onclick = function (l) { var m = l.target.closest ? l.target.closest('[data-iaf="tirar"]') : null; if (!m) return; i.imagens.splice(+m.closest(".iaf-img").getAttribute("data-i"), 1); k._pintarImagens(); };
},
_gerar: function (i) {
var j = this, k = this._st; if (!k || k.enviando) return;
var l = String((document.getElementById("iaf-pedido") || {}).value || "").trim();
var m = String((document.getElementById("iaf-cat") || {}).value || "");
var n = document.getElementById("iaf-msg");
if (l.length < 3 && !k.imagens.length) { if (n) n.innerHTML = '<div class="fe-erro">Descreva a peça ou anexe uma imagem dela.</div>'; return; }
k.enviando = true;
if (i) i.disabled = true;
if (n) n.innerHTML = '<div class="muted">A IA está modelando a família e o OrçaPRO confere cada versão (até 3 tentativas). Pode levar até 2 minutos.</div>';
this.pedir({ pedido: l, categoria: m, imagens: k.imagens.map(function (o) { return { dados: o.dados, papel: o.papel }; }) }).then(function (o) {
if (j._st !== k) return;
k.enviando = false; if (i) i.disabled = false;
if (!o.ok) {
if (n) n.innerHTML = '<div class="fe-erro">' + b(o.erro) + (o.erros && o.erros.length ? '<br><small>' + o.erros.slice(0, 6).map(b).join("<br>") + "</small>" : "") + "</div>";
return;
}
j._st = null;
UI.fecharModal();
if (k.ctx.aoGerar) { try { k.ctx.aoGerar(o.familia); } catch (p) {} }
if (k.ctx.abrirEditor) k.ctx.abrirEditor(o.familia);
c("Família \"" + o.familia.nome + "\" gerada por IA" + (o.tentativas > 1 ? " (" + o.tentativas + " tentativas)" : "") + ". Confira na prévia 3D e clique Salvar na biblioteca." +
(o.avisos.length ? " " + o.avisos[0].charAt(0).toUpperCase() + o.avisos[0].slice(1) + "." : ""), "ok", 7000);
});
}
};
a.IAFamilia = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
