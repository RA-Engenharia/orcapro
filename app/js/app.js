/*RA:181458a4df97be7b73160c55e8002a43:aabc58b23d86f49ae32a937bde17f3c2*/
(function (a) {
"use strict";
var b = {
tela: "login",
aba: "planilha",
orcAtual: null,
_addItemEtapaId: null,
_etapasRecolhidas: {},
_idxAberto: (function () { try { return localStorage.getItem("orcapro:idxEtapas") === "1"; } catch (c) { return false; } })(),
_plAbc: (function () { try { var c = localStorage.getItem("orcapro:plAbc"); return (c === "1" || c === "A") ? c : ""; } catch (d) { return ""; } })(),
_plCompacta: (function () { try { return localStorage.getItem("orcapro:plCompacta") === "1"; } catch (c) { return false; } })(),
_plLeitura: (function () { try { return localStorage.getItem("orcapro:plLeitura") !== "0"; } catch (c) { return true; } })(),
etapaRecolhida: function (c, d) {
var e = this._etapasRecolhidas[c];
return !!(e && e[d]);
},
toggleEtapa: function (c) {
var d = this.orcAtual; if (!d) return;
var e = this._etapasRecolhidas[d.id] || (this._etapasRecolhidas[d.id] = {});
if (e[c]) delete e[c]; else e[c] = true;
this._aplicarRecolhidas();
},
expandirEtapa: function (c, d) {
var e = this.orcAtual; if (!e || !c) return;
var f = this._etapasRecolhidas[e.id];
if (!f) return;
if (f[c]) delete f[c];
if (d && f[d]) delete f[d];
},
_aplicarRecolhidas: function () {
var c = this, d = this.orcAtual; if (!d) return;
var e = document.querySelectorAll("[data-etapa-linhas]");
Array.prototype.forEach.call(e, function (h) {
var i = String(h.getAttribute("data-etapa-linhas") || "").split(" ").some(function (j) {
return j && c.etapaRecolhida(d.id, j);
});
if (i) h.classList.add("oculta"); else h.classList.remove("oculta");
});
Array.prototype.forEach.call(document.querySelectorAll("[data-chevron-etapa]"), function (h) {
var i = c.etapaRecolhida(d.id, h.getAttribute("data-chevron-etapa"));
h.textContent = i ? "\u25B8" : "\u25BE";
var j = h.parentNode;
if (j && j.parentNode) {
var k = j.parentNode.className.indexOf("sub") > -1;
Array.prototype.forEach.call(j.parentNode.querySelectorAll("[data-toggle-etapa]"), function (l) {
l.title = (i ? "Expandir" : "Recolher") + (k ? " esta sub etapa" : " esta etapa");
});
}
});
var f = document.querySelector('[data-acao="etapas-recolher-todas"]');
if (f) {
var g = (d.etapas || []).length > 0 && !(d.etapas || []).some(function (h) { return !c.etapaRecolhida(d.id, h.id); });
f.textContent = g ? "\u25BE Expandir todas" : "\u25B8 Recolher todas";
}
try { if (typeof PlFixa !== "undefined") PlFixa.reavaliar(document.getElementById("main")); } catch (h) {}
},
iniciar: function () {
if (!this._dadosProntos) {
if (!this._dadosEsperando) {
this._dadosEsperando = true;
this._cronoRecursosBoot();
this._previaDaUrl();
this.aplicarTema(localStorage.getItem("orcapro:tema") || "light", null);
this.aplicarMovimento(null);
var c = this;
var d = function (u) {
c._dadosProntos = true; c._dadosInfo = u || null;
try { if (u && u.migradas && u.migradas.length) console.info("[store] " + u.migradas.length + " lista(s) passaram do localStorage para o banco do aparelho"); } catch (v) {}
c.iniciar();
};
var e = (typeof Store !== "undefined" && Store.pronto) ? Store.pronto() : null;
if (e && typeof e.then === "function") e.then(d, function () { d(null); });
else d(null);
}
return;
}
Auth.init();
this._ligarRelogioAcesso();
var f = (typeof Janelas !== "undefined" && !/[?&]demo=1/.test(location.search || "")) ? Janelas.lerRota(location.hash || "") : null;
if (!f && typeof Janelas !== "undefined" && Janelas.lerRotaBim && !/[?&]demo=1/.test(location.search || "")) f = Janelas.lerRotaBim(location.hash || "");
if (f) { this._janela = f; try { document.body.classList.add(f.tipo === "bim3d" ? "modo-bim3d" : "modo-janela"); } catch (u) {} }
this._appBim = !f && !/[?&]demo=1/.test(location.search || "") && /[?&]app=bim(&|$)/.test(location.search || "");
if (this._appBim) { try { document.body.classList.add("programa-bim"); document.title = "NativBIM 2027"; } catch (u) {} }
if (/[?&]demo=1/.test(location.search || "")) { return this._iniciarDemo(location.search || ""); }
var g = ((location.hash || "") + (location.search || "")).match(/[?&]t=([a-f0-9]{12,40})/);
if (g && /(^|[#&/])rv\b/i.test(location.hash || location.search || "")) { return this._abrirRVCloud(g[1]); }
var h = (location.hash || "").match(/^#placa=([a-z2-9]{6,16})(?:&pv=1)?(?:&amb=[A-Za-z0-9_.:%,-]{1,400})?(?:&ativo=[A-Za-z0-9_.:%-]{1,200})?$/);
if (h) { return this._abrirPlacaObra(h[1]); }
if (typeof Auth.autoEntrar === "function") { try { Auth.autoEntrar(); } catch (u) {} }
try { this._processarLinkAcesso(); } catch (u) {}
try {
if (typeof Telemetria !== "undefined" && !this._ativandoPorLink && !this._janela) {
var i = this;
if (Telemetria.gate(function () { Telemetria.iniciar(); i.iniciar(); })) return;
Telemetria.iniciar();
}
} catch (u) {}
if (!this._janela) { try { this._conectarNuvemLicenca(); } catch (u) {} }
if (!this._janela && !Auth.usuario()) { try { this._conferirAcessosNaNuvem(); } catch (u) {} }
if (!this._janela) {
try { if (typeof Fotos !== "undefined" && Fotos.iniciar) Fotos.iniciar(); } catch (u) {}
try { if (typeof Gestao !== "undefined" && Gestao._ligarRetornoDeFoto) Gestao._ligarRetornoDeFoto(); } catch (u) {}
}
var j = this;
var k = false;
try {
if (typeof Atualizacao !== "undefined" && Atualizacao.checarAuto && Atualizacao.agendarVarredura && !j._janela && !j._appBim) { Atualizacao.agendarVarredura(); k = true; }
} catch (u) {}
var l = this.carregarBaseSinapi();
if (k) l.then(null, function () { try { Atualizacao._varrFim(); } catch (u) {} });
l.then(function (u) {
console.log("[SINAPI] " + u + " itens (" + Sinapi.competencia + "/" + Sinapi.uf + ")");
if (j.tela === "lista") j.renderFundo();
if (typeof Atualizacao !== "undefined" && Atualizacao.checarAuto && !j._janela && !j._appBim) {
setTimeout(function () { try { Atualizacao.checarAuto(); } catch (v) {} }, 9000);
}
if (typeof Gestao !== "undefined" && Gestao._recuperarPortais && !j._janela && !j._appBim) {
setTimeout(function () {
try {
Gestao._recuperarPortais(function (v) {
if (!v || (!v.ok && !v.falhou)) return;
try {
var w = (typeof PortalSync !== "undefined") ? PortalSync.recado(v) : "";
if (w) UI.toast(String(w).replace(/<[^>]+>/g, ""), v.falhou ? "erro" : "ok");
} catch (x) {}
});
} catch (v) {}
}, 14000);
}
}).catch(function (u) {
console.warn("[SINAPI] não carregou:", u.message);
UI.toast("Base SINAPI não carregou (rode via servidor local).", "erro");
});
this.bindGlobal();
try { this._selCanal(); } catch (u) {}
if (Auth.usuario()) { this.tela = "lista"; }
if (this._janela) return this._iniciarJanela();
try {
var m = Auth.usuario();
if (m) {
try { if (Store.compactarGuardado) Store.compactarGuardado(m.empresaId); } catch (u) {}
var n = Store.saude(m.empresaId);
if (n.usoPct >= 80) {
var o = (n.maiores || [])[0];
UI.toast("" + (typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "")
+ " Armazenamento local em " + n.usoPct + "%"
+ (o ? " — o maior é \"" + o.chave + "\" com " + o.kb + " KB" : "")
+ ". Faça " + (typeof Icones !== "undefined" ? Icones.get("salvar", 15) : "")
+ " Backup agora. (As bases SINAPI não contam neste limite.)", "erro");
}
var p = n.idb || {};
if (p.trancadas && p.trancadas.length) {
UI.toast("⚠ O navegador não entregou o banco de dados deste aparelho, onde estão os seus dados (" + p.trancadas.map(function (u) { return Store.nomeEntidade(u); }).join(", ") + "). Nada foi apagado e nada será gravado por cima. Feche TODAS as janelas do OrçaPRO e abra de novo.", "erro", 16000);
}
if (Store.espaco && !this._avisouEspaco) {
var q = this;
Store.espaco().then(function (u) {
if (!u || !(u.pct >= 80) || q._avisouEspaco) return;
q._avisouEspaco = true;
var v = function (w) { return Math.round(w / 1048576).toLocaleString("pt-BR"); };
UI.toast("⚠ O espaço que o navegador reserva para o OrçaPRO neste aparelho está em " + u.pct + "% (" + v(u.usado) + " de " + v(u.cota) + " MB). Faça 💾 Backup e veja o que ocupa espaço em 🗂 Tabelas › Saúde do armazenamento.", "erro", 14000);
}, function () {});
}
}
} catch (u) {}
try {
if (Auth.usuario()) {
this._avisarIlegiveis(false);
setTimeout(function () { try { if (Auth.usuario()) j._avisarIlegiveis(true); } catch (u) {} }, 2500);
}
} catch (u) {}
try { if (Auth.usuario() && typeof this._cronoSelarPendentesAgendar === "function") this._cronoSelarPendentesAgendar(); } catch (u) {}
try {
if (typeof Licenca !== "undefined") {
var r = Licenca.status();
if (r && r.trial && r.ativo && (r.restanteMs || 0) < 2 * 86400000 && !(typeof Produto !== "undefined" && Produto.semTesteGratis())) {
UI.toast("⏳ Seu teste grátis termina em " + (r.rotulo || "breve") + ". Garanta sua licença (🔑) e não perca o ritmo — seus orçamentos continuam aqui.", "erro");
}
}
} catch (u) {}
var s = null;
try { if (typeof Retomar !== "undefined") s = Retomar.antesDoRender(this); } catch (u) {}
this.render();
try { if (typeof Retomar !== "undefined") Retomar.depoisDoRender(this, s); } catch (u) {}
try { if (typeof Pacote !== "undefined" && Pacote.processarParam) Pacote.processarParam(); } catch (u) {}
try { if (typeof LicitacaoFilaUi !== "undefined" && LicitacaoFilaUi.iniciar) LicitacaoFilaUi.iniciar(); } catch (u) {}
try {
if (/(^|[#&])rv\b/i.test(location.hash || "")) {
if (typeof Gestao !== "undefined" && (Gestao.podeBim ? Gestao.podeBim() : (Gestao.podeGestao && Gestao.podeGestao()))) {
this.view = "bim"; this.render();
var t = function () {
var u = 0, v = setInterval(function () {
u++;
if (window.BIM && BIM.imersivo && BIM.visiveis && BIM.visiveis() > 0) { clearInterval(v); BIM.imersivo("caminhar"); }
else if (u > 48) { clearInterval(v); if (typeof UI !== "undefined") UI.toast("Abra ou gere o modelo 3D e toque em " + (typeof Icones !== "undefined" ? Icones.get("vr", 15) : "") + " RA/RV.", "info"); }
}, 250);
};
if (typeof Carregar !== "undefined" && Carregar.grupo) Carregar.grupo("bim").then(t, t); else t();
} else if (typeof UI !== "undefined") { UI.toast("A RA/RV fica no módulo BIM (plano com Gestão de Obras).", "erro"); }
}
} catch (u) {}
if (typeof AutoUpdate !== "undefined") { setTimeout(function () { AutoUpdate.verificar(); }, 1800); }
try {
if (typeof Licenca !== "undefined") {
if (Licenca.status().trial) Licenca.registrarTeste(function (u, v) { try { j._aposVeredito(u, v); } catch (w) {} });
else Licenca.revalidar(function (u) { if (u && u.bloqueado) { try { j.render(); UI.toast("Licença: " + (u.erro || "ativada em outra máquina."), "erro"); } catch (v) {} } else if (u && (u.mudouEquipe || u.mudouRenovacao)) { try { j.renderFundo(); } catch (v) {} } });
}
} catch (u) {}
try { if (typeof Cobranca !== "undefined") Cobranca.iniciar(); } catch (u) {}
this.checarAtualizacao();
},
_iniciarJanela: function () {
var c = this._janela;
if (c && c.tipo === "bim3d") return this._iniciarJanelaBim3d();
if (!Auth.usuario()) { this._janelaRecado("Entre na janela principal do OrçaPRO para continuar."); return; }
if (!Janelas.podeEditar(Store)) { this._janelaRecado("Esta versão ainda não protege a edição em duas janelas ao mesmo tempo. Use a janela principal."); return; }
this._janelaSemDado = false; this._janelaTexto = "";
this.view = "orcamentos";
this.abrirOrcamento(c.orcId);
if (this.tela !== "editor" || !this.orcAtual) {
if (this._listaIlegivel(Auth.empresaId())) { this._janelaRecado("A lista de orçamentos deste aparelho está ilegível (arquivo corrompido). Feche esta janela e veja o aviso na janela principal."); return; }
var d = null;
try { d = Store.obterOrcamento(Auth.empresaId(), c.orcId); } catch (f) { d = null; }
if (d && this._orcForaDoEscopo(d)) { this._janelaRecado(Auth.msgOrcForaDoEscopo() + " Feche esta janela."); return; }
this._janelaRecado("Este orçamento não foi encontrado nesta máquina (pode ter sido excluído). Feche esta janela."); return;
}
this.aba = c.aba;
if (c.aba === "cronograma") { this._cronoSub = (this._cronoSub && typeof this._cronoSub === "object") ? this._cronoSub : {}; this._cronoSub[this.orcAtual.id] = c.sub || "cronograma"; }
try { document.title = Janelas.titulo(c, this.orcAtual); } catch (f) {}
var e = this;
this._janelaCab(true);
if (!this._janelaOuvindoHash && window.addEventListener) {
this._janelaOuvindoHash = true;
window.addEventListener("hashchange", function () { try { e._janelaHash(); } catch (f) {} });
}
this.render();
setTimeout(function () { try { e.renderFundo(); } catch (f) {} }, 400);
},
_iniciarJanelaBim3d: function () {
var c = this._janela;
var d = this._bim3dMotivo(c.obraId);
if (d) { this._janelaRecado(d); return; }
var e = null;
try { e = Store.obter(Auth.empresaId(), "obras", c.obraId); } catch (h) { e = null; }
Gestao._bimSel = c.obraId;
Gestao._b4Janela3d = true;
try { document.title = "3D · Simulação 4D — " + ((e && e.nome) || "obra"); } catch (h) {}
if (!this._bim3dOuvindoSessao && window.addEventListener) {
this._bim3dOuvindoSessao = true;
var f = this, g = "orcapro:" + Auth.empresaId() + ":equipe";
window.addEventListener("storage", function (h) {
try { if (h && (h.key === "orcapro:sessao" || h.key === g || h.key === null)) f._janelaBim3dRevalidar(); } catch (i) {}
});
}
if (!this._bim3dTeclaF && document.addEventListener) {
this._bim3dTeclaF = true;
document.addEventListener("keydown", function (h) {
var i = h.target || {};
if ((h.key === "f" || h.key === "F") && !h.ctrlKey && !h.metaKey && !h.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(String(i.tagName || "")) && !i.isContentEditable) {
try { if (typeof Gestao !== "undefined" && Gestao._b3TelaCheia) { h.preventDefault(); Gestao._b3TelaCheia(); } } catch (j) {}
}
});
}
this.view = "bim"; this.tela = "gestao"; this.orcAtual = null;
this.render();
},
_bim3dMotivo: function (c) {
if (!Auth.usuario()) return "Entre na janela principal do OrçaPRO para continuar.";
if (typeof Gestao === "undefined" || typeof Gestao.renderBim !== "function") return "O módulo BIM não carregou nesta janela. Feche-a e use o 3D da janela principal.";
if (!this._demo && Gestao.podeGestao && !(Gestao.podeBim ? Gestao.podeBim() : Gestao.podeGestao())) return "O 3D da Simulação 4D é da Gestão de Obras (plano Plus), que esta licença não inclui. Para liberar, renove a licença pela janela principal (🔑). Feche esta janela.";
if (Auth.podeModulo && !Auth.podeModulo("bim")) return "Seu usuário não tem acesso ao módulo BIM. Peça ao administrador da conta, ou feche esta janela.";
var d = null;
try { d = Store.obter(Auth.empresaId(), "obras", c); } catch (e) { d = null; }
if (!d) return "Esta obra não foi encontrada neste aparelho. Feche esta janela e abra o 3D de novo pelo painel da Simulação 4D.";
if (Auth.podeObra && !Auth.podeObra(c)) return "Esta obra não está liberada para o seu usuário. Para ver o 3D dela, peça ao administrador da conta que a libere; para as suas obras, use o painel da Simulação 4D na janela principal. Feche esta janela.";
return "";
},
_janelaBim3dRevalidar: function () {
var c = this._janela;
if (!c || c.tipo !== "bim3d" || this._janelaSemDado) return;
var d = Auth.usuario(), e = d ? String(d.email || "") + "|" + Auth.empresaId() : "";
try { Auth.init(); } catch (i) {}
var f = Auth.usuario(), g = f ? String(f.email || "") + "|" + Auth.empresaId() : "";
var h = (!f || g !== e)
? "A sessão mudou na janela principal (saiu, ou entrou outra pessoa). Feche esta janela e abra o 3D de novo pelo painel da Simulação 4D."
: this._bim3dMotivo(c.obraId);
if (!h) return;
try { if (typeof Gestao !== "undefined" && Gestao._b4JanelaRecusar) { Gestao._b4JanelaRecusar(h); return; } } catch (i) {}
this._janelaRecado(h);
},
_janelaHash: function () {
var c = Janelas.lerRota(location.hash || "");
if (!c) { this._janelaRecado("Este endereço não abre nenhuma parte do orçamento. Feche esta janela e use o botão ⧉ da janela principal."); return; }
var d = this._janela || {};
if (!this._janelaSemDado && c.orcId === d.orcId && c.aba === d.aba && c.sub === d.sub) return;
this._janela = c;
this._iniciarJanela();
},
_janelaRecado: function (c) {
this._janelaSemDado = true;
this._janelaTexto = String(c == null ? "" : c);
this.orcAtual = null; this.tela = "lista";
this._gxDesligar();
try { document.body.classList.remove("foco-crono"); } catch (e) {}
var d = document.getElementById("main");
try { if (typeof PlFixa !== "undefined") PlFixa.antes(d); } catch (e) {}
if (d) {
d.innerHTML = '<div id="jan-recado" class="card" role="status"></div>';
d.firstChild.textContent = this._janelaTexto;
}
try { document.title = "OrçaPRO — janela destacada"; } catch (e) {}
this._janelaCab(false);
},
_janelaCab: function (c) {
var d = this._janela, e = document.getElementById("jan-cab");
if (!d || typeof d !== "object") return;
if (!e && c) {
e = document.createElement("div");
e.id = "jan-cab";
e.innerHTML = '<span class="jan-t"></span><span class="jan-vivo">ao vivo</span><span class="jan-atu"></span><button class="btn sm" type="button" data-jan="principal">Ir para a janela principal</button>';
e.querySelector("button").onclick = function () {
try { if (window.opener && !window.opener.closed) { window.opener.focus(); return; } } catch (p) {}
UI.toast("A janela principal foi fechada. Abra o OrçaPRO pelo atalho de sempre.", "erro");
};
document.body.insertBefore(e, document.body.firstChild);
setInterval(function () {
var p = true;
try { p = !!(window.opener && !window.opener.closed); } catch (r) { p = false; }
var q = e.querySelector(".jan-vivo");
if (q) q.textContent = p ? "ao vivo" : "janela principal fechada — o que gravar aqui só vai para a nuvem e o backup com ela aberta";
if (p) e.className = ""; else e.className = "jan-orfa";
}, 2000);
}
if (!e) return;
var f = !!this._janelaSemDado, g = f ? null : this.orcAtual;
var h = e.querySelector(".jan-t"), i = e.querySelector(".jan-vivo"), j = e.querySelector(".jan-atu");
var k = f ? "Janela destacada" : "Janela destacada · " + Janelas.titulo(d, g);
if (h && h.textContent !== k) h.textContent = k;
if (i) i.hidden = f;
var l = g ? g.atualizadoEm : "", m = false;
if (g && d.aba === "cronograma") {
try {
var n = this._cronoAlvo();
if (n && n.tipo === "plano" && n.plano) { l = n.plano.atualizadoEm || ""; m = true; }
} catch (p) {}
}
var o = g ? Janelas.horaAtualizado(l) : "";
if (j) {
if (j.textContent !== o) j.textContent = o;
j.hidden = !o;
j.title = o ? (m ? "Hora da última gravação do planejamento da obra (é ele que esta janela mostra), feita em qualquer janela"
: "Hora da última gravação deste orçamento, feita em qualquer janela") : "";
}
},
_esperarVisor: function (c) {
if (typeof RvVisor !== "undefined" || typeof Carregar === "undefined" || !Carregar.temGrupo || !Carregar.temGrupo("bim") || Carregar.pronto("bim")) return false;
if (this._visorEsperou) return false;
this._visorEsperou = true;
Carregar.comEspera("bim", "Abrindo o projeto 3D…").then(c, c);
return true;
},
_abrirPlacaObra: function (c) {
var d = this;
if (this._esperarVisor(function () { d._abrirPlacaObra(c); })) return;
if (typeof RvVisor !== "undefined" && RvVisor.abrirPlaca) return RvVisor.abrirPlaca(c, this);
return this._abrirRVCloud("");
},
_abrirRVCloud: function (c) {
var d = this;
if (c && this._esperarVisor(function () { d._abrirRVCloud(c); })) return;
if (c && typeof RvVisor !== "undefined" && RvVisor.abrir) return RvVisor.abrir(c, this);
document.title = "Projeto 3D";
document.body.innerHTML = '<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;background:#0b1a2b;color:#dbe8f5;font-family:Inter,system-ui,sans-serif">' +
'O visualizador deste link não carregou por completo. Recarregue a página; se continuar, avise quem enviou o link.</div>';
},
_rvReunBadge: function (c) {
var d = document.getElementById("rv-reun"); if (!d) return;
var e = (typeof BIM !== "undefined" && BIM.reuniao && BIM.reuniao.ativa);
if (e) { d.textContent = "👥 " + (c || 1) + " — sair"; d.style.background = "rgba(10,29,57,.94)"; d.style.borderColor = "#3a88ff"; }
else { d.textContent = "" + (typeof Icones !== "undefined" ? Icones.get("pessoas", 15) : "") + " Reunião"; d.style.background = "rgba(22,115,74,.94)"; d.style.borderColor = "#1c7a4a"; }
var f = document.getElementById("rv-audio"); if (f) { f.style.display = e ? "block" : "none"; if (!e) b._rvAudioBadge(false); }
},
_rvAudioBadge: function (c) {
var d = document.getElementById("rv-audio"); if (!d) return;
if (c) { d.textContent = "" + (typeof Icones !== "undefined" ? Icones.get("microfone", 15) : "") + " Áudio ligado"; d.style.background = "rgba(22,163,74,.94)"; d.style.borderColor = "#16a34a"; }
else { d.textContent = "" + (typeof Icones !== "undefined" ? Icones.get("microfone", 15) : "") + " Áudio"; d.style.background = "rgba(10,29,57,.94)"; d.style.borderColor = "#3a88ff"; d.style.boxShadow = "none"; }
},
_rvReuniao: function (c) {
var d = this;
var e = {}; try { e = JSON.parse(localStorage.getItem("orcapro:rv:guest") || "{}"); } catch (k) {}
function f(k) { var l = 0, m = String(k || "eng"); for (var n = 0; n < m.length; n++) l = (l * 31 + m.charCodeAt(n)) >>> 0; var o = l % 360; return "hsl(" + o + ",42%,38%)"; }
function g(k) {
var l = /hsl\((\d+),(\d+)%?,(\d+)%?\)/.exec(k); if (!l) return "#2e6f9e";
var m = +l[1] / 360, n = +l[2] / 100, o = +l[3] / 100;
function p(r) { var s = (r + m * 12) % 12; var t = n * Math.min(o, 1 - o); var u = o - t * Math.max(-1, Math.min(s - 3, Math.min(9 - s, 1))); return Math.round(u * 255); }
function q(r) { var s = r.toString(16); return s.length < 2 ? "0" + s : s; }
return "#" + q(p(0)) + q(p(8)) + q(p(4));
}
function h() {
var k = document.getElementById("rv-reun-ov"); if (k) k.remove();
k = document.createElement("div"); k.id = "rv-reun-ov";
k.style.cssText = "position:fixed;inset:0;z-index:2147483600;background:rgba(4,12,22,.86);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,sans-serif";
k.innerHTML =
'<div style="background:#0a1d39;border:1px solid #25364d;border-radius:16px;max-width:360px;width:100%;padding:20px;color:#dbe8f5">' +
'<b style="font-size:15px">' + (typeof Icones !== 'undefined' ? Icones.get('pessoas', 15) : '') + ' Entrar na reunião</b>' +
'<p style="font-size:12.5px;color:#9fb2c8;margin:8px 0 14px">Todo mundo com este link se vê dentro do modelo. Seu nome e telefone aparecem na camisa do seu avatar (até 20 pessoas).</p>' +
'<label style="font-size:12px;color:#9fb2c8">Seu nome *</label>' +
'<input id="rvr-nome" value="' + (d._escAttr(e.nome || "")) + '" placeholder="Como os outros te veem" style="width:100%;box-sizing:border-box;margin:4px 0 12px;padding:10px;border-radius:9px;border:1.5px solid #24435f;background:#0b1e33;color:#eaf2fb;font-size:14px">' +
'<label style="font-size:12px;color:#9fb2c8">Você é</label>' +
'<div style="display:flex;gap:8px;margin:4px 0 12px"><button type="button" data-sx="h" class="rvr-sx" style="flex:1;padding:9px;border-radius:9px;border:1.5px solid #24435f;background:#0b1e33;color:#eaf2fb;font-size:13px;cursor:pointer">' + (typeof Icones !== 'undefined' ? Icones.get('capacete', 15) : '') + ' Homem</button><button type="button" data-sx="m" class="rvr-sx" style="flex:1;padding:9px;border-radius:9px;border:1.5px solid #24435f;background:#0b1e33;color:#eaf2fb;font-size:13px;cursor:pointer">👷‍♀️ Mulher</button></div>' +
'<label style="font-size:12px;color:#9fb2c8">Telefone (aparece na camisa)</label>' +
'<input id="rvr-tel" value="' + (d._escAttr(e.tel || "")) + '" placeholder="(00) 00000-0000" inputmode="tel" style="width:100%;box-sizing:border-box;margin:4px 0 16px;padding:10px;border-radius:9px;border:1.5px solid #24435f;background:#0b1e33;color:#eaf2fb;font-size:14px">' +
'<div style="display:flex;gap:8px"><button type="button" id="rvr-ok" style="flex:1;padding:11px;border-radius:9px;border:0;background:#16a34a;color:#fff;font-size:14px;font-weight:700;cursor:pointer">' + (typeof Icones !== 'undefined' ? Icones.get('foguete', 15) : '') + ' Entrar</button><button type="button" id="rvr-cancel" style="padding:11px 14px;border-radius:9px;border:1.5px solid #24435f;background:transparent;color:#cbd8e6;font-size:14px;cursor:pointer">Cancelar</button></div>' +
'</div>';
document.body.appendChild(k);
var l = e.sexo === "m" ? "m" : "h";
function m() { var n = k.querySelectorAll(".rvr-sx"); for (var o = 0; o < n.length; o++) { var p = n[o].getAttribute("data-sx") === l; n[o].style.background = p ? "#16a34a" : "#0b1e33"; n[o].style.borderColor = p ? "#16a34a" : "#24435f"; } }
m();
k.addEventListener("click", function (n) {
if (n.target === k || n.target.id === "rvr-cancel") { k.remove(); return; }
var o = n.target.closest ? n.target.closest(".rvr-sx") : null;
if (o) { l = o.getAttribute("data-sx"); m(); return; }
if (n.target.id === "rvr-ok") {
var p = (document.getElementById("rvr-nome").value || "").trim();
var q = (document.getElementById("rvr-tel").value || "").trim();
if (p.length < 2) { alert("Diga seu nome pra reunião."); return; }
try { localStorage.setItem("orcapro:rv:guest", JSON.stringify({ nome: p, tel: q, sexo: l })); } catch (t) {}
e = { nome: p, tel: q, sexo: l };
var r = g(f(p));
var s = false;
try { s = BIM.reuniao.entrar({ sala: c, nome: p, tel: q, sexo: l, c1: r, c2: "#f59e0b", esc: "normal", logo: "" }); } catch (t) {}
if (s) { k.remove(); d._rvReunBadge(1); }
else alert("Não consegui conectar na reunião (sem internet?). O modelo segue normal.");
}
});
}
var i = document.getElementById("rv-reun");
if (i) i.onclick = function () {
if (typeof BIM === "undefined" || !BIM.reuniao) return;
if (BIM.reuniao.ativa) { if (confirm("Sair da reunião?")) { BIM.reuniao.sair(); d._rvReunBadge(0); } }
else h();
};
var j = document.getElementById("rv-audio");
if (j) j.onclick = function () {
if (typeof BIM === "undefined" || !BIM.reuniao || !BIM.reuniao.ativa) return;
if (BIM.reuniao.audioAtiva) { BIM.reuniao.audioSair(); d._rvAudioBadge(false); }
else { j.textContent = "" + (typeof Icones !== "undefined" ? Icones.get("microfone", 15) : "") + " Ativando…"; BIM.reuniao.audioEntrar(); }
};
},
_escAttr: function (c) { return String(c == null ? "" : c).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); },
_iniciarDemo: function (c) {
var d = (c.match(/[?&]aba=([a-z]+)/) || [])[1] || "planilha";
function e(o) {
var p = c.match(new RegExp("[?&]" + o + "=([^&]+)"));
if (!p) return "";
try { return decodeURIComponent(p[1].replace(/\+/g, " ")).trim().slice(0, 60); }
catch (q) { return ""; }
}
var f = e("empresa"), g = e("obra");
Auth._usuario = { empresaId: "demo", empresa: f || "Construtora Modelo", email: "demo@orcapro.app", plano: "PRO" };
try {
if (typeof Empresa !== "undefined") Empresa.salvar({
nome: f || "Construtora Modelo Ltda", cnpj: "00.000.000/0001-00", responsavel: "Eng. João da Silva",
titulo: "Engenheiro Civil", crea: "CREA-MG 000000", registroNacional: "0000000000",
cidade: "Uberlândia / MG", contato: "contato@construtoramodelo.com.br"
});
} catch (o) {}
try { this.orcAtual = (typeof OrcDemo !== "undefined") ? OrcDemo.build() : Orcamento.novo({}); }
catch (o) { this.orcAtual = Orcamento.novo({}); }
this._demo = true;
this.tela = "editor";
this.aba = d;
this._demoCasa = typeof Demo3d !== "undefined" && Demo3d.ehDemo3d(c);
if (this._demoCasa) Demo3d.instalarTrava(window);
try { if (typeof DemoGestao !== "undefined") DemoGestao.seed({ obra: g }); } catch (o) {}
var h = null;
try { if (typeof CplproUI !== "undefined" && CplproUI.demonstracao) h = CplproUI.demonstracao(c); } catch (o) {}
var i = (c.match(/[?&]view=([a-z]+)/) || [])[1];
if (!i && h && h.aplicar) i = "cplpro";
var j = (i && !this.viewValida(i) && this.VIEW_ACOES[i]) ? i : null;
if (i && !this.viewValida(i)) i = null;
if (this._demoCasa) i = "bim";
if (i && i !== "orcamentos" && typeof Gestao !== "undefined") { this.view = i; this.tela = "gestao"; }
if (!i && !/[?&]aba=/.test(c) && typeof Gestao !== "undefined") { this.view = "dashboard"; this.tela = "gestao"; }
this.bindGlobal();
this.render();
if (this._demoCasa) Demo3d.iniciar();
if (j) { var k = this; setTimeout(function () { try { k.irPara(j); } catch (o) {} }, 0); }
var l = this;
this.carregarBaseSinapi().then(function () {
if (!l._demo || (typeof Auth === "undefined") || Auth.empresaId() !== "demo") return;
if (l._demoCasa) return;
try {
if (typeof ObraDemo !== "undefined" && typeof LastPlanner !== "undefined" && typeof Orcamento !== "undefined") {
ObraDemo.criar();
}
} catch (p) {
try { ObraDemo.remover({ apagarMexidos: true }); } catch (q) {}
}
var o = document.activeElement;
if (!document.querySelector(".modal-bg") && !(o && /INPUT|SELECT|TEXTAREA/.test(o.tagName))) l.render();
}).catch(function () {});
var m = (c.match(/[?&]print=([a-z]+)/) || [])[1];
if (m) { var n = this; setTimeout(function () { try { if (m === "laudo") n.gerarLaudo(); else if (m === "proposta") n.gerarProposta(); else if (m === "relatorio") n.gerarRelatorio(); } catch (o) {} }, 500); }
},
_acessoTerminou: function () {
if (this.tela === "login" || typeof Auth === "undefined" || !Auth.conferirAcesso || !Auth.usuario()) return false;
var c = "";
try { c = Auth.conferirAcesso(); } catch (d) { c = ""; }
if (!c) return false;
this.tela = "login"; this.orcAtual = null;
try { if (typeof UI !== "undefined" && UI.fecharModal) UI.fecharModal(); } catch (d) {}
try { if (typeof Tour !== "undefined" && Tour.fechar) Tour.fechar(); } catch (d) {}
try { UI.toast(c, "erro", 8000); } catch (d) {}
return true;
},
_ligarRelogioAcesso: function () {
if (this._relogioAcesso || typeof setInterval !== "function") return;
var c = this;
this._relogioAcesso = setInterval(function () {
try { if (c._acessoTerminou()) c.render(); } catch (d) {}
}, 60000);
try { if (this._relogioAcesso && this._relogioAcesso.unref) this._relogioAcesso.unref(); } catch (d) {}
},
_orcsDaTela: function (c) {
return (typeof Auth !== "undefined" && Auth.filtrarOrcamentos) ? Auth.filtrarOrcamentos(c) : c;
},
_orcForaDoEscopo: function (c) {
return !!(c && typeof Auth !== "undefined" && Auth.podeOrcamento && !Auth.podeOrcamento(c));
},
_orcRestauroForaDoEscopo: function (c) {
if (!this._orcForaDoEscopo(c && c.id ? c : { id: "" })) return false;
try { UI.toast("O orçamento desta planilha não está ligado a nenhuma obra liberada para o seu usuário — por isso não dá para recuperá-lo por aqui. Peça ao administrador.", "erro", 10000); } catch (d) {}
return true;
},
_orcNovoRecusado: function () {
var c = (typeof Auth !== "undefined" && Auth.orcNovoRestrito) ? Auth.orcNovoRestrito() : "";
if (!c) return false;
try { UI.toast(c, "erro", 10000); } catch (d) {}
return true;
},
_orcEscopoNaTela: function () {
var c = this.orcAtual;
if (!c || typeof Auth === "undefined" || !Auth.obrasPermitidas || !Auth.podeOrcamento) return true;
var d = Auth.obrasPermitidas();
if (d === null) return true;
var e = (Auth.usuario && Auth.usuario()) || {};
var f = String(c.id) + "|" + String(e.empresaId || "") + "|" + String(e.usuarioId || "") + "|" + String(d);
if (this._orcEscopoVisto === f) return true;
if (!Auth.podeOrcamento(c)) return false;
this._orcEscopoVisto = f;
return true;
},
render: function () {
if (this._relJanelaFora && this._relOcupado()) { this._relerDeverRender(true); return; }
if (this._relCliqueNoMeio && this._relPonteiro()) { this._relerDeverRender(); this._relDeviaClique = true; return; }
this._rtok = (this._rtok || 0) + 1;
try { document.body.classList.remove("foco-crono"); } catch (J) {}
try { if (typeof PlFixa !== "undefined") PlFixa.antes(document.getElementById("main")); } catch (J) {}
if (this._janela) {
if (this._janelaSemDado) { this._janelaRecado(this._janelaTexto); return; }
try { this._janelaCab(false); } catch (J) {}
}
var c = UI.el("topbar");
var d = UI.el("main");
var e = UI.el("sidebar");
var f = document.querySelector(".app");
this._acessoTerminou();
if (this.tela === "login" || !Auth.usuario()) {
if (f) { f.classList.add("tela-login"); f.classList.remove("com-sidebar"); }
c.innerHTML = ""; c.style.display = "none";
if (e) e.innerHTML = "";
this._gxDesligar();
d.innerHTML = UI.renderLogin();
return;
}
if (f) f.classList.remove("tela-login");
c.style.display = "flex";
var g = (typeof PreviewCli !== "undefined") ? PreviewCli.faixaHtml() : "";
c.innerHTML = UI.renderTopbar(Auth.usuario());
var h = document.querySelectorAll(".previa-faixa");
for (var i = 0; i < h.length; i++) {
if (h[i].parentNode) h[i].parentNode.removeChild(h[i]);
}
if (g) {
var j = document.createElement("div");
j.innerHTML = g;
c.parentNode.insertBefore(j.firstChild, c.nextSibling);
}
if (d) d.style.paddingBottom = g ? "56px" : "";
try {
var k = document.getElementById("produto-aviso");
if (k && k.parentNode) k.parentNode.removeChild(k);
var l = (!this._demo && typeof Produto !== "undefined" && typeof Perfis !== "undefined" && Produto.avisoDominioNovo) ? Produto.avisoDominioNovo(Perfis.idGravado()) : null;
var m = false; try { m = sessionStorage.getItem("orcapro:aviso-cplpro") === "1"; } catch (J) {}
if (l && !m) {
var n = document.createElement("div");
n.id = "produto-aviso"; n.setAttribute("role", "status");
n.style.cssText = "display:flex;align-items:center;gap:10px;justify-content:center;padding:6px 12px;font-size:12.5px;background:rgba(29,79,140,.1);border-bottom:1px solid rgba(29,79,140,.25)";
n.innerHTML = '<span>' + Util.esc(l.texto) + '</span> <a href="' + Util.esc(l.url) + '" target="_blank" rel="noopener" style="font-weight:600">Abrir o CPLPRO</a>' +
'<button type="button" aria-label="Dispensar o aviso" title="Dispensar" style="border:0;background:none;cursor:pointer;font-size:15px;line-height:1" onclick="try{sessionStorage.setItem(&#39;orcapro:aviso-cplpro&#39;,&#39;1&#39;)}catch(e){}if(this.parentNode&&this.parentNode.parentNode)this.parentNode.parentNode.removeChild(this.parentNode)">×</button>';
c.parentNode.insertBefore(n, c.nextSibling);
}
} catch (J) {}
if (typeof Produto !== "undefined" && Produto.ehCplpro() && !this._demo) {
var o = []; try { if (typeof Licenca !== "undefined" && Licenca.modulosExtras) o = Licenca.modulosExtras(); } catch (J) {}
var p = ""; try { if (typeof Perfis !== "undefined" && Perfis.idGravado) p = Perfis.idGravado(); } catch (J) {}
if (!Produto.temAcesso({ extras: o, perfilGravado: p, demo: false })) {
if (e) e.innerHTML = "";
if (f) f.classList.remove("com-sidebar");
d.innerHTML = Produto.telaSemAcesso();
return;
}
}
if (!this._guiaSemeado && Auth.usuario()) {
this._guiaSemeado = true;
try { if (typeof OrcGuiaUI !== "undefined") OrcGuiaUI.semearModelos(); } catch (J) {}
try { if (typeof OrcGuiaUI !== "undefined") OrcGuiaUI.interesseVerificar(this); } catch (J) {}
}
if (!this._tourTentado && !this._demoCasa) {
this._tourTentado = true;
var q = this;
setTimeout(function () {
try {
if (q.tela === "login" || !Auth.usuario()) return;
if (q._appBim) return;
if (typeof OrcGuiaUI !== "undefined" && OrcGuiaUI.interessePendente(q)) return;
if (typeof Tour !== "undefined") Tour.iniciar();
} catch (J) {}
}, 900);
}
var r = typeof Gestao !== "undefined" && (this._demo || Gestao.podeGestao());
var s = typeof Gestao !== "undefined" && !this._demo && !!Gestao.soModela && Gestao.soModela();
var t = typeof Gestao !== "undefined" && (Gestao.podeGestaoComprada ? Gestao.podeGestaoComprada() : r);
var u = (typeof Produto !== "undefined" && !this._demo) ? Produto.moduloInicial() : "";
if (u && Auth.podeModulo && !Auth.podeModulo(u)) u = "";
var v = this.view || (this._appBim ? "bim" : "") || u || (s ? "bim" : (t && !this._demo && (!Auth.podeModulo || Auth.podeModulo("dashboard")) ? "dashboard" : "orcamentos"));
try { if (typeof TesteModuloUI !== "undefined" && TesteModuloUI.pintar) setTimeout(function () { try { TesteModuloUI.pintar(); } catch (J) {} }, 0); } catch (J) {}
if (!this.viewValida(v)) { v = this.viewPadrao(); this.view = v; }
if (s) {
} else if (typeof Gestao !== "undefined" && !this._demo && !Gestao.podeGestao()) {
if (v !== "orcamentos") { v = "orcamentos"; this.view = "orcamentos"; }
if (Auth.podeModulo && !Auth.podeModulo("orcamentos")) {
var w = typeof Perfis !== "undefined" && Perfis.permite && !Perfis.permite("orcamentos");
var x = !Auth.ehAdmin || Auth.ehAdmin();
if (w && x) {
try {
UI.toast("A licença atual não dá acesso à Gestão, e o perfil desta empresa não usa o módulo Orçamentos. Renove para voltar a usar o sistema.", "erro");
if (typeof Gestao !== "undefined" && Gestao._upsell) Gestao._upsell();
} catch (J) {}
} else {
try { UI.toast("Seu usuário não tem acesso ao módulo Orçamentos, e a licença atual não dá acesso à Gestão. Fale com o administrador da conta.", "erro"); } catch (J) {}
Auth.logout(); this.tela = "login"; this.orcAtual = null;
}
}
} else if (r && Auth.podeModulo && !Auth.podeModulo(v)) {
v = Auth.podeModulo("dashboard") ? "dashboard" : "orcamentos";
this.view = v;
}
if (e) {
if (typeof Gestao === "undefined") { e.innerHTML = ""; if (f) f.classList.remove("com-sidebar"); }
else {
e.innerHTML = Gestao.renderSidebar(v);
if (f) f.classList.add("com-sidebar");
if (Gestao._aplicarFoco) Gestao._aplicarFoco();
if (Gestao.menuMontar) Gestao.menuMontar();
}
}
if (s && Gestao._trancadoModela && Gestao._trancadoModela(v)) {
this._gxDesligar();
d.innerHTML = Gestao.renderTrancadoModela(v);
return;
}
if (v !== "orcamentos" && typeof Gestao !== "undefined") {
var y = Gestao.render(v), z = !!(y && String(y).trim());
this._gxDesligar();
var A = ""; try { A = (typeof TesteModuloUI !== "undefined" && TesteModuloUI.faixa) ? TesteModuloUI.faixa(v) : ""; } catch (J) { A = ""; }
d.innerHTML = z ? A + this._avisosDadoGestao() + y : this._viewVazia(v);
if (z && Gestao.afterRender) Gestao.afterRender(v);
return;
}
if (this.tela === "editor" && this.orcAtual && !this._orcEscopoNaTela()) {
this.orcAtual = null; this.tela = "lista";
try { UI.toast(Auth.msgOrcForaDoEscopo(), "erro", 9000); } catch (J) {}
}
if (this.tela === "editor" && this.orcAtual) {
if (this.aba === "cronograma") { try { document.body.classList.add("foco-crono"); } catch (J) {} }
var B = !!document.querySelector("#orc-ed-cab .mod-mais-menu:not([hidden])");
d.innerHTML = UI.renderEditor(this.orcAtual, this.aba);
try { if (typeof PlFixa !== "undefined") PlFixa.depois(d, this.orcAtual.id); } catch (J) {}
if (B) {
var C = document.querySelector("#orc-ed-cab .mod-mais-menu"), D = document.querySelector("#orc-ed-cab .mod-mais-bt");
if (C) C.hidden = false;
if (D) D.setAttribute("aria-expanded", "true");
}
if (this.aba === "insumos") this._ligarFiltroInsumos();
if (this.aba === "cronograma") this._cronoGanttLigar(); else this._gxDesligar();
} else {
this.tela = "lista";
var E = Sinapi.resumo();
var F = (this._estados || []).map(function (J) { return String(J.uf).toUpperCase(); })
.filter(function (J, K, L) { return J && L.indexOf(J) === K; }).sort();
if (!this._estados && !this._carregandoEstadosLista && this._carregarEstados) {
this._carregandoEstadosLista = true;
var G = this;
this._carregarEstados().then(function () { G.renderFundo(); }, function () {});
}
var H = { competencia: E.competencia, uf: E.uf, total: E.total,
personalizada: Store.temBaseSinapi(Auth.empresaId()), ufs: F };
this._gxDesligar();
var I = this._orcsDaTela(Store.listarOrcamentos(Auth.empresaId()));
H.escopoObras = !!(Auth.obrasPermitidas && Auth.obrasPermitidas() !== null);
H.ilegiveis = this._ilegiveisTravando(Auth.empresaId(), false);
H.admin = this._ehAdminAqui();
H.pausa = this._bkpPausa(Auth.empresaId());
H.pausaAntes = H.pausa ? this._antesDeTxt(H.pausa.desde) : "";
d.innerHTML = UI.renderLista(I, H);
this._ligarFiltroLista();
}
},
_propComercialBotoes: function (c, d) {
if (typeof Proposta === "undefined" || !Proposta.estadoComercial || !c || !c.id) return d ? null : "";
var e = Proposta.estadoComercial(c);
var f = Proposta.validade(c, Util.agoraISO());
var g = "";
if (e === "aceita") g = '<span class="g-pill" style="background:#16a34a22;--gp-t:#0f7234;--gp-td:#1ac258;font-weight:700">Cliente aceitou</span>';
else if (e === "recusada") g = '<span class="g-pill" style="background:#dc262622;--gp-t:#bb1e1e;--gp-td:#ea7e7e;font-weight:700">Cliente recusou</span>';
else if (e === "enviada") {
g = '<span class="g-pill" style="background:' + (f.vencida ? "#dc262622;color:#dc2626" : "#0f274022;color:#0f2740") + ';font-weight:700">'
+ "Enviada " + Util.esc(Proposta.dataBR(c.propostaEm))
+ (f.temData ? (f.vencida ? " · vencida" : (f.faltam != null && f.faltam <= 3 ? " · vence em " + f.faltam + "d" : "")) : "") + "</span>";
}
var h = "";
var i = null;
try { i = c.clienteId ? Store.obter(Auth.empresaId(), "clientes", c.clienteId) : null; } catch (n) {}
var j = Proposta.telefoneCliente(c, i);
if (j) {
var k = Proposta.diasDesdeEnvio(c, Util.agoraISO());
var l = (e === "enviada" && k != null && k >= 5);
h = '<button class="btn sm" data-acao="proposta-whatsapp" title="'
+ (l ? "Enviada há " + k + " dias sem resposta — abre a conversa com uma cobrança educada"
: "Abre a conversa no WhatsApp com o texto pronto (o PDF você anexa)") + '">'
+ (typeof Icones !== "undefined" ? Icones.get("celular", 15) : "")
+ (l ? "Cobrar (" + k + "d)" : "WhatsApp") + "</button>";
}
var m = (e === "rascunho")
? '<button class="btn sm" data-acao="proposta-enviada" title="Registra que a proposta foi ao cliente. É esta data que vale a validade e o funil de conversão.">'
+ (typeof Icones !== "undefined" ? Icones.get("enviar", 15) : "") + "Marcar como enviada</button>"
: '<button class="btn sm" data-acao="proposta-resposta" title="O que o cliente respondeu">'
+ (typeof Icones !== "undefined" ? Icones.get("check", 15) : "") + (e === "enviada" ? "Resposta do cliente" : "Alterar resposta") + "</button>";
if (d) return { selo: g, botoes: [h, m].filter(Boolean).map(function (n) { return n.replace('class="btn sm', 'class="btn'); }) };
return g + h + m;
},
abrirPropostaWhatsApp: function () {
var c = this.orcAtual; if (!c) return;
var d = null;
try { d = c.clienteId ? Store.obter(Auth.empresaId(), "clientes", c.clienteId) : null; } catch (l) {}
var e = Proposta.telefoneCliente(c, d);
if (!e) { UI.toast("Este cliente não tem telefone: preencha em Gestão › Clientes ou no contato do orçamento.", "erro"); return; }
var f = (typeof Empresa !== "undefined" && Empresa.dados) ? Empresa.dados() : {};
var g = Proposta.enviada(c);
var h = Proposta.diasDesdeEnvio(c, Util.agoraISO());
var i = g && h != null && h >= 5 && Proposta.estadoComercial(c) === "enviada";
var j = i ? Proposta.textoFollowUp(c, Util.agoraISO()) : Proposta.textoWhatsApp(c, f, Util.agoraISO());
var k = this;
UI.modal(i ? "Cobrar a resposta no WhatsApp" : "Enviar pelo WhatsApp",
'<p class="muted" style="margin:0 0 8px">Abre a conversa com este texto. <b>O PDF você anexa na conversa</b> — '
+ "o WhatsApp não aceita anexo por link.</p>"
+ '<div class="field"><label>Para</label><input value="+' + Util.esc(e) + '" readonly></div>'
+ '<div class="field"><label>Mensagem (dá para editar antes de abrir)</label><textarea id="pw-txt" rows="8">' + Util.esc(j) + "</textarea></div>"
+ (!g ? '<label style="display:flex;gap:8px;align-items:center;font-size:12.5px;cursor:pointer">'
+ '<input type="checkbox" id="pw-marcar" checked> Marcar a proposta como <b>enviada hoje</b> (é o que faz a validade e o funil contarem)</label>' : ""),
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Abrir WhatsApp", classe: "primary", onClick: function () {
var l = (UI.el("pw-txt") || {}).value || j;
var m = !g && !!(UI.el("pw-marcar") || {}).checked;
var n = Proposta.linkWhatsApp(e, l);
UI.fecharModal();
if (m) {
Proposta.registrarEnvio(c, { canal: "whatsapp", quando: Util.agoraISO(), por: (Empresa.nomeUsuario && Empresa.nomeUsuario()) || "" });
var o = k.persistir(); k.render();
if (k._gravou(o)) UI.toast("Proposta marcada como enviada hoje.", "ok");
}
try { window.open(n, "_blank", "noopener"); } catch (p) { location.href = n; }
} }]);
},
_COMERCIAL_PADRAO: ["condicoesPagamento", "prazoExecucao", "validadeProposta", "validadeDias", "garantia", "incluso", "excluso",
"premissas", "metodologia", "respContratada", "respContratante"],
_TEXTOS_PROPOSTA_ED: { premissas: "ed-prem", metodologia: "ed-met", respContratada: "ed-respcda", respContratante: "ed-respcte" },
_comercialPadrao: function () {
try { return (Store.lerPrefs(Auth.empresaId()) || {}).comercialPadrao || null; } catch (c) { return null; }
},
salvarComercialPadrao: function () {
var c = {};
var d = { condicoesPagamento: "ed-pag", prazoExecucao: "ed-prazo", validadeProposta: "ed-val",
garantia: "ed-gar", incluso: "ed-inc", excluso: "ed-exc",
premissas: "ed-prem", metodologia: "ed-met", respContratada: "ed-respcda", respContratante: "ed-respcte" };
for (var e in d) if (Object.prototype.hasOwnProperty.call(d, e)) c[e] = (UI.el(d[e]) || {}).value || "";
for (var f in this._TEXTOS_PROPOSTA_ED) {
if (Object.prototype.hasOwnProperty.call(this._TEXTOS_PROPOSTA_ED, f)) c[f] = Orcamento.normalizarTextoComercial(f, c[f]);
}
var g = String((UI.el("ed-valdias") || {}).value == null ? "" : (UI.el("ed-valdias") || {}).value).trim();
c.validadeDias = (g === "" && Orcamento.ehCertame(this.orcAtual)) ? null : Util.numMaquina((UI.el("ed-valdias") || {}).value);
try {
var h = Store.lerPrefs(Auth.empresaId()) || {};
h.comercialPadrao = c; h.comercialPadraoEm = Util.agoraISO();
Store.salvarPrefs(Auth.empresaId(), h);
} catch (i) { UI.toast("Não consegui guardar: " + (i.message || i), "erro"); return; }
UI.toast("Padrão da empresa guardado. Ele aparece como opção nos próximos orçamentos.", "ok");
this._comercialPadraoPorta();
},
_comercialUsarPadraoBotao: function () {
return '<button class="btn sm ghost" data-acao="comercial-usar-padrao" type="button" title="Preenche os campos acima com o padrão guardado">Usar o padrão da empresa</button>';
},
_comercialPadraoPorta: function () {
try {
if (typeof document === "undefined" || !document.querySelector) return false;
if (document.querySelector('[data-acao="comercial-usar-padrao"]')) return false;
var c = document.querySelector('[data-acao="comercial-salvar-padrao"]');
if (!c || !c.insertAdjacentHTML) return false;
c.insertAdjacentHTML("afterend", this._comercialUsarPadraoBotao());
return true;
} catch (d) { return false; }
},
usarComercialPadrao: function () {
var c = this._comercialPadrao();
if (!c) { UI.toast("Nenhum padrão guardado ainda.", "erro"); return; }
var d = { condicoesPagamento: "ed-pag", prazoExecucao: "ed-prazo", validadeProposta: "ed-val",
garantia: "ed-gar", incluso: "ed-inc", excluso: "ed-exc",
premissas: "ed-prem", metodologia: "ed-met", respContratada: "ed-respcda", respContratante: "ed-respcte" };
for (var e in d) {
if (!Object.prototype.hasOwnProperty.call(d, e)) continue;
var f = UI.el(d[e]);
if (f && c[e] != null) f.value = c[e];
}
var g = UI.el("ed-valdias");
if (g && c.validadeDias != null) g.value = c.validadeDias;
UI.toast("Campos preenchidos com o padrão. Confira e clique em Salvar.", "ok");
},
abrirPropostaEnviada: function () {
var c = this.orcAtual; if (!c) return;
var d = this;
var e = Util.agoraISO().slice(0, 10);
UI.modal("Proposta enviada ao cliente",
'<p class="muted" style="margin:0 0 10px">A data de envio é a âncora de duas coisas: a <b>validade</b> impressa no documento '
+ "e a <b>conversão</b> do painel. Sem ela, o sistema não sabe o que está com o cliente.</p>"
+ '<div class="row"><div class="field"><label>Quando</label><input type="date" id="pe-data" value="' + e + '"></div>'
+ '<div class="field"><label>Por onde</label><select id="pe-canal">'
+ Proposta.CANAIS.map(function (f) { return '<option value="' + Util.esc(f.id) + '">' + Util.esc(f.nome) + "</option>"; }).join("")
+ "</select></div></div>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Registrar envio", classe: "primary", onClick: function () {
var f = (UI.el("pe-data") || {}).value || e;
Proposta.registrarEnvio(c, { canal: (UI.el("pe-canal") || {}).value || "outro",
quando: f + "T12:00:00.000Z", por: (Empresa && Empresa.nomeUsuario && Empresa.nomeUsuario()) || "" });
var g = d.persistir(); UI.fecharModal(); d.render();
if (!d._gravou(g)) return;
var h = Proposta.validade(c, Util.agoraISO());
UI.toast("Envio registrado." + (h.temData ? " Esta proposta vale até " + h.ateBR + "." : ""), "ok");
} }]);
},
abrirPropostaResposta: function () {
var c = this.orcAtual; if (!c) return;
if (!Proposta.enviada(c)) { UI.toast("Registre primeiro o envio ao cliente.", "erro"); return; }
var d = this;
var e = (c.propostaResposta || {}).estado || "sem_resposta";
var f = Util.agoraISO().slice(0, 10);
UI.modal("O que o cliente respondeu?",
Proposta.RESPOSTAS.map(function (g) {
return '<label style="display:flex;gap:9px;align-items:center;padding:9px;border:1px solid var(--linha);border-radius:5px;margin-bottom:7px;cursor:pointer">'
+ '<input type="radio" name="prr" value="' + Util.esc(g.id) + '"' + (g.id === e ? " checked" : "") + ">"
+ "<b style=\"color:" + g.cor + '">' + Util.esc(g.nome) + "</b></label>";
}).join("")
+ '<div class="row"><div class="field"><label>Quando</label><input type="date" id="pr-data" value="' + f + '"></div></div>'
+ '<div class="field"><label>Motivo / observação (o "por que não" é o que ensina a próxima proposta)</label>'
+ '<textarea id="pr-motivo" rows="2">' + Util.esc((c.propostaResposta || {}).motivo || "") + "</textarea></div>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
var g = document.querySelector('input[name="prr"]:checked');
var h = (UI.el("pr-data") || {}).value || f;
var i = Proposta.registrarResposta(c, { estado: g ? g.value : "",
quando: h + "T12:00:00.000Z", motivo: (UI.el("pr-motivo") || {}).value || "",
por: (Empresa && Empresa.nomeUsuario && Empresa.nomeUsuario()) || "" });
if (!i) { UI.toast("Escolha uma resposta.", "erro"); return; }
var j = d.persistir(); UI.fecharModal(); d.render();
if (d._gravou(j)) UI.toast("Resposta registrada.", "ok");
} }]);
},
_aprovBotoesOrc: function (c, d) {
if (typeof Aprovacao === "undefined" || !c || !c.id) return d ? null : "";
var e = (Auth.usuario && Auth.usuario()) || {};
var f = {};
try {
f = {
semOutroAprovador: Aprovacao.semOutroAprovador ? Aprovacao.semOutroAprovador(e, Store.listar(Auth.empresaId(), "equipe") || []) : false,
exigirOutroAprovador: false
};
} catch (r) {}
var g = Aprovacao.acoesDisponiveis(c, e, f) || [];
if (!g.length) return d ? null : "";
var h = { aprovar: "", rejeitar: "danger", revisar: "", enviar: "", reabrir: "" };
var i = ["aprovar", "enviar", "reabrir", "revisar", "rejeitar"];
var j = "";
for (var k = 0; k < i.length; k++) {
if (g.indexOf(i[k]) >= 0) { j = i[k]; break; }
}
var l = Aprovacao.estadoDe(c), m = Aprovacao.ESTADOS[l] || {};
var n = { cinza: "#64748b", ambar: "#ea580c", verde: "#16a34a", vermelho: "#dc2626" };
var o = n[m.cor] || "#64748b";
var p = '<span class="g-pill" style="background:' + o + '22;color:' + o + ';font-weight:700;margin-right:6px">' +
Util.esc(m.rotulo || l) + '</span>';
var q = g.map(function (r) {
return '<button class="btn sm ' + (h[r] || "") + (r === j ? " acao-forte" : "") + '" data-acao="orc-aprov" data-aprov="' + Util.esc(r) + '">' +
Util.esc((Aprovacao.ROTULO_ACAO && Aprovacao.ROTULO_ACAO[r]) || r) + '</button>';
});
if (d) return { selo: p, botoes: q.map(function (r) { return r.replace('class="btn sm', 'class="btn'); }) };
return p + q.map(function (r) { return r + " "; }).join("");
},
orcAprovar: function (c) {
var d = this.orcAtual;
if (!d || typeof Aprovacao === "undefined") return;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var e = (Auth.usuario && Auth.usuario()) || {};
var f = {};
try {
var g = Auth.empresaId();
var h = Store.lerPrefs ? Store.lerPrefs(g) : null;
f.exigirOutroAprovador = !!(h && h.exigirOutroAprovador);
if (Aprovacao.semOutroAprovador) f.semOutroAprovador = Aprovacao.semOutroAprovador(e, Store.listar(g, "equipe"));
} catch (l) {}
var i = null;
if (c === "revisar" || c === "rejeitar") {
i = Date.now();
var j = window.prompt("Escreva o motivo — é essa mensagem que chega a quem preencheu:", "");
if (j === null) return;
f.motivo = String(j || "").trim();
}
var k = this;
return this._aposDialogo(i, function () { return k._orcAprovarExecuta(d, c, e, f); });
},
_orcAprovarExecuta: function (c, d, e, f, g) {
var h = Aprovacao.transicionar(c, d, e, f);
if (!h || !h.ok) { UI.toast((h && h.erro) || "Ação não permitida agora.", "erro"); return; }
var i = JSON.stringify(c);
this._materializarSeExec(c);
Aprovacao.registrar(c, d, e, f, Util.agoraISO());
var j = this._matUltimo; this._matUltimo = null;
var k = "";
if (d === "aprovar" && j && !(g && g.aceitaDivergencia)) {
var l = (typeof Cronograma !== "undefined" && Cronograma.CATALOGO_DIV) || [], m = [];
(j.divergencias || []).forEach(function (y) { if (y && y.cod && m.indexOf(y.cod) < 0) m.push(y.cod); });
var n = m.filter(function (y) { return l.indexOf(y) < 0; });
if (j.pendente === "sem-inicio") {
this._iaRestaurar(c, i);
var o = { tipo: "orc", orc: c, cron: c.cronograma };
UI.modal("Para aprovar, fixe o início da obra",
'<p>Sem o início fixo, as datas das tarefas sem preço, dos calendários, do “o mais tarde possível” e do avanço não ficam gravadas para os aparelhos com versão anterior do app — e o aprovado não se regrava depois. Nada foi aprovado.</p>' +
this._cronoPortaInicioHtml(o, null, "Fixe o início e aprove de novo:"),
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
return false;
}
if (n.length) {
var p = null, q = null, r = this;
try { p = Cronograma.estimarLegado(c); q = Cronograma.estimar(c); } catch (y) { p = null; }
this._iaRestaurar(c, i);
var s = (p && q) ? "A proposta calculou " + q.totalDias + " dias úteis; o que fica gravado para as versões anteriores é " + p.totalDias + "." : "Não consegui medir os dois prazos.";
UI.modal("Aprovar com datas que não consegui garantir?",
'<p>' + Util.esc(s) + ' Diferenças sem explicação conhecida: ' + Util.esc(n.join(", ")) + '. Nada foi aprovado ainda.</p>',
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Ver as diferenças", classe: "ghost", onClick: function () {
UI.fecharModal();
UI.toast("Diferenças (etapa · campo · versão anterior → esta): " + (j.divergencias || []).slice(0, 6).map(function (y) {
return (y.numero || "") + " · " + y.campo + " · " + y.legado + " → " + y.novo;
}).join("; "), "info", 15000);
} },
{ texto: p ? "Aprovar com o prazo gravado de " + p.totalDias + " dias úteis" : "Aprovar assim mesmo", classe: "primary", onClick: function () {
UI.fecharModal();
r._orcAprovarExecuta(c, d, e, f, { aceitaDivergencia: true });
UI.toast("Gere a proposta de novo antes de enviar: o prazo gravado para as versões anteriores é o da aprovação.", "info", 9000);
} }]);
return false;
}
if (m.length) k = " Aparelhos com versão anterior: diferença declarada (" + m.join(", ") + ").";
}
c.estadoAprovacao = h.estado;
if (typeof IAEdit !== "undefined") IAEdit.limparDesfazer(c);
var t = Store.salvarOrcamento(Auth.empresaId(), c);
if (!t) {
var u = Store.ultimaRecusa;
this._iaRestaurar(c, i);
var v = (Aprovacao.ROTULO_ACAO && Aprovacao.ROTULO_ACAO[d]) || d;
if (u) {
var w = this._recadoRecusa(u, { rotulo: v });
UI.toast(w, "erro", this._msRecado(w));
try { this._relerAberto("recusa"); } catch (y) {}
} else {
UI.toast("\"" + v + "\" NÃO foi gravado: o armazenamento deste aparelho recusou (cheio?). " + (c.numero || "O orçamento") +
" continua como estava — faça 💾 Backup e veja o que ocupa espaço em 🗂 Tabelas › Saúde do armazenamento.", "erro", 10000);
this.render();
}
return false;
}
this._avisouTravado = null;
this.render();
var x = (Aprovacao.ESTADOS[h.estado] || {}).rotulo || h.estado;
UI.toast(c.numero + " → " + x + (d === "aprovar" ? ". A partir de agora só muda por revisão." : ".") + k, "ok");
return true;
},
_gravou: function (c) {
if (!c) { try { this._relerAplicarPendente(); } catch (d) {} }
return !!c;
},
_msRecado: function (c) {
var d = String(c == null ? "" : c).length;
return Math.max(8000, Math.min(20000, d * 65));
},
_aposDialogo: function (c, d) {
if (c == null || !(Date.now() - c >= 40)) return d();
setTimeout(d, 0);
return undefined;
},
qiCalcular: function () {
var c = UI.el("qi-desc"), d = UI.el("qi-memo");
if (!c || !d) return;
var e = Orcamento.lerDescricaoQuantitativo(c.value);
if (!e.ok) {
d.innerHTML = '<span style="color:#dc2626">' + Util.esc(e.erro) + '</span>';
return;
}
var f = (this._qiItem && this._qiItem.unidade) || "";
var g = !f || Orcamento.unidadeCompativel(f, e.unidade);
var h = UI.el("qi-qtd");
if (!g) {
d.innerHTML = '<span style="color:#ea580c"><b>Confira:</b> a conta deu ' +
Util.esc(Util.fmtNum(e.qtd, 2)) + " " + Util.esc(Util.unidadeExibir(e.unidade)) +
', mas este item é em <b>' + Util.esc(Util.unidadeExibir(f)) + '</b>. Não preenchi a quantidade — ajuste a descrição ou digite à mão.</span>';
return;
}
if (h) h.value = Util.fmtNum(e.qtd, 2);
this._qiMemoria = e.texto;
d.innerHTML = '<b style="color:#16a34a">' + Util.esc(Util.fmtNum(e.qtd, 2)) + " " +
Util.esc(Util.unidadeExibir(e.unidade)) + '</b> — ' + Util.esc(e.texto).replace(/\n/g, "<br>") +
'<br><span style="font-size:11px">Confira antes de lançar; a conta vai junto como memória de cálculo.</span>';
},
criarRevisao: function (c) {
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var d = Orcamento.novaRevisao(c, Util.agoraISO());
if (!d) { UI.toast("Não consegui montar a revisão deste orçamento.", "erro"); return; }
var e = Auth.empresaId();
try {
var f = Auth.limite("limiteOrcamentos"), g = Store.listarOrcamentos(e).length;
if (f && g >= f) { UI.toast("Limite de " + f + " orçamento(s) do seu plano atingido — a revisão é um orçamento novo.", "erro"); return; }
} catch (l) {}
this._materializarSeExec(d);
var h = "";
try {
if (typeof Cronograma !== "undefined" && Cronograma.estimar) {
var i = Cronograma.estimar(c), j = Cronograma.estimar(d);
var k = function (l) { return ("0" + l.getDate()).slice(-2) + "/" + ("0" + (l.getMonth() + 1)).slice(-2) + "/" + l.getFullYear(); };
if (i && j && i.dataFim && j.dataFim && (i.totalDias !== j.totalDias || i.dataFim.getTime() !== j.dataFim.getTime()))
h = " Atenção ao prazo: esta revisão dá " + j.totalDias + " dias úteis (término " + k(j.dataFim) +
"), e o aprovado " + (c.numero || "") + " continua com " + i.totalDias + " (término " + k(i.dataFim) +
") — as subetapas mudaram depois da aprovação. Confira o cronograma antes de enviar.";
}
} catch (l) { h = ""; }
if (!this._novoOrcGravou(Store.salvarOrcamento(e, d), "criar a revisão")) return;
this._avisouTravado = null;
this.abrirOrcamento(d.id);
UI.toast("Revisão " + d.numero + " criada a partir do aprovado " + (c.numero || "") +
" — edite à vontade aqui; o aprovado continua intacto." + h, "ok");
},
exportarCarteira: function () {
var c = this;
var d = this._filtroOrc || {};
var e = Orcamento.filtrarLista(this._orcsDaTela(Store.listarOrcamentos(Auth.empresaId())), d, Util.agoraISO());
if (!e.lista.length) { UI.toast("Nada para exportar neste filtro.", "erro"); return; }
var f = [];
if (Auth.obrasPermitidas && Auth.obrasPermitidas() !== null) f.push("só os orçamentos das obras liberadas para o seu usuário");
if (d.busca) f.push('busca "' + d.busca + '"');
if (d.cliente) f.push("cliente: " + d.cliente);
if (d.tipo) f.push("tipo: " + d.tipo);
if (d.estado) f.push("estado: " + (((typeof Aprovacao !== "undefined" && Aprovacao.ESTADOS[d.estado]) || {}).rotulo || d.estado));
if (d.faixa) f.push("valor: " + (Orcamento.FAIXAS.filter(function (g) { return g.id === d.faixa; })[0] || {}).rotulo);
if (d.prazo) f.push("prazo: " + (d.prazo === "vencidos" ? "vencidos" : "a vencer"));
if (typeof ExcelOrc === "undefined" || !ExcelOrc.ensureExcelJS) { UI.toast("Módulo Excel indisponível.", "erro"); return; }
UI.toast("Gerando a planilha da carteira…", "ok");
ExcelOrc.ensureExcelJS(function () {
try {
var g = new ExcelJS.Workbook();
var h = g.addWorksheet("Carteira");
h.addRow(["CARTEIRA DE ORÇAMENTOS — " + ((typeof Empresa !== "undefined" && Empresa.nomeDoc) ? Empresa.nomeDoc() : "")]);
h.addRow([f.length ? "RECORTE APLICADO: " + f.join(" · ") + "  (" + e.lista.length + " de " + e.total + ")"
: "Carteira completa — " + e.total + " orçamento(s)"]);
h.addRow(["Gerado em " + new Date().toLocaleString("pt-BR")]);
h.addRow([]);
var i = ["Número", "Orçamento", "Cliente", "Obra", "Tipo", "Estado", "Etapas", "Itens",
"BDI %", "Preço de venda", "Prazo", "Dias p/ prazo", "Elaboração (dias)", "Atualizado em"];
h.addRow(i);
h.getRow(1).font = { bold: true, size: 13 };
h.getRow(5).font = { bold: true };
e.lista.forEach(function (j) {
var k = j.orc, l = Orcamento.tempoElaboracao(k);
var m = ((typeof Aprovacao !== "undefined" && Aprovacao.ESTADOS[j.estado]) || {}).rotulo || j.estado;
h.addRow([
k.numero || "", k.nome || "", (k.cliente || {}).nome || "", (k.obra || {}).nome || "",
(k.config || {}).categoria || "", m, j.tot.qtdEtapas, j.tot.qtdItens,
Util.num(j.tot.bdiPercentual), Util.num(j.tot.precoVenda),
j.prazo.controla ? j.prazo.data : "", j.prazo.controla ? j.prazo.dias : "",
l.diasTrabalhados != null ? l.diasTrabalhados : (l.dias != null ? l.dias : ""),
String(k.atualizadoEm || "").slice(0, 10).split("-").reverse().join("/")
]);
});
h.addRow([]);
h.addRow(["", "", "", "", "", "", "", "", "TOTAL", Util.num(e.kpis.carteira)]).font = { bold: true };
h.getColumn(10).numFmt = '"R$" #,##0.00';
h.getColumn(9).numFmt = '0.00"%"';
[14, 40, 26, 24, 20, 20, 8, 8, 9, 16, 12, 12, 14, 13].forEach(function (j, k) { h.getColumn(k + 1).width = j; });
h.views = [{ state: "frozen", ySplit: 5 }];
g.xlsx.writeBuffer().then(function (j) {
var k = new Blob([j], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
var l = document.createElement("a"); l.href = URL.createObjectURL(k);
l.download = "carteira-orcamentos" + (f.length ? "-filtrada" : "") + ".xlsx";
document.body.appendChild(l); l.click(); document.body.removeChild(l);
setTimeout(function () { URL.revokeObjectURL(l.href); }, 5000);
UI.toast(e.lista.length + " orçamento(s) exportado(s)" + (f.length ? " — o arquivo registra o filtro aplicado." : "."), "ok");
}).catch(function (j) { UI.toast("Falha ao escrever a planilha: " + (j && j.message), "erro"); });
} catch (j) { UI.toast("Falha ao gerar a planilha: " + (j && j.message), "erro"); }
});
},
_filtroOrc: null,
_ligarFiltroInsumos: function () {
var c = this;
var d = UI.el("ins-busca");
if (d) {
var e = null;
d.addEventListener("input", function () {
if (e) clearTimeout(e);
var g = d.value;
e = setTimeout(function () {
c._insumosOrcFiltro = c._insumosOrcFiltro || { busca: "", cat: "TODAS" };
c._insumosOrcFiltro.busca = g;
c.render();
var h = UI.el("ins-busca");
if (h) { h.focus(); try { h.setSelectionRange(h.value.length, h.value.length); } catch (i) {} }
}, 250);
});
}
var f = UI.el("ins-cat");
if (f) f.addEventListener("change", function () {
c._insumosOrcFiltro = c._insumosOrcFiltro || { busca: "", cat: "TODAS" };
c._insumosOrcFiltro.cat = f.value;
c.render();
});
},
_insumosCarregarBase: function () {
var c = this;
if (typeof Analitico === "undefined") { UI.toast("Base analítica indisponível nesta instalação.", "erro"); return; }
var d = String((typeof Sinapi !== "undefined" && Sinapi.uf) || "").toUpperCase();
var e = this._prepararAnalitico();
if (!e.local && !e.live) {
UI.toast("Sem UF ativa. Escolha um estado em Tabelas de Preço e volte aqui.", "erro");
return;
}
if (Analitico.reset && Analitico.uf && d && Analitico.uf !== d) Analitico.reset();
UI.loading("Carregando a base analítica de " + (d || "") + " (só na 1ª vez)…");
Analitico.carregarArquivo(e.alts).then(function () {
UI.loadingFim(); c.render();
}).catch(function (f) {
UI.loadingFim();
if (f && f.message === "cancelado") return;
UI.toast("Não consegui carregar a base analítica. Confira a internet ou baixe a base do estado em Tabelas de Preço.", "erro");
});
},
_insumosOrcResolver: function (c) {
var d = (typeof Analitico !== "undefined" && !!Analitico.carregado) && !(c && c.semSinapi);
var e = (typeof Bases !== "undefined" && Bases.obter) ? Bases : null;
var f = this;
return InsumosOrc.resolvedor({
temAnalitico: d,
sinapi: function (g) { return d ? Analitico.obter(g) : null; },
base: function (g, h) { return e ? e.obter(g, String(h)) : null; },
oficial: function (g) { return (typeof Sinapi !== "undefined" && Sinapi.obter) ? !!Sinapi.obter(String(g)) : false; },
estadual: function (g, h) { return f._anaBasesEstado(g) === "carregado" ? AnaliticoBases.obter(g, String(h)) : null; },
estadualEstado: function (g) { return f._anaBasesEstado(g); }
});
},
_anaBasesSt: null,
_anaBasesEstado: function (c) {
var d = String(c || "").toUpperCase().trim();
if (typeof AnaliticoBases === "undefined") return "nao-suporta";
if (AnaliticoBases.semPublicacao(d)) return "sem-publicacao";
if (!AnaliticoBases.suporta(d)) return "nao-suporta";
if (AnaliticoBases.meta(d)) return "carregado";
var e = (this._anaBasesSt || {})[d];
if (e && e.estado === "carregando") return "carregando";
if (e && e.estado === "falhou" && Date.now() - e.quando < 60000) return "falhou";
return "pendente";
},
_anaBasesGarantir: function (c, d) {
var e = this;
c = (c || []).filter(function (g) { return e._anaBasesEstado(g) === "pendente"; });
if (!c.length) return false;
this._anaBasesSt = this._anaBasesSt || {};
var f = c.length;
c.forEach(function (g) {
var h = String(g).toUpperCase().trim();
e._anaBasesSt[h] = { estado: "carregando", quando: Date.now() };
AnaliticoBases.carregar(h).then(function () {
delete e._anaBasesSt[h];
}, function () {
e._anaBasesSt[h] = { estado: "falhou", quando: Date.now() };
}).then(function () {
if (--f === 0 && typeof d === "function") { try { d(); } catch (i) {} }
});
});
return true;
},
_setopRegiaoPorOrc: null,
_setopPedido: function (c) {
if (typeof AnaliticoBases === "undefined" || !AnaliticoBases.pedidoSetop) return null;
var d = null;
try { d = ((typeof Licitacao !== "undefined" && c) ? (Licitacao.basesExigidas(c) || []) : []).filter(function (e) { return e && String(e.catId || e.fonte).toUpperCase() === "SETOP"; })[0] || null; } catch (e) { d = null; }
return AnaliticoBases.pedidoSetop(d, AnaliticoBases.baseInstalada("SETOP"), c);
},
_setopPreparar: function (c) {
var d = this, e = this._setopPedido(c);
if (!e) return Promise.resolve(null);
this._setopRegiaoPorOrc = this._setopRegiaoPorOrc || {};
var f = String((c && c.id) || "") + "|" + e.comp + "|" + e.desonerado;
if (!e.regiao && this._setopRegiaoPorOrc[f]) e.regiao = this._setopRegiaoPorOrc[f];
return AnaliticoBases.resolverSetop(e).then(function (g) { d._setopRegiaoPorOrc[f] = g.regiao; return g; });
},
_colunasCtx: function (c) {
if (typeof InsumosOrc === "undefined" || !InsumosOrc.fonteDaLinha) return null;
var d = this;
var e = String((c && c.uf) || "").toUpperCase();
var f = (typeof Analitico !== "undefined" && !!Analitico.carregado);
var g = f ? String(Analitico.uf || "").toUpperCase() : "";
var h = f && (!e || !g || g === e);
var i = f && (Analitico.desonerado === true || Analitico.desonerado === false) ? Analitico.desonerado : null;
var j = function (q) { return (q && (q.desonerado === true || q.desonerado === false)) ? q.desonerado : !!(c && c.desonerado); };
var k = function (q) { return h && (i === null || i === j(q)); };
var l = this._insumosOrcResolver({ semSinapi: f && !h });
var m = this._insumosOrcResolver({ semSinapi: true });
var n = (typeof Bases !== "undefined" && Bases.obter) ? Bases : null;
var o = function (q) {
var r = (typeof AnaliticoBases !== "undefined" && AnaliticoBases.normComp) ? AnaliticoBases.normComp(q) : "";
return r ? r.slice(5, 7) + "/" + r.slice(0, 4) : String(q || "");
};
var p = function (q) { return InsumosOrc.fonteDaLinha({ item: q || {} }); };
return {
composicao: function (q) {
var r = String((q && q.codigo) == null ? "" : q.codigo).trim();
if (!r) return null;
var s = p(q);
var t = ((s === "SINAPI" && !k(q)) ? m : l).obter(r, { item: q });
if (t) return t;
if (n && s !== "SINAPI" && s !== "PROPRIA") {
var u = n.obter(s, r);
if (u && (Number(u.custoMO) || 0) + (Number(u.custoMAT) || 0) + (Number(u.custoEQ) || 0) > 0) {
return { codigo: r, custoMO: Number(u.custoMO) || 0, custoMAT: Number(u.custoMAT) || 0, custoEQ: Number(u.custoEQ) || 0, insumos: [], daSintetico: true };
}
}
return null;
},
abrirSub: function (q, r) {
var s = String((q && q.fonte) || r || "");
return l.obter(String(q.codigo == null ? "" : q.codigo), { item: { baseFonte: s, origem: s } });
},
insumo: function (q) {
var r = String((q && q.codigo) == null ? "" : q.codigo).trim(), s = p(q);
if (!r) return null;
if (s === "SINAPI") {
var t = (typeof Sinapi !== "undefined" && Sinapi.obter) ? Sinapi.obter(r) : null;
if (t && /insumo/i.test(String(t.tipo || t.tipoItem || "")) && t.categoria) return t;
return (k(q) && Analitico.insumo) ? Analitico.insumo(r) : null;
}
if (s === "PROPRIA") return null;
var u = n ? n.obter(s, r) : null;
if (u && /insumo/i.test(String(u.tipoItem || u.tipo || "")) && u.categoria) return u;
return (d._anaBasesEstado(s) === "carregado" && AnaliticoBases.insumo) ? AnaliticoBases.insumo(s, r) : null;
},
origem: function (q, r) {
if (q === "SINAPI") {
if (!(r ? k(r) : h)) return { uf: h ? g : (e || g), comp: "" };
return { uf: g || e, comp: o(Analitico.competencia), compOrc: o((c && c.competenciaSinapi) || ""),
regime: i === null ? "" : (i ? "desonerado" : "não desonerado") };
}
var s = (typeof AnaliticoBases !== "undefined" && AnaliticoBases.meta) ? AnaliticoBases.meta(q) : null;
return s ? { uf: s.uf || "", comp: o(s.rotuloComp || s.mes) } : {};
},
estado: function (q, r) {
if (q === "SINAPI") {
if (r ? k(r) : h) return "carregado";
if (typeof Analitico === "undefined") return "nao-suporta";
if (Analitico.carregando) return "carregando";
var s = d._colAnaSt;
if (s && s.estado === "falhou" && Date.now() - s.quando < 60000) return "falhou";
if (s && s.estado === "sem-arquivo") return "sem-arquivo";
if (h) return j(r) ? "outro-regime-des" : "outro-regime-one";
return f ? "outra-uf" : "pendente";
}
return d._anaBasesEstado(q);
}
};
},
_colAnaSt: null,
_colAnaTent: null,
_colunasAnaGarantir: function (c, d) {
if (!c || typeof Colunas === "undefined" || typeof InsumosOrc === "undefined" || (!d && !Colunas.visivel(c, "cat"))) return false;
var e = this, f = c.id;
var g = Orcamento.linhas(c).filter(function (s) { return s && s.item && !Colunas.categoriasItem(s.item); });
if (!g.length) return false;
var h = function () {
try {
var s = document.activeElement;
var t = s && /INPUT|TEXTAREA|SELECT/.test(s.tagName || "");
if (e.orcAtual && e.orcAtual.id === f && e.tela === "editor" && e.aba === "planilha" && !t && Colunas.visivel(e.orcAtual, "cat")) e.render();
} catch (u) {}
};
var i = this._insumosOrcResolver();
var j = false;
var k = i.basesEstaduaisPendentes ? i.basesEstaduaisPendentes(g) : [];
if (k.length && this._anaBasesGarantir(k, h)) j = true;
if (typeof Analitico === "undefined" || !i.precisaAnalitico(g)) return j;
var l = 0, m = 0;
g.forEach(function (s) {
if (InsumosOrc.fonteDaLinha(s) !== "SINAPI") return;
var t = (s.item.desonerado === true || s.item.desonerado === false) ? s.item.desonerado : !!c.desonerado;
if (t) l++; else m++;
});
var n = l === m ? !!c.desonerado : l > m;
var o = String(c.uf || "").toUpperCase();
var p = function () { return Analitico.desonerado !== true && Analitico.desonerado !== false ? true : Analitico.desonerado === n; };
if (Analitico.carregado && (!o || !Analitico.uf || String(Analitico.uf).toUpperCase() === o) && p()) return j;
if (Analitico.carregando && Analitico._promise) {
if (!this._colAnaEspera) {
this._colAnaEspera = true;
Analitico._promise.then(function () { e._colAnaEspera = false; h(); }, function () { e._colAnaEspera = false; h(); });
}
return true;
}
var q = o + "|" + String(c.competenciaSinapi || "") + "|" + n;
this._colAnaTent = this._colAnaTent || {};
if (this._colAnaTent[q] && Date.now() - this._colAnaTent[q] < 60000) return j;
this._colAnaTent[q] = Date.now();
try {
if (Analitico.carregado && o && Analitico.uf && String(Analitico.uf).toUpperCase() !== o && Analitico.reset) Analitico.reset();
var r = this._prepararAnalitico(o || null, o ? this._normComp(c.competenciaSinapi || "") : null, n);
if (!r || (!r.local && !r.live)) { this._colAnaSt = { estado: "sem-arquivo", quando: Date.now() }; return j; }
this._colAnaSt = { estado: "carregando", quando: Date.now() };
Analitico.carregarArquivo(r.alts).then(function () { e._colAnaSt = null; }, function (s) {
e._colAnaSt = (s && s.message === "cancelado") ? null : { estado: "falhou", quando: Date.now() };
}).then(h);
return true;
} catch (s) {
this._colAnaSt = { estado: "falhou", quando: Date.now() };
return j;
}
},
_colunasVerSem: function () {
var c = this.orcAtual;
if (!c || typeof Colunas === "undefined") return;
var d = Colunas.categorias(c, null, this._colunasCtx(c)), e = d.cobertura;
if (!e.sem) { UI.toast("Todos os itens estão separados em MO/MAT/EQ.", "ok"); return; }
var f = {};
e.semLista.forEach(function (k) { (f[k.chave] = f[k.chave] || []).push(k); });
var g = Object.keys(e.porBase).sort().map(function (k) {
var l = e.porBase[k];
return Util.esc(k) + " " + l.sep + "/" + l.n;
}).join(" · ");
var h = '<p style="margin:0 0 8px">' + Util.esc(Colunas.textoCobertura(e)) + '. Por base: ' + g + '.</p>' +
'<p class="muted" style="font-size:12.5px;margin:0 0 10px">O sistema não faz rateio médio: sem a composição do item na base, a linha fica com “—” e fora dos subtotais MO/MAT/EQ.</p>';
Object.keys(f).sort(function (k, l) { return f[l].length - f[k].length; }).forEach(function (k) {
var l = f[k];
h += '<h4 style="margin:12px 0 4px">' + l.length + ' — ' + Util.esc(Colunas.MOTIVOS[k] || k) + '</h4>' +
'<table class="tbl" style="font-size:12.5px"><thead><tr><th>Item</th><th>Base</th><th>Código</th><th>Descrição</th><th class="num">Custo total</th><th>Motivo</th></tr></thead><tbody>' +
l.map(function (m) {
return '<tr><td>' + Util.esc(m.numero) + '</td><td>' + Util.esc(m.baseFonte || m.base) + '</td><td class="mono">' + Util.esc(m.codigo) + '</td><td>' + Util.esc(String(m.descricao).slice(0, 90)) + '</td><td class="num">' + Util.fmtMoeda(m.custoTotal) + '</td><td>' + Util.esc(m.motivo) + '</td></tr>';
}).join("") + '</tbody></table>';
});
var i = UI.modal("Itens sem separação MO/MAT/EQ", h, [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
var j = i && i.querySelector && i.querySelector(".modal"); if (j) j.style.maxWidth = "1000px";
},
_insumosCsv: function () {
if (typeof InsumosOrc === "undefined" || !this.orcAtual) return;
var c = Orcamento.linhas(this.orcAtual);
var d = this._insumosOrcResolver();
if (d.precisaAnalitico(c) && (typeof Analitico === "undefined" || !Analitico.carregado)) { UI.toast("Carregue a base analítica primeiro.", "erro"); return; }
var e = InsumosOrc.consolidar(c, d.obter, { motivoSem: d.motivoSem });
var f = this._insumosOrcFiltro || { busca: "", cat: "TODAS" };
var g = InsumosOrc.filtrar(e.insumos, f.busca, f.cat);
var h = ";";
var i = ["Classe ABC", "Codigo", "Insumo", "Unidade", "Quantidade", "Custo unitario", "Custo total", "% do custo", "Categoria"].join(h) + "\n";
g.forEach(function (k) {
i += [k.classe, k.codigo, '"' + String(k.descricao).replace(/"/g, '""') + '"', k.unidade,
Util.fmtNum(k.quantidade, 4), Util.fmtNum(k.custoUnitario, 2), Util.fmtNum(k.custoTotal, 2),
Util.fmtNum(k.pct, 2), k.categoria].join(h) + "\n";
});
if (e.naoDetalhado.length) {
i += "\n" + ["SEM COMPOSICAO — nao entram na lista de compras"].join(h) + "\n";
i += ["", "Codigo", "Servico", "", "", "", "Custo total", "", "Motivo"].join(h) + "\n";
e.naoDetalhado.forEach(function (k) {
i += ["", k.codigo, '"' + String(k.descricao).replace(/"/g, '""') + '"', "", "", "",
Util.fmtNum(k.custoTotal, 2), "", k.motivo].join(h) + "\n";
});
i += "\nCobertura" + h + Util.fmtNum(e.cobertura, 1) + "%\n";
}
var j = "insumos-" + String(this.orcAtual.numero || this.orcAtual.id || "orcamento")
+ (f.cat && f.cat !== "TODAS" ? "-" + f.cat.toLowerCase() : "")
+ (f.busca ? "-filtrado" : "") + ".csv";
Util.baixar(j, "\ufeff" + i, "text/csv;charset=utf-8");
UI.toast(g.length + " insumo(s) exportado(s).", "ok");
},
_ligarFiltroLista: function () {
var c = this;
var d = function (h, i, j) {
var k = UI.el(h); if (!k) return;
k.addEventListener(j || "change", function () {
c._filtroOrc = c._filtroOrc || {};
c._filtroOrc[i] = k.value;
c.render();
if (i === "busca") {
var l = UI.el(h);
if (l) { l.focus(); try { l.setSelectionRange(l.value.length, l.value.length); } catch (m) {} }
}
});
};
var e = UI.el("fo-busca");
if (e) {
var f = null;
e.addEventListener("input", function () {
if (f) clearTimeout(f);
var h = e.value;
f = setTimeout(function () {
c._filtroOrc = c._filtroOrc || {};
c._filtroOrc.busca = h;
c.render();
var i = UI.el("fo-busca");
if (i) { i.focus(); try { i.setSelectionRange(i.value.length, i.value.length); } catch (j) {} }
}, 250);
});
}
var g = UI.el("lst-uf");
if (g) {
g.addEventListener("change", function () {
var h = g.value;
if (c.trocarEstadoSinapi) c.trocarEstadoSinapi(h, function () { c.render(); });
});
}
d("fo-cliente", "cliente");
d("fo-tipo", "tipo");
d("fo-faixa", "faixa");
d("fo-estado", "estado");
d("fo-prazo", "prazo");
d("fo-ordem", "ordem");
},
bindGlobal: function () {
var c = this;
document.body.addEventListener("click", function (d) { c.onClick(d); });
document.body.addEventListener("change", function (d) { c.onChange(d); });
document.body.addEventListener("keydown", function (d) {
if (d.key === "Enter" && c.tela === "login") {
var e = false;
for (var f = d.target; f && f !== document.body; f = f.parentNode) {
if (f.id === "modal-bg" || (f.classList && f.classList.contains("modal-bg"))) { e = true; break; }
}
if (!e) c.entrar();
}
if (c._planilhaTecla(d)) return;
if ((d.ctrlKey || d.metaKey) && !d.shiftKey && !d.altKey && String(d.key).toLowerCase() === "k") {
if (c.tela === "login" || typeof BuscaUI === "undefined") return;
if (document.fullscreenElement || document.getElementById("tour-overlay")) return;
d.preventDefault(); BuscaUI.abrir();
}
});
this._relerOuvir();
},
_relerOuvir: function () {
if (this._relerOuvindo || typeof window === "undefined" || !window.addEventListener) return;
this._relerOuvindo = true;
var c = this;
var d = { orcamentos: 1, _lapides: 1, crono_obra: 1, obras: 1, rdo: 1, medicoes: 1, crono_selo: 1, crono_alt: 1 };
window.addEventListener("storage", function (g) {
try {
if (!g || g.key === null || g.key === undefined) return;
var h = (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : null;
if (!h || !Auth.usuario()) return;
var i = "orcapro:" + h + ":", j = String(g.key);
if (j.indexOf(i) !== 0) return;
var k = j.slice(i.length);
if (!Object.prototype.hasOwnProperty.call(d, k)) return;
c._relerAgendar(k);
if (!c._janela && typeof Nuvem !== "undefined" && Nuvem.ENTIDADES && Nuvem.ENTIDADES.indexOf(k) >= 0) {
try { if (Nuvem.ligado && Nuvem.push) Nuvem.push(h, k); } catch (l) {}
try { c.backupAuto(k === "orcamentos" ? {} : { gestao: true }); } catch (l) {}
}
} catch (l) {}
});
if (document.body) document.body.addEventListener("focusout", function () {
setTimeout(function () {
if ((c._relerPendente || c._relerRenderPendente) && !c._relModalAberto() && !c._relOcupado()) {
try { c._relerAplicarPendente(); } catch (g) {}
}
}, 0);
});
window.addEventListener("change", function (g) {
try {
if (!g || !g.target) return;
if (c._relCampo && c._relCampo.el === g.target) c._relCampo.v = g.target.value;
if (c._relPonteiroEm && c._relTexto(g.target)) {
c._relCliqueNoMeio = true;
setTimeout(function () { c._relCliqueNoMeio = false; }, 0);
}
if (g.target !== document.activeElement || !document.hasFocus || document.hasFocus()) return;
c._relJanelaFora = true;
setTimeout(function () { c._relJanelaFora = false; }, 0);
} catch (h) {}
}, true);
document.addEventListener("focusin", function (g) {
var h = g && g.target;
if (!c._relTexto(h)) { c._relCampo = null; return; }
if (!c._relCampo || c._relCampo.el !== h) c._relCampo = { el: h, v: h.value };
}, true);
var e = function () {
if (typeof Store !== "undefined" && Store.gravarNaSaida) Store.gravarNaSaida(function () { c._relGravarCampo(); });
else c._relGravarCampo();
};
window.addEventListener("beforeunload", e);
window.addEventListener("pagehide", e);
document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") c._relGravarCampo(); });
document.addEventListener("pointerdown", function (g) { if (!g || !g.button) c._relPonteiroEm = Date.now(); }, true);
var f = function () {
var g = c._relPonteiroEm; if (!g) return;
setTimeout(function () {
if (c._relPonteiroEm !== g) return;
c._relPonteiroEm = 0;
if (c._relDeviaClique) { c._relDeviaClique = false; try { c._relRenderComCampo(); } catch (h) {} }
if (c._relerPendente || c._relerRenderPendente) { try { c._relerAplicarPendente(); } catch (h) {} }
}, 50);
};
document.addEventListener("pointerup", f, true);
document.addEventListener("pointercancel", f, true);
document.addEventListener("visibilitychange", function () {
try { if (document.visibilityState === "visible") c._relerAgendar("visivel"); } catch (g) {}
});
},
VIEW_ACOES: { tabelas: "abrirTabelas", bases: "abrirBasesComposicoes" },
abrirBasesComposicoes: function () { if (typeof OrcGuiaUI !== "undefined") OrcGuiaUI.abrirBases(this, this.tela === "editor" ? this.orcAtual : null); },
viewsValidas: function () {
var c = ["orcamentos"];
if (typeof Gestao !== "undefined" && Gestao.modulos) {
Gestao.modulos.forEach(function (d) { if (d && d.id && c.indexOf(d.id) < 0) c.push(d.id); });
}
return c;
},
viewValida: function (c) { return !!c && this.viewsValidas().indexOf(String(c)) > -1; },
viewPadrao: function () {
if (!this._demo && typeof Gestao !== "undefined" && Gestao.soModela && Gestao.soModela()) return "bim";
var c = typeof Gestao !== "undefined" && (this._demo || (Gestao.podeGestaoComprada ? Gestao.podeGestaoComprada() : Gestao.podeGestao()));
if (c && (typeof Auth === "undefined" || !Auth.podeModulo || Auth.podeModulo("dashboard"))) return "dashboard";
return "orcamentos";
},
irPara: function (c) {
if (!c) return;
c = String(c);
var d = this.VIEW_ACOES[c];
if (d && typeof this[d] === "function") {
if (this.view && !this.viewValida(this.view)) { if (this._navegar(this.viewPadrao()) === false) return false; }
try { this[d](); } catch (e) {}
return true;
}
if (!this.viewValida(c)) {
try { if (typeof UI !== "undefined" && UI.toast) UI.toast('Módulo "' + c + '" não existe — abrindo o Painel.', "erro"); } catch (e) {}
c = this.viewPadrao();
}
if (this._janela) {
try { UI.toast("Esta janela mostra só um painel do orçamento. Para abrir outro módulo, use a janela principal.", "erro", 6000); } catch (e) {}
return false;
}
return this._navegar(c);
},
_navegar: function (c) {
if (this.view === "bim" && c !== "bim" && typeof BimProjetosUI !== "undefined" && BimProjetosUI.antesDeSair) {
try { if (BimProjetosUI.antesDeSair(c) === false) return false; } catch (e) {}
}
try {
if (typeof UI !== "undefined" && UI.temTrabalhoNaoSalvo && UI.temTrabalhoNaoSalvo()) {
if (!window.confirm("Há um cadastro aberto com informações não salvas. Sair desta tela e perder o que foi preenchido?")) return false;
}
if (UI.fecharModal && document.querySelector(".modal-bg")) UI.fecharModal();
} catch (e) {}
if (c !== "bim" && typeof BIM !== "undefined" && BIM.reuniao && BIM.reuniao.ativa) { try { BIM.reuniao.sair(); } catch (e) {} }
var d = document.querySelector(".app"); if (d) d.classList.remove("menu-aberto");
if (c !== "bim") { try { document.body.classList.remove("bim-app"); } catch (e) {} }
else if (this.view !== "bim") this._viewAntesBim = this.view;
this.view = c;
this.tela = (c === "orcamentos" ? "lista" : "gestao");
this.orcAtual = null;
try { if (typeof Gestao !== "undefined") Gestao._atvTela = null; } catch (e) {}
try { if (typeof Telemetria !== "undefined") Telemetria.contaModulo(c); } catch (e) {}
this.render();
return true;
},
_viewVazia: function (c) {
var d = c;
try {
var e = ((typeof Gestao !== "undefined" && Gestao.modulos) || []).filter(function (g) { return g.id === c; })[0];
if (e) d = e.nome;
} catch (g) {}
var f = (typeof Util !== "undefined" && Util.esc) ? Util.esc : function (g) { return String(g); };
return '<div class="flex between mb"><h1 style="margin:0">Módulo indisponível</h1></div>'
+ '<div class="card" style="text-align:center;padding:34px">'
+ '<p style="font-size:15px">Não foi possível abrir <b>' + f(d) + "</b> agora.</p>"
+ '<p class="muted">Se continuar assim, avise o suporte do OrçaPRO.</p>'
+ '<button class="btn primary" data-view="dashboard" style="margin-top:14px">Ir para o Painel</button></div>';
},
onClick: function (c) {
var d = document.querySelector(".app.menu-aberto");
if (d && !(c.target.closest && (c.target.closest("#sidebar") || c.target.closest(".topbar-burger")))) { d.classList.remove("menu-aberto"); }
var e = document.querySelector(".topbar-conta.aberto");
if (e && !(c.target.closest && c.target.closest('[data-acao="conta"]'))) { e.classList.remove("aberto"); }
if (c.target.closest && c.target.closest("select, option")) return;
if (this._planilhaClick(c)) return;
var f = c.target.closest("[data-acao],[data-abrir],[data-lote-orc],[data-del-orc],[data-aba],[data-add-item],[data-del-etapa],[data-edit-etapa],[data-mor-etapa],[data-mor-porque],[data-mor-ok],[data-mor-ok-etapa],[data-del-item],[data-mover-etapa],[data-mover-item],[data-bdi-dif],[data-add-sub],[data-edit-sub],[data-del-sub],[data-mover-sub],[data-memoria],[data-ver-insumos],[data-base-remover],[data-atz-carregar],[data-atz-baixar],[data-conta],[data-instalar],[data-atu-base],[data-cp-add],[data-cp-del],[data-toggle-etapa],[data-opc-etapa],[data-etapa-foco],[data-view],[data-gacao],[data-gopen],[data-busca-abrir],[data-avisos-abrir],[data-ajuste],[data-ajustes-lista],[data-ajuste-restaurar],[data-coef-restaurar],[data-an-voltar],[data-an-desc]");
if (!f) return;
if (f.hasAttribute && f.hasAttribute("data-busca-abrir")) { if (typeof BuscaUI !== "undefined") BuscaUI.abrir(); return; }
if (f.hasAttribute && f.hasAttribute("data-avisos-abrir")) { if (typeof AvisosUI !== "undefined") AvisosUI.abrir(); return; }
if (f.dataset.view) { this.irPara(f.dataset.view); return; }
if (f.dataset.gacao) { if (typeof Gestao !== "undefined") Gestao.acao(f.dataset.gacao, f.dataset, this); return; }
if (f.dataset.gopen) { if (typeof Gestao !== "undefined") { var g = String(f.dataset.gopen).split(":"); Gestao.abrir(g[0], g[1]); } return; }
if (f.dataset.acao && typeof OrcGuiaUI !== "undefined" && OrcGuiaUI.interceptaAtalho && OrcGuiaUI.interceptaAtalho(this, f)) return;
if (f.dataset.acao && f.dataset.acao.indexOf("orcguia-") === 0) { if (typeof OrcGuiaUI !== "undefined") OrcGuiaUI.acao(this, f.dataset.acao, f); return; }
if (f.dataset.acao && f.dataset.acao.indexOf("orcprec-") === 0) { if (typeof OrcPrecosUI !== "undefined") OrcPrecosUI.acao(this, f.dataset.acao, f); return; }
if (f.dataset.conta) { var h = UI.el("lg-email"); if (h) h.value = f.dataset.conta; var i = UI.el("lg-senha"); if (i) i.focus(); return; }
if (f.dataset.cpAdd && this._cp) {
var j = String(f.dataset.cpAdd).split("|");
var k = Bases.obter(j[1], j[0]);
if (k) {
var l = this._cp.comp.insumos.some(function (Aa) { return String(Aa.codigo) === String(k.codigo); });
if (l) { UI.toast("Este insumo já está na composição — ajuste o coeficiente dele.", "erro"); return; }
var m = k.categoria;
if (!m && String(k.tipoItem) !== "insumo") {
m = / COM ENCARGOS COMPLEMENTARES| COM ENCARGOS SOCIAIS|\(HORISTA\)|\(MENSALISTA\)/
.test(String(k.descricao || "").toUpperCase()) ? "MAO DE OBRA" : "COMPOSICAO AUXILIAR";
}
this._cp.comp.insumos.push({
codigo: k.codigo, descricao: k.descricao, unidade: k.unidade,
coeficiente: 1, custoUnitario: Util.num(k.custoUnitario),
categoria: m || (String(k.tipoItem) === "insumo" ? "MATERIAL" : "COMPOSICAO AUXILIAR"),
tipo: k.tipoItem || "insumo",
fonte: j[1]
});
this._cpRender();
UI.toast(k.codigo + " adicionado — ajuste o coeficiente na tabela.", "ok");
}
return;
}
if (f.dataset.cpDel != null && this._cp) {
this._cp.comp.insumos.splice(parseInt(f.dataset.cpDel, 10), 1);
this._cpRender();
return;
}
if (f.dataset.atuBase) {
if (f.disabled) return;
var n = String(f.dataset.atuBase).toUpperCase(), o = this;
var p = f;
p.disabled = true;
var q = function () { return document.getElementById("atu-st-" + n); };
var r = function (Aa, Ba) { var Ca = q(); if (Ca) { Ca.textContent = Aa; Ca.style.color = Ba ? "var(--verde)" : ""; } if (Aa.indexOf("…") < 0) p.disabled = false; };
r("Consultando o servidor…");
if (n === "SINAPI") {
var s = function (Aa, Ba) {
UI.toast("SINAPI atualizada" + (Ba ? " pelo " + Ba : "") + ": competência " + Atualizacao.fmtComp(Aa.de) + " → " + Atualizacao.fmtComp(Aa.para) + " (" + (Aa.itens || 0).toLocaleString("pt-BR") + " itens).", "ok");
o.abrirTabelas();
};
Atualizacao.atualizarSinapi(function (Aa) {
if (Aa.ok && Aa.basePropria) {
r("Você usa uma base PRÓPRIA importada (competência " + Atualizacao.fmtComp(Aa.de) + ") — a atualização oficial não mexe nela. Para voltar à SINAPI oficial, remova a base própria em " + (typeof Icones !== "undefined" ? Icones.get("importar", 15) : "") + " Importar.", true);
return;
}
if (Aa.ok && Aa.atualizou) { s(Aa, "servidor"); return; }
var Ba = Aa.ok ? Aa : null;
r("Servidor " + (Aa.ok ? "sem novidade" : "fora do ar") + " — conferindo o espelho do app…");
Atualizacao.atualizarPeloEspelho(function (Ca) {
if (Ca.ok && Ca.atualizou) { s(Ca, "espelho do app"); return; }
var Da = Atualizacao.mesesAtras(Sinapi.competencia);
var Ea = (Da != null && Da >= 3)
? " Ela é de " + Da + " meses atrás e a SINAPI sai todo mês: a coleta parou em algum lugar, não é você que está em dia."
: "";
if (Ca.ok && Ca.semUf) {
r("O espelho está na competência " + Atualizacao.fmtComp(Ca.para) + " mas ainda não tem o seu estado. A sua continua a " + Atualizacao.fmtComp(Ca.de) + "." + Ea);
return;
}
if (!Ca.ok && !Ba) { r("⚠ " + Ca.erro); UI.toast(Ca.erro, "erro"); return; }
if (!Ca.ok) { r("⚠ " + Ca.erro); return; }
var Fa = Atualizacao._normComp((Ba && Ba.para) || "");
var Ga = Atualizacao._normComp(Ca.para || "");
r("Sem atualização — a mais recente que o servidor e o espelho conhecem é a competência "
+ Atualizacao.fmtComp(Ga > Fa ? Ga : (Fa || Ga))
+ ((Ba && Ba.publicadoEm && Fa && Fa >= Ga) ? ", no ar desde " + Atualizacao.fmtData(Ba.publicadoEm) : "")
+ ". Você já está nela." + Ea, !Ea);
});
});
return;
}
var t = (typeof BasesCat !== "undefined") ? BasesCat.get(n === "GOINFRA" ? "AGETOP" : n) : null;
if (!t || !t.chaveStatus) { r("Este banco não tem atualização online."); return; }
Atualizacao.statusServidor().then(function (Aa) {
var Ba = Aa && Aa[t.chaveStatus];
if (!Ba || !Ba.competencia) { r("O servidor não informou este banco agora — tente mais tarde."); return; }
var Ca = (Bases.lista() || []).filter(function (Fa) { return String(Fa.fonte).toUpperCase() === t.id; })[0];
if (!Ca) {
r("Base não instalada. A mais recente no servidor é a competência " + Atualizacao.fmtComp(Ba.competencia) + ", no ar desde " + Atualizacao.fmtData(Ba.publicadoEm) + " — instale nos botões " + (typeof Icones !== "undefined" ? Icones.get("estoque", 15) : "") + " abaixo.");
return;
}
var Da = BasesCat.cmpVersao(Ba.competencia, Ca.competencia);
if (Da === null) {
r("Este banco numera a tabela em vez de datar a competência (aqui: " + (Ca.competencia || "—") + "); não dá para comparar automaticamente. O servidor está em " + Atualizacao.fmtComp(Ba.competencia) + " — reinstale abaixo se quiser trocar.");
return;
}
if (Da <= 0) {
r("Sem atualização — a mais recente é a competência " + Atualizacao.fmtComp(Ba.competencia) + ", no ar desde " + Atualizacao.fmtData(Ba.publicadoEm) + ". Você já está nela.", true);
return;
}
r("Baixando a competência " + Atualizacao.fmtComp(Ba.competencia) + "…");
var Ea = Ca.competencia;
Bases.instalar(t.id, Ca.sel || null, { pesoMb: t.pesoMb }).then(function (Fa) {
UI.toast(t.nome + " atualizada: competência " + Atualizacao.fmtComp(Ea) + " → " + Atualizacao.fmtComp(Fa.competencia || Ba.competencia) + " (" + (Fa.total || 0).toLocaleString("pt-BR") + " itens).", "ok");
o.abrirTabelas();
}).catch(function (Fa) { r("" + (typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") + " Falhou ao baixar: " + ((Fa && Fa.message) || "erro")); });
}).catch(function () { r("" + (typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") + " Sem conexão com o servidor OrçaPRO agora — a base atual foi mantida."); });
return;
}
if (f.dataset.instalar) {
if (!this._podeBases()) { this._recusaBases("Instalar uma tabela de preço"); return; }
if (f.disabled) return;
var u = String(f.dataset.instalar).toUpperCase(), v = this, w = f;
var x = (typeof BasesCat !== "undefined") ? BasesCat.get(u) : null;
if (!x) { UI.toast("Banco fora do catálogo: " + u, "erro"); return; }
var y = {};
(x.eixos || []).forEach(function (Aa) {
var Ba = UI.el("tabi-" + x.id + "-" + Aa.id);
y[Aa.id] = (Ba && Ba.value) || Aa.padrao;
});
var z = w.textContent;
w.disabled = true; w.textContent = "Instalando…";
v._basesRecusar(u, false);
Bases.instalar(u, y, { pesoMb: x.pesoMb }).then(function (Aa) {
var Ba = Aa.fixada
? " — competência fixada, " + ({ disco: "do disco desta máquina", servidor: "do servidor da RA", espelho: "do espelho do app" }[Aa.origem] || Aa.origem) + "; não atualiza sozinha"
: (Aa.live ? " — do servidor, mais recente" : " — a que veio no app");
UI.toast(x.nome + " instalada: " + Aa.total.toLocaleString("pt-BR") + " itens (" +
((typeof BasesCat !== "undefined" && BasesCat.fmtVersao(Aa.competencia)) || Aa.competencia || "") +
(Aa.uf ? " · " + Aa.uf : "") + ")" + Ba + "." +
(Aa.persistido ? "" : " ⚠ " + Aa.gravErro), Aa.persistido ? "ok" : "erro");
v.abrirTabelas();
}).catch(function (Aa) {
w.disabled = false; w.textContent = z;
UI.toast("Não consegui instalar " + x.nome + ": " + Aa.message, "erro");
});
return;
}
if (f.dataset.aba) { this.aba = f.dataset.aba; this.render(); return; }
if (f.dataset.etapaFoco !== undefined) { this._etapaFoco = f.dataset.etapaFoco || ""; if (typeof PlFixa !== "undefined") PlFixa.esquecerPosicao(); this.render(); return; }
if (f.dataset.acao === "idx-toggle") {
this._idxAberto = !this._idxAberto;
try { localStorage.setItem("orcapro:idxEtapas", this._idxAberto ? "1" : "0"); } catch (Aa) {}
this.render(); return;
}
if (f.dataset.acao === "col-menu") { this._colMenuAberto = !this._colMenuAberto; this.render(); return; }
if (f.dataset.acao === "col-grupo") {
var A = this.orcAtual;
if (!A || typeof Colunas === "undefined") return;
Colunas.definir(A, f.dataset.col, !!f.checked);
this._colMenuAberto = true;
this._persistirColunas(); this.render(); return;
}
if (f.dataset.acao === "col-cat-sem") { this._colunasVerSem(); return; }
if (f.dataset.acao === "col-padrao") {
var B = this.orcAtual;
if (!B || typeof Colunas === "undefined") return;
["pubdi", "cat", "ref"].forEach(function (Aa) { Colunas.definir(B, Aa, null); });
Colunas.definirLimite(B, Colunas.LIMITE_PADRAO);
this._colMenuAberto = true;
this._persistirColunas(); this.render(); return;
}
if (f.dataset.acao === "pl-atalhos") { this._abrirAtalhos(); return; }
if (/^pl-sel-/.test(f.dataset.acao || "")) { this._planilhaLote(f.dataset.acao); return; }
if (f.dataset.acao === "pl-abc" || f.dataset.acao === "pl-abc-a") {
this._plAbc = f.dataset.acao === "pl-abc" ? (this._plAbc ? "" : "1") : (this._plAbc === "A" ? "1" : "A");
try { localStorage.setItem("orcapro:plAbc", this._plAbc); } catch (Aa) {}
this.render(); return;
}
if (f.dataset.acao === "pl-an-toggle" || f.dataset.acao === "pl-an-abrir" || f.dataset.acao === "pl-an-fechar" || f.dataset.acao === "pl-an-item") {
var C = this.orcAtual; if (!C) return;
this._planilhaAnaliticos(C, f.dataset.acao, f.dataset.item);
return;
}
if (f.dataset.acao === "pl-leitura") {
this._plLeitura = !this._plLeitura;
try { localStorage.setItem("orcapro:plLeitura", this._plLeitura ? "1" : "0"); } catch (Aa) {}
this.render(); return;
}
if (f.dataset.acao === "pl-nt-sel" || f.dataset.acao === "pl-nt-todos") {
var D = this.orcAtual; if (!D) return;
if (this._selOrc !== D.id) { this._sel = {}; this._selOrc = D.id; this._selAncora = ""; }
if (f.dataset.acao === "pl-nt-sel") {
if (this._sel[f.dataset.item]) delete this._sel[f.dataset.item]; else this._sel[f.dataset.item] = true;
this._selAncora = f.dataset.item;
} else {
var E = this, F = Array.prototype.filter.call(document.querySelectorAll("#main tr.lin[data-sel]"), function (Aa) { return !/\b(oculta|abc-fora)\b/.test(Aa.className); });
var G = F.length && F.every(function (Aa) { return E._sel[Aa.getAttribute("data-sel")]; });
this._sel = {};
if (!G) F.forEach(function (Aa) { E._sel[Aa.getAttribute("data-sel")] = true; });
}
this._selPintar(); return;
}
if (f.dataset.acao === "lr-abrir") { this._lancRapAbrir(f.dataset.lr); return; }
if (f.dataset.acao === "lr-fechar") { this._lancRapFechar(); return; }
if (f.dataset.acao === "lr-tipo" || f.dataset.acao === "lr-fonte") {
if (!this._lancRap) return;
var H = document.getElementById("lr-q"), I = document.getElementById("lr-qtd");
if (H) this._lancRap.termo = H.value;
if (I) this._lancRap.qtd = I.value;
if (f.dataset.acao === "lr-tipo") this._lancRap.tipo = f.dataset.tipo; else this._lancRap.fonte = String(f.dataset.fonte || "").toUpperCase();
this.render(); this._lancRapFoco(false); return;
}
if (f.dataset.acao === "lr-avancada") {
var J = this._lancRap; if (!J) return;
var K = document.getElementById("lr-q"), L = K ? K.value : J.termo;
this._lancRap = null; this.render();
this.abrirBuscaSinapi(J.etapa, L, J.sub, J.apos);
var M = UI.el("bs-tipo"); if (M) { M.value = J.tipo; try { M.dispatchEvent(new Event("change")); } catch (Aa) {} }
return;
}
if (f.dataset.acao === "lr-pick") { this._lancRapEscolher(f.dataset.pick); return; }
if (f.dataset.acao === "pl-nt-dup") {
var N = this.orcAtual; if (!N) return;
var O = String(f.dataset.item || "").split("|");
if (Orcamento.totais(N).qtdItens >= Auth.limite("limiteItensPorOrcamento")) { UI.toast("Limite de itens do plano atingido. Faça upgrade.", "erro"); return; }
var P = Orcamento.duplicarItem(N, O[0], O[1]);
if (!P) { UI.toast("Nada para duplicar: item do órgão não se duplica.", "erro"); return; }
var Q = this.persistir(); this.render();
if (!this._gravou(Q)) return;
UI.toast("Item duplicado logo abaixo do original.", "ok"); return;
}
if (f.dataset.acao === "pl-compacta") {
this._plCompacta = !this._plCompacta;
try { localStorage.setItem("orcapro:plCompacta", this._plCompacta ? "1" : "0"); } catch (Aa) {}
this.render(); return;
}
if (f.dataset.delOrc) { this.confirmarExcluirOrcamento(f.dataset.delOrc); return; }
if (f.dataset.loteOrc) { c.stopPropagation(); var R = f.dataset.loteOrc; if (this._loteOrc[R]) delete this._loteOrc[R]; else this._loteOrc[R] = true; this.render(); return; }
if (f.dataset.opcEtapa) {
var S = this.orcAtual; if (!S) return;
var T = (S.etapas || []).filter(function (Aa) { return Aa.id === f.dataset.opcEtapa; })[0];
if (!T) return;
var U = !T.opcional;
Orcamento.marcarEtapaOpcional(S, f.dataset.opcEtapa, U);
var V = this.persistir(); this.render();
if (this._gravou(V)) UI.toast(U
? '"' + (T.nome || "Etapa") + '" vira ADICIONAL na proposta: sai fora do valor total, num bloco de opcionais. Na planilha e no Excel ela continua somando.'
: '"' + (T.nome || "Etapa") + '" voltou para o valor fechado da proposta.', "ok");
return;
}
if (f.dataset.abrir) { this.abrirOrcamento(f.dataset.abrir); return; }
if (f.dataset.addItem) {
var W = String(f.dataset.addItem).split("|");
this.abrirBuscaSinapi(W[0], "", W[1] || "");
return;
}
if (f.dataset.addSub) { this.addSubEtapa(f.dataset.addSub); return; }
if (f.dataset.editSub) { var X = String(f.dataset.editSub).split("|"); this.renomearSubEtapa(X[0], X[1]); return; }
if (f.dataset.delSub) { var Y = String(f.dataset.delSub).split("|"); this.removerSubEtapa(Y[0], Y[1]); return; }
if (f.dataset.moverSub) {
if (f.disabled) return;
var Z = String(f.dataset.moverSub).split("|");
Orcamento.moverSubEtapa(this.orcAtual, Z[0], Z[1], parseInt(Z[2], 10));
this.persistir(); this.render(); return;
}
if (f.dataset.editEtapa) { this.renomearEtapa(f.dataset.editEtapa); return; }
if (f.dataset.morEtapa) { if (typeof MorUI !== "undefined") MorUI.abrirEtapa(this, f.dataset.morEtapa); return; }
if (f.dataset.morPorque) { if (typeof MorUI !== "undefined") { var _ = f.dataset.morPorque.split("|"); MorUI.porque(this, _[0], _[1]); } return; }
if (f.dataset.morOk) { if (typeof MorUI !== "undefined") { var $ = f.dataset.morOk.split("|"); MorUI.confirmarOk(this, $[0], $[1]); } return; }
if (f.dataset.morOkEtapa) { if (typeof MorUI !== "undefined") MorUI.confirmarOk(this, f.dataset.morOkEtapa, ""); return; }
if (f.dataset.delEtapa) { this.removerEtapa(f.dataset.delEtapa); return; }
if (f.dataset.toggleEtapa) { this.toggleEtapa(f.dataset.toggleEtapa); return; }
if (f.dataset.moverEtapa) {
if (f.disabled) return;
var aa = String(f.dataset.moverEtapa).split("|");
Orcamento.moverEtapa(this.orcAtual, aa[0], parseInt(aa[1], 10));
this.persistir(); this.render(); return;
}
if (f.dataset.moverItem) {
if (f.disabled) return;
var ba = String(f.dataset.moverItem).split("|");
Orcamento.moverItem(this.orcAtual, ba[0], ba[1], parseInt(ba[2], 10));
this.persistir(); this.render(); return;
}
if (f.dataset.bdiDif) {
var ca = String(f.dataset.bdiDif).split("|");
var da = Orcamento.marcarBdiDiferenciado(this.orcAtual, ca[0], ca[1]);
if (da === null) return;
var ea = this.persistir(); this.render();
if (!this._gravou(ea)) return;
try {
if (da && Orcamento.calcular(this.orcAtual).bdiDiferenciadoIgnorado) UI.toast("⚠ Item marcado, mas o BDI incide sobre o preço final: o diferenciado só vale com o BDI no preço unitário.", "erro");
} catch (Aa) {}
return;
}
if (f.dataset.delItem) {
var fa = f.dataset.delItem.split("|");
this.removerItem(fa[0], fa[1]); return;
}
if (f.dataset.memoria) {
var ga = f.dataset.memoria.split("|");
this.abrirMemoria(ga[0], ga[1]); return;
}
if (f.dataset.ajuste) {
var ha = String(f.dataset.ajuste).split("|");
this.abrirAjuste(ha[0], ha[1]); return;
}
if (f.dataset.ajustesLista) { this.abrirAjustesLista(); return; }
if (f.dataset.ajusteRestaurar) {
var fa = String(f.dataset.ajusteRestaurar).split("|");
this._restaurarAjuste(fa[0], fa[1], fa.slice(2).join("|")); return;
}
if (f.dataset.coefRestaurar) {
var ia = UI._ajusteCtx;
if (ia) {
var ja = Ajustes.delta(ia.item, "coef:" + f.dataset.coefRestaurar,
Ajustes.valorAtual(ia.item, "coef:" + f.dataset.coefRestaurar));
if (ja) this._ajustarCoeficiente(f.dataset.coefRestaurar, ja.base);
}
return;
}
if (f.hasAttribute && f.hasAttribute("data-an-voltar")) {
var ka = (this._anPilha || []).pop();
if (ka) this.verInsumos(ka.codigo, ka.refItem, ka.fonteBase, "pop");
return;
}
if (f.hasAttribute && f.hasAttribute("data-an-desc")) {
var la = f.getAttribute("aria-expanded") === "true";
f.setAttribute("aria-expanded", la ? "false" : "true");
return;
}
if (f.dataset.verInsumos) { this.verInsumos(f.dataset.verInsumos, f.dataset.viItem, f.dataset.viBase, f.dataset.viNav ? "push" : undefined); return; }
if (f.dataset.baseRemover) {
if (!this._podeBases()) { this._recusaBases("Remover uma tabela de preço"); return; }
var ma = String(f.dataset.baseRemover).toUpperCase(), na = this;
if (ma === "PROPRIA") {
var oa = Bases.extras().filter(function (Aa) { return Aa.fonte === "PROPRIA"; })[0];
var pa = oa && oa.itens ? oa.itens.length : 0;
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") + " Apagar a base própria?", '<p style="font-size:13px">A base própria tem <b>' + pa + ' composição(ões) criada(s) por você</b>. Diferente das bases importadas, elas <b>não existem em nenhum arquivo</b> para reimportar — apagar é definitivo.</p>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Apagar mesmo assim", classe: "danger", onClick: function () { Bases.remover("PROPRIA"); Bases.persistir(Auth.empresaId(), { permitirRemocao: true }); UI.fecharModal(); UI.toast("Base própria removida.", "ok"); na.abrirTabelas(); } }
]);
return;
}
var qa = (Bases.lista().filter(function (Aa) { return Aa.fonte === ma; })[0] || {}).catId || ma;
Bases.remover(ma); Bases.persistir(Auth.empresaId(), { permitirRemocao: true });
this._basesRecusar(ma, true); if (qa !== ma) this._basesRecusar(qa, true);
UI.toast("Base removida. Ela não volta sozinha — para usar de novo, instale em Tabelas.", "ok"); this.abrirTabelas(); return;
}
if (f.dataset.atzCarregar) { this.carregarCompetencia(f.dataset.atzCarregar, true); return; }
if (f.dataset.atzBaixar) { this.carregarCompetencia(f.dataset.atzBaixar, false); return; }
var ra = f.dataset.acao;
if (ra && this._ACAO_CRONO_RE.test(ra)) { if (this._acaoCrono(ra, f, c)) return; }
switch (ra) {
case "etapas-recolher-todas": return this.recolherTodasEtapas();
case "minhas-composicoes": this.minhasComposicoes(); break;
case "mc-ver": this.verInsumos(f.dataset.cod); break;
case "mc-editar": this.editarComposicao(f.dataset.cod); break;
case "mc-editar-insumo": this.editarInsumoProprio(f.dataset.cod); break;
case "mc-duplicar": this.duplicarComposicao(f.dataset.cod); break;
case "mc-excluir": this.excluirProprio(f.dataset.cod); break;
case "mc-limpar-clones": this.limparClonesProprias(); break;
case "cp-memoria": this.cpMemoria(f.dataset.i); break;
case "cp-novo-insumo": this._cpNovoInsumoInline(); break;
case "cp-salvar-insumo": this._cpSalvarInsumoInline(); break;
case "cp-voltar-busca": this._cpBuscar(this._cp && this._cp.busca); break;
case "entrar": this.entrar(); break;
case "ver-senha": this._verSenha(f); break;
case "logout":
if (this._demo) { try { location.href = location.pathname; } catch (Aa) {} break; }
if (typeof BIM !== "undefined" && BIM.reuniao && BIM.reuniao.ativa) { try { BIM.reuniao.sair(); } catch (Aa) {} }
try { clearTimeout(this._nuvemTimer); this._nuvemTimer = null; } catch (Aa) {}
if (typeof Nuvem !== "undefined") Nuvem.sair(); Auth.logout(); this.tela = "login"; this.orcAtual = null; this.render(); break;
case "tema": this.abrirTema(); break;
case "tema-alternar": this.alternarTema(); break;
case "minha-foto": this.abrirMinhaFoto(); break;
case "versao-selo": if (typeof AutoUpdate !== "undefined" && AutoUpdate.clicarSelo) AutoUpdate.clicarSelo(); break;
case "atualizar": if (typeof AutoUpdate !== "undefined" && AutoUpdate.forcar) AutoUpdate.forcar(); break;
case "tema-op": this.aplicarTema(f.dataset.temaVal, null); break;
case "tema-fonte": this.aplicarTema(document.documentElement.getAttribute("data-tema"), f.dataset.fonteVal); break;
case "tema-mov": this.aplicarMovimento(f.dataset.movVal); break;
case "esqueci-senha": this.redefinirSenhaUI(); break;
case "empresa": this.abrirEmpresa(); break;
case "gestao-empresa": this.abrirGestaoEmpresa(); break;
case "licenca": this.abrirLicenca(); break;
case "fila-certamepro": if (typeof LicitacaoFilaUi !== "undefined") LicitacaoFilaUi.abrir(); break;
case "backup": this.abrirBackup(); break;
case "nuvem": this.abrirNuvem(); break;
case "celular": this.abrirCelular(); break;
case "backup-export": this.exportarBackup(); break;
case "menu": { var sa = document.querySelector(".app"); if (sa) sa.classList.toggle("menu-aberto"); break; }
case "conta": {
var ta = f.closest(".topbar-conta"); if (!ta) break;
ta.classList.toggle("aberto");
var ua = ta.querySelector(".conta-drop");
if (ua) {
ua.style.left = "";
if (ta.classList.contains("aberto")) {
var va = ta.getBoundingClientRect().left, wa = window.innerWidth || document.documentElement.clientWidth, xa = 0;
if (va + ua.offsetWidth > wa - 8) xa = wa - 8 - (va + ua.offsetWidth);
if (va + xa < 8) xa = 8 - va;
if (xa) ua.style.left = Math.round(xa) + "px";
}
}
break;
}
case "instalar-app": this.instalarApp(); break;
case "tabelas": this.abrirTabelas(); break;
case "escanear-pasta": this.escanearPastaUI(); break;
case "cron-recalc": this.cronRecalc(); break;
case "cron-reset": this.cronReset(); break;
case "cron-ia": this.iaEditarAbrir({ alvo: "cronograma", pronto: "refinar" }); break;
case "ia-editar": this.iaEditarAbrir({}); break;
case "ia-desfazer": this.iaDesfazer(); break;
case "cron-pdf": this.cronPDF(); break;
case "cron-msproject": this.cronMSProject(); break;
case "crono-sub": this._cronoEstado("_cronoSub", f.dataset.sub); break;
case "janela-abrir":
if (this.orcAtual && typeof Janelas !== "undefined") {
var ya = (this._cronoSub && this._cronoSub[this.orcAtual.id]) || "cronograma";
try { var za = document.querySelector("#aba-conteudo .cx[data-cx-sub]"); if (za) ya = za.getAttribute("data-cx-sub") || ya; } catch (Aa) {}
Janelas.abrir(this.orcAtual.id, this.aba || "planilha", ya);
}
break;
case "crono-det": this._cronoEstado("_cronoDet", f.dataset.det); break;
case "crono-ir-ff": this.aba = "cronograma"; this._cronoEstado("_cronoSub", "fisico"); break;
case "crono-abrir": this._cronoAbrirEtapa(f.dataset.etapa, f.dataset.valor); break;
case "crono-ff": this._cronoFFEstado(f.dataset.camada, f.dataset.modo); break;
case "crono-exec": this.cronExecAlternar(f.dataset.ligar === "1"); break;
case "crono-zoom": this._gxZoom(f.dataset.dir === "1" ? 1 : (f.dataset.dir === "-1" ? -1 : String(f.dataset.dir || "auto")), null); break;
case "crono-arrasto-desfazer": this.cronoArrastoDesfazer(); break;
case "crono-soltar-data": this._cronoSoltarData(f.dataset.id); break;
case "gx-colunas": if (typeof GanttGradeUI !== "undefined" && GanttGradeUI.colunas) GanttGradeUI.colunas(this, f.dataset.ligar === "1"); break;
case "crono-hist": this._cronoHistAbrir(f.dataset.hxAbrir === "1"); break;
case "crono-hist-per": this._cronoHistEstado({ periodo: f.dataset.per === "mes" ? "mes" : "semana" }); break;
case "crono-hist-base": this._cronoHistBase(); break;
case "crono-hist-fora": this._cronoHistEstado({ fora: !(this._cronoHistEstado(null, true) || {}).fora }); break;
case "crono-lob": this._cronoHistEstado({ lob: f.dataset.hxAbrir === "1" }); break;
case "crono-fluxo": this._cronoHistEstado({ fluxo: f.dataset.hxAbrir === "1" }); break;
case "crono-saude": this._cronoSaudeEstado({ aberto: f.dataset.csAbrir === "1" }); break;
case "crono-saude-fundo": this.cronoSaudeFundo(f.dataset.fundo === "1"); break;
case "crono-ir-no": this.cronoIrAoNo(f.dataset.no, f.dataset.etapa); break;
case "crono-seq": this.cronoSeqAbrir(); break;
case "crono-replan": this.cronoReplanAbrir(); break;
case "crono-docs": this.cronoDocsAbrir(); break;
case "crono-doc": this.cronoDocGerar(f.dataset.doc); break;
case "crono-mpp-status": this.cronoMppStatus(true); break;
case "crono-mpp": this.cronoMppGerar(); break;
case "crono-params": this.cronParamsAvancados(); break;
case "crono-detalhar": this.cronDetalharEtapa(f.dataset.etapa); break;
case "crono-revisao": if (this.orcAtual) this.criarRevisao(this.orcAtual); break;
case "crono-plano-iniciar": this.cronoIniciarPlano(f.dataset.obra); break;
case "crono-obra-criar": this.cronoCriarObra(); break;
case "crono-obra-passar": this.cronoPassarObra(f.dataset.obra); break;
case "crono-obra-sel": this._cronoEstado("_cronoObraSel", f.dataset.obra || null); break;
case "crono-editar": this._cronoEstado("_cronoEditaPlano", f.dataset.modo === "plano"); break;
case "crono-congelar": this.cronoCongelar(f.dataset.obra, f.dataset.reprogramar === "1"); break;
case "crono-historico": this.cronoHistorico(f.dataset.obra); break;
case "crono-planejamento": this.cronoAbrirPlanejamento(f.dataset.obra); break;
case "crono-abrir-orc": this.cronoAbrirOrcamento(f.dataset.orc); break;
case "exec-recalc": this.execRecalc(); break;
case "exec-cronograma": this.execEnviarCronograma(); break;
case "parede-explodir": this.paredeExplodir(); break;
case "parede-aplicar": this.paredeAplicar(); break;
case "novo": this.novoOrcamento(); break;
case "liberar-ilegivel": this.liberarIlegiveis(); break;
case "backup-pausa-fim": this.backupPausaFim(); break;
case "copiar-orc": this.copiarOrcamento(); break;
case "importar-sinapi": this.abrirImportSinapi(); break;
case "assin-contratar": this.assinContratar(f.dataset.id); break;
case "assin-importar": this.assinImportar(f.dataset.id); break;
case "base-oficial": this.voltarBaseOficial(); break;
case "atualizar": this.abrirAtualizar(); break;
case "previa-sair": if (typeof PreviewCli !== "undefined") PreviewCli.sair(); break;
case "previa-abrir": this.abrirPrevia(); break;
case "processar-import": this.processarImportSinapi(); break;
case "voltar": this.tela = "lista"; this.orcAtual = null; this.render(); break;
case "add-etapa": this.addEtapa(); break;
case "salvar-bdi": this.salvarBdi(); break;
case "exportar": this.exportar(); break;
case "cenarios": this.compararCenarios(); break;
case "criar-composicao": this.criarComposicao(); break;
case "orcamentista-importacao": this.orcamentistaDaImportacao(); break;
case "orcamentista-orcamento": this.orcamentistaDoOrcamento(); break;
case "cp-agente": this.cpAgente(); break;
case "cp-passo1": this._cp.passo = 1; this._cpRender(); break;
case "cp-passo2": this._cpColeta1(); this._cp.passo = 2; this._cpRender(); break;
case "cp-salvar": this.cpSalvar(); break;
case "aplicar-cenario": this.aplicarCenario(f.dataset.bdi); break;
case "exportar-excel": this.exportarExcel(); break;
case "saidas-doc": if (typeof SaidasUI !== "undefined") SaidasUI.abrir(this); break;
case "insumos-carregar-base": this._insumosCarregarBase(); break;
case "insumos-csv": this._insumosCsv(); break;
case "reimportar-excel": this.reimportarExcel(); break;
case "importar-planilha": this.importarPlanilha(); break;
case "recuperar-planilha": this.recuperarPlanilha(); break;
case "orc-aprov": this.orcAprovar(f.dataset.aprov); break;
case "esc-elaborar": this.escopoElaborar(f.dataset.i); break;
case "escopo-sugerir": this.escopoSugerir(); break;
case "escopo-aux-nenhum": this.escopoAuxNenhum(); break;
case "escopo-aux-add": this.escopoAuxAdd(); break;
case "escopo-planilha": this.escopoPlanilha(); break;
case "escopo-memorial": this.escopoMemorial(); break;
case "escopo-documento": this.escopoDocumento(); break;
case "qi-calcular": this.qiCalcular(); break;
case "fechar-valor": this.fecharValor(); break;
case "margem-abrir": if (typeof MargemUI !== "undefined") MargemUI.abrir(this); break;
case "fechar-desfazer": this.fecharDesfazer(); break;
case "lic-desconto": this.licitacaoDesconto(); break;
case "lic-pacote": this.licitacaoPacote(); break;
case "lic-bases-auto": if (this.orcAtual) { if (this._licAutoFeito) delete this._licAutoFeito[this.orcAtual.id]; this._licAutoBases(this.orcAtual); } break;
case "lic-faixa-semdet": this._licFaixaSemDetalhe(); break;
case "lic-readequar": this.licitacaoReadequar(); break;
case "orc-ref": if (typeof OrcRefUI !== "undefined") OrcRefUI.abrir(this.orcAtual); break;
case "orc-precospub": if (typeof PrecosPubUI !== "undefined") PrecosPubUI.abrirOrcamento(this); break;
case "orc-reajuste": if (typeof ReajusteUI !== "undefined") ReajusteUI.abrirOrcamento(this); break;
case "lic-desconto-desfazer": this.licitacaoDescontoDesfazer(); break;
case "lic-desconto-itens": this.licitacaoDescontoItens(); break;
case "lic-desconto-itens-desfazer": this.licitacaoDescontoItensDesfazer(); break;
case "lic-cenarios": this.licitacaoCenarios(); break;
case "lic-trava": this.licitacaoTrava(); break;
case "lic-devolver": this.devolverCertame(); break;
case "lic-orcar-auto": this.licitacaoAutomatica({ origem: "botao" }); break;
case "lic-auto-ver": this.licAutoVer(); break;
case "lic-auto-conferido": this.licAutoConferido(); break;
case "lic-base-instalar": this.licBaseInstalar(f.dataset.licBase); break;
case "lic-base-outra": this.licBaseOutra(f.dataset.licBase); break;
case "mem-agente": this.memAgente(false); break;
case "mem-agente-ia": this.memAgente(true); break;
case "mem-calc": this.memCalcular(); break;
case "fo-exportar": this.exportarCarteira(); break;
case "fo-limpar": this._filtroOrc = null; this.render(); break;
case "orc-lote-todos": this._loteTodos(); break;
case "orc-lote-excluir": this.confirmarExcluirLote(Object.keys(this._loteOrc), "Excluir orçamentos selecionados?"); break;
case "orc-lote-copias": this.confirmarExcluirLote(this._loteVisiveis().filter(function (Aa) { return Aa.copiaMotivo === "reimportacao-pacote"; }).map(function (Aa) { return Aa.id; }), "Limpar cópias de reimportação?"); break;
case "import-reanalisar": this.importRemapear(); break;
case "import-confirmar": this.criarOrcamentoDaImportacao(); break;
case "config-orc": this.editarDadosOrc(); break;
case "parametros-orc":
if (this.orcAtual && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(this.orcAtual)) {
UI.toast("Este orçamento está " + ((Aprovacao.ESTADOS[this.orcAtual.estadoAprovacao] || {}).rotulo || "aprovado") + " — os parâmetros não mudam mais. Para alterar, crie uma revisão.", "erro");
break;
}
if (typeof OrcWizard !== "undefined" && this.orcAtual) OrcWizard.editarParametros(this, this.orcAtual);
break;
case "escopo": this.abrirEscopo(); break;
case "escopo-ia": this.analisarEscopoIA(); break;
case "escopo-param-previa": this.escopoParamPrevia(); break;
case "escopo-completo": this.escopoGerarCompleto("entrada"); break;
case "escopo-completo-rev": this.escopoGerarCompleto("revisao"); break;
case "pendentes-ia": this.precificarPendentesIA(); break;
case "item-compor-ia": this.precificarPendentesIA(String(f.dataset.item || "")); break;
case "vaga-pdf": this.abrirVagaPdf(String(f.dataset.item || "")); break;
case "vaga-preencher": this.preencherVaga(String(f.dataset.item || "")); break;
case "escopo-casar": this.refinarEscopoCasar(); break;
case "escopo-analisar": this.analisarEscopo(); break;
case "escopo-confirmar": this.confirmarEscopo(); break;
case "proposta": this.gerarProposta(); break;
case "proposta-enviada": this.abrirPropostaEnviada(); break;
case "proposta-resposta": this.abrirPropostaResposta(); break;
case "proposta-whatsapp": this.abrirPropostaWhatsApp(); break;
case "comercial-salvar-padrao": this.salvarComercialPadrao(); break;
case "comercial-usar-padrao": this.usarComercialPadrao(); break;
case "apresentar": this.apresentarOrcamento(); break;
case "laudo": this.gerarLaudo(); break;
case "relatorio": this.gerarRelatorio(); break;
case "proposta-imprimir": window.print(); break;
case "proposta-word": if (this._propostaWord) this._propostaWord(); break;
case "proposta-pdf": if (this._propostaPdf) this._propostaPdf(); break;
case "proposta-alternar": if (this._propostaAlternar) this._propostaAlternar.onClick(); break;
case "proposta-fechar": this.fecharProposta(); break;
}
},
apresentarOrcamento: function () {
if (!this.orcAtual || typeof Apresentacao === "undefined") { UI.toast("Abra um orçamento primeiro.", "erro"); return; }
var c = Orcamento.itensSemPreco(this.orcAtual);
if (c.length) {
UI.toast("⛔ " + c.length + " item(ns) sem preço (" + c.slice(0, 3).map(function (e) { return e.numero; }).join(", ") + (c.length > 3 ? "…" : "") + "). Preencha o custo na planilha antes de apresentar.", "erro");
return;
}
var d = Orcamento.itensSemQuantidade ? Orcamento.itensSemQuantidade(this.orcAtual) : [];
if (d.length) {
UI.toast("⚠ " + d.length + " item(ns) sem quantidade. Clique em Calcular na linha para levantar a metragem antes de apresentar.", "erro");
return;
}
Apresentacao.abrir(this.orcAtual);
},
onChange: function (c) {
if (c.target && c.target.getAttribute && c.target.getAttribute("data-col-limite") != null) {
var d = this.orcAtual;
if (d && typeof Colunas !== "undefined") {
if (!Colunas.definirLimite(d, c.target.value)) UI.toast("Informe um percentual entre 0 e 1000 (ex.: 5 ou 7,5).", "erro");
else this._persistirColunas();
this._colMenuAberto = true; this.render();
}
return;
}
var e = (c.target && c.target.getAttribute) ? c.target.getAttribute("data-acao") : null;
if (e && this._ACAO_CRONO_RE.test(e)) { if (this._acaoCrono(e, c.target, c)) return; }
if (c.target && c.target.getAttribute && c.target.getAttribute("data-ia-idx") != null) {
this._iaAlternarTela(parseInt(c.target.getAttribute("data-ia-idx"), 10), !!c.target.checked);
return;
}
if (c.target && c.target.getAttribute && c.target.getAttribute("data-crono-zoom") != null) {
this._gxZoom(String(c.target.value || "auto"), null);
return;
}
if (c.target && c.target.getAttribute && c.target.getAttribute("data-crono-hist-teto") != null) {
this._cronoHistEstado({ teto: String(c.target.value == null ? "" : c.target.value).trim() });
return;
}
if (c.target && c.target.getAttribute && c.target.getAttribute("data-sq-idx") != null) {
this._cronoSeqAlternar(c.target.getAttribute("data-sq-idx"), !!c.target.checked);
return;
}
if (c.target && c.target.getAttribute && c.target.getAttribute("data-rp-idx") != null) {
if (this._rp) this._rp.marc[Number(c.target.getAttribute("data-rp-idx"))] = !!c.target.checked;
return;
}
if (c.target && c.target.getAttribute && c.target.getAttribute("data-ia-alvo-chip") != null) {
var f = UI.el("ia-exemplos");
if (f) f.innerHTML = this._iaExemplosHtml(c.target.value);
return;
}
if (c.target && c.target.getAttribute && c.target.getAttribute("data-item-sub")) {
var g = String(c.target.getAttribute("data-item-sub")).split("|");
var h = c.target.value || "";
Orcamento.moverItemParaSub(this.orcAtual, g[0], g[1], h);
this.expandirEtapa(g[0], h);
var i = this.persistir(); this.render();
if (this._gravou(i)) UI.toast(h ? "Item movido para a sub etapa." : "Item solto na etapa.", "ok");
return;
}
if (c.target && c.target.getAttribute && c.target.getAttribute("data-pc-cand") != null && this._pcPreview) {
var j = parseInt(c.target.getAttribute("data-pc-cand"), 10), k = parseInt(c.target.value, 10);
var l = (this._pcPreview.resultado.camadas || []).filter(function (ea) { return ea.seq === j; })[0];
if (l && l.candidatos[k]) {
l.escolhido = k;
var m = l.candidatos[k];
var n = Util.unidadeChave(m.item.unidade) !== Util.unidadeChave(l.unidade);
l.unidadeDivergente = n; l.status = l.qtdZero ? l.status : (n ? "revisar" : "ok"); l.confianca = Util.num(m.confianca);
var o = this._pcPreview.resultado, p = 0, q = 0, r = 0;
o.camadas.forEach(function (ea) { if (ea.qtdZero) return; if (ea.status === "ok") p++; else if (ea.status === "revisar") q++; else r++; });
o.nOk = p; o.nRevisar = q; o.nPendentes = r;
this.render();
}
return;
}
if (c.target.id === "emp-logo") {
var s = c.target.files && c.target.files[0];
if (!s) return;
if (s.size > 2 * 1024 * 1024) { UI.toast("Logo muito grande (máx. 2 MB).", "erro"); return; }
var t = this, u = new FileReader();
u.onload = function () {
t._logoPendente = u.result;
var ea = UI.el("emp-logo-prev");
if (ea) ea.innerHTML = '<img src="' + u.result + '" style="max-height:72px;border:1px solid var(--linha);border-radius:6px;padding:4px;background:#fff">';
};
u.readAsDataURL(s);
return;
}
if (c.target.id === "emp-timbradoTopo-arq" || c.target.id === "emp-timbradoFundo-arq") {
var v = c.target.files && c.target.files[0];
if (!v) return;
var w = c.target.id === "emp-timbradoTopo-arq" ? "timbradoTopo" : "timbradoFundo", x = this;
if (v.size > 8 * 1024 * 1024) { UI.toast("Imagem muito grande (máx. 8 MB).", "erro"); return; }
var y = new FileReader();
y.onload = function () {
var ea = new Image();
ea.onload = function () {
var fa = Math.min(1, 1100 / Math.max(ea.width, ea.height)), ga = document.createElement("canvas");
ga.width = Math.max(1, Math.round(ea.width * fa)); ga.height = Math.max(1, Math.round(ea.height * fa));
ga.getContext("2d").drawImage(ea, 0, 0, ga.width, ga.height);
var ha = ""; try { ha = ga.toDataURL("image/png"); } catch (ja) { ha = y.result; }
x._timbradoPend = x._timbradoPend || {}; x._timbradoPend[w] = ha;
var ia = UI.el("emp-" + w + "-prev");
if (ia) ia.innerHTML = '<img src="' + ha + '" style="max-height:56px;border:1px solid var(--linha);border-radius:6px;padding:3px;background:#fff">';
};
ea.onerror = function () { UI.toast("Não consegui ler essa imagem.", "erro"); };
ea.src = y.result;
};
y.readAsDataURL(v);
return;
}
if (c.target.id === "bkp-file") { var z = c.target.files && c.target.files[0]; if (z) this.importarBackup(z); return; }
if (c.target.id === "bkp-perfil") { var A = c.target.files && c.target.files[0]; if (A) this.recuperarPerfilDeBackup(A); return; }
if (c.target.id === "fs-file") { var B = c.target.files && c.target.files[0]; if (B && typeof Gestao !== "undefined") Gestao.fsImportarArquivo(B); return; }
if (c.target.matches("[data-base-toggle]")) { Bases.setAtiva(c.target.dataset.baseToggle, c.target.checked); try { Bases.persistir(Auth.empresaId()); } catch (ea) {} return; }
if (c.target.matches("[data-crono-sub-dur]") || c.target.matches("[data-crono-sub-pred]") || c.target.matches("[data-cron-dur]") || c.target.matches("[data-cron-pred]") ||
c.target.matches("[data-crono-extra-nome]") || c.target.matches("[data-crono-extra-dur]") || c.target.matches("[data-crono-extra-pred]")) {
var C = c.target.dataset;
var D = (C.cronoSubDur != null || C.cronDur != null || C.cronoExtraDur != null) ? "dur"
: (C.cronoExtraNome != null ? "nome" : "pred");
var E = C.cronoSubDur != null ? C.cronoSubDur : (C.cronoSubPred != null ? C.cronoSubPred
: (C.cronDur != null ? C.cronDur : (C.cronPred != null ? C.cronPred
: (C.cronoExtraNome != null ? C.cronoExtraNome : (C.cronoExtraDur != null ? C.cronoExtraDur : C.cronoExtraPred)))));
var F = this._cronoGravarDigitado({ id: E, campo: D, texto: c.target.value, origem: "tabela" });
if (!F || !F.ok || F.mudou === false) this.render();
return;
}
if (c.target.matches("[data-crono-sub-eq]")) {
var G = this._cronoAlvo(); if (!G || typeof Cronograma === "undefined" || typeof CronoExecUI === "undefined") return;
if (G.travado) { this._cronoTravado(G); return; }
var H = c.target.dataset;
var I = "eq";
var J = H.cronoSubEq;
var K = null; try { K = Cronograma.estimar(G.orc); } catch (ea) { K = null; }
var L = CronoExecUI.editarFolha(G.cron, Cronograma.eap(G.orc), I, J, c.target.value);
if (!L.ok) { UI.toast(L.msg, "erro"); this.render(); return; }
if (L.mudou) G.salvar({ cronoAntes: K });
if (L.msg) UI.toast(L.msg, "info");
this.render(); return;
}
if (c.target.matches("[data-crono-corte]")) {
var M = c.target.getAttribute("data-crono-corte"), N = String(c.target.value || "").trim();
if (!M) return;
this._cronoCorte = (this._cronoCorte && typeof this._cronoCorte === "object") ? this._cronoCorte : {};
if (/^\d{4}-\d{2}-\d{2}$/.test(N)) this._cronoCorte[M] = N; else delete this._cronoCorte[M];
this._cronoRepintar(); return;
}
if (c.target.matches("input[data-cp-coef]") && this._cp) {
var O = parseInt(c.target.dataset.cpCoef, 10);
if (this._cp.comp.insumos[O]) {
this._cp.comp.insumos[O].coeficiente = Util.num(c.target.value);
this._cpAtualizarPrevia(O);
}
return;
}
if (c.target.matches("input[data-cp-preco]") && this._cp) {
var P = parseInt(c.target.dataset.cpPreco, 10);
var Q = this._cp.comp.insumos[P];
if (Q) {
var R = Util.num(c.target.value);
Q.custoUnitario = R;
if (R > 0 && Q.codigo && Store.salvarPrecoInsumo) {
Store.salvarPrecoInsumo(Auth.empresaId(), String(Q.codigo), R);
UI.toast("Cotação de " + Q.codigo + " salva (" + Util.fmtMoeda(R) + ") — vale em toda composição que usa este insumo.", "ok");
}
this._cpAtualizarPrevia(P);
}
return;
}
if (c.target.matches("input[data-coef-aj]")) {
this._ajustarCoeficiente(c.target.dataset.coefAj, c.target.value);
return;
}
if (c.target.matches("input[data-preco-insumo]")) {
var S = c.target.dataset.precoInsumo;
var T = Util.num(c.target.value);
Store.salvarPrecoInsumo(Auth.empresaId(), S, T);
UI.toast(T > 0
? "Preço de " + S + " salvo (" + Util.fmtMoeda(T) + ") — vale em toda composição que usa este insumo."
: "Preço de " + S + " removido — o insumo voltou a pendente.", T > 0 ? "ok" : "erro");
var U = (document.querySelector("#modal-bg header h2") || {}).textContent || "";
var V = U.match(/composição(?:\s+própria)?\s+(\S+)/i);
if (V && typeof Analitico !== "undefined" && Analitico.obter) {
var W = Analitico.obter(V[1]);
if (W) {
var X = document.querySelector("#modal-bg .modal .body");
if (X) X.innerHTML = UI.renderInsumos(W, this._baseUf || Sinapi.uf || null, { trilha: (this._anPilha || []).map(function (ea) { return ea.codigo; }) });
}
}
if (UI._refreshAvisosInsumo) UI._refreshAvisosInsumo();
return;
}
if (c.target.matches("input.cell[data-edit]")) {
var Y = c.target.dataset;
var Z = {}; Z[Y.edit] = c.target.value;
Orcamento.atualizarItem(this.orcAtual, Y.eta, Y.itm, Z);
this.persistir();
this.render();
}
if (c.target.id === "bdi-modelo") {
var _ = c.target.value;
if (_ !== "custom") {
var $ = (_ === "dnit" && typeof DnitBdi !== "undefined") ? DnitBdi.params() : Bdi.paramsDoModelo(_);
["AC", "S", "R", "G", "DF", "L", "I"].forEach(function (ea) {
var fa = UI.el("bdi-" + ea); if (fa) fa.value = Util.fmtNum($[ea], 2);
});
this.recalcBdiPreview();
}
}
if (c.target.id && c.target.id.indexOf("bdi-") === 0 && c.target.id !== "bdi-modelo") {
var aa = UI.el("bdi-modelo"); if (aa) aa.value = "custom";
this.recalcBdiPreview();
}
if (c.target.matches("[data-esc-pick]")) {
var ba = +c.target.dataset.escPick;
this._escopo[ba].escolhido = parseInt(c.target.value, 10);
this._refreshConfianca(ba);
}
if (c.target.matches("[data-esc-qtd]")) {
var ca = +c.target.dataset.escQtd;
this._escopo[ca].quantidade = Util.num(c.target.value);
}
if (c.target.id === "cron-meses") {
var da = parseInt(Util.num(c.target.value), 10);
if (da >= 1 && da <= 60) { this.orcAtual.cronogramaMeses = da; this.orcAtual.cronogramaMesesManual = true; this.persistir(); this.render(); }
}
if (c.target.matches && c.target.matches("[data-gacao]") && c.target.tagName === "SELECT") {
if (typeof Gestao !== "undefined") Gestao.acao(c.target.dataset.gacao, { value: c.target.value }, this);
}
},
_refreshConfianca: function (c) {
var d = this._escopo[c];
var e = document.querySelector('[data-esc-conf="' + c + '"]');
if (!e) return;
if (d.escolhido > -1 && d.candidatos[d.escolhido]) {
var f = d.candidatos[d.escolhido], g = Escopo.nivel(f.confianca);
e.innerHTML = '<span class="pill" style="background:var(--' + g.cor + ');color:var(--sobre-aco,#fff)">' + g.rotulo + ' ' + (Util.num(f.confianca) || 0) + '%</span>';
} else {
e.innerHTML = '<span class="pill proprio">Pendente</span>';
}
},
_processarLinkAcesso: function () {
var c = this;
try {
var d = new URLSearchParams(location.search || "");
var e = String(d.get("lic") || "").trim(), f = String(d.get("u") || "").trim();
if (!e && !f) return;
if (f) { try { localStorage.setItem("orcapro:login-sugerido", f); } catch (k) {} }
try { history.replaceState(null, "", location.pathname); } catch (k) {}
if (!e || typeof Licenca === "undefined") return;
var g = Licenca.status();
if (Licenca.chave() === e && g && g.ativo && !g.trial) return;
if (g && g.ativo && !g.trial && Licenca.chave() && Licenca.chave() !== e) {
var h = Auth.mascararEmail(g.email) ? " (" + Auth.mascararEmail(g.email) + ")" : "";
var i = Auth.avisoTrocaLicenca(h);
var j = false;
try { j = window.confirm(i); } catch (k) { j = false; }
if (!j) {
if (typeof UI !== "undefined") UI.toast("Licença deste aparelho mantida. Nada foi alterado.", "ok");
return;
}
}
this._ativandoPorLink = true;
Licenca.ativarOnline(e, function (k) {
c._ativandoPorLink = false;
if (k && k.ok) {
if (typeof UI !== "undefined") UI.toast("" + (typeof Icones !== "undefined" ? Icones.get("check", 15) : "") + " Licença da empresa ativada neste aparelho! Entre com o seu usuário e senha.", "ok");
try { if (typeof Telemetria !== "undefined") Telemetria.iniciar(); } catch (m) {}
var l = Auth.usuario();
if (f && l && l.papel === "admin" && !l.email && !l.usuarioId) { Auth.logout(); c.tela = "login"; c.render(); c._conferirAcessosNaNuvem(); return; }
try { c._conectarNuvemLicenca(); } catch (m) {}
c.renderFundo();
} else if (typeof UI !== "undefined") {
UI.toast("Não deu pra ativar por este link: " + ((k && k.erro) || "erro de conexão") + ". Tente com internet ou fale com o administrador.", "erro");
try { if (typeof Telemetria !== "undefined" && Telemetria.gate(function () { Telemetria.iniciar(); c.render(); })) return; } catch (m) {}
c.renderFundo();
}
});
} catch (k) {}
},
_nuvemTentativa: 0,
_nuvemTimer: null,
_nuvemGatilhoRede: false,
_aoMudarNaNuvem: function (c, d) {
if (d === "pesos_bloco" && window.Blocos) Blocos.usarOverrides(c);
if (typeof PropriaSync !== "undefined" && (d === PropriaSync.ENTIDADE || d === "_lapides")) this._propriaDaNuvem();
if (d === "orcamentos" || d === "_lapides" || d === "crono_obra" || d === "obras" || d === "rdo" || d === "medicoes" ||
d === "crono_selo" || d === "crono_alt") {
this._relerAgendar(d);
return;
}
if (this.tela === "lista") this.renderFundo();
},
_conectarNuvemLicenca: function () {
var c = this;
try {
clearTimeout(this._nuvemTimer);
if (typeof Nuvem !== "undefined" && Nuvem._acessosEmCurso) { Nuvem._acessosEmCurso.then(function () { c._conectarNuvemLicenca(); }); return; }
var d = (typeof Licenca !== "undefined" && Licenca.status) ? Licenca.status() : null;
if (!d || !d.ativo || d.trial) return;
if (typeof Nuvem === "undefined" || !Nuvem.disponivel()) return;
if (Nuvem.desligadaPeloUsuario && Nuvem.desligadaPeloUsuario()) return;
if (typeof Auth !== "undefined" && Auth.usuario && !Auth.usuario()) return;
var e = Licenca.chave(); if (!e) return;
var f = Auth.empresaId();
if (typeof Nuvem !== "undefined" && Nuvem._escutando && Nuvem._escutando !== f && Nuvem._un && Nuvem._un.length) {
try { Nuvem._un.forEach(function (g) { g(); }); Nuvem._un = []; Nuvem._escutando = null; } catch (g) {}
}
if (!this._nuvemGatilhoRede && a.addEventListener) {
this._nuvemGatilhoRede = true;
a.addEventListener("online", function () {
c._nuvemTentativa = 0;
try { c._conectarNuvemLicenca(); } catch (g) {}
});
}
if (Nuvem.ligado && Nuvem.auth && Nuvem.auth.currentUser) {
if (Nuvem.sessaoConfereComChave && Nuvem.sessaoConfereComChave(e)) { this._nuvemTentativa = 0; return; }
try { Nuvem.trocouDeLicenca(); } catch (g) {}
}
Nuvem.entrarPorLicenca(e)
.then(function () { return Nuvem.sincronizar(f); })
.then(function () { if (window.Blocos) Blocos.usarOverrides(f); try { c._propriaDaNuvem(); } catch (g) {} })
.then(function () {
c._nuvemTentativa = 0;
try { Nuvem.escutar(f, function (g) { c._aoMudarNaNuvem(f, g); }); } catch (g) {}
if (Auth.precisaLoginNuvem && Auth.precisaLoginNuvem()) { Auth.logout(); c.tela = "login"; c.render(); return; }
if (Auth.promoverDonoRegistrado) Auth.promoverDonoRegistrado();
if (c.tela === "lista") c.renderFundo();
})
.catch(function () {
c._nuvemTentativa++;
var g = [3000, 8000, 20000, 60000, 300000];
var h = g[Math.min(c._nuvemTentativa - 1, g.length - 1)];
c._nuvemTimer = setTimeout(function () { try { c._conectarNuvemLicenca(); } catch (i) {} }, h);
});
} catch (g) {}
},
_trocaSenhaPrimeiroAcesso: function () {
var c = this;
var d = (typeof Auth.motivoTrocaSenha === "function") ? Auth.motivoTrocaSenha() : "primeiro";
var e = d === "seguranca";
var f = e ? "Crie uma nova senha" : "Primeiro acesso — crie sua senha";
var g = e
? 'Melhoramos a proteção das senhas do sistema. Para concluir, <b>defina uma senha nova</b> — a anterior deixa de valer.'
: 'Este é o seu <b>primeiro acesso</b>. Defina uma senha só sua para continuar.';
var h = '<p class="muted" style="margin:0 0 12px">' + g + '</p>' +
'<div class="field"><label>Nova senha *</label><input id="ts-s1" type="password" placeholder="mínimo 4 caracteres" autocomplete="new-password"></div>' +
'<div class="field"><label>Repita a nova senha *</label><input id="ts-s2" type="password" placeholder="repita" autocomplete="new-password"></div>';
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("cadeado", 15) : "") + " " + f, h, [
{ texto: "Salvar e continuar", classe: "primary", onClick: function () {
var i = (UI.el("ts-s1") || {}).value || "", j = (UI.el("ts-s2") || {}).value || "";
if (i.length < 4) { UI.toast("A senha precisa de ao menos 4 caracteres.", "erro"); return; }
if (i !== j) { UI.toast("As senhas não conferem.", "erro"); return; }
var k = Auth.trocarMinhaSenha(i);
if (!k.ok) { UI.toast(k.erro || "Não foi possível trocar a senha.", "erro"); return; }
UI.fecharModal(); UI.toast("Senha definida! Bom trabalho.", "ok"); c.render();
} }
]);
},
_verSenha: function (c) {
var d = UI.el("lg-senha");
if (!d) return;
var e = d.type === "password";
d.type = e ? "text" : "password";
if (c) {
var f = e ? "Esconder a senha" : "Mostrar a senha";
c.setAttribute("aria-label", f);
c.setAttribute("title", f);
try {
if (typeof Icones !== "undefined") c.innerHTML = Icones.get(e ? "olhoFechado" : "olho", 17);
} catch (h) {}
}
clearTimeout(this._verSenhaT);
if (e) {
var g = this;
this._verSenhaT = setTimeout(function () {
var h = UI.el("lg-senha");
if (h && h.type === "text" && g.tela === "login") g._verSenha(document.querySelector(".lg-olho"));
}, 15000);
}
try { d.focus(); } catch (h) {}
},
_chaveParaAcessos: function () {
try {
var c = Licenca.status();
if (!c || !c.ativo || c.trial || typeof Nuvem === "undefined" || !Nuvem.atualizarAcessos || !Nuvem.disponivel()) return "";
if (Nuvem.desligadaPeloUsuario && Nuvem.desligadaPeloUsuario()) return "";
return Auth.empresaDoAparelho() ? String(Licenca.chave() || "") : "";
} catch (d) { return ""; }
},
ACESSOS_TETO_MS: 15000,
_conferirAcessosNaNuvem: function () {
var c = this._chaveParaAcessos(), d = this.ACESSOS_TETO_MS;
if (!c) return null;
return Promise.race([Nuvem.atualizarAcessos(c, Auth.empresaDoAparelho()),
new Promise(function (e) { setTimeout(function () { e({ ok: false, motivo: "sem-resposta" }); }, d); })]);
},
entrar: function () {
var c = (UI.el("lg-empresa") || {}).value || "Minha Empresa";
var d = (UI.el("lg-email") || {}).value;
var e = (UI.el("lg-senha") || {}).value;
if (!Util.naoVazio(d) || !Util.naoVazio(e)) { UI.toast("Informe e-mail e senha.", "erro"); return; }
if (this._entrando) return;
var f = this, g = Auth.login(d, e);
var h = g.ok ? null : this._conferirAcessosNaNuvem();
if (!h) { this._entrarCom(c, d, e, g, null); return; }
var i = document.querySelector('[data-acao="entrar"]'), j = i ? i.textContent : "";
this._entrando = true;
if (i) { i.disabled = true; i.textContent = "Conferindo o seu acesso…"; }
var k = function (l) {
f._entrando = false;
if (i) { i.disabled = false; i.textContent = j; }
if (Auth.usuario()) return;
f._entrarCom(c, d, e, Auth.login(d, e), l || { ok: false });
};
h.then(k, function () { k(null); });
},
_entrarCom: function (c, d, e, f, g) {
var h = Auth.existeEmail(d) || (Auth.existeLoginEquipe && Auth.existeLoginEquipe(d));
if (!f.ok) {
if (f.vencido) { UI.toast(f.erro, "erro", 8000); return; }
if (h) {
UI.toast("Senha incorreta para " + d + ". Tente de novo ou use “Esqueci a senha” (se for o dono da conta).", "erro");
return;
}
var i = false, j = false;
try {
j = !!(Auth.ehAdminNoAparelho && Auth.ehAdminNoAparelho(d));
i = !!((Auth._temEquipeLocal && Auth._temEquipeLocal()) ||
(Auth.contaMestre && Auth.contaMestre()) ||
(Auth.contasAdminNoAparelho && Auth.contasAdminNoAparelho().some(function (p) { return p.onde === "mestre"; })));
} catch (p) {}
if (i) {
if (g && !g.ok && g.motivo !== "outra-empresa" && !j) {
UI.toast("Este aparelho ainda não conhece esse usuário e senha, e a nuvem da empresa não respondeu agora. Se o acesso foi criado ou trocado há pouco, confira a internet e toque em Entrar de novo.", "erro", 9000);
return;
}
if (g && g.ok && g.temEquipe && !g.temAdmin && String(d).indexOf("@") > 0) {
UI.toast("Esta empresa ainda não tem administrador configurado para usar em vários computadores. Se você é o dono: no computador principal, abra Usuários e toque em Configurar admin. Ou, aqui mesmo, digite o e-mail da compra da licença e toque em “Esqueci a senha”.", "erro", 12000);
return;
}
if (j) {
UI.toast("Senha incorreta para " + d + ". Se esqueceu, use “Esqueci a senha” logo abaixo — o código vai para o e-mail do administrador.", "erro");
return;
}
var k = ""; try { k = (Auth.ehDeForaDoAparelho && Auth.ehDeForaDoAparelho(d) && Auth.textoLicencaOutraEmpresa) ? Auth.textoLicencaOutraEmpresa() : ""; } catch (p) {}
if (k) {
Auth._recadoLicenca = k;
UI.toast("Usuário ou senha inválidos. Se você é da equipe, confira com o administrador da conta. " + k, "erro", 8000);
try { if (UI.mostrarRecadoLicenca) UI.mostrarRecadoLicenca(); } catch (p) {}
return;
}
UI.toast("Usuário ou senha inválidos. Se você é da equipe, confira com o administrador da conta.", "erro");
return;
}
if (g && !g.ok) {
UI.toast(g.motivo === "outra-empresa"
? "A licença deste aparelho pertence a outra empresa na nuvem, então não consegui conferir o seu usuário. Fale com o administrador."
: "Não consegui conferir o seu usuário: a nuvem da empresa não respondeu. Sua senha pode estar certa. Confira a internet e toque em Entrar de novo.", "erro", 9000);
return;
}
f = Auth.registrar(c, d, e);
if (!f.ok) { UI.toast(f.erro, "erro"); return; }
UI.toast("Conta criada. Bem-vindo!", "ok");
} else {
UI.toast("Bem-vindo de volta!", "ok");
}
this.tela = "lista";
this.render();
if (typeof Auth.precisaTrocarSenha === "function" && Auth.precisaTrocarSenha()) { this._trocaSenhaPrimeiroAcesso(); }
var l = this;
this.carregarBaseSinapi().then(function () { if (l.tela === "lista") l.renderFundo(); });
var m = null;
try { m = (typeof Licenca !== "undefined" && Licenca.status) ? Licenca.status() : null; } catch (p) {}
var n = !!(m && m.ativo && !m.trial && Licenca.chave && Licenca.chave());
if (typeof Nuvem !== "undefined" && Nuvem.disponivel() &&
!(Nuvem.desligadaPeloUsuario && Nuvem.desligadaPeloUsuario())) {
if (n) {
this._nuvemTentativa = 0;
try { this._conectarNuvemLicenca(); } catch (p) {}
} else if (!Nuvem.ligado) {
var o = Auth.empresaId();
Nuvem.entrar(d, e)
.then(function () { return Nuvem.sincronizar(o); })
.then(function () { if (window.Blocos) Blocos.usarOverrides(o); try { l._propriaDaNuvem(); } catch (p) {} })
.then(function () {
Nuvem.escutar(o, function (p) { l._aoMudarNaNuvem(o, p); });
if (l.tela === "lista") l.renderFundo();
UI.toast("" + (typeof Icones !== "undefined" ? Icones.get("nuvem", 15) : "") + " Dados sincronizados na nuvem.", "ok");
})
.catch(function (p) {
console.warn("[nuvem] " + (p && (p.code || p.message)));
var q = p && p.code;
if (q === "auth/network-request-failed") {
UI.toast("" + (typeof Icones !== "undefined" ? Icones.get("nuvem", 15) : "") + " Sem internet agora — seus dados ficam neste aparelho e sobem quando a conexão voltar.", "erro");
} else if (q !== "auth/wrong-password") {
UI.toast("" + (typeof Icones !== "undefined" ? Icones.get("nuvem", 15) : "") + " Nuvem não conectada (" + (q || (p && p.message) || "erro") + ").", "erro");
}
});
}
}
},
redefinirSenhaUI: function () {
var c = ((UI.el("lg-email") || {}).value || "").trim();
if (!Util.naoVazio(c)) { UI.toast("Digite no campo acima o e-mail do administrador e clique de novo em “Esqueci a senha”.", "erro"); return; }
if (Auth.ehAdminNoAparelho && Auth.ehAdminNoAparelho(c) && Auth.recuperacaoPorCodigoDisponivel()) {
this._recupSenhaPasso1(c.toLowerCase());
return;
}
if (Auth.resgateAdminPossivel && Auth.resgateAdminPossivel(c)) {
this._recupSenhaPasso1(c.toLowerCase());
return;
}
if (Auth.resgateAdminPossivel && Auth.resgateAdminPossivel() && c.indexOf("@") > 0) {
var d = Auth.mascararEmail(Auth._emailLicencaAtiva());
if (d) { UI.toast("Use o e-mail com que a licença foi comprada (" + d + ") para receber o código.", "erro", 8000); return; }
}
if (c.indexOf("@") < 0 && Auth.existeLoginEquipe && (Auth.existeLoginEquipe(c) || (Auth._temEquipeLocal && Auth._temEquipeLocal()))) {
UI.toast("A senha de usuário da equipe é trocada pelo administrador da conta, na tela Usuários. Peça a ele.", "erro"); return;
}
if (Auth.ehAdminNoAparelho && Auth.ehAdminNoAparelho(c) && !Auth.existeEmail(c)) {
UI.toast("A recuperação por código usa a licença deste aparelho, e ele está sem licença ativa. Ative a licença e tente de novo — ou fale com o suporte.", "erro"); return;
}
if (!Auth.existeEmail(c)) { UI.toast("Não há conta de administrador com esse e-mail neste aparelho. Confira o e-mail — se você é da equipe, peça ao administrador para trocar sua senha.", "erro"); return; }
var e = window.prompt("Defina uma NOVA senha para " + c + "\n(é o seu próprio navegador — seus orçamentos continuam salvos):");
if (e === null) return;
if (!Util.naoVazio(e)) { UI.toast("Senha vazia.", "erro"); return; }
var f = Auth.redefinirSenha(c, e);
if (!f.ok) { UI.toast(f.erro, "erro"); return; }
this.tela = "login"; this.render();
UI.toast("Senha redefinida. Entre com a senha nova.", "ok");
},
_recupErro: function (c) {
var d = document.getElementById("rs-erro");
if (d) { d.textContent = c || ""; d.hidden = !c; }
},
_recupOcupado: function (c, d, e) {
if (!c) return;
c.disabled = !!d;
if (e) c.textContent = e;
},
_recupSenhaPasso1: function (c) {
var d = this;
var e = [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Enviar código", classe: "primary", onClick: function () {
var f = this;
d._recupErro("");
d._recupOcupado(f, true, "Enviando…");
Auth.pedirCodigoSenha(c).then(function (g) {
if (g && g.ok === true) { d._recupSenhaPasso2(c, g.destino || c, g.validadeMin || 15, g.generico === true); return; }
d._recupOcupado(f, false, "Enviar código");
d._recupErro((g && g.erro) || "Não foi possível enviar o código agora.");
});
} }
];
UI.modal("Recuperar a senha do administrador",
'<p>Vamos enviar um <b>código de 6 dígitos</b> para o e-mail do administrador:</p>' +
'<p style="font-size:16px;margin:10px 0"><b>' + Util.esc(c) + '</b></p>' +
'<p class="muted" style="font-size:13px">O código vale por 15 minutos. Seus dados continuam salvos — só a senha muda.</p>' +
'<p id="rs-erro" role="alert" hidden style="color:var(--vermelho);font-size:13px;margin-top:10px"></p>',
e);
},
_recupSenhaPasso2: function (c, d, e, f) {
var g = this, h = 60, i = null;
function j() {
var o = document.getElementById("rs-conferir");
var p = ((document.getElementById("rs-codigo") || {}).value || "");
g._recupErro("");
g._recupOcupado(o, true, "Conferindo…");
Auth.conferirCodigoSenha(c, p).then(function (q) {
if (q && q.ok === true) { clearInterval(i); g._recupSenhaPasso3(c); return; }
g._recupOcupado(o, false, "Conferir");
g._recupErro((q && q.erro) || "Não foi possível conferir o código.");
if (q && q.vencido) { h = 0; k(); }
var r = document.getElementById("rs-codigo"); if (r) { r.focus(); r.select(); }
});
}
function k() {
var o = document.getElementById("rs-reenviar");
if (!o) { clearInterval(i); return; }
if (h > 0) { o.textContent = "Reenviar código em " + h + " s"; o.setAttribute("aria-disabled", "true"); h--; }
else { o.textContent = "Reenviar código"; o.removeAttribute("aria-disabled"); clearInterval(i); }
}
UI.modal("Digite o código",
(f
? '<p>Se <b>' + Util.esc(d) + '</b> for o e-mail que você informou ao baixar o teste grátis, o código chega nele em instantes. Confira também a caixa de spam.</p><p class="muted" style="font-size:12px">Não chegou em 5 minutos? Fale com o suporte pelo WhatsApp que liberamos o seu acesso.</p>'
: '<p>Enviamos o código para <b>' + Util.esc(d) + '</b>. Confira também a caixa de spam.</p>') +
'<div class="field" style="margin-top:12px"><label for="rs-codigo">Código de 6 dígitos</label>' +
'<input id="rs-codigo" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="9" placeholder="000000" style="font-size:22px;letter-spacing:6px;text-align:center"></div>' +
'<p style="font-size:13px"><a href="#" id="rs-reenviar" aria-disabled="true">Reenviar código em 60 s</a></p>' +
'<p class="muted" style="font-size:12px">Vale por ' + Number(e || 15) + ' minutos e só pode ser usado uma vez.</p>' +
'<p id="rs-erro" role="alert" hidden style="color:var(--vermelho);font-size:13px;margin-top:10px"></p>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { clearInterval(i); UI.fecharModal(); } },
{ texto: "Conferir", classe: "primary", onClick: j }
]);
var l = document.querySelectorAll("#modal-footer .btn");
if (l.length) l[l.length - 1].id = "rs-conferir";
var m = document.getElementById("rs-codigo");
if (m) {
m.focus();
m.addEventListener("keydown", function (o) { if (o.key === "Enter") { o.preventDefault(); o.stopPropagation(); j(); } });
}
var n = document.getElementById("rs-reenviar");
if (n) n.addEventListener("click", function (o) {
o.preventDefault();
if (n.getAttribute("aria-disabled") === "true") return;
g._recupErro("");
n.setAttribute("aria-disabled", "true"); n.textContent = "Enviando…";
Auth.pedirCodigoSenha(c).then(function (p) {
if (p && p.ok === true) {
h = 60; k(); clearInterval(i); i = setInterval(k, 1000);
var q = document.getElementById("rs-codigo"); if (q) { q.value = ""; q.focus(); }
UI.toast("Código novo enviado. O anterior deixou de valer.", "ok");
return;
}
h = (p && p.espereSeg) || 0; k(); clearInterval(i); if (h > 0) i = setInterval(k, 1000);
g._recupErro((p && p.erro) || "Não foi possível reenviar agora.");
});
});
k(); i = setInterval(k, 1000);
},
_recupSenhaPasso3: function (c) {
var d = this;
function e() {
var h = ((document.getElementById("rs-nova") || {}).value || "");
var i = ((document.getElementById("rs-nova2") || {}).value || "");
d._recupErro("");
if (h !== i) { d._recupErro("As duas senhas não são iguais. Digite a mesma senha nos dois campos."); return; }
var j = Auth.aplicarSenhaRecuperada(c, h);
if (!j.ok) {
d._recupErro(j.erro);
if (j.vencido) setTimeout(function () { d._recupSenhaPasso1(c); }, 2500);
return;
}
UI.fecharModal();
d.tela = "login"; d.render();
var k = UI.el("lg-email"), l = UI.el("lg-senha");
if (k) k.value = c;
if (l) { l.value = ""; l.focus(); }
UI.toast("Senha redefinida. Entre agora com a senha nova.", "ok");
}
UI.modal("Crie a senha nova",
'<p>Código confirmado. Defina a nova senha do administrador <b>' + Util.esc(c) + '</b>.</p>' +
'<form onsubmit="return false" autocomplete="on">' +
'<input type="text" name="username" autocomplete="username" value="' + Util.esc(c) + '" hidden>' +
'<div class="field" style="margin-top:12px"><label for="rs-nova">Nova senha</label><input id="rs-nova" type="password" autocomplete="new-password" placeholder="mínimo 4 caracteres"></div>' +
'<div class="field"><label for="rs-nova2">Repita a nova senha</label><input id="rs-nova2" type="password" autocomplete="new-password"></div>' +
'</form>' +
'<p class="muted" style="font-size:12px">Nos outros aparelhos da empresa a senha nova passa a valer quando eles sincronizarem.</p>' +
'<p id="rs-erro" role="alert" hidden style="color:var(--vermelho);font-size:13px;margin-top:10px"></p>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar nova senha", classe: "primary", onClick: e }
]);
var f = document.getElementById("rs-nova"), g = document.getElementById("rs-nova2");
if (f) f.focus();
[f, g].forEach(function (h) { if (h) h.addEventListener("keydown", function (i) { if (i.key === "Enter") { i.preventDefault(); i.stopPropagation(); e(); } }); });
},
_nomeAnalitico: function (c, d, e) {
c = String(c || "").toUpperCase();
d = this._normComp(d);
if (!c) return null;
var f = e ? "-desonerada" : "";
return d ? ("sinapi-" + c + "-" + d + f + "-analitico.json")
: ("sinapi-" + c + f + "-analitico.json");
},
_espelhoAnalitico: function (c, d, e) {
var f = "";
try { f = String((typeof CONFIG !== "undefined" && CONFIG.appWebUrl) || "").replace(/\/$/, ""); } catch (g) {}
if (!f || !c) return null;
return f + "/data/" + this._nomeAnalitico(c, d, e);
},
_regimeAnalitico: function () {
try {
if (this.orcAtual && typeof Orcamento !== "undefined" && Orcamento.regimeDosItens) {
var c = Orcamento.regimeDosItens(this.orcAtual);
if (c === true) return true;
if (c === false) return false;
}
} catch (d) {}
return false;
},
_prepararAnalitico: function (c, d, e) {
try {
var f = (e === true || e === false)
? e : this._regimeAnalitico();
if (typeof Analitico !== "undefined" && Analitico.regimeAlvo !== f) {
if (Analitico.carregado || Analitico.carregando) Analitico.reset();
Analitico.regimeAlvo = f;
}
} catch (g) {}
return this._analiticoUrls(c, d, e);
},
_analiticoUrls: function (c, d, e) {
var f = String(this._baseUf || (typeof Sinapi !== "undefined" ? Sinapi.uf : "") || "").toUpperCase();
var g = String(c || f || "").toUpperCase();
var h = "";
if (d) h = String(d).trim();
else if (g === f) { try { h = String((typeof Sinapi !== "undefined" && Sinapi.competencia) || "").trim(); } catch (A) {} }
var i = (g === f) ? this._analiticoArquivo : null;
var j = (typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : "";
var k = (e === true || e === false) ? e : this._regimeAnalitico();
var l = "";
try {
var m = (this._estados || []).filter(function (A) { return String(A.uf).toUpperCase() === g; })[0];
l = String((m && m.competencia) || "").trim();
} catch (A) {}
if (k) {
var n = g ? ("data/" + this._nomeAnalitico(g, h, true)) : null;
var o = (g && j) ? (j + "/analitico/" + this._nomeAnalitico(g, h, true)) : null;
var p = !h || (l && this._normComp(h) === this._normComp(l));
var q = [];
if (n) q.push(n);
if (g && p) q.push("data/" + this._nomeAnalitico(g, "", true));
if (o) q.push(o);
var r = h ? this._espelhoAnalitico(g, h, true) : null;
if (r) q.push(r);
if (g && !p) q.push("data/" + this._nomeAnalitico(g, "", true));
if (g && j) q.push(j + "/analitico/" + this._nomeAnalitico(g, "", true));
var s = this._espelhoAnalitico(g, "", true);
if (s) q.push(s);
return { local: n, live: o, alts: q, desonerado: true,
localAlt: q[0] || null, liveAlt: q[q.length - 1] || null };
}
var t = g ? ("data/" + this._nomeAnalitico(g, h)) : null;
var u = (g && j) ? (j + "/analitico/" + this._nomeAnalitico(g, h)) : null;
var v = [];
var w = g ? ("data/" + this._nomeAnalitico(g, "")) : null;
var x = !!(h && l && h === l);
if (t) v.push(t);
if (x) {
if (w) v.push(w);
if (i) v.push(i);
}
if (u) v.push(u);
var y = h ? this._espelhoAnalitico(g, h, false) : null;
if (y) v.push(y);
if (!x) {
if (i) v.push(i);
if (w) v.push(w);
}
if (g && j) v.push(j + "/analitico/" + this._nomeAnalitico(g, ""));
var z = this._espelhoAnalitico(g, "", false);
if (z) v.push(z);
return { local: t, live: u, alts: v, desonerado: false, localAlt: v[0] || null, liveAlt: v[v.length - 1] || null };
},
_analiticoArquivo: null,
_baseUf: null,
_estados: null,
_compsPorUf: null,
_ufReq: 0,
_ufPendente: null,
carregarBaseSinapi: function () {
var c = this, d = Auth.empresaId();
var e = (typeof Store !== "undefined" && Store.initBigStore) ? Store.initBigStore(d) : Promise.resolve();
return e.then(function () {
if (typeof Bases !== "undefined") { try { Bases.carregar(d, "", { calar: c._basesAutoInstaladas() }); } catch (j) {} }
var f = Store.lerBaseSinapi(d);
if (f && f.dados && f.dados.length) {
Sinapi.carregarDe(f);
c._baseUf = String(c._baseUf || f.uf || Sinapi.uf || "").toUpperCase() || null;
if (f._origem === "atualizacao-oficial" && c._baseUf &&
String(f.mes || "") > String(CONFIG.sinapi.competenciaPadrao || "")) {
c._analiticoArquivo = CONFIG.licencaServer + "/analitico/sinapi-" + c._baseUf + "-analitico.json";
}
if (!c._analiticoArquivo && c._baseUf) {
var g = c._baseUf;
var h = c._ufReq;
var i = function () {
if (c._analiticoArquivo || c._ufReq !== h || c._baseUf !== g) return;
return true;
};
c._carregarEstados().then(function (j) {
if (!i()) return;
var k = (j || []).filter(function (l) { return String(l.uf).toUpperCase() === g; })[0];
c._analiticoArquivo = (k && k.analitico) || ("data/sinapi-" + g + "-analitico.json");
}).catch(function () {
if (i()) c._analiticoArquivo = "data/sinapi-" + g + "-analitico.json";
});
}
return Sinapi.resumo().total;
}
return fetch("data/base-ativa.json")
.then(function (j) { return j.ok ? j.json() : null; })
.then(function (j) {
c._analiticoArquivo = (j && j.analitico) || null;
c._baseUf = (j && j.uf) || null;
return Sinapi.carregarArquivo(j && j.arquivo ? j.arquivo : undefined);
})
.catch(function () { return Sinapi.carregarArquivo(); });
}).then(function (f) { c._basesUfAjustar(); c._basesAutoAgendar(); return f; });
},
_basesUfAjustar: function () {
if (typeof Bases === "undefined" || !Bases.ajustarUf) return;
try { Bases.ajustarUf((typeof Sinapi !== "undefined" && Sinapi.carregado && Sinapi.uf) || this._baseUf || ""); } catch (c) {}
},
_basesAutoAgendar: function () {
if (typeof BasesAuto === "undefined" || typeof Bases === "undefined" || typeof BasesCat === "undefined") return;
var c = (typeof Auth !== "undefined" && Auth.empresaId) ? String(Auth.empresaId() || "") : "";
if (!c || this._basesAutoFeito === c) return;
this._basesAutoFeito = c;
var d = this;
setTimeout(function () { try { d._basesAuto(c); } catch (e) {} }, 6000);
},
_basesAutoChave: function () { return "orcapro:basesAuto:" + ((typeof Auth !== "undefined" && Auth.empresaId && Auth.empresaId()) || ""); },
_basesAutoInstaladas: function () {
try { var c = JSON.parse(localStorage.getItem(this._basesAutoChave()) || "{}"); return (c && typeof c === "object") ? c : {}; } catch (d) { return {}; }
},
_basesRecusadasChave: function () { return "orcapro:basesRecusadas:" + ((typeof Auth !== "undefined" && Auth.empresaId && Auth.empresaId()) || ""); },
_basesRecusadas: function () {
try { var c = JSON.parse(localStorage.getItem(this._basesRecusadasChave()) || "{}"); return (c && typeof c === "object") ? c : {}; } catch (d) { return {}; }
},
_basesRecusar: function (c, d) {
var e = this._basesRecusadas(), f = String(c || "").toUpperCase();
if (!f) return;
if (d) e[f] = 1; else delete e[f];
try { localStorage.setItem(this._basesRecusadasChave(), JSON.stringify(e)); } catch (g) {}
},
_basesAuto: function (c) {
var d = this, e = (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "";
if (!e) return Promise.resolve(null);
if (c && String(c) !== String(e)) return Promise.resolve(null);
if (Bases._empresaCarregada !== undefined && Bases._empresaCarregada !== String(e)) return Promise.resolve(null);
var f = String((typeof Sinapi !== "undefined" && Sinapi.carregado && Sinapi.uf) || d._baseUf || "").toUpperCase();
if (!f) { d._basesAutoFeito = false; return Promise.resolve(null); }
var g = (typeof Atualizacao !== "undefined" && Atualizacao.statusServidor && !Atualizacao._ultimoStatus)
? Atualizacao.statusServidor().catch(function () { return null; }) : Promise.resolve(null);
return g.then(function () {
var h = (typeof Atualizacao !== "undefined" && Atualizacao._ultimoStatus) || {};
var i = Bases.lista(), j = {};
i.forEach(function (o) { j[String(o.catId || o.fonte).toUpperCase()] = o; });
var k = { instaladas: j, servidor: h,
sicroUfs: (h.sicroUfs || []).map(function (o) { return { v: o, r: o }; }),
sinapiDesUfs: (h.sinapiDesoneradaUfs || []).map(function (o) { return { v: o, r: o }; }) };
var l = BasesAuto.plano(BasesCat.CATALOGO, {
instaladas: i, recusadas: d._basesRecusadas(),
uf: String((typeof Sinapi !== "undefined" && Sinapi.carregado && Sinapi.uf) || d._baseUf || "").toUpperCase(),
avaliar: function (o) { return BasesCat.avaliar(o, k); },
selPadrao: function (o) { return BasesCat.selPadrao(o, k); },
opcoesUf: function (o) {
var p = (o.eixos || []).filter(function (q) { return q.id === "uf"; })[0];
return p && p.de && k[p.de] && k[p.de].length ? k[p.de].map(function (q) { return q.v; }) : [];
}
});
d._basesAutoPlano = l;
if (!l.length) return { feitos: [], falhas: [] };
var m = [], n = [];
return l.reduce(function (o, p) {
return o.then(function () {
if (Auth.empresaId() !== e) return;
var q = String(p.catId).toUpperCase();
if (d._basesRecusadas()[q]) return;
if (Bases.lista().some(function (s) { return String(s.catId || s.fonte).toUpperCase() === q; })) return;
var r = function () {
return !d._basesRecusadas()[q] && !Bases.lista().some(function (s) { return String(s.catId || s.fonte).toUpperCase() === q; });
};
return Bases.instalar(p.catId, p.sel, { pesoMb: p.pesoMb, empresa: e, antesDeGravar: r })
.then(function (s) {
if (s && s.persistido === false) { n.push(p.nome); return; }
if (Auth.empresaId() !== e) return;
m.push(p.nome);
d._basesUfAjustar();
var t = d._basesAutoInstaladas(); t[String(p.catId).toUpperCase()] = 1;
try { localStorage.setItem(d._basesAutoChave(), JSON.stringify(t)); } catch (u) {}
},
function (s) { if (s && (s.trocaEmpresa || s.descartado)) return; n.push(p.nome); });
});
}, Promise.resolve()).then(function () {
if (Auth.empresaId() !== e) return { feitos: [], falhas: [] };
var o = BasesAuto.recado(m, n);
if (o) { try { UI.toast(o, "ok", 12000); } catch (p) {} }
if (m.length && d.tela === "editor") { try { d.renderFundo(); } catch (p) {} }
return { feitos: m, falhas: n };
});
});
},
_carregarEstados: function () {
var c = this;
if (c._promEstados) return c._promEstados;
if (c._estados && c._compsPorUf) return Promise.resolve(c._estados);
c._promEstados = fetch("data/estados.json")
.then(function (d) { return d.ok ? d.json() : null; })
.then(function (d) { c._estados = (d && Array.isArray(d.estados)) ? d.estados : []; })
.catch(function () { c._estados = []; })
.then(function () { return c._descobrirCompetencias(); })
.then(function () { return c._estados; });
return c._promEstados;
},
_promEstados: null,
_descobrirCompetencias: function () {
var c = this;
var d = {};
function e(k, l) {
k = String(k || "").toUpperCase(); l = String(l || "").trim();
if (!k || !l) return;
if (!d[k]) d[k] = [];
if (d[k].indexOf(l) < 0) d[k].push(l);
}
var f = {};
(c._estados || []).forEach(function (k) {
e(k.uf, k.competencia);
if (k.uf && k.competencia) f[String(k.uf).toUpperCase()] = String(k.competencia).trim();
});
var g = {}, h = {};
function i(k, l) { g[String(k).toUpperCase() + "|" + String(l).trim()] = 1; }
var j = function () {
var k = "";
try { k = String((CONFIG && CONFIG.appWebUrl) || "").replace(/\/$/, ""); } catch (l) {}
if (!k) return Promise.resolve();
return fetch(k + "/data/bases-status.json", { cache: "no-store" })
.then(function (l) { return l.ok ? l.json() : null; })
.then(function (l) {
if (l) c._espelhoStatus = l;
if (!l || !Array.isArray(l.acervo)) return;
l.acervo.forEach(function (m) {
(m.ufs || []).forEach(function (n) { e(n, m.competencia); });
(m.analitico || []).forEach(function (n) { i(n, m.competencia); });
});
})
.catch(function () { });
};
return fetch("__bases", { cache: "no-store" })
.then(function (k) { return k.ok ? k.json() : null; })
.then(function (k) {
if (!k) return;
c._basesDisco = k;
if (Array.isArray(k.bases)) k.bases.forEach(function (l) { e(l.uf, l.competencia); });
if (Array.isArray(k.analiticos)) k.analiticos.forEach(function (l) { i(l.uf, l.competencia); });
if (Array.isArray(k.analiticoLegado)) k.analiticoLegado.forEach(function (l) { h[String(l).toUpperCase()] = 1; });
})
.catch(function () { })
.then(j)
.then(function () {
Object.keys(d).forEach(function (k) {
d[k] = d[k].filter(function (l) {
if (g[k + "|" + l]) return true;
return !!(h[k] && f[k] === l);
});
d[k].sort(function (l, m) { return l < m ? 1 : (l > m ? -1 : 0); });
if (!d[k].length) delete d[k];
});
c._compsPorUf = d;
return d;
});
},
competenciasDaUf: function (c) {
var d = this._compsPorUf || {};
return (d[String(c || "").toUpperCase()] || []).slice();
},
_avisarAnaliticoDeOutroMes: function () {
var c = this;
try {
if (typeof Analitico === "undefined" || typeof Sinapi === "undefined") return;
if (!Analitico.carregado || !Analitico.competencia || !Sinapi.competencia) return;
if (this._normComp(Analitico.competencia) === this._normComp(Sinapi.competencia)) return;
var d = this.orcAtual || null;
var e = d ? this._normComp(d.competenciaSinapi || "") : "";
var f = d ? String(d.uf || "").toUpperCase() : "";
var g = String(Analitico.uf || this._baseUf || "").toUpperCase();
var h = !!(e && e === this._normComp(Analitico.competencia) && (!f || !g || f === g));
var i = this._normComp(Sinapi.competencia) + "|" + this._normComp(Analitico.competencia) + "|" + (c._baseUf || "");
if (c._avisoAnaliticoFeito === i) return;
c._avisoAnaliticoFeito = i;
if (typeof UI === "undefined" || !UI.toast) return;
var j = function (k) { return (typeof BasesCat !== "undefined" && BasesCat.fmtVersao) ? BasesCat.fmtVersao(k) : k; };
if (h) {
UI.toast("Este orçamento está na SINAPI " + j(Analitico.competencia) + ": os preços dele e o detalhamento de insumos são desse mês. A base atual do app é " + j(Sinapi.competencia) + " — item novo que você lançar agora vem dela.", "ok");
return;
}
UI.toast("" + (typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") +
" Atenção: os PREÇOS são da competência " + j(Sinapi.competencia) +
", mas o DETALHAMENTO de insumos instalado é de " + j(Analitico.competencia) +
". O que vem do detalhamento (insumo sem preço no sintético, divisão MO/MAT/EQ) sai do outro mês.", "aviso");
} catch (k) {}
},
_normComp: function (c) {
c = String(c || "").trim();
var d = /^(\d{2})\/(\d{4})$/.exec(c);
return d ? (d[2] + "-" + d[1]) : c;
},
_avisoAnaliticoFeito: null,
_fetchBase: function (c) {
var d = (typeof DecompressionStream !== "undefined") && (typeof Response !== "undefined");
var e = function () {
return fetch(c, { cache: "no-store" }).then(function (f) {
if (!f.ok) throw new Error("HTTP " + f.status);
return f.json();
});
};
if (!d || /\.gz$/.test(c)) return e();
return fetch(c + ".gz", { cache: "no-store" }).then(function (f) {
if (!f.ok || !f.body) throw new Error("sem .gz");
return new Response(f.body.pipeThrough(new DecompressionStream("gzip"))).json();
}).catch(e);
},
trocarEstadoSinapi: function (c, d) { return this.trocarBaseSinapi(c, "", d); },
trocarBaseSinapi: function (c, d, e) {
var f = this;
c = String(c || "").toUpperCase();
d = String(d || "").trim();
var g = (f._estados || []).filter(function (p) { return p.uf === c; })[0];
var h = d || (g && g.competencia) || (f._estados && f._estados[0] && f._estados[0].competencia) || CONFIG.sinapi.competenciaPadrao;
var i = (!d && g && g.arquivo) || ("data/sinapi-" + c + "-" + h + ".json");
var j = ++f._ufReq;
f._sinapiTrocaReq = j; f._sinapiTrocaDesde = Date.now();
var k = e;
e = function (p) { if (f._sinapiTrocaReq === j) f._sinapiTrocaReq = 0; if (k) k(p); };
UI.toast("Carregando SINAPI " + c + (d ? " · " + d : "") + "…", "ok");
var l = function (p) {
p = String(p || "").trim();
try { if (a.Atualizacao && Atualizacao._normComp) return Atualizacao._normComp(p); } catch (r) {}
var q = p.match(/^(\d{2})[\/\-](\d{4})$/);
return q ? (q[2] + "-" + q[1]) : p;
};
var m = function (p) { return (p && (p.mes || p.competencia)) || ""; };
var n = function (p) {
if (!(p && Array.isArray(p.dados) && p.dados.length > 0 && String(p.uf || "").toUpperCase() === c)) return false;
if (d && l(m(p)) !== l(d)) return false;
return true;
};
var o = function () {
if (j !== f._ufReq) return;
if (String(Sinapi.uf).toUpperCase() !== c) {
UI.toast("Base SINAPI de " + c + " não confere (arquivo inesperado).", "erro");
if (e) e(false); return;
}
if (d && l(Sinapi.competencia) !== l(d)) {
UI.toast("A base carregada é " + (Sinapi.competencia || "?") + ", não " + d + ".", "erro");
if (e) e(false); return;
}
var p = l((g && g.competencia) || CONFIG.sinapi.competenciaPadrao || "");
var q = l(Sinapi.competencia);
var r = String(CONFIG.licencaServer).replace(/\/$/, "") + "/analitico/sinapi-" + c;
f._analiticoArquivo = (d && q && q !== p)
? (r + "-" + q + "-analitico.json")
: (q && p && q > p)
? (r + "-analitico.json")
: ((g && g.analitico) || ("data/sinapi-" + c + "-analitico.json"));
f._baseUf = c;
f._basesUfAjustar();
if (typeof Analitico !== "undefined" && Analitico.reset) Analitico.reset();
f._avisarAnaliticoDeOutroMes();
UI.toast("SINAPI " + c + " · " + (Sinapi.competencia || "") + " — " + Sinapi.resumo().total.toLocaleString("pt-BR") + " itens.", "ok");
if (e) e(true);
};
f._fetchBase(i).then(function (p) {
if (j !== f._ufReq) return;
if (!n(p)) throw new Error("pacote local inválido");
Sinapi.carregarDe(p);
o();
}).catch(function (p) {
if (j !== f._ufReq) return;
var q = [h];
if (!d && CONFIG.sinapi.competenciaPadrao && CONFIG.sinapi.competenciaPadrao !== h) q.push(CONFIG.sinapi.competenciaPadrao);
UI.toast("Base local de " + c + " indisponível — baixando ao vivo…", "ok");
var r = function (s) {
if (s >= q.length) {
UI.toast("Falha ao carregar " + c + ": sem arquivo local e o servidor não tem essa base agora. A base atual foi mantida.", "erro");
if (e) e(false); return;
}
var t = "";
try { t = String((CONFIG && CONFIG.appWebUrl) || "").replace(/\/$/, ""); } catch (w) {}
var u = [CONFIG.licencaServer + "/analitico/sinapi-" + c + "-" + q[s] + ".json"];
if (t) u.push(t + "/data/sinapi-" + c + "-" + q[s] + ".json");
var v = function (w) {
if (w >= u.length) return Promise.reject(new Error("HTTP 404"));
return f._fetchBase(u[w]).catch(function () { return v(w + 1); });
};
v(0).then(function (w) {
if (j !== f._ufReq) return;
if (!n(w)) throw new Error("pacote do servidor inválido");
Sinapi.carregarDe(w);
o();
}).catch(function (w) {
if (j !== f._ufReq) return;
var x = String((w && w.message) || "");
if (x.indexOf("HTTP") === 0 || x.indexOf("pacote") === 0) { r(s + 1); return; }
UI.toast("Falha ao carregar " + c + ": sem arquivo local e sem conexão com o servidor (" + (x || (p && p.message)) + "). A base atual foi mantida.", "erro");
if (e) e(false);
});
};
r(0);
});
},
abrirImportSinapi: function () {
var c = this;
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("importar", 15) : "") + " Importar base SINAPI", UI.renderImportSinapi(Sinapi.resumo(), c._temBasePropria()), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Importar", classe: "primary", onClick: function () { c.processarImportSinapi(); } }
]);
},
_temBasePropria: function () {
try {
var c = Store.lerBaseSinapi(Auth.empresaId());
if (!(c && c.dados && c.dados.length)) return false;
if (typeof Atualizacao !== "undefined" && Atualizacao.ehBaseOficial) return !Atualizacao.ehBaseOficial(c);
return c._origem !== "atualizacao-oficial";
} catch (d) { return false; }
},
voltarBaseOficial: function () {
var c = this, d = null;
try { d = Store.lerBaseSinapi(Auth.empresaId()); } catch (g) {}
var e = (d && d.dados && d.dados.length) || 0;
var f = (d && (d.mes || d.competencia)) || "—";
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("voltar", 15) : "") + " Voltar para a SINAPI oficial?",
'<p style="font-size:13px;margin-top:0">Sai a base importada de <b>' + Util.esc(String(f)) +
'</b> (' + e.toLocaleString("pt-BR") + ' itens) e volta a valer a SINAPI que veio no pacote.</p>' +
'<p style="font-size:13px">Se essa planilha tinha <b>preços negociados</b>, guarde o arquivo antes: ' +
'o sistema não tem como reconstruí-la.</p>' +
'<p class="muted" style="font-size:12px">Não são afetados: composições próprias, orçamentos, obras e o resto dos seus dados.</p>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Voltar para a oficial", classe: "danger", onClick: function () {
try { Store.apagarBaseSinapi(Auth.empresaId()); } catch (g) {}
UI.fecharModal();
c.carregarBaseSinapi().then(function () {
UI.toast("De volta à SINAPI oficial. Buscando a competência mais nova…", "ok");
c.renderFundo();
try {
if (typeof Atualizacao !== "undefined" && Atualizacao.checarAuto) {
try { localStorage.removeItem(Atualizacao.CHAVE_DIA); } catch (g) {}
Atualizacao.checarAuto();
}
} catch (g) {}
}).catch(function () { location.reload(); });
} }
]);
},
processarImportSinapi: function () {
var c = this;
var d = UI.el("imp-file");
var e = d && d.files && d.files[0];
if (e) {
var f = new FileReader();
f.onload = function () { c._fazerImport(f.result, e.name); };
f.onerror = function () { UI.toast("Falha ao ler o arquivo.", "erro"); };
f.readAsText(e);
return;
}
this._fazerImport((UI.el("imp-text") || {}).value, "colado.txt");
},
_fazerImport: function (c, d) {
var e = { competencia: (UI.el("imp-comp") || {}).value, uf: (UI.el("imp-uf") || {}).value };
var f = Sinapi.importarTexto(c, d, e);
if (!f.ok) { UI.toast("Importação falhou: " + f.erro, "erro"); return; }
f.pacote._origem = "importacao";
var g = Store.salvarBaseSinapi(Auth.empresaId(), f.pacote);
UI.fecharModal();
this.render();
if (g.ok) UI.toast("Base importada: " + f.total.toLocaleString("pt-BR") + " itens (" + f.competencia + "/" + f.uf + ").", "ok");
else UI.toast(f.total.toLocaleString("pt-BR") + " itens carregados. " + g.erro, "erro");
},
URL_PWA: "https://ra-engenharia.github.io/orcapro/app/",
abrirCelular: function () {
var c = this;
var d = null;
try { d = (typeof Licenca !== "undefined" && Licenca.status) ? Licenca.status() : null; } catch (k) {}
var e = !!(d && d.ativo && !d.trial && Licenca.chave && Licenca.chave());
var f = false, g = false;
try {
if (typeof Nuvem === "undefined" || !Nuvem.disponivel()) g = true;
else if (Nuvem.desligadaPeloUsuario && Nuvem.desligadaPeloUsuario()) f = true;
else if (!(Nuvem.auth && Nuvem.auth.currentUser)) {
try { this._conectarNuvemLicenca(); } catch (k) {}
}
} catch (k) {}
if (f || g) {
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("celular", 15) : "") + " Usar no celular ou tablet",
'<p style="margin-top:0">⚠️ <b>' + (f
? "A sincronização está desligada — por você."
: "Esta instalação está sem sincronização na nuvem.") + '</b></p>' +
'<p class="muted" style="font-size:13px">O celular é <b>outro aparelho</b>: ele não enxerga o que está gravado aqui. Quem leva as suas obras, orçamentos e medições até lá é a sincronização — e sem ela o aplicativo abriria vazio no celular.</p>' +
(f ? '<p class="muted" style="font-size:13px">Religar é um clique, no mesmo lugar onde você desligou.</p>' : ""),
f
? [{ texto: "Religar a sincronização", classe: "primary", onClick: function () { UI.fecharModal(); c.abrirNuvem(); } }]
: []);
return;
}
var h = this.URL_PWA;
if (e) { try { h += "?lic=" + encodeURIComponent(Licenca.chave()); } catch (k) {} }
var i = "";
try { if (typeof QR !== "undefined") i = QR.svg(h, { tamanhoPx: 208, correcao: "M" }); } catch (k) {}
var j =
'<p style="margin-top:0">Aponte a câmera do celular para o código. O aplicativo abre no navegador' +
(e ? ' <b>já com a sua licença ativada</b>' : "") + ' — e depois você o instala na tela inicial, com ícone próprio.</p>' +
'<div style="display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap">' +
'<div style="flex:0 0 auto;padding:10px;background:#fff;border:1px solid #d8e0ea;border-radius:10px">' +
(i || '<div class="muted" style="width:208px;height:208px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:12px">Não consegui gerar o código.<br>Use o endereço abaixo.</div>') +
'</div>' +
'<div style="flex:1;min-width:230px">' +
'<div style="font-weight:700;margin-bottom:6px">Depois de abrir, instale:</div>' +
'<div class="muted" style="font-size:13px;line-height:1.7">' +
'<b>Android (Chrome):</b> toque nos ⋮ do navegador → <b>Instalar aplicativo</b><br>' +
'<b>iPhone / iPad (Safari):</b> toque no ' + (typeof Icones !== 'undefined' ? Icones.get('importar', 15) : '') + ' compartilhar → <b>Adicionar à Tela de Início</b>' +
'</div>' +
'<div class="muted" style="font-size:12px;margin-top:12px;padding-top:10px;border-top:1px solid var(--linha,#d8e0ea)">' +
'Você vai entrar com o <b>mesmo e-mail e senha</b> que usa aqui.' +
(e ? '' : '<br>' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' Sem licença ativa, o celular abre em modo de teste e <b>não traz os seus dados</b>.') +
'</div>' +
'</div>' +
'</div>' +
'<div class="field" style="margin-top:14px"><label>Ou envie este endereço para o aparelho</label>' +
'<input id="cel-url" class="cell" style="width:100%;font-size:12px" readonly value="' + Util.esc(h) + '"></div>' +
(e ? '<p class="muted" style="font-size:11px;margin:6px 0 0">' + (typeof Icones !== 'undefined' ? Icones.get('cadeado', 15) : '') + ' Este endereço contém a sua chave de licença: mande só para aparelhos seus ou da sua equipe.</p>' : "");
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("celular", 15) : "") + " Usar no celular ou tablet", j, [
{ texto: "Copiar endereço", classe: "ghost", onClick: function () {
var k = UI.el("cel-url"); if (!k) return;
k.select(); k.setSelectionRange(0, 99999);
var l = false;
try { l = document.execCommand("copy"); } catch (m) {}
if (!l && navigator.clipboard) { try { navigator.clipboard.writeText(k.value); l = true; } catch (m) {} }
UI.toast(l ? "Endereço copiado." : "Não consegui copiar — selecione o texto e copie à mão.", l ? "ok" : "erro");
} }
]);
},
abrirNuvem: function () {
var c = this;
if (typeof Nuvem === "undefined" || !Nuvem.disponivel()) {
if (typeof ArquivosNuvem !== "undefined" && ArquivosNuvem.ativo()) {
UI.modal((typeof Icones !== "undefined" ? Icones.get("nuvem", 15) : "") + " Nuvem", '<p style="margin-top:0">A sincronização não está disponível nesta instalação.</p><div id="nv-arquivos"></div>', []);
this._nuvemArquivos(); return;
}
UI.toast("Sincronização na nuvem indisponível nesta instalação.", "erro"); return;
}
var d = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
var e = !!(Nuvem.auth && Nuvem.auth.currentUser);
var f = e ? (Nuvem.auth.currentUser.email || "") : "";
var g = !!(Nuvem.desligadaPeloUsuario && Nuvem.desligadaPeloUsuario());
var h = null;
try { h = (typeof Licenca !== "undefined" && Licenca.status) ? Licenca.status() : null; } catch (n) {}
var i = !!(h && h.ativo && !h.trial && Licenca.chave && Licenca.chave());
var j = null;
try { var k = (Nuvem.estado && Nuvem.estado()) || {}; if (k.bloqueadoOutraEmpresa) j = k; } catch (n) {}
var l =
(j
? '<p style="margin-top:0;background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.45);border-radius:8px;padding:10px 12px">'
+ '<b>' + (typeof Icones !== 'undefined' ? Icones.get('cadeado', 15) : '') + ' Sincronização bloqueada</b><br>'
+ 'Esta licença já está registrada para <b>' + Util.esc(j.donoDoBalde || 'outra empresa') + '</b>. '
+ 'Para não misturar os dados das duas, o sistema parou de enviar e de receber. '
+ '<b>Nada foi apagado</b> — tudo que é seu continua neste aparelho.<br>'
+ 'Para voltar a sincronizar, ative aqui a <b>licença da sua empresa</b> (Configurações › Licença). '
+ 'Não precisa fechar o sistema.</p>'
: '') +
'<p style="margin-top:0">' + (j ? '<b>Não está sincronizando</b> — veja o aviso acima.' : '') + (j ? '' : e
? '' + (typeof Icones !== 'undefined' ? Icones.get('check', 15) : '') + ' Conectado como <b>' + Util.esc(f) + '</b>. Seus orçamentos sincronizam sozinhos entre os aparelhos conectados com este mesmo e-mail e senha.'
: (g
? '⏸ <b>Sincronização desligada por você</b> — os dados ficam só neste aparelho e nada é enviado. Conecte abaixo quando quiser religar.'
: '⚠️ <b>Nuvem não conectada</b> — seus dados estão só neste computador.')) + '</p>' +
(i
? '<p class="muted" style="font-size:12px">Nesta instalação a sincronização usa a <b>sua licença</b> — computador, celular e tablet com a mesma chave enxergam os mesmos dados, sem senha extra.</p>'
: '<p class="muted" style="font-size:12px">Trabalha no escritório e em casa? Use o <b>MESMO e-mail e a MESMA senha</b> da nuvem nos dois computadores — os orçamentos aparecem em todos.</p>' +
'<div class="row"><div style="flex:1"><label class="muted" style="font-size:11px">E-mail da nuvem</label><input id="nv-email" class="cell" style="width:100%" value="' + Util.esc(d.email || "") + '"></div></div>' +
'<div class="row"><div style="flex:1"><label class="muted" style="font-size:11px">Senha da nuvem (a do OUTRO computador, se já usa lá)</label><input id="nv-senha" type="password" class="cell" style="width:100%" placeholder="••••••••"></div></div>');
var m = [];
if (!g) {
m.push({ texto: "Desligar sincronização", classe: "ghost", onClick: function () {
if (!window.confirm("Desligar a sincronização na nuvem?\n\nOs dados deste aparelho continuam aqui, e nada mais será enviado, nem as fotos e os arquivos das obras — nem quando o programa for reaberto.\n\nO que já foi enviado permanece na nuvem; para apagá-lo, peça pelo canal do titular na Política de Privacidade.")) return;
try { Nuvem.sair(true); } catch (n) {}
try { if (typeof ArquivosNuvem !== "undefined") ArquivosNuvem.pararEnvios(); } catch (n) {}
try { if (typeof Fotos !== "undefined" && Fotos.pararEnvio) Fotos.pararEnvio(); } catch (n) {}
UI.fecharModal(); c.render();
UI.toast("Sincronização desligada. Este aparelho não envia mais nada para a nuvem.", "ok");
} });
}
m.push(
{ texto: e ? "Sincronizar agora" : "Conectar e sincronizar", classe: "primary", onClick: function () {
var n = Auth.empresaId(), o;
if (i) {
var p = Licenca.chave();
var q = e && Nuvem.sessaoConfereComChave && Nuvem.sessaoConfereComChave(p);
if (e && !q) { try { Nuvem.trocouDeLicenca(); } catch (t) {} }
o = q ? Promise.resolve() : Nuvem.entrarPorLicenca(p);
} else {
var r = String((UI.el("nv-email") || {}).value || "").trim().toLowerCase();
var s = String((UI.el("nv-senha") || {}).value || "");
if (!r || (!e && !s)) { UI.toast("Preencha e-mail e senha da nuvem.", "erro"); return; }
o = e ? Promise.resolve() : Nuvem.entrar(r, s);
}
UI.toast("" + (typeof Icones !== "undefined" ? Icones.get("nuvem", 15) : "") + " Conectando…", "ok");
o.then(function () { return Nuvem.sincronizar(n); })
.then(function (t) {
if (window.Blocos) Blocos.usarOverrides(n);
try { c._propriaDaNuvem(); } catch (u) {}
return t;
})
.then(function (t) {
Nuvem.escutar(n, function (v) { c._aoMudarNaNuvem(n, v); });
if (Nuvem.marcarDesligada) Nuvem.marcarDesligada(false);
try { if (typeof Fotos !== "undefined" && Fotos.religar) Fotos.religar(); } catch (v) {}
try { if (typeof ArquivosNuvem !== "undefined") { ArquivosNuvem.processarFila(); ArquivosNuvem.processarApagar(); } } catch (v) {}
UI.fecharModal(); c.render();
var u = (Nuvem.estado && Nuvem.estado()) || {};
if (u.dadoLocalIlegivel && u.dadoLocalIlegivel.length) {
} else if (t === false || u.cotaEstourada || u.semPermissao) {
UI.toast(u.cotaEstourada
? "" + (typeof Icones !== "undefined" ? Icones.get("nuvem", 15) : "") + " A nuvem recusou as gravações agora (limite do serviço). Seu trabalho está salvo neste aparelho e sobe sozinho mais tarde."
: "" + (typeof Icones !== "undefined" ? Icones.get("nuvem", 15) : "") + " NÃO consegui sincronizar. Seu trabalho está salvo neste aparelho — vou tentando sozinho.", "erro");
} else {
UI.toast("" + (typeof Icones !== "undefined" ? Icones.get("nuvem", 15) : "") + " Sincronizado! Seus orçamentos agora aparecem em todos os aparelhos conectados.", "ok");
}
})
.catch(function (t) {
var u = t && t.code;
if (u === "auth/wrong-password") UI.toast("Senha da nuvem incorreta — use a MESMA senha do outro computador (ou redefina lá).", "erro");
else if (u === "auth/network-request-failed") UI.toast("Sem internet agora. Tente novamente quando conectar.", "erro");
else UI.toast("Não conectou: " + (u || (t && t.message) || "erro"), "erro");
});
} });
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("nuvem", 15) : "") + " Nuvem — sincronizar entre aparelhos", l + '<div id="nv-arquivos"></div>', m);
this._nuvemArquivos();
},
_nuvemArquivos: function () {
var c = this, d = UI.el("nv-arquivos"), e = (typeof ArquivosNuvem !== "undefined") ? ArquivosNuvem : null;
if (!d || !e || !e.ativo()) return;
var f = e.esperando(), g = f === 1 ? "1 arquivo espera" : f + " arquivos esperam", h;
function i(l, m, n) { return '<button type="button" class="btn sm ' + n + '" data-nvarq="' + l + '">' + m + "</button>"; }
if (e.envioDesligado()) {
h = "<b>Envio desligado neste aparelho.</b> O que você anexar às obras fica só aqui, e os outros aparelhos da empresa não abrem. O que já está na nuvem continua lá." +
(f ? " " + g + " para subir." : "");
h = '<p style="margin:4px 0 8px;font-size:12.5px">' + h + '</p><div class="flex" style="gap:8px;flex-wrap:wrap">' +
(f ? i("ligar", "Ligar e enviar " + (f === 1 ? "o que espera" : "os " + f + " que esperam"), "primary") + i("ligar-novos", "Ligar só para os próximos", "ghost") : i("ligar", "Ligar envio de arquivos", "primary")) + "</div>";
} else if (e.syncDesligada()) {
h = '<p style="margin:4px 0 0;font-size:12.5px"><b>Parado junto com a sincronização.</b> Nenhum arquivo anexado sobe deste aparelho até você religar.' + (f ? " " + g + "." : "") + "</p>" +
'<div style="margin-top:8px">' + i("desligar", "Manter desligado ao religar", "ghost") + "</div>";
} else {
h = '<p style="margin:4px 0 8px;font-size:12.5px"><b>Envio ligado.</b> O que você anexa às obras ganha uma cópia na nuvem, para abrir nos outros aparelhos da empresa.' + (f ? " " + g + " para subir." : "") + "</p>" +
i("desligar", "Desligar envio de arquivos", "ghost");
}
var j = (typeof Fotos !== "undefined" && Fotos.pendentes) ? Fotos.pendentes() : 0;
var k = (typeof Fotos !== "undefined" && Fotos.apagarPendentes) ? Fotos.apagarPendentes() : 0;
h += '<p class="muted" style="margin:10px 0 0;font-size:12px">' + (e.syncDesligada()
? "As fotos das obras (diário, visita 360, capa) também estão paradas: ficam neste aparelho e sobem quando você religar a sincronização."
: "As fotos das obras (diário, visita 360, capa) seguem a sincronização, e não este botão.") +
(j ? " " + (j === 1 ? "1 foto espera" : j + " fotos esperam") + " para subir." : "") +
(k ? " " + (k === 1 ? "1 foto excluída espera" : k + " fotos excluídas esperam") + " para sair do servidor." : "") + "</p>";
d.innerHTML = '<div class="card" style="padding:10px 12px;margin-top:12px"><div style="font-weight:700;font-size:13px">Arquivos anexados às obras</div>' + h + "</div>";
d.onclick = function (l) {
var m = l.target && l.target.closest ? l.target.closest("[data-nvarq]") : null;
if (!m) return;
var n = m.getAttribute("data-nvarq"), o;
if (n === "desligar") {
o = e.desligarEnvio();
UI.toast(o ? "Envio de arquivos desligado neste aparelho. O que já subiu continua na nuvem." : "Não consegui guardar a escolha (armazenamento cheio?). O envio continua ligado.", o ? "ok" : "erro");
} else {
o = e.ligarEnvio(n !== "ligar-novos");
UI.toast(o ? "Envio de arquivos ligado neste aparelho." : "Não consegui guardar a escolha. O envio continua desligado.", o ? "ok" : "erro");
}
c._nuvemArquivos();
};
},
abrirBackup: function () {
if (typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin()) {
try { UI.toast("O backup leva os dados de toda a empresa. Apenas o administrador da conta pode gerar.", "erro"); } catch (l) {}
return;
}
var c = Auth.empresaId();
var d = Store.listarOrcamentos(c).length;
var e = this._propriasDoDisco(c);
var f = (e && e.dados.length) || 0;
var g = this._ilegiveisTravando(c, false);
var h = g.length ? null : this._bkpPausa(c);
var i = this._antesDeTxt(g.length ? this._desdeIlegivel(g) : (h && h.desde));
var j = !!(g.length || h);
var k = (g.length
? '<div role="alert" style="margin:0 0 10px;padding:9px 12px;border-radius:8px;background:rgba(220,38,38,.08);border:1px solid rgba(220,38,38,.35)">⚠ <b>Há conteúdo ilegível neste aparelho</b> (' +
Util.esc(g.map(function (l) { return Store.nomeEntidade(l.entidade); }).join(", ")) + '). Escolha abaixo, em <b>Restaurar de um backup</b>, o arquivo mais recente <b>' + Util.esc(i || "de antes do problema") + '</b> ' +
'(o nome do arquivo traz a data e a hora) — a restauração guarda o conteúdo ilegível à parte e refaz a lista a partir do arquivo. O backup automático fica parado até lá.</div>'
: (h
? '<div role="status" style="margin:0 0 10px;padding:9px 12px;border-radius:8px;background:rgba(217,119,6,.08);border:1px solid rgba(217,119,6,.4)">⚠ <b>Falta restaurar o arquivo ' + Util.esc(i || "de antes do problema") + '</b>. ' +
'A lista recomeçou sem o conteúdo ilegível; o que só existia nele volta restaurando esse arquivo abaixo (o nome traz a data e a hora). O backup automático fica parado até lá. ' +
'<button class="btn sm" data-acao="backup-pausa-fim" style="margin-top:6px">Não tenho backup: voltar a fazer backup automático</button></div>'
: '')) +
'<p>Você tem <b>' + d + '</b> orçamento(s)' + (this._listaIlegivel(c) ? ' <b>legíveis</b>' : '') + ' salvos nesta conta (' + Util.esc((Auth.usuario() || {}).email || "") + ')'
+ (f ? ' e <b>' + f + '</b> composição(ões)/insumo(s) <b>próprios</b>' : '') + '.</p>' +
'<p class="muted">Exporte um arquivo <b>.json</b> para guardar/transferir. Importar <b>restaura/mescla</b> o conteúdo do arquivo nesta conta — nada é apagado.</p>' +
'<div id="bkp-auto" class="muted" style="margin:10px 0;padding:9px 12px;border-radius:8px;background:rgba(59,130,246,.08);border:1px solid rgba(59,130,246,.25)">⏳ verificando o backup automático…</div>' +
'<div id="bkp-nuvem" style="margin:0 0 10px"></div>' +
'<div class="flex" style="gap:10px;margin-top:10px"><button class="btn primary" data-acao="backup-export">' + (typeof Icones !== 'undefined' ? Icones.get('salvar', 15) : '') + ' Exportar backup</button></div>' +
'<div class="field" style="margin-top:14px"><label>Restaurar de um backup (.json)</label><input type="file" id="bkp-file" accept=".json,application/json">' +
'<div class="muted" style="font-size:12px;margin-top:4px">Aceita também um <b>pacote de orçamento</b> (<span class="mono">.orcapro.json</span>) gerado fora do sistema: ele entra já cadastrado, com cliente e obra.</div></div>' +
'<details style="margin-top:6px"><summary class="muted" style="cursor:pointer;font-size:12.5px">Perdeu a versão enxugada do seu sistema?</summary>' +
'<p class="muted" style="font-size:12px;margin:8px 0 6px">Se o seu OrçaPRO voltou a mostrar <b>todos</b> os módulos e a opção de voltar sumiu, ' +
'escolha aqui um backup de <b>antes</b> disso ter acontecido. Isto mexe <b>somente</b> no perfil de implantação — ' +
'nenhum orçamento, diário ou lançamento é tocado.</p>' +
'<input type="file" id="bkp-perfil" accept=".json,application/json">' +
'</details>';
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("salvar", 15) : "") + " Backup dos Orçamentos", k, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
try {
fetch("/__backup/status").then(function (l) {
if (l.status === 404) return { __servidorAntigo: true };
return l.json();
}).then(function (l) {
var m = UI.el("bkp-auto"); if (!m) return;
if (l && l.__servidorAntigo) {
m.innerHTML = "⚠ <b>Falta concluir a atualização.</b> O programa já foi atualizado, mas a parte que grava o backup só entra quando você <b>fecha e abre o OrçaPRO</b>. Faça isso quando puder — leva 10 segundos e o backup automático começa sozinho.";
return;
}
if (!l || !l.ok) { m.innerHTML = "⚠ <b>Backup automático desligado</b> — o app foi aberto sem o servidor local. Exporte o backup à mão, por enquanto."; return; }
var n = l.ultimoEm ? Util.fmtData(l.ultimoEm) : "";
if (j) {
m.innerHTML = "⏸ <b>Backup automático PARADO</b> (" + (g.length ? "conteúdo ilegível neste aparelho" : "falta restaurar o arquivo " + Util.esc(i || "de antes do problema")) + ") — "
+ (l.total ? l.total + " cópia(s) guardadas" + (n && n !== "—" ? ", a mais nova de <b>" + Util.esc(n) + "</b>" : "") + ". Nenhuma cópia nova é feita até lá." : "nenhuma cópia guardada.")
+ '<br><span class="mono" style="font-size:11px">' + Util.esc(l.pasta || "") + "</span>";
try { b._bkpNuvem(l); } catch (o) {}
return;
}
m.innerHTML = (l.total
? "✅ <b>Backup automático ligado</b> — " + l.total + " cópia(s) guardadas " + (l.destino === "nuvem" ? "na pasta do " + Util.esc(l.nuvem || "") : "em disco") + ". Última: <b>"
+ Util.esc(n) + "</b>."
+ (l.melhorComposicoes ? " A melhor cópia das composições próprias tem <b>" + l.melhorComposicoes + "</b> item(ns) e nunca é apagada." : "")
: "✅ <b>Backup automático ligado</b> — ainda sem cópia gravada (a primeira sai depois da próxima alteração).")
+ '<br><span class="mono" style="font-size:11px">' + Util.esc(l.pasta || "") + "</span>";
try { b._bkpNuvem(l); } catch (o) {}
}).catch(function () {
var l = UI.el("bkp-auto"); if (!l) return;
fetch("/__update/check").then(function (m) {
l.innerHTML = m.ok
? "⚠ <b>Falta concluir a atualização</b> — feche e abra o OrçaPRO para o backup automático entrar no ar."
: "ℹ️ <b>Backup automático é do computador.</b> Aqui no navegador/celular, use o <b>Exportar backup</b> abaixo.";
}).catch(function () {
l.innerHTML = "ℹ️ <b>Backup automático é do computador.</b> Você abriu o app pelo navegador/celular — aqui, use o <b>Exportar backup</b> abaixo.";
});
});
} catch (l) {}
},
_bkpNuvem: function (c) {
var d = UI.el("bkp-nuvem"); if (!d) return;
var e = this;
var f = function (g, h) {
var i = g === "ok" ? "22,163,74" : (g === "alerta" ? "217,119,6" : "59,130,246");
return '<div style="padding:9px 12px;border-radius:8px;background:rgba(' + i + ',.08);border:1px solid rgba(' + i + ',.3)">' + h + '</div>';
};
fetch("/__backup/pastas").then(function (g) { return g.ok ? g.json() : null; }).then(function (g) {
if (!g || !g.ok) { d.innerHTML = ""; return; }
var h = (typeof Icones !== "undefined" ? Icones.get("nuvem", 15) : "") + " ";
var i;
if (c && c.destino === "nuvem") {
i = f("ok", h + "<b>Os backups estão indo para o " + Util.esc(c.nuvem || "") + "</b>, que leva as cópias para a sua conta." +
'<br><span class="mono" style="font-size:11px">' + Util.esc(c.pasta || "") + "</span>" +
'<div style="margin-top:8px"><button class="btn sm ghost" data-bkp-nuvem="padrao">Voltar para a pasta do computador</button></div>');
} else if (c && c.falhaNuvem) {
i = f("alerta", "⚠ <b>A pasta do " + Util.esc(c.nuvem || "") + " não está acessível agora</b> (o programa da nuvem está desligado ou a pasta mudou de lugar). " +
"Os backups estão sendo gravados na pasta do computador até ela voltar." +
'<div style="margin-top:8px"><button class="btn sm ghost" data-bkp-nuvem="padrao">Deixar só na pasta do computador</button></div>');
} else if (g.candidatas && g.candidatas.length) {
i = f("", h + "<b>Guarde os backups também na sua nuvem.</b> Escolha a nuvem que já está neste computador: as cópias automáticas passam a ser gravadas na pasta dela, e ela leva para a sua conta. " +
"O arquivo tem os dados da empresa (orçamentos, obras, financeiro e equipe) e fica só na sua conta." +
'<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">' + g.candidatas.map(function (j) {
return '<button class="btn sm primary" data-bkp-nuvem="' + Util.esc(j.id) + '" title="' + Util.esc(j.destino || "") + '">Guardar no ' + Util.esc(j.nome) + "</button>";
}).join("") + "</div>");
} else {
i = f("", h + "<b>Nenhuma nuvem encontrada neste computador.</b> Para guardar os backups na sua conta, instale o OneDrive, o Google Drive para computador ou o Dropbox, entre com a sua conta e abra esta tela de novo.");
}
d.innerHTML = i;
Array.prototype.forEach.call(d.querySelectorAll("[data-bkp-nuvem]"), function (j) {
j.onclick = function () {
j.disabled = true;
fetch("/__backup/pasta", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: j.getAttribute("data-bkp-nuvem") }) })
.then(function (k) { return k.json(); }).then(function (k) {
if (!k || !k.ok) { j.disabled = false; UI.toast((k && k.erro) || "Não deu para mudar a pasta do backup.", "erro"); return; }
UI.toast(k.destino === "nuvem" ? "Pronto: os backups agora vão para o " + k.nuvem + "." : "Os backups voltaram para a pasta do computador.", "ok");
e.abrirBackup();
})["catch"](function () { j.disabled = false; UI.toast("Sem resposta do programa. Feche e abra o OrçaPRO e tente de novo.", "erro"); });
};
});
})["catch"](function () { d.innerHTML = ""; });
},
_propriasDoDisco: function (c) {
try {
var d = Store.lerBasesExtras(c) || [];
for (var e = 0; e < d.length; e++) {
if (String(d[e].fonte).toUpperCase() === "PROPRIA") {
return { fonte: "PROPRIA", uf: d[e].uf || "", mes: d[e].mes || "", dados: Util.arr(d[e].dados) };
}
}
} catch (f) {}
return null;
},
_ENT_FORA_DO_BACKUP: ["orcamentos", "prefs", "_lapides"],
_dumpGestao: function (c) {
var d = {}, e = this._ENT_FORA_DO_BACKUP;
var f = (typeof Nuvem !== "undefined" && Nuvem.ENTIDADES) ? Nuvem.ENTIDADES : [];
var g = (typeof Gestao !== "undefined") ? Gestao : null;
try { if (g && g._bimEdFlush) g._bimEdFlush(); } catch (h) {}
f.forEach(function (h) {
if (e.indexOf(h) > -1) return;
try {
var i = Store.listar(c, h);
if (h === "bim_edicoes" && g && g._bimEdComPendentes) { try { i = g._bimEdComPendentes(i, c); } catch (j) {} }
if (i && i.length) d[h] = i;
} catch (j) { }
});
return d;
},
_dumpBackup: function (c) {
return { app: "OrçaPRO", versao: CONFIG.versao, exportadoEm: Util.agoraISO(),
empresa: (Auth.usuario() || {}).empresa, email: (Auth.usuario() || {}).email,
orcamentos: Store.listarOrcamentos(c), prefs: Store.lerPrefs(c), basePropria: this._propriasDoDisco(c),
gestao: this._dumpGestao(c) };
},
_bkpTimer: null, _bkpUltimo: 0, _bkpInfo: null,
backupAuto: function (c) {
if (this._janela) return;
c = c || {};
var d = this;
if (this._bkpSemServidor) return;
var e = c.gestao ? 30 : 5;
if (!c.urgente && (Date.now() - this._bkpUltimo) < e * 60 * 1000) return;
if (this._bkpTimer) clearTimeout(this._bkpTimer);
this._bkpTimer = setTimeout(function () { d._bkpTimer = null; d._backupEnviar(); }, 15000);
},
_hostLocal: function () {
var c = (typeof location !== "undefined" && location.hostname) ? String(location.hostname).toLowerCase() : "";
return c === "localhost" || c === "127.0.0.1" || c === "[::1]" || c === "::1";
},
_backupEnviar: function () {
var c = this, d, e;
try { d = Auth.empresaId(); } catch (g) { return; }
if (typeof PreviewCli !== "undefined" && PreviewCli.ehPrevia(d)) return;
if (this._demo || d === "demo") return;
if (this._bkpSemServidor) return;
if (!this._hostLocal()) { this._bkpSemServidor = true; return; }
try { e = this._dumpBackup(d); } catch (g) { return; }
if (this._ilegiveisTravando(d, false).length) {
try { console.warn("[backup] automático SUSPENSO: há conteúdo ilegível neste aparelho — o arquivo sairia sem ele"); } catch (g) {}
this._bkpUltimo = Date.now();
return;
}
if (this._bkpPausa(d)) {
try { console.warn("[backup] automático PARADO: a lista recomeçou sem o conteúdo ilegível e o backup de antes do problema ainda não foi restaurado"); } catch (g) {}
this._bkpUltimo = Date.now();
return;
}
var f = !!(e.gestao && Object.keys(e.gestao).length);
if (!e.orcamentos.length && !(e.basePropria && e.basePropria.dados.length) && !f) return;
try {
fetch("/__backup/salvar", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(e) })
.then(function (g) {
if (g.status === 404 || g.status === 405 || g.status === 403) { c._bkpSemServidor = true; return null; }
return g.json();
})
.then(function (g) { c._bkpUltimo = Date.now(); if (g && g.ok) c._bkpInfo = g; })
.catch(function () { c._bkpUltimo = Date.now(); });
} catch (g) {}
},
exportarBackup: function () {
if (typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin()) {
try { UI.toast("O backup leva os dados de toda a empresa. Apenas o administrador da conta pode gerar.", "erro"); } catch (j) {}
return;
}
var c = Auth.empresaId();
var d = this._dumpBackup(c);
var e = new Blob([JSON.stringify(d, null, 2)], { type: "application/json" });
var f = URL.createObjectURL(e);
var g = document.createElement("a");
g.href = f; g.download = "orcapro-backup-" + new Date().toISOString().slice(0, 10) + ".json";
document.body.appendChild(g); g.click(); document.body.removeChild(g);
setTimeout(function () { URL.revokeObjectURL(f); }, 1500);
var h = (d.basePropria && d.basePropria.dados.length) || 0;
var i = this._ilegiveisTravando(c, false).map(function (j) { return j.entidade; });
UI.toast(d.orcamentos.length + " orçamento(s)" + (h ? " e " + h + " composição(ões) própria(s)" : "") + " exportado(s)." +
(i.length ? " Atenção: NÃO foram no arquivo, porque estão ilegíveis neste aparelho: " + i.join(", ") + " — não use este arquivo para substituir o backup de antes." : ""),
i.length ? "erro" : "ok", i.length ? 14000 : undefined);
},
_restaurarPropria: function (c, d) {
var e = (d && Util.arr(d.dados)) || [];
if (!e.length) return { novos: 0, atualizados: 0, total: 0 };
var f = this._propriasDoDisco(c) || { fonte: "PROPRIA", uf: "", mes: "", dados: [] };
var g = {}, h = [];
f.dados.forEach(function (l) { if (l && l.codigo != null) { g[String(l.codigo).toLowerCase()] = l; h.push(String(l.codigo).toLowerCase()); } });
var i = 0, j = 0;
e.forEach(function (l) {
if (!l || l.codigo == null) return;
var m = String(l.codigo).toLowerCase(), n = g[m];
if (!n) { g[m] = l; h.push(m); i++; return; }
if (String(l.criadoEm || "") > String(n.criadoEm || "")) { g[m] = l; j++; }
});
var k = h.map(function (l) { return g[l]; });
Bases.registrar("PROPRIA", { dados: k, uf: f.uf || d.uf || "", mes: f.mes || d.mes || "" });
Bases.persistir(c);
try { this.backupAuto({ urgente: true }); } catch (l) {}
this._propriaEspelharVarios(k);
return { novos: i, atualizados: j, total: k.length };
},
recuperarPerfilDeBackup: function (c) {
if (typeof Perfis === "undefined" || !Perfis.doBackup) {
UI.toast("Esta versão do OrçaPRO ainda não sabe recuperar perfil. Feche e abra o programa para concluir a atualização.", "erro");
return;
}
if (typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin()) {
UI.toast("Só o administrador da conta pode recuperar o perfil de implantação.", "erro");
return;
}
var d = this, e = new FileReader();
e.onerror = function () { UI.toast("Não consegui ler o arquivo.", "erro"); };
e.onload = function () {
var f;
try { f = JSON.parse(e.result); }
catch (k) { UI.toast("Esse arquivo não é um backup do OrçaPRO (não é .json válido).", "erro"); return; }
var g = null;
try { g = Perfis.doBackup(f); } catch (k) { g = null; }
if (!g) {
UI.toast("Esse backup não tem perfil de implantação gravado — ele foi feito com o sistema completo.", "aviso");
return;
}
if (g.soPrefs) {
UI.modal("Backup antigo demais", '<p>Este backup sabe que o perfil era <b>' + Util.esc(g.perfil) +
"</b>, mas foi gerado por uma versão que não guardava a lista de módulos junto.</p>" +
'<p class="muted">Escolha um backup mais recente, de antes de o sistema ter voltado ao completo. ' +
"Se não houver nenhum, fale com o suporte: a lista pode ser reenviada.</p>",
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
return;
}
var h = "";
try { h = Perfis.idAtual(); } catch (k) {}
if (h === g.perfil) {
UI.toast("Esta conta já está com esse perfil (" + (g.nome || g.perfil) + ").", "ok");
return;
}
var i = g.modulos ? Perfis.contar(g.modulos) : 0;
var j = "";
try { j = g.em ? new Date(g.em).toLocaleString("pt-BR") : ""; } catch (k) {}
UI.modal("Recuperar o perfil do sistema",
"<p>Este backup" + (j ? " (de <b>" + Util.esc(j) + "</b>)" : "") + " guarda o perfil:</p>" +
'<div class="card" style="padding:10px 12px"><b>' + Util.esc(g.nome || g.perfil) + "</b>" +
(i ? ' <span class="muted">— ' + i + " módulos</span>" : "") + "</div>" +
'<p class="muted" style="margin-top:10px">Aplicar isto mexe <b>somente</b> no que aparece na barra lateral. ' +
"Nenhum orçamento, diário ou lançamento é alterado, e voltar para “Completo” continua disponível depois.</p>",
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Recuperar este perfil", classe: "primary", onClick: function () {
var k = Perfis.restaurar(g);
UI.fecharModal();
if (!k.ok) { UI.toast(k.erro || "Não consegui recuperar o perfil.", "erro"); return; }
try { if (typeof Nuvem !== "undefined" && Nuvem.sincronizar) Nuvem.sincronizar(); } catch (l) {}
UI.toast("Perfil “" + (k.perfil && k.perfil.nome || g.perfil) + "” recuperado. A barra volta ao normal agora.", "ok");
try { d.render(); } catch (l) {}
} }]);
};
e.readAsText(c);
},
importarBackup: function (c) {
if (typeof Pacote !== "undefined" && c) {
var d = this, e = new FileReader();
e.onload = function () {
var f = null;
try { f = JSON.parse(e.result); } catch (g) { f = null; }
if (f && Pacote.ehModelo && Pacote.ehModelo(f)) { Pacote.importarModelo(f); return; }
if (f && Pacote.ehPacote(f)) {
if (!(Auth.usuario() && Auth.podeModulo && Auth.podeModulo("orcamentos"))) { UI.toast("Você não tem acesso a Orçamentos.", "erro"); return; }
Pacote.confirmarEAplicar(f, "arquivo: " + (c.name || ""));
return;
}
d._importarBackupCompleto(c);
};
e.readAsText(c);
return;
}
this._importarBackupCompleto(c);
},
_importarBackupCompleto: function (c) {
if (typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin()) {
UI.toast("Só o administrador da conta pode importar backup.", "erro");
return;
}
var d = this, e = new FileReader();
e.onload = function () {
try {
var f = JSON.parse(e.result);
var g = Util.arr(f.orcamentos);
var h = !!(f.basePropria && Util.arr(f.basePropria.dados).length);
var i = !!(f.gestao && Object.keys(f.gestao).length);
if (!g.length && !h && !i) { UI.toast("Backup sem orçamentos, sem composições próprias e sem dados da Gestão.", "erro"); return; }
var j = Auth.empresaId();
var k = [];
if (g.length) k.push("orcamentos");
if (i) Object.keys(f.gestao).forEach(function (H) { if (Util.arr(f.gestao[H]).length) k.push(H); });
if (i || g.length) k.push("_lapides");
var l = [], m = [];
var n = d._ilegiveisTravando(j, true).filter(function (H) { return k.indexOf(H.entidade) >= 0; });
var o = d._bkpPausa(j);
var p = d._desdeIlegivel(n.concat(o && o.desde ? [{ desde: o.desde }] : []));
n.forEach(function (H) {
var I = Store.liberarIlegivel(j, H.entidade);
if (I && I.ok) l.push(H.entidade);
else m.push(Store.nomeEntidade(H.entidade) + (I && I.motivo === "copia"
? " (não houve espaço para guardar a cópia do conteúdo ilegível — libere espaço em 🗂 Tabelas › Saúde do armazenamento e restaure de novo)"
: " (não consegui mexer no armazenamento deste aparelho — recarregue o app, F5, e restaure de novo)"));
});
d._ilegAvisado = null;
var q = {};
try { Store.listarOrcamentos(j).forEach(function (H) { if (H && H.id) q[H.id] = String(H.atualizadoEm || ""); }); } catch (H) {}
var r = 0, s = 0, t = 0;
g.forEach(function (H) {
if (!H || !H.id) return;
if (q[H.id] != null && q[H.id] >= String(H.atualizadoEm || "")) { s++; return; }
if (Store.salvarOrcamento(j, H, true)) r++; else t++;
});
var u = h ? d._restaurarPropria(j, f.basePropria) : null;
var v = 0, w = 0;
var x = 0;
if (i) {
Object.keys(f.gestao).forEach(function (H) {
var I = Util.arr(f.gestao[H]);
if (!I.length) return;
w++;
try {
var J = Object.create(null);
Store.listar(j, H).forEach(function (P) {
if (P && P.id != null) J[String(P.id)] = String(P.atualizadoEm || "");
});
var K = (H === "equipe" && typeof Gestao !== "undefined" && Gestao._vagasBackup) ? Gestao._vagasBackup() : null, L = Object.create(null);
var M = [];
var N = {};
if (H === "bim_edicoes" && typeof Gestao !== "undefined" && Gestao && Gestao._bimEdComPendentes) {
try { Gestao._bimEdComPendentes([], j).forEach(function (P) { N[String(P.id)] = String(P.atualizadoEm || ""); }); } catch (P) {}
}
I.forEach(function (P) {
if (!P || !P.id) return;
var Q = String(P.id);
if (N[Q] != null && N[Q] >= String(P.atualizadoEm || "")) return;
if (J[Q] != null && J[Q] >= String(P.atualizadoEm || "")) return;
if (K !== null && J[Q] == null) {
if (K <= 0) { if (!L[Q]) { L[Q] = 1; x++; } return; }
K--;
}
J[Q] = String(P.atualizadoEm || Util.agoraISO());
M.push(P);
});
try {
Store.desenterrar(j, H, M.map(function (P) { return P.id; }));
} catch (P) {}
var O = Store.salvarVarios(j, H, M, true);
v += O;
if (H === "bim_edicoes" && O > 0 && M.length && typeof Gestao !== "undefined" && Gestao && Gestao._bimEdDescartar) {
try { Gestao._bimEdDescartar(M.map(function (P) { return P.id; }), j); } catch (P) {}
}
if (H === "crono_alt" && typeof CronoAlt !== "undefined" && CronoAlt.podar && Store.adapter && Store.adapter.gravar) {
try { Store.adapter.gravar(j, H, CronoAlt.podar(Store.listar(j, H))); } catch (P) {}
}
} catch (P) {}
});
}
if (x) { try { var y = (typeof Gestao !== "undefined" && Gestao._cotaUsuarios) ? Gestao._cotaUsuarios() : {}; UI.toast(x + " usuário(s) do backup ficaram de fora: " + (y.tipo === "equipe" && !y.max ? "a licença independente não cadastra usuários." : (y.tipo === "equipe" ? "os usuários da empresa que o seu plano permite já estão cadastrados." : "todas as vagas da sua equipe estão em uso.")), "erro"); } catch (H) {} }
if (f.prefs && typeof f.prefs === "object") {
var z = Store.lerPrefs(j) || {};
for (var A in f.prefs) if (z[A] == null) z[A] = f.prefs[A];
Store.salvarPrefs(j, z);
}
if (l.length || m.length || t) {
var B = (l.length ? "Conteúdo ilegível guardado à parte e refeito a partir do arquivo: " + l.map(function (H) { return Store.nomeEntidade(H); }).join(", ") + ". O que só existia nele (depois da data deste backup) fica na cópia guardada — fale com o suporte da RA se sentir falta de algo. " : "") +
(m.length ? "NÃO restaurado(s): " + m.join("; ") + ". O conteúdo ilegível continua no lugar. " : "") +
(t ? t + " orçamento(s) do arquivo NÃO foram gravados." : "");
setTimeout(function () { UI.toast(B, m.length || t ? "erro" : "aviso", d._msRecado(B)); }, 2600);
}
if (o || l.length) {
var C = new Date(String(f.exportadoEm || "")).getTime(), D = new Date(p || "").getTime();
var E = isFinite(C) && isFinite(D) && C < D;
if (E) {
if (o) { d._bkpRetomar(j); d._bkpUltimo = 0; }
} else if (isFinite(D)) {
d._bkpPausar(j, p, l.length ? l : (o && o.entidades));
var F = (isFinite(C)
? "Este arquivo é de " + Util.fmtData(f.exportadoEm) + ", DEPOIS do problema: ele não traz o que estava no conteúdo ilegível. "
: "Não encontrei a data deste arquivo, então não sei se ele é de antes do problema. ") +
"Se tiver, restaure também o backup " + d._antesDeTxt(p) + ". O backup automático continua parado até lá " +
"(se não houver, use \"Voltar a fazer backup automático\" no aviso).";
setTimeout(function () { UI.toast(F, "erro", d._msRecado(F)); }, 5200);
}
}
UI.toast(r + " orçamento(s) restaurado(s)" + (x ? " · " + x + " usuário(s) do backup ficaram de fora por falta de vaga" : "")
+ (s ? " (" + s + " já estava(m) mais novo(s) aqui e foi(ram) mantido(s))" : "")
+ (u ? " · composições próprias: " + u.novos + " nova(s), " + u.atualizados + " atualizada(s), " + u.total + " no total" : "")
+ (i ? " · Gestão: " + v + " registro(s) em " + w + " módulo(s)" : "") + ".", "ok");
try {
var G = (typeof Perfis !== "undefined" && Perfis.doBackup) ? Perfis.doBackup(f) : null;
if (G && G.perfil && G.perfil !== "completo" && G.perfil !== Perfis.idAtual()) {
setTimeout(function () {
UI.toast("Este backup guarda o perfil “" + (G.nome || G.perfil) + "”, que NÃO foi aplicado — "
+ "restaurar mantém o mais recente. Para trazê-lo de volta, use “Perdeu a versão enxugada do seu sistema?” no Backup.", "aviso");
}, 2600);
}
} catch (H) {}
UI.fecharModal(); d.tela = "lista"; d.render();
} catch (H) { UI.toast("Arquivo inválido: " + H.message, "erro"); }
};
e.readAsText(c);
},
abrirLicenca: function () {
var c = this;
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("chave", 15) : "") + " Licença do OrçaPRO", UI.renderLicenca(Licenca.status()), [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Ativar", classe: "primary", onClick: function () { c.salvarLicenca(); } }
]);
try { if (typeof Assinatura !== "undefined") Assinatura.montar("assin-box"); } catch (d) {}
try { if (typeof IAAcabamento !== "undefined" && typeof Licenca !== "undefined" && Licenca.chave && Licenca.chave()) IAAcabamento.montarCarteira("iacart-box"); } catch (d) {}
},
salvarLicenca: function () {
var c = (UI.el("lic-chave") || {}).value || "";
if (!Util.naoVazio(c)) { UI.toast("Cole a chave de licença.", "erro"); return; }
var d = this;
UI.toast("Ativando licença…", "ok");
Licenca.ativarOnline(c, function (e) {
if (!e.ok) { UI.toast(e.erro || "Chave inválida.", "erro"); return; }
UI.fecharModal();
try { if (typeof Nuvem !== "undefined" && Nuvem.trocouDeLicenca) Nuvem.trocouDeLicenca(); } catch (f) {}
try { d._nuvemTentativa = 0; d._conectarNuvemLicenca(); } catch (f) {}
UI.toast(e.offline ? "" + (typeof Icones !== "undefined" ? Icones.get("check", 15) : "") + " Licença ativada." : "" + (typeof Icones !== "undefined" ? Icones.get("check", 15) : "") + " Licença ativada e vinculada a esta máquina!", "ok");
d.render();
});
},
checarAtualizacao: function () {
try {
if (this._demo) return;
if (typeof fetch === "undefined" || typeof CONFIG === "undefined") return;
var c = this, d = (CONFIG.versao || "1.0.0");
var e = CONFIG.licencaServer ? String(CONFIG.licencaServer).replace(/\/$/, "") : "";
var f = CONFIG.manifestoUrl || "";
var g = function (h, i) {
if (!h) return Promise.resolve(null);
return fetch(h, { cache: "no-store" })
.then(function (j) { if (!j.ok) throw new Error("HTTP " + j.status); return j.json(); })
.then(i).catch(function () { return null; });
};
Promise.all([
g(e ? (e + "/api/versao") : "", function (h) {
return (h && h.versao) ? { versao: h.versao, downloadUrl: h.downloadUrl || "", novidades: h.novidades || "" } : null;
}),
g(f, function (h) {
return (h && h.versao) ? { versao: h.versao, downloadUrl: h.instalador || h.zip || "", novidades: h.notas || "" } : null;
})
]).then(function (h) {
var i = null;
h.forEach(function (j) {
if (!j || !j.versao) return;
if (!i || c._versaoMaior(j.versao, i.versao)) i = j;
});
if (i && c._versaoMaior(i.versao, d)) c._avisarAtualizacao(i);
}).catch(function () {});
} catch (h) {}
},
_versaoMaior: function (c, d) {
var e = String(c).split("."), f = String(d).split(".");
for (var g = 0; g < 3; g++) { var h = parseInt(e[g] || 0, 10), i = parseInt(f[g] || 0, 10); if (h > i) return true; if (h < i) return false; }
return false;
},
_avisarAtualizacao: function (c) {
try { if (typeof AutoUpdate !== "undefined" && AutoUpdate.verificar) AutoUpdate.verificar(); } catch (d) {}
return c;
},
abrirGestaoEmpresa: function () {
var c = this;
if (typeof Auth === "undefined" || !Auth.podeEditarGestao || !Auth.podeEditarGestao()) {
UI.toast("Seu usuário não tem permissão para definir o responsável pelo planejamento e gestão. Peça ao administrador da conta: Usuários → editar o seu usuário → marcar a permissão.", "erro", 9000);
return false;
}
var d = "";
try { d = Empresa.dados().gestao || ""; } catch (h) {}
var e = '<div class="field"><label>Responsável pelo planejamento e gestão</label>' +
'<input id="emp-gestao-so" value="' + Util.esc(d) + '" placeholder="Nome de quem responde pelo planejamento e gestão das obras"></div>' +
'<p class="muted" style="font-size:12px;margin:6px 0 0">Aparece nas composições próprias criadas ou editadas daqui em diante e nas requisições geradas do orçamento. Com a nuvem ligada, vai para os outros aparelhos da conta (vale o valor mais recente). Os outros dados da empresa são do administrador da conta.</p>';
var f = UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("ajustes", 15) : "") + " Planejamento e gestão", e, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () { c.salvarGestaoEmpresa(); } }
]);
var g = f && f.querySelector(".modal"); if (g) g.style.maxWidth = "520px";
return true;
},
salvarGestaoEmpresa: function () {
var c = UI.el("emp-gestao-so");
var d = Empresa.salvarGestao(c ? c.value : "");
if (!d || !d.ok) { UI.toast((d && d.erro) || "Não consegui salvar o responsável pelo planejamento e gestão.", "erro", 9000); return false; }
UI.fecharModal();
UI.toast(d.valor ? "Responsável pelo planejamento e gestão salvo: " + d.valor + "." : "Responsável pelo planejamento e gestão apagado.", "ok");
return true;
},
abrirEmpresa: function () {
var c = this;
this._logoPendente = undefined;
var d = UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("ajustes", 15) : "") + " Empresa / Responsável Técnico", UI.renderEmpresa(Empresa.dados(), Empresa.logo()), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () { c.salvarEmpresa(); } }
]);
var e = d && d.querySelector(".modal"); if (e) e.style.maxWidth = "660px";
},
salvarEmpresa: function () {
var c = {};
var d = { inscricaoMunicipal: 1, banco: 1, agencia: 1, conta: 1, socioNome: 1, socioCargo: 1, socioRg: 1, socioCpf: 1, rtNome: 1, rtCrea: 1, timbradoTopo: 1, timbradoFundo: 1 };
var e = Empresa.dados(), f = this._timbradoPend || {};
Empresa.campos.forEach(function (q) {
var r = UI.el("emp-" + q);
if (d[q]) c[q] = (f[q] !== undefined) ? f[q] : (r ? r.value : (e[q] || ""));
else c[q] = r ? r.value : "";
});
this._timbradoPend = null;
Empresa.salvar(c, this._logoPendente);
var g = UI.el("emp-doc-creditos"), h = UI.el("emp-doc-qr"), i = UI.el("emp-doc-wm"), j = UI.el("emp-doc-base");
if (g && Empresa.salvarDocsCfg) Empresa.salvarDocsCfg({ creditos: g.checked, qr: h ? h.checked : true, marcaDagua: i ? i.value : "empresa", citarBase: j ? j.checked : true });
var k = false;
if (typeof Perfis !== "undefined" && (typeof Auth === "undefined" || !Auth.ehAdmin || Auth.ehAdmin())) {
var l = document.querySelector('input[name="emp-perfil"]:checked');
var m = l ? l.value : null;
if (m && m !== Perfis.idAtual()) {
var n = Perfis.aplicar(m);
if (n.ok) { k = true; }
else { UI.toast("Não foi possível aplicar o perfil: " + n.erro, "erro"); }
}
var o = this._demo ? null : UI.el("emp-perfil-semear");
if (o && o.checked) {
var p = Perfis.semear(Perfis.idAtual());
if (p.ok && p.semeadas && p.semeadas.length) {
UI.toast("Parâmetros de fábrica preenchidos (" + p.semeadas.length + ").", "ok");
} else if (p.ok) {
UI.toast("Os parâmetros já estavam preenchidos — nada foi sobrescrito.", "ok");
}
}
}
UI.fecharModal();
UI.toast("Dados da empresa salvos. Aparecem nos documentos.", "ok");
if (k) { UI.toast("Perfil aplicado — a barra de módulos mudou.", "ok"); this.render(); }
},
abrirPrevia: function () {
if (typeof PreviewCli === "undefined") return;
var c = PreviewCli.disponiveis();
if (!c.length) { UI.toast("Nenhuma versão de cliente disponível nesta máquina.", "erro"); return; }
var d = this;
var e = "<p>Abre o sistema como o cliente o vê, com <b>dados de exemplo</b>. "
+ "Nada aqui toca a sua conta, a do cliente ou a nuvem — e sair é recarregar a página.</p>"
+ '<div style="display:grid;gap:6px;margin-top:10px">'
+ c.map(function (f) {
return '<label class="opt-linha" style="font-size:13px"><input type="radio" name="prev-perfil" value="'
+ Util.esc(f.id) + '"' + (f === c[0] ? " checked" : "") + "> <span><b>"
+ Util.esc(f.nome) + "</b><br><span class=\"muted\" style=\"font-size:11.5px\">"
+ Util.esc(f.desc || "") + "</span></span></label>";
}).join("") + "</div>"
+ '<label class="flex" style="gap:8px;align-items:center;margin-top:10px"><input type="checkbox" id="prev-zerar"> '
+ '<span class="muted">Começar do zero (apaga o que foi mexido na prévia anterior)</span></label>';
UI.modal("Ver a versão de um cliente", e, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Abrir", classe: "primary", onClick: function () {
var f = document.querySelector('input[name="prev-perfil"]:checked');
if (!f) return;
var g = UI.el("prev-zerar");
if (g && g.checked) PreviewCli.limpar(f.value);
var h = PreviewCli.entrar(f.value);
if (!h.ok) { UI.toast(h.erro || "Não consegui abrir a prévia.", "erro"); return; }
UI.fecharModal();
d.view = "dashboard";
d.tela = "gestao";
d.render();
UI.toast("Vendo a versão de " + (h.perfil.nome || "cliente") + ".", "ok");
} }
]);
},
abrirAtualizar: function () {
var c = UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("ciclo", 15) : "") + " Atualizar Tabelas de Preço", '<div id="atz-body" class="muted">Verificando o backend (sinapi-fetcher :3040)…</div>',
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
var d = c && c.querySelector(".modal"); if (d) d.style.maxWidth = "640px";
Atualizacao.verificar().then(function (e) {
var f = UI.el("atz-body"); if (f) f.innerHTML = UI.renderAtualizar(e);
}).catch(function (e) {
var f = UI.el("atz-body"); if (f) f.innerHTML = '<div class="vazio card">Erro ao verificar: ' + Util.esc(e.message) + '</div>';
});
},
carregarCompetencia: function (c, d) {
var e = this, f = (typeof Sinapi !== "undefined" ? Sinapi.uf : "MG") || "MG";
UI.toast(d ? ("Carregando " + c + "…") : ("Baixando " + c + " da Caixa (30–60s)…"), "ok");
Atualizacao.baixar(c, f, d).then(function (g) {
var h = (typeof g === "number") ? g : g.total;
var i = (typeof g === "number") ? true : g.persistido;
var j = (typeof g === "number") ? "" : g.gravErro;
if (i) UI.toast("SINAPI atualizada: " + h.toLocaleString("pt-BR") + " itens (" + c + "/" + f + ").", "ok");
else UI.toast(h.toLocaleString("pt-BR") + " itens carregados nesta sessão, mas não couberam no armazenamento — exporte um backup e libere espaço.", "erro");
UI.fecharModal();
e.renderFundo();
}).catch(function (g) { UI.toast("Falhou: " + g.message, "erro"); });
},
_cronoAlvo: function () {
var c = this._cronoAlvoCru();
return c ? this._cronoAlvoTomadas(c) : c;
},
_cronoAlvoCru: function () {
var c = this.orcAtual; if (!c) return null;
if (!c.cronograma || typeof c.cronograma !== "object" || Array.isArray(c.cronograma)) c.cronograma = {};
var d = this;
var e = !!(typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(c));
var f = this._cronoDecisao(c, e);
var g = {
tipo: "orc", orc: c, cron: c.cronograma, travado: e,
salvar: function (n) { return d.persistir(n); },
decisao: f, obra: f ? f.obra : null, plano: f ? f.plano : null
};
if (!f || f.tipo !== "plano" || !f.plano || typeof CronoBase === "undefined" || typeof CronoBase.orcDaObra !== "function") return g;
var h = f.plano, i = f.obra ? f.obra.id : h.obraId;
var j = (f.lista && typeof CronoBase.avanco === "function") ? CronoBase.avanco(f.lista, i) : null;
var k = CronoBase.orcDaObra(c, { plano: h, avanco: j }, i);
if (!k) return g;
var l = this._cronoInicioObra(f.obra);
if (l) {
var m = k.cronograma;
if (!m.params || typeof m.params !== "object" || Array.isArray(m.params)) m.params = {};
m.params.dataInicio = l;
}
return {
tipo: "plano", orc: k, cron: k.cronograma, travado: false, decisao: f, obra: f.obra, plano: h, inicioObra: l,
avancoRec: j,
salvar: function (n) { return d._cronoSalvarPlano(k, h, f.obra, n); }
};
},
_cronoDecisao: function (c, d) {
if (typeof UI === "undefined" || typeof UI._cronoObraInfo !== "function" || typeof CronoExecUI === "undefined" || !CronoExecUI.decidirAlvo) return null;
var e = null;
try { e = UI._cronoObraInfo(c); } catch (m) { e = null; }
if (!e) return null;
var f = [], g = false, h = null;
(e.obras || []).forEach(function (m) { if (m && m.nivel === 0) g = true; });
if (e.podeGestao && g && typeof CronoBase !== "undefined") {
var i = this._cronoLerPlanejamento(Auth.empresaId());
h = i.ilegivel;
f = h ? null : (i.lista || []);
}
var j = (this._cronoObraSel && typeof this._cronoObraSel === "object") ? this._cronoObraSel[c.id] : null;
var k = !!(this._cronoEditaPlano && typeof this._cronoEditaPlano === "object" && this._cronoEditaPlano[c.id] === true);
var l = CronoExecUI.decidirAlvo({ info: e, travado: d, escolha: j, editaPlano: k, lista: f || [],
CronoBase: typeof CronoBase !== "undefined" ? CronoBase : null });
l.info = e;
l.lista = f;
if (h) l.planoIlegivel = { recado: this._cronoRecadoIlegivel(h), admin: this._ehAdminAqui() };
return l;
},
_cronoInicioObra: function (c) {
var d = c && c.inicio, e = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d == null ? "" : d).slice(0, 10));
if (!e) return null;
var f = new Date(+e[1], +e[2] - 1, +e[3]);
return (f.getFullYear() === +e[1] && f.getMonth() === +e[2] - 1 && f.getDate() === +e[3]) ? e[0] : null;
},
_cronoPor: function () {
var c = null;
try { c = (typeof Auth !== "undefined" && Auth.usuario) ? Auth.usuario() : null; } catch (e) { c = null; }
if (typeof Auth !== "undefined" && typeof Auth.nomePessoal === "function") {
var d = "";
try { d = String(Auth.nomePessoal() || "").trim(); } catch (e) { d = ""; }
if (d) return d.slice(0, 60);
if (c && (c.usuarioId || c.papel === "usuario")) return String(c.nome || c.login || c.email || "").slice(0, 60);
return "Administrador da conta (sem nome em Meu perfil)";
}
return String((c && (c.nome || c.email)) || "").slice(0, 60);
},
_cronoOrcDoc: function () {
var c = null;
try { c = this._cronoAlvo(); } catch (d) { c = null; }
return (c && c.tipo === "plano" && c.orc) ? c.orc : this.orcAtual;
},
_cronoSalvarPlano: function (c, d, e, f) {
var g = String((e && e.nome) || "sem nome");
if (this._trialBloqueado()) {
var h = (typeof Licenca !== "undefined" && Licenca.status) ? (Licenca.status() || {}) : {};
if (h.suspensa && this._avisoTrial) this._avisoTrial();
else UI.toast("Modo demonstração — para salvar, ative sua licença (🔑). O plano de execução da obra " + g + " não foi gravado.", "erro");
return false;
}
if (typeof CronoBase === "undefined" || typeof Store.salvarVarios !== "function") {
UI.toast("Módulo do planejamento da obra não carregado (cronobase.js) — o plano de execução não foi gravado. Recarregue o app.", "erro");
return false;
}
var i = this._cronoSemPermissao(d && d.obraId);
if (i) { UI.toast(i + " O plano de execução da obra " + g + " não foi gravado.", "erro"); return false; }
if (!(f && f.daIA) && typeof IAEdit !== "undefined") IAEdit.limparDesfazer(d);
var j = null;
var k = null;
try { k = c && c._iaOrc ? c._iaOrc : null; } catch (x) { k = null; }
var l = { plano: d, cronOrc: k, obra: e || null, bytesAntes: null };
try { j = Cronograma.materializarCrono(c, { inicioEfetivo: this._cronoInicioObra(e), teto: l }); } catch (x) { j = null; }
if (j && j.teto) {
this._cronoTetoRecado({ tipo: "plano", orc: c, cron: c.cronograma, obra: e, plano: d, chave: "plano:" + String(d.obraId || "") }, j.teto);
UI.toast("O plano de execução da obra " + g + " NÃO foi gravado: ficaria com " + this._cronoKB(j.teto.bytes) + " KB (limite " + this._cronoKB(j.teto.teto) +
" KB). " + (j.teto.portas.length ? "O quadro mostra a porta que resolve." : "O quadro mostra o que ocupa o espaço."), "erro");
return false;
}
var m = Auth.empresaId(), n = this._cronoLerPlanejamento(m), o = n.lista;
if (o === null) {
UI.toast(this._cronoSemLista({ ilegivel: n.ilegivel }, "gravar o plano de execução da obra " + g,
"Não consegui ler o planejamento das obras deste aparelho — o plano de execução da obra " + g + " não foi gravado. Recarregue o app."), "erro");
return false;
}
var p = f && f.cronoAntes;
if (!p) {
try {
var q = CronoBase.plano(o, d.obraId), r = q ? CronoBase.orcDaObra(c, o, d.obraId) : null;
if (r) {
r.cronograma = JSON.parse(JSON.stringify(r.cronograma));
var s = this._cronoInicioObra(e);
if (s) { if (!r.cronograma.params || typeof r.cronograma.params !== "object" || Array.isArray(r.cronograma.params)) r.cronograma.params = {}; r.cronograma.params.dataInicio = s; }
p = Cronograma.estimar(r);
}
} catch (x) { p = null; }
}
var t = CronoBase.salvarPlano(o, d, { agora: Util.agoraISO(), por: this._cronoPor(), cronOrc: k });
if (!t.ok) { UI.toast("O plano de execução da obra " + g + " NÃO foi gravado: " + t.erro, "erro"); return false; }
if (!Store.salvarVarios(m, CronoBase.ENTIDADE, t.gravar, true)) {
UI.toast(this._cronoPorQueRecusou(m, CronoBase.ENTIDADE, "gravar o plano de execução da obra " + g) ||
("O plano de execução da obra " + g + " NÃO foi gravado — " + this._CRONO_RECUSA_ARMAZ + ". Nada mudou."), "erro");
return false;
}
try { this._cronoTetoLembrar({ chave: "plano:" + String(d.obraId || "") }, { bytes: CronoBase.bytesPlano(t.plano) }); } catch (x) {}
if (t.msg) UI.toast(t.msg, "info");
if (!(f && f.silencioso) && p && p.dataFim && typeof p.dataFim.getTime === "function") {
var u = null;
try { u = Cronograma.estimar(c); } catch (x) { u = null; }
var v = function (x) { return ("0" + x.getDate()).slice(-2) + "/" + ("0" + (x.getMonth() + 1)).slice(-2) + "/" + x.getFullYear(); };
var w = false;
try { w = !!(typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(this.orcAtual)); } catch (x) { w = false; }
if (u && u.dataFim && (u.totalDias !== p.totalDias || u.dataFim.getTime() !== p.dataFim.getTime()))
UI.toast("Plano de execução da obra " + g + ": o prazo passou de " + p.totalDias + " para " + u.totalDias + " dias úteis (término " + v(p.dataFim) + " → " + v(u.dataFim) + "). " + (w ? "A proposta aprovada não muda." : "A proposta não muda."), "info");
}
try { this._cronoRecadoProjecao({ tipo: "plano", orc: c, cron: c.cronograma, obra: e, plano: d }, j); } catch (x) {}
try { if (this.backupAuto) this.backupAuto(); } catch (x) {}
return true;
},
_cronoTravado: function (c, d) {
d = d || {};
var e = c && c.orc, f = !!(e && this._avisouTravado === e.id), g = this;
if (d.oQue === "cal" && e) {
var h = c && c.decisao, i = h && h.obra;
UI.toast("Orçamento " + (e.numero ? e.numero + " " : "") + "aprovado — o cronograma dele não muda, e o calendário da frente não foi gravado. " +
(i && h.plano ? "Os calendários das frentes ficam no plano de execução da obra " + String(i.nome || "") + ": abra o plano (linha de cima) e crie o calendário lá."
: (i ? "Inicie o plano de execução da obra " + String(i.nome || "") + " e crie o calendário nele — a proposta aprovada fica intacta."
: "Os calendários das frentes ficam no plano de execução da obra; ligue a obra a este orçamento para planejá-la.")), "erro", 12000);
this.render();
return;
}
var j = c && c.decisao, k = j && j.obra, l = !!(k && j.nivel === 0 && !j.plano && !j.planoAlheio && !j.planoIlegivel && j.info && j.info.podeEditarObra);
if (j && j.planoIlegivel && e) {
this._avisouTravado = e.id;
UI.toast("Orçamento " + (e.numero ? e.numero + " " : "") + "aprovado — o cronograma dele não muda, e nada foi gravado. Não dá para replanejar a obra " + String((k && k.nome) || "") + " agora: " + j.planoIlegivel.recado, "erro");
this.render();
return;
}
if (l && !f && e) {
this._avisouTravado = e.id;
var m = [];
try { m = Store.listar(Auth.empresaId(), "medicoes") || []; } catch (q) { m = []; }
var n = (typeof CronoExecUI !== "undefined" && CronoExecUI.bloqueioPassarObra) ? CronoExecUI.bloqueioPassarObra(k, m, null, null) : null;
var o = String(k.nome || ""), p = String(e.numero || "");
UI.modal("Orçamento aprovado — replanejar a obra ou mudar a proposta?",
'<p style="font-size:13px">O <b>' + Util.esc(p) + '</b> está <b>aprovado</b>: o cronograma dele é o que foi ao cliente e não muda. <b>Nada foi gravado.</b></p>' +
'<p style="font-size:13px">Para <b>replanejar a obra ' + Util.esc(o) + '</b> (chuva, atraso, outra sequência), inicie o <b>plano de execução da obra</b>: ele nasce como cópia deste cronograma, as edições desta aba passam a ir para ele e o previsto × realizado da obra compara com ele. A proposta aprovada fica intacta. Depois de iniciar, faça de novo a edição que você tentou.</p>' +
'<p class="muted" style="font-size:12.5px">A <b>revisão</b> é para mudar a PROPOSTA (preço, quantidades, prazo contratado): nasce um orçamento novo, e a obra só passa para ele pela porta [Passar a obra para esta revisão]' +
(n ? ' — que será recusada enquanto a obra tiver os ' + n.n + ' boletim(ns) de medição feitos sobre este orçamento.' : '.') + '</p>',
[
{ texto: "Voltar sem gravar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar revisão (muda a proposta)", classe: "", onClick: function () { UI.fecharModal(); g.criarRevisao(e); } },
{ texto: "Iniciar plano de execução da obra", classe: "primary", onClick: function () { UI.fecharModal(); g.cronoIniciarPlano(k.id); } }
]);
this.render();
return;
}
this.persistir();
if (f) UI.toast("Orçamento " + (e && e.numero ? e.numero + " " : "") + "aprovado — o cronograma dele não muda e nada foi gravado. " +
(l ? "Para replanejar a obra " + String(k.nome || "") + ", use [Iniciar plano de execução da obra] na linha de cima; para mudar a proposta, crie uma revisão."
: (k && j.nivel > 0 ? "A obra " + String(k.nome || "") + " está ligada a uma revisão anterior — o plano dela se edita a partir do orçamento ligado a ela (linha de cima)." : "Para replanejar, crie uma revisão.")), "erro");
this.render();
},
_cronDoForm: function (c) {
var d = {}, e;
function f(i) { var j = c(i); return j || null; }
function g(i) { return String(i.value == null ? "" : i.value).trim() === ""; }
e = f("cron-inicio"); if (e) d.dataInicio = g(e) ? null : e.value;
e = f("cron-equipes"); if (e) d.equipes = g(e) ? null : Math.max(1, parseInt(Util.num(e.value), 10) || 1);
e = f("cron-dias");
if (e) {
var h = (typeof Cronograma !== "undefined" && Cronograma.validarDiasSemana) ? Cronograma.validarDiasSemana(e.value) : null;
if (h) { if (h.ok) d.diasUteisSemana = h.valor; }
else d.diasUteisSemana = g(e) ? null : Math.min(7, Math.max(5, parseInt(Util.num(e.value), 10) || 5));
}
e = f("cron-paral"); if (e) d.paralelismo = g(e) ? 0 : Util.num(e.value);
e = f("cron-custodia"); if (e) d.custoDiaEquipe = g(e) ? null : Math.max(1, Util.numMaquina(e.value) || 700);
e = f("cron-feriados"); if (e) d.descontarFeriados = !!e.checked;
e = f("cron-facult"); if (e) d.feriadosFacultativos = !!e.checked;
e = f("cron-opcionais"); if (e) d.opcionaisNoPrazo = !!e.checked;
e = f("cron-feriados-extras");
if (e) d.feriadosExtras = String(e.value || "")
.split(/[;,\n]+/).map(function (i) { return i.trim(); }).filter(function (i) { return i; })
.map(function (i) { return { data: i, nome: "Feriado local" }; });
return d;
},
_cronoMaterializar: function (c, d) {
if (!c || typeof Cronograma === "undefined" || !Cronograma.materializarCrono) return null;
var e = null, f = null, g = c.cronograma;
if (g && g.exec && g.exec.rede === true && Cronograma.estimarFrota) { try { f = Cronograma.estimarFrota(c); } catch (s) { f = null; } }
try { e = Cronograma.materializarCrono(c, { teto: { obra: null, bytesAntes: null } }); } catch (s) { return null; }
if (e && e.bytes != null) this._cronoTetoLembrar({ chave: "orc:" + String(c.id || "") }, e);
var h = {};
(c.etapas || []).forEach(function (s, t) { h[s.id] = (t + 1) + ". " + String(s.nome || "").slice(0, 40); });
function i(s) { return ("0" + s.getDate()).slice(-2) + "/" + ("0" + (s.getMonth() + 1)).slice(-2) + "/" + s.getFullYear(); }
function j(s, t) { return !!s && !!t && s.totalDias === t.totalDias && !!s.dataFim && !!t.dataFim && s.dataFim.getTime() === t.dataFim.getTime(); }
if (e && e.mudancas && e.mudancas.length) {
var k = null;
try { k = Cronograma.estimar(c); } catch (s) { k = null; }
var l = e.mudancas.slice(0, 3).map(function (s) { return (h[s.etapaId] || "etapa") + ": " + s.antes + " → " + s.depois + " dia(s)"; });
if (e.mudancas.length > 3) l.push("e mais " + (e.mudancas.length - 3));
var m = e.mudancas.length + " etapa(s) com subetapas (" + l.join("; ") + ")", n;
if (d && k && d.dataFim && k.dataFim && !j(d, k))
n = "Modo executivo: o prazo passou de " + d.totalDias + " para " + k.totalDias + " dias úteis (término " + i(d.dataFim) + " → " + i(k.dataFim) + "), porque mudou a duração de " + m + ".";
else if (d && k && k.dataFim)
n = "Modo executivo: mudou a duração de " + m + ", mas o prazo total continua " + k.totalDias + " dias úteis (término " + i(k.dataFim) + ").";
else n = "Modo executivo: a duração gravada de " + m + " foi atualizada para o vão das subetapas.";
var o = null;
if (Cronograma.estimarFrota) { try { o = Cronograma.estimarFrota(c); } catch (s) { o = null; } }
if (f && o && f.dataFim && o.dataFim && !j(f, o))
n += " Aparelhos com versão anterior do app viam " + f.totalDias + " dias úteis (término " + i(f.dataFim) + ") e passam a ver " + o.totalDias + " (término " + i(o.dataFim) + ")" +
(k && j(o, k) ? ", o mesmo desta tela." : ".");
else if (f && o && k && k.dataFim && j(o, k))
n += " Aparelhos com versão anterior do app veem o mesmo prazo desta tela.";
else if (f && o && o.dataFim)
n += " Aparelhos com versão anterior do app continuam vendo " + o.totalDias + " dias úteis (término " + i(o.dataFim) + "): eles não leem a data fixada no Gantt nem o interruptor de opcionais no prazo.";
else n += " Não deu para conferir o prazo que os aparelhos com versão anterior do app mostram.";
UI.toast(n + " Confira o cronograma antes de enviar a proposta.", "info");
}
if (e && e.avisos && e.avisos.length && e.avisos.some(function (s) { return s && s.etapaId != null && s.vao != null; })) {
var p = { ia: "sugerida pela IA", exec: "do Hh SINAPI (aba Execução)" };
var q = e.avisos.filter(function (s) { return s && s.etapaId != null && s.vao != null; });
var r = q.slice(0, 3).map(function (s) {
return (h[s.etapaId] || "etapa") + ": " + s.digitado + " (" + (p[s.agente] || "digitada") + ") → " + s.vao + " dia(s)";
});
if (q.length > 3) r.push("e mais " + (q.length - 3));
UI.toast("Modo executivo: " + q.length + " etapa(s) com subetapas passaram a durar o vão das subetapas — " +
r.join("; ") + ". A duração de antes fica guardada e volta se o modo executivo for desligado; para mudar o prazo delas agora, edite as subetapas.", "info");
}
try { this._cronoRecadoProjecao({ tipo: "orc", orc: c, cron: c.cronograma }, e); } catch (s) {}
return e;
},
_materializarSeExec: function (c) {
this._matUltimo = null;
if (!c || typeof Cronograma === "undefined" || !Cronograma.materializarCrono) return null;
try { if (typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(c)) return null; } catch (e) { return null; }
var d = null;
try { d = Cronograma.materializarCrono(c, { seNecessario: true }); } catch (e) { return null; }
if (d && d.mudou) { try { Orcamento.sincronizarPrazo(c); } catch (e) {} }
this._matUltimo = d;
return d;
},
_salvarOrcsAfetados: function (c, d) {
var e = this, f = { n: 0, itens: 0, recusados: [], falhos: [], ilegivel: [], abertoRecusado: false, abertoGravado: false };
(d || []).forEach(function (g) {
e._materializarSeExec(g.orc);
var h = Store.salvarOrcamento(c, g.orc);
var i = String((g.orc && (g.orc.numero || g.orc.nome || g.orc.id)) || "");
if (h) { f.n++; f.itens += (g.n || 0); if (g.mesmoAberto) f.abertoGravado = true; return; }
if (Store.ultimaRecusa && Store.ultimaRecusa.tipo === "corrompido") f.ilegivel.push(i);
else if (Store.ultimaRecusa) f.recusados.push(i); else f.falhos.push(i);
if (g.mesmoAberto) f.abertoRecusado = true;
if (g.mesmoAberto && !Store.ultimaRecusa && g.orc && g.orc.id) {
try {
var j = Store.obterOrcamento(c, g.orc.id);
if (j) e._iaRestaurar(g.orc, JSON.stringify(j));
} catch (k) {}
}
});
if (f.abertoRecusado) { try { this._relerAberto("recusa"); } catch (g) {} }
return f;
},
_recadoOrcsAfetados: function (c, d) {
c = c || { n: 0, itens: 0, recusados: [], falhos: [] };
var e = [];
if (c.n) e.push(c.itens + " item(ns) reprecificado(s) em " + c.n + " orçamento(s)" + (d || "") + ".");
else if (d) e.push(String(d).replace(/^[ ,e]+/, "") + ".");
if (c.recusados.length) e.push("NÃO atualizado(s): " + c.recusados.join(", ") + " — foi(ram) alterado(s) em outra janela (ou em outro aparelho) enquanto a pergunta estava aberta, e gravar por cima apagaria a outra alteração. Abra e confira o preço dele(s).");
if (c.falhos.length) e.push("NÃO gravado(s): " + c.falhos.join(", ") + " — o armazenamento deste aparelho recusou (cheio?).");
var f = c.ilegivel || [];
if (f.length) e.push("NÃO gravado(s): " + f.join(", ") + " — a lista de orçamentos deste aparelho está ilegível (arquivo corrompido); veja o aviso na lista de orçamentos.");
var g = e.join(" "), h = c.recusados.length || c.falhos.length || f.length;
return { txt: g, tipo: h ? "erro" : "ok", ms: h ? this._msRecado(g) : 0 };
},
_cronoVeDinheiro: function () {
try { return (typeof Gestao !== "undefined" && typeof Gestao._cronoDinheiro === "function") ? !!Gestao._cronoDinheiro() : false; } catch (c) { return false; }
},
_cronoSemPermissao: function (c) {
if (typeof Gestao === "undefined" || !Gestao.podeGestao || !Gestao.podeGestao()) return "O planejamento da obra é da Gestão de Obras (plano Plus).";
if (Gestao.podeGestaoLiberada && !Gestao.podeGestaoLiberada()) return "O teste de 1 hora da Gestão de Obras terminou: o planejamento da obra volta com a compra. O que você fez continua salvo.";
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("obras")) return "Seu usuário não tem permissão no módulo Obras — peça ao administrador.";
if (c && typeof Auth !== "undefined" && Auth.podeObra && !Auth.podeObra(c)) return "Esta obra não está liberada para o seu usuário.";
return null;
},
_cronoBrD: function (c) { c = String(c || ""); return /^\d{4}-\d{2}-\d{2}/.test(c) ? c.slice(8, 10) + "/" + c.slice(5, 7) + "/" + c.slice(0, 4) : c; },
_cronoLerPlanejamento: function (c) {
var d = (typeof CronoBase !== "undefined") ? CronoBase : null, e = null, f = null;
if (!d) return { lista: null, ilegivel: null };
try { e = Store.listar(c, d.ENTIDADE) || []; } catch (g) { e = null; }
try { f = (typeof Store.ilegivel === "function") ? Store.ilegivel(c, d.ENTIDADE) : null; } catch (g) { f = null; }
return { lista: f ? null : e, ilegivel: f || null };
},
_cronoRecadoIlegivel: function (c, d) {
var e = this._ehAdminAqui();
return Store.recadoIlegivel(c, d ? { recusou: true, rotulo: d, admin: e } : { admin: e });
},
_cronoSemLista: function (c, d, e) {
return (c && c.ilegivel) ? this._cronoRecadoIlegivel(c.ilegivel, d) : e;
},
_cronoPorQueRecusou: function (c, d, e) {
var f = null;
try { f = (typeof Store.ilegivel === "function") ? Store.ilegivel(c, d) : null; } catch (g) { f = null; }
return (f && f.bloqueia) ? this._cronoRecadoIlegivel(f, e) : null;
},
_CRONO_RECUSA_ARMAZ: "o armazenamento deste aparelho recusou a gravação (o aviso do armazenamento, que saiu junto, diz o motivo)",
_cronoObraCtx: function (c) {
var d = Auth.empresaId(), e = null, f = null, g = null, h = (typeof CronoBase !== "undefined") ? CronoBase : null;
try { e = Store.obter(d, "obras", c); } catch (m) { e = null; }
if (!e) return { erro: "Obra não encontrada neste aparelho — atualize a tela." };
var i = null;
try { i = e.orcamentoId ? Store.obterOrcamento(d, e.orcamentoId) : null; } catch (m) { i = null; }
if (h) { var j = this._cronoLerPlanejamento(d); f = j.lista; g = j.ilegivel; }
var k = (typeof this._cronoListaSelo === "function") ? this._cronoListaSelo(d) : { lista: [], ilegivel: null, modulo: null };
var l = (f && k.modulo && k.lista) ? k.modulo.completar(f, k.lista) : f;
return { eid: d, obra: e, orc: i, lista: f, ilegivel: g, listaSelo: k.lista, seloIlegivel: k.ilegivel, completa: l,
plano: (h && f) ? h.plano(f, e.id) : null, ativa: (h && l) ? h.ativa(l, e.id) : null };
},
_cronoRepintar: function () {
if (this.tela === "gestao" && typeof Gestao !== "undefined" && Gestao._ovFicha && typeof Gestao._ovFichaMontar === "function") { try { Gestao._ovFichaMontar(false); return; } catch (c) {} }
this.render();
},
_cronoPainelDados: function (c, d, e) {
e = e || {};
if (!c || typeof CronoPlan === "undefined" || !CronoPlan.montarPainel) return null;
var f = Auth.empresaId(), g = (typeof CronoBase !== "undefined") ? CronoBase : null, h = [], i = null;
if (g) { var j = this._cronoLerPlanejamento(f); h = j.lista || []; i = j.ilegivel; }
var k = g ? g.plano(h, c.id) : null;
var l = (typeof this._cronoListaSelo === "function") ? this._cronoListaSelo(f) : { lista: [], modulo: null };
var m = (l.modulo && l.lista) ? l.modulo.completar(h, l.lista) : h;
var n = m.filter(function (F) { return !!F && F.tipo === "base" && String(F.obraId) === String(c.id); });
function o(F) { try { return Store.listar(f, F) || []; } catch (G) { return []; } }
var p = [];
try { if (typeof Gestao !== "undefined" && typeof Gestao._atividadesDaObra === "function") p = Gestao._atividadesDaObra(c.id) || []; } catch (F) { p = []; }
var q = (e.corteDaTela !== false && this._cronoCorte && typeof this._cronoCorte === "object") ? this._cronoCorte[c.id] : null;
var r = [];
try { r = Store.listarOrcamentos(f) || []; } catch (F) { r = []; }
var s = (g && h) ? g.avanco(h, c.id) : null;
var t = null, u = "";
if (e.comCusto) {
var v = !(typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("financeiro"));
var w = !(typeof Auth !== "undefined" && Auth.podeObra && !Auth.podeObra(c.id));
if (!v || !w) u = "o Custo Real vem das despesas do Financeiro, e o seu usuário não tem acesso ao Financeiro" + (w ? "" : " desta obra") + " — o IDC e a estimativa no término ficam para quem tem.";
else if (typeof CustoEtapa === "undefined" || !CustoEtapa.consolidar) u = "o módulo do custo por etapa (custoetapa.js) não carregou — o Custo Real não pôde ser apurado. Recarregue o app.";
else {
try { t = CustoEtapa.consolidar({ obraId: c.id, orcamento: d, financeiro: o("financeiro"), compras: o("compras") }); }
catch (F) { t = null; u = "não consegui apurar o Custo Real desta obra (" + String((F && F.message) || F) + ")."; }
}
}
var x = CronoPlan.montarPainel({ orc: d, obra: c, plano: k, bases: n, rdos: o("rdo"), medicoes: o("medicoes"),
custoEtapa: t || undefined,
atividadesDaObra: p, hoje: new Date(), dataCorte: q || null, orcamentos: r,
avanco: s, numeroB: this._cronoNumeroB(o("medicoes"), c.id),
medcc: (typeof this._medccFaixas === "function") ? this._medccFaixas(String(c.id)) : null });
if (u && x && x.kpis && x.kpis.evm && x.kpis.evm.cr == null) {
x.kpis.evm.idcMotivo = u;
(x.avisos || []).forEach(function (F) { if (F && F.tipo === "sem-idc") F.msg = "IDC e ENT indisponíveis: " + u; });
}
if (i && x) {
x.estado = "planejamento-ilegivel";
x.erro = "Previsto × realizado indisponível: " + this._cronoRecadoIlegivel(i);
}
if (x && x.base && l.modulo && l.lista) {
try {
var y = l.modulo.contratual(h, l.lista, c.id);
var z = l.modulo.estado(l.lista, x.base.id, { contratualId: y ? y.baseId : null, cabecalho: x.base });
x.baseEstado = { estado: z.estado, aprovacaoEstado: z.aprovacaoEstado };
} catch (F) {}
}
var A = { painel: x, plano: k, bases: n, ativa: g ? g.ativa(m, c.id) : null, obra: c,
podeMedicoes: !(typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("medicoes")),
podeEditar: !this._cronoSemPermissao(c.id) };
if (i) A.planoIlegivel = { recado: this._cronoRecadoIlegivel(i), admin: this._ehAdminAqui() };
if (e.comGantt && x && (x.estado === "ok" || x.estado === "sem-diarios") && x.ancora && x.ancora.data && d) {
try {
var B = d;
if (k && g) {
B = g.orcDaObra(d, h, c.id);
if (B) B.cronograma = JSON.parse(JSON.stringify(B.cronograma)); else B = d;
}
var C = Orcamento.valoresEAP(d), D = null;
try { D = Orcamento.calcular(d); } catch (F) { D = null; }
var E = { eap: true };
if (D) E.calc = D;
if (C && C.ok === true) E.valores = C;
A.r = Cronograma.estimar(B, { dataInicio: x.ancora.data }, E);
} catch (F) { A.r = null; }
}
return A;
},
cronoIniciarPlano: function (c) {
var d = this.orcAtual; if (!d || !c) return;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var e = this._cronoSemPermissao(c); if (e) { UI.toast(e + " Nada foi criado.", "erro"); return; }
if (typeof CronoBase === "undefined") { UI.toast("Módulo do planejamento da obra não carregado (cronobase.js) — nada foi criado. Recarregue o app.", "erro"); return; }
var f = this._cronoObraCtx(c), g = this;
if (f.erro) { UI.toast(f.erro, "erro"); return; }
var h = String(f.obra.nome || "");
if (f.lista === null) { UI.toast(this._cronoSemLista(f, "iniciar o plano de execução da obra " + h, "Não consegui ler o planejamento das obras deste aparelho — nada foi criado. Recarregue o app."), "erro"); return; }
if (f.plano) {
var i = [];
try { i = Store.listarOrcamentos(f.eid) || []; } catch (n) { i = []; }
var j = (typeof CronoExecUI !== "undefined" && CronoExecUI.cadeiaIds) ? CronoExecUI.cadeiaIds(d, i) : [String(d.id)];
var k = !!f.plano.orcamentoId && j.indexOf(String(f.plano.orcamentoId)) < 0;
if (!k) { UI.toast("A obra " + h + " já tem plano de execução — nada foi criado. É ele que esta aba edita.", "info"); this.render(); return; }
var l = f.plano, m = String(l.atualizadoEm || "");
UI.modal("Reiniciar o plano de execução da obra " + h,
'<p style="font-size:13px">O plano de execução desta obra foi iniciado a partir do orçamento <b>' + Util.esc(l.orcNumero || l.orcamentoId) + '</b>' +
(l.atualizadoEm ? ' (gravado em ' + Util.esc(this._cronoBrD(String(l.atualizadoEm).slice(0, 10))) + (l.por ? ' por ' + Util.esc(l.por) : '') + ')' : '') +
', que não é o <b>' + Util.esc(d.numero || "") + '</b> nem uma revisão dele — as etapas não são as mesmas.</p>' +
'<p style="font-size:13px">Reiniciar copia o cronograma do <b>' + Util.esc(d.numero || "") + '</b> para o plano da obra e <b>apaga as edições feitas no plano atual</b> (durações, dependências, subetapas, modo executivo). As linhas de base já congeladas não mudam — depois de reiniciar, reprograme (nova base) para o previsto × realizado comparar com este orçamento.</p>',
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Reiniciar o plano a partir do " + (d.numero || "orçamento"), classe: "primary", onClick: function () { UI.fecharModal(); g._cronoIniciarPlanoAplicar(c, m); } }]);
return;
}
this._cronoIniciarPlanoAplicar(c, null);
},
_cronoIniciarPlanoAplicar: function (c, d, e) {
e = e || {};
var f = this.orcAtual; if (!f || !c) return false;
if (this._trialBloqueado()) { this._avisoTrial(); return false; }
var g = this._cronoSemPermissao(c); if (g) { UI.toast(g + " Nada foi criado.", "erro"); return false; }
if (typeof CronoBase === "undefined") { UI.toast("Módulo do planejamento da obra não carregado (cronobase.js) — nada foi criado. Recarregue o app.", "erro"); return false; }
var h = this._cronoObraCtx(c), i = this;
if (h.erro) { UI.toast(h.erro, "erro"); return false; }
var j = String(h.obra.nome || ""), k = d != null;
if (h.lista === null) { UI.toast(this._cronoSemLista(h, (k ? "reiniciar" : "iniciar") + " o plano de execução da obra " + j, "Não consegui ler o planejamento das obras deste aparelho — nada foi criado. Recarregue o app."), "erro"); return false; }
if (k) {
if (!h.plano || String(h.plano.atualizadoEm || "") !== String(d)) {
UI.toast("O plano de execução da obra " + j + " mudou enquanto você conferia (outro aparelho ou outra tela) — nada foi gravado. Confira de novo.", "erro"); this.render(); return false;
}
} else if (h.plano) { UI.toast("A obra " + j + " já tem plano de execução — nada foi criado. É ele que esta aba edita.", "info"); this.render(); return false; }
var l = CronoBase.iniciarPlano(f, h.obra, Util.agoraISO(), this._cronoPor(), e.iaResumo ? { iaResumo: e.iaResumo } : null);
if (l && l.erro && l.codigo === "teto-plano") {
return this._cronoIniciarPlanoTeto(c, d, f, h, l);
}
if (!l || l.erro) { UI.toast("O plano de execução não foi criado: " + ((l && l.erro) || "motor do planejamento indisponível."), "erro"); return; }
var m = this._cronoInicioObra(h.obra), n = l.cronograma;
if (!n.params || typeof n.params !== "object" || Array.isArray(n.params)) n.params = {};
var o = n.params.dataInicio ? String(n.params.dataInicio).slice(0, 10) : "";
if (m) n.params.dataInicio = m;
var p = CronoBase.salvarPlano(h.lista, l, { agora: Util.agoraISO(), por: this._cronoPor(), novo: true, substituir: k });
if (!p.ok) { UI.toast("O plano de execução não foi criado: " + p.erro, "erro"); return false; }
if (!Store.salvarVarios(h.eid, CronoBase.ENTIDADE, p.gravar, true)) {
UI.toast(this._cronoPorQueRecusou(h.eid, CronoBase.ENTIDADE, (k ? "reiniciar" : "iniciar") + " o plano de execução da obra " + j) ||
("O plano de execução NÃO foi criado — " + this._CRONO_RECUSA_ARMAZ + ". Nada mudou."), "erro");
return false;
}
UI.toast("Plano de execução da obra " + j + (k ? " reiniciado" : " iniciado") + " a partir do " + (f.numero || "orçamento") + ": as edições desta aba vão para ele" +
(k ? ". As linhas de base congeladas não mudaram: reprograme (nova base) para a obra passar a ser comparada com este orçamento." : ", e a proposta aprovada fica intacta.") +
(m ? " O plano conta do início da obra (" + i._cronoBrD(m) + ")" + (o && o !== m ? "; a proposta dizia " + i._cronoBrD(o) : "") + "."
: " A obra ainda não tem data de início: informe no cadastro da obra (Gestão → Obras) — é dela que a linha de base conta.") + (p.msg ? " " + p.msg : ""), "ok");
this.render();
return true;
},
cronoCriarObra: function () {
var c = this.orcAtual; if (!c) return;
if (typeof Gestao === "undefined" || typeof Gestao.obraDeOrcamento !== "function") { UI.toast("A Gestão de Obras não está carregada — recarregue o app.", "erro"); return; }
var d = this._cronoSemPermissao(null); if (d) { UI.toast(d, "erro"); return; }
var e = null;
try { e = (typeof UI._cronoObraInfo === "function") ? UI._cronoObraInfo(c) : null; } catch (g) { e = null; }
if (!e || (e.obras || []).length || e.ocultas) {
UI.toast(e ? "Este orçamento já tem obra ligada (nele ou numa revisão anterior) — outra obra dividiria diários e medições e mediria de novo o que já foi medido. Nada foi criado: use a obra que existe (linha de cima)."
: "Não consegui conferir se este orçamento já tem obra — nada foi criado. Recarregue o app.", "erro");
this.render(); return;
}
if ((e.outras || []).length || e.ocultasOutras) {
var f = (e.outras || [])[0];
UI.toast("Este orçamento tem obra ligada a outra revisão dele" + (f ? " (a obra " + String(f.obra.nome || "") + ", na " + String(f.orcNumero || f.orcId) + ")" : "") +
" — outra obra dividiria diários e medições e mediria de novo o que já foi medido. Nada foi criado: abra o orçamento ligado à obra (linha de cima).", "erro");
this.render(); return;
}
Gestao.obraDeOrcamento(c, this._cronoDatasObra(c));
},
_cronoDatasObra: function (c) {
var d = c && c.cronograma && c.cronograma.params, e = d && d.dataInicio ? String(d.dataInicio).slice(0, 10) : "";
if (!/^\d{4}-\d{2}-\d{2}$/.test(e) || typeof Cronograma === "undefined") return {};
var f = null;
try { f = Cronograma.estimar(c); } catch (h) { f = null; }
var g = { inicio: e };
if (f && f.dataFim && typeof f.dataFim.getTime === "function" && !isNaN(f.dataFim.getTime())) g.termino = Cronograma._ch(f.dataFim);
return g;
},
cronoPassarObra: function (c) {
var d = this.orcAtual, e = this; if (!d || !c) return;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var f = this._cronoSemPermissao(c); if (f) { UI.toast(f + " A obra não mudou.", "erro"); return; }
var g = null, h = null;
try { g = (typeof UI._cronoObraInfo === "function") ? UI._cronoObraInfo(d) : null; } catch (p) { g = null; }
((g && g.obras) || []).forEach(function (p) { if (p && p.obra && p.obra.id === c) h = p; });
if (!h || !(h.nivel > 0)) { UI.toast("Essa obra não está ligada a uma revisão anterior deste orçamento — nada mudou.", "erro"); this.render(); return; }
var i = this._cronoObraCtx(c);
if (i.erro) { UI.toast(i.erro, "erro"); return; }
var j = null;
try { j = Store.listar(i.eid, "medicoes") || []; } catch (p) { j = null; }
if (j === null) { UI.toast("Não consegui ler as medições deste aparelho — a obra não mudou.", "erro"); return; }
var k = {};
try { (Store.listarOrcamentos(i.eid) || []).forEach(function (p) { if (p && p.id) k[p.id] = p.numero || p.id; }); } catch (p) {}
var l = k[i.obra.orcamentoId] || h.orcNumero || "";
var m = CronoExecUI.bloqueioPassarObra(i.obra, j, d.id, k);
if (m) {
var n = [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }];
if (i.orc) n.push({ texto: "Abrir o orçamento ligado à obra", classe: "primary", onClick: function () { UI.fecharModal(); e.cronoAbrirOrcamento(i.obra.orcamentoId); } });
UI.modal("A obra continua ligada ao " + l, '<p style="font-size:13px;margin:0">' + Util.esc(this._cronoVeDinheiro() ? m.msg : m.msg.replace(/ \(R\$[^)]*\)/, "")) + '</p>', n);
return;
}
var o = null;
try { if (i.orc && typeof Cronograma !== "undefined") o = { de: Cronograma.estimar(i.orc).totalDias, para: Cronograma.estimar(d).totalDias }; } catch (p) { o = null; }
UI.modal("Passar a obra " + String(i.obra.nome || "") + " para a revisão " + (d.numero || ""),
CronoExecUI.passarObraHtml({ obra: i.obra, de: i.orc, deNumero: l, para: d, diff: i.orc ? CronoExecUI.diffQuantidades(i.orc, d) : null, temPlano: !!i.plano, planoIlegivel: !!i.ilegivel, prazo: o }), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Passar a obra para " + (d.numero || "esta revisão"), classe: "primary", onClick: function () { UI.fecharModal(); e._cronoPassarObraAplicar(c, i.obra.orcamentoId, d.id); } }
]);
},
_cronoPassarObraAplicar: function (c, d, e) {
if (this._trialBloqueado()) { this._avisoTrial(); return false; }
var f = this._cronoSemPermissao(c); if (f) { UI.toast(f + " A obra não mudou.", "erro"); return false; }
var g = this._cronoObraCtx(c);
if (g.erro) { UI.toast(g.erro, "erro"); return false; }
if (String(g.obra.orcamentoId || "") !== String(d || "")) { UI.toast("A obra mudou de orçamento enquanto você conferia (outro aparelho ou outra tela) — nada foi gravado. Confira de novo.", "erro"); this._cronoRepintar(); return false; }
var h = null;
try { h = Store.listar(g.eid, "medicoes") || []; } catch (q) { h = null; }
var i = h === null ? { msg: "Não consegui ler as medições deste aparelho — nada foi gravado." } : CronoExecUI.bloqueioPassarObra(g.obra, h, e, null);
if (i) { UI.toast(i.msg, "erro"); return false; }
var j = null;
try { j = Store.obterOrcamento(g.eid, e); } catch (q) { j = null; }
if (!j) { UI.toast("A revisão não está gravada neste aparelho — a obra não mudou.", "erro"); return false; }
if (this._orcForaDoEscopo(j)) { UI.toast(Auth.msgOrcForaDoEscopo() + " A obra não mudou.", "erro", 9000); return false; }
var k = g.obra, l = String((g.orc && g.orc.numero) || "");
var m = Array.isArray(k.vinculoOrcamento) ? k.vinculoOrcamento.slice(-9) : [];
m.push({ de: String(d || ""), deNumero: l, para: String(e), paraNumero: String(j.numero || ""), em: Util.agoraISO(), por: this._cronoPor() });
k.vinculoOrcamento = m;
k.orcamentoId = e;
if (!Store.salvar(g.eid, "obras", k)) { UI.toast(this._cronoPorQueRecusou(g.eid, "obras", "passar a obra " + String(k.nome || "") + " para a revisão") || ("A obra NÃO foi passada — " + this._CRONO_RECUSA_ARMAZ + ". Nada mudou."), "erro"); return false; }
var n = "";
if (g.plano && typeof CronoBase !== "undefined" && g.lista) {
var o = g.plano;
o.orcamentoId = String(e); o.orcNumero = String(j.numero || "").slice(0, 40);
var p = CronoBase.salvarPlano(g.lista, o, { agora: Util.agoraISO(), por: this._cronoPor() });
if (p.ok && Store.salvarVarios(g.eid, CronoBase.ENTIDADE, p.gravar, true)) n = " O plano de execução da obra passou junto." + (p.msg ? " " + p.msg : "");
else n = " Atenção: o plano de execução da obra continua marcado com a revisão anterior (" + ((p && p.erro) || "o armazenamento recusou") + "); ele segue valendo (as etapas têm os mesmos ids), e o painel avisa.";
}
else if (g.ilegivel) n = " Atenção: o planejamento das obras deste aparelho está ilegível — se a obra tem plano de execução, ele NÃO passou junto e continua marcado com a revisão anterior (as etapas têm os mesmos ids). " + this._cronoRecadoIlegivel(g.ilegivel);
UI.toast("A obra " + String(k.nome || "") + " passou do " + (l || "orçamento anterior") + " para o " + String(j.numero || "") +
". Os diários continuam valendo (os itens têm o mesmo id); o que foi lançado em item que saiu na revisão fica fora do avanço sobre o orçamento." + n +
" O Portal do cliente passa a mostrar o cronograma e a curva planejada do " + String(j.numero || "orçamento novo") + " na próxima publicação.", "ok");
this._cronoRepintar();
return true;
},
cronoCongelar: function (c, d) {
var e = this; if (!c) return;
void d;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var f = this._cronoSemPermissao(c); if (f) { UI.toast(f + " Nada foi congelado.", "erro"); return; }
if (typeof CronoBase === "undefined" || typeof CronoPlan === "undefined" || !CronoPlan.congelarBase) { UI.toast("Módulo do planejamento da obra não carregado (cronobase.js / cronoplan.js) — nada foi congelado. Recarregue o app.", "erro"); return; }
var g = this._cronoObraCtx(c);
if (g.erro) { UI.toast(g.erro, "erro"); return; }
if (!g.orc) { UI.toast("A obra " + String(g.obra.nome || "") + " não tem orçamento vinculado — vincule o orçamento da obra antes de congelar a linha de base.", "erro"); return; }
if (g.lista === null) { UI.toast(this._cronoSemLista(g, "congelar a linha de base da obra " + String(g.obra.nome || ""), "Não consegui ler o planejamento das obras deste aparelho — nada foi congelado. Recarregue o app."), "erro"); return; }
var h = CronoBase.proximaVersao(g.lista, c), i = this._cronoInicioObra(g.obra) || "", j = [];
(g.orc.etapas || []).forEach(function (u, v) { if (u && u.opcional) j.push({ id: u.id, numero: String(v + 1), nome: u.nome || "" }); });
var k = i ? this._cronoCongelarCalc(g, { dataInicio: i, opcionaisIncluidos: [], motivo: h > 1 ? "simulação" : "" }, h) : null;
var l = g.plano ? g.plano.cronograma : g.orc.cronograma;
var m = l && l.params && l.params.dataInicio ? String(l.params.dataInicio).slice(0, 10) : "";
var n = (typeof CronoSelo !== "undefined" && CronoSelo && CronoSelo.pronto) ? CronoSelo : null;
var o = { aditivos: [], hoje: this._cronoHoje() }, p = null, q = null, r = null;
if (n && g.listaSelo) {
var s = n.contratual(g.lista, g.listaSelo, c);
p = s ? { mostrar: false, atual: { versao: s.versao, gemeas: s.gemeas.length } } : { mostrar: true, marcada: h === 1, admin: this._ehAdminAqui() };
if (s && g.completa) r = g.completa.filter(function (u) { return u && u.id === s.baseId; })[0] || null;
var t = this._cronoAditivosDaObra(g.eid, c);
o.aditivos = t.map(function (u) { return u.id; });
q = { padrao: "interna", aditivos: t };
}
UI.modal(h > 1 ? "Reprogramar a obra — linha de base v" + h : "Congelar a linha de base da obra",
CronoExecUI.congelarForm({ obra: g.obra, inicio: i, inicioPlano: m, versao: h, ativa: g.ativa, opcionais: j, sim: k,
fontePlano: g.plano ? "plano" : "orcamento", orcNumero: g.orc.numero || "", termino: g.obra.termino || "", semDinheiro: !this._cronoVeDinheiro(),
contratual: p, aprovacao: q, contratualBase: r }), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: h > 1 ? "Gravar a linha de base v" + h : "Congelar a v1", classe: "primary", onClick: function () {
var u = CronoExecUI.congelarDoForm(function (v) { return UI.el(v); }, j.map(function (v) { return v.id; }), h, o);
if (u.erro) { UI.toast(u.erro, "erro"); return; }
if (e._cronoCongelarAplicar(c, u, h)) UI.fecharModal();
} }
]);
},
_cronoCongelarCalc: function (c, d, e) {
return this._cronoCongelarMontar(c, d, e).base;
},
_cronoCongelarMontar: function (c, d, e) {
var f = null, g = null, h = c.orc;
try { f = Orcamento.valoresEAP(c.orc); } catch (m) { f = { ok: false, motivo: String((m && m.message) || m) }; }
if (!f || f.ok === false || !f.porId) return { base: { erro: "sem o valor de venda de cada etapa e subetapa não dá para congelar (" + ((f && f.motivo) || "valores indisponíveis") + ") — a linha de base pesa por preço de venda, nunca por custo." } };
try { g = Orcamento.calcular(c.orc); } catch (m) { g = null; }
if (c.plano) {
h = CronoBase.orcDaObra(c.orc, c.lista, c.obra.id);
if (!h) return { base: { erro: "o plano de execução da obra está sem cronograma — inicie o plano de novo a partir do orçamento." } };
h.cronograma = JSON.parse(JSON.stringify(h.cronograma));
}
var i = { eap: true, valores: f };
if (g) i.calc = g;
var j = Cronograma.estimar(h, { dataInicio: d.dataInicio }, i);
var k = typeof CronoSelo !== "undefined" && !!CronoSelo && CronoSelo.pronto === true && c.listaSelo != null;
var l = CronoPlan.congelarBase(j, { obraId: c.obra.id, versao: e, orcamentoId: c.orc.id, orcNumero: c.orc.numero || "", motivo: d.motivo, por: this._cronoPor() },
{ valores: f, dataInicio: d.dataInicio, opcionaisIncluidos: d.opcionaisIncluidos || [], agora: Util.agoraISO(), semTeto: k });
return { base: l, r: j, V: f };
},
_cronoCongelarAplicar: function (c, d, e) {
if (this._trialBloqueado()) { this._avisoTrial(); return false; }
var f = this._cronoSemPermissao(c); if (f) { UI.toast(f + " Nada foi congelado.", "erro"); return false; }
var g = this._cronoObraCtx(c), h = this;
if (!g.erro && g.orc && g.lista === null && g.ilegivel) { UI.toast(this._cronoSemLista(g, "congelar a linha de base da obra " + String(g.obra.nome || ""), ""), "erro"); return false; }
if (g.erro || !g.orc || g.lista === null) { UI.toast((g.erro || "A obra não tem orçamento vinculado, ou o planejamento das obras não pôde ser lido") + " — nada foi congelado.", "erro"); return false; }
var i = CronoBase.proximaVersao(g.lista, c), j = String(g.obra.nome || "");
if (e != null && i !== e) { UI.toast("Enquanto o diálogo estava aberto, outra linha de base foi gravada nesta obra (a próxima agora é a v" + i + ") — nada foi gravado. Abra de novo para ver o que muda.", "erro"); this._cronoRepintar(); return true; }
if (i > 1 && !String(d.motivo || "").trim()) { UI.toast("Informe o motivo da reprogramação — a v" + i + " substitui a v" + (i - 1) + " na comparação da obra. Nada foi gravado.", "erro"); return false; }
var k = (typeof CronoSelo !== "undefined" && CronoSelo && CronoSelo.pronto) ? CronoSelo : null;
if (k && g.listaSelo === null) { UI.toast(g.seloIlegivel ? this._cronoRecadoIlegivel(g.seloIlegivel, "congelar a linha de base da obra " + j) : "Não consegui ler as linhas de base seladas deste aparelho — nada foi congelado. Recarregue o app.", "erro"); return false; }
var l = this._cronoCongelarMontar(g, d, i), m = l.base;
if (!m || m.erro) { UI.toast("A linha de base não foi congelada: " + ((m && m.erro) || "o cálculo falhou."), "erro"); return false; }
var n = Util.agoraISO(), o = !!m.grande;
var p = k ? k.contratual(g.lista, g.listaSelo, c) : null;
var q = !!(k && !p && d.contratual === true);
var r = null;
if (k && d.aprovacao) {
var s = k.validarAprovacao(d.aprovacao, this._cronoHoje());
if (s.erro) { UI.toast("Aprovação: " + s.erro, "erro"); return false; }
r = s.aprovacao;
}
var t = m;
if (o) { t = CronoPlan.resumirBase(m); t.detalheNoSelo = 1; }
var u = CronoBase.novaBase(g.lista, c, t, { agora: n, selos: k ? g.listaSelo : undefined, selado: !!k, contratual: q, aprovacao: r, seloGravado: o });
if (!u.ok) { UI.toast(this._cronoRecusaEspaco("A linha de base não foi gravada: " + u.erro, u), "erro"); return false; }
var v = null;
if (k) {
var w = JSON.parse(JSON.stringify(m)); w.id = u.base.id; delete w.grande;
var x = k.selar(w, l.r, l.V, { contratual: q, aprovacao: r });
if (x.erro) { UI.toast("A linha de base não foi congelada: " + x.erro, "erro"); return false; }
v = k.novoSelo(g.listaSelo, x, { agora: n, listaCrono: g.lista, nomes: this._cronoNomesObras(g.eid) });
if (!v.ok) { UI.toast("A linha de base não foi gravada: " + v.erro, "erro"); return false; }
}
var y = this._cronoInicioObra(g.obra), z = y !== d.dataInicio;
var A = /^\d{4}-\d{2}-\d{2}$/.test(String(g.obra.termino || "")) ? String(g.obra.termino) : "", B = String(u.base.dataFim || "");
var C = !!d.atualizarTermino && /^\d{4}-\d{2}-\d{2}$/.test(B) && B !== A;
if (z || C) {
g.obra.inicio = d.dataInicio;
if (C) g.obra.termino = B;
if (!Store.salvar(g.eid, "obras", g.obra)) { UI.toast(this._cronoPorQueRecusou(g.eid, "obras", "gravar o cadastro da obra " + j + " antes da linha de base") || ("Nada foi gravado: " + this._CRONO_RECUSA_ARMAZ + " no cadastro da obra."), "erro"); return false; }
}
if (v && !Store.salvarVarios(g.eid, k.ENTIDADE, v.gravar, true)) {
UI.toast((this._cronoPorQueRecusou(g.eid, k.ENTIDADE, "selar a linha de base da obra " + j) || ("A linha de base NÃO foi gravada — " + this._CRONO_RECUSA_ARMAZ + " (no selo).")) +
(z ? " O início da obra já ficou gravado como " + this._cronoBrD(d.dataInicio) + "." : "") + (C ? " O término da obra já ficou gravado como " + this._cronoBrD(B) + "." : ""), "erro");
return false;
}
if (!Store.salvarVarios(g.eid, CronoBase.ENTIDADE, u.gravar, true)) {
if (v) {
try {
Store.excluirVarios(g.eid, k.ENTIDADE, [v.selo.id], false);
var D = (g.listaSelo || []).filter(function (H) { return H && v.reduzidos.indexOf(H.id) > -1; });
if (D.length) Store.salvarVarios(g.eid, k.ENTIDADE, D, true);
} catch (H) {}
}
UI.toast((this._cronoPorQueRecusou(g.eid, CronoBase.ENTIDADE, "congelar a linha de base da obra " + j) || ("A linha de base NÃO foi gravada — " + this._CRONO_RECUSA_ARMAZ + ".")) + (z ? " O início da obra já ficou gravado como " + this._cronoBrD(d.dataInicio) + "." : "") +
(C ? " O término da obra já ficou gravado como " + this._cronoBrD(B) + "." : ""), "erro");
return false;
}
var E = u.base, F = (E.opcionaisFora || []).length;
var G = "Linha de base v" + E.versao + (q ? " (contratual)" : "");
UI.toast(G + " da obra " + j + " congelada" + (v ? " e selada" : "") + ": " + E.totalDias + " dias úteis, de " + h._cronoBrD(E.cal && E.cal.dataInicio) + " a " + h._cronoBrD(E.dataFim) + (this._cronoVeDinheiro() ? ", " + Util.fmtMoeda(E.valor) : "") +
(F ? " (" + F + " etapa(s) opcional(is) fora do avanço)" : "") + "." +
(r ? " Aprovada por " + r.por + " em " + h._cronoBrD(r.em) + "." : (E.versao > 1 ? " Interna: sai marcada assim até a aprovação ser registrada." : "")) +
(E.versao === 1 || q ? " A obra passa a ser comparada com ela." : "") +
(o ? " Obra grande: o detalhe das subetapas mora no selo; os aparelhos ainda na versão 1.2.81 mostram esta obra sem o previsto × realizado até atualizar." : "") +
(!k ? " (O selo não foi feito agora — o módulo das linhas de base seladas não carregou; ele é feito na próxima abertura do app.)" : "") +
(z ? " O início da obra passou a ser " + h._cronoBrD(d.dataInicio) + (y ? " (era " + h._cronoBrD(y) + ")" : "") + "." : "") +
(C ? " O término da obra passou a ser " + h._cronoBrD(B) + (A ? " (era " + h._cronoBrD(A) + ")" : "") + "." : "") + (u.msg ? " " + u.msg : "") + (v && v.msg ? " " + v.msg : ""), "ok");
this._cronoRepintar();
return true;
},
cronoHistorico: function (c) {
if (!c) return;
var d = this._cronoSemPermissao(c); if (d) { UI.toast(d, "erro"); return; }
if (typeof CronoBase === "undefined") { UI.toast("Módulo do planejamento da obra não carregado (cronobase.js) — recarregue o app.", "erro"); return; }
var e = this._cronoObraCtx(c);
if (e.erro) { UI.toast(e.erro, "erro"); return; }
if (e.lista === null) { UI.toast(e.ilegivel ? "O histórico da linha de base não pode ser mostrado. " + this._cronoRecadoIlegivel(e.ilegivel) : "Não consegui ler o planejamento das obras deste aparelho — recarregue o app.", "erro"); return; }
var f = this._cronoBasesIrSub(c);
if (f) return;
var g = (typeof CronoSelo !== "undefined" && CronoSelo && CronoSelo.pronto) ? CronoSelo : null, h = this;
var i = CronoBase.bases(e.lista, c), j = null, k = null;
if (g && e.listaSelo) {
var l = g.contratual(e.lista, e.listaSelo, c);
j = {};
i.forEach(function (m) { var n = g.estado(e.listaSelo, m.id, { contratualId: l ? l.baseId : null, cabecalho: m }); j[m.id] = { estado: n.estado, seloTexto: h._cronoSeloTexto(n.selo, m) }; });
k = g.ocupacao(e.listaSelo);
}
UI.modal("Histórico da linha de base — " + String(e.obra.nome || ""),
CronoExecUI.historicoBases(i, e.ativa ? e.ativa.id : null, CronoBase.ocupacao(e.lista, e.listaSelo || undefined), { semDinheiro: !this._cronoVeDinheiro(), estados: j, ocupSelo: k }),
[{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
},
cronoAbrirPlanejamento: function (c) {
if (!c) return;
var d = this._cronoSemPermissao(c); if (d) { UI.toast(d, "erro"); return; }
this._cronobraObra = c;
if (typeof Gestao !== "undefined" && typeof Gestao.abrirCronobra === "function") { Gestao.abrirCronobra(c); return; }
if (typeof this.viewValida === "function" && this.viewValida("cronobra")) { this.irPara("cronobra"); return; }
if (typeof Gestao !== "undefined" && typeof Gestao.abrir === "function") {
UI.toast("O cronograma da obra ainda não está disponível nesta versão — abrindo o cadastro da obra.", "info");
Gestao.abrir("obras", c);
}
},
cronoAbrirOrcamento: function (c) {
if (!c) return;
if (this.tela === "gestao" && typeof this.irPara === "function" && this.irPara("orcamentos") === false) return;
this.abrirOrcamento(c);
if (this.orcAtual && this.orcAtual.id === c) { this.aba = "cronograma"; this.render(); }
},
cronRecalc: function () {
var c = this._cronoAlvo(); if (!c || typeof Cronograma === "undefined") return;
if (c.travado) { this._cronoTravado(c); return; }
var d = null;
if (this._diasSemanaRecusa("cron-dias")) return;
if (c.cron.exec && c.cron.exec.rede === true) { try { d = Cronograma.estimar(c.orc); } catch (j) { d = null; } }
var e = Cronograma.mesclarParams(c.cron.params, this._cronDoForm(function (j) { return UI.el(j); }));
var f = c.cron.params && c.cron.params.dataInicio;
if (f && !e.dataInicio && Cronograma._ext) {
var g = null;
try { g = Cronograma._ext(c.orc); } catch (j) { g = null; }
if (g && g.precisaInicio) {
var h = UI.el("cron-inicio"), i = this;
if (h) { try { h.value = String(f).slice(0, 10); } catch (j) {} }
this._cronoRecusaSemInicio(f, {
manter: function () {},
hoje: function (j) { var k = UI.el("cron-inicio"); if (k) { try { k.value = j; } catch (l) {} } i.cronRecalc(); }
});
return;
}
}
c.cron.params = e;
c.salvar({ cronoAntes: d, origem: "recalcular" }); this.render();
},
_diasSemanaRecusa: function (c) {
var d = UI.el(c);
if (!d || typeof Cronograma === "undefined" || !Cronograma.validarDiasSemana) return false;
var e = Cronograma.validarDiasSemana(d.value);
if (e.ok) return false;
var f = e.erro + " Nada foi gravado.";
UI.toast(f, "erro", this._msRecado ? this._msRecado(f) : 0);
try { if (d.focus) d.focus(); } catch (g) {}
return true;
},
cronReset: function () {
var c = this._cronoAlvo(); if (!c || typeof Cronograma === "undefined") return;
if (c.travado) { this._cronoTravado(c); return; }
var d = c.cron, e, f = 0, g = 0, h = 0, i = {}, j = 0, k = 0;
var l = (d.duracoesAgente && typeof d.duracoesAgente === "object") ? d.duracoesAgente : {};
for (e in (d.duracoes || {})) if (Object.prototype.hasOwnProperty.call(d.duracoes, e) && l[e] !== "subetapas") f++;
for (e in (d.predecessoras || {})) if (Object.prototype.hasOwnProperty.call(d.predecessoras, e)) g++;
for (e in (d.marcos || {})) if (Object.prototype.hasOwnProperty.call(d.marcos, e) && d.marcos[e] === true) h++;
var m = (d.sub && typeof d.sub === "object") ? d.sub : {};
["duracoes", "marcos", "predecessoras", "lags", "tipos", "equipes", "agente", "iaMotivos"].forEach(function (F) {
var G = m[F]; if (!G || typeof G !== "object") return;
for (var H in G) if (Object.prototype.hasOwnProperty.call(G, H) && !i[H]) { i[H] = true; j++; }
});
for (e in (d.restricoes || {})) if (Object.prototype.hasOwnProperty.call(d.restricoes, e) && !(d.restricoes[e] && d.restricoes[e].origem === "mat")) k++;
var n = 0, o = (d.rede && typeof d.rede === "object" && !Array.isArray(d.rede)) ? d.rede : null;
if (o) {
for (e in (o.datas || {})) if (Object.prototype.hasOwnProperty.call(o.datas, e)) k++;
for (e in (o.etapas || {})) if (Object.prototype.hasOwnProperty.call(o.etapas, e)) n++;
for (e in (o.folhas || {})) if (Object.prototype.hasOwnProperty.call(o.folhas, e)) n++;
}
var p = [], q = Array.isArray(d.extras) ? d.extras.length : 0;
var r = (d.cal && Array.isArray(d.cal.lista)) ? d.cal.lista.length : 0;
if (q) p.push(q + " tarefa(s) sem preço");
if (r) p.push(r + " calendário(s) das frentes");
if (c.tipo === "plano") p.push("o avanço lançado");
var s = p.length ? " Ficam: " + p.join(", ") + "." : "";
if (k && !this._cronResetConfirmado) {
var t = true, u = Date.now();
try {
if (typeof window !== "undefined" && typeof window.confirm === "function") {
t = window.confirm("Limpar edições vai remover também " + k + " data(s) fixada(s) no Gantt — as barras que você arrastou" +
(n ? " — e " + n + " ligação(ões) TT/IT ou cruzada(s) que você digitou." : ".") + "\n\n" +
"Duração, dependências e marcos voltam à estimativa do agente; as datas fixadas somem." + s + "\n\n" +
"Para voltar atrás, só o Desfazer desta janela (Ctrl+Z), antes de fechar ou recarregar.\n\nLimpar mesmo assim?");
}
} catch (F) { t = true; }
if (!t) { UI.toast("Nada foi limpo — as " + k + " data(s) fixada(s) no Gantt continuam valendo.", ""); return; }
if (Date.now() - u >= 40) {
var v = this;
setTimeout(function () { v._cronResetConfirmado = true; try { v.cronReset(); } finally { v._cronResetConfirmado = false; } }, 0);
return;
}
}
var w = null; try { w = Cronograma.estimar(c.orc); } catch (F) { w = null; }
var x = Cronograma.limparEdicoes(c.orc);
var y = c.orc;
if (c.tipo === "orc" && y) { y.cronogramaMesesManual = false; try { Orcamento.sincronizarPrazo(y); } catch (F) {} }
if (c.salvar({ cronoAntes: w, origem: "limpar", resumo: "Limpar edições" })) {
var z = !f && !g && !h && !j && !k;
var A = x && x.materializacao, B = A && A.gravadas ? A.gravadas.length : 0;
var C = null; try { C = Cronograma.estimar(c.orc); } catch (F) { C = null; }
var D = function (F) { return F && F.toLocaleDateString ? F.toLocaleDateString("pt-BR") : "—"; };
var E = (w && C) ? (w.totalDias !== C.totalDias
? " O prazo passou de " + w.totalDias + " para " + C.totalDias + " dias úteis (término " + D(w.dataFim) + " → " + D(C.dataFim) + ")."
: " O prazo continua " + C.totalDias + " dias úteis (término " + D(C.dataFim) + ").") : "";
UI.toast((z ? "Não havia duração, dependência nem marco editados" :
"Limpas: " + f + " duração(ões), " + g + " dependência(s), " + h + " marco(s) e " + j + " subetapa(s) editada(s)" +
(k ? " · " + k + " data(s) fixada(s) no Gantt também saíram" : "")) +
" — o cronograma segue a estimativa do agente e o prazo (meses) voltou a acompanhar o cronograma." +
(d.exec && d.exec.rede === true ? " O modo executivo continua ligado: " + B + " etapa(s) com subetapas duram o vão das subetapas." : "") + s + E, "ok");
}
this.render();
},
_cronoEstado: function (c, d) {
var e = this.orcAtual; if (!e) return;
this[c] = (this[c] && typeof this[c] === "object") ? this[c] : {};
this[c][e.id] = d;
this.render();
},
_cronoAbrirEtapa: function (c, d) {
var e = this.orcAtual; if (!e || !c) return;
this._cronoAbertas = (this._cronoAbertas && typeof this._cronoAbertas === "object") ? this._cronoAbertas : {};
var f = this._cronoAbertas[e.id] = this._cronoAbertas[e.id] || {};
if (c === "*") {
if (d === "1") this._cronoAbertas[e.id] = {};
else (e.etapas || []).forEach(function (g) { f[g.id] = false; });
} else if (f[c] === false) delete f[c];
else f[c] = false;
this.render();
},
_cronoHistEstado: function (c, d, e) {
var f = e || (this.orcAtual && this.orcAtual.id); if (!f) return null;
this._cronoHist = (this._cronoHist && typeof this._cronoHist === "object") ? this._cronoHist : {};
var g = this._cronoHist[f];
if (!g || typeof g !== "object" || Array.isArray(g)) g = this._cronoHist[f] = { aberto: false, periodo: "semana", teto: "", carregando: false, fora: false, lob: null };
if (c) { for (var h in c) if (Object.prototype.hasOwnProperty.call(c, h)) g[h] = c[h]; }
if (!d && this.orcAtual && this.orcAtual.id === f) this.render();
return g;
},
_cronoHistAbrir: function (c) {
if (!c) { this._cronoHistEstado({ aberto: false }); return; }
var d = (typeof Analitico !== "undefined") && Analitico.carregado;
this._cronoHistEstado({ aberto: true, carregando: !d });
if (!d) this._cronoHistBase();
},
_cronoHistBase: function () {
var c = this, d = this.orcAtual; if (!d) return;
var e = d.id;
if (typeof Analitico === "undefined") {
this._cronoHistEstado({ carregando: false }, false, e);
UI.toast("Base analítica indisponível nesta instalação.", "erro");
return;
}
if (Analitico.carregado) { this._cronoHistEstado({ aberto: true, carregando: false }, false, e); return; }
var f = String((typeof Sinapi !== "undefined" && Sinapi.uf) || "").toUpperCase();
var g = this._prepararAnalitico();
if (!g.local && !g.live) {
this._cronoHistEstado({ carregando: false }, false, e);
UI.toast("Sem UF ativa. Escolha um estado em Tabelas de Preço e volte ao cronograma.", "erro");
return;
}
if (Analitico.reset && Analitico.uf && f && Analitico.uf !== f) Analitico.reset();
this._cronoHistEstado({ aberto: true, carregando: true }, true, e);
var h = function () {
c._cronoHistEstado({ carregando: false }, true, e);
if (c.orcAtual && c.orcAtual.id === e) c.renderFundo();
};
Analitico.carregarArquivo(g.alts).then(h).catch(function (i) {
h();
if (i && i.message === "cancelado") return;
UI.toast("Não consegui carregar a base analítica de " + (f || "") + ". Confira a internet ou baixe a base do estado em Tabelas de Preço.", "erro");
});
},
_cronoSaudeEstado: function (c, d, e) {
var f = e || (this.orcAtual && this.orcAtual.id); if (!f) return null;
this._cronoSaude = (this._cronoSaude && typeof this._cronoSaude === "object") ? this._cronoSaude : {};
var g = this._cronoSaude[f];
if (!g || typeof g !== "object" || Array.isArray(g)) g = this._cronoSaude[f] = { aberto: false, fundo: false, calculando: false };
if (c) { for (var h in c) if (Object.prototype.hasOwnProperty.call(c, h)) g[h] = c[h]; }
if (!d && this.orcAtual && this.orcAtual.id === f) this.render();
return g;
},
cronoSaudeFundo: function (c) {
var d = this, e = this.orcAtual; if (!e) return;
var f = e.id;
if (!c) { this._cronoSaudeEstado({ fundo: false, calculando: false, aberto: true }); return; }
this._cronoSaudeEstado({ calculando: true, aberto: true });
setTimeout(function () {
if (!d.orcAtual || d.orcAtual.id !== f) { d._cronoSaudeEstado({ calculando: false }, true, f); return; }
d._cronoSaudeEstado({ fundo: true, calculando: false, aberto: true });
}, 30);
},
cronoIrAoNo: function (c, d) {
var e = this, f = this.orcAtual; if (!f || !c) return;
if (d) {
this._cronoAbertas = (this._cronoAbertas && typeof this._cronoAbertas === "object") ? this._cronoAbertas : {};
var g = this._cronoAbertas[f.id] = this._cronoAbertas[f.id] || {};
if (g[d] === false) delete g[d];
}
this._cronoSub = (this._cronoSub && typeof this._cronoSub === "object") ? this._cronoSub : {};
this._cronoSub[f.id] = "cronograma";
this.render();
setTimeout(function () {
var h = e._gx; if (!h || typeof GanttUI === "undefined") return;
var i = e._gxPro(); if (!i || !i.e) return;
var j = -1, k;
for (k = 0; k < i.ids.length; k++) if (String(i.ids[k]) === String(c)) { j = k; break; }
if (j < 0) {
var l = h.ctx && h.ctx.manter;
if (l && !l[String(c)]) {
var m = "";
(h.ctx.r.atividades || []).forEach(function (r) { if (String(r.id) === String(c)) m = r.numero; });
(h.ctx.r.etapas || []).forEach(function (r, s) { if (String(r.id) === String(c)) m = String(s + 1); });
UI.modal("Linha fora do filtro", '<p style="font-size:13px">' + Util.esc((m ? m + " está" : "Esta linha está") + " fora do filtro desta janela.") + '</p>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Limpar filtro e ir", classe: "primary", onClick: function () {
var r = h.ctx.chave;
if (r && e._cronoFiltro) e._cronoFiltro[r] = { periodo: "tudo", categorias: [], fixos: {} };
if (r && e._cronoBusca && e._cronoBusca[r]) e._cronoBusca[r].soAchados = false;
UI.fecharModal(); e.cronoIrAoNo(c, d);
} }
]);
return;
}
UI.toast("Este item não está desenhado no detalhe que está na tela — troque o detalhe (Etapa · Subetapa · Serviço) para vê-lo no Gantt.", "");
return;
}
var n = i.L[j], o = n && (n.no || n.et);
h.z.sel = j;
if (o && o.inicio != null) {
var p = GanttUI.centralizarDia(i.e, Math.max(0, Math.round(o.inicio)));
if (p && p.scrollLeft != null) { h.z.scrollLeft = p.scrollLeft; h.plot.scrollLeft = p.scrollLeft; }
}
var q = Math.max(0, j * CronoExecUI.GX_ROWH - (h.plot.clientHeight || 120) / 2);
h.plot.scrollTop = q; h.nomes.scrollTop = q;
h.z.scrollTop = q;
e._gxPintar(true);
h.regua.scrollLeft = h.plot.scrollLeft;
if (e._cronoLinhaNaJanela) e._cronoLinhaNaJanela(h, j);
}, 20);
},
cronoSeqAbrir: function () {
var c = this, d = this._cronoOrcDoc(); if (!d) return;
if (typeof CronoSeq === "undefined" || !CronoSeq.sugerir) {
UI.toast("O motor da sequência construtiva (js/cronoseq.js) não está carregado nesta instalação. Atualize o OrçaPRO.", "erro"); return;
}
if (typeof IAEdit === "undefined") { UI.toast("O motor que aplica as mudanças (js/iaedit.js) não está carregado. Atualize o OrçaPRO.", "erro"); return; }
var e = null, f = null;
try { e = CronoExecUI.preparar(d, { tok: this._rtok }); } catch (h) { e = null; }
try { f = CronoSeq.sugerir(d, e ? e.r : null, {}); } catch (h) { f = { ok: false, erro: "não consegui montar as sugestões: " + String((h && h.message) || h) }; }
if (!f || f.ok !== true) { UI.toast(String((f && f.erro) || "Não consegui montar as sugestões de sequência."), "erro"); return; }
var g = {};
Util.arr(f.ligacoes).forEach(function (h, i) {
g[i] = !(h.sozinha && h.sozinha.fechaLaco === true);
});
this._seq = { orcId: d.id, sug: f, marc: g };
this._cronoSeqModal();
},
_cronoSeqModal: function () {
var c = this, d = this._seq; if (!d) return;
var e = [{ texto: "Cancelar", classe: "ghost", onClick: function () { c._seq = null; UI.fecharModal(); } }];
if (Util.arr(d.sug.ligacoes).length) e.push({ texto: "Aplicar as marcadas", classe: "primary", onClick: function () { c.cronoSeqAplicar(); } });
UI.modal("Sequência de obra — heurística, confira antes de aplicar", CronoExecUI.seqHtml(d.sug, d.marc), e);
},
_cronoSeqAlternar: function (c, d) {
var e = this._seq; if (!e) return;
var f = Util.arr(e.sug.ligacoes), g = Number(c);
if (!f[g]) return;
e.marc[g] = !!d;
var h = 0, i = true;
if (d) {
while (i && h++ < 60) {
i = false;
f.forEach(function (j, k) {
if (!e.marc[k]) return;
Util.arr(j.dependeDe).forEach(function (l) { if (!e.marc[l]) { e.marc[l] = true; i = true; } });
});
}
} else {
while (i && h++ < 60) {
i = false;
f.forEach(function (j, k) {
if (!e.marc[k]) return;
Util.arr(j.dependeDe).forEach(function (l) { if (!e.marc[l]) { e.marc[k] = false; i = true; } });
});
}
}
this._cronoSeqModal();
},
cronoSeqAplicar: function () {
var c = this, d = this._seq, e = this.orcAtual;
if (!d || !e || e.id !== d.orcId) { UI.fecharModal(); this._seq = null; UI.toast("O orçamento mudou — nada foi aplicado.", "erro"); return; }
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var f = Util.arr(d.sug.ligacoes), g = [], h = {}, i = 0, j;
for (j = 0; j < f.length; j++) {
if (!d.marc[j]) continue;
h[j] = i; i++;
var k = JSON.parse(JSON.stringify(f[j].op));
var l = [];
Util.arr(f[j].dependeDe).forEach(function (m) { if (h[m] != null) l.push(h[m]); });
if (l.length) k.dependeDe = l;
g.push(k);
}
if (!g.length) { UI.toast("Nenhuma ligação marcada — marque as que quer aplicar.", "erro"); return; }
UI.fecharModal();
this._seq = null;
this._cronoOpsNoDiff(g, "Sequência de obra (CronoSeq): " + g.length + " ligação(ões) marcadas por você");
},
cronoReplanAbrir: function () {
var c = this, d = this._cronoOrcDoc(); if (!d) return;
if (typeof CronoIA === "undefined" || !CronoIA.replanejar) {
UI.toast("O motor de replanejamento (js/cronoia.js) não está carregado nesta instalação. Atualize o OrçaPRO.", "erro"); return;
}
UI.modal("Replanejar depois de um atraso",
'<p style="font-size:13px">Quantos <b>dias úteis</b> a obra atrasou? O motor vai rodar o cronograma inteiro com e sem cada opção de recuperação — só entra na lista o que ele <b>mediu</b>.</p>' +
'<div class="field"><label for="rp-dias">Atraso (dias úteis)</label><input id="rp-dias" type="text" inputmode="numeric" value="10" style="max-width:120px"></div>' +
'<p class="muted" style="font-size:12px;margin:8px 0 0">Nada é gravado agora: as opções que você marcar passam pelo mesmo conferir-antes-de-aplicar das edições com IA, com desfazer.</p>',
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Medir as opções", classe: "primary", onClick: function () { c._cronoReplanMedir(); } }]);
},
_cronoReplanMedir: function () {
var c = this, d = this._cronoOrcDoc(); if (!d) return;
var e = UI.el("rp-dias"), f = Math.round(Util.num(e ? e.value : ""));
if (!isFinite(f) || f <= 0) { UI.toast("Informe quantos dias úteis a obra atrasou (um número maior que zero).", "erro"); return; }
UI.fecharModal();
var g = null, h = null;
try { g = this._cronoDadosDaAba(d); } catch (k) { g = null; }
var i = null, j = Util.arr(g && g.pr && g.pr.painel && g.pr.painel.nos);
if (j.length) {
i = {};
j.forEach(function (k) { if (k && k.id && k.realPct != null) i[k.id] = Number(k.realPct); });
}
try { h = CronoIA.replanejar(d, { dias: f }, { r: g ? g.r : null, realizado: i }); }
catch (k) { h = { ok: false, erro: "não consegui medir as opções: " + String((k && k.message) || k) }; }
if (!h || h.ok !== true) { UI.toast(String((h && h.erro) || "Não consegui medir as opções de recuperação."), "erro"); return; }
this._rp = { orcId: d.id, rep: h, marc: {} };
this._cronoReplanModal();
},
_cronoReplanModal: function () {
var c = this, d = this._rp; if (!d) return;
var e = [{ texto: "Fechar", classe: "ghost", onClick: function () { c._rp = null; UI.fecharModal(); } }];
if (Util.arr(d.rep.opcoes).length) e.push({ texto: "Aplicar as marcadas", classe: "primary", onClick: function () { c.cronoReplanAplicar(); } });
UI.modal("Recuperar " + Util.arr(d.rep.opcoes).length + " opção(ões) medida(s)", CronoExecUI.replanHtml(d.rep), e);
Util.arr(d.rep.opcoes).forEach(function (f, g) {
var h = document.querySelector('[data-rp-idx="' + g + '"]');
if (h) h.checked = d.marc[g] === true;
});
},
cronoReplanAplicar: function () {
var c = this._rp, d = this.orcAtual;
if (!c || !d || d.id !== c.orcId) { UI.fecharModal(); this._rp = null; UI.toast("O orçamento mudou — nada foi aplicado.", "erro"); return; }
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var e = [];
Util.arr(c.rep.opcoes).forEach(function (f, g) { if (c.marc[g] && f.op) e.push(JSON.parse(JSON.stringify(f.op))); });
if (!e.length) { UI.toast("Nenhuma opção marcada — marque as que quer aplicar.", "erro"); return; }
UI.fecharModal();
this._rp = null;
this._cronoOpsNoDiff(e, "Replanejamento depois de atraso (CronoIA): " + e.length + " opção(ões) marcadas por você");
},
_cronoOpsNoDiff: function (c, d) {
var e = this.orcAtual; if (!e || !c || !c.length) return;
if (typeof IAEdit === "undefined") { UI.toast("O motor que aplica as mudanças (js/iaedit.js) não está carregado.", "erro"); return; }
var f = this._iaPreparar(e, { alvo: "cronograma", pedido: d });
if (!f.ok) { UI.toast(f.erro, "erro"); return; }
var g = { orcId: e.id, alvo: "cronograma", pedido: d, fase: "diff", carimbo: f.carimbo,
pronto: "", recado: "", memoria: false, etapasIdx: {} };
var h = this._iaValidar(g, e, c);
if (h.erro) { UI.toast(h.erro, "erro"); return; }
g.dec = { tipo: "diff", ops: c, descartadas: [], perguntas: [], premissas: [] };
g.ops = c; g.res = h.res; g.efOpts = h.efOpts;
var i = [];
h.res.aceitas.forEach(function (l) { if (l.marcadaPorPadrao) i.push(l.idx); });
var j = IAEdit.fechoDesmarcar(h.res.aceitas, i);
g.marcados = {};
j.marcados.forEach(function (l) { g.marcados[l] = true; });
g.efeito = this._iaEfeitoAgora(g, e);
this._iaEd = g;
if (!h.res.aceitas.length) {
var k = Util.arr(h.res.recusadas).slice(0, 3).map(function (l) { return l.motivo; }).join(" · ");
this._iaEd = null;
UI.toast("Nenhuma das " + c.length + " mudanças passou na conferência — nada foi aplicado. " + (k || "O motor não disse por quê."), "erro");
return;
}
this._iaModalDiff(g);
},
cronoDocsAbrir: function () {
var c = this, d = this._cronoOrcDoc(); if (!d) return;
if (typeof CronoDocs === "undefined" || typeof CronoPDF === "undefined" || !CronoPDF.gerarDocumento) {
UI.toast("Os motores dos documentos do cronograma (js/cronodocs.js, js/cronopdf.js) não estão carregados nesta instalação. Atualize o OrçaPRO.", "erro"); return;
}
var e = this._cronoDadosDaAba(d);
UI.modal("Documentos do cronograma", CronoExecUI.docsHtml(e),
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
},
_cronoDadosDaAba: function (c) {
var d = null;
try { d = CronoExecUI.preparar(c, { tok: this._rtok }); } catch (f) { d = { r: null }; }
d.orc = c;
try { d.obra = (typeof UI !== "undefined" && UI._cronoObraInfo) ? UI._cronoObraInfo(c) : { obras: [] }; } catch (f) { d.obra = { obras: [] }; }
try { d.obra.alvo = CronoExecUI.decidirAlvo ? CronoExecUI.decidirAlvo({ info: d.obra, travado: false }) : null; } catch (f) { d.obra.alvo = null; }
var e = d.obra && d.obra.alvo;
if (e && e.obra && e.nivel === 0) {
try { d.pr = this._cronoPainelDados(e.obra, c, { comGantt: true }); } catch (f) { d.pr = null; }
}
return d;
},
cronoDocGerar: function (c) {
var d = this._cronoOrcDoc(); if (!d || !c) return;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (typeof CronoDocs === "undefined" || typeof CronoPDF === "undefined") { UI.toast("Motores dos documentos indisponíveis.", "erro"); return; }
var e = document.querySelector('[data-dx-papel="' + c + '"]');
var f = (e && e.value) || null;
var g = document.querySelector('[data-dx-publico="' + c + '"]');
var h = (g && g.value) || null;
if (!h) CronoExecUI.DOCS.forEach(function (t) { if (t.id === c) h = t.publico; });
var i = this._cronoDadosDaAba(d), j = null, k = null;
var l = (i.obra && i.obra.alvo && i.obra.alvo.obra) || null;
var m = (i.pr && i.pr.painel) || null;
var n = new Date();
try {
if (c === "fisico-financeiro") {
var o = null;
try { o = Orcamento.valoresEAP(d); } catch (t) { o = null; }
k = CronoDocs.fisicoFinanceiro(d, i.r, { valores: o, publico: h,
opcionaisIncluidos: this._cronoOpcionaisIncluidos(d) });
} else if (c === "relatorio-mensal") {
j = this._cronoDocDados(i, l, m, n, h);
j.mes = this._cronoMesDoRelatorio(j, n);
k = CronoDocs.relatorioMensal(j);
} else if (c === "lookahead") {
j = this._cronoDocDados(i, l, m, n, h);
j.plano = this._cronoLastPlannerPlano(l);
k = CronoDocs.lookahead(j, 3);
} else if (c === "resumo-executivo") {
j = this._cronoDocDados(i, l, m, n, h);
k = CronoDocs.resumoExecutivo(j);
} else if (c === "comparativo-bases") {
if (!l) { UI.toast("O comparativo de linhas de base é de uma OBRA: vincule o orçamento a uma obra antes de gerar.", "erro"); return; }
UI.fecharModal();
this.cronoCompImprimir(l.id, { publico: h, papel: f });
return;
} else { UI.toast("Documento desconhecido: " + c, "erro"); return; }
} catch (t) {
UI.toast("Não consegui montar o documento: " + String((t && t.message) || t) + ". Nada foi impresso.", "erro"); return;
}
if (!k || k.ok !== true) {
UI.toast(String((k && k.erro) || "O motor recusou o documento e não disse por quê."), "erro"); return;
}
var p = l ? String(l.nome || "") : String(d.cliente || d.numero || "");
var q;
try {
q = CronoPDF.gerarDocumento(c, k, { papel: f, obra: p });
} catch (t) { UI.toast("Não consegui desenhar o documento: " + String((t && t.message) || t), "erro"); return; }
UI.fecharModal();
var r = null;
CronoExecUI.DOCS.forEach(function (t) { if (t.id === c) r = t.nome; });
this._abrirPrint((r || "Documento") + (p ? " — " + p : ""), q, "relatorio");
var s = Util.arr(k.foraDaConta);
if (s.length) {
UI.toast(s.length + " informação(ões) não entraram neste documento: " +
s.slice(0, 2).map(function (t) { return String((t && t.msg) || t); }).join(" · ") +
(s.length > 2 ? " (e mais " + (s.length - 2) + ")" : ""), "");
}
},
_cronoOpcionaisIncluidos: function (c) {
var d = [];
Util.arr(c && c.etapas).forEach(function (e) { if (e && e.opcional && e.incluirNoTotal !== false) d.push(e.id); });
return d;
},
_cronoDocDados: function (c, d, e, f, g) {
var h = Auth.empresaId();
function i(k) { try { return Store.listar(h, k) || []; } catch (l) { return []; } }
var j = d ? d.id : null;
return { obra: d, orc: c.orc, r: c.r, painel: e, hoje: f,
rdos: i("rdo").filter(function (k) { return k && String(k.obraId) === String(j); }),
medicoes: i("medicoes").filter(function (k) { return k && String(k.obraId) === String(j); }),
contrato: null, equipe: null, numero: null,
empresa: (typeof Empresa !== "undefined" && Empresa.dados) ? Empresa.dados() : null,
fotos: [], fotoIds: [], consideracoes: "", publico: g || "cliente" };
},
_cronoMesDoRelatorio: function (c, d) {
var e = "";
Util.arr(c.rdos).forEach(function (f) {
var g = String((f && (f.data || f.dataISO)) || "").slice(0, 7);
if (/^\d{4}-\d{2}$/.test(g) && g > e) e = g;
});
if (e) return e;
return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2);
},
_cronoLastPlannerPlano: function (c) {
if (!c) return { tarefas: [] };
var d = [];
try {
d = Util.arr(Store.listar(Auth.empresaId(), "lp_tarefas")).filter(function (e) {
return e && String(e.obraId) === String(c.id);
});
} catch (e) { d = []; }
return { obraId: c.id, tarefas: d };
},
cronoMppStatus: function (c) {
var d = this;
this._cronoMpp = { carregando: true };
if (c) this.render();
fetch("/__mpp/status", { method: "GET" }).then(function (e) {
return e.json().then(function (f) { return { s: e.status, j: f }; }, function () { return { s: e.status, j: null }; });
}).then(function (e) {
if (!e.j || typeof e.j !== "object") {
d._cronoMpp = { erro: "o servidor local respondeu " + e.s + " sem conteúdo — não dá para saber se este computador gera .mpp." };
} else d._cronoMpp = e.j;
d.renderFundo();
}).catch(function (e) {
d._cronoMpp = { erro: "não consegui falar com o servidor local do OrçaPRO (" + String((e && e.message) || e) + "). O arquivo XML ao lado continua funcionando." };
d.renderFundo();
});
},
cronoMppGerar: function () {
var c = this, d = this._cronoOrcDoc(); if (!d) return;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (typeof MSProject === "undefined") { UI.toast("Módulo do MS Project indisponível.", "erro"); return; }
var e = this._cronoMSPXml(d);
if (!e.xml) { UI.toast(e.erro || "Nada a exportar: o cronograma está vazio.", "erro"); return; }
UI.modal("Gerando o .mpp com o MS Project deste computador",
'<p style="font-size:13px">O OrçaPRO está abrindo o <b>MS Project</b> em segundo plano, montando o arquivo e <b>reabrindo o arquivo gerado para conferir</b> o que entrou nele. ' +
'Isso leva cerca de <b>20 segundos</b>.</p>' +
'<p style="font-size:13px;margin:0"><b>Não abra o MS Project</b> enquanto isso — a ponte precisa da automação livre. Nada do seu orçamento é alterado.</p>',
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
fetch("/__mpp/gerar", { method: "POST", headers: { "Content-Type": "application/xml;charset=utf-8" }, body: e.xml })
.then(function (f) {
if (f.status !== 200) {
return f.json().then(function (k) { throw { recado: (k && k.erro) || ("o servidor local respondeu " + f.status), detalhe: (k && k.detalhe) || "" }; },
function () { throw { recado: "o servidor local respondeu " + f.status + " e não disse por quê", detalhe: "" }; });
}
var g = f.headers.get("X-Mpp-Tarefas");
var h = null, i = null;
try { h = JSON.parse(decodeURIComponent(f.headers.get("X-Mpp-Conferido") || "%7B%7D")); } catch (k) { h = null; }
try { i = JSON.parse(decodeURIComponent(f.headers.get("X-Mpp-Faltou") || "%5B%5D")); } catch (k) { i = null; }
var j = c._cronoNomeDoCD(f.headers.get("Content-Disposition")) || (MSProject.nomeArquivo(d) || "Cronograma").replace(/\.xml$/i, "") + ".mpp";
return f.blob().then(function (k) { return { blob: k, nome: j, tarefas: g, conf: h, faltou: i }; });
})
.then(function (f) {
Util.baixar(f.nome, f.blob, "application/vnd.ms-project");
UI.modal("Arquivo .mpp gerado — " + f.nome,
'<p style="font-size:13px;margin:0 0 8px">O arquivo foi salvo em <b>Downloads</b> e abre com duplo clique no MS Project.</p>' +
CronoExecUI.mppConferidoHtml(f.tarefas, f.conf, f.faltou) +
CronoExecUI.mspRelatoHtml(e.relato),
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
})
.catch(function (f) {
var g = (f && f.recado) ? String(f.recado) : ("não consegui falar com o servidor local do OrçaPRO (" + String((f && f.message) || f) + ")");
UI.modal("Não consegui gerar o .mpp",
'<p style="font-size:13px">' + Util.esc(g) + '</p>' +
(f && f.detalhe ? '<p class="muted" style="font-size:12px">' + Util.esc(String(f.detalhe)) + '</p>' : '') +
'<p style="font-size:13px;margin:0">O caminho que <b>sempre</b> funciona é o botão <b>MS Project (XML)</b>: o Project, o ProjectLibre e o GanttProject abrem o XML direto ' +
'(Arquivo → Abrir → Procurar → tipo <b>Todos os arquivos</b>).</p>',
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
});
},
_cronoNomeDoCD: function (c) {
var d = String(c || ""), e = /filename\*=UTF-8''([^;]+)/i.exec(d);
if (e) { try { return decodeURIComponent(e[1]); } catch (f) { return null; } }
e = /filename="([^"]+)"/i.exec(d);
return e ? e[1] : null;
},
_cronoFFEstado: function (c, d) {
var e = this.orcAtual; if (!e) return;
this._cronoFF = (this._cronoFF && typeof this._cronoFF === "object") ? this._cronoFF : {};
var f = this._cronoFF[e.id] = this._cronoFF[e.id] || {};
if (c) f.camada = c;
if (d) f.modo = d;
this.render();
},
_cronoZoomEstado: function (c) {
this._cronoZoom = (this._cronoZoom && typeof this._cronoZoom === "object") ? this._cronoZoom : {};
var d = this._cronoZoom[c.id];
if (!d || typeof d !== "object" || Array.isArray(d)) d = this._cronoZoom[c.id] = { nivel: "auto", scrollLeft: 0, scrollTop: 0, sel: -1 };
return d;
},
_cronoGanttCtx: function () {
if (typeof CronoExecUI === "undefined" || typeof Cronograma === "undefined") return null;
var c = this.orcAtual; if (!c) return null;
var d = null;
try { d = this._cronoAlvo(); } catch (n) { d = null; }
var e = (d && d.tipo === "plano" && d.orc) ? d.orc : c;
var f = null;
try { f = CronoExecUI.preparar(e, { tok: this._rtok }); } catch (n) { f = null; }
if (!f || !f.r) return null;
var g = d && d.chave ? d.chave : null;
var h = CronoExecUI.estado(this, c, g);
var i = null;
if (h.uso && CronoExecUI.filtroDoRender) {
h.uso.restricoes = (d && d.cron && d.cron.restricoes && typeof d.cron.restricoes === "object") ? d.cron.restricoes : null;
try { i = CronoExecUI.filtroDoRender(this, f.r, h, null); } catch (n) { i = null; }
}
this._cronoUsoLigarGlobal();
var j = (d && d.cron && typeof d.cron === "object" && !Array.isArray(d.cron)) ? d.cron : null;
var k = (d && d.tipo === "plano") ? String((d.plano && d.plano.obraId) || (d.obra && d.obra.id) || "") : "";
var l = (k && this._cronoAvancoTela) ? this._cronoAvancoTela[k] : null;
var m = null;
try { m = (typeof this._cronoCamadasLer === "function") ? this._cronoCamadasLer() : null; } catch (n) { m = null; }
return { orc: c, orcD: e, r: f.r, det: CronoExecUI.detalheEfetivo(f.r, h.detalhe),
abertas: h.abertas, hoje: h.hoje, travado: !!(d && d.travado), chave: g,
manter: i ? i.manter : null, contexto: i ? i.contexto : null, fora: i ? i.fora : null,
cron: j, plano: !!(d && d.tipo === "plano"), camadas: m,
modoAv: (l && l.modo === "avancar") ? "avancar" : "planejar" };
},
_cronoGanttLigar: function () {
var c = this;
this._gx = null;
if (this._gxRO) { try { this._gxRO.disconnect(); } catch (l) {} }
if (document.body && document.body.classList) { document.body.classList.remove("gx-arrastando"); document.body.classList.remove("pn-redim"); }
if (typeof CronoExecUI === "undefined" || typeof GanttUI === "undefined") return;
var d = document.querySelector("#aba-conteudo [data-gx-wrap]");
if (!d) return;
var e = d.querySelector('[data-gx="plot"]'), f = d.querySelector('[data-gx="nomes"]'), g = d.querySelector('[data-gx="regua"]');
if (!e || !f || !g) return;
var h = this._cronoGanttCtx(); if (!h) return;
var i = this._cronoZoomEstado(h.orc);
var j = d.querySelector(".gx-corpo");
var k = this._gx = { wrap: d, plot: e, nomes: f, regua: g, corpo: j,
dica: d.querySelector(".gx-dica"), fant: d.querySelector(".gx-fantasma"),
ctx: h, z: i, pro: null, proCh: "", arrasto: null, pan: null, mouse: null, raf: 0, pintado: "",
caixa: j ? j.offsetHeight : 0,
hxWraps: this._cronoHxLista("[data-hx-wrap]"), hxPlots: this._cronoHxLista('[data-hx="plot"]'), hxPx: "" };
e.scrollLeft = i.scrollLeft || 0;
e.scrollTop = i.scrollTop || 0;
f.scrollTop = e.scrollTop; g.scrollLeft = e.scrollLeft;
this._gxRemedir("ligar");
e.scrollLeft = i.scrollLeft || 0; e.scrollTop = i.scrollTop || 0;
f.scrollTop = e.scrollTop; g.scrollLeft = e.scrollLeft;
this._cronoHxRolar();
e.addEventListener("scroll", function () {
var l = c._gx; if (!l) return;
l.nomes.scrollTop = l.plot.scrollTop;
l.regua.scrollLeft = l.plot.scrollLeft;
l.z.scrollLeft = l.plot.scrollLeft; l.z.scrollTop = l.plot.scrollTop;
c._cronoHxRolar();
c._gxAgendar();
});
e.addEventListener("wheel", function (l) {
var m = c._gx; if (!m) return;
if (l.ctrlKey || l.metaKey) {
l.preventDefault();
var n = m.plot.getBoundingClientRect();
c._gxZoom(l.deltaY < 0 ? 1 : -1, l.clientX - n.left);
return;
}
if (l.shiftKey) { l.preventDefault(); m.plot.scrollLeft += (l.deltaY || l.deltaX || 0); }
}, true);
e.addEventListener("mousedown", function (l) { c._gxDown(l); });
e.addEventListener("keydown", function (l) { c._gxTecla(l); });
if (!this._gxTeclaDoc) {
this._gxTeclaDoc = function (l) {
var m = c._gx;
if (!m || !m.plot) return;
var n = document.activeElement;
if (n && n !== document.body) return;
if (!(l.ctrlKey || l.metaKey) || l.altKey) return;
var o = String(l.key || "").toLowerCase();
if (o !== "z" && o !== "y" && o !== "f") return;
if (document.documentElement && document.documentElement.contains && !document.documentElement.contains(m.plot)) return;
c._gxTecla(l);
};
document.addEventListener("keydown", this._gxTeclaDoc, true);
}
e.addEventListener("touchstart", function (l) {
var m = (l.target && l.target.getAttribute) ? l.target.getAttribute("data-gx-drag") : null;
if (!m || !l.touches || l.touches.length !== 1) return;
c._gxDown(c._gxDoToque(l, l.touches[0]));
if (c._gx && c._gx.arrasto) l.preventDefault();
}, true);
e.addEventListener("touchmove", function (l) {
var m = c._gx;
if (!m || !m.arrasto || !l.touches || !l.touches.length) return;
l.preventDefault();
m.mouse = { x: l.touches[0].clientX, y: l.touches[0].clientY };
c._gxAgendarArrasto();
}, true);
e.addEventListener("touchend", function () { if (c._gx && c._gx.arrasto) c._gxUp(); }, true);
e.addEventListener("touchcancel", function () { if (c._gx && c._gx.arrasto) c._gxUp(); }, true);
this._gxLigarGlobal();
if (this._gxRO) { try { this._gxRO.observe(d); } catch (l) {} }
if (typeof GanttGradeUI !== "undefined" && GanttGradeUI && typeof GanttGradeUI.ligar === "function") GanttGradeUI.ligar(this, k);
if (typeof PaineisUI !== "undefined" && PaineisUI && typeof PaineisUI.ligarGantt === "function") PaineisUI.ligarGantt(this, k);
},
_cronoHxLista: function (c) {
var d = [];
try {
var e = document.querySelectorAll("#aba-conteudo " + c), f;
for (f = 0; f < e.length; f++) d.push(e[f]);
} catch (g) {}
return d;
},
_cronoHxRolar: function () {
var c = this._gx; if (!c || !c.hxPlots) return;
for (var d = 0; d < c.hxPlots.length; d++) c.hxPlots[d].scrollLeft = c.plot.scrollLeft;
},
_cronoHxPintar: function (c) {
var d = this._gx;
if (!d || !d.hxWraps || !d.hxWraps.length || !c || !c.e || typeof CronoExecUI === "undefined") return;
var e = CronoExecUI.ganttProColW ? CronoExecUI.ganttProColW(c) : c.labelW;
var f = c.e.pxDia + "|" + e + "|" + (c.hxAltura || "");
if (d.hxPx === f) return;
d.hxPx = f;
var g = Math.max(1, c.e.larguraConteudo);
for (var h = 0; h < d.hxWraps.length; h++) {
var i = d.hxWraps[h], j = i.getAttribute("data-hx-wrap");
var k = (j === "lob") ? CronoExecUI.lxUltimo() : CronoExecUI.hxUltimo();
if (!k) continue;
if (i.style && i.style.setProperty) i.style.setProperty("--gx-lw", e + "px");
var l = i.querySelector(".hx-eixo-in"), m = i.querySelector(".hx-plot-in");
try {
if (l) l.innerHTML = (j === "lob") ? CronoExecUI.lxEixo(k, c) : CronoExecUI.hxEixo(k, c);
if (m) { m.style.width = g + "px"; m.innerHTML = (j === "lob") ? CronoExecUI.lxPlot(k, c) : CronoExecUI.hxPlot(k, c); }
} catch (n) {}
}
this._cronoHxRolar();
},
_gxDoToque: function (c, d) {
return { button: 0, clientX: d.clientX, clientY: d.clientY, target: c.target, preventDefault: function () {} };
},
_gxDesligar: function () {
this._gx = null;
if (this._gxRO) { try { this._gxRO.disconnect(); } catch (c) {} }
},
_gxLigarGlobal: function () {
if (this._gxGlobal) return;
this._gxGlobal = true;
var c = this;
var d = function () {
var f = c._gx;
if (!f) return null;
var g = document.documentElement;
if (f.wrap && g && g.contains(f.wrap)) return f;
c._gx = null;
if (c._gxRO) { try { c._gxRO.disconnect(); } catch (h) {} }
return null;
};
document.addEventListener("mousemove", function (f) {
var g = c._gx; if (!g) return;
if (g.pan) {
g.plot.scrollLeft = g.pan.sl - (f.clientX - g.pan.x);
g.plot.scrollTop = g.pan.st - (f.clientY - g.pan.y);
return;
}
if (!g.arrasto) return;
g.mouse = { x: f.clientX, y: f.clientY };
c._gxAgendarArrasto();
});
document.addEventListener("mouseup", function () { c._gxUp(); });
if (a.addEventListener) {
var e = 0;
a.addEventListener("resize", function () {
if (!d()) return;
if (e) clearTimeout(e);
e = setTimeout(function () {
e = 0;
if (d()) c._gxRemedir("janela");
}, 120);
});
}
if (document.addEventListener) {
document.addEventListener("visibilitychange", function () {
if (document.visibilityState && document.visibilityState !== "visible") return;
if (d()) c._gxRemedir("visivel");
});
}
if (typeof ResizeObserver === "function" && !this._gxRO) {
try {
this._gxRO = new ResizeObserver(function () {
var f = d();
if (!f) { try { c._gxRO.disconnect(); } catch (h) {} return; }
if (e) return;
var g = f.wrap.clientWidth || 0;
if (f.medida && Math.abs(g - f.medida.w) < 1) return;
c._gxRemedir("ro");
});
} catch (f) { this._gxRO = null; }
}
},
_gxRemedir: function (c) {
var d = this._gx; if (!d) return false;
var e = c === "janela" || c === "visivel" || c === "ro";
var f = (typeof Paineis !== "undefined") ? Paineis : null;
var g = (this._janela && typeof this._janela === "object") ? this._janela : null;
var h = this._gxNLinhas();
if (g && f && d.corpo && d.corpo.style && typeof d.corpo.getBoundingClientRect === "function" && typeof CronoExecUI !== "undefined") {
var i = d.corpo.getBoundingClientRect().top;
for (var j = d.corpo.parentNode; j && j.nodeType === 1; j = j.parentNode) i += j.scrollTop || 0;
var k = f.alturaPreencher({ janelaAltura: a.innerHeight, topoCorpo: i,
legenda: CronoExecUI.GX_LEGENDA, linhas: h, rowH: CronoExecUI.GX_ROWH, barra: CronoExecUI.GX_BARRA });
if (k > 0 && d.corpo.style.height !== Math.round(k) + "px") d.corpo.style.height = Math.round(k) + "px";
}
var l = (!g && f && d.corpo && d.corpo.style && typeof CronoExecUI !== "undefined") ? this._gxOpcoes() : null;
if (l && l.modo === "tela" && l.alturaPref == null) {
var m = f.alturaPreencher({ janelaAltura: a.innerHeight, topoCorpo: CronoExecUI.GX_TELA_TOPO, legenda: CronoExecUI.GX_LEGENDA,
linhas: h, rowH: CronoExecUI.GX_ROWH, barra: CronoExecUI.GX_BARRA });
if (m > 0 && d.corpo.style.height !== Math.round(m) + "px") d.corpo.style.height = Math.round(m) + "px";
}
var n = { w: d.wrap ? (d.wrap.clientWidth || 0) : 0, h: d.corpo ? d.corpo.offsetHeight : d.caixa, j: (g || (l && l.modo === "tela")) ? (a.innerHeight || 0) : 0 };
if (e && d.medida && d.medida.w === n.w && d.medida.h === n.h && d.medida.j === n.j) return false;
d.medida = n;
d.caixa = d.corpo ? d.corpo.offsetHeight : d.caixa;
if (d.plot && d.nomes && d.regua) { d.nomes.scrollTop = d.plot.scrollTop; d.regua.scrollLeft = d.plot.scrollLeft; }
this._gxPintar(true);
return true;
},
_gxNLinhas: function () {
var c = this._gx; if (!c) return null;
if (c.pro && c.pro.L) return c.pro.L.length;
if (c.nLin !== undefined) return c.nLin;
c.nLin = null;
try {
var d = c.ctx;
if (d && d.r && typeof CronoExecUI !== "undefined" && CronoExecUI.linhas) {
var e = CronoExecUI.linhas(d.r, { detalhe: CronoExecUI.detalheEfetivo(d.r, d.det), abertas: d.abertas, manter: d.manter || null });
if (e && typeof e.length === "number") c.nLin = e.length;
}
} catch (f) { c.nLin = null; }
return c.nLin;
},
_gxPaineis: function () {
var c = (typeof Paineis !== "undefined") ? Paineis : null;
if (!c) return {};
var d = null, e = "";
try { d = (typeof Auth !== "undefined" && Auth.usuario) ? Auth.usuario() : null; e = (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : ""; } catch (h) { d = null; }
var f = c.hashUsuario(e, d ? d.email : "");
if (this._paineisHash !== f || !this._paineis || typeof this._paineis !== "object") {
var g = null;
try { g = a.localStorage; } catch (h) { g = null; }
this._paineis = c.ler(g, f);
this._paineisHash = f;
}
return this._paineis;
},
_gxOpcoes: function () {
if (typeof Paineis === "undefined" || !Paineis || typeof Paineis.opcoesGantt !== "function") return null;
return Paineis.opcoesGantt(this._gxPaineis(), {
alcas: typeof PaineisUI !== "undefined", grade: typeof GanttGradeUI !== "undefined",
janela: (this._janela && typeof this._janela === "object") ? this._janela : null,
tela: !(this._janela && typeof this._janela === "object") && this.tela === "editor" && this.aba === "cronograma",
janelaAltura: a.innerHeight, janelaLargura: a.innerWidth
});
},
_gxPro: function (c) {
var d = this._gx; if (!d) return null;
c = c || {};
var e = c.scrollLeft != null ? c.scrollLeft : d.plot.scrollLeft;
var f = c.scrollTop != null ? c.scrollTop : d.plot.scrollTop;
var g = (this._cronoPilha && d.ctx.chave) ? this._cronoPilha[d.ctx.chave] : null;
var h = (g && g.cursor > 0 && typeof CronoPilha !== "undefined") ? CronoPilha.rotulo(g, "desfazer") : "";
var i = this._cronoBuscaViva(d), j = 0, k = null, l = null, m = this._cronoBuscaNav(d, i);
if (i && i.total) {
var n = this._cronoBusca[d.ctx.chave];
k = {};
for (var o = 0; o < i.ids.length; o++) k[i.ids[o]] = true;
if (m.ids.length) { j = Math.min(n ? n.idx : 0, m.ids.length - 1); l = m.ids[j]; }
}
var p = d.plot.clientWidth || CronoExecUI.GX_LABELW * 2, q = d.plot.clientHeight || d.caixa;
var r = this._gxOpcoes() || {}, s = d.wrap.clientWidth || 0;
var t = d.ctx.camadas, u = t ? JSON.stringify(t) : "";
var v = [d.z.nivel, d.z.diasAjuste, e, f, p, q, d.z.sel, d.caixa, h, s, r.labelPref, r.colunas, r.hxAltura, i ? i.texto + "#" + j + "#" + i.total + "#" + m.ids.length : "", u, d.ctx.modoAv].join("|");
if (d.pro && d.proCh === v) return d.pro;
d.proCh = v;
var w = CronoExecUI;
d.pro = CronoExecUI.ganttProEstado(d.ctx.r, {
intercalar: w.intercalarExtras ? w.intercalarExtras(d.ctx.r) : null,
barraDe: w.barraDoPlanejador ? w.barraDoPlanejador(d.ctx.r, t) : null,
camadas2A: w.camadaDoPlanejador ? w.camadaDoPlanejador(d.ctx.r, t, { cron: d.ctx.cron }) : null,
eloRotulos: t == null ? true : w.camadasNorm(t).rotulos,
modoAv: d.ctx.modoAv, plano: !!d.ctx.plano, cron: d.ctx.cron,
detalhe: d.ctx.det, abertas: d.ctx.abertas, travado: d.ctx.travado, hoje: d.ctx.hoje,
nivel: d.z.nivel, diasAjuste: d.z.diasAjuste, scrollLeft: e, scrollTop: f, sel: d.z.sel, desfazer: h,
largura: p, altura: q, alturaCaixa: d.caixa,
larguraWidget: s,
labelPref: r.labelPref, colunas: r.colunas === true, hxAltura: r.hxAltura,
alcas: r.alcas === true, alcaNomes: r.alcaNomes, janelaAltura: r.janelaAltura, modo: r.modo,
manter: d.ctx.manter || null, contexto: d.ctx.contexto || null, fora: d.ctx.fora || null, realce: k, atual: l
});
return d.pro;
},
_gxAgendar: function () {
var c = this, d = this._gx; if (!d || d.raf) return;
var e = (typeof requestAnimationFrame === "function") ? requestAnimationFrame : function (f) { return setTimeout(f, 16); };
d.raf = e(function () { d.raf = 0; c._gxPintar(false); });
},
_gxAgendarArrasto: function () {
var c = this, d = this._gx; if (!d || d.rafA) return;
var e = (typeof requestAnimationFrame === "function") ? requestAnimationFrame : function (f) { return setTimeout(f, 16); };
d.rafA = e(function () { d.rafA = 0; c._gxArrastoQuadro(); });
},
_selCanal: function () {
if (this._selBC !== undefined) return this._selBC;
var c = this;
this._selBC = null;
try {
if (typeof BroadcastChannel === "function") {
this._selBC = new BroadcastChannel("orcapro-sel");
this._selBC.onmessage = function (d) { try { c._selRecebida(d && d.data); } catch (e) {} };
}
} catch (d) { this._selBC = null; }
return this._selBC;
},
_selPublicar: function () {
var c = this._gx, d = this.orcAtual;
if (!c || !d || this._selAplicando) return;
var e = this._gxPro(); if (!e || !e.ids) return;
var f = (c.z.sel >= 0 && c.z.sel < e.ids.length) ? String(e.ids[c.z.sel]) : "";
if (f === (c.selPub || "")) return;
c.selPub = f;
if (!f) return;
var g = this._selCanal();
if (g) { try { g.postMessage({ orcId: d.id, id: f, eid: Auth.empresaId() }); } catch (h) {} }
},
_selRecebida: function (c) {
var d = this.orcAtual, e = this._gx;
if (!c || !d || !e || c.orcId !== d.id || c.eid !== Auth.empresaId()) return;
var f = this._gxPro(); if (!f || !f.e || !f.ids) return;
var g = -1, h;
for (h = 0; h < f.ids.length; h++) if (String(f.ids[h]) === String(c.id)) { g = h; break; }
if (g < 0 || e.z.sel === g) return;
e.selPub = String(c.id);
e.z.sel = g;
var i = CronoExecUI.GX_ROWH, j = e.plot.clientHeight || 120;
if (g * i < e.plot.scrollTop || (g + 1) * i > e.plot.scrollTop + j) {
var k = Math.max(0, g * i - j / 2);
e.plot.scrollTop = k; e.nomes.scrollTop = k; e.z.scrollTop = k;
}
var l = f.L[g], m = l && (l.no || l.et);
if (m && m.inicio != null && typeof GanttUI !== "undefined" && GanttUI.centralizarDia) {
var n = GanttUI.centralizarDia(f.e, Math.max(0, Math.round(m.inicio)));
var o = e.plot.scrollLeft, p = e.plot.clientWidth || 600, q = n && n.scrollLeft != null ? n.scrollLeft : null;
if (q != null && (q < o - p / 2 || q > o + p / 2)) { e.plot.scrollLeft = q; e.z.scrollLeft = q; e.regua.scrollLeft = q; }
}
this._selAplicando = true;
try { this._gxPintar(true); } finally { this._selAplicando = false; }
},
_gxPintar: function (c, d) {
var e = this._gx; if (!e) return;
var f = this;
if (!this._selAplicando) setTimeout(function () { try { f._selPublicar(); } catch (B) {} }, 0);
if (e.wrap.style && e.wrap.style.setProperty) {
var g = this._gxOpcoes() || {}, h = e.wrap.clientWidth || 0;
var i = CronoExecUI.colunasGrade
? CronoExecUI.colunasGrade(e.ctx.r, { modoAv: CronoExecUI.modoGrade(e.ctx.r, { plano: !!e.ctx.plano, modoAv: e.ctx.modoAv }), cron: e.ctx.cron })
: null;
var j = CronoExecUI.ganttProGradeW ? CronoExecUI.ganttProGradeW(g.colunas === true, h, i) : 0;
var k = CronoExecUI.ganttProLabelW(h, g.labelPref, j), l = k + j;
if (l !== e.labelW) { e.labelW = l; e.wrap.style.setProperty("--gx-lw", l + "px"); }
if (k !== e.nomeW) {
e.nomeW = k;
var m = e.wrap.querySelector ? e.wrap.querySelector('[data-pn-alca="gxNomes"]') : null;
if (m && m.style) m.style.left = k + "px";
}
}
var n = this._gxPro(d); if (!n || !n.e) return;
var o = e.wrap.querySelector('[data-gx="fixa"]');
if (o) {
var p = CronoExecUI.ganttProRotuloFixo(n);
if (o.textContent !== p) o.textContent = p;
o.hidden = !p;
}
this._cronoHxPintar(n);
var q = [n.e.nivel, n.e.pxDia, n.jan.primeiraLinha, n.jan.ultimaLinha, n.jan.primeiroDia, n.jan.ultimoDia, n.sel, n.desfazer].join("|");
if (!c && q === e.pintado) { this._gxGanchoPintar(e); return; }
e.pintado = q;
var r = CronoExecUI.ganttProPartes(e.ctx.r, n, { abertas: e.ctx.abertas, hoje: e.ctx.hoje });
var s = e.plot.querySelector(".gx-plot-in"), t = e.nomes.querySelector(".gx-nomes-in"), u = e.regua.querySelector(".gx-regua-in");
if (u) { u.style.width = r.larguraConteudo + "px"; u.innerHTML = r.regua; }
if (t) { t.style.height = r.alturaConteudo + "px"; t.innerHTML = r.nomes; }
if (s) {
s.style.width = r.larguraConteudo + "px";
s.style.height = r.alturaConteudo + "px";
var v = s.querySelector('[data-gx="plot-svg"]');
if (v) v.outerHTML = r.plot;
else s.insertAdjacentHTML("afterbegin", r.plot);
}
var w = !!n.e.escalaMantida;
var x = (n.labelW < 200 ? "estreito" : "largo") + "|" + (n.desfazer ? "1" : "0") + "|" + (w ? "m" : "");
var y = e.wrap.querySelector(".gx-canto");
if (y && x !== e.cantoCh) { e.cantoCh = x; y.innerHTML = CronoExecUI.ganttProTopo(n); }
var z = e.wrap.querySelector("[data-crono-zoom]"), A = w ? "mantida" : n.e.nivel;
if (z && z.value !== A) z.value = A;
this._gxGanchoPintar(e);
},
_gxGanchoPintar: function (c) {
if (typeof GanttGradeUI !== "undefined" && GanttGradeUI && typeof GanttGradeUI.reposicionar === "function") GanttGradeUI.reposicionar(this, c);
},
_gxZoom: function (c, d) {
var e = this._gx; if (!e || typeof GanttUI === "undefined") return;
if (c === "mantida") return;
var f = this._gxPro(); if (!f || !f.e) return;
var g = GanttUI.zoom(f.e, c, d);
var h = e.z.diasAjuste != null, i = document.activeElement;
var j = !!(i && i.getAttribute && i.getAttribute("data-crono-zoom") != null);
e.z.diasAjuste = null;
if (!g.mudou) { if (h) this._gxPintar(true); if (g.motivo) UI.toast(this._gxMotivoHonesto(g.motivo, f), ""); return; }
e.z.nivel = g.nivel; e.z.scrollLeft = g.scrollLeft;
this._gxPintar(true, { scrollLeft: g.scrollLeft });
e.plot.scrollLeft = g.scrollLeft;
e.nomes.scrollTop = e.plot.scrollTop; e.regua.scrollLeft = e.plot.scrollLeft;
if (j && h) { var k = e.wrap.querySelector("[data-crono-zoom]"); if (k && k !== i && k.focus) { try { k.focus(); } catch (l) {} } }
},
_gxManterEscala: function () {
var c = this._gx, d = this.orcAtual;
if (!c || !c.z || !c.pro || !c.pro.e || !d || !c.ctx || !c.ctx.orc || c.ctx.orc.id !== d.id) return;
if ((c.z.nivel || "auto") !== "auto" || Number(c.z.diasAjuste) >= 1) return;
if (Number(c.pro.e.dias) >= 1) c.z.diasAjuste = Number(c.pro.e.dias);
},
_gxMotivoHonesto: function (c, d) {
var e = String(c || "");
if (!/cabe na (tela|largura da tela)/.test(e)) return e;
if (typeof CronoExecUI === "undefined" || !CronoExecUI.ganttProCabe || CronoExecUI.ganttProCabe(d)) return e;
var f = Math.round(d.e.largura / Math.max(0.0001, d.e.pxDia));
return e.replace(/\s*—\s*a obra inteira cabe na (tela|largura da tela)\.?/, ".") +
" Nesta largura a obra inteira ainda NÃO cabe: cabem " + Util.fmtNum(f, 0) + " dos " +
Util.fmtNum(d.e.dias, 0) + " dias úteis — role o painel do tempo para o lado.";
},
_gxDown: function (c) {
var d = this._gx; if (!d || c.button !== 0 || typeof GanttUI === "undefined") return;
var e = (c.target && c.target.getAttribute) ? c.target.getAttribute("data-gx-drag") : null;
if (!e) {
var f = (c.target && c.target.getAttribute) ? c.target.getAttribute("data-gx-id") : null;
if (f) {
var g = this._gxPro();
var h = g && g.perm ? g.perm[String(f)] : null;
var i = Date.now();
if (h && h.motivo && (this._gxAvisouId !== String(f) || i - (this._gxAvisouEm || 0) > 4000)) {
this._gxAvisouId = String(f); this._gxAvisouEm = i;
UI.toast(h.motivo, "");
}
}
d.pan = { x: c.clientX, y: c.clientY, sl: d.plot.scrollLeft, st: d.plot.scrollTop };
d.plot.classList.add("gx-pegando");
if (d.plot.focus) d.plot.focus();
c.preventDefault();
return;
}
var j = this._gxPro(); if (!j || !j.e) return;
var k = parseInt(c.target.getAttribute("data-gx-lin"), 10);
var l = j.L[k]; if (!l) return;
var m = l.no || l.et;
var n = d.plot.getBoundingClientRect();
var o = GanttUI.iniciarArrasto(m, e, GanttUI.xConteudo(j.e, c.clientX - n.left), j.ctx[String(m.id)] || {});
if (!o.valido) { UI.toast(o.motivo || "Esta barra não se arrasta.", ""); return; }
d.z.sel = k;
d.arrasto = { a: o, no: m, lin: k, res: null, x0: c.clientX, y0: c.clientY };
d.mouse = { x: c.clientX, y: c.clientY };
document.body.classList.add("gx-arrastando");
if (d.plot.focus) d.plot.focus();
c.preventDefault();
this._gxArrastoQuadro();
},
_gxArrastoQuadro: function () {
var c = this._gx; if (!c || !c.arrasto || !c.mouse || typeof GanttUI === "undefined") return;
var d = c.plot.getBoundingClientRect();
var e = c.mouse.x - d.left, f = c.mouse.y - d.top;
var g = 30;
if (e < g) c.plot.scrollLeft -= Math.min(40, (g - e) * 0.7);
else if (e > d.width - g) c.plot.scrollLeft += Math.min(40, (e - (d.width - g)) * 0.7);
if (f < g) c.plot.scrollTop -= Math.min(30, (g - f) * 0.5);
else if (f > d.height - g) c.plot.scrollTop += Math.min(30, (f - (d.height - g)) * 0.5);
var h = this._gxPro(); if (!h || !h.e) return;
var i = GanttUI.moverArrasto(h.e, GanttUI.xConteudo(h.e, e), GanttUI.yConteudo(h.e, f), c.arrasto.a);
c.arrasto.res = i;
this._gxFantasma(h, i);
this._gxDica(h, i);
},
_gxFantasma: function (c, d) {
var e = this._gx, f = c.e, g = e.fant; if (!g) return;
if (d.tipo === "ligar") {
if (!d.valido || d.linhaAlvo < 0) { g.hidden = true; return; }
g.hidden = false;
g.style.left = "0px"; g.style.top = (d.linhaAlvo * f.rowH) + "px";
g.style.width = f.larguraConteudo + "px"; g.style.height = f.rowH + "px";
g.style.borderColor = "#0d6ebd";
g.style.background = "rgba(13,110,189,.10)";
return;
}
g.hidden = false;
g.style.left = GanttUI.xDoDia(f, d.novoInicio) + "px";
g.style.top = (e.arrasto.lin * f.rowH + 3) + "px";
g.style.width = Math.max(3, (d.novoFim - d.novoInicio) * f.pxDia) + "px";
g.style.height = (f.rowH - 6) + "px";
g.style.borderColor = d.valido ? "#0f172a" : "#b91c1c";
g.style.background = d.valido ? "rgba(15,23,42,.10)" : "rgba(185,28,28,.12)";
},
_gxDica: function (c, d) {
var e = this._gx, f = e.dica; if (!f || !e.wrap) return;
var g = CronoExecUI.ganttProDica(d, e.arrasto.no);
if (!g) { f.hidden = true; return; }
var h = e.wrap.getBoundingClientRect();
f.hidden = false;
f.textContent = g;
f.style.background = d.valido ? "#0f172a" : "#7f1d1d";
var i = f.offsetWidth || 180, j = f.offsetHeight || 40;
var k = e.mouse.x - h.left + 16, l = e.mouse.y - h.top + 18;
if (k + i > h.width - 4) k = Math.max(2, e.mouse.x - h.left - i - 12);
var m = e.arrasto.lin;
if (d && d.linhaAlvo != null && d.linhaAlvo > m) m = d.linhaAlvo;
if (c.L && m + 1 < c.L.length) l = e.mouse.y - h.top - j - 10;
f.style.left = Math.max(2, k) + "px";
f.style.top = Math.max(-j - 4, l) + "px";
},
_gxUp: function () {
var c = this._gx; if (!c) return;
var d = (typeof GanttGradeUI !== "undefined" && GanttGradeUI.pendenteNoUp) ? GanttGradeUI : null;
if (c.pan) { c.pan = null; c.plot.classList.remove("gx-pegando"); if (d) d.pendenteNoUp(this, c); return; }
if (!c.arrasto) return;
var e = c.arrasto, f = c.mouse;
c.arrasto = null; c.mouse = null;
document.body.classList.remove("gx-arrastando");
if (c.fant) c.fant.hidden = true;
if (c.dica) c.dica.hidden = true;
var g = null, h = false;
try {
if (d && typeof UI !== "undefined" && UI.toastMarca) g = UI.toastMarca();
if (d && d.pendenteNoUp(this, c)) {
h = !!g;
if (h && UI.toastSoltar) UI.toastSoltar("crono");
c = this._gx; if (!c) return;
var i = (c.ctx && c.ctx.r && GanttUI.acharNo) ? GanttUI.acharNo(c.ctx.r, e.no.id) : null;
if (i) e.no = i;
}
this._gxUpSoltura(c, e, f);
} finally {
if (h && UI.toastJuntar) UI.toastJuntar(g, "crono", 420);
}
},
_gxUpSoltura: function (c, d, e) {
var f = !!(d.res && d.res.tipo !== "ligar" && d.res.mudou === false && d.no && typeof GanttGradeUI !== "undefined" && GanttGradeUI.abrir);
if (f) {
var g = Date.now(), h = c.ultUp, i = e ? e.x : 0, j = e ? e.y : 0;
if (h && h.id === d.no.id && g - h.t < (GanttGradeUI.DUPLO_MS || 500) && Math.abs(i - h.x) < 4 && Math.abs(j - h.y) < 4) {
c.ultUp = null;
this._gxPintar(true);
GanttGradeUI.abrir(this, c, d.no.id, "dur", { origem: "duplo" });
return;
}
c.ultUp = { id: d.no.id, t: g, x: i, y: j };
} else c.ultUp = null;
if (e && d.x0 != null && Math.abs(e.x - d.x0) < 3 && Math.abs(e.y - d.y0) < 3) {
this._gxPintar(true);
return;
}
this._gxSoltar(d);
},
_gxSoltar: function (c) {
var d = this._gx;
if (!d || !c || !c.res || typeof GanttUI === "undefined") { if (d) this._gxPintar(true); return; }
var e = c.res;
if (e.tipo !== "ligar" && e.mudou === false) { this._gxPintar(true); return; }
if (e.tipo === "ligar" && !e.valido) { UI.toast(e.motivo || "Solte a ligação em cima de outra barra.", ""); this._gxPintar(true); return; }
var f = null;
try { f = this._cronoAlvo(); } catch (i) { f = null; }
if (!f) { UI.toast("Não consegui identificar onde gravar esta edição — nada foi alterado.", "erro"); return; }
if (f.travado) {
UI.toast("Orçamento aprovado: esta é a data que foi ao cliente e ela não muda aqui. Crie uma revisão — ou, com a obra ligada, inicie o plano de execução dela.", "erro");
this._gxPintar(true); return;
}
var g = GanttUI.opsDoArrasto(d.ctx.r, c.no, e);
if (g.length && g[0] && g[0].alvo === "avanco" && typeof this._cronoGravarAvancoOps === "function") {
this._cronoGravarAvancoOps(f, g, GanttUI.resumoOps(g, c.no, d.ctx.r));
return;
}
if (!g.length) {
UI.toast(e.motivo || (e.tipo === "ligar" ? "Esta ligação não pode ser criada (elo repetido, de outra etapa, ou laço na rede)." : "Nada mudou nesta barra."), "");
this._gxPintar(true); return;
}
var h = "";
if (e.valido === false && e.motivo) h += " · " + e.motivo;
this._cronoGravarOps(f, g, c.no, d.ctx.r, { origem: "arrasto", sufixo: h, semMudanca: "Nada mudou nesta barra.", erroAplicar: "Não consegui aplicar o arrasto: " });
},
cronoArrastoDesfazer: function () {
var c = (typeof UI !== "undefined" && UI.toastMarca) ? UI.toastMarca() : null;
try { return this._cronoDesfazerCorpo(); }
finally { if (c && UI.toastJuntar) UI.toastJuntar(c, "crono", 420); }
},
_cronoDesfazerCorpo: function () { return this._cronoPilhaPasso("desfazer"); },
_cronoGravarOps: function (c, d, e, f, g) {
var h = (typeof UI !== "undefined" && UI.toastMarca) ? UI.toastMarca() : null;
try { return this._cronoGravarOpsCorpo(c, d, e, f, g); }
finally { if (h && UI.toastJuntar) UI.toastJuntar(h, "crono", 420); }
},
_cronoGravarOpsCorpo: function (c, d, e, f, g) {
g = g || {};
var h = g.origem === "arrasto", i = this._gx;
if (!c) { UI.toast("Não consegui identificar onde gravar esta edição — nada foi alterado.", "erro"); return { ok: false }; }
if (c.travado) { this._cronoTravado(c); return { ok: false }; }
if (typeof GanttUI === "undefined" || typeof Cronograma === "undefined") {
UI.toast("O motor do cronograma não carregou nesta tela — nada foi gravado. Recarregue a página (Ctrl+F5).", "erro");
return { ok: false };
}
var j = { dias: f ? f.totalDias : null, fim: f ? f.dataFim : null };
var k = GanttUI.aplicarOps(c.cron, d);
if (!k.mudou) {
UI.toast(k.erros.length ? ((g.erroAplicar || "Não consegui aplicar a alteração: ") + k.erros[0]) : (g.semMudanca || "Nada mudou no cronograma."), k.erros.length ? "erro" : "");
if (h && i) this._gxPintar(true);
return { ok: !k.erros.length, mudou: false };
}
if (!c.salvar({ cronoAntes: f, rotulo: g.rotulo, silencioso: true, resumo: GanttUI.resumoOps(d, e, f), origem: g.origem || "grade" })) {
this.render();
return { ok: false };
}
var l = null;
try { l = Cronograma.estimar(c.orc, null, { eap: true }); } catch (v) { l = null; }
var m = (c.cron && c.cron.cal && Array.isArray(c.cron.cal.lista)) ? c.cron.cal.lista : null;
var n = String(GanttUI.resumoOps(d, e, f, { rDepois: l, cal: m }) || "Cronograma atualizado").replace(/\.\s*$/, "") + (g.sufixo || "");
if (l && j.dias != null && l.totalDias !== j.dias) {
n += " · Prazo da obra: " + j.dias + " → " + l.totalDias + " dias úteis" +
((j.fim && l.dataFim) ? " (entrega " + j.fim.toLocaleDateString("pt-BR") + " → " + l.dataFim.toLocaleDateString("pt-BR") + ")" : "") + ".";
if (c.tipo === "plano") {
var o = false;
try { o = !!(typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(this.orcAtual)); } catch (v) { o = false; }
n += " Plano de execução da obra " + String((c.obra && c.obra.nome) || "sem nome") + ": a proposta " + (o ? "aprovada " : "") + "não muda.";
}
}
if (!h && l && typeof GanttUI.dataFixadaDomina === "function") {
var p = {};
for (var q = 0; q < d.length; q++) {
var r = d[q];
if (!r || r.alvo !== "etapa" || r.campo === "restricaoData" || p[r.id]) continue;
p[r.id] = true;
var s = GanttUI.dataFixadaDomina(l, r.id), t = GanttUI.acharNo(f, r.id), u = GanttUI.acharNo(l, r.id);
if (s && t && u && Math.round(Number(t.inicio)) === Math.round(Number(u.inicio))) {
n += " · A etapa continua em " + s.dataBR + " porque tem data fixada no Gantt (não iniciar antes de " + s.dataBR +
"). Para soltar, use [Soltar a data] na caixa “Datas fixadas no Gantt”, abaixo do Gantt.";
}
}
}
if (k.erros.length) n += " · " + k.erros.length + " operação(ões) recusada(s): " + k.erros[0];
if (!/[.!?]$/.test(n)) n += ".";
this._gxManterEscala();
this.render();
UI.toast(n, k.erros.length ? "" : "ok");
return { ok: true, mudou: true, msg: n };
},
_cronoGravarDigitado: function (c) {
c = c || {};
var d = null;
try { d = this._cronoAlvo(); } catch (p) { d = null; }
if (!d) { UI.toast("Não consegui identificar onde gravar esta edição — nada foi alterado.", "erro"); return { ok: false, msg: "sem alvo" }; }
if (typeof GanttUI === "undefined" || !GanttUI.opsDaDigitacao || typeof Cronograma === "undefined" || typeof CronoExecUI === "undefined") {
var e = "O motor da digitação não carregou nesta tela (js/ganttui.js) — nada foi gravado. Recarregue a página (Ctrl+F5).";
UI.toast(e, "erro"); return { ok: false, msg: e };
}
var f = null;
try { f = Cronograma.estimar(d.orc, null, { eap: true }); } catch (p) { f = null; }
var g = f ? GanttUI.acharNo(f, c.id) : null;
if (!g) {
var h = "Esta linha não existe mais neste cronograma (outra janela ou a planilha mudou as etapas) — nada foi gravado.";
UI.toast(h, "erro"); return { ok: false, msg: h };
}
var i = {
travado: d.travado, cron: d.cron,
ordemEtapas: (d.orc.etapas || []).map(function (p) { return p.id; }),
Cronograma: Cronograma, CronoExecUI: CronoExecUI,
inicioFixo: !!this._cronoInicioEfetivo(d),
plano: d.tipo === "plano", orc: d.orc,
exec: !!(d.cron && d.cron.exec && d.cron.exec.rede === true),
avancoAtual: (function (p) {
return function (q) {
var r = String((d.plano && d.plano.obraId) || (d.obra && d.obra.id) || "");
if (!r || typeof CronoBase === "undefined" || typeof CronoBase.avanco !== "function") return undefined;
var s = null;
try { s = CronoBase.avanco(p._cronoListaCrono(r), r); } catch (w) { return undefined; }
var t = "";
try { t = String((s && s.corte) || p._cronoCorteDaTela(r) || ""); } catch (w) { t = ""; }
var u = (s && Util.arr(s.nos)) || [];
for (var v = 0; v < u.length; v++) if (u[v] && String(u[v].id) === String(q)) return { corte: t, no: u[v] };
return { corte: t, no: null };
};
})(this)
};
var j = (c.campos && c.campos.length) ? c.campos : [{ campo: c.campo, texto: c.texto }];
var k = [], l = [];
for (var m = 0; m < j.length; m++) {
var n = GanttUI.opsDaDigitacao(f, g, j[m].campo, j[m].texto, i);
if (!n.ok) {
if (n.travadoAprovacao) this._cronoTravado(d);
else if (n.porta === "inicio") {
UI.modal("Fixe o início da obra", '<p>' + Util.esc(n.msg) + '</p>' + this._cronoPortaInicioHtml(d, null, "Fixe o início e digite de novo:"),
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
} else UI.toast(n.msg, "erro");
return { ok: false, msg: n.msg, porta: n.porta, campo: j[m].campo, travadoAprovacao: !!n.travadoAprovacao };
}
for (var o = 0; o < n.ops.length; o++) k.push(n.ops[o]);
if (n.msg) l.push(n.msg);
}
if (!k.length) return { ok: true, mudou: false };
if (k[0] && k[0].alvo === "avanco") return this._cronoGravarAvancoOps(d, k, l.join(" "));
return this._cronoGravarOps(d, k, g, f, { origem: c.origem || "grade", rotulo: l.join(" ") });
},
_cronoSoltarData: function (c) {
var d = null;
try { d = this._cronoAlvo(); } catch (l) { d = null; }
if (!d || !c || typeof Cronograma === "undefined" || typeof GanttUI === "undefined") return;
if (d.travado) { this._cronoTravado(d); return; }
var e = null;
try { e = Cronograma.estimar(d.orc, null, { eap: true }); } catch (l) { e = null; }
var f = e ? GanttUI.acharNo(e, c) : null;
var g = d.cron && d.cron.restricoes && typeof d.cron.restricoes === "object" ? d.cron.restricoes[c] : null;
var h = (d.cron && d.cron.rede && d.cron.rede.datas && typeof d.cron.rede.datas === "object") ? d.cron.rede.datas[c] : null;
if (!f || (!g && !h)) { UI.toast("Esta tarefa não tem mais data fixada — nada a soltar.", ""); this.render(); return; }
var i = f.tipo === "subetapa" || f.tipo === "soltos";
var j = g ? { tipo: g.tipo, data: g.data } : { tipo: h.t, data: h.d || null };
var k = { alvo: i ? "folha" : "etapa", id: c, campo: "restricaoData", de: j, para: null };
if (i) k.etapaId = f.etapaId;
this._cronoGravarOps(d, [k], f, e, { origem: "soltar" });
},
_gxTecla: function (c) {
var d = this._gx; if (!d || typeof GanttUI === "undefined") return;
var e = String(c.key).toLowerCase(), f = (c.ctrlKey || c.metaKey) && !c.altKey;
if (f && !c.shiftKey && e === "z") {
c.preventDefault();
this.cronoArrastoDesfazer();
return;
}
if (f && ((!c.shiftKey && e === "y") || (c.shiftKey && e === "z"))) {
c.preventDefault();
this.cronoRefazer();
return;
}
if (f && !c.shiftKey && e === "f") {
if (this._cronoBuscaAbrirCampo()) c.preventDefault();
return;
}
if (typeof GanttGradeUI !== "undefined" && GanttGradeUI.teclaLinha && GanttGradeUI.teclaLinha(this, c, d)) return;
if (c.ctrlKey || c.altKey || c.metaKey) return;
var g = this._gxPro(); if (!g || !g.e) return;
var h = c.key, i = g.L.length, j = g.e;
if (typeof GanttGradeUI !== "undefined" && GanttGradeUI.abrir && d.z.sel >= 0 && d.z.sel < i &&
(h === "Enter" || h === "F2" || /^[0-9]$/.test(String(h)))) {
var k = g.L[d.z.sel], l = k ? (k.no || k.et) : null;
if (l) {
c.preventDefault();
GanttGradeUI.abrir(this, d, l.id, "dur", { origem: "tecla", texto: /^[0-9]$/.test(String(h)) ? String(h) : null });
return;
}
}
if (h === "ArrowDown" || h === "ArrowUp") {
c.preventDefault();
if (!i) return;
var m = (d.z.sel < 0) ? 0 : d.z.sel + (h === "ArrowDown" ? 1 : -1);
d.z.sel = Math.max(0, Math.min(i - 1, m));
var n = d.z.sel * j.rowH;
if (n < d.plot.scrollTop) d.plot.scrollTop = n;
else if (n + j.rowH > d.plot.scrollTop + j.altura) d.plot.scrollTop = n + j.rowH - j.altura;
d.nomes.scrollTop = d.plot.scrollTop;
this._gxPintar(true);
return;
}
if (h === "ArrowRight" || h === "ArrowLeft") {
c.preventDefault();
var o = c.shiftKey ? j.largura : j.pxDia * j.dpw;
d.plot.scrollLeft += (h === "ArrowRight" ? 1 : -1) * o;
return;
}
if (h === "Home" || h === "End") {
c.preventDefault();
d.plot.scrollLeft = (h === "Home") ? 0 : GanttUI.limites(j).maxScrollLeft;
return;
}
if (h === "+" || h === "=") { c.preventDefault(); this._gxZoom(1, j.largura / 2); return; }
if (h === "-" || h === "_") { c.preventDefault(); this._gxZoom(-1, j.largura / 2); return; }
},
cronExecAlternar: function (c) {
var d = this._cronoAlvo(); if (!d || typeof Cronograma === "undefined" || !Cronograma.simularExec || typeof CronoExecUI === "undefined") return;
if (d.travado) { this._cronoTravado(d); return; }
var e;
try { e = Cronograma.simularExec(d.orc, !!c); }
catch (h) { UI.toast("Não consegui simular o modo executivo (" + ((h && h.message) || h) + ") — nada foi alterado.", "erro"); return; }
var f = {}, g = this;
(d.orc.etapas || []).forEach(function (h, i) { f[h.id] = (i + 1) + ". " + String(h.nome || "").slice(0, 50); });
UI.modal((c ? "Ligar" : "Desligar") + " o cronograma executivo — " + e.antes.totalDias + " → " + e.depois.totalDias + " dias úteis",
CronoExecUI.textoSimulacao(e, f), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: c ? "Ligar e gravar" : "Desligar e gravar", classe: "primary", onClick: function () { UI.fecharModal(); g._cronExecAplicar(!!c, e); } }
]);
},
_cronExecAplicar: function (c, d) {
var e = this._cronoAlvo(); if (!e) return;
if (e.travado) { this._cronoTravado(e); return; }
var f = JSON.stringify(e.cron), g = e.orc.cronogramaMeses;
var h = {}, i, j = e.cron.exec;
if (j && typeof j === "object" && !Array.isArray(j)) for (i in j) if (Object.prototype.hasOwnProperty.call(j, i)) h[i] = j[i];
h.rede = !!c;
e.cron.exec = h;
if (e.tipo === "orc") this._cronoMaterializar(e.orc);
if (e.tipo === "orc") { try { Orcamento.sincronizarPrazo(e.orc); } catch (s) {} }
if (!e.salvar()) {
var k = JSON.parse(f);
for (i in e.cron) if (Object.prototype.hasOwnProperty.call(e.cron, i)) delete e.cron[i];
for (i in k) if (Object.prototype.hasOwnProperty.call(k, i)) e.cron[i] = k[i];
if (e.tipo === "orc") e.orc.cronogramaMeses = g;
UI.toast("O modo executivo NÃO foi " + (c ? "ligado" : "desligado") + ": o orçamento não foi gravado (veja o aviso). O cronograma continua como estava.", "erro");
this.render(); return;
}
var l = null;
try { l = Cronograma.estimar(e.orc); } catch (s) { l = null; }
var m = d && d.antes, n = function (s) { return s && s.toLocaleDateString ? s.toLocaleDateString("pt-BR") : "—"; };
var o = [];
if (e.tipo === "orc") {
try {
var p = Orcamento.mesesSugeridos ? Orcamento.mesesSugeridos(e.orc) : null, q = Util.num(e.orc.cronogramaMeses);
if (e.orc.cronogramaMesesManual && p && q && p > q)
o.push("o desembolso da proposta continua em " + q + " mes(es), travado por você — o cronograma pede " + p + " e o que passa do último mês soma nele (Relatórios → Prazo (meses))");
} catch (s) {}
}
var r = d && d.prazoTexto;
if (r && r.msg && (r.difere || r.ambiguo)) o.push("o texto “Prazo de execução” da proposta continua dizendo “" + r.texto + "” — ajuste nos dados comerciais");
UI.toast("Cronograma executivo " + (c ? "ligado" : "desligado") + (l && m ? ": o prazo " + (m.totalDias === l.totalDias ? "continua " + l.totalDias + " dias úteis (término " + n(l.dataFim) + ")"
: "passou de " + m.totalDias + " para " + l.totalDias + " dias úteis (término " + n(m.dataFim) + " → " + n(l.dataFim) + ")") : "") +
(o.length ? ". O PDF e o Gantt da proposta já usam este prazo; mas " + o.join("; e ") + "." : ". PDF, proposta e desembolso já usam este prazo."), "ok");
this.render();
},
cronParamsAvancados: function () {
var c = this._cronoAlvo(); if (!c || typeof Cronograma === "undefined" || typeof CronoExecUI === "undefined") return;
if (c.travado) { this._cronoTravado(c); return; }
if (this._diasSemanaRecusa("cron-dias")) return;
var d = function (i) { return UI.el(i); };
var e = JSON.stringify({ p: c.cron.params || null, e: c.cron.exec || null });
var f = JSON.parse(e), g = null;
try { g = Cronograma.estimar(c.orc); } catch (i) { g = null; }
c.cron.params = Cronograma.mesclarParams(c.cron.params, this._cronDoForm(d));
c.cron.exec = CronoExecUI.mesclarExec(c.cron.exec, CronoExecUI.execDoForm(d));
if (JSON.stringify({ p: c.cron.params || null, e: c.cron.exec || null }) === e) { UI.toast("Nada mudou nos parâmetros do cronograma.", "info"); this.render(); return; }
if (!c.salvar({ cronoAntes: g })) {
if (f.p) c.cron.params = f.p; else delete c.cron.params;
if (f.e) c.cron.exec = f.e; else delete c.cron.exec;
UI.toast("Os parâmetros NÃO foram gravados (veja o aviso) — o cronograma continua como estava.", "erro");
this.render(); return;
}
var h = null;
try { h = Cronograma.estimar(c.orc); } catch (i) { h = null; }
UI.toast("Parâmetros do cronograma gravados" + (g && h ? (g.totalDias === h.totalDias ? " — o prazo continua " + h.totalDias + " dias úteis."
: " — o prazo passou de " + g.totalDias + " para " + h.totalDias + " dias úteis.") : "."), "ok");
this.render();
},
cronDetalharEtapa: function (c) {
var d = this.orcAtual; if (!d || !c) return;
this.aba = "planilha";
if (this.expandirEtapa) { try { this.expandirEtapa(c); } catch (e) {} }
this.render();
this.addSubEtapa(c);
},
cronPDF: function () {
var c = this._cronoOrcDoc(); if (!c) return;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (typeof Cronograma === "undefined" || typeof CronoPDF === "undefined") { UI.toast("Módulo de cronograma indisponível.", "erro"); return; }
if (!(c.etapas || []).length) { UI.toast("Adicione etapas para gerar o cronograma.", "erro"); return; }
var d = this._cronoDocs(c);
this._abrirPrint((c._planoDaObra ? "Plano de execução da obra — " : "Cronograma da Obra — ") + c.numero,
CronoPDF.gerarHTML(c, d.r, { ganttSVG: d.ganttSVG, detalhe: d.detalhe, usuario: Auth.usuario(), realizado: this._avancoRealDe(c) }),
"cronograma");
if (d.detalhe !== "etapa" && typeof Orcamento !== "undefined" && Orcamento.valoresEAP) {
try { var e = Orcamento.valoresEAP(c); if (e && e.ok === false) UI.toast("O PDF saiu sem as colunas de valor e peso por subetapa: " + (e.motivo || "o valor de venda por subetapa não fechou") + ".", "info"); } catch (f) {}
}
},
_cronoDocs: function (c) {
var d = "etapa", e = null, f = null;
if (typeof CronoExecUI !== "undefined") {
try {
d = CronoExecUI.estado(this, c).detalhe;
if (d !== "etapa") {
e = CronoExecUI.preparar(c, {}).r;
if (!e || !e.atividades || (e.exec && e.exec.erro)) { e = null; d = "etapa"; }
else if (!CronoExecUI.temFilhos(e, d)) d = "etapa";
else if (CronoExecUI.temFilhos(e, d === "servico" ? "subetapa" : d))
f = CronoExecUI.gantt(e, { detalhe: d === "servico" ? "subetapa" : d, papel: true, semLegenda: true });
}
} catch (g) { e = null; f = null; d = "etapa"; }
}
if (!e) e = Cronograma.estimar(c);
if (f == null) f = UI._gantt(e, { semLegenda: true });
return { r: e, detalhe: d, ganttSVG: f };
},
_avancoRealDe: function (c) {
if (!c || typeof Fisico === "undefined" || !Fisico.pacote) return null;
try {
var d = Auth.empresaId();
var e = Store.listar(d, "obras") || [];
var f = null;
for (var g = 0; g < e.length; g++) if (e[g].orcamentoId === c.id) { f = e[g]; break; }
if (!f) return null;
var h = (typeof RDO !== "undefined" && RDO.podeIrAoPortal) ? RDO.podeIrAoPortal : null;
if (!h) return null;
var i = (Store.listar(d, "rdo") || []).filter(function (l) {
return l.obraId === f.id && h(l);
});
if (!i.length) return null;
var j = [];
(c.etapas || []).forEach(function (l) {
(l.itens || []).forEach(function (m) {
j.push({ origem: "orcamento", refId: m.id || "", codigo: m.codigo || "",
descricao: m.descricao || "", unidade: m.unidade || "",
valorUnitario: Util.num(m.precoUnitario != null ? m.precoUnitario : m.custoUnitario) });
});
});
var k = Fisico.pacote(i, f.id, { precos: j });
return (k && k.serieMes) ? k.serieMes : null;
} catch (l) { return null; }
},
_cronMSPResumo: function (c, d) {
var e = c.etapas.length + " etapas", f = [];
if (d !== "etapa" && typeof MSProject !== "undefined" && MSProject.detalhar) {
try {
var g = MSProject.detalhar(c, d), h = g && g.ok ? g.contagens : null;
if (h && h.folhas) {
e = h.etapas + " etapas, " + h.folhas + " subetapa(s)" + (d === "servico" ? " e " + h.servicos + " serviço(s)" : "");
if (h.semBase) f.push(h.semBase + " serviço(s) sem quantidade não entraram (não têm data no cronograma)");
if (g.recolhidas.length) f.push(g.recolhidas.length + " tarefa(s) foram sem as partes de baixo, porque elas não cobrem o prazo da tarefa (ex.: subetapas todas marco) — o motivo está na nota da tarefa");
if (h.elosCortados) f.push(h.elosCortados + " dependência(s) circular(es) entre subetapas ficaram fora (o Project recusaria a rede)");
}
} catch (i) { f = []; }
}
return { oQue: e, fora: f, depois: f.length ? '<p class="muted" style="margin:0 0 10px;font-size:12.5px">' + Util.esc(f.join(" · ")) + '.</p>' : '' };
},
_cronoMSPXml: function (c, d) {
d = d || this._cronoDocs(c);
var e = d.r, f = {};
var g = { detalhe: d.detalhe, custos: true, restricoes: true, relato: f };
try {
var h = Orcamento.valoresEAP(c);
if (h && h.ok === true && h.porId) g.custos = { porId: h.porId };
} catch (q) { }
var i = (typeof Analitico !== "undefined" && Analitico.carregado) ? Analitico : null;
if (i && typeof Execucao !== "undefined" && Execucao.hhDoItem) {
g.recursos = { hhDoItem: function (q, r) { return Execucao.hhDoItem(q, r || i); }, analitico: i };
}
var j = null;
try { j = this._cronoDadosDaAba(c); } catch (q) { j = null; }
var k = j && j.pr, l = k && k.painel;
var m = this._cronoBasesMSP(k);
if (m.length) g.base = m;
if (d.r && d.r.avanco && d.r.avanco.corte) g.avanco = true;
else if (l && Util.arr(l.nos).length && l.dataCorte) {
var n = {}, o = 0;
Util.arr(l.nos).forEach(function (q) {
if (!q || q.realPct == null) return;
var r = { pct: Number(q.realPct) };
if (q.real && q.real.ini) r.inicioReal = q.real.ini;
if (q.real && q.real.fim) r.fimReal = q.real.fim;
n[q.id] = r; o++;
});
if (o) g.avanco = { dataStatus: l.dataCorte, porNo: n };
}
var p = "";
try { p = MSProject.gerarXML(c, e, g); } catch (q) { return { xml: "", erro: "Não consegui montar o XML: " + String((q && q.message) || q), relato: f }; }
return { xml: p, relato: f, r: e, detalhe: d.detalhe,
semAnalitico: !i, semObra: !l };
},
cronMSProject: function () {
var c = this._cronoOrcDoc(); if (!c) return;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (typeof Cronograma === "undefined" || typeof MSProject === "undefined") { UI.toast("Módulo de cronograma indisponível.", "erro"); return; }
if (!(c.etapas || []).length) { UI.toast("Adicione etapas para exportar o cronograma.", "erro"); return; }
var d = this._cronoDocs(c), e = d.r;
var f = this._cronoMSPXml(c, d), g = f.xml;
if (!g) { UI.toast(f.erro || "Nada a exportar: o cronograma está vazio.", "erro"); return; }
var h = MSProject.nomeArquivo(c);
Util.baixar(h, g, "application/xml;charset=utf-8");
var i = this._cronMSPResumo(e, d.detalhe);
i.depois += CronoExecUI.mspRelatoHtml(f.relato);
UI.modal("Cronograma exportado para o MS Project",
'<p style="margin:0 0 10px"><b>' + Util.esc(h) + '</b> — ' + Util.esc(i.oQue) + ', com as dependências, os lags e os feriados.</p>' + i.depois +
'<div style="background:var(--surface-2,#eef2f7);border-left:4px solid var(--aco,#0d6ebd);border-radius:6px;padding:10px 14px;margin-bottom:10px">' +
'<b>Duplo clique não abre no Project</b> — o Windows manda arquivo <code>.xml</code> para o navegador. O caminho é:</div>' +
'<ol style="margin:0 0 10px 18px;line-height:1.9">' +
'<li>Abra o <b>MS Project</b> (vazio)</li>' +
'<li><b>Arquivo → Abrir → Procurar</b></li>' +
'<li>No seletor, troque o tipo para <b>“Todos os arquivos (*.*)”</b> — sem isso o arquivo não aparece na lista</li>' +
'<li>Escolha <b>' + Util.esc(h) + '</b></li>' +
'<li>No assistente que abre: <b>“Como novo projeto”</b> → <b>Concluir</b></li>' +
'</ol>' +
'<p class="muted" style="font-size:12px;margin:0">Funciona igual no <b>ProjectLibre</b> e no <b>GanttProject</b>, que são gratuitos. ' +
'Para ver o cronograma sem instalar nada, use o botão <b>Imprimir / PDF</b> ao lado.</p>',
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
},
_execLerParams: function (c) {
c.execucao = c.execucao || {};
var d = (c.execucao.params && c.execucao.params.diasUteisSemana) || 5;
var e = (typeof Cronograma !== "undefined" && Cronograma.validarDiasSemana) ? Cronograma.validarDiasSemana((UI.el("exec-dias") || {}).value) : null;
c.execucao.params = {
dataInicio: (UI.el("exec-inicio") || {}).value || null,
dataEntrega: (UI.el("exec-entrega") || {}).value || null,
jornadaH: Math.min(12, Math.max(1, parseInt(Util.numMaquina((UI.el("exec-jornada") || {}).value), 10) || 8)),
diasUteisSemana: e ? (e.ok ? (e.valor == null ? 5 : e.valor) : d)
: Math.min(7, Math.max(5, parseInt(Util.numMaquina((UI.el("exec-dias") || {}).value), 10) || 5)),
encargosPct: UI.el("exec-encargos") ? Math.min(150, Math.max(0, Util.numMaquina((UI.el("exec-encargos") || {}).value))) : undefined
};
},
execRecalc: function () {
var c = this.orcAtual; if (!c) return;
if (this._diasSemanaRecusa("exec-dias")) return;
this._execLerParams(c);
this.persistir(); this.render();
},
execEnviarCronograma: function () {
var c = this.orcAtual; if (!c || typeof Execucao === "undefined") return;
var d = this._cronoAlvo(); if (!d) return;
if (d.travado) { this._cronoTravado(d); return; }
var e = d.tipo === "plano";
if (!e && UI.el("exec-inicio") && this._diasSemanaRecusa("exec-dias")) return;
if (!e && UI.el("exec-inicio")) this._execLerParams(c);
var f = Execucao.simular(e ? d.orc : c, {});
var g = !!(d.cron.exec && d.cron.exec.rede === true);
var h = Execucao.aplicarNoCronograma(d.cron, f.etapas, { rede: g });
if (f.params.dataInicio && !e) {
d.cron.params = d.cron.params || {};
d.cron.params.dataInicio = (f.dataInicio && typeof f.dataInicio.getFullYear === "function" && typeof Cronograma !== "undefined") ? Cronograma._ch(f.dataInicio) : f.params.dataInicio;
}
if (d.tipo === "orc") { try { Orcamento.sincronizarPrazo(c); } catch (i) {} }
if (d.salvar()) UI.toast(this._execMsgEnvio(h, g, (f.etapas || []).length), "ok");
this.render();
},
_execMsgEnvio: function (c, d, e) {
c = c || {};
var f = c.enviadas || 0;
if (!d) {
var g = e - f;
return "Durações do agente aplicadas ao Cronograma (" + f + " etapa" + (f === 1 ? "" : "s") + (g > 0 ? "; " + g + " não estimável(is) não foram alteradas" : "") + ").";
}
var h = 0, i = 0;
(c.detalhe || []).forEach(function (l) {
if (l.tipo !== "etapa") return;
if (/subetapas/.test(l.motivo || "")) h++; else i++;
});
var j = [f + " etapa(s) sem subetapas e " + (c.folhasEnviadas || 0) + " subetapa(s) receberam a duração do Hh"];
if (h) j.push(h + " etapa(s) com subetapas não recebem duração direta (no modo executivo ela vem das subetapas)");
if (c.folhasPreservadas) j.push(c.folhasPreservadas + " subetapa(s) mantida(s) porque você ou a IA definiram a duração");
var k = i + (c.folhasPuladas || 0);
if (k) j.push(k + " sem base de mão de obra (não alteradas)");
return "Execução → Cronograma: " + j.join("; ") + ".";
},
_paredeLerInputs: function () {
var c = function (d) { return (UI.el(d) || {}).value; };
return {
nome: c("pc-nome") || "Parede",
area: Util.numMaquina(c("pc-area")) || null,
comprimento: Util.numMaquina(c("pc-comp")) || null,
altura: Util.numMaquina(c("pc-alt")) || null,
descontos: Util.numMaquina(c("pc-vaos")) || 0,
faces: parseInt(c("pc-faces"), 10) || 2,
receita: c("pc-receita") || "interna_pintura",
incluiAlvenaria: (UI.el("pc-alv") || {}).checked !== false
};
},
paredeExplodir: function () {
var c = this.orcAtual; if (!c || typeof ParedeCebola === "undefined") return;
var d = this._paredeLerInputs();
if (!(Util.num(d.area) > 0) && !(Util.num(d.comprimento) > 0 && Util.num(d.altura) > 0)) {
UI.toast("Informe a área (m²) ou comprimento × altura da parede.", "erro"); return;
}
var e = ParedeCebola.explodir(d, { excluirFontes: this._fontesExcluidas() });
this._pcPreview = { orcId: c.id, inputs: d, resultado: e };
this.render();
if (!(Util.num(e.parede.areaLiquida) > 0)) UI.toast("Área líquida = 0 (vãos ≥ área da parede). Revise a área ou os vãos — nada a aplicar.", "erro");
else if (e.nPendentes || e.nRevisar) UI.toast(e.nOk + " camada(s) casaram; " + (e.nPendentes ? e.nPendentes + " sem código" : "") + (e.nPendentes && e.nRevisar ? " e " : "") + (e.nRevisar ? e.nRevisar + " p/ revisar" : "") + " — confira antes de aplicar.", "info");
},
paredeAplicar: function () {
var c = this.orcAtual; if (!c || !this._pcPreview || this._pcPreview.orcId !== c.id || typeof ParedeCebola === "undefined") return;
var d = this._pcPreview.resultado;
d.camadas.forEach(function (j) {
var k = document.querySelector('[data-pc-cand="' + j.seq + '"]');
if (k) {
var l = parseInt(k.value, 10);
if (!isNaN(l) && j.candidatos[l]) {
j.escolhido = l;
var m = j.candidatos[l];
var n = Util.unidadeChave(m.item.unidade) !== Util.unidadeChave(j.unidade);
j.unidadeDivergente = n; j.status = n ? "revisar" : "ok";
}
}
});
var e = d.camadas.filter(function (j) { return j.status === "ok" && Util.num(j.quantidade) > 0; }).length;
if (!e) { UI.toast("Nenhuma camada aplicável (sem código casado ou quantidade 0) — resolva as pendências ou revise a área antes.", "erro"); return; }
var f = (UI.el("pc-etapa") || {}).value || "__nova__", g = f;
if (f === "__nova__") {
Orcamento.addEtapa(c, "Parede — " + (d.parede.nome || "s/ nome"));
g = c.etapas[c.etapas.length - 1].id;
}
var h = ParedeCebola.aplicarNoOrcamento(c, g, d.camadas);
this.expandirEtapa(g);
this._pcPreview = null;
this.aba = "planilha";
var i = this.persistir(); this.render();
if (this._gravou(i)) UI.toast(h.adicionadas + " camada(s) adicionada(s) ao orçamento" + (h.puladas ? " · " + h.puladas + " pulada(s) (sem código/unidade divergente)" : "") + ".", h.adicionadas ? "ok" : "info");
},
cronRefinarIA: function () {
var c = this.orcAtual; if (!c || !(c.etapas || []).length || typeof Cronograma === "undefined") return;
var d = this._cronoAlvo(); if (!d) return;
if (d.travado) { this._cronoTravado(d); return; }
if (this._cronIA) { UI.toast("A IA ainda está respondendo ao pedido anterior — aguarde (no máximo 60 s).", "info"); return; }
var e = Cronograma.estimar(d.orc), f = this;
var g = d.orc.etapas.map(function (n, o) {
return {
i: o, id: n.id, nome: n.nome, categoria: e.etapas[o].categoriaNome, duracaoAtual: e.etapas[o].duracao,
itens: (n.itens || []).slice(0, 15).map(function (p) { return { descricao: p.descricao, quantidade: p.quantidade, unidade: p.unidade }; })
};
});
var h = { orcId: c.id, reqId: (this._cronIAReq = (this._cronIAReq || 0) + 1), ids: g.map(function (n) { return n.id; }) };
var i = null;
try { if (typeof AbortController !== "undefined") i = new AbortController(); } catch (n) { i = null; }
this._cronIA = h;
function j() { return f._cronIA === h; }
var k = setTimeout(function () {
if (!j()) return;
f._cronIA = null;
try { if (i) i.abort(); } catch (n) {}
UI.toast("A IA não respondeu em 60 s — nada foi alterado no cronograma. Tente de novo.", "erro");
}, 60000);
function l() { f._cronIA = null; try { clearTimeout(k); } catch (n) {} }
var m = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "http://localhost:3041";
UI.toast("" + (typeof Icones !== "undefined" ? Icones.get("ia", 15) : "") + " Consultando a IA do ERP (planejador)…", "ok");
fetch(m + "/ia/cronograma", { method: "POST", headers: { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") }, body: JSON.stringify({ etapas: g, equipes: (e.params.equipes || 1) }), signal: i ? i.signal : undefined })
.then(function (n) { return n.json(); })
.then(function (n) {
if (!j()) return;
l();
if (!n || !n.ok) { UI.toast("IA: " + ((n && n.error) || "não retornou") + " — nada foi alterado no cronograma.", "erro"); return; }
if (!f.orcAtual || f.orcAtual.id !== h.orcId) {
UI.toast("A resposta da IA chegou depois que você saiu do orçamento — nada foi gravado. Abra o orçamento e peça de novo.", "info");
return;
}
var o = f._cronoAlvo();
if (!o || o.travado) { if (o) f._cronoTravado(o); return; }
var p = {};
try { Cronograma.eap(o.orc).forEach(function (s) { if (s.tipo === "etapa" && s.papel === "resumo") p[s.id] = true; }); } catch (s) {}
var q = f._cronIAAplicar(o.cron, h, n, {
etapaIds: (o.orc.etapas || []).map(function (s) { return s.id; }),
comFolhas: p, rede: !!(o.cron.exec && o.cron.exec.rede === true)
});
var r = q.aplicadas.length ? o.salvar() : true;
if (r) UI.toast(f._cronIAMsg(q, o.orc, n.provider), q.aplicadas.length ? "ok" : "info");
else UI.toast("A IA sugeriu " + q.aplicadas.length + " duração(ões), mas o orçamento NÃO foi gravado — veja o aviso.", "erro");
f.renderFundo();
})
["catch"](function (n) {
if (!j()) return;
l();
UI.toast("Sem conexão com a IA: " + ((n && n.message) || "falha de rede") + " — confira a internet e se a licença está ativa. Nada foi alterado.", "erro");
});
},
_cronIAAplicar: function (c, d, e, f) {
f = f || {};
var g = { aplicadas: [], puladas: [], descartadas: [] };
var h = (d && Array.isArray(d.ids)) ? d.ids : [], i = {}, j = {};
var k = f.comFolhas || {}, l = f.rede === true;
(f.etapaIds || []).forEach(function (r) { i[r] = true; });
function m(r) { return (r && typeof r === "object" && !Array.isArray(r)) ? r : {}; }
function n(r) { var s = Number(r); return isFinite(s) ? s : 0; }
function o(r, s) { return Object.prototype.hasOwnProperty.call(r, s); }
c.duracoes = m(c.duracoes); c.duracoesAgente = m(c.duracoesAgente);
c.iaMotivos = m(c.iaMotivos);
var p = m(c.marcos);
var q = (e && Array.isArray(e.etapas)) ? e.etapas : [];
q.forEach(function (r) {
var s = (r && (typeof r.i === "number" || /^\d+$/.test(String(r && r.i)))) ? Number(r.i) : NaN;
if (!(s >= 0 && s < h.length && s % 1 === 0)) { g.descartadas.push({ i: r ? r.i : null, motivo: "i fora da faixa do pedido" }); return; }
if (j[s]) { g.descartadas.push({ i: s, motivo: "etapa repetida na resposta" }); return; }
j[s] = true;
var t = h[s];
if (r.id != null && String(r.id) !== String(t)) { g.descartadas.push({ i: s, motivo: "id não confere com o pedido" }); return; }
var u = typeof r.dias === "number" ? r.dias : (typeof r.dias === "string" && r.dias.trim() !== "" ? Number(r.dias.replace(",", ".")) : NaN);
if (!(isFinite(u) && u >= 1 && u <= 999)) { g.descartadas.push({ i: s, motivo: "duração fora de 1 a 999 dias" }); return; }
var v = Math.round(u);
if (!i[t]) { g.descartadas.push({ i: s, motivo: "etapa não existe mais" }); return; }
var w = o(c.duracoesAgente, t) ? c.duracoesAgente[t] : null;
if (l && (k[t] || w === "subetapas")) { g.puladas.push({ etapaId: t, motivo: "subetapas", sugerido: v }); return; }
if (p[t] === true) { g.puladas.push({ etapaId: t, motivo: "marco", sugerido: v }); return; }
var x = o(c.duracoes, t) ? c.duracoes[t] : null;
if (n(x) > 0 && !w) { g.puladas.push({ etapaId: t, motivo: "usuario", dias: n(x), sugerido: v }); return; }
c.duracoes[t] = v; c.duracoesAgente[t] = "ia";
c.iaMotivos[t] = String(r.motivo == null ? "" : r.motivo).replace(/\s+/g, " ").trim().slice(0, 120);
g.aplicadas.push({ etapaId: t, dias: v, antes: x, agenteAntes: w });
});
return g;
},
_cronIAMsg: function (c, d, e) {
var f = {};
((d && d.etapas) || []).forEach(function (m, n) { f[m.id] = (n + 1) + ". " + String(m.nome || "").slice(0, 30); });
var g = [], h = 0, i = 0;
c.puladas.forEach(function (m) {
if (m.motivo === "usuario") g.push(m); else if (m.motivo === "subetapas") h++; else i++;
});
var j = c.aplicadas.length, k = [];
k.push(j ? j + " etapa(s) refinada(s) pela IA" + (e ? " (" + e + ")" : "") + " — passe o mouse no ícone da IA para ver o motivo"
: "A IA não mudou nenhuma duração");
var l = c.aplicadas.filter(function (m) { return m.agenteAntes === "exec"; });
if (l.length) k.push((l.length === 1 ? "1 delas trocou" : l.length + " delas trocaram") + " a duração calculada pelo Hh SINAPI (aba Execução) pela da IA (" +
l.slice(0, 3).map(function (m) { return (f[m.etapaId] || "etapa") + ": Hh " + m.antes + " d → IA " + m.dias + " d"; }).join("; ") +
(l.length > 3 ? "; e mais " + (l.length - 3) : "") + ") — para voltar ao Hh, reenvie pela aba Execução");
if (g.length) k.push(g.length + " mantida(s) porque você definiu a duração (" +
g.slice(0, 3).map(function (m) { return (f[m.etapaId] || "etapa") + ": você " + m.dias + " d, IA " + m.sugerido + " d"; }).join("; ") +
(g.length > 3 ? "; e mais " + (g.length - 3) : "") + ") — para aceitar a sugestão, apague a sua duração e peça de novo");
if (h) k.push(h + " etapa(s) com subetapas fora: no modo executivo a duração delas vem das subetapas");
if (i) k.push(i + " marco(s) mantido(s)");
if (c.descartadas.length) k.push(c.descartadas.length + " resposta(s) descartada(s) (fora de 1 a 999 dias, repetida ou etapa inexistente)");
return k.join(". ") + ".";
},
_iaEd: null,
_iaSeq: 0,
_IA_PRAZO_MS: 60000,
_IA_ALVOS: [["planilha", "Planilha"], ["cronograma", "Cronograma"], ["documentos", "Textos da proposta"]],
_IA_EXEMPLOS: {
planilha: ["No serviço 2.3, a alvenaria é uma parede de 12 m por 2,8 m.",
"Crie a subetapa Térreo na etapa 3 e mova para ela os serviços de reboco.",
"Renomeie a etapa 4 para Instalações hidrossanitárias."],
cronograma: ["Refine a duração de cada etapa pelo porte dos serviços.",
"A pintura só começa depois que a alvenaria terminar.",
"Marque a entrega da obra como marco."],
documentos: ["Reescreva a apresentação num tom mais direto, sem mudar o que ela promete.",
"Nas premissas, diga que água e energia do canteiro são do contratante.",
"Organize o que não está incluso em itens curtos."]
},
_IA_REGRA: {
planilha: "A medida precisa estar escrita no pedido: a IA não usa número que você não escreveu (nem o da descrição do serviço) e, sem ele, pergunta.",
cronograma: "O que você definiu à mão vem desmarcado no diff. Subetapa só se edita com o cronograma executivo ligado.",
documentos: "Número, %, R$ ou data só entram se já estiverem no texto ou escritos no seu pedido; o que faltar sai como [preencher: …]. Pagamento, prazo e validade ficam com você, no modal Dados."
},
_IA_ROTULO_OP: { alterar_quantidade: "Quantidade", criar_etapa: "Nova etapa", renomear_etapa: "Nome de etapa",
criar_subetapa: "Nova subetapa", renomear_subetapa: "Nome de subetapa", mover_item_para_subetapa: "Mover serviço",
definir_duracao: "Duração", definir_dependencia: "Depende de", marcar_marco: "Marco", definir_equipes: "Equipes",
alterar_texto: "Texto da proposta", alterar_memoria_calculo: "Memória de cálculo" },
_iaChipPadrao: function (c) {
return (c === "cronograma" || c === "execucao") ? "cronograma" : "planilha";
},
_iaEhPedidoRefinar: function (c) {
return typeof IAEdit !== "undefined" && !!IAEdit.PEDIDO_REFINAR &&
String(c == null ? "" : c).replace(/\s+/g, " ").trim() === IAEdit.PEDIDO_REFINAR;
},
_iaErroRecado: function (c, d) {
var e = "";
try { e = String((d && (d.error || d.erro)) || "").replace(/\s+/g, " ").trim().slice(0, 200); } catch (j) { e = ""; }
var f = e ? " (" + e + ")" : "", g = " Nada foi alterado.";
if (c === "offline") return "Sem conexão com o servidor de IA — confira a internet e tente de novo." + g;
if (c === "prazo") return "A IA não respondeu em 60 s — o pedido foi cancelado. Tente de novo, pedindo menos coisa por vez." + g;
if (c === 403) return "A edição por IA é do plano licenciado — o servidor de IA não aceitou a licença deste aparelho" + f + ". Confira a licença em 🔑." + g;
if (c === 404) return "O servidor de IA ainda não tem a edição — peça a atualização do servidor à RA Engenharia." + g;
if (c === 413) return "Pedido grande demais para a IA" + f + " — escolha as etapas em “Etapas deste pedido” ou peça menos coisa por vez." + g;
if (c === 429) {
var h = Number(d && d.tenteEm);
var i = (isFinite(h) && h > 0) ? (h >= 90 ? "em " + Math.ceil(h / 60) + " min" : "em " + Math.ceil(h) + " s") : "daqui a 1 min";
return "Limite de pedidos à IA atingido — tente de novo " + i + "." + g;
}
if (c === 502) return "A IA respondeu fora do combinado" + f + " — tente de novo, pedindo menos coisa por vez." + g;
if (c === 503) return "O servidor de IA não está pronto para a edição" + f + " — avise o suporte da RA Engenharia." + g;
if (c === 504) return "A IA passou do prazo no servidor — tente de novo, pedindo menos coisa por vez." + g;
return "O servidor de IA respondeu com erro " + (typeof c === "number" ? c : "desconhecido") + f + " — tente de novo; se repetir, avise o suporte." + g;
},
_iaDecidir: function (c, d, e) {
e = e || {};
function f(h) { return Array.isArray(h) ? h : []; }
if (c === 200 && d && d.ok && d.resultado && typeof d.resultado === "object") {
if (e.reqId && d.reqId && d.reqId !== e.reqId) {
return { tipo: "erro", recado: "A resposta da IA não é deste pedido (carimbo diferente) — descartada. Peça de novo. Nada foi alterado." };
}
var g = d.resultado;
return { tipo: "diff", ops: f(g.ops), descartadas: f(g.descartadas), descartadasAlem: Number(g.descartadasAlem) || 0,
perguntas: f(g.perguntas).slice(0, 3).map(function (h) { return String(h == null ? "" : h).slice(0, 300); }),
premissas: f(g.premissas).slice(0, 5).map(function (h) { return String(h == null ? "" : h).slice(0, 300); }) };
}
if (c === 404 && e.pronto === "refinar" && e.alvo === "cronograma" && this._iaEhPedidoRefinar(e.pedido)) return { tipo: "antigo" };
if (c === 200) return { tipo: "erro", recado: this._iaErroRecado(502, (d && d.ok === false) ? d : { error: "a resposta veio sem resultado" }) };
return { tipo: "erro", recado: this._iaErroRecado(c, d) };
},
_iaConferirDisco: function (c, d, e) {
var f = c && c.cronTipo === "plano", g = " Nada foi aplicado.";
if (!c) return { ok: false, recado: "Sem o carimbo do pedido — peça de novo." + g };
if (d === null || d === undefined) return { ok: false, recado: "Não consegui ler " + (f ? "o plano de execução da obra" : "este orçamento") + " no armazenamento deste aparelho — recarregue o app e peça de novo." + g };
if (!d.existe) return { ok: false, recado: (f ? "O plano de execução da obra não está mais neste aparelho" : "Este orçamento não está mais neste aparelho (apagado em outro?)") + " — reabra e peça de novo." + g };
if (String(d.atualizadoEm || "") === String(c.atualizadoEm || "")) return { ok: true };
if (f) return { ok: false, recado: "O plano de execução da obra mudou enquanto a IA respondia (neste ou em outro aparelho) — reabra o cronograma e peça de novo." + g };
if (e != null && String(e) === String(d.atualizadoEm || "")) {
return { ok: false, recado: "Você salvou outra alteração neste orçamento enquanto a IA respondia — peça de novo, para a IA partir do que está na tela." + g };
}
return { ok: false, recado: "Este orçamento mudou em outro aparelho enquanto a IA respondia — reabra e peça de novo." + g };
},
_iaDia: function (c, d) {
var e = String(c == null ? "" : c), f = /^(\d{4})-(\d{2})-(\d{2})/.exec(e);
if (!f) return "—";
if (e.length > 10) {
var g = new Date(e);
if (!isNaN(g.getTime())) return ("0" + g.getDate()).slice(-2) + "/" + ("0" + (g.getMonth() + 1)).slice(-2) + (d ? "/" + g.getFullYear() : "");
}
return f[3] + "/" + f[2] + (d ? "/" + f[1] : "");
},
_iaPalavras: function (c, d) {
var e = Util.esc;
function f(v) { return String(v == null ? "" : v).split(/(\s+)/).filter(function (w) { return w !== ""; }); }
function g(v) { return /^\s+$/.test(v); }
var h = f(c), i = f(d), j = h.length, k = i.length, l, m;
if (j * k > 250000) return { de: e(c), para: e(d), marcado: false, mudancas: null };
var n = new Array(j + 1);
for (l = 0; l <= j; l++) { n[l] = new Array(k + 1); n[l][k] = 0; }
for (m = 0; m <= k; m++) n[j][m] = 0;
for (l = j - 1; l >= 0; l--) {
for (m = k - 1; m >= 0; m--) n[l][m] = h[l] === i[m] ? n[l + 1][m + 1] + 1 : (n[l + 1][m] >= n[l][m + 1] ? n[l + 1][m] : n[l][m + 1]);
}
var o = '<del style="background:#fee2e2;color:#991b1b">', p = '<mark style="background:#dcfce7;color:#166534">';
var q = "", r = "", s = 0;
function t(v) { if (g(v)) q += e(v); else { q += o + e(v) + "</del>"; s++; } }
function u(v) { if (g(v)) r += e(v); else { r += p + e(v) + "</mark>"; s++; } }
l = 0; m = 0;
while (l < j && m < k) {
if (h[l] === i[m]) { q += e(h[l]); r += e(i[m]); l++; m++; }
else if (n[l + 1][m] >= n[l][m + 1]) { t(h[l]); l++; }
else { u(i[m]); m++; }
}
while (l < j) { t(h[l]); l++; }
while (m < k) { u(i[m]); m++; }
return { de: q, para: r, marcado: true, mudancas: s };
},
_iaEfeitoHtml: function (c, d, e) {
var f = Util.esc, g = this;
var h = '<div class="muted" style="font-size:12px;margin-bottom:4px">' + f(d + " de " + e + " mudança(s) marcada(s) — o efeito abaixo é só o das marcadas") + '</div>';
if (!c || !c.antes || !c.depois) return h + '<p class="muted" style="margin:0">Não consegui calcular o efeito antes → depois — confira os totais e o prazo na planilha depois de aplicar.</p>';
var i = c.antes, j = c.depois;
function k(p) { return p == null ? "—" : Util.fmtMoeda(p); }
function l(p) { return p == null ? "—" : p + " dias úteis"; }
function m(p) { return p == null ? "—" : g._iaDia(p, true); }
var n = [
["Total da proposta (sem opcionais)", k(i.totalProposta), k(j.totalProposta), i.totalProposta !== j.totalProposta],
["Opcionais (adicionais)", k(i.totalOpcional), k(j.totalOpcional), i.totalOpcional !== j.totalOpcional],
["Total com opcionais (o da planilha e do Excel)", k(i.totalComOpcionais), k(j.totalComOpcionais), i.totalComOpcionais !== j.totalComOpcionais],
["Prazo", l(i.prazoDiasUteis), l(j.prazoDiasUteis), i.prazoDiasUteis !== j.prazoDiasUteis],
["Término", m(i.termino), m(j.termino), i.termino !== j.termino]
];
h += '<table style="width:100%;font-size:12.5px;border-collapse:collapse"><tr><th style="text-align:left">Efeito</th><th style="text-align:right">Hoje</th><th></th><th style="text-align:right">Com as marcadas</th></tr>';
n.forEach(function (p) {
h += '<tr' + (p[3] ? ' data-ia-muda="1"' : '') + '><td>' + f(p[0]) + '</td><td style="text-align:right">' + f(p[1]) + '</td><td style="text-align:center">→</td>' +
'<td style="text-align:right;' + (p[3] ? 'font-weight:700;color:#b45309' : '') + '">' + f(p[2]) + (p[3] ? " (muda)" : "") + '</td></tr>';
});
h += '</table>';
if (c.desfazerBytes > c.tetoDesfazer) {
h += '<p style="color:#b91c1c;font-size:12.5px;margin:6px 0 0">' + (typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") + f("Esta edição passa do teto do desfazer (" + Math.ceil(c.desfazerBytes / 1024) + " KB; o teto é " +
Math.ceil(c.tetoDesfazer / 1024) + " KB): aplicada assim, ela NÃO terá o botão Desfazer. Desmarque algumas para ter o desfazer.") + '</p>';
}
var o = Util.arr(c.naoAplicadas);
if (o.length) {
h += '<p style="color:#b45309;font-size:12px;margin:6px 0 0">' + f(o.length + " das marcadas não entraria(m): ") +
o.slice(0, 5).map(function (p) { return f(p.rotulo) + " — " + f(p.motivo); }).join("; ") + '</p>';
}
return h;
},
_iaExemplosHtml: function (c) {
var d = Util.esc, e = this._IA_EXEMPLOS[c] || this._IA_EXEMPLOS.planilha, f = this._IA_REGRA[c] || this._IA_REGRA.planilha;
return '<div class="muted" style="font-size:12px"><b>Exemplos</b><ul style="margin:4px 0 4px 18px">' +
e.map(function (g) { return "<li>" + d(g) + "</li>"; }).join("") + '</ul><div style="color:#b45309">' + d(f) + '</div></div>';
},
_iaPedidoHtml: function (c, d) {
var e = Util.esc, f = c.alvo || "planilha", g = (typeof IAEdit !== "undefined" && IAEdit.TETOS) ? IAEdit.TETOS.pedidoCaracteres : 1500;
var h = (typeof IAEdit !== "undefined" && IAEdit.AVISO_PRIVACIDADE) || "O pedido e os textos selecionados vão ao provedor de IA.";
var i = '<div data-modal-largo="1">';
i += '<p style="font-size:12.5px;margin:0 0 10px;padding:7px 10px;border-radius:6px;border:1px solid var(--linha)">🔒 ' + e(h) + '</p>';
i += '<div class="muted" style="font-size:12px;margin-bottom:4px">O que a IA pode mudar neste pedido</div><div class="flex" role="radiogroup" style="gap:8px;flex-wrap:wrap;margin-bottom:10px">';
this._IA_ALVOS.forEach(function (k) {
i += '<label style="display:inline-flex;gap:6px;align-items:center;border:1px solid var(--linha);border-radius:999px;padding:4px 12px;cursor:pointer">' +
'<input type="radio" name="ia-alvo" id="ia-alvo-' + k[0] + '" value="' + k[0] + '" data-ia-alvo-chip="1"' + (k[0] === f ? " checked" : "") + '> ' + e(k[1]) + '</label>';
});
i += '</div>';
i += '<div class="field"><label for="ia-pedido">O que mudar</label><textarea id="ia-pedido" rows="5" maxlength="' + Number(g) + '" placeholder="' +
e("Ex.: renomeie a etapa 3 para Revestimentos. Medida vai escrita (parede de 12 por 2,8).") + '">' + e(c.pedido || "") + '</textarea></div>';
i += '<label style="display:flex;gap:6px;align-items:center;font-size:12.5px;margin:-4px 0 8px"><input type="checkbox" id="ia-memoria"' + (c.memoria ? " checked" : "") +
'> incluir as memórias de cálculo (só em Textos da proposta — a IA reescreve a redação, nunca a conta)</label>';
i += '<div id="ia-exemplos">' + this._iaExemplosHtml(f) + '</div>';
var j = (d && d.etapas) || [];
if (j.length) {
i += '<details style="margin-top:8px"' + (c.etapasIdx && Object.keys(c.etapasIdx).length ? " open" : "") + '><summary style="cursor:pointer;font-size:12.5px">' +
'Etapas deste pedido (opcional — sem marcar nenhuma, vão as citadas no pedido, ou todas)</summary><div style="max-height:180px;overflow:auto;margin-top:6px;font-size:12.5px">';
j.forEach(function (k, l) {
i += '<label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="ia-etapa-' + l + '"' + (c.etapasIdx && c.etapasIdx[l] ? " checked" : "") + '> ' +
(l + 1) + ". " + e(k && k.nome) + '</label>';
});
i += '</div></details>';
}
i += '<p id="ia-status" role="status" aria-live="polite" style="margin:8px 0 0;font-weight:600">' + e(c.recado || "") + '</p>';
return i + '</div>';
},
_iaOpHtml: function (c, d) {
var e = Util.esc, f = Math.floor(Number(c && c.idx));
if (!isFinite(f) || f < 0) return "";
var g = String(c.deTexto == null ? "" : c.deTexto), h = String(c.paraTexto == null ? "" : c.paraTexto);
var i = c.grupo === "documentos" || g.length > 60 || h.length > 60 || /\n/.test(g + h);
var j = '<div class="ia-op" style="border:1px solid var(--linha);border-radius:6px;padding:8px 10px;margin-bottom:6px">' +
'<label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer"><input type="checkbox" id="ia-chk-' + f + '" data-ia-idx="' + f + '"' +
(d.marcados && d.marcados[f] ? " checked" : "") + ' style="margin-top:3px"><b>' + e(c.rotulo) + '</b></label>';
if (i) {
var k = this._iaPalavras(g, h);
j += '<div style="font-size:12.5px;margin:6px 0 0 24px"><div class="muted">Hoje</div><div style="white-space:pre-wrap;border-left:3px solid #94a3b8;padding-left:8px">' + k.de + '</div>' +
'<div class="muted" style="margin-top:6px">Proposto</div><div style="white-space:pre-wrap;border-left:3px solid #16a34a;padding-left:8px">' + k.para + '</div></div>';
} else {
j += '<div style="font-size:12.5px;margin:4px 0 0 24px"><span class="muted">Hoje:</span> ' + e(g) + ' <span aria-hidden="true">→</span> <span class="muted">Proposto:</span> <b>' + e(h) + '</b></div>';
}
if (c.memoria) j += '<div class="muted" style="font-size:12px;margin:4px 0 0 24px;white-space:pre-wrap">Conta: ' + e(c.memoria) + '</div>';
if (c.motivo) j += '<div class="muted" style="font-size:12px;margin:4px 0 0 24px">Motivo da IA: ' + e(c.motivo) + '</div>';
if (c.motivoDesmarcada) j += '<div style="font-size:12px;margin:4px 0 0 24px;color:#b45309">Veio desmarcada: ' + e(c.motivoDesmarcada) + '</div>';
if (c.nota) j += '<div style="font-size:12px;margin:4px 0 0 24px;color:#1d4ed8">' + e(c.nota) + '</div>';
if (c.dependeDe && c.dependeDe.length) j += '<div class="muted" style="font-size:12px;margin:4px 0 0 24px">Depende de uma criação desta lista — desmarcar a criação desmarca esta.</div>';
return j + '</div>';
},
_iaDiffHtml: function (c) {
var d = Util.esc, e = this, f = c.res || { aceitas: [], recusadas: [], avisos: [] }, g = c.dec || {};
var h = this._IA_ROTULO_OP;
function i(t) { var u = String(t == null ? "" : t); return Object.prototype.hasOwnProperty.call(h, u) ? h[u] : (u || "?"); }
var j = Util.arr(g.perguntas), k = Util.arr(g.premissas), l = Util.arr(f.aceitas);
var m = '<div data-modal-largo="1">';
if (j.length) {
m += '<div style="border:1px solid #f59e0b;border-radius:6px;padding:8px 10px;margin-bottom:10px"><b>A IA perguntou</b> <span class="muted" style="font-size:12px">— responda num pedido novo ([Voltar ao pedido]); o que está abaixo não depende da resposta</span>' +
'<ul style="margin:6px 0 0 18px">' + j.map(function (t) { return "<li>" + d(t) + "</li>"; }).join("") + '</ul></div>';
}
if (k.length) m += '<div class="muted" style="font-size:12.5px;margin-bottom:8px"><b>A IA assumiu:</b> ' + k.map(function (t) { return d(t); }).join(" · ") + '</div>';
if (g.rotaAntiga) m += '<p class="muted" style="font-size:12.5px;margin:0 0 6px">O servidor de IA ainda é o antigo: o pedido de refinar foi pela rota antiga, e as durações passaram pela mesma conferência.</p>';
Util.arr(f.avisos).forEach(function (t) { m += '<p style="font-size:12.5px;margin:0 0 6px;color:#1d4ed8">' + d(t) + '</p>'; });
m += '<p id="ia-recado" role="alert" style="color:#b91c1c;font-weight:600;margin:0 0 6px">' + d(c.recado || "") + '</p>';
if (!l.length) m += '<p style="margin:8px 0"><b>Nenhuma mudança aproveitável nesta resposta.</b> <span class="muted">Os motivos estão abaixo — ajuste o pedido e peça de novo.</span></p>';
var n = { planilha: [], cronograma: [], documentos: [] };
l.forEach(function (t) { if (!n[t.grupo]) n[t.grupo] = []; n[t.grupo].push(t); });
var o = { planilha: "Planilha", cronograma: c.carimbo && c.carimbo.cronTipo === "plano" ? "Cronograma — plano de execução da obra" : "Cronograma", documentos: "Textos da proposta" };
Object.keys(n).forEach(function (t) {
var u = n[t];
if (!u.length) return;
m += '<h3 style="margin:12px 0 6px;font-size:14px">' + d(o[t] || t) + ' <span class="muted" style="font-weight:400">(' + u.length + ')</span></h3>';
u.forEach(function (v) { m += e._iaOpHtml(v, c); });
});
var p = Util.arr(f.recusadas);
if (p.length) {
m += '<details style="margin-top:10px"' + (l.length ? '' : ' open') + '><summary style="cursor:pointer">' + p.length + ' mudança(s) recusada(s) pelo app — não entram</summary><ul style="margin:6px 0 0 18px;font-size:12.5px">' +
p.map(function (t) { return '<li><b>' + d(i(t.op && t.op.op)) + '</b> — ' + d(t.motivo) + '</li>'; }).join("") + '</ul></details>';
}
var q = Util.arr(g.descartadas);
if (q.length || g.descartadasAlem) {
m += '<details style="margin-top:6px"' + (l.length ? '' : ' open') + '><summary style="cursor:pointer">' + (q.length + (Number(g.descartadasAlem) || 0)) + ' mudança(s) descartada(s) pelo servidor de IA</summary><ul style="margin:6px 0 0 18px;font-size:12.5px">' +
q.map(function (t) { return '<li><b>' + d(i(t && t.op)) + '</b> — ' + d(t && t.motivo) + '</li>'; }).join("") +
(g.descartadasAlem ? '<li>' + d("e mais " + g.descartadasAlem) + '</li>' : '') + '</ul></details>';
}
var r = Util.arr(g.antigoDescartadas);
if (r.length) {
m += '<details style="margin-top:6px" open><summary style="cursor:pointer">' + r.length + ' resposta(s) da rota antiga descartada(s)</summary><ul style="margin:6px 0 0 18px;font-size:12.5px">' +
r.map(function (t) { return '<li>' + d(t && t.motivo) + '</li>'; }).join("") + '</ul></details>';
}
var s = 0;
l.forEach(function (t) { if (c.marcados && c.marcados[t.idx]) s++; });
m += '<div id="ia-efeito" style="margin-top:12px;border-top:1px solid var(--linha);padding-top:8px">' + this._iaEfeitoHtml(c.efeito, s, l.length) + '</div>';
return m + '</div>';
},
_iaAlternar: function (c, d) {
var e = this._iaEd, f = this.orcAtual;
if (!e || e.fase !== "diff" || !e.res || !f) return null;
c = Math.floor(Number(c));
if (!isFinite(c)) return null;
var g = [];
Object.keys(e.marcados || {}).forEach(function (i) { if (e.marcados[i] && Number(i) !== c) g.push(Number(i)); });
if (d) g.push(c);
var h = IAEdit.fechoDesmarcar(e.res.aceitas, g);
e.marcados = {};
h.marcados.forEach(function (i) { e.marcados[i] = true; });
e.efeito = this._iaEfeitoAgora(e, f);
return { marcados: h.marcados, desmarcadosPorPai: h.desmarcadosPorPai, efeito: e.efeito, pegou: !d || !!e.marcados[c] };
},
_iaEfeitoAgora: function (c, d) {
var e = Util.arr(c.res && c.res.aceitas).filter(function (f) { return c.marcados && c.marcados[f.idx]; });
try { return IAEdit.efeito(d, e, c.efOpts || {}); } catch (f) { return null; }
},
_iaListaMotivos: function (c) {
var d = Util.arr(c);
if (!d.length) return "";
return d.slice(0, 3).map(function (e) { return String((e && e.rotulo) || "mudança") + ": " + String((e && e.motivo) || ""); }).join("; ") + (d.length > 3 ? "; e mais " + (d.length - 3) : "");
},
_iaDesfazerRotulo: function (c) {
var d = String((c && c.por) || "").trim();
return "edição da IA por " + (d ? d.slice(0, 40) : "alguém") + " em " + this._iaDia(c && c.em);
},
_iaPode: function () {
if (typeof Auth !== "undefined" && Auth.podeUsar && !Auth.podeUsar("escopoIA")) {
UI.toast("Editar com IA é recurso PRO (a mesma regra do Escopo Inteligente por IA). Faça upgrade para usar.", "erro");
return false;
}
return true;
},
iaEditarAbrir: function (c) {
c = c || {};
var d = this.orcAtual;
if (!d) return;
if (typeof IAEdit === "undefined") { UI.toast("A edição por IA não carregou neste aparelho (js/iaedit.js) — recarregue o app com Ctrl+Shift+R.", "erro"); return; }
if (!this._iaPode()) return;
if (this._iaEd && this._iaEd.fase === "enviando") { UI.toast("A IA ainda está respondendo ao pedido anterior — aguarde (no máximo 60 s).", "info"); return; }
var e = c.pronto === "refinar";
this._iaEd = { fase: "pedido", orcId: d.id, alvo: e ? "cronograma" : (c.alvo || this._iaChipPadrao(this.aba)),
pronto: e ? "refinar" : "", pedido: e ? IAEdit.PEDIDO_REFINAR : String(c.pedido || ""), recado: "", memoria: false, etapasIdx: {} };
this._iaModalPedido();
},
_iaModalPedido: function () {
var c = this, d = this._iaEd;
if (!d) return;
UI.modal("Editar com IA", this._iaPedidoHtml(d, this.orcAtual), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { c._iaCancelar(); } },
{ texto: "Enviar à IA", classe: "primary", onClick: function () { c.iaEditarEnviar(); } }
]);
},
_iaCancelar: function () {
var c = this._iaEd;
if (c) {
if (c.timer) { try { clearTimeout(c.timer); } catch (d) {} c.timer = null; }
if (c.fase === "enviando" && c.ctrl) { try { c.ctrl.abort(); } catch (d) {} }
c.fase = "cancelado";
}
this._iaEd = null;
UI.fecharModal();
},
_iaVoltarPedido: function () {
var c = this._iaEd;
if (!c) return;
c.fase = "pedido"; c.recado = "";
this._iaModalPedido();
},
_iaStatus: function (c) { var d = UI.el("ia-status"); if (d) d.textContent = String(c == null ? "" : c); },
_iaRecadoDiff: function (c) { var d = UI.el("ia-recado"); if (d) d.textContent = String(c == null ? "" : c); if (this._iaEd) this._iaEd.recado = String(c == null ? "" : c); },
_iaLerFormulario: function (c) {
var d = { alvo: null, pedido: "", memoria: false, etapaIds: [], etapasIdx: {} };
this._IA_ALVOS.forEach(function (e) { var f = UI.el("ia-alvo-" + e[0]); if (f && f.checked) d.alvo = e[0]; });
d.pedido = String((UI.el("ia-pedido") || {}).value || "");
d.memoria = !!(UI.el("ia-memoria") || {}).checked;
((c && c.etapas) || []).forEach(function (e, f) {
var g = UI.el("ia-etapa-" + f);
if (g && g.checked && e && e.id != null) { d.etapaIds.push(e.id); d.etapasIdx[f] = true; }
});
return d;
},
_iaPreparar: function (c, d) {
var e = d.alvo || "planilha", f = null, g = null, h = null, i = c.atualizadoEm || null, j = "orc";
if (e === "cronograma") {
var k = null;
try { k = this._cronoAlvo(); } catch (o) { k = null; }
if (k && k.tipo === "plano" && k.plano) { f = k.cron; g = k.plano; h = k.obra || null; j = "plano"; i = k.plano.atualizadoEm || null; }
}
var l = "ia" + (this._iaSeq = (this._iaSeq || 0) + 1) + "-" + Date.now().toString(36);
var m = IAEdit.contexto(c, (e === "documentos" && d.memoria) ? "memoria" : e, d.pedido,
{ etapaIds: d.etapaIds && d.etapaIds.length ? d.etapaIds : null, reqId: l, cronAlvo: f });
if (!m || !m.ok) {
var n = String((m && m.erro) || "não consegui montar o pedido");
if (/escolha as etapas/.test(n)) n += " — marque as etapas em “Etapas deste pedido”, logo abaixo, ou cite-as no texto (ex.: etapas 2 a 4)";
return { ok: false, erro: n.charAt(0).toUpperCase() + n.slice(1) + ". Nada foi enviado." };
}
return { ok: true, ctx: m, carimbo: { orcId: c.id, reqId: l, atualizadoEm: i, snapshot: m.snapshot, alvo: e, cronTipo: j,
planoId: g ? g.id : null, obraNome: h ? String(h.nome || "") : "" } };
},
_iaPost: function (c, d, e) {
var f = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "http://localhost:3041";
return fetch(f + c, { method: "POST", headers: { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") },
body: JSON.stringify(d), signal: e ? e.signal : undefined })
.then(function (g) {
var h = (g && typeof g.status === "number") ? g.status : 200;
return g.json().then(function (i) { return { status: h, j: i }; }, function () { return { status: h, j: {} }; });
});
},
_iaEsperar: function (c, d, e, f) {
var g = this, h = c.carimbo.reqId, i = null;
try { if (typeof AbortController !== "undefined") i = new AbortController(); } catch (l) { i = null; }
c.ctrl = i; c.fase = "enviando";
function j() { return g._iaEd === c && c.fase === "enviando" && c.carimbo && c.carimbo.reqId === h; }
function k() { if (c.timer) { try { clearTimeout(c.timer); } catch (l) {} c.timer = null; } if (c.fase === "enviando") c.fase = "pedido"; }
c.timer = setTimeout(function () {
if (!j()) return;
k();
try { if (i) i.abort(); } catch (l) {}
g._iaFalha(c, g._iaErroRecado("prazo"));
}, this._IA_PRAZO_MS);
this._iaPost(d, e, i).then(function (l) {
if (!j()) return;
k();
try { f(l); } catch (m) { g._iaFalha(c, "Não consegui montar a conferência da resposta (" + String((m && m.message) || m).slice(0, 120) + ") — nada foi alterado."); }
}, function () {
if (!j()) return;
k();
g._iaFalha(c, g._iaErroRecado("offline"));
});
},
iaEditarEnviar: function () {
var c = this._iaEd, d = this.orcAtual, e = this;
if (!c || !d || c.orcId !== d.id || typeof IAEdit === "undefined") return;
if (c.fase === "enviando") { this._iaStatus("A IA ainda está respondendo a este pedido — aguarde (no máximo 60 s)."); return; }
if (!this._iaPode()) return;
var f = this._iaLerFormulario(d);
if (f.alvo) c.alvo = f.alvo;
f.alvo = c.alvo;
c.pedido = f.pedido; c.memoria = f.memoria; c.etapasIdx = f.etapasIdx;
var g = this._iaPreparar(d, f);
if (!g.ok) { c.recado = g.erro; this._iaStatus(g.erro); return; }
c.carimbo = g.carimbo; c.recado = "";
var h = f.pedido;
this._iaStatus("Enviando à IA… (até 60 s)");
this._iaEsperar(c, "/ia/editar", g.ctx.corpo, function (i) {
var j = e._iaDecidir(i.status, i.j, { reqId: c.carimbo.reqId, pronto: c.pronto, alvo: c.alvo, pedido: h });
if (j.tipo === "antigo") { e._iaRotaAntiga(c); return; }
if (j.tipo === "erro") { e._iaFalha(c, j.recado); return; }
e._iaMostrarDiff(c, j);
});
},
_iaFalha: function (c, d) {
if (c.fase === "enviando") c.fase = "pedido";
c.recado = d;
if (this._iaEd === c && UI.el("ia-pedido")) { this._iaStatus(d); return; }
UI.toast(d, "erro");
},
_iaAvisoDiff: function (c) {
var d = !!UI.el("ia-recado");
this._iaRecadoDiff(c);
if (!d) UI.toast(c, "erro");
},
_iaDescartar: function (c, d) {
if (this._iaEd === c) this._iaEd = null;
UI.toast(d, "info");
},
_iaRotaAntiga: function (c) {
var d = this, e = this.orcAtual, f = null, g = null;
if (!e || e.id !== c.orcId) { this._iaDescartar(c, "A resposta da IA chegou depois que você saiu do orçamento — nada foi alterado."); return; }
try { f = this._cronoAlvo(); } catch (j) { f = null; }
if (!f || (f.tipo === "plano") !== (c.carimbo.cronTipo === "plano")) { this._iaFalha(c, "O cronograma desta aba mudou enquanto a IA respondia — peça de novo. Nada foi alterado."); return; }
try { g = Cronograma.estimar(f.orc); } catch (j) { g = null; }
if (!g) { this._iaFalha(c, "Não consegui calcular o cronograma para o pedido pela rota antiga — nada foi alterado."); return; }
var h = (f.orc.etapas || []).map(function (j, k) {
var l = g.etapas[k] || {};
return { i: k, id: j.id, nome: j.nome, categoria: l.categoriaNome, duracaoAtual: l.duracao,
itens: (j.itens || []).slice(0, 15).map(function (m) { return { descricao: m.descricao, quantidade: m.quantidade, unidade: m.unidade }; }) };
});
var i = h.map(function (j) { return j.id; });
c.carimbo.reqId = c.carimbo.reqId + "-antigo";
this._iaStatus("O servidor de IA ainda é o antigo — mandando o pedido de refinar pela rota antiga… (até 60 s)");
this._iaEsperar(c, "/ia/cronograma", { etapas: h, equipes: (g.params && g.params.equipes) || 1 }, function (j) {
if (j.status !== 200) { d._iaFalha(c, d._iaErroRecado(j.status, j.j)); return; }
if (!j.j || j.j.ok === false || !Array.isArray(j.j.etapas)) {
d._iaFalha(c, "A IA (rota antiga) não devolveu durações" + (j.j && j.j.error ? " (" + String(j.j.error).slice(0, 200) + ")" : "") + " — nada foi alterado.");
return;
}
var k = IAEdit.deCronogramaAntigo(j.j, { etapaIds: i, snapshot: c.carimbo.snapshot });
if (k.erro) { d._iaFalha(c, "A IA (rota antiga): " + k.erro + " — nada foi alterado."); return; }
d._iaMostrarDiff(c, { tipo: "diff", ops: k.ops, descartadas: [], antigoDescartadas: k.descartadas, perguntas: [], premissas: [], rotaAntiga: true });
});
},
_iaObraComDiario: function (c) {
try {
var d = (typeof UI !== "undefined" && UI._cronoObraInfo) ? UI._cronoObraInfo(c) : null, e = {}, f = false;
Util.arr(d && d.obras).forEach(function (g) { var h = g && (g.obra || g); if (h && h.id) { e[h.id] = true; f = true; } });
if (!f) return false;
return Util.arr(Store.listar(Auth.empresaId(), "rdo")).some(function (g) { return g && e[g.obraId]; });
} catch (g) { return false; }
},
_iaValidar: function (c, d, e) {
var f = {};
if (c.carimbo.cronTipo === "plano") {
var g = null;
try { g = this._cronoAlvo(); } catch (h) { g = null; }
if (!g || g.tipo !== "plano" || !g.plano || g.plano.id !== c.carimbo.planoId) {
return { erro: "O cronograma que a IA recebeu era o plano de execução da obra, e esta aba não está mais nele — peça de novo. Nada foi alterado." };
}
f.cronAlvo = g.cron;
}
f.obraComDiario = this._iaObraComDiario(d);
return { res: IAEdit.validar(d, e, c.carimbo.snapshot, f), efOpts: { cronAlvo: f.cronAlvo || null } };
},
_iaMostrarDiff: function (c, d) {
var e = this.orcAtual;
if (!e || e.id !== c.orcId) { this._iaDescartar(c, "A resposta da IA chegou depois que você saiu do orçamento — nada foi alterado. Abra o orçamento e peça de novo."); return; }
if (!UI.el("ia-pedido")) { this._iaDescartar(c, "A resposta da IA chegou depois que você fechou o pedido — nada foi alterado. Peça de novo se quiser."); return; }
var f = this._iaValidar(c, e, d.ops);
if (f.erro) { this._iaFalha(c, f.erro); return; }
c.dec = d; c.ops = d.ops; c.res = f.res; c.efOpts = f.efOpts; c.recado = "";
var g = [];
f.res.aceitas.forEach(function (i) { if (i.marcadaPorPadrao) g.push(i.idx); });
var h = IAEdit.fechoDesmarcar(f.res.aceitas, g);
c.marcados = {};
h.marcados.forEach(function (i) { c.marcados[i] = true; });
c.efeito = this._iaEfeitoAgora(c, e);
c.fase = "diff";
this._iaModalDiff(c);
},
_iaModalDiff: function (c) {
var d = this, e = this.orcAtual;
var f = c.carimbo.cronTipo !== "plano" && !!(e && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(e));
var g = [{ texto: "Cancelar", classe: "ghost", onClick: function () { d._iaCancelar(); } },
{ texto: "Voltar ao pedido", classe: "ghost", onClick: function () { d._iaVoltarPedido(); } }];
if (Util.arr(c.res && c.res.aceitas).length) {
g.push(f
? { texto: "Criar revisão e aplicar nela", classe: "success", onClick: function () { d.iaEditarRevisao(); } }
: { texto: "Aplicar selecionadas", classe: "primary", onClick: function () { d.iaEditarAplicar(); } });
}
UI.modal("Editar com IA — confira antes de aplicar", this._iaDiffHtml(c), g);
},
_iaAlternarTela: function (c, d) {
var e = this._iaAlternar(c, d), f = this._iaEd;
if (!e || !f) return;
Util.arr(f.res.aceitas).forEach(function (h) { var i = UI.el("ia-chk-" + h.idx); if (i) i.checked = !!f.marcados[h.idx]; });
var g = UI.el("ia-efeito");
if (g) g.innerHTML = this._iaEfeitoHtml(f.efeito, e.marcados.length, f.res.aceitas.length);
this._iaRecadoDiff(e.pegou ? "" : "Essa mudança depende de uma criação desmarcada — marque a criação primeiro.");
},
_iaLerDisco: function (c) {
var d = null;
try { d = Auth.empresaId(); } catch (h) { return null; }
if (c.cronTipo === "plano") {
var e = null;
try { e = Store.listar(d, (typeof CronoBase !== "undefined" && CronoBase.ENTIDADE) || "crono_obra"); } catch (h) { return null; }
if (!Array.isArray(e)) return null;
for (var f = 0; f < e.length; f++) if (e[f] && e[f].id === c.planoId) return { existe: true, atualizadoEm: e[f].atualizadoEm || null, iaEm: (e[f].iaEdicao && e[f].iaEdicao.em) || null };
return { existe: false };
}
var g = null;
try { g = Store.obterOrcamento(d, c.orcId); } catch (h) { return null; }
return g ? { existe: true, atualizadoEm: g.atualizadoEm || null, iaEm: (g.iaEdicao && g.iaEdicao.em) || null } : { existe: false };
},
_iaCarimbo: function (c) {
return { em: Util.agoraISO(), por: this._cronoPor(), pedido: (c.carimbo && c.carimbo.snapshot && c.carimbo.snapshot.pedido) || c.pedido, alvo: c.alvo };
},
_iaPorqueNaoGravou: function (c, d) {
var e = (d && d.leu) || "a IA o leu", f = (d && d.refazer) || "peça de novo";
var g = false, h = true;
try { g = !!this._trialBloqueado(); } catch (i) { g = false; }
try { h = !(typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin()); } catch (i) { h = true; }
if (g) return "este aparelho está em modo demonstração ou com a licença suspensa — ative a licença em 🔑";
if (c) return "o motivo está no aviso ao pé da tela";
try {
if (typeof Store !== "undefined" && Store.ultimaRecusa) {
if (Store.ultimaRecusa.tipo === "corrompido") return "a lista de orçamentos deste aparelho está ilegível (arquivo corrompido) e nada é gravado nela até restaurar o backup — veja o aviso na lista de orçamentos";
return Store.ultimaRecusa.tipo === "incerto"
? "não consegui conferir se este orçamento foi alterado em outra janela (ou em outro aparelho) — recarregue o app (F5)"
: "este orçamento foi alterado em outra janela (ou em outro aparelho) depois que " + e + " — feche este quadro, confira o que está salvo e " + f;
}
} catch (i) {}
return h ? "o armazenamento deste aparelho recusou (cheio?) — faça 💾 Backup e veja o que ocupa espaço em 🗂 Tabelas › Saúde do armazenamento"
: "o armazenamento deste aparelho recusou (cheio?) — avise o administrador da conta";
},
_iaRestaurar: function (c, d) {
if (!c || !d) return;
var e = JSON.parse(d), f;
for (f in c) if (Object.prototype.hasOwnProperty.call(c, f)) delete c[f];
for (f in e) if (Object.prototype.hasOwnProperty.call(e, f)) c[f] = e[f];
},
iaEditarAplicar: function () {
var c = this._iaEd, d = this.orcAtual, e;
if (!c || c.fase !== "diff" || !c.res) return;
if (!d || d.id !== c.orcId) { UI.fecharModal(); this._iaDescartar(c, "Você saiu do orçamento que fez o pedido — nada foi aplicado."); return; }
var f = c.res.aceitas.filter(function (q) { return c.marcados && c.marcados[q.idx]; });
if (!f.length) { this._iaRecadoDiff("Nenhuma mudança marcada — marque as que quer aplicar."); return; }
var g = this._iaConferirDisco(c.carimbo, this._iaLerDisco(c.carimbo), d.atualizadoEm);
if (!g.ok) { this._iaAvisoDiff(g.recado); return; }
var h = c.carimbo.cronTipo === "plano", i = null, j = {};
if (!h && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(d)) {
c.recado = "Este orçamento foi aprovado enquanto você conferia — o aprovado não muda; use [Criar revisão e aplicar nela].";
this._iaModalDiff(c);
return;
}
if (h) {
try { i = this._cronoAlvo(); } catch (q) { i = null; }
if (!i || i.tipo !== "plano" || !i.plano || i.plano.id !== c.carimbo.planoId) {
e = "O cronograma desta aba não é mais o plano de execução que a IA recebeu — peça de novo. Nada foi aplicado.";
this._iaAvisoDiff(e); return;
}
j = { cronAlvo: i.cron, destinoDesfazer: i.plano };
}
var k = null;
if (!h) {
try { k = this._cronoAlvo(); } catch (q) { k = null; }
if (!k || k.tipo !== "orc" || k.orc !== d) k = null;
}
var l = JSON.stringify(d), m = i ? JSON.stringify(i.plano) : null, n;
try { n = IAEdit.aplicar(d, f, this._iaCarimbo(c), j); }
catch (q) {
this._iaRestaurar(d, l); if (i) this._iaRestaurar(i.plano, m);
n = { erro: "falhou ao aplicar (" + String((q && q.message) || q).slice(0, 120) + ")" };
}
if (n.erro) {
e = /nada foi/i.test(n.erro) ? n.erro.charAt(0).toUpperCase() + n.erro.slice(1) + "." : "Nada foi aplicado: " + n.erro + ".";
this._iaAvisoDiff(e); return;
}
if (!n.n) { e = "Nada foi aplicado — " + (this._iaListaMotivos(n.naoAplicadas) || "nenhuma das marcadas passou na conferência final") + "."; this._iaAvisoDiff(e); return; }
var o = "Edição pela IA (" + n.n + " mudança" + (n.n === 1 ? "" : "s") + ")";
var p = h ? i.salvar({ daIA: true, origem: "ia", resumo: o })
: (k ? k.salvar({ daIA: true, semBackupModal: true, origem: "ia", resumo: o }) : this.persistir({ daIA: true, semBackupModal: true }));
if (!p) {
this._iaRestaurar(d, l); if (i) this._iaRestaurar(i.plano, m);
e = "A IA aplicaria " + n.n + " mudança(s), mas NADA foi gravado: " + this._iaPorqueNaoGravou(h) + ". " +
(h ? "O plano de execução" : "O orçamento") + " ficou como estava, e as mudanças continuam aqui — resolva e clique de novo em Aplicar.";
c.recado = e;
if (UI.el("ia-recado")) this._iaRecadoDiff(e); else this._iaModalDiff(c);
return;
}
try { this.backupAuto({ urgente: true }); } catch (q) {}
this._iaEd = null;
UI.fecharModal();
this.render();
this._iaResultado(n, h ? (c.carimbo.obraNome || "desta obra") : "", false);
},
_iaResultado: function (c, d, e) {
var f = Util.arr(c.naoAplicadas);
if (!e) {
var g = c.n + " mudança(s) da IA aplicada(s)" + (d ? " no plano de execução da obra " + d : "") + ".";
if (f.length) g += " " + f.length + " não entrou(aram) — veja a lista.";
var h = String(c.semDesfazer || "");
g += h ? " " + h.charAt(0).toUpperCase() + h.slice(1) : " Para voltar: Desfazer edição da IA, na barra do orçamento.";
UI.toast(g, (f.length || c.semDesfazer) ? "info" : "ok");
}
if (!f.length && !c.semDesfazer) return;
UI.modal("Editar com IA — aplicado com ressalvas",
'<p style="margin-top:0">' + Util.esc(c.n + " mudança(s) aplicada(s).") + '</p>' +
(c.semDesfazer ? '<p style="color:#b91c1c">' + Util.esc(c.semDesfazer) + '</p>' : '') +
(f.length ? '<p><b>Não entraram:</b></p><ul style="margin:6px 0 0 18px;font-size:12.5px">' +
f.map(function (i) { return "<li><b>" + Util.esc((i && i.rotulo) || "mudança") + "</b> — " + Util.esc(i && i.motivo) + "</li>"; }).join("") + "</ul>" : ""),
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
},
iaEditarRevisao: function () {
var c = this._iaEd, d = this.orcAtual, e;
if (!c || c.fase !== "diff" || !c.res) return;
if (!d || d.id !== c.orcId) { UI.fecharModal(); this._iaDescartar(c, "Você saiu do orçamento que fez o pedido — nada foi aplicado."); return; }
var f = [];
Object.keys(c.marcados || {}).forEach(function (s) { if (c.marcados[s]) f.push(Number(s)); });
if (!f.length) { this._iaRecadoDiff("Nenhuma mudança marcada — marque as que quer levar para a revisão."); return; }
var g = this._iaConferirDisco(c.carimbo, this._iaLerDisco(c.carimbo), d.atualizadoEm);
if (!g.ok) { this._iaAvisoDiff(g.recado); return; }
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var h = Auth.empresaId();
try {
var i = Auth.limite("limiteOrcamentos"), j = Store.listarOrcamentos(h).length;
if (i && j >= i) {
e = "Limite de " + i + " orçamento(s) do seu plano atingido — a revisão é um orçamento novo. Nada foi criado; as mudanças continuam aqui.";
this._iaAvisoDiff(e); return;
}
} catch (s) {}
var k = Orcamento.novaRevisao(d, Util.agoraISO());
if (!k) { e = "Não consegui montar a revisão deste orçamento — nada foi criado."; this._iaAvisoDiff(e); return; }
var l = JSON.parse(JSON.stringify(c.carimbo.snapshot));
l.orcId = k.id;
var m = IAEdit.validar(k, c.ops, l, {});
var n = IAEdit.fechoDesmarcar(m.aceitas, f), o = {};
n.marcados.forEach(function (s) { o[s] = true; });
var p = m.aceitas.filter(function (s) { return o[s.idx]; });
var q = f.filter(function (s) { return !o[s]; }).map(function (s) {
var t = m.recusadas.filter(function (v) { return v.idx === s; })[0], u = c.res.aceitas.filter(function (v) { return v.idx === s; })[0];
return { rotulo: u ? u.rotulo : "mudança " + (s + 1), motivo: t ? t.motivo : "depende de uma criação que não passou na revisão" };
});
if (!p.length) {
e = "Na revisão, nenhuma das mudanças marcadas passou de novo pela conferência — nada foi criado. " + this._iaListaMotivos(q);
this._iaAvisoDiff(e); return;
}
var r = IAEdit.aplicar(k, p, this._iaCarimbo(c), {});
if (r.erro || !r.n) {
e = "Nada foi aplicado na revisão (" + (r.erro || this._iaListaMotivos(r.naoAplicadas) || "nenhuma passou") + ") — nada foi criado.";
this._iaAvisoDiff(e); return;
}
try { this._materializarSeExec(k); } catch (s) {}
if (!Store.salvarOrcamento(h, k)) {
e = (Store.ultimaRecusa && Store.ultimaRecusa.tipo === "corrompido"
? "A revisão NÃO foi gravada — a lista de orçamentos deste aparelho está ilegível (arquivo corrompido); veja o aviso na lista de orçamentos."
: Store.ultimaRecusa
? "A revisão NÃO foi gravada — não consegui conferir o armazenamento deste aparelho (recarregue o app, F5)."
: "A revisão NÃO foi gravada — o armazenamento deste aparelho recusou (cheio?).") + " Nada foi criado; o aprovado continua intacto.";
this._iaAvisoDiff(e); return;
}
this._avisouTravado = null;
this._iaEd = null;
UI.fecharModal();
this.abrirOrcamento(k.id);
try { this.backupAuto({ urgente: true }); } catch (s) {}
r.naoAplicadas = q.concat(Util.arr(r.naoAplicadas));
UI.toast("Revisão " + k.numero + " criada a partir do aprovado " + (d.numero || "") + ", com " + r.n + " mudança(s) da IA — o aprovado continua intacto. Para voltar: Desfazer edição da IA.", "ok");
this._iaResultado(r, "", true);
},
_iaDesfazerVale: function (c, d, e) {
var f = " Nada foi desfeito.";
if (d === null || d === undefined) return { ok: false, recado: "Não consegui ler este orçamento no armazenamento deste aparelho — recarregue o app." + f };
if (!d.existe) return { ok: false, recado: "Este orçamento não está mais neste aparelho (apagado em outro?) — volte à lista de orçamentos." + f };
if (String(d.atualizadoEm || "") !== String(e || "")) {
return { ok: false, recado: "Este orçamento mudou em outro aparelho depois da edição da IA — o desfazer não vale mais (voltaria por cima do que foi feito lá). Reabra o orçamento para ver a versão atual." + f };
}
if (!d.iaEm || !c || String(d.iaEm) !== String(c.em || "")) {
return { ok: false, recado: "A edição da IA já não está no orçamento gravado (houve edição depois dela) — o desfazer não vale mais. Reabra o orçamento." + f };
}
return { ok: true };
},
_iaDesfazerInfo: function (c) {
if (!c) return null;
var d = !!(typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(c));
if (!d && c.iaEdicao && Array.isArray(c.iaEdicao.inversos)) {
var e = this._iaDesfazerVale(c.iaEdicao, this._iaLerDisco({ orcId: c.id }), c.atualizadoEm);
return { ed: c.iaEdicao, destino: "orcamento", vale: e.ok, recado: e.recado || "" };
}
var f = !!(this._cronoEditaPlano && typeof this._cronoEditaPlano === "object" && this._cronoEditaPlano[c.id] === true);
if ((!d && !f) || c !== this.orcAtual) return null;
var g = null;
try { g = this._cronoAlvo(); } catch (h) { g = null; }
if (g && g.tipo === "plano" && g.plano && g.plano.iaEdicao && Array.isArray(g.plano.iaEdicao.inversos)) return { ed: g.plano.iaEdicao, destino: "plano", obra: g.obra || null, vale: true };
return null;
},
_iaDesfazerBotao: function (c) {
var d = null;
try { d = this._iaDesfazerInfo(c); } catch (f) { d = null; }
if (!d || d.vale === false) return "";
var e = this._iaDesfazerRotulo(d.ed) + (d.destino === "plano" ? " (plano de execução da obra)" : "");
return '<button class="btn sm" data-acao="ia-desfazer" title="' + Util.esc("Desfazer a " + e + " — volta o que ainda está como a IA deixou; o que você mexeu depois fica") + '">' +
'↶ Desfazer edição da IA <span class="muted" style="font-size:11px;font-weight:400">· ' + Util.esc(e.replace(/^edição da IA /, "")) + '</span></button>';
},
iaDesfazer: function () {
var c = this.orcAtual, d = this;
if (!c || typeof IAEdit === "undefined") return;
var e = this._iaDesfazerInfo(c);
if (!e) { UI.toast("Não há edição da IA para desfazer neste orçamento — o desfazer some na sua primeira edição depois da IA, na aprovação e ao gerar a proposta.", "info"); return; }
if (e.vale === false) { this.render(); UI.toast(e.recado, "erro"); return; }
var f = this._iaDesfazerRotulo(e.ed), g = {}, h = [];
e.ed.inversos.forEach(function (i) { var j = String((i && i.r) || ""); if (j && !g[j]) { g[j] = 1; h.push(j); } });
UI.modal("Desfazer edição da IA",
'<p style="margin-top:0">' + Util.esc(f.charAt(0).toUpperCase() + f.slice(1) + (e.destino === "plano" ? ", no plano de execução da obra" : "") + ".") + '</p>' +
'<p class="muted" style="font-size:12.5px">Volta só o que ainda está como a IA deixou. O que você mexeu depois fica como está, e o recado do fim diz o quê.</p>' +
(h.length ? '<ul style="margin:6px 0 0 18px;font-size:12.5px">' + h.slice(0, 15).map(function (i) { return "<li>" + Util.esc(i) + "</li>"; }).join("") +
(h.length > 15 ? "<li>" + Util.esc("e mais " + (h.length - 15)) + "</li>" : "") + "</ul>" : ""),
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Desfazer", classe: "danger", onClick: function () { d._iaDesfazerAgora(); } }]);
},
_iaDesfazerAgora: function () {
var c = this.orcAtual;
if (!c || typeof IAEdit === "undefined") return;
var d = this._iaDesfazerInfo(c);
if (!d) { UI.fecharModal(); UI.toast("A edição da IA já não está disponível para desfazer — nada mudou.", "info"); return; }
if (d.vale === false) { UI.fecharModal(); this.render(); UI.toast(d.recado, "erro"); return; }
var e = this._cronoPor(), f, g, h = null;
if (d.destino === "plano") {
try { h = this._cronoAlvo(); } catch (k) { h = null; }
if (!h || h.tipo !== "plano" || !h.plano) { UI.fecharModal(); UI.toast("O plano de execução da obra não está aberto nesta aba — nada foi desfeito.", "erro"); return; }
g = JSON.stringify(h.plano);
f = IAEdit.desfazer(h.orc, { cronAlvo: h.cron, destinoDesfazer: h.plano, por: e });
} else {
g = JSON.stringify(c);
f = IAEdit.desfazer(c, { por: e });
}
if (f.erro) { UI.fecharModal(); UI.toast("Nada foi desfeito: " + f.erro + ".", "erro"); return; }
UI.fecharModal();
var i = h ? h.salvar({ daIA: true }) : this.persistir({ daIA: true });
if (!i) {
this._iaRestaurar(h ? h.plano : c, g);
this.render();
UI.toast("O desfazer NÃO foi gravado (veja o aviso) — " + (h ? "o plano de execução" : "o orçamento") + " ficou como estava, e o botão Desfazer continua.", "erro");
return;
}
UI.fecharModal(); this.render();
var j = Util.arr(f.naoRevertidas);
if (!j.length) { UI.toast("Edição da IA desfeita: " + f.revertidas + " mudança(s) revertida(s).", "ok"); return; }
UI.toast((f.revertidas ? f.revertidas + " mudança(s) revertida(s); " : "Nada voltou: ") + j.length + " mudança(s) ficou(aram) como está(ão), porque foram mexidas depois da IA — veja a lista.", f.revertidas ? "info" : "erro");
UI.modal("Edição da IA desfeita — com ressalvas",
'<p style="margin-top:0">' + Util.esc(f.revertidas + " mudança(s) voltaram. Estas ficaram como estão:") + '</p><ul style="margin:6px 0 0 18px;font-size:12.5px">' +
j.map(function (k) { return "<li><b>" + Util.esc((k && k.rotulo) || "mudança") + "</b> — " + Util.esc(k && k.motivo) + "</li>"; }).join("") + "</ul>",
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
},
_iaLimparNaProposta: function () {
var c = this.orcAtual;
if (!c || !c.iaEdicao || typeof IAEdit === "undefined") return;
var d = c.iaEdicao;
IAEdit.limparDesfazer(c);
if (!(Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(c))) {
var e = null, f = null;
try { e = Auth.empresaId(); f = Store.obterOrcamento(e, c.id); } catch (h) { f = null; }
if (f && f.iaEdicao && f.iaEdicao.em === d.em && String(f.atualizadoEm || "") === String(c.atualizadoEm || "")) {
IAEdit.limparDesfazer(f);
var g = null;
try { g = Store.salvarOrcamento(e, f); } catch (h) { g = null; }
if (g) c.atualizadoEm = f.atualizadoEm;
}
}
try { this.render(); } catch (h) {}
},
escanearPastaUI: function () {
var c = this;
var d = ((UI.el("scan-pasta") || {}).value || "").trim();
var e = (UI.el("scan-uf") || {}).value || "";
var f = (UI.el("scan-mes") || {}).value || "";
var g = !!((UI.el("scan-deson") || {}).checked);
if (!d) { UI.toast("Informe o nome da pasta (dentro do projeto do ERP).", "erro"); return; }
UI.toast("Escaneando '" + d + "' (pode levar ~30s)…", "ok");
Atualizacao.escanearPasta(d, e, f, g).then(function (h) {
var i = h.carregadas.map(function (j) { return j.fonte + " " + j.total.toLocaleString("pt-BR"); }).join(" · ");
UI.toast("Importado: " + i + " (" + h.mes + "/" + h.uf + ")" + (h.persistido ? "" : " — " + h.gravErro), "ok");
c.abrirTabelas();
}).catch(function (h) { UI.toast("Falhou: " + h.message + " (o backend/ERP está ligado?)", "erro"); });
},
instalarApp: function () {
var c = a.OPR_INSTALL && a.OPR_INSTALL.prompt;
if (c) {
try {
a.OPR_INSTALL.prompt();
a.OPR_INSTALL = null;
return;
} catch (j) { }
}
var d = String(navigator.userAgent || "");
var e = /Macintosh/.test(d) && navigator.maxTouchPoints > 1;
var f = /iPad|iPhone|iPod/.test(d) || e;
var g = /Safari/.test(d) && !/Chrome|Chromium|Edg|OPR|Brave/.test(d);
var h = /Macintosh|Mac OS X/.test(d) && !e;
var i;
if (f) {
i = '<ol style="margin:0;padding-left:20px;line-height:1.9">' +
"<li>Toque no botão <b>Compartilhar</b> (o quadrado com a seta para cima), na barra do Safari.</li>" +
"<li>Role a lista e toque em <b>Adicionar à Tela de Início</b>.</li>" +
"<li>Confirme em <b>Adicionar</b>.</li></ol>" +
'<p class="muted" style="font-size:12.5px;margin:10px 0 0">Precisa ser pelo <b>Safari</b> — Chrome e Firefox no iPhone não têm essa opção, é limitação do sistema, não do OrçaPRO.</p>';
} else if (h && g) {
i = '<ol style="margin:0;padding-left:20px;line-height:1.9">' +
"<li>No menu de cima, abra <b>Arquivo</b>.</li>" +
"<li>Clique em <b>Adicionar ao Dock…</b>.</li>" +
"<li>Confirme em <b>Adicionar</b>.</li></ol>" +
'<p class="muted" style="font-size:12.5px;margin:10px 0 0">Essa opção existe no <b>Safari 17 ou mais novo</b> (macOS Sonoma em diante). Em Mac mais antigo, use o <b>Chrome</b> ou o <b>Edge</b>: eles instalam pelo ícone que aparece na barra de endereço.<br><b>O instalador .exe é do Windows e não roda no Mac</b> — no Mac o OrçaPRO é instalado assim, pelo próprio navegador.</p>';
} else if (h) {
i = '<ol style="margin:0;padding-left:20px;line-height:1.9">' +
"<li>Procure o ícone de <b>instalar</b> na barra de endereço (um monitor com uma seta), à direita.</li>" +
"<li>Ou abra o menu do navegador e clique em <b>Instalar OrçaPRO IA…</b>.</li>" +
"<li>Confirme.</li></ol>" +
'<p class="muted" style="font-size:12.5px;margin:10px 0 0"><b>O instalador .exe é do Windows e não roda no Mac</b> — no Mac o OrçaPRO é instalado assim, pelo próprio navegador.</p>';
} else {
i = '<ol style="margin:0;padding-left:20px;line-height:1.9">' +
"<li>Abra o menu do navegador (os três pontinhos).</li>" +
"<li>Toque em <b>Instalar aplicativo</b> ou <b>Adicionar à tela inicial</b>.</li>" +
"<li>Confirme.</li></ol>" +
'<p class="muted" style="font-size:12.5px;margin:10px 0 0">Se a opção não aparecer, o navegador pode não suportar — o OrçaPRO continua funcionando normalmente pelo endereço de sempre.</p>';
}
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("baixar", 15) : "") + " Instalar o OrçaPRO como aplicativo",
'<p style="margin:0 0 12px">Instalado, ele ganha <b>ícone na tela inicial</b>, abre em <b>tela cheia</b> (sem a barra do navegador) e <b>funciona offline</b> — o que na obra, com internet ruim, é a diferença entre trabalhar e esperar.</p>' + i,
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
},
_podeBases: function () {
if (typeof Auth === "undefined" || !Auth.ehAdmin) return true;
return Auth.ehAdmin();
},
_recusaBases: function (c) {
try { UI.toast(c + " altera a base de preço da empresa inteira. Só o administrador da conta pode fazer isso.", "erro"); } catch (d) {}
return false;
},
abrirTabelas: function () {
if (typeof Atualizacao !== "undefined" && Atualizacao.statusServidor && !Atualizacao._ultimoStatus) {
var c = this;
Atualizacao.statusServidor().then(function () {
if (document.querySelector("#modal-bg [data-instalar]")) c.abrirTabelas();
}).catch(function () {});
}
if (!this._basesDisco && this._carregarEstados) {
var d = this;
this._carregarEstados().then(function () {
if (d._basesDisco && document.querySelector("#modal-bg [data-instalar]")) d.abrirTabelas();
}).catch(function () {});
}
var e = this;
var f = UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("tabela", 15) : "") + " Tabelas de Preço (multi-base)", UI.renderTabelas(Bases.lista()), [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Importar base", classe: "primary", onClick: function () { e.importarBase(); } }
]);
var g = f && f.querySelector(".modal"); if (g) g.style.maxWidth = "740px";
try {
var h = Auth.empresaId(), i = Store.saude(h), j = function (k) {
var l = document.getElementById("tab-saude");
if (l && UI.renderSaudeArmazenamento) l.innerHTML = UI.renderSaudeArmazenamento(i, k);
};
j(null);
if (Store.espaco) Store.espaco().then(j, function () {});
} catch (k) {}
},
importarBase: function () {
if (!this._podeBases()) { this._recusaBases("Importar uma tabela de preço"); return; }
var c = this;
var d = (UI.el("tab-fonte") || {}).value || "PROPRIA";
var e = (UI.el("tab-uf") || {}).value || "";
var f = UI.el("tab-file");
var g = f && f.files && f.files[0];
var h = function (j, k) {
var l = Bases.importarTexto(d, j, k, { uf: e });
if (!l.ok) { UI.toast("Importação falhou: " + l.erro, "erro"); return; }
var m = Bases.persistir(Auth.empresaId());
UI.toast(l.total.toLocaleString("pt-BR") + " itens de " + l.fonte + " importados" + (m.ok ? "." : " — " + m.erro), m.ok ? "ok" : "erro");
c.abrirTabelas();
};
if (g && /\.(xlsx|xls)$/i.test(g.name)) {
UI.toast("Lendo a planilha da base…", "ok");
c._lerPlanilha(g, function (j, k) {
if (k || !j || !j.length) { UI.toast("Não consegui ler a planilha: " + (k || "vazia"), "erro"); return; }
var l = c._baseItensDaMatriz(j, d);
if (!l.length) { UI.toast("Nenhum item de preço reconhecido (preciso de código/descrição + custo).", "erro"); return; }
var m = c._ultimaBaseMeta || {};
Bases.registrar(d, { dados: l, uf: e, mes: m.competencia || undefined });
var n = Bases.persistir(Auth.empresaId());
var o = l.filter(function (p) { return !(p.custoUnitario > 0); }).length;
UI.toast(l.length.toLocaleString("pt-BR") + " itens de " + String(d).toUpperCase() + " importados da planilha" +
(m.competencia ? " (competência " + m.competencia + ")" : "") +
(m.bdiIncluso > 0 ? " — preços publicados com BDI " + m.bdiIncluso + "%: gravado o custo direto (sem BDI)" : "") +
(o ? " — " + o + " sem preço (só catálogo)" : "") +
(n.ok ? "." : " — " + n.erro), n.ok ? "ok" : "erro");
c.abrirTabelas();
});
return;
}
if (g) { var i = new FileReader(); i.onload = function () { h(i.result, g.name); }; i.onerror = function () { UI.toast("Falha ao ler arquivo.", "erro"); }; i.readAsText(g); }
else { h((UI.el("tab-text") || {}).value, "colado.txt"); }
},
assinContratar: function (c) {
var d = (typeof BasesCat !== "undefined") ? BasesCat.assinatura(c) : null;
var e = d && d.assinatura && d.assinatura.url;
if (!e || !/^https:\/\//.test(e)) { UI.toast("Não achei o endereço de contratação desta fonte.", "erro"); return; }
try { window.open(e, "_blank", "noopener"); }
catch (f) { UI.toast("Não consegui abrir o navegador. Endereço do órgão: " + e, "erro", 12000); }
},
assinImportar: function (c) {
if (!this._podeBases()) { this._recusaBases("Importar uma tabela de preço"); return; }
var d = this, e = (typeof BasesCat !== "undefined") ? BasesCat.assinatura(c) : null;
if (!e) { UI.toast("Fonte por assinatura desconhecida: " + c, "erro"); return; }
var f = UI.el("assin-file-" + e.id);
if (!f) { UI.toast("Não achei o seletor de arquivo. Feche e abra Tabelas.", "erro"); return; }
f.onchange = function () {
var g = f.files && f.files[0]; f.value = "";
if (g) d._assinLerArquivo(e.id, g);
};
f.click();
},
_assinLerArquivo: function (c, d) {
var e = this, f = String(d.name || "");
if (/\.pdf$/i.test(f)) {
UI.toast("O PDF ainda não é lido por aqui (a tabela se perde na leitura e preço errado é pior que nenhum). Peça ao órgão a versão em Excel (.xls/.xlsx) ou CSV, ou salve a planilha nesse formato.", "erro", 12000);
return;
}
if (!/\.(xlsx|xls|csv)$/i.test(f)) { UI.toast("Formato não aceito. Use o arquivo do órgão em Excel (.xls/.xlsx) ou CSV.", "erro"); return; }
UI.toast("Lendo o arquivo…", "ok");
var g = new FileReader();
g.onerror = function () { UI.toast("Falha ao ler o arquivo.", "erro"); };
g.onload = function () {
var h = new Uint8Array(g.result);
BasesAssinatura.sha256(h).then(function (i) {
e._lerPlanilha(d, function (j, k, l) {
if (k || !j || !j.length) { UI.toast("Não consegui ler a planilha: " + (k || "vazia"), "erro"); return; }
var m = [j];
((l && l.abas) || []).forEach(function (o) { if (o.matriz !== j) m.push(o.matriz); });
var n = m.filter(function (o) { return BasesAssinatura.detectar(o).confianca !== "nenhuma"; })[0] || j;
e._assinPrevia(c, n, { arquivo: f, sha256: i });
});
});
};
g.readAsArrayBuffer(d);
},
_assinPrevia: function (c, d, e) {
var f = this, g = BasesCat.assinatura(c), h = BasesAssinatura;
var i = h.detectar(d), j = 0;
d.forEach(function (y) { if (y && y.length > j) j = y.length; });
var k = null;
Bases.lista().forEach(function (y) { if (String(y.fonte).toUpperCase() === c && y.assinatura) k = y.assinatura; });
var l = h.reconhecerPreset(d, k);
var m = l ? l.cab : i.cab, n = l ? l.mapa : i.mapa;
var o = h.metaCabecalho(d);
var p = function (y) { var z = ""; y++; while (y > 0) { var A = (y - 1) % 26; z = String.fromCharCode(65 + A) + z; y = Math.floor((y - A) / 26); } return z; };
var q = function (y) {
var z = m >= 0 ? String(Importador._txt(d[m][y])).trim() : "";
return "Coluna " + p(y) + (z ? " — " + z.slice(0, 28) : "");
};
var r = h.PAPEIS.map(function (y) {
var z = '<option value="">' + (h.OBRIGATORIOS.indexOf(y) >= 0 ? "(escolha)" : "(não tem)") + "</option>";
for (var A = 0; A < j; A++) z += '<option value="' + A + '"' + (n[y] === A ? " selected" : "") + ">" + Util.esc(q(A)) + "</option>";
return '<div><label for="asp-' + y + '">' + Util.esc(h.ROTULO[y]) + (h.OBRIGATORIOS.indexOf(y) >= 0 ? " *" : "") + '</label><select id="asp-' + y + '">' + z + "</select></div>";
}).join("");
var s = l ? '<b>Reconhecido pelo preset desta empresa</b> (as colunas batem com a importação anterior). Confira a prévia mesmo assim.'
: (i.confianca === "alta" ? "Sugeri as colunas pelo cabeçalho. <b>Confira na prévia</b> antes de importar."
: (i.confianca === "parcial" ? "Reconheci só parte do cabeçalho. <b>Escolha as colunas que faltam</b> (marcadas com *)."
: "Não reconheci o cabeçalho. <b>Escolha as colunas</b> (marcadas com *) olhando a prévia."));
var t = '<p style="margin:0 0 6px;font-size:12.5px">Arquivo <b>' + Util.esc(e.arquivo) + "</b> · " + d.length.toLocaleString("pt-BR") + " linhas. " + s + "</p>" +
'<div class="assin-map">' + r + "</div>" +
'<div class="assin-map">' +
'<div><label for="asp-bdi">BDI já embutido no preço (%)</label><input id="asp-bdi" placeholder="0 = preço sem BDI" value="' + (o.bdiIncluso > 0 ? o.bdiIncluso : "") + '"></div>' +
'<div><label for="asp-comp">Competência (AAAA-MM)</label><input id="asp-comp" placeholder="2026-09" value="' + Util.esc(o.competencia || "") + '"></div>' +
'<div><label for="asp-uf">UF</label><input id="asp-uf" maxlength="2" value="' + Util.esc(g.uf) + '"></div>' +
'<div><label for="asp-reg">Regime de encargos</label><select id="asp-reg"><option value="">Não informado</option><option value="d"' + (o.desonerado === true ? " selected" : "") + '>Desonerado</option><option value="o"' + (o.desonerado === false ? " selected" : "") + ">Onerado</option></select></div>" +
"</div>" +
'<div id="asp-prev"></div>' +
'<p class="muted" style="font-size:11.5px;margin:4px 0 0">Linha sem preço numérico ou sem código <b>não entra</b>. Preço com BDI embutido é guardado como custo direto (preço ÷ (1 + BDI)). O mapeamento que você confirmar vira o preset desta empresa para a próxima edição.</p>';
var u = function () {
var y = {};
h.PAPEIS.forEach(function (z) { var A = (UI.el("asp-" + z) || {}).value; if (A !== "" && A != null) y[z] = parseInt(A, 10); });
return y;
};
var v = function () {
var y = UI.el("asp-prev"); if (!y) return;
var z = u(), A = h.validarMapa(z, j);
if (A) { y.innerHTML = '<p class="assin-nota" style="color:var(--amarelo)">' + Util.esc(A) + "</p>"; return; }
var B = h.previa(d, m, z, 10);
var C = h.PAPEIS.filter(function (D) { return z[D] != null; });
y.innerHTML = '<table class="assin-prev"><thead><tr><th>Linha</th>' + C.map(function (D) { return "<th>" + Util.esc(h.ROTULO[D]) + "</th>"; }).join("") + "</tr></thead><tbody>" +
B.map(function (D) { return "<tr><td>" + D.linha + "</td>" + C.map(function (E) { return "<td>" + Util.esc(String(D[E]).slice(0, 60)) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
};
var w = UI.modal("Importar " + g.nome + " — confirme as colunas", t, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); f.abrirTabelas(); } },
{ texto: "Importar", classe: "primary", onClick: function () {
var y = u(), z = (UI.el("asp-reg") || {}).value, A = String((UI.el("asp-bdi") || {}).value || "").replace(",", ".").trim();
var B = h.ler(d, m, y, {
fonte: c, uf: String((UI.el("asp-uf") || {}).value || "").toUpperCase() || g.uf,
bdiIncluso: A === "" ? null : Number(A),
competencia: (UI.el("asp-comp") || {}).value || null,
desonerado: z === "d" ? true : (z === "o" ? false : undefined)
});
if (!B.ok) { UI.toast("Importação recusada: " + B.erro, "erro", 10000); return; }
var C = h.origem({ id: c, importadaEm: Util.agoraISO ? Util.agoraISO() : new Date().toISOString(), arquivo: e.arquivo, sha256: e.sha256,
cab: m, mapa: y, impressao: h.impressao(d, m, y), bdiIncluso: B.resumo.bdiIncluso });
Bases.registrar(c, B.pacote, { assinatura: C, catId: c });
var D = Bases.persistir(Auth.empresaId());
if (D && D.bloqueado && D.quedas && D.quedas.length) { UI.fecharModal(); f._assinSubstituirMesmoAssim(c, g, B, D); return; }
UI.fecharModal();
var E = B.resumo, F = E.semPreco + E.semCodigo + E.repetidos;
UI.toast(E.itens.toLocaleString("pt-BR") + " itens de " + g.nome + " importados" + (E.competencia ? " (competência " + E.competencia + ")" : "") +
(E.bdiIncluso > 0 ? " — BDI " + E.bdiIncluso + "% estava embutido: gravado o custo direto" : "") +
(F ? " — " + F + " linha(s) não entraram (sem preço, sem código ou repetidas)" : "") +
(D.ok ? ". Fica só nesta conta." : " — a gravação foi bloqueada; nada foi apagado"), D.ok ? "ok" : "erro", 9000);
f.abrirTabelas();
} }
]);
var x = w && w.querySelector(".modal"); if (x) x.style.maxWidth = "760px";
h.PAPEIS.forEach(function (y) { var z = UI.el("asp-" + y); if (z) z.onchange = v; });
v();
},
_assinSubstituirMesmoAssim: function (c, d, e, f) {
var g = this;
var h = f.quedas.map(function (i) { return "<li><b>" + Util.esc(i.fonte) + "</b>: " + i.de.toLocaleString("pt-BR") + " itens guardados → " + i.para.toLocaleString("pt-BR") + " no arquivo novo (−" + i.pct + "%)</li>"; }).join("");
UI.modal("O arquivo novo tem muito menos itens que a tabela guardada",
'<p style="margin-top:0;font-size:13px">A importação de <b>' + Util.esc(d.nome) + '</b> não foi gravada, para proteger a tabela que você já usa:</p><ul style="font-size:13px">' + h + "</ul>" +
'<p style="font-size:12.5px">Se o arquivo é mesmo outra edição, menor que a anterior, pode <b>substituir</b>: a versão anterior fica guardada neste aparelho (desfazer da gravação em massa). Se não era para a tabela encolher, <b>cancele</b> e confira o arquivo e as colunas.</p>',
[
{ texto: "Cancelar (manter a tabela guardada)", classe: "ghost", onClick: function () {
UI.fecharModal();
try { Bases.carregar(Auth.empresaId(), "", { calar: (typeof b !== "undefined" && b._basesAutoInstaladas) ? b._basesAutoInstaladas() : {} }); } catch (i) {}
UI.toast("Nada foi substituído: a tabela guardada continua como estava.", "ok", 8000);
g.abrirTabelas();
} },
{ texto: "Substituir mesmo assim", classe: "danger", onClick: function () {
var i = Bases.persistir(Auth.empresaId(), { permitirRemocao: true });
UI.fecharModal();
try {
Store.salvar(Auth.empresaId(), "bases_log", { id: Util.uid("bsl"), quando: Util.agoraISO(), tipo: "substituir-mesmo-assim", fonte: c,
quedas: f.quedas.map(function (j) { return { fonte: j.fonte, de: j.de, para: j.para, pct: j.pct }; }), gravou: !!(i && i.ok),
arquivo: (e.resumo && e.resumo.arquivo) || "", usuario: (Auth.usuario && Auth.usuario() && (Auth.usuario().email || Auth.usuario().nome)) || "" });
} catch (j) {}
UI.toast(i && i.ok ? d.nome + " substituída (" + e.resumo.itens.toLocaleString("pt-BR") + " itens). A versão anterior ficou guardada neste aparelho." : "A gravação falhou; nada foi apagado.", i && i.ok ? "ok" : "erro", 9000);
g.abrirTabelas();
} }
]);
},
_baseItensDaMatriz: function (c, d) {
if (typeof Importador === "undefined" || !Importador._detectarColunas) return [];
var e = (c || []).filter(function (u) { return u && u.some(function (v) { return String(v == null ? "" : v).trim() !== ""; }); });
if (!e.length) return [];
var f = 0; e.forEach(function (u) { if (u.length > f) f = u.length; });
var g = Importador._acharCabecalho(e, f);
var h = Importador._detectarColunas(e, g, f);
if (h.descricao == null && h.codigo == null) return [];
var i = g >= 0 ? g + 1 : 0, j = [], k = String(d || "PROPRIA").toUpperCase();
var l = function (u, v) { return v != null ? String(Importador._txt(u[v])).trim() : ""; };
var m = Importador.metaCabecalho ? Importador.metaCabecalho(c) : { competencia: null, bdiIncluso: null };
var n = m.bdiIncluso > 0 ? 1 + m.bdiIncluso / 100 : 1;
for (var o = i; o < e.length; o++) {
var p = e[o];
var q = l(p, h.codigo), r = l(p, h.descricao);
if (!q && !r) continue;
var s = h.custoUnit != null ? Importador._num(p[h.custoUnit]) : (h.custoTotal != null ? Importador._num(p[h.custoTotal]) : 0);
if (!(s > 0) && !q) continue;
var t = { codigo: Importador._normCodigo ? Importador._normCodigo(q) : q, descricao: r, unidade: l(p, h.unidade) || "un", custoUnitario: s > 0 ? Math.round(s * 100) / 100 : 0, origem: k, tipoItem: "composicao" };
if (n > 1 && t.custoUnitario > 0) { t.precoComBDI = t.custoUnitario; t.bdiIncluso = m.bdiIncluso; t.custoUnitario = Math.round(t.custoUnitario / n * 100) / 100; }
j.push(t);
}
if (j.length) { j._meta = m; }
this._ultimaBaseMeta = m;
return j;
},
alternarTema: function () {
this.aplicarTema(document.documentElement.getAttribute("data-tema") === "dark" ? "light" : "dark", null);
},
_fonteSalva: function () {
var c = "";
try { c = localStorage.getItem("orcapro:fonte") || ""; } catch (d) {}
return (c === "source") ? "source" : "plex";
},
aplicarTema: function (c, d) {
c = c === "dark" ? "dark" : "light";
d = (d === "source" || d === "plex") ? d : this._fonteSalva();
var e = document.documentElement;
e.setAttribute("data-tema", c);
e.setAttribute("data-fonte", d);
e.removeAttribute("data-tom");
try {
localStorage.setItem("orcapro:tema", c);
localStorage.setItem("orcapro:fonte", d);
localStorage.removeItem("orcapro:tom");
} catch (k) {}
var f = document.querySelectorAll(".tema-op");
for (var g = 0; g < f.length; g++) {
var h = f[g], i = h.getAttribute("data-tema-val"), j = h.getAttribute("data-fonte-val");
if (!i && !j) continue;
h.classList.toggle("on", i ? i === c : j === d);
h.setAttribute("aria-pressed", (i ? i === c : j === d) ? "true" : "false");
}
try { if (typeof UI !== "undefined" && UI.sincronizarTema) UI.sincronizarTema(); } catch (k) {}
},
_movimentoSalvo: function () {
var c = "";
try { c = localStorage.getItem("orcapro:movimento") || ""; } catch (d) {}
return c === "sempre" ? "sempre" : "sistema";
},
aplicarMovimento: function (c) {
c = (c === "sempre" || c === "sistema") ? c : this._movimentoSalvo();
document.documentElement.setAttribute("data-movimento", c);
try { localStorage.setItem("orcapro:movimento", c); } catch (g) {}
var d = document.querySelectorAll(".tema-op[data-mov-val]");
for (var e = 0; e < d.length; e++) {
var f = d[e].getAttribute("data-mov-val") === c;
d[e].classList.toggle("on", f);
d[e].setAttribute("aria-pressed", f ? "true" : "false");
}
},
abrirMinhaFoto: function () {
var c = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
var d = typeof Empresa !== "undefined";
var e = (d && Empresa.nomeUsuario) ? Empresa.nomeUsuario() : "";
var f = !c.usuarioId && (!c.papel || c.papel === "admin");
var g = c.empresa || "";
var h = (d && Empresa.fotoUsuario) ? Empresa.fotoUsuario() : "";
var i = h, j = false;
function k(p) {
var q = String(p || "").trim() || g || c.email || "";
return (d && Empresa.iniciais) ? Empresa.iniciais(q) : "?";
}
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("pessoa", 15) : "") + " Meu perfil",
'<p class="muted" style="margin-top:0;font-size:13px">Aparecem na barra do topo e em tudo que você aprova. São seus: cada pessoa da equipe tem os dela.</p>' +
'<div style="display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap">' +
'<div id="mf-prev" class="perfil-prev">' + (h ? '<img src="' + h + '" alt="">' : '<span class="ini">' + Util.esc(k(e)) + '</span>') + '</div>' +
'<div style="display:flex;flex-direction:column;gap:8px;flex:1;min-width:230px">' +
'<label style="font-size:12px;font-weight:600">Seu nome</label>' +
'<input type="text" id="mf-nome" maxlength="60" placeholder="Ex.: Rogério Souza" value="' + Util.esc(e) + '"' + (f ? '' : ' disabled') + '>' +
'<span class="muted" style="font-size:11.5px">' + (f
? 'É este nome que assina suas aprovações. Em branco, aparece <b>' + Util.esc(g || "sua empresa") + '</b> no seu lugar.'
: 'Este é o nome com que você foi cadastrado e é ele que assina suas aprovações. Para mudar, peça ao administrador da conta.') + '</span>' +
'<label style="font-size:12px;font-weight:600;margin-top:6px">Sua foto</label>' +
'<input type="file" id="mf-in" accept="image/*">' +
'<button type="button" class="btn sm" id="mf-rm"' + (h ? '' : ' style="display:none"') + '>Voltar para as iniciais</button>' +
'<span class="muted" style="font-size:11.5px">A imagem é reduzida para 128 px — fica leve e não atrapalha a sincronização.<br>Ela também aparece para o suporte da ' + Util.esc((typeof CONFIG !== "undefined" && CONFIG.marca && CONFIG.marca.fabricante) || "fornecedora") + ', para identificar quem está usando o sistema. Voltando às iniciais, ela é apagada lá também.</span>' +
'</div>' +
'</div>',
[{ texto: "Salvar", classe: "primary", onClick: function () {
var p = UI.el("mf-nome");
var q = p ? String(p.value || "").trim() : e;
var r = q !== e;
if (!j && !r) { UI.fecharModal(); return; }
if (typeof Empresa === "undefined" || !Empresa.salvarFotoUsuario) { UI.toast("Não foi possível salvar.", "erro"); return; }
if (r) {
var s = Empresa.salvarNomeUsuario(q);
if (s === "somente-admin") { UI.toast("Seu nome é definido por quem administra a conta. Peça a ele para alterar.", "erro"); return; }
if (s === false) { UI.toast("Não achei seu cadastro para guardar o nome.", "erro"); return; }
}
if (j && Empresa.salvarFotoUsuario(i) === false) { UI.toast("Não achei seu cadastro na equipe para guardar a foto.", "erro"); return; }
UI.fecharModal(); b.render();
UI.toast(r ? (q ? "Perfil atualizado." : "Nome removido.") : (i ? "Foto atualizada." : "Voltou para as iniciais."), "ok");
} },
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
function l() {
var p = UI.el("mf-prev"), q = UI.el("mf-rm"), r = UI.el("mf-nome");
if (!p) return;
p.innerHTML = i ? '<img src="' + i + '" alt="">'
: '<span class="ini">' + Util.esc(k(r ? r.value : e)) + '</span>';
if (q) q.style.display = i ? "" : "none";
}
var m = UI.el("mf-nome");
if (m) { m.oninput = function () { if (!i) l(); }; try { m.focus(); } catch (p) {} }
var n = UI.el("mf-in");
if (n) n.onchange = function () {
var p = n.files && n.files[0]; if (!p) return;
Gestao._comprimirFoto(p, 128, 0.85, function (q) {
if (!q) { UI.toast("Arquivo não é uma imagem válida.", "erro"); n.value = ""; return; }
i = q; j = true; l();
});
};
var o = UI.el("mf-rm");
if (o) o.onclick = function () { i = null; j = true; if (n) n.value = ""; l(); };
},
abrirTema: function () {
var c = document.documentElement.getAttribute("data-tema") || "light";
var d = this._fonteSalva();
var e = [
{ v: "light", nome: "Claro", desc: "Para o escritório e para a luz do dia",
sw: ["#f5f8fb", "#ffffff", "#0a1d39", "#1463c6"] },
{ v: "dark", nome: "Escuro", desc: "Para trabalhar à noite e cansar menos a vista",
sw: ["#0b1422", "#132034", "#5aaeff", "#1fbf64"] }
];
var f = [
{ v: "plex", nome: "IBM Plex", desc: "Número de largura fixa: na planilha, a vírgula fica embaixo da vírgula",
amostra: "1.234,56", fam: "'IBM Plex Mono', monospace" },
{ v: "source", nome: "Source Sans", desc: "Traço mais macio e arredondado, letra um pouco mais aberta",
amostra: "1.234,56", fam: "'Source Sans 3', sans-serif" }
];
function g(m) {
var n = m.v === c;
return '<button type="button" class="tema-op' + (n ? " on" : "") + '" data-acao="tema-op"' +
' data-tema-val="' + m.v + '" aria-pressed="' + (n ? "true" : "false") + '">' +
'<span class="sw">' + m.sw.map(function (o) { return '<i style="background:' + o + '"></i>'; }).join("") + "</span>" +
"<b>" + m.nome + "</b><small>" + m.desc + "</small></button>";
}
function h(m) {
var n = m.v === d;
return '<button type="button" class="tema-op' + (n ? " on" : "") + '" data-acao="tema-fonte"' +
' data-fonte-val="' + m.v + '" aria-pressed="' + (n ? "true" : "false") + '">' +
'<span class="sw-txt" style="font-family:' + m.fam + '">' + m.amostra + "</span>" +
"<b>" + m.nome + "</b><small>" + m.desc + "</small></button>";
}
var i = this._movimentoSalvo();
var j = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
var k = [
{ v: "sistema", nome: "Seguir o Windows",
desc: j ? "Neste aparelho as animações do Windows estão desligadas: a foto fica parada"
: "As animações do Windows estão ligadas neste aparelho: a foto se move" },
{ v: "sempre", nome: "Sempre ligado",
desc: "Zoom lento na foto e troca deslizando, mesmo com as animações do Windows desligadas" }
];
function l(m) {
var n = m.v === i;
return '<button type="button" class="tema-op' + (n ? " on" : "") + '" data-acao="tema-mov"' +
' data-mov-val="' + m.v + '" aria-pressed="' + (n ? "true" : "false") + '">' +
"<b>" + m.nome + "</b><small>" + m.desc + "</small></button>";
}
UI.modal("Aparência",
'<p class="muted" style="margin:0 0 6px;font-size:var(--t-peq)">A mudança é na hora e fica salva neste aparelho. Cada pessoa da equipe tem a sua.</p>' +
'<div class="tema-grupo"><span class="tema-rot">Iluminação da tela</span>' +
'<div class="tema-ops">' + e.map(g).join("") + "</div></div>" +
'<div class="tema-grupo"><span class="tema-rot">Letra</span>' +
'<div class="tema-ops">' + f.map(h).join("") + "</div></div>" +
'<div class="tema-grupo"><span class="tema-rot">Movimento da tela de Obras</span>' +
'<div class="tema-ops">' + k.map(l).join("") + "</div></div>" +
'<p class="muted" style="margin:14px 0 0;font-size:var(--t-micro)">As quatro combinações são conferidas por medição de contraste a cada versão — nenhum texto, número ou botão fica apagado por causa da cor em nenhuma delas.</p>',
[{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
},
copiarOrcamento: function () {
if (this._orcNovoRecusado()) return;
var c = this, d = Auth.empresaId();
var e = Store.listarOrcamentos(d).slice().sort(function (j, k) {
return String(k.atualizadoEm || "").localeCompare(String(j.atualizadoEm || ""));
});
if (!e.length) { UI.toast("Você ainda não tem orçamento para copiar.", "aviso"); return; }
var f = Auth.limite("limiteOrcamentos");
if (e.length >= f) {
UI.toast("Plano " + CONFIG.planos[Auth.plano()].nome + " permite só " + f + " orçamentos. Faça upgrade.", "erro");
return;
}
function g(j) {
var k = (j.etapas || []).length, l = 0;
(j.etapas || []).forEach(function (m) {
l += (m.itens || []).length;
(m.subetapas || []).forEach(function (n) { l += (n.itens || []).length; });
});
return k + " etapa" + (k === 1 ? "" : "s") + " · " + l + " item" + (l === 1 ? "" : "ns");
}
var h = e.map(function (j) {
return '<option value="' + Util.esc(j.id) + '">' + Util.esc(j.nome || "(sem nome)")
+ " — " + Util.esc(j.numero || "") + " (" + g(j) + ")</option>";
}).join("");
var i = '<div class="field"><label>Copiar de qual orçamento?</label><select id="co-orig">' + h + "</select></div>"
+ '<div id="co-res" class="muted" style="font-size:12px;margin:-4px 0 10px"></div>'
+ '<div class="field"><label>Nome do novo orçamento</label><input id="co-nome" placeholder="Ex.: Residência — Rua B"></div>'
+ '<div class="row"><div class="field"><label>Cliente</label><input id="co-cli" placeholder="deixe em branco para preencher depois"></div>'
+ '<div class="field"><label>Obra / Local</label><input id="co-obra" placeholder="Ex.: Bairro Centro"></div></div>'
+ '<label style="display:flex;gap:8px;align-items:flex-start;cursor:pointer;margin-top:4px">'
+ '<input type="checkbox" id="co-semqtd" style="margin-top:3px">'
+ '<span><b>Trazer só os serviços, sem as quantidades</b><br><span class="muted" style="font-size:12px">'
+ "Marque quando a obra nova tem outra metragem: a lista de serviços vem pronta e você lança as quantidades.</span></span></label>"
+ '<p class="muted" style="font-size:12px;margin:10px 0 0">Vêm junto: etapas, sub etapas, itens, BDI e os parâmetros de cálculo '
+ "(encargos, arredondamento, base e competência). <b>Não vem</b> aprovação, assinatura nem o número — o novo nasce aberto e com número próprio.</p>";
UI.modal("Copiar de um orçamento existente", i, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar cópia", classe: "primary", onClick: function () {
var j = e.filter(function (m) { return m.id === (UI.el("co-orig") || {}).value; })[0];
if (!j) { UI.toast("Escolha o orçamento de origem.", "erro"); return; }
var k = Store.lerOrcamento ? (Store.lerOrcamento(d, j.id) || j) : j;
var l = Orcamento.copiarDe(k, {
nome: (UI.el("co-nome") || {}).value || "",
cliente: (UI.el("co-cli") || {}).value || "",
obra: (UI.el("co-obra") || {}).value || "",
semQuantidades: !!((UI.el("co-semqtd") || {}).checked)
});
c._materializarSeExec(l);
if (!c._novoOrcGravou(Store.salvarOrcamento(d, l), "copiar o orçamento")) return;
UI.fecharModal();
c.orcAtual = l; c.tela = "editor"; c.aba = "planilha";
c.render();
UI.toast("Cópia criada a partir de " + (k.numero || k.nome || "orçamento") + ".", "ok");
} }
]);
setTimeout(function () {
var j = UI.el("co-orig"), k = UI.el("co-res");
function l() {
var m = e.filter(function (n) { return n.id === j.value; })[0];
if (m && k) k.textContent = g(m) + " · atualizado em " + String(m.atualizadoEm || "").slice(0, 10).split("-").reverse().join("/");
}
if (j) { j.onchange = l; l(); }
}, 60);
},
novoOrcamento: function () {
if (this._orcNovoRecusado()) return;
var c = Store.listarOrcamentos(Auth.empresaId());
if (this._listaIlegivel(Auth.empresaId())) {
var d = Store.recadoIlegivel(Store.ilegivel(Auth.empresaId(), "orcamentos"), { recusou: true, rotulo: "criar orçamento", admin: this._ehAdminAqui() });
UI.toast(d, "erro", this._msRecado(d));
return;
}
var e = Auth.limite("limiteOrcamentos");
if (c.length >= e) {
UI.toast("Plano " + CONFIG.planos[Auth.plano()].nome + " permite só " + e + " orçamentos. Faça upgrade.", "erro");
return;
}
var f = this;
if (typeof OrcWizard !== "undefined") { OrcWizard.abrir(this); return; }
UI.modal("Novo Orçamento",
'<div class="field"><label>Nome do orçamento</label><input id="no-nome" placeholder="Ex.: Residência Unifamiliar 180m²"></div>' +
'<div class="row"><div class="field"><label>Cliente</label><input id="no-cliente" placeholder="Nome do cliente"></div>' +
'<div class="field"><label>Obra / Local</label><input id="no-obra" placeholder="Ex.: Bairro Centro"></div></div>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar", classe: "primary", onClick: function () {
var g = Orcamento.novo({
nome: (UI.el("no-nome") || {}).value || "Novo Orçamento",
cliente: (UI.el("no-cliente") || {}).value || "",
obra: (UI.el("no-obra") || {}).value || ""
});
Store.salvarOrcamento(Auth.empresaId(), g);
UI.fecharModal();
f.orcAtual = g; f.tela = "editor"; f.aba = "planilha";
f.render();
UI.toast("Orçamento criado.", "ok");
} }
]);
},
confirmarExcluirOrcamento: function (c) {
var d = this;
var e = Store.obterOrcamento(Auth.empresaId(), c);
if (!e) { UI.toast("Orçamento não encontrado.", "erro"); return; }
if (this._orcForaDoEscopo(e)) { UI.toast(Auth.msgOrcForaDoEscopo(), "erro", 9000); return; }
var f = Orcamento.totais(e);
var g = [];
try {
var h = Store.listar(Auth.empresaId(), "obras").filter(function (j) { return j.orcamentoId === c; });
var i = Store.listar(Auth.empresaId(), "medicoes").filter(function (j) { return j.orcamentoId === c; });
if (h.length) g.push(h.length + " obra(s) vinculada(s)");
if (i.length) g.push(i.length + " medição(ões) por itens");
} catch (j) {}
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("lixeira", 15) : "") + " Excluir orçamento?",
'<div style="padding:10px 12px;border-radius:10px;background:rgba(220,38,38,.08);border:1px solid rgba(220,38,38,.25);margin-bottom:12px">' +
'<b>' + Util.esc(e.nome) + '</b><br>' +
'<span class="muted">' + Util.esc(e.numero) + ' · ' + f.qtdEtapas + ' etapa(s) · ' + f.qtdItens + ' item(ns) · ' + Util.fmtMoeda(f.precoVenda) + '</span>' +
'</div>' +
'<p style="margin:0 0 6px">Esta ação <b>não pode ser desfeita</b>. O orçamento sai deste aparelho e da nuvem sincronizada.</p>' +
(g.length
? '<p style="margin:0;color:#b45309;font-size:12.5px">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' Existem ' + g.join(" e ") + ' apontando para este orçamento — os registros continuam, mas perdem o vínculo (previsto×real e medição por itens param de calcular).</p>'
: '<p class="muted" style="margin:0;font-size:12.5px">Nenhuma obra ou medição vinculada a ele.</p>'),
[
{ texto: "Cancelar", classe: "primary", onClick: function () { UI.fecharModal(); } },
{ texto: "" + (typeof Icones !== "undefined" ? Icones.get("lixeira", 15) : "") + " Excluir definitivamente", classe: "danger", onClick: function () {
if (Store.excluirOrcamento(Auth.empresaId(), e.id) === false && Store.ultimaRecusa && Store.ultimaRecusa.tipo === "corrompido") {
UI.fecharModal();
var j = d._recadoRecusa(Store.ultimaRecusa, { rotulo: "excluir " + (e.numero || "o orçamento") });
UI.toast(j, "erro", d._msRecado(j));
d.render();
return;
}
if (d.orcAtual && d.orcAtual.id === e.id) { d.orcAtual = null; d.tela = "lista"; }
UI.fecharModal();
d.render();
UI.toast("Orçamento “" + e.nome + "” excluído.", "ok");
} }
]);
},
_loteVisiveis: function () {
var c = this;
return Store.listarOrcamentos(Auth.empresaId()).filter(function (d) { return !c._orcForaDoEscopo(d); });
},
_loteTodos: function () {
var c = this;
var d = Array.prototype.map.call(document.querySelectorAll("[data-lote-orc]"), function (f) { return f.getAttribute("data-lote-orc"); });
var e = d.length && d.every(function (f) { return c._loteOrc[f]; });
d.forEach(function (f) { if (e) delete c._loteOrc[f]; else c._loteOrc[f] = true; });
this.render();
},
confirmarExcluirLote: function (c, d) {
var e = this, f = Auth.empresaId(), g = {};
this._loteVisiveis().forEach(function (o) { g[o.id] = o; });
var h = c.map(function (o) { return g[o]; }).filter(Boolean);
if (!h.length) { UI.toast("Nenhum orçamento para excluir.", "info"); return; }
var i = 0, j = 0, k = 0, l = 0, m = {};
h.forEach(function (o) { m[o.id] = 1; try { i += Orcamento.totais(o).precoVenda || 0; } catch (p) {}
if (o.copiaMotivo === "reimportacao-pacote" && o.atualizadoEm && o.criadoEm && o.atualizadoEm > o.criadoEm) l++; });
try {
j = Store.listar(f, "obras").filter(function (o) { return m[o.orcamentoId]; }).length;
k = Store.listar(f, "medicoes").filter(function (o) { return m[o.orcamentoId]; }).length;
} catch (o) {}
var n = h.slice(0, 12).map(function (o) { return "<li>" + Util.esc(o.nome || o.numero || o.id) + "</li>"; }).join("") + (h.length > 12 ? "<li>… e mais " + (h.length - 12) + "</li>" : "");
UI.modal((typeof Icones !== "undefined" ? Icones.get("lixeira", 15) : "") + " " + Util.esc(d),
'<div style="padding:10px 12px;border-radius:10px;background:rgba(220,38,38,.08);border:1px solid rgba(220,38,38,.25);margin-bottom:12px">' +
'<b>' + h.length + ' orçamento(s)</b> · ' + Util.fmtMoeda(i) + ' somados<ul style="margin:6px 0 0 18px;max-height:220px;overflow:auto">' + n + '</ul></div>' +
'<p style="margin:0 0 6px">Esta ação <b>não pode ser desfeita</b>. Eles saem deste aparelho e da nuvem sincronizada.</p>' +
(j || k ? '<p style="margin:0 0 6px;color:#b45309;font-size:12.5px">' + [j ? j + " obra(s)" : "", k ? k + " medição(ões)" : ""].filter(Boolean).join(" e ") + ' apontam para algum deles — os registros continuam, mas perdem o vínculo.</p>' : "") +
(l ? '<p style="margin:0;color:#b45309;font-size:12.5px">' + l + ' cópia(s) foram editadas depois de criadas — confira se não há trabalho nelas.</p>' : ""),
[
{ texto: "Cancelar", classe: "primary", onClick: function () { UI.fecharModal(); } },
{ texto: (typeof Icones !== "undefined" ? Icones.get("lixeira", 15) : "") + " Excluir " + h.length + " definitivamente", classe: "danger", onClick: function () {
var o = 0, p = 0;
h.forEach(function (r) {
if (Store.excluirOrcamento(f, r.id) === false) p++; else { o++; delete e._loteOrc[r.id]; if (e.orcAtual && e.orcAtual.id === r.id) { e.orcAtual = null; e.tela = "lista"; } }
});
try { if (typeof Auditoria !== "undefined" && Auditoria.registrar) Auditoria.registrar("orcamentos", "excluidos_em_lote", { qtd: o, falhou: p, titulo: d }); } catch (r) {}
UI.fecharModal(); e.render();
if (p) { var q = Store.ultimaRecusa ? e._recadoRecusa(Store.ultimaRecusa, { rotulo: "excluir em lote" }) : p + " não puderam ser excluídos."; UI.toast(o + " excluído(s). " + q, "erro", e._msRecado(q)); }
else UI.toast(o + " orçamento(s) excluído(s).", "ok");
} }
]);
},
abrirOrcamento: function (c) {
this._colMenuAberto = false;
if (typeof PlFixa !== "undefined") PlFixa.esquecerPosicao();
var d = Store.obterOrcamento(Auth.empresaId(), c);
if (!d) { UI.toast("Orçamento não encontrado.", "erro"); return; }
if (this._orcForaDoEscopo(d)) { UI.toast(Auth.msgOrcForaDoEscopo(), "erro", 9000); return; }
try {
var e = Orcamento.repararTexto(d);
try { Orcamento.normalizarSubEtapas(d); } catch (j) {}
var f = 0, g = false;
try { f = Orcamento.repararFontes(d); } catch (j) {}
try { g = Orcamento.sincronizarPrazo(d); } catch (j) {}
var h = Orcamento.garantirConfig(d), i = false;
try { if (Orcamento.migrarValidadeCertame(d)) i = true; } catch (j) {}
if (h.migradoTcu && !h.migradoAvisadoEm) {
h.migradoAvisadoEm = Util.agoraISO(); i = true;
UI.toast("Este orçamento passou a calcular pelo padrão do TCU (truncar 2 casas, BDI no preço unitário). O total pode variar centavos do que já foi impresso — dá para mudar o critério no botão Parâmetros do orçamento.", "ok");
}
if (e > 0 || f > 0 || g || i) {
Store.salvarOrcamento(Auth.empresaId(), d);
if (e > 0) UI.toast("Corrigimos automaticamente " + e + " descrição(ões) com acentos.", "ok");
if (f > 0) UI.toast("Fonte de " + f + " item(ns) corrigida (não eram SINAPI).", "ok");
}
} catch (j) {}
this.orcAtual = d; this.tela = "editor"; this.aba = "planilha";
this.render();
this._licDescricoesOficiais(d);
try { this._licAutoBases(d); } catch (j) { try { console.warn("[lic-auto-bases]", j && j.message); } catch (k) {} }
try { this._licPropriasDoOrgao(d); } catch (j) { try { console.warn("[lic-proprias-orgao]", j && j.message); } catch (k) {} }
this._preloadAnalitico();
},
_preloadAnalitico: function () {
var c = this, d = this.orcAtual;
try {
if (typeof Analitico === "undefined") return;
var e = String((d && d.uf) || "").toUpperCase(), f = String(Analitico.uf || "").toUpperCase();
if (Analitico.carregado && e && f && f !== e && Analitico.reset) Analitico.reset();
var g = e ? this._prepararAnalitico(e, this._normComp((d && d.competenciaSinapi) || "")) : this._prepararAnalitico();
if (Analitico.carregado || Analitico.carregando) return;
if (!g.local && !g.live) return;
setTimeout(function () {
try {
if (!Analitico.carregado && !Analitico.carregando) {
Analitico.carregarArquivo(g.alts).then(function () {
try { if (c.tela === "editor" && c.aba === "planilha") c.renderFundo(); } catch (h) {}
}).catch(function () {});
}
} catch (h) {}
}, 1200);
} catch (h) {}
},
_edItens: function (c) {
var d = 0;
Util.arr(c.etapas).forEach(function (e) { d += Util.arr(e.itens).length; });
return d;
},
_edBaseCampos: function (c) {
var d = (typeof BasesCat !== "undefined") ? (BasesCat.fmtVersao(c.competenciaSinapi) || "—") : (c.competenciaSinapi || "—");
var e = this._edItens(c) > 0;
var f = (this._baseUf || (typeof Sinapi !== "undefined" ? Sinapi.uf : "") || "").toUpperCase();
var g = (typeof Sinapi !== "undefined" && Sinapi.competencia) || "";
var h = !!(f && String(c.uf || "").toUpperCase() !== f);
if (e) {
return '<div class="field"><label>Base de preços declarada por este orçamento</label>' +
'<div class="ed-base-fixa"><b>SINAPI · ' + Util.esc(c.uf || "—") + ' · ' + Util.esc(d) + "</b>" +
'<small>Os ' + this._edItens(c) + ' itens já lançados foram precificados com ela. O documento tem de declarar a base dos preços que ele imprime — por isso não se troca por aqui.</small>' +
(h ? '<small class="ed-base-alerta">' + (typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") +
" A base carregada agora é " + Util.esc(f) + (g ? " · " + Util.esc(BasesCat.fmtVersao(g)) : "") +
". Isso é normal se você trocou de estado para consultar outro preço — os itens deste orçamento continuam com o preço de " + Util.esc(c.uf) + ".</small>" : "") +
"</div></div>";
}
return '<div class="field"><label>Base de preços deste orçamento</label>' +
'<select id="ed-uf"><option value="' + Util.esc(c.uf || "") + '">' + Util.esc(c.uf || "—") + "</option></select>" +
'<small>Ainda não há item lançado, então dá para trocar. Ao salvar, a base do estado escolhido é carregada — e o orçamento só passa a declará-la se ela subir.</small></div>';
},
_edBindBase: function (c) {
var d = UI.el("ed-uf"); if (!d || !this._carregarEstados) return;
var e = String(c.uf || "").toUpperCase();
this._carregarEstados().then(function (f) {
if (!UI.el("ed-uf")) return;
if (!f || !f.length) return;
d.innerHTML = f.map(function (g) {
return '<option value="' + Util.esc(g.uf) + '"' + (g.uf === e ? " selected" : "") + ">" + Util.esc(g.uf) +
(g.competencia ? " · " + Util.esc(BasesCat.fmtVersao(g.competencia)) : "") + "</option>";
}).join("");
d.value = e;
}).catch(function () {});
},
_edSalvarBase: function (c, d) {
var e = UI.el("ed-uf");
var f = e ? String(e.value || "").toUpperCase() : "";
var g = String(c.uf || "").toUpperCase();
if (!f || f === g || !this.trocarBaseSinapi) return d();
var h = this;
UI.toast("Carregando a base de " + f + "…", "ok");
this.trocarBaseSinapi(f, "", function (i) {
var j = (h._baseUf || (typeof Sinapi !== "undefined" ? Sinapi.uf : "") || "").toUpperCase();
if (i && j === f) {
c.uf = f;
if (typeof Sinapi !== "undefined" && Sinapi.competencia) c.competenciaSinapi = Sinapi.competencia;
} else {
UI.toast("Não consegui carregar a base de " + f + " — o orçamento continua em " + (c.uf || "—") + ".", "erro");
}
d();
});
},
editarDadosOrc: function () {
var c = this.orcAtual, d = this;
c.cliente = c.cliente || { nome: "", doc: "", contato: "" };
c.obra = c.obra || { nome: "", local: "", regime: "Empreitada" };
var e = Orcamento.garantirComercial(c);
var f = Orcamento.ehCertame(c);
UI.modal("Dados do Orçamento",
'<div class="field"><label>Nome</label><input id="ed-nome" value="' + Util.esc(c.nome) + '"></div>' +
'<div class="row"><div class="field"><label>Cliente</label><input id="ed-cliente" value="' + Util.esc(c.cliente.nome) + '"></div>' +
'<div class="field"><label>Obra/Local</label><input id="ed-obra" value="' + Util.esc(c.obra.nome) + '"></div></div>' +
this._edBaseCampos(c) +
'<div class="field"><label>ART/RRT nº (obrigatório p/ o Anexo de Laudo)</label><input id="ed-art" value="' + Util.esc(c.art || "") + '" placeholder="ex.: MG20260000000"></div>' +
'<div class="field"><label>Data da vistoria (obrigatória p/ o Anexo de Laudo)</label><input id="ed-vistoria" value="' + Util.esc(c.dataVistoria || "") + '" placeholder="ex.: 05/07/2026"></div>' +
'<h3 style="margin:8px 0;border-top:1px solid var(--linha);padding-top:14px">Dados para a Proposta Comercial</h3>' +
'<div class="field"><label>Condições de pagamento</label><textarea id="ed-pag" rows="2">' + Util.esc(e.condicoesPagamento) + '</textarea></div>' +
'<div class="row"><div class="field"><label>Prazo de execução</label><input id="ed-prazo" value="' + Util.esc(e.prazoExecucao) + '"></div>' +
'<div class="field"><label>Validade (dias)</label><input id="ed-valdias" type="number" min="0" step="1" value="' + Util.esc(e.validadeDias == null ? (f ? "" : 15) : e.validadeDias) + '"' + (f ? ' placeholder="Conforme o edital"' : '') + ' title="O número é o que permite calcular e imprimir a data de vencimento. Zero = sem data (só a frase abaixo)."></div></div>' +
'<div class="field"><label>Frase da validade (impressa quando não houver dias)</label><input id="ed-val" value="' + Util.esc(e.validadeProposta == null ? "" : e.validadeProposta) + '"' + (f ? ' placeholder="Conforme o edital"' : '') + '></div>' +
'<div class="field"><label>Garantia</label><textarea id="ed-gar" rows="2">' + Util.esc(e.garantia) + '</textarea></div>' +
'<div class="row"><div class="field"><label>Incluso (1 por linha)</label><textarea id="ed-inc" rows="4">' + Util.esc(e.incluso) + '</textarea></div>' +
'<div class="field"><label>Não incluso (1 por linha)</label><textarea id="ed-exc" rows="4">' + Util.esc(e.excluso) + '</textarea></div></div>' +
'<div class="row">' + this._edTextoPadrao("ed-prem", "Premissas (1 por linha — vazio = o texto padrão)", e, "premissas") +
this._edTextoPadrao("ed-met", "Metodologia (vazio = o texto padrão)", e, "metodologia") + '</div>' +
'<div class="row">' + this._edTextoPadrao("ed-respcda", "Responsabilidades da contratada (1 por linha)", e, "respContratada") +
this._edTextoPadrao("ed-respcte", "Responsabilidades do contratante (1 por linha)", e, "respContratante") + '</div>' +
'<div class="field"><label>Link da planilha desta proposta (URL do Excel — vira o botão "Abrir planilha" no PDF)</label><input id="ed-planilha" value="' + Util.esc(e.linkPlanilha || "") + '" placeholder="https://…/proposta.xlsx"></div>' +
'<div class="flex" style="gap:8px;margin-top:4px">'
+ '<button class="btn sm ghost" data-acao="comercial-salvar-padrao" type="button" title="Guarda pagamento, prazo, validade, garantia, incluso, não incluso, premissas, metodologia e as responsabilidades como o padrão da sua empresa">Salvar como padrão da empresa</button>'
+ (b._comercialPadrao() ? b._comercialUsarPadraoBotao() : "")
+ "</div>",
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
c.nome = (UI.el("ed-nome") || {}).value || c.nome;
c.cliente.nome = (UI.el("ed-cliente") || {}).value || "";
c.obra.nome = (UI.el("ed-obra") || {}).value || "";
c.art = (UI.el("ed-art") || {}).value || "";
c.dataVistoria = (UI.el("ed-vistoria") || {}).value || "";
e.condicoesPagamento = (UI.el("ed-pag") || {}).value || "";
e.prazoExecucao = (UI.el("ed-prazo") || {}).value || "";
e.validadeProposta = (UI.el("ed-val") || {}).value || "";
var g = String((UI.el("ed-valdias") || {}).value == null ? "" : (UI.el("ed-valdias") || {}).value).trim();
e.validadeDias = (f && g === "") ? null : Util.numMaquina((UI.el("ed-valdias") || {}).value);
e.garantia = (UI.el("ed-gar") || {}).value || "";
e.incluso = (UI.el("ed-inc") || {}).value || "";
e.excluso = (UI.el("ed-exc") || {}).value || "";
e.linkPlanilha = String((UI.el("ed-planilha") || {}).value || "").trim();
for (var h in d._TEXTOS_PROPOSTA_ED) {
if (!Object.prototype.hasOwnProperty.call(d._TEXTOS_PROPOSTA_ED, h)) continue;
var i = UI.el(d._TEXTOS_PROPOSTA_ED[h]);
if (i) e[h] = Orcamento.normalizarTextoComercial(h, i.value);
}
d._edSalvarBase(c, function () {
var j = d.persistir(); UI.fecharModal(); d.render();
if (d._gravou(j)) UI.toast("Dados salvos.", "ok");
});
} }
]);
this._edBindBase(c);
},
_edTextoPadrao: function (c, d, e, f) {
var g = (Orcamento.TEXTOS_PADRAO_PROPOSTA && Orcamento.TEXTOS_PADRAO_PROPOSTA[f]) || "";
return '<div class="field"><label for="' + c + '">' + Util.esc(d) + '</label><textarea id="' + c + '" rows="4" placeholder="' +
Util.esc(g).replace(/\n/g, "&#10;") + '">' + Util.esc(e[f] || "") + '</textarea></div>';
},
addEtapa: function () {
var c = this;
UI.modal("Nova Etapa",
'<div class="field"><label>Nome da etapa</label><input id="et-nome" placeholder="Ex.: 2.0 Fundações"></div>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Adicionar", classe: "primary", onClick: function () {
var e = (UI.el("et-nome") || {}).value || "Nova Etapa";
Orcamento.addEtapa(c.orcAtual, e);
c.persistir(); UI.fecharModal(); c.render();
if (typeof MorUI !== "undefined") { try { MorUI.aoAdicionarEtapa(c, e); } catch (f) {} }
} }
]);
var d = UI.el("et-nome"); if (d) d.focus();
},
renomearEtapa: function (c) {
var d = this.orcAtual; if (!d) return;
var e = Util.arr(d.etapas).filter(function (g) { return g.id === c; })[0];
if (!e) return;
var f = this;
UI.modal("Renomear etapa",
'<div class="field"><label>Nome da etapa</label><input id="et-nome" value="' + Util.esc(e.nome) + '"></div>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
Orcamento.renomearEtapa(d, c, (UI.el("et-nome") || {}).value || e.nome);
var g = f.persistir(); UI.fecharModal(); f.render();
if (f._gravou(g)) UI.toast("Etapa renomeada.", "ok");
} }
]);
setTimeout(function () { var g = UI.el("et-nome"); if (g) { g.focus(); g.select(); } }, 50);
},
addSubEtapa: function (c) {
var d = this, e = this.orcAtual; if (!e) return;
var f = Util.arr(e.etapas).filter(function (p) { return p.id === c; })[0];
if (!f) return;
var g = Orcamento.subEtapas(f), h = {};
g.forEach(function (p) { h[p.id] = true; });
var i = Util.arr(f.itens).filter(function (p) { return !(p.subEtapaId && h[p.subEtapaId]); }).length;
var j = String(Util.arr(e.etapas).indexOf(f) + 1);
var k = 0;
g.forEach(function (p) {
if (Util.arr(f.itens).filter(function (q) { return q.subEtapaId === p.id; }).length) k++;
});
var l = j + "." + (k + 1);
var m = j + "." + (i + k + 1);
var n = i ? l : m;
var o = '<p class="muted" style="margin-top:0">A etapa <b>' + j + ' ' + Util.esc(f.nome) +
'</b> passa a ter blocos: a sub etapa vira <b><span id="sub-prev">' + n +
'</span></b> e as composições dela numeram <b><span id="sub-prev2">' + n + '</span>.1</b>, <b>.2</b>…</p>' +
'<div class="field"><label>Nome da sub etapa</label><input id="sub-nome" placeholder="Ex.: Canteiro de Obras" autofocus></div>' +
(i ? '<label style="display:flex;gap:8px;align-items:flex-start;font-size:13px;cursor:pointer">' +
'<input type="checkbox" id="sub-mover" checked style="margin-top:3px">' +
'<span>Mover para dentro dela <b>' + i + ' item(ns)</b> que já estão nesta etapa.' +
'<br><span class="muted">Desmarcado, eles continuam soltos e a sub etapa entra depois deles.</span></span></label>' : "");
UI.modal("Nova sub etapa de " + f.nome, o, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar sub etapa", classe: "primary", onClick: function () {
var p = String((UI.el("sub-nome") || {}).value || "").trim();
var q = !!((UI.el("sub-mover") || {}).checked);
var r = Orcamento.addSubEtapa(e, c, p, q);
if (!r) { UI.fecharModal(); return; }
if (d.expandirEtapa) d.expandirEtapa(c, r.id);
var s = d.persistir(); UI.fecharModal(); d.render();
if (d._gravou(s)) UI.toast("Sub etapa criada." + (q && i ? " " + i + " item(ns) foram para dentro dela." : ""), "ok");
} }
]);
setTimeout(function () {
var p = UI.el("sub-nome"); if (p) p.focus();
var q = UI.el("sub-mover");
if (q) q.onchange = function () {
var r = q.checked ? l : m;
var s = UI.el("sub-prev"), t = UI.el("sub-prev2");
if (s) s.textContent = r; if (t) t.textContent = r;
};
}, 50);
},
renomearSubEtapa: function (c, d) {
var e = this, f = this.orcAtual; if (!f) return;
var g = Util.arr(f.etapas).filter(function (i) { return i.id === c; })[0];
var h = g && Orcamento.subEtapas(g).filter(function (i) { return i.id === d; })[0];
if (!h) return;
UI.modal("Renomear sub etapa",
'<div class="field"><label>Nome da sub etapa</label><input id="sub-nome" value="' + Util.esc(h.nome) + '"></div>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () {
Orcamento.renomearSubEtapa(f, c, d, (UI.el("sub-nome") || {}).value || h.nome);
var i = e.persistir(); UI.fecharModal(); e.render();
if (e._gravou(i)) UI.toast("Sub etapa renomeada.", "ok");
} }
]);
setTimeout(function () { var i = UI.el("sub-nome"); if (i) { i.focus(); i.select(); } }, 50);
},
removerSubEtapa: function (c, d) {
var e = this, f = this.orcAtual; if (!f) return;
var g = Util.arr(f.etapas).filter(function (j) { return j.id === c; })[0];
var h = g && Orcamento.subEtapas(g).filter(function (j) { return j.id === d; })[0];
if (!h) return;
var i = Util.arr(g.itens).filter(function (j) { return j.subEtapaId === d; }).length;
UI.modal("Remover sub etapa",
'<p>Remover a sub etapa <b>' + Util.esc(h.nome) + '</b>?</p>' +
(i ? '<p class="muted">Os <b>' + i + ' item(ns)</b> dela <b>não são apagados</b> — voltam a ficar soltos na etapa e são renumerados.</p>'
: '<p class="muted">Ela está vazia.</p>'), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Remover sub etapa", classe: "", onClick: function () {
UI.fecharModal();
Orcamento.removerSubEtapa(f, c, d);
var j = e.persistir(); e.render();
if (e._gravou(j)) UI.toast(i ? i + " item(ns) voltaram para a etapa." : "Sub etapa removida.", "ok");
} }
]);
},
recolherTodasEtapas: function () {
var c = this.orcAtual; if (!c) return;
var d = this._etapasRecolhidas[c.id] || (this._etapasRecolhidas[c.id] = {});
var e = [];
(c.etapas || []).forEach(function (g) {
e.push(g.id);
Orcamento.subEtapas(g).forEach(function (h) { e.push(h.id); });
});
var f = e.some(function (g) { return !d[g]; });
e.forEach(function (g) { if (f) d[g] = true; else delete d[g]; });
this.render();
},
removerEtapa: function (c) {
var d = this, e = this.orcAtual;
var f = e && (e.etapas || []).filter(function (j) { return j.id === c; })[0];
var g = f ? (f.itens || []).length : 0;
var h = f ? Orcamento.subEtapas(f).length : 0;
var i = f ? Orcamento.travadosNaEtapa(e, f) : 0;
if (i) {
UI.toast("A etapa " + ((f && f.nome) || "") + " tem " + i + " item(ns) da planilha do órgão e não pode ser removida. " +
Orcamento._recadoTrava("remover"), "aviso", 12000);
return;
}
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("lixeira", 15) : "") + " Remover etapa",
'<p>Remover a etapa <b>' + Util.esc((f && f.nome) || "") + '</b>' +
(h ? ' com <b>' + h + ' sub etapa(s)</b>' + (g ? ' e' : '') : '') +
(g ? ' com <b>' + g + ' item(ns)</b>' : '') + '?<br><span class="muted">Essa ação não tem desfazer.</span></p>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "" + (typeof Icones !== "undefined" ? Icones.get("lixeira", 15) : "") + " Remover", classe: "", onClick: function () {
UI.fecharModal();
Orcamento.removerEtapa(e, c);
d.persistir(); d.render();
} }
]);
},
removerItem: function (c, d) {
Orcamento.removerItem(this.orcAtual, c, d);
this.persistir(); this.render();
},
_sel: {}, _selOrc: "", _selAncora: "",
_loteOrc: {},
_selRefs: function () {
var c = this.orcAtual, d = [], e = this;
if (!c || this._selOrc !== c.id) return d;
var f = {};
Array.prototype.forEach.call(document.querySelectorAll("#main tr.lin[data-sel]"), function (i) {
var j = i.getAttribute("data-sel");
if (e._sel[j]) { var k = j.split("|"); d.push({ etapaId: k[0], itemId: k[1] }); f[j] = 1; }
});
for (var g in this._sel) {
if (this._sel[g] && !f[g]) { var h = g.split("|"); if (Orcamento._achaItem(c, { etapaId: h[0], itemId: h[1] })) d.push({ etapaId: h[0], itemId: h[1] }); }
}
return d;
},
_selPintar: function () {
var c = this, d = this.orcAtual; if (!d) return;
Array.prototype.forEach.call(document.querySelectorAll("#main tr.lin[data-sel]"), function (l) {
var m = !!(c._selOrc === d.id && c._sel[l.getAttribute("data-sel")]);
if (m) l.classList.add("lin-sel"); else l.classList.remove("lin-sel");
var n = l.querySelector("input[data-acao=\"pl-nt-sel\"]"); if (n) n.checked = m;
});
var e = document.getElementById("pl-sel-bar"), f = "", g = "";
if (e) { f = (document.getElementById("pl-sel-qtd") || {}).value || ""; g = (document.getElementById("pl-sel-etapa") || {}).value || ""; }
var h = UI.renderSelBar(d, this._selOrc === d.id ? this._sel : {});
if (e) { if (h) e.outerHTML = h; else e.parentNode.removeChild(e); }
else if (h) {
var i = document.querySelector("#main .pl-col") || document.getElementById("main");
if (i) i.insertAdjacentHTML("afterbegin", h);
}
if (h && e) {
var j = document.getElementById("pl-sel-qtd"), k = document.getElementById("pl-sel-etapa");
if (j) j.value = f;
if (k && g) k.value = g;
}
},
_selLimpar: function () { this._sel = {}; this._selAncora = ""; this._selPintar(); },
_selDefinir: function (c) {
var d = this;
this._sel = {}; this._selOrc = this.orcAtual ? this.orcAtual.id : "";
Util.arr(c).forEach(function (e) { d._sel[e.etapaId + "|" + e.itemId] = true; });
},
_planilhaClick: function (c) {
if (this.tela !== "editor" || this.aba !== "planilha" || !this.orcAtual || !c.target || !c.target.closest) return false;
var d = c.target.closest("#main tr.lin[data-sel]"); if (!d) return false;
if (c.target.closest("input, select, textarea, button, a, label, [data-ver-insumos], [data-memoria], [data-ajuste], [data-del-item], [data-mover-item], [data-bdi-dif]")) return false;
var e = c.ctrlKey || c.metaKey, f = c.shiftKey, g = !!c.target.closest("td.num-item");
if (!e && !f && !g) return false;
var h = this.orcAtual, i = d.getAttribute("data-sel");
if (this._selOrc !== h.id) { this._sel = {}; this._selOrc = h.id; this._selAncora = ""; }
if (f && this._selAncora) {
var j = Array.prototype.filter.call(document.querySelectorAll("#main tr.lin[data-sel]"), function (p) { return !/\b(oculta|abc-fora)\b/.test(p.className); });
var k = j.map(function (p) { return p.getAttribute("data-sel"); });
var l = k.indexOf(this._selAncora), m = k.indexOf(i);
if (l > -1 && m > -1) {
if (!e) this._sel = {};
for (var n = Math.min(l, m); n <= Math.max(l, m); n++) this._sel[k[n]] = true;
}
try { window.getSelection().removeAllRanges(); } catch (p) {}
} else if (e) {
if (this._sel[i]) delete this._sel[i]; else this._sel[i] = true;
this._selAncora = i;
} else {
var o = this._sel[i] && Object.keys(this._sel).length === 1;
this._sel = {}; if (!o) this._sel[i] = true;
this._selAncora = i;
}
this._selPintar();
return true;
},
_planilhaTecla: function (c) {
if (this.tela !== "editor" || this.aba !== "planilha" || !this.orcAtual) return false;
if (document.getElementById("modal-bg") || document.fullscreenElement) return false;
var d = c.key, e = c.ctrlKey || c.metaKey, f = c.altKey, g = c.target;
var h = !!(g && g.matches && g.matches("input, textarea, select, [contenteditable='true']"));
var i = (g && g.closest) ? g.closest("#main tr.lin[data-sel]") : null;
if (h && !i) return false;
var j = (d === "Insert" || (e && !f && !c.shiftKey && d === "Enter"));
var k = e && !f && !c.shiftKey && String(d).toLowerCase() === "d";
var l = f && !e && !c.shiftKey && (d === "ArrowUp" || d === "ArrowDown");
var m = (d === "Delete") && !e && !f && !c.shiftKey && !h;
var n = (d === "Escape") && !h;
if (!(j || k || l || m || n)) return false;
if (n) { if (!Object.keys(this._sel).length) return false; this._selLimpar(); return true; }
var o = this.orcAtual, p = this._selRefs();
if (!p.length && i) { var q = i.getAttribute("data-sel").split("|"); p = [{ etapaId: q[0], itemId: q[1] }]; }
if (!p.length) return false;
c.preventDefault();
if (j) {
var r = p[p.length - 1], s = Orcamento._achaItem(o, r);
this.abrirBuscaSinapi(r.etapaId, "", (s && s.item.subEtapaId) || "", r.itemId);
return true;
}
if (k) {
var t = [], u = 0;
p.forEach(function (x) { var y = Orcamento.duplicarItem(o, x.etapaId, x.itemId); if (y) t.push({ etapaId: x.etapaId, itemId: y }); else u++; });
if (!t.length) { UI.toast("Nada para duplicar: " + (u ? "item do órgão não se duplica." : "linha não encontrada."), "erro"); return true; }
this._selDefinir(t); this.persistir(); this.render();
UI.toast(t.length + (t.length === 1 ? " item duplicado" : " itens duplicados") + " logo abaixo do original" + (u ? " (" + u + " do órgão ficou de fora)" : "") + ".", "ok");
return true;
}
if (l) {
var v = Orcamento.moverItens(o, p, d === "ArrowUp" ? -1 : 1);
if (!v) return true;
this._selDefinir(p); this.persistir(); this.render();
var w = document.querySelector("#main tr.lin-sel"); if (w && w.scrollIntoView) w.scrollIntoView({ block: "nearest" });
return true;
}
if (m) { this._confirmarExcluirLinhas(p); return true; }
return false;
},
_confirmarExcluirLinhas: function (c) {
var d = this, e = this.orcAtual, f = 0, g = 0;
c.forEach(function (h) { var i = Orcamento._achaItem(e, h); if (i) { g++; f += Orcamento.custoItem(i.item); } });
if (!g) return;
UI.modal(g === 1 ? "Excluir 1 item?" : "Excluir " + g + " itens?",
'<p style="margin:0 0 8px">' + (g === 1 ? "O item sai" : "Os " + g + " itens saem") + ' da planilha e o custo direto do orçamento diminui <b>' + Util.esc(Util.fmtMoeda(f)) + '</b>.</p>' +
'<p class="muted" style="margin:0;font-size:var(--t-peq)">Medições, compras e cronograma que já usam estes itens não são apagados por aqui.</p>',
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Excluir", classe: "primary", onClick: function () {
var h = Orcamento.removerItens(e, c);
UI.fecharModal(); d._selDefinir([]); d.persistir(); d.render();
UI.toast(h.removidos + (h.removidos === 1 ? " item excluído" : " itens excluídos") + (h.travados ? "; " + h.travados + " do órgão não saem no modo licitação" : "") + ".", h.removidos ? "ok" : "erro");
} }]);
UI.modalConsulta();
},
_planilhaLote: function (c) {
var d = this.orcAtual, e = this._selRefs();
if (!d || !e.length) return;
if (c === "pl-sel-limpar") { this._selLimpar(); return; }
if (c === "pl-sel-excluir") { this._confirmarExcluirLinhas(e); return; }
if (c === "pl-sel-qtd") {
var f = Util.num((document.getElementById("pl-sel-qtd") || {}).value);
if (!(f > 0)) { UI.toast("Informe uma quantidade maior que zero.", "erro"); return; }
var g = Orcamento.definirQuantidadeItens(d, e, f);
this.persistir(); this.render();
UI.toast("Quantidade " + Util.fmtNum(f, 2) + " definida em " + g.alterados + (g.alterados === 1 ? " item" : " itens") + (g.travados ? "; " + g.travados + " do órgão não muda de quantidade no modo licitação" : "") + ".", g.alterados ? "ok" : "erro");
return;
}
if (c === "pl-sel-mover") {
var h = (document.getElementById("pl-sel-etapa") || {}).value || "";
if (!h) { UI.toast("Escolha a etapa de destino.", "erro"); return; }
var i = Orcamento.moverItensParaEtapa(d, e, h);
if (!i.movidos) { UI.toast(i.mesma ? "Os itens já estão nessa etapa." : "Nenhum item pôde ser movido.", "erro"); return; }
if (this.expandirEtapa) this.expandirEtapa(h, "");
this._selDefinir(i.refs);
this.persistir(); this.render();
UI.toast(i.movidos + (i.movidos === 1 ? " item movido" : " itens movidos") + " para o fim da etapa" + (i.travados ? "; " + i.travados + " do órgão ficou de fora" : "") + ".", "ok");
}
},
_abrirAtalhos: function () {
var c = [["Clique no número do item", "seleciona a linha"], ["Ctrl + clique", "soma ou tira uma linha da seleção"], ["Shift + clique", "seleciona a faixa até a linha clicada"],
["Insert ou Ctrl + Enter", "inserir item abaixo da linha"], ["Ctrl + D", "duplicar a linha (ou as selecionadas)"], ["Alt + ↑ / ↓", "mover a linha (ou as selecionadas)"],
["Delete", "excluir, com confirmação"], ["Esc", "limpar a seleção"]];
UI.modal("Atalhos da planilha",
'<p class="muted" style="margin:0 0 10px;font-size:var(--t-peq)">Valem na linha em foco ou nas linhas selecionadas. Delete não age enquanto você digita numa célula.</p>' +
'<dl class="atalhos">' + c.map(function (d) { return '<dt>' + Util.esc(d[0]) + '</dt><dd>' + Util.esc(d[1]) + '</dd>'; }).join("") + '</dl>',
[{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
UI.modalConsulta();
},
fecharValor: function () {
var c = this, d = this.orcAtual;
if (!d) return;
if (typeof Fechamento === "undefined") { UI.toast("Módulo de fechamento indisponível.", "erro"); return; }
var e = Orcamento.totais(d);
if (!(Util.num(e.precoVenda) > 0)) { UI.toast("Lance itens no orçamento antes de fechar em um valor.", "erro"); return; }
this._fx = { modos: ["bdi"], pesos: {} };
var f = "";
Fechamento.ORDEM_MODOS.forEach(function (o, p) {
var q = Fechamento.MODOS[o];
f += '<div style="border-top:1px solid var(--borda);padding:8px 0">' +
'<label class="ow-check" style="display:flex;align-items:flex-start;gap:8px;margin:0">' +
'<input type="checkbox" class="fx-modo" value="' + o + '"' + (p === 0 ? " checked" : "") + '>' +
"<span style=\"flex:1\"><b>" + Util.esc(q.rotulo) + "</b>" + (p === 0 ? ' <span style="font-size:10px;color:#16a34a;font-weight:700">RECOMENDADO</span>' : "") +
'<br><span class="muted" style="font-size:11px">' + Util.esc(q.resumo) + "</span>" +
'<br><span class="muted" style="font-size:11px;font-style:italic">' + Util.esc(q.quando) + "</span></span>" +
'<span class="fx-peso-box" data-para="' + o + '" style="display:none;white-space:nowrap">' +
'<input class="cell fx-peso" data-modo="' + o + '" style="width:62px;text-align:right;padding:4px" inputmode="decimal"> %' +
"</span></label></div>";
});
var g = Util.arr(d.etapas).some(function (o) { return o && o.opcional; });
var h = g ? e.precoObrigatorio : e.precoVenda;
var i =
'<div class="muted" style="font-size:12px;margin-top:0">' + (g ? "O valor da proposta (sem os adicionais opcionais) está hoje em " : "O orçamento está hoje em ") +
"<b>" + Util.fmtMoeda(h) + "</b> " +
(g
? '<span style="font-size:11px">(BDI ' + Util.fmtPct(e.bdiPercentual) + ")</span>" +
'<div data-fx-opc="1" style="margin-top:4px">Os adicionais opcionais (<b>' + Util.fmtMoeda(e.precoOpcional) + "</b>) ficam fora do valor que você digitar — é o mesmo total que a capa da proposta imprime. Os itens deles não recebem a diferença.</div>"
: '<span style="font-size:11px">(custo ' + Util.fmtMoeda(e.custoDireto) + " + BDI " + Util.fmtPct(e.bdiPercentual) + ")</span>") +
"</div>" +
'<div style="margin-top:12px">' +
'<label style="font-weight:600;font-size:12px;display:block">Quanto você quer que o orçamento dê?</label>' +
'<input id="fx-alvo" class="cell" style="width:100%;font-size:19px !important;padding:9px;font-weight:700" ' +
'inputmode="decimal" placeholder="Ex.: 150.000,00" autocomplete="off">' +
"</div>" +
'<div id="fx-efeito" style="margin-top:10px"></div>' +
'<div style="margin-top:12px">' +
'<label style="font-weight:600;font-size:12px;display:block;margin-bottom:2px">De onde sai a diferença?</label>' +
'<div class="muted" style="font-size:11px;margin-bottom:4px">Esta escolha é o que separa um orçamento que se defende de um que não se explica.</div>' +
f +
"</div>" +
'<div id="fx-avisos" style="margin-top:8px"></div>';
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("dinheiro", 15) : "") + " Fechar o orçamento em um valor", i, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () { c.fecharAplicar(); } }
]);
var j = UI.el("fx-alvo");
if (j) {
j.oninput = function () { c._fxDigitou(); };
j.focus();
}
var k = document.querySelectorAll(".fx-modo");
for (var l = 0; l < k.length; l++) {
k[l].onchange = function () { c._fxSincronizar(true); };
}
var m = document.querySelectorAll(".fx-peso");
for (var n = 0; n < m.length; n++) {
m[n].oninput = function () { c._fx.manual = true; c._fxDigitou(); };
}
this._fxSincronizar(true);
},
_fxDigitou: function () {
var c = this, d = this._fx;
clearTimeout(d.relogio);
if (!(d.ms > 120)) { this.fecharSimular(); return; }
d.relogio = setTimeout(function () { if (c._fx === d && UI.el("fx-alvo")) c.fecharSimular(); }, 250);
},
_fxSincronizar: function (c) {
var d = this, e = this.orcAtual;
var f = [];
document.querySelectorAll(".fx-modo").forEach(function (i) { if (i.checked) f.push(i.value); });
this._fx.modos = f;
if (this._fxUsaParcela()) this._fxPrepararDivisao();
var g = f.length > 1;
document.querySelectorAll(".fx-peso-box").forEach(function (i) {
i.style.display = (g && f.indexOf(i.dataset.para) >= 0) ? "" : "none";
});
if (g && c && !this._fx.manual) {
var h = Fechamento.pesosSugeridos(e, f, this._fxOpts());
h.forEach(function (i) {
var j = document.querySelector('.fx-peso[data-modo="' + i.modo + '"]');
if (j) j.value = Util.fmtNum(i.pct, 1);
});
}
this.fecharSimular();
},
_fxLimiteMs: 25000,
_fxUsaParcela: function () {
return ((this._fx && this._fx.modos) || []).some(function (c) { return !!(Fechamento.MODOS[c] || {}).parcela; });
},
_fxOpts: function () {
var c = this._fx || {};
return c.divisao ? { divisao: c.divisao, motivosSemDivisao: c.motivos || "", naoCarregada: !!c.naoCarregou } : {};
},
_fxMedirDivisao: function () {
var c = this.orcAtual, d = this._fx;
if (!c || !d || typeof Colunas === "undefined") return;
var e = this._colunasCtx(c);
d.divisao = Fechamento.mapaDivisao(c, e);
var f = [], g = false, h = 0, i = false;
Util.arr(c.etapas).forEach(function (j) {
if (!j || j.opcional) return;
Util.arr(j.itens).forEach(function (k) {
if (!Fechamento.elegivel(k, null) || Fechamento.parcelasDe(k, d.divisao)) return;
var l = Colunas.motivoSem(k, e);
var m = (e && l.chave === "nao-carregada") ? e.estado(Colunas.fonteDoItem(k), k) : "";
var n = /^outro-regime/.test(m) ? "a base carregada é de outro regime (desonerado ou não desonerado)"
: (m === "sem-arquivo" ? "não há arquivo do analítico para esta UF" : (Colunas.MOTIVOS[l.chave] || l.chave));
if (f.indexOf(n) < 0) f.push(n);
if (!m) return;
if (m === "carregando") g = true;
else if (m === "falhou" || m === "pendente" || m === "outra-uf") { h++; i = true; }
else if (/^outro-regime/.test(m)) i = true;
});
});
d.motivos = f.join("; ");
d.buscando = g; d.falta = h; d.pedir = i;
},
_fxPrepararDivisao: function () {
var c = this, d = this._fx, e = this.orcAtual;
if (!d || d.preparou) return;
d.preparou = true; d.naoCarregou = false;
var f = d.vez = (d.vez || 0) + 1;
var g = function () { try { c._colunasAnaGarantir(e, true); } catch (l) {} c._fxMedirDivisao(); };
g();
if (!d.buscando) { d.naoCarregou = d.falta > 0; return; }
var h = Date.now() + this._fxLimiteMs, i = 0, j = false;
var k = function () {
if (c._fx !== d || d.vez !== f || c.orcAtual !== e || !UI.el("fx-alvo")) return;
c._fxMedirDivisao();
if (!d.buscando && d.pedir && i++ < 3) g();
if (d.buscando) {
if (!j && Date.now() < h) { setTimeout(k, 400); return; }
d.buscando = false;
if (!j) { j = true; d.naoCarregou = true; c._fxSincronizar(true); }
setTimeout(k, 1500);
return;
}
d.naoCarregou = d.falta > 0;
c._fxSincronizar(true);
};
setTimeout(k, 400);
},
_fxAvisoBase: function () {
return '<div data-fx-base="1" style="padding:8px 10px;border-radius:6px;background:rgba(234,88,12,.08);border:1px solid rgba(234,88,12,.28);font-size:12px;margin-bottom:5px">' +
"⚠ A composição de parte dos itens não foi carregada da base, e esta conta não os inclui. Confira a internet." +
'<div style="margin-top:6px"><button type="button" class="btn sm" data-fx-denovo="1">Tentar de novo</button></div></div>';
},
_fxTentarDeNovo: function () {
var c = this._fx, d = this._anaBasesSt || {};
if (!c) return;
this._colAnaTent = null; this._colAnaSt = null;
Object.keys(d).forEach(function (e) { if (d[e] && d[e].estado === "falhou") delete d[e]; });
c.preparou = false;
this._fxSincronizar(true);
},
_fxCriterios: function () {
var c = [];
var d = (this._fx && this._fx.modos) || [];
if (d.length === 1) return [{ modo: d[0], pct: 100 }];
d.forEach(function (e) {
var f = document.querySelector('.fx-peso[data-modo="' + e + '"]');
c.push({ modo: e, pct: f ? Util.num(f.value) : 0 });
});
return c;
},
_fxAlvo: function () {
var c = UI.el("fx-alvo");
return c ? Util.num(c.value) : 0;
},
fecharSimular: function () {
var c = this.orcAtual, d = UI.el("fx-efeito"), e = UI.el("fx-avisos");
if (!c || !d) return;
var f = this._fxAlvo(), g = this._fxCriterios();
if (!g.length) {
d.innerHTML = '<div style="padding:8px;border-radius:6px;background:rgba(220,38,38,.08);color:#dc2626;font-size:12px">Marque ao menos uma forma de distribuir a diferença.</div>';
if (e) e.innerHTML = ""; this._fx.sim = null; return;
}
if (!(f > 0)) { d.innerHTML = ""; if (e) e.innerHTML = ""; this._fx.sim = null; return; }
var h = 0; g.forEach(function (p) { h += Util.num(p.pct); });
if (g.length > 1 && Math.abs(h - 100) > 0.5) {
d.innerHTML = '<div style="padding:8px;border-radius:6px;background:rgba(234,88,12,.10);color:#ea580c;font-size:12px">' +
"As porcentagens somam <b>" + Util.fmtNum(h, 1) + "%</b> — ajuste para fechar 100%.</div>";
if (e) e.innerHTML = ""; this._fx.sim = null; return;
}
if (this._fx.buscando && this._fxUsaParcela()) {
d.innerHTML = '<div class="muted" data-fx-buscando="1" style="padding:8px;font-size:12px">Buscando na base a divisão em mão de obra, material e equipamento dos itens. A conta aparece em instantes.</div>';
if (e) e.innerHTML = ""; this._fx.sim = null; return;
}
var i = Date.now();
var j = (g.length > 1) ? Fechamento.simularMulti(c, f, g, this._fxOpts()) : Fechamento.simular(c, f, g[0].modo, this._fxOpts());
this._fx.ms = Date.now() - i;
this._fx.sim = j;
var k = (this._fx.naoCarregou && this._fxUsaParcela()) ? this._fxAvisoBase() : "";
if (!j.ok) {
d.innerHTML = '<div style="padding:8px;border-radius:6px;background:rgba(220,38,38,.08);color:#dc2626;font-size:12px">' + Util.esc(j.erro) + "</div>";
if (e) { e.innerHTML = k; this._fxLigarBotoes(e); }
return;
}
var l = j.delta > 0;
var m = l ? "#16a34a" : "#ea580c";
var n = '<div style="padding:9px 11px;border-radius:8px;background:' + (l ? "rgba(22,163,74,.08)" : "rgba(234,88,12,.08)") + '">' +
'<span style="font-size:13px">' + (l ? "Acréscimo" : "Desconto") + ' de <b style="color:' + m + ';font-size:16px">' +
Util.fmtMoeda(Math.abs(j.delta)) + "</b> " +
'<span class="muted" style="font-size:11px">(' + Util.fmtNum(Math.abs(j.delta) / j.atual * 100, 2) + "% sobre o valor atual)</span></span>";
if (j.multi) {
n += '<div style="margin-top:6px;font-size:12px">';
(j.partes || []).forEach(function (p) {
var q = Fechamento.MODOS[p.modo] || {};
n += '<div style="display:flex;justify-content:space-between;gap:8px;padding:2px 0">' +
"<span>" + Util.esc(q.rotulo || p.modo) + ' <span class="muted">' + Util.fmtNum(p.pct, 1) + "%</span></span>" +
"<b>" + Util.fmtMoeda(p.valor) + "</b>" +
(p.bdiNovo != null ? ' <span class="muted">(BDI → ' + Util.fmtPct(p.bdiNovo) + ")</span>"
: (p.itens ? ' <span class="muted">(' + p.itens + " itens)</span>" : "")) +
"</div>";
});
n += '<div class="muted" style="font-size:11px;margin-top:4px">Os custos são ajustados primeiro e o BDI fecha por último — é o único que não distorce custo nenhum.</div>';
n += "</div>";
} else if (j.modo === "bdi") {
n += '<div style="margin-top:5px;font-size:12px">BDI vai de <b>' + Util.fmtPct(j.bdiAtual) +
"</b> para <b>" + Util.fmtPct(j.bdiNovo) + "</b>. " +
'<span class="muted">Nenhum custo é alterado.</span></div>';
} else {
n += j.semTeto ? "" : '<div style="margin-top:5px;font-size:12px">' + j.itensAfetados + " item(ns) terão o custo ajustado" +
(j.fator ? " (fator <b>" + Util.fmtNum(j.fator, 4) + "</b>)" : "") + ". " +
'<span class="muted">O BDI não muda.' +
(j.pelaComposicao ? " Em " + j.pelaComposicao + " a divisão vem da composição do item, como na coluna Custo MO/MAT/EQ." : "") + "</span></div>";
}
n += "</div>";
d.innerHTML = n;
if (e) {
var o = k;
(j.bloqueios || []).forEach(function (p) {
o += '<div style="padding:8px 10px;border-radius:6px;background:rgba(220,38,38,.10);border:1px solid rgba(220,38,38,.35);font-size:12px;margin-bottom:5px">' +
"⛔ <b>Não dá para aplicar:</b> " + Util.esc(p) + "</div>";
});
if (j.semTeto) {
o += '<div style="margin:0 0 6px"><button type="button" class="btn sm" data-fx-todos="1">Distribuir em todos os itens</button></div>';
}
(j.avisos || []).forEach(function (p) {
o += '<div style="padding:8px 10px;border-radius:6px;background:rgba(234,88,12,.08);border:1px solid rgba(234,88,12,.28);font-size:12px;margin-bottom:5px">' +
"⚠ " + Util.esc(p) + "</div>";
});
e.innerHTML = o;
this._fxLigarBotoes(e);
}
},
_fxLigarBotoes: function (c) {
var d = this, e = function (h) { return c.querySelector ? c.querySelector(h) : null; };
var f = e("[data-fx-todos]"), g = e("[data-fx-denovo]");
if (f) f.onclick = function () {
document.querySelectorAll(".fx-modo").forEach(function (h) { h.checked = h.value === "total"; });
d._fx.manual = false;
d._fxSincronizar(true);
};
if (g) g.onclick = function () { d._fxTentarDeNovo(); };
},
fecharAplicar: function () {
var c = this, d = this.orcAtual;
if (!d) return;
var e = this._fxAlvo(), f = this._fxCriterios();
if (!f.length) { UI.toast("Marque ao menos uma forma de distribuir a diferença.", "erro"); return; }
if (!(e > 0)) { UI.toast("Informe o valor final desejado.", "erro"); return; }
var g = 0; f.forEach(function (n) { g += Util.num(n.pct); });
if (f.length > 1 && Math.abs(g - 100) > 0.5) {
UI.toast("As porcentagens somam " + Util.fmtNum(g, 1) + "% — ajuste para fechar 100%.", "erro"); return;
}
if (this._fx.buscando && this._fxUsaParcela()) { UI.toast("Ainda estou buscando na base a divisão dos itens. Tente de novo em instantes.", "aviso"); return; }
var h = f.length > 1, i = this._fxOpts();
var j = h ? Fechamento.simularMulti(d, e, f, i) : Fechamento.simular(d, e, f[0].modo, i);
if (!j.ok) { UI.toast(j.erro, "erro"); return; }
if (j.bloqueios && j.bloqueios.length) { UI.toast(j.bloqueios[0], "erro"); return; }
var k = function () {
var n = { por: (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) ? (Auth.usuario().email || "") : "",
divisao: i.divisao, motivosSemDivisao: i.motivosSemDivisao };
var o = h ? Fechamento.aplicarMulti(d, e, f, n)
: Fechamento.aplicar(d, e, f[0].modo, n);
if (!o.ok) { UI.toast(o.erro, "erro"); return; }
var p = c.persistir(); UI.fecharModal(); c.render();
if (!c._gravou(p)) return;
var q = "Orçamento fechado em " + Util.fmtMoeda(o.atingido);
if (j.semOpcionais) q += " sem os adicionais opcionais (eles estão em " + Util.fmtMoeda(Orcamento.totais(d).precoOpcional) + ")";
if (o.sobra && Math.abs(o.sobra) >= 0.01) q += " (o mais perto possível de " + Util.fmtMoeda(e) + ")";
if (o.itensAfetados) q += " — " + o.itensAfetados + " item(ns) ajustado(s), com justificativa registrada.";
else q += " — BDI ajustado, nenhum custo alterado.";
UI.toast(q, "ok");
};
var l = f.some(function (n) { return Fechamento.MODOS[n.modo].mexeEmCusto; });
var m = !h ? j.itensAfetados : (j.itensUnicos != null ? j.itensUnicos : (j.partes || []).reduce(function (n, o) { return n + (o.itens || 0); }, 0));
if (l) {
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") + " Confirmar o ajuste nos custos",
'<p style="font-size:13px;margin-top:0">Isto vai alterar o <b>custo unitário de ' + m +
" item(ns)</b> para o orçamento fechar em <b>" + Util.fmtMoeda(e) + "</b>.</p>" +
'<p style="font-size:12px" class="muted">Cada item alterado fica marcado na planilha com o selo de ajuste e guarda a justificativa — ' +
"ela sai na aba de justificativas do Excel. Dá para desfazer tudo depois, num clique.</p>",
[
{ texto: "Voltar", classe: "ghost", onClick: function () { c.fecharValor(); } },
{ texto: "Confirmar e aplicar", classe: "primary", onClick: k }
]);
} else {
k();
}
},
_licTextoMoCoef: function (c) {
var d = c.moCoef || {}, e = (d.semComposicao || []).length, f = (d.semMO || []).length;
var g = "Mão de obra pelo coeficiente em " + (d.itensMO || 0) + " item(ns), com o custo da hora da tabela.";
if (e) g += " " + e + " item(ns) sem composição: desconto no preço.";
if (f) g += " " + f + " item(ns) sem mão de obra na composição: desconto no preço.";
return g;
},
_planilhaAnaliticos: function (c, d, e) {
var f = Orcamento.garantirConfig(c);
var g = f.analiticosPlanilha = (f.analiticosPlanilha && typeof f.analiticosPlanilha === "object") ? f.analiticosPlanilha : { ativo: false, abertos: {} };
if (!g.abertos || typeof g.abertos !== "object") g.abertos = {};
if (d === "pl-an-toggle") g.ativo = !g.ativo;
else if (d === "pl-an-abrir") { g.ativo = true; g.abertos = {}; (c.etapas || []).forEach(function (i) { (i.itens || []).forEach(function (j) { g.abertos[j.id] = true; }); }); }
else if (d === "pl-an-fechar") g.abertos = {};
else if (d === "pl-an-item") {
var h = String(e || "").split("|")[1];
if (h) { if (g.abertos[h]) delete g.abertos[h]; else g.abertos[h] = true; }
}
this.persistir(); this.render();
},
licitacaoDesconto: function () {
var c = this, d = this.orcAtual;
if (!d || typeof Licitacao === "undefined") return;
var e = Licitacao.cfg(d) || {}, f = (e.leitura && e.leitura.tabelas) || {}, g = null;
var h = (typeof AnaliticoBases !== "undefined" && typeof LicitacaoDocs !== "undefined")
? new Promise(function (q) { c._licPegarBase(e, function (r) { g = r; q(r); }, d); })
: Promise.resolve(null);
var i = function () { return { incidencia: (UI.el("lic-desc-inc") || {}).value, base: g, moCoeficiente: !!(UI.el("lic-desc-mo") || {}).checked }; };
var j = Licitacao.moCoefEscolhido(d) ? " checked" : "";
UI.modal("Desconto linear sobre a referência do órgão",
'<p style="font-size:13px;margin-top:0">O percentual é sobre o preço de referência <b>com BDI</b> da planilha do órgão, no total da proposta. ' +
'Quantidade, descrição e unidade não mudam. É possível desfazer depois.</p>' +
'<div class="field"><label>Desconto (%)</label><input id="lic-desc-pct" type="text" inputmode="decimal" placeholder="Ex.: 12,5"></div>' +
'<div class="field"><label>Onde o desconto incide</label><select id="lic-desc-inc">' +
'<option value="todos">Linear: igual em todos os itens</option><option value="MAT">Só no material</option>' +
'<option value="MO">Só na mão de obra</option><option value="EQ">Só no equipamento</option></select></div>' +
'<div class="field" id="lic-desc-mo-box"><label style="font-weight:normal;cursor:pointer"><input type="checkbox" id="lic-desc-mo"' + j + '> Mão de obra pelo coeficiente (mantém o custo da hora da tabela e da convenção). Material e equipamento: no preço.</label></div>' +
'<div id="lic-desc-prev" class="muted" style="font-size:13px;min-height:54px">Informe o percentual para ver o total que resulta.</div>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Aplicar desconto", classe: "primary", onClick: function () {
var q = Util.num((UI.el("lic-desc-pct") || {}).value);
h.then(function () {
var r = Licitacao.aplicarDesconto(d, q, i());
if (!r.ok) { UI.toast(r.erro, "erro"); return; }
var s = c.persistir(); UI.fecharModal(); c.render();
if (c._gravou(s)) UI.toast("Desconto linear de " + Util.fmtNum(r.pct, 2) + "% aplicado em " + r.itens + " item(ns): de " + Util.fmtMoeda(r.totalAntes) + " para " + Util.fmtMoeda(r.totalDepois) + "." + (r.moCoeficiente ? " " + c._licTextoMoCoef(r) : ""), "ok");
});
} }
]);
var k = UI.el("lic-desc-pct");
if (k) {
var l = function () {
var q = UI.el("lic-desc-prev"); if (!q) return;
var r = Util.num(k.value);
if (!(r > 0)) { q.textContent = "Informe o percentual para ver o total que resulta."; return; }
var s = Licitacao.simularDesconto(d, r, i());
if (!s.ok) { q.textContent = s.erro; return; }
var t = "Total da proposta: <b>" + Util.esc(Util.fmtMoeda(s.totalAntes)) + "</b> → <b>" + Util.esc(Util.fmtMoeda(s.totalDepois)) + "</b> (" + s.itens + " item(ns)" +
(s.semReferencia ? ", " + s.semReferencia + " sem referência ficam como estão" : "") + ").";
if (s.moCoeficiente && s.fator == null) t += "<br>" + Util.esc(c._licTextoMoCoef(s));
if (s.fator != null) t += "<br>" + Util.esc("Fator nos insumos: " + Util.fmtNum(s.fator, 4) + " (reduz " + Util.fmtNum((1 - s.fator) * 100, 2) + "% cada um). Desconto efetivo: " + Util.fmtNum(s.efetivo, 2) + "%.");
if (s.semComposicao) t += "<br><b>" + s.semComposicao + " item(ns) sem composição conhecida não recebem desconto.</b>";
if (s.auxDescontadas) t += "<br>" + Util.esc(s.auxDescontadas + " composição(ões) auxiliar(es) recebem o mesmo fator nos insumos de dentro.");
if (s.auxSemComposicao && s.auxSemComposicao.length) t += "<br><b>" + Util.esc("Sem composição conhecida, ficam sem desconto as auxiliares " + s.auxSemComposicao.join(", ") + ".") + "</b>";
if (s.auxDivergentes && s.auxDivergentes.length) t += "<br><b>" + Util.esc("A base não explica o preço de " + s.auxDivergentes.join(", ") + " (outra tabela?): ficam sem desconto.") + "</b>";
if (s.baseRecusada) t += "<br><b>" + Util.esc("A base SEINFRA carregada é a " + s.baseRecusada + ", diferente da do projeto: as auxiliares ficam sem desconto.") + "</b>";
s.avisos.resumo.forEach(function (u) { if (u.chave === "teto" || u.chave === "exeq") t += "<br><b>" + Util.esc(u.texto) + "</b>"; });
q.innerHTML = t;
};
k.addEventListener("input", l);
var m = UI.el("lic-desc-inc"), n = UI.el("lic-desc-mo"), o = UI.el("lic-desc-mo-box");
var p = function () { if (o) o.style.display = (m && m.value !== "todos") ? "none" : ""; };
if (m) m.addEventListener("change", function () { p(); l(); });
if (n) n.addEventListener("change", l);
h.then(function () { if (UI.el("lic-desc-prev")) l(); });
try { k.focus(); } catch (q) {}
}
},
licitacaoReadequar: function () {
var c = this, d = this.orcAtual;
if (!d || typeof Licitacao === "undefined") return;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var e = Licitacao.cfg(d) || {}, f = Licitacao.totalProposta(d);
var g = function () {
var n = {}, o = String(d.numero || "ORC").replace(/-L\d+$/, ""), p = 1;
try { Store.listarOrcamentos(Auth.empresaId()).forEach(function (q) { n[String(q.numero || "")] = true; }); } catch (q) {}
while (n[o + "-L" + p]) p++;
return o + "-L" + p;
};
var h = null;
var i = function (n) {
if (h && h.lance === n) return h.r;
var o = Licitacao.readequarAoLance(d, n, { numero: g() });
h = { lance: n, r: o };
return o;
};
var j = Util.num(e.ultimoLance) > 0 ? Util.fmtNum(e.ultimoLance, 2) : "";
UI.modal("Readequar ao lance",
'<p style="font-size:13px;margin-top:0">A proposta atual é de <b>' + Util.esc(Util.fmtMoeda(f)) + '</b>. Informe o <b>último lance</b>: o sistema cria uma <b>cópia</b> do orçamento com todos os preços ' +
'unitários (com BDI) multiplicados pelo mesmo fator (lance ÷ total) e os centavos acertados item a item, sem passar do preço do órgão nem do lance. BDI e encargos ficam iguais. ' +
'O orçamento do certame <b>não muda</b> e a cópia <b>não é devolvida</b> ao CertamePRO sozinha.</p>' +
'<div class="field"><label>Último lance (R$)</label><input id="lic-lance" type="text" inputmode="decimal" placeholder="Ex.: 850.000,00" value="' + Util.esc(j) + '"></div>' +
'<div id="lic-lance-prev" class="muted" style="font-size:13px;min-height:54px">Informe o valor do lance para ver o resultado.</div>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Gerar a cópia e a proposta", classe: "primary", onClick: function () {
var n = Math.round(Util.num((UI.el("lic-lance") || {}).value) * 100) / 100;
var o = i(n);
if (!o.ok) { UI.toast(o.erro, "erro"); return; }
var p = o.copia, q = o.relatorio, r = Auth.empresaId();
try {
var s = Auth.limite("limiteOrcamentos"), t = Store.listarOrcamentos(r).length;
if (s && t >= s) { UI.toast("Limite de " + s + " orçamento(s) do seu plano atingido — a readequação é um orçamento novo.", "erro"); return; }
} catch (v) {}
if (!Store.salvarOrcamento(r, p)) { UI.toast("Não consegui gravar a cópia readequada (armazenamento cheio ou outra janela gravou por cima). Nada foi alterado.", "erro"); return; }
UI.fecharModal();
c._avisouTravado = null;
c.abrirOrcamento(p.id);
var u = q.avisos.length ? "<ul style=\"font-size:13px\">" + q.avisos.map(function (v) { return "<li>" + Util.esc(v) + "</li>"; }).join("") + "</ul>" : "";
UI.modal("Cópia readequada criada",
'<p style="font-size:13px;margin-top:0">O orçamento <b>' + Util.esc(p.numero) + '</b> está aberto, com a proposta em <b>' + Util.esc(Util.fmtMoeda(q.totalNovo)) + '</b> (lance de ' +
Util.esc(Util.fmtMoeda(q.lance)) + '). O original continua em <b>' + Util.esc(String(d.numero || "")) + '</b>.</p>' + u +
'<p class="muted" style="font-size:12.5px">Falta só gerar a proposta completa (carta com o valor por extenso, planilha, resumo, cronograma com os mesmos percentuais, BDI e encargos). ' +
'Para o CertamePRO, entregue o PDF dela na aba da proposta do certame: esta cópia não é devolvida automaticamente.</p>',
[
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Gerar a proposta completa", classe: "primary", onClick: function () { UI.fecharModal(); c.licitacaoPacote(); } }
]);
} }
]);
var k = UI.el("lic-lance"), l = null;
var m = function () {
var n = UI.el("lic-lance-prev"); if (!n) return;
var o = Math.round(Util.num(k.value) * 100) / 100;
if (!(o > 0)) { n.textContent = "Informe o valor do lance para ver o resultado."; return; }
n.textContent = "Calculando…";
setTimeout(function () {
var p = UI.el("lic-lance-prev"); if (!p) return;
var q = i(o);
if (!q.ok) { p.textContent = q.erro; return; }
var r = q.relatorio, s = "Proposta: <b>" + Util.esc(Util.fmtMoeda(r.totalAtual)) + "</b> → <b>" + Util.esc(Util.fmtMoeda(r.totalNovo)) + "</b> (desconto de " +
Util.esc(Util.fmtNum(r.descontoPct, 4)) + "%). " + r.ajustados.length + " item(ns) com acerto de centavos.";
if (r.diferencaParaOLance >= 0.01) s += "<br>Ficam <b>" + Util.esc(Util.fmtMoeda(r.diferencaParaOLance)) + "</b> abaixo do lance.";
r.avisos.forEach(function (t) { s += "<br><b>" + Util.esc(t) + "</b>"; });
p.innerHTML = s;
}, 30);
};
if (k) {
k.addEventListener("input", function () { if (l) clearTimeout(l); l = setTimeout(m, 350); });
if (j) m();
}
},
licitacaoPacote: function (c) {
if (c && typeof c.aoPdf !== "function") c = null;
var d = this, e = (c && c.orc) || this.orcAtual;
var f = function (l) { if (c) { try { c.aoPdf({ ok: false, erro: l }); } catch (m) {} } };
if (!e || typeof LicitacaoDocs === "undefined" || typeof Licitacao === "undefined") { f("o gerador do pacote não carregou"); return; }
var g = Licitacao.cfg(e);
if (!g || !g.ativo) { if (c) f("o orçamento não está em modo licitação"); else UI.toast("O orçamento não está em modo licitação.", "erro"); return; }
var h = this._licEmpresaCertame(e);
var i = function () {
if (!c) UI.toast("Montando o pacote da proposta…", "ok");
var l = false, m = null;
var n = function () {
if (l) return; l = true;
if (m) { clearTimeout(m); m = null; }
var o = function () {
d._licPegarBase(g, function (u) {
if (!c) { j(u); return; }
try { j(u); } catch (v) { try { d.fecharProposta(); } catch (w) {} f("falha ao montar o documento: " + (v && v.message ? v.message : v)); }
}, e);
};
var p = [];
try {
(e.etapas || []).forEach(function (u) { ((u && u.itens) || []).forEach(function (v) {
var w = String((v && (v.baseFonte || v.origem)) || "").toUpperCase().trim();
if (w && w !== "SEINFRA" && !Orcamento.ehSinapi(w) && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(w) && p.indexOf(w) < 0) p.push(w);
}); });
} catch (u) { p = []; }
var q = false, r = function () { if (q) return; q = true; o(); };
var s = function () {
if (q) return;
var u = p.filter(function (v) { return d._anaBasesEstado(v) === "carregando"; });
if (!u.length) { r(); return; }
setTimeout(s, 200);
};
if (!p.length) { r(); return; }
setTimeout(r, d._licTempoBaseMs || 20000);
var t = function () {
var u = false;
try { u = d._anaBasesGarantir(p, s); } catch (v) { r(); return; }
if (!u) s();
};
if (p.indexOf("SETOP") >= 0 && d._setopPedido(e)) d._setopPreparar(e).then(t, t);
else t();
};
try { d._analiticoDoOrc(e, n, d._licRegimeAnalitico(e, g)); } catch (o) { n(); return; }
if (!l) m = setTimeout(function () {
if (l) return;
if (!c) try { UI.toast("A base de insumos demorou mais de " + Math.round((d._licTempoBaseMs || 20000) / 1000) + " s para carregar. Segui sem ela; confira as pendências do pacote.", "aviso"); } catch (o) {}
n();
}, d._licTempoBaseMs || 20000);
};
var j = function (l) {
{
var m = (d._licVariante && d._licVariante.orc === e.id) ? d._licVariante.v : null;
var n = !!d._licPularConferencia; d._licPularConferencia = false; d._licVariante = null;
var o = (h.emp && h.emp._semIdentificacao) ? "sem_identificacao" : "identificada";
var p = (c && c.variante) || m || o;
var q = d._licTemIdentificada(h.emp);
if (p === "identificada" && !q) {
if (c) { f("o orçamento não tem os dados da empresa; importe o pacote de novo pelo CertamePRO"); return; }
p = o;
}
var r = p === "sem_identificacao" ? "_sem_identificacao" : "_identificada";
var s = d._licEmpDaVariante(h.emp, p);
var t = { base: l };
t.composicaoDe = function (E) {
var F = String((E && E.codigo) == null ? "" : E.codigo).trim();
if (!F) return null;
var G = String(E.baseFonte || (Orcamento.ehSinapi(E.origem) ? "SINAPI" : (E.origem || ""))).toUpperCase().trim();
if (Orcamento.ehSinapi(G)) {
if (typeof Analitico === "undefined" || !Analitico.carregado || !Analitico.obter) return null;
var H = d._normComp(Analitico.competencia), I = d._normComp(e.competenciaSinapi);
if (!H) return null;
var J = Analitico.obter(F);
return J ? { codigo: F, descricao: J.descricao, custoUnitario: J.custoUnitario, custoMO: J.custoMO, custoMAT: J.custoMAT, custoEQ: J.custoEQ, unidade: J.unidade, insumos: J.insumos, fonte: "SINAPI", uf: Analitico.uf, mes: String(Analitico.competencia || ""), desonerado: Analitico.desonerado, competenciaConferida: !!(I && H === I) } : null;
}
if (!G || G === "PROPRIA" || G === "PROPRIO" || typeof AnaliticoBases === "undefined" || !AnaliticoBases.suporta(G)) return null;
var K = AnaliticoBases.meta(G), L = AnaliticoBases.baseInstalada(G);
if (!K || !K.mes) return null;
var M = !!(L && L.competencia && AnaliticoBases.conferirCompetencia(K, L).mesmo);
if (G === "SETOP") { var N = AnaliticoBases.contextoSetop(); M = !!(N && N.origem !== "base" && AnaliticoBases.normComp(K.mes) === N.comp); }
var O = AnaliticoBases.obter(G, F);
var P = (K.desonerado === true || K.desonerado === false) ? K.desonerado : (L && M ? L.desonerado : null);
return O ? { codigo: F, descricao: O.descricao, custoUnitario: O.custoUnitario, custoMO: O.custoMO, custoMAT: O.custoMAT, custoEQ: O.custoEQ, unidade: O.unidade, insumos: O.insumos, fonte: G, uf: K.uf, mes: K.rotuloComp || K.mes, desonerado: P, competenciaConferida: M } : null;
};
t.motivoBase = function (E) {
var F = String((E && (E.baseFonte || E.origem)) || "").toUpperCase().trim();
return F === "SETOP" && typeof AnaliticoBases !== "undefined" ? AnaliticoBases.motivoSetop() : "";
};
try {
var u = d._licSecoesPacote(e), v = false;
if (!u.gravada && typeof Saidas !== "undefined" && Saidas.previaLigada()) {
var w = Saidas.ativo();
if (w) { var x = Saidas.opcoesGerador(w); if (Object.keys(x.secoes).length) { t.secoes = x.secoes; v = true; } }
}
if (!v) t.secoes = LicitacaoDocs.secoesParaGerar(u.escolha);
} catch (E) { }
try { t.encargosEmpresa = (Store.lerPrefs(Auth.empresaId()) || {}).encargosEmpresa; } catch (E) { }
var y = LicitacaoDocs.pendencias(e, s, t);
if (!y.ok && c) { f(y.erro); return; }
if (!y.ok) { UI.modal("Pacote da proposta", '<p>' + Util.esc(y.erro) + '</p>', [{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]); return; }
var z = function () {
var E = LicitacaoDocs.gerar(e, s, t);
if (!E.ok) { if (c) f(E.erro); else UI.toast(E.erro, "erro"); return; }
var F = false;
var G = function () {
if (F) return;
if (typeof PdfDireto === "undefined") { UI.toast("O gerador de PDF não carregou nesta página. Use o botão Imprimir.", "erro"); return; }
var L = document.querySelectorAll("#proposta-print .ld-pg");
if (!L.length) { UI.toast("Não há páginas montadas para gravar. Use o botão Imprimir.", "erro"); return; }
F = true;
var M = "Proposta — " + (e.numero || "licitação");
UI.toast("Gerando o PDF (" + L.length + " páginas)…", "ok");
PdfDireto.gerar(L, { titulo: M, produtor: "OrçaPRO" }).then(function (N) {
F = false;
PdfDireto.baixar(N.blob, "Proposta_" + String(e.numero || "licitacao").replace(/[^A-Za-z0-9._-]+/g, "_") + r + ".pdf");
UI.toast("PDF pronto: " + N.paginas + " páginas. Envie no CertamePRO, passo 5.", "ok");
}).catch(function (N) {
F = false;
UI.toast("Não consegui gerar o PDF (" + (N && N.message ? N.message : N) + "). Use o botão Imprimir.", "erro");
});
};
var H = function () {
if (typeof Gestao === "undefined" || !Gestao.docxBaixar) { UI.toast("A saída em Word não está disponível nesta versão.", "erro"); return; }
Gestao.docxBaixar(E.html, { titulo: "Proposta_" + String(e.numero || "licitacao") + r, criador: p === "sem_identificacao" ? " " : "", corTitulo: "#1F3864", corTexto: "#000000", corDestaque: "#1F3864", corFundoEscuro: "#1F3864", formato: "a4-paisagem", fonteTexto: "Arial", fonteTitulo: "Arial" });
};
var I = p === "sem_identificacao" ? "identificada" : "sem_identificacao";
var J = (c || (I === "identificada" && !q)) ? null : { rotulo: I === "sem_identificacao" ? "Ver sem identificação" : "Ver identificada", onClick: function () {
d._licVariante = { orc: e.id, v: I }; d._licPularConferencia = true; j(l); },
aviso: p !== o ? (o === "sem_identificacao"
? "Atenção: este certame é SEM identificação. Esta é a versão identificada; não envie esta ao órgão."
: "Atenção: esta é a versão sem identificação; este certame pede a proposta identificada.") : "" };
d._abrirPrint("Proposta — " + (e.numero || "licitação") + (p === "sem_identificacao" ? " (sem identificação)" : " (identificada)"), E.html, "imprimir",
{ pdf: G, word: H, alternar: J, semEmpresaNoTitulo: p === "sem_identificacao" });
try { LicitacaoDocs.paginar(document.querySelector("#proposta-print .ld-raiz")); } catch (L) { if (c) { d.fecharProposta(); f("falha ao paginar: " + L.message); return; } UI.toast("Falha ao paginar o pacote: " + L.message, "erro"); }
if (c) {
var K = document.querySelectorAll("#proposta-print .ld-pg");
if (typeof PdfDireto === "undefined" || !K.length) { d.fecharProposta(); f("o gerador de PDF não carregou"); return; }
PdfDireto.gerar(K, { titulo: "Proposta — " + (e.numero || "licitação"), produtor: "OrçaPRO" }).then(function (L) {
d.fecharProposta();
try { c.aoPdf({ ok: true, blob: L.blob, paginas: L.paginas }); } catch (M) {}
}).catch(function (L) { d.fecharProposta(); f(L && L.message ? L.message : String(L)); });
}
};
var A = [];
try { A = LicitacaoDocs.conferirEdital(y.dados_, g) || []; } catch (E) { A = []; }
var B = A.filter(function (E) { return !E.ok; }).length;
if (c || n || (!y.total && !B)) { z(); return; }
var C = function (E, F) {
return F.length ? '<h4 style="margin:10px 0 4px;font-size:13px">' + E + '</h4><ul style="margin:0 0 0 18px;font-size:12.5px">' + F.map(function (G) { return '<li>' + Util.esc(G) + '</li>'; }).join("") + '</ul>' : "";
};
var D = A.length ? '<h4 style="margin:10px 0 4px;font-size:13px">Conferência do edital</h4><ul style="margin:0 0 0 18px;font-size:12.5px;list-style:none;padding:0">' +
A.map(function (E) {
var F = E.estado || (E.ok ? "ok" : "reprovado");
var G = F === "ok" ? "#1a7f37" : (F === "nao_conferido" ? "#b45309" : "#c00000");
var H = F === "ok" ? "Confere" : (F === "nao_conferido" ? "Não conferido" : "Reprova");
return '<li style="margin:2px 0"><b style="color:' + G + '">' + H + '</b> · ' + Util.esc(E.item) + ': <span class="muted">' + Util.esc(E.detalhe) + '</span></li>';
}).join("") + '</ul>' : "";
UI.modal("Pendências de conferência",
'<p style="font-size:13px;margin-top:0">Estes pontos aparecem só aqui, na tela. No PDF, o dado da empresa que falta sai como <b style="color:#c00000">[PREENCHER: ...]</b> em vermelho; cronograma, BDI e encargos que não vieram do órgão saem como PENDÊNCIA.</p>' +
C("Dados que faltam (⚙ Empresa e condições comerciais)", y.preencher) +
C("Pendências do cadastro do licitante (avisadas pelo CertamePRO)", y.licitante || []) +
C("Apontadas na leitura do PDF do órgão", y.conferencia) +
C("Dados do pacote", y.dados) + D,
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Gerar assim mesmo", classe: "primary", onClick: function () { UI.fecharModal(); z(); } }]);
}
};
if (h.perguntar && c && !c.empresaOk) { f("o certame não informou a empresa licitante; gere o PDF pelo botão do pacote"); return; }
var k = function () { if (c) i(); else d._licPainelSecoes(e, i); };
if (h.perguntar) {
this._licPerguntarEmpresa(h.conta, "Cancelar", function () { k(); }, function () { });
return;
}
k();
},
_licDescricoesOficiais: function (c) {
var d = this;
if (!c || typeof Licitacao === "undefined" || !Licitacao.descricoesOficiais || typeof AnaliticoBases === "undefined") return;
var e = (c.etapas || []).some(function (f) { return ((f && f.itens) || []).some(function (g) {
return g && String(g.baseFonte || g.origem || "").toUpperCase() === "SEINFRA"; }); });
if (!e) return;
AnaliticoBases.carregar("SEINFRA").then(function (f) {
var g = f && f.porCodigo;
if (!g) return;
var h = Licitacao.descricoesOficiais(c, function (j) { return g[j] || null; }, "SEINFRA");
try {
if (Licitacao.corrigirEscrita) {
var i = d._licVoc || (d._licVoc = Licitacao.vocabulario(((f.pacote && f.pacote.dados) || []).map(function (j) { return j && j.descricao; })));
h += Licitacao.corrigirEscrita(c, i);
}
} catch (j) {}
if (!h) return;
Store.salvarOrcamento(Auth.empresaId(), c);
if (d.orcAtual === c) d.renderFundo();
UI.toast(h + " texto(s) lido(s) do PDF do órgão corrigido(s): descrição oficial da SEINFRA pelo código e palavras separadas/acentuadas.", "ok");
}, function () {});
},
_licPegarBase: function (c, d, e) {
var f = (c && c.leitura && c.leitura.tabelas) || {};
var g = !!(e && (e.etapas || []).some(function (i) { return ((i && i.itens) || []).some(function (j) {
return j && /SEINFRA/i.test(String(j.baseFonte || j.origem || "")); }); }));
if ((!String(f.seinfra == null ? "" : f.seinfra).trim() && !g) || typeof AnaliticoBases === "undefined") { d(null); return; }
var h = function () { AnaliticoBases.carregar("SEINFRA").then(function (i) { d(LicitacaoDocs.baseDe(i && i.pacote)); }, function () { d(null); }); };
AnaliticoBases.carregarVersao("SEINFRA", f.seinfra, LicitacaoDocs.regimeProjeto(c && c.leitura, e)).then(function (i) { d(LicitacaoDocs.baseDe(i)); }, h);
},
_licNomeEmpresaTitulo: function () {
var c = this.orcAtual, d = (c && typeof Licitacao !== "undefined") ? Licitacao.cfg(c) : null;
if (d && d.certamepro) {
if (typeof LicitacaoDocs !== "undefined" && LicitacaoDocs.temLicitante(d)) {
try { return String(LicitacaoDocs.empresaDoCertame(d, null).nome || "").trim(); } catch (e) { return ""; }
}
return "";
}
return (typeof Empresa !== "undefined" && Empresa.nomeDoc) ? Empresa.nomeDoc() : "";
},
_licGuardaEmpresaConta: function (c, d) {
var e = (c && typeof Licitacao !== "undefined") ? Licitacao.cfg(c) : null;
if (!e || !e.certamepro) return false;
var f = {}, g = "";
try { f = (typeof Empresa !== "undefined" && Empresa.dados) ? Empresa.dados() : {}; } catch (h) { f = {}; }
try { if (typeof LicitacaoDocs !== "undefined" && LicitacaoDocs.temLicitante(e)) g = String(LicitacaoDocs.empresaDoCertame(e, null).nome || "").trim(); } catch (h) {}
UI.modal("Empresa deste documento",
'<p style="font-size:13px;margin-top:0">Este orçamento é de um certame do CertamePRO. Este documento sai com a empresa da <b>sua conta</b>: <b>' +
Util.esc(String(f.nome || "").trim() || "(razão social não cadastrada)") + '</b> (CNPJ ' + Util.esc(String(f.cnpj || "").trim() || "não cadastrado") + ').</p>' +
(g ? '<p style="font-size:13px">A empresa que disputa o certame é <b>' + Util.esc(g) + '</b>. Para a proposta da licitação (com a empresa dela) use <b>Proposta completa</b>.</p>'
: '<p style="font-size:13px">O certame não informou a empresa licitante.</p>'),
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Gerar com a empresa da conta", classe: "primary", onClick: function () { UI.fecharModal(); d(); } }]);
return true;
},
_licSecoesPacote: function (c) {
var d = { chave: "", escolha: null, prefs: {} };
try {
var e = Licitacao.cfg(c);
d.chave = LicitacaoDocs.chaveLicitante(e);
d.prefs = Store.lerPrefs(Auth.empresaId()) || {};
d.exigidas = LicitacaoDocs.secoesExigidas(e);
d.escolha = LicitacaoDocs.secoesDoPacote(d.prefs, d.chave, d.exigidas);
d.gravada = LicitacaoDocs.temEscolhaPacote(d.prefs, d.chave);
} catch (f) { d.escolha = LicitacaoDocs.secoesDoPacote({}, ""); d.gravada = false; d.exigidas = {}; }
return d;
},
_licPainelSecoes: function (c, d) {
var e = this, f = this._licSecoesPacote(c), g = LicitacaoDocs.secoesPacote();
var h = g.map(function (j) {
return '<label style="display:block;margin:4px 0;font-size:13px"><input type="checkbox" data-lic-sec="' + Util.esc(j.id) + '"' + (f.escolha[j.id] ? ' checked' : '') + '> ' + Util.esc(j.rotulo) +
(j.aviso ? ' <span class="muted" style="font-size:11.5px">(' + Util.esc(j.aviso) + ')</span>' : '') +
(f.exigidas && f.exigidas[j.id] ? ' <b data-lic-aviso="' + Util.esc(j.id) + '" style="color:#c00000;font-size:12px;' + (f.escolha[j.id] ? 'display:none' : '') + '">Exigida pelo edital: desligada, a proposta pode ser recusada.</b>' : '') + '</label>';
}).join("");
var i = function () {
var j = {};
[].slice.call(document.querySelectorAll("input[data-lic-sec]")).forEach(function (k) { j[k.getAttribute("data-lic-sec")] = !!k.checked; });
return j;
};
UI.modal("O que sai na proposta",
'<p style="font-size:13px;margin-top:0">Marque as seções do documento. A escolha fica gravada para ' + (f.chave ? 'este licitante' : 'a sua empresa') + ' e vale também quando o pacote é gerado sozinho.</p>' + h,
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Restaurar padrão", classe: "ghost", onClick: function () {
var j = LicitacaoDocs.secoesPadraoPacote();
[].slice.call(document.querySelectorAll("input[data-lic-sec]")).forEach(function (k) { var l = k.getAttribute("data-lic-sec"); k.checked = !!j[l] || !!(f.exigidas && f.exigidas[l]); k.dispatchEvent(new Event("change")); });
} },
{ texto: "Gerar o pacote", classe: "primary", onClick: function () {
var j = i();
if (!Object.keys(j).some(function (l) { return j[l]; })) { UI.toast("Marque ao menos uma seção.", "erro"); return; }
try {
var k = Store.lerPrefs(Auth.empresaId()) || {};
LicitacaoDocs.gravarSecoesPacote(k, f.chave, j);
Store.salvarPrefs(Auth.empresaId(), k);
} catch (l) { UI.toast("Não consegui gravar a escolha, mas o pacote sai com ela.", "aviso"); }
UI.fecharModal();
d();
} }]);
[].slice.call(document.querySelectorAll("input[data-lic-sec]")).forEach(function (j) {
j.addEventListener("change", function () {
var k = document.querySelector('[data-lic-aviso="' + j.getAttribute("data-lic-sec") + '"]');
if (k) k.style.display = j.checked ? "none" : "";
});
});
},
_licEncargosEmpresaEditor: function (c, d) {
d = d || {};
var e = Licitacao.cfg(c) || {}, f = EncargosTab, g = function () { if (d.aoFechar) d.aoFechar(); else UI.fecharModal(); };
var h = this._licEmpresaCertame(c).emp || {}, i = LicitacaoDocs.chaveEncargos(e, h);
if (!i) { UI.modal("Tabela de encargos da empresa", '<p style="font-size:13px">Não há CNPJ da empresa licitante para guardar a tabela. Cadastre o CNPJ da empresa (ou veja se o certame traz o licitante) e volte aqui.</p>', [{ texto: "Entendi", classe: "primary", onClick: g }]); return; }
var j = Store.lerPrefs(Auth.empresaId()) || {}, k = LicitacaoDocs.encargosEmpresaDe(j.encargosEmpresa, i), l = f.codigos();
var m = e.leitura && e.leitura.tabelas ? e.leitura.tabelas : {};
var n = (d.regime === true || d.regime === false) ? d.regime : LicitacaoDocs.regimeDoOrcamento(c, m);
var o = function (s) { return String(Util.fmtNum ? Util.fmtNum(s, 2) : s).replace(".", ","); };
var p = l.map(function (s) {
var t = k && k.valores[s.codigo];
return '<tr data-cod="' + Util.esc(s.codigo) + '"><td>' + Util.esc(s.codigo) + '</td><td>' + Util.esc(s.descricao) + '</td>' +
'<td><input class="enc-h" inputmode="decimal" style="width:80px;text-align:right" value="' + (t ? o(t.horista) : "") + '"></td>' +
'<td><input class="enc-m" inputmode="decimal" style="width:80px;text-align:right" value="' + (t ? o(t.mensalista) : "") + '"></td></tr>';
}).join("");
var q = '<p style="font-size:13px;margin-top:0">Tabela de encargos sociais da <b>empresa</b> (CNPJ ' + Util.esc(i) + '). Campo vazio vale 0; aceita vírgula; de 0 a 200. Os totais são somados aqui; não são digitados.</p>' +
'<table class="tbl" data-modal-largo style="width:100%"><thead><tr><th>COD</th><th>Descrição</th><th>Horista %</th><th>Mensalista %</th></tr></thead><tbody>' + p + '</tbody></table>' +
'<div id="enc-tot" style="margin-top:8px;font-size:13px"></div>';
var r = function (s) {
var t = {}, u = "";
[].slice.call(document.querySelectorAll("tr[data-cod]")).forEach(function (y) {
var z = y.getAttribute("data-cod"), A = f.lerPercentual(y.querySelector(".enc-h").value), B = f.lerPercentual(y.querySelector(".enc-m").value);
y.querySelector(".enc-h").style.outline = A.ok ? "" : "2px solid #c00000"; y.querySelector(".enc-m").style.outline = B.ok ? "" : "2px solid #c00000";
if (!A.ok || !B.ok) { if (!u) u = "Valor inválido na linha " + z + " (use número de 0 a 200)."; return; }
t[z] = { horista: A.v, mensalista: B.v };
});
var v = f.construir(t, {}), w = {};
v.linhas.forEach(function (y) { if (y.total) w[y.total] = y; });
if (s) {
var x = document.getElementById("enc-tot");
if (x) x.innerHTML = u ? '<b style="color:#c00000">' + Util.esc(u) + '</b>' :
["A", "B", "C", "D"].map(function (y) { return "Grupo " + y + ": " + o(w[y].horista) + "% / " + o(w[y].mensalista) + "%"; }).join(" · ") +
'<br><b>A + B + C + D = ' + o(w.GERAL.horista) + '% (horista) / ' + o(w.GERAL.mensalista) + '% (mensalista)</b>';
}
return { vals: t, erro: u };
};
UI.modal("Tabela de encargos sociais da empresa", q, [
{ texto: "Cancelar", classe: "ghost", onClick: g },
{ texto: "Preencher com a SINAPI da UF", classe: "ghost", onClick: function () {
var s = LicitacaoDocs.sinapiDaEscolha(c, { desonerado: n === true ? true : (n === false ? false : undefined) });
if (!s.tab) { UI.toast("Não achei a tabela SINAPI: falta " + s.falta.join(" e ") + ".", "erro"); return; }
var t = {};
s.tab.linhas.forEach(function (u) { if (u.codigo) t[u.codigo] = u; });
[].slice.call(document.querySelectorAll("tr[data-cod]")).forEach(function (u) {
var v = t[u.getAttribute("data-cod")];
u.querySelector(".enc-h").value = v && v.horista != null ? o(v.horista) : "";
u.querySelector(".enc-m").value = v && v.mensalista != null ? o(v.mensalista) : "";
});
r(true);
UI.toast("Preenchido com a SINAPI " + s.uf + " (" + (s.regime ? "desonerado" : "não desonerado") + "). Confira e salve.", "ok");
} },
{ texto: "Salvar", classe: "primary", onClick: function () {
var s = r(true);
if (s.erro) { UI.toast(s.erro, "erro"); return; }
try {
var t = Store.lerPrefs(Auth.empresaId()) || {};
LicitacaoDocs.gravarEncargosEmpresa(t, i, s.vals, new Date().toISOString().slice(0, 10));
Store.salvarPrefs(Auth.empresaId(), t);
try { if (typeof Auditoria !== "undefined" && Auditoria.registrar) Auditoria.registrar("licitacao", "encargos_empresa_salvos", { cnpj: i }); } catch (u) {}
} catch (u) { UI.toast("Não consegui gravar a tabela: " + (u && u.message ? u.message : u), "erro"); return; }
UI.toast("Tabela de encargos da empresa salva.", "ok");
g();
} }]);
[].slice.call(document.querySelectorAll("tr[data-cod] input")).forEach(function (s) { s.addEventListener("input", function () { r(true); }); });
r(true);
},
_licEmpresaCertame: function (c) {
var d = (typeof Licitacao !== "undefined") ? Licitacao.cfg(c) : null, e = {};
try { e = (typeof Empresa !== "undefined" && Empresa.dados) ? Empresa.dados() : {}; } catch (f) { e = {}; }
if (typeof LicitacaoDocs !== "undefined" && LicitacaoDocs.temLicitante(d)) {
return { emp: LicitacaoDocs.empresaDoCertame(d, e), doCertame: true, perguntar: false, conta: e };
}
try { if (typeof Empresa !== "undefined" && !e.timbradoTopo && Empresa.logo()) e.timbradoTopo = Empresa.logo(); } catch (f) {}
return { emp: e, doCertame: false, perguntar: !!(d && d.certamepro), conta: e };
},
_licPerguntarEmpresa: function (c, d, e, f) {
var g = String((c && c.nome) || "").trim(), h = String((c && c.cnpj) || "").trim();
UI.modal("Empresa dos documentos",
'<p style="font-size:13px;margin-top:0">Este certame não informou a empresa licitante. O Excel e os documentos sairiam em nome de <b>' +
Util.esc(g || "(razão social não cadastrada)") + '</b> (CNPJ ' + Util.esc(h || "não cadastrado") + '), a empresa da sua conta.</p>',
[{ texto: d, classe: "ghost", onClick: function () { UI.fecharModal(); if (f) f(); } },
{ texto: "Usar esta empresa", classe: "primary", onClick: function () { UI.fecharModal(); if (e) e(); } }]);
},
_licTextoFaltaPdf: function (c) {
if (c && c.pdf && c.pdf.ok) return "Orçamento e proposta em PDF (" + c.pdf.paginas + " páginas) devolvidos ao CertamePRO" +
(c.pdf.versoes === 2 ? ", nas duas versões (identificada e sem identificação)" : "") + ". Não precisa salvar nem enviar nada." +
(c.pdf.aviso ? " Atenção: " + c.pdf.aviso : "");
return "Orçamento devolvido. A proposta em PDF não foi junto" + (c && c.pdf && c.pdf.erro ? " (" + c.pdf.erro + ")" : "") +
": abra, salve em PDF e envie no CertamePRO, em Orçamento → Proposta completa.";
},
_licBlocoFaltaPdf: function (c) {
var d = c && c.pdf && c.pdf.ok;
return '<p style="font-size:13px;border-left:3px solid ' + (d ? "#1a7f37" : "#b45309") + ';padding-left:8px"><b>' + Util.esc(this._licTextoFaltaPdf(c)) + '</b></p>';
},
licitacaoDescontoDesfazer: function () {
var c = this, d = this.orcAtual;
if (!d || typeof Licitacao === "undefined") return;
var e = Licitacao.cfg(d);
if (!e || !e.descontoLinear) { UI.toast("Não há desconto linear para desfazer.", "erro"); return; }
UI.modal("Desfazer o desconto linear",
'<p style="font-size:13px;margin-top:0">Os preços voltam ao que eram antes do desconto de <b>' + Util.fmtNum(e.descontoLinear.pct, 2) + '%</b>. ' +
'Preços que você editou à mão depois do desconto também voltam ao valor de antes.</p>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Desfazer", classe: "primary", onClick: function () {
var f = Licitacao.desfazerDesconto(d);
if (!f.ok) { UI.toast(f.erro, "erro"); return; }
var g = c.persistir(); UI.fecharModal(); c.render();
if (c._gravou(g)) UI.toast("Desconto linear desfeito (" + f.itens + " item(ns)).", "ok");
} }
]);
},
licitacaoDescontoItens: function (c) {
var d = this, e = this.orcAtual;
if (!e || typeof Licitacao === "undefined") return;
var f = Licitacao.cfg(e);
if (f && f.descontoLinear) { UI.toast("Já existe um desconto linear aplicado. Desfaça-o antes de usar o desconto por item.", "erro"); return; }
if (f && f.descontoItens) { UI.toast("Já existe um desconto por item aplicado. Desfaça-o antes de aplicar outro.", "erro"); return; }
if (e.fechamento) { UI.toast("Este orçamento tem um \"Fechar valor\" ativo. Desfaça o fechamento antes.", "erro"); return; }
var g = Orcamento.calcular(e).linhas.filter(function (n) {
return !n.opcional && n.item && !n.item.qtdPendente && Util.num(n.item.quantidade) > 0;
});
var h = "";
g.forEach(function (n) {
var o = Licitacao.refDoItem(e, n.item);
var p = o ? o.comBdi : Licitacao._puComBdi(e, n);
var q = Licitacao._puComBdi(e, n);
var r = String(n.descricao || ""); if (r.length > 60) r = r.slice(0, 57) + "...";
h += '<tr data-lic-lin="' + Util.esc(n.itemId) + '" data-base="' + p + '" data-atual="' + q + '" data-qtd="' + Util.num(n.quantidade) + '">' +
'<td>' + Util.esc(n.numero || "") + '</td><td title="' + Util.esc(n.descricao || "") + '">' + Util.esc(r) + '</td>' +
'<td>' + Util.esc(n.unidade || "") + '</td><td style="text-align:right">' + Util.esc(Util.fmtNum(n.quantidade, 2)) + '</td>' +
'<td style="text-align:right">' + Util.esc(Util.fmtMoeda(p)) + ' <span class="muted" style="font-size:11px">' + (o ? "ref. órgão" : "própria") + '</span></td>' +
'<td><input type="text" inputmode="decimal" class="lic-di-pct" data-item="' + Util.esc(n.itemId) + '" style="width:64px" placeholder="padrão"></td>' +
'<td class="lic-di-pu" style="text-align:right">' + Util.esc(Util.fmtMoeda(q)) + '</td>' +
'<td class="lic-di-tot" style="text-align:right">' + Util.esc(Util.fmtMoeda(q * Util.num(n.quantidade))) + '</td></tr>';
});
UI.modal("Desconto por item",
'<p style="font-size:13px;margin-top:0">Um percentual por item sobre o preço de referência <b>com BDI</b> do órgão; o item sem referência usa o preço atual com BDI do próprio orçamento. ' +
'Deixe o campo do item vazio para usar o % padrão. É possível desfazer depois.</p>' +
'<div class="field" style="max-width:200px"><label>% padrão</label><input id="lic-di-padrao" type="text" inputmode="decimal" placeholder="0" value="' + (c != null ? Util.esc(String(c).replace(".", ",")) : "") + '"></div>' +
'<div style="overflow:auto;max-height:46vh"><table class="tbl"><thead><tr><th>Nº</th><th>Descrição</th><th>Un.</th><th>Qtd.</th><th>Base (PU c/ BDI)</th><th>% item</th><th>PU final</th><th>Total da linha</th></tr></thead><tbody>' + h + '</tbody></table></div>' +
'<div class="field"><label style="font-weight:normal;cursor:pointer"><input type="checkbox" id="lic-di-mo"' + (Licitacao.moCoefEscolhido(e) ? " checked" : "") + '> Mão de obra pelo coeficiente (mantém o custo da hora da tabela e da convenção). Material e equipamento: no preço.</label></div>' +
'<div id="lic-di-prev" class="muted" style="font-size:13px;min-height:54px;margin-top:8px">Informe o % padrão ou o % de algum item para ver o total que resulta.</div>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Aplicar desconto", classe: "primary", onClick: function () {
var n = i();
var o = Licitacao.simularDescontoItens(e, n.mapa, n.padrao, { moCoeficiente: n.mo });
if (!o.ok) { UI.toast(o.erro, "erro"); return; }
if (!o.itens) { UI.toast("Nenhum item recebeu desconto: informe um % padrão ou o % de algum item.", "erro"); return; }
if (!window.confirm("Aplicar o desconto em " + o.itens + " item(ns)? O total da proposta vai de " + Util.fmtMoeda(o.totalAntes) + " para " + Util.fmtMoeda(o.totalDepois) + ".")) return;
var p = Licitacao.aplicarDescontoItens(e, n.mapa, n.padrao, { moCoeficiente: n.mo });
if (!p.ok) { UI.toast(p.erro, "erro"); return; }
var q = d.persistir(); UI.fecharModal(); d.render();
if (d._gravou(q)) UI.toast("Desconto por item aplicado em " + p.itens + " item(ns): de " + Util.fmtMoeda(p.totalAntes) + " para " + Util.fmtMoeda(p.totalDepois) + "." + (p.moCoeficiente ? " " + d._licTextoMoCoef(p) : ""), "ok");
} }
]);
function i() {
var n = {}, o, p = document.querySelectorAll("#modal-bg .lic-di-pct");
for (o = 0; o < p.length; o++) { var q = String(p[o].value || "").trim(); if (q !== "") n[p[o].getAttribute("data-item")] = Util.num(q); }
var r = String((UI.el("lic-di-padrao") || {}).value || "").trim();
return { mapa: n, padrao: r === "" ? 0 : Util.num(r), mo: !!(UI.el("lic-di-mo") || {}).checked };
}
var j = null;
function k() {
var n = UI.el("lic-di-prev"); if (!n) return;
var o = i();
var p = Licitacao.simularDescontoItens(e, o.mapa, o.padrao, { moCoeficiente: o.mo });
if (!p.ok) { n.textContent = p.erro; return; }
var q = {}; p.plano.forEach(function (x) { q[x.itemId] = x; });
var r = document.querySelectorAll("#modal-bg tr[data-lic-lin]"), s;
for (s = 0; s < r.length; s++) {
var t = r[s].getAttribute("data-lic-lin"), u = q[t];
var v = u ? u.alvoPU : Util.numMaquina(r[s].getAttribute("data-atual"));
r[s].querySelector(".lic-di-pu").textContent = Util.fmtMoeda(v);
r[s].querySelector(".lic-di-tot").textContent = Util.fmtMoeda(v * Util.numMaquina(r[s].getAttribute("data-qtd")));
}
var w = "Total da proposta: <b>" + Util.esc(Util.fmtMoeda(p.totalAntes)) + "</b> → <b>" + Util.esc(Util.fmtMoeda(p.totalDepois)) + "</b> (" + p.itens + " item(ns) com desconto).";
if (p.moCoeficiente) w += "<br>" + Util.esc(d._licTextoMoCoef(p));
p.avisos.resumo.forEach(function (x) { if (x.chave === "teto" || x.chave === "exeq") w += "<br><b>" + Util.esc(x.texto) + "</b>"; });
n.innerHTML = w;
}
var l = document.querySelector("#modal-bg .body");
if (l) { l.addEventListener("input", function () { clearTimeout(j); j = setTimeout(k, 200); }); l.addEventListener("change", function (n) { if (n.target && n.target.id === "lic-di-mo") k(); }); }
if (c != null) k();
try { var m = UI.el("lic-di-padrao"); if (m) m.focus(); } catch (n) {}
},
licitacaoDescontoItensDesfazer: function () {
var c = this, d = this.orcAtual;
if (!d || typeof Licitacao === "undefined") return;
var e = Licitacao.cfg(d);
if (!e || !e.descontoItens) { UI.toast("Não há desconto por item para desfazer.", "erro"); return; }
UI.modal("Desfazer o desconto por item",
'<p style="font-size:13px;margin-top:0">Os preços voltam ao que eram antes do desconto por item. ' +
'Preços que você editou à mão depois do desconto também voltam ao valor de antes.</p>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Desfazer", classe: "primary", onClick: function () {
var f = Licitacao.desfazerDescontoItens(d);
if (!f.ok) { UI.toast(f.erro, "erro"); return; }
var g = c.persistir(); UI.fecharModal(); c.render();
if (c._gravou(g)) UI.toast("Desconto por item desfeito (" + f.itens + " item(ns)).", "ok");
} }
]);
},
licitacaoCenarios: function () {
var c = this, d = this.orcAtual;
if (!d || typeof Licitacao === "undefined") return;
UI.modal("Comparar cenários de desconto",
'<p style="font-size:13px;margin-top:0">Total da proposta se o mesmo desconto valesse para todos os itens. O desconto é sobre o preço de referência do órgão (no item sem referência, sobre o seu preço). Nada é alterado no orçamento.</p>' +
'<div class="field" style="max-width:360px"><label>Percentuais (separados por ponto e vírgula ou espaço; ex.: 0; 5; 10)</label><input id="lic-cen-lista" type="text" value="0; 5; 10; 15; 20; 25"></div>' +
'<div id="lic-cen-tab" style="overflow:auto;max-height:50vh"></div>',
[ { texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } } ]);
var e = null;
function f() {
var h = UI.el("lic-cen-tab"); if (!h) return;
var i = String((UI.el("lic-cen-lista") || {}).value || "");
var j = i.split(/[;\s]+/).filter(function (n) { return n !== ""; }).map(function (n) { return Util.num(n); });
var k = Licitacao.cenarios(d, j);
if (!k.ok) { h.textContent = k.erro; return; }
var l = '<table class="tbl"><thead><tr><th>Desconto</th><th>Total</th><th>% do estimado</th><th>Margem sobre o custo</th><th>Exequível</th><th></th></tr></thead><tbody>';
var m = k.atual;
if (m) l += '<tr style="font-weight:600"><td>Preço atual</td><td style="text-align:right">' + Util.esc(Util.fmtMoeda(m.total)) + '</td>' +
'<td style="text-align:right">' + (m.pctDoEstimado == null ? "—" : Util.esc(Util.fmtNum(m.pctDoEstimado, 2)) + "%") + '</td>' +
'<td style="text-align:right">' + (m.margemSobreCusto == null ? "—" : Util.esc(Util.fmtNum(m.margemSobreCusto, 2)) + "%") + '</td>' +
'<td>' + (m.exequivel ? "✓" : (typeof Icones !== "undefined" ? Icones.get("alerta", 12) : "") + " inferior a 75% do orçado (art. 59, § 4º)") + '</td><td></td></tr>';
k.linhas.forEach(function (n) {
var o = n.exequivel ? "✓" : '<span title="' + Util.esc(n.avisos.map(function (p) { return p.texto; }).join(" ")) + '">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 12) : '') + ' inferior a 75% do orçado (art. 59, § 4º)</span>';
l += '<tr><td>' + Util.esc(Util.fmtNum(n.pct, 2)) + '%</td><td style="text-align:right">' + Util.esc(Util.fmtMoeda(n.total)) + '</td>' +
'<td style="text-align:right">' + (n.pctDoEstimado == null ? "—" : Util.esc(Util.fmtNum(n.pctDoEstimado, 2)) + "%") + '</td>' +
'<td style="text-align:right">' + (n.margemSobreCusto == null ? "—" : Util.esc(Util.fmtNum(n.margemSobreCusto, 2)) + "%") + '</td>' +
'<td>' + o + '</td><td>' + (n.pct > 0 ? '<button class="btn ghost sm" data-lic-usar="' + n.pct + '">Usar este</button>' : '') + '</td></tr>';
});
h.innerHTML = l + '</tbody></table>';
}
var g = document.querySelector("#modal-bg .body");
if (g) {
g.addEventListener("input", function () { clearTimeout(e); e = setTimeout(f, 200); });
g.addEventListener("click", function (h) {
var i = h.target && h.target.closest ? h.target.closest("[data-lic-usar]") : null;
if (!i) return;
var j = Util.numMaquina(i.getAttribute("data-lic-usar"));
UI.fecharModal(); c.licitacaoDescontoItens(j);
});
}
f();
},
_licCtxBases: function () {
var c = (typeof Sinapi !== "undefined") ? Sinapi : {};
return {
sinapi: { uf: String(this._baseUf || c.uf || "").toUpperCase(), competencia: c.competencia || "", carregado: !!c.carregado,
regime: typeof c.desonerado === "boolean" ? (c.desonerado ? "desonerado" : "onerado") : "" },
instaladas: (typeof Bases !== "undefined" && Bases.lista) ? Bases.lista() : [],
compsOnerada: this._compsPorUf || {},
fatos: { servidor: (typeof Atualizacao !== "undefined" && Atualizacao._ultimoStatus) || null, disco: this._basesDisco || null, espelho: this._espelhoStatus || null,
historico: this._basesHistorico || null },
catalogo: (typeof BasesCat !== "undefined") ? BasesCat : null
};
},
_licBasesFatos: function () {
if (this._licFatosPedidos) return;
this._licFatosPedidos = true;
var c = this, d = this.orcAtual && this.orcAtual.id, e = [];
if (!this._basesDisco && this._carregarEstados) e.push(this._carregarEstados().catch(function () {}));
if (typeof Atualizacao !== "undefined" && Atualizacao.statusServidor && !Atualizacao._ultimoStatus) e.push(Atualizacao.statusServidor().catch(function () {}));
if (!this._basesHistorico) e.push(this._carregarHistoricoBases().catch(function () {}));
if (!e.length) return;
Promise.all(e).then(function () {
if (c.orcAtual && c.orcAtual.id === d && c.tela === "editor") c.renderFundo();
});
},
_carregarHistoricoBases: function () {
var c = this;
var d = (typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/+$/, "") : "";
if (!d || typeof fetch !== "function") return Promise.resolve(null);
return fetch(d + "/bases/bases-historico.json", { cache: "no-store" })
.then(function (e) { if (!e.ok) throw new Error("HTTP " + e.status); return e.json(); })
.then(function (e) { if (e && e.bases && typeof e.bases === "object") c._basesHistorico = e; return c._basesHistorico || null; });
},
_licExigida: function (c) {
var d = this.orcAtual;
if (!d || typeof Licitacao === "undefined") return null;
return Licitacao.basesExigidas(d).filter(function (e) { return Licitacao.chaveBase(e) === c; })[0] || null;
},
licBaseInstalar: function (c, d) {
var e = this, f = this.orcAtual, g = this._licExigida(c), h = !!(d && d.silencioso);
if (!f || !g) return Promise.resolve({ ok: false, txt: "" });
if (!this._podeBases()) { if (!h) this._recusaBases("Instalar a tabela exigida pelo edital"); return Promise.resolve({ ok: false, txt: "sem permissão" }); }
var i = Licitacao.fmtBase(g), j = null;
var k = new Promise(function (o) { j = o; });
var l = function (o, p) {
Licitacao.declararBaseUsada(f, o);
var q = e.persistir(); e.renderFundo();
if (e._gravou(q) && !h) UI.toast(p, "ok", 9000);
j({ ok: true, txt: p });
};
var m = function (o) {
e.renderFundo();
if (!h) UI.toast(o + " Nada foi trocado. Se for usar outra competência, clique em \"Usar outra e registrar\" no painel Bases exigidas pelo edital — a escolha sai na justificativa de preços.", "erro", 16000);
j({ ok: false, txt: o });
};
if (g.catId === "SINAPI") {
if (!h) UI.toast("Carregando " + i + "…", "ok");
this.trocarBaseSinapi(g.uf, g.competencia, function (o) {
if (o) l({ catId: "SINAPI", uf: g.uf, competencia: g.competencia }, i + " carregada — é a base em uso agora.");
else m(i + " não foi encontrada no disco, no servidor da RA nem no espelho (ou veio sem o detalhamento do mesmo mês).");
});
return k;
}
if (typeof BasesCat !== "undefined" && BasesCat.temHistorico(g.catId)) {
if (!h) UI.toast("Procurando " + i + " no disco, no servidor e no espelho…", "ok");
Bases.instalarCompetencia(g.catId, { uf: g.praca || g.uf, competencia: g.competencia, regime: g.regime }, { pesoMb: 3 }).then(function (o) {
l({ catId: g.catId, uf: g.praca || g.uf, competencia: g.competencia, regime: g.regime }, i + " instalada (" + o.total.toLocaleString("pt-BR") + " itens, " +
({ disco: "do disco desta máquina", servidor: "do servidor da RA", espelho: "do espelho do app" }[o.origem] || o.origem) + ")" +
(o.regiao ? ", preços da região " + o.regiao : "") + ". A competência fica fixada: a atualização automática não a troca.");
}).catch(function (o) {
var p = (o && o.achadas && o.achadas.length) ? " Existe(m): " + o.achadas.map(Licitacao.fmtComp).join(", ") + "." : "";
m(i + " não foi encontrada (" + ((o && o.tentativas) || []).join("; ") + ")." + p);
});
return k;
}
var n = (typeof BasesCat !== "undefined") ? BasesCat.get(g.catId) : null;
if (!n) { m(i + ": esta base não é distribuída pelo OrçaPRO — importe a planilha oficial do órgão desta competência em Tabelas."); return k; }
Bases.instalar(g.catId, g.uf ? { uf: g.uf } : null, { pesoMb: n.pesoMb }).then(function (o) {
var p = Licitacao._comp(o.competencia);
if (p === g.competencia) l({ catId: g.catId, uf: o.uf || g.uf, competencia: p }, i + " instalada.");
else m(n.nome + " instalada é de " + (Licitacao.fmtComp(p) || "competência não declarada") + ", não de " + Licitacao.fmtComp(g.competencia) + ".");
}).catch(function (o) { m("Não consegui instalar " + i + ": " + ((o && o.message) || o) + "."); });
return k;
},
_licFaixaSemDetalhe: function () {
var c = this.orcAtual; if (!c) return;
var d = UI._licItensSemDetalhe ? UI._licItensSemDetalhe(c) : [];
if (!d.length) { UI.toast("Todos os itens têm o detalhamento disponível (SINAPI, bases estaduais ou composição própria).", "ok"); return; }
var e = {};
d.forEach(function (h) { (e[h.motivo] = e[h.motivo] || []).push(h); });
var f = '<p style="margin:0 0 10px">O preço destes itens está certo (vem da planilha do órgão). O que falta é a <b>composição aberta</b> (insumos e coeficientes) para o analítico da proposta.</p>';
Object.keys(e).forEach(function (h) {
f += '<div style="margin:0 0 10px"><b>' + Util.esc(h) + '</b><ul style="margin:4px 0 0 18px">' + e[h].map(function (i) {
return '<li><a href="javascript:void 0" class="cod-link" data-ver-insumos="' + Util.esc(i.codigo) + '" data-vi-base="' + Util.esc(i.fonte) + '">' + Util.esc(i.codigo) + '</a> — ' + Util.esc(i.descricao.slice(0, 90)) + '</li>';
}).join("") + '</ul></div>';
});
var g = d.some(function (h) { return h.fonte === "SETOP"; });
f += '<p class="muted" style="font-size:12.5px;margin:6px 0 0">O que fazer: ' + (g ? 'para a SETOP-MG, exporte o analítico no SICOR (login do gov.br) e importe em Tabelas; ou ' : '') +
'clique no código e use <b>Criar minha versão</b> com os coeficientes do caderno do órgão.</p>';
UI.modal("Itens sem detalhamento publicado (" + d.length + ")", f, [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
},
_licAutoBases: function (c) {
var d = this;
if (!c || typeof Licitacao === "undefined" || !Licitacao.temBasesExigidas || !Licitacao.temBasesExigidas(c)) return Promise.resolve(null);
if (!this._podeBases || !this._podeBases()) return Promise.resolve(null);
this._licAutoFeito = this._licAutoFeito || {};
if (this._licAutoFeito[c.id]) return Promise.resolve(null);
this._licAutoFeito[c.id] = true;
var e = this._licCtxBases ? this._licCtxBases() : {};
var f = Licitacao.situacaoBases(c, e).filter(function (k) { return k.estado !== "instalada" && k.estado !== "outra" && !k.semFonte && !(k.semHistorico && k.estado !== "disponivel"); });
if (!f.length) return Promise.resolve({ ok: [], falhou: [] });
var g = f.map(function (k) { return Licitacao.fmtBase(k.exigida); });
UI.toast("Instalando as bases do edital: " + g.join(", ") + "…", "ok", 8000);
var h = [], i = [];
var j = function (k) {
if (k >= f.length) return Promise.resolve();
if (d.orcAtual !== c) { i.push(g[k] + " (orçamento fechado antes de terminar)"); return Promise.resolve(); }
return d.licBaseInstalar(Licitacao.chaveBase(f[k].exigida), { silencioso: true }).then(function (l) {
(l && l.ok ? h : i).push(g[k]);
return j(k + 1);
}, function () { i.push(g[k]); return j(k + 1); });
};
return j(0).then(function () {
if (i.length) UI.toast((h.length ? "Instalada(s): " + h.join(", ") + ". " : "") + "Não consegui instalar: " + i.join(", ") +
". Veja o motivo e as opções no painel Bases exigidas pelo edital.", "erro", 14000);
else UI.toast("Bases do edital em uso: " + h.join(", ") + ".", "ok", 9000);
return { ok: h, falhou: i };
});
},
licBaseOutra: function (c) {
var d = this, e = this.orcAtual, f = this._licExigida(c);
if (!e || !f) return;
var g = Licitacao.situacaoBases(e, this._licCtxBases()).filter(function (k) { return Licitacao.chaveBase(k.exigida) === c; })[0];
var h = g && g.emUso;
var i = !h && typeof BasesCat !== "undefined" && !!BasesCat.get(f.catId) && f.catId !== "SINAPI";
if (!h && !i) { UI.toast("Não há " + f.fonte + " em uso para registrar no lugar de " + Licitacao.fmtBase(f) + " — importe a planilha do órgão em Tabelas.", "erro", 10000); return; }
if (!h && !this._podeBases()) { this._recusaBases("Instalar a tabela atual no lugar da exigida"); return; }
var j = h ? Licitacao.fmtBase(h) : ("a " + f.fonte + (f.uf ? "-" + f.uf : "") + " atual (a mais recente que o servidor tiver)");
UI.modal("Usar outra base no lugar da exigida pelo edital",
'<p style="font-size:13px;margin-top:0">O edital exige <b>' + Util.esc(Licitacao.fmtBase(f)) + '</b>. Os preços vão usar <b>' + Util.esc(j) + '</b>.</p>' +
'<p style="font-size:12.5px">A escolha fica registrada no <b>Quadro de Justificativa de Preços</b> (Excel e impressão), com data e autor, e a base declarada no orçamento passa a ser a usada. ' +
'Preço em tabela diferente da exigida pode desclassificar: confira no edital se ele aceita.</p>' +
'<div class="field"><label>Motivo (sai na justificativa)</label><input id="lic-base-motivo" value="' +
Util.esc("a tabela exigida não foi encontrada no disco, no servidor da RA nem no espelho do OrçaPRO") + '"></div>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Usar e registrar", classe: "primary", onClick: function () {
var k = String((UI.el("lic-base-motivo") || {}).value || "").trim();
var l = "";
try { l = (Auth.usuario && Auth.usuario() && (Auth.usuario().nome || Auth.usuario().email)) || ""; } catch (n) {}
UI.fecharModal();
var m = function (n, o) {
Licitacao.registrarEscolhaBase(e, f, n, { motivo: k, por: l });
var p = d.persistir(); d.renderFundo();
if (d._gravou(p)) UI.toast((o ? o + " " : "") + "Escolha registrada na justificativa de preços: o edital exige " + Licitacao.fmtBase(f) + ", os preços usam " + Licitacao.fmtBase(n) + ".", "aviso", 14000);
};
if (h) { m(h, ""); return; }
Bases.garantirCompetencia(f.catId, { uf: f.praca || f.uf, competencia: f.competencia, regime: f.regime }, { permitirAtual: true }).then(function (n) {
var o = { catId: f.catId, fonte: f.fonte, uf: String(n.uf || f.praca || f.uf).toUpperCase(), competencia: Licitacao._comp(n.competencia), regime: n.fallback ? (n.regime || "") : (n.regime || f.regime) };
if (!n.fallback) {
Licitacao.declararBaseUsada(e, o);
var p = d.persistir(); d.renderFundo();
if (d._gravou(p)) UI.toast(Licitacao.fmtBase(f) + " foi encontrada e instalada — não há escolha a registrar.", "ok", 9000);
return;
}
m(o, n.aviso);
}).catch(function (n) { d.renderFundo(); UI.toast("Não consegui instalar a " + f.fonte + " atual: " + ((n && n.message) || n) + ". Nada foi registrado.", "erro", 12000); });
} }
]);
},
licitacaoTrava: function () {
var c = this, d = this.orcAtual;
if (!d || typeof Licitacao === "undefined") return;
var e = Licitacao.cfg(d); if (!e) return;
var f = function (g) {
Licitacao.liberarTrava(d, g);
var h = c.persistir(); UI.fecharModal(); c.render();
if (c._gravou(h)) UI.toast(g ? "Edição liberada: quantidade, descrição e remoção dos itens do órgão voltam a funcionar." : "Itens do órgão travados de novo.", "ok");
};
if (e.travaLiberada) { f(false); return; }
UI.modal("Liberar a edição dos itens do órgão",
'<p style="font-size:13px;margin-top:0">Hoje a quantidade, a descrição e a remoção dos itens que vieram da planilha do órgão estão travadas, para a proposta não sair diferente do edital. ' +
'Libere só se o edital permitir alterar a planilha. O preço continua livre de qualquer forma.</p>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Liberar edição", classe: "primary", onClick: function () { f(true); } }
]);
},
devolverCertame: function () {
var c = this, d = this.orcAtual;
if (!d || typeof Licitacao === "undefined") return;
var e = Licitacao.cfg(d);
if (!e || !e.devolverPara) { UI.toast("Este orçamento não veio de um certame com endereço de devolução.", "erro"); return; }
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (!Auth.podeUsar("exportar")) { UI.toast("Exportar é recurso PRO. Faça upgrade.", "erro"); return; }
if (Orcamento.totais(d).qtdItens < 1) { UI.toast("Adicione itens antes de devolver.", "erro"); return; }
var f = Licitacao.destino(e.devolverPara);
if (!f.ok) { UI.toast(f.erro, "erro"); return; }
var g = function () {
var k = c._licEmpresaCertame(d);
var l = function (m) {
c._licProgressoDevolucao("excel");
m = m || {};
m.progresso = function (n) { c._licProgressoDevolucao(n); };
c._licDevolverSilencioso(d, f, m).then(function (n) {
c._licProgressoDevolucao(null);
c._licMostrarDevolucao(d, f, n);
try { if (c._licAutoLog) c._licAutoLog("devolucao-manual", d, { ok: !!n.ok, erro: n.erro || "" }); if (n.naoAplicado && c._licAutoLog) c._licAutoLog("devolucao-nao-aplicada", d, { status: 409, origem: "manual" }); } catch (o) {}
});
};
if (k.perguntar) c._licPerguntarEmpresa(k.conta, "Cancelar", function () { l({ empresaAprovada: true }); }, function () { });
else l({});
};
var h = function () {
var k = (typeof Licitacao !== "undefined" && Licitacao.vagas) ? Licitacao.vagas(d) : [];
if (k.length && !window.confirm("Há " + k.length + " item(ns) não preenchidos (" + k.slice(0, 12).map(function (l) { return l.numero; }).join(", ") + "). Enviar assim mesmo?")) return;
g();
};
var i = function () {
if (f.local) { h(); return; }
UI.modal("Enviar o orçamento para fora desta máquina?",
'<p style="font-size:13px;margin-top:0">O pacote do certame pede a devolução para <b class="mono">' + Util.esc(f.host) + '</b>, que não é este computador. ' +
'O Excel leva seus custos, BDI e preços. Envie só se você reconhece esse endereço.</p>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Enviar", classe: "primary", onClick: function () { UI.fecharModal(); h(); } }
]);
};
var j = Licitacao.itensSimbolicos ? Licitacao.itensSimbolicos(d) : [];
if (!j.length) { i(); return; }
UI.modal("Itens ainda com o preço simbólico de R$ 0,01",
'<p style="font-size:13px;margin-top:0">' + Util.esc(Licitacao.textoSimbolicos(j)) + '</p>' +
'<p style="font-size:13px">Se devolver assim, a proposta e a carta saem com esse preço, e o CertamePRO não confere esses itens (não há preço do órgão para comparar).</p>',
[
{ texto: "Voltar e preencher", classe: "primary", onClick: function () { UI.fecharModal(); } },
{ texto: "Devolver assim mesmo", classe: "ghost", onClick: function () { UI.fecharModal(); i(); } }
]);
},
_licProgressoDevolucao: function (c) {
var d = document.getElementById("lic-devolvendo");
if (!c) { if (d) { clearInterval(this._licProgTimer); this._licProgTimer = null; UI.fecharModal(); } return; }
var e = {
excel: ["1 de 3", "Gerando o Excel do orçamento…"],
envio: ["2 de 3", "Enviando ao CertamePRO e aguardando a conferência (valores, BDI, carta)…"],
pdf: ["3 de 3", "Gerando a proposta em PDF e enviando ao CertamePRO…"]
};
var f = e[c] || ["", "Enviando…"];
if (!d) {
UI.modal("Devolvendo ao CertamePRO",
'<div id="lic-devolvendo" role="status" aria-live="polite" style="font-size:13px">' +
'<style>@keyframes licProg{0%{left:-40%}100%{left:100%}}</style>' +
'<p style="margin:0 0 8px"><b id="lic-dev-etapa"></b> <span id="lic-dev-texto"></span></p>' +
'<div style="position:relative;height:8px;border-radius:4px;background:var(--borda,#e3e8ee);overflow:hidden">' +
'<div style="position:absolute;top:0;bottom:0;width:40%;border-radius:4px;background:var(--primaria,#1f6feb);animation:licProg 1.2s ease-in-out infinite"></div></div>' +
'<p class="muted" style="margin:8px 0 0;font-size:12px">Não feche o programa. <span id="lic-dev-tempo"></span></p></div>',
[]);
var g = Date.now();
clearInterval(this._licProgTimer);
this._licProgTimer = setInterval(function () {
var j = Math.round((Date.now() - g) / 1000), k = document.getElementById("lic-dev-tempo");
if (!k) return;
k.textContent = j + " s" + (j > 40 ? " · o CertamePRO está conferindo; editais grandes levam mais tempo" : "");
}, 1000);
}
var h = document.getElementById("lic-dev-etapa"), i = document.getElementById("lic-dev-texto");
if (h) h.textContent = f[0] ? "Etapa " + f[0] + ":" : "";
if (i) i.textContent = f[1];
},
_licHtmlDevolucao: function (c, d) {
var e = (typeof Modulo !== "undefined" && Modulo.aviso) ? Modulo : null;
var f = function (i, j) { return e ? e.aviso({ tom: i, texto: j }) : '<p style="font-size:13px">' + Util.esc(j) + "</p>"; };
var g = function (i, j) { return "<li><b>" + Util.esc(i) + ":</b> " + j + "</li>"; };
var h = '<p style="font-size:13px;margin-top:0">O CertamePRO recebeu <b class="mono">' + Util.esc(c) + '</b> e preencheu o certame:</p><ul style="font-size:13px">' +
g("Valor da proposta", "<b>" + Util.esc(Util.fmtMoeda(d.valor)) + "</b> (vai para a carta)") +
(d.custo != null ? g("Custo direto (custo da disputa)", Util.esc(Util.fmtMoeda(d.custo))) : "") +
(d.bdi != null ? g("BDI mínimo da disputa", Util.esc(Util.fmtNum(d.bdi, 2)) + "%") : "") +
(d.carta ? g("Carta de apresentação", d.carta.refeita ? "refeita com o valor novo" : "<b>não refeita</b>" + (d.carta.aviso ? " — " + Util.esc(d.carta.aviso) : "")) : "") +
(d.modelo ? g("Planilha no modelo do órgão", d.modelo.gerado ? Util.esc(String(d.modelo.itens)) + " item(ns) preenchido(s)" : "não gerada") : "") +
(d.arquivo ? g("Excel guardado em", '<span class="mono" style="font-size:11.5px">' + Util.esc(d.arquivo) + "</span>") : "") + "</ul>";
if (d.divergencia) h += f("erro", "O CertamePRO gravou " + Util.fmtMoeda(d.divergencia.certame) + " como valor da proposta, e este orçamento soma " +
Util.fmtMoeda(d.divergencia.local) + ". É esse valor que o CertamePRO usa na carta de apresentação dele. A carta do pacote da proposta (aberta aqui) sai com o valor deste orçamento, e o prazo, a validade e o objeto dela seguem o edital. Confira o arredondamento e o BDI antes de enviar a proposta.");
h += '<p style="font-size:13px;margin:10px 0 4px"><b>Conferências do CertamePRO</b> <span class="muted">(também ficam no certame)</span></p>';
if (d.alertas.length) d.alertas.forEach(function (i) { h += f(i.tom, i.texto); });
else h += f("ok", "Nenhum alerta nas conferências do CertamePRO.");
return h;
},
_licBotoesVolta: function (c, d) {
var e = this;
var f = (typeof Licitacao !== "undefined") ? Licitacao.cfg(c) : null;
var g = f && f.urlCertame ? String(f.urlCertame) : "";
var h = [];
if (d) h.push({ texto: "Abrir a proposta", classe: "primary", onClick: function () { UI.fecharModal(); e.licitacaoPacote(); } });
if (/^https?:\/\//i.test(g)) {
h.push({ texto: "Voltar ao certame", classe: d ? "" : "primary", onClick: function () { UI.fecharModal(); try { var i = g; try { var j = new URL(g); j.searchParams.set("de", "orcapro"); i = j.toString(); } catch (l) {} var k = window.open(i, "certamepro"); if (k) { try { k.focus(); } catch (l) {} } } catch (l) {} } });
h.push({ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } });
} else {
h.push({ texto: "Fechar", classe: d ? "ghost" : "primary", onClick: function () { UI.fecharModal(); } });
}
return h;
},
_licPost: function (c, d, e) {
return new Promise(function (f) {
var g;
try {
g = new FormData(); g.append("arquivo", d, e);
} catch (k) { f({ ok: false, erro: "Este navegador não montou o envio (" + k.message + ")." }); return; }
var h = null, i = null;
try { if (typeof AbortController !== "undefined") { i = new AbortController(); h = setTimeout(function () { i.abort(); }, 45000); } } catch (k) {}
var j = { "X-Licitacoes": "1" };
if (c.cabecalhos && typeof c.cabecalhos === "object") Object.keys(c.cabecalhos).forEach(function (k) { if (k.toLowerCase() !== "x-licitacoes") j[k] = c.cabecalhos[k]; });
fetch(c.url, { method: "POST", headers: j, body: g, signal: i ? i.signal : undefined })
.then(function (k) {
if (h) clearTimeout(h);
var l = ""; try { l = (k.headers && k.headers.get && k.headers.get("Retry-After")) || ""; } catch (m) {}
return k.text().then(function (m) { return { ok: k.ok, status: k.status, txt: m, retryAfter: l }; });
})
.then(function (k) {
var l = null; try { l = JSON.parse(k.txt); } catch (o) {}
if (!k.ok) {
var m = l && (l.detail || l.erro || l.mensagem);
var n = m ? (typeof m === "string" ? m : JSON.stringify(m)) : "";
f({ ok: false, status: k.status, j: l, retryAfter: k.retryAfter, erro: "O CertamePRO recusou o envio (HTTP " + k.status + (n ? ": " + n : "") + ")." });
return;
}
f({ ok: true, status: k.status, j: l });
})
.catch(function (k) {
if (h) clearTimeout(h);
var l = k && k.name === "AbortError";
f({ ok: false, abortou: l, erro: l ? "O CertamePRO não respondeu em 45 segundos." : "Não consegui falar com o CertamePRO em " + c.host + " (ele está aberto?). " + (k && k.message ? "Detalhe: " + k.message : "") });
});
});
},
_licRegimeAnalitico: function (c, d) {
try {
if (typeof Orcamento !== "undefined" && Orcamento.regimeDosItens && Orcamento.regimeDosItens(c) != null) return undefined;
var e = (typeof LicitacaoDocs !== "undefined" && LicitacaoDocs.regimeProjeto) ? LicitacaoDocs.regimeProjeto(d && d.leitura, c) : null;
return (e === true || e === false) ? e : undefined;
} catch (f) { return undefined; }
},
_licGerarExcel: function (c) {
var d = this;
return new Promise(function (e) {
var f = function (g) { e({ ok: false, erro: "Não consegui gerar o Excel (" + (g && g.message ? g.message : g) + ")." }); };
try {
d._analiticoDoOrc(c, function () {
try {
ExcelOrc.gerar(c, {
aoBlob: function (g, h) { e({ ok: true, blob: g, nome: h }); },
aoErro: f
});
} catch (g) { f(g); }
}, d._licRegimeAnalitico(c, (typeof Licitacao !== "undefined" && Licitacao.cfg) ? Licitacao.cfg(c) : null));
} catch (g) { f(g); }
});
},
_licDevolverSilencioso: function (c, d, e) {
var f = this;
e = e || {};
var g = typeof e.progresso === "function" ? e.progresso : function () {};
try { g("excel"); } catch (h) {}
return this._licGerarExcel(c).then(function (h) {
if (!h.ok) return { ok: false, etapa: "excel", erro: h.erro };
try { g("envio"); } catch (i) {}
return f._licPost(d, h.blob, h.nome).then(function (i) {
var j = { ok: i.ok, etapa: "envio", nome: h.nome, blob: h.blob, erro: i.erro || "", j: i.j || null, status: i.status || 0, retryAfter: i.retryAfter || "", lido: null, faltaPdf: !!i.ok };
if (!i.ok && i.status === 409) { j.naoAplicado = true; j.motivoNaoAplicado = Licitacao.motivoNaoAplicado ? Licitacao.motivoNaoAplicado(i.j) : ""; }
if (i.ok) { try { j.lido = Licitacao.lerDevolucao(i.j, Licitacao.totalProposta(c)); } catch (k) { j.lido = null; } }
if (!i.ok || e.semPdf) return j;
try { g("pdf"); } catch (k) {}
return f._licEnviarPdf(c, d, !!e.empresaAprovada).then(function (k) {
j.pdf = k; j.faltaPdf = !k.ok;
return j;
});
});
});
},
_licEnviarPdf: function (c, d, e) {
var f = this;
var g = function (m) {
return new Promise(function (n) {
var o = false, p = function (q) { if (!o) { o = true; n(q); } };
setTimeout(function () { p({ ok: false, erro: "o PDF levou mais de 3 minutos para ficar pronto" }); }, 180000);
try {
f.licitacaoPacote({ orc: c, empresaOk: !!e, variante: m, aoPdf: function (q) {
if (!q.ok) { p({ ok: false, erro: q.erro || "não consegui gerar o PDF" }); return; }
var r = String(d.url || "").replace(/\/orcamento-orcapro(\?|$)/, "/proposta-completa-pdf$1");
if (r === d.url) { p({ ok: false, erro: "endereço do CertamePRO sem a rota do PDF" }); return; }
r += (r.indexOf("?") >= 0 ? "&" : "?") + "variante=" + m;
var s = "Proposta_" + String(c.numero || "licitacao").replace(/[^A-Za-z0-9._-]+/g, "_") + "_" + m + ".pdf";
f._licPost({ url: r, host: d.host }, q.blob, s).then(function (t) {
p(t.ok ? { ok: true, paginas: q.paginas, j: t.j || null } : { ok: false, erro: t.erro || "o CertamePRO não aceitou o PDF" });
});
} });
} catch (q) { p({ ok: false, erro: q && q.message ? q.message : String(q) }); }
});
};
var h = (typeof Licitacao !== "undefined" && Licitacao.cfg) ? Licitacao.cfg(c) : null;
var i = true;
try { i = f._licTemIdentificada(f._licEmpresaCertame(c).emp); } catch (m) { i = true; }
var j = (h && h.licitante && h.licitante.semIdentificacao === true) ? "sem_identificacao" : "identificada";
var k = j === "identificada" ? "sem_identificacao" : "identificada";
var l = function (m) { return m === "identificada" ? "identificada" : "sem identificação"; };
return g(j).then(function (m) {
if (!m.ok) return m;
if (!(m.j && typeof m.j === "object" && m.j.variante)) return { ok: true, paginas: m.paginas, versoes: 1 };
var n = m.j.na_pasta_de_envio !== false;
var o = "o orçamento não tem os dados da empresa; importe o pacote de novo pelo CertamePRO";
return (k === "identificada" && !i ? Promise.resolve({ ok: false, erro: o }) : g(k)).then(function (p) {
if (p.ok && p.j && p.j.na_pasta_de_envio === true) n = true;
if (!n) return { ok: false, erro: "o certame pede a versão " + l(k) + " e ela não chegou: " + (p.erro || "o CertamePRO não a pôs na pasta de envio") };
if (p.ok) return { ok: true, paginas: m.paginas, versoes: 2 };
return { ok: true, paginas: m.paginas, versoes: 1,
aviso: "só a versão " + l(j) + " chegou; a " + l(k) + " não (" + (p.erro || "erro") + ")." };
});
});
},
_licTemIdentificada: function (c) {
return !!(c && (c._identificada || !c._semIdentificacao));
},
_licEmpDaVariante: function (c, d) {
c = c || {};
var e = c._identificada || (c._semIdentificacao ? null : c);
if (d === "sem_identificacao") return LicitacaoDocs.anonimizar ? LicitacaoDocs.anonimizar(e || c) : c;
return e || c;
},
_licMostrarDevolucao: function (c, d, e) {
var f = this, g = e.nome || "";
if (e.naoAplicado) {
UI.modal("Devolução não aplicada",
'<p style="font-size:13px;margin-top:0">' + Util.esc(e.motivoNaoAplicado || "Não aplicado: o CertamePRO não aceitou este orçamento agora; nada foi gravado lá.") + '</p>' +
'<p style="font-size:13px">O orçamento <b>está salvo</b> aqui. Nada foi enviado nem alterado no CertamePRO.</p>', f._licBotoesVolta(c));
return;
}
if (!e.ok) {
if (e.etapa === "excel") { UI.toast(e.erro + " Nada foi enviado.", "erro"); return; }
if (e.blob) {
try {
var h = document.createElement("a"); h.href = URL.createObjectURL(e.blob); h.download = g;
document.body.appendChild(h); h.click(); document.body.removeChild(h);
setTimeout(function () { URL.revokeObjectURL(h.href); }, 5000);
} catch (o) {}
}
UI.modal("Não consegui devolver ao CertamePRO",
'<p style="font-size:13px;margin-top:0">' + Util.esc(e.erro) + '</p>' +
'<p style="font-size:13px">O arquivo <b class="mono">' + Util.esc(g) + '</b> foi <b>baixado</b> na sua pasta de Downloads. Para enviar à mão: abra o certame no CertamePRO, ' +
'clique em <b>Outras opções</b> e use <b>Enviar o arquivo à mão</b>, escolhendo esse arquivo. Nada foi perdido neste orçamento.</p>',
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
var i = e.j, j = e.lido, k = "";
try { if (j) k = f._licHtmlDevolucao(g, j); } catch (o) { j = null; }
var l = f._licBlocoFaltaPdf(e);
if (j && k) {
UI.modal("Orçamento devolvido ao CertamePRO", k + l, f._licBotoesVolta(c, true));
return;
}
var m = (i && (i.mensagem || i.message)) ? String(i.mensagem || i.message) : "";
var n = "";
if (i && typeof i === "object") {
Object.keys(i).slice(0, 12).forEach(function (o) {
if (o === "mensagem" || o === "message") return;
var p = i[o]; if (p && typeof p === "object") p = JSON.stringify(p);
n += "<li><b>" + Util.esc(o) + ":</b> " + Util.esc(String(p)) + "</li>";
});
}
UI.modal("Orçamento devolvido ao CertamePRO",
'<p style="font-size:13px;margin-top:0">O CertamePRO recebeu <b class="mono">' + Util.esc(g) + '</b>' + (m ? ": " + Util.esc(m) : ".") + '</p>' +
(n ? '<ul style="font-size:13px">' + n + '</ul>' : "") +
'<p class="muted" style="font-size:12px">As conferências (teto, 75% e 85%, preço acima da referência) aparecem no certame.</p>' + l,
f._licBotoesVolta(c, true));
},
_licEnviar: function (c, d, e, f) {
var g = this;
this._licPost(d, e, f).then(function (h) {
var i = null;
if (h.ok) { try { i = Licitacao.lerDevolucao(h.j, Licitacao.totalProposta(c)); } catch (j) { i = null; } }
g._licMostrarDevolucao(c, d, { ok: h.ok, etapa: "envio", nome: f, blob: e, erro: h.erro || "", j: h.j || null, lido: i });
});
},
fecharDesfazer: function () {
var c = this, d = this.orcAtual;
if (!d || typeof Fechamento === "undefined") return;
var e = d.fechamento;
if (!e) { UI.toast("Este orçamento não tem fechamento para desfazer.", "erro"); return; }
UI.modal("Desfazer o fechamento",
'<p style="font-size:13px;margin-top:0">Os preços voltam exatamente ao que eram antes do fechamento em <b>' +
Util.fmtMoeda(e.alvo) + "</b>.</p>",
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Desfazer", classe: "primary", onClick: function () {
var f = Fechamento.desfazer(d);
if (!f.ok) { UI.toast(f.erro, "erro"); return; }
var g = c.persistir(); UI.fecharModal(); c.render();
if (c._gravou(g)) UI.toast("Fechamento desfeito — o orçamento voltou a " + Util.fmtMoeda(f.voltouPara) +
(Util.arr(d.etapas).some(function (h) { return h && h.opcional; }) ? " (valor da proposta, sem os adicionais opcionais)" : "") + ".", "ok");
} }
]);
},
abrirMemoria: function (c, d) {
var e = this, f = this.orcAtual; if (!f) return;
var g = (f.etapas || []).filter(function (p) { return p.id === c; })[0];
var h = g && (g.itens || []).filter(function (p) { return p.id === d; })[0];
if (!h) return;
this._mem = { etapaId: c, itemId: d, r: null };
var i = Util.unidadeExibir(h.unidade);
var j = h.qtdPendente || !(Util.num(h.quantidade) > 0);
var k = "";
for (var l in Orcamento.FORMAS_MEMORIA) {
if (!Orcamento.FORMAS_MEMORIA.hasOwnProperty(l)) continue;
var m = Orcamento.FORMAS_MEMORIA[l];
k += '<option value="' + l + '">' + Util.esc(m.rotulo) + " (" + Util.unidadeExibir(m.unidade) + ")</option>";
}
var n =
'<div class="muted" style="margin-top:0;font-size:12px">' +
"<b>" + Util.esc(String(h.descricao || "").slice(0, 100)) + "</b><br>" +
"Item em <b>" + Util.esc(i) + "</b>" +
(j ? ' · <span style="color:#ea580c;font-weight:600">quantidade pendente</span>'
: " · quantidade atual <b>" + Util.esc(Util.fmtNum(h.quantidade, 2)) + "</b>") +
"</div>" +
'<div style="margin-top:12px;padding:10px;border:1px solid var(--borda);border-radius:8px">' +
'<label style="font-weight:600;font-size:12px">Descreva o serviço e as medidas</label>' +
'<div class="muted" style="font-size:11px;margin:2px 0 6px">' +
'Ex.: <i>"4 paredes de 3,20 m por 2,70 descontando 2 portas e 1 janela"</i> · ' +
'<i>"contrapiso 45 m² com 5 cm"</i> · <i>"escavação de vala 25 m por 0,60 por 1,20, 3 valas"</i>' +
"</div>" +
'<textarea id="mem-desc" class="cell" style="width:100%;min-height:52px;resize:vertical" ' +
'placeholder="Descreva com as medidas…"></textarea>' +
'<div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap">' +
'<button class="btn primary" data-acao="mem-agente" type="button">Gerar memorial</button>' +
'<button class="btn ghost" data-acao="mem-agente-ia" type="button" title="Usa a IA para frases que o cálculo local não entendeu">Tentar com IA</button>' +
"</div>" +
'<div id="mem-saida" style="margin-top:8px;font-size:12px"></div>' +
"</div>" +
'<details style="margin-top:10px"><summary style="cursor:pointer;font-size:12px;font-weight:600">Calculadora (escolher a forma da conta)</summary>' +
'<div style="padding:10px 0 0">' +
'<select id="mem-forma" class="cell" style="width:100%">' +
'<option value="">— escolha a forma do cálculo —</option>' + k +
"</select>" +
'<div id="mem-campos" style="margin-top:8px"></div>' +
"</div>" +
"</details>" +
'<label style="font-weight:600;font-size:12px;display:block;margin-top:12px">Memória de cálculo</label>' +
'<div class="muted" style="font-size:11px;margin-bottom:4px">Sai na coluna da Analítica e na aba <b>Memória de Cálculo</b> do Excel, e no laudo. Pode editar à mão.</div>' +
'<textarea id="mem-texto" class="cell" style="width:100%;min-height:110px;resize:vertical" ' +
'placeholder="Descreva o cálculo do quantitativo…">' + Util.esc(h.memoriaCalculo || "") + "</textarea>";
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("nota", 15) : "") + " Memória de cálculo — " + (h.codigo || ""), n, [
{ texto: "Salvar só o texto", classe: "ghost", onClick: function () {
h.memoriaCalculo = String((UI.el("mem-texto") || {}).value || "").trim();
var p = e.persistir(); UI.fecharModal(); e.render();
if (e._gravou(p)) UI.toast(h.memoriaCalculo ? "Memória de cálculo salva." : "Memória de cálculo removida.", "ok");
} },
{ texto: "Usar a quantidade no orçamento", classe: "primary", onClick: function () { e.memSubir(); } }
]);
var o = UI.el("mem-forma");
if (o) o.onchange = function () { e.memForma(); };
},
memAgente: function (c) {
var d = this, e = UI.el("mem-desc"), f = UI.el("mem-saida");
if (!e || !f) return;
var g = String(e.value || "").trim();
if (!g) { f.innerHTML = '<span style="color:#dc2626">Escreva a descrição com as medidas.</span>'; return; }
var h = Orcamento.lerDescricaoQuantitativo(g);
if (h.ok) { this._memMostrar(h); return; }
if (!c) {
f.innerHTML = '<span style="color:#dc2626">' + Util.esc(h.erro) + "</span>" +
'<div class="muted" style="font-size:11px;margin-top:4px">Use a calculadora abaixo, ou clique em <b>Tentar com IA</b>.</div>';
return;
}
this._memIA(g, f);
},
_memIA: function (c, d) {
var e = this;
var f = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) || "";
if (!f) { d.innerHTML = '<span style="color:#dc2626">IA não configurada neste aparelho.</span>'; return; }
var g = this._mem;
d.innerHTML = '<span class="muted">Consultando a IA…</span>';
var h = null;
try { h = new AbortController(); setTimeout(function () { try { h.abort(); } catch (k) {} }, 12000); } catch (k) {}
var i = [];
for (var j in Orcamento.FORMAS_MEMORIA) {
if (!Orcamento.FORMAS_MEMORIA.hasOwnProperty(j)) continue;
i.push({ forma: j, unidade: Orcamento.FORMAS_MEMORIA[j].unidade,
campos: Orcamento.FORMAS_MEMORIA[j].campos.map(function (k) { return k.id; }) });
}
fetch(f + "/ia/quantitativo", {
method: "POST",
headers: { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") },
body: JSON.stringify({ descricao: c, formas: i }),
signal: h ? h.signal : undefined
}).then(function (k) { return k.json(); }).then(function (k) {
if (e._mem !== g) return;
var l = k && k.ok && k.resultado;
if (!l || !l.forma || !Orcamento.FORMAS_MEMORIA[l.forma]) {
d.innerHTML = '<span style="color:#dc2626">A IA não conseguiu montar a conta. Use a calculadora abaixo.</span>';
return;
}
var m = Orcamento.calcularMemoria(l.forma, l.dados || {});
if (!m.ok) { d.innerHTML = '<span style="color:#dc2626">' + Util.esc(m.erro) + "</span>"; return; }
m.forma = l.forma; m.confianca = l.confianca || "media"; m.viaIA = true;
if (l.premissas && l.premissas.length) m.comoLi = l.premissas.slice(0, 4);
e._memMostrar(m);
}).catch(function () {
if (e._mem !== g) return;
d.innerHTML = '<span style="color:#dc2626">Sem conexão com a IA. Use a calculadora abaixo — ela funciona offline.</span>';
});
},
memForma: function () {
var c = UI.el("mem-forma"), d = UI.el("mem-campos");
if (!c || !d) return;
var e = Orcamento.FORMAS_MEMORIA[c.value];
if (!e) { d.innerHTML = ""; return; }
var f = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">';
e.campos.forEach(function (g) {
f += '<div><label style="font-size:11px;display:block">' + Util.esc(g.rotulo) + "</label>" +
'<input class="cell" style="width:100%;box-sizing:border-box" id="memc-' + Util.esc(g.id) + '" ' +
'inputmode="decimal" value="' + (g.padrao != null ? g.padrao : "") + '"></div>';
});
f += "</div>" +
'<button class="btn" data-acao="mem-calc" type="button" style="margin-top:8px">Calcular</button>';
d.innerHTML = f;
},
memCalcular: function () {
var c = UI.el("mem-forma"), d = UI.el("mem-saida");
if (!c || !d) return;
var e = Orcamento.FORMAS_MEMORIA[c.value];
if (!e) return;
var f = {};
e.campos.forEach(function (h) { var i = UI.el("memc-" + h.id); f[h.id] = i ? i.value : ""; });
var g = Orcamento.calcularMemoria(c.value, f);
if (!g.ok) { d.innerHTML = '<span style="color:#dc2626">' + Util.esc(g.erro) + "</span>"; return; }
g.forma = c.value; g.confianca = "alta";
this._memMostrar(g);
},
_memMostrar: function (c) {
var d = UI.el("mem-saida"); if (!d) return;
this._mem = this._mem || {};
this._mem.r = c;
var e = this._memItem();
var f = !e || !e.unidade || Orcamento.unidadeCompativel(e.unidade, c.unidade);
var g = '<div style="padding:8px;border-radius:6px;background:' + (f ? "rgba(22,163,74,.08)" : "rgba(234,88,12,.10)") + '">' +
'<b style="color:' + (f ? "#16a34a" : "#ea580c") + ';font-size:15px">' +
Util.esc(Util.fmtNum(c.qtd, 2)) + " " + Util.esc(Util.unidadeExibir(c.unidade)) + "</b>" +
(c.viaIA ? ' <span class="muted" style="font-size:10px">· via IA, conta feita localmente</span>' : "") +
'<div style="margin-top:4px;white-space:pre-wrap;font-family:ui-monospace,monospace;font-size:11px">' +
Util.esc(c.texto) + "</div>";
if (c.comoLi && c.comoLi.length) {
g += '<div class="muted" style="font-size:11px;margin-top:6px">Como eu li: ' +
Util.esc(c.comoLi.join(" · ")) + "</div>";
}
if (!f) {
g += '<div style="margin-top:6px;color:#ea580c;font-size:11px"><b>Confira:</b> este item é em <b>' +
Util.esc(Util.unidadeExibir(e.unidade)) + "</b>. Não dá para subir uma quantidade em " +
Util.esc(Util.unidadeExibir(c.unidade)) + " — ajuste a descrição ou a unidade do item.</div>";
}
g += "</div>";
d.innerHTML = g;
var h = UI.el("mem-texto");
if (h) h.value = c.texto;
try { d.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (i) {}
},
_memItem: function () {
var c = this._mem, d = this.orcAtual;
if (!c || !d) return null;
var e = (d.etapas || []).filter(function (f) { return f.id === c.etapaId; })[0];
return e && (e.itens || []).filter(function (f) { return f.id === c.itemId; })[0];
},
memSubir: function () {
var c = this._mem, d = this.orcAtual;
if (!c || !d) return;
var e = this._memItem();
if (!e) { UI.toast("Item não encontrado.", "erro"); return; }
var f = String((UI.el("mem-texto") || {}).value || "").trim();
if (!c.r || !c.r.ok) {
UI.toast("Gere a conta primeiro — sem ela não há quantidade para subir.", "erro");
return;
}
var g = { ok: true, qtd: c.r.qtd, unidade: c.r.unidade, texto: f || c.r.texto };
var h = Orcamento.aplicarMemoriaQuantidade(d, c.etapaId, c.itemId, g);
if (!h.ok) { UI.toast(h.erro, "erro"); return; }
var i = this.persistir(); UI.fecharModal(); this.render();
if (this._gravou(i)) UI.toast("Quantidade " + Util.fmtNum(h.qtd, 2) + " " + Util.unidadeExibir(e.unidade) +
" lançada com a memória de cálculo.", "ok");
},
abrirAjuste: function (c, d) {
var e = this, f = this.orcAtual; if (!f) return;
var g = (f.etapas || []).filter(function (m) { return m.id === c; })[0];
var h = g && (g.itens || []).filter(function (m) { return m.id === d; })[0];
if (!h || typeof Ajustes === "undefined") return;
var i = Ajustes.doItem(h);
if (!i.length) return;
var j = Util.num(h.quantidade);
var k = '<p class="muted" style="margin-top:0"><b>' + Util.esc(h.codigo || "") + '</b> · ' +
Util.esc(String(h.descricao || "").slice(0, 95)) + '</p>';
i.forEach(function (m) {
var n = m.coeficiente ? 4 : 2;
var o = m.semBase ? "novo" : (m.dif > 0 ? "sobe" : "desce");
k += '<div class="cmp-ajuste">' +
'<div class="cmp-linha"><span class="cmp-rot">' + Util.esc(Ajustes.rotulo(m.campo)) + '</span></div>' +
'<div class="cmp-nums">' +
'<div class="cmp-cel"><span class="cmp-lbl">Na base</span><b>' + Ajustes.fmtN(m.base, n) + '</b>' +
(m.fonte ? '<span class="cmp-sub">' + Util.esc(m.fonte + (m.competencia ? " " + m.competencia : "") + (m.uf ? "/" + m.uf : "")) + '</span>' : '') + '</div>' +
'<div class="cmp-seta">→</div>' +
'<div class="cmp-cel"><span class="cmp-lbl">Seu valor</span><b>' + Ajustes.fmtN(m.atual, n) + '</b></div>' +
'<div class="cmp-cel ' + o + '"><span class="cmp-lbl">Diferença</span><b>' +
(m.dif > 0 ? "+" : "") + Ajustes.fmtN(m.dif, n) + '</b>' +
'<span class="cmp-sub">' + (m.semBase ? "sem preço na base" : Ajustes.fmtPct(m.pct)) + '</span></div>' +
'</div>';
if (!m.coeficiente && j > 0) {
k += '<div class="cmp-impacto">Nos <b>' + Util.fmtNum(j, 2) + ' ' + Util.esc(Util.unidadeExibir(h.unidade)) +
'</b> deste item: <b>' + (m.dif > 0 ? "+" : "−") + Util.fmtMoeda(Math.abs(m.dif * j)).replace("R$", "R$ ") +
'</b> em relação ao preço da base.</div>';
}
if (m.baseMudou) {
k += '<div class="cmp-alerta">A base mudou depois da sua alteração: era ' +
Ajustes.fmtN(m.baseMudou.de, n) + ' e passou a ' + Ajustes.fmtN(m.baseMudou.para, n) +
'. A comparação acima já usa o valor atual.</div>';
}
k += '<div class="cmp-meta">' + (m.por ? "Por " + Util.esc(m.por) + " · " : "") +
(m.em ? Util.fmtData(m.em) : "") + '</div>' +
'<button class="btn sm" data-ajuste-restaurar="' + c + '|' + d + '|' + Util.esc(m.campo) + '">' +
(typeof Icones !== "undefined" ? Icones.get("voltar", 15) : "") + ' Restaurar ' + Ajustes.fmtN(m.base, n) + '</button>' +
'</div>';
});
var l = i.filter(function (m) { return m.campo === "custoUnitario"; })[0];
k += '<label class="cmp-just"><span>Justificativa <span class="muted">(sai no relatório de alterações e na exportação)</span></span>' +
'<textarea id="aj-motivo" class="cell" style="width:100%;min-height:64px;resize:vertical" placeholder="Ex.: cotação local com 3 fornecedores em 08/2026; insumo indisponível na região.">' +
Util.esc((l && l.motivo) || (i[0] && i[0].motivo) || "") + '</textarea></label>';
if (l && l.dif > 0) {
k += '<div class="cmp-alerta">Preço <b>acima</b> da referência oficial. Em orçamento para órgão público, ' +
'a justificativa é exigida (Lei 14.133/2021) — escreva agora enquanto o motivo está fresco.</div>';
}
UI.modal("Valor alterado por você", k, [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar justificativa", classe: "primary", onClick: function () {
var m = String((UI.el("aj-motivo") || {}).value || "").trim();
(h.ajustes ? Object.keys(h.ajustes) : []).forEach(function (o) { h.ajustes[o].motivo = m; });
var n = e.persistir(); UI.fecharModal(); e.render();
if (e._gravou(n)) UI.toast(m ? "Justificativa salva." : "Justificativa removida.", "ok");
} }
]);
},
_ajustarCoeficiente: function (c, d) {
var e = UI._ajusteCtx;
if (!e || !e.item || typeof Ajustes === "undefined") return;
var f = e.item, g = String(c), h = Util.num(d);
var i = (typeof Analitico !== "undefined" && Analitico.obter) ? Analitico.obter(e.codigo) : null;
var j = i && Util.arr(i.insumos).filter(function (m) { return String(m.codigo) === g; })[0];
if (!j) return;
if (h < 0) { UI.toast("Coeficiente não pode ser negativo — valor anterior mantido.", "erro"); this.verInsumos(e.codigo, e.etapaId + "|" + e.itemId); return; }
var k = (f.coeficientes && g in f.coeficientes) ? Util.num(f.coeficientes[g]) : Util.num(j.coeficiente);
Orcamento._registrarAjuste(this.orcAtual, f, "coef:" + g, k, h);
if (Ajustes.tem(f, "coef:" + g)) {
if (!f.coeficientes) f.coeficientes = {};
f.coeficientes[g] = h;
} else if (f.coeficientes) {
delete f.coeficientes[g];
if (!Object.keys(f.coeficientes).length) delete f.coeficientes;
}
this._aplicarDeltaCoef(f, j, k, h);
var l = this.persistir();
if (l) UI.toast("Coeficiente de " + g + " ajustado — o custo unitário do item foi recalculado.", "ok");
this.verInsumos(e.codigo, e.etapaId + "|" + e.itemId);
this.render();
},
_aplicarDeltaCoef: function (c, d, e, f) {
var g = Util.num(d.custoUnitario);
if (!g) return;
var h = Math.round((Util.num(c.custoUnitario) + (Util.num(f) - Util.num(e)) * g) * 100) / 100;
if (h < 0) h = 0;
Orcamento._registrarAjuste(this.orcAtual, c, "custoUnitario", c.custoUnitario, h);
c.custoUnitario = h;
},
_restaurarAjuste: function (c, d, e) {
var f = this.orcAtual; if (!f || typeof Ajustes === "undefined") return;
var g = (f.etapas || []).filter(function (o) { return o.id === c; })[0];
var h = g && (g.itens || []).filter(function (o) { return o.id === d; })[0];
if (!h) return;
var i = Ajustes.restaurar(h, e);
if (i === null) return;
if (e === "custoUnitario") { h.custoUnitario = i; if (typeof Fechamento !== "undefined") Fechamento.aoRestaurarPreco(f, h); }
else if (String(e).indexOf("coef:") === 0) {
var j = String(e).slice(5);
var k = (h.coeficientes && j in h.coeficientes) ? Util.num(h.coeficientes[j]) : i;
var l = (typeof Analitico !== "undefined" && Analitico.obter) ? Analitico.obter(String(h.codigo)) : null;
var m = l && Util.arr(l.insumos).filter(function (o) { return String(o.codigo) === j; })[0];
if (m) this._aplicarDeltaCoef(h, m, k, i);
if (h.coeficientes) { delete h.coeficientes[j]; if (!Object.keys(h.coeficientes).length) delete h.coeficientes; }
}
var n = this.persistir(); UI.fecharModal(); this.render();
if (this._gravou(n)) UI.toast("Valor da base restaurado.", "ok");
},
abrirAjustesLista: function () {
var c = this, d = this.orcAtual; if (!d || typeof Ajustes === "undefined") return;
var e = Ajustes.resumo(d);
if (!e.n) { UI.toast("Nenhum valor alterado neste orçamento.", "ok"); return; }
var f = '<p class="muted" style="margin-top:0">Tudo que foi alterado em cima do preço da base, do maior impacto para o menor. ' +
'O que <b>não</b> aparece aqui está exatamente como a base entrega.</p>' +
'<table class="tbl" style="font-size:12.5px"><thead><tr>' +
'<th>Código</th><th>Descrição</th><th class="num">Na base</th><th class="num">Seu valor</th>' +
'<th class="num">%</th><th class="num">Impacto</th><th>Justificativa</th><th></th></tr></thead><tbody>';
e.itens.forEach(function (h) {
var i = h.preco;
var j = h.deltas.filter(function (k) { return k.coeficiente; }).length;
f += '<tr><td><b>' + Util.esc(h.codigo) + '</b></td>' +
'<td>' + Util.esc(String(h.descricao).slice(0, 46)) + (j ? ' <span class="pill">' + j + ' coef.</span>' : '') + '</td>' +
(i ? '<td class="num">' + Ajustes.fmtN(i.base, 2) + '</td>' +
'<td class="num"><b>' + Ajustes.fmtN(i.atual, 2) + '</b></td>' +
'<td class="num ' + (i.dif > 0 ? "aj-sobe" : "aj-desce") + '">' + (i.semBase ? "novo" : Ajustes.fmtPct(i.pct)) + '</td>' +
'<td class="num ' + (h.impacto > 0 ? "aj-sobe" : "aj-desce") + '">' + (h.impacto > 0 ? "+" : "−") + Util.fmtMoeda(Math.abs(h.impacto)) + '</td>'
: '<td class="num muted">—</td><td class="num muted">—</td><td class="num muted">—</td><td class="num muted">—</td>') +
'<td class="muted" style="font-size:11.5px">' + Util.esc(String((i && i.motivo) || (h.deltas[0] && h.deltas[0].motivo) || "").slice(0, 40)) +
(!((i && i.motivo) || (h.deltas[0] && h.deltas[0].motivo)) && i && i.dif > 0 ? '<span class="aj-sobe">sem justificativa</span>' : '') + '</td>' +
'<td><button class="btn sm ghost" data-ajuste="' + h.etapaId + '|' + h.itemId + '">ver</button></td></tr>';
});
f += '</tbody></table>';
var g = e.itens.filter(function (h) {
return h.preco && h.preco.dif > 0 && !h.preco.motivo;
}).length;
if (g) {
f += '<div class="cmp-alerta">' + g + ' item(ns) <b>acima</b> da base sem justificativa escrita. ' +
'Em licitação isso é o primeiro ponto questionado.</div>';
}
UI.modal("Alterações sobre o preço da base (" + e.n + ")", f, [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Restaurar TODOS os preços da base", classe: "ghost danger", onClick: function () {
var h = Date.now();
if (!window.confirm("Restaurar os " + e.n + " itens para o preço da base?\n\n" +
"As suas alterações E as justificativas escritas serão perdidas. Não há como desfazer.")) return;
c._aposDialogo(h, function () {
e.itens.forEach(function (j) {
var k = (d.etapas || []).filter(function (m) { return m.id === j.etapaId; })[0];
var l = k && (k.itens || []).filter(function (m) { return m.id === j.itemId; })[0];
if (!l) return;
Ajustes.restaurarTudo(l).forEach(function (m) {
if (m.campo === "custoUnitario") { l.custoUnitario = m.base; if (typeof Fechamento !== "undefined") Fechamento.aoRestaurarPreco(d, l); }
});
if (l.coeficientes) delete l.coeficientes;
});
var i = c.persistir(); UI.fecharModal(); c.render();
if (c._gravou(i)) UI.toast("Todos os preços voltaram para a base.", "ok");
});
} }
]);
},
_lerBuscaPrefs: function () {
try { return JSON.parse(localStorage.getItem("orcapro:busca:prefs") || "{}") || {}; } catch (c) { return {}; }
},
_salvarBuscaPrefs: function () {
try {
var c = (UI.el("bs-fonte") || {}).value || "";
if (c.indexOf("__") === 0) c = "";
localStorage.setItem("orcapro:busca:prefs", JSON.stringify({
fonte: c, tipo: (UI.el("bs-tipo") || {}).value || "", deson: (UI.el("bs-deson") || {}).value || ""
}));
} catch (d) {}
},
_sugestoesHtml: function (c, d, e) {
if (!d || String(c).trim().length < 3) return "";
var f = d.sugestoes || [];
if (!f.length) {
return e ? '<div class="bs-sug-nada" role="status">Nenhuma composição encontrada com boa correspondência para “' + Util.esc(c) + '”. Veja os resultados abaixo.</div>' : "";
}
return '<section class="bs-sug" aria-label="Melhores correspondências"><h3 class="bs-sug-tit">Melhores correspondências</h3>' +
f.map(function (g) {
var h = g.item, i = g.nivel || {};
var j = i.rotulo === "Alta" ? "alta" : (i.rotulo === "Média" ? "media" : "baixa");
return '<div class="sinapi-result bs-sug-it" role="button" tabindex="0" data-pick="' + Util.esc(h.codigo) + '|' + Util.esc(g.fonte) + '">' +
'<div class="desc"><div class="cod"><span class="pill ' + (g.cor || "sinapi") + '">' + Util.esc(g.label || g.fonte) + '</span> ' + Util.esc(h.codigo) + ' &nbsp;' + Util.esc(Util.unidadeExibir(h.unidade)) + '</div>' + Util.esc(h.descricao) + '</div>' +
'<div class="bs-sug-dir"><div class="preco">' + Util.fmtMoeda(h.custoUnitario) + '</div>' +
'<span class="bs-conf ' + j + '" title="' + Util.esc(g.motivo || "") + '">Confiança ' + Util.esc(String(i.rotulo || "").toLowerCase()) + ' ' + g.confianca + '%</span></div></div>';
}).join("") + '</section>';
},
abrirVagaPdf: function (c) {
var d = String(c || "").split("|"), e = this.orcAtual, f = e && Orcamento._etapa(e, d[0]);
var g = f && Util.arr(f.itens).filter(function (i) { return i.id === d[1]; })[0];
var h = (g && typeof Licitacao !== "undefined") ? Licitacao.linkVagaPdf(e, g) : "";
if (!h) { UI.toast("Esta vaga não trouxe o PDF do edital.", "erro"); return; }
window.open(h, "_blank", "noopener");
},
preencherVaga: function (c) {
var d = String(c || "").split("|"), e = this.orcAtual, f = e && Orcamento._etapa(e, d[0]);
var g = f && Util.arr(f.itens).filter(function (i) { return i.id === d[1]; })[0];
if (!g) return;
var h = /NÃO LIDO/.test(String(g.descricao || "")) ? String(g.codigo || "") : String(g.descricao || "");
this.abrirBuscaSinapi(d[0], h, g.subEtapaId || "", g.id);
this._vagaAlvo = { etapa: d[0], item: g.id };
},
abrirBuscaSinapi: function (c, d, e, f) {
this._vagaAlvo = null;
this._addItemEtapaId = c;
this._addItemApos = f || "";
this._addItemSubId = e || "";
var g = this;
var h =
'<div class="field"><input id="bs-q" value="' + Util.esc(d || "") + '" placeholder="Buscar por código ou descrição (ex.: alvenaria bloco, concreto fck)" autofocus></div>' +
'<div class="row" style="gap:8px;margin-bottom:4px">' +
'<div class="field"><label>Banco de preços</label><select id="bs-fonte"><option value="">Todos os bancos ativos</option></select></div>' +
'<div class="field"><label>Tipo</label><select id="bs-tipo"><option value="">Composições + insumos</option><option value="composicao">Só composições</option><option value="insumo">Só insumos</option></select></div>' +
'<div class="field"><label>Oneração</label><select id="bs-deson"><option value="">Todas</option><option value="des">Desonerada</option><option value="one">Onerada</option></select></div>' +
'<div class="field"><label>Estado (SINAPI)</label><select id="bs-uf" title="Troca a base SINAPI para orçar outro estado"><option value="">—</option></select></div>' +
'</div>' +
'<div class="muted mb" id="bs-base">Base: carregando…</div>' +
'<div class="bs-meses" id="bs-meses"></div>' +
'<div id="bs-results"><div class="vazio">Digite ao menos 2 letras…</div></div>';
UI.modal("Buscar item (composição ou insumo)", h,
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
UI.modalConsulta();
function i() {
var l = g._lerBuscaPrefs();
var m = true;
function n() {
var w = UI.el("bs-fonte");
if (w && typeof Bases !== "undefined") {
var x = m ? (l.fonte || "") : (w.value || "");
var y = Bases.lista();
var z = {}; y.forEach(function (K) { z[K.fonte] = K; });
var A = {};
try {
var B = g.orcAtual && Orcamento.garantirConfig(g.orcAtual);
Util.arr(B && B.basesExcluidas).forEach(function (K) { A[String(K).toUpperCase()] = 1; });
} catch (K) {}
var C = false; for (var D in A) { C = true; break; }
var E = ['<option value="">Todos os bancos' + (C ? " deste orçamento" : " ativos") + '</option>'];
y.filter(function (K) { return K.ativa && !A[String(K.fonte).toUpperCase()]; }).forEach(function (K) {
E.push('<option value="' + K.fonte + '">' + Util.esc(K.label) + (K.uf ? " · " + K.uf : "") + (K.competencia ? " · " + K.competencia : "") + " · " + (K.total || 0).toLocaleString("pt-BR") + " itens</option>");
});
var F = Object.keys(Bases.META).filter(function (K) { return !z[K]; });
if (F.length) {
E.push('<option disabled>──── adicionar outro banco ────</option>');
F.forEach(function (K) {
E.push('<option value="__add:' + K + '">＋ ' + Util.esc(Bases.META[K].label) + '…</option>');
});
}
E.push('<option value="__manage">' + (typeof Icones !== 'undefined' ? Icones.get('tabela', 15) : '') + ' Gerenciar bancos / outro estado ou competência…</option>');
w.innerHTML = E.join("");
if (x && z[x]) w.value = x;
}
var G = UI.el("bs-base");
if (G) {
var H = (typeof Bases !== "undefined") ? Bases.lista().filter(function (K) { return K.ativa; }).length : 1;
G.innerHTML = "Base: <b>SINAPI " + Util.esc(Sinapi.competencia || "") + "/" + Util.esc(Sinapi.uf || "") + "</b> · " + Sinapi.resumo().total.toLocaleString("pt-BR") + " itens" + (H > 1 ? " · +" + (H - 1) + " banco(s) ativo(s)" : "") + ' · <span style="opacity:.75">escolha o banco e o estado nos seletores acima</span>';
}
var I = UI.el("bs-meses");
if (I && typeof LancRapido !== "undefined") {
var J = LancRapido.mesesHtml(g._mesesBases(g.orcAtual), "data-bs-mes");
I.innerHTML = J ? '<span class="bs-meses-tit">Mês de referência:</span>' + J : "";
}
m = false;
}
n();
g._mesesFatos(function () { if (UI.el("bs-meses")) n(); });
var o = UI.el("bs-meses");
if (o) o.addEventListener("change", function (w) {
var x = w.target; if (!x || !x.getAttribute || !x.getAttribute("data-bs-mes")) return;
x.disabled = true;
var y = UI.el("bs-results"); if (y) y.innerHTML = '<div class="vazio">Trocando o mês de referência…</div>';
g._trocarMesBase(x.getAttribute("data-bs-mes"), x.value, function () { if (UI.el("bs-meses")) { n(); t(); } });
});
var p = UI.el("bs-tipo"); if (p && l.tipo) p.value = l.tipo;
var q = UI.el("bs-deson"); if (q && l.deson) q.value = l.deson;
var r = UI.el("bs-q");
if (!r) return;
function s() {
var w = (UI.el("bs-deson") || {}).value || "";
var x = g._fontesExcluidas();
return { max: 120, fonte: (UI.el("bs-fonte") || {}).value || "", excluirFontes: x,
tipo: (UI.el("bs-tipo") || {}).value || "", desonerado: w === "des" ? true : (w === "one" ? false : null) };
}
var t = Util.debounce(function () {
var w = r.value.trim();
var x = UI.el("bs-results");
if (!x) return;
if (w.length < 2) { x.innerHTML = '<div class="vazio">Digite ao menos 2 letras…</div>'; return; }
var y = s();
var z = function (M) {
return (typeof Bases !== "undefined") ? Bases.buscar(M, y)
: Sinapi.buscar(M, { max: 40, tipo: y.tipo }).map(function (N) { return { item: N, fonte: "SINAPI", label: "SINAPI", cor: "sinapi", tipo: "composicao" }; });
};
var A = z(w);
var B = g._sugestoesHtml(w, (typeof Escopo !== "undefined" && Escopo.sugerirBusca) ? Escopo.sugerirBusca(w, z, 3) : null, A.length);
A = A.concat(g._buscaSemPrecoSinapi(w, y, t));
if (!A.length) {
var C = "", D = false;
if (y.tipo === "insumo") {
C = " — esta base pode não ter insumos (carregue uma base de insumos em " + (typeof Icones !== "undefined" ? Icones.get("tabela", 15) : "") + " Tabelas)";
} else if (y.desonerado === true) {
C = " — a SINAPI que vem no pacote é a NÃO DESONERADA (abas CSD/ISD da CAIXA). A desonerada (CCD/ICD) existe, mas é baixada à parte, por estado";
D = true;
} else if (y.desonerado === false) {
C = " — nenhuma base carregada declara o regime não desonerado para este termo";
}
var E = y.tipo === "insumo";
x.innerHTML = B + '<div class="vazio">' + (y.tipo === "insumo" ? "Nenhum insumo encontrado" : "Nenhuma composição encontrada") + ' para "' + Util.esc(w) + '"' + C + ".</div>" +
(D ? '<button type="button" class="btn primary" id="bs-instalar-des" style="width:100%;margin-top:8px">' +
(typeof Icones !== "undefined" ? Icones.get("estoque", 15) : "") + ' Instalar a SINAPI desonerada deste estado (3 MB)</button>' : "") +
'<button type="button" class="btn primary" id="bs-criar-cp" style="width:100%;margin-top:8px">' + (E ? "" + (typeof Icones !== "undefined" ? Icones.get("mais", 15) : "") + " Cadastrar insumo próprio com esta descrição" : "" + (typeof Icones !== "undefined" ? Icones.get("mais", 15) : "") + " Criar composição própria com esta descrição") + '</button>';
var F = x.querySelector("#bs-instalar-des");
if (F) {
F.onclick = function () {
UI.fecharModal();
if (typeof OrcGuiaUI !== "undefined" && OrcGuiaUI.ativa()) { OrcGuiaUI.abrirBases(g, g.orcAtual, { foco: "SINAPI_DES" }); return; }
g.abrirTabelas();
UI.toast("Procure a linha “SINAPI desonerada”, escolha o estado e clique em Instalar.", "ok");
};
}
var G = (typeof E !== "undefined") ? E : false;
if (!G) {
var H = x.querySelector("#bs-criar-cp");
if (H) { var I = document.createElement("button"); I.type = "button";
I.className = "btn success"; I.style.cssText = "width:100%;margin-top:6px";
I.title = "Monta a composicao a partir da composicao oficial mais parecida — insumos e coeficientes reais, nunca inventados";
I.innerHTML = (typeof Icones !== "undefined" ? Icones.get("escopo", 15) : "") + " Elaborar com o agente";
I.onclick = function () { g.elaborarComposicao(w, { etapa: g._addItemEtapaId || null, sub: g._addItemSubId || "" }); };
H.parentNode.insertBefore(I, H.nextSibling); } }
var J = UI.el("bs-criar-cp");
if (J) J.onclick = function () { if (E) g.criarInsumoDaBusca(w); else g.criarComposicaoDaBusca(w); };
return;
}
var K = 15;
function L(M) {
M = Math.min(A.length, M);
var N = y.tipo === "insumo";
var O = A.slice(0, M).map(function (U) {
var V = U.item, W = (U.tipo === "insumo" ? ' <span class="pill proprio">insumo</span>' : "") +
(U.semPrecoUF ? ' <span class="pill" style="background:var(--perigo,#b42318);color:#fff" title="A CAIXA não publica preço deste item neste estado. Informe o custo ao lançar.">sem preço nesta UF</span>' : "");
return '<div class="sinapi-result" data-pick="' + Util.esc(V.codigo) + '|' + Util.esc(U.fonte) + '">' +
'<div class="desc"><div class="cod"><span class="pill ' + (U.cor || "sinapi") + '">' + Util.esc(U.label) + "</span>" + W + " " + Util.esc(V.codigo) + " · " + Util.esc(Util.unidadeExibir(V.unidade)) + "</div>" +
Util.esc(V.descricao) + "</div>" +
'<div class="preco">' + Util.fmtMoeda(V.custoUnitario) + "</div></div>";
}).join("");
O += (A.length > M ? '<button type="button" class="btn ghost" id="bs-mais" style="width:100%;margin-top:8px">' + (typeof Icones !== 'undefined' ? Icones.get('mais', 15) : '') + ' Mostrar mais ' + Math.min(K, A.length - M) + " (de " + (A.length - M) + " restantes)</button>" : "") +
'<button type="button" class="btn ghost" id="bs-criar-cp" style="width:100%;margin-top:6px;font-size:12px">Nenhum serve? ' + (N ? "" + (typeof Icones !== "undefined" ? Icones.get("mais", 15) : "") + " Cadastrar insumo próprio" : "" + (typeof Icones !== "undefined" ? Icones.get("mais", 15) : "") + " Criar composição própria") + ' com esta descrição</button>';
x.innerHTML = B + O;
Array.prototype.forEach.call(x.querySelectorAll("[data-pick]"), function (U) {
U.onclick = function () { g.escolherItemSinapi(U.dataset.pick); };
U.onkeydown = function (V) { if (V.key === "Enter" || V.key === " ") { V.preventDefault(); g.escolherItemSinapi(U.dataset.pick); } };
});
var P = UI.el("bs-mais");
if (P) P.onclick = function () { L(M + K); };
var Q = (typeof N !== "undefined") ? N : false;
if (!Q) {
var R = x.querySelector("#bs-criar-cp");
if (R) { var S = document.createElement("button"); S.type = "button";
S.className = "btn success"; S.style.cssText = "width:100%;margin-top:6px";
S.title = "Monta a composicao a partir da composicao oficial mais parecida — insumos e coeficientes reais, nunca inventados";
S.innerHTML = (typeof Icones !== "undefined" ? Icones.get("escopo", 15) : "") + " Elaborar com o agente";
S.onclick = function () { g.elaborarComposicao(w, { etapa: g._addItemEtapaId || null, sub: g._addItemSubId || "" }); };
R.parentNode.insertBefore(S, R.nextSibling); } }
var T = UI.el("bs-criar-cp");
if (T) T.onclick = function () { if (N) g.criarInsumoDaBusca(w); else g.criarComposicaoDaBusca(w); };
}
L(K);
}, 220);
r.addEventListener("input", t);
var u = UI.el("bs-fonte");
if (u) u.addEventListener("change", function () {
var w = u.value || "";
if (w === "__manage" || w.indexOf("__add:") === 0) {
u.value = (l.fonte && Bases.lista().some(function (x) { return x.fonte === l.fonte; })) ? l.fonte : "";
UI.fecharModal();
g.abrirTabelas();
return;
}
g._salvarBuscaPrefs(); t();
});
["bs-tipo", "bs-deson"].forEach(function (w) { var x = UI.el(w); if (x) x.addEventListener("change", function () { g._salvarBuscaPrefs(); t(); }); });
var v = UI.el("bs-uf");
if (v) {
g._carregarEstados().then(function (w) {
var x = g._baseUf || Sinapi.uf || "";
var y = ["AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"];
var z = w.length ? w : y.map(function (C) { return { uf: C }; });
var A = z.some(function (C) { return C.uf === x; });
var B = z.map(function (C) { return '<option value="' + Util.esc(C.uf) + '">' + Util.esc(C.uf) + (C.competencia ? " · " + Util.esc(C.competencia) : "") + "</option>"; });
if (x && !A) B.unshift('<option value="' + Util.esc(x) + '">' + Util.esc(x) + " · ativa</option>");
v.innerHTML = B.join("");
v.value = x;
if (!w.length) v.title = "Sem manifesto local — estados carregam ao vivo do servidor OrçaPRO";
});
v.addEventListener("change", function () {
var w = v.value;
if (!w || w === g._ufPendente || w === (g._baseUf || Sinapi.uf)) return;
g._ufPendente = w;
var x = UI.el("bs-results"); if (x) x.innerHTML = '<div class="vazio">Trocando para ' + Util.esc(w) + '…</div>';
g.trocarEstadoSinapi(w, function (y) {
g._ufPendente = null;
v.value = g._baseUf || Sinapi.uf || "";
if (y) { n(); t(); }
});
});
}
if (r.value.trim().length >= 2) t();
r.focus();
if (d) r.select();
}
if (Sinapi.carregado) {
i();
} else {
var j = UI.el("bs-base"); if (j) j.textContent = "⏳ Carregando base SINAPI…";
var k = UI.el("bs-results"); if (k) k.innerHTML = '<div class="vazio">Carregando base SINAPI, aguarde…</div>';
this.carregarBaseSinapi().then(function () {
if (UI.el("bs-q")) i();
}).catch(function () {
var l = UI.el("bs-results");
if (l) l.innerHTML = '<div class="vazio">' + (typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' Não foi possível carregar a base SINAPI.<br>' +
'Abra o app pelo <b>servidor local</b> (Iniciar-OrcaPRO.bat) — não funciona abrindo o index.html direto (file://).</div>';
});
}
},
_buscaSemPrecoSinapi: function (c, d, e) {
if (typeof Sinapi === "undefined" || !Sinapi.carregado || !Sinapi.buscarSemPreco) return [];
d = d || {};
if (d.fonte && String(d.fonte).toUpperCase() !== "SINAPI") return [];
if (Util.arr(d.excluirFontes).some(function (h) { return String(h).toUpperCase() === "SINAPI"; })) return [];
if (typeof Bases !== "undefined" && Bases.sinapiAtiva === false) return [];
if (!(Sinapi._semPreco || []).length && Sinapi.completarSemPrecoDoAnalitico && typeof Analitico !== "undefined") {
var f = String(Sinapi.uf || "").toUpperCase();
if (Analitico.carregado && (!Analitico.uf || String(Analitico.uf).toUpperCase() === f)) {
Sinapi.completarSemPrecoDoAnalitico(Analitico);
} else if (this._spAnaPedido !== f && this._prepararAnalitico) {
this._spAnaPedido = f;
try {
var g = this._prepararAnalitico(null, null, null);
if (g && g.alts) Analitico.carregarArquivo(g.alts).then(function () {
if (Sinapi.completarSemPrecoDoAnalitico(Analitico) && typeof e === "function") e();
}, function () {});
} catch (h) {}
}
}
return Sinapi.buscarSemPreco(c, { max: 20, tipo: d.tipo || null, desonerado: d.desonerado }).map(function (h) {
return { item: h, fonte: "SINAPI", label: "SINAPI", cor: "sinapi", tipo: h.tipo === "insumo" ? "insumo" : "composicao", semPrecoUF: true };
});
},
escolherItemSinapi: function (c) {
if (this._precoEmTroca()) { UI.toast("Aguarde: o mês de referência está sendo trocado — o preço ainda é o do mês anterior.", "erro"); return; }
var d = String(c).split("|"), e = d[0], f = d[1] || "SINAPI";
var g = (typeof Bases !== "undefined") ? Bases.obter(f, e) : Sinapi.obter(e);
if (!g && f === "SINAPI" && typeof Sinapi !== "undefined" && Sinapi.obterSemPreco) g = Sinapi.obterSemPreco(e);
if (!g) { UI.toast("Item não encontrado.", "erro"); return; }
var h = Orcamento.totais(this.orcAtual).qtdItens;
var i = Auth.limite("limiteItensPorOrcamento");
if (h >= i) { UI.toast("Limite de itens do plano atingido. Faça upgrade.", "erro"); return; }
var j = this;
var k = String((UI.el("bs-q") || {}).value || "");
var l = this._addItemEtapaId, m = this._addItemSubId || "", n = this._addItemApos || "";
UI.fecharModal();
j._qiItem = g; j._qiMemoria = null;
function o(p) {
var q = document.querySelector('input[name="qi-modo"]:checked');
var r = j._lancarItem(g, f, {
qtd: Util.num((UI.el("qi-qtd") || {}).value), cu: Util.num((UI.el("qi-cu") || {}).value),
modo: q ? q.value : "total", memoria: j._qiMemoria,
etapa: l, sub: m, apos: n, vaga: true
});
if (!r.ok) { UI.toast(r.erro, "erro"); return; }
var s = r.novoId;
if (r.vagaPreenchida) { n = ""; p = false; }
var t = j.persistir(); UI.fecharModal(); j.render();
if (!j._gravou(t)) return;
if (p) {
UI.toast("Item adicionado — continue lançando.", "ok");
j.abrirBuscaSinapi(l, k, m, n ? s : "");
} else {
UI.toast("Item adicionado.", "ok");
}
}
UI.modal("Quantidade — " + Util.esc(g.codigo),
'<p>' + Util.esc(g.descricao) + '</p>' +
(function () {
var p = Orcamento.parcelasDe(g);
if (!p.temBreakdown) return "";
var q = function (r, s) {
var t = Orcamento.MODOS_CUSTO[r];
return '<label style="display:block;cursor:pointer;padding:2px 0;font-size:12.5px" title="' + Util.esc(t.ajuda) + '">' +
'<input type="radio" name="qi-modo" value="' + r + '"' + (r === "total" ? " checked" : "") + '> ' +
Util.esc(t.rotulo) + ' <b>' + Util.fmtMoeda(s) + '</b>/' + Util.esc(Util.unidadeExibir(g.unidade)) + '</label>';
};
return '<div class="field"><label>O que entra deste serviço</label>' +
q("total", p.total) + q("mo", p.mo) + q("matEq", p.matEq) +
'<span class="muted" style="font-size:11px">O item guarda as três parcelas — dá para trocar depois sem refazer nada.</span></div>';
})() +
'<div class="field"><label>Como você chegou nessa quantidade? <span class="muted" style="font-weight:400">(opcional)</span></label>' +
'<div class="flex" style="gap:6px">' +
'<input id="qi-desc" style="flex:1" placeholder="Ex.: alvenaria de 100 m por 2,20 de altura" autocomplete="off">' +
'<button type="button" class="btn sm primary" data-acao="qi-calcular">Calcular</button></div>' +
'<div id="qi-memo" class="muted" style="font-size:11.5px;margin-top:4px"></div></div>' +
(g.semPrecoUF ? '<div class="alerta erro" style="margin:6px 0;padding:8px 10px;border-radius:6px;background:rgba(180,35,24,.10);border:1px solid rgba(180,35,24,.45);font-size:12.5px">' +
(typeof Icones !== 'undefined' ? Icones.get('alerta', 15) : '') + ' <b>Item sem preço nesta UF.</b> A CAIXA não publica custo deste item para ' + Util.esc(Sinapi.uf || "o estado da base") +
'. Informe o custo unitário abaixo' + (Orcamento.garantirConfig(j.orcAtual).permitirZerado ? ' — se lançar com R$ 0,00, ele entra como item zerado e o orçamento avisa antes de apresentar.' : ' ou libere em Parâmetros → “Permitir insumos com preço zerado”.') + '</div>' : '') +
'<div class="row"><div class="field"><label>Quantidade (' + Util.esc(Util.unidadeExibir(g.unidade)) + ')</label>' +
'<input id="qi-qtd" value="1" autofocus></div>' +
'<div class="field"><label>Custo unitário</label><input id="qi-cu" value="' + Util.fmtNum(g.custoUnitario, 2) + '"></div></div>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "+ Adicionar e lançar outro", classe: "", onClick: function () { o(true); } },
{ texto: "Adicionar item", classe: "success", onClick: function () { o(false); } }
]);
},
_lancarItem: function (c, d, e) {
e = e || {};
var f = this.orcAtual;
if (!f || !c) return { ok: false, erro: "Nenhum orçamento aberto." };
if (this._precoEmTroca()) return { ok: false, erro: "Aguarde: o mês de referência está sendo trocado — o preço ainda é o do mês anterior." };
var g = e.etapa, h = e.sub || "", i = e.apos || "";
var j = Orcamento._etapa(f, g);
if (!j) return { ok: false, erro: "A etapa de destino não existe mais. Feche a busca e abra de novo na linha certa." };
if (Orcamento.totais(f).qtdItens >= Auth.limite("limiteItensPorOrcamento")) return { ok: false, erro: "Limite de itens do plano atingido. Faça upgrade." };
var k = Util.num(e.qtd), l = Util.num(e.cu);
var m = Orcamento.garantirConfig(f);
if (l <= 0 && !m.permitirZerado) {
return { ok: false, zerado: true, erro: "Este item está com preço zerado. Informe o custo unitário ou libere em Parâmetros → “Permitir insumos com preço zerado”." };
}
var n = Util.clone(c); n.custoUnitario = l; n.baseFonte = d;
if (l > 0) delete n.semPrecoUF;
if (e.memoria) n.memoriaCalculo = e.memoria;
var o = e.modo || "total";
if (o !== "total") {
var p = Orcamento.aplicarModoCusto(n, o);
if (!p.ok) return { ok: false, erro: p.erro };
}
var q = {};
Util.arr(j.itens).forEach(function (u) { q[u.id] = 1; });
Orcamento.addItem(f, g, n, k, h);
var r = "";
Util.arr(j.itens).forEach(function (u) { if (!q[u.id]) r = u.id; });
var s = false;
if (e.vaga) {
var t = this._vagaAlvo; this._vagaAlvo = null;
if (t && t.etapa === g && r) {
Orcamento.preencherVaga(f, g, t.item, r);
r = ""; i = ""; s = true;
}
}
if (i && r) Orcamento.inserirApos(f, g, r, i);
if (this.expandirEtapa) this.expandirEtapa(g, h);
return { ok: true, novoId: r, vagaPreenchida: s };
},
_lancRapChips: function (c) {
if (typeof LancRapido === "undefined" || typeof Bases === "undefined") return [];
var d = null; try { d = c && Orcamento.garantirConfig(c); } catch (g) {}
var e = LancRapido.chips(Bases.lista(), d && d.basesExcluidas), f = {};
this._mesesBases(c).forEach(function (g) { f[g.fonte] = g; });
e.forEach(function (g) { if (g.fonte && f[g.fonte]) g.meses = f[g.fonte]; });
return e;
},
_mesesBases: function (c) {
if (typeof LancRapido === "undefined" || typeof Bases === "undefined") return [];
var d = null; try { d = c && Orcamento.garantirConfig(c); } catch (h) {}
var e = this, f = this._licCtxBases ? this._licCtxBases().fatos : {};
var g = Bases.lista();
f = { instaladas: g, servidor: f.servidor, disco: f.disco, espelho: f.espelho, historico: f.historico };
return LancRapido.mesesDasBases(g, {
excluidas: d && d.basesExcluidas, compsPorUf: e._compsPorUf || {},
temHistorico: function (h) { return typeof BasesCat !== "undefined" && BasesCat.temHistorico && BasesCat.temHistorico(h); },
conhecidas: function (h, i, j) { return (typeof BasesCat !== "undefined" && BasesCat.competenciasConhecidas) ? BasesCat.competenciasConhecidas(h, i, f, j) : []; }
});
},
_mesesFatos: function (c) {
var d = [];
if (!this._compsPorUf && this._carregarEstados) d.push(this._carregarEstados().catch(function () {}));
if (!this._basesHistorico && this._carregarHistoricoBases) d.push(this._carregarHistoricoBases().catch(function () {}));
if (typeof Atualizacao !== "undefined" && Atualizacao.statusServidor && !Atualizacao._ultimoStatus) d.push(Atualizacao.statusServidor().catch(function () {}));
if (!d.length) return;
Promise.all(d).then(function () { if (c) c(); });
},
_precoEmTroca: function () {
if (this._trocandoMes) return true;
if ((this._mesHistPend || 0) > 0) return true;
return !!(this._sinapiTrocaReq && (Date.now() - (this._sinapiTrocaDesde || 0)) < 120000);
},
_trocarMesBase: function (c, d, e) {
var f = this, g = String(c || "").toUpperCase(), h = LancRapido.iso(d);
var i = this._mesesBases(this.orcAtual).filter(function (n) { return n.fonte === g; })[0];
var j = function (n, o) { if (o) UI.toast(o, n ? "ok" : "erro", n ? 9000 : 12000); if (e) e(n); };
if (!i || !h || i.opcoes.indexOf(h) < 0) return j(false, "Este mês não está disponível para " + g + ".");
if (h === i.atual) return j(true, "");
var k = i.rotulo + (i.uf ? " " + i.uf : "") + " " + LancRapido.fmtMes(h);
var l = " Os itens que já estão no orçamento continuam com o preço de quando entraram — para levar todos para este mês, use “Atualizar preços para outra base”.";
if (i.acao === "sinapi") {
this.trocarBaseSinapi(i.uf || Sinapi.uf, h, function (n) {
j(n, n ? "Itens novos vêm da " + k + "." + l : "Não consegui carregar a " + k + ". A base continua em " + LancRapido.fmtMes(i.atual) + ".");
});
return;
}
if (i.acao === "historico") {
if (this._podeBases && !this._podeBases()) { if (this._recusaBases) this._recusaBases("Trocar o mês de referência da base"); return j(false, ""); }
f._mesHistPend = (f._mesHistPend || 0) + 1;
var m = j;
j = function (n, o) { f._mesHistPend = Math.max(0, (f._mesHistPend || 0) - 1); m(n, o); };
UI.toast("Procurando " + k + " no disco, no servidor e no espelho…", "ok");
Bases.instalarCompetencia(i.catId, { uf: i.uf, competencia: h, regime: i.regime }, { pesoMb: 3 }).then(function (n) {
if (n && n.persistido === false) return j(false, "A " + k + " foi baixada mas não pôde ser gravada neste aparelho (" + (n.gravErro || "armazenamento") + "). Ela vale só até fechar o programa.");
j(true, k + " instalada — itens novos vêm dela. O mês fica fixado: a atualização automática não o troca." + l);
}).catch(function () {
j(false, "Não encontrei a " + k + " no disco, no servidor nem no espelho. A base continua em " + LancRapido.fmtMes(i.atual) + ".");
});
return;
}
j(false, "Esta base só tem o mês instalado.");
},
_lancRapAbrir: function (c) {
if (typeof LancRapido === "undefined" || !this.orcAtual) return;
var d = String(c || "").split("|");
var e = LancRapido.novo(d[0], d[1], d[2], d[3], this._lancRap ? this._lancRap.fonte : "");
if (!e) return;
e.orc = this.orcAtual.id;
this._lancRap = e; this._lancRapRes = []; this._lancRapAtivo = -1;
if (this.expandirEtapa) this.expandirEtapa(e.etapa, e.sub);
this._lancRapLigar();
this.render(); this._lancRapFoco(true);
var f = this;
this._mesesFatos(function () { f._lancRapChegou(); });
},
_lancRapFechar: function () {
if (!this._lancRap) return;
this._lancRap = null; this._lancRapRes = []; this._lancRapAtivo = -1;
this.render();
},
_lancRapFoco: function (c) {
var d = document.getElementById("lr-q");
if (!d) return;
try { d.focus({ preventScroll: true }); } catch (e) { d.focus(); }
if (this._lancRap && String(this._lancRap.termo || "").trim().length >= 2) this._lancRapBuscar();
else if (c) this._lancRapAjustar();
},
_lancRapChegou: function () {
if (!this._lancRap) return;
var c = document.activeElement, d = !!(c && c.id === "lr-qtd");
if (c && c !== document.body && !(c.closest && c.closest(".lr-caixa"))) { this.renderFundo(); return; }
this.render(); this._lancRapFoco(false);
if (d) { var e = document.getElementById("lr-qtd"); if (e) { e.focus(); try { e.setSelectionRange(e.value.length, e.value.length); } catch (f) {} } }
},
_lancRapAjustar: function () {
var c = document.querySelector(".lr-caixa"), d = document.getElementById("lr-res");
if (!c || !d) return;
var e = c.closest ? c.closest(".pl-tabela") : null;
if (e) {
if (e.scrollWidth > e.clientWidth + 1) c.style.width = e.clientWidth + "px";
var f = e.querySelector("thead"), g = e.querySelector("tfoot");
var h = f ? f.offsetHeight : 0, i = g ? g.offsetHeight : 0;
var j = e.scrollHeight > e.clientHeight + 1 && e.clientHeight > 0;
var k = document.getElementById("main");
if (j && typeof PlFixa !== "undefined" && PlFixa._ajustar && k && e.clientHeight < (window.innerHeight || 0) * 0.6) {
try { PlFixa._ajustar(k, e, 1e9); } catch (r) {}
}
if (j) {
var l = e.clientHeight - h - i - (c.offsetHeight - d.offsetHeight) - 8;
d.style.maxHeight = Math.max(150, Math.min(320, l)) + "px";
}
var m = e.getBoundingClientRect(), n = c.getBoundingClientRect();
var o = n.bottom - (m.bottom - i - 4), p = (m.top + h + 4) - n.top;
if (o > 0) e.scrollTop += Math.min(o, Math.max(0, -p));
else if (p > 0) e.scrollTop -= p;
}
var q = c.getBoundingClientRect();
if (q.top < 0 || q.bottom > (window.innerHeight || 0)) try { c.scrollIntoView({ block: "nearest" }); } catch (r) {}
},
_lancRapBuscar: function () {
var c = this._lancRap, d = document.getElementById("lr-res");
if (!c || !d || typeof Bases === "undefined") return;
var e = String(c.termo || "").trim();
this._lancRapTermoBuscado = String(c.termo || "");
if (e.length < 2) { this._lancRapRes = []; this._lancRapAtivo = -1; d.innerHTML = LancRapido.resultadosHtml([], -1, e); return; }
var f = null; try { f = Orcamento.garantirConfig(this.orcAtual); } catch (m) {}
var g = f && f.basesExcluidas, h = LancRapido.chips(Bases.lista(), g);
var i = LancRapido.filtro(c, h, g), j = this;
var k = this._buscaSemPrecoSinapi(e, i, function () { if (j._lancRap === c) j._lancRapBuscar(); });
var l = LancRapido.normalizar(Bases.buscar(e, i).concat(k), LancRapido.MAX);
this._lancRapRes = l; this._lancRapAtivo = l.length ? 0 : -1;
d.innerHTML = LancRapido.resultadosHtml(l, this._lancRapAtivo, e);
this._lancRapAjustar();
},
_lancRapMarcar: function (c) {
this._lancRapAtivo = c;
Array.prototype.forEach.call(document.querySelectorAll("#lr-res .lr-item"), function (d) {
var e = Number(d.getAttribute("data-i")) === c;
d.classList.toggle("on", e); d.setAttribute("aria-selected", e ? "true" : "false");
if (e && d.scrollIntoView) try { d.scrollIntoView({ block: "nearest" }); } catch (f) {}
});
},
_lancRapEscolher: function (c) {
var d = this._lancRap; if (!d || !c) return;
if (this._precoEmTroca()) { UI.toast("Aguarde: o mês de referência está sendo trocado — o preço ainda é o do mês anterior.", "erro"); return; }
var e = String(c).split("|"), f = e[0], g = e[1] || "SINAPI";
var h = (typeof Bases !== "undefined") ? Bases.obter(g, f) : null;
if (!h && g === "SINAPI" && typeof Sinapi !== "undefined" && Sinapi.obterSemPreco) h = Sinapi.obterSemPreco(f);
if (!h) { UI.toast("Item não encontrado na base " + g + ".", "erro"); return; }
var i = document.getElementById("lr-qtd");
var j = Util.num(i ? i.value : d.qtd);
var k = Orcamento.garantirConfig(this.orcAtual);
if (!(Util.num(h.custoUnitario) > 0) && !k.permitirZerado) {
this._addItemEtapaId = d.etapa; this._addItemSubId = d.sub; this._addItemApos = d.apos; this._vagaAlvo = null;
this._lancRap = null; this.render();
this.escolherItemSinapi(c);
var l = UI.el("qi-qtd"); if (l && j > 0) l.value = Util.fmtNum(j, 2);
UI.toast("Este item não tem preço nesta base: informe o custo unitário para lançar.", "erro");
return;
}
var m = this._lancarItem(h, g, { qtd: j, cu: Util.num(h.custoUnitario), modo: "total", etapa: d.etapa, sub: d.sub, apos: d.apos });
if (!m.ok) { UI.toast(m.erro, "erro"); return; }
if (m.novoId) d.apos = m.novoId;
d.termo = ""; d.qtd = "";
var n = this.persistir(); this.render();
if (!this._gravou(n)) return;
UI.toast(h.codigo + " lançado" + (j > 0 ? "" : " — falta a quantidade (fica pendente e não soma até preencher)") + ".", "ok");
this._lancRapFoco(true);
},
_lancRapLigar: function () {
if (this._lancRapLigado || typeof document === "undefined") return;
this._lancRapLigado = true;
var c = this, d = null;
document.addEventListener("input", function (e) {
var f = e.target; if (!c._lancRap || !f) return;
if (f.id === "lr-qtd") { c._lancRap.qtd = f.value; return; }
if (f.id !== "lr-q") return;
c._lancRap.termo = f.value;
var g = document.getElementById("lr-res");
if (g && String(f.value).trim().length >= 2 && !c._lancRapRes.length) g.innerHTML = LancRapido.dicaHtml(f.value);
clearTimeout(d); d = setTimeout(function () { c._lancRapBuscar(); }, 150);
});
document.addEventListener("change", function (e) {
var f = e.target; if (!c._lancRap || !f || !f.getAttribute || !f.getAttribute("data-lr-mes")) return;
var g = document.getElementById("lr-q"); if (g) c._lancRap.termo = g.value;
f.disabled = true;
c._lancRapRes = []; c._lancRapAtivo = -1;
var h = document.getElementById("lr-res"); if (h) h.innerHTML = '<div class="lr-dica">Trocando o mês de referência…</div>';
c._trocarMesBase(f.getAttribute("data-lr-mes"), f.value, function () {
c._lancRapRes = []; c._lancRapChegou();
});
});
document.addEventListener("keydown", function (e) {
var f = e.target; if (!c._lancRap || !f || (f.id !== "lr-q" && f.id !== "lr-qtd")) return;
var g = (c._lancRapRes || []).length;
if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); c._lancRapFechar(); return; }
if (e.key === "ArrowDown" || e.key === "ArrowUp") {
if (!g) return;
e.preventDefault(); c._lancRapMarcar(LancRapido.mover(c._lancRapAtivo, e.key === "ArrowDown" ? 1 : -1, g)); return;
}
if (e.key === "Enter") {
e.preventDefault(); e.stopPropagation();
clearTimeout(d);
var h = document.getElementById("lr-q");
if (h) c._lancRap.termo = h.value;
if (String(c._lancRap.termo || "") !== String(c._lancRapTermoBuscado || "")) c._lancRapBuscar();
var i = c._lancRapRes[c._lancRapAtivo] || c._lancRapRes[0];
if (i) c._lancRapEscolher(i.pick);
}
}, true);
},
recalcBdiPreview: function () {
var c = {};
["AC", "S", "R", "G", "DF", "L", "I"].forEach(function (f) { c[f] = Util.num((UI.el("bdi-" + f) || {}).value); });
var d = Bdi.calcular(c);
var e = UI.el("bdi-resultado"); if (e) e.textContent = Util.fmtPct(d);
},
salvarBdi: function () {
var c = UI.el("bdi-dif");
if (c && Util.num(c.value) >= 100) { UI.toast("BDI diferenciado inválido: use um percentual abaixo de 100%.", "erro"); return; }
var d = (UI.el("bdi-modelo") || {}).value || "custom";
var e = {};
["AC", "S", "R", "G", "DF", "L", "I"].forEach(function (i) { e[i] = Util.num((UI.el("bdi-" + i) || {}).value); });
Orcamento.aplicarBdi(this.orcAtual, d, e);
var f = UI.el("bdi-dif");
if (f && !(this.orcAtual.bdiDiferenciado && String(f.value).trim() === String(f.getAttribute("data-exibido") || "").trim())) {
Orcamento.definirBdiDiferenciado(this.orcAtual, f.value);
}
var g = this.persistir(); this.render();
if (!this._gravou(g)) return;
UI.toast("BDI aplicado: " + Util.fmtPct(this.orcAtual.bdi.percentual) + (this.orcAtual.bdiDiferenciado ? " · diferenciado " + Util.fmtPct(this.orcAtual.bdiDiferenciado.percentual) : ""), "ok");
try {
var h = Bdi.avisoFaixa && Bdi.avisoFaixa(this.orcAtual.bdi.percentual);
if (h) UI.toast("⚠ " + h, "erro");
} catch (i) {}
},
exportar: function () {
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (!Auth.podeUsar("exportar")) { UI.toast("Exportar é recurso PRO. Faça upgrade.", "erro"); return; }
var c = Orcamento.exportarCSV(this.orcAtual);
Util.baixar((this.orcAtual.numero || "orcamento") + ".csv", c, "text/csv;charset=utf-8");
UI.toast("CSV exportado.", "ok");
},
compararCenarios: function () {
var c = this.orcAtual; if (!c) return;
var d = Orcamento.totais(c).custoDireto;
if (d <= 0) { UI.toast("Adicione itens com custo antes de comparar.", "erro"); return; }
var e = Util.num(c.bdi && c.bdi.percentual) || 0;
var f = [
{ nome: "Agressivo", desc: "Preço menor para ganhar a obra", bdi: Math.max(8, Math.round((e - 7) * 100) / 100), cor: "#2e6f9e" },
{ nome: "Padrão", desc: "Seu BDI atual", bdi: e, cor: "#16a34a", dest: true },
{ nome: "Conservador", desc: "Margem maior, mais segurança", bdi: Math.round((e + 7) * 100) / 100, cor: "#0f2740" }
];
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("graficos", 15) : "") + " Comparar cenários de preço", UI.renderCenarios(d, f), [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }
]);
UI.modalConsulta();
},
aplicarCenario: function (c) {
var d = Util.num(c), e = this.orcAtual; if (!e) return;
e.bdi = e.bdi || {};
var f = (e.bdi.params && typeof e.bdi.params === "object") ? Util.clone(e.bdi.params) : Bdi.paramsDoModelo("padrao");
var g = Util.num(f.AC) / 100, h = Util.num(f.S) / 100, i = Util.num(f.R) / 100,
j = Util.num(f.G) / 100, k = Util.num(f.DF) / 100, l = Util.num(f.I) / 100;
if (l >= 1) l = 0.9999;
var m = (1 + g + h + i + j) * (1 + k);
var n = m > 0 ? ((1 + d / 100) * (1 - l)) / m : 1;
var o = (n - 1) * 100;
if (!isFinite(o)) o = Util.num(f.L);
f.L = Math.round(o * 10000) / 10000;
Orcamento.aplicarBdi(e, "custom", f);
var p = this.persistir(); UI.fecharModal(); this.render();
if (this._gravou(p)) UI.toast("Cenário aplicado — BDI " + Util.fmtNum(e.bdi.percentual, 2) + "%.", "ok");
},
exportarExcel: function (c) {
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (!Auth.podeUsar("exportar")) { UI.toast("Exportar é recurso PRO. Faça upgrade.", "erro"); return; }
if (Orcamento.totais(this.orcAtual).qtdItens < 1) { UI.toast("Adicione itens antes de exportar.", "erro"); return; }
var d = this.orcAtual;
this._analiticoDoOrc(d, function () { UI.toast("Gerando Excel (com aba de Insumos)…", "ok"); if (c && c.secoes) ExcelOrc.gerar(d, { secoes: c.secoes }); else ExcelOrc.gerar(d); });
},
_analiticoDoOrc: function (c, d, e) {
var f = this;
var g = (typeof Analitico !== "undefined") ? Analitico : null;
var h = String(f._baseUf || (typeof Sinapi !== "undefined" ? Sinapi.uf : "") || "").toUpperCase();
var i = String((c && c.uf) || h || "").toUpperCase();
var j = f._normComp((c && c.competenciaSinapi) || (i === h && typeof Sinapi !== "undefined" ? Sinapi.competencia : ""));
var k = e === true || e === false;
var l = k ? f._prepararAnalitico(i, j, e) : f._prepararAnalitico(i, j);
if (!g || !i || (!l.local && !l.live)) { d(); return; }
var m = String(g.uf || "").toUpperCase(), n = f._normComp(g.competencia);
var o = i + "|" + j;
var p = g.carregado && m === i && (!k || g.desonerado === e);
var q = !j || !n || n === j;
if (p && (q || f._anaTentouComp === o)) { d(); return; }
f._anaTentouComp = o;
if (g.reset && (g.carregado || g.carregando)) g.reset();
UI.toast("Carregando insumos de " + i + (j ? " · " + (typeof BasesCat !== "undefined" && BasesCat.fmtVersao ? BasesCat.fmtVersao(j) : j) : "") + "…", "ok");
g.carregarArquivo(l.alts).then(d).catch(function () { d(); });
},
reimportarExcel: function () {
var c = this, d = this.orcAtual; if (!d) return;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (!Auth.podeUsar("exportar")) { UI.toast("Reimportar Excel é recurso PRO. Faça upgrade.", "erro"); return; }
var e = document.createElement("input");
e.type = "file"; e.accept = ".xlsx";
e.onchange = function () {
var f = e.files && e.files[0]; if (!f) return;
ExcelOrc.ensureExcelJS(function () {
UI.loading("Lendo o Excel…");
f.arrayBuffer().then(function (g) {
var h = new window.ExcelJS.Workbook();
return h.xlsx.load(g).then(function () { return h; });
}).then(function (g) {
UI.loadingFim();
var h = Roundtrip.lerMeta(g);
if (h.erro === "sem-meta") { UI.toast("Este arquivo não é um Excel do OrçaPRO — ou foi gerado por versão antiga, sem suporte à reimportação (reexporte e tente de novo).", "erro"); return; }
if (h.erro) { UI.toast("Não consegui ler os dados de reimportação: " + (h.detalhe || h.erro), "erro"); return; }
var i = Roundtrip.validar(h.cab, d);
if (i.erro === "schema-novo") { UI.toast("Este Excel foi gerado por uma versão mais NOVA do OrçaPRO — atualize o app (🔄) para reimportar.", "erro"); return; }
if (i.erro === "outro-orcamento") { UI.toast("Este Excel é do orçamento " + (i.numero || "diferente") + " — abra o orçamento correspondente e reimporte lá.", "erro"); return; }
var j = Roundtrip.extrairEdicoes(g, h.orc);
if (j.erro) { UI.toast("Reimportação bloqueada: " + (j.detalhe || j.erro), "erro"); return; }
var k = Roundtrip.diff(d, j);
var l = k.recusadas || [];
if (!k.length) {
if (l.length) {
UI.toast("⚠ " + Roundtrip.textoRecusadas(l), "erro", 12000);
} else {
UI.toast("Nenhuma diferença entre o Excel e o orçamento — nada a importar.", "ok");
}
return;
}
c._modalRoundtrip(k);
}).catch(function (g) { UI.loadingFim(); UI.toast("Falha ao ler o arquivo: " + g.message, "erro"); });
});
};
e.click();
},
_modalRoundtrip: function (c) {
var d = this;
var e = { quantidade: "Qtd", custoUnitario: "Custo unit." };
var f = '<p class="muted" style="font-size:13px">O Excel tem <b>' + c.length + '</b> mudança(s) em relação ao orçamento aberto. Desmarque o que NÃO quiser aplicar:</p>'
+ '<table class="tbl" style="font-size:12.5px"><thead><tr><th></th><th>Item</th><th>Campo</th><th class="num">No app</th><th class="num">No Excel</th></tr></thead><tbody>'
+ c.map(function (g, h) {
return '<tr><td><input type="checkbox" data-rt="' + h + '" checked></td>'
+ '<td>' + (g.codigo ? "<b>" + Util.esc(g.codigo) + "</b> " : "") + Util.esc(String(g.descricao).slice(0, 45)) + '</td>'
+ '<td>' + e[g.campo] + '</td>'
+ '<td class="num">' + Util.fmtNum(g.de, 2) + '</td>'
+ '<td class="num"><b>' + Util.fmtNum(g.para, 2) + '</b></td></tr>';
}).join("") + '</tbody></table>' +
((c.recusadas && c.recusadas.length)
? '<p style="font-size:12.5px;margin:10px 0 0;color:#b45309"><b>Não entram:</b> ' + Util.esc(Roundtrip.textoRecusadas(c.recusadas)) + '</p>' : '');
UI.modal("Reimportar Excel — revisar mudanças", f, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "" + (typeof Icones !== "undefined" ? Icones.get("check", 15) : "") + " Aplicar selecionadas", classe: "primary", onClick: function () {
var g = [];
Array.prototype.forEach.call(document.querySelectorAll("[data-rt]"), function (j) {
if (j.checked) g.push(c[+j.getAttribute("data-rt")]);
});
UI.fecharModal();
if (!g.length) { UI.toast("Nada selecionado — nada aplicado.", "ok"); return; }
var h = Roundtrip.aplicar(d.orcAtual, g);
var i = d.persistir(); d.render();
if (d._gravou(i)) UI.toast("✅ " + h + " mudança(s) do Excel aplicadas ao orçamento.", "ok");
} }
]);
},
verInsumos: function (c, d, e, f) {
var g = this;
var h = null, i = null;
if (f === "push" || f === "pop") { h = g._anUfOrc || null; i = g._anCompOrc || null; }
else if (d && this.orcAtual) {
try { h = (typeof LicitacaoDocs !== "undefined" && LicitacaoDocs.ufDoOrcamento) ? (LicitacaoDocs.ufDoOrcamento(this.orcAtual).uf || null) : (String(this.orcAtual.uf || "").toUpperCase() || null); } catch (D) { h = null; }
i = h ? (this._normComp(this.orcAtual.competenciaSinapi || "") || null) : null;
}
if (f !== "push" && f !== "pop") { g._anUfOrc = h; g._anCompOrc = i; }
var j = h || g._baseUf || Sinapi.uf || null;
if (f === "push" && g._anAtual) { (g._anPilha = g._anPilha || []).push(g._anAtual); }
else if (f !== "pop") { g._anPilha = []; }
g._anAtual = { codigo: String(c), refItem: d, fonteBase: e };
UI._ajusteCtx = null;
if (d && this.orcAtual) {
var k = String(d).split("|");
var l = (this.orcAtual.etapas || []).filter(function (D) { return D.id === k[0]; })[0];
var m = l && (l.itens || []).filter(function (D) { return D.id === k[1]; })[0];
if (m && String(m.codigo) === String(c)) {
UI._ajusteCtx = { etapaId: k[0], itemId: k[1], item: m, codigo: String(c) };
}
}
if (!c || !String(c).trim()) {
UI.modal("ℹ️ Sem composição detalhada", '<p>Este item foi <b>lançado manualmente</b> (sem código SINAPI), então não há composição de insumos para detalhar. O valor usado é o que você digitou.</p>', [{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
var n = String(e || "").toUpperCase();
if (!n && UI._ajusteCtx && UI._ajusteCtx.item) {
var o = UI._ajusteCtx.item;
n = String(o.baseFonte || (Orcamento.ehSinapi(o.origem) ? "" : (o.origem || ""))).toUpperCase();
}
if (n && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(n)) {
UI._ajusteCtx = null;
return this._verInsumosBase(n, String(c));
}
var p = (typeof Bases !== "undefined") ? Bases.obter("PROPRIA", String(c)) : null;
var q = (typeof Sinapi !== "undefined" && Sinapi.obter) ? !!Sinapi.obter(String(c)) : false;
if (p && p.insumos && p.insumos.length && !q) {
var r = (typeof ComposicaoPropria !== "undefined" && ComposicaoPropria.catDe)
? ComposicaoPropria.catDe
: function (D) { return String(D || "MAT").toUpperCase(); };
var s = {
codigo: p.codigo, descricao: p.descricao, unidade: p.unidade,
grupo: p.grupo || "Composição própria", custoUnitario: Util.num(p.custoUnitario),
custoMO: Util.num(p.custoMO), custoMAT: Util.num(p.custoMAT), custoEQ: Util.num(p.custoEQ),
gestao: p.gestao || "",
insumos: p.insumos.map(function (D) {
return { tipo: "INSUMO", codigo: D.codigo, descricao: D.descricao, unidade: D.unidade,
coeficiente: Util.num(D.coeficiente), custoUnitario: Util.num(D.custoUnitario),
custoTotal: Util.num(D.coeficiente) * Util.num(D.custoUnitario), categoria: r(D.categoria) };
})
};
var t = UI.modal("Analítico do item — composição própria " + String(c), UI.renderInsumos(s, j), [
{ texto: "" + (typeof Icones !== "undefined" ? Icones.get("editar", 15) : "") + " Editar composição", classe: "ghost", onClick: function () { UI.fecharModal(); g.editarComposicao(String(c)); } },
{ texto: "" + (typeof Icones !== "undefined" ? Icones.get("copiar", 15) : "") + " Duplicar", classe: "ghost", onClick: function () { UI.fecharModal(); g.duplicarComposicao(String(c)); } },
{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }
]);
UI.modalAnalitico(t);
return;
}
var u = UI._ajusteCtx && UI._ajusteCtx.item;
if (u && !Orcamento.ehSinapi(u.baseFonte || u.origem) && Array.isArray(u.insumos) && u.insumos.length) {
var v = this._composicaoDoOrgao(u);
v.obs = "Composição publicada pelo órgão no analítico do edital" + (u.composicaoOrgao && u.composicaoOrgao.pagina ? " (p. " + u.composicaoOrgao.pagina + ")" : "") +
", trazida pelo CertamePRO junto com o item. É ela que sai nas composições da proposta.";
UI._ajusteCtx = null;
var w = UI.modal("Analítico do item — composição do órgão " + String(c), UI.renderInsumos(v, j, { fonte: "ORGAO", rotulo: "do órgão (analítico do edital)", avisos: [] }), [
{ texto: "Criar minha versão", classe: "ghost", onClick: function () { UI.fecharModal(); g.criarVersaoPropria(String(c), "ORGAO", v); } },
{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }
]);
UI.modalAnalitico(w);
return;
}
var x = null;
try {
var y = UI._ajusteCtx && UI._ajusteCtx.item;
if (y && typeof y.desonerado === "boolean") x = y.desonerado;
else if (g.orcAtual && typeof Orcamento !== "undefined" && Orcamento.regimeDosItens) {
var z = Orcamento.regimeDosItens(g.orcAtual);
if (z === true || z === false) x = z;
}
} catch (D) {}
function A(D) { return D ? "desonerado" : "não desonerado"; }
function B() {
var D = Analitico.obter(c);
if (!D && /^C\d{5,6}$/i.test(String(c))) D = Analitico.obter(String(c).slice(1));
if (D && x !== null && Analitico.desonerado !== null && Analitico.desonerado !== x) {
UI.modal("Detalhamento de outro regime", '<p style="margin:0 0 8px">Este item é <b>' + A(x) +
'</b>, e o detalhamento carregado para ' + Util.esc(String(j || "esta UF")) + ' é <b>' + A(Analitico.desonerado) + '</b>.</p>' +
'<p style="margin:0 0 8px">Não vou abrir a composição com os encargos do outro regime: os preços de mão de obra mudam, e o total dos insumos não fecharia com o valor da sua planilha.</p>' +
'<p class="muted" style="font-size:12.5px;margin:0">O <b>preço do item continua correto</b> — é só o desdobramento em insumos que não está disponível neste regime.</p>',
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
if (!D && x === true && !Analitico.carregado) {
UI.modal("Detalhamento desonerado indisponível", '<p style="margin:0 0 8px">Este orçamento está no regime <b>desonerado</b>, e o detalhamento (composição &rarr; insumos) desse regime ainda não foi publicado para ' + Util.esc(String(j || "esta UF")) + '.</p>' +
'<p class="muted" style="font-size:12.5px;margin:0">O preço do item vem da base desonerada e está correto. Abrir o detalhamento do regime não desonerado mostraria encargos diferentes dos que estão na sua planilha, então ele não é oferecido aqui.</p>',
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
if (!D) {
UI.modal("ℹ️ Sem composição detalhada", '<p style="margin:0 0 8px">O item <b>' + Util.esc(String(c)) + '</b> não tem composição de insumos para abrir. Isso acontece quando:</p>' +
'<ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.7">' +
'<li>é um <b>insumo</b> (material/mão de obra/equipamento) — não é uma composição, então não se desdobra;</li>' +
'<li>foi <b>lançado manualmente</b> ou por preço próprio (sem código SINAPI);</li>' +
'<li>o código não está na base <b>analítica</b>' + (j ? ' de ' + Util.esc(j) : '') + ' (existe no preço, mas sem o detalhamento).</li></ul>' +
'<p class="muted" style="font-size:12.5px;margin:10px 0 0">O orçamento usa o <b>preço correto</b> da base — só o desmembramento em insumos é que não está disponível para este item.</p>',
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
var E = UI.modal("Analítico do item — composição " + c, UI.renderInsumos(D, j, { trilha: (g._anPilha || []).map(function (F) { return F.codigo; }) }), [
{ texto: "Criar minha versão", classe: "ghost", onClick: function () { g.criarVersaoPropria(String(c)); } },
{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }
]);
UI.modalAnalitico(E);
}
var C = g._prepararAnalitico(h, i, x);
if (Analitico.carregado && (!j || !Analitico.uf || Analitico.uf === j)) { B(); return; }
if (!C.local && !C.live) {
UI.toast("Sem UF ativa para o detalhamento. Escolha um estado em " + (typeof Icones !== "undefined" ? Icones.get("tabela", 15) : "") + " Tabelas.", "erro");
return;
}
if (Analitico.reset && Analitico.uf && j && Analitico.uf !== j) Analitico.reset();
if (g._insumosCarregando === c) return;
g._insumosCarregando = c;
UI.loading("Carregando a base analítica de " + (j || "") + " (só na 1ª vez)…");
Analitico.carregarArquivo(C.alts).then(function () { g._insumosCarregando = null; UI.loadingFim(); B(); }).catch(function (D) {
g._insumosCarregando = null; UI.loadingFim();
if (D && D.message === "cancelado") return;
UI.toast("Não foi possível carregar o detalhamento agora" + (j ? " de " + j : "") + ". Verifique a internet e tente de novo — o orçamento usa os preços corretos normalmente.", "erro");
});
},
_verInsumosBase: function (c, d) {
var e = this;
var f = (Bases.META && Bases.META[c] && Bases.META[c].label) || c;
var g = AnaliticoBases.baseInstalada(c);
function h(n, o, p) {
UI.modal(n, o + (p ? '' : '<p class="muted" style="font-size:12.5px;margin:10px 0 0">O <b>preço do item continua correto</b> — vem da base ' +
Util.esc(f) + ' instalada. Só o desdobramento em insumos é que não está disponível.</p>'),
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
}
function i() {
var n = AnaliticoBases.meta(c);
if (AnaliticoBases.regimeDiverge(n, g)) {
h("Detalhamento de outro regime", '<p style="margin:0 0 8px">A base ' + Util.esc(f) + ' instalada é <b>' +
(g.desonerado ? "desonerada" : "não desonerada") + '</b> e o detalhamento disponível é do outro regime. Não vou abrir a composição com encargos diferentes dos da sua planilha.</p>');
return;
}
var o = AnaliticoBases.obter(c, d);
if (!o) {
h("ℹ️ Sem composição detalhada", '<p style="margin:0 0 8px">O item <b>' + Util.esc(d) + '</b> não tem detalhamento no analítico da base <b>' +
Util.esc(f) + '</b>. Acontece quando ele é um <b>insumo</b> (não se desdobra) ou quando o órgão não publicou a composição dele.</p>');
return;
}
var p = [];
var q = AnaliticoBases.conferirCompetencia(n, g);
if (!q.mesmo) {
p.push('<div class="an-aviso" role="note"><span class="an-aviso-ic">' + (typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") +
'</span><div>Detalhamento de <b>' + Util.esc(q.mesAnalitico) + '</b>; a base ' + Util.esc(f) + ' que precifica o orçamento é de <b>' + Util.esc(q.mesBase) +
'</b>. Os coeficientes valem; os preços dos insumos são do mês do detalhamento.</div></div>');
}
if (n && n.regiao) {
var r = (AnaliticoBases.contextoSetop() || {}).origem;
p.push('<p class="an-nota">SICOR-MG: região <b>' + Util.esc(AnaliticoBases.descSetop(n.regiao, n.mes, n.desonerado)) + '</b>' +
(r === "preco" ? ' (região achada pelos preços do orçamento)' : (r === "municipio" ? ' (região do município da obra)' : '')) + '. Coeficientes e preços são desta combinação.</p>');
}
if (n && n.compDiverge) {
p.push('<p class="an-nota">O preço das composições da base ' + Util.esc(f) + ' instalada vem da tabela de <b>' +
Util.esc(n.rotuloComp) + '</b> (o rótulo da base diz ' + Util.esc(n.mes) + '), e este detalhamento é dessa mesma tabela.</p>');
}
var s = UI.modal("Analítico do item — " + f + " " + d,
UI.renderInsumos(o, (n && n.uf) || "", { fonte: c, rotulo: f, competencia: n && n.rotuloComp, uf: n && n.uf, avisos: p, trilha: (e._anPilha || []).map(function (t) { return t.codigo; }) }), [
{ texto: "Criar minha versão", classe: "ghost", onClick: function () { e.criarVersaoPropria(String(d), c); } },
{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }
]);
UI.modalAnalitico(s);
}
if (c === "SETOP" && e._setopPedido(e.orcAtual)) {
g = null;
UI.loading("Carregando o detalhamento do SICOR-MG (só na 1ª vez)…");
e._setopPreparar(e.orcAtual).then(function () { return AnaliticoBases.carregar("SETOP"); }).then(function () {
UI.loadingFim(); i();
}).catch(function (n) {
UI.loadingFim();
h("Detalhamento " + f + " indisponível", '<p style="margin:0 0 8px">' + Util.esc(String((n && n.message) || n)) + '</p>' +
'<p style="margin:0 0 8px">O preço do item na planilha não muda. Se precisa desta composição, crie a sua versão em <b>Minhas composições</b>.</p>', true);
});
return;
}
var j = AnaliticoBases.semPublicacao(c);
if (j) {
h("Detalhamento " + f + " não publicado pelo órgão", '<p style="margin:0 0 8px">' + Util.esc(j) + '</p>' +
'<p style="margin:0 0 8px">Se você precisa abrir esta composição, crie a sua versão em <b>Minhas composições</b> com os coeficientes do caderno do órgão.</p>');
return;
}
var k = (typeof Licitacao !== "undefined" && Licitacao.basesExigidas && e.orcAtual)
? (Licitacao.basesExigidas(e.orcAtual) || []).filter(function (n) { return n && String(n.catId || n.fonte).toUpperCase() === c; })[0] : null;
var l = String((g && g.uf) || "").toUpperCase();
if (k && k.uf && typeof BaseExigida !== "undefined" && BaseExigida.instaladorPadrao && (!g || (l && l !== "BR" && l !== String(k.uf).toUpperCase()))) {
var m = (typeof Licitacao !== "undefined" && Licitacao.fmtBase) ? Licitacao.fmtBase(k) : (c + " " + k.uf);
UI.modal("Instalar " + m + "?", '<p style="margin:0 0 8px">O edital usa a <b>' + Util.esc(m) + '</b> e ' +
(g ? 'a base ' + Util.esc(f) + ' instalada é de <b>' + Util.esc(l) + '</b>' : 'ela ainda não está instalada neste aparelho') +
'. Para abrir a composição <b>' + Util.esc(d) + '</b> com os preços certos, instalo a base do edital e abro o detalhamento.</p>' +
'<p class="muted" style="font-size:12.5px;margin:0">O preço do item na planilha não muda: ele veio da planilha do órgão.</p>',
[{ texto: "Cancelar", onClick: function () { UI.fecharModal(); } },
{ texto: "Instalar e abrir", classe: "primary", onClick: function () {
UI.fecharModal();
if (e._podeBases && !e._podeBases()) { if (e._recusaBases) e._recusaBases("Instalar uma tabela de preço"); return; }
var n = {}, o; for (o in k) n[o] = k[o];
UI.loading("Instalando " + m + "…");
BaseExigida.instaladorPadrao({ exata: true })(n).then(function () {
UI.loadingFim();
var p = AnaliticoBases.baseInstalada(c);
if (!p || String(p.uf || "").toUpperCase() !== String(k.uf).toUpperCase()) {
h("Detalhamento " + f + " indisponível", '<p style="margin:0 0 8px">Não consegui deixar a base <b>' + Util.esc(m) + '</b> instalada.</p>');
return;
}
e._verInsumosBase(c, d);
}, function (p) {
UI.loadingFim();
h("Detalhamento " + f + " indisponível", '<p style="margin:0 0 8px">Não consegui instalar a <b>' + Util.esc(m) + '</b>: ' +
Util.esc(String((p && p.message) || p)) + '.</p>');
});
} }]);
return;
}
if (!g) {
h("Base " + f + " não instalada", '<p style="margin:0 0 8px">Para abrir o detalhamento, instale a base <b>' + Util.esc(f) + '</b> em Tabelas.</p>');
return;
}
if (AnaliticoBases.obter(c, d) || AnaliticoBases.meta(c)) { i(); return; }
if (e._insumosCarregando === c + "|" + d) return;
e._insumosCarregando = c + "|" + d;
UI.loading("Carregando o detalhamento da base " + f + " (só na 1ª vez)…");
AnaliticoBases.carregar(c).then(function () {
e._insumosCarregando = null; UI.loadingFim(); i();
}).catch(function (n) {
e._insumosCarregando = null; UI.loadingFim();
try { console.warn("[analitico-bases]", c, n && n.message); } catch (o) {}
h("Detalhamento " + f + " indisponível", '<p style="margin:0 0 8px">Não consegui o detalhamento (composição &rarr; insumos) da base <b>' + Util.esc(f) +
'</b> agora: ele não veio no aplicativo e o servidor não respondeu. Verifique a internet e tente de novo.</p>');
});
},
_cp: null,
_cpCodigosExistentes: function () {
var c = Store.lerBasesExtras(Auth.empresaId()) || [];
var d = null;
for (var e = 0; e < c.length; e++) { if (String(c[e].fonte).toUpperCase() === "PROPRIA") d = c[e]; }
return (d && d.dados ? d.dados : []).map(function (f) { return f.codigo; });
},
criarComposicao: function (c) {
this._elabReq = (this._elabReq || 0) + 1;
var d = this._cpCodigosExistentes();
this._cp = {
passo: 1,
comp: {
codigo: ComposicaoPropria.gerarCodigo(d), codigoSec: "", descricao: "", grupo: "",
unidade: "", uf: String(this._baseUf || Sinapi.uf || ""), modeloRef: "SINAPI",
metodo: "truncar2", maoDeObra: false, observacao: "", insumos: [],
gestao: this._planejamentoGestao ? this._planejamentoGestao() : ""
},
referencia: null
};
if (!c) this._cpRender();
},
_planejamentoGestao: function () {
try { return (typeof Empresa !== "undefined" && Empresa.dados) ? String(Empresa.dados().gestao || "").trim() : ""; }
catch (c) { return ""; }
},
editarComposicao: function (c) {
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("orcamentos")) {
try { UI.toast("Seu usuário não tem permissão no módulo Orçamentos.", "erro"); } catch (f) {}
return;
}
var d = Bases.obter("PROPRIA", String(c));
if (!d) { UI.toast("Composição " + c + " não encontrada na base própria.", "erro"); return; }
var e; try { e = JSON.parse(JSON.stringify(d)); } catch (f) { e = d; }
this._cp = {
passo: 2,
editando: String(c),
comp: {
codigo: e.codigo, codigoSec: e.codigoSecundario || "", descricao: e.descricao || "",
grupo: e.grupo || "", unidade: e.unidade || "", uf: String(this._baseUf || Sinapi.uf || ""),
modeloRef: e.modeloRef || "SINAPI", metodo: e.metodo || "truncar2",
maoDeObra: !!e.maoDeObra, observacao: e.observacao || "", insumos: e.insumos || [],
gestao: (e.gestao != null && String(e.gestao).trim() !== "") ? String(e.gestao) : (this._planejamentoGestao ? this._planejamentoGestao() : "")
},
referencia: null
};
this._cpRender();
},
duplicarComposicao: function (c) {
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("orcamentos")) {
try { UI.toast("Seu usuário não tem permissão no módulo Orçamentos.", "erro"); } catch (g) {}
return;
}
var d = Bases.obter("PROPRIA", String(c));
if (!d) { UI.toast("Composição " + c + " não encontrada na base própria.", "erro"); return; }
var e; try { e = JSON.parse(JSON.stringify(d)); } catch (g) { e = d; }
this.criarComposicao(true);
var f = this._cp.comp;
f.descricao = String(e.descricao || "") + " (cópia)";
f.codigoSec = e.codigoSecundario || "";
f.grupo = e.grupo || "";
f.unidade = e.unidade || "";
f.modeloRef = e.modeloRef || "SINAPI";
f.metodo = e.metodo || "truncar2";
f.maoDeObra = !!e.maoDeObra;
f.observacao = e.observacao || "";
f.insumos = e.insumos || [];
if (e.gestao != null && String(e.gestao).trim() !== "") f.gestao = String(e.gestao);
this._cp.passo = 2;
this._cpRender();
UI.toast("Cópia de " + c + " aberta como " + f.codigo + " — ajuste e grave. O original não muda.", "ok");
},
_propriaRemoverCodigo: function (c) {
var d = Store.lerBasesExtras(Auth.empresaId()) || [];
var e = null;
for (var f = 0; f < d.length; f++) { if (String(d[f].fonte).toUpperCase() === "PROPRIA") e = d[f]; }
if (!e) return 0;
var g = (e.dados || []).length;
var h = (e.dados || []).filter(function (i) {
return String(i.codigo).toLowerCase() !== String(c).toLowerCase();
});
if (h.length === g) return 0;
Bases.registrar("PROPRIA", { dados: h, uf: e.uf, mes: e.mes });
Bases.persistir(Auth.empresaId());
try { this.backupAuto({ urgente: true }); } catch (i) {}
this._propriaEspelhoExcluir(c);
return g - h.length;
},
limparClonesProprias: function () {
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("orcamentos")) {
try { UI.toast("Seu usuário não tem permissão no módulo Orçamentos.", "erro"); } catch (j) {}
return;
}
if (typeof PropriaSync === "undefined" || !PropriaSync.clonesParaLimpar) return;
var c = this, d = Auth.empresaId();
var e = Store.lerBasesExtras(d) || [], f = null;
for (var g = 0; g < e.length; g++) {
if (String(e[g].fonte).toUpperCase() === "PROPRIA") f = e[g];
}
if (!f) return;
var h = PropriaSync.clonesParaLimpar(f.dados || []);
if (!h.sai.length) { UI.toast("Nenhuma cópia para limpar.", "ok"); return; }
var i = h.sai.slice(0, 3).map(function (j) { return j.codigo; }).join(", ");
if (!window.confirm(
"Limpar " + h.sai.length + " cópia(s) repetida(s)?\n\n" +
"Elas foram criadas por um defeito da sincronização, não por você: são " +
"idênticas (mesma descrição, unidade e insumos) a composições que ficam. " +
"Ex.: " + i + (h.sai.length > 3 ? "…" : "") + "\n\n" +
"Seu banco vai de " + (f.dados || []).length + " para " + h.fica.length + " itens.\n" +
"Um backup é gravado antes. Itens já lançados em orçamentos não mudam (são cópia).")) return;
try { this.backupAuto({ urgente: true }); } catch (j) {}
Bases.registrar("PROPRIA", { dados: h.fica, uf: f.uf, mes: f.mes });
Bases.persistir(d, { permitirRemocao: true });
h.sai.forEach(function (j) { try { c._propriaEspelhoExcluir(j.codigo); } catch (k) {} });
UI.toast(h.sai.length + " cópia(s) removida(s). Banco com " + h.fica.length + " itens.", "ok");
this.minhasComposicoes(this._mcFiltro || "");
},
excluirProprio: function (c) {
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("orcamentos")) {
try { UI.toast("Seu usuário não tem permissão no módulo Orçamentos.", "erro"); } catch (i) {}
return;
}
var d = this;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var e = [];
try {
var f = Store.lerBasesExtras(Auth.empresaId()) || [];
f.forEach(function (i) {
if (String(i.fonte).toUpperCase() !== "PROPRIA") return;
(i.dados || []).forEach(function (j) {
if (String(j.codigo) === String(c)) return;
var k = (j.insumos || []).some(function (l) { return String(l.codigo) === String(c); });
if (k) e.push(j.codigo);
});
});
} catch (i) {}
var g = e.length
? "\n\n⚠ ATENÇÃO: este item é INSUMO de " + e.length + " composição(ões) própria(s) (" +
e.slice(0, 5).join(", ") + (e.length > 5 ? "…" : "") + "). Elas não poderão ser " +
"regravadas sem substituir essa linha."
: "";
if (!window.confirm("Excluir " + c + " do seu banco?\n\nItens JÁ LANÇADOS em orçamentos não mudam (são cópia). " +
"O código some das buscas e não poderá ser reprecificado depois." + g)) return;
var h = this._propriaRemoverCodigo(String(c));
UI.toast(h ? c + " excluído do banco próprio." : c + " não encontrado.", h ? "ok" : "erro");
if (h) this.minhasComposicoes(this._mcFiltro || "");
},
minhasComposicoes: function (c) {
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("orcamentos")) {
try { UI.toast("Seu usuário não tem permissão no módulo Orçamentos.", "erro"); } catch (o) {}
return;
}
var d = this;
this._mcFiltro = String(c || "");
var e = (typeof Bases !== "undefined" && Bases.extras) ? Bases.extras().filter(function (o) { return o.fonte === "PROPRIA"; })[0] : null;
var f = (e && e.itens ? e.itens : []).slice();
f.sort(function (o, p) { return String(o.descricao).localeCompare(String(p.descricao), "pt-BR"); });
var g = this._mcFiltro.toLowerCase();
var h = g ? f.filter(function (o) {
return (String(o.codigo) + " " + String(o.descricao)).toLowerCase().indexOf(g) >= 0;
}) : f;
var i = h.map(function (o) {
var p = String(o.tipoItem) !== "insumo";
return '<tr><td><span class="pill proprio">' + Util.esc(o.codigo) + '</span></td>' +
'<td style="max-width:340px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="' + Util.esc(o.descricao) + '">' + Util.esc(o.descricao) + '</td>' +
'<td>' + (p ? "Composição" : "Insumo") + '</td>' +
'<td>' + Util.esc(Util.unidadeExibir(o.unidade)) + '</td>' +
'<td class="num">' + Util.fmtMoeda(o.custoUnitario) + '</td>' +
'<td class="right" style="white-space:nowrap">' +
(p ? '<button class="btn sm ghost" data-acao="mc-ver" data-cod="' + Util.esc(o.codigo) + '" title="ver insumos">' + (typeof Icones !== 'undefined' ? Icones.get('buscar', 15) : '') + '</button> ' +
'<button class="btn sm ghost" data-acao="mc-editar" data-cod="' + Util.esc(o.codigo) + '" title="editar">' + (typeof Icones !== 'undefined' ? Icones.get('editar', 15) : '') + '</button> ' +
'<button class="btn sm ghost" data-acao="mc-duplicar" data-cod="' + Util.esc(o.codigo) + '" title="duplicar">⧉</button> '
: '<button class="btn sm ghost" data-acao="mc-editar-insumo" data-cod="' + Util.esc(o.codigo) + '" title="editar insumo">' + (typeof Icones !== 'undefined' ? Icones.get('editar', 15) : '') + '</button> ') +
'<button class="btn sm danger" data-acao="mc-excluir" data-cod="' + Util.esc(o.codigo) + '" title="excluir do banco">' + (typeof Icones !== 'undefined' ? Icones.get('lixeira', 15) : '') + '</button>' +
'</td></tr>';
}).join("");
var j = [];
try {
if (typeof PropriaSync !== "undefined" && PropriaSync.clonesParaLimpar) {
j = PropriaSync.clonesParaLimpar(f).sai || [];
}
} catch (o) { j = []; }
var k = j.length
? '<div class="aviso" style="margin:0 0 10px;padding:8px 10px;border-left:3px solid var(--warn,#c90);font-size:12px">' +
'<b>' + j.length + ' cópia(s) repetida(s) no seu banco.</b> Foram criadas por um defeito ' +
'da sincronização entre aparelhos — já corrigido —, não por você. São idênticas a ' +
'composições que ficam. ' +
'<button class="btn sm" data-acao="mc-limpar-clones" style="margin-left:6px">Limpar ' +
j.length + '</button></div>'
: '';
var l = k +
'<div class="field" style="margin-bottom:8px"><input id="mc-filtro" placeholder="Buscar por código ou descrição…" value="' + Util.esc(this._mcFiltro) + '"></div>' +
'<p class="muted" style="font-size:11.5px;margin:0 0 8px">' + f.length + ' item(ns) no seu banco' +
(g ? " · " + h.length + " no filtro" : "") +
' · para <b>lançar</b> num orçamento, use a busca da planilha (pílula <span class="pill proprio">Própria</span>).</p>' +
(i ? '<div style="max-height:420px;overflow:auto"><table class="tbl" style="width:100%;font-size:12px">' +
'<thead><tr><th>Código</th><th>Descrição</th><th>Tipo</th><th>Un</th><th class="num">Custo</th><th></th></tr></thead>' +
'<tbody>' + i + '</tbody></table></div>'
: '<p class="muted">Nenhum item' + (g ? " neste filtro" : " ainda — crie composições na busca do orçamento ou no botão abaixo") + '.</p>');
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("checklist", 15) : "") + " Minhas composições e insumos", l, [
{ texto: "" + (typeof Icones !== "undefined" ? Icones.get("mais", 15) : "") + " Nova composição", classe: "success", onClick: function () { d.criarComposicao(); } },
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }
]);
UI.modalConsulta();
var m = UI.el("mc-filtro");
if (m) {
var n = null;
m.addEventListener("input", function () {
if (n) clearTimeout(n);
var o = m.value;
n = setTimeout(function () {
d.minhasComposicoes(o);
var p = UI.el("mc-filtro");
if (p) { p.focus(); try { p.setSelectionRange(p.value.length, p.value.length); } catch (q) {} }
}, 300);
});
}
},
_cpRender: function () {
var c = this;
var d = UI.modal((this._cp && this._cp.editando ? "Editar composição própria" : "Criar composição própria"), UI.renderCriadorComposicao(this._cp), [
{ texto: "Cancelar", classe: "ghost", onClick: function () {
if (UI.temTrabalhoNaoSalvo() &&
!window.confirm("Descartar esta composição e perder o que foi montado?")) return;
c._cp = null; UI.fecharModal();
} }
]);
if (this._cp && this._cp.base == null) this._cp.base = JSON.stringify(this._cp.comp);
UI.modalSujo(function () {
var h = c._cp;
return !!(h && h.comp && JSON.stringify(h.comp) !== h.base);
});
var e = d.querySelector(".modal"); if (e) e.style.maxWidth = "940px";
var f = UI.el("cp-busca");
if (f) {
var g = null;
f.addEventListener("input", function () {
c._cp.busca = f.value;
if (UI.el("cpi-desc")) return;
if (g) clearTimeout(g);
g = setTimeout(function () { c._cpBuscar(f.value); }, 250);
});
if (this._cp.busca) { f.value = this._cp.busca; this._cpBuscar(this._cp.busca); }
}
},
_cpAtualizarPrevia: function (c) {
var d = this._cp && this._cp.comp; if (!d) return;
var e = d.insumos[c];
if (e) {
var f = document.querySelector('[data-cp-tot="' + c + '"]');
if (f) f.textContent = Util.fmtMoeda((Number(e.coeficiente) || 0) * (Number(e.custoUnitario) || 0));
}
var g = ComposicaoPropria.custo(d.insumos, d.metodo);
var h = function (i, j) { var k = UI.el(i); if (k) k.textContent = Util.fmtMoeda(j); };
h("cp-kpi-mo", g.mo); h("cp-kpi-mat", g.mat); h("cp-kpi-eq", g.eq); h("cp-kpi-total", g.total);
},
_cpBuscar: function (c) {
var d = UI.el("cp-busca-res"); if (!d) return;
if (!c || String(c).trim().length < 2) { d.innerHTML = ""; return; }
var e = Bases.buscar(String(c).trim(), { max: 8 });
d.innerHTML = e.length ? e.map(function (f) {
return '<div style="display:flex;align-items:center;gap:8px;padding:6px 4px;border-bottom:1px dashed var(--linha);font-size:12px">' +
'<span class="pill ' + Util.esc(f.cor || "sinapi") + '">' + Util.esc(f.item.codigo) + '</span>' +
'<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="' + Util.esc(f.item.descricao) + '">' + Util.esc(f.item.descricao) + '</span>' +
'<span class="muted">' + Util.esc(f.item.unidade || "") + ' · ' + Util.fmtMoeda(f.item.custoUnitario) + '</span>' +
'<button class="btn sm primary" data-cp-add="' + Util.esc(f.item.codigo) + '|' + Util.esc(f.fonte) + '">+ coef.</button></div>';
}).join("") : '<div class="muted" style="font-size:12px;padding:6px 4px">Nada encontrado nas bases ativas.</div>';
d.innerHTML += '<div style="padding:6px 4px;border-top:1px dashed var(--linha)">' +
'<button class="btn sm" data-acao="cp-novo-insumo">' + (typeof Icones !== 'undefined' ? Icones.get('mais', 15) : '') + ' Não achei — cadastrar insumo próprio</button></div>';
},
_cpNovoInsumoInline: function () {
var c = UI.el("cp-busca-res"); if (!c || !this._cp) return;
var d = (typeof Gestao !== "undefined" && Gestao._insumoProprioCampos)
? Gestao._insumoProprioCampos("cpi", false)
: '<div class="field"><label>Descrição *</label><input id="cpi-desc"></div><div class="row"><div class="field" style="max-width:110px"><label>Unidade *</label><input id="cpi-und" value="un"></div><div class="field"><label>Preço (R$)</label><input id="cpi-preco"></div></div><select id="cpi-cat" style="display:none"><option value="MAT" selected>MAT</option></select>';
c.innerHTML = '<div style="padding:8px;border:1px solid var(--linha);border-radius:8px;background:rgba(46,111,158,.06)">' +
'<div style="font-weight:700;font-size:12.5px;margin-bottom:6px">' + (typeof Icones !== 'undefined' ? Icones.get('mais', 15) : '') + ' Cadastrar insumo próprio — entra no seu banco e JÁ nesta composição (coeficiente 1, ajuste na tabela)</div>' +
d +
'<div style="display:flex;gap:8px;margin-top:8px">' +
'<button class="btn sm success" data-acao="cp-salvar-insumo">Salvar e adicionar</button>' +
'<button class="btn sm ghost" data-acao="cp-voltar-busca">' + (typeof Icones !== 'undefined' ? Icones.get('voltar', 15) : '') + ' voltar à busca</button></div></div>';
var e = UI.el("cpi-desc");
if (e) { e.value = String(this._cp.busca || "").trim(); e.focus(); }
},
_cpSalvarInsumoInline: function () {
if (!this._cp) return;
var c = (typeof Gestao !== "undefined" && Gestao._insumoProprioColeta) ? Gestao._insumoProprioColeta("cpi")
: { descricao: (UI.el("cpi-desc") || {}).value || "", unidade: (UI.el("cpi-und") || {}).value || "un",
categoria: (UI.el("cpi-cat") || {}).value || "MAT", preco: Util.num((UI.el("cpi-preco") || {}).value) };
var d = this.salvarInsumoProprio(c);
if (!d) return;
var e = false;
this._cp.comp.insumos.forEach(function (f) {
if (String(f.codigo) !== String(d.codigo)) return;
e = true;
f.custoUnitario = Util.num(d.custoUnitario);
f.descricao = d.descricao; f.unidade = d.unidade; f.categoria = d.categoria;
});
if (!e) {
this._cp.comp.insumos.push({
codigo: d.codigo, descricao: d.descricao, unidade: d.unidade,
coeficiente: 1, custoUnitario: Util.num(d.custoUnitario),
categoria: d.categoria, tipo: "insumo", fonte: "PROPRIA"
});
}
this._cpRender();
UI.toast(d.codigo + (e ? " já estava na composição — preço atualizado no banco." : " adicionado à composição — ajuste o coeficiente."), "ok");
},
_cpColeta1: function () {
var c = this._cp.comp, d = function (h) { var i = UI.el(h); return i ? i.value : ""; };
c.codigo = String(d("cp-codigo")).trim() || c.codigo;
c.codigoSec = String(d("cp-codigosec")).trim();
c.descricao = String(d("cp-descricao")).trim();
c.grupo = d("cp-grupo");
c.unidade = String(d("cp-unidade")).trim();
var e = document.querySelector('input[name="cp-modelo"]:checked'); if (e) c.modeloRef = e.value;
var f = document.querySelector('input[name="cp-metodo"]:checked'); if (f) c.metodo = f.value;
var g = UI.el("cp-mo"); if (g) c.maoDeObra = !!g.checked;
c.observacao = String(d("cp-obs"));
if (UI.el("cp-gestao")) c.gestao = String(d("cp-gestao")).trim();
},
_cpResolve: function (c, d) {
var e = null;
if (d === "SINAPI") {
e = (typeof Sinapi !== "undefined" && Sinapi.obter) ? Sinapi.obter(String(c)) : null;
} else if (d && typeof Bases !== "undefined" && Bases.obter) {
e = Bases.obter(String(d), String(c));
}
if (!e && !d) {
if (typeof Bases !== "undefined" && Bases.obterComFonte) {
var f = Bases.obterComFonte(String(c));
if (f && f.item) e = f.item;
}
if (!e) e = (typeof Sinapi !== "undefined" && Sinapi.obter) ? Sinapi.obter(String(c)) : null;
}
if (!e && (!d || Orcamento.ehSinapi(d)) && typeof Analitico !== "undefined" && Analitico.carregado) {
e = Analitico.insumo ? Analitico.insumo(String(c)) : null;
if (!e) {
var g = Analitico.obter(String(c));
if (g) e = { codigo: String(g.codigo), descricao: g.descricao || "", unidade: g.unidade || "", custoUnitario: Number(g.custoUnitario) || 0, categoria: "", tipoItem: "composicao", fonte: "SINAPI" };
}
}
if (!e && d && !Orcamento.ehSinapi(d) && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(d)) {
e = AnaliticoBases.insumo(d, String(c));
if (!e) {
var h = AnaliticoBases.obter(d, String(c));
if (h) e = { codigo: String(h.codigo), descricao: h.descricao || "", unidade: h.unidade || "", custoUnitario: Number(h.custoUnitario) || 0, categoria: "", tipoItem: "composicao", fonte: String(d).toUpperCase() };
}
}
if (!e || !(Number(e.custoUnitario) > 0)) {
try {
var i = Store.precosInsumos ? Store.precosInsumos(Auth.empresaId()) : {};
var j = i[String(c)];
if (j && Number(j.preco) > 0) {
var k = e || { codigo: String(c), descricao: "(cotação própria)", unidade: "" };
return { codigo: k.codigo, descricao: k.descricao, unidade: k.unidade, custoUnitario: Number(j.preco), categoria: k.categoria || "", tipoItem: k.tipoItem || "insumo" };
}
} catch (l) {}
}
return e || null;
},
_cpPrecoOficial: function (c) {
var d = String(c || "");
if (!d) return 0;
var e = null;
try {
e = (typeof Sinapi !== "undefined" && Sinapi.obter) ? Sinapi.obter(d) : null;
} catch (f) { return 0; }
return e ? (Util.num(e.custoUnitario) || 0) : 0;
},
_fontesExcluidas: function () {
try {
var c = this.orcAtual && Orcamento.garantirConfig(this.orcAtual);
return (c && Util.arr(c.basesExcluidas).length) ? c.basesExcluidas : null;
} catch (d) { return null; }
},
_cpExisteOficial: function (c) {
var d = String(c || "").trim();
if (!d) return null;
if (typeof Sinapi !== "undefined" && Sinapi.obter && Sinapi.obter(d)) return "SINAPI";
if (typeof Bases !== "undefined" && Bases.extras) {
var e = Bases.extras();
for (var f = 0; f < e.length; f++) {
if (e[f].fonte === "PROPRIA") continue;
if (Bases.obter(e[f].fonte, d)) return e[f].fonte;
}
}
return null;
},
cpAgente: function () {
var c = this;
this._cpColeta1();
var d = this._cp.comp.descricao;
if (String(d).trim().length < 10) { UI.toast("Descreva o serviço primeiro (campo Descrição) — o agente busca a referência oficial pela sua descrição.", "erro"); return; }
var e = function () {
var g = ComposicaoPropria.analogas(d, Analitico.todos(), 5);
if (!g.length) { UI.toast("Não achei composição parecida no detalhamento oficial — monte a estrutura manualmente no passo 2.", "erro"); return; }
var h = g.map(function (i, j) {
return '<label style="display:flex;gap:10px;align-items:flex-start;padding:9px 11px;margin-bottom:6px;border-radius:9px;box-shadow:inset 0 0 0 1px var(--linha);cursor:pointer;font-size:12.5px">' +
'<input type="radio" name="cp-ref" value="' + j + '"' + (j === 0 ? " checked" : "") + ' style="margin-top:3px">' +
'<span><span class="pill sinapi">' + Util.esc(i.codigo) + '</span> <b>' + Util.esc(i.descricao) + '</b><br>' +
'<span class="muted">' + Util.esc(i.unidade) + ' · ' + i.nInsumos + ' insumo(s) · custo ref. ' + Util.fmtMoeda(i.custoUnitario) + ' · aderência ' + Math.round(i.score * 100) + '%</span></span></label>';
}).join("");
UI.modal("Agente especialista — referência oficial", '<p class="muted" style="font-size:12px">O agente achou estas composições oficiais parecidas com a sua descrição. Escolha a base da estrutura — os <b>coeficientes vêm da referência real</b> (nada inventado) e você revisa tudo no passo 2.</p>' + h, [
{ texto: "Voltar", classe: "ghost", onClick: function () { c._cpRender(); } },
{ texto: "Usar esta referência", classe: "success", onClick: function () {
var i = document.querySelector('input[name="cp-ref"]:checked');
var j = g[i ? parseInt(i.value, 10) : 0];
var k = ComposicaoPropria.daReferencia(j._comp, { resolve: function (m, n) { return c._cpResolve(m, n); } });
var l = c._cp.comp;
if (!l.unidade) l.unidade = String(k.unidade || "").toLowerCase();
if (!l.grupo) l.grupo = ComposicaoPropria.grupoDoCriador(k.grupo);
l.maoDeObra = k.maoDeObra;
l.insumos = k.insumos;
l.observacao = (l.observacao ? l.observacao + " · " : "") + k.observacao + (k.grupo && l.grupo === "OUTROS" ? " Grupo oficial: " + k.grupo + "." : "");
c._cp.referencia = j._comp;
c._cp.passo = 2;
c._cpRender();
UI.toast("Estrutura montada pela referência " + j.codigo + " — revise coeficientes e preços antes de gravar.", "ok");
} }
]);
};
if (typeof Analitico !== "undefined" && Analitico.carregado) { e(); return; }
var f = this._prepararAnalitico();
UI.loading("Carregando o detalhamento oficial p/ o agente…");
Analitico.carregarArquivo(f.alts).then(function () { UI.loadingFim(); e(); })
.catch(function () { UI.loadingFim(); UI.toast("Não consegui carregar o detalhamento agora — tente de novo com internet.", "erro"); });
},
cpSalvar: function () {
var c = this, d = this._cp;
if (!d) return;
var e = this._cpCodigosExistentes();
if (d.editando) {
e = e.filter(function (j) { return String(j).toLowerCase() !== String(d.editando).toLowerCase(); });
}
var f = {
codigosExistentes: e,
resolve: function (j, k) { return c._cpResolve(j, k); },
existeOficial: function (j) { return c._cpExisteOficial(j); },
referencia: d.referencia
};
var g = ComposicaoPropria.validar(d.comp, f);
var h = UI.el("cp-valida");
if (!g.ok) {
if (h) h.innerHTML = '<div style="padding:9px 12px;border-radius:8px;background:rgba(220,38,38,.10);border:1px solid rgba(220,38,38,.3);font-size:12px"><b>' + (typeof Icones !== 'undefined' ? Icones.get('proibido', 15) : '') + ' Corrija antes de gravar (sem margem para erro):</b><br>· ' + g.erros.map(Util.esc).join("<br>· ") + '</div>';
return;
}
var i = function () {
var j = d.comp;
var k = {
codigo: j.codigo, codigoSecundario: j.codigoSec || "", descricao: j.descricao,
unidade: j.unidade, custoUnitario: g.custo.total, custoMO: g.custo.mo,
custoMAT: g.custo.mat, custoEQ: g.custo.eq, tipoItem: "composicao",
origem: "PROPRIA", grupo: j.grupo, metodo: j.metodo, modeloRef: j.modeloRef || "SINAPI", maoDeObra: !!j.maoDeObra,
observacao: j.observacao, referenciaCodigo: (d.referencia && d.referencia.codigo) || "",
criadoEm: Util.agoraISO(), insumos: j.insumos
};
if (j.gestao != null && String(j.gestao).trim() !== "") k.gestao = String(j.gestao).trim();
var l = "";
if (d.editando) {
try {
var m = Store.lerBasesExtras(Auth.empresaId()) || [];
for (var n = 0; n < m.length; n++) {
if (String(m[n].fonte).toUpperCase() !== "PROPRIA") continue;
var o = m[n].dados || [];
for (var p = 0; p < o.length; p++) {
if (String(o[p].codigo).toLowerCase() === String(d.editando).toLowerCase()) { l = o[p].criadoPor || ""; break; }
}
}
} catch (B) {}
}
k.criadoPor = l || ((typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : "");
c._propriaGravar(k, d.editando, j.uf);
var q = false, r = null, s = false, t = null, u = null;
if (d.editando && !c._trialBloqueado()) {
try {
u = Auth.empresaId();
var v = [], w = c._orcsDaTela(Store.listarOrcamentos(u));
var x = !!(Auth.obrasPermitidas && Auth.obrasPermitidas() !== null);
w.forEach(function (B) {
var C = (c.orcAtual && c.orcAtual.id === B.id) ? c.orcAtual : B;
var D = Orcamento.reprecificarPorCodigo(C, d.editando, k);
if (D > 0) v.push({ orc: C, n: D, mesmoAberto: C === c.orcAtual });
});
if (v.length) {
var y = v.reduce(function (B, C) { return B + C.n; }, 0);
r = Date.now();
s = !!window.confirm("Esta composição está lançada em " + y + " item(ns) de " +
v.length + " orçamento(s)" + (x ? " das obras liberadas para você (os das outras obras ficam como estão)" : "") + ". Atualizar o preço desses itens agora?\n\n" +
"OK = atualiza para " + Util.fmtMoeda(k.custoUnitario) + "/" + k.unidade +
" · Cancelar = mantém como está");
if (s) {
t = v;
} else {
var z = Store.listarOrcamentos(u);
if (c.orcAtual) {
for (var A = 0; A < z.length; A++) {
if (z[A].id === c.orcAtual.id) c.orcAtual = z[A];
}
}
}
}
} catch (B) {}
}
c._aposDialogo(s ? r : null, function () {
if (t) {
try {
var B = c._salvarOrcsAfetados(u, t);
var C = c._recadoOrcsAfetados(B);
if (C.txt) UI.toast(C.txt, C.tipo, C.ms);
q = !!B.abertoRecusado;
if (B.abertoGravado) c.render();
} catch (H) {}
}
var D = false, E = false, F = false;
if (!q && d.addNaEtapa && c.orcAtual && (c.orcAtual.etapas || []).some(function (H) { return H.id === d.addNaEtapa; })) {
c.expandirEtapa(d.addNaEtapa, d.addNaSub || "");
var G = Auth.limite("limiteItensPorOrcamento");
if (Orcamento.totais(c.orcAtual).qtdItens >= G) {
E = true;
} else {
Orcamento.addItem(c.orcAtual, d.addNaEtapa, {
codigo: k.codigo, descricao: k.descricao, unidade: k.unidade,
custoUnitario: k.custoUnitario, custoMO: k.custoMO, custoMAT: k.custoMAT,
custoEQ: k.custoEQ, baseFonte: "PROPRIA"
}, 0, d.addNaSub || "");
D = !!c.persistir();
F = !D;
}
}
c._cp = null;
UI.fecharModal();
if (D) c.render();
else if (F || q) c._gravou(false);
UI.toast("Composição " + k.codigo + " gravada na base própria (" + Util.fmtMoeda(k.custoUnitario) + "/" + k.unidade + ")" + (D ? " e adicionada à planilha. Clique em Calcular na linha dela para levantar a quantidade." : (E ? ". Não entrou na planilha: limite de itens do plano atingido — faça upgrade." : ((F || (q && d.addNaEtapa)) ? " — já aparece na busca de itens, mas NÃO entrou na planilha (veja o aviso vermelho)." : " — já aparece na busca de itens."))), "ok");
});
};
if (g.avisos.length) {
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") + " Avisos de parâmetro", '<p style="font-size:13px">O checklist passou sem erros, mas o agente encontrou <b>' + g.avisos.length + ' aviso(s)</b> que merecem conferência:</p><div style="padding:9px 12px;border-radius:8px;background:rgba(234,88,12,.08);border:1px solid rgba(234,88,12,.3);font-size:12px">· ' + g.avisos.map(Util.esc).join("<br>· ") + '</div>', [
{ texto: "Voltar e revisar", classe: "ghost", onClick: function () { c._cpRender(); } },
{ texto: "Conferi — gravar assim", classe: "success", onClick: i }
]);
UI.modalSujo(function () { return !!(c._cp && c._cp.comp); });
return;
}
i();
},
_propriaGravar: function (c, d, e) {
var f = Store.lerBasesExtras(Auth.empresaId()) || [];
var g = null;
for (var h = 0; h < f.length; h++) { if (String(f[h].fonte).toUpperCase() === "PROPRIA") g = f[h]; }
var i = (g && g.dados ? g.dados : []).filter(function (j) {
var k = String(j.codigo) === String(c.codigo);
var l = d && String(j.codigo).toLowerCase() === String(d).toLowerCase();
return !k && !l;
});
i.push(c);
Bases.registrar("PROPRIA", { dados: i, uf: (g && g.uf) || e || String(this._baseUf || Sinapi.uf || ""), mes: (g && g.mes) || new Date().toISOString().slice(0, 7) });
Bases.persistir(Auth.empresaId());
try { this.backupAuto({ urgente: true }); } catch (j) {}
if (d && String(d).toLowerCase() !== String(c.codigo).toLowerCase()) {
this._propriaEspelhoExcluir(d);
}
this._propriaEspelhar(c);
return c;
},
_propriaGravarVarios: function (c) {
c = Util.arr(c);
if (!c.length) return 0;
var d = Auth.empresaId(), e = Store.lerBasesExtras(d) || [], f = null;
for (var g = 0; g < e.length; g++) { if (String(e[g].fonte).toUpperCase() === "PROPRIA") f = e[g]; }
var h = {};
c.forEach(function (j) { h[String(j.codigo).trim().toLowerCase()] = 1; });
var i = (f && f.dados ? f.dados : []).filter(function (j) { return !h[String(j.codigo).trim().toLowerCase()]; });
c.forEach(function (j) { i.push(j); });
Bases.registrar("PROPRIA", { dados: i, uf: (f && f.uf) || String(this._baseUf || Sinapi.uf || ""), mes: (f && f.mes) || new Date().toISOString().slice(0, 7) });
Bases.persistir(d);
try { this.backupAuto({ urgente: true }); } catch (j) {}
this._propriaEspelharVarios(c);
return c.length;
},
_propriaEspelhar: function (c) {
try {
if (typeof PropriaSync === "undefined") return;
var d = PropriaSync.paraRegistro(c, Util.agoraISO());
if (d) Store.salvar(Auth.empresaId(), PropriaSync.ENTIDADE, d);
} catch (e) {}
},
_propriaEspelharVarios: function (c) {
try {
if (typeof PropriaSync === "undefined") return 0;
var d = Util.agoraISO(), e = [];
Util.arr(c).forEach(function (f) {
var g = PropriaSync.paraRegistro(f, d);
if (g) e.push(g);
});
if (!e.length) return 0;
return Store.salvarVarios(Auth.empresaId(), PropriaSync.ENTIDADE, e);
} catch (f) { return 0; }
},
_propriaEspelhoExcluir: function (c) {
try {
if (typeof PropriaSync === "undefined") return;
Store.excluir(Auth.empresaId(), PropriaSync.ENTIDADE, String(c).trim().toLowerCase());
} catch (d) {}
},
_propriaDaNuvem: function () {
try {
if (typeof PropriaSync === "undefined" || typeof Bases === "undefined") return null;
var c = Auth.empresaId();
var d = this._propriasDoDisco(c) || { fonte: "PROPRIA", uf: "", mes: "", dados: [] };
var e = Store.listar(c, PropriaSync.ENTIDADE) || [];
var f = {};
try { f = Store.lapidesDe(c, PropriaSync.ENTIDADE) || {}; } catch (n) {}
var g = PropriaSync.mesclar(d.dados, e, f);
var h = g.length !== d.dados.length;
if (!h) {
try { h = JSON.stringify(g) !== JSON.stringify(d.dados); } catch (n) { h = true; }
}
if (h) {
var i = {};
g.forEach(function (n) { i[String(n.codigo || "").trim().toLowerCase()] = 1; });
var j = d.dados.filter(function (n) { return !i[String(n.codigo || "").trim().toLowerCase()]; });
var k = j.length > 0 && j.every(function (n) { return !!f[String(n.codigo || "").trim().toLowerCase()]; });
Bases.registrar("PROPRIA", { dados: g, uf: d.uf, mes: d.mes });
Bases.persistir(c, k ? { permitirRemocao: true } : undefined);
}
var l = PropriaSync.faltandoNoEspelho(g, e);
var m = this;
l.forEach(function (n) { m._propriaEspelhar(n); });
return { total: g.length, subiram: l.length, mudou: h };
} catch (n) { return null; }
},
salvarInsumoProprio: function (c) {
if (this._trialBloqueado()) { this._avisoTrial(); return null; }
c = c || {};
var d = String(c.descricao || "").trim();
var e = String(c.unidade || "").trim() || "un";
var f = Util.num(c.preco);
if (d.length < 3) { UI.toast("Descreva o insumo (mínimo 3 letras).", "erro"); return null; }
var g = ["MO", "MAT", "EQ"].indexOf(String(c.categoria || "").toUpperCase()) >= 0 ? String(c.categoria).toUpperCase() : "MAT";
var h = String(c.codigoEditando || "").trim();
var i = function (p) { p = String(p == null ? "" : p).toLowerCase(); try { p = p.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (q) {} return p.replace(/\s+/g, " ").trim(); };
var j = null, k = null;
try {
var l = (typeof Bases !== "undefined" && Bases.extras) ? Bases.extras().filter(function (p) { return p.fonte === "PROPRIA"; })[0] : null;
(l && l.itens ? l.itens : []).forEach(function (p) {
if (h && String(p.codigo) === h) { k = p; return; }
if (String(p.tipoItem) === "insumo" && i(p.descricao) === i(d) && i(p.unidade) === i(e)) j = p;
});
} catch (p) {}
if (h && !k) { UI.toast("Insumo " + h + " não está mais no seu banco.", "erro"); return null; }
if (h && j) {
UI.toast("Já existe o insumo " + j.codigo + " com essa descrição e unidade — ajuste a descrição ou edite aquele.", "erro");
return null;
}
var m = {
codigo: (k || j) ? (k || j).codigo : ComposicaoPropria.gerarCodigo(
this._cpCodigosExistentes().concat(
this._cp && this._cp.comp && this._cp.comp.codigo ? [String(this._cp.comp.codigo)] : [])),
descricao: d, unidade: e, custoUnitario: f,
custoMO: g === "MO" ? f : 0, custoMAT: g === "MAT" ? f : 0, custoEQ: g === "EQ" ? f : 0,
tipoItem: "insumo", origem: "PROPRIA", categoria: g,
criadoEm: (k && k.criadoEm) || (j && j.criadoEm) || Util.agoraISO(),
atualizadoEm: Util.agoraISO(),
criadoPor: (k && k.criadoPor) || ((typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : "")
};
var n = k || j;
if (n && n.grupo) m.grupo = n.grupo;
var o = c.fornecedorRef;
if (o && (o.id || o.nome)) m.fornecedorRef = { id: String(o.id || ""), nome: String(o.nome || "") };
else if (n && n.fornecedorRef && (o === undefined || !k)) m.fornecedorRef = n.fornecedorRef;
this._propriaGravar(m, null, null);
UI.toast("Insumo " + m.codigo + (k ? " regravado" : (j ? " ATUALIZADO no seu banco" : " salvo no seu banco")) + (f > 0 ? " (" + Util.fmtMoeda(f) + "/" + e + ")" : "") + " — aparece nas buscas de requisição e de orçamento.", "ok");
if (typeof ComposicaoPropria !== "undefined" && ComposicaoPropria.unidadeValida && !ComposicaoPropria.unidadeValida(e)) {
UI.toast("Unidade \"" + e + "\" está fora do catálogo — confira se é isso mesmo (un, m², m³, kg, h, cx, vb, cj…). O insumo foi salvo assim mesmo.", "erro");
}
return m;
},
editarInsumoProprio: function (c, d) {
if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("orcamentos")) {
try { UI.toast("Seu usuário não tem permissão no módulo Orçamentos.", "erro"); } catch (r) {}
return;
}
var e = this;
var f = Bases.obter("PROPRIA", String(c));
if (!f) { UI.toast("Insumo " + c + " não encontrado na base própria.", "erro"); return; }
if (String(f.tipoItem) !== "insumo") { this.editarComposicao(c); return; }
var g = (typeof Gestao !== "undefined" && Gestao._insumoProprioCampos)
? Gestao._insumoProprioCampos("eip", false)
: '<div class="field"><label>Descrição *</label><input id="eip-desc"></div><div class="row"><div class="field" style="max-width:110px"><label>Unidade *</label><input id="eip-und"></div><div class="field"><label>Preço (R$)</label><input id="eip-preco"></div></div><select id="eip-cat"><option value="MAT">MAT</option><option value="MO">MO</option><option value="EQ">EQ</option></select>';
UI.modal("Editar insumo " + Util.esc(f.codigo),
'<p class="muted" style="font-size:12px">O código <b>' + Util.esc(f.codigo) + '</b> não muda — quem já usa este insumo continua apontando para ele.</p>' + g, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar alterações", classe: "success", onClick: function () {
var r = (typeof Gestao !== "undefined" && Gestao._insumoProprioColeta) ? Gestao._insumoProprioColeta("eip")
: { descricao: (UI.el("eip-desc") || {}).value || "", unidade: (UI.el("eip-und") || {}).value || "un", categoria: (UI.el("eip-cat") || {}).value || "MAT", preco: Util.num((UI.el("eip-preco") || {}).value) };
r.codigoEditando = f.codigo;
var s = e.salvarInsumoProprio(r);
if (!s) return;
UI.fecharModal();
e._propriaPropagarInsumo(f, s);
if (typeof d === "function") { try { d(s); } catch (t) {} }
else e.minhasComposicoes(e._mcFiltro || "");
} }
]);
var h = UI.el("eip-desc"); if (h) { h.value = f.descricao || ""; h.focus(); }
var i = UI.el("eip-und"); if (i) i.value = f.unidade || "un";
var j = UI.el("eip-preco"); if (j) j.value = Util.num(f.custoUnitario) ? String(Util.num(f.custoUnitario).toFixed(2)).replace(".", ",") : "";
var k = UI.el("eip-cat");
if (k) k.value = ["MO", "MAT", "EQ"].indexOf(String(f.categoria || "").toUpperCase()) >= 0 ? String(f.categoria).toUpperCase() : "MAT";
var l = UI.el("eip-forn"), m = f.fornecedorRef;
if (l && m) {
var n = String((typeof m === "object" ? m.id : m) || "");
var o = false;
for (var p = 0; p < l.options.length; p++) if (l.options[p].value === n) o = true;
if (n && !o) {
var q = document.createElement("option");
q.value = n; q.setAttribute("data-nome", String((typeof m === "object" && m.nome) || ""));
q.textContent = ((typeof m === "object" && m.nome) || n) + " (não está mais no cadastro)";
l.appendChild(q);
}
if (n) l.value = n;
}
},
_propriaPropagarInsumo: function (c, d) {
var e = this;
var f = Util.num(c.custoUnitario) !== Util.num(d.custoUnitario);
var g = String(c.descricao || "") !== String(d.descricao || "") ||
String(c.unidade || "") !== String(d.unidade || "") ||
String(c.categoria || "") !== String(d.categoria || "");
if (!f && !g) return;
var h = [];
try {
var i = (typeof Bases !== "undefined" && Bases.extras) ? Bases.extras().filter(function (r) { return r.fonte === "PROPRIA"; })[0] : null;
(i && i.itens ? i.itens : []).forEach(function (r) {
if (String(r.codigo) === String(d.codigo)) return;
if ((r.insumos || []).some(function (s) { return String(s.codigo) === String(d.codigo); })) h.push(r);
});
} catch (r) {}
var j = [];
h.forEach(function (r) {
var s; try { s = JSON.parse(JSON.stringify(r)); } catch (u) { return; }
(s.insumos || []).forEach(function (u) {
if (String(u.codigo) !== String(d.codigo)) return;
u.descricao = d.descricao; u.unidade = d.unidade;
u.custoUnitario = Util.num(d.custoUnitario); u.categoria = d.categoria;
});
var t = ComposicaoPropria.custo(s.insumos, s.metodo);
s.custoUnitario = t.total; s.custoMO = t.mo; s.custoMAT = t.mat; s.custoEQ = t.eq;
s.atualizadoEm = Util.agoraISO();
j.push(s);
});
var k = Auth.empresaId(), l = [], m = 0;
if (!this._trialBloqueado()) {
try {
e._orcsDaTela(Store.listarOrcamentos(k)).forEach(function (r) {
var s = (e.orcAtual && e.orcAtual.id === r.id) ? e.orcAtual : r;
var t = Orcamento.reprecificarPorCodigo(s, d.codigo, d);
j.forEach(function (u) { t += Orcamento.reprecificarPorCodigo(s, u.codigo, u); });
if (t > 0) { l.push({ orc: s, n: t, mesmoAberto: s === e.orcAtual }); m += t; }
});
} catch (r) {}
}
if (!j.length && !l.length) return;
var n = "O insumo " + d.codigo + " mudou" +
(f ? " de " + Util.fmtMoeda(c.custoUnitario) + " para " + Util.fmtMoeda(d.custoUnitario) : "") + ".\n\n" +
"Ele é usado em:\n" +
(j.length ? "· " + j.length + " composição(ões) própria(s) (" + j.slice(0, 5).map(function (r) { return r.codigo; }).join(", ") + (j.length > 5 ? "…" : "") + ")\n" : "") +
(l.length ? "· " + m + " item(ns) de " + l.length + " orçamento(s)" + ((Auth.obrasPermitidas && Auth.obrasPermitidas() !== null) ? " das obras liberadas para você (os das outras obras ficam como estão)" : "") + "\n" : "") +
"\nOK = atualiza tudo agora · Cancelar = só o insumo muda (o resto fica com o valor antigo)";
var o = Date.now();
if (!window.confirm(n)) {
if (l.length) {
try {
var p = Store.listarOrcamentos(k);
if (e.orcAtual) {
for (var q = 0; q < p.length; q++) { if (p[q].id === e.orcAtual.id) e.orcAtual = p[q]; }
}
} catch (r) {}
}
if (j.length) UI.toast(j.length + " composição(ões) continuam com o preço antigo deste insumo — reabra e regrave quando quiser atualizar.", "erro");
return;
}
this._aposDialogo(o, function () {
j.forEach(function (t) { e._propriaGravar(t, null, null); });
var r = e._salvarOrcsAfetados(k, l);
if (r.abertoGravado) e.render();
if (!r.recusados.length && !r.falhos.length && !r.ilegivel.length) {
UI.toast("Atualizado: " + (j.length ? j.length + " composição(ões)" : "") + (j.length && m ? " e " : "") +
(m ? m + " item(ns) de orçamento" : "") + ".", "ok");
} else {
var s = e._recadoOrcsAfetados(r, j.length ? " e " + j.length + " composição(ões) própria(s) atualizada(s)" : "");
UI.toast(s.txt, s.tipo, s.ms);
}
});
},
cpMemoria: function (c) {
var d = this, e = +c;
var f = (this._cp && this._cp.comp && this._cp.comp.insumos || [])[e];
if (!f) return;
var g = Object.keys(ComposicaoPropria.FORMAS_COEF);
var h = g.map(function (j) {
var k = ComposicaoPropria.FORMAS_COEF[j];
return '<div class="cpm-forma" data-f="' + j + '" style="display:none">' +
k.campos.map(function (l) {
return '<div class="field" style="margin:4px 0"><label style="font-size:11px">' + Util.esc(l.rotulo) + '</label>' +
'<input id="cpm-' + j + '-' + l.id + '" value="' + (l.padrao != null ? l.padrao : "") + '"></div>';
}).join("") + '</div>';
}).join("");
UI.modal("Por que este coeficiente? — " + Util.esc(String(f.descricao || f.codigo).slice(0, 50)),
'<p class="muted" style="font-size:12.5px">Coeficiente atual: <b>' + Util.fmtNum(f.coeficiente, 4) + '</b> ' +
Util.esc(Util.unidadeExibir(f.unidade)) + ' por unidade do serviço.</p>' +
'<div class="field"><label>Calcular por</label><select id="cpm-forma">' +
'<option value="">— escrever à mão —</option>' +
g.map(function (j) { return '<option value="' + j + '">' + Util.esc(ComposicaoPropria.FORMAS_COEF[j].rotulo) + '</option>'; }).join("") +
'</select></div>' + h +
'<div class="field"><label>Justificativa (sai no detalhamento e no laudo)</label>' +
'<textarea id="cpm-txt" rows="3">' + Util.esc(f.memoria || "") + '</textarea></div>' +
'<div id="cpm-res" class="muted" style="font-size:12px"></div>',
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Calcular", classe: "primary", onClick: function () {
var j = (UI.el("cpm-forma") || {}).value;
if (!j) { UI.toast("Escolha uma forma de cálculo ou escreva à mão.", "erro"); return; }
var k = {};
ComposicaoPropria.FORMAS_COEF[j].campos.forEach(function (m) { k[m.id] = (UI.el("cpm-" + j + "-" + m.id) || {}).value; });
var l = ComposicaoPropria.calcularCoeficiente(j, k);
if (!l.ok) { UI.el("cpm-res").innerHTML = '<span style="color:#dc2626">' + Util.esc(l.erro) + '</span>'; return; }
UI.el("cpm-txt").value = l.texto;
UI.el("cpm-res").innerHTML = '<b style="color:#16a34a">Coeficiente: ' + Util.fmtNum(l.coeficiente, 4) + '</b>' +
' — confira e grave; o coeficiente da linha será atualizado.';
UI.el("cpm-res").setAttribute("data-coef", String(l.coeficiente));
} },
{ texto: "Gravar justificativa", classe: "success", onClick: function () {
var j = String((UI.el("cpm-txt") || {}).value || "").trim();
var k = (UI.el("cpm-res") || {}).getAttribute ? (UI.el("cpm-res").getAttribute("data-coef") || "") : "";
f.memoria = j;
if (k) f.coeficiente = Number(k);
UI.fecharModal();
d._cpRender();
UI.toast(j ? "Justificativa gravada." : "Justificativa apagada.", "ok");
} }
]);
var i = UI.el("cpm-forma");
if (i) i.addEventListener("change", function () {
Array.prototype.forEach.call(document.querySelectorAll(".cpm-forma"), function (j) {
j.style.display = j.getAttribute("data-f") === i.value ? "" : "none";
});
});
},
escopoElaborar: function (c) {
var d = (this._escopo || [])[+c];
if (!d) return;
var e = this;
this.elaborarComposicao(d.textoOriginal, {
unidade: d.unidade || "",
aoFechar: function () { e.analisarEscopo(); },
aoUsarOficial: function (f, g) {
var h = e._cpResolve(String(f.codigo), "SINAPI");
if (!h) return false;
var i = { alta: 75, media: 50 }[(g && g.confianca) || ""] || 30;
d.candidatos = [{ item: h, fonte: "SINAPI", confianca: i,
motivo: "sugestão do agente por semelhança, aceita por você"
+ " — confira antes de fechar o orçamento" }]
.concat(d.candidatos || []);
d.escolhido = 0;
d.decididoPeloUsuario = true;
e._mostrarEscopoResultado(0);
return true;
}
});
},
_cpOferecerRota: function (c, d, e, f) {
var g = this, h = c.rota;
var i = function () {
UI.fecharModal();
e.rotaJaDecidida = true;
f(c);
};
var j = [{ texto: "Criar minha versão mesmo assim", classe: "ghost", onClick: i }];
var k, l;
var m = function (t) { return (typeof Icones !== "undefined" ? Icones.get(t, 15) : ""); };
var n = c.confianca === "alta" ? "alta" : (c.confianca === "media" ? "média" : "baixa");
var o = c.confianca === "alta";
var p = o ? "" :
'<div style="border-left:3px solid var(--erro,#c0392b);padding:8px 10px;margin:0 0 10px;font-size:13px">' +
'<b>Semelhança ' + n + '.</b> Este código é o mais parecido que o agente achou com o que você ' +
'escreveu — não é uma correspondência confirmada. Confira a descrição antes de aceitar.' +
(c.aviso ? '<div class="muted" style="margin-top:5px;font-size:12.5px">' + Util.esc(c.aviso) + '</div>' : '') +
'</div>';
var q = (c.alternativas || []).length
? '<p class="muted" style="font-size:12.5px;margin:10px 0 0">O agente também achou: ' +
c.alternativas.slice(0, 3).map(function (t) {
return '<b>' + Util.esc(t.codigo) + '</b> ' + Util.esc(String(t.descricao).slice(0, 52));
}).join(' · ') + '</p>'
: '';
if (h.tipo === "oficial") {
k = (o ? m("check") : m("alerta")) +
(o ? " Esta composição já existe na base, com preço"
: " O mais parecido que achei já existe na base, com preço");
l = p +
'<p style="margin:0 0 10px;font-size:13.5px">Você pediu <b>' + Util.esc(d) + '</b>. ' +
'A base do estado traz, como ' + (o ? 'correspondência' : 'candidato mais próximo') + ':</p>' +
'<div style="border:1px solid var(--borda);border-radius:8px;padding:10px 12px;margin-bottom:10px">' +
'<div style="font-size:13.5px"><b>' + Util.esc(h.codigo) + '</b> — ' +
Util.esc(String(h.descricao).slice(0, 120)) + '</div>' +
'<div style="font-size:15px;margin-top:4px"><b>' + Util.fmtMoeda(h.preco) + '</b> / ' +
Util.esc(h.unidade || "un") + '</div></div>' +
'<p class="muted" style="font-size:12.5px;margin:0">Usar a oficial vale mais que copiá-la: ' +
'ela se atualiza sozinha na próxima competência, e o código é o que a auditoria reconhece. ' +
'A cópia congela o preço de hoje num código próprio.</p>' + q;
if (typeof e.aoUsarOficial === "function") {
j.push({ texto: m("check") + " Usar a " + h.codigo, classe: "primary", onClick: function () {
UI.fecharModal();
var t = e.aoUsarOficial(h, c);
if (t === false) { g.verInsumos(String(h.codigo)); return; }
UI.toast("Composição oficial " + h.codigo + " aplicada (" +
Util.fmtMoeda(h.preco) + "/" + (h.unidade || "un") + ").", "ok");
} });
} else {
var r = !!(g.orcAtual && g._addItemEtapaId
&& typeof g.escolherItemSinapi === "function");
j.push({ texto: m("buscar") + " Ver os insumos", classe: "ghost", onClick: function () {
UI.fecharModal(); g.verInsumos(String(h.codigo));
} });
if (r) {
j.push({ texto: m("check") + " Lançar a " + h.codigo + " no orçamento",
classe: "primary", onClick: function () {
UI.fecharModal();
g.escolherItemSinapi(String(h.codigo) + "|SINAPI");
} });
}
}
} else {
var s = h.faltam.length;
k = m("alerta") + " A base tem esta composição — falta preço de " + s + " insumo" + (s > 1 ? "s" : "");
l = p +
'<p style="margin:0 0 10px;font-size:13.5px">A composição <b>' + Util.esc(h.codigo) + '</b> — ' +
Util.esc(String(h.descricao).slice(0, 110)) + ' — existe na base analítica com os ' +
'<b>coeficientes oficiais</b>. O que a CAIXA não publica é o custo, porque ' +
(s > 1 ? 'estes insumos não têm' : 'este insumo não tem') + ' coleta de preço neste estado:</p>' +
'<ul style="margin:0 0 10px;padding-left:18px;font-size:13px;line-height:1.65">' +
h.faltam.slice(0, 6).map(function (t) {
return '<li><b>' + Util.esc(t.codigo) + '</b> ' + Util.esc(String(t.descricao).slice(0, 70)) +
(t.coeficiente ? ' <span class="muted">(' + Util.fmtNum(t.coeficiente, 4) + ' ' +
Util.esc(t.unidade || "") + ' por ' + Util.esc(h.unidade || "un") + ')</span>' : '') +
'</li>';
}).join("") +
(s > 6 ? '<li class="muted">…e mais ' + (s - 6) + '</li>' : '') +
'</ul>' +
'<p class="muted" style="font-size:12.5px;margin:0">Informar a sua cotação devolve a composição ' +
'<b>inteira</b>, com a produtividade medida em campo que ninguém reproduz montando à mão — ' +
'e o preço passa a valer em toda composição que use o mesmo insumo.</p>' +
'<p style="font-size:12.5px;margin:10px 0 0;border-left:3px solid var(--borda);padding-left:9px">' +
'<b>São dois passos:</b> informe o preço na tela que abre e depois volte aqui em ' +
'<b>Criar minha versão</b> — é ela que remonta a composição com os coeficientes ' +
'oficiais e o preço que você acabou de dar. Cotar sozinho não faz o item aparecer ' +
'na busca, porque a base do estado continua sem publicar esta composição.</p>' +
q;
j.push({ texto: m("editar") + " Cotar os insumos", classe: "primary", onClick: function () {
UI.fecharModal(); g.verInsumos(String(h.codigo));
} });
}
UI.modal(k, l, j);
},
elaborarComposicao: function (c, d) {
var e = this, f = d || {};
var g = String(c || "").trim();
if (!g) { UI.toast("Descreva o serviço para o agente elaborar.", "erro"); return; }
var h = function () {
var k = ComposicaoPropria.elaborar(g, {
analitico: Analitico.todos(),
resolve: function (r, s) { return e._cpResolve(r, s); },
precoOficial: function (r) { return e._cpPrecoOficial(r); },
codigosExistentes: e._cpCodigosExistentes(),
unidade: f.unidade || "", grupo: f.grupo || ""
});
if (!k.ok) {
UI.modal((typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") + " Não consegui elaborar esta composição",
'<p style="font-size:13px">' + Util.esc(k.erro) + '</p>' +
((k.alternativas || []).length
? '<p class="muted" style="font-size:12.5px">O mais próximo que achei foi: ' +
k.alternativas.map(function (r) { return "<b>" + Util.esc(r.codigo) + "</b> " + Util.esc(String(r.descricao).slice(0, 60)); }).join(" · ") + '</p>'
: "") +
'<p class="muted" style="font-size:12px">O agente monta a partir de composição oficial parecida — ele não inventa insumo nem coeficiente. Sem base próxima, o caminho é montar à mão.</p>',
[
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); if (f.aoFechar) f.aoFechar(); } },
{ texto: "Montar à mão", classe: "primary", onClick: function () {
UI.fecharModal(); e.criarComposicao(true);
e._cp.comp.descricao = g;
if (f.etapa) { e._cp.addNaEtapa = f.etapa; e._cp.addNaSub = f.sub || ""; }
e._cpRender();
} }
]);
return;
}
var l = (k.alternativas || [])[0];
var m = l && (k.referencia.score - l.score) < 0.12;
var n = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "";
if (!m || !n || f.semIA) { i(k); return; }
var o = (e._elabReq = (e._elabReq || 0) + 1);
var p = function (r) { if (o === e._elabReq) i(r); };
var q = null;
try { q = new AbortController(); setTimeout(function () { try { q.abort(); } catch (r) {} }, 6000); } catch (r) {}
fetch(n + "/ia/composicao", {
method: "POST", signal: q ? q.signal : undefined,
headers: { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") },
body: JSON.stringify({
descricao: g,
candidatas: [k.referencia].concat(k.alternativas || []).map(function (r) {
return { codigo: r.codigo, descricao: r.descricao, unidade: r.unidade };
})
})
}).then(function (r) { return r.json(); }).then(function (r) {
var s = ComposicaoPropria.aplicarReforcoIA(k, (r && r.resultado) || r);
if (s.trocarPara) {
var t = ComposicaoPropria.elaborar(g, {
analitico: Analitico.todos(),
resolve: function (u, v) { return e._cpResolve(u, v); },
precoOficial: function (u) { return e._cpPrecoOficial(u); },
codigosExistentes: e._cpCodigosExistentes(),
unidade: f.unidade || "", grupo: f.grupo || "",
forcarReferencia: s.trocarPara.codigo
});
if (t.ok) { t.viaIA = true; if (s.descricaoSugerida) t.comp.descricao = s.descricaoSugerida; p(t); return; }
}
if (s.descricaoSugerida) { k.comp.descricao = s.descricaoSugerida; k.viaIA = true; }
p(k);
}).catch(function () { p(k); });
return;
};
var i = function (k) {
if (k.rota && (k.rota.tipo === "oficial" || k.rota.tipo === "cotar")
&& !f.rotaJaDecidida) {
e._cpOferecerRota(k, g, f, i);
return;
}
e.criarComposicao(true);
var l = e._cp.comp;
l.codigo = k.comp.codigo; l.descricao = k.comp.descricao; l.unidade = k.comp.unidade;
l.grupo = k.comp.grupo; l.maoDeObra = k.comp.maoDeObra; l.metodo = k.comp.metodo;
l.observacao = k.comp.observacao; l.insumos = k.comp.insumos;
e._cp.referencia = { codigo: k.referencia.codigo, descricao: k.referencia.descricao };
e._cp.passo = 2;
if (f.etapa) { e._cp.addNaEtapa = f.etapa; e._cp.addNaSub = f.sub || ""; }
e._cpRender();
UI.toast("Composição " + l.codigo + " elaborada a partir da " + k.referencia.codigo +
" (" + Util.fmtMoeda(k.custo.total) + "/" + l.unidade + ") — " +
(k.aviso || "confira os coeficientes e grave."),
(k.confianca === "alta" && !(k.rota && k.rota.tipo === "calculada")) ? "ok" : "erro");
};
if (typeof Analitico !== "undefined" && Analitico.carregado) { h(); return; }
var j = this._prepararAnalitico();
UI.loading("Carregando a base analítica para o agente…");
Analitico.carregarArquivo(j.alts)
.then(function () { UI.loadingFim(); h(); })
.catch(function () { UI.loadingFim(); UI.toast("Não consegui carregar o detalhamento — o agente precisa dele para não inventar coeficiente.", "erro"); });
},
criarComposicaoDaBusca: function (c) {
var d = this._addItemEtapaId || null, e = this._addItemSubId || "";
this.criarComposicao(true);
this._cp.comp.descricao = String(c || "").trim();
this._cp.addNaEtapa = d;
this._cp.addNaSub = e;
this._cpRender();
},
criarInsumoDaBusca: function (c) {
var d = this, e = this._addItemEtapaId || null, f = this._addItemSubId || "";
var g = (typeof Gestao !== "undefined" && Gestao._insumoProprioCampos)
? Gestao._insumoProprioCampos("bsi", false)
: '<div class="field"><label>Descrição *</label><input id="bsi-desc"></div><div class="row"><div class="field" style="max-width:110px"><label>Unidade *</label><input id="bsi-und" value="un"></div><div class="field"><label>Preço (R$)</label><input id="bsi-preco"></div></div><select id="bsi-cat" style="display:none"><option value="MAT" selected>MAT</option></select>';
UI.modal("Cadastrar insumo próprio", '<p class="muted" style="font-size:12px">Material/serviço que não está nas bases oficiais. Ganha código <b>PROP</b>, entra nas buscas e, se houver preço, já entra na planilha.</p>' + g, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar" + (e ? " e adicionar à planilha" : ""), classe: "success", onClick: function () {
var i = (typeof Gestao !== "undefined" && Gestao._insumoProprioColeta) ? Gestao._insumoProprioColeta("bsi")
: { descricao: (UI.el("bsi-desc") || {}).value || "", unidade: (UI.el("bsi-und") || {}).value || "un", categoria: "MAT", preco: Util.num((UI.el("bsi-preco") || {}).value) };
var j = d.salvarInsumoProprio(i);
if (!j) return;
if (e && d.orcAtual && (d.orcAtual.etapas || []).some(function (k) { return k.id === e; })) {
d.expandirEtapa(e, f);
if (Orcamento.totais(d.orcAtual).qtdItens >= Auth.limite("limiteItensPorOrcamento")) {
UI.toast("Insumo salvo, mas não entrou na planilha: limite de itens do plano atingido.", "erro");
} else {
Orcamento.addItem(d.orcAtual, e, { codigo: j.codigo, descricao: j.descricao, unidade: j.unidade, custoUnitario: j.custoUnitario, custoMO: j.custoMO, custoMAT: j.custoMAT, custoEQ: j.custoEQ, baseFonte: "PROPRIA" }, 1, f);
d.persistir(); d.render();
}
}
UI.fecharModal();
} }
]);
var h = UI.el("bsi-desc"); if (h) { h.value = String(c || "").trim(); h.focus(); }
},
_licPropriasDoOrgao: function (c) {
if (!c || typeof Licitacao === "undefined" || !Licitacao.ativo || !Licitacao.ativo(c)) return [];
var d = Licitacao.cfg(c) || {};
if (!d.certamepro) return [];
var e = String(c.numero || d.certame || c.id || "").split(/[_\s]/)[0].trim().slice(0, 24);
if (!e) return [];
var f = this, g = Auth.empresaId(), h = {};
try {
(Store.lerBasesExtras(g) || []).forEach(function (k) {
if (String(k.fonte).toUpperCase() === "PROPRIA") (k.dados || []).forEach(function (l) { h[String(l.codigo).trim().toLowerCase()] = l; });
});
} catch (k) { return []; }
var i = (Licitacao.identificacao && Licitacao.identificacao(c)) || {};
var j = [];
(c.etapas || []).forEach(function (k) {
var l = function (m) {
if (!m || !m.codigo || m.codigo === "—" || !Array.isArray(m.insumos) || !m.insumos.length) return;
var n = String(m.baseFonte || m.origem || "").toUpperCase().trim();
if (Orcamento.ehSinapi(n) || (n && n !== "PROPRIA" && n !== "PROPRIO" && n !== "OUTRA")) return;
var o = f._composicaoDoOrgao(m);
var p = o.insumos.map(function (t) {
return { codigo: t.codigo, descricao: t.descricao, unidade: t.unidade, coeficiente: t.coeficiente, custoUnitario: t.custoUnitario,
categoria: t.categoria, tipo: t.tipo, fonte: t.fonte || "ORGAO", memoria: "" };
});
var q = String(m.codigo).trim() + " · " + e;
var r = {
codigo: q, codigoSecundario: String(m.codigo).trim(), descricao: o.descricao, unidade: String(o.unidade || "").toLowerCase(),
custoUnitario: Util.num(m.custoUnitario), custoMO: o.custoMO, custoMAT: o.custoMAT, custoEQ: o.custoEQ, tipoItem: "composicao",
origem: "PROPRIA", grupo: "Composições do órgão", metodo: "orgao", modeloRef: "ORGAO", maoDeObra: o.custoMO > 0,
observacao: "Composição do órgão (analítico do edital" + (m.composicaoOrgao && m.composicaoOrgao.pagina ? ", p. " + m.composicaoOrgao.pagina : "") + ")" +
(i.orgao ? " — " + i.orgao : "") + (i.processo ? ", processo " + i.processo : "") +
". Preço do órgão: " + Util.fmtMoeda(Util.num(m.custoUnitario)) + ". Copiada sozinha ao abrir o orçamento.",
referenciaCodigo: String(m.codigo).trim(), insumos: p
};
var s = h[q.toLowerCase()];
if (s && JSON.stringify(s.insumos || []) === JSON.stringify(p) && Util.num(s.custoUnitario) === r.custoUnitario && s.descricao === r.descricao) return;
r.criadoEm = (s && s.criadoEm) || Util.agoraISO();
r.criadoPor = (s && s.criadoPor) || ((typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : "");
j.push(r);
};
(k.itens || []).forEach(l);
});
if (!j.length) return [];
this._propriaGravarVarios(j);
UI.toast(j.length + " composição(ões) do órgão copiada(s) para Minhas composições: " + j.map(function (k) { return k.codigo; }).slice(0, 4).join(", ") +
(j.length > 4 ? "…" : "") + ". O preço dos itens não muda.", "ok", 9000);
return j.map(function (k) { return k.codigo; });
},
_composicaoDoOrgao: function (c) {
var d = function (h) { h = String(h || "").toUpperCase(); return (h === "MO" || h === "MAT" || h === "EQ") ? h : "MAT"; };
var e = (c.insumos || []).filter(function (h) { return h && typeof h === "object"; }).map(function (h) {
var i = Util.num(h.coeficiente), j = Util.num(h.custoUnitario);
return { tipo: String(h.tipo || "").toUpperCase() === "COMPOSICAO" ? "COMPOSICAO" : "INSUMO", codigo: String(h.codigo == null ? "" : h.codigo),
descricao: String(h.descricao || ""), unidade: String(h.unidade || ""), coeficiente: i, custoUnitario: j,
custoTotal: h.custoTotal != null ? Util.num(h.custoTotal) : i * j, categoria: d(h.categoria), fonte: String(h.fonte || "") };
});
var f = function (h) { return e.filter(function (i) { return i.categoria === h; }).reduce(function (i, j) { return i + j.custoTotal; }, 0); };
var g = c.composicaoOrgao || {};
return { codigo: String(c.codigo || ""), descricao: String(g.descricao || c.descricao || ""), unidade: String(g.unidade || c.unidade || ""),
grupo: "Composição do órgão", fonte: "ORGAO", custoUnitario: Util.num(c.custoUnitario),
custoMO: f("MO"), custoMAT: f("MAT"), custoEQ: f("EQ"), insumos: e };
},
criarVersaoPropria: function (c, d, e) {
var f = this;
var g = String(d || "").toUpperCase();
var h = !e && !!(g && typeof AnaliticoBases !== "undefined" && AnaliticoBases.suporta(g));
var i = e || (h ? AnaliticoBases.obter(g, String(c))
: ((typeof Analitico !== "undefined") ? Analitico.obter(String(c)) : null));
if (!i) { UI.toast("Detalhamento de " + c + " não está carregado — abra o " + (typeof Icones !== "undefined" ? Icones.get("buscar", 15) : "") + " Insumos primeiro.", "erro"); return; }
this.criarComposicao(true);
var j = ComposicaoPropria.daReferencia(i, { fonte: e ? (i.fonte || "ORGAO") : (h ? g : "SINAPI"), resolve: function (l, m) { return f._cpResolve(l, m); } });
var k = this._cp.comp;
k.descricao = String(i.descricao || "");
k.unidade = String(j.unidade || "").toLowerCase();
k.grupo = ComposicaoPropria.grupoDoCriador(j.grupo);
k.maoDeObra = j.maoDeObra;
k.insumos = j.insumos;
k.observacao = j.observacao;
this._cp.referencia = i;
this._cp.passo = 2;
this._cpRender();
UI.toast("Estrutura da " + i.codigo + " copiada — ajuste os coeficientes e grave como SUA composição (código próprio).", "ok");
},
abrirEscopo: function () {
if (!Auth.podeUsar("escopoIA")) { UI.toast("Escopo Inteligente é recurso PRO.", "erro"); return; }
if (!Sinapi.carregado) { UI.toast("Base SINAPI ainda carregando…", "erro"); return; }
var c = this;
this._escopo = null;
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("escopo", 15) : "") + " Escopo Inteligente", UI.renderEscopoEntrada(), [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }
]);
setTimeout(function () { var d = UI.el("esc-txt"); if (d) d.focus(); }, 50);
},
escopoSugerir: function () {
var c = UI.el("esc-aux"), d = (UI.el("esc-txt") || {}).value || "";
if (!c) return;
var e = (UI.el("esc-nivel") || {}).value || "padrao";
var f = Escopo.auxiliaresPara(d, e);
if (!f.length) {
c.innerHTML = '<div class="muted" style="font-size:12px;margin-bottom:6px">' +
(e === "enxuto" ? "Nível enxuto: nenhum complemento é sugerido."
: "Nenhum complemento a sugerir para o que está escrito.") + '</div>';
return;
}
this._escAux = f;
c.innerHTML = '<div class="card" style="padding:9px 12px;margin-bottom:8px">' +
'<div class="flex between" style="margin-bottom:6px"><b style="font-size:12.5px">A boa técnica também pede:</b>' +
'<button type="button" class="btn sm ghost" data-acao="escopo-aux-nenhum">Desmarcar todos</button></div>' +
f.map(function (g, h) {
return '<label style="display:block;cursor:pointer;padding:3px 0;font-size:12.5px">' +
'<input type="checkbox" class="esc-aux-ck" data-i="' + h + '" checked> <b>' + Util.esc(g.termo) + '</b>' +
' <span class="muted">— ' + Util.esc(g.porque) + '</span></label>';
}).join("") +
'<button type="button" class="btn sm success" data-acao="escopo-aux-add" style="margin-top:6px">Somar ao escopo</button></div>';
},
escopoAuxNenhum: function () {
Array.prototype.forEach.call(document.querySelectorAll(".esc-aux-ck"), function (c) { c.checked = false; });
},
escopoAuxAdd: function () {
var c = UI.el("esc-txt"); if (!c || !this._escAux) return;
var d = [];
Array.prototype.forEach.call(document.querySelectorAll(".esc-aux-ck"), function (e) {
if (e.checked) { var f = b._escAux[+e.getAttribute("data-i")]; if (f) d.push(f.termo); }
});
if (!d.length) { UI.toast("Nenhum complemento marcado.", "erro"); return; }
c.value = String(c.value || "").replace(/\s*$/, "") + "\n" + d.join("\n");
UI.el("esc-aux").innerHTML = "";
this._escAux = null;
UI.toast(d.length + " complemento(s) somado(s) ao escopo — revise antes de analisar.", "ok");
c.focus();
},
escopoDocumento: function () {
var c = this;
var d = document.createElement("input");
d.type = "file"; d.accept = ".dxf,.pdf,.dwg"; d.style.display = "none";
d.onchange = function () {
var e = d.files && d.files[0]; if (!e) return;
var f = String(e.name || "").toLowerCase();
if (/\.dwg$/.test(f)) {
UI.modal((typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") + " DWG não dá para ler aqui",
'<p style="font-size:13px">O <b>DWG</b> é um formato fechado da Autodesk — nenhum navegador lê sem o AutoCAD instalado. ' +
'Prometer que lê e falhar depois seria pior do que dizer isto agora.</p>' +
'<p class="muted" style="font-size:12.5px">No AutoCAD: <b>Salvar como → DXF</b>. ' +
'O DXF sai do mesmo desenho, com as mesmas etiquetas de ambiente — e esse eu leio.</p>',
[{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
var g = function (i, j) {
if (!i.ok) { UI.toast(i.erro, "erro"); return; }
var k = UI.el("esc-txt"); if (!k) return;
var l = String(k.value || "").trim();
k.value = (l ? l + "\n" : "") + i.texto;
UI.toast(i.ambientes.length + " ambiente(s) do " + j + " · " +
Util.fmtNum(i.total, 2) + " m² no total — escolha o serviço de cada um e analise.", "ok");
k.focus();
};
if (/\.dxf$/.test(f)) {
var h = new FileReader();
h.onload = function () {
try {
var i = DXF.parse(String(h.result));
g(Escopo.daPlantaDXF(i), "desenho");
} catch (j) { UI.toast("Não consegui ler o DXF: " + ((j && j.message) || j), "erro"); }
};
h.onerror = function () { UI.toast("Falha ao ler o arquivo.", "erro"); };
h.readAsText(e);
return;
}
if (typeof Gestao === "undefined" || !Gestao._pdfTexto) { UI.toast("Leitor de PDF indisponível.", "erro"); return; }
UI.toast("Lendo o PDF…", "ok");
Gestao._pdfTexto(e, function (i) {
if (!i) { UI.toast("Não consegui extrair texto deste PDF — se for uma imagem escaneada, não há texto para ler.", "erro"); return; }
g(Escopo.deTextos(String(i).split(/\r?\n/)), "documento");
});
};
document.body.appendChild(d); d.click(); setTimeout(function () { try { d.remove(); } catch (e) {} }, 0);
},
escopoMemorial: function () {
var c = document.createElement("input");
c.type = "file"; c.accept = ".docx,.pdf"; c.style.display = "none";
c.onchange = function () {
var d = c.files && c.files[0]; if (!d) return;
if (typeof CplproTpl === "undefined" || !CplproTpl.memorialParaEscopo) { UI.toast("Leitor de memorial indisponível.", "erro"); return; }
UI.toast("Lendo o memorial…", "ok");
var e = function (h) {
if (!h.ok) { UI.toast(h.erro, "erro"); return; }
var i = UI.el("esc-txt"); if (!i) return;
i.value = h.texto;
UI.toast("Memorial trazido (" + h.texto.length + " caracteres) — revise e gere. A cobrança só vem ao gerar.", "ok");
i.focus();
};
var f = function (h) { Gestao._pdfTexto(d, h); };
if (/\.pdf$/i.test(d.name)) { CplproTpl.memorialParaEscopo(d.name, null, null, (typeof Gestao !== "undefined" && Gestao._pdfTexto) ? f : null).then(e); return; }
var g = new FileReader();
g.onload = function () {
var h = (typeof DecompressionStream === "undefined" || typeof Response === "undefined") ? null : function (i) { var j = new DecompressionStream("deflate-raw"); return new Response(new Blob([i]).stream().pipeThrough(j)).arrayBuffer().then(function (k) { return new Uint8Array(k); }); };
CplproTpl.memorialParaEscopo(d.name, new Uint8Array(g.result), h, null).then(e);
};
g.onerror = function () { UI.toast("Falha ao ler o arquivo.", "erro"); };
g.readAsArrayBuffer(d);
};
document.body.appendChild(c); c.click(); setTimeout(function () { try { c.remove(); } catch (d) {} }, 0);
},
escopoPlanilha: function () {
var c = this;
var d = document.createElement("input");
d.type = "file"; d.accept = ".xlsx,.xls,.csv"; d.style.display = "none";
d.onchange = function () {
var e = d.files && d.files[0]; if (!e) return;
UI.toast("Lendo a planilha…", "ok");
c._lerPlanilha(e, function (f, g) {
if (g || !f) { UI.toast("Não consegui ler: " + (g || "vazia"), "erro"); return; }
var h = Escopo.daMatriz(f);
if (!h.ok) { UI.toast(h.erro, "erro"); return; }
var i = UI.el("esc-txt"); if (!i) return;
var j = String(i.value || "").trim();
i.value = (j ? j + "\n" : "") + h.texto;
UI.toast(h.linhas.length + " serviço(s) trazido(s) da planilha" +
(h.ignoradas ? " (" + h.ignoradas + " linha(s) de total/cabeçalho ignorada(s))" : "") +
" — revise antes de analisar.", "ok");
i.focus();
});
};
document.body.appendChild(d); d.click(); setTimeout(function () { try { d.remove(); } catch (e) {} }, 0);
},
analisarEscopo: function () {
var c = (UI.el("esc-txt") || {}).value || "";
if (!Util.naoVazio(c)) { UI.toast("Cole o escopo primeiro.", "erro"); return; }
this._escopo = Escopo.analisar(c, { excluirFontes: this._fontesExcluidas() });
if (!this._escopo.length) { UI.toast("Nenhuma linha reconhecida.", "erro"); return; }
var d = this;
var e = UI.renderEscopoResultado(this._escopo, this.orcAtual.etapas);
var f = UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("escopo", 15) : "") + " Escopo Inteligente — revisão", e, [
{ texto: "Voltar", classe: "ghost", onClick: function () { d.abrirEscopo(); } },
{ texto: "Adicionar selecionados", classe: "success", onClick: function () { d.confirmarEscopo(); } }
]);
var g = f.querySelector(".modal"); if (g) g.style.maxWidth = "920px";
},
confirmarEscopo: function () {
var c = this._escopo || [], d = this;
var e = (UI.el("esc-etapa") || {}).value;
var f = e === "__por_ia__";
var g = e === "__por_categoria__";
if (e === "__nova__") {
Orcamento.addEtapa(this.orcAtual, "Escopo Importado");
e = this.orcAtual.etapas[this.orcAtual.etapas.length - 1].id;
}
var h = {};
function i(s, t) {
if (!f && !g) return e;
var u;
if (f) u = String(s.etapaSugerida || "Escopo").trim() || "Escopo";
else {
var v = (typeof Cronograma !== "undefined" && Cronograma.classificar)
? (Cronograma.classificar(s.textoOriginal) || (t && Cronograma.classificar(t.descricao)))
: null;
u = v ? v.nome : "Serviços Gerais";
}
if (h[u]) return h[u];
var w = d.orcAtual.etapas.filter(function (y) { return String(y.nome || "").toLowerCase() === u.toLowerCase(); })[0];
if (w) { h[u] = w.id; return w.id; }
Orcamento.addEtapa(d.orcAtual, u);
var x = d.orcAtual.etapas[d.orcAtual.etapas.length - 1];
h[u] = x.id; return x.id;
}
var j = 0, k = 0, l = Auth.limite("limiteItensPorOrcamento");
for (var m = 0; m < c.length; m++) {
var n = c[m];
if (n.escolhido < 0 || !n.candidatos[n.escolhido]) { k++; continue; }
if (Orcamento.totais(this.orcAtual).qtdItens >= l) { UI.toast("Limite de itens do plano atingido.", "erro"); break; }
var o = n.candidatos[n.escolhido];
var p = Util.clone(o.item);
p.baseFonte = o.fonte || "SINAPI";
var q = i(n, p);
Orcamento.addItem(this.orcAtual, q, p, n.quantidade);
this.expandirEtapa(q);
j++;
}
this._escopoIA = false;
var r = this.persistir(); UI.fecharModal(); this.render();
if (this._gravou(r)) UI.toast(j + " itens adicionados" + (k ? " · " + k + " pendentes ignorados" : "") + ".", "ok");
},
analisarEscopoIA: function () {
var c = (UI.el("esc-txt") || {}).value || "";
if (!Util.naoVazio(c)) { UI.toast("Cole a descrição da obra primeiro.", "erro"); return; }
var d = this, e = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "http://localhost:3041";
this._escBack = e;
var f = (this._escReq = (this._escReq || 0) + 1);
var g = this.orcAtual ? this.orcAtual.id : "";
var h = function () {
return f === d._escReq && d.orcAtual && d.orcAtual.id === g;
};
var i = function (j) { var k = document.getElementById("ui-loading"), l = k && k.firstElementChild, m = l && l.lastChild; if (m && m.nodeType === 3) m.nodeValue = j; };
this._escopoComPagamento({ texto: c }, function (j) {
var k = {};
UI.loading("Estruturando o escopo com a IA…", { botao: { rotulo: "Parar a IA e analisar linha a linha", aoClicar: function () { if (k.parar) k.parar(); } } });
d._escopoEstruturar(c, function (l, m) { i("Estruturando o escopo com a IA — parte " + (l + 1) + " de " + m + "…"); }, j, k)
.then(function (l) {
UI.loadingFim();
if (!h()) { UI.toast("O escopo estruturado pela IA foi descartado: você saiu do orçamento que o pediu.", "erro"); return; }
d._escopo = l.linhas;
if (!d._escopo.length) { UI.toast("Nenhum serviço reconhecido no texto.", "erro"); return; }
d._escopoIA = true;
var m = d._escopo.filter(function (n) { return n.escolhido > -1; }).length;
UI.toast("✅ " + d._escopo.length + " serviços estruturados (" + m + " com sugestão)" +
(l.semIA ? " · " + l.semIA + " de " + l.blocos + " parte(s) " + (l.parado ? "analisadas linha a linha porque você parou a IA" : "sem resposta da IA foram analisadas linha a linha") : "") +
". Use " + (typeof Icones !== "undefined" ? Icones.get("alvo", 15) : "") + " Refinar ou Gerar tudo sem pendência.", l.semIA ? "erro" : "ok");
d._mostrarEscopoResultado(0);
})
.catch(function (l) { UI.loadingFim(); console.error("[Escopo IA] FALHOU:", l); UI.toast("Escopo IA falhou: " + (l && l.message ? l.message : l) + " — confira a internet e a licença. Detalhe no Console (F12).", "erro"); });
});
},
_casarEscopoIA: function (c) {
var d = this._escopo || [];
var e = d.filter(function (j) {
return j.candidatos && j.candidatos.length && !j.refinadoIA
&& !j.decididoPeloUsuario;
});
var f = { refinados: 0, limite: false, restam: 0 };
if (!e.length) return Promise.resolve(f);
var g = 6, h = [];
for (var i = 0; i < e.length; i += g) h.push(e.slice(i, i + g));
return h.reduce(function (j, k) {
return j.then(function () {
if (f.limite) return;
var l = k.map(function (m) {
return { descricao: m.textoOriginal, unidade: m.unidade || "", candidatos: m.candidatos.slice(0, 2).map(function (n) { return { codigo: n.item.codigo, descricao: String(n.item.descricao || "").slice(0, 70), unidade: n.item.unidade }; }) };
});
return fetch(c + "/ia/casar", { method: "POST", headers: { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") }, body: JSON.stringify({ itens: l }) })
.then(function (m) { return m.json().then(function (n) { return { status: m.status, j: n }; }, function () { return { status: m.status, j: {} }; }); })
.then(function (m) {
var n = m.j;
if (!n.ok && /rate limit|429|too large|413/i.test(String(n.error || ""))) { f.limite = true; return; }
if (!n.ok || !n.escolhas) return;
n.escolhas.forEach(function (o) {
var p = k[o.i]; if (!p) return; p.refinadoIA = true;
if (!o.codigo) { p.escolhido = -1; return; }
var q = -1;
for (var r = 0; r < p.candidatos.length; r++) { if (String(p.candidatos[r].item.codigo) === String(o.codigo)) { q = r; break; } }
p.escolhido = q; if (q >= 0) f.refinados++;
});
}, function () { });
});
}, Promise.resolve()).then(function () {
f.restam = d.filter(function (j) { return j.candidatos && j.candidatos.length && !j.refinadoIA && !j.decididoPeloUsuario; }).length;
return f;
});
},
refinarEscopoCasar: function () {
var c = this, d = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "http://localhost:3041";
var e = (this._escReq = (this._escReq || 0) + 1);
var f = this.orcAtual ? this.orcAtual.id : "";
UI.toast("" + (typeof Icones !== "undefined" ? Icones.get("alvo", 15) : "") + " Refinando os matches com a IA…", "ok");
this._casarEscopoIA(d).then(function (g) {
if (e !== c._escReq || !c.orcAtual || c.orcAtual.id !== f) {
UI.toast("O refino da IA foi descartado: você saiu do orçamento que o pediu.", "erro"); return;
}
var h = g.refinados + " serviços refinados pela IA.";
if (g.limite) h += " ⏳ Limite da IA grátis/min atingido — restam " + g.restam + ", clique de novo daqui ~1 min.";
UI.toast(h, g.limite ? "erro" : "ok");
c._mostrarEscopoResultado(g.refinados);
});
},
_mostrarEscopoResultado: function (c) {
var d = this;
var e = UI.renderEscopoResultado(this._escopo, this.orcAtual.etapas);
var f = UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("escopo", 15) : "") + " Escopo (IA) — revisão · " + this._escopo.length + " serviços" + (c ? " · 🎯 " + c + " confirmados pela IA" : ""), e, [
{ texto: "Voltar", classe: "ghost", onClick: function () { d.abrirEscopo(); } },
{ texto: "Adicionar selecionados", classe: "success", onClick: function () { d.confirmarEscopo(); } }
]);
var g = f.querySelector(".modal"); if (g) g.style.maxWidth = "940px";
},
gerarProposta: function () {
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (!Auth.podeUsar("proposta")) { UI.toast("Proposta Comercial é recurso PRO.", "erro"); return; }
if (!this._licEmpresaOk) {
var c = this;
if (this._licGuardaEmpresaConta(this.orcAtual, function () { c._licEmpresaOk = true; try { c.gerarProposta(); } finally { c._licEmpresaOk = false; } })) return;
}
var d = Proposta.validar(this.orcAtual);
if (!d.ok && typeof OrcGuiaUI !== "undefined" && OrcGuiaUI.ativa()) { OrcGuiaUI.quadroFalta(this, this.orcAtual, d); return; }
if (!d.ok) {
var e = d.escopoTodoOpcional && d.faltando.length === 1;
UI.toast("Faltam dados: " + d.faltando.join(", ") + "." + (e ? "" : " Abra " + (typeof Icones !== "undefined" ? Icones.get("ajustes", 15) : "") + " Dados."), "erro");
return;
}
try {
if (typeof Empresa !== "undefined" && !Empresa.logo()) UI.toast("Sem logo em " + (typeof Icones !== "undefined" ? Icones.get("ajustes", 15) : "") + " Empresa — a capa sai com [LOGO]. Suba o logo p/ proposta 100% profissional.", "erro");
var f = this.orcAtual.comercial || {};
if (!Util.naoVazio(f.apresentacao)) UI.toast("Apresentação em " + (typeof Icones !== "undefined" ? Icones.get("ajustes", 15) : "") + " Dados vazia — saiu o texto padrão. Personalize p/ este cliente.", "erro");
} catch (m) {}
var g = this;
var h = [];
try { if (typeof OrcGuiaUI !== "undefined") OrcGuiaUI.semearModelos(); } catch (m) {}
try {
if (typeof PropTpl !== "undefined" && typeof Store !== "undefined") {
h = Store.listar(Auth.empresaId(), "prop_modelos") || [];
}
} catch (m) { h = []; }
if (!h.length) { this._propostaClassica(); return; }
var i = "";
try { i = Proposta.clienteIdDoOrcamento(this.orcAtual); } catch (m) {}
var j = null;
try { j = (typeof Gestao !== "undefined" && Gestao.propModeloPara) ? Gestao.propModeloPara(i) : null; } catch (m) {}
var k = j ? j.id : "";
var l = function (m) {
var n = document.querySelector('input[name="opl"]:checked');
var o = n ? n.value : "";
try { if (typeof OrcGuiaUI !== "undefined" && OrcGuiaUI.ativa()) OrcGuiaUI.guardarDeclaracoes(g); } catch (p) {}
UI.fecharModal();
if (!o) { g._propostaClassica(m); return; }
g._propostaPorModelo(o, m);
};
UI.modal("Com qual desenho?",
(typeof OrcGuiaUI !== "undefined" && OrcGuiaUI.ativa()) ? OrcGuiaUI.htmlEscolhaModelo(g, g.orcAtual, h, k) :
'<p class="muted">O conteúdo e os preços são os mesmos; muda o layout do papel. <b>Gerar</b> abre para imprimir ou salvar em PDF; <b>Word</b> baixa o .docx com o texto editável.</p>'
+ '<label style="display:flex;gap:9px;align-items:flex-start;padding:9px;border:1px solid var(--linha);border-radius:5px;margin-bottom:7px;cursor:pointer">'
+ '<input type="radio" name="opl" value=""' + (k ? "" : " checked") + ' style="margin-top:3px">'
+ "<span><b>Documento padrão do sistema</b><br><span class=\"muted\" style=\"font-size:12.5px\">Capa, apresentação, escopo, metodologia, condições e assinatura.</span></span></label>"
+ h.map(function (m) {
var n = PropTpl.modelo(m);
return '<label style="display:flex;gap:9px;align-items:flex-start;padding:9px;border:1px solid var(--linha);border-radius:5px;margin-bottom:7px;cursor:pointer">'
+ '<input type="radio" name="opl" value="' + Util.esc(m.id) + '"' + (m.id === k ? " checked" : "") + ' style="margin-top:3px">'
+ "<span><b>" + Util.esc(n.nome) + "</b>"
+ (m.id === k ? ' <span class="g-pill" style="background:#16a34a22;color:#16a34a;font-weight:700;font-size:10.5px">sugerido</span>' : "")
+ '<br><span class="muted" style="font-size:12.5px">' + Util.esc(n.descricao || (n.paginas.length + " páginas")) + "</span></span></label>";
}).join(""),
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Gerar em Word", classe: "", onClick: function () { l({ word: true }); } },
{ texto: "Gerar", classe: "primary", onClick: function () { l(null); } }
]);
try { if (typeof MorUI !== "undefined") { MorUI._escutarDoc(); MorUI.injetarChaveBdi(g.orcAtual); } } catch (m) {}
},
_propostaClassica: function (c) {
var d = "Proposta — " + this.orcAtual.numero;
var e = Proposta.gerarHTML(this.orcAtual, Auth.usuario());
var f = function () {
if (typeof Gestao === "undefined" || !Gestao.docxBaixar) { UI.toast("A saída em Word não está disponível nesta versão.", "erro"); return; }
Gestao.docxBaixar(e, { titulo: d, corTitulo: "#0F2740", corTexto: "#1A2632", corDestaque: "#2E6F9E", corFundoEscuro: "#143454", formato: "a4" });
};
if (c && c.word) { this._iaLimparNaProposta(); f(); return; }
this._iaLimparNaProposta();
this._abrirPrint(d, e, "nota", { word: f });
},
_ganttParaProposta: function (c, d) {
if (typeof CronoExecUI === "undefined" || !c) return "";
d = d || {};
var e = d.detalhe === "etapa" ? "etapa" : "subetapa", f = null;
try {
f = CronoExecUI.preparar(c, {}).r;
if (!f || !f.atividades || (f.exec && f.exec.erro)) f = null;
else if (e !== "etapa" && !CronoExecUI.temFilhos(f, e)) e = "etapa";
} catch (g) { f = null; }
if (!f) {
try { f = (typeof Cronograma !== "undefined" && Cronograma.estimar) ? Cronograma.estimar(c) : null; } catch (g) { f = null; }
e = "etapa";
}
if (!f) return "";
try { return CronoExecUI.gantt(f, { detalhe: e, papel: true, limpo: !!d.limpo, semLegenda: true }) || ""; }
catch (g) { return ""; }
},
_propostaPorModelo: function (c, d) {
var e = this.orcAtual, f = this;
var g = null;
try { g = Store.obter(Auth.empresaId(), "prop_modelos", c); } catch (s) {}
if (!g) { UI.toast("Modelo não encontrado.", "erro"); return; }
this._iaLimparNaProposta();
var h = PropTpl.modelo(g);
if (typeof OrcGuiaUI !== "undefined" && OrcGuiaUI.ativa()) { try { h = OrcGuiaUI.modeloComDeclaracoes(h, e); } catch (s) {} }
if (typeof MorUI !== "undefined" && MorUI.semBdiNoModelo) { try { h = MorUI.semBdiNoModelo(h, e); } catch (s) {} }
try {
if (typeof Saidas !== "undefined" && Saidas.previaLigada() && PropTpl.aplicarSaidas) {
var i = Saidas.ativo();
if (i) {
var j = e.comercial || {};
var k = PropTpl.aplicarSaidas(h, Saidas.opcoesGerador(i), { prazo: j.prazoExecucao, validade: j.validadeDias });
h = PropTpl.modelo(k.modelo);
if (k.avisos.length) UI.toast(k.avisos[0] + (k.avisos.length > 1 ? " (e mais " + (k.avisos.length - 1) + ")" : ""), "aviso");
}
}
} catch (s) { }
var l = typeof Empresa !== "undefined";
var m = e.comercial || {};
if (Proposta.mostrarBdi && !Proposta.mostrarBdi(e) && Proposta.semBdiDeep) m = Proposta.semBdiDeep(m);
var n = Util.agoraISO().slice(0, 10);
var o = (h.paginas || []).filter(function (s) { return s.tipo === "investimento"; })[0];
var p = !!(o && o.nivel === "composicoes");
var q = function () {
Gestao._propModImagens(h, function (s) {
var t = {
empresa: l && Empresa.dados ? Empresa.dados() : {},
logoHTML: l && Empresa.logoHTML ? Empresa.logoHTML(120) : "",
cliente: (e.cliente && e.cliente.nome) || "",
obra: e.nome || "",
obraNome: (e.obra && e.obra.nome) || "",
numero: e.numero || "",
data: n,
referencia: (function () { var u = Proposta.referenciaParaModelo ? Proposta.referenciaParaModelo(e) : {}; if (Proposta.mostrarBdi && !Proposta.mostrarBdi(e)) { u = Util.clone(u); u.bdiPct = 0; } return u; })(),
bdi: (!Proposta.mostrarBdi || Proposta.mostrarBdi(e)) && (h.paginas || []).some(function (u) { return u.tipo === "bdi"; }) && Proposta.bdiParaModelo ? Proposta.bdiParaModelo(e) : undefined,
textos: (function () {
var u = (l && Empresa.marcaDaguaTexto) ? Empresa.marcaDaguaTexto() : "";
var v = (l && Empresa.nomeDoc) ? Empresa.nomeDoc() : "";
var w = (l && Empresa.creditoTexto) ? Empresa.creditoTexto() : "";
return { marcaDagua: u, credito: w, rodape: v ? (w ? v + " · " + w : v) : w };
})(),
validade: (function () { var u = Proposta.validade(e, Util.agoraISO()); return { texto: u.texto, ate: u.ateBR || "", vencida: !!u.vencida }; })(),
cronograma: (function () {
var u = (h.paginas || []).filter(function (x) { return x.tipo === "cronograma"; })[0];
var v = u ? Util.num(u.periodos) : 0;
var w = u ? String(u.modo || "") : "";
return Proposta.cronogramaParaModelo(e, v > 0 ? v : null, {
completo: w === "completo" || w === "gantt",
gantt: w === "gantt" ? { detalhe: u.ganttDetalhe === "etapa" ? "etapa" : "subetapa", limpo: !u.ganttSetas } : null,
desenharGantt: function (x, y) { return f._ganttParaProposta(x, y); }
});
})(),
blocos: Proposta.blocosParaModelo(e, p ? { composicoes: true, analitico: (typeof Analitico !== "undefined") ? Analitico : null } : undefined),
comercial: Proposta.comercialParaModelo(e),
links: { planilha: String(m.linkPlanilha || "").trim() },
imagens: s,
tituloDoc: "Proposta — " + (e.numero || e.nome || "")
};
Gestao.propModImprimir(h, t, function (u) { return Proposta.auditar(u, e); }, d);
});
};
var r = false;
if (p) {
try {
r = (Orcamento.linhas(e) || []).some(function (s) {
return /[A-Za-z0-9]/.test(String(s.codigo || "")) && !(s.item && Array.isArray(s.item.insumos) && s.item.insumos.length);
});
} catch (s) { r = true; }
}
if (r && typeof f._analiticoDoOrc === "function") f._analiticoDoOrc(e, q); else q();
},
gerarLaudo: function () {
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (!Auth.podeUsar("proposta")) { UI.toast("Anexo p/ laudo é recurso PRO.", "erro"); return; }
if (!this._licEmpresaOk) {
var c = this;
if (this._licGuardaEmpresaConta(this.orcAtual, function () { c._licEmpresaOk = true; try { c.gerarLaudo(); } finally { c._licEmpresaOk = false; } })) return;
}
var d = Laudo.validar(this.orcAtual);
if (!d.ok) { UI.toast("Faltam dados: " + d.faltando.join(", "), "erro"); return; }
this._abrirPrint("Anexo de Orçamento p/ Laudo — " + this.orcAtual.numero, Laudo.gerarHTML(this.orcAtual, Auth.usuario()), "nota");
},
gerarRelatorio: function () {
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var c = Orcamento.totais(this.orcAtual);
if (c.qtdItens < 1) { UI.toast("Adicione itens antes de gerar o relatório.", "erro"); return; }
if (!this._licEmpresaOk) {
var d = this;
if (this._licGuardaEmpresaConta(this.orcAtual, function () { d._licEmpresaOk = true; try { d.gerarRelatorio(); } finally { d._licEmpresaOk = false; } })) return;
}
var e = this;
function f() {
e._abrirPrint("Relatório de Orçamento — " + e.orcAtual.numero,
UI.renderRelatorioCompleto(e.orcAtual, Auth.usuario()), "relatorio");
}
this._analiticoDoOrc(this.orcAtual, f);
},
recuperarPlanilha: function () {
var c = this;
var d = document.createElement("input");
d.type = "file"; d.accept = ".xlsx"; d.style.display = "none";
d.onchange = function () {
var e = d.files && d.files[0]; if (!e) return;
if (e.size > 25 * 1024 * 1024) { UI.toast("Planilha muito grande (máx. 25 MB).", "erro"); return; }
UI.toast("Procurando o orçamento dentro da planilha…", "ok");
c._lerPlanilha(e, function (f, g, h) {
if (g) { UI.toast("Não consegui ler a planilha: " + g, "erro"); return; }
if (h && h.snapshot) { c._abrirRestaurarSnapshot(h.snapshot, e.name, f, h); return; }
UI.modal((typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "") + " Esta planilha não foi gerada por este sistema",
'<p style="font-size:13px">O arquivo <b>' + Util.esc(e.name) + '</b> não tem a marca que o OrçaPRO grava ao exportar — ' +
'então não há um orçamento pronto dentro dele para recuperar.</p>' +
'<p class="muted" style="font-size:12.5px">Isso acontece quando o Excel foi <b>refeito ou salvo por outro programa</b> ' +
'(Google Sheets, LibreOffice, "salvar como" de outro formato), ou quando a planilha é de outra origem. ' +
'Nesse caso dá para ler os itens por leitura assistida — mas aí é leitura de planilha comum: ' +
'as etapas e os códigos são detectados, e o que não casar você revisa antes de entrar.</p>',
[
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Ler como planilha comum", classe: "primary", onClick: function () {
UI.fecharModal();
if (!f || !f.length) { UI.toast("A planilha está vazia.", "erro"); return; }
var i = Importador.analisar(f);
c._imp = { matriz: f, nome: e.name, res: i, abas: (h && h.abas) || null, abaIdx: (h && h.idx) || 0 };
c._abrirImportPreview();
} }
]);
UI.modalConsulta();
});
};
document.body.appendChild(d); d.click(); setTimeout(function () { try { d.remove(); } catch (e) {} }, 0);
},
importarPlanilha: function () {
var c = this;
var d = document.createElement("input");
d.type = "file"; d.accept = ".xlsx,.xls,.csv,.pdf"; d.style.display = "none";
d.onchange = function () {
var e = d.files && d.files[0]; if (!e) return;
var f = /\.pdf$/i.test(e.name || "");
if (e.size > (f ? 80 : 25) * 1024 * 1024) { UI.toast(f ? "PDF muito grande (máx. 80 MB). Envie só as páginas da planilha." : "Planilha muito grande (máx. 25 MB). Reduza ou divida o arquivo.", "erro"); return; }
UI.toast(f ? "Lendo a planilha do PDF… (acha sozinho as páginas da planilha, pode levar alguns segundos)" : "Lendo a planilha…", "ok");
c._lerPlanilha(e, function (g, h, i) { c._aoLerPlanilha(e, g, h, i); });
};
document.body.appendChild(d); d.click(); setTimeout(function () { try { d.remove(); } catch (e) {} }, 0);
},
_aoLerPlanilha: function (c, d, e, f) {
var g = this;
if (e || !d || !d.length) { UI.toast("Não consegui ler a planilha: " + (e || "vazia"), "erro"); return; }
if (f && f.snapshot) { g._abrirRestaurarSnapshot(f.snapshot, c.name, d, f); return; }
if (g._orcNovoRecusado()) return;
if (!(f && f.pdf) && g._tentarPlanilhaCompleta((f && f.abas) || [{ nome: c.name, matriz: d }], c.name, d, f)) return;
var h = Importador.analisar(d);
if (f && f.pdf) g._marcarOrigemPdf(h, f.pdf, c.name);
g._imp = { matriz: d, nome: c.name, res: h, abas: (f && f.abas) || null, abaIdx: (f && f.idx) || 0, pdf: (f && f.pdf) || null };
g._abrirImportPreview();
},
_marcarOrigemPdf: function (c, d, e) {
var f = {};
Util.arr(d.itens).forEach(function (g) { f[g.item] = g; });
Util.arr(c.etapas).forEach(function (g) {
Util.arr(g.itens).forEach(function (h) {
var i = f[h.numero];
if (i) h.origemPdf = { arquivo: e, pagina: i.pagina, linha: i.linha };
if (i && i.duvidoso) h.duvidosoPdf = i.avisos || [];
});
});
},
_htmlConferenciaPdf: function (c) {
var d = c.conferencia || {}, e = !!d.ok, f = e ? "#16a34a" : (d.nota >= 50 ? "#f59e0b" : "#dc2626");
var g = Util.arr(c.itens).filter(function (i) { return i.duvidoso; });
var h = '<div id="imp-pdf-conf" class="card" style="border-color:' + f + '66;background:' + f + '12;padding:8px 12px;margin-bottom:10px;font-size:12.5px">' +
'<div style="font-weight:700;color:' + f + '">' + (e ? "Conferido" : "NÃO conferido — confira antes de importar") + ' · nota ' + (d.nota != null ? d.nota : "—") + '/100</div>' +
'<div class="muted" style="margin-top:2px">' + Util.esc(PlanilhaPDF.resumoConferencia(c)) + ' Páginas lidas: ' + Util.esc(Util.arr(c.paginas).join(", ")) + '.</div>';
if (Util.arr(d.motivos).length) h += '<ul style="margin:6px 0 0 18px;padding:0">' + d.motivos.slice(0, 8).map(function (i) { return "<li>" + Util.esc(i) + "</li>"; }).join("") +
(d.motivos.length > 8 ? "<li>… e mais " + (d.motivos.length - 8) + " observação(ões)</li>" : "") + "</ul>";
if (g.length) h += '<div style="margin-top:6px"><b>Linhas para conferir (' + g.length + '):</b> ' + g.slice(0, 12).map(function (i) {
return '<span class="g-pill" style="background:#f59e0b22;color:#92400e" title="' + Util.esc((i.avisos || []).join("; ")) + '">' + Util.esc(i.item) + " · pág. " + i.pagina + "</span>"; }).join(" ") + (g.length > 12 ? " …" : "") + "</div>";
return h + "</div>";
},
_abrirRestaurarSnapshot: function (c, d, e, f) {
var g = this, h = c.cab || {}, i = c.orc || {};
if (this._orcRestauroForaDoEscopo(i)) return;
var j = Roundtrip.validar(h, null);
if (j.erro === "schema-novo") {
UI.toast("Esta planilha veio de uma versão MAIS NOVA do OrçaPRO (schema " + h.schemaVersao + "). Atualize o app antes de restaurar — importar assim corromperia o orçamento.", "erro");
return;
}
var k = Util.arr(i.etapas).length, l = 0, m = 0, n = 0, o = 0, p = 0;
Util.arr(i.etapas).forEach(function (v) {
l += Util.arr(v.subetapas).length;
Util.arr(v.itens).forEach(function (w) {
m++; n += Util.num(w.quantidade) * Util.num(w.custoUnitario);
if (w.memoriaCalculo) o++;
if (w.ajustes) p++;
});
});
var q = null;
try {
Store.listarOrcamentos(Auth.empresaId()).forEach(function (v) { if (v.id === i.id) q = v; });
} catch (v) {}
var r = (i.bdi && Util.num(i.bdi.percentual)) || 0;
var s = function (v, w) { return '<tr><td class="muted" style="padding:2px 10px 2px 0;white-space:nowrap">' + v + '</td><td style="padding:2px 0"><b>' + w + '</b></td></tr>'; };
var t =
'<p style="font-size:13px;margin:0 0 10px">Esta planilha foi <b>gerada por este sistema</b> e carrega o orçamento inteiro dentro dela. ' +
'Dá para trazer tudo de volta exatamente como estava — sem redigitar e sem adivinhação.</p>' +
'<div class="card" style="padding:10px 12px;margin-bottom:10px"><table style="font-size:12.5px;border-collapse:collapse">' +
s("Orçamento", Util.esc(String(i.nome || "").trim() || "(sem nome)") + " · " + Util.esc(i.numero || "")) +
s("Cliente", Util.esc(String((i.cliente && i.cliente.nome) || "—").trim())) +
s("Obra", Util.esc(String((i.obra && i.obra.nome) || "—").trim())) +
s("Estrutura", k + " etapa(s) · " + l + " sub etapa(s) · " + m + " item(ns)") +
s("Custo", Util.fmtMoeda(n) + (r ? " · com BDI de " + Util.fmtNum(r, 2) + "% = " + Util.fmtMoeda(n * (1 + r / 100)) : "")) +
(o || p ? s("Também volta", (o ? o + " memória(s) de cálculo" : "") + (o && p ? " · " : "") + (p ? p + " preço(s) ajustado(s) à mão" : "")) : "") +
s("Exportado em", Util.esc(String(h.geradoEm || "").slice(0, 10).split("-").reverse().join("/"))) +
'</table></div>' +
(q
? '<div style="padding:9px 12px;border-radius:8px;background:rgba(234,88,12,.09);border:1px solid rgba(234,88,12,.32);font-size:12.5px">' +
(typeof Icones !== "undefined" ? Icones.get("alerta", 15) : "⚠") + ' <b>Este orçamento ainda existe aqui</b> (' + Util.esc(q.numero || q.id) + '). ' +
'Restaurar por cima <b>substitui</b> o que está no app pelo que está na planilha. Se quiser comparar antes, use <b>Reimportar</b> com o orçamento aberto.</div>'
: '<p class="muted" style="font-size:12px;margin:0">O orçamento não está mais no app — vai entrar como novo, com o mesmo número.</p>');
var u = [
{ texto: "Ler como planilha comum", classe: "ghost", onClick: function () {
var v = Importador.analisar(e);
g._imp = { matriz: e, nome: d, res: v, abas: (f && f.abas) || null, abaIdx: (f && f.idx) || 0 };
g._abrirImportPreview();
} },
{ texto: (typeof Icones !== "undefined" ? Icones.get("reimportar", 15) : "") + (q ? " Substituir pelo da planilha" : " Restaurar este orçamento"), classe: "success", onClick: function () {
g._restaurarSnapshot(c, !!q);
} }
];
UI.modal((typeof Icones !== "undefined" ? Icones.get("reimportar", 15) : "") + " Orçamento encontrado dentro da planilha", t, u);
UI.modalConsulta();
},
_restaurarSnapshot: function (c, d) {
var e = this;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var f;
try { f = JSON.parse(JSON.stringify(c.orc)); } catch (w) { UI.toast("Não consegui ler o orçamento de dentro da planilha.", "erro"); return; }
if (this._orcRestauroForaDoEscopo(f)) return;
var g = Auth.empresaId();
if (!d) {
try {
var h = Store.listarOrcamentos(g).length, i = Auth.limite("limiteOrcamentos");
if (i && h >= i) {
UI.toast("Limite de " + i + " orçamento(s) do seu plano atingido — faça upgrade ou apague um antes de restaurar.", "erro");
return;
}
} catch (w) {}
}
var j = Auth.limite("limiteItensPorOrcamento");
var k = Util.arr(f.etapas).reduce(function (w, x) { return w + Util.arr(x.itens).length; }, 0);
if (j && k > j) {
UI.toast("A planilha tem " + k + " itens e o seu plano permite " + j + " por orçamento. Restauração cancelada para não entregar um orçamento pela metade.", "erro");
return;
}
f.restauradoEm = Util.agoraISO();
this._materializarSeExec(f);
var l = null;
try { l = Store.obterOrcamento(g, f.id); } catch (w) { l = null; }
var m = null;
try {
m = Store.salvarOrcamento(g, f, false, { baseEm: l ? String(l.atualizadoEm || "") : "" });
} catch (w) { UI.toast("Falhou ao gravar o orçamento restaurado: " + ((w && w.message) || w), "erro"); return; }
if (!m) {
var n = Store.ultimaRecusa;
var o = (n && n.tipo === "corrompido")
? this._recadoRecusa(n, { rotulo: "restaurar a versão" })
: n
? "O orçamento " + (f.numero || "") + " NÃO foi restaurado: " + (n.tipo === "incerto" ? "não consegui conferir se ele foi alterado em outra janela (ou em outro aparelho) — recarregue o app (F5) e tente de novo." : "ele foi alterado em outra janela (ou em outro aparelho) no mesmo instante. Nada foi gravado — confira o que está no app e restaure de novo, se ainda for preciso.")
: "O orçamento " + (f.numero || "") + " NÃO foi restaurado: o armazenamento deste aparelho recusou (cheio?). Nada foi gravado — faça 💾 Backup e veja o que ocupa espaço em 🗂 Tabelas › Saúde do armazenamento.";
UI.toast(o, "erro", this._msRecado(o));
return;
}
var p = 0, q = 0;
try {
var r = c.proprias;
if (r && r.length && typeof Roundtrip !== "undefined" && Roundtrip.propriasFaltando) {
var s = Roundtrip.propriasFaltando(r, function (w) { return Bases.obter("PROPRIA", w); });
var t = s.filter(function (w) { return w.motivo === "ausente"; });
var u = s.filter(function (w) { return w.motivo === "diferente"; });
t.forEach(function (w) { e._propriaGravar(w.item, null, null); p++; });
if (u.length) {
q = u.length;
var v = u.slice(0, 5).map(function (w) { return w.item.codigo; }).join(", ");
if (window.confirm("A planilha traz " + u.length + " composição(ões) própria(s) que JÁ EXISTEM no seu banco com conteúdo diferente (" +
v + (u.length > 5 ? "…" : "") + ").\n\nOK = usar a versão da planilha (sobrescreve a sua)\nCancelar = manter a sua (o orçamento não muda: o item já carrega o preço da época)")) {
u.forEach(function (w) { e._propriaGravar(w.item, null, null); p++; });
q = 0;
}
}
}
} catch (w) {}
UI.fecharModal();
this.abrirOrcamento(f.id);
UI.toast("Orçamento " + (f.numero || "") + " " + (d ? "substituído" : "restaurado") + " da planilha — " +
Util.arr(f.etapas).length + " etapa(s) e " + k + " item(ns), com BDI, cronograma e memórias de cálculo." +
(p ? " " + p + " composição(ões) própria(s) voltaram para o seu banco." : ""), "ok");
if (q) UI.toast(q + " composição(ões) própria(s) da planilha foram IGNORADAS — você preferiu manter as suas. Os itens do orçamento seguem com o preço da época.", "erro");
try { this.backupAuto({ urgente: true }); } catch (w) {}
},
_tentarPlanilhaCompleta: function (c, d, e, f) {
if (typeof PlanilhaCompleta === "undefined") return false;
var g = null;
try { g = PlanilhaCompleta.detectar(c); } catch (i) { return false; }
if (!g || !g.ok) return false;
var h = null;
try { h = PlanilhaCompleta.analisar(c, { arquivo: d }); }
catch (i) { h = { ok: false, erro: String((i && i.message) || i) }; }
if (!h || !h.ok) {
UI.toast("Reconheci uma " + PlanilhaCompleta.NOME.toLowerCase() + ", mas não consegui lê-la inteira (" +
((h && h.erro) || "erro desconhecido") + "). Abrindo pela leitura de planilha comum.", "erro");
return false;
}
this._pc = { plano: h, nome: d, abas: c, matriz: e, meta: f };
this._abrirImportPlanilhaCompleta();
return true;
},
_pcProprias: function () {
var c = Store.lerBasesExtras(Auth.empresaId()) || [], d = null;
for (var e = 0; e < c.length; e++) { if (String(c[e].fonte).toUpperCase() === "PROPRIA") d = c[e]; }
return (d && d.dados) ? d.dados : [];
},
_abrirImportPlanilhaCompleta: function () {
var c = this, d = this._pc;
if (!d) return;
var e = d.plano, f = e.cabecalho || {}, g = e.contagem || {};
PlanilhaCompleta.classificar(e, { todos: this._pcProprias() });
var h = null;
try { h = PlanilhaCompleta.conferirTotais(PlanilhaCompleta.montarOrcamento(e, {}), e); } catch (y) {}
var i = Util.esc, j = function (y) { return typeof Icones !== "undefined" ? Icones.get(y, 15) : ""; };
var k = function (y, z) { return '<tr><td class="muted" style="padding:2px 10px 2px 0;white-space:nowrap;vertical-align:top">' + y + '</td><td style="padding:2px 0"><b>' + z + '</b></td></tr>'; };
var l = Object.keys(g.porFonte || {}).map(function (y) { return g.porFonte[y] + " " + (y === "PROPRIA" ? "próprio(s)" : i(y)); }).join(" · ");
var m = (f.bancos || []).map(function (y) {
return i(y.nome) + (y.competencia ? " " + y.competencia.split("-").reverse().join("/") : "") + (y.uf ? " · " + y.uf : (y.estado ? " · " + i(y.estado) : ""));
}).join("<br>") || "—";
var n = f.desonerado === true ? "Desonerado" : (f.desonerado === false ? "Não desonerado" : "não declarado no arquivo");
var o = "—";
if (h && h.conferivel) {
o = Util.fmtMoeda(e.totais.geral) + " no arquivo · " + Util.fmtMoeda(h.precoVenda) + " recalculado aqui " +
(h.bate ? '<span style="color:#15803d">' + j("check") + " confere centavo a centavo</span>"
: '<span style="color:#b45309">' + j("alerta") + " diferença de " + Util.fmtMoeda(h.difVenda) + " — confira antes de enviar ao cliente</span>");
} else if (h) {
o = Util.fmtMoeda(h.precoVenda) + ' recalculado aqui <span class="muted">(o arquivo não traz o total geral para conferir)</span>';
}
var p = [e.abas.sintetico, e.abas.divisao].concat(e.abas.composicoes || []).filter(Boolean);
var q = e.proprias || [];
var r = q.filter(function (y) { return !y.padrao; }).length;
var s = function (y) { return '<th style="text-align:left;padding:5px 6px;border-bottom:1px solid var(--borda,#e5e7eb);white-space:nowrap">' + y + '</th>'; };
var t = q.map(function (y) {
var z = !y.padrao;
var A = '<select data-pc-acao="' + i(y.chave) + '" data-pc-status="' + i(y.status) + '" style="font-size:12px;min-width:240px;max-width:320px">' +
(z ? '<option value="">— escolha —</option>' : "") +
y.opcoes.map(function (E) { return '<option value="' + E + '"' + (E === y.padrao ? " selected" : "") + ">" + i(PlanilhaCompleta.rotuloAcao(y, E)) + "</option>"; }).join("") +
"</select>";
var B = y.usadaEm.length ? "item " + y.usadaEm.slice(0, 3).join(", ") + (y.usadaEm.length > 3 ? "…" : "")
: (y.usadaEmComposicao.length ? "usado dentro de " + y.usadaEmComposicao.length + " composição(ões)" : "");
var C = y.existente ? '<br><span class="muted">no seu banco: ' + i(y.existente.codigo) + " · " + Util.fmtMoeda(y.existente.custoUnitario) + "</span>" : "";
var D = function (E, F) { return '<td style="padding:5px 6px;border-bottom:1px solid var(--borda,#f1f5f9);vertical-align:top' + (F ? ";" + F : "") + '">' + E + "</td>"; };
return "<tr" + (z ? ' style="background:rgba(234,88,12,.08)"' : "") + ">" +
D(A) +
D(y.tipo === "composicao" ? (y.semEstrutura ? "Composição<br><span class=\"muted\">sem estrutura</span>" : "Composição<br><span class=\"muted\">" + y.insumos.length + " insumo(s)</span>") : "Insumo") +
D(i(y.codigoOrigem), "white-space:nowrap") +
D(i(y.descricao) + (B ? '<br><span class="muted" style="font-size:11px">' + i(B) + "</span>" : "") +
(y.avisos.length ? '<br><span style="font-size:11px;color:#b45309">' + j("alerta") + " " + y.avisos.map(i).join(" ") + "</span>" : "")) +
D(i(y.unidade)) +
D(Util.fmtMoeda(y.custo.total), "white-space:nowrap;text-align:right") +
D(i(PlanilhaCompleta.rotuloStatus(y)) + C, "font-size:11.5px") +
"</tr>";
}).join("");
var u = !q.length
? '<p class="muted" style="font-size:12.5px;margin:12px 0 0">O arquivo não tem composição nem insumo próprio — só itens de banco oficial.</p>'
: '<h3 style="font-size:14px;margin:14px 0 4px">Itens próprios do arquivo — ' + g.composicoesProprias + " composição(ões) · " + g.insumosProprios + " insumo(s)</h3>" +
'<p class="muted" style="font-size:12px;margin:0 0 6px">Escolha o que vai para o <b>seu banco</b> (Minhas composições). O que não for salvo entra só neste orçamento, com o preço da planilha. ' +
"Composição salva leva junto os insumos próprios que ela usa.</p>" +
'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">' +
'<button type="button" class="btn sm ghost" data-pc-todas="salvar">Salvar todas as novas</button>' +
'<button type="button" class="btn sm ghost" data-pc-todas="naoSalvar">Não salvar nenhuma nova</button></div>' +
(r ? '<div style="padding:8px 12px;border-radius:8px;background:rgba(234,88,12,.09);border:1px solid rgba(234,88,12,.32);font-size:12.5px;margin-bottom:6px">' +
j("alerta") + " <b>" + r + " já existe(m) no seu banco</b> com outro conteúdo ou com a mesma descrição. Em cada uma, escolha: " +
"<b>gravar por cima</b> (a sua passa a ser a do arquivo) ou <b>salvar como cópia</b> com prefixo (2-, 3-…).</div>" : "") +
'<div style="overflow:auto;max-height:46vh;border:1px solid var(--borda,#e5e7eb);border-radius:8px">' +
'<table style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr>' +
s("O que fazer") + s("Tipo") + s("Código no arquivo") + s("Descrição") + s("Und") + s("Custo") + s("Situação") +
"</tr></thead><tbody>" + t + "</tbody></table></div>";
var v = e.avisos || [];
var w =
'<p style="font-size:13px;margin:0 0 10px">Esta é uma <b>' + i(PlanilhaCompleta.NOME.toLowerCase()) + '</b> — sintético, analítico e composições. ' +
"Ela entra como <b>orçamento novo</b>, com a estrutura, os bancos, o BDI e o arredondamento do arquivo.</p>" +
'<div class="card" style="padding:10px 12px;margin-bottom:10px"><table style="font-size:12.5px;border-collapse:collapse">' +
k("Obra", i(f.obra || "—")) +
k("Banco de preços", m) +
k("BDI", f.bdi != null ? Util.fmtNum(f.bdi, 2) + "%" : "não informado no arquivo — fica o padrão do app") +
k("Encargos", n) +
k("Estrutura", g.etapas + " etapa(s) · " + g.subetapas + " sub etapa(s) · " + g.itens + " item(ns) (" + l + ")") +
k("Total", o) +
k("Arredondamento", "arredondar em 2 casas — o do arquivo (o padrão do app é truncar)") +
k("Abas lidas", i(p.join(", "))) +
"</table></div>" +
'<div class="row" style="gap:10px;flex-wrap:wrap">' +
'<div class="field" style="flex:2;min-width:220px"><label>Nome do orçamento</label><input id="pc-nome" value="' + i(f.obra || String(d.nome || "").replace(/\.(xlsx|xls|csv)$/i, "")) + '"></div>' +
'<div class="field" style="flex:1;min-width:180px"><label>Cliente</label><input id="pc-cliente" placeholder="o arquivo não separa o cliente"></div>' +
'<div class="field" style="flex:2;min-width:220px"><label>Obra</label><input id="pc-obra" value="' + i(f.obra || "") + '"></div>' +
"</div>" +
(v.length ? '<div style="padding:8px 12px;border-radius:8px;background:rgba(37,99,235,.07);border:1px solid rgba(37,99,235,.25);font-size:12px;margin-top:8px">' +
j("nota") + " " + v.map(i).join("<br>") + "</div>" : "") +
u +
'<div id="pc-valida" style="margin-top:8px"></div>';
var x = UI.modal(j("graficos") + " " + i(PlanilhaCompleta.NOME) + " — " + i(d.nome || ""), w, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { c._pc = null; UI.fecharModal(); } },
{ texto: "Ler como planilha comum", classe: "ghost", onClick: function () {
var y = c._pc; c._pc = null; if (!y) return;
c._imp = { matriz: y.matriz, nome: y.nome, res: Importador.analisar(y.matriz), abas: (y.meta && y.meta.abas) || null, abaIdx: (y.meta && y.meta.idx) || 0 };
c._abrirImportPreview();
} },
{ texto: j("check") + " Importar orçamento", classe: "success", onClick: function () { c.criarOrcamentoDaPlanilhaCompleta(); } }
]);
if (x && x.querySelectorAll) {
Array.prototype.forEach.call(x.querySelectorAll("[data-pc-todas]"), function (y) {
y.addEventListener("click", function () {
var z = y.getAttribute("data-pc-todas");
Array.prototype.forEach.call(x.querySelectorAll('select[data-pc-status="nova"]'), function (A) { A.value = z; });
});
});
}
},
criarOrcamentoDaPlanilhaCompleta: function () {
var c = this, d = this._pc;
if (!d) return;
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (this._orcNovoRecusado()) return;
var e = Auth.empresaId(), f = d.plano;
try {
var g = Store.listarOrcamentos(e).length, h = Auth.limite("limiteOrcamentos");
if (h && g >= h) { UI.toast("Limite de " + h + " orçamento(s) do seu plano atingido — faça upgrade ou apague um antes de importar.", "erro"); return; }
} catch (v) {}
var i = Auth.limite("limiteItensPorOrcamento");
if (i && f.contagem.itens > i) {
UI.toast("A planilha tem " + f.contagem.itens + " itens e o seu plano permite " + i + " por orçamento. Importação cancelada para não entregar um orçamento pela metade.", "erro");
return;
}
var j = {};
Array.prototype.forEach.call(document.querySelectorAll("[data-pc-acao]"), function (v) { j[v.getAttribute("data-pc-acao")] = v.value; });
var k = function (v) { var w = UI.el(v); return w ? String(w.value || "").trim() : ""; };
var l = {};
Util.arr(f.proprias).forEach(function (v) { l[v.chave] = v.status; });
PlanilhaCompleta.classificar(f, { todos: this._pcProprias() });
var m = Util.arr(f.proprias).some(function (v) { return l[v.chave] !== v.status; });
if (m) {
UI.toast("O seu banco de composições mudou enquanto a lista estava aberta (sincronização). Revise a lista de novo antes de importar.", "erro");
this._abrirImportPlanilhaCompleta();
return;
}
var n = (typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : "";
var o = PlanilhaCompleta.planejarGravacao(f, j, { agora: Util.agoraISO(), autor: n, arquivo: d.nome });
if (!o.ok) {
var p = UI.el("pc-valida");
if (p) p.innerHTML = '<div style="padding:9px 12px;border-radius:8px;background:rgba(220,38,38,.10);border:1px solid rgba(220,38,38,.3);font-size:12.5px">' +
(typeof Icones !== "undefined" ? Icones.get("proibido", 15) : "") + " " + Util.esc(o.erro) + "</div>";
UI.toast(o.erro, "erro");
return;
}
var q = PlanilhaCompleta.montarOrcamento(f, { codigoPorChave: o.codigoPorChave, nome: k("pc-nome"), cliente: k("pc-cliente"), obra: k("pc-obra"), arquivo: d.nome });
if (o.gravar.length) {
try { this._propriaGravarVarios(o.gravar); }
catch (v) { UI.toast("Falhou ao gravar os itens próprios no seu banco (" + ((v && v.message) || v) + "). Nada foi importado.", "erro"); return; }
}
try { Store.salvarOrcamento(e, q); }
catch (v) {
UI.toast("Os itens próprios foram gravados, mas o orçamento falhou ao salvar (" + ((v && v.message) || v) + "). Importe de novo: o que já foi gravado aparece como \"já salva, igual\".", "erro");
return;
}
var r = null;
try { r = PlanilhaCompleta.conferirTotais(q, f); } catch (v) {}
this._pc = null;
UI.fecharModal();
this.abrirOrcamento(q.id);
var s = o.resumo, t = s.novas + s.sobrescritas + s.copias;
var u = (r && r.conferivel)
? (r.bate ? " O total confere com o arquivo: " + Util.fmtMoeda(r.precoVenda) + "."
: " ATENÇÃO: o total ficou " + Util.fmtMoeda(r.precoVenda) + ", diferente do arquivo em " + Util.fmtMoeda(r.difVenda) + ".")
: "";
UI.toast("Orçamento importado da planilha completa: " + q.etapas.length + " etapa(s) e " + f.contagem.itens + " item(ns)." + u +
(t ? " No seu banco: " + [s.novas ? s.novas + " nova(s)" : "", s.sobrescritas ? s.sobrescritas + " gravada(s) por cima" : "", s.copias ? s.copias + " cópia(s)" : ""].filter(Boolean).join(", ") + "." : ""),
(r && r.conferivel && !r.bate) ? "erro" : "ok");
if (o.avisos.length) UI.toast(o.avisos.join(" "), "erro");
try { this.backupAuto({ urgente: true }); } catch (v) {}
},
_lerPlanilha: function (c, d, e) {
var f = String(c.name || "").toLowerCase(), g = new FileReader();
if (e) {
g.onprogress = function (h) { if (h && h.lengthComputable) e.avancar("ler", h.loaded, h.total, { unidade: "bytes" }); };
g.addEventListener("load", function () { e.concluir("ler"); e.iniciar("interpretar"); });
e.aoCancelar(function () { try { g.abort(); } catch (h) { } });
e.avancar("ler", 0, c.size || 1, { unidade: "bytes" });
}
if (/\.pdf$/.test(f)) {
if (typeof PlanilhaPDF === "undefined" || !PlanilhaPDF.ler) { d(null, "o leitor de planilha em PDF (js/planilhapdf.js) não está carregado nesta instalação. Atualize o OrçaPRO."); return; }
g.onload = function () {
PlanilhaPDF.ler(g.result, { nome: c.name }).then(function (h) {
if (!h.itens.length) { d(null, (h.conferencia && h.conferencia.motivos && h.conferencia.motivos[0]) || "não achei a planilha orçamentária neste PDF"); return; }
var i = PlanilhaPDF.paraMatriz(h, { semBdi: true });
d(i, null, { abas: [{ nome: c.name, matriz: i }], idx: 0, pdf: h });
})["catch"](function (h) { d(null, "falha ao ler o PDF: " + String(h && h.message || h)); });
};
g.onerror = function () { d(null, "falha ao ler o arquivo"); };
g.readAsArrayBuffer(c);
return;
}
if (/\.csv$/.test(f)) { g.onload = function () { try { d(b._parseCSV(String(g.result))); } catch (h) { d(null, String(h && h.message || h)); } }; g.onerror = function () { d(null, "falha ao ler o arquivo"); }; g.readAsText(c); return; }
if (/\.xls$/.test(f)) {
if (typeof ExcelOrc === "undefined" || !ExcelOrc.ensureSheetJS) { d(null, "Leitor de .xls indisponível. Salve como .xlsx ou .csv e importe."); return; }
g.onload = function () {
ExcelOrc.ensureSheetJS(function () {
try {
if (!a.XLSX) { d(null, "Não consegui carregar o leitor de .xls. Salve como .xlsx ou .csv."); return; }
var h = XLSX.read(new Uint8Array(g.result), { type: "array" });
var i = b._abasDoSheetJS(h);
if (!i.length) { d(null, "planilha .xls sem abas legíveis"); return; }
var j = b._melhorAba(i);
d(i[j].matriz, null, { abas: i, idx: j });
} catch (k) { d(null, b._msgExcelErro(k)); }
});
};
g.onerror = function () { d(null, "falha ao ler o arquivo"); };
g.readAsArrayBuffer(c);
return;
}
g.onload = function () {
if (typeof ExcelOrc === "undefined" || !ExcelOrc.ensureExcelJS) { d(null, "módulo Excel indisponível (arquivo js/vendor/exceljs.min.js)"); return; }
ExcelOrc.ensureExcelJS(function () {
try {
var h = new ExcelJS.Workbook();
h.xlsx.load(g.result).then(function () {
function i(n) { var o = []; n.eachRow({ includeEmpty: true }, function (p) { var q = []; p.eachCell({ includeEmpty: true }, function (r) { q.push(r.value); }); o.push(q); }); return o; }
var j = [];
(h.worksheets || []).forEach(function (n) { var o = i(n); if (o.length) j.push({ nome: String(n.name || ("Aba " + (j.length + 1))), matriz: o }); });
if (!j.length) { d(null, "planilha sem abas legíveis"); return; }
var k = null;
try {
if (typeof Roundtrip !== "undefined" && Roundtrip.lerMeta) {
var l = Roundtrip.lerMeta(h);
if (l && !l.erro && l.orc) k = l;
}
} catch (n) {}
var m = b._melhorAba(j);
d(j[m].matriz, null, { abas: j, idx: m, snapshot: k });
}).catch(function (i) { b._lerComSheetJS(g.result, i, d); });
} catch (i) { d(null, b._msgExcelErro(i)); }
});
};
g.onerror = function () { d(null, "falha ao ler o arquivo"); };
g.readAsArrayBuffer(c);
},
_lerComSheetJS: function (c, d, e) {
if (typeof ExcelOrc === "undefined" || !ExcelOrc.ensureSheetJS) { e(null, b._msgExcelErro(d)); return; }
ExcelOrc.ensureSheetJS(function () {
try {
if (!a.XLSX) { e(null, b._msgExcelErro(d)); return; }
var f = b._abasDoSheetJS(XLSX.read(new Uint8Array(c), { type: "array" }));
if (!f.length) { e(null, b._msgExcelErro(d)); return; }
var g = b._melhorAba(f);
e(f[g].matriz, null, { abas: f, idx: g, leitor: "sheetjs" });
} catch (h) { e(null, b._msgExcelErro(d)); }
});
},
_abasDoSheetJS: function (c) { return Importador.abasDoSheetJS(XLSX, c); },
_msgExcelErro: function (c) {
var d = String((c && c.message) || c || "");
if (/sheets|zip|central directory|end of central|invalid|corrupt|undefined|not a valid|signature/i.test(d))
return "Não consegui ler este arquivo como Excel (.xlsx). Confirme que é um .xlsx válido — não protegido por senha e não corrompido. Dica: abra no Excel e use Salvar como .xlsx (ou .csv), depois importe.";
return "Falha ao ler a planilha: " + d;
},
_melhorAba: function (c) {
var d = 0, e = -1;
for (var f = 0; f < c.length; f++) {
var g = -1;
try {
var h = Importador.analisar(c[f].matriz);
var i = 0, j = 0;
Util.arr(h.etapas).forEach(function (k) {
i += Util.arr(k.itens).length;
if ((k.codigo && /\d/.test(k.codigo)) || (k.nome && k.nome !== "Serviços")) j++;
});
g = (h.confianca || 0) * 1000 + j * 100 + Math.min(i, 99);
} catch (k) {}
if (g > e) { e = g; d = f; }
}
return d;
},
_parseCSV: function (c) {
c = String(c).replace(/\r\n?/g, "\n");
if (!c.trim()) return [];
var d = c.split("\n"), e = "";
for (var f = 0; f < d.length; f++) { if (d[f].trim()) { e = d[f].replace(/"[^"]*"/g, ""); break; } }
var g = (e.split(";").length > e.split(",").length) ? ";" : ",";
var h = [], i = [], j = "", k = false;
for (var l = 0; l < c.length; l++) {
var m = c[l];
if (m === '"') {
if (k && c[l + 1] === '"') { j += '"'; l++; }
else if (!k && j !== "") { j += '"'; }
else k = !k;
}
else if (m === g && !k) { i.push(j); j = ""; }
else if (m === "\n" && !k) { i.push(j); h.push(i); i = []; j = ""; }
else j += m;
}
if (j !== "" || i.length) { i.push(j); h.push(i); }
return h.filter(function (n) { return n.some(function (o) { return String(o).trim() !== ""; }); });
},
_abrirImportPreview: function () {
var c = this, d = c._imp, e = "";
if (d.abas && d.abas.length > 1) {
var f = d.abas.map(function (g, h) { return '<option value="' + h + '"' + (h === d.abaIdx ? " selected" : "") + ">" + Util.esc(g.nome) + "</option>"; }).join("");
e = '<div class="card" style="background:#eff6ff;border-color:#bfdbfe;padding:8px 12px;margin-bottom:10px;font-size:12.5px;color:#1e3a5f">' +
"" + (typeof Icones !== "undefined" ? Icones.get("nota", 15) : "") + " Esta planilha tem <b>" + d.abas.length + " abas</b>. Importando de " +
'<select id="imp-aba" style="margin:0 6px;padding:2px 6px;font-size:12.5px">' + f + "</select>" +
'<span class="muted">— se não for a aba do orçamento, troque e clique <b>' + (typeof Icones !== 'undefined' ? Icones.get('ciclo', 15) : '') + ' Reanalisar</b>.</span></div>';
}
if (d.pdf && typeof PlanilhaPDF !== "undefined") e = c._htmlConferenciaPdf(d.pdf) + e;
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("graficos", 15) : "") + " Importar planilha — " + Util.esc(d.nome || ""), e + UI.renderImportPreview(d), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "" + (typeof Icones !== "undefined" ? Icones.get("ciclo", 15) : "") + " Reanalisar", classe: "", onClick: function () { c.importRemapear(); } },
{ texto: "" + (typeof Icones !== "undefined" ? Icones.get("ia", 15) : "") + " Orçamentista: casar e precificar", classe: "primary", onClick: function () { c.orcamentistaDaImportacao(); } },
{ texto: "" + (typeof Icones !== "undefined" ? Icones.get("check", 15) : "") + " Importar como orçamento", classe: "success", onClick: function () { c.criarOrcamentoDaImportacao(); } }
]);
},
importRemapear: function () {
if (!this._imp) return;
var c = this._imp;
var d = document.getElementById("imp-aba");
if (d && c.abas) {
var e = parseInt(d.value, 10); if (isNaN(e)) e = c.abaIdx;
if (c.abas[e] && e !== c.abaIdx) {
c.abaIdx = e; c.matriz = c.abas[e].matriz; c.res = Importador.analisar(c.matriz);
var f = document.getElementById("imp-body"); if (f) f.innerHTML = UI.renderImportPreview(c, true);
return;
}
}
var g = (typeof Importador !== "undefined" && Importador.ROLES) || ["codigo", "fonte", "item", "descricao", "unidade", "quantidade", "custoUnit", "custoTotal"], h = {};
g.forEach(function (l) { var m = document.getElementById("imp-col-" + l); h[l] = (m && m.value !== "") ? parseInt(m.value, 10) : null; });
var i = document.getElementById("imp-header"), j = (i && i.value !== "") ? parseInt(i.value, 10) : c.res.headerRow;
c.res = Importador.analisar(c.matriz, { colunas: h, headerRow: j });
var k = document.getElementById("imp-body"); if (k) k.innerHTML = UI.renderImportPreview(c, true);
},
criarOrcamentoDaImportacao: function () {
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (this._orcNovoRecusado()) return;
var c = this._imp && this._imp.res;
if (!c || !c.etapas.length) { UI.toast("Nada pra importar — ajuste o mapeamento das colunas e clique Reanalisar.", "erro"); return; }
var d = String(this._imp.nome || "Orçamento importado").replace(/\.(xlsx|xls|csv|pdf)$/i, "");
var e = Orcamento.novo({ nome: d });
var f = (typeof Sinapi !== "undefined" && Sinapi.obter), g = 0, h = 0, i = 0;
c.etapas.forEach(function (j) {
Orcamento.addEtapa(e, j.nome || "Etapa");
var k = e.etapas[e.etapas.length - 1].id;
Util.arr(j.itens).forEach(function (l) {
var m = (f && l.codigo) ? Sinapi.obter(l.codigo) : null, n;
if (m) {
g++;
var o = Util.num(m.custoUnitario);
var p = l.custoUnitario > 0 ? l.custoUnitario : o;
var q = (o > 0 && p > 0) ? p / o : 1;
n = { codigo: m.codigo, baseFonte: m.baseFonte || null,
descricao: l.descricao || m.descricao, unidade: l.unidade || m.unidade,
custoUnitario: p,
custoMO: Util.num(m.custoMO) * q, custoMAT: Util.num(m.custoMAT) * q, custoEQ: Util.num(m.custoEQ) * q };
} else {
h++;
n = { codigo: l.codigo || "", descricao: l.descricao, unidade: l.unidade || "un", custoUnitario: Util.num(l.custoUnitario) };
}
if (!(n.custoUnitario > 0)) i++;
Orcamento.addItem(e, k, n, l.quantidade);
if (l.origemPdf) {
var r = e.etapas[e.etapas.length - 1], s = r && r.itens && r.itens[r.itens.length - 1];
if (s) s.origemPdf = l.origemPdf;
}
});
});
if (!this._novoOrcGravou(Store.salvarOrcamento(Auth.empresaId(), e), "importar a planilha")) return;
UI.fecharModal();
this.orcAtual = e; this.tela = "editor"; this.aba = "planilha"; this.render();
UI.toast("Importado: " + e.etapas.length + " etapas · " + (g + h) + " itens (" + g + " casados no SINAPI" + (i ? " · " + i + " sem custo p/ revisar" : "") + ").", "ok");
},
criarOrcamentoDoBIM: function (c, d) {
if (this._trialBloqueado()) { this._avisoTrial(); return; }
if (this._orcNovoRecusado()) return;
var e = (typeof BIMQto !== "undefined" && BIMQto.paraOrcamento) ? BIMQto.paraOrcamento(c) : null;
if (!e || !e.itens.length) { UI.toast("Nada pra lançar — o modelo não gerou quantitativos.", "erro"); return; }
var f = Orcamento.novo({ nome: d ? ("Levantamento BIM — " + d) : "Levantamento BIM (modelo IFC)" });
Orcamento.addEtapa(f, e.nome);
var g = f.etapas[f.etapas.length - 1].id;
e.itens.forEach(function (i) {
Orcamento.addItem(f, g, { codigo: "", descricao: i.descricao, unidade: i.unidade || "un", custoUnitario: 0 }, i.quantidade);
});
if (!this._novoOrcGravou(Store.salvarOrcamento(Auth.empresaId(), f), "lançar do BIM")) return;
this.orcAtual = f; this.tela = "editor"; this.aba = "planilha"; this.render();
var h = (c && c.resumo && c.resumo.nEstimados) || 0;
UI.toast("Lançado do BIM: " + e.itens.length + " serviços quantificados" + (h ? " (algumas quantidades estimadas — revise)" : "") + ". Agora case no SINAPI / informe os preços.", "ok");
},
_abrirPrint: function (c, d, e, f) {
this.fecharProposta();
this._propostaWord = (f && typeof f.word === "function") ? f.word : null;
this._propostaPdf = (f && typeof f.pdf === "function") ? f.pdf : null;
this._propostaAlternar = (f && f.alternar && typeof f.alternar.onClick === "function") ? f.alternar : null;
var g = String(c == null ? "" : c).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
if (this._tituloApp == null) this._tituloApp = document.title;
var h = (f && f.semEmpresaNoTitulo) ? "" : this._licNomeEmpresaTitulo();
try { document.title = (g || "Documento") + (h ? " — " + h : ""); } catch (l) {}
var i = (e && typeof Icones !== "undefined") ? Icones.get(e, 15) : "";
var j = document.createElement("div");
j.className = "proposta-overlay"; j.id = "proposta-print";
j.innerHTML =
'<div class="prop-toolbar no-print"><span class="ttl">' + i + Util.esc(g) + '</span>' +
(this._propostaPdf ? '<button class="btn sm success" data-acao="proposta-pdf" title="Grava o PDF direto: A4 em pé, com texto selecionável">' + (typeof Icones !== 'undefined' ? Icones.get('baixar', 15) : '') + ' Baixar PDF</button>' : '') +
'<button class="btn sm' + (this._propostaPdf ? '' : ' success') + '" data-acao="proposta-imprimir">' + (typeof Icones !== 'undefined' ? Icones.get('imprimir', 15) : '') + (this._propostaPdf ? ' Imprimir' : ' Imprimir / Salvar PDF') + '</button>' +
(this._propostaAlternar ? '<button class="btn sm" data-acao="proposta-alternar" title="A proposta sai nas duas versões: identificada e sem identificação">' + Util.esc(this._propostaAlternar.rotulo) + '</button>' : '') +
(this._propostaWord ? '<button class="btn sm" data-acao="proposta-word" title="Baixar este documento em Word (.docx), com o texto editável">' + (typeof Icones !== 'undefined' ? Icones.get('baixar', 15) : '') + ' Baixar em Word</button>' : '') +
'<button class="btn sm" data-acao="proposta-fechar">Fechar</button></div>' +
(this._propostaAlternar && this._propostaAlternar.aviso ? '<div class="no-print" role="alert" style="background:#b91c1c;color:#fff;font-weight:600;font-size:13px;padding:8px 14px">' + Util.esc(this._propostaAlternar.aviso) + '</div>' : '') +
d;
document.body.appendChild(j);
try {
if (!j.querySelector(".pg, .rel-doc")) {
var k = document.createElement("div");
k.className = "doc-folha";
while (j.childNodes.length > 1) k.appendChild(j.childNodes[1]);
j.appendChild(k);
}
} catch (l) {}
window.scrollTo(0, 0);
},
fecharProposta: function () {
var c = document.getElementById("proposta-print");
if (c) c.remove();
if (this._tituloApp != null) { try { document.title = this._tituloApp; } catch (d) {} this._tituloApp = null; }
},
_trialBloqueado: function () {
if (this._demo) return false;
if (typeof Licenca === "undefined") return false;
var c = Licenca.status(); if (!c) return false;
try { if (typeof TesteModulo !== "undefined" && TesteModulo.guardaGravacao && TesteModulo.guardaGravacao()) return true; } catch (d) {}
if (c.trial) return !c.ativo;
if (c.suspensa) return true;
return !c.ativo;
},
_aposVeredito: function (c, d) {
if (typeof Licenca === "undefined" || !Licenca.status) return;
var e = Licenca.status(), f = this;
if (!e || !e.trial) return;
if (d) { try { this.renderFundo(); } catch (g) {} }
if (e.pendente) {
if (typeof Telemetria !== "undefined" && Telemetria.exigirValidacao) Telemetria.exigirValidacao(function () { try { Telemetria.iniciar(); } catch (g) {} f.render(); });
return;
}
if (e.expirado) {
if (this._avisouTesteEncerrado) return;
this._avisouTesteEncerrado = true;
this._avisoTesteEncerrado();
} else if (e.testeValidar && !this._pediuValidacao) {
this._pediuValidacao = true;
if (typeof Telemetria !== "undefined" && Telemetria.validarContatos) Telemetria.validarContatos({ falta: e.testeFalta });
}
},
_avisoTesteEncerrado: function () {
var c = (typeof CONFIG !== "undefined" && CONFIG.licencaServer) ? String(CONFIG.licencaServer).replace(/\/$/, "") : "";
var d = this;
var e = false;
try { e = typeof Produto !== "undefined" && Produto.semTesteGratis(); } catch (f) {}
if (e) c = "";
UI.modal(e ? "Acesso do órgão não liberado" : "⏰ Seu período de teste terminou",
'<p style="margin:0 0 10px">' + (e ? 'Para continuar editando e exportando, ative a chave de acesso do CPLPRO (ou fale com a RA Engenharia).' : 'Para continuar editando e exportando, ative uma licença do OrçaPRO.') + '</p>' +
'<p class="muted" style="margin:0">O que você já montou continua aqui para consulta. ' + (c ? '<a href="' + c + '/planos" target="_blank" rel="noopener">Ver planos e comprar</a> · ' : '') + 'ou fale com a RA Engenharia pelo site.</p>', [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Já tenho a chave", classe: "primary", onClick: function () { UI.fecharModal(); d.abrirLicenca(); } }
]);
},
_avisoTrial: function () {
var c = (typeof Licenca !== "undefined") ? Licenca.status() : {};
var d;
try {
var e = typeof TesteModulo !== "undefined" && TesteModulo.guardaGravacao ? TesteModulo.guardaGravacao() : "";
if (e && typeof TesteModuloUI !== "undefined") { TesteModuloUI.oferta(e); return; }
} catch (f) {}
if (c.suspensa) {
UI.toast("Licença suspensa por falta de pagamento. Seus dados estão preservados; o acesso volta quando o pagamento compensar.", "erro");
try { if (typeof Cobranca === "undefined" || !Cobranca.mostrarAgora()) this.abrirLicenca(); } catch (f) {}
return;
}
if (c.expirada) d = "Sua licença venceu. Renove para continuar salvando e exportando.";
else if (c.outroDispositivo) d = "Esta licença está ativada em outra máquina. Fale com o suporte para liberar.";
else if (c.revalidar) d = "Reconecte à internet para revalidar sua licença (alguns dias sem checar).";
else if (c.trial && c.pendente) d = "Falta confirmar o seu telefone e o seu e-mail para começar o teste. Enquanto isso o app fica só para consulta.";
else if (c.trial && c.expirado) d = "⏰ Seu período de teste terminou. Ative uma licença (🔑) para continuar editando e exportando — seus orçamentos continuam aqui para consulta.";
else d = "" + (typeof Icones !== "undefined" ? Icones.get("cadeado", 15) : "") + " Ative sua licença (🔑) para salvar e exportar.";
UI.toast(d, "erro");
try { this.abrirLicenca(); } catch (f) {}
},
_persistirColunas: function () {
var c = this.orcAtual;
if (!c) return false;
if (Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(c)) {
if (this._avisouColunasAprovado !== c.id) {
this._avisouColunasAprovado = c.id;
UI.toast("Orçamento aprovado: a escolha de colunas vale só até fechar este orçamento (o aprovado não é alterado).", "ok", 7000);
}
return false;
}
return this.persistir();
},
persistir: function (c) {
if (!this.orcAtual) return false;
if (this.orcAtual._planoDaObra) { UI.toast("Isto é o plano de execução da obra, não o orçamento — nada foi gravado no orçamento. Recarregue a tela.", "erro"); return false; }
var d = false;
try { d = typeof TesteModulo !== "undefined" && TesteModulo.liberado && TesteModulo.liberado("orcamento"); } catch (n) { d = false; }
if (!this._demo && !d && typeof Gestao !== "undefined" && Gestao.soModela && Gestao.soModela()) {
var e = ""; try { e = typeof TesteModulo !== "undefined" && TesteModulo.bloqueado && TesteModulo.bloqueado("orcamento") ? "orcamento" : ""; } catch (n) {}
if (e && typeof TesteModuloUI !== "undefined") { TesteModuloUI.oferta(e); return false; }
UI.toast("Orçamentos faz parte do OrçaPRO. A sua licença é só da modelagem (NativBIM por disciplina) — nada foi gravado.", "erro"); return false; }
if (this._trialBloqueado()) {
var f = (typeof Licenca !== "undefined") ? Licenca.status() : {};
if (!this._avisouSalvar) {
this._avisouSalvar = true;
if (f && f.suspensa) this._avisoTrial();
else UI.toast("" + (typeof Icones !== "undefined" ? Icones.get("cadeado", 15) : "") + " Modo demonstração — para salvar, ative sua licença (🔑).", "erro");
}
return false;
}
if (Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(this.orcAtual)) {
if (this._avisouTravado !== this.orcAtual.id) {
this._avisouTravado = this.orcAtual.id;
var g = this, h = this.orcAtual;
UI.modal((typeof Icones !== "undefined" ? Icones.get("cadeado", 15) : "") + " Orçamento aprovado — alteração não gravada",
'<p style="font-size:13px">O <b>' + Util.esc(h.numero || "") + '</b> está <b>aprovado</b>. ' +
'O que foi aprovado é o preço que chegou ao cliente — mudá-lo por baixo faria o documento entregue e o que está aqui virarem coisas diferentes, sem registro nenhum da troca.</p>' +
'<p class="muted" style="font-size:12.5px">O caminho é a <b>revisão</b>: nasce como orçamento próprio (<b>' +
Util.esc(String(h.numero || "").replace(/-R\d+$/, "")) + '-R…</b>), já com todo o conteúdo copiado, e o aprovado fica intacto para consulta.</p>',
[
{ texto: "Voltar sem gravar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: (typeof Icones !== "undefined" ? Icones.get("mais", 15) : "") + " Criar revisão e editar nela", classe: "success",
onClick: function () { UI.fecharModal(); g.criarRevisao(h); } }
]);
}
return false;
}
if (!(c && c.daIA) && typeof IAEdit !== "undefined") IAEdit.limparDesfazer(this.orcAtual);
this._cronoMaterializar(this.orcAtual, c && c.cronoAntes);
try { Orcamento.sincronizarPrazo(this.orcAtual); } catch (n) {}
try { Orcamento.marcarDiaEdicao(this.orcAtual, Util.agoraISO()); } catch (n) {}
var i = Store.salvarOrcamento(Auth.empresaId(), this.orcAtual);
if (!i && Store.ultimaRecusa) {
var j = Store.ultimaRecusa;
try { this._relerAberto("recusa"); } catch (n) {}
var k = this;
var l = function () {
try {
if (!k._relModalAberto()) { try { k._relerAplicarPendente(); } catch (o) {} }
var n = k._recadoRecusa(j, c); UI.toast(n, "erro", k._msRecado(n));
} catch (o) {}
};
if (this._relModalAberto()) setTimeout(l, 0); else l();
return false;
}
if (!i && !this._avisouQuota) {
this._avisouQuota = true;
var m = !(typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin());
UI.toast(m
? "Não foi possível salvar — armazenamento cheio. Exporte um backup (💾) e remova a base SINAPI grande do navegador."
: "Não foi possível salvar — armazenamento deste aparelho cheio. Avise o administrador da conta.", "erro");
if (m && !(c && c.semBackupModal)) { try { this.abrirBackup(); } catch (n) {} }
} else if (i) { this._avisouQuota = false; try { this.backupAuto(); } catch (n) {} }
return !!i;
},
_REL_OBRA: { crono_obra: 1, obras: 1, rdo: 1, medicoes: 1, crono_selo: 1, crono_alt: 1 },
_listaIlegivel: function (c) {
try { var d = Store.ilegivel ? Store.ilegivel(c, "orcamentos") : null; return !!(d && d.bloqueia); }
catch (e) { return false; }
},
_ehAdminAqui: function () {
try { return !(typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin()); } catch (c) { return true; }
},
_ilegiveisTravando: function (c, d) {
if (!Store.ilegiveis) return [];
var e = d && Store.verificarIlegiveis
? Store.verificarIlegiveis(c, ["orcamentos"].concat((typeof Nuvem !== "undefined" && Nuvem.ENTIDADES) ? Nuvem.ENTIDADES : []))
: Store.ilegiveis(c);
return Util.arr(e).filter(function (f) { return f && f.bloqueia; });
},
_BKP_PAUSA: "_backup_pausa",
_bkpPausa: function (c) {
var d = null;
try { d = localStorage.getItem("orcapro:" + c + ":" + this._BKP_PAUSA); } catch (f) { return null; }
if (!d) return null;
try { var e = JSON.parse(d); return (e && typeof e === "object") ? e : { desde: "" }; }
catch (f) { return { desde: "" }; }
},
_bkpPausar: function (c, d, e) {
try {
localStorage.setItem("orcapro:" + c + ":" + this._BKP_PAUSA,
JSON.stringify({ desde: String(d || ""), entidades: Util.arr(e), em: Util.agoraISO() }));
return true;
} catch (f) { return false; }
},
_bkpRetomar: function (c) {
try { localStorage.removeItem("orcapro:" + c + ":" + this._BKP_PAUSA); } catch (d) {}
},
_desdeIlegivel: function (c) {
var d = "";
Util.arr(c).forEach(function (e) {
var f = String((e && (e.desde || e.em)) || "");
if (f && (!d || f < d)) d = f;
});
return d;
},
_antesDeTxt: function (c) {
if (!c) return "";
var d = Util.fmtData(c);
return d && d !== "—" ? "de antes de " + d : "";
},
backupPausaFim: function () {
if (!this._ehAdminAqui()) { UI.toast("Só o administrador da conta pode religar o backup automático. Avise-o.", "erro"); return; }
var c = Auth.empresaId(), d = this._bkpPausa(c);
if (!d) { UI.toast("O backup automático já está ligado.", "ok"); this.render(); return; }
var e = this._antesDeTxt(d.desde), f = String.fromCharCode(10);
var g = false;
try {
g = window.confirm("Voltar a fazer backup automático?" + f + f +
"Faça isso só se NÃO houver um backup " + (e || "de antes do problema") + " para restaurar." + f + f +
"Os próximos backups automáticos vão entrar na pasta e, com o tempo, os arquivos antigos saem da rotação — inclusive o de antes do problema, se ele existir.");
} catch (h) { g = false; }
if (!g) return;
this._bkpRetomar(c);
this._bkpUltimo = 0;
try { console.warn("[backup] pausa encerrada pelo administrador (sem backup de antes do problema)"); } catch (h) {}
this.render();
UI.toast("Backup automático ligado de novo. A próxima alteração gera uma cópia.", "ok");
},
_avisosDadoGestao: function () {
var c, d = this._ehAdminAqui();
try { c = Auth.empresaId(); } catch (g) { return ""; }
var e = this._ilegiveisTravando(c, false);
if (e.length) {
e.forEach(function (g) { try { if (g.entidade === "orcamentos") Store.listarOrcamentos(c); else Store.listar(c, g.entidade); } catch (h) {} });
e = this._ilegiveisTravando(c, false);
}
if (e.length) return UI.renderAvisoIlegivel(e, d);
var f = this._bkpPausa(c);
return f ? UI.renderAvisoPausa(f, d, this._antesDeTxt(f.desde)) : "";
},
_avisarIlegiveis: function (c) {
var d = Auth.empresaId();
var e = this._ilegiveisTravando(d, c);
if (!e.length) return;
var f = e.map(function (j) { return j.entidade; }).sort().join(",");
if (this._ilegAvisado === f) return;
this._ilegAvisado = f;
var g = e.filter(function (j) { return j.entidade === "orcamentos"; })[0] || e[0];
var h = e.filter(function (j) { return j !== g; }).map(function (j) { return Store.nomeEntidade ? Store.nomeEntidade(j.entidade) : j.entidade; });
var i = "⚠ " + Store.recadoIlegivel(g, { admin: this._ehAdminAqui() }) + (h.length ? " Também ilegíveis: " + h.join(", ") + "." : "");
UI.toast(i, "erro", this._msRecado(i));
if (this.tela === "lista") { try { this.render(); } catch (j) {} }
},
liberarIlegiveis: function () {
if (!this._ehAdminAqui()) { UI.toast("Só o administrador da conta pode recomeçar a lista (é a mesma decisão de restaurar o backup). Avise-o.", "erro"); return; }
var c = this, d = Auth.empresaId();
var e = this._ilegiveisTravando(d, true);
if (!e.length) { this._ilegAvisado = null; UI.toast("Não há dado ilegível neste aparelho agora.", "ok"); this.render(); return; }
var f = e.map(function (r) { return Store.nomeEntidade(r.entidade) + " (" + Math.max(1, Math.round((r.bytes || 0) / 1024)) + " KB)"; }).join(", ");
var g = this._desdeIlegivel(e), h = this._antesDeTxt(g);
var i = !!(typeof Nuvem !== "undefined" && Nuvem.ligado);
var j = String.fromCharCode(10);
var k = "Recomeçar sem o conteúdo ilegível?" + j + j + "Parte(s): " + f + "." + j + j +
"O conteúdo ilegível fica GUARDADO À PARTE neste aparelho — nada é apagado — e essa parte passa a começar vazia." + j + j +
(i ? "A sincronização traz de volta o que estiver na nuvem. " : "") +
"O que só existia no conteúdo ilegível volta restaurando o backup " + (h ? h + " " : "") + "(💾) ou com o suporte da RA, a partir da cópia guardada. " +
"O backup automático fica parado até você restaurar, para esse arquivo não sair da rotação.";
var l = false;
try { l = window.confirm(k); } catch (r) { l = false; }
if (!l) return;
var m = [], n = [];
e.forEach(function (r) {
var s = Store.liberarIlegivel(d, r.entidade);
if (s && s.ok) m.push(r.entidade);
else n.push(Store.nomeEntidade(r.entidade) + (s && s.motivo === "copia" ? " (sem espaço para guardar a cópia)" : ""));
});
if (m.length) this._bkpPausar(d, g, m);
this._ilegAvisado = null;
try { console.warn("[app] recomeçar sem o conteúdo ilegível: liberadas " + JSON.stringify(m) + ", recusadas " + JSON.stringify(n)); } catch (r) {}
this.render();
if (m.length) {
var o = m.map(function (r) { return r === "orcamentos" ? "a lista de orçamentos" : "os dados de \"" + Store.nomeEntidade(r) + "\""; });
var p = "Pronto: " + (o.length > 1 ? o.slice(0, -1).join(", ") + " e " + o[o.length - 1] : o[0]) +
(o.length > 1 ? " recomeçaram" : " recomeçou") + "; a cópia do conteúdo ilegível continua guardada neste aparelho. " +
(i ? "A nuvem está trazendo de volta o que ela tem. " : "") +
"Para trazer o resto, abra 💾 Backup e restaure o arquivo " + (h || "de antes do problema") +
" (o nome do arquivo traz a data). O backup automático fica parado até lá, para esse arquivo não sair da rotação.";
UI.toast(p, "ok", this._msRecado(p));
if (i && Nuvem.sincronizar) {
try { Nuvem.sincronizar(d).then(function () { try { c.renderFundo(); } catch (r) {} }, function () {}); } catch (r) {}
}
}
if (n.length) {
var q = "NÃO recomeçou: " + n.join(", ") + ". O conteúdo ilegível continua no lugar (ele é a única cópia). Libere espaço (🗂 Tabelas › Saúde do armazenamento) e fale com o suporte da RA.";
UI.toast(q, "erro", this._msRecado(q));
}
},
_relModalAberto: function () {
try { return !!(document.getElementById("modal-bg") || document.querySelector(".modal-bg")); } catch (c) { return false; }
},
_relOcupado: function () {
try {
var c = document.body;
if (c && c.classList && (c.classList.contains("gx-arrastando") || c.classList.contains("pn-redim"))) return true;
var d = document.activeElement;
if (!d || d === c) return false;
if (d.getAttribute && d.getAttribute("data-rel-livre") != null) return false;
var e = String(d.tagName || "").toUpperCase();
if (e === "TEXTAREA" || e === "SELECT") return true;
if (e === "INPUT") return !/^(checkbox|radio|button|submit|reset|image|range|color|file)$/i.test(String(d.type || ""));
return !!(d.isContentEditable || (d.getAttribute && d.getAttribute("contenteditable") != null && d.getAttribute("contenteditable") !== "false"));
} catch (f) { return false; }
},
_relTexto: function (c) {
var d = String((c && c.tagName) || "").toUpperCase();
return d === "TEXTAREA" || (d === "INPUT" && !/^(checkbox|radio|button|submit|reset|image|range|color|file)$/i.test(String(c.type || "")));
},
_relGravarCampo: function () {
var c = this._relCampo, d;
try {
if (!c || c.el !== document.activeElement || !c.el.isConnected || c.el.disabled || c.el.readOnly || c.el.value === c.v) return false;
c.v = c.el.value;
this._relJanelaFora = true;
try { d = new Event("change", { bubbles: true }); } catch (e) { d = document.createEvent("Event"); d.initEvent("change", true, false); }
try { c.el.dispatchEvent(d); } finally { this._relJanelaFora = false; }
return true;
} catch (e) { return false; }
},
_relRenderComCampo: function () {
if (!this._relerRenderPendente || (this._rtok || 0) !== this._relerRenderTok || this._relModalAberto()) return;
var c = document.activeElement, d = document.getElementById("main");
if (!this._relTexto(c) || !d || !d.contains(c) || c.value !== c.defaultValue) return;
var e, f, g = c.tagName.toLowerCase();
for (e = 0; e < c.attributes.length; e++) {
f = c.attributes[e];
if (f.name === "id" || f.name === "name" || f.name.indexOf("data-") === 0) g += "[" + f.name + "='" + String(f.value).replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\a ") + "']";
}
if (g.indexOf("[") < 0 || d.querySelectorAll(g).length !== 1) return;
var h = null, i = null; try { h = c.selectionStart; i = c.selectionEnd; } catch (k) {}
this._relerRenderPendente = false;
this.render();
var j = d.querySelectorAll(g);
if (j.length !== 1) return;
try { j[0].focus({ preventScroll: true }); if (h != null) j[0].setSelectionRange(h, i); } catch (k) {}
},
_relPonteiro: function () {
var c = this._relPonteiroEm ? Date.now() - this._relPonteiroEm : -1;
return c >= 0 && c < 10000;
},
_REL_FORMS: ["bdi-", "og-", "cron-", "exec-", "pc-", "lg-"],
_relFormSujo: function () {
try {
var c = this._REL_FORMS.map(function (l) { return "#main input[id^='" + l + "'],#main select[id^='" + l + "'],#main textarea[id^='" + l + "']"; }).join(",");
var d = document.querySelectorAll(c), e, f, g, h;
for (e = 0; e < d.length; e++) {
g = d[e]; h = String(g.type || "").toLowerCase();
if (g.disabled || g.readOnly) continue;
if (String(g.tagName).toUpperCase() === "SELECT") {
var i = false, j = false;
for (f = 0; f < g.options.length; f++) { if (g.options[f].defaultSelected) i = true; if (g.options[f].defaultSelected !== g.options[f].selected) j = true; }
if (i ? j : g.selectedIndex > 0) return true;
} else if (h === "checkbox" || h === "radio") {
if (g.checked !== g.defaultChecked) return true;
} else if (g.value !== g.defaultValue) {
var k = document.createElement(g.tagName); if (h && h !== "textarea") k.type = h;
k.value = g.defaultValue;
if (g.value !== k.value) return true;
}
}
} catch (l) {}
return false;
},
_relSegurar: function (c) { return this._relOcupado() || this._relPonteiro() || (!!c && this._relFormSujo()); },
_relRender: function () {
var c = null; try { c = document.activeElement; } catch (e) {}
var d = !!(c && c.getAttribute && c.getAttribute("data-crono-busca") != null);
this.render();
if (d) this._cronoBuscaFocar();
},
_relerAberto: function (c, d) {
if (!Auth.usuario() || this.tela === "login" || this._janelaSemDado) return;
if (this.tela === "lista") {
if (!this._relModalAberto() && !this._relSegurar()) { this._relerRenderPendente = false; try { this._relRender(); } catch (m) {} }
else this._relerDeverRender();
return;
}
if (this.tela !== "editor" || !this.orcAtual) return;
var e = Auth.empresaId(), f = this.orcAtual, g = null;
try { g = Store.obterOrcamento(e, f.id); } catch (m) { return; }
if (!g && this._listaIlegivel(e)) return;
var h = this._relModalAberto();
if (!g) {
if (h) { this._relerPendente = c || "orcamentos"; this._relerVigiar(); return; }
if (this._janela) {
this._relerPendente = null; this._relerRenderPendente = false;
this._janelaRecado("Este orçamento foi excluído em outra janela.");
return;
}
var i = f.numero || "";
this.orcAtual = null; this.tela = "lista";
this._relerPendente = null; this._relerRenderPendente = false;
try { this.render(); } catch (m) {}
if (c !== "recusa") { var j = "O orçamento " + i + " foi excluído em outra janela (ou em outro aparelho) — o editor foi fechado. Se precisar dele de volta, restaure do backup."; UI.toast(j, "erro", this._msRecado(j)); }
return;
}
var k = String(g.atualizadoEm || "") === String(f.atualizadoEm || "");
if (k) {
var l = this._REL_OBRA[c] ? c : ((d && this._REL_OBRA[d]) ? d : null);
if (!(l && this.aba === "cronograma")) return;
if (l === "crono_obra") { try { this._cronoPilhaConferir("outra-janela"); } catch (m) {} }
if (h) { this._relerPendente = l; this._relerVigiar(); return; }
if (this._relSegurar()) { this._relerDeverRender(); return; }
this._relerPendente = null; this._relerRenderPendente = false;
try { this._relRender(); } catch (m) {}
return;
}
if (h) { this._relerPendente = c || "orcamentos"; this._relerVigiar(); return; }
this.orcAtual = g;
try { this._cronoPilhaConferir("outra-janela"); } catch (m) {}
if (this._relSegurar()) { this._relerPendente = null; this._relerDeverRender(); return; }
this._relerPendente = null; this._relerRenderPendente = false;
try { this._relRender(); } catch (m) {}
},
renderFundo: function () {
if (this._relSegurar(true)) { this._relerDeverRender(true); return false; }
this._relRender();
return true;
},
_relerDeverRender: function (c) {
this._relerSoFundo = !!c && (!this._relerRenderPendente || this._relerSoFundo !== false);
this._relerRenderPendente = true;
this._relerRenderTok = this._rtok || 0;
this._relerVigiar();
},
_relerVigiar: function () {
var c = this;
if (this._relerTimer || !(this._relerPendente || this._relerRenderPendente)) return;
this._relerTimer = setInterval(function () { c._relerAplicarPendente(); }, 500);
},
_relerAplicarPendente: function () {
if (this._relerRenderPendente && (this._rtok || 0) !== this._relerRenderTok) this._relerRenderPendente = false;
if (!(this._relerPendente || this._relerRenderPendente)) { if (this._relerTimer) { clearInterval(this._relerTimer); this._relerTimer = null; } return; }
if (this._relModalAberto() || this._relOcupado() || this._relPonteiro()) return;
if (!this._relerPendente && this._relerSoFundo && this._relFormSujo()) return;
if (this._relerTimer) { clearInterval(this._relerTimer); this._relerTimer = null; }
var c = this._relerPendente;
this._relerPendente = null;
if (c) { try { this._relerAberto(c); } catch (d) {} }
if (this._relerRenderPendente && (this._rtok || 0) === this._relerRenderTok && !this._relModalAberto() && !this._relSegurar(this._relerSoFundo)) {
this._relerRenderPendente = false;
try { this._relRender(); } catch (d) {}
}
this._relerVigiar();
},
_relerAgendar: function (c) {
var d = this;
if (!this._relerMotivos) this._relerMotivos = {};
this._relerMotivos[c || "?"] = 1;
if (this._relerEspera) return;
this._relerEspera = setTimeout(function () {
var e = d._relerMotivos || {}, f = null, g = null, h;
d._relerMotivos = {}; d._relerEspera = null;
for (h in e) { if (Object.prototype.hasOwnProperty.call(e, h) && d._REL_OBRA[h]) { g = h; break; } }
if (e.orcamentos || e._lapides) f = "orcamentos";
else f = g;
if (!f) f = e.visivel ? "visivel" : "?";
try { d._relerAberto(f, g); } catch (i) {}
}, 120);
},
_novoOrcGravou: function (c, d) {
if (c) return true;
var e = null; try { e = Store.ultimaRecusa || null; } catch (g) { e = null; }
var f = e ? this._recadoRecusa(e, { rotulo: d })
: "Não consegui gravar: o armazenamento deste aparelho recusou (cheio?). Libere espaço em Backup e tente de novo.";
f += " Nada foi criado.";
UI.toast(f, "erro", this._msRecado(f));
return false;
},
_recadoRecusa: function (c, d) {
c = c || {};
var e = "";
try {
var f = c.tipo === "apagado" ? c.lapideEm : c.discoEm;
var g = f ? new Date(f) : null;
if (g && !isNaN(g.getTime())) e = " às " + g.toLocaleTimeString("pt-BR");
} catch (k) { e = ""; }
var h = (d && d.rotulo) ? " (" + String(d.rotulo) + ")" : "";
var i = this._relModalAberto();
if (c.tipo === "corrompido") {
var j = true;
try { j = !(typeof Auth !== "undefined" && Auth.ehAdmin && !Auth.ehAdmin()); } catch (k) { j = true; }
return Store.recadoIlegivel({ entidade: c.entidade || "orcamentos", bytes: c.bytes, copiaOk: c.copiaOk, desde: c.desde },
{ recusou: true, rotulo: d && d.rotulo, aberto: this.tela === "editor" && !!this.orcAtual, admin: j });
}
if (c.tipo === "apagado") {
return "O orçamento " + (c.numero || "") + " foi excluído em outra janela (ou em outro aparelho)" + e + ". Nada foi gravado" +
(i ? ". Feche este quadro: o editor será fechado." : " e o editor foi fechado.") + " Se precisar dele de volta, restaure do backup.";
}
if (c.tipo === "incerto") {
return "Não consegui conferir se este orçamento foi alterado em outra janela (ou em outro aparelho). A sua última alteração" + h +
" não foi gravada, para não arriscar apagar a outra. Recarregue o app (F5) e refaça.";
}
return "Este orçamento foi alterado em outra janela (ou em outro aparelho)" + e + ". A sua última alteração" + h +
" não foi gravada, para não apagar a outra. " +
(i ? "Feche este quadro: a tela será atualizada com o que está salvo."
: "A tela foi atualizada com o que está salvo: confira e refaça, se ainda for preciso.");
},
_ACAO_CRONO_RE: /^crono-(rede|extra|cal|avanco|bases|alt|busca|filtro|pilha|sino|uso|inicio|camadas|teto|compat|comp)-/,
_acoesCrono: {},
_acaoCrono: function (c, d, e) {
var f = this._ACAO_CRONO_RE.exec(String(c == null ? "" : c));
if (!f) return false;
var g = f[1], h = null;
if (this._acoesCrono && Object.prototype.hasOwnProperty.call(this._acoesCrono, g)) h = this._acoesCrono[g];
if (!h) h = this["_acoesCrono_" + g] || null;
if (!h) return false;
var i = typeof h === "function" ? h : (Object.prototype.hasOwnProperty.call(h, c) ? h[c] : null);
if (typeof i !== "function") return false;
return i.call(this, d, e, c) !== false;
},
_cronoAlvoTomadas: function (c) {
var d = this, e = c.salvar;
var f = c.tipo === "plano" ? String((c.plano && c.plano.obraId) || (c.obra && c.obra.id) || "") : String((c.orc && c.orc.id) || "");
c.chave = (c.tipo === "plano" ? "plano:" : "orc:") + f;
if (!Object.prototype.hasOwnProperty.call(c, "avancoRec")) c.avancoRec = null;
c.foto = function () { return d._cronoFoto(c); };
c.restaurar = function (h, i) { return d._cronoRestaurar(c, h, i); };
var g = null;
try { g = c.foto(); } catch (h) { g = null; }
c.salvar = function (h) {
var i = e(h);
if (!i || g === null) return i;
var j = null;
try { j = c.foto(); } catch (k) { j = null; }
if (j !== null && j !== g) {
try { d._cronoDepoisDeSalvar(c, g, j, h || {}); }
catch (k) { try { console.warn("[cronograma] depois do salvar falhou (o cronograma foi gravado):", k); } catch (l) {} }
g = j;
}
return i;
};
return c;
},
_cronoFoto: function (c) {
if (!c || typeof CronoPilha === "undefined" || typeof CronoPilha.canon !== "function") return null;
var d = c.avancoRec, e = (d && typeof d === "object") ? { nos: d.nos, corte: d.corte } : null;
return CronoPilha.canon({ c: c.cron, a: e });
},
_cronoRestaurar: function (c, d, e) {
if (!c || c.travado) return false;
var f = null;
try { f = typeof d === "string" ? JSON.parse(d) : d; } catch (m) { f = null; }
if (!f || typeof f !== "object" || !f.c || typeof f.c !== "object" || Array.isArray(f.c)) return false;
var g = null;
try { g = JSON.parse(this._cronoFoto(c) || "null"); } catch (m) { g = null; }
var h = typeof CronoPilha !== "undefined" ? CronoPilha : null;
var i = !!h && h.canon(f.a || null) !== h.canon((g && g.a) || null);
if (i) return typeof this._cronoRestaurarAvanco === "function" ? this._cronoRestaurarAvanco(c, f, e) : false;
var j = c.cron, k, l = JSON.parse(JSON.stringify(f.c));
for (k in j) if (Object.prototype.hasOwnProperty.call(j, k)) delete j[k];
for (k in l) if (Object.prototype.hasOwnProperty.call(l, k)) j[k] = l[k];
return c.salvar(e);
},
_cronoDepoisDeSalvar: function (c, d, e, f) {
return (typeof this._cronoUsoDepois === "function") ? this._cronoUsoDepois(c, d, e, f || {}) : null;
},
_cronoRecursosBoot: function () {
try {
if (typeof Cronograma === "undefined" || typeof Cronograma.definirRecursos !== "function") return null;
var c = {}, d, e = (typeof CONFIG !== "undefined" && CONFIG && CONFIG.cronoRecursos) || null, f = null;
if (e && typeof e === "object") for (d in e) if (Object.prototype.hasOwnProperty.call(e, d)) c[d] = e[d];
try {
var g = (typeof localStorage !== "undefined" && localStorage) ? localStorage.getItem("orcapro:tela:crono-recursos:v1") : null;
if (g) f = JSON.parse(g);
} catch (k) { f = null; }
if (f && typeof f === "object" && !Array.isArray(f)) for (d in f) if (Object.prototype.hasOwnProperty.call(f, d)) c[d] = f[d];
var h = Cronograma.definirRecursos(c), i = [];
for (d in h) if (Object.prototype.hasOwnProperty.call(h, d) && h[d] === false) i.push(d);
var j = i.length ? "[cronograma] recursos DESLIGADOS nesta instalação: " + i.join(", ") +
(i.indexOf("motor") > -1 ? " — as datas são as que a versão 1.2.81 calcula" : "") +
" (CONFIG.cronoRecursos e a chave local orcapro:tela:crono-recursos:v1)" : "";
if (j && this._cronoRecursosAvisado !== j) {
this._cronoRecursosAvisado = j;
try { console.info(j); } catch (k) {}
}
return h;
} catch (k) { return null; }
},
_PREVIAS: { ativos: ["orcapro:tela:ativos:v1", '{"ativos":true}'], icamento: ["orcapro:tela:icamento-recursos:v1", '{"plano":true}'], cristal: ["orcapro:tela:bim-cristal:v1", '{"cristal":true}'], visual: ["orcapro:tela:visual:v1", '{"visual":true}'], modelador: ["orcapro:tela:bim-modelador:v1", '{"modelador":true}'], madeng: ["orcapro:tela:madeng:v1", '{"madeng":true}'], orcamento: ["orcapro:tela:orcamento-guiado:v1", '{"guiado":true}'], motor: ["orcapro:tela:motor:v1", '{"motor":true}'] },
_previaDaUrl: function () {
try {
var c = /[?&]previa=([a-z0-9,-]+)/i.exec(location.search || ""); if (!c) return null;
var d = this, e = [];
String(c[1]).toLowerCase().split(",").forEach(function (j) {
var k = /-desligar$/.test(j), l = j.replace(/-desligar$/, ""), m = d._PREVIAS[l];
if (!m) return;
if (k) localStorage.removeItem(m[0]); else localStorage.setItem(m[0], m[1]);
e.push({ nome: l, ligada: !k });
});
if (!e.length) return null;
var f = String(location.search || "").replace(/([?&])previa=[^&]*&?/i, "$1").replace(/[?&]$/, "");
try { history.replaceState(null, "", location.pathname + f + location.hash); } catch (j) {}
var g = e.filter(function (j) { return j.ligada; }).map(function (j) { return j.nome; }), h = e.filter(function (j) { return !j.ligada; }).map(function (j) { return j.nome; });
var i = (g.length ? "Prévia ligada nesta instalação: " + g.join(", ") + "." : "") + (h.length ? (g.length ? " " : "") + "Prévia desligada nesta instalação: " + h.join(", ") + "." : "");
try { console.info("[previa] " + i); } catch (j) {}
setTimeout(function () { try { if (typeof UI !== "undefined" && UI.toast) UI.toast(i, "ok"); } catch (j) {} }, 2500);
return e.length === 1 ? e[0] : { lista: e };
} catch (j) { return null; }
},
_regMotor: 1,
_cronoTetoBytes: null,
_cronoTetoCtx: function (c) {
if (!c) return null;
if (!this._cronoTetoBytes || typeof this._cronoTetoBytes !== "object") this._cronoTetoBytes = {};
var d = Object.prototype.hasOwnProperty.call(this._cronoTetoBytes, c.chave || "") ? this._cronoTetoBytes[c.chave] : null;
if (c.tipo === "plano") {
var e = null;
try { e = c.orc && c.orc._iaOrc ? c.orc._iaOrc : null; } catch (f) { e = null; }
return { plano: c.plano || null, cronOrc: e, obra: c.obra || null, bytesAntes: d };
}
return { obra: null, bytesAntes: d };
},
_cronoTetoLembrar: function (c, d) {
if (!c || !d || d.bytes == null) return;
if (!this._cronoTetoBytes || typeof this._cronoTetoBytes !== "object") this._cronoTetoBytes = {};
this._cronoTetoBytes[c.chave || ""] = d.bytes;
},
_cronoMedidorTeto: function (c) {
var d = this;
return function (e) {
if (!c || !c.orc || typeof Cronograma === "undefined" || !Cronograma.materializarCrono) return null;
var f = {}, g, h = c.orc;
for (g in h) if (Object.prototype.hasOwnProperty.call(h, g)) f[g] = h[g];
f.cronograma = JSON.parse(JSON.stringify(e || {}));
var i = d._cronoTetoCtx(c), j = null;
try { j = Cronograma.materializarCrono(f, { teto: i, inicioEfetivo: d._cronoInicioEfetivo(c) }); } catch (k) { j = null; }
return (j && j.teto && j.teto.cresceu !== false) ? j.teto : null;
};
},
_cronoInicioEfetivo: function (c) {
if (!c) return null;
if (c.tipo === "plano") return c.inicioObra || this._cronoInicioObra(c.obra);
var d = c.cron && c.cron.params, e = d && d.dataInicio;
return (typeof e === "string" && /^\d{4}-\d{2}-\d{2}/.test(e)) ? e.slice(0, 10) : null;
},
_cronoKB: function (c) { return String(Math.round((Number(c) || 0) / 102.4) / 10).replace(".", ","); },
_CRONO_TETO_FUNCOES: [["rede", "tipos de ligação e restrições (TT/IT/datas)"], ["cal", "calendários das frentes"], ["extras", "tarefas sem preço"],
["sombra", "datas guardadas para aparelhos de versão anterior"], ["textosIA", "textos da IA"], ["origemIA", "origem da IA nas ligações e equipes"],
["mapas1281", "durações, dependências e demais mapas do cronograma"]],
_cronoTetoOcupa: function (c) {
var d = (c && c.porFuncao) || {}, e = this;
var f = this._CRONO_TETO_FUNCOES.filter(function (g) { return (d[g[0]] || 0) > 0; })
.sort(function (g, h) { return (d[h[0]] || 0) - (d[g[0]] || 0); });
return f.map(function (g) { return g[1] + " " + e._cronoKB(d[g[0]]) + " KB"; }).join(" · ");
},
_cronoTetoPortaTexto: function (c, d, e) {
var f = (c && c.orc && c.orc.numero) ? String(c.orc.numero) : "de origem";
if (e.id === "marca-ia")
return { rotulo: "Guardar no plano só a marca da IA",
texto: (e.marcados || 0) + " texto(s) da IA ficam só no orçamento " + f + "; a tela continua mostrando cada um, com a origem. Os " +
(e.soNoPlano || 0) + " texto(s) que só existem neste plano continuam aqui." };
if (e.id === "sem-origem-ia")
return { rotulo: "Não guardar no plano quem definiu cada ligação e equipe",
texto: "A IA passa a tratar essas " + (e.ligacoes || 0) + " ligações e equipes como decididas por alguém e não as troca sem você marcar; o orçamento guarda a origem das dele." +
(e.aplica.indexOf("marca-ia") > -1 ? " Junto: " + (e.marcados || 0) + " texto(s) da IA iguais aos do orçamento ficam só lá." : "") };
if (e.id === "sem-sombra")
return { rotulo: "Gravar sem as datas para aparelhos de versão anterior nesta obra",
texto: "Aparelhos com a versão 1.2.81 vão mostrar outras datas nesta obra até serem atualizados." +
(e.aplica.length > 1 ? " Junto: os textos da IA iguais aos do orçamento ficam só lá, e a origem das ligações da IA não fica no plano." : "") };
return { rotulo: "Aceitar que aparelhos 1.2.81 não iniciem o plano desta obra",
texto: "Nos aparelhos com a versão 1.2.81, “Iniciar plano de execução” e “Reiniciar a partir deste orçamento” vão recusar com “Avise o suporte”. Nada se perde, e as datas que eles mostram continuam as mesmas. Atualizar o app resolve." };
},
_cronoTetoRecado: function (c, d, e) {
e = e || {};
if (!d) return "";
var f = this, g = (typeof Util !== "undefined" && Util.esc) ? Util.esc : function (o) { return String(o); };
var h = (c && c.tipo === "plano") || d.alvo === "plano";
var i = h ? String((c && c.obra && c.obra.nome) || "") : String((c && c.orc && (c.orc.numero || c.orc.nome)) || "");
var j = h
? "O plano de execução da obra " + i + " ficaria com " + this._cronoKB(d.bytes) + " KB; o limite é " + this._cronoKB(d.teto) +
" KB, porque o planejamento de todas as obras sincroniza num documento só. Nada foi gravado."
: "O cronograma do orçamento " + i + " ficaria com " + this._cronoKB(d.bytes) + " KB no plano que um aparelho com a versão 1.2.81 montaria a partir dele; o limite é " +
this._cronoKB(d.teto) + " KB (a 1.2.81 recusa iniciar o plano de execução acima disso, porque o planejamento de todas as obras sincroniza num documento só). Nada foi gravado.";
var k = this._cronoTetoOcupa(d);
var l = ' data-alvo="' + (h ? "plano" : "orc") + '" data-obra="' + g(String((c && c.obra && c.obra.id) || (c && c.plano && c.plano.obraId) || "")) +
'" data-orc="' + g(String((c && c.orc && c.orc.id) || "")) + '"';
var m = '<p>' + g(j) + '</p>' + (k ? '<p class="muted">O que mais ocupa: ' + g(k) + '.</p>' : "");
var n = d.portas || [];
if (n.length) {
n.forEach(function (o) {
var p = f._cronoTetoPortaTexto(c, d, o);
m += '<div class="card" style="margin:8px 0;padding:10px"><button class="btn primary sm" data-acao="crono-teto-' + g(o.id) + '"' + l +
' data-portas="' + g(o.aplica.join(",")) + '" data-libera="' + g(String(o.libera || 0)) + '">' + g(p.rotulo) + '</button>' +
'<p class="muted" style="margin:6px 0 0">' + g(p.texto) + ' Libera ' + f._cronoKB(o.libera) + ' KB (fica com ' + f._cronoKB(o.bytes) +
' KB). Depois, refaça a operação.</p></div>';
});
} else {
m += '<p>Nenhuma mudança de forma resolve sozinha: escolha o que desfazer do que foi criado em [Ver o que ocupa espaço].</p>';
}
m += '<p><button class="btn ghost sm" data-acao="crono-teto-ver"' + l + '>Ver o que ocupa espaço</button></p>';
this._cronoTetoUltimo = { alvo: c, teto: d, texto: j };
if (!e.semModal && typeof UI !== "undefined" && UI.modal) {
UI.modal("Limite de espaço do cronograma", m, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
}
return j + (k ? " O que mais ocupa: " + k + "." : "");
},
_cronoTetoGuardas: function (c) {
if (this._trialBloqueado()) {
var d = (typeof Licenca !== "undefined" && Licenca.status) ? (Licenca.status() || {}) : {};
if (d.suspensa && this._avisoTrial) this._avisoTrial();
else UI.toast("Modo demonstração — para mudar a forma do cronograma, ative sua licença (🔑). Nada foi gravado.", "erro");
return false;
}
if (typeof Janelas !== "undefined" && Janelas.podeEditar && !Janelas.podeEditar(Store)) { UI.toast("Esta janela não grava o cronograma — use a janela principal. Nada foi gravado.", "erro"); return false; }
if (c.alvo === "plano") {
var e = this._cronoSemPermissao(c.obra);
if (e) { UI.toast(e + " Nada foi gravado.", "erro"); return false; }
}
return true;
},
_cronoTetoAplicar: function (c, d) {
var e = this;
if (!this._cronoTetoGuardas(c)) return true;
if (c.alvo !== "plano") return this._cronoTetoSemIniciar(c);
var f = this._cronoObraCtx(c.obra);
if (f.erro) { UI.toast(f.erro, "erro"); return true; }
if (f.lista === null) { UI.toast(this._cronoSemLista(f, "mudar a forma do plano da obra", "Não consegui ler o planejamento das obras deste aparelho — nada foi gravado. Recarregue o app."), "erro"); return true; }
if (!f.plano) { UI.toast("Esta obra não tem plano de execução — nada a mudar. Nada foi gravado.", "erro"); return true; }
var g = function () {
var h = f.plano, i = {}, j;
for (j in h) if (Object.prototype.hasOwnProperty.call(h, j)) i[j] = h[j];
var k = CronoBase.normalizarIaResumo(h.iaResumo) || {};
if (d.indexOf("marca-ia") > -1) k.texto = 1;
if (d.indexOf("sem-origem-ia") > -1) k.origem = 1;
k.em = Util.agoraISO().slice(0, 10);
if (k.texto || k.origem) i.iaResumo = k;
var l = CronoBase.bytesPlano(h);
var m = (f.orc && String(f.orc.id) === String(h.orcamentoId)) ? f.orc.cronograma : null;
if (d.indexOf("sem-sombra") > -1) {
i.cronograma = JSON.parse(JSON.stringify(h.cronograma || {}));
if (!i.cronograma.mat || typeof i.cronograma.mat !== "object") i.cronograma.mat = { v: 1 };
i.cronograma.mat.semSombra = true;
var n = f.orc ? CronoBase.orcDaObra(f.orc, { plano: i, avanco: CronoBase.avanco ? CronoBase.avanco(f.lista, h.obraId) : null }, h.obraId) : null;
if (n) { try { Cronograma.materializarCrono(n, { inicioEfetivo: e._cronoInicioObra(f.obra) }); } catch (q) {} }
}
var o = CronoBase.salvarPlano(f.lista, i, { agora: Util.agoraISO(), por: e._cronoPor(), cronOrc: m });
if (!o.ok) { UI.toast("A forma do plano da obra " + String(f.obra.nome || "") + " NÃO foi mudada: " + o.erro, "erro"); return; }
if (!Store.salvarVarios(f.eid, CronoBase.ENTIDADE, o.gravar, true)) {
UI.toast(e._cronoPorQueRecusou(f.eid, CronoBase.ENTIDADE, "mudar a forma do plano da obra " + String(f.obra.nome || "")) ||
("A forma do plano NÃO foi mudada — " + e._CRONO_RECUSA_ARMAZ + ". Nada mudou."), "erro");
return;
}
var p = CronoBase.bytesPlano(o.plano);
if (UI.fecharModal) UI.fecharModal();
UI.toast("Plano da obra " + String(f.obra.nome || "") + ": liberou " + e._cronoKB(l - p) + " KB (" + e._cronoKB(l) + " → " + e._cronoKB(p) +
" KB). Agora refaça a operação." + (o.msg ? " " + o.msg : ""), "ok");
try { e.render(); } catch (q) {}
};
if (d.indexOf("sem-sombra") > -1) {
UI.modal("Gravar sem as datas para aparelhos de versão anterior",
'<p>Aparelhos com a versão 1.2.81 vão mostrar <b>outras datas</b> nesta obra até serem atualizados. Nesta versão, as datas não mudam. Confirma?</p>',
[{ texto: "Voltar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Gravar sem as datas", classe: "primary", onClick: function () { UI.fecharModal(); g(); } }]);
return true;
}
g();
return true;
},
_cronoTetoSemIniciar: function (c) {
var d = this, e = this.orcAtual;
if (!e || String(e.id) !== String(c.orc || "")) { UI.toast("Abra o orçamento para escolher esta porta. Nada foi gravado.", "erro"); return true; }
if (typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(e)) {
UI.toast("Orçamento aprovado: ele não muda. Nada foi gravado.", "erro"); return true;
}
var f = this._cronoTetoPortaTexto(null, null, { id: "sem-iniciar1281", aplica: [] }).texto;
UI.modal("Aceitar que aparelhos 1.2.81 não iniciem o plano desta obra",
'<p>' + Util.esc(f) + '</p><p>Para confirmar, digite <b>ACEITO</b>:</p><input id="crono-teto-conf" class="input" autocomplete="off">',
[{ texto: "Voltar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Aceitar", classe: "primary", onClick: function () {
var g = (UI.el && UI.el("crono-teto-conf")) ? String(UI.el("crono-teto-conf").value || "").trim().toUpperCase() : "";
if (g !== "ACEITO") { UI.toast("Digite ACEITO para confirmar. Nada foi gravado.", "erro"); return; }
UI.fecharModal();
var h = e.cronograma;
if (!h || typeof h !== "object") { UI.toast("Este orçamento não tem cronograma. Nada foi gravado.", "erro"); return; }
var i = (typeof CronoBase !== "undefined") ? CronoBase.medirIniciar(e, null, { regua: "1281" }) : null;
if (!h.mat || typeof h.mat !== "object" || Array.isArray(h.mat)) h.mat = { v: 1 };
h.mat.semIniciar1281 = 1;
if (!d.persistir()) { delete h.mat.semIniciar1281; return; }
var j = CronoBase.medirIniciar(e, null, { regua: "nova", iaResumo: { texto: 1 } });
UI.toast("Aceito: aparelhos com a versão 1.2.81 não vão iniciar o plano desta obra até serem atualizados. A medida do cronograma passou de " +
d._cronoKB(i && i.bytes) + " para " + d._cronoKB(j && j.bytes) + " KB. Agora refaça a operação.", "ok");
try { d.render(); } catch (k) {}
} }]);
return true;
},
_cronoTetoVer: function (c) {
var d = this._cronoTetoUltimo, e = d && d.teto, f = this;
if (!e) { UI.toast("Refaça a operação para medir o espaço de novo.", "info"); return true; }
var g = e.porFuncao || {}, h = (d.alvo && d.alvo.cron) || {};
var i = h.rede && typeof h.rede === "object" ? Object.keys(h.rede.etapas || {}).length + Object.keys(h.rede.folhas || {}).length + Object.keys(h.rede.datas || {}).length : 0;
var j = h.cal && h.cal.de && typeof h.cal.de === "object" ? Object.keys(h.cal.de).length : 0;
var k = Array.isArray(h.extras) ? h.extras.length : 0;
var l = this._CRONO_TETO_FUNCOES.map(function (m) {
var n = "";
if (m[0] === "rede" && i) n = i + " ligação(ões) e restrição(ões) novas — solte as ligações TT/IT e as datas novas que não precisar (coluna Depende de e cartão da barra).";
else if (m[0] === "cal" && j) n = j + " linha(s) em calendário próprio — volte ao calendário da obra as que não precisarem (coluna Calendário).";
else if (m[0] === "extras" && k) n = k + " tarefa(s) sem preço — exclua as que já passaram (tecla Del na linha T).";
else if (m[0] === "mapas1281") n = "O que a versão 1.2.81 já grava: não se apaga por aqui.";
return '<tr><td>' + Util.esc(m[1]) + '</td><td style="text-align:right">' + f._cronoKB(g[m[0]] || 0) + ' KB</td><td class="muted">' + Util.esc(n) + '</td></tr>';
}).join("");
UI.modal("O que ocupa o espaço do cronograma",
'<p>Medido agora: ' + this._cronoKB(e.bytes) + ' KB de ' + this._cronoKB(e.teto) + ' KB.</p><table class="tabela"><thead><tr><th>Parte</th><th>Tamanho</th><th>O que dá para desfazer</th></tr></thead><tbody>' +
l + '</tbody></table>',
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
void c;
return true;
},
_acoesCrono_teto: {
"crono-teto-marca-ia": function (c) { return this._cronoTetoAplicar(c.dataset || {}, String((c.dataset && c.dataset.portas) || "marca-ia").split(",")); },
"crono-teto-sem-origem-ia": function (c) { return this._cronoTetoAplicar(c.dataset || {}, String((c.dataset && c.dataset.portas) || "sem-origem-ia").split(",")); },
"crono-teto-sem-sombra": function (c) { return this._cronoTetoAplicar(c.dataset || {}, String((c.dataset && c.dataset.portas) || "sem-sombra").split(",")); },
"crono-teto-sem-iniciar1281": function (c) { var d = c.dataset || {}; if (!this._cronoTetoGuardas(d)) return true; return this._cronoTetoSemIniciar(d); },
"crono-teto-ver": function (c) { return this._cronoTetoVer(c.dataset || {}); }
},
_cronoRecadoProjecao: function (c, d) {
if (!d || typeof Cronograma === "undefined") return;
var e = Cronograma.CATALOGO_DIV || [], f = [], g = this;
(d.divergencias || []).forEach(function (n) { if (n && n.cod && f.indexOf(n.cod) < 0) f.push(n.cod); });
var h = f.filter(function (n) { return e.indexOf(n) < 0; });
var i = c && c.tipo === "plano" ? "o plano de execução da obra" : "o cronograma deste orçamento";
if (d.pendente === "sem-inicio") {
UI.toast("Sem o início fixo, " + i + " foi gravado SEM as datas das tarefas sem preço, dos calendários, do “o mais tarde possível” e do avanço " +
"para aparelhos com versão anterior do app — eles mostram outras datas até o início ser fixado. Use [Fixar início] na linha do prazo.", "erro", 12000);
} else if (h.length) {
UI.toast("Não consegui garantir que aparelhos com versão anterior do app vejam as mesmas datas deste cronograma (" + h.join(", ") +
"). Confira o prazo num aparelho atualizado antes de enviar a proposta, e avise o suporte da RA com este código.", "erro", 12000);
} else if (f.length) {
var j = { "D-FOLHA-INI": "o início desenhado de subetapas empurradas (o fim é o mesmo)", "D-SEM-SOMBRA": "as datas das subetapas (gravado sem elas, por escolha)",
"D-VAO0": "frente que só trabalha em dia sem obra aparece como marco",
"D-ESPERA-AVANCO": "a espera mostrada no “Depende de” de uma tarefa que começou antes do que a rede permitia" };
var k = f.map(function (n) { return j[n] || n; });
var l = !Cronograma.divEhData || Cronograma.divEhData(f);
if (this._cronoRecadoCodsVisto !== f.join(",")) {
this._cronoRecadoCodsVisto = f.join(",");
UI.toast(l
? "Aparelhos com versão anterior do app veem este cronograma com uma diferença declarada: " + k.join("; ") + "."
: "Aparelhos com versão anterior do app veem as MESMAS datas deste cronograma. A única diferença declarada é de desenho: " + k.join("; ") + ".", "info");
}
}
var m = (d.leitura || []).filter(function (n) { return n && (n.tipo === "editado-versao-anterior" || n.tipo === "restricao-1281" || n.tipo === "limpeza-1281"); });
if (m.length) { try { g._cronoCompatModal(c, m); } catch (n) {} }
},
_cronoCompatModal: function (c, d) {
var e = this, f = {}, g = c && c.orc;
((g && g.etapas) || []).forEach(function (l, m) {
f[l.id] = "etapa " + (m + 1) + " " + String(l.nome || "").slice(0, 40);
(l.subetapas || []).forEach(function (n) { if (n) f[n.id] = "subetapa " + String(n.nome || "").slice(0, 40); });
});
function h(l) { var m = String(l || "").split("-"); return m.length === 3 ? m[2] + "/" + m[1] + "/" + m[0] : String(l || ""); }
function i(l, m, n) { return '<button class="btn sm" data-acao="crono-compat-escolher" data-id="' + Util.esc(l) + '" data-escolha="' + m + '">' + Util.esc(n) + '</button>'; }
var j = { nia: "não iniciar antes de", tae: "terminar até" };
var k = d.map(function (l) {
var m = f[l.id] || "tarefa";
if (l.tipo === "limpeza-1281") return '<li>' + Util.esc(l.msg) + '</li>';
if (l.tipo === "restricao-1281") {
var n = l.u ? "“" + (j[l.u.tipo] || l.u.tipo) + " " + h(l.u.data) + "”" : "a restrição";
return '<li>A restrição ' + Util.esc(n) + ' da ' + Util.esc(m) + ' foi ' + (l.acao === "solta" ? "solta" : "substituída") +
' num aparelho de versão anterior. ' + i(l.id, "restaurar", "Restaurar") + ' ' + i(l.id, "descartar", "Descartar") + '</li>';
}
var o = l.planejado != null ? l.planejado : "a estimativa";
var p = l.gravado != null ? l.gravado : null;
var q;
if (l.estimativa) q = i(l.id, "estimativa", "Usar a estimativa") + ' ' + i(l.id, "manter", "Manter " + o);
else if (l.marca === "ia" || l.marca === "exec") q = i(l.id, "manter", "Voltar à sua duração (" + o + ")") + ' ' + i(l.id, "usar", "Aceitar " + p + " (" + (l.marca === "ia" ? "IA" : "Execução") + ")");
else q = i(l.id, "usar", "Usar " + p + " como planejado") + ' ' + i(l.id, "manter", "Manter " + o);
return '<li>A duração da ' + Util.esc(m) + ' foi alterada num aparelho de versão anterior (' + Util.esc(String(o)) + ' → ' +
Util.esc(l.estimativa ? "estimativa" : String(p)) + '). ' + q + '</li>';
}).join("");
UI.modal("Alterações feitas num aparelho com versão anterior",
'<p style="margin-top:0">Até você escolher, vale o planejado desta versão — nada do que o outro aparelho gravou se perde.</p><ul style="margin:6px 0 0 18px">' + k + '</ul>',
[{ texto: "Decidir depois", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
void e;
},
_cronoEscolher: function (c) {
var d = null;
try { d = this._cronoAlvo(); } catch (h) { d = null; }
if (!d || typeof Cronograma === "undefined" || !Cronograma.escolherPendencia) { UI.toast("Não consegui identificar o cronograma desta escolha — nada foi gravado.", "erro"); return true; }
if (d.travado) { this._cronoTravado(d); return true; }
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
if (d.tipo === "plano") { var e = this._cronoSemPermissao(d.plano && d.plano.obraId); if (e) { UI.toast(e + " Nada foi gravado.", "erro"); return true; } }
var f = JSON.stringify(d.cron);
var g = Cronograma.escolherPendencia(d.cron, String(c.id || ""), String(c.escolha || ""), { orc: d.orc });
if (!g.ok) { UI.toast(g.erro + " Nada foi gravado.", "erro"); return true; }
if (!d.salvar({ rotulo: "escolha de compatibilidade" })) {
this._iaRestaurar(d.cron, f);
return true;
}
UI.fecharModal();
UI.toast("Escolha gravada: " + g.recado, "ok");
try { this.render(); } catch (h) {}
return true;
},
_acoesCrono_compat: {
"crono-compat-escolher": function (c) { return this._cronoEscolher(c.dataset || {}); }
},
_cronoPortaInicioHtml: function (c, d, e) {
var f = (typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)) ? d : (typeof Cronograma !== "undefined" && Cronograma._ch ? Cronograma._ch(new Date()) : new Date().toISOString().slice(0, 10));
var g = f.slice(8, 10) + "/" + f.slice(5, 7) + "/" + f.slice(0, 4);
return '<div class="crono-porta-inicio" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
'<span>' + Util.esc(e || "Para esta função, o cronograma precisa de data de início fixa — sem ela, aparelhos com a versão anterior calculariam outra data a cada dia.") + '</span>' +
'<button class="btn sm" data-acao="crono-inicio-fixar" data-data="' + f + '" data-alvo="' + Util.esc((c && c.tipo) || "orc") + '">Fixar início em ' + g + '</button></div>';
},
_cronoFixarInicio: function (c) {
var d = String(c.data || "");
if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) { UI.toast("Data de início inválida — nada foi gravado.", "erro"); return true; }
var e = null;
try { e = this._cronoAlvo(); } catch (i) { e = null; }
if (!e) { UI.toast("Não consegui identificar o cronograma — nada foi gravado.", "erro"); return true; }
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
if (e.tipo === "plano") {
var f = e.obra;
var g = this._cronoSemPermissao(f && f.id);
if (g) { UI.toast(g + " O início da obra não foi gravado.", "erro"); return true; }
return this._cronoFixarInicioObra(f && f.id, d);
}
if (e.travado) { this._cronoTravado(e); return true; }
var h = JSON.stringify(e.cron);
if (!e.cron.params || typeof e.cron.params !== "object" || Array.isArray(e.cron.params)) e.cron.params = {};
e.cron.params.dataInicio = d;
if (!e.salvar({ rotulo: "início fixado" })) { this._iaRestaurar(e.cron, h); return true; }
try { if (UI.fecharModal) UI.fecharModal(); } catch (i) {}
UI.toast("Início do cronograma fixado em " + d.slice(8, 10) + "/" + d.slice(5, 7) + "/" + d.slice(0, 4) + ". Agora refaça a operação.", "ok");
try { this.render(); } catch (i) {}
return true;
},
_cronoFixarInicioObra: function (c, d) {
var e = Auth.empresaId(), f = null;
try { f = (Store.listar(e, "obras") || []).filter(function (k) { return k && k.id === c; })[0] || null; } catch (k) { f = null; }
if (!f) { UI.toast("Não achei a obra deste plano — o início não foi gravado.", "erro"); return true; }
var g = f.inicio || null, h = {}, i;
for (i in f) if (Object.prototype.hasOwnProperty.call(f, i)) h[i] = f[i];
h.inicio = d;
var j = Store.salvar(e, "obras", h);
if (j === null || j === false) { UI.toast("O início da obra NÃO foi gravado — o armazenamento deste aparelho recusou.", "erro"); return true; }
try { if (UI.fecharModal) UI.fecharModal(); } catch (k) {}
this._cronoInicioObraMudou(h, g);
try { this.render(); } catch (k) {}
return true;
},
_cronoInicioObraMudou: function (c, d) {
if (!c || typeof CronoBase === "undefined" || typeof Cronograma === "undefined") return false;
var e = Auth.empresaId(), f = this._cronoLerPlanejamento(e), g = f.lista;
if (!g) return false;
var h = CronoBase.plano(g, c.id);
if (!h) return false;
var i = null;
try { i = Store.obterOrcamento(e, h.orcamentoId); } catch (r) { i = null; }
if (!i) return false;
var j = CronoBase.orcDaObra(i, g, c.id);
if (!j || !Cronograma._ext(j)) return false;
var k = null, l = this._cronoInicioObra(c);
try {
var m = CronoBase.orcDaObra(i, g, c.id);
m.cronograma = JSON.parse(JSON.stringify(m.cronograma));
if (!m.cronograma.params || typeof m.cronograma.params !== "object") m.cronograma.params = {};
m.cronograma.params.dataInicio = d || null;
k = Cronograma.estimar(m);
} catch (r) { k = null; }
if (!j.cronograma.params || typeof j.cronograma.params !== "object" || Array.isArray(j.cronograma.params)) j.cronograma.params = {};
j.cronograma.params.dataInicio = l;
var n = this._cronoSalvarPlano(j, h, c, { cronoAntes: k, silencioso: true });
if (n) {
var o = null;
try { o = Cronograma.estimar(j); } catch (r) { o = null; }
var p = function (r) { return ("0" + r.getDate()).slice(-2) + "/" + ("0" + (r.getMonth() + 1)).slice(-2) + "/" + r.getFullYear(); };
var q = function (r) { r = String(r || ""); return r.slice(8, 10) + "/" + r.slice(5, 7) + "/" + r.slice(0, 4); };
if (o && o.dataFim) {
UI.toast("Início da obra " + String(c.nome || "") + (d ? " mudou de " + q(d) + " para " + q(l) : " fixado em " + q(l)) +
": o plano de execução foi regravado e termina em " + p(o.dataFim) + " (" + o.totalDias + " dias úteis)" +
(k && k.dataFim && d ? "; antes terminava em " + p(k.dataFim) + " (" + k.totalDias + " dias úteis)" : "") + ".", "info");
}
}
return n;
},
_cronoPlanoPrecisaInicio: function (c) {
if (!c || typeof CronoBase === "undefined" || typeof Cronograma === "undefined" || !Cronograma._ext) return false;
try {
var d = Auth.empresaId(), e = this._cronoLerPlanejamento(d), f = e.lista;
if (!f) return false;
var g = CronoBase.plano(f, c);
if (!g) return false;
var h = Store.obterOrcamento(d, g.orcamentoId);
var i = h ? CronoBase.orcDaObra(h, f, c) : null;
var j = i ? Cronograma._ext(i) : null;
return !!(j && j.precisaInicio);
} catch (k) { return false; }
},
_acoesCrono_inicio: {
"crono-inicio-fixar": function (c) { return this._cronoFixarInicio(c.dataset || {}); }
},
_cronoRecusaSemInicio: function (c, d) {
function e(j) { j = String(j || ""); return j.slice(8, 10) + "/" + j.slice(5, 7) + "/" + j.slice(0, 4); }
var f = c ? e(c) : null;
var g = "O início não pode ficar vazio: este cronograma tem tarefas sem preço, calendários, “o mais tarde possível” ou avanço lançado, que precisam de data fixa " +
"(sem ela, aparelhos com a versão anterior calculariam outra data a cada dia).";
if (d && typeof UI.modal === "function") {
var h = new Date(), i = h.getFullYear() + "-" + ("0" + (h.getMonth() + 1)).slice(-2) + "-" + ("0" + h.getDate()).slice(-2);
UI.modal("O início não pode ficar vazio", "<p>" + Util.esc(g) + " Nada foi gravado.</p>", [
{ texto: f ? "Manter " + f : "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); if (d.manter) d.manter(); } },
{ texto: "Fixar em hoje (" + e(i) + ")", classe: "primary", onClick: function () { UI.fecharModal(); if (d.hoje) d.hoje(i); } }]);
return;
}
UI.toast(g + (f ? " O campo voltou para " + f + "; para fixar em hoje, escolha a data de hoje e salve." : "") + " Nada foi gravado.", "erro", 12000);
},
_cronoGravarAvanco: function (c, d, e) {
e = e || {};
var f = this;
if (!c || !d || typeof d !== "object") return { ok: false, erro: "avanço sem alvo ou sem registro" };
if (typeof CronoBase === "undefined" || typeof CronoBase.salvarAvanco !== "function") return { ok: false, erro: "o módulo do planejamento não carregou" };
var g = String(c.obraId || (c.plano && c.plano.obraId) || "");
if (!g) return { ok: false, erro: "avanço sem obra" };
if (typeof this._exigirLicenca === "function" && !this._exigirLicenca("plus")) return { ok: false, erro: "licenca" };
var h = this._cronoSemPermissao(g);
if (h) { if (!e.semToast) UI.toast(h + " O avanço não foi gravado.", "erro"); return { ok: false, erro: h }; }
if (typeof Janelas !== "undefined" && Janelas && typeof Janelas.podeEditar === "function" &&
!Janelas.podeEditar(typeof Store !== "undefined" ? Store : null)) {
return { ok: false, erro: "esta versão do app não protege a edição do avanço em duas janelas — o avanço não foi gravado." };
}
if (this._janela) {
return { ok: false, erro: "esta janela destacada só mostra — lance o avanço na janela principal. Nada foi gravado." };
}
var i = c.obra || (typeof Store !== "undefined" ? this._cronoObraDe(g) : null);
var j = !i;
if (j || !i.inicio) {
return { ok: false, obraId: g, portaInicio: !j,
erro: j
? "não consegui ler o cadastro desta obra para conferir se o início está fixo, e o avanço lançado vira piso de data absoluta. Nada foi gravado. Abra a obra em Gestão de Obras, confirme a data de início e tente de novo."
: "para lançar avanço, fixe o início da obra" };
}
var k = this._cronoListaCrono(g);
var l = CronoBase.avanco(k, g);
var m = null;
if (c.semTela) {
if (e.baseEm === undefined) return { ok: false, erro: "gravação de avanço sem tela exige opts.baseEm (erro de programação)", programacao: true };
m = e.baseEm;
} else {
var n = this._cronoAvancoTela && this._cronoAvancoTela[g];
if (!n && e.baseEm === undefined) {
return { ok: false, programacao: true, obraId: g,
erro: "a tela do avanço não registrou o carimbo ao abrir (App._cronoAvancoTela) e nenhum opts.baseEm foi passado — sem carimbo-base a trava de gravação simultânea não existe. Nada foi gravado. Feche e reabra o avanço desta obra." };
}
m = n ? n.baseEm : e.baseEm;
}
var o = l ? l.atualizadoEm : null;
if (String(m || "") !== String(o || "")) {
return { ok: false, erro: "o avanço desta obra foi alterado em outra janela ou aparelho desde que você abriu esta tela. Nada foi gravado.",
recarregar: true, obraId: g };
}
var p = { agora: e.agora, por: e.por, numeroB: e.numeroB };
if (e.carimboFraco) {
var q = null;
try {
var r = Auth.empresaId();
var s = (typeof Nuvem !== "undefined" && Nuvem && typeof Nuvem._marcasDe === "function") ? Nuvem._marcasDe(r, CronoBase.ENTIDADE) : null;
q = (s && s[d.id]) || null;
} catch (B) { q = null; }
var t = Math.max(this._cronoMsDe(o), this._cronoMsDe(q));
p.carimbo = this._cronoCarimboDoAparelho(t + 1);
}
var u = null;
if (!c.semTela && typeof c.foto === "function") { try { u = c.foto(); } catch (B) { u = null; } }
var v = CronoBase.salvarAvanco(k, d, p);
if (!v.ok) return v;
var w = this._cronoGravarLista(g, v.lista);
if (!w) return { ok: false, erro: "o avanço não pôde ser gravado" };
var x = null;
if (u !== null) {
c.avancoRec = v.registro;
try { x = c.foto(); } catch (B) { x = null; }
}
if (!c.semTela && this._cronoAvancoTela && this._cronoAvancoTela[g]) {
var y = null;
try {
var z = CronoBase.avanco(v.lista, g);
y = z ? z.atualizadoEm : null;
} catch (B) { y = null; }
this._cronoAvancoTela[g].baseEm = y;
}
var A = "plano:" + g;
if (this._cronoPilha && this._cronoPilha[A]) {
this._cronoPilha[A].invalidada = { motivo: "avanco-sem-tela", em: new Date().toISOString() };
}
try { this._cronoDepoisDeSalvar(c, u, x, { origem: e.origem || null, semTela: !!c.semTela, avanco: true,
resumo: "Avanço lançado até " + String(d.corte || "").slice(8, 10) + "/" + String(d.corte || "").slice(5, 7) }); }
catch (B) { try { console.warn("[cronograma] gancho do avanço falhou (o avanço foi gravado):", B); } catch (C) {} }
v.recado = "Avanço gravado" + (e.origem ? " (origem: " + e.origem + ")" : "") + ".";
if (!c.semTela) v.portaFrota = true;
this._cronoAvancoAoPortal(g);
return v;
},
_cronoAvancoAoPortal: function (c) {
try {
if (typeof Gestao === "undefined" || typeof Gestao._republicarPortal !== "function") return;
var d = (typeof Auth !== "undefined" && Auth.usuario) ? Auth.usuario() : null;
if (!d || d.papel === "usuario") return;
var e = Auth.empresaId();
this._cronoPortalTimer = this._cronoPortalTimer || {};
if (this._cronoPortalTimer[c]) clearTimeout(this._cronoPortalTimer[c]);
var f = this;
this._cronoPortalTimer[c] = setTimeout(function () {
delete f._cronoPortalTimer[c];
try {
if (Auth.empresaId() !== e) return;
var g = Store.obter(e, "obras", c);
if (!g || !g.portalUser) return;
Gestao._republicarPortal(g, function (h) {
if (!h || h.ok || h.semPortal) return;
try { UI.toast("Avanço gravado, mas o Portal do cliente não foi atualizado (" + (h.erro || "falha") + "). Ele continua vendo o avanço anterior.", "erro"); } catch (i) {}
});
} catch (h) { try { console.warn("[cronograma] não consegui atualizar o Portal depois do avanço:", h); } catch (i) {} }
}, 4000);
} catch (g) { try { console.warn("[cronograma] não consegui atualizar o Portal depois do avanço:", g); } catch (h) {} }
},
_cronoAlvoSemTela: function (c) {
var d = String(c || "");
if (!d || typeof CronoBase === "undefined") return null;
var e = this._cronoListaCrono(d);
var f = CronoBase.plano(e, d);
if (!f) return null;
var g = null;
try { g = this._cronoOrcDaObra(d); } catch (h) { g = null; }
return { tipo: "plano", obraId: d, chave: "plano:" + d, orc: g, plano: f,
obra: this._cronoObraDe(d), avancoRec: CronoBase.avanco(e, d), semTela: true };
},
_cronoListaCrono: function () {
try {
var c = Auth.empresaId();
var d = Store.listar(c, CronoBase.ENTIDADE);
return CronoBase.ehLista(d) ? d : [];
} catch (e) { return []; }
},
_cronoMsDe: function (c) {
var d = String(c == null ? "" : c);
if (!d) return 0;
d = d.replace(/(\.\d{3})\d+/, "$1");
var e = Date.parse(d);
return e > 0 ? e : 0;
},
_cronoAparelhoSessao: null,
_cronoAparelho: function () {
var c = "";
try {
if (typeof Licenca !== "undefined" && Licenca && typeof Licenca.deviceId === "function") c = String(Licenca.deviceId() || "");
} catch (d) { c = ""; }
if (!c || c === "nodev") {
if (!this._cronoAparelhoSessao) this._cronoAparelhoSessao = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
c = this._cronoAparelhoSessao;
}
return c;
},
_cronoSufixoAparelho: function () {
var c = this._cronoAparelho(), d = 2166136261, e;
for (e = 0; e < c.length; e++) {
d ^= c.charCodeAt(e);
d = (d + ((d << 1) + (d << 4) + (d << 7) + (d << 8) + (d << 24))) >>> 0;
}
var f = String(d % 1000000);
while (f.length < 6) f = "0" + f;
return f;
},
_cronoCarimboDoAparelho: function (c) {
var d = new Date(c).toISOString();
return d.slice(0, d.length - 1) + this._cronoSufixoAparelho() + "Z";
},
_cronoGravarLista: function (c, d) {
void c;
try {
return Store.salvarVarios(Auth.empresaId(), CronoBase.ENTIDADE, d, true) !== false;
} catch (e) { return false; }
},
_cronoObraDe: function (c) {
try {
var d = Auth.empresaId();
var e = Store.listar(d, "obras"), f;
if (!CronoBase.ehLista(e)) return null;
for (f = 0; f < e.length; f++) if (e[f] && String(e[f].id) === String(c)) return e[f];
} catch (g) {}
return null;
},
_cronoOrcDaObra: function (c, d) {
try {
var e = Auth.empresaId();
var f = this._cronoObraDe(c);
if (!f) return null;
var g = Store.listar(e, "orcamentos"), h, i = null;
if (CronoBase.ehLista(g)) for (h = 0; h < g.length; h++) if (g[h] && String(g[h].id) === String(f.orcamentoId)) i = g[h];
if (!i) return null;
return CronoBase.orcDaObra(i, CronoBase.ehLista(d) ? d : this._cronoListaCrono(c), c);
} catch (j) { return null; }
},
_cronoAtualizarDatasFrota: function (c, d) {
d = d || {};
var e = String(c || "");
if (!e || typeof CronoBase === "undefined") return { ok: false, erro: "obra inválida" };
var f = this._cronoSemPermissao(e);
if (f) return { ok: false, erro: f };
var g = this._cronoListaCrono(e);
var h = CronoBase.plano(g, e);
if (!h) return { ok: false, erro: "esta obra não tem plano de execução" };
var i = this._cronoOrcDaObra(e, g);
if (!i) return { ok: false, erro: "o orçamento de origem desta obra não foi encontrado" };
if (i.cronograma !== h.cronograma) return { ok: false, erro: "não consegui ligar o plano gravado ao orçamento desta obra — nada foi gravado" };
var j = this._cronoObraDe(e);
var k = null;
try { k = i._iaOrc || null; } catch (n) { k = null; }
var l = Cronograma.materializarCrono(i, { inicioEfetivo: j && j.inicio, teto: { plano: h, cronOrc: k, obra: j } });
if (l && l.teto) { this._cronoTetoRecado({ tipo: "plano", obraId: e, plano: h }, l.teto); return { ok: false, erro: "teto", teto: l.teto }; }
var m = CronoBase.salvarPlano(g, h, { agora: d.agora, por: d.por, cronOrc: k });
if (!m.ok) return m;
if (!this._cronoGravarLista(e, m.lista)) return { ok: false, erro: "o plano não pôde ser gravado" };
m.divergencias = l ? l.divergencias : [];
return m;
},
_cronoRestaurarAvanco: function (c, d, e) {
e = e || {};
var f = String(c.obraId || (c.plano && c.plano.obraId) || "");
if (!f || typeof CronoBase === "undefined") return false;
var g = this._cronoListaCrono(f);
var h = CronoBase.avanco(g, f);
var i = d.a && typeof d.a === "object" ? d.a : null;
var j;
if (i) {
j = {}; var k;
if (h) for (k in h) if (Object.prototype.hasOwnProperty.call(h, k)) j[k] = h[k];
j.id = CronoBase.idAvanco(f); j.tipo = "avanco"; j.obraId = f;
j.nos = JSON.parse(JSON.stringify(i.nos || []));
j.corte = i.corte || null;
} else if (h) { j = null; }
else j = null;
var l;
if (j) {
l = CronoBase.salvarAvanco(g, j, { agora: e.agora, baseEm: h ? h.atualizadoEm : null });
if (!l.ok) { UI.toast(l.erro, "erro"); return false; }
} else l = { ok: true, lista: CronoBase.limparAvanco(g, f) };
var m = c.cron, n, o = JSON.parse(JSON.stringify(d.c));
for (n in m) if (Object.prototype.hasOwnProperty.call(m, n)) delete m[n];
for (n in o) if (Object.prototype.hasOwnProperty.call(o, n)) m[n] = o[n];
var p = CronoBase.plano(l.lista, f);
if (!p) { UI.toast("esta obra não tem plano de execução — nada foi restaurado.", "erro"); return false; }
var q = CronoBase.salvarPlano(l.lista, p, { agora: e.agora });
if (!q.ok) { UI.toast(q.erro, "erro"); return false; }
if (!this._cronoGravarLista(f, q.lista)) return false;
c.avancoRec = j;
this._cronoAvancoAoPortal(f);
return true;
},
_regBases: 1,
_cronoSeloMod: function () { return (typeof CronoSelo !== "undefined" && CronoSelo && CronoSelo.pronto === true) ? CronoSelo : null; },
_cronoHoje: function () {
var c = new Date();
return c.getFullYear() + "-" + ("0" + (c.getMonth() + 1)).slice(-2) + "-" + ("0" + c.getDate()).slice(-2);
},
_cronoListaSelo: function (c) {
var d = this._cronoSeloMod(), e = null, f = null;
if (!d) return { lista: [], ilegivel: null, modulo: null };
try { e = Store.listar(c, d.ENTIDADE) || []; } catch (g) { e = null; }
try { f = (typeof Store.ilegivel === "function") ? Store.ilegivel(c, d.ENTIDADE) : null; } catch (g) { f = null; }
return { lista: f ? null : e, ilegivel: f || null, modulo: d };
},
_cronoNomesObras: function (c) {
var d = {};
try { (Store.listar(c, "obras") || []).forEach(function (e) { if (e && e.id != null) d[e.id] = e.nome || String(e.id); }); } catch (e) {}
return d;
},
_cronoSeloTexto: function (c, d) {
if (!c) return (d && (d.resumida || d.arquivada)) ? "sem selo neste aparelho — sincronize (o detalhe desta versão mora no selo)" : "sem selo ainda — é selada na próxima abertura do app";
if (c.completo) return "selada · com o detalhe por serviço";
if (c.soEtapas) return "selada · só as etapas (já estava resumida quando foi selada)";
return "selada · sem o detalhe por serviço" + (c.semServico ? " — " + c.semServico : "");
},
_cronoRecusaEspaco: function (c, d) {
var e = d && d.ocupacao && d.ocupacao.maiores;
if (!e || !e.length) return c;
var f = this._cronoNomesObras(Auth.empresaId());
return c + " As obras que mais ocupam: " + e.map(function (g) { return (f[g.obraId] || "obra que não existe mais neste aparelho") + " (" + String(Math.round(g.bytes / 102.4) / 10).replace(".", ",") + " KB)"; }).join(", ") + ".";
},
_cronoAditivosDaObra: function (c, d) {
var e = {}, f = [];
try { (Store.listar(c, "contratos") || []).forEach(function (g) { if (g && g.id && String(g.obraId || "") === String(d)) e[g.id] = g; }); } catch (g) {}
try {
(Store.listar(c, "aditivos") || []).forEach(function (g) {
if (!g || !g.id || !e[g.contratoId]) return;
var h = String(g.status || "pendente").toLowerCase();
if (/^(rejeitad|cancelad)/.test(h)) return;
var i = Util.num(g.prazoDias);
f.push({ id: g.id, contratoId: g.contratoId, rotulo: (g.numero || "Termo aditivo") + " · " + (i ? "+" + i + " dia(s)" : "sem prazo") + " · " + (/^aprovad/.test(h) ? "aprovado" : h) });
});
} catch (g) {}
return f;
},
_cronoAditivosVigente: function (c, d) {
if (typeof Aditivo === "undefined" || !Aditivo.vigente) return null;
var e = [], f = [], g = { prazoDiasAprovado: 0, prazoDiasPendente: 0, nAprovados: 0, nPendentes: 0 };
try { e = (Store.listar(c, "contratos") || []).filter(function (h) { return h && String(h.obraId || "") === String(d); }); } catch (h) { e = []; }
if (!e.length) return null;
try { f = Store.listar(c, "aditivos") || []; } catch (h) { f = []; }
e.forEach(function (h) {
var i = Aditivo.vigente(h, f);
g.prazoDiasAprovado += i.prazoDiasAprovado; g.prazoDiasPendente += i.prazoDiasPendente; g.nAprovados += i.nAprovados; g.nPendentes += i.nPendentes;
});
return g;
},
_cronoBasesIrSub: function (c) {
var d = this.orcAtual;
if (this.tela !== "editor" || !d || this.aba !== "cronograma") return false;
var e = null;
try { e = this._cronoAlvo(); } catch (g) { e = null; }
var f = e && e.decisao;
if (!f || !f.obra || String(f.obra.id) !== String(c) || f.nivel !== 0) return false;
this._cronoEstado("_cronoSub", "bases");
return true;
},
cronoBasesAbrir: function (c) { if (c) this.cronoHistorico(c); },
_cronoBasesDados: function (c) {
var d = this._cronoSeloMod(), e = (typeof CronoComp !== "undefined" && CronoComp && CronoComp.pronto) ? CronoComp : null, f = this;
if (!d || !e || typeof CronoBase === "undefined") return { erro: "O módulo das linhas de base (cronoselo.js / cronocomp.js) não carregou — recarregue o app.", obra: { id: c } };
var g = this._cronoSemPermissao(c);
if (g) return { erro: g, obra: { id: c } };
var h = this._cronoObraCtx(c);
if (h.erro) return { erro: h.erro, obra: { id: c } };
if (h.lista === null) return { erro: "As linhas de base não podem ser mostradas. " + (h.ilegivel ? this._cronoRecadoIlegivel(h.ilegivel) : "Não consegui ler o planejamento das obras deste aparelho — recarregue o app."), obra: h.obra };
if (h.listaSelo === null) return { erro: "As linhas de base seladas deste aparelho não podem ser lidas. " + (h.seloIlegivel ? this._cronoRecadoIlegivel(h.seloIlegivel) : "Recarregue o app."), obra: h.obra };
var i = h.eid, j = h.obra, k = this._ehAdminAqui();
var l = {};
try { l = (typeof Cronograma !== "undefined" && Cronograma.recursos) ? Cronograma.recursos() : {}; } catch (M) { l = {}; }
var m = CronoBase.bases(h.lista, c), n = CronoBase.ativa(h.lista, c);
var o = d.contratual(h.lista, h.listaSelo, c);
var p = {}, q = 0;
m.forEach(function (M) { p[M.versao] = (p[M.versao] || 0) + 1; });
var r = {};
(h.completa || []).forEach(function (M) { if (M && M.tipo === "base") r[M.id] = M; });
var s = m.map(function (M) {
var N = d.estado(h.listaSelo, M.id, { contratualId: o ? o.baseId : null, cabecalho: M }), O = N.aprovacao, P = r[M.id] || M;
var Q = M.totalDias > 0 && CronoPlan.dataDaBase ? CronoPlan.dataDaBase(P, M.totalDias - 1) : (M.dataFim || "");
if (!N.selo && (M.resumida || M.arquivada)) q++;
var R = "";
if (o && o.gemeas.indexOf(M.id) > -1) R = "(gêmea — não vale como contratual: outra v" + M.versao + " foi marcada ao mesmo tempo, e vale a mais antiga)";
else if (p[M.versao] > 1 && n && M.id !== n.id && n.versao === M.versao) R = "(gêmea — outra v" + M.versao + " foi congelada ao mesmo tempo em outro aparelho, e é ela que vale)";
var S = "";
if (!O && N.anuladas.length) {
var T = N.anuladas[N.anuladas.length - 1];
S = "aprovação de " + f._cronoBrD(T.em) + " anulada (motivo: " + String(T.anulada && T.anulada.motivo || "—") + ")";
}
return { id: M.id, versao: M.versao, criadaEm: M.criadaEm, por: M.por, motivo: M.motivo, totalDias: M.totalDias,
inicio: M.cal ? M.cal.dataInicio : "", termino: Q, estado: N.estado, aprovacao: O ? O.aprovacao : null, aprovacaoId: O && O.origem !== "cabecalho" ? O.id : null,
anulada: S, seloTexto: f._cronoSeloTexto(N.selo, M), gemea: R, temServ: !!(N.selo && N.selo.completo) };
});
this._cronoComp = (this._cronoComp && typeof this._cronoComp === "object") ? this._cronoComp : {};
var t = this._cronoComp[c] || {}, u = {};
s.forEach(function (M) { u[M.id] = 1; });
u.plano = 1;
var v = o && u[o.baseId] ? o.baseId : (s.length ? s[0].id : "plano");
var w = n && n.id !== v ? n.id : "plano";
var x = { a: u[t.a] ? t.a : v, b: u[t.b] ? t.b : w,
detalhe: /^(etapa|folha|servico)$/.test(t.detalhe || "") ? t.detalhe : "folha",
filtro: /^(tudo|mudou|critico|atrasadas)$/.test(t.filtro || "") ? t.filtro : "tudo", busca: String(t.busca || "") };
function y(M) { return "v" + M.versao + (M.estado === "contratual" ? " — contratual" : (M.estado === "aprovada" ? " — aprovada" : (M.estado === "interna" ? " — interna" : " — aprovação anulada"))) + (n && M.id === n.id ? " (ativa)" : ""); }
var z = s.map(function (M) { return { id: M.id, rotulo: y(M) }; }).concat([{ id: "plano", rotulo: "Plano atual (não congelado)" }]);
var A = null;
try { A = h.orc ? this._cronoPainelDados(j, h.orc, { comGantt: true }) : null; } catch (M) { A = null; }
var B = A && A.painel, C = A && A.r ? A.r : null, D = {}, E = {};
((B && B.nos) || []).forEach(function (M) {
if (M && M.real && (M.real.ini || M.real.fim)) D[M.id] = { ini: M.real.ini || null, fim: M.real.fim || null, pct: M.realPct };
if (M && M.realPct != null) E[M.id] = M.realPct;
});
function F(M) {
if (M === "plano") return C ? { tipo: "plano", r: C, rot: "plano atual", orcamentoId: h.orc ? h.orc.id : "" } : null;
var N = r[M];
if (!N) return null;
var O = d.seloDe(h.listaSelo, M), P = O ? d.abrir(O) : null;
var Q = null;
s.forEach(function (R) { if (R.id === M) Q = R; });
return { tipo: "base", base: N, selo: P && !P.erro ? P : null, rot: Q ? "v" + Q.versao : "base" };
}
var G = F(x.a), H = F(x.b), I = null;
if (G && H) {
I = e.comparar({ A: G, B: H, real: Object.keys(D).length ? D : null, planoAtual: C, detalhe: x.detalhe, filtro: x.filtro, busca: x.busca,
dataCorte: B ? B.dataCorte : null, aditivos: this._cronoAditivosVigente(i, c) });
} else if (s.length && (x.a === "plano" || x.b === "plano") && !C) {
I = { ok: false, erro: "O plano atual desta obra não pôde ser calculado agora (sem data de início ou sem valores de venda) — compare duas versões congeladas." };
}
var J = Object.keys(this._cronoNomesObras(i)), K = d.orfaos(h.listaSelo, J);
var L = 0;
K.forEach(function (M) { L += CronoPlan.bytes(M); });
return {
obra: j, bases: s.slice().sort(function (M, N) { return (M.versao - N.versao) || (String(M.criadaEm) < String(N.criadaEm) ? -1 : 1); }),
contratual: o, ativaId: n ? n.id : null,
podeEditar: true, podeCongelar: !!h.orc && !this._trialBloqueado(), admin: k,
obraConcluida: String(j.status || "") === "concluida",
temSelo: h.listaSelo.some(function (M) { return M && M.tipo === "selo" && String(M.obraId) === String(c) && !!M.serv; }),
escolha: x, opcoesA: z, opcoesB: z, comp: I, r: C, real: E, corte: B ? B.dataCorte : null,
ocupacao: { crono: CronoBase.ocupacao(h.lista, h.listaSelo), selo: d.ocupacao(h.listaSelo) },
orfaos: { n: K.length, bytes: L }, seloNaoChegou: q,
recursosDesligados: l.seloTardio === false ? "O selo automático das linhas de base antigas está desligado nesta instalação (suporte)." : ""
};
},
_cronoCompMudar: function (c, d, e) {
if (!c) return;
this._cronoComp = (this._cronoComp && typeof this._cronoComp === "object") ? this._cronoComp : {};
var f = this._cronoComp[c] = this._cronoComp[c] || {};
f[d] = e;
this.render();
},
_cronoGravarSelos: function (c, d, e) {
var f = this._cronoSeloMod();
if (!d || !d.ok) { UI.toast((d && d.erro) || "Nada foi gravado.", "erro"); return false; }
if (!d.gravar || !d.gravar.length) return true;
if (!Store.salvarVarios(c, f.ENTIDADE, d.gravar, true)) {
UI.toast(this._cronoPorQueRecusou(c, f.ENTIDADE, e) || ("Nada foi gravado: " + this._CRONO_RECUSA_ARMAZ + "."), "erro");
return false;
}
return true;
},
_cronoBasesGuarda: function (c, d, e) {
if (this._trialBloqueado()) { this._avisoTrial(); return null; }
var f = this._cronoSemPermissao(c);
if (f) { UI.toast(f + " Nada foi gravado.", "erro"); return null; }
if (d && !this._ehAdminAqui()) { UI.toast("Só o administrador da conta pode " + e + " — peça a ele. Nada foi gravado.", "erro"); return null; }
if (this._janela) { UI.toast("Esta janela destacada só mostra — " + e + " na janela principal.", "erro"); return null; }
var g = this._cronoSeloMod();
if (!g) { UI.toast("O módulo das linhas de base seladas não carregou — recarregue o app. Nada foi gravado.", "erro"); return null; }
var h = this._cronoObraCtx(c);
if (h.erro) { UI.toast(h.erro, "erro"); return null; }
if (h.lista === null || h.listaSelo === null) {
var i = h.listaSelo === null ? h.seloIlegivel : h.ilegivel;
UI.toast(i ? this._cronoRecadoIlegivel(i, e) : "Não consegui ler as linhas de base deste aparelho — recarregue o app. Nada foi gravado.", "erro");
return null;
}
h.CS = g;
return h;
},
_cronoCampoAprovacao: function (c) {
return '<div class="field"><label>Aprovada por *</label><input type="text" id="cxb-ev-por" maxlength="80" placeholder="nome e cargo de quem aprovou"></div>' +
'<div class="field"><label>Em *</label><input type="date" id="cxb-ev-em" style="width:160px"></div>' +
'<div class="field"><label>Documento</label><input type="text" id="cxb-ev-doc" maxlength="120" placeholder="ex.: Termo aditivo 01, carta 023/2026, e-mail de 18/09"></div>' +
(c.length ? '<div class="field"><label>Termo aditivo</label><select id="cxb-ev-adt"><option value="">— nenhum —</option>' +
c.map(function (d, e) { return '<option value="' + e + '">' + Util.esc(d.rotulo) + '</option>'; }).join("") + '</select></div>' : '');
},
cronoAprovarBase: function (c, d) {
var e = this, f = this._cronoBasesGuarda(c, false, "registrar a aprovação");
if (!f) return;
var g = CronoBase.bases(f.lista, c).filter(function (i) { return i.id === d; })[0];
if (!g) { UI.toast("Essa versão da linha de base não existe mais neste aparelho — atualize a tela.", "erro"); return; }
var h = this._cronoAditivosDaObra(f.eid, c);
UI.modal("Registrar a aprovação da v" + g.versao,
'<p style="font-size:13px;margin:0 0 8px">A v' + g.versao + ' não muda: a aprovação fica registrada ao lado dela, no histórico e no impresso.</p>' + this._cronoCampoAprovacao(h), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Registrar aprovação", classe: "primary", onClick: function () {
var i = function (l) { var m = UI.el(l); return m ? String(m.value == null ? "" : m.value) : ""; };
var j = i("cxb-ev-adt");
var k = { por: i("cxb-ev-por"), em: i("cxb-ev-em").trim(), documento: i("cxb-ev-doc"), aditivoId: j !== "" && h[+j] ? h[+j].id : null };
if (e._cronoAprovarAplicar(c, d, k)) UI.fecharModal();
} }
]);
},
_cronoAprovarAplicar: function (c, d, e) {
var f = this._cronoBasesGuarda(c, false, "registrar a aprovação");
if (!f) return false;
var g = f.CS.novoEvento(f.listaSelo, { acao: "aprovar", obraId: c, baseId: d, aprovacao: e, registradoPor: this._cronoPor() },
{ agora: Util.agoraISO(), listaCrono: f.lista, hoje: this._cronoHoje() });
if (!g.ok) { UI.toast("Aprovação não registrada: " + g.erro, "erro"); return false; }
if (!this._cronoGravarSelos(f.eid, g, "registrar a aprovação")) return false;
UI.toast("Aprovação da v" + g.evento.versao + " registrada: " + g.evento.aprovacao.por + " em " + this._cronoBrD(g.evento.aprovacao.em) + ". A v" + g.evento.versao + " não mudou: o registro fica no histórico e no impresso.", "ok");
this._cronoRepintar();
return true;
},
cronoAnularAprovacao: function (c, d, e) {
var f = this, g = this._cronoBasesGuarda(c, true, "anular uma aprovação");
if (!g) return;
var h = g.CS.aprovacoes(g.listaSelo, d).vivas.filter(function (i) { return i.id === e; })[0];
if (!h) { UI.toast("Essa aprovação não existe mais (ou já foi anulada) — atualize a tela.", "erro"); return; }
UI.modal("Anular a aprovação de " + this._cronoBrD(h.em),
'<p style="font-size:13px;margin:0 0 8px">Aprovada por <b>' + Util.esc(h.aprovacao.por) + '</b> em ' + Util.esc(this._cronoBrD(h.em)) + '. O registro original continua no histórico; a versão passa a constar como aprovação anulada.</p>' +
'<div class="field"><label>Motivo *</label><textarea id="cxb-ev-motivo" rows="2" maxlength="300" placeholder="Ex.: o documento anexado era de outra obra"></textarea></div>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Anular aprovação", classe: "danger", onClick: function () {
var i = UI.el("cxb-ev-motivo"), j = i ? String(i.value || "") : "";
if (f._cronoAnularAplicar(c, d, e, j)) UI.fecharModal();
} }
]);
},
_cronoAnularAplicar: function (c, d, e, f) {
var g = this._cronoBasesGuarda(c, true, "anular uma aprovação");
if (!g) return false;
var h = g.CS.novoEvento(g.listaSelo, { acao: "anular-aprovacao", obraId: c, baseId: d, anula: e, motivo: f, registradoPor: this._cronoPor() },
{ agora: Util.agoraISO(), admin: true, listaCrono: g.lista });
if (!h.ok) { UI.toast("A aprovação não foi anulada: " + h.erro, "erro"); return false; }
if (!this._cronoGravarSelos(g.eid, h, "anular uma aprovação")) return false;
UI.toast("A aprovação foi anulada (motivo: " + h.evento.motivo + "). O registro original continua no histórico.", "ok");
this._cronoRepintar();
return true;
},
cronoMarcarContratual: function (c, d) {
var e = this, f = this._cronoBasesGuarda(c, true, "marcar a linha de base contratual");
if (!f) return;
var g = CronoBase.bases(f.lista, c).filter(function (h) { return h.id === d; })[0];
if (!g) { UI.toast("Essa versão da linha de base não existe mais neste aparelho — atualize a tela.", "erro"); return; }
UI.modal("Marcar a v" + g.versao + " como contratual",
'<p style="font-size:13px;margin:0">A contratual é a linha de base do contrato assinado: ela nunca é resumida e é contra ela que o comparativo de pleito mede. A marca só pode ser posta uma vez; para mudar depois, só a troca com motivo.</p>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Marcar a v" + g.versao + " como contratual", classe: "primary", onClick: function () {
var h = e._cronoBasesGuarda(c, true, "marcar a linha de base contratual");
if (!h) return;
var i = h.CS.novoEvento(h.listaSelo, { acao: "marcar-contratual", obraId: c, baseId: d, registradoPor: e._cronoPor() }, { agora: Util.agoraISO(), admin: true, listaCrono: h.lista });
if (!i.ok) { UI.toast("Nada foi marcado: " + i.erro, "erro"); return; }
if (!e._cronoGravarSelos(h.eid, i, "marcar a linha de base contratual")) return;
UI.fecharModal();
UI.toast("A v" + g.versao + " passou a ser a linha de base contratual da obra.", "ok");
e._cronoRepintar();
} }
]);
},
cronoTrocarContratual: function (c) {
var d = this, e = this._cronoBasesGuarda(c, true, "trocar a linha de base contratual");
if (!e) return;
var f = e.CS.contratual(e.lista, e.listaSelo, c);
if (!f) { UI.toast("Esta obra ainda não tem linha de base contratual — use [Marcar como contratual] na versão certa.", "erro"); return; }
var g = CronoBase.bases(e.lista, c).filter(function (h) { return h.id !== f.baseId; });
if (!g.length) { UI.toast("Não há outra versão para ser a contratual.", "erro"); return; }
UI.modal("Trocar a linha de base contratual",
'<p style="font-size:13px;margin:0 0 8px">Hoje a contratual é a <b>v' + Util.esc(f.versao) + '</b>. A troca fica registrada com o motivo, e a marca antiga continua no histórico.</p>' +
'<div class="field"><label>Nova contratual *</label><select id="cxb-tr-para">' + g.map(function (h, i) { return '<option value="' + i + '">v' + h.versao + ' — congelada ' + Util.esc(d._cronoBrD(h.criadaEm)) + (h.motivo ? ' — ' + Util.esc(String(h.motivo).slice(0, 50)) : '') + '</option>'; }).join("") + '</select></div>' +
'<div class="field"><label>Motivo *</label><textarea id="cxb-tr-motivo" rows="2" maxlength="300"></textarea></div>' +
'<div class="field"><label>Digite TROCAR para confirmar *</label><input type="text" id="cxb-tr-conf" autocomplete="off" style="width:160px"></div>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Trocar a contratual", classe: "danger", onClick: function () {
var h = function (j) { var k = UI.el(j); return k ? String(k.value == null ? "" : k.value) : ""; };
var i = g[+h("cxb-tr-para")];
if (d._cronoTrocarAplicar(c, i ? i.id : "", h("cxb-tr-motivo"), h("cxb-tr-conf"))) UI.fecharModal();
} }
]);
},
_cronoTrocarAplicar: function (c, d, e, f) {
var g = this._cronoBasesGuarda(c, true, "trocar a linha de base contratual");
if (!g) return false;
var h = g.CS.novoEvento(g.listaSelo, { acao: "trocar-contratual", obraId: c, para: d, motivo: e, registradoPor: this._cronoPor() },
{ agora: Util.agoraISO(), admin: true, listaCrono: g.lista, confirmacao: f });
if (!h.ok) { UI.toast("A contratual não foi trocada: " + h.erro, "erro"); return false; }
if (!this._cronoGravarSelos(g.eid, h, "trocar a linha de base contratual")) return false;
UI.toast("A linha de base contratual da obra passou a ser a v" + h.evento.versao + " (motivo: " + h.evento.motivo + "). A marca antiga continua no histórico.", "ok");
this._cronoRepintar();
return true;
},
_cronoBasesResumoHtml: function (c, d) {
var e = c.CS, f = this, g = e.contratual(c.lista, c.listaSelo, d), h = Util.esc;
var i = CronoBase.bases(c.lista, d).map(function (j) {
var k = e.estado(c.listaSelo, j.id, { contratualId: g ? g.baseId : null, cabecalho: j }), l = e.seloDe(c.listaSelo, j.id);
return '<tr><td>v' + h(j.versao) + '</td><td>' + h(k.estado) + '</td><td>' + h(f._cronoBrD(j.criadaEm)) + '</td><td>' + h(j.por || "—") + '</td><td>' + h(j.motivo || "—") +
'</td><td>' + h(j.totalDias) + ' d</td><td>' + (k.aprovacao ? h(k.aprovacao.aprovacao.por + " em " + f._cronoBrD(k.aprovacao.aprovacao.em)) : "—") + '</td><td class="cxb-cod">' +
h(l && l.hash ? l.hash : "sem selo") + (l && l.hashServ ? '<br>serviços: ' + h(l.hashServ) : '') + '</td></tr>';
}).join("");
return '<div class="rel-doc"><h2>Linhas de base — ' + h(c.obra.nome || "") + '</h2><p>Gerado em ' + h(this._cronoBrD(this._cronoHoje())) + ' por ' + h(this._cronoPor()) +
'. O código de conferência é o SHA-256 do conteúdo selado de cada versão: com o pacote exportado, qualquer um confere que o arquivo não mudou. Não é assinatura digital.</p>' +
'<style>.cxb-res{width:100%;table-layout:fixed;font-size:11px}.cxb-res th,.cxb-res td{padding:4px 5px;vertical-align:top;overflow-wrap:anywhere}.cxb-res .cxb-cod{font-family:monospace;font-size:9.5px;word-break:break-all}</style>' +
'<table class="tbl cxb-res"><colgroup><col style="width:7%"><col style="width:11%"><col style="width:11%"><col style="width:11%"><col style="width:14%"><col style="width:7%"><col style="width:13%"><col style="width:26%"></colgroup>' +
'<thead><tr><th>Versão</th><th>Estado</th><th>Congelada em</th><th>Por</th><th>Motivo</th><th>Prazo</th><th>Aprovação</th><th>Código de conferência</th></tr></thead><tbody>' + i + '</tbody></table></div>';
},
_cronoBasesPacote: function (c, d) {
var e = c.CS.pacote(c.lista, c.listaSelo, d, { obraNome: c.obra.nome || "", agora: Util.agoraISO(), por: this._cronoPor() });
var f = "linhas-de-base-" + String(c.obra.nome || d).replace(/[^\w\-]+/g, "-").slice(0, 40) + "-" + this._cronoHoje() + ".json";
Util.baixar(f, JSON.stringify(e, null, 2), "application/json;charset=utf-8");
return e;
},
cronoBasesEncerrar: function (c) {
var d = this, e = this._cronoBasesGuarda(c, true, "encerrar o planejamento da obra");
if (!e) return;
if (String(e.obra.status || "") !== "concluida") {
UI.toast("Só o planejamento de obra com status Concluída pode ser encerrado — a obra " + (e.obra.nome || "") + " está como " + (e.obra.status || "planejamento") + ". Mude o status no cadastro da obra se ela terminou.", "erro");
return;
}
var f = e.listaSelo.filter(function (j) { return j && j.tipo === "selo" && String(j.obraId) === String(c) && !!j.serv; });
if (!f.length) { UI.toast("As linhas de base desta obra já não guardam o detalhe por serviço — não há o que encerrar.", "info"); return; }
var g = e.CS.encerrarObra(e.listaSelo, c, Util.agoraISO());
var h = g && g.ok ? g.liberados : 0;
var i = { pdf: false, pacote: false };
UI.modal("Encerrar o planejamento da obra " + String(e.obra.nome || ""),
'<p style="font-size:13px;margin:0 0 8px">' + f.length + ' versão(ões) da linha de base desta obra — a contratual inclusive — deixam de guardar o detalhe por serviço na nuvem, liberando ' + Util.esc(String(Math.round(h / 102.4) / 10).replace(".", ",")) +
' KB. Ficam as etapas, as subetapas, a curva e o código de conferência de cada versão. O detalhe fica no pacote que você baixa agora.</p>' +
'<p style="font-size:13px;margin:0 0 8px">Antes de encerrar: <b>1.</b> gere o resumo em PDF; <b>2.</b> baixe o pacote de conferência. Os dois botões estão abaixo.</p>' +
'<div class="field"><label>Digite ENCERRAR para confirmar *</label><input type="text" id="cxb-enc-conf" autocomplete="off" style="width:160px"></div>' +
'<p class="muted" id="cxb-enc-estado" style="font-size:12px;margin:0">Resumo: não gerado · pacote: não baixado</p>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "1. Gerar o resumo (PDF)", classe: "", onClick: function () {
var j = d._cronoBasesGuarda(c, true, "encerrar o planejamento da obra"); if (!j) return;
i.pdf = true; d._cronoEncEstado(i);
d._abrirPrint("Linhas de base — " + String(j.obra.nome || ""), d._cronoBasesResumoHtml(j, c), "relatorio");
} },
{ texto: "2. Baixar o pacote de conferência", classe: "", onClick: function () {
var j = d._cronoBasesGuarda(c, true, "encerrar o planejamento da obra"); if (!j) return;
d._cronoBasesPacote(j, c); i.pacote = true; d._cronoEncEstado(i);
} },
{ texto: "Encerrar planejamento", classe: "danger", onClick: function () {
var j = UI.el("cxb-enc-conf");
if (d._cronoEncerrarAplicar(c, i, j ? j.value : "")) UI.fecharModal();
} }
]);
},
_cronoEncEstado: function (c) {
var d = UI.el("cxb-enc-estado");
if (d) d.textContent = "Resumo: " + (c.pdf ? "gerado" : "não gerado") + " · pacote: " + (c.pacote ? "baixado" : "não baixado");
},
_cronoEncerrarAplicar: function (c, d, e) {
var f = this._cronoBasesGuarda(c, true, "encerrar o planejamento da obra");
if (!f) return false;
if (String(f.obra.status || "") !== "concluida") { UI.toast("A obra não está com status Concluída — nada foi encerrado.", "erro"); return false; }
if (!d || !d.pdf || !d.pacote) { UI.toast("Antes de encerrar, gere o resumo (PDF) e baixe o pacote de conferência — é nele que o detalhe por serviço fica. Nada foi encerrado.", "erro"); return false; }
if (String(e == null ? "" : e).trim().toUpperCase() !== "ENCERRAR") { UI.toast("Digite ENCERRAR para confirmar — nada foi encerrado.", "erro"); return false; }
var g = f.CS.encerrarObra(f.listaSelo, c, Util.agoraISO());
if (!g.ok) { UI.toast("Nada foi encerrado: " + g.erro, "erro"); return false; }
if (!g.n) { UI.toast("As linhas de base desta obra já não guardam o detalhe por serviço — nada a encerrar.", "info"); return true; }
if (!this._cronoGravarSelos(f.eid, g, "encerrar o planejamento da obra")) return false;
UI.toast("Planejamento da obra " + (f.obra.nome || "") + " encerrado: " + g.n + " versão(ões) deixaram de guardar o detalhe por serviço (" + String(Math.round(g.liberados / 102.4) / 10).replace(".", ",") +
" KB liberados). Ficam as etapas, as subetapas, a curva e o código de conferência; o detalhe está no pacote baixado. As versões antigas desta obra passam a poder ser resumidas quando faltar espaço.", "ok");
this._cronoRepintar();
return true;
},
_cronoSelosOrfaos: function (c) {
var d = this._cronoSeloMod();
if (!d) return { n: 0 };
var e = Auth.empresaId(), f = this._cronoListaSelo(e);
if (!f.lista) return { n: 0, ilegivel: true };
var g = this._cronoNomesObras(e), h = d.orfaos(f.lista, Object.keys(g));
if (!c) return { n: h.length, registros: h };
if (!this._ehAdminAqui()) { UI.toast("Só o administrador da conta decide o que fazer com as linhas de base de obras excluídas.", "erro"); return { n: h.length }; }
if (!h.length) { UI.toast("Nenhuma linha de base selada de obra excluída neste aparelho.", "info"); return { n: 0 }; }
var i = {}, j = this, k = { pacote: false };
h.forEach(function (l) { var m = String(l.obraId); i[m] = i[m] || { selos: 0, eventos: 0, bytes: 0 }; i[m][l.tipo === "selo" ? "selos" : "eventos"]++; i[m].bytes += CronoPlan.bytes(l); });
UI.modal("Linhas de base de obras excluídas",
'<p style="font-size:13px;margin:0 0 8px">Estes registros são de obras que não existem mais neste aparelho (excluídas num aparelho de versão anterior, que não leva as linhas de base seladas). Nada é apagado sem você mandar.</p>' +
'<table class="tbl" style="font-size:12.5px"><thead><tr><th>Obra (id)</th><th class="num">Selos</th><th class="num">Aprovações</th><th class="num">KB</th></tr></thead><tbody>' +
Object.keys(i).map(function (l) { var m = i[l]; return '<tr><td>' + Util.esc(l) + '</td><td class="num">' + m.selos + '</td><td class="num">' + m.eventos + '</td><td class="num">' + Util.esc(String(Math.round(m.bytes / 102.4) / 10).replace(".", ",")) + '</td></tr>'; }).join("") + '</tbody></table>' +
'<div class="field"><label>Digite APAGAR para confirmar *</label><input type="text" id="cxb-orf-conf" autocomplete="off" style="width:160px"></div>', [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Baixar o pacote", classe: "", onClick: function () {
Util.baixar("linhas-de-base-de-obras-excluidas-" + j._cronoHoje() + ".json", JSON.stringify({ formato: "orcapro-linhas-de-base-orfas", fmt: 1, geradoEm: Util.agoraISO(), registros: h }, null, 2), "application/json;charset=utf-8");
k.pacote = true;
} },
{ texto: "Apagar", classe: "danger", onClick: function () {
var l = UI.el("cxb-orf-conf");
if (!k.pacote) { UI.toast("Baixe o pacote antes de apagar — é a única cópia. Nada foi apagado.", "erro"); return; }
if (String(l ? l.value : "").trim().toUpperCase() !== "APAGAR") { UI.toast("Digite APAGAR para confirmar — nada foi apagado.", "erro"); return; }
var m = j._cronoListaSelo(e);
if (!m.lista) { UI.toast("As linhas de base seladas deste aparelho estão ilegíveis — nada foi apagado.", "erro"); return; }
var n = d.orfaos(m.lista, Object.keys(j._cronoNomesObras(e))).map(function (p) { return p.id; });
var o = Store.excluirVarios(e, d.ENTIDADE, n, false);
UI.fecharModal();
UI.toast(o + " registro(s) de linha de base de obras excluídas apagado(s). O pacote baixado guarda o conteúdo.", "ok");
j._cronoRepintar();
} }
]);
return { n: h.length };
},
_cronoSelarPendentesAgendar: function () {
var c = this, d = 0;
if (this._seloTardioAgendado) return;
this._seloTardioAgendado = true;
function e() {
d++;
var f = typeof Nuvem !== "undefined" && Nuvem && Nuvem.ligado && !Nuvem._escutando && d < 15;
if (f) { setTimeout(e, 2000); return; }
try { c._cronoSelarPendentes(); } catch (g) { try { console.warn("[bases] selo tardio falhou", g); } catch (h) {} }
}
setTimeout(e, 2500);
},
_cronoSelarPendentes: function () {
if (this._seloTardioFeito) return { n: 0, motivo: "já rodou nesta sessão" };
var c = this._cronoSeloMod();
if (!c || typeof CronoBase === "undefined") return { n: 0, motivo: "sem módulo" };
if (this._janela) return { n: 0, motivo: "janela destacada" };
var d = null;
try { d = Auth.usuario(); } catch (p) { d = null; }
if (!d) return { n: 0, motivo: "sem usuário" };
if (typeof Gestao === "undefined" || !Gestao.podeGestao || !Gestao.podeGestao()) return { n: 0, motivo: "sem Gestão" };
var e = {};
try { e = (typeof Cronograma !== "undefined" && Cronograma.recursos) ? Cronograma.recursos() : {}; } catch (p) { e = {}; }
if (e.seloTardio === false || e.bases === false) return { n: 0, motivo: "desligado" };
if (this._trialBloqueado()) return { n: 0, motivo: "licença" };
this._seloTardioFeito = true;
var f = Auth.empresaId(), g = this._cronoLerPlanejamento(f), h = this._cronoListaSelo(f);
if (!g.lista || !h.lista) return { n: 0, motivo: "ilegível" };
var i = c.pendentes(g.lista, h.lista);
if (!i.length) return { n: 0 };
var j = h.lista.slice(), k = [], l = 0, m = [], n = Util.agoraISO(), o = this._cronoNomesObras(f);
i.forEach(function (p) {
var q = j.filter(function (s) { return !(s && s.id === p.id && s.origem === "tardio"); });
var r = c.novoSelo(q, p, { agora: n, listaCrono: g.lista, nomes: o });
if (!r.ok) { m.push(r.erro); return; }
j = r.lista; l++;
r.gravar.forEach(function (s) { k = k.filter(function (t) { return t.id !== s.id; }); k.push(s); });
});
if (k.length && !Store.salvarVarios(f, c.ENTIDADE, k, true)) return { n: 0, motivo: "armazenamento recusou" };
try { console.info("[bases] " + l + " linha(s) de base antiga(s) selada(s)" + (m.length ? "; " + m.length + " sem espaço: " + m[0] : "")); } catch (p) {}
return { n: l, recusas: m };
},
_acoesCrono_bases: {
"crono-bases-abrir": function (c) { this.cronoBasesAbrir(c.dataset.obra); },
"crono-bases-comp": function (c) { this._cronoCompMudar(c.dataset.obra, c.dataset.lado === "b" ? "b" : "a", c.dataset.base); },
"crono-bases-a": function (c, d) { if (!d || d.type !== "change") return false; this._cronoCompMudar(c.dataset.obra, "a", String(c.value || "")); },
"crono-bases-b": function (c, d) { if (!d || d.type !== "change") return false; this._cronoCompMudar(c.dataset.obra, "b", String(c.value || "")); },
"crono-bases-det": function (c) { this._cronoCompMudar(c.dataset.obra, "detalhe", c.dataset.valor); },
"crono-bases-filtro": function (c) { this._cronoCompMudar(c.dataset.obra, "filtro", c.dataset.valor); },
"crono-bases-busca": function (c, d) { if (!d || d.type !== "change") return false; this._cronoCompMudar(c.dataset.obra, "busca", String(c.value || "").slice(0, 80)); },
"crono-bases-aprovar": function (c) { this.cronoAprovarBase(c.dataset.obra, c.dataset.base); },
"crono-bases-anular": function (c) { this.cronoAnularAprovacao(c.dataset.obra, c.dataset.base, c.dataset.evento); },
"crono-bases-marcar": function (c) { this.cronoMarcarContratual(c.dataset.obra, c.dataset.base); },
"crono-bases-trocar": function (c) { this.cronoTrocarContratual(c.dataset.obra); },
"crono-bases-encerrar": function (c) { this.cronoBasesEncerrar(c.dataset.obra); },
"crono-bases-orfaos": function () { this._cronoSelosOrfaos(true); }
},
_regUso: 1,
_cronoUsoConta: function () {
var c = "", d = "";
try { c = String(Auth.empresaId() || ""); var e = Auth.usuario ? Auth.usuario() : null; d = String((e && (e.usuarioId || e.email)) || ""); } catch (g) { c = ""; }
var f = c + "|" + d;
if (this._cronoUsoDe !== f) {
this._cronoUsoDe = f;
this._cronoPilha = {}; this._cronoBusca = {}; this._cronoFiltro = {}; this._cronoFiltroAberto = null;
}
return f;
},
_cronoPilhaDe: function (c) {
this._cronoUsoConta();
if (!this._cronoPilha || typeof this._cronoPilha !== "object") this._cronoPilha = {};
var d = (typeof CronoPilha !== "undefined") ? CronoPilha : null, e = String(c || "");
if (!d) return null;
this._cronoPilha[e] = d.normalizar(this._cronoPilha[e]);
return this._cronoPilha[e];
},
_cronoUsoRec: function () {
try { return (typeof Cronograma !== "undefined" && Cronograma.recursos) ? Cronograma.recursos() : {}; } catch (c) { return {}; }
},
_cronoUsoDepois: function (c, d, e, f) {
f = f || {};
var g = this._cronoUsoRec(), h = this, i = (typeof CronoPilha !== "undefined") ? CronoPilha : null;
if (!f.semTela && f.pilha !== false && i && c && c.chave) {
try {
var j = this._cronoPilhaDe(c.chave);
i.empilhar(j, d, e, this._cronoUsoRotulo(f, d, e, c), g.pilha === false ? { niveis: 1 } : null);
this._cronoFiltroFixar(c, f, d, e);
} catch (l) { try { console.warn("[cronograma] a pilha do desfazer falhou (o cronograma foi gravado):", l); } catch (m) {} }
}
if (g.historico !== false) {
var k = { alvo: c, antes: d, depois: e, opts: f, agora: Util.agoraISO(), rAntes: f.cronoAntes || null };
setTimeout(function () {
try { h._cronoAltRegistrar(k); }
catch (l) { h._cronoAltFalhou(l); }
}, 0);
}
if (!f.semTela && typeof AvisosUI !== "undefined" && AvisosUI.agendarCrono) { try { AvisosUI.agendarCrono(2000); } catch (l) {} }
return null;
},
_cronoUsoRotulo: function (c, d, e, f) {
if (c && c.resumo) return String(c.resumo).replace(/\.\s*$/, "");
if (c && c.daIA) return "Edição pela IA";
var g = (typeof CronoAlt !== "undefined") ? CronoAlt : null;
if (!g) return "Alteração do cronograma";
try {
var h = g.diff(d, e, { etapas: (f && f.orc && f.orc.etapas) || [], r: this._cronoRUltimo(f) });
return g.resumir(h.m, h.nomes, 0);
} catch (i) { return "Alteração do cronograma"; }
},
_cronoRUltimo: function (c) {
var d = this._gx;
if (d && d.ctx && d.ctx.r && (!c || !d.ctx.chave || d.ctx.chave === c.chave)) return d.ctx.r;
return null;
},
_cronoFiltroFixar: function (c, d, e, f) {
var g = this._cronoFiltro && this._cronoFiltro[c.chave], h = this._gx;
if (!g || !h || !h.ctx || h.ctx.chave !== c.chave || !h.ctx.manter) return;
if (!/^(grade|tabela|arrasto|soltar|tecla|duplo|cartao)$/.test(String(d.origem || ""))) return;
var i = (typeof CronoAlt !== "undefined") ? CronoAlt : null;
if (!i) return;
var j = i.diff(e, f, {});
if (!g.fixos || typeof g.fixos !== "object") g.fixos = {};
j.m.forEach(function (k) { if (k.id && h.ctx.manter[k.id]) g.fixos[k.id] = true; });
},
_cronoAltRegistrar: function (c) {
var d = (typeof CronoAlt !== "undefined") ? CronoAlt : null;
if (!d || !c || !c.alvo) return null;
var e = c.alvo, f = c.opts || {}, g = Auth.empresaId();
var h = this._cronoAltR(e, false), i = (e.orc && e.orc.etapas) || [];
var j = d.diff(c.antes, c.depois, { etapas: i, r: h });
if (j.m.some(function (E) { return E.id && !E.n; })) {
var k = this._cronoAltR(e, true);
if (k) { h = k; j = d.diff(c.antes, c.depois, { etapas: i, r: h }); }
}
var l = d.hashVisivel(c.antes), m = d.hashVisivel(c.depois);
if (l === m && !j.m.length) return null;
var n = null, o = null;
try { n = Store.listar(g, d.ENTIDADE) || []; } catch (E) { n = null; }
try { o = (typeof Store.ilegivel === "function") ? Store.ilegivel(g, d.ENTIDADE) : null; } catch (E) { o = null; }
if (n === null || o) {
this._cronoAltAvisar("O cronograma foi gravado, mas o histórico desta alteração não: " + (o ? this._cronoRecadoIlegivel(o) : "não consegui ler o histórico deste aparelho."));
return null;
}
var p = e.tipo === "plano" ? "p" : "o";
var q = p === "p" ? String((e.plano && e.plano.obraId) || (e.obra && e.obra.id) || e.obraId || "") : "";
var r = String((e.plano && e.plano.orcamentoId) || (e.orc && e.orc.id) || "");
var s = String(f.origem || (f.daIA ? "ia" : "") || this._cronoAltOrigem(j) || "tela");
var t = s, u = "";
if (f.semTela) {
t = /^medi/i.test(s) ? "medicao" : "avanco";
if (!/^(medicao|avanco)$/.test(s)) u = " · origem: " + s;
}
if (!d.ORIGENS[t]) t = "tela";
var v = null;
try { v = Auth.usuario ? Auth.usuario() : null; } catch (E) { v = null; }
var w = [c.rAntes && c.rAntes.totalDias != null ? c.rAntes.totalDias : this._cronoAltPrazoAntes(e, c.antes), h && h.totalDias != null ? h.totalDias : null, null];
if (h && h.dataFim && h.dataFim.getFullYear) w[2] = h.dataFim.getFullYear() + "-" + ("0" + (h.dataFim.getMonth() + 1)).slice(-2) + "-" + ("0" + h.dataFim.getDate()).slice(-2);
var x = f.resumo ? String(f.resumo).replace(/\.\s*$/, "") : d.resumir(j.m, j.nomes, 0);
var y = d.evento({ t: p, obraId: q, orcId: r, agora: c.agora, por: this._cronoPor(), pid: (v && v.usuarioId) ? String(v.usuarioId) : "admin",
o: t, r: x + u, m: j.m, x: 0, pz: w, ha: l, h: m, ver: (typeof CONFIG !== "undefined" && CONFIG.versao) ? CONFIG.versao : "" });
var z = d.alvoDe(y), A = d.doAlvo(n, z)[0] || null;
var B = (A && !f.semTela) ? d.juntar(A, y, { nomes: j.nomes }) : null;
var C = n.filter(function (E) { return !(B && E && E.id === B.id); });
C.push(B || y);
C = d.podar(C);
if (typeof Util.semListaAninhada === "function" && !Util.semListaAninhada(C)) {
try { console.error("[cronograma] histórico com lista aninhada — não gravado", C.slice(0, 2)); } catch (E) {}
return null;
}
var D = (Store.adapter && typeof Store.adapter.gravar === "function") ? Store.adapter.gravar(g, d.ENTIDADE, C) : false;
if (!D) { this._cronoAltAvisar("O cronograma foi gravado, mas o histórico desta alteração não (armazenamento cheio ou recusado)."); return null; }
return B || y;
},
_cronoAltR: function (c, d) {
if (!c || !c.orc || typeof Cronograma === "undefined") return null;
try { return d ? Cronograma.estimar(c.orc, null, { eap: true }) : Cronograma.estimar(c.orc); } catch (e) { return null; }
},
_cronoAltPrazoAntes: function (c, d) {
try {
var e = typeof d === "string" ? JSON.parse(d) : d;
if (!e || !e.c || !c || !c.orc) return null;
var f = {}, g;
for (g in c.orc) if (Object.prototype.hasOwnProperty.call(c.orc, g)) f[g] = c.orc[g];
f.cronograma = e.c;
var h = Cronograma.estimar(f);
return h && h.totalDias != null ? h.totalDias : null;
} catch (i) { return null; }
},
_cronoAltOrigem: function (c) {
var d = (c && c.m) || [], e, f = d.length > 0;
for (e = 0; e < d.length; e++) {
if (d[e].c === "modo executivo") return "exec";
if (d[e].c === "eq") return "equipes";
if (String(d[e].c).indexOf("param:") !== 0) f = false;
}
return f ? "recalcular" : "";
},
_cronoAltAvisar: function (c) {
if (this._cronoAltAvisou) return;
this._cronoAltAvisou = true;
try { UI.toast(c, "erro"); } catch (d) {}
},
_cronoAltFalhou: function (c) {
try { console.warn("[cronograma] o histórico falhou (o cronograma foi gravado):", c); } catch (d) {}
},
cronoAltAbrir: function (c) {
var d = (typeof CronoAlt !== "undefined") ? CronoAlt : null, e = null;
if (!d || typeof CronoExecUI === "undefined") { UI.toast("O histórico do cronograma (js/cronoalt.js) não carregou — recarregue o app.", "erro"); return; }
try { e = this._cronoAlvo(); } catch (u) { e = null; }
if (!e) { UI.toast("Abra um orçamento na aba Cronograma para ver o histórico.", ""); return; }
var f = e.tipo === "plano", g = f ? String((e.plano && e.plano.obraId) || "") : "";
if (f && typeof this._cronoSemPermissao === "function") {
var h = this._cronoSemPermissao(g);
if (h) { UI.toast(h, "erro"); return; }
}
var i = Auth.empresaId(), j = [], k = null;
try { j = Store.listar(i, d.ENTIDADE) || []; } catch (u) { j = []; }
try { k = (typeof Store.ilegivel === "function") ? Store.ilegivel(i, d.ENTIDADE) : null; } catch (u) { k = null; }
var l = f ? "p:" + g : "o:" + String((e.orc && e.orc.id) || "");
var m = d.doAlvo(j, l), n = null;
try { n = d.hashVisivel(e.foto()); } catch (u) { n = null; }
var o = d.lacunas(m, n);
var p = this._cronoAltR(e, true), q = d.diff({}, {}, { etapas: (e.orc && e.orc.etapas) || [], r: p }).nomes;
var r = null;
if (c) {
r = { id: String(c), n: "" };
m = m.filter(function (u) { return (u.m || []).some(function (v) { return v && String(v.id) === String(c); }); });
(p && p.atividades || []).forEach(function (u) { if (String(u.id) === String(c)) r.n = u.numero; });
}
var s = f ? String((e.obra && e.obra.nome) || "") : "";
var t = "Histórico do cronograma — " + (f ? "plano de execução da obra " + s : "orçamento " + String((e.orc && e.orc.numero) || ""));
UI.modal(t, CronoExecUI.altHtml({ eventos: m, lacunas: o, r: p, nomes: q, soLinha: r,
semLeitura: k ? "O histórico não pode ser mostrado: " + this._cronoRecadoIlegivel(k) : null }), [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }
]);
this._cronoAltAberto = { alvo: l };
},
cronoRefazer: function () {
var c = (typeof UI !== "undefined" && UI.toastMarca) ? UI.toastMarca() : null;
try { return this._cronoPilhaPasso("refazer"); }
finally { if (c && UI.toastJuntar) UI.toastJuntar(c, "crono", 420); }
},
_cronoPilhaPasso: function (c) {
var d = (typeof CronoPilha !== "undefined") ? CronoPilha : null, e = null;
if (!d) { UI.toast("O desfazer em vários níveis (js/cronopilha.js) não carregou — recarregue o app.", "erro"); return false; }
try { e = this._cronoAlvo(); } catch (w) { e = null; }
if (!e) { UI.toast("Não consegui identificar o cronograma desta tela — nada foi " + (c === "refazer" ? "refeito" : "desfeito") + ".", "erro"); return false; }
var f = this._cronoPilhaDe(e.chave), g = Util.agoraISO();
if (e.travado) {
if (f && f.estados.length > 1) {
d.invalidar(f, "aprovado", g);
UI.toast(d.recadoRecusa(f, null, c), "erro");
d.zerar(f); this.render();
} else this._cronoTravado(e);
return false;
}
var h = null;
try { h = e.foto(); } catch (w) { h = null; }
var i = d.impedimento(f, h, c);
if (i) {
UI.toast(d.recadoRecusa(f, h, c), i === "vazia" ? "" : "erro");
if (i !== "vazia") { d.zerar(f); this.render(); }
return false;
}
var j = d.alvo(f, c), k = d.rotulo(f, c);
var l = null, m = null;
try { l = JSON.parse(j); m = JSON.parse(h); } catch (w) { l = null; }
var n = !!l && d.canon(l.a || null) !== d.canon((m && m.a) || null);
if (n && typeof this._cronoRestaurarAvanco !== "function") {
UI.toast("Não dá para " + c + " este passo aqui: ele inclui o avanço lançado da obra, e esta versão ainda não restaura o avanço junto com o plano. Ajuste pela grade.", "erro");
return false;
}
var o = null;
try { o = Cronograma.estimar(e.orc); } catch (w) { o = null; }
var p = false;
try { p = e.restaurar(j, { pilha: false, origem: c, silencioso: true, resumo: (c === "refazer" ? "Refeito: " : "Desfeito: ") + k }); }
catch (w) { p = false; }
if (!p) {
try {
if (m && m.c && e.cron) {
var q, r = e.cron, s = m.c;
for (q in r) if (Object.prototype.hasOwnProperty.call(r, q)) delete r[q];
for (q in s) if (Object.prototype.hasOwnProperty.call(s, q)) r[q] = s[q];
}
} catch (w) {}
this.render();
return false;
}
var t = null;
try { t = e.foto(); } catch (w) { t = null; }
d.confirmar(f, c, t);
var u = null;
try { u = Cronograma.estimar(e.orc); } catch (w) { u = null; }
var v = (c === "refazer" ? "Refeito: " : "Desfeito: ") + k;
if (o && u && o.totalDias !== u.totalDias) {
v += " · Prazo da obra: " + o.totalDias + " → " + u.totalDias + " dias úteis" +
((o.dataFim && u.dataFim) ? " (entrega " + o.dataFim.toLocaleDateString("pt-BR") + " → " + u.dataFim.toLocaleDateString("pt-BR") + ")" : "");
}
v += "." + (c === "refazer" ? " Ctrl+Z desfaz." : " Ctrl+Y refaz.");
if (e.tipo === "plano") v += " Plano de execução da obra " + String((e.obra && e.obra.nome) || "sem nome") + ": a proposta aprovada não muda.";
this._gxManterEscala();
this.render();
UI.toast(v, "ok");
return true;
},
_cronoPilhaConferir: function (c) {
var d = (typeof CronoPilha !== "undefined") ? CronoPilha : null, e = null;
if (!d || !this._cronoPilha || this.aba !== "cronograma") return;
try { e = this._cronoAlvo(); } catch (h) { e = null; }
if (!e || !e.chave || !this._cronoPilha[e.chave]) return;
var f = this._cronoPilha[e.chave];
if (!f.estados || !f.estados.length) return;
var g = null;
try { g = e.foto(); } catch (h) { g = null; }
if (e.travado && f.estados.length > 1) { d.invalidar(f, "aprovado", Util.agoraISO()); return; }
if (f.estados[f.cursor] !== g && !f.invalidada) d.invalidar(f, c || "outra-janela", Util.agoraISO());
},
_cronoBuscaDe: function (c) {
this._cronoUsoConta();
if (!this._cronoBusca || typeof this._cronoBusca !== "object") this._cronoBusca = {};
var d = this._cronoBusca[c];
if (!d || typeof d !== "object") d = this._cronoBusca[c] = { texto: "", idx: 0, soAchados: false };
return d;
},
_cronoFiltroDe: function (c) {
this._cronoUsoConta();
if (!this._cronoFiltro || typeof this._cronoFiltro !== "object") this._cronoFiltro = {};
var d = this._cronoFiltro[c];
if (!d || typeof d !== "object") d = this._cronoFiltro[c] = { periodo: "tudo", categorias: [], fixos: {} };
return d;
},
_cronoChaveAtual: function () {
var c = this._gx;
if (c && c.ctx && c.ctx.chave) return c.ctx.chave;
var d = null;
try { d = this._cronoAlvo(); } catch (e) { d = null; }
return d ? d.chave : null;
},
_cronoBuscaViva: function (c) {
var d = (typeof CronoFiltro !== "undefined") ? CronoFiltro : null;
if (!d || !c || !c.ctx || !c.ctx.chave) return null;
var e = this._cronoBusca && this._cronoBusca[c.ctx.chave];
if (!e || !String(e.texto || "").trim()) return null;
var f = c.buscaMemo;
if (f && f.texto === e.texto && f.det === c.ctx.det) return f.v;
var g = CronoExecUI.linhas(c.ctx.r, { detalhe: c.ctx.det, abertas: {} });
var h = d.buscar(c.ctx.r, e.texto, g, { detalhe: c.ctx.det });
c.buscaMemo = { texto: e.texto, det: c.ctx.det, v: h };
return h;
},
_cronoBuscaNav: function (c, d) {
var e = (typeof CronoFiltro !== "undefined") ? CronoFiltro : null;
if (!e || !d) return { ids: [], fora: 0 };
return e.navegaveis(d, c && c.ctx ? c.ctx.manter : null);
},
_cronoBuscaDigitar: function (c) {
var d = this._cronoChaveAtual(); if (!d) return;
var e = this._cronoBuscaDe(d), f = this;
e.texto = String(c == null ? "" : c).slice(0, 120);
e.idx = 0;
if (e.soAchados) {
clearTimeout(this._cronoBuscaEspera);
this._cronoBuscaEspera = setTimeout(function () { f.render(); f._cronoBuscaFocar(); }, 250);
return;
}
clearTimeout(this._cronoBuscaEspera);
this._cronoBuscaEspera = setTimeout(function () { f._cronoBuscaIr(0); }, 60);
},
_cronoBuscaFocar: function () {
try {
var c = document.querySelector("#aba-conteudo [data-crono-busca]");
if (c) { c.focus(); var d = c.value.length; try { c.setSelectionRange(d, d); } catch (e) {} }
} catch (e) {}
},
_cronoBuscaIr: function (c) {
var d = this._gx, e = this._cronoChaveAtual();
if (!e) return;
var f = this._cronoBuscaDe(e), g = d ? this._cronoBuscaViva(d) : null;
var h = this._cronoBuscaNav(d, g), i = h.ids.length;
if (i) f.idx = ((f.idx + (c || 0)) % i + i) % i;
else f.idx = 0;
this._cronoBuscaAtualizarTela(g, f);
if (!d) return;
var j = i ? h.ids[f.idx] : null;
if (!j) { this._gxPintar(true); return; }
var k = this._gxPro(), l = -1, m;
for (m = 0; k && m < k.ids.length; m++) if (String(k.ids[m]) === String(j)) { l = m; break; }
if (l < 0) {
var n = null;
(d.ctx.r.atividades || []).forEach(function (o) { if (String(o.id) === String(j)) n = o; });
this.cronoIrAoNo(j, n ? n.etapaId : null);
return;
}
d.z.sel = l;
this._cronoCentralizar(d, k, l);
this._gxPintar(true);
this._cronoLinhaNaJanela(d, l);
},
_cronoCentralizar: function (c, d, e) {
var f = d.L[e], g = f && (f.no || f.et);
if (g && g.inicio != null && typeof GanttUI !== "undefined" && GanttUI.centralizarDia) {
var h = GanttUI.centralizarDia(d.e, Math.max(0, Math.round(g.inicio)));
if (h && h.scrollLeft != null) { c.z.scrollLeft = h.scrollLeft; c.plot.scrollLeft = h.scrollLeft; }
}
var i = CronoExecUI.GX_ROWH, j = c.plot.clientHeight || 120;
if (e * i < c.plot.scrollTop || (e + 1) * i > c.plot.scrollTop + j) {
var k = Math.max(0, e * i - j / 2);
c.plot.scrollTop = k; c.nomes.scrollTop = k; c.z.scrollTop = k;
}
c.regua.scrollLeft = c.plot.scrollLeft;
},
_cronoLinhaNaJanela: function (c, d) {
try {
if (!c || !c.plot || !c.wrap || d == null || d < 0 || typeof CronoExecUI === "undefined") return false;
var e = CronoExecUI.GX_ROWH, f = a.innerHeight || 0;
var g = c.plot.getBoundingClientRect();
var h = g.top + d * e - c.plot.scrollTop;
if (h >= Math.max(0, g.top) && h + e <= Math.min(f, g.bottom)) return false;
if (c.wrap.scrollIntoView) c.wrap.scrollIntoView({ block: "start", inline: "nearest" });
return true;
} catch (i) { return false; }
},
_cronoBuscaAtualizarTela: function (c, d) {
try {
var e = document.querySelector("#aba-conteudo [data-gx-uso]"); if (!e) return;
var f = (typeof CronoFiltro !== "undefined") ? CronoFiltro : null, g = this._gx;
var h = this._cronoBuscaNav(g, c), i = h.ids.length, j = e.querySelector("[data-gx-busca-cont]");
if (j) j.textContent = f ? f.textoContador(d.texto, d.idx, h) : "";
var k = e.querySelectorAll('[data-acao="crono-busca-ant"],[data-acao="crono-busca-prox"]');
for (var l = 0; l < k.length; l++) k[l].disabled = i < 2;
var m = (f && c) ? f.recadoBusca(c, g && g.ctx ? g.ctx.det : "") : { texto: "", porta: null };
var n = e.parentNode ? e.parentNode.querySelector("[data-gx-busca-recado]") : null;
if (!m.texto) { if (n) n.hidden = true; return; }
if (!n) {
n = document.createElement("div"); n.className = "gx-uso-recado"; n.setAttribute("data-gx-busca-recado", "1");
e.parentNode.insertBefore(n, e.nextSibling);
}
n.hidden = false;
n.textContent = m.texto + " ";
if (m.porta) {
var o = document.createElement("button");
o.type = "button"; o.className = "gx-uso-link"; o.setAttribute("data-acao", "crono-busca-detalhe"); o.setAttribute("data-det", m.porta);
o.textContent = "Ver em " + (m.porta === "servico" ? "Serviço" : "Subetapa");
n.appendChild(o);
}
} catch (p) {}
},
_cronoUsoLigarGlobal: function () {
if (this._cronoUsoLigado || typeof document === "undefined" || !document.addEventListener) return;
this._cronoUsoLigado = true;
var c = this;
document.addEventListener("input", function (d) {
var e = d.target;
if (e && e.getAttribute && e.getAttribute("data-crono-busca") != null) c._cronoBuscaDigitar(e.value);
});
document.addEventListener("keydown", function (d) {
var e = d.target;
if (!e || !e.closest) return;
var f = e.getAttribute && e.getAttribute("data-crono-busca") != null;
if (f) {
var g = d.key;
if (g === "Enter" || g === "F3") { d.preventDefault(); c._cronoBuscaIr(d.shiftKey ? -1 : 1); return; }
if (g === "Escape" || g === "Esc") {
d.preventDefault();
e.value = ""; c._cronoBuscaDigitar("");
var h = c._gx; if (h && h.plot && h.plot.focus) { try { h.plot.focus(); } catch (i) {} }
return;
}
return;
}
if (d.defaultPrevented) return;
if (!e.closest("[data-gx-wrap],[data-gx-vazio]")) return;
if ((d.ctrlKey || d.metaKey) && !d.altKey && !d.shiftKey && String(d.key).toLowerCase() === "f") {
if (c._cronoBuscaAbrirCampo()) d.preventDefault();
return;
}
if (d.key === "F3") { d.preventDefault(); c._cronoBuscaIr(d.shiftKey ? -1 : 1); }
});
},
_cronoBuscaAbrirCampo: function () {
var c = null;
try { c = document.querySelector("#aba-conteudo [data-crono-busca]"); } catch (d) { c = null; }
if (!c) return false;
try { c.focus(); c.select(); } catch (d) {}
return true;
},
_cronoUsoRender: function () { this.render(); },
cronoAbrirDoAviso: function (c) {
c = c || {};
var d = function (f) { return !(typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo(f)); };
if (!d("orcamentos")) {
if (d("obras") && typeof Gestao !== "undefined" && Gestao.abrirCronobra) { Gestao.abrirCronobra(c.obraId); return; }
UI.toast("Seu usuário não tem permissão para abrir o cronograma desta obra — peça ao administrador.", "erro");
return;
}
if (typeof Gestao === "undefined" || !Gestao.cronobraAbrirOrc) return;
Gestao.cronobraAbrirOrc(c.obraId);
var e = this;
if (c.noId && this.aba === "cronograma") {
this._cronoSub = (this._cronoSub && typeof this._cronoSub === "object") ? this._cronoSub : {};
if (this.orcAtual) this._cronoSub[this.orcAtual.id] = "cronograma";
setTimeout(function () { e.cronoIrAoNo(c.noId, c.etapaId); }, 0);
}
},
_cronoAlertasObra: function (c, d) {
var e = (typeof CronoAlertas !== "undefined") ? CronoAlertas : null;
if (!e || !c || !c.orcamentoId) return [];
var f = Auth.empresaId(), g = null;
try { g = Store.obterOrcamento(f, c.orcamentoId); } catch (j) { g = null; }
if (!g) return [];
var h = this._cronoCorte, i = null;
this._cronoCorte = null;
try { i = this._cronoPainelDados(c, g, { comGantt: true }); }
catch (j) { i = null; }
finally { this._cronoCorte = h; }
return e.daObra({ obra: c, painel: i && i.painel, r: i && i.r, hoje: d });
},
_cronoUsoEhCampo: function (c, d) {
var e = String((c && c.tagName) || "").toUpperCase();
return (e === "INPUT" || e === "SELECT") && d && d.type === "click";
},
_acoesCrono_busca: {
"crono-busca-prox": function () { this._cronoBuscaIr(1); },
"crono-busca-ant": function () { this._cronoBuscaIr(-1); },
"crono-busca-so": function (c, d) {
if (this._cronoUsoEhCampo(c, d)) return true;
var e = this._cronoChaveAtual(); if (!e) return true;
this._cronoBuscaDe(e).soAchados = !!c.checked;
this._cronoFiltroDe(e).fixos = {};
this.render();
},
"crono-busca-detalhe": function (c) {
var d = this.orcAtual; if (!d) return true;
var e = c.getAttribute("data-det") === "subetapa" ? "subetapa" : "servico";
this._cronoDet = (this._cronoDet && typeof this._cronoDet === "object") ? this._cronoDet : {};
this._cronoDet[d.id] = e;
this.render();
this._cronoBuscaFocar();
}
},
_acoesCrono_filtro: {
"crono-filtro-abrir": function () {
var c = this._cronoChaveAtual(); if (!c) return true;
this._cronoFiltroAberto = this._cronoFiltroAberto === c ? null : c;
this.render();
},
"crono-filtro-fechar": function () { this._cronoFiltroAberto = null; this.render(); },
"crono-filtro-marcar": function (c, d) {
if (this._cronoUsoEhCampo(c, d)) return true;
var e = this._cronoChaveAtual(); if (!e) return true;
var f = String(c.getAttribute("data-crit") || ""), g = this._cronoFiltroDe(e);
if (!/^(critico|atrasadas|naoConcluidas|marcos|fixadas)$/.test(f)) return true;
g[f] = !!c.checked; g.fixos = {};
this.render();
},
"crono-filtro-periodo": function (c, d) {
if (this._cronoUsoEhCampo(c, d)) return true;
var e = this._cronoChaveAtual(); if (!e) return true;
var f = String(c.getAttribute("data-per") || "tudo"), g = this._cronoFiltroDe(e);
g.periodo = (f === "semana" || f === "2semanas") ? f : "tudo"; g.fixos = {};
this.render();
},
"crono-filtro-extras": function (c, d) {
if (this._cronoUsoEhCampo(c, d)) return true;
var e = this._cronoChaveAtual(); if (!e) return true;
var f = String(c.getAttribute("data-ext") || ""), g = this._cronoFiltroDe(e);
g.extras = (f === "so" || f === "esconder") ? f : null; g.fixos = {};
this.render();
},
"crono-filtro-cat": function (c, d) {
if (this._cronoUsoEhCampo(c, d)) return true;
var e = this._cronoChaveAtual(); if (!e) return true;
var f = String(c.getAttribute("data-cat") || ""), g = this._cronoFiltroDe(e);
var h = (g.categorias || []).filter(function (i) { return String(i) !== f; });
if (c.checked) h.push(f);
g.categorias = h; g.fixos = {};
this.render();
},
"crono-filtro-tirar": function (c) {
var d = this._cronoChaveAtual(); if (!d) return true;
var e = String(c.getAttribute("data-crit") || ""), f = this._cronoFiltroDe(d);
if (e === "periodo") f.periodo = "tudo";
else if (e === "categorias") f.categorias = [];
else if (e === "extras") f.extras = null;
else if (e === "soAchados") this._cronoBuscaDe(d).soAchados = false;
else f[e] = false;
f.fixos = {};
this.render();
},
"crono-filtro-limpar": function () {
var c = this._cronoChaveAtual(); if (!c) return true;
this._cronoFiltro[c] = { periodo: "tudo", categorias: [], fixos: {} };
this._cronoBuscaDe(c).soAchados = false;
this.render();
},
"crono-filtro-reaplicar": function () {
var c = this._cronoChaveAtual(); if (!c) return true;
this._cronoFiltroDe(c).fixos = {};
this.render();
},
"crono-filtro-limpar-ir": function (c) {
var d = this._cronoChaveAtual(); if (!d) return true;
this._cronoFiltro[d] = { periodo: "tudo", categorias: [], fixos: {} };
this._cronoBuscaDe(d).soAchados = false;
UI.fecharModal();
this.cronoIrAoNo(c.getAttribute("data-no"), c.getAttribute("data-etapa"));
}
},
_acoesCrono_pilha: {
"crono-pilha-desfazer": function () { this.cronoArrastoDesfazer(); },
"crono-pilha-refazer": function () { this.cronoRefazer(); }
},
_acoesCrono_alt: {
"crono-alt-abrir": function () { this.cronoAltAbrir(); },
"crono-alt-tudo": function () { UI.fecharModal(); this.cronoAltAbrir(); },
"crono-alt-ver": function (c) {
var d = c.getAttribute("data-no"), e = null, f = this._gx;
(f && f.ctx && f.ctx.r && f.ctx.r.atividades || []).forEach(function (g) { if (String(g.id) === String(d)) e = g.etapaId; });
UI.fecharModal();
this.cronoIrAoNo(d, e);
}
},
_regGantt: 1,
CHAVE_CAMADAS_2A: "orcapro:tela:crono-camadas:v1",
_cronoCamadas: null,
_cronoCompat: null,
_cronoCamadasLer: function () {
if (this._cronoCamadas && typeof this._cronoCamadas === "object") return this._cronoCamadas;
var c = {};
try {
var d = (typeof localStorage !== "undefined" && localStorage) ? localStorage.getItem(this.CHAVE_CAMADAS_2A) : null;
if (d) { var e = JSON.parse(d); if (e && typeof e === "object" && !Array.isArray(e)) c = e; }
} catch (f) { c = {}; }
this._cronoCamadas = c;
return c;
},
_cronoCamadasGravar: function (c) {
this._cronoCamadas = c;
try { if (typeof localStorage !== "undefined" && localStorage) localStorage.setItem(this.CHAVE_CAMADAS_2A, JSON.stringify(c)); } catch (d) {}
try { this.render(); } catch (d) {}
return true;
},
_acoesCrono_camadas: {
"crono-camadas-uma": function (c) {
var d = String((c.dataset && c.dataset.camada) || "");
if (!d) return true;
var e = this._cronoCamadasLer(), f = {}, g;
for (g in e) if (Object.prototype.hasOwnProperty.call(e, g)) f[g] = e[g];
var h = (typeof CronoExecUI !== "undefined" && CronoExecUI.CAMADAS_PADRAO) ? CronoExecUI.CAMADAS_PADRAO : {};
var i = Object.prototype.hasOwnProperty.call(f, d) ? f[d] !== false : h[d] !== false;
f[d] = !i;
return this._cronoCamadasGravar(f);
},
"crono-camadas-apresentar": function (c) {
var d = String((c.dataset && c.dataset.ligar) || "1") === "1";
var e = this._cronoCamadasLer(), f = {}, g;
for (g in e) if (Object.prototype.hasOwnProperty.call(e, g)) f[g] = e[g];
f.apresentar = d;
return this._cronoCamadasGravar(f);
},
"crono-camadas-compat": function (c) {
var d = null;
try { d = this._cronoAlvo(); } catch (f) { d = null; }
var e = (d && d.chave) ? d.chave : (this.orcAtual ? "orc:" + this.orcAtual.id : "");
if (!this._cronoCompat || typeof this._cronoCompat !== "object") this._cronoCompat = {};
this._cronoCompat[e] = String((c.dataset && c.dataset.ligar) || "1") === "1";
try { this.render(); } catch (f) {}
return true;
},
"crono-camadas-modo": function (c) {
var d = null;
try { d = this._cronoAlvo(); } catch (h) { d = null; }
if (!d || d.tipo !== "plano") {
UI.toast("O avanço é lançado no plano de execução da obra, não no orçamento — ligue a obra a este orçamento e inicie o plano.", "erro");
return true;
}
var e = String((d.plano && d.plano.obraId) || (d.obra && d.obra.id) || "");
if (!e) { UI.toast("Não consegui identificar a obra deste plano — o modo não mudou.", "erro"); return true; }
if (!this._cronoAvancoTela || typeof this._cronoAvancoTela !== "object") this._cronoAvancoTela = {};
var f = this._cronoAvancoTela[e];
if (!f || typeof f !== "object") f = this._cronoAvancoTela[e] = { modo: "planejar", corteEscolhido: null, baseEm: null };
f.modo = String((c.dataset && c.dataset.modo) || "planejar") === "avancar" ? "avancar" : "planejar";
if (f.modo === "avancar") {
var g = null;
try {
if (typeof CronoBase !== "undefined" && CronoBase.avanco) g = CronoBase.avanco(this._cronoListaCrono(e), e);
} catch (h) { g = null; }
f.baseEm = g ? g.atualizadoEm : null;
}
try { this.render(); } catch (h) {}
return true;
}
},
_acoesCrono_extra: {
"crono-extra-nova": function (c) { return this._cronoExtraNova((c.dataset && c.dataset.apos) || null); },
"crono-extra-excluir": function (c) { return this._cronoExtraExcluir((c.dataset && c.dataset.id) || null); },
"crono-extra-mover": function (c) { return this._cronoExtraMover((c.dataset && c.dataset.id) || null, (c.dataset && c.dataset.dir) || "1"); },
"crono-extra-menu": function (c, d) { return this._cronoMenuLinha((c.dataset && c.dataset.id) || null, c, d); }
},
_cronoExtraNova: function (c) {
var d = null;
try { d = this._cronoAlvo(); } catch (l) { d = null; }
if (!d) { UI.toast("Não consegui identificar onde gravar esta tarefa — nada foi criado.", "erro"); return true; }
if (d.travado) { this._cronoTravado(d); return true; }
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
if (typeof GanttUI === "undefined" || typeof CronoExtras === "undefined" || typeof Cronograma === "undefined") {
UI.toast("O módulo das tarefas sem preço não carregou nesta tela — nada foi criado. Recarregue a página (Ctrl+F5).", "erro"); return true;
}
var e = null;
try { e = Cronograma.estimar(d.orc, null, { eap: true }); } catch (l) { e = null; }
var f = (e && Array.isArray(e.etapas)) ? e.etapas : [], g = "", h;
for (h = 0; h < f.length; h++) if (f[h] && String(f[h].id) === String(c || "")) g = String(h + 1);
var i = Util.esc, j = this, k = c || null;
UI.modal("Nova tarefa sem preço",
'<div class="field"><label>Nome</label><input id="crono-extra-nome" class="cell" maxlength="80" placeholder="' + i("Aprovação do projeto pelo cliente") + '"></div>' +
'<div class="field"><label>Duração (dias úteis)</label><input id="crono-extra-dur" class="cell" inputmode="numeric" value="5"></div>' +
'<label class="chk"><input type="checkbox" id="crono-extra-marco"> ' + i("Marco (evento, 0 dia)") + '</label>' +
'<div class="field"><label>Responsável</label><select id="crono-extra-resp" class="cell">' +
'<option value="cliente" selected>Contratante</option><option value="construtora">Construtora</option><option value="terceiro">Terceiro</option></select></div>' +
'<div class="field"><label>Depende de</label><input id="crono-extra-dep" class="cell" value="' + i(g) + '" placeholder="' + i("início da obra") + '"></div>' +
'<div class="field"><label>Libera as etapas</label><input id="crono-extra-lib" class="cell" placeholder="4, 5"></div>' +
'<div class="field"><label>Não começa antes de</label><input id="crono-extra-nia" class="cell" type="date"></div>' +
'<label class="chk"><input type="checkbox" id="crono-extra-prop" checked> ' + i("Mostrar na proposta, como premissa do contratante") + '</label>' +
'<p class="muted">' + i("Tarefa sem preço não é item do orçamento: ela entra na rede e nas datas, mas não tem valor e não muda o preço da proposta. " +
"“Depende de” aceita o nº da etapa (3), outra tarefa (T1), espera (3+5) e tipo (3TT). " +
"“Libera as etapas” é o que faz a tarefa SEGURAR uma etapa — vazio, nenhuma etapa se mexe.") + '</p>',
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar tarefa", classe: "primary", onClick: function () {
function l(n) { try { var o = document.getElementById(n); return o ? o.value : ""; } catch (p) { return ""; } }
function m(n) { try { var o = document.getElementById(n); return !!(o && o.checked); } catch (p) { return false; } }
j._cronoExtraCriar({ apos: k, nome: l("crono-extra-nome"), dur: l("crono-extra-dur"), marco: m("crono-extra-marco"),
resp: l("crono-extra-resp"), dep: l("crono-extra-dep"), lib: l("crono-extra-lib"), nia: l("crono-extra-nia"), proposta: m("crono-extra-prop") });
} }]);
return true;
},
_cronoExtraCriar: function (c) {
var d = null;
try { d = this._cronoAlvo(); } catch (B) { d = null; }
if (!d) { UI.toast("Não consegui identificar onde gravar esta tarefa — nada foi criado.", "erro"); return true; }
if (d.travado) { this._cronoTravado(d); return true; }
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
if (typeof GanttUI === "undefined" || typeof CronoExtras === "undefined" || typeof Cronograma === "undefined") {
UI.toast("O módulo das tarefas sem preço não carregou nesta tela — nada foi criado. Recarregue a página (Ctrl+F5).", "erro"); return true;
}
var e = String(c.nome == null ? "" : c.nome).replace(/\s+/g, " ").trim().slice(0, 80);
if (!e) { UI.toast("A tarefa sem preço precisa de nome — é ele que aparece no Gantt, no PDF e na proposta. Nada foi criado.", "erro"); return true; }
var f = !!c.marco, g = f ? 0 : GanttUI.lerDuracao(String(c.dur == null ? "" : c.dur));
if (!f && (g === null || g < 1)) {
UI.toast("“" + String(c.dur == null ? "" : c.dur) + "” não é duração válida — use dias úteis inteiros de 1 a 999, ou marque “Marco (evento, 0 dia)”. Nada foi criado.", "erro"); return true;
}
var h = (["cliente", "construtora", "terceiro"].indexOf(String(c.resp || "")) >= 0) ? String(c.resp) : "cliente";
var i = /^\d{4}-\d{2}-\d{2}$/.test(String(c.nia || "")) ? String(c.nia) : "";
var j = null;
try { j = Cronograma.estimar(d.orc, null, { eap: true }); } catch (B) { j = null; }
var k = (j && Array.isArray(j.etapas)) ? j.etapas.map(function (B) { return B && B.id; }) : [];
var l = (j && Array.isArray(j.extras)) ? j.extras.map(function (B) { return B && B.id; }) : [];
var m = d.cron, n = {};
(Array.isArray(m.extras) ? m.extras : []).forEach(function (B) { if (B && B.id) n[B.id] = true; });
var o = CronoExtras.novoId(n);
var p = { etapas: k, extras: l };
var q = Cronograma.parsePredsExtra(GanttUI.normalizarPreds(String(c.dep == null ? "" : c.dep)), o, p);
if (q.invalidos.length) {
UI.toast("“" + q.invalidos.join(", ") + "” não vale em “Depende de” — use o nº da etapa (1 a " + k.length +
") ou de outra tarefa sem preço (T1…); espera 3+5, tipo 3TT; vazio = começa no início da obra. Nada foi criado.", "erro"); return true;
}
var r = Cronograma.parsePredsExtra(GanttUI.normalizarPreds(String(c.lib == null ? "" : c.lib)), o, p);
if (r.invalidos.length) {
UI.toast("“" + r.invalidos.join(", ") + "” não vale em “Libera as etapas” — use o nº das etapas (1 a " + k.length + "), por exemplo “4, 5”. Nada foi criado.", "erro"); return true;
}
var s = {}, t = [], u = [];
k.forEach(function (B) { if (B) s[B] = true; });
r.extras.forEach(function (B) {
if (!Object.prototype.hasOwnProperty.call(s, B.i)) { u.push(B.i); return; }
t.push({ i: B.i, t: B.t, l: B.l });
});
if (u.length) {
UI.toast("“Libera as etapas” só aceita nº de ETAPA. Para uma tarefa sem preço depender de outra, escreva o T dela em “Depende de”. Nada foi criado.", "erro"); return true;
}
var v = { nome: e, dur: g, resp: h, apos: c.apos || null,
preds: q.extras.map(function (B) { return { i: B.i, t: B.t, l: B.l }; }), sucs: t };
if (h === "cliente") v.proposta = !!c.proposta;
if (i) v.nia = i;
var w = [{ alvo: "extra", id: o, campo: "criar", para: v }];
var x = this._cronoMedidorTeto(d), y = JSON.parse(JSON.stringify(m));
var z = GanttUI.aplicarOps(y, w, { orc: d.orc, inicioFixo: !!this._cronoInicioEfetivo(d) });
if (z.portaInicio) {
UI.modal("Fixe o início da obra", '<p>' + Util.esc("Para uma tarefa sem preço segurar uma etapa, o cronograma precisa de início fixo — sem ele, a data que ela segura mudaria a cada dia nos aparelhos de versão anterior.") + '</p>' +
this._cronoPortaInicioHtml(d, null, "Fixe o início e crie de novo:"),
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
return true;
}
if (z.erros.length) { UI.toast(z.erros[0] + " — nada foi criado.", "erro"); return true; }
var A = x ? x(y) : null;
if (A) { this._cronoTetoRecado(d, A); return true; }
UI.fecharModal();
this._cronoGravarOps(d, w, null, j, { origem: "extra", rotulo: "tarefa sem preço criada",
sufixo: t.length ? "" : " Nenhuma etapa depende dela ainda — para segurar uma etapa, preencha “Libera as etapas” ou escreva o nº T dela no “Depende de” da etapa." });
return true;
},
_cronoExtraExcluir: function (c) {
var d = null;
try { d = this._cronoAlvo(); } catch (p) { d = null; }
if (!d || !c) { UI.toast("Não consegui identificar esta tarefa — nada foi excluído.", "erro"); return true; }
if (d.travado) { this._cronoTravado(d); return true; }
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
if (typeof GanttUI === "undefined" || typeof Cronograma === "undefined") { UI.toast("O motor do cronograma não carregou nesta tela — nada foi excluído.", "erro"); return true; }
var e = null;
try { e = Cronograma.estimar(d.orc, null, { eap: true }); } catch (p) { e = null; }
var f = null;
(e && Array.isArray(e.extras) ? e.extras : []).forEach(function (p) { if (p && p.id === c) f = p; });
var g = f ? (String(f.numero || "T") + " " + String(f.nome || "")) : "esta tarefa";
var h = [{ alvo: "extra", id: c, campo: "excluir" }];
var i = null;
try {
var j = {}, k;
for (k in d.orc) if (Object.prototype.hasOwnProperty.call(d.orc, k)) j[k] = d.orc[k];
var l = JSON.parse(JSON.stringify(d.cron));
GanttUI.aplicarOps(l, h, { orc: d.orc });
j.cronograma = l;
var m = Cronograma.estimar(j, null, { eap: true });
if (m && e) i = { de: e.totalDias, para: m.totalDias, deX: e.totalDiasComExtras || e.totalDias, paraX: m.totalDiasComExtras || m.totalDias };
} catch (p) { i = null; }
var n = this;
var o = i
? (i.de !== i.para
? "O prazo da obra passa de " + i.de + " para " + i.para + " dias úteis."
: (i.deX !== i.paraX
? "O prazo da obra não muda (" + i.de + " dias úteis); o prazo com as tarefas sem preço passa de " + i.deX + " para " + i.paraX + "."
: "O prazo da obra não muda (" + i.de + " dias úteis)."))
: "Não consegui medir o efeito no prazo nesta tela — confira o prazo depois de excluir.";
UI.modal("Excluir a tarefa sem preço?",
'<p>' + Util.esc(g) + '</p><p>' + Util.esc(o) + '</p>' +
'<p class="muted">' + Util.esc("As ligações das outras tarefas com esta também saem. Dá para desfazer (↶) enquanto esta janela estiver aberta.") + '</p>',
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Excluir", classe: "danger", onClick: function () {
UI.fecharModal();
n._cronoGravarOps(d, h, null, e, { origem: "extra", rotulo: "tarefa sem preço excluída" });
} }]);
return true;
},
_cronoExtraMover: function (c, d) {
var e = null;
try { e = this._cronoAlvo(); } catch (i) { e = null; }
if (!e || !c) return true;
if (e.travado) { this._cronoTravado(e); return true; }
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
var f = String(d) === "-1" ? -1 : 1;
var g = null;
try { g = Cronograma.estimar(e.orc, null, { eap: true }); } catch (i) { g = null; }
if (typeof GanttUI === "undefined" || !GanttUI.opsDoExtraMover) {
UI.toast("O motor do cronograma (js/ganttui.js) não carregou nesta tela — nada foi movido. Recarregue a página (Ctrl+F5).", "erro");
return true;
}
var h = GanttUI.opsDoExtraMover(c, f, (e.orc.etapas || []).map(function (i) { return i.id; }),
(e.cron && e.cron.extras) || []);
if (!h.ok) { UI.toast(h.msg, "erro"); return true; }
if (!h.ops.length) {
UI.toast(f > 0 ? "Esta tarefa já está na última etapa da lista — não há para onde descer."
: "Esta tarefa já está na primeira etapa da lista — não há para onde subir.", "");
return true;
}
this._cronoGravarOps(e, h.ops, null, g, { origem: "extra", rotulo: "tarefa sem preço movida" });
return true;
},
_cronoGravarAvancoOps: function (c, d, e) {
if (!c || c.tipo !== "plano") {
UI.toast("O avanço é lançado no plano de execução da obra — nada foi gravado.", "erro");
return { ok: false };
}
if (typeof CronoBase === "undefined" || typeof GanttUI === "undefined" || !GanttUI.aplicarAvanco) {
UI.toast("O módulo do avanço não carregou nesta tela — nada foi gravado. Recarregue a página (Ctrl+F5).", "erro");
return { ok: false };
}
var f = String((c.plano && c.plano.obraId) || (c.obra && c.obra.id) || "");
if (!f) { UI.toast("Não consegui identificar a obra deste plano — nada foi gravado.", "erro"); return { ok: false }; }
var g = null;
try { g = CronoBase.avanco(this._cronoListaCrono(f), f); } catch (l) { g = null; }
if (!g) {
g = { id: "avanco_" + f, tipo: "avanco", fmt: 1, obraId: f,
orcamentoId: String((c.plano && c.plano.orcamentoId) || (c.orc && c.orc.id) || ""),
corte: this._cronoCorteDaTela(f), nos: [], por: this._cronoQuem(),
criadoEm: new Date().toISOString(), atualizadoEm: new Date().toISOString() };
}
var h = (typeof Cronograma !== "undefined" && Cronograma._ch) ? Cronograma._ch(new Date()) : new Date().toISOString().slice(0, 10);
var i = String(g.corte || h);
d.forEach(function (l) { if (l && !l.em) l.em = i; });
var j = GanttUI.aplicarAvanco(g, d);
if (j.erros.length) { UI.toast(j.erros[0] + " — nada foi gravado.", "erro"); return { ok: false }; }
if (!j.mudou) { UI.toast("Nada mudou no avanço desta tarefa.", ""); return { ok: true, mudou: false }; }
var k = this._cronoGravarAvanco(c, j.rec, { rotulo: e || "avanço lançado" });
if (!k || !k.ok) {
if (k && k.portaInicio) {
UI.modal("Fixe o início da obra", '<p>' + Util.esc(k.erro || "") + '</p>' +
this._cronoPortaInicioHtml(c, null, "Fixe o início e lance de novo:"),
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
} else if (k && k.erro && k.erro !== "licenca") UI.toast(k.erro + (/nada foi gravado/i.test(k.erro) ? "" : " Nada foi gravado."), "erro");
try { this.render(); } catch (l) {}
return { ok: false };
}
UI.toast((e ? e + " · " : "") + "avanço gravado (corte " + i.slice(8, 10) + "/" + i.slice(5, 7) + "). " +
"As datas do plano para aparelhos de versão anterior entram no próximo salvar dele.", "ok");
try { this.render(); } catch (l) {}
return { ok: true, mudou: true };
},
_cronoCorteDaTela: function (c) {
var d = (this._cronoAvancoTela && this._cronoAvancoTela[c]) || null;
if (d && d.corteEscolhido) return String(d.corteEscolhido);
var e = (typeof Cronograma !== "undefined" && Cronograma._ch) ? Cronograma._ch(new Date()) : new Date().toISOString().slice(0, 10);
if (typeof CronoAvanco === "undefined" || typeof CronoAvanco.cortePadrao !== "function") return e;
var f = this._cronoObraDe ? this._cronoObraDe(c) : null;
var g = [];
try { g = (typeof Store !== "undefined" && Store.listar) ? (Store.listar(Auth.empresaId(), "rdo") || []).filter(function (h) { return h && String(h.obraId) === String(c); }) : []; } catch (h) { g = []; }
try { return String(CronoAvanco.cortePadrao(g, e, f ? f.inicio : null) || e); } catch (h) { return e; }
},
_cronoQuem: function () {
var c = null;
try { c = (typeof Auth !== "undefined" && Auth.usuario) ? Auth.usuario() : null; } catch (d) { c = null; }
return String((c && (c.nome || c.email)) || "");
},
_cronoMenuLinha: function (c, d, e) {
if (e && e.preventDefault) { try { e.preventDefault(); } catch (r) {} }
var f = null;
try { f = this._cronoAlvo(); } catch (r) { f = null; }
if (!f || !c) { UI.toast("Não consegui identificar esta linha — nada foi aberto.", "erro"); return true; }
var g = null;
try { g = Cronograma.estimar(f.orc, null, { eap: true }); } catch (r) { g = null; }
var h = (g && typeof GanttUI !== "undefined") ? GanttUI.acharNo(g, c) : null;
if (!h) { UI.toast("Esta linha não existe mais neste cronograma.", "erro"); return true; }
var i = String((h.numero ? h.numero + " " : "") + (h.nome || ""));
var j = h.tipo === "extra", k = h.tipo === "etapa";
var l = this, m = Util.esc;
var n = !!(f.cron && f.cron.cal && Array.isArray(f.cron.cal.lista) && f.cron.cal.lista.length);
function o(r, s, t, u, v) {
if (v) return '<li class="cx-menu-off" title="' + m(v) + '"><span>' + m(t) + '</span><span class="muted"> — ' + m(v) + '</span></li>';
return '<li><button class="btn sm" data-acao="' + r + '"' + s + ' title="' + m(u) + '">' + m(t) + '</button></li>';
}
var p = ' data-id="' + m(String(c)) + '"';
var q = '<ul class="cx-menu-lista">' +
o("crono-rede-restricao", p, "Restrição de data…",
"Não iniciar antes de, deve iniciar em, deve terminar em, não terminar antes de, ou o mais tarde possível.",
f.travado ? "orçamento aprovado: crie uma revisão" : (h.tipo === "servico" ? "a restrição é da tarefa, não do serviço" : "")) +
o("crono-rede-cal", p, "Calendário da frente…",
"Em que calendário esta linha trabalha (7×7, turnos, sábado). Vazio = a régua da obra.",
f.travado ? "orçamento aprovado: crie uma revisão"
: (h.tipo === "servico" ? "o calendário é da tarefa, não do serviço"
: (n ? "" : "nenhum calendário criado ainda — crie um em Parâmetros › Calendários das frentes"))) +
o("crono-extra-nova", ' data-apos="' + m(String(k ? c : (h.etapaId || ""))) + '"', "Tarefa sem preço abaixo",
"Cria uma tarefa sem preço pendurada nesta etapa (o mesmo que a tecla Ins).",
f.travado ? "orçamento aprovado: crie uma revisão" : "");
if (j) {
q += o("crono-extra-mover", p + ' data-dir="-1"', "Subir na lista", "Reordena as tarefas sem preço (o nº T é a posição).", f.travado ? "orçamento aprovado" : "") +
o("crono-extra-mover", p + ' data-dir="1"', "Descer na lista", "Reordena as tarefas sem preço (o nº T é a posição).", f.travado ? "orçamento aprovado" : "") +
o("crono-extra-excluir", p, "Excluir esta tarefa", "Mede o efeito no prazo e pergunta antes.", f.travado ? "orçamento aprovado" : "");
}
q += '</ul>';
UI.modal(i, q, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
void l;
return true;
},
_acoesCrono_rede: {
"crono-rede-restricao": function (c) { return this._cronoRestricaoAbrir((c.dataset && c.dataset.id) || null); },
"crono-rede-restricao-gravar": function (c) { return this._cronoRestricaoGravar(c.dataset || {}); },
"crono-rede-cal": function (c) { return this._cronoCalLinhaAbrir((c.dataset && c.dataset.id) || null); },
"crono-rede-cal-gravar": function (c) { return this._cronoCalLinhaGravar(c.dataset || {}); }
},
TIPOS_RESTR_2A: [["", "sem restrição"], ["nia", "não iniciar antes de"], ["dia", "deve iniciar em"],
["dta", "deve terminar em"], ["nta", "não terminar antes de"], ["nid", "não iniciar depois de"],
["tae", "terminar até (só avisa)"], ["mtp", "o mais tarde possível"]],
_cronoRestricaoAbrir: function (c) {
var d = null;
try { d = this._cronoAlvo(); } catch (m) { d = null; }
if (!d || !c) return true;
if (d.travado) { this._cronoTravado(d); return true; }
var e = null;
try { e = Cronograma.estimar(d.orc, null, { eap: true }); } catch (m) { e = null; }
var f = (e && typeof GanttUI !== "undefined") ? GanttUI.acharNo(e, c) : null;
if (!f) { UI.toast("Esta linha não existe mais neste cronograma.", "erro"); return true; }
var g = f.restricao || null, h = Util.esc, i = this;
var j = g ? String(g.tipo || "") : "";
var k = (g && g.data) ? String(g.data).slice(0, 10) : "";
var l = '<select id="crono-restr-tipo" class="cell">';
this.TIPOS_RESTR_2A.forEach(function (m) { l += '<option value="' + m[0] + '"' + (m[0] === j ? ' selected' : '') + '>' + h(m[1]) + '</option>'; });
l += '</select>';
UI.modal("Restrição de data — " + String((f.numero ? f.numero + " " : "") + (f.nome || "")),
'<div class="field"><label>O que a data manda</label>' + l + '</div>' +
'<div class="field"><label>Data</label><input id="crono-restr-data" class="cell" type="date" value="' + h(k) + '"></div>' +
'<p class="muted">' + h("“não iniciar antes de”, “deve iniciar em”, “deve terminar em” e “não terminar antes de” EMPURRAM a tarefa. " +
"“não iniciar depois de” e “terminar até” só AVISAM quando o plano não as cumpre — elas não encurtam a tarefa nem empurram as outras. " +
"“o mais tarde possível” usa a folga livre sem mexer em ninguém.") + '</p>',
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Gravar", classe: "primary", onClick: function () {
var m = "", n = "";
try { m = document.getElementById("crono-restr-tipo").value; } catch (o) { m = ""; }
try { n = document.getElementById("crono-restr-data").value; } catch (o) { n = ""; }
i._cronoRestricaoGravar({ id: c, tipo: m, data: n });
} }]);
return true;
},
_cronoRestricaoGravar: function (c) {
var d = null;
try { d = this._cronoAlvo(); } catch (n) { d = null; }
var e = String(c.id || "");
if (!d || !e) { UI.toast("Não consegui identificar esta linha — nada foi gravado.", "erro"); return true; }
if (d.travado) { this._cronoTravado(d); return true; }
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
var f = String(c.tipo || ""), g = String(c.data || "");
if (f && f !== "mtp" && !/^\d{4}-\d{2}-\d{2}$/.test(g)) { UI.toast("Escolha a data da restrição — nada foi gravado.", "erro"); return true; }
var h = null;
try { h = Cronograma.estimar(d.orc, null, { eap: true }); } catch (n) { h = null; }
var i = (h && typeof GanttUI !== "undefined") ? GanttUI.acharNo(h, e) : null;
if (!i) { UI.toast("Esta linha não existe mais neste cronograma — nada foi gravado.", "erro"); return true; }
var j = i.tipo === "subetapa" || i.tipo === "soltos";
var k = { alvo: j ? "folha" : "etapa", id: e, campo: "restricaoData",
para: f ? { tipo: f, data: f === "mtp" ? null : g } : null };
if (j) k.etapaId = i.etapaId;
var l = JSON.parse(JSON.stringify(d.cron));
var m = GanttUI.aplicarOps(l, [k], { orc: d.orc, inicioFixo: !!this._cronoInicioEfetivo(d) });
if (m.portaInicio) {
UI.modal("Fixe o início da obra", '<p>' + Util.esc(m.erros[0] || "Esta restrição exige o início fixo da obra.") + '</p>' +
this._cronoPortaInicioHtml(d, null, "Fixe o início e grave de novo:"),
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
return true;
}
if (m.erros.length) { UI.toast(m.erros[0] + " — nada foi gravado.", "erro"); return true; }
UI.fecharModal();
this._cronoGravarOps(d, [k], i, h, { origem: "restricao", rotulo: "restrição de data" });
return true;
},
_cronoCalLinhaAbrir: function (c) {
var d = null;
try { d = this._cronoAlvo(); } catch (j) { d = null; }
if (!d || !c) return true;
if (d.travado) { this._cronoTravado(d); return true; }
var e = (d.cron && d.cron.cal && Array.isArray(d.cron.cal.lista)) ? d.cron.cal.lista : [];
if (!e.length) { UI.toast("Nenhum calendário criado ainda — crie um em Parâmetros › Calendários das frentes.", ""); return true; }
var f = (d.cron.cal.de && typeof d.cron.cal.de === "object") ? d.cron.cal.de[c] : null;
var g = Util.esc, h = this;
var i = '<select id="crono-cal-linha" class="cell"><option value=""' + (f ? '' : ' selected') + '>régua da obra</option>';
e.forEach(function (j) { if (j && j.id) i += '<option value="' + g(String(j.id)) + '"' + (String(j.id) === String(f) ? ' selected' : '') + '>' + g(String(j.nome || j.id)) + '</option>'; });
i += '</select>';
UI.modal("Calendário da frente",
'<div class="field"><label>Esta linha trabalha em</label>' + i + '</div>' +
'<p class="muted">' + g("O prazo continua contado na régua da obra: o calendário muda em que DIAS a frente trabalha, e o app guarda a data resultante para que aparelhos de versão anterior desenhem a mesma coisa.") + '</p>',
[{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Gravar", classe: "primary", onClick: function () {
var j = "";
try { j = document.getElementById("crono-cal-linha").value; } catch (k) { j = ""; }
h._cronoCalLinhaGravar({ id: c, cal: j });
} }]);
return true;
},
_cronoCalLinhaGravar: function (c) {
var d = null;
try { d = this._cronoAlvo(); } catch (i) { d = null; }
var e = String(c.id || "");
if (!d || !e) { UI.toast("Não consegui identificar esta linha — nada foi gravado.", "erro"); return true; }
if (d.travado) { this._cronoTravado(d); return true; }
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
var f = null;
try { f = Cronograma.estimar(d.orc, null, { eap: true }); } catch (i) { f = null; }
var g = (f && typeof GanttUI !== "undefined") ? GanttUI.acharNo(f, e) : null;
if (!g) { UI.toast("Esta linha não existe mais neste cronograma — nada foi gravado.", "erro"); return true; }
var h = GanttUI.opsDoCalendario(f, g, String(c.cal || ""), {
travado: d.travado, cron: d.cron, orc: d.orc, inicioFixo: !!this._cronoInicioEfetivo(d)
});
if (!h.ok) {
if (h.porta === "inicio") {
UI.modal("Fixe o início da obra", '<p>' + Util.esc(h.msg) + '</p>' + this._cronoPortaInicioHtml(d, null, "Fixe o início e grave de novo:"),
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
} else UI.toast(h.msg, "erro");
return true;
}
UI.fecharModal();
if (!h.ops.length) { UI.toast("Esta linha já estava nesse calendário — nada mudou.", ""); return true; }
this._cronoGravarOps(d, h.ops, g, f, { origem: "calendario", rotulo: h.msg });
return true;
},
_regPaineis: 1,
_cronoIniciarPlanoTeto: function (c, d, e, f, g) {
var h = this, i = CronoBase, j = Cronograma.TETO_PLANO;
var k = { tipo: "plano", obraId: c, chave: "plano:" + c, obra: f.obra, orc: e, cron: e.cronograma, plano: null };
var l = {};
try { l = Cronograma._porFuncao(e.cronograma || {}) || {}; } catch (v) { l = {}; }
var m = [], n = null, o = null;
try { n = i.medirIniciar(e, f.obra, { regua: "nova", iaResumo: { texto: 1 } }); } catch (v) { n = null; }
if (n && !n.erro && n.cabe) {
m.push({ id: "marca-ia", bytes: n.bytes, libera: g.bytes - n.bytes, aplica: ["marca-ia"], ia: { texto: 1 } });
} else {
try { o = i.medirIniciar(e, f.obra, { regua: "nova", iaResumo: { texto: 1, origem: 1 } }); } catch (v) { o = null; }
if (o && !o.erro && o.cabe) {
m.push({ id: "sem-origem-ia", bytes: o.bytes, libera: g.bytes - o.bytes, aplica: ["marca-ia", "sem-origem-ia"], ia: { texto: 1, origem: 1 } });
}
}
var p = { alvo: "plano", regua: "plano", bytes: g.bytes, teto: j, excede: true, portas: [], porFuncao: l };
var q = this._cronoTetoRecado(k, p, { semModal: true });
var r = '<p>' + Util.esc(q) + '</p><p>' + Util.esc("Nada foi criado.") + '</p>';
var s = [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }];
if (m.length) {
var t = m[0], u = this._cronoTetoPortaTexto(k, p, { id: t.id, aplica: t.aplica, marcados: 0, soNoPlano: 0, ligacoes: 0 });
r += '<div class="card" style="margin:8px 0;padding:10px"><b>' + Util.esc(u.rotulo) + '</b>' +
'<p class="muted" style="margin:6px 0 0">' + Util.esc(u.texto + " Libera " + this._cronoKB(t.libera) + " KB (o plano nasce com " + this._cronoKB(t.bytes) + " KB).") + '</p></div>';
s.push({ texto: u.rotulo, classe: "primary", onClick: function () {
UI.fecharModal();
h._cronoIniciarPlanoAplicar(c, d, { iaResumo: t.ia });
} });
} else {
r += '<p>' + Util.esc("Nenhuma mudança de forma resolve sozinha: escolha o que desfazer do que foi criado neste cronograma.") + '</p>';
}
r += '<p><button class="btn ghost sm" data-acao="crono-teto-ver" data-alvo="plano" data-obra="' + Util.esc(c) +
'" data-orc="' + Util.esc(String(e.id)) + '">Ver o que ocupa espaço</button></p>';
UI.modal("Limite de espaço do plano de execução", r, s);
return false;
},
_cronoNumeroB: function (c, d) {
if (typeof MedAvanco !== "undefined" && MedAvanco && typeof MedAvanco.mapasB === "function") {
try { return MedAvanco.mapasB(c, d).numeroB; } catch (i) { }
}
var e = {}, f, g, h = Util.arr(c);
for (f = 0; f < h.length; f++) {
g = h[f];
if (g && g.id != null && String(g.obraId || "") === String(d) && g.numero) e[String(g.id)] = String(g.numero);
}
return e;
},
_cronoAvancoTela: null,
_cronoAvancoAbrir: function (c) {
c = c || {};
var d = this, e = String(c.obra || "");
if (!e) { var f = null; try { f = this._cronoAlvo(); } catch (m) { f = null; } e = String((f && f.plano && f.plano.obraId) || ""); }
if (!e) { UI.toast("Não consegui identificar a obra deste plano — nada foi aberto.", "erro"); return true; }
if (typeof CronoBase === "undefined" || typeof CronoAvanco === "undefined") { UI.toast("O módulo do avanço não carregou (cronoavanco.js) — recarregue o app.", "erro"); return true; }
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
var g = this._cronoSemPermissao(e);
if (g) { UI.toast(g + " O avanço não foi aberto.", "erro"); return true; }
var h = this._cronoObraCtx(e);
if (h.erro) { UI.toast(h.erro, "erro"); return true; }
if (h.lista === null) { UI.toast(this._cronoSemLista(h, "lançar avanço na obra " + String(h.obra.nome || ""), "Não consegui ler o planejamento das obras deste aparelho — nada foi aberto. Recarregue o app."), "erro"); return true; }
if (!h.plano) { this._cronoAvancoSemPlano(h, e); return true; }
var i = CronoBase.avanco(h.lista, e);
if (!this._cronoAvancoTela || typeof this._cronoAvancoTela !== "object") this._cronoAvancoTela = {};
this._cronoAvancoTela[e] = { baseEm: i ? i.atualizadoEm : null, abertaEm: Util.agoraISO() };
var j = this._cronoAvancoEstado(h, i, c.corte != null ? String(c.corte) : null);
this._cronoAvancoSt = j;
var k = [{ texto: "Voltar sem gravar", classe: "ghost", onClick: function () { UI.fecharModal(); } }];
if (!j.semInicio) k.push({ texto: "Gravar e reprogramar", classe: "primary", onClick: function () { d._cronoAvancoGravar(e); } });
if (i) k.unshift({ texto: "Limpar o avanço", classe: "ghost", onClick: function () { d._cronoAvancoLimpar(e); } });
UI.modal((i ? "Atualizar avanço" : "Lançar avanço") + " — obra " + String(h.obra.nome || ""), CronoExecUI.avancoModalHtml(j), k);
var l = UI.el && UI.el("av-corte");
if (l) l.addEventListener("change", function () { d._cronoAvancoCorte(e, String(this.value || "")); });
return true;
},
_cronoAvancoSemPlano: function (c, d) {
var e = this, f = String((c.obra && c.obra.nome) || "esta obra");
var g = c.orc || null;
function h(l, m, n) {
UI.modal(l, '<p style="font-size:13px">' + m + "</p>",
(n || []).concat([{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]));
}
if (!g) {
h("A obra " + Util.esc(f) + " ainda não tem plano de execução",
"O avanço é lançado no plano de execução, e o plano nasce do orçamento da obra — mas esta obra " +
"<b>não está ligada a nenhum orçamento</b>. Ligue-a a um no cadastro da obra e volte aqui.",
[{ texto: "Abrir o cadastro da obra", classe: "primary", onClick: function () {
UI.fecharModal();
try {
if (typeof Gestao !== "undefined" && Gestao.abrir) { Gestao.abrir("obras", d); return; }
} catch (l) {}
UI.toast("Abra Canteiro › Obras e edite o cadastro da obra " + f + " para ligar um orçamento.", "");
} }]);
return;
}
var i = "";
try { i = (typeof Aprovacao !== "undefined" && Aprovacao.estadoDe) ? String(Aprovacao.estadoDe(g) || "") : ""; } catch (l) { i = ""; }
var j = String(g.id);
var k = { texto: "Abrir o orçamento desta obra", classe: "primary", onClick: function () {
UI.fecharModal(); e.cronoAbrirOrcamento(j);
} };
if (i !== "aprovado") {
h("A obra " + Util.esc(f) + " ainda não tem plano de execução",
"O plano de execução nasce do orçamento <b>aprovado</b>, e o orçamento " + Util.esc(g.numero || j) +
" está <b>" + Util.esc(i || "sem estado de aprovação") + "</b>. Aprove o orçamento desta obra e, " +
"na aba Cronograma dele, use [Iniciar plano de execução da obra] — depois disso o avanço é lançado aqui. " +
"Nada foi aberto.", [k]);
return;
}
h("A obra " + Util.esc(f) + " ainda não tem plano de execução",
"O orçamento " + Util.esc(g.numero || j) + " está aprovado, então o plano pode começar agora: " +
"na aba <b>Cronograma</b> dele, a faixa de cima traz [Iniciar plano de execução da obra]. " +
"O botão copia este cronograma para a obra, e a proposta aprovada fica intacta. Nada foi aberto.",
[{ texto: "Abrir o cronograma no orçamento", classe: "primary", onClick: function () {
UI.fecharModal(); e.cronoAbrirOrcamento(j);
} }]);
},
_cronoAvancoEstado: function (c, d, e) {
var f = this, g = String(c.obra.id), h = CronoAvanco;
var i = Cronograma._ch(new Date());
var j = { corte: null, hoje: i, proximoUtil: null, ultimoDiario: null, anterior: null, fontes: [], antesDepois: null, semBase: false, semInicio: null, erro: null };
if (!c.obra.inicio) {
var k = null;
if (d) Util.arr(d.nos).forEach(function (p) { if (p && p.i && (k == null || p.i < k)) k = p.i; });
j.semInicio = this._cronoPortaInicioHtml({ tipo: "plano", obra: c.obra }, k, "Para lançar avanço, fixe o início da obra:");
return j;
}
var l = [];
try { l = (Store.listar(c.eid, "rdo") || []).filter(function (p) { return p && String(p.obraId) === g; }); } catch (p) { l = []; }
var m = l.filter(function (p) { return (typeof RDO !== "undefined" && RDO.podeIrAoPortal) ? RDO.podeIrAoPortal(p) : false; });
m.forEach(function (p) { var q = String(p.data || "").slice(0, 10); if (q && (!j.ultimoDiario || q > j.ultimoDiario)) j.ultimoDiario = q; });
j.corte = (e && /^\d{4}-\d{2}-\d{2}$/.test(e)) ? e : h.cortePadrao(m, i, c.obra.inicio);
if (j.corte > i) { j.erro = "O avanço descreve o que já aconteceu — a data de corte não pode ser depois de hoje (" + this._cronoBrD(i) + ")."; j.corte = i; }
if (d) j.anterior = { corte: d.corte || null, nos: Util.arr(d.nos).length };
j.semBase = !c.ativa;
var n = this._cronoAvancoSugDiario(c, d, j.corte);
if (n.length) j.fontes.push({ fonte: "diario", linhas: n });
if (typeof this._cronoAvancoSugMedicao === "function") {
var o = this._cronoAvancoSugMedicao(c, j.corte);
if (o && o.length) j.fontes.push({ fonte: "medicao", linhas: o });
}
return j;
},
_cronoAvancoSugDiario: function (c, d, e) {
var f = [];
if (typeof CronoPlan === "undefined" || typeof CronoAvanco === "undefined") return f;
var g = null;
try { g = this._cronoPainelDados(c.obra, c.orc, {}); } catch (o) { g = null; }
var h = g && g.painel;
if (!h || !Util.arr(h.nos).length) return f;
var i = !!(c.plano && c.plano.cronograma && c.plano.cronograma.exec && c.plano.cronograma.exec.rede === true);
var j = {}, k = {};
Util.arr(h.nos).forEach(function (o) {
if (!o || o.realPct == null) return;
var p = i ? (o.folha === true) : (o.tipo === "etapa");
if (!p) return;
j[o.id] = { p: o.realPct, i: (o.real && o.real.ini) || null, f: (o.real && o.real.fim) || null };
k[o.id] = { numero: o.numero, nome: o.nome };
});
var l = this._cronoNumeroB((function () { try { return Store.listar(c.eid, "medicoes") || []; } catch (o) { return []; } })(), c.obra.id);
var m = CronoAvanco.sugestoesDoDiario(j, d, { corte: e, numeroB: l });
var n = CronoAvanco.ler(d, { corte: e });
m.forEach(function (o) {
var p = n.porId[o.id] || null;
if (!p && !(o.p > 0) && !o.i && !o.f) return;
if (p && p.p === o.p && (p.i || null) === (o.i || null) && (p.f || null) === (o.f || null)) return;
f.push({ id: o.id, numero: (k[o.id] || {}).numero || "", nome: (k[o.id] || {}).nome || o.id,
atual: p ? String(p.p).replace(".", ",") + "%" + (p.i ? " · início " + this._cronoBrD(p.i) : "") : null,
novo: (o.p == null ? "—" : String(o.p).replace(".", ",") + "%") + (o.i ? " · início " + this._cronoBrD(o.i) : ""),
marcada: !!o.marcada, rotulo: o.rotulo || null,
cru: { p: o.p == null ? null : o.p, i: o.i || null, f: o.f || null } });
}, this);
f.sort(function (o, p) {
var q = String(o.numero || "").split("."), r = String(p.numero || "").split("."), s, t, u;
for (s = 0; s < Math.max(q.length, r.length); s++) {
t = parseInt(q[s] || 0, 10) || 0; u = parseInt(r[s] || 0, 10) || 0;
if (t !== u) return t - u;
}
return o.id < p.id ? -1 : (o.id > p.id ? 1 : 0);
});
return f;
},
_cronoAvancoCorte: function (c, d) {
if (!/^\d{4}-\d{2}-\d{2}$/.test(String(d || ""))) return true;
var e = (this._cronoAvancoTela && this._cronoAvancoTela[c]) || null;
this._cronoAvancoAbrir({ obra: c, corte: d });
if (e && this._cronoAvancoTela) this._cronoAvancoTela[c] = e;
return true;
},
_cronoAvancoGravar: function (c) {
var d = this, e = this._cronoAvancoSt;
if (!e || e.semInicio) return true;
var f = this._cronoObraCtx(c);
if (f.erro) { UI.toast(f.erro, "erro"); return true; }
if (f.lista === null) { UI.toast(this._cronoSemLista(f, "lançar avanço", "Não consegui ler o planejamento das obras deste aparelho — nada foi gravado."), "erro"); return true; }
var g = CronoBase.avanco(f.lista, c);
var h = {}, i;
if (g) for (i in g) if (Object.prototype.hasOwnProperty.call(g, i)) h[i] = g[i];
h.id = CronoBase.idAvanco(c); h.tipo = "avanco"; h.obraId = c;
if (f.plano && f.plano.orcamentoId) h.orcamentoId = f.plano.orcamentoId;
h.corte = e.corte;
h.nos = g ? JSON.parse(JSON.stringify(Util.arr(g.nos))) : [];
var j = {};
h.nos.forEach(function (o, p) { if (o && o.id) j[o.id] = p; });
var k = 0;
Util.arr(e.fontes).forEach(function (o) {
Util.arr(o.linhas).forEach(function (p) {
var q = document.querySelector('[data-av-sug="' + String(p.id).replace(/"/g, "") + '"][data-av-fonte="' + String(o.fonte) + '"]');
if (!q || !q.checked) return;
var r = Object.prototype.hasOwnProperty.call(j, p.id) ? j[p.id] : -1;
var s = String(o.fonte) === "medicao" && !d._medccOrigemLigada();
if (s && r > -1) return;
k++;
var t = r > -1 ? h.nos[r] : { id: p.id };
var u = p.cru || {};
if (u.p != null) t.p = u.p;
if (u.i) t.i = u.i;
t.f = u.f || null;
t.em = e.corte;
if (s) { delete t.o; delete t.b; }
else {
t.o = o.fonte;
if (u.b) t.b = String(u.b);
else if (String(o.fonte) === "medicao") delete t.o;
}
if (r < 0) { h.nos.push(t); j[p.id] = h.nos.length - 1; }
});
});
if (!k && !Util.arr(h.nos).length) { UI.toast("Nenhuma tarefa marcada e nenhum avanço anterior — nada foi gravado.", "info"); return true; }
var l = null;
try { l = this._cronoAlvo(); } catch (o) { l = null; }
if (!l || l.tipo !== "plano" || String((l.plano && l.plano.obraId) || "") !== c) {
l = { tipo: "plano", obraId: c, chave: "plano:" + c, obra: f.obra, plano: f.plano, orc: f.orc };
}
var m = this._cronoGravarAvanco(l, h, { agora: Util.agoraISO(), por: this._cronoPor() });
if (!m.ok) {
if (m.recarregar) {
UI.modal("O avanço mudou em outra janela", '<p>' + Util.esc(m.erro) + '</p>',
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Recarregar o avanço", classe: "primary", onClick: function () { UI.fecharModal(); d._cronoAvancoAbrir({ obra: c }); } }]);
return true;
}
if (m.portaInicio) {
UI.modal("Fixe o início da obra", '<p>' + Util.esc(m.erro) + '</p>' + this._cronoPortaInicioHtml({ tipo: "plano", obra: f.obra }, null, "Fixe o início e lance de novo:"),
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
return true;
}
if (m.codigo === "teto-avanco") {
UI.modal("O avanço desta obra chegou ao limite",
'<p>' + Util.esc(m.erro) + '</p>',
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Resumir o avanço das concluídas", classe: "primary",
onClick: function () { UI.fecharModal(); d._cronoAvancoResumir(c); } }]);
return true;
}
if (m.erro !== "licenca") UI.toast(m.erro, "erro");
return true;
}
UI.fecharModal();
var n = [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); d._cronoRepintar(); } }];
if (m.portaFrota) n.push({ texto: "Atualizar as datas para aparelhos de versão anterior", classe: "primary",
onClick: function () { UI.fecharModal(); d._cronoAvancoFrota(c); } });
UI.modal("Avanço gravado", '<p>' + Util.esc("Avanço da obra " + String(f.obra.nome || "") + " gravado até " + this._cronoBrD(e.corte) + " (" + Util.arr(h.nos).length + " tarefa(s)). O plano NÃO foi regravado: a proposta aprovada e as edições do plano feitas em outro aparelho ficam como estão.") + '</p>' +
'<p class="muted">' + Util.esc("Até você atualizar as datas, aparelhos com a versão anterior mostram as datas do último salvar deste plano.") + '</p>', n);
this._cronoRepintar();
return true;
},
_cronoAvancoFrota: function (c) {
var d = this;
UI.modal("Atualizar as datas para aparelhos de versão anterior",
'<p>' + Util.esc("Isto grava o plano de execução INTEIRO desta obra, com as datas já reprogramadas pelo avanço. Uma edição do plano feita em outro aparelho que ainda não chegou aqui se perde.") + '</p>',
[{ texto: "Voltar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Atualizar as datas", classe: "primary", onClick: function () {
UI.fecharModal();
var e = d._cronoAtualizarDatasFrota(c, { agora: Util.agoraISO(), por: d._cronoPor() });
if (!e.ok) { if (e.erro !== "teto") UI.toast(e.erro, "erro"); return; }
UI.toast("Datas atualizadas: aparelhos com a versão anterior passam a ver as datas reprogramadas pelo avanço." + (e.msg ? " " + e.msg : ""), "ok");
d._cronoRepintar();
} }]);
return true;
},
_cronoAvancoLimpar: function (c) {
var d = this, e = this._cronoObraCtx(c);
if (e.erro) { UI.toast(e.erro, "erro"); return true; }
if (e.lista === null) { UI.toast(this._cronoSemLista(e, "limpar o avanço", "Não consegui ler o planejamento das obras deste aparelho — nada foi apagado."), "erro"); return true; }
var f = CronoBase.avanco(e.lista, c);
if (!f) { UI.toast("Esta obra não tem avanço lançado — nada a apagar.", "info"); return true; }
var g = null, h = null;
try {
var i = CronoBase.orcDaObra(e.orc, e.lista, c), j = Cronograma.estimar(i);
var k = Cronograma.semAvanco ? Cronograma.semAvanco(i) : null;
g = j && j.dataFim ? Cronograma._ch(j.dataFim) : null;
h = k && k.dataFim ? Cronograma._ch(k.dataFim) : null;
} catch (l) { g = h = null; }
UI.modal("Limpar o avanço lançado",
CronoExecUI.avancoLimparHtml({ nos: Util.arr(f.nos).length, corte: f.corte, de: g, para: h }),
[{ texto: "Voltar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Apagar o avanço", classe: "primary", onClick: function () {
UI.fecharModal();
if (d._trialBloqueado()) { d._avisoTrial(); return; }
var l = d._cronoSemPermissao(c);
if (l) { UI.toast(l + " Nada foi apagado.", "erro"); return; }
var m = d._cronoObraCtx(c);
if (m.erro || m.lista === null) { UI.toast(m.erro || "Não consegui ler o planejamento — nada foi apagado.", "erro"); return; }
var n = CronoBase.limparAvanco(m.lista, c);
if (!d._cronoGravarLista(c, n)) { UI.toast("O avanço NÃO foi apagado — o armazenamento deste aparelho recusou.", "erro"); return; }
if (d._cronoAvancoTela) delete d._cronoAvancoTela[c];
UI.toast("Avanço apagado. Os diários e as medições não mudam.", "ok");
d._cronoAvancoAoPortal(c);
d._cronoRepintar();
} }]);
return true;
},
_cronoAvancoResumir: function (c) {
var d = this, e = this._cronoObraCtx(c);
if (e.erro || e.lista === null) { UI.toast(e.erro || "Não consegui ler o planejamento — nada foi gravado.", "erro"); return true; }
var f = CronoBase.avanco(e.lista, c);
if (!f) { UI.toast("Esta obra não tem avanço lançado — nada a resumir.", "info"); return true; }
var g = null, h = {};
try {
g = CronoBase.orcDaObra(e.orc, e.lista, c);
var i = Cronograma.estimar(g, null, { eap: true });
Util.arr(i.atividades).forEach(function (n) {
if (n.tipo === "subetapa" || n.tipo === "soltos") (h[n.etapaId] = h[n.etapaId] || []).push(n.id);
});
} catch (n) { h = {}; }
var j = this._medccMapasB(c), k = j.numeroB;
var l = CronoAvanco.resumirConcluidas(f, { etapas: Object.keys(h), folhasDe: function (n) { return h[n] || []; },
ordemB: j.ordemB, numeroB: k });
if (!l.rec || !l.trocadas.length) { UI.toast("Nenhuma etapa 100% concluída com detalhe por subetapa — não há o que resumir.", "info"); return true; }
var m = l.recados.map(function (n) { return n.msg; }).filter(function (n) { return !!n; });
UI.modal("Resumir o avanço das etapas concluídas",
'<p>' + Util.esc(l.trocadas.length + " etapa(s) concluída(s) passam a guardar uma linha só. As datas por subetapa delas passam a ser as planejadas dentro da janela real — o realizado não é apagado.") + '</p>' +
(m.length ? '<ul class="cx-lista"><li>' + m.map(function (n) { return Util.esc(n); }).join('</li><li>') + '</li></ul>' : ''),
[{ texto: "Voltar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Resumir", classe: "primary", onClick: function () {
UI.fecharModal();
var n = { tipo: "plano", obraId: c, chave: "plano:" + c, obra: e.obra, plano: e.plano, orc: e.orc };
if (!d._cronoAvancoTela || typeof d._cronoAvancoTela !== "object") d._cronoAvancoTela = {};
d._cronoAvancoTela[c] = { baseEm: f.atualizadoEm, abertaEm: Util.agoraISO() };
var o = d._cronoGravarAvanco(n, l.rec, { agora: Util.agoraISO(), por: d._cronoPor() });
if (!o.ok) { if (o.erro !== "licenca") UI.toast(o.erro, "erro"); return; }
UI.toast("Avanço resumido em " + l.trocadas.length + " etapa(s). O realizado continua: o que saiu foi o detalhe por subetapa.", "ok");
d._cronoRepintar();
} }]);
return true;
},
_acoesCrono_avanco: {
"crono-avanco-abrir": function (c) { return this._cronoAvancoAbrir(c.dataset || {}); },
"crono-avanco-frota": function (c) { return this._cronoAvancoFrota(String((c.dataset && c.dataset.obra) || "")); },
"crono-avanco-limpar": function (c) { return this._cronoAvancoLimpar(String((c.dataset && c.dataset.obra) || "")); },
"crono-avanco-resumir": function (c) { return this._cronoAvancoResumir(String((c.dataset && c.dataset.obra) || "")); },
"crono-avanco-med-puxar": function (c) { return this._medccPuxar(String((c.dataset && c.dataset.obra) || "")); },
"crono-avanco-med-rever": function (c) { return this._medccRever(String((c.dataset && c.dataset.obra) || "")); },
"crono-avanco-med-manter": function (c) { return this._medccDecidirNo(String((c.dataset && c.dataset.obra) || ""), String((c.dataset && c.dataset.no) || ""), "manter"); },
"crono-avanco-med-tirar": function (c) { return this._medccDecidirNo(String((c.dataset && c.dataset.obra) || ""), String((c.dataset && c.dataset.no) || ""), "tirar"); },
"crono-avanco-med-tirar-lapide": function (c) { return this._medccDecidirNo(String((c.dataset && c.dataset.obra) || ""), String((c.dataset && c.dataset.no) || ""), "lapide"); },
"crono-avanco-med-usar-diario": function (c) { return this._medccDecidirNo(String((c.dataset && c.dataset.obra) || ""), String((c.dataset && c.dataset.no) || ""), "diario"); },
"crono-avanco-med-manter-medicao": function (c) { return this._medccDecidirNo(String((c.dataset && c.dataset.obra) || ""), String((c.dataset && c.dataset.no) || ""), "medicao"); }
},
_cronoCalAlvo: function () {
var c = null;
try { c = this._cronoAlvo(); } catch (d) { c = null; }
if (!c) { UI.toast("Não consegui identificar o cronograma — nada foi gravado.", "erro"); return null; }
return c;
},
_cronoCalAbrir: function (c) {
c = c || {};
var d = this, e = this._cronoCalAlvo();
if (!e) return true;
if (typeof CronoCal === "undefined") { UI.toast("O módulo dos calendários não carregou (cronocal.js) — recarregue o app.", "erro"); return true; }
var f = e.cron || {}, g = (f.cal && typeof f.cal === "object" && !Array.isArray(f.cal)) ? f.cal : null;
var h = [];
try {
var i = Cronograma.estimar(e.orc, null, { eap: true });
Util.arr(i.atividades).forEach(function (k) {
if (k.tipo === "etapa" || k.tipo === "subetapa" || k.tipo === "soltos") h.push({ id: k.id, numero: k.numero, nome: k.nome });
});
} catch (k) { h = []; }
var j = { lista: g ? Util.arr(g.lista) : [], de: (g && g.de) || {}, nos: h,
editando: c.cal ? String(c.cal) : null, novo: this._cronoCalNovo || null,
travado: e.travado ? "Este orçamento está aprovado: o cronograma dele não muda. Para planejar a obra, use o plano de execução dela." : null };
UI.modal("Calendários das frentes", CronoExecUI.calModalHtml(j),
[{ texto: "Fechar", classe: "ghost", onClick: function () { d._cronoCalNovo = null; UI.fecharModal(); } }]);
return true;
},
_cronoCalNovo: null,
_cronoCalNovoModelo: function (c) {
var d = null, e = String((c && c.modelo) || "");
CronoExecUI.CAL_MODELOS.forEach(function (f) { if (f.id === e) d = f; });
if (!d) { UI.toast("Modelo de calendário desconhecido — nada foi criado.", "erro"); return true; }
this._cronoCalNovo = { id: "cal_" + String(Date.now()).slice(-9), nome: d.nome, h: d.h.slice(), turnos: d.turnos, fer: d.fer, exc: [] };
return this._cronoCalAbrir({ cal: this._cronoCalNovo.id });
},
_cronoCalSalvar: function (c) {
var d = this._cronoCalAlvo();
if (!d) return true;
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
if (d.travado) { this._cronoTravado(d, { oQue: "cal" }); return true; }
if (d.tipo === "plano") { var e = this._cronoSemPermissao(d.plano && d.plano.obraId); if (e) { UI.toast(e + " Nada foi gravado.", "erro"); return true; } }
function f(q) { var r = UI.el && UI.el(q); return r ? String(r.value == null ? "" : r.value) : ""; }
var g = String((c && c.cal) || ""), h = [], i;
for (i = 0; i < 7; i++) h.push(Number(String(f("cal-h" + i)).replace(",", ".")));
var j = { id: g, nome: f("cal-nome"), h: h, turnos: Number(f("cal-turnos")) || 1, fer: f("cal-fer") === "trabalha" ? "trabalha" : "obra" };
var k = null;
Util.arr(d.cron && d.cron.cal && d.cron.cal.lista).forEach(function (q) { if (q && String(q.id) === g) k = q; });
if (k && Util.arr(k.exc).length) j.exc = k.exc;
var l = CronoCal.validar(j);
if (!l.ok) { UI.toast(l.erros.map(function (q) { return q.msg; }).join(" ") + " Nada foi gravado.", "erro"); return true; }
var m = JSON.stringify(d.cron);
var n = d.cron;
if (!n.cal || typeof n.cal !== "object" || Array.isArray(n.cal)) n.cal = { v: 1, lista: [], de: {} };
if (!Array.isArray(n.cal.lista)) n.cal.lista = [];
var o = -1;
n.cal.lista.forEach(function (q, r) { if (q && String(q.id) === g) o = r; });
var p = CronoCal.itemDisco(l.valor);
if (o > -1) n.cal.lista[o] = p; else n.cal.lista.push(p);
if (!d.salvar({ rotulo: "calendário da frente" })) { this._iaRestaurar(d.cron, m); return true; }
this._cronoCalNovo = null;
UI.fecharModal();
UI.toast("Calendário “" + String(l.valor.nome) + "” gravado. Atribua as frentes por [Aplicar a], aqui mesmo, " +
"ou pela coluna Calendário do Gantt (se as colunas estiverem escondidas, ligue-as no botão do canto esquerdo do Gantt).", "ok");
this.render();
return true;
},
_cronoCalExcluir: function (c) {
var d = this._cronoCalAlvo();
if (!d) return true;
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
if (d.travado) { this._cronoTravado(d, { oQue: "cal" }); return true; }
var e = String((c && c.cal) || ""), f = d.cron || {}, g = f.cal || {};
var h = [], i = (g.de && typeof g.de === "object") ? g.de : {}, j;
for (j in i) if (Object.prototype.hasOwnProperty.call(i, j) && String(i[j]) === e) h.push(j);
if (h.length) {
UI.toast("Não dá para excluir este calendário: " + h.length + " frente(s) o usam. Mude o calendário delas antes (coluna Calendário do Gantt, ou [Aplicar a] no modal). Nada foi gravado.", "erro", 10000);
return true;
}
var k = JSON.stringify(d.cron);
g.lista = Util.arr(g.lista).filter(function (l) { return !(l && String(l.id) === e); });
if (!d.salvar({ rotulo: "calendário excluído" })) { this._iaRestaurar(d.cron, k); return true; }
UI.fecharModal();
UI.toast("Calendário excluído.", "ok");
this.render();
return true;
},
_cronoCalLote: function () {
var c = this, d = this._cronoCalAlvo();
if (!d) return true;
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
if (d.travado) { this._cronoTravado(d, { oQue: "cal" }); return true; }
var e = UI.el && UI.el("cal-lote-nos"), f = UI.el && UI.el("cal-lote-cal");
var g = [], h;
if (e && e.options) for (h = 0; h < e.options.length; h++) if (e.options[h].selected) g.push(String(e.options[h].value));
if (!g.length) { UI.toast("Escolha pelo menos uma frente. Nada foi gravado.", "erro"); return true; }
var i = f ? String(f.value || "") : "";
var j = null, k = null;
try { j = Cronograma.estimar(d.orc); } catch (q) { j = null; }
var l = this._cronoCalLotePor(JSON.parse(JSON.stringify(d.cron)), g, i, d);
if (!l.ok) {
var m = l.erro.charAt(0).toUpperCase() + l.erro.slice(1) + ". Nada foi gravado.";
if (l.portaInicio) {
UI.modal("Fixe o início da obra", '<p>' + Util.esc(m) + '</p>' +
this._cronoPortaInicioHtml(d, null, "Fixe o início e aplique de novo:"),
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
return true;
}
UI.toast(m, "erro", 12000);
return true;
}
try {
var n = {}, o;
for (o in d.orc) if (Object.prototype.hasOwnProperty.call(d.orc, o)) n[o] = d.orc[o];
n.cronograma = l.cron;
k = Cronograma.estimar(n);
} catch (q) { k = null; }
var p = (j && k && j.totalDias != null && k.totalDias != null)
? g.length + " frente(s) passam para " + (i ? "o calendário escolhido" : "o calendário da obra") + ": prazo da obra " + j.totalDias + " → " + k.totalDias +
" dias úteis" + (j.dataFim && k.dataFim ? ", término " + this._cronoBrD(Cronograma._ch(j.dataFim)) + " → " + this._cronoBrD(Cronograma._ch(k.dataFim)) : "") + "."
: g.length + " frente(s) passam para " + (i ? "o calendário escolhido" : "o calendário da obra") + ".";
UI.modal("Aplicar o calendário", '<p>' + Util.esc(p) + '</p>',
[{ texto: "Voltar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Aplicar", classe: "primary", onClick: function () {
var q = JSON.stringify(d.cron);
var r = c._cronoCalLotePor(d.cron, g, i, d);
if (!r.ok) { c._iaRestaurar(d.cron, q); UI.fecharModal(); UI.toast(r.erro.charAt(0).toUpperCase() + r.erro.slice(1) + ". Nada foi gravado.", "erro", 12000); return; }
if (!d.salvar({ rotulo: "calendário das frentes" })) { c._iaRestaurar(d.cron, q); UI.fecharModal(); return; }
UI.fecharModal();
UI.toast(p, "ok");
c.render();
} }]);
return true;
},
_cronoCalLotePor: function (c, d, e, f) {
if (!c || typeof c !== "object") return { ok: false, cron: c, erro: "não consegui ler este cronograma" };
if (typeof GanttUI === "undefined" || typeof GanttUI.aplicarOps !== "function") return { ok: false, cron: c, erro: "o motor do cronograma não carregou nesta tela" };
var g = (c.cal && typeof c.cal === "object" && !Array.isArray(c.cal) && c.cal.de && typeof c.cal.de === "object" && !Array.isArray(c.cal.de)) ? c.cal.de : {};
var h = Util.arr(d).map(function (j) {
return { alvo: "calendario", id: String(j), campo: "de",
de: Object.prototype.hasOwnProperty.call(g, j) ? String(g[j]) : null, para: e ? String(e) : null };
});
var i = GanttUI.aplicarOps(c, h, { orc: f && f.orc, inicioFixo: !!this._cronoInicioEfetivo(f) });
if (i.portaInicio) return { ok: false, cron: c, portaInicio: true,
erro: "para uma frente trabalhar num calendário próprio, fixe o início da obra: sem ele, a data em que ela começa mudaria a cada dia nos aparelhos de versão anterior" };
if (i.erros.length) return { ok: false, cron: c, erro: String(i.erros[0]) };
return { ok: true, cron: c };
},
_acoesCrono_cal: {
"crono-cal-abrir": function (c) { return this._cronoCalAbrir(c.dataset || {}); },
"crono-cal-novo": function (c) { return this._cronoCalNovoModelo(c.dataset || {}); },
"crono-cal-salvar": function (c) { return this._cronoCalSalvar(c.dataset || {}); },
"crono-cal-excluir": function (c) { return this._cronoCalExcluir(c.dataset || {}); },
"crono-cal-lote": function () { return this._cronoCalLote(); }
},
_regPapel: (function () {
try {
var c = (typeof CronoExecUI !== "undefined") ? CronoExecUI : (typeof window !== "undefined" ? window.CronoExecUI : null);
if (!c || !c.DOCS || typeof c.DOCS.push !== "function") return 1;
for (var d = 0; d < c.DOCS.length; d++) if (c.DOCS[d] && c.DOCS[d].id === "comparativo-bases") return 1;
c.DOCS.push({ id: "comparativo-bases", nome: "Comparativo de linhas de base", papel: "a3-paisagem", publico: "fiscalizacao",
o: "As versões do plano lado a lado, etapa por etapa, contra a linha de base CONTRATUAL — mais o prazo do contrato e os aditivos. É a folha que acompanha um pedido de prorrogação.",
obra: true });
} catch (e) { }
return 1;
})(),
_acoesCrono_comp: {
"crono-comp-imprimir": function (c) { this.cronoCompImprimir(c.dataset.obra); },
"crono-comp-excel": function (c) { this.cronoCompExcel(c.dataset.obra); }
},
_cronoCompDados: function (c, d) {
if (typeof CronoDocs === "undefined" || !CronoDocs.comparativoBases) {
return { erro: "O motor dos documentos do cronograma (js/cronodocs.js) não está carregado nesta instalação. Atualize o OrçaPRO." };
}
if (typeof CronoBase === "undefined" || typeof CronoPlan === "undefined") {
return { erro: "O módulo das linhas de base não carregou — recarregue o app." };
}
var e = this._cronoSemPermissao(c);
if (e) return { erro: e };
var f = this._cronoObraCtx(c);
if (f.erro) return { erro: f.erro };
if (f.lista === null || f.completa === null) {
return { erro: "O planejamento deste aparelho não pôde ser lido — o comparativo não sai com parte das versões." };
}
var g = CronoBase.bases(f.completa, c) || [];
if (!g.length) return { erro: "Esta obra ainda não tem linha de base congelada — o comparativo compara versões, e não há nenhuma para comparar." };
var h = this._cronoSeloMod(), i = (h && f.listaSelo) ? h.contratual(f.lista, f.listaSelo, c) : null;
var j = CronoBase.ativa(f.completa, c);
var k = null;
try {
if (f.orc) {
var l = this._cronoAlvoSemTela ? this._cronoAlvoSemTela(c) : null;
var m = (l && l.orc) ? l.orc : (CronoBase.orcDaObra ? CronoBase.orcDaObra(f.lista, f.obra, f.orc) : f.orc);
k = Cronograma.estimar(m, { dataInicio: f.obra.inicio || null }, { eap: true });
}
} catch (u) { k = null; }
var n = null;
try {
var o = f.eid, p = Util.arr(Store.listar(o, "contratos")).filter(function (u) {
return u && String(u.obraId || "") === String(c) && u.status !== "cancelado" && u.status !== "rescindido";
});
if (p.length) {
var q = p[0], r = Util.arr(Store.listar(o, "aditivos"));
var s = r.filter(function (u) { return u && String(u.contratoId || "") === String(q.id); });
var t = [];
if (typeof Aditivo !== "undefined" && Aditivo && typeof Aditivo.vigente === "function") {
t = s.filter(function (u) {
var v = Aditivo.vigente(q, [u]);
return v && Util.num(v.prazoDiasAprovado) > 0;
});
} else if (s.length) {
UI.toast("O módulo dos termos aditivos (js/aditivo.js) não carregou: o comparativo sai SEM os " +
s.length + " aditivo(s) desta obra — só aditivo aprovado entra no prazo, e sem ele não dá para saber quais são. Recarregue o app.", "erro");
}
n = { numero: String(q.numero || ""), prazoDias: Util.num(q.prazoDias),
aditivos: t.map(function (u) {
return { numero: String(u.numero || ""), data: String(u.data || ""), prazoDias: Util.num(u.prazoDias), objeto: String(u.objeto || "") };
}) };
if (p.length > 1) n.numero = n.numero + " (de " + p.length + " contratos vivos nesta obra)";
}
} catch (u) { n = null; }
return { pay: CronoDocs.comparativoBases({
obra: { id: f.obra.id, nome: f.obra.nome }, bases: g,
ativaId: j ? j.id : null, contratualId: i ? i.baseId : null,
r: k, contrato: n, hoje: this._cronoHojeISO(),
publico: (d && d.publico) || "fiscalizacao", Cronograma: Cronograma, CronoPlan: CronoPlan
}), obra: f.obra };
},
_cronoHojeISO: function () {
var c = new Date();
return c.getFullYear() + "-" + ("0" + (c.getMonth() + 1)).slice(-2) + "-" + ("0" + c.getDate()).slice(-2);
},
cronoCompImprimir: function (c, d) {
d = d || {};
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var e = this._cronoCompDados(c, d);
if (e.erro) { UI.toast(e.erro, "erro"); return; }
var f = e.pay;
if (!f || f.ok !== true) {
UI.toast(String((f && f.erro) || "O motor recusou o comparativo e não disse por quê."), "erro"); return;
}
var g = String((e.obra && e.obra.nome) || "");
var h;
try { h = CronoPDF.gerarComparativoBases(f, { papel: d.papel || "a3-paisagem", obra: g }); }
catch (j) { UI.toast("Não consegui desenhar o comparativo: " + String((j && j.message) || j), "erro"); return; }
UI.fecharModal();
this._abrirPrint("Comparativo de linhas de base" + (g ? " — " + g : ""), h, "relatorio");
var i = Util.arr(f.foraDaConta);
if (i.length) {
UI.toast(i.length + " informação(ões) não entraram nesta folha: " +
i.slice(0, 2).map(function (j) { return String((j && j.msg) || j); }).join(" · ") +
(i.length > 2 ? " (e mais " + (i.length - 2) + ")" : ""), "");
}
},
cronoCompExcel: function (c) {
if (this._trialBloqueado()) { this._avisoTrial(); return; }
var d = this._cronoCompDados(c);
if (d.erro) { UI.toast(d.erro, "erro"); return; }
var e = d.pay;
if (!e || e.ok !== true) { UI.toast(String((e && e.erro) || "O motor recusou o comparativo."), "erro"); return; }
function f(m) { var n = String(m == null ? "" : m); return /[;"\n]/.test(n) ? '"' + n.split('"').join('""') + '"' : n; }
function g(m) { var n = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(m || "")); return n ? (n[3] + "/" + n[2] + "/" + n[1]) : ""; }
var h = Util.arr(e.colunas), i = [];
i.push(["Comparativo de linhas de base", String((d.obra && d.obra.nome) || "")].map(f).join(";"));
i.push("");
i.push(["Versão", "Início", "Prazo (dias úteis)", "Término (último dia)", "Congelada em", "Motivo"].map(f).join(";"));
h.forEach(function (m) {
i.push([m.rotulo, g(m.inicio), m.prazoDU, g(m.termino), g(m.criadaEm), m.motivo || ""].map(f).join(";"));
});
i.push("");
var j = ["Nº", "Etapa / subetapa"];
h.forEach(function (m) { j.push(m.rotulo + " — início"); j.push(m.rotulo + " — fim"); });
j.push("Δ fim (dias corridos)");
i.push(j.map(f).join(";"));
Util.arr(e.linhas).forEach(function (m) {
var n = [m.numero, m.nome];
h.forEach(function (o) {
var p = m.janelas ? m.janelas[o.id] : null;
n.push(p ? g(p.inicio) : ""); n.push(p ? g(p.fim) : "");
});
n.push(m.difFimDias == null ? "" : m.difFimDias);
i.push(n.map(f).join(";"));
});
if (e.prazoContratual) {
var k = e.prazoContratual;
i.push("");
i.push(["Prazo contratual", k.numero || "", k.prazoDias + " dias", "aditivos: " + k.somaAditivosDias + " dias",
"com aditivos: " + k.prazoComAditivos + " dias", k.avisoUnidade].map(f).join(";"));
}
var l = "comparativo-bases-" + String((d.obra && d.obra.nome) || "obra").replace(/[^\w\-]+/g, "-").toLowerCase() + ".csv";
Util.baixar(l, "﻿" + i.join("\r\n"), "text/csv;charset=utf-8");
UI.toast("Tabela do comparativo exportada (" + l + ").", "ok");
},
_regMsproject: 1,
_cronoBasesMSP: function (c) {
if (!c) return [];
function d(o) { return !!o && !!o.cal && Util.arr(o.nos).length > 0; }
var e = [], f = {}, g = c.ativa;
function h(o, p) {
if (!d(o) || f[o.id]) return;
f[o.id] = 1;
e.push({ numero: e.length, reg: o, rotulo: p + (o.versao != null ? " (v" + o.versao + ")" : "") });
}
var i = null;
try {
var j = this._cronoSeloMod(), k = Auth.empresaId();
if (j && c.obra) {
var l = this._cronoLerPlanejamento(k), m = this._cronoListaSelo(k);
if (m.lista && l.lista) {
var n = j.contratual(l.lista, m.lista, c.obra.id);
if (n && n.baseId) i = Util.arr(c.bases).filter(function (o) { return o && o.id === n.baseId; })[0] || null;
}
}
} catch (o) { i = null; }
h(g, (i && g && i.id === g.id) ? "ativa e contratual (aprovada pelo contratante)" : "ativa");
if (!e.length) return [];
h(i, "contratual (aprovada pelo contratante)");
Util.arr(c.bases).slice().sort(function (o, p) { return (Number(p.versao) || 0) - (Number(o.versao) || 0); })
.forEach(function (o) { if (e.length <= 10) h(o, "versão"); });
return e;
},
_regAnalise: 1,
_regMedccAvanco: 1,
_cronoAvancoSituacao: function (c) {
var d = String(c || ""), e = { temPlano: false, temAvanco: false, podeGravar: false, ilegivel: false };
if (!d || typeof CronoBase === "undefined") return e;
try {
var f = Auth.empresaId(), g = this._cronoLerPlanejamento(f);
if (g.lista === null) { e.ilegivel = true; return e; }
e.temPlano = !!CronoBase.plano(g.lista, d);
e.temAvanco = !!CronoBase.avanco(g.lista, d);
} catch (j) { return e; }
e.podeGravar = e.temPlano && e.temAvanco && !this._cronoSemPermissao(d) &&
!this._trialBloqueado() && (typeof Gestao === "undefined" || Gestao._medcc === undefined || Gestao._medcc("medAvanco"));
e.familia = null; e.orcPlano = null;
if (e.temPlano && typeof CronoPlan !== "undefined" && typeof CronoPlan.familiaIds === "function") {
try {
var h = this._cronoOrcDaObra(d);
if (h) {
var i = Store.listarOrcamentos ? (Store.listarOrcamentos(Auth.empresaId()) || []) : (Store.listar(Auth.empresaId(), "orcamentos") || []);
e.familia = CronoPlan.familiaIds(h, i) || null;
e.orcPlano = { id: String(h.id || ""), nome: String(h.nome || h.numero || h.id || "") };
}
} catch (j) { e.familia = null; e.orcPlano = null; }
}
return e;
},
_medccMapasB: function (c) {
var d = String(c || "");
this._medccMapasN = (this._medccMapasN || 0) + 1;
if (!d || typeof MedAvanco === "undefined" || typeof MedAvanco.mapasB !== "function") return { ordemB: {}, numeroB: {} };
var e = [];
try { e = Store.listar(Auth.empresaId(), "medicoes") || []; } catch (f) { e = []; }
try { return MedAvanco.mapasB(e, d); } catch (f) { return { ordemB: {}, numeroB: {} }; }
},
_medccMapasN: 0,
_medccCtx: function (c) {
var d = String(c || "");
if (!d) return { erro: "Não consegui identificar a obra desta medição — nada foi lançado no avanço." };
if (typeof CronoBase === "undefined" || typeof CronoAvanco === "undefined" || typeof MedAvanco === "undefined" || typeof CronoPlan === "undefined") {
return { erro: "O módulo do avanço não carregou neste aparelho — nada foi lançado no avanço. Recarregue o app." };
}
var e;
try { e = Auth.empresaId(); } catch (k) { return { erro: "Não consegui identificar a empresa — nada foi lançado no avanço." }; }
var f = this._cronoLerPlanejamento(e);
if (f.lista === null) return { erro: this._cronoRecadoIlegivel(f.ilegivel, "lançar no avanço o que esta medição mede") };
var g = this._cronoObraDe(d);
if (!g) return { erro: "Obra não encontrada neste aparelho — nada foi lançado no avanço." };
var h = [], i = [], j = [];
try { h = Store.listar(e, "medicoes") || []; } catch (k) { return { erro: "Não consegui ler as medições deste aparelho — nada foi lançado no avanço." }; }
if (!CronoBase.ehLista(h)) return { erro: "Não consegui ler as medições deste aparelho — nada foi lançado no avanço." };
try { i = Store.listar(e, "rdo") || []; } catch (k) { i = []; }
try { j = Store.listarOrcamentos ? (Store.listarOrcamentos(e) || []) : (Store.listar(e, "orcamentos") || []); } catch (k) { j = []; }
return { eid: e, obraId: d, obra: g, lista: f.lista, meds: h, rdos: i, orcs: j,
plano: CronoBase.plano(f.lista, d), rec: CronoBase.avanco(f.lista, d) };
},
_medccDados: function (c, d) {
d = d || {};
var e = this, f = null;
try { f = this._cronoOrcDaObra(c.obraId); } catch (B) { f = null; }
if (!f) return { erro: "Não consegui ler o orçamento do plano desta obra — nada foi lançado no avanço." };
var g = c.rec ? String(c.rec.corte || "") : "";
var h = this._medccMapasB(c.obraId);
var i = (typeof CronoPlan.familiaIds === "function") ? CronoPlan.familiaIds(f, c.orcs) : null;
var j = {
ehAprovado: function (B) { return (typeof Gestao !== "undefined" && Gestao._ehAprovado) ? Gestao._ehAprovado(B) : false; },
modoDe: function (B) { return (typeof Gestao !== "undefined" && Gestao._medModo) ? Gestao._medModo(B) : ""; }
};
var k = null, l = null;
try { k = Orcamento.valoresEAP(f); } catch (B) { k = null; }
try { l = Orcamento.calcular(f); } catch (B) { l = null; }
var m = null;
try {
var n = c.rdos.filter(function (B) {
return !!B && String(B.obraId) === c.obraId && ((typeof RDO !== "undefined" && RDO.podeIrAoPortal) ? RDO.podeIrAoPortal(B) : false);
});
var o = Fisico.porServico(n, c.obraId, { ate: g });
m = CronoPlan.realizadoPorNo(f, o, { valores: k, dataCorte: g, calc: l });
} catch (B) { m = null; }
var p = null;
if (c.obra && c.obra.inicio) {
try {
var q = Cronograma.semAvanco(f, { dataInicio: c.obra.inicio }, { eap: true, calc: l, valores: k });
if (q && Util.arr(q.atividades).length) {
p = {};
Util.arr(q.atividades).forEach(function (B) {
if (!B || B.id == null || !B.dataInicio) return;
try { p[String(B.id)] = Cronograma._ch(B.dataInicio); } catch (C) {}
});
}
} catch (B) { p = null; }
}
var r = MedAvanco.porNo(c.meds, f, { corte: g, obraId: c.obraId, familia: i,
ehAprovado: j.ehAprovado, modoDe: j.modoDe, valores: k, calc: l,
realD: m, ordemB: h.ordemB, numeroB: h.numeroB,
iniObra: (c.obra && c.obra.inicio) || null, iniPlan: p,
CronoPlan: CronoPlan, Cronograma: Cronograma, Avanco: Avanco });
if (!r.ok) return { erro: (r.avisos[0] && r.avisos[0].msg) || "Não consegui apurar o que as medições dizem por tarefa." };
var s = {}, t = {};
(function () {
var B = r.real;
Util.arr(B && B.ordem).forEach(function (C) {
var D = B.porNo[C];
if (!D) return;
s[C] = { numero: D.numero, nome: D.nome };
if (D.paiId) t[C] = D.paiId;
});
})();
var u = {};
Util.arr(r.boletins).forEach(function (B) { u[String(B.id)] = true; });
var v = null;
if (d.gatilho) {
v = {};
var w = {};
Util.arr(c.meds).forEach(function (B) {
if (!B || String(B.id) !== String(d.gatilho)) return;
Util.arr(B.itens).forEach(function (C) { if (C && C.itemId != null) w[String(C.itemId)] = true; });
});
var x = r.real;
Util.arr(x && x.ordem).forEach(function (B) {
var C = x.porNo[B];
if (!C || C.tipo !== "servico" || C.itemId == null) return;
if (!Object.prototype.hasOwnProperty.call(w, String(C.itemId))) return;
var D = B, E = 0;
while (D && E++ < 60) { v[D] = true; D = x.porNo[D] ? x.porNo[D].paiId : null; }
});
}
var y = !!(c.plano && c.plano.cronograma && c.plano.cronograma.exec && c.plano.cronograma.exec.rede === true);
(function () {
var B = {}, C, D = r.real;
for (C in r.porNo) if (Object.prototype.hasOwnProperty.call(r.porNo, C)) {
var E = D.porNo[C];
if (!E) continue;
if (y ? E.papel !== "folha" : E.tipo !== "etapa") continue;
B[C] = r.porNo[C];
}
r.porNo = B;
})();
var z = MedAvanco.sugestoes(c.rec, r, m, { modo: d.gatilho ? "aprovar" : "puxar",
gatilho: d.gatilho || null, nosDoGatilho: v, marcadas: d.marcadas || null,
nomes: s, numeroB: h.numeroB, contam: u, paiDe: t, CronoAvanco: CronoAvanco });
var A = MedAvanco.lastro(c.rec, c.meds, j, { numeroB: h.numeroB, CronoAvanco: CronoAvanco });
return { medP: r, sugs: z, mapas: h, nomes: s, lastro: A, orc: f, realD: m, conta: u,
familia: i, reguas: j };
},
_medccGatilhoFora: function (c, d, e) {
var f = String(e || "");
if (!f || !d) return null;
var g = null;
Util.arr(c.meds).forEach(function (p) { if (p && String(p.id) === f) g = p; });
if (d.conta && Object.prototype.hasOwnProperty.call(d.conta, f)) {
var h = g ? MedAvanco.dataRef(g) : "", i = String((c.rec && c.rec.corte) || "");
if (h && i && h > i) {
return "O período desta medição (até " + this._cronoBrD(h) + ") termina depois da data de corte do avanço da obra (" +
this._cronoBrD(i) + "): ela não entra nesta conta, e nada foi lançado — a aprovação nunca move o corte. " +
"Quem planeja a obra a inclui pelo [Atualizar avanço] do Cronograma da obra, escolhendo a data.";
}
return null;
}
if (!g) return "Não encontrei este boletim entre as medições deste aparelho: nada foi lançado no avanço.";
var j = d.reguas || {};
var k = typeof j.modoDe === "function" ? j.modoDe(g) : "";
if (k !== "orcamento") {
return "Esta medição é por " + (k === "atividades" ? "atividades" : "valor") +
", não por itens do orçamento: ela não alimenta o avanço sozinha, e nada foi lançado. " +
"Quem planeja a obra leva o que ela mede ao avanço pelo botão [→ Avanço] desta medição, na lista de Medições.";
}
if (g.lancarAvanco === false) return "Esta medição está marcada para não entrar no avanço: nada foi lançado.";
var l = String(g.orcamentoId || "");
if (d.familia && typeof d.familia === "object" && !Object.prototype.hasOwnProperty.call(d.familia, l)) {
var m = null;
Util.arr(c.orcs).forEach(function (p) { if (p && String(p.id) === l) m = p; });
var n = (m && (m.nome || m.numero)) || l || "sem orçamento";
var o = (d.orc && (d.orc.nome || d.orc.numero)) || "o orçamento do plano";
return "Esta medição mede o orçamento “" + n + "”, que não é o do plano de execução da obra (“" + o +
"”) nem uma revisão dele: as tarefas do plano são outras, e nada foi lançado no avanço. " +
"Para o avanço seguir “" + n + "”, ligue a obra a ele (Obras → editar → “Vincular a um orçamento”) e use " +
"[Reiniciar plano a partir deste orçamento] no Cronograma dele.";
}
return "Esta medição não entrou na conta do avanço desta obra (status, obra ou orçamento mudaram desde a aprovação): nada foi lançado. Abra o Cronograma da obra para conferir.";
},
_cronoAvancoDaMedicao: function (c, d) {
d = d || {};
var e = String(c || "");
if (typeof Gestao !== "undefined" && typeof Gestao._medcc === "function" && !Gestao._medcc("medAvanco")) {
return { gravou: false, n: 0, tipo: "info", recado: "O lançamento do avanço pela medição está desligado nesta instalação — nada foi lançado. Nenhum dado gravado foi apagado." };
}
var f = this._cronoSemPermissao(e);
if (f) return { gravou: false, n: 0, tipo: "erro", recado: f + " Nada foi lançado no avanço." };
if (this._trialBloqueado()) {
return { gravou: false, n: 0, tipo: "erro", recado: "Modo demonstração: o boletim foi aprovado, mas o avanço da obra não foi lançado. Ative a licença e use [Puxar das medições] no cronograma da obra." };
}
if (typeof Janelas !== "undefined" && Janelas && typeof Janelas.podeEditar === "function" &&
!Janelas.podeEditar(typeof Store !== "undefined" ? Store : null)) {
return { gravou: false, n: 0, tipo: "erro", recado: "Esta versão do app não protege a edição do avanço em duas janelas — o avanço não foi lançado." };
}
var g, h;
try { g = this._medccCtx(e); } catch (y) { g = { erro: "Não consegui ler o planejamento desta obra — nada foi lançado no avanço." }; }
if (g.erro) return { gravou: false, n: 0, tipo: "erro", recado: g.erro };
if (!g.plano) {
return { gravou: false, n: 0, tipo: "info", semPlano: true,
recado: "Esta obra ainda não tem plano de execução: o avanço não foi lançado. Quem planeja a obra inicia o plano no Cronograma dela." };
}
if (!g.rec) {
return { gravou: false, n: 0, tipo: "info", semAvanco: true,
recado: "Esta obra ainda não tem avanço lançado: o avanço não foi lançado por esta medição. Abra o Cronograma da obra e use [Lançar avanço] — a medição aparece como sugestão lá." };
}
if (!g.obra.inicio) {
return { gravou: false, n: 0, tipo: "erro", semInicio: true,
recado: "Para lançar avanço, o início da obra precisa estar fixo: o avanço não foi lançado. Abra a obra em Gestão de Obras e informe a data de início." };
}
try { h = this._medccDados(g, d); } catch (y) { h = { erro: "Não consegui apurar o que as medições dizem por tarefa — nada foi lançado no avanço." }; }
if (h.erro) return { gravou: false, n: 0, tipo: "erro", recado: h.erro };
if (d.gatilho) {
var i = this._medccGatilhoFora(g, h, d.gatilho);
if (i) return { gravou: false, n: 0, tipo: "info", gatilhoFora: true, sugs: h.sugs, lastro: h.lastro, recado: i };
}
var j = null, k;
if (d.gatilho) {
j = this._cronoAlvoSemTela(e);
if (!j) {
return { gravou: false, n: 0, tipo: "info", semPlano: true,
recado: "Esta obra ainda não tem plano de execução: o avanço não foi lançado. Quem planeja a obra inicia o plano no Cronograma dela." };
}
k = j.avancoRec ? j.avancoRec.atualizadoEm : null;
} else {
try { j = this._cronoAlvo(); } catch (y) { j = null; }
if (!j || j.tipo !== "plano" || String((j.plano && j.plano.obraId) || (j.obra && j.obra.id) || "") !== e) {
j = { tipo: "plano", obraId: e, chave: "plano:" + e, obra: g.obra, plano: g.plano, orc: h.orc };
}
var l = this._cronoAvancoTela && this._cronoAvancoTela[e];
if (!l) {
return { gravou: false, n: 0, tipo: "erro", recarregar: true,
recado: "A tela do avanço desta obra não registrou o carimbo ao abrir — nada foi lançado. Feche e reabra o cronograma da obra." };
}
k = l.baseEm;
}
var m = MedAvanco.aplicar(g.rec, h.sugs, { semOrigem: !this._medccOrigemLigada() });
if (!m.mudou || !m.rec) {
return { gravou: false, n: 0, tipo: "info", sugs: h.sugs, lastro: h.lastro,
recado: this._medccRecadoNada(h, d) };
}
var n = this._cronoGravarAvanco(j, m.rec, { baseEm: k, origem: "medicao",
carimboFraco: !!d.gatilho, agora: Util.agoraISO(), por: this._cronoPor(), numeroB: h.mapas.numeroB });
if (!n || !n.ok) {
return { gravou: false, n: 0, tipo: "erro", sugs: h.sugs, lastro: h.lastro,
recarregar: !!(n && n.recarregar), teto: !!(n && n.codigo === "teto-avanco"), portaInicio: !!(n && n.portaInicio),
recado: this._medccRecadoRecusa(n, d) };
}
var o = m.resumo.criadas + m.resumo.recalculadas;
var p = [], q, r = Util.arr(m.resumo.ids);
for (q = 0; q < r.length && p.length < 3; q++) {
var s = (h.nomes && h.nomes[r[q]]) || null;
p.push((s && (s.numero || s.nome)) || r[q]);
}
var t = d.gatilho ? this._medccNomeB(d.gatilho, h.mapas) : null;
var u = Util.arr(m.resumo.baixadas), v = "", w;
if (u.length) {
var x = [];
for (w = 0; w < u.length && w < 3; w++) {
x.push((u[w].numero || u[w].nome || u[w].id) + " " + String(u[w].de).replace(".", ",") + "% → " + String(u[w].para).replace(".", ",") + "%");
}
v = " " + u.length + " tarefa(s) BAIXARAM: " + x.join("; ") + (u.length > 3 ? ", …" : "") +
" — as medições aprovadas passaram a dizer menos do que o avanço tinha. Confira.";
}
return { gravou: true, n: o, tipo: u.length ? "aviso" : "ok", sugs: h.sugs, lastro: h.lastro, baixadas: u,
recado: "Avanço lançado em " + o + " tarefa(s)" + (p.length ? " (" + p.join(", ") + (o > p.length ? ", …" : "") + ")" : "") +
(t ? ", pela medição " + t : "") + ", até " + this._cronoBrD(g.rec.corte) + "." + v +
(d.gatilho ? " Quem planeja a obra vê o aviso de compatibilidade no cronograma." : "") };
},
_medccOrigemLigada: function () {
if (typeof Gestao === "undefined" || typeof Gestao._medcc !== "function") return true;
try { return !!Gestao._medcc("medOrigem"); } catch (c) { return true; }
},
_medccNomeB: function (c, d) {
var e = (d && d.numeroB) || {};
return Object.prototype.hasOwnProperty.call(e, String(c)) ? e[String(c)] : String(c || "");
},
_medccRecadoNada: function (c, d) {
var e = { "coberta-rs": 0, "sem-lastro": 0, "diario-chegou": 0, "diario-ilegivel": 0, conflito: 0, lapide: 0, fora: 0 };
Util.arr(c.sugs).forEach(function (f) {
if (!f) return;
if (f.motivo === "fora-do-gatilho") { e.fora++; return; }
if (Object.prototype.hasOwnProperty.call(e, f.acao)) e[f.acao]++;
});
if (e["diario-ilegivel"]) return "Não consegui ler os diários desta obra: " + e["diario-ilegivel"] + " tarefa(s) ficaram como estão. A medição não completa tarefa sobre a qual não consegui perguntar ao diário. Nada foi lançado e nada foi apagado.";
if (e["diario-chegou"]) return "Nada novo para o avanço: " + e["diario-chegou"] + " tarefa(s) passaram a ter lançamento nos diários, e o diário manda. Abra o Cronograma da obra para decidir.";
if (e.conflito) return "Nada foi lançado sozinho: " + e.conflito + " tarefa(s) têm número diferente do que já está no avanço. Abra o Cronograma da obra e use [Atualizar avanço]: a tabela da medição mostra o que está no avanço e o que a medição diz, lado a lado.";
if (e["sem-lastro"]) return "Nada novo para o avanço. " + e["sem-lastro"] + " tarefa(s) têm avanço lançado por um boletim que deixou de contar — abra o Cronograma da obra e use [Rever].";
if (d.gatilho) return "O avanço da obra já estava igual ao que esta medição diz — nada foi alterado.";
return "Nada a lançar: o avanço da obra já está igual ao que as medições aprovadas dizem.";
},
_medccRecadoRecusa: function (c, d) {
var e = (c && c.erro) ? String(c.erro) : "o avanço não pôde ser gravado";
var f = d.gatilho ? " Abra o Cronograma da obra: a faixa “aprovada sem lançar” tem [Puxar das medições]." : "";
if (c && c.recarregar) {
return "O avanço desta obra mudou em outra janela ou aparelho desde que esta tela abriu: nada foi lançado." +
(d.gatilho ? " Abra o Cronograma da obra e use [Puxar das medições]." : " Use [Recarregar o avanço].");
}
if (c && c.codigo === "teto-avanco") {
if (d.gatilho) {
return "O avanço desta obra chegou ao limite de espaço por obra: nada foi lançado. Abra o Cronograma da obra: a faixa “aprovada sem lançar” tem [Puxar das medições], que leva a [Resumir o avanço das etapas concluídas] — o realizado não é apagado por falta de espaço. Na obra já encerrada, a outra saída é [Encerrar planejamento].";
}
return "O avanço desta obra chegou ao limite de espaço por obra: nada foi lançado. Use [Resumir o avanço das etapas concluídas] — o realizado não é apagado por falta de espaço. Na obra já encerrada, a outra saída é [Encerrar planejamento].";
}
if (c && c.portaInicio) {
return "Para lançar avanço, o início da obra precisa estar fixo: nada foi lançado. Abra a obra em Gestão de Obras e informe a data de início.";
}
return "O avanço não foi lançado: " + e + f;
},
_cronoAvancoAbrirDoBoletim: function (c) {
var d = String(c || "");
if (!d) { UI.toast("Não consegui identificar o boletim — nada foi aberto.", "erro"); return true; }
var e = null;
try { e = Store.obter(Auth.empresaId(), "medicoes", d); } catch (h) { e = null; }
if (!e) { UI.toast("Boletim não encontrado neste aparelho — nada foi aberto.", "erro"); return true; }
var f = String(e.obraId || "");
if (!f) { UI.toast("Este boletim não está ligado a uma obra — não há avanço para abrir.", "erro"); return true; }
var g = this._cronoSemPermissao(f);
if (g) { UI.toast(g + " O avanço não foi aberto.", "erro"); return true; }
if (typeof this.cronoAbrirPlanejamento === "function") { try { this.cronoAbrirPlanejamento(f); } catch (h) {} }
return this._cronoAvancoAbrir({ obra: f });
},
_cronoAvancoSugMedicao: function (c, d) {
var e = this, f = [];
if (typeof MedAvanco === "undefined" || typeof Gestao === "undefined") return f;
if (typeof Gestao._medcc === "function" && !Gestao._medcc("medAvanco")) return f;
var g = null;
try { g = this._medccCtx(String(c.obra.id)); } catch (k) { g = null; }
if (!g || g.erro || !g.rec) return f;
if (d && /^\d{4}-\d{2}-\d{2}$/.test(String(d))) {
var h = {}, i;
for (i in g.rec) if (Object.prototype.hasOwnProperty.call(g.rec, i)) h[i] = g.rec[i];
h.corte = String(d);
g.rec = h;
}
var j = null;
try { j = this._medccDados(g, {}); } catch (k) { j = null; }
if (!j || j.erro) return f;
this._medccUltimo = j;
Util.arr(j.sugs).forEach(function (k) {
if (k.acao !== "criar" && k.acao !== "recalcular" && k.acao !== "conflito") return;
var l = k.pAvanco == null ? null : String(k.pAvanco).replace(".", ",") + "%";
var m = (k.pMed == null ? "—" : String(k.pMed).replace(".", ",") + "%") + (k.i ? " · início " + e._cronoBrD(k.i) : "");
f.push({ id: k.id, numero: k.numero, nome: k.nome, atual: l, novo: m, marcada: !!k.marcada,
rotulo: k.bNumero ? "medição " + k.bNumero : (k.b ? "medição " + k.b : null),
cru: { p: k.pMed == null ? null : k.pMed, i: k.i || null, f: k.f || null, b: k.b || null } });
});
f.sort(function (k, l) {
var m = String(k.numero || "").split("."), n = String(l.numero || "").split("."), o, p, q;
for (o = 0; o < Math.max(m.length, n.length); o++) {
p = parseInt(m[o] || 0, 10) || 0; q = parseInt(n[o] || 0, 10) || 0;
if (p !== q) return p - q;
}
return k.id < l.id ? -1 : (k.id > l.id ? 1 : 0);
});
return f;
},
_medccUltimo: null,
_medccFaixas: function (c) {
var d = String(c || "");
if (!d || typeof Gestao === "undefined" || typeof Gestao._medcc !== "function" || !Gestao._medcc("medAvanco")) return null;
if (typeof MedAvanco === "undefined") return null;
var e = null;
try { e = this._medccCtx(d); } catch (s) { return null; }
if (!e || e.erro || !e.rec || !e.plano) return null;
if (!this._cronoAvancoTela || typeof this._cronoAvancoTela !== "object") this._cronoAvancoTela = {};
if (!this._cronoAvancoTela[d]) this._cronoAvancoTela[d] = { baseEm: e.rec.atualizadoEm, abertaEm: Util.agoraISO() };
var f = d + "|" + String(e.rec.corte || "") + "|" + String(e.rec.atualizadoEm || "") + "|" +
this._medccAssinatura(e.meds) + "|" + this._medccAssinatura(e.rdos);
if (this._medccFaixaMemo && this._medccFaixaMemo.chave === f) return this._medccFaixaMemo.dados;
var g = null;
try { g = this._medccDados(e, {}); } catch (s) { g = null; }
if (!g || g.erro) return null;
var h = 0, i = 0, j = [], k = 0, l;
for (l = 0; l < g.sugs.length; l++) {
if (g.sugs[l].acao === "criar" || g.sugs[l].acao === "recalcular") h++;
else if (g.sugs[l].acao === "conflito") i++;
else if (g.sugs[l].acao === "diario-chegou") j.push(g.sugs[l]);
else if (g.sugs[l].acao === "diario-ilegivel") k++;
}
var m = {};
for (l = 0; l < g.sugs.length; l++) {
if ((g.sugs[l].acao === "criar" || g.sugs[l].acao === "recalcular") && g.sugs[l].b) m[String(g.sugs[l].b)] = true;
}
var n = [], o = [], p = String(e.rec.corte || "");
Util.arr(g.medP.boletins).forEach(function (s) {
var t = MedAvanco.dataRef(s);
if (p && t && t > p) { o.push({ id: String(s.id), numero: String(s.numero || ""), dataRef: t }); return; }
if (s.lancarAvanco === true && Object.prototype.hasOwnProperty.call(m, String(s.id))) {
n.push({ id: String(s.id), numero: String(s.numero || "") });
}
});
var q = {};
Util.arr(e.rec.nos).forEach(function (s) {
if (s && s.id != null) q[String(s.id)] = { p: s.p == null ? null : s.p, f: s.f || null, b: s.b || null, o: s.o || null };
});
var r = { obraId: d, sugerir: h, conflito: i, diarioChegou: j, diarioIlegivel: k,
semLastro: g.lastro, aprovadaSemLancar: n, pendenteCorte: o,
corte: e.rec.corte || null, mapas: g.mapas, sugs: g.sugs, nomes: g.nomes,
medNo: (g.medP && g.medP.porNo) || {}, atualNo: q };
this._medccFaixaMemo = { chave: f, dados: r };
return r;
},
_medccFaixaMemo: null,
_medccAssinatura: function (c) {
var d = Util.arr(c), e, f = "";
for (e = 0; e < d.length; e++) {
var g = d[e] && d[e].atualizadoEm ? String(d[e].atualizadoEm) : "";
if (g > f) f = g;
}
return d.length + ":" + f;
},
_medccRever: function (c) {
var d = this, e = String(c || ""), f = this._medccFaixas(e);
if (!f || !f.semLastro.length) { UI.toast("Nenhuma tarefa com avanço de boletim que deixou de contar — nada a rever.", "info"); return true; }
var g = { reaberta: "reaberta", rejeitada: "rejeitada", excluida: "excluída", "fora-da-conta": "marcada para não entrar no avanço" };
var h = function (j, k) {
if (j == null) return "—";
return String(k ? 100 : j).replace(".", ",") + "%" + (k ? " · concluída" : "");
};
var i = '<p>' + Util.esc("Estas tarefas têm avanço lançado por um boletim que deixou de contar. Nada foi mudado: o número pode estar certo — a obra pode ter sido feita e o boletim recusado por preço.") + '</p>' +
'<table class="tbl cx-av-rever"><thead><tr><th>Tarefa</th><th>Boletim</th><th>No avanço</th><th>Fica se tirar</th><th></th></tr></thead><tbody>';
f.semLastro.forEach(function (j) {
var k = (f.nomes && f.nomes[j.id]) || f.sugs.filter(function (n) { return n.id === j.id; })[0] || null;
var l = (f.atualNo && f.atualNo[j.id]) || null;
var m = (f.medNo && f.medNo[j.id]) || null;
i += '<tr><td>' + Util.esc(((k && k.numero) ? k.numero + " " : "") + ((k && k.nome) || j.id)) + '</td>' +
'<td>' + Util.esc("medição " + (j.bNumero || j.b) + " (" + (g[j.situacao] || j.situacao) + ")") + '</td>' +
'<td>' + Util.esc(l ? h(l.p, l.f) : "—") + '</td>' +
'<td>' + Util.esc(m && m.p != null ? h(m.p, m.f) + " (o que as outras medições medem)" : "sem avanço nesta tarefa") + '</td>' +
'<td style="white-space:nowrap">' +
'<button class="btn sm ghost" data-acao="crono-avanco-med-manter" data-obra="' + Util.esc(e) + '" data-no="' + Util.esc(j.id) + '">Manter</button> ' +
'<button class="btn sm ghost" data-acao="crono-avanco-med-tirar" data-obra="' + Util.esc(e) + '" data-no="' + Util.esc(j.id) + '">Tirar do avanço</button> ' +
'<button class="btn sm ghost" data-acao="crono-avanco-med-tirar-lapide" data-obra="' + Util.esc(e) + '" data-no="' + Util.esc(j.id) + '">Tirar e não sugerir de novo</button>' +
'</td></tr>';
});
i += '</tbody></table>';
UI.modal("Boletins que deixaram de contar", i, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); d._cronoRepintar(); } }]);
return true;
},
_medccDecidirNo: function (c, d, e) {
var f = String(c || ""), g = String(d || "");
if (!f || !g) { UI.toast("Não consegui identificar a tarefa — nada foi gravado.", "erro"); return true; }
var h = this._cronoSemPermissao(f);
if (h) { UI.toast(h + " Nada foi gravado.", "erro"); return true; }
if (this._trialBloqueado()) { this._avisoTrial(); return true; }
var i = this._medccCtx(f);
if (i.erro) { UI.toast(i.erro, "erro"); return true; }
if (!i.rec) { UI.toast("Esta obra não tem avanço lançado — nada foi gravado.", "info"); return true; }
var j = {}, k;
for (k in i.rec) if (Object.prototype.hasOwnProperty.call(i.rec, k)) j[k] = i.rec[k];
var l = [], m = null;
Util.arr(i.rec.nos).forEach(function (G) {
if (!G || typeof G !== "object") { l.push(G); return; }
var H = {}, I;
for (I in G) if (Object.prototype.hasOwnProperty.call(G, I)) H[I] = G[I];
if (String(H.id) === g) m = H;
l.push(H);
});
if (!m && e !== "lapide") { UI.toast("Esta tarefa não tem avanço lançado — nada foi gravado.", "info"); return true; }
var n, o, p = false;
if (e === "manter" || e === "medicao") {
delete m.o;
n = "avanço mantido (a tarefa passa a ser lançamento seu, com o boletim anotado)";
} else if (e === "lapide") {
for (o = 0; o < l.length; o++) if (l[o] && String(l[o].id) === g) { l.splice(o, 1); break; }
l.push({ id: g, p: 0, f: null, em: j.corte });
n = "avanço tirado; esta tarefa não será sugerida de novo pela medição";
} else if (e === "tirar") {
var q = null;
try { q = this._medccDados(i, {}); } catch (G) { q = { erro: "não consegui recalcular esta tarefa sem o boletim que deixou de contar." }; }
if (!q || q.erro) { UI.toast("Nada foi gravado: " + ((q && q.erro) || "não consegui recalcular esta tarefa."), "erro"); return true; }
var r = (q.medP && q.medP.porNo) ? q.medP.porNo[g] : null;
var s = (q.nomes && q.nomes[g]) || {};
var t = s.numero ? String(s.numero) : g;
var u = (q.mapas && q.mapas.numeroB) || {};
var v = m.b && Object.prototype.hasOwnProperty.call(u, String(m.b)) ? u[String(m.b)] : String(m.b || "");
var w = m.f ? 100 : (m.p == null ? null : m.p);
if (r && r.p != null && r.b) {
var x = String(r.i || "").slice(0, 10), y = String(r.f || "").slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(x) || x > String(j.corte || "")) {
UI.toast("Nada foi gravado: as medições que sobraram nesta tarefa têm data fora do corte do avanço (" + this._cronoBrD(j.corte) + ").", "erro");
return true;
}
if (y && (y < x || y > String(j.corte || ""))) y = "";
var z = y ? 100 : Math.round(r.p * 10) / 10;
m.p = z; m.i = x; m.f = y || null; m.em = j.corte;
m.o = "medicao"; m.b = String(r.b);
var A = Object.prototype.hasOwnProperty.call(u, String(r.b)) ? u[String(r.b)] : String(r.b);
n = t + ": " + (w == null ? "—" : String(w).replace(".", ",") + "%") + " → " + String(z).replace(".", ",") +
"% (a medição " + v + " deixou de contar; a " + A + " continua)";
} else {
for (o = 0; o < l.length; o++) if (l[o] && String(l[o].id) === g) { l.splice(o, 1); break; }
n = t + ": avanço tirado (nenhuma medição restante mede esta tarefa)";
p = true;
}
} else if (e === "diario") {
var B = null;
try { B = this._medccDados(i, {}); } catch (G) { B = null; }
var C = (B && B.realD && B.realD.porNo) ? B.realD.porNo[g] : null;
if (!C || C.pct == null) { UI.toast("Os diários ainda não apuram esta tarefa — nada foi gravado.", "info"); return true; }
m.p = C.fimReal ? 100 : C.pct;
if (C.inicioReal) m.i = C.inicioReal;
m.f = C.fimReal || null;
m.em = j.corte;
m.o = "diario";
delete m.b;
n = "a tarefa passa a seguir os diários";
} else { UI.toast("Decisão desconhecida — nada foi gravado.", "erro"); return true; }
j.nos = l;
var D = null;
try { D = this._cronoAlvo(); } catch (G) { D = null; }
if (!D || D.tipo !== "plano" || String((D.plano && D.plano.obraId) || (D.obra && D.obra.id) || "") !== f) {
D = { tipo: "plano", obraId: f, chave: "plano:" + f, obra: i.obra, plano: i.plano, orc: null };
}
var E = this._cronoGravarAvanco(D, j, { agora: Util.agoraISO(), por: this._cronoPor(), origem: "medicao-rever" });
if (!E || !E.ok) {
if (E && E.erro === "licenca") return true;
if (this._medccRecusaComPorta(f, { recarregar: !!(E && E.recarregar), teto: !!(E && E.codigo === "teto-avanco") }, (E && E.erro) || "")) return true;
UI.toast((E && E.erro) || "O avanço não pôde ser gravado.", "erro");
return true;
}
this._medccFaixaMemo = null;
UI.toast(n.charAt(0).toUpperCase() + n.slice(1) + ".", "ok");
this._cronoRepintar();
if (p) {
var F = this;
UI.modal("Esta tarefa ficou sem medição",
'<p>' + Util.esc(n.charAt(0).toUpperCase() + n.slice(1) + ".") + '</p>' +
'<p>' + Util.esc("Quer que a medição pare de sugerir esta tarefa? O avanço dela continua podendo ser lançado à mão.") + '</p>',
[{ texto: "Agora não", classe: "ghost", onClick: function () { UI.fecharModal(); F._cronoRepintar(); } },
{ texto: "Não sugerir de novo", classe: "primary", onClick: function () { UI.fecharModal(); F._medccDecidirNo(f, g, "lapide"); } }]);
}
return true;
},
_medccRecusaComPorta: function (c, d, e) {
var f = this, g = String(c || "");
if (!d) return false;
if (d.recarregar) {
UI.modal("O avanço desta obra mudou desde que esta tela o leu",
'<p>' + Util.esc(e || "O avanço desta obra foi gravado por outro caminho (uma aprovação de boletim, outra janela ou outro aparelho) depois que esta tela o leu. Nada foi gravado agora.") + '</p>' +
'<p>' + Util.esc("Recarregue o avanço para ver o que está gravado e decidir de novo — nada do que já está lá se perde.") + '</p>',
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Recarregar o avanço", classe: "primary", onClick: function () {
UI.fecharModal();
if (f._cronoAvancoTela) delete f._cronoAvancoTela[g];
f._medccFaixaMemo = null;
f._cronoRepintar();
} }]);
return true;
}
if (d.teto) {
UI.modal("O avanço desta obra chegou ao limite de espaço",
'<p>' + Util.esc(e || "O avanço desta obra chegou ao limite de espaço por obra: nada foi lançado.") + '</p>' +
'<p>' + Util.esc("O resumo troca o detalhe por subetapa das etapas 100% concluídas por uma linha da etapa — o realizado não muda e não é apagado. Depois, use [Puxar das medições] de novo.") + '</p>',
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Resumir o avanço das etapas concluídas", classe: "primary", onClick: function () {
UI.fecharModal();
f._medccFaixaMemo = null;
f._cronoAvancoResumir(g);
} }]);
return true;
}
return false;
},
_medccPuxar: function (c) {
var d = String(c || "");
var e = this._cronoAvancoDaMedicao(d, {});
this._medccFaixaMemo = null;
if (this._medccRecusaComPorta(d, e, e.recado)) return true;
UI.toast(e.recado, e.tipo);
if (e.gravou) this._cronoRepintar();
return true;
},
_regFim: 1
};
a.App = b;
document.addEventListener("DOMContentLoaded", function () {
b.iniciar();
setTimeout(function () {
try { if (typeof Revit !== "undefined" && Revit.exportarIA) Revit.exportarIA(); } catch (c) {}
}, 2500);
});
})(window);
