/*RA:6180fffc482a0bd1ec2981c7de9f55b1:fc7b0a8f7cb82a8e1a25c6ae3e0e26bb*/
(function (a) {
"use strict";
var b = "met-tanque-colocar", c = "orcapro:metal:tanques:modelos:v1";
function d() { return a.AcoTanque || null; }
function e() { return a.MetalTanque || null; }
function f() { return a.AcoTanqueMemorial || null; }
function g() { return a.BIM || null; }
function h() { return a.BimPrecisao || null; }
function i() { return a.BimPlano || null; }
function j() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (H) { return false; } }
function k(H, I) { if (H == null || H === "") return I; var J = Number(String(H).replace(",", ".")); return isFinite(J) ? J : I; }
function l(H) { return String(H == null ? "" : H).replace(/[&<>"]/g, function (I) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[I]; }); }
function m(H, I) { I = I == null ? 2 : I; var J = Math.round(k(H, 0) * Math.pow(10, I)) / Math.pow(10, I), K = Math.abs(J).toFixed(I).split("."); return (J < 0 ? "−" : "") + K[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (I ? "," + K[1] : ""); }
function n(H) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(H); } catch (I) {} }
function o(H, I, J) { try { if (a.UI && a.UI.toast) a.UI.toast(H, I || "info", J || 6000); } catch (K) {} }
function p(H, I) { try { var J = a.getComputedStyle(a.document.documentElement).getPropertyValue(H).trim(); if (J) return J; } catch (K) {} return I; }
function q(H) { return H == null ? H : JSON.parse(JSON.stringify(H)); }
function r(H, I) { try { return a.Icones ? a.Icones.get(H, I || 14) : ""; } catch (J) { return ""; } }
var s = [
{ id: "met-tq-novo", rotulo: "Novo\ntanque", icone: "bloco", grande: true, dica: "Tanque metálico calculado: vertical de fundo plano, horizontal sobre selas ou reservatório elevado. Digite o volume: o sistema escolhe diâmetro e altura, os anéis do costado, o teto, os anéis de vento, a ancoragem e os acessórios (API 650, NBR 6123, NR-12). Clique onde fica." },
{ id: "met-tq-modelos", rotulo: "Modelos de\ntanque", icone: "camadas", grande: true, dica: "Tanques prontos já dimensionados (água potável de 5 a 1.000 m³, diesel horizontal 15 e 30 m³, óleo 1.000 e 5.000 m³, elevado de 50 m³ a 15 m) e os seus modelos salvos." },
{ id: "met-tq-editar", rotulo: "Editar\ntanque", icone: "editar", grande: true, dica: "Selecione uma peça do tanque: o assistente abre com os dados dele e refaz no lugar (um Ctrl+Z volta)." },
{ id: "met-tq-calcular", rotulo: "Calcular e\nmemorial", icone: "relatorio", grande: true, dica: "As verificações passo a passo, as decisões do sistema, as cargas na fundação e o quantitativo do tanque selecionado — e o memorial de cálculo para imprimir." }
];
var t = { "met-tq-novo": "novo", "met-tq-modelos": "modelos", "met-tq-editar": "editar", "met-tq-calcular": "calcular" };
function u() {
if (typeof document === "undefined" || document.getElementById("mtq-css")) return;
var H = document.createElement("style"); H.id = "mtq-css";
H.textContent = ".mtq-dlg{display:grid;grid-template-columns:minmax(0,1fr) 360px;gap:16px;align-items:start}" +
".mtq-form{max-height:64vh;overflow:auto;padding-right:6px;display:flex;flex-direction:column;gap:10px}" +
".mtq-grupo{border:1px solid var(--linha);border-radius:10px;padding:10px 12px 12px;background:var(--surface)}" +
".mtq-grupo>h4{margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--texto-fraco)}" +
".mtq-campos{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px 10px}" +
".mtq-campos label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--texto)}.mtq-campos label.mtq-ck{flex-direction:row;align-items:center;gap:6px}" +
".mtq-campos input:not([type=checkbox]),.mtq-campos select{min-height:30px}" +
".mtq-vol{display:flex;gap:8px;align-items:flex-end;flex-wrap:wrap}.mtq-vol label{flex:1;min-width:140px;display:flex;flex-direction:column;gap:3px;font-size:12px}" +
".mtq-lado{display:flex;flex-direction:column;gap:8px;position:sticky;top:0}.mtq-prev{border:1px solid var(--linha);border-radius:10px;background:var(--surface);padding:6px}" +
".mtq-esq{width:100%;height:auto;display:block}.mtq-esq-anel{fill:var(--aco-claro,#5b9bd5);stroke:var(--aco,#4f6275);stroke-width:.8}" +
".mtq-esq-teto{fill:none;stroke:var(--aco,#4f6275);stroke-width:1.4}.mtq-esq-vento{stroke:var(--amarelo,#d99a1e);stroke-width:2}.mtq-esq-nivel{stroke:var(--azul,#2d6a9c);stroke-width:1.2;stroke-dasharray:4 2}" +
".mtq-esq-chao{stroke:var(--texto);stroke-width:1.2}.mtq-esq-torre{stroke:var(--aco,#4f6275);stroke-width:1.2}.mtq-esq-sela{fill:var(--amarelo,#d99a1e)}.mtq-esq-chumb{fill:var(--vermelho,#b42318)}" +
".mtq-esq-rot{fill:var(--texto);font-size:9px;font-family:inherit}.mtq-esq-t{fill:var(--texto);font-size:8px;font-family:inherit}" +
".mtq-chip{display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:600;padding:2px 8px;border-radius:999px;border:1px solid var(--linha)}.mtq-chip.ok{color:var(--verde);border-color:var(--verde)}.mtq-chip.aviso{color:var(--vermelho);border-color:var(--vermelho)}" +
".mtq-num{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.mtq-num div{border:1px solid var(--linha);border-radius:8px;padding:6px;text-align:center;background:var(--surface)}.mtq-num b{display:block;font-size:14px}.mtq-num span{font-size:10px;color:var(--texto-fraco)}" +
".mtq-res{font-size:12px;color:var(--texto);margin:0}.mtq-lst{font-size:11px;color:var(--texto-fraco);margin:0;padding-left:16px;max-height:130px;overflow:auto}" +
".mtq-erro{font-size:12px;color:var(--vermelho);margin:0;min-height:1.2em}.mtq-just{font-size:11px;color:var(--texto-fraco);margin:0}" +
".mtq-mods{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;max-height:64vh;overflow:auto}" +
".mtq-mod{border:1px solid var(--linha);border-radius:10px;padding:8px;background:var(--surface);display:flex;flex-direction:column;gap:4px;cursor:pointer;text-align:left;font:inherit;color:var(--texto)}" +
".mtq-mod:hover,.mtq-mod:focus-visible{border-color:var(--primaria,#2d6a9c);outline:none}.mtq-mod b{font-size:12.5px}.mtq-mod span{font-size:11px;color:var(--texto-fraco)}.mtq-mod svg{width:100%;height:auto}" +
".mtq-tab{width:100%;border-collapse:collapse;font-size:12px}.mtq-tab th,.mtq-tab td{border-bottom:1px solid var(--linha);padding:4px 6px;text-align:left;vertical-align:top}.mtq-tab td.n{text-align:right;white-space:nowrap}" +
".mtq-ok{color:var(--verde);font-weight:600}.mtq-falha{color:var(--vermelho);font-weight:600}.mtq-inf{color:var(--texto-fraco)}" +
"@media (max-width:820px){.mtq-dlg{grid-template-columns:1fr}.mtq-form{max-height:none}.mtq-lado{position:static}}";
document.head.appendChild(H);
}
function v(H) { return Object.keys(H).map(function (I) { return [I, H[I]]; }); }
function w(H) {
var I = d(), J = I ? Object.keys(I.PRODUTOS).map(function (O) { return [O, I.PRODUTOS[O].nome]; }) : [], K = I ? Object.keys(I.ACOS).map(function (O) { return [O, O]; }) : [];
var L = [];
L.push({ t: "Tanque e produto", c: [["tipo", "Tipo", "sel", [["vertical", "Vertical de fundo plano"], ["horizontal", "Horizontal sobre selas"], ["elevado", "Elevado (torre)"]]], ["produto", "Produto", "sel", J], ["G", "Densidade relativa G", "num"], ["nome", "Nome do tanque", "txt"]] });
if (H === "horizontal") L.push({ t: "Geometria", c: [["D", "Diâmetro (m)", "num"], ["L", "Comprimento do costado (m)", "num"], ["anguloSela", "Ângulo da sela", "sel", [["120", "120°"], ["150", "150°"]]], ["bSela", "Largura da sela (m)", "num"], ["alturaSela", "Altura livre sob o tanque (m)", "num"]] });
else {
var M = [["D", "Diâmetro (m)", "num"], ["H", "Altura do costado (m)", "num"], ["bordaLivre", "Borda livre (m)", "num"], ["hMorto", "Fundo morto até a saída (m)", "num"]];
if (H === "elevado") M.push(["alturaTorre", "Altura da torre até o fundo (m)", "num"], ["pilares", "Pilares da torre (o fundo da cuba é dimensionado para 4)", "sel", [["4", "4"]]], ["fckFundacao", "fck do concreto dos blocos da torre (MPa; sem ele a ancoragem dos chumbadores fica A CONFIRMAR)", "num"]);
L.push({ t: "Geometria", c: M });
L.push({ t: "Teto", c: [["teto", "Teto", "sel", I ? v(I.TETOS) : []], ["inclTeto", "Inclinação do teto (°)", "num"], ["raioDomo", "Raio do domo (× D)", "num"]] });
}
L.push({ t: "Material e corrosão", c: [["aco", "Aço do costado", "sel", K], ["CA", "Corrosão no costado (mm)", "num"]].concat(H === "horizontal" ? [["E", "Eficiência da junta", "num"]] : [["CAfundo", "Corrosão no fundo (mm)", "num"]]).concat([["larguraChapa", "Largura da chapa (m)", "num"]]) });
L.push({ t: "Local e vento (NBR 6123)", c: [["vento.lat", "Latitude (°)", "num"], ["vento.lon", "Longitude (°)", "num"], ["vento.v0", "V0 sem endereço (m/s)", "num"],
["vento.categoria", "Terreno (categoria)", "sel", [["I", "I — mar, lago, campo aberto"], ["II", "II — campo com poucos obstáculos"], ["III", "III — sítios, subúrbio afastado"], ["IV", "IV — subúrbio, indústria"], ["V", "V — centro de cidade"]]],
["vento.grupoS3", "Uso (S3)", "sel", function (O) { return a.AcoVento && a.AcoVento.opcoesS3 ? a.AcoVento.opcoesS3(O) : [["20234", "4 — sem ocupação humana (0,95)"]]; }],
["vento.superficie", "Superfície", "sel", [["rugoso", "Com escada e anéis (Ca maior)"], ["liso", "Lisa"]]],
["sismo.zona", "Zona sísmica (NBR 15421)", "sel", [["0", "0 — quase todo o Brasil"], ["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"]]]].concat(H === "vertical" ? [["ancoragem", "Chumbadores", "sel", [["auto", "Quando precisar (o sistema decide)"], ["sempre", "Sempre"], ["nunca", "Nunca"]]], ["fckFundacao", "fck do concreto da fundação (MPa; com chumbadores, sem ele a ancoragem fica A CONFIRMAR)", "num"]] : []) });
var N = [["acessorios.escada", "Acesso", "sel", H === "horizontal" || H === "elevado" ? [["marinheiro", "Escada de marinheiro"], ["nenhuma", "Nenhum"]] : [["auto", "O sistema escolhe"], ["helicoidal", "Escada helicoidal"], ["marinheiro", "Escada de marinheiro"], ["nenhuma", "Nenhum"]]],
["acessorios.plataforma", "Plataforma de topo com guarda-corpo", "check"], ["acessorios.bocaVisitaTeto", "Boca de visita no teto", "check"], ["acessorios.indicadorNivel", "Indicador de nível", "check"]];
if (H !== "horizontal") N.push(["acessorios.guardaCorpoTeto", "Guarda-corpo no teto", "check"], ["acessorios.passarelaAnel", "Passarela em volta no topo (manutenção)", "check"]);
if (H === "vertical") N.push(["acessorios.bocaVisitaCostado", "Boca de visita no costado", "check"]);
L.push({ t: "Acessórios (NR-12)", c: N });
L.push({ t: "Posição", c: [["x0", "X (m)", "num"], ["y0", "Cota (m)", "num"], ["z0", "Z (m)", "num"], ["giro", "Giro (°)", "num"]] });
return L;
}
function x(H, I) { var J = I.split("."), K = H; for (var L = 0; L < J.length; L++) { if (K == null) return null; K = K[J[L]]; } return K; }
function y(H, I, J) { var K = I.split("."), L = H; for (var M = 0; M < K.length - 1; M++) { if (!L[K[M]] || typeof L[K[M]] !== "object") L[K[M]] = {}; L = L[K[M]]; } L[K[K.length - 1]] = J; }
var z = { G: 2, D: 2, H: 2, L: 2, bordaLivre: 2, hMorto: 2, alturaTorre: 2, fckFundacao: 0, inclTeto: 1, raioDomo: 2, CA: 1, CAfundo: 1, E: 2, larguraChapa: 2, bSela: 2, alturaSela: 2, "vento.lat": 5, "vento.lon": 5, "vento.v0": 0, x0: 3, y0: 3, z0: 3, giro: 0 };
function A() {
try {
var H = a.Gestao, I = String((H && H._bimSel) || "geral"), J = JSON.parse(a.localStorage.getItem("orcapro:metal:calc:" + I) || "null");
var K = J && (J.local || (J.est && J.est.local)); if (K && isFinite(k(K.lat, NaN)) && isFinite(k(K.lon, NaN))) return { lat: k(K.lat), lon: k(K.lon), fonte: "local da obra (Cálculo da metálica)" };
} catch (M) {}
try { var L = a.Store && a.Auth && a.Gestao && a.Gestao._bimSel ? a.Store.obter(a.Auth.empresaId(), "obras", a.Gestao._bimSel) : null; if (L && isFinite(k(L.lat, NaN)) && isFinite(k(L.lon, NaN))) return { lat: k(L.lat), lon: k(L.lon), fonte: "endereço da obra" }; } catch (M) {}
return null;
}
function B() { return a.ProblemaCard || null; }
function C(H, I) {
return (H || []).map(function (J) {
return { tipo: J.tipo || "tanque", gravidade: J.critico ? "erro" : "aviso", titulo: J.texto, texto: "", pecas: I && I.pecas ? I.pecas.slice() : [],
solucoes: (J.solucoes || []).map(function (K) { return { id: K.id, texto: K.texto }; }) };
});
}
function D(H, I) { return function (J) { return J && J.id === "fck" && !!(I || H) ? "Informar o fck do concreto da fundação" : false; }; }
function E(H, I) {
var J = B(); if (!H || !H.length) return "";
if (!J) return '<ul class="mtq-lst">' + H.map(function (K) { return '<li class="mtq-falha">' + l(K.texto) + " → " + (K.solucoes || []).map(function (L) { return l(L.texto); }).join("; ") + "</li>"; }).join("") + "</ul>";
return J.lista(C(H, I), { acoes: D(I, true), attrs: 'data-mtq="problemas"' });
}
function F(H, I, J, K, L) {
var M = B(); if (!M || !H || !I || !I.length) return;
M.ligar(H, {
corrigir: function (N, O) {
if (N !== "fck") return;
UI.fecharModal();
L.dialogo(K, J ? { alvo: J } : {});
M.irPara('[data-mtq-c="fckFundacao"]');
},
mostrar: function (N) { UI.fecharModal(); var O = M.mostrarNo3D(N); o(O.selecionou ? "Tanque selecionado no 3D." : "O 3D não está disponível aqui.", O.selecionou ? "ok" : "aviso", 5000); }
});
}
var G = {
SUB: b, COMANDOS: s, CHAVE: c, _n: 0, ultimo: null, ultimoMemorial: null, ultimoResultado: null,
ids: function () { return s.map(function (H) { return H.id; }); },
querEixos: function (H) { return H === b; },
novoId: function () { var H = a.BimMetalUI; if (H && H.novoId) return H.novoId(); this._n++; return "mtq-" + Date.now().toString(36) + "-" + this._n; },
estado: function () { var H = g(), I = H && H.editarEstado ? H.editarEstado() : null; return I ? I.estado : null; },
caixas: function () { var H = this.estado(); return (H && H.caixas) || []; },
selecao: function () { var H = a.BimMetalUI; return H && H.selecao ? H.selecao() : []; },
tanques: function () { return e() ? e().tanques(this.caixas()) : []; },
tanqueSelecionado: function () {
var H = this.selecao().map(String), I = {}; this.caixas().forEach(function (K) { I[String(K.id)] = K; });
var J = H.map(function (K) { return I[K]; }).filter(function (K) { return K && K.tanque; })[0]; if (!J) return null;
return this.tanques().filter(function (K) { return K.id === String(J.tanque); })[0] || null;
},
registrar: function (H) {
if (!j() || !d() || !e()) return false;
var I = this;
H["met-tq-novo"] = function () { try { I.novo(); } catch (L) { o("Tanques: " + (L && L.message ? L.message : L), "erro", 8000); } return true; };
H["met-tq-modelos"] = function () { try { I.modelos(); } catch (L) { o("Tanques: " + (L && L.message ? L.message : L), "erro", 8000); } return true; };
H["met-tq-editar"] = function () { try { I.editar(); } catch (L) { o("Tanques: " + (L && L.message ? L.message : L), "erro", 8000); } return true; };
H["met-tq-calcular"] = function () { try { I.calcular(); } catch (L) { o("Tanques: " + (L && L.message ? L.message : L), "erro", 8000); } return true; };
try { var J = a.BimBarraOpcoes; if (J && J.declarar) J.declarar(b, { rotulo: "Tanque", traco: false }); } catch (L) {}
try { var K = a.DicaRica; if (K && K.item && K.registrar) Object.keys(t).forEach(function (L) { K.item("tanque-" + t[L], e().dica(t[L])); K.registrar(L, "tanque-" + t[L]); }); } catch (L) {}
return true;
},
novo: function () {
var H = this._ultimoPar ? q(this._ultimoPar) : d().padrao("vertical"), I = A();
if (I) { H.vento = H.vento || {}; H.vento.lat = I.lat; H.vento.lon = I.lon; }
H.y0 = this.cota(); H.nome = "";
return this.dialogo(H, {});
},
editar: function () {
var H = this.tanqueSelecionado();
if (!H || !H.info || !H.info.par) { var I = "Editar tanque: selecione uma peça de um tanque criado pelo grupo Tanques (anel, teto, escada…)."; n(I); o(I, "aviso", 8000); return false; }
return this.dialogo(e().parParaRefazer(H), { alvo: H });
},
_dlg: null,
dialogo: function (H, I) {
var J = d(); if (!J || !a.UI) return false;
u(); I = I || {};
var K = this, L = I.alvo || null, M = J.normalizar(H), N = w(M.tipo);
var O = '<div class="mtq-dlg" data-modal-largo data-mtq="dlg"><div class="mtq-form">';
O += '<div class="mtq-grupo"><h4>Volume</h4><div class="mtq-vol"><label><span>Volume útil desejado (m³)</span><input data-mtq-c="_volume" inputmode="decimal" value="' + l(I.volume ? m(I.volume, 1) : "") + '" placeholder="ex.: 100"></label>' +
'<button type="button" class="btn" data-mtq="dimensionar">' + r("calculadora") + "Dimensionar pelo volume</button></div><p class=\"mtq-just\" data-mtq=\"just\">" + l(I.justificativa || "O sistema testa as alturas possíveis (anéis de chapa) e fica com o diâmetro e a altura de menor peso de aço que atendem.") + "</p></div>";
N.forEach(function (T) {
O += '<div class="mtq-grupo"><h4>' + l(T.t) + '</h4><div class="mtq-campos">';
T.c.forEach(function (U) {
var V = U[0], W = x(M, V), X = U[2] === "check";
O += "<label" + (X ? ' class="mtq-ck"' : "") + ">" + (X ? "" : "<span>" + l(U[1]) + "</span>");
if (U[2] === "sel") O += '<select data-mtq-c="' + V + '">' + (typeof U[3] === "function" ? U[3](W) : U[3]).map(function (Y) { return '<option value="' + l(Y[0]) + '"' + (String(Y[0]) === String(W) ? " selected" : "") + ">" + l(Y[1]) + "</option>"; }).join("") + "</select>";
else if (X) O += '<input type="checkbox" data-mtq-c="' + V + '"' + (W !== false && W !== 0 && W != null ? " checked" : "") + "><span>" + l(U[1]) + "</span>";
else if (U[2] === "txt") O += '<input data-mtq-c="' + V + '" value="' + l(W == null ? "" : W) + '">';
else O += '<input data-mtq-c="' + V + '" inputmode="decimal" value="' + l(W == null || W === "" ? "" : m(W, z[V] != null ? z[V] : 2)) + '">';
O += "</label>";
});
O += "</div></div>";
});
O += '</div><div class="mtq-lado"><div class="mtq-prev" data-mtq="previa"></div><div data-mtq="chip"></div><div class="mtq-num" data-mtq="nums"></div><p class="mtq-res" data-mtq="resumo"></p><p class="mtq-erro" data-mtq="erro" role="alert"></p><ul class="mtq-lst" data-mtq="decisoes"></ul><ul class="mtq-lst" data-mtq="avisos"></ul>' +
'<p class="muted mtq-just">Cálculo pela API 650 (costado, fundo, teto, estabilidade), NBR 6123 (vento) e NR-12 (acessos). O que não é verificado aparece no memorial como "não verificado".</p></div></div>';
var P = [];
if (L) P.push({ texto: "Atualizar no lugar", classe: "primary", onClick: function () { K._confirmar("atualizar"); } });
else { P.push({ texto: "Posicionar no modelo", classe: "primary", onClick: function () { K._confirmar("posicionar"); } }); P.push({ texto: "Criar nas coordenadas", onClick: function () { K._confirmar("coordenadas"); } }); }
P.push({ texto: "Salvar como meu modelo", onClick: function () { K.salvarDoDialogo(); } });
P.push({ texto: "Memorial", onClick: function () { var T = K.lerDialogo(), U = T ? d().calcular(T) : null; if (U && U.ok) K.memorial(U); else K._erro(U ? U.motivo : "Dados incompletos."); } });
P.push({ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); K._dlg = null; } });
UI.modal(L ? "Editar tanque (" + L.n + " peças)" : "Novo tanque", O, P);
var Q = document.querySelector('[data-mtq="dlg"]');
this._dlg = { alvo: L, par: M, raiz: Q, tipo: M.tipo };
var R = null;
if (Q) {
Q.addEventListener("input", function (T) { if (T.target && T.target.getAttribute("data-mtq-c") === "_volume") return; clearTimeout(R); R = setTimeout(function () { K.previaDialogo(); }, 200); });
Q.addEventListener("change", function (T) {
var U = T.target && T.target.getAttribute("data-mtq-c");
if (U === "tipo") { var V = K.lerDialogo(), W = d().padrao(T.target.value); W.produto = T.target.value === "vertical" ? V.produto : d().padrao(T.target.value).produto; W.vento = V.vento; ["x0", "y0", "z0", "giro"].forEach(function (Z) { W[Z] = V[Z]; }); UI.fecharModal(); K._dlg = null; K.dialogo(W, { alvo: L }); return; }
if (U === "produto") { var X = d().PRODUTOS[T.target.value]; var Y = Q.querySelector('[data-mtq-c="G"]'); if (X && Y) Y.value = m(X.G, 2); }
if (U === "_volume") return;
K.previaDialogo();
});
var S = Q.querySelector('[data-mtq="dimensionar"]'); if (S) S.addEventListener("click", function () { K.dimensionarDialogo(); });
}
this.previaDialogo();
return true;
},
lerDialogo: function () {
var H = this._dlg; if (!H || !H.raiz) return null;
var I = q(H.par), J = H.raiz;
[].slice.call(J.querySelectorAll("[data-mtq-c]")).forEach(function (K) {
var L = K.getAttribute("data-mtq-c"); if (L.charAt(0) === "_") return;
if (K.type === "checkbox") { y(I, L, !!K.checked); return; }
if (K.tagName === "SELECT") { var M = K.value; y(I, L, /^(pilares|anguloSela|vento\.grupoS3|sismo\.zona)$/.test(L) ? k(M, 0) : M); return; }
if (L === "nome") { y(I, L, String(K.value || "").trim()); return; }
var N = k(K.value, NaN); y(I, L, isFinite(N) ? N : null);
});
if (I.vento && (I.vento.lat == null || I.vento.lon == null)) { I.vento.lat = null; I.vento.lon = null; }
return I;
},
_erro: function (H) { var I = this._dlg, J = I && I.raiz ? I.raiz.querySelector('[data-mtq="erro"]') : null; if (J) J.textContent = H || ""; },
previaDialogo: function () {
var H = this._dlg, I = d(), J = e(); if (!H || !I || !H.raiz || !H.raiz.isConnected) return null;
var K = this.lerDialogo(), L = I.calcular(K), M = function (Q) { return H.raiz.querySelector('[data-mtq="' + Q + '"]'); };
H.r = L;
if (!L.ok) { M("erro").textContent = L.motivo; M("previa").innerHTML = ""; M("nums").innerHTML = ""; M("resumo").textContent = ""; M("chip").innerHTML = ""; M("decisoes").innerHTML = ""; M("avisos").innerHTML = ""; return L; }
M("erro").textContent = "";
M("previa").innerHTML = J.esquema(L);
var N = L.quantitativo, O = L.falhas + L.problemas.length;
M("chip").innerHTML = L.aprovado ? '<span class="mtq-chip ok" data-mtq="situacao">' + r("check", 12) + "Verificações atendem</span>" : '<span class="mtq-chip aviso" data-mtq="situacao">Não aprovado — ' + O + " pendência(s) de cálculo</span>";
var P = L.costado && L.costado.aneis ? L.costado.aneis : [];
M("nums").innerHTML = "<div><b>" + m(N.volumeUtil, 1) + "</b><span>m³ úteis</span></div><div><b>" + m(N.pesos.total, 0) + "</b><span>kg de aço</span></div><div><b>" + (P.length ? m(P[0].t, 1) + (P.length > 1 ? "–" + m(P[P.length - 1].t, 1) : "") : "—") + "</b><span>mm no costado</span></div>";
M("resumo").textContent = L.resumo;
M("decisoes").innerHTML = L.decisoes.slice(0, 5).map(function (Q) { return "<li><b>" + l(Q.tema) + ":</b> " + l(Q.decisao) + "</li>"; }).join("");
M("avisos").innerHTML = L.problemas.map(function (Q) { return '<li class="mtq-falha">' + l(Q.texto) + "</li>"; }).concat(L.avisos.slice(0, 4).map(function (Q) { return "<li>" + l(Q) + "</li>"; })).join("");
return L;
},
dimensionarDialogo: function () {
var H = this._dlg, I = d(); if (!H || !I) return null;
var J = H.raiz.querySelector('[data-mtq-c="_volume"]'), K = k(J && J.value, NaN), L = this.lerDialogo();
if (!(K > 0)) { this._erro("Digite o volume útil desejado (m³) para dimensionar."); return null; }
if (L.tipo === "horizontal") {
var M = Math.max(1.0, Math.min(4.2, Math.round(Math.pow(4 * K / 0.95 / (Math.PI * 2.4), 1 / 3) * 20) / 20)), N = Math.round(K / 0.95 / (Math.PI * M * M / 4) * 20 + 0.999) / 20;
L.D = M; L.L = N; H.par = L; UI.fecharModal(); this._dlg = null;
return this.dialogo(L, { alvo: H.alvo, volume: K, justificativa: "Horizontal: Ø " + m(M, 2) + " × " + m(N, 2) + " m (L/D ≈ 2,4 — cabe no transporte e as selas ficam a A ≤ R/2)." });
}
var O = I.dimensionar(K, L);
if (!O.ok) { this._erro(O.motivo); return O; }
var P = O.par; ["x0", "y0", "z0", "giro", "nome"].forEach(function (Q) { P[Q] = L[Q]; });
UI.fecharModal(); this._dlg = null;
this.dialogo(P, { alvo: H.alvo, volume: K, justificativa: O.justificativa });
return O;
},
_confirmar: function (H) {
var I = this._dlg, J = d(); if (!I || !J) return false;
var K = this.lerDialogo(), L = J.validar(K);
if (L) { this._erro(L); return false; }
this._ultimoPar = q(K);
UI.fecharModal();
var M = I.alvo; this._dlg = null;
if (H === "atualizar") return this.colocar(K, M);
if (H === "coordenadas") return this.colocar(K, null);
return this.posicionar(K);
},
meusModelos: function () { try { var H = JSON.parse(a.localStorage.getItem(c) || "[]"); return Array.isArray(H) ? H.filter(function (I) { return I && I.id && I.par; }) : []; } catch (I) { return []; } },
salvarModelo: function (H, I) {
var J = this.meusModelos(), K = "meu-" + Date.now().toString(36), L = q(I); ["x0", "y0", "z0", "giro"].forEach(function (M) { delete L[M]; }); L.nome = H;
J.push({ id: K, nome: String(H).slice(0, 80), par: L, em: new Date().toISOString() });
try { a.localStorage.setItem(c, JSON.stringify(J.slice(-60))); } catch (M) { o("Não deu para salvar o modelo neste navegador (armazenamento cheio ou bloqueado).", "erro", 8000); return null; }
return K;
},
apagarModelo: function (H) { var I = this.meusModelos().filter(function (J) { return J.id !== H; }); try { a.localStorage.setItem(c, JSON.stringify(I)); } catch (J) {} return I.length; },
salvarDoDialogo: function () {
var H = this.lerDialogo(), I = d(); if (!H) return null;
var J = I.validar(H); if (J) { this._erro(J); return null; }
var K = H.nome || (I.TIPOS[H.tipo].rotulo + " Ø " + m(H.D, 2) + (H.tipo === "horizontal" ? " × " + m(H.L, 2) : " × " + m(H.H, 2)) + " m");
var L = this.salvarModelo(K, H); if (L) { o("Modelo salvo: " + K + ". Ele aparece em Modelos de tanque.", "ok", 6000); n("Modelo de tanque salvo: " + K); }
return L;
},
modelos: function () {
var H = d(), I = e(), J = this; if (!H || !I || !a.UI) return false;
u();
var K = H.modelos(), L = this.meusModelos();
function M(P, Q) {
var R = H.calcular(P.par), S = R.ok ? I.esquema(R) : "";
return '<button type="button" class="mtq-mod" data-mtq-mod="' + l(P.id) + '"' + (Q ? ' data-mtq-meu="1"' : "") + ">" + S + "<b>" + l(P.nome) + "</b><span>" + l(R.ok ? R.resumo : R.motivo) + "</span>" + (Q ? '<span data-mtq-apagar="' + l(P.id) + '" role="button" tabindex="0" style="color:var(--vermelho)">' + r("lixeira", 12) + "apagar</span>" : "") + "</button>";
}
var N = '<div data-mtq="modelos"><p class="mtq-just">Os prontos são dimensionados pelo próprio sistema (relação H/D de menor peso). Clique para abrir no assistente, ajustar e posicionar.</p>' +
(L.length ? "<h4>Meus modelos</h4><div class=\"mtq-mods\">" + L.map(function (P) { return M(P, true); }).join("") + "</div><h4>Modelos prontos</h4>" : "") +
'<div class="mtq-mods">' + K.map(function (P) { return M(P, false); }).join("") + "</div></div>";
UI.modal("Modelos de tanque", N, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
var O = document.querySelector('[data-mtq="modelos"]');
if (O) O.addEventListener("click", function (P) {
var Q = P.target.closest ? P.target.closest("[data-mtq-apagar]") : null;
if (Q) { P.stopPropagation(); J.apagarModelo(Q.getAttribute("data-mtq-apagar")); UI.fecharModal(); J.modelos(); return; }
var R = P.target.closest ? P.target.closest("[data-mtq-mod]") : null; if (!R) return;
var S = R.getAttribute("data-mtq-mod"), T = R.getAttribute("data-mtq-meu") ? J.meusModelos().filter(function (W) { return W.id === S; })[0] : H.modelo(S);
if (!T) return;
var U = q(T.par), V = A(); if (V) { U.vento = U.vento || {}; U.vento.lat = V.lat; U.vento.lon = V.lon; }
U.y0 = J.cota(); UI.fecharModal();
J.dialogo(U, { volume: T.volume, justificativa: T.justificativa || "" });
});
return true;
},
calcular: function () {
var H = d(); if (!H || !a.UI) return false;
u();
var I = this.tanqueSelecionado(), J = I && I.info ? e().parParaRefazer(I) : (this.ultimo && this.ultimo.par ? this.ultimo.par : null);
if (!J) { var K = "Calcular e memorial: selecione uma peça de um tanque (ou crie um em Novo tanque)."; n(K); o(K, "aviso", 8000); return false; }
var L = H.calcular(J), M = this; this.ultimoResultado = L;
if (!L.ok) { o("Tanque: " + L.motivo, "erro", 8000); return false; }
var N = L.verificacoes.map(function (S) { return "<tr><td>" + l(S.nome) + '<div class="mtq-inf">' + l(S.item) + '</div></td><td class="n">' + (S.info ? "—" : m(S.razao, 3)) + "</td><td>" + (S.info ? '<span class="mtq-inf">informativo</span>' : (S.ok ? '<span class="mtq-ok">atende</span>' : '<span class="mtq-falha">não atende</span>')) + "</td></tr>"; }).join("");
var O = L.quantitativo, P = L.fundacao || {};
var Q = '<div data-mtq="resultado" style="max-height:66vh;overflow:auto">' + e().esquema(L) + "<p>" + l(L.resumo) + "</p>" +
E(L.problemas, I) +
'<h4>Verificações</h4><table class="mtq-tab"><thead><tr><th>Verificação</th><th>Razão</th><th>Situação</th></tr></thead><tbody>' + N + "</tbody></table>" +
"<h4>Decisões do sistema</h4><ul class=\"mtq-lst\" style=\"max-height:none\">" + L.decisoes.map(function (S) { return "<li><b>" + l(S.tema) + ":</b> " + l(S.decisao) + " — " + l(S.motivo) + "</li>"; }).join("") + "</ul>" +
"<h4>Cargas na fundação (características)</h4><p class=\"mtq-res\">" + (P.G && P.G.linha != null ? "Peso próprio " + m(P.G.linha, 2) + " kN/m no anel; " : "") + (P.L && P.L.pressao != null ? "líquido " + m(P.L.pressao, 1) + " kPa; teste " + m(P.T.pressao, 1) + " kPa; " : "") + (P.W ? "vento M = " + m(P.W.M, 1) + " kN·m, V = " + m(P.W.V, 1) + " kN" : "") + (P.porPilar ? "; por pilar: " + m(P.porPilar.compressao, 1) + " kN de compressão, " + m(P.porPilar.tracao, 1) + " kN de tração" : "") + (P.porSela ? "; por sela: " + m(P.porSela.vertical, 1) + " kN" : "") + ".</p>" +
"<h4>Quantitativo</h4><p class=\"mtq-res\">" + m(O.volumeUtil, 1) + " m³ úteis · " + m(O.pesos.total, 0) + " kg de aço · solda " + m(O.soldaTotal, 0) + " m · pintura interna " + m(O.pinturaInterna, 0) + " m² e externa " + m(O.pinturaExterna, 0) + " m²</p>" +
"<h4>Não verificado</h4><ul class=\"mtq-lst\" style=\"max-height:none\">" + L.naoVerificado.map(function (S) { return "<li>" + l(S) + "</li>"; }).join("") + "</ul></div>";
var R = UI.modal("Cálculo do tanque", Q, [{ texto: "Abrir memorial", classe: "primary", onClick: function () { M.memorial(L); } }, { texto: "Folha do tanque (PDF)", onClick: function () { M.folhaPdf(L); } }, { texto: "Verificações NativBIM", onClick: function () { UI.fecharModal(); M.verificacoesNativ(L); } }, { texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
F(R, L.problemas, I, J, M);
return L;
},
verificacoesNativ: function (H) {
var I = this; H = H || this.ultimoResultado; if (!a.MetalNativUI || !H || !H.ok) return null;
return a.MetalNativUI.abrir("tanque", { resultado: function () { return H; }, completo: function () { I.memorial(H); } });
},
folhaPdf: function (H) {
var I = e(); if (!H || !H.ok || !I || !I.folha) { o("A folha sai de um cálculo de tanque que fechou.", "aviso"); return null; }
var J = {}, K = null; try { if (a.Empresa && Empresa.dados) J = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) K = Empresa.logo(); } catch (P) {}
var L = {}; try { L = (a.Store && a.Auth && a.Gestao && a.Gestao._bimSel ? a.Store.obter(a.Auth.empresaId(), "obras", a.Gestao._bimSel) : null) || {}; } catch (P) {}
var M = I.folha(H, { obra: L.nome || "", empresa: J.nome || J.razaoSocial || "", responsavel: J.responsavel || "", registro: J.crea || "", logo: K });
if (!M || !M.ok) { o("Folha do tanque: " + ((M && M.motivo) || "falhou"), "erro", 8000); return M; }
var N = I.pdfFolha(M, "Tanque"); this.ultimaFolha = { folhas: M.folhas.length, numero: M.folhas[0].numero, bytes: N ? N.length : 0, svg: M.folhas[0].svg.length, avisos: M.avisos.length };
var O = a.BimMetalUI; if (N && O && O.baixar) O.baixar((L.nome ? String(L.nome).replace(/[^\w.-]+/g, "-") + "-" : "") + "folha-tanque.pdf", N, "application/pdf");
o("Folha do tanque no Padrão RA (" + M.folhas[0].numero + ") baixada em PDF." + (M.avisos.length ? " Avisos: " + M.avisos.join("; ") : ""), M.avisos.length ? "aviso" : "ok", 7000);
return M;
},
memorial: function (H) {
var I = f(); if (!H || !H.ok || !I) { o("O memorial sai de um cálculo de tanque que fechou.", "aviso"); return null; }
var J = {}, K = null; try { if (a.Empresa && Empresa.dados) J = Empresa.dados() || {}; if (a.Empresa && Empresa.logo) K = Empresa.logo(); } catch (Q) {}
var L = {}; try { L = (a.Store && a.Auth && a.Gestao && a.Gestao._bimSel ? a.Store.obter(a.Auth.empresaId(), "obras", a.Gestao._bimSel) : null) || {}; } catch (Q) {}
var M = I.gerar(H, { obra: { nome: L.nome, endereco: L.endereco, cidade: L.cidade, cliente: L.cliente }, empresa: { nome: J.nome || J.razaoSocial, cnpj: J.cnpj, logoDataUrl: K }, responsavel: { nome: J.responsavel, titulo: J.titulo, crea: J.crea } });
if (M && M.ok && a.UnidadesMemorial) M.html = UnidadesMemorial.preparar(M.html);
this.ultimoMemorial = M && M.ok ? { titulo: M.titulo, secoes: M.secoes.length, bytes: M.html.length, avisos: M.avisos.length } : null;
if (!M || !M.ok) { o("Memorial: " + ((M && M.motivo) || "falhou"), "erro"); return M; }
if (a.TesteModulo && TesteModulo.marcarHtml) { var N = TesteModulo.marcarHtml(M.html, "modela:metalica"); if (N == null) return M; M.html = N; }
var O = null; try { O = a.open("", "_blank"); } catch (Q) { O = null; }
if (O && O.document) { O.document.open(); O.document.write(M.html); O.document.close(); o("Memorial aberto em outra aba: imprima ou salve em PDF (Ctrl+P).", "ok", 7000); }
else { var P = a.BimMetalUI; if (P && P.baixar) P.baixar("memorial-tanque.html", M.html, "text/html"); o("Memorial baixado (.html).", "ok", 6000); }
return M;
},
cota: function () {
try { var H = i(), I = H && H.ativo ? H.ativo() : null; if (I && I.horizontal) return I.o[1]; } catch (M) {}
try { var J = a.BimArqUI, K = J && J.nivelAtivo ? J.nivelAtivo() : null; if (K && isFinite(+K.elevacao)) return +K.elevacao; } catch (M) {}
var L = g(); try { return L && L.editarBase ? L.editarBase() : 0; } catch (M) { return 0; }
},
_pos: null,
posicionar: function (H) {
var I = g(); if (!I || !I.editarArmar) { o("Abra o modelo 3D para posicionar.", "aviso"); return false; }
this._pos = { par: q(H) };
var J = I.editarArmar(b);
if (J === false) { this._pos = null; return false; }
this._dica(); return true;
},
_dica: function () { var H = this._pos; if (!H) return ""; var I = "Tanque: clique onde fica o CENTRO da base (encaixa nos eixos e nas pontas). Espaço gira 90° (" + m(H.par.giro, 0) + "°), Esc cancela — no 3D ou na planta."; n(I); if (this._3d && this._3d.hint) this._3d.hint(I); return I; },
ponto: function (H) {
var I = this._pos; if (!I) return false;
I.par.x0 = Math.round(H[0] * 1e4) / 1e4; I.par.y0 = Math.round(H[1] * 1e4) / 1e4; I.par.z0 = Math.round(H[2] * 1e4) / 1e4;
this._pos = null;
var J = g(); try { if (J && J.editarArmar) J.editarArmar(null); } catch (K) {}
return this.colocar(I.par, null);
},
girar: function () { var H = this._pos; if (!H) return false; H.par.giro = ((Math.round(k(H.par.giro, 0) / 90) * 90 + 90) % 360); this._dica(); if (this._3d) this._3d.redesenhar(); return true; },
cancelar: function () { if (this._pos) { this._pos = null; n("Tanque: posicionamento cancelado."); } },
colocar: function (H, I) {
var J = e(), K = this; if (!J) return null;
if (I && I.info && I.info.par) ["x0", "y0", "z0"].forEach(function (P) { if (H[P] == null) H[P] = I.info.par[P]; });
var L = J.gerar(H, function () { return K.novoId(); });
if (!L.ok) { o("Tanque: " + L.motivo, "aviso", 9000); n(L.motivo); return L; }
var M = I ? I.id : "tanque-" + this.novoId();
J.identidade(L, M, { par: L.par, em: new Date().toISOString() }, I);
var N = g();
if (!N || !N.editarLote || !N.editarLote(L.op)) { o("O editor recusou o tanque.", "erro"); L.ok = false; return L; }
this.ultimo = { tanqueId: M, resumo: L.resumo, n: L.pecas.length, massa: L.massa, par: q(L.par), atualizou: !!I, aprovado: L.resultado.aprovado };
var O = (I ? "Atualizado no lugar — " : "") + L.resumo + " Ctrl+Z desfaz.";
n(O); o(O, L.resultado.aprovado ? "ok" : "aviso", 9000);
this.enquadrar(L);
return L;
},
enquadrar: function (H) {
var I = g(); if (!I || !I.olharPara || !H) return false;
var J = [Infinity, Infinity, Infinity], K = [-Infinity, -Infinity, -Infinity];
H.pecas.forEach(function (R) { [R.cx, R.cy, R.cz].forEach(function (S, T) { S = Number(S); if (isFinite(S)) { J[T] = Math.min(J[T], S); K[T] = Math.max(K[T], S); } }); });
if (!isFinite(J[0])) return false;
var L = I.cameraAtual ? I.cameraAtual() : null, M = L && L.fov > 0 ? L.fov : 50, N = K[0] - J[0], O = K[1] - J[1], P = K[2] - J[2], Q = Math.max(Math.sqrt(N * N + O * O + P * P) / 2, 1);
try { I.olharPara([(J[0] + K[0]) / 2, (J[1] + K[1]) / 2, (J[2] + K[2]) / 2], Q / Math.sin(M * Math.PI / 360) * 1.2); return true; } catch (R) { return false; }
},
montar3d: function (H) {
if (!H || !H.THREE || !H.scene) return null;
var I = this, J = H.THREE, K = H.edit, L = { t: 0, cur: null, geoPr: null, geoSt: null };
var M = new J.Group(); M.name = "metal-tanque-previa"; H.scene.add(M);
function N() { return j() && K.on && K.sub === b && !!I._pos && H.S.alive !== false; }
function O() { M.children.slice().forEach(function (U) { M.remove(U); if (U.geometry) U.geometry.dispose(); if (U.material) U.material.dispose(); }); }
function P(U, V) { var W = new J.Color(); try { W.set(p(U, V)); } catch (X) { W.set(V); } return W; }
function Q() {
var U = I.estado() || { caixas: [] };
if (!L.geoPr || L.geoSt !== U) { L.geoSt = U; L.geoPr = h() ? h().geometria(U, { eixos: true, excluir: (U.caixas || []).filter(function (V) { return V.tipo === "metal"; }).map(function (V) { return V.id; }) }) : null; }
return L.geoPr;
}
function R(U) {
var V = i(), W = H.raio(U.clientX, U.clientY); if (!W || !V) return null;
var X = I.cota(), Y = { o: [0, X, 0], u: [1, 0, 0], v: [0, 0, -1], n: [0, 1, 0], horizontal: true, y: X };
var Z = V.pontoNoPlano(W, Y); if (!Z) return null;
var _ = null, $ = a.BimBarraOpcoes, aa = function (da) { return !$ || !$.snapLigado || $.snapLigado(da); };
if (h() && aa(null)) {
var ba = V.pontoNoPlano(H.raio(U.clientX + 14, U.clientY), Y), ca = ba ? Math.max(0.005, Math.min(2, Math.sqrt(Math.pow(ba[0] - Z[0], 2) + Math.pow(ba[2] - Z[2], 2)))) : 0.2;
_ = h().snap({ x: Z[0], z: Z[2] }, Q(), { tol: ca, tipos: { fim: aa("fim"), intersecao: aa("intersecao"), meio: aa("meio"), centro: aa("centro"), perpendicular: false, extensao: false, proximo: false, grade: false } });
if (_) Z = [_.p.x, X, _.p.z];
}
return { p: Z, sn: _ };
}
function S(U) {
O(); if (!U || !I._pos) return;
var V = q(I._pos.par); V.x0 = U[0]; V.y0 = U[1]; V.z0 = U[2];
var W = e().contorno(V), X = [];
W.forEach(function (_) { X.push(_.a[0], _.a[1], _.a[2], _.b[0], _.b[1], _.b[2]); });
if (!X.length) return;
var Y = new J.BufferGeometry(); Y.setAttribute("position", new J.Float32BufferAttribute(X, 3));
var Z = new J.LineSegments(Y, new J.LineBasicMaterial({ color: P("--aco-claro", "#5b9bd5"), depthTest: false, transparent: true, opacity: 0.95 }));
Z.renderOrder = 996; Z.frustumCulled = false; Z.raycast = function () {}; M.add(Z);
L.n = X.length / 6;
}
document.addEventListener("keydown", function (U) {
if (!N() || U.ctrlKey || U.metaKey || U.altKey) return;
var V = U.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(V.tagName || "") || V.isContentEditable) return;
if (U.key === " " || U.code === "Space") { U.preventDefault(); U.stopImmediatePropagation(); I.girar(); }
}, true);
var T = {
ativo: N,
mover: function (U) {
if (!N()) return false;
var V = (a.performance && performance.now) ? performance.now() : Date.now(); if (V - L.t < 60) return true; L.t = V;
var W = R(U); if (!W) { H.marcaEsconder(); O(); return true; }
L.cur = W.p;
if (W.sn) H.marca({ p: new J.Vector3(W.p[0], W.p[1], W.p[2]), tipo: W.sn.tipo, editor: true, cor: W.sn.tipo === "intersecao" ? "var(--vermelho)" : "var(--verde)" }); else H.marcaEsconder();
S(W.p);
return true;
},
clique: function (U, V, W) {
if (!N()) return false;
var X;
if (W) X = [W.x, I.cota(), W.z];
else { var Y = R(U); if (!Y) { H.hint("Não achei o ponto no plano — gire a vista."); return true; } X = Y.p; }
O(); H.marcaEsconder();
I.ponto(X);
return true;
},
cancelar: function () { O(); },
aoSub: function (U) { O(); L.geoPr = null; if (U === b) { I._dica(); return; } if (I._pos) I.cancelar(); },
redesenhar: function () { if (L.cur) S(L.cur); },
hint: function (U) { H.hint(U); },
estado: function () { return { ativo: N(), previa: M.children.length, linhas: L.n || 0, cur: L.cur, giro: I._pos ? I._pos.par.giro : null }; },
_resolver: function (U, V) { var W = R({ clientX: U, clientY: V }); return W ? { p: W.p, tipo: W.sn ? W.sn.tipo : null } : null; }
};
this._3d = T;
return T;
}
};
a.MetalTanqueUI = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
