/*RA:d68618f9340d5e91341bbf138011e24c:30967a212661f79c7019f0c75438dc21*/
(function (a) {
"use strict";
function b(i) { return String(i == null ? "" : i).replace(/[&<>"']/g, function (j) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[j]; }); }
function c(i, j, k) { try { if (a.UI && UI.toast) UI.toast(i, j || "info", k); } catch (l) {} }
function d(i) { try { return a.Icones && Icones.get ? Icones.get(i, 15) : ""; } catch (j) { return ""; } }
function e() { return a.IAFamilia; }
var f = ["1K", "2K", "4K"];
var g = { "1K": "1K (rápido)", "2K": "2K (recomendado)", "4K": "4K (impressão)" };
var h = {
TAMANHOS: f,
_st: null, _ctx: null,
brl: function (i) {
var j = Math.round(Number(i) || 0), k = j < 0, l = Math.abs(j), m = String(Math.floor(l / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
var n = String(l % 100); if (n.length < 2) n = "0" + n;
return (k ? "-" : "") + "R$ " + m + "," + n;
},
textoPreco: function (i) {
if (!i || !i.ok) return "";
if (i.dentroCota) return "Incluído no seu plano (" + ((i.cota && i.cota.usado) + 1) + " de " + (i.cota && i.cota.teto) + " este mês)";
return "Este render custa " + this.brl(i.precoCent) + " — confirmar?";
},
rotuloBotao: function (i) {
if (!i || !i.ok) return "Gerar acabamento";
return i.dentroCota ? "Gerar (incluído no plano)" : "Confirmar " + this.brl(i.precoCent) + " e gerar";
},
podeConfirmar: function (i) { return !!(i && i.ok && (i.dentroCota || (i.orcamentoId && i.carteira && i.carteira.suficiente))); },
fonte: function () {
var i = a.BimRender, j = "", k = "captura", l = 0, m = 0;
try {
if (i && typeof i.imagemAtual === "function") {
var n = i.imagemAtual();
if (n && typeof n.toDataURL === "function") { l = n.width; m = n.height; n = n.toDataURL("image/jpeg", 0.92); }
else if (n && typeof n === "object" && typeof n.dataUrl === "string") { l = n.largura || n.width || 0; m = n.altura || n.height || 0; n = n.dataUrl; }
if (typeof n === "string" && /^data:image\/(png|jpeg|webp);base64,/.test(n)) { j = n; k = "render"; }
}
} catch (s) { j = ""; }
var o = a.IARender;
if (!j) {
var p = o && o.capturar ? o.capturar() : null;
if (!p || !p.ok) return { ok: false, erro: (p && p.erro) || "O visualizador 3D não está aberto." };
return { ok: true, imagem: p.vista, origem: "captura", proporcao: p.proporcao };
}
if (!(l > 0 && m > 0)) { try { var q = a.BIM && BIM.desenharQuadro ? BIM.desenharQuadro() : null; l = q && q.width; m = q && q.height; } catch (s) {} }
var r = o && o.proporcaoDe ? o.proporcaoDe(l, m).nome : "16:9";
return { ok: true, imagem: j, origem: k, proporcao: r };
},
descritivo: function () {
try {
var i = a.BimRender;
if (i && typeof i.descritivo === "function") { var j = i.descritivo(); return typeof j === "string" ? j : (j ? JSON.stringify(j) : ""); }
} catch (k) {}
return "";
},
montarCorpo: function (i, j, k, l, m) {
return { imagem: i.imagem, origem: i.origem, descritivo: j || "", pedido: String(k || "").trim(), tamanho: l, proporcao: i.proporcao, orcamentoId: m || "" };
},
preco: function (i, j, k, l) {
var m = e();
if (!m) return Promise.resolve({ ok: false, erro: "O módulo de IA não carregou." });
return m.post("/ia/render/preco", { tamanho: i, pedido: j, descritivo: k, origem: l }, 20000).then(function (n) {
return n.status === 200 && n.j && n.j.ok ? n.j : { ok: false, erro: m.recado(n, "o preço do acabamento com IA") };
});
},
carteira: function () {
var i = e();
if (!i) return Promise.resolve(null);
return i.post("/ia/carteira", {}, 15000).then(function (j) { return j.status === 200 && j.j && j.j.ok ? j.j : null; });
},
abrir: function (i) {
var j = this;
this._ctx = i || this._ctx || {};
if (!a.UI || !UI.modal) return;
var k = this.fonte();
if (!k.ok) { c(k.erro, "erro"); return; }
var l = this._st = { fonte: k, desc: this.descritivo(), pedido: (this._st && this._st.pedido) || "", tamanho: (this._st && this._st.tamanho) || "2K", preco: null, enviando: false, seq: 0 };
var m = '<div class="iaa" data-ia="acabamento">' +
'<div style="position:relative;margin-bottom:8px"><img src="' + b(k.imagem) + '" alt="Imagem que vai para o acabamento" style="width:100%;max-height:220px;object-fit:contain;border-radius:8px;background:#dfe7ef">' +
'<span style="position:absolute;left:8px;bottom:8px;background:rgba(11,26,43,.8);color:#fff;font-size:11px;padding:2px 8px;border-radius:10px">' + (k.origem === "render" ? "Render físico" : "Vista 3D (sem render físico)") + " · " + b(k.proporcao) + "</span></div>" +
'<p class="muted" style="margin:0 0 6px;font-size:12px">A IA mantém a câmera, a geometria e os materiais' + (l.desc ? " (vai junto a descrição da cena: materiais, luzes, hora e câmera)" : "") + " e só realça o realismo: luz, sombra, reflexo e textura.</p>" +
'<div class="field"><label for="iaa-pedido">O que realçar</label><textarea id="iaa-pedido" rows="3" maxlength="2000" placeholder="Ex.: noite, luz quente, cozinha com mais vida">' + b(l.pedido) + "</textarea></div>" +
'<div class="field"><label for="iaa-tam">Resolução</label><select id="iaa-tam">' + f.map(function (p) { return '<option value="' + p + '"' + (p === l.tamanho ? " selected" : "") + ">" + g[p] + "</option>"; }).join("") + "</select></div>" +
'<div id="iaa-preco" aria-live="polite" style="margin-top:8px;padding:8px 10px;border-radius:8px;background:#f1f5f9;font-size:13px"><span class="muted">Consultando o preço…</span></div>' +
'<div id="iaa-msg" style="margin-top:6px"></div>' +
'<p style="font-size:11px;margin:8px 0 0;color:#b45309">' + b((a.IARender && IARender.MARCA) || "Ilustração gerada por IA — não é projeto executivo") + ".</p></div>";
UI.modal(d("camera") + " Acabamento com IA", m, [
{ texto: "Fechar", classe: "ghost", onClick: function () { j._lerForm(); UI.fecharModal(); } },
{ texto: "Gerar acabamento", classe: "primary", onClick: function () { j._confirmar(this); } }
]);
var n = document.getElementById("iaa-pedido"), o = document.getElementById("iaa-tam");
if (o) o.onchange = function () { j._lerForm(); j._consultar(); };
if (n) n.oninput = function () { j._lerForm(); clearTimeout(j._t); j._t = setTimeout(function () { j._consultar(); }, 700); };
this._consultar();
},
_lerForm: function () {
var i = this._st; if (!i) return;
var j = document.getElementById("iaa-pedido"), k = document.getElementById("iaa-tam");
if (j) i.pedido = j.value; if (k && f.indexOf(k.value) >= 0) i.tamanho = k.value;
},
_botao: function () { var i = document.querySelectorAll("#modal-footer .btn.primary"); return i.length ? i[i.length - 1] : null; },
_consultar: function () {
var i = this, j = this._st; if (!j) return Promise.resolve(null);
var k = ++j.seq;
j.preco = null; this._pintarPreco();
return this.preco(j.tamanho, j.pedido, j.desc, j.fonte.origem).then(function (l) {
if (i._st !== j || k !== j.seq) return null;
j.preco = l; i._pintarPreco(); return l;
});
},
_pintarPreco: function () {
var i = this, j = this._st, k = document.getElementById("iaa-preco"), l = this._botao(); if (!j || !k) return;
var m = j.preco;
if (!m) { k.innerHTML = '<span class="muted">Consultando o preço…</span>'; if (l) { l.disabled = true; l.textContent = "Gerar acabamento"; } return; }
if (!m.ok) { k.innerHTML = '<span class="fe-erro">' + b(m.erro) + "</span>"; if (l) { l.disabled = true; l.textContent = "Gerar acabamento"; } return; }
var n = "<b>" + b(this.textoPreco(m)) + "</b>";
if (!m.dentroCota) {
n += '<div class="muted" style="font-size:11.5px;margin-top:4px">Os ' + b(m.cota && m.cota.teto) + " acabamentos do plano deste mês já foram usados. O preço inclui:</div>" +
'<ul style="margin:4px 0 0 18px;padding:0;font-size:11.5px">' + (m.inclui || []).map(function (p) { return "<li>" + b(p) + "</li>"; }).join("") + "</ul>" +
'<div style="font-size:12px;margin-top:6px">Saldo da carteira de créditos: <b>' + b(this.brl(m.carteira && m.carteira.saldoCent)) + "</b>" +
(m.carteira && m.carteira.suficiente ? "" : ' — <span style="color:#b91c1c">insuficiente.</span> ' + b((m.compraCreditos && m.compraCreditos.texto) || "") +
(m.compraCreditos && m.compraCreditos.pix ? ' <button type="button" class="btn sm" data-ia="comprar-creditos">Comprar créditos (PIX)</button>' : "")) + "</div>" +
'<div class="muted" style="font-size:11px;margin-top:2px">Preço válido por ' + b(m.validadeMin || 15) + " minutos. Se a IA não entregar a imagem, o valor volta para a carteira.</div>";
}
k.innerHTML = n;
var o = k.querySelector('[data-ia="comprar-creditos"]');
if (o) o.onclick = function () {
var p = Math.max(0, (Number(m.precoCent) || 0) - (Number(m.carteira && m.carteira.saldoCent) || 0)), q = function () { i.abrir(i._ctx); };
i.comprarCreditos({ valorCent: p, aoCreditar: q, aoFechar: q });
};
if (l) { l.disabled = !this.podeConfirmar(m); l.textContent = this.rotuloBotao(m); }
},
_msg: function (i) { var j = document.getElementById("iaa-msg"); if (j) j.innerHTML = i; },
_confirmar: function (i) {
var j = this, k = this._st, l = this._ctx || {}, m = e();
if (!k || k.enviando || !m) return;
this._lerForm();
var n = k.preco;
if (!this.podeConfirmar(n)) { this._msg('<div class="fe-erro">' + b(n && !n.ok ? n.erro : "Aguarde o preço — ou carregue créditos na carteira.") + "</div>"); return; }
var o = this.montarCorpo(k.fonte, k.desc, k.pedido, k.tamanho, n.dentroCota ? "" : n.orcamentoId);
k.enviando = true; if (i) i.disabled = true;
this._msg('<div class="muted">Gerando o acabamento com IA… pode levar até 3 minutos.</div>');
return m.post("/ia/render/acabamento", o, 170000).then(function (p) {
k.enviando = false;
if (p.status !== 200 || !p.j || !p.j.ok || !p.j.imagem || !p.j.imagem.data) {
var q = p.j || {};
j._msg('<div class="fe-erro">' + b(m.recado(p, "o acabamento com IA")) + "</div>");
if (p.status === 402 || p.status === 409 || q.estornado) j._consultar(); else if (i) i.disabled = false;
return null;
}
var r = a.IARender;
var s = { obraId: l.obraId || "", prompt: "Acabamento com IA" + (k.pedido ? ": " + String(k.pedido).trim() : ""), objetos: [], refs: 0, autor: l.autor || "" };
if (p.j.cobrado) c("Cobrado " + p.j.cobrado.texto + " da carteira de créditos (saldo: " + p.j.cobrado.saldo + ").", "info", 6000);
if (!r || !r.salvar) { j._msg('<div class="fe-erro">A galeria de renders não carregou — a imagem não foi guardada.</div>'); return null; }
return r.salvar(p.j, s).then(function (t) {
if (t.semIdb) c("Este navegador não guarda imagens (janela anônima?): o acabamento aparece agora e dá para baixar, mas não fica na galeria.", "aviso", 7000);
else if (!t.ok) { j._msg('<div class="fe-erro">' + b(t.erro) + "</div>"); return null; }
r.mostrar(t.reg, t.dataUrl, null);
return t;
});
});
},
botao: function (i, j) {
var k = this;
if (!i || !a.document) return null;
var l = document.createElement("button");
l.className = "btn sm primary"; l.type = "button"; l.setAttribute("data-ia", "acabamento-botao");
l.innerHTML = d("camera") + " Acabamento com IA";
l.onclick = function () { k.abrir(j || k._ctx); };
i.appendChild(l);
return l;
},
montarCarteira: function (i) {
var j = this, k = a.document && document.getElementById(i);
if (!k) return Promise.resolve(null);
return this.carteira().then(function (l) {
if (!l || !document.getElementById(i)) return null;
var m = (l.extrato || []).slice(0, 10);
var n = { credito: "Crédito", debito: "Débito", estorno: "Estorno" };
k.innerHTML = '<div class="card" style="margin-top:8px" data-ia="carteira"><b>Créditos de IA</b>' +
'<div style="font-size:13px;margin-top:4px">Saldo: <b>' + b(l.saldo) + "</b>" + (l.acabamento ? " · Acabamentos com IA neste mês: " + b(l.acabamento.usado + " de " + l.acabamento.teto) + " incluídos no plano" : "") + "</div>" +
(l.orcamentista ? '<div style="font-size:12.5px;margin-top:2px" data-ia="carteira-orcamentista">Orçamentos por IA neste mês: ' + b(l.orcamentista.usado + " de " + l.orcamentista.teto) +
" incluídos no plano · depois, " + b(l.orcamentista.preco) + " por orçamento (" + b(String(l.orcamentista.revisoesIncluidas)) + " revisão incluída), revisão extra " + b(l.orcamentista.revisao) + "</div>" : "") +
(m.length ? '<table style="width:100%;font-size:12px;margin-top:6px;border-collapse:collapse"><thead><tr><th style="text-align:left">Data</th><th style="text-align:left">Lançamento</th><th style="text-align:right">Valor</th><th style="text-align:right">Saldo</th></tr></thead><tbody>' +
m.map(function (p) {
return "<tr><td>" + b(new Date(p.em).toLocaleDateString("pt-BR")) + "</td><td>" + b((n[p.tipo] || p.tipo) + (p.descricao ? " — " + p.descricao : "")) + '</td><td style="text-align:right;color:' + (p.tipo === "debito" ? "#b91c1c" : "#15803d") + '">' +
(p.tipo === "debito" ? "−" : "+") + b(j.brl(p.valorCent).replace("R$ ", "")) + '</td><td style="text-align:right">' + b(j.brl(p.saldoCent)) + "</td></tr>";
}).join("") + "</tbody></table>" : '<div class="muted" style="font-size:12px;margin-top:4px">Nenhum lançamento ainda.</div>') +
'<div class="muted" style="font-size:11px;margin-top:6px">Os créditos pagam o acabamento com IA e o Orçamentista por IA além do que o plano inclui. ' + b((l.compraCreditos && l.compraCreditos.texto) || "") + "</div>" +
(l.compraCreditos && l.compraCreditos.pix ? '<button type="button" class="btn sm" style="margin-top:6px" data-ia="comprar-creditos">Comprar créditos (PIX)</button>' : "") + "</div>";
var o = k.querySelector('[data-ia="comprar-creditos"]');
if (o) o.onclick = function () {
var p = function () { if (a.App && App.abrirLicenca) App.abrirLicenca(); };
j.comprarCreditos({ aoCreditar: p, aoFechar: p });
};
return l;
});
},
comprarCreditos: function (i) {
i = i || {};
var j = this, k = (a.CONFIG && (CONFIG.licencaServer || CONFIG.iaBackend)) || "";
var l = (a.Licenca && Licenca.chave) ? Licenca.chave() : "";
if (!k || !l) { c("Ative a licença do OrçaPRO para comprar créditos.", "erro"); return; }
var m = Math.max(20, Math.ceil((Number(i.valorCent) || 10000) / 100));
var n = [20, 100, 200, 500]; if (n.indexOf(m) < 0) n.unshift(m);
var o = '<p style="font-size:13px;margin-top:0">Escolha o valor. O PIX é da RA Engenharia (pelo Asaas), e o saldo entra na sua carteira de créditos de IA assim que o pagamento é confirmado.</p>' +
'<div style="display:flex;gap:8px;flex-wrap:wrap" data-ia="creditos-valores">' + n.map(function (q) {
return '<label style="display:flex;gap:4px;align-items:center;border:1px solid var(--linha);border-radius:8px;padding:6px 10px"><input type="radio" name="iac-valor" value="' + q + '"' + (q === m ? " checked" : "") + "> R$ " + q + ",00</label>";
}).join("") + "</div>" +
'<label style="display:block;font-size:12.5px;margin-top:10px">CPF ou CNPJ de quem paga <span class="muted">(se a loja já tiver o seu, pode deixar em branco)</span>' +
'<input id="iac-doc" inputmode="numeric" autocomplete="off" style="width:100%;margin-top:4px" placeholder="só números"></label>' +
'<div id="iac-pix" style="margin-top:12px"></div>';
var p = function () {
var q = document.querySelector('input[name="iac-valor"]:checked'), r = q ? parseInt(q.value, 10) : m;
var s = String((document.getElementById("iac-doc") || {}).value || "").replace(/\D/g, "");
var t = document.getElementById("iac-pix"); if (!t) return;
t.innerHTML = '<div class="muted" style="font-size:12.5px">Gerando o PIX…</div>';
fetch(k + "/api/pedido-creditos-ia", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ licenca: l, valor: r, cnpj: s }) })
.then(function (u) { return u.json().then(function (v) { return { s: u.status, j: v || {} }; }, function () { return { s: u.status, j: {} }; }); })
.then(function (u) {
var v = document.getElementById("iac-pix"); if (!v) return;
if (u.s !== 200 || !u.j.pix) {
v.innerHTML = '<div class="fe-erro" style="font-size:12.5px">' + b(u.j.erro || ("Não consegui gerar o PIX (HTTP " + u.s + ").")) + "</div>";
if (u.j.precisaDoc) { var w = document.getElementById("iac-doc"); if (w) w.focus(); }
return;
}
v.innerHTML = (u.j.qrImagem ? '<img alt="QR Code do PIX" style="width:180px;height:180px;display:block;margin:0 auto 8px" src="data:image/png;base64,' + b(u.j.qrImagem) + '">' : "") +
'<div style="font-size:12.5px">PIX copia e cola (R$ ' + b(String(u.j.valor)) + ",00):</div>" +
'<textarea id="iac-copia" readonly style="width:100%;height:64px;font-size:11px">' + b(u.j.pix) + "</textarea>" +
'<button type="button" class="btn sm" id="iac-copiar">Copiar</button> <span id="iac-situacao" class="muted" style="font-size:12.5px">Aguardando o pagamento…</span>';
var x = document.getElementById("iac-copiar");
if (x) x.onclick = function () {
var y = document.getElementById("iac-copia"); if (!y) return;
if (a.navigator && navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(y.value).then(function () { c("PIX copiado.", "ok"); }, function () {});
else { y.select(); try { document.execCommand("copy"); c("PIX copiado.", "ok"); } catch (z) {} }
};
j._vigiarPix(k, l, u.j.id, new Date().getTime(), i);
}, function () { var u = document.getElementById("iac-pix"); if (u) u.innerHTML = '<div class="fe-erro" style="font-size:12.5px">Sem conexão com a loja — tente de novo.</div>'; });
};
UI.modal("Comprar créditos de IA por PIX", o, [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); if (i.aoFechar) i.aoFechar(); } },
{ texto: d("check") + " Gerar o PIX", classe: "success", onClick: function () { p(); } }
]);
},
_vigiarPix: function (i, j, k, l, m) {
var n = this;
if (!document.getElementById("iac-situacao")) return;
if (new Date().getTime() - l > 30 * 60000) {
var o = document.getElementById("iac-situacao");
if (o) o.textContent = "Ainda não recebi a confirmação. Se você já pagou, o saldo aparece na tela de Licença assim que o banco confirmar.";
return;
}
setTimeout(function () {
if (!document.getElementById("iac-situacao")) return;
fetch(i + "/api/pedido-creditos-ia/status", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: k, licenca: j }) })
.then(function (p) { return p.json(); })
.then(function (p) {
var q = document.getElementById("iac-situacao"); if (!q) return;
if (p && p.creditadoEm) {
c("Pagamento confirmado: R$ " + p.valor + ",00 na sua carteira de créditos de IA.", "ok", 6000);
UI.fecharModal(); if (m.aoCreditar) m.aoCreditar();
return;
}
if (p && p.pendente) q.textContent = "Pagamento confirmado — lançando o crédito na carteira…";
n._vigiarPix(i, j, k, l, m);
}, function () { n._vigiarPix(i, j, k, l, m); });
}, 5000);
}
};
a.IAAcabamento = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
