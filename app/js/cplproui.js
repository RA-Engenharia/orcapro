/*RA:f03d1bda0135db7ec37d626b88e6d016:d7fec9c4ce3979c68cacf4ba43f03e7f*/
(function (a) {
"use strict";
if (typeof a.Gestao === "undefined") return;
var b = a.Gestao, c = b.ui, d = a.Modulo, e = a.Cplpro, f = a.CplproRegras, g = a.CplproFluxo, h = a.CplproDocs, i = a.CplproTpl, j = a.CplproHab, k = a.CplproPreparo, l = a.CplproOrgao;
var m = "cplpro_processos";
var n = "cplpro_papeis";
var o = "cplpro_modelos";
var p = "cplpro_orgao";
var q = "cplpro";
var r = 60 * 1024 * 1024;
var s = ["concorrência", "pregão", "concurso", "leilão", "diálogo competitivo"];
function t() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
function u(Ac) { return Util.esc(Ac == null ? "" : String(Ac)); }
function v(Ac) { return Array.isArray(Ac) ? Ac : []; }
function w(Ac) { return Ac === null || Ac === undefined || (typeof Ac === "string" && Ac.replace(/\s/g, "") === ""); }
function x(Ac) { return JSON.parse(JSON.stringify(Ac)); }
function y(Ac) { return (Ac < 10 ? "0" : "") + Ac; }
function z() { var Ac = new Date(); return Ac.getFullYear() + "-" + y(Ac.getMonth() + 1) + "-" + y(Ac.getDate()); }
function A() { var Ac = new Date(); return z() + "T" + y(Ac.getHours()) + ":" + y(Ac.getMinutes()) + ":" + y(Ac.getSeconds()); }
function B(Ac) { var Bc = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(Ac || "")); return Bc ? Bc[3] + "/" + Bc[2] + "/" + Bc[1] : "—"; }
function C(Ac) { var Bc = String(Ac || ""); return B(Bc) + (Bc.length > 10 ? " " + Bc.substring(11, 16) : ""); }
function D(Ac) { return typeof Ac === "number" ? Util.fmtMoeda(Ac) : "—"; }
function E(Ac, Bc) { return typeof Ac === "number" ? Util.fmtNum(Ac, Bc == null ? 2 : Bc) : "—"; }
function F(Ac) { var Bc = document.getElementById(Ac); if (!Bc || String(Bc.value).replace(/\s/g, "") === "") return null; var Cc = g.num(Bc.value); return Cc; }
var G = 8000;
var H = {}, I = null, J = null;
var K = ["id", "doc", "passo", "i", "tipo", "acao", "pessoa", "lic"];
function L(Ac) { var Bc = {}; Ac = Ac || {}; K.forEach(function (Cc) { Bc[Cc] = Ac[Cc]; }); return Bc; }
function M() { var Ac = new Date(); return y(Ac.getHours()) + ":" + y(Ac.getMinutes()); }
function N(Ac, Bc) {
var Cc = null; try { Cc = Y(); } catch (Ec) { Cc = null; }
var Dc = Bc ? K.map(function (Ec) { return Bc[Ec]; }).filter(function (Ec) { return Ec !== undefined && Ec !== null && Ec !== ""; }).join(",") : "";
return Ac + "|" + Dc + "|" + (Cc ? Cc.id : "");
}
function O(Ac, Bc) {
var Cc = Ac && Ac.nextSibling;
while (Cc && Cc.getAttribute && Cc.getAttribute("data-cpl-retorno") === Bc) { var Dc = Cc.nextSibling; if (Cc.parentNode) Cc.parentNode.removeChild(Cc); Cc = Dc; }
}
function P(Ac, Bc, Cc) {
if (!Ac || !Ac.parentNode || typeof document === "undefined") return null;
O(Ac, Cc);
var Dc = Bc.ok === true ? "ok" : (Bc.ok === false ? "erro" : "info");
var Ec = document.createElement("span");
Ec.className = "cpl-retorno cpl-retorno-" + Dc;
Ec.setAttribute("role", "status"); Ec.setAttribute("aria-live", "polite");
Ec.setAttribute("data-cpl-retorno", Cc || "");
var Fc = String(Bc.msg === null || Bc.msg === undefined ? "" : Bc.msg).replace(/\s+$/, "").replace(/\.$/, "");
var Gc = document.createElement("span"); Gc.className = "cpl-retorno-ic"; Gc.setAttribute("aria-hidden", "true");
Gc.textContent = Dc === "ok" ? "\u2714" : (Dc === "erro" ? "\u2716" : "\u2139");
var Hc = document.createElement("span"); Hc.className = "cpl-retorno-txt";
Hc.textContent = Fc + (Dc === "ok" ? " às " + (Bc.hora || M()) : "");
Ec.appendChild(Gc); Ec.appendChild(document.createTextNode(" ")); Ec.appendChild(Hc);
if (Bc.corrigir && Bc.corrigir.passo) {
var Ic = document.createElement("button"); Ic.type = "button"; Ic.className = "btn sm cpl-retorno-corrigir";
Ic.setAttribute("data-gacao", "cpl-corrigir"); Ic.setAttribute("data-passo", Bc.corrigir.passo);
Ic.setAttribute("data-campo", Bc.corrigir.campo || ""); Ic.setAttribute("data-item", Bc.corrigir.item === undefined || Bc.corrigir.item === null ? "" : Bc.corrigir.item);
Ic.textContent = "Corrigir";
Ec.appendChild(document.createTextNode(" ")); Ec.appendChild(Ic);
}
Ac.parentNode.insertBefore(Ec, Ac.nextSibling);
if (Dc !== "erro") {
setTimeout(function () {
if (Ec.parentNode) Ec.parentNode.removeChild(Ec);
if (H[Cc] && H[Cc].el === Ec) delete H[Cc];
}, Math.max(0, G - (Date.now() - (Bc.t || Date.now()))));
}
return Ec;
}
function Q(Ac, Bc) {
Bc = Bc || {};
var Cc = Ac && Ac.dataset ? Ac.dataset : {}, Dc = Ac && Ac.getAttribute ? (Ac.getAttribute("data-gacao") || "") : "";
var Ec = N(Dc, Cc), Fc = null;
try { Fc = Y(); } catch (Hc) { Fc = null; }
var Gc = { nome: Dc, ds: L(Cc), ok: Bc.ok === true ? true : (Bc.ok === false ? false : null), msg: Bc.msg, corrigir: Bc.corrigir || null, hora: M(), t: Date.now(), procId: Fc ? Fc.id : null };
H[Ec] = Gc;
Gc.el = P(Ac, Gc, Ec);
return Gc.el;
}
function R(Ac, Bc, Cc) {
if (!I) return;
var Dc = I.chave, Ec = Bc === "ok" ? true : ((Bc === "erro" || Bc === "aviso") ? false : null);
var Fc = { nome: I.nome, ds: I.ds, ok: Ec, msg: Ac, corrigir: Cc || null, hora: M(), t: Date.now(), procId: I.procId };
H[Dc] = Fc;
if (I.botao && document.body.contains(I.botao)) Fc.el = P(I.botao, Fc, Dc);
}
function S() {
var Ac = null; try { Ac = Y(); } catch (Bc) { Ac = null; }
Object.keys(H).forEach(function (Bc) {
var Cc = H[Bc];
if (Cc.ok !== false && Date.now() - Cc.t > G) { delete H[Bc]; return; }
if (Cc.procId && (!Ac || Ac.id !== Cc.procId)) return;
var Dc = document.querySelectorAll('[data-gacao="' + Cc.nome + '"]'), Ec = null, Fc;
for (Fc = 0; Fc < Dc.length && !Ec; Fc++) {
var Gc = Dc[Fc], Hc = Gc.dataset || {}, Ic = true;
K.forEach(function (Kc) { if ((Cc.ds[Kc] || "") !== (Hc[Kc] || "")) Ic = false; });
if (Ic && Gc.tagName === "BUTTON" && !/cpl-retorno-corrigir/.test(Gc.className || "")) Ec = Gc;
}
if (!Ec) return;
var Jc = Ec.nextSibling;
if (Jc && Jc.getAttribute && Jc.getAttribute("data-cpl-retorno") === Bc) return;
Cc.el = P(Ec, Cc, Bc);
});
}
var T = { "cpl-obra": 1, "cpl-aba-lista": 1, "cpl-aba-papeis": 1, "cpl-aba-modelos": 1, "cpl-aba-orgao": 1, "cpl-aba-precos": 1, "cpl-pp-item": 1, "cpl-pp-proc": 1, "cpl-voltar": 1, "cpl-abrir": 1, "cpl-aba": 1, "cpl-passo": 1, "cpl-ir-atual": 1, "cpl-corrigir": 1, "cpl-porque": 1, "cpl-painel": 1, "cpl-ir-usuarios": 1, "cpl-doc-previa": 1 };
function U(Ac, Bc) {
if (T[Ac]) return;
Bc = Bc || {};
var Cc = J && J.gacao === Ac && Date.now() - J.t < 1500 ? J.el : null;
if (Cc && Cc.tagName !== "BUTTON") Cc = null;
var Dc = null; try { Dc = Y(); } catch (Fc) { Dc = null; }
var Ec = N(Ac, Bc);
I = { nome: Ac, ds: L(Bc), botao: Cc, chave: Ec, procId: Dc ? Dc.id : null };
delete H[Ec]; if (Cc) O(Cc, Ec);
}
if (typeof document !== "undefined" && !b._cplRetornoLig) {
b._cplRetornoLig = true;
document.addEventListener("click", function (Ac) {
var Bc = Ac.target && Ac.target.closest ? Ac.target.closest("[data-gacao]") : null;
if (Bc) J = { gacao: Bc.getAttribute("data-gacao"), el: Bc, t: Date.now() };
}, true);
}
function V(Ac, Bc, Cc) {
if (Bc === "erro") {
var Dc = Ac; Ac = g.msgUsuario(Ac);
if (Ac !== String(Dc) && typeof console !== "undefined" && console.error) console.error("[CPLPRO] erro técnico escondido do usuário:", Dc);
}
if (typeof UI !== "undefined") UI.toast(Ac, Bc || "ok");
try { R(Ac, Bc || "ok", Cc); } catch (Ec) {}
}
b._cplView = b._cplView || "lista";
b._cplId = b._cplId || "";
b._cplPasso = b._cplPasso || "demanda";
b._cplAba = b._cplAba || "passos";
b._cplObra = b._cplObra || "";
b._cplFoco = null;
b._cplFonteTipo = b._cplFonteTipo || {};
function W() { return v(c.lista(m)); }
function X(Ac) { return Ac ? Store.obter(t(), m, Ac) : null; }
function Y() { return X(b._cplId); }
function Z() {
var Ac = (typeof Auth !== "undefined" && Auth.usuario && Auth.usuario()) || {};
return { id: Ac.usuarioId || Ac.id || Ac.email || "conta", nome: (typeof Auth !== "undefined" && Auth.nome && Auth.nome()) || Ac.nome || Ac.email || "", gestor: typeof Auth === "undefined" || !Auth.papel || Auth.papel() !== "usuario" };
}
function _() { return g.papeisDe(Z(), c.lista(n)); }
function $() { return Z().nome; }
function aa(Ac) { return { nome: $(), papel: Ac }; }
function ba(Ac) { return v(c.lista("obras")).filter(function (Bc) { return Bc.id === Ac; })[0] || null; }
function ca() { return null; }
function da(Ac) {
if (!Ac || !Ac.orcamentoId) return null;
var Bc = []; try { Bc = Store.listarOrcamentos(t()); } catch (Cc) { Bc = []; }
return v(Bc).filter(function (Cc) { return Cc.id === Ac.orcamentoId; })[0] || null;
}
function ea(Ac) {
if (!Ac) return null;
try { return Orcamento.calcular(Ac); } catch (Bc) { return null; }
}
function fa(Ac) { return Ac && Ac.modo ? Ac.modo : undefined; }
function ga(Ac) {
if (!Ac) return null;
return { total: Ac.precoVenda, linhas: Ac.linhas.map(function (Bc) { return { item: Bc.numero, descricao: Bc.descricao, un: Bc.unidade, qtd: Bc.quantidade, unitario: Bc.precoUnit, total: Bc.precoTotal }; }) };
}
function ha(Ac) {
var Bc = da(Ac), Cc = ea(Bc), Dc = Cc ? g.pesquisar(Ac, Cc.linhas, fa(Cc)) : null;
var Ec = (typeof Empresa !== "undefined") ? Empresa : null, Fc = null;
try { Fc = Ec && Ec.logo ? Ec.logo() : null; } catch (Hc) { Fc = null; }
try { var Gc = La(); if (Gc.timbrado && l.timbradoOk(Gc.timbrado)) Fc = Gc.timbrado; } catch (Hc) {}
return { orgao: { nome: Ec && Ec.nomeDoc ? Ec.nomeDoc() : "", logoHtml: Fc ? '<img src="' + Fc + '" alt="logo" style="max-height:70px">' : "" },
orc: Cc ? { total: Cc.precoVenda, custoDireto: Cc.custoDireto } : null, pesquisa: Dc, prazo: g.prazo(Ac), hoje: z() };
}
function ia(Ac) { return g.pode(_(), Ac); }
function ja(Ac) { return g.motivoSemPermissao(_(), Ac); }
function ka(Ac) {
try { return g.exigir(_(), Ac); } catch (Bc) { V(Bc.message || String(Bc), "erro"); return null; }
}
function la(Ac, Bc) {
var Cc = ka(Bc); if (!Cc) return null;
if (!g.editavel(Ac)) { V(g.motivoTravado(Ac), "erro"); return null; }
return Cc;
}
function ma(Ac) {
g.normalizar(Ac);
var Bc = Store.salvar(t(), m, Ac);
if (!Bc) { V("Não consegui gravar o processo. Nada foi alterado.", "erro"); return null; }
return Bc;
}
function na(Ac, Bc, Cc) {
var Dc = Y(); if (!Dc) return false;
var Ec = la(Dc, Cc || g.ACAO_DO_PASSO[Ac]); if (!Ec) return false;
var Fc = x(Dc), Gc;
try { Gc = Bc(Fc); } catch (Hc) { V(Hc.message || String(Hc), "erro", { passo: Ac, campo: Hc && Hc.campo ? Hc.campo : "" }); return false; }
if (!Gc) { V("Nada mudou.", "info"); return false; }
g.soltarConferencia(Fc, Ac);
g.registrar(Fc, "editar:" + Ac, Gc.antes, Gc.depois, aa(Ec), A());
return !!ma(Fc);
}
function oa(Ac) {
var Bc = null; try { Bc = e.progresso(Ac); } catch (Dc) { Bc = null; }
var Cc = null;
if (Bc) e.PASSOS.forEach(function (Dc) { var Ec = Bc.passos[Dc.id]; if (!Cc && Dc.id !== "minuta" && Dc.id !== "conformidade" && Ec && Ec.pendencias && Ec.pendencias.length && Ec.pendencias[0].corrigir) Cc = Ec.pendencias[0].corrigir; });
return Cc || { passo: "minuta", campo: "" };
}
function pa(Ac, Bc) {
var Cc = oa(Ac);
return (Cc.passo === "minuta" && Bc.length) ? { passo: "orgao", campo: Bc[0].cadastroId } : Cc;
}
function qa(Ac, Bc) { b._cplPasso = Ac; b._cplAba = "passos"; b._cplView = "proc"; b._cplFoco = Bc || null; }
function ra(Ac, Bc, Cc, Dc) {
var Ec = Cc ? ' <span class="cpl-conf" title="Esta regra ainda precisa ser conferida pelo jurídico do órgão">conferir</span>' : "";
Ec += ' <button type="button" class="btn sm ghost cpl-pq" data-gacao="cpl-porque" data-regra="' + u(Ac || "") + '" data-fonte="' + u(Bc || "") + '" data-conferir="' + (Cc ? "1" : "") + '" data-titulo="' + u(Dc || "") + '">Por quê?</button>';
return Ec;
}
function sa(Ac, Bc, Cc) { return '<div class="field"' + (Cc ? ' data-foco-bloco="' + u(Cc) + '"' : "") + "><label>" + Ac + "</label>" + Bc + "</div>"; }
function ta(Ac, Bc) {
var Cc = k && Ac ? k.seloSistema(Ac, Bc) : null;
if (!Cc) return "";
var Dc = "Preenchido pelo sistema" + (Cc.arquivo ? " a partir de «" + Cc.arquivo + "»" : "") + (Cc.regra ? ". " + Cc.regra : "") + ". Se você editar, o selo sai.";
return ' <span class="cpl-selo-sist" title="' + u(Dc) + '">sugerido pelo sistema — confira</span>';
}
function ua(Ac, Bc) { return Ac ? "" : ' disabled title="' + u(Bc || "") + '"'; }
function va(Ac, Bc, Cc, Dc) { return '<button type="button" class="btn ' + (Dc || "") + '" data-gacao="' + Bc + '"' + (Cc || "") + ">" + Ac + "</button>"; }
function wa(Ac, Bc, Cc) {
return (Cc === null ? "" : '<option value="">' + u(Cc || "—") + "</option>") + Ac.map(function (Dc) {
var Ec = Array.isArray(Dc) ? Dc[0] : Dc, Fc = Array.isArray(Dc) ? Dc[1] : Dc;
return '<option value="' + u(Ec) + '"' + (String(Ec) === String(Bc) ? " selected" : "") + ">" + u(Fc) + "</option>";
}).join("");
}
function xa(Ac, Bc, Cc) {
return Ac.map(function (Dc) {
var Ec = Array.isArray(Dc) ? Dc[0] : Dc, Fc = Array.isArray(Dc) ? Dc[1] : Dc;
return '<option value="' + u(Cc + "||" + Ec) + '"' + (String(Ec) === String(Bc) ? " selected" : "") + ">" + u(Fc) + "</option>";
}).join("");
}
function ya(Ac) { var Bc = String(Ac == null ? "" : Ac), Cc = Bc.indexOf("||"); return Cc < 0 ? { ctx: "", v: Bc } : { ctx: Bc.slice(0, Cc), v: Bc.slice(Cc + 2) }; }
function za(Ac) { return Ac === true ? "sim" : (Ac === false ? "nao" : ""); }
function Aa(Ac) { return Ac === "sim" ? true : (Ac === "nao" ? false : null); }
function Ba(Ac, Bc, Cc, Dc) {
return '<select id="' + Ac + '" data-foco="' + u(Cc || Ac) + '"' + (Dc || "") + '><option value="">— escolha —</option><option value="sim"' + (Bc === true ? " selected" : "") + '>Sim</option><option value="nao"' + (Bc === false ? " selected" : "") + ">Não</option></select>";
}
function Ca(Ac) {
if (!Ac.length) return "";
return '<div class="cpl-pends" role="list">' + Ac.map(function (Bc, Cc) {
return '<div class="cpl-pend" role="listitem"><span>' + u(Bc.msg) + "</span>" +
'<button type="button" class="btn sm" data-gacao="cpl-corrigir" data-passo="' + u(Bc.corrigir.passo) + '" data-campo="' + u(Bc.corrigir.campo) + '" data-item="' + u(Bc.corrigir.item === undefined ? "" : Bc.corrigir.item) + '">Corrigir</button></div>';
}).join("") + "</div>";
}
function Da(Ac) {
var Bc = Math.max(0, Math.min(100, Ac || 0));
return '<div class="cpl-barra" role="progressbar" aria-valuenow="' + Bc + '" aria-valuemin="0" aria-valuemax="100"><div style="width:' + Bc + '%"></div></div>';
}
function Ea(Ac) {
var Bc = { rascunho: "neutro", devolvido: "erro", em_analise_juridica: "info", com_ressalvas: "alerta", parecer_favoravel: "ok", publicado: "ok" };
return d.pilula(g.STATUS_ROTULO[Ac] || Ac, Bc[Ac] || "neutro");
}
b.renderCplpro = function () {
if (!e || !f || !g || !h) return b._moduloNaoCarregado("CPLPRO — Licitação do órgão", "js/cplpro.js");
var Ac = c.lista("obras");
var Bc;
if (b._cplView === "proc" && Y()) Bc = Ua(Y());
else {
if (b._cplView === "proc") { b._cplView = "lista"; b._cplId = ""; }
Bc = b._cplView === "precos" && typeof a.PrecosPubUI !== "undefined" ? Ha(Ac) : b._cplView === "papeis" ? Ka(Ac) : (b._cplView === "modelos" ? Ta(Ac) : (b._cplView === "orgao" ? Pa(Ac) : Ja(Ac)));
}
return Bc;
};
function Fa(Ac) {
var Bc = [{ id: "lista", rotulo: "Processos", attrs: 'data-gacao="cpl-aba-lista"' }, { id: "papeis", rotulo: "Pessoas e papéis", attrs: 'data-gacao="cpl-aba-papeis"' }, { id: "orgao", rotulo: "Órgão", attrs: 'data-gacao="cpl-aba-orgao"' }];
if (ia("gerenciar_modelos")) Bc.push({ id: "modelos", rotulo: "Modelos do órgão", attrs: 'data-gacao="cpl-aba-modelos"' });
if (typeof a.PrecosPubUI !== "undefined") Bc.push({ id: "precos", rotulo: "Preços públicos", attrs: 'data-gacao="cpl-aba-precos"' });
return d.abas(Bc.map(function (Cc) { return { id: Cc.id, rotulo: Cc.rotulo, ativa: Cc.id === Ac, attrs: Cc.attrs }; }));
}
function Ga(Ac, Bc, Cc) {
return d.cab({
iconeHtml: c.svg("cplpro", 22), titulo: "CPLPRO — Licitação do órgão", sub: Bc,
obraHtml: '<select id="cpl-obra" data-gacao="cpl-obra" aria-label="Obra">' + c.optsRec(Ac, "nome", b._cplObra, "Todas as obras") + "</select>",
acoes: [va("Painel da CPL", "cpl-painel")],
primariaHtml: ia("criar_processo") ? va("+ Novo processo", "cpl-novo", "", "primary") : '<button type="button" class="btn primary" data-gacao="cpl-novo" disabled title="' + u(ja("criar_processo")) + '">+ Novo processo</button>'
});
}
function Ha(Ac) {
return Ga(Ac, "Pesquisa de preços públicos e atas para adesão") + Fa("precos") + a.PrecosPubUI.html() + Ia();
}
function Ia() {
var Ac = a.PrecosPubUI, Bc = Ac && Ac.pesquisa ? Ac.pesquisa() : null;
if (!Bc || !Bc.mantidos.length) return "";
var Cc = W().filter(function (Kc) { return Kc.status !== "publicado"; });
if (!Cc.length) return d.secao({ titulo: "Usar no processo", corpoHtml: d.aviso({ tom: "info", titulo: "Não há processo em andamento.", texto: "Crie um processo para levar estes preços ao passo de pesquisa." }) });
var Dc = Ac.alvo ? Ac.alvo() : null;
var Ec = Cc.filter(function (Kc) { return Kc.id === b._cplId; })[0] || Cc.filter(function (Kc) { return Dc && Kc.id === Dc.proc; })[0] || Cc[0];
var Fc = da(Ec), Gc = ea(Fc), Hc = [];
if (Gc) { var Ic = g.pesquisar(Ec, Gc.linhas, fa(Gc)); Gc.linhas.forEach(function (Kc, Lc) { if (!Ic.avaliacoes[Lc].comBase) Hc.push(Kc); }); }
var Jc = '<p class="muted" style="font-size:12.5px;margin-top:0">Leva os <b>' + Bc.mantidos.length + ' preço(s) aceitos</b> (sem os descartados) para as fontes do item escolhido, como «contratação similar». Cada fonte guarda órgão, link, data do registro, <b>data da consulta</b> e a <b>regra de descarte</b>. Clicar de novo não duplica.</p>' +
'<div class="cpl-form"><div class="field"><label>Processo</label><select id="cpl-pp-proc" data-gacao="cpl-pp-proc">' + Cc.map(function (Kc) { return '<option value="' + u(Kc.id) + '"' + (Kc.id === Ec.id ? " selected" : "") + ">" + u(g.codigoDe(Kc) + " — " + String(Kc.objeto || "(sem objeto)").substring(0, 60)) + "</option>"; }).join("") + "</select></div>" +
'<div class="field"><label>Item da pesquisa (sem base oficial)</label><select id="cpl-pp-item">' + Hc.map(function (Kc) { return '<option value="' + u(Kc.numero) + '"' + (Dc && String(Dc.item) === String(Kc.numero) ? " selected" : "") + ">" + u(Kc.numero + " — " + String(Kc.descricao).substring(0, 60) + " (" + Kc.unidade + ")") + "</option>"; }).join("") + "</select></div>" +
'<div class="field"><label>Fator de atualização (índice)</label><input id="cpl-pp-fator" inputmode="decimal" style="width:100px" value="1,0000"></div></div>' +
'<p class="muted" style="font-size:12px">O regulamento exige índice de atualização nas contratações similares. 1,0000 = sem atualização (registros recentes); para atualizar, calcule o fator em «Reajustar por índice» e informe aqui. Só entram preços na mesma unidade do item.</p>' +
(Hc.length ? '<div class="cpl-acoes">' + va("Usar no processo", "cpl-pp-usar", "", "primary") + "</div>" : d.aviso({ tom: "alerta", titulo: "O processo não tem item sem base oficial.", texto: "Todos os itens já têm base (SINAPI/SICRO) ou o processo ainda não tem orçamento." }));
return d.secao({ titulo: "Usar no processo", corpoHtml: Jc });
}
function Ja(Ac) {
var Bc = W().filter(function (Mc) { return !b._cplObra || Mc.obraId === b._cplObra; });
var Cc = Bc.filter(function (Mc) { return Mc.sigiloso !== false; }).length;
var Dc = Bc.filter(function (Mc) { return ["rascunho", "devolvido", "parecer_favoravel", "com_ressalvas"].indexOf(Mc.status) >= 0; }).length;
var Ec = Bc.filter(function (Mc) { return Mc.status === "em_analise_juridica"; }).length;
var Fc = Bc.filter(function (Mc) { return Mc.status === "publicado"; }).length;
var Gc = Bc.filter(function (Mc) { return Mc.status !== "publicado" && e.progresso(Mc).pendencias.length > 0; }).length;
var Hc = 0, Ic = 0;
Bc.forEach(function (Mc) {
if (Mc.sigiloso === false) { var Nc = ea(da(Mc)); if (Nc) { Hc += Nc.precoVenda; Ic++; } }
});
var Jc = Ga(Ac, Bc.length + " processo(s)" + (b._cplObra ? " nesta obra" : " · todas as obras"));
var Kc = _();
Jc += Fa("lista");
if (!Kc.length) Jc += d.aviso({ tom: "alerta", titulo: "Você ainda não tem perfil no CPLPRO.", texto: "Peça ao administrador do órgão para definir o seu em «Pessoas e papéis». Sem perfil, nenhuma ação é liberada." });
Jc += d.kpis([
{ rotulo: "Em preparo", valor: Dc, sub: "ainda não foram ao jurídico", tom: "info" },
{ rotulo: "No jurídico", valor: Ec, sub: "aguardando parecer (art. 53)", tom: Ec ? "alerta" : "" },
{ rotulo: "Publicados", valor: Fc, tom: "pos" },
{ rotulo: "Com pendência", valor: Gc, sub: "falta algo para avançar", tom: Gc ? "alerta" : "" },
{ rotulo: "Valor estimado", valor: Ic ? D(Hc) : "—", sub: Cc ? "só processos não sigilosos (" + Cc + " sigiloso(s) fora da soma)" : (Ic ? "soma dos orçamentos de referência" : "sem processo com orçamento"), id: "cpl-kpi-valor" }
]);
if (!Bc.length) {
return Jc + d.secao({ corpoHtml: d.vazio({ icone: "documentos", titulo: "Nenhum processo de licitação ainda", texto: "O processo guia os 10 passos da fase preparatória, da demanda à publicação do edital.",
acaoHtml: ia("criar_processo") ? va("Novo processo", "cpl-novo", "", "primary") : '<span class="muted">Seu perfil não cria processos.</span>' }) });
}
Bc.sort(function (Mc, Nc) { return String(Nc.atualizadoEm || "") < String(Mc.atualizadoEm || "") ? -1 : 1; });
var Lc = '<table class="tbl" id="cpl-tab-proc"><thead><tr><th>CÓDIGO</th><th>OBJETO</th><th>SECRETARIA</th><th>PASSO</th><th>SITUAÇÃO</th><th class="num">VALOR ESTIMADO</th><th></th></tr></thead><tbody>' +
Bc.map(function (Mc) {
var Nc = g.passoAtual(Mc), Oc = e.progresso(Mc), Pc;
if (Mc.sigiloso !== false) Pc = d.pilula("sigiloso", "neutro");
else { var Qc = ea(da(Mc)); Pc = Qc ? D(Qc.precoVenda) : "—"; }
return "<tr><td><b>" + u(g.codigoDe(Mc)) + "</b></td><td>" + u(String(Mc.objeto || "(sem objeto)").substring(0, 110)) + "</td><td>" + u(Mc.secretaria || "—") + "</td><td>" +
(Mc.status === "publicado" ? "Publicado" : "<b>" + Nc.ordem + ".</b> " + u(Nc.nome)) + Da(Oc.geral) + "</td><td>" + Ea(Mc.status) +
(Mc.status !== "publicado" && Oc.pendencias.length ? " " + d.pilula(Oc.pendencias.length + " pendência(s)", "alerta") : "") + '</td><td class="num">' + Pc + '</td><td>' +
va("Abrir", "cpl-abrir", ' data-id="' + u(Mc.id) + '"', "sm") + "</td></tr>";
}).join("") + "</tbody></table>";
return Jc + d.secao({ titulo: "Processos", corpoHtml: Lc });
}
function Ka(Ac) {
var Bc = Ga(Ac, "Pessoas e papéis");
Bc += Fa("papeis");
if (!ia("gerenciar_logins")) {
return Bc + d.secao({ corpoHtml: d.vazio({ icone: "usuarios", titulo: "Só o administrador do órgão define os papéis", texto: ja("gerenciar_logins") }) });
}
var Cc = Z(), Dc = v(c.lista("equipe")).filter(function (Hc) { return Hc.ativo !== false; });
var Ec = [{ id: Cc.id, nome: Cc.nome || "Titular da conta", titular: true }];
Dc.forEach(function (Hc) { if (Hc.id !== Cc.id) Ec.push({ id: Hc.id, nome: Hc.nome || Hc.email || Hc.id, email: Hc.email || Hc.login || "" }); });
var Fc = c.lista(n);
var Gc = '<p class="mod-sub" style="margin:0 0 12px">Os logins são criados no módulo Usuários; aqui você diz o que cada pessoa faz no processo. A mesma pessoa pode ter mais de um perfil. ' +
va("Abrir Usuários", "cpl-ir-usuarios", "", "sm") + "</p>";
Gc += '<table class="tbl" id="cpl-tab-papeis"><thead><tr><th>PESSOA</th>' + Object.keys(f.PAPEIS).map(function (Hc) { return '<th class="num" title="' + u(f.PAPEIS[Hc].nome) + '">' + u(f.PAPEIS[Hc].nome) + "</th>"; }).join("") + "<th></th></tr></thead><tbody>" +
Ec.map(function (Hc) {
var Ic = g.papeisDe({ id: Hc.id, gestor: !!Hc.titular }, Fc);
return "<tr><td><b>" + u(Hc.nome) + "</b>" + (Hc.titular ? ' <span class="muted">(titular)</span>' : (Hc.email ? '<div class="muted">' + u(Hc.email) + "</div>" : "")) + "</td>" +
Object.keys(f.PAPEIS).map(function (Jc) {
var Kc = Hc.titular && Jc === "admin_orgao";
return '<td class="num"><input type="checkbox" data-pap-pessoa="' + u(Hc.id) + '" data-pap="' + Jc + '" aria-label="' + u(f.PAPEIS[Jc].nome) + '"' + (Ic.indexOf(Jc) >= 0 ? " checked" : "") + (Kc ? ' disabled title="O titular sempre administra os logins do órgão"' : "") + "></td>";
}).join("") + "<td>" + va("Salvar", "cpl-pap-salvar", ' data-pessoa="' + u(Hc.id) + '" data-nome="' + u(Hc.nome) + '"', "sm") + "</td></tr>";
}).join("") + "</tbody></table>";
Gc += '<p class="muted" style="margin:12px 0 0">' + Object.keys(f.PAPEIS).map(function (Hc) { return "<b>" + u(f.PAPEIS[Hc].nome) + ":</b> " + u(f.PAPEIS[Hc].acoes.map(function (Ic) { return f.ACOES_ROTULO[Ic] || Ic; }).join(", ")); }).join(" · ") + "</p>";
return Bc + d.secao({ titulo: "Quem faz o quê", corpoHtml: Gc });
}
function La() { var Ac = null; try { Ac = Store.obter(t(), p, l.ID); } catch (Bc) { Ac = null; } return Ac ? l.novo(Ac) : l.novo(); }
function Ma() { return { orgao: La(), processos: W(), agora: A() }; }
function Na(Ac) {
var Bc = La(), Cc = l.paraEdital(Bc), Dc = (Ac && Ac.edital) || {}, Ec = [];
Object.keys(l.ORIGEM_NO_CADASTRO).forEach(function (Fc) {
if (Fc === "cadastroProprio" && !(Dc.cadastro === "proprio" || Bc.cadastro === "proprio")) return;
if (!h.campoAplica(Fc, Ac || {})) return;
var Gc = ""; h.CAMPOS.forEach(function (Hc) { if (Hc.id === Fc) Gc = Hc.rotulo; });
if (Gc && w(Dc[Fc]) && w(Cc[Fc])) Ec.push({ id: Fc, cadastroId: l.ORIGEM_NO_CADASTRO[Fc], rotulo: Gc });
});
return Ec;
}
function Oa() {
var Ac = W(), Bc = 0;
Ac.forEach(function (Cc, Dc) {
if (!g.editavel(Cc)) return;
var Ec = k.aplicarPadroes(Cc, { orgao: La(), processos: Ac, agora: A(), semNumero: true });
if (!Ec.mudou) return;
g.registrar(Ec.p, "padroes_orgao", null, "cadastro do órgão atualizado: " + (Ec.preenchidos + Ec.atualizados) + " campo(s)", { nome: $(), papel: "admin_orgao" }, A());
var Fc = ma(Ec.p); if (Fc) { Ac[Dc] = Fc; Bc++; }
});
return Bc;
}
function Pa(Ac) {
var Bc = Ga(Ac, "Cadastro do órgão") + Fa("orgao");
var Cc = La(), Dc = ia("gerenciar_orgao"), Ec = Dc ? "" : " disabled", Fc = l.faltantes(Cc);
var Gc = '<p class="mod-sub" style="margin:0 0 12px">Cadastre <b>uma vez</b> os dados administrativos do órgão. Eles entram em <b>todo processo</b> (edital, TR e contrato) com o selo <span class="cpl-selo-sist">sugerido — confira</span>; o que a pessoa editar num processo o sistema não sobrescreve.</p>';
if (!Dc) Gc += d.aviso({ tom: "info", titulo: "Só leitura.", texto: ja("gerenciar_orgao") });
Gc += Fc.length
? d.aviso({ tom: "alerta", titulo: Fc.length + " dado(s) do órgão ainda em branco", texto: Fc.map(function (Jc) { return Jc.rotulo; }).join("; ") + ". Enquanto faltarem, as minutas saem com [PREENCHER]." })
: d.aviso({ tom: "ok", titulo: "Cadastro do órgão completo.", texto: "Todo documento usa estes dados." });
var Hc = [], Ic = {};
l.CAMPOS.forEach(function (Jc) { if (!Ic[Jc.grupo]) { Ic[Jc.grupo] = []; Hc.push(Jc.grupo); } Ic[Jc.grupo].push(Jc); });
Gc += '<div class="cpl-form" id="cpl-f-orgao">' + Hc.map(function (Jc) {
return "<h4>" + u(Jc) + "</h4>" + Ic[Jc].map(function (Kc) {
var Lc = Cc[Kc.id] == null ? "" : Cc[Kc.id], Mc;
if (Kc.tipo === "select") Mc = '<select id="cpl-org-' + Kc.id + '"' + Ec + ">" + wa(Kc.opcoes, Lc, "— escolha —") + "</select>";
else Mc = '<input id="cpl-org-' + Kc.id + '" value="' + u(Lc) + '"' + (Kc.dica ? ' placeholder="' + u(Kc.dica) + '"' : "") + Ec + ">";
return sa(u(Kc.rotulo) + (Kc.obrig ? " *" : ""), Mc, Kc.id);
}).join("");
}).join("") + "</div>";
Gc += "<h4>Timbrado</h4>" + (Cc.timbrado ? '<p><img id="cpl-org-timbrado-img" src="' + u(Cc.timbrado) + '" alt="timbrado do órgão" style="max-height:90px;max-width:100%"></p>' : '<p class="muted" id="cpl-org-timbrado-vazio">Sem timbrado: os documentos saem com o logo da Empresa (Configurações), se houver.</p>') +
'<input type="file" id="cpl-org-timbrado-arq" accept="image/png,image/jpeg,image/webp" hidden>' +
'<div class="cpl-acoes">' + va(Cc.timbrado ? "Trocar o timbrado" : "Escolher imagem do timbrado", "cpl-org-timbrado", Ec, "") + (Cc.timbrado ? " " + va("Remover o timbrado", "cpl-org-timbrado-remover", Ec, "") : "") + "</div>";
Gc += '<div class="cpl-acoes">' + va("Salvar cadastro do órgão", "cpl-org-salvar", Ec, "primary") + "</div>";
return Bc + d.secao({ titulo: "Cadastro do órgão", corpoHtml: Gc });
}
function Qa(Ac, Bc) {
var Cc = new FileReader();
Cc.onerror = function () { Bc(null); };
Cc.onload = function () {
var Dc = new Image();
Dc.onerror = function () { Bc(null); };
Dc.onload = function () {
var Ec = [[1100, 0.88], [800, 0.75], [600, 0.6]], Fc, Gc = null;
for (Fc = 0; Fc < Ec.length && !Gc; Fc++) {
var Hc = Math.min(Dc.width, Ec[Fc][0]), Ic = Math.round(Dc.height * (Hc / Dc.width));
var Jc = document.createElement("canvas"); Jc.width = Hc; Jc.height = Ic;
var Kc = Jc.getContext("2d"); Kc.drawImage(Dc, 0, 0, Hc, Ic);
var Lc = Ac.type === "image/png" ? Jc.toDataURL("image/png") : Jc.toDataURL("image/jpeg", Ec[Fc][1]);
if (Lc.length <= 600000) Gc = Lc;
}
Bc(Gc);
};
Dc.src = Cc.result;
};
Cc.readAsDataURL(Ac);
}
function Ra(Ac) {
if (!ka("gerenciar_orgao")) return;
if (!/^image\//.test(Ac.type || "")) { V("O timbrado precisa ser uma imagem (PNG ou JPEG).", "erro"); return; }
Qa(Ac, function (Bc) {
if (!Bc || !l.timbradoOk(Bc)) { V("Não consegui usar essa imagem como timbrado. Tente um PNG ou JPEG menor.", "erro"); return; }
var Cc = La(); Cc.timbrado = Bc; Cc.atualizadoEm = A();
if (!Store.salvar(t(), p, Cc)) { V("Não consegui gravar o timbrado.", "erro"); return; }
V("Timbrado do órgão salvo.", "ok"); App.render();
});
}
function Sa(Ac) { return v(c.lista(o)).filter(function (Bc) { return Bc.id === Ac; })[0] || null; }
function Ta(Ac) {
var Bc = Ga(Ac, "Modelos do órgão");
Bc += Fa("modelos");
if (!ia("gerenciar_modelos")) {
return Bc + d.secao({ corpoHtml: d.vazio({ icone: "documentos", titulo: "Só o administrador do órgão importa os modelos", texto: ja("gerenciar_modelos") }) });
}
var Cc = '<input type="file" id="cpl-mod-arq" accept=".docx" hidden>';
Cc += '<p class="mod-sub" style="margin:0 0 12px">O texto das minutas é da procuradoria do órgão. Importe o seu modelo em Word (.docx) e escreva, onde o sistema deve entrar com o dado do processo, o campo entre chaves duplas, por exemplo <code>{{objeto}}</code>. Ao gerar, o sistema troca os campos <b>dentro do seu arquivo</b>, sem mexer na formatação. Tipo sem modelo do órgão usa o modelo padrão da casa.</p>';
Cc += '<table class="tbl" id="cpl-tab-modelos"><thead><tr><th>DOCUMENTO</th><th>MODELO EM USO</th><th>CAMPOS</th><th></th></tr></thead><tbody>' + i.TIPOS_ORDEM.map(function (Dc) {
var Ec = Sa(Dc), Fc = i.TIPOS[Dc].nome;
var Gc = Ec ? d.pilula("do órgão", "ok") + ' <span class="muted">' + u(Ec.nome) + " · " + u(B(Ec.importadoEm)) + (Ec.importadoPor ? " · " + u(Ec.importadoPor) : "") + "</span>" : d.pilula("padrão da casa", "neutro");
var Hc = Ec ? u(v(Ec.campos).length) + " campo(s)" + (v(Ec.desconhecidos).length ? " " + d.pilula(v(Ec.desconhecidos).length + " desconhecido(s): " + v(Ec.desconhecidos).join(", "), "alerta") : "") : "—";
return '<tr data-tipo="' + Dc + '"><td><b>' + u(Fc) + "</b></td><td>" + Gc + "</td><td>" + Hc + "</td><td>" +
va(Ec ? "Trocar o modelo" : "Importar modelo (.docx)", "cpl-mod-escolher", ' data-tipo="' + Dc + '"', "sm") + " " + va("Baixar exemplo", "cpl-mod-exemplo", ' data-tipo="' + Dc + '"', "sm") +
(Ec ? " " + va("Baixar o do órgão", "cpl-mod-baixar", ' data-tipo="' + Dc + '"', "sm") + " " + va("Remover", "cpl-mod-remover", ' data-tipo="' + Dc + '"', "sm") : "") + "</td></tr>";
}).join("") + "</tbody></table>";
Cc += '<h3 style="margin-top:16px">Campos disponíveis</h3><table class="tbl" id="cpl-tab-campos"><thead><tr><th>CAMPO</th><th>O QUE ENTRA</th><th>EXEMPLO</th></tr></thead><tbody>' +
h.CAMPOS_MODELO.map(function (Dc) { return "<tr><td><code>{{" + u(Dc.id) + "}}</code></td><td>" + u(Dc.rotulo) + "</td><td>" + u(Dc.exemplo) + "</td></tr>"; }).join("") + "</tbody></table>";
Cc += '<p class="muted" style="margin:12px 0 0">Campo sem valor no processo sai como <b>[PREENCHER: …]</b> em vermelho. Campo que o sistema não conhece sai como <b>[CAMPO DESCONHECIDO: …]</b>. O valor estimado só entra depois do julgamento, quando o orçamento é sigiloso (art. 24). O arquivo fica neste aparelho; a ficha do modelo sincroniza com a conta.</p>';
return Bc + d.secao({ titulo: "Modelos de documento do órgão", corpoHtml: Cc });
}
function Ua(Ac) {
var Bc = c.lista("obras"), Cc = ba(Ac.obraId), Dc = e.progresso(Ac), Ec = g.passoAtual(Ac), Fc = g.editavel(Ac);
var Gc = [{ id: "passos", rotulo: "Passos" }];
if (Ac.status === "publicado") Gc.push({ id: "propostas", rotulo: "Propostas" });
Gc.push({ id: "historico", rotulo: "Histórico" });
if (b._cplAba === "propostas" && Ac.status !== "publicado") b._cplAba = "passos";
var Hc = d.cab({
iconeHtml: c.svg("cplpro", 22), titulo: "Processo " + g.codigoDe(Ac), sub: (Ac.objeto ? String(Ac.objeto).substring(0, 90) : "(sem objeto)") + " · " + (Ac.secretaria || "sem secretaria"),
obraHtml: '<span class="cpl-obra-fixa" id="cpl-obra-fixa">' + u(Cc ? Cc.nome : "Sem obra vinculada") + "</span>",
acoes: [va("Voltar aos processos", "cpl-voltar"), Ac.status !== "publicado" ? va("Ir ao passo " + Ec.ordem, "cpl-ir-atual") : ""],
primariaHtml: Ea(Ac.status)
});
if (!e.fluxoJuridico.podePublicar(Ac)) {
Hc += '<div class="cpl-faixa" id="cpl-faixa-minuta" role="status"><b>Minuta — sujeita a parecer jurídico (art. 53 da Lei 14.133).</b> Esta faixa sai quando houver parecer favorável.</div>';
}
if (!Fc) Hc += d.aviso({ tom: "info", titulo: g.motivoTravado(Ac) });
if (Ac.preparo && Ac.preparo.resumo && b._cplAba === "passos") Hc += bc(Ac);
Hc += d.abas(Gc.map(function (Nc) { return { id: Nc.id, rotulo: Nc.rotulo, ativa: Nc.id === b._cplAba, attrs: 'data-gacao="cpl-aba" data-aba="' + Nc.id + '"' }; }));
if (b._cplAba === "historico") return Hc + Ib(Ac);
if (b._cplAba === "propostas") return Hc + pb(Ac);
var Ic = '<nav class="cpl-trilho" aria-label="Passos do processo"><div class="cpl-onde" id="cpl-onde">Você está no passo <b>' + Ec.ordem + "</b> de 10</div><ol>" + e.PASSOS.map(function (Nc) {
var Oc = Dc.passos[Nc.id], Pc = Nc.id === b._cplPasso;
return '<li class="cpl-tr' + (Pc ? " ativo" : "") + (Oc.conferido ? " feito" : "") + '"><button type="button" data-gacao="cpl-passo" data-passo="' + Nc.id + '"' + (Pc ? ' aria-current="step"' : "") + ">" +
'<span class="cpl-n">' + Nc.ordem + '</span><span class="cpl-t">' + u(Nc.nome) + '</span><span class="cpl-p">' + Oc.pct + "%" + (Oc.conferido ? " conferido" : "") + "</span></button></li>";
}).join("") + "</ol></nav>";
var Jc = b._cplPasso, Kc = Dc.passos[Jc];
var Lc = '<div class="cpl-passo" id="cpl-passo" data-passo="' + Jc + '">' + '<h2>' + (e.PASSOS.filter(function (Nc) { return Nc.id === Jc; })[0].ordem) + ". " + u(e.PASSOS.filter(function (Nc) { return Nc.id === Jc; })[0].nome) + "</h2>";
Lc += Ca(Kc.pendencias);
var Mc = { demanda: Wa, acervo: Xa, quantitativos: Za, etp: $a, riscos: ab, orcamento: bb, tr: ib, parametros: jb, minuta: nb, conformidade: ob }[Jc];
Lc += Mc(Ac, Kc, Fc);
Lc += Va(Ac, Jc, Kc, Fc);
Lc += "</div>";
return Hc + '<div class="cpl-layout">' + Ic + Lc + "</div>";
}
function Va(Ac, Bc, Cc, Dc) {
var Ec = g.ACAO_DO_PASSO[Bc], Fc = ia(Ec), Gc = !Fc ? ja(Ec) : (!Dc ? g.motivoTravado(Ac) : (Cc.pct < 100 ? "Ainda há " + Cc.pendencias.length + " pendência(s)." : ""));
if (Cc.conferido) {
var Hc = Ac.passos[Bc];
return '<div class="cpl-conferi ok"><span>Conferido' + (Hc.conferidoPor ? " por " + u(Hc.conferidoPor) : "") + (Hc.conferidoEm ? " em " + u(C(Hc.conferidoEm)) : "") + ".</span> " + va("Desfazer conferência", "cpl-desconferir", ' data-passo="' + Bc + '"' + ua(Fc && Dc, Fc ? g.motivoTravado(Ac) : ja(Ec)), "sm") + "</div>";
}
var Ic = Fc && Dc && Cc.pct >= 100;
return '<div class="cpl-conferi"><span>' + (Cc.pct >= 100 ? "Tudo preenchido neste passo." : "Faltam itens neste passo.") + "</span> " + va("Conferi este passo", "cpl-conferir", ' data-passo="' + Bc + '"' + ua(Ic, Gc), "primary") + "</div>";
}
function Wa(Ac, Bc, Cc) {
var Dc = Cc && ia("editar_dfd") ? "" : " disabled";
var Ec = Object.keys(f.TIPOS_OBJETO).map(function (Ic) { return [Ic, f.TIPOS_OBJETO[Ic].nome]; });
var Fc = e.sugerirTipoObjeto(Ac.objeto || "");
var Gc = c.lista("obras");
var Hc = '<div class="cpl-form" id="cpl-f-demanda">';
Hc += sa("Secretaria requisitante *" + ta(Ac, "secretaria"), '<input id="cpl-secretaria" data-foco="secretaria" value="' + u(Ac.secretaria || "") + '"' + Dc + ">", "secretaria");
Hc += sa("Responsável pela demanda", '<input id="cpl-requisitante" value="' + u(Ac.requisitante || "") + '"' + Dc + ">");
Hc += sa("Objeto (descreva por inteiro) *" + ta(Ac, "objeto"), '<textarea id="cpl-objeto" rows="4" data-foco="objeto"' + Dc + ">" + u(Ac.objeto || "") + "</textarea>", "objeto");
Hc += sa("Tipo de objeto *" + ta(Ac, "tipoObjeto"), '<select id="cpl-tipo" data-foco="tipoObjeto"' + Dc + ">" + wa(Ec, Ac.tipoObjeto, "— escolha —") + "</select>" +
(Fc.length && Fc[0].tipo !== Ac.tipoObjeto ? '<div class="cpl-sug">Sugestão pelo texto: <b>' + u(f.TIPOS_OBJETO[Fc[0].tipo].nome) + "</b> " + va("Aceitar", "cpl-aceitar-tipo", ' data-tipo="' + Fc[0].tipo + '"' + Dc, "sm") +
ra("O texto do objeto contém: «" + Fc[0].termos.join("», «") + "».", "Biblioteca RA de tipos de objeto (palavras-chave) — o sistema sugere e a pessoa confirma.", false, "Tipo de objeto") + "</div>" : ""), "tipoObjeto");
Hc += sa("Justificativa da necessidade (interesse público) *" + ta(Ac, "justificativa"), '<textarea id="cpl-justificativa" rows="4" data-foco="justificativa"' + Dc + ">" + u(Ac.justificativa || "") + "</textarea>", "justificativa");
Hc += sa("Previsão no plano de contratações anual (PCA) *", '<input id="cpl-pca" data-foco="pca" placeholder="Ex.: item 12 do PCA 2027, ou a justificativa da ausência" value="' + u(Ac.pca || "") + '"' + Dc + ">" +
ra("A fase preparatória deve se compatibilizar com o plano de contratações anual, sempre que elaborado.", "Lei 14.133/2021, art. 18, caput (e art. 12, VII)", false, "PCA"), "pca");
Hc += sa("Prazo desejado", '<input id="cpl-prazoDesejado" type="date" value="' + u(Ac.prazoDesejado || "") + '"' + Dc + ">");
Hc += sa("Há recurso federal? *", Ba("cpl-recursoFederal", Ac.recursoFederal, "recursoFederal", Dc) +
ra("Com recursos da União valem as regras federais de pesquisa de preços.", "Lei 14.133/2021, art. 23, §2º (regulamento federal); Decreto Municipal SP 62.100/2022, art. 28, §2º", true, "Recurso federal"), "recursoFederal");
Hc += sa("O orçamento será sigiloso? *", Ba("cpl-sigiloso", Ac.sigiloso, "sigiloso", Dc) + ra("Escolha explícita, sem padrão. Sim liga a trava de vazamento do valor estimado nos documentos públicos.", "Lei 14.133/2021, art. 24", true, "Sigilo do orçamento"), "sigiloso");
Hc += sa("Obra", '<select id="cpl-obraProc" data-foco="obraId"' + Dc + ">" + c.optsRec(Gc, "nome", Ac.obraId, "— sem obra —") + "</select> " + va("Criar obra", "cpl-criar-obra", Dc, "sm"), "obraId");
Hc += '</div><div class="cpl-acoes">' + va("Salvar demanda", "cpl-salvar-demanda", Dc, "primary") + "</div>";
return Hc;
}
function Xa(Ac, Bc, Cc) {
var Dc = Cc && ia("editar_acervo") ? "" : " disabled";
var Ec = v(Ac.documentos), Fc = Ec.filter(function (Kc) { return !Kc.superadoPor; }), Gc = Ec.filter(function (Kc) { return Kc.superadoPor; });
var Hc = Object.keys(f.ACERVO_TIPOS).map(function (Kc) { return [Kc, f.ACERVO_TIPOS[Kc].nome]; });
var Ic = '<input type="file" id="cpl-arq" multiple hidden><input type="file" id="cpl-pasta" webkitdirectory multiple hidden>';
Ic += '<input type="file" id="cpl-preparo-pasta" webkitdirectory multiple hidden>';
Ic += '<div class="cpl-acoes">' + va("Montar tudo a partir da pasta", "cpl-preparo-escolher", Dc, "primary") + va("Escolher arquivos", "cpl-add-arq", Dc) + va("Escolher uma pasta", "cpl-add-pasta", Dc) + '<span class="muted" id="cpl-acervo-status"></span></div>' +
'<p class="muted">«Montar tudo» lê a pasta inteira (memorial, planilha, cronograma, projetos), preenche os passos que dá para deduzir e marca cada campo como <b>sugerido pelo sistema — confira</b>. Nada fica «conferido» sem você, e o que você editar o sistema não sobrescreve.</p>';
var Jc = e.checklistAcervo(Ac);
if (!Ac.tipoObjeto) Ic += d.aviso({ tom: "alerta", titulo: "Escolha o tipo de objeto no passo 1 para ver o que o acervo precisa ter." });
else {
Ic += "<h3>O que o processo precisa × o que já tem</h3>" + '<table class="tbl" id="cpl-chk-acervo"><thead><tr><th>EXIGÊNCIA</th><th>PARA QUÊ</th><th>TEM</th><th></th></tr></thead><tbody>' +
Jc.map(function (Kc) {
return '<tr data-foco="' + u(Kc.exigencia) + '"><td><b>' + u(Kc.nome) + "</b></td><td>" + u(Kc.porque) + "</td><td>" + (Kc.tem.length ? Kc.tem.map(function (Lc) { var Mc = Ec.filter(function (Nc) { return Nc.id === Lc; })[0]; return u(Mc ? Mc.nome : Lc); }).join("<br>") : "—") + "</td><td>" +
(Kc.situacao === "ok" ? d.pilula("tem", "ok") : d.pilula("falta", "alerta")) + "</td></tr>";
}).join("") + "</tbody></table>";
}
Ic += "<h3>Documentos do acervo (" + Fc.length + " vigentes)</h3>";
if (!Ec.length) Ic += d.vazio({ icone: "documentos", titulo: "Nenhum arquivo no acervo", texto: "Escolha os arquivos ou a pasta do projeto: o sistema calcula o SHA-256 de cada um e sugere o tipo pelo nome." });
else {
Ic += '<table class="tbl" id="cpl-tab-acervo"><thead><tr><th>ARQUIVO</th><th>TIPO</th><th>REV.</th><th>CONFIANÇA</th><th>SHA-256</th><th></th></tr></thead><tbody>' + Fc.map(function (Kc) {
return "<tr><td>" + u(Kc.nome) + (Kc.origem ? '<div class="muted">' + u(Kc.origem) + "</div>" : "") + '</td><td><select data-gacao="cpl-doc-tipo" aria-label="Tipo do arquivo"' + Dc + ">" + xa(Hc, Kc.tipo, Kc.id) + "</select>" +
(Kc.porConteudo ? ' <span class="pill info cpl-conteudo" title="O nome do arquivo não bastou: o sistema leu as páginas 1 e 2 do PDF">pelo conteúdo</span>' : "") +
ra(Kc.motivo, Kc.porConteudo ? "Classificado pelo texto das páginas 1 e 2 do PDF (frases do carimbo, regras da casa); a pessoa confirma ou troca." : "Classificação pelo nome do arquivo (regras da casa); a pessoa pode trocar.", false, "Tipo do arquivo") + "</td><td>" + u(Kc.revisao || "—") + "</td><td>" + d.pilula(Kc.confianca === "alta" ? "alta" : (Kc.confianca === "media" ? "média" : (Kc.confianca === "manual" ? "manual" : "baixa")), Kc.confianca === "alta" || Kc.confianca === "manual" ? "ok" : "alerta") +
'</td><td><code title="' + u(Kc.sha || "") + '">' + u((Kc.sha || "—").substring(0, 12)) + "</code></td><td>" + va("Abrir", "cpl-doc-abrir", ' data-id="' + u(Kc.id) + '"', "sm") + "</td></tr>";
}).join("") + "</tbody></table>";
if (Gc.length) {
Ic += "<h3>Repetidos e superados (nunca são apagados)</h3>" + '<table class="tbl" id="cpl-tab-superados"><thead><tr><th>ARQUIVO</th><th>MOTIVO</th><th>SUBSTITUÍDO POR</th></tr></thead><tbody>' + Gc.map(function (Kc) {
var Lc = Ec.filter(function (Mc) { return Mc.id === Kc.superadoPor; })[0];
return "<tr><td>" + u(Kc.nome) + "</td><td>" + (Kc.superadoMotivo === "repetido" ? "mesmo conteúdo (SHA-256 igual)" : "revisão mais nova") + "</td><td>" + u(Lc ? Lc.nome : Kc.superadoPor) + "</td></tr>";
}).join("") + "</tbody></table>";
}
}
return Ic;
}
function Ya(Ac, Bc) {
var Cc = v((function () { try { return Store.listarOrcamentos(t()); } catch (Gc) { return []; } })());
var Dc = ba(Ac.obraId), Ec = Ac.orcamentoId || (Dc && Dc.orcamentoId) || "";
var Fc = Cc.map(function (Gc) { return { id: Gc.id, rot: b._orcRotulo ? b._orcRotulo(Gc) : (Gc.nome || Gc.id) }; });
return '<select id="cpl-orcamentoId" data-foco="orcamentoId"' + (Bc || "") + ">" + c.optsRec(Fc, "rot", Ec, "— escolha o orçamento —") + "</select>";
}
function Za(Ac, Bc, Cc) {
var Dc = Cc && ia("editar_quantitativos") ? "" : " disabled";
var Ec = da(Ac), Fc = ea(Ec), Gc = v(Ac.quantitativos);
var Hc = sa("Orçamento da obra", Ya(Ac, Dc) + " " + va("Trazer os itens do orçamento", "cpl-q-trazer", Dc, "sm"), "orcamentoId");
var Ic = v(Ac.documentos).filter(function (Kc) { return !Kc.superadoPor; });
if (Fc && Gc.length) {
var Jc = Gc.filter(function (Kc) { var Lc = Fc.linhas.filter(function (Mc) { return Mc.numero === Kc.item; })[0]; return !Lc || Math.abs(Lc.quantidade - Kc.qtd) > 1e-9; }).length +
Fc.linhas.filter(function (Kc) { return !Gc.some(function (Lc) { return Lc.item === Kc.numero; }); }).length;
if (Jc) Hc += d.aviso({ tom: "alerta", titulo: Jc + " item(ns) diferem do orçamento atual.", texto: "Use «Trazer os itens do orçamento» para atualizar; as origens já informadas são mantidas." });
}
if (!Gc.length) return Hc + d.vazio({ icone: "orcamentos", titulo: "Nenhum quantitativo lançado", texto: "Escolha o orçamento e traga os itens. Cada quantidade precisa de origem: arquivo do acervo e página." });
Hc += '<table class="tbl" id="cpl-tab-quant"><thead><tr><th>ITEM</th><th>DESCRIÇÃO</th><th>UN.</th><th class="num">QTD.</th><th>ORIGEM — ARQUIVO</th><th>PÁGINA</th></tr></thead><tbody>' + Gc.map(function (Kc, Lc) {
var Mc = Kc.origem || {}, Nc = w(Mc.arquivo) || (w(Mc.pagina) && w(Mc.linha));
var Oc = Ic.map(function (Pc) { return Pc.nome; });
if (Mc.arquivo && Oc.indexOf(Mc.arquivo) < 0) Oc.push(Mc.arquivo);
return '<tr data-foco="origem:' + u(Kc.item) + '" class="' + (Nc ? "cpl-sem" : "") + '"><td>' + u(Kc.item) + "</td><td>" + u(Kc.descricao) + "</td><td>" + u(Kc.un) + '</td><td class="num">' + E(Kc.qtd, 2) + '</td><td><select id="cpl-qa-' + Lc + '"' + Dc + ">" + wa(Oc, Mc.arquivo, "— arquivo —") + '</select></td><td><input id="cpl-qp-' + Lc + '" style="width:80px" value="' + u(Mc.pagina == null ? "" : Mc.pagina) + '"' + Dc + ">" + (Mc.linha ? '<div class="muted">linha ' + u(Mc.linha) + " da planilha</div>" : "") + ta(Ac, "quantitativos#" + Kc.item) + "</td></tr>";
}).join("") + "</tbody></table>";
return Hc + '<div class="cpl-acoes">' + va("Salvar origens", "cpl-q-salvar", Dc, "primary") + '<span class="muted">Sem origem o item não entra no ETP nem no TR (art. 18, §1º, IV).</span></div>';
}
function _a(Ac, Bc) {
if (Bc === null || Bc === undefined) return "";
if (typeof Bc === "string") return Bc;
if (Ac === "IV") return "Quantidades estimadas por memória de cálculo: " + Bc.comOrigem + " item(ns) com origem documental (arquivo e página), listados no quadro de quantitativos." + (Bc.semOrigem ? " Atenção: " + Bc.semOrigem + " item(ns) sem origem ficaram de fora." : "");
if (Ac === "VI") return "Valor estimado da contratação: " + D(Bc.total) + (Bc.base ? ", base " + Bc.base : "") + (Bc.competencia ? ", competência " + Bc.competencia : "") + ". Totais do orçamento de referência do processo.";
return JSON.stringify(Bc);
}
function $a(Ac, Bc, Cc) {
var Dc = Cc && ia("editar_etp") ? "" : " disabled";
var Ec = ea(da(Ac));
var Fc = e.etpCampos(Ac, { orcamento: Ec ? { total: Ec.precoVenda, base: Ac.orcamentoRef && Ac.orcamentoRef.base, competencia: Ac.orcamentoRef && Ac.orcamentoRef.competencia } : null });
var Gc = (Ac.etp && Ac.etp.campos) || {}, Hc = (Ac.etp && Ac.etp.justificativas) || {};
var Ic = '<p class="muted">13 elementos do art. 18, §1º. Obrigatórios (§2º): <b>I, IV, VI, VIII e XIII</b>. O sistema pré-preenche o que sabe — confira, edite e salve.' + ra("Elementos do ETP e quais são obrigatórios.", f.ETP_FONTE, false, "ETP") + "</p>";
Ic += '<div class="cpl-form" id="cpl-f-etp">' + f.ETP_ELEMENTOS.map(function (Jc) {
var Kc = !w(Gc[Jc.id]), Lc = _a(Jc.id, Fc.campos[Jc.id]), Mc = Kc ? Gc[Jc.id] : Lc;
var Nc = w(Mc) && Jc.obrigatorio;
return '<div class="field' + (Nc ? " cpl-obrig-vazio" : "") + '" data-foco-bloco="' + Jc.id + '"><label>' + u(Jc.id) + " — " + u(Jc.nome) + (Jc.obrigatorio ? ' <span class="cpl-obrig">obrigatório</span>' : "") + (!Kc && Lc ? ' <span class="cpl-sugerido">sugestão do sistema — confira e salve</span>' : "") + (Kc ? ta(Ac, "etp.campos." + Jc.id) : "") + "</label>" +
'<textarea id="cpl-etp-' + Jc.id + '" rows="3" data-foco="' + Jc.id + '"' + Dc + ">" + u(Mc || "") + "</textarea>" +
(!Jc.obrigatorio ? '<input id="cpl-etpj-' + Jc.id + '" placeholder="Se não se aplica, justifique aqui" value="' + u(Hc[Jc.id] || "") + '"' + Dc + ">" : "") + "</div>";
}).join("") + '</div><div class="cpl-acoes">' + va("Salvar ETP", "cpl-salvar-etp", Dc, "primary") + "</div>";
return Ic;
}
function ab(Ac, Bc, Cc) {
var Dc = Cc && ia("editar_riscos") ? "" : " disabled";
var Ec = v(Ac.riscos), Fc = e.riscosSugeridos(Ac.tipoObjeto);
var Gc = '<div class="cpl-acoes">' + va("Trazer os riscos sugeridos do tipo de objeto", "cpl-r-sugeridos", Dc + (Ac.tipoObjeto ? "" : ' disabled title="Escolha o tipo de objeto no passo 1"')) +
ra("Riscos usuais do tipo de objeto, da biblioteca da casa. Prob. e impacto são sugestões da casa; o órgão ajusta.", Fc.length ? Fc[0].fonte : "Biblioteca RA de riscos (texto sugerido — conferir); matriz de riscos: Lei 14.133/2021, art. 22", true, "Riscos sugeridos") + "</div>";
if (!Ec.length) return Gc + d.vazio({ icone: "alerta", titulo: "Nenhum risco avaliado", texto: "Traga os sugeridos do tipo de objeto e ajuste probabilidade, impacto e quem assume cada risco." });
var Hc = { baixo: "ok", medio: "info", alto: "alerta", critico: "erro" };
var Ic = [1, 2, 3, 4, 5].map(function (Jc) { return [Jc, String(Jc)]; });
Gc += '<table class="tbl" id="cpl-tab-riscos"><thead><tr><th>RISCO</th><th>PROB.</th><th>IMPACTO</th><th>NÍVEL</th><th>ALOCAÇÃO</th><th>MITIGAÇÃO</th><th></th></tr></thead><tbody>' + Ec.map(function (Jc, Kc) {
var Lc = e.nivelRisco(Jc.prob, Jc.impacto);
return '<tr data-foco="riscos.' + Kc + '"><td>' + u(Jc.descricao) + '<div class="muted">' + u(Jc.categoria || "") + (Jc.sugerido ? " · sugerido" : "") + ta(Ac, "riscos#" + Jc.id) + (Jc.ajusteSistema ? " · " + u(Jc.ajusteSistema) : "") + '</div></td><td><select id="cpl-rp-' + Kc + '"' + Dc + ">" + wa(Ic, Jc.prob, "—") + '</select></td><td><select id="cpl-ri-' + Kc + '"' + Dc + ">" + wa(Ic, Jc.impacto, "—") + "</select></td><td>" +
(Lc ? d.pilula({ baixo: "Baixo", medio: "Médio", alto: "Alto", critico: "Crítico" }[Lc.nivel] + " (" + Lc.valor + ")", Hc[Lc.nivel]) : d.pilula("sem nível", "alerta")) + '</td><td><select id="cpl-ra-' + Kc + '"' + Dc + ">" + wa([["contratante", "Contratante (órgão)"], ["contratada", "Contratada"], ["compartilhado", "Compartilhado"]], Jc.alocacao, "—") + '</select></td><td><input id="cpl-rm-' + Kc + '" value="' + u(Jc.mitigacao || "") + '" style="min-width:220px"' + Dc + "></td><td>" + va("Remover", "cpl-r-remover", ' data-i="' + Kc + '"' + Dc, "sm ghost") + "</td></tr>";
}).join("") + "</tbody></table>";
return Gc + '<div class="cpl-acoes">' + va("Salvar riscos", "cpl-r-salvar", Dc, "primary") + "</div>";
}
function bb(Ac, Bc, Cc) {
var Dc = Cc && ia("editar_orcamento") ? "" : " disabled";
var Ec = da(Ac), Fc = ea(Ec), Gc = Ac.orcamentoRef || {};
var Hc = f.TIPOS_OBJETO[Ac.tipoObjeto];
var Ic = '<div class="cpl-form" id="cpl-f-orc">' + sa("Orçamento de referência *", Ya(Ac, Dc) + (Ec ? " " + va("Abrir no orçamento", "cpl-orc-abrir", "", "sm") : ""), "orcamentoId");
var Jc = Ec ? (Ec.competenciaSinapi ? "SINAPI" + (Ec.uf ? "/" + Ec.uf : "") + (Ec.desonerado ? " desonerado" : " não desonerado") : "") : "";
Ic += sa("Base de preços *" + ta(Ac, "orcamentoRef.base"), '<input id="cpl-oBase" data-foco="base" value="' + u(Gc.base || "") + '" placeholder="Ex.: SINAPI/SP não desonerado"' + Dc + ">" +
(!Gc.base && Jc ? '<div class="cpl-sug">Do orçamento: <b>' + u(Jc) + "</b> " + va("Usar", "cpl-orc-usar", ' data-base="' + u(Jc) + '" data-comp="' + u(Ec.competenciaSinapi || "") + '"' + Dc, "sm") + "</div>" : "") +
(Hc ? '<div class="cpl-sug">Base usual para ' + u(Hc.nome) + ": <b>" + u(Hc.base) + "</b>" + (Hc.baseConferir ? ra(Hc.baseNota || "", "Biblioteca RA de tipos de objeto", true, "Base de preços") : "") + "</div>" : ""), "base");
Ic += sa("Competência (data-base) *" + ta(Ac, "orcamentoRef.competencia"), '<input id="cpl-oComp" data-foco="competencia" value="' + u(Gc.competencia || "") + '" placeholder="AAAA-MM"' + Dc + ">", "competencia");
Ic += "</div>";
var Kc = Ac.preparo && Ac.preparo.orcamento ? Ac.preparo.orcamento : null;
if (Kc && Kc.leituraPdf && Kc.leituraPdf.ok !== true && Kc.leituraPdf.conferida !== true) {
Ic += d.aviso({ tom: "alerta", titulo: "Conferir a leitura do PDF (nota " + Kc.leituraPdf.nota + ").", texto: (Kc.leituraPdf.motivos || []).join("; ") || "A conferência automática da leitura não passou.",
acaoHtml: va("Conferi a leitura do PDF", "cpl-pdf-conferida", Dc, "sm") });
}
if (Ac.preparo && Ac.preparo.oferta && Ac.preparo.oferta.escopo && !Ac.orcamentoId) {
Ic += d.aviso({ tom: "alerta", titulo: "A pasta não tem planilha orçamentária.", texto: "Dá para orçar pelo escopo: o sistema abre o Escopo Inteligente com o texto do memorial. A cobrança por uso (2 orçamentos grátis por mês, depois o preço mostrado) é confirmada antes de qualquer IA.",
acaoHtml: va("Orçar pelo escopo (IA)", "cpl-orc-escopo", Dc, "primary") });
}
if (Kc && Kc.baseExigida && Kc.baseExigida.length) {
Ic += '<p class="muted" id="cpl-base-exigida">Base de preços escolhida sozinha pelo regulamento: ' + Kc.baseExigida.map(function (Lc) { return "<b>" + u(Lc.catId.replace(/_DES$/, "") + (Lc.uf ? "-" + Lc.uf : "") + (Lc.competencia ? " " + Lc.competencia : "")) + "</b>" + (Lc.precificou ? " (" + Lc.precificou + " itens)" : ""); }).join(" · ") + ".</p>";
}
Ic += '<div class="cpl-acoes">' + va("Salvar orçamento de referência", "cpl-orc-salvar", Dc, "primary") + "</div>";
if (!Fc) return Ic + d.aviso({ tom: "alerta", titulo: "Escolha o orçamento para ver os totais e a pesquisa de preços." });
Ic += d.kpis([
{ rotulo: "Preço de venda", valor: D(Fc.precoVenda), sub: "total oficial do orçamento (com BDI)", id: "cpl-orc-total" },
{ rotulo: "Custo direto", valor: D(Fc.custoDireto) }, { rotulo: "BDI", valor: E(Fc.pct, 2) + " %" }, { rotulo: "Itens", valor: Fc.linhas.length }
]);
Ic += cb(Ac);
Ic += db(Ac, Fc, Cc);
return Ic;
}
function cb(Ac) {
var Bc = ia("gerar_minuta") || ia("ler_tudo");
var Cc = '<div id="cpl-pacote-ref"><h3>Pacote do orçamento de referência</h3>';
if (Ac.sigiloso !== false) Cc += d.aviso({ tom: "alerta", titulo: "Documento interno: não anexar ao edital enquanto o orçamento for sigiloso.", texto: "O pacote traz o orçamento por inteiro (valores, composições, curva ABC e mapa de cotação). Ele serve ao controle interno do órgão; o valor estimado só pode ser divulgado nos termos do art. 24 da Lei 14.133/2021." });
Cc += '<p class="muted">Sintética, analítica, BDI, encargos, curva ABC, cronograma, memória de cálculo, mapa de cotação e declarações. A pesquisa de preços abaixo entra no mapa de cotação; item sem base oficial e sem pesquisa fica <b>pendente</b> no pacote, e ART/RRT não informada também.</p>';
return Cc + '<div class="cpl-acoes">' + va("Pacote do orçamento de referência (PDF + Excel)", "cpl-orc-pacote", Bc ? "" : ' disabled title="Seu perfil não baixa documentos do processo."', "primary") + "</div></div>";
}
function db(Ac, Bc, Cc) {
var Dc = Cc && ia("editar_pesquisa") ? "" : " disabled";
var Ec = g.pesquisar(Ac, Bc.linhas, fa(Bc)), Fc = Ac.pesquisa || {}, Gc = Ec.regulamento, Hc = Fc.regraDescarte || {};
var Ic = "<h3>Pesquisa de preços</h3>";
if (!Gc) Ic += d.aviso({ tom: "alerta", titulo: "Regulamento de pesquisa de preços não definido.", acaoHtml: '<button type="button" class="btn sm" data-gacao="cpl-corrigir" data-passo="parametros" data-campo="regulamentoId">Escolher no passo 8</button>' });
else Ic += '<p class="muted">Regulamento: <b>' + u(Gc.nome) + "</b>" + (Ac.recursoFederal === true ? " (recurso federal: vale o regulamento federal)" : "") + ra(Gc.fonte, Gc.fonte, Gc.conferir === true, "Regulamento") + "</p>";
Ic += '<div class="cpl-form" id="cpl-f-pesq">' + sa("Data da pesquisa", '<input id="cpl-pDataPesq" type="date" value="' + u(Fc.dataPesquisa || "") + '"' + Dc + ">") +
sa("Data prevista do edital", '<input id="cpl-pDataEdital" type="date" value="' + u(Ac.dataPrevistaEdital || "") + '"' + Dc + ">") +
sa("Método de cálculo", '<select id="cpl-pMetodo"' + Dc + ">" + wa([["media", "Média"], ["mediana", "Mediana"], ["menor", "Menor valor"]], Fc.metodo, "— escolha —") + "</select>" + ra("Média, mediana ou menor valor; sem escolha não há preço de referência.", Gc ? Gc.calculo.fonte : "", Gc ? Gc.calculo.conferir === true : true, "Método de cálculo")) +
sa("Descartar abaixo de (% da mediana)", '<input id="cpl-pDescAbaixo" inputmode="decimal" style="width:90px" value="' + u(Hc.abaixoPct == null ? "" : Hc.abaixoPct) + '"' + Dc + ">") +
sa("Descartar acima de (% da mediana)", '<input id="cpl-pDescAcima" inputmode="decimal" style="width:90px" value="' + u(Hc.acimaPct == null ? "" : Hc.acimaPct) + '"' + Dc + ">") + "</div>" +
'<div class="cpl-acoes">' + va("Salvar parâmetros da pesquisa", "cpl-pesq-salvar", Dc) + '<span class="muted">Sem regra de descarte, nenhum preço é descartado por discrepância — e o mapa diz isso.</span></div>';
var Jc = [], Kc = 0;
Bc.linhas.forEach(function (Mc, Nc) { if (Ec.avaliacoes[Nc].comBase) Kc++; else Jc.push({ l: Mc, a: Ec.avaliacoes[Nc] }); });
Ic += "<p>" + Kc + " item(ns) com base oficial (SINAPI/SICRO/SIURB) — o próprio orçamento é a fonte. <b>" + Jc.length + "</b> item(ns) sem base pedem pesquisa.</p>";
Jc.forEach(function (Mc) { Ic += eb(Ac, Mc.l, Mc.a, Gc, Dc, Cc); });
var Lc = Ec.mapa.total - Bc.custoDireto;
Ic += d.kpis([
{ rotulo: "Mapa da pesquisa", valor: D(Ec.mapa.total), sub: "sem BDI; " + (Ec.mapa.semPreco ? Ec.mapa.semPreco + " item(ns) sem preço" : "todos os itens com preço"), id: "cpl-pq-total" },
{ rotulo: "Custo direto do orçamento", valor: D(Bc.custoDireto), sub: Math.abs(Lc) < 0.005 ? "fecha com o mapa" : "difere do mapa em " + D(Math.abs(Lc)), tom: Math.abs(Lc) < 0.005 ? "pos" : "alerta" }
]);
return Ic;
}
function eb(Ac, Bc, Cc, Dc, Ec, Fc) {
var Gc = ((Ac.pesquisa || {}).itens || {})[Bc.numero] || {}, Hc = v(Gc.fontes);
var Ic = Dc ? Dc.ordem.map(function (Oc) { return [Oc.tipo, Oc.nome]; }) : [];
var Jc = { ok: ["ok", "ok"], ok_justificado: ["ok com justificativa", "ok"], justificativa: ["justificativa pendente", "alerta"], sem_fonte: ["sem fonte válida", "erro"], pendente: ["pendente", "alerta"] }[Cc.situacao] || [Cc.situacao, "neutro"];
var Kc = '<details class="cpl-item" data-foco="pesq:' + u(Bc.numero) + '"' + (Cc.situacao !== "ok" && Cc.situacao !== "ok_justificado" ? " open" : "") + "><summary><b>" + u(Bc.numero) + "</b> " + u(Bc.descricao) + " <span class=\"muted\">" + u(Bc.unidade) + " · qtd " + E(Bc.quantidade, 2) + " · no orçamento " + D(Bc.custoUnitario) + "</span> " + d.pilula(Jc[0], Jc[1]) +
(Cc.valor != null ? " <b>" + D(Cc.valor) + "</b>" + (Math.abs(Cc.valor - Bc.custoUnitario) > 0.005 ? " " + d.pilula("diverge do orçamento", "alerta") : "") : "") + "</summary>";
if (Hc.length) {
Kc += '<table class="tbl"><thead><tr><th>#</th><th>TIPO</th><th>FONTE</th><th class="num">VALOR</th><th>DATA</th><th>SITUAÇÃO</th><th></th></tr></thead><tbody>' + Hc.map(function (Oc, Pc) {
var Qc = v(Cc.fontesUsadas).filter(function (Tc) { return Tc.indice === Pc; })[0], Rc = v(Cc.descartadas).filter(function (Tc) { return Tc.indice === Pc; })[0], Sc = v(Cc.naoUsadas).filter(function (Tc) { return Tc.indice === Pc; })[0];
return "<tr><td>" + (Pc + 1) + "</td><td>" + u(Oc.tipo) + "</td><td>" + u([Oc.base, Oc.fornecedor, Oc.link].filter(Boolean).join(" · ")) + '</td><td class="num">' + E(g.num(Oc.valor), 2) + "</td><td>" + u(B(Oc.dataAcesso || Oc.dataColeta || Oc.dataConclusao)) + (Oc.horaAcesso ? " " + u(Oc.horaAcesso) : "") + "</td><td>" +
(Qc ? d.pilula("usada", "ok") + ra(Qc.regra, Qc.regra, false, "Fonte usada") : (Rc ? d.pilula("descartada", "erro") + " " + u(Rc.motivo) + ra(Rc.motivo, Rc.regra, false, "Fonte descartada") : (Sc ? d.pilula("não usada", "neutro") + " " + u(Sc.motivo) : ""))) + "</td><td>" +
va("Remover", "cpl-f-remover", ' data-item="' + u(Bc.numero) + '" data-i="' + Pc + '"' + Ec, "sm ghost") + "</td></tr>";
}).join("") + "</tbody></table>";
}
if (Cc.avisoDescarte) Kc += '<p class="muted">' + u(Cc.avisoDescarte) + "</p>";
v(Cc.pendencias).forEach(function (Oc) { Kc += '<p class="cpl-alerta">' + u(Oc) + "</p>"; });
if (Cc.justificativaObrigatoria) Kc += sa("Justificativa (menos preços que o mínimo — aprovada pela autoridade)", '<textarea id="cpl-pj-' + u(Bc.numero) + '" rows="2"' + Ec + ">" + u(Gc.justificativa || "") + "</textarea> " + va("Salvar justificativa", "cpl-f-just", ' data-item="' + u(Bc.numero) + '"' + Ec, "sm"));
var Lc = b._cplFonteTipo[Bc.numero] || (Ic[0] ? Ic[0][0] : "");
if (typeof a.PrecosPubUI !== "undefined") {
var Mc = Gc.pesquisaPublica;
Kc += '<p class="cpl-acoes">' + va("Pesquisar preço público", "cpl-pp-item", ' data-item="' + u(Bc.numero) + '" title="Consulta o banco de preços públicos do CertamePRO (atas e contratos do PNCP) para este item, com fonte e link"', "sm") +
(Mc ? ' <span class="muted" style="font-size:12px">Última pesquisa pública: ' + u(B(String(Mc.consultadoEm || "").slice(0, 10))) + " · " + u(Mc.metodo || "") + " · " + u(Mc.usadas) + " amostra(s)" + (typeof Mc.valorReferencia === "number" ? " · " + D(Mc.valorReferencia) : "") + "</span>" : "") + "</p>";
}
if (Dc) {
var Nc = Lc === "sistema_oficial";
Kc += '<div class="cpl-novafonte"><b>Adicionar fonte</b> <select data-gacao="cpl-f-tipo" aria-label="Tipo da fonte"' + Ec + ">" + xa(Ic, Lc, Bc.numero) + "</select>" +
(Nc ? ' <select id="cpl-fb-' + u(Bc.numero) + '"' + Ec + '><option>SINAPI</option><option>SICRO</option><option>SIURB</option><option>SIURB_INFRA</option></select>' : "") +
' <input id="cpl-fv-' + u(Bc.numero) + '" inputmode="decimal" placeholder="Valor unitário" style="width:120px"' + Ec + ">" +
' <input id="cpl-ff-' + u(Bc.numero) + '" placeholder="Fornecedor / órgão / site" style="min-width:180px"' + Ec + ">" +
(Lc === "midia" || Lc === "outro_sistema" || Lc === "nota_fiscal" ? ' <input id="cpl-fl-' + u(Bc.numero) + '" placeholder="Link" style="min-width:160px"' + Ec + ">" : "") +
(Lc === "midia" ? ' <label>Acesso <input id="cpl-fda-' + u(Bc.numero) + '" type="date"' + Ec + '></label> <input id="cpl-fha-' + u(Bc.numero) + '" type="time" aria-label="Hora do acesso"' + Ec + ">" : "") +
(Lc === "cotacao" ? ' <label>Coleta <input id="cpl-fdc-' + u(Bc.numero) + '" type="date"' + Ec + "></label>" : "") +
(Lc === "contratacao_similar" ? ' <label>Conclusão <input id="cpl-fdq-' + u(Bc.numero) + '" type="date"' + Ec + '></label> <label><input type="checkbox" id="cpl-fex-' + u(Bc.numero) + '"' + Ec + '> em execução</label> <input id="cpl-fat-' + u(Bc.numero) + '" inputmode="decimal" placeholder="Índice de atualização (ex.: 1,042)" style="width:170px"' + Ec + ">" : "") +
" " + va("Adicionar", "cpl-f-add", ' data-item="' + u(Bc.numero) + '"' + Ec, "sm primary") + "</div>";
}
return Kc + "</details>";
}
function fb(Ac, Bc, Cc) {
var Dc = [], Ec = {}, Fc = (Bc === "tr" ? Ac.tr : Ac.edital) || {};
h.CAMPOS.forEach(function (Gc) {
if (Gc.onde !== Bc || !h.campoAplica(Gc.id, Ac)) return;
if (!Ec[Gc.grupo]) { Ec[Gc.grupo] = []; Dc.push(Gc.grupo); }
Ec[Gc.grupo].push(Gc);
});
return Dc.map(function (Gc) {
return "<h4>" + u(Gc) + "</h4>" + Ec[Gc].map(function (Hc) {
var Ic = Fc[Hc.id] == null ? "" : Fc[Hc.id], Jc;
if (Hc.tipo === "select") Jc = '<select id="cpl-cf-' + Hc.id + '"' + Cc + ">" + wa(Hc.opcoes, Ic, "— escolha —") + "</select>";
else Jc = '<input id="cpl-cf-' + Hc.id + '" value="' + u(Ic) + '"' + (Hc.dica ? ' placeholder="' + u(Hc.dica) + '"' : "") + Cc + ">";
var Kc = "";
if (w(Ic) && k.PORQUE_CAMPO[Hc.id]) Kc += ' <span class="muted cpl-porque-campo">Por quê? ' + u(k.PORQUE_CAMPO[Hc.id]) + '</span>';
if (l.ORIGEM_NO_CADASTRO[Hc.id] && w(Ic) && w(l.paraEdital(La())[Hc.id])) Kc = ' <button type="button" class="btn sm" data-gacao="cpl-corrigir" data-passo="orgao" data-campo="' + u(l.ORIGEM_NO_CADASTRO[Hc.id]) + '">Preencher no Cadastro do órgão</button>';
return sa(u(Hc.rotulo.charAt(0).toUpperCase() + Hc.rotulo.slice(1)) + " *" + ta(Ac, (Bc === "tr" ? "tr." : "edital.") + Hc.id), Jc + Kc, Hc.id);
}).join("");
}).join("");
}
function gb(Ac, Bc, Cc) {
h.CAMPOS.forEach(function (Dc) {
if (Dc.onde !== Cc || !h.campoAplica(Dc.id, Bc)) return;
if (!document.getElementById("cpl-cf-" + Dc.id)) return;
Ac[Dc.id] = sc(rc("cpl-cf-" + Dc.id));
});
return Ac;
}
function hb(Ac, Bc) {
var Cc = {}; try { Cc = JSON.parse(Bc) || {}; } catch (Dc) { Cc = {}; }
Object.keys(Cc).forEach(function (Dc) { if (!(Dc in Ac)) Ac[Dc] = Cc[Dc]; });
return Ac;
}
function ib(Ac, Bc, Cc) {
var Dc = Cc && ia("editar_tr") ? "" : " disabled";
var Ec = Ac.tr || {};
var Fc = '<p class="muted">O termo de referência (art. 6º, XXIII) e o projeto básico (art. 6º, XXV) saem do que já está no processo; aqui você completa o que não se deduz.</p>';
if (Ac.cronogramaFisico && v(Ac.cronogramaFisico.etapas).length) {
var Gc = Ac.cronogramaFisico, Hc = "";
for (var Ic = 1; Ic <= Gc.meses; Ic++) Hc += '<th class="num">MÊS ' + Ic + "</th>";
Fc += "<h3>Cronograma físico (lido da pasta)" + ta(Ac, "cronogramaFisico") + '</h3><table class="tbl" id="cpl-tab-crono"><thead><tr><th>ETAPA</th>' + Hc + "</tr></thead><tbody>" + Gc.etapas.map(function (Jc) {
return "<tr><td>" + u(Jc.nome) + "</td>" + Jc.pct.map(function (Kc) { return '<td class="num">' + (Kc ? E(Kc, 0) + "%" : "—") + "</td>"; }).join("") + "</tr>";
}).join("") + "</tbody></table>";
}
Fc += '<div class="cpl-form" id="cpl-f-tr">' +
sa("Descrição do objeto *" + ta(Ac, "tr.objeto"), '<textarea id="cpl-tr-objeto" rows="3" data-foco="objeto"' + Dc + ">" + u(Ec.objeto != null ? Ec.objeto : (Ac.objeto || "")) + "</textarea>" + (w(Ec.objeto) && Ac.objeto ? '<div class="cpl-sugerido">pré-preenchido com o objeto do passo 1 — confira e salve</div>' : ""), "objeto") +
sa("Critério de medição *" + ta(Ac, "tr.medicao"), '<textarea id="cpl-tr-medicao" rows="3" data-foco="medicao"' + Dc + ">" + u(Ec.medicao || "") + "</textarea>", "medicao") +
sa("Critério de recebimento (provisório e definitivo) *" + ta(Ac, "tr.recebimento"), '<textarea id="cpl-tr-recebimento" rows="3" data-foco="recebimento"' + Dc + ">" + u(Ec.recebimento || "") + "</textarea>", "recebimento") +
sa("Pagamento (condições e prazo)", '<textarea id="cpl-tr-pagamento" rows="2"' + Dc + ">" + u(Ec.pagamento || "") + "</textarea>") +
sa("Gestão e fiscalização do contrato", '<textarea id="cpl-tr-gestao" rows="2"' + Dc + ">" + u(Ec.gestao || "") + "</textarea>") +
sa("Adequação orçamentária (dotação)", '<input id="cpl-tr-dotacao" value="' + u(Ec.dotacao || "") + '"' + Dc + ">") +
'<p class="muted">Os campos abaixo o modelo oficial (AGU/SEGES) deixa em branco para o órgão. Sem eles, o termo de referência sai com «[PREENCHER: …]» e o passo «Minuta e anexos» não fecha.</p>' + fb(Ac, "tr", Dc) + "</div>" +
'<div class="cpl-acoes">' + va("Salvar TR", "cpl-salvar-tr", Dc, "primary") + va("Ver prévia do documento", "cpl-doc-previa", ' data-doc="tr"') + "</div>";
return Fc;
}
function jb(Ac, Bc, Cc) {
var Dc = Cc && ia("editar_parametros") ? "" : " disabled";
var Ec = ea(da(Ac));
var Fc = Ec ? Ec.linhas.map(function (Mc) { return { item: Mc.numero, descricao: Mc.descricao, total: Mc.precoTotal, qtd: Mc.quantidade, un: Mc.unidade }; }) : [];
var Gc = e.parametros.sugerir(Ac, { totalEstimado: Ec ? Ec.precoVenda : undefined, linhas: Fc });
var Hc = '<p class="muted">Cada linha traz a sugestão do sistema, o porquê e o artigo. Aceite a sugestão ou troque o valor.</p>';
Hc += '<table class="tbl" id="cpl-tab-param"><thead><tr><th>PARÂMETRO</th><th>SUGESTÃO</th><th>VALOR</th><th></th></tr></thead><tbody>' + f.PARAMETROS_ORDEM.map(function (Mc) {
var Nc = f.PARAMETROS[Mc], Oc = Gc[Mc], Pc = (Ac.parametros[Mc] || {}).valor;
if ((Oc.sugerido === null || Oc.sugerido === undefined) && Ac.parametros[Mc] && Ac.parametros[Mc].sugerido !== null && Ac.parametros[Mc].sugerido !== undefined) { Oc = { id: Mc, valor: Oc.valor, sugerido: Ac.parametros[Mc].sugerido, regra: Ac.parametros[Mc].regra || Oc.regra, fonte: Oc.fonte, conferir: Oc.conferir, pendencias: Oc.pendencias }; }
if (Mc === "sigiloso" && w(Pc)) Pc = Ac.sigiloso;
var Qc = Oc.sugerido === null || Oc.sugerido === undefined ? "—" : (typeof Oc.sugerido === "object" ? lb(Mc, Oc.sugerido) : (typeof Oc.sugerido === "boolean" ? (Oc.sugerido ? "Sim" : "Não") : String(Oc.sugerido)));
var Rc = mb(Mc, Nc, Pc, Oc, Dc);
return '<tr data-foco="' + Mc + '"><td><b>' + u(Nc.nome) + "</b>" + ta(Ac, "parametros." + Mc + ".valor") + ra(Oc.regra + " " + (Nc.como || ""), Oc.fonte, Oc.conferir, Nc.nome) + (Oc.pendencias.length ? '<div class="cpl-alerta">' + u(Oc.pendencias[0]) + "</div>" : "") + "</td><td>" + u(Qc) + "</td><td>" + Rc + "</td><td>" +
(Oc.sugerido !== null && Oc.sugerido !== undefined && !(Mc === "reajuste" && w(Oc.sugerido.indice)) ? va("Aceitar sugestão", "cpl-par-aceitar", ' data-id="' + Mc + '"' + Dc, "sm") : "") + "</td></tr>";
}).join("") + "</tbody></table>";
var Ic = Object.keys(f.REGULAMENTOS).map(function (Mc) { return [Mc, f.REGULAMENTOS[Mc].nome]; });
var Jc = e.pesquisaPrecos.regulamentoEfetivo(Ac), Kc = Ac.cronograma || {};
Hc += '<div class="cpl-form" id="cpl-f-prazos"><h3>Regulamento, publicação e abertura</h3>' +
sa("Regulamento de pesquisa de preços" + ta(Ac, "regulamentoId"), '<select id="cpl-regulamento" data-foco="regulamentoId"' + (Ac.recursoFederal === true ? " disabled" : Dc) + ">" + wa(Ic, Ac.recursoFederal === true ? "federal-14133" : Ac.regulamentoId, "— escolha —") + "</select>" +
(Ac.recursoFederal === true ? '<div class="cpl-sug">Há recurso federal: vale o regulamento federal.</div>' : "") + (Jc ? ra(Jc.fonte, Jc.fonte, Jc.conferir === true, "Regulamento efetivo") : ""), "regulamentoId") +
sa("Data de publicação do edital *", '<input id="cpl-dataEdital" type="date" data-foco="dataPrevistaEdital" value="' + u(Ac.dataPrevistaEdital || "") + '"' + Dc + ">", "dataPrevistaEdital") +
sa("Data de abertura das propostas", '<input id="cpl-dataAbertura" type="date" data-foco="dataAbertura" value="' + u(Kc.dataAbertura || "") + '"' + Dc + ">", "dataAbertura") +
sa("Feriados locais (um por linha, AAAA-MM-DD)", '<textarea id="cpl-feriados" rows="2"' + Dc + ">" + u(v(Ac.feriadosLocais).join("\n")) + "</textarea>") +
kb(Ac, Dc) + "</div>";
var Lc = g.prazo(Ac);
Hc += '<div class="cpl-prazo" id="cpl-prazo">';
if (Lc.diasUteis) {
Hc += "<p><b>Prazo mínimo:</b> " + Lc.diasUteis + " dias úteis desde a publicação" + (Lc.natureza && Lc.regra && /menor_preco/.test(Lc.regra.id) ? " (" + (Lc.natureza === "comum" ? "obra ou serviço comum" : "obra ou serviço especial") + (Lc.naturezaMarcadaEspecial ? ", marcado como especial" : ", padrão do tipo de objeto") + ")" : "") + (Lc.dataMinimaAbertura ? " → <b>abertura a partir de " + u(B(Lc.dataMinimaAbertura)) + "</b>" : "") + "." +
ra((Lc.regra ? Lc.regra.descricao + ". " : "") + Lc.contagem, Lc.fonte, Lc.regra && Lc.regra.conferir === false ? false : Lc.conferir, "Prazo mínimo") + "</p>";
if (Lc.aberturaOk === false) Hc += '<p class="cpl-alerta">A data de abertura informada está antes do mínimo legal.</p>';
}
v(Lc.pendencias).forEach(function (Mc) { Hc += '<p class="cpl-alerta">' + u(Mc) + "</p>"; });
Hc += "</div>";
return Hc + '<div class="cpl-acoes">' + va("Salvar datas e regulamento", "cpl-par-datas", Dc, "primary") + "</div>";
}
function kb(Ac, Bc) {
var Cc = g.naturezaInfo(Ac), Dc = Ac.naturezaEspecial || {};
if (!Cc.padrao) return "";
return sa("Natureza do objeto para o prazo do art. 55" + ra("O prazo mínimo de menor preço/maior desconto é de 10 dias úteis para obra e serviço COMUM de engenharia (alínea a) e de 25 dias úteis para obra e serviço ESPECIAL (alínea b). O sistema trata como comum: obra nova, reforma, ampliação, pavimentação, drenagem, saneamento, manutenção e serviço comum. Marque «especial» só com justificativa técnica.", "Lei 14.133/2021, art. 55, II, alíneas a e b", true, "Natureza do objeto"),
'<label class="cpl-nat"><input type="checkbox" id="cpl-nat-esp"' + (Cc.marcada || Dc.ativo === true ? " checked" : "") + Bc + '> Tratar como obra/serviço <b>especial</b> de engenharia (25 dias úteis)</label>' +
'<textarea id="cpl-nat-just" rows="2" placeholder="Justificativa técnica da natureza especial (obrigatória)" data-foco="naturezaEspecial"' + Bc + ">" + u(Dc.justificativa || "") + "</textarea>" +
'<div class="cpl-sug">Padrão do tipo de objeto: <b>' + (Cc.padrao === "comum" ? "comum" : "especial") + "</b>.</div>", "naturezaEspecial");
}
function lb(Ac, Bc) {
if (Ac === "parcelas_relevancia") return v(Bc).length + " parcela(s)";
if (Ac === "garantia_contrato") return "até " + Bc.pctMax + "% (até " + Bc.pctMaxComJustificativa + "% com justificativa)" + (Bc.grandeVulto ? "; seguro-garantia com retomada até " + Bc.seguroGarantiaRetomadaPctMax + "%" : "");
if (Ac === "exequibilidade") return "inexequível abaixo de " + Bc.inexequivelAbaixoPct + "%; garantia adicional abaixo de " + Bc.garantiaAdicionalAbaixoPct + "%";
if (Ac === "aditivo_teto") return "acréscimo até " + Bc.acrescimoPct + "%, supressão até " + Bc.supressaoPct + "%";
if (Ac === "recurso_prazo") return Bc.diasUteis + " dias úteis";
if (Ac === "reajuste") return (Bc.indice ? "índice " + Bc.indice : "índice a escolher") + "; data-base " + (Bc.dataBase ? B(Bc.dataBase) : "—");
return JSON.stringify(Bc);
}
function mb(Ac, Bc, Cc, Dc, Ec) {
if (Bc.resposta === "bool") return Ba("cpl-par-" + Ac, Cc === true || Cc === false ? Cc : null, Ac, Ec);
if (Bc.resposta === "texto") {
var Fc = (Bc.opcoes || (Ac === "modalidade" ? s : [])).slice();
if (Cc && Fc.indexOf(Cc) < 0) Fc.push(Cc);
return '<select id="cpl-par-' + Ac + '" data-foco="' + Ac + '"' + Ec + ">" + wa(Fc, Cc, "— escolha —") + "</select>";
}
if (Ac === "garantia_contrato") return '<input id="cpl-par-' + Ac + '" data-foco="' + Ac + '" inputmode="decimal" style="width:90px" placeholder="% exigido" value="' + u(Cc && Cc.pct != null ? Cc.pct : "") + '"' + Ec + "> % " + (Cc && Cc.pct != null ? "" : "");
if (Ac === "reajuste") return '<input id="cpl-par-reaj-i" data-foco="reajuste" placeholder="Índice (ex.: INCC-DI)" value="' + u(Cc && Cc.indice ? Cc.indice : "") + '"' + Ec + '> <input id="cpl-par-reaj-d" type="date" aria-label="Data-base" value="' + u(Cc && Cc.dataBase ? Cc.dataBase : (Dc.sugerido && Dc.sugerido.dataBase) || "") + '"' + Ec + ">";
if (Cc !== null && Cc !== undefined && Cc !== "") return u(lb(Ac, Cc));
return '<span class="muted">sem valor</span>';
}
function nb(Ac, Bc, Cc) {
var Dc = Cc && ia("gerar_minuta") ? "" : " disabled";
var Ec = h.gerar(Ac, ha(Ac)), Fc = g.pacoteValido(Ac), Gc = Ac.pacote || {};
var Hc = '<p class="muted">O nome e o logo do órgão vêm de Empresa (Configurações). Os documentos saem do que está no processo. Campo em branco vira <b class="cpl-pre-ex">[PREENCHER: …]</b> em vermelho; o passo só fica pronto com <b>nenhum</b> campo desses.</p>';
Hc += '<table class="tbl" id="cpl-tab-docs"><thead><tr><th>DOCUMENTO</th><th>USO</th><th>MODELO</th><th class="num">CAMPOS EM BRANCO</th><th></th></tr></thead><tbody>' + Ec.docs.map(function (Lc) {
return "<tr><td><b>" + u(Lc.nome) + "</b></td><td>" + (Lc.publico ? d.pilula("público", "info") : d.pilula("interno", "neutro")) + "</td><td>" + (Sa(Lc.id) ? d.pilula("do órgão", "ok") : d.pilula("padrão da casa", "neutro")) + '</td><td class="num">' + (Lc.pendentes ? d.pilula(String(Lc.pendentes), "alerta") : d.pilula("0", "ok")) + "</td><td>" +
va("Prévia", "cpl-doc-previa", ' data-doc="' + Lc.id + '"', "sm") + " " + va("Baixar .docx", "cpl-doc-baixar", ' data-doc="' + Lc.id + '"' + ua(ia("gerar_minuta") || ia("ler_tudo"), "Seu perfil não baixa documentos do processo."), "sm") +
(Sa(Lc.id) ? " " + va("Baixar no padrão da casa", "cpl-doc-baixar-padrao", ' data-doc="' + Lc.id + '"' + ua(ia("gerar_minuta") || ia("ler_tudo"), "Seu perfil não baixa documentos do processo."), "sm") : "") + "</td></tr>";
}).join("") + "</tbody></table>";
Hc += "<p>" + (Fc ? d.pilula("Documentos gerados em " + C(Gc.geradoEm), "ok") : (Ec.pendentes ? d.pilula(Ec.pendentes + " campo(s) em branco no total", "alerta") : d.pilula("ainda não gerados", "neutro"))) + "</p>";
if (!Fc && Gc.invalidadoEm) Hc += '<p class="cpl-alerta">A minuta gerada deixou de valer: ' + u(Gc.motivo || "o processo mudou") + ". Gere de novo.</p>";
var Ic = Ac.edital || {}, Jc = Cc && ia("gerar_minuta") ? "" : " disabled";
var Kc = Na(Ac);
if (Kc.length) Hc += d.aviso({ tom: "alerta", titulo: Kc.length + " dado(s) do órgão sem cadastro", texto: Kc.map(function (Lc) { return Lc.rotulo; }).join("; ") + ".", acaoHtml: '<button type="button" class="btn sm" id="cpl-ir-orgao" data-gacao="cpl-corrigir" data-passo="orgao" data-campo="' + u(Kc[0].cadastroId) + '">Abrir o Cadastro do órgão</button>' });
Hc += '<div class="cpl-acoes">' + va("Aplicar padrões do órgão e de rotina", "cpl-padroes", Jc, "") + ' <span class="muted">Preenche, com o selo «sugerido — confira», só o que está em branco ou foi escrito pelo sistema.</span></div>';
Hc += '<h3>Dados que completam a minuta</h3><div class="cpl-form" id="cpl-f-edital">' +
sa("Número do edital" + ta(Ac, "edital.numero"), '<input id="cpl-ed-numero" value="' + u(Ic.numero || "") + '"' + Jc + ">") +
sa("Documentos de habilitação exigidos" + ta(Ac, "edital.habilitacao"), '<textarea id="cpl-ed-habilitacao" rows="3"' + Jc + ">" + u(Ic.habilitacao || "") + "</textarea>") +
sa("Complemento do regime de sanções do edital (opcional)", '<textarea id="cpl-ed-sancoes" rows="2"' + Jc + ">" + u(Ic.sancoes || "") + "</textarea>") +
sa("Vigência e prazo de execução do contrato" + ta(Ac, "edital.vigencia"), '<input id="cpl-ed-vigencia" value="' + u(Ic.vigencia || "") + '"' + Jc + ">") +
sa("Complemento do contrato: extinção e sanções contratuais (opcional)", '<textarea id="cpl-ed-rescisao" rows="2"' + Jc + ">" + u(Ic.rescisaoForo || "") + "</textarea>") +
'<p class="muted">Os campos abaixo o modelo oficial (AGU/SEGES) deixa em branco para o órgão. Cada um entra no edital ou no contrato no lugar do «XXXX» do modelo; sem eles o texto sai com «[PREENCHER: …]».</p>' + fb(Ac, "edital", Jc) + "</div>" +
'<div class="cpl-acoes">' + va("Salvar dados da minuta", "cpl-salvar-edital", Jc, "") + "</div>";
Hc += '<div class="cpl-acoes">' + va("Gerar documentos", "cpl-gerar", ua(Cc && ia("gerar_minuta"), !ia("gerar_minuta") ? ja("gerar_minuta") : g.motivoTravado(Ac)), "primary") + (Ec.pendentes ? '<span class="muted">Com campos em branco os documentos podem ser baixados como rascunho, mas o passo não fica pronto.</span>' : "") + "</div>";
return Hc;
}
function ob(Ac, Bc, Cc) {
var Dc = ea(da(Ac)), Ec = Dc ? g.pesquisar(Ac, Dc.linhas, fa(Dc)) : null;
var Fc = g.conformidade(Ac, { pesquisa: Ec });
var Gc = '<table class="tbl" id="cpl-tab-conf"><thead><tr><th>VERIFICAÇÃO</th><th>ARTIGO</th><th>SITUAÇÃO</th><th></th></tr></thead><tbody>' + Fc.map(function (Vc) {
return "<tr><td>" + u(Vc.texto) + (Vc.detalhe && !Vc.ok ? '<div class="muted">' + u(Vc.detalhe) + "</div>" : "") + "</td><td>" + u(Vc.artigo) + "</td><td>" + (Vc.ok ? d.pilula("ok", "ok") : d.pilula("pendente", "alerta")) + "</td><td>" +
(!Vc.ok && Vc.passo && Vc.passo !== "conformidade" ? va("Corrigir", "cpl-corrigir", ' data-passo="' + Vc.passo + '" data-campo=""', "sm") : "") + "</td></tr>";
}).join("") + "</tbody></table>";
var Hc = Ac.status, Ic = Ac.parecer;
Gc += "<h3>Jurídico (art. 53)</h3>";
var Jc = g.bloqueiosEnvio(Ac), Kc = Hc !== "rascunho" && Hc !== "devolvido", Lc = ia("enviar_juridico") && g.podeReenviar(Ac) && !Jc.length;
var Mc = !ia("enviar_juridico") ? ja("enviar_juridico") : (!g.podeReenviar(Ac) ? "O processo está «" + (g.STATUS_ROTULO[Hc] || Hc) + "»." : (Jc[0] || ""));
if (g.podeReenviar(Ac)) Gc += '<div class="cpl-acoes">' + va(Kc ? "Enviar de novo ao jurídico (o processo mudou)" : "Enviar ao jurídico", "cpl-enviar-jur", ua(Lc, Mc), "primary") + (Jc.length ? '<span class="muted">' + u(Jc[0]) + "</span>" : "") + "</div>";
if (Hc === "em_analise_juridica") {
Gc += d.aviso({ tom: "info", titulo: "Aguardando parecer do jurídico.", texto: "As peças ficam trancadas até o parecer." });
var Nc = ia("emitir_parecer");
Gc += '<div class="cpl-form" id="cpl-f-parecer"><h4>Parecer do jurídico</h4>' + sa("Resultado", '<select id="cpl-par-res"' + ua(Nc, ja("emitir_parecer")) + ">" + wa([["favoravel", "Favorável"], ["com_ressalvas", "Favorável com ressalvas"], ["desfavoravel", "Desfavorável"]], "", "— escolha —") + "</select>") +
sa("Texto do parecer", '<textarea id="cpl-par-txt" rows="4"' + ua(Nc, ja("emitir_parecer")) + "></textarea>") +
sa("Ressalvas (uma por linha — só no parecer com ressalvas)", '<textarea id="cpl-par-ress" rows="3"' + ua(Nc, ja("emitir_parecer")) + "></textarea>") +
"</div>" + '<div class="cpl-acoes">' + va("Emitir parecer", "cpl-emitir-parecer", ua(Nc, ja("emitir_parecer")), "primary") + "</div>";
}
if (Ic) {
Gc += '<div class="cpl-parecer" id="cpl-parecer"><p><b>Parecer:</b> ' + u({ favoravel: "favorável", com_ressalvas: "favorável com ressalvas", desfavoravel: "desfavorável" }[Ic.resultado] || Ic.resultado) + " · " + u(Ic.emitidoPor || "") + " em " + u(C(Ic.emitidoEm)) + "</p><p>" + u(Ic.texto) + "</p>";
if (v(Ic.ressalvas).length) {
Gc += '<table class="tbl" id="cpl-tab-ress"><thead><tr><th>#</th><th>RESSALVA</th><th>RESPOSTA</th><th></th></tr></thead><tbody>' + Ic.ressalvas.map(function (Vc) {
var Wc = ia("responder_ressalva") && !Vc.respondida && Hc === "com_ressalvas";
return "<tr><td>" + (Vc.idx + 1) + "</td><td>" + u(Vc.texto) + "</td><td>" + (Vc.respondida ? u(Vc.resposta) + '<div class="muted">por ' + u(Vc.respondidoPor || "") + "</div>" : '<input id="cpl-rr-' + Vc.idx + '" style="min-width:240px" placeholder="Resposta da CPL"' + ua(Wc, !ia("responder_ressalva") ? ja("responder_ressalva") : "") + ">") + "</td><td>" +
(Vc.respondida ? d.pilula("respondida", "ok") : va("Responder", "cpl-resp-ress", ' data-i="' + Vc.idx + '"' + ua(Wc, !ia("responder_ressalva") ? ja("responder_ressalva") : "Só com o parecer com ressalvas."), "sm")) + "</td></tr>";
}).join("") + "</tbody></table>";
if (Hc === "com_ressalvas") {
var Oc = Ic.ressalvas.every(function (Vc) { return Vc.respondida; });
Gc += '<div class="cpl-acoes">' + va("Dar ciência às respostas (jurídico)", "cpl-ciencia", ua(ia("emitir_parecer") && Oc, !ia("emitir_parecer") ? ja("emitir_parecer") : "Ainda há ressalva sem resposta."), "") + "</div>";
}
}
if (Ic.ciencia) Gc += "<p>Ciência do jurídico: " + u(Ic.ciencia.por || "") + " em " + u(C(Ic.ciencia.em)) + ".</p>";
Gc += "</div>";
}
Gc += "<h3>Autorização e publicação</h3>";
var Pc = g.bloqueiosPublicacao(Ac), Qc = ia("autorizar_abertura") && e.fluxoJuridico.podePublicar(Ac) && Hc !== "publicado";
if (Hc === "publicado") {
var Rc = Ac.publicacao || {};
Gc += d.aviso({ tom: "ok", titulo: "Edital publicado.", texto: "Publicado em " + C(Rc.publicadoEm) + " por " + (Rc.publicadoPor || "—") + ", autorizado por " + (Rc.autorizadoPor || "—") + ". Abertura: " + B(Rc.dataAbertura) + "." });
} else {
Gc += "<p>" + (Ac.autorizacao && Ac.autorizacao.assinatura === g.assinaturaConteudo(Ac) ? d.pilula("Abertura autorizada por " + (Ac.autorizacao.por || "") + " em " + C(Ac.autorizacao.em), "ok") : d.pilula("sem autorização válida", "alerta")) + "</p>";
var Sc = !ia("autorizar_abertura") ? ja("autorizar_abertura") : (!e.fluxoJuridico.podePublicar(Ac) ? "A autorização vem depois do parecer favorável." : "");
var Tc = ia("publicar") && !Pc.length, Uc = !ia("publicar") ? ja("publicar") : (Pc[0] || "");
Gc += '<div class="cpl-acoes">' + va("Autorizar a abertura (autoridade)", "cpl-autorizar", ua(Qc, Sc)) + va("Publicar o edital", "cpl-publicar", ua(Tc, Uc), "primary") + "</div>";
if (Pc.length) Gc += '<ul class="cpl-bloqueios" id="cpl-bloqueios">' + Pc.map(function (Vc) { return "<li>" + u(Vc) + "</li>"; }).join("") + "</ul>";
}
return Gc;
}
function pb(Ac) {
var Bc = ia("analisar_propostas"), Cc = Bc ? "" : " disabled";
var Dc = v(Ac.propostas), Ec = Ac.referenciaPublicada;
var Fc = '<input type="file" id="cpl-arq-prop" accept=".xlsx,.xls,.xlsm" hidden>';
Fc += Fb(Ac);
Fc += "<h3>Propostas de preço</h3>";
Fc += '<div class="cpl-acoes">' + sa("Nome do licitante", '<input id="cpl-lic-nome" placeholder="Razão social"' + Cc + ">") + va("Importar planilha da proposta (.xlsx)", "cpl-prop-importar", ua(Bc, ja("analisar_propostas")), "primary") +
'<span class="muted">Aceita o .xlsx de proposta do OrçaPRO / CertamePRO.</span></div>';
var Gc = '<div class="cpl-form"><h3>Resultado</h3>' + sa("Resultado divulgado em", '<input id="cpl-resultadoEm" type="date" value="' + u(Ac.resultadoEm || "") + '"' + Cc + ">") + va("Salvar data", "cpl-resultado-data", Cc, "sm") +
(Ac.resultadoEm ? "<p>Fim do prazo de recurso: <b>" + u(B(g.fimPrazoRecurso(Ac))) + "</b></p>" : "") + "</div>";
if (!Dc.length) return Fc + d.vazio({ icone: "documentos", titulo: "Nenhuma proposta importada", texto: "Importe a planilha de cada licitante. O sistema compara com a referência e sugere; a decisão é sempre do servidor." }) + Gc;
Fc += Gc;
Dc.forEach(function (Hc) { Fc += qb(Ac, Hc, Bc, Cc); });
Fc += rb(Ac, Dc, Ec);
return Fc;
}
function qb(Ac, Bc, Cc, Dc) {
var Ec = Bc.analise || { achados: [], sugestao: "ok" };
var Fc = { ok: "ok", diligencia: "alerta", desclassificar: "erro" }[Ec.sugestao] || "neutro", Gc = { ok: "sem achado que exija providência", diligencia: "sugere diligência", desclassificar: "sugere desclassificar" }[Ec.sugestao];
var Hc = Bc.decisao;
var Ic = '<section class="cpl-prop" data-id="' + u(Bc.id) + '"><h3>' + u(Bc.licitante || "(sem nome)") + " " + d.pilula(Gc, Fc) + (Hc ? " " + d.pilula("decisão: " + Hc.acao, Hc.acao === "desclassificar" ? "erro" : "ok") : "") + "</h3>";
Ic += '<p class="muted">' + u(Bc.arquivo || "") + " · " + Bc.linhas.length + " item(ns) · total da proposta " + D(Ec.resumo ? Ec.resumo.totalProposta : null) + " · " + u(Bc.colunas || "") + "</p>";
if (Ec.achados.length) {
Ic += '<table class="tbl"><thead><tr><th>ITEM</th><th>ACHADO</th><th>ESPERADO</th><th>ENCONTRADO</th><th>SUGESTÃO</th></tr></thead><tbody>' + Ec.achados.map(function (Jc) {
return "<tr><td>" + u(Jc.item) + "</td><td>" + u(Jc.tipo.replace(/_/g, " ")) + "</td><td>" + u(Jc.esperado) + "</td><td>" + u(Jc.encontrado) + "</td><td>" + u({ ok: "ok", diligencia: "diligência", desclassificar: "desclassificar" }[Jc.sugestao] || Jc.sugestao) + ra("Fundamento do achado: " + Jc.fonte + ". A sugestão é da casa; só o texto da lei manda desclassificar.", Jc.fonte, true, "Achado da proposta") + "</td></tr>";
}).join("") + "</tbody></table>";
} else Ic += '<p class="muted">Nenhum achado: a planilha bate com a referência.</p>';
Ic += '<div class="cpl-acoes">' + va("Classificar", "cpl-prop-decidir", ' data-id="' + u(Bc.id) + '" data-acao="classificar"' + Dc, "sm") + va("Pedir diligência", "cpl-prop-decidir", ' data-id="' + u(Bc.id) + '" data-acao="diligencia"' + Dc, "sm") + va("Desclassificar", "cpl-prop-decidir", ' data-id="' + u(Bc.id) + '" data-acao="desclassificar"' + Dc, "sm") +
va("Parecer de análise (.docx)", "cpl-prop-doc", ' data-id="' + u(Bc.id) + '" data-tipo="parecer"', "sm ghost") + va("Termo de diligência (.docx)", "cpl-prop-doc", ' data-id="' + u(Bc.id) + '" data-tipo="diligencia"' + ua(!!(Hc && Hc.acao === "diligencia"), "Disponível depois que o servidor decidir pela diligência."), "sm ghost") +
va("Comunicado de desclassificação (.docx)", "cpl-prop-doc", ' data-id="' + u(Bc.id) + '" data-tipo="desclassificacao"' + ua(!!(Hc && Hc.acao === "desclassificar"), "Disponível depois que o servidor decidir desclassificar."), "sm ghost") + "</div></section>";
return Ic;
}
function rb(Ac, Bc, Cc) {
if (!Cc) return "";
var Dc = Bc.map(function (Fc) { return Fc; });
var Ec = "<h3>Quadro comparativo</h3>" + '<table class="tbl" id="cpl-quadro"><thead><tr><th>ITEM</th><th>DESCRIÇÃO</th><th class="num">REFERÊNCIA (unit.)</th>' + Dc.map(function (Fc) { return '<th class="num">' + u(Fc.licitante || "—") + "</th>"; }).join("") + "</tr></thead><tbody>" + Cc.linhas.map(function (Fc) {
var Gc = Dc.map(function (Ic) { var Jc = Ic.linhas.filter(function (Kc) { return String(Kc.item).trim() === String(Fc.item).trim(); })[0]; return Jc && typeof Jc.unitario === "number" ? Jc.unitario : null; });
var Hc = null; Gc.forEach(function (Ic) { if (Ic !== null && (Hc === null || Ic < Hc)) Hc = Ic; });
return "<tr><td>" + u(Fc.item) + "</td><td>" + u(Fc.descricao) + '</td><td class="num">' + E(Fc.unitario, 2) + "</td>" + Gc.map(function (Ic) { return '<td class="num' + (Ic !== null && Ic === Hc && Dc.length > 1 ? " cpl-menor" : "") + '">' + (Ic === null ? "—" : E(Ic, 2)) + "</td>"; }).join("") + "</tr>";
}).join("") + '</tbody><tfoot><tr><th colspan="2">TOTAL</th><th class="num">' + E(Cc.total, 2) + "</th>" + Dc.map(function (Fc) { return '<th class="num">' + (Fc.analise && Fc.analise.resumo ? E(Fc.analise.resumo.totalProposta, 2) : "—") + "</th>"; }).join("") + "</tr></tfoot></table>";
return Ec;
}
var sb = [];
var tb = false;
function ub() { try { return a.localStorage; } catch (Ac) { return null; } }
function vb() {
var Ac = ub(), Bc = "";
try { Bc = Ac ? Ac.getItem("orcapro:cplpro:servico") || "" : ""; } catch (Dc) { Bc = ""; }
var Cc = Bc ? j.destino(Bc) : null;
return Cc && Cc.ok ? Cc.url : j.SERVICO_OFICIAL;
}
function wb() { var Ac = ub(); return Ac ? j.lerPareamento(Ac, t()) : null; }
function xb() {
var Ac = wb();
return { fetch: function (Bc, Cc) {
if (typeof AbortController === "undefined") return a.fetch(Bc, Cc);
var Dc = new AbortController(), Ec = setTimeout(function () { try { Dc.abort(); } catch (Gc) {} }, 300000), Fc = {};
Object.keys(Cc || {}).forEach(function (Gc) { Fc[Gc] = Cc[Gc]; }); Fc.signal = Dc.signal;
return a.fetch(Bc, Fc).then(function (Gc) { clearTimeout(Ec); return Gc; }, function (Gc) { clearTimeout(Ec); throw Gc; });
}, FormData: a.FormData, servico: vb(), token: Ac ? Ac.token : "" };
}
function yb(Ac) { return Ac && Ac.mensagem ? Ac.mensagem : (Ac && Ac.message ? Ac.message : "Não consegui concluir. Nada foi gravado no processo."); }
function zb(Ac) { return (j.SITUACOES[Ac] || {}).tom || "neutro"; }
function Ab(Ac) {
var Bc = ub() ? j.estadoPareamento(ub(), t()) : { pareado: false };
var Cc = '<div class="cpl-hab-par" id="cpl-hab-par">';
if (Bc.pareado) {
Cc += d.pilula("conectado ao CertamePRO", "ok") + ' <span class="muted">Conta ' + u(Bc.usuario || "—") + " · desde " + u(C(Bc.pareadoEm)) + ". O acesso fica só neste aparelho.</span>";
Cc += '<div class="cpl-acoes">' + va("Desligar este aparelho", "cpl-hab-desligar", ua(ia("gerenciar_logins"), ja("gerenciar_logins")), "sm ghost") + "</div>";
if (b._cplHabRepar) Cc += d.aviso({ tom: "erro", titulo: "O CertamePRO recusou esta conexão.", texto: "Desligue e conecte de novo com um código novo (gerado pelo administrador do CertamePRO)." });
} else {
var Dc = ia("gerenciar_logins");
Cc += d.aviso({ tom: "info", titulo: "Conecte o CPLPRO ao CertamePRO para ler a habilitação automaticamente.",
texto: "O administrador do órgão gera um código de pareamento no CertamePRO (tipo «órgão») e o digita aqui, uma vez por aparelho. Sem a conexão, a habilitação continua sendo conferida à mão pela comissão." });
Cc += '<div class="cpl-acoes">' + sa("Código de pareamento do CertamePRO", '<input id="cpl-hab-codigo" autocomplete="off" spellcheck="false" placeholder="Cole o código aqui"' + (Dc ? "" : " disabled") + ">") +
va("Conectar", "cpl-hab-parear", ua(Dc, ja("gerenciar_logins")), "primary") + "</div>";
}
return Cc + "</div>";
}
function Bb(Ac, Bc) {
var Cc = !!wb(), Dc = Bc ? "" : " disabled", Ec = j.exigenciasDoProcesso(Ac).avisos;
var Fc = j.dataSessaoDoProcesso(Ac) || "";
var Gc = '<div class="cpl-form" id="cpl-hab-form"><h3>Analisar um licitante</h3>';
Gc += '<div class="cpl-acoes">' + sa("CNPJ do licitante *", '<input id="cpl-hab-cnpj" placeholder="00.000.000/0000-00"' + Dc + ">") + sa("Razão social", '<input id="cpl-hab-razao" placeholder="Razão social"' + Dc + ">") +
sa("Data da sessão *", '<input id="cpl-hab-sessao" type="date" value="' + u(Fc) + '"' + Dc + ">") + "</div>";
Gc += '<p class="muted">A validade das certidões é conferida na <b>data da sessão</b>, não na de hoje.</p>';
Gc += '<input type="file" id="cpl-hab-arq" accept=".pdf,.jpg,.jpeg,.png,.tif,.tiff,.bmp,.gif,.webp,.docx,.xlsx,.zip" multiple hidden>' +
'<input type="file" id="cpl-hab-pasta" webkitdirectory multiple hidden>';
Gc += '<div class="cpl-acoes">' + va("Escolher arquivos", "cpl-hab-arquivos", ua(Bc, ja("analisar_propostas")), "sm") + va("Escolher a pasta do licitante", "cpl-hab-pasta", ua(Bc, ja("analisar_propostas")), "sm") +
va("Limpar escolha", "cpl-hab-limpar", "", "sm ghost") + '<span class="muted" id="cpl-hab-sel">' + (sb.length ? sb.length + " arquivo(s) escolhido(s)" : "nenhum arquivo escolhido") + "</span></div>";
Gc += '<div class="cpl-acoes">' + va("Analisar habilitação", "cpl-hab-analisar", ua(Bc && Cc, !Bc ? ja("analisar_propostas") : "Conecte o CPLPRO ao CertamePRO primeiro (acima)."), "primary") +
'<span class="muted" id="cpl-hab-status" role="status"></span></div>';
if (Ec.length) Gc += '<ul class="cpl-bloqueios" id="cpl-hab-avisos">' + Ec.map(function (Hc) { return "<li>" + u(Hc) + "</li>"; }).join("") + "</ul>";
Gc += '<p class="muted">Os arquivos vão ao serviço só para esta análise e são apagados de lá ao fim. O sistema compara com a ficha de exigências deste processo e <b>apenas sugere</b>; a decisão é sua, exigência por exigência.</p>';
return Gc + "</div>";
}
function Cb(Ac, Bc, Cc, Dc) {
var Ec = v(Bc.exigencias).filter(function (Lc) { return Lc.id === Cc.id; })[0] || { descricao: Cc.id, grupo: "" }, Fc = Bc.decisoes[Cc.id];
var Gc = { atende: "atende", nao_atende: "nao_atende", diligencia: "diligencia" }[Cc.situacao] || "", Hc = Fc ? Fc.situacao : Gc;
var Ic = v(Cc.provas).map(function (Lc) { return u(Lc.arquivo) + (Lc.pagina ? ", p. " + u(Lc.pagina) : "") + (Lc.trecho ? ' — «' + u(Lc.trecho) + "»" : ""); });
var Jc = '<tr data-ex="' + u(Cc.id) + '"><td><b>' + u(Cc.id) + "</b><br>" + u(Ec.descricao) + "</td>";
Jc += "<td>" + d.pilula((j.SITUACOES[Cc.situacao] || {}).nome || Cc.situacao, zb(Cc.situacao)) + '<br><span class="muted">' + u(Cc.motivo) + "</span>" +
(Cc.regra ? ra("Regra aplicada pelo serviço: " + Cc.regra, "contrato de análise de habilitação", false, "Regra") : "") + "</td>";
Jc += "<td>" + (Ic.length ? Ic.join("<br>") : '<span class="muted">sem prova</span>') + "</td>";
var Kc = '<option value="">— escolha —</option>' + j.DECISAO_ORDEM.map(function (Lc) { return '<option value="' + Lc + '"' + (Lc === Hc ? " selected" : "") + ">" + u(j.DECISOES[Lc].nome) + "</option>"; }).join("");
Jc += "<td>" + (Fc ? d.pilula((Fc.origem === "confirmado" ? "confirmado: " : "alterado: ") + j.DECISOES[Fc.situacao].curto, Db(Fc.situacao) ? "erro" : (Fc.situacao === "diligencia" ? "alerta" : "ok")) + '<br><span class="muted">' + u(Fc.por || "") + " · " + u(B(Fc.em)) + (Fc.motivo ? " · " + u(Fc.motivo) : "") + "</span><br>" : d.pilula("pendente de decisão", "alerta") + "<br>");
Jc += '<select class="cpl-hab-sel" aria-label="Decisão da exigência ' + u(Cc.id) + '"' + (Dc ? "" : " disabled") + ">" + Kc + "</select> " +
'<input class="cpl-hab-mot" placeholder="Motivo (obrigatório ao alterar)" aria-label="Motivo da decisão ' + u(Cc.id) + '"' + (Dc ? "" : " disabled") + "> " +
va(Fc ? "Alterar" : "Registrar", "cpl-hab-decidir", ' data-lic="' + u(Bc.id) + '" data-ex="' + u(Cc.id) + '"' + (Dc ? "" : " disabled"), "sm") + "</td></tr>";
return Jc;
}
function Db(Ac) { return Ac === "nao_atende" || Ac === "nao_apresentou"; }
function Eb(Ac, Bc, Cc) {
var Dc = j.consolidar(Bc), Ec = j.ordem(Ac, Bc.id), Fc = j.podeGerar;
var Gc = { habilitado: "ok", inabilitado: "erro", em_diligencia: "alerta", pendente: "alerta", sem_analise: "neutro" }[Dc.status];
var Hc = '<section class="cpl-prop cpl-hab-lic" data-lic="' + u(Bc.id) + '"><h3>Licitante ' + Ec + " — " + u(Bc.razaoSocial || "(sem razão social)") + " " + d.pilula(j.STATUS_ROTULO[Dc.status], Gc) + "</h3>";
Hc += '<p class="muted">CNPJ ' + u(j.mascaraCnpj(Bc.cnpj)) + " · sessão " + u(B(Bc.dataSessao)) + " · " + v(Bc.resultados).length + " exigência(s): " + Dc.atendidas.length + " atendida(s), " + Dc.diligencia.length + " em diligência, " + Dc.inabilita.length + " inabilitante(s), " + Dc.pendentes.length + " pendente(s)</p>";
var Ic = Bc.licitanteLido || {};
if (Ic.confere === false) Hc += d.aviso({ tom: "alerta", titulo: "O CNPJ lido nos documentos (" + u(j.mascaraCnpj(Ic.cnpjLido || "")) + ") não confere com o informado.", texto: "Confira se os arquivos são mesmo deste licitante." });
if (Ic.sancoes && Ic.sancoes.situacao) Hc += '<p class="muted">Sanções (CEIS/CNEP): ' + u(Ic.sancoes.situacao) + (Ic.sancoes.texto ? " — " + u(Ic.sancoes.texto) : "") + "</p>";
v(Bc.avisos).forEach(function (Lc) { Hc += '<p class="muted">Aviso do serviço: ' + u(Lc) + "</p>"; });
var Jc = {};
v(Bc.resultados).forEach(function (Lc) { var Mc = v(Bc.exigencias).filter(function (Nc) { return Nc.id === Lc.id; })[0] || {}; (Jc[Mc.grupo || "outros"] = Jc[Mc.grupo || "outros"] || []).push(Lc); });
j.GRUPOS.concat([{ id: "outros", nome: "Outras" }]).forEach(function (Lc) {
if (!Jc[Lc.id]) return;
Hc += "<details open><summary><b>" + u(Lc.nome) + "</b> (" + Jc[Lc.id].length + ")</summary>" +
'<table class="tbl cpl-hab-tab"><thead><tr><th>EXIGÊNCIA</th><th>RESULTADO DO SERVIÇO</th><th>PROVA</th><th>SUA DECISÃO</th></tr></thead><tbody>' +
Jc[Lc.id].map(function (Mc) { return Cb(Ac, Bc, Mc, Cc); }).join("") + "</tbody></table></details>";
});
if (Dc.diligencia.length) {
Hc += '<div class="cpl-acoes"><label>Prazo da resposta do licitante (escolha da comissão) ' + '<input type="date" class="cpl-hab-prazo" value="' + u((Bc.diligencia && Bc.diligencia.prazo) || "") + '"' + (Cc ? "" : " disabled") + "></label>" +
va("Salvar prazo", "cpl-hab-prazo", ' data-lic="' + u(Bc.id) + '"' + (Cc ? "" : " disabled"), "sm") + "</div>";
}
function Kc(Lc, Mc) {
var Nc = Fc(Lc, Ac, Bc.id, _());
return va(Mc, "cpl-hab-doc", ' data-lic="' + u(Bc.id) + '" data-tipo="' + Lc + '"' + ua(Nc.ok, Nc.motivo), "sm ghost");
}
Hc += '<div class="cpl-acoes">' + Kc("relatorio", "Relatório de habilitação (.docx)") + Kc("diligencia", "Termo de diligência (.docx)") + Kc("inabilitacao", "Comunicado de inabilitação (.docx)") +
va("Recurso: alegações e conclusão", "cpl-hab-recurso", ' data-lic="' + u(Bc.id) + '"' + ua(Cc, ja("analisar_propostas")), "sm ghost") + Kc("recurso", "Quadro do recurso (.docx)") + "</div>";
return Hc + "</section>";
}
function Fb(Ac) {
var Bc = ia("analisar_propostas"), Cc = v(Ac.habilitacao && Ac.habilitacao.licitantes);
var Dc = '<section id="cpl-hab"><h3>Habilitação dos licitantes</h3>' + Ab(Ac) + Bb(Ac, Bc);
if (!Cc.length) Dc += d.vazio({ icone: "documentos", titulo: "Nenhum licitante analisado", texto: "Escolha os arquivos do licitante, informe o CNPJ e a data da sessão e clique em «Analisar habilitação»." });
Cc.forEach(function (Jc) { Dc += Eb(Ac, Jc, Bc); });
if (Cc.length) {
var Ec = j.podeGerar("ata", Ac, null, _()), Fc = j.podeGerar("adjudicacao", Ac, null, _()), Gc = j.podeGerar("homologacao", Ac, null, _());
var Hc = Cc.filter(function (Jc) { return j.consolidar(Jc).status === "habilitado"; });
var Ic = Ac.habilitacao && Ac.habilitacao.adjudicatarioId;
Dc += '<div class="cpl-form" id="cpl-hab-fim"><h3>Resultado, adjudicação e homologação</h3>' +
'<div class="cpl-acoes">' + va("Ata de julgamento e habilitação (.docx)", "cpl-hab-doc", ' data-tipo="ata"' + ua(Ec.ok, Ec.motivo), "sm") + "</div>" +
'<div class="cpl-acoes">' + sa("Licitante a adjudicar (só habilitado)", '<select id="cpl-hab-adj"' + (ia("adjudicar") ? "" : " disabled") + '><option value="">— escolha —</option>' + Hc.map(function (Jc) { return '<option value="' + u(Jc.id) + '"' + (Jc.id === Ic ? " selected" : "") + ">Licitante " + j.ordem(Ac, Jc.id) + " — " + u(Jc.razaoSocial || j.mascaraCnpj(Jc.cnpj)) + "</option>"; }).join("") + "</select>") +
va("Escolher", "cpl-hab-adjudicatario", ua(ia("adjudicar"), ja("adjudicar")), "sm") + "</div>" +
'<div class="cpl-acoes">' + va("Minuta de adjudicação (.docx)", "cpl-hab-doc", ' data-tipo="adjudicacao"' + ua(Fc.ok, Fc.motivo), "sm") + va("Minuta de homologação (.docx)", "cpl-hab-doc", ' data-tipo="homologacao"' + ua(Gc.ok, Gc.motivo), "sm") + "</div>" +
'<p class="muted">As minutas só saem sem nenhuma exigência pendente ou em diligência, com o licitante escolhido habilitado. Quem adjudica e homologa é a autoridade competente.</p></div>';
}
return Dc + "</section>";
}
function Gb() {
return { cnpj: rc("cpl-hab-cnpj"), razao: rc("cpl-hab-razao"), sessao: rc("cpl-hab-sessao") };
}
function Hb(Ac, Bc) {
var Cc = Array.prototype.slice.call(Ac || []), Dc = {};
sb.forEach(function (Fc) { Dc[Fc.name] = (Dc[Fc.name] || 0) + 1; });
Cc.forEach(function (Fc) {
var Gc = Fc.name;
if (Dc[Gc]) { Dc[Gc]++; var Hc = Gc.lastIndexOf("."); var Ic = (Hc > 0 ? Gc.slice(0, Hc) : Gc) + " (" + Dc[Gc] + ")" + (Hc > 0 ? Gc.slice(Hc) : ""); try { Fc = new a.File([Fc], Ic, { type: Fc.type }); } catch (Jc) {} }
else Dc[Gc] = 1;
sb.push(Fc);
});
var Ec = document.getElementById("cpl-hab-sel");
if (Ec) Ec.textContent = sb.length + " arquivo(s) escolhido(s)";
}
function Ib(Ac) {
var Bc = v(Ac.historico).slice().reverse();
if (!Bc.length) return d.secao({ corpoHtml: d.vazio({ icone: "documentos", titulo: "Sem histórico ainda", texto: "Cada mudança do processo é registrada com quem fez, quando e o antes/depois." }) });
return d.secao({ titulo: "Histórico do processo", sub: "Somente leitura.", corpoHtml: '<table class="tbl" id="cpl-tab-hist"><thead><tr><th>QUANDO</th><th>QUEM</th><th>O QUÊ</th><th>ANTES</th><th>DEPOIS</th></tr></thead><tbody>' + Bc.map(function (Cc) {
return "<tr><td>" + u(C(Cc.em)) + "</td><td>" + u(Cc.quem || "—") + "</td><td>" + u(Cc.acao) + "</td><td>" + u(Cc.antes == null ? "" : Cc.antes) + "</td><td>" + u(Cc.depois == null ? "" : Cc.depois) + "</td></tr>";
}).join("") + "</tbody></table>" });
}
function Jb(Ac) { return "cplpro:" + t() + ":" + Ac; }
function Kb(Ac) {
if (typeof crypto === "undefined" || !crypto.subtle) return Promise.reject(new Error("este navegador não calcula SHA-256 (use https ou localhost)"));
return crypto.subtle.digest("SHA-256", Ac).then(function (Bc) {
var Cc = new Uint8Array(Bc), Dc = "", Ec; for (Ec = 0; Ec < Cc.length; Ec++) Dc += (Cc[Ec] < 16 ? "0" : "") + Cc[Ec].toString(16);
return Dc;
});
}
function Lb(Ac) {
return new Promise(function (Bc, Cc) {
var Dc = new FileReader(); Dc.onload = function () { Bc(new Uint8Array(Dc.result)); }; Dc.onerror = function () { Cc(Dc.error || new Error("não consegui ler " + Ac.name)); }; Dc.readAsArrayBuffer(Ac);
});
}
function Mb(Ac, Bc) {
return new Promise(function (Cc) {
if (!/.pdf$/i.test(Bc.nome) || e.classificarArquivo({ nome: Bc.nome, ext: Bc.ext }).confianca !== "baixa" || !b._pdfTexto) { Cc(); return; }
var Dc = false, Ec = function (Fc) { if (Dc) return; Dc = true; if (Fc && String(Fc).replace(/s/g, "")) Bc.texto = String(Fc); Cc(); };
setTimeout(function () { Ec(""); }, 20000);
try { b._pdfTexto(Ac, Ec, { paginas: 2 }); } catch (Fc) { Ec(""); }
});
}
function Nb(Ac) {
var Bc = Y(); if (!Bc) return;
var Cc = la(Bc, "editar_acervo"); if (!Cc) return;
var Dc = Array.prototype.slice.call(Ac || []);
if (!Dc.length) return;
var Ec = document.getElementById("cpl-acervo-status"); if (Ec) Ec.textContent = "Lendo " + Dc.length + " arquivo(s)…";
var Fc = [], Gc = 0, Hc = [];
var Ic = Promise.resolve();
Dc.forEach(function (Jc) {
Ic = Ic.then(function () {
return Lb(Jc).then(function (Kc) {
return Kb(Kc).then(function (Lc) {
var Mc = (/\.([A-Za-z0-9]+)$/.exec(Jc.name) || [])[1] || "";
var Nc = { nome: Jc.name, sha: Lc, ext: Mc, origem: Jc.webkitRelativePath || null, data: Jc.lastModified ? z() : null };
Fc.push(Nc);
return Mb(Jc, Nc).then(function () {
if (Kc.length <= r && typeof Idb !== "undefined") {
var Oc = Kc.buffer.slice(Kc.byteOffset, Kc.byteOffset + Kc.byteLength);
return Idb.set(Jb(Lc), { nome: Jc.name, tipo: Jc.type || "application/octet-stream", dados: Oc }).then(function () {
Gc++;
try { if (Bc.obraId && typeof ArquivosNuvem !== "undefined") ArquivosNuvem.subir(Jb(Lc), { obraId: Bc.obraId, pasta: "documentos", nome: Jc.name, tipo: Jc.type || "application/octet-stream" }, Kc); } catch (Pc) {}
}, function () { Hc.push(Jc.name); });
}
Hc.push(Jc.name);
});
});
});
});
});
Ic.then(function () {
var Jc = Y(); if (!Jc) return;
var Kc = e.adicionarDocumentos(Jc, Fc);
var Lc = Kc.documentos.length - v(Jc.documentos).length;
g.soltarConferencia(Kc, "acervo");
g.registrar(Kc, "acervo:adicionar", v(Jc.documentos).length + " arquivo(s)", Kc.documentos.length + " arquivo(s) (+" + Lc + ")", aa(Cc), A());
if (ma(Kc)) {
V(Lc + " arquivo(s) novo(s) no acervo" + (Fc.length - Lc ? " (" + (Fc.length - Lc) + " já estavam)" : "") + "." + (Hc.length ? " " + Hc.length + " ficou(aram) só como registro com SHA-256 (maior que 60 MB ou sem armazenamento neste navegador)." : ""), "ok");
(App.renderFundo || App.render).call(App);
}
}, function (Jc) { V("Não consegui ler os arquivos: " + (Jc && Jc.message ? Jc.message : Jc), "erro"); if (Ec) Ec.textContent = ""; });
}
function Ob(Ac) {
if (!Ac || !Ac.sha || typeof Idb === "undefined") { V("Este arquivo só existe como registro (sem os bytes neste aparelho).", "info"); return; }
Idb.get(Jb(Ac.sha)).then(function (Bc) {
if (!Bc || !Bc.dados) { V("O arquivo não está neste computador — foi adicionado em outro aparelho ou era grande demais.", "info"); return; }
var Cc = URL.createObjectURL(new Blob([new Uint8Array(Bc.dados)], { type: Bc.tipo || "application/octet-stream" }));
var Dc = a.open(Cc, "_blank");
if (!Dc) { var Ec = document.createElement("a"); Ec.href = Cc; Ec.download = Ac.nome; document.body.appendChild(Ec); Ec.click(); Ec.remove(); }
setTimeout(function () { URL.revokeObjectURL(Cc); }, 120000);
}, function () { V("Não consegui abrir o arquivo.", "erro"); });
}
function Pb(Ac, Bc) {
return new Promise(function (Cc) {
if (!b._pdfTexto) { Cc(""); return; }
var Dc = false, Ec = function (Fc) { if (Dc) return; Dc = true; Cc(Fc ? String(Fc) : ""); };
setTimeout(function () { Ec(""); }, 30000);
try { b._pdfTexto(Ac, Ec, { paginas: Bc }); } catch (Fc) { Ec(""); }
});
}
function Qb(Ac) {
return new Promise(function (Bc) {
if (typeof App === "undefined" || !App._lerPlanilha) { Bc(null); return; }
var Cc = false, Dc = function (Ec) { if (Cc) return; Cc = true; Bc(Ec); };
setTimeout(function () { Dc(null); }, 30000);
try { App._lerPlanilha(Ac, function (Ec, Fc) { Dc(Fc || !Ec || !Ec.length ? null : Ec); }); } catch (Ec) { Dc(null); }
});
}
function Rb(Ac, Bc, Cc, Dc) {
if (Cc.length > r || typeof Idb === "undefined") return Promise.resolve();
var Ec = Cc.buffer.slice(Cc.byteOffset, Cc.byteOffset + Cc.byteLength);
return Idb.set(Jb(Dc), { nome: Bc.name, tipo: Bc.type || "application/octet-stream", dados: Ec }).then(function () {
try { if (Ac.obraId && typeof ArquivosNuvem !== "undefined") ArquivosNuvem.subir(Jb(Dc), { obraId: Ac.obraId, pasta: "documentos", nome: Bc.name, tipo: Bc.type || "application/octet-stream" }, Cc); } catch (Fc) {}
}, function () {});
}
function Sb(Ac, Bc) {
var Cc = [], Dc = [], Ec = Promise.resolve();
Bc.forEach(function (Fc) {
Ec = Ec.then(function () {
return Lb(Fc).then(function (Gc) {
return Kb(Gc).then(function (Hc) {
var Ic = ((/\.([A-Za-z0-9]+)$/.exec(Fc.name) || [])[1] || "").toLowerCase();
var Jc = { nome: Fc.name, sha: Hc, ext: Ic, origem: Fc.webkitRelativePath || null, data: z() };
var Kc = e.classificarArquivo({ nome: Fc.name, ext: Ic }), Lc = Promise.resolve();
if (Ic === "docx") Lc = i.textoDocx(Gc, fc()).then(function (Nc) { if (Nc.ok) Jc.texto = Nc.texto; else Dc.push("«" + Fc.name + "»: " + Nc.erro); });
else if (Ic === "pdf" && Kc.tipo === "orcamento_planilha" && typeof PlanilhaPDF !== "undefined" && PlanilhaPDF && typeof PlanilhaPDF.ler === "function") {
var Mc = Gc.buffer.slice(Gc.byteOffset, Gc.byteOffset + Gc.byteLength);
Lc = Promise.resolve().then(function () { return PlanilhaPDF.ler(Mc, { nome: Fc.name }); }).then(function (Nc) { if (Nc && Nc.itens && Nc.itens.length) Jc.planilhaPdf = Nc; else Dc.push("«" + Fc.name + "»: a leitura do PDF não achou itens de planilha."); },
function (Nc) { Dc.push("«" + Fc.name + "»: não consegui ler a planilha do PDF (" + (Nc && Nc.message ? Nc.message : Nc) + ")."); });
}
else if (Ic === "pdf" && Kc.tipo === "art_rrt") Lc = Pb(Fc, 2).then(function (Nc) { if (Nc) Jc.texto = Nc; });
else if (Ic === "pdf" && Kc.tipo === "memorial_descritivo") Lc = Pb(Fc, 40).then(function (Nc) { if (Nc) Jc.texto = Nc; else Dc.push("«" + Fc.name + "»: não consegui ler o texto do PDF (imagem escaneada?)."); });
else if (Ic === "pdf" && Kc.confianca === "baixa") Lc = Pb(Fc, 2).then(function (Nc) { if (Nc) Jc.texto = Nc; });
else if ((Ic === "xlsx" || Ic === "xls" || Ic === "csv") && Gc.length <= 25 * 1024 * 1024) Lc = Qb(Fc).then(function (Nc) { if (Nc) Jc.matriz = Nc; else Dc.push("«" + Fc.name + "»: não consegui ler a planilha."); });
return Lc.then(function () { Cc.push(Jc); return Rb(Ac, Fc, Gc, Hc); });
});
}, function () { Dc.push("«" + Fc.name + "»: não consegui ler o arquivo."); });
});
});
return Ec.then(function () { return { ents: Cc, erros: Dc }; });
}
function Tb(Ac, Bc) {
try {
if (Ac === "SINAPI") return (typeof Sinapi !== "undefined" && Sinapi.carregado === true) ? Sinapi.obter(Bc) : null;
return (typeof Bases !== "undefined" && Bases.obter) ? Bases.obter(Ac, Bc) : null;
} catch (Cc) { return null; }
}
function Ub(Ac, Bc, Cc) {
Ac.etapas = []; var Dc = 0, Ec = [], Fc = {};
Bc.etapas.forEach(function (Gc) {
Orcamento.addEtapa(Ac, Gc.nome);
var Hc = Ac.etapas[Ac.etapas.length - 1].id;
Gc.itens.forEach(function (Ic) {
var Jc = null, Kc = null, Lc, Mc;
if (Ic.codigo) for (Mc = 0; Mc < Cc.length && !Jc; Mc++) { Jc = Tb(Cc[Mc].catId, Ic.codigo); if (Jc) Kc = Cc[Mc].catId; }
if (Jc) {
Dc++; Fc[Kc] = (Fc[Kc] || 0) + 1;
Lc = { codigo: Jc.codigo, baseFonte: Kc === "SINAPI_DES" ? "SINAPI" : Kc, descricao: Ic.descricao || Jc.descricao, unidade: Ic.unidade || Jc.unidade, custoUnitario: Util.num(Jc.custoUnitario),
custoMO: Util.num(Jc.custoMO), custoMAT: Util.num(Jc.custoMAT), custoEQ: Util.num(Jc.custoEQ) };
} else {
Ec.push(Ic.codigo ? Ic.codigo : Ic.descricao);
Lc = { codigo: Ic.codigo || "", descricao: Ic.descricao, unidade: Ic.unidade || "un", custoUnitario: Util.num(Ic.custoUnitario) };
}
Orcamento.addItem(Ac, Hc, Lc, Ic.quantidade);
});
});
if (typeof BaseExigida !== "undefined") BaseExigida.marcar(Ac, Cc);
return { casados: Dc, semBase: Ec, porBase: Fc };
}
function Vb(Ac, Bc, Cc) {
var Dc = Bc.filter(function (Fc) { return Cc && Cc[Fc.catId] > 0; })[0];
if (!Dc) return { base: "", competencia: "" };
if (Dc.catId === "SINAPI" || Dc.catId === "SINAPI_DES") {
var Ec = Dc.catId === "SINAPI_DES" || Ac.desonerado;
return { base: "SINAPI/" + (Ac.uf || Dc.uf || "") + (Ec ? " desonerado" : " não desonerado"), competencia: Dc.competencia || Ac.competenciaSinapi || "" };
}
return { base: Dc.base + "/" + (Dc.uf || "") + (Dc.regime === "desonerado" ? " desonerado" : (Dc.regime === "onerado" ? " não desonerado" : "")), competencia: Dc.competencia || "" };
}
function Wb(Ac, Bc, Cc, Dc, Ec, Fc) {
var Gc = ea(Ac); if (!Gc) return null;
var Hc = Bc > 0 ? Vb(Ac, Dc || [], Ec) : { base: "", competencia: "" };
if (Bc > 0 && !Hc.base) Hc = { base: "SINAPI/" + (Ac.uf || "") + (Ac.desonerado ? " desonerado" : " não desonerado"), competencia: Ac.competenciaSinapi || "" };
return { id: Ac.id, base: Hc.base, competencia: Hc.competencia, total: Gc.precoVenda, origem: Fc || null,
baseExigida: (Dc || []).map(function (Ic) { return { catId: Ic.catId, uf: Ic.uf, competencia: Ic.competencia, regime: Ic.regime, motivo: Ic.motivo, precificou: (Ec && Ec[Ic.catId]) || 0 }; }),
linhas: Gc.linhas.map(function (Ic) { return { numero: Ic.numero, codigo: Ic.codigo || "", descricao: Ic.descricao, unidade: Ic.unidade, quantidade: Ic.quantidade, precoTotal: Ic.precoTotal }; }),
assinatura: k.assinaturaOrc(Ac), casados: Bc, semBase: Cc };
}
function Xb(Ac, Bc, Cc, Dc) {
var Ec = []; try { Ec = v(Store.listarOrcamentos(t())); } catch (Pc) { Ec = []; }
var Fc = Ac.preparo && Ac.preparo.orcamento ? Ac.preparo.orcamento : null;
var Gc = Fc ? Ec.filter(function (Pc) { return Pc.id === Fc.id; })[0] : null;
var Hc = Dc && Dc.usadas ? Dc.usadas : [];
if (!Hc.length && !Gc) Cc.push("Nenhuma base de preços ficou instalada neste aparelho: os itens entraram sem preço. Use «Tentar de novo» (ou monte outra vez) com a internet ligada.");
var Ic = Bc.deOnde === "pdf" ? "planilha em PDF" : "planilha";
var Jc = {}; if (Fc) v(Fc.baseExigida).forEach(function (Pc) { Jc[Pc.catId] = Pc.precificou || 0; });
if (Gc) {
var Kc = Hc.length > 0 && (Fc.casados || 0) === 0 && v(Fc.semBase).length > 0 && k.assinaturaOrc(Gc) === Fc.assinatura;
if (Fc.sha === Bc.sha && !Kc) return Wb(Gc, Fc.casados || 0, v(Fc.semBase), Hc, Jc, Fc.origem || Ic);
if (k.assinaturaOrc(Gc) === Fc.assinatura) {
var Lc = Ub(Gc, Bc, Hc);
if (!Store.salvarOrcamento(t(), Gc)) throw new Error("não consegui gravar o orçamento atualizado");
return Wb(Gc, Lc.casados, Lc.semBase, Hc, Lc.porBase, Ic);
}
Cc.push("A planilha da pasta mudou, mas o orçamento já tem edições suas: ele NÃO foi alterado. Confira as diferenças antes de seguir.");
return Wb(Gc, Fc.casados || 0, v(Fc.semBase), Hc, Jc, Fc.origem || Ic);
}
if (Ac.orcamentoId) { Cc.push("O processo já usa um orçamento escolhido por você: a planilha da pasta não criou outro."); return null; }
var Mc = ba(Ac.obraId) || (Dc && Dc.obraInfo ? ba(Dc.obraInfo.id) : null);
var Nc = Orcamento.novo({ nome: "Orçamento de referência — " + (Mc ? Mc.nome : (Ac.objeto ? String(Ac.objeto).substring(0, 50) : Bc.arquivo)), obra: Mc ? Mc.nome : "" });
var Oc = Ub(Nc, Bc, Hc);
if (!Store.salvarOrcamento(t(), Nc)) throw new Error("não consegui gravar o orçamento");
return Wb(Nc, Oc.casados, Oc.semBase, Hc, Oc.porBase, Ic);
}
function Yb(Ac, Bc, Cc, Dc, Ec) {
var Fc = { obraInfo: null, baseCtx: null, lista: [], usadas: [], resultado: null };
if (Dc.demanda !== false) {
try {
var Gc = k.decidirObra(Ac, Bc, v(c.lista("obras")), A());
if (Gc.acao === "criar" || Gc.acao === "atualizar") {
var Hc = Store.salvar(t(), "obras", Gc.obra);
if (Hc) Fc.obraInfo = { id: Hc.id, criada: Gc.criada, assinatura: Gc.assinatura, arquivo: Gc.arquivo, nome: Hc.nome };
else Ec.push("Não consegui gravar a obra deduzida dos documentos (" + Gc.obra.nome + ").");
} else if (Gc.acao === "nenhuma" && Gc.obra && Gc.obra.origemPreparo) {
Fc.obraInfo = { id: Gc.obraId, criada: false, assinatura: Gc.obra.origemPreparo.assinatura, nome: Gc.obra.nome };
}
} catch (Oc) { Ec.push("Não consegui preparar a obra: " + (Oc && Oc.message ? Oc.message : Oc)); }
}
if (!Cc || typeof BaseExigida === "undefined") return Promise.resolve(Fc);
var Ic = Bc.memorial || {}, Jc = Bc.baseDeclarada || {};
var Kc = Ac.tipoObjeto;
if (!Kc && Ic.objeto) { var Lc = e.sugerirTipoObjeto(Ic.objeto); if (Lc.length && (Lc.length === 1 || Lc[0].pontos > Lc[1].pontos)) Kc = Lc[0].tipo; }
var Mc = Ic.uf || Jc.uf || "";
if (!Mc) { Ec.push("Não achei a UF da obra nos documentos (memorial ou cabeçalho da planilha): a base de preços não foi escolhida sozinha. Informe a UF no orçamento."); return Promise.resolve(Fc); }
Fc.baseCtx = { uf: Mc, municipio: Ic.municipio || "", regulamentoId: Ac.regulamentoId || "", recursoFederal: Ac.recursoFederal === true, tipoObjeto: Kc || "",
competencia: Jc.competencia || "", regime: Jc.regime || "" };
Fc.lista = BaseExigida.resolver(Fc.baseCtx);
var Nc = function () { try { return Bases.lista(); } catch (Oc) { return []; } };
return BaseExigida.garantir(Fc.lista, { instalar: BaseExigida.instaladorPadrao(), instaladas: Nc,
onProgresso: function (Oc) { $b("Montando o processo a partir da pasta — " + Oc); } }).then(function (Oc) {
Fc.resultado = Oc; Fc.usadas = BaseExigida.usadas(Fc.lista, Nc());
Oc.avisos.forEach(function (Pc) { Ec.push(Pc); });
Oc.falhou.forEach(function (Pc) { Ec.push(Pc.motivo); });
Oc.precisaImportar.forEach(function (Pc) { Ec.push(Pc.motivo); });
Fc.usadas.forEach(function (Pc) { if (Pc.divergeDoPedido) Ec.push("Usando " + Pc.base + " " + Pc.uf + " de " + BaseExigida.fmtComp(Pc.competencia) + " — a planilha pede " + BaseExigida.fmtComp(Fc.baseCtx.competencia) + ". Confira antes de usar em edital."); });
return Fc;
}, function (Oc) { Ec.push("Não consegui preparar a base de preços: " + (Oc && Oc.message ? Oc.message : Oc)); return Fc; });
}
function Zb(Ac, Bc) {
var Cc = Ac && Ac.resultado; if (!Cc || Cc.ok) return;
var Dc = "", Ec = [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }];
Cc.falhou.forEach(function (Fc) { Dc += "<p>" + u(Fc.motivo) + "</p>"; });
Cc.precisaImportar.forEach(function (Fc) { Dc += "<p>" + u(Fc.motivo) + "</p>"; });
if (Cc.tentarDeNovo && Bc) Ec.push({ texto: "Tentar de novo", classe: "primary", onClick: function () { UI.fecharModal(); Bc(); } });
if (Cc.precisaImportar.length) Ec.push({ texto: "Importar meu arquivo", classe: "primary", onClick: function () { UI.fecharModal(); if (App.abrirTabelas) App.abrirTabelas(); } });
UI.modal("A base de preços não ficou pronta", Dc + '<p class="muted">Os itens que dependem dela entraram sem preço e estão marcados como pendência no passo 6. Nada foi inventado.</p>', Ec);
}
function _b(Ac, Bc) {
var Cc = Y(); if (!Cc) return Promise.resolve(null);
var Dc = la(Cc, "editar_acervo"); if (!Dc) return Promise.resolve(null);
var Ec = {}; e.PASSOS.forEach(function (Jc) { Ec[Jc.id] = ia(g.ACAO_DO_PASSO[Jc.id]); });
var Fc = document.getElementById("cpl-acervo-status");
var Gc = "Montando o processo a partir da pasta (" + Ac.length + " arquivo(s))…";
if (Fc) Fc.textContent = Gc;
b._cplMontando = true; V(Gc, "info"); $b(Gc);
var Hc = Date.now(), Ic = null;
return Sb(Cc, Ac).then(function (Jc) {
var Kc = Y(); if (!Kc) return null;
var Lc = k.analisar({ arquivos: Jc.ents }), Mc = k.planoOrcamento(Lc), Nc = null, Oc = Jc.erros.slice();
return Yb(Kc, Lc, Mc, Ec, Oc).then(function (Pc) {
Ic = Pc;
if (Mc && Ec.orcamento && Ec.quantitativos) { try { Nc = Xb(Kc, Mc, Oc, Pc); } catch (Tc) { Oc.push("Não consegui criar o orçamento: " + (Tc && Tc.message ? Tc.message : Tc)); } }
else if (Mc) Oc.push("Seu perfil não edita orçamento e quantitativos: a planilha foi lida, mas o orçamento não foi criado.");
var Qc = k.aplicar(Kc, Lc, { agora: A(), permitidos: Ec, orcInfo: Nc, obraInfo: Pc.obraInfo, baseCtx: Pc.baseCtx, padroes: true, orgao: La(), processos: W() });
b._cplMontando = false;
if (!Qc.mudou) { V("Nada novo: o processo já estava montado com esta pasta (rodar de novo não duplica nada).", "info"); (App.renderFundo || App.render).call(App); Zb(Pc, function () { _b(Ac, Bc); }); return Qc; }
var Rc = Qc.p;
Oc.forEach(function (Tc) { Rc.preparo.resumo.avisos.push(Tc); });
g.registrar(Rc, "preparo:pasta", Jc.ents.length + " arquivo(s) na pasta", "o sistema preencheu " + Rc.preparo.resumo.preencheu + " campo(s) em " + Rc.preparo.resumo.passosTocados + " passo(s)", aa(Dc), A());
if (!ma(Rc)) return null;
b._cplPasso = "demanda"; b._cplAba = "passos"; b._cplView = "proc";
var Sc = k.situacao(Rc);
V("O sistema preencheu " + Rc.preparo.resumo.preencheu + " campos em " + Rc.preparo.resumo.passosTocados + " passos; faltam " + Sc.faltamTotal + " decisões suas. (" + Math.max(1, Math.round((Date.now() - Hc) / 1000)) + " s)", "ok");
App.render();
Zb(Pc, function () { _b(Ac, Bc); });
return Qc;
});
}, function (Jc) { b._cplMontando = false; V("Não consegui montar o processo: " + (Jc && Jc.message ? Jc.message : Jc), "erro"); return null; })
.then(function (Jc) { $b(null); return Jc; }, function (Jc) { $b(null); throw Jc; });
}
function $b(Ac) {
var Bc = document.getElementById("cpl-preparo-andamento");
if (Ac === null) { if (Bc && Bc.parentNode) Bc.parentNode.removeChild(Bc); return; }
if (!Bc) { Bc = document.createElement("div"); Bc.id = "cpl-preparo-andamento"; Bc.className = "cpl-andamento"; Bc.setAttribute("role", "status"); Bc.setAttribute("aria-live", "polite"); document.body.appendChild(Bc); }
Bc.innerHTML = '<span class="cpl-gira" aria-hidden="true"></span><span><b>Montando o processo…</b> ' + u(String(Ac).replace(/^Montando o processo a partir da pasta/, "lendo a pasta")) + "</span>";
}
function ac(Ac, Bc) {
if (Bc === null || Bc === undefined) return "—";
if (typeof Bc === "boolean") return Bc ? "Sim" : "Não";
if (typeof Bc === "object") return lb(Ac, Bc);
return String(Bc);
}
function bc(Ac) {
var Bc = Ac.preparo.resumo, Cc = k.situacao(Ac);
var Dc = Cc.faltam.filter(function (Jc) { return Jc.tipo === "dado"; });
var Ec = '<div class="cpl-preparo" id="cpl-preparo-resumo" role="region" aria-label="Montagem automática a partir da pasta">';
Ec += "<h3>Montagem automática a partir da pasta</h3>";
Ec += '<p class="cpl-preparo-frase" id="cpl-preparo-frase">O sistema preencheu <b>' + Bc.preencheu + "</b> campos em <b>" + Bc.passosTocados + "</b> passos; faltam <b>" + Cc.faltamTotal + "</b> decisões suas.</p>";
var Fc = null; try { Fc = h.gerar(Ac, ha(Ac)); } catch (Jc) { Fc = null; }
if (Fc) Ec += '<p class="muted" id="cpl-preparo-docs">Documentos do processo: ' + (Fc.pendentes ? "<b>" + Fc.pendentes + "</b> campo(s) ainda em branco (dados do órgão, método de cálculo da pesquisa e origem de quantidades — veja o passo 9)." : "nenhum campo em branco.") + "</p>";
Ec += '<p class="muted">Tudo o que o sistema preencheu leva o selo <span class="cpl-selo-sist">sugerido pelo sistema — confira</span>. Nenhum passo foi dado como conferido: o «Conferi» é seu. O que você editar, o sistema não sobrescreve.</p>';
if (Cc.decisoes.length) {
Ec += '<details open id="cpl-preparo-decisoes"><summary><b>Decisões que a lei reserva ao órgão (' + Cc.decisoes.length + ')</b></summary><div class="cpl-pends">' + Cc.decisoes.map(function (Jc) {
return '<div class="cpl-pend" role="listitem"><span><b>' + u(Jc.nome) + "</b> — sugestão pré-marcada: <b>" + u(ac(Jc.id, Jc.sugerido)) + "</b>" + ra(Jc.regra || "", Jc.fonte, Jc.conferir, Jc.nome) + "</span>" +
'<button type="button" class="btn sm" data-gacao="cpl-corrigir" data-passo="parametros" data-campo="' + u(Jc.id) + '" data-item="">Corrigir</button></div>';
}).join("") + "</div></details>";
}
var Gc = Na(Ac).map(function (Jc) { return { msg: "Dado do órgão sem cadastro: " + Jc.rotulo + ".", corrigir: { passo: "orgao", campo: Jc.cadastroId } }; });
var Hc = Dc.map(function (Jc) { return { msg: Jc.msg, corrigir: { passo: Jc.passo, campo: Jc.campo, item: Jc.item === null ? undefined : Jc.item } }; }).concat(Gc);
if (Hc.length) Ec += '<details id="cpl-preparo-dados"><summary><b>Dados que só o órgão tem (' + Hc.length + ")</b></summary>" + Ca(Hc) + "</details>";
var Ic = v(Bc.avisos).concat(v(Bc.lacunas));
if (Ic.length || v(Bc.mantidos).length) {
Ec += '<details id="cpl-preparo-avisos"><summary><b>Avisos</b></summary><ul>' + Ic.map(function (Jc) { return "<li>" + u(Jc) + "</li>"; }).join("") +
(v(Bc.mantidos).length ? "<li>" + Bc.mantidos.length + " campo(s) que você editou foram mantidos: o sistema não sobrescreve o que a pessoa escreveu.</li>" : "") + "</ul></details>";
}
return Ec + "</div>";
}
function cc(Ac, Bc) {
if (typeof Docx === "undefined") { V("A saída em Word não está disponível nesta versão.", "erro"); return false; }
var Cc = { titulo: Bc, data: Util.agoraISO(), aplicativo: (typeof CONFIG !== "undefined" && CONFIG.marca && CONFIG.marca.nome) || "OrçaPRO" };
try { Cc.criador = (typeof Empresa !== "undefined" && Empresa.excelCreator) ? Empresa.excelCreator() : ""; } catch (Ec) { Cc.criador = ""; }
var Dc;
try { Dc = Docx.deHtml(Ac, Cc); } catch (Ec) { V("Não consegui montar o Word: " + (Ec && Ec.message ? Ec.message : Ec), "erro"); return false; }
Util.baixar(Docx.nomeArquivo(Bc), Dc.bytes, Docx.MIME);
V("Word baixado: " + Docx.nomeArquivo(Bc) + ".", "ok");
return true;
}
function dc(Ac, Bc) {
var Cc = h.gerar(Ac, ha(Ac));
return { doc: Cc.docs.filter(function (Dc) { return Dc.id === Bc; })[0], todos: Cc };
}
function ec(Ac) { return "cplpro-modelo:" + t() + ":" + Ac; }
function fc() {
if (typeof DecompressionStream === "undefined" || typeof Response === "undefined") return null;
return function (Ac) { var Bc = new DecompressionStream("deflate-raw"); return new Response(new Blob([Ac]).stream().pipeThrough(Bc)).arrayBuffer().then(function (Cc) { return new Uint8Array(Cc); }); };
}
function gc() { var Ac = {}; h.CAMPOS_MODELO.forEach(function (Bc) { Ac[Bc.id] = Bc.rotulo; }); return Ac; }
function hc(Ac, Bc) {
Util.baixar(Ac, Bc, "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
}
function ic(Ac, Bc) {
var Cc = ka("gerenciar_modelos"); if (!Cc) return;
if (!i.TIPOS[Bc]) { V("Escolha o tipo de documento do modelo.", "erro"); return; }
if (!/\.docx$/i.test(Ac.name)) { V("O modelo precisa ser um arquivo Word (.docx). Salve o seu documento nesse formato e tente de novo.", "erro"); return; }
if (typeof Idb === "undefined") { V("Este navegador não guarda arquivos (IndexedDB indisponível); o modelo não pode ser importado aqui.", "erro"); return; }
var Dc = h.CAMPOS_MODELO.map(function (Ec) { return Ec.id; });
Lb(Ac).then(function (Ec) {
return i.analisar(Ec, Dc, fc()).then(function (Fc) {
if (!Fc.ok) { V("Não importei «" + Ac.name + "»: " + Fc.erro, "erro"); return; }
return Kb(Ec).then(function (Gc) {
var Hc = Ec.buffer.slice(Ec.byteOffset, Ec.byteOffset + Ec.byteLength);
return Idb.set(ec(Gc), { nome: Ac.name, tipo: "docx", dados: Hc }).then(function () {
var Ic = { id: Bc, tipo: Bc, nome: Ac.name, sha: Gc, bytes: Ec.length, campos: Fc.campos, desconhecidos: Fc.desconhecidos, importadoEm: z(), importadoPor: $(), atualizadoEm: A() };
if (!Store.salvar(t(), o, Ic)) { V("Não consegui gravar a ficha do modelo.", "erro"); return; }
V("Modelo de «" + i.TIPOS[Bc].nome + "» importado: " + Fc.campos.length + " campo(s) reconhecido(s)." + (Fc.desconhecidos.length ? " Atenção: " + Fc.desconhecidos.length + " campo(s) que o sistema não conhece (" + Fc.desconhecidos.join(", ") + ") sairão como [CAMPO DESCONHECIDO]." : ""), Fc.desconhecidos.length ? "aviso" : "ok");
(App.renderFundo || App.render).call(App);
}, function () { V("Não consegui guardar o arquivo neste aparelho.", "erro"); });
});
});
}, function (Ec) { V("Não consegui ler o arquivo: " + (Ec && Ec.message ? Ec.message : Ec), "erro"); });
}
function jc(Ac, Bc) {
var Cc = Sa(Bc.id); if (!Cc) return;
if (typeof Idb === "undefined") { V("Este navegador não guarda arquivos; use «Baixar no padrão da casa».", "erro"); return; }
Idb.get(ec(Cc.sha)).then(function (Dc) {
if (!Dc || !Dc.dados) { V("O modelo do órgão para «" + Bc.nome + "» foi importado em outro aparelho e não está neste. Importe-o de novo em «Modelos do órgão» ou use «Baixar no padrão da casa».", "erro"); return; }
return i.preencher(new Uint8Array(Dc.dados), h.valoresModelo(Ac, ha(Ac)), gc(), fc()).then(function (Ec) {
if (!Ec.ok) { V("O modelo do órgão não pôde ser usado: " + Ec.erro + " Nada foi baixado.", "erro"); return; }
hc(Docx.nomeArquivo(h.nomeArquivo({ arquivo: Bc.arquivo }, Ac)), Ec.bytes);
V("Word baixado no modelo do órgão." + (Ec.pendentes ? " Atenção: " + Ec.pendentes + " campo(s) saíram em vermelho ([PREENCHER] ou campo desconhecido)." : ""), Ec.pendentes ? "aviso" : "ok");
});
}, function () { V("Não consegui abrir o modelo do órgão neste aparelho.", "erro"); });
}
function kc(Ac) {
var Bc = Y() || W()[0] || e.novoProcesso({}, "", A());
var Cc = h.gerar(Bc, ha(Bc)).docs.filter(function (Ec) { return Ec.id === Ac; })[0], Dc = [];
if (!Cc) return Dc;
Cc.html.replace(/<h2>([\s\S]*?)<\/h2>/g, function (Ec, Fc) { Dc.push(Fc.replace(/<[^>]+>/g, "").replace(/^\d+\.\s*/, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')); return Ec; });
return Dc;
}
var lc = null;
function mc() {
if (lc) { clearInterval(lc); lc = null; }
var Ac = document.getElementById("cpl-tv"); if (Ac) Ac.remove();
try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen(); } catch (Bc) {}
document.removeEventListener("fullscreenchange", nc);
document.removeEventListener("keydown", oc);
}
function nc() { if (!document.fullscreenElement) mc(); }
function oc(Ac) { if (Ac.key === "Escape") mc(); }
function pc(Ac) {
var Bc = '<h2 class="cpl-tv-tit">' + u(Ac.titulo) + "</h2>";
if (Ac.id === "passos") {
Bc += '<div class="cpl-tv-grade">' + Ac.itens.map(function (Cc) { return '<div class="cpl-tv-cel"><b>' + Cc.total + "</b><span>" + Cc.passo + ". " + u(Cc.passoNome) + "</span></div>"; }).join("") + "</div>";
} else if (Ac.id === "prazos") {
Bc += Ac.itens.length ? '<ul class="cpl-tv-lista">' + Ac.itens.map(function (Cc) { return "<li><b>" + u(Cc.tipoRotulo) + "</b> — " + u(Cc.codigo) + " · " + u(Cc.objeto) + (Cc.data ? " · " + u(B(Cc.data)) : "") + (Cc.dias !== null && Cc.dias !== undefined ? " (" + (Cc.dias === 0 ? "hoje" : "em " + Cc.dias + " dia(s)") + ")" : "") + "</li>"; }).join("") + "</ul>" : '<p class="cpl-tv-vazio">Nenhum prazo próximo.</p>';
} else if (Ac.id === "pendencias") {
Bc += Ac.itens.length ? '<ul class="cpl-tv-lista">' + Ac.itens.map(function (Cc) { return "<li><b>" + Cc.total + "</b> pendência(s) — " + u(Cc.papelNome) + "</li>"; }).join("") + "</ul>" : '<p class="cpl-tv-vazio">Nenhuma pendência.</p>';
} else {
Bc += '<p class="cpl-tv-num">' + Ac.total + "</p>" + (Ac.itens.length ? '<ul class="cpl-tv-lista">' + Ac.itens.map(function (Cc) { return "<li>" + u(Cc.codigo) + " · " + u(Cc.objeto) + " · " + u(B(Cc.dataPublicacao)) + "</li>"; }).join("") + "</ul>" : '<p class="cpl-tv-vazio">Nenhum edital publicado neste mês.</p>');
}
return Bc;
}
function qc() {
mc();
var Ac = b._cplObra;
function Bc() { return g.painel(W().filter(function (Ic) { return !Ac || Ic.obraId === Ac; }), z()); }
var Cc = Bc();
var Dc = document.createElement("div");
Dc.id = "cpl-tv"; Dc.className = "cpl-tv"; Dc.setAttribute("role", "dialog"); Dc.setAttribute("aria-label", "Painel da CPL");
Dc.innerHTML = '<button type="button" class="cpl-tv-fechar" id="cpl-tv-fechar" aria-label="Sair do painel (Esc)">Sair (Esc)</button><div class="cpl-tv-corpo" id="cpl-tv-corpo"></div><div class="cpl-tv-pontos" id="cpl-tv-pontos"></div>';
document.body.appendChild(Dc);
var Ec = 0, Fc = document.getElementById("cpl-tv-corpo"), Gc = document.getElementById("cpl-tv-pontos");
function Hc(Ic) {
Ec = Ic % Cc.quadros.length;
Fc.innerHTML = pc(Cc.quadros[Ec]);
Gc.innerHTML = Cc.quadros.map(function (Jc, Kc) { return '<span class="' + (Kc === Ec ? "ativo" : "") + '"></span>'; }).join("");
Dc.setAttribute("data-quadro", Cc.quadros[Ec].id);
}
Hc(0);
lc = setInterval(function () {
if (Ec + 1 >= Cc.quadros.length) { try { var Ic = Bc(); if (Ic && Ic.quadros && Ic.quadros.length) Cc = Ic; } catch (Jc) {} }
Hc(Ec + 1);
}, 15000);
document.getElementById("cpl-tv-fechar").onclick = mc;
document.addEventListener("keydown", oc);
try { if (Dc.requestFullscreen) { Dc.requestFullscreen().then(function () { document.addEventListener("fullscreenchange", nc); }, function () {}); } } catch (Ic) {}
}
b.cplproPainelDados = function () { return g.painel(W(), z()); };
function rc(Ac) { var Bc = document.getElementById(Ac); return Bc ? String(Bc.value).replace(/^\s+|\s+$/g, "") : ""; }
function sc(Ac) { return Ac === "" ? null : Ac; }
var tc = false;
function uc(Ac, Bc) {
var Cc = Promise.resolve({ usadas: [], resultado: null });
if (!Ac || !Bc || typeof BaseExigida === "undefined") return Cc;
var Dc = Ac.preparo && Ac.preparo.baseCtx ? JSON.parse(JSON.stringify(Ac.preparo.baseCtx)) : null;
var Ec = Dc || { uf: Bc.uf || "", regulamentoId: Ac.regulamentoId || "", recursoFederal: Ac.recursoFederal === true, tipoObjeto: Ac.tipoObjeto || "",
competencia: (Ac.orcamentoRef && Ac.orcamentoRef.competencia) || Bc.competenciaSinapi || "", regime: Bc.desonerado ? "desonerado" : "onerado" };
if (!Ec.uf) return Cc;
var Fc = BaseExigida.resolver(Ec), Gc = function () { try { return Bases.lista(); } catch (Hc) { return []; } };
return BaseExigida.garantir(Fc, { instalar: BaseExigida.instaladorPadrao(), instaladas: Gc, onProgresso: function (Hc) { V(Hc, "info"); } }).then(function (Hc) {
var Ic = BaseExigida.usadas(Fc, Gc());
Hc.falhou.concat(Hc.precisaImportar).forEach(function (Lc) { V(Lc.motivo, "erro"); });
try {
var Jc = Ac.preparo && Ac.preparo.orcamento && Ac.preparo.orcamento.id === Bc.id;
var Kc = typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(Bc);
if (Jc && !Kc && Ic.length) { BaseExigida.marcar(Bc, Ic); Store.salvarOrcamento(t(), Bc); }
} catch (Lc) {}
return { usadas: Ic, resultado: Hc };
}, function () { return { usadas: [], resultado: null }; });
}
function vc() {
var Ac = Y(); if (!Ac || !la(Ac, "editar_orcamento")) return;
var Bc = Ac.preparo && Ac.preparo.oferta; if (!Bc || !Bc.escopo) { V("Esta pasta tem planilha: não há o que orçar pelo escopo.", "erro"); return; }
if (Ac.orcamentoId) { V("O processo já tem orçamento de referência.", "erro"); return; }
var Cc = ba(Ac.obraId);
var Dc = Orcamento.novo({ nome: "Orçamento pelo escopo — " + (Cc ? Cc.nome : (Ac.objeto ? String(Ac.objeto).substring(0, 50) : "processo")), obra: Cc ? Cc.nome : "" });
Dc.etapas = [];
if (!Store.salvarOrcamento(t(), Dc)) { V("Não consegui criar o orçamento.", "erro"); return; }
var Ec = na("orcamento", function (Ic) {
Ic.orcamentoId = Dc.id;
if (Ic.preparo) { Ic.preparo.orcamento = { id: Dc.id, sha: null, assinatura: null, casados: 0, semBase: [], origem: "orçamento pelo escopo", baseExigida: null, leituraPdf: null }; Ic.preparo.oferta = null; }
return { antes: { orcamentoId: null }, depois: { orcamentoId: Dc.id } };
});
if (!Ec) return;
var Fc = Ac.preparo && Ac.preparo.baseCtx; if (Fc && typeof BaseExigida !== "undefined") { try { uc(Y(), Dc); } catch (Ic) {} }
var Gc = Bc.memorial ? String(Bc.memorial) + (Bc.area ? "\nÁrea construída: " + String(Bc.area).replace(".", ",") + " m²." : "") : [Ac.objeto || Bc.texto || "", Ac.tr && Ac.tr.objeto && Ac.tr.objeto !== Ac.objeto ? Ac.tr.objeto : "", Bc.area ? "Área construída: " + String(Bc.area).replace(".", ",") + " m²." : ""].filter(Boolean).join("\n");
if (App.tela === "gestao" && App.irPara && App.irPara("orcamentos") === false) return;
App.abrirOrcamento(Dc.id);
if (typeof App.abrirEscopo === "function") {
App.abrirEscopo();
var Hc = document.getElementById("esc-txt"); if (Hc) Hc.value = Gc;
}
V("Escopo aberto com o texto do memorial. Ao gerar, a cobrança por uso é confirmada antes de qualquer IA.", "info");
}
var wc = {
"cpl-obra": function (Ac) { b._cplObra = Ac && Ac.value != null ? String(Ac.value) : ""; App.render(); },
"cpl-pp-proc": function (Ac) { b._cplId = Ac && Ac.value != null ? String(Ac.value) : ""; App.render(); },
"cpl-pp-usar": function () {
var Ac = a.PrecosPubUI, Bc = a.PrecosPub, Cc = Ac && Ac.pesquisa ? Ac.pesquisa() : null;
if (!Cc || !Cc.mantidos.length) { V("Consulte e deixe ao menos um preço aceito antes de usar no processo.", "erro"); return; }
var Dc = document.getElementById("cpl-pp-proc"), Ec = document.getElementById("cpl-pp-item"), Fc = Ec ? Ec.value : "";
if (!Dc || !Dc.value) { V("Escolha o processo.", "erro"); return; }
if (!Fc) { V("Escolha o item da pesquisa.", "erro"); return; }
b._cplId = Dc.value;
var Gc = Y(), Hc = Gc ? e.pesquisaPrecos.regulamentoEfetivo(Gc) : null;
if (!Hc) { V("Defina o regulamento de pesquisa de preços do processo (passo 8) antes.", "erro"); return; }
if (!Hc.ordem.some(function (Pc) { return Pc.tipo === "contratacao_similar"; })) { V("O regulamento deste processo não prevê «contratação similar» como fonte.", "erro"); return; }
var Ic = F("cpl-pp-fator"); if (Ic === null || !(Ic > 0)) { V("Informe o fator de atualização (1,0000 se não houver).", "erro"); return; }
var Jc = ""; try { var Kc = da(Gc), Lc = ea(Kc); Lc.linhas.forEach(function (Pc) { if (String(Pc.numero) === String(Fc)) Jc = Pc.unidade; }); } catch (Pc) {}
var Mc = Bc.fontesParaProcesso(Cc, { unidade: Jc, fator: Ic });
if (!Mc.fontes.length) { V("Nenhum preço aceito está na unidade do item (" + (Jc || "?") + "). " + Mc.outraUnidade + " ficaram de fora.", "erro"); return; }
var Nc = null;
var Oc = na("orcamento", function (Pc) {
Pc.pesquisa = Pc.pesquisa || { itens: {} }; Pc.pesquisa.itens = Pc.pesquisa.itens || {};
var Qc = Pc.pesquisa.itens[Fc] = Pc.pesquisa.itens[Fc] || { fontes: [], justificativa: null };
var Rc = Bc.mesclarFontes(Qc.fontes, Mc.fontes); Nc = Rc;
var Sc = Bc.registroPesquisa(Cc, { unidade: Jc, fator: Ic, chaves: Mc.fontes.map(function (Vc) { return Vc.origem.chave; }) });
var Tc = JSON.stringify(Qc.pesquisaPublica || null) !== JSON.stringify(Sc);
if (!Rc.adicionadas && !Tc) return null;
Qc.pesquisaPublica = Sc;
var Uc = v(Qc.fontes).length; Qc.fontes = Rc.fontes;
return { antes: "item " + Fc + ": " + Uc + " fonte(s)", depois: "item " + Fc + ": " + Rc.fontes.length + " fonte(s) (+" + Rc.adicionadas + " de preços públicos, consulta " + String(Cc.consultadoEm).slice(0, 10) + ")" };
}, "editar_pesquisa");
if (Oc) { V(Nc.adicionadas + " fonte(s) levada(s) ao item " + Fc + (Nc.repetidas ? " (" + Nc.repetidas + " já estavam lá)" : "") + (Mc.outraUnidade ? "; " + Mc.outraUnidade + " de outra unidade ficaram de fora" : "") + ". Veja no passo de pesquisa de preços.", "ok"); App.render(); }
},
"cpl-pp-item": function (Ac) {
var Bc = a.PrecosPubUI, Cc = Y(); if (!Bc || !Cc || !Ac || Ac.item == null) return;
var Dc = String(Ac.item), Ec = null;
try { ea(da(Cc)).linhas.forEach(function (Fc) { if (String(Fc.numero) === Dc) Ec = Fc; }); } catch (Fc) {}
if (!Ec) { V("Não achei o item " + Dc + " no orçamento do processo.", "erro"); return; }
Bc.prepararItem({ q: Bc.termoDoItem(Ec.descricao), item: Dc, unidade: Ec.unidade, proc: Cc.id, objeto: Cc.objeto || "", processo: g.codigoDe(Cc) });
b._cplId = Cc.id; b._cplView = "precos"; App.render();
Bc.consultarAgora("mapa");
},
"cpl-aba-precos": function () { b._cplView = "precos"; App.render(); },
"cpl-aba-lista": function () { b._cplView = "lista"; App.render(); },
"cpl-aba-papeis": function () { b._cplView = "papeis"; App.render(); },
"cpl-aba-orgao": function () { b._cplView = "orgao"; App.render(); },
"cpl-org-salvar": function () {
if (!ka("gerenciar_orgao")) return;
var Ac = La();
l.CAMPOS.forEach(function (Ec) { var Fc = document.getElementById("cpl-org-" + Ec.id); if (Fc) Ac[Ec.id] = String(Fc.value || "").replace(/^\s+|\s+$/g, ""); });
var Bc = l.validar(Ac);
if (Bc.length) { V(Bc[0].msg, "erro"); var Cc = document.getElementById("cpl-org-" + Bc[0].id); if (Cc && Cc.focus) Cc.focus(); return; }
Ac.atualizadoEm = A();
if (!Store.salvar(t(), p, Ac)) { V("Não consegui gravar o cadastro do órgão. Nada foi alterado.", "erro"); return; }
var Dc = Oa();
V("Cadastro do órgão salvo." + (Dc ? " Atualizei " + Dc + " processo(s) em andamento (só o que o sistema tinha escrito ou estava em branco)." : ""), "ok");
App.render();
},
"cpl-org-timbrado": function () { var Ac = document.getElementById("cpl-org-timbrado-arq"); if (Ac) Ac.click(); },
"cpl-org-timbrado-remover": function () {
if (!ka("gerenciar_orgao")) return;
var Ac = La(); Ac.timbrado = null; Ac.atualizadoEm = A();
if (!Store.salvar(t(), p, Ac)) { V("Não consegui gravar.", "erro"); return; }
V("Timbrado removido.", "ok"); App.render();
},
"cpl-padroes": function () {
var Ac = Y(); if (!Ac) return;
if (!g.editavel(Ac)) { V(g.motivoTravado(Ac), "erro"); return; }
var Bc = {}; e.PASSOS.forEach(function (Ec) { Bc[Ec.id] = ia(g.ACAO_DO_PASSO[Ec.id]); });
if (Bc.minuta === false) { V("Seu perfil não edita a minuta.", "erro"); return; }
var Cc = Ma(); Cc.permitidos = Bc;
var Dc = k.aplicarPadroes(Ac, Cc);
if (!Dc.mudou) { V("Nada a aplicar: os campos já estão preenchidos" + (Dc.mantidos.length ? " (" + Dc.mantidos.length + " editado(s) por você foram mantidos)." : "."), "info"); return; }
g.registrar(Dc.p, "padroes_orgao", null, "padrões do órgão e de rotina: " + (Dc.preenchidos + Dc.atualizados) + " campo(s)", aa("cpl"), A());
if (ma(Dc.p)) { V("Aplicados " + (Dc.preenchidos + Dc.atualizados) + " padrão(ões) do órgão e de rotina, com o selo «sugerido — confira». Confira cada um.", "ok"); App.render(); }
},
"cpl-aba-modelos": function () { if (!ka("gerenciar_modelos")) return; b._cplView = "modelos"; App.render(); },
"cpl-mod-escolher": function (Ac) {
if (!ka("gerenciar_modelos")) return;
b._cplModTipo = Ac.tipo;
var Bc = document.getElementById("cpl-mod-arq"); if (Bc) Bc.click();
},
"cpl-mod-exemplo": function (Ac) {
if (!ka("gerenciar_modelos")) return;
if (typeof Docx === "undefined") { V("A saída em Word não está disponível nesta versão.", "erro"); return; }
var Bc = Ac.tipo, Cc = i.exemploHtml(Bc, h.CAMPOS_MODELO, kc(Bc), ha(Y() || e.novoProcesso({}, "", A())).orgao.nome || "");
var Dc; try { Dc = Docx.deHtml(Cc, { titulo: "Modelo de exemplo - " + i.TIPOS[Bc].nome, data: Util.agoraISO(), aplicativo: "OrçaPRO" }); } catch (Ec) { V("Não consegui montar o exemplo: " + (Ec && Ec.message ? Ec.message : Ec), "erro"); return; }
hc(Docx.nomeArquivo("Modelo de exemplo - " + i.TIPOS[Bc].nome), Dc.bytes);
V("Exemplo baixado. Edite com o texto da procuradoria, mantenha os campos {{...}} e importe de volta.", "ok");
},
"cpl-mod-baixar": function (Ac) {
if (!ka("gerenciar_modelos")) return;
var Bc = Sa(Ac.tipo); if (!Bc) return;
if (typeof Idb === "undefined") { V("Este navegador não guarda arquivos.", "erro"); return; }
Idb.get(ec(Bc.sha)).then(function (Cc) {
if (!Cc || !Cc.dados) { V("O arquivo deste modelo foi importado em outro aparelho e não está neste. Importe-o de novo.", "info"); return; }
hc(Bc.nome, new Uint8Array(Cc.dados));
}, function () { V("Não consegui abrir o arquivo.", "erro"); });
},
"cpl-mod-remover": function (Ac) {
if (!ka("gerenciar_modelos")) return;
var Bc = Sa(Ac.tipo); if (!Bc) return;
UI.modal("Remover o modelo do órgão", "<p>O modelo «" + u(Bc.nome) + "» de <b>" + u(i.TIPOS[Ac.tipo].nome) + "</b> deixa de ser usado; os próximos documentos voltam ao padrão da casa. Os documentos já baixados não mudam.</p>", [
{ texto: "Remover", classe: "primary", onClick: function () {
try { if (typeof Idb !== "undefined" && Idb.del) Idb.del(ec(Bc.sha)); } catch (Cc) {}
Store.excluir(t(), o, Bc.id); UI.fecharModal(); V("Modelo removido.", "ok"); App.render();
} },
{ texto: "Cancelar", onClick: function () { UI.fecharModal(); } }]);
},
"cpl-voltar": function () { b._cplView = "lista"; b._cplId = ""; App.render(); },
"cpl-abrir": function (Ac) { var Bc = X(Ac.id); if (!Bc) return; b._cplId = Bc.id; b._cplView = "proc"; b._cplAba = "passos"; b._cplPasso = g.passoAtual(Bc).id; App.render(); },
"cpl-aba": function (Ac) { b._cplAba = Ac.aba || "passos"; App.render(); },
"cpl-passo": function (Ac) { b._cplPasso = Ac.passo; b._cplFoco = null; App.render(); },
"cpl-ir-atual": function () { var Ac = Y(); if (!Ac) return; b._cplPasso = g.passoAtual(Ac).id; b._cplFoco = null; b._cplAba = "passos"; App.render(); },
"cpl-corrigir": function (Ac) {
if (Ac.passo === "orgao") { b._cplView = "orgao"; b._cplFoco = Ac.campo || null; App.render(); return; }
qa(Ac.passo, Ac.item ? Ac.campo + ":" + Ac.item : Ac.campo); App.render();
},
"cpl-ir-usuarios": function () { if (typeof App !== "undefined" && App.irPara) App.irPara("usuarios"); },
"cpl-porque": function (Ac) {
var Bc = "<p>" + Util.esc(Ac.regra || "") + "</p><p><b>Fonte:</b> " + Util.esc(Ac.fonte || "") + "</p>" +
(Ac.conferir ? '<p class="muted"><span class="cpl-conf">conferir</span> Esta regra ainda precisa da conferência do jurídico do órgão antes de ser tomada como definitiva.</p>' : "");
UI.modal("Por quê? " + (Ac.titulo ? "— " + Ac.titulo : ""), Bc, [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
},
"cpl-novo": function () {
if (!ka("criar_processo")) return;
var Ac = c.lista("obras");
var Bc = '<div class="field cpl-montar-destaque" id="cpl-n-destaque" style="padding:14px 16px;border:2px solid var(--primaria,#1d4f8c);border-radius:10px;margin-bottom:14px"><input type="file" id="cpl-n-pasta" webkitdirectory multiple hidden>' +
'<button type="button" class="btn primary" id="cpl-n-montar" style="width:100%;font-size:1.05em;padding:12px 16px">Montar tudo a partir da pasta</button>' +
'<div class="cpl-sug" id="cpl-n-montar-txt" style="margin-top:8px">Suba a pasta do projeto: o sistema lê o memorial, a planilha orçamentária e o cronograma, cria o processo e preenche os 10 passos o quanto os documentos permitirem. É o caminho mais rápido.</div></div>' +
'<p class="muted" style="margin:0 0 6px"><b>Ou</b> crie o processo em branco, informando só o essencial:</p>';
var Cc = Bc + sa("Secretaria requisitante *", '<input id="cpl-n-sec">') + sa("Objeto *", '<textarea id="cpl-n-obj" rows="3"></textarea>') + sa("Obra", '<select id="cpl-n-obra">' + c.optsRec(Ac, "nome", b._cplObra, "— sem obra —") + "</select>");
UI.modal("Novo processo de licitação", Cc, [
{ texto: "Criar processo em branco", classe: "", onClick: function () {
var Fc = ka("criar_processo"); if (!Fc) return;
var Gc = rc("cpl-n-sec"), Hc = rc("cpl-n-obj"), Ic = rc("cpl-n-obra");
if (!Gc || !Hc) { V("Informe a secretaria e o objeto.", "erro"); return; }
var Jc = e.novoProcesso({ secretaria: Gc, objeto: Hc, obraId: Ic || null }, aa(Fc), A());
g.registrar(Jc, "criar_processo", null, "criado", aa(Fc), A());
try { var Kc = k.aplicarPadroes(Jc, Ma()); if (Kc.mudou) Jc = Kc.p; } catch (Mc) {}
var Lc = ma(Jc); if (!Lc) return;
UI.fecharModal(); b._cplId = Lc.id; b._cplView = "proc"; b._cplAba = "passos"; b._cplPasso = "demanda"; App.render();
} },
{ texto: "Cancelar", onClick: function () { UI.fecharModal(); } }]);
var Dc = document.getElementById("cpl-n-montar"), Ec = document.getElementById("cpl-n-pasta");
if (Dc && Ec) {
Dc.onclick = function () { Ec.click(); };
Ec.onchange = function () {
var Fc = Array.prototype.slice.call(this.files || []); if (!Fc.length) return;
var Gc = ka("criar_processo"); if (!Gc) return;
var Hc = rc("cpl-n-sec"), Ic = rc("cpl-n-obj"), Jc = rc("cpl-n-obra");
var Kc = e.novoProcesso({ secretaria: Hc || null, objeto: Ic || null, obraId: Jc || null }, aa(Gc), A());
g.registrar(Kc, "criar_processo", null, "criado a partir da pasta", aa(Gc), A());
var Lc = ma(Kc); if (!Lc) return;
UI.fecharModal(); b._cplId = Lc.id; b._cplView = "proc"; b._cplAba = "passos"; b._cplPasso = "demanda"; App.render();
_b(Fc, null);
};
}
},
"cpl-criar-obra": function () {
var Ac = Y(); if (!Ac || !la(Ac, "editar_dfd")) return;
UI.modal("Criar obra", sa("Nome da obra *", '<input id="cpl-co-nome">') + '<p class="muted">Os demais dados da obra se completam no módulo Obras.</p>', [
{ texto: "Criar e vincular", classe: "primary", onClick: function () {
var Bc = rc("cpl-co-nome"); if (!Bc) { V("Dê um nome à obra.", "erro"); return; }
var Cc = Store.salvar(t(), "obras", { nome: Bc });
if (!Cc) { V("Não consegui criar a obra.", "erro"); return; }
UI.fecharModal();
na("demanda", function (Dc) { var Ec = Dc.obraId; Dc.obraId = Cc.id; return { antes: { obraId: Ec }, depois: { obraId: Cc.id } }; });
App.render();
} },
{ texto: "Cancelar", onClick: function () { UI.fecharModal(); } }]);
},
"cpl-aceitar-tipo": function (Ac) {
var Bc = na("demanda", function (Cc) { var Dc = Cc.tipoObjeto; Cc.tipoObjeto = Ac.tipo; return { antes: { tipoObjeto: Dc }, depois: { tipoObjeto: Ac.tipo } }; });
if (Bc) { V("Tipo de objeto confirmado.", "ok"); App.render(); }
},
"cpl-salvar-demanda": function () {
var Ac = na("demanda", function (Bc) {
var Cc = { secretaria: Bc.secretaria, requisitante: Bc.requisitante, objeto: Bc.objeto, tipoObjeto: Bc.tipoObjeto, justificativa: Bc.justificativa, pca: Bc.pca, prazoDesejado: Bc.prazoDesejado, recursoFederal: Bc.recursoFederal, sigiloso: Bc.sigiloso, obraId: Bc.obraId };
Bc.secretaria = sc(rc("cpl-secretaria")); Bc.requisitante = sc(rc("cpl-requisitante")); Bc.objeto = sc(rc("cpl-objeto"));
Bc.tipoObjeto = sc(rc("cpl-tipo")); Bc.justificativa = sc(rc("cpl-justificativa")); Bc.pca = sc(rc("cpl-pca")); Bc.prazoDesejado = sc(rc("cpl-prazoDesejado"));
Bc.recursoFederal = Aa(rc("cpl-recursoFederal")); Bc.sigiloso = Aa(rc("cpl-sigiloso")); Bc.obraId = sc(rc("cpl-obraProc"));
if (Bc.sigiloso !== null) Bc.parametros.sigiloso.valor = Bc.sigiloso;
var Dc = { secretaria: Bc.secretaria, requisitante: Bc.requisitante, objeto: Bc.objeto, tipoObjeto: Bc.tipoObjeto, justificativa: Bc.justificativa, pca: Bc.pca, prazoDesejado: Bc.prazoDesejado, recursoFederal: Bc.recursoFederal, sigiloso: Bc.sigiloso, obraId: Bc.obraId };
return g.diferencas(Cc, Dc, Object.keys(Dc));
});
if (Ac) { V("Demanda salva.", "ok"); App.render(); }
},
"cpl-conferir": function (Ac) {
var Bc = Y(); if (!Bc) return;
try { var Cc = g.conferirPasso(Bc, Ac.passo, _(), $(), A()); if (ma(Cc)) { V("Passo conferido.", "ok"); var Dc = g.passoAtual(Cc); b._cplPasso = Dc.id !== Ac.passo ? Dc.id : Ac.passo; App.render(); } }
catch (Ec) { V(Ec.message || String(Ec), "erro"); }
},
"cpl-desconferir": function (Ac) {
var Bc = Y(); if (!Bc) return;
try { var Cc = g.desconferirPasso(Bc, Ac.passo, _(), aa(null), A()); if (ma(Cc)) { V("Conferência desfeita.", "ok"); App.render(); } }
catch (Dc) { V(Dc.message || String(Dc), "erro"); }
},
"cpl-add-arq": function () { var Ac = document.getElementById("cpl-arq"); if (Ac) Ac.click(); },
"cpl-add-pasta": function () { var Ac = document.getElementById("cpl-pasta"); if (Ac) Ac.click(); },
"cpl-preparo-escolher": function () {
var Ac = Y(); if (!Ac || !la(Ac, "editar_acervo")) return;
var Bc = document.getElementById("cpl-preparo-pasta"); if (Bc) Bc.click();
},
"cpl-doc-tipo": function (Ac) {
var Bc = ya(Ac.value), Cc = Bc.v, Dc = Bc.ctx;
var Ec = na("acervo", function (Fc) {
var Gc = Fc.documentos.filter(function (Jc) { return Jc.id === Dc; })[0];
if (!Gc || !f.ACERVO_TIPOS[Cc] || Gc.tipo === Cc) return null;
var Hc = Gc.tipo; Gc.tipo = Cc; Gc.disciplina = f.ACERVO_TIPOS[Cc].disciplina; Gc.confianca = "manual"; Gc.motivo = "tipo escolhido por " + $();
var Ic = e.adicionarDocumentos(Fc, []);
Fc.documentos = Ic.documentos;
return { antes: { arquivo: Gc.nome, tipo: Hc }, depois: { arquivo: Gc.nome, tipo: Cc } };
});
if (Ec) App.render();
},
"cpl-doc-abrir": function (Ac) { var Bc = Y(); if (!Bc) return; Ob(v(Bc.documentos).filter(function (Cc) { return Cc.id === Ac.id; })[0]); },
"cpl-q-trazer": function () {
var Ac = rc("cpl-orcamentoId");
if (!Ac) { V("Escolha o orçamento primeiro.", "erro"); return; }
var Bc = na("quantitativos", function (Cc) {
var Dc = Store.listarOrcamentos(t()), Ec = Dc.filter(function (Ic) { return Ic.id === Ac; })[0];
var Fc = ea(Ec); if (!Fc) throw new Error("Não consegui calcular o orçamento escolhido.");
var Gc = {}; v(Cc.quantitativos).forEach(function (Ic) { Gc[Ic.item] = Ic; });
var Hc = { orcamentoId: Cc.orcamentoId, itens: v(Cc.quantitativos).length };
Cc.orcamentoId = Ac;
Cc.quantitativos = Fc.linhas.map(function (Ic) { var Jc = Gc[Ic.numero]; return { item: Ic.numero, itemRef: Ic.numero, codigo: Ic.codigo || "", descricao: Ic.descricao, un: Ic.unidade, qtd: Ic.quantidade, origem: Jc && Jc.origem ? Jc.origem : { arquivo: null, pagina: null } }; });
return { antes: Hc, depois: { orcamentoId: Ac, itens: Cc.quantitativos.length } };
});
if (Bc) { V("Itens trazidos do orçamento.", "ok"); App.render(); }
},
"cpl-q-salvar": function () {
var Ac = na("quantitativos", function (Bc) {
var Cc = JSON.stringify(Bc.quantitativos.map(function (Fc) { return Fc.origem; })), Dc = rc("cpl-orcamentoId");
Bc.quantitativos.forEach(function (Fc, Gc) {
var Hc = rc("cpl-qa-" + Gc), Ic = rc("cpl-qp-" + Gc);
var Jc = Fc.origem || {}, Kc = { arquivo: Hc || null, pagina: Ic || null };
if (Jc.linha && Jc.arquivo === Kc.arquivo) Kc.linha = Jc.linha;
Fc.origem = Kc;
});
if (Dc && Bc.orcamentoId !== Dc) Bc.orcamentoId = Dc;
var Ec = JSON.stringify(Bc.quantitativos.map(function (Fc) { return Fc.origem; }));
return Cc === Ec ? null : { antes: Cc, depois: Ec };
});
if (Ac) { V("Origens salvas.", "ok"); App.render(); }
},
"cpl-salvar-etp": function () {
var Ac = na("etp", function (Bc) {
var Cc = JSON.stringify({ c: Bc.etp.campos, j: Bc.etp.justificativas });
Bc.etp = Bc.etp || { campos: {}, justificativas: {}, lacunas: [] }; Bc.etp.campos = {}; Bc.etp.justificativas = {};
f.ETP_ELEMENTOS.forEach(function (Ec) {
var Fc = rc("cpl-etp-" + Ec.id); if (Fc) Bc.etp.campos[Ec.id] = Fc;
var Gc = rc("cpl-etpj-" + Ec.id); if (Gc) Bc.etp.justificativas[Ec.id] = Gc;
});
var Dc = JSON.stringify({ c: Bc.etp.campos, j: Bc.etp.justificativas });
return Cc === Dc ? null : { antes: Cc, depois: Dc };
});
if (Ac) { V("ETP salvo.", "ok"); App.render(); }
},
"cpl-r-sugeridos": function () {
var Ac = na("riscos", function (Bc) {
var Cc = e.riscosSugeridos(Bc.tipoObjeto), Dc = {}; v(Bc.riscos).forEach(function (Gc) { Dc[Gc.id] = 1; });
var Ec = Cc.filter(function (Gc) { return !Dc[Gc.id]; });
if (!Ec.length) return null;
var Fc = v(Bc.riscos).length; Bc.riscos = v(Bc.riscos).concat(Ec);
return { antes: Fc + " risco(s)", depois: Bc.riscos.length + " risco(s)" };
});
if (Ac) { V("Riscos sugeridos incluídos. Ajuste e salve.", "ok"); App.render(); }
},
"cpl-r-remover": function (Ac) {
var Bc = na("riscos", function (Cc) { var Dc = Cc.riscos.splice(Number(Ac.i), 1)[0]; return Dc ? { antes: Dc.descricao, depois: "removido" } : null; });
if (Bc) App.render();
},
"cpl-r-salvar": function () {
var Ac = na("riscos", function (Bc) {
var Cc = JSON.stringify(Bc.riscos);
Bc.riscos.forEach(function (Ec, Fc) {
var Gc = rc("cpl-rp-" + Fc), Hc = rc("cpl-ri-" + Fc);
Ec.prob = Gc ? Number(Gc) : null; Ec.impacto = Hc ? Number(Hc) : null; Ec.alocacao = sc(rc("cpl-ra-" + Fc)); Ec.mitigacao = rc("cpl-rm-" + Fc); Ec.sugerido = false;
});
var Dc = JSON.stringify(Bc.riscos);
return Cc === Dc ? null : { antes: "riscos", depois: "riscos ajustados" };
});
if (Ac) { V("Riscos salvos.", "ok"); App.render(); }
},
"cpl-orc-abrir": function () {
var Ac = Y(); if (!Ac || !Ac.orcamentoId) return;
if (App.tela === "gestao" && App.irPara && App.irPara("orcamentos") === false) return;
uc(Ac, da(Ac)).then(function () { App.abrirOrcamento(Ac.orcamentoId); });
},
"cpl-orc-escopo": function () { vc(); },
"cpl-pdf-conferida": function () {
var Ac = na("orcamento", function (Bc) {
var Cc = Bc.preparo && Bc.preparo.orcamento; if (!Cc || !Cc.leituraPdf) return null;
var Dc = { leituraPdfConferida: Cc.leituraPdf.conferida === true }; Cc.leituraPdf.conferida = true;
return { antes: Dc, depois: { leituraPdfConferida: true } };
});
if (Ac) { V("Leitura do PDF marcada como conferida por você.", "ok"); App.render(); }
},
"cpl-importar-meu-arquivo": function () { if (App.abrirTabelas) App.abrirTabelas(); },
"cpl-orc-usar": function (Ac) { var Bc = document.getElementById("cpl-oBase"), Cc = document.getElementById("cpl-oComp"); if (Bc) Bc.value = Ac.base || ""; if (Cc && !Cc.value) Cc.value = Ac.comp || ""; },
"cpl-orc-salvar": function () {
var Ac = Y(), Bc = rc("cpl-orcamentoId");
var Cc = null; try { Cc = Bc ? v(Store.listarOrcamentos(t())).filter(function (Ec) { return Ec.id === Bc; })[0] : null; } catch (Ec) { Cc = null; }
if (Ac && Cc && !tc) {
uc(Ac, Cc).then(function (Ec) {
var Fc = Ec && Ec.usadas && Ec.usadas[0], Gc = document.getElementById("cpl-oBase"), Hc = document.getElementById("cpl-oComp");
if (Fc) {
if (Gc && !Gc.value) Gc.value = Fc.catId === "SINAPI" || Fc.catId === "SINAPI_DES" ? "SINAPI/" + Fc.uf + (Fc.regime === "desonerado" ? " desonerado" : " não desonerado") : Fc.base + "/" + Fc.uf;
if (Hc && !Hc.value) Hc.value = Fc.competencia || "";
}
tc = true; try { wc["cpl-orc-salvar"](); } finally { tc = false; }
});
return;
}
var Dc = na("orcamento", function (Ec) {
var Fc = rc("cpl-orcamentoId"), Gc = { orcamentoId: Ec.orcamentoId, base: Ec.orcamentoRef.base, competencia: Ec.orcamentoRef.competencia };
Ec.orcamentoId = sc(Fc); Ec.orcamentoRef = { base: sc(rc("cpl-oBase")), competencia: sc(rc("cpl-oComp")) };
var Hc = { orcamentoId: Ec.orcamentoId, base: Ec.orcamentoRef.base, competencia: Ec.orcamentoRef.competencia };
return g.diferencas(Gc, Hc, Object.keys(Hc));
});
if (Dc) { V("Orçamento de referência salvo.", "ok"); App.render(); }
},
"cpl-orc-pacote": function () {
var Ac = Y(); if (!Ac) return;
if (!ka(ia("gerar_minuta") ? "gerar_minuta" : "ler_tudo")) return;
var Bc = da(Ac), Cc = ea(Bc);
if (!Bc || !Cc) { V("Escolha o orçamento de referência do processo antes de gerar o pacote.", "erro"); return; }
if (typeof OrcamentoReferencia === "undefined") { V("O gerador do pacote do orçamento de referência não carregou.", "erro"); return; }
var Dc = ha(Ac), Ec = []; try { Ec = (typeof Bases !== "undefined" && Bases.lista) ? Bases.lista() : []; } catch (Hc) { Ec = []; }
var Fc = {}; try { Fc = (typeof Empresa !== "undefined" && Empresa.dados) ? Empresa.dados() : {}; } catch (Hc) { Fc = {}; }
var Gc = g.opcoesPacoteReferencia(Ac, Bc, Cc, { orgaoNome: Dc.orgao.nome, empresa: Fc, bases: Ec, hoje: z() });
V("Gerando o pacote do orçamento de referência…", "info");
OrcamentoReferencia.baixar(Bc, Gc).then(function (Hc) {
var Ic = Hc.pendencias && Hc.pendencias.bloqueios ? Hc.pendencias.bloqueios.length : 0;
V(Ic ? "Pacote gerado COM PENDÊNCIAS (" + Ic + ") — não publicar; veja a página de pendências." : "Pacote do orçamento de referência gerado.", Ic ? "info" : "ok");
}, function (Hc) { V("Não gerei o pacote: " + (Hc && Hc.message ? Hc.message : Hc), "erro"); });
},
"cpl-pesq-salvar": function () {
var Ac = na("orcamento", function (Bc) {
Bc.pesquisa = Bc.pesquisa || { itens: {} };
var Cc = JSON.stringify({ a: Bc.pesquisa.dataPesquisa, m: Bc.pesquisa.metodo, r: Bc.pesquisa.regraDescarte, e: Bc.dataPrevistaEdital });
Bc.pesquisa.dataPesquisa = sc(rc("cpl-pDataPesq")); Bc.pesquisa.metodo = sc(rc("cpl-pMetodo"));
var Dc = F("cpl-pDescAbaixo"), Ec = F("cpl-pDescAcima");
Bc.pesquisa.regraDescarte = (Dc !== null || Ec !== null) ? { abaixoPct: Dc, acimaPct: Ec } : null;
Bc.dataPrevistaEdital = sc(rc("cpl-pDataEdital"));
var Fc = JSON.stringify({ a: Bc.pesquisa.dataPesquisa, m: Bc.pesquisa.metodo, r: Bc.pesquisa.regraDescarte, e: Bc.dataPrevistaEdital });
return Cc === Fc ? null : { antes: Cc, depois: Fc };
}, "editar_pesquisa");
if (Ac) { V("Parâmetros da pesquisa salvos.", "ok"); App.render(); }
},
"cpl-f-tipo": function (Ac) { var Bc = ya(Ac.value); b._cplFonteTipo[Bc.ctx] = Bc.v; qa("orcamento", "pesq:" + Bc.ctx); App.render(); },
"cpl-f-add": function (Ac) {
var Bc = Ac.item, Cc = b._cplFonteTipo[Bc];
var Dc = Y(), Ec = Dc ? e.pesquisaPrecos.regulamentoEfetivo(Dc) : null;
if (!Cc && Ec && Ec.ordem[0]) Cc = Ec.ordem[0].tipo;
var Fc = F("cpl-fv-" + Bc);
if (Fc === null || Fc <= 0) { V("Informe o valor unitário da fonte.", "erro"); return; }
var Gc = { tipo: Cc, valor: Fc, fornecedor: sc(rc("cpl-ff-" + Bc)) };
if (document.getElementById("cpl-fb-" + Bc)) Gc.base = rc("cpl-fb-" + Bc);
if (document.getElementById("cpl-fl-" + Bc)) Gc.link = sc(rc("cpl-fl-" + Bc));
if (document.getElementById("cpl-fda-" + Bc)) { Gc.dataAcesso = sc(rc("cpl-fda-" + Bc)); Gc.horaAcesso = sc(rc("cpl-fha-" + Bc)); }
if (document.getElementById("cpl-fdc-" + Bc)) Gc.dataColeta = sc(rc("cpl-fdc-" + Bc));
if (document.getElementById("cpl-fdq-" + Bc)) { Gc.dataConclusao = sc(rc("cpl-fdq-" + Bc)); Gc.emExecucao = !!document.getElementById("cpl-fex-" + Bc).checked; Gc.fatorAtualizacao = F("cpl-fat-" + Bc); }
var Hc = na("orcamento", function (Ic) {
Ic.pesquisa = Ic.pesquisa || { itens: {} }; Ic.pesquisa.itens = Ic.pesquisa.itens || {};
var Jc = Ic.pesquisa.itens[Bc] = Ic.pesquisa.itens[Bc] || { fontes: [], justificativa: null };
Jc.fontes = v(Jc.fontes).concat([Gc]);
return { antes: "item " + Bc + ": " + (Jc.fontes.length - 1) + " fonte(s)", depois: "item " + Bc + ": " + Jc.fontes.length + " fonte(s)" };
}, "editar_pesquisa");
if (Hc) { qa("orcamento", "pesq:" + Bc); V("Fonte adicionada.", "ok"); App.render(); }
},
"cpl-f-remover": function (Ac) {
var Bc = na("orcamento", function (Cc) {
var Dc = Cc.pesquisa && Cc.pesquisa.itens ? Cc.pesquisa.itens[Ac.item] : null; if (!Dc) return null;
var Ec = Dc.fontes.splice(Number(Ac.i), 1)[0]; return Ec ? { antes: "item " + Ac.item + ": fonte " + (Number(Ac.i) + 1), depois: "removida" } : null;
}, "editar_pesquisa");
if (Bc) { qa("orcamento", "pesq:" + Ac.item); App.render(); }
},
"cpl-f-just": function (Ac) {
var Bc = na("orcamento", function (Cc) {
Cc.pesquisa = Cc.pesquisa || { itens: {} }; Cc.pesquisa.itens = Cc.pesquisa.itens || {};
var Dc = Cc.pesquisa.itens[Ac.item] = Cc.pesquisa.itens[Ac.item] || { fontes: [], justificativa: null }, Ec = Dc.justificativa;
Dc.justificativa = sc(rc("cpl-pj-" + Ac.item));
return Ec === Dc.justificativa ? null : { antes: Ec, depois: Dc.justificativa };
}, "editar_pesquisa");
if (Bc) { qa("orcamento", "pesq:" + Ac.item); V("Justificativa salva.", "ok"); App.render(); }
},
"cpl-salvar-tr": function () {
var Ac = na("tr", function (Bc) {
var Cc = JSON.stringify(Bc.tr);
Bc.tr = hb(gb({ objeto: sc(rc("cpl-tr-objeto")), medicao: sc(rc("cpl-tr-medicao")), recebimento: sc(rc("cpl-tr-recebimento")), pagamento: sc(rc("cpl-tr-pagamento")), gestao: sc(rc("cpl-tr-gestao")), dotacao: sc(rc("cpl-tr-dotacao")) }, Bc, "tr"), Cc);
var Dc = JSON.stringify(Bc.tr);
return Cc === Dc ? null : { antes: Cc, depois: Dc };
});
if (Ac) { V("TR salvo.", "ok"); App.render(); }
},
"cpl-par-aceitar": function (Ac) {
var Bc = Ac.id;
var Cc = na("parametros", function (Dc) {
var Ec = ea(da(Dc)), Fc = Ec ? Ec.linhas.map(function (Jc) { return { item: Jc.numero, descricao: Jc.descricao, total: Jc.precoTotal, qtd: Jc.quantidade, un: Jc.unidade }; }) : [];
var Gc = e.parametros.sugerir(Dc, { totalEstimado: Ec ? Ec.precoVenda : undefined, linhas: Fc })[Bc];
if (Gc && (Gc.sugerido === null || Gc.sugerido === undefined) && Dc.parametros[Bc] && Dc.parametros[Bc].sugerido !== null && Dc.parametros[Bc].sugerido !== undefined) { Gc = { sugerido: Dc.parametros[Bc].sugerido, regra: Dc.parametros[Bc].regra || Gc.regra, fonte: Gc.fonte, pendencias: Gc.pendencias }; }
if (!Gc || Gc.sugerido === null || Gc.sugerido === undefined) throw new Error("O sistema ainda não tem sugestão para este parâmetro: " + (Gc && Gc.pendencias[0] ? Gc.pendencias[0] : "complete os passos anteriores") + ".");
if (typeof Gc.sugerido === "string" && / ou /.test(Gc.sugerido)) throw new Error("O sistema aponta duas modalidades possíveis («" + Gc.sugerido + "»). Escolha uma na lista: a decisão é do órgão.");
var Hc = Dc.parametros[Bc].valor, Ic = Gc.sugerido;
if (Bc === "garantia_contrato") Ic = { pct: Gc.sugerido.pctMax, seguroRetomada: Gc.sugerido.grandeVulto === true };
Dc.parametros[Bc].valor = Ic; Dc.parametros[Bc].sugerido = Gc.sugerido; Dc.parametros[Bc].regra = Gc.regra; Dc.parametros[Bc].fonte = Gc.fonte; Dc.parametros[Bc].conferido = true;
if (Bc === "sigiloso") Dc.sigiloso = Ic;
return { antes: Hc, depois: Ic };
});
if (Cc) { V("Sugestão aceita.", "ok"); App.render(); }
},
"cpl-par-datas": function () {
var Ac = na("parametros", function (Bc) {
var Cc = JSON.stringify({ r: Bc.regulamentoId, e: Bc.dataPrevistaEdital, a: Bc.cronograma, f: Bc.feriadosLocais, n: Bc.naturezaEspecial || null, par: Bc.parametros });
f.PARAMETROS_ORDEM.forEach(function (Hc) {
var Ic = f.PARAMETROS[Hc], Jc = document.getElementById("cpl-par-" + Hc), Kc;
if (Hc === "reajuste") {
var Lc = rc("cpl-par-reaj-i"), Mc = rc("cpl-par-reaj-d");
if (Lc || Mc) Bc.parametros[Hc].valor = { indice: sc(Lc), dataBase: sc(Mc) }; return;
}
if (!Jc) return;
if (Ic.resposta === "bool") { Kc = Aa(Jc.value); if (Kc !== null) { Bc.parametros[Hc].valor = Kc; if (Hc === "sigiloso") Bc.sigiloso = Kc; } return; }
if (Ic.resposta === "texto") { if (Jc.value) Bc.parametros[Hc].valor = Jc.value; return; }
if (Hc === "garantia_contrato") {
var Nc = F("cpl-par-" + Hc);
if (Nc !== null) { if (Nc < 0 || Nc > 10) throw new Error("A garantia vai de 0 a 10% (acima de 5% só com justificativa de complexidade e risco)."); Bc.parametros[Hc].valor = { pct: Nc, seguroRetomada: !!(Bc.parametros[Hc].valor && Bc.parametros[Hc].valor.seguroRetomada) }; }
}
});
if (Bc.recursoFederal !== true) Bc.regulamentoId = sc(rc("cpl-regulamento")); else Bc.regulamentoId = "federal-14133";
Bc.dataPrevistaEdital = sc(rc("cpl-dataEdital"));
Bc.cronograma = { dataAbertura: sc(rc("cpl-dataAbertura")) };
var Dc = document.getElementById("cpl-nat-esp");
if (Dc) {
if (Dc.checked) {
var Ec = sc(rc("cpl-nat-just"));
if (!Ec) { var Fc = new Error("Para tratar como obra/serviço especial (25 dias úteis), escreva a justificativa técnica."); Fc.campo = "naturezaEspecial"; throw Fc; }
Bc.naturezaEspecial = { ativo: true, justificativa: Ec };
} else delete Bc.naturezaEspecial;
}
Bc.feriadosLocais = rc("cpl-feriados").split(/[\s,;]+/).filter(function (Hc) { return /^\d{4}-\d{2}-\d{2}$/.test(Hc); });
var Gc = JSON.stringify({ r: Bc.regulamentoId, e: Bc.dataPrevistaEdital, a: Bc.cronograma, f: Bc.feriadosLocais, n: Bc.naturezaEspecial || null, par: Bc.parametros });
return Cc === Gc ? null : { antes: "parâmetros e datas", depois: "parâmetros e datas atualizados" };
});
if (Ac) { V("Parâmetros e datas salvos.", "ok"); App.render(); }
},
"cpl-doc-previa": function (Ac) {
var Bc = Y(); if (!Bc) return;
if (!(ia("gerar_minuta") || ia("ler_tudo") || ia("editar_tr"))) { V("Seu perfil não vê a prévia dos documentos do processo.", "erro"); return; }
var Cc = dc(Bc, Ac.doc); if (!Cc.doc) return;
var Dc = Sa(Cc.doc.id) ? '<p class="muted" id="cpl-previa-aviso">Prévia do texto do modelo <b>padrão da casa</b>. O Word baixado sai no <b>modelo do órgão</b> importado.</p>' : "";
UI.modal(Cc.doc.nome, Dc + '<div class="cpl-previa" id="cpl-previa">' + Cc.doc.html + "</div>", [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }]);
},
"cpl-doc-baixar": function (Ac) {
var Bc = Y(); if (!Bc) return;
if (!(ia("gerar_minuta") || ia("ler_tudo"))) { V("Seu perfil não baixa documentos do processo.", "erro"); return; }
var Cc = dc(Bc, Ac.doc); if (!Cc.doc) return;
if (Sa(Cc.doc.id)) { jc(Bc, Cc.doc); return; }
cc(Cc.doc.html, h.nomeArquivo({ arquivo: Cc.doc.arquivo }, Bc));
},
"cpl-doc-baixar-padrao": function (Ac) {
var Bc = Y(); if (!Bc) return;
if (!(ia("gerar_minuta") || ia("ler_tudo"))) { V("Seu perfil não baixa documentos do processo.", "erro"); return; }
var Cc = dc(Bc, Ac.doc); if (!Cc.doc) return;
cc(Cc.doc.html, h.nomeArquivo({ arquivo: Cc.doc.arquivo }, Bc));
},
"cpl-salvar-edital": function () {
var Ac = na("minuta", function (Bc) {
var Cc = JSON.stringify(Bc.edital || {});
Bc.edital = hb(gb({ numero: sc(rc("cpl-ed-numero")), habilitacao: sc(rc("cpl-ed-habilitacao")), sancoes: sc(rc("cpl-ed-sancoes")), vigencia: sc(rc("cpl-ed-vigencia")), rescisaoForo: sc(rc("cpl-ed-rescisao")) }, Bc, "edital"), Cc);
var Dc = JSON.stringify(Bc.edital);
return Cc === Dc ? null : { antes: Cc, depois: Dc };
});
if (Ac) { V("Dados da minuta salvos.", "ok"); App.render(); }
},
"cpl-gerar": function () {
var Ac = Y(); if (!Ac) return;
var Bc = la(Ac, "gerar_minuta"); if (!Bc) return;
var Cc = h.gerar(Ac, ha(Ac)), Dc = x(Ac);
Dc.pacote = Cc.pendentes === 0
? { geradoEm: A(), assinatura: g.assinaturaConteudo(Dc), docs: Cc.docs.map(function (Gc) { return { id: Gc.id, nome: Gc.nome, publico: Gc.publico, pendentes: 0 }; }), geradoPor: $() }
: { geradoEm: null, tentativaEm: A(), pendentes: Cc.pendentes, docs: Cc.docs.map(function (Gc) { return { id: Gc.id, nome: Gc.nome, pendentes: Gc.pendentes }; }) };
g.registrar(Dc, "gerar_documentos", null, Cc.pendentes === 0 ? "gerados sem campo em branco" : Cc.pendentes + " campo(s) [PREENCHER]", aa(Bc), A());
Dc.passos.minuta.conferido = false;
var Ec = Store.salvar(t(), m, Dc);
if (!Ec) { V("Não consegui gravar o processo.", "erro"); return; }
var Fc = Cc.pendentes === 0 ? [] : Na(Dc);
V(Cc.pendentes === 0 ? Cc.docs.length + " documentos gerados" : "Há " + Cc.pendentes + " campo(s) em branco: o passo não fica pronto. Baixe como rascunho ou complete os passos." + (Fc.length ? " Faltam dados no Cadastro do órgão: " + Fc.map(function (Gc) { return Gc.rotulo; }).join("; ") + "." : ""), Cc.pendentes === 0 ? "ok" : "aviso", Cc.pendentes === 0 ? null : pa(Dc, Fc));
App.render();
},
"cpl-enviar-jur": function () {
var Ac = Y(); if (!Ac) return;
try { var Bc = g.enviarJuridico(Ac, _(), $(), A()); if (ma(Bc)) { V("Processo enviado ao jurídico.", "ok"); App.render(); } }
catch (Cc) { V(Cc.message || String(Cc), "erro", { passo: "conformidade", campo: "" }); }
},
"cpl-emitir-parecer": function () {
var Ac = Y(); if (!Ac) return;
var Bc = ka("emitir_parecer"); if (!Bc) return;
var Cc = rc("cpl-par-ress").split(/\r?\n/).map(function (Ec) { return Ec.replace(/^\s+|\s+$/g, ""); }).filter(Boolean);
try {
var Dc = e.fluxoJuridico.emitirParecer(Ac, { resultado: rc("cpl-par-res"), texto: rc("cpl-par-txt"), ressalvas: Cc }, { nome: $(), papel: Bc }, A());
if (ma(Dc)) { V("Parecer registrado.", "ok"); App.render(); }
} catch (Ec) { V(Ec.message || String(Ec), "erro"); }
},
"cpl-resp-ress": function (Ac) {
var Bc = Y(); if (!Bc) return;
var Cc = ka("responder_ressalva"); if (!Cc) return;
try {
var Dc = e.fluxoJuridico.responderRessalva(Bc, Number(Ac.i), rc("cpl-rr-" + Ac.i), { nome: $(), papel: Cc }, A());
if (ma(Dc)) { V("Resposta registrada.", "ok"); App.render(); }
} catch (Ec) { V(Ec.message || String(Ec), "erro"); }
},
"cpl-ciencia": function () {
var Ac = Y(); if (!Ac) return;
try { var Bc = g.darCiencia(Ac, _(), $(), A()); if (ma(Bc)) { V("Ciência registrada.", "ok"); App.render(); } }
catch (Cc) { V(Cc.message || String(Cc), "erro"); }
},
"cpl-autorizar": function () {
var Ac = Y(); if (!Ac) return;
try { var Bc = g.autorizar(Ac, _(), $(), A()); if (ma(Bc)) { V("Abertura autorizada.", "ok"); App.render(); } }
catch (Cc) { V(Cc.message || String(Cc), "erro", { passo: "conformidade", campo: "" }); }
},
"cpl-publicar": function () {
var Ac = Y(); if (!Ac) return;
var Bc = ea(da(Ac));
try {
var Cc = g.publicar(Ac, _(), $(), A(), ga(Bc));
if (ma(Cc)) { V("Edital publicado. A referência de preços foi congelada para a análise das propostas.", "ok"); b._cplAba = "propostas"; App.render(); }
} catch (Dc) { V(Dc.message || String(Dc), "erro", { passo: "conformidade", campo: "" }); }
},
"cpl-prop-importar": function () {
var Ac = Y(); if (!Ac) return;
if (!ka("analisar_propostas")) return;
if (!rc("cpl-lic-nome")) { V("Informe o nome do licitante antes de escolher a planilha.", "erro"); return; }
var Bc = document.getElementById("cpl-arq-prop"); if (Bc) Bc.click();
},
"cpl-resultado-data": function () {
var Ac = Y(); if (!Ac) return;
var Bc = ka("analisar_propostas"); if (!Bc) return;
var Cc = x(Ac), Dc = Cc.resultadoEm; Cc.resultadoEm = sc(rc("cpl-resultadoEm"));
if (Dc === Cc.resultadoEm) { V("Nada mudou.", "info"); return; }
g.registrar(Cc, "resultado_divulgado", Dc, Cc.resultadoEm, aa(Bc), A());
if (ma(Cc)) { V("Data do resultado salva.", "ok"); App.render(); }
},
"cpl-prop-decidir": function (Ac) {
var Bc = Y(); if (!Bc) return;
if (!ka("analisar_propostas")) return;
var Cc = Ac.acao, Dc = { classificar: "Classificar a proposta", diligencia: "Pedir diligência", desclassificar: "Desclassificar a proposta" }[Cc];
var Ec = sa(Cc === "classificar" ? "Observação (opcional)" : "Motivo (vai no documento ao licitante) *", '<textarea id="cpl-dec-motivo" rows="3"></textarea>') + (Cc === "diligencia" ? sa("Prazo para resposta", '<input id="cpl-dec-prazo" type="date">') : "") +
'<p class="muted">O sistema apenas sugeriu. Esta decisão é sua e fica registrada com seu nome e a hora.</p>';
UI.modal(Dc, Ec, [
{ texto: "Confirmar", classe: "primary", onClick: function () {
var Fc = Y(); if (!Fc) return;
try {
var Gc = g.decidirProposta(Fc, Ac.id, { acao: Cc, motivo: rc("cpl-dec-motivo") }, _(), $(), A());
if (Cc === "diligencia") { var Hc = Gc.propostas.filter(function (Ic) { return Ic.id === Ac.id; })[0]; Hc.decisao.prazo = sc(rc("cpl-dec-prazo")); }
if (ma(Gc)) { UI.fecharModal(); V("Decisão registrada.", "ok"); App.render(); }
} catch (Ic) { V(Ic.message || String(Ic), "erro"); }
} },
{ texto: "Cancelar", onClick: function () { UI.fecharModal(); } }]);
},
"cpl-prop-doc": function (Ac) {
var Bc = Y(); if (!Bc) return;
if (!(ia("analisar_propostas") || ia("ler_tudo"))) { V("Seu perfil não gera estes documentos.", "erro"); return; }
var Cc = v(Bc.propostas).filter(function (Gc) { return Gc.id === Ac.id; })[0]; if (!Cc) return;
var Dc = Ac.tipo === "desclassificacao" ? "desclassificacao" : Ac.tipo;
var Ec = h.gerarProposta(Dc, Bc, Cc, ha(Bc));
var Fc = { parecer: "Parecer de analise da proposta", diligencia: "Termo de diligencia", desclassificacao: "Comunicado de desclassificacao" }[Dc];
cc(Ec, Fc + " - " + g.codigoDe(Bc));
},
"cpl-hab-parear": function () {
if (!ka("gerenciar_logins")) return;
var Ac = rc("cpl-hab-codigo"), Bc = ub();
if (!Bc) { V("Este navegador não guarda a conexão. Use outro navegador ou o app instalado.", "erro"); return; }
var Cc = xb();
j.previaPareamento(Cc, Ac).then(function (Dc) {
var Ec = "<p>O CertamePRO vai conectar este aparelho à conta abaixo. Confira antes de confirmar.</p><ul>" +
"<li>Conta: <b>" + u(Dc.conta) + "</b> (" + u(Dc.papel || "—") + ")</li>" +
(Dc.empresas.length ? "<li>Órgão(s): " + Dc.empresas.map(function (Fc) { return u(Fc.nome); }).join(", ") + "</li>" : "") + "</ul>" +
'<p class="muted">O acesso fica guardado só neste aparelho e pode ser desligado a qualquer hora.</p>';
UI.modal("Conectar ao CertamePRO", Ec, [
{ texto: "Confirmar a conexão", classe: "primary", onClick: function () {
j.parear(Cc, Ac, "CPLPRO " + (Z().nome || "")).then(function (Fc) {
var Gc = j.gravarPareamento(Bc, t(), { token: Fc.token, usuario: Fc.usuario, aparelhoId: Fc.aparelhoId, escopo: Fc.escopo, pareadoEm: Fc.pareadoEm, servico: Cc.servico });
UI.fecharModal();
if (!Gc) { V("Não consegui guardar a conexão neste aparelho.", "erro"); return; }
var Hc = Y(); if (Hc) { var Ic = x(Hc); g.registrar(Ic, "habilitacao:parear", null, "aparelho conectado", aa("admin_orgao"), A()); ma(Ic); }
b._cplHabRepar = false; V("Conectado ao CertamePRO.", "ok"); App.render();
}, function (Fc) { V(yb(Fc), "erro"); });
} },
{ texto: "Cancelar", onClick: function () { UI.fecharModal(); } }]);
}, function (Dc) { V(yb(Dc), "erro"); });
},
"cpl-hab-desligar": function () {
if (!ka("gerenciar_logins")) return;
var Ac = ub(); if (!Ac) return;
j.desligar(Ac, t()); b._cplHabRepar = false;
var Bc = Y(), Cc = Bc ? x(Bc) : null; if (Cc) { g.registrar(Cc, "habilitacao:desligar", "aparelho conectado", null, aa("admin_orgao"), A()); ma(Cc); }
V("Este aparelho foi desligado do CertamePRO. O acesso foi apagado daqui.", "ok"); App.render();
},
"cpl-hab-arquivos": function () { if (!ka("analisar_propostas")) return; var Ac = document.getElementById("cpl-hab-arq"); if (Ac) Ac.click(); },
"cpl-hab-pasta": function () { if (!ka("analisar_propostas")) return; var Ac = document.getElementById("cpl-hab-pasta"); if (Ac) Ac.click(); },
"cpl-hab-limpar": function () { sb = []; var Ac = document.getElementById("cpl-hab-sel"); if (Ac) Ac.textContent = "nenhum arquivo escolhido"; },
"cpl-hab-analisar": function () {
var Ac = Y(); if (!Ac || tb) return;
var Bc = ka("analisar_propostas"); if (!Bc) return;
var Cc = wb();
if (!Cc) { V("Conecte o CPLPRO ao CertamePRO primeiro (caixa «Habilitação dos licitantes»).", "erro"); return; }
var Dc = Gb(), Ec;
try { Ec = j.montarFicha(Ac, { cnpj: Dc.cnpj, razaoSocial: Dc.razao }, Dc.sessao); } catch (Gc) { V(Gc.message || String(Gc), "erro"); return; }
if (!sb.length) { V("Escolha os arquivos (ou a pasta) do licitante antes de analisar.", "erro"); return; }
tb = true;
var Fc = document.getElementById("cpl-hab-status"); if (Fc) Fc.textContent = "Analisando " + sb.length + " arquivo(s)… isto pode levar alguns minutos.";
j.analisar(xb(), Ec, sb).then(function (Gc) {
tb = false;
var Hc = Y(); if (!Hc) return;
try {
var Ic = j.registrarAnalise(Hc, _(), { cnpj: Dc.cnpj, razaoSocial: Dc.razao, dataSessao: Dc.sessao || j.dataSessaoDoProcesso(Hc), ficha: Ec, resposta: Gc }, aa(Bc), A());
if (ma(Ic)) { sb = []; b._cplHabRepar = false; V("Análise recebida: " + Gc.resultados.length + " exigência(s). Nenhuma foi decidida — a decisão é sua.", "ok"); (App.renderFundo || App.render).call(App); }
} catch (Jc) { V(Jc.message || String(Jc), "erro"); }
}, function (Gc) {
tb = false;
if (Gc && Gc.reparear) { b._cplHabRepar = true; (App.renderFundo || App.render).call(App); }
var Hc = document.getElementById("cpl-hab-status"); if (Hc) Hc.textContent = "";
V(yb(Gc), "erro");
});
},
"cpl-hab-decidir": function (Ac) {
var Bc = Y(); if (!Bc) return;
var Cc = document.querySelector('.cpl-hab-lic[data-lic="' + Ac.lic + '"] tr[data-ex="' + Ac.ex + '"]'); if (!Cc) return;
var Dc = Cc.querySelector(".cpl-hab-sel"), Ec = Cc.querySelector(".cpl-hab-mot");
try {
var Fc = j.decidir(Bc, _(), Ac.lic, Ac.ex, { situacao: Dc ? Dc.value : "", motivo: Ec ? Ec.value : "" }, aa(g.papelPara(_(), "analisar_propostas")), A());
if (ma(Fc)) { V("Decisão registrada com o seu nome e a hora.", "ok"); App.render(); }
} catch (Gc) { V(Gc.message || String(Gc), "erro"); }
},
"cpl-hab-prazo": function (Ac) {
var Bc = Y(); if (!Bc) return;
var Cc = document.querySelector('.cpl-hab-lic[data-lic="' + Ac.lic + '"] .cpl-hab-prazo');
try {
var Dc = j.definirPrazoDiligencia(Bc, _(), Ac.lic, Cc ? Cc.value : "", aa(g.papelPara(_(), "analisar_propostas")), A());
if (ma(Dc)) { V("Prazo da diligência salvo.", "ok"); App.render(); }
} catch (Ec) { V(Ec.message || String(Ec), "erro"); }
},
"cpl-hab-adjudicatario": function () {
var Ac = Y(); if (!Ac) return;
var Bc = document.getElementById("cpl-hab-adj");
try {
var Cc = j.escolherAdjudicatario(Ac, _(), Bc ? Bc.value : "", aa(g.papelPara(_(), "adjudicar")), A());
if (ma(Cc)) { V("Licitante a adjudicar registrado.", "ok"); App.render(); }
} catch (Dc) { V(Dc.message || String(Dc), "erro"); }
},
"cpl-hab-recurso": function (Ac) {
var Bc = Y(); if (!Bc) return;
if (!ka("analisar_propostas")) return;
var Cc = j.licPorId(Bc, Ac.lic); if (!Cc) return;
var Dc = Cc.recurso || { itens: [], conclusao: "", intencaoEm: "" };
var Ec = j.prazosRecurso(Bc);
var Fc = '<p class="muted">Prazos do art. 165 (dias úteis): ' + (Ec ? "razões até <b>" + u(B(Ec.razoesAte)) + "</b>, contrarrazões até <b>" + u(B(Ec.contrarrazoesAte)) + "</b>." : "informe a data do resultado na aba Propostas.") + "</p>" +
(v(Dc.itens).length ? "<p>" + v(Dc.itens).length + " alegação(ões) já registrada(s).</p>" : "") +
sa("Intenção de recorrer manifestada em", '<input id="cpl-rec-intencao" type="date" value="' + u(Dc.intencaoEm || "") + '">') +
sa("Nova alegação do recorrente", '<textarea id="cpl-rec-alegacao" rows="3"></textarea>') +
sa("Exigência relacionada (opcional)", '<select id="cpl-rec-exig"><option value="">—</option>' + v(Cc.resultados).map(function (Gc) { return '<option value="' + u(Gc.id) + '">' + u(Gc.id) + "</option>"; }).join("") + "</select>") +
sa("Documento (arquivo e página; opcional)", '<input id="cpl-rec-doc">') +
sa("Resposta à alegação (texto do servidor)", '<textarea id="cpl-rec-resp" rows="2"></textarea>') +
sa("Conclusão (texto do servidor)", '<textarea id="cpl-rec-concl" rows="3">' + u(Dc.conclusao || "") + "</textarea>") +
'<p class="muted">O sistema só organiza os fatos: a conclusão e as respostas são escritas por você.</p>';
UI.modal("Recurso — Licitante " + j.ordem(Bc, Cc.id), Fc, [
{ texto: "Salvar", classe: "primary", onClick: function () {
var Gc = Y(); if (!Gc) return;
var Hc = { conclusao: rc("cpl-rec-concl"), intencaoEm: rc("cpl-rec-intencao") };
if (rc("cpl-rec-alegacao")) { Hc.alegacao = rc("cpl-rec-alegacao"); Hc.exigenciaId = rc("cpl-rec-exig"); Hc.documento = rc("cpl-rec-doc"); Hc.resposta = rc("cpl-rec-resp"); }
try {
var Ic = j.registrarRecurso(Gc, _(), Ac.lic, Hc, aa(g.papelPara(_(), "analisar_propostas")), A());
if (ma(Ic)) { UI.fecharModal(); V("Recurso registrado.", "ok"); App.render(); }
} catch (Jc) { V(Jc.message || String(Jc), "erro"); }
} },
{ texto: "Cancelar", onClick: function () { UI.fecharModal(); } }]);
},
"cpl-hab-doc": function (Ac) {
var Bc = Y(); if (!Bc) return;
var Cc = j.podeGerar(Ac.tipo, Bc, Ac.lic || null, _());
if (!Cc.ok) { V(Cc.motivo, "erro"); return; }
var Dc;
try { Dc = h.gerarHabilitacao(Ac.tipo, Bc, Ac.lic || null, ha(Bc)); } catch (Ec) { V(Ec.message || String(Ec), "erro"); return; }
cc(Dc, h.nomeArquivoHab(Ac.tipo, Bc, Ac.lic || null));
},
"cpl-pap-salvar": function (Ac) {
var Bc = ka("gerenciar_logins"); if (!Bc) return;
var Cc = [];
Array.prototype.forEach.call(document.querySelectorAll("input[data-pap-pessoa]"), function (Fc) { if (Fc.getAttribute("data-pap-pessoa") === Ac.pessoa && Fc.checked) Cc.push(Fc.getAttribute("data-pap")); });
var Dc = v(c.lista(n)).filter(function (Fc) { return Fc.usuarioId === Ac.pessoa; })[0] || { usuarioId: Ac.pessoa, id: "pap-" + g.hash(String(Ac.pessoa)) };
var Ec = v(Dc.papeis).join(",");
Dc.nome = Ac.nome; Dc.papeis = Cc;
if (Store.salvar(t(), n, Dc)) { V("Papéis de " + Ac.nome + " salvos (" + (Cc.join(", ") || "nenhum") + ").", "ok"); if (Ec !== Cc.join(",")) App.render(); }
else V("Não consegui gravar os papéis.", "erro");
},
"cpl-painel": function () { qc(); }
};
var xc = {};
Object.keys(wc).forEach(function (Ac) { var Bc = wc[Ac]; xc[Ac] = function (Cc) { U(Ac, Cc); return Bc.apply(this, arguments); }; });
b.registrarAcoes(q, xc);
b.registrarWire(q, function () {
try { S(); } catch (Mc) {}
var Ac = document.getElementById("cpl-arq"), Bc = document.getElementById("cpl-pasta");
if (Ac) Ac.onchange = function () { Nb(this.files); this.value = ""; };
if (Bc) Bc.onchange = function () { Nb(this.files); this.value = ""; };
var Cc = document.getElementById("cpl-preparo-pasta");
if (Cc) Cc.onchange = function () { var Mc = Array.prototype.slice.call(this.files || []); this.value = ""; if (Mc.length) _b(Mc, null); };
var Dc = document.getElementById("cpl-org-timbrado-arq");
if (Dc) Dc.onchange = function () { var Mc = this.files && this.files[0]; this.value = ""; if (Mc) Ra(Mc); };
if (b._cplView === "orgao" && b._cplFoco) { var Ec = document.getElementById("cpl-org-" + b._cplFoco); b._cplFoco = null; if (Ec && Ec.focus) { try { Ec.scrollIntoView({ block: "center" }); } catch (Mc) {} Ec.focus(); } }
var Fc = document.getElementById("cpl-mod-arq");
if (Fc) Fc.onchange = function () { var Mc = this.files && this.files[0]; this.value = ""; if (Mc) ic(Mc, b._cplModTipo); };
var Gc = document.getElementById("cpl-hab-arq"), Hc = document.getElementById("cpl-hab-pasta");
if (Gc) Gc.onchange = function () { Hb(this.files, false); this.value = ""; };
if (Hc) Hc.onchange = function () { Hb(this.files, true); this.value = ""; };
var Ic = document.getElementById("cpl-arq-prop");
if (Ic) Ic.onchange = function () { var Mc = this.files && this.files[0]; this.value = ""; if (Mc) yc(Mc); };
var Jc = b._cplFoco;
if (Jc) {
b._cplFoco = null;
var Kc = document.querySelector('#cpl-passo [data-foco="' + Jc + '"]') || document.querySelector('#cpl-passo [data-foco-bloco="' + Jc + '"]');
if (!Kc && Jc.indexOf(":") > 0) Kc = document.querySelector('#cpl-passo [data-foco="' + Jc.split(":")[0] + '"]');
if (Kc) {
try { Kc.scrollIntoView({ block: "center" }); } catch (Mc) {}
var Lc = Kc.matches && Kc.matches("input,select,textarea,button") ? Kc : Kc.querySelector("input,select,textarea,button");
if (Lc) { try { Lc.focus(); } catch (Mc) {} }
Kc.classList.add("cpl-foco");
setTimeout(function () { Kc.classList.remove("cpl-foco"); }, 2500);
if (Kc.tagName === "DETAILS") Kc.open = true;
}
}
});
function yc(Ac) {
var Bc = Y(); if (!Bc) return;
var Cc = ka("analisar_propostas"); if (!Cc) return;
var Dc = rc("cpl-lic-nome");
App._lerPlanilha(Ac, function (Ec, Fc) {
if (Fc || !Ec) { V(Fc || "Não consegui ler a planilha.", "erro"); return; }
var Gc = g.proposta.ler(Ec);
if (Gc.erro) { V(Gc.erro, "erro"); return; }
var Hc = Y(); if (!Hc) return;
var Ic = x(Hc), Jc = ea(da(Hc));
var Kc = { id: "prp-" + g.hash(Dc + "|" + Ac.name + "|" + A()).substring(0, 10), licitante: Dc, arquivo: Ac.name, importadoEm: z(), importadoPor: $(), linhas: Gc.linhas, totalDeclarado: Gc.totalDeclarado, colunas: Gc.colunas, decisao: null };
try { Kc.analise = g.analisarProposta(Ic, Kc, fa(Jc)); } catch (Lc) { V(Lc.message || String(Lc), "erro"); return; }
Ic.propostas = v(Ic.propostas).concat([Kc]);
g.registrar(Ic, "proposta:importar", null, Dc + " (" + Gc.linhas.length + " itens)", aa(Cc), A());
if (ma(Ic)) { V("Proposta importada e comparada com a referência (" + Kc.analise.achados.length + " achado(s)). Nenhuma decisão foi tomada.", "ok"); App.render(); }
});
}
function zc(Ac) {
var Bc = t(), Cc = "completo";
try { if (typeof Perfis !== "undefined" && Perfis.idAtual) Cc = Perfis.idAtual(); } catch (Gc) {}
var Dc = g.planoDemo({ qs: Ac, demo: !!(typeof App !== "undefined" && App._demo), empresaId: Bc, perfilAtual: Cc });
try {
if (Dc.restaurar && typeof Perfis !== "undefined") Perfis.aplicar("completo");
if (!Dc.aplicar) return Dc;
if (typeof Perfis !== "undefined" && Cc !== "orgao_publico") { var Ec = Perfis.aplicar("orgao_publico"); if (!Ec || !Ec.ok) Dc.erro = (Ec && Ec.erro) || "não consegui aplicar o perfil do órgão"; }
if (Dc.semear) {
if (!v(Store.listar(Bc, m)).some(function (Gc) { return Gc.id === g.DEMO_PROC_ID; })) Store.salvar(Bc, m, g.processoExemplo(A()));
var Fc = Z().id;
if (!v(Store.listar(Bc, n)).some(function (Gc) { return Gc.usuarioId === Fc; })) Store.salvar(Bc, n, g.papeisDemo(Fc));
}
} catch (Gc) { Dc.erro = Gc && Gc.message ? Gc.message : String(Gc); }
return Dc;
}
a.CplproUI = { fecharPainel: mc, demonstracao: zc, retorno: Q };
})(typeof window !== "undefined" ? window : this);
