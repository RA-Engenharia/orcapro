/*RA:2c00764f8e9c977f0f2d680444783206:e7fa35d253259e1a4f7f030ae7d0f62d*/
(function (a) {
"use strict";
function b() { return a.BimTerreno || null; }
function c() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (t) { return false; } }
function d(t) { return Array.isArray(t) ? t : []; }
function e(t) { return t == null ? "" : String(t); }
function f(t, u) { var v = Number(t); return isFinite(v) ? v.toFixed(u == null ? 2 : u).replace(".", ",") : "—"; }
function g(t, u) { var v = parseFloat(String(t).replace(",", ".")); return isFinite(v) ? v : u; }
function h(t, u, v, w) { var x = { id: t, rotulo: u, leitura: true, valor: v == null || v === "" ? "—" : v }; if (w) x.dica = w; return x; }
function i(t) {
var u = Number(t.perimetro);
if (!isFinite(u)) { u = 0; var v = t.pts || []; for (var w = 0; w < v.length; w++) { var x = v[w], y = v[(w + 1) % v.length]; u += Math.sqrt(Math.pow(y[0] - x[0], 2) + Math.pow(y[1] - x[1], 2)); } }
return "Terreno " + f(t.area) + " m² · perímetro " + f(u) + " m";
}
function j() { return a.BIM || null; }
function k() { var t = j(), u = t && t.editarEstado ? t.editarEstado() : null; return u ? u.estado : null; }
function l(t, u) { try { if (a.UI && UI.toast) UI.toast(t, u || "ok"); } catch (v) {} }
var m = { "p11-topo": 1, "p11-plataforma": 1, "p11-subregiao": 1, "p11-divisa": 1, "p11-rotular": 1, "p11-comp": 1, "p11-eixo": 1, "p11-cerca": 1 };
var n = { "p11-plataforma": 1, "p11-subregiao": 1, "p11-divisa": 1 };
var o = { "p11-topo": "Topossólido por pontos", "p11-plataforma": "Plataforma", "p11-subregiao": "Sub-região", "p11-divisa": "Linha de divisa", "p11-rotular": "Rotular curvas", "p11-comp": "Componente de terreno", "p11-eixo": "Eixo por PIs", "p11-cerca": "Cerca" };
var p = { cota: 0, espessura: 1, passo: 1, desloc: 0, material: "Grama", comp: "arvore", alturaComp: null };
var q = { terra: 0x9c8461, grama: 0x6f9a48, brita: 0x9aa0a6, asfalto: 0x4b4f55, concreto: 0xb9b9b4, areia: 0xd9c48d, agua: 0x5d93c4 };
function r(t) { var u = e(t).toLowerCase().normalize ? e(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") : e(t).toLowerCase(); for (var v in q) if (u.indexOf(v) >= 0) return q[v]; return q.terra; }
var s = {
ativo: c,
SUBS: m,
cfg: function () { return JSON.parse(JSON.stringify(p)); },
_api: null, _arqui: null,
registrar: function (t, u, v) {
var w = v && v.previa != null ? !!v.previa : c();
var x = a.BimRibbon;
if (!w || !x || !b() || !t) return false;
this._arqui = u || null;
var y = this;
x.acrescentar("massa-terreno", "Massa e terreno", "Modelar terreno", [
{ id: "p11-topo", rotulo: "Topossólido", icone: "planta", grande: true, tipo: "alterna", dica: "Sólido topográfico por PONTOS cotados: clique cada ponto (a cota está em Propriedades) e Enter. Triangulação de Delaunay, curvas de nível, área projetada, área da superfície e volume." },
{ id: "p11-dxf", rotulo: "Curvas do\nDXF", icone: "importar", grande: true, dica: "Topossólido a partir da importação: as curvas de nível (ou pontos cotados) de um DXF de levantamento viram o terreno — cada vértice com a cota (z) do arquivo." },
{ id: "p11-csv", rotulo: "Pontos do\nlevantamento", icone: "tabela", grande: true, dica: "Pontos cotados em CSV/TXT (P N E Z, N E Z…), o mesmo leitor do relevo do içamento." },
{ id: "p11-subregiao", rotulo: "Sub-região", icone: "area", grande: true, tipo: "alterna", dica: "Sub-região do terreno (grama, brita, pavimento): clique o contorno e Enter — área projetada e área da superfície no quantitativo." },
{ id: "p11-rotular", rotulo: "Rotular\ncurvas", icone: "nota", grande: true, tipo: "alterna", dica: "Dois cliques traçam a linha; cada curva de nível que ela cruza ganha a cota." },
{ id: "p11-entorno", rotulo: "Pegar\nentorno", icone: "obra", grande: true, dica: "Busca no mapa (OpenStreetMap) as edificações, muros, água, ruas e árvores em volta da obra, pelo local dela, e mostra uma PRÉVIA: só entra no modelo se você aceitar. Se a obra ainda não tem local, pede o endereço aqui mesmo. O entorno fica gravado na obra e vale também no plano de içamento (o prédio vizinho é obstáculo); não entra em orçamento nem em quantitativo." },
{ id: "p11-entorno-ver", rotulo: "Ocultar\nentorno", icone: "olho", grande: true, tipo: "alterna", persistente: true, previa: "entornoColocado", dica: "Esconde o entorno só na tela, na foto e no filme; não apaga nada. O entorno continua gravado na obra e continua contando como obstáculo no plano de içamento. Só aparece quando a obra tem entorno." },
{ id: "p11-entorno-remover", rotulo: "Remover\nentorno", icone: "lixeira", grande: true, previa: "entornoColocado", dica: "Tira o entorno do mapa gravado na obra (do BIM e do plano de içamento), depois de confirmar; os volumes da planta do Içamento só saem se você marcar a caixa. Não dá para desfazer. Só aparece quando a obra tem entorno." }
], "anotar");
x.acrescentar("massa-terreno", "Massa e terreno", "Terraplenagem", [
{ id: "p11-plataforma", rotulo: "Plataforma", icone: "corte", grande: true, tipo: "alterna", dica: "Plataforma (região classificada): o contorno na cota do nível + deslocamento. CORTE e ATERRO exatos pelos prismas da triangulação, no quantitativo e no Orçamento do modelo (a composição de movimento de terra você escolhe; sem ela, a linha fica pendente com o volume)." }
]);
x.acrescentar("massa-terreno", "Massa e terreno", "Implantação", [
{ id: "p11-divisa", rotulo: "Linha de\ndivisa", icone: "regua", grande: true, tipo: "alterna", dica: "Linha de propriedade (o lote): clique os vértices e Enter — área do lote, perímetro e a tabela de rumos e distâncias pelo norte verdadeiro." },
{ id: "p11-norte", rotulo: "Norte e\nlocal", icone: "sol", grande: true, dica: "Norte do projeto × norte verdadeiro e as coordenadas (latitude, longitude, elevação) — ligado ao local da obra do Içamento. Vai para o IFC (IfcSite e TrueNorth)." },
{ id: "p11-comp", rotulo: "Componente\nde terreno", icone: "alvo", grande: true, tipo: "alterna", dica: "Árvore, arbusto, poste, banco, carro, lixeira — pousa na superfície do terreno." }
].concat(a.InfCercaUI ? a.InfCercaUI.botoes() : []));
["p11-topo", "p11-subregiao", "p11-rotular", "p11-plataforma", "p11-divisa", "p11-comp", "p11-eixo", "p11-cerca"].forEach(function (A) { if (x._EXCLUSIVOS && x._EXCLUSIVOS.indexOf(A) < 0) x._EXCLUSIVOS.push(A); });
function z(A) {
return function (B) {
if (B && B.ligado === false) { var C = j(); if (C && C.editarArmar) C.editarArmar(null); return true; }
return u && u.armar ? u.armar(A) : (j() && j().editarArmar ? j().editarArmar(A) : false);
};
}
Object.keys(m).forEach(function (A) { t[A] = z(A); });
t["p11-dxf"] = function () { y.escolherArquivo("dxf"); return true; };
t["p11-csv"] = function () { y.escolherArquivo("csv"); return true; };
t["p11-entorno"] = function () { if (a.BimPegarEntorno) a.BimPegarEntorno.iniciar(); return true; };
t["p11-entorno-ver"] = function (A) { if (a.BimPegarEntorno) a.BimPegarEntorno.ocultar(!!(A && A.ligado === true)); return true; };
t["p11-entorno-remover"] = function () { if (a.BimPegarEntorno) a.BimPegarEntorno.remover(); return true; };
t["p11-norte"] = function () { try { if (a.BimShell) BimShell.pintarProps(y.esquemaImplantacao()); } catch (A) {} return true; };
if (a.InfEixoUI) a.InfEixoUI.registrar(x, t, this);
if (a.InfCercaUI) a.InfCercaUI.registrar(x, t, this);
if (a.InfViaUI) a.InfViaUI.registrar(x, t, this);
b().fonteSondagem(function () {
var A = a.Gestao; if (!A || typeof A._sdAtual !== "function") return null;
try { return A._sdAtual(); } catch (B) { return null; }
});
return true;
},
esquema: function (t, u) {
if (!b()) return null;
u = u || this._arqui;
var v = this, w = [], x = [];
if (t === "p11-plataforma" && u && u._secNivel) w.push(u._secNivel());
var y = this._col || { pts: [] };
if (t === "p11-topo") {
x.push({ id: "b2f:p11:cota", rotulo: "Cota do próximo ponto", unidade: "m", tipo: "numero", passo: "0.01", valor: p.cota });
x.push({ id: "b2f:p11:espessura", rotulo: "Espessura do sólido", unidade: "m", tipo: "numero", passo: "0.1", valor: p.espessura });
x.push({ id: "b2f:p11:passo", rotulo: "Intervalo das curvas de nível", unidade: "m", tipo: "numero", passo: "0.25", valor: p.passo });
x.push(h("b2f:p11:n", "Pontos clicados", String(y.sub === t ? y.pts.length : 0)));
x.push({ id: "b2f:p11:dxf", rotulo: "DXF de levantamento", tipo: "botao", rotuloBotao: "Curvas de nível do DXF…", fn: function () { v.escolherArquivo("dxf"); } });
x.push({ id: "b2f:p11:csv", rotulo: "Pontos (CSV/TXT)", tipo: "botao", rotuloBotao: "Pontos do levantamento…", fn: function () { v.escolherArquivo("csv"); } });
} else if (t === "p11-plataforma") {
x.push({ id: "b2f:p11:desloc", rotulo: "Altura do deslocamento do nível", unidade: "m", tipo: "numero", passo: "0.05", valor: p.desloc });
x.push(h("b2f:p11:metodo", "Corte e aterro", "prismas sobre a triangulação, integrados exatamente"));
x.push(h("b2f:p11:talude", "Talude", "nasce ligado: corte 1,0 H:V e aterro 1,5 H:V — valor inicial usual de projeto, confirmar com a geotecnia (muda em Propriedades da plataforma)"));
} else if (t === "p11-subregiao") {
x.push({ id: "b2f:p11:material", rotulo: "Material", tipo: "texto", valor: p.material });
} else if (t === "p11-comp") {
x.push({ id: "b2f:p11:comp", rotulo: "Componente", tipo: "lista", valor: p.comp, opcoes: Object.keys(b().TIPOS_COMP).map(function (C) { return { id: C, rotulo: b().TIPOS_COMP[C].rotulo }; }) });
x.push({ id: "b2f:p11:alturaComp", rotulo: "Altura (vazio = a do componente)", unidade: "m", tipo: "numero", passo: "0.1", valor: p.alturaComp == null ? "" : p.alturaComp });
} else if (t === "p11-rotular") {
x.push(h("b2f:p11:rot", "Como", "dois cliques: cada curva que a linha cruza ganha a cota"));
} else if (t === "p11-divisa") {
x.push(h("b2f:p11:div", "Como", "clique os vértices do lote; Enter ou o 1º ponto fecha"));
var z = k(), A = d(z && z.terreno && z.terreno.divisas);
A.forEach(function (C, D) {
var E = A.length > 1 ? " " + (D + 1) : "", F = "b2f:p11:lote:" + C.id;
w.push({ nome: "Terreno" + E, params: (C.ok ? [h(F + ":a", "Área total", f(C.area) + " m²"), h(F + ":p", "Perímetro", f(C.perimetro) + " m")]
: [h(F + ":av", "Aviso", e(d(C.avisos)[0]) + " A área não foi calculada: apague e desenhe de novo.")])
.concat([{ id: F + ":del", rotulo: "Linha de divisa" + E, tipo: "botao", rotuloBotao: "Apagar", fn: function () { v._enviar({ op: "apagar", id: C.id }); v._hint("Linha de divisa apagada. Ctrl+Z traz de volta."); } }]) });
});
} else if (t === "p11-cerca" && a.InfCercaUI) {
x = x.concat(a.InfCercaUI.paramsFerramenta());
} else if (t === "p11-eixo" && a.InfEixoUI) {
var B = a.InfEixoUI.cfg;
x.push({ id: "b2f:p11:eixoR", rotulo: "Raio dos PIs novos (0 = sem curva)", unidade: "m", tipo: "numero", passo: "5", valor: B.r });
x.push({ id: "b2f:p11:eixoLs", rotulo: "Transição Ls (0 = curva circular)", unidade: "m", tipo: "numero", passo: "5", valor: B.ls });
x.push(h("b2f:p11:eixon", "PIs clicados", String(y.sub === t ? y.pts.length : 0)));
x.push(h("b2f:p11:eixo", "Como", "clique os PIs na planta ou no 3D; Enter cria. Critério de projeto, seção e superelevação: painel Eixo e curvas"));
}
w.push({ nome: o[t] || "Terreno", params: x });
return { titulo: "Ferramenta: " + (o[t] || "Terreno"), icone: "planta", semEditarTipo: true, secoes: w,
onMudar: function (C, D) { return v.mudar(t, C, D, u); } };
},
mudar: function (t, u, v, w) {
var x = String(u).replace(/^b2f:/, "");
if (/^p11:cerca:/.test(x) && a.InfCercaUI) { a.InfCercaUI.mudarCfg(x.replace(/^p11:cerca:/, ""), v); return this.esquema(t, w); }
if (x === "nivel" && w && w.mudarFerramenta) return w.mudarFerramenta(t, u, v);
if (x === "p11:cota") p.cota = g(v, p.cota);
else if (x === "p11:espessura") { var y = g(v, p.espessura); if (y >= 0.05 && y <= 100) p.espessura = y; }
else if (x === "p11:passo") { var z = g(v, p.passo); if (z >= 0.05 && z <= 50) p.passo = z; }
else if (x === "p11:desloc") { var A = g(v, p.desloc); if (Math.abs(A) <= 1000) p.desloc = A; }
else if (x === "p11:material") p.material = e(v).trim().slice(0, 80) || p.material;
else if (x === "p11:comp" && b().TIPOS_COMP[v]) p.comp = String(v);
else if (x === "p11:eixoR" && a.InfEixoUI) { var B = g(v, 0); if (B >= 0 && B <= 100000) a.InfEixoUI.cfg.r = B; }
else if (x === "p11:eixoLs" && a.InfEixoUI) { var C = g(v, 0); if (C >= 0 && C <= 100000) a.InfEixoUI.cfg.ls = C; }
else if (x === "p11:alturaComp") { var D = g(v, NaN); p.alturaComp = D > 0 && D <= 100 ? D : null; }
return this.esquema(t, w);
},
armar: function (t, u) {
if (!m[t]) return false;
if (u) Object.keys(u).forEach(function (w) { if (Object.prototype.hasOwnProperty.call(p, w)) p[w] = u[w]; });
var v = this._arqui; if (v && v.armar) return v.armar(t);
return j() && j().editarArmar ? j().editarArmar(t) : false;
},
escolherArquivo: function (t) {
var u = this, v = a.document; if (!v) return false;
var w = v.createElement("input"); w.type = "file"; w.accept = t === "dxf" ? ".dxf" : ".csv,.txt,.xyz";
w.onchange = function () {
var x = w.files && w.files[0]; if (!x) return;
var y = new FileReader();
y.onload = function () { var z = t === "dxf" ? u.importarDxfTexto(String(y.result || ""), { nome: x.name }) : u.importarCsvTexto(String(y.result || ""), { nome: x.name }); l(z.ok ? z.resumo : z.motivo, z.ok ? "ok" : "erro"); };
y.readAsText(x);
};
w.click();
return true;
},
_enviar: function (t) {
var u = this._api;
if (u && u.op) { u.op(t); return true; }
var v = j(); return !!(v && v.instOp && v.instOp(t));
},
_novoId: function () {
var t = this._api, u = t && t.edit;
if (u && typeof u.seq === "number") return "e" + (++u.seq);
return "t" + Date.now().toString(36);
},
importarDxfTexto: function (t, u) {
u = u || {};
var v = a.DXF, w = b();
if (!v || !w) return { ok: false, motivo: "O leitor de DXF (js/dxf.js) ou o motor do terreno não carregou." };
var x;
try { x = v.parse(t, u.fatorUnidade ? { fatorUnidade: u.fatorUnidade } : {}); } catch (C) { return { ok: false, motivo: "DXF ilegível: " + (C && C.message) }; }
var y = w.dxfParaPontos(x, { layers: u.layers, zRef: u.zRef, espacamento: u.espacamento, origem: u.origem });
if (y.pontos.length < 3) return { ok: false, motivo: "O DXF não tem curvas com cota (z): " + (y.avisos.join(" ") || "nenhuma linha com elevação.") + " Exporte as curvas de nível em 3D (LWPOLYLINE com elevação ou POLYLINE 3D)." };
var z = w.superficie(y.pontos);
if (!z.ok) return { ok: false, motivo: z.motivo };
var A = this._novoId();
var B = w.op("topossolido", A, { pontos: y.pontos, origem: "dxf", nome: e(u.nome).replace(/\.dxf$/i, "").slice(0, 80) || "Terreno do levantamento", espessura: p.espessura, passoCurvas: p.passo });
if (!B) return { ok: false, motivo: "Terreno inválido (pontos demais ou fora da faixa)." };
this._enviar(B);
return { ok: true, id: A, op: B, pontos: y.pontos.length, layers: y.layers, avisos: y.avisos,
resumo: "Topossólido do DXF: " + y.pontos.length + " pontos, " + z.T.length + " triângulos, " + f(z.areaProjetada) + " m² projetados, cotas " + f(z.zmin) + " a " + f(z.zmax) + " m." + (y.avisos.length ? " " + y.avisos.join(" ") : "") };
},
importarCsvTexto: function (t, u) {
u = u || {};
var v = b(); if (!v) return { ok: false, motivo: "O motor do terreno não carregou." };
var w = v.csvParaPontos(t, { ordem: u.ordem, zRef: u.zRef, origem: u.origem });
if (!w.ok) return { ok: false, motivo: w.motivo };
var x = v.superficie(w.pontos); if (!x.ok) return { ok: false, motivo: x.motivo };
var y = this._novoId(), z = v.op("topossolido", y, { pontos: w.pontos, origem: "csv", nome: e(u.nome).replace(/\.(csv|txt|xyz)$/i, "").slice(0, 80) || "Terreno do levantamento", espessura: p.espessura, passoCurvas: p.passo, geo: u.geo });
if (!z) return { ok: false, motivo: "Terreno inválido." };
this._enviar(z);
return { ok: true, id: y, op: z, resumo: "Topossólido dos pontos (" + w.ordem + "): " + w.pontos.length + " pontos, " + f(x.areaProjetada) + " m²." + (w.avisos.length ? " " + w.avisos.join(" ") : "") };
},
localObra: function () {
var t = a.Gestao, u = a.IcarGeo;
if (!t || typeof t._icarPlano !== "function" || typeof t._icarGeo !== "function") return null;
var v = null; try { v = t._icarGeo(t._icarPlano()); } catch (x) { v = null; }
if (!v) return null;
var w = u && u.deMotor ? u.deMotor({ lat: +v.lat, lon: +v.lon, x0: +v.x0 || 0, y0: +v.y0 || 0, norte: +v.norte || 0 }, 0, 0) : { lat: +v.lat, lon: +v.lon };
return { lat: w.lat, lon: w.lon, anguloNorte: +v.norte || 0, endereco: e(v.endereco || v.nome || "") };
},
usarLocalObra: function () {
var t = this.localObra(); if (!t) { l("A obra não tem local marcado no Içamento (Plano de içamento › Local).", "aviso"); return false; }
var u = b().op("implantacao", "implantacao", { lat: +t.lat.toFixed(8), lon: +t.lon.toFixed(8), anguloNorte: +Number(t.anguloNorte).toFixed(4), local: t.endereco ? t.endereco.slice(0, 200) : undefined });
if (!u) return false;
this._enviar(u); return true;
},
esquemaImplantacao: function () {
var t = this, u = k(), v = u && u.terreno && u.terreno.implantacao, w = this.localObra();
var x = [
{ id: "p11i:anguloNorte", rotulo: "Ângulo para norte verdadeiro (anti-horário)", unidade: "°", tipo: "numero", passo: "0.5", valor: v ? v.anguloNorte : 0 },
{ id: "p11i:lat", rotulo: "Latitude da origem (0, 0)", unidade: "°", tipo: "numero", passo: "0.000001", valor: v && v.lat != null ? v.lat : "" },
{ id: "p11i:lon", rotulo: "Longitude da origem (0, 0)", unidade: "°", tipo: "numero", passo: "0.000001", valor: v && v.lon != null ? v.lon : "" },
{ id: "p11i:elevacao", rotulo: "Elevação da origem", unidade: "m", tipo: "numero", passo: "0.01", valor: v && v.elevacao != null ? v.elevacao : "" },
h("p11i:obra", "Local da obra (Içamento)", w ? f(w.lat, 6) + ", " + f(w.lon, 6) + " · norte " + f(w.anguloNorte, 1) + "°" : "sem local marcado"),
{ id: "p11i:usar", rotulo: "Ligar", tipo: "botao", rotuloBotao: "Usar o local da obra", fn: function () { t.usarLocalObra(); try { BimShell.pintarProps(t.esquemaImplantacao()); } catch (y) {} } }
];
return { titulo: "Implantação: norte e coordenadas", icone: "sol", semEditarTipo: true, secoes: [{ nome: "Implantação", params: x }],
onMudar: function (y, z) {
var A = String(y).replace(/^p11i:/, ""), B = z === "" || z == null ? null : g(z, NaN), C = {};
if (["anguloNorte", "lat", "lon", "elevacao"].indexOf(A) < 0) return t.esquemaImplantacao();
if (B !== null && !isFinite(B)) return t.esquemaImplantacao();
C[A] = B;
var D = b().op("implantacao", "implantacao", C); if (D) t._enviar(D);
return t.esquemaImplantacao();
} };
},
_peca: function (t) {
var u = String(t || "").replace(/^edit:/, ""), v = k(), w = b();
if (!v || !v.terreno || !w) return null;
var x = w.pecas(v).filter(function (y) { return String(y.id) === u; })[0];
return x ? { el: x, estado: v, id: u } : null;
},
candidatos: function (t) {
var u = a.Analitico; if (!u || !u.carregado || !u._porCodigo) return [];
var v = Object.keys(u._porCodigo).map(function (w) { return u._porCodigo[w]; });
return b().candidatos(v, t);
},
secoesPaleta: function (t) {
var u = this._peca(t && t.uid); if (!u) return null;
var v = this, w = u.el, x = [];
if (w.tipo === "plataforma") {
var y = a.OrcModeloUI, z = y && y.base ? y.base() : null, A = [];
A.push(h("b2:p11:vol", "Corte / aterro" + (w.corteGrade != null ? " (total)" : ""), f(w.corte, 3) + " m³ / " + f(w.aterro, 3) + " m³ (líquido " + f(w.liquido, 3) + " m³)"));
if (!z && y && y._botaoBase) A.push(y._botaoBase());
var B = ["corte", "aterro"], C = b() && b().MOV_TERRA ? b().MOV_TERRA : {};
if (w.talude && w.talude.ativo === true && w.areaTalude != null) { B.push("areaLimpeza", "areaTalude"); if (w.vegetal) B.push("vegetal"); }
if (w.transporte) B.push(w.transporte.unidade === "m3xkm" ? "transporteMomento" : "transporteVol");
B.forEach(function (F) {
var G = d(w.servicos).filter(function (J) { return J.medida === F; })[0], H = v.candidatos(F);
var I = [{ id: "", rotulo: "— sem composição (pendente) —" }].concat(H.slice(0, 300).map(function (J) { return { id: J.codigo, rotulo: J.codigo + " — " + J.descricao.slice(0, 90) }; }));
if (G && !H.some(function (J) { return J.codigo === G.codigo; })) I.splice(1, 0, { id: G.codigo, rotulo: G.codigo });
A.push({ id: "b2:p11:cod:" + F, rotulo: F === "corte" ? "Composição do corte (escavação)" : (F === "aterro" ? "Composição do aterro" : "Composição: " + (C[F] ? C[F].rotulo : F)), tipo: "lista", valor: G ? G.codigo : "", opcoes: I });
if (G) A.push({ id: "b2:p11:fat:" + F, rotulo: (F === "corte" ? "Corte" : (F === "aterro" ? "Aterro" : (C[F] ? C[F].rotulo : F))) + " — fator" + (F === "corte" || F === "aterro" ? " (empolamento/compactação)" : ""), tipo: "numero", passo: "0.05", valor: G.fator || 1 });
});
A.push(h("b2:p11:regra", "De onde vêm as composições", "SINAPI, grupo de movimento de terra (escavação horizontal/vertical; aterro e reaterro) — a escolha é sua"));
x.push({ nome: "Orçamento (terraplenagem)", params: A });
x.push(v._secTalude(w));
if (w.solo && w.solo.furo) x.push({ nome: "Sondagem embaixo", params: [h("b2:p11:furo", "Furo", w.solo.furo.id + " (a " + f(w.solo.furo.distancia, 1) + " m)" + (w.solo.furo.na != null ? " · NA na cota " + f(w.solo.furo.na) : ""))]
.concat(d(w.solo.camadas).map(function (F, G) { return h("b2:p11:cam" + G, F.nome + " (" + f(F.cotaTopo) + " a " + f(F.cotaBase) + ")", f(F.volume, 3) + " m³ de corte"); })) });
if (d(w.avisos).length) x.push({ nome: "Avisos", params: w.avisos.map(function (F, G) { return h("b2:p11:av" + G, "Aviso", F); }) });
} else if (w.tipo === "divisa" && w.ok === false) {
x.push({ nome: "Avisos", params: d(w.avisos).map(function (F, G) { return h("b2:p11:av" + G, "Aviso", F + " A área não foi calculada: apague e desenhe a divisa de novo."); }) });
} else if (w.tipo === "divisa" && d(w.segmentos).length) {
x.push({ nome: "Terreno", params: [h("b2:p11:areaLote", "Área total", f(w.area) + " m²"), h("b2:p11:perLote", "Perímetro", f(w.perimetro) + " m")] });
x.push({ nome: "Dados da linha de propriedade", params: w.segmentos.map(function (F, G) { return h("b2:p11:seg" + G, "Lado " + F.de + "–" + F.para, F.rumo + " · " + f(F.distancia) + " m"); }) });
} else if (w.tipo === "topossolido") {
var D = b().superficieDe(u.estado, w.id), E = D && D.ok ? b().curvas(D, w.passoCurvas) : [];
x.push({ nome: "Curvas de nível", params: [h("b2:p11:cv", "Curvas", E.length + " (" + E.filter(function (F) { return F.mestra; }).length + " mestras) a cada " + f(w.passoCurvas) + " m")]
.concat(d(w.avisos).map(function (F, G) { return h("b2:p11:av" + G, "Aviso", F); })) });
}
return x.length ? x : [];
},
mudarPaleta: function (t, u, v) {
var w = this._peca(t && t.uid), x = j(); if (!w) return false;
if (/^b2:p11:tal:/.test(String(u))) return this._mudarTalude(w, String(u).replace(/^b2:p11:tal:/, ""), v);
if (!x || !x.elementoOrcar) return false;
var y, z = JSON.parse(JSON.stringify(w.el.servicos || []));
if ((y = /^b2:p11:cod:(corte|aterro|areaLimpeza|areaTalude|vegetal|transporteVol|transporteMomento)$/.exec(u))) {
z = z.filter(function (C) { return C.medida !== y[1]; });
var A = e(v).trim(); if (A) z.push({ codigo: A, medida: y[1], fator: 1, rotulo: y[1] === "corte" ? "Corte (escavação)" : (y[1] === "aterro" ? "Aterro" : ((b() && b().MOV_TERRA && b().MOV_TERRA[y[1]]) ? b().MOV_TERRA[y[1]].rotulo : y[1])) });
} else if ((y = /^b2:p11:fat:(corte|aterro|areaLimpeza|areaTalude|vegetal|transporteVol|transporteMomento)$/.exec(u))) {
var B = g(v, NaN); if (!(B > 0)) return false;
z.forEach(function (C) { if (C.medida === y[1]) C.fator = B; });
} else return false;
return x.elementoOrcar(w.id, z);
},
_plat: function (t) {
var u = k(); if (!u || !u.terreno) return null;
return d(u.terreno.plataformas).filter(function (v) { return String(v.id) === String(t); })[0] || null;
},
_secTalude: function (t) {
var u = this, v = a.InfTerraplenagem, w = v ? v.PADROES : { corteH: 1, aterroH: 1.5, passoLeque: 15, espacamento: 1, passoSecao: 10, fh: 1 };
var x = t.talude || {}, y = x.ativo === true, z = [];
function A(C, D) { return C != null && isFinite(Number(C)) ? Number(C) : D; }
z.push({ id: "b2:p11:tal:ativo", rotulo: "Talude até o terreno", tipo: "sim-nao", valor: y });
if (y) {
z.push({ id: "b2:p11:tal:corteH", rotulo: "Corte (H:V)", tipo: "numero", passo: "0.1", valor: A(x.corteH, w.corteH) });
z.push({ id: "b2:p11:tal:aterroH", rotulo: "Aterro (H:V)", tipo: "numero", passo: "0.1", valor: A(x.aterroH, w.aterroH) });
z.push({ id: "b2:p11:tal:bAlturaH", rotulo: "Banqueta a cada (m)", tipo: "numero", passo: "0.5", valor: A(x.bAlturaH, 0) });
z.push({ id: "b2:p11:tal:bLargura", rotulo: "Largura da banqueta (m)", tipo: "numero", passo: "0.5", valor: A(x.bLargura, 0) });
}
z.push({ id: "b2:p11:tal:espessuraVegetal", rotulo: "Camada vegetal (m)", tipo: "numero", passo: "0.05", valor: A(t.espessuraVegetal, 0) });
z.push({ id: "b2:p11:tal:fh", rotulo: "Fh", tipo: "numero", passo: "0.05", valor: A(t.fh, w.fh) });
z.push({ id: "b2:p11:tal:dmtBotaFora", rotulo: "DMT até o bota-fora (m)", tipo: "numero", passo: "50", valor: A(t.dmtBotaFora, 0) });
z.push({ id: "b2:p11:tal:dmtEmprestimo", rotulo: "DMT até a jazida de empréstimo (m)", tipo: "numero", passo: "50", valor: A(t.dmtEmprestimo, 0) });
if (y && t.corteGrade != null) {
z.push(h("b2:p11:tal:rc", "Corte: plataforma / talude / total", f(t.corteGrade, 3) + " / " + f(t.corteTalude, 3) + " / " + f(t.corte, 3) + " m³"));
z.push(h("b2:p11:tal:ra", "Aterro: plataforma / talude / total", f(t.aterroGrade, 3) + " / " + f(t.aterroTalude, 3) + " / " + f(t.aterro, 3) + " m³"));
z.push(h("b2:p11:tal:at", "Área de talude (proteção)", f(t.areaTalude, 2) + " m²"));
z.push(h("b2:p11:tal:al", "Área de limpeza (dentro do pé)", f(t.areaLimpeza, 2) + " m²"));
z.push(h("b2:p11:tal:hm", "Altura máxima do talude", f(t.alturaTaludeMax, 2) + " m"));
z.push(h("b2:p11:tal:cp", "Crista / pé", f(t.comprimentoCrista, 2) + " m / " + f(t.comprimentoPe, 2) + " m"));
if (t.vegetal) z.push(h("b2:p11:tal:vg", "Camada vegetal (" + f(t.vegetal.espessura, 2) + " m)", f(t.vegetal.volume, 3) + " m³ (item separado)"));
z.push(h("b2:p11:tal:eq", "Cota de equilíbrio (corte = Fh · aterro)", t.equilibrio != null ? f(t.equilibrio, 3) + " m (esta: " + f(t.cota, 3) + " m)" : "sem raiz no intervalo do terreno"));
if (t.transporte) {
var B = t.transporte;
z.push(h("b2:p11:tal:tv", "Transporte (centros de massa): volume / DMT", f(B.volume, 3) + " m³ / " + f(B.dmt_m, 2) + " m"));
z.push(h("b2:p11:tal:tm", "Momento de transporte / faixa", f(B.momento, 1) + " m³·m (" + f(B.momentoKm, 3) + " m³·km) · " + e(B.faixa)));
z.push(h("b2:p11:tal:tb", "Bota-fora / empréstimo", f(B.botaFora, 2) + " m³ / " + f(B.emprestimo, 2) + " m³"));
}
d(t.pendencias).forEach(function (C, D) { z.push(h("b2:p11:tal:pd" + D, "Pendência", C)); });
}
z.push({ id: "b2:p11:tal:btEq", rotulo: "Equilíbrio", tipo: "botao", rotuloBotao: "Ajustar à cota de equilíbrio", fn: function () { u.ajustarEquilibrio(t.id); } });
if (y && t.corteGrade != null) z.push({ id: "b2:p11:tal:btSec", rotulo: "Seções", tipo: "botao", rotuloBotao: "Seções e notas de serviço", fn: function () { u.abrirSecoes(t.id); } });
if (y && t.corteGrade != null) {
z.push({ id: "b2:p11:tal:btBr", rotulo: "Brückner", tipo: "botao", rotuloBotao: "Diagrama e quadro de Brückner", fn: function () { u.abrirBruckner(t.id); } });
z.push({ id: "b2:p11:tal:btMem", rotulo: "Memorial", tipo: "botao", rotuloBotao: "Memorial de cálculo da terraplenagem", fn: function () { u.abrirMemorial(t.id); } });
z.push({ id: "b2:p11:tal:btPr", rotulo: "Pranchas", tipo: "botao", rotuloBotao: "Pranchas (PDF, A1)", fn: function () { u.baixarPranchas(t.id); } });
}
z.push(h("b2:p11:tal:nota", "Nota", "Inclinações iniciais usuais — confirmar com a geotecnia. Fh = volume de corte por m³ de aterro compactado."));
return { nome: "Talude (terraplenagem)", params: z };
},
_mudarTalude: function (t, u, v) {
var w = t.el, x = b(), y = a.InfTerraplenagem, z = {}, A;
if (u === "ativo") {
var B = JSON.parse(JSON.stringify(w.talude || {})); B.ativo = !!v;
if (B.ativo) { if (B.corteH == null) B.corteH = y ? y.PADROES.corteH : 1; if (B.aterroH == null) B.aterroH = y ? y.PADROES.aterroH : 1.5; }
z.talude = B;
} else if (/^(corteH|aterroH|bAlturaH|bLargura|passoLeque|espacamento)$/.test(u)) {
var C = g(v, NaN); if (!isFinite(C)) return false;
var D = JSON.parse(JSON.stringify(w.talude || { ativo: true })); D[u] = C; z.talude = D;
} else if (/^(fh|espessuraVegetal|passoSecao|dmtBotaFora|dmtEmprestimo)$/.test(u)) {
var E = v === "" || v == null ? null : g(v, NaN); if (E !== null && !isFinite(E)) return false;
z[u] = E;
} else return false;
if (!x) return false;
A = x.op("plataforma", t.id, z);
if (!A) { l("Valor fora da faixa do talude.", "aviso"); return false; }
this._enviar(A); return true;
},
ajustarEquilibrio: function (t) {
var u = k(), v = b(), w = a.InfTerraplenagem, x = this._plat(t);
if (!u || !v || !w || !x || !x.ok) { l("A plataforma não tem terreno medido embaixo.", "aviso"); return null; }
var y = v.superficieDe(u, x.topoHost);
var z = w.equilibrio(y, x.contorno.map(function (C) { return [C.x, C.z]; }), x.talude && x.talude.ativo === true ? x.talude : { ativo: false }, { fh: x.fh });
if (!z.ok) { l(z.motivo || "Sem cota de equilíbrio.", "aviso"); return z; }
var A = Math.round((z.h - (Number(x.elevNivel) || 0)) * 1e6) / 1e6;
var B = v.op("plataforma", t, { deslocNivel: A });
if (!B) { l("A cota de equilíbrio (" + f(z.h, 3) + " m) fica fora da faixa do deslocamento.", "aviso"); return z; }
this._enviar(B);
l("Plataforma na cota de equilíbrio: " + f(z.h, 3) + " m.", "ok");
return z;
},
secoesDe: function (t) {
var u = k(), v = b(), w = a.InfTerraplenagem, x = this._plat(t); if (!u || !v || !w || !x) return null;
var y = v.taludeDe(u, t), z = x.topoHost != null ? v.superficieDe(u, x.topoHost) : null; if (!y || !y._m || !z) return null;
return w.secoes(z, y, { passoSecao: x.passoSecao });
},
csvSecoes: function (t) { var u = this.secoesDe(t); return u && u.ok ? a.InfTerraplenagem.csvSecoes(u) : ""; },
abrirSecoes: function (t) {
var u = a.document, v = this.secoesDe(t), w = this;
if (!v || !v.ok) { l("Sem talude calculado para gerar as seções.", "aviso"); return null; }
if (!u) return v;
var x = u.getElementById("p11-secoes"); if (x && x.parentNode) x.parentNode.removeChild(x);
var y = u.createElement("div"); y.id = "p11-secoes"; y.setAttribute("role", "dialog"); y.setAttribute("aria-label", "Seções e notas de serviço");
y.style.cssText = "position:fixed;left:6vw;right:6vw;top:8vh;bottom:8vh;z-index:10000;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 8px 32px rgba(0,0,0,.35);display:flex;flex-direction:column;font:12px/1.35 system-ui,sans-serif";
function z(J, K, L) { var M = u.createElement(J); if (K) M.style.cssText = K; if (L != null) M.textContent = L; return M; }
var A = z("div", "display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid #d1d5db;font-weight:600;font-size:13px", "Seções e notas de serviço — plataforma " + t + " (a cada " + f(v.passoSecao, 1) + " m; eixo no lado mais longo)");
var B = z("button", "margin-left:auto;padding:4px 12px;cursor:pointer", "Fechar"); B.type = "button"; B.onclick = function () { if (y.parentNode) y.parentNode.removeChild(y); };
var C = z("button", "padding:4px 12px;cursor:pointer", "Baixar CSV"); C.type = "button"; C.setAttribute("data-p11-csv", "1");
C.onclick = function () {
try {
var J = new a.Blob(["﻿" + a.InfTerraplenagem.csvSecoes(v)], { type: "text/csv;charset=utf-8" }), K = u.createElement("a");
K.href = a.URL.createObjectURL(J); K.download = "secoes-" + String(t).replace(/[^\w.-]/g, "_") + ".csv"; u.body.appendChild(K); K.click(); u.body.removeChild(K);
} catch (L) { l("Não deu para baixar o CSV: " + (L && L.message), "erro"); }
};
A.appendChild(C); A.appendChild(B); y.appendChild(A);
var D = z("div", "flex:1;overflow:auto;padding:0 14px 8px"), E = z("table", "border-collapse:collapse;width:100%;margin-top:8px");
var F = ["Estaca", "Dist. (m)", "Área corte (m²)", "Área aterro (m²)", "Vol. corte médias (m³)", "Vol. aterro médias (m³)", "Cota terreno eixo", "Cota projeto eixo", "Cota vermelha", "Crista E / D (offset m)", "Pé E / D (offset m)", "Cota do pé E / D"];
var G = z("tr"); F.forEach(function (J) { G.appendChild(z("th", "position:sticky;top:0;background:#f3f4f6;border:1px solid #d1d5db;padding:4px 6px;text-align:right;white-space:nowrap", J)); }); E.appendChild(G);
function H(J, K, L) { return J == null || K == null ? "—" : f(J, L == null ? 2 : L) + " / " + f(K, L == null ? 2 : L); }
v.secoes.forEach(function (J) {
var K = z("tr"), L = [J.estaca, f(J.distancia, 2), f(J.areaCorte, 3), f(J.areaAterro, 3), J.volCorteMedias != null ? f(J.volCorteMedias, 3) : "—", J.volAterroMedias != null ? f(J.volAterroMedias, 3) : "—",
J.cotaTerrenoEixo != null ? f(J.cotaTerrenoEixo, 3) : "—", J.cotaProjetoEixo != null ? f(J.cotaProjetoEixo, 3) : "—", J.cotaVermelha != null ? f(J.cotaVermelha, 3) : "—", H(J.offCristaE, J.offCristaD), H(J.offPeE, J.offPeD), H(J.cotaPeE, J.cotaPeD, 3)];
L.forEach(function (M) { K.appendChild(z("td", "border:1px solid #e5e7eb;padding:3px 6px;text-align:right;white-space:nowrap", M)); }); E.appendChild(K);
});
D.appendChild(E);
var I = z("div", "margin-top:10px;padding:8px 10px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:4px");
I.appendChild(z("div", "font-weight:600", "Volume pelas médias das áreas × volume exato"));
I.appendChild(z("div", null, "Corte: médias " + f(v.corte.medias, 3) + " m³ · exato " + f(v.corte.exato, 3) + " m³ · diferença " + f(v.corte.diferenca, 3) + " m³ (" + f(v.corte.pct, 2) + " %)"));
I.appendChild(z("div", null, "Aterro: médias " + f(v.aterro.medias, 3) + " m³ · exato " + f(v.aterro.exato, 3) + " m³ · diferença " + f(v.aterro.diferenca, 3) + " m³ (" + f(v.aterro.pct, 2) + " %)"));
I.appendChild(z("div", "margin-top:4px;color:#4b5563", v.texto));
D.appendChild(I); y.appendChild(D);
(u.body || u.documentElement).appendChild(y);
return v;
},
_dadosTerra: function (t) {
var u = k(), v = b(), w = a.InfTerraplenagem, x = a.InfTerraBruckner, y = this._plat(t); if (!u || !v || !w || !y) return null;
var z = v.taludeDe(u, t), A = y.topoHost != null ? v.superficieDe(u, y.topoHost) : null; if (!z || !z._m || !A) return null;
var B = w.secoes(A, z, { passoSecao: y.passoSecao }), C = x && B && B.ok ? x.linear(x.estacoesDeSecoes(B), { fh: z.fh }) : null;
return { id: t, nome: y.nome || String(t), est: y, rt: z, S: A, secoes: B, linear: C };
},
_baixarArq: function (t, u, v) {
var w = a.document; if (!w) return false;
try { var x = new a.Blob([u], { type: v || "application/octet-stream" }), y = w.createElement("a"); y.href = a.URL.createObjectURL(x); y.download = t; w.body.appendChild(y); y.click(); w.body.removeChild(y); return true; }
catch (z) { l("Não deu para baixar o arquivo: " + (z && z.message), "erro"); return false; }
},
_terrenosComFonte: function () {
var t = k(), u = []; if (!t || !t.terreno) return u;
t.terreno.topos.forEach(function (v) { if (v && v.geo && v.geo.fonte) { var w = {}; Object.keys(v.geo).forEach(function (x) { w[x] = v.geo[x]; }); w.nome = v.nome || String(v.id); u.push(w); } });
return u;
},
abrirMemorial: function (t) {
var u = this._dadosTerra(t), v = a.InfTerraMemorial;
if (!u || !v) { l("Sem talude calculado (ou o gerador do memorial não carregou).", "aviso"); return null; }
var w = v.gerar({ plataformas: [u], terrenos: this._terrenosComFonte() }, { obra: { nome: "", endereco: "" }, documento: { numero: "", revisao: "R00", data: new Date().toISOString().slice(0, 10) }, responsavel: {} });
if (!w.ok) { l("Memorial: " + (w.motivo || "falhou"), "erro"); return w; }
var x = null; try { x = a.open("", "_blank"); } catch (y) { x = null; }
if (x && x.document) { x.document.open(); x.document.write(w.html + "<script>setTimeout(function(){try{window.print()}catch(e){}},700)<\/script>"); x.document.close(); }
else this._baixarArq("memorial-terraplenagem-" + String(t).replace(/[^\w.-]/g, "_") + ".html", w.html, "text/html");
return w;
},
baixarPranchas: function (t) {
var u = this._dadosTerra(t), v = a.InfTerraPranchas, w = a.SvgPdf;
if (!u || !v || !w || !w.pdf) { l("Sem talude calculado (ou o gerador de pranchas não carregou).", "aviso"); return null; }
var x = v.gerar(u, { codigo: "TERRA-" + String(t).replace(/[^\w]/g, "").toUpperCase().slice(0, 8), revisao: "R00", empresa: "RA Engenharia", terrenos: this._terrenosComFonte() });
if (!x.ok) { l("Pranchas: " + (x.avisos[0] || "falhou"), "erro"); return x; }
this._baixarArq("pranchas-terraplenagem-" + String(t).replace(/[^\w.-]/g, "_") + ".pdf", w.pdf(x.folhas.map(function (y) { return y.svg; }), { titulo: "Pranchas de terraplenagem" }), "application/pdf");
l(x.folhas.length + " pranchas em PDF vetorial (A1)." + (x.avisos.length ? " " + x.avisos.length + " aviso(s)." : ""), "ok");
return x;
},
abrirBruckner: function (t) {
var u = a.document, v = this._dadosTerra(t);
if (!v || !v.linear || !v.linear.ok) { l("Sem talude calculado para o diagrama de Brückner.", "aviso"); return null; }
var w = v.linear; if (!u) return w;
var x = u.getElementById("p11-bruckner"); if (x && x.parentNode) x.parentNode.removeChild(x);
var y = u.createElement("div"); y.id = "p11-bruckner"; y.setAttribute("role", "dialog"); y.setAttribute("aria-label", "Diagrama de Brückner");
y.style.cssText = "position:fixed;left:6vw;right:6vw;top:8vh;bottom:8vh;z-index:10000;background:#fff;color:#1f2937;border:1px solid #9ca3af;border-radius:6px;box-shadow:0 8px 32px rgba(0,0,0,.35);display:flex;flex-direction:column;font:12px/1.35 system-ui,sans-serif";
function z(S, T, U) { var V = u.createElement(S); if (T) V.style.cssText = T; if (U != null) V.textContent = U; return V; }
var A = z("div", "display:flex;align-items:center;gap:12px;padding:10px 14px;border-bottom:1px solid #d1d5db;font-weight:600;font-size:13px", "Diagrama de Brückner — plataforma " + v.nome);
var B = z("button", "margin-left:auto;padding:4px 12px;cursor:pointer", "Fechar"); B.type = "button"; B.onclick = function () { if (y.parentNode) y.parentNode.removeChild(y); };
A.appendChild(B); y.appendChild(A);
var C = z("div", "flex:1;overflow:auto;padding:8px 14px"), D = w.ordenadas, E = 900, F = 320, G = 40, H = D[0].s, I = D[D.length - 1].s, J = Infinity, K = -Infinity;
D.forEach(function (S) { J = Math.min(J, S.y); K = Math.max(K, S.y); }); J = Math.min(J, w.linha); K = Math.max(K, w.linha); w.trechos.forEach(function (S) { J = Math.min(J, S.nivel); K = Math.max(K, S.nivel); });
var L = Math.max(K - J, 1e-6);
function M(S) { return G + (S - H) / Math.max(I - H, 1e-6) * (E - 2 * G); } function N(S) { return G / 2 + (F - G) * (1 - (S - J) / L); }
var O = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + E + " " + F + '" style="width:100%;max-height:60vh;border:1px solid #e5e7eb">';
w.trechos.forEach(function (S) {
var T = [[M(S.s0), N(S.nivel)]]; D.forEach(function (U) { if (U.s > S.s0 + 1e-9 && U.s < S.s1 - 1e-9) T.push([M(U.s), N(U.y)]); }); T.push([M(S.s1), N(S.nivel)]);
O += '<polygon points="' + T.map(function (U) { return U[0].toFixed(1) + "," + U[1].toFixed(1); }).join(" ") + '" fill="' + (S.sentido === "avante" ? "#ead9c6" : "#cfe5cb") + '"/>';
O += '<line x1="' + M(S.s0).toFixed(1) + '" y1="' + N(S.nivel).toFixed(1) + '" x2="' + M(S.s1).toFixed(1) + '" y2="' + N(S.nivel).toFixed(1) + '" stroke="#c00000" stroke-dasharray="6 3"/>';
});
O += '<line x1="' + M(H).toFixed(1) + '" y1="' + N(w.linha).toFixed(1) + '" x2="' + M(I).toFixed(1) + '" y2="' + N(w.linha).toFixed(1) + '" stroke="#c00000" stroke-dasharray="6 3"/>';
O += '<polyline fill="none" stroke="#111" stroke-width="1.5" points="' + D.map(function (S) { return M(S.s).toFixed(1) + "," + N(S.y).toFixed(1); }).join(" ") + '"/>';
O += '<text x="' + G + '" y="12" font-size="11" fill="#374151">ordenada acumulada (m³ de corte equivalente) × estação (m); tracejado vermelho = linha de compensação</text></svg>';
var P = z("div"); P.innerHTML = O; C.appendChild(P);
var Q = z("table", "border-collapse:collapse;width:100%;margin-top:10px"), R = z("tr");
["Trecho", "De (m)", "Até (m)", "Sentido", "Volume (m³)", "Momento (m³·m)", "DMT (m)"].forEach(function (S) { R.appendChild(z("th", "background:#f3f4f6;border:1px solid #d1d5db;padding:4px 6px;text-align:right", S)); }); Q.appendChild(R);
w.trechos.forEach(function (S, T) { var U = z("tr"); ["T" + (T + 1), f(S.s0, 2), f(S.s1, 2), S.sentido, f(S.volume, 2), f(S.momento, 1), f(S.dmt, 2)].forEach(function (V) { U.appendChild(z("td", "border:1px solid #e5e7eb;padding:3px 6px;text-align:right", V)); }); Q.appendChild(U); });
C.appendChild(Q); C.appendChild(z("div", "margin-top:8px;color:#4b5563", w.texto)); y.appendChild(C);
(u.body || u.documentElement).appendChild(y);
return w;
},
anotarPlanta: function (t, u) {
var v = k(), w = b();
if (!v || !v.terreno || !w) return (a.InfCercaUI ? a.InfCercaUI.anotarPlanta() : []).concat(a.InfBueiroUI ? a.InfBueiroUI.anotarPlanta() : []).concat(a.InfIlumUI ? a.InfIlumUI.anotarPlanta() : []).concat(a.InfSinalUI ? a.InfSinalUI.anotarPlanta() : []).concat(a.InfContUI ? a.InfContUI.anotarPlanta() : []).concat(a.InfPonteUI ? a.InfPonteUI.anotarPlanta() : []);
var x = d(u); if (t && t.nivel && x.length && x.some(function (O) { return Number(O.y) < Number(t.nivel.y) - 1e-6; })) return [];
var y = [], z = v.terreno;
function A(O) { var P = []; for (var Q = 0; Q < O.length; Q++) { var R = O[Q], S = O[(Q + 1) % O.length]; P.push(R.x, R.z, S.x, S.z); } return P; }
z.topos.forEach(function (O) {
var P = w.superficieDe(v, O.id); if (!P || !P.ok) return;
var Q = w.curvas(P, O.passoCurvas), R = [], S = [];
Q.forEach(function (V) { var W = V.pts, X = W.length, Y = V.fechada ? X : X - 1, Z = V.mestra ? R : S; for (var _ = 0; _ < Y; _++) { var $ = W[_], aa = W[(_ + 1) % X]; Z.push($[0], $[1], aa[0], aa[1]); } });
var T = w.rotulos(v, O.id).map(function (V) { return [V.x, V.z, V.texto]; });
var U = P.borda.map(function (V) { return { x: P.P[V][0], z: P.P[V][1] }; });
y.push({ id: "p11-curvas-mestras-" + O.id, seg: R, tx: T });
y.push({ id: "p11-curvas-" + O.id, seg: S.concat(A(U)), tx: [] });
});
z.subregioes.forEach(function (O) { if (O.ok) y.push({ id: "p11-sub-" + O.id, seg: A(O.contorno), tx: [[O.contorno[0].x, O.contorno[0].z, e(O.material)]] }); });
z.plataformas.forEach(function (O) {
if (!d(O.contorno).length) return;
y.push({ id: "p11-plat-" + O.id, seg: A(O.contorno), tx: [[O.cx, O.cz, "PLAT. " + f(O.cota) + " · corte " + f(O.corte, 1) + " m³ · aterro " + f(O.aterro, 1) + " m³"]] });
var P = O.talude && O.talude.ativo === true ? w.taludeDe(v, O.id) : null;
if (P && P._m) {
var Q = [], R, S = P.pe || [], T = P._m.rays, U = P._m.feitos;
for (R = 0; R < S.length; R++) {
var V = S[R], W = S[(R + 1) % S.length], X = W[0] - V[0], Y = W[1] - V[1], Z = Math.sqrt(X * X + Y * Y); if (!(Z > 1e-6)) continue;
for (var _ = 0; _ < Z; _ += 1.0) { var $ = Math.min(Z, _ + 0.6); Q.push(V[0] + X * _ / Z, V[1] + Y * _ / Z, V[0] + X * $ / Z, V[1] + Y * $ / Z); }
}
var aa = 0;
for (R = 0; R < T.length; R++) {
var ba = U[R].pts[U[R].pts.length - 1], ca = T[R]; if (!(U[R].tf > 0.05)) continue;
var da = (aa++ % 2 === 0) ? 1 : 0.4;
Q.push(ca.x, ca.z, ca.x + (ba[0] - ca.x) * da, ca.z + (ba[1] - ca.z) * da);
}
if (Q.length) y.push({ id: "p11-talude-" + O.id, seg: Q, tx: [] });
}
});
z.divisas.forEach(function (O) {
if (!O.ok) return;
var P = 0, Q = 0; O.contorno.forEach(function (T) { P += T.x / O.contorno.length; Q += T.z / O.contorno.length; });
function R(T, U) { var V = U.x - T.x, W = U.z - T.z, X = Math.sqrt(V * V + W * W) || 1, Y = -W / X, Z = V / X; if ((P - T.x) * Y + (Q - T.z) * Z > 0) { Y = -Y; Z = -Z; } return { ux: V / X, uy: W / X, nx: Y, ny: Z }; }
var S = d(O.segmentos).map(function (T, U) { var V = O.contorno[U], W = O.contorno[(U + 1) % O.contorno.length]; return [(V.x + W.x) / 2, (V.z + W.z) / 2, T.rumo + " " + f(T.distancia) + " m", R(V, W)]; });
S.push([O.contorno[0].x, O.contorno[0].z, "LOTE " + f(O.area) + " m²", { canto: true, nx: P >= O.contorno[0].x ? 1 : -1, ny: Q >= O.contorno[0].z ? 1 : -1 }]);
y.push({ id: "p11-divisa-" + O.id, seg: A(O.contorno), tx: S });
});
var B = []; z.topos.forEach(function (O) { d(O.pontos).forEach(function (P) { B.push([P.x, P.z]); }); }); z.divisas.forEach(function (O) { d(O.contorno).forEach(function (P) { B.push([P.x, P.z]); }); });
if (B.length) {
var C = Math.max.apply(null, B.map(function (O) { return O[0]; })), D = Math.min.apply(null, B.map(function (O) { return O[1]; }));
var E = (z.implantacao ? Number(z.implantacao.anguloNorte) || 0 : 0) * Math.PI / 180, F = [C + 3, D + 2], G = 2.5;
var H = -Math.sin(E), I = -Math.cos(E), J = [F[0] + H * G, F[1] + I * G], K = [F[0] - H * G * 0.4, F[1] - I * G * 0.4];
var L = -I, M = H, N = 0.6;
y.push({ id: "p11-norte", norte: { dx: H, dz: I }, seg: [K[0], K[1], J[0], J[1], J[0], J[1], F[0] + L * N, F[1] + M * N, J[0], J[1], F[0] - L * N, F[1] - M * N], tx: [[J[0] + H * 0.8, J[1] + I * 0.8, "N"]] });
}
if (a.InfCercaUI) y = y.concat(a.InfCercaUI.anotarPlanta());
if (a.InfBueiroUI) y = y.concat(a.InfBueiroUI.anotarPlanta());
if (a.InfIlumUI) y = y.concat(a.InfIlumUI.anotarPlanta());
if (a.InfSinalUI) y = y.concat(a.InfSinalUI.anotarPlanta());
if (a.InfPonteUI) y = y.concat(a.InfPonteUI.anotarPlanta());
if (a.InfContUI) y = y.concat(a.InfContUI.anotarPlanta());
if (a.InfEixoUI) y = y.concat(a.InfEixoUI.anotarPlanta());
if (a.InfViaUI) y = y.concat(a.InfViaUI.anotarPlanta());
return y;
},
montar3d: function (t) {
if (!this.ativo() || !t || !t.THREE || !t.scene || !b()) return null;
var u = this, v = t.THREE, w = t.edit;
this._api = t;
var x = new v.Group(); x.name = "p11-curvas"; t.scene.add(x);
var y = new v.Group(); y.name = "p11-previa"; t.scene.add(y);
var z = new v.Group(); z.name = "p11-divisa-linha"; t.scene.add(z);
try { if (t.S && t.S._tickExtra) t.S._tickExtra.push(function () {
var L = false; try { var M = a.BIM, N = M && (M.estiloVisualModo ? M.estiloVisualModo() : (M.estiloVisualEstado && M.estiloVisualEstado())); L = !!(N && (N.modo === "realista" || N.realista)); } catch (R) {}
var O = !!(a.BimApresentacaoUI && a.BimApresentacaoUI.ativa);
var P = !(L || O); if (z.visible !== P) z.visible = P;
var Q = !!(t.S._pessoa && t.S._pessoa.ligado()); z.children.forEach(function (R) { if (!R.isSprite || Q === !!R.userData._naVisita) return; if (Q && !R.visible) return; R.userData._naVisita = Q; R.visible = !Q; });
}); } catch (L) { }
u._eixoArmado = function () { return !!(w && w.on && w.sub === "p11-eixo"); };
try { if (t.S && t.S._tickExtra) t.S._tickExtra.push(function () {
var L = a.InfEixoUI; if (!L || !L.verLinhas) return; var M = L.verLinhas(u._eixoArmado());
for (var N = 0; N < x.children.length; N++) { var O = x.children[N]; if (O.userData && O.userData.infEixoLinhas && O.visible !== M) O.visible = M; }
}); } catch (L) { }
var A = {};
function B(L, M) {
var N = L + (M != null ? ":" + M : "");
if (A[N]) return A[N];
var O = {
terreno: function () { return new v.MeshStandardMaterial({ color: M, metalness: 0, roughness: 0.97, side: v.DoubleSide, flatShading: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }); },
sub: function () { return new v.MeshStandardMaterial({ color: M, metalness: 0, roughness: 0.95, side: v.DoubleSide }); },
plat: function () { return new v.MeshStandardMaterial({ color: 0xc9b38a, metalness: 0, roughness: 0.9, side: v.DoubleSide }); },
solo: function () { return new v.MeshStandardMaterial({ color: 0x9b7b56, metalness: 0, roughness: 0.98, side: v.DoubleSide }); },
corte: function () { return new v.MeshStandardMaterial({ color: 0xb4572f, metalness: 0, roughness: 0.9, side: v.DoubleSide }); },
aterro: function () { return new v.MeshStandardMaterial({ color: 0x5f8f3e, metalness: 0, roughness: 0.9, side: v.DoubleSide }); },
divisa: function () { return new v.MeshBasicMaterial({ color: 0xc0392b, side: v.DoubleSide }); },
comp: function () { return new v.MeshStandardMaterial({ color: M, metalness: 0.05, roughness: 0.85 }); },
curva: function () { return new v.LineBasicMaterial({ color: 0x5a4a32, transparent: true, opacity: 0.55 }); },
mestra: function () { return new v.LineBasicMaterial({ color: 0x3b2f1e, transparent: true, opacity: 0.9 }); },
crista: function () { return new v.LineBasicMaterial({ color: 0x111827 }); },
pe: function () { return new v.LineBasicMaterial({ color: 0x7c2d12 }); },
previa: function () { return new v.LineBasicMaterial({ color: 0xd97706, depthTest: false }); },
ponto: function () { return new v.MeshBasicMaterial({ color: 0xd97706, depthTest: false }); }
};
A[N] = O[L](); return A[N];
}
function C(L, M) {
var N = [], O = [], P = 0, Q = 0.015, R = 0.30, S = 0.15;
for (var T = 0; T < L.length; T++) {
var U = L[T], V = L[(T + 1) % L.length], W = V[0] - U[0], X = V[1] - U[1], Y = Math.sqrt(W * W + X * X); if (!(Y > 0.01)) continue;
var Z = W / Y, _ = X / Y, $ = -_ * Q, aa = Z * Q;
for (var ba = 0; ba < Y; ba += R + S) {
var ca = Math.min(Y, ba + R), da = [U[0] + Z * ba, U[1] + _ * ba], ea = [U[0] + Z * ca, U[1] + _ * ca], fa = M(da) + 0.02, ga = M(ea) + 0.02;
N.push(da[0] + $, fa, da[1] + aa, ea[0] + $, ga, ea[1] + aa, ea[0] - $, ga, ea[1] - aa, da[0] - $, fa, da[1] - aa);
O.push(P, P + 1, P + 2, P, P + 2, P + 3); P += 4;
}
}
return P ? H(N, O) : null;
}
function D(L, M) {
var N = []; L.forEach(function (P) { N.push(P[0], M(P) + 0.03, P[1]); });
var O = new v.BufferGeometry(); O.setAttribute("position", new v.Float32BufferAttribute(N, 3));
return G(new v.LineLoop(O, new v.LineBasicMaterial({ color: 0xc0392b })));
}
function E(L, M, N, O) {
if (typeof document === "undefined") return null;
var P = document.createElement("canvas"), Q = 40, R = 16, S = P.getContext && P.getContext("2d"); if (!S) return null;
S.font = "bold " + Q + "px Arial"; P.width = Math.ceil(S.measureText(L).width) + R * 2; P.height = Q + R * 2;
S = P.getContext("2d"); S.font = "bold " + Q + "px Arial";
S.fillStyle = "#ffffff"; S.fillRect(0, 0, P.width, P.height);
S.strokeStyle = "#c0392b"; S.lineWidth = 6; S.strokeRect(3, 3, P.width - 6, P.height - 6);
S.fillStyle = "#111827"; S.textBaseline = "middle"; S.fillText(L, R, P.height / 2 + 2);
var T = new v.CanvasTexture(P); T.minFilter = v.LinearFilter; if (v.SRGBColorSpace) T.colorSpace = v.SRGBColorSpace;
var U = new v.Sprite(new v.SpriteMaterial({ map: T, depthTest: false, transparent: true }));
U.position.set(M, N, O); U.renderOrder = 999; U.userData.rotulo = L; G(U);
var V = new v.Vector2(), W = new v.Vector3();
U.onBeforeRender = function (X, Y, Z) {
X.getSize(V); U.getWorldPosition(W);
var _ = Z.isOrthographicCamera ? (Z.top - Z.bottom) / (Z.zoom || 1) : 2 * Z.position.distanceTo(W) * Math.tan(Z.fov * Math.PI / 360);
var $ = _ * 30 / (V.y || 1);
U.scale.set($ * P.width / P.height, $, 1); U.updateMatrixWorld();
};
return U;
}
function F(L) { L.children.slice().forEach(function (M) { L.remove(M); if (M.geometry) M.geometry.dispose(); if (M.isSprite && M.material) { if (M.material.map) M.material.map.dispose(); M.material.dispose(); } }); }
function G(L) { L.raycast = function () {}; return L; }
function H(L, M) { var N = new v.BufferGeometry(); N.setAttribute("position", new v.Float32BufferAttribute(L, 3)); N.setIndex(M); N.computeVertexNormals(); N.computeBoundingBox(); return N; }
function I(L, M, N, O) {
var P = [], Q = [], R = 0;
for (var S = 0; S < L.length; S++) {
var T = L[S], U = L[(S + 1) % L.length], V = Math.sqrt((U[0] - T[0]) * (U[0] - T[0]) + (U[1] - T[1]) * (U[1] - T[1])), W = Math.max(1, Math.min(60, Math.ceil(V / O)));
for (var X = 0; X < W; X++) {
var Y = X / W, Z = (X + 1) / W, _ = [T[0] + Y * (U[0] - T[0]), T[1] + Y * (U[1] - T[1])], $ = [T[0] + Z * (U[0] - T[0]), T[1] + Z * (U[1] - T[1])];
var aa = M(_), ba = M($), ca = N(_), da = N($); if (aa == null || ba == null || ca == null || da == null) continue;
P.push(_[0], aa, _[1], $[0], ba, $[1], $[0], da, $[1], _[0], ca, _[1]);
Q.push(R, R + 1, R + 2, R, R + 2, R + 3); R += 4;
}
}
return R ? H(P, Q) : null;
}
function J(L, M) {
var N = []; try { N = v.ShapeUtils.triangulateShape(L.map(function (Q) { return new v.Vector2(Q[0], Q[1]); }), []); } catch (Q) { N = []; }
var O = [], P = []; L.forEach(function (Q) { O.push(Q[0], M, Q[1]); }); N.forEach(function (Q) { P.push(Q[0], Q[1], Q[2]); });
return P.length ? H(O, P) : null;
}
var K = {
contar: function (L) { var M = L && L.terreno, N = (a.InfCercaUI ? a.InfCercaUI.contar(L) : 0) + (a.InfBueiroUI ? a.InfBueiroUI.contar(L) : 0) + (a.InfIlumUI ? a.InfIlumUI.contar(L) : 0) + (a.InfSinalUI ? a.InfSinalUI.contar(L) : 0) + (a.InfContUI ? a.InfContUI.contar(L) : 0) + (a.InfPonteUI ? a.InfPonteUI.contar(L) : 0); return N + (M ? M.topos.length + M.subregioes.length + M.plataformas.length + M.divisas.length + M.componentes.length : 0); },
desenhar: function (L, M, N) {
if (a.InfBueiroUI) a.InfBueiroUI.registrarQto(L, M);
if (a.InfIlumUI) a.InfIlumUI.registrarQto(L, M);
if (a.InfSinalUI) a.InfSinalUI.registrarQto(L, M);
if (a.InfPonteUI) a.InfPonteUI.registrarQto(L, M);
if (a.InfContUI) a.InfContUI.registrarQto(L, M);
if (a.InfCercaUI) a.InfCercaUI.registrarQto(L, M);
var O = L && L.terreno, P = b(); if (!O || !P) return;
function Q(V, W, X, Y) {
M.tipos[W] = (M.tipos[W] || 0) + 1; M.qto[V] = Y;
M.elementos.push({ id: V, uid: "edit:" + V, mid: "edit", arquivo: M.nome, tipo: W, nome: X, etapa: null, codOrc: null, qto: Y, disciplina: "arquitetura" });
M.nEl++;
}
var R = {}, S = a.InfTerraplenagem;
O.plataformas.forEach(function (V) {
if (!V.ok || !S || !V.talude || V.talude.ativo !== true || V.topoHost == null) return;
var W = P.taludeDe(L, V.id), X = P.superficieDe(L, V.topoHost);
if (!W || !W._m || !W.simples || !X || !X.ok) return;
if (!W._sf) { var Y = S.superficieFinal(X, W); if (Y) Object.defineProperty(W, "_sf", { value: Y, enumerable: false, configurable: true }); }
if (W._sf) R[V.id] = W;
});
var T = O.plataformas.filter(function (V) { return V.ok && !R[V.id]; }).map(function (V) { return V.contorno.map(function (W) { return [W.x, W.z]; }); });
function U(V, W) { for (var X = 0; X < T.length; X++) { var Y = T[X], Z = false; for (var _ = 0, $ = Y.length - 1; _ < Y.length; $ = _++) { if (((Y[_][1] > W) !== (Y[$][1] > W)) && (V < (Y[$][0] - Y[_][0]) * (W - Y[_][1]) / (Y[$][1] - Y[_][1]) + Y[_][0])) Z = !Z; } if (Z) return true; } return false; }
O.topos.forEach(function (V) {
var W = P.superficieDe(L, V.id); if (!W || !W.ok) return;
var X = [], Y = [];
W.P.forEach(function (la) { X.push(la[0], la[2], la[1]); });
var Z = {};
O.plataformas.forEach(function (la) { var ma = R[la.id]; if (ma && String(la.topoHost) === String(V.id)) ma._sf.removidos.forEach(function (na) { Z[na] = 1; }); });
var _ = a.InfViaUI ? a.InfViaUI.recorte(L, V.id) : null;
if (_) Object.keys(_.removidos).forEach(function (la) { Z[la] = 1; });
W.T.forEach(function (la, ma) { if (Z[ma]) return; var na = W.P[la[0]], oa = W.P[la[1]], pa = W.P[la[2]]; if (U((na[0] + oa[0] + pa[0]) / 3, (na[1] + oa[1] + pa[1]) / 3)) return; Y.push(la[0], la[2], la[1]); });
O.plataformas.forEach(function (la) {
var ma = R[la.id]; if (!ma || String(la.topoHost) !== String(V.id)) return;
ma._sf.terreno.forEach(function (na) { var oa = X.length / 3; for (var pa = 0; pa < 9; pa++) X.push(na[pa]); Y.push(oa, oa + 1, oa + 2); });
});
if (_) _.pecas.forEach(function (la) { var ma = X.length / 3; for (var na = 0; na < 9; na++) X.push(la[na]); Y.push(ma, ma + 1, ma + 2); });
var $ = H(X, Y), aa = B("terreno", r(V.material));
if (_ && a.InfViaUI && a.InfViaUI.materialTerreno && (!e(V.material) || /^(grama|terra)/i.test(e(V.material)))) {
try {
var ba = [], ca = [], da = $.getAttribute("position");
for (var ea = 0; ea < da.count; ea++) { var fa = da.getX(ea), ga = da.getZ(ea), ha = a.InfViaUI.manchaTerreno(fa, ga); ba.push(fa, ga); ca.push(ha, ha, ha); }
$.setAttribute("uv", new v.Float32BufferAttribute(ba, 2)); $.setAttribute("color", new v.Float32BufferAttribute(ca, 3));
aa = a.InfViaUI.materialTerreno(v, /^terra/i.test(e(V.material)) ? "terra" : "grama");
} catch (la) { aa = B("terreno", r(V.material)); }
}
if (!_ && a.InfMapaUI && a.InfMapaUI.texturaDe) { var ia = a.InfMapaUI.texturaDe(V, v, $); if (ia) aa = ia; }
var ja = aa; if (a.InfMapaUI && a.InfMapaUI.ajustarMaterial) aa = a.InfMapaUI.ajustarMaterial(aa, v, V);
var ka = new v.Mesh($, aa); if ($.getAttribute("uv") || aa !== ja) { ka.userData.foraDoMesclado = 1; ka.userData.semArestas = 1; }
N(ka, V.id, "IFCGEOGRAPHICELEMENT", aa);
Q(V.id, "IFCGEOGRAPHICELEMENT", (V.nome || "Sólido topográfico") + " (" + V.id + ")", { area: V.areaSuperficie, areaProjecao: V.areaProjetada, volume: V.volume, contagem: 1 });
});
O.subregioes.forEach(function (V) {
if (!V.ok) return;
var W = P.superficieDe(L, V.topoHost); if (!W || !W.ok) return;
var X = V.contorno.map(function (aa) { return [aa.x, aa.z]; }), Y = [], Z = [], _ = 0;
W.T.forEach(function (aa, ba) {
var ca = [W.P[aa[0]], W.P[aa[1]], W.P[aa[2]]].map(function (ga) { return [ga[0], ga[1]]; });
var da = P.cortarConvexo(X, ca); if (da.length < 3 || !(P.momentos(da).a > 1e-9)) return;
var ea = P.plano(W, ba), fa = [];
try { fa = v.ShapeUtils.triangulateShape(da.map(function (ga) { return new v.Vector2(ga[0], ga[1]); }), []); } catch (ga) { fa = []; }
da.forEach(function (ga) { Y.push(ga[0], ea.a + ea.b * ga[0] + ea.c * ga[1] + 0.03, ga[1]); });
fa.forEach(function (ga) { Z.push(_ + ga[0], _ + ga[1], _ + ga[2]); }); _ += da.length;
});
if (!Z.length) return;
var $ = B("sub", r(V.material));
N(new v.Mesh(H(Y, Z), $), V.id, "IFCGEOGRAPHICELEMENT", $);
Q(V.id, "IFCGEOGRAPHICELEMENT", "Sub-região " + e(V.material) + " (" + V.id + ")", { area: V.areaSuperficie, areaProjecao: V.areaProjetada, contagem: 1 });
});
O.plataformas.forEach(function (V) {
if (!d(V.contorno).length) return;
var W = V.contorno.map(function (ea) { return [ea.x, ea.z]; }), X = V.topoHost != null ? P.superficieDe(L, V.topoHost) : null;
var Y = J(W, V.cota); if (!Y) return;
var Z = B("plat"); N(new v.Mesh(Y, Z), V.id, "IFCGEOGRAPHICELEMENT", Z);
var _ = R[V.id];
if (_) {
[["aterro", "sub", r("grama")], ["corte", "solo", undefined]].forEach(function (ea) {
var fa = [], ga = [];
_._sf.talude.forEach(function (ia) { if (ia.tipo !== ea[0]) return; var ja = fa.length / 3; for (var ka = 0; ka < 9; ka++) fa.push(ia.tri[ka]); ga.push(ja, ja + 1, ja + 2); });
if (!ga.length) return;
var ha = B(ea[1], ea[2]); N(new v.Mesh(H(fa, ga), ha), V.id, "IFCGEOGRAPHICELEMENT", ha);
});
} else if (X && X.ok) {
var $ = function (ea) { return P.cota(X, ea[0], ea[1]); };
var aa = I(W, function (ea) { var fa = $(ea); return fa == null ? null : V.cota; }, function (ea) { var fa = $(ea); return fa == null ? null : Math.max(V.cota, fa); }, 0.5);
var ba = I(W, function (ea) { var fa = $(ea); return fa == null ? null : Math.min(V.cota, fa); }, function (ea) { var fa = $(ea); return fa == null ? null : V.cota; }, 0.5);
if (aa) { var ca = B("corte"); N(new v.Mesh(aa, ca), V.id, "IFCGEOGRAPHICELEMENT", ca); }
if (ba) { var da = B("aterro"); N(new v.Mesh(ba, da), V.id, "IFCGEOGRAPHICELEMENT", da); }
}
Q(V.id, "IFCGEOGRAPHICELEMENT", "Plataforma " + f(V.cota) + " (" + V.id + ")", { area: V.areaProjetada, areaProjecao: V.areaProjetada, comprimento: V.perimetro, volume: V.corte, corte: V.corte, aterro: V.aterro, contagem: 1 });
});
O.divisas.forEach(function (V) {
if (!V.ok) return;
Q(V.id, "IFCBUILDINGELEMENTPROXY", "Linha de divisa " + f(V.area) + " m² (" + V.id + ")", { area: V.area, comprimento: V.perimetro, contagem: 1 });
});
O.componentes.forEach(function (V) {
var W = P.TIPOS_COMP[V.tipoComp] || P.TIPOS_COMP.arvore, X = Number(V.alturaEf) || W.altura, Y = [];
if (V.tipoComp === "arvore" || V.tipoComp === "arbusto") {
var Z = new v.Mesh(new v.CylinderGeometry(W.raio * 0.08, W.raio * 0.1, X * 0.45, 8), B("comp", 0x6b4f2e)); Z.position.set(V.x, V.y + X * 0.225, V.z); Y.push(Z);
var _ = new v.Mesh(new v.SphereGeometry(W.raio, 12, 8), B("comp", 0x4f8a3a)); _.position.set(V.x, V.y + X - W.raio, V.z); Y.push(_);
} else {
var $ = new v.Mesh(new v.BoxGeometry(W.raio * 2, X, V.tipoComp === "carro" ? W.raio * 0.85 : W.raio * (V.tipoComp === "banco" ? 0.5 : 2)), B("comp", V.tipoComp === "carro" ? 0x3d5a80 : 0x7b8794));
$.position.set(V.x, V.y + X / 2, V.z); $.rotation.y = Number(V.rotY) || 0; Y.push($);
}
Y.forEach(function (aa) { N(aa, V.id, "IFCBUILDINGELEMENTPROXY", aa.material); });
Q(V.id, "IFCBUILDINGELEMENTPROXY", e(V.rotulo) + " (" + V.id + ")", { contagem: 1 });
});
},
aposRebuild: function (L) {
F(z);
var M = L && L.terreno, N = b(), O = null;
if (w && w.on && w.sub === "p11-divisa" && u._arqui && u._arqui._repintar) { try { u._arqui._repintar(); } catch (R) {} }
if (M && N) d(M.divisas).filter(function (R) { return R.ok; }).forEach(function (R) {
for (var S = 0; S < M.topos.length && !O; S++) { var T = N.superficieDe(L, M.topos[S].id); if (T && T.ok) O = T; }
var U = R.id, V = R.contorno.map(function ($) { return [$.x, $.z]; }), W = function ($) { var aa = O ? N.cota(O, $[0], $[1]) : null; return aa == null ? 0 : aa; };
var X = C(V, W); if (X) { var Y = new v.Mesh(X, new v.MeshBasicMaterial({ color: 0xc0392b, side: v.DoubleSide })); Y.raycast = function () {}; Y.userData.linhaDivisa = U; z.add(Y); }
z.add(D(V, W));
var Z = N.pontoDentro(V), _ = E(i(R), Z[0], W(Z) + 0.5, Z[1]); if (_) z.add(_);
});
F(x);
if (a.InfBueiroUI) a.InfBueiroUI.desenhar3d(x, v, L, B);
if (a.InfIlumUI) a.InfIlumUI.desenhar3d(x, v, L, B);
if (a.InfSinalUI) a.InfSinalUI.desenhar3d(x, v, L, B);
if (a.InfPonteUI) a.InfPonteUI.desenhar3d(x, v, L, B);
if (a.InfContUI) a.InfContUI.desenhar3d(x, v, L, B);
if (a.InfCercaUI) a.InfCercaUI.desenhar3d(x, v, L, B);
if (a.InfEixoUI) a.InfEixoUI.desenhar3d(x, v, L, B);
if (a.InfViaUI) a.InfViaUI.desenhar3d(x, v, L, B);
var P = L && L.terreno, Q = b(); if (!P || !Q) return;
P.plataformas.forEach(function (R) {
var S = R.ok && R.talude && R.talude.ativo === true ? Q.taludeDe(L, R.id) : null; if (!S || !S._m) return;
var T = [], U = [], V = S._m.P, W = S._m.feitos, X;
for (X = 0; X < V.length; X++) { var Y = V[X], Z = V[(X + 1) % V.length]; T.push(Y[0], S._m.h + 0.03, Y[1], Z[0], S._m.h + 0.03, Z[1]); }
for (X = 0; X < W.length; X++) { var _ = W[X].pts[W[X].pts.length - 1], $ = W[(X + 1) % W.length].pts[W[(X + 1) % W.length].pts.length - 1]; if (Math.abs(_[0] - $[0]) + Math.abs(_[1] - $[1]) < 1e-9) continue; U.push(_[0], _[2] + 0.03, _[1], $[0], $[2] + 0.03, $[1]); }
[[T, "crista"], [U, "pe"]].forEach(function (aa) {
if (!aa[0].length) return;
var ba = new v.BufferGeometry(); ba.setAttribute("position", new v.Float32BufferAttribute(aa[0], 3));
x.add(G(new v.LineSegments(ba, B(aa[1]))));
});
});
P.topos.forEach(function (R) {
var S = Q.superficieDe(L, R.id); if (!S || !S.ok) return;
var T = [], U = [];
Q.curvas(S, R.passoCurvas).forEach(function (V) {
var W = V.pts, X = W.length, Y = V.fechada ? X : X - 1, Z = V.mestra ? T : U;
for (var _ = 0; _ < Y; _++) { var $ = W[_], aa = W[(_ + 1) % X]; Z.push($[0], V.y + 0.02, $[1], aa[0], V.y + 0.02, aa[1]); }
});
[[T, "mestra"], [U, "curva"]].forEach(function (V) {
if (!V[0].length) return;
var W = new v.BufferGeometry(); W.setAttribute("position", new v.Float32BufferAttribute(V[0], 3));
x.add(G(new v.LineSegments(W, B(V[1]))));
});
});
},
dica: function (L) {
if (!m[L]) return "";
var M = {
"p11-topo": "Topossólido: clique os pontos (cota " + f(p.cota) + " m — muda em Propriedades); Enter cria (3 pontos ou mais). Esc cancela.",
"p11-plataforma": "Plataforma: clique os cantos; feche no 1º ponto ou Enter. Cota = nível + " + f(p.desloc) + " m.",
"p11-subregiao": "Sub-região (" + p.material + "): clique os cantos sobre o terreno; feche no 1º ponto ou Enter.",
"p11-divisa": "Linha de divisa: clique os vértices do lote; feche no 1º ponto ou Enter.",
"p11-cerca": "Cerca: clique os pontos (mourão a cada " + f(a.InfCercaUI ? a.InfCercaUI.cfg().espacamento : 3) + " m, esticador nos vértices e nas pontas); Enter cria a cerca aberta, o 1º ponto fecha o anel. Esc cancela.",
"p11-rotular": "Rotular curvas: clique as duas pontas da linha; cada curva que ela cruzar ganha a cota.",
"p11-eixo": "Eixo: clique os PIs (raio " + f(a.InfEixoUI ? a.InfEixoUI.cfg.r : 0) + " m, Ls " + f(a.InfEixoUI ? a.InfEixoUI.cfg.ls : 0) + " m em Propriedades); Enter cria (2 PIs ou mais). Esc cancela.",
"p11-comp": "Componente de terreno (" + b().TIPOS_COMP[p.comp].rotulo + "): clique onde pousar."
};
return M[L] || "";
},
aoSub: function (L) { if (!u._col || u._col.sub !== L) u._limparCol(); },
clique: function (L, M, N, O) {
if (!m[L]) return false;
var P = N && N.point ? N.point : O;
if (!P) return true;
return u._clique(L, M, P);
},
fechar: function () { return u._fechar(); }
};
this._grpP = y; this._mat = B; this._T3 = v;
if (a.addEventListener && !this._teclas) {
this._teclas = true;
a.addEventListener("keydown", function (L) {
var M = u._api, N = M && M.edit; if (!N || !N.on || !m[N.sub]) return;
var O = L.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(O.tagName || "") || O.isContentEditable) return;
if (L.key === "Enter" && u._col && u._col.pts.length) { if (u._fechar()) { L.preventDefault(); L.stopPropagation(); } }
else if (L.key === "Escape" && u._col && u._col.pts.length) { u._limparCol(); }
}, true);
}
return K;
},
_col: null,
_limparCol: function () {
this._col = null;
if (this._grpP) this._grpP.children.slice().forEach(function (t) { this._grpP.remove(t); if (t.geometry) t.geometry.dispose(); }, this);
},
_desenharCol: function () {
var t = this._grpP, u = this._T3, v = this._col; if (!t || !u) return;
t.children.slice().forEach(function (A) { t.remove(A); if (A.geometry) A.geometry.dispose(); });
if (!v || !v.pts.length) return;
var w = this;
v.pts.forEach(function (A) { var B = new u.Mesh(new u.SphereGeometry(0.12, 8, 6), w._mat("ponto")); B.position.set(A.x, A.y, A.z); B.raycast = function () {}; B.renderOrder = 998; t.add(B); });
if (v.pts.length > 1) {
var x = []; v.pts.forEach(function (A) { x.push(A.x, A.y + 0.01, A.z); });
if (n[v.sub] && v.pts.length > 2) x.push(v.pts[0].x, v.pts[0].y + 0.01, v.pts[0].z);
var y = new u.BufferGeometry(); y.setAttribute("position", new u.Float32BufferAttribute(x, 3));
var z = new u.Line(y, this._mat("previa")); z.raycast = function () {}; z.renderOrder = 999; t.add(z);
}
},
_hint: function (t) { var u = this._api; if (u && u.hint) u.hint(t); },
_yTerreno: function (t, u) {
var v = k(), w = b(); if (!v || !v.terreno) return null;
for (var x = 0; x < v.terreno.topos.length; x++) { var y = w.superficieDe(v, v.terreno.topos[x].id); var z = y && y.ok ? w.cota(y, t, u) : null; if (z != null) return { y: z, topo: v.terreno.topos[x].id }; }
return null;
},
_clique: function (t, u, v) {
var w = this._api, x = b();
if (t === "p11-comp") {
var y = x.op("compTerreno", this._novoId(), { tipoComp: p.comp, x: v.x, z: v.z, altura: p.alturaComp != null ? p.alturaComp : undefined });
if (y) { this._enviar(y); this._hint(x.TIPOS_COMP[p.comp].rotulo + " colocado. Clique para outro, ou Esc."); if (w && w.fechou) w.fechou(); }
return true;
}
if (!this._col || this._col.sub !== t) this._col = { sub: t, pts: [] };
var z = this._col, A = this._yTerreno(v.x, v.z), B = t === "p11-topo" ? p.cota : (A ? A.y : (w && w.edit ? Number(w.edit.base) || 0 : 0));
if ((n[t] || t === "p11-cerca") && z.pts.length >= 3 && u && isFinite(u.clientX) && w && w.S && w.S._telaDe) {
var C = w.S._telaDe(z.pts[0].x, z.pts[0].y, z.pts[0].z);
if (C && Math.abs(C.x - u.clientX) <= 12 && Math.abs(C.y - u.clientY) <= 12) { if (t === "p11-cerca") z.fechada = true; this._fechar(); return true; }
}
z.pts.push({ x: Math.round(v.x * 1e4) / 1e4, z: Math.round(v.z * 1e4) / 1e4, y: B });
if (t === "p11-rotular" && z.pts.length === 2) { this._fechar(); return true; }
if (t === "p11-eixo") { this._desenharCol(); this._hint(z.pts.length + " PI(s). Clique o próximo ou Enter para criar o eixo."); return true; }
this._desenharCol();
if (t === "p11-topo") this._hint(z.pts.length + " ponto(s). Clique o próximo (cota " + f(p.cota) + " m) ou Enter para criar o terreno.");
else if (t === "p11-rotular") this._hint("Agora a outra ponta da linha.");
else this._hint(z.pts.length + " ponto(s). Feche no 1º ponto ou Enter.");
return true;
},
_fechar: function () {
var t = this._col, u = b(), v = this._api; if (!t || !u) return false;
var w = t.pts, x = null, y = "";
var z = this._arqui && this._arqui.nivelAtivo ? this._arqui.nivelAtivo() : null;
if (t.sub === "p11-topo") {
if (w.length < 3) { this._hint("O terreno precisa de 3 pontos ou mais."); return false; }
var A = u.superficie(w); if (!A.ok) { this._hint(A.motivo); return false; }
x = u.op("topossolido", this._novoId(), { pontos: w, origem: "pontos", espessura: p.espessura, passoCurvas: p.passo });
y = "Topossólido: " + w.length + " pontos, " + f(A.areaProjetada) + " m² projetados.";
} else if (t.sub === "p11-eixo") {
if (w.length < 2) { this._hint("O eixo precisa de 2 PIs ou mais."); return false; }
var B = this._yTerreno(w[0].x, w[0].z), C = a.InfEixoUI, D = C ? C.cfg : { r: 0, ls: 0 };
x = C ? C.opDeCliques(w, D.r, D.ls, C.novoId(), "Eixo " + (C.lista().length + 1), B ? B.topo : undefined) : null;
if (x && a.InfEixo) { var E = a.InfEixo.calcular(x); y = E.ok ? "Eixo criado: " + f(E.comprimento, 1) + " m, " + E.curvas.length + " curva(s). Painel Eixo e curvas para ajustar." : "Eixo com problema: " + (E.motivo || d(E.avisos).join(" ")); }
} else if (t.sub === "p11-cerca") {
if (w.length < 2 || !a.InfCercaUI) { this._hint("A cerca precisa de 2 pontos ou mais."); return false; }
x = a.InfCercaUI.opDeCliques(w, t.fechada === true && w.length >= 3);
if (x) { y = "Cerca criada: " + (x.fechada ? "anel fechado" : "aberta") + ", " + w.length + " ponto(s). Edite na janela Cercas."; if (a.InfCercaUI) a.InfCercaUI._id = x.id; }
} else if (t.sub === "p11-rotular") {
if (w.length < 2) return false;
var F = this._yTerreno(w[0].x, w[0].z);
x = u.op("rotuloCurvas", this._novoId(), { a: w[0], b: w[1], topoId: F ? F.topo : undefined });
y = "Curvas rotuladas ao longo da linha.";
} else if (n[t.sub]) {
if (w.length < 3) { this._hint("Clique 3 cantos ou mais."); return false; }
var G = u.validarContorno(w); if (!G.ok) { this._hint(G.motivo); return false; }
if (t.sub === "p11-plataforma") {
x = u.op("plataforma", this._novoId(), { contorno: w, deslocNivel: p.desloc, nivelId: z && z.id != null ? String(z.id) : undefined, base: z ? Number(z.elevacao) || 0 : 0,
talude: { ativo: true, corteH: 1.0, aterroH: 1.5 } });
y = "Plataforma criada: " + f(G.area) + " m² na cota " + f((z ? Number(z.elevacao) || 0 : 0) + p.desloc) + " m.";
} else if (t.sub === "p11-subregiao") { x = u.op("subregiao", this._novoId(), { contorno: w, material: p.material }); y = "Sub-região de " + p.material + ": " + f(G.area) + " m² projetados."; }
else {
var H = u.defeitoContorno(G.pts);
if (H) { this._hint(H === "cruza" ? "O contorno do lote se cruza: a área sairia errada. Esc e desenhe de novo, sem passar por cima de outro lado." : "Um lado do lote vai e volta na mesma linha: o perímetro sairia errado. Esc e desenhe de novo."); return false; }
x = u.op("divisa", this._novoId(), { contorno: w }); y = i(G) + ". O valor fica escrito no meio do lote."; }
}
if (!x) { this._hint("Não deu para criar: confira os pontos."); return false; }
this._limparCol();
this._enviar(x);
var I = k();
if (x.op === "plataforma" && I && I.terreno) {
var J = I.terreno.plataformas.filter(function (K) { return K.id === x.id; })[0];
if (J) y += J.ok ? " Corte " + f(J.corte, 2) + " m³, aterro " + f(J.aterro, 2) + " m³." : " " + d(J.avisos).join(" ");
}
this._hint(y + " Clique para outro, ou Esc.");
if (v && v.fechou) v.fechou();
if (x.op === "infEixo" && a.InfEixoUI) { a.InfEixoUI._id = x.id; a.InfEixoUI.abrirPainel("eixo", x.id); }
return true;
}
};
a.BimTerrenoUI = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
