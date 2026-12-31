/*RA:30544b22b92e531601563079c126f06b:b91d27337a9b4ba33c56fb615040387b*/
(function (a) {
"use strict";
var b = "met-pronta-colocar";
function c() { return a.MetalProntas || null; }
function d() { return a.BIM || null; }
function e() { return a.BimPrecisao || null; }
function f() { return a.BimPlano || null; }
function g() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (K) { return false; } }
function h(K, L) { if (K == null || K === "") return L; var M = Number(String(K).replace(",", ".")); return isFinite(M) ? M : L; }
function i(K) { return String(K == null ? "" : K).replace(/[&<>"]/g, function (L) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[L]; }); }
function j(K, L) { L = L == null ? 2 : L; return (Math.round(h(K, 0) * Math.pow(10, L)) / Math.pow(10, L)).toFixed(L).replace(".", ","); }
function k(K) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(K); } catch (L) {} }
function l(K, L, M) { try { if (a.UI && a.UI.toast) a.UI.toast(K, L || "info", M || 6000); } catch (N) {} }
function m(K, L) { try { var M = a.getComputedStyle(a.document.documentElement).getPropertyValue(K).trim(); if (M) return M; } catch (N) {} return L; }
function n(K) { return K == null ? K : JSON.parse(JSON.stringify(K)); }
var o = '<p class="muted mpr-nota" data-mpr="nao-calculo">Modelagem — <b>não é cálculo estrutural</b>. Os perfis vêm de <b>partida</b> (editáveis); quem garante é o projeto. O mezanino sai pronto para Cálculo › Estrutura desenhada.</p>';
var p = '<p class="muted mpr-nota" data-mpr="com-calculo">Verificação de <b>norma</b> (NR-12, NBR 9050, NPT/IT de saída de emergência, NBR 14718, NBR 6120) e <b>dimensionamento simplificado</b> das peças principais (NBR 8800) — o que não foi verificado aparece. Memorial completo em <b>Acessos › Verificar acesso</b>.</p>';
function q(K) { var L = a.MetalProntas, M = L && L.TIPOS[K]; if (!M) return "ponto"; if (K === "mezanino") return "retangulo"; return M.modo || (M.cliques === 2 ? "retangulo" : "ponto"); }
var r = {};
function s(K) { return K ? (K.modo || q(K.tipo)) : null; }
var t = { retangulo: "Posicionar (2 cliques)", linha: "Posicionar (começo e fim)", polilinha: "Posicionar (cliques; Enter fecha)", contorno: "Contorno (cliques; Enter fecha)", ponto: "Posicionar no modelo" };
function u(K, L, M) {
try { var N = a.MetalEscadaLinhaUI; if (N && N.resolverPar) L = N.resolverPar(K, L, M); } catch (P) {}
try { var O = a.MetalComponenteUI; if (O && O.resolverPar && M === "criar") L = O.resolverPar(K, L, M); } catch (P) {}
return L;
}
function v(K, L) { var M = a.MetalProntas, N = M && M.TIPOS[K]; return !!(a.AcoAcessos && a.MetalAcessos && N && (N.calcula || (K === "escada" && L && L.norma))); }
var w = {};
var x = { qInformado: "superficie", usoGuarda: "linear", usoPiso: "superficie" };
var y = [
{ id: "met-pronta-trelica", tipo: "trelica", rotulo: "Treliça\nplana", icone: "telhado", grande: true, dica: "Treliça Howe, Pratt ou Warren, banzos paralelos, trapezoidal ou triangular: vão, altura e painéis; cantoneira simples ou dupla, U ou tubo; nós com chapa gusset. Clique onde fica o apoio." },
{ id: "met-pronta-escada", tipo: "escada", rotulo: "Escada\nmetálica", icone: "niveis", grande: true, dica: "Escada reta, em L, em U ou caracol: longarinas, degraus em chapa xadrez ou grade, espelho, patamar, guarda-corpo e corrimão. Degrau por Blondel (2e + p de 63 a 64 cm). Clique no pé da escada." },
{ id: "met-pronta-mezanino", tipo: "mezanino", rotulo: "Mezanino /\nplataforma", icone: "laje", grande: true, dica: "Mezanino por dois cantos: vãos nas duas direções, vigas principais e secundárias, pilares com placa de base, piso (grade, chapa xadrez ou steel deck) e guarda-corpo nas bordas livres. Sai pronto para o cálculo da estrutura desenhada." },
{ id: "met-pronta-rolamento", tipo: "rolamento", rotulo: "Viga de\nrolamento", icone: "guindaste", grande: true, dica: "Selecione os pilares da fila: viga de rolamento, trilho e consoles soldados nos pilares; clique do lado da ponte. Só a geometria — o cálculo da ponte rolante não entra." },
{ id: "met-pronta-rack", tipo: "rack", rotulo: "Rack de\ntubulação", icone: "grade", grande: true, dica: "Pipe rack: pórticos repetidos com N níveis de travessa, longarinas e contraventamento longitudinal. Clique no 1º pilar." },
{ id: "met-pronta-skid", tipo: "skid", rotulo: "Base de\nequipamento", icone: "bloco", grande: true, dica: "Skid: quadro de perfis U, travessas debaixo das linhas de furos, chapa de piso e os pontos de fixação nas medidas do equipamento. Clique no canto." },
{ id: "met-pronta-editar", rotulo: "Editar peça\npronta", icone: "editar", grande: true, dica: "Selecione uma peça de uma peça pronta (treliça, escada, mezanino…): o diálogo abre com os dados dela e refaz no lugar, num Ctrl+Z só." }
];
var z = {}; y.forEach(function (K) { if (K.tipo) z[K.tipo] = K.id; });
var A = { tGusset: 1, tDegrau: 1, tEspelho: 1, tLongarina: 1, tPiso: 1, tChapa: 1, trilhoB: 1, trilhoH: 1 };
function B(K) {
var L = ["giro", "Giro do conjunto (°)", "num"];
if (K === "trelica") return [
["tipo", "Tipo", "sel", [["pratt", "Pratt (diagonais descem para o meio)"], ["howe", "Howe (diagonais sobem para o meio)"], ["warren", "Warren"], ["warren-montantes", "Warren com montantes"]]],
["forma", "Banzos", "sel", [["paralelos", "Paralelos"], ["trapezoidal", "Trapezoidal (cobertura)"], ["triangular", "Triangular (cobertura)"]]],
["vao", "Vão (m)", "num"], ["altura", "Altura no meio (m)", "num"], ["alturaApoio", "Altura no apoio — trapezoidal (m)", "num"], ["paineis", "Nº de painéis", "int"],
["arranjo", "Arranjo das barras", "sel", [["simples", "Simples (L, U ou tubo)"], ["dupla", "Cantoneira dupla (2L)"]]],
["banzo", "Perfil dos banzos", "cat", ["L", "C", "HSSR", "HSSC"]], ["diagonal", "Perfil das diagonais", "cat", ["L", "C", "HSSR", "HSSC"]], ["montante", "Perfil dos montantes", "cat", ["L", "C", "HSSR", "HSSC"]],
["ligacoes", "Chapa gusset nos nós", "check"], ["tGusset", "Espessura da gusset (mm)", "mm"], ["parafuso", "Parafuso", "par"], ["parafusos", "Parafusos por barra", "int"], L];
if (K === "escada") return [
["norma", "Norma do acesso", "sel", [["", "Sem norma de acesso (degrau pela regra abaixo)"], ["nr12", "Industrial — NR-12 (20° a 45°)"], ["nr12-ingreme", "Industrial íngreme — NR-12 (45° a 75°)"], ["nbr9050", "Rota acessível — NBR 9050"], ["emergencia", "Saída de emergência — IT do Corpo de Bombeiros"]]],
["forma", "Forma", "sel", [["reta", "Reta"], ["patamares", "Reta com patamares (descanso pela norma)"], ["L", "Em L (patamar de canto)"], ["U", "Em U (patamar de meia-volta)"], ["caracol", "Caracol"]]],
["desnivel", "Desnível (m)", "num"], ["largura", "Largura do lance (m)", "num"],
["regra", "Degrau (sem norma de acesso)", "sel", [["blondel", "Blondel: 2e + p de 63 a 64 cm"], ["tipo", "Espelho até 18 cm, piso mín. 27,5 cm"]]],
["lanceMax", "Altura máx. por lance — com patamares (m; 0 = a da norma)", "num"], ["patamarComp", "Comprimento do patamar (m; 0 = o da norma)", "num"], ["patamarTopo", "Patamar superior — reta (m; 0 = sem)", "num"], ["apoioBase", "Chapa de apoio no pé das longarinas", "check"],
["rodape", "Rodapé (NR-12: 0,20 m)", "check"], ["paredeLados", "Lados encostados em parede (0, 1 ou 2)", "int"],
["usoGuarda", "Força no guarda-corpo (NBR 6120, Tabela 12)", "sel", D], ["usoPiso", "Sobrecarga (NBR 6120, Tabela 10)", "sel", E],
["fixPe", "Fixação no pé", "sel", C], ["fixTopo", "Fixação no topo", "sel", C],
["concPeEsp", "Concreto no pé: espessura (m; 0 = do modelo)", "num"], ["concPeFck", "Concreto no pé: fck (MPa; 0 = do modelo — sem fck a ancoragem do chumbador fica A CONFIRMAR)", "num"], ["concTopoEsp", "Concreto no topo: espessura (m; 0 = do modelo)", "num"], ["concTopoFck", "Concreto no topo: fck (MPa; 0 = do modelo — sem fck a ancoragem fica A CONFIRMAR)", "num"],
["concPeBorda", "Concreto no pé: distância até a borda (m; 0 = do contorno da laje desenhada)", "num"], ["concTopoBorda", "Concreto no topo: distância até a borda (m; 0 = do contorno)", "num"],
["sentidoLinha", "Por linha: o 1º clique é", "sel", [["desce", "O TOPO (borda do piso de cima) — a escada desce"], ["sobe", "O PÉ — a escada sobe"]]], ["alturaDoModelo", "Por linha: ler a altura do piso/laje de chegada (senão o desnível acima)", "check"], ["abrirPiso", "Por linha: abrir o piso/laje de chegada (com guarda-corpo)", "check"],
["virar", "Virada (L e U)", "sel", [["esquerda", "Para a esquerda"], ["direita", "Para a direita"]]], ["vao", "Poço entre os lances — U (m)", "num"],
["longarinaTipo", "Longarina", "sel", [["perfil", "Perfil U"], ["chapa", "Chapa"]]], ["longarina", "Perfil da longarina", "cat", ["C", "GERDAU-U", "UE"]],
["hLongarina", "Altura da longarina em chapa (m)", "num"], ["tLongarina", "Espessura da longarina em chapa (mm)", "mm"],
["degrau", "Degrau", "sel", [["xadrez", "Chapa xadrez"], ["dobrada", "Chapa dobrada (bocel na frente e dobra atrás)"], ["grade", "Grade (piso gradeado)"]]], ["tDegrau", "Espessura da chapa xadrez (mm)", "mm"], ["abaDegrau", "Chapa dobrada: aba das dobras (m)", "num"], ["espelho", "Espelho (chapa)", "check"],
["nPatamares", "Patamares intermediários — com patamares (0 = os da norma)", "int"], ["anguloMin", "Escada de navio: ângulo mínimo (°; 0 = o da norma)", "num"],
["preenchimento", "Guarda-corpo: preenchimento", "sel", [["travessas", "Travessas"], ["barras", "Barras verticais (vão ≤ 11 cm)"]]], ["vaoBarras", "Barras: vão livre máximo (m)", "num"], ["publico", "Uso público (vão-luz ≤ 0,11 m)", "check"],
["guarda", "Guarda-corpo", "sel", [["dois", "Nos dois lados"], ["um", "Só do lado de fora"], ["nenhum", "Nenhum"]]], ["montante", "Montante do guarda-corpo", "cat", ["HSSC", "HSSR"]], ["corrimao", "Corrimão", "cat", ["HSSC", "HSSR"]],
["raio", "Caracol: raio externo (m)", "num"], ["mastro", "Caracol: mastro", "cat", ["HSSC"]], ["raioLinha", "Caracol: raio da linha de percurso (m)", "num"],
["sentido", "Caracol: sobe girando", "sel", [["anti-horario", "Anti-horário"], ["horario", "Horário"]]], L];
if (w[K]) return w[K].concat(K === "plataforma" || K === "piso" ? [] : [L]);
if (K === "mezanino") return [
["Lx", "Comprimento em X (m) — ou 2 cliques", "num"], ["Lz", "Largura em Z (m) — ou 2 cliques", "num"], ["vaosX", "Vãos entre pilares em X", "int"], ["vaosZ", "Vãos entre pilares em Z", "int"],
["altura", "Altura do piso — topo do aço (m)", "num"], ["direcao", "Vigas principais", "sel", [["x", "Ao longo de X"], ["z", "Ao longo de Z"]]], ["espSec", "Espaçamento máx. das secundárias (m)", "num"],
["principal", "Perfil das principais", "cat", ["W", "GERDAU"]], ["secundaria", "Perfil das secundárias", "cat", ["W", "GERDAU", "C"]], ["pilar", "Perfil dos pilares", "cat", ["W", "GERDAU", "HSSR"]],
["piso", "Piso", "sel", [["xadrez", "Chapa xadrez"], ["grade", "Grade (piso gradeado)"], ["deck", "Steel deck"], ["nenhum", "Sem piso"]]], ["tPiso", "Espessura da chapa xadrez (mm)", "mm"],
["frente", "Guarda-corpo na frente (Z mínimo)", "check"], ["fundo", "Guarda-corpo no fundo (Z máximo)", "check"], ["esquerda", "Guarda-corpo à esquerda (X mínimo)", "check"], ["direita", "Guarda-corpo à direita (X máximo)", "check"],
["contraventar", "Contraventamento em X nos vãos de canto", "check"], ["contravento", "Perfil do contraventamento", "cat", ["L", "BR"]], ["placaBase", "Placa de base nos pilares", "check"],
["contraventoPlano", "Contraventamento no plano do piso (X horizontal)", "check"],
["abertura", "Abertura no guarda-corpo (chegada da escada)", "sel", [["", "Sem abertura"], ["frente", "Na frente (Z mínimo)"], ["fundo", "No fundo (Z máximo)"], ["esquerda", "À esquerda (X mínimo)"], ["direita", "À direita (X máximo)"]]],
["aberturaPos", "Posição da abertura ao longo da borda (0 a 1)", "num"], ["aberturaLarg", "Largura da abertura (m)", "num"], L];
if (K === "rolamento") return [
["cotaTrilho", "Cota do topo do trilho (m; 0 = 30 cm abaixo do topo do pilar)", "num"], ["excentricidade", "Do eixo dos pilares ao eixo do trilho (m)", "num"],
["viga", "Perfil da viga de rolamento", "cat", ["W", "GERDAU"]], ["console", "Perfil do console", "cat", ["W", "GERDAU"]],
["trilhoB", "Trilho: largura (mm)", "mm"], ["trilhoH", "Trilho: altura (mm)", "mm"],
["capacidade", "Capacidade da ponte (t) — só dado", "num"], ["vaoPonte", "Vão da ponte (m) — só dado", "num"]];
if (K === "rack") return [
["porticos", "Nº de pórticos", "int"], ["espacamento", "Espaçamento dos pórticos (m)", "num"], ["largura", "Largura do pórtico (m)", "num"], ["niveis", "Níveis das travessas (m): 3; 4,5", "txt"],
["pilar", "Perfil dos pilares", "cat", ["W", "GERDAU", "HSSR"]], ["travessa", "Perfil das travessas", "cat", ["W", "GERDAU", "C"]],
["longarinas", "Longarinas entre os pórticos", "check"], ["longarina", "Perfil das longarinas", "cat", ["W", "GERDAU", "C"]],
["contraventados", "Contraventamento longitudinal", "sel", [["extremos", "Nos vãos das pontas"], ["todos", "Em todos os vãos"], ["nenhum", "Nenhum"]]], ["contravento", "Perfil do contraventamento", "cat", ["L"]],
["placaBase", "Placa de base nos pilares", "check"], L];
if (K === "skid") return [
["comprimento", "Comprimento do equipamento (m)", "num"], ["largura", "Largura do equipamento (m)", "num"], ["folga", "A base passa do equipamento (m, cada lado)", "num"],
["perfil", "Perfil do quadro (U)", "cat", ["C", "GERDAU-U", "UE"]], ["travessa", "Perfil das travessas", "cat", ["C", "GERDAU-U", "UE", "W"]], ["espTravessas", "Espaçamento máx. das travessas (m)", "num"],
["chapa", "Chapa de piso", "check"], ["tChapa", "Espessura da chapa (mm)", "mm"], ["pontos", "Pontos de fixação", "sel", [["4", "4 furos"], ["6", "6 furos"], ["0", "Nenhum"]]],
["entreFurosX", "Entre-furos no comprimento (m)", "num"], ["entreFurosZ", "Entre-furos na largura (m)", "num"], ["parafuso", "Parafuso do equipamento", "par"], L];
return [];
}
var C = [["", "Sem fixação configurada"], ["auto", "Automática pelo que está embaixo/em cima"], ["ancorada", "ANCORADA — placa de base + chumbadores (concreto)"], ["parafusada", "PARAFUSADA — chapa + parafusos (aço)"], ["soldada", "SOLDADA — no aço onde toca"], ["apoiada", "APOIADA — apoio simples (no topo: pés de apoio)"]];
var D = [["industrial", "2,0 kN/m — atividade industrial (padrão, NBR 6120 Tabela 12)"], ["manutencao", "0,4 kN/m — SÓ passarela declarada de inspeção e manutenção"], ["sem-publico", "1,0 kN/m — uso NÃO industrial sem acesso público"], ["publico", "1,0 kN/m — uso NÃO industrial com acesso público"], ["fluxo-paralelo", "2,0 kN/m — fluxo de público, paralela"], ["fluxo-perpendicular", "3,0 kN/m — fluxo de público, perpendicular"], ["emergencia", "1,0 kN/m a 1,1 m — escada de emergência em edifícios (NBR 6120, Tabela 12)"]];
var E = [["escada-sem-publico", "2,5 kN/m² — escadas e passarelas sem acesso público"], ["escada-publico", "3,0 kN/m² — escadas e passarelas com acesso público"], ["area-tecnica", "3,0 kN/m² — área técnica"], ["informado", "Valor do projeto (informar)"]];
var F = {};
function G(K) {
var L = K.join("-"); if (F[L]) return F[L];
var M = a.PerfisAco, N = a.MetalCriar, O = [];
if (M) K.forEach(function (P) { (M.listar(P) || []).forEach(function (Q) { if (!N || N.perfilCat(Q)) O.push(Q); }); });
F[L] = O; return O;
}
function H() { var K = a.BimMetalNorma; return K ? K.PARAFUSOS.map(function (L) { return [L.id, L.id + (L.sistema === "POL" ? " (pol.)" : "")]; }) : [["M16", "M16"]]; }
function I() {
if (typeof document === "undefined" || document.getElementById("mpr-css")) return;
var K = document.createElement("style"); K.id = "mpr-css";
K.textContent = ".mpr-dlg{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:14px;align-items:start}" +
".mpr-campos{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px 12px;max-height:62vh;overflow:auto;padding-right:4px}" +
".mpr-campos label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--texto)}.mpr-campos label.mpr-ck{flex-direction:row;align-items:center;gap:6px}" +
".mpr-campos input:not([type=checkbox]),.mpr-campos select{min-height:30px}" +
".mpr-lado{display:flex;flex-direction:column;gap:8px}.mpr-prev{border:1px solid var(--linha);border-radius:8px;background:var(--surface);padding:6px}" +
".mpr-esq{width:100%;height:auto;display:block}.mpr-esq-barra{stroke:var(--aco);stroke-width:1.3}.mpr-esq-chapa{stroke:var(--texto-fraco);stroke-width:.6}.mpr-esq-guarda{stroke:var(--amarelo);stroke-width:.8}" +
".mpr-esq-rot{fill:var(--texto-fraco);font-size:9px;font-family:inherit}" +
".mpr-res{font-size:12px;color:var(--texto);margin:0}.mpr-av{font-size:11px;color:var(--texto-fraco);margin:0;padding-left:16px;max-height:120px;overflow:auto}" +
".mpr-erro{font-size:12px;color:var(--vermelho);margin:0;min-height:1.2em}.mpr-nota{font-size:11px;margin:0}" +
".mpr-conf-res{font-size:12px;margin:0 0 4px;font-weight:600}.mpr-conf-res.ok{color:var(--verde)}.mpr-conf-res.falha{color:var(--vermelho)}" +
".mpr-escopo{font-size:11px;color:var(--texto-fraco);margin:0 0 6px}.mpr-escopo summary{cursor:pointer;color:var(--texto)}.mpr-escopo p{margin:3px 0}" +
".mpr-conf-lista{font-size:11px;margin:0 0 6px;padding-left:16px;max-height:150px;overflow:auto;color:var(--texto)}.mpr-conf-lista li.falha{color:var(--vermelho)}.mpr-conf-lista li.rec{color:var(--amarelo)}" +
"@media (max-width:760px){.mpr-dlg{grid-template-columns:1fr}.mpr-campos{max-height:none}}";
document.head.appendChild(K);
}
var J = {
SUB: b, COMANDOS: y, _n: 0, ultimo: null, USO_GUARDA: D, USO_PISO: E, modoDe: q,
registrarCampos: function (K, L) { if (K && Array.isArray(L)) w[K] = L; return true; },
ids: function () { return y.map(function (K) { return K.id; }); },
querEixos: function (K) { return K === b; },
novoId: function () { var K = a.BimMetalUI; if (K && K.novoId) return K.novoId(); this._n++; return "mpr-" + Date.now().toString(36) + "-" + this._n; },
estado: function () { var K = d(), L = K && K.editarEstado ? K.editarEstado() : null; return L ? L.estado : null; },
caixas: function () { var K = this.estado(); return (K && K.caixas) || []; },
selecao: function () { var K = a.BimMetalUI; return K && K.selecao ? K.selecao() : []; },
selCaixas: function () { var K = this.selecao().map(String), L = {}; this.caixas().forEach(function (M) { L[String(M.id)] = M; }); return K.map(function (M) { return L[M]; }).filter(Boolean); },
prontas: function () { var K = this.estado(); return c() ? c().prontas(this.caixas(), (K && K.familias) || []) : []; },
pronta: function (K) { return this.prontas().filter(function (L) { return L.id === String(K); })[0] || null; },
prontaSelecionada: function () { var K = this.selCaixas().filter(function (L) { return L.pronta; })[0]; return K ? this.pronta(K.pronta) : null; },
registrar: function (K) {
if (!g() || !c()) return false;
var L = this;
y.forEach(function (O) {
K[O.id] = function () { try { if (O.tipo) L.comando(O.tipo); else L.editar(); } catch (P) { l("Peças prontas: " + (P && P.message ? P.message : P), "erro", 8000); } return true; };
});
try { var M = a.BimBarraOpcoes; if (M && M.declarar) M.declarar(b, { rotulo: "Peça pronta", traco: false }); } catch (O) {}
try {
var N = a.DicaRica;
if (N && N.item && N.registrar) c().ORDEM.forEach(function (O) { N.item("pronta-" + O, c().dica(O)); N.registrar(z[O], "pronta-" + O); });
} catch (O) {}
return true;
},
comando: function (K) {
var L = this.prontaSelecionada();
if (L && L.tipo === K && L.info && L.info.par) return this.dialogo(K, { alvo: L });
if (K === "rolamento") {
var M = this.pilaresSel();
if (M.length < 2) { var N = "Viga de rolamento: selecione os PILARES de aço da fila (2 ou mais, Ctrl soma à seleção) e chame de novo."; k(N); l(N, "aviso", 8000); return false; }
}
return this.dialogo(K, {});
},
pilaresSel: function () {
var K = c(); return this.selCaixas().filter(function (L) { return K && K.lerPilar(L); });
},
editar: function () {
var K = this.prontaSelecionada();
if (!K || !K.info || !K.info.par) { var L = "Editar peça pronta: selecione uma peça de uma treliça, escada, mezanino, viga de rolamento, rack ou base de equipamento criada pelas Peças prontas."; k(L); l(L, "aviso", 8000); return false; }
return this.dialogo(K.tipo, { alvo: K });
},
_dlg: null,
dialogo: function (K, L) {
var M = c(); if (!M || !a.UI) return false;
I();
L = L || {};
if (K === "andaime" && L.alvo && !L.direto) { try { var N = a.AndaimeUI; if (N && N.abrirPainel && N.abrirPainel(L.alvo.id)) return true; } catch ($) {} }
var O = this, P = L.alvo || null, Q = M.TIPOS[K];
var R = P ? M.parParaRefazer(P) : (L.par ? (function () { var $ = M.padrao(K); Object.keys(L.par).forEach(function (aa) { $[aa] = n(L.par[aa]); }); return $; })() : (this._ultimoPar && this._ultimoPar[K] ? n(this._ultimoPar[K]) : M.padrao(K)));
if (!P && K !== "rolamento") { var S = this.cota(); R.y0 = S; }
var T = B(K), U = '<div class="mpr-dlg" data-modal-largo data-mpr="dlg" data-mpr-tipo="' + K + '"><div class="mpr-campos">';
T.forEach(function ($) {
var aa = $[0], ba = R[aa], ca = $[2] === "check";
U += '<label' + (ca ? ' class="mpr-ck"' : "") + '>' + (ca ? "" : "<span>" + i($[1]) + "</span>");
if ($[2] === "sel" || $[2] === "par") { var da = $[2] === "par" ? H() : $[3]; U += '<select data-mpr-c="' + aa + '"' + (x[aa] ? ' data-grandeza="' + x[aa] + '"' : "") + '>' + da.map(function (ea) { return '<option value="' + i(ea[0]) + '"' + (String(ea[0]) === String(ba) ? " selected" : "") + ">" + i(ea[1]) + "</option>"; }).join("") + "</select>"; }
else if ($[2] === "cat") U += '<input data-mpr-c="' + aa + '" list="mpr-dl-' + aa + '" value="' + i(ba) + '" autocomplete="off" spellcheck="false"><datalist id="mpr-dl-' + aa + '">' + G($[3]).map(function (ea) { return '<option value="' + i(ea) + '">'; }).join("") + "</datalist>";
else if (ca) U += '<input type="checkbox" data-mpr-c="' + aa + '"' + (ba ? " checked" : "") + "><span>" + i($[1]) + "</span>";
else U += '<input data-mpr-c="' + aa + '"' + (x[aa] ? ' data-grandeza="' + x[aa] + '"' : "") + ' value="' + i(A[aa] ? j(h(ba, 0) * 1000, 2) : ($[2] === "txt" ? ba : j(ba, $[2] === "int" ? 0 : 3))) + '"' + ($[2] === "txt" ? "" : ' inputmode="decimal"') + ">";
U += "</label>";
});
if (K !== "rolamento") {
U += '<label><span>Ponto X (m)</span><input data-mpr-c="x0" inputmode="decimal" value="' + i(j(R.x0, 3)) + '"></label>' +
'<label><span>Cota (m)</span><input data-mpr-c="y0" inputmode="decimal" value="' + i(j(R.y0, 3)) + '"></label>' +
'<label><span>Ponto Z (m)</span><input data-mpr-c="z0" inputmode="decimal" value="' + i(j(R.z0, 3)) + '"></label>';
}
U += '</div><div class="mpr-lado"><div class="mpr-prev" data-mpr="previa"></div><p class="mpr-res" data-mpr="resumo"></p><p class="mpr-erro" data-mpr="erro" role="alert"></p><div class="mpr-conf" data-mpr="conf"></div><ul class="mpr-av" data-mpr="avisos"></ul>' + (Q.calcula || K === "escada" ? '<div data-mpr="nota">' + (v(K, R) ? p : o) + "</div>" : o) + "</div></div>";
var V = [];
if (P) V.push({ texto: "Atualizar no lugar", classe: "primary", onClick: function () { O._confirmar("atualizar"); } });
else {
var W = q(K), X = Q.modos && Q.modos.length ? Q.modos : [W];
X.forEach(function ($, aa) { V.push({ texto: $ === "ponto" && K === "rolamento" ? "Clicar o lado da ponte" : (t[$] || (r[$] && r[$].rotulo) || "Posicionar"), classe: aa === 0 ? "primary" : "", onClick: function () { O._confirmar("posicionar", $); } }); });
if (L.modosExtra) L.modosExtra.forEach(function ($) { V.push({ texto: (r[$] && r[$].rotulo) || $, classe: "primary", onClick: function () { O._confirmar("posicionar", $); } }); });
V.push({ texto: K === "rolamento" ? "Criar deste lado" : "Criar nas coordenadas", onClick: function () { O._confirmar("coordenadas"); } });
}
V.push({ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); O._dlg = null; } });
var Y = (P ? "Editar — " + Q.rotulo + " (" + P.n + " peças)" : Q.rotulo);
UI.modal(Y, U, V);
var Z = document.querySelector('[data-mpr="dlg"]');
this._dlg = { tipo: K, alvo: P, par: R, raiz: Z, ctx: K === "rolamento" ? { pilares: P ? this.pilaresDe(R.pilares) : this.pilaresSel() } : {} };
var _ = null;
if (Z) { Z.addEventListener("input", function () { clearTimeout(_); _ = setTimeout(function () { O.previaDialogo(); }, 180); }); Z.addEventListener("change", function () { O.previaDialogo(); }); }
this.previaDialogo();
return true;
},
pilaresDe: function (K) { var L = {}; this.caixas().forEach(function (M) { L[String(M.id)] = M; }); return (K || []).map(function (M) { return L[String(M)]; }).filter(Boolean); },
lerDialogo: function () {
var K = this._dlg; if (!K || !K.raiz) return null;
var L = n(K.par), M = B(K.tipo), N = K.raiz;
M.concat([["x0", "", "num"], ["y0", "", "num"], ["z0", "", "num"]]).forEach(function (O) {
var P = N.querySelector('[data-mpr-c="' + O[0] + '"]'); if (!P) return;
if (O[2] === "check") L[O[0]] = !!P.checked;
else if (O[2] === "sel" || O[2] === "par" || O[2] === "cat" || O[2] === "txt") L[O[0]] = O[0] === "pontos" ? h(P.value, 4) : String(P.value).trim();
else { var Q = h(a.UnidadesUI ? UnidadesUI.texto(P) : P.value, NaN); if (isFinite(Q)) L[O[0]] = A[O[0]] ? Q / 1000 : Q; }
});
return L;
},
previaDialogo: function () {
var K = this._dlg, L = c(); if (!K || !L || !K.raiz || !K.raiz.isConnected) return null;
var M = this.lerDialogo(), N = n(M); N.x0 = 0; N.y0 = 0; N.z0 = 0; N.giro = 0;
N = u(K.tipo, N);
var O = 0, P = L.gerar(K.tipo, N, function () { return "pv" + (++O); }, K.ctx);
var Q = function (T) { return K.raiz.querySelector('[data-mpr="' + T + '"]'); };
K.previa = P;
if (!P.ok) { Q("erro").textContent = P.motivo; Q("resumo").textContent = ""; Q("previa").innerHTML = ""; Q("avisos").innerHTML = ""; return P; }
Q("erro").textContent = "";
Q("previa").innerHTML = L.esquema(P);
Q("resumo").textContent = P.resumo;
Q("avisos").innerHTML = P.avisos.concat(P.avisosLigacoes || []).slice(0, 6).map(function (T) { return "<li>" + i(T) + "</li>"; }).join("");
var R = Q("conf"), S = Q("nota");
if (S) S.innerHTML = v(K.tipo, M) ? p : o;
if (R) R.innerHTML = v(K.tipo, M) ? this.htmlConformidade(P) + this.htmlEscopo(K.tipo) : "";
return P;
},
htmlEscopo: function (K) {
var L = a.MetalAcessos, M = L && L.escopo ? L.escopo(K) : null; if (!M) return "";
return '<details class="mpr-escopo" data-mpr="escopo"><summary>Escopo: o que é e o que não é verificado</summary><p><b>Verifica:</b> ' + M.verifica.map(i).join("; ") + '.</p><p><b>Não verifica:</b> ' + M.naoVerifica.map(i).join("; ") + ".</p></details>";
},
htmlConformidade: function (K, L) {
var M = a.MetalAcessos, N = M ? M.avaliar(K) : null; if (!N) return "";
var O = N.conformidade, P = N.dimensionamento, Q = "";
if (O && O.ok) {
Q += '<p class="mpr-conf-res ' + (O.aprovado ? "ok" : "falha") + '" data-mpr="conf-res">' + (O.aprovado ? "Norma — atende: " : (O.status === "incompleto" ? "Norma — INCOMPLETO: " : "Norma — NÃO ATENDE: ")) + i(O.resumo) + "</p>";
var R = L ? O.itens : O.naoConformes.concat(O.recomendacoes).slice(0, 5);
if (!L && O.incompletos && O.incompletos.length) R = O.naoConformes.concat(O.incompletos).concat(O.recomendacoes).slice(0, 6);
if (R.length) Q += '<ul class="mpr-conf-lista">' + R.map(function (S) { return '<li class="' + (S.ok === false ? (S.sev === "nc" ? "falha" : "rec") : (S.ok ? "ok" : "")) + '" data-mpr-req="' + i(S.id) + '"><b>' + i(S.norma) + "</b> — " + i(S.requisito) + ": " + i(S.valorTexto) + " (" + i(S.limite) + ")" + (S.correcao ? " → " + i(S.correcao) : "") + "</li>"; }).join("") + "</ul>";
}
if (P && P.ok) Q += '<p class="mpr-conf-res ' + (P.aprovado ? "ok" : "falha") + '" data-mpr="dim-res">' + (P.aprovado ? "Cálculo — passa: " : (P.status === "incompleto" ? "Cálculo — INCOMPLETO: " : "Cálculo — NÃO PASSA: ")) + i(P.resumo) + "</p>";
return Q;
},
_confirmar: function (K, L) {
var M = this._dlg, N = c(); if (!M || !N) return false;
var O = this.lerDialogo(), P = N.validar(M.tipo, O);
if (P) { var Q = M.raiz && M.raiz.querySelector('[data-mpr="erro"]'); if (Q) Q.textContent = P; return false; }
this._ultimoPar = this._ultimoPar || {}; this._ultimoPar[M.tipo] = n(O);
UI.fecharModal();
var R = M.tipo, S = M.alvo, T = M.ctx; this._dlg = null;
if (K === "atualizar") return this.colocar(R, O, T, S);
if (K === "coordenadas") return this.colocar(R, O, T, null);
return this.posicionar(R, O, T, L);
},
cota: function () {
try { var K = f(), L = K && K.ativo ? K.ativo() : null; if (L && L.horizontal) return L.o[1]; } catch (P) {}
try { var M = a.BimArqUI, N = M && M.nivelAtivo ? M.nivelAtivo() : null; if (N && isFinite(+N.elevacao)) return +N.elevacao; } catch (P) {}
var O = d(); try { return O && O.editarBase ? O.editarBase() : 0; } catch (P) { return 0; }
},
_pos: null,
registrarModo: function (K, L) { if (K && L) r[K] = L; return true; },
modoPos: s,
posicionar: function (K, L, M, N) {
var O = d(); if (!O || !O.editarArmar) { l("Abra o modelo 3D para posicionar.", "aviso"); return false; }
this._pos = { tipo: K, par: n(L), ctx: M || {}, pts: [], modo: N && N !== q(K) ? N : null };
var P = O.editarArmar(b);
if (P === false) { this._pos = null; return false; }
this._dica();
return true;
},
_dica: function () {
var K = this._pos; if (!K) return "";
var L = c().TIPOS[K.tipo], M = s(K);
if (r[M] && r[M].dica) { var N = r[M].dica(K); k(N); if (this._3d && this._3d.hint) this._3d.hint(N); return N; }
var O = M === "retangulo" ? (K.pts.length ? L.rotulo + ": agora o canto OPOSTO." : L.rotulo + ": clique o 1º canto (encaixa nos eixos e nas pontas).")
: (M === "polilinha" ? L.rotulo + ": clique os pontos (" + K.pts.length + " até agora); Enter termina (2 pontos ou mais), Backspace desfaz o último, Esc cancela."
: M === "contorno" ? L.rotulo + ": clique os cantos do contorno (" + K.pts.length + " até agora); Enter fecha (3 cantos ou mais), Backspace desfaz o último, Esc cancela."
: M === "linha" ? (K.pts.length ? L.rotulo + ": agora o FIM." : L.rotulo + ": clique o COMEÇO (encaixa nos eixos e nas pontas).")
: (K.tipo === "rolamento" ? "Viga de rolamento: clique do lado da fila onde fica a ponte." : L.rotulo + ": clique onde fica (encaixa nos eixos e nas pontas)."));
O += " Espaço gira 90° (" + j(K.par.giro, 0) + "°), Esc cancela — no 3D ou na planta.";
k(O); if (this._3d && this._3d.hint) this._3d.hint(O);
return O;
},
ponto: function (K) {
var L = this._pos, M = c(); if (!L || !M) return false;
var N = s(L);
if (r[N] && r[N].ponto) return r[N].ponto(L, K, this);
if (N === "contorno") {
var O = L.pts[L.pts.length - 1];
if (L.pts.length >= 3 && Math.hypot(K[0] - L.pts[0][0], K[2] - L.pts[0][2]) < 0.05) return this.fecharPolilinha();
if (!O || Math.hypot(K[0] - O[0], K[2] - O[2]) > 0.05) L.pts.push(K.slice());
this._dica(); if (this._3d) this._3d.redesenhar();
return true;
}
if (N === "retangulo") {
if (!L.pts.length) { L.pts.push(K.slice()); this._dica(); return true; }
var P = M.retangulo(L.pts[0], K, L.par.giro), Q = L.tipo === "piso" || L.tipo === "guardacorpo" ? 0.2 : 0.5;
if (!(P.Lx > Q && P.Lz > Q)) { k(M.TIPOS[L.tipo].rotulo + ": os dois cantos têm de formar um retângulo (mais de " + j(Q) + " m de cada lado)."); return true; }
L.par.x0 = P.x0; L.par.y0 = P.y0; L.par.z0 = P.z0; L.par.Lx = P.Lx; L.par.Lz = P.Lz;
if (L.tipo === "guardacorpo" || L.par.contorno != null) this.aplicarRetangulo(L, P);
} else if (N === "polilinha") {
var R = L.pts[L.pts.length - 1];
if (!R || Math.hypot(K[0] - R[0], K[2] - R[2]) > 0.05) L.pts.push(K.slice());
this._dica(); if (this._3d) this._3d.redesenhar();
return true;
} else if (N === "linha") {
if (!L.pts.length) { L.pts.push(K.slice()); this._dica(); return true; }
var S = this.linhaDe(L.pts[0], K);
if (!(S.comprimento > 0.3)) { k(M.TIPOS[L.tipo].rotulo + ": o fim tem de ficar a mais de 0,30 m do começo."); return true; }
L.par.x0 = S.x0; L.par.y0 = S.y0; L.par.z0 = S.z0; L.par.comprimento = S.comprimento; L.par.giro = S.giro;
} else if (L.tipo === "rolamento") L.par.lado = M.ladoDoClique(L.ctx.pilares, K);
else { L.par.x0 = Math.round(K[0] * 1e4) / 1e4; L.par.y0 = Math.round(K[1] * 1e4) / 1e4; L.par.z0 = Math.round(K[2] * 1e4) / 1e4; }
this._pos = null;
var T = d(); try { if (T && T.editarArmar) T.editarArmar(null); } catch (U) {}
return this.colocar(L.tipo, L.par, L.ctx, null);
},
linhaDe: function (K, L) {
var M = L[0] - K[0], N = L[2] - K[2], O = Math.sqrt(M * M + N * N), P = Math.atan2(-N, M) * 180 / Math.PI;
return { x0: Math.round(K[0] * 1e4) / 1e4, y0: Math.round(K[1] * 1e4) / 1e4, z0: Math.round(K[2] * 1e4) / 1e4, comprimento: Math.round(O * 1e4) / 1e4, giro: Math.round(((P % 360) + 360) % 360 * 1e4) / 1e4 };
},
caminhoDe: function (K) { var L = K[0]; return K.map(function (M) { return j(M[0] - L[0], 3) + " " + j(M[2] - L[2], 3); }).join("; "); },
fecharPolilinha: function () {
var K = this._pos, L = s(K); if (!K || (L !== "polilinha" && L !== "contorno")) return false;
var M = L === "contorno" ? 3 : 2;
if (K.pts.length < M) { k(c().TIPOS[K.tipo].rotulo + ": clique pelo menos " + M + " pontos antes do Enter."); return false; }
var N = K.pts[0]; K.par.x0 = Math.round(N[0] * 1e4) / 1e4; K.par.y0 = Math.round(N[1] * 1e4) / 1e4; K.par.z0 = Math.round(N[2] * 1e4) / 1e4; K.par.giro = 0;
if (L === "contorno") K.par.contorno = this.caminhoDe(K.pts); else K.par.caminho = this.caminhoDe(K.pts);
if (K.tipo === "andaime") { if (L === "contorno") { K.par.caminho = ""; K.par.fechado = true; } else { K.par.contorno = ""; K.par.fechado = false; } }
this._pos = null;
var O = d(); try { if (O && O.editarArmar) O.editarArmar(null); } catch (P) {}
return this.colocar(K.tipo, K.par, K.ctx, null);
},
voltarPonto: function () {
var K = this._pos; if (!K) return false;
var L = r[s(K)]; if (L && L.voltar) { L.voltar(K, this); this._dica(); if (this._3d) this._3d.redesenhar(); return true; }
if (!K.pts.length) return false;
K.pts.pop(); this._dica(); if (this._3d) this._3d.redesenhar();
return true;
},
aplicarRetangulo: function (K, L) {
var M = (Number(K.par.giro) || 0) * Math.PI / 180, N = Math.cos(M), O = Math.sin(M);
function P(W, X) { return [W * N + X * O, -W * O + X * N]; }
var Q = [P(0, 0), P(L.Lx, 0), P(L.Lx, L.Lz), P(0, L.Lz)], R = ["frente", "direita", "fundo", "esquerda"], S = R.indexOf(String(K.par.ladoAberto || "")), T = [];
if (K.tipo === "guardacorpo") {
if (S < 0) T = [0, 1, 2, 3, 0]; else for (var U = 1; U <= 4; U++) T.push((S + U) % 4);
K.par.caminho = T.map(function (W) { return j(Q[W][0], 3) + " " + j(Q[W][1], 3); }).join("; ");
if (S >= 0) { var V = Q[T[0]]; K.par.caminho = T.map(function (W) { return j(Q[W][0] - V[0], 3) + " " + j(Q[W][1] - V[1], 3); }).join("; "); K.par.x0 = Math.round((L.x0 + V[0]) * 1e4) / 1e4; K.par.z0 = Math.round((L.z0 + V[1]) * 1e4) / 1e4; }
K.par.giro = 0;
} else K.par.contorno = "";
return K.par;
},
girar: function () { var K = this._pos; if (!K) return false; K.par.giro = ((Math.round(h(K.par.giro, 0) / 90) * 90 + 90) % 360); this._dica(); if (this._3d) this._3d.redesenhar(); return true; },
cancelar: function () { if (this._pos) { var K = r[s(this._pos)]; if (K && K.cancelar) try { K.cancelar(this._pos, this); } catch (L) {} this._pos = null; k("Peça pronta: posicionamento cancelado."); } },
previaEm: function (K) {
var L = this._pos, M = c(); if (!L || !M || !K) return null;
var N = n(L.par), O = s(L);
if (r[O] && r[O].previa) return r[O].previa(L, K, this);
if (O === "contorno") {
if (!L.pts.length) { N.x0 = K[0]; N.y0 = K[1]; N.z0 = K[2]; N.contorno = ""; }
else { var P = L.pts.concat([K]); if (Math.hypot(K[0] - L.pts[L.pts.length - 1][0], K[2] - L.pts[L.pts.length - 1][2]) < 0.06) P = L.pts.slice(); if (P.length < 3) return null; N.x0 = P[0][0]; N.y0 = P[0][1]; N.z0 = P[0][2]; N.giro = 0; N.contorno = this.caminhoDe(P); }
} else if (O === "retangulo") {
if (!L.pts.length) { N.x0 = K[0]; N.y0 = K[1]; N.z0 = K[2]; }
else { var Q = M.retangulo(L.pts[0], K, N.giro); if (!(Q.Lx > 0.2 && Q.Lz > 0.2)) return null; N.x0 = Q.x0; N.y0 = Q.y0; N.z0 = Q.z0; N.Lx = Q.Lx; N.Lz = Q.Lz; if (L.tipo === "guardacorpo" || N.contorno != null) this.aplicarRetangulo({ tipo: L.tipo, par: N }, Q); }
} else if (O === "polilinha") {
if (!L.pts.length) { N.x0 = K[0]; N.y0 = K[1]; N.z0 = K[2]; }
else { var R = L.pts.concat([K]); if (Math.hypot(K[0] - L.pts[L.pts.length - 1][0], K[2] - L.pts[L.pts.length - 1][2]) < 0.06) R = L.pts.slice(); if (R.length < 2) return null; N.x0 = R[0][0]; N.y0 = R[0][1]; N.z0 = R[0][2]; N.giro = 0; N.caminho = this.caminhoDe(R); }
} else if (O === "linha") {
if (!L.pts.length) { N.x0 = K[0]; N.y0 = K[1]; N.z0 = K[2]; }
else { var S = this.linhaDe(L.pts[0], K); if (!(S.comprimento > 0.3)) return null; N.x0 = S.x0; N.y0 = S.y0; N.z0 = S.z0; N.comprimento = S.comprimento; N.giro = S.giro; }
} else if (L.tipo === "rolamento") N.lado = M.ladoDoClique(L.ctx.pilares, K);
else { N.x0 = K[0]; N.y0 = K[1]; N.z0 = K[2]; }
N.ligacoes = false; N.placaBase = false;
N = u(L.tipo, N);
var T = 0, U = M.gerar(L.tipo, N, function () { return "pv" + (++T); }, L.ctx);
return U.ok ? U : null;
},
previaPlanta: function (K, L) {
var M = this._pos; if (!M) return null;
var N = [K, this.cota(), L], O = null; try { O = this.previaEm(N); } catch (S) { O = null; }
var P = [];
if (O) O.linhas.forEach(function (S) { if (P.length < 1500 && Math.hypot(S.a[0] - S.b[0], S.a[2] - S.b[2]) > 1e-3) P.push([S.a[0], S.a[2], S.b[0], S.b[2], "pm-forma"]); });
if (M.pts.length) { var Q = M.pts.concat([N]); for (var R = 1; R < Q.length; R++) P.push([Q[R - 1][0], Q[R - 1][2], Q[R][0], Q[R][2], "pm-elastico"]); }
return { segs: P, falta: !!(O && O.corPrevia) };
},
preparar: function (K, L, M, N) {
var O = c(), P = this; if (!O) return null;
L = u(K, L, "criar");
var Q = O.gerar(K, L, function () { return P.novoId(); }, M || {});
if (!Q.ok) return Q;
var R = N ? N.id : "pronta-" + this.novoId();
O.identidade(Q, R, { tipo: K, par: Q.par, em: new Date().toISOString() }, N);
return Q;
},
colocar: function (K, L, M, N, O) {
var P = c(), Q = this; if (!P) return null;
if (N && N.info && N.info.par && K !== "rolamento") ["x0", "y0", "z0"].forEach(function (V) { if (L[V] == null) L[V] = N.info.par[V]; });
L = u(K, L, "criar");
var R = P.gerar(K, L, function () { return Q.novoId(); }, M || {});
if (!R.ok) { l(P.TIPOS[K].rotulo + ": " + R.motivo, "aviso", 9000); k(R.motivo); return R; }
var S = N ? N.id : "pronta-" + this.novoId();
P.identidade(R, S, { tipo: K, par: R.par, em: new Date().toISOString() }, N);
var T = d();
if (!T || !T.editarLote || !T.editarLote(R.op)) { l("O editor recusou a peça pronta.", "erro"); R.ok = false; return R; }
this.ultimo = { tipo: K, resumo: R.resumo, prontaId: S, atualizou: !!N, n: Object.keys(R.finais).length, avisos: R.avisos.concat(R.avisosLigacoes || []) };
var U = (N ? "Atualizada no lugar — " : "") + R.resumo + " Ctrl+Z desfaz" + (N ? " (volta a anterior)." : ".");
k(U); l(U, "ok", 9000);
if (K === "andaime") { try { if (a.AndaimeUI && AndaimeUI.atualizar) AndaimeUI.atualizar(); } catch (V) {} }
if (!(O && O.semEnquadrar)) this.enquadrar(R);
return R;
},
enquadrar: function (K) {
var L = d(); if (!L || !L.olharPara || !K) return false;
var M = [Infinity, Infinity, Infinity], N = [-Infinity, -Infinity, -Infinity];
Object.keys(K.finais || {}).forEach(function (U) { var V = K.finais[U]; [V.cx, V.cy, V.cz].forEach(function (W, X) { W = Number(W); if (isFinite(W)) { M[X] = Math.min(M[X], W); N[X] = Math.max(N[X], W); } }); });
if (!isFinite(M[0])) return false;
var O = L.cameraAtual ? L.cameraAtual() : null, P = O && O.fov > 0 ? O.fov : 50, Q = N[0] - M[0], R = N[1] - M[1], S = N[2] - M[2], T = Math.max(Math.sqrt(Q * Q + R * R + S * S) / 2, 1);
try { L.olharPara([(M[0] + N[0]) / 2, (M[1] + N[1]) / 2, (M[2] + N[2]) / 2], T / Math.sin(P * Math.PI / 360) * 1.15); return true; } catch (U) { return false; }
},
montar3d: function (K) {
if (!K || !K.THREE || !K.scene) return null;
var L = this, M = K.THREE, N = K.edit, O = { t: 0, cur: null, geoPr: null, geoSt: null, ultEv: null };
var P = new M.Group(); P.name = "metal-prontas-previa"; K.scene.add(P);
function Q() { return g() && N.on && N.sub === b && !!L._pos && K.S.alive !== false; }
function R() { P.children.slice().forEach(function (Y) { P.remove(Y); if (Y.geometry) Y.geometry.dispose(); if (Y.material) Y.material.dispose(); }); }
function S(Y, Z) { var _ = new M.Color(); try { _.set(m(Y, Z)); } catch ($) { _.set(Z); } return _; }
function T(Y, Z, _) {
if (!Y.length) return null;
var $ = new M.BufferGeometry(); $.setAttribute("position", new M.Float32BufferAttribute(Y, 3));
var aa = new M.LineSegments($, new M.LineBasicMaterial({ color: Z, depthTest: false, transparent: true, opacity: _ == null ? 0.95 : _ }));
aa.renderOrder = 996; aa.frustumCulled = false; aa.raycast = function () {}; return aa;
}
function U() {
var Y = L.estado() || { caixas: [] };
if (!O.geoPr || O.geoSt !== Y) { O.geoSt = Y; O.geoPr = e() ? e().geometria(Y, { eixos: true, excluir: (Y.caixas || []).filter(function (Z) { return Z.tipo === "metal"; }).map(function (Z) { return Z.id; }) }) : null; }
return O.geoPr;
}
function V(Y) {
var Z = f(), _ = K.raio(Y.clientX, Y.clientY); if (!_ || !Z) return null;
var $ = L.cota(), aa = { o: [0, $, 0], u: [1, 0, 0], v: [0, 0, -1], n: [0, 1, 0], horizontal: true, y: $ };
var ba = Z.pontoNoPlano(_, aa); if (!ba) return null;
var ca = null, da = a.BimBarraOpcoes, ea = function (ma) { return !da || !da.snapLigado || da.snapLigado(ma); };
if (e() && ea(null)) {
var fa = Z.pontoNoPlano(K.raio(Y.clientX + 14, Y.clientY), aa), ga = fa ? Math.max(0.005, Math.min(2, Math.sqrt(Math.pow(fa[0] - ba[0], 2) + Math.pow(fa[2] - ba[2], 2)))) : 0.2;
var ha = L._pos && L._pos.pts.length ? L._pos.pts[0] : null;
ca = e().snap({ x: ba[0], z: ba[2] }, U(), { tol: ga, tipos: { fim: ea("fim"), intersecao: ea("intersecao"), meio: ea("meio"), centro: ea("centro"), perpendicular: !!ha && ea("perpendicular"), extensao: false, proximo: false, grade: false }, ref: ha ? { x: ha[0], z: ha[2] } : null });
if (ca) ba = [ca.p.x, $, ca.p.z];
}
var ia = L._pos, ja = ia ? s(ia) : null;
if (ia && ia.pts.length && (ja === "polilinha" || ja === "linha" || ja === "contorno" || (r[ja] && r[ja].orto)) && da && da.travar) {
var ka = ia.pts[ia.pts.length - 1], la = da.travar({ x: ka[0], z: ka[2] }, { x: ba[0], z: ba[2] }, { shift: !!Y.shiftKey, tipoSnap: ca ? ca.tipo : null });
if (la.travado) { ba = [la.p.x, $, la.p.z]; ca = null; }
}
return { p: ba, sn: ca };
}
function W(Y) {
R(); if (!Y) return;
var Z = L.previaEm(Y);
var _ = L._pos, $ = _ ? r[s(_)] : null;
if ($ && $.pintar) { try { $.pintar(_, Y, Z, { linhas: T, cor: S, grp: P, THREE: M }); } catch (ja) {} }
if (!Z) { O.n = P.children.length; return; }
var aa = [], ba = [];
Z.linhas.forEach(function (ja) { (/guarda|Corrim|Montante do/.test(ja.p) ? ba : aa).push(ja.a[0], ja.a[1], ja.a[2], ja.b[0], ja.b[1], ja.b[2]); });
var ca = T(aa, Z.corPrevia ? S(Z.corPrevia, "#c0392b") : S("--aco-claro", "#5b9bd5")), da = T(ba, S("--amarelo", "#d99a1e"), 0.8);
if (ca) P.add(ca); if (da) P.add(da);
var ea = L._pos;
if (ea && (s(ea) === "polilinha" || s(ea) === "contorno") && ea.pts.length) { var fa = []; ea.pts.concat([Y]).forEach(function (ja, ka, la) { if (ka) fa.push(la[ka - 1][0], la[ka - 1][1], la[ka - 1][2], ja[0], ja[1], ja[2]); }); var ga = T(fa, S("--verde", "#15803d"), 1); if (ga) P.add(ga); }
else if (ea && (s(ea) === "retangulo" || s(ea) === "linha") && ea.pts.length) { var ha = ea.pts[0], ia = T([ha[0], ha[1], ha[2], Y[0], Y[1], Y[2]], S("--verde", "#15803d"), 1); if (ia) P.add(ia); }
O.n = P.children.length; O.resumo = Z.resumo;
}
document.addEventListener("keydown", function (Y) {
if (!Q() || Y.ctrlKey || Y.metaKey || Y.altKey) return;
var Z = Y.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(Z.tagName || "") || Z.isContentEditable) return;
if (Y.key === " " || Y.code === "Space") { Y.preventDefault(); Y.stopImmediatePropagation(); L.girar(); }
else if ((Y.key === "Enter" || Y.code === "Enter" || Y.code === "NumpadEnter") && L._pos && (s(L._pos) === "polilinha" || s(L._pos) === "contorno")) { Y.preventDefault(); Y.stopImmediatePropagation(); R(); K.marcaEsconder(); L.fecharPolilinha(); }
else if ((Y.key === "Enter" || Y.code === "Enter" || Y.code === "NumpadEnter") && L._pos && r[s(L._pos)] && r[s(L._pos)].enter) { Y.preventDefault(); Y.stopImmediatePropagation(); r[s(L._pos)].enter(L._pos, L); }
else if ((Y.key === "Backspace" || Y.code === "Backspace") && L._pos) { Y.preventDefault(); Y.stopImmediatePropagation(); L.voltarPonto(); }
}, true);
var X = {
ativo: Q,
mover: function (Y) {
if (!Q()) return false;
var Z = (a.performance && performance.now) ? performance.now() : Date.now(); if (Z - O.t < 60) return true; O.t = Z;
O.ultEv = { clientX: Y.clientX, clientY: Y.clientY };
var _ = V(Y); if (!_) { K.marcaEsconder(); R(); return true; }
O.cur = _.p;
if (_.sn) K.marca({ p: new M.Vector3(_.p[0], _.p[1], _.p[2]), tipo: _.sn.tipo, editor: true, cor: _.sn.tipo === "intersecao" ? "var(--vermelho)" : "var(--verde)" }); else K.marcaEsconder();
W(_.p);
return true;
},
clique: function (Y, Z, _) {
if (!Q()) return false;
var $;
if (_) {
$ = [_.x, L.cota(), _.z];
var aa = L._pos, ba = aa ? s(aa) : null, ca = a.BimBarraOpcoes;
if (aa && aa.pts.length && (ba === "polilinha" || ba === "linha" || ba === "contorno" || (r[ba] && r[ba].orto)) && ca && ca.travar) { var da = aa.pts[aa.pts.length - 1], ea = ca.travar({ x: da[0], z: da[2] }, { x: $[0], z: $[2] }, { shift: !!(Y && Y.shiftKey) }); if (ea.travado) $ = [ea.p.x, $[1], ea.p.z]; }
} else { var fa = V(Y); if (!fa) { K.hint("Não achei o ponto no plano — gire a vista."); return true; } $ = fa.p; }
R(); K.marcaEsconder();
L.ponto($);
return true;
},
cancelar: function () { R(); if (L._pos && L._pos.pts.length) { L._pos.pts = []; var Y = r[s(L._pos)]; if (Y && Y.cancelar) try { Y.cancelar(L._pos, L); } catch (Z) {} L._dica(); } },
aoSub: function (Y) {
R(); O.geoPr = null;
if (Y === b) { L._dica(); return; }
if (L._pos) L.cancelar();
},
redesenhar: function () { if (O.cur) W(O.cur); },
hint: function (Y) { K.hint(Y); },
estado: function () { return { ativo: Q(), tipo: L._pos ? L._pos.tipo : null, modo: L._pos ? s(L._pos) : null, pts: L._pos ? L._pos.pts.length : 0, previa: P.children.length, cur: O.cur, resumo: O.resumo || null, giro: L._pos ? L._pos.par.giro : null }; },
telaDe: function (Y, Z, _) { return K.telaDe ? K.telaDe(Y, Z, _) : null; },
cena: function () { return { THREE: M, scene: K.scene }; },
_resolver: function (Y, Z) { var _ = V({ clientX: Y, clientY: Z }); return _ ? { p: _.p, tipo: _.sn ? _.sn.tipo : null } : null; }
};
this._3d = X;
return X;
}
};
a.MetalProntasUI = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
