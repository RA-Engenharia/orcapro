/*RA:de0fb5af4b084f308fb53fe864caad9f:5baa9bad20f0531d548acb5a061cc9c8*/
(function (a) {
"use strict";
function b(q, r) { if (a[q]) return a[q]; if (typeof require === "function") { try { return require(r); } catch (s) {} } return null; }
function c() { return b("InfPonte", "./infponte.js"); }
function d(q) { return Array.isArray(q) ? q : []; }
function e(q) { return q == null ? "" : String(q); }
function f(q) { return typeof q === "number" && isFinite(q); }
function g(q, r) { if (q == null || q === "") return r; var s = Number(String(q).replace(",", ".")); return isFinite(s) ? s : r; }
function h(q, r) { return q != null && q !== "" && f(Number(q)) ? (Math.round(Number(q) * Math.pow(10, r)) / Math.pow(10, r)).toFixed(r).replace(".", ",") : "—"; }
function i(q) { return q == null || (typeof q === "number" && !isFinite(q)) ? "" : String(q).replace(".", ","); }
function j(q, r) { try { if (a.UI && a.UI.toast) a.UI.toast(q, r || "ok"); } catch (s) {} }
function k() { var q = a.BIM, r = q && q.editarEstado ? q.editarEstado() : null; return r ? r.estado : null; }
function l() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (q) { return false; } }
var m = [["", "(padrão)"], ["true", "sim"], ["false", "não"]];
var n = [
{ tit: "2. Seção transversal do tabuleiro", c: [["secao", "larguraPista", "Largura da pista (m)", 64], ["secao", "nFaixas", "Faixas", 44], ["secao", "passeioEsq", "Passeio esq. (m)", 60], ["secao", "passeioDir", "Passeio dir. (m)", 60], ["secao", "barreira", "Barreira", 100, "", [["", "(New Jersey)"], ["newjersey", "New Jersey"], ["guardacorpo", "guarda-rodas leve"], ["nenhuma", "nenhuma"]]], ["secao", "barreiraLarg", "Barreira larg. (m)", 60], ["secao", "barreiraAlt", "Barreira alt. (m)", 60], ["secao", "decl", "Declividade (%)", 56], ["secao", "ePav", "Pavimento e (m)", 56], ["secao", "hLaje", "Laje h (m)", 50],
["secao", "nLong", "Longarinas", 56, "", null, "naoLaje"], ["secao", "espac", "Espaçamento (m; 0 = automático)", 70, "", null, "naoLaje"], ["secao", "nTransvInter", "Transv. intermed.", 60, "", null, "naoLaje"], ["secao", "transvB", "Transv. b (m)", 56, "", null, "naoLaje"], ["secao", "transvH", "Transv. h (m; 0 = 0,8·h viga)", 70, "", null, "naoLaje"],
["viga", "h", "Viga h (m; 0 = L/15 ou L/20)", 76, "Altura da longarina: 0 = regra prática do projetista (editável).", null, "naoLaje"], ["viga", "bs", "Mesa sup. b (m)", 56, "", null, "naoLaje"], ["viga", "ts", "Mesa sup. t (m)", 56, "", null, "naoLaje"], ["viga", "bi", "Mesa inf. b (m)", 56, "", null, "naoLaje"], ["viga", "ti", "Mesa inf. t (m)", 56, "", null, "naoLaje"], ["viga", "tw", "Alma (m)", 50, "", null, "naoLaje"],
["laje", "h", "Laje maciça h (m; 0 = L/20)", 76, "", null, "soLaje"]] },
{ tit: "3. Apoios, encontros e pilares", c: [["apoio", "a", "Aparelho a (m)", 56], ["apoio", "b", "Aparelho b (m)", 56], ["apoio", "t", "Aparelho t (m)", 56], ["apoio", "afast", "Afast. do eixo do apoio (m)", 76], ["junta", "abertura", "Junta (m)", 50],
["encontro", "bT", "Encontro: parede (m)", 66], ["encontro", "eCortina", "Cortina e (m)", 56], ["encontro", "alaComp", "Ala comp. (m)", 56], ["encontro", "alaEsp", "Ala e (m)", 50], ["encontro", "ltr", "Laje transição (m)", 66], ["encontro", "eTr", "Laje trans. e (m)", 62], ["encontro", "embut", "Encontro: embutimento (m)", 76],
["pilar", "forma", "Pilar", 80, "", [["", "(circular)"], ["circular", "circular"], ["retangular", "quadrado"]]], ["pilar", "D", "Pilar D (m)", 50], ["pilar", "nPil", "Pilares por eixo (0 = auto)", 70], ["pilar", "bT", "Travessa b (m)", 56], ["pilar", "hT", "Travessa h (m)", 56], ["pilar", "balancoTrav", "Balanço da travessa (m)", 70], ["pilar", "embut", "Pilar: embutimento (m)", 70]] },
{ tit: "4. Gabarito sob a ponte (premissa do projetista, com a fonte)", c: [["gabarito", "tipo", "Referência", 130, "", [["nenhum", "sem verificação"], ["agua", "nível d'água de projeto"], ["via", "greide da via inferior"]]], ["gabarito", "cota", "Cota de referência (m)", 76], ["gabarito", "folga", "Folga mínima (m)", 66], ["gabarito", "fonte", "Fonte da folga", 220, "Documento e página; a norma não está na biblioteca."]] },
{ tit: "5. Cargas e premissas (em branco = padrão da fonte)", c: [["premissas", "gammaC", "γ concreto kN/m³", 64], ["premissas", "gammaAco", "γ aço kN/m³", 60], ["premissas", "gammaPav", "γ pavimento kN/m³", 64], ["premissas", "recap", "Recapeamento kN/m²", 66], ["premissas", "precast", "Longarina pré-moldada", 90, "", m], ["premissas", "agrupar", "Permanentes agrupadas", 90, "", m], ["premissas", "cia", "CIA", 70, "", m], ["premissas", "nFaixasCNF", "Faixas no CNF (0 = nº de faixas)", 76],
["carga", "P", "Carga por roda P (kN)", 70], ["carga", "entreRodas", "Entre rodas (m)", 56], ["carga", "entreEixos", "Entre eixos (m)", 56], ["carga", "faixaLarg", "Faixa do veículo larg. (m)", 70], ["carga", "faixaComp", "Faixa comp. (m)", 56], ["carga", "pPista", "Multidão pista kN/m²", 66], ["carga", "pPasseio", "Multidão passeio kN/m²", 70], ["carga", "ciaValor", "CIA valor", 50], ["carga", "ciaDist", "CIA dist. (m)", 56], ["carga", "civConstante", "CIV p/ L<10 m", 56], ["carga", "majorarPasseio", "Multidão do passeio majorada (CIV·CNF·CIA)", 110, "Padrão: sim (premissa conservadora). 'não' soma a multidão do passeio sem majorar.", m]] },
{ tit: "6. Armadura e verificação (parte 2: ELU, ELS, fadiga, tabela de aço)", c: [["arm", "fck", "fck (MPa)", 50, "Padrão 35 MPa (premissa do projetista, NÃO conferida)."], ["arm", "fyk", "fyk (MPa)", 50], ["arm", "caa", "CAA (1 a 4)", 50, "Classe de agressividade: define cobrimento e limite de fissura (NBR 6118 Tabelas 6.1, 7.2 e 13.4). Padrão III (premissa)."],
["arm", "controleRigoroso", "Cobrimento: controle rigoroso", 100, "", m], ["arm", "modeloCis", "Cisalhamento", 90, "", [["", "(modelo I)"], ["I", "modelo I (θ = 45°)"], ["II", "modelo II (θ livre)"]]], ["arm", "theta", "θ do modelo II (°)", 60, "30° a 45° (17.4.2.3)"],
["arm", "tMeses", "Idade da carga (meses)", 70, "Flecha diferida (fluência): idade em que a carga permanente passa a atuar; padrão 70 (NBR 6118)."], ["arm", "t0Meses", "Idade da 1ª carga, t0 (meses)", 70, "Fluência: Δξ = ξ(t) − ξ(t0). Padrão 1 mês (premissa NÃO conferida)."], ["arm", "kConcLaje", "Concentração do pontilhão de laje", 90, "Só pontilhão de laje: 1 = média pela largura (NÃO conservador para a roda).", null, "soLaje"], ["arm", "lajeBef", "Largura efetiva da roda na laje (m; 0 = b'+0,5ℓef)", 120, "", null, "naoLaje"]] },
{ tit: "7. Obra e canteiro 4D (duração SÓ da produtividade informada; 0 = não informada)", c: [["obra", "dataIni", "Data de início (AAAA-MM-DD)", 100], ["obra", "diasSemana", "Dias úteis por semana", 70], ["obra", "diasCanteiro", "Canteiro (dias)", 60], ["obra", "diasFundApoio", "Fundação por apoio (dias)", 80],
["obra", "prodEncontro", "Encontro (m³/dia)", 70], ["obra", "prodPilar", "Pilares (m³/dia)", 66], ["obra", "prodAparelho", "Aparelhos (un/dia)", 70], ["obra", "prodPremold", "Pré-moldagem (m³/dia por pista)", 100], ["obra", "prodLanc", "Lançamento (longarinas/dia)", 90], ["obra", "prodTransv", "Transversina (m³/dia)", 76],
["obra", "prodLaje", "Laje (m³/dia)", 60], ["obra", "prodBarreira", "Barreira (m/dia)", 64], ["obra", "prodPav", "Pavimento (m²/dia)", 70], ["obra", "prodJunta", "Junta (m/dia)", 56], ["obra", "diasCura", "Cura da laje (dias)", 66], ["obra", "diasAterro", "Aterro do encontro (dias)", 80, "Aterro compactado atrás de cada encontro; a laje de transição só entra depois dele."], ["obra", "diasDesmob", "Desmobilização (dias)", 80],
["obra", "pistas", "Pistas de pré-moldagem", 70], ["obra", "larguraPista", "Largura da pista (m)", 70], ["obra", "guindRaio", "Guindaste: raio (m)", 70, "Em branco/0 = o círculo não é desenhado."], ["obra", "guindCap", "Guindaste: capacidade no raio (t)", 100, "A tabela de carga do guindaste não está no programa: informe o valor do fabricante no raio informado."]] }
];
function o() { return { nome: "", tipo: "vigas", modo: "eixo", eixoId: "", sIni: "", vaos: "20; 20", x0: "0", z0: "0", az: "0", y0: "", rampa: "0", cotasBase: "" }; }
var p = {
_ui: null, _painel: null, _id: null, _f: o(), _msg: [], _canvas: null, _ultimoMemorial: null, _ultimasPranchas: null,
ativo: l,
_doc: function () { return (this._painel && this._painel.ownerDocument) || (typeof document !== "undefined" ? document : null); },
_el: function (q, r, s) {
var t = this._doc(), u = t.createElement(q), v;
if (r) for (v in r) { if (v === "style") u.style.cssText = r[v]; else if (v === "texto") u.textContent = r[v]; else if (v.indexOf("on") === 0) u[v] = r[v]; else u.setAttribute(v, r[v]); }
d(s).forEach(function (w) { if (w == null) return; u.appendChild(typeof w === "string" ? t.createTextNode(w) : w); });
return u;
},
_ops: function () { var q = a.BIM; try { return q && q.editarOps ? q.editarOps() : []; } catch (r) { return []; } },
_enviar: function (q) { var r = a.BIM; if (this._ui && this._ui._enviar) return this._ui._enviar(q); return !!(r && r.instOp && r.instOp(q)); },
_baixar: function (q, r, s) { if (this._ui && this._ui._baixarArq) return this._ui._baixarArq(q, r, s); return false; },
novoId: function () { return "pnt" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); },
contar: function (q) { return d(q && q.pontes).filter(function (r) { return r && r.ok; }).length; },
registrar: function (q, r) {
this._ui = r; var s = this, t = a.BimRibbon;
if (!q || !l() || !c()) return false;
if (t && t.acrescentar) t.acrescentar("massa-terreno", "Massa e terreno", "Ponte", [{ id: "inf-ponte-abrir", rotulo: "Ponte", icone: "tabela", grande: true, dica: "Ponte e pontilhão (obra de arte especial): vãos editáveis ao longo do eixo e do greide, longarinas e laje (ou laje maciça), encontros, pilares, aparelhos de apoio, barreiras, juntas, gabarito sob a ponte, trem-tipo com linhas de influência e envoltórias por longarina, quantitativos, memorial e pranchas." }], "anotar");
q["inf-ponte-abrir"] = function () { s.abrirPainel(); return true; };
return true;
},
eixos: function () { var q = a.InfEixoUI, r = k(); if (!q || !q.eixosDasOps) return []; return q.eixosDasOps(this._ops()).map(function (s) { return q.dadosDe(s, r); }).filter(function (s) { return s && s.A && s.A.ok; }); },
_eixoAtual: function () { var q = this.eixos(), r = this._f.eixoId; return q.filter(function (s) { return String(s.eixo.id) === String(r); })[0] || q[0] || null; },
_superficie: function () { var q = a.InfBueiro, r = q && q.superficieExistente ? q.superficieExistente(k()) : null; if (r) return r; var s = this._eixoAtual(); return s && s.S ? { S: s.S, papel: "do eixo", fallback: true } : null; },
_terrenoFn: function () { var q = this._superficie(), r = a.BimTerreno; if (q && q.S && r && r.cota) return function (s, t) { var u = r.cota(q.S, s, t); return u == null || !isFinite(u) ? null : u; }; return null; },
_vaos: function () { return String(this._f.vaos || "").split(/[;\s]+/).map(function (q) { return g(q, NaN); }).filter(function (q) { return f(q) && q > 0; }); },
_trecho: function () {
var q = this._f, r = c(), s = this._vaos(), t = g(q.sIni, NaN), u = this._terrenoFn(), v;
if (!r || !s.length) return null;
var w = s.reduce(function (S, T) { return S + T; }, 0), x = 14, y = g(q.y0, NaN), z = g(q.rampa, 0) / 100, A = { trecho: [], terr: [], sIni: NaN, aviso: "" };
if (q.modo === "eixo") {
var B = this._eixoAtual(), C = a.InfEixo, D = a.InfEixoPerfil; if (!B || !C) { A.aviso = "Sem eixo no projeto: crie o eixo (aba Terreno › Eixos e greides) ou use o modo \"trecho reto\"."; return A; }
var E = B.A.def && f(B.A.def.estacaInicial) ? B.A.def.estacaInicial : 0, F = B.A.sFim; if (!f(t)) t = E + x; var G = Math.max(E, t - x), H = Math.min(F, t + w + x), I = Math.max(2, Math.ceil((H - G) / 2.5));
if (H - G < 4) { A.aviso = "A estaca inicial cai fora do eixo."; return A; }
for (v = 0; v <= I; v++) {
var J = G + (H - G) * v / I, K = C.coordenada(B.A, J, 0), L = B.G && B.G.ok && D ? D.cota(B.G, J) : null;
if (L == null) { if (!f(y)) { A.aviso = "O eixo não tem greide: crie o greide ou informe a cota do greide na estaca inicial (e a rampa)."; return A; } L = y + z * (J - t); }
A.trecho.push(J, K.x, K.z, L); var M = u ? u(K.x, K.z) : null; if (M != null) A.terr.push(J, M);
}
A.sIni = t; A.eixoId = B.eixo.id; A.semGreide = !(B.G && B.G.ok);
} else {
var N = g(q.x0, NaN), O = g(q.z0, NaN), P = g(q.az, 0) * Math.PI / 180; if (!f(N) || !f(O) || !f(y)) { A.aviso = "Trecho reto: informe x, z e a cota do greide na estaca inicial."; return A; }
if (!f(t)) t = 0; var Q = r.trechoReto({ x0: N - Math.sin(P) * x, z0: O + Math.cos(P) * x, az: P, s0: t - x, s1: t + w + x, y0: y - z * x, i: z, passo: 2.5 }); A.trecho = Q;
for (v = 0; v < Q.length; v += 4) { var R = u ? u(Q[v + 1], Q[v + 2]) : null; if (R != null) A.terr.push(Q[v], R); }
A.sIni = t;
}
return A;
},
_opDoForm: function (q) {
var r = c(), s = this._f, t = this._trecho(); if (!r || !t || !t.trecho.length) return null;
var u = { id: q || this._id || this.novoId(), nome: s.nome || "Ponte", tipo: s.tipo, sIni: t.sIni, trecho: t.trecho, terr: t.terr, vaos: this._vaos(), eixoId: t.eixoId };
n.forEach(function (w) { w.c.forEach(function (x) { var y = s[x[0] + "." + x[1]]; if (y == null || y === "") return; (u[x[0]] = u[x[0]] || {})[x[1]] = y; }); });
var v = String(s.cotasBase || "").split(/[;\s]+/).filter(function (w) { return w !== ""; }); if (v.length) u.cotasBase = v.map(function (w) { return g(w, null); });
return r.opPonte(u);
},
_formDaOp: function (q) {
var r = o(); r.nome = q.nome || ""; r.tipo = q.tipo; r.modo = q.eixoId != null ? "eixo" : "reto"; r.eixoId = q.eixoId || ""; r.sIni = i(q.sIni); r.vaos = d(q.vaos).map(i).join("; ");
var s = c().PADRAO;
n.forEach(function (u) { u.c.forEach(function (v) { var w = q[v[0]]; if (!w || w[v[1]] == null) return; var x = s[v[0]] ? s[v[0]][v[1]] : undefined; if (x !== undefined && w[v[1]] === x && v[0] !== "gabarito") return; r[v[0] + "." + v[1]] = typeof w[v[1]] === "boolean" ? String(w[v[1]]) : i(w[v[1]]); }); });
if (d(q.cotasBase).length) r.cotasBase = d(q.cotasBase).map(function (u) { return u == null ? "" : i(u); }).join("; ");
var t = d(q.trecho); if (t.length >= 8) { r.x0 = i(t[1]); r.z0 = i(t[2]); r.y0 = i(t[3]); }
return r;
},
lista: function () { var q = c(); if (!q) return []; var r = k(), s = {}; d(r && r.pontes).forEach(function (t) { s[String(t.id)] = t; }); return q.ultimas(this._ops()).map(function (t) { return { op: t, el: s[String(t.id)] || null }; }); },
previa: function () { var q = c(), r = this._opDoForm(this._id || "previa"); if (!q || !r) return null; try { return q.resolver(r); } catch (s) { return null; } },
salvar: function () {
var q = c(), r = this._opDoForm(this._id); if (!r || q.valida(r) !== true) { var s = this._trecho(); this._aviso([s && s.aviso ? s.aviso : "Faltam dados (estaca inicial, vãos de 2 a 200 m, trecho do eixo): nada foi criado."]); return false; }
this._enviar(r); this._id = r.id; this._msg = ["Ponte " + e(r.nome) + " gravada (Ctrl+Z desfaz)."]; this._refrescar(); return true;
},
apagar: function (q) { var r = c(); this._enviar(r.opApagar(q)); if (String(this._id) === String(q)) this._id = null; this._refrescar(); },
editar: function (q) { var r = this.lista().filter(function (s) { return String(s.op.id) === String(q); })[0]; if (!r) return false; this._id = r.op.id; this._f = this._formDaOp(r.op); this._msg = []; this.render(); return true; },
novo: function () { this._id = null; this._f = o(); this._msg = []; this.render(); },
memorial: function (q) {
var r = a.InfPonteMemorial, s = this.previa(); if (!r || !s || !s.op) { this._aviso(["Complete o trecho e os vãos para gerar o memorial."]); return false; }
var t = r.gerar({ ponte: s }, {}); if (!t.ok) { this._aviso([t.motivo]); return false; }
this._ultimoMemorial = t;
if (q !== false) { try { var u = a.open("", "_blank"); if (u) { u.document.write(t.html); u.document.close(); } else this._baixar("memorial-ponte.html", t.html, "text/html"); } catch (v) { this._baixar("memorial-ponte.html", t.html, "text/html"); } }
this._msg = ["Memorial gerado: " + t.pendencias.length + " pendência(s) listada(s)."]; this.render(); return t;
},
pranchas: function (q) {
var r = a.InfPontePranchas, s = this.previa(); if (!r || !s || !s.op) { this._aviso(["Complete o trecho e os vãos para gerar as pranchas."]); return false; }
var t = r.gerar({ ponte: s }, { codigo: "PNT-" + e(this._id || "NOVO").slice(-4).toUpperCase(), revisao: "R00", conjunto: q === "armacao" ? "armacao" : undefined });
if (!t.ok) { this._aviso(t.avisos); return false; }
this._ultimasPranchas = t;
var u = a.SvgPdf; if (!u) { this._aviso(["O gerador de PDF (js/svgpdf.js) não carregou."]); return false; }
this._baixar("pranchas-ponte-" + e(this._id || "novo") + ".pdf", u.pdf(t.folhas.map(function (v) { return v.svg; }), { titulo: "Ponte" }), "application/pdf");
this._msg = ["Pranchas geradas: " + t.folhas.length + " folha(s)."].concat(d(t.avisos)); this.render(); return t;
},
_aviso: function (q) { this._msg = d(q); j(d(q)[0] || "", "erro"); this.render(); },
_refrescar: function () { var q = this; if (this._painel) { this.render(); setTimeout(function () { if (q._painel) q.render(); }, 80); } },
anotarPlanta: function () {
var q = [], r = k(), s = c();
try {
d(r && r.pontes).forEach(function (t) {
if (!t || !t.op || !t._g || !s) return; var u = s.desenho(t), v = [], w = u.planta;
function x(A, B) { var C; for (C = 0; C + 1 < A.length; C++) v.push(A[C][0], A[C][1], A[C + 1][0], A[C + 1][1]); if (B && A.length > 2) v.push(A[A.length - 1][0], A[A.length - 1][1], A[0][0], A[0][1]); }
x(w.esq); x(w.dir); w.encontros.forEach(function (A) { x(A.parede, true); x(A.alaE, true); x(A.alaD, true); }); w.apoios.forEach(function (A) { x(A.poly, true); });
w.pilares.forEach(function (A) { var B = A.r, C; for (C = 0; C < 8; C++) { var D = C * Math.PI / 4, E = (C + 1) * Math.PI / 4; v.push(A.x + B * Math.cos(D), A.z + B * Math.sin(D), A.x + B * Math.cos(E), A.z + B * Math.sin(E)); } });
var y = Math.floor(w.eixo.length / 2), z = w.eixo[y];
q.push({ id: "inf-ponte-" + t.id, seg: v, tx: [[z[0], z[1] - 2, e(t.nome) + " — " + t.op.vaos.length + " vão(s)"]] });
});
} catch (t) { }
return q;
},
registrarQto: function (q, r) {
var s = 0; if (!q || !r) return s;
d(q.pontes).forEach(function (t) {
if (!t || !t.ok && !t.quantitativos) return; var u = t.quantitativos || {}, v = "IFCBRIDGE";
var w = { comprimento: u.comprimentoTotal || 0, area: u.areaTabuleiro || 0, concreto: u.total ? u.total.concreto : 0, forma: u.total ? u.total.forma : 0, contagem: 1 };
r.tipos[v] = (r.tipos[v] || 0) + 1; r.qto[t.id] = w;
r.elementos.push({ id: t.id, uid: "edit:" + t.id, mid: "edit", arquivo: r.nome, tipo: v, nome: "Ponte — " + e(t.nome) + " (" + t.id + ")", etapa: null, codOrc: null, qto: w, disciplina: "arquitetura" });
r.nEl++; s++;
});
return s;
},
desenhar3d: function (q, r, s) {
var t = d(s && s.pontes).filter(function (G) { return G && G.op && G._g; }), u = c(); this._T3 = r; this._grp0 = q; this._st = s; if (!t.length || !r || !q || !u) return;
var v = new r.Group(); v.name = "inf-pontes"; v.userData.infPontes = true; q.add(v);
var w = { laje: 0xb8b4aa, viga: 0xa8a49a, aco: 0x5b7fa6, pavimento: 0x3a3a3c, barreira: 0xd6d2c8, passeio: 0xc8c4ba, guarda: 0x7a8794, neoprene: 0x1e1e20, junta: 0x222222, encontro: 0x9a968c, ala: 0xa09c92, transicao: 0x8f8b82, travessa: 0x9a968c, pilar: 0x9a968c, transversina: 0xb0aca2 }, x = {};
var y = this._nivelArm || 0;
function z(G) { if (!x[G]) x[G] = new r.MeshLambertMaterial({ color: w[G] != null ? w[G] : 0xaaaaaa, side: r.DoubleSide, transparent: y > 0 && G !== "neoprene", opacity: y > 0 ? 0.16 : 1, depthWrite: y > 0 ? false : true }); return x[G]; }
function A(G) { var H = "est:" + G; if (!x[H]) x[H] = G === "futuro" ? new r.MeshBasicMaterial({ color: 0x9aa7b4, transparent: true, opacity: 0.10, depthWrite: false, side: r.DoubleSide }) : new r.MeshLambertMaterial({ color: 0xe8a33d, side: r.DoubleSide }); return x[H]; }
try {
var B = a.InfPonte4D, C = a.InfPonteArm, D = this, E = this._t4d, F = this._nivelArm || 0;
t.forEach(function (G) {
var H = B && E != null ? B.cronograma(G) : null, I = H ? B.estadoEm(H, E) : null;
u.malhas(G).forEach(function (Q) {
var R = H ? B.atividadeDaMalha(Q, H) : null, S = R && I ? I[R] : "concluido", T = new r.BufferGeometry();
T.setAttribute("position", new r.Float32BufferAttribute(Q.pos, 3)); T.setIndex(Q.idx); T.computeVertexNormals();
var U = new r.Mesh(T, S === "futuro" ? A("futuro") : (S === "execucao" ? A("execucao") : z(Q.grupo))); U.raycast = function () {}; U.name = "ponte:" + Q.nome; v.add(U);
});
if (F > 0 && C && G.armadura) {
var J = C.linhas3d(G, G.armadura, F), K = [], L;
J.linhas.forEach(function (Q) {
var R = H ? (Q.i != null ? "lanc" + Q.v : "laje" + Q.v) : null; if (R && I && I[R] === "futuro") return;
for (L = 0; L + 1 < Q.pts.length; L++) K.push(Q.pts[L][0], Q.pts[L][1], Q.pts[L][2], Q.pts[L + 1][0], Q.pts[L + 1][1], Q.pts[L + 1][2]);
});
if (K.length) { var M = new r.BufferGeometry(); M.setAttribute("position", new r.Float32BufferAttribute(K, 3)); var N = new r.LineSegments(M, new r.LineBasicMaterial({ color: 0xd2441c })); N.raycast = function () {}; N.name = "ponte:armadura"; v.add(N); }
}
if (H && H.canteiro) {
var O = G._g.T, P = I && I.desmob === "concluido";
H.canteiro.proxies.forEach(function (Q) {
var R = Q.atividade === "lancamento" ? (I && (I.lanc1 !== "futuro") ? "ok" : "futuro") : (I ? I[Q.atividade] : "ok");
if (R === "futuro" || (P && (Q.tipo === "premold" || Q.tipo === "guindaste" || Q.tipo === "acesso"))) return;
if (Q.tipo === "guindaste") {
var S = [], T, U = (G._g.apoios[0].terreno != null ? G._g.apoios[0].terreno : G._g.apoios[0].yGreide - 5) + 0.15;
for (T = 0; T <= 48; T++) { var V = T * Math.PI / 24, W = O.ponto(Q.s + Q.raio * Math.cos(V), Q.off + Q.raio * Math.sin(V), 0); S.push(W[0], U, W[2]); }
var X = new r.BufferGeometry(); X.setAttribute("position", new r.Float32BufferAttribute(S, 3)); var Y = new r.Line(X, new r.LineBasicMaterial({ color: 0xf59e0b })); Y.raycast = function () {}; Y.name = "ponte:" + Q.nome; v.add(Y);
var Z = O.ponto(Q.s, Q.off, 0), _ = new r.BoxGeometry(2.5, 3, 2.5), $ = new r.Mesh(_, new r.MeshLambertMaterial({ color: 0xf59e0b })); $.position.set(Z[0], U + 1.5, Z[2]); $.raycast = function () {}; $.name = "ponte:guindaste"; v.add($);
return;
}
var aa = [[Q.s0, Q.off0], [Q.s1, Q.off0], [Q.s1, Q.off1], [Q.s0, Q.off1]].map(function (ga) { return O.ponto(ga[0], ga[1], 0); }), ba = [], ca = [], da;
[Q.y0, Q.y1].forEach(function (ga) { aa.forEach(function (ha) { ba.push(ha[0], ga, ha[2]); }); });
ca = [0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7];
var ea = new r.BufferGeometry(); ea.setAttribute("position", new r.Float32BufferAttribute(ba, 3)); ea.setIndex(ca); ea.computeVertexNormals();
var fa = new r.Mesh(ea, new r.MeshLambertMaterial({ color: Q.tipo === "fundacao" ? 0x8a7f6a : (Q.tipo === "premold" ? 0x6f8fb3 : 0xb5a37a), side: r.DoubleSide, transparent: !!Q.ilustrativo, opacity: Q.ilustrativo ? 0.55 : 1 })); fa.raycast = function () {}; fa.name = "ponte:" + Q.nome; v.add(fa);
});
}
});
} catch (G) { }
},
atualizar3d: function () {
var q = this._grp0, r = this._T3, s = this._st; if (!q || !r || !s) return false;
var t = null; q.children.forEach(function (u) { if (u.userData && u.userData.infPontes) t = u; });
if (t) { q.remove(t); t.traverse(function (u) { if (u.geometry && u.geometry.dispose) u.geometry.dispose(); }); }
this.desenhar3d(q, r, s); return true;
},
desenharVista: function () {
var q = this._canvas; if (!q) return; var r = c(), s = Math.max(320, (q.parentNode && q.parentNode.clientWidth) - 4 || 700), t = 330; q.width = s; q.height = t; var u = q.getContext && q.getContext("2d"); if (!u) return;
u.fillStyle = "#fafafa"; u.fillRect(0, 0, s, t); var v = this._prev !== undefined ? this._prev : this.previa();
if (!v || !v._g) { u.fillStyle = "#6b7280"; u.font = "12px sans-serif"; var w = this._trecho(); u.fillText(w && w.aviso ? w.aviso : "Informe a estaca inicial e os vãos para ver a ponte.", 12, 24); return; }
var x = r.desenho(v), y = x.elev, z = x.secVao, A = v._g, B = A.P, C = 14, D = 150;
var E = []; y.greide.forEach(function (X) { E.push(X[1]); }); y.terreno.forEach(function (X) { E.push(X[1]); }); A.apoios.forEach(function (X) { E.push(X.capTopo - B.pilar.hT); if (X.base != null) E.push(X.base); }); if (y.aguaCota != null) E.push(y.aguaCota);
var F = Math.min.apply(null, E) - 0.5, G = Math.max.apply(null, E) + 1, H = Math.min((s - 2 * C) / (y.s1 - y.s0), (D - 24) / (G - F)), I = C + ((s - 2 * C) - (y.s1 - y.s0) * H) / 2;
function J(X) { return I + (X - y.s0) * H; } function K(X) { return 22 + (G - X) * H; }
function L(X, Y, Z, _, $) { u.beginPath(); X.forEach(function (aa, ba) { if (ba) u.lineTo(aa[0], aa[1]); else u.moveTo(aa[0], aa[1]); }); if (_) u.closePath(); if ($) { u.fillStyle = $; u.fill(); } u.strokeStyle = Y; u.lineWidth = Z; u.stroke(); }
if (y.terreno.length > 1) L(y.terreno.map(function (X) { return [J(X[0]), K(X[1])]; }), "#7c4a14", 1.6, false);
if (y.aguaCota != null) { u.setLineDash([5, 3]); L([[J(y.s0), K(y.aguaCota)], [J(y.s1), K(y.aguaCota)]], "#2563eb", 1.2, false); u.setLineDash([]); u.fillStyle = "#2563eb"; u.font = "10px sans-serif"; u.fillText((A.gab.tipo === "agua" ? "N.A. " : "via inferior ") + h(y.aguaCota, 2), J(y.s0) + 4, K(y.aguaCota) + 12); }
y.apoios.forEach(function (X) {
if (X.tipo === "pilar") { L([[J(X.s - X.bT / 2), K(X.capTopo)], [J(X.s + X.bT / 2), K(X.capTopo)], [J(X.s + X.bT / 2), K(X.capTopo - X.hT)], [J(X.s - X.bT / 2), K(X.capTopo - X.hT)]], "#374151", 1.2, true, "rgba(120,120,120,.6)"); if (X.base != null) L([[J(X.s - B.pilar.D / 2), K(X.capTopo - X.hT)], [J(X.s + B.pilar.D / 2), K(X.capTopo - X.hT)], [J(X.s + B.pilar.D / 2), K(X.base)], [J(X.s - B.pilar.D / 2), K(X.base)]], "#374151", 1.2, true, "rgba(120,120,120,.6)"); }
else if (X.base != null) L([[J(X.s - X.bT / 2), K(X.yGreide - A.G.ePav)], [J(X.s + X.bT / 2), K(X.yGreide - A.G.ePav)], [J(X.s + X.bT / 2), K(X.base)], [J(X.s - X.bT / 2), K(X.base)]], "#374151", 1.2, true, "rgba(120,120,120,.6)");
});
y.fundo.forEach(function (X) { L([[J(X.topo[0][0]), K(X.topo[0][1])], [J(X.topo[1][0]), K(X.topo[1][1])], [J(X.pts[1][0]), K(X.pts[1][1])], [J(X.pts[0][0]), K(X.pts[0][1])]], "#111827", 1.6, true, "rgba(168,164,154,.8)"); });
L(y.greide.map(function (X) { return [J(X[0]), K(X[1])]; }), "#b91c1c", 1, false);
u.fillStyle = "#374151"; u.font = "11px sans-serif"; u.fillText("Elevação longitudinal (cotas em m; vermelho = greide)", 10, 12);
var M = D + 6, N = t - M - 8, O = Math.floor(s * 0.46), P = A.G.B + 0.8, Q = v.op.tipo === "laje" ? 0 : B.viga.h, R = B.secao.barreiraAlt + 0.2 + (-(z.hLajeTopo(0) - z.hL - Q)) + 0.3, S = Math.min((O - 20) / P, (N - 22) / R), T = O / 2, U = M + 20 + (B.secao.barreiraAlt + 0.2) * S;
function V(X, Y) { return [T + X * S, U - Y * S]; }
L(z.laje.map(function (X) { return V(X[0], X[1]); }), "#374151", 1.2, true, "rgba(168,164,154,.7)"); L(z.pav.map(function (X) { return V(X[0], X[1]); }), "#111827", 1, true, "rgba(58,58,60,.8)");
z.vigas.forEach(function (X) { L(X.map(function (Y) { return V(Y[0], Y[1]); }), "#374151", 1.2, true, "rgba(150,146,136,.9)"); });
if (z.barreira) { L(z.barreira.map(function (X) { return V(z.xL + B.secao.passeioEsq + X[0], z.hPav(z.xL + B.secao.passeioEsq + z.wb / 2) + X[1]); }), "#374151", 1.2, true, "rgba(214,210,200,.95)"); L(z.barreira.map(function (X) { return V(z.xR - B.secao.passeioDir - X[0], z.hPav(z.xR - B.secao.passeioDir - z.wb / 2) + X[1]); }), "#374151", 1.2, true, "rgba(214,210,200,.95)"); }
u.fillStyle = "#374151"; u.font = "11px sans-serif"; u.fillText("Seção transversal — largura " + h(A.G.B, 2) + " m", 10, M + 10);
var W = O + 14; u.fillText("Vãos (eixo a eixo) e esforços na longarina crítica", W, M + 10); u.font = "11px sans-serif";
v.carga.vaos.slice(0, 8).forEach(function (X, Y) { u.fillStyle = "#1f2937"; u.fillText("Vão " + X.n + ": " + h(v.op.vaos[Y], 2) + " m (Lt " + h(X.Lt, 2) + ")  MSd " + h(X.MsdMax, 0) + " kN·m  VSd " + h(X.VsdMax, 0) + " kN", W, M + 28 + Y * 14); });
u.fillStyle = "#b91c1c"; u.font = "bold 11px sans-serif"; u.fillText("NÃO VERIFICADO CONTRA A NORMA", W, t - 12);
},
fechar: function () { if (a.InfJanela && this._painel) a.InfJanela.voltar(this._painel); if (this._painel && this._painel.parentNode) this._painel.parentNode.removeChild(this._painel); this._painel = null; this._canvas = null; },
abrirPainel: function (q) {
var r = typeof document !== "undefined" ? document : null; if (!r) return false; if (q != null) this.editar(q);
if (this._painel && a.InfJanela && a.InfJanela.destacada(this._painel)) { this.render(); return true; }
if (!this._painel) { var s = r.createElement("div"); s.id = "inf-ponte-painel"; s.style.cssText = "position:fixed;right:14px;top:96px;width:780px;max-width:96vw;max-height:84vh;overflow:auto;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.35);z-index:1000;font-size:12px"; r.body.appendChild(s); this._painel = s; }
this.render(); return true;
},
_campo: function (q, r, s, t, u, v) {
var w = this, x = this._el.bind(this), y = this._f, z;
if (u) { z = x("select", { "data-ponte-campo": r, style: "min-width:74px;padding:2px 3px;border:1px solid #9ca3af;border-radius:3px" }, u.map(function (A) { var B = x("option", { value: A[0], texto: A[1] }); if (String(y[r] == null ? "" : y[r]) === String(A[0])) B.setAttribute("selected", "selected"); return B; })); }
else { z = x("input", { type: "text", "data-ponte-campo": r, value: y[r] == null ? "" : y[r], style: "width:" + (s || 70) + "px;padding:2px 4px;border:1px solid #9ca3af;border-radius:3px;text-align:right" }); if (v != null && v !== "") z.setAttribute("placeholder", v); }
z.onchange = function () { y[r] = z.value; w.render(); };
return x("label", { title: t || "", style: "display:inline-flex;flex-direction:column;gap:1px;margin:3px 8px 3px 0;color:#374151" }, [x("span", { texto: q }), z]);
},
_botao: function (q, r, s, t) { var u = this._el("button", { type: "button", style: "padding:4px 10px;cursor:pointer;" + (t || ""), texto: q, onclick: s }); u.setAttribute(r, "1"); return u; },
render: function () {
var q = this, r = this._painel, s = c(); if (!r || !s) return;
var t = r.scrollTop, u = this._f, v = this._el.bind(this), w = s.PADRAO; r.innerHTML = "";
if (!document.getElementById("inf-ponte-css")) { var x = document.createElement("style"); x.id = "inf-ponte-css"; x.textContent = "#inf-ponte-painel>.jn-barra{background:#fff!important}"; document.head.appendChild(x); }
try { if (a.InfJanela) a.InfJanela.adotar(r, { tipo: "inf-ponte", titulo: "Pontes e pontilhões", rolar: true, aoFechar: function () { q.fechar(); }, aoRedimensionar: function () { q.desenharVista(); } }); } catch (V) {}
var y = v("div", { style: "display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0f2a43;color:#fff;flex-wrap:wrap" }); y.appendChild(v("b", { texto: "Pontes e pontilhões" }));
var z = this.lista(), A = v("select", { "data-ponte-sel": "1", style: "max-width:240px", onchange: function () { if (A.value === "") q.novo(); else q.editar(A.value); } }, [v("option", { value: "", texto: "— nova ponte —" })].concat(z.map(function (V) { var W = v("option", { value: V.op.id, texto: e(V.op.nome) || V.op.id }); if (String(V.op.id) === String(q._id)) W.setAttribute("selected", "selected"); return W; })));
y.appendChild(A); r.appendChild(y);
var B = v("div", { style: "padding:10px 12px" }); r.appendChild(B);
B.appendChild(v("div", { "data-ponte-aviso": "1", style: "color:#b00020;margin-bottom:6px;font-weight:600", texto: "NÃO VERIFICADO CONTRA A NORMA: a NBR 7188 e a NBR 7187 não estão na biblioteca; trem-tipo, multidão e CIV/CNF/CIA são premissas (fonte secundária ou não conferida). Dimensões das peças são pré-dimensionamento do projetista. Aço e códigos SINAPI/SICRO: pendentes." }));
var C = v("div", { style: "border:1px solid #d1d5db;border-radius:4px;margin:4px 0;background:#fafafa" }), D = v("canvas", { "data-ponte-canvas": "1", style: "display:block;width:100%;height:330px" }); C.appendChild(D); B.appendChild(C); this._canvas = D;
B.appendChild(v("h4", { style: "margin:8px 0 2px", texto: "1. Ponte, trecho e vãos" }));
var E = v("div", null); E.appendChild(this._campo("Nome", "nome", 120)); E.appendChild(this._campo("Tipo", "tipo", 150, "", [["vigas", "vigas (longarinas + laje)"], ["laje", "laje maciça (pontilhão)"], ["mista", "mista aço-concreto (só geometria)"]]));
E.appendChild(this._campo("Implantação", "modo", 110, "", [["eixo", "ao longo do eixo"], ["reto", "trecho reto"]]));
if (u.modo === "eixo") { var F = this.eixos(); E.appendChild(this._campo("Eixo", "eixoId", 90, "", [["", "(primeiro)"]].concat(F.map(function (V) { return [V.eixo.id, e(V.eixo.nome) || V.eixo.id]; })))); E.appendChild(this._campo("Estaca inicial (m)", "sIni", 76, "Estaca do eixo do encontro inicial (m desde o início do eixo).")); E.appendChild(this._campo("Cota do greide (só sem greide)", "y0", 90, "Usada apenas se o eixo não tem greide.")); E.appendChild(this._campo("Rampa (%)", "rampa", 50)); }
else { E.appendChild(this._campo("x do encontro inicial", "x0", 70)); E.appendChild(this._campo("z", "z0", 70)); E.appendChild(this._campo("Azimute (°, 0 = −z)", "az", 60)); E.appendChild(this._campo("Cota do greide (m)", "y0", 70)); E.appendChild(this._campo("Rampa (%)", "rampa", 50)); E.appendChild(this._campo("Estaca inicial (m)", "sIni", 70)); }
E.appendChild(this._campo("Vãos eixo a eixo (m; separados por ;)", "vaos", 180, "Editáveis: cada vão de 2 a 200 m. O vão teórico de cálculo é o vão menos 2× o afastamento do aparelho.")); E.appendChild(this._campo("Cotas da base dos apoios (m; vazio = terreno − embutimento)", "cotasBase", 200, "Um valor por apoio (encontro, pilares…, encontro). Sem valor e sem terreno sob o eixo, a cota da base fica PENDENTE.")); B.appendChild(E);
n.forEach(function (V) {
B.appendChild(v("h4", { style: "margin:10px 0 2px", texto: V.tit })); var W = v("div", null);
V.c.forEach(function (X) {
if (X[6] === "naoLaje" && u.tipo === "laje") return; if (X[6] === "soLaje" && u.tipo !== "laje") return;
var Y = w[X[0]] ? w[X[0]][X[1]] : undefined; W.appendChild(q._campo(X[2], X[0] + "." + X[1], X[3], X[4], X[5], Y === undefined || typeof Y === "boolean" ? "" : String(Y).replace(".", ",")));
}); B.appendChild(W);
});
var G = this.previa(); this._prev = G;
if (G && G._g) {
var H = G.carga, I = G.gabarito;
B.appendChild(v("div", { "data-ponte-resultado": "1", style: "padding:6px 8px;background:#f3f6fa;border-radius:4px;margin:8px 0" }, [v("div", { texto: "Largura " + h(G.resumo.B, 2) + " m · " + G.resumo.nVaos + " vão(s), " + h(G.resumo.comprimento, 2) + " m · " + (G.op.tipo === "laje" ? "laje maciça h = " + h(G.resumo.hLaje, 2) + " m" : G.resumo.nLong + " longarinas h = " + h(G.resumo.alturaViga, 2) + " m, espaçamento " + h(G.resumo.esp, 2) + " m") + " · concreto " + h(G.quantitativos.total.concreto, 1) + " m³ · fôrma " + h(G.quantitativos.total.forma, 1) + " m²" }),
v("div", { style: "color:#b00020", texto: "NÃO VERIFICADO CONTRA A NORMA — esforços por longarina (ELU, NBR 8681:2025): " + H.vaos.map(function (V) { return "vão " + V.n + " (Lt " + h(V.Lt, 2) + " m): MSd " + h(V.MsdMax, 0) + " kN·m, VSd " + h(V.VsdMax, 0) + " kN"; }).join(" · ") }),
v("div", { texto: I.tipo === "nenhum" ? "Gabarito sob a ponte: sem verificação." : "Gabarito sob a ponte: " + I.status + (I.folga != null ? " (folga mínima " + h(I.folga, 2) + " m)" : "") }),
d(G.pendencias).length ? v("div", { style: "color:#b00020", texto: "Pendências: " + G.pendencias.join(" ") }) : null, d(G.avisos).length ? v("div", { style: "color:#92400e", texto: "Avisos: " + G.avisos.join(" ") }) : null]));
}
if (G && G._g) {
var J = G.armadura, K = J && J.verificacao, L = a.InfPonte4D, M = L ? L.cronograma(G) : null, N = v("div", { "data-ponte-p2": "1", style: "padding:6px 8px;background:#eef6ee;border-radius:4px;margin:8px 0" });
if (K) {
N.appendChild(v("div", { "data-ponte-veredito": "1", style: "font-weight:600;color:" + (K.ok && J.ok ? "#166534" : (K.ok ? "#92400e" : "#b00020")), texto: "Verificação (ELU, ELS, fadiga): " + (K.ok ? (J.ok ? "atende nas premissas informadas" : "as seções atendem, mas a ARMADURA tem pendência (abaixo)") : "NÃO atende ou não fecha") + " — NBR 7187/7188 fora da biblioteca: trem-tipo e coeficientes seguem como premissa." }));
d(K.vaos).forEach(function (V) { if (!V.flexao) { N.appendChild(v("div", { style: "color:#b00020", texto: "Vão " + V.n + ": " + (V.motivo || "sem resultado") })); return; } N.appendChild(v("div", { texto: "Vão " + V.n + ": MSd " + h(V.flexao.Md, 0) + " kN·m, MRd " + h(V.flexao.Mrd, 0) + " kN·m, " + V.barras.texto + "; wk " + h(V.els.wk.wk, 3) + " mm (lim. " + h(V.els.wk.limite, 2) + "); flecha " + h(V.els.flecha.at, 2) + " cm (lim. " + h(V.els.flecha.limite, 2) + "); fadiga Δσ " + h(V.fadiga.flexao.dSigma, 0) + "/" + h(V.fadiga.flexao.limite, 0) + " MPa" + (V.ok ? "" : " — NÃO ATENDE") })); });
}
if (J && J.tabela) N.appendChild(v("div", { texto: "Armadura: " + J.posicoes.length + " posições · aço líquido " + h(J.totalKg, 0) + " kg (" + h(J.totalKgComPerda, 0) + " kg com " + h(J.tabela.perda * 100, 0) + " % de perda): longarinas " + h(J.porGrupo.longarina || 0, 0) + " kg, laje " + h(J.porGrupo.laje || 0, 0) + " kg, mesoestrutura (só armadura mínima) " + h(J.porGrupo.meso || 0, 0) + " kg." }));
d(J && J.pendencias).forEach(function (V) { N.appendChild(v("div", { style: "color:#92400e", texto: "Pendência: " + V })); });
if (M) N.appendChild(v("div", { texto: "Obra (4D): " + (M.modo === "datas" ? "prazo " + M.total + " dias úteis" + (L.parseData(G.op.obra.dataIni) ? ", término em " + L.fmtData(L.dataDoDia(G.op.obra.dataIni, M.total, G.op.obra.diasSemana)) : " (informe a data de início para ver as datas)") : "sem prazo: faltam produtividades (" + M.atividades.filter(function (V) { return V.pendente; }).length + " atividade(s) pendente(s)); a animação segue por etapas") }));
var O = v("div", { style: "margin-top:6px;display:flex;gap:10px;align-items:center;flex-wrap:wrap" }), P = v("select", { "data-ponte-nivel": "1", onchange: function () { q._nivelArm = Number(P.value) || 0; q.atualizar3d(); } }, [["0", "Armadura 3D: oculta"], ["1", "Armadura 3D: barras principais"], ["2", "Armadura 3D: completa (estribos, pele, laje)"]].map(function (V) { var W = v("option", { value: V[0], texto: V[1] }); if (String(q._nivelArm || 0) === V[0]) W.setAttribute("selected", "selected"); return W; }));
O.appendChild(P);
if (M) {
var Q = M.modo === "datas" ? M.total : M.nEtapas, R = v("span", { "data-ponte-4d-rotulo": "1", style: "min-width:220px;color:#374151" }), S = v("input", { type: "checkbox", "data-ponte-4d": "1" }), T = v("input", { type: "range", min: "0", max: String(Q), step: "1", value: String(q._t4d != null ? q._t4d : Q), "data-ponte-4d-slider": "1", style: "width:260px" });
function rot4() { var V = Number(T.value), W = L.estadoEm(M, V), X = M.atividades.filter(function (Y) { return W[Y.id] === "execucao"; }).map(function (Y) { return Y.nome; }); R.textContent = (M.modo === "datas" ? (L.parseData(G.op.obra.dataIni) ? L.fmtData(L.dataDoDia(G.op.obra.dataIni, V, G.op.obra.diasSemana)) + " (dia útil " + V + ")" : "dia útil " + V) : "etapa " + V + " de " + Q) + (X.length ? " — em execução: " + X.join("; ") : (V >= Q ? " — obra concluída" : "")); }
if (q._t4d != null) S.setAttribute("checked", "checked"); T.disabled = q._t4d == null;
S.onchange = function () { q._t4d = S.checked ? Number(T.value) : null; T.disabled = !S.checked; rot4(); q.atualizar3d(); };
T.oninput = function () { if (S.checked) { q._t4d = Number(T.value); q.atualizar3d(); } rot4(); };
O.appendChild(v("label", null, [S, " Fases da obra (4D)"])); O.appendChild(T); O.appendChild(R); rot4();
}
N.appendChild(O); B.appendChild(N);
}
var U = v("div", { style: "margin-top:10px;display:flex;gap:6px;flex-wrap:wrap" });
U.appendChild(this._botao(this._id ? "Atualizar ponte" : "Criar ponte", "data-ponte-salvar", function () { q.salvar(); })); U.appendChild(this._botao("Memorial", "data-ponte-memorial", function () { q.memorial(); })); U.appendChild(this._botao("Pranchas (PDF)", "data-ponte-pranchas", function () { q.pranchas(); })); U.appendChild(this._botao("Prancha de armação (PDF)", "data-ponte-armacao", function () { q.pranchas("armacao"); }));
if (this._id) U.appendChild(this._botao("Apagar", "data-ponte-apagar", function () { if (!a.confirm || a.confirm("Apagar a ponte?")) q.apagar(q._id); }, "background:#7f1d1d;color:#fff;border:0;border-radius:4px"));
U.appendChild(this._botao("Fechar", "data-fechar", function () { q.fechar(); })); B.appendChild(U);
this._msg.forEach(function (V) { B.appendChild(v("div", { style: "color:#374151;margin-top:4px", texto: V })); });
r.scrollTop = t; this.desenharVista();
}
};
a.InfPonteUI = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
