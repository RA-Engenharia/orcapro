/*RA:df3258d31c00ea03f8c550ad249643e1:bc5b4943a9d5e5903a9eb98b797447f2*/
(function (a) {
"use strict";
function b(v) { return Array.isArray(v) ? v : []; }
function c(v) { return v == null ? "" : String(v); }
function d(v, w) {
if (a[v]) return a[v];
if (typeof require === "function") { try { return require(w); } catch (x) { } }
return null;
}
function e(v, w) { var x = (+v).toFixed(w == null ? 1 : w); if (x.indexOf(".") >= 0) x = x.replace(/0+$/, "").replace(/\.$/, ""); return x.replace(".", ","); }
var f = {
"hid-tg-grelha": "Grelha de piso para caixa sifonada, ralo e porta-grelha, em áreas de serviço, banheiros e terraços. Escolha o formato e o diâmetro iguais aos da peça onde ela encaixa.",
"hid-tg-tampa-cega": "Tampa sem furos para fechar a caixa sifonada que não deve receber água pelo piso. Escolha o formato e o diâmetro iguais aos da caixa.",
"hid-tg-porta-grelha": "Moldura que se encaixa na caixa sifonada ou no ralo e recebe a grelha. Há modelo redondo e quadrado: confira qual grelha vai nele antes de comprar.",
"hid-tg-ralo-conico": "Ralo de piso com corpo cônico, grelha e saída DN 40 por baixo, para coletar a água do piso. Confira no projeto onde fica o fecho hídrico do ramal.",
"hid-tg-ralo-cilindrico": "Corpo de ralo de piso com saída DN 40 por baixo, vendido sem grelha. Peça a grelha à parte e confira no projeto o fecho hídrico do ramal.",
"hid-tg-ralo-quadrado": "Ralo de piso quadrado com saída lateral DN 40, para quando o ramal corre rente ao piso. Assente a boca no nível do piso acabado, com caimento para o ralo.",
"hid-tg-ralo-articulado": "Ralo de piso com saída DN 40 articulada, que acompanha a direção do tubo, e cesta de limpeza. Confira no projeto o fecho hídrico do ramal.",
"hid-tg-girafacil": "Caixa sifonada com fecho hídrico e corpo giratório, que junta os ramais do banheiro ou da área de serviço antes do esgoto. O giro facilita alinhar os tubos; não use com despejo acima de 45 °C.",
"hid-tg-antiespuma": "Dispositivo que vai dentro da caixa sifonada para segurar a espuma que sobe pela grelha, comum em área de serviço. Confira o diâmetro da caixa antes de comprar.",
"hid-tg-anti-infiltracao": "Anel com aba que envolve a caixa sifonada para a impermeabilização do piso chegar até ela. Cole a manta na aba antes do contrapiso, como o projeto de impermeabilização pedir.",
"hid-tg-luva-fixadores": "Luva com quatro olhais para prender a passagem do tubo na fôrma antes de concretar a laje. O furo já fica pronto, sem quebrar a laje depois.",
"hid-tg-prolongamento-cs": "Trecho de tubo que sobe a boca da caixa sifonada até o piso acabado. Corte na altura certa; o catálogo também aceita o próprio tubo de esgoto DN 100 ou 150.",
"hid-tg-adaptador-linear": "Peça que liga a saída DN 40 do ralo linear à boca da caixa sifonada. Confira o diâmetro da caixa antes de comprar.",
"ele-caixa-enterrada": "Caixa de passagem da rede elétrica no chão, com tampa no nível do piso e fundo de brita para a água escoar, de concreto, tijolo ou bloco. Os eletrodutos entram pelas paredes; a escavação e o reaterro são medidos à parte.",
"ele-caixa-passagem-pvc": "Caixa de passagem de PVC para eletroduto enterrado, com porta-tampa e tampa reforçada no nível do piso. Cada entrada tem adaptador de borracha em degraus, que se corta na bitola do eletroduto, de 3/4\" a 4\".",
"ele-caixa-passagem-parede": "Caixa de passagem de PVC embutida na parede, com tampa aparafusada, onde o cabo da entrada é puxado depois de subir pela parede. A tampa fica à vista e acessível; não cubra com móvel nem com reboco.",
"ele-haste-aterramento": "Haste de aço revestida de cobre cravada no solo, com o grampo que prende o cabo de aterramento. A cabeça fica dentro da caixa de inspeção; a quantidade e o espaçamento das hastes são do projeto.",
"ele-caixa-aterramento": "Caixa redonda em volta da cabeça da haste de aterramento, com tampa no nível do piso, para medir e reapertar o grampo. O fundo é aberto e o furo do cabo é feito na obra.",
"ra-tomada": "Tomada 2P+T de embutir, padrão NBR 14136, com suporte e placa 4×2. Escolha 10 A ou 20 A conforme o aparelho e desligue o circuito antes de instalar.",
"ra-interruptor": "Interruptor de embutir com suporte e placa 4×2 para comandar a iluminação. Escolha o número de teclas e o tipo pelo projeto e desligue o circuito antes de instalar."
};
function g(v) {
return c(v).replace(/\s*\[Gerada do catálogo[^\]]*\]/g, "").replace(/\s*Origem = [^.]*(\.[0-9][^.]*)*\./g, "").replace(/\s{2,}/g, " ").trim();
}
function h(v) { if (!v) return ""; return Object.prototype.hasOwnProperty.call(f, v.id) ? f[v.id] : g(v.descricao); }
function i(v, w) {
var x = b(v && v.tipos).filter(function (y) { return y && c(y.id) === c(w); })[0];
return x || b(v && v.tipos)[0] || null;
}
function j(v, w) {
var x = d("FamFotos", "./famfotos.js"); if (!x || !v) return null;
if (w) return x.doTipo(v, i(v, w));
return x.de(v.id) || x.doTipo(v, i(v, ""));
}
var k = /^hid-tg-(ralo-|girafacil$)/;
var l = /^(Preco|Fonte|Fonte_|Nivel_fonte|Link_|Arquivo_|Edicao_|Pagina_|Origem_|A_conferir|Conferir|Cotas_|Sistemas_RA|Descricao_ficha|Codigo$|Desenho|Redonda|Modelo$|Motivo_|Peca_catalogo|Data_preco|Fabricante$|Linha$|Norma|Material|Peso_kg|Altura_montagem|Tipo_corpo|Codigo_)/;
var m = { "Corrente_A": "Corrente (A)", "Placa_L": "Placa, largura", "Placa_A": "Placa, altura", "Caixa_L": "Caixa, largura", "Caixa_A": "Caixa, altura", "Diametro_mm": "Diâmetro", "Cabo_mm2": "Cabo (mm²)",
"Modulos": "Módulos", "Tensao_nominal": "Tensão nominal", "Condutor_maximo": "Condutor máximo", "Grau_protecao": "Grau de proteção", "Temperatura_trabalho": "Temperatura de trabalho",
"Fecho": "Fecho hídrico", "D_saida": "Diâmetro da saída", "D_entrada": "Diâmetro da entrada", "DN_saida": "DN da saída", "DN_entrada": "DN da entrada", "DN_esgoto": "DN do esgoto", "DN_agua": "DN da água",
"Altura_saida": "Altura da saída", "Altura_entrada": "Altura da entrada", "PG_aba": "Porta-grelha, aba", "PG_boca": "Porta-grelha, boca", "PG_altura": "Porta-grelha, altura", "PG_esp": "Porta-grelha, espessura da aba",
"Grelha_lado": "Grelha, lado ou diâmetro", "Grelha_altura": "Grelha, altura", "Grelha_esp": "Grelha, espessura", "Tampa_esp": "Porta-tampa, altura", "Tampa_lado": "Tampa, lado", "Tampa_aba": "Porta-tampa, lado", "Eixo_bocas": "Eixo das entradas",
"Camada_cobre": "Camada de cobre", "Vazao_L_min": "Vazão (L/min)", "Pressao_min_kPa": "Pressão mínima (kPa)", "Pressao_max_kPa": "Pressão máxima (kPa)", "Pressao_texto": "Pressão", "Prof_bolsa": "Profundidade da bolsa",
"Material": "Material", "Material_descricao": "Composição", "Material_corpo": "Material do corpo", "Material_vedacao": "Material da vedação", "Material_nucleo": "Material do núcleo" };
function n(v) {
return c(v).replace(/\bDiametro\b/g, "Diâmetro").replace(/\bdiametro\b/g, "diâmetro").replace(/\b([Ss])aida\b/g, "$1aída").replace(/\b([Ss])ecao\b/g, "$1eção").replace(/\b([Cc])onexao\b/g, "$1onexão").replace(/\bagua\b/g, "água").replace(/\bProf\b/g, "Profundidade").replace(/\besp\b/g, "espessura").replace(/\bSaliencia\b/g, "Saliência");
}
function o(v) {
var w = c(v.nome); if (Object.prototype.hasOwnProperty.call(m, w)) return m[w];
return n(w.replace(/_mm2$/, " (mm²)").replace(/_mm$/, "").replace(/_kg$/, " (kg)").replace(/_/g, " "));
}
function p(v) { return c(v).replace(/\s*\(cópia sem licença\)/gi, ""); }
function q(v, w) { return v && v[w.nome] != null ? v[w.nome] : w.valor; }
function r(v) { return v.tipoDado === "comprimento" || /_mm$/.test(v.nome); }
function s(v) { return p(n(c(v).replace(/[A-Za-z]+_[A-Za-z_]+/g, function (w) { return m[w] ? m[w].toLowerCase() : w.replace(/_/g, " "); }))).replace(/\(p\.\d+\)/g, "").trim(); }
function t(v, w, x) {
if (!v) return null;
var y = i(v, w), z = d("Familia", "./familia.js"), A = null;
try { A = z && y ? z.avaliar(v, y.id) : null; } catch (S) { A = null; }
var B = (A && A.valores) || (y && y.valores) || {}, C = b(v.parametros);
var D = d("FamFotos", "./famfotos.js"), E = j(v, x ? y && y.id : "");
var F = [], G = [], H = {}, I = [], J = [];
function K(S, T, U) { if (T != null && c(T).trim() !== "") F.push(U ? [S, c(T), U] : [S, c(T)]); }
var L = (z && z.CATEGORIAS) || {};
K("Categoria", L[v.categoria] || v.categoria);
K("Tipo", y && y.nome);
K("Fabricante", B.Fabricante);
K("Linha", B.Linha);
K("Código do fabricante", B.Codigo);
if (y && /^\d{4,6}$/.test(c(y.codigo)) && /^SINAPI/i.test(c(y.fonte))) K("Código SINAPI", y.codigo);
C.forEach(function (S) {
if (/^Material/.test(S.nome)) { var T = q(B, S); if (typeof T === "string") K(o(S), T); }
});
var M = k.test(v.id);
if (B.Norma) K("Norma", B.Norma);
else if (M) K("Norma", "ABNT NBR 5688 (fabricação) e NBR 8160 (instalação)", "Catálogo Tigre de esgoto 2016, p. 38");
if (M) K("Temperatura máxima de trabalho", "45 °C", "Catálogo Tigre de esgoto 2016, p. 38");
if (+B.Peso_kg > 0) { var N = C.filter(function (S) { return S.nome === "Peso_kg"; })[0]; K("Peso", e(B.Peso_kg, 2) + " kg", N && N.formula ? "calculado" : ""); }
C.forEach(function (S) {
if (!S || l.test(S.nome) || S.escopo === "instancia" || S.grupo === "Forma 3D") return;
var T = q(B, S); if (T == null || T === "") return;
if (r(S)) { var U = S.tipoDado === "comprimento" ? T * 1000 : +T; if (U > 0) G.push([o(S), e(U) + " mm", p(S.descricao)]); return; }
var V = S.tipoDado === "simnao" ? (T && T !== "nao" ? "Sim" : "Não") : typeof T === "number" ? e(T, 3) : c(T);
if (typeof T === "number" && T === 0) return;
var W = S.grupo === "RA_Hidro" ? "Hidráulica" : c(S.grupo) || "Dados"; if (!H[W]) { H[W] = []; I.push(W); }
H[W].push([o(S), V, p(S.descricao)]);
});
if (B.Cotas_ficha) G.push(["Cotas publicadas no catálogo", c(B.Cotas_ficha), ""]);
if (B.A_conferir && B.A_conferir !== "nao" && B.Conferir) J.push(s(B.Conferir));
if (B.Cotas_a_conferir) J.push(s(B.Cotas_a_conferir));
var O = d("FamiliaFicha", "./familiaficha.js"), P = null; try { P = O && y ? O.materiais(v, y.id, A) : null; } catch (S) { P = null; }
if (b(P).length) {
H["Materiais"] = P.map(function (S) {
var T = S.densidade ? e(S.densidade, 0) + " kg/m³" : S.gramatura ? e(S.gramatura, 0) + " g/m²" : "";
return [S.pecas.join(", ") || S.uso || "Peça", S.nome + (T ? ", " + T : "") + (S.atacadoPor ? ". Não usar com: " + S.atacadoPor.join(", ") : ""), [S.fonte, S.fonteQuimica].filter(function (U, V, W) { return U && W.indexOf(U) === V; }).join("; ")];
});
if (I.indexOf("Materiais") < 0) I.unshift("Materiais");
}
var Q = d("FamDesenho", "./famdesenho.js"), R = null;
try { R = Q && A ? Q.svg(A, C) : null; } catch (S) { R = null; }
return {
id: v.id, titulo: v.nome, classe: "familia-biblioteca", sistema: null, figura: null,
foto: E ? { src: E.foto, desenho: null, titulo: E.produto } : null,
origem: E ? { texto: D.origem(E), url: E.url || "" } : null,
produtoFoto: E ? E.produto : "",
texto: h(v), ident: F, medidas: null, coef: [], projeto: [], avisos: [],
desenhoSvg: R ? R.svg : "", cotas: R ? R.cotas : [], cortado: !!(R && R.cortado), parametros: G,
grupos: I.map(function (S) { return { nome: S, linhas: H[S] }; }), aConferir: J, tipoId: y ? y.id : ""
};
}
var u = { VERSAO: 1, TEXTOS: f, limpar: g, descricao: h, foto: j, montar: t };
a.FamFicha = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
