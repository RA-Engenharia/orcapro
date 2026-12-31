/*RA:1fad4ebadbde59ba25b5160cb98ae6ac:ab31bf8798229ac8271be7f24a94504b*/
(function (a) {
"use strict";
function b(La) { return Array.isArray(La) ? La : []; }
function c(La) { return String(La == null ? "" : La).replace(/[&<>"]/g, function (Ma) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[Ma]; }); }
function d(La, Ma) { var Na = Number(La); return isFinite(Na) ? Na.toFixed(Ma == null ? 2 : Ma).replace(".", ",") : "—"; }
function e(La) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(La); } catch (Ma) {} }
function f() { return a.ConcLanc || null; }
function g() { return a.ConcAuditor || null; }
var h = "O pré-lançamento de estrutura faz parte do NativBIM Estrutura: a disciplina não está liberada nesta conta.";
function i() { try { var La = a.BimDisciplinas; return !(La && typeof La.trancada === "function" && La.trancada("estrutura")); } catch (Ma) { return true; } }
function j(La) { if (i()) return false; e(h); q(La, "<p>" + c(h) + "</p>"); return true; }
function k() { var La = a.BIM; try { return La && La.editarOps ? La.editarOps() : []; } catch (Ma) { return []; } }
function l() { var La = a.BimEdit; try { return La && La.niveisAtuais ? La.niveisAtuais() : null; } catch (Ma) { return null; } }
function m() { var La = a.BimEdit, Ma = a.BIM; if (!Ma || !Ma.editarOps || !La) return null; try { return La.aplicar(Ma.editarOps()); } catch (Na) { return null; } }
function n() { var La = a.BIM; return La && La.familiaAvaliar ? function (Ma, Na, Oa) { return La.familiaAvaliar(Ma, Na, Oa); } : null; }
function o() { var La = a.BIM; return La && La.familiaCategoria ? function (Ma) { return La.familiaCategoria(Ma); } : null; }
function p(La) { var Ma = a.BIM; if (!i()) { e(h); return false; } if (!Ma || !Ma.editarLote) { e("O editor 3D não está aberto."); return false; } return !!Ma.editarLote(La); }
function q(La, Ma) {
if (typeof document === "undefined") return null;
var Na = a.JanelasFlut; if (Na && Na.abrir) { var Oa = Na.abrir({ tipo: "conc", id: "conc-modal", titulo: La, html: Ma, attrCorpo: "data-conc-caixa", attrFechar: "data-conc-fechar", largura: 600 }); if (Oa) return Oa; }
var Pa = document.getElementById("conc-modal"); if (Pa && Pa.parentNode) Pa.parentNode.removeChild(Pa);
var Qa = document.createElement("div"); Qa.id = "conc-modal";
Qa.setAttribute("style", "position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px");
Qa.innerHTML = '<div role="dialog" aria-label="' + c(La) + '" data-conc-caixa style="background:var(--surface,#fff);color:var(--text,#16202a);max-width:1080px;width:100%;max-height:88vh;overflow:auto;border-radius:10px;padding:16px 18px;box-shadow:0 10px 40px rgba(0,0,0,.35);font:13px/1.45 system-ui,sans-serif">' +
'<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px"><strong style="font-size:15px">' + c(La) + '</strong><button type="button" data-conc-fechar class="btn sm">Fechar</button></div>' + Ma + "</div>";
Qa.addEventListener("click", function (Ra) { if (Ra.target === Qa || (Ra.target && Ra.target.hasAttribute && Ra.target.hasAttribute("data-conc-fechar"))) { if (Qa.parentNode) Qa.parentNode.removeChild(Qa); } });
document.body.appendChild(Qa);
return Qa;
}
function r(La, Ma) {
Ma = b(Ma); if (!Ma.length) return "";
return '<h4 style="margin:10px 0 4px">' + c(La) + '</h4><ul style="margin:0 0 0 18px;padding:0">' + Ma.map(function (Na) { return "<li>" + c(Na) + "</li>"; }).join("") + "</ul>";
}
function s() {
return '<p data-conc-rotulo style="margin:0 0 8px;padding:7px 10px;border-radius:6px;background:rgba(163,90,0,.12);border-left:4px solid #a35a00;font-size:12.5px"><b>PRÉ-DIMENSIONAMENTO — A CALCULAR.</b> ' +
"Posição e seção de partida por regras de concepção com fonte (NBR 6118:2014 lida e Emenda 1:2026 conferida — a vigente é a 6118:2026, conferir; literatura de pré-dimensionamento). " +
"Não é cálculo: o engenheiro responsável (ART) calcula, dimensiona e assina.</p>";
}
function t(La, Ma) {
if (!Ma.length) return "";
return '<table class="tbl" style="width:100%;border-collapse:collapse;margin:4px 0 8px"><thead><tr>' + La.map(function (Na) { return "<th>" + c(Na) + "</th>"; }).join("") + "</tr></thead><tbody>" +
Ma.map(function (Na) { return "<tr>" + Na.map(function (Oa) { return '<td style="font-size:12px">' + c(Oa) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
}
function u(La) { var Ma = a.ProblemaCard; if (Ma && Ma.mostrarNo3D) Ma.mostrarNo3D(La); }
function v(La) { return oa(La, null, "Pré-lançar estrutura (concreto)"); }
function w() { var La = a.Gestao; return String((La && La._bimSel) || "geral"); }
function x() { try { var La = JSON.parse(a.localStorage.getItem("orcapro:conc:opc:" + w()) || "null"); return La && typeof La === "object" ? La : {}; } catch (Ma) { return {}; } }
function y(La) { try { a.localStorage.setItem("orcapro:conc:opc:" + w(), JSON.stringify(La)); return true; } catch (Ma) { return false; } }
function z() { return x().permitirPilar12 === true; }
function A(La) { var Ma = x(); Ma.permitirPilar12 = !!La; return y(Ma) ? !!La : z(); }
var B = { "S1-01": "Pilar fora da parede", "S1-02": "Pilar em vão de porta ou janela", "S1-03": "Pilar fora de prumo entre os pavimentos", "S1-04": "Viga sem apoio", "S1-05": "Eixos a menos de 30 cm um do outro", "S1-06": "Pilar abaixo da seção mínima" };
var C = {
"S1-01": "O pilar sugerido ficaria para fora da parede que ele deveria acompanhar. O pré-lançamento não aplica um pilar fora do lugar.",
"S1-02": "O pilar sugerido cairia onde há porta ou janela. O pré-lançamento não aplica pilar dentro de vão.",
"S1-03": "O pilar de um pavimento não está na mesma prumada do pilar de baixo.",
"S1-04": "Uma viga sugerida termina sem pilar nem outra viga que a apoie (só a ponta livre do balanço é permitida).",
"S1-05": "Duas paredes do mesmo alinhamento estão a menos de 30 cm uma da outra, e a grade de eixos ficaria confusa.",
"S1-06": "A seção do pilar ficou abaixo do mínimo da NBR 6118:2023 (lado de 14 cm e área de 360 cm²)."
};
function D(La, Ma) {
return b(La.auditoria && La.auditoria.bloqueios).map(function (Na) {
var Oa = [];
if (Na.id === "S1-05") Oa.push({ id: "juntar", texto: "O melhor é juntar as paredes que estão a menos de 30 cm (ou apagar a duplicada) e rodar o Sugerir estrutura de novo", pecas: b(Na.pecas) });
Oa.push({ id: "assim-mesmo", texto: "Lançar assim mesmo e deixar este ponto no Auditar (o lote é aplicado; um Ctrl+Z desfaz tudo)", pecas: b(Na.pecas) });
if (Na.id === "S1-06" && !z() && !(Ma && Ma.permitirPilar12)) Oa.push({ id: "pilar12", texto: "Ligar a opção do projeto “Permitir pilar 12–14 cm (fora da NBR 6118:2023)”: decisão do responsável técnico, entra no memorial", pecas: b(Na.pecas) });
return { tipo: Na.id, titulo: B[Na.id] || Na.id, texto: C[Na.id] ? C[Na.id] + " " + Na.texto : Na.texto, gravidade: "erro", pecas: b(Na.pecas), solucoes: Oa };
});
}
function E(La) {
if (La === "pilar12") { A(true); e("Opção ligada: pilar de 12 a 14 cm (fora da NBR 6118:2023, decisão do RT)."); return G(); }
if (La === "assim-mesmo") return G({ assimMesmo: true });
return null;
}
function F(La, Ma, Na) {
var Oa = a.ProblemaCard, Pa = D(Ma, Na);
var Qa = s() + "<p><b>Nada foi aplicado.</b> O auditor de precisão achou " + Pa.length + " ponto(s) que impedem o lançamento. Cada um diz o que é e como corrigir:</p>" +
(Oa ? Oa.lista(Pa, { titulo: "Bloqueios do auditor de precisão (" + Pa.length + ")", gravidade: "erro", prefixoIndice: "e", acoes: function (Sa) { return Sa && (Sa.id === "assim-mesmo" || Sa.id === "pilar12") ? (Sa.texto || true) : false; } }) : r("Bloqueios", Pa.map(function (Sa) { return Sa.titulo + " — " + Sa.texto; }))) +
r("Avisos", Ma.avisos);
var Ra = q(La, Qa);
if (Ra && Oa) Oa.ligar(Ra, { corrigir: E, mostrar: function (Sa) { Oa.mostrarNo3D(Sa); } });
e("Sugerir estrutura: o auditor de precisão bloqueou (" + Pa.length + ").");
}
function G(La) {
La = La || {};
return oa("auto", { s1: La.assimMesmo ? false : true, baldrame: true, permitirPilar12: z(), assimMesmo: !!La.assimMesmo }, "Sugerir estrutura");
}
var H = "estrutura-vista";
function I() { return a.BimFolhaUI || null; }
function J(La) { return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(La); }
function K() { var La = I(); if (!La || !La.registros) return null; try { return b(La.registros()).filter(function (Ma) { return Ma && Ma.origem === H; })[0] || null; } catch (Ma) { return null; } }
function L() {
var La = {}, Ma = {}, Na = null, Oa = a.Gestao;
try { if (a.Empresa && a.Empresa.dados) La = a.Empresa.dados() || {}; if (a.Empresa && a.Empresa.logo) Na = a.Empresa.logo(); } catch (Pa) { }
try { if (Oa && Oa._bimSel && a.Store && a.Auth) Ma = a.Store.obter(a.Auth.empresaId(), "obras", Oa._bimSel) || {}; } catch (Pa) { }
return { empresa: La, obra: Ma, logo: Na, obraId: String((Oa && Oa._bimSel) || "") };
}
function M(La, Ma, Na, Oa) {
var Pa = La.folhas.map(function (Ua, Va) { return { id: "est-" + Ua.id, n: Va + 1, conteudo: Ua.numero + " - " + Ua.titulo, escala: Ua.escala, blocos: [], imagemInteira: "estsvg:" + Ua.id }; });
var Qa = { nome: "Vista de Estrutura", origem: H, formato: La.formato, orientacao: "paisagem", carimbo: { modelo: "RA" }, folhas: Pa, assinaturaModelo: Oa };
if (Ma && Ma.id) { Qa.id = Ma.id; Qa.criadoEm = Ma.criadoEm; }
Qa.obraId = N(Na && Na.obraId);
var Ra = a.Prancha || require("./prancha.js"), Sa = Ra.manterDesenho(Qa, Ma), Ta = Ra.textoAvisosDesenho(Sa.avisos, true);
if (Ta) { try { a.UI.toast(Ta, "aviso"); } catch (Ua) {} }
return Sa.reg;
}
function N(La) { return La == null ? "" : String(La); }
function O() {
var La = a.ConcVista, Ma = f(), Na = I(), Oa = m();
if (!La || !Ma || !Oa || !Na) return { ok: false, motivo: "Abra o editor 3D da obra para refazer esta folha." };
var Pa = Ma.dadosDoModelo(Oa, { avaliarFam: n(), categoriaFam: o(), niveis: l() });
if (!Pa.ok) return { ok: false, motivo: Pa.motivo };
var Qa = L(), Ra = Qa.empresa || {}, Sa = Qa.obra || {};
var Ta = La.gerar({ estado: Oa, res: Pa }, { empresa: Ra.nome ? Ra : "", responsavel: N(Ra.responsavel), registro: N(Ra.crea), tituloProfissional: N(Ra.titulo), obra: N(Sa.nome),
proprietario: N(Sa.clienteNome), contratante: N(Sa.clienteNome), local: N(Sa.local || Sa.endereco), logo: Qa.logo || null });
if (!Ta.ok) return { ok: false, motivo: b(Ta.avisos).join(" ") };
Na._imagensExternas = Na._imagensExternas || {};
Ta.folhas.forEach(function (Ua) { Na._imagensExternas["estsvg:" + Ua.id] = J(Ua.svg); });
return { ok: true, folhas: Ta.folhas.length };
}
function P(La) {
La = La || {};
var Ma = a.ConcVista, Na = f(), Oa = I(), Pa = m();
if (!Ma || !Na || !Pa || !Oa || !Oa.salvarRegistro) return { ok: false, motivo: "A vista de estrutura precisa do editor 3D e das abas de folha abertos." };
var Qa = Ma.assinatura(Pa), Ra = K();
if (!La.forcar && Ra && Ra.assinaturaModelo === Qa) return { ok: true, igual: true, registro: Ra.id };
var Sa = Na.dadosDoModelo(Pa, { avaliarFam: n(), categoriaFam: o(), niveis: l() });
if (!Sa.ok) return { ok: false, motivo: Sa.motivo };
var Ta = L(), Ua = Ta.empresa || {}, Va = Ta.obra || {};
var Wa = Ma.gerar({ estado: Pa, res: Sa }, { empresa: Ua.nome ? Ua : "", responsavel: N(Ua.responsavel), registro: N(Ua.crea), tituloProfissional: N(Ua.titulo), obra: N(Va.nome),
proprietario: N(Va.clienteNome), contratante: N(Va.clienteNome), local: N(Va.local || Va.endereco), logo: Ta.logo || null });
if (!Wa.ok) return { ok: false, motivo: b(Wa.avisos).join(" ") };
var Xa = Oa.salvarRegistro(M(Wa, Ra, Ta, Qa));
if (!Xa) return { ok: false, motivo: "Não consegui guardar as folhas da vista de estrutura neste aparelho." };
Oa._imagensExternas = Oa._imagensExternas || {};
Wa.folhas.forEach(function (Za) { Oa._imagensExternas["estsvg:" + Za.id] = J(Za.svg); });
Wa.registro = Xa.id; Wa.primeira = Oa.idFolha ? Oa.idFolha(Xa.id, "est-" + Wa.folhas[0].id) : null; Wa.assinatura = Qa;
if (La.abrir && Wa.primeira) { try { if (Oa.ativo && Oa.ativo()) Oa.abrir(Wa.primeira); } catch (Za) { } }
var Ya = Wa.verificacao || {};
e("Vista de Estrutura: " + Wa.folhas.length + " folha(s) · sobreposição: texto×texto " + Ya.textoTexto + ", texto×linha " + Ya.textoLinha + ", fora da moldura " + Ya.foraJanela + (La.abrir ? "" : " — abra em Estrutura › Vista de estrutura."));
return Wa;
}
var Q = { cheap: null, timer: null };
function R() { var La = k(), Ma = La.length ? La[La.length - 1] : null; return La.length + ":" + (Ma ? (Ma.id || Ma.op || "") : ""); }
function S() {
var La = R(); if (La === Q.cheap) return false;
Q.cheap = La;
var Ma = K(); if (!Ma || !a.ConcVista) return false;
var Na = m(); if (!Na || a.ConcVista.assinatura(Na) === Ma.assinaturaModelo) return false;
var Oa = P({ forcar: true }); return !!(Oa && Oa.ok && !Oa.igual);
}
var T = {};
function U() { return "orcapro:conc:topo:" + w(); }
function V(La) {
var Ma = false;
b(La).forEach(function (Na) { if (Na && Na.origem === "conc-armadura") Ma = String(Na.id).indexOf("conc-arm-a2-") !== 0; });
return Ma;
}
function W() {
var La = w(); if (T[La] || ha || !i()) return false;
try { if (a.localStorage.getItem(U())) return false; } catch (Na) { return false; }
if (!V(k())) return false;
T[La] = true;
var Ma = q("Confira a armadura das vigas", '<p data-conc-aviso-topo><b>Este projeto tem armadura calculada por uma versão anterior.</b> Nela, a barra de cima de algumas vigas podia não caber ancorada no apoio da ponta, sem o app avisar. ' +
'Nada foi alterado. Rode o <b>Calcular estrutura</b>: ele confere e lista as vigas a rever. Refaça as folhas e o memorial que já tiver emitido.</p><p><button type="button" class="btn primary sm" data-conc-recalcular>Calcular agora</button></p>');
if (Ma) Ma.addEventListener("click", function (Na) { if (Na.target && Na.target.hasAttribute && Na.target.hasAttribute("data-conc-recalcular")) ia(); });
e("Vigas: há armadura de uma versão anterior. Rode o Calcular estrutura para conferir a ancoragem no apoio.");
return true;
}
function X(La) {
if (!La || (!b(La.trocadas).length && !b(La.reprovadas).length)) return "";
return '<p data-conc-topo style="margin:6px 0;padding:7px 10px;border-radius:6px;background:rgba(163,90,0,.12);border-left:4px solid #a35a00"><b>Confira o que já foi emitido.</b> A barra de cima não cabia ancorada no apoio da ponta (versões anteriores não avisavam). ' +
(b(La.trocadas).length ? "Vigas em que o cálculo trocou as barras para caber: <b>" + c(La.trocadas.join(", ")) + "</b>. " : "") +
(b(La.reprovadas).length ? "Vigas que agora reprovam: <b>" + c(La.reprovadas.join(", ")) + "</b> (aumente o pilar ao longo da viga; barra mais fina não resolveu). " : "") +
"Folhas e memoriais já salvos não mudam sozinhos: gere de novo.</p>";
}
function Y() {
if (Q.timer || typeof setInterval !== "function" || typeof document === "undefined") return false;
Q.timer = setInterval(function () { try { S(); W(); } catch (La) { } }, 4000);
return true;
}
function Z() { var La = a.BimFoco; return La && La.CATEGORIAS ? La.CATEGORIAS.filter(function (Ma) { return Ma.disc === "arquitetura" && Ma.id !== "lajes"; }).map(function (Ma) { return Ma.id; }) : []; }
function _() {
var La = a.BIM, Ma = Z(); if (!La || !La.foco || !Ma.length) return false;
var Na = La.foco(); return Ma.every(function (Oa) { return Na.cats && Na.cats[Oa] && Na.cats[Oa].vis === false; });
}
function $(La) {
var Ma = a.BIM, Na = Z();
if (!Ma || !Ma.foco || !Na.length) { e("O editor 3D não está aberto."); return null; }
var Oa = La == null ? !_() : !!La, Pa = {};
Na.forEach(function (Ra) { Pa[Ra] = { vis: !Oa }; });
var Qa = Ma.foco({ cats: Pa });
e(Oa ? "Arquitetura oculta (" + (Qa && Qa.ocultas != null ? Qa.ocultas : "?") + " peça(s)); a estrutura fica sozinha. Clique de novo para mostrar." : "Arquitetura visível de novo.");
return { oculta: Oa, ocultas: Qa ? Qa.ocultas : null };
}
var aa = null;
var ba = null, ca = null;
function da(La, Ma) {
var Na = aa, Oa = a.ConcCalcular, Pa = a.ConcProps, Qa = a.ConcMemorial;
if (!Na || !Oa || !Pa || !Qa) return null;
var Ra = null;
if (Ma) {
if (!ca || ca.st !== Ma) { try { ca = { st: Ma, ass: Oa.assinaturaDe(Ma) }; } catch (Wa) { ca = { st: Ma, ass: null }; } }
Ra = ca.ass;
}
if (Na.assinaturaModelo && Ra && Na.assinaturaModelo !== Ra) return { motivo: "o modelo mudou depois do último Calcular — recalcule para ter o aço real" };
if (!ba || ba.r !== Na) {
var Sa = null, Ta = null; try { Sa = Qa.pacoteDe(Na); Ta = Sa ? Pa.acoPorPeca(Sa) : null; } catch (Wa) { Ta = null; }
ba = { r: Na, mapa: Ta };
}
var Ua = ba.mapa && ba.mapa.porId ? ba.mapa.porId[String(La)] : null;
if (Ua) return { kg: Ua.kg, posicoes: Ua.posicoes, rotulo: Na.rotulo || "" };
var Va = b(Na.pecas).filter(function (Wa) { return String(Wa.id) === String(La); })[0];
return { motivo: Va ? "esta peça ficou sem detalhamento no Calcular (" + (Va.estado === "falha" ? "reprovada" : "sem cálculo: " + (Va.motivo || "fora do motor")) + ")" : "esta peça não entrou no último Calcular" };
}
function ea(La) { var Ma = a.ConcCalcular; return Ma && Ma.ROTULO_ESTADO[La.estado] || La.estado; }
function fa(La) {
var Ma = a.ConcCalcular, Na = { pilar: "Pilar", viga: "Viga", laje: "Laje" };
return b(La.pecas).filter(function (Oa) { return Oa.estado === "falha" || Oa.estado === "fora-norma"; }).map(function (Oa) {
var Pa = Oa.aproveitamento != null && isFinite(Oa.aproveitamento) ? " (aproveitamento " + d(Oa.aproveitamento) + ")" : "";
if (Oa.estado === "fora-norma") return { tipo: "calc-12", titulo: Na[Oa.tipo] + " " + Oa.marca + " " + Oa.secao + " — LARANJA", gravidade: "aviso", pecas: [Oa.id], solucoes: [{ id: "nota", texto: "A peça atende na conta (γn estendido, área ≥ 360 cm²), mas a NBR 6118:2023 (13.2.3) NÃO cobre pilar abaixo de 14 cm. O uso é decisão do responsável técnico e entra no memorial; para voltar à norma, aumente a seção." }],
texto: "Pilar de 12 a 14 cm: habilitado pela opção do projeto. " + (Oa.motivo || "") };
var Qa = []; if (Oa.sugestao) Qa.push({ id: "secao", texto: Oa.sugestao.texto, ops: Oa.sugestao.ops, pecas: Oa.sugestao.pecas || [Oa.id] }); else if (Oa.incompleta) Qa.push({ id: "nota", texto: "A ancoragem no apoio não foi conferida (largura do apoio não informada): informe a largura do apoio ou alargue o pilar; o memorial só sai LIBERADO com a viga conferida." }); else Qa.push({ id: "nota", texto: "O motor não achou uma seção que feche: o engenheiro concebe outra solução (vão, apoio ou altura)." });
return { tipo: "calc-" + Oa.tipo, titulo: Na[Oa.tipo] + " " + Oa.marca + " " + Oa.secao + " — REPROVADO" + Pa, gravidade: "erro", pecas: [Oa.id], solucoes: Qa,
texto: "Não atende nas verificações do cálculo de apoio (C1–C4). " + (Oa.motivo || "") };
});
}
function ga(La, Ma) {
if (!La || !b(La.ops).length) return false;
var Na = p({ op: "lote", id: "conc-sug-" + (Ma && Ma.id ? Ma.id : "x") + "-" + String(Ma && Ma.sugestao ? Ma.sugestao.secao : "").replace(/[^0-9x]+/g, "x"), origem: "conc-calcular", pedido: ("Seção sugerida pelo Calcular: " + La.texto).slice(0, 300), ops: La.ops });
if (Na) { e("Seção aplicada: " + La.texto + " (Ctrl+Z desfaz). Calculando de novo…"); try { P({ forcar: true }); } catch (Oa) { } }
return Na;
}
var ha = null;
function ia() {
var La = "Calcular estrutura (C1–C4)";
if (j(La)) return null;
var Ma = m(), Na = a.ConcCalcular; if (!Ma || !Na) { e("O editor 3D não está aberto."); return null; }
if (ha) { e("O cálculo já está rodando — aguarde ou cancele."); return null; }
var Oa = { ops: k(), niveis: l(), permitirPilar12: z() };
if (typeof document === "undefined" || !Na.iniciar || typeof setTimeout !== "function") {
e("Calculando a estrutura (pórtico, vigas, lajes e pilares)… pode levar alguns segundos.");
return la(Na.rodar(Ma, Oa), La);
}
var Pa = Na.iniciar(Ma, Oa), Qa = false, Ra = null, Sa = Date.now();
function Ta() {
var Va = Pa.feitos || 0, Wa = Va + (Pa.restantes ? Pa.restantes() : 0), Xa = Wa ? Math.round(100 * Va / Wa) : 0;
e("Calculando… " + Xa + "% (" + (Pa.rotulo || "iniciando") + ")");
var Ya = Ra && Ra.querySelector ? Ra.querySelector("[data-conc-prog]") : null, Za = Ra && Ra.querySelector ? Ra.querySelector("[data-conc-prog-txt]") : null;
if (Ya) Ya.style.width = Xa + "%"; if (Za) Za.textContent = Xa + "% — " + (Pa.rotulo || "iniciando") + " (" + Math.round((Date.now() - Sa) / 1000) + " s)";
}
ha = Pa;
Ra = q(La, '<p>Calculando a estrutura (pórtico, vigas, lajes e pilares). A tela continua livre: o cálculo roda em pedaços.</p>' +
'<div style="height:12px;border-radius:6px;background:rgba(127,127,127,.25);overflow:hidden;margin:8px 0"><div data-conc-prog style="height:100%;width:0;background:#2e9e4f;transition:width .15s"></div></div>' +
'<p data-conc-prog-txt style="margin:0 0 8px;font-size:12px">0%</p><button type="button" class="btn sm" data-conc-cancelar>Cancelar o cálculo</button>');
if (Ra) Ra.addEventListener("click", function (Va) {
var Wa = Va.target; if (!Wa || !Wa.hasAttribute) return;
if (Wa.hasAttribute("data-conc-cancelar") || Wa.hasAttribute("data-conc-fechar") || Wa === Ra) { if (ha === Pa && !Pa.feito) { Qa = true; ha = null; e("Cálculo cancelado. Nada foi pintado nem alterado no modelo."); } }
});
function Ua() {
if (Qa) return;
var Va = Date.now() + 40;
do { Pa.passo(); } while (!Pa.feito && Date.now() < Va);
if (Qa) return;
if (!Pa.feito) { Ta(); setTimeout(Ua, 0); return; }
ha = null;
la(Pa.resultado, La);
}
setTimeout(Ua, 0);
return null;
}
function ja(La) {
var Ma = a.ConcArm3D, Na = a.ConcCalcular, Oa = m();
if (!Ma || !Oa || !La.motor) return null;
if (La.assinaturaModelo && Na && Na.assinaturaDe && Na.assinaturaDe(Oa) !== La.assinaturaModelo) return { mudou: true };
var Pa = null;
try { Pa = Ma.doCalculo(Oa, La); } catch (Qa) { return { erro: String((Qa && Qa.message) || Qa) }; }
if (!Pa || !Pa.ok) return null;
if (Pa.ops.length && !p({ op: "lote", id: "conc-arm-a2-" + String(La.assinaturaModelo || "").slice(-12), origem: "conc-armadura", pedido: "Armadura dimensionada no Calcular", ops: Pa.ops })) Pa.naoGravou = true;
return Pa;
}
function ka(La) {
if (!La) return "";
if (La.mudou) return "O modelo mudou durante o cálculo: a armadura não foi gravada. Calcule de novo.";
if (La.erro) return "A armadura não pôde ser montada no 3D: " + La.erro;
if (La.naoGravou) return "A armadura não foi gravada no modelo.";
var Ma = La.resumo, Na = Ma.pecas ? "Armadura no 3D em " + Ma.pecas + " peça(s): " + Ma.barras + " barras e estribos, " + String(Ma.kg).replace(".", ",") + " kg (Estrutura › Ver no 3D › Armadura)." : "Nenhuma peça recebeu armadura.";
if (Ma.barrasSemLugar) Na += " " + Ma.barrasSemLugar + " barra(s) do detalhamento ficaram fora do 3D: conferir na prancha.";
if (Ma.esperaFora) Na += " " + Ma.esperaFora + " barra(s) de espera caem fora da seção do pilar de cima e param no topo: conferir a emenda.";
if (Ma.grandes) Na += " " + Ma.grandes + " peça(s) com ferro demais para guardar no modelo ficaram sem desenho.";
return Na;
}
function la(La, Ma) {
var Na = a.BIM, Oa = a.ConcCalcular;
if (!La.ok) { q(Ma, s() + "<p>" + c(La.motivo) + "</p>" + r("Avisos", La.avisos)); e(La.motivo); return La; }
aa = La;
try { a.localStorage.setItem(U(), "1"); } catch ($a) { }
if (a.Gestao && a.Gestao._bimFitaAdiar) a.Gestao._bimFitaAdiar();
var Pa = ka(ja(La));
var Qa = Na && Na.pintarUids ? Na.pintarUids(La.pintura, "conc-calcular") : 0, Ra = La.resumo, Sa = fa(La), Ta = a.ProblemaCard;
function Ua($a, ab) { return '<span style="display:inline-block;width:11px;height:11px;border-radius:3px;background:' + $a + ';margin-right:4px;vertical-align:-1px"></span>' + ab; }
var Va = b(La.pecas).filter(function ($a) { return $a.estado === "sem-calculo"; });
var Wa = s() + "<p><b>" + Ra.total + "</b> peça(s) calculadas pelo C1–C4 (C" + La.fck + ", CAA " + La.caa + "): " + Ua(Oa.COR.ok, "<b>" + Ra.ok + "</b> atendem") + " · " + Ua(Oa.COR.falha, "<b>" + Ra.falha + "</b> reprovadas") + " · " +
Ua(Oa.COR["fora-norma"], "<b>" + Ra.foraNorma + "</b> fora da norma (pilar 12–14 cm)") + (Ra.semCalculo ? " · " + Ra.semCalculo + " sem cálculo" : "") + ". " + (Qa ? "As cores já estão no 3D." : "") +
' <button type="button" class="btn ghost sm" data-conc-limpar>Tirar as cores</button> <button type="button" class="btn ghost sm" data-conc-ocultar>' + (_() ? "Mostrar" : "Ocultar") + " arquitetura</button></p>" +
X(La.topoRever) + (Sa.length ? "" : "<p><b>Nenhuma peça reprovada.</b></p>") + (Pa ? "<p data-conc-ferro>" + c(Pa) + "</p>" : "");
var Xa = Sa.filter(function ($a) { return $a.gravidade === "erro"; }), Ya = Sa.filter(function ($a) { return $a.gravidade !== "erro"; });
function Za($a, ab, bb) { if (!$a.length) return ""; var cb = { titulo: ab, gravidade: bb, prefixoIndice: bb === "aviso" ? "a" : "e", acoes: function (db) { return db && b(db.ops).length ? (db.texto || true) : false; } }; return Ta ? Ta.lista($a, cb) : r(ab, $a.map(function (db) { return db.titulo + " — " + db.texto; })); }
Wa += Za(Xa, "Reprovadas (" + Xa.length + ") — a seção sugerida se aplica com 1 clique", "erro") + Za(Ya, "Fora da NBR 6118:2023 (" + Ya.length + ")", "aviso") +
(Va.length ? r("Sem cálculo (ficam sem cor)", Va.map(function ($a) { return $a.tipo + " " + $a.marca + " — " + $a.motivo; })) : "") +
(La.memorialPilar12 ? "<details><summary>Texto do memorial (pilar de 12 a 14 cm)</summary><p style=\"font-size:12px\">" + c(typeof La.memorialPilar12 === "string" ? La.memorialPilar12 : JSON.stringify(La.memorialPilar12)) + "</p></details>" : "") +
r("Avisos", La.avisos) + r("Pendências", La.pendencias);
var _a = q(Ma, Wa);
if (_a) {
_a.addEventListener("click", function ($a) { var ab = $a.target; if (!ab || !ab.hasAttribute) return; if (ab.hasAttribute("data-conc-limpar")) na(); if (ab.hasAttribute("data-conc-ocultar")) { $(); ab.textContent = (_() ? "Mostrar" : "Ocultar") + " arquitetura"; } });
if (Ta) Ta.ligar(_a, {
corrigir: function ($a, ab) { var bb = String(ab).charAt(0) === "a" ? Ya : Xa, cb = bb[+String(ab).slice(1)], db = cb && b(La.pecas).filter(function (fb) { return fb.id === cb.pecas[0]; })[0], eb = cb && b(cb.solucoes).filter(function (fb) { return fb.id === $a; })[0]; if (ga(eb, db)) ia(); },
mostrar: function ($a) { Ta.mostrarNo3D($a); }
});
}
e("Calcular: " + Ra.ok + " atendem · " + Ra.falha + " reprovadas · " + Ra.foraNorma + " fora da norma (cálculo de apoio — o engenheiro confere e assina).");
return La;
}
function ma() {
var La = "Memorial de cálculo estrutural";
if (j(La)) return null;
var Ma = a.ConcMemorial, Na = Ma && aa && Ma.pacoteDe ? Ma.pacoteDe(aa) : null;
if (!Ma) { e("O gerador do memorial não carregou."); return null; }
if (!Na) { e("Rode o Calcular antes: o memorial usa o último cálculo."); q(La, '<p>O memorial de cálculo usa o resultado do <b>Calcular</b>. Rode o Calcular estrutura e abra o memorial em seguida.</p>'); return null; }
var Oa = a.ConcCalcular, Pa = Oa && Oa.assinaturaDe ? Oa.assinaturaDe(m()) : null;
if (Na.assinaturaModelo && Pa && Na.assinaturaModelo !== Pa) { e("O modelo mudou depois do Calcular: recalcule antes do memorial."); q(La, '<p><b>O modelo mudou depois do último Calcular.</b> O memorial seria de um cálculo antigo e por isso não foi gerado. Rode o <b>Calcular estrutura</b> de novo e abra o memorial em seguida.</p>'); return null; }
var Qa = b(Na.an.modelo && Na.an.modelo.niveis).length || 1;
var Ra = q(La, s() + '<p>O memorial junta as ações, a análise, as vigas, lajes e pilares calculados, o detalhamento e a tabela de aço, as pendências com a fonte e a ressalva do exemplar da norma. A taxa de aço sai marcada PARCIAL.</p>' +
'<p><label>Uso da edificação <select data-conc-mem-uso><option value="unifamiliar">residencial unifamiliar</option><option value="multifamiliar">residencial multifamiliar</option><option value="comercial">comercial</option><option value="outro">outro</option></select></label> ' +
'<label>Pavimentos habitáveis <input type="number" min="1" max="60" value="' + Qa + '" data-conc-mem-npav style="width:64px"></label></p>' +
'<p style="font-size:12px">A classe de consequência (Em1:2026, 5.3 e Tabela 5.1) sai deste uso e deste número de pavimentos; na dúvida vale CC3.</p>' +
'<p><button type="button" class="btn primary sm" data-conc-mem-html>Abrir o memorial (imprimir / salvar em PDF)</button> <button type="button" class="btn ghost sm" data-conc-mem-xlsx>Baixar a tabela de aço (.xlsx)</button></p>');
function Sa() { var Ua = Ra && Ra.querySelector; Na.projeto.uso = Ua ? Ra.querySelector("[data-conc-mem-uso]").value : "outro"; Na.projeto.nPavimentos = Ua ? +Ra.querySelector("[data-conc-mem-npav]").value : Qa; return Na; }
function Ta(Ua, Va, Wa) { try { var Xa = new Blob([Va], { type: Wa }), Ya = URL.createObjectURL(Xa), Za = document.createElement("a"); Za.href = Ya; Za.download = Ua; Za.click(); setTimeout(function () { URL.revokeObjectURL(Ya); }, 4000); } catch (_a) { e("Não consegui baixar o arquivo: " + (_a && _a.message)); } }
if (Ra) Ra.addEventListener("click", function (Ua) {
var Va = Ua.target; if (!Va || !Va.hasAttribute) return;
if (Va.hasAttribute("data-conc-mem-html")) {
var Wa = Ma.gerar(Sa(), { assinaturaAtual: Pa, obra: { nome: "" }, documento: { revisao: "R00", data: new Date().toISOString().slice(0, 10) } });
if (!Wa.ok) { e("Memorial: " + (Wa.motivo || "não saiu")); return; }
var Xa = null; try { Xa = a.open("", "_blank"); } catch (Za) { Xa = null; }
if (Xa && Xa.document) { Xa.document.open(); Xa.document.write(Wa.html + "<script>setTimeout(function(){try{window.print()}catch(e){}},700)<\/script>"); Xa.document.close(); }
else Ta(Wa.nomeArquivo, Wa.html, "text/html");
e((Wa.bloqueado ? "NÃO LIBERADO — " : "") + "Memorial de cálculo: " + Wa.secoes.length + " seções, " + Wa.tabelas + " tabelas, " + Wa.classeConsequencia.cc + " — taxa de aço PARCIAL.");
}
if (Va.hasAttribute("data-conc-mem-xlsx")) {
var Ya = a.ExcelOrc || a.Excel; if (!Ya || !Ya.ensureExcelJS) { e("Excel indisponível."); return; }
Ya.ensureExcelJS(function () {
try { var Za = Ma.xlsx(a.ExcelJS, Sa(), {}); if (!Za) { e("Sem detalhamento para a planilha."); return; }
Za.xlsx.writeBuffer().then(function (_a) { Ta(Za.nomeArquivo || "tabela-aco-concreto.xlsx", _a, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"); e("Tabela de aço (.xlsx) gerada — taxa PARCIAL."); }); } catch (_a) { e("Planilha: " + (_a && _a.message)); }
});
}
});
return Ra;
}
function na() { var La = a.BIM; if (La && La.pintarUids) La.pintarUids({}, "conc-calcular"); e("Cores do cálculo retiradas."); return true; }
function oa(La, Ma, Na) {
if (j(Na)) return null;
var Oa = m(), Pa = f(); if (!Oa || !Pa) { e("O editor 3D não está aberto."); return null; }
var Qa = { avaliarFam: n(), categoriaFam: o(), niveis: l(), ops: k(), forcar: La === "refazer", tipoLaje: La === "macica" || La === "trelicada" ? La : "auto" };
if (Ma) Object.keys(Ma).forEach(function (Ya) { if (Ya !== "assimMesmo") Qa[Ya] = Ma[Ya]; });
var Ra = Pa.gerar(Oa, Qa);
if (Ra.bloqueado) { F(Na, Ra, Ma); return Ra; }
if (!Ra.ok) { q(Na, s() + "<p>" + c(Ra.motivo) + "</p>" + r("Avisos", Ra.avisos)); e(Ra.motivo); return Ra; }
var Sa = p(Ra.lote), Ta = Ra.resumo, Ua = null;
if (Sa) { try { Ua = P({ forcar: true }); } catch (Ya) { Ua = { ok: false, motivo: String((Ya && Ya.message) || Ya) }; } }
var Va = Ma && Ma.assimMesmo ? b(Ra.auditoria && Ra.auditoria.bloqueios).map(function (Ya) { return (B[Ya.id] || Ya.id) + " — " + Ya.texto; }) : [];
var Wa = s() + "<p><b>" + Ra.pecas.length + "</b> peça(s): " + Ta.pilar.n + " pilar(es), " + Ta.viga.n + " viga(s), " + Ta.laje.n + " laje(s) em " + Ra.pavimentos.length + " pavimento(s)" +
(Sa ? " — aplicado num lote (Ctrl+Z desfaz tudo)." : " — <b>não aplicado</b>.") + (Ua && Ua.ok ? " Vista de Estrutura: " + Ua.folhas.length + " folha(s) (Estrutura › Vista de estrutura)." : (Ua && Ua.motivo ? " Vista de Estrutura não saiu: " + c(Ua.motivo) : "")) + ' <button type="button" class="btn ghost sm" data-conc-ver>Mostrar no 3D</button></p>' +
(Ra.manuais.mantidos.length ? "<p>Mexido à mão e mantido como está: " + c(Ra.manuais.mantidos.join(", ")) + ' (para refazer tudo: Pré-lançar › "Refazer tudo").</p>' : "") +
"<p>Estimativa (já no orçamento do modelo, marcada): concreto " + d(Ta.m3, 3) + " m³ · fôrma " + d(Ta.forma) + " m² · aço " + d(Ta.aco, 0) + " kg (taxa " + Ta.taxa + " kg/m³)" + (Ta.trelicadaM2 ? " · laje treliçada " + d(Ta.trelicadaM2) + " m²" : "") + ".</p>" +
"<h4 style=\"margin:10px 0 4px\">Pilares</h4>" + t(["Marca", "Pavimento", "Seção (cm)", "Onde", "Ai (m²)", "Regra"], Ra.pilares.map(function (Ya) { return [Ya.marca, Ya.pav, Ya.secao, Ya.tipoNo + (Ya.transicao ? " · TRANSIÇÃO" : "") + (Ya.conflito ? " · encosta em " + Ya.conflito : ""), d(Ya.Ai), Ya.regra]; })) +
"<h4 style=\"margin:10px 0 4px\">Vigas</h4>" + t(["Peça", "Pavimento", "Seção (cm)", "Vão (m)", "Regra"], Ra.vigas.filter(function (Ya) { return !Ya.pulada; }).map(function (Ya) { return [Ya.id, Ya.pav, Ya.secao, d(Ya.vao), Ya.regra]; })) +
"<h4 style=\"margin:10px 0 4px\">Lajes</h4>" + t(["Marca", "Ambiente", "Tipo", "h (cm)", "lx × ly (m)", "Regra"], Ra.lajes.filter(function (Ya) { return !Ya.pulada; }).map(function (Ya) { return [Ya.marca, Ya.amb, Ya.tipo === "macica" ? "maciça" : "treliçada", String(Ya.h), d(Ya.lx) + " × " + d(Ya.ly), Ya.regra]; })) +
r("Conferir (auditor de precisão)", Va) + r("Avisos", Ra.avisos) + r("Premissas e fontes", Ra.premissas) + r("Pendências", Ra.pendencias) +
'<p style="margin-top:8px"><button type="button" class="btn primary sm" data-conc-auditar>Auditar a estrutura</button> <button type="button" class="btn ghost sm" data-conc-ifc>IFC para o cálculo</button> <button type="button" class="btn primary sm" data-conc-calcular>Calcular</button> <button type="button" class="btn ghost sm" data-conc-ocultar>Ocultar arquitetura</button></p>';
var Xa = q(Na, Wa);
if (Xa) Xa.addEventListener("click", function (Ya) {
var Za = Ya.target; if (!Za || !Za.hasAttribute) return;
if (Za.hasAttribute("data-conc-ver")) u(Ra.pecas.map(function (_a) { return _a.id; }));
if (Za.hasAttribute("data-conc-auditar")) qa();
if (Za.hasAttribute("data-conc-ifc")) sa();
if (Za.hasAttribute("data-conc-calcular")) ia();
if (Za.hasAttribute("data-conc-ocultar")) $();
});
e(Na + ": " + Ta.pilar.n + " pilar(es), " + Ta.viga.n + " viga(s), " + Ta.laje.n + " laje(s) — PRÉ-DIMENSIONAMENTO, A CALCULAR.");
return Ra;
}
function pa() {
var La = "Opções da estrutura";
var Ma = z();
var Na = q(La, s() + '<label style="display:block;margin:6px 0"><input type="checkbox" data-conc-p12' + (Ma ? " checked" : "") + '> <b>Permitir pilar 12–14 cm (fora da NBR 6118:2023)</b></label>' +
'<p style="font-size:12px">Desligada por padrão; a sugestão automática começa em 14 cm. Ligada, a peça aparece em laranja e o memorial leva a seção própria: ' +
"“A ABNT NBR 6118 em vigor NÃO cobre essas peças… o uso desta seção é decisão do responsável técnico, que o assume com a assinatura do memorial e da ART”. " +
"Regra do cálculo: lado ≥ 12 cm, Ac ≥ 360 cm², γn = 1,95 − 0,05·b (a fórmula da Tabela 13.1, estendida). Status do dado: decisão do produto.</p>");
if (Na) Na.addEventListener("change", function (Oa) {
var Pa = Oa.target; if (!Pa || !Pa.hasAttribute || !Pa.hasAttribute("data-conc-p12")) return;
var Qa = A(Pa.checked); Pa.checked = Qa; e("Pilar de 12 a 14 cm: " + (Qa ? "LIGADO (fora da NBR 6118:2023, decisão do RT)." : "desligado."));
});
return Ma;
}
function qa() {
var La = "Auditar estrutura (concreto)";
if (j(La)) return null;
var Ma = m(), Na = g(), Oa = a.ProblemaCard; if (!Ma || !Na) { e("O editor 3D não está aberto."); return null; }
var Pa = Na.auditar({ estado: Ma, avaliarFam: n(), categoriaFam: o() }), Qa = Pa.problemas;
var Ra = Qa.filter(function (Xa) { return Xa.gravidade === "erro"; }), Sa = Qa.filter(function (Xa) { return Xa.gravidade !== "erro"; });
var Ta = { acoes: function (Xa) { return Xa && b(Xa.ops).length ? (Xa.texto || true) : false; } };
function Ua(Xa, Ya, Za) {
if (!Xa.length) return "";
var _a = {}; Object.keys(Ta).forEach(function ($a) { _a[$a] = Ta[$a]; }); _a.titulo = Ya; _a.gravidade = Za; _a.prefixoIndice = Za === "aviso" ? "a" : "e";
_a.depois = function ($a) { return '<p style="font-size:11px;margin:2px 0 0">' + c($a.tipo) + " · " + c($a.nivelRotulo) + "</p>"; };
return Oa ? Oa.lista(Xa, _a) : r(Ya, Xa.map(function ($a) { return $a.titulo + " — " + $a.texto; }));
}
var Va = s() + "<p>" + Pa.resumo.pilares + " pilar(es), " + Pa.resumo.vigas + " viga(s), " + Pa.resumo.lajes + " laje(s) conferidos (pré-lançados e lançados à mão).</p>" +
(Ra.length ? "" : "<p><b>Nenhum erro</b> de concepção nas regras conferidas.</p>") + Ua(Ra, "Erros (" + Ra.length + ")", "erro") + Ua(Sa, "Avisos e escalar (" + Sa.length + ")", "aviso");
var Wa = q(La, Va);
if (Wa && Oa) Oa.ligar(Wa, {
corrigir: function (Xa, Ya) {
var Za = String(Ya).charAt(0) === "a" ? Sa : Ra, _a = Za[+String(Ya).slice(1)], $a = _a && b(_a.solucoes).filter(function (ab) { return ab.id === Xa; })[0];
if (!$a || !b($a.ops).length) return;
if (p({ op: "lote", id: "conc-corr-" + Date.now().toString(36), origem: "conc-auditor", pedido: ("Corrigir: " + $a.texto).slice(0, 300), ops: $a.ops })) { e("Corrigido: " + $a.texto + " (Ctrl+Z desfaz)."); try { P({ forcar: true }); } catch (ab) { } qa(); }
},
mostrar: function (Xa) { Oa.mostrarNo3D(Xa); }
});
e("Auditar estrutura: " + Ra.length + " erro(s), " + Sa.length + " aviso(s).");
return Pa;
}
function ra() {
var La = "Quantitativo preliminar da estrutura";
if (j(La)) return null;
var Ma = m(), Na = f(); if (!Ma || !Na) { e("O editor 3D não está aberto."); return null; }
var Oa = Na.quantitativo(Ma), Pa = Oa.total;
var Qa = s() + (Oa.itens.length ? "" : "<p>Nenhuma peça pré-lançada: rode o Pré-lançar estrutura.</p>") +
t(["Peça", "Marca", "Pavimento", "Seção", "Concreto (m³)", "Fôrma (m²)", "Aço (kg, taxa)", "Treliçada (m²)", "Composições"], Oa.itens.map(function (Ra) {
return [Ra.id, Ra.marca, Ra.pav, Ra.secao, Ra.concretoM3 == null ? "na composição" : d(Ra.concretoM3, 3), Ra.formaM2 == null ? "—" : d(Ra.formaM2), Ra.acoKg == null ? "—" : String(Ra.acoKg), Ra.trelicadaM2 == null ? "—" : d(Ra.trelicadaM2), Ra.servicos.join(", ")];
})) +
"<p><b>Total (estimativa):</b> concreto " + d(Pa.m3, 3) + " m³ · fôrma " + d(Pa.forma) + " m² · aço " + d(Pa.aco, 0) + " kg" + (Pa.trelicadaM2 ? " · treliçada " + d(Pa.trelicadaM2) + " m²" : "") + ".</p>" +
r("Avisos", Oa.avisos);
q(La, Qa);
return Oa;
}
function sa() {
var La = "IFC para o cálculo externo";
if (j(La)) return null;
var Ma = m(), Na = f(), Oa = a.BIM; if (!Ma || !Na) { e("O editor 3D não está aberto."); return null; }
var Pa = b(Ma.caixas).filter(Na.ehPreLanc).map(function (Qa) { return String(Qa.id); });
if (!Oa || !Oa.ifcSaida) { q(La, s() + "<p>O exportador IFC não está montado.</p>"); return null; }
return Oa.ifcSaida({}).then(function (Qa) {
if (!Qa || !Qa.ok) { q(La, s() + "<p>O IFC não saiu: " + c((Qa && Qa.erro) || "erro") + "</p>"); return Qa; }
var Ra = Na.ifcConferir(Qa.texto, Pa);
q(La, s() + "<p>Peças pré-lançadas no IFC: <b>" + Ra.colunas + "</b> IfcColumn, <b>" + Ra.vigas + "</b> IfcBeam, <b>" + Ra.lajes + "</b> IfcSlab, com a seção (IfcRectangleProfileDef) e o rótulo nos comentários." +
(Ra.faltando.length ? ' <b style="color:#8a1c1c">Faltaram: ' + c(Ra.faltando.join(", ")) + "</b>" : "") +
(b(Ra.semRotulo).length ? ' <b style="color:#8a1c1c">Sem o rótulo A CALCULAR no tipo: ' + c(Ra.semRotulo.join(", ")) + "</b>" : "") + "</p>" +
"<p>O arquivo é o IFC4 do projeto inteiro (arquitetura + estrutura): abra no programa de cálculo, lance as cargas e dimensione. O pré-lançamento só dá a posição e a seção de partida.</p>" +
'<p><button type="button" class="btn primary sm" data-conc-baixar>Baixar o IFC</button></p>');
var Sa = document.getElementById("conc-modal");
if (Sa) Sa.addEventListener("click", function (Ta) {
if (!Ta.target || !Ta.target.hasAttribute || !Ta.target.hasAttribute("data-conc-baixar")) return;
try { if (a.Gestao && a.Gestao._ifcSaidaExportar) a.Gestao._ifcSaidaExportar("IFC4"); } catch (Ua) { e("Não consegui baixar o IFC."); }
});
return { ok: true, conferencia: Ra };
});
}
function ta() {
var La = a.ConcDados; if (!La) return null;
var Ma = { "norma-lida": "N", "literatura-primaria": "L", "literatura-secundaria": "S", "decisao-produto": "P", "sem-fonte": "X" }, Na = { N: "#1e5a7a", L: "#1e7a3c", S: "#a35a00", P: "#2d6a9c", X: "#8a1c1c" };
function Oa(Ra) { var Sa = Ma[Ra] || "X"; return '<span title="' + c(La.statusLegenda[Ra] || Ra) + '" style="display:inline-block;min-width:18px;text-align:center;border-radius:4px;padding:0 4px;color:#fff;background:' + Na[Sa] + ';font-weight:700">' + Sa + "</span>"; }
var Pa = Object.keys(La.criterios).map(function (Ra) {
var Sa = La.criterios[Ra], Ta = typeof Sa.valor === "object" ? JSON.stringify(Sa.valor) : String(Sa.valor);
return "<tr><td>" + Oa(Sa.status) + "</td><td>" + c(Ra) + "</td><td>" + c(Ta) + '</td><td style="font-size:12px">' + c((Sa.fonte && La.fontes[Sa.fonte] ? La.fontes[Sa.fonte] : "sem fonte") + (Sa.item ? " — " + Sa.item : "")) + "</td></tr>";
}).join("");
var Qa = La.normas || {};
q("Critérios do pré-lançamento (concreto)", s() +
'<p style="font-size:12px">' + Object.keys(Ma).map(function (Ra) { return Oa(Ra) + " " + c(La.statusLegenda[Ra] || Ra); }).join(" &nbsp; ") + "</p>" +
r("Normas", Object.keys(Qa).map(function (Ra) { var Sa = Qa[Ra]; return Sa.titulo + ": " + (Sa.vigente ? "vigente " + Sa.vigente + "; " : "") + (Sa.lida ? "lida " + Sa.lida + "; " : "") + (Sa.conferencia || Sa.uso || ""); })) +
'<table class="tbl" style="width:100%;border-collapse:collapse"><thead><tr><th></th><th>Critério</th><th>Valor</th><th>Fonte</th></tr></thead><tbody>' + Pa + "</tbody></table>" +
r("Pendências", b(La.pendencias).map(function (Ra) { return Ra.id + " — " + Ra.texto; })));
return La;
}
var ua = { calc: null, pac: null }, va = null;
function wa() {
var La = a.ConcMemorial;
if (!La || !aa) return null;
if (ua.calc !== aa) {
ua.calc = aa; ua.pac = La.pacoteDe(aa);
var Ma = b(ua.pac && ua.pac.ferros && ua.pac.ferros.ignorados);
if (Ma.length) e("Ferros escolhidos NÃO aplicados (voltou o automático): " + Ma.map(function (Na) { return Na.rotulo + " — " + Na.motivo; }).join("; ") + ".");
}
return ua.pac;
}
function xa() { ua = { calc: null, pac: null }; ba = null; }
function ya(La) { var Ma = a.ConcCalcular, Na = Ma && Ma.assinaturaDe ? Ma.assinaturaDe(m()) : null; return !!(La && La.assinaturaModelo && Na && La.assinaturaModelo !== Na); }
function za() {
var La = L(), Ma = La.empresa || {}, Na = La.obra || {}, Oa = { empresa: Ma.nome ? Ma : "", responsavel: N(Ma.responsavel), registro: N(Ma.crea), tituloProfissional: N(Ma.titulo), obra: N(Na.nome), proprietario: N(Na.clienteNome), contratante: N(Na.clienteNome), local: N(Na.local || Na.endereco), logo: La.logo || null, revisao: "R00" };
try { var Pa = f(), Qa = m(), Ra = Pa && Qa ? Pa.dadosDoModelo(Qa, { avaliarFam: n(), categoriaFam: o(), niveis: l() }) : null; if (Ra && Ra.ok) { Oa.eixos = Ra.eixos; Oa.niveis = Ra.niveis; } } catch (Sa) { }
return Oa;
}
function Aa(La, Ma, Na) { try { var Oa = new Blob([Ma], { type: Na }), Pa = URL.createObjectURL(Oa), Qa = document.createElement("a"); Qa.href = Pa; Qa.download = La; Qa.click(); setTimeout(function () { URL.revokeObjectURL(Pa); }, 4000); } catch (Ra) { e("Não consegui baixar o arquivo."); } }
function Ba(La) {
var Ma = a.ArqPranchasUI, Na = typeof fetch === "function" ? fetch.bind(a) : null;
if (!Ma || !Ma.prepararDwg || !Na) { e("O DWG só sai no app instalado; o DXF abre no AutoCAD (Salvar como DWG)."); return; }
e("Gerando o DWG (conversor local)…");
Ma.prepararDwg({}).then(function (Oa) {
if (!Oa || !Oa.ok) { e((Oa && Oa.erro) || "O conversor DWG não ficou pronto. O DXF abre no AutoCAD."); return null; }
return Na("/__dwg/gerar", { method: "POST", headers: { "Content-Type": "application/dxf" }, body: La.dxfDwg || La.dxf }).then(function (Pa) { return Pa.ok ? Pa.arrayBuffer() : null; });
}).then(function (Oa) {
if (!Oa) return;
var Pa = a.ArqCad, Qa = Pa && Pa.zipDwg ? Pa.zipDwg(La, new Uint8Array(Oa)) : null;
if (Qa) { Aa("estrutura-concreto-DWG" + (La.bloqueado ? "-NAO-LIBERADO" : "") + ".zip", Qa, "application/zip"); e("DWG pronto (ZIP com o DWG, o RA_Estrutural.ctb e o LEIA-ME)."); } else e("O ZIP do DWG não montou.");
}, function () { e("Falha ao converter em DWG; o DXF abre no AutoCAD."); });
}
function Ca() {
var La = "Pranchas de estrutura (C8)";
if (j(La)) return null;
var Ma = a.ConcPranchas, Na = wa();
if (!Ma) { e("O gerador das pranchas não carregou."); return null; }
var Oa = b(Na && Na.ferros && Na.ferros.ignorados);
if (Oa.length) e("Atenção: ferros escolhidos não aplicados em " + Oa.length + " peça(s).");
if (!Na) { e("Rode o Calcular antes: as pranchas saem do último cálculo."); q(La, "<p>As pranchas da estrutura saem do resultado do <b>Calcular</b>. Rode o Calcular estrutura e gere as pranchas em seguida.</p>"); return null; }
if (ya(Na)) { e("O modelo mudou depois do Calcular: recalcule antes das pranchas."); q(La, "<p><b>O modelo mudou depois do último Calcular.</b> As pranchas seriam de um cálculo antigo e por isso não foram geradas. Rode o <b>Calcular</b> de novo.</p>"); return null; }
e("Gerando as pranchas da estrutura…");
var Pa = Ma.gerar(Na, za());
if (!Pa || !Pa.ok) { q(La, s() + "<p>" + c(b(Pa && Pa.avisos).join(" ") || "Não saiu.") + "</p>"); return Pa; }
va = Pa;
var Qa = Pa.bloqueado, Ra = Pa.folhas.map(function (Ua) { return '<figure style="margin:0;width:230px"><img alt="' + c(Ua.titulo) + '" style="width:230px;border:1px solid #999;background:#fff" src="' + J(Ua.svg) + '"><figcaption style="font-size:11px">' + c(Ua.numero + " — " + Ua.titulo) + "</figcaption></figure>"; }).join("");
var Sa = (Qa ? '<p style="margin:0 0 8px;padding:7px 10px;border-radius:6px;background:rgba(163,53,43,.12);border-left:4px solid #a3352b;font-size:13px"><b>NÃO LIBERADO — ' + Pa.reprovadas.length + " peça(s) reprovada(s)/incompleta(s) no cálculo.</b> Todas as pranchas saem com a faixa, o nome da peça em vermelho e o carimbo sem o responsável técnico.</p>" : "") +
"<p><b>" + Pa.folhas.length + "</b> pranchas (" + Pa.formato + "): fôrma por nível, armação de vigas, de lajes (positiva e negativa) e de pilares, cada uma com a tabela de aço. Aço total (sem perda): <b>" + Math.round(Pa.resumo.totalKg) + " kg</b>; com " + Math.round(Pa.resumo.perda * 100) + " % de perda: " + Math.round(Pa.resumo.totalKgComPerda) + " kg. Padrão RA v2.0 (TQS), carimbo RA.</p>" +
'<p><button type="button" class="btn primary sm" data-conc-pr-pdf>PDF das pranchas</button> <button type="button" class="btn sm" data-conc-pr-dxf>CAD (DXF + CTB)</button> <button type="button" class="btn sm" data-conc-pr-dwg>CAD (DWG)</button> <button type="button" class="btn ghost sm" data-conc-pr-xlsx>Tabela de aço (.xlsx)</button></p>' +
'<div style="display:flex;flex-wrap:wrap;gap:10px">' + Ra + "</div>" + r("Avisos", Pa.avisos);
var Ta = q(La, Sa);
if (Ta) Ta.addEventListener("click", function (Ua) {
var Va = Ua.target; if (!Va || !Va.hasAttribute) return;
if (Va.hasAttribute("data-conc-pr-pdf")) { var Wa = Ma.pdf(Pa); if (Wa) { Aa(Pa.nomeBase + ".pdf", Wa, "application/pdf"); e("PDF das pranchas da estrutura (" + Pa.folhas.length + " páginas)."); } }
if (Va.hasAttribute("data-conc-pr-dxf")) { var Xa = Ma.paraCad(Pa, { dxfNome: Pa.nomeBase + ".dxf", dwgNome: Pa.nomeBase + ".dwg" }), Ya = Xa ? Ma.zip(Xa) : null; if (Ya) { Aa(Pa.nomeBase + "-CAD.zip", Ya, "application/zip"); e("CAD pronto: DXF com um layout por prancha, viewports 1:50/1:25 e o RA_Estrutural.ctb."); } else e("O arquivo CAD não montou."); }
if (Va.hasAttribute("data-conc-pr-dwg")) { var Za = Ma.paraCad(Pa, { dxfNome: Pa.nomeBase + ".dxf", dwgNome: Pa.nomeBase + ".dwg" }); if (Za) Ba(Za); else e("O arquivo CAD não montou."); }
if (Va.hasAttribute("data-conc-pr-xlsx")) {
var _a = a.ExcelOrc || a.Excel; if (!_a || !_a.ensureExcelJS) { e("Excel indisponível."); return; }
_a.ensureExcelJS(function () { try { var $a = Ma.xlsx(a.ExcelJS, Pa); $a.xlsx.writeBuffer().then(function (ab) { Aa($a.nomeArquivo, ab, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"); e("Tabela de aço por prancha (.xlsx) gerada."); }); } catch (ab) { e("Planilha: " + (ab && ab.message ? ab.message : ab)); } });
}
});
e((Qa ? "NÃO LIBERADO — " : "") + "Pranchas da estrutura: " + Pa.folhas.length + " folhas · aço " + Math.round(Pa.resumo.totalKg) + " kg (sem perda).");
return Pa;
}
function Da(La) {
var Ma = a.ConcPranchas, Na = Ma ? wa() : null; if (!Ma || !Na || ya(Na)) return null;
var Oa = String(La == null ? "" : La).replace(/^edit:/, ""); if (!Oa) return null;
if (!b(Ma.pecasDisponiveis(Na)).some(function (Qa) { return Qa.id === Oa; })) return null;
var Pa = Ma.pecaSvg(Na, Oa, za()); return Pa && Pa.ok ? Pa : null;
}
var Ea = { chave: null, timer: null };
function Fa() { var La = typeof document !== "undefined" ? document.getElementById("conc-peca-painel") : null; if (La && La.parentNode) La.parentNode.removeChild(La); }
function Ga(La) {
if (typeof document === "undefined") return null;
var Ma = a.ConcPranchas, Na = wa(); if (!Ma || !Na) return null;
var Oa = document.getElementById("conc-peca-painel");
if (!Oa) {
Oa = document.createElement("div"); Oa.id = "conc-peca-painel";
Oa.setAttribute("style", "position:fixed;right:14px;bottom:14px;z-index:99990;width:min(640px,92vw);max-height:80vh;overflow:auto;background:var(--surface,#fff);color:var(--text,#16202a);border:1px solid rgba(0,0,0,.25);border-radius:10px;padding:10px 12px;box-shadow:0 8px 28px rgba(0,0,0,.3);font-size:13px");
Oa.addEventListener("click", function (Ra) { var Sa = Ra.target; if (!Sa || !Sa.hasAttribute) return; if (Sa.hasAttribute("data-conc-peca-fechar")) Fa(); if (Sa.hasAttribute("data-conc-peca-pranchas")) Ca(); });
document.body.appendChild(Oa);
}
if (ya(Na)) { Oa.innerHTML = '<div style="display:flex;justify-content:space-between"><strong>Armação da peça</strong><button type="button" class="btn sm" data-conc-peca-fechar>Fechar</button></div><p>O modelo mudou depois do último Calcular: recalcule para ver a armação desta peça.</p>'; return Oa; }
var Pa = Ma.pecaSvg(Na, La, za());
if (!Pa.ok) { Fa(); return null; }
var Qa = Pa.svg.replace(/ width="[\d.]+mm" height="[\d.]+mm"/, ' style="width:100%;height:auto;display:block;background:#fff"');
Oa.setAttribute("data-conc-peca", Pa.titulo);
Oa.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px"><strong>' + c(Pa.titulo) + (Pa.naoLiberado ? ' <span style="color:#a3352b">— NÃO LIBERADA</span>' : "") + '</strong><span><button type="button" class="btn ghost sm" data-conc-peca-pranchas>Pranchas de estrutura</button> <button type="button" class="btn sm" data-conc-peca-fechar>Fechar</button></span></div>' + Qa +
'<p style="margin:6px 0 0;font-size:12px">Aço da peça (sem perda): <b>' + Math.round(Pa.pesoKg * 10) / 10 + " kg</b> · " + Pa.posicoes.length + " posição(ões). Cálculo de apoio — o engenheiro responsável confere e assina (ART).</p>";
return Oa;
}
function Ha() {
var La = a.BIM, Ma = La && La.selecao ? La.selecao() : null, Na = Ma && Ma.uids ? Ma.uids : [], Oa = Na.length === 1 ? String(Na[0]) : "";
if (Oa === Ea.chave) return false;
Ea.chave = Oa; if (!Oa || !aa) return false;
var Pa = Oa.replace(/^edit:/, ""), Qa = a.ConcPranchas, Ra = wa(); if (!Qa || !Ra) return false;
var Sa = b(Qa.pecasDisponiveis(Ra)).some(function (Ta) { return Ta.id === Pa; }); if (!Sa) return false;
return !!Ga(Pa);
}
function Ia() {
if (Ea.timer || typeof setInterval !== "function" || typeof document === "undefined") return false;
Ea.timer = setInterval(function () { try { Ha(); } catch (La) { } }, 600);
return true;
}
function Ja(La) {
var Ma = a.BimRibbon; if (!Ma || !La) return false;
Ma.acrescentar("estrutura", "Estrutura", "Projeto executivo", [
{ id: "conc-pranchas", rotulo: "Pranchas de\nestrutura", icone: "estrutura", grande: true, dica: "Depois do Calcular: o jogo completo do projeto executivo da superestrutura saído do cálculo — fôrma por nível, armação de vigas (elevação 1:50, cortes 1:25, estribos por trecho), de lajes (positiva e negativa) e de pilares (lances, seção, grampos), cada prancha com a tabela de aço e o resumo, no Padrão RA v2.0 (TQS) e carimbo RA. Entrega PDF, CAD (DXF e DWG, RA_Estrutural.ctb) e a tabela de aço em .xlsx. Peça reprovada: tudo sai NÃO LIBERADO, sem assinatura. Clicar numa viga, pilar ou laje no 3D (depois do Calcular) mostra a armação dela." }]);
La["conc-pranchas"] = function () { Ca(); return true; };
Ia();
return true;
}
var Ka = {
registrar: function (La) {
var Ma = a.BimRibbon;
if (!Ma || !La || !a.ConcLanc) return false;
Ma.acrescentar("estrutura", "Estrutura", "Pré-lançamento", [
{ id: "conc-prelancar", rotulo: "Pré-lançar\nestrutura", icone: "estrutura", grande: true, tipo: "menu",
dica: "Sobre a arquitetura: pilares nos cantos, encontros e pontas das paredes (dentro delas, fora das portas e janelas, em prumo nos pavimentos, vão até 5,5 m), vigas sob as paredes de pilar a pilar (h = ℓ/10 ou ℓ/12) e lajes por ambiente (maciça até 5 m, treliçada acima). PRÉ-DIMENSIONAMENTO — A CALCULAR. Um Ctrl+Z desfaz; rodar de novo não duplica nem passa por cima do que você mexeu.",
itens: [{ id: "conc-pre-auto", rotulo: "Laje automática (maciça até 5 m, treliçada acima)", icone: "estrutura" }, { id: "conc-pre-macica", rotulo: "Todas as lajes maciças", icone: "estrutura" },
{ id: "conc-pre-trelicada", rotulo: "Todas as lajes treliçadas", icone: "estrutura" }, { id: "conc-pre-refazer", rotulo: "Refazer tudo (descarta o que mexi no pré-lançamento)", icone: "estrutura" }] },
{ id: "conc-sugerir", rotulo: "Sugerir\nestrutura", icone: "estrutura", grande: true,
dica: "Lê a arquitetura e sugere a estrutura inteira com precisão: grade de eixos (A, B… e 1, 2…), pilares dentro das paredes e fora dos vãos, vigas com a viga baldrame e as vigas em balanço, lajes por ambiente. Com o auditor de precisão bloqueando o que estiver fora do lugar (cada ponto com o que é e como corrigir). PRÉ-DIMENSIONAMENTO — A CALCULAR. Um Ctrl+Z desfaz." },
{ id: "conc-ocultar", rotulo: "Ocultar\narquitetura", icone: "estrutura", grande: true, dica: "Esconde a arquitetura (paredes, coberturas, forros, portas, janelas, escadas, mobiliário) para ver só a estrutura; clique de novo para mostrar. É só a vista: não muda o modelo, o orçamento nem a quantidade." },
{ id: "conc-calcular", rotulo: "Calcular\nestrutura", icone: "calculadora", grande: true, dica: "Roda o cálculo de apoio C1–C4 (pórtico, vigas, lajes e pilares) sobre o que está lançado e pinta cada peça: verde (atende), vermelho (reprovada, com a seção sugerida em 1 clique) e laranja (pilar de 12 a 14 cm, fora da NBR 6118:2023). Pode levar alguns segundos." },
{ id: "conc-memorial", rotulo: "Memorial de\ncálculo", icone: "calculadora", grande: true, dica: "Depois do Calcular: o memorial de cálculo estrutural (ações, análise, vigas, lajes, pilares, detalhamento, tabela de aço com a taxa marcada PARCIAL, pendências com a fonte, classe de consequência e ATP da Em1:2026) para imprimir/salvar em PDF, e a tabela de aço em .xlsx. Cálculo de apoio — o engenheiro responsável confere e assina (ART)." },
{ id: "conc-vista", rotulo: "Vista de\nestrutura", icone: "estrutura", grande: true,
dica: "Abre a Vista de Estrutura (criada e atualizada sozinha quando se lança ou se altera a estrutura): uma planta de fôrma por nível com a estrutura em cor sobre a arquitetura em meio-tom, grade de eixos com bolhas e cotas parciais e acumuladas, nome e seção de cada peça, cortes automáticos pelos eixos principais e as tabelas de locação dos pilares, níveis e vigas." },
{ id: "conc-opc", rotulo: "Opções da\nestrutura", icone: "regua", grande: true, dica: "Opções do projeto: permitir o pilar de 12 a 14 cm (fora da NBR 6118:2023; decisão do responsável técnico, entra no memorial). Desligada por padrão." },
{ id: "conc-auditar", rotulo: "Auditar\nestrutura", icone: "calculadora", grande: true, dica: "Confere qualquer estrutura de concreto do modelo: pilar no vão de porta/janela, viga cortando janela, vão de viga e de laje acima do limite, balanço, pilar desalinhado ou sem continuidade, viga sem apoio, seções mínimas da NBR 6118 — cada item com Corrigir e Mostrar no 3D." },
{ id: "conc-quant", rotulo: "Quantitativo\npreliminar", icone: "regua", grande: true, dica: "Concreto (m³), fôrma (m²) e aço por taxa de fonte declarada das peças pré-lançadas — ESTIMATIVA marcada, já no orçamento do modelo (sem cobrar em dobro o que foi orçado à mão)." },
{ id: "conc-ifc", rotulo: "IFC para\no cálculo", icone: "estrutura", grande: true, dica: "Exporta o IFC4 com os pilares, vigas e lajes pré-lançados como IfcColumn, IfcBeam e IfcSlab com a seção — para o programa de cálculo." },
{ id: "conc-criterios", rotulo: "Critérios do\npré-lançamento", icone: "regua", grande: true, dica: "Os números usados, com a fonte e o status: norma lida (edição), literatura ou regra do produto." }
]);
La["conc-prelancar"] = function () { return true; };
La["conc-sugerir"] = function () { G(); return true; };
La["conc-opc"] = function () { pa(); return true; };
La["conc-ocultar"] = function () { $(); return true; };
La["conc-calcular"] = function () { ia(); return true; };
La["conc-memorial"] = function () { ma(); return true; };
La["conc-vista"] = function () { var Na = P({ forcar: true, abrir: true }); if (!Na || !Na.ok) { q("Vista de Estrutura", s() + "<p>" + c((Na && Na.motivo) || "Não saiu.") + "</p>"); } return true; };
Y();
Ja(La);
if (a.ConcVisual && a.ConcVisual.registrar) a.ConcVisual.registrar(La);
La["conc-pre-auto"] = function () { v("auto"); return true; };
La["conc-pre-macica"] = function () { v("macica"); return true; };
La["conc-pre-trelicada"] = function () { v("trelicada"); return true; };
La["conc-pre-refazer"] = function () { v("refazer"); return true; };
La["conc-auditar"] = function () { qa(); return true; };
La["conc-quant"] = function () { ra(); return true; };
La["conc-ifc"] = function () { sa(); return true; };
La["conc-criterios"] = function () { ta(); return true; };
return true;
},
ocultarArquitetura: $, arquiteturaOculta: _, calcular: ia, memorial: ma, limparCores: na, problemasDoCalculo: fa, aplicarSugestao: ga, ultimoCalculo: function () { return aa; }, avisarTopoAntigo: W, temFerroAntigo: V, htmlTopo: X, acoDaPeca: da, ferrosMudaram: xa, modeloMudou: ya,
sugerir: G, opcoes: pa, vistaEstrutura: P, refazerImagens: O, vigiarVista: S, registroDaVista: K, permitirPilar12: z, definirPilar12: A, problemasDosBloqueios: D, aoCorrigirBloqueio: E,
prelancar: v, auditar: qa, quantitativo: ra, ifc: sa, criterios: ta, liberada: i,
detalheArmacaoSvg: Da,
pranchas: Ca, painelPeca: Ga, vigiarSelecaoC8: Ha, fecharPainelPeca: Fa
};
a.ConcUI = Ka;
if (typeof module !== "undefined" && module.exports) module.exports = Ka;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
