/*RA:8cda381344d386d0b3868a0f2b4d37c7:3883e64ee54d799e32a45a85bc491177*/
(function (a) {
"use strict";
var b = 300;
var c = [100, 150, 250, 400];
var d = "© OpenStreetMap contributors (ODbL)";
var e = { n: 0, ativo: null, previa: null, obra: null, oculto: false, subst: null };
var f = null;
var g = null;
function h(H) { var I = String(H == null ? "" : H); return I.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i() { return a.Gestao || null; }
function j() { return a.UI || null; }
function k(H, I, J) { return H + " " + (H === 1 ? I : J); }
function l(H) { return (Math.round(H * 1e5) / 1e5).toFixed(5).replace(".", ","); }
var m = {
LIMITE: b,
doMapa: function (H) { return (H || []).filter(function (I) { return I && I.fonte; }); },
vivas: function (H) { return ((H && H.propostas) || []).filter(function (I) { return I && !I.aceita && !I.descartada && !I.jaAceita && !I.sobreModelo; }); },
contar: function (H, I) {
var J = H || { propostas: [], porTipo: {}, ruas: [], verdes: [], conta: {} }, K = m.vivas(J), L = { edificacao: 0, muro: 0, agua: 0 };
K.forEach(function (N) { if (L[N.tipo] != null) L[N.tipo]++; });
var M = 0; try { M = I && I.arvores ? I.arvores(J.verdes || []).length : 0; } catch (N) { M = 0; }
return { edificacoes: L.edificacao, muros: L.muro, agua: L.agua, ruas: (J.ruas || []).length, arvores: M, total: K.length,
sobreModelo: (J.propostas || []).filter(function (N) { return N.sobreModelo; }).length,
estimadas: K.filter(function (N) { return N.alturaEstimada; }).length, cortadas: (J.conta && J.conta.cortadas) || 0 };
},
cabe: function (H, I, J, K) {
var L = J ? (H || []).filter(function (M) { return !(M && M.fonte) || (K ? !K[M.fonte] : false); }) : (H || []);
return L.length + I <= b;
},
substituicao: function (H, I) {
var J = {}, K = {}, L = [], M = 0;
m.doMapa(H).forEach(function (O) { J[O.fonte] = O; });
(I || []).forEach(function (O) { K[O.fonte] = true; });
(I || []).forEach(function (O) {
var P = J[O.fonte];
if (!P || P.estimada !== false || P.tipo === "agua" || O.tipo === "agua" || !(+P.altura > 0)) return;
var Q = +P.altura, R = +(O.alturaEditada != null ? O.alturaEditada : O.altura);
if (P.altDigitada === true) { L.push({ q: O, altura: Q, semMarca: false }); if (Q !== R) M++; }
else if (Q > R) L.push({ q: O, altura: Q, semMarca: true });
});
var N = m.doMapa(H).filter(function (O) { return !K[O.fonte]; });
return { herdam: L, digitadas: M, ficam: N, fontesNovas: K };
},
atribuicao: function (H, I, J) { return (m.doMapa(H).length || (I && I.length) || J) ? d : ""; },
assinatura: function (H, I, J, K) {
return JSON.stringify([H || null, (I || []).map(function (L) { return [L.id, L.altura]; }), (J || []).length, !!K]);
},
erroDoServidor: function (H, I) {
var J = H ? H.s : 0, K = I || (H && H.j && H.j.error) || "";
if (!J) return { causa: "Sem conexão com o servidor da RA.", corrigir: "Confira a internet deste aparelho e tente de novo. Nada foi alterado na obra." };
if (J === 403) return { causa: "A licença deste aparelho não está ativa" + (K ? " (" + K + ")" : "") + ".", corrigir: "Ative a licença em Configurações e tente de novo. Nada foi alterado na obra." };
if (J === 429 || J >= 500) return { causa: "O serviço de mapa está ocupado ou fora do ar" + (K ? " (" + K + ")" : "") + ".", corrigir: "Espere alguns minutos e tente de novo, ou use um raio menor. Nada foi alterado na obra." };
return { causa: "O servidor recusou o pedido" + (K ? ": " + K : "") + ".", corrigir: "Tente de novo; se repetir, avise o suporte. Nada foi alterado na obra." };
}
};
function n() { var H = j(); try { return H && H._docAlvo ? H._docAlvo() : a.document; } catch (I) { return a.document; } }
var o = null;
function p(H, I, J, K, L) {
var M = j(); if (!M || !M.modal) return false;
if (o) o.feito = true;
var N = H + ":" + (++e.n), O = { marca: N, tipo: H, feito: false, fechar: function () { O.feito = true; M.fecharModal(); } };
o = O;
M.modal(I, '<div data-pe-modal="' + h(H) + '" data-pe-marca="' + N + '">' + J + "</div>", K);
var P = n(), Q = a.MutationObserver;
if (H === "ocupado") { try {
var R = P && P.querySelector ? P.querySelector("#modal-bg") : null, S = Date.now();
if (R && R.addEventListener) R.addEventListener("click", function (U) { if (Date.now() - S < 400) { if (U.stopImmediatePropagation) U.stopImmediatePropagation(); if (U.preventDefault) U.preventDefault(); } }, true);
} catch (U) {} }
if (Q && P && P.body) {
var T = new Q(function () {
if (P.querySelector('[data-pe-marca="' + N + '"]')) return;
T.disconnect(); if (!O.feito) { O.feito = true; if (L) L(); }
});
T.observe(P.body, { childList: true, subtree: true });
}
return O;
}
function q(H) { var I = n(); return I ? I.querySelector('[data-pe-modal="' + H + '"]') : null; }
function r(H, I, J) {
return p("aviso", H, '<p data-pe="causa">' + h(I) + "</p>" + (J ? '<p data-pe="corrigir"><b>O que fazer:</b> ' + h(J) + "</p>" : ""),
[{ texto: "Entendi", classe: "primary", onClick: function () { j().fecharModal(); } }]);
}
function s(H, I, J) {
return p("erro", "Pegar entorno", '<p data-pe="causa">' + h(H) + '</p><p data-pe="corrigir"><b>O que fazer:</b> ' + h(I) + "</p>",
[{ texto: "Tentar de novo", classe: "primary", onClick: function () { j().fecharModal(); J(); } }, { texto: "Fechar", onClick: function () { j().fecharModal(); } }]);
}
function t() { var H = i(); var I = H ? H._bimSel : null; return (I && I !== "geral") ? I : null; }
function u() { var H = i(); return H && H._icarPlano ? H._icarPlano() : null; }
function v() { var H = u(); return (H && H.entorno) || []; }
function w(H) {
var I = i(), J = I._icarLocalEst(), K = [], L = "";
var M = !!(a.BIM && a.BIM.icarGeoIfc);
function N(U, V) {
var W = I._icarPlano();
if (!I._icarGeoAplicar(W, U)) { s("Não consegui gravar o local da obra neste aparelho (armazenamento cheio?).", "Libere espaço em Configurações › Armazenamento e tente de novo.", function () { w(H); }); return; }
J.assG = null;
j().fecharModal();
try { j().toast("Obra localizada" + (V ? " pelo " + V : "") + ". Confira no mapa antes de colocar o entorno.", "ok", 6000); } catch (X) {}
H();
}
function O(U) { var V = q("local"), W = V && V.querySelector("[data-pe=\"resultados\"]"); if (W) W.innerHTML = U; }
function P() {
var U = q("local"), V = U && U.querySelector("[data-pe=\"busca\"]"), W = String(V ? V.value : "").trim();
var X = a.IcarGeo ? a.IcarGeo.lerCoordenada(W) : null;
if (X) { N({ lat: X.lat, lon: X.lon, fonte: X.fonte }, X.fonte); return; }
if (W.length < 4) { O('<span data-pe="aviso-local" style="color:#b45309">Cole o link do Google Maps, as coordenadas ou digite o endereço da obra (rua, número, cidade).</span>'); return; }
O('<span class="muted" data-pe="procurando">Procurando o endereço…</span>');
I._icarGeoPost("/ia/geo/busca", { q: W }).then(function (Y) {
if (!q("local")) return;
if (Y.s !== 200 || !Y.j || !Y.j.ok) { var Z = m.erroDoServidor(Y, Y && Y.j && Y.j.error); O('<span data-pe="aviso-local" style="color:#b45309">' + h(Z.causa + " " + Z.corrigir) + "</span>"); return; }
K = (Y.j.resultados || []).slice(0, 5); L = Y.j.atribuicao || d;
if (!K.length) { O('<span data-pe="aviso-local" style="color:#b45309">Não achei esse endereço. Tente com cidade e estado, ou cole o link do Google Maps.</span>'); return; }
O(K.map(function ($, aa) {
return '<div style="display:flex;gap:6px;align-items:center;padding:3px 0;border-top:1px solid var(--linha)"><span style="flex:1">' + h($.nome) + '</span><button class="btn sm" data-pe="usar" data-v="' + aa + '">Usar</button></div>';
}).join("") + '<div class="muted" style="font-size:11px">Endereços: ' + h(L) + ". Endereço cai no meio da rua, não no ponto do terreno: confira no mapa.</div>");
var _ = q("local");
Array.prototype.forEach.call(_.querySelectorAll("[data-pe=\"usar\"]"), function ($) {
$.onclick = function () { var aa = K[+$.getAttribute("data-v")]; if (aa) N({ lat: aa.lat, lon: aa.lon, fonte: "endereço (OpenStreetMap)", endereco: String(aa.nome || "").slice(0, 160) }, "endereço"); };
});
});
}
var Q = '<p data-pe="pede-local">Esta obra ainda não tem localização. Diga onde ela fica para eu buscar o que está em volta:</p>' +
'<input type="text" data-pe="busca" placeholder="endereço, link do Google Maps ou -27,5954; -48,5480" style="width:100%;box-sizing:border-box">' +
'<div data-pe="resultados" style="margin-top:6px;font-size:12px"></div>' +
'<p class="muted" style="font-size:11px;margin-top:8px">A coordenada vai ao servidor da RA e dele ao serviço público de mapa (OpenStreetMap) — sem nome de obra nem de cliente.</p>';
var R = [{ texto: "Localizar", classe: "primary", onClick: P }];
if (M) R.push({ texto: "Ler do IFC", onClick: function () {
var U = a.BIM.icarGeoIfc();
if (!U || !U.ok) { O('<span data-pe="aviso-local" style="color:#b45309">O IFC aberto não traz o local (' + h((U && U.motivo) || "sem dados") + "). Digite o endereço ou cole o link do mapa.</span>"); return; }
N(U, U.fonte);
} });
R.push({ texto: "Cancelar", onClick: function () { j().fecharModal(); } });
p("local", "Pegar entorno: onde fica a obra?", Q, R, function () {});
try { var S = q("local"), T = S && S.querySelector("[data-pe=\"busca\"]"); if (T) { T.onkeydown = function (U) { if (U && U.key === "Enter") P(); }; T.focus(); } } catch (U) {}
}
function x() {
var H = i(), I = e.previa; e.previa = null; e.ativo = null;
if (!H || !I) return;
var J = H._icarLocalEst();
J.mapaResp = I.mapaResp; J.mapa = I.mapa; J.obraMapa = I.obraMapa; J.raio = I.raio; J.mostrar = I.mostrar;
y();
}
function y() {
var H = i(); if (!H) return;
try { H._icarPlantaDesenhar(); } catch (J) {}
try { H._icarLocalSync({ preservar: true }); } catch (J) {}
try { H._icarRender(); } catch (J) {}
try { if (a.BIM && a.BIM.icarEntornoVisivel) a.BIM.icarEntornoVisivel(!e.oculto); } catch (J) {}
var I = u(); f = m.assinatura(t(), I && I.entorno, I && I.vias, e.oculto);
A();
}
function z() { var H = u(); return m.atribuicao(H && H.entorno, H && H.vias, !!e.previa); }
function A() {
var H = a.document; if (!H || !H.getElementById) return;
try {
var I = z(), J = H.getElementById("bim-atrib-osm"), K = H.getElementById("bim-canvas");
if (!I || !K) { if (J && J.parentNode) J.parentNode.removeChild(J); return; }
if (!J) {
J = H.createElement("div"); J.id = "bim-atrib-osm"; J.setAttribute("data-pe", "atribuicao");
J.style.cssText = "position:absolute;right:8px;bottom:4px;z-index:6;font:10px system-ui,sans-serif;color:#e2e8f0;background:rgba(15,23,42,.55);padding:1px 6px;border-radius:4px;pointer-events:none";
K.appendChild(J);
}
J.textContent = I;
} catch (L) {}
}
function B() { var H = o; if (H && !H.feito) { try { H.fechar(); } catch (I) {} } }
function C() { try { if (a.BimShell && a.BimShell.pintarFita) a.BimShell.pintarFita(); } catch (H) {} }
function D(H) {
var I = i(), J = I._icarPlano(), K = I._icarGeo(J), L = I._icarLocalEst(), M = +L.raio || 150, N = ++e.n;
e.ativo = N; e.obra = t(); e.subst = null;
if (!e.previa) e.previa = { mapaResp: L.mapaResp, mapa: L.mapa, obraMapa: L.obraMapa, raio: L.raio, mostrar: L.mostrar };
if (L.mostrar === false) L.mostrar = true;
if (c.indexOf(M) < 0) M = 150;
p("ocupado", "Pegar entorno", '<p data-pe="ocupado">Buscando o entorno num raio de ' + M + " m do ponto da obra…</p>",
[{ texto: "Cancelar", onClick: function () { j().fecharModal(); } }], function () { if (e.ativo === N) x(); });
I._icarGeoPost("/ia/geo/entorno", { lat: +K.lat, lon: +K.lon, raio: M }).then(function (O) {
if (e.ativo !== N) return;
if (e.obra !== t()) { if (e.previa && e.previa.mostrar === false) L.mostrar = false; e.ativo = null; e.previa = null; B(); return; }
if (O.s !== 200 || !O.j || !O.j.ok) {
var P = m.erroDoServidor(O, O && O.j && O.j.error);
e.ativo = null; x();
s(P.causa, P.corrigir, function () { D(H); });
return;
}
var Q = I._icarPlano(); L.mapaResp = O.j; L.obraMapa = t(); L.raio = M;
L.mapa = null;
I._icarLocalMapa(Q, { ignorarEntorno: !!H });
if (L.mapa && H) {
var R = m.substituicao(Q.entorno, m.vivas(L.mapa));
R.herdam.forEach(function (S) { S.q.alturaEditada = S.altura; S.q.alturaSemMarca = !!S.semMarca; });
e.subst = { digitadas: R.digitadas, ficam: R.ficam.length, planta: (Q.entorno || []).length - m.doMapa(Q.entorno).length };
}
if (!L.mapa) {
e.ativo = null; x();
s("O mapa respondeu, mas sem nada que eu consiga desenhar nesta área.", "Tente um raio maior ou confira o local da obra (o ponto pode estar no meio da rua ou fora do lugar).", function () { D(H); });
return;
}
y();
E(H, N);
});
}
function E(H, I) {
var J = i(), K = J._icarLocalEst(), L = K.mapa, M = m.contar(L, a.IcarEntorno), N = K.mapaResp || {}, O = J._icarGeo(J._icarPlano());
var P = +K.raio || 150, Q = N.atribuicao || N.fonte || d, R = J._icarPlano();
var S = m.cabe(R.entorno, M.total, H, H ? m.substituicao(R.entorno, m.vivas(L)).fontesNovas : null);
var T = [k(M.edificacoes, "edificação", "edificações"), k(M.muros, "muro", "muros"), k(M.agua, "corpo de água", "corpos de água"), k(M.ruas, "rua", "ruas"), k(M.arvores, "árvore", "árvores")];
var U = '<p data-pe="titulo-previa">Entorno achado num raio de <b>' + P + ' m</b> do ponto da obra' + (O ? " (" + l(+O.lat) + "; " + l(+O.lon) + ")" : "") + ":</p>" +
'<ul data-pe="contagem" style="margin:4px 0 8px 18px">' + [["edificacoes", T[0]], ["muros", T[1]], ["agua", T[2]], ["ruas", T[3]], ["arvores", T[4]]].map(function (aa) { return '<li data-pe-n="' + aa[0] + '">' + h(aa[1]) + "</li>"; }).join("") + "</ul>" +
'<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px">Raio <select data-pe="raio">' + c.map(function (aa) { return '<option value="' + aa + '"' + (aa === P ? " selected" : "") + ">" + aa + " m</option>"; }).join("") + "</select>" +
'<button class="btn sm" data-pe="refazer">Buscar de novo</button></div>';
if (M.estimadas) U += '<p class="muted" style="font-size:12px" data-pe="estimadas">' + k(M.estimadas, "altura é estimada", "alturas são estimadas") + " (o mapa não traz a altura: vale 3 m por pavimento quando traz os pavimentos, senão 3 m). Depois de colocar, digite a altura real em Plano de içamento › aba Cenário › Entorno aceito (campo \"altura\" de cada prédio).</p>";
if (M.sobreModelo) U += '<p class="muted" style="font-size:12px" data-pe="sobre">' + k(M.sobreModelo, "edificação está", "edificações estão") + " sobre o terreno da obra (pode ser a casa que será demolida ou a própria obra): fica de fora.</p>";
if (M.cortadas) U += '<p style="color:#b45309;font-size:12px" data-pe="cortadas">' + M.cortadas + " volumes mais longe ficaram de fora (teto de 300 por busca).</p>";
if (!M.total) U += '<p style="color:#b45309" data-pe="vazio"><b>O mapa não tem edificação, muro nem água nesta área.</b> Tente um raio maior ou confira o ponto da obra.</p>';
if (!S) U += '<p style="color:#b45309" data-pe="estoura"><b>O plano comporta até ' + b + ' volumes de entorno.</b> Escolha um raio menor e busque de novo.</p>';
if (H) {
var V = e.subst || { digitadas: 0, ficam: 0, planta: 0 };
U += '<p data-pe="substitui" style="font-size:12px">Vai <b>substituir</b> o entorno do mapa que já está na obra. <span data-pe="mantidos">Fica(m): ' + k(V.digitadas, "altura digitada mantida", "alturas digitadas mantidas") + "; " +
k(V.ficam, "volume aceito que o mapa novo não traz como proposta", "volumes aceitos que o mapa novo não traz como proposta") + (V.planta ? "; " + k(V.planta, "volume da planta do Içamento", "volumes da planta do Içamento") : "") + ".</span></p>";
}
U += '<p class="muted" style="font-size:12px" data-pe="aviso-uso">Em laranja no 3D agora. Ao colocar, o entorno fica gravado na obra e vira obstáculo no plano de içamento (o prédio vizinho é obstáculo de verdade). Não entra em orçamento, quantitativo, áreas nem volumes. Ruas ficam gravadas na obra; árvores, áreas verdes e postes aparecem só nesta sessão (não ficam gravados). Para tirar: Massa e terreno › Remover entorno.</p>' +
'<p class="muted" style="font-size:11px" data-pe="fonte">Fonte dos dados: ' + h(Q) + ".</p>";
var W = [];
W.push({ texto: "Colocar no modelo", classe: "primary", onClick: function () { F(H, I); } });
W.push({ texto: "Cancelar", onClick: function () { j().fecharModal(); } });
var X = p("previa", "Pegar entorno: prévia", U, W, function () { if (e.ativo === I) x(); });
var Y = q("previa");
if (Y) {
Y.setAttribute("data-pe-total", String(M.total));
var Z = Y.querySelector("[data-pe=\"refazer\"]"), _ = Y.querySelector("[data-pe=\"raio\"]");
if (Z) Z.onclick = function () { var aa = +(_ && _.value) || 150; K.raio = aa; e.ativo = null; if (X) X.fechar(); D(H); };
if (!M.total || !S) { var $ = n().querySelectorAll("#modal-footer button"); Array.prototype.forEach.call($, function (aa) { if (/Colocar/.test(aa.textContent)) { aa.disabled = true; aa.title = !M.total ? "Não há o que colocar" : "Passa do limite de volumes"; } }); }
}
}
function F(H, I) {
var J = i(), K = J._icarLocalEst(), L = K.mapa; if (!L || e.ativo !== I) return;
if (e.obra !== t()) { if (e.previa && e.previa.mostrar === false) K.mostrar = false; e.ativo = null; e.previa = null; B(); return; }
var M = J._icarPlano(), N = m.vivas(L);
if (!N.length) return;
var O = m.substituicao(M.entorno, N);
if (!m.cabe(M.entorno, N.length, H, O.fontesNovas)) { j().toast("O plano comporta até " + b + " volumes de entorno: escolha um raio menor.", "aviso"); return; }
var P = (M.entorno || []).slice(), Q = !!(M.apoio && M.apoio.modo), R = M.vias, S = Object.prototype.hasOwnProperty.call(M, "vias");
if (H) O.herdam.forEach(function (X) { if (X.q.alturaEditada == null) { X.q.alturaEditada = X.altura; X.q.alturaSemMarca = !!X.semMarca; } });
M.entorno = H ? P.filter(function (X) { return !(X && X.fonte) || !O.fontesNovas[X.fonte]; }) : P.slice();
J._icarEntornoAdicionar(M, N);
if (!Q) delete M.apoio;
var T = false;
if (H || !(M.vias && M.vias.length)) { try { T = !!J._icarLocalGuardarVias(M, true); } catch (X) { T = false; } }
if (!J._icarSalvar(M)) {
M.entorno = P; N.forEach(function (X) { X.aceita = false; });
if (S) M.vias = R; else delete M.vias;
e.ativo = null; x();
s("Não consegui gravar o entorno na obra neste aparelho (armazenamento cheio?).", "Libere espaço em Configurações › Armazenamento e tente de novo. A obra ficou como estava.", function () { G.iniciar(); });
return;
}
var U = J._icarEntornoMudou(M);
L.propostas.forEach(function (X) { if (X.sobreModelo && !X.aceita) X.descartada = true; });
var V = e.previa ? e.previa.mostrar : K.mostrar;
e.previa = null; e.ativo = null;
if (V === false) K.mostrar = false;
j().fecharModal();
y(); C();
var W = 0; try { W = a.IcarEntorno && a.IcarEntorno.arvores ? a.IcarEntorno.arvores(L.verdes || []).length : 0; } catch (X) { W = 0; }
try {
j().toast("Entorno colocado: " + k(N.length, "volume", "volumes") + " em volta da obra. Também vale no plano de içamento." + (T ? " As ruas ficaram gravadas." : "") +
(W ? " As árvores aparecem só nesta sessão." : "") + (U ? " Verifique o caminho de novo no Içamento." : ""), U ? "aviso" : "ok", 8000);
} catch (X) {}
}
var G = {
Pure: m,
LIMITE: b,
tem: function () { try { return !!t() && v().length > 0; } catch (H) { return false; } },
iniciar: function () {
var H = i();
if (e.ativo && o && !o.feito && o.tipo === "ocupado") return true;
if (!H || !H._icarPlano || !j()) { r("Pegar entorno", "O módulo de obras não carregou nesta tela.", "Recarregue o app (F5) e tente de novo."); return false; }
if (!t()) { r("Pegar entorno: falta a obra", "Este BIM não está ligado a uma obra, e o entorno é gravado na obra.", "Escolha a obra no seletor do alto da tela do BIM (ou crie uma em Obras) e clique em Pegar entorno de novo."); return false; }
if (!H._icarGeo(H._icarPlano())) { w(function () { G._depoisDoLocal(); }); return true; }
G._depoisDoLocal(); return true;
},
_depoisDoLocal: function () {
var H = i(), I = m.doMapa(v()).length;
if (!I) { D(false); return; }
var J = m.doMapa(v()).filter(function (L) { return L.estimada === false && L.tipo !== "agua"; }).length, K = v().length - I;
p("substituir", "Pegar entorno", '<p data-pe="pergunta">Substituir o entorno atual?</p><p>Esta obra já tem ' + k(I, "volume", "volumes") + ' do mapa. Se substituir, os que o mapa trouxer de novo são trocados; só depois de você ver a prévia e aceitar. Se não substituir, nada muda.</p>' +
'<p data-pe="mantem" style="font-size:12px">Não se perde o que você fez: ' + k(J, "altura já conferida", "alturas já conferidas") + ' (digitadas por você ou medidas no mapa) passa(m) para o prédio novo de mesmo número; volume aceito que o mapa novo não trouxer como proposta (por exemplo o que está sobre o terreno)' + (K ? ' e ' + k(K, "volume da planta do Içamento", "volumes da planta do Içamento") : '') + ' ficam. A prévia diz os números exatos.</p>',
[{ texto: "Substituir", classe: "primary", onClick: function () { j().fecharModal(); D(true); } }, { texto: "Não substituir", onClick: function () { j().fecharModal(); } }]);
return H;
},
remover: function () {
var H = i(); if (!H || !j()) return false;
var I = H._icarPlano(), J = (I && I.entorno) || [];
if (!J.length) { r("Remover entorno", "Esta obra não tem entorno colocado.", ""); return false; }
var K = m.doMapa(J).length, L = J.length - K;
p("remover", "Remover entorno", '<p data-pe="pergunta">Remover o entorno desta obra?</p><p>' + k(K, "volume do mapa sai", "volumes do mapa saem") + " do 3D e do plano de içamento (deixam de ser obstáculo). O modelo, o orçamento e o quantitativo não mudam. As ruas gravadas ficam (servem à conferência da área isolada)." + "</p>" +
(L ? '<p data-pe="planta"><label><input type="checkbox" data-pe="tambem-planta"> Remover também ' + k(L, "volume da planta do Içamento", "volumes da planta do Içamento") + " (desenhados por você ou lidos da planta)</label></p>" : "") +
'<p data-pe="irreversivel"><b>Não dá para desfazer.</b></p>',
[{ texto: "Remover entorno", classe: "primary", onClick: function () {
var M = q("remover"), N = M && M.querySelector ? M.querySelector('[data-pe="tambem-planta"]') : null, O = !!(N && N.checked);
var P = H._icarPlano(), Q = (P.entorno || []).slice(), R = m.doMapa(Q).map(function (U) { return U.fonte; });
if (!R.length && !O) { j().toast("Não há volume do mapa para remover. Marque a caixa para remover os da planta do Içamento.", "aviso"); return; }
P.entorno = O ? [] : Q.filter(function (U) { return !(U && U.fonte); });
if (!H._icarSalvar(P)) { P.entorno = Q; j().fecharModal(); s("Não consegui gravar a remoção neste aparelho.", "Libere espaço em Configurações › Armazenamento e tente de novo. O entorno continua na obra.", function () { G.remover(); }); return; }
var S = H._icarEntornoMudou(P), T = H._icarLocalEst(); T.mapaResp = null; T.mapa = null; T.obraMapa = null; T.assin = null;
j().fecharModal(); y(); C();
try { j().toast("Entorno removido da obra" + (O ? " (também os da planta do Içamento)." : ".") + (S ? " Verifique o caminho de novo no Içamento." : ""), "ok", 5000); } catch (U) {}
} }, { texto: "Cancelar", onClick: function () { j().fecharModal(); } }]);
return true;
},
aoSalvar: function () {
A();
var H = G.tem(); if (H === g) return;
g = H; C();
},
ocultar: function (H) {
e.oculto = !!H;
try { if (a.BIM && a.BIM.icarEntornoVisivel) a.BIM.icarEntornoVisivel(!e.oculto); } catch (J) {}
var I = u(); f = m.assinatura(t(), I && I.entorno, I && I.vias, e.oculto);
return e.oculto;
},
oculto: function () { return !!e.oculto; },
atribuicao: function () { try { return z(); } catch (H) { return ""; } },
carimbar: function (H, I, J) {
var K = G.atribuicao(); if (!K || !H) return false;
try {
var L = Math.max(10, Math.round(J / 72)); H.save(); H.font = "600 " + L + "px system-ui, sans-serif";
var M = H.measureText(K).width; H.fillStyle = "rgba(15,23,42,.55)"; H.fillRect(L * 0.6, J - L * 2.2, M + L * 1.2, L * 1.7);
H.fillStyle = "#fff"; H.fillText(K, L * 1.2, J - L * 0.95); H.restore(); return true;
} catch (N) { return false; }
},
sincronizar: function (H) {
var I = i(); if (!I || !I._icarPlano || !a.BIM || !a.BIM.icarPlanta) return false;
var J = I._icarLocalEst(), K = t();
if (J._obraSync !== undefined && J._obraSync !== K) {
if (e.previa && e.previa.mostrar === false) J.mostrar = false;
e.ativo = null; e.previa = null; e.subst = null; e.obra = null; e.oculto = false;
J.mapaResp = null; J.mapa = null; J.relevoResp = null; J.malha = null; J.assin = null; J.assG = null; J.obraMapa = null; f = null;
B();
}
J._obraSync = K;
try { if (a.BimRibbon && a.BimRibbon.setAtivo) a.BimRibbon.setAtivo("p11-entorno-ver", !!e.oculto); } catch (N) {}
var L = G.tem(), M = u();
if (!H && f != null && f === m.assinatura(K, M && M.entorno, M && M.vias, e.oculto)) { g = L; return L; }
y();
g = L; C();
return L;
},
_ex: e
};
a.BimPegarEntorno = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
