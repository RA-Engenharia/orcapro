/*RA:a7cd6dc1a9fd14bf9599ee380d5fe231:72d7626ca7792223f6cdab55d008dcbd*/
(function (a) {
"use strict";
function b() { return a.BimContorno || null; }
function c() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (n) { return false; } }
function d(n) { return Array.isArray(n) ? n : []; }
function e(n) { return typeof n === "number" && isFinite(n); }
function f(n) { var o = Number(n); return isFinite(o) ? o.toFixed(2).replace(".", ",") : "—"; }
function g(n) { return n == null ? n : JSON.parse(JSON.stringify(n)); }
var h = { laje: 1, forro: 1, telhado: 1 };
var i = { alinhar: { laje: "externa", forro: "interna", telhado: "externa" } };
var j = { externa: "Face externa", eixo: "Eixo da parede", interna: "Face interna" };
function k(n, o) {
var p = j[i.alinhar[n]] || "";
if (o === "paredes") return (n === "laje" ? "Laje" : (n === "forro" ? "Forro" : "Telhado")) + " por paredes: clique nas paredes (Tab pega a cadeia que encosta nela) e confirme com Enter. O contorno sai da " + p.toLowerCase() + ". Esc limpa a escolha.";
if (o === "edificacao") return (n === "laje" ? "Laje" : (n === "forro" ? "Forro" : "Telhado")) + " pelo contorno da edificação: UM clique em qualquer lugar do nível — sai o contorno das paredes que delimitam ambiente (" + p.toLowerCase() + "; mureta e divisa ficam de fora)." + (n === "forro" || (n === "laje" && i.alinhar.laje === "interna") ? " Pela face interna sai uma peça por ambiente." : "");
return "";
}
var l = null;
var m = {
ativo: c,
modoNovo: function (n) { try { var o = l ? l(n) : ""; return o === "paredes" || o === "edificacao"; } catch (p) { return false; } },
cfg: function () { return g(i); },
dicaModo: k,
ALINHAR_OPC: [{ id: "externa", rotulo: "Face externa" }, { id: "eixo", rotulo: "Eixo da parede" }, { id: "interna", rotulo: "Face interna" }],
OPC_MODO: [{ id: "paredes", rotulo: "Escolher paredes (contorno pelas faces)" }, { id: "edificacao", rotulo: "Contorno da edificação (1 clique)" }],
paramsAlinhar: function (n, o) {
if (!h[n] || (o !== "paredes" && o !== "edificacao")) return [];
return [{ id: "b2f:ct:alinhar", rotulo: "Alinhar em", tipo: "lista", valor: i.alinhar[n], opcoes: m.ALINHAR_OPC }];
},
mudar: function (n, o, p) {
if (o !== "ct:alinhar" || !h[n]) return false;
if (p === "externa" || p === "eixo" || p === "interna") i.alinhar[n] = p;
return true;
},
resolver: function (n, o, p, q) {
var r = b(); q = q || {};
if (!r) return { ok: false, motivo: "O motor do contorno (js/bimcontorno.js) não carregou.", corrigir: "Recarregue o aplicativo." };
var s = q.alinhar || i.alinhar[o] || "externa", t = (o === "forro" || o === "piso") && q.porAmbiente !== false;
var u = n && n.caixas || [];
if (p && p.modo === "paredes") return r.contornoDeParedes(u, p.ids, { alinhar: s, porAmbiente: t });
return r.contornoDaEdificacao(u, { alinhar: s, cota: q.cota, nivelId: q.nivelId, porAmbiente: t });
},
registrar: function (n, o, p) {
var q = p && p.previa != null ? !!p.previa : c();
var r = a.BimRibbon;
if (!q || !r || !b() || !n) return false;
r.acrescentar("arquitetura", "Arquitetura", "Modelador", [
{ id: "editar-contorno", rotulo: "Editar\ncontorno", icone: "editar", grande: true, requer: "selecao",
dica: "Com a laje, o piso, o forro ou o telhado selecionado: arraste um vértice, arraste uma aresta (ela anda paralela), clique numa aresta para inserir um vértice e Delete no vértice para tirá-lo. Enter conclui (um Ctrl+Z desfaz tudo); Esc cancela. Contorno que se cruza ou aresta menor que 1 cm não grava." },
{ id: "ajustar-paredes", rotulo: "Ajustar às\nparedes", icone: "telhado", grande: true, requer: "selecao",
dica: "Com o telhado, o forro (por contorno) ou a laje/piso selecionado: liga cada aresta à face da parede paralela mais perto (até 1,5 m) e leva a peça até ela. Depois disso a peça SEGUE as paredes: esticou ou moveu a parede, ela vai junto e as medidas (área, perímetro, quantitativo, sanca) saem do contorno novo. É o botão para a peça de antes, que ficou para trás quando a sala cresceu. Um Ctrl+Z desfaz." },
{ id: "ajustar-tudo-paredes", rotulo: "Ajustar TUDO\nàs paredes", icone: "telhado", grande: true,
dica: "Projeto antigo: liga TODOS os telhados, forros por contorno e lajes/pisos por contorno do nível ativo às paredes de uma vez (a aresta sem parede paralela perto fica como está e o balão lista quais). Um Ctrl+Z desfaz tudo." }
]);
n["editar-contorno"] = function () {
var s = a.BIM;
if (!s || !s.contornoEditar) return false;
return s.contornoEditar();
};
n["ajustar-tudo-paredes"] = function () {
var s = a.BIM;
if (!s || !s.contornoAjustarTudo) return false;
return s.contornoAjustarTudo();
};
n["ajustar-paredes"] = function () {
var s = a.BIM;
if (!s || !s.contornoAjustarParedes) return false;
return s.contornoAjustarParedes();
};
return true;
},
montar3d: function (n) {
var o = b(); if (!o || !c()) return null;
l = n.modoDe;
var p = n.edit, q = null;
var r = null;
var s = null;
var t = false;
function u(Da) { var Ea = a.BimTelhado; return Ea && Ea.contornoComInclinacoes ? Ea.contornoComInclinacoes(Da) : g(Da.contorno); }
function v(Da, Ea, Fa) {
var Ga = d(Da.caixas).filter(function (Ja) { return String(Ja.id) === Ea && Ja.tipo === "laje" && d(Ja.contorno).length >= 3; })[0];
if (Ga) return { tipo: "laje", p: Ga, pts: g(Ga.contorno), alinhar: o.alinharDaLaje ? o.alinharDaLaje(Ga) : "externa", y: (+Ga.cy || 0) + (+Ga.altura || 0) / 2, rot: "Laje" };
var Ha = d(Da.forros).filter(function (Ja) { return String(Ja.id) === Ea && Ja.ok && d(Ja.contorno).length >= 3 && (!Fa || Ja.modo === "contorno"); })[0];
if (Ha) return { tipo: "forro", p: Ha, pts: g(Ha.contorno), alinhar: "interna", y: +Ha.cota || 0, rot: "Forro" };
var Ia = d(Da.telhados).filter(function (Ja) { return String(Ja.id) === Ea && Ja.modo !== "extrusao" && d(Ja.contorno).length >= 3; })[0];
if (Ia) return { tipo: "telhado", p: Ia, pts: u(Ia), alinhar: "externa", y: +Ia.cotaApoio || 0, rot: "Telhado" };
return null;
}
function w(Da, Ea, Fa) {
var Ga = Fa.map(function (Ha) { var Ia = { x: Ha.x, z: Ha.z }; if (Ha.pr != null && Ha.pr !== "") { Ia.pr = Ha.pr; if (Ha.pf) Ia.pf = Ha.pf; if (Ha.po != null && e(Number(Ha.po))) Ia.po = Number(Ha.po); } return Ia; });
if (Da === "laje") return { op: "ajustar", id: Ea, campos: { contorno: Ga } };
if (Da === "forro") return { op: "forro", id: Ea, contorno: Ga };
return { op: "telhado", id: Ea, contorno: Fa };
}
function x() { return !!s && JSON.stringify(s.cur) !== JSON.stringify(s.orig); }
function y(Da) { return d(Da).filter(function (Ea) { return Ea && Ea.pr != null && Ea.pr !== ""; }).length; }
function z(Da) { return !!(p && p.on && h[Da] && p.sub === Da); }
function A(Da) { try { return n.modoDe(Da); } catch (Ea) { return ""; } }
function B(Da) { var Ea = A(Da); return Ea === "paredes" || Ea === "edificacao"; }
function C() { return n.nivel ? n.nivel() : null; }
function D(Da, Ea) {
var Fa = a.BimForro, Ga = Fa.retangulo(Da), Ha = 1e9, Ia;
for (Ia = 0; Ia < 4; Ia++) {
var Ja = Ga[Ia], Ka = Ga[(Ia + 1) % 4], La = Math.sqrt(Math.pow(Ka[0] - Ja[0], 2) + Math.pow(Ka[1] - Ja[1], 2)) || 1;
Ha = Math.min(Ha, ((Ka[0] - Ja[0]) * (Ea.z - Ja[1]) - (Ka[1] - Ja[1]) * (Ea.x - Ja[0])) / La);
}
return Ha;
}
function E(Da, Ea) {
var Fa = p.estado || {}, Ga = d(Fa.caixas).filter(function (Pa) { return Pa.tipo === "parede" && Pa.comprimento > 0.01; }), Ha = a.BimForro;
if (!Ha || !Ha.retangulo) return null;
var Ia = n.alvos ? n.alvos() : [], Ja, Ka;
for (Ja = 0; Ja < Ia.length; Ja++) for (Ka = 0; Ka < Ga.length; Ka++) if (String(Ga[Ka].id) === String(Ia[Ja])) return Ga[Ka].id;
var La = null, Ma = -1e9;
function Na(Pa, Qa) { if (!Qa) return; var Ra = D(Pa, Qa); if (Ra >= -0.12 && Ra > Ma) { Ma = Ra; La = Pa.id; } }
var Oa = Ea && isFinite(Ea.clientX) && isFinite(Ea.clientY) && n.planoEm;
Ga.forEach(function (Pa) {
if (Oa) Na(Pa, n.planoEm(Ea.clientX, Ea.clientY, +Pa.cy || 0));
else if (Da) Na(Pa, Da);
});
return La;
}
function F(Da, Ea, Fa) {
if (!Ea || !Ea.ok) { n.hint((Ea && Ea.motivo ? Ea.motivo + " " : "Contorno inválido. ") + (Ea && Ea.corrigir ? Ea.corrigir : "")); return true; }
Fa = Fa || {};
if (Ea.alinhar) Fa.vincular = Ea.alinhar;
var Ga = n.criar(Da, Ea.contornos.map(function (Ha) { return Ha.pts; }), Fa);
if (Ga > 0 && Ea.contornos.length > 1) n.hint(Ga + " peças criadas, uma por ambiente (" + Ea.contornos.map(function (Ha) { return f(Ha.area) + " m²"; }).join(", ") + "). Ctrl+Z desfaz cada uma.");
return true;
}
function G() { var Da = C(); return { cota: n.base ? n.base() : null, nivelId: Da && Da.id != null ? Da.id : null }; }
function H(Da, Ea) {
var Fa = n.aguasTelhado ? n.aguasTelhado() : 4;
if (Da === "telhado" && Fa === 1 && Ea && Ea.ok && Ea.contornos.length === 1) {
r = { r: Ea };
n.hint("Telhado de UMA água (" + f(Ea.contornos[0].area) + " m²): clique perto da aresta do BEIRAL (a mais baixa — dali o telhado sobe). Enter = a aresta mais comprida. Esc cancela.");
return true;
}
return F(Da, Ea, {});
}
function I() { return q ? q.ids.slice() : []; }
var J = null;
function K() { return a.BimTelhadoAuto || null; }
function L(Da) { return String(Da == null ? "" : Da).replace(/[&<>"]/g, function (Ea) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[Ea]; }); }
function M() {
var Da = a.BimP3UI, Ea = Da && Da.cfg ? Da.cfg("telhado") : null;
return Ea && e(Number(Ea.beiral)) ? (Da.beiralEf ? Da.beiralEf(Ea) : Number(Ea.beiral)) : (K() ? K().BEIRAL_PADRAO : 0.5);
}
function N() {
var Da = p && p.estado, Ea = {}, Fa = [];
d(Da && Da.ambientes).forEach(function (Ia) { if (Ia && Ia.id != null) Ea[String(Ia.id)] = 1; });
(n.selecao ? n.selecao() : []).forEach(function (Ia) { var Ja = String(Ia).replace(/^edit:/, ""); if (Ea[Ja] && Fa.indexOf(Ja) < 0) Fa.push(Ja); });
try { var Ga = a.BimAmbienteUI, Ha = Ga && Ga.selecionado ? Ga.selecionado() : null; if (Ha != null && Ea[String(Ha)] && Fa.indexOf(String(Ha)) < 0) Fa.push(String(Ha)); } catch (Ia) { }
return Fa;
}
function O(Da, Ea) { var Fa = a.BimCoberturaUI; return Fa && Fa.janela ? Fa.janela(Da, Ea) : null; }
function P(Da) { try { var Ea = Da && Da.querySelector ? Da.querySelector("[data-cob-fechar]") : null; if (Ea && Ea.click) Ea.click(); } catch (Fa) { } }
function Q(Da, Ea) {
var Fa = G(); Fa.ids = J.ids; Fa.aguas = Da; Fa.paredeId = Ea; Fa.beiral = J.beiral;
return K().planejar(p.estado, J.modo, Fa);
}
function R(Da, Ea, Fa) {
var Ga = K().setaSvg ? K().setaSvg(Fa) : "";
var Ha = O("Confirmar o caimento", '<p style="margin:0 0 8px">A parede clicada é <b>interna</b>: a água vai cair para a parede externa mais perto dela, no sentido da seta.</p>' + Ga +
'<div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="btn" data-tauto-conf="sim">Confirmar e lançar</button><button type="button" class="btn sm" data-tauto-conf="nao">Escolher outra parede</button></div>');
n.hint("Parede interna: confira a seta do caimento e confirme (ou escolha outra parede).");
if (!Ha || !Ha.addEventListener) return;
Ha.addEventListener("click", function (Ia) {
var Ja = Ia.target && Ia.target.getAttribute ? Ia.target.getAttribute("data-tauto-conf") : null; if (!Ja) return;
P(Ha);
if (Ja === "sim") S(Da, Ea, true); else n.hint("Clique outra parede (a externa para onde a água deve cair).");
});
}
function S(Da, Ea, Fa) {
var Ga = J, Ha = Q(Da, Ea);
if (Ha.ok && Ha.interna && !Fa) { R(Da, Ea, Ha); return true; }
J = null;
if (!Ha.ok) { n.hint((Ha.motivo || "Não deu para montar o telhado.") + " " + (Ha.corrigir || "")); return true; }
var Ia = n.lancarTelhado ? n.lancarTelhado(Ha.contorno, { beiral: Ga.beiral, vincular: "externa" }) : { ok: false, motivo: "Sem o lançamento do telhado." };
if (!Ia || !Ia.ok) { n.hint((Ia && Ia.motivo) || "Não deu para lançar o telhado."); return true; }
n.hint(Ha.resumo + (Ha.aviso ? " " + Ha.aviso : "") + " " + Ia.resumo);
T(Ia.id);
return true;
}
function T(Da) {
var Ea = O("Telhado " + Da + " lançado", '<p style="margin:0 0 6px">Calcular a madeira agora?</p><p style="margin:0 0 10px;font-size:12px;opacity:.85">O cálculo é um passo de desfazer <b>separado</b>: Ctrl+Z desfaz primeiro o cálculo (o telhado fica) e só no segundo Ctrl+Z o telhado sai.</p><div style="display:flex;gap:8px"><button type="button" class="btn" data-tauto-calc="sim">Sim, calcular</button><button type="button" class="btn sm" data-tauto-calc="nao">Agora não</button></div>');
if (!Ea || !Ea.addEventListener) return;
Ea.addEventListener("click", function (Fa) {
var Ga = Fa.target && Fa.target.getAttribute ? Fa.target.getAttribute("data-tauto-calc") : null; if (!Ga) return;
P(Ea);
if (Ga !== "sim") return;
var Ha = a.MadCoberturaUI, Ia = a.BIM;
var Ja = false;
try { var Ka = Ia && Ia.selecionar ? Ia.selecionar(["edit:" + Da], "trocar") : null; Ja = Array.isArray(Ka) ? Ka.indexOf("edit:" + Da) >= 0 : !!Ka; } catch (La) { Ja = false; }
if (!Ja) { n.hint("Não consegui selecionar o telhado " + Da + ": o cálculo foi CANCELADO para não calcular os outros telhados do modelo. Selecione o telhado e use Madeira calculada › Calcular."); return; }
n.hint("Calculando a madeira do telhado " + Da + ". Lembrete: o cálculo é um passo de desfazer separado do lançamento do telhado.");
if (Ha && Ha.calcularModelo) Ha.calcularModelo({ origem: "telhado-automatico" }); else n.hint("O cálculo da madeira não carregou.");
});
}
function U() {
var Da = J.contorno, Ea = J;
var Fa = '<p style="margin:0 0 6px">Contorno ' + L(Da.forma) + ' pela face externa das paredes: ' + f(Da.area) + ' m², perímetro ' + f(Da.perimetro) + ' m.</p>' +
'<label style="display:block;margin:0 0 8px">Beiral (m) <input type="number" step="0.05" min="0" max="2" value="' + String(Ea.beiral).replace(",", ".") + '" data-tauto-beiral style="width:80px"></label>' +
'<p style="margin:0 0 6px"><b>Quantas águas?</b></p><div style="display:flex;gap:8px;flex-wrap:wrap">' +
'<button type="button" class="btn" data-tauto-aguas="1">1 água</button><button type="button" class="btn" data-tauto-aguas="2">2 águas</button><button type="button" class="btn" data-tauto-aguas="4">4 águas (várias)</button></div>';
var Ga = O(Ea.modo === "ambientes" ? "Telhado nos ambientes" : "Telhado automático", Fa);
if (!Ga || !Ga.addEventListener) { n.hint("Não abri a janela de águas: use o telhado de 4 águas pelo modo \"Contorno da edificação\"."); J = null; return; }
Ga.addEventListener("click", function (Ha) {
var Ia = Ha.target && Ha.target.getAttribute ? Ha.target.getAttribute("data-tauto-aguas") : null; if (!Ia) return;
var Ja = Ga.querySelector ? Ga.querySelector("[data-tauto-beiral]") : null, Ka = Ja ? Number(String(Ja.value).replace(",", ".")) : NaN;
if (e(Ka) && Ka >= 0 && Ka <= 2) Ea.beiral = Ka;
P(Ga);
if (!J) return;
Ea.aguas = Number(Ia);
if (Ea.aguas === 4) { S(4); return; }
Ea.etapa = Ea.aguas === 1 ? "parede" : "oitao";
n.hint(V.dica("telhado"));
});
}
var V = {
dica: function (Da) {
if (!z(Da)) return "";
if (J && J.etapa === "parede") return "Telhado de 1 água: clique na PAREDE para onde a água vai cair (o caimento sai perpendicular a ela, apontando para ela). Esc cancela.";
if (J && J.etapa === "oitao") return "Telhado de 2 águas: a cumeeira segue o lado maior. Clique numa parede para indicar o OITÃO (a cumeeira vai dele para o lado oposto) ou Enter para aceitar o lado maior. Esc cancela.";
if (r) return "Clique perto da aresta do BEIRAL (a mais baixa); Enter = a mais comprida.";
var Ea = A(Da);
return k(Da, Ea);
},
cancelar: function () { q = null; r = null; J = null; },
aoSub: function () { q = null; r = null; J = null; },
clique: function (Da, Ea, Fa, Ga) {
if (s) return true;
if (!z(Da)) return false;
if (J && Da === "telhado" && J.etapa) {
var Ha = E(Ga, Ea);
if (Ha == null) { n.hint("Clique em cima de uma parede. " + V.dica("telhado")); return true; }
return S(J.aguas, Ha);
}
if (r && Da === "telhado") {
if (!Ga) return true;
var Ia = o.arestaMaisPerto(r.r.contornos[0].pts, { x: Ga.x, z: Ga.z });
var Ja = r.r; r = null;
return F(Da, Ja, { arestaSobe: Ia });
}
var Ka = A(Da);
if (Ka === "edificacao") {
var La = V.resolver(Da, { modo: "edificacao" });
return La.ok ? H(Da, La) : F(Da, La);
}
if (Ka === "paredes") {
var Ma = E(Ga, Ea);
if (Ma == null) { n.hint("Clique em cima de uma parede" + (q && q.ids.length ? " (" + q.ids.length + " escolhida(s); Enter conclui)." : ".")); return true; }
if (!q || q.sub !== Da) q = { sub: Da, ids: [] };
var Na = q.ids.indexOf(String(Ma));
if (Na >= 0) q.ids.splice(Na, 1); else q.ids.push(String(Ma));
q.ultima = String(Ma);
n.hint(q.ids.length + " parede(s) escolhida(s)" + (q.ids.length ? " — Tab pega a cadeia, Enter conclui, clique de novo numa parede para tirá-la." : "."));
if (n.destacar) n.destacar(q.ids);
return true;
}
return false;
},
resolver: function (Da, Ea) { return m.resolver(p.estado, Da, Ea, G()); },
concluirParedes: function () {
if (!q || !q.ids.length) { n.hint("Escolha as paredes primeiro."); return false; }
var Da = q.sub, Ea = V.resolver(Da, { modo: "paredes", ids: q.ids });
q = null; if (n.destacar) n.destacar([]);
return Ea.ok ? H(Da, Ea) : F(Da, Ea);
},
cadeia: function () {
if (!q || !q.ultima) return false;
var Da = o.cadeiaDeParedes(d(p.estado && p.estado.caixas), q.ultima);
Da.forEach(function (Ea) { if (q.ids.indexOf(String(Ea)) < 0) q.ids.push(String(Ea)); });
n.hint(q.ids.length + " parede(s) escolhida(s) (a cadeia inteira). Enter conclui.");
if (n.destacar) n.destacar(q.ids);
return true;
},
concluirBeiral: function () {
if (!r) return false;
var Da = r.r; r = null;
return F("telhado", Da, {});
},
telhadoAuto: function (Da) {
var Ea = K();
if (!Ea) { n.hint("O motor do telhado automático (js/bimtelhadoauto.js) não carregou. Recarregue o aplicativo."); return false; }
if (!p || !p.on || p.sub !== "telhado") { n.hint("Ligue o Editor (Modelador) e a ferramenta Telhado para lançar o telhado automático."); return false; }
if (s) return true;
Da = Da === "ambientes" ? "ambientes" : "edificacao";
var Fa = Da === "ambientes" ? N() : [], Ga;
if (Da === "ambientes" && !Fa.length) { n.hint("Selecione um ou mais ambientes (clique neles) e use \"Telhado nos ambientes\"."); return false; }
Ga = Da === "ambientes" ? Ea.contornoAmbientes(p.estado, Fa, G()) : Ea.contornoEdificacao(p.estado, G());
if (!Ga.ok) { n.hint((Ga.motivo || "Contorno inválido.") + " " + (Ga.corrigir || "")); return false; }
q = null; r = null;
J = { modo: Da, ids: Fa, beiral: M(), contorno: Ga, etapa: null, aguas: null };
U();
return true;
},
concluirOitao: function () { if (!J || J.etapa !== "oitao") return false; return S(2, null); },
pendentes: function () { return { paredes: I(), beiral: !!r, sessao: !!s, auto: J ? { modo: J.modo, etapa: J.etapa, aguas: J.aguas } : null }; },
editar: function (Da, Ea) {
if (s) return true;
if (!p || !p.on || !p.estado) { if (!Ea) n.hint("Ligue o Editor (Modelador) e selecione a laje, o forro ou o telhado."); return false; }
var Fa = Da || (n.selecao ? n.selecao() : []), Ga = p.estado, Ha = null;
Fa.forEach(function (Ja) {
if (Ha) return;
var Ka = v(Ga, String(Ja).replace(/^edit:/, ""), !!Ea);
if (Ka) Ha = { tipo: Ka.tipo, id: Ka.p.id, pts: Ka.pts, y: Ka.y, rot: Ka.rot };
});
if (!Ha) { if (!Ea) n.hint("Selecione uma laje por contorno, um forro ou um telhado por perímetro (clique nele) e use \"Editar contorno\"."); return false; }
if (Ha.pts.some(function (Ja) { return Ja && Ja.m; })) { if (!Ea) n.hint("Este contorno tem aresta em arco: a edição de vértices é só para contorno reto."); return false; }
s = { alvo: Ha, orig: g(Ha.pts), cur: g(Ha.pts), selV: -1, drag: null, erro: null, auto: !!Ea, cota: null };
ba();
var Ia = y(Ha.pts);
if (Ea) {
n.hint(Ha.rot + ": arraste os vértices e as arestas. " + (Ia ? "A aresta que você arrastar se solta da parede. " : "Use \"Ajustar às paredes\" para " + (Ha.tipo === "laje" ? "ela seguir" : "ele seguir") + " as paredes. ") + "Enter conclui, Esc cancela.");
return true;
}
n.hint(Ha.rot + ": arraste os vértices (quadrados) e as arestas (círculos, com seta); clique numa aresta para inserir um vértice; Delete tira o vértice escolhido. Enter conclui, Esc cancela." +
(Ia ? " " + Ia + " de " + Ha.pts.length + " arestas seguem as paredes: a aresta que você arrastar se solta da parede (as outras continuam seguindo)." : " Esta peça não segue as paredes: use \"Ajustar às paredes\" para ligá-la."));
return true;
},
aoSelecionar: function (Da) {
Da = d(Da);
if (t) return false;
if (na) {
if (Da.length === 1 && Da[0] === "edit:" + na.id) return true;
va();
}
if (s) {
if (!s.auto) return false;
if (Da.length === 1 && Da[0] === "edit:" + s.alvo.id) return true;
if (x() && !s.erro && o.validar(s.cur).ok) ma(); else ca();
}
if (!p || !p.on || p.sub || !p.estado || Da.length !== 1 || !/^edit:/.test(Da[0])) return false;
var Ea = Da[0].replace(/^edit:/, "");
if (W(Ea)) return false;
return v(p.estado, Ea, true) ? V.editar(Da, true) : ua(Ea);
},
ajustarParedes: function () {
if (!p || !p.on || !p.estado) { n.hint("Ligue o Editor (Modelador) e selecione um telhado, um forro por contorno ou uma laje."); return false; }
if (s) {
if (x()) { n.hint("Conclua (Enter) ou cancele (Esc) a edição do contorno antes de ajustar às paredes."); return false; }
ca();
}
var Da = p.estado, Ea = n.selecao ? n.selecao() : [], Fa = null;
Ea.forEach(function (Na) { if (!Fa) Fa = v(Da, String(Na).replace(/^edit:/, ""), true); });
if (!Fa) {
var Ga = (typeof window !== "undefined" ? window.BimIma : null), Ha = null;
Ea.forEach(function (Na) { if (!Ha && Ga && Ga.ajustarPeca) { var Oa = String(Na).replace(/^edit:/, ""); var Pa = d(Da.caixas).filter(function (Qa) { return Qa && String(Qa.id) === Oa; })[0]; if (Pa && Ga.tipoDe(Pa)) Ha = Pa; } });
if (Ha) {
var Ia = Ga.ajustarPeca(Da, Ha.id);
if (!Ia.ok) { n.hint((Ia.motivo || "Não deu para ligar às paredes.") + " " + (Ia.corrigir || "")); return false; }
n.op(Ia.op);
n.hint("Peça " + Ha.id + ": " + Ia.resumo + " Puxou a parede, a peça se refaz. Ctrl+Z desfaz.");
return true;
}
n.hint("Selecione um telhado por perímetro, um forro por contorno, uma laje, ou uma viga, chapa ou pilar (clique nele) e use \"Ajustar às paredes\"."); return false;
}
var Ja = o.ROT_PECA ? o.ROT_PECA[Fa.tipo] : null, Ka = Fa.rot + " " + Fa.p.id;
var La = o.vincularArestas(d(Da.caixas), Fa.pts, { alinhar: Fa.alinhar, nome: Ja && Ja.nome, de: Ja && Ja.de, rot: Ja && Ja.rot });
if (!La.ok) { n.hint(Ka + ": " + (La.motivo || "não deu para ligar às paredes.") + " " + (La.corrigir || "")); return false; }
if (JSON.stringify(La.contorno) === JSON.stringify(Fa.pts)) { n.hint(Ka + ": " + La.resumo + " Já está nas paredes — nada para ajustar."); return true; }
t = true;
try { n.op(w(Fa.tipo, Fa.p.id, La.contorno)); if (n.fechou) n.fechou(); } finally { t = false; }
var Ma = Ka + ": " + La.resumo + " " + (La.mudou ? "O contorno foi levado até as faces das paredes e agora acompanha as paredes." : "O contorno já estava nas paredes e agora as acompanha.") + " Ctrl+Z desfaz.";
n.hint(Ma);
setTimeout(function () { try { V.aoSelecionar(n.selecao ? n.selecao() : []); } catch (Na) {} n.hint(Ma); }, 0);
return true;
},
ajustarTudo: function (Da) {
Da = Da || {};
if (!p || !p.on || !p.estado) { n.hint("Ligue o Editor (Modelador) para ajustar tudo às paredes."); return false; }
if (s) {
if (x()) { n.hint("Conclua (Enter) ou cancele (Esc) a edição do contorno antes de ajustar tudo às paredes."); return false; }
ca();
}
var Ea = !Da.todos && n.nivel ? n.nivel() : null;
var Fa = o.ajustarTudo(p.estado, { nivelId: Ea && Ea.id != null ? Ea.id : null, contornoTelhado: u });
if (!Fa.nPecas && !Fa.naoLigou.length) { n.hint("Nenhum telhado, forro, laje por contorno ou peça de estrutura (viga, chapa, pilar)" + (Ea ? " neste nível" : "") + " para ajustar."); return false; }
if (!Fa.ops.length) { n.hint("Ajustar tudo às paredes: " + Fa.resumo + " Nada mudou: as peças já estão nas paredes."); return true; }
t = true;
try { n.op(Fa.ops.length === 1 ? Fa.ops[0] : { op: "lote", id: "ap" + Date.now().toString(36), origem: "modificar", pedido: "Ajustar TUDO às paredes", ops: Fa.ops }); if (n.fechou) n.fechou(); } finally { t = false; }
n.hint("Ajustar tudo às paredes: " + Fa.resumo + " Ctrl+Z desfaz tudo.");
V.ultimoAjusteTudo = Fa;
return true;
},
sessaoEstado: function () { return s ? { id: s.alvo.id, tipo: s.alvo.tipo, pts: g(s.cur), erro: s.erro, selV: s.selV, auto: !!s.auto, cota: s.cota ? g(s.cota) : null, ligadas: y(s.cur), ligadasAntes: y(s.orig) } : null; },
aplicar: function (Da) { return aa(Da); },
concluir: function () { return ma(); },
cancelarSessao: function () { ca(); },
pecaDoTelhado: function (Da, Ea) {
Da = String(Da == null ? "" : Da);
if (Ea) {
if (s && s.auto && String(s.alvo.id) === Da) { if (x() && !s.erro && o.validar(s.cur).ok) ma(); else ca(); }
return true;
}
var Fa = n.selecao ? d(n.selecao()) : [];
if (!s && Fa.length === 1 && Fa[0] === "edit:" + Da) { try { V.aoSelecionar(Fa); } catch (Ga) { } }
return true;
}
};
function W(Da) {
try { var Ea = a.BimTelhadoPecaUI, Fa = Ea && Ea.estado ? Ea.estado().sub : null; return !!(Fa && String(Fa.tid) === String(Da)); } catch (Ga) { return false; }
}
m._ativo = V;
var X = null, Y = null, Z = null, _ = 0, $ = [];
function aa(Da) {
if (!s) return { ok: false };
var Ea = o.editar(s.cur, Da);
s.cur = Ea.ok ? Ea.pts : (Ea.bruto || s.cur);
s.erro = Ea.ok ? null : (Ea.motivo + " " + (Ea.corrigir || ""));
if (Da.tipo === "inserir" && Ea.ok) s.selV = Math.round(Da.i) + 1;
if (Da.tipo === "remover" && Ea.ok) s.selV = -1;
fa();
return Ea;
}
function ba() {
var Da = n.host(); if (!Da) return;
X = document.createElement("div"); X.setAttribute("data-bim", "contorno-edicao");
X.style.cssText = "position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:40";
Y = document.createElementNS("http://www.w3.org/2000/svg", "svg");
Y.setAttribute("width", "100%"); Y.setAttribute("height", "100%"); Y.style.cssText = "position:absolute;left:0;top:0;pointer-events:none";
X.appendChild(Y);
Z = document.createElement("div"); Z.setAttribute("data-bim", "contorno-painel");
Z.style.cssText = "position:absolute;left:12px;top:12px;pointer-events:auto;background:rgba(15,23,42,.92);color:#fff;padding:8px 10px;border-radius:8px;font:12px/1.35 system-ui,sans-serif;max-width:340px";
X.appendChild(Z);
Da.appendChild(X);
window.addEventListener("keydown", ka, true);
document.addEventListener("pointermove", ia, true); document.addEventListener("pointerup", ja, true);
da();
}
function ca() {
s = null;
window.removeEventListener("keydown", ka, true);
document.removeEventListener("pointermove", ia, true); document.removeEventListener("pointerup", ja, true);
if (_) { cancelAnimationFrame(_); _ = 0; }
if (X && X.parentNode) X.parentNode.removeChild(X);
X = Y = Z = null; $ = [];
}
function da() { if (!s) return; fa(); _ = requestAnimationFrame(da); }
function ea(Da, Ea) {
var Fa = n.telaDe(Da, s.alvo.y, Ea), Ga = n.host().getBoundingClientRect();
return Fa && !Fa.atras ? { x: Fa.x - Ga.left, y: Fa.y - Ga.top } : null;
}
function fa() {
if (!s || !X) return;
var Da = s.cur, Ea = Da.length, Fa = Da.map(function (ib) { return ea(ib.x, ib.z); }), Ga, Ha = "";
if (Fa.every(Boolean)) Ha += '<polygon points="' + Fa.map(function (ib) { return ib.x.toFixed(1) + "," + ib.y.toFixed(1); }).join(" ") + '" fill="' + (s.erro ? "rgba(239,68,68,.18)" : "rgba(34,197,94,.16)") + '" stroke="' + (s.erro ? "#ef4444" : "#22c55e") + '" stroke-width="2.5"/>';
if (true) {
var Ia = o.areaSinal(Da) < 0 ? -1 : 1;
for (Ga = 0; Ga < Ea; Ga++) {
var Ja = Da[Ga], Ka = Da[(Ga + 1) % Ea], La = Ka.x - Ja.x, Ma = Ka.z - Ja.z, Na = Math.sqrt(La * La + Ma * Ma) || 1;
var Oa = (Ja.x + Ka.x) / 2, Pa = (Ja.z + Ka.z) / 2, Qa = ea(Oa, Pa), Ra = ea(Oa + Ia * Ma / Na * 0.5, Pa - Ia * La / Na * 0.5);
if (!Qa || !Ra) continue;
var Sa = Ra.x - Qa.x, Ta = Ra.y - Qa.y, Ua = Math.sqrt(Sa * Sa + Ta * Ta) || 1; Sa /= Ua; Ta /= Ua;
var Va = Da[Ga].pr != null && Da[Ga].pr !== "" ? "#22c55e" : "#f59e0b", Wa = Qa.x + Sa * 11, Xa = Qa.y + Ta * 11, Ya = Qa.x + Sa * 31, Za = Qa.y + Ta * 31;
Ha += '<g stroke="' + Va + '" stroke-width="2.5" stroke-linecap="round" fill="none"><line x1="' + Wa.toFixed(1) + '" y1="' + Xa.toFixed(1) + '" x2="' + Ya.toFixed(1) + '" y2="' + Za.toFixed(1) + '"/>' +
'<polyline points="' + (Ya - Sa * 7 - Ta * 5).toFixed(1) + ',' + (Za - Ta * 7 + Sa * 5).toFixed(1) + ' ' + Ya.toFixed(1) + ',' + Za.toFixed(1) + ' ' + (Ya - Sa * 7 + Ta * 5).toFixed(1) + ',' + (Za - Ta * 7 - Sa * 5).toFixed(1) + '"/></g>';
if (s.drag && s.drag.k === "a" && s.drag.i === Ga && s.cota) {
Ha += '<text x="' + (Ya + Sa * 8 + 4).toFixed(1) + '" y="' + (Za + Ta * 8 + 4).toFixed(1) + '" fill="#fff" stroke="#0f172a" stroke-width="3" paint-order="stroke" font-size="13" font-weight="700" font-family="system-ui,sans-serif">' +
(s.cota.encaixou ? "na face da parede" : f(s.cota.dd) + " m da parede") + '</text>';
}
}
}
Y.innerHTML = Ha;
var _a = [];
for (Ga = 0; Ga < Ea; Ga++) _a.push({ k: "v", i: Ga, p: Fa[Ga] });
for (Ga = 0; Ga < Ea; Ga++) { var $a = Fa[Ga], ab = Fa[(Ga + 1) % Ea]; _a.push({ k: "a", i: Ga, p: $a && ab ? { x: ($a.x + ab.x) / 2, y: ($a.y + ab.y) / 2 } : null }); }
while ($.length > _a.length) { var bb = $.pop(); if (bb.el.parentNode) bb.el.parentNode.removeChild(bb.el); }
_a.forEach(function (ib, jb) {
var kb = $[jb];
if (!kb) { kb = $[jb] = { el: document.createElement("div") }; kb.el.addEventListener("pointerdown", function (mb) { ha(mb, kb); }); X.appendChild(kb.el); }
kb.k = ib.k; kb.i = ib.i;
var lb = ib.k === "v" && ib.i === s.selV;
kb.el.setAttribute("data-alca", ib.k + ib.i);
kb.el.style.cssText = "position:absolute;pointer-events:auto;cursor:" + (ib.k === "v" ? "move" : "pointer") + ";width:14px;height:14px;margin:-7px 0 0 -7px;box-sizing:border-box;border:2px solid #fff;background:" + (ib.k === "v" ? (lb ? "#f59e0b" : "#2563eb") : "#22c55e") + ";border-radius:" + (ib.k === "v" ? "2px" : "50%") + ";display:" + (ib.p ? "block" : "none") + ";" + (ib.p ? "left:" + ib.p.x.toFixed(1) + "px;top:" + ib.p.y.toFixed(1) + "px" : "");
});
var cb = o.validar(s.cur);
var db = "";
if (true) {
var eb = y(s.cur), fb = y(s.orig);
db = '<br><span data-ct="vinculo" style="color:' + (eb ? '#86efac' : '#fcd34d') + '">' + (eb ? eb + ' de ' + s.cur.length + ' arestas seguem as paredes' : 'Não segue as paredes (use "Ajustar às paredes")') + '</span>' +
(fb > eb ? '<br><span data-ct="solta" style="color:#fcd34d">' + (fb - eb) + ' aresta(s) solta(s) da parede</span>' : '') +
(s.drag && s.drag.k === "a" && s.cota ? '<br><span data-ct="cota">' + (s.cota.encaixou ? 'Encaixada na face da parede' : 'Distância até a parede mais próxima: ' + f(s.cota.dd) + ' m') + '</span>' : '');
}
Z.innerHTML = '<b>' + s.alvo.rot + ' — editar contorno</b><br>' + (cb.ok ? f(cb.area) + ' m² · perímetro ' + f(cb.perimetro) + ' m · ' + s.cur.length + ' vértices' : '<span style="color:#fca5a5">' + (s.erro || cb.motivo) + '</span>') + db +
'<div style="margin-top:6px;display:flex;gap:6px"><button type="button" data-ct="concluir" style="cursor:pointer">Concluir (Enter)</button><button type="button" data-ct="cancelar" style="cursor:pointer">Cancelar (Esc)</button></div>';
var gb = Z.querySelector('[data-ct="concluir"]'), hb = Z.querySelector('[data-ct="cancelar"]');
if (gb) gb.onclick = function () { ma(); }; if (hb) hb.onclick = function () { ca(); n.hint("Edição do contorno cancelada."); };
}
function ga(Da, Ea) {
var Fa = n.planoEm(Da.clientX, Da.clientY, s.alvo.y); if (!Fa) return null;
if (Ea !== false && !Da.altKey) { Fa = { x: Math.round(Fa.x * 20) / 20, z: Math.round(Fa.z * 20) / 20 }; }
return Fa;
}
function ha(Da, Ea) {
if (!s) return;
Da.preventDefault(); Da.stopPropagation();
s.drag = { k: Ea.k, i: Ea.i, base: g(s.cur), moved: false, x0: Da.clientX, y0: Da.clientY };
if (Ea.k === "v") s.selV = Ea.i;
try { Ea.el.setPointerCapture(Da.pointerId); } catch (Fa) {}
}
function ia(Da) {
var Ea = s && s.drag; if (!Ea) return;
if (!Ea.moved && Math.abs(Da.clientX - Ea.x0) + Math.abs(Da.clientY - Ea.y0) < 4) return;
Ea.moved = true;
var Fa = ga(Da); if (!Fa) return;
var Ga = o.editar(Ea.base, { tipo: Ea.k === "v" ? "mover" : "aresta", i: Ea.i, p: Fa });
s.cota = null;
if (Ea.k === "a" && p.estado) {
var Ha = Ga.ok ? Ga.pts : Ga.bruto, Ia = Ha ? o.faceDaAresta(d(p.estado.caixas), Ha, Ea.i, { alinhar: "auto", tol: 1.5 }) : null;
if (Ia) {
s.cota = { dd: Ia.dd, pr: Ia.pr, pf: Ia.pf, encaixou: false };
if (Ia.dd <= 0.05 && Ia.dd > 1e-4 && !Da.altKey) {
var Ja = o.editar(Ea.base, { tipo: "aresta", i: Ea.i, p: { x: Fa.x - Ia.s * Ia.nf[0], z: Fa.z - Ia.s * Ia.nf[1] } });
if (Ja.ok) { Ga = Ja; s.cota = { dd: 0, pr: Ia.pr, pf: Ia.pf, encaixou: true }; }
}
}
}
s.cur = Ga.ok ? Ga.pts : (Ga.bruto || Ea.base);
s.erro = Ga.ok ? null : (Ga.motivo + " " + (Ga.corrigir || ""));
fa();
}
function ja(Da) {
var Ea = s && s.drag; if (!Ea) return;
s.drag = null;
var Fa = s.cota; s.cota = null;
if (!Ea.moved && Ea.k === "a") {
var Ga = ga(Da, false);
if (Ga) aa({ tipo: "inserir", i: Ea.i, p: Ga });
} else {
fa();
if (Ea.moved && y(s.cur) < y(Ea.base)) {
n.hint("Aresta solta da parede: ela não acompanha mais a parede (as outras continuam seguindo)." + (Fa && Fa.encaixou ? " Ficou na face da parede; use \"Ajustar às paredes\" para ligá-la de novo." : "") + " Enter conclui, Esc desfaz.");
}
}
}
function ka(Da) {
if (!s) return;
if (Da.key === "Enter") { Da.preventDefault(); Da.stopPropagation(); ma(); }
else if (Da.key === "Escape") {
if (s.auto && !x()) { ca(); return; }
Da.stopPropagation(); ca(); n.hint("Edição do contorno cancelada.");
}
else if ((Da.key === "Delete" || Da.key === "Backspace") && s.selV >= 0) { Da.preventDefault(); Da.stopPropagation(); aa({ tipo: "remover", i: s.selV }); }
}
function la() { return !!s; }
function ma() {
if (!s) return false;
var Da = o.validar(s.cur);
if (!Da.ok || s.erro) { n.hint("Não grava: " + (s.erro || (Da.motivo + " " + Da.corrigir))); return false; }
if (s.auto && !x()) { ca(); return true; }
var Ea = s.alvo, Fa = s.cur.map(function (Ia) {
var Ja = { x: Math.round(Ia.x * 1e4) / 1e4, z: Math.round(Ia.z * 1e4) / 1e4 }; if (Ia.d === false) Ja.d = false; if (Ia.i != null && e(Number(Ia.i))) Ja.i = Number(Ia.i);
if (la() && Ia.pr != null && Ia.pr !== "") { Ja.pr = Ia.pr; if (Ia.pf) Ja.pf = Ia.pf; if (Ia.po != null && e(Number(Ia.po))) Ja.po = Number(Ia.po); }
return Ja;
});
var Ga = w(Ea.tipo, Ea.id, Fa);
var Ha = Ea.rot;
ca();
t = true;
try { n.op(Ga); if (n.fechou) n.fechou(); } finally { t = false; }
n.hint(Ha + ": contorno gravado (" + f(Da.area) + " m², perímetro " + f(Da.perimetro) + " m). Ctrl+Z desfaz.");
return true;
}
var na = null, oa = null, pa = null, qa = 0, ra = [];
function sa() { return a.BimIma || null; }
function ta(Da) { return String(Da).replace(/[&<>"]/g, function (Ea) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[Ea]; }); }
function ua(Da) {
var Ea = sa(); if (!Ea || !Ea.alcas || !p || !p.on || !p.estado) return false;
var Fa = d(p.estado.caixas).filter(function (Ia) { return Ia && String(Ia.id) === String(Da); })[0];
if (!Fa || !Ea.tipoDe(Fa) || !Ea.temIma(Fa)) return false;
var Ga = n.host(); if (!Ga) return false;
na = { id: String(Da), c: g(Fa), partes: [], drag: null };
oa = document.createElement("div"); oa.setAttribute("data-bim", "ima-edicao");
oa.style.cssText = "position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:40";
pa = document.createElement("div"); pa.setAttribute("data-bim", "ima-painel");
pa.style.cssText = "position:absolute;left:12px;top:12px;pointer-events:auto;background:rgba(15,23,42,.92);color:#fff;padding:8px 10px;border-radius:8px;font:12px/1.35 system-ui,sans-serif;max-width:340px";
oa.appendChild(pa); Ga.appendChild(oa);
window.addEventListener("keydown", Ba, true);
document.addEventListener("pointermove", za, true); document.addEventListener("pointerup", Aa, true);
var Ha = Ea.resumo(Fa);
n.hint("Peça " + Fa.id + ": " + Ha.ligadas + " de " + Ha.total + " ligações seguem as paredes. Arraste uma alça verde para SOLTAR só aquela parte da parede; Enter grava, Esc cancela.");
wa();
return true;
}
function va() {
na = null;
window.removeEventListener("keydown", Ba, true);
document.removeEventListener("pointermove", za, true); document.removeEventListener("pointerup", Aa, true);
if (qa) { cancelAnimationFrame(qa); qa = 0; }
if (oa && oa.parentNode) oa.parentNode.removeChild(oa);
oa = pa = null; ra = [];
}
function wa() { if (!na) return; xa(); qa = requestAnimationFrame(wa); }
function xa() {
if (!na || !oa) return;
var Da = sa(), Ea = Da.alcas(na.c), Fa = n.host().getBoundingClientRect();
while (ra.length > Ea.length) { var Ga = ra.pop(); if (Ga.el.parentNode) Ga.el.parentNode.removeChild(Ga.el); }
Ea.forEach(function (Ma, Na) {
var Oa = n.telaDe(Ma.x, Ma.y, Ma.z), Pa = ra[Na] && ra[Na].el;
if (!Pa) { Pa = document.createElement("div"); ra[Na] = { el: Pa }; (function (Ta) { Pa.addEventListener("pointerdown", function (Ua) { ya(Ua, Ta); }); })(Ma.parte); oa.appendChild(Pa); }
var Qa = na.partes.indexOf(Ma.parte) >= 0, Ra = Ma.ligada && !Qa, Sa = Oa && !Oa.atras;
Pa.setAttribute("data-alca", "ima-" + Ma.parte); Pa.setAttribute("data-ligada", Ra ? "1" : "0");
Pa.title = Ma.rotulo + (Ra ? " — segue a parede (arraste para soltar)" : " — solta");
Pa.style.cssText = "position:absolute;pointer-events:" + (Sa ? "auto" : "none") + ";cursor:pointer;width:16px;height:16px;margin:-8px 0 0 -8px;box-sizing:border-box;border:2px solid #fff;border-radius:" + (typeof Ma.parte === "number" ? "50%" : "3px") + ";background:" + (Ra ? "#22c55e" : "#f59e0b") + ";left:" + (Oa ? (Oa.x - Fa.left).toFixed(1) : -99) + "px;top:" + (Oa ? (Oa.y - Fa.top).toFixed(1) : -99) + "px;display:" + (Sa ? "block" : "none");
});
var Ha = Da.resumo(na.c), Ia = na.partes.filter(function (Ma) { return Ea.some(function (Na) { return Na.parte === Ma && Na.ligada; }); }).length, Ja = Math.max(0, Ha.ligadas - Ia);
pa.innerHTML = "<b>" + ta(na.c.id) + " — segue as paredes</b><br><span data-im=\"resumo\" style=\"color:" + (Ja ? "#86efac" : "#fcd34d") + "\">" + Ja + " de " + Ha.total + " ligações seguem as paredes</span>" +
(Ia ? "<br><span data-im=\"solta\" style=\"color:#fcd34d\">" + Ia + " parte(s) solta(s) da parede</span>" : "") +
"<div style=\"margin-top:6px;display:flex;gap:6px\"><button type=\"button\" data-im=\"concluir\" style=\"cursor:pointer\">Concluir (Enter)</button><button type=\"button\" data-im=\"cancelar\" style=\"cursor:pointer\">Cancelar (Esc)</button></div>";
var Ka = pa.querySelector('[data-im="concluir"]'), La = pa.querySelector('[data-im="cancelar"]');
if (Ka) Ka.onclick = function () { Ca(); };
if (La) La.onclick = function () { va(); n.hint("Alças da estrutura canceladas."); };
}
function ya(Da, Ea) { if (!na) return; Da.preventDefault(); Da.stopPropagation(); na.drag = { parte: Ea, x0: Da.clientX, y0: Da.clientY, moved: false }; }
function za(Da) {
var Ea = na && na.drag; if (!Ea) return;
if (Ea.moved || Math.abs(Da.clientX - Ea.x0) + Math.abs(Da.clientY - Ea.y0) < 4) return;
Ea.moved = true;
if (na.partes.indexOf(Ea.parte) < 0) na.partes.push(Ea.parte);
n.hint("Parte solta da parede: ela não acompanha mais a parede (as outras continuam seguindo). Enter grava, Esc desfaz.");
xa();
}
function Aa() { if (na) na.drag = null; }
function Ba(Da) {
if (!na) return;
if (Da.key === "Enter") { Da.preventDefault(); Da.stopPropagation(); Ca(); }
else if (Da.key === "Escape") {
if (!na.partes.length) { va(); return; }
Da.stopPropagation(); va(); n.hint("Alças da estrutura canceladas.");
}
}
function Ca() {
if (!na) return false;
var Da = sa(), Ea = na.partes.length ? Da.soltarPartes(na.c, na.partes) : null, Fa = na.id;
va();
if (!Ea) return true;
t = true;
try { n.op(Ea); if (n.fechou) n.fechou(); } finally { t = false; }
n.hint("Peça " + Fa + ": parte(s) solta(s) da parede. Ctrl+Z desfaz.");
return true;
}
window.addEventListener("keydown", function (Da) {
if (s || !p || !p.on || !h[p.sub]) return;
if (J && J.etapa) {
if (Da.key === "Enter" && J.etapa === "oitao") { Da.preventDefault(); Da.stopPropagation(); V.concluirOitao(); }
else if (Da.key === "Escape") { Da.preventDefault(); Da.stopPropagation(); J = null; n.hint("Telhado automático cancelado."); }
return;
}
if (Da.key === "Enter" && (q || r)) {
Da.preventDefault(); Da.stopPropagation();
if (r) V.concluirBeiral(); else V.concluirParedes();
} else if (Da.key === "Tab" && q && q.ids.length) { Da.preventDefault(); Da.stopPropagation(); V.cadeia(); }
else if (Da.key === "Escape" && (q || r)) { q = null; r = null; if (n.destacar) n.destacar([]); }
}, true);
return V;
}
};
a.BimContornoUI = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
