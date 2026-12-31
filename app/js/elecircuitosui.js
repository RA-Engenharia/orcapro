/*RA:a0f30de3c620aed150968255f07f438c:f42f22457a33927a1d68d09d2b2fed2c*/
(function (a) {
"use strict";
function b(ya) { return Array.isArray(ya) ? ya : (ya && typeof ya !== "string" && typeof ya.length === "number" ? Array.prototype.slice.call(ya) : []); }
function c(ya) { return String(ya == null ? "" : ya).replace(/[&<>"]/g, function (za) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[za]; }); }
function d(ya) { var za = Number(ya); return isFinite(za) ? za.toFixed(2).replace(".", ",") : "—"; }
function e(ya) { var za = Number(ya); return isFinite(za) ? String(Math.round(za)) : "—"; }
function f(ya) { return ya == null ? "" : String(ya); }
function g(ya) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(ya); } catch (za) {} }
var h = "raerp:bim:eletrica-circuitos-criterios";
function i() { var ya = a.BIM, za = a.BimEdit; if (!ya || !ya.editarOps || !za) return null; try { return za.aplicar(ya.editarOps()); } catch (Aa) { return null; } }
function j() { var ya = a.BIM; return ya && ya.familiaAvaliar ? function (za, Aa, Ba) { return ya.familiaAvaliar(za, Aa, Ba); } : null; }
var k = "Os circuitos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";
function l() { try { var ya = a.BimDisciplinas; return !(ya && typeof ya.trancada === "function" && ya.trancada("eletrica")); } catch (za) { return true; } }
function m(ya) { if (l()) return false; g(k); r(ya, "<p>" + c(k) + "</p>"); return true; }
function n(ya) { var za = a.BIM; if (!l()) { g(k); return false; } if (!za || !za.editarLote) { g("O editor 3D não está aberto."); return false; } return !!za.editarLote(ya); }
function o() { try { return String((a.Gestao && a.Gestao._bimSel) || ""); } catch (ya) { return ""; } }
function p() { var ya = a.EleCircuitos; if (ya && ya.criteriosGravados) return ya.criteriosGravados(o()); try { var za = a.localStorage && a.localStorage.getItem(h); return za ? JSON.parse(za) || {} : {}; } catch (Aa) { return {}; } }
function q(ya) { try { if (a.localStorage) a.localStorage.setItem(h, JSON.stringify(ya || {})); } catch (za) {} }
function r(ya, za) {
if (typeof document === "undefined") return null;
var Aa = a.JanelasFlut; if (Aa && Aa.abrir) { var Ba = Aa.abrir({ tipo: "elc", id: "elc-modal", titulo: ya, html: za, attrCorpo: "data-elc-caixa", attrFechar: "data-elc-fechar", largura: 600 }); if (Ba) return Ba; }
var Ca = document.getElementById("elc-modal"); if (Ca && Ca.parentNode) Ca.parentNode.removeChild(Ca);
var Da = document.createElement("div"); Da.id = "elc-modal";
Da.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
Da.innerHTML = '<div role="dialog" aria-label="' + c(ya) + '" data-elc-caixa style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:1180px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:13px/1.45 system-ui,sans-serif">' +
'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + c(ya) + '</strong><button type="button" data-elc-fechar class="btn sm">Fechar</button></div>' + za + "</div>";
function Ea() { if (Da.parentNode) Da.parentNode.removeChild(Da); document.removeEventListener("keydown", Fa, true); }
function Fa(Ga) { if (Ga && (Ga.key === "Escape" || Ga.keyCode === 27)) Ea(); }
Da.addEventListener("click", function (Ga) { if (Ga.target === Da || (Ga.target && Ga.target.hasAttribute && Ga.target.hasAttribute("data-elc-fechar"))) Ea(); });
document.addEventListener("keydown", Fa, true);
document.body.appendChild(Da);
return Da;
}
function s(ya, za, Aa) {
za = b(za); if (!za.length) return "";
return '<h4 style="margin:10px 0 4px' + (Aa ? ";color:" + Aa : "") + '">' + c(ya) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + za.map(function (Ba) { return "<li>" + c(Ba) + "</li>"; }).join("") + "</ul>";
}
function t() {
var ya = a.EleTabelas;
return '<p data-elc-aviso-norma style="margin:0 0 8px;padding:6px 8px;border-radius:6px;background:rgba(30,90,122,.10);font-size:12px">' +
c(ya ? ya.NORMA.ressalva : "") + " Demanda e padrão de entrada: CEMIG ND-5.1 rev. MAR/2026. Limites por circuito e posição do quadro: critério RA.</p>";
}
function u(ya) {
var za = ya.circuitos.map(function (Aa) {
var Ba = Aa.dim, Ca = !Ba.ok || Aa.semRota.length;
return "<tr" + (Ca ? ' style="color:#a00"' : "") + "><td>" + c(Aa.id) + "</td><td>" + c(Aa.nome) + "</td><td>" + Aa.tensao + " V " + c(Aa.fases || "?") + "</td><td>" + e(Ba.va) + "</td><td>" + d(Ba.ib) + "</td><td>" + c(Ba.metodo.ref) + " (" + c(Ba.metodo.apl) + ")</td><td>" + Ba.nAgrup + " / " + d(Ba.fa) + "</td><td>" +
String(Ba.secao).replace(".", ",") + " + PE " + String(Ba.pe).replace(".", ",") + "</td><td>" + d(Ba.izc) + "</td><td>" + Ba.In + " A " + Aa.polos + "P</td><td>" + c(Aa.drId || "—") + "</td><td>" + d(Ba.L) + (Ba.estimado ? " (est.)" : "") + "</td><td>" + d(Ba.dv) + "</td><td>" + (Ca ? c(Ba.motivos.concat(Aa.semRota.length ? ["falta eletroduto"] : []).join("; ")) : "atende") + "</td></tr>";
}).join("");
return '<table class="tbl" data-elc-cargas style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr><th>Circ.</th><th>Descrição</th><th>Tensão</th><th>VA</th><th>IB (A)</th><th>Método</th><th>Agrup./FA</th><th>Seção (mm²)</th><th>Iz corr. (A)</th><th>Disjuntor</th><th>DR</th><th>L (m)</th><th>ΔV (%)</th><th>Situação</th></tr></thead><tbody>' + za + "</tbody></table>";
}
function v(ya) {
var za = ya.demanda, Aa = za.entrada;
return "<p><b>Instalada</b> " + d(za.cargaInstalada_kW) + " kW · <b>demanda</b> " + d(za.demanda_kVA) + " kVA (ND-5.1 8.2.3) · <b>fornecimento</b> " + c(za.tipo ? "tipo " + za.tipo : "não verificado") + (Aa ? " — faixa " + c(Aa.faixa) + ", disjuntor " + Aa.disjuntor_A + " A, cobre " + Aa.condutor_mm2 + " mm²" : "") +
" · <b>geral</b> " + (ya.geral.In ? ya.geral.In + " A " + ya.geral.polos + "P" : "—") + " · <b>alimentador</b> " + (ya.alimentador.secao ? String(ya.alimentador.secao).replace(".", ",") + " mm² × " + d(ya.alimentador.comprimento) + " m" + (ya.alimentador.provisorio ? " <b style=\"color:#a00\">(provisório)</b>" : (ya.alimentador.origem === "modelo" ? " (medido no modelo" + (ya.alimentador.padrao.estimado ? ", em L" : "") + ")" : "")) : "—") +
" · <b>DR</b> " + ya.drs.length + " · <b>DPS</b> " + (ya.dps.exigido ? ya.dps.quantidade + " classe " + ya.dps.classe + (ya.dps.spda < 0 ? " <b style=\"color:#a00\">(há SPDA?)</b>" : "") : 0) + " · <b>quadro</b> " + (ya.quadroModelo ? ya.quadroModelo.espacos + " espaços (" + ya.modulos + " módulos)" : "—") + "</p>";
}
function w(ya, za) {
var Aa = a.EleCircuitos;
return "<select " + za + ' style="max-width:100%">' + Aa.SPDA_OPCOES.map(function (Ba) { return '<option value="' + Ba[0] + '"' + (Ba[0] === ya ? " selected" : "") + ">" + c(Ba[1]) + "</option>"; }).join("") + "</select>";
}
function x(ya) {
if (!ya || !ya.dps) return "";
var za = ya.dps.spda < 0;
return '<div data-elc-spda-caixa style="margin:8px 0;padding:8px 10px;border-radius:6px;background:' + (za ? "rgba(200,120,0,.14)" : "rgba(30,90,122,.10)") + '"><b>A edificação tem SPDA (para-raios)?</b> ' + (za ? "Sem a resposta o DPS fica classe II; com para-raios ele tem de ser classe I." : "Resposta em uso no DPS do quadro.") + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">' +
w(ya.dps.spda, "data-elc-spda") + '<button type="button" class="btn ' + (za ? "primary" : "ghost") + ' sm" data-elc-spda-aplicar>Aplicar ao quadro</button></div></div>';
}
function y(ya, za) { return "<select " + za + ' style="max-width:100%"><option value="1"' + (ya >= 1 ? " selected" : "") + '>Por uso: gerais, cozinha e serviço (padrão)</option><option value="0"' + (ya < 1 ? " selected" : "") + ">Um circuito para cada aparelho</option></select>"; }
function z(ya) {
var za = a.EleCircuitos; if (!ya || !ya.ok || !za.divisaoNova) return "";
var Aa = za.divisaoNova(ya), Ba = ya.circuitos.length, Ca = Aa && Aa.length !== Ba;
return '<div data-elc-divisao-caixa style="margin:8px 0;padding:8px 10px;border-radius:6px;background:' + (Ca ? "rgba(200,120,0,.14)" : "rgba(30,90,122,.10)") + '"><b>Como dividir as tomadas?</b> TV, geladeira e outros aparelhos de até 10 A ficam no circuito de tomadas do cômodo. Cozinha e serviço têm circuito só deles. Chuveiro, cooktop, forno e ar-condicionado ficam sozinhos.' +
(Ca ? " Este projeto tem " + Ba + " circuitos; dividindo de novo ficam " + Aa.length + "." : "") + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">' + y(ya.criterios.divisaoPorUso.valor, "data-elc-divisao") +
'<button type="button" class="btn ' + (Ca ? "primary" : "ghost") + ' sm" data-elc-redividir title="Refaz a divisão e o traçado que o sistema fez, inclusive o circuito escolhido à mão no ponto. Os eletrodutos desenhados à mão ficam. Ctrl+Z desfaz.">Dividir de novo</button></div></div>';
}
function A(ya, za) {
if (m("Circuitos e quadro")) return;
var Aa = i(), Ba = a.EleCircuitos; if (!Aa || !Ba) { g("O editor 3D não está aberto."); return; }
var Ca = p();
if (ya && ya.spda >= 0) { Ca.spda = ya.spda; Ca.spdaEm = ya.spdaEm; }
if (za) Ca.divisaoPorUso = za.uso;
var Da = Ba[za ? "redividirTudo" : "lancar"]({ estado: Aa, avaliarFam: j(), criterios: Ca });
if (!Da.ok) { r("Circuitos e quadro", t() + "<p>" + c(Da.motivo) + "</p>"); g(Da.motivo); return Da; }
var Ea = Da.lote ? n(Da.lote) : false, Fa = Da.resumo, Ga = Da.analise;
var Ha = t() + "<p><b>" + Fa.circuitos + "</b> circuito(s): " + Fa.luz + " de iluminação, " + Fa.tug + " de tomadas, " + Fa.tue + " de uso específico · " + Fa.drs + " DR · " + Fa.eletrodutos + " eletroduto(s) novo(s) e " + Fa.caixasPassagem + " caixa(s) de passagem" + (Fa.quadroNovo ? " · quadro novo" : "") +
(Ea ? " — aplicado num lote (Ctrl+Z desfaz)." : (Da.lote ? " — <b>não aplicado</b>." : ": nada a mudar (o projeto gravado já atende).")) + "</p>" + v(Ga) + z(Ga) + x(Ga) + u(Ga) +
'<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn primary sm" data-elc-pranchas>Pranchas (PDF)</button><button type="button" class="btn sm" data-elc-dxf>Pranchas (DXF)</button><button type="button" class="btn sm" data-elc-memorial>Memorial</button><button type="button" class="btn ghost sm" data-elc-auditar>Auditar circuitos</button></div>' +
s("Pendências", Da.pendencias.map(function (Ja) { return Ja.texto; }), "#a00") + s("Avisos", Da.avisos);
var Ia = r("Circuitos e quadro", Ha); B(Ia);
if (Ia) Ia.addEventListener("click", function (Ja) {
var Ka = Ja.target; if (!Ka || !Ka.hasAttribute) return;
if (Ka.hasAttribute("data-elc-redividir")) { var La = Ia.querySelector("[data-elc-divisao]"), Ma = La && La.value === "0" ? 0 : 1; Ba.gravarCriteriosMesclando(o(), { divisaoPorUso: Ma }); A(null, { uso: Ma }); return; }
if (!Ka.hasAttribute("data-elc-spda-aplicar")) return;
var Na = Ia.querySelector("[data-elc-spda]"), Oa = Na ? parseFloat(Na.value) : -1; if (!(Oa >= 0)) { g("Escolha uma resposta sobre o SPDA."); return; }
if (Ga.dps && Ga.dps.spda === Oa) { A(); return; }
var Pa = Date.now(); Ba.gravarCriteriosMesclando(o(), { spda: Oa, spdaEm: Pa }); A({ spda: Oa, spdaEm: Pa });
});
g("Circuitos: " + Fa.circuitos + " · DR " + Fa.drs + " · eletrodutos novos " + Fa.eletrodutos + (Da.pendencias.length ? " · " + Da.pendencias.length + " pendência(s)" : "") + ".");
return Da;
}
function B(ya) {
if (!ya) return;
ya.addEventListener("click", function (za) {
var Aa = za.target; if (!Aa || !Aa.hasAttribute) return;
if (Aa.hasAttribute("data-elc-pranchas")) I("pdf");
else if (Aa.hasAttribute("data-elc-dxf")) I("dxf");
else if (Aa.hasAttribute("data-elc-memorial")) va();
else if (Aa.hasAttribute("data-elc-auditar")) C();
});
}
function C() {
if (m("Auditar circuitos")) return;
var ya = i(), za = a.EleCircAuditor, Aa = a.ProblemaCard; if (!ya || !za) { g("O editor 3D não está aberto."); return; }
var Ba = za.auditar({ estado: ya, avaliarFam: j(), criterios: p() }), Ca = Ba.problemas;
var Da = Ca.filter(function (Ia) { return Ia.gravidade === "erro"; }), Ea = Ca.filter(function (Ia) { return Ia.gravidade !== "erro"; });
function Fa(Ia, Ja, Ka) {
if (!Ia.length) return "";
var La = { acoes: function (Ma) { return Ma && b(Ma.ops).length ? (Ma.texto || true) : false; }, titulo: Ja, gravidade: Ka, prefixoIndice: Ka === "aviso" ? "a" : "e" };
La.depois = function (Ma) { return '<p style="font-size:11px;margin:2px 0 0">' + c(Ma.nivel) + " · " + c(Ma.nivelRotulo) + "</p>"; };
return Aa ? Aa.lista(Ia, La) : s(Ja, Ia.map(function (Ma) { return Ma.titulo; }));
}
var Ga = t() + (Ba.analise && Ba.analise.ok ? v(Ba.analise) : "") + (Ca.length ? "" : "<p><b>Nenhum problema</b> nos circuitos, no quadro e nos eletrodutos.</p>") + Fa(Da, "Erros (" + Da.length + ")", "erro") + Fa(Ea, "Avisos (" + Ea.length + ")", "aviso");
var Ha = r("Auditar circuitos", Ga);
if (Ha && Aa) Aa.ligar(Ha, {
corrigir: function (Ia, Ja) {
var Ka = String(Ja).charAt(0) === "a" ? Ea : Da, La = Ka[+String(Ja).slice(1)], Ma = La && b(La.solucoes).filter(function (Na) { return Na.id === Ia; })[0];
if (!Ma || !b(Ma.ops).length) return;
if (n({ op: "lote", id: "elc-corr-" + Date.now().toString(36), origem: "eletrica-circuitos-auditor", pedido: "Corrigir: " + Ma.texto, ops: Ma.ops })) { g("Corrigido: " + Ma.texto + " (Ctrl+Z desfaz)."); C(); }
},
mostrar: function (Ia) { Aa.mostrarNo3D(Ia); }
});
g("Auditar circuitos: " + Da.length + " erro(s), " + Ea.length + " aviso(s).");
return Ba;
}
function D() {
var ya = {}, za = {}, Aa = null, Ba = a.Gestao;
try { if (a.Empresa && a.Empresa.dados) ya = a.Empresa.dados() || {}; if (a.Empresa && a.Empresa.logo) Aa = a.Empresa.logo(); } catch (Ca) {}
try { if (Ba && Ba._bimSel && a.Store && a.Auth) za = a.Store.obter(a.Auth.empresaId(), "obras", Ba._bimSel) || {}; } catch (Ca) {}
return { empresa: ya.nome ? ya : "", responsavel: f(ya.responsavel), registro: f(ya.crea), tituloProfissional: f(ya.titulo), obra: f(za.nome), proprietario: f(za.clienteNome), contratante: f(za.clienteNome), local: f(za.local || za.endereco), logo: Aa };
}
function E(ya, za, Aa) {
var Ba = typeof document !== "undefined" ? document : null; if (!Ba || typeof Blob === "undefined") return false;
try { var Ca = new Blob([za], { type: Aa }), Da = URL.createObjectURL(Ca), Ea = Ba.createElement("a"); Ea.href = Da; Ea.download = ya; Ba.body.appendChild(Ea); Ea.click(); Ea.remove(); setTimeout(function () { URL.revokeObjectURL(Da); }, 5000); return true; } catch (Fa) { return false; }
}
function F() { var ya = i(), za = a.EleCircuitos; if (!ya || !za) return null; return za.analisar({ estado: ya, avaliarFam: j(), criterios: p() }); }
function G(ya) {
var za = a.EleDocumentos; if (!za || !za.pranchas) return { ok: false, folhas: [], avisos: ["o gerador dos documentos elétricos (js/eledocumentos.js) não carregou"] };
var Aa = D(); Aa.estado = i(); Aa.avaliarFam = j(); Aa.criterios = p();
return za.pranchas(ya, Aa);
}
function H(ya) { var za = a.Carregar; if (a.HidPecaReal || !za || !za.grupo) return false; g("Carregando os detalhes das peças..."); za.grupo("hidro").then(ya, function () { g("Sem os motores dos detalhes (sem internet?): as folhas de detalhes não saem agora."); }); return true; }
function I(ya) {
if (m("Pranchas elétricas")) return;
if (H(function () { I(ya); })) return;
var za = F(), Aa = a.ElePranchas; if (!za || !Aa) { g("O editor 3D não está aberto."); return; }
if (!za.ok) { g(za.motivo); return; }
if (!za.projetoGravado) { g("Rode \"Circuitos e quadro\" antes das pranchas (o projeto fica gravado no quadro)."); return; }
var Ba = D(), Ca = G(za); if (!Ca.ok) { g(b(Ca.avisos).join(" ")); return Ca; }
var Da = Aa.exportar(J(Ca), ya === "dxf" ? "dxf" : "pdf"), Ea = "ELE " + (Ba.obra || "projeto") + (ya === "dxf" ? ".dxf" : ".pdf");
var Fa = Da && E(Ea, Da, ya === "dxf" ? "application/dxf" : "application/pdf");
g(Fa ? "Pranchas elétricas: " + Ca.folhas.length + " folha(s) — " + Ea + (Ca.avisos.length ? " · " + Ca.avisos.length + " aviso(s)" : "") : "Não consegui gerar o arquivo das pranchas.");
return Ca;
}
function J(ya) {
var za = a.BimFolhaUI, Aa = a.FolhaPdf || (typeof require === "function" ? require("./folhapdf.js") : null);
if (!za || !za.registros || !Aa || !Aa.comBlocos) return ya;
var Ba = b(za.registros()).filter(function (Fa) { return Fa && Fa.origem === "ele"; })[0]; if (!Ba) return ya;
var Ca = { folhas: ya.folhas.map(function (Fa) { return { id: "ele-" + Fa.id, conteudo: Fa.numero + " - " + Fa.titulo, escala: Fa.escala, blocos: [], imagemInteira: "elesvg:" + Fa.id, formato: Fa.formato }; }), formato: ya.folhas[0] && ya.folhas[0].formato };
var Da = {}; b((a.Prancha || require("./prancha.js")).manterDesenho(Ca, Ba).reg.folhas).forEach(function (Fa) { if (b(Fa.blocos).length && Fa.imagemInteira) Da[Fa.imagemInteira] = Fa.blocos; });
if (!Object.keys(Da).length) return ya;
var Ea = {}; Object.keys(ya).forEach(function (Fa) { Ea[Fa] = ya[Fa]; });
Ea.folhas = ya.folhas.map(function (Fa) {
var Ga = Da["elesvg:" + Fa.id]; if (!Ga) return Fa;
var Ha = {}; Object.keys(Fa).forEach(function (Ia) { Ha[Ia] = Fa[Ia]; }); Ha.svg = Aa.comBlocos(Fa.svg, Ga); return Ha;
});
return Ea;
}
function K() {
var ya = a.BimFolhaUI, za = a.ElePranchas;
if (!l()) return { ok: false, motivo: k };
if (!ya || !ya.salvarRegistro || !za) return { ok: false, motivo: "as abas de folha do BIM não estão abertas" };
var Aa = F(); if (!Aa) return { ok: false, motivo: "O editor 3D não está aberto." };
if (!Aa.ok) return { ok: false, motivo: Aa.motivo };
if (!Aa.projetoGravado) return { ok: false, motivo: "Rode \"Circuitos e quadro\" antes das pranchas (o projeto fica gravado no quadro)." };
var Ba = G(Aa); if (!Ba.ok) return { ok: false, motivo: b(Ba.avisos).join(" ") };
var Ca = String((a.Gestao && a.Gestao._bimSel) || ""), Da = b(ya.registros()).filter(function (Ka) { return Ka && Ka.origem === "ele"; })[0] || null;
var Ea = { nome: "Pranchas da elétrica", origem: "ele", formato: Ba.folhas[0] ? Ba.folhas[0].formato : "A1", orientacao: "paisagem", carimbo: { modelo: "RA" }, obraId: Ca,
folhas: Ba.folhas.map(function (Ka, La) { return { id: "ele-" + Ka.id, conteudo: Ka.numero + " - " + Ka.titulo, escala: Ka.escala, blocos: [], imagemInteira: "elesvg:" + Ka.id, n: La + 1, formato: Ka.formato }; }) };
if (Da && Da.id) { Ea.id = Da.id; Ea.criadoEm = Da.criadoEm; }
var Fa = a.Prancha || require("./prancha.js"), Ga = Fa.manterDesenho(Ea, Da), Ha = Fa.textoAvisosDesenho(Ga.avisos);
if (Ha) { var Ia = true; try { Ia = typeof a.confirm === "function" ? !!a.confirm(Ha) : true; } catch (Ka) { Ia = true; } if (!Ia) return { ok: false, cancelado: true, motivo: "Geração cancelada: as folhas ficaram como estavam." }; }
var Ja = ya.salvarRegistro(Ga.reg); if (!Ja) return { ok: false, motivo: "não consegui salvar as folhas" };
ya._imagensExternas = ya._imagensExternas || {};
Ba.folhas.forEach(function (Ka) { ya._imagensExternas["elesvg:" + Ka.id] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(Ka.svg); });
return { ok: true, folhas: Ba.folhas.length, verificacao: Ba.verificacao || null, registro: Ja.id };
}
function L() {
var ya = a.BimFolhaUI, za = a.ElePranchas;
if (!l()) return { ok: false, motivo: k };
if (!ya || !za) return { ok: false, motivo: "As abas de folha do BIM não estão abertas." };
var Aa = F(); if (!Aa) return { ok: false, motivo: "Abra o editor 3D da obra para refazer esta folha." };
if (!Aa.ok) return { ok: false, motivo: Aa.motivo };
if (!Aa.projetoGravado) return { ok: false, motivo: "Rode \"Circuitos e quadro\" antes (o projeto fica gravado no quadro)." };
var Ba = G(Aa); if (!Ba.ok) return { ok: false, motivo: b(Ba.avisos).join(" ") };
ya._imagensExternas = ya._imagensExternas || {};
var Ca = {};
Ba.folhas.forEach(function (Ia) { Ca[Ia.id] = 1; ya._imagensExternas["elesvg:" + Ia.id] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(Ia.svg); });
var Da = [], Ea = ya.registros ? b(ya.registros()) : [], Fa = Ea.filter(function (Ia) { return Ia && Ia.origem === "ele"; })[0] || null;
if (Fa && b(Fa.folhas).length) {
var Ga = Q(b(Fa.folhas), Ba.folhas, M(Aa));
Da = Ga.avisos;
if (Ga.mudou && ya.salvarRegistro) { var Ha = {}; Object.keys(Fa).forEach(function (Ia) { Ha[Ia] = Fa[Ia]; }); Ha.folhas = Ga.folhas; ya.salvarRegistro(Ha, true); }
Ga.casadas.forEach(function (Ia) { if (!Ca[Ia.de] && Ca[Ia.para]) ya._imagensExternas["elesvg:" + Ia.de] = ya._imagensExternas["elesvg:" + Ia.para]; });
}
return { ok: true, folhas: Ba.folhas.length, avisos: Da };
}
function M(ya) {
try { var za = a.EleCircuitos, Aa = za && za.pavimentosComEletrica ? za.pavimentosComEletrica(ya) : null; if (Aa && Aa.length) return Aa[0].nome; } catch (Ca) {}
var Ba = b(ya && ya.leitura && ya.leitura.pavimentos)[0]; return Ba ? Ba.nome : null;
}
var N = /PONTOS (?:E ELETRODUTOS|EL[EÉ]TRICOS) - (.+)$/i, O = /PONTOS E ELETRODUTOS - /i;
function P(ya) { return String(ya == null ? "" : ya).trim().toUpperCase().replace(/\s+/g, " "); }
function Q(ya, za, Aa) {
var Ba = {}, Ca = {}, Da = {}, Ea = [], Fa = [], Ga = false, Ha = false;
b(za).forEach(function (Qa) { Ba[Qa.id] = Qa; var Ra = N.exec(String(Qa.titulo || "")); if (Ra) Ca[P(Ra[1])] = Qa; });
var Ia = {}, Ja = {};
b(za).forEach(function (Qa) {
var Ra = N.exec(String(Qa.titulo || "")), Sa = Ra ? P(Ra[1]).split(/, +| +E +/) : [];
if (Sa.length > 1) Sa.forEach(function (Ta) { if (Ta && !Ca[Ta]) { Ca[Ta] = Qa; Ia[Qa.id] = 1; } });
});
if (Aa != null && !Ca[P(Aa)] && Ba["projeto-eletrico"]) Ca[P(Aa)] = Ba["projeto-eletrico"];
var Ka = function (Qa) { return !!Qa && !Qa.cdDe && /^ele-/.test(String(Qa.id)); }, La = {};
var Ma = b(ya).slice().sort(function (Qa, Ra) { return (Ka(Qa) ? 0 : 1) - (Ka(Ra) ? 0 : 1); }).map(function (Qa) {
var Ra = /^elesvg:(.+)$/.exec(String(Qa && Qa.imagemInteira || "")); if (!Ra) return Qa;
var Sa = Ra[1], Ta = String(Qa.conteudo || ""), Ua = N.exec(Ta), Va = null;
if (!Ka(Qa) && La[Sa]) {
if (La[Sa].id === Sa) return Qa;
var Wa = {}; Object.keys(Qa).forEach(function (bb) { Wa[bb] = Qa[bb]; });
Wa.imagemInteira = "elesvg:" + La[Sa].id; if (La[Sa].formato) Wa.formato = La[Sa].formato; Fa.push({ de: Sa, para: La[Sa].id }); Ga = true; return Wa;
}
if (Ua) { Va = Ca[P(Ua[1])] || null; if (O.test(Ta)) Ha = true; else if (!Va) Va = Ba[Sa] || null; }
else {
if (Sa === "quadro-cargas" || Sa === "unifilar") Ha = true;
Va = Ba[Sa] || (/QUADRO DE CARGAS|UNIFILAR/i.test(Ta) || Sa === "quadro-cargas" || Sa === "unifilar" ? Ba["quadro-cargas"] || Ba["projeto-eletrico"] || null : null);
}
if (!Va) { Ea.push("A folha \"" + Ta + "\" não tem mais par no projeto elétrico de agora: use Gerar de novo."); return Qa; }
Fa.push({ de: Sa, para: Va.id });
if (!Ka(Qa)) {
if (Sa === Va.id) return Qa;
var Xa = {}; Object.keys(Qa).forEach(function (bb) { Xa[bb] = Qa[bb]; });
Xa.imagemInteira = "elesvg:" + Va.id; if (Va.formato) Xa.formato = Va.formato; Ga = true; return Xa;
}
Da[Va.id] = 1; La[Sa] = Va;
var Ya = !!Ua && P(Ua[1]).split(/ *, *| +E +/).length === 1;
var Za = Ya && Ia[Va.id] ? Ja[Va.id] : null;
if (Za) {
if (b(Qa.blocos).length) { Za.blocos = b(Za.blocos).concat(b(Qa.blocos)); Ea.push("O desenho da folha \"" + Ta + "\" passou para \"" + Za.conteudo + "\": confira a posição."); }
Ga = true; return null;
}
var _a = (Va.numero ? Va.numero + " - " : "") + Va.titulo;
var $a = Qa.imagemInteira === "elesvg:" + Va.id && Qa.conteudo === _a;
if ($a && !(Ua && Ia[Va.id])) return Qa;
var ab = {}; Object.keys(Qa).forEach(function (bb) { ab[bb] = Qa[bb]; });
ab.imagemInteira = "elesvg:" + Va.id; ab.conteudo = _a; if (Qa.gerTit) ab.gerTit = _a; if (Va.escala) ab.escala = Va.escala; if (Va.formato) ab.formato = Va.formato;
if (Ua && Ia[Va.id]) Ja[Va.id] = ab;
if (!$a) Ga = true; return ab;
}).filter(function (Qa) { return !!Qa; });
var Na = {}; b(ya).forEach(function (Qa, Ra) { Na[Qa.id] = Ra; }); Ma.sort(function (Qa, Ra) { return Na[Qa.id] - Na[Ra.id]; });
if (Ha) {
var Oa = {}, Pa = 0; Ma.forEach(function (Qa) { Oa[Qa.id] = 1; if (+Qa.n > Pa) Pa = +Qa.n; });
b(za).forEach(function (Qa) {
if (Da[Qa.id]) return;
var Ra = "ele-" + Qa.id, Sa = 2; while (Oa[Ra]) Ra = "ele-" + Qa.id + "-" + (Sa++);
Oa[Ra] = 1; Ma.push({ id: Ra, conteudo: (Qa.numero ? Qa.numero + " - " : "") + Qa.titulo, escala: Qa.escala, blocos: [], imagemInteira: "elesvg:" + Qa.id, n: ++Pa, formato: Qa.formato }); Ga = true;
});
}
return { folhas: Ma, mudou: Ga, avisos: Ea, casadas: Fa };
}
var R = { ref: null, chave: null, A: null, st: null, porPav: {} };
var S = 1500, T = { h: null, ch: null, tok: 0, pedidos: {}, cbs: {}, com: {}, vis: {}, pendente: "" }, U = {}, V = null;
function W() {
var ya = "", za = "";
try { ya = String((a.Gestao && a.Gestao._bimSel) || ""); } catch (Ca) {}
try { var Aa = a.BimProjetosUI, Ba = Aa && Aa._proj; za = Ba && Ba.id != null ? String(Ba.id) : ""; } catch (Ca) {}
return ya + "|" + za;
}
function X() {
var ya = a.BIM, za = a.ElePranchaRef, Aa = a.EleCircuitos; if (!ya || !ya.editarEstado || !za || !za.plantaPrimitivas || !Aa) return null;
var Ba = ya.editarEstado(), Ca = Ba && Ba.estado; if (!Ca) return null;
var Da = ya.familiaVersao ? String(ya.familiaVersao()) : "", Ea = JSON.stringify(p() || {}), Fa = W();
if (V !== Fa) { U = {}; V = Fa; }
if (R.ref !== Ca || R.fv !== Da || R.cr !== Ea || R.ob !== Fa) {
var Ga = ya.editarOps ? ya.editarOps() || [] : [], Ha = Ga.length ? Ga[Ga.length - 1] : null, Ia;
try { Ia = Fa + "|" + Ga.length + "|" + (Ha ? JSON.stringify(Ha) : ""); } catch (Ja) { Ia = Fa + "|" + Ga.length + "|" + Math.random(); }
if (R.chave !== Ia || R.fv !== Da || R.cr !== Ea || R.ob !== Fa) R = { chave: Ia, A: null, porPav: {} };
R.ref = Ca; R.fv = Da; R.cr = Ea; R.ob = Fa; R.st = Ca;
}
return { PR: za, EC: Aa };
}
function Y(ya) {
if (!R.A) { try { R.A = ya.EC.analisar({ estado: R.st, avaliarFam: j(), criterios: p() }); } catch (za) { R.A = { ok: false, motivo: String(za && za.message || za) }; } }
return R.A || { ok: false };
}
function Z(ya) {
if (!ya.ok) return { ok: false, motivo: ya.motivo || "sem análise de circuitos", itens: [] };
if (!ya.projetoGravado) return { ok: false, motivo: "Rode \"Circuitos e quadro\" para ver a planta como no projeto elétrico.", itens: [] };
return null;
}
function _(ya, za, Aa) {
var Ba = b(ya.leitura && ya.leitura.pavimentos), Ca = 0, Da = Number(za);
if (isFinite(Da)) Ba.forEach(function (Ea, Fa) { if (isFinite(+Ea.cota) && +Ea.cota <= Da + 0.3 && +Ea.cota >= +Ba[Ca].cota - 1e-9) Ca = Fa; });
return { pav: Ca, kk: Ca + "@" + Aa };
}
function $(ya, za, Aa, Ba) {
var Ca = _(za, Aa, Ba);
if (!R.porPav[Ca.kk]) {
var Da; try { Da = ya.PR.plantaPrimitivas(za, { pav: Ca.pav, escala: Ba, estado: R.st, rapido: true, camadas: { arquitetura: false } }); } catch (Fa) { Da = { ok: false, motivo: String(Fa && Fa.message || Fa), itens: [] }; }
R.porPav[Ca.kk] = Da;
}
var Ea = R.porPav[Ca.kk];
if (Ea && Ea.ok) U[aa(Aa, Ba)] = { r: Ea, ob: R.ob };
return Ea;
}
function aa(ya, za) { return Math.round((+ya || 0) * 1000) + "@" + za; }
function ba(ya) {
if (typeof a.requestIdleCallback === "function") a.requestIdleCallback(ya, { timeout: 1500 }); else setTimeout(ya, 0);
}
function ca() {
try { var ya = a.BimPlantaModelar; if (ya && ya.ocupado && ya.ocupado()) return "ferramenta"; } catch (Ba) {}
try { var za = a.document; if (za && za.hidden) return "escondida"; } catch (Ba) {}
var Aa = [];
[T.vis, a.__r11Mut === "vis" ? null : T.visCurso].forEach(function (Ba) { if (Ba) Object.keys(Ba).forEach(function (Ca) { Aa.push(Ba[Ca]); }); });
if (Aa.length && !Aa.some(function (Ba) { try { return !!Ba(); } catch (Ca) { return true; } })) return "sem vista";
return "";
}
function da() { var ya = a.EleCircuitosUI; return ya && typeof ya._primBloqueio === "function" ? String(ya._primBloqueio() || "") : ca(); }
function ea() { var ya = a.EleCircuitosUI, za = ya && ya._primEsperaMs != null && ya._primEsperaMs !== "" ? Number(ya._primEsperaMs) : NaN; return isFinite(za) && za >= 0 ? za : S; }
function fa(ya) { var za = a.requestAnimationFrame; if (typeof za === "function") za(function () { setTimeout(ya, 0); }); else setTimeout(ya, 0); }
var ga = false;
function ha(ya) {
T.pendente = ya; if (T.h && T.h !== true) clearTimeout(T.h); T.h = null; T.ch = null; T.tok++;
var za = a.document;
if (!ga && za && za.addEventListener) { ga = true; za.addEventListener("visibilitychange", function () { if (!za.hidden && T.pendente) ia(); }); }
}
function ia() { T.pendente = ""; Object.keys(T.pedidos).forEach(function (ya) { ja(T.pedidos[ya].y, T.pedidos[ya].esc, null); }); }
function ja(ya, za, Aa) {
T.pedidos[aa(ya, za)] = { y: ya, esc: za };
if (Aa) {
var Ba = String(Aa.quem || "vista");
if (typeof Aa.aoPronto === "function") T.cbs[Ba] = Aa.aoPronto;
if (typeof Aa.aoComecar === "function") T.com[Ba] = Aa.aoComecar;
if (typeof Aa.visivel === "function") T.vis[Ba] = Aa.visivel;
}
var Ca = da(); if (Ca) { ha(Ca); return; }
T.pendente = "";
if (T.h && T.ch === R.chave) return;
if (T.h && T.h !== true) clearTimeout(T.h); T.ch = R.chave;
var Da = ++T.tok;
T.h = setTimeout(function () { if (Da !== T.tok) return; T.h = true; ba(function () { ka(Da, la); }); }, ea());
}
function ka(ya, za) {
function Aa() {
if (ya !== T.tok) return null;
var Ba = da(); if (Ba) { ha(Ba); return null; }
var Ca = X(); if (!Ca) { T.h = null; return null; }
if (T.ch !== R.chave) { T.h = null; T.ch = null; ia(); return null; }
return Ca;
}
if (!Aa()) return;
Object.keys(T.com).forEach(function (Ba) { try { T.com[Ba](); } catch (Ca) {} });
fa(function () { var Ba = Aa(); if (Ba) za(Ba, ya); });
}
function la(ya, za) {
Y(ya);
setTimeout(function () { if (za === T.tok) ba(function () { ka(za, ra); }); }, 0);
}
var ma = 0, na = 0;
function oa() { var ya = a.EleCircuitosUI, za = ya && ya._primCederMs != null && ya._primCederMs !== "" ? Number(ya._primCederMs) : NaN; return isFinite(za) && za > 0 ? za : 0; }
function pa() { var ya = a.EleCircuitosUI, za = ya && ya._primEtapaMs != null && ya._primEtapaMs !== "" ? Number(ya._primEtapaMs) : NaN; return isFinite(za) && za > 0 ? za : 60; }
function qa(ya, za, Aa, Ba, Ca, Da, Ea, Fa) {
var Ga = _(za, Aa, Ba), Ha = false, Ia = false, Ja;
function Ka() {
if (Ha) return false;
if (a.__r11Mut === "fatia") return true;
var La = Ca === T.tok;
if (La) { try { X(); } catch (Ma) {} La = R === Da; }
if (!La) { Ha = true; Fa(); }
return La;
}
Ja = { ms: pa(), ceder: function (La) { setTimeout(function () { ma++; La(); }, oa()); }, vivo: Ka,
fim: function (La) {
if (Ia) return;
if (!Ka()) return;
Ia = true;
var Ma = a.__r11Mut === "fatia" ? R : Da;
Ma.porPav[Ga.kk] = La;
if (La && La.ok) U[aa(Aa, Ba)] = { r: La, ob: Ma.ob };
setTimeout(Ea, 0);
} };
try { ya.PR.plantaPrimitivas(za, { pav: Ga.pav, escala: Ba, estado: Da.st, rapido: true, camadas: { arquitetura: false }, etapas: Ja }); }
catch (La) { Ja.fim({ ok: false, motivo: String(La && La.message || La), itens: [] }); }
}
function ra(ya, za) {
if (!R.A) { T.h = null; T.ch = null; ia(); return; }
var Aa = R.A, Ba = R, Ca = T.pedidos, Da = T.cbs, Ea = T.com, Fa = T.vis;
T.pedidos = {}; T.cbs = {}; T.com = {}; T.vis = {}; T.visCurso = Fa; T.h = true; T.pendente = "";
function Ga() {
T.visCurso = null;
Object.keys(Da).forEach(function (La) { try { Da[La](); } catch (Ma) {} });
if (za === T.tok) {
if (Object.keys(T.pedidos).length) { ra(ya, za); return; }
T.h = null;
} else if (T.h === true) { T.h = null; T.ch = null; if (Object.keys(T.pedidos).length) ia(); }
}
function Ha() {
na++;
Object.keys(Ca).forEach(function (La) { if (!T.pedidos[La]) T.pedidos[La] = Ca[La]; });
Object.keys(Da).forEach(function (La) { if (!T.cbs[La]) T.cbs[La] = Da[La]; });
Object.keys(Ea).forEach(function (La) { if (!T.com[La]) T.com[La] = Ea[La]; });
Object.keys(Fa).forEach(function (La) { if (!T.vis[La]) T.vis[La] = Fa[La]; });
T.visCurso = null;
if (za === T.tok) { T.h = null; T.ch = null; ia(); }
}
if (Z(Aa)) { Ga(); return; }
var Ia = Object.keys(Ca), Ja = 0;
function Ka() {
if (Ja >= Ia.length) { Ga(); return; }
var La = Ca[Ia[Ja++]], Ma = _(Aa, La.y, La.esc), Na = Ba.porPav[Ma.kk];
if (Na) { if (Na.ok) U[aa(La.y, La.esc)] = { r: Na, ob: Ba.ob }; Ka(); return; }
qa(ya, Aa, La.y, La.esc, za, Ba, Ka, Ha);
}
Ka();
}
function sa(ya, za, Aa) {
Aa = Aa || {};
var Ba = X(); if (!Ba) return null;
var Ca = isFinite(+za) && +za > 0 ? +za : 50;
if (R.A || !Aa.assincrono) {
var Da = Y(Ba), Ea = Z(Da); if (Ea) return Ea;
if (!Aa.assincrono || R.porPav[_(Da, ya, Ca).kk]) return $(Ba, Da, ya, Ca);
}
ja(ya, Ca, Aa);
var Fa = U[aa(ya, Ca)];
if (Fa && Fa.ob === R.ob) { var Ga = {}; Object.keys(Fa.r).forEach(function (Ha) { Ga[Ha] = Fa.r[Ha]; }); Ga.desenhando = true; return Ga; }
return { ok: false, desenhando: true, motivo: "Desenhando a planta do projeto elétrico…", itens: [] };
}
function ta() { return !!(T.h || Object.keys(T.pedidos).length); }
function ua() { return T.pendente || ""; }
function va() {
if (m("Memorial elétrico")) return;
var ya = F(), za = a.EleDocumentos; if (!ya || !za || !ya.ok) { g(ya && ya.motivo ? ya.motivo : (za ? "O editor 3D não está aberto." : "O gerador dos documentos elétricos não carregou.")); return; }
var Aa = D(); Aa.estado = i(); Aa.avaliarFam = j(); Aa.criterios = p();
var Ba = za.memorial(ya, Aa); if (!Ba || !Ba.ok) { g("Memorial não gerado: " + (Ba && Ba.motivo ? Ba.motivo : "sem retorno")); return Ba; }
var Ca = E("Memorial elétrico " + (Aa.obra || "projeto") + ".html", Ba.html, "text/html");
g(Ca ? "Memorial elétrico gerado (" + Ba.secoes.length + " seções, com as citações e a ressalva da norma)." : "Não consegui gerar o memorial.");
return Ba;
}
function wa() {
var ya = a.EleCircuitos, za = a.EleRegras; if (!ya) return;
var Aa = ya.criterios(p()), Ba = Aa.spda.valor, Ca = o();
var Da = i(); if (Da) { try { var Ea = ya.analisar({ estado: Da, avaliarFam: j(), criterios: p() }); if (Ea && Ea.ok) Ba = Ea.dps.spda; } catch (Ha) {} }
var Fa = Object.keys(Aa).map(function (Ha) {
var Ia = Aa[Ha], Ja = Ia.nivel === "C" || Ia.nivel === "X";
if (Ha === "spda") return "<tr><td>" + c(Ia.nivel) + "</td><td>" + c(Ia.rotulo) + "</td><td>" + (Ca ? w(Ba, 'data-elc-crit="spda"') : "responda na janela Circuitos e quadro (modelo sem obra)") + '</td><td style="font-size:12px">' + c(Ia.fonte) + "</td></tr>";
if (Ha === "divisaoPorUso") return "<tr><td>" + c(Ia.nivel) + "</td><td>Divisão das tomadas</td><td>" + y(Ia.valor, 'data-elc-crit="divisaoPorUso"') + '</td><td style="font-size:12px">' + c(Ia.fonte) + "</td></tr>";
return "<tr><td>" + c(Ia.nivel) + "</td><td>" + c(Ia.rotulo) + '</td><td>' + (Ja ? '<input data-elc-crit="' + c(Ha) + '" type="number" step="0.01" value="' + (Ha === "alimentadorComprimento" && !(Ia.alterado || Ia.informado) ? "" : (Math.round(Ia.valor * 10000) / 10000)) + '"' + (Ha === "alimentadorComprimento" ? ' placeholder="vazio = medida do quadro" title="Informe a distância real do medidor ao quadro. Vazio: vale a medida do quadro no modelo; sem ela, 15 m provisórios"' : "") + ' style="width:80px">' : c(String(Ia.valor).replace(".", ","))) + '</td><td style="font-size:12px">' + c(Ia.fonte) + "</td></tr>";
}).join("");
var Ga = r("Critérios dos circuitos", t() + (za ? '<p style="font-size:12px">' + ["N", "A", "C", "X"].map(function (Ha) { return "<b>" + Ha + "</b> " + c(za.NIVEIS[Ha]); }).join(" · ") + "</p>" : "") +
'<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th></th><th>Critério</th><th>Valor</th><th>Fonte</th></tr></thead><tbody>' + Fa + "</tbody></table>" +
'<div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="btn primary sm" data-elc-salvar>Salvar</button><button type="button" class="btn ghost sm" data-elc-padrao>Voltar ao padrão</button></div>');
if (!Ga) return;
Ga.addEventListener("click", function (Ha) {
var Ia = Ha.target; if (!Ia || !Ia.hasAttribute) return;
if (Ia.hasAttribute("data-elc-salvar")) { var Ja = {}, Ka = null; b(Ga.querySelectorAll("[data-elc-crit]")).forEach(function (Ma) { var Na = parseFloat(String(Ma.value).replace(",", ".")), Oa = Ma.getAttribute("data-elc-crit"); if (Oa === "alimentadorComprimento") { Ka = isFinite(Na) && Na > 0 ? Na : null; return; } if (isFinite(Na)) Ja[Oa] = Na; }); var La = Ja.spda != null && Ja.spda !== Ba; if (La) Ja.spdaEm = Date.now(); else delete Ja.spda; a.EleCircuitos.gravarCriteriosMesclando(o(), Ja, Ka); g("Critérios dos circuitos gravados neste aparelho." + (La ? " Refaça Circuitos e quadro para atualizar o DPS do quadro." : "")); wa(); }
if (Ia.hasAttribute("data-elc-padrao")) { a.EleCircuitos.criteriosPadrao(o()); g("Critérios dos circuitos: padrão."); wa(); }
});
}
var xa = {
registrar: function (ya) {
var za = a.BimRibbon;
if (!za || !ya || !a.EleCircuitos) return false;
za.acrescentar("instalacoes", "Instalações", "Circuitos e quadro", [
{ id: "ele-circ", rotulo: "Circuitos\ne quadro", icone: "mais", grande: true, dica: "Divide os pontos em circuitos (luz separada de tomada, cozinha/serviço só delas, aparelho acima de 10 A sozinho), põe o quadro, traça os eletrodutos que faltam pelo teto e pela parede, dimensiona cabo, disjuntor, DR e DPS (NBR 5410:2004) e grava o projeto no quadro. Um Ctrl+Z desfaz; rodar de novo não duplica." },
{ id: "ele-circ-auditar", rotulo: "Auditar\ncircuitos", icone: "calculadora", grande: true, dica: "Confere o projeto gravado: circuito sobrecarregado, queda de tensão, falta de DR ou DPS, seção abaixo da mínima, eletroduto lotado, luz e tomada juntas — cada item com Corrigir e Mostrar no 3D." },
{ id: "ele-circ-pranchas", rotulo: "Pranchas\nelétricas", icone: "mais", grande: true, tipo: "menu", dica: "Quadro de cargas e diagrama unifilar no carimbo RA, e o memorial com as citações.",
itens: [{ id: "ele-circ-pdf", rotulo: "Pranchas (PDF)", icone: "mais" }, { id: "ele-circ-dxf", rotulo: "Pranchas (DXF)", icone: "mais" }, { id: "ele-circ-memorial", rotulo: "Memorial (HTML)", icone: "mais" }] },
{ id: "ele-circ-criterios", rotulo: "Critérios dos\ncircuitos", icone: "regua", grande: true, dica: "Os números usados, com o nível da fonte; os de critério RA (limites por circuito, comprimento do alimentador, posição do quadro) editáveis neste aparelho." }
]);
ya["ele-circ"] = function () { A(); return true; };
ya["ele-circ-auditar"] = function () { C(); return true; };
ya["ele-circ-pranchas"] = function () { return true; };
ya["ele-circ-pdf"] = function () { I("pdf"); return true; };
ya["ele-circ-dxf"] = function () { I("dxf"); return true; };
ya["ele-circ-memorial"] = function () { va(); return true; };
ya["ele-circ-criterios"] = function () { wa(); return true; };
return true;
},
lancar: A, auditar: C, pranchas: I, pranchasNasAbas: K, refazerImagens: L, memorial: va, criterios: wa, liberada: l,
primitivasVista: sa, primitivasPendentes: ta, primitivasPendurada: ua, _migrarFolhasEle: Q,
_primDiag: function () { return { etapas: ma, canceladas: na, curso: T.h === true }; },
_primContexto: function () { var ya = X(); if (!ya) return null; var za = Y(ya); return { PR: ya.PR, A: za, st: R.st, cp: R }; },
_primPorPav: function () { return R.porPav; },
_primBloqueio: null, _primEsperaMs: null, _primEtapaMs: null, _primCederMs: null
};
a.EleCircuitosUI = xa;
if (typeof module !== "undefined" && module.exports) module.exports = xa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
