/*RA:a1303a72152da2f03f3b8bc2c5fd03b7:daf099c5ed773f76bfb0c661bdb0b9e6*/
(function (a) {
"use strict";
if (typeof App === "undefined" || typeof UI === "undefined") return;
var b = function (h) { return Util.esc(String(h == null ? "" : h)); };
var c = 60000;
var d = [
{ id: "preset", rotulo: "Aplicar o preset do edital" },
{ id: "espera", rotulo: "Aguardando a base de preços" },
{ id: "bases", rotulo: "Conferir as bases de preço exigidas" },
{ id: "orcar", rotulo: "Refazer o preço pelas bases exigidas" },
{ id: "bdi", rotulo: "Conferir o BDI" },
{ id: "salvar", rotulo: "Salvar o orçamento" },
{ id: "devolver", rotulo: "Gerar o Excel e devolver ao CertamePRO" }
];
var e = { espera: "·", rodando: "…", ok: "OK", aviso: "!", erro: "X", pulou: "—" };
var f = { espera: "var(--texto-fraco)", rodando: "#1d4ed8", ok: "var(--verde)", aviso: "#b45309", erro: "#b91c1c", pulou: "var(--texto-fraco)" };
function g(h) {
return '<ol class="lic-auto-etapas" style="list-style:none;margin:0;padding:0">' + d.map(function (i) {
var j = h[i.id] || { estado: "espera", detalhe: "" };
return '<li data-etapa="' + i.id + '" data-estado="' + j.estado + '" style="padding:4px 0;font-size:13px">' +
'<b style="display:inline-block;min-width:26px;color:' + f[j.estado] + '">' + e[j.estado] + '</b> ' + b(i.rotulo) +
(j.detalhe ? '<div class="muted" style="font-size:12px;margin-left:30px">' + b(j.detalhe) + '</div>' : '') + '</li>';
}).join("") + '</ol>';
}
App._licAutoLog = function (h, i, j) {
try {
var k = {}; try { k = Auth.usuario() || {}; } catch (m) {}
var l = { id: Util.uid("lau"), quando: Util.agoraISO(), tipo: String(h || ""), usuario: k.email || k.login || "",
orcId: i ? i.id : "", numero: i ? String(i.numero || "") : "", versao: (typeof CONFIG !== "undefined" ? CONFIG.versao : "") };
Object.keys(j || {}).forEach(function (m) { l[m] = j[m]; });
Store.salvar(Auth.empresaId(), "licitacao_auto_log", l);
return l;
} catch (m) { return null; }
};
App._licAutoCtx = function (h) {
var i = this._orcm, j = this, k;
try { if (this._licBasesFatos) this._licBasesFatos(); } catch (o) {}
var l = Licitacao.basesExigidas(h), m = [];
l.forEach(function (o) { if (m.indexOf(o.catId) < 0) m.push(o.catId); });
this._orcm = { modo: "orcamento", orcId: h.id };
try { k = this._orcmCtx({ fontes: m, elaborar: false }); }
finally { this._orcm = i; }
var n = this._licCtxBases();
Object.keys(n).forEach(function (o) { k[o] = n[o]; });
return k;
};
App.licitacaoAutomaticaSePedido = function (h) {
var i = this.orcAtual;
if (!i || i.id !== h || typeof LicitacaoAuto === "undefined" || !LicitacaoAuto.pedeAutomatico(i)) return false;
this.licitacaoAutomatica({ origem: "pacote" });
return true;
};
App.licitacaoAutomatica = function (h) {
h = h || {};
var i = h.origem === "fila";
var j = this, k = (i && h.orc) ? h.orc : this.orcAtual;
if (!k || typeof Licitacao === "undefined" || typeof LicitacaoAuto === "undefined") { if (i && h.aoTerminar) h.aoTerminar({ ok: false, erro: "orçamento não encontrado" }); return; }
var l = function (z) {
if (i) { if (h.aoTerminar) h.aoTerminar({ ok: false, erro: z }); return; }
UI.toast(z, "erro");
};
var m = Licitacao.cfg(k);
if (!m || !m.certamepro) { l("Este orçamento não veio de um pacote do CertamePRO."); return; }
if (this._trialBloqueado && this._trialBloqueado()) { if (i) l("Teste grátis encerrado."); else this._avisoTrial(); return; }
if (Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(k)) { l("Orçamento aprovado: o orçamento automático não roda nele. Crie uma revisão."); return; }
if (this._licAutoRodando) { l("O orçamento automático já está rodando."); return; }
if (h.origem === "botao" && !h.confirmado) {
var n = LicitacaoAuto.contarEditados(k);
UI.modal("Orçar sozinho?",
'<p style="font-size:13px;margin-top:0">O OrçaPRO vai, <b>sem mais perguntas</b>:</p>' +
'<ol style="font-size:13px"><li>aplicar o preset do edital;</li>' +
'<li>refazer o <b>custo</b> dos itens do órgão pelas bases que o edital exige, na competência exigida (o que não casar com segurança <b>fica com o preço do órgão</b>);</li>' +
'<li>conferir o BDI (só avisa se fugir da faixa do TCU);</li>' +
'<li>salvar' + (m.devolverPara ? ' e <b>devolver ao CertamePRO</b>' : '') + '.</li></ol>' +
'<p style="font-size:13px" id="lic-auto-editados"><b>' + n + ' item(ns) com preço já alterado por você ' + (n ? 'serão preservados (não são refeitos)' : '(nenhum)') + '.</b></p>' +
'<p class="muted" style="font-size:12.5px">Descrição, unidade e quantidade dos itens do órgão não mudam. O orçamento fica marcado como “não conferido” até você conferir.</p>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Orçar sozinho", classe: "primary", onClick: function () { UI.fecharModal(); h.confirmado = true; j.licitacaoAutomatica(h); } }
]);
return;
}
this._licAutoRodando = true;
var o = {}, p = Util.clone(k);
if (!p || p === k) { this._licAutoRodando = false; l("Não consegui preparar a cópia de segurança do orçamento. Nada foi feito."); return; }
var q = function (z, A, B) {
o[z] = { estado: A, detalhe: B || "" };
if (i) { try { if (h.aoEtapa) h.aoEtapa(z, A, B || ""); } catch (D) {} return; }
var C = UI.el("lic-auto-corpo"); if (C) C.innerHTML = g(o);
};
var r = function (z, A, B, C) {
j._licAutoRodando = false;
if (i) { if (h.aoTerminar) h.aoTerminar(C || { ok: false, erro: z }); return; }
UI.modal(z, '<div id="lic-auto-corpo">' + g(o) + '</div>' + (A || ""), B || [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
};
var s = function (z) {
if (!i) return z();
var A = j.orcAtual; j.orcAtual = p;
try { return z(); } finally { j.orcAtual = A; }
};
var t = function () {
if (!i || !h.sinal || h.sinal.cancelado !== true) return false;
j._licAutoLog("cancelado", k, { origem: "fila" });
r("O orçamento automático foi cancelado", "", null, { ok: false, erro: "cancelado: tempo esgotado" });
return true;
};
if (!i) UI.modal("Orçamento automático", '<div id="lic-auto-corpo">' + g(o) + '</div>', []);
var u = function (z) { setTimeout(function () { try { z(); } catch (A) { j._licAutoLog("erro", k, { erro: String((A && A.message) || A) }); r("O orçamento automático parou", '<p style="font-size:13px">' + b("Erro inesperado: " + ((A && A.message) || A) + ". Nada foi gravado; o orçamento está como estava.") + "</p>"); } }, 30); };
var v = false, w = (j._licAutoEsperaMs > 0 ? j._licAutoEsperaMs : c);
var x = function (z) {
var A = function () {
try { z(); }
catch (E) {
try { j._licAutoLog("erro", k, { erro: String((E && E.message) || E) }); } catch (F) {}
r("O orçamento automático parou", '<p style="font-size:13px">' + b("Erro inesperado: " + ((E && E.message) || E) + ". Nada foi gravado; o orçamento está como estava.") + "</p>");
}
};
var B = Licitacao.basesExigidas(p);
var C = function () {
if (!B.length) return true;
try { return s(function () { return LicitacaoAuto.situacaoAuto(p, j._licAutoCtx(p)); }).every(function (E) { return E.ok; }); } catch (E) { return true; }
};
var D = a.Atualizacao;
if (C()) { q("espera", "pulou", "a base de preços exigida já está instalada"); A(); return; }
if (!D || !D.varreduraPendente || !D.varreduraPendente()) { q("espera", "pulou", "nenhuma atualização da base em andamento"); A(); return; }
q("espera", "rodando", "a base de preços está sendo atualizada; espero até " + Math.round(w / 1000) + " s");
D.aguardarVarredura(w).then(function (E) {
v = !!(E && E.estouro);
if (v) q("espera", "aviso", "a base ainda estava sendo atualizada depois de " + Math.round(w / 1000) + " s; segui com o que estava instalado");
else q("espera", "ok", "a atualização da base terminou");
A();
}, function () { q("espera", "aviso", "não consegui acompanhar a atualização da base"); A(); });
};
var y = function () {
q("preset", "rodando");
var z = LicitacaoAuto.escolherPreset(LicitacaoAuto.blocoDe(p));
var A = LicitacaoAuto.aplicarPreset(p, z.id, LicitacaoAuto.blocoDe(p), z);
if (!A) { q("preset", "erro", "preset não aplicado"); r("O orçamento automático parou", ""); return; }
q("preset", (z.deduzido || A.avisos.length) ? "aviso" : "ok", A.preset.rotulo + (z.deduzido ? " — " + z.motivo : "") + (A.avisos.length ? " — " + A.avisos.join(" ") : ""));
x(function () {
q("bases", "rodando");
var B = Licitacao.basesExigidas(p), C;
if (t()) return;
try { C = s(function () { return j._licAutoCtx(p); }); } catch (F) { q("bases", "erro", "não montei o acesso às bases: " + ((F && F.message) || F)); r("O orçamento automático parou", '<p style="font-size:13px">Nada foi gravado.</p>'); return; }
var D = s(function () { return LicitacaoAuto.situacaoAuto(p, C); });
var E = D.filter(function (F) { return !F.ok; });
if (!B.length) q("bases", "aviso", "o pacote não traz base de preço exigida: os itens ficam com o preço do órgão");
else if (E.length) q("bases", "aviso", E.map(function (F) { return F.motivo; }).join("; ") + (v ? " (a base de preços ainda estava sendo atualizada: esperei " + Math.round(w / 1000) + " s)" : "") + " — os itens dessas bases ficam com o preço do órgão");
else if (D.some(function (F) { return !!F.aviso; })) q("bases", "aviso", D.map(function (F) { return Licitacao.fmtBase(F.exigida) + (F.aviso ? " (" + F.aviso + ")" : ""); }).join("; "));
else q("bases", "ok", D.map(function (F) { return Licitacao.fmtBase(F.exigida); }).join("; "));
u(function () {
q("orcar", "rodando");
if (t()) return;
var F = s(function () { return LicitacaoAuto.orcar(p, C); });
q("orcar", F.baixa_confianca.length ? "aviso" : "ok",
F.pela_base + " de " + F.itens + " item(ns) pelo código na base exigida; " + F.por_descricao + " por descrição (conferir); " + F.preco_do_orgao_mantido + " com o preço do órgão" +
(F.editados_pelo_usuario ? "; " + F.editados_pelo_usuario + " editado(s) por você, não refeito(s)" : "") +
(F.bases_nao_conferem || []).map(function (Q) { return " — " + Q.base + ": só " + Q.iguais + " de " + Q.itens + " preços do órgão são os da tabela publicada; ficou o preço do órgão nessa base"; }).join(""));
q("bdi", "rodando");
var G = LicitacaoAuto.conferirBdi(p, A.preset.id);
q("bdi", (G.aviso || G.avisoDivergencia) ? "aviso" : "ok", G.percentual != null ? (Util.fmtNum(G.percentual, 2) + "% (mantido, o automático não altera o BDI)" + (G.aviso ? " — " + G.aviso : " — dentro da faixa do TCU") + (G.avisoDivergencia ? " — " + G.avisoDivergencia : "")) : "");
var H = LicitacaoAuto.marcar(p, F, A.preset.id, z);
if (H && h.marcaExtra) Object.keys(h.marcaExtra).forEach(function (Q) { H[Q] = h.marcaExtra[Q]; });
Licitacao.cfg(p).autoAvisos = (A.avisos || []).concat(F.avisos || []).concat(G.aviso ? [G.aviso] : []).concat(G.avisoDivergencia ? [G.avisoDivergencia] : []);
q("salvar", "rodando");
var I = false, J = null;
if (t()) return;
if (i) {
try {
var K = Store.obterOrcamento(Auth.empresaId(), p.id);
var L = j.orcAtual && j.orcAtual.id === p.id;
if (L || !K || String(K.atualizadoEm || "") !== String(k.atualizadoEm || "")) { J = new Error(L ? "a pessoa abriu este orçamento" : "o orçamento mudou no disco"); }
else I = !!Store.salvarOrcamento(Auth.empresaId(), p);
} catch (Q) { J = Q; I = false; }
} else {
j.orcAtual = p;
try { I = j.persistir ? j.persistir({ semBackupModal: true, rotulo: "orçamento automático da licitação" }) : !!Store.salvarOrcamento(Auth.empresaId(), p); }
catch (Q) { J = Q; I = false; }
}
if (!I) {
if (!i) j.orcAtual = k;
q("salvar", "erro", J ? "a gravação falhou (" + String((J && J.message) || J).slice(0, 120) + ")" : (j._iaPorqueNaoGravou ? j._iaPorqueNaoGravou(false, "o orçamento automático") : "o app recusou gravar"));
j._licAutoLog("nao-gravou", k, {});
r("O orçamento automático não foi gravado", '<p style="font-size:13px">O orçamento ficou <b>como estava</b>. Nada foi enviado.</p>', null, { ok: false, erro: J ? String((J && J.message) || J) : "o app recusou gravar" });
return;
}
q("salvar", "ok", "orçamento salvo; marcado como “não conferido por você”");
j._licAutoLog("orcamento-automatico", p, { preset: A.preset.id, presetDeduzido: z.deduzido === true, origem: h.origem || "", itens: F.itens, pelaBase: F.pela_base, precoDoOrgaoMantido: F.preco_do_orgao_mantido });
if (!i) j.render();
if (t()) return;
var M = Licitacao.cfg(p), N = (i && h.destinoDevolver) ? h.destinoDevolver : (M.devolverPara ? Licitacao.destino(M.devolverPara) : null);
var O = function (Q, R, S, T) {
q("devolver", Q, R);
r("Orçamento automático pronto", '<p style="font-size:13px">' + b(S) + '</p>', i ? null : j._licBotoesVolta(p), { ok: false, erro: R, recusar: T || "" });
};
var P = Licitacao.itensSimbolicos ? Licitacao.itensSimbolicos(p) : [];
if (P.length) {
j._licAutoLog("devolucao-bloqueada-simbolico", p, { itens: P.length });
O("aviso", P.length + " itens sem preço do órgão — preencha e use Devolver ao CertamePRO", P.length + " itens sem preço do órgão — preencha e use Devolver ao CertamePRO. O orçamento está salvo e a devolução automática não foi feita. " + Licitacao.textoSimbolicos(P), "sem_preco_do_orgao");
return;
}
if (!Licitacao.temLicitante(M)) {
j._licAutoLog("devolucao-bloqueada-sem-licitante", p, {});
O("aviso", "o certame não informou a empresa licitante: não devolvi", "Este certame não informou a empresa licitante. Orçamento salvo; use o botão Devolver ao CertamePRO, que pergunta qual empresa vai.");
return;
}
if (!N) { O("pulou", "o pacote não traz endereço de devolução", "O orçamento está salvo. Este pacote não tem para onde devolver."); return; }
if (!N.ok) { O("erro", N.erro, "O orçamento está salvo. " + N.erro + " Use o botão “Devolver ao CertamePRO” depois de corrigir."); return; }
if (!N.confiavel) { O("aviso", "destino não reconhecido (" + N.host + "): não envio sozinho", "O orçamento está salvo. O endereço de devolução (" + N.host + ") não é este computador nem o CertamePRO oficial; use o botão “Devolver ao CertamePRO”, que mostra o endereço e pede o seu aval."); return; }
if (!Auth.podeUsar("exportar")) { O("aviso", "exportar é recurso PRO", "O orçamento está salvo. Exportar é recurso PRO; faça upgrade para devolver."); return; }
q("devolver", "rodando", "gerando o Excel e enviando a " + N.host);
j._licDevolverSilencioso(p, N).then(function (Q) {
if (Q.naoAplicado) {
j._licAutoLog("devolucao-nao-aplicada", p, { status: 409, arquivo: Q.nome || "" });
var R = Q.motivoNaoAplicado || "Não aplicado: o CertamePRO não aceitou este orçamento agora; nada foi gravado lá.";
q("devolver", "aviso", R);
r("Orçamento salvo; devolução não aplicada", '<p style="font-size:13px">' + b(R) + '</p>' +
'<p style="font-size:13px">O orçamento <b>está salvo</b> aqui. Nada foi enviado nem alterado no CertamePRO.</p>', i ? null : j._licBotoesVolta(p), { ok: false, status: 409, erro: R, naoAplicado: true });
return;
}
j._licAutoLog("devolucao-automatica", p, { ok: !!Q.ok, etapa: Q.etapa || "", erro: Q.erro || "", arquivo: Q.nome || "", valor: Q.lido ? Q.lido.valor : null });
if (Q.ok) {
q("devolver", "ok", "enviado: " + Q.nome + " — " + j._licTextoFaltaPdf(Q));
var S = "";
try { S = Q.lido ? j._licHtmlDevolucao(Q.nome, Q.lido) : '<p style="font-size:13px">O CertamePRO recebeu <b class="mono">' + b(Q.nome) + "</b>.</p>"; } catch (U) { S = ""; }
r("Orçamento automático devolvido ao CertamePRO", S + j._licBlocoFaltaPdf(Q), i ? null : j._licBotoesVolta(p, true), { ok: true, status: Q.status || 200, nome: Q.nome || "" });
return;
}
if (Q.blob && !i) {
try { var T = document.createElement("a"); T.href = URL.createObjectURL(Q.blob); T.download = Q.nome; document.body.appendChild(T); T.click(); document.body.removeChild(T); setTimeout(function () { URL.revokeObjectURL(T.href); }, 5000); } catch (U) {}
}
q("devolver", "erro", Q.erro);
r("Orçamento salvo, mas não devolvido", '<p style="font-size:13px">' + b(Q.erro) + '</p>' +
'<p style="font-size:13px">O orçamento <b>está salvo</b>' + (Q.blob ? ' e o arquivo <b class="mono">' + b(Q.nome) + '</b> foi baixado' : '') + '. Se o token do certame venceu (vale 12 h), abra o certame de novo no CertamePRO. Quando quiser, use o botão <b>Devolver ao CertamePRO</b> deste orçamento. Nada foi perdido.</p>', null, { ok: false, status: Q.status || 0, erro: Q.erro || "não devolvido", retryAfter: Q.retryAfter || "" });
}).catch(function (Q) {
try { j._licAutoLog("erro-devolucao", p, { erro: String((Q && Q.message) || Q) }); } catch (R) {}
try { q("devolver", "erro", String((Q && Q.message) || Q)); } catch (R) {}
r("Orçamento salvo, mas não devolvido", '<p style="font-size:13px">' + b("Erro inesperado ao devolver: " + ((Q && Q.message) || Q)) + '</p><p style="font-size:13px">O orçamento <b>está salvo</b>. Use o botão <b>Devolver ao CertamePRO</b> deste orçamento. Nada foi perdido.</p>', null, { ok: false, status: 0, erro: String((Q && Q.message) || Q) });
});
});
});
};
u(y);
};
App.licAutoVer = function () {
this._licAutoVer = !this._licAutoVer;
this.render();
if (this._licAutoVer) {
var h = LicitacaoAuto.idsBaixaConfianca(this.orcAtual).length;
UI.toast(h ? h + " linha(s) destacada(s) em laranja: ficaram com o preço do órgão." : "Nenhum item ficou com o preço do órgão.", h ? "aviso" : "ok");
}
};
App.licAutoConferido = function () {
var h = this, i = this.orcAtual;
if (!i || !LicitacaoAuto.automatico(i)) return;
UI.modal("Marcar como conferido?",
'<p style="font-size:13px;margin-top:0">Ao marcar, o aviso “Orçamento montado sozinho — não conferido por você” some, e o Excel devolvido depois leva <b>conferido pelo usuário</b> para o CertamePRO. Marque só depois de olhar os itens de baixa confiança.</p>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Marcar como conferido", classe: "primary", onClick: function () {
UI.fecharModal();
LicitacaoAuto.marcarConferido(i);
h._licAutoVer = false;
var j = h.persistir({ rotulo: "orçamento automático conferido" });
if (!h._gravou(j)) { var k = LicitacaoAuto.automatico(i); if (k) { k.conferido_pelo_usuario = false; delete k.conferido_em; } return; }
h._licAutoLog("conferido", i, {});
h.render();
UI.toast("Marcado como conferido. Ao devolver ao CertamePRO, a marca vai junto.", "ok");
} }
]);
};
})(typeof window !== "undefined" ? window : this);
