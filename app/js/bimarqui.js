/*RA:09ef7dc3a360567e4a2c601bd9491355:7d55bc59b7db73f7c6aede93bb49d80c*/
(function (a) {
"use strict";
function b() { return a.BIM; }
function c() { return a.BimArq; }
function d() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (r) { return false; } }
function e(r, s) { var t = Number(r); return isFinite(t) ? String(Math.round(t * Math.pow(10, s == null ? 2 : s)) / Math.pow(10, s == null ? 2 : s)).replace(".", ",") : "—"; }
function f(r, s) { var t = Number(r); return r != null && r !== "" && isFinite(t) ? t : s; }
function g(r, s, t) { return { id: r, rotulo: s, leitura: true, valor: t == null || t === "" ? "—" : t }; }
function h(r) { return r == null ? r : JSON.parse(JSON.stringify(r)); }
function i(r) { try { if (a.BimShell && BimShell.status) BimShell.status(r); } catch (s) {} }
var j = {
anexarTopo: false, unir: true, juntaCanto: "topo", lajeModo: "contorno", tipoLajeId: "macica-12",
perfilPilar: { forma: "ret", b: 0.20, h: 0.20 }, materialPilar: "concreto", giroPilar: 0,
perfilViga: { forma: "ret", b: 0.14, h: 0.40 }, materialViga: "concreto",
escada: { forma: "reta", largura: 1.0, giro: "direita", espessura: 0.12, desnivel: null, tipoId: "revit-180-275", emax: 0.18, pmin: 0.275, piso: null, larguraMin: 1.0, guarda: "dois",
regra: "revit", vao: 0, comecaEspelho: true, terminaEspelho: true, revPiso: null, revEspelho: null },
guarda: { altura: 1.10, espac: 1.20, lado: "" },
nivelId: null,
rs: {
parede: { sup: "acima", deslocBase: 0, deslocSuperior: 0, alturaNaoConectada: null },
pilar: { sup: "acima", deslocBase: 0, deslocSuperior: 0, alturaNaoConectada: null },
escada: { sup: "acima", deslocBase: 0, deslocSuperior: 0, alturaNaoConectada: null },
laje: { deslocBase: 0 },
viga: { ref: "acima", deslocBase: 0 },
cobertura: { ref: "acima", deslocBase: 0 }
}
};
var k = "orcapro:bim:viga-topo:v1";
var l = { estrutural: "nivel", piso: "acima" };
var m = "orcapro:bim:nivel-segue:v1";
try { if (a.localStorage && a.localStorage.getItem(m) === "0") j.nivelSegue = false; } catch (r) {}
j.vigaTopo = (function () {
var r = { estrutural: l.estrutural, piso: l.piso };
try { var s = JSON.parse((a.localStorage && a.localStorage.getItem(k)) || "null"); if (s) ["estrutural", "piso"].forEach(function (t) { if (s[t] === "nivel" || s[t] === "acima") r[t] = s[t]; }); } catch (t) {}
return r;
})();
var n = null;
var o = [{ id: "topo", rotulo: "Topo — a criada antes passa (padrão)" }, { id: "esquadria", rotulo: "Meia-esquadria" }];
var p = { parede: "Parede", laje: "Laje por contorno", furo: "Furo na laje", pilar: "Pilar por perfil", viga: "Viga por perfil", eixo: "Eixos", escada: "Escada", guarda: "Guarda-corpo", forro: "Forro", rodape: "Rodapé", rampa: "Rampa", trelica: "Treliça",
telhado: "Telhado", fundacao: "Fundação", "vao-parede": "Abertura na parede", "telhado-borda": "Bordas do telhado", "telhado-unir": "Unir telhado", "cob-descida": "Posicionar descida",
"p11-topo": "Topossólido", "p11-subregiao": "Sub-região", "p11-rotular": "Rotular curvas",
"p11-plataforma": "Plataforma", "p11-divisa": "Linha de divisa", "p11-comp": "Componente de terreno", "p11-eixo": "Eixo por PIs", "p11-cerca": "Cerca" };
var q = {
ativo: d,
cfg: function () { return j; },
niveis: function () {
try { return n && n._nivLer && a.Niveis ? a.Niveis.listar(n._nivLer()) : []; } catch (r) { return []; }
},
nivelAtivo: function () {
var r = this.niveis(); if (!r.length) return null;
var s = r.filter(function (t) { return String(t.id) === String(j.nivelId); })[0];
if (!s) s = r.filter(function (t) { return !/terreno|funda|sondag/i.test(t.nome || ""); })[0] || r[0];
j.nivelId = s.id;
return { id: s.id, nome: s.nome, elevacao: +s.elevacao || 0, peDireito: s.peDireito != null ? +s.peDireito : null };
},
escolherNivel: function () {
var r = this, s = this.niveis();
if (!s.length) { try { UI.toast("Esta obra ainda não tem níveis. Crie os níveis e volte aqui.", "aviso"); } catch (v) {} if (n && n._niveis) n._niveis(); return; }
var t = this.nivelAtivo();
var u = '<p class="muted" style="margin:0 0 10px">O próximo elemento nasce neste nível: a parede e a laje partem da elevação dele, e a parede sobe até o nível acima (Restrições, em Propriedades). Mudou a elevação de um nível, o que está preso a ele acompanha.</p>' +
s.slice().reverse().map(function (v) {
return '<label style="display:flex;gap:8px;align-items:center;padding:6px 0"><input type="radio" name="b2-nivel" value="' + String(v.id).replace(/"/g, "&quot;") + '"' + (t && String(t.id) === String(v.id) ? " checked" : "") + "> " +
String(v.nome).replace(/</g, "&lt;") + " · " + (v.elevacao >= 0 ? "+" : "") + e(v.elevacao) + " m" + (v.peDireito != null ? " (pé-direito " + e(v.peDireito) + " m)" : "") + "</label>";
}).join("") +
'<label style="display:flex;gap:8px;align-items:flex-start;padding:10px 0 0;margin-top:8px;border-top:1px solid var(--linha);font-size:12.5px"><input type="checkbox" id="b2-nivel-segue"' + (this.nivelSegue() ? " checked" : "") + '> <span>O nível atual acompanha a planta aberta<br><span class="muted">Abriu a planta de outro pavimento, o que você lançar nasce nele. Desmarque para fixar o nível escolhido aqui.</span></span></label>';
UI.modal("Nível atual", u, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Usar este nível", classe: "primary", onClick: function () {
var v = document.querySelector('input[name="b2-nivel"]:checked'); if (v) j.nivelId = v.value;
var w = document.getElementById("b2-nivel-segue"); if (w) r.definirNivelSegue(w.checked);
UI.fecharModal(); r.enviar();
var x = r.nivelAtivo(); i("Nível atual: " + (x ? x.nome + " (" + e(x.elevacao) + " m)" : "—") + ".");
} }
]);
},
VIGA_TOPO: { nivel: "No nível da vista (sustenta o piso dele)", acima: "Pendurada do nível acima (viga do teto)" },
contextoVista: function () {
try {
var r = a.Bim2D, s = n && n._bimVxEst ? n._bimVxEst().ativa : null;
var t = r && s && r.ehVista2d && r.ehVista2d(s) ? r.def(s) : null;
if (t && t.tipo === "planta" && (t.p6 === "estrutural" || t.p6base === "estrutural")) return "estrutural";
} catch (u) {}
return "piso";
},
vigaTopo: function (r) {
var s = r === "estrutural" || r === "piso" ? r : this.contextoVista(), t = j.vigaTopo && j.vigaTopo[s];
return t === "nivel" || t === "acima" ? t : l[s];
},
definirVigaTopo: function (r, s) {
if (r !== "nivel" && r !== "acima") return false;
var t = s === "estrutural" || s === "piso" ? s : this.contextoVista();
j.vigaTopo[t] = r;
try { if (a.localStorage) a.localStorage.setItem(k, JSON.stringify(j.vigaTopo)); } catch (u) {}
this.enviar();
return true;
},
garantirContexto: function () {
if (!this.ativo()) return false;
if (this._ctxEnviado === this.contextoVista()) return false;
this.enviar();
return true;
},
nivelSegue: function () { return j.nivelSegue !== false; },
definirNivelSegue: function (r) {
j.nivelSegue = !!r;
try { if (a.localStorage) a.localStorage.setItem(m, r ? "1" : "0"); } catch (s) {}
return j.nivelSegue;
},
seguirVista: function (r) {
if (!this.nivelSegue()) return null;
var s = a.Bim2D, t = null;
try { t = s && s.ehVista2d && s.ehVista2d(r) ? s.def(r) : null; } catch (v) { t = null; }
if (!t || t.tipo !== "planta" || !t.nivel) return null;
if (String(j.nivelId) === String(t.nivel.id)) return null;
var u = this.niveis().filter(function (v) { return String(v.id) === String(t.nivel.id); })[0];
if (!u) return null;
j.nivelId = u.id;
if (this.ativo()) this.enviar();
try { i("Nível atual: " + u.nome + " (" + (u.elevacao >= 0 ? "+" : "") + e(u.elevacao) + " m) — acompanha a planta aberta. O que você lançar agora nasce nele."); } catch (v) {}
return u;
},
tipoParede: function () {
var r = null;
try { if (a.ParedeCamadasUI) a.ParedeCamadasUI.aplicarObra(); } catch (s) {}
try { r = n && n._alvTipo ? n._alvTipo() : null; } catch (s) { r = null; }
if (!r && a.AlvTipos) r = a.AlvTipos.tipo("est-14-int");
return c() ? c().tipoParede(r) : null;
},
tipoLaje: function () {
var r = c() ? c().TIPOS_LAJE : [];
return r.filter(function (s) { return s.id === j.tipoLajeId; })[0] || r[2] || null;
},
enviar: function () {
var r = b(); if (!r || !r.editarB2) return null;
var s = this, t = {};
this._ctxEnviado = this.contextoVista();
["parede", "pilar", "escada", "laje", "viga", "cobertura"].forEach(function (u) { t[u] = s.restricoesFerramenta(u); });
return r.editarB2({ nivel: this.nivelAtivo(), tipoParede: this.tipoParede(), anexarTopo: j.anexarTopo, unir: j.unir, juntaCanto: j.juntaCanto, lajeModo: j.lajeModo,
tipoLaje: this.tipoLaje(), perfilPilar: j.perfilPilar, materialPilar: j.materialPilar, giroPilar: j.giroPilar,
perfilViga: j.perfilViga, materialViga: j.materialViga, escada: j.escada, guarda: j.guarda,
restricoes: t, niveis: this.niveis() });
},
restricoesFerramenta: function (r) {
var s = c(), t = this.niveis(), u = this.nivelAtivo(), v = j.rs[r];
if (!s || !v || !t.length || !u) return null;
var w = s.nivelAcima(t, u.id), x = u.peDireito > 0 ? u.peDireito : 2.8;
if (s.RESTR_TIPO[r] === "vertical") {
var y = v.sup === "acima" ? (w ? String(w.id) : null) : (v.sup ? String(v.sup) : null);
var z = v.alturaNaoConectada > 0 ? v.alturaNaoConectada : (r === "escada" && j.escada.desnivel > 0 ? j.escada.desnivel : x);
return { nivelBase: String(u.id), deslocBase: f(v.deslocBase, 0), restricaoSuperior: y, deslocSuperior: f(v.deslocSuperior, 0), alturaNaoConectada: z };
}
if (r === "laje") return { nivelBase: String(u.id), deslocBase: f(v.deslocBase, 0) };
if (r === "viga" && this.vigaTopo() === "nivel") return { nivelBase: String(u.id), deslocBase: f(v.deslocBase, 0) };
var A = v.ref === "acima" ? w : (v.ref ? t.filter(function (B) { return String(B.id) === String(v.ref); })[0] : u);
if (!A) return { nivelBase: String(u.id), deslocBase: Math.round((x + f(v.deslocBase, 0)) * 1e6) / 1e6 };
return { nivelBase: String(A.id), deslocBase: f(v.deslocBase, 0) };
},
alturaFerramenta: function (r) {
var s = this.restricoesFerramenta(r); if (!s || s.alturaNaoConectada == null) return null;
if (s.restricaoSuperior == null) return s.alturaNaoConectada;
var t = c().mapaNiveis(this.niveis());
var u = t[s.restricaoSuperior] + s.deslocSuperior - (t[s.nivelBase] + s.deslocBase);
return u >= 0.1 ? u : s.alturaNaoConectada;
},
_secRestrFerr: function (r) {
var s = c(), t = this.niveis(), u = this.nivelAtivo(), v = j.rs[r], w = s.ROTULOS_RESTR[r];
if (!v || !w || !t.length || !u) return null;
var x = s.nivelAcima(t, u.id), y = [], z = this.restricoesFerramenta(r);
if (s.RESTR_TIPO[r] === "vertical") {
y.push(g("b2f:rs:base", w.nivelBase, u.nome + " (o nível atual)"));
y.push({ id: "b2f:rs:deslocBase", rotulo: w.deslocBase, unidade: "m", tipo: "numero", passo: "0.01", valor: f(v.deslocBase, 0) });
var A = [{ id: "", rotulo: r === "escada" ? "Nenhum (altura desejada)" : "Não conectada" },
{ id: "acima", rotulo: x ? "Até o nível acima: " + x.nome : "Até o nível acima (não há)" }]
.concat(t.filter(function (G) { return G.elevacao > u.elevacao && (!x || String(G.id) !== String(x.id)); }).map(function (G) { return { id: String(G.id), rotulo: "Até o nível: " + G.nome }; }));
y.push({ id: "b2f:rs:sup", rotulo: r === "parede" ? "Altura (" + w.restricaoSuperior + ")" : w.restricaoSuperior, tipo: "lista", valor: v.sup || "", opcoes: A });
if (z.restricaoSuperior != null) y.push({ id: "b2f:rs:deslocSuperior", rotulo: w.deslocSuperior, unidade: "m", tipo: "numero", passo: "0.01", valor: f(v.deslocSuperior, 0) });
else y.push({ id: "b2f:rs:alturaNaoConectada", rotulo: w.alturaNaoConectada, unidade: "m", tipo: "numero", passo: "0.01", valor: z.alturaNaoConectada });
var B = this.alturaFerramenta(r);
y.push(g("b2f:rs:h", "Altura que vai sair", B != null ? e(B) + " m" + (z.restricaoSuperior != null ? " (acompanha o nível de cima)" : "") : "—"));
} else if (r === "laje") {
y.push(g("b2f:rs:base", w.nivelBase, u.nome + " (o nível atual)"));
y.push({ id: "b2f:rs:deslocBase", rotulo: w.deslocBase, unidade: "m", tipo: "numero", passo: "0.01", valor: f(v.deslocBase, 0) });
} else {
var C = r === "viga" ? this.contextoVista() : null, D = r === "viga" ? this.vigaTopo(C) : null, E = this;
if (r === "viga") y.push({ id: "b2f:vigaTopo", rotulo: "Topo da viga (" + (C === "estrutural" ? "planta estrutural" : "planta de piso e 3D") + ")", tipo: "lista", valor: D,
opcoes: Object.keys(this.VIGA_TOPO).map(function (G) { return { id: G, rotulo: E.VIGA_TOPO[G] }; }) });
if (D === "nivel") y.push(g("b2f:rs:refNivel", w.nivelBase, u.nome + " (o nível da vista)"));
else {
var F = [{ id: "acima", rotulo: x ? "O nível acima: " + x.nome : "O nível acima (não há: o atual + o pé-direito)" }]
.concat(t.filter(function (G) { return !x || String(G.id) !== String(x.id); }).map(function (G) { return { id: String(G.id), rotulo: G.nome }; }));
y.push({ id: "b2f:rs:ref", rotulo: w.nivelBase, tipo: "lista", valor: v.ref || "acima", opcoes: F });
}
y.push({ id: "b2f:rs:deslocBase", rotulo: w.deslocBase, unidade: "m", tipo: "numero", passo: "0.01", valor: f(v.deslocBase, 0) });
}
return { nome: "Restrições", params: y };
},
_mudarRestrFerr: function (r, s, t) {
var u = j.rs[r]; if (!u) return;
var v = parseFloat(String(t).replace(",", "."));
if (s === "sup" || s === "ref") u[s] = t == null ? "" : String(t);
else if (s === "alturaNaoConectada") u.alturaNaoConectada = isFinite(v) && v >= 0.1 ? v : null;
else if (s === "deslocBase" || s === "deslocSuperior") u[s] = isFinite(v) ? v : 0;
},
_secRestrPeca: function (r) {
var s = c(), t = s.ROTULOS_RESTR[r.tipo]; if (!t) return null;
var u = this.niveis(), v = [], w = s.RESTR_TIPO[r.tipo] === "vertical";
var x = r.nivelBase != null ? String(r.nivelBase) : (r.nivelId != null ? String(r.nivelId) : "");
if (!u.length) return { nome: "Restrições", params: [g("b2:rs:sem", t.nivelBase, x ? "a obra não tem níveis: a peça fica na cota em que nasceu" : "sem níveis (plano do modelo)")] };
var y = !!x && r.deslocBase != null;
v.push({ id: "b2:rs:nivelBase", rotulo: t.nivelBase, tipo: "lista", valor: x,
opcoes: (y ? [] : [{ id: "", rotulo: "— (plano do modelo)" }]).concat(u.map(function (z) { return { id: String(z.id), rotulo: z.nome + " (" + e(z.elevacao) + " m)" }; })) });
if (y) {
v.push({ id: "b2:rs:deslocBase", rotulo: t.deslocBase, unidade: "m", tipo: "numero", passo: "0.01", valor: r.deslocBase });
if (w) {
v.push({ id: "b2:rs:restricaoSuperior", rotulo: t.restricaoSuperior, tipo: "lista", valor: r.restricaoSuperior != null ? String(r.restricaoSuperior) : "",
opcoes: [{ id: "", rotulo: r.tipo === "escada" ? "Nenhum (altura desejada)" : "Não conectada" }].concat(u.map(function (z) { return { id: String(z.id), rotulo: (r.tipo === "parede" ? "Até o nível: " : "") + z.nome }; })) });
if (r.restricaoSuperior != null) {
v.push({ id: "b2:rs:deslocSuperior", rotulo: t.deslocSuperior, unidade: "m", tipo: "numero", passo: "0.01", valor: f(r.deslocSuperior, 0) });
v.push(g("b2:rs:anc", t.alturaNaoConectada, e(r.alturaEfetiva) + " m (pelos níveis)"));
} else v.push({ id: "b2:rs:alturaNaoConectada", rotulo: t.alturaNaoConectada, unidade: "m", tipo: "numero", passo: "0.01", valor: r.alturaNaoConectada });
}
}
if (r.v1Migrado) v.push(g("b2:rs:v1", "Origem", "peça de antes das restrições: a cota foi lida como " + t.nivelBase.toLowerCase() + " + deslocamento. Mude qualquer restrição e ela passa a acompanhar o nível."));
if (r.avisoNivel) v.push(g("b2:rs:av", "Atenção", r.avisoNivel));
return { nome: "Restrições", params: v };
},
_restrPeca: function (r, s, t) {
var u = c(), v = u.RESTR_TIPO[r.tipo] === "vertical", w = parseFloat(String(t).replace(",", "."));
var x = r.nivelBase != null ? r.nivelBase : r.nivelId;
if (x == null || r.deslocBase == null) return s === "nivelBase" && t ? { nivelBase: String(t) } : null;
var y = { nivelBase: String(x), deslocBase: r.deslocBase };
if (v) {
y.restricaoSuperior = r.restricaoSuperior != null ? String(r.restricaoSuperior) : null;
y.deslocSuperior = f(r.deslocSuperior, 0);
y.alturaNaoConectada = r.restricaoSuperior != null ? f(r.alturaEfetiva, r.alturaNaoConectada) : r.alturaNaoConectada;
}
if (s === "nivelBase") { if (!t) return null; y.nivelBase = String(t); }
else if (s === "restricaoSuperior") { if (!v) return null; y.restricaoSuperior = t ? String(t) : null; }
else if (s === "alturaNaoConectada") { if (!(isFinite(w) && w >= 0.1)) return null; y.alturaNaoConectada = w; }
else if (s === "deslocBase" || s === "deslocSuperior") { if (!isFinite(w)) return null; y[s] = w; }
else return null;
return y;
},
armar: function (r) {
var s = b(); if (!s || !s.editarArmar) return false;
if (a.EscadaAutoUI) a.EscadaAutoUI.soltar();
this.enviar();
var t = s.editarArmar(r);
this._sub = r;
try { if (a.BimShell) BimShell.pintarProps(this.esquemaFerramenta(r)); } catch (v) {}
var u = this.nivelAtivo();
i((p[r] || r) + (u ? " no nível " + u.nome + " (" + e(u.elevacao) + " m)" : "") + " — o tipo e os parâmetros estão em Propriedades.");
return t !== false;
},
registrar: function (r, s) {
n = s || n;
if (!d() || !a.BimRibbon || !c()) return false;
var t = this, u = a.BimRibbon;
u.acrescentar("arquitetura", "Arquitetura", "Modelador", [
{ id: "eixo", rotulo: "Eixo", icone: "grade", grande: true, tipo: "alterna", dica: "Grade de eixos (A, B, C… / 1, 2, 3…): dois cliques por eixo. Aparece no 3D e na planta, com a bolinha e o nome. Mover: ferramenta Mover, clique perto da linha." },
{ id: "furo-laje", rotulo: "Furo na\nlaje", icone: "corte", grande: true, tipo: "alterna", dica: "Abre um furo (shaft, escada) numa laje por contorno: a área e o volume descontam." },
{ id: "escada", rotulo: "Escada", icone: "niveis", grande: true, tipo: "alterna", dica: "Escada reta ou em L pelas regras do tipo (espelho máximo, piso mínimo, largura mínima): degraus calculados pelo desnível, patamar na virada e guarda-corpo automático. Blondel (63 a 64 cm) aparece como aviso." },
{ id: "guarda-corpo", rotulo: "Guarda-\ncorpo", icone: "regua", grande: true, tipo: "alterna", dica: "Guarda-corpo ao longo de um caminho (Enter termina) ou pela lateral de uma escada: montantes, corrimão e os metros no quantitativo." }
]);
u.acrescentar("estrutura", "Estrutura", "Elementos", [
{ id: "viga", rotulo: "Viga", icone: "estrutura", grande: true, tipo: "alterna", dica: "Viga por perfil: concreto, madeira ou aço. Dois cliques; o topo fica no topo da parede." }
], "alvenaria");
["eixo", "furo-laje", "escada", "guarda-corpo", "viga"].forEach(function (w) { if (u._EXCLUSIVOS.indexOf(w) < 0) u._EXCLUSIVOS.push(w); });
if (a.BimForroUI) a.BimForroUI.registrar(r, t);
if (a.BimRodapeUI) a.BimRodapeUI.registrar(r, t);
if (a.BimRevestUI) a.BimRevestUI.registrar(r);
if (a.BimContornoUI) a.BimContornoUI.registrar(r, t);
if (a.BimTerrenoUI) a.BimTerrenoUI.registrar(r, t);
if (a.InfSuperficieUI) a.InfSuperficieUI.registrar(r, t);
if (a.InfMapaUI) a.InfMapaUI.registrar(r, t);
if (a.InfAguaUI) a.InfAguaUI.registrar(r, t);
if (a.InfQuimUI) a.InfQuimUI.registrar(r, t);
if (a.InfRedeUI) a.InfRedeUI.registrar(r, t);
if (a.InfEsgotoUI) a.InfEsgotoUI.registrar(r, t);
if (a.InfDrenUI) a.InfDrenUI.registrar(r, t);
if (a.InfPavUI) a.InfPavUI.registrar(r, t);
if (a.InfBueiroUI) a.InfBueiroUI.registrar(r, t);
if (a.InfPonteUI) a.InfPonteUI.registrar(r, t);
if (a.InfIlumUI) a.InfIlumUI.registrar(r, t);
if (a.InfSinalUI) a.InfSinalUI.registrar(r, t);
if (a.InfContUI) a.InfContUI.registrar(r, t);
if (a.ContUI) a.ContUI.registrar(r);
if (a.TerraUI) a.TerraUI.registrar(r);
if (a.InfTanqueUI) a.InfTanqueUI.registrar(r, t);
if (a.InfLoteUI) a.InfLoteUI.registrar(r, t);
if (a.BimEstrutUI) a.BimEstrutUI.registrar(r, t);
if (a.EscadaAutoUI) a.EscadaAutoUI.registrar(r, t);
if (a.BimP3UI) a.BimP3UI.registrar(r, t);
if (a.EsqAutoUI) a.EsqAutoUI.registrar(r, t);
if (a.MobAutoUI) a.MobAutoUI.registrar(r, t);
if (a.MarcenariaUI) a.MarcenariaUI.registrar(r, t);
if (a.MarmorariaUI) a.MarmorariaUI.registrar(r, t);
if (a.BimIfcConvUI) a.BimIfcConvUI.registrar(r, t);
if (a.BimFecharUI) a.BimFecharUI.registrar(r, t);
if (a.BimApoiarUI) a.BimApoiarUI.registrar(r, t);
if (a.BimElevarUI) a.BimElevarUI.registrar(r, t);
function v(w) {
return function (x) {
if (x && x.ligado === false) { var y = b(); if (y && y.editarArmar) y.editarArmar(null); i("Ferramenta desligada."); return true; }
return t.armar(w);
};
}
r.parede = v("parede"); r.piso = v("laje"); r.pilar = v("pilar"); r.viga = v("viga");
r.eixo = v("eixo"); r["furo-laje"] = v("furo"); r.escada = v("escada"); r["guarda-corpo"] = v("guarda");
r["nivel-atual"] = function () { t.escolherNivel(); return true; };
if (a.BimEdit && a.BimEdit.fonteNiveis) a.BimEdit.fonteNiveis(function () { return t.niveis(); });
this.enviar();
return true;
},
_secNivel: function () {
var r = this.niveis(), s = this.nivelAtivo();
if (!r.length) return { nome: "Nível", params: [g("b2f:nivel", "Nível", "sem níveis (plano do modelo)"), { id: "b2f:niveis", rotulo: "Níveis da obra", tipo: "botao", rotuloBotao: "Criar níveis", acao: "niveis" }] };
return { nome: "Nível", params: [
{ id: "b2f:nivel", rotulo: "Nível atual", tipo: "lista", valor: s ? String(s.id) : "", opcoes: r.map(function (t) { return { id: String(t.id), rotulo: t.nome + " (" + e(t.elevacao) + " m)" }; }) },
g("b2f:pd", "Pé-direito", s && s.peDireito != null ? e(s.peDireito) + " m" : "—") ] };
},
_opcoesCatalogo: function () {
var r = a.PerfisAco; if (!r) return null;
var s = [{ id: "", rotulo: "Medidas digitadas (sem catálogo)" }];
r.SERIES.forEach(function (t) { r.listar(t.id).forEach(function (u) { s.push({ id: u, rotulo: u, grupo: t.rotulo }); }); });
return s;
},
_paramsPerfil: function (r, s, t) {
var u = c(), v = u.PERFIS, w = [], x = a.PerfisAco;
w.push({ id: r + "mat", rotulo: "Material", tipo: "lista", valor: t, opcoes: Object.keys(u.MATERIAIS).map(function (A) { return { id: A, rotulo: u.MATERIAIS[A].rotulo }; }) });
if (t === "aco" && x) {
w.push({ id: r + "cat", rotulo: "Perfil de catálogo", tipo: "lista", valor: s.cat || "", opcoes: this._opcoesCatalogo() });
w.push({ id: r + "busca", rotulo: "Buscar perfil (ex.: W250X73)", tipo: "texto", valor: "" });
}
w.push({ id: r + "forma", rotulo: "Perfil", tipo: "lista", valor: s.forma,
opcoes: Object.keys(v).filter(function (A) { return v[A].materiais.indexOf(t) >= 0; }).map(function (A) { return { id: A, rotulo: v[A].rotulo }; }) });
(v[s.forma] ? v[s.forma].campos : []).forEach(function (A) {
w.push({ id: r + "d:" + A[0], rotulo: A[1], unidade: "cm", tipo: "numero", passo: "0.1", valor: Math.round((s[A[0]] != null ? s[A[0]] : A[2]) * 10000) / 100 });
});
var y = u.secao(s);
w.push(g(r + "sec", "Seção", y.ok ? y.rotulo + " · " + e(y.area * 1e4, 1) + " cm²" : y.motivo));
if (t === "aco") w.push(g(r + "rho", "Massa por metro", y.ok ? e(y.area * u.MATERIAIS.aco.rho, 2) + " kg/m (" + u.MATERIAIS.aco.fonte + ")" : "—"));
if (t === "aco") {
var z = s.cat && x ? x.obter(s.cat) : null;
if (z) {
w.push(g(r + "catd", "Catálogo", z.nome + " · A " + e(z.A / 100, 1) + " cm² · " + e(z.massa, 1) + " kg/m" + (z.Ix ? " · Ix " + e(z.Ix / 1e4, 0) + " cm⁴" : "") + (z.Iy ? " · Iy " + e(z.Iy / 1e4, 0) + " cm⁴" : "")));
w.push(g(r + "catf", "Fonte", z.fonte || x.FONTE));
if (y.ok) w.push(g(r + "catv", "Área desenhada × catálogo", e(y.area * 1e4, 2) + " × " + e(z.A / 100, 2) + " cm² (o volume é o da geometria, com os raios)"));
} else w.push(g(r + "pend", "Catálogo", x ? "medidas digitadas — escolha um perfil do catálogo AISC para usar as do fabricante" : "catálogo de perfis não carregado"));
}
return w;
},
_mudarPerfil: function (r, s, t, u) {
var v = c().PERFIS, w = h(r), x = a.PerfisAco;
if (t === "cat" || t === "busca") {
if (!x) return null;
var y = t === "busca" ? (x.buscar(u, 1)[0] || null) : u;
if (!y) { if (t === "cat") { delete w.cat; return { perfil: w, material: s }; } return null; }
var z = x.paraPerfil(y); return z ? { perfil: z, material: "aco" } : null;
}
if (t === "mat") {
if (v[w.forma].materiais.indexOf(u) < 0) { var A = Object.keys(v).filter(function (C) { return v[C].materiais.indexOf(u) >= 0; })[0]; w = { forma: A }; v[A].campos.forEach(function (C) { w[C[0]] = C[2]; }); }
return { perfil: w, material: u };
}
if (t === "forma" && v[u]) { w = { forma: u }; v[u].campos.forEach(function (C) { w[C[0]] = C[2]; }); return { perfil: w, material: s }; }
if (t.indexOf("d:") === 0) { var B = parseFloat(String(u).replace(",", ".")); if (isFinite(B) && B > 0) { w[t.slice(2)] = Math.round(B * 100) / 10000; delete w.cat; } return { perfil: w, material: s }; }
return null;
},
esquemaFerramenta: function (r) {
if (!d() || !c()) return null;
if (r === "forro" && a.BimForroUI) return a.BimForroUI.esquema(this);
if (r === "rodape" && a.BimRodapeUI) return a.BimRodapeUI.esquema(this);
if (/^p11-/.test(String(r)) && a.BimTerrenoUI) return a.BimTerrenoUI.esquema(r, this);
if ((r === "rampa" || r === "trelica") && a.BimEstrutUI) return a.BimEstrutUI.esquema(r, this);
if (/^(telhado|fundacao|telhado-borda|telhado-unir)$/.test(r) && a.BimP3UI) return a.BimP3UI.esquema(r, this);
var s = this, t = c(), u = [this._secNivel()], v = [];
var w = j.rs[r] ? this._secRestrFerr(r) : null;
if (w) u.push(w);
if (r === "parede") {
var x = this.tipoParede();
v.push({ id: "b2f:tipoParede", rotulo: "Tipo", tipo: "lista", valor: n && n._alvTipoId ? n._alvTipoId : "", opcoes: a.AlvTipos ? a.AlvTipos.listar().map(function (G) { return { id: G.id, rotulo: G.rotulo, grupo: G.grupo }; }) : [] });
v.push(g("b2f:esp", "Espessura (soma das camadas)", x ? e(x.espessura * 100, 1) + " cm" : "—"));
v.push({ id: "b2f:anexarTopo", rotulo: "Anexar topo à laje/cobertura", tipo: "sim-nao", valor: !!j.anexarTopo });
v.push({ id: "b2f:unir", rotulo: "Unir nos cantos (L, T, X)", tipo: "sim-nao", valor: j.unir !== false });
v.push({ id: "b2f:juntaCanto", rotulo: "Canto em L", tipo: "lista", valor: j.juntaCanto === "esquadria" ? "esquadria" : "topo", opcoes: o });
u.push({ nome: "Parede", params: v });
if (x && x.fech && a.BimFechamento) u.push({ nome: "Fechamento de fachada", params: [g("b2f:fe", "Peças", a.BimFechamento.descricao(x.fech)), g("b2f:feTopo", "Topo", "sobe sozinho até o fundo da laje ou da viga")] });
else if (x) u.push({ nome: "Camadas (de fora para dentro)", params: x.camadas.map(function (G, H) { return g("b2f:cam" + H, G.rotulo + " · " + G.face, e(G.e * 1000, 0) + " mm"); }) });
} else if (r === "laje" || r === "furo") {
if (r === "laje") v.push({ id: "b2f:tipoLaje", rotulo: "Tipo de laje", tipo: "lista", valor: j.tipoLajeId, opcoes: t.TIPOS_LAJE.map(function (G) { return { id: G.id, rotulo: G.rotulo }; }) });
v.push({ id: "b2f:lajeModo", rotulo: "Desenho", tipo: "lista", valor: j.lajeModo, opcoes: [{ id: "contorno", rotulo: "Contorno (clique os cantos)" }, { id: "retangulo", rotulo: "Retângulo (dois cantos)" }].concat(r === "laje" && a.BimContornoUI ? a.BimContornoUI.OPC_MODO : []) });
if (r === "laje" && a.BimContornoUI) v = v.concat(a.BimContornoUI.paramsAlinhar("laje", j.lajeModo));
u.push({ nome: r === "laje" ? "Laje" : "Furo", params: v });
} else if (r === "pilar") {
v = this._paramsPerfil("b2f:pp:", j.perfilPilar, j.materialPilar);
v.push({ id: "b2f:giroPilar", rotulo: "Giro", unidade: "graus", tipo: "numero", passo: "15", valor: j.giroPilar || 0 });
u.push({ nome: "Pilar", params: v });
} else if (r === "viga") {
u.push({ nome: "Viga", params: this._paramsPerfil("b2f:pv:", j.perfilViga, j.materialViga) });
} else if (r === "escada") {
var y = j.escada, z = this.nivelAtivo(), A = this.alturaFerramenta("escada") || (y.desnivel > 0 ? y.desnivel : (z && z.peDireito > 0 ? z.peDireito : null));
var B = A ? t.escadaCalc(A, { emax: y.emax, pmin: y.pmin, piso: y.piso, tipoId: y.tipoId, larguraMin: y.larguraMin, largura: y.largura, regra: y.regra }) : null;
v.push({ id: "b2f:esc:forma", rotulo: "Forma", tipo: "lista", valor: y.forma, opcoes: [{ id: "reta", rotulo: "Reta" }, { id: "L", rotulo: "Em L (com patamar)" }, { id: "U", rotulo: "Em U (patamar de meia-volta)" }] });
if (y.forma === "L" || y.forma === "U") v.push({ id: "b2f:esc:giro", rotulo: "Vira para a", tipo: "lista", valor: y.giro, opcoes: [{ id: "direita", rotulo: "Direita" }, { id: "esquerda", rotulo: "Esquerda" }] });
if (y.forma === "U") v.push({ id: "b2f:esc:vao", rotulo: "Vão entre os lances (poço)", unidade: "m", tipo: "numero", passo: "0.05", valor: y.vao || 0 });
v.push({ id: "b2f:esc:comecaEspelho", rotulo: "Começar com espelho", tipo: "sim-nao", valor: y.comecaEspelho !== false });
v.push({ id: "b2f:esc:terminaEspelho", rotulo: "Finalizar com espelho", tipo: "sim-nao", valor: y.terminaEspelho !== false });
v.push({ id: "b2f:esc:revPiso", rotulo: "Revestimento do piso (espessura)", unidade: "cm", tipo: "numero", passo: "0.5", valor: y.revPiso > 0 ? Math.round(y.revPiso * 1000) / 10 : "" });
v.push({ id: "b2f:esc:revEspelho", rotulo: "Revestimento do espelho (espessura)", unidade: "cm", tipo: "numero", passo: "0.5", valor: y.revEspelho > 0 ? Math.round(y.revEspelho * 1000) / 10 : "" });
v.push({ id: "b2f:esc:largura", rotulo: "Largura do lance", unidade: "m", tipo: "numero", passo: "0.05", valor: y.largura });
v.push({ id: "b2f:esc:desnivel", rotulo: j.rs.escada.sup && this.niveis().length ? "Desnível (só sem nível superior; vazio = pé-direito)" : "Desnível (vazio = pé-direito)", unidade: "m", tipo: "numero", passo: "0.01", valor: y.desnivel > 0 ? y.desnivel : "" });
v.push({ id: "b2f:esc:espessura", rotulo: "Laje da escada", unidade: "cm", tipo: "numero", passo: "1", valor: Math.round(y.espessura * 100) });
u.push({ nome: "Escada", params: v });
var C = [];
C.push({ id: "b2f:esc:tipoId", rotulo: "Tipo", tipo: "lista", valor: y.tipoId, opcoes: t.TIPOS_ESCADA.map(function (G) { return { id: G.id, rotulo: G.rotulo }; }) });
if (t.REGRAS_ESCADA) C.push({ id: "b2f:esc:regra", rotulo: "Regras de cálculo", tipo: "lista", valor: t.regraEscada(y.regra), opcoes: Object.keys(t.REGRAS_ESCADA).map(function (G) { return { id: G, rotulo: t.REGRAS_ESCADA[G] }; }) });
C.push({ id: "b2f:esc:emax", rotulo: "Altura máxima do espelho", unidade: "cm", tipo: "numero", passo: "0.5", valor: Math.round(y.emax * 1000) / 10 });
C.push({ id: "b2f:esc:pmin", rotulo: "Profundidade mínima do piso", unidade: "cm", tipo: "numero", passo: "0.5", valor: Math.round(y.pmin * 1000) / 10 });
C.push({ id: "b2f:esc:piso", rotulo: "Profundidade do piso (vazio = a mínima)", unidade: "cm", tipo: "numero", passo: "0.5", valor: y.piso > 0 ? Math.round(y.piso * 1000) / 10 : "" });
C.push({ id: "b2f:esc:larguraMin", rotulo: "Largura mínima do lance", unidade: "m", tipo: "numero", passo: "0.05", valor: y.larguraMin });
C.push({ id: "b2f:esc:guarda", rotulo: "Guarda-corpo", tipo: "lista", valor: y.guarda, opcoes: Object.keys(t.GUARDA_ESCADA).map(function (G) { return { id: G, rotulo: t.GUARDA_ESCADA[G] }; }) });
C.push(g("b2f:esc:calc", "Degraus", B && B.ok ? B.n + " espelhos de " + e(B.e * 100, 1) + " cm · piso " + e(B.p * 100, 1) + " cm · 2e + p = " + e(B.blondel * 100, 1) + " cm" : (B ? B.motivo : "informe o desnível ou crie os níveis")));
if (B && B.ok && B.avisos.length) C.push(g("b2f:esc:av", "Atenção", B.avisos.join(" ")));
u.push({ nome: "Tipo de escada (regras)", params: C });
} else if (r === "guarda") {
var D = j.guarda;
v.push({ id: "b2f:gc:altura", rotulo: "Altura", unidade: "m", tipo: "numero", passo: "0.05", valor: D.altura });
v.push({ id: "b2f:gc:espac", rotulo: "Vão máximo entre montantes", unidade: "m", tipo: "numero", passo: "0.1", valor: D.espac });
v.push({ id: "b2f:gc:lado", rotulo: "Lado (na escada)", tipo: "lista", valor: D.lado, opcoes: [{ id: "", rotulo: "Padrão (direita / externo)" }, { id: "direita", rotulo: "Direita" }, { id: "esquerda", rotulo: "Esquerda" }, { id: "externo", rotulo: "Externo (escada em L)" }, { id: "interno", rotulo: "Interno (escada em L)" }] });
u.push({ nome: "Guarda-corpo", params: v });
} else if (r === "eixo") {
var E = b() && b().editarEstado ? b().editarEstado() : null, F = (E && E.estado && E.estado.eixos) || [];
u.push({ nome: "Eixos (" + F.length + ")", params: F.length ? F.map(function (G) { return { id: "b2f:eixo:" + G.id, rotulo: "Eixo " + G.id, tipo: "texto", valor: G.nome }; })
.concat(F.map(function (G) { return { id: "b2f:eixoDel:" + G.id, rotulo: "Eixo " + G.nome, tipo: "botao", rotuloBotao: "Apagar", fn: function () { b().b2Op({ op: "apagar", id: G.id }); s._repintar(); } }; }))
: [g("b2f:eixo0", "Eixos", "nenhum — clique as duas pontas no 3D")] });
}
return { titulo: "Ferramenta: " + (p[r] || r), icone: r === "parede" ? "parede" : (r === "pilar" ? "pilar" : "quadrado"), semEditarTipo: true, secoes: u,
onMudar: function (G, H) { return s.mudarFerramenta(r, G, H); } };
},
_repintar: function () { try { if (a.BimShell && this._sub) BimShell.pintarProps(this.esquemaFerramenta(this._sub)); } catch (r) {} },
mudarFerramenta: function (r, s, t) {
var u = String(s).replace(/^b2f:/, ""), v = parseFloat(String(t).replace(",", "."));
if (u === "nivel") j.nivelId = t;
else if (u === "vigaTopo") this.definirVigaTopo(String(t));
else if (u.indexOf("rs:") === 0) this._mudarRestrFerr(r, u.slice(3), t);
else if (u === "tipoParede" && n && a.AlvTipos && a.AlvTipos.TIPOS[t]) {
n._alvTipoId = t; n._alvEspessuras = null; n._alvNucleoEscolhido = null; n._alvEspNucleo = null;
}
else if (u === "anexarTopo" || u === "unir") j[u] = !!t;
else if (u === "juntaCanto") j.juntaCanto = t === "esquadria" ? "esquadria" : "topo";
else if (u === "tipoLaje") j.tipoLajeId = t;
else if (u === "lajeModo") j.lajeModo = t === "retangulo" || t === "paredes" || t === "edificacao" ? t : "contorno";
else if (a.BimContornoUI && a.BimContornoUI.mudar(r, u, t)) { }
else if (u === "giroPilar") j.giroPilar = isFinite(v) ? v : 0;
else if (u.indexOf("pp:") === 0 || u.indexOf("pv:") === 0) {
var w = u.indexOf("pp:") === 0, x = this._mudarPerfil(w ? j.perfilPilar : j.perfilViga, w ? j.materialPilar : j.materialViga, u.slice(3), t);
if (x) { if (w) { j.perfilPilar = x.perfil; j.materialPilar = x.material; } else { j.perfilViga = x.perfil; j.materialViga = x.material; } }
}
else if (u.indexOf("esc:") === 0) {
var y = u.slice(4);
if (y === "forma" || y === "giro") j.escada[y] = t;
else if (y === "tipoId") {
var z = c().tipoEscada(t);
j.escada.tipoId = z.id; j.escada.emax = z.emax; j.escada.pmin = z.pmin; j.escada.piso = z.piso; j.escada.larguraMin = z.larguraMin; j.escada.guarda = z.guarda;
}
else if (y === "guarda") j.escada.guarda = c().GUARDA_ESCADA[t] ? t : "dois";
else if (y === "desnivel") j.escada.desnivel = isFinite(v) && v > 0 ? v : null;
else if (y === "piso") j.escada.piso = isFinite(v) && v > 0 ? v / 100 : null;
else if (y === "pmin" && isFinite(v) && v > 0) j.escada.pmin = v / 100;
else if (y === "larguraMin" && isFinite(v) && v > 0) j.escada.larguraMin = v;
else if (y === "emax" && isFinite(v) && v > 0) j.escada.emax = v / 100;
else if (y === "espessura" && isFinite(v) && v > 0) j.escada.espessura = v / 100;
else if (y === "largura" && isFinite(v) && v > 0) j.escada.largura = v;
else if (y === "regra") j.escada.regra = c().regraEscada(t);
else if (y === "vao") j.escada.vao = isFinite(v) && v >= 0 ? v : 0;
else if (y === "comecaEspelho" || y === "terminaEspelho") j.escada[y] = !!t;
else if (y === "revPiso" || y === "revEspelho") j.escada[y] = isFinite(v) && v > 0 ? v / 100 : null;
}
else if (u.indexOf("gc:") === 0) {
var A = u.slice(3);
if (A === "lado") j.guarda.lado = t;
else if (isFinite(v) && v > 0) j.guarda[A] = v;
}
else if (u.indexOf("eixo:") === 0) { if (String(t).trim()) b().b2Op({ op: "renomear", id: u.slice(5), nome: String(t) }); }
this.enviar();
return this.esquemaFerramenta(r);
},
_peca: function (r) {
var s = /^edit:(.+)$/.exec(String(r || "")); if (!s) return null;
var t = b() && b().editarEstado ? b().editarEstado() : null; if (!t) return null;
var u = (t.estado.caixas || []).filter(function (w) { return w.id === s[1]; })[0];
if (!u || !u.b2) return null;
var v = a.BimEdit ? a.BimEdit.vaosDasParedes(t.estado, b().familiaAvaliar) : {};
return { c: u, areaVaos: v[u.id] ? v[u.id].areaVaos : 0, estado: t.estado };
},
secoesProps: function (r) {
if (!d() || !c() || !r) return [];
var s = this._peca(r.uid); if (!s) return [];
var t = s.c, u = c(), v = this, w = [], x = [];
var y = a.BimEdit ? a.BimEdit.medidasDe(t, s.areaVaos) : {};
if (t.tipo === "parede") {
try { if (a.ParedeCamadasUI) a.ParedeCamadasUI.aplicarObra(); } catch (F) {}
w.push({ id: "b2:tipoParede", rotulo: "Tipo", tipo: "lista", valor: t.tipoParede ? t.tipoParede.id : "", opcoes: [{ id: "", rotulo: t.tipoParede ? t.tipoParede.rotulo : "Genérica (sem tipo)" }].concat(a.AlvTipos ? a.AlvTipos.listar().map(function (F) { return { id: F.id, rotulo: F.rotulo, grupo: F.grupo }; }) : []) });
w.push(g("b2:esp", "Espessura", e(t.espessura * 100, 1) + " cm"));
if (!(t.tipoParede && t.tipoParede.fech)) w.push({ id: "b2:anexarTopo", rotulo: "Anexar topo", tipo: "sim-nao", valor: !!t.anexarTopo });
w.push({ id: "b2:anexarTelhado", rotulo: "Anexar ao telhado", tipo: "lista", valor: t.anexarTelhado === "sim" || t.anexarTelhado === "nao" ? t.anexarTelhado : "auto",
opcoes: [{ id: "auto", rotulo: "Automático" }, { id: "sim", rotulo: "Sim" }, { id: "nao", rotulo: "Não" }] });
var z = a.AlvAssentamento3D ? a.AlvAssentamento3D.familiaDe(t, false) : null;
if (z) {
w.push({ id: "b2:blocosPlanta", rotulo: "Blocos na planta", tipo: "lista", valor: t.blocosPlanta === "sim" || t.blocosPlanta === "nao" ? t.blocosPlanta : "vista",
opcoes: [{ id: "vista", rotulo: "Como a vista" }, { id: "sim", rotulo: "Mostrar" }, { id: "nao", rotulo: "Não mostrar" }] });
if (a.AlvPlanta) w.push(g("b2:blocoInfo", "Peça", a.AlvPlanta.descricao(z)));
}
w.push({ id: "b2:unir", rotulo: "Unir nos cantos", tipo: "sim-nao", valor: t.unir !== false });
w.push({ id: "b2:vinc:a", rotulo: "Vínculo na ponta inicial (acompanha ao mover)", tipo: "sim-nao", valor: !(t.vinculoSolto && t.vinculoSolto.a) });
w.push({ id: "b2:vinc:b", rotulo: "Vínculo na ponta final (acompanha ao mover)", tipo: "sim-nao", valor: !(t.vinculoSolto && t.vinculoSolto.b) });
w.push({ id: "b2:inverterFaces", rotulo: "Inverter faces (fora ↔ dentro)", tipo: "sim-nao", valor: !!t.inverterFaces });
w.push({ id: "b2:juntaCanto", rotulo: "Canto em L", tipo: "lista", valor: t.juntaCanto === "esquadria" ? "esquadria" : "topo", opcoes: o });
w.push(g("b2:juntas", "Junções", (t.juntas || []).length ? t.juntas.map(function (F) {
return F.tipo + " com " + F.com + (F.modo === "esquadria" ? " (meia-esquadria)" : (F.modo === "topo" ? (F.passa ? " (topo, passa)" : " (topo, para na face)") : ""));
}).join(", ") : "nenhuma"));
w.push(g("b2:comp", "Comprimento (eixo líquido)", e(y.comprimento) + " m"));
if (y.areaFora != null) w.push(g("b2:faces", "Área das faces (fora / dentro)", e(y.areaFora) + " / " + e(y.areaDentro) + " m²"));
w.push(g("b2:nivel", "Nível", t.nivelId || "—"));
x.push({ nome: "Modelador", params: w });
try { if (a.BimFechamentoUI) x = x.concat(a.BimFechamentoUI.secoes(t, s)); } catch (F) {}
if (!(t.tipoParede && t.tipoParede.fech)) try { if (a.ParedeCamadasUI) x = x.concat(a.ParedeCamadasUI.secoes(t)); } catch (F) {}
if (t.tipoParede && !t.tipoParede.fech) x.push({ nome: "Camadas — quantitativo", params: u.camadasDe(t, s.areaVaos).map(function (F, G) { return g("b2:cam" + G, F.rotulo + " · " + F.face, e(F.area) + " m² · " + e(F.volume, 3) + " m³"); }) });
} else if (t.tipo === "laje") {
w.push({ id: "b2:tipoLaje", rotulo: "Tipo de laje", tipo: "lista", valor: t.tipoLaje ? t.tipoLaje.id : "", opcoes: [{ id: "", rotulo: t.tipoLaje ? t.tipoLaje.rotulo : "—" }].concat(u.TIPOS_LAJE.map(function (F) { return { id: F.id, rotulo: F.rotulo }; })) });
w.push(g("b2:area", "Área líquida", e(t.area) + " m²" + (t.areaFuros ? " (furos " + e(t.areaFuros) + " m²)" : "")));
w.push(g("b2:per", "Perímetro (bordas)", e(t.perimetro) + " m"));
w.push(g("b2:vol", "Volume", e(t.volume, 3) + " m³"));
w.push({ id: "b2:furo", rotulo: "Furo", tipo: "botao", rotuloBotao: "Desenhar furo", fn: function () { v.armar("furo"); } });
if (t.avisos) w.push(g("b2:av", "Atenção", t.avisos.join("; ")));
x.push({ nome: "Modelador", params: w });
} else if ((t.tipo === "pilar" || t.tipo === "viga") && t.perfil) {
w = this._paramsPerfil("b2:pf:", t.perfil, t.material);
w.push(g("b2:vol", "Volume", e(t.volume, 4) + " m³"));
if (t.massa != null) w.push(g("b2:massa", "Massa", e(t.massa, 1) + " kg"));
x.push({ nome: "Perfil", params: w });
if (t.tipo === "viga") x.push({ nome: "Vínculos", params: [
{ id: "b2:vinc:a", rotulo: "Ponta inicial acompanha ao mover", tipo: "sim-nao", valor: !(t.vinculoSolto && t.vinculoSolto.a) },
{ id: "b2:vinc:b", rotulo: "Ponta final acompanha ao mover", tipo: "sim-nao", valor: !(t.vinculoSolto && t.vinculoSolto.b) }] });
} else if (t.tipo === "escada" && t.escada) {
var A = t.escada.par || {}, B = t.escada.calc || {};
w.push({ id: "b2:esc:forma", rotulo: "Forma", tipo: "lista", valor: A.forma, opcoes: [{ id: "reta", rotulo: "Reta" }, { id: "L", rotulo: "Em L (com patamar)" }] });
if (A.forma === "L") w.push({ id: "b2:esc:giro", rotulo: "Vira para a", tipo: "lista", valor: A.giro, opcoes: [{ id: "direita", rotulo: "Direita" }, { id: "esquerda", rotulo: "Esquerda" }] });
w.push({ id: "b2:esc:largura", rotulo: "Largura", unidade: "m", tipo: "numero", passo: "0.05", valor: A.largura });
if (t.restricaoSuperior != null && t.deslocBase != null) w.push(g("b2:esc:desnivelN", "Desnível", e(A.desnivel) + " m (pelos níveis)"));
else w.push({ id: "b2:esc:desnivel", rotulo: "Desnível", unidade: "m", tipo: "numero", passo: "0.01", valor: A.desnivel });
w.push({ id: "b2:esc:emaxCm", rotulo: "Altura máxima do espelho (tipo)", unidade: "cm", tipo: "numero", passo: "0.5", valor: Math.round(f(B.emax, 0.18) * 1000) / 10 });
w.push({ id: "b2:esc:pminCm", rotulo: "Profundidade mínima do piso (tipo)", unidade: "cm", tipo: "numero", passo: "0.5", valor: Math.round(f(B.pmin, 0.275) * 1000) / 10 });
w.push(g("b2:esc:calc", "Degraus", B.n + " espelhos de " + e(B.e * 100, 1) + " cm · piso " + e(B.p * 100, 1) + " cm · 2e + p = " + e(B.blondel * 100, 1) + " cm"));
var C = (s.estado.caixas || []).filter(function (F) { return F.tipo === "guarda" && F.guarda && F.guarda.host && String(F.guarda.host.id) === String(t.id); });
w.push(g("b2:esc:gc", "Guarda-corpos da escada", C.length ? C.length + " (" + C.map(function (F) { return F.guarda.host.lado; }).join(", ") + ") — seguem a escada" : "nenhum"));
if (B.avisos && B.avisos.length) w.push(g("b2:esc:av", "Atenção", B.avisos.join(" ")));
w.push(g("b2:esc:q", "Quantitativo", e(y.volume, 3) + " m³ · " + e(y.area) + " m² de piso · " + (t.medidas ? t.medidas.pisos : "—") + " pisos"));
x.push({ nome: "Escada", params: w });
} else if (t.tipo === "guarda" && t.guarda) {
var D = t.guarda.par || {};
w.push({ id: "b2:gc:altura", rotulo: "Altura", unidade: "m", tipo: "numero", passo: "0.05", valor: D.altura });
w.push({ id: "b2:gc:espac", rotulo: "Vão máximo entre montantes", unidade: "m", tipo: "numero", passo: "0.1", valor: D.espac });
w.push(g("b2:gc:q", "Quantitativo", e(y.comprimento) + " m · " + (t.medidas ? t.medidas.montantes : "—") + " montantes"));
x.push({ nome: "Guarda-corpo", params: w });
}
var E = this._secRestrPeca(t);
if (E) x.splice(Math.min(1, x.length), 0, E);
return x;
},
secoesExtrasPaleta: function (r) {
if (a.BimTerrenoUI) { var s = a.BimTerrenoUI.secoesPaleta(r); if (s) return s; }
var t = { "b2:anexarTopo": 1, "b2:anexarTelhado": 1, "b2:blocosPlanta": 1, "b2:blocoInfo": 1, "b2:unir": 1, "b2:vinc:a": 1, "b2:vinc:b": 1, "b2:inverterFaces": 1, "b2:juntaCanto": 1, "b2:juntas": 1, "b2:furo": 1, "b2:av": 1,
"b2:esc:forma": 1, "b2:esc:giro": 1, "b2:esc:calc": 1, "b2:esc:gc": 1, "b2:esc:av": 1, "b2:gc:q": 1 };
var u = [];
this.secoesProps(r).forEach(function (x) {
if (x.nome === "Restrições") return;
(x.params || []).forEach(function (y) { if (t[y.id]) u.push(y); });
});
var v = u.length ? [{ nome: "Modelador (OrçaPRO)", params: u }] : [];
try {
var w = this._peca(r && r.uid);
if (w && w.c.tipo === "parede" && a.BimFechamentoUI) v = v.concat(a.BimFechamentoUI.secoes(w.c, w));
if (w && w.c.tipo === "parede" && a.ParedeCamadasUI && !(w.c.tipoParede && w.c.tipoParede.fech)) { a.ParedeCamadasUI.aplicarObra(); v = v.concat(a.ParedeCamadasUI.secoes(w.c)); }
} catch (x) {}
return v;
},
mudar: function (r, s, t) {
if (/^b2:p11:/.test(String(s)) && a.BimTerrenoUI) return a.BimTerrenoUI.mudarPaleta(r, s, t);
var u = this._peca(r && r.uid); if (!u || !b() || !b().b2Op) return false;
var v = u.c, w = String(s).replace(/^b2:/, ""), x = null, y = parseFloat(String(t).replace(",", "."));
if (w === "vinc:a" || w === "vinc:b") {
if (!a.BimVinculos) return false;
var z = a.BimVinculos.opPonta(u.estado, v.id, w.slice(5), !t);
return z.op && b().editarLote ? b().editarLote({ op: "lote", id: "vp" + Date.now().toString(36), origem: "vinculos", pedido: "Vínculo da ponta", ops: [z.op] }) : false;
}
if (w.indexOf("fe:") === 0) {
var A = a.BimFechamentoUI ? a.BimFechamentoUI.campos(v, w.slice(3), t) : null;
return A ? b().b2Op({ op: "ajustar", id: v.id, campos: A }) : false;
}
if (w.indexOf("pc:") === 0) {
if (!a.ParedeCamadasUI) return false;
var B = a.ParedeCamadasUI.campos(v, s, t);
if (!B) return false;
if (B.soObra) return true;
return b().b2Op({ op: "ajustar", id: v.id, campos: B });
}
if (w === "anexarTopo" || w === "unir" || w === "inverterFaces") { x = {}; x[w] = !!t; }
else if (w === "anexarTelhado") x = { anexarTelhado: t === "sim" || t === "nao" ? t : null };
else if (w === "blocosPlanta") x = { blocosPlanta: t === "sim" || t === "nao" ? t : null };
else if (w === "juntaCanto") x = { juntaCanto: t === "esquadria" ? "esquadria" : "topo" };
else if (w === "tipoParede" && a.AlvTipos && a.AlvTipos.TIPOS[t]) x = { tipoParede: c().tipoParede(a.AlvTipos.tipo(t)) };
else if (w === "tipoLaje") { var C = c().TIPOS_LAJE.filter(function (I) { return I.id === t; })[0]; if (C) x = { tipoLaje: C }; }
else if (w.indexOf("pf:") === 0) { var D = this._mudarPerfil(v.perfil, v.material, w.slice(3), t); if (D) x = { perfil: D.perfil, material: D.material }; }
else if (w.indexOf("rs:") === 0) { var E = this._restrPeca(v, w.slice(3), t); if (E) x = { restricoes: E }; }
else if (w === "esc:desnivel" && v.deslocBase != null && (v.nivelBase != null || v.nivelId != null)) {
var F = this._restrPeca(v, "alturaNaoConectada", t); if (F) x = { restricoes: F };
}
else if (w.indexOf("esc:") === 0) {
var G = w.slice(4), H = {};
if (G === "forma" || G === "giro") H[G] = t;
else if ((G === "emaxCm" || G === "pminCm") && isFinite(y) && y > 0) H[G.slice(0, -2)] = y / 100;
else if (isFinite(y) && y > 0) H[G] = y; else return false;
x = { escada: H };
}
else if (w.indexOf("gc:") === 0 && isFinite(y) && y > 0) { x = { guarda: {} }; x.guarda[w.slice(3)] = y; }
if (!x) return false;
return b().b2Op({ op: "ajustar", id: v.id, campos: x });
}
};
a.BimArqUI = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
