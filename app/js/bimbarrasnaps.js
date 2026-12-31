/*RA:a6ee37059fd34802e23353e5f63282d5:9d09a903898c20702256c54e23255609*/
(function (a) {
"use strict";
function b() { var t = a.BimBarraOpcoes; return t && typeof t.precisao === "function" ? t : null; }
function c() { return a.BimPrecisao || null; }
function d() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (t) { return false; } }
function e(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (u) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[u]; }); }
function f(t, u) { try { if (a.IconesBim) return a.IconesBim.get(t, u && u > 19 ? u : 16); return a.Icones && a.Icones.get ? (a.Icones.get(t, u && u > 19 ? u : 16) || "") : ""; } catch (v) { return ""; } }
function g(t) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(t); } catch (u) {} }
function h(t) { return (Math.round(t * 100) / 100).toFixed(2).replace(".", ","); }
function i(t) { var u = Number(String(t == null ? "" : t).replace(",", ".")); return isFinite(u) ? u : NaN; }
var j = { fim: "Extremidade (ponto final)", intersecao: "Interseção", meio: "Ponto médio", centro: "Centro (círculo e arco)", perpendicular: "Perpendicular",
extensao: "Prolongamento (extensão)", eixo: "Eixo da peça (linha de centro)", proximo: "Mais próximo (sobre a peça)", grade: "Grade",
centroide: "Centro geométrico", quadrante: "Quadrante (0°, 90°, 180°, 270°)", insercao: "Inserção", no: "Nó (ponto)",
aparente: "Interseção aparente", paralelo: "Paralelo", tangente: "Tangente", rastreamento: "Rastreamento (guias)",
eixos: "Eixos da grade", vertice: "Vértice (3D)", aresta: "Aresta (3D)", face: "Face (3D)" };
var k = { fim: "var(--verde)", intersecao: "var(--vermelho)", meio: "var(--amarelo)", centro: "var(--aco)", perpendicular: "var(--aco)",
extensao: "var(--amarelo)", eixo: "var(--aco)", proximo: "var(--texto-fraco)", grade: "var(--texto-fraco)",
centroide: "var(--aco)", quadrante: "var(--verde)", insercao: "var(--aco)", no: "var(--aco)", aparente: "var(--vermelho)",
paralelo: "var(--amarelo)", tangente: "var(--verde)", rastreamento: "var(--amarelo)", eixos: "var(--texto-fraco)",
vertice: "var(--verde)", aresta: "var(--texto-fraco)", face: "var(--texto-fraco)" };
var l = {
fim: "A ponta de parede, viga, linha, aresta.", meio: "O meio de uma aresta ou do eixo da peça.", centro: "O centro de círculo, arco, pilar redondo e da peça.",
centroide: "O centro geométrico (de massa) de laje, polígono, face.", quadrante: "Os pontos a 0°, 90°, 180° e 270° do círculo ou arco, girados com a peça.",
insercao: "O ponto onde a família ou o componente foi colocado.", no: "Peça de um ponto só (sapata, ponto de referência).",
intersecao: "Onde duas linhas se cruzam de verdade (na mesma altura).", aparente: "Onde duas linhas se cruzam na PLANTA mas passam em alturas diferentes (viga sobre viga).",
extensao: "O prolongamento de uma aresta além da ponta e o alinhamento com pontas — na reta e na cota da peça (viga, parede, barra).", eixo: "O ponto da linha de centro (eixo) de parede, viga e barra mais perto do cursor.", proximo: "O ponto da aresta, do arco ou da face mais perto do cursor.",
perpendicular: "O pé da perpendicular do 1º ponto até a aresta.", paralelo: "Pare o cursor ~0,5 s numa linha: o traço fica paralelo a ela.",
tangente: "Os pontos onde a reta que sai do 1º ponto toca o círculo ou o arco.", rastreamento: "Pare o cursor ~0,5 s num ponto: guias horizontais, verticais e nos ângulos do Orto saem dele.",
grade: "O passo da grade quando não há outro ponto perto.", eixos: "As linhas e os cruzamentos da grade de eixos.",
vertice: "O vértice da malha do modelo importado (3D).", aresta: "A aresta da malha do modelo importado (3D).", face: "O ponto na face do modelo importado (3D)."
};
var m = "Snap: clique para escolher os tipos (extremidade, meio, centro, quadrante, interseção, perpendicular, paralelo, tangente, rastreamento…). Vale para tudo o que você cria (2D e 3D). F3 liga e desliga.";
var n = "Vínculos: ao mover ou esticar uma parede ou uma barra, o que está amarrado nela acompanha — as paredes do canto esticam, a viga segue o pilar, a sapata vem junto, e a parede leva as louças e os tubos dela. Segure Alt durante o arraste para mover só a peça. Clique para ligar ou desligar.";
var o = "Orto: o traço anda só na horizontal/vertical e nos ângulos marcados (45°, 90°…). Vale para parede, viga, peça metálica, linha, cota, contorno de laje/telhado/fundação, guarda-corpo… F8 liga e desliga; Shift inverte enquanto está apertado (com o Orto apagado, é o orto temporário).";
var p = { fim: "P", meio: "M", intersecao: "I", centro: "C", centroide: "J", quadrante: "Q", insercao: "N", no: "O",
perpendicular: "R", tangente: "T", aparente: "A", extensao: "L", paralelo: "K", rastreamento: "S", eixo: "X",
proximo: "U", grade: "Y", eixos: "Z", vertice: "V", aresta: "B", face: "W" };
var q = "orcapro:bim:snap-nome:v1";
var r = '<button type="button" class="bbs-fechar" data-bbs-fechar="1" aria-label="Fechar (Esc)" title="Fechar (Esc)">✕</button>';
var s = {
ATALHO_TIPO: p,
tipoDoAtalho: function (t) {
var u = String(t || "").toUpperCase(), v = null;
Object.keys(p).forEach(function (w) { if (p[w] === u) v = w; });
return v;
},
mostrarNome: function (t) {
try { if (t != null) a.localStorage.setItem(q, t ? "1" : "0"); return a.localStorage.getItem(q) !== "0"; } catch (u) { return t != null ? !!t : true; }
},
_el: null, _menu: null, _pop: null, _ligado: false, _sairOuvinte: null,
_vistabar: function () {
if (!d() || typeof document === "undefined") return null;
var t = null; try { t = a.BimShell && a.BimShell.raiz ? a.BimShell.raiz() : null; } catch (u) { t = null; }
if (!t || !document.body || !document.body.contains(t)) return null;
return t.querySelector(".rv-vistabar");
},
garantir: function () {
var t = this._vistabar(); if (!t || !b()) return null;
var u = this._el;
if (!u || !t.contains(u)) {
u = document.createElement("div");
u.className = "bbs"; u.setAttribute("data-bbs", "grupo"); u.setAttribute("role", "toolbar"); u.setAttribute("aria-label", "Precisão do desenho: snap, ortogonal e vínculos");
this._el = u; this._ligar(u);
t.appendChild(u);
}
this._ligarDoc();
this.pintar();
return u;
},
elemento: function () { return this._el && document.body.contains(this._el) ? this._el : null; },
atendeTeclas: function () { var t = this.elemento(); return !!(t && d()); },
pintar: function () {
var t = this.elemento(), u = b(); if (!t || !u) return false;
var v = u.precisao(), w = (c() && c().TIPOS) || u.TIPOS_SNAP, x = w.filter(function (D) { return v.tipos[D] !== false; }).length;
var y = u.TIPO_PADRAO || {}, z = w.some(function (D) { return (v.tipos[D] !== false) !== (y[D] !== false); });
function A(D, E, F, G, H, I) {
return '<button type="button" class="rv-vb bbs-bt" data-bbs="' + D + '" aria-pressed="' + (F ? "true" : "false") + '" title="' + e(G) + '" aria-label="' + e(E + (F ? " ligado" : " desligado")) + '">' +
'<span class="bbs-luz" aria-hidden="true"></span>' + (H ? f(H, 14) : "") + '<span class="bbs-rot">' + e(E) + "</span>" + (I || "") + "</button>";
}
function B(D, E, F) {
return '<button type="button" class="rv-vb bbs-seta" data-bbs="' + D + '" aria-haspopup="true" aria-expanded="' + (this._menu === D ? "true" : "false") + '" title="' + e(E) + '" aria-label="' + e(E) + '">' + (F ? '<span class="bbs-txt">' + e(F) + "</span>" : "") + '<span class="bbs-v">▾</span></button>';
}
var C = '<span class="bbs-tit" aria-hidden="true">Precisão</span>';
C += A("snap", "Snap", v.snap, m, "ima", (z ? '<span class="bbs-n">' + x + "/" + w.length + "</span>" : "") + '<span class="bbs-v">▾</span>').replace('class="rv-vb bbs-bt"', 'class="rv-vb bbs-bt" aria-haspopup="true" aria-expanded="' + (this._menu === "snapMenu" ? "true" : "false") + '"') +
A("orto", "Orto", v.orto, o, "regua") +
B.call(this, "incMenu", "Incrementos de ângulo do Orto", u.textoInc(v.inc)) +
A("vinculos", "Vínculos", v.vinculos !== false, n, "link") +
B.call(this, "vincMenu", "O que acompanha a parede puxada", "");
t.innerHTML = C;
t.setAttribute("data-bbs-snap", v.snap ? "1" : "0"); t.setAttribute("data-bbs-orto", v.orto ? "1" : "0"); t.setAttribute("data-bbs-vinculos", v.vinculos !== false ? "1" : "0");
if (this._menu) this._abrir(this._menu, true);
return true;
},
_fechar: function () {
if (this._pop && this._pop.parentNode) this._pop.parentNode.removeChild(this._pop);
this._pop = null; this._menu = null;
var t = this.elemento(); if (t) Array.prototype.forEach.call(t.querySelectorAll("[aria-expanded]"), function (u) { u.setAttribute("aria-expanded", "false"); });
},
_abrir: function (t, u) {
var v = this.elemento(), w = b(); if (!v || !w) return false;
var x = v.querySelector('[data-bbs="' + (t === "snapMenu" ? "snap" : t) + '"]'); if (!x) return false;
if (!u && this._menu === t) { this._fechar(); return false; }
if (this._pop && this._pop.parentNode) this._pop.parentNode.removeChild(this._pop);
var y = w.precisao(), z = (c() && c().TIPOS) || w.TIPOS_SNAP, A = document.createElement("div");
A.className = "bbs-pop"; A.setAttribute("data-bbs-pop", t); A.setAttribute("role", "menu");
if (t === "snapMenu") {
var B = (c() && c().GRUPOS) || [{ id: "todos", rotulo: "Snaps", tipos: z }];
var C = function (H) {
var I = c() && c().glifoSvg ? c().glifoSvg(H) : "";
return '<label class="bbs-pop-item" title="' + e((l[H] || "") + (p[H] ? " Atalho: Alt+" + p[H] + "." : "")) + '"><input type="checkbox" data-bbs-tipo="' + H + '"' + (y.tipos[H] !== false ? " checked" : "") + '><span class="bbs-glifo" style="color:' + (k[H] || "var(--aco)") + '">' + I + "</span> " + e(j[H] || H) + (p[H] ? ' <span class="bbs-tecla" data-bbs-atalho="' + H + '">Alt+' + p[H] + "</span>" : "") + "</label>";
};
A.innerHTML = '<div class="bbs-pop-tit">Snaps <span class="bbs-tecla">F3</span>' + r + '</div>' +
'<label class="bbs-pop-item bbs-pop-geral"><input type="checkbox" data-bbs-geral="1"' + (y.snap ? " checked" : "") + "> Snap ligado (F3)</label>" +
'<div class="bbs-pop-acoes"><button type="button" class="btn sm ghost" data-bbs-todos="1">Marcar todos</button><button type="button" class="btn sm ghost" data-bbs-todos="0">Nenhum</button>' +
'<button type="button" class="btn sm ghost" data-bbs-m2p="1" title="O próximo ponto é o MEIO entre dois cliques (cada um com snap) — vale uma vez">Meio entre 2 pontos</button></div>' +
'<div class="bbs-pop-grupos">' + B.map(function (H) {
return '<div class="bbs-pop-grupo" data-bbs-grupo="' + e(H.id) + '"><div class="bbs-pop-gtit">' + e(H.rotulo) + "</div>" + H.tipos.filter(function (I) { return z.indexOf(I) >= 0; }).map(C).join("") + "</div>";
}).join("") + "</div>" +
'<label class="bbs-pop-item"><input type="checkbox" data-bbs-nome="1"' + (s.mostrarNome() ? " checked" : "") + '> Mostrar nome do encaixe</label>' +
'<label class="bbs-pop-item bbs-pop-passo">Passo da grade <input data-bbs-passo="1" inputmode="decimal" autocomplete="off" value="' + e(h(y.passo)) + '"> m</label>' +
'<div class="bbs-pop-nota">Quando dois concorrem: ponto (extremidade, interseção, meio, centro, quadrante, centro geométrico, inserção, nó) &gt; ponto construído (perpendicular, tangente, interseção aparente, cruzamento de guias) &gt; linha de construção (prolongamento, rastreamento, paralelo) &gt; sobre a peça &gt; grade. Rastreamento e paralelo: pare o cursor ~0,5 s num ponto ou numa linha para adquirir.</div>';
} else if (t === "vincMenu") {
A.innerHTML = '<div class="bbs-pop-tit">Vínculos' + r + '</div>' +
'<label class="bbs-pop-item bbs-pop-geral"><input type="checkbox" data-bbs-vinc="vinculos"' + (y.vinculos !== false ? " checked" : "") + '> Vínculos ligados</label>' +
'<label class="bbs-pop-item"><input type="checkbox" data-bbs-vinc="vincInst"' + (y.vincInst !== false ? " checked" : "") + (y.vinculos === false ? " disabled" : "") + '> Levar as peças e os tubos da parede</label>' +
'<div class="bbs-pop-nota">Ao puxar a parede, as louças, os registros e os tubos presos nela vão junto. Os tubos de fora esticam ou encurtam e o esgoto mantém a inclinação. Segure Alt para mover só a parede.</div>';
} else {
A.innerHTML = '<div class="bbs-pop-tit">Incrementos do Orto <span class="bbs-tecla">F8</span>' + r + '</div>' +
'<label class="bbs-pop-item bbs-pop-geral"><input type="checkbox" data-bbs-orto="1"' + (y.orto ? " checked" : "") + "> Orto ligado</label>" +
w.INCREMENTOS.map(function (H) { return '<label class="bbs-pop-item"><input type="checkbox" data-bbs-inc="' + H + '"' + (y.inc.indexOf(H) >= 0 ? " checked" : "") + "> " + H + "°</label>"; }).join("") +
'<div class="bbs-pop-nota">Orto ligado: o traço só anda nos múltiplos dos ângulos marcados. Desligado: ângulo livre, atraído a ±' + w.JANELA + "° deles. Shift inverte enquanto está apertado.</div>";
}
var D = a.BimShell && a.BimShell.raiz ? a.BimShell.raiz() : document.body;
D.appendChild(A);
var E = x.getBoundingClientRect(), F = A.offsetWidth || 220, G = a.innerWidth || 1200;
A.style.left = Math.max(4, Math.min(G - F - 4, E.right - F)) + "px";
A.style.bottom = Math.max(4, (a.innerHeight || 800) - E.top + 4) + "px";
this._pop = A; this._menu = t;
x.setAttribute("aria-expanded", "true");
this._ligarPop(A);
return true;
},
_ligarPop: function (t) {
var u = this;
t.addEventListener("click", function (v) {
if (v.target && v.target.closest && v.target.closest("[data-bbs-fechar]")) { var w = u.elemento() && u.elemento().querySelector('[data-bbs="' + (u._menu === "snapMenu" ? "snap" : u._menu) + '"]'); u._fechar(); try { if (w) w.focus(); } catch (C) {} return; }
var x = v.target && v.target.closest ? v.target.closest("[data-bbs-todos],[data-bbs-m2p]") : null, y = b(); if (!x || !y) return;
if (x.hasAttribute("data-bbs-todos")) { var z = x.getAttribute("data-bbs-todos") === "1"; if (y.tiposTodos) y.tiposTodos(z); g(z ? "Todos os snaps marcados." : "Nenhum tipo de snap marcado (o Snap geral continua como estava)."); return; }
if (x.hasAttribute("data-bbs-m2p")) {
var A = null; try { A = a.BIM && a.BIM.precisao ? a.BIM.precisao() : null; } catch (C) { A = null; }
var B = !!(A && A.m2p && A.m2p(true));
u._fechar();
g(B ? "Meio entre 2 pontos: clique o 1º ponto e o 2º — o ponto é o meio deles (vale uma vez)." : "Meio entre 2 pontos: arme uma ferramenta de criar no 3D primeiro.");
}
});
t.addEventListener("change", function (v) {
var w = v.target, x = b(); if (!w || !x) return;
if (w.hasAttribute("data-bbs-geral")) { x.precisaoMudar({ snap: !!w.checked }); u._avisar("snap"); return; }
if (w.hasAttribute("data-bbs-nome")) { u.mostrarNome(!!w.checked); g(w.checked ? "O nome do encaixe aparece numa dica ao lado do cursor (parado ~0,4 s)." : "Nome do encaixe desligado: só o símbolo no ponto."); return; }
var y = w.getAttribute("data-bbs-vinc");
if (y) {
var z = {}; z[y] = !!w.checked; x.precisaoMudar(z);
if (y === "vinculos") u._avisar("vinculos"); else g(w.checked ? "A parede puxada leva as peças e os tubos presos nela." : "A parede puxada anda sem as peças e os tubos (eles ficam onde estão).");
return;
}
if (w.hasAttribute("data-bbs-orto")) { x.precisaoMudar({ orto: !!w.checked }); u._avisar("orto"); return; }
var A = w.getAttribute("data-bbs-tipo");
if (A) { var B = { tipos: {} }; B.tipos[A] = !!w.checked; if (A === "grade") B.grade = !!w.checked; x.precisaoMudar(B); g((j[A] || A) + (w.checked ? ": ligado." : ": desligado — não agarra mais.")); return; }
var C = w.getAttribute("data-bbs-inc");
if (C) { var D = +C, E = x.precisao().inc.filter(function (G) { return G !== D; }); if (w.checked) E.push(D); x.precisaoMudar({ inc: E }); g("Incrementos do Orto: " + x.textoInc(x.precisao().inc) + "."); return; }
if (w.hasAttribute("data-bbs-passo")) { var F = i(w.value); if (F > 0 && F <= 10) x.precisaoMudar({ passo: F }); w.value = h(x.precisao().passo); g("Passo da grade: " + h(x.precisao().passo) + " m."); }
});
t.addEventListener("keydown", function (v) {
v.stopPropagation();
if (v.key === "Enter" && v.target && v.target.tagName === "INPUT") { v.preventDefault(); v.target.blur(); }
if (v.key === "Escape") { v.preventDefault(); u._fechar(); }
});
},
abrirMenu: function (t, u) {
var v = t === "orto" || t === "incMenu" ? "incMenu" : "snapMenu";
if (!this.garantir()) return false;
if (u === false) { if (this._menu === v) this._fechar(); return false; }
if (u === true && this._menu === v) return true;
return this._abrir(v, false);
},
GIRO_METAL: { "met-pilar": "pilar", "met-viga": "viga", "met-diagonal": "diagonal", "met-terca": "terca" },
_armada: function () { try { var t = b(); return t && t.ferramenta ? t.ferramenta() : null; } catch (u) { return null; } },
_arqui: function () { var t = a.BimArqUI; try { return t && t.ativo && t.ativo() && t.cfg ? t : null; } catch (u) { return null; } },
gira: function (t) {
if (!t) return false;
if (this.GIRO_METAL[t]) return !!(a.MetalCriarUI && a.MetalCriarUI.cfg);
if (t === "pilar" || t === "viga") return !!this._arqui();
if (t === "parede") return this._paredeB2();
return false;
},
_paredeB2: function () {
try {
var t = a.BIM, u = t && t.planta2d ? t.planta2d() : null, v = u && u.traco ? u.traco() : null;
return !!(v && v.b2 && a.BimArq && a.BimArq.proximaLinhaLoc && b() && b()._campo);
} catch (w) { return false; }
},
_etiqueta: function (t) {
var u = this._mouse; if (!u || typeof document === "undefined" || !document.body) return;
var v = this._etq;
if (!v || !document.body.contains(v)) {
v = this._etq = document.createElement("div"); v.className = "bbs-etq"; v.setAttribute("role", "status"); v.setAttribute("data-bbs", "etiqueta");
var w = a.BimShell && a.BimShell.raiz ? a.BimShell.raiz() : null; (w && document.body.contains(w) ? w : document.body).appendChild(v);
}
v.textContent = t; v.style.display = "";
var x = a.innerWidth || 1200, y = v.offsetWidth || 200;
v.style.left = Math.max(4, Math.min(x - y - 4, u.x + 16)) + "px"; v.style.top = Math.max(4, u.y - 34) + "px";
clearTimeout(this._etqT); this._etqT = setTimeout(function () { v.style.display = "none"; }, 1800);
},
girar: function (t) {
t = t || this._armada();
var u, v, w = a.MetalCriarUI;
if (this.GIRO_METAL[t] && w && w.cfg && w.mudarFerramenta) {
var x = this.GIRO_METAL[t], y = w.cfg()[x] || {};
w.mudarFerramenta(x, "mcrf:giro", (Number(y.giro) || 0) + 90);
try { if (a.BimShell && w.esquemaFerramenta) a.BimShell.pintarProps(w.esquemaFerramenta(x)); } catch (K) {}
try { var z = w._3d; if (z && z.redesenhar) z.redesenhar(); } catch (K) {}
u = ((Math.round(Number(w.cfg()[x].giro) || 0) % 360) + 360) % 360;
v = x === "pilar" ? "Giro " + u + "° — Espaço gira o pilar 90°." : "Giro da seção " + u + "° (" + (u % 180 === 0 ? "de pé" : "deitada") + ") — Espaço gira 90° em volta do eixo da peça.";
} else if (t === "pilar" && this._arqui()) {
var A = this._arqui();
u = ((Math.round(Number(A.cfg().giroPilar) || 0) + 90) % 360 + 360) % 360;
A.mudarFerramenta("pilar", "b2f:giroPilar", u);
try { if (A._repintar) A._repintar(); } catch (K) {}
v = "Giro " + u + "° — Espaço gira o pilar 90°.";
} else if (t === "viga" && this._arqui()) {
var B = this._arqui(), C = B.cfg().perfilViga || {};
if (!(C.b > 0 && C.h > 0) || C.cat) { g("Esta seção de viga não tem largura × altura para girar (perfil de catálogo: troque o perfil em Propriedades)."); return null; }
var D = C.b, E = C.h;
B.mudarFerramenta("viga", "b2f:pv:d:b", String(Math.round(E * 10000) / 100)); B.mudarFerramenta("viga", "b2f:pv:d:h", String(Math.round(D * 10000) / 100));
try { if (B._repintar) B._repintar(); } catch (K) {}
var F = B.cfg().perfilViga || {};
u = F.b > F.h ? 90 : 0;
v = "Viga " + h(F.b) + " × " + h(F.h) + " m (" + (u ? "deitada" : "de pé") + ") — Espaço gira a seção 90°.";
} else if (t === "parede" && this._paredeB2()) {
var G = a.BimArq, H = b();
u = G.proximaLinhaLoc(H.cfg("parede").linhaLoc);
H._campo("parede", "linhaLoc", u);
try { if (H._repintarProps) H._repintarProps("parede"); } catch (K) {}
try { var I = a.BIM && a.BIM.precisao ? a.BIM.precisao() : null; if (I && I.repetir) I.repetir(); } catch (K) {}
this._etiqueta("Puxando " + G.linhaLocCurto(u));
v = "Parede puxada " + G.linhaLocCurto(u) + ". Espaço troca entre o meio, a face interna e a face externa do núcleo.";
} else return null;
try { var J = b(); if (J && J.pintar) J.pintar(); } catch (K) {}
g(v);
return u;
},
alternar: function (t) {
var u = b(); if (!u) return null;
var v = u.alternar(t);
this._avisar(t);
return v;
},
_avisar: function (t) {
var u = b(); if (!u) return;
var v = u.precisao();
if (t === "snap") g(v.snap ? "Snap ligado (F3 desliga)." : "Snap desligado (F3 liga): o ponto fica onde o cursor está.");
if (t === "vinculos") g(v.vinculos !== false ? "Vínculos ligados: ao mover ou esticar, o que está amarrado acompanha (segure Alt para mover só a peça)." : "Vínculos desligados: só a peça que você mexe anda — as amarradas ficam onde estão.");
if (t === "orto") g(v.orto ? "Orto ligado (F8 desliga): o traço anda na horizontal/vertical e em " + u.textoInc(v.inc) + "." : "Orto desligado (F8 liga): ângulo livre, atraído a ±" + u.JANELA + "° dos incrementos. Shift trava enquanto está apertado.");
},
_ligar: function (t) {
var u = this;
t.addEventListener("click", function (v) {
var w = v.target && v.target.closest ? v.target.closest("[data-bbs]") : null; if (!w || !t.contains(w)) return;
var x = w.getAttribute("data-bbs");
if (x === "orto" || x === "vinculos") { u.alternar(x); return; }
if (x === "snap" || x === "snapMenu") { u._abrir("snapMenu", false); return; }
if (x === "incMenu" || x === "vincMenu") { u._abrir(x, false); }
});
t.addEventListener("keydown", function (v) { if (v.key === "Escape" && u._menu) { v.preventDefault(); u._fechar(); } });
},
_ligarDoc: function () {
if (this._ligado || typeof document === "undefined") return;
this._ligado = true;
var t = this;
var u = b(); if (u && u.assinar) this._sairOuvinte = u.assinar(function () { t.pintar(); });
document.addEventListener("keydown", function (v) {
if (v.key !== "Escape" || !t._pop) return;
v.preventDefault(); v.stopImmediatePropagation();
t._fechar();
}, true);
document.addEventListener("pointerdown", function (v) {
if (!t._pop) return;
if (t._pop.contains(v.target)) return;
var w = t.elemento(); if (w && w.contains(v.target) && v.target.closest && v.target.closest(".bbs-seta, [data-bbs=snap]")) return;
t._fechar();
}, true);
document.addEventListener("pointermove", function (v) { t._mouse = { x: v.clientX, y: v.clientY }; }, { capture: true, passive: true });
document.addEventListener("keydown", function (v) {
if ((v.key !== " " && v.code !== "Space") || v.ctrlKey || v.altKey || v.metaKey || v.repeat) return;
var w = v.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(w.tagName || "") || w.isContentEditable) return;
if (!t.atendeTeclas()) return;
var x = t._armada(); if (!t.gira(x)) return;
v.preventDefault(); v.stopImmediatePropagation();
t.girar(x);
}, true);
document.addEventListener("keydown", function (v) {
if (!v.altKey || v.ctrlKey || v.metaKey || v.shiftKey || v.repeat || !t.atendeTeclas()) return;
var w = v.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(w.tagName || "") || w.isContentEditable) return;
var x = /^Key([A-Z])$/.exec(v.code || ""), y = x ? x[1] : String(v.key || "").toUpperCase();
var z = t.tipoDoAtalho(y), A = b(); if (!z || !A) return;
v.preventDefault(); v.stopImmediatePropagation();
var B = A.alternar("tipo:" + z);
g((j[z] || z) + (B ? ": ligado." : ": desligado — não agarra mais.") + " (Alt+" + p[z] + ")");
}, true);
document.addEventListener("keydown", function (v) {
if (v.key !== "F3" && v.key !== "F8") return;
if (v.ctrlKey || v.altKey || v.metaKey || !t.atendeTeclas()) return;
v.preventDefault(); v.stopPropagation();
t.alternar(v.key === "F3" ? "snap" : "orto");
}, true);
}
};
try { if (typeof document !== "undefined" && document.readyState !== "loading") setTimeout(function () { try { s.garantir(); } catch (t) {} }, 0); } catch (t) {}
a.BimBarraSnaps = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
