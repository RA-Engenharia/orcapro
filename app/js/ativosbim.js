/*RA:2b1200a5231b8004dfd8ca9c131011e9:106e434113be6f06f18176d6b377615c*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined") return;
var b = a.Gestao;
var c = "ativos";
function d() { return a.Ativos; }
function e() { return b._atv; }
function f(Q) { return Util.esc(Q == null ? "" : String(Q)); }
function g() { return Auth.empresaId(); }
function h(Q) { return document.getElementById(Q); }
function i() { return !!(b._atvLigado && b._atvLigado() && e()); }
function j() { var Q = b._bimSel; if (!Q) return null; try { return Store.obter(g(), "obras", Q) || null; } catch (R) { return null; } }
function k(Q) { var R = b._bimSel; return !R ? [] : (Q ? e().todas() : e().fichas()).filter(function (S) { return S.obraId === R; }); }
function l() { try { return (a.BIM && BIM.elementos) || []; } catch (Q) { return []; } }
function m(Q) { var R = l(); for (var S = 0; S < R.length; S++) if (R[S].uid === Q) return R[S]; return null; }
function n(Q, R) {
var S = Q.famId + "|" + Q.tipoId; if (R && S in R) return R[S];
var T = null, U = null;
[a.FamiliasRA, a.FamiliaUI].forEach(function (V) { if (!T) try { T = (V && V.obter && V.obter(Q.famId, true)) || null; } catch (W) {} });
((T && T.tipos) || []).forEach(function (V) { if (V.id === Q.tipoId) U = V; });
if (R) R[S] = U; return U;
}
function o(Q, R) {
if (Q.mid === "edit" || (Q.familia && typeof Q.familia === "object")) {
var S = d().nativa(Q, Q.familia && Q.familia.famId ? n(Q.familia, R) : null);
S.uid = Q.uid; S.chave = Q.chave || ""; S.instavel = !!Q.chaveInstavel; S.tipo = Q.tipo || ""; S.pavimento = Q.pavimento || ""; S.ambiente = Q.ambiente || ""; return S;
}
return { uid: Q.uid, chave: Q.chave || "", instavel: !!Q.chaveInstavel, tipo: Q.tipo || "", nome: Q.nomeIfc || Q.nome || "", familia: Q.familia || "", tipoNome: "", pavimento: Q.pavimento || "", ambiente: Q.ambiente || "" };
}
function p(Q) {
var R = Q ? m(Q) : null; if (!R) return null;
var S = o(R), T = [];
try { T = BIM.propriedades(Q) || []; } catch (U) {}
return d().daPeca(S, T);
}
function q(Q) { if (!Q) return null; return k(true).filter(function (R) { return d().ehAtiva(R) && R.chaves && R.chaves.indexOf(Q) >= 0; })[0] || null; }
function r() { var Q = h("bim-drawer"), R = h("bim-ativos"); return !!(Q && R && Q.style.display !== "none" && R.style.display !== "none"); }
function s(Q) {
if (Store.salvar(g(), e().ENT, Q)) return true;
UI.toast("Não consegui gravar: o armazenamento do navegador recusou. Nada mudou.", "erro"); return false;
}
function t(Q) {
if (!b._bimSel) { UI.toast("Escolha a obra no alto da tela: a ficha é de uma obra.", "erro"); return; }
var R = p(Q); if (!R) { UI.toast("Selecione uma peça no modelo.", "erro"); return; }
var S = { aoSalvar: function () { u(); } }, T = q(R.chave);
if (T) { e().abrir(T.id, S); return; }
var U = d().categoriaDaPeca(R), V = { obraId: b._bimSel, nome: R.nomeFicha, categoria: U ? U.id : "outros", pavimento: R.pavimento, ambiente: R.ambiente, marca: R.marca, modelo: R.modelo, serie: R.serie, chaves: [] };
if (R.chave && !R.instavel) V.chaves = [R.chave]; else UI.toast(d().SEM_IDENTIDADE, "erro");
e().nova(V, S);
}
function u() { if (b._atvPintado) F(true); L(); try { if (b._bimSelecao && a.BimShell) BimShell.pintarProps(b._bimPropsPeca(b._bimSelecao)); } catch (Q) {} }
function v(Q, R, S) {
var T = p(R), U = e().achar(Q); if (!T || !U) { UI.toast(T ? "Ficha não encontrada." : "Selecione no 3D a peça que é este equipamento.", "erro"); return; }
if (e().barrado([U.obraId])) return;
if (S) { var V = d().desligar(U, S); if (!V.ok) { UI.toast(V.motivo, "erro"); return; } U = V.reg; }
var W = d().ligar(U, T.chave, k(true)); if (!W.ok) { UI.toast(W.motivo, "erro"); return; }
if (s(d().normalizar(d().evento(W.reg, S ? "ligada de novo" : "ligada ao modelo", e().quem(), T.nome || T.tipo, Util.agoraISO())))) { UI.toast("“" + U.nome + "” ligada a esta peça.", "ok"); u(); }
}
function w(Q, R) {
var S = e().achar(Q); if (!S || e().barrado([S.obraId])) return;
var T = d().desligar(S, R); if (!T.ok) { UI.toast(T.motivo, "erro"); return; }
if (s(d().normalizar(d().evento(T.reg, "desligada do modelo", e().quem(), "", Util.agoraISO())))) { UI.toast("Peça desligada. A ficha continua na lista.", "ok"); u(); }
}
function x() {
var Q = {}, R = {};
try { (BIM.modelos || []).forEach(function (S) { if (S.modeloId) Q[S.modeloId] = 1; }); } catch (S) {}
l().forEach(function (S) { if (S.chave) R[S.chave] = 1; Q[String(S.chave || "").split("::")[0]] = 1; });
return { abertos: Q, vivas: R };
}
function y(Q, R) {
R = R || x();
return (Q.chaves || []).filter(function (S) { return R.abertos[String(S).split("::")[0]] && !R.vivas[S]; });
}
var z = false;
function A() { if (!z) return; z = false; try { BIM.limparRaioX(); } catch (Q) {} }
function B() {
if (!b._atvPintado) return;
var Q = d().pintura(k(), j(), d().hojeLocal()).mapa, R = b._bimSelecao ? p(b._bimSelecao.uid) : null;
if (R && !Q[R.chave]) return;
try { z = BIM.raioXChaves(Object.keys(Q), false, true) > 0; } catch (S) {}
}
var C = { atrasada: "vencida", proxima: "vencendo", pendente: "pendente", emdia: "vigente" };
function D() { return b._atvModo === "man" && !!b._manPorFicha; }
function E(Q) {
var R = b._manPorFicha(Q), S = { mapa: {}, contagem: { atrasada: 0, proxima: 0, pendente: 0, emdia: 0 }, semPlano: 0, semLugar: 0, pior: R };
Q.filter(d().ehAtiva).forEach(function (T) {
if (!(T.chaves || []).length) S.semLugar++;
var U = Object.prototype.hasOwnProperty.call(R, T.id) ? R[T.id].x : null; if (!U) { S.semPlano++; return; }
S.contagem[U.estado]++; T.chaves.forEach(function (V) { S.mapa[V] = d().ESTADOS[C[U.estado]].cor; });
});
return S;
}
function F(Q) {
var R = D(), S = R ? E(k()) : d().pintura(k(), j(), d().hojeLocal()), T = [];
try { if (b._b4Estado && b._b4Estado().ativo) { b._b4Encerrar(); T.push("a simulação 4D"); } } catch (V) {}
if (b._bimTarSim) {
if (b._bimTarTimer) { clearInterval(b._bimTarTimer); b._bimTarTimer = null; }
b._bimTarPend = null; b._bimTarSim = null; b._bimTarData = null; T.push("o Cronograma 4D");
try { BIM.limpar4DTarefas(); } catch (V) {}
}
if (b._bimOrcPintado) { b._bimOrcDespintar(true); T.push("a cor do avanço"); }
A();
var U = 0; try { U = BIM.pintarChaves(S.mapa, c); } catch (V) {}
b._atvPintado = U > 0; B();
if (!U) { if (!Q) UI.toast(Object.keys(S.mapa).length ? "As peças destas fichas não estão no modelo aberto." : R ? "Nenhum equipamento com plano de manutenção está ligado a uma peça do modelo." : "Nenhuma ficha desta obra está ligada a uma peça do modelo.", "erro"); }
else if (!Q || T.length) UI.toast((R ? "Modelo pintado pela manutenção." : "Modelo pintado pela garantia.") + (T.length ? " Desliguei " + T.join(" e ") + ": a cor da cena é a mesma." : ""), "ok");
L();
}
function G() {
A(); if (!b._atvPintado) return; b._atvPintado = false;
try { if (BIM.donoDaPintura && BIM.donoDaPintura() === c) BIM.limparPintura(); } catch (Q) {}
}
b._atvDespintar = G;
function H(Q) { return "#" + ("000000" + Number(Q).toString(16)).slice(-6); }
function I(Q, R, S) {
var T = { vencida: 0, vencendo: 1, pendente: 2, vigente: 3 };
return Q.map(function (U) { var V = d().garantia(U, R, S); return { r: U, p: T[V.estado], ate: V.ate }; }).sort(function (U, V) { return U.p - V.p || (U.ate < V.ate ? -1 : U.ate > V.ate ? 1 : 0) || String(U.r.nome).localeCompare(String(V.r.nome), "pt-BR", { numeric: true }); }).map(function (U) { return U.r; });
}
function J(Q) { return Q.charAt(0).toLowerCase() + Q.slice(1); }
function K(Q, R) {
var S = {}; Object.keys(R).forEach(function (T, U) { S[T] = U; });
return Q.slice().sort(function (T, U) { var V = S[T.id], W = S[U.id]; return (V === undefined ? 1e9 : V) - (W === undefined ? 1e9 : W) || String(T.nome).localeCompare(String(U.nome), "pt-BR", { numeric: true }); });
}
function L() {
var Q = h("bim-ativos-corpo"); if (!Q || !i()) return;
var R = d(), S = j(), T = "";
if (b._atvPintado && BIM.donoDaPintura && BIM.donoDaPintura() !== c) { b._atvPintado = false; A(); }
if (!S) { Q.innerHTML = '<p class="muted">Escolha a obra no alto da tela para ver os equipamentos dela.</p>'; return; }
var U = k().filter(R.ehAtiva), V = R.hojeLocal(), W = D(), X = W ? E(U) : R.pintura(U, S, V), Y = b._bimSelecao ? p(b._bimSelecao.uid) : null, Z = Y ? q(Y.chave) : null;
T += '<div class="atv-p-sel"><b>' + (Y ? f(Y.nomeFicha || Y.tipo) : "Nenhuma peça selecionada") + "</b>";
if (!Y) T += '<p class="muted">Clique em uma peça do modelo para abrir ou criar a ficha dela.</p>';
else if (Z) T += "<p>Ficha: " + f(Z.nome) + '</p><div class="atv-bts"><button class="btn sm primary" data-a="ficha">Abrir a ficha</button><button class="btn sm ghost" data-a="soltar">Desligar da peça</button></div>';
else if (!Y.chave || Y.instavel) T += '<p class="atv-av">' + f(R.SEM_IDENTIDADE) + '</p><div class="atv-bts"><button class="btn sm" data-a="ficha">Criar ficha sem lugar no 3D</button></div>';
else T += '<div class="atv-bts"><button class="btn sm primary" data-a="ficha">Criar a ficha desta peça</button></div>' +
(U.length ? '<div class="field" style="margin-top:8px"><label for="atv-p-ligar">Ou ligar a uma ficha que já existe</label><select id="atv-p-ligar"><option value="">— escolha —</option>' + U.map(function (aa) { return '<option value="' + f(aa.id) + '">' + f(aa.nome + (aa.serie ? " · " + aa.serie : "")) + "</option>"; }).join("") + "</select></div>" : "");
T += '</div><div class="atv-bts"><button class="btn sm' + (U.length ? "" : " primary") + '" data-a="lote">Criar do modelo</button>' +
(U.length ? '<button class="btn sm' + (b._atvPintado ? "" : " primary") + '" data-a="cor" aria-pressed="' + !!b._atvPintado + '">' + (b._atvPintado ? "Tirar as cores" : W ? "Ver a manutenção no modelo" : "Ver a garantia no modelo") + "</button>" : "") + '<button class="btn sm" data-a="lista">Lista completa</button></div>';
if (U.length) {
if (b._manPorFicha) T += '<div class="atv-p-modo" role="group" aria-label="O que as cores mostram"><button data-a="modo" data-m="" aria-pressed="' + !W + '">Garantia</button><button data-a="modo" data-m="man" aria-pressed="' + W + '">Manutenção</button></div>';
T += '<ul class="atv-p-leg">' + (W ? ["atrasada", "proxima", "pendente", "emdia"] : ["vencida", "vencendo", "pendente", "vigente"]).map(function (aa) {
return "<li>" + '<i style="background:' + H(R.ESTADOS[W ? C[aa] : aa].cor) + '"></i>' + (W ? a.Manutencao : R).ESTADOS[aa].rotulo + ": <b>" + X.contagem[aa] + "</b></li>"; }).join("") + (W && X.semPlano ? "<li>Sem plano: <b>" + X.semPlano + "</b></li>" : "") + "</ul>";
if (X.semLugar) T += '<p class="muted">' + X.semLugar + " sem lugar no 3D. Selecione a peça e ligue a ficha.</p>";
var _ = x();
T += '<ul class="atv-p-lista">' + (W ? K(U, X.pior) : I(U, S, V)).map(function (aa) {
var ba = R.garantia(aa, S, V), ca = y(aa, _), da = W && Object.prototype.hasOwnProperty.call(X.pior, aa.id) ? X.pior[aa.id] : null;
var ea = W ? (da ? H(R.ESTADOS[C[da.x.estado]].cor) : "transparent") : H(R.ESTADOS[ba.estado].cor), fa = W ? (da ? da.plano.titulo + ": " + J(a.Manutencao.texto(da.x)) : "Sem plano de manutenção") : R.textoGarantia(ba);
return '<li data-id="' + f(aa.id) + '"><i class="atv-p-cor" style="background:' + ea + '" aria-hidden="true"></i><div class="atv-p-tx"><b>' + f(aa.nome) + '</b><div class="muted">' + f(fa) + "</div>" +
(ca.length ? '<div class="atv-av">' + (ca.length === 1 ? "A peça não existe" : ca.length + " peças não existem") + " com a mesma identidade nesta versão. Isso não quer dizer que saiu da obra.</div>" : "") + '</div><div class="atv-bts">' +
(ca.length ? '<button class="btn sm" data-a="religar"' + (Y && !Z && Y.chave && !Y.instavel ? "" : ' disabled title="Selecione no 3D a peça que é este equipamento"') + ">Ligar à peça selecionada</button>" : "") +
(aa.chaves.length > ca.length ? '<button class="btn sm ghost" data-a="ver">Ver no 3D</button>' : "") + '<button class="btn sm ghost" data-a="abrir">Ficha</button></div></li>';
}).join("") + "</ul>";
} else T += '<p class="muted">Nenhum equipamento registrado nesta obra.</p>';
Q.innerHTML = T;
Q.onclick = function (aa) {
var ba = aa.target.closest ? aa.target.closest("[data-a]") : null; if (!ba || ba.disabled) return;
var ca = ba.getAttribute("data-a"), da = ba.closest("li"), ea = da && da.getAttribute("data-id"), fa = b._bimSelecao && b._bimSelecao.uid;
if (ca === "ficha") t(fa);
else if (ca === "soltar") w(Z.id, Y.chave);
else if (ca === "lote") N();
else if (ca === "cor") { if (b._atvPintado) { G(); L(); } else { F(); if (b._atvPintado) { try { BIM.enquadrarCasa(); } catch (ja) {} } } }
else if (ca === "modo") { b._atvModo = ba.getAttribute("data-m"); if (b._atvPintado) F(true); else L(); var ga = Q.querySelector('[data-a="modo"][data-m="' + b._atvModo + '"]'); if (ga) ga.focus(); }
else if (ca === "lista") { if (!Auth.podeModulo("obras")) UI.toast("A lista completa é de quem tem o módulo Obras.", "erro"); else b.abrirAtivos(S.id); }
else if (ca === "abrir") e().abrir(ea, { aoSalvar: u });
else if (ca === "ver") M(ea);
else if (ca === "religar") { var ha = e().achar(ea), ia = ha && y(ha); if (ia && ia.length) v(ea, fa, ia[0]); }
};
var $ = h("atv-p-ligar"); if ($) $.onchange = function () { if ($.value) v($.value, b._bimSelecao.uid); };
}
function M(Q) {
var R = e().achar(Q); if (!R) return;
var S = l().filter(function (T) { return T.chave && R.chaves.indexOf(T.chave) >= 0; }).map(function (T) { return T.uid; });
if (!S.length) { UI.toast("A peça desta ficha não está no modelo aberto.", "erro"); return; }
try { BIM.selecionar(S); BIM.enquadrarUids(S); } catch (T) {}
B();
}
function N() {
var Q = j(); if (!Q) { UI.toast("Escolha a obra no alto da tela.", "erro"); return; }
var R = l(); if (!R.length) { UI.toast("Abra o modelo da obra primeiro.", "erro"); return; }
var S = d(), T = {}, U = S.candidatos(R.map(function (Z) { return o(Z, T); }), k(true)), V = U.grupos, W = [];
if (U.fora.semIdentidade) W.push(U.fora.semIdentidade + (U.fora.semIdentidade === 1 ? " peça ficou de fora porque veio" : " peças ficaram de fora porque vieram") + " sem identidade no IFC.");
if (U.fora.jaTemFicha) W.push(U.fora.jaTemFicha + (U.fora.jaTemFicha === 1 ? " peça já tem ficha." : " peças já têm ficha."));
if (!V.length) {
UI.modal("Criar fichas do modelo", "<p>Não encontrei equipamento novo neste modelo. Procuro bombas, reservatórios, climatização, quadros, louças, registros, luminárias, esquadrias e cobertura.</p>" + (W.length ? "<p>" + f(W.join(" ")) + "</p>" : "") +
"<p>Para registrar outra peça, selecione-a no 3D e crie a ficha dela.</p>", [{ texto: "Entendi", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
return;
}
V.forEach(function (Z) { Z.modo = "uma-por-peca"; });
UI.modal("Criar fichas do modelo", "<p>Marque o que merece ficha em <b>" + f(Q.nome) + '</b>. O que não reconheci com certeza vem desmarcado. Marca e modelo vêm do projeto: confira com o que foi instalado.</p><table class="tbl atv-lote"><thead><tr><th><span class="atv-sr">Criar</span></th><th>Equipamento</th><th>Peças</th><th>Fichas</th></tr></thead><tbody>' +
V.map(function (Z, _) {
return '<tr><td><input type="checkbox" id="atv-l-' + _ + '" data-g="' + _ + '"' + (Z.marcado ? " checked" : "") + '></td><td><label for="atv-l-' + _ + '"><b>' + f(Z.nome) + '</b></label><div class="muted">' + f(S.rotulo(S.CATEGORIAS, Z.categoria)) + (Z.tipoNome ? " · " + f(Z.tipoNome) : "") + (Z.certeza ? "" : Z.semNome ? " · confira se é equipamento" : " · reconhecido pelo nome") + "</div></td><td>" + Z.pecas.length + "</td><td>" +
(Z.pecas.length > 1 ? '<select data-m="' + _ + '" aria-label="Fichas de ' + f(Z.nome) + '"><option value="uma-por-peca">Uma por peça</option><option value="uma-por-grupo">Uma para o grupo</option></select>' : "Uma") + "</td></tr>";
}).join("") + '</tbody></table><p id="atv-l-res" role="status"></p>' + (W.length ? '<p class="muted">' + f(W.join(" ")) + "</p>" : ""), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar fichas", classe: "primary", onClick: function () {
if (e().barrado([Q.id])) return;
var Z = V.filter(function ($) { return $.marcado; }); Z.forEach(function ($) { $.pecas = $.pecas.map(function (aa) { var ba = []; try { ba = BIM.propriedades(aa.uid) || []; } catch (ca) {} return S.daPeca(aa, ba); }); });
var _ = S.emLote(Z, "uma-por-peca", { obraId: Q.id, obraNome: Q.nome, por: e().quem(), em: Util.agoraISO(), novoId: function () { return Util.uid("bia"); }, fichas: k(true) });
if (!_.length) { UI.toast("Marque ao menos um equipamento.", "erro"); return; }
if (Store.salvarVarios(g(), e().ENT, _) !== _.length) { UI.toast("O navegador recusou a gravação (armazenamento cheio ou bloqueado). Nenhuma ficha foi criada.", "erro"); return; }
UI.fecharModal(); UI.toast(_.length === 1 ? "1 ficha criada." : _.length + " fichas criadas.", "ok"); u();
} }]);
var X = h("modal-bg");
function Y() {
var Z = 0; V.forEach(function (_) { if (_.marcado) Z += _.modo === "uma-por-grupo" ? 1 : _.pecas.length; });
h("atv-l-res").innerHTML = Z ? "Vou criar <b>" + Z + "</b> ficha" + (Z === 1 ? "" : "s") + "." : "Nenhum equipamento marcado.";
}
X.addEventListener("change", function (Z) {
var _ = Z.target.getAttribute("data-g"), $ = Z.target.getAttribute("data-m");
if (_ !== null) V[+_].marcado = Z.target.checked; if ($ !== null) V[+$].modo = Z.target.value;
Y();
});
Y();
}
b._atvPainel = function () { if (!i()) return; b._bimAbrirPainel("ativos"); L(); };
b._atvAoEscolher = function () { if (!i()) return; B(); if (r()) L(); };
b._atvAoCarregar = function () { if (!i()) return; if (b._atvPintado) F(true); else if (r()) L(); };
b._atvAcervo = function () { return i() ? k().filter(d().ehAtiva) : []; };
b._atvBalao = function (Q, R) {
if (!i() || !R) return;
var S = m(R.uid), T = document.createElement("button"); T.className = "btn sm"; T.style.marginTop = "6px";
T.textContent = S && q(S.chave) ? "Ficha do equipamento" : "Criar ficha do equipamento";
T.onclick = function () { t(R.uid); }; Q.appendChild(T);
};
function O(Q) {
var R = b._manPorFicha ? b._manPorFicha([Q]) : {}, S = R[Q.id];
return S ? [{ id: "atv-man-p", rotulo: "Manutenção", leitura: true, valor: S.plano.titulo + ": " + J(a.Manutencao.texto(S.x)) }] : [];
}
var P = b._bimPropsPeca;
if (P) b._bimPropsPeca = function (Q) {
var R = P.apply(this, arguments);
if (!R || !R.secoes || !i() || !Q) return R;
try {
var S = m(Q.uid), T = S && q(S.chave), U = T && d().garantia(T, j(), d().hojeLocal());
R.secoes = R.secoes.concat([{ nome: "Equipamento", params: (T ? [{ id: "atv-nome-p", rotulo: "Nome", leitura: true, valor: T.nome }, { id: "atv-gar-p", rotulo: "Garantia", leitura: true, valor: d().textoGarantia(U) }].concat(O(T)) : [])
.concat([{ id: "atv-ficha-p", rotulo: "Ficha", tipo: "botao", rotuloBotao: T ? "Abrir ficha" : "Criar ficha", fn: function () { t(Q.uid); } }]) }]);
} catch (V) {}
return R;
};
})(typeof window !== "undefined" ? window : this);
