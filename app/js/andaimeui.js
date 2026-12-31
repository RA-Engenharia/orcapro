/*RA:de3998cf4420457e2ee70008bb83eeda:606ca00668dc3b07ff5a4397f0de1b8f*/
(function (a) {
"use strict";
var b = "andaimeTraco";
function c(_a, $a) { if (a[_a]) return a[_a]; if (typeof require === "function") { try { return require($a); } catch (ab) {} } return null; }
function d() { return c("Andaime", "./andaime.js"); }
function e() { return c("AndaimeTela", "./andaimetela.js"); }
function f() { return c("AndaimeDocs", "./andaimedocs.js"); }
function g() { return c("AndaimeCalc", "./andaimecalc.js"); }
function h() { return a.MetalProntas || null; }
function i() { return a.MetalProntasUI || null; }
function j() { return a.BIM || null; }
function k() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (_a) { return false; } }
function l(_a, $a) { if (_a == null || _a === "") return $a; var ab = Number(String(_a).replace(",", ".")); return isFinite(ab) ? ab : $a; }
function m(_a) { return Array.isArray(_a) ? _a : []; }
function n(_a) { return _a == null ? _a : JSON.parse(JSON.stringify(_a)); }
function o(_a) { return String(_a == null ? "" : _a).replace(/[&<>"']/g, function ($a) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[$a]; }); }
function p(_a, $a) { $a = $a == null ? 2 : $a; _a = l(_a, NaN); if (!isFinite(_a)) return "—"; return (Math.round(_a * Math.pow(10, $a)) / Math.pow(10, $a)).toFixed($a).replace(".", ","); }
function q(_a) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(_a); } catch ($a) {} }
function r(_a, $a, ab) { try { if (a.UI && a.UI.toast) a.UI.toast(_a, $a || "info", ab || 7000); } catch (bb) {} }
function s() { return typeof document !== "undefined" ? document : null; }
function t() { return new Date().toISOString(); }
function u() { return c("AndaimeAjuda", "./andaimeajuda.js"); }
function v(_a, $a) { var ab = u(); return ab ? ab.icone(_a, $a) : ""; }
function w(_a, $a) { var ab = u(); return ab ? ab.linhaHtml(_a, $a) : ""; }
function x(_a) { var $a = u(); return $a ? $a.txt(_a) : _a; }
var y = [
{ id: "met-andaime", tipo: "andaime", modo: "polilinha", rotulo: "Andaime\ntubo-roll", icone: "grade", grande: true, dica: "Andaime tubo-roll (tubo equipado). Trace a linha da face a trabalhar e digite a ALTURA que quer vencer: o andaime sobe em arame até ela, e ao fechar (Enter) já nasce montado — montantes, travessas, diagonais, bases, pisos, guarda-corpo, rodapé, escada, ancoragens e conexões — com o Montar inteligente ligado e o painel de cálculo, locação, montagem, checklist e aprovação. Tab troca o lado." },
{ id: "met-andaime-contorno", tipo: "andaime", modo: "contorno", rotulo: "Em volta de\nequipamento", icone: "grade", grande: true, dica: "Clique os cantos do contorno de um tanque ou equipamento e Enter fecha: o andaime nasce em volta (por fora; Tab troca para dentro), subindo até a altura digitada." },
{ id: "met-andaime-pranchas", tipo: "andaime", modo: null, acao: "pranchas", requer: "selecao", rotulo: "Pranchas\nexecutivas", icone: "grade", grande: true, dica: "Gera o JOGO COMPLETO de pranchas do andaime selecionado (A1): AND-01 planta e cortes A-A/B-B · AND-02 elevações · AND-03 isométrico e detalhes · AND-04 relação de peças, pesos, reações e ancoragens · AND-05 memorial, checklist e liberação. Sai em PDF (imprimir → salvar como PDF) e em DXF com o carimbo RA." },
{ id: "met-andaime-ifc", tipo: "andaime", modo: null, emBreve: true, rotulo: "A partir de\nvolumetria IFC", icone: "bloco", grande: true, dica: "Em breve (E6): monta o andaime em volta de um volume do modelo (tanque cilíndrico, caixa) lendo o contorno e a altura do topo." }
];
var z = [
{ id: "met-andaime-multi", tipo: "andaime", modo: "polilinha", sistema: "multidirecional", linha: "roseta", rotulo: "Andaime\nmultidirecional", icone: "grade", grande: true, dica: "Andaime multidirecional (postes com roseta a cada 0,50 m, travessas com cunha, piso metálico com alçapão e escada). Trace a linha da face a trabalhar e digite a ALTURA: o andaime sobe em arame até ela e, ao fechar (Enter), já nasce montado — postes, travessas, diagonais, bases, pisos, guarda-corpo, rodapé, alçapões, ancoragens — com o Montar inteligente e o painel de cálculo, locação, montagem (sequência do manual do fabricante), checklist e aprovação. Escolha a linha (roseta ou estribo) no painel do traçado. Tab troca o lado." }
];
function A() {
var _a = function ($a, ab, bb) { return [$a, ab, "sel", bb]; };
return [
["caminho", "Caminho da face — x z; x z… (m, relativo; os cliques preenchem)", "txt"], ["comprimento", "Comprimento (m) — sem caminho", "num"], ["contorno", "Contorno fechado — x z; x z… (os cliques preenchem)", "txt"],
_a("lado", "Lado do andaime (olhando do começo para o fim; no contorno: fora ou dentro)", [["esquerda", "À esquerda"], ["direita", "À direita"], ["fora", "Fora do contorno"], ["dentro", "Dentro do contorno"]]),
["altura", "Altura do piso de trabalho mais alto (m)", "num"], ["afastamento", "Afastamento da face (m) — confirmar RT", "num"], ["nPranchas", "Pranchões na largura (a largura sai deles; 0,30 m cada)", "int"], ["largura", "Largura forçada (m; 0 = pelas pranchas)", "num"],
["vaoMax", "Vão longitudinal máximo (m) — confirmar RT", "num"], ["levanteMax", "Levante máximo (m) — confirmar RT", "num"], ["hVarredor", "Travessa de base acima da base (m) — confirmar RT", "num"],
["pisos", "Pisos de trabalho: topo, todos ou alturas (2,0; 4,0)", "txt"], _a("piso", "Piso", [["madeira", "Prancha de madeira 0,24 × 0,045 m"], ["metalico", "Piso metálico com gancho 0,37 m"]]),
["guarda", "Guarda-corpo: travessão superior (m) — NR-18 18.9.4.2 a)", "num"], ["intermediaria", "Travessão intermediário (m) — NR-18 18.9.4.2 b)", "num"], ["rodape", "Rodapé: altura (m) — NR-18 18.9.4.2 c): mínimo 0,15", "num"], ["rodapeEsp", "Rodapé: espessura (m) — confirmar RT", "num"],
["guardaInterno", "Guarda-corpo também na linha interna (face)", "check"], ["tela", "Tela na face externa (NR-18 18.12.15)", "check"],
_a("sistema", "Sistema do andaime", [["tuboroll", "Tubo-roll (tubo equipado)"], ["multidirecional", "Multidirecional (roseta ou estribo)"]]), _a("linha", "Linha do multidirecional", [["roseta", "Roseta"], ["estribo", "Estribo"]]), ["larguraModulo", "Largura do módulo do multidirecional (m) — uma travessa da linha", "num"],
["tubo", "Tubo", "cat", ["HSSC"]], ["barras", "Comprimentos comerciais dos tubos (m)", "txt"], ["diagCada", "Diagonal de fachada a cada N vãos — confirmar RT", "int"], ["diagTransv", "Diagonal transversal", "check"],
_a("ancoragem", "Ancoragem", [["tubo", "Tubo de amarração + olhal na face"], ["nenhuma", "Nenhuma (só anel fechado ou torre que passa no 4×)"]]), ["ancH", "Ancoragem: espaçamento horizontal (m) — SEM FONTE, RT define", "num"], ["ancV", "Ancoragem: espaçamento vertical (m) — SEM FONTE, RT define", "num"],
_a("base", "Base", [["regulavel", "Regulável 120 × 120"], ["fixa", "Fixa"], ["rodizio", "Rodízio com trava"]]), ["calco", "Calço de madeira sob a base", "check"],
_a("acesso", "Acesso", [["auto", "Automático (NR-18: escada de mão por lance acima de 1,0 m)"], ["escada", "Escada de mão por lance (alçapão + ultrapassa 1 m)"], ["coletiva", "Torre de escada de uso coletivo"], ["marinheiro", "Escada marinheiro (NR-18 18.8.6.2)"], ["nenhum", "Nenhum (só com piso até 1,0 m)"]]), ["acessoPos", "Posição do acesso (0 = automático: 1º vão da cabeceira … 1 = último)", "num"],
["nr34Montantes", "Sem tubo de 4,50 a 6,00 m como montante a partir do 2º lance (NR-34.11.11, naval — referência)", "check"], ["conexoes3d", "Desenhar as braçadeiras no 3D", "check"]
];
}
function B() { var _a = i(); return _a ? _a.estado() : null; }
function C() { var _a = B(); return (_a && _a.caixas) || []; }
function D() { var _a = B(), $a = h(); return $a && _a ? $a.prontas(_a.caixas || [], _a.familias || []) : []; }
function E(_a) { return D().filter(function ($a) { return $a.id === String(_a) && $a.tipo === "andaime"; })[0] || null; }
function F(_a) {
var $a = C().filter(function (ab) { return String(ab.pronta) === String(_a) && ab.prontaInfo; });
return $a.filter(function (ab) { return ab.prontaInfo.ref && String(ab.prontaInfo.ref.id) === String(ab.id); })[0] || $a[$a.length - 1] || null;
}
function G() { return D().filter(function (_a) { return _a.tipo === "andaime"; }); }
function H(_a, $a, ab) {
var bb = F(_a), cb = j(), db = i(); if (!bb || !cb || !cb.editarLote) return false;
var eb = n(bb); $a(eb.prontaInfo);
return !!cb.editarLote({ op: "lote", id: String(db.novoId()), origem: "andaime-tela", pedido: ab || "Andaime", ops: [{ op: "apagar", id: bb.id }, { op: "criar", id: bb.id, caixa: eb }] });
}
function I(_a, $a, ab, bb) {
var cb = h(), db = i(), eb = j(), fb = E(_a); if (!cb || !db || !eb || !fb) return { ok: false, motivo: "O componente não está mais no modelo." };
var gb = 0, hb = cb.gerar("andaime", $a, function () { return db.novoId(); }, {});
if (!hb.ok) { r("Andaime: " + hb.motivo, "aviso", 9000); return hb; }
var ib = { tipo: "andaime", par: hb.par, em: t(), andaimeTela: n((fb.info && fb.info.andaimeTela) || {}) };
if (ab) ab(ib);
cb.identidade(hb, fb.id, ib, fb);
if (bb) hb.op.pedido = bb;
if (!eb.editarLote(hb.op)) { r("O editor recusou o andaime.", "erro"); hb.ok = false; return hb; }
return hb;
}
var J = null;
var K = null;
var L = null, M = true, N = "tuboroll";
var O = { t: 0, ativo: false };
function P(_a) {
if (!_a) return J;
if (_a.and) { _a.and.pts = _a.pts; J = _a.and; }
if (!_a.and) {
var $a = K || { modo: "polilinha" }, ab = {};
_a.and = e().novo({ sistema: $a.sistema, linha: $a.linha, modo: $a.modo, altura: $a.altura != null ? $a.altura : (L != null ? L : d().PADRAO.altura), inteligente: M, y0: i() ? i().cota() : 0, par: $a.par || {} });
_a.and.pts = _a.pts;
J = _a.and;
}
return _a.and;
}
function Q() { try { var _a = a.MetalCalcLivreUI; return _a && _a.localObra ? _a.localObra() : null; } catch ($a) { return null; } }
function R() { return !e().v0DoLocal(Q()); }
function S() {
var _a = J ? e().sistemaDe(J) : N;
return '<div class="andui-traco-txt" data-andui="traco-txt" role="status"></div>' +
'<div class="andui-traco-ctl">' +
'<label>Altura a vencer (m) ' + v("altura", _a) + '<input data-andui="altura" inputmode="decimal" autocomplete="off" spellcheck="false" aria-label="Altura do piso de trabalho em metros"></label>' +
'<label>Sistema ' + v("sistema", _a) + '<select data-andui="sistema" aria-label="Sistema do andaime">' + ["tuboroll", "multi-roseta", "multi-estribo"].map(function ($a) { return '<option value="' + $a + '">' + o(e().ROT_SISTEMA[$a]) + "</option>"; }).join("") + "</select></label>" +
'<label>Lado ' + v("lado", _a) + '<select data-andui="lado" aria-label="Lado do andaime"></select></label>' +
'<label class="andui-ck"><input type="checkbox" data-andui="intel"> Montar inteligente ' + v("intel", _a) + '</label>' +
'<button type="button" class="andui-bt pri" data-andui-acao="traco-fechar">Fechar (Enter)</button>' +
'<button type="button" class="andui-bt" data-andui-acao="traco-voltar">Voltar ponto (⌫)</button>' +
'<button type="button" class="andui-bt" data-andui-acao="traco-cancelar">Cancelar (Esc)</button>' +
'<details class="andui-aj-det" data-andui="aj-traco"><summary>Ajuda</summary>' + ["altura", "sistema", "lado", "intel", "V0", "categoria", "telaSombreamento", "faceAte"].map(function ($a) { return "<div><b>" + o(u().campo($a, _a).rot) + "</b><br>" + w($a, _a) + "</div>"; }).join("") + '</details>' +
'</div>' +
'<details class="andui-vento" data-andui="vento"' + (R() ? " open" : "") + '><summary>Local e vento</summary><div class="andui-vento-corpo">' +
'<label><span>V0 (m/s) ' + v("V0", _a) + '</span><input data-andui-v="V0" inputmode="decimal" autocomplete="off" aria-label="V0, velocidade básica do vento em metros por segundo"></label>' +
'<label><span>Categoria do terreno ' + v("categoria", _a) + '</span><select data-andui-v="categoria"><option value="">não informada (pior caso: I)</option>' + ["I", "II", "III", "IV", "V"].map(function ($a) { return "<option>" + $a + "</option>"; }).join("") + '</select></label>' +
'<label><span>Tipo de tela ' + v("telaSombreamento", _a) + '</span><select data-andui-v="telaSombreamento"><option value="">não informada (0,75)</option><option value="0.3">Tela aberta (30 % fechada)</option><option value="0.5">Tela 50 %</option><option value="0.75">Tela 75 %</option><option value="1">Lona (100 %)</option></select></label>' +
'<label><span>Face até a cota (m) ' + v("faceAte", _a) + '</span><input data-andui-v="faceAte" inputmode="decimal" autocomplete="off" placeholder="até o topo" aria-label="Cota até onde a face permite ancorar"></label>' +
'<small data-andui="vento-nota"></small></div></details>' +
'<div class="andui-traco-erro" data-andui="traco-erro" role="alert"></div>';
}
function T(_a, $a) {
var ab = s(); if (!ab) return null;
var bb = ab.querySelector('[data-andui="traco"]');
if (!_a && !$a) { if (bb) bb.remove(); return null; }
_();
if (!bb) {
bb = ab.createElement("div"); bb.className = "andui-traco"; bb.setAttribute("data-andui", "traco"); bb.setAttribute("role", "region"); bb.setAttribute("aria-label", "Traçado do andaime");
bb.innerHTML = S();
ab.body.appendChild(bb);
bb.addEventListener("click", function (pb) { var qb = pb.target && pb.target.closest ? pb.target.closest("[data-andui-acao]") : null; if (!qb) return; var rb = qb.getAttribute("data-andui-acao"); if (rb === "traco-fechar") Ya.fechar(); else if (rb === "traco-voltar") Ya.voltarPonto(); else if (rb === "traco-cancelar") Ya.cancelarTraco(); });
bb.addEventListener("change", function (pb) {
var qb = pb.target, rb = J; if (!rb || !qb) return;
if (qb.getAttribute("data-andui-v")) {
var sb = qb.getAttribute("data-andui-v"), tb = bb.querySelector('[data-andui="traco-erro"]'), ub = String(qb.value).trim();
var vb = ub === "" ? { ok: true } : e().aplicarPendencia({}, sb, ub);
tb.textContent = vb.ok ? "" : vb.erro; rb.vento = rb.vento || {}; if (vb.ok) { if (ub === "") delete rb.vento[sb]; else rb.vento[sb] = ub; } else qb.value = rb.vento[sb] != null ? rb.vento[sb] : "";
T(null, rb); return;
}
if (qb.getAttribute("data-andui") === "altura") { var wb = e().setAltura(rb, qb.value); bb.querySelector('[data-andui="traco-erro"]').textContent = wb || ""; if (!wb) L = rb.altura; else qb.value = p(rb.altura, 2); Ya.redesenhar(); }
else if (qb.getAttribute("data-andui") === "sistema") { e().setSistema(rb, qb.value); N = qb.value; Ya.redesenhar(); q("Sistema: " + e().ROT_SISTEMA[qb.value] + "."); }
else if (qb.getAttribute("data-andui") === "lado") { rb.lado = qb.value; rb.hVis = 0; Ya.redesenhar(); }
else if (qb.getAttribute("data-andui") === "intel") { rb.inteligente = !!qb.checked; M = rb.inteligente; }
});
bb.addEventListener("input", function (pb) { ba(pb.target, J ? e().sistemaDe(J) : N); });
bb.addEventListener("keydown", function (pb) { if (pb.key === "Enter" && pb.target && pb.target.getAttribute && pb.target.getAttribute("data-andui") === "altura") { pb.preventDefault(); pb.stopPropagation(); pb.target.dispatchEvent(new Event("change", { bubbles: true })); pb.target.blur(); } if (pb.key === "Escape") pb.stopPropagation(); }, true);
}
var cb = $a || J;
if (cb) {
var db = bb.querySelector('[data-andui="altura"]'); if (db && ab.activeElement !== db) db.value = p(cb.altura, 2);
var eb = bb.querySelector('[data-andui="lado"]'), fb = e().LADOS[cb.modo];
if (eb && eb.getAttribute("data-modo") !== cb.modo) { eb.setAttribute("data-modo", cb.modo); eb.innerHTML = fb.map(function (pb) { return '<option value="' + pb + '">' + o(pb.charAt(0).toUpperCase() + pb.slice(1)) + "</option>"; }).join(""); }
if (eb) eb.value = cb.lado;
var gb = bb.querySelector('[data-andui="intel"]'); if (gb) gb.checked = !!cb.inteligente;
var hb = bb.querySelector('[data-andui="sistema"]'); if (hb) hb.value = e().sistemaDe(cb);
}
if (cb) {
var ib = e().v0DoLocal(Q()), jb = bb.querySelector('[data-andui-v="V0"]'), kb = bb.querySelector('[data-andui="vento-nota"]'), lb = cb.vento || {};
if (jb) jb.placeholder = ib ? "automático: " + p(ib.v0, 0) : "informe";
if (kb) kb.textContent = (lb.V0 ? "V0 digitado pelo responsável técnico. " : (ib ? "V0 = " + p(ib.v0, 0) + " m/s — " + ib.fonte + ". Digite para trocar. " : "Sem coordenadas no cadastro da obra: informe o V0 (sem ele o vento fica NÃO VERIFICADO). ")) + "Face vazia = «até o topo» — confirmar. O Montar inteligente roda com estes dados.";
}
if (_a && _a.texto) {
var mb = bb.querySelector('[data-andui="traco-txt"]'); mb.textContent = ""; var nb = ab.createElement("b"); nb.textContent = _a.texto.t; mb.appendChild(nb);
if (_a.texto.s) { var ob = ab.createElement("small"); ob.textContent = _a.texto.s; mb.appendChild(ob); }
bb.className = "andui-traco " + (_a.texto.cls || ""); bb.setAttribute("data-andui-estado", _a.texto.cls || "");
}
return bb;
}
function U() {
var _a = Ya;
return {
rotulo: "Traçar o andaime (altura a vencer)", orto: true,
dica: function ($a) {
var ab = P($a); if (!ab) return "";
var bb = ab.modo === "contorno" ? "Andaime em volta do equipamento: clique os cantos do contorno (3 ou mais), Enter fecha. " : "Andaime: clique os pontos da face a trabalhar, Enter fecha (2 pontos ou mais). ";
bb += "Digite a altura no painel; Tab troca o lado (" + e().ROT_LADO[ab.lado] + "), Backspace volta um ponto, Esc cancela — no 3D ou na planta.";
T(null, ab); return bb;
},
ponto: function ($a, ab, bb) {
var cb = P($a); e().clicar(cb, ab);
var db = e().previa(cb, null); T(db, cb);
bb._dica(); if (bb._3d) bb._3d.redesenhar();
return true;
},
previa: function ($a, ab, bb) {
var cb = P($a); cb.y0 = cb.pts.length ? cb.pts[0][1] : (ab ? ab[1] : cb.y0);
var db = e().previa(cb, ab); _a.ultimaPrevia = db; T(db, cb);
if (db.subindo) _a._animar(db);
if (!db.ok) return null;
var eb = [], fb = db.segs;
function gb(hb, ib) { for (var jb = 0; jb + 5 < hb.length; jb += 6) eb.push({ a: [hb[jb], hb[jb + 1], hb[jb + 2]], b: [hb[jb + 3], hb[jb + 4], hb[jb + 5]], p: ib }); }
gb(fb.tubos, "Tubo"); gb(fb.piso, "Piso"); gb(fb.ancor, "Tubo"); gb(fb.guarda, "guarda-corpo");
return { ok: true, linhas: eb, resumo: db.texto.t, avisos: [], corPrevia: null, pv: db };
},
pintar: function ($a, ab, bb, cb) {
var db = P($a); if (!db || !db.pts.length || !ab) return;
var eb = e().pontosComCursor(db, ab), fb = [];
for (var gb = 1; gb < eb.length; gb++) fb.push(eb[gb - 1][0], eb[gb - 1][1] + 0.02, eb[gb - 1][2], eb[gb][0], eb[gb][1] + 0.02, eb[gb][2]);
if (db.modo === "contorno" && eb.length >= 3) fb.push(eb[eb.length - 1][0], eb[0][1] + 0.02, eb[eb.length - 1][2], eb[0][0], eb[0][1] + 0.02, eb[0][2]);
var hb = cb.linhas(fb, cb.cor("--verde", "#15803d"), 1); if (hb) cb.grp.add(hb);
var ib = _a.ultimaPrevia, jb = eb[0][1], kb = eb[0], lb = [kb[0], jb, kb[2], kb[0], jb + db.altura, kb[2]];
var mb = ib && ib.ok ? Math.min(ib.hVis, db.altura) : 0;
var nb = cb.linhas(lb, cb.cor(ib && ib.ok && !ib.subindo ? "--verde" : "--vermelho", "#c0392b"), 1); if (nb) cb.grp.add(nb);
if (ib && ib.ok) {
var ob = [], pb = m(ib.modelo.niveis);
pb.forEach(function (rb) { var sb = rb.yPiso != null ? rb.yPiso : rb.y; if (sb > ib.hVis + 1e-6 || !(rb.piso || rb.yPiso != null)) return; ob.push(kb[0] - 0.25, jb + sb, kb[2], kb[0] + 0.25, jb + sb, kb[2]); });
var qb = cb.linhas(ob, cb.cor("--verde", "#15803d"), 1); if (qb) cb.grp.add(qb);
}
},
enter: function ($a, ab) { _a.fechar(); },
voltar: function ($a) { var ab = P($a); e().voltar(ab); T(e().previa(ab, null), ab); },
cancelar: function () { T(null, null); J = null; K = null; _a.ultimaPrevia = null; }
};
}
function V() { var _a = i(); return _a && _a._3d && _a._3d.cena ? _a._3d.cena() : null; }
function W(_a) {
var $a = V(); if (!$a) return false; var ab = $a.scene.getObjectByName(_a); if (!ab) return false;
ab.children.slice().forEach(function (bb) { ab.remove(bb); if (bb.material && bb.material.dispose) bb.material.dispose(); });
$a.scene.remove(ab); if (ab.userData && ab.userData.geos) ab.userData.geos.forEach(function (bb) { bb.dispose(); });
return true;
}
function X(_a, $a) {
var ab = V(); if (!ab) return 0; W(_a);
var bb = ab.THREE, cb = new bb.Group(); cb.name = _a; var db = new bb.CylinderGeometry(1, 1, 1, 10), eb = new bb.BoxGeometry(1, 1, 1), fb = new bb.SphereGeometry(1, 10, 8), gb = {}, hb = 0;
cb.userData.geos = [db, eb, fb];
function ib(kb) { if (!gb[kb]) gb[kb] = new bb.MeshBasicMaterial({ color: kb, transparent: true, opacity: 0.96, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); return gb[kb]; }
var jb = new bb.Vector3(0, 1, 0);
$a.forEach(function (kb) {
var lb;
if (kb.k === "cil") {
var mb = new bb.Vector3(kb.a[0], kb.a[1], kb.a[2]), nb = new bb.Vector3(kb.b[0], kb.b[1], kb.b[2]), ob = nb.clone().sub(mb), pb = ob.length(); if (pb < 1e-6) return;
lb = new bb.Mesh(db, ib(kb.cor)); lb.position.copy(mb.clone().add(nb).multiplyScalar(0.5)); lb.scale.set(kb.r, pb, kb.r); lb.quaternion.setFromUnitVectors(jb, ob.normalize());
} else if (kb.k === "caixa") {
lb = new bb.Mesh(eb, ib(kb.cor)); lb.position.set(kb.c[0], kb.c[1], kb.c[2]); lb.scale.set(kb.L, kb.h, kb.larg); lb.rotation.y = kb.giro;
} else { lb = new bb.Mesh(fb, ib(kb.cor)); lb.position.set(kb.c[0], kb.c[1], kb.c[2]); lb.scale.set(kb.r, kb.r, kb.r); }
lb.userData.andId = kb.id; lb.userData.andEstado = kb.estado; lb.raycast = function () {}; lb.renderOrder = 5; cb.add(lb); hb++;
});
ab.scene.add(cb); return hb;
}
var Y = [["resumo", "Resumo"], ["calculo", "Cálculo"], ["simulacao", "Simulação"], ["locacao", "Locação"], ["montagem", "Montagem"], ["checklist", "Checklist"], ["aprovacao", "Aprovação"], ["documentos", "Documentos"]];
var Z = null;
function _() {
var _a = s(); if (!_a || _a.getElementById("andui-css")) return;
var $a = _a.createElement("style"); $a.id = "andui-css";
$a.textContent =
".andui-traco{position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:62;width:min(860px,94vw);padding:5px 14px;border-radius:10px;font-size:13px;line-height:1.35;background:var(--surface);color:var(--texto);border:2px solid var(--linha);box-shadow:0 4px 18px rgba(0,0,0,.22)}" +
".andui-traco.falta{border-color:var(--vermelho)}.andui-traco.ok{border-color:var(--verde)}.andui-traco-txt b{display:block}.andui-traco-txt small{display:block;color:var(--texto-fraco);font-size:11.5px;margin-top:2px}" +
".andui-traco-ctl{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;margin-top:4px}.andui-traco-ctl label{display:flex;gap:6px;align-items:center;font-size:12px}.andui-traco-ctl input:not([type=checkbox]){width:74px;min-height:30px;text-align:right}.andui-traco-ctl select{min-height:30px}" +
".andui-vento{margin-top:2px;font-size:12px}.andui-vento summary{cursor:pointer;font-weight:700}.andui-vento-corpo{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px 10px;margin-top:6px}.andui-vento-corpo label{display:flex;flex-direction:column;gap:2px;font-size:11.5px}.andui-vento-corpo input,.andui-vento-corpo select{min-height:28px}.andui-vento-corpo small{grid-column:1 / -1;color:var(--texto-fraco);font-size:10.5px;line-height:1.25}" +
".andui-traco-erro{color:var(--vermelho);font-size:12px;min-height:1.1em}" +
".andui-bt{min-height:30px;padding:3px 11px;border-radius:8px;border:1px solid var(--linha-forte,var(--linha));background:var(--surface);color:var(--texto);cursor:pointer;font-size:12.5px}.andui-bt:hover{border-color:var(--aco)}.andui-bt:focus-visible{outline:2px solid var(--aco);outline-offset:1px}.andui-bt.pri{background:var(--aco);color:var(--sobre-aco,#fff);border-color:var(--aco)}.andui-bt[disabled]{opacity:.55;cursor:not-allowed}.andui-bt.perigo{border-color:var(--vermelho);color:var(--vermelho)}" +
".andui-painel{position:fixed;top:56px;right:0;bottom:0;width:min(520px,100vw);z-index:70;display:flex;flex-direction:column;background:var(--surface);color:var(--texto);border-left:2px solid var(--linha);box-shadow:-6px 0 22px rgba(0,0,0,.2);font-size:13px}" +
".andui-cab{display:flex;align-items:flex-start;gap:8px;padding:10px 14px 6px}.andui-cab b{font-size:14.5px}.andui-cab small{display:block;color:var(--texto-fraco);font-size:11.5px}.andui-x{margin-left:auto}" +
".andui-abas{display:flex;flex-wrap:wrap;gap:2px;padding:0 10px;border-bottom:1px solid var(--linha)}.andui-aba{border:0;background:none;color:var(--texto-fraco);padding:7px 9px;cursor:pointer;font-size:12.5px;border-bottom:3px solid transparent}.andui-aba[aria-selected=true]{color:var(--texto);font-weight:700;border-bottom-color:var(--aco)}.andui-aba:focus-visible{outline:2px solid var(--aco)}" +
".andui-corpo{flex:1;overflow:auto;padding:12px 14px 40px}.andui-corpo h3{font-size:13.5px;margin:14px 0 6px}.andui-corpo h3:first-child{margin-top:0}.andui-corpo p{margin:0 0 6px}.andui-mut{color:var(--texto-fraco);font-size:12px}" +
".andui-msg{padding:7px 10px;border-radius:8px;border:1px solid var(--linha);margin-bottom:10px}.andui-msg.erro{border-color:var(--vermelho);color:var(--vermelho)}.andui-msg.ok{border-color:var(--verde)}" +
".andui-tab{width:100%;border-collapse:collapse;font-size:12px}.andui-tab th,.andui-tab td{border-bottom:1px solid var(--linha);padding:4px 5px;text-align:left;vertical-align:top}.andui-tab td.n,.andui-tab th.n{text-align:right;white-space:nowrap}.andui-tab tr[data-vid]{cursor:pointer}.andui-tab tr[data-vid]:hover{background:rgba(127,127,127,.1)}" +
".andui-chip{display:inline-block;padding:1px 8px;border-radius:99px;font-size:11.5px;font-weight:700;border:1px solid currentColor;white-space:nowrap}.andui-chip.ok{color:var(--verde)}.andui-chip.atencao{color:#b45309}.andui-chip.falha{color:var(--vermelho)}.andui-chip.nao_verificado{color:var(--texto-fraco)}" +
".andui-rt{border:2px solid #b45309;border-radius:10px;padding:9px 11px;margin:8px 0}.andui-rt h3{margin:0 0 6px;color:#b45309}.andui-rt .lin{display:grid;grid-template-columns:1fr 110px auto;gap:6px 8px;align-items:center;margin:6px 0}.andui-rt .lin small{grid-column:1 / -1;color:var(--texto-fraco);font-size:11px;margin-top:-3px}.andui-rt input,.andui-rt select{min-height:28px;width:100%}" +
".andui-mud{display:flex;gap:8px;align-items:flex-start;border:1px solid var(--linha);border-radius:8px;padding:6px 8px;margin:5px 0}.andui-mud.desfeita{opacity:.55}.andui-mud div{flex:1}.andui-mud small{display:block;color:var(--texto-fraco);font-size:11px}" +
".andui-med{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}.andui-med div{border:1px solid var(--linha);border-radius:8px;padding:5px 8px}.andui-med small{display:block;color:var(--texto-fraco);font-size:11px}" +
".andui-leg{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.andui-leg span{display:inline-flex;align-items:center;gap:5px;font-size:12px}.andui-leg i{width:12px;height:12px;border-radius:3px;display:inline-block}" +
".andui-form{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px 10px;margin:6px 0}.andui-form label{display:flex;flex-direction:column;gap:2px;font-size:11.5px}.andui-form input,.andui-form select,.andui-form textarea{min-height:28px}" +
".andui-chk{border:1px solid var(--linha);border-radius:8px;padding:6px 8px;margin:5px 0}.andui-chk .rb{display:flex;gap:5px;margin-top:4px;flex-wrap:wrap;align-items:center}.andui-chk .rb .andui-bt[aria-pressed=true]{background:var(--aco);color:var(--sobre-aco,#fff)}.andui-chk.nc{border-color:var(--vermelho)}.andui-chk small{color:var(--texto-fraco);font-size:11px}" +
".andui-cartao{border-radius:10px;padding:12px;text-align:center;font-weight:800;font-size:15px;color:#fff;margin:6px 0}.andui-cartao.verde{background:#1f7a3d}.andui-cartao.amarelo{background:#d9a400}.andui-cartao.vermelho{background:#b3261e}.andui-cartao.nulo{background:#5b6673}" +
".andui-sis{border:1px solid var(--linha);border-radius:10px;padding:8px 10px;margin:8px 0}.andui-sis h3{margin:0 0 6px}.andui-form .ck{flex-direction:row;align-items:center;gap:6px}" +
".andui-hist{list-style:none;padding:0;margin:0;font-size:12px}.andui-hist li{border-left:3px solid var(--linha);padding:2px 0 2px 8px;margin:3px 0}" +
".andui-i{display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;margin-left:3px;border-radius:50%;border:1px solid var(--aco);color:var(--aco);font-size:10px;line-height:1;cursor:help;vertical-align:middle;user-select:none}.andui-i:focus-visible{outline:2px solid var(--aco);outline-offset:1px}" +
".andui-aj{display:block;color:var(--texto-fraco);font-size:10.5px;line-height:1.28;margin-top:2px;font-weight:400}.andui-aj b{font-weight:700}.andui-aviso{display:block;color:var(--vermelho);font-size:11px;line-height:1.25;margin-top:2px}[aria-invalid=true]{border-color:var(--vermelho)!important}" +
".andui-aj-det{font-size:12px;position:relative}.andui-traco .andui-aj-det[open]>div{max-width:300px}.andui-aj-det summary{cursor:pointer;font-weight:700}.andui-aj-det div{margin:4px 0}.andui-form{grid-template-columns:repeat(auto-fill,minmax(210px,1fr))!important}.andui-form .ck{flex-wrap:wrap}.andui-form .ck .andui-aj{flex-basis:100%}" +
".andui-faixa{display:flex;flex-wrap:wrap;gap:8px;align-items:center;border:2px solid #b45309;border-radius:10px;padding:8px 10px;margin:10px 0}" +
".andui-diag{border:1px solid var(--linha);border-left:5px solid var(--linha);border-radius:10px;padding:9px 11px;margin:10px 0}.andui-diag.falha{border-left-color:var(--vermelho)}.andui-diag.atencao{border-left-color:#b45309}.andui-diag.nao_verificado{border-left-color:var(--texto-fraco)}.andui-diag.ok{border-left-color:var(--verde)}" +
".andui-diag p{margin:5px 0}.andui-diag-cab{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.andui-diag small{display:block;color:var(--texto-fraco);font-size:11.5px;margin:2px 0}.andui-diag .lin{display:grid;grid-template-columns:1fr 110px auto;gap:6px 8px;align-items:center;margin:6px 0}.andui-diag .lin .andui-aj{grid-column:1 / -1}.andui-diag .lin input:not([type=checkbox]),.andui-diag .lin select{min-height:28px;width:100%}" +
".andui-op{border:1px solid var(--linha);border-radius:8px;padding:7px 9px;margin:6px 0}.andui-op.rec{border-color:var(--verde);background:rgba(31,157,85,.07)}.andui-op-t{margin:3px 0;font-weight:600}.andui-op .andui-bt{margin-top:5px}" +
".andui-memo-det td{background:rgba(127,127,127,.06)}.andui-tab tr[data-memo]{cursor:pointer}.andui-tab tr[data-memo]:hover{background:rgba(127,127,127,.1)}" +
"@media (max-width:760px){.andui-painel{top:0;width:100vw}.andui-traco{bottom:8px}}";
_a.head.appendChild($a);
}
var $ = ["data-andui-cab", "data-andui-mp", "data-andui-p", "data-andui-pj", "data-andui-v", "data-andui-ip", "data-andui-ipj", "data-andui-f"];
function aa(_a) {
if (!_a || !_a.getAttribute) return null;
for (var $a = 0; $a < $.length; $a++) { var ab = _a.getAttribute($[$a]); if (ab) return ab; }
var bb = _a.getAttribute("data-andui"); return /^(altura|sistema|lado|intel)$/.test(bb || "") ? bb : null;
}
function ba(_a, $a) {
var ab = aa(_a), bb = u(); if (!ab || !bb || !bb.campo(ab) || !_a.parentNode) return;
var cb = _a.type === "checkbox" ? "" : bb.validar(ab, _a.value, $a), db = _a.parentNode, eb = db.querySelector('[data-aj-aviso="' + ab + '"]');
if (!cb) { if (eb) eb.remove(); _a.removeAttribute("aria-invalid"); return; }
if (!eb) { eb = s().createElement("small"); eb.className = "andui-aviso"; eb.setAttribute("data-aj-aviso", ab); eb.setAttribute("role", "alert"); _a.parentNode.insertBefore(eb, _a.nextSibling); }
eb.textContent = cb; _a.setAttribute("aria-invalid", "true");
}
function ca() { var _a = s(); return _a ? _a.querySelector('[data-andui="painel"]') : null; }
function da() {
if (!Z) return null;
var _a = E(Z.gid); if (!_a || !_a.info || !_a.info.par) return null;
var $a = h().parParaRefazer(_a);
return { alvo: _a, par: $a, ap: f().Aprovacao.ler(_a.info.aprovacao), tela: _a.info.andaimeTela || {} };
}
var ea = { k: null, v: null };
function fa(_a) { var $a = JSON.stringify(_a); if (ea.k === $a) return ea.v; var ab = e().recalcular(_a); ea.k = $a; ea.v = ab; return ab; }
function ga(_a, $a) { return '<span class="andui-chip ' + o(_a) + '">' + o($a || e().ROT_ESTADO[_a] || _a) + "</span>"; }
function ha() { if (!Z || !Z.msg) return ""; return '<div class="andui-msg ' + (Z.msg.erro ? "erro" : "ok") + '" role="' + (Z.msg.erro ? "alert" : "status") + '" data-andui="msg">' + o(Z.msg.t) + "</div>"; }
function ia(_a, $a) { if (Z) Z.msg = { t: _a, erro: !!$a }; if ($a) r(_a, "aviso", 9000); }
function ja() { var _a = {}; try { if (a.Empresa && a.Empresa.dados) _a = a.Empresa.dados() || {}; } catch ($a) {} return _a; }
function ka(_a) { return e().cabPreenchido(_a.tela.cab, _a.ap, ja()); }
var la = [["empresa", "Empresa"], ["responsavel", "Responsável técnico (nome)"], ["tituloProfissional", "Título profissional (Eng. Civil / Eng. Mecânico…)"], ["registro", "Registro CREA/CAU"], ["art", "ART nº"],
["proprietario", "Contratante / Proprietário"], ["obra", "Obra"], ["local", "Local"], ["andaime", "Código do andaime"], ["revisao", "Revisão"], ["data", "Data"]];
function ma(_a) { return la.map(function ($a) { return '<label>' + $a[1] + ' ' + v($a[0]) + '<input data-andui-cab="' + $a[0] + '" value="' + o(_a[$a[0]]) + '" autocomplete="off">' + w($a[0]) + '</label>'; }).join(""); }
function na(_a) {
var $a = ka(_a);
return '<div data-andui="bloco-rt"><h3>Responsável técnico e obra</h3><p class="andui-mut">Estes dados vão para o carimbo das pranchas e para o memorial. Campo vazio usa a aprovação do projeto e o cadastro da empresa; o que não existe fica em branco, nunca inventado.</p>' +
'<div class="andui-form" data-andui="cab-rt">' + ma($a) + "</div></div>";
}
function oa(_a, $a) { return u() && u().campo(_a.campo, $a) ? w(_a.campo, $a) : "<small>" + o(_a.dica) + "</small>"; }
function pa(_a, $a) {
var ab = "", bb = e().sistemaDe(_a.par);
if (_a.tela.fonteV0) ab += '<p class="andui-mut" data-andui="fonte-v0">V0 — fonte: ' + o(_a.tela.fonteV0) + ".</p>";
ab += '<div class="andui-rt" data-andui="pendencias-rt"><h3>Pendências do responsável técnico</h3><p class="andui-mut">O sistema não tem estes dados e não os inventa. Sem eles a verificação correspondente fica NÃO VERIFICADA (cinza) — nunca verde.</p>';
e().pendenciasRT(_a.par, $a && $a.calc).forEach(function (cb) {
if (cb.tipo === "marca") {
ab += '<div class="lin" data-andui-pend="' + o(cb.campo) + '"><label for="andp-' + o(cb.campo) + '">' + o(cb.rotulo) + " " + (cb.informado ? ga("ok", "conferido") : ga("atencao", "pendente")) + " " + v(cb.campo, bb) + "</label>";
ab += '<label style="display:inline-flex;gap:5px;align-items:center"><input type="checkbox" id="andp-' + o(cb.campo) + '" data-andui-p="' + o(cb.campo) + '"' + (cb.valor ? " checked" : "") + '> ' + o(cb.campo === "ventoParaleloRT" ? "Vento paralelo à fachada conferido pelo RT" : (cb.rotuloMarca || "Conferido pelo RT")) + '</label>';
ab += '<input data-andui-pj="' + o(cb.campo) + '" placeholder="Justificativa do RT (mín. 15 caracteres)" value="' + o(cb.justificativa || "") + '" autocomplete="off" aria-label="Justificativa do RT: ' + o(cb.rotulo) + '">';
ab += '<button type="button" class="andui-bt" data-andui-acao="pend-aplicar" data-campo="' + o(cb.campo) + '">Aplicar</button>' + oa(cb, bb) + "</div>";
return;
}
var db = cb.valor == null ? "" : (cb.tipo === "num" ? p(cb.valor, cb.campo === "telaSombreamento" ? 2 : 2) : cb.valor);
ab += '<div class="lin" data-andui-pend="' + o(cb.campo) + '"><label for="andp-' + o(cb.campo) + '">' + o(cb.rotulo) + " " + (cb.informado ? ga("ok", "informado") : ga("atencao", cb.valor != null && !cb.confirmado ? "confirmar" : "pendente")) + " " + v(cb.campo, bb) + "</label>";
if (cb.tipo === "sel") ab += '<select id="andp-' + o(cb.campo) + '" data-andui-p="' + o(cb.campo) + '"><option value="">—</option>' + cb.ops.map(function (eb) { return '<option value="' + eb + '"' + (String(cb.valor) === eb ? " selected" : "") + ">" + eb + "</option>"; }).join("") + "</select>";
else ab += '<input id="andp-' + o(cb.campo) + '" data-andui-p="' + o(cb.campo) + '" inputmode="decimal" value="' + o(db) + '" autocomplete="off">';
ab += '<button type="button" class="andui-bt" data-andui-acao="pend-aplicar" data-campo="' + o(cb.campo) + '">Aplicar</button>';
if (cb.confirma) ab += '<small><label style="display:inline-flex;gap:5px;align-items:center"><input type="checkbox" data-andui-pc="' + o(cb.campo) + '"' + (cb.confirmado ? " checked" : "") + '> Confirmo como RT (preciso confirmar para a verificação contar)</label></small>';
ab += oa(cb, bb) + "</div>";
});
ab += "</div>";
return ab;
}
function qa(_a) {
var $a = e().sistemaDe(_a.par), ab = $a !== "tuboroll", bb = '<div class="andui-sis" data-andui="sistema-bloco"><h3>Sistema do andaime</h3>';
bb += '<div class="andui-form"><label>Sistema ' + v("sistema", $a) + '<select data-andui-f="sistema" aria-label="Sistema do andaime">' + ["tuboroll", "multi-roseta", "multi-estribo"].map(function (cb) { return '<option value="' + cb + '"' + (cb === $a ? " selected" : "") + ">" + o(e().ROT_SISTEMA[cb]) + "</option>"; }).join("") + "</select>" + w("sistema", $a) + "</label></div>";
bb += '<p><button type="button" class="andui-bt" data-andui-acao="sistema-trocar">Trocar o sistema</button> <span class="andui-mut">Refaz o andaime no lugar com o mesmo traçado e a mesma altura; os parâmetros voltam ao padrão do sistema novo e a aprovação volta para «em revisão».</span></p>';
if (ab) {
bb += '<h3 style="margin-top:10px">Parâmetros do multidirecional</h3><div class="andui-form" data-andui="param-multi">';
e().PARAMETROS_MULTI.forEach(function (cb) {
var db = _a.par[cb.id], eb = 'andmp-' + cb.id;
if (cb.tipo === "check") bb += '<label class="ck" for="' + eb + '"><input type="checkbox" id="' + eb + '" data-andui-mp="' + cb.id + '"' + (db === false || db === "false" ? "" : " checked") + "> " + o(cb.rotulo) + " " + v(cb.id, $a) + w(cb.id, $a) + "</label>";
else if (cb.id === "larguraModulo") bb += '<label>' + o(cb.rotulo) + ' ' + v(cb.id, $a) + '<select id="' + eb + '" data-andui-mp="' + cb.id + '">' + e().largurasDaLinha(_a.par.linha).map(function (gb) { return '<option value="' + gb + '"' + (Math.abs(l(db, 0) - gb) < 1e-6 ? " selected" : "") + ">" + p(gb, 2) + " m</option>"; }).join("") + "</select>" + w(cb.id, $a) + "</label>";
else if (cb.tipo === "sel") { var fb = cb.id === "pisos" ? (String(db) === "todos" ? "todos" : "topo") : String(db); bb += '<label>' + o(cb.rotulo) + ' ' + v(cb.id, $a) + '<select id="' + eb + '" data-andui-mp="' + cb.id + '">' + cb.ops.map(function (gb) { return '<option value="' + gb[0] + '"' + (gb[0] === fb ? " selected" : "") + ">" + o(gb[1]) + "</option>"; }).join("") + "</select>" + w(cb.id, $a) + "</label>"; }
else bb += '<label>' + o(cb.rotulo) + ' ' + v(cb.id, $a) + '<input id="' + eb + '" data-andui-mp="' + cb.id + '" inputmode="decimal" value="' + o(p(db, cb.int ? 0 : 2)) + '" autocomplete="off">' + w(cb.id, $a) + '</label>';
});
bb += '</div><p><button type="button" class="andui-bt pri" data-andui-acao="multi-aplicar">Aplicar os parâmetros</button> <span class="andui-mut">Guarda-corpo do multidirecional: travessão a 1,00 m e intermediário a 0,50 m (NR-18 18.12.15.2). A altura se muda em «Altura a vencer».</span></p>';
}
return bb + "</div>";
}
function ra(_a, $a) {
var ab = $a.modelo.medidas, bb = $a.calc, cb = e().verificacoes(bb), db = cb.filter(function (jb) { return jb.estado === "falha"; }).length, eb = cb.filter(function (jb) { return jb.estado === "atencao"; }).length, fb = cb.filter(function (jb) { return jb.estado === "nao_verificado"; }).length;
var gb = db === 0, hb = "";
hb += "<h3>Situação</h3>";
hb += '<p>' + (gb ? ga(fb || eb ? "atencao" : "ok", fb || eb ? "passou, com pendências" : "passou em tudo") : ga("falha", "NÃO passou")) + " <span class=\"andui-mut\">" + (db ? db + " verificação(ões) reprovada(s). " : "") + (eb ? eb + " em atenção. " : "") + (fb ? fb + " não verificada(s) por falta de dado do RT." : "") + "</span></p>";
hb += '<p class="andui-mut" data-andui="aviso-calculo">' + o(bb.resumo || "") + "</p>";
hb += '<div class="andui-med">' + [["Comprimento", p(ab.comprimento) + " m"], ["Largura", p(ab.largura) + " m"], ["Piso mais alto", p(ab.alturaPiso) + " m"], ["Vãos × levantes", ab.nVaos + " × " + ab.nLevantes], ["Pisos de trabalho", ab.nPisos], [$a.modelo.sistema === "multidirecional" ? "Postes" : "Prumadas", $a.modelo.sistema === "multidirecional" ? ab.nPostes : ab.nMontantes], ["Ancoragens", ab.nAncoragens], ["Área de piso", p(ab.areaPiso != null ? ab.areaPiso : ab.areaForrada) + " m²"], ["Peso do conjunto", p(ab.pesoTotal, 0) + " kg"], ["Tubos", ab.nTubos], ["Conexões", ab.nConexoesTotal], ["Tela", p($a.modelo.tela ? $a.modelo.tela.area : 0) + " m²"]].map(function (jb) { return "<div><small>" + o(jb[0]) + "</small><b>" + o(jb[1]) + "</b></div>"; }).join("") + "</div>";
hb += "<h3>Altura a vencer</h3>" + '<div class="andui-form"><label>Altura do piso de trabalho (m) ' + v("altura", e().sistemaDe(_a.par)) + '<input data-andui-f="altura" inputmode="decimal" value="' + o(p(_a.par.altura, 2)) + '">' + w("altura", e().sistemaDe(_a.par)) + '</label></div>' +
'<p><button type="button" class="andui-bt pri" data-andui-acao="altura-aplicar">Aplicar a altura</button> <button type="button" class="andui-bt" data-andui-acao="reinteligente" title="Roda de novo o gerador que corrige o andaime e lista o que mudou">Refazer com Montar inteligente</button> <button type="button" class="andui-bt" data-andui-acao="param-dialogo">Parâmetros avançados…</button></p>' +
'<p class="andui-mut">Mudar a altura (ou qualquer parâmetro) refaz o andaime no lugar. Aprovado/liberado volta para «em revisão» com o cartão vermelho.</p>';
var ib = m(_a.tela.mudancas);
hb += "<h3>O que o Montar inteligente mudou</h3>";
if (!ib.length) hb += '<p class="andui-mut" data-andui="sem-mudancas">Nenhuma mudança: o andaime passou com os valores que você pediu' + (_a.tela.inteligente === false ? " (Montar inteligente desligado)." : ".") + "</p>";
else hb += '<p class="andui-mut">O gerador ajustou ' + ib.length + " parâmetro(s) para o andaime passar. Cada um se desfaz sozinho — o cálculo mostra o que acontece.</p>" +
ib.map(function (jb) {
return '<div class="andui-mud' + (jb.desfeita ? " desfeita" : "") + '" data-andui-mud="' + o(jb.id) + '"><div><b>' + o(jb.texto) + "</b><small>" + o(jb.motivo) + "</small></div>" +
(jb.desfeita ? '<span class="andui-mut">desfeita</span>' : '<button type="button" class="andui-bt" data-andui-acao="desfazer" data-k="' + o(jb.id) + '">Desfazer</button>') + "</div>";
}).join("");
hb += na(_a);
hb += qa(_a);
hb += pa(_a, $a);
if (m($a.pendenciasTexto).length) hb += '<h3>Hipóteses em uso</h3><ul class="andui-mut">' + $a.pendenciasTexto.map(function (jb) { return "<li>" + o(jb) + "</li>"; }).join("") + "</ul>";
return hb;
}
var sa = { k: null, v: null };
function ta(_a, $a) { var ab = JSON.stringify(_a.par); if (sa.k === ab) return sa.v; var bb = e().diagnostico(_a.par, $a.calc); sa.k = ab; sa.v = bb; return bb; }
function ua(_a) { return e().sistemaDe(_a.par); }
function va(_a, $a, ab) {
var bb = o(_a.campo), cb = '<div class="lin" data-andui-il="' + bb + '"><label>' + o(_a.rotulo) + " " + v(_a.campo, $a) + "</label>";
if (_a.tipo === "marca") {
cb += '<label class="ck"><input type="checkbox" data-andui-ip="' + bb + '"' + (_a.valor ? " checked" : "") + "> " + o(_a.rotuloMarca || x("confirmoRT")) + "</label>";
cb += '<input data-andui-ipj="' + bb + '" placeholder="' + o(x("justificativa")) + '" value="' + o(_a.justificativa || "") + '" autocomplete="off" aria-label="' + o(x("justificativa")) + '">';
} else if (_a.tipo === "sel") {
cb += '<select data-andui-ip="' + bb + '" aria-label="' + o(_a.rotulo) + '"><option value="">—</option>' + m(_a.ops).map(function (db) { return '<option value="' + o(db) + '"' + (String(_a.valor) === db ? " selected" : "") + ">" + o(db) + "</option>"; }).join("") + "</select>";
} else cb += '<input data-andui-ip="' + bb + '" inputmode="decimal" value="' + o(_a.valor == null ? "" : p(_a.valor, 2)) + '" autocomplete="off" aria-label="' + o(_a.rotulo) + '">';
if (_a.confirma) cb += '<label class="ck"><input type="checkbox" data-andui-ipc="' + bb + '"' + (_a.confirmado ? " checked" : "") + "> " + o(x("confirmoRT")) + "</label>";
cb += '<button type="button" class="andui-bt pri" data-andui-acao="inline-recalcular" data-campo="' + bb + '" data-vid="' + o(ab) + '">' + o(x("recalcular")) + "</button>" + w(_a.campo, $a) + "</div>";
return cb;
}
function wa(_a, $a) {
var ab = u(), bb = '<div class="andui-diag ' + o(_a.estado) + '" data-andui-card="' + o(_a.vid) + '">';
bb += '<div class="andui-diag-cab"><b>' + o(_a.titulo) + "</b> " + ga(_a.estado) + (_a.usoTxt && _a.usoTxt !== "—" ? ' <span class="andui-mut">uso ' + o(_a.usoTxt) + "</span>" : "") + "</div>";
if (_a.oQueE) bb += '<p class="andui-diag-o" data-andui="o-que-e"><b>' + o(x("oQueE")) + ":</b> " + o(_a.oQueE) + "</p>";
bb += '<p class="andui-diag-c" data-andui="causa"><b>' + o(x(_a.estado === "nao_verificado" ? "falta" : (_a.estado === "atencao" ? "porqueAtencao" : "porque"))) + ":</b> " + o(_a.causa) + "</p>";
if (_a.opcoes.length) {
bb += '<p class="andui-diag-t"><b>' + o(x("comoResolver")) + ":</b></p>";
_a.opcoes.forEach(function (cb, db) {
bb += '<div class="andui-op' + (cb.id === _a.recomendada ? " rec" : "") + '" data-andui-op="' + o(cb.id) + '"><div><b>' + o(x("opcao")) + " " + (db + 1) + "</b>" + (cb.id === _a.recomendada ? ' <span class="andui-chip ok">' + o(x("recomendada")) + "</span>" : "") + "</div>" +
'<div class="andui-op-t">' + o(cb.texto) + "</div>" + (cb.conjunto ? "<small>" + o(x("conjunto")) + "</small>" : "") +
'<small data-andui="op-muda"><b>' + o(x("oQueMuda")) + ":</b> " + o(cb.delta) + "</small>" +
'<small data-andui="op-previsto"><b>' + o(x("resultadoPrevisto")) + ":</b> " + o(ab.textoPrevisto(cb.previsto)) + "</small>" +
'<button type="button" class="andui-bt pri" data-andui-acao="corrigir-opcao" data-vid="' + o(_a.vid) + '" data-op="' + o(cb.id) + '">' + o(x("corrigir")) + "</button></div>";
});
} else if (_a.estado !== "nao_verificado") bb += '<p class="andui-mut" data-andui="sem-opcao">' + o(x("semOpcao")) + "</p>";
if (_a.decisaoRT.length) bb += '<div class="andui-mut"><b>' + o(x("soRT")) + ":</b><ul>" + _a.decisaoRT.map(function (cb) { return "<li>" + o(cb) + "</li>"; }).join("") + "</ul></div>";
if (_a.dados.length) bb += '<p class="andui-diag-t"><b>' + o(x("dadoInline")) + ":</b></p>" + _a.dados.map(function (cb) { return va(cb, $a, _a.vid); }).join("");
if (_a.semCampo) bb += '<p class="andui-mut" data-andui="sem-campo">' + o(_a.semCampo) + "</p>";
if (_a.pecas.length) bb += '<p><button type="button" class="andui-bt" data-andui-acao="mostrar-vid" data-vid="' + o(_a.vid) + '">' + o(x("mostrar3d")) + "</button></p>";
return bb + "</div>";
}
function xa(_a) {
if (!_a.n) return '<p class="andui-msg ok" data-andui="faixa-problemas">' + o(x("faixaZero")) + "</p>";
var $a = _a.cont;
return '<div class="andui-faixa" data-andui="faixa-problemas"><b>' + _a.n + " " + o(x("faixaTitulo")) + '</b> <span class="andui-mut">(' + $a.falha + " não passam · " + $a.atencao + " em atenção · " + $a.nao_verificado + " sem dado)</span>" +
(_a.nCorrigivel ? ' <button type="button" class="andui-bt pri" data-andui-acao="corrigir-tudo">' + o(x("corrigirTudo")) + "</button>" : "") + "</div>";
}
function ya(_a) {
if (!_a || !_a.length) return "";
return '<div data-andui="restante"><b>' + o(x("mesmoCorrigindo")) + ":</b><ul>" + _a.map(function ($a) { return "<li><b>" + o($a.titulo) + ":</b> " + o($a.causa) + (m($a.decisaoRT).length ? " <i>" + o(x("soRT")) + ": " + o($a.decisaoRT[0]) + "</i>" : "") + "</li>"; }).join("") + "</ul></div>";
}
function za(_a) {
if (!_a) return "";
if (!_a.ok) return '<div class="andui-msg erro" role="alert" data-andui="previa-tudo">' + o(_a.erro) + "</div>";
var $a = '<div class="andui-msg" data-andui="previa-tudo" role="region"><b>' + o(x("deseja")) + ":</b>";
if (_a.semMudancas) $a += "<p>" + o(x("nadaMudar")) + "</p>";
else $a += "<ul>" + _a.mudancas.map(function (ab) { return "<li><b>" + o(ab.txt) + "</b><br><small>" + o(ab.motivo) + "</small></li>"; }).join("") + "</ul><small>" + o(x("oQueMuda")) + ": " + o(_a.delta) + " · verificações que não passam: " + _a.falhasAntes + " → " + _a.falhasDepois + ".</small>";
$a += ya(_a.restante) + "<p>" + (_a.semMudancas ? "" : '<button type="button" class="andui-bt pri" data-andui-acao="corrigir-tudo-aplicar">' + o(x("aplicar")) + "</button> ") + '<button type="button" class="andui-bt" data-andui-acao="corrigir-tudo-cancelar">' + o(x("cancelar")) + "</button></p></div>";
return $a;
}
function Aa(_a, $a) {
if (!_a) return "";
var ab = m($a.tela.mudancas), bb = m(_a.ids).map(function (cb) { return ab.filter(function (db) { return db.id === cb; })[0]; }).filter(Boolean);
return '<div class="andui-msg ' + (_a.passou ? "ok" : "erro") + '" data-andui="fechamento-tudo" role="status"><b>Corrigido: ' + bb.length + " mudança(s).</b>" +
bb.map(function (cb) { return '<div class="andui-mud' + (cb.desfeita ? " desfeita" : "") + '" data-andui-mud-tudo="' + o(cb.id) + '"><div><b>' + o(cb.texto) + "</b><small>" + o(cb.motivo) + "</small></div>" + (cb.desfeita ? '<span class="andui-mut">desfeita</span>' : '<button type="button" class="andui-bt" data-andui-acao="desfazer" data-k="' + o(cb.id) + '">' + o(x("desfazer")) + "</button>") + "</div>"; }).join("") + ya(_a.restante) + "</div>";
}
function Ba(_a, $a) {
if (!_a) return "";
var ab = m($a.tela.mudancas), bb = m(_a.ids).filter(function (cb) { return ab.some(function (db) { return db.id === cb && !db.desfeita; }); });
return '<div class="andui-msg ok" data-andui="corrigido" role="status">' + o(_a.txt) + (bb.length ? ' <button type="button" class="andui-bt" data-andui-acao="desfazer-grupo" data-ids="' + o(bb.join(",")) + '">' + o(x("desfazer")) + "</button>" : "") + "</div>";
}
function Ca(_a, $a, ab) {
var bb = Z || {}, cb = ua(_a);
return Ba(bb.ultCorrecao, _a) + Aa(bb.fechamentoTudo, _a) + za(bb.previaTudo) + xa(ab) +
(ab.itens.length ? '<div data-andui="diagnostico">' + ab.itens.map(function (db) { return wa(db, cb); }).join("") + "</div>" : "");
}
function Da(_a, $a) {
var ab = e().verificacoes($a.calc), bb = ta(_a, $a), cb = "";
cb += '<p class="andui-mut">Clique numa linha para ver as peças no 3D. Uso = solicitante ÷ resistente (1,00 é o limite).</p>';
cb += '<table class="andui-tab" data-andui="verificacoes"><thead><tr><th>Verificação</th><th class="n">Uso</th><th>Estado</th></tr></thead><tbody>' +
ab.map(function (eb) { return '<tr data-vid="' + o(eb.id) + '" tabindex="0" title="Mostrar no 3D"><td>' + o(eb.titulo) + '</td><td class="n">' + o(eb.usoTxt) + "</td><td>" + ga(eb.estado) + "</td></tr>"; }).join("") + "</tbody></table>";
cb += Ca(_a, $a, bb);
var db = m($a.calc.naoVerificado); if (db.length) cb += "<h3>Não verificado</h3><ul class=\"andui-mut\">" + db.slice(0, 12).map(function (eb) { return "<li>" + o(typeof eb === "string" ? eb : (eb.texto || eb.titulo || JSON.stringify(eb))) + "</li>"; }).join("") + "</ul>";
cb += pa(_a, $a);
return cb;
}
function Ea(_a, $a) {
var ab = Z || {}, bb = ua(_a), cb = ta(_a, $a), db = e().memorial($a.calc), eb = ab.memoAbertas || {}, fb = u(), gb = "";
var hb = {}; cb.itens.forEach(function (ib) { hb[ib.vid] = ib; });
gb += '<div data-andui="memorial"><h3>' + o(x("memorialTitulo")) + "</h3>";
gb += '<p class="andui-mut" data-andui="memorial-aviso">' + o(x("memorialAviso")) + " " + o(x("memorialAbrir")) + "</p>";
gb += '<p class="andui-mut" data-andui="memorial-resumo">' + o($a.calc.resumo || "") + "</p>";
gb += Ca(_a, $a, cb);
gb += '<p><button type="button" class="andui-bt" data-andui-acao="memo-recalcular">' + o(x("memorialRecalcular")) + "</button></p>";
gb += '<table class="andui-tab" data-andui="memorial-tab"><thead><tr><th>' + o(x("cabVerificacao")) + "</th><th>" + o(x("cabSolicitante")) + "</th><th>" + o(x("cabResistente")) + '</th><th class="n">' + o(x("cabUso")) + "</th><th>" + o(x("cabEstado")) + "</th></tr></thead><tbody>" +
db.map(function (ib) {
var jb = !!eb[ib.vid], kb = hb[ib.vid], lb = "";
if (jb) {
lb = '<tr class="andui-memo-det" data-andui-memo-det="' + o(ib.vid) + '"><td colspan="5">' + (kb ? wa(kb, bb) :
'<div class="andui-diag ok" data-andui-card="' + o(ib.vid) + '"><p class="andui-diag-o"><b>' + o(x("oQueE")) + ":</b> " + o(fb.explicacao(ib.vid)) + "</p>" + (ib.texto ? "<p>" + o(ib.texto) + "</p>" : "") + (ib.formula ? '<p class="andui-mut">' + o(ib.formula) + "</p>" : "") + (ib.fonte ? '<p class="andui-mut">' + o(ib.fonte) + "</p>" : "") + "</div>") + "</td></tr>";
}
return '<tr data-memo="' + o(ib.vid) + '" tabindex="0" aria-expanded="' + (jb ? "true" : "false") + '"><td>' + (jb ? "▾ " : "▸ ") + o(ib.titulo) + "</td><td>" + o(ib.solicitante) + "</td><td>" + o(ib.resistente) + '</td><td class="n">' + o(ib.usoTxt) + "</td><td>" + ga(ib.estado) + "</td></tr>" + lb;
}).join("") + "</tbody></table></div>";
return gb;
}
function Fa(_a, $a) {
var ab = g(), bb = ab.simulacao($a.modelo, $a.calc), cb = e().pintura(bb), db = cb.contagem, eb = "";
eb += '<p class="andui-mut">Pinta cada peça do 3D pelo resultado do cálculo: verde passa, amarelo atenção, vermelho não passa, <b>cinza = dado faltando</b> (não é aprovação).</p>';
eb += '<p><button type="button" class="andui-bt pri" data-andui-acao="sim-toggle" aria-pressed="' + (Z.sim ? "true" : "false") + '">' + (Z.sim ? "Tirar a pintura do 3D" : "Pintar no 3D") + "</button></p>";
eb += '<div class="andui-leg" data-andui="legenda">' + [["ok", "passa"], ["atencao", "atenção"], ["falha", "não passa"], ["nao_verificado", "não verificado"]].map(function (fb) { return '<span><i style="background:' + e().COR_ESTADO[fb[0]] + '"></i>' + fb[1] + ' <b data-andui-cont="' + fb[0] + '">' + db[fb[0]] + "</b></span>"; }).join("") + "</div>";
eb += '<p class="andui-mut">' + cb.total + " peças pintadas (tubos, pranchas, rodapés, conexões, bases e calços).</p>";
return eb;
}
function Ga(_a, $a) {
var ab = ka(_a), bb = f().listaLocacao($a.modelo, ab), cb = "";
cb += '<div class="andui-form" data-andui="cab">' + ma(ab) +
'<label>Reserva (% a mais) ' + v("reserva") + '<input data-andui-cab="reserva" inputmode="decimal" value="' + o(ab.reserva) + '">' + w("reserva") + '</label></div>';
cb += '<p><button type="button" class="andui-bt pri" data-andui-acao="xlsx">Baixar a lista (.xlsx)</button></p>';
if (!bb.ok) return cb + "<p>" + o(bb.motivo) + "</p>";
var db = bb.reserva > 0;
cb += '<table class="andui-tab" data-andui="locacao"><thead><tr><th class="n">Qnt</th>' + (db ? '<th class="n">Trazer</th>' : "") + "<th>Peça</th>" + (bb.temRef ? "<th>Ref. catálogo</th>" : "") + "<th>Un</th><th class=\"n\">Peso (kg)</th></tr></thead><tbody>" +
bb.linhas.map(function (eb) { return '<tr><td class="n">' + p(eb.qtd, eb.un === "m²" ? 2 : 0) + "</td>" + (db ? '<td class="n"><b>' + p(eb.trazer, eb.un === "m²" ? 2 : 0) + "</b></td>" : "") + "<td>" + o(eb.nome) + (eb.confirmarRT ? ' <span class="andui-mut">(confirmar RT)</span>' : "") + '<br><span class="andui-mut">' + o(eb.oQueE) + "</span></td>" + (bb.temRef ? "<td>" + o(eb.refCatalogo || "") + "</td>" : "") + "<td>" + o(eb.un) + '</td><td class="n">' + (eb.pesoTotal == null ? "—" : p(eb.pesoTotal)) + "</td></tr>"; }).join("") + "</tbody></table>";
cb += '<p class="andui-mut">' + bb.totais.pecas + " peças (sem a tela)" + (db ? ", " + bb.totais.pecasTrazer + " com a reserva" : "") + " · " + p(bb.totais.pesoKg) + " kg · tela " + p(bb.totais.m2Tela) + " m². Sem preço (custo é outra etapa).</p>";
return cb;
}
function Ha(_a, $a) {
var ab = f().planoMontagem($a.modelo, $a.modelo.par), bb = "";
if (!ab.ok) return "<p>" + o(ab.motivo) + "</p>";
bb += '<ol data-andui="passos" style="padding-left:18px">' + ab.passos.map(function (cb) {
var db = ab.sistema === "multidirecional" && m(cb.etapas).length ? '<div class="andui-mut" data-andui="etapas">' + cb.etapas.map(function (eb, fb) { return "<div>" + (fb + 1) + ". <b>" + o(eb.titulo) + ":</b> " + o(eb.fazer) + "</div>"; }).join("") + "</div>" : "";
return "<li><b>" + o(cb.titulo) + "</b><br>" + o(cb.fazer) + (cb.quantidades ? '<br><span class="andui-mut">' + o(cb.quantidades) + "</span>" : "") + db + "</li>";
}).join("") + "</ol>";
if (ab.sistema === "multidirecional") bb = '<p class="andui-mut" data-andui="aviso-plano">' + o(ab.aviso) + "</p>" + bb;
if (ab.desmontagem && m(ab.desmontagem.passos).length) bb += "<details><summary>Desmontagem (ordem inversa)</summary><ol style=\"padding-left:18px\">" + ab.desmontagem.passos.map(function (cb) { return "<li><b>" + o(cb.titulo) + "</b><br>" + o(cb.fazer) + "</li>"; }).join("") + "</ol></details>";
if (m(ab.requisitos).length) bb += "<h3>Requisitos de quem monta</h3><ul>" + ab.requisitos.map(function (cb) { return "<li>" + o(cb.texto) + ' <span class="andui-mut">(' + o(cb.fonte) + ")</span></li>"; }).join("") + "</ul>";
return bb;
}
function Ia() { return '<div class="andui-form"><label>Quem está fazendo isto (nome)<input data-andui-f="quem" value="' + o(Z.quem || "") + '" autocomplete="name"></label></div>'; }
function Ja(_a, $a) {
var ab = e().checklistComRespostas($a.modelo, $a.modelo.par, _a.ap), bb = "";
if (!ab.ok) return "<p>Checklist indisponível.</p>";
var cb = ab.itens.filter(function (fb) { return m(fb.momentos).indexOf("antes") >= 0; }), db = cb.filter(function (fb) { return fb.resposta; }).length;
bb += '<p class="andui-mut">Checklist «antes da liberação» (NR-18 18.12.4): <b data-andui="chk-cont">' + db + " de " + cb.length + "</b> respondidos · " + ab.naoConformes + " não conforme(s). Item sem resposta bloqueia a liberação: não inspecionado não é conforme.</p>" + Ia();
var eb = null;
cb.forEach(function (fb) {
if (fb.grupo !== eb) { eb = fb.grupo; bb += "<h3>" + o(eb) + "</h3>"; }
bb += '<div class="andui-chk' + (fb.resposta === "nc" ? " nc" : "") + '" data-andui-chk="' + o(fb.id) + '"><div>' + o(fb.texto) + '<br><small>' + o(fb.fonte) + "</small></div>" +
'<div class="rb">' + [["ok", "OK"], ["nc", "Não conforme"], ["na", "Não se aplica"]].map(function (gb) { return '<button type="button" class="andui-bt" data-andui-acao="chk" data-id="' + o(fb.id) + '" data-r="' + gb[0] + '" aria-pressed="' + (fb.resposta === gb[0] ? "true" : "false") + '">' + gb[1] + "</button>"; }).join("") +
'<input data-andui-obs="' + o(fb.id) + '" placeholder="observação (obrigatória se não conforme)" value="' + o(fb.obsResp) + '" style="flex:1;min-width:130px"></div></div>';
});
return bb;
}
function Ka(_a) { return f().Aprovacao.cartaoEfetivo(_a.ap, _a.par); }
function La(_a, $a) {
var ab = f().Aprovacao, bb = _a.ap, cb = Ka(_a), db = "", eb = bb.estado;
var fb = cb.cor === "verde" ? "LIBERADO PARA USO" : (cb.cor === "amarelo" ? "LIBERADO COM RESTRIÇÃO" : (cb.cor === "vermelho" ? "NÃO USAR — INTERDITADO" : "SEM LIBERAÇÃO — NÃO USAR"));
db += '<div class="andui-cartao ' + (cb.cor || "nulo") + '" data-andui="cartao" data-cartao="' + o(cb.cor || "") + '">' + o(fb) + "</div>";
db += '<p>Estado: <b data-andui="estado-ap">' + o(eb.replace("_", " ")) + "</b>" + (cb.motivo ? " — " + o(cb.motivo) : "") + "</p>" + Ia();
var gb = [];
if (eb === "rascunho") gb.push('<button type="button" class="andui-bt pri" data-andui-acao="ap" data-ap="enviar">Enviar para revisão</button>');
if (eb === "em_revisao" && bb.cartao === "vermelho") db += '<h3>Interdição em aberto</h3><div class="andui-form"><label style="grid-column:1/-1">O que foi corrigido<textarea data-andui-f="obs-corrigido" rows="2"></textarea></label></div><p><button type="button" class="andui-bt pri" data-andui-acao="ap" data-ap="corrigido">Corrigido — reinspecionar</button></p>';
if (eb === "em_revisao") db += '<h3>Aprovar o projeto (NR-18 18.12.2)</h3><div class="andui-form"><label>Registro CREA/CAU<input data-andui-f="registro"></label><label>ART (ou «dispensada — motivo»)<input data-andui-f="art"></label><label style="grid-column:1/-1">Observação<input data-andui-f="obs-aprovar"></label></div><p><button type="button" class="andui-bt pri" data-andui-acao="ap" data-ap="aprovar">Aprovar</button></p>';
if (eb === "aprovado") db += '<h3>Liberar para uso (NR-18 18.12.4)</h3><p class="andui-mut">Exige o checklist «antes da liberação» 100 % respondido e sem não conforme.</p><div class="andui-form"><label>Função<input data-andui-f="funcao"></label><label>Cartão<select data-andui-f="cartao"><option value="verde">Verde — liberado</option><option value="amarelo">Amarelo — com restrição</option></select></label><label style="grid-column:1/-1">Restrição (se amarelo): o que NÃO pode<input data-andui-f="restricao"></label></div><p><button type="button" class="andui-bt pri" data-andui-acao="ap" data-ap="liberar">Liberar</button></p>';
if (eb === "liberado") db += '<h3>Liberado</h3><div class="andui-form"><label style="grid-column:1/-1">Restrição ou motivo<input data-andui-f="motivo-ap"></label></div><p><button type="button" class="andui-bt" data-andui-acao="ap" data-ap="restringir">Restringir (amarelo)</button> <button type="button" class="andui-bt perigo" data-andui-acao="ap" data-ap="interditar">Interditar (vermelho)</button></p>';
if (eb === "aprovado" || eb === "liberado") db += '<div class="andui-form"><label style="grid-column:1/-1">Por que reabrir o projeto<input data-andui-f="obs-reabrir"></label></div><p><button type="button" class="andui-bt" data-andui-acao="ap" data-ap="reabrir">Reabrir para revisão</button></p>';
if (gb.length) db += "<p>" + gb.join(" ") + "</p>";
db += '<p><button type="button" class="andui-bt" data-andui-acao="imprimir-cartao">Imprimir o cartão (A5)</button></p>';
db += "<h3>Solução adotada pelo RT</h3><p class=\"andui-mut\">Registra o que o RT decidiu para o que o cálculo reprova (ex.: guarda-corpo ensaiado — exige o nº do laudo). O cálculo continua mostrando o uso real.</p>" +
'<div class="andui-form"><label>Tipo<select data-andui-f="sol-tipo"><option value="laudo_guarda_corpo">Guarda-corpo ensaiado (laudo)</option><option value="poste_guarda">Poste de guarda-corpo</option><option value="escora">Escora / mão-francesa</option><option value="ancoragem_topo">Ancoragem de topo</option><option value="outra">Outra</option></select></label><label>Nº do laudo<input data-andui-f="sol-laudo"></label><label style="grid-column:1/-1">Descrição<input data-andui-f="sol-obs"></label></div>' +
'<p><button type="button" class="andui-bt" data-andui-acao="ap" data-ap="solucao">Registrar a solução</button></p>';
if (m(bb.solucoes).length) db += '<ul class="andui-hist">' + bb.solucoes.map(function (hb) { return "<li><b>" + o(hb.tipo) + "</b> — " + o(hb.quem) + (hb.laudo ? ", laudo " + o(hb.laudo) : "") + (hb.obs ? ": " + o(hb.obs) : "") + "</li>"; }).join("") + "</ul>";
db += "<h3>Histórico</h3>" + (m(bb.historico).length ? '<ul class="andui-hist" data-andui="historico">' + bb.historico.slice().reverse().slice(0, 40).map(function (hb) { return "<li><b>" + o(hb.acao) + "</b> — " + o(hb.quem) + " <span class=\"andui-mut\">" + o(String(hb.quando || "").slice(0, 16).replace("T", " ")) + "</span>" + (hb.obs ? "<br>" + o(hb.obs) : "") + "</li>"; }).join("") + "</ul>" : '<p class="andui-mut">Sem registros.</p>');
return db;
}
function Ma(_a, $a) {
var ab = a.AndaimePranchas && typeof a.AndaimePranchas.gerar === "function", bb = a.AndaimeMemorial && typeof a.AndaimeMemorial.gerar === "function";
var cb = na(_a) + '<p class="andui-mut">Os documentos saem do MESMO modelo do 3D e da lista de locação — nunca um segundo cálculo de quantidade.</p>' + Ea(_a, $a);
cb += '<p><button type="button" class="andui-bt pri" data-andui-acao="doc-pranchas"' + (ab ? "" : ' disabled aria-disabled="true"') + ">Gerar pranchas executivas</button> " + (ab ? "" : '<span class="andui-mut" data-andui="pranchas-prep">em preparação</span>') + "</p>";
cb += '<p><button type="button" class="andui-bt pri" data-andui-acao="doc-memorial"' + (bb ? "" : ' disabled aria-disabled="true"') + ">Memorial</button> " + (bb ? "" : '<span class="andui-mut" data-andui="memorial-prep">em preparação</span>') + "</p>";
cb += '<p><button type="button" class="andui-bt" data-andui-acao="xlsx">Lista de locação (.xlsx)</button> <button type="button" class="andui-bt" data-andui-acao="imprimir-cartao">Cartão do andaime (A5)</button></p>';
return cb;
}
function Na() {
var _a = ca(); if (!_a || !Z) return;
var $a = da();
if (!$a) { _a.querySelector('[data-andui="corpo"]').innerHTML = '<p>O andaime não está mais no modelo.</p>'; return; }
var ab = fa($a.par);
Z.res = ab; Z.sis = e().sistemaDe($a.par);
var bb = _a.querySelector('[data-andui="corpo"]'), cb = bb.scrollTop, db = "";
Z.form = Z.form || {}; [].forEach.call(bb.querySelectorAll("[data-andui-f]"), function (gb) { var hb = gb.getAttribute("data-andui-f"); if (hb !== "altura" && String(gb.value) !== "") Z.form[hb] = gb.value; });
var eb = _a.querySelector('[data-andui="titulo"]'); if (eb) eb.textContent = "Andaime " + ($a.par.sistema === "multidirecional" ? "multidirecional (" + ($a.par.linha === "estribo" ? "estribo" : "roseta") + ")" : "tubo-roll");
_a.querySelector('[data-andui="sub"]').textContent = (ab.ok ? ab.modelo.medidas.nVaos + " vãos × " + ab.modelo.medidas.nLevantes + " levantes · piso a " + p(ab.modelo.medidas.alturaPiso) + " m · " : "") + ({ verde: "liberado (cartão verde)", amarelo: "liberado com restrição (cartão amarelo)", vermelho: "NÃO USAR (cartão vermelho)" }[f().Aprovacao.cartaoEfetivo($a.ap, $a.par).cor] || "sem liberação");
_a.querySelectorAll("[data-andui-aba]").forEach(function (gb) { gb.setAttribute("aria-selected", gb.getAttribute("data-andui-aba") === Z.aba ? "true" : "false"); });
if (!ab.ok) { bb.innerHTML = ha() + '<p class="andui-msg erro">' + o(ab.erro) + "</p>"; return; }
var fb = { resumo: ra, calculo: Da, simulacao: Fa, locacao: Ga, montagem: Ha, checklist: Ja, aprovacao: La, documentos: Ma }[Z.aba] || ra;
bb.innerHTML = ha() + fb($a, ab);
[].forEach.call(bb.querySelectorAll("[data-andui-f]"), function (gb) { var hb = gb.getAttribute("data-andui-f"); if (hb !== "altura" && Z.form[hb] != null && String(gb.value) === "") gb.value = Z.form[hb]; });
bb.scrollTop = cb;
[].forEach.call(bb.querySelectorAll("input,select,textarea"), function (gb) { if (gb.type !== "checkbox" && String(gb.value) !== "" && aa(gb)) ba(gb, Z.sis); });
if (a.ProblemaCard && bb.querySelector('[data-pc="lista"]')) a.ProblemaCard.ligar(bb, { corrigir: function (gb, hb) { Ya.corrigir(hb, gb); }, mostrar: function (gb) { Ya.mostrarIds(gb); } });
Oa($a, ab);
}
function Oa(_a, $a) {
if (!V()) return;
if (Z.sim && $a.ok) {
var ab = g().simulacao($a.modelo, $a.calc), bb = e().pintura(ab);
Z.ultPintura = { n: X("andaime-simulacao", e().primitivas($a.modelo, [_a.par.x0, _a.par.y0, _a.par.z0], bb)), contagem: bb.contagem };
} else if (Z.ultPintura) { W("andaime-simulacao"); Z.ultPintura = null; }
}
function Pa(_a) { var $a = ca(), ab = $a ? $a.querySelector('[data-andui-f="' + _a + '"]') : null; return ab ? String(ab.value).trim() : ""; }
function Qa() { var _a = Pa("quem"); if (_a) Z.quem = _a; return Z.quem || ""; }
function Ra(_a, $a, ab, bb) {
var cb = I(Z.gid, $a, bb, "Andaime — " + (ab || "parâmetros"));
if (!cb || !cb.ok) { ia((cb && cb.motivo) || "Não consegui refazer o andaime.", true); return false; }
ia(ab || "Andaime refeito no lugar.", false); return true;
}
function Sa(_a, $a, ab) {
var bb = H(Z.gid, function (cb) { cb.aprovacao = $a; }, "Andaime — aprovação");
if (!bb) { ia("O editor recusou a gravação.", true); return false; }
ia(ab, false); return true;
}
function Ta(_a, $a) {
var ab = f().Aprovacao, bb = _a.ap, cb = Qa(), db, eb = _a.alvo.info.par, fb = Z.res;
if ($a === "enviar") db = ab.enviarRevisao(bb, { quem: cb });
else if ($a === "aprovar") db = ab.aprovar(bb, { quem: cb, registro: Pa("registro"), art: Pa("art"), obs: Pa("obs-aprovar") }, eb);
else if ($a === "liberar") { var gb = f().checklist(fb.modelo, eb, {}); db = ab.liberar(bb, { quem: cb, funcao: Pa("funcao"), cartao: Pa("cartao"), restricao: Pa("restricao") }, eb, gb.itens); }
else if ($a === "restringir") db = ab.restringir(bb, { quem: cb, restricao: Pa("motivo-ap") });
else if ($a === "interditar") db = ab.interditar(bb, { quem: cb, motivo: Pa("motivo-ap") });
else if ($a === "corrigido") db = ab.corrigido(bb, { quem: cb, obs: Pa("obs-corrigido") });
else if ($a === "reabrir") db = ab.reabrir(bb, { quem: cb, obs: Pa("obs-reabrir") });
else if ($a === "solucao") db = ab.registrarSolucao(bb, { quem: cb, tipo: Pa("sol-tipo"), laudo: Pa("sol-laudo"), obs: Pa("sol-obs") });
else return;
if (!db.ok) { ia(db.erro, true); return; }
Z.form = {}; if (cb) Z.form.quem = cb;
Sa(_a, db.ap, { enviar: "Enviado para revisão.", aprovar: "Projeto aprovado.", liberar: "Andaime liberado.", restringir: "Cartão amarelo.", interditar: "Andaime interditado (cartão vermelho).", corrigido: "Correção registrada: reinspecione e aprove de novo.", reabrir: "Projeto reaberto para revisão.", solucao: "Solução do RT registrada." }[$a]);
}
function Ua(_a) {
var $a = _a.target, ab = $a && $a.closest ? $a.closest("[data-andui-acao],[data-andui-aba],tr[data-vid],tr[data-memo]") : null; if (!ab || !Z) return;
var bb = ab.getAttribute("data-andui-aba");
if (bb) { Ya.aba(bb); return; }
if (ab.tagName === "TR") { if (ab.getAttribute("data-memo")) Ya.abrirLinha(ab.getAttribute("data-memo")); else Ya.mostrarVerificacao(ab.getAttribute("data-vid")); return; }
var cb = ab.getAttribute("data-andui-acao"), db = da();
if (cb === "fechar-painel") { Ya.fecharPainel(); return; }
if (cb === "pranchas-exec") { Ya.pranchasExecutivas(); return; }
if (!db) return;
if (cb === "desfazer") Ya.desfazer(ab.getAttribute("data-k"));
else if (cb === "altura-aplicar") Ya.aplicarAltura(Pa("altura"));
else if (cb === "reinteligente") Ya.reinteligente();
else if (cb === "param-dialogo") Ya.parametrosAvancados();
else if (cb === "sistema-trocar") { var eb = ca().querySelector('[data-andui-f="sistema"]'); Ya.trocarSistema(eb ? eb.value : "tuboroll"); }
else if (cb === "multi-aplicar") { var fb = {}; [].forEach.call(ca().querySelectorAll("[data-andui-mp]"), function (tb) { fb[tb.getAttribute("data-andui-mp")] = tb.type === "checkbox" ? !!tb.checked : tb.value; }); Ya.aplicarParametrosMulti(fb); }
else if (cb === "pend-aplicar") { var gb = ab.getAttribute("data-campo"), hb = ca(), ib = hb.querySelector('[data-andui-p="' + gb + '"]'), jb = hb.querySelector('[data-andui-pc="' + gb + '"]'), kb = hb.querySelector('[data-andui-pj="' + gb + '"]'); if (ib && ib.type === "checkbox") Ya.informar(gb, ib.checked ? "true" : "", false, kb ? kb.value : ""); else Ya.informar(gb, ib ? ib.value : "", jb ? !!jb.checked : false); }
else if (cb === "corrigir-opcao") Ya.corrigirOpcao(ab.getAttribute("data-vid"), ab.getAttribute("data-op"));
else if (cb === "corrigir-tudo") Ya.corrigirTudoPrevia();
else if (cb === "corrigir-tudo-aplicar") Ya.corrigirTudoAplicar();
else if (cb === "corrigir-tudo-cancelar") Ya.corrigirTudoCancelar();
else if (cb === "desfazer-grupo") Ya.desfazerVarios(String(ab.getAttribute("data-ids") || "").split(",").filter(Boolean));
else if (cb === "mostrar-vid") Ya.mostrarVerificacao(ab.getAttribute("data-vid"));
else if (cb === "memo-recalcular") Ya.recalcularTudo();
else if (cb === "inline-recalcular") { var lb = ab.getAttribute("data-campo"), mb = ab.getAttribute("data-vid"), nb = ab.closest("[data-andui-il]"), ob = nb && nb.querySelector('[data-andui-ip="' + lb + '"]'), pb = nb && nb.querySelector('[data-andui-ipc="' + lb + '"]'), qb = nb && nb.querySelector('[data-andui-ipj="' + lb + '"]'); if (ob && ob.type === "checkbox") Ya.informarDoCartao(mb, lb, ob.checked ? "true" : "", false, qb ? qb.value : ""); else Ya.informarDoCartao(mb, lb, ob ? ob.value : "", pb ? !!pb.checked : false); }
else if (cb === "sim-toggle") { Z.sim = !Z.sim; W("andaime-destaque"); Na(); }
else if (cb === "xlsx") Ya.exportarXlsx();
else if (cb === "chk") { var rb = ab.getAttribute("data-id"), sb = ca().querySelector('[data-andui-obs="' + rb + '"]'); Ya.responder(rb, ab.getAttribute("data-r"), sb ? sb.value : ""); }
else if (cb === "ap") Ta(db, ab.getAttribute("data-ap")), Na();
else if (cb === "imprimir-cartao") Ya.imprimirCartao();
else if (cb === "doc-pranchas") Ya.documento("pranchas");
else if (cb === "doc-memorial") Ya.documento("memorial");
}
function Va(_a) {
var $a = _a.target; if (!$a || !Z) return;
if ($a.getAttribute && $a.getAttribute("data-andui-cab")) {
var ab = $a.getAttribute("data-andui-cab"), bb = $a.value;
H(Z.gid, function (cb) { cb.andaimeTela = cb.andaimeTela || {}; cb.andaimeTela.cab = e().cabPadrao(cb.andaimeTela.cab); cb.andaimeTela.cab[ab] = ab === "reserva" ? Math.max(0, Math.min(100, l(bb, 0))) : bb; }, "Andaime — cabeçalho");
Na();
} else if ($a.getAttribute && $a.getAttribute("data-andui-f") === "quem") { Z.quem = String($a.value).trim(); }
}
function Wa(_a) {
return { obra: _a.obra, local: _a.local, codigo: _a.andaime || "ANDAIME", revisao: _a.revisao, data: _a.data, responsavel: _a.responsavel, registro: _a.registro, art: _a.art,
tituloProfissional: _a.tituloProfissional, empresa: _a.empresa, proprietario: _a.proprietario, contratante: _a.proprietario };
}
function Xa(_a) { return (!String(_a.responsavel || "").trim() || !String(_a.registro || "").trim()) ? "Responsável técnico / CREA em branco no carimbo — preencha em Documentos" : ""; }
var Ya = {
_cartaoHtml: wa, _faixaHtml: xa, _previaTudoHtml: za, _abaCalculo: Da, _abaMemorial: Ea, _abaResumo: ra, _tracoHtml: S, _camposDe: A, _diagnosticoDe: ta, _avisoDoCampo: ba, _idDoCampo: aa,
_blocoRT: na, _blocoSistema: qa, _blocoPendencias: pa, _abaLocacao: Ga, _opcoesDocumento: Wa, _avisoRT: Xa, _cabDe: ka,
MODO: b, COMANDOS: y, COMANDOS_MULTI: z, ultimaPrevia: null,
ids: function () { return y.map(function (_a) { return _a.id; }); },
idsMulti: function () { return z.map(function (_a) { return _a.id; }); },
pronto: function () { return !!(h() && i() && d() && d().registrado && d().registrado() && e() && k()); },
registrar: function (_a) {
if (!this.pronto()) return false;
var $a = this;
i().registrarCampos("andaime", A());
i().registrarModo(b, U());
_a["ctx-andaime-pranchas"] = function () { try { $a.pranchasExecutivas(); } catch (cb) { r("Andaime: " + (cb && cb.message ? cb.message : cb), "erro", 8000); } return true; };
z.forEach(function (cb) {
_a[cb.id] = function () { try { $a.comando(cb.modo, { sistema: cb.sistema, linha: cb.linha }); } catch (db) { r("Andaime: " + (db && db.message ? db.message : db), "erro", 8000); } return true; };
});
y.forEach(function (cb) {
_a[cb.id] = function () {
try { if (cb.emBreve) { r("A partir de volumetria IFC: em breve (E6).", "info", 6000); return true; } if (cb.acao === "pranchas") { $a.pranchasExecutivas(); return true; } $a.comando(cb.modo); }
catch (db) { r("Andaime: " + (db && db.message ? db.message : db), "erro", 8000); }
return true;
};
});
try { var ab = a.DicaRica; if (ab && ab.item && ab.registrar) { var bb = h().dica("andaime"); if (bb) { ab.item("andaime", bb); ab.registrar("met-andaime", "andaime"); ab.registrar("met-andaime-contorno", "andaime"); ab.registrar("met-andaime-multi", "andaime"); } } } catch (cb) {}
this._ligarTeclas();
return true;
},
comando: function (_a, $a) {
var ab = i(), bb = ab ? ab.prontaSelecionada() : null;
if (bb && bb.tipo === "andaime") { var cb = E(bb.id); if (cb) return this.abrirPainel(cb.id); }
return this.armar(_a || "polilinha", $a);
},
armar: function (_a, $a) {
var ab = i(), bb = h(); if (!ab || !bb) return false;
$a = $a || {}; var cb = $a.sistema === "multidirecional" ? ($a.linha === "estribo" ? "multi-estribo" : "multi-roseta") : "tuboroll";
K = { modo: _a === "contorno" ? "contorno" : "polilinha", altura: $a.altura, par: $a.par, sistema: $a.sistema === "multidirecional" ? "multidirecional" : null, linha: $a.sistema === "multidirecional" ? ($a.linha === "estribo" ? "estribo" : "roseta") : null };
N = cb;
J = null;
var db = bb.padrao("andaime"); db.y0 = ab.cota();
var eb = ab.posicionar("andaime", db, {}, b);
if (eb && ab._pos) { P(ab._pos); ab._dica(); }
return eb;
},
sessao: function () { return J; },
redesenhar: function () { var _a = i(); if (_a && _a._3d) _a._3d.redesenhar(); },
voltarPonto: function () { var _a = i(); if (_a && _a._pos) { _a.voltarPonto(); } },
cancelarTraco: function () { var _a = i(); if (_a) _a.cancelar(); var $a = j(); try { if ($a && $a.editarArmar) $a.editarArmar(null); } catch (ab) {} T(null, null); J = null; K = null; },
alternarLado: function () {
var _a = J; if (!_a) return null; var $a = e().alternarLado(_a); T(e().previa(_a, null), _a); this.redesenhar(); q("Andaime " + e().ROT_LADO[$a] + "."); return $a;
},
_ligarTeclas: function () {
var _a = s(); if (!_a || this._teclas) return; this._teclas = true;
_a.addEventListener("keydown", function ($a) {
var ab = i(); if (!J || !ab || !ab._pos || ab.modoPos(ab._pos) !== b) return;
if ($a.ctrlKey || $a.metaKey || $a.altKey) return;
var bb = $a.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(bb.tagName || "") || bb.isContentEditable) return;
if ($a.key === "Tab") { $a.preventDefault(); $a.stopImmediatePropagation(); Ya.alternarLado(); }
}, true);
},
_animar: function (_a) {
var $a = this, ab = i(); if (O.ativo) return; O.ativo = true;
var bb = function () { return (a.performance && a.performance.now) ? a.performance.now() : Date.now(); };
var cb = function () {
O.ativo = false;
if (!J || !ab || !ab._pos) return;
var db = bb(), eb = Math.min(0.1, Math.max(0.01, (db - (O.ult || (db - 50))) / 1000));
O.ult = db;
if (e().avancar(J, eb, _a.hTopo)) { O.t = setTimeout(function () { $a.redesenhar(); }, 40); } else { O.ult = 0; $a.redesenhar(); }
};
O.t = setTimeout(cb, 40);
},
fechar: function () {
var _a = J, $a = i(), ab = h(), bb = j(); if (!_a || !$a || !ab) return false;
if (!e().podeFechar(_a)) { var cb = _a.modo === "contorno" ? "o contorno precisa de 3 cantos ou mais" : "clique pelo menos 2 pontos antes do Enter"; q("Andaime: " + cb + "."); r("Andaime: " + cb + ".", "aviso", 6000); return false; }
var db = _a.pts.slice(), eb = e().parDe(_a, db), fb = e().aplicarLocalVento(eb, _a.vento || {}, Q());
if (!fb.ok) { q("Andaime: " + fb.erro); r("Andaime: " + fb.erro, "aviso", 9000); return false; }
eb = fb.par; var gb = e().resultado(eb, { inteligente: _a.inteligente });
if (!gb.ok) { q("Andaime: " + gb.erro); r("Andaime: " + gb.erro, "aviso", 9000); var hb = s() && s().querySelector('[data-andui="traco-erro"]'); if (hb) hb.textContent = gb.erro; return false; }
var ib = ab.gerar("andaime", gb.par, function () { return $a.novoId(); }, {});
if (!ib.ok) { r("Andaime: " + ib.motivo, "aviso", 9000); return false; }
var jb = "pronta-" + $a.novoId();
ab.identidade(ib, jb, { tipo: "andaime", par: ib.par, em: t(), andaimeTela: { cab: e().cabPadrao({}), mudancas: gb.mudancas, inteligente: _a.inteligente, fonteV0: fb.fonteV0, criadoEm: t() } }, null);
if (!bb || !bb.editarLote || !bb.editarLote(ib.op)) { r("O editor recusou o andaime.", "erro"); return false; }
var kb = J; J = null; K = null; T(null, null);
$a._pos = null; try { if (bb.editarArmar) bb.editarArmar(null); } catch (ob) {}
try { var lb = $a._3d; if (lb && lb.cancelar) lb.cancelar(); } catch (ob) {}
try { $a.enquadrar(ib); } catch (ob) {}
this.ultimo = { gid: jb, resumo: ib.resumo, passou: gb.passou, mudancas: gb.mudancas.length, inteligente: _a.inteligente, altura: kb ? kb.altura : null };
var mb = m(gb.pendencias).length;
var nb = "Andaime criado — " + ib.resumo + (gb.passou ? (mb ? " Nenhuma verificação reprovada, mas " + mb + " ficaram NÃO VERIFICADAS por falta de dado do responsável técnico (veja o Resumo)." : " Passou em todas as verificações.") : " ATENÇÃO: não passou em tudo (veja o painel).") + " Ctrl+Z desfaz.";
q(nb); r(nb, gb.passou ? "ok" : "aviso", 10000);
this.abrirPainel(jb);
return true;
},
abrirPainel: function (_a, $a) {
var ab = s(); if (!ab || !E(_a)) return false;
_(); var bb = Z; Z = { gid: String(_a), aba: $a || (bb && bb.gid === String(_a) ? bb.aba : "resumo"), msg: null, quem: bb ? bb.quem : "", sim: bb && bb.gid === String(_a) ? bb.sim : false };
var cb = ca();
if (!cb) {
cb = ab.createElement("aside"); cb.className = "andui-painel"; cb.setAttribute("data-andui", "painel"); cb.setAttribute("role", "dialog"); cb.setAttribute("aria-label", "Painel do andaime");
cb.innerHTML = '<div class="andui-cab"><div><b data-andui="titulo">Andaime tubo-roll</b><small data-andui="sub"></small></div><button type="button" class="andui-bt pri andui-x" data-andui-acao="pranchas-exec" title="Gera as 5 pranchas A1 do projeto: planta e cortes, elevações, isométrico e detalhes, tabelas e memorial">Gerar pranchas executivas</button><button type="button" class="andui-bt" data-andui-acao="fechar-painel" aria-label="Fechar o painel do andaime">Fechar</button></div>' +
'<div class="andui-abas" role="tablist">' + Y.map(function (db) { return '<button type="button" role="tab" class="andui-aba" data-andui-aba="' + db[0] + '" aria-selected="false">' + db[1] + "</button>"; }).join("") + "</div>" +
'<div class="andui-corpo" data-andui="corpo" role="tabpanel"></div>';
ab.body.appendChild(cb);
cb.addEventListener("click", Ua); cb.addEventListener("change", Va); cb.addEventListener("input", function (db) { ba(db.target, Z ? Z.sis : null); });
cb.addEventListener("keydown", function (db) { if (db.key === "Escape") { db.stopPropagation(); Ya.fecharPainel(); } if ((db.key === "Enter") && db.target && db.target.tagName === "TR") { Ua({ target: db.target }); } });
}
this._sanearCopias();
Na(); return true;
},
fecharPainel: function () { var _a = ca(); if (_a) _a.remove(); W("andaime-simulacao"); W("andaime-destaque"); Z = null; return true; },
painelAberto: function () { return !!(Z && ca()); },
estado: function () { return Z ? { gid: Z.gid, aba: Z.aba, sim: Z.sim, quem: Z.quem, passou: Z.res ? Z.res.passou : null, pintura: Z.ultPintura || null, msg: Z.msg } : null; },
aba: function (_a) { if (!Z) return false; Z.aba = _a; Z.msg = null; Z.previaTudo = null; Z.ultCorrecao = null; Z.fechamentoTudo = null; if (_a !== "simulacao") Z.sim = false; W("andaime-destaque"); Na(); return true; },
gidAtual: function () { return Z ? Z.gid : null; },
andaimes: G,
parAtual: function () { var _a = da(); return _a ? _a.par : null; },
aprovacaoAtual: function () { var _a = da(); return _a ? _a.ap : null; },
_sanearCopias: function () {
var _a = e().opsDeCopias(C(), t()); if (!_a.length) return 0;
var $a = j(), ab = i(); if (!$a || !$a.editarLote) return 0;
if ($a.editarLote({ op: "lote", id: String(ab.novoId()), origem: "andaime-tela", pedido: "Andaime copiado: aprovação zerada (rascunho)", ops: _a })) { r("Andaime copiado: a aprovação e o cartão do original NÃO valem para a cópia (rascunho).", "aviso", 9000); return _a.length / 2; }
return 0;
},
sanearCopias: function () { return this._sanearCopias(); },
atualizar: function () { if (Z) Na(); return !!Z; },
aplicarAltura: function (_a) {
var $a = da(); if (!$a) return false;
var ab = l(_a, NaN); if (!isFinite(ab) || !(ab >= e().ALTURA_MIN && ab <= e().ALTURA_MAX)) { ia("Altura de " + p(e().ALTURA_MIN, 1) + " a " + e().ALTURA_MAX + " m.", true); Na(); return false; }
var bb = n($a.par); bb.altura = ab; var cb = Ra($a, bb, "Altura alterada para " + p(ab) + " m: o andaime foi refeito no lugar."); Na(); return cb;
},
reinteligente: function () {
var _a = da(); if (!_a) return false;
var $a = e().resultado(_a.par, { inteligente: true }); if (!$a.ok) { ia($a.erro, true); Na(); return false; }
var ab = Ra(_a, $a.par, $a.mudancas.length ? "Montar inteligente: " + $a.mudancas.length + " mudança(s)." : "Montar inteligente: nada a mudar.", function (bb) { bb.andaimeTela = bb.andaimeTela || {}; bb.andaimeTela.mudancas = $a.mudancas; bb.andaimeTela.inteligente = true; });
Na(); return ab;
},
desfazer: function (_a) {
var $a = da(); if (!$a) return false;
var ab = m($a.tela.mudancas), bb = ab.filter(function (eb) { return eb.id === _a; })[0]; if (!bb || bb.desfeita) return false;
var cb = e().desfazerMudanca($a.par, bb);
var db = Ra($a, cb, "Desfeito: " + bb.campo + " voltou a " + (bb.de === undefined ? "(padrão)" : String(bb.de).replace(".", ",")) + ".", function (eb) { (eb.andaimeTela.mudancas || []).forEach(function (fb) { if (fb.id === _a) fb.desfeita = true; }); });
Na(); return db;
},
informar: function (_a, $a, ab, bb) {
var cb = da(); if (!cb) return false;
var db = e().aplicarPendencia(cb.par, _a, $a, ab, bb, e().defsRT(cb.par, Z && Z.res ? Z.res.calc : null)); if (!db.ok) { ia(db.erro, true); Na(); return false; }
var eb = cb.tela.inteligente !== false, fb = e().reagirAoDado(db.par, cb.tela.mudancas, { inteligente: eb });
if (!fb.ok) { ia(fb.erro, true); Na(); return false; }
var gb = Ra(cb, fb.par, $a === "" || $a == null ? "Pendência «" + _a + "» limpa." : "Informado: " + _a + " = " + $a + ". O cálculo foi refeito.", function (hb) {
hb.andaimeTela = hb.andaimeTela || {}; hb.andaimeTela.mudancas = m(hb.andaimeTela.mudancas).concat(fb.novas);
});
if (gb && fb.aviso) { ia(fb.aviso, !fb.passou); if (fb.passou) r(fb.aviso, "aviso", 14000); }
Na(); return gb;
},
corrigir: function (_a, $a) {
var ab = da(); if (!ab || !Z || !Z.res) return false;
var bb = e().problemas(Z.res.calc), cb = bb[_a]; if (!cb) return false;
var db = e().aplicarCorrecao(ab.par, Z.res.calc, cb.vid, $a); if (!db) { ia("Esta correção não tem par proposto.", true); Na(); return false; }
var eb = f().Aprovacao.diff(ab.par, db), fb = m(ab.tela.mudancas).length;
var gb = Ra(ab, db, "Correção aplicada: " + eb.map(function (hb) { return hb.campo; }).join(", ") + ".", function (hb) {
hb.andaimeTela = hb.andaimeTela || {}; var ib = m(hb.andaimeTela.mudancas).slice();
eb.forEach(function (jb, kb) { ib.push({ id: "m" + (fb + kb), campo: jb.campo, de: jb.de, para: jb.para, motivo: "Corrigir — " + cb.titulo, passos: 1, desfeita: false, texto: jb.campo + ": " + String(jb.de) + " → " + String(jb.para) }); });
hb.andaimeTela.mudancas = ib;
});
Na(); return gb;
},
corrigirOpcao: function (_a, $a) {
var ab = da(); if (!ab || !Z || !Z.res || !Z.res.ok) return false;
var bb = ta(ab, Z.res), cb = bb.itens.filter(function (kb) { return kb.vid === _a; })[0], db = cb ? cb.opcoes.filter(function (kb) { return kb.id === $a; })[0] : null;
if (!db) { ia("Esta correção não existe mais: o cálculo mudou. Veja as opções de novo.", true); Na(); return false; }
var eb = m(ab.tela.mudancas).length, fb = db.campos.map(function (kb, lb) { return { id: "m" + (eb + lb), campo: kb.campo, de: kb.de, para: kb.para, motivo: "Corrigir — " + cb.titulo, passos: 1, desfeita: false, texto: kb.txt }; });
var gb = Ra(ab, db.par, "Correção aplicada: " + db.texto + ".", function (kb) { kb.andaimeTela = kb.andaimeTela || {}; kb.andaimeTela.mudancas = m(kb.andaimeTela.mudancas).concat(fb); });
if (gb) {
var hb = da(), ib = hb ? fa(hb.par) : null, jb = ib && ib.ok ? m(ib.calc.verificacoes).filter(function (kb) { return kb.id === _a; })[0] : null;
Z.ultCorrecao = { vid: _a, ids: fb.map(function (kb) { return kb.id; }), txt: u().textoCorrigido(cb.titulo, cb.uso, jb ? jb.uso : null, jb ? jb.estado : null) }; Z.previaTudo = null; Z.msg = null;
}
Na(); return gb;
},
corrigirTudoPrevia: function () { var _a = da(); if (!_a || !Z) return false; var $a = e().corrigirTudoPrevia(_a.par); Z.previaTudo = $a; Z.ultCorrecao = null; Z.fechamentoTudo = null; Z.msg = null; Na(); return $a; },
corrigirTudoCancelar: function () { if (!Z) return false; Z.previaTudo = null; Na(); return true; },
corrigirTudoAplicar: function () {
var _a = da(); if (!_a || !Z) return false;
var $a = e().corrigirTudoPrevia(_a.par); if (!$a.ok) { ia($a.erro, true); Na(); return false; }
if ($a.semMudancas) { Z.previaTudo = null; ia(x("nadaMudar"), true); Na(); return false; }
var ab = m(_a.tela.mudancas).length, bb = $a.mudancas.map(function (db, eb) { return { id: "m" + (ab + eb), campo: db.campo, de: db.de, para: db.para, motivo: "Corrigir tudo — " + db.motivo, passos: 1, desfeita: false, texto: db.txt }; });
var cb = Ra(_a, $a.par, "Corrigir tudo: " + bb.length + " mudança(s) aplicada(s).", function (db) { db.andaimeTela = db.andaimeTela || {}; db.andaimeTela.mudancas = m(db.andaimeTela.mudancas).concat(bb); });
if (cb) { Z.fechamentoTudo = { ids: bb.map(function (db) { return db.id; }), restante: $a.restante, passou: $a.passou }; Z.previaTudo = null; Z.ultCorrecao = null; Z.msg = null; }
Na(); return cb;
},
desfazerVarios: function (_a) {
var $a = da(); if (!$a) return false;
var ab = m($a.tela.mudancas), bb = m(_a).map(function (fb) { return ab.filter(function (gb) { return gb.id === fb && !gb.desfeita; })[0]; }).filter(Boolean); if (!bb.length) return false;
var cb = $a.par, db = {}; bb.slice().reverse().forEach(function (fb) { cb = e().desfazerMudanca(cb, fb); db[fb.id] = true; });
var eb = Ra($a, cb, "Desfeito: " + bb.map(function (fb) { return fb.campo; }).join(", ") + " voltou ao valor de antes.", function (fb) { m(fb.andaimeTela.mudancas).forEach(function (gb) { if (db[gb.id]) gb.desfeita = true; }); });
if (Z) { Z.ultCorrecao = null; } Na(); return eb;
},
informarDoCartao: function (_a, $a, ab, bb, cb) {
var db = da(); if (!db || !Z || !Z.res) return false;
var eb = e().efeitoDoDado(db.par, Z.res.calc, _a, $a, ab, bb, cb); if (!eb.ok) { ia(eb.erro, true); Na(); return false; }
var fb = this.informar($a, ab, bb, cb);
if (fb && Z) {
var gb = da(), hb = gb ? fa(gb.par) : null, ib = hb && hb.ok ? m(hb.calc.verificacoes).filter(function (kb) { return kb.id === _a; })[0] : null, jb = Z.msg && Z.msg.t ? Z.msg.t + " " : "";
ia(jb + u().textoEfeito(eb.titulo, eb.antes.estado, ib ? ib.estado : eb.depois.estado, ib ? ib.uso : eb.depois.uso), Z.msg ? !!Z.msg.erro : false);
Na();
}
return fb;
},
abrirLinha: function (_a) { if (!Z) return false; Z.memoAbertas = Z.memoAbertas || {}; Z.memoAbertas[_a] = !Z.memoAbertas[_a]; Na(); return !!Z.memoAbertas[_a]; },
recalcularTudo: function () {
var _a = da(); if (!_a || !Z) return false;
ea.k = null; sa.k = null; var $a = fa(_a.par); if (!$a.ok) { ia($a.erro, true); Na(); return false; }
var ab = e().verificacoes($a.calc), bb = ab.filter(function (db) { return db.estado === "falha"; }).length, cb = ab.filter(function (db) { return db.estado === "nao_verificado"; }).length;
ia("Cálculo refeito com os parâmetros atuais: " + ab.length + " verificações, " + bb + " não passam, " + cb + " sem dado. O PDF do memorial e as pranchas saem com este cálculo.", false); Na(); return true;
},
responder: function (_a, $a, ab) {
var bb = da(); if (!bb) return false;
var cb = Qa(); var db = f().Aprovacao.responder(bb.ap, { momento: "antes", id: _a, resposta: $a, quem: cb, obs: ab }, bb.alvo.info.par);
if (!db.ok) { ia(db.erro, true); Na(); return false; }
var eb = Sa(bb, db.ap, "Item " + _a + ": " + $a + "."); Na(); return eb;
},
responderVarios: function (_a, $a, ab) {
var bb = da(); if (!bb) return false; var cb = f().Aprovacao, db = bb.ap, eb = Qa();
for (var fb = 0; fb < _a.length; fb++) {
var gb = cb.responder(db, { momento: "antes", id: _a[fb], resposta: $a, quem: eb, obs: ab || "" }, bb.alvo.info.par);
if (!gb.ok) { ia(gb.erro, true); Na(); return false; } db = gb.ap;
}
var hb = Sa(bb, db, _a.length + " itens respondidos (" + $a + ")."); Na(); return hb;
},
trocarSistema: function (_a) {
var $a = da(); if (!$a) return false;
if (e().sistemaDe($a.par) === _a) { ia("O andaime já é " + e().ROT_SISTEMA[_a] + ".", false); Na(); return false; }
var ab = e().trocarSistema($a.par, _a), bb = e().resultado(ab, { inteligente: $a.tela.inteligente !== false });
if (!bb.ok) { ia("Não consegui trocar para " + e().ROT_SISTEMA[_a] + ": " + bb.erro, true); Na(); return false; }
var cb = Ra($a, bb.par, "Sistema trocado para " + e().ROT_SISTEMA[_a] + ": o andaime foi refeito no lugar" + (bb.mudancas.length ? " (Montar inteligente: " + bb.mudancas.length + " mudança(s))" : "") + ".", function (db) {
db.andaimeTela = db.andaimeTela || {}; db.andaimeTela.mudancas = bb.mudancas;
});
Na(); return cb;
},
aplicarParametrosMulti: function (_a) {
var $a = da(); if (!$a) return false;
var ab = e().aplicarParametrosMulti($a.par, _a); if (!ab.ok) { ia(ab.erro, true); Na(); return false; }
var bb = Ra($a, ab.par, "Parâmetros do multidirecional aplicados: o andaime foi refeito no lugar."); Na(); return bb;
},
parametrosAvancados: function () { var _a = i(), $a = Z ? E(Z.gid) : null; if (!_a || !$a) return false; return _a.dialogo("andaime", { alvo: $a, direto: true }); },
mostrarIds: function (_a) {
var $a = da(), ab = Z && Z.res; if (!$a || !ab || !ab.ok) return false;
var bb = {}; m(_a).forEach(function (gb) { bb[gb] = { estado: "destaque", cor: "#ff2bd6" }; });
var cb = e().primitivas(ab.modelo, [$a.par.x0, $a.par.y0, $a.par.z0], { porId: bb }); cb.forEach(function (gb) { if (gb.k === "cil") gb.r *= 1.25; });
var db = X("andaime-destaque", cb), eb = e().caixaDe(ab.modelo, [$a.par.x0, $a.par.y0, $a.par.z0], _a), fb = j();
if (eb && fb && fb.olharPara) { try { fb.olharPara(eb.centro, Math.max(4, eb.raio * 2.6)); } catch (gb) {} }
this.ultimoMostrar = { n: db, ids: _a.length, centro: eb ? eb.centro : null };
return db > 0;
},
mostrarVerificacao: function (_a) {
var $a = Z && Z.res && Z.res.calc ? m(Z.res.calc.verificacoes).filter(function (ab) { return ab.id === _a; })[0] : null; if (!$a) return false;
return this.mostrarIds(m($a.pecas).slice(0, 80));
},
pintar: function (_a) { if (!Z) return false; Z.sim = _a == null ? !Z.sim : !!_a; Na(); return Z.sim; },
exportarXlsx: function () {
var _a = da(); if (!_a || !Z || !Z.res || !Z.res.ok) return false;
var $a = e().cabPadrao(_a.tela.cab), ab = f().listaLocacao(Z.res.modelo, $a);
if (!ab.ok) { ia(ab.motivo, true); Na(); return false; }
f().exportarXlsx(ab, $a, { nome: "Lista de locacao do andaime" + ($a.andaime ? " - " + $a.andaime : ""), ok: function () { ia("Planilha .xlsx gerada.", false); Na(); }, erro: function (bb) { ia("Não consegui gerar o .xlsx: " + (bb && bb.message ? bb.message : bb), true); Na(); } });
return true;
},
imprimir: function (_a) {
var $a = s(); if (!$a) return false;
var ab = $a.createElement("iframe"); ab.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0"; ab.srcdoc = _a;
ab.onload = function () { try { ab.contentWindow.focus(); ab.contentWindow.print(); } catch (bb) {} setTimeout(function () { try { ab.remove(); } catch (bb) {} }, 4000); };
$a.body.appendChild(ab); return true;
},
imprimirCartao: function () {
var _a = da(); if (!_a || !Z || !Z.res || !Z.res.ok) return false;
var $a = ka(_a), ab = e().cartaoHtmlDe(_a.ap, Z.res.modelo, _a.par, $a, { qServ: Z.res.calc && Z.res.calc.parametros ? Z.res.calc.parametros.qServ : null });
this.ultimoCartao = ab; return this.imprimir(ab);
},
pranchasExecutivas: function () {
var _a = da();
if (!_a) { var $a = i(), ab = $a && $a.prontaSelecionada ? $a.prontaSelecionada() : null; if (ab && ab.tipo === "andaime" && E(ab.id)) { this.abrirPainel(E(ab.id).id); _a = da(); } }
if (!_a || !Z || !Z.res || !Z.res.ok) { r("Selecione um andaime (ou abra o painel dele) para gerar as pranchas executivas.", "aviso", 6000); return false; }
var bb = a.AndaimePranchas; if (!bb || typeof bb.gerar !== "function") { ia("Pranchas: o motor de pranchas do andaime não carregou.", true); Na(); return false; }
var cb = ka(_a), db = null, eb = Wa(cb); eb.jogo = "completo";
try { db = bb.gerar(Z.res.modelo, Z.res.calc, {}, eb); }
catch (pb) { ia("Pranchas executivas: " + (pb && pb.message ? pb.message : pb), true); Na(); return false; }
if (!db || !db.ok) { ia("Pranchas executivas: " + ((db && db.avisos && db.avisos[0]) || "não foi possível gerar."), true); Na(); return false; }
this.ultimoJogo = db;
var fb = s(), gb = '<!doctype html><html><head><meta charset="utf-8"><title>Pranchas executivas do andaime</title><style>@page{size:841mm 594mm;margin:0}html,body{margin:0;background:#fff}.f{width:841mm;height:594mm;page-break-after:always;overflow:hidden}.f svg{width:841mm;height:594mm;display:block}</style></head><body>' + db.folhas.map(function (pb) { return '<div class="f">' + pb.svg + "</div>"; }).join("") + "</body></html>";
this.ultimoJogoHtml = gb;
var hb = false;
try {
var ib = a.PranchasDxf, jb = a.BimBcf;
if (ib && jb && jb.zipEscrever && fb) { var kb = ib.arquivos(db); if (kb && kb.nomes && kb.nomes.length) { var lb = new Blob([jb.zipEscrever(kb.arquivos)], { type: "application/zip" }), mb = URL.createObjectURL(lb), nb = fb.createElement("a"); nb.href = mb; nb.download = (cb.andaime || "andaime") + "-pranchas-dxf.zip"; fb.body.appendChild(nb); nb.click(); setTimeout(function () { try { nb.remove(); URL.revokeObjectURL(mb); } catch (pb) {} }, 3000); hb = true; } }
} catch (pb) { ia("DXF das pranchas: " + (pb && pb.message ? pb.message : pb), true); }
this.imprimir(gb);
var ob = Xa(cb); if (ob) r(ob, "aviso", 9000);
ia((ob ? ob + ". " : "") + db.folhas.length + " pranchas A1 geradas (" + (db.liberado ? "projeto liberável" : db.faixa) + "). PDF: na janela de impressão escolha «Salvar como PDF»." + (hb ? " O DXF (carimbo RA, layers do Padrão RA) foi baixado em .zip." : " (DXF indisponível neste ambiente.)"), false); Na();
return db;
},
documento: function (_a) {
var $a = da(); if (!$a || !Z || !Z.res || !Z.res.ok) return false;
if (_a === "pranchas") return this.pranchasExecutivas();
var ab = _a === "pranchas" ? a.AndaimePranchas : a.AndaimeMemorial;
if (!ab || typeof ab.gerar !== "function") { ia((_a === "pranchas" ? "Pranchas" : "Memorial") + ": em preparação.", true); Na(); return false; }
var bb = ka($a), cb = Wa(bb); cb.cab = bb;
try {
var db = ab.gerar(Z.res.modelo, Z.res.calc, {}, cb);
if (!db || !db.ok) { ia("Memorial: " + ((db && db.motivo) || "não foi possível gerar."), true); Na(); return false; }
this.ultimoMemorialHtml = db.html; this.imprimir(db.html);
var eb = Xa(bb); if (eb) r(eb, "aviso", 9000);
ia((eb ? eb + ". " : "") + "Memorial gerado. PDF: na janela de impressão escolha «Salvar como PDF».", false); Na(); return db;
}
catch (fb) { ia((_a === "pranchas" ? "Pranchas" : "Memorial") + ": " + (fb && fb.message ? fb.message : fb), true); Na(); return false; }
}
};
try { var Za = d(); if (Za) Za.UI = Ya; } catch (_a) {}
a.AndaimeUI = Ya;
if (typeof module !== "undefined" && module.exports) module.exports = Ya;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
