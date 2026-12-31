/*RA:59d7251a87915744c92e52441c08e1f6:5fe886c0b8cef5c3305dcc101f9518f0*/
(function (a) {
"use strict";
function b() { return a.MetalPorticos || null; }
function c() { return a.BimMetalUI || null; }
function d() { return a.BIM || null; }
function e() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (E) { return false; } }
function f(E, F) { if (E == null || E === "") return F; var G = Number(String(E).replace(",", ".")); return isFinite(G) ? G : F; }
function g(E) { return String(E == null ? "" : E).replace(/[&<>"]/g, function (F) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[F]; }); }
function h(E, F) { F = F == null ? 2 : F; return (Math.round(f(E, 0) * Math.pow(10, F)) / Math.pow(10, F)).toFixed(F).replace(".", ","); }
function i(E) { return E == null ? E : JSON.parse(JSON.stringify(E)); }
function j(E) { return Array.isArray(E) ? E : []; }
function k(E, F, G) { try { if (a.UI && a.UI.toast) a.UI.toast(E, F || "info", G || 6000); } catch (H) {} }
function l(E) {
var F = a.document; if (!F || !F.body || !a.UI || !UI.progresso) return null;
var G = F.createElement("div"); G.setAttribute("data-mpo", "progresso");
G.style.cssText = "position:fixed;left:50%;top:38%;transform:translateX(-50%);z-index:99999;min-width:320px;padding:12px 20px;border-radius:10px;background:var(--card,#fff);color:inherit;box-shadow:0 8px 32px rgba(0,0,0,.3)";
F.body.appendChild(G);
var H = UI.progresso(G, E), I = H.fim;
H.fim = function () { try { I(); } catch (J) {} try { if (G.parentNode) G.parentNode.removeChild(G); } catch (J) {} return H; };
return H;
}
function m(E) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(E); } catch (F) {} }
var n = [
{ id: "met-galpao-portico", rotulo: "Galpão /\npórtico", icone: "estrutura", grande: true, dica: "Entrada única do galpão de aço: escolha um modelo pronto (cobertura aberta, fechado, misto, centro logístico, uma água, oficina, Pedido Gabriel) ou uma das 13 tipologias de pórtico, ajuste e crie no modelo — ou crie e calcule. Abre também o galpão já salvo nesta obra." },
{ id: "met-dados-obra", rotulo: "Dados\nda obra", icone: "casa", grande: true, dica: "Os dados que valem para qualquer cálculo da metálica desta obra: endereço (o vento sai das isopletas da NBR 6123), as faces abertas ou fechadas e a telha." },
{ id: "met-porticos", rotulo: "Pórticos\nindustriais", icone: "estrutura", grande: true, dica: "Biblioteca de pórticos industriais paramétricos: alma cheia de uma e duas águas, mísula, atirantado, treliçados (banzos paralelos, trapezoidal, tesouras Howe/Pratt/Warren), shed, multivão, ponte rolante, mezanino, coluna treliçada e tesoura leve (coluna treliçada de U com alma em cantoneira). Gera o modelo BIM inteiro e prepara o cálculo." }
];
var o = ["GERDAU", "W", "VS", "CVS", "CS"], p = ["VMB-TQ", "VMB-TR", "VMB-TC", "HSSR"], q = ["UE", "UFF", "GERDAU"], r = ["BARRA-R"], s = ["L", "GERDAU-L"], t = ["UFF", "GERDAU-U", "AM-U"], u = ["AM-L", "GERDAU-L", "L"], v = ["AM-2L"], w = ["TUPER-TQ", "TUPER-TR", "VMB-TQ"];
var x = [["rotulada", "Rotulada"], ["engastada", "Engastada"]];
function y(E, F) {
var G = [];
F = F === "espacamento" ? "espacamento" : "numero";
if (E !== "shed" && E !== "multivao") G.push(["vao", "Vão / largura (m)", "num"]);
G.push(["comprimento", "Comprimento do galpão (m)", "num"]);
G.push(["peDireito", E === "trelica-paralelos" || E === "trelica-trapezoidal" || E === "tesoura" || E === "tesoura-leve" ? "Altura do banzo de cima no pilar (m)" : "Pé-direito — altura do beiral (m)", "num"]);
if (E !== "shed") G.push(["inclinacao", "Inclinação do telhado (%)", "num"]);
G.push(["definirPor", "Definir por", "sel", [["numero", "Número de pórticos"], ["espacamento", "Espaçamento desejado"]]]);
if (F === "espacamento") G.push(["espacamentoDesejado", "Espaçamento desejado (m)", "num"], ["ajuste", "Sobra do comprimento", "sel", [["iguais", "Vãos todos iguais (nunca maiores que o desejado)"], ["pontas", "Manter o desejado e ajustar os vãos das pontas"]]], ["nPorticos", "Número de pórticos (calculado)", "int", null, "ro"]);
else G.push(["nPorticos", "Número de pórticos", "int"], ["espacamento", "Espaçamento dos pórticos (calculado, m)", "num", null, "ro"]);
if (E !== "coluna-trelicada" && E !== "tesoura-leve") G.push(["base", "Base dos pilares", "sel", x]);
G.push(["fechamento", "Fechamento (laterais e oitões)", "sel", [["fechado", "Fechado — telha trapezoidal"], ["aberto", "Aberto"]]]);
G.push(["contraventamento", "Contraventamento (vãos das pontas)", "sel", [["X-barra", "X de barra redonda"], ["X-cantoneira", "X de cantoneira"], ["nenhum", "Nenhum"]]]);
G.push(["ligacao", "Ligações da estrutura", "sel", [["padrao", "Padrão (nós soldados, clip de terça parafusado)"], ["parafusada", "Parafusada (nós com chapa e parafusos, mão-francesa parafusada)"], ["soldada", "Soldada (sem parafusos; o cordão vai na lista)"]]]);
if (E === "trelica-paralelos") G.push(["aguas", "Águas", "sel", [["2", "Duas águas"], ["1", "Uma água"]]]);
if (E === "tesoura-leve") {
G.push(["sistemaTrelica", "Sistema da treliça", "sel", [["tubo", "Tubo (nós soldados tubo-tubo)"], ["cantoneira", "Cantoneira (2L costas com costas e chapa de nó)"]]], ["chapaNo", "Chapa de nó / folga da 2L (mm)", "num"]);
G.push(["forma", "Tesoura", "sel", [["paralelos", "Banzos paralelos (duas águas)"], ["trapezoidal", "Trapezoidal (banzo de baixo reto)"]]], ["padrao", "Alma", "sel", [["howe", "Montante em todo nó, diagonais descendo para o meio"], ["warren", "Warren (montante só nas terças: banzo de cima com painel dobrado)"]]],
["alturaTrelica", "Altura da tesoura (m, entre eixos; 0 = vão/15)", "num"], ["subPaineis", "Painéis de alma por painel de terça (0 = automático)", "int"],
["banzo", "Perfil dos banzos da tesoura", "cat", v.concat(t, w)], ["diagonal", "Perfil das diagonais (2L, cantoneira ou tubo)", "cat", v.concat(u, w)], ["montante", "Perfil dos montantes (2L, cantoneira ou tubo)", "cat", v.concat(u, w)], ["escora", "Escora do banzo de baixo", "cat", w.concat(p)], ["escoraColuna", "Escora da coluna (no plano da parede)", "cat", w.concat(p)], ["escoraColunaBorda", "Escora da coluna nos vãos extremos (faixa de borda do vento; vazio = a mesma)", "cat", w.concat(p)],
["secaoColuna", "Seção do pilar", "sel", [["plana", "Plana (2 banzos)"], ["espacial", "Espacial (4 montantes)"]]], ["profColuna", "Profundidade da coluna espacial (m, fora do plano; 0 = a largura)", "num"], ["montanteColuna", "Perfil dos montantes da coluna espacial (cantoneira ou tubo)", "cat", u.concat(w, p)], ["larguraColuna", "Largura da coluna (m, entre eixos dos banzos)", "num"], ["painelColuna", "Altura do painel do travejamento (m)", "num"], ["banzoColuna", "Perfil dos banzos da coluna", "cat", t.concat(o)], ["travejamento", "Perfil do travejamento (cantoneira ou tubo)", "cat", u.concat(w)]);
}
else if (/^trelica|^tesoura/.test(E)) {
G.push(["padrao", "Treliça", "sel", [["pratt", "Pratt"], ["howe", "Howe"], ["warren", "Warren"]]]);
if (E !== "tesoura") G.push(["alturaTrelica", E === "trelica-paralelos" ? "Altura da treliça (m, entre eixos)" : "Altura no apoio (m, entre eixos)", "num"]);
G.push(["paineis", "Nº de painéis (0 = automático)", "int"], ["banzo", "Perfil dos banzos", "cat", p.concat(o)], ["diagonal", "Perfil das diagonais (tubo)", "cat", p], ["montante", "Perfil dos montantes (tubo)", "cat", p], ["escora", "Escora do banzo de baixo", "cat", p]);
}
if (E === "shed") G.push(["dentes", "Número de dentes", "int"], ["vaoDente", "Vão de cada dente (m)", "num"], ["alturaDente", "Altura da face envidraçada (m)", "num"]);
if (E === "multivao") G.push(["vaos", "Número de vãos", "int"], ["vaoCada", "Vão de cada módulo (m)", "num"], ["cobertura", "Cobertura", "sel", [["unica", "Única em duas águas"], ["geminada", "Geminada (duas águas por vão)"]]], ["ligInterna", "Pilar interno no topo", "sel", [["rigida", "Rígido com as vigas"], ["rotulada", "Rotulado (pendular)"]]], ["pilarInterno", "Perfil do pilar interno", "cat", o]);
if (E === "coluna-trelicada") G.push(["secaoColuna", "Seção do pilar", "sel", [["plana", "Plana (2 banzos)"], ["espacial", "Espacial (4 montantes)"]]], ["profColuna", "Profundidade da coluna espacial (m, fora do plano; 0 = a largura)", "num"], ["montanteColuna", "Perfil dos montantes da coluna espacial (cantoneira ou tubo)", "cat", p.concat(s)], ["larguraColuna", "Largura da coluna (m, entre eixos)", "num"], ["painelColuna", "Altura do painel do travejamento (m)", "num"], ["banzoColuna", "Perfil dos banzos da coluna", "cat", o], ["travejamento", "Perfil do travejamento (tubo)", "cat", p], ["escora", "Escora longitudinal da coluna", "cat", p]);
else if (E !== "tesoura-leve") G.push(["pilar", "Perfil dos pilares", "cat", o]);
if (!/^trelica|^tesoura/.test(E)) G.push(["viga", "Perfil das vigas", "cat", o]);
if (E === "misula") G.push(["misulaComprimento", "Mísula: comprimento em planta (m; 0 = vão/10)", "num"], ["misulaAltura", "Mísula: altura acrescida no joelho (m; 0 = a da viga)", "num"], ["degraus", "Mísula: degraus do cálculo (2 a 6)", "int"]);
if (E === "atirantado") G.push(["tirante", "Tirante (barra redonda)", "cat", r], ["pendural", "Pendural (barra redonda)", "cat", r]);
if (E === "ponte") G.push(["cotaConsole", "Cota do topo do console (m; 0 = 70 % do pé-direito)", "num"], ["excentricidade", "Do eixo do pilar ao da viga de rolamento (m)", "num"], ["console", "Perfil do console", "cat", o], ["vigaRolamento", "Perfil da viga de rolamento", "cat", o],
["rodaMax", "Reação MÁX. por roda, com impacto (kN) — fabricante", "num"], ["rodaMin", "Reação mín. por roda (kN) — fabricante", "num"], ["rodaTransv", "Força transversal por roda (kN) — fabricante", "num"], ["forcaLong", "Força longitudinal por trilho (kN) — fabricante", "num"], ["entreEixos", "Distância entre as rodas de um lado (m)", "num"], ["capacidade", "Capacidade da ponte (t) — só dado", "num"]);
if (E === "mezanino") G.push(["largura", "Largura do mezanino (m, da lateral esquerda)", "num"], ["cotaPiso", "Cota do piso — topo do aço (m)", "num"], ["espSec", "Espaçamento das secundárias (m)", "num"], ["vigaMez", "Viga do mezanino", "cat", o], ["secMez", "Secundária do mezanino", "cat", o], ["pilarMez", "Pilar do mezanino", "cat", o.concat(p)],
["uso", "Uso do piso (NBR 6120, Tabela 10)", "sel", z()], ["qInformado", "Sobrecarga informada (kN/m²; só se o uso pede)", "num"], ["gPiso", "Permanente do piso (kN/m²)", "num"]);
if (E === "tesoura-leve") G.push(["tercaBorda", "Terça das faixas de borda (vento local, NBR 6123)", "cat", q.concat(["TUPER-TR"])]);
if (E === "tesoura-leve") G.push(["tercaCumeeira", "Terça da cumeeira (escora do contraventamento; vazio = a mesma)", "cat", q.concat(["TUPER-TR"])]);
G.push(["terca", E === "tesoura-leve" ? "Perfil das terças internas" : "Perfil das terças", "cat", E === "tesoura-leve" ? ["TUPER-TR"].concat(q) : q], ["espTercas", "Espaçamento máx. das terças (m)", "num"], ["correntes", "Linhas de corrente por vão (0 a 3)", "int"]);
if (E !== "alma-cheia-1" && E !== "alma-cheia-2") G.push(["tipoTerca", "Tipo de terça", "sel", [["auto", "Automática (treliçada acima de 9 m entre pórticos)"], ["perfil", "Perfil (Ue / tubo)"], ["trelicada", "Treliçada (banzos + alma em barra redonda)"]]],
["tercaTrelBanzo", "Terça treliçada: banzos", "cat", w.concat(u, p)], ["tercaTrelAlma", "Terça treliçada: alma (barra redonda)", "cat", r], ["alturaTercaTrel", "Terça treliçada: altura (m; 0 = vão/20)", "num"]);
G.push(["tapamento", "Coluna de tapamento (oitão fechado)", "cat", p.concat(o)]);
if (true) G.push(["barraCv", "Barra do X (contraventamento)", "cat", r], ["cantoneiraCv", "Cantoneira do X (contraventamento)", "cat", s]);
G.push(["x0", "Origem X (m, largura)", "num"], ["z0", "Origem Z (m, comprimento)", "num"], ["cota", "Cota da base (m)", "num"]);
return G;
}
function z() { var E = a.AcoModeloLivre; return E && E.USOS ? E.USOS.filter(function (F) { return !F.cobertura; }).map(function (F) { return [F.id, F.grupo + " — " + F.local + (F.q != null ? " (" + h(F.q, F.q < 1 ? 2 : 1) + " kN/m²)" : " (informar)")]; }) : [["industrial-adm", "Edificações industriais — salas administrativas (2,5 kN/m²)"]]; }
var A = {};
function B(E) {
var F = E.join("-"); if (A[F]) return A[F];
var G = a.PerfisAco, H = a.MetalCriar, I = [];
if (G) E.forEach(function (J) { (G.listar(J) || []).forEach(function (K) { if (!H || H.perfilCat(K)) I.push(K); }); });
A[F] = I; return I;
}
function C() {
if (typeof document === "undefined" || document.getElementById("mpo-css")) return;
var E = document.createElement("style"); E.id = "mpo-css";
E.textContent = ".mpo-dlg{display:grid;grid-template-columns:250px minmax(0,1fr) 330px;gap:12px;align-items:start}" +
".mpo-tipos{display:flex;flex-direction:column;gap:6px;max-height:64vh;overflow:auto;padding-right:4px}" +
".mpo-tipo{display:grid;grid-template-columns:72px 1fr;gap:8px;align-items:center;text-align:left;border:1px solid var(--linha);border-radius:9px;background:var(--surface);color:var(--texto);padding:5px 7px;cursor:pointer;font:inherit}" +
".mpo-tipo:hover{border-color:var(--aco)}.mpo-tipo[aria-pressed='true']{border-color:var(--aco);box-shadow:inset 3px 0 0 var(--aco)}" +
".mpo-tipo svg{width:72px;height:40px;display:block}.mpo-tipo b{display:block;font-size:12px;line-height:1.25}.mpo-tipo small{display:block;font-size:10.5px;color:var(--texto-fraco);line-height:1.25}" +
".mpo-tag{display:inline-block;font-size:10px;padding:0 5px;border-radius:5px;margin-top:2px;border:1px solid var(--linha)}.mpo-tag.galpao{color:var(--verde)}.mpo-tag.livre{color:var(--aco)}.mpo-tag.nv{color:var(--amarelo)}" +
".mpo-campos{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px 12px;max-height:64vh;overflow:auto;padding-right:4px}" +
".mpo-campos label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--texto)}.mpo-campos input,.mpo-campos select{min-height:30px}" +
".mpo-lado{display:flex;flex-direction:column;gap:8px}.mpo-prev{border:1px solid var(--linha);border-radius:8px;background:var(--surface);padding:6px;color:var(--texto)}.mpo-prev svg{width:100%;height:auto;display:block}" +
".mpo-res{font-size:12px;color:var(--texto);margin:0}.mpo-motor{font-size:12px;margin:0;color:var(--texto)}.mpo-nv{font-size:11px;color:var(--amarelo);margin:0;padding-left:16px}" +
".mpo-av{font-size:11px;color:var(--texto-fraco);margin:0;padding-left:16px;max-height:110px;overflow:auto}.mpo-erro{font-size:12px;color:var(--vermelho);margin:0;min-height:1.2em}" +
".mpo-ro{background:var(--surface-2,transparent);opacity:.8}.mpo-lado [hidden]{display:none!important}.mpo-pos{font-size:12px;color:var(--texto);display:flex;flex-direction:column;gap:5px}.mpo-pos p{margin:0}.mpo-pos button{font-size:11px;margin:0 4px 4px 0}.mpo-pos .mpo-pos-r{font-size:11px;color:var(--texto-fraco)}" +
".mpo-ajuda{border:1px solid var(--aco);border-radius:10px;padding:8px 10px;background:var(--surface);color:var(--texto);max-height:64vh;overflow:auto}.mpo-ajuda-cab{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}.mpo-ajuda h4{margin:0 0 4px;font-size:13px}.mpo-ajuda-cab button{font-size:11px;white-space:nowrap}" +
".mpo-ajuda-svg svg{width:100%;height:auto;display:block}.mpo-ajuda-val{font-size:12px;margin:4px 0}.mpo-ajuda dl{margin:6px 0 0;font-size:12px}.mpo-ajuda dt{font-weight:700;margin-top:6px;color:var(--aco)}.mpo-ajuda dd{margin:2px 0 0;line-height:1.35}" +
"@media (max-width:980px){.mpo-dlg{grid-template-columns:1fr}.mpo-tipos{max-height:none;flex-direction:row;flex-wrap:wrap}.mpo-tipo{width:220px}.mpo-campos{max-height:none}}";
document.head.appendChild(E);
}
var D = {
COMANDOS: n, _n: 0, ultimo: null, _dlg: null, campos: y,
ids: function () { return n.map(function (E) { return E.id; }); },
novoId: function () { var E = c(); if (E && E.novoId) return E.novoId(); this._n++; return "mpo-" + Date.now().toString(36) + "-" + this._n; },
estado: function () { var E = d(), F = E && E.editarEstado ? E.editarEstado() : null; return F ? F.estado : null; },
caixas: function () { var E = this.estado(); return (E && E.caixas) || []; },
registrar: function (E) {
if (!e() || !b()) return false;
var F = this;
function G(H) { return function () { try { H(); } catch (I) { k("Galpão / pórtico: " + (I && I.message ? I.message : I), "erro", 8000); } return true; }; }
E["met-porticos"] = G(function () { F.abrir(); });
E["met-galpao-portico"] = G(function () { F.entrada(); });
E["met-dados-obra"] = G(function () { F.dadosObra(); });
E["met-calc-modelos"] = G(function () { F.entrada({ modelos: true }); });
E["met-calc-assistente"] = G(function () { F.entrada({ assistente: true }); });
E["met-galpao"] = G(function () { var H = c(), I = F.galpaoSelecionado(); if (I && H && H.dlgGalpao) H.dlgGalpao(); else F.entrada(); });
return true;
},
porticos: function () {
var E = {}, F = [];
this.caixas().forEach(function (G) {
if (!G || !G.portico) return; var H = String(G.portico);
if (!E[H]) { E[H] = { id: H, pecas: [], info: null }; F.push(H); }
E[H].pecas.push(String(G.id)); if (G.porticoInfo) E[H].info = G.porticoInfo;
});
return F.map(function (G) { var H = E[G]; H.n = H.pecas.length; return H; });
},
ligacoesLote: function (E, F) {
var G = b(); if (!G || !E || !E.ligDim || !E.ligDim.modelo) return null;
var H = j(F || this.caixas()), I = {}; j(E.modelo && E.modelo.membros).forEach(function (Q) { I[String(Q.peca)] = 1; });
var J = {}, K = [];
H.forEach(function (Q) { if (!Q || !Q.portico) return; var R = String(Q.portico); if (!J[R]) { J[R] = { id: R, pecas: [], info: null }; K.push(R); } J[R].pecas.push(String(Q.id)); if (Q.porticoInfo) J[R].info = Q.porticoInfo; });
var L = K.map(function (Q) { return J[Q]; }).filter(function (Q) { return Q.info && Q.pecas.some(function (R) { return I[R]; }); })[0];
if (!L) return null;
var M = this, N = G.normalizar(L.info.tipo, L.info.par);
var O = G.gerar(L.info.tipo, N, function () { return M.novoId(); }, { ligDim: E.ligDim.modelo, porticoId: L.id, edicoes: a.MetalElemento ? a.MetalElemento.edicoesDe(H, L.id) : null });
if (!O || !O.ok || !O.op) return null;
var P = j(O.op.ops).filter(function (Q) { return Q.op === "criar" && Q.caixa; }).map(function (Q) { var R = JSON.parse(JSON.stringify(Q.caixa)); R.id = String(Q.id); return R; });
return { alvo: L, lote: O.op, caixas: P, extras: j(O.op.ops).filter(function (Q) { return Q.op !== "criar"; }), fixacao: O.fixacao || null };
},
atualizarLigacoes: function (E) {
var F = b(), G = this; if (!F || !E || !E.ligDim || !E.ligDim.modelo) { k("Calcule a estrutura primeiro: as ligações saem do cálculo.", "aviso"); return null; }
var H = {}; j(E.modelo && E.modelo.membros).forEach(function (L) { H[String(L.peca)] = 1; });
var I = this.porticos().filter(function (L) { return j(L.pecas).some(function (M) { return H[String(M)]; }); })[0];
if (!I || !I.info) { k("O cálculo não é de um pórtico da biblioteca — as ligações ficam só na memória.", "aviso", 8000); return null; }
var J = l({ titulo: "Atualizar as ligações no modelo", etapas: [{ id: "g", peso: 1, rotulo: "Refazendo o pórtico com as ligações calculadas" }], texto: "Refazendo o pórtico" });
try { if (J) J.etapa("g", 0.3, "Refazendo o pórtico (" + I.n + " peças)"); var K = this.criar(I.info.tipo, I.info.par, { alvo: I, ligDim: E.ligDim.modelo }); if (K && K.ok) k("Ligações do cálculo no modelo: " + (K.fixacao ? K.fixacao.resumo : "") + ". Recalcule para conferir o modelo novo.", "ok", 10000); return K; }
finally { if (J) J.fim(); }
},
galpaoSelecionado: function () {
var E = c(), F = E && E.selecao ? E.selecao().map(String) : [];
var G = this.caixas().filter(function (H) { return H && H.galpao && F.indexOf(String(H.id)) >= 0; })[0];
return G && E && E.galpao ? E.galpao(G.galpao) : null;
},
obraId: function () { var E = a.Gestao; return String((E && E._bimSel) || "geral"); },
legado: function () { var E = b(); if (!E || !E.lerLegado) return { itens: [], salvo: null }; try { return E.lerLegado(this.obraId(), this.caixas(), a.localStorage); } catch (F) { return { itens: [], salvo: null }; } },
modelosProntos: function () {
var E = b(), F = a.MetalCalcUI; if (!E || !E.parDoModeloPronto || !F || !F.MODELOS) return [];
return F.MODELOS.map(function (G) { return E.parDoModeloPronto(G); }).filter(Boolean);
},
entrada: function (E) {
E = E || {}; var F = b(); if (!F) return false;
if (this.porticoSelecionado()) return this.abrir();
var G = this.legado(), H = this.galpaoSelecionado(), I = null;
if (H) I = G.itens.filter(function (J) { return J.id === H.id; })[0] || null;
if (!I && E.assistente) I = G.itens.filter(function (J) { return J.origem === "assistente"; })[0] || null;
if (!I && !E.modelos && G.salvo) I = { origem: "salvo", tipo: G.salvo.tipo, par: G.salvo.par };
if (!I && !E.modelos) I = G.itens.filter(function (J) { return J.origem === "assistente"; })[0] || null;
if (I) return this.abrir(I.tipo, { novo: true, par: I.par, legado: I, galpaoAlvo: I.origem === "galpao" || I.origem === "galpao-calculo" ? (H || null) : null, foco: E.modelos ? "modelos" : null });
return this.abrir(E.modelos ? "alma-cheia-2" : null, { novo: true, foco: E.modelos ? "modelos" : null });
},
usarModeloPronto: function (E) {
var F = this._dlg, G = b(); if (!F || !G) return false;
var H = this.modelosProntos().filter(function (J) { return J.id === E; })[0]; if (!H) return false;
F.tipo = H.tipo; F.par = this.semear(H.tipo, H.par); F.modelo = H.id;
var I = F.raiz && F.raiz.querySelector('[data-mpo="tipos"]'); if (I) Array.prototype.forEach.call(I.querySelectorAll("[data-mpo-tipo]"), function (J) { J.setAttribute("aria-pressed", String(J.getAttribute("data-mpo-tipo") === H.tipo)); });
this.desenharCampos(); this.previa();
m("Modelo pronto “" + H.rotulo + "” — ajuste o que for diferente na obra.");
return true;
},
dadosObra: function () {
var E = a.MetalCalcUI; if (!E || !E.abrir) { k("Os dados da obra não carregaram (js/metalcalcui.js).", "erro", 8000); return false; }
try { if (this._dlg) UI.fecharModal(); } catch (F) {} this._dlg = null;
return E.abrir(1);
},
_ventoDaObra: function () { var E = b(), F = a.MetalCalcUI; try { return E && E.dadosObra && F && F.estado ? E.dadosObra(F.estado()).vento : null; } catch (G) { return null; } },
porticoSelecionado: function () {
var E = c(), F = E && E.selecao ? E.selecao().map(String) : [], G = this.porticos();
var H = this.caixas().filter(function (I) { return I && I.portico && F.indexOf(String(I.id)) >= 0; })[0];
return H ? G.filter(function (I) { return I.id === String(H.portico); })[0] || null : null;
},
abrir: function (E, F) {
var G = b(); if (!G || !a.UI) return false;
C(); F = F || {};
var H = F.alvo || (F.novo ? null : this.porticoSelecionado());
var I = H && H.info && H.info.par ? i(H.info.par) : (F.par ? i(F.par) : null);
E = (H && H.info && H.info.tipo) || E || (this._ultimo && this._ultimo.tipo) || "alma-cheia-2";
if (!I) I = this._ultimoPar && this._ultimoPar[E] ? i(this._ultimoPar[E]) : G.padrao(E);
this._dlg = { tipo: E, par: this.semear(E, I), alvo: H, galpaoAlvo: F.galpaoAlvo || null, legado: F.legado || null, foco: F.foco || null };
var J = this, K = '<div class="mpo-dlg" data-modal-largo data-mpo="dlg"><div class="mpo-tipos" role="list" data-mpo="tipos">' + this.htmlTipos(E) + '</div><div class="mpo-campos" data-mpo="campos"></div>' +
'<div class="mpo-lado"><div data-mpo="lado-resumo" class="mpo-lado"><div class="mpo-prev" data-mpo="previa"></div><div class="mpo-pos" data-mpo="posic"></div><p class="mpo-motor" data-mpo="motor"></p><ul class="mpo-nv" data-mpo="nv"></ul><p class="mpo-res" data-mpo="resumo"></p><p class="mpo-erro" data-mpo="erro" role="alert"></p><ul class="mpo-av" data-mpo="avisos"></ul>' +
'<p class="muted" style="font-size:11px;margin:0">Os perfis são de <b>partida</b>: o cálculo confere todos e mostra o que não passa (e acha o mais leve, se pedido).</p></div><div data-mpo="ajuda" class="mpo-ajuda-box" hidden></div></div></div>';
var L = [];
if (H || F.galpaoAlvo) L.push({ texto: "Atualizar no lugar", classe: "primary", onClick: function () { J._confirmar(false, true); } });
L.push({ texto: "Criar e calcular", classe: H ? "" : "primary", onClick: function () { J._confirmar(true, !!H); } });
if (!H) L.push({ texto: "Criar no modelo", onClick: function () { J._confirmar(false, false); } });
L.push({ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); J._dlg = null; } });
UI.modal(H ? "Pórtico da biblioteca — " + G.TIPOS[E].rotulo + " (" + H.n + " peças)" : (F.galpaoAlvo ? "Galpão / pórtico — galpão do modelo (" + F.galpaoAlvo.n + " peças)" : "Galpão / pórtico"), K, L);
var M = document.querySelector('[data-mpo="dlg"]'); this._dlg.raiz = M;
if (M) {
M.addEventListener("click", function (P) { var Q = P.target && P.target.closest ? P.target.closest("[data-mpo-tipo]") : null; if (Q && !J._dlg.alvo) J.trocarTipo(Q.getAttribute("data-mpo-tipo")); });
M.addEventListener("click", function (P) {
var Q = P.target && P.target.closest, R = Q ? P.target.closest("[data-mpo-preset]") : null, S = Q ? P.target.closest("[data-mpo-preset4]") : null;
if (R) { var T = R.getAttribute("data-mpo-preset").split(":"); J.usarPreset(T[0], T[1]); }
if (S) J.gerarPreset4(S.getAttribute("data-mpo-preset4"));
var U = Q ? P.target.closest("[data-mpo-modelo]") : null; if (U) J.usarModeloPronto(U.getAttribute("data-mpo-modelo"));
var V = Q ? P.target.closest("[data-mpo-dados]") : null; if (V) J.dadosObra();
var W = Q ? P.target.closest("[data-mpo-comparar]") : null; if (W) J.comparar(W.getAttribute("data-mpo-comparar"));
});
M.addEventListener("click", function (P) {
var Q = P.target && P.target.closest, R = Q ? P.target.closest("[data-mpo-pos]") : null, S = Q ? P.target.closest("[data-mpo-voltar]") : null, T = Q ? P.target.closest('[data-mpo="campos"] [data-mpo-c]') : null;
if (R) J.aplicarPosicao(R.getAttribute("data-mpo-pos"));
else if (S) J.ajuda(null);
else if (T) J.ajuda(T.getAttribute("data-mpo-c"));
});
M.addEventListener("focusin", function (P) { var Q = P.target && P.target.closest ? P.target.closest('[data-mpo="campos"] [data-mpo-c]') : null; if (Q) J.ajuda(Q.getAttribute("data-mpo-c")); });
M.addEventListener("focusout", function (P) { var Q = P.target && P.target.closest ? P.target.closest('[data-mpo="campos"] [data-mpo-c]') : null; if (Q) setTimeout(function () { var R = document.activeElement; if (!(R && R.closest && R.closest('[data-mpo="campos"] [data-mpo-c]'))) J.ajuda(null); }, 0); });
M.addEventListener("change", function (P) { var Q = P.target && P.target.getAttribute ? P.target.getAttribute("data-mpo-c") : null; if (Q === "definirPor") J.trocarModoPosicao(); });
var N = null;
M.addEventListener("input", function (P) { if (P.target && P.target.closest && P.target.closest('[data-mpo="campos"]')) { clearTimeout(N); N = setTimeout(function () { J.previa(); }, 200); } });
M.addEventListener("change", function (P) { if (P.target && P.target.closest && P.target.closest('[data-mpo="campos"]')) J.previa(); });
}
this.desenharCampos(); this.previa();
if (this._dlg.foco === "modelos") { var O = M && M.querySelector('[data-mpo="modelos"]'); if (O && O.scrollIntoView) { try { O.scrollIntoView({ block: "nearest" }); } catch (P) {} } }
return true;
},
htmlTipos: function (E) {
var F = b(), G = this;
return F.ORDEM.map(function (H) {
var I = F.TIPOS[H], J = I.naoVerifica || [];
return '<button type="button" class="mpo-tipo" role="listitem" data-mpo-tipo="' + H + '" aria-pressed="' + (H === E) + '"' + (G._dlg && G._dlg.alvo && H !== E ? " disabled" : "") + ">" + F.esquema(H, F.padrao(H), { w: 144, h: 80 }) +
"<span><b>" + g(I.rotulo) + "</b><small>" + g(I.grupo) + '</small><span class="mpo-tag ' + I.motor + '">' + (I.motor === "galpao" ? "motor do galpão" : "estrutura desenhada") + "</span>" + (J.length ? ' <span class="mpo-tag nv" title="' + g(J.join("; ")) + '">não verificado: ' + J.length + "</span>" : "") + "</span></button>";
}).join("");
},
trocarTipo: function (E) {
var F = b(), G = this._dlg; if (!F || !G || !F.TIPOS[E] || E === G.tipo) return;
this._ultimoPar = this._ultimoPar || {}; this._ultimoPar[G.tipo] = this.ler();
G.tipo = E; G.par = this.semear(E, this._ultimoPar[E] || F.padrao(E));
var H = G.raiz && G.raiz.querySelector('[data-mpo="tipos"]'); if (H) Array.prototype.forEach.call(H.querySelectorAll("[data-mpo-tipo]"), function (I) { I.setAttribute("aria-pressed", String(I.getAttribute("data-mpo-tipo") === E)); });
this.desenharCampos(); this.previa();
},
desenharCampos: function () {
var E = this._dlg; if (!E || !E.raiz) return;
var F = E.raiz.querySelector('[data-mpo="campos"]'), G = E.par, H = "";
y(E.tipo, G.definirPor).forEach(function (M) {
var N = M[0], O = G[N];
H += "<label><span>" + g(M[1]) + "</span>";
if (M[2] === "sel") H += '<select data-mpo-c="' + N + '">' + M[3].map(function (P) { return '<option value="' + g(P[0]) + '"' + (String(P[0]) === String(O) ? " selected" : "") + ">" + g(P[1]) + "</option>"; }).join("") + "</select>";
else if (M[2] === "cat") H += '<input data-mpo-c="' + N + '" list="mpo-dl-' + N + '" value="' + g(O) + '" autocomplete="off" spellcheck="false"><datalist id="mpo-dl-' + N + '">' + B(M[3]).map(function (P) { return '<option value="' + g(P) + '">'; }).join("") + "</datalist>";
else H += '<input data-mpo-c="' + N + '" inputmode="decimal"' + (M[4] === "ro" ? ' readonly class="mpo-ro" title="Calculado pelo sistema"' : "") + ' value="' + g(O === "" || O == null ? "" : h(O, M[2] === "int" ? 0 : 3)) + '">';
H += "</label>";
});
var I = b(), J = I && I.PRESETS && I.PRESETS["pedido-gabriel"];
if (J && E.tipo === J.tipo && !E.alvo) H = '<div class="mpo-preset" style="grid-column:1/-1"><b>' + g(J.rotulo) + ':</b> ' + J.variantes.map(function (M) { return '<button type="button" data-mpo-preset="pedido-gabriel:' + M.id + '">' + g(M.rotulo) + "</button>"; }).join(" ") +
' <button type="button" class="primary" data-mpo-preset4="pedido-gabriel">Gerar as 4 variantes</button> <button type="button" data-mpo-comparar="pedido-gabriel">Comparar as 4 variantes</button> <span class="mpo-revisao" data-mpo-revisao="pedido-gabriel" style="display:inline-block;margin-left:8px;padding:2px 8px;border-radius:4px;background:#2e7d32;color:#fff;font-weight:700">Calculado — conferir e assinar pelo responsável técnico (barras, nós, ligações e placas de base passam nas 4 variantes, NBR 8800:2008 com itens a conferir no texto; os enrijecedores da coluna ainda não estão no 3D)</span></div>' + H;
var K = this.modelosProntos();
if (K.length && !E.alvo) H = '<div class="mpo-preset" data-mpo="modelos" style="grid-column:1/-1"><b>Modelos prontos:</b> ' + K.map(function (M) { return '<button type="button" data-mpo-modelo="' + g(M.id) + '"' + (E.modelo === M.id ? ' aria-pressed="true"' : "") + ' title="' + g(M.desc) + '">' + g(M.rotulo) + "</button>"; }).join(" ") +
' <button type="button" data-mpo-dados="1" title="Endereço (vento NBR 6123), faces e telha — valem para o cálculo de qualquer tipologia">Dados da obra…</button></div>' + H;
var L = E.legado;
if (L && L.origem !== "salvo") H = '<div class="mpo-preset" data-mpo="legado" style="grid-column:1/-1">' + ({ galpao: "Galpão do modelo (assistente de galpão)", "galpao-calculo": "Galpão do modelo (Cálculo do galpão)", assistente: "Galpão salvo no Cálculo do galpão desta obra", portico: "Pórtico da biblioteca" }[L.origem] || "Salvo na obra") +
(L.n ? " — " + L.n + " peças" : "") + (L.trelicado ? ". <b>Treliçado</b>: a tela mostra a alma cheia; o modelo refeito mantém a treliça e o que mais foi definido no assistente." : ". Os dados abriram aqui; o que a tela não mostra fica como estava.") + "</div>" + H;
if (F) F.innerHTML = H;
},
usarPreset: function (E, F) { var G = this._dlg, H = b(); if (!G || !H) return false; var I = H.presetPar(E, F); if (!I) return false; G.par = H.normalizar(H.PRESETS[E].tipo, I); this.desenharCampos(); this.previa(); return true; },
gerarPreset4: function (E) {
var F = b(); if (!F) return []; var G = F.presetVariantes(E), H = [], I = this;
try { UI.fecharModal(); } catch (J) {} this._dlg = null;
G.forEach(function (J) { var K = I.criar(J.tipo, J.par, { calcular: false }); H.push({ id: J.id, ok: !!(K && K.ok !== false) }); });
k("Pedido Gabriel: " + H.filter(function (J) { return J.ok; }).length + " de " + G.length + " variantes criadas lado a lado (PD 8/6 m, com/sem solar).", "ok", 8000);
return H;
},
_comp: {},
comparar: function (E) {
var F = b(), G = a.MetalComparativo, H = this; if (!F || !G) { k("O comparativo não carregou (js/metalcomparativo.js).", "erro"); return null; }
var I = F.PRESETS[E], J = F.presetVariantes(E), K = this._comp[E] = this._comp[E] || {};
var L = a.MetalOrc, M = L && L.UI && L.UI.opcoes && L.UI.cfg ? L.UI.opcoes(L.UI.cfg()) : {};
function N() { return J.map(function (U) { return K[U.id] ? K[U.id].linha : { id: U.id, rotulo: U.rotulo, ok: false, situacao: "nao-calculou", grupos: {}, criticos: [], orcamento: { total: null, provisorios: [], semPreco: [], motivo: "calculando…" } }; }); }
var O = Date.now(), P = 0;
function Q(U, V) {
var W = '<div data-mpo="comp"><div data-mpo="comp-prog"></div><p class="muted" style="font-size:12px">' + g(U) + "</p>" + G.html(N(), {}) + "</div>";
try { UI.fecharModal(); } catch (Z) {}
UI.modal("Comparativo — " + I.rotulo, W, [{ texto: "Baixar .xlsx", classe: "primary", onClick: function () { H.compXlsx(E); } }, { texto: "Baixar HTML (PDF pelo imprimir)", onClick: function () { H.compHtml(E); } }, { texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
var X = document.querySelector('[data-mpo="comp-prog"]');
if (X && UI.progresso && P) { var Y = UI.progresso(X, { titulo: "Comparativo — " + P + " variante(s)", etapas: [{ id: "v", peso: 1 }], texto: U }); Y.etapa("v", V / P, U); if (V >= P) Y.fim(); }
}
var R = J.filter(function (U) { return !K[U.id]; }), S = 0; P = R.length;
function T() {
if (S >= R.length) { Q("Pronto: " + J.length + " variantes. Peso = eixo × massa linear (sem ligações); preço = Orçamento da estrutura, itens provisórios marcados.", P); return; }
var U = R[S]; Q("Calculando " + (S + 1) + " de " + R.length + ": " + U.rotulo + "… (cada variante leva cerca de 1 minuto)", S);
setTimeout(function () { try { K[U.id] = G.calcularVariante(E, U.id, { orcamento: M }); } catch (V) { K[U.id] = { linha: { id: U.id, rotulo: U.rotulo, ok: false, situacao: "nao-calculou", motivo: V && V.message, grupos: {}, criticos: [], orcamento: { total: null, provisorios: [], semPreco: [] } } }; } S++; setTimeout(T, 30); }, 60);
}
T();
return true;
},
compLinhas: function (E) { var F = b(), G = this._comp[E] || {}; return F.presetVariantes(E).map(function (H) { return G[H.id] && G[H.id].linha; }).filter(Boolean); },
compHtml: function (E) {
var F = a.MetalComparativo, G = b(), H = c(), I = F.documento(this.compLinhas(E), { titulo: "Comparativo — " + G.PRESETS[E].rotulo, subtitulo: "Galpão 20 m × 30 m, 6 tesouras a cada 6 m — pé-direito 6 e 8 m, com e sem estrutura solar. Vento de Castanhal-PA (NBR 6123)." });
if (H && H.baixar) H.baixar("comparativo-pedido-gabriel.html", I, "text/html"); return I;
},
compXlsx: function (E) {
var F = a.MetalComparativo, G = b(), H = c(), I = this.compLinhas(E), J = a.ExcelOrc;
if (!J || !J.ensureExcelJS) { k("O gerador de Excel não carregou.", "erro"); return; }
J.ensureExcelJS(function () { var K = F.xlsx(I, a.ExcelJS, { titulo: "Comparativo — " + G.PRESETS[E].rotulo, data: Date.now() }); K.xlsx.writeBuffer().then(function (L) { if (H && H.baixar) H.baixar("comparativo-pedido-gabriel.xlsx", L, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"); }); });
},
semear: function (E, F) {
var G = b(), H = G.normalizar(E, F), I = i(H);
if (I.definirPor !== "espacamento") I.definirPor = "numero";
if (I.ajuste !== "pontas") I.ajuste = "iguais";
return G.normalizar(E, I);
},
trocarModoPosicao: function () {
var E = this._dlg, F = b(); if (!E || !F) return;
var G = this.ler();
if (G.definirPor === "espacamento" && !(f(G.espacamentoDesejado, 0) > 0)) G.espacamentoDesejado = E.par.espacamento || G.espacamento;
E.par = F.normalizar(E.tipo, G); this.desenharCampos(); this.previa();
var H = E.raiz && E.raiz.querySelector('[data-mpo-c="definirPor"]'); if (H) H.focus();
},
aplicarPosicao: function (E) {
var F = this._dlg, G = b(); if (!F || !G) return;
var H = this.ler(), I = String(E).split(":");
H.definirPor = "espacamento";
if (I[0] === "esp") { H.espacamentoDesejado = f(I[1], H.espacamentoDesejado); H.ajuste = "iguais"; }
else if (I[0] === "pontas") H.ajuste = "pontas";
else H.ajuste = "iguais";
F.par = G.normalizar(F.tipo, H); this.desenharCampos(); this.previa();
},
ajuda: function (E) {
var F = this._dlg; if (!F || !F.raiz) return false;
var G = a.MetalPorticosAjuda, H = F.raiz.querySelector('[data-mpo="ajuda"]'), I = F.raiz.querySelector('[data-mpo="lado-resumo"]'); if (!H || !I) return false;
if (!E || !G) { H.hidden = true; H.innerHTML = ""; I.hidden = false; return true; }
var J = F.raiz.querySelector('[data-mpo-c="' + E + '"]'), K = E, L = F.raiz.querySelector('[data-mpo-c="definirPor"]');
y(F.tipo, L ? L.value : F.par.definirPor).forEach(function (N) { if (N[0] === E) K = N[1]; });
var M = J ? (J.tagName === "SELECT" ? (J.options[J.selectedIndex] ? J.options[J.selectedIndex].text : "") : J.value) : "";
H.innerHTML = G.cartao(E, { rotulo: K, valor: M }); H.hidden = false; I.hidden = true; return true;
},
ler: function () {
var E = this._dlg; if (!E) return null;
var F = i(E.par), G = E.raiz; if (!G) return F;
var H = G.querySelector('[data-mpo-c="definirPor"]');
y(E.tipo, H ? H.value : F.definirPor).forEach(function (I) {
var J = G.querySelector('[data-mpo-c="' + I[0] + '"]'); if (!J) return;
if (I[2] === "sel" || I[2] === "cat") F[I[0]] = String(J.value).trim();
else { var K = String(J.value).trim(); if (K === "" && /^(rodaMax|rodaMin|rodaTransv|forcaLong|qInformado)$/.test(I[0])) F[I[0]] = ""; else { var L = f(K, NaN); if (isFinite(L)) F[I[0]] = L; } }
});
if (F.aguas != null) F.aguas = f(F.aguas, 2);
return F;
},
previa: function () {
var E = this._dlg, F = b(); if (!E || !F || !E.raiz || !E.raiz.isConnected) return null;
var G = this.ler(), H = F.TIPOS[E.tipo], I = function (N) { return E.raiz.querySelector('[data-mpo="' + N + '"]'); };
var J = F.validar(E.tipo, G), K = J ? null : F.modelo(E.tipo, G);
I("previa").innerHTML = F.esquema(E.tipo, G, { w: 320, h: 170 }) + (J ? "" : F.esquemaPlanta(E.tipo, G, { w: 320, h: 78 }));
var L = J ? null : F.normalizar(E.tipo, G);
I("posic").innerHTML = L ? this.htmlPosicoes(L, H) : "";
if (L) ["nPorticos", "espacamento"].forEach(function (N) { var O = E.raiz.querySelector('[data-mpo="campos"] input.mpo-ro[data-mpo-c="' + N + '"]'); if (O && L[N] != null) O.value = h(L[N], N === "nPorticos" ? 0 : 3); });
I("motor").innerHTML = "<b>Cálculo:</b> " + (H.motor === "galpao" ? "motor do galpão (pórtico, terças, travessas, vento da NBR 6123, ligações e placas de base) — abre o Cálculo do galpão" : "estrutura desenhada (todas as barras, envoltório e vento da NBR 6123) — abre o Cálculo da estrutura desenhada");
var M = (H.naoVerifica || []).slice();
if (E.tipo === "multivao" && G.cobertura !== "geminada") M = [];
if (E.tipo === "ponte" && f(G.rodaMax, 0) > 0) M = M.filter(function (N) { return !/sem as cargas/.test(N); });
I("nv").innerHTML = M.map(function (N) { return "<li>Não verificado: " + g(N) + "</li>"; }).join("");
I("erro").textContent = J || "";
I("resumo").textContent = K && K.ok ? K.resumo : "";
I("avisos").innerHTML = K && K.ok ? K.avisos.concat(K.decisoes).slice(0, 5).map(function (N) { return "<li>" + g(N) + "</li>"; }).join("") : "";
E.parLido = G;
return K;
},
htmlPosicoes: function (E, F) {
var G = b(), H = E && E.posicoesInfo; if (!H) return "";
var I = "<p><b>Pórticos:</b> " + g(H.explicacao) + "</p>";
if (E.definirPor === "espacamento") {
var J = f(E.espacamentoDesejado, E.espacamento), K = Math.abs(E.comprimento / J - Math.round(E.comprimento / J)) < 1e-9;
(H.sugestoes || []).forEach(function (M) { I += '<button type="button" data-mpo-pos="esp:' + M.v + '">Usar ' + h(M.v, 2) + " (" + M.m + " vãos)</button>"; });
if (!K && F && F.motor !== "galpao") {
var L = G.posicoesPorticos(E.comprimento, { modo: "espacamento", s: J, ajuste: "pontas" });
if (L.ok && L.pontas) {
if (E.ajuste === "pontas") I += '<button type="button" data-mpo-pos="iguais">Voltar a vãos todos iguais</button>';
else I += '<button type="button" data-mpo-pos="pontas">Manter ' + h(J, 2) + " e ajustar os vãos das pontas</button>";
I += '<p class="mpo-pos-r">' + L.pontas.internos + " vãos de " + h(J, 2) + " + 2 vãos de pontas de " + h(L.pontas.ponta, 3) + " m (" + L.n + " pórticos)" + (L.pontas.juntou ? " — ponta menor que metade do espaçamento, juntada ao vão vizinho" : "") + ".</p>";
}
} else if (!K && F && F.motor === "galpao") I += '<p class="mpo-pos-r">Neste tipo o motor do galpão só faz vãos iguais.</p>';
}
return I;
},
_confirmar: function (E, F) {
var G = this._dlg, H = b(); if (!G || !H) return false;
var I = this.ler(), J = H.validar(G.tipo, I);
if (J) { var K = G.raiz && G.raiz.querySelector('[data-mpo="erro"]'); if (K) K.textContent = J; return false; }
this._ultimoPar = this._ultimoPar || {}; this._ultimoPar[G.tipo] = i(I); this._ultimo = { tipo: G.tipo };
UI.fecharModal();
var L = G.tipo, M = F ? G.alvo : null, N = F ? G.galpaoAlvo : null, O = G.modelo ? "modelo:" + G.modelo : (G.legado ? G.legado.origem : "entrada"); this._dlg = null;
if (!N) { delete I._legadoBIM; delete I._legadoMapa; }
var P = l({ titulo: "Galpão / pórtico", etapas: [{ id: "g", peso: 1, rotulo: "Gerando as peças no modelo" }], texto: "Gerando " + H.TIPOS[L].rotulo });
try {
if (P) P.etapa("g", 0.2, "Gerando " + H.TIPOS[L].rotulo);
var Q = this.criar(L, I, { calcular: E, alvo: M, galpaoAlvo: N });
if (Q && Q.ok !== false && H.salvarPortico) { var R = i(I); delete R._legadoBIM; delete R._legadoMapa; H.salvarPortico(this.obraId(), { tipo: L, par: R, origem: O }, a.localStorage); }
return Q;
} finally { if (P) P.fim(); }
},
criar: function (E, F, G) {
G = G || {};
var H = b(), I = c(), J = this; if (!H || !I) { k("O modelador da metálica não carregou.", "erro"); return null; }
var K = H.TIPOS[E], L = H.normalizar(E, F);
if (K.motor === "galpao") {
var M = i(L); delete M._legadoBIM; delete M._legadoMapa;
var N = I.gerarGalpao(H.parGalpaoBIM(E, L), { substituir: G.galpaoAlvo ? G.galpaoAlvo.id : null, porticoTipo: E, porticoPar: M, doCalculo: !!L._legadoBIM });
if (!N || !N.ok) return N;
this.ultimo = { tipo: E, motor: "galpao", galpaoId: N.galpaoId, resumo: N.resumo };
if (G.calcular && a.MetalCalcUI && MetalCalcUI.preparar) {
var O = (N.avisos || []).length + (N.avisosLigacoes || []).length;
if (O) { try { UI.fecharModal(); } catch (W) {} k(N.resumo + ' — ' + O + ' aviso(s) do modelador: Ligações › Conferir furos lista cada um.', 'aviso', 9000); }
MetalCalcUI.preparar({ geometria: { vao: L.vao, comprimento: L.comprimento, espacamento: L.espacamento, peDireito: L.peDireito, inclinacaoPct: L.inclinacao, aguas: L.aguas, base: L.base }, fechamento: L.fechamento, contraventamento: L.contraventamento, galpaoId: N.galpaoId, modelo: null });
MetalCalcUI.abrir(99);
try { MetalCalcUI.calcular(); } catch (W) {}
}
return N;
}
var P = H.gerar(E, L, function () { return J.novoId(); }, { ligDim: G.ligDim || null, porticoId: G.alvo ? G.alvo.id : null, edicoes: G.alvo && a.MetalElemento ? a.MetalElemento.edicoesDe(this.caixas(), G.alvo.id) : null });
if (!P.ok) { k(K.rotulo + ": " + P.motivo, "aviso", 9000); m(P.motivo); return P; }
if (G.alvo) { P.op.ops = G.alvo.pecas.map(function (W) { return { op: "apagar", id: W }; }).concat(P.op.ops); P.op.pedido = "Atualizar o pórtico (" + G.alvo.n + " peças refeitas)"; }
if (!I.enviar(P.op)) { k("O editor recusou o pórtico.", "erro"); P.ok = false; return P; }
this.ultimo = { tipo: E, motor: "livre", porticoId: P.porticoId, resumo: P.resumo, n: P.pecas.length, naoVerificados: P.naoVerificados };
var Q = (G.alvo ? "Pórtico atualizado no lugar — " : "") + P.resumo + " Ctrl+Z desfaz.";
m(Q); k(Q, "ok", 9000);
try { var R = a.MetalProntasUI; if (R && R.enquadrar) { var S = {}; P.pecas.forEach(function (W) { S[W.id] = W; }); R.enquadrar({ finais: S }); } } catch (W) {}
if (!G.calcular && !G.alvo && a.MetalCalcLivreUI && MetalCalcLivreUI.preparar) {
try { var T = H.presetLivre(E, L, P, this.caixas()); if (L.vento) { T.vento = {}; Object.keys(L.vento).forEach(function (W) { T.vento[W] = L.vento[W]; }); T.vento.ativo = true; } MetalCalcLivreUI.preparar(T); } catch (W) {}
}
if (G.calcular && a.MetalCalcLivreUI && MetalCalcLivreUI.preparar) {
var U = H.presetLivre(E, L, P, this.caixas());
var V = L.vento || this._ventoDaObra();
if (V) { U.vento = {}; Object.keys(V).forEach(function (W) { U.vento[W] = V[W]; }); U.vento.ativo = true; }
MetalCalcLivreUI.preparar(U);
MetalCalcLivreUI.abrir(3);
try { MetalCalcLivreUI.calcular(); } catch (W) {}
}
return P;
}
};
a.MetalPorticosUI = D;
})(typeof window !== "undefined" ? window : this);
