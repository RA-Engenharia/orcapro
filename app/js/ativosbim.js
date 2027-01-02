/*RA:2161cebd2bc70980cd730eb3012ff3c2:08d7c4abce4da0a57421efffe9d7d397*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined") return;
var b = a.Gestao;
var c = "ativos";
function d() { return a.Ativos; }
function e() { return b._atv; }
function f(R) { return Util.esc(R == null ? "" : String(R)); }
function g() { return Auth.empresaId(); }
function h(R) { return document.getElementById(R); }
function i() { return !!(b._atvLigado && b._atvLigado() && e()); }
function j() { var R = b._bimSel; if (!R) return null; try { return Store.obter(g(), "obras", R) || null; } catch (S) { return null; } }
function k(R) { var S = b._bimSel; return !S ? [] : (R ? e().todas() : e().fichas()).filter(function (T) { return T.obraId === S; }); }
function l() { try { return (a.BIM && BIM.elementos) || []; } catch (R) { return []; } }
function m(R) { var S = l(); for (var T = 0; T < S.length; T++) if (S[T].uid === R) return S[T]; return null; }
function n(R, S) {
var T = R.famId + "|" + R.tipoId; if (S && T in S) return S[T];
var U = null, V = null;
[a.FamiliasRA, a.FamiliaUI].forEach(function (W) { if (!U) try { U = (W && W.obter && W.obter(R.famId, true)) || null; } catch (X) {} });
((U && U.tipos) || []).forEach(function (W) { if (W.id === R.tipoId) V = W; });
if (S) S[T] = V; return V;
}
function o(R, S) {
var T = a.FamiliaFicha, U, V = null; if (!T || !R || !R.famId) return null;
U = "ficha|" + R.famId + "|" + R.tipoId; if (S && U in S) return S[U];
try { V = T.doEquipamento(T.achar(R.famId), R.tipoId); } catch (W) { V = null; }
if (S) S[U] = V; return V;
}
function p(R, S) {
if (R.mid === "edit" || (R.familia && typeof R.familia === "object")) {
var T = d().nativa(R, R.familia && R.familia.famId ? n(R.familia, S) : null);
T.uid = R.uid; T.chave = R.chave || ""; T.instavel = !!R.chaveInstavel; T.tipo = R.tipo || ""; T.pavimento = R.pavimento || ""; T.ambiente = R.ambiente || ""; T.daFamilia = o(R.familia, S); return T;
}
return { uid: R.uid, chave: R.chave || "", instavel: !!R.chaveInstavel, tipo: R.tipo || "", nome: R.nomeIfc || R.nome || "", familia: R.familia || "", tipoNome: "", pavimento: R.pavimento || "", ambiente: R.ambiente || "" };
}
function q(R) {
var S = R ? m(R) : null; if (!S) return null;
var T = p(S), U = [];
try { U = BIM.propriedades(R) || []; } catch (V) {}
return d().daPeca(T, U);
}
function r(R) { if (!R) return null; return k(true).filter(function (S) { return d().ehAtiva(S) && S.chaves && S.chaves.indexOf(R) >= 0; })[0] || null; }
function s() { var R = h("bim-drawer"), S = h("bim-ativos"); return !!(R && S && R.style.display !== "none" && S.style.display !== "none"); }
function t(R) {
if (Store.salvar(g(), e().ENT, R)) return true;
UI.toast("Não consegui gravar: o armazenamento do navegador recusou. Nada mudou.", "erro"); return false;
}
function u(R) {
if (!b._bimSel) { UI.toast("Escolha a obra no alto da tela: a ficha é de uma obra.", "erro"); return; }
var S = q(R); if (!S) { UI.toast("Selecione uma peça no modelo.", "erro"); return; }
var T = { aoSalvar: function () { v(); } }, U = r(S.chave);
if (U) { e().abrir(U.id, T); return; }
var V = d().categoriaDaPeca(S), W = { obraId: b._bimSel, nome: S.nomeFicha, categoria: V ? V.id : "outros", pavimento: S.pavimento, ambiente: S.ambiente, marca: S.marca, modelo: S.modelo, serie: S.serie, chaves: [] }, X;
for (X in S.daFamilia || {}) if (Object.prototype.hasOwnProperty.call(S.daFamilia, X)) W[X] = S.daFamilia[X];
if (S.chave && !S.instavel) W.chaves = [S.chave]; else UI.toast(d().SEM_IDENTIDADE, "erro");
e().nova(W, T);
}
function v() { if (b._atvPintado) G(true); M(); try { if (b._bimSelecao && a.BimShell) BimShell.pintarProps(b._bimPropsPeca(b._bimSelecao)); } catch (R) {} }
function w(R, S, T) {
var U = q(S), V = e().achar(R); if (!U || !V) { UI.toast(U ? "Ficha não encontrada." : "Selecione no 3D a peça que é este equipamento.", "erro"); return; }
if (e().barrado([V.obraId])) return;
if (T) { var W = d().desligar(V, T); if (!W.ok) { UI.toast(W.motivo, "erro"); return; } V = W.reg; }
var X = d().ligar(V, U.chave, k(true)); if (!X.ok) { UI.toast(X.motivo, "erro"); return; }
if (t(d().normalizar(d().evento(X.reg, T ? "ligada de novo" : "ligada ao modelo", e().quem(), U.nome || U.tipo, Util.agoraISO())))) { UI.toast("“" + V.nome + "” ligada a esta peça.", "ok"); v(); }
}
function x(R, S) {
var T = e().achar(R); if (!T || e().barrado([T.obraId])) return;
var U = d().desligar(T, S); if (!U.ok) { UI.toast(U.motivo, "erro"); return; }
if (t(d().normalizar(d().evento(U.reg, "desligada do modelo", e().quem(), "", Util.agoraISO())))) { UI.toast("Peça desligada. A ficha continua na lista.", "ok"); v(); }
}
function y() {
var R = {}, S = {};
try { (BIM.modelos || []).forEach(function (T) { if (T.modeloId) R[T.modeloId] = 1; }); } catch (T) {}
l().forEach(function (T) { if (T.chave) S[T.chave] = 1; R[String(T.chave || "").split("::")[0]] = 1; });
return { abertos: R, vivas: S };
}
function z(R, S) {
S = S || y();
return (R.chaves || []).filter(function (T) { return S.abertos[String(T).split("::")[0]] && !S.vivas[T]; });
}
var A = false;
function B() { if (!A) return; A = false; try { BIM.limparRaioX(); } catch (R) {} }
function C() {
if (!b._atvPintado) return;
var R = d().pintura(k(), j(), d().hojeLocal()).mapa, S = b._bimSelecao ? q(b._bimSelecao.uid) : null;
if (S && !R[S.chave]) return;
try { A = BIM.raioXChaves(Object.keys(R), false, true) > 0; } catch (T) {}
}
var D = { atrasada: "vencida", proxima: "vencendo", pendente: "pendente", emdia: "vigente" };
function E() { return b._atvModo === "man" && !!b._manPorFicha; }
function F(R) {
var S = b._manPorFicha(R), T = { mapa: {}, contagem: { atrasada: 0, proxima: 0, pendente: 0, emdia: 0 }, semPlano: 0, semLugar: 0, pior: S };
R.filter(d().ehAtiva).forEach(function (U) {
if (!(U.chaves || []).length) T.semLugar++;
var V = Object.prototype.hasOwnProperty.call(S, U.id) ? S[U.id].x : null; if (!V) { T.semPlano++; return; }
T.contagem[V.estado]++; U.chaves.forEach(function (W) { T.mapa[W] = d().ESTADOS[D[V.estado]].cor; });
});
return T;
}
function G(R) {
var S = E(), T = S ? F(k()) : d().pintura(k(), j(), d().hojeLocal()), U = [];
try { if (b._b4Estado && b._b4Estado().ativo) { b._b4Encerrar(); U.push("a simulação 4D"); } } catch (W) {}
if (b._bimTarSim) {
if (b._bimTarTimer) { clearInterval(b._bimTarTimer); b._bimTarTimer = null; }
b._bimTarPend = null; b._bimTarSim = null; b._bimTarData = null; U.push("o Cronograma 4D");
try { BIM.limpar4DTarefas(); } catch (W) {}
}
if (b._bimOrcPintado) { b._bimOrcDespintar(true); U.push("a cor do avanço"); }
B();
var V = 0; try { V = BIM.pintarChaves(T.mapa, c); } catch (W) {}
b._atvPintado = V > 0; C();
if (!V) { if (!R) UI.toast(Object.keys(T.mapa).length ? "As peças destas fichas não estão no modelo aberto." : S ? "Nenhum equipamento com plano de manutenção está ligado a uma peça do modelo." : "Nenhuma ficha desta obra está ligada a uma peça do modelo.", "erro"); }
else if (!R || U.length) UI.toast((S ? "Modelo pintado pela manutenção." : "Modelo pintado pela garantia.") + (U.length ? " Desliguei " + U.join(" e ") + ": a cor da cena é a mesma." : ""), "ok");
M();
}
function H() {
B(); if (!b._atvPintado) return; b._atvPintado = false;
try { if (BIM.donoDaPintura && BIM.donoDaPintura() === c) BIM.limparPintura(); } catch (R) {}
}
b._atvDespintar = H;
function I(R) { return "#" + ("000000" + Number(R).toString(16)).slice(-6); }
function J(R, S, T) {
var U = { vencida: 0, vencendo: 1, pendente: 2, vigente: 3 };
return R.map(function (V) { var W = d().garantia(V, S, T); return { r: V, p: U[W.estado], ate: W.ate }; }).sort(function (V, W) { return V.p - W.p || (V.ate < W.ate ? -1 : V.ate > W.ate ? 1 : 0) || String(V.r.nome).localeCompare(String(W.r.nome), "pt-BR", { numeric: true }); }).map(function (V) { return V.r; });
}
function K(R) { return R.charAt(0).toLowerCase() + R.slice(1); }
function L(R, S) {
var T = {}; Object.keys(S).forEach(function (U, V) { T[U] = V; });
return R.slice().sort(function (U, V) { var W = T[U.id], X = T[V.id]; return (W === undefined ? 1e9 : W) - (X === undefined ? 1e9 : X) || String(U.nome).localeCompare(String(V.nome), "pt-BR", { numeric: true }); });
}
function M() {
var R = h("bim-ativos-corpo"); if (!R || !i()) return;
var S = d(), T = j(), U = "";
if (b._atvPintado && BIM.donoDaPintura && BIM.donoDaPintura() !== c) { b._atvPintado = false; B(); }
if (!T) { R.innerHTML = '<p class="muted">Escolha a obra no alto da tela para ver os equipamentos dela.</p>'; return; }
var V = k().filter(S.ehAtiva), W = S.hojeLocal(), X = E(), Y = X ? F(V) : S.pintura(V, T, W), Z = b._bimSelecao ? q(b._bimSelecao.uid) : null, _ = Z ? r(Z.chave) : null;
U += '<div class="atv-p-sel"><b>' + (Z ? f(Z.nomeFicha || Z.tipo) : "Nenhuma peça selecionada") + "</b>";
if (!Z) U += '<p class="muted">Clique em uma peça do modelo para abrir ou criar a ficha dela.</p>';
else if (_) U += "<p>Ficha: " + f(_.nome) + '</p><div class="atv-bts"><button class="btn sm primary" data-a="ficha">Abrir a ficha</button><button class="btn sm ghost" data-a="soltar">Desligar da peça</button></div>';
else if (!Z.chave || Z.instavel) U += '<p class="atv-av">' + f(S.SEM_IDENTIDADE) + '</p><div class="atv-bts"><button class="btn sm" data-a="ficha">Criar ficha sem lugar no 3D</button></div>';
else U += '<div class="atv-bts"><button class="btn sm primary" data-a="ficha">Criar a ficha desta peça</button></div>' +
(V.length ? '<div class="field" style="margin-top:8px"><label for="atv-p-ligar">Ou ligar a uma ficha que já existe</label><select id="atv-p-ligar"><option value="">— escolha —</option>' + V.map(function (ba) { return '<option value="' + f(ba.id) + '">' + f(ba.nome + (ba.serie ? " · " + ba.serie : "")) + "</option>"; }).join("") + "</select></div>" : "");
U += '</div><div class="atv-bts"><button class="btn sm' + (V.length ? "" : " primary") + '" data-a="lote">Criar do modelo</button>' +
(V.length ? '<button class="btn sm' + (b._atvPintado ? "" : " primary") + '" data-a="cor" aria-pressed="' + !!b._atvPintado + '">' + (b._atvPintado ? "Tirar as cores" : X ? "Ver a manutenção no modelo" : "Ver a garantia no modelo") + "</button>" : "") + '<button class="btn sm" data-a="lista">Lista completa</button></div>';
if (V.length) {
if (b._manPorFicha) U += '<div class="atv-p-modo" role="group" aria-label="O que as cores mostram"><button data-a="modo" data-m="" aria-pressed="' + !X + '">Garantia</button><button data-a="modo" data-m="man" aria-pressed="' + X + '">Manutenção</button></div>';
U += '<ul class="atv-p-leg">' + (X ? ["atrasada", "proxima", "pendente", "emdia"] : ["vencida", "vencendo", "pendente", "vigente"]).map(function (ba) {
return "<li>" + '<i style="background:' + I(S.ESTADOS[X ? D[ba] : ba].cor) + '"></i>' + (X ? a.Manutencao : S).ESTADOS[ba].rotulo + ": <b>" + Y.contagem[ba] + "</b></li>"; }).join("") + (X && Y.semPlano ? "<li>Sem plano: <b>" + Y.semPlano + "</b></li>" : "") + "</ul>";
if (Y.semLugar) U += '<p class="muted">' + Y.semLugar + " sem lugar no 3D. Selecione a peça e ligue a ficha.</p>";
var $ = y();
U += '<ul class="atv-p-lista">' + (X ? L(V, Y.pior) : J(V, T, W)).map(function (ba) {
var ca = S.garantia(ba, T, W), da = z(ba, $), ea = X && Object.prototype.hasOwnProperty.call(Y.pior, ba.id) ? Y.pior[ba.id] : null;
var fa = X ? (ea ? I(S.ESTADOS[D[ea.x.estado]].cor) : "transparent") : I(S.ESTADOS[ca.estado].cor), ga = X ? (ea ? ea.plano.titulo + ": " + K(a.Manutencao.texto(ea.x)) : "Sem plano de manutenção") : S.textoGarantia(ca);
return '<li data-id="' + f(ba.id) + '"><i class="atv-p-cor" style="background:' + fa + '" aria-hidden="true"></i><div class="atv-p-tx"><b>' + f(ba.nome) + '</b><div class="muted">' + f(ga) + "</div>" +
(da.length ? '<div class="atv-av">' + (da.length === 1 ? "A peça não existe" : da.length + " peças não existem") + " com a mesma identidade nesta versão. Isso não quer dizer que saiu da obra.</div>" : "") + '</div><div class="atv-bts">' +
(da.length ? '<button class="btn sm" data-a="religar"' + (Z && !_ && Z.chave && !Z.instavel ? "" : ' disabled title="Selecione no 3D a peça que é este equipamento"') + ">Ligar à peça selecionada</button>" : "") +
(ba.chaves.length > da.length ? '<button class="btn sm ghost" data-a="ver">Ver no 3D</button>' : "") + '<button class="btn sm ghost" data-a="abrir">Ficha</button></div></li>';
}).join("") + "</ul>";
} else U += '<p class="muted">Nenhum equipamento registrado nesta obra.</p>';
R.innerHTML = U;
R.onclick = function (ba) {
var ca = ba.target.closest ? ba.target.closest("[data-a]") : null; if (!ca || ca.disabled) return;
var da = ca.getAttribute("data-a"), ea = ca.closest("li"), fa = ea && ea.getAttribute("data-id"), ga = b._bimSelecao && b._bimSelecao.uid;
if (da === "ficha") u(ga);
else if (da === "soltar") x(_.id, Z.chave);
else if (da === "lote") O();
else if (da === "cor") { if (b._atvPintado) { H(); M(); } else { G(); if (b._atvPintado) { try { BIM.enquadrarCasa(); } catch (ka) {} } } }
else if (da === "modo") { b._atvModo = ca.getAttribute("data-m"); if (b._atvPintado) G(true); else M(); var ha = R.querySelector('[data-a="modo"][data-m="' + b._atvModo + '"]'); if (ha) ha.focus(); }
else if (da === "lista") { if (!Auth.podeModulo("obras")) UI.toast("A lista completa é de quem tem o módulo Obras.", "erro"); else b.abrirAtivos(T.id); }
else if (da === "abrir") e().abrir(fa, { aoSalvar: v });
else if (da === "ver") N(fa);
else if (da === "religar") { var ia = e().achar(fa), ja = ia && z(ia); if (ja && ja.length) w(fa, ga, ja[0]); }
};
var aa = h("atv-p-ligar"); if (aa) aa.onchange = function () { if (aa.value) w(aa.value, b._bimSelecao.uid); };
}
function N(R) {
var S = e().achar(R); if (!S) return;
var T = l().filter(function (U) { return U.chave && S.chaves.indexOf(U.chave) >= 0; }).map(function (U) { return U.uid; });
if (!T.length) { UI.toast("A peça desta ficha não está no modelo aberto.", "erro"); return; }
try { BIM.selecionar(T); BIM.enquadrarUids(T); } catch (U) {}
C();
}
function O() {
var R = j(); if (!R) { UI.toast("Escolha a obra no alto da tela.", "erro"); return; }
var S = l(); if (!S.length) { UI.toast("Abra o modelo da obra primeiro.", "erro"); return; }
var T = d(), U = {}, V = T.candidatos(S.map(function (_) { return p(_, U); }), k(true)), W = V.grupos, X = [];
if (V.fora.semIdentidade) X.push(V.fora.semIdentidade + (V.fora.semIdentidade === 1 ? " peça ficou de fora porque veio" : " peças ficaram de fora porque vieram") + " sem identidade no IFC.");
if (V.fora.jaTemFicha) X.push(V.fora.jaTemFicha + (V.fora.jaTemFicha === 1 ? " peça já tem ficha." : " peças já têm ficha."));
if (!W.length) {
UI.modal("Criar fichas do modelo", "<p>Não encontrei equipamento novo neste modelo. Procuro bombas, reservatórios, climatização, quadros, louças, registros, luminárias, esquadrias e cobertura.</p>" + (X.length ? "<p>" + f(X.join(" ")) + "</p>" : "") +
"<p>Para registrar outra peça, selecione-a no 3D e crie a ficha dela.</p>", [{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
W.forEach(function (_) { _.modo = "uma-por-peca"; });
UI.modal("Criar fichas do modelo", "<p>Marque o que merece ficha em <b>" + f(R.nome) + '</b>. O que não reconheci com certeza vem desmarcado. Marca e modelo vêm do projeto: confira com o que foi instalado.</p><table class="tbl atv-lote"><thead><tr><th><span class="atv-sr">Criar</span></th><th>Equipamento</th><th>Peças</th><th>Fichas</th></tr></thead><tbody>' +
W.map(function (_, $) {
return '<tr><td><input type="checkbox" id="atv-l-' + $ + '" data-g="' + $ + '"' + (_.marcado ? " checked" : "") + '></td><td><label for="atv-l-' + $ + '"><b>' + f(_.nome) + '</b></label><div class="muted">' + f(T.rotulo(T.CATEGORIAS, _.categoria)) + (_.tipoNome ? " · " + f(_.tipoNome) : "") + (_.certeza ? "" : _.semNome ? " · confira se é equipamento" : " · reconhecido pelo nome") + "</div></td><td>" + _.pecas.length + "</td><td>" +
(_.pecas.length > 1 ? '<select data-m="' + $ + '" aria-label="Fichas de ' + f(_.nome) + '"><option value="uma-por-peca">Uma por peça</option><option value="uma-por-grupo">Uma para o grupo</option></select>' : "Uma") + "</td></tr>";
}).join("") + '</tbody></table><p id="atv-l-res" role="status"></p>' + (X.length ? '<p class="muted">' + f(X.join(" ")) + "</p>" : ""), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar fichas", classe: "primary", onClick: function () {
if (e().barrado([R.id])) return;
var _ = W.filter(function (aa) { return aa.marcado; }); _.forEach(function (aa) { aa.pecas = aa.pecas.map(function (ba) { var ca = []; try { ca = BIM.propriedades(ba.uid) || []; } catch (da) {} return T.daPeca(ba, ca); }); });
var $ = T.emLote(_, "uma-por-peca", { obraId: R.id, obraNome: R.nome, por: e().quem(), em: Util.agoraISO(), novoId: function () { return Util.uid("bia"); }, fichas: k(true) });
if (!$.length) { UI.toast("Marque ao menos um equipamento.", "erro"); return; }
if (Store.salvarVarios(g(), e().ENT, $) !== $.length) { UI.toast("O navegador recusou a gravação (armazenamento cheio ou bloqueado). Nenhuma ficha foi criada.", "erro"); return; }
UI.fecharModal(); UI.toast($.length === 1 ? "1 ficha criada." : $.length + " fichas criadas.", "ok"); v();
} }]);
var Y = h("modal-bg");
function Z() {
var _ = 0; W.forEach(function ($) { if ($.marcado) _ += $.modo === "uma-por-grupo" ? 1 : $.pecas.length; });
h("atv-l-res").innerHTML = _ ? "Vou criar <b>" + _ + "</b> ficha" + (_ === 1 ? "" : "s") + "." : "Nenhum equipamento marcado.";
}
Y.addEventListener("change", function (_) {
var $ = _.target.getAttribute("data-g"), aa = _.target.getAttribute("data-m");
if ($ !== null) W[+$].marcado = _.target.checked; if (aa !== null) W[+aa].modo = _.target.value;
Z();
});
Z();
}
b._atvPainel = function () { if (!i()) return; b._bimAbrirPainel("ativos"); M(); };
b._atvAoEscolher = function () { if (!i()) return; C(); if (s()) M(); };
b._atvAoCarregar = function () { if (!i()) return; if (b._atvPintado) G(true); else if (s()) M(); };
b._atvAcervo = function () { return i() ? k().filter(d().ehAtiva) : []; };
b._atvBalao = function (R, S) {
if (!i() || !S) return;
var T = m(S.uid), U = document.createElement("button"); U.className = "btn sm"; U.style.marginTop = "6px";
U.textContent = T && r(T.chave) ? "Ficha do equipamento" : "Criar ficha do equipamento";
U.onclick = function () { u(S.uid); }; R.appendChild(U);
};
function P(R) {
var S = b._manPorFicha ? b._manPorFicha([R]) : {}, T = S[R.id];
return T ? [{ id: "atv-man-p", rotulo: "Manutenção", leitura: true, valor: T.plano.titulo + ": " + K(a.Manutencao.texto(T.x)) }] : [];
}
var Q = b._bimPropsPeca;
if (Q) b._bimPropsPeca = function (R) {
var S = Q.apply(this, arguments);
if (!S || !S.secoes || !i() || !R) return S;
try {
var T = m(R.uid), U = T && r(T.chave), V = U && d().garantia(U, j(), d().hojeLocal());
S.secoes = S.secoes.concat([{ nome: "Equipamento", params: (U ? [{ id: "atv-nome-p", rotulo: "Nome", leitura: true, valor: U.nome }, { id: "atv-gar-p", rotulo: "Garantia", leitura: true, valor: d().textoGarantia(V) }].concat(P(U)) : [])
.concat([{ id: "atv-ficha-p", rotulo: "Ficha", tipo: "botao", rotuloBotao: U ? "Abrir ficha" : "Criar ficha", fn: function () { u(R.uid); } }]) }]);
} catch (W) {}
return S;
};
})(typeof window !== "undefined" ? window : this);
