/*RA:82db584284ddab88f9e2f6b19dd10616:7f264b051d7851c852238ae61469e820*/
(function (a) {
"use strict";
var b = "orcapro:marcenaria:catalogo:v1", c = "orcapro:marcenaria:perfilcsv:v1";
function d() { return a.Marcenaria; }
function e() { return a.MarcenariaSaida; }
function f() { return a.BIM || null; }
function g(t) { return Array.isArray(t) ? t : []; }
function h(t) { return t == null ? "" : String(t); }
function i(t, u) { var v = parseFloat(h(t).replace(",", ".")); return isFinite(v) ? v : u; }
function j(t) { return h(t).replace(/[&<>"]/g, function (u) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[u]; }); }
function k(t, u) { return (Math.round(i(t, 0) * Math.pow(10, u || 0)) / Math.pow(10, u || 0)).toString().replace(".", ","); }
function l(t, u) { try { if (a.UI && UI.toast) UI.toast(t, u || "ok"); } catch (v) {} }
function m(t) { try { if (a.BimShell && BimShell.status) BimShell.status(t); } catch (u) {} }
function n(t, u, v) { return a.UI && UI.modal ? UI.modal(t, u, v) : null; }
function o() { try { UI.fecharModal(); } catch (t) {} }
function p(t) { return document.querySelector(t); }
function q(t) { try { var u = a.localStorage.getItem(t); return u ? JSON.parse(u) : null; } catch (v) { return null; } }
function r(t, u) { try { a.localStorage.setItem(t, JSON.stringify(u)); return true; } catch (v) { return false; } }
(function () { var t = q(b); if (t && d()) { var u = d().definirCatalogo(t); if (!u.ok) try { console.warn("catálogo de marcenaria do aparelho recusado: " + u.erros.join("; ")); } catch (v) {} } })();
var s = {
_ultimoArquivo: null,
ativo: function () { return !!(d() && d().disciplinaLigada()); },
registrar: function (t, u, v) {
var w = v && v.ativo != null ? !!v.ativo : this.ativo(), x = a.BimRibbon, y = this;
if (!w || !x || !t || !d()) return false;
var z = "marcenaria", A = "Carpintaria & Marcenaria";
x.acrescentar(z, A, "Módulos", [
{ id: "marc-inserir", rotulo: "Inserir\nmódulo", icone: "familia", grande: true, dica: "Armário aéreo, balcão, gaveteiro, roupeiro, prateleira, painel ripado ou nicho: escolha as medidas, a chapa, portas, gavetas e prateleiras e clique no modelo. O módulo já nasce com as peças, a fita e a furação." },
{ id: "marc-editar", rotulo: "Editar\nmódulo", icone: "editar", grande: true, dica: "Muda as medidas, as chapas e o interior de um módulo já colocado (desfaz com Ctrl+Z)." },
{ id: "marc-explodir", rotulo: "Explodir\nem peças", icone: "lista", grande: true, dica: "Lista cada peça dos módulos do modelo: comprimento (sentido do veio) × largura × espessura, fita por lado (C1, C2, L1, L2), furos e usinagens, e as ferragens." }
]);
x.acrescentar(z, A, "Chapas e fitas", [
{ id: "marc-catalogo", rotulo: "Chapas e\nfitas", icone: "camadas", grande: true, dica: "O catálogo deste aparelho: chapas (MDF, MDP, compensado, tamanho e veio), fitas de borda, espessura da serra, refilo e a furação (dobradiça, minifix, cavilha). Tudo é valor de partida: ajuste ao que você compra." }
]);
x.acrescentar(z, A, "Corte", [
{ id: "marc-plano", rotulo: "Plano de\ncorte", icone: "corte", grande: true, dica: "Otimiza o corte das peças nas chapas (guilhotina, serra e refilo, peça com veio não gira): chapas por material, aproveitamento de cada uma e metros de fita. Baixa o PDF com o desenho de cada chapa." },
{ id: "marc-planilha", rotulo: "Planilha\n.xlsx", icone: "planilha", grande: true, dica: "A lista de corte para a empresa de corte: peça, comprimento (veio), largura, espessura, quantidade, material, veio, fita C1/C2/L1/L2, observação e módulo — mais ferragens, fitas e plano." },
{ id: "marc-cortecloud", rotulo: "Cortecloud", icone: "exportar", dica: "Planilha sem cabeçalho na ordem de importação: quantidade, comprimento, largura, função, fita e material." },
{ id: "marc-csv", rotulo: "CSV", icone: "tabela", dica: "CSV com a ordem das colunas e o separador que você escolher (fica gravado). Para o Corte Certo e outros." },
{ id: "marc-dxf", rotulo: "DXF CNC", icone: "regua", dica: "DXF em milímetros, 1:1: contorno e furos/usinagens em camadas com a ferramenta e a profundidade no nome (FURO_35_PROF_12…). Uma peça por arquivo (.zip) ou todas lado a lado." },
{ id: "marc-etiquetas", rotulo: "Etiquetas", icone: "nota", dica: "PDF A4 com uma etiqueta por peça: código, módulo, medidas, material, fita por lado e o QR do código." },
{ id: "marc-ferragens", rotulo: "Ferragens", icone: "checklist", dica: "Dobradiças, corrediças, puxadores, minifix, cavilhas e parafusos dos módulos do modelo, com quantidade." }
]);
x.acrescentar(z, A, "Carpintaria", [
{ id: "marc-pergolado", rotulo: "Pergolado", icone: "estrutura", grande: true, dica: "Pergolado de madeira serrada (pilares, vigas, caibros) — vira lista de corte. Seções de partida: confira pela NBR 7190." },
{ id: "marc-deck", rotulo: "Deck", icone: "grade", grande: true, dica: "Deck: barrotes e tábuas com junta; tábua maior que a barra emenda sobre o barrote." },
{ id: "marc-tesoura", rotulo: "Tesoura", icone: "telhado", grande: true, dica: "Tesoura simples (linha, pernas, pendural, escoras) com o ângulo de corte de cada ponta." },
{ id: "marc-serradas", rotulo: "Lista de\ncorte", icone: "lista", grande: true, dica: "As peças serradas do modelo (carpintaria e as peças de madeira da biblioteca): seção, comprimento, cortes, espécie, volume — e quantas barras comprar." }
]);
var B = ["marc-inserir", "marc-editar", "marc-explodir", "marc-catalogo", "marc-plano", "marc-planilha", "marc-cortecloud", "marc-csv", "marc-dxf", "marc-etiquetas", "marc-ferragens", "marc-pergolado", "marc-deck", "marc-tesoura", "marc-serradas"];
if (a.BimDisciplinas && typeof a.BimDisciplinas.declarar === "function") { try { a.BimDisciplinas.declarar(B, "marcenaria"); } catch (C) {} }
B.forEach(function (C) { if (x._EXCLUSIVOS && x._EXCLUSIVOS.indexOf(C) < 0) x._EXCLUSIVOS.push(C); });
setTimeout(function () {
try { var C = a.BimShell; if (C && C._raiz && typeof C._sincAbas === "function") C._sincAbas(); } catch (D) {}
}, 0);
t["marc-inserir"] = function () { return y.inserir(); };
t["marc-editar"] = function () { return y.editar(); };
t["marc-explodir"] = function () { return y.explodir(); };
t["marc-catalogo"] = function () { return y.catalogo(); };
t["marc-plano"] = function () { return y.plano(); };
t["marc-planilha"] = function () { return y.baixarPlanilha(); };
t["marc-cortecloud"] = function () { return y.baixarCortecloud(); };
t["marc-csv"] = function () { return y.csv(); };
t["marc-dxf"] = function () { return y.dxf(); };
t["marc-etiquetas"] = function () { return y.etiquetas(); };
t["marc-ferragens"] = function () { return y.ferragens(); };
t["marc-pergolado"] = function () { return y.carpintaria("pergolado"); };
t["marc-deck"] = function () { return y.carpintaria("deck"); };
t["marc-tesoura"] = function () { return y.carpintaria("tesoura"); };
t["marc-serradas"] = function () { return y.serradas(); };
return true;
},
estado: function () { var t = f(), u = t && t.editarEstado ? t.editarEstado() : null; return u ? u.estado : null; },
avaliar: function (t, u, v) {
var w = f(); if (w && w.familiaAvaliar) { var x = w.familiaAvaliar(t, u, v); if (x) return x; }
var y = a.FamiliasMarcenaria && FamiliasMarcenaria.obter(t, true); if (y && a.Familia) return Familia.avaliar(y, u, v);
var z = a.FamiliasRA && FamiliasRA.obter(t, true); return z && a.Familia ? Familia.avaliar(z, u, v) : null;
},
modulosNoModelo: function () { var t = this.estado(); return g(t && t.familias).filter(function (u) { return FamiliasMarcenaria.ehMarcenaria(u.famId); }); },
projeto: function () { var t = this.estado(), u = this; return d().doModelo(g(t && t.familias), function (v, w, x) { return u.avaliar(v, w, x); }); },
_semNada: function (t) {
if (t.pecas.length || t.serradas.length) return false;
l("Nenhum módulo de marcenaria no modelo ainda. Use Inserir módulo (ou Pergolado, Deck, Tesoura).", "aviso"); return true;
},
_sincronizar: function () { try { if (a.FamiliaUI && FamiliaUI._sincronizarVisor) FamiliaUI._sincronizarVisor(); else if (f() && f().familiasDefinir) f().familiasDefinir(FamiliasMarcenaria.lista()); } catch (t) {} },
_selecionado: function () {
var t = [], u = f();
try { var v = u && u.precisao ? u.precisao() : null; if (v) t = v.selecao().map(String); } catch (A) {}
try { var w = a.Gestao && Gestao._bimSelecao && Gestao._bimSelecao.uid; if (!t.length && w && /^edit:/.test(w)) t = [String(w).slice(5)]; } catch (A) {}
var x = this.modulosNoModelo();
for (var y = 0; y < t.length; y++) for (var z = 0; z < x.length; z++) if (x[z].id === t[y]) return x[z];
return null;
},
_form: function (t, u, v) {
var w = d(), x = w.catalogo(), y = FamiliasMarcenaria.obter("ra-marc-" + t.tipo.replace("_", "-"), true);
function z(F, G, H) { return '<select data-mc="' + F + '">' + G.map(function (I) { return '<option value="' + j(I[0]) + '"' + (String(I[0]) === String(H) ? " selected" : "") + ">" + j(I[1]) + "</option>"; }).join("") + "</select>"; }
function A(F, G, H) { return '<div class="field" style="margin-bottom:8px"' + (H ? ' data-so="' + H + '"' : "") + "><label>" + F + "</label>" + G + "</div>"; }
function B(F, G, H) { return '<input data-mc="' + F + '" type="number" step="' + (H || 1) + '" value="' + j(G) + '">'; }
var C = x.chapas.map(function (F) { return [F.id, F.nome + (F.veio ? " (veio)" : "")]; });
var D = t.tipo !== "prateleira" && t.tipo !== "painel_ripado";
var E = '<div data-modal-largo style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 14px;font-size:12.5px">';
E += A("Módulo", v ? "<b>" + j(w.TIPOS_MODULO[t.tipo]) + "</b>" : z("tipo", Object.keys(w.TIPOS_MODULO).map(function (F) { return [F, w.TIPOS_MODULO[F]]; }), t.tipo));
E += A("Ponto de partida", v ? "<span class=\"muted\">o módulo colocado</span>" : z("tipoFam", g(y && y.tipos).map(function (F) { return [F.id, F.nome]; }), u));
E += A("Ambiente", '<input data-mc="ambiente" value="' + j(t.ambiente) + '" placeholder="Cozinha, quarto…">');
E += A("Largura (mm)", B("L", t.L)) + A(t.tipo === "prateleira" ? "Espessura (vale a da chapa)" : "Altura (mm)", B("H", t.H)) + (t.tipo === "painel_ripado" ? "" : A("Profundidade da caixa (mm)", B("P", t.P)));
E += A("Altura da base do piso (mm)", B("cota", t.cota)) + A("Chapa da caixa", z("chapa", C, t.chapa));
if (D) {
E += A("Chapa das portas e frentes", z("chapaFrente", C, t.chapaFrente));
E += A("Fundo", z("fundo", [["encaixado", "Encaixado no canal"], ["sobreposto", "Sobreposto (pregado atrás)"], ["sem", "Sem fundo"]], t.fundo));
E += A("Chapa do fundo", z("chapaFundo", C, t.chapaFundo));
E += A("Montagem", z("montagem", [["lateral_passante", "Lateral passante"], ["tampo_passante", "Tampo passante"]], t.montagem));
E += A("Em cima", z("tampo", [["inteiro", "Tampo inteiro"], ["travessas", "2 travessas (bancada por cima)"]], t.tampo));
E += A("Rodapé", z("rodape", [["sem", "Sem"], ["soculo", "Sóculo"], ["pes", "Pés reguláveis"]], t.rodape));
E += A("Portas", B("portas", t.portas)) + A("Tipo de porta", z("tipoPorta", [["giro", "De giro (dobradiça de caneco)"], ["correr", "De correr"]], t.tipoPorta));
E += A("Uma porta: dobradiças", z("abertura", [["esquerda", "À esquerda"], ["direita", "À direita"]], t.abertura));
E += A("Gavetas", B("gavetas", t.gavetas)) + A("Prateleiras por vão", B("prateleiras", t.prateleiras));
E += A("Prateleira", z("prateleiraMovel", [["sim", "Regulável (pino)"], ["nao", "Fixa"]], t.prateleiraMovel === false || t.prateleiraMovel === "nao" ? "nao" : "sim"));
E += A("Divisórias", B("divisorias", t.divisorias)) + A("Cabideiro", z("cabideiro", [["nao", "Não"], ["sim", "Sim"]], t.cabideiro === true || t.cabideiro === "sim" ? "sim" : "nao"));
E += A("Puxador", z("puxador", [["barra", "Barra"], ["botao", "Botão"], ["perfil", "Perfil de alumínio"], ["sem", "Sem (toque)"]], t.puxador)) + A("Puxador: entre furos (mm)", B("entreFuros", t.entreFuros));
E += A("Ligação da caixa", z("ligacao", [["minifix", "Minifix + cavilha"], ["cavilha", "Só cavilha (colada)"], ["parafuso", "Parafuso"]], t.ligacao));
E += A("Folga entre portas (mm)", B("folga", t.folga, 0.5));
}
if (t.tipo === "painel_ripado") E += A("Chapa das ripas", z("chapaRipa", C, t.chapaRipa)) + A("Largura da ripa (mm)", B("ripaLargura", t.ripaLargura)) + A("Vão entre ripas (mm)", B("ripaEspaco", t.ripaEspaco));
E += '</div><div data-mc="resumo" style="margin-top:6px;font-size:12.5px;line-height:1.5"></div>' +
'<p class="muted" style="font-size:11.5px;margin:6px 0 0">Medidas em mm. Folgas, furação e fita padrão vêm do catálogo (Chapas e fitas) — valores de partida, editáveis.</p>';
return E;
},
_lerForm: function (t) {
var u = JSON.parse(JSON.stringify(t));
Array.prototype.slice.call(document.querySelectorAll("[data-mc]")).forEach(function (v) {
var w = v.getAttribute("data-mc"); if (w === "resumo" || w === "tipo" || w === "tipoFam") return;
if (v.type === "number") u[w] = i(v.value, u[w]); else u[w] = v.value;
});
u.prateleiraMovel = u.prateleiraMovel !== "nao"; u.cabideiro = u.cabideiro === "sim";
return u;
},
_resumo: function (t) {
var u = d().explodir(t), v = p('[data-mc="resumo"]'); if (!v) return u;
if (!u.ok) { v.innerHTML = '<span style="color:var(--perigo,#b91c1c)">Não dá: ' + j(u.erros.join("; ")) + "</span>"; return u; }
var w = u.ferragens.filter(function (x) { return /dobradica|corredica|minifix|puxador/.test(x.id); }).map(function (x) { return x.quantidade + " " + x.nome.split(" (")[0].toLowerCase(); });
v.innerHTML = "<b>" + u.pecas.length + " peças</b>" + (w.length ? " · " + j(w.join(" · ")) : "") + (u.avisos.length ? '<br><span class="muted">Atenção: ' + j(u.avisos.join("; ")) + "</span>" : "");
return u;
},
_modDoTipo: function (t, u) {
var v = FamiliasMarcenaria.obter("ra-marc-" + t.replace("_", "-"), true), w = u || (v && v.tipos[0] && v.tipos[0].id);
var x = v && a.Familia ? Familia.avaliar(v, w, {}) : null;
return { m: x && x.valores ? d().moduloDeValores(x.valores) : d().modulo(t), tipoFam: w };
},
inserir: function (t, u) {
var v = this, w = this._modDoTipo(t || "aereo", u), x = w.m;
n("Inserir módulo de marcenaria", this._form(x, w.tipoFam, false), [
{ texto: "Cancelar", classe: "ghost", onClick: o },
{ texto: "Colocar no modelo", classe: "primary", onClick: function () { var z = v._lerForm(x), A = d().explodir(z); if (!A.ok) { l("Não dá: " + A.erros[0], "erro"); return; } o(); v.colocar(z, w.tipoFam); } }
]);
var y = p("#modal-bg"); if (!y) return true;
y.addEventListener("change", function (z) {
var A = z.target.getAttribute && z.target.getAttribute("data-mc");
if (A === "tipo") { v.inserir(z.target.value); return; }
if (A === "tipoFam") { v.inserir(x.tipo, z.target.value); return; }
v._resumo(v._lerForm(x));
});
y.addEventListener("input", function () { v._resumo(v._lerForm(x)); });
this._resumo(x);
return true;
},
colocar: function (t, u) {
var v = f(), w = "ra-marc-" + t.tipo.replace("_", "-");
if (!v || !v.editarArmar) { l("Abra o modelo (BIM) para colocar o módulo.", "aviso"); return false; }
this._sincronizar();
var x = d().instDeModulo(t);
v.editarArmar("familia", { famId: w, tipoId: u, inst: x });
this._armado = { famId: w, tipoId: u, inst: x };
m(d().TIPOS_MODULO[t.tipo] + ": clique no modelo para colocar (encostado na parede, a frente para fora). Esc cancela.");
return true;
},
editar: function (t) {
var u = this, v = this.modulosNoModelo().filter(function (B) { return /^ra-marc-/.test(B.famId); });
if (!v.length) { l("Nenhum módulo de marcenaria no modelo.", "aviso"); return false; }
var w = null; v.forEach(function (B) { if (B.id === t) w = B; });
w = w || this._selecionado() || v[v.length - 1];
var x = this.avaliar(w.famId, w.tipoId, w.inst), y = d().moduloDeValores(x && x.valores);
var z = '<div class="field" style="margin-bottom:8px"><label>Módulo do modelo</label><select data-mced="id">' + v.map(function (B, C) {
var D = u.avaliar(B.famId, B.tipoId, B.inst), E = D && D.valores ? d().moduloDeValores(D.valores) : null;
return '<option value="' + j(B.id) + '"' + (B.id === w.id ? " selected" : "") + ">M" + (C < 9 ? "0" : "") + (C + 1) + " · " + j(E ? d().TIPOS_MODULO[E.tipo] + " " + E.L + " × " + E.H + (E.ambiente ? " · " + E.ambiente : "") : B.famId) + "</option>";
}).join("") + "</select></div>";
n("Editar módulo", z + this._form(y, w.tipoId, true), [
{ texto: "Cancelar", classe: "ghost", onClick: o },
{ texto: "Aplicar", classe: "primary", onClick: function () {
var B = u._lerForm(y), C = d().explodir(B); if (!C.ok) { l("Não dá: " + C.erros[0], "erro"); return; }
o(); var D = f();
if (D && D.instanciaAlterar && D.instanciaAlterar(w.id, { inst: d().instDeModulo(B) })) m("Módulo atualizado: " + C.pecas.length + " peças (Ctrl+Z desfaz).");
} }
]);
var A = p("#modal-bg"); if (!A) return true;
A.addEventListener("change", function (B) { if (B.target.getAttribute("data-mced") === "id") { u.editar(B.target.value); return; } u._resumo(u._lerForm(y)); });
A.addEventListener("input", function () { u._resumo(u._lerForm(y)); });
this._resumo(y);
return true;
},
explodir: function () {
var t = this.projeto(); if (this._semNada(t)) return false;
var u = d().catalogo(), v = "";
if (t.erros.length) v += '<p style="color:var(--perigo,#b91c1c);font-size:12.5px">' + j(t.erros.join(" · ")) + "</p>";
if (t.avisos.length) v += '<p class="muted" style="font-size:12px">' + j(t.avisos.join(" · ")) + "</p>";
t.modulos.forEach(function (w) {
if (!w.pecas.length) return;
v += '<h4 style="margin:12px 0 4px">' + j(w.marca + " · " + w.nome + (w.ambiente ? " · " + w.ambiente : "")) + " — " + w.pecas.length + " peças</h4>";
v += '<table class="tbl" style="font-size:11.5px"><thead><tr><th>Código</th><th>Peça</th><th>C (veio) × L × E</th><th>Material</th><th>Fita</th><th>Furos</th><th>Obs.</th></tr></thead><tbody>' +
w.pecas.map(function (x) {
var y = ["C1", "C2", "L1", "L2"].filter(function (A) { return x.fita[A]; }).join(" ") || "—";
var z = x.furos.length + x.furosTopo.length + (x.usinagens.length ? " + canal" : "");
return "<tr><td>" + j(x.codigo) + "</td><td>" + j(x.nome) + "</td><td>" + k(x.comprimento, 1) + " × " + k(x.largura, 1) + " × " + k(x.espessura, 1) + "</td><td>" + j(x.material) + (x.veio ? " (veio)" : "") + "</td><td>" + y + "</td><td>" + z + "</td><td>" + j(x.obs) + "</td></tr>";
}).join("") + "</tbody></table>";
});
void u;
n("Peças dos módulos (" + t.pecas.length + ")", v, [
{ texto: "Ferragens", onClick: function () { s.ferragens(); } },
{ texto: "Plano de corte", classe: "primary", onClick: function () { s.plano(); } },
{ texto: "Fechar", classe: "ghost", onClick: o }
]);
try { UI.modalConsulta(); } catch (w) {}
return t;
},
catalogo: function () {
var t = this, u = JSON.parse(JSON.stringify(d().catalogo()));
function v(C, D) {
return "<tr data-ch=\"" + D + "\"><td><input data-k=\"nome\" value=\"" + j(C.nome) + "\" style=\"width:190px\"></td><td><input data-k=\"tipo\" value=\"" + j(C.tipo) + "\" style=\"width:80px\"></td>" +
["espessura", "comprimento", "largura"].map(function (E) { return "<td><input data-k=\"" + E + "\" type=\"number\" step=\"0.5\" value=\"" + j(C[E]) + "\" style=\"width:70px\"></td>"; }).join("") +
"<td><select data-k=\"veio\"><option value=\"0\"" + (C.veio ? "" : " selected") + ">Não</option><option value=\"1\"" + (C.veio ? " selected" : "") + ">Sim</option></select></td>" +
"<td><select data-k=\"fita\"><option value=\"\">—</option>" + u.fitas.map(function (E) { return '<option value="' + j(E.id) + '"' + (E.id === C.fita ? " selected" : "") + ">" + j(E.nome) + "</option>"; }).join("") + "</select></td>" +
"<td><input data-k=\"cor\" type=\"color\" value=\"" + j(C.cor || "#cccccc") + "\"></td></tr>";
}
function w(C, D) {
return "<tr data-fi=\"" + D + "\"><td><input data-k=\"nome\" value=\"" + j(C.nome) + "\" style=\"width:220px\"></td>" +
["largura", "espessura"].map(function (E) { return "<td><input data-k=\"" + E + "\" type=\"number\" step=\"0.05\" value=\"" + j(C[E]) + "\" style=\"width:70px\"></td>"; }).join("") + "</tr>";
}
var x = u.furacao, y = u.corte;
function z(C, D, E) { return '<label style="display:inline-block;margin:0 12px 6px 0;font-size:12px">' + E + ' <input data-cfg="' + C + '" type="number" step="0.5" value="' + j(D) + '" style="width:70px"></label>'; }
var A = '<p class="muted" style="font-size:12px;margin-top:0">Valores de partida, editáveis: confira no fornecedor da chapa e no gabarito da ferragem. Fica gravado neste aparelho.</p>' +
'<h4 style="margin:6px 0">Chapas</h4><table class="tbl" style="font-size:12px"><thead><tr><th>Nome</th><th>Tipo</th><th>Esp. (mm)</th><th>Comprimento (mm)</th><th>Largura (mm)</th><th>Veio</th><th>Fita padrão</th><th>Cor</th></tr></thead><tbody>' + u.chapas.map(v).join("") + "</tbody></table>" +
'<button class="btn sm" data-cat="nova-chapa" style="margin:6px 0">+ Chapa</button>' +
'<h4 style="margin:10px 0 6px">Fitas de borda</h4><table class="tbl" style="font-size:12px"><thead><tr><th>Nome</th><th>Largura (mm)</th><th>Espessura (mm)</th></tr></thead><tbody>' + u.fitas.map(w).join("") + "</tbody></table>" +
'<button class="btn sm" data-cat="nova-fita" style="margin:6px 0">+ Fita</button>' +
'<h4 style="margin:10px 0 6px">Corte</h4>' + z("corte.kerf", y.kerf, "Serra (kerf, mm)") + z("corte.refilo", y.refilo, "Refilo por borda (mm)") + z("corte.sobraFita", y.sobraFita, "Sobra de fita por aresta (mm)") + z("corte.barra", y.barra, "Barra de madeira (mm)") +
'<h4 style="margin:10px 0 6px">Furação</h4>' + z("furacao.dobradica.prof", x.dobradica.prof, "Caneco: fundo") + z("furacao.dobradica.borda", x.dobradica.borda, "Caneco: centro à borda") + z("furacao.dobradica.ponta", x.dobradica.ponta, "Caneco: das pontas") +
z("furacao.minifix.dist", x.minifix.dist, "Minifix: da borda") + z("furacao.minifix.profCorpo", x.minifix.profCorpo, "Minifix: fundo") + z("furacao.cavilha.profFace", x.cavilha.profFace, "Cavilha: fundo na face") + z("furacao.cavilha.profTopo", x.cavilha.profTopo, "Cavilha: fundo no topo") +
z("furacao.ligacao.recuo", x.ligacao.recuo, "Recuo das ligações (sistema 32)") + z("furacao.canal.prof", x.canal.prof, "Canal do fundo: fundo") + z("furacao.corredica.folga", x.corredica.folga, "Corrediça: folga por lado");
n("Chapas e fitas", A, [
{ texto: "Voltar ao de partida", classe: "ghost", onClick: function () { d().restaurarCatalogo(); try { a.localStorage.removeItem(b); } catch (C) {} t._sincronizar(); o(); l("Catálogo de partida restaurado.", "ok"); } },
{ texto: "Cancelar", classe: "ghost", onClick: o },
{ texto: "Salvar", classe: "primary", onClick: function () { t._salvarCatalogo(u); } }
]);
var B = p("#modal-bg");
if (B) B.addEventListener("click", function (C) {
var D = C.target.getAttribute && C.target.getAttribute("data-cat"); if (!D) return;
t._lerCatalogo(u);
if (D === "nova-chapa") u.chapas.push({ id: "chapa-" + Date.now().toString(36), nome: "Chapa nova 18 mm", tipo: "MDF", espessura: 18, comprimento: 2750, largura: 1850, veio: false, cor: "#dddddd", fita: u.fitas[0] ? u.fitas[0].id : "" });
if (D === "nova-fita") u.fitas.push({ id: "fita-" + Date.now().toString(36), nome: "Fita nova 22 × 1 mm", largura: 22, espessura: 1, cor: "#dddddd" });
d().definirCatalogo(u); t.catalogo();
});
return true;
},
_lerCatalogo: function (t) {
Array.prototype.slice.call(document.querySelectorAll("[data-ch]")).forEach(function (u) {
var v = t.chapas[+u.getAttribute("data-ch")];
Array.prototype.slice.call(u.querySelectorAll("[data-k]")).forEach(function (w) { var x = w.getAttribute("data-k"); v[x] = x === "veio" ? w.value === "1" : (w.type === "number" ? i(w.value, v[x]) : w.value); });
});
Array.prototype.slice.call(document.querySelectorAll("[data-fi]")).forEach(function (u) {
var v = t.fitas[+u.getAttribute("data-fi")];
Array.prototype.slice.call(u.querySelectorAll("[data-k]")).forEach(function (w) { var x = w.getAttribute("data-k"); v[x] = w.type === "number" ? i(w.value, v[x]) : w.value; });
});
Array.prototype.slice.call(document.querySelectorAll("[data-cfg]")).forEach(function (u) {
var v = u.getAttribute("data-cfg").split("."), w = t; for (var x = 0; x < v.length - 1; x++) w = w[v[x]]; w[v[v.length - 1]] = i(u.value, w[v[v.length - 1]]);
});
return t;
},
_salvarCatalogo: function (t) {
this._lerCatalogo(t);
var u = d().definirCatalogo(t);
if (!u.ok) { l("Não salvei: " + u.erros.join("; "), "erro"); return false; }
r(b, d().catalogo());
this._sincronizar(); o();
l("Catálogo salvo neste aparelho. Os módulos do modelo foram redesenhados com ele.", "ok");
return true;
},
_plano: function (t) { return d().otimizar(t.pecas); },
plano: function () {
var t = this, u = this.projeto(); if (this._semNada(u)) return false;
var v = this._plano(u), w = "";
if (!u.pecas.length) w += '<p class="muted">Só peças serradas no modelo: veja a Lista de corte (Carpintaria).</p>';
w += '<p style="font-size:12.5px;margin-top:0"><b>' + v.totalChapas + " chapa(s)</b> para " + u.pecas.length + " peças · serra " + v.kerf + " mm · refilo " + v.refilo + " mm por borda · peça com veio não gira.</p>";
if (v.naoCouberam.length) w += '<p style="color:var(--perigo,#b91c1c);font-size:12.5px">Não couberam: ' + j(v.naoCouberam.join(", ")) + " — " + j(v.avisos.join(" · ")) + "</p>";
w += '<table class="tbl" style="font-size:12px"><thead><tr><th>Material</th><th>Chapa (mm)</th><th>Chapas</th><th>Peças</th><th>Aproveitamento</th></tr></thead><tbody>' +
v.grupos.map(function (z) { return "<tr><td>" + j(z.material) + "</td><td>" + z.comprimento + " × " + z.largura + "</td><td>" + z.nChapas + "</td><td>" + z.pecas + "</td><td>" + k(z.aproveitamento, 1) + "%</td></tr>"; }).join("") + "</tbody></table>";
w += '<p style="font-size:12.5px">Fita: ' + v.fitas.map(function (z) { return j(z.nome) + " — " + k(z.metros, 2) + " m (" + k(z.metrosComSobra, 2) + " m com sobra)"; }).join(" · ") + "</p>";
var x = 0, y = ["#dbeafe", "#dcfce7", "#fef9c3", "#fde2e2", "#ede9fe", "#ffedd5"];
w += '<div data-mc-chapas style="display:flex;flex-wrap:wrap;gap:10px">';
v.grupos.forEach(function (z) {
z.chapas.forEach(function (A) {
if (x++ >= 12) return;
w += '<figure style="margin:0;width:300px"><svg viewBox="0 0 ' + z.comprimento + " " + z.largura + '" style="width:300px;background:#fafafa;border:1px solid #999">' +
A.pecas.map(function (B, C) { return '<rect x="' + B.x + '" y="' + B.y + '" width="' + B.w + '" height="' + B.h + '" fill="' + y[C % y.length] + '" stroke="#333" stroke-width="3"><title>' + j(B.codigo + " " + B.nome + " " + B.comprimento + " × " + B.largura) + "</title></rect>" +
'<text x="' + (B.x + B.w / 2) + '" y="' + (B.y + B.h / 2 + 20) + '" font-size="' + Math.max(40, Math.min(90, Math.min(B.w, B.h) * 0.4)) + '" text-anchor="middle">' + (C + 1) + "</text>"; }).join("") +
'</svg><figcaption style="font-size:11px">' + j(z.material) + " · chapa " + A.indice + "/" + z.nChapas + " · " + k(A.aproveitamento, 1) + "%</figcaption></figure>";
});
});
w += "</div>" + (x > 12 ? '<p class="muted" style="font-size:11.5px">Mostrando 12 de ' + x + " chapas — todas vão no PDF.</p>" : "");
n("Plano de corte", w, [
{ texto: "PDF do plano", classe: "primary", onClick: function () { t.baixarPdfPlano(u, v); } },
{ texto: "Planilha .xlsx", onClick: function () { t.baixarPlanilha(); } },
{ texto: "Cortecloud", onClick: function () { t.baixarCortecloud(); } },
{ texto: "CSV", onClick: function () { t.csv(); } },
{ texto: "DXF CNC", onClick: function () { t.dxf(); } },
{ texto: "Etiquetas", onClick: function () { t.etiquetas(); } },
{ texto: "Fechar", classe: "ghost", onClick: o }
]);
try { UI.modalConsulta(); } catch (z) {}
this._ultimoPlano = v;
return v;
},
_nome: function (t) { var u = new Date(), v = function (w) { return (w < 10 ? "0" : "") + w; }; return "marcenaria-" + u.getFullYear() + v(u.getMonth() + 1) + v(u.getDate()) + "-" + v(u.getHours()) + v(u.getMinutes()) + "." + t; },
baixar: function (t, u, v) {
if (a.TesteModulo && TesteModulo.marcarArquivo) { var w = TesteModulo.marcarArquivo(t, u, v, "modela:marcenaria"); if (!w) return false; t = w.nome; u = w.dados; }
var x = u && u.byteLength != null ? u.byteLength : h(u).length;
this._ultimoArquivo = { nome: t, tamanho: x, tipo: v };
try {
var y = URL.createObjectURL(new Blob([u], { type: v || "application/octet-stream" })), z = document.createElement("a");
z.href = y; z.download = t; document.body.appendChild(z); z.click(); z.remove();
setTimeout(function () { URL.revokeObjectURL(y); }, 60000);
} catch (A) { l("Não consegui gerar o arquivo: " + A.message, "erro"); return false; }
return true;
},
_comExcel: function (t) {
if (a.ExcelJS) { t(a.ExcelJS); return; }
if (a.ExcelOrc && ExcelOrc.ensureExcelJS) ExcelOrc.ensureExcelJS(function () { t(a.ExcelJS); });
else l("O gerador de Excel não carregou.", "erro");
},
baixarPlanilha: function () {
var t = this, u = this.projeto(); if (this._semNada(u)) return false;
var v = u.pecas.length ? this._plano(u) : null;
this._comExcel(function (w) {
e().planilha(w, u, v, { catalogo: d().catalogo(), barra: d().catalogo().corte.barra }).xlsx.writeBuffer().then(function (x) {
var y = t._nome("xlsx");
if (t.baixar(y, x, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")) l("Planilha " + y + ": " + u.pecas.length + " peças" + (u.serradas.length ? " e " + u.serradas.length + " peças serradas" : "") + ".", "ok");
});
});
return true;
},
baixarCortecloud: function () {
var t = this, u = this.projeto(); if (this._semNada(u)) return false;
this._comExcel(function (v) {
e().planilhaCortecloud(v, u).xlsx.writeBuffer().then(function (w) {
var x = t._nome("xlsx").replace("marcenaria-", "cortecloud-");
if (t.baixar(x, w, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")) l("Cortecloud: " + x + " — sem cabeçalho (quantidade, comprimento, largura, função, fita, material). Confira o texto da fita na importação.", "ok");
});
});
return true;
},
perfilCsv: function () { var t = q(c); return t && g(t.colunas).length ? t : JSON.parse(JSON.stringify(e().PERFIS_CSV.planilha)); },
csv: function () {
var t = this, u = this.perfilCsv(), v = e().CAMPOS;
var w = u.colunas.concat(Object.keys(v).filter(function (z) { return u.colunas.indexOf(z) < 0; }));
var x = '<p class="muted" style="font-size:12px;margin-top:0">' + j(e().PERFIS_CSV.cortecerto.nota) + "</p>" +
'<div style="display:flex;gap:12px;flex-wrap:wrap;font-size:12.5px;margin-bottom:8px"><label>Partir de <select data-csv="perfil"><option value="">—</option><option value="planilha">Planilha completa</option><option value="cortecerto">Corte Certo (conferir)</option></select></label>' +
'<label>Separador <select data-csv="sep"><option value=";"' + (u.separador === ";" ? " selected" : "") + '>; (ponto e vírgula)</option><option value=","' + (u.separador === "," ? " selected" : "") + '>, (vírgula)</option><option value="tab"' + (u.separador === "tab" ? " selected" : "") + ">Tabulação</option></select></label>" +
'<label>Decimal <select data-csv="dec"><option value=","' + (u.decimal !== "." ? " selected" : "") + '>vírgula</option><option value="."' + (u.decimal === "." ? " selected" : "") + ">ponto</option></select></label>" +
'<label><input type="checkbox" data-csv="cab"' + (u.cabecalho !== false ? " checked" : "") + "> Cabeçalho</label></div>" +
'<p style="font-size:12px;margin:4px 0">Colunas (marque e ponha na ordem com ↑ ↓):</p><ol data-csv="cols" style="font-size:12.5px;padding-left:20px">' +
w.map(function (z) { return '<li data-col="' + z + '"><label><input type="checkbox"' + (u.colunas.indexOf(z) >= 0 ? " checked" : "") + "> " + j(v[z]) + '</label> <button class="btn sm ghost" data-mv="-1">↑</button><button class="btn sm ghost" data-mv="1">↓</button></li>'; }).join("") + "</ol>";
n("CSV para a empresa de corte", x, [
{ texto: "Cancelar", classe: "ghost", onClick: o },
{ texto: "Salvar perfil e baixar", classe: "primary", onClick: function () { var z = t._lerCsv(); r(c, z); o(); t.baixarCsv(z); } }
]);
var y = p("#modal-bg");
if (y) {
y.addEventListener("click", function (z) {
var A = z.target.getAttribute && z.target.getAttribute("data-mv"); if (!A) return;
var B = z.target.closest("li"), C = B.parentNode;
if (A === "-1" && B.previousElementSibling) C.insertBefore(B, B.previousElementSibling);
if (A === "1" && B.nextElementSibling) C.insertBefore(B.nextElementSibling, B);
});
y.addEventListener("change", function (z) { if (z.target.getAttribute("data-csv") === "perfil" && z.target.value) { r(c, e().PERFIS_CSV[z.target.value]); t.csv(); } });
}
return true;
},
_lerCsv: function () {
var t = Array.prototype.slice.call(document.querySelectorAll('[data-csv="cols"] li')).filter(function (u) { return u.querySelector("input").checked; }).map(function (u) { return u.getAttribute("data-col"); });
return { nome: "Meu perfil", colunas: t, separador: (p('[data-csv="sep"]') || {}).value || ";", decimal: (p('[data-csv="dec"]') || {}).value || ",", cabecalho: !!(p('[data-csv="cab"]') || {}).checked };
},
baixarCsv: function (t) {
var u = this.projeto(); if (this._semNada(u)) return false;
var v = e().csv(u, t || this.perfilCsv());
if (!v.ok) { l("Não gerei o CSV: " + v.erro, "erro"); return false; }
var w = this._nome("csv");
if (this.baixar(w, v.texto, "text/csv;charset=utf-8")) l("CSV " + w + ": " + v.linhas + " linhas, " + v.colunas.length + " colunas.", "ok");
return v;
},
dxf: function () {
var t = this, u = this.projeto(); if (this._semNada(u)) return false;
n("DXF para CNC", '<p style="font-size:12.5px;margin-top:0">' + u.pecas.length + ' peças. Milímetros, 1:1, vistas pela face usinada (face A).</p><p class="muted" style="font-size:12px">Camadas: CONTORNO (polilinha fechada), FURO_&lt;diâmetro&gt;_PROF_&lt;fundo&gt; (face A), …_FACE_B, FURO_HORIZ_… (furo de topo, desenhado como a linha do eixo), CANAL_FUNDO_LARG_…_PROF_…, ETIQUETA (texto, não usinar).</p>', [
{ texto: "Cancelar", classe: "ghost", onClick: o },
{ texto: "Uma peça por arquivo (.zip)", onClick: function () { o(); var v = a.BimBcf && BimBcf.zipEscrever; if (!v) { l("O gerador de .zip não carregou.", "erro"); return; } t.baixar(t._nome("zip").replace("marcenaria-", "dxf-pecas-"), e().dxfZip(u.pecas, v), "application/zip"); } },
{ texto: "Todas lado a lado (.dxf)", classe: "primary", onClick: function () { o(); t.baixar(t._nome("dxf"), e().dxfTodas(u.pecas), "application/dxf"); } }
]);
return true;
},
etiquetas: function () {
var t = this.projeto(); if (this._semNada(t)) return false;
if (!t.pecas.length) { l("Etiquetas são das peças em chapa: nenhum módulo no modelo.", "aviso"); return false; }
var u = e().pdfEtiquetas(t.pecas, { catalogo: d().catalogo() }, { qrcode: a.qrcode });
var v = this._nome("pdf").replace("marcenaria-", "etiquetas-");
if (this.baixar(v, u.bytes, "application/pdf")) l("Etiquetas: " + u.etiquetas + " em " + u.paginas + " folha(s) A4 (3 × 8, 70 × 37 mm).", "ok");
return u;
},
baixarPdfPlano: function (t, u) {
t = t || this.projeto(); u = u || this._plano(t);
var v = e().pdfPlano(u, t, { titulo: "Plano de corte" }), w = this._nome("pdf").replace("marcenaria-", "plano-de-corte-");
if (this.baixar(w, v.bytes, "application/pdf")) l("Plano de corte: " + v.paginas + " folhas (uma por chapa + ferragens e fitas).", "ok");
return v;
},
ferragens: function () {
var t = this, u = this.projeto(); if (this._semNada(u)) return false;
var v = '<table class="tbl" style="font-size:12.5px"><thead><tr><th>Item</th><th>Unidade</th><th>Quantidade</th></tr></thead><tbody>' +
u.ferragens.map(function (w) { return "<tr><td>" + j(w.nome) + "</td><td>" + j(w.unidade) + "</td><td>" + k(w.quantidade, 2) + "</td></tr>"; }).join("") + "</tbody></table>" +
'<p class="muted" style="font-size:11.5px">Quantidades pela furação dos módulos (valores de partida do catálogo).</p>';
n("Ferragens", v, [
{ texto: "Baixar .csv", onClick: function () { t.baixar(t._nome("csv").replace("marcenaria-", "ferragens-"), "﻿Item;Unidade;Quantidade\r\n" + u.ferragens.map(function (w) { return '"' + w.nome.replace(/"/g, '""') + '";' + w.unidade + ";" + String(w.quantidade).replace(".", ","); }).join("\r\n") + "\r\n", "text/csv;charset=utf-8"); } },
{ texto: "Fechar", classe: "ghost", onClick: o }
]);
try { UI.modalConsulta(); } catch (w) {}
return u.ferragens;
},
carpintaria: function (t) {
var u = this, v = d(), w = v.PADRAO_CARP[t], x = v.PARAMS_CARP;
var y = '<div data-modal-largo style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 14px;font-size:12.5px">' +
Object.keys(w).filter(function (C) { return C !== "especie"; }).map(function (C) { return '<div class="field" style="margin-bottom:8px"><label>' + j(x[C] || C) + '</label><input data-cp="' + C + '" type="number" step="1" value="' + j(w[C]) + '"></div>'; }).join("") +
'<div class="field"><label>Espécie</label><select data-cp="especie">' + Object.keys(v.ESPECIES).map(function (C) { return '<option value="' + C + '"' + (C === w.especie ? " selected" : "") + ">" + j(v.ESPECIES[C].nome) + "</option>"; }).join("") + "</select></div>" +
'<div class="field"><label>Ambiente</label><input data-cp="ambiente" value=""></div></div><div data-cp-res style="font-size:12.5px"></div>' +
'<p class="muted" style="font-size:11.5px">' + j(v.AVISO_NBR) + ".</p>";
function z() { var C = {}; Array.prototype.slice.call(document.querySelectorAll("[data-cp]")).forEach(function (D) { var E = D.getAttribute("data-cp"); C[E] = D.type === "number" ? i(D.value, w[E]) : D.value; }); return C; }
function A() { var C = v.carpintaria(t, z()), D = p("[data-cp-res]"); if (D) D.innerHTML = C.ok ? "<b>" + C.pecas.length + " peças serradas</b> · " + j(v.agruparSerradas(C.pecas).map(function (E) { return E.quantidade + "× " + E.nome + " " + E.b + "×" + E.h + " × " + E.comprimento; }).join(" · ")) : '<span style="color:#b91c1c">' + j(C.erros.join("; ")) + "</span>"; return C; }
n(v.NOMES_CARP[t], y, [
{ texto: "Cancelar", classe: "ghost", onClick: o },
{ texto: "Colocar no modelo", classe: "primary", onClick: function () {
var C = A(); if (!C.ok) return; var D = z(), E = { Especie: D.especie, Ambiente: D.ambiente };
Object.keys(w).forEach(function (G) { if (G !== "especie") E["C_" + G] = D[G]; });
o(); var F = f(); if (!F || !F.editarArmar) { l("Abra o modelo para colocar.", "aviso"); return; }
u._sincronizar(); F.editarArmar("familia", { famId: "ra-carp-" + t, tipoId: t + "-1", inst: E });
m(v.NOMES_CARP[t] + ": clique no modelo para colocar. Esc cancela.");
} }
]);
var B = p("#modal-bg"); if (B) B.addEventListener("input", A);
A();
return true;
},
serradas: function () {
var t = this, u = this.projeto(), v = d();
if (!u.serradas.length) { l("Nenhuma peça serrada no modelo: Pergolado, Deck, Tesoura ou as peças de madeira da biblioteca.", "aviso"); return false; }
var w = v.agruparSerradas(u.serradas), x = v.otimizarBarras(u.serradas, { barra: v.catalogo().corte.barra });
var y = w.reduce(function (A, B) { return A + B.volume; }, 0);
var z = '<table class="tbl" style="font-size:12px"><thead><tr><th>Peça</th><th>Seção (mm)</th><th>Comprimento (mm)</th><th>Qtd.</th><th>Corte 1</th><th>Corte 2</th><th>Espécie</th><th>Volume (m³)</th></tr></thead><tbody>' +
w.map(function (A) { return "<tr><td>" + j(A.nome) + "</td><td>" + A.b + " × " + A.h + "</td><td>" + A.comprimento + "</td><td>" + A.quantidade + "</td><td>" + j(A.corte1.descricao) + "</td><td>" + j(A.corte2.descricao) + "</td><td>" + j(A.especie.split(" (")[0]) + "</td><td>" + k(A.volume, 4) + "</td></tr>"; }).join("") +
"</tbody></table><p style=\"font-size:12.5px\">Total " + k(y, 3) + " m³. Barras de " + x.barra + " mm: " + x.grupos.map(function (A) { return A.nBarras + " de " + A.secao; }).join(" · ") +
(x.maioresQueABarra.length ? ' · <b>maiores que a barra</b> (pedir sob medida ou emendar): ' + j(x.maioresQueABarra.join(", ")) : "") + '</p><p class="muted" style="font-size:11.5px">' + j(v.AVISO_NBR) + ".</p>";
n("Lista de corte — peças serradas", z, [{ texto: "Planilha .xlsx", classe: "primary", onClick: function () { t.baixarPlanilha(); } }, { texto: "Fechar", classe: "ghost", onClick: o }]);
try { UI.modalConsulta(); } catch (A) {}
return w;
}
};
a.MarcenariaUI = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
