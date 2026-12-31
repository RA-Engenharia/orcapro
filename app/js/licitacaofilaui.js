/*RA:db255c3196d89dda591016f3626ec6f5:ad06ca842503352ae4e4daf42076f3ed*/
(function (a) {
"use strict";
if (typeof App === "undefined" || typeof UI === "undefined" || typeof LicitacaoFila === "undefined") return;
var b = LicitacaoFila;
var c = "orcapro:fila-certamepro:codigo-pendente";
var d = 15 * 60 * 1000;
var e = function (z) { return Util.esc(String(z == null ? "" : z)); };
var f = null, g = false, h = 0, i = {}, j = {}, k = false;
function l() { try { return a.localStorage; } catch (z) { return null; } }
function m() { try { return Auth.empresaId(); } catch (z) { return "default"; } }
function n(z, A) {
var B = null, C = null, D = A || {};
try { if (typeof a.AbortController === "function") { B = new a.AbortController(); D = {}; Object.keys(A || {}).forEach(function (E) { D[E] = A[E]; }); D.signal = B.signal; } } catch (E) { B = null; D = A; }
if (B) C = setTimeout(function () { try { B.abort(); } catch (E) {} }, 60000);
return a.fetch(z, D).then(function (E) { if (C) clearTimeout(C); return E; }, function (E) { if (C) clearTimeout(C); throw E; });
}
function o() { return b.criar({ fetch: n, storage: l(), emp: m() }); }
function p(z, A, B) {
if (i[z]) return;
i[z] = true;
try { UI.toast(A, B || "erro", 9000); } catch (C) {}
}
function q(z) { return (z && z.decisao && z.decisao.aviso) || "Não consegui falar com o CertamePRO. Nada foi gravado."; }
function r(z) {
var A;
try { A = o(); } catch (B) { UI.toast(B.message, "erro"); return; }
A.previa(z).then(function (B) {
if (!B.ok) { UI.toast(q(B), "erro"); return; }
var C = B.previa, D = b.decidirPareamento(b.estadoPublico(l(), m()), C), E = b.estadoPublico(l(), m());
var F = '<p style="font-size:13px;margin-top:0">O CertamePRO vai ligar <b>este computador</b> à conta abaixo, para o OrçaPRO buscar certames da fila e devolver orçamentos. Confira antes de confirmar.</p>' +
'<ul style="font-size:13px"><li>Conta: <b>' + e(C.conta || "—") + '</b>' + (C.papel ? " (" + e(C.papel) + ")" : "") + '</li>' +
'<li>Empresas: ' + (C.empresas.length ? C.empresas.map(function (G) { return "<b>" + e(G.nome) + "</b>"; }).join(", ") : (C.todasAsDoUsuario ? "todas as do usuário" : "<i>nenhuma marcada (a fila fica vazia)</i>")) + '</li></ul>' +
(D.perguntarTroca ? '<p style="font-size:13px;color:var(--vermelho,#b91c1c)"><b>Atenção: este OrçaPRO já está conectado à conta ' + e(E.conta || "—") + '.</b> Confirmar TROCA a conexão para a conta acima. Se você não pediu essa troca, cancele: um link de outra pessoa poderia ligar a sua base de preços à conta dela.</p>' : '') +
'<p class="muted" style="font-size:12.5px">A conexão fica guardada só neste computador e pode ser desligada a qualquer hora. Nada é enviado antes de você ligar o interruptor da fila.</p>';
UI.modal(D.perguntarTroca ? "Trocar a conta do CertamePRO?" : "Conectar ao CertamePRO", F, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: D.perguntarTroca ? "Trocar a conexão" : "Confirmar a conexão", classe: "primary", onClick: function () {
UI.fecharModal();
A.parear(z, C).then(function (G) {
if (!G.ok) { UI.toast(q(G), "erro"); return; }
i = {}; h = 0; j = {};
UI.toast("Conectado ao CertamePRO. Para a fila orçar sozinha, ligue o interruptor.", "ok");
s();
});
} }
]);
});
}
function s() {
var z = b.estadoPublico(l(), m()), A = b.lerConfig(l(), m());
var B = '<div style="font-size:13px">';
if (z.pareado) {
B += '<p style="margin-top:0">Conectado à conta <b>' + e(z.conta || "—") + '</b>' + (z.papel ? " (" + e(z.papel) + ")" : "") + '. Este computador: <span class="mono">' + e(z.nome || b.nomeAparelho(l())) + '</span>.</p>' +
(z.empresas.length ? '<p>Empresas: ' + z.empresas.map(function (D) { return e(D.nome); }).join(", ") + '.</p>' : '') +
'<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;margin:12px 0"><input type="checkbox" id="fila-liga"' + (A.ligado ? " checked" : "") + ' style="margin-top:3px"> <span><b>Orçar a fila do CertamePRO sozinho</b><br><span class="muted" style="font-size:12.5px">A cada ' + e(z.consultarACadaS) + ' s o OrçaPRO olha a fila, pega um certame, orça pelas bases do edital e devolve. Só roda com você na lista de orçamentos, sem janela aberta. O orçamento sai marcado como “não conferido”.</span></span></label>';
} else {
B += '<p style="margin-top:0">Este OrçaPRO ainda não está conectado ao CertamePRO. No CertamePRO, abra <b>Meu perfil &gt; Conectar o OrçaPRO</b>: ele abre esta tela com o código. Ou cole o código aqui:</p>' +
'<p><input id="fila-codigo" autocomplete="off" spellcheck="false" placeholder="XXXXX-XXXXX" style="width:100%;max-width:240px"></p>';
}
B += '</div>';
var C = [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }];
if (z.pareado) {
C.unshift({ texto: "Desligar este aparelho", classe: "ghost", onClick: function () {
b.desligar(l(), m()); t(); UI.fecharModal();
UI.toast("Este aparelho foi desligado do CertamePRO. O acesso foi apagado daqui (para revogar no servidor, use Meu perfil no CertamePRO).", "ok", 9000);
} });
C.push({ texto: "Salvar", classe: "primary", onClick: function () {
var D = UI.el("fila-liga"), E = !!(D && D.checked);
b.gravarConfig(l(), m(), { ligado: E });
UI.fecharModal();
if (E) { i = {}; h = 0; u(5000); UI.toast("Fila do CertamePRO ligada.", "ok"); }
else { t(); UI.toast("Fila do CertamePRO desligada.", "ok"); }
} });
} else {
C.push({ texto: "Conferir o código", classe: "primary", onClick: function () {
var D = UI.el("fila-codigo"), E = D ? D.value : "";
UI.fecharModal(); r(E);
} });
}
UI.modal("Fila do CertamePRO", B, C);
}
function t() { if (f) { clearTimeout(f); f = null; } }
function u(z) {
t();
if (!b.lerConfig(l(), m()).ligado || !b.lerPareamento(l(), m())) return;
f = setTimeout(x, Math.max(1000, z));
}
function v() {
try {
if (!Auth.usuario()) return false;
if (typeof Auth.podeModulo === "function" && !Auth.podeModulo("orcamentos")) return false;
if (App._licAutoRodando) return false;
if (App._trialBloqueado && App._trialBloqueado()) return false;
if (typeof Gestao !== "undefined" && Gestao.soModela && Gestao.soModela()) return false;
return true;
} catch (z) { return false; }
}
function w(z, A) {
return new Promise(function (B) {
var C = false, D = { cancelado: false };
var E = function (N) { if (C) return; C = true; clearTimeout(F); B(N); };
var F = setTimeout(function () { D.cancelado = true; E({ ok: false, erro: "o orçamento automático passou de 15 minutos" }); }, d);
try {
var G = z && z.orcamentos && z.orcamentos[0] ? String(z.orcamentos[0].id || "") : "";
if (G && App.orcAtual && App.orcAtual.id === G) { E({ ok: false, status: 503, erro: "o orçamento está aberto na tela" }); return; }
var H = G ? Store.obterOrcamento(m(), G) : null;
var I = b.prepararPacote(z, H);
if (!I.ok) { E({ ok: false, erro: I.erro }); return; }
var J = Pacote.validar(I.pacote);
if (!J.ok) { E({ ok: false, erro: "pacote inválido: " + J.erros.slice(0, 2).join(" ") }); return; }
if (!A.destinoDevolver) { E({ ok: false, status: 401, erro: "sem conexão com o CertamePRO" }); return; }
if (!A.marca.assinatura || !A.marca.certame) { E({ ok: false, erro: "o pacote não trouxe a assinatura ou o certame" }); return; }
var K = Pacote.aplicar(I.pacote, "fila", {});
if (!K.ok) { E({ ok: false, erro: "pacote não importado: " + (K.erros || []).slice(0, 2).join(" ") }); return; }
var L = K.orcIds[0];
var M = Store.obterOrcamento(m(), L);
if (!M) { E({ ok: false, erro: "não consegui ler o orçamento importado" }); return; }
App.licitacaoAutomatica({
origem: "fila", orc: M, sinal: D, marcaExtra: A.marca, destinoDevolver: A.destinoDevolver,
aoTerminar: function (N) { E(N || { ok: false, erro: "sem resultado" }); }
});
} catch (N) { E({ ok: false, erro: String((N && N.message) || N) }); }
});
}
function x() {
f = null;
if (g) return;
g = true;
var z;
try { z = o(); } catch (A) { g = false; return; }
b.executarCiclo({ cliente: z, storage: l(), emp: m(), pulados: j, pronto: v, orcar: w }).then(function (A) {
g = false;
var B = b.lerPareamento(l(), m());
if (A.acao === "quieto" || A.acao === "rede" || A.acao === "erro") h++; else h = 0;
if (A.acao === "reparear") p("reparear", A.aviso || "A conexão com o CertamePRO foi revogada. Gere um novo código no CertamePRO.", "erro");
else if (A.acao === "senha") p("senha", A.aviso, "erro");
else if (A.acao === "devolvido") UI.toast("Fila do CertamePRO: orçamento devolvido (certame " + A.certame_id + "). Falta você conferir.", "ok", 9000);
else if (A.acao === "nao-aplicado") UI.toast("Fila do CertamePRO: o certame " + A.certame_id + " já tem orçamento conferido no CertamePRO; nada foi gravado lá. Deixei de lado.", "erro", 9000);
else if (A.acao === "recusado") UI.toast("Fila do CertamePRO: certame " + A.certame_id + " devolvido à fila sem orçamento (" + A.motivo + ").", "erro", 9000);
else if (A.acao === "desistiu") UI.toast("Fila do CertamePRO: o certame " + A.certame_id + " falhou " + b.MAX_TENTATIVAS + " vezes e foi devolvido sem orçamento. Faça à mão.", "erro", 9000);
var C = b.proximaEspera({ base_s: A.base_s || (B && B.consultar_a_cada_s), decisao: { acao: A.acao, espera_s: A.espera_s }, falhasSeguidas: h });
if (A.acao === "ocupado") C = 20;
u(C * 1000);
}, function () { g = false; h++; u(b.INTERVALO_MAX_S * 1000); });
}
function y() {
if (k) return; k = true;
var z = "";
try {
var A = b.consumirFragmento(a.location, a.history);
if (A.presente) {
if (A.codigo) { try { a.sessionStorage.setItem(c, A.codigo); } catch (C) {} }
else UI.toast("O link de pareamento do CertamePRO veio com um código inválido. Gere outro no CertamePRO.", "erro");
}
try { z = a.sessionStorage.getItem(c) || ""; } catch (C) { z = ""; }
} catch (C) {}
if (z) {
var B = 0;
(function C() {
var D = false;
try { D = !!(Auth.usuario() && !UI.el("modal-bg")); } catch (E) {}
if (D && !(Auth.ehAdmin && Auth.ehAdmin())) { try { a.sessionStorage.removeItem(c); } catch (E) {} return; }
if (D) { try { a.sessionStorage.removeItem(c); } catch (E) {} r(z); return; }
if (++B > 1200) return;
setTimeout(C, 500);
})();
}
u(15000);
setInterval(function () { if (!f && !g) u(2000); }, 60000);
}
a.LicitacaoFilaUi = { iniciar: y, abrir: s, confirmarPareamento: r, tick: x, pronto: v, orcar: w };
})(typeof window !== "undefined" ? window : this);
