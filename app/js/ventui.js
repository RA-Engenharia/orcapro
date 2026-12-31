/*RA:8ee903573234fd147270ab6ec07d076b:8a32e49ed32c9476e5c6b0a59bc9d000*/
(function (a) {
"use strict";
var b = "raerp:climatizacao:";
var c = "Os cálculos de ventilação fazem parte do NativBIM Hidráulica e Climatização: a disciplina não está liberada nesta conta.";
function d(ba) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(ba); else if (a.UI && a.UI.toast) a.UI.toast(ba); } catch (ca) { } }
function e() { try { var ba = a.BimDisciplinas; return !(ba && typeof ba.trancada === "function" && ba.trancada("hidraulica")); } catch (ca) { return true; } }
function f(ba) { return String(ba == null ? "" : ba).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function g(ba) { return ba == null || !isFinite(ba) ? "-" : String(Math.round(ba)); }
function h(ba) { return ba == null || !isFinite(ba) ? "-" : (Math.round(ba * 10) / 10).toFixed(1).replace(".", ","); }
function i(ba) { return ba == null || !isFinite(ba) ? "-" : (Math.round(ba * 100) / 100).toFixed(2).replace(".", ","); }
function j(ba, ca) { if (ba && ba.ok && a.NativCalc) ba.assinatura = a.NativCalc.assinatura(ca); return ba; }
function k(ba) { return '<div class="nc-destaques">' + ba.map(function (ca) { return "<div><b>" + f(ca[1]) + "</b><span>" + f(ca[0]) + "</span></div>"; }).join("") + "</div>"; }
function l(ba, ca) { return '<table class="nc-tab"><thead><tr>' + ba.map(function (da) { return "<th>" + f(da) + "</th>"; }).join("") + "</tr></thead><tbody>" + ca.map(function (da) { return "<tr>" + da.map(function (ea) { return "<td>" + f(ea) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
function m(ba, ca, da, ea, fa, ga) { var ha = { k: ba, rotulo: ca, tipo: da, padrao: ea, grupo: fa }; for (var ia in ga || {}) ha[ia] = ga[ia]; return ha; }
function n() { return a.VentDesenho; }
function o(ba) { var ca = {}; Object.keys(ba).forEach(function (da) { ca[da] = ba[da]; }); return ca; }
function p(ba) { try { var ca = JSON.parse(ba || "[]"); return Object.prototype.toString.call(ca) === "[object Array]" ? ca : []; } catch (da) { return []; } }
function q() { var ba = a.BIM, ca = a.BimEdit; if (!ba || !ba.editarOps || !ca) return null; try { return ca.aplicar(ba.editarOps()); } catch (da) { return null; } }
function r() {
var ba = q(); if (!ba) return { erro: "Abra o projeto no 3D do BIM." };
var ca = (ba.ambientes || []).filter(function (da) { return da && da.calc && da.calc.area > 0; }).map(function (da) {
return { nome: da.nome || da.ocupacao || ("Ambiente " + da.id), area: i(da.calc.area), altura: da.calc.altura > 0 ? i(da.calc.altura) : "" };
});
return ca.length ? { lista: ca } : { erro: "O modelo não tem ambiente delimitado (Arquitetura › Ambiente)." };
}
var s = {};
function t(ba, ca, da) {
return [{ k: "remover", rotulo: ca, tipo: "sel", padrao: "", grupo: "Lista", se: function (ea) { s[ba] = p(ea.lista); return true; },
opcoes: function () { var ea = s[ba] || []; return ea.length ? ea.map(function (fa, ga) { return [String(ga), (ga + 1) + ". " + da(fa)]; }) : [["", "nada na lista ainda"]]; } },
{ k: "lista", rotulo: "lista", tipo: "txt", padrao: "", se: function () { return false; } }];
}
function u(ba) { var ca = p(ba.lista), da = Number(ba.remover); if (ba.remover === "" || !(da >= 0 && da < ca.length)) da = 0; if (!ca.length) return { erro: "A lista está vazia." }; var ea = ca.splice(da, 1)[0]; return { valores: { lista: JSON.stringify(ca), remover: "" }, msg: ea.nome + " saiu da lista." }; }
function v(ba, ca) {
return function (da) {
var ea = {}; ba.forEach(function (ha) { ea[ha] = da[ha]; });
var fa = p(da.lista); ea.nome = String(ea.nome || "").trim() || ("Ambiente " + (fa.length + 1));
var ga = ca(ea); if (ga) return { erro: ga };
fa.push(ea); return { valores: { lista: JSON.stringify(fa), nome: "" }, msg: ea.nome + " entrou na lista (" + fa.length + ")." };
};
}
function w(ba) { return Object.keys(ba).map(function (ca) { return [ca, ba[ca].nome]; }); }
var x = [["ashrae", "ASHRAE 62.1: por pessoa e por área"], ["re9", "27 m³/h por pessoa (critério da RE 9, revogada)"], ["residencial", "Residência (ASHRAE 62.2)"]];
function y(ba) { return ba.metodo !== "residencial"; }
function z(ba) { return ba.metodo === "residencial"; }
var A = [
m("metodo", "Critério", "sel", "ashrae", "Critério", { opcoes: x }),
m("ez", "Distribuição do ar", "sel", "frio_teto", "Critério", { opcoes: function () { return w(a.VentDados.EZ); }, se: function (ba) { return ba.metodo === "ashrae"; } }),
m("atenderCO2", "Aumentar a vazão até o CO2 ficar no limite da NBR 17037", "check", true, "Critério", { se: y }),
m("areaRes", "Área útil da residência", "num", "", "Residência", { un: "m²", se: z }),
m("quartos", "Número de quartos", "num", "", "Residência", { se: z }),
m("equipamento", "Vazão do equipamento de ar externo (opcional)", "num", "", "Equipamento", { un: "m³/h" })];
var B = ["nome", "uso", "area", "altura", "pessoas"];
var C = t("ren", "Ambientes na lista", function (ba) { var ca = a.VentDados.USOS[ba.uso]; return ba.nome + " — " + (ca ? ca.nome : ba.uso) + ", " + ba.area + " m²" + (ba.pessoas ? ", " + ba.pessoas + " pessoas" : ""); }).concat([
m("nome", "Nome", "txt", "", "Ambiente a acrescentar"),
m("uso", "Uso", "sel", "escritorio", "Ambiente a acrescentar", { opcoes: function () { return w(a.VentDados.USOS); } }),
m("area", "Área", "num", "", "Ambiente a acrescentar", { un: "m²" }),
m("altura", "Pé-direito (para trocas por hora)", "num", "", "Ambiente a acrescentar", { un: "m" }),
m("pessoas", "Pessoas (vazio = pela densidade)", "num", "", "Ambiente a acrescentar")]);
var D = [["reuniao", /reuni/i], ["aula", /aula|classe/i], ["loja", /loja|venda/i], ["restaurante", /restaur|refeit/i], ["saguao", /saguão|saguao|lobby|recep/i], ["ginastica", /gin[aá]stica|aer[oó]bica|dan[cç]a/i], ["musculacao", /academia|muscula/i], ["quadra", /quadra|gin[aá]sio/i], ["deposito", /dep[oó]sito|almox/i], ["escritorio", /./]];
function E(ba) { for (var ca = 0; ca < D.length; ca++) if (D[ca][1].test(ba)) return D[ca][0]; return "escritorio"; }
var F = /banh|wc|lavabo|sanit|circula|corredor|escada|garag|shaft|dml/i;
var G = {
id: "vent-renovacao", chave: b, titulo: "Renovação de ar externo", dados: A, cargas: C,
abas: ["dados", "cargas", "resultados", "simulacao", "detalhe", "docs"],
acoesCargas: [
{ rotulo: "Acrescentar à lista", fn: v(B, function (ba) { var ca = a.VentAr.renovacao({ itens: [ba] }); return ca.ok ? "" : ca.motivo; }) },
{ rotulo: "Tirar o escolhido", fn: u },
{ rotulo: "Puxar ambientes do modelo", fn: function (ba) {
var ca = r(); if (ca.erro) return ca;
var da = ca.lista.filter(function (ea) { return !F.test(ea.nome); }).map(function (ea) { return { nome: ea.nome, uso: E(ea.nome), area: ea.area, altura: ea.altura, pessoas: "" }; });
return { valores: { lista: JSON.stringify(da) }, msg: da.length + " ambiente(s) do modelo na lista (banheiros, circulação e garagem ficam na exaustão). Confira o uso e as pessoas de cada um." };
} }],
entrada: function (ba) { return { metodo: ba.metodo, ez: ba.ez, atenderCO2: ba.atenderCO2, areaRes: ba.areaRes, quartos: ba.quartos, equipamento: ba.equipamento, itens: p(ba.lista) }; },
calcular: function (ba) { return j(a.VentAr.renovacao(ba), ba); },
resumo: function (ba) {
if (ba.metodo === "residencial") return k([["Ar externo", g(ba.total_m3h) + " m³/h"], ["Em L/s", h(ba.total_ls)]]);
return k([["Ar externo total", g(ba.total_m3h) + " m³/h"], ["Pessoas", String(ba.pessoas)], ["Por pessoa", ba.pessoas ? h(ba.total_m3h / ba.pessoas) + " m³/h" : "-"]]) +
l(["Ambiente", "Pessoas", "m³/h", "Trocas/h", "CO2 (+ppm)"], ba.zonas.map(function (ca) { return [ca.nome, ca.pessoas + (ca.estimada ? " (est.)" : ""), g(ca.m3h), h(ca.trocas), g(ca.dco2)]; }));
},
opcoes3d: [["solo", "Piso e nomes", true]], legenda3d: function () { return '<p class="nc-nota">Cada ambiente com a mesma área do projeto; a seta mostra o ar externo entrando. Laranja: CO2 acima de 700 ppm em ocupação contínua.</p>'; },
cena: function (ba) { return n().cena(ba); }, figuras: function (ba) { return [{ titulo: "Ar externo por ambiente", svg: n().barras(ba) }]; },
docsTexto: "Memorial com o critério, a vazão de cada ambiente, a conferência do CO2 e as fontes.",
memorial: function (ba) {
var ca = a.VentDados.FONTES, da = ba.zonas && ba.zonas.length ? [{ titulo: "Ambientes", html: H(["Ambiente", "Uso", "Área (m²)", "Pessoas", "Conta", "m³/h", "CO2 (+ppm)"], ba.zonas.map(function (ea) { return [ea.nome, ea.usoNome, h(ea.area), String(ea.pessoas), ea.passos, g(ea.m3h), g(ea.dco2)]; })) }] : [];
return { titulo: "Renovação de ar externo", secoes: da, figuras: [{ titulo: "Ar externo por ambiente", svg: n().barras(ba) }], tituloQuantidades: "Resumo",
quantitativos: [["Ar externo total", g(ba.total_m3h) + " m³/h"]], fontes: [ba.metodo === "re9" ? ca.re9 : (ba.metodo === "residencial" ? ca.ashrae622 : ca.ashrae621), ca.nbr17037, ca.co2] };
}
};
function H(ba, ca) { return '<table class="t"><thead><tr>' + ba.map(function (da) { return "<th>" + f(da) + "</th>"; }).join("") + "</tr></thead><tbody>" + ca.map(function (da) { return "<tr>" + da.map(function (ea) { return "<td>" + f(ea) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"; }
var I = ["nome", "tipo", "qtd", "area", "altura", "regime", "trocas", "aberta"];
function J(ba) { var ca = a.VentDados.EXAUSTAO[ba.tipo]; return !ca || ca.por === "un"; }
var K = t("ex", "Ambientes na lista", function (ba) { var ca = a.VentDados.EXAUSTAO[ba.tipo]; return ba.nome + " — " + (ca ? ca.nome : ba.tipo) + (ca && ca.por === "un" ? ", " + (ba.qtd || 1) + " " + ca.unidade : ", " + ba.area + " m²"); }).concat([
m("nome", "Nome", "txt", "", "Ambiente a acrescentar"),
m("tipo", "Tipo", "sel", "banheiro", "Ambiente a acrescentar", { opcoes: function () { return w(a.VentDados.EXAUSTAO); } }),
m("qtd", "Quantidade de peças", "num", "1", "Ambiente a acrescentar", { se: J }),
m("regime", "Funcionamento", "sel", "inter", "Ambiente a acrescentar", { opcoes: [["inter", "Intermitente ou uso pesado"], ["cont", "Contínuo"]] }),
m("area", "Área", "num", "", "Ambiente a acrescentar", { un: "m²" }),
m("altura", "Pé-direito", "num", "", "Ambiente a acrescentar", { un: "m" }),
m("trocas", "Trocas por hora exigidas (opcional)", "num", "", "Ambiente a acrescentar", { ajuda: "do Código de Obras; vale a maior vazão" }),
m("aberta", "Garagem com 2 lados ou mais pelo menos 50 % abertos", "check", false, "Ambiente a acrescentar", { se: function (ba) { return ba.tipo === "garagem"; } })]);
var L = {
id: "vent-exaustao", chave: b, titulo: "Exaustão mecânica", cargas: K,
dados: [m("equipamento", "Vazão do exaustor escolhido (opcional)", "num", "", "Equipamento", { un: "m³/h", ajuda: "do catálogo, na pressão do sistema" })],
acoesCargas: [
{ rotulo: "Acrescentar à lista", fn: v(I, function (ba) { var ca = a.VentAr.exaustao({ itens: [ba] }); return ca.ok ? "" : ca.motivo; }) },
{ rotulo: "Tirar o escolhido", fn: u },
{ rotulo: "Puxar banheiros e garagem do modelo", fn: function (ba) {
var ca = r(); if (ca.erro) return ca;
var da = [];
ca.lista.forEach(function (ea) {
var fa = /banh|wc|lavabo/i.test(ea.nome) ? "banheiro" : /sanit/i.test(ea.nome) ? "sanitario" : /garag/i.test(ea.nome) ? "garagem" : /cozinha|copa/i.test(ea.nome) ? "cozinha_res" : /dml|lixo/i.test(ea.nome) ? "dml" : null;
if (fa) da.push({ nome: ea.nome, tipo: fa, qtd: "1", area: ea.area, altura: ea.altura, regime: "inter", trocas: "", aberta: false });
});
return da.length ? { valores: { lista: JSON.stringify(da) }, msg: da.length + " ambiente(s) na lista. Confira a quantidade de peças de cada um." } : { erro: "Não achei banheiro, sanitário, cozinha, garagem ou DML entre os ambientes do modelo." };
} }],
entrada: function (ba) { return { equipamento: ba.equipamento, itens: p(ba.lista) }; },
calcular: function (ba) { return j(a.VentAr.exaustao(ba), ba); },
resumo: function (ba) {
return k([["Exaustão total", g(ba.total_m3h) + " m³/h"], ["Ar de reposição", g(ba.total_m3h) + " m³/h"]]) +
l(["Ambiente", "Tipo", "m³/h", "Trocas/h"], ba.linhas.map(function (ca) { return [ca.nome, ca.tipoNome, g(ca.m3h), h(ca.trocas)]; }));
},
opcoes3d: [["solo", "Piso e nomes", true]], legenda3d: function () { return '<p class="nc-nota">Cada ambiente com a mesma área; a seta mostra o ar sendo retirado.</p>'; },
cena: function (ba) { return n().cena(ba); }, figuras: function (ba) { return [{ titulo: "Exaustão por ambiente", svg: n().barras(ba) }]; },
docsTexto: "Memorial com a vazão de cada ambiente, o ar de reposição e as fontes.",
memorial: function (ba) {
return { titulo: "Exaustão mecânica", secoes: [{ titulo: "Ambientes", html: H(["Ambiente", "Tipo", "Conta", "m³/h", "Trocas/h"], ba.linhas.map(function (ca) { return [ca.nome, ca.tipoNome, ca.passos, g(ca.m3h), h(ca.trocas)]; })) }],
figuras: [{ titulo: "Exaustão por ambiente", svg: n().barras(ba) }], tituloQuantidades: "Resumo", quantitativos: [["Exaustão total", g(ba.total_m3h) + " m³/h"]], fontes: [a.VentDados.FONTES.ashrae621ex] };
}
};
function M(ba) { return ba.metodo !== "II"; }
function N(ba) { return ba.metodo === "II"; }
function O(ba) { return function (ca) { if (ca.metodo === "II") return ba === "b" || ba === "h"; var da = a.VentDados.COIFA1[ca.coifa || "parede"]; return !!da && (!da.usa ? true : !!da.usa[ba]); }; }
function P(ba) { var ca = ba.metodo === "II" ? ba.tipo : ba.coifa; return ca !== "lavaloucas" && ca !== "prateleira"; }
var Q = {
id: "vent-coifa", chave: b, titulo: "Coifa de cozinha profissional", abas: ["dados", "resultados", "simulacao", "detalhe", "docs"],
dados: [
m("metodo", "Forma de calcular", "sel", "I", "Critério", { opcoes: [["I", "Pela geometria da coifa (NBR 14518)"], ["II", "Pela severidade da cocção (vazão por metro)"]] }),
m("coifa", "Tipo de coifa", "sel", "parede", "Coifa", { opcoes: function () { return w(a.VentDados.COIFA1); }, se: M }),
m("tipo", "Tipo de coifa", "sel", "parede", "Coifa", { opcoes: function () { return w(a.VentDados.COIFA2); }, se: N }),
m("severidade", "Severidade da cocção", "sel", "moderado", "Coifa", { opcoes: function () { var ba = a.VentDados.SEVERIDADE; return Object.keys(ba).map(function (ca) { return [ca, ba[ca]]; }); }, se: N }),
m("L", "Comprimento da coifa", "num", "", "Coifa", { un: "m", ajuda: "na lava-louça, a largura da boca" }),
m("b", "Largura da coifa", "num", "", "Coifa", { un: "m", se: O("b") }),
m("h", "Altura da borda da coifa até a cocção", "num", "1", "Coifa", { un: "m", se: O("h"), ajuda: "na lava-louça, a altura da boca" }),
m("bocas", "Quantidade de bocas", "num", "1", "Coifa", { se: function (ba) { return ba.metodo !== "II" && ba.coifa === "lavaloucas"; } }),
m("La", "Comprimento do conjunto de equipamentos", "num", "", "Equipamentos embaixo (para o beiral)", { un: "m", se: P }),
m("ba", "Largura do conjunto de equipamentos", "num", "", "Equipamentos embaixo (para o beiral)", { un: "m", se: P }),
m("duto", "Formato do duto", "sel", "redondo", "Duto e exaustor", { opcoes: [["redondo", "Redondo"], ["retangular", "Retangular"]] }),
m("d", "Diâmetro interno do duto", "num", "", "Duto e exaustor", { un: "mm", se: function (ba) { return ba.duto !== "retangular"; } }),
m("dl", "Largura interna do duto", "num", "", "Duto e exaustor", { un: "mm", se: function (ba) { return ba.duto === "retangular"; } }),
m("da", "Altura interna do duto", "num", "", "Duto e exaustor", { un: "mm", se: function (ba) { return ba.duto === "retangular"; } }),
m("equipamento", "Vazão do exaustor escolhido (opcional)", "num", "", "Duto e exaustor", { un: "m³/h" })],
entrada: function (ba) { return o(ba); },
calcular: function (ba) { return j(a.VentCoifa.calcular(ba), ba); },
resumo: function (ba) {
return k([["Exaustão", g(ba.total_m3h) + " m³/h"], ["Ar de reposição", g(ba.reposicao[0]) + " a " + g(ba.reposicao[1]) + " m³/h"], ba.duto.v != null ? ["Velocidade no duto", h(ba.duto.v) + " m/s"] : ["Duto sugerido", "Ø " + ba.duto.dSugerido + " mm"]]) +
'<p class="nc-nota">' + f(ba.nomeCoifa + ": " + ba.passos) + "</p>";
},
opcoes3d: [["solo", "Piso, parede e nomes", true]],
legenda3d: function () { return '<p class="nc-nota">Coifa em azul, equipamentos embaixo e a saída do duto, nas medidas informadas (o que não foi informado aparece em tamanho ilustrativo).</p>'; },
cena: function (ba) { return n().cenaCoifa(ba); }, figuras: function (ba) { return [{ titulo: "Coifa: frente e planta", svg: n().coifa(ba) }]; },
docsTexto: "Memorial com a vazão da coifa, o duto, o ar de reposição e as fontes.",
memorial: function (ba) {
var ca = a.VentDados.FONTES;
return { titulo: "Coifa de cozinha profissional", secoes: [{ titulo: "Coifa", html: H(["Item", "Valor"], [["Tipo", ba.nomeCoifa], ["Conta", ba.passos], ["Medidas", i(ba.L) + (ba.b ? " × " + i(ba.b) : "") + " m" + (ba.h ? ", h " + i(ba.h) + " m" : "")], ["Exaustão", g(ba.total_m3h) + " m³/h"], ["Ar de reposição", g(ba.reposicao[0]) + " a " + g(ba.reposicao[1]) + " m³/h"]]) }],
figuras: [{ titulo: "Coifa: frente e planta", svg: n().coifa(ba) }], tituloQuantidades: "Resumo", quantitativos: [["Exaustão da coifa", g(ba.total_m3h) + " m³/h"]], fontes: ba.metodo === "I" ? [ca.nbr14518, ca.nbr14518p] : [ca.nbr14518p] };
}
};
var R = ["nome", "pai", "q", "L", "c90", "c45", "derivacao", "k", "dp"];
var S = t("duto", "Trechos na lista", function (ba) { return ba.nome + " — sai de " + (ba.pai || "ventilador") + ", " + ba.L + " m" + (ba.q ? ", boca de " + ba.q + " m³/h" : ""); }).concat([
m("nome", "Nome do trecho", "txt", "", "Trecho a acrescentar"),
m("pai", "Sai de", "sel", "", "Trecho a acrescentar", { opcoes: function () { return [["", "Ventilador"]].concat((s.duto || []).map(function (ba) { return [ba.nome, ba.nome]; })); } }),
m("L", "Comprimento", "num", "", "Trecho a acrescentar", { un: "m" }),
m("q", "Vazão da boca no fim do trecho", "num", "", "Trecho a acrescentar", { un: "m³/h", ajuda: "vazio se o trecho só leva o ar adiante" }),
m("dp", "Perda da grelha ou difusor", "num", "", "Trecho a acrescentar", { un: "Pa", ajuda: "do catálogo, na vazão da boca" }),
m("c90", "Curvas de 90°", "num", "", "Trecho a acrescentar"),
m("c45", "Curvas de 45°", "num", "", "Trecho a acrescentar"),
m("derivacao", "É um ramal que sai do tronco (derivação)", "check", false, "Trecho a acrescentar"),
m("k", "Outros coeficientes K (reduções, registros)", "num", "", "Trecho a acrescentar")]);
function T(ba) {
var ca = p(ba.lista), da = {}; R.forEach(function (fa) { da[fa] = ba[fa]; });
da.nome = String(da.nome || "").trim() || ("T" + (ca.length + 1));
if (ca.some(function (fa) { return fa.nome === da.nome; })) return { erro: "Já existe um trecho com o nome \"" + da.nome + "\". Dê outro nome." };
var ea = a.VentAr.num(da.L); if (ea == null || ea < 0) return { erro: "Informe o comprimento do trecho (m)." };
if (da.pai && !ca.some(function (fa) { return fa.nome === da.pai; })) da.pai = "";
ca.push(da);
return { valores: { lista: JSON.stringify(ca), nome: "", q: "", c90: "", c45: "", k: "", pai: da.nome, derivacao: false }, msg: da.nome + " entrou na rede (" + ca.length + " trecho(s))." };
}
function U(ba) {
var ca = p(ba.lista), da = Number(ba.remover); if (!ca.length) return { erro: "A lista está vazia." }; if (ba.remover === "" || !(da >= 0 && da < ca.length)) da = 0;
var ea = ca.splice(da, 1)[0]; ca.forEach(function (fa) { if (fa.pai === ea.nome) fa.pai = ea.pai; });
return { valores: { lista: JSON.stringify(ca), remover: "", pai: "" }, msg: ea.nome + " saiu da rede." };
}
var V = {
id: "vent-dutos", chave: b, titulo: "Rede de dutos e ventilador", cargas: S,
abas: ["dados", "cargas", "resultados", "simulacao", "detalhe", "docs"],
dados: [
m("uso", "Tipo de prédio (velocidade máxima)", "sel", "publico", "Critério", { opcoes: function () { var ba = a.VentDados.DUTO.usos; return Object.keys(ba).map(function (ca) { return [ca, ba[ca]]; }); } }),
m("R", "Perda por metro de projeto", "num", "1,0", "Critério", { un: "Pa/m" }),
m("forma", "Formato do duto", "sel", "redondo", "Duto", { opcoes: [["redondo", "Redondo"], ["retangular", "Retangular"]] }),
m("altura", "Altura do duto retangular", "num", "300", "Duto", { un: "mm", se: function (ba) { return ba.forma === "retangular"; } }),
m("material", "Rugosidade", "sel", "galvanizado", "Duto", { opcoes: [["galvanizado", "Chapa galvanizada (0,09 mm)"], ["abaco", "Chapa, valor de ábaco (0,15 mm)"]] }),
m("curva", "Tipo das curvas", "sel", "raio", "Duto", { opcoes: function () { var ba = a.VentDados.DUTO.curvas; return Object.keys(ba).map(function (ca) { return [ca, ba[ca]]; }); } }),
m("dpEquip", "Filtro, serpentina e acessórios no ventilador", "num", "", "Ventilador", { un: "Pa", ajuda: "do catálogo; 0 se não houver" }),
m("rendimento", "Rendimento do ventilador", "num", "", "Ventilador", { un: "%", ajuda: "do catálogo" }),
m("fanQ", "Vazão do ventilador escolhido (opcional)", "num", "", "Ventilador", { un: "m³/h" }),
m("fanP", "Pressão estática nessa vazão (opcional)", "num", "", "Ventilador", { un: "Pa" })],
acoesCargas: [{ rotulo: "Acrescentar trecho", fn: T }, { rotulo: "Tirar o escolhido", fn: U }],
entrada: function (ba) { var ca = o(ba); delete ca.lista; R.concat(["remover"]).forEach(function (da) { delete ca[da]; }); ca.trechos = p(ba.lista); return ca; },
calcular: function (ba) { return j(a.VentDutos.calcular(ba), ba); },
resumo: function (ba) {
return k([["Vazão do ventilador", g(ba.total_m3h) + " m³/h"], ["Pressão", g(ba.dpTotal) + " Pa"], ba.motorCv ? ["Motor", String(ba.motorCv).replace(".", ",") + " cv"] : ["Potência no ar", g(ba.potAr_W) + " W"]]) +
'<p class="nc-nota">Caminho que define a pressão: ' + f(ba.caminho.join(" → ")) + ".</p>" +
l(["Trecho", "m³/h", "Duto (mm)", "m/s", "Pa"], ba.trechos.map(function (ca) { return [ca.nome, g(ca.Q), ca.medida, h(ca.v), h(ca.dp)]; })) +
(ba.bocas.length > 1 ? l(["Boca", "Sobra a regular (Pa)"], ba.bocas.map(function (ca) { return [ca.nome, g(ca.sobra)]; })) : "");
},
opcoes3d: [["solo", "Bocas, ventilador e nomes", true]], legenda3d: function () { return '<p class="nc-nota">Arranjo ilustrativo com os comprimentos e diâmetros calculados; em vermelho, o caminho que define a pressão.</p>'; },
cena: function (ba) { return n().cenaRede(ba); }, figuras: function (ba) { return [{ titulo: "Esquema da rede", svg: n().rede(ba) }]; },
docsTexto: "Memorial com os trechos, a pressão do ventilador, a regulagem das bocas e as fontes.",
memorial: function (ba) {
var ca = a.VentDados.FONTES;
return { titulo: "Rede de dutos e ventilador", secoes: [{ titulo: "Trechos", html: H(["Trecho", "Sai de", "m³/h", "L (m)", "Duto (mm)", "m/s", "Pa/m", "K", "Δp (Pa)"], ba.trechos.map(function (da) { return [da.nome, da.pai || "ventilador", g(da.Q), h(da.L), da.medida, h(da.v), i(da.r), i(da.K), h(da.dp)]; })) },
{ titulo: "Bocas", html: H(["Boca", "m³/h", "Perda até ela (Pa)", "Sobra a regular (Pa)"], ba.bocas.map(function (da) { return [da.nome, g(da.q), g(da.acum), g(da.sobra)]; })) }],
figuras: [{ titulo: "Esquema da rede", svg: n().rede(ba) }], tituloQuantidades: "Ventilador",
quantitativos: [["Vazão", g(ba.total_m3h) + " m³/h"], ["Pressão", g(ba.dpTotal) + " Pa"]].concat(ba.motorCv ? [["Motor", String(ba.motorCv).replace(".", ",") + " cv"]] : []), fontes: [ca.duto, ca.dutoK, ca.atrito] };
}
};
var W = ["nome", "area", "carga", "zona", "dist"];
var X = t("piso", "Ambientes na lista", function (ba) { return ba.nome + " — " + ba.area + " m², " + ba.carga + " W"; }).concat([
m("nome", "Nome", "txt", "", "Ambiente a acrescentar"),
m("area", "Área de piso aquecida", "num", "", "Ambiente a acrescentar", { un: "m²" }),
m("carga", "Carga térmica de aquecimento", "num", "", "Ambiente a acrescentar", { un: "W" }),
m("zona", "Tipo de área", "sel", "ocupada", "Ambiente a acrescentar", { opcoes: function () { return w(a.VentDados.PISO.zonas); } }),
m("dist", "Distância até o coletor", "num", "", "Ambiente a acrescentar", { un: "m" })]);
var Y = {
id: "vent-piso", chave: b, titulo: "Piso radiante (água)", cargas: X,
abas: ["dados", "cargas", "resultados", "simulacao", "detalhe", "docs"],
dados: [
m("passo", "Passo entre os tubos", "sel", "20", "Tubo", { opcoes: [["10", "10 cm"], ["15", "15 cm"], ["20", "20 cm"], ["25", "25 cm"], ["30", "30 cm"]] }),
m("dint", "Diâmetro interno do tubo", "num", "12", "Tubo", { un: "mm", ajuda: "tubo de 16 × 2 = 12 mm" }),
m("compMax", "Comprimento máximo do circuito", "num", "", "Tubo", { un: "m", ajuda: "do fabricante do tubo" }),
m("sigma", "Queda de temperatura da água", "num", "5", "Água", { un: "K", ajuda: "até 5 K (EN 1264)" }),
m("perdas", "Perdas para baixo da laje", "num", "", "Água", { un: "%", ajuda: "dependem do isolamento" })],
acoesCargas: [{ rotulo: "Acrescentar à lista", fn: v(W, function (ba) { var ca = a.VentPiso.calcular({ ambientes: [ba] }); return ca.ok ? "" : ca.motivo; }) }, { rotulo: "Tirar o escolhido", fn: u }],
entrada: function (ba) { return { ambientes: p(ba.lista), passo: ba.passo, sigma: ba.sigma, dint: ba.dint, perdas: ba.perdas, compMax: ba.compMax }; },
calcular: function (ba) { return j(a.VentPiso.calcular(ba), ba); },
resumo: function (ba) {
return k([["Potência no circuito", g(ba.total_W) + " W"], ["Vazão da bomba", g(ba.total_lh) + " L/h"], ["Tubo", g(ba.total_m) + " m em " + ba.circuitos + " circuito(s)"]]) +
l(["Ambiente", "W/m²", "Piso °C", "Circuitos", "L/h cada", "kPa"], ba.ambientes.map(function (ca) { return [ca.nome, g(ca.q), h(ca.tPiso), ca.circuitos + " × " + g(ca.comprimento) + " m", g(ca.vazao_lh), h(ca.dp_kPa)]; }));
},
opcoes3d: [["solo", "Piso e nomes", true]], legenda3d: function () { return '<p class="nc-nota">Cada ambiente num quadrado de mesma área, com a serpentina no passo escolhido. Vermelho: pede mais calor do que o piso pode dar.</p>'; },
cena: function (ba) { return n().cenaPiso(ba); }, figuras: function (ba) { return [{ titulo: "Serpentinas", svg: n().piso(ba) }]; },
docsTexto: "Memorial com o calor por m², a temperatura do piso, os circuitos, a vazão e as fontes.",
memorial: function (ba) {
var ca = a.VentDados.FONTES;
return { titulo: "Piso radiante (água)", secoes: [{ titulo: "Ambientes", html: H(["Ambiente", "Área (m²)", "Carga (W)", "W/m²", "Limite", "Piso °C", "Circuitos", "L/h cada", "m/s", "kPa"], ba.ambientes.map(function (da) { return [da.nome, h(da.area), g(da.carga), g(da.q), g(da.qLim), h(da.tPiso), da.circuitos + " × " + g(da.comprimento) + " m", g(da.vazao_lh), i(da.v), h(da.dp_kPa)]; })) }],
figuras: [{ titulo: "Serpentinas", svg: n().piso(ba) }], tituloQuantidades: "Quantidades",
quantitativos: [["Tubo (sem perdas de corte)", g(ba.total_m) + " m"], ["Circuitos", String(ba.circuitos)], ["Vazão", g(ba.total_lh) + " L/h"]], fontes: [ca.en1264, ca.agua] };
}
};
var Z = [
{ id: "vent-renovacao", f: G, rotulo: "Renovação\nde ar", icone: "calculadora", dica: "Ar externo por ambiente (por pessoa e por área, ou por residência), conferência do CO2 pela NBR 17037, 3D e memorial. Cálculo de apoio: o engenheiro confere e assina (ART)." },
{ id: "vent-exaustao", f: L, rotulo: "Exaustão", icone: "calculadora", dica: "Vazão de exaustão de banheiros, sanitários, chuveiros, cozinha, garagem e depósitos, ar de reposição, 3D e memorial." },
{ id: "vent-coifa", f: Q, rotulo: "Coifa de\ncozinha", icone: "calculadora", dica: "Vazão da coifa de cozinha profissional (NBR 14518), beiral, velocidade no duto, ar de reposição, 3D e memorial." },
{ id: "vent-dutos", f: V, rotulo: "Rede de\ndutos", icone: "calculadora", dica: "Dimensiona a rede de dutos trecho a trecho, acha a pressão do ventilador e o motor, com a regulagem de cada boca, 3D e memorial." },
{ id: "vent-piso", f: Y, rotulo: "Piso\nradiante", icone: "calculadora", dica: "Piso radiante com água: calor por m², temperatura do piso, circuitos, vazão e perda de carga (EN 1264), 3D e memorial." }];
function _(ba) { if (!e()) { d(c); return null; } return a.NativCalcUI ? a.NativCalcUI.abrir(ba) : null; }
function $(ba) {
var ca = a.BimRibbon; if (!ca || !ba || !a.VentAr) return false;
var da = Z;
ca.acrescentar("instalacoes", "Instalações", "Ventilação", da.map(function (ea) { return { id: ea.id, rotulo: ea.rotulo, icone: ea.icone, grande: true, dica: ea.dica }; }));
da.forEach(function (ea) { ba[ea.id] = function () { _(ea.f); return true; }; });
return true;
}
var aa = { registrar: $, abrir: _, FERRAMENTAS: Z, RENOVACAO: G, EXAUSTAO: L, COIFA: Q, DUTOS: V, PISO: Y, liberada: e };
a.VentUI = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
