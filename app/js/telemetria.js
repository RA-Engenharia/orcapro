/*RA:a6f70ddbf315df6866501cd075c9b073:932cff26ca58fdaecdde70c2b2d0edbc*/
(function (a) {
"use strict";
var b = "orcapro:trialreg", c = "orcapro:telemetria:mods";
var d = {
_timer: null, _sessao: null,
reg: function () { try { return JSON.parse(localStorage.getItem(b) || "null"); } catch (e) { return null; } },
salvarReg: function (e) { try { localStorage.setItem(b, JSON.stringify(e)); } catch (f) {} },
ehTrial: function () {
try { var e = (typeof Licenca !== "undefined" && Licenca.status) ? Licenca.status() : null; return !!(e && e.trial && e.ativo); }
catch (f) { return false; }
},
ehLicenciado: function () {
try { var e = (typeof Licenca !== "undefined" && Licenca.status) ? Licenca.status() : null; return !!(e && e.ativo && !e.trial); }
catch (f) { return false; }
},
_ativo: function () { return this.ehTrial() ? !!this.reg() : this.ehLicenciado(); },
_mods: function () { try { return JSON.parse(localStorage.getItem(c) || "{}"); } catch (e) { return {}; } },
_naPrevia: function () {
try {
return typeof PreviewCli !== "undefined" && typeof Auth !== "undefined"
&& PreviewCli.ehPrevia(Auth.empresaId());
} catch (e) { return false; }
},
contaModulo: function (e) {
if (!e || this._naPrevia()) return;
try { var f = this._mods(); f[e] = (f[e] || 0) + 1; localStorage.setItem(c, JSON.stringify(f)); } catch (g) {}
},
_licInfo: function () {
var e = (typeof Auth !== "undefined") ? Auth : null;
var f = (e && e.usuario) ? (e.usuario() || {}) : {};
var g = "";
try { if (typeof Licenca !== "undefined" && Licenca._ler) g = (Licenca._ler() || {}).email || ""; } catch (j) {}
var h = "";
try { if (typeof Licenca !== "undefined" && Licenca.deviceId) h = Licenca.deviceId(); } catch (j) {}
var i = "";
try { if (typeof Empresa !== "undefined" && Empresa.fotoUsuario) i = Empresa.fotoUsuario() || ""; } catch (j) {}
return {
empresa: f.empresa || "Minha Empresa",
usuario: (e && e.nome) ? e.nome() : (f.nome || f.email || "Usuário"),
papel: (e && e.papel) ? e.papel() : "admin",
foto: i,
licencaEmail: g, deviceId: h
};
},
enviar: function (e) {
if (this._naPrevia()) return;
try {
if (!this._ativo()) return;
if (!this._sessao) this._sessao = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
var f = (typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : "";
if (!f) return;
var g = e === "boot" ? "boot" : "ping";
var h = (typeof CONFIG !== "undefined") ? CONFIG.versao : "";
var i;
if (this.ehTrial()) {
var j = this.reg(); if (!j) return;
var k = j.email || "";
try { if (!k && typeof Auth !== "undefined" && Auth.usuario) k = (Auth.usuario() || {}).email || ""; } catch (m) {}
i = { tipo: "trial", evento: g, sessaoId: this._sessao, nome: j.nome || "", telefone: j.telefone || "", email: k, versao: h, modulos: this._mods() };
} else {
var l = this._licInfo();
i = { tipo: "licenciado", evento: g, sessaoId: this._sessao, empresa: l.empresa, usuario: l.usuario, papel: l.papel, licencaEmail: l.licencaEmail, deviceId: l.deviceId, versao: h, modulos: this._mods() };
if (g === "boot") i.foto = l.foto || "";
}
fetch(f + "/api/telemetria", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(i) }).catch(function () {});
} catch (m) {}
},
perfilMudou: function () { try { if (this._sessao) this.enviar("boot"); } catch (e) {} },
iniciar: function () {
var e = this;
if (!this._ativo()) return;
try { localStorage.setItem(c, "{}"); } catch (f) {}
this.enviar("boot");
if (this._timer) clearInterval(this._timer);
this._timer = setInterval(function () { e.enviar("ping"); }, 5 * 60 * 1000);
},
gate: function (e) {
var f = null;
try { f = (typeof Licenca !== "undefined" && Licenca.status) ? Licenca.status() : null; } catch (g) { f = null; }
if (!(f && f.trial && f.pendente)) return false;
if (this._soConsulta) return false;
return this.exigirValidacao(e);
},
exigirValidacao: function (e) {
if (this._cadastroAberto || this._soConsulta) return true;
var f = this.reg() || {};
var g = f.nome || "", h = f.telefone || "", i = f.email || "";
try { if (!i && typeof Auth !== "undefined" && Auth.usuario) i = (Auth.usuario() || {}).email || ""; } catch (l) {}
this._cadastroAberto = true;
var j = this;
var k = function () { j._cadastroAberto = false; if (typeof e === "function") e(); };
this._passoCadastro(k, { nome: g, fone: h, email: i }, {});
this._semFechar();
return true;
},
_botaoSoConsultar: function (e) {
var f = this;
return { texto: "Só consultar", classe: "ghost", onClick: function () {
f._soConsulta = true; f._cadastroAberto = false;
try { UI.fecharModal(); } catch (g) {}
if (typeof e === "function") e();
} };
},
_semTeste: function () {
try { return typeof Produto !== "undefined" && !!Produto.semTesteGratis && Produto.semTesteGratis(); } catch (e) { return false; }
},
_esc: function (e) { return String(e == null ? "" : e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); },
_emailOk: function (e) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(e || "").trim()); },
_salvarCadastro: function (e, f) {
var g = { nome: e.nome, telefone: e.fone, email: e.email, em: new Date().toISOString() };
if (f) g.confirmadoEm = Date.now();
this.salvarReg(g);
},
_fmtFone: function (e) {
var f = String(e || "").replace(/\D/g, "");
return f.length === 13 ? "+" + f.slice(0, 2) + " " + f.slice(2, 4) + " " + f.slice(4, 9) + "-" + f.slice(9) : (f ? "+" + f : "");
},
_passoCadastro: function (e, f, g) {
var h = this, i = this._esc;
g = g || {};
if (this._semTeste()) { this._jaSouCliente(e, g); return; }
var j =
'<div class="tg-marca">' + (typeof UI !== "undefined" && UI.marcaOrca ? UI.marcaOrca(40) : "") + '<div><b>OrçaPRO</b><span>Do modelo 3D ao fim da obra, tudo integrado.</span></div></div>' +
'<p class="muted" style="margin:0 0 12px">Bem-vindo ao <b>teste grátis de 7 dias</b> — sistema completo, sem cartão. Para começar, informe quem está testando e <b>confirme o seu e-mail e o seu WhatsApp</b> (leva um minuto):</p>' +
'<div class="field"><label>Seu nome *</label><input id="tg-nome" value="' + i(f.nome) + '" placeholder="Nome e sobrenome" autocomplete="name"></div>' +
'<div class="field"><label>WhatsApp / telefone *</label><input id="tg-fone" value="' + i(f.fone) + '" placeholder="(34) 90000-0000" inputmode="tel" autocomplete="tel"><div class="muted" style="font-size:11.5px;margin-top:3px">Use um número de celular com WhatsApp.</div></div>' +
'<div class="field"><label>E-mail *</label><input id="tg-email" value="' + i(f.email) + '" placeholder="voce@empresa.com.br" autocomplete="email"></div>' +
'<label style="display:flex;gap:9px;align-items:flex-start;cursor:pointer;font-size:12.5px;color:var(--texto-fraco);margin-top:6px"><input type="checkbox" id="tg-ok" style="margin-top:3px">Autorizo o contato da RA Engenharia sobre o meu teste e o uso dos meus dados para esse fim (LGPD).</label>' +
'<p class="muted" style="font-size:11.5px;margin:8px 0 0">Para evitar o uso repetido do teste, guardamos também um identificador deste aparelho, em formato codificado (hash) — não é possível ler dele nenhum dado seu. Detalhes na Política de Privacidade.</p>';
var k = [{ texto: "Já tenho a chave", classe: "ghost", onClick: function () { UI.fecharModal(); h._cadastroAberto = false; h._jaSouCliente(e); } }];
if (!g.legado) k.push(this._botaoSoConsultar(e));
if (g.legado) k.push({ texto: "Agora não", classe: "ghost", onClick: function () { UI.fecharModal(); } });
k.push(
{ texto: "Continuar →", classe: "primary", onClick: function () {
var l = (UI.el("tg-nome") || {}).value || "", m = (UI.el("tg-fone") || {}).value || "";
var n = (UI.el("tg-email") || {}).value || "", o = (UI.el("tg-ok") || {}).checked;
if (l.replace(/\s+/g, " ").trim().length < 3) { UI.toast("Informe o seu nome.", "erro"); return; }
if (m.replace(/\D/g, "").length < 10) { UI.toast("Informe um telefone válido com DDD.", "erro"); return; }
if (!h._emailOk(n)) { UI.toast("Informe um e-mail válido.", "erro"); return; }
if (!o) { UI.toast("Marque o consentimento pra liberar o teste.", "erro"); return; }
UI.fecharModal();
h._iniciarValidacao(e, { nome: l.trim(), fone: m.trim(), email: n.trim() }, { falta: g.falta || ["telefone", "email"], legado: !!g.legado });
} });
UI.modal("🚀 Liberar meu teste grátis", j, k);
},
_iniciarValidacao: function (e, f, g) {
var h = this;
Licenca.canaisTeste(function (i) {
if (i && i.desligado) {
if (g.legado) return;
h._salvarCadastro(f, false);
try { Licenca.iniciarFluxoAntigo(); } catch (j) {}
h._cadastroAberto = false;
if (typeof e === "function") e();
return;
}
if (i && i.podeIniciar) { h._passoValidar(e, f, g); return; }
if (g.legado) {
UI.toast("Não consegui abrir a validação do telefone e do e-mail agora. Seu teste continua; vamos pedir de novo na próxima abertura.", "erro", 9000);
return;
}
h._canalFora(e, f, g, i);
});
},
_canalFora: function (e, f, g, h) {
var i = this, j = "";
try { j = (typeof Licenca !== "undefined" && Licenca._servidor) ? Licenca._servidor() : ""; } catch (l) {}
var k = !h;
UI.modal("📡 Não consegui enviar o código agora",
'<p style="margin:0 0 10px">' + (k ? 'Não consegui falar com o servidor.' : 'O envio dos códigos de confirmação está fora do ar neste momento.') + ' <b>Tente novamente em instantes.</b></p>' +
'<p class="muted" style="margin:0">Se continuar, fale com a RA Engenharia' + (j ? ' pelo <a href="' + j + '/planos" target="_blank" rel="noopener">site</a>' : ' pelo site') + '. O teste só começa depois de confirmar o telefone e o e-mail.</p>', [
{ texto: "Corrigir dados", classe: "ghost", onClick: function () { UI.fecharModal(); i._passoCadastro(e, { nome: f.nome, fone: f.fone, email: f.email }, g); i._semFechar(); } },
{ texto: "Já tenho a chave", classe: "ghost", onClick: function () { UI.fecharModal(); i._cadastroAberto = false; i._jaSouCliente(e); } },
(g.legado ? { texto: "Agora não", classe: "ghost", onClick: function () { UI.fecharModal(); } } : i._botaoSoConsultar(e)),
{ texto: "Tentar novamente", classe: "primary", onClick: function () { UI.fecharModal(); i._iniciarValidacao(e, f, g); i._semFechar(); } }
]);
this._semFechar();
},
_passoValidar: function (e, f, g) {
var h = this, i = this._esc;
var j = { ref: "", emailOk: g.falta.indexOf("email") < 0, telOk: g.falta.indexOf("telefone") < 0, cod: null, timer: null, ate: 0, fim: false };
var k = function () { j.fim = true; if (j.timer) { clearInterval(j.timer); j.timer = null; } };
var l = function () { return { nome: f.nome, telefone: f.fone, email: f.email }; };
var m = function (C) { return UI.el(C); };
var n = function (C) {
if (C && C.ref) j.ref = C.ref;
if (!C || !C.ok) return;
if (C.falta) { j.emailOk = C.falta.indexOf("email") < 0; j.telOk = C.falta.indexOf("telefone") < 0; }
o();
if (C.validado === true && C.liberado !== false) {
k(); h._cadastroAberto = false;
h._salvarCadastro(f, true);
UI.fecharModal();
if (C.expirado) { h._encerrado(e); return; }
UI.toast("Telefone e e-mail confirmados. Seu teste está liberado.", "ok");
if (typeof e === "function") e();
}
};
var o = function () {
var C = m("tv-email-st"), D = m("tv-tel-st");
if (C) C.innerHTML = j.emailOk ? '<b style="color:var(--verde,#16a34a)">✓ E-mail confirmado</b>' : '<span class="muted">Aguardando o código do e-mail</span>';
if (D) D.innerHTML = j.telOk ? '<b style="color:var(--verde,#16a34a)">✓ Telefone confirmado</b>' : '<span class="muted">Aguardando a sua mensagem no WhatsApp…</span>';
var E = m("tv-email-bloco"), F = m("tv-tel-bloco");
if (E && j.emailOk) E.style.display = "none";
if (F && j.telOk) F.style.display = "none";
};
var p = function () {
if (j.fim || !j.cod || j.telOk) return;
if (!m("tv-raiz")) { k(); return; }
if (Date.now() > j.ate) { var C = m("tv-tel-st"); if (C) C.innerHTML = '<span style="color:#b91c1c">O código venceu.</span> Gere um código novo.'; k(); var D = m("tv-novo-cod"); if (D) D.style.display = ""; return; }
var E = l(); E.destino = f.fone; E.codigo = j.cod.codigo; E.ref = j.ref;
Licenca.acompanharTelefoneTeste(E, function (F) {
if (j.fim) return;
var G = m("tv-tel-st");
if (!F) { if (G && !j.telOk) G.innerHTML = '<span style="color:#b45309">Sem resposta do servidor agora — tentando de novo…</span>'; return; }
if (F.ok === false && !F.vencido) { if (G) G.innerHTML = '<span style="color:#b91c1c">' + i(F.erro || "Não consegui consultar agora.") + '</span>'; return; }
if (F.aguardando && G && (Date.now() - (j.cod.criadoLocal || Date.now())) > 180000) {
G.innerHTML = '<span style="color:#b45309">Ainda aguardando a sua mensagem. Confira se você enviou <b>do número informado</b>, ' + i(f.fone) + ', toque em <b>Gerar código novo</b> se preferir recomeçar, ou fale com a RA Engenharia pelo site.</span>';
}
if (F && F.vencido) { var H = m("tv-tel-st"); if (H) H.innerHTML = '<span style="color:#b91c1c">O código venceu.</span> Gere um código novo.'; k(); var I = m("tv-novo-cod"); if (I) I.style.display = ""; return; }
if (F && F.ok && F.codigoOk) n(F);
});
};
var q = function (C) {
var D = l(); D.canal = "telefone"; D.destino = f.fone;
Licenca.pedirCodigoTeste(D, function (E) {
if (!E) { UI.toast("Sem resposta do servidor. Tente de novo em instantes.", "erro", 8000); return; }
if (E.expirado) { k(); UI.fecharModal(); h._encerrado(e); return; }
if (!E.ok) { UI.toast(E.erro || "Não consegui gerar o código do WhatsApp agora. Tente novamente em instantes.", "erro", 9000); return; }
j.cod = E; j.cod.criadoLocal = Date.now(); j.ate = Date.now() + (Number(E.validadeMin) || 15) * 60000;
if (typeof C === "function") C();
});
};
var r = function () { try { return (typeof window !== "undefined") && ((window.matchMedia && window.matchMedia("(pointer: coarse)").matches) || (Number(window.innerWidth) > 0 && window.innerWidth < 600)); } catch (C) { return false; } };
var s = function () {
var C = j.cod, D = m("tv-tel-corpo"); if (!D || !C) return;
var E = (typeof QR !== "undefined" && QR.svg) ? QR.svg(C.link, { tamanhoPx: 150 }) : "";
var F = '<a href="' + i(C.link) + '" target="_blank" rel="noopener" class="btn primary" style="display:inline-block;padding:9px 16px;border-radius:8px;text-decoration:none">Abrir o WhatsApp</a>';
var G = '<p style="margin:0 0 8px;font-size:20px;letter-spacing:1px;font-weight:700;text-align:center;font-family:var(--fonte-num,monospace)">' + i(C.texto) + '</p>';
var H = '<p class="muted" style="font-size:11.5px;margin:8px 0 0">O código vale ' + i(C.validadeMin || 15) + ' minutos. Use um número de celular com WhatsApp.</p>';
if (r()) {
D.innerHTML =
'<p style="margin:0 0 8px;font-size:13px">Toque no botão para abrir o WhatsApp e envie a mensagem, <b>do telefone que você informou</b>, ' + i(f.fone) + ':</p>' +
'<div style="text-align:center;margin:0 0 8px">' + F + '</div>' + G +
'<div style="text-align:center"><button type="button" class="btn ghost" id="tv-qr-toggle">Mostrar QR</button></div>' +
'<div id="tv-qr-caixa" style="display:none;margin-top:8px;text-align:center"><div style="display:inline-block;background:#fff;padding:4px;border-radius:8px">' + E + '</div></div>' + H;
var I = m("tv-qr-toggle");
if (I) I.onclick = function () { var J = m("tv-qr-caixa"); if (!J) return; var K = J.style.display === "none"; J.style.display = K ? "" : "none"; I.textContent = K ? "Esconder QR" : "Mostrar QR"; };
return;
}
D.innerHTML =
'<p style="margin:0 0 6px;font-size:13px">Envie esta mensagem pelo WhatsApp, <b>do telefone que você informou</b>, para o número da RA (' + i(h._fmtFone(C.numero)) + '):</p>' + G +
'<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;justify-content:center">' +
(E ? '<div style="background:#fff;padding:4px;border-radius:8px" title="Aponte a câmera do celular">' + E + '</div>' : '') +
'<div style="font-size:12.5px;max-width:230px">' + (E ? 'No computador, aponte a câmera do celular para o QR ao lado. ' : '') +
'<span style="display:block;margin-top:6px">' + F + '</span></div></div>' + H;
};
var t = '<div id="tv-raiz">' +
'<div id="tv-email-bloco" style="' + (j.emailOk ? 'display:none;' : '') + 'margin:0 0 14px;padding:10px 12px;border:1px solid var(--linha,#d8e0ea);border-radius:8px">' +
'<b>1. E-mail</b> <span class="muted" style="font-size:12px">— ' + (g.legado ? 'toque em "Enviar código" para receber um código de 6 dígitos em ' : 'enviamos um código de 6 dígitos para ') + i(f.email) + ' (olhe também o spam)</span>' +
'<div class="field" style="margin-top:8px"><input id="tg-cod" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="000000" style="font-size:20px;letter-spacing:5px;text-align:center"></div>' +
'<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="btn ghost" id="tv-email-reenviar">' + (g.legado ? 'Enviar código' : 'Reenviar e-mail') + '</button><button type="button" class="btn primary" id="tv-email-confirmar">Confirmar e-mail</button></div></div>' +
'<div id="tv-tel-bloco" style="' + (j.telOk ? 'display:none;' : '') + 'margin:0 0 10px;padding:10px 12px;border:1px solid var(--linha,#d8e0ea);border-radius:8px">' +
'<b>2. WhatsApp</b> <span class="muted" style="font-size:12px">— ' + i(f.fone) + '</span>' +
'<div id="tv-tel-corpo" style="margin-top:8px"><span class="muted">Gerando o seu código…</span></div>' +
'<button type="button" class="btn ghost" id="tv-novo-cod" style="margin-top:8px">Gerar código novo</button></div>' +
'<div style="font-size:12.5px;display:flex;flex-direction:column;gap:2px"><div id="tv-email-st"></div><div id="tv-tel-st"></div></div></div>';
var u = [
{ texto: "Corrigir dados", classe: "ghost", onClick: function () { k(); UI.fecharModal(); h._passoCadastro(e, { nome: f.nome, fone: f.fone, email: f.email }, g); h._semFechar(); } },
{ texto: "Já tenho a chave", classe: "ghost", onClick: function () { k(); UI.fecharModal(); h._cadastroAberto = false; h._jaSouCliente(e || function () { try { if (typeof App !== "undefined" && App.render) App.render(); } catch (C) {} }); } }
];
if (g.legado) u.push({ texto: "Agora não", classe: "ghost", onClick: function () { k(); UI.fecharModal(); } });
else { var v = this._botaoSoConsultar(e), w = v.onClick; v.onClick = function () { k(); w(); }; u.push(v); }
UI.modal("✉️ Confirme o seu e-mail e o seu WhatsApp", t, u);
this._semFechar();
o();
var x = function (C) {
var D = l(); D.canal = "email"; D.destino = f.email;
Licenca.pedirCodigoTeste(D, function (E) {
if (!E) { UI.toast("Sem resposta do servidor. Tente de novo em instantes.", "erro", 8000); return; }
if (E.expirado) { k(); UI.fecharModal(); h._encerrado(e); return; }
if (!E.ok && E.espereSeg) { if (!C) UI.toast(E.erro, "erro", 8000); return; }
if (!E.ok) { UI.toast(E.erro || "Não consegui enviar o e-mail agora. Tente novamente em instantes.", "erro", 9000); return; }
if (!C) UI.toast("Código reenviado para o seu e-mail.", "ok");
});
};
if (!j.emailOk) {
if (!g.legado) x(true);
var y = m("tv-email-confirmar"), z = m("tv-email-reenviar");
if (z) z.onclick = function () { x(false); };
if (y) y.onclick = function () {
if (j.enviando) return;
var C = ((m("tg-cod") || {}).value || "").replace(/\D/g, "");
if (C.length !== 6) { UI.toast("Digite os 6 números do código do e-mail.", "erro"); return; }
j.enviando = true;
var D = l(); D.canal = "email"; D.destino = f.email; D.codigo = C; D.ref = j.ref;
Licenca.confirmarCodigoTeste(D, function (E) {
j.enviando = false;
if (!E) { UI.toast("Sem resposta do servidor. Tente de novo — o código continua valendo.", "erro", 8000); return; }
if (E.ok) { n(E); return; }
UI.toast(E.erro || "Não consegui confirmar o código.", "erro", 8000);
});
};
}
if (!j.telOk) {
var A = function () {
j.fim = false;
q(function () { s(); if (j.timer) clearInterval(j.timer); j.timer = setInterval(p, 3000); });
};
A();
var B = m("tv-novo-cod"); if (B) B.onclick = A;
}
},
_encerrado: function (e) {
var f = "", g = this._semTeste();
try { f = (typeof Licenca !== "undefined" && Licenca._servidor) ? Licenca._servidor() : ""; } catch (h) {}
if (g) f = "";
UI.modal(g ? "Acesso do órgão não liberado" : "⏰ Seu período de teste terminou",
'<p style="margin:0 0 10px">' + (g ? 'Este aparelho está sem a chave de acesso do órgão. Para editar e exportar, ative a chave do CPLPRO ou fale com a RA Engenharia.' : 'O teste grátis deste computador já foi usado. Para continuar editando e exportando, ative uma licença do OrçaPRO.') + '</p>' +
'<p class="muted" style="margin:0">O que você já montou continua aqui para consulta. ' + (f ? '<a href="' + f + '/planos" target="_blank" rel="noopener">Ver planos e comprar</a> · ' : '') + 'ou fale com a RA Engenharia pelo site.</p>', [
{ texto: "Já tenho a chave", classe: "ghost", onClick: function () { UI.fecharModal(); if (typeof e === "function") e(); try { if (typeof App !== "undefined" && App.abrirLicenca) App.abrirLicenca(); } catch (h) {} } },
{ texto: "Continuar só para consulta", classe: "primary", onClick: function () { UI.fecharModal(); if (typeof e === "function") e(); } }
]);
this._semFechar();
},
validarContatos: function (e) {
e = e || {};
var f = this.reg() || {};
var g = (e.falta && e.falta.length) ? e.falta : ["telefone", "email"];
var h = String(f.telefone || "").replace(/\D/g, "").length >= 10;
if (!this._emailOk(f.email) || !h) {
var i = this;
this._passoCadastro(null, { nome: f.nome || "", fone: f.telefone || "", email: f.email || "" }, { legado: true, falta: g });
return true;
}
this._iniciarValidacao(null, { nome: f.nome || "", fone: f.telefone, email: f.email }, { falta: g, legado: true });
return true;
},
_jaSouCliente: function (e, f) {
var g = this;
f = f || {};
var h = this._semTeste();
var i = {};
try { i = Produto.cfg() || {}; } catch (m) {}
var j = "";
try { j = (typeof Licenca !== "undefined" && Licenca._servidor) ? Licenca._servidor() : ""; } catch (m) {}
var k = h
? '<p class="muted" style="margin:0 0 12px">' + (i.chaveTexto || "") + '</p>' +
'<div class="field"><label>Chave de acesso *</label><input id="tg-chave" placeholder="Cole aqui a chave do órgão" autocomplete="off" spellcheck="false" style="font-family:var(--fonte-num,monospace)"></div>' +
'<p style="margin:6px 0 0;font-size:13px">' + (i.semChaveTexto || "") + (i.contatoUrl ? ' <a href="' + i.contatoUrl + '" target="_blank" rel="noopener">' + (i.contatoRotulo || "Contato") + '</a>' : '') + '</p>'
: '<p class="muted" style="margin:0 0 12px">Cole a <b>chave de licença</b> que você recebeu por e-mail na compra. Os dados da sua empresa (orçamentos, obras, diários, medições e financeiro) vêm da nuvem para este aparelho.</p>' +
'<div class="field"><label>Chave de licença *</label><input id="tg-chave" placeholder="Cole aqui a sua chave" autocomplete="off" spellcheck="false" style="font-family:var(--fonte-num,monospace)"></div>' +
(j ? '<p style="margin:6px 0 0;font-size:13px"><a href="' + j + '/recuperar" target="_blank" rel="noopener">Não encontro a minha chave</a></p>' : '') +
'<p class="muted" style="margin:12px 0 0;font-size:12.5px">Depois, cada pessoa da equipe entra com o próprio usuário e senha.</p>';
var l = [];
if (h) {
if (f.legado) l.push({ texto: "Agora não", classe: "ghost", onClick: function () { UI.fecharModal(); } });
else l.push(this._botaoSoConsultar(e));
} else {
l.push({ texto: "Voltar", classe: "ghost", onClick: function () { UI.fecharModal(); g.gate(e); } });
}
l.push({ texto: h ? "Entrar e trazer os dados do órgão →" : "Entrar e trazer meus dados →", classe: "primary", onClick: function () {
var m = String((UI.el("tg-chave") || {}).value || "").trim();
if (m.length < 8) { UI.toast(h ? "Cole a chave de acesso do órgão." : "Cole a sua chave de licença.", "erro"); return; }
if (typeof Licenca === "undefined" || !Licenca.ativarOnline) { UI.toast("Não foi possível ativar agora. Tente de novo.", "erro"); return; }
UI.toast("Conferindo a licença…", "ok");
Licenca.ativarOnline(m, function (n) {
if (!n || !n.ok) { UI.toast((n && n.erro) || "Chave inválida.", "erro"); return; }
try { if (typeof Nuvem !== "undefined" && Nuvem.trocouDeLicenca) Nuvem.trocouDeLicenca(); } catch (o) {}
UI.fecharModal();
UI.toast(n.offline ? "Licença ativada. Os dados da nuvem chegam quando houver internet." : "Licença ativada. Trazendo os seus dados da nuvem…", "ok");
if (typeof e === "function") e();
});
} });
UI.modal(h ? (i.chaveTitulo || "Entrar no CPLPRO") : "🔑 Entrar com a minha licença", k, l);
this._semFechar();
},
_semFechar: function () {
try {
var e = document.querySelector(".modal-bg");
if (e) {
var f = e.querySelector("[data-fechar], .modal-x");
if (f && f.parentNode) f.parentNode.removeChild(f);
e.dataset.semFecharFora = "1";
}
} catch (g) {}
}
};
a.Telemetria = d;
if (typeof module !== "undefined" && module.exports) module.exports = d;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
