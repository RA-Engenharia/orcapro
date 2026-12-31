/*RA:0b288f194d56895c9f3e35deda70d256:4c253667f9b9c73704039e9105082426*/
(function (a) {
"use strict";
var b = {
brl: function (c) {
var d = Math.round((Number(c) || 0) * 100), e = d < 0;
if (e) d = -d;
var f = String(Math.floor(d / 100)), g = String(d % 100);
if (g.length < 2) g = "0" + g;
f = f.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (e ? "-" : "") + "R$ " + f + "," + g;
},
dataBR: function (c) {
var d = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(c || ""));
return d ? d[3] + "/" + d[2] + "/" + d[1] : "";
},
linkValido: function (c) {
var d = String(c || "");
return /^https:\/\/(www\.)?(sandbox\.)?asaas\.com\//.test(d);
},
texto: function (c) {
var d = this._textoBase(c);
var e = false;
try { e = typeof document !== "undefined" && document.documentElement.getAttribute("data-origem") === "play"; } catch (f) {}
if (e && d && (d.botao || d.url)) {
d = { tom: d.tom === "oferta" ? "neutro" : d.tom, titulo: d.tom === "oferta" ? "Renovação automática" : d.titulo,
texto: d.tom === "oferta" ? "Pelo app da Google Play não há compra nem assinatura. Sua licença continua valendo normalmente." : d.texto,
botao: "", url: "" };
}
return d;
},
_textoBase: function (c) {
var d = this;
if (!c || !c.ok) {
return { tom: "aviso", titulo: "Renovação automática",
texto: "Não foi possível consultar agora. Tente de novo com a internet ligada, ou fale com a RA Engenharia para renovar.", botao: "", url: "" };
}
if (c.permanente) {
return { tom: "neutro", titulo: "Licença permanente",
texto: "Esta licença não vence: não há mensalidade para assinar.", botao: "", url: "" };
}
var e = c.assinatura;
if (e && e.aguardandoCartao) {
var f = d.linkValido(e.invoiceUrl);
return { tom: "aviso", titulo: "Falta cadastrar o cartão",
texto: "Sua renovação automática de " + d.brl(e.valor) + " (" + (e.porExtenso || "") +
") já está aberta, mas o cartão ainda não foi cadastrado — enquanto isso ela não cobra e a licença continua vencendo no prazo normal." +
(f ? "" : " Fale com a RA Engenharia para receber o link."),
botao: f ? "Cadastrar cartão" : "", url: f ? e.invoiceUrl : "" };
}
if (e) {
return { tom: "ok", titulo: "Renovação automática ativa",
texto: "Cobramos " + d.brl(e.valor) + " no seu cartão " + (e.porExtenso || "") +
(e.proximaEm ? ", a próxima em " + d.dataBR(e.proximaEm) : "") +
". Sua licença não vence mais sozinha." +
(e.cobrancas ? " Renovações já feitas: " + e.cobrancas + "." : ""),
botao: "", url: "" };
}
if (!c.podeAssinar) {
return { tom: "neutro", titulo: "Renovação automática",
texto: c.motivo || "Indisponível para esta licença.", botao: "", url: "" };
}
var g = c.oferta || {};
var h = c.vencida
? "A primeira cobrança sai hoje e sua licença volta a valer assim que o pagamento for confirmado."
: (c.vence ? "A primeira cobrança sai só no vencimento (" +
d.dataBR(new Date(c.vence - 3 * 3600000).toISOString()) + "): você não paga duas vezes pelo mesmo período." : "");
return { tom: "oferta", titulo: "Nunca mais deixe vencer",
texto: "Assine a renovação automática: " + d.brl(g.valor) + " no cartão, " + (g.porExtenso || "") +
". " + h + " Você cadastra o cartão uma vez, na página do Asaas — o OrçaPRO não guarda os dados do seu cartão. Pode cancelar quando quiser falando com a RA Engenharia.",
botao: "Assinar renovação automática", url: "" };
},
_srv: function () {
try { return (typeof Licenca !== "undefined" && Licenca._servidor) ? Licenca._servidor() : ""; }
catch (c) { return ""; }
},
_chave: function () {
try { return (typeof Licenca !== "undefined" && Licenca.chave) ? Licenca.chave() : ""; }
catch (c) { return ""; }
},
consultar: function (c) {
var d = this._srv(), e = this._chave();
if (!d || !e || typeof fetch === "undefined") { c({ ok: false, erro: "sem servidor" }); return; }
fetch(d + "/api/licenca/assinatura", {
method: "POST", headers: { "Content-Type": "application/json" },
body: JSON.stringify({ chave: e })
}).then(function (f) { return f.json(); })
.then(function (f) { c(f && typeof f === "object" ? f : { ok: false }); })
["catch"](function () { c({ ok: false, erro: "rede" }); });
},
criar: function (c) {
var d = this._srv(), e = this._chave();
if (!d || !e || typeof fetch === "undefined") { c({ ok: false, erro: "Ativar a renovação automática precisa de internet." }); return; }
fetch(d + "/api/licenca/assinatura/criar", {
method: "POST", headers: { "Content-Type": "application/json" },
body: JSON.stringify({ chave: e })
}).then(function (f) { return f.json(); })
.then(function (f) { c(f && typeof f === "object" ? f : { ok: false, erro: "Resposta inesperada do servidor." }); })
["catch"](function () { c({ ok: false, erro: "Não foi possível falar com o servidor. Tente de novo com a internet ligada." }); });
},
montar: function (c) {
var d = this;
var e = (typeof document !== "undefined") ? document.getElementById(c) : null;
if (!e) return;
e.textContent = "Consultando renovação automática…";
this.consultar(function (f) {
var g = document.getElementById(c);
if (!g) return;
d._desenhar(g, d.texto(f), f);
});
},
_desenhar: function (c, d, e) {
var f = this;
while (c.firstChild) c.removeChild(c.firstChild);
var g = { ok: "#16a34a", oferta: "#0f2740", aviso: "#b45309", neutro: "#64748b" };
var h = document.createElement("div");
h.className = "card";
h.style.marginTop = "10px";
h.style.borderLeft = "3px solid " + (g[d.tom] || g.neutro);
var i = document.createElement("b");
i.textContent = d.titulo;
i.style.color = g[d.tom] || g.neutro;
h.appendChild(i);
var j = document.createElement("div");
j.style.marginTop = "4px";
j.style.fontSize = "13px";
j.textContent = d.texto;
h.appendChild(j);
if (d.botao) {
var k = document.createElement("button");
k.className = "btn sm primary";
k.style.marginTop = "10px";
k.textContent = d.botao;
k.onclick = function () {
if (d.url) { f._abrir(d.url); return; }
k.disabled = true;
k.textContent = "Abrindo…";
f.criar(function (l) {
if (!l || !l.ok) {
k.disabled = false; k.textContent = d.botao;
if (typeof UI !== "undefined" && UI.toast) UI.toast((l && l.erro) || "Não foi possível abrir a assinatura.", "erro");
return;
}
if (f.linkValido(l.invoiceUrl)) {
f._abrir(l.invoiceUrl);
f._desenhar(c, f.texto({ ok: true, vence: e && e.vence, vencida: e && e.vencida,
assinatura: { aguardandoCartao: true, valor: l.valor, porExtenso: l.porExtenso, invoiceUrl: l.invoiceUrl } }), e);
} else {
k.disabled = false; k.textContent = d.botao;
if (typeof UI !== "undefined" && UI.toast) UI.toast("Assinatura aberta, mas o link do cartão não veio. Fale com a RA Engenharia.", "erro");
}
});
};
h.appendChild(k);
}
c.appendChild(h);
},
_abrir: function (c) {
if (!this.linkValido(c)) return false;
try { a.open(c, "_blank", "noopener"); return true; } catch (d) { return false; }
}
};
a.Assinatura = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : this);
