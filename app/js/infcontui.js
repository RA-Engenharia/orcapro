/*RA:529866e06c64a215d4c05270e46a0637:5033098bc8f8abc07c0501f3045e2be7*/
(function (a) {
"use strict";
function b(t, u) { if (a[t]) return a[t]; if (typeof require === "function") { try { return require(u); } catch (v) {} } return null; }
function c() { return b("InfCont", "./infcont.js"); }
function d() { return b("InfContSug", "./infcontsug.js"); }
function e(t) { return Array.isArray(t) ? t : []; }
function f(t) { return t == null ? "" : String(t); }
function g(t) { return typeof t === "number" && isFinite(t); }
function h(t, u) { if (t == null || t === "") return u; var v = Number(String(t).replace(",", ".")); return isFinite(v) ? v : u; }
function i(t, u) { return t != null && t !== "" && g(Number(t)) ? (Math.round(Number(t) * Math.pow(10, u)) / Math.pow(10, u)).toFixed(u).replace(".", ",") : "—"; }
function j(t) { return t == null || (typeof t === "number" && !isFinite(t)) ? "" : String(t).replace(".", ","); }
function k(t, u) { try { if (a.UI && a.UI.toast) a.UI.toast(t, u || "ok"); } catch (v) {} }
function l() { var t = a.BIM, u = t && t.editarEstado ? t.editarEstado() : null; return u ? u.estado : null; }
function m() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (t) { return false; } }
function n(t) { var u = [], v = f(t).split(/[;\n]/), w; for (w = 0; w < v.length; w++) { var x = v[w].split(":"); if (x.length === 2) { var y = h(x[0], NaN), z = h(x[1], NaN); if (g(y) && g(z)) u.push(y, z); } } return u; }
function o(t) { var u = [], v; for (v = 0; v + 1 < e(t).length; v += 2) u.push(j(t[v]) + ":" + j(t[v + 1])); return u.join("; "); }
function p(t) { return e(t).map(function (u) { return j(u.w) + ":" + j(u.h); }).join("; "); }
function q(t) { var u = n(t), v = [], w; for (w = 0; w + 1 < u.length; w += 2) v.push({ w: u[w], h: u[w + 1] }); return v; }
function r() {
return { nome: "", modo: "linha", eixoId: "", estaca: "", semiLargura: "30", x0: "", z0: "", x1: "", z1: "", perfilExist: "", perfilProj: "", fundo: "", metodo: "bishop", comprimento: "", furo: "", cotaBoca: "", trinca: "",
aguaModo: "nenhum", ru: "", piezo: "", sq: "", sx0: "", sx1: "",
fsTalude: "", fonteFS: "", fsTomb: "", fsDesliz: "", fsGlobal: "", gammaConcreto: "", gammaGabiao: "", deltaBase: "", adesaoBase: "", sigAdm: "", delta: "", teoria: "rankine",
mTipo: "", mXPe: "", mSentido: "1", mCotaBase: "", mH: "", mB: "", mTc: "", mAr: "", mBp: "", mTb: "", mTs: "", mTsb: "", mDeg: "", mAlinhar: "tardoz", mD: "", mBeta: "", mQ: "", mPassivo: "nao", mPassFator: "", mPassTomb: "nao", mDespC: "nao",
pCorte: "", pAterro: "", pConcreto: "", pGabiao: "" };
}
var s = {
_ui: null, _painel: null, _id: null, _f: r(), _cam: [], _an: null, _sug: null, _msg: [], _T3: null, _grp0: null,
ativo: m,
_doc: function () { return (this._painel && this._painel.ownerDocument) || (typeof document !== "undefined" ? document : null); },
_el: function (t, u, v) {
var w = this._doc(), x = w.createElement(t), y;
if (u) for (y in u) { if (y === "style") x.style.cssText = u[y]; else if (y === "texto") x.textContent = u[y]; else if (y.indexOf("on") === 0) x[y] = u[y]; else x.setAttribute(y, u[y]); }
e(v).forEach(function (z) { if (z == null) return; x.appendChild(typeof z === "string" ? w.createTextNode(z) : z); });
return x;
},
_ops: function () { var t = a.BIM; try { return t && t.editarOps ? t.editarOps() : []; } catch (u) { return []; } },
_enviar: function (t) { var u = a.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(t); return !!(u && u.instOp && u.instOp(t)); },
_baixar: function (t, u, v) { if (this._ui && this._ui._baixarArq) return this._ui._baixarArq(t, u, v); return false; },
novoId: function () { return "cnt" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },
contar: function (t) { return e(t && t.contencoes).filter(function (u) { return u && u.ok; }).length; },
registrar: function (t, u) {
this._ui = u; var v = this, w = a.BimRibbon;
if (!t || !m() || !c()) return false;
if (w && w.acrescentar) w.acrescentar("massa-terreno", "Massa e terreno", "Contenções", [{ id: "inf-cont-abrir", rotulo: "Contenção", icone: "tabela", grande: true, dica: "Contenção e talude: seção do terreno com camadas e água, estabilidade por Fellenius e Bishop com o círculo crítico, empuxo de Rankine e Coulomb, muros de gravidade, flexão e gabião, sugestão de abatimento, banqueta ou muro quando o FS fica abaixo do mínimo, e quantitativos, memorial e pranchas." }], "anotar");
t["inf-cont-abrir"] = function () { v.abrirPainel(); return true; };
return true;
},
eixos: function () { var t = a.InfEixoUI, u = l(); if (!t || !t.eixosDasOps) return []; return t.eixosDasOps(this._ops()).map(function (v) { return t.dadosDe(v, u); }).filter(function (v) { return v && v.A && v.A.ok; }); },
_superficie: function () { var t = a.InfBueiro, u = t && t.superficieExistente ? t.superficieExistente(l()) : null; if (u) return u; var v = this.eixos(); return v[0] && v[0].S ? { S: v[0].S, papel: "do eixo", fallback: true } : null; },
_terrenoFn: function () { var t = this._superficie(), u = a.BimTerreno; if (t && t.S && u && u.cota) return function (v, w) { var x = u.cota(t.S, v, w); return x == null || !isFinite(x) ? null : x; }; return null; },
_linha: function () {
var t = this._f;
if (t.modo === "eixo") {
var u = a.InfEixo, v = this.eixos().filter(function (E) { return String(E.eixo.id) === String(t.eixoId); })[0] || this.eixos()[0], w = h(t.estaca, NaN), x = h(t.semiLargura, 30);
if (!u || !v || !g(w)) return null; var y = u.coordenada(v.A, w, -x), z = u.coordenada(v.A, w, x); if (!y || !z) return null; return { p0: [y.x, y.z], p1: [z.x, z.z], eixoId: v.eixo.id, estaca: w };
}
var A = h(t.x0, NaN), B = h(t.z0, NaN), C = h(t.x1, NaN), D = h(t.z1, NaN); if (![A, B, C, D].every(g)) return null; return { p0: [A, B], p1: [C, D] };
},
amostrarPerfil: function () {
var t = c(), u = this._terrenoFn(), v = this._linha(); if (!u || !v) { this._aviso(["Sem superfície de terreno ou sem a linha da seção (dois pontos, ou eixo e estaca)."]); return false; }
var w = t.perfilDoTerreno(u, v.p0, v.p1, 1); if (w.length < 6) { this._aviso(["O terreno cobre menos de 3 pontos ao longo da seção: ela cai fora da superfície."]); return false; }
this._f.perfilExist = o(w); this._msg = ["Perfil do terreno existente: " + w.length / 2 + " pontos amostrados."]; this.render(); return true;
},
camadasDoFuro: function () {
var t = this._f, u = a.BimTerreno, v = null; try { v = u && u._fonteSondagem ? u._fonteSondagem() : null; } catch (z) { v = null; }
var w = e(v && v.furos), x = w.filter(function (z) { return String(z.id) === String(t.furo); })[0] || w[0];
if (!x) { this._aviso(["Não há sondagem no projeto: digite as camadas à mão."]); return false; }
var y = h(t.cotaBoca, g(x.posicao && x.posicao.zBoca) ? x.posicao.zBoca : NaN); if (!g(y)) { this._aviso(["Informe a cota da boca do furo " + x.id + " (a sondagem dá profundidades, não cotas)."]); return false; }
t.furo = x.id; t.cotaBoca = j(y);
this._cam = e(x.camadas).map(function (z, A) { return { nome: f(z.descricao || z.tipo), topo: A === 0 ? "" : j(Math.round((y - z.de) * 100) / 100), gamma: "", gsat: "", c: "", phi: "" }; });
this._msg = ["Camadas do furo " + x.id + ": nome e profundidade vieram da sondagem; γ, c' e φ' são seus (campos vazios = pendente)."]; this.render(); return true;
},
_opDoForm: function (t) {
var u = c(), v = this._f, w = this._linha(); if (!u || !w) return null;
var x = { id: t || this._id || this.novoId(), nome: v.nome || "Contenção", p0: w.p0, p1: w.p1, eixoId: w.eixoId, estaca: w.estaca, perfilExist: n(v.perfilExist), perfilProj: n(v.perfilProj), fundo: h(v.fundo, null), metodo: v.metodo, comprimento: h(v.comprimento, null), sondagemFuro: v.furo };
x.camadas = this._cam.map(function (z) { return { nome: z.nome, topo: h(z.topo, null), gamma: h(z.gamma, null), gsat: h(z.gsat, null), c: h(z.c, null), phi: h(z.phi, null) }; });
if (v.aguaModo === "ru") x.agua = { modo: "ru", ru: h(v.ru, null) }; else if (v.aguaModo === "piezo") x.agua = { modo: "piezo", pts: n(v.piezo) }; else x.agua = { modo: "nenhum" };
if (g(h(v.sq, NaN)) && g(h(v.sx0, NaN)) && g(h(v.sx1, NaN))) x.sobrecarga = [{ q: h(v.sq, 0), x0: h(v.sx0, 0), x1: h(v.sx1, 0) }];
x.premissas = { fonteFS: v.fonteFS, teoria: v.teoria === "coulomb" ? "coulomb" : "rankine", trinca: v.trinca };
["fsTalude", "fsTomb", "fsDesliz", "fsGlobal", "gammaConcreto", "gammaGabiao", "deltaBase", "adesaoBase", "sigAdm", "delta"].forEach(function (z) { var A = h(v[z], NaN); if (g(A)) x.premissas[z] = A; });
if (v.mTipo) { var y = { tipo: v.mTipo, sentido: h(v.mSentido, 1), alinhar: v.mAlinhar, passivo: v.mPassivo === "sim", passivoNoTombamento: v.mPassTomb === "sim", desprezarCoesao: v.mDespC === "sim", degraus: q(v.mDeg) };
[["mXPe", "xPe"], ["mCotaBase", "cotaBase"], ["mH", "H"], ["mB", "B"], ["mTc", "tc"], ["mAr", "ar"], ["mBp", "bp"], ["mTb", "tb"], ["mTs", "ts"], ["mTsb", "tsb"], ["mD", "D"], ["mBeta", "beta"], ["mQ", "q"], ["mPassFator", "passivoFator"]].forEach(function (z) { var A = h(v[z[0]], NaN); if (g(A)) y[z[1]] = A; });
x.muro = y; }
x.precos = {}; [["pCorte", "corte"], ["pAterro", "aterro"], ["pConcreto", "concreto"], ["pGabiao", "gabiao"]].forEach(function (z) { var A = h(v[z[0]], NaN); if (g(A)) x.precos[z[1]] = A; });
return u.opContencao(x);
},
_formDaOp: function (t) {
var u = r(), v = t.premissas || {}, w = t.muro || {}, x = t.agua || {}, y = e(t.sobrecarga)[0], z = t.precos || {};
u.nome = t.nome || ""; u.modo = t.eixoId != null && t.estaca != null ? "eixo" : "linha"; u.eixoId = t.eixoId || ""; u.estaca = j(t.estaca); u.x0 = j(t.p0[0]); u.z0 = j(t.p0[1]); u.x1 = j(t.p1[0]); u.z1 = j(t.p1[1]);
u.perfilExist = o(t.perfilExist); u.perfilProj = o(t.perfilProj); u.fundo = j(t.fundo); u.metodo = t.metodo || "bishop"; u.comprimento = j(t.comprimento); u.furo = t.sondagemFuro || "";
u.aguaModo = x.modo || "nenhum"; u.ru = j(x.ru); u.piezo = o(x.pts); if (y) { u.sq = j(y.q); u.sx0 = j(y.x0); u.sx1 = j(y.x1); }
["fsTalude", "fsTomb", "fsDesliz", "fsGlobal", "gammaConcreto", "gammaGabiao", "deltaBase", "adesaoBase", "sigAdm", "delta"].forEach(function (A) { u[A] = j(v[A]); }); u.fonteFS = v.fonteFS || ""; u.teoria = v.teoria || "rankine"; u.trinca = v.trinca || "";
if (t.muro) { u.mTipo = w.tipo; u.mSentido = String(w.sentido || 1); u.mAlinhar = w.alinhar || "tardoz"; u.mPassivo = w.passivo ? "sim" : "nao"; u.mPassTomb = w.passivoNoTombamento ? "sim" : "nao"; u.mDespC = w.desprezarCoesao ? "sim" : "nao"; u.mPassFator = w.passivoFator != null ? String(w.passivoFator) : ""; u.mDeg = p(w.degraus);
[["mXPe", "xPe"], ["mCotaBase", "cotaBase"], ["mH", "H"], ["mB", "B"], ["mTc", "tc"], ["mAr", "ar"], ["mBp", "bp"], ["mTb", "tb"], ["mTs", "ts"], ["mTsb", "tsb"], ["mD", "D"], ["mBeta", "beta"], ["mQ", "q"]].forEach(function (A) { u[A[0]] = j(w[A[1]]); }); }
u.pCorte = j(z.corte); u.pAterro = j(z.aterro); u.pConcreto = j(z.concreto); u.pGabiao = j(z.gabiao);
this._cam = e(t.camadas).map(function (A) { return { nome: A.nome, topo: j(A.topo), gamma: j(A.gamma), gsat: j(A.gsat), c: j(A.c), phi: j(A.phi) }; });
return u;
},
lista: function () { var t = c(); if (!t) return []; var u = l(), v = {}; e(u && u.contencoes).forEach(function (w) { v[String(w.id)] = w; }); return t.ultimas(this._ops()).map(function (w) { return { op: w, el: v[String(w.id)] || null }; }); },
previa: function () { var t = c(), u = this._opDoForm(this._id || "previa"); if (!t || !u) return null; return t.resolver(u); },
analisar: function () {
var t = c(), u = this._opDoForm(this._id || "previa"); if (!t || !u) { this._aviso(["Defina a linha da seção (dois pontos, ou eixo e estaca) e o perfil do terreno."]); return false; }
this._an = t.analisar(u); this._sug = null;
if (this._an.ok) this._msg = ["FS " + (u.metodo === "fellenius" ? "Fellenius" : "Bishop simplificado") + " = " + i(this._an.FS, 3) + (this._an.status === "atende" ? " — atende o mínimo informado." : (this._an.status === "abaixo" ? " — ABAIXO do mínimo informado." : " — sem FS mínimo informado (pendente)."))];
else this._msg = e(this._an.pendencias).length ? this._an.pendencias : ["Análise sem resultado."];
this.render(); return this._an;
},
sugestoes: function () {
var t = d(), u = this._opDoForm(this._id || "previa"); if (!t || !u) { this._aviso(["Defina a seção antes de pedir sugestões."]); return false; }
var v = t.sugerir(u); this._sug = v; this._an = c().analisar(u);
this._msg = v.ok ? (e(v.opcoes).length ? ["Sugestões calculadas (" + v.opcoes.length + " opções)."] : e(v.avisos)) : e(v.pendencias); if (v.ok && !e(v.opcoes).length) this._msg = e(v.avisos);
this.render(); return v;
},
aplicarSugestao: function (t) {
var u = d(), v = e(this._sug && this._sug.opcoes).filter(function (y) { return y.id === t; })[0]; if (!v || !v.atende) return false;
if (v.perfil) this._f.perfilProj = o(v.perfil);
if (v.muro) { var w = v.muro, x = this._f; x.mTipo = w.tipo; x.mXPe = j(w.xPe); x.mSentido = String(w.sentido); x.mCotaBase = j(w.cotaBase); x.mH = j(w.H); x.mB = j(w.B); x.mTc = j(w.tc); x.mAr = j(w.ar || 0); x.mDeg = p(w.degraus); x.mAlinhar = w.alinhar || "tardoz"; x.mD = ""; x.mBeta = "0"; }
this._sug = null; this._msg = ["Sugestão \"" + v.titulo + "\" aplicada ao formulário: confira e clique em " + (this._id ? "Atualizar" : "Criar") + "."]; this.analisar(); return true;
},
salvar: function () {
var t = c(), u = this._opDoForm(this._id); if (!u || t.valida(u) !== true) { this._aviso(["Faltam dados da seção (linha, perfil do terreno) ou há valor fora da faixa: nada foi criado."]); return false; }
this._enviar(u); this._id = u.id; this._msg = ["Contenção " + f(u.nome) + " gravada (Ctrl+Z desfaz)."]; this._refrescar(); return true;
},
apagar: function (t) { var u = c(); this._enviar(u.opApagar(t)); if (String(this._id) === String(t)) this._id = null; this._refrescar(); },
editar: function (t) {
var u = this.lista().filter(function (v) { return String(v.op.id) === String(t); })[0]; if (!u) return false;
this._id = u.op.id; this._f = this._formDaOp(u.op); this._an = null; this._sug = null; this.render(); return true;
},
novo: function () { this._id = null; this._f = r(); this._cam = []; this._an = null; this._sug = null; this._msg = []; this.render(); },
memorial: function (t) {
var u = a.InfContMemorial, v = this.previa(); if (!u || !v || !v.op) { this._aviso(["Complete a seção para gerar o memorial."]); return false; }
var w = u.gerar({ cont: v, analise: this._an && this._an.ok ? this._an : null, sug: this._sug && this._sug.ok ? this._sug : null }, {}); if (!w.ok) { this._aviso([w.motivo]); return false; }
this._ultimoMemorial = w;
if (t !== false) { try { var x = a.open("", "_blank"); if (x) { x.document.write(w.html); x.document.close(); } else this._baixar("memorial-contencao.html", w.html, "text/html"); } catch (y) { this._baixar("memorial-contencao.html", w.html, "text/html"); } }
this._msg = ["Memorial gerado: " + w.pendencias.length + " pendência(s) listada(s)."]; this.render(); return w;
},
pranchas: function () {
var t = a.InfContPranchas, u = this.previa(); if (!t || !u || !u.op) { this._aviso(["Complete a seção para gerar as pranchas."]); return false; }
var v = t.gerar({ cont: u, analise: this._an && this._an.ok ? this._an : null, sug: this._sug && this._sug.ok ? this._sug : null }, { codigo: "CNT-" + f(this._id || "NOVO").slice(-4).toUpperCase(), revisao: "R00" });
if (!v.ok) { this._aviso(v.avisos); return false; }
this._ultimasPranchas = v;
var w = a.SvgPdf; if (!w) { this._aviso(["O gerador de PDF (js/svgpdf.js) não carregou."]); return false; }
this._baixar("pranchas-contencao-" + f(this._id || "novo") + ".pdf", w.pdf(v.folhas.map(function (x) { return x.svg; }), { titulo: "Contenção" }), "application/pdf");
this._msg = ["Pranchas geradas: " + v.folhas.length + " folha(s)."].concat(e(v.avisos)); this.render(); return v;
},
_aviso: function (t) { this._msg = e(t); k(e(t)[0] || "", "erro"); this.render(); },
_refrescar: function () { var t = this; if (this._painel) { this.render(); setTimeout(function () { if (t._painel) t.render(); }, 80); } },
anotarPlanta: function () {
var t = [], u = l();
try {
e(u && u.contencoes).forEach(function (v) {
if (!v || !v.op || !v.op.p0) return; var w = v.op, x = w.p1[0] - w.p0[0], y = w.p1[1] - w.p0[1], z = Math.sqrt(x * x + y * y) || 1, A = x / z, B = y / z, C = -B, D = A, E = [w.p0[0], w.p0[1], w.p1[0], w.p1[1]], F = f(v.nome);
if (v._g && v._g.muro) { var G = v._g.muro, H = G.xPe, I = G.xPe + G.sentido * G.B, J = (v.op.comprimento || 10) / 2;
[[H, -J, H, J], [I, -J, I, J], [H, -J, I, -J], [H, J, I, J]].forEach(function (K) { E.push(w.p0[0] + A * K[0] + C * K[1], w.p0[1] + B * K[0] + D * K[1], w.p0[0] + A * K[2] + C * K[3], w.p0[1] + B * K[2] + D * K[3]); }); F += " — muro " + f(G.tipo); }
t.push({ id: "inf-cont-" + v.id, seg: E, tx: [[(w.p0[0] + w.p1[0]) / 2 + C * 1.5, (w.p0[1] + w.p1[1]) / 2 + D * 1.5, F]] });
});
} catch (v) { }
return t;
},
registrarQto: function (t, u) {
var v = 0; if (!t || !u) return v;
e(t.contencoes).forEach(function (w) {
if (!w || !w.ok) return; var x = w.quantitativos || {}, y = x.muro || {}, z = "IFCBUILDINGELEMENTPROXY";
var A = { comprimento: w.op.comprimento || 0, corte: x.corte || x.corteM2 || 0, aterro: x.aterro || x.aterroM2 || 0, concreto: y.concreto || y.concretoM3m || 0, gabiao: y.gabiao || y.gabiaoM3m || 0, forma: y.forma || y.formaM2m || 0, contagem: 1 };
u.tipos[z] = (u.tipos[z] || 0) + 1; u.qto[w.id] = A;
u.elementos.push({ id: w.id, uid: "edit:" + w.id, mid: "edit", arquivo: u.nome, tipo: z, nome: "Contenção — " + f(w.nome) + " (" + w.id + ")", etapa: null, codOrc: null, qto: A, disciplina: "arquitetura" });
u.nEl++; v++;
});
return v;
},
desenhar3d: function (t, u, v) {
var w = e(v && v.contencoes).filter(function (E) { return E && E.op && E._g; }); this._T3 = u; this._grp0 = t; if (!w.length || !u || !t) return;
var x = new u.Group(); x.name = "inf-contencoes"; x.userData.infContencoes = true; t.add(x);
var y = new u.MeshLambertMaterial({ color: 0xa8a49a, side: u.DoubleSide }), z = new u.MeshLambertMaterial({ color: 0x8b7d5a, side: u.DoubleSide }), A = new u.MeshLambertMaterial({ color: 0x6f9a52, side: u.DoubleSide, transparent: true, opacity: 0.55 });
function B(E) { E.raycast = function () {}; return E; }
function C(E) {
var F = E.length, G = [], H, I = 0; for (H = 0; H < F; H++) G.push(H); for (H = 0; H < F; H++) { var J = E[H], K = E[(H + 1) % F]; I += J[0] * K[1] - K[0] * J[1]; } if (I < 0) G.reverse();
var L = [], M = 0;
function N(Y, Z, _, $) { function aa(ba, ca, da) { return (ca[0] - ba[0]) * (da[1] - ba[1]) - (ca[1] - ba[1]) * (da[0] - ba[0]); } return aa(Z, _, Y) >= 0 && aa(_, $, Y) >= 0 && aa($, Z, Y) >= 0; }
while (G.length > 3 && M++ < 500) {
var O = false;
for (H = 0; H < G.length; H++) {
var P = G[(H + G.length - 1) % G.length], Q = G[H], R = G[(H + 1) % G.length], S = E[P], T = E[Q], U = E[R];
if ((T[0] - S[0]) * (U[1] - S[1]) - (T[1] - S[1]) * (U[0] - S[0]) <= 1e-12) continue;
var V = true, W; for (W = 0; W < G.length; W++) { var X = G[W]; if (X === P || X === Q || X === R) continue; if (N(E[X], S, T, U)) { V = false; break; } }
if (V) { L.push([P, Q, R]); G.splice(H, 1); O = true; break; }
}
if (!O) break;
}
if (G.length === 3) L.push([G[0], G[1], G[2]]); return L;
}
function D(E, F, G, H) {
var I = F.p1[0] - F.p0[0], J = F.p1[1] - F.p0[1], K = Math.sqrt(I * I + J * J) || 1, L = I / K, M = J / K, N = -M, O = L, P = E.length, Q = [], R = [], S;
[-G, G].forEach(function (V) { E.forEach(function (W) { Q.push(F.p0[0] + L * W[0] + N * V, W[1], F.p0[1] + M * W[0] + O * V); }); });
C(E).forEach(function (V) { R.push(V[0], V[1], V[2], P + V[0], P + V[2], P + V[1]); });
for (S = 0; S < P; S++) { var T = (S + 1) % P; R.push(S, T, P + T, S, P + T, P + S); }
var U = new u.BufferGeometry(); U.setAttribute("position", new u.Float32BufferAttribute(Q, 3)); U.setIndex(R); U.computeVertexNormals(); return B(new u.Mesh(U, H));
}
try {
w.forEach(function (E) {
var F = E.op, G = E._g, H = (F.comprimento || 10) / 2;
e(G.partes).forEach(function (O) { if (O.poly && O.poly.length >= 3) x.add(D(O.poly, F, H, F.muro && F.muro.tipo === "gabiao" ? z : y)); });
if (G.perfilProj) { var I = G.perfilProj, J, K = [], L = []; for (J = 0; J + 1 < I.length; J += 2) { [-H, H].forEach(function (O) { var P = F.p1[0] - F.p0[0], Q = F.p1[1] - F.p0[1], R = Math.sqrt(P * P + Q * Q) || 1; K.push(F.p0[0] + P / R * I[J] - Q / R * O, I[J + 1] + 0.02, F.p0[1] + Q / R * I[J] + P / R * O); }); }
for (J = 0; J + 3 < K.length / 3; J += 2) L.push(J, J + 1, J + 2, J + 1, J + 3, J + 2);
var M = new u.BufferGeometry(); M.setAttribute("position", new u.Float32BufferAttribute(K, 3)); M.setIndex(L); M.computeVertexNormals(); var N = B(new u.Mesh(M, A)); N.name = "cont-perfil-projeto"; x.add(N); }
});
} catch (E) { }
},
desenharSecao: function () {
var t = this._canvas; if (!t) return; var u = c(), v = this._opDoForm(this._id || "previa"), w = Math.max(280, (t.parentNode && t.parentNode.clientWidth) - 4 || 640), x = 280; t.width = w; t.height = x; var y = t.getContext && t.getContext("2d"); if (!y) return;
y.fillStyle = "#fafafa"; y.fillRect(0, 0, w, x); if (!u || !v) { y.fillStyle = "#6b7280"; y.font = "12px sans-serif"; y.fillText("Defina a linha da seção e amostre o perfil do terreno.", 12, 24); return; }
var z = a.InfContEstab || b("InfContEstab", "./infcontestab.js"), A = z.perfilDe(u.perfilAnalise(v)), B = z.perfilDe(v.perfilExist); if (A.n < 2) { y.fillStyle = "#6b7280"; y.font = "12px sans-serif"; y.fillText("Sem perfil do terreno: clique em \"Amostrar perfil\".", 12, 24); return; }
var C = this._an && this._an.ok ? this._an : null, D = v.metodo === "fellenius" ? "fellenius" : "bishop", E = C ? C[D] : null, F = E && E.circulo, G = null; try { G = u.resolver(v); } catch (R) { G = null; }
var H = u.janelaVista(v, C, G) || { x0: A.xmin, x1: A.xmax, y0: Math.min.apply(null, A.Y), y1: Math.max.apply(null, A.Y) }, I = H.x0, J = H.x1, K = H.y0, L = H.y1;
var M = 14, N = Math.min((w - 2 * M) / Math.max(J - I, 1), (x - 2 * M - 14) / Math.max(L - K, 1)); function O(R) { return M + (R - I) * N; } function P(R) { return x - M - 10 - (R - K) * N; }
y.lineWidth = 1; y.strokeStyle = "#9ca3af"; e(v.camadas).forEach(function (R, S) { if (S > 0 && g(R.topo)) { y.setLineDash([4, 3]); y.beginPath(); y.moveTo(O(I), P(R.topo)); y.lineTo(O(J), P(R.topo)); y.stroke(); y.setLineDash([]); y.fillStyle = "#6b7280"; y.font = "10px sans-serif"; y.fillText(f(R.nome), O(J) - 6 - y.measureText(f(R.nome)).width, P(R.topo) - 2); } });
function Q(R, S, T) { y.strokeStyle = S; y.lineWidth = T; y.beginPath(); var U; for (U = 0; U < R.n; U++) { if (U) y.lineTo(O(R.X[U]), P(R.Y[U])); else y.moveTo(O(R.X[U]), P(R.Y[U])); } y.stroke(); }
if (B.n > 1) Q(B, "#9ca3af", 1.2); Q(A, "#7c4a14", 2.2);
if (G && G._g) e(G._g.partes).forEach(function (R) { y.fillStyle = "rgba(120,120,120,.55)"; y.strokeStyle = "#374151"; y.lineWidth = 1.5; y.beginPath(); R.poly.forEach(function (S, T) { if (T) y.lineTo(O(S[0]), P(S[1])); else y.moveTo(O(S[0]), P(S[1])); }); y.closePath(); y.fill(); y.stroke(); });
if (F) { y.strokeStyle = "#b91c1c"; y.lineWidth = 2; y.beginPath(); z.superficie(E, 80).forEach(function (R, S) { if (S) y.lineTo(O(R[0]), P(R[1])); else y.moveTo(O(R[0]), P(R[1])); }); y.stroke();
y.fillStyle = "#b91c1c"; y.font = "bold 12px sans-serif"; y.fillText("FS " + (D === "bishop" ? "Bishop" : "Fellenius") + " = " + i(E.FS, 3) + (C.fsMin != null ? "  (mín. " + i(C.fsMin, 2) + " — " + (C.status === "atende" ? "atende" : "NÃO atende") + ")" : "  (FS mínimo pendente)"), 12, 16); if (E.trinca) { y.font = "11px sans-serif"; y.fillText("trinca de tração no topo: " + i(E.trinca.z, 2) + " m", 12, 30); } }
},
fechar: function () { if (a.InfJanela && this._painel) a.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; this._canvas = null; },
abrirPainel: function (t) {
var u = typeof document !== "undefined" ? document : null; if (!u) return false; if (t != null) this.editar(t);
if (this._painel && a.InfJanela && a.InfJanela.destacada(this._painel)) { this.render(); return true; }
if (!this._painel) { var v = u.createElement("div"); v.id = "inf-cont-painel"; v.style.cssText = "position:fixed;right:14px;top:96px;width:760px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px"; u.body.appendChild(v); this._painel = v; }
this.render(); return true;
},
_campo: function (t, u, v, w, x) {
var y = this, z = this._el.bind(this), A = this._f, B;
if (x) { B = z("select", { "data-cont-campo": u, style: "min-width:74px;padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, x.map(function (C) { var D = z("option", { value: C[0], texto: C[1] }); if (String(A[u]) === String(C[0])) D.setAttribute("selected", "selected"); return D; })); }
else B = z("input", { type: "text", "data-cont-campo": u, value: A[u], style: "width:" + (v || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" });
B.onchange = function () { A[u] = B.value; y.render(); };
return z("label", { title: w || "", style: "display:inline-flex;flex-direction:column;gap:1px;margin:3px 8px 3px 0;color:#374151" }, [z("span", { texto: t }), B]);
},
_botao: function (t, u, v, w) { var x = this._el("button", { type: "button", style: "padding:4px 10px;cursor:pointer;" + (w || ""), texto: t, onclick: v }); x.setAttribute(u, "1"); return x; },
render: function () {
var t = this, u = this._painel, v = c(); if (!u || !v) return;
var w = u.scrollTop, x = this._f, y = this._el.bind(this); u.innerHTML = "";
try { if (a.InfJanela) a.InfJanela.adotar(u, { tipo: "inf-cont", titulo: "Contenções e taludes", rolar: true, aoFechar: function () { t.fechar(); }, aoRedimensionar: function () { t.desenharSecao(); } }); } catch (U) {}
var z = y("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" }); z.appendChild(y("b", { texto: "Contenções e taludes" }));
var A = this.lista(), B = y("select", { "data-cont-sel": "1", style: "max-width:240px", onchange: function () { if (B.value === "") t.novo(); else t.editar(B.value); } }, [y("option", { value: "", texto: "— nova seção —" })].concat(A.map(function (U) { var V = y("option", { value: U.op.id, texto: f(U.op.nome) || U.op.id }); if (String(U.op.id) === String(t._id)) V.setAttribute("selected", "selected"); return V; })));
z.appendChild(B); u.appendChild(z);
var C = y("div", { style: "padding:10px 12px" }); u.appendChild(C);
C.appendChild(y("div", { style: "color:#6b7280;margin-bottom:6px", texto: "γ, γsat, c' e φ' das camadas, os FS mínimos (com a fonte), γ do muro, δ da base, σ adm e os preços são DADOS DO PROJETISTA: o campo vazio vira \"pendente\", nunca um valor assumido. A NBR 11682 não está na biblioteca: o FS mínimo é premissa, fonte não conferida." }));
var D = y("div", { style: "border:1px solid #d1d5db;border-radius:4px;margin:4px 0;background:#fafafa" }), E = y("canvas", { "data-cont-canvas": "1", style: "display:block;width:100%;height:280px" }); D.appendChild(E); C.appendChild(D); this._canvas = E;
C.appendChild(y("h4", { style: "margin:8px 0 2px", texto: "1. Seção de análise" }));
var F = y("div", null); F.appendChild(this._campo("Nome", "nome", 120)); F.appendChild(this._campo("Definida por", "modo", 90, "", [["linha", "linha na planta"], ["eixo", "estaca do eixo"]]));
if (x.modo === "eixo") { var G = this.eixos(); F.appendChild(this._campo("Eixo", "eixoId", 90, "", [["", "(primeiro)"]].concat(G.map(function (U) { return [U.eixo.id, f(U.eixo.nome) || U.eixo.id]; })))); F.appendChild(this._campo("Estaca (m)", "estaca", 70)); F.appendChild(this._campo("Meia-largura (m)", "semiLargura", 70, "A seção é o corte transversal do eixo, de −L a +L.")); }
else { F.appendChild(this._campo("x inicial", "x0", 64)); F.appendChild(this._campo("z inicial", "z0", 64)); F.appendChild(this._campo("x final", "x1", 64)); F.appendChild(this._campo("z final", "z1", 64)); }
F.appendChild(this._botao("Amostrar perfil", "data-cont-amostrar", function () { t.amostrarPerfil(); })); C.appendChild(F);
var H = y("div", null); H.appendChild(this._campo("Perfil existente (x:cota; …)", "perfilExist", 360, "Distância ao longo da linha e cota. Amostrado do terreno ou digitado.")); H.appendChild(this._campo("Perfil de PROJETO (opcional)", "perfilProj", 360, "Vazio = analisa-se o terreno existente.")); C.appendChild(H);
var I = y("div", null); I.appendChild(this._campo("Cota do fundo do modelo (m)", "fundo", 80, "Premissa de modelo: limite inferior da busca (ex.: cota da base − H).")); I.appendChild(this._campo("Método", "metodo", 110, "", [["bishop", "Bishop simplificado"], ["fellenius", "Fellenius"]])); I.appendChild(this._campo("Trinca de tração no topo", "trinca", 150, "Em solo com coesão o topo do corte trinca. A profundidade sai de Rankine: 2c'/(γ·√Ka), até a metade da altura do círculo e sem passar do nível d'água.", [["", "automática, seca"], ["agua", "automática, cheia d'água"], ["nao", "sem trinca"]])); I.appendChild(this._campo("Comprimento do trecho (m)", "comprimento", 70)); C.appendChild(I);
C.appendChild(y("h4", { style: "margin:10px 0 2px", texto: "2. Camadas do solo (horizontais, do topo para baixo)" }));
var J = y("div", null); J.appendChild(this._campo("Furo da sondagem", "furo", 70)); J.appendChild(this._campo("Cota da boca (m)", "cotaBoca", 70)); J.appendChild(this._botao("Camadas do furo", "data-cont-furo", function () { t.camadasDoFuro(); })); C.appendChild(J);
var K = y("table", { style: "border-collapse:collapse;margin:4px 0" }, [y("tr", null, ["Camada", "Topo (cota)", "γ kN/m³", "γsat kN/m³", "c' kPa", "φ' °", ""].map(function (U) { return y("th", { style: "border:1px solid #d1d5db;padding:2px 6px;background:#f3f4f6;font-weight:600", texto: U }); }))]);
this._cam.forEach(function (U, V) { var W = y("tr", null); ["nome", "topo", "gamma", "gsat", "c", "phi"].forEach(function (X) { var Y = y("input", { type: "text", "data-cont-cam": V + ":" + X, value: U[X], style: "width:" + (X === "nome" ? 110 : 62) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px" }); if (X === "topo" && V === 0) { Y.disabled = true; Y.title = "A 1ª camada começa no terreno."; } Y.onchange = function () { U[X] = Y.value; t.desenharSecao(); }; W.appendChild(y("td", { style: "border:1px solid #e5e7eb;padding:1px 3px" }, [Y])); });
W.appendChild(y("td", { style: "border:1px solid #e5e7eb;padding:1px 3px" }, [y("button", { type: "button", "data-cont-cam-del": V, title: "Remover camada", style: "cursor:pointer", texto: "×", onclick: function () { t._cam.splice(V, 1); t.render(); } })])); K.appendChild(W); });
C.appendChild(K); C.appendChild(this._botao("+ camada", "data-cont-cam-add", function () { t._cam.push({ nome: "", topo: "", gamma: "", gsat: "", c: "", phi: "" }); t.render(); }));
C.appendChild(y("h4", { style: "margin:10px 0 2px", texto: "3. Água e sobrecarga" }));
var L = y("div", null); L.appendChild(this._campo("Água", "aguaModo", 130, "", [["nenhum", "sem nível d'água"], ["ru", "razão de poropressão ru"], ["piezo", "linha piezométrica"]]));
if (x.aguaModo === "ru") L.appendChild(this._campo("ru", "ru", 60)); if (x.aguaModo === "piezo") L.appendChild(this._campo("Linha piezométrica (x:cota; …)", "piezo", 300));
L.appendChild(this._campo("Sobrecarga q (kPa)", "sq", 64)); L.appendChild(this._campo("de x", "sx0", 56)); L.appendChild(this._campo("até x", "sx1", 56)); C.appendChild(L);
C.appendChild(y("h4", { style: "margin:10px 0 2px", texto: "4. Premissas do projetista (campo vazio = pendente)" }));
var M = y("div", null); [["FS mín. talude", "fsTalude"], ["FS mín. tombamento", "fsTomb"], ["FS mín. deslizamento", "fsDesliz"], ["FS mín. global", "fsGlobal"]].forEach(function (U) { M.appendChild(t._campo(U[0], U[1], 64)); }); M.appendChild(this._campo("Fonte dos FS mínimos", "fonteFS", 220, "Documento e página; sem fonte, fica \"fonte não informada\".")); C.appendChild(M);
var N = y("div", null); [["γ concreto kN/m³", "gammaConcreto"], ["γ gabião kN/m³ (= γ pedra·(1−n))", "gammaGabiao"], ["δ da base °", "deltaBase"], ["adesão da base kPa", "adesaoBase"], ["σ adm kPa", "sigAdm"], ["δ solo-muro ° (Coulomb)", "delta"]].forEach(function (U) { N.appendChild(t._campo(U[0], U[1], 64, U[1] === "gammaGabiao" ? "Peso específico do GABIÃO (pedra + vazios) = γ da pedra × (1 − porosidade); típico 16 a 19 kN/m³. Não digite o γ da pedra (26 a 27)." : "")); }); N.appendChild(this._campo("Teoria de empuxo", "teoria", 90, "", [["rankine", "Rankine"], ["coulomb", "Coulomb"]])); C.appendChild(N);
C.appendChild(y("h4", { style: "margin:10px 0 2px", texto: "5. Muro de contenção (opcional)" }));
var O = y("div", null); O.appendChild(this._campo("Tipo", "mTipo", 100, "", [["", "sem muro"], ["gravidade", "gravidade"], ["flexao", "flexão (L/T)"], ["gabiao", "gabião"]]));
if (x.mTipo) { O.appendChild(this._campo("x do pé (m)", "mXPe", 60)); O.appendChild(this._campo("sentido (1 ou −1)", "mSentido", 50, "Sentido do pé para o aterro, ao longo de x.")); O.appendChild(this._campo("cota da base (m)", "mCotaBase", 70)); O.appendChild(this._campo("H (m)", "mH", 50)); O.appendChild(this._campo("B (m)", "mB", 50));
if (x.mTipo === "gravidade") { O.appendChild(this._campo("topo tc (m)", "mTc", 50)); O.appendChild(this._campo("recuo do tardoz (m)", "mAr", 50)); }
if (x.mTipo === "flexao") { [["ponta bp", "mBp"], ["sapata tb", "mTb"], ["fuste topo ts", "mTs"], ["fuste base tsb", "mTsb"]].forEach(function (U) { O.appendChild(t._campo(U[0] + " (m)", U[1], 50)); }); }
if (x.mTipo === "gabiao") { O.appendChild(this._campo("degraus (largura:altura; … de baixo para cima)", "mDeg", 240)); O.appendChild(this._campo("alinhamento", "mAlinhar", 70, "", [["tardoz", "pelo tardoz"], ["frente", "pela frente"]])); }
O.appendChild(this._campo("embutimento D (m)", "mD", 50)); O.appendChild(this._campo("β do aterro °", "mBeta", 50)); O.appendChild(this._campo("q no aterro kPa", "mQ", 50)); O.appendChild(this._campo("passivo na frente", "mPassivo", 60, "O empuxo passivo só entra com o fator de redução abaixo (dado do projetista).", [["nao", "não"], ["sim", "sim"]]));
if (x.mPassivo === "sim") { O.appendChild(this._campo("fator do passivo (0 a 1)", "mPassFator", 60, "Redução do empuxo passivo (risco de remoção/erosão do solo da frente). Sem fator, o passivo NÃO entra.")); O.appendChild(this._campo("passivo no tombamento", "mPassTomb", 60, "Por padrão o passivo ajuda só o deslizamento.", [["nao", "não"], ["sim", "sim"]])); }
O.appendChild(this._campo("desprezar c' no empuxo", "mDespC", 60, "A coesão reduz o empuxo ativo, mas a fenda de tração no topo pode encher de água e a coesão do aterro pode não se manter.", [["nao", "não"], ["sim", "sim"]])); }
C.appendChild(O);
C.appendChild(y("h4", { style: "margin:10px 0 2px", texto: "6. Preços unitários (R$) — vazios = custo pendente" }));
var P = y("div", null); [["corte R$/m³", "pCorte"], ["aterro R$/m³", "pAterro"], ["concreto R$/m³", "pConcreto"], ["gabião R$/m³", "pGabiao"]].forEach(function (U) { P.appendChild(t._campo(U[0], U[1], 70)); }); C.appendChild(P);
var Q = this._an;
if (Q && Q.ok) C.appendChild(y("div", { "data-cont-resultado": "1", style: "padding:6px 8px;background:#f3f6fa;border-radius:4px;margin:8px 0" }, [y("div", { texto: "Bishop simplificado: FS " + i(Q.bishop.FS, 3) + " · Fellenius: FS " + i(Q.fellenius.FS, 3) + " · método de destaque: " + (Q.metodo === "fellenius" ? "Fellenius" : "Bishop simplificado") + " · círculos avaliados: " + f(Q[Q.metodo].avaliados) }), y("div", { style: Q.status === "abaixo" ? "color:#b00020;font-weight:600" : "", texto: Q.status === "atende" ? "Atende o FS mínimo informado (" + i(Q.fsMin, 2) + ")." : (Q.status === "abaixo" ? "ABAIXO do FS mínimo informado (" + i(Q.fsMin, 2) + ")." : "FS mínimo não informado: sem veredito.") })].concat(e(Q.avisos).filter(function (U) { return U.indexOf("Trinca de tração") === 0; }).map(function (U) { return y("div", { "data-cont-trinca": "1", texto: U }); }))));
var R = this._sug;
if (R && R.ok && e(R.opcoes).length) {
var S = y("table", { "data-cont-sug": "1", style: "border-collapse:collapse;margin:6px 0;width:100%" }, [y("tr", null, ["Opção", "Parâmetro", "FS resultante", "Atende", "Volume m³/m", "Custo", ""].map(function (U) { return y("th", { style: "border:1px solid #d1d5db;padding:2px 6px;background:#f3f4f6;text-align:left", texto: U }); }))]);
R.opcoes.forEach(function (U) { var V = U.atende ? (U.parametros.inclinacao || (U.parametros.largura != null ? "banqueta " + i(U.parametros.largura, 1) + " m" : U.parametros.rotulo) || "") : "—";
var W = y("tr", { style: U.id === R.sugerida ? "background:#ecfdf5" : (U.atende ? "" : "color:#6b7280") }); [U.titulo + (U.id === R.sugerida ? (R.ordem === "custo" ? "  (mais econômica)" : "  (menor volume; sem preços, não é custo)") : ""), V, U.FS != null ? i(U.FS, 3) : "—", U.atende ? "sim" : (U.pendente ? "pendente (critério)" : "não"), i(U.volume, 2), U.custo && U.custo.total != null ? "R$ " + i(U.custo.total, 2) : "pendente (preço)"].forEach(function (X) { W.appendChild(y("td", { style: "border:1px solid #e5e7eb;padding:2px 6px", texto: X })); });
W.appendChild(y("td", { style: "border:1px solid #e5e7eb;padding:2px 6px" }, [U.atende ? y("button", { type: "button", "data-cont-aplicar": U.id, style: "cursor:pointer", texto: "Aplicar", onclick: function () { t.aplicarSugestao(U.id); } }) : y("span", { texto: "" })])); S.appendChild(W); });
C.appendChild(S); C.appendChild(y("div", { style: "color:#6b7280", texto: "Larguras, inclinações, razões B/H e degraus são TENTATIVAS de pré-dimensionamento; códigos SINAPI ficam pendentes. " + (R.ordem === "volume" ? "Sem preços unitários: ordenado pelo volume movimentado." : "") }));
}
var T = y("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
T.appendChild(this._botao("Analisar", "data-cont-analisar", function () { t.analisar(); })); T.appendChild(this._botao("Sugestões", "data-cont-sugestoes", function () { t.sugestoes(); }));
T.appendChild(this._botao(this._id ? "Atualizar contenção" : "Criar contenção", "data-cont-salvar", function () { t.salvar(); })); T.appendChild(this._botao("Memorial", "data-cont-memorial", function () { t.memorial(); })); T.appendChild(this._botao("Pranchas (PDF)", "data-cont-pranchas", function () { t.pranchas(); }));
if (this._id) T.appendChild(this._botao("Apagar", "data-cont-apagar", function () { if (!a.confirm || a.confirm("Apagar a contenção?")) t.apagar(t._id); }, "background:#7f1d1d;color:#fff;border:0;border-radius:4px"));
T.appendChild(this._botao("Fechar", "data-fechar", function () { t.fechar(); })); C.appendChild(T);
this._msg.forEach(function (U) { C.appendChild(y("div", { style: "color:#374151;margin-top:4px", texto: U })); });
u.scrollTop = w; this.desenharSecao();
}
};
a.InfContUI = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
