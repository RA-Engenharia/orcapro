/*RA:8ce5a5b31c97160cef5f55eeb487b98d:b7fa3c443c0912675f0f78890435a190*/
(function (a) {
"use strict";
function b(N, O) {
if (a[N]) return a[N];
if (typeof require === "function") { try { return require(O); } catch (P) { } }
return null;
}
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidPecas", "./hidpecas.js"); }
function e() { return b("HidFotos", "./hidfotos.js"); }
function f() { return b("HidGaleria", "./hidgaleria.js"); }
function g() { return b("FamAutoria", "./famautoria.js"); }
function h() { return b("HidGeoRealAgua", "./biminstgeoreal-agua.js"); }
function i(N) { return Array.isArray(N) ? N : []; }
function j(N) { return N == null ? "" : String(N); }
function k(N) { var O = Number(N); return N !== null && N !== "" && N !== undefined && isFinite(O) ? O : null; }
function l(N, O) { N = k(N); if (N == null) return "—"; var P = N.toFixed(O == null ? 2 : O).split("."); P[0] = P[0].replace(/\B(?=(\d{3})+(?!\d))/g, "."); return P.join(","); }
function m(N) { return j(N).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function n(N) { return j(N).replace(/^edit:/, ""); }
function o(N, O) { return i(N).filter(function (P) { return P && j(P.id) === O; })[0] || null; }
function p(N, O) { return N && O ? Math.sqrt((N.x - O.x) * (N.x - O.x) + (N.y - O.y) * (N.y - O.y) + (N.z - O.z) * (N.z - O.z)) : Infinity; }
var q = 0.03;
var r = "img/hid-pecas/", s = 256;
function t(N, O, P) {
var Q = n(P), R = (N && N.instalacoes) || {}, S;
if (!Q) return null;
if ((S = o(O && O.conexoes, Q))) return { classe: "conexao", id: Q, obj: S };
if ((S = o(O && O.acessorios, Q))) return { classe: "acessorio", id: Q, obj: S };
if ((S = o(O && O.trechos, Q) || o(R.trechos, Q))) return { classe: "tubo", id: Q, obj: S };
if ((S = o(O && O.pecas, Q) || o(R.pecas, Q))) return { classe: "peca", id: Q, obj: S };
S = o(N && N.familias, Q);
return S && d() && d().familia(S.famId) ? { classe: "familia", id: Q, obj: S } : null;
}
function u(N, O) { return j(N).replace(/x/g, " × ") + (O ? " × " + O : ""); }
function v(N, O) {
var P = e(), Q = N.obj; if (!P) return null;
if (N.classe === "conexao") return P.daPeca({ material: Q.material, tipo: Q.tipo, dn: Q.dn, dn2: Q.dn2 }) || x({ material: Q.material, tipo: Q.tipo });
if (N.classe === "acessorio") return P.daPeca({ tipo: Q.acessorio, variante: Q.variante, dn: Q.dn }) || x({ tipo: Q.acessorio, variante: Q.variante });
if (N.classe === "tubo") return P.daPeca({ material: Q.material, tipo: "tubo", dn: Q.dn }) || x({ material: Q.material, tipo: "tubo" });
if (N.classe === "peca") return P.daPeca({ tipo: Q.peca === "caixa_inspecao" ? "caixa_inspecao" : Q.peca, dn: Q.dn });
var R = (O && O.valores) || {}, S = f(), T = S ? S.foto({ famId: Q.famId, fabricante: R.Fabricante, codigo: R.Codigo }) : null;
if (T && !T.famFoto) return P.daPeca({ familia: Q.famId, dn: R.DN, codigo: R.Codigo, fabricante: R.Fabricante });
var U = b("FamFotos", "./famfotos.js");
return w(U ? U.naTela(Q.famId, Q.tipoId) || null : null);
}
function w(N) {
return N ? { foto: N.foto, desenho: null, titulo: N.produto, cab: [], todas: {}, codigos: {}, dados: [], codigo: null, fabricante: N.fabricante, documento: N.doc, url: N.url, pagina: N.pag } : null;
}
function x(N) { var O = b("FamFotos", "./famfotos.js"); return w(O ? O.daPeca(N) : null); }
function y(N) {
var O = d(), P = N.obj; if (!O) return null;
if (N.classe === "conexao") return O.conexao(P.tipo, P.material, P.dn);
if (N.classe === "acessorio") return O.acessorio(P.acessorio, P.variante, P.dn);
if (N.classe === "tubo") return O.tubo(P.material, P.dn);
if (N.classe === "peca") return O.peca(P.peca, P.dn);
return O.familia(P.famId);
}
var z = { "te passagem direta": "passagem direta", "te saida lateral": "saída lateral", "te saida bilateral": "saída bilateral" };
var A = { "Di": "Diâmetro interno", "UHC": "Unidades de Hunter (UHC)", "Vazão AF": "Vazão, água fria", "Vazão AQ": "Vazão, água quente", "Peso AF": "Peso, água fria", "Peso AQ": "Peso, água quente",
"DN mín. ramal de descarga": "Diâmetro mínimo do ramal de descarga", "DN mín. sub-ramal": "Diâmetro mínimo do sub-ramal", "Pressão máx. de serviço": "Pressão máxima de serviço", "Pressão mín.": "Pressão mínima", "Pressão estática máx.": "Pressão estática máxima" };
function B(N) {
var O = /^(Leq|K) ?(.*)$/.exec(N); if (!O) { var P = N.charAt(0).toUpperCase() + N.slice(1); return A[P] || P; }
var Q = z[O[2]] || "", R = O[1] === "K" ? "Coeficiente K" : "Comprimento equivalente"; return R + (Q ? ", " + Q : "");
}
function C(N) { return j(N).replace(/ · primária$/, "").replace(/ · secundária$/, " (fonte secundária)").replace(/ · /g, ", "); }
function D(N) { var O = j(N.texto).replace(/,00(?=\s|$)/, ""); return /^DN/.test(j(N.rotulo)) && !N.pendente ? "DN " + O.replace(/\s*mm$/, "") : O; }
var E = { te_passagem_direta: "passagem direta", te_saida_lateral: "saída lateral", te_saida_bilateral: "saída bilateral" };
function F(N, O) {
if (O === N) return true;
if (/^te/.test(N)) return /^te_/.test(O);
return /^(reducao|bucha|bucha_longa|luva_reducao)$/.test(N) && /^(reducao|bucha|bucha_longa|luva_reducao)$/.test(O);
}
function G(N) { var O = b("HidHidraulica", "./hidhidraulica.js"); return O && O.mParaKpa ? O.mParaKpa(N) : null; }
function H(N) { var O = G(N); return l(N, 3) + " m" + (O != null ? " (" + l(O, 2) + " kPa)" : ""); }
function I(N, O) {
var P = [], Q = N.obj, R = O && O.sistemas ? O.sistemas : null; if (!R) return P;
var S = (R[Q.sistema] && /^agua/.test(Q.sistema)) ? R[Q.sistema] : null, T = Q.sistema === "esgoto" || Q.sistema === "ventilacao" ? R.esgoto : null;
if (N.classe === "conexao" && S) {
var U = {};
i(S.trechos).forEach(function (Z) {
if (!Z || p(Z.pDe, Q) > q) return;
i(Z.conexoes).forEach(function (_) {
if (!_ || !F(Q.tipo, j(_.tipo)) || U[Z.id + "|" + _.tipo]) return;
U[Z.id + "|" + _.tipo] = 1;
var $ = E[_.tipo] ? " (" + E[_.tipo] + ")" : "";
P.push({ rotulo: "Perda de carga aqui" + $, texto: _.semValorTabelado ? "desprezada (sem valor tabelado)" : H(_.perda_m), valor_m: k(_.perda_m), trecho: j(Z.id), fonte: _.leq_m != null ? "equivale a " + l(_.leq_m, 2) + " m de tubo" : (_.k != null ? "K = " + l(_.k, 2) : "") });
P.push({ rotulo: "Vazão e velocidade" + $, texto: l(Z.vazao_ls, 2) + " L/s · " + l(Z.velocidade_ms, 2) + " m/s", trecho: j(Z.id) });
if (Z.pressaoMontante_kpa != null) P.push({ rotulo: "Pressão neste ponto" + $, texto: l(Z.pressaoMontante_kpa, 1) + " kPa", trecho: j(Z.id) });
if (Z.dn != null && Z.dnModelo != null && Z.dnModelo !== Z.dn) P.push({ rotulo: "DN pelo cálculo" + $, texto: "DN " + Z.dn + " (no modelo está DN " + Z.dnModelo + ")", trecho: j(Z.id), fonte: "os números acima são do DN " + Z.dn });
});
});
return P;
}
if ((N.classe === "tubo" || N.classe === "acessorio") && (S || T)) {
var V = S ? "vazao_ls" : "uhc", W = i((S || T).trechos).filter(function (Z) { return j(Z.id) === N.id; });
if (!W.length) return P;
var X = W.reduce(function (Z, _) { return (k(_[V]) || 0) > (k(Z[V]) || 0) ? _ : Z; });
if (S) {
var Y = W.reduce(function (Z, _) { return Z + (k(_.perda_m) || 0); }, 0);
P.push({ rotulo: "Perda de carga" + (N.classe === "tubo" ? " no trecho" : " aqui"), texto: H(Y), valor_m: Y });
P.push({ rotulo: "Vazão e velocidade", texto: l(X.vazao_ls, 2) + " L/s · " + (X.velocidade_ms == null ? "—" : l(X.velocidade_ms, 2) + " m/s") });
if (X.pressaoJusante_kpa != null) P.push({ rotulo: "Pressão na saída", texto: l(X.pressaoJusante_kpa, 1) + " kPa" });
} else {
P.push({ rotulo: "Unidades de Hunter", texto: X.uhc == null ? "—" : j(X.uhc) });
P.push({ rotulo: "Declividade", texto: X.declividade_pct == null ? "vertical" : l(X.declividade_pct, 2) + " %" + (X.declividadeMin_pct != null ? " (mínima " + l(X.declividadeMin_pct, 1) + " %)" : "") });
}
if (X.dn != null) P.push({ rotulo: "DN pelo cálculo", texto: "DN " + X.dn + (X.dnModelo != null && X.dnModelo !== X.dn ? " (no modelo está DN " + X.dnModelo + ")" : "") });
}
return P;
}
function J(N, O, P, Q, R, S) {
var T = t(N, P, Q), U = c(); if (!T) return null;
var V = T.obj, W = null;
if (T.classe === "familia" && typeof O === "function") { try { W = O(V.famId, V.tipoId, V.inst || {}); } catch (ia) { W = null; } }
var X = y(T), Y = v(T, W), Z = d(), _ = U && U.SISTEMAS ? U.SISTEMAS[V.sistema] : null, $ = U && U.MATERIAIS ? U.MATERIAIS[V.material] : null;
var aa = T.classe === "tubo" ? "Tubo" : (T.classe === "peca" ? ((U && U.PECAS && U.PECAS[V.peca]) || {}).nome || V.peca : (T.classe === "familia" ? (X ? X.identificacao.descricao : V.famId) : V.nome || V.tipo));
var ba = { uid: "edit:" + T.id, id: T.id, classe: T.classe, titulo: aa + (V.dn && T.classe !== "familia" ? " " + (T.classe === "peca" ? "" : "DN ") + u(V.dn, V.dn2) : ""), subtitulo: X ? X.identificacao.descricao : "",
sistema: _ ? { id: V.sistema, nome: _.nome, cor: _.cor } : null, foto: null, figura: null, ident: [], medidas: null, coef: [], projeto: [], avisos: [], origem: null,
props: { classe: T.classe, ficha: X, foto: Y && Y.codigo ? { fabricante: Y.fabricante, codigo: Y.codigo } : null, obj: V, rede: P, valores: (W && W.valores) || {}, famId: V.famId || "", tipoId: V.tipoId || "" } };
if (Y) {
ba.foto = { src: Y.foto, desenho: Y.desenho, titulo: Y.titulo };
ba.origem = { texto: e().origem(Y), url: Y.url || "" };
if (i(Y.cab).length && Object.keys(Y.todas).length) ba.medidas = { cab: Y.cab.map(function (ia) { return j(ia).replace(/\*+$/, ""); }), linhas: Object.keys(Y.todas).map(function (ia) { return { dn: ia, atual: ia === Y.chave, valores: Y.todas[ia], codigo: Y.codigos[ia] || "" }; }) };
ba.dados = i(Y.dados);
} else if (X && X.icone) ba.figura = r + X.icone + "-" + s + ".webp";
function ca(ia, ja) { if (ja != null && ja !== "") ba.ident.push([ia, j(ja)]); }
if (_) ca("Sistema", _.nome);
if ($ && T.classe !== "peca") ca(T.classe === "acessorio" ? "Tubo ligado" : "Material", $.nome);
if (T.classe !== "familia") ca(T.classe === "peca" ? "Tamanho" : "Diâmetro", (T.classe === "peca" ? "" : "DN ") + u(V.dn, V.dn2) + (T.classe === "peca" ? " mm" : ""));
if (T.classe === "tubo") { ca("Comprimento", l(V.comprimento, 2) + " m"); ca("Inclinação", V.inclinacao == null ? "vertical" : l(V.inclinacao, 2) + " %"); }
var da = V.y != null ? V.y : (V.centro ? V.centro.y : null); if (da != null) ca("Altura no modelo", l(da, 2) + " m");
if (Y && Y.codigo) ca("Código " + Y.fabricante, Y.codigo);
if (T.classe === "conexao" && V.tipo === "adaptador" && V.material === "pvc_soldavel" && h() && !h().medidaTigre("adaptador", V.dn)) ca("Medidas do 3D", "ficha Amanco Wavin; a da Tigre está pendente");
if (X) {
var ea = {}, fa = [];
i(X.comercial && X.comercial.fabricante).forEach(function (ia) { if (!ia.codigo || (Y && Y.codigo && j(ia.fabricante) === j(Y.fabricante))) return; if (!ea[ia.fabricante]) { ea[ia.fabricante] = []; fa.push(ia.fabricante); } if (ea[ia.fabricante].indexOf(j(ia.codigo)) < 0) ea[ia.fabricante].push(j(ia.codigo)); });
fa.forEach(function (ia) { ca("Código " + ia, ea[ia].join(", ")); });
var ga = X.identificacao.norma; if (ga && ga.texto) ca("Norma do produto", ga.texto);
var ha = /^(esgoto|ventilacao|pluvial)$/.test(j(V.sistema));
Z.coeficientes(X).forEach(function (ia) { if (ha && /^(Leq|K |perda|premissa)/.test(ia.rotulo)) return; ba.coef.push({ rotulo: B(ia.rotulo), texto: D(ia), fonte: C(ia.fonte), pendente: !!ia.pendente }); });
}
if (g() && T.classe !== "tubo") ca("Família", g().texto(T.classe === "familia" ? g().de({ id: V.famId }) : g().FABRICA));
if (/^(esgoto|ventilacao|pluvial)$/.test(j(V.sistema)) && T.classe === "conexao") ba.avisos.push("Esgoto, ventilação e pluvial escoam por gravidade: a conexão não entra com perda de carga. O que manda é a declividade e o diâmetro.");
ba.projeto = I(T, R);
if (S && ba.projeto.length) { ba.projeto = []; ba.avisos.push("O modelo mudou depois do cálculo: dimensione de novo para ver a perda, a vazão e a pressão desta peça."); }
else
if (!ba.projeto.length && T.classe !== "familia" && T.classe !== "peca" && /^agua/.test(j(V.sistema))) ba.avisos.push(R && R.sistemas ? "Este ponto não entrou no último dimensionamento." : "A perda de carga neste ponto aparece depois de dimensionar a rede.");
return ba;
}
function K(N) { return N.map(function (O) { return "<tr><th>" + m(O[0]) + "</th><td>" + m(O[1]) + (O[2] ? "<small>" + m(O[2]) + "</small>" : "") + "</td></tr>"; }).join(""); }
function L(N, O) {
O = O || {};
var P = "", Q = "", R = "", S = [["ficha", "Ficha técnica"]];
if (N.foto) {
P += '<div class="hfp-foto"><img src="' + m(N.foto.src) + '" alt="' + m(N.titulo) + '"></div>';
if (N.foto.desenho && !N.medidas) P += '<div class="hfp-foto"><img src="' + m(N.foto.desenho) + '" alt="Desenho com as medidas"></div>';
} else if (N.figura) P += '<div class="hfp-foto"><img src="' + m(N.figura) + '" alt="' + m(N.titulo) + '"></div>';
var T = N.origem ? (N.produtoFoto ? '<p class="hfp-origem">Produto da foto: ' + m(N.produtoFoto) + "</p>" : "") + '<p class="hfp-origem">' + (N.origem.url ? '<a href="' + m(N.origem.url) + '" target="_blank" rel="noopener">' + m(N.origem.texto) + "</a>" : m(N.origem.texto)) + "</p>"
: '<p class="hfp-origem' + (N.figura ? "" : " so") + '">' + (N.figura ? "Figura do modelo: não" : "Não") + " há foto deste produto nos catálogos carregados.</p>";
if (N.texto) Q += '<p class="hfp-desc">' + m(N.texto) + "</p>";
if (N.sistema) Q += '<p class="hfp-sis"><i style="background:' + m(N.sistema.cor) + '"></i>' + m(N.sistema.nome) + "</p>";
Q += '<table class="hfp-t">' + K(N.ident.filter(function (Y) { return Y[0] !== "Sistema"; })) + "</table>";
if (N.projeto.length) Q += '<h4>No projeto</h4><table class="hfp-t">' + K(N.projeto.map(function (Y) { return [Y.rotulo, Y.texto, Y.fonte]; })) + "</table>";
if (N.coef.length) Q += '<h4>Hidráulica da peça</h4><table class="hfp-t">' + K(N.coef.map(function (Y) { return [Y.rotulo, Y.texto, Y.fonte]; })) + "</table>";
N.avisos.forEach(function (Y) { Q += '<p class="hfp-aviso">' + m(Y) + "</p>"; });
if (N.medidas) {
S.push(["medidas", "Medidas"]);
R = (N.foto && N.foto.desenho ? '<div class="hfp-foto hfp-des"><img src="' + m(N.foto.desenho) + '" alt="Desenho com as medidas"></div>' : "") +
'<div class="hfp-rol"><table class="hfp-m"><caption>Medidas em milímetros; em destaque, a peça do projeto</caption><thead><tr><th>DN</th>' + N.medidas.cab.map(function (Y) { return "<th>" + m(Y) + "</th>"; }).join("") + "<th>Código</th></tr></thead><tbody>" +
N.medidas.linhas.map(function (Y) { return "<tr" + (Y.atual ? ' class="atual" aria-current="true"' : "") + "><td>" + m(u(Y.dn)) + "</td>" + i(Y.valores).map(function (Z) { return "<td>" + m(Z) + "</td>"; }).join("") + "<td>" + m(Y.codigo) + "</td></tr>"; }).join("") + "</tbody></table></div>" + T;
}
if (i(N.dados).length) Q += "<h4>Dados do fabricante</h4><ul>" + N.dados.map(function (Y) { return "<li>" + m(Y) + "</li>"; }).join("") + "</ul>";
var U = "";
if (N.desenhoSvg || i(N.parametros).length) {
S.push(["desenho", "Desenho cotado"]);
var V = i(N.cotas).filter(function (Y) { return !Y.doCatalogo; }).length;
U = (N.desenhoSvg ? '<div class="hfp-svg">' + N.desenhoSvg + "</div>" : "") +
(V ? '<p class="hfp-nota">"≈" é a medida tirada do nosso desenho 3D, sem cota no catálogo lido: confira na ficha do fabricante.</p>' : "") +
(N.cortado ? '<p class="hfp-nota">Peça comprida: o desenho está interrompido no meio.</p>' : "") +
(i(N.parametros).length ? '<h4>Medidas</h4><table class="hfp-t">' + K(N.parametros) + "</table>" : "") +
(i(N.aConferir).length ? '<h4>A conferir</h4><ul class="hfp-lista">' + N.aConferir.map(function (Y) { return "<li>" + m(Y) + "</li>"; }).join("") + "</ul>" : "");
}
if (O.props) S.splice(1, 0, ["props", "Propriedades"]);
if (O.config) S.push(["config", "Configurações"]);
var W = S.some(function (Y) { return Y[0] === O.aba; }) ? O.aba : "ficha";
function X(Y, Z) { return '<div class="hfp-painel" role="tabpanel" data-hfp-painel="' + Y + '"' + (Y === W ? "" : " hidden") + ">" + Z + "</div>"; }
return '<div class="hfp' + (N.classe === "familia-biblioteca" ? " hfp-bib" : "") + '" data-hfp="' + m(N.id) + '"><div class="hfp-abas" role="tablist">' + S.map(function (Y) { return '<button type="button" role="tab" data-hfp-aba="' + Y[0] + '" aria-selected="' + (Y[0] === W) + '">' + Y[1] + "</button>"; }).join("") + "</div>" +
X("ficha", '<div class="hfp-2"><div class="hfp-fig">' + P + T + '</div><div class="hfp-dados">' + Q + "</div></div>") + (O.props ? X("props", O.props) : "") + (U ? X("desenho", U) : "") + (R ? X("medidas", R) : "") + (O.config ? X("config", '<div class="hfp-cfg">' + O.config + "</div>") : "") + "</div>";
}
var M = { VERSAO: 1, alvo: t, montar: J, html: L };
a.HidFichaPeca = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
