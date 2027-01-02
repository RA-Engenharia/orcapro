/*RA:155a07e96d2c663a2227027d64df0991:d91fdf47761b010347654b36ed1a2922*/
(function (a) {
"use strict";
function b(F, G) {
if (a[F]) return a[F];
if (typeof require === "function") { try { return require(G); } catch (H) { } }
return null;
}
function c() { return b("PesoCargaDados", "./pesocargadados.js"); }
function d(F) { return F == null ? "" : String(F); }
function e(F) { return d(F).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(F, G) { var H = Number(F).toFixed(G).split("."); H[0] = H[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return H.join(","); }
function g(F) { if (typeof F === "number") return isFinite(F) ? F : 0; var G = d(F).trim(); if (/,/.test(G)) G = G.replace(/\./g, "").replace(",", "."); var H = parseFloat(G); return isFinite(H) ? H : 0; }
function h(F) { F = d(F); F = F.replace(/[º°]/g, " GRAUS ").replace(/[²]/g, "2").replace(/[³]/g, "3"); try { F = F.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (G) { } return F.toUpperCase().replace(/\*/g, " ").replace(/×/g, "X").replace(/[“”″]/g, '"').replace(/\s+/g, " ").trim(); }
var i = 9.80665, j = 7850;
function k(F, G) { return F * G * 1000 / i; }
function l(F) {
var G = h(F).replace(/[.\s]/g, ""), H;
if (/^(H|HS|HORA|HORAS|MES|DIA|DIAS|DIARIA|KWH|MXMES|UNXMES|M2XMES|M\/MES|CHP|CHI|KM|TKM|TXKM|M3XKM|VB|VERBA)$/.test(G)) return { t: "nada" };
if (/^(KG|KGS|QUILO|QUILOS)$/.test(G)) return { t: "kg", f: 1 };
if (/^(G|GR|GRAMA|GRAMAS)$/.test(G)) return { t: "kg", f: 0.001 };
if (/^(T|TN|TON|TONELADA|TONELADAS)$/.test(G)) return { t: "kg", f: 1000 };
if (/^(M3|MC)$/.test(G)) return { t: "m3" };
if (/^M2$/.test(G)) return { t: "m2" };
if (/^(M|ML|MT|MTS|METRO|METROS)$/.test(G)) return { t: "m", f: 1 };
if ((H = /^(SC|SACO|BD|BALDE|LT|LATA|GL|CX|PCT)?(\d+(?:,\d+)?)KG$/.exec(G))) return { t: "un", f: 1, kg: g(H[2]) };
if (/^(MIL|MILHEIRO|MILH|MLH)$/.test(G)) return { t: "un", f: 1000 };
if (/^(CENTO|CT)$/.test(G)) return { t: "un", f: 100 };
if (/^(PAR|PARES)$/.test(G)) return { t: "un", f: 2 };
if (/^(UN|UND|UNID|UNIDADE|UNIDADES|PC|PCA|PCS|PECA|PECAS|CJ|JG|BR|BARRA|BARRAS|SC|SACO|SACOS|BD|BALDE|LT|LATA|GL|GALAO|CX|CAIXA|PCT|PACOTE|RL|ROLO|FD|TB|TUBO|CH|CHAPA|FL|PT)$/.test(G)) return { t: "un", f: 1, embalagem: /^(SC|SACO|SACOS)$/.test(G) };
return { t: "?", u: G };
}
var m = { pvc_soldavel: "PVC soldável", pvc_esgoto: "PVC esgoto série normal", pvc_serie_r: "PVC esgoto série reforçada", cpvc: "CPVC", ppr: "PPR" };
var n = { tubo: "tubo", joelho90: "joelho 90°", joelho45: "joelho 45°", curva90: "curva 90°", curva90_curta: "curva 90° curta", curva45: "curva 45°", te: "tê", te_reducao: "tê de redução", te_inspecao: "tê de inspeção", juncao: "junção simples", juncao_dupla: "junção dupla",
luva: "luva", luva_correr: "luva de correr", luva_reducao: "luva de redução", bucha: "bucha de redução curta", bucha_longa: "bucha de redução longa", reducao: "redução excêntrica", uniao: "união", cap: "cap", plug: "plugue", adaptador: "adaptador curto", terminal_ventilacao: "terminal de ventilação",
joelho_bucha: "joelho com bucha de latão", te_bucha: "tê com bucha de latão", luva_bucha: "luva com bucha de latão", caixa_sifonada: "caixa sifonada", ralo_sifonado: "ralo sifonado", ralo_seco: "ralo seco" };
function o(F) {
if (/ELETRODUT|ELETRIC|CORRUGAD|\bPBA\b|DEFOFO|OCRE|COLETOR|GEOMECANIC|DRENAG|\bDRENO|IRRIGA|INCENDIO|FERRO|CERAMIC|CONCRETO|\bACO\b|COBRE|POLIETILENO|PEAD|\bPEX\b|\bGAS\b|MANGUEIRA/.test(F.replace(/BUCHA DE LATAO/g, ""))) return null;
if (/\bCPVC\b/.test(F)) return "cpvc";
if (/\bPP-?R\b/.test(F)) return "ppr";
if (/SERIE (R|REFORCADA)\b|\bSR\b/.test(F)) return "pvc_serie_r";
if (/ESGOTO|SERIE NORMAL|\bSN\b/.test(F)) return "pvc_esgoto";
if (/SOLDAVEL/.test(F)) return "pvc_soldavel";
return null;
}
function p(F, G) {
var H = /esgoto|serie_r/.test(G), I = /LATAO/.test(F), J = /\b45\b/.test(F) && !/\b45 ?MM/.test(F) ? "45" : (/\b90\b/.test(F) ? "90" : ""), K = /REDUCAO/.test(F);
if (/^TUBO\b/.test(F)) return "tubo";
if (/^(JOELHO|COTOVELO)\b/.test(F)) return K ? null : I ? "joelho_bucha" : /ROSC|VISITA|BOLSA DUPLA/.test(F) ? null : J ? "joelho" + J : null;
if (/^CURVA\b/.test(F)) return /ROSC|TRANSP/.test(F) || !J ? null : "curva" + J + (/CURTA/.test(F) ? "_curta" : "");
if (/^TE\b/.test(F)) return /INSPECAO/.test(F) ? "te_inspecao" : /ROSC|MISTURADOR|DUPLA CURVA/.test(F) && !I ? null : I ? "te_bucha" : K && !H ? "te_reducao" : "te";
if (/^JUNCAO\b/.test(F)) return /INVERTID/.test(F) ? null : /DUPLA/.test(F) ? "juncao_dupla" : "juncao";
if (/^LUVA\b/.test(F)) return /CORRER/.test(F) ? "luva_correr" : K ? "luva_reducao" : I ? "luva_bucha" : /ROSC|ELETROFUS/.test(F) ? null : "luva";
if (/^BUCHA\b/.test(F)) return !K ? null : /LONGA/.test(F) ? "bucha_longa" : "bucha";
if (/^REDUCAO\b/.test(F)) return "reducao";
if (/^UNIAO\b/.test(F)) return /ROSC|FLANGE|BUCHA|TRANSIC/.test(F) ? null : "uniao";
if (/^(CAP|TAMPAO)\b/.test(F)) return "cap";
if (/^PLU?G/.test(F)) return /ROSC/.test(F) ? null : "plug";
if (/^ADAPTADOR\b/.test(F)) return /FLANGE|CAIXA/.test(F) ? null : "adaptador";
if (/^TERMINAL DE VENTILACAO/.test(F)) return "terminal_ventilacao";
return null;
}
function q(F) {
var G = F.replace(/\([^)]*\)/g, " ").replace(/\b(45|90) ?GRAUS/, " ").replace(/NBR[ -]?\d+/g, " ").replace(/\b(CLASSE )?PN ?\d+\b/g, " ").replace(/\b(BARRA|VARA)S?( DE| COM)? ?\d+ ?M\b/g, " ").replace(/\b\d+ ?M\b/g, " ");
var H = "(\\d+(?: \\d+\\/\\d+|\\/\\d+|,\\d+)?)", I = new RegExp(H + ' ?(?:MM|")? ?X ?' + H).exec(G);
if (I) return [I[1], I[2]];
G = G.replace(/^(JOELHO|COTOVELO|CURVA|TE)([^0-9]*)\b(45|90)\b(?! ?MM)/, "$1$2 ");
I = /\bDN ?(\d+)/.exec(G) || /\b(\d+) ?MM\b/.exec(G) || /\b(\d{2,3})\b/.exec(G); return I ? [I[1], ""] : null;
}
function r(F) {
var G = c(), H, I, J, K, L, M;
if ((M = /^(CAIXA SIFONADA|RALO SIFONADO|RALO SECO)\b/.exec(F))) {
if (!/FERRO|INOX|LATAO/.test(F) && (K = /(\d+) ?X ?(\d+)(?: ?X ?(\d+))?/.exec(F))) { I = M[1] === "CAIXA SIFONADA" ? "caixa_sifonada" : M[1] === "RALO SECO" ? "ralo_seco" : "ralo_sifonado"; L = G.pecas.peca[I + "|" + K.slice(1).filter(Boolean).join("x") + "|"]; if (L) return { g: L[0], ref: G.docs[L[1]], como: "lido como " + n[I] + " " + K.slice(1).filter(Boolean).join(" x ") }; }
return null;
}
H = o(F); if (!H) return null; I = p(F, H); if (!I) return null; J = q(F); if (!J) return null;
if (I === "tubo") {
if (H === "ppr") { M = /PN ?(\d+)/.exec(F); if (!M) return null; K = G.tubos["ppr." + M[1]]; } else K = G.tubos[H];
if (!K || K.kgm[J[0]] == null) return null;
M = /\b(\d+(?:,\d+)?) ?M(?:ETROS)?\b/.exec(F); return { tubo: 1, kgm: K.kgm[J[0]], dn: g(J[0]), barra: M ? g(M[1]) : null, ref: K.ref, como: "lido como tubo de " + m[H] + " " + J[0] };
}
var N = G.pecas[H] || {}, O = J[1] && J[1] !== J[0] ? J[1] : ""; L = N[I + "|" + J[0] + "|" + O] || (I === "te" && O ? N["te_reducao|" + J[0] + "|" + O] : null);
return L ? { g: L[0], ref: G.docs[L[1]] + (L[2] ? ", p. " + L[2] : ""), como: "lido como " + (n[I] || I) + " de " + m[H] + " " + J[0] + (O ? " x " + O : "") } : null;
}
function s(F) { return F.toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(" ").filter(Boolean).map(function (G) { return G.length > 3 && G.charAt(G.length - 1) === "s" ? G.slice(0, -1) : G; }).join(" "); }
function t(F) {
var G = " " + s(F) + " ", H = c().nbr, I, J;
for (I = 0; I < H.length; I++) for (J = 0; J < H[I][3].length; J++) if (G.indexOf(" " + s(H[I][3][J]) + " ") >= 0) return { nome: H[I][0], g: H[I][1], ref: H[I][2] };
return null;
}
function u(F, G) { return F.split(/[ ,\/-]+/).slice(0, G).join(" "); }
function v(F) { return f(F.g, F.g % 1 ? 1 : 0) + " kN/m³ (" + F.nome.toLowerCase().replace(/\s*\(([^)]*)\)/g, ", $1") + ")"; }
var w = /^(TABUA|SARRAFO|PONTALETE|CAIBRO|VIGA|VIGOTA|RIPA|RIPAO|PRANCHA|PRANCHAO|BARROTE)\b/;
function x(F) {
F = F || {}; if (!c()) return { motivo: "os dados de peso não carregaram" };
var G = h(F.descricao), H = g(F.quantidade), I = l(F.unidade), J, K, L, M, N, O, P;
if (I.t === "nada" || /^(FRETE|LOCACAO|ALUGUEL|MAO DE OBRA|SERVICO|TAXA|TARIFA)\b/.test(G)) return { semCarga: true };
if (!(H > 0)) return { motivo: "item sem quantidade" };
function Q($, aa, ba, ca) { return { kg: $, m3: aa == null ? null : aa, como: ba, ref: ca || "" }; }
function R() { return /(CAPACIDADE|CARGA|RESISTENCIA)[^0-9]*$/.test(G.slice(0, J.index)); }
var S = "(\\d+(?:[.,]\\d+)?)";
if (I.t === "kg") return Q(H * I.f, null, "a unidade do item já é peso");
if (I.t === "m" && (J = new RegExp(S + " ?KG ?/ ?M(?![0-9A-Z])").exec(G)) && !R()) return Q(H * g(J[1]), null, J[1] + " kg/m, escrito no item");
if (I.t === "m2" && (J = new RegExp(S + " ?KG ?/ ?M2").exec(G)) && !R()) return Q(H * g(J[1]), null, J[1] + " kg/m², escrito no item");
if (I.t === "un" && (J = new RegExp(S + " ?KG CADA\\b").exec(G)) && !R()) return Q(H * I.f * g(J[1]), null, J[1] + " kg por peça, escrito no item");
if (I.t === "un" && I.kg) return Q(H * I.kg, null, f(I.kg, I.kg % 1 ? 1 : 0) + " kg por unidade, escrito na unidade");
if (I.t === "un") {
J = new RegExp("(?:SACO|\\bSC|EMBALAGEM|BALDE|LATA|FRASCO|CARRETEL|PACOTE|BARRICA|GALAO|POTE|BISNAGA|CARTUCHO|BOMBONA)[^0-9]{0,18}" + S + " ?(KG|GRS|GR|G)\\b").exec(G) || (I.embalagem ? new RegExp(S + " ?(KG)\\b").exec(G) : null);
if (J) return Q(H * I.f * g(J[1]) * (J[2] === "KG" ? 1 : 0.001), null, J[1] + (J[2] === "KG" ? " kg" : " g") + " por embalagem, escrito no item");
if (I.embalagem) return { motivo: "falta o peso do saco na descrição (ex.: 50 kg)" };
}
if (I.t === "m3") { K = t(u(G, 4)); return K && !/^(AGUA|ESCAVA|TRANSPORTE|CARGA|ATERRO|REATERRO|DEMOLI|REMOCAO)/.test(G) ? Q(k(H, K.g), H, v(K), K.ref) : { motivo: "a NBR 6120 não traz o peso específico deste material pelo nome escrito" }; }
K = r(G);
if (K && K.tubo) {
var T = I.t === "m" ? H : (I.t === "un" && K.barra > 0 && K.barra <= 12 ? H * I.f * K.barra : 0);
if (T) return Q(T * K.kgm, T * K.dn * K.dn / 1e6, K.como + (I.t === "un" ? ", barra de " + f(K.barra, K.barra % 1 ? 1 : 0) + " m" : ""), K.ref);
if (I.t === "un") return { motivo: "falta o comprimento da barra na descrição (ex.: barra 6 m)" };
}
if (K && K.g && I.t === "un") return Q(H * I.f * K.g / 1000, null, K.como, K.ref);
if (I.t === "un" && (J = /CAIXA D ?'? ?AGUA.*?(\d[\d.]*) ?(L|LITROS?)\b/.exec(G)) && !/FIBRA|POLIESTER|INOX|CONCRETO|TAMPA PARA|TORNEIRA|BOIA/.test(G)) { O = g(J[1].replace(/\./g, "")); N = c().caixas[String(O)]; if (N) return Q(H * N[0] / 1000, H * O / 1000, "caixa de polietileno de " + f(O, 0) + " L com tampa, vazia; ocupa pelo menos o volume dela", N[1]); }
if (/^(VERGALHAO|BARRA DE ACO|ACO CA|FERRO CA|ACO)\b.*\bCA ?-? ?(25|50|60)\b/.test(G) && !/ROSCA/.test(G) && (J = new RegExp(S + " ?MM").exec(G))) {
L = g(J[1]); M = I.t === "m" ? H : ((N = /\b(\d+(?:,\d+)?) ?M\b/.exec(G)) && I.t === "un" ? H * I.f * g(N[1]) : 0);
if (M) return Q(M * Math.PI * L * L / 4e6 * j, null, "barra de aço de " + J[1] + " mm, massa nominal", "ABNT NBR 7480 (7.850 kg/m³)");
return { motivo: "falta o comprimento da barra na descrição (ex.: barra 12 m)" };
}
if (I.t === "m" && w.test(G) && (J = new RegExp(S + " ?(?:CM)? ?X ?" + S + " ?CM").exec(G)) && (K = t(/MISTA|PINUS/.test(G) ? "PINUS" : G.slice(G.indexOf("EM ") + 3))) && K.g < 13) { O = g(J[1]) * g(J[2]) / 1e4 * H; return Q(k(O, K.g), O, "seção " + J[1] + " x " + J[2] + " cm, " + v(K), K.ref); }
if (I.t === "m2" && (J = new RegExp("\\bE ?= ?" + S + " ?(MM|CM)").exec(G) || new RegExp("ESPESSURA(?: DE)? ?" + S + " ?(MM|CM)").exec(G))) {
P = /MADEIRA COMPENSADA|COMPENSADO/.test(G) ? "COMPENSADO DE RESINOSA" : u(G, 6); K = t(P);
if (K && /^(CHAPA|PLACA|PAINEL|VIDRO|GRANITO|MARMORE|PORCELANATO|PISO|OSB|MDF|COMPENSADO)/.test(G) && !/GESSO|TELHA/.test(G)) { O = g(J[1]) / (J[2] === "MM" ? 1000 : 100) * H; return Q(k(O, K.g), O, "espessura de " + J[1] + " " + J[2].toLowerCase() + ", " + v(K), K.ref); }
}
if (I.t === "un" && /^(BLOCO|TIJOLO)\b/.test(G) && (J = new RegExp(S + " ?X ?" + S + " ?X ?" + S + " ?(CM|MM)?").exec(G))) {
L = [g(J[1]), g(J[2]), g(J[3])]; if (J[4] === "MM") L = L.map(function ($) { return $ / 10; }); L.sort(function ($, aa) { return $ - aa; }); O = L[0] * L[1] * L[2] / 1e6; var U = H * I.f, V = J[1] + " x " + J[2] + " x " + J[3];
K = /CELULAR/.test(G) ? t("CONCRETO CELULAR") : /CONCRETO/.test(G) ? t("BLOCO DE CONCRETO") : /MACICO/.test(G) ? t("TIJOLO MACICO") : /CERAMIC/.test(G) && /ESTRUTURAL|VERTICAL/.test(G) ? t("BLOCO CERAMICO") : null;
if (/CONCRETO/.test(G) && !/CELULAR/.test(G)) {
var W = b("Blocos", "./blocos.js"), X = { "14x19x29": "29-inteiro", "14x19x39": "39-inteiro", "19x19x39": "39x19-inteiro" }[L.join("x")], Y = X && W && W.pesoDe ? g(W.pesoDe(X)) : 0;
if (Y > 0) return Q(U * Y, U * O, "bloco inteiro de concreto " + V, "peso do catálogo de blocos do sistema");
}
if (K) return Q(k(U * O, K.g), U * O, "bloco de " + V + " cm, " + v(K), K.ref);
if (/CERAMIC|FUROS|BAIANO/.test(G)) {
var Z = c().parede, _ = Z.cm.indexOf(L[0]); if (_ >= 0) return Q(U * Z.kNm2[_] * 1000 / i * (L[1] + 1) * (L[2] + 1) / 1e4, U * O, "bloco cerâmico de " + V + " cm, pelo peso da parede de " + f(L[0], L[0] % 1 ? 1 : 0) + " cm (inclui a argamassa: um pouco a mais)", Z.ref);
}
}
return { motivo: "a descrição não diz uma peça, um material e uma medida com peso conhecido" };
}
function y(F) {
var G = { n: 0, comPeso: 0, comVolume: 0, kg: 0, m3: 0, itens: [], faltam: [] };
(Array.isArray(F) ? F : []).forEach(function (H) {
if (!H || !d(H.descricao).trim()) return;
var I = x(H); if (I.semCarga) return;
I.descricao = d(H.descricao); I.quantidade = H.quantidade; I.unidade = d(H.unidade); G.n++; G.itens.push(I);
if (I.kg != null) { G.comPeso++; G.kg += I.kg; if (I.m3 != null) { G.comVolume++; G.m3 += I.m3; } } else G.faltam.push(I);
});
return G;
}
function z(F) { return f(F, F < 10 ? 2 : F < 100 ? 1 : 0) + " kg"; }
function A(F) { var G = F * i / 1000; return f(G, G >= 10 ? 1 : G >= 0.1 || G === 0 ? 2 : G >= 0.01 ? 3 : G >= 0.001 ? 4 : 5) + " kN"; }
function B(F) { return z(F) + " (" + A(F) + ")"; }
function C(F) {
if (!F || !F.comPeso) return "";
return (F.comPeso < F.n ? "pelo menos " : "") + B(F.kg) + (F.m3 >= 0.01 ? ", " + f(F.m3, 2) + " m³" : "") + (F.comPeso < F.n ? "; " + F.comPeso + " de " + F.n + " itens com peso conhecido" : "");
}
function D(F) {
if (!F || !F.n) return "";
var G = '<table class="tbl" style="font-size:12px;width:100%"><thead><tr><th>Item</th><th class="num">Peso (kg)</th><th class="num">Peso (kN)</th><th class="num">Volume</th><th>De onde vem</th></tr></thead><tbody>' + F.itens.map(function (H) {
return "<tr><td>" + e(H.descricao) + '</td><td class="num" style="white-space:nowrap">' + (H.kg == null ? "sem peso" : z(H.kg)) + '</td><td class="num" style="white-space:nowrap">' + (H.kg == null ? "" : A(H.kg)) + '</td><td class="num" style="white-space:nowrap">' + (H.m3 == null ? "" : f(H.m3, H.m3 < 0.1 ? 3 : 2) + " m³") + "</td><td>" + e(H.motivo || H.como) + (H.ref ? '<br><span class="muted" style="font-size:11px">' + e(H.ref) + "</span>" : "") + "</td></tr>";
}).join("") + "</tbody></table>";
return G + '<p class="muted" style="font-size:11.5px;margin:6px 0 0">Peso do material, sem embalagem, palete e amarração. O volume conta tubos (na caixa que cada um ocupa), blocos, granel, madeira, chapas e caixas d\'água; conexão, saco e aço não entram nele.</p>';
}
var E = { VERSAO: 1, deItem: x, dePedido: y, frase: C, html: D, peso: B };
a.PesoCarga = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
