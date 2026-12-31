/*RA:687565d2ce6cd4b8b798b7c011b98a5e:be1fd0f2f35ad13dc8a1831d336dce02*/
(function (a) {
"use strict";
function b(z) { return Array.isArray(z) ? z : []; }
function c(z) { return typeof z === "number" && isFinite(z); }
function d(z, A) { if (z == null || z === "") return A; var B = Number(String(z).replace(",", ".")); return isFinite(B) ? B : A; }
function e() { return a.BimAnotP7 || null; }
function f() { return a.BIM || null; }
function g() { return a.Bim2D || null; }
function h(z) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(z); } catch (A) {} }
function i(z, A) { try { if (a.UI && a.UI.toast) a.UI.toast(z, A || "info"); } catch (B) {} }
function j(z) { return String(z == null ? "" : z).replace(/[&<>"]/g, function (A) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[A]; }); }
function k() { return "n7" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36); }
function l() { var z = new Date(), A = function (B) { return (B < 10 ? "0" : "") + B; }; return A(z.getDate()) + "/" + A(z.getMonth() + 1) + "/" + z.getFullYear(); }
var m = {
"p7-cota-alinhada": { k: "cota", cota: "alinhada", rotulo: "Cota alinhada" },
"cota-continua": { k: "cota", cota: "alinhada", rotulo: "Cota contínua", continua: true },
"p7-cota-linear": { k: "cota", cota: "linear", rotulo: "Cota linear" },
"p7-cota-angular": { k: "cota", cota: "angular", rotulo: "Cota angular" },
"p7-cota-radial": { k: "cota", cota: "radial", rotulo: "Cota radial" },
"p7-cota-diametro": { k: "cota", cota: "diametro", rotulo: "Cota de diâmetro" },
"p7-cota-arco": { k: "cota", cota: "arco", rotulo: "Cota de comprimento de arco" },
"p7-cota-elevacao": { k: "cota", cota: "elevacao", rotulo: "Cota de elevação" },
"p7-cota-inclinacao": { k: "cota", cota: "inclinacao", rotulo: "Inclinação de ponto" },
"cota-coordenada": { k: "cota", cota: "coordenada", rotulo: "Cota por coordenada" },
"p7-texto": { k: "texto", rotulo: "Texto" },
"p7-simbolo": { k: "simbolo", rotulo: "Símbolo" },
"p7-nivel-cota": { k: "nivelCota", rotulo: "Nível de cota" },
"p7-nota-chave": { k: "notaChave", rotulo: "Nota-chave" },
"p7-linha-detalhe": { k: "linha", rotulo: "Linha de detalhe" },
"p7-regiao": { k: "regiao", rotulo: "Região preenchida" },
"p7-mascara": { k: "regiao", mascara: true, rotulo: "Região de mascaramento" },
"p7-componente": { k: "componente", rotulo: "Componente de detalhe" },
"p7-legenda": { k: "legenda", rotulo: "Legenda" },
"p7-nuvem": { k: "nuvem", rotulo: "Nuvem de revisão" }
};
var n = { cota: "Cota", texto: "Nota de texto", simbolo: "Símbolo", nivelCota: "Nível de cota", notaChave: "Nota-chave", nuvem: "Nuvem de revisão",
linha: "Linha de detalhe", regiao: "Região preenchida", componente: "Componente de detalhe", legenda: "Legenda" };
var o = {
_f: null,
_sel: null,
_sels: [],
_clip: null,
_mouse: null,
_opc: null,
_viol: {},
_ultimaVista: null,
ativo: function () { try { return !!(a.BimPrevia && a.BimPrevia.modelador() && e()); } catch (z) { return false; } },
estado: function () { var z = f(); var A = z && z.editarEstado ? z.editarEstado() : null; return A ? A.estado : null; },
opcoes: function () {
if (this._opc) return this._opc;
var z = null; try { z = JSON.parse(a.localStorage.getItem("orcapro:bim:anot2d:opc") || "null"); } catch (B) { z = null; }
var A = { tipoCota: "", orient: "auto", tipoTexto: "t25", comLider: false, simbolo: "norte", estilo: "<Linhas finas>", forma: "linhas",
padrao: "Diagonal ascendente", comp: "bloco-ceramico", revisao: "", nivNome: "Nível", nivModo: "auto", nivCota: "0,00", nivLado: "dir" };
if (z && typeof z === "object") Object.keys(A).forEach(function (B) { if (z[B] != null) A[B] = z[B]; });
this._opc = A; return A;
},
_gravarOpc: function () { try { a.localStorage.setItem("orcapro:bim:anot2d:opc", JSON.stringify(this._opc)); } catch (z) {} },
registrar: function (z) {
if (!this.ativo() || !a.BimRibbon) return false;
var A = this, B = a.BimRibbon;
var C = function (D, E, F, G, H, I) { var J = { id: D, rotulo: E, icone: F, dica: G, tipo: I || "alterna" }; if (H) J.grande = true; return J; };
B.acrescentar("anotar", "Anotar", "Cotas", [
C("p7-cota-alinhada", "Cota", "regua", "Cota: clique perto da FACE, do EIXO, da PONTA, do MEIO ou do centro de FURO de uma peça, depois da outra — mais referências fazem cadeia — e clique no vazio para posicionar a linha. O valor aparece antes do clique; Tab alterna face/eixo. A cota fica presa às peças: anda, troca de perfil e muda de nível junto. No 3D, na planta e no corte.", true),
C("cota-continua", "Cota\ncontínua", "regua", "Cota contínua: clique o 1º ponto e depois cada ponto seguinte — cada clique acrescenta um trecho à cadeia, na mesma linha de cota, já afastada pelo Espaçamento. Se o ponto vira de direção (mais de 20°), outra cadeia começa sozinha no último ponto. Enter ou botão direito termina; Esc também (o que já foi feito fica). A tecla C liga e desliga. No 3D, na planta, no corte e na vista."),
C("p7-cota-linear", "Cota\nlinear", "regua", "Cota linear horizontal ou vertical (Propriedades da ferramenta): mede só na direção X ou Y da vista, entre referências."),
C("cota-coordenada", "Coordenada", "grade", "Cota por coordenada: clique a ORIGEM e depois cada ponto; Enter termina. Cada ponto mostra a distância até a origem (furação, locação de pilares, inserts). No 3D, na planta e no corte."),
C("p7-cota-angular", "Angular", "angulo", "Cota angular: clique duas linhas (faces de parede, eixos, linhas de detalhe) e onde passa o arco."),
C("p7-cota-radial", "Radial", "alvo", "Cota radial: clique no contorno de um pilar circular ou de um círculo/arco de detalhe e onde vai o texto."),
C("p7-cota-diametro", "Diâmetro", "alvo", "Cota de diâmetro: clique no contorno de um pilar circular ou de um círculo de detalhe."),
C("p7-cota-arco", "Comprimento\ndo arco", "ciclo", "Comprimento do arco: clique num arco de detalhe e onde passa a linha de cota."),
C("p7-cota-elevacao", "Cota de\nnível", "niveis", "Cota de nível: clique no topo da peça — TOS no aço, TOL na laje e no piso (o prefixo sai sozinho) — ou no nível da vista; no corte, a altura do ponto. Acompanha a peça quando ela muda de nível. No 3D, na planta e no corte."),
C("p7-cota-inclinacao", "Inclinação", "telhado", "Inclinação em % e em graus: na planta, clique numa água da cobertura; no corte e no 3D, clique dois pontos (as pontas da terça, da diagonal, do tubo)."),
C("p7-tipos", "Tipos de cota\ne texto", "ajustes", "Os tipos nomeados de cota e de texto (os da RA e os do projeto): duplicar e editar o tipo — vale para todas as cotas e textos daquele tipo.", false, "botao")
]);
B.acrescentar("anotar", "Anotar", "Texto", [
C("p7-texto", "Texto", "editar", "Nota de texto na vista, com ou sem chamada (seta): o tipo de texto dá a altura (padrão RA: 2,5 · 3,5 · 5 · 7 mm), o fundo e a seta.", true),
C("p7-simbolo", "Símbolo", "estrela", "Símbolo 2D: norte, seta, ponto de referência, escala gráfica."),
C("p7-nivel-cota", "Nível de\ncota", "niveis", "Nível de cota: o símbolo de nível ▼ com nome e cota, SÓ no desenho (não muda o modelo). Clique onde vai: no corte e na elevação a cota é lida da altura clicada; na planta, ou digitando, vale o valor que você escrever. Sai na folha e no PDF."),
C("p7-nota-chave", "Nota-chave", "chave", "Nota-chave: a chave num quadro na vista e o texto na Legenda.")
]);
B.acrescentar("anotar", "Anotar", "Detalhe", [
C("p7-linha-detalhe", "Linha de\ndetalhe", "pincel", "Linha de detalhe só desta vista, com estilo de linha (finas, médias, grossas, ocultas, centro, projeção, demolido): clique os pontos, Enter termina. Também círculo e arco (Propriedades da ferramenta).", true),
C("p7-regiao", "Região\npreenchida", "area", "Região preenchida: clique o contorno (Enter ou clique no 1º ponto fecha) com o padrão de preenchimento (concreto, alvenaria, terra, areia, madeira…)."),
C("p7-mascara", "Região de\nmascaramento", "quadrado", "Região de mascaramento: esconde o modelo por baixo (papel branco), sem borda."),
C("p7-componente", "Componente\nde detalhe", "bloco", "Componente de detalhe da biblioteca RA (bloco cerâmico, bloco de concreto, madeira, perfil U, junta): clique onde vai."),
C("p7-legenda", "Legenda", "lista", "Legenda da vista: lista os estilos de linha, os padrões, os componentes e as notas-chave usados nela."),
C("p7-estilos-linha", "Estilos de\nlinha", "pincel", "Estilos de linha: os 9 da RA (só leitura) e os do projeto — novo, duplicar, renomear, excluir; nome, espessura (pena em mm de papel), cor e padrão de linha. A linha de detalhe passa a oferecer os estilos do projeto.", false, "botao"),
C("p7-padroes-linha", "Padrões de\nlinha", "pincel", "Padrões de linha: contínua, tracejada, traço-ponto, pontilhada, traço-dois-pontos e os do Padrão RA; crie o seu por uma sequência de traço, espaço e ponto em mm de papel.", false, "botao")
]);
B.acrescentar("gerenciar", "Gerenciar", "Estilos de linha", [
C("gerenc-estilos-linha", "Estilos de\nlinha", "pincel", "Estilos de linha do projeto (e os 9 da RA, só leitura): novo, duplicar, renomear, excluir; nome, espessura, cor e padrão.", true, "botao"),
C("gerenc-padroes-linha", "Padrões de\nlinha", "pincel", "Padrões de linha (traço, espaço, ponto em mm de papel): os da RA e os do projeto.", false, "botao")
]);
B.acrescentar("anotar", "Anotar", "Revisão", [
C("p7-nuvem", "Nuvem de\nrevisão", "nuvem", "Nuvem de revisão ligada a uma revisão do projeto: clique o contorno, Enter fecha. O número da revisão aparece no identificador e a revisão vai para o carimbo.", true),
C("p7-revisoes", "Revisões do\nprojeto", "calendario", "Revisões do projeto (número, data, descrição, emitido por) — a tabela que o carimbo das pranchas mostra.", false, "botao")
]);
Object.keys(m).forEach(function (D) { if (B._EXCLUSIVOS && B._EXCLUSIVOS.indexOf(D) < 0) B._EXCLUSIVOS.push(D); });
Object.keys(m).forEach(function (D) {
z[D] = function (E) {
if (E && E.ligado === false) { A.desarmar(); h("Ferramenta desligada."); return true; }
return A.armar(D) !== false;
};
});
z["p7-tipos"] = function () { A.dialogoTipos(); return true; };
z["p7-estilos-linha"] = z["gerenc-estilos-linha"] = function () { A.dialogoEstilosLinha(); return true; };
z["p7-padroes-linha"] = z["gerenc-padroes-linha"] = function () { A.dialogoPadroesLinha(); return true; };
z["p7-revisoes"] = function () { A.dialogoRevisoes(); return true; };
this._ligarTeclado();
return true;
},
vistaAtiva: function () {
var z = g(); if (!z) return null;
var A = null; try { A = a.Gestao && a.Gestao._bimVxEst ? a.Gestao._bimVxEst().ativa : null; } catch (C) { A = null; }
if (A && z.ehVista2d(A) && z._cache[A]) return A;
if (this._ultimaVista && z._cache[this._ultimaVista]) return this._ultimaVista;
var B = Object.keys(z._cache || {}).filter(function (C) { return z._cache[C] && z._cache[C].el; });
return B[0] || null;
},
armar: function (z) {
var A = m[z]; if (!A) return false;
var B = g();
if (!this.vistaAtiva() && B) {
try { var C = B.niveis()[0]; if (C) B.abrir(B.idPlanta(C.id)); } catch (H) {}
}
if (!this.vistaAtiva()) { i("A anotação vai numa vista 2D: abra uma planta ou um corte (Analisar › Planta baixa).", "aviso"); return false; }
try {
var D = a.Gestao, E = D && D._bimVxEst ? D._bimVxEst().ativa : null, F = this.vistaAtiva();
if (B && B.abrir && E && !B.ehVista2d(E) && F !== E) B.abrir(F);
} catch (H) {}
this._limparPrevia();
try { var G = a.BimCotasUI; if (G && G.definirContinua && /^(p7-cota-alinhada|p7-cota-linear|cota-continua)$/.test(z)) G.definirContinua(z === "cota-continua"); } catch (H) {}
this._f = { cmd: z, def: A, refs: [], pts: [], fase: 0 };
this._sel = null;
this._marcarVistas(true);
try { if (a.BimShell) a.BimShell.pintarProps(this.esquemaFerramenta()); } catch (H) {}
h(this.dica());
if (a.FerramaoGeral) a.FerramaoGeral.revisar();
return true;
},
desarmar: function () {
var z = this._f; this._f = null; this._limparPrevia(); this._marcarVistas(false); if (a.FerramaoGeral) a.FerramaoGeral.revisar();
try { if (z && a.BimRibbon) a.BimRibbon.setAtivo(z.cmd, false); if (a.BimShell && a.BimShell.repintarFita) a.BimShell.repintarFita(); } catch (A) {}
try { if (a.BimShell) a.BimShell.pintarProps(null); } catch (A) {}
},
_marcarVistas: function (z) {
var A = g(); if (!A) return;
Object.keys(A._cache || {}).forEach(function (B) { var C = A._cache[B]; if (C && C.el) { if (z) C.el.setAttribute("data-a7-ferr", "1"); else C.el.removeAttribute("data-a7-ferr"); } });
try { if (a.BimSelecao && a.BimSelecao.mudou) a.BimSelecao.mudou(); } catch (B) {}
},
dica: function () {
var z = this._f; if (!z) return "";
var A = z.def;
if (A.k === "cota") {
if (A.cota === "linear" || A.cota === "alinhada") return z.refs.length < 2 ? A.rotulo + ": clique a " + (z.refs.length ? "próxima" : "1ª") + " referência (face, eixo, ponta, meio ou furo da peça; Tab alterna face/eixo). Esc sai." : A.rotulo + ": mais uma referência faz cadeia; clique no VAZIO (longe de peça e de eixo) para posicionar a linha — Enter põe a linha por fora do desenho.";
if (A.cota === "coordenada") return z.refs.length ? "Cota por coordenada: clique o próximo ponto; Enter (ou clique no vazio) termina. Tab alterna face/eixo. Esc sai." : "Cota por coordenada: clique a ORIGEM. Esc sai.";
if (A.cota === "angular") return z.refs.length < 2 ? "Cota angular: clique a " + (z.refs.length ? "2ª" : "1ª") + " linha." : "Cota angular: clique onde passa o arco.";
if (A.cota === "elevacao") return z.refs.length ? "Cota de elevação: clique onde vai o texto." : "Cota de elevação: clique o ponto.";
if (A.cota === "inclinacao") return "Inclinação: clique numa água da cobertura (planta) ou dois pontos (corte).";
return z.refs.length ? A.rotulo + ": clique onde vai o texto." : A.rotulo + ": clique no contorno do círculo ou do arco.";
}
if (A.k === "nivelCota") return "Nível de cota: clique onde vai o símbolo" + (this.opcoes().nivModo === "auto" ? " (a cota é lida da altura clicada no corte/elevação)." : " (cota digitada nas opções).") + " Esc sai.";
if (A.k === "linha") return "Linha de detalhe: clique os pontos; Enter termina; Esc cancela.";
if (A.k === "regiao" || A.k === "nuvem") return A.rotulo + ": clique o contorno; Enter (ou clique no 1º ponto) fecha.";
if (A.k === "texto") return this.opcoes().comLider && !z.pts.length ? "Texto com chamada: clique a ponta da seta, depois onde vai o texto." : "Texto: clique onde vai o texto.";
return A.rotulo + ": clique onde vai.";
},
esquemaFerramenta: function () {
var z = this, A = this._f, B = e(); if (!A || !B) return null;
var C = this.opcoes(), D = this.estado(), E = A.def, F = [];
function G(L, M, N, O) { return { id: L, rotulo: M, tipo: "lista", valor: N, opcoes: O }; }
if (E.k === "cota") {
var H = B.ESTILO_DA_COTA[E.cota], I = B.tiposCota(D).filter(function (L) { return L.estilo === H; });
F.push(G("tipoCota", "Tipo de cota", C.tipoCota && I.some(function (L) { return L.id === C.tipoCota; }) ? C.tipoCota : (I[0] || {}).id, I.map(function (L) { return { id: L.id, rotulo: L.nome }; })));
if (E.cota === "linear" || E.cota === "coordenada") F.push(G("orient", "Direção", C.orient, [{ id: "auto", rotulo: "Automática" }, { id: "h", rotulo: "Horizontal" }, { id: "v", rotulo: "Vertical" }]));
var J = a.BimCotasUI;
if (J && J.paramsFerramenta) F = F.concat(J.paramsFerramenta());
}
if (E.k === "texto") {
F.push(G("tipoTexto", "Tipo de texto", C.tipoTexto, B.tiposTexto(D).map(function (L) { return { id: L.id, rotulo: L.nome }; })));
F.push({ id: "comLider", rotulo: "Com chamada (seta)", tipo: "sim-nao", valor: !!C.comLider });
}
if (E.k === "nivelCota") {
F.push({ id: "nivNome", rotulo: "Nome do nível", tipo: "texto", valor: C.nivNome });
F.push(G("nivModo", "Cota", C.nivModo, [{ id: "auto", rotulo: "Lida da altura clicada" }, { id: "digitada", rotulo: "Digitada" }]));
if (C.nivModo === "digitada") F.push({ id: "nivCota", rotulo: "Cota (m)", tipo: "texto", valor: C.nivCota });
F.push(G("nivLado", "Texto", C.nivLado, [{ id: "dir", rotulo: "À direita do símbolo" }, { id: "esq", rotulo: "À esquerda do símbolo" }]));
}
if (E.k === "simbolo") F.push(G("simbolo", "Símbolo", C.simbolo, Object.keys(B.SIMBOLOS).map(function (L) { return { id: L, rotulo: B.SIMBOLOS[L].nome }; })));
if (E.k === "linha") {
F.push(G("estilo", "Estilo de linha", C.estilo, B.estilosLinha(D).filter(function (L) { return !L.invisivel; }).map(function (L) { return { id: L.id, rotulo: L.nome }; })));
F.push(G("forma", "Forma", C.forma, [{ id: "linhas", rotulo: "Linhas (pontos)" }, { id: "circulo", rotulo: "Círculo (centro e raio)" }, { id: "arco", rotulo: "Arco (centro, início e fim)" }]));
}
if (E.k === "regiao" && !E.mascara) {
F.push(G("padrao", "Padrão de preenchimento", C.padrao, Object.keys(B.PADROES).map(function (L) { return { id: L, rotulo: L }; })));
F.push(G("estilo", "Estilo da borda", C.estilo, B.estilosLinha(D).map(function (L) { return { id: L.id, rotulo: L.nome }; })));
}
if (E.k === "componente") F.push(G("comp", "Componente", C.comp, Object.keys(B.COMPONENTES).map(function (L) { return { id: L, rotulo: B.COMPONENTES[L].nome }; })));
if (E.k === "nuvem") {
var K = B.revisoes(D);
F.push(G("revisao", "Revisão", C.revisao && K.some(function (L) { return L.id === C.revisao; }) ? C.revisao : (K.length ? K[K.length - 1].id : "__nova"),
K.map(function (L) { return { id: L.id, rotulo: L.numero + (L.descricao ? " — " + L.descricao : "") }; }).concat([{ id: "__nova", rotulo: "Nova revisão (" + B.proximoNumero(D) + ")" }])));
F.push({ id: "revisoes", rotulo: "Revisões", tipo: "botao", rotuloBotao: "Revisões do projeto…", fn: function () { z.dialogoRevisoes(); } });
}
return { daVista: false, semEditarTipo: true, titulo: E.rotulo, icone: "regua", secoes: [{ nome: "Ferramenta", params: F }],
onMudar: function (L, M) {
if (/^bct-/.test(L) && a.BimCotasUI) { a.BimCotasUI.mudarCfg(L, M); return z.esquemaFerramenta(); }
z.opcoes()[L] = M; z._gravarOpc(); return z.esquemaFerramenta();
} };
},
_tol: function (z, A) {
var B = g(), C = B && B._cache[z]; if (!C || !C.svg || !C.svg.getScreenCTM) return 0.08;
var D = C.svg.getScreenCTM(); return D && D.a ? (A || 9) / D.a : 0.08;
},
_cotaDoNivel: function (z, A, B) {
var C = g(), D = C && C.def ? C.def(z) : null;
if (B.nivModo !== "digitada") {
if (D && D.tipo === "corte") return { cota: Math.round(-A[1] * 1000) / 1000, auto: true };
if (D && D.nivel && isFinite(d(D.nivel.y, NaN))) return { cota: Math.round(d(D.nivel.y, 0) * 1000) / 1000, auto: true };
}
var E = String(B.nivCota == null ? "" : B.nivCota).trim(), F = Number(E.indexOf(",") >= 0 ? E.replace(/\./g, "").replace(",", ".") : E);
if (String(B.nivCota == null ? "" : B.nivCota).trim() === "" || !isFinite(F)) return null;
return { cota: F, auto: false };
},
_nivelY: function (z) { var A = g(), B = A && A.def ? A.def(z) : null; return B && B.nivel ? d(B.nivel.y, 0) : null; },
_op: function (z) {
var A = f(); if (!A || !A.b2Op) { i("O editor do modelo não está aberto.", "erro"); return false; }
var B = a.DetalheIsoUI && a.DetalheIsoUI.aplicarOp ? a.DetalheIsoUI.aplicarOp(z) : null;
var C = B === null ? A.b2Op(z) : B;
if (!C) i("Não consegui gravar a anotação (dado inválido).", "aviso");
return C;
},
clique2d: function (z, A, B) {
if (!this.ativo()) return false;
this._ultimaVista = z;
var C = this._f;
if (C && a.BimRibbon && !a.BimRibbon.ativo(C.cmd)) { this.desarmar(); C = null; }
if (!C) {
var D = A && A.target && A.target.closest ? A.target.closest("[data-a7]") : null, E = null, F = !!(A && (A.ctrlKey || A.metaKey));
var G = false; try { G = !!(a.BimPlantaModelar && a.BimPlantaModelar.ativo() && a.BimPlantaModelar.ferramenta()); } catch (ia) {}
if (!D && !F && A && typeof document !== "undefined" && document.elementsFromPoint && isFinite(A.clientX)) {
try { var H = document.elementsFromPoint(A.clientX, A.clientY) || []; for (var I = 0; I < H.length && I < 12; I++) { var J = H[I]; if (J && J.closest && J.closest(".d2-amb-tag[data-d2-rotulo]") && /d2-amb-(tx|alvo)/.test(J.getAttribute && J.getAttribute("class") || "")) { if (this._sels.length) this.selecionar(null, z); return false; } } } catch (ia) {}
}
var K = !D && !G && A && A.target && A.target.closest && !this._identArmado() ? A.target.closest("[data-d2-ident-id]") : null;
if (!D && !K && A) { var L = this._pertoUtil(z, A, B); if (L) { D = L.item; E = L.tx; } }
var M = null;
if (D && !D.getAttribute("data-a7") && D.getAttribute("data-cm") != null) { M = G ? null : D; D = null; E = null; }
if (!D && !K && !M && !G && A && A.target && A.target.closest) M = A.target.closest("[data-cm]");
var N = D ? D.getAttribute("data-a7") : (K ? K.getAttribute("data-d2-ident-id") : (M ? "cm:" + z + "|" + M.getAttribute("data-cm") : null));
if (N != null) {
N = String(N);
if (F) { this.alternar(N, z); return true; }
var O = this._sels.indexOf(N) >= 0;
if (O && this._sels.length === 1 && D && B && this._arrastoInicio(z, A, B, E)) return true;
if (!O) this._definirSel([N], z);
if (B) this._gpInicio(z, A, B, N, O);
return true;
}
if (this._sels.length && !F) { this.selecionar(null, z); }
return false;
}
if (!B) return true;
var P = e(), Q = this.estado(), R = C.def, S = this.opcoes(), T = /^d2c-/.test(z), U = this._tol(z), V = { x: B[0], y: B[1] };
if (C.vista && C.vista !== z) { C.refs = []; C.pts = []; }
C.vista = z;
if (R.k === "cota") return this._cliqueCota(z, B, Q, C, R, S, T, U);
if (R.k === "texto") {
if (S.comLider && !C.pts.length) { C.pts.push(V); h(this.dica()); return true; }
var W = C.pts[0] || null; C.pts = [];
this._pedirTexto("Texto", "", function (ia) {
var ja = P.opTexto({ id: k(), vista: z, x: B[0], y: B[1], texto: ia, tipoTexto: S.tipoTexto, comLider: !!W, lx: W && W.x, ly: W && W.y });
if (!ja.ok) { i(ja.motivo, "aviso"); return; }
o._op(ja.op); h("Texto colocado. Clique outro lugar ou Esc.");
});
return true;
}
if (R.k === "nivelCota") {
var X = this._cotaDoNivel(z, B, S);
if (X == null) { i("Digite a cota do nível nas opções da ferramenta (em metros, ex.: 3,00).", "aviso"); return true; }
var Y = P.opNivelCota({ id: k(), vista: z, x: B[0], y: B[1], nomeNivel: S.nivNome, cotaZ: X.cota, lado: S.nivLado, auto: X.auto });
if (!Y.ok) { i(Y.motivo, "aviso"); return true; }
this._op(Y.op); h("Nível de cota colocado: " + P.textoNivelCota(Y.op) + ". Clique outro lugar ou Esc.");
return true;
}
if (R.k === "simbolo") { var Z = P.opSimbolo({ id: k(), vista: z, x: B[0], y: B[1], simbolo: S.simbolo }); if (Z.ok) this._op(Z.op); return true; }
if (R.k === "componente") { var _ = P.opComponente({ id: k(), vista: z, x: B[0], y: B[1], comp: S.comp }); if (_.ok) this._op(_.op); return true; }
if (R.k === "legenda") { var $ = P.opLegenda({ id: k(), vista: z, x: B[0], y: B[1] }); if ($.ok) { this._op($.op); this.desarmar(); } return true; }
if (R.k === "notaChave") {
this._pedirNota(function (ia, ja) { var ka = P.opNotaChave({ id: k(), vista: z, x: B[0], y: B[1], chave: ia, texto: ja }); if (!ka.ok) { i(ka.motivo, "aviso"); return; } o._op(ka.op); });
return true;
}
if (R.k === "linha" && S.forma !== "linhas") {
C.pts.push(V);
if (S.forma === "circulo" && C.pts.length === 2) {
var aa = C.pts[0], ba = Math.sqrt(Math.pow(V.x - aa.x, 2) + Math.pow(V.y - aa.y, 2)); C.pts = [];
var ca = P.opLinha({ id: k(), vista: z, estilo: S.estilo, arco: { cx: aa.x, cy: aa.y, r: ba } }, Q); if (ca.ok) this._op(ca.op);
} else if (S.forma === "arco" && C.pts.length === 3) {
var da = C.pts[0], ea = C.pts[1], fa = C.pts[2], ga = Math.sqrt(Math.pow(ea.x - da.x, 2) + Math.pow(ea.y - da.y, 2)); C.pts = [];
var ha = P.opLinha({ id: k(), vista: z, estilo: S.estilo, arco: { cx: da.x, cy: da.y, r: ga, a0: Math.atan2(ea.y - da.y, ea.x - da.x), a1: Math.atan2(fa.y - da.y, fa.x - da.x) } }, Q); if (ha.ok) this._op(ha.op);
}
this._previa(z, B); return true;
}
if (R.k === "linha" || R.k === "regiao" || R.k === "nuvem") {
if (C.pts.length >= 3 && R.k !== "linha" && Math.sqrt(Math.pow(V.x - C.pts[0].x, 2) + Math.pow(V.y - C.pts[0].y, 2)) < U) { this.concluir(); return true; }
C.pts.push(V); this._previa(z, B); h(this.dica()); return true;
}
return true;
},
_cliqueCota: function (z, A, B, C, D, E, F, G) {
var H = e(), I = { x: A[0], y: A[1] }, J = D.cota, K = this;
function L(aa) {
var ba = { id: k(), vista: z, cota: J, refs: C.refs, tipoCota: E.tipoCota || undefined };
Object.keys(aa || {}).forEach(function (fa) { ba[fa] = aa[fa]; });
var ca = a.BimCotasUI; if (ca && ca.ajustarCota2d) ca.ajustarCota2d(ba, B, z);
var da = H.opCota(ba); if (!da.ok) { i(da.motivo, "aviso"); return false; }
if (da.op.tipoCota && !H.tiposCota(B).some(function (fa) { return fa.id === da.op.tipoCota && fa.estilo === H.ESTILO_DA_COTA[J]; })) delete da.op.tipoCota;
C.refs = []; K._limparPrevia();
var ea = K._op(da.op);
if (ea) h(D.rotulo + " criada. Clique a próxima ou Esc.");
return ea;
}
var M = { corte: F, vista: z };
if (J === "linear" || J === "alinhada" || J === "coordenada") {
var N = this._acharCota(B, A, G, z, F, null);
if (J !== "coordenada") {
var O = null;
if (N && !C.refs.some(function (aa) { return o._mesmaRef(aa, N.ref); })) O = N.ref;
else if (!N) O = { x: I.x, y: I.y };
if (O) { C.vista = z; return this._aposRef(z, A, B, C, D, O, F); }
return true;
}
if (N && !C.refs.some(function (aa) { return o._mesmaRef(aa, N.ref); })) { C.refs.push(N.ref); h(this.dica() + " (" + N.rotulo + ")"); this._previa(z, A); return true; }
if (C.refs.length < 2) { C.refs.push({ x: I.x, y: I.y }); this._previa(z, A); h(this.dica()); return true; }
var P = J !== "alinhada" ? (E.orient === "h" || E.orient === "v" ? E.orient : this._orientAuto(B, C.refs, A, F)) : undefined;
var Q = { tipo: "cota", cota: J, refs: C.refs, orient: P, off: 0, vista: z };
return L({ orient: P, off: H.offsetPara(B, Q, A, M) }) || true;
}
if (J === "angular") {
if (C.refs.length < 2) {
var R = H.acharRef(B, A, G, "linha", z);
if (!R || R.ref.r === "centro") R = this._acharLinhaDesenho(B, A, G, z);
if (!R) { i("Clique perto de uma linha (face ou aresta de peça, eixo, linha de detalhe).", "aviso"); return true; }
C.refs.push(R.ref); h(this.dica() + " (" + (R.rotulo || "linha") + ")"); return true;
}
var S = { tipo: "cota", cota: J, refs: C.refs, off: 1 };
return L({ off: H.offsetPara(B, S, A, {}) }) || true;
}
if (J === "radial" || J === "diametro" || J === "arco") {
if (!C.refs.length) {
var T = H.acharRef(B, A, G, "circulo", z);
if (!T) { i(F ? "No corte o círculo é o de detalhe: desenhe um círculo/arco (Linha de detalhe) ou cote o pilar circular na planta." : "Clique no contorno de um pilar circular, de uma parede curva ou de um círculo/arco de detalhe.", "aviso"); return true; }
C.refs.push(T.ref); h(this.dica()); return true;
}
var U = H.medirCota(B, { tipo: "cota", cota: J, refs: C.refs }, M);
var V = U.ok ? Math.atan2(A[1] - U.geo.c[1], A[0] - U.geo.c[0]) : 0;
var W = U.ok ? Math.sqrt(Math.pow(A[0] - U.geo.c[0], 2) + Math.pow(A[1] - U.geo.c[1], 2)) - U.geo.r : 0.3;
return L({ ang: V, off: W }) || true;
}
if (J === "elevacao") {
if (!C.refs.length) {
var X = this._acharCota(B, A, G, z, F, F ? null : "topo");
var Y = X && X.ref.r === "p3" ? X : (F ? (X || { ref: { x: I.x, y: I.y } }) : H.acharRef(B, A, G, "topo", z, null, { yMax: this._optDesenho(z).yCorte }));
if (Y.ref.r === "nivel") Y.ref.yRef = this._nivelY(z) || 0;
C.refs.push(Y.ref); h(this.dica()); return true;
}
return L({ lx: A[0], ly: A[1] }) || true;
}
if (J === "inclinacao") {
if (!F) {
var Z = H.acharRef(B, A, G, "plano", z);
if (!Z) {
var _ = this._acharCota(B, A, G, z, false, null);
if (_ && _.ref.r === "p3") { C.refs.push(_.ref); if (C.refs.length >= 2) return L({}) || true; h("Inclinação: clique o 2º ponto."); return true; }
i("Clique dentro de uma água da cobertura (ou em dois pontos de uma peça).", "aviso"); return true;
}
C.refs = [Z.ref]; return L({}) || true;
}
var $ = this._acharCota(B, A, G, z, true, null);
C.refs.push($ ? $.ref : { x: I.x, y: I.y });
if (C.refs.length >= 2) return L({}) || true;
return true;
}
return true;
},
_contCfg: function () { var z = a.BimCotasUI; return z && z.config ? z.config() : { continua: false, espPapel: 7, lado: "auto" }; },
_aposRef: function (z, A, B, C, D, E, F) {
var G = e(), H = a.BimCotaRapida, I = this._contCfg();
if (!H || !I.continua) {
C.refs.push(E);
if (C.refs.length >= 2 || !H) { if (C.refs.length >= 2 && H) { var J = C.refs.slice(0, 2); C.refs = []; this._cotaRapida(z, J, A); return true; } }
this._previa(z, A); h(this.dica()); return true;
}
var K = G.indice(B), L = { corte: F, vista: z };
function M(S) { var T = G.resolverRef(K, S, L); return T && T.ok ? [T.p[0], T.p[1], 0] : null; }
var N = C.refs.map(M).filter(function (S) { return !!S; }), O = M(E);
if (!O) { i("Não achei esse ponto na vista.", "aviso"); return true; }
var P = H.acrescentar({ pts: N }, O, I.virar);
if (P.acao === "ignora") return true;
if (P.acao === "vira") {
var Q = C.refs[C.refs.length - 1], R = C.refs.slice();
C.refs = [Q, E];
this._cotaRapida(z, R, A);
h("Virou de direção: outra cadeia começou no último ponto. Enter termina."); this._previa(z, A); return true;
}
C.refs.push(E); this._previa(z, A); h(this.dica()); return true;
},
_cotaRapida: function (z, A, B) {
var C = this._f, D = C && C.def; if (!D || A.length < 2) return false;
var E = e(), F = this.estado(), G = this.opcoes(), H = /^d2c-/.test(z), I = a.BimCotaRapida, J = this._contCfg(), K = g(), L = D.cota, M;
var N = E.indice(F), O = { corte: H, vista: z }, P = E.resolverRef(N, A[0], O), Q = E.resolverRef(N, A[1], O);
if (L === "linear") M = (G.orient === "h" || G.orient === "v") ? G.orient : this._orientAuto(F, A, null, H);
else if (L === "alinhada" && P.ok && Q.ok) {
var R = I.direcaoAuto([P.p[0], P.p[1], 0], [Q.p[0], Q.p[1], 0], "xy", I.teclas().shift);
if (R === "h" || R === "v") { L = "linear"; M = R; }
}
var S = 50; try { S = K.estilo(z).escala || 50; } catch (Y) {}
var T = I.offsetPadrao({ vista: H ? "corte" : "planta", escala: S, espPapel: J.espPapel });
var U = { id: k(), vista: z, cota: L, refs: A, off: this._offFora(A, L, M, z, T, B, J.lado), orient: M, tipoCota: G.tipoCota || undefined };
var V = a.BimCotasUI; if (V && V.ajustarCota2d) V.ajustarCota2d(U, F, z);
var W = E.opCota(U); this._limparPrevia();
if (!W.ok) { i(W.motivo, "aviso"); return false; }
var X = this._op(W.op); if (X) h(D.rotulo + " criada (Ctrl+Z desfaz). Clique a próxima, ou Esc.");
return X;
},
_mesmaRef: function (z, A) {
if (!z || !A || z.el == null || z.el !== A.el || z.r !== A.r || z.k !== A.k || z.i !== A.i || z.el2 !== A.el2) return false;
function B(C) { return Math.round(d(C, 0) * 1e5); }
if (z.k === "loc") return B(z.u) === B(A.u) && B(z.v) === B(A.v) && B(z.w) === B(A.w);
if (z.k === "aresta") return JSON.stringify([z.a, z.b]) === JSON.stringify([A.a, A.b]);
return true;
},
_orientAuto: function (z, A, B, C) {
var D = e(), E = D.indice(z), F = { corte: C, vista: this._f && this._f.vista }, G = D.resolverRef(E, A[0], F), H = D.resolverRef(E, A[A.length - 1], F);
if (!G.ok || !H.ok) return "h";
return Math.abs(H.p[0] - G.p[0]) >= Math.abs(H.p[1] - G.p[1]) ? "h" : "v";
},
_acharCota: function (z, A, B, C, D, E) {
var F = this._tabC; if (F && F.id === C && A && Math.abs(A[0] - F.p[0]) + Math.abs(A[1] - F.p[1]) <= F.raio) return F.lista[F.i];
return this._acharCota0(z, A, B, C, D, E);
},
_listaCota: function (z, A, B, C, D, E) {
var F = e(), G = a.BimCotas, H = [], I = {};
function J(Q) { if (!Q || !Q.ref) return; var R = JSON.stringify(Q.ref); if (I[R]) return; I[R] = 1; H.push(Q); }
J(this._acharCota0(z, A, B, C, D, E));
var K = a.BimCotasUI, L = K && K.cfg ? K.cfg().pref : "auto";
var M = D || E === "topo" ? null : F.acharRef(z, A, B, E, C, L);
var N = this._candCache, O = [];
if (G && N && N.pts) N.pts.forEach(function (Q) { var R = G.maisPerto([Q], A, B); if (R) O.push(R); });
var P = E === "topo" || !G ? null : this._encaixeDesenho(z, A, B, C, F.projDe ? F.projDe(C) : { tipo: "planta" }, false);
if (P) O.push(P); if (M) O.push(M);
O.sort(function (Q, R) { return ((Q.cl != null ? Q.cl : 3) - (R.cl != null ? R.cl : 3)) || (Q.dist - R.dist); });
O.forEach(J);
return H;
},
_acharCota0: function (z, A, B, C, D, E) {
var F = e(), G = a.BimCotas, H = a.BimCotasUI, I = H && H.cfg ? H.cfg().pref : "auto";
var J = D || E === "topo" ? null : F.acharRef(z, A, B, E, C, I);
if (!G) return J;
var K = F.projDe ? F.projDe(C) : (D ? null : { tipo: "planta" }); if (!K) return J;
var L = this._candCache, M = I === "face" ? "face" : "auto";
if (!L || L.st !== z || L.id !== C || L.modo !== M) L = this._candCache = { st: z, id: C, modo: M, pts: G.candidatosVista(z, K, { modo: M, yEixo: 0, yCorte: D ? null : this._optDesenho(C).yCorte }) };
var N = L.pts;
if (E === "topo") N = N.filter(function (T) { return T.ref && T.ref.k === "topo"; });
var O = G.maisPerto(N, A, B);
var P = E === "topo" || I === "eixo" ? null : this._encaixeDesenho(z, A, B, C, K, false);
var Q = G.CLASSE || {}, R = [];
if (O) R.push({ o: O, cl: O.cl != null ? O.cl : (Q[O.tipo] != null ? Q[O.tipo] : 5) });
if (P && (P.tipo === "fim" || !J)) R.push({ o: P, cl: P.tipo === "fim" ? 0 : 3 });
R.sort(function (T, U) { return (T.cl - U.cl) || (T.o.dist - U.o.dist); });
var S = R.length ? R[0].o : null;
if (!S) return J;
if (J && !(S.dist <= J.dist + 0.3 * B)) return J;
return { ref: S.ref, dist: S.dist, rotulo: S.rotulo, p: S.p, tipo: S.tipo };
},
_candDesenho: function (z) {
var A = g(), B = A && A._cache ? A._cache[z] : null, C = a.BimCotas; if (!B || !B.dados || !C || !C.candidatosDesenho) return null;
if (!this._desCache || this._desCache.dados !== B.dados) this._desCache = { dados: B.dados, cand: C.candidatosDesenho(B.dados) };
return this._desCache.cand;
},
_optDesenho: function (z) { var A = g(), B = A && A.def ? A.def(z) : null; return { yCorte: B && B.nivel ? d(B.nivel.y, 0) + d(B.altura, 1.2) : 0 }; },
_encaixeDesenho: function (z, A, B, C, D, E) {
var F = a.BimCotas, G = this._candDesenho(C); if (!G || !F.encaixeDesenho) return null;
var H = this._optDesenho(C); H.soCantos = !!E;
return F.encaixeDesenho(z, G, A, B, D, H);
},
_acharLinhaDesenho: function (z, A, B, C) {
var D = e(), E = a.BimCotas, F = this._candDesenho(C); if (!F || !E || !E.linhaDesenho) return null;
var G = D.projDe ? D.projDe(C) : null; if (!G) return null;
return E.linhaDesenho(z, F, A, B, G, this._optDesenho(C));
},
concluir: function () {
var z = this._f, A = e(); if (!z || !A || !z.vista) return false;
var B = z.def, C = this.opcoes(), D = z.vista, E = null;
if (B.k === "cota" && (B.cota === "linear" || B.cota === "alinhada") && z.refs.length >= 2 && a.BimCotaRapida) {
var F = z.refs.slice(); z.refs = []; return this._cotaRapida(D, F, null);
}
if (B.k === "cota" && (B.cota === "linear" || B.cota === "alinhada" || B.cota === "coordenada") && z.refs.length >= 2) {
var G = B.cota !== "alinhada" ? (C.orient === "h" || C.orient === "v" ? C.orient : this._orientAuto(this.estado(), z.refs, null, /^d2c-/.test(D))) : undefined;
var H = { id: k(), vista: D, cota: B.cota, refs: z.refs, off: this._offFora(z.refs, B.cota, G, D), orient: G, tipoCota: C.tipoCota || undefined };
var I = a.BimCotasUI; if (I && I.ajustarCota2d) I.ajustarCota2d(H, this.estado(), D);
E = A.opCota(H);
z.refs = [];
} else if (B.k === "linha" && z.pts.length >= 2) { E = A.opLinha({ id: k(), vista: D, pts: z.pts, estilo: C.estilo }, this.estado()); z.pts = []; }
else if (B.k === "regiao" && z.pts.length >= 3) { E = A.opRegiao({ id: k(), vista: D, pts: z.pts, padrao: C.padrao, estilo: B.mascara ? null : C.estilo, mascara: !!B.mascara }, this.estado()); z.pts = []; }
else if (B.k === "nuvem" && z.pts.length >= 3) {
var J = this.estado(), K = A.revisoes(J), L = C.revisao && K.some(function (O) { return O.id === C.revisao; }) ? C.revisao : (K.length ? K[K.length - 1].id : null);
if (!L || C.revisao === "__nova") {
var M = A.opRevisao({ id: "rv" + Date.now().toString(36), numero: A.proximoNumero(J), data: l(), descricao: "Revisão " + A.proximoNumero(J).replace(/^R/, ""), emitidoPor: this._usuario() });
if (!M.ok || !this._op(M.op)) return false;
L = M.op.id; this.opcoes().revisao = L; this._gravarOpc();
try { if (a.BimShell) a.BimShell.pintarProps(this.esquemaFerramenta()); } catch (O) {}
i("Revisão " + M.op.numero + " criada (" + M.op.data + "). Edite em Detalhar › Revisões do projeto.", "ok");
}
E = A.opNuvem({ id: k(), vista: D, pts: z.pts, revisao: L }); z.pts = [];
}
this._limparPrevia();
if (!E) return false;
if (!E.ok) { i(E.motivo, "aviso"); return false; }
var N = this._op(E.op); if (N) h(B.rotulo + " criada. Continue, ou Esc.");
return N;
},
_offFora: function (z, A, B, C, D, E, F) {
D = D > 0 ? D : 0.6;
var G = e(), H = this.estado(), I = g(), J = I && I._cache ? I._cache[C] : null, K = J && (J.vbTotal || J.vb);
try {
var L = G.medirCota(H, { tipo: "cota", cota: A, refs: z, orient: B, off: 0, vista: C }, { corte: /^d2c-/.test(C), vista: C });
if (!L.ok || !L.geo || !L.geo.t || !K) return D;
var M = L.geo.t, N = L.geo.lineT, O = L.geo.pts.map(function (S) { return S[0] * M[0] + S[1] * M[1]; });
var P = (K.x + K.w / 2) * M[0] + (K.y + K.h / 2) * M[1];
var Q = P > N ? -1 : 1;
if (F === "mouse" && E) Q = (E[0] * M[0] + E[1] * M[1]) > N ? 1 : -1;
else if (F === "fixo") Q = 1;
var R = Q > 0 ? Math.max.apply(null, O) : Math.min.apply(null, O);
return Math.round((R - N + Q * D) * 1e4) / 1e4;
} catch (S) { return D; }
},
_usuario: function () { try { var z = a.Auth && a.Auth._usuario; return (z && (z.nome || z.email)) ? String(z.nome || z.email).slice(0, 60) : ""; } catch (A) { return ""; } },
_previa: function (z, A) {
var B = this._f, C = g(), D = C && C._cache[z]; if (!B || !D || !D.svg) return;
var E = "http://www.w3.org/2000/svg", F = D.svg.querySelector(".a7-previa");
if (!F) { F = document.createElementNS(E, "path"); F.setAttribute("class", "a7-previa"); F.setAttribute("vector-effect", "non-scaling-stroke"); F.setAttribute("fill", "none"); D.svg.appendChild(F); }
var G = [], H = e(), I = this.estado(), J = /^d2c-/.test(z), K = null, L = A;
if (B.def.k === "cota") {
var M = H.indice(I), N = { corte: J, vista: z };
B.refs.forEach(function (W) { var X = H.resolverRef(M, W, N); if (X.ok) G.push([X.p[0], X.p[1]]); });
if (A && (B.def.cota === "linear" || B.def.cota === "alinhada" || B.def.cota === "coordenada" || B.def.cota === "elevacao" || B.def.cota === "inclinacao")) {
K = this._acharCota(I, A, this._tol(z), z, J, B.def.cota === "elevacao" && !J ? "topo" : null);
if (K) { var O = H.resolverRef(M, K.ref, N); if (O.ok) L = [O.p[0], O.p[1]]; }
}
} else B.pts.forEach(function (W) { G.push([W.x, W.y]); });
if (L) G.push(L);
var P = ""; G.forEach(function (W, X) { P += (X ? "L" : "M") + W[0] + " " + W[1]; });
F.setAttribute("d", P);
var Q = D.svg.querySelector(".a7-previa-tx"), R = D.svg.querySelector(".a7-previa-snap");
if (B.def.k !== "cota" || !L) { if (Q) Q.parentNode.removeChild(Q); if (R) R.parentNode.removeChild(R); return; }
var S = a.BimCotasUI, T = S && S.textoPrevia2d ? S.textoPrevia2d(I, z, B, K ? K.ref : { x: L[0], y: L[1] }) : "";
var U = this._tol(z, 1);
if (Q) Q.parentNode.removeChild(Q);
var V = K ? o.formaEncaixe(K) : null;
if (!V) { if (R) R.parentNode.removeChild(R); }
else {
if (!R || R.tagName.toLowerCase() !== "path") { if (R) R.parentNode.removeChild(R); R = document.createElementNS(E, "path"); R.setAttribute("class", "a7-previa-snap"); R.setAttribute("vector-effect", "non-scaling-stroke"); D.svg.appendChild(R); }
R.setAttribute("d", o.caminhoEncaixe(V, L[0], L[1], 4.5 * U)); R.setAttribute("data-tipo", V); R.setAttribute("data-rotulo", K.rotulo || "");
}
this._dica(T, K ? (K.rotulo || "") : "");
},
formaEncaixe: function (z) {
var A = z && z.tipo, B = z && z.ref ? z.ref.r : null;
if (A === "intersecao" || B === "cruz") return "x";
if (A === "perpendicular") return "perp";
if (A === "meio" || B === "meio") return "meio";
if (A === "centro" || B === "centro" || B === "furo") return "centro";
if (A === "fim" || /^(fim0|fim1|canto|vao0|vao1|topo|base|peitoril|verga)$/.test(String(B))) return "fim";
return "proximo";
},
caminhoEncaixe: function (z, A, B, C) {
function D(E) { return Math.round(E * 1e6) / 1e6; }
if (z === "fim") return "M" + D(A - C) + " " + D(B - C) + "H" + D(A + C) + "V" + D(B + C) + "H" + D(A - C) + "Z";
if (z === "meio") return "M" + D(A - C) + " " + D(B + C * 0.8) + "H" + D(A + C) + "L" + D(A) + " " + D(B - C) + "Z";
if (z === "x") return "M" + D(A - C) + " " + D(B - C) + "L" + D(A + C) + " " + D(B + C) + "M" + D(A - C) + " " + D(B + C) + "L" + D(A + C) + " " + D(B - C);
if (z === "perp") return "M" + D(A - C) + " " + D(B + C) + "H" + D(A + C) + "M" + D(A) + " " + D(B + C) + "V" + D(B - C);
if (z === "centro") return "M" + D(A - C) + " " + D(B) + "A" + D(C) + " " + D(C) + " 0 1 0 " + D(A + C) + " " + D(B) + "A" + D(C) + " " + D(C) + " 0 1 0 " + D(A - C) + " " + D(B);
return "M" + D(A) + " " + D(B - C) + "L" + D(A + C) + " " + D(B) + "L" + D(A) + " " + D(B + C) + "L" + D(A - C) + " " + D(B) + "Z";
},
_dica: function (z, A) {
if (typeof document === "undefined") return;
var B = this._dicaEl, C = this._ultEv, D = this;
if (!B) { B = this._dicaEl = document.createElement("div"); B.className = "a7-dica-encaixe"; B.setAttribute("role", "status"); B.style.display = "none"; document.body.appendChild(B); }
if (this._dicaT) { clearTimeout(this._dicaT); this._dicaT = null; }
var E = !(a.BimBarraSnaps && a.BimBarraSnaps.mostrarNome && !a.BimBarraSnaps.mostrarNome());
function F(G) { if (!G || !C) { B.style.display = "none"; return; } B.textContent = G; B.style.left = (C.x + 16) + "px"; B.style.top = (C.y + 16) + "px"; B.style.display = "block"; }
F(z || ""); B.setAttribute("data-valor", z || "");
B.setAttribute("data-nome", "");
if (E && A) this._dicaT = setTimeout(function () { D._dicaT = null; B.setAttribute("data-nome", A); F((z ? z + " · " : "") + A); }, 400);
},
_tirarDica: function () { if (this._dicaT) { clearTimeout(this._dicaT); this._dicaT = null; } if (this._dicaEl) this._dicaEl.style.display = "none"; },
_limparPrevia: function () {
var z = g(); if (!z) return;
Object.keys(z._cache || {}).forEach(function (A) { var B = z._cache[A]; if (!B || !B.svg) return; Array.prototype.forEach.call(B.svg.querySelectorAll(".a7-previa, .a7-previa-tx, .a7-previa-snap"), function (C) { C.parentNode.removeChild(C); }); });
this._tirarDica(); this._tabC = null;
},
mover2d: function (z, A, B) {
if (!this._f || !B) return;
if (A) this._ultEv = { x: A.clientX, y: A.clientY };
this._ultP = { id: z, p: [B[0], B[1]] };
if (this._tabC && (this._tabC.id !== z || Math.abs(B[0] - this._tabC.p[0]) + Math.abs(B[1] - this._tabC.p[1]) > this._tabC.raio)) this._tabC = null;
if (this._f.refs.length || this._f.pts.length || this._f.def.k === "cota") this._previa(z, B);
},
_ligarTeclado: function () {
if (this._tecla || typeof document === "undefined") return;
var z = this;
this._tecla = function (B) {
var C = B.target, D = C && (C.tagName === "INPUT" || C.tagName === "TEXTAREA" || C.tagName === "SELECT" || C.isContentEditable);
if (D || !z.ativo()) return;
if (B.key === "Escape" && z._f) {
if (z._f.refs.length || z._f.pts.length) {
if (z._f.def.k === "cota" && (z._f.def.cota === "linear" || z._f.def.cota === "alinhada") && z._contCfg().continua && z._f.refs.length >= 2 && z._f.vista) { var E = z._f.refs.slice(); z._f.refs = []; z._cotaRapida(z._f.vista, E, null); }
z._f.refs = []; z._f.pts = []; z._limparPrevia(); h(z.dica()); B.stopPropagation(); B.preventDefault(); return;
}
z.desarmar(); return;
}
if (B.key === "Enter" && z._f) { if (z.concluir() || z._f.def.k === "cota") { B.stopPropagation(); B.preventDefault(); } return; }
if (B.key === "Tab" && z._f && z._f.def.k === "cota" && z._ultP && !B.shiftKey) {
var F = z._ultP, G = z.estado(), H = /^d2c-/.test(F.id), I = z._tol(F.id), J = z._tabC;
if (!J) { var K = z._listaCota(G, F.p, I, F.id, H, z._f.def.cota === "elevacao" && !H ? "topo" : null); if (K.length > 1) J = z._tabC = { id: F.id, p: F.p.slice(), raio: z._tol(F.id, 3), lista: K, i: 0 }; }
if (J) {
J.i = (J.i + 1) % J.lista.length; z._previa(F.id, F.p);
h("Encaixe " + (J.i + 1) + " de " + J.lista.length + ": " + (J.lista[J.i].rotulo || "ponto") + " (Tab: o próximo). " + z.dica());
B.stopPropagation(); B.preventDefault(); return;
}
}
if (B.key === "Tab" && z._f && z._f.def.k === "cota" && a.BimCotasUI && a.BimCotasUI.alternarPref) {
var L = a.BimCotasUI.alternarPref(); z._candCache = null;
h("Encaixe: " + L + ". " + z.dica()); B.stopPropagation(); B.preventDefault(); return;
}
if (B.key === "Escape" && z._gp) { z._gpFim(true); B.stopPropagation(); B.preventDefault(); return; }
var M = false; try { var N = document.getElementById("modal-bg"); M = !!(N && N.offsetParent !== null && getComputedStyle(N).display !== "none"); } catch (S) {}
if (B.key === "Escape" && !z._f && z._sels.length && !z._arr && !M && z._vistaVisivel()) { z.selecionar(null); B.stopPropagation(); B.preventDefault(); return; }
if (B.key === "Escape" && z._arr) { z._arrastoFim(true); B.stopPropagation(); B.preventDefault(); return; }
var O = !!(B.ctrlKey || B.metaKey), P = String(B.key || "").toLowerCase();
if (!z._f && O && !B.altKey && !B.shiftKey && P === "c" && z._sels.length && z._vistaVisivel()) { z.copiar(); B.stopPropagation(); B.preventDefault(); return; }
if (O && !B.altKey && !B.shiftKey && P === "c" && !z._sels.length) z._clip = null;
var Q = false; try { var R = f(); Q = !!(R && R.selecao && (R.selecao().uids || []).length); } catch (S) {}
if (!z._f && O && !B.altKey && !B.shiftKey && P === "v" && z._clip && !Q && !M && z._vistaVisivel()) { if (z.colar()) { B.stopPropagation(); B.preventDefault(); return; } }
if (!z._f && !O && !B.altKey && z._sels.length && /^Arrow(Left|Right|Up|Down)$/.test(B.key || "") && z._vistaVisivel()) {
z.empurrar(B.key === "ArrowRight" ? 1 : B.key === "ArrowLeft" ? -1 : 0, B.key === "ArrowDown" ? 1 : B.key === "ArrowUp" ? -1 : 0, !!B.shiftKey);
B.stopPropagation(); B.preventDefault(); return;
}
if ((B.key === "Delete" || B.key === "Backspace") && !z._f && z._sels.length && !M && z._vistaVisivel()) {
z._apagarSels();
B.stopPropagation(); B.preventDefault();
}
};
document.addEventListener("keydown", this._tecla, true);
document.addEventListener("contextmenu", function (B) {
if (!z.ativo() || z._f) return;
var C = g(), D = null, E = null;
Object.keys((C && C._cache) || {}).forEach(function (J) { var K = C._cache[J]; if (!D && K && K.svg && B.target && K.svg.contains && K.svg.contains(B.target)) { D = J; E = K; } });
if (!D) return;
var F = B.target.closest ? B.target.closest(".a7-item[data-a7], .d2-ident[data-d2-ident-id]") : null, G = null;
if (F && !(z._identArmado() && F.getAttribute("data-d2-ident-id"))) G = F.getAttribute("data-a7") || F.getAttribute("data-d2-ident-id");
if (!G) { var H = z._pertoUtil(D, B, C._ptSvg ? C._ptSvg(D, B) : null); if (H && H.item) G = H.item.getAttribute("data-a7") || (H.item.getAttribute("data-cm") != null ? "cm:" + D + "|" + H.item.getAttribute("data-cm") : null); }
if (!G && B.target.closest) { var I = B.target.closest("[data-cm]"); if (I) G = "cm:" + D + "|" + I.getAttribute("data-cm"); }
if (!G) return;
B.preventDefault(); B.stopPropagation();
z.menuContexto(B.clientX, B.clientY, D, String(G));
}, true);
var A = null;
document.addEventListener("pointerdown", function (B) { if (B.button === 2) A = { x: B.clientX, y: B.clientY }; }, true);
document.addEventListener("contextmenu", function (B) {
var C = A && (Math.abs(B.clientX - A.x) + Math.abs(B.clientY - A.y)) > 6; A = null;
var D = z._f; if (!D || !z.ativo() || C || !D.vista || D.def.k !== "cota" || !(D.def.cota === "linear" || D.def.cota === "alinhada") || !z._contCfg().continua || D.refs.length < 2) return;
B.preventDefault(); B.stopPropagation(); var E = D.refs.slice(); D.refs = []; z._cotaRapida(D.vista, E, null);
}, true);
},
_pertoNaTela: function (z, A, B) {
var C = g(), D = C && C._cache ? C._cache[z] : null; if (!D || !D.svg || !A || !c(A.clientX)) return null;
var E = B || 7, F = A.clientX, G = A.clientY, H = null;
function I(X) { var Y = Math.max(X.left - F, 0, F - X.right), Z = Math.max(X.top - G, 0, G - X.bottom); return Math.sqrt(Y * Y + Z * Z); }
function J(X, Y) { var Z = Y.x - X.x, _ = Y.y - X.y, $ = Z * Z + _ * _, aa = $ > 0 ? ((F - X.x) * Z + (G - X.y) * _) / $ : 0; aa = Math.max(0, Math.min(1, aa)); var ba = X.x + Z * aa - F, ca = X.y + _ * aa - G; return Math.sqrt(ba * ba + ca * ca); }
var K = D.svg.querySelectorAll(".a7-item[data-a7], .d2-cota-modelo[data-cm]");
for (var L = 0; L < K.length; L++) {
var M = K[L], N = M.getBoundingClientRect(); if (!N.width && !N.height) continue;
if (F < N.left - E || F > N.right + E || G < N.top - E || G > N.bottom + E) continue;
var O = M.querySelectorAll("line, path, circle, rect, polyline, polygon, text");
for (var P = 0; P < O.length; P++) {
var Q = O[P], R = Infinity, S = Q.tagName.toLowerCase();
if (S === "line" && Q.getScreenCTM) {
var T = Q.getScreenCTM(); if (!T) continue;
var U = { x: T.a * Q.x1.baseVal.value + T.c * Q.y1.baseVal.value + T.e, y: T.b * Q.x1.baseVal.value + T.d * Q.y1.baseVal.value + T.f };
var V = { x: T.a * Q.x2.baseVal.value + T.c * Q.y2.baseVal.value + T.e, y: T.b * Q.x2.baseVal.value + T.d * Q.y2.baseVal.value + T.f };
R = J(U, V);
} else {
var W = Q.getBoundingClientRect(); if (!W.width && !W.height) continue;
if (S !== "text" && W.width > 3 * E && W.height > 3 * E) continue;
R = I(W); if (S === "text") R = Math.max(0, R - 3);
}
if (R <= E && (!H || R < H.d)) H = { item: M, tx: S === "text" ? (Q.closest("[data-a7-seg]") || null) : null, d: R };
}
}
return H;
},
realce2d: function (z, A) {
if (this.ativo() && A && c(A.clientX)) this._mouse = { id: z, x: A.clientX, y: A.clientY };
if (!this.ativo() || this._f || this._arr || !A || A.buttons) return;
var B = Date.now(); if (B - (this._realceT || 0) < 80) return; this._realceT = B;
var C = g(), D = C && C._cache ? C._cache[z] : null; if (!D || !D.svg) return;
var E = null;
if (D.svg.querySelectorAll(".a7-item[data-a7]").length <= 600) E = (A.target && A.target.closest && A.target.closest("[data-a7]")) ? null : this._pertoUtil(z, A, C._ptSvg ? C._ptSvg(z, A) : null);
var F = E ? E.item : null, G = this._realceEl;
if (G === F) return;
if (G) { try { G.classList.remove("a7-perto"); } catch (H) {} }
if (F) { try { F.classList.add("a7-perto"); } catch (H) {} }
this._realceEl = F;
try { if (D.el) { if (F) D.el.setAttribute("data-a7-perto", "1"); else D.el.removeAttribute("data-a7-perto"); } } catch (H) {}
},
_pertoUtil: function (z, A, B) {
var C = this._pertoNaTela(z, A); if (!C) return null;
if (C.d <= 3) return C;
var D = a.BimSelecao, E = null;
try { E = D && D.pecaEm && B ? D.pecaEm(z, B) : null; } catch (F) { E = null; }
return E ? null : C;
},
_arrastoInicio: function (z, A, B, C) {
var D = e(), E = this.estado(), F = D.item(E, this._sel); if (!F || F.tipo !== "cota") return false;
var G = C || (A.target && A.target.closest ? A.target.closest("[data-a7-seg]") : null);
var H = G ? "texto" : (F.cota === "elevacao" || F.cota === "inclinacao" ? null : "linha"); if (!H) return false;
var I = this, J = g();
this._arr = { vista: z, id: F.id, modo: H, seg: G ? String(G.getAttribute("data-a7-seg")) : "0", p0: B, x0: A.clientX, y0: A.clientY, mexeu: false,
off: F.off, tmov: F.tmov ? JSON.parse(JSON.stringify(F.tmov)) : null };
this._arrMove = function (K) {
var L = I._arr; if (!L) return;
var M = J._ptSvg(L.vista, K); if (!M) return;
if (!L.mexeu && Math.abs(K.clientX - L.x0) + Math.abs(K.clientY - L.y0) < 4) return;
L.mexeu = true;
var N = D.item(I.estado(), L.id); if (!N) return;
if (L.modo === "linha") { N.off = D.offsetPara(I.estado(), N, M, { corte: /^d2c-/.test(L.vista), vista: L.vista }); L.novo = { off: N.off }; }
else {
var O = L.tmov ? JSON.parse(JSON.stringify(L.tmov)) : {}, P = O[L.seg] || { x: 0, y: 0 };
O[L.seg] = { x: Math.round((d(P.x, 0) + M[0] - L.p0[0]) * 1e4) / 1e4, y: Math.round((d(P.y, 0) + M[1] - L.p0[1]) * 1e4) / 1e4 };
N.tmov = O; L.novo = { tmov: O };
}
try { J.redesenhar(L.vista, false); } catch (Q) {}
};
this._arrUp = function () { I._arrastoFim(false); };
document.addEventListener("pointermove", this._arrMove, true);
document.addEventListener("pointerup", this._arrUp, true);
h(H === "texto" ? "Arraste o texto da cota; solte para gravar (Esc cancela)." : "Arraste a linha da cota; solte para gravar (Esc cancela).");
return true;
},
_arrastoFim: function (z) {
var A = this._arr; if (!A) return false;
this._arr = null;
document.removeEventListener("pointermove", this._arrMove, true);
document.removeEventListener("pointerup", this._arrUp, true);
var B = e().item(this.estado(), A.id);
if (z || !A.mexeu || !A.novo) {
if (B) { B.off = A.off; if (A.tmov) B.tmov = A.tmov; else delete B.tmov; }
try { g().redesenhar(A.vista, false); } catch (C) {}
if (z) h("Arrasto cancelado.");
return false;
}
if (this._op({ op: "anot2dAjustar", id: A.id, campos: A.novo })) h(A.modo === "texto" ? "Texto da cota movido (Ctrl+Z volta)." : "Linha da cota no lugar novo (Ctrl+Z volta).");
return true;
},
anotarVista: function (z) {
if (!this.ativo() || !z) return null;
var A = e(), B = this.estado(); if (!B || (!B.anot2d && !(a.DetalheIsoUI && a.DetalheIsoUI.ehParametrica(z.id)))) return null;
var C = null; if (this._sels.length) { C = {}; this._sels.forEach(function (D) { C[D] = 1; }); }
return A.anotarVista(B, z.id, { nivelY: z.nivel ? d(z.nivel.y, 0) : null, sel: this._sel, sels: C });
},
_redesenhar: function (z) {
var A = g(); if (!A) return;
Object.keys(A._cache || {}).forEach(function (B) { try { var C = A._cache[B]; if (!C || !C.el) return; if (z != null && C.svgN > z) return; A.redesenhar(B, false); } catch (D) {} });
this._marcarCm();
},
_marcarCm: function () {
var z = g(), A = {}, B = this; if (!z) return;
this._sels.forEach(function (C) { if (B._ehCm(C)) A[String(C).slice(3)] = 1; });
Object.keys(z._cache || {}).forEach(function (C) {
var D = z._cache[C]; if (!D || !D.svg) return;
var E = D.svg.querySelectorAll(".d2-cota-modelo[data-cm]");
for (var F = 0; F < E.length; F++) { var G = !!A[C + "|" + E[F].getAttribute("data-cm")]; if (E[F].classList.contains("a7-sel") !== G) E[F].classList.toggle("a7-sel", G); }
});
},
aposRebuild: function (z) {
if (!this.ativo()) return;
var A = this;
var B = this._sels.length;
if (B) {
var C = this._sels.filter(function (F) { return A._existe(z, F); });
if (C.length !== B) { this._sels = C; this._sel = C.length ? C[C.length - 1] : null; if (!C.length) { try { a.BimShell.pintarProps(null); } catch (F) {} } }
}
clearTimeout(this._tR);
var D = g(), E = D ? (D._nSvg || 0) : null;
this._tR = setTimeout(function () {
A._redesenhar(E);
if (A._sels.length) A._pintarSel();
A._conferirTravas(z);
}, 30);
this._snap = this._fotoPosicoes(z);
},
_fotoPosicoes: function (z) {
var A = {}; b(z && z.caixas).forEach(function (B) { A[B.id] = B.cx + "," + B.cz + "," + B.rotY; });
b(z && z.familias).forEach(function (B) { A[B.id] = B.x + "," + B.z; }); b(z && z.eixos).forEach(function (B) { A[B.id] = B.x0 + "," + B.z0 + "," + B.x1 + "," + B.z1; });
return A;
},
_conferirTravas: function (z) {
var A = e(), B = A.violacoes(z).filter(function (L) { return L.motivo === "travada"; }), C = this, D = B.filter(function (L) { return !C._viol[L.id + "|" + L.valor]; });
var E = {}; B.forEach(function (L) { E[L.id + "|" + L.valor] = 1; }); this._viol = E;
if (!D.length || !a.UI || !a.UI.modal) return;
var F = D[0], G = this._snapAnt || {}, H = this._snap || {}, I = A.item(z, F.id), J = null;
b(I && I.refs).forEach(function (L) { if (L.el != null && G[L.el] != null && G[L.el] !== H[L.el]) J = L.el; });
var K = function (L) { return A.fmtComp(L, { unidade: "m", casas: 3 }); };
a.UI.modal("Restrição não satisfeita", "<p>A cota travada mede agora <b>" + j(K(F.valor)) + " m</b>, mas está travada em <b>" + j(K(F.travado)) + " m</b>.</p><p>Mover junto leva a peça do outro lado para manter a medida travada. Escolha:</p>", [
{ texto: "Desfazer", classe: "ghost", onClick: function () { a.UI.fecharModal(); try { f().desfazer(); } catch (L) {} } },
{ texto: "Destravar a cota", classe: "ghost", onClick: function () { a.UI.fecharModal(); C._op({ op: "anot2dAjustar", id: F.id, campos: { travada: false } }); } },
{ texto: "Mover junto", classe: "primary", onClick: function () {
a.UI.fecharModal();
var L = A.opsManterTrava(C.estado(), F.id, J);
if (!L.ok) { i(L.motivo, "aviso"); return; }
L.ops.forEach(function (M) { C._op(M); });
} }
]);
},
_ehEtiq: function (z) { return /^d2p-[\w\-]{1,80}\|/.test(String(z)); },
_etiq: function (z, A) { var B = b((A || this.estado() || {}).identificadores); for (var C = 0; C < B.length; C++) if (B[C] && B[C].id === String(z)) return B[C]; return null; },
_ehCm: function (z) { return /^cm:[^|]{1,120}\|/.test(String(z)); },
_cmId: function (z) { var A = String(z); return A.slice(A.indexOf("|") + 1); },
_cm: function (z, A) { var B = this._cmId(z), C = b((A || this.estado() || {}).cotas); for (var D = 0; D < C.length; D++) if (C[D] && String(C[D].id) === B) return C[D]; return null; },
_existe: function (z, A) { if (this._ehCm(A)) return !!this._cm(A, z); return this._ehEtiq(A) ? !!this._etiq(A, z) : !!e().item(z, A); },
_vistaDe: function (z, A) { if (this._ehCm(z)) return String(z).slice(3).split("|")[0]; if (this._ehEtiq(z)) return String(z).split("|")[0]; var B = e().item(A || this.estado(), z); return B ? B.vista : null; },
_identArmado: function () { var z = a.BimAnot; return !!(z && z.P5UI && z.P5UI._ferr); },
_definirSel: function (z, A) {
var B = {};
this._sels = b(z).map(String).filter(function (D) { if (!D || B[D]) return false; B[D] = 1; return true; });
this._sel = this._sels.length ? this._sels[this._sels.length - 1] : null;
if (A) this._ultimaVista = A;
if (this._sels.length) { try { var C = a.BimSelecao; if (C && C.uids && C.selecionar && C.uids().length) C.selecionar([], "trocar"); } catch (D) {} }
this._redesenhar();
if (this._sels.length) this._pintarSel(); else { try { a.BimShell.pintarProps(null); } catch (D) {} }
},
selecionar: function (z, A) { this._definirSel(z == null ? [] : [z], A); },
alternar: function (z, A) {
var B = String(z), C = this.estado(), D = this._vistaDe(B, C), E = this._sels.slice();
if (E.length && D && this._vistaDe(E[0], C) !== D) E = [];
var F = E.indexOf(B); if (F >= 0) E.splice(F, 1); else E.push(B);
this._definirSel(E, A);
},
selecionarVarios: function (z, A, B) { this._definirSel((B ? this._sels : []).concat(b(z)), A); },
selecionado: function () { return this._sel; },
selecionados: function () { return this._sels.slice(); },
_pintarSel: function () { try { var z = this._sels.length > 1 && this.propsVarias ? this.propsVarias() : this.props(this._sel); if (z && a.BimShell) a.BimShell.pintarProps(z); } catch (A) {} },
_opLote: function (z, A) {
if (!z || !z.length) return false;
if (z.length === 1) return this._op(z[0]);
return this._op({ op: "lote", id: "l" + Date.now().toString(36) + Math.floor(Math.random() * 1e5).toString(36), origem: "anotacao", pedido: String(A || "Anotações").slice(0, 100), ops: z });
},
_apagarSels: function () {
var z = this._sels.slice(), A = [], B = {}, C = a.BimAnot && a.BimAnot.P5, D = z.length;
z.forEach(function (E) {
if (o._ehCm(E)) A.push({ op: "apagar", id: o._cmId(E) });
else if (o._ehEtiq(E)) { var F = String(E).split("|")[0]; (B[F] = B[F] || []).push(String(E).slice(F.length + 1)); }
else A.push({ op: "apagar", id: E });
});
Object.keys(B).forEach(function (E) { var F = C && C.opRemoverAlvos ? C.opRemoverAlvos(E, B[E]) : { ok: false }; if (F.ok) A.push(F.op); });
this.selecionar(null);
if (this._opLote(A, "Apagar " + D + " anotações")) h(D === 1 ? "Anotação apagada (Ctrl+Z volta)." : D + " anotações apagadas de uma vez (um Ctrl+Z volta todas).");
return true;
},
_elDe: function (z, A) {
var B = z && z.svg ? z.svg.querySelectorAll(".a7-item, .d2-ident") : [];
for (var C = 0; C < B.length; C++) if (B[C].getAttribute("data-a7") === A || B[C].getAttribute("data-d2-ident-id") === A) return B[C];
return null;
},
_gpInicio: function (z, A, B, C, D) {
var E = e(), F = this.estado(), G = this, H = g(), I = [];
this._sels.forEach(function (J) {
if (G._vistaDe(J, F) !== z || G._ehCm(J)) return;
if (G._ehEtiq(J)) { var K = G._etiq(J, F); if (K) I.push({ k: J, et: K }); }
else { var L = E.item(F, J); if (L && L.tipo !== "cota") I.push({ k: J, it: L }); }
});
this._gp = { vista: z, p0: B, x0: A.clientX, y0: A.clientY, mexeu: false, movs: I, chave: C, jaSel: D, dx: 0, dy: 0 };
this._gpMove = function (J) {
var K = G._gp; if (!K || !K.movs.length) return;
if (!K.mexeu && Math.abs(J.clientX - K.x0) + Math.abs(J.clientY - K.y0) < 4) return;
var L = H._ptSvg(K.vista, J); if (!L) return;
K.mexeu = true; K.dx = L[0] - K.p0[0]; K.dy = L[1] - K.p0[1];
var M = H._cache[K.vista];
K.movs.forEach(function (N) { var O = G._elDe(M, N.k); if (O) O.setAttribute("transform", "translate(" + K.dx + " " + K.dy + ")"); });
};
this._gpUp = function () { G._gpFim(false); };
document.addEventListener("pointermove", this._gpMove, true);
document.addEventListener("pointerup", this._gpUp, true);
document.addEventListener("pointercancel", this._gpUp, true);
},
_gpFim: function (z) {
var A = this._gp; if (!A) return false;
this._gp = null;
document.removeEventListener("pointermove", this._gpMove, true);
document.removeEventListener("pointerup", this._gpUp, true);
document.removeEventListener("pointercancel", this._gpUp, true);
var B = g(), C = B && B._cache ? B._cache[A.vista] : null, D = this;
if (z || !A.mexeu) {
A.movs.forEach(function (M) { var N = D._elDe(C, M.k); if (N) N.removeAttribute("transform"); });
if (z) { h("Movimento cancelado."); return false; }
if (A.jaSel && this._sels.length > 1 && A.chave != null) this._definirSel([A.chave], A.vista);
return false;
}
var E = [], F = {}, G = 0, H = Math.round(A.dx * 1e4) / 1e4, I = Math.round(A.dy * 1e4) / 1e4, J = a.BimAnot && a.BimAnot.P5;
A.movs.forEach(function (M) {
if (M.et) { F[M.et.alvo] = { dx: Math.round((d(M.et.dx, 0) + H) * 1e4) / 1e4, dy: Math.round((d(M.et.dy, 0) + I) * 1e4) / 1e4 }; G++; }
else E.push({ op: "mover", id: M.k, dx: H, dy: I });
});
if (G && J && J.opAjustarEtiquetas) { var K = J.opAjustarEtiquetas({ id: A.vista }, F); if (K.ok) E.push(K.op); }
var L = A.movs.length;
if (this._opLote(E, "Mover " + L + " anotações")) h(L === 1 ? "Movida (Ctrl+Z volta)." : L + " anotações movidas de uma vez (Ctrl+Z volta).");
return true;
},
_tipoChave: function (z, A, B) {
var C = e();
if (this._ehEtiq(z)) {
var D = g(), E = D && D._cache ? D._cache[B] : null, F = "", G = E && E.svg ? E.svg.querySelectorAll(".d2-ident[data-d2-ident-id]") : [];
for (var H = 0; H < G.length; H++) if (G[H].getAttribute("data-d2-ident-id") === z) { F = G[H].getAttribute("data-d2-ident-cat") || ""; break; }
return "etiqueta:" + F;
}
var I = C.item(A, z); if (!I) return null;
if (I.tipo === "cota") return "cota:" + C.tipoCotaDe(A, I).id;
if (I.tipo === "texto") return "texto:" + C.tipoTextoDe(A, I).id;
if (I.tipo === "linha" || I.tipo === "regiao") return I.tipo + ":" + (I.mascara ? "mascara" : I.estilo);
return I.tipo;
},
selecionarMesmoTipo: function (z, A) {
var B = this.estado(), C = e(), D = this._tipoChave(A, B, z), E = this, F = [];
if (!D) return 0;
C.itensDaVista(B, z).forEach(function (G) { if (E._tipoChave(String(G.id), B, z) === D) F.push(String(G.id)); });
if (/^etiqueta:/.test(D)) {
b(B.identificadores).forEach(function (G) { if (G.vista === z && E._tipoChave(G.id, B, z) === D) F.push(G.id); });
}
this._definirSel(F, z);
h(F.length + " anotação(ões) do mesmo tipo nesta vista selecionada(s).");
return F.length;
},
menuContexto: function (z, A, B, C) {
var D = this, E = a.BimShell;
if (this._sels.indexOf(C) < 0) this._definirSel([C], B);
if (!E || !E._menuNo) return false;
var F = this._sels.length;
E._menuNo(z, A, [
{ id: "a7-ctx-excluir", rotulo: F > 1 ? "Excluir (" + F + ")" : "Excluir", fn: function () { D._apagarSels(); } },
{ id: "a7-ctx-copiar", rotulo: "Copiar", fn: function () { D.copiar(); } },
{ id: "a7-ctx-mesmo-tipo", rotulo: "Selecionar todas do mesmo tipo nesta vista", fn: function () { D.selecionarMesmoTipo(B, C); } },
{ id: "a7-ctx-props", rotulo: "Propriedades", fn: function () { D._pintarSel(); try { if (E.mostrarPropriedades) E.mostrarPropriedades(); } catch (G) {} } }
]);
return true;
},
_vistaVisivel: function () { var z = g(), A = this._sels.length ? this._vistaDe(this._sels[0]) : (this._mouse && this._mouse.id) || this.vistaAtiva(); return !!(z && A && z.visivel && z.visivel(A)); },
_escalaDe: function (z) { var A = g(), B = A && A.estilo ? A.estilo(z) : null; return B && B.escala ? +B.escala : 50; },
copiar: function () {
var z = e(), A = this.estado(), B = this, C = [], D = 0, E = 0;
this._sels.forEach(function (G) {
if (B._ehEtiq(G)) { E++; return; }
if (B._ehCm(G)) { D++; return; }
var H = z.item(A, G); if (!H) return;
if (z.copiavel(H)) C.push(JSON.parse(JSON.stringify(H))); else if (H.tipo === "cota") D++;
});
var F = [];
if (D) F.push("a cota fica presa às peças — use Cotar seleção na outra vista");
if (E) F.push("a etiqueta é da peça — use Identificar por categoria na outra vista");
if (!C.length) { this._clip = null; h("Nada copiado: " + (F.join("; ") || "selecione texto, símbolo, linha, região, nuvem ou nota-chave") + "."); return false; }
this._clip = { itens: C };
h(C.length + " anotação(ões) copiada(s)" + (F.length ? " (" + F.join("; ") + ")" : "") + ". Ctrl+V cola na posição do mouse.");
return true;
},
colar: function () {
var z = g(), A = e(), B = (this._mouse && z && z.visivel && z.visivel(this._mouse.id)) ? this._mouse.id : this.vistaAtiva();
if (!this._clip || !B || !z) return false;
var C = null;
if (this._mouse && this._mouse.id === B && z._ptSvg) C = z._ptSvg(B, { clientX: this._mouse.x, clientY: this._mouse.y });
if (!C) { var D = z._cache[B], E = D && D.vb; if (E) C = [E.x + E.w / 2, E.y + E.h / 2]; }
if (!C) return false;
var F = A.opsColar(this._clip.itens, B, { x: C[0], y: C[1] }, k);
if (!F.ok) { i(F.motivo, "aviso"); return false; }
if (this._opLote(F.ops, "Colar " + F.ops.length + " anotações")) { this.selecionarVarios(F.ids, B, false); h(F.ops.length + " anotação(ões) colada(s) na posição do mouse (Ctrl+Z volta tudo)."); return true; }
return false;
},
empurrar: function (z, A, B) {
var C = e(), D = this.estado(), E = this, F = this._vistaDe(this._sels[0], D); if (!F) return false;
var G = C.passoSeta(this._escalaDe(F), B), H = z * G, I = A * G, J = [], K = {}, L = 0, M = a.BimAnot && a.BimAnot.P5, N = 0;
this._sels.forEach(function (Q) {
if (E._ehCm(Q)) { N++; return; }
if (E._ehEtiq(Q)) { var R = E._etiq(Q, D); if (R) { K[R.alvo] = { dx: Math.round((d(R.dx, 0) + H) * 1e4) / 1e4, dy: Math.round((d(R.dy, 0) + I) * 1e4) / 1e4 }; L++; } return; }
var S = C.item(D, Q); if (!S) return;
if (S.tipo === "cota") { N++; return; }
J.push({ op: "mover", id: Q, dx: Math.round(H * 1e4) / 1e4, dy: Math.round(I * 1e4) / 1e4 });
});
if (L && M && M.opAjustarEtiquetas) { var O = M.opAjustarEtiquetas({ id: F }, K); if (O.ok) J.push(O.op); }
if (!J.length) { if (N) h("A cota não anda com as setas: ela segue as peças (arraste a linha ou o texto dela)."); return false; }
var P = this._opLote(J, "Mover com as setas");
if (P) h("Movida " + (G * 1000).toFixed(0) + " mm no modelo (" + (B ? "10" : "1") + " mm de papel · 1:" + this._escalaDe(F) + "). Ctrl+Z volta.");
return P;
},
pegarJanela: function (z, A) {
var B = g(), C = B && B._cache ? B._cache[z] : null, D = [];
if (!C || !C.svg || !A || !this.ativo()) return D;
var E = C.svg.querySelectorAll(".a7-item[data-a7], .d2-ident[data-d2-ident-id]");
for (var F = 0; F < E.length; F++) {
var G = E[F], H = null, I = G.getAttribute("data-a7") || G.getAttribute("data-d2-ident-id");
try { H = G.getBBox(); } catch (J) { H = null; }
if (!I || !H || (!H.width && !H.height)) continue;
if (e().janelaPega(H, A) && D.indexOf(I) < 0) D.push(I);
}
return D;
},
propsVarias: function () {
var z = this, A = e(), B = this.estado(), C = this._sels.slice(), D = C.length;
var E = C.map(function (O) { return z._ehEtiq(O) || z._ehCm(O) ? null : A.item(B, O); });
var F = E.filter(function (O) { return !O; }).length, G = E.filter(function (O) { return O && O.tipo === "cota"; });
var H = [{ id: "a7-n", rotulo: "Selecionadas", leitura: true, valor: D + " anotações" + (F ? " (" + F + " etiqueta" + (F > 1 ? "s" : "") + ")" : "") }];
var I = G.length === D;
if (I) {
var J = {}; G.forEach(function (O) { J[A.ESTILO_DA_COTA[O.cota]] = 1; });
var K = Object.keys(J);
if (K.length === 1) {
var L = {}; G.forEach(function (O) { L[A.tipoCotaDe(B, O).id] = 1; });
var M = Object.keys(L), N = M.length === 1 ? M[0] : "";
H.push({ id: "tipoCota", rotulo: "Tipo (todas as cotas)", tipo: "lista", valor: N,
opcoes: (N ? [] : [{ id: "", rotulo: "— tipos diferentes —" }]).concat(A.tiposCota(B).filter(function (O) { return O.estilo === K[0]; }).map(function (O) { return { id: O.id, rotulo: O.nome }; })) });
} else H.push({ id: "a7-estilos", rotulo: "Tipo", leitura: true, valor: "cotas de estilos diferentes: selecione cotas do mesmo estilo para trocar o tipo" });
}
H.push({ id: "a7-excluir", rotulo: "Anotações", tipo: "botao", rotuloBotao: "Excluir as " + D, fn: function () { z._apagarSels(); } });
return { daVista: false, semEditarTipo: true, titulo: D + " anotações selecionadas", icone: "editar", secoes: [{ nome: "Seleção", params: H }],
onMudar: function (O, P) {
if (O !== "tipoCota" || !P) return null;
var Q = G.map(function (R) { return { op: "anot2dAjustar", id: R.id, campos: { tipoCota: String(P) } }; });
if (z._opLote(Q, "Trocar o tipo de " + Q.length + " cotas")) h("Tipo trocado em " + Q.length + " cotas de uma vez (Ctrl+Z volta).");
return null;
} };
},
propsEtiqueta: function (z) {
var A = this, B = this._etiq(z); if (!B) return null;
var C = a.BimAnot, D = C && C.P5UI, E = C && C.P5, F = D && D._res ? D._res() : null, G = F && F.res && F.res.porId ? F.res.porId[B.alvo] : null;
var H = G && G.nomeCategoria ? G.nomeCategoria : "Peça", I = G ? (G.nomeCategoria + (G.marca ? " " + G.marca : "") + (G.tipoNome ? " (" + G.tipoNome + ")" : "")) : String(B.alvo);
var J = function (L) { var M = {}; M[B.alvo] = L; var N = E.opAjustarEtiquetas({ id: B.vista }, M); return N.ok && A._op(N.op); };
var K = [{ nome: "Etiqueta", params: [
{ id: "a7-peca", rotulo: "Peça vinculada", leitura: true, valor: I },
{ id: "a7-sel-peca", rotulo: "A peça", tipo: "botao", rotuloBotao: "Selecionar a peça", fn: function () { A.selecionar(null); if (D && D.selecionar) D.selecionar(B.alvo); } },
{ id: "ch", rotulo: "Linha de chamada", tipo: "sim-nao", valor: !!B.ch },
{ id: "dx", rotulo: "Deslocamento em X", unidade: "m", tipo: "numero", passo: 0.05, valor: d(B.dx, 0) },
{ id: "dy", rotulo: "Deslocamento em Y", unidade: "m", tipo: "numero", passo: 0.05, valor: d(B.dy, 0) },
{ id: "a7-excluir", rotulo: "Etiqueta", tipo: "botao", rotuloBotao: "Excluir (a peça fica)", fn: function () { A._apagarSels(); } }] }];
return { daVista: false, semEditarTipo: true, titulo: "Etiqueta — " + H, icone: "editar", secoes: K,
onMudar: function (L, M) {
if (L === "ch") J({ ch: M ? 1 : 0 });
else if (L === "dx" || L === "dy") { var N = {}; N[L] = d(M, 0); J(N); }
return null;
} };
},
propsCm: function (z) {
var A = this, B = this._cm(z); if (!B || !B.a || !B.b) return null;
var C = (B.b.x - B.a.x), D = (B.b.z - B.a.z), E = Math.sqrt(C * C + D * D);
return { titulo: "Cota (do modelo)", tipo: "Cota alinhada", semEditarTipo: true, secoes: [
{ nome: "Cota", params: [
{ id: "cm-valor", rotulo: "Medida", leitura: true, valor: (Math.round(E * 100) / 100).toFixed(2).replace(".", ",") + " m" },
{ id: "cm-marca", rotulo: "Marca", leitura: true, valor: "a da vista (Marca da cota)" },
{ id: "cm-excluir", rotulo: "Cota", tipo: "botao", rotuloBotao: "Excluir", fn: function () { A.selecionar(null); A._op({ op: "apagar", id: A._cmId(z) }); } }
] }
] };
},
props: function (z) {
if (this._ehCm(z)) return this.propsCm(z);
if (this._ehEtiq(z)) return this.propsEtiqueta(z);
var A = this, B = e(), C = this.estado(), D = B.item(C, z); if (!D) return null;
var E = [], F = function (S) { return A._op({ op: "anot2dAjustar", id: z, campos: S }); };
var G = { id: "a7-excluir", rotulo: "Anotação", tipo: "botao", rotuloBotao: "Excluir", fn: function () { A.selecionar(null); A._op({ op: "apagar", id: z }); } };
var H = {};
if (D.tipo === "cota") {
var I = B.ESTILO_DA_COTA[D.cota], J = B.tipoCotaDe(C, D), K = D.calc || {};
E.push({ nome: "Tipo", params: [
{ id: "tipoCota", rotulo: "Tipo", tipo: "lista", valor: J.id, opcoes: B.tiposCota(C).filter(function (S) { return S.estilo === I; }).map(function (S) { return { id: S.id, rotulo: S.nome }; }) },
{ id: "a7-editar-tipo", rotulo: "Tipo de cota", tipo: "botao", rotuloBotao: "Editar tipo…", fn: function () { A.editarTipo("cota", J.id, z); } }] });
var L = [
{ id: "valor", rotulo: "Valor", leitura: true, valor: K.valor != null ? B.textoCota({ cota: D.cota }, J, K.valor, false) : "—" },
{ id: "total", rotulo: "Comprimento total", leitura: true, valor: K.total != null && (D.cota === "linear" || D.cota === "alinhada") ? B.fmtComp(K.total, J) : "—" },
{ id: "contagem", rotulo: "Contagem", leitura: true, valor: b(D.refs).length },
{ id: "prefixo", rotulo: "Prefixo", tipo: "texto", valor: D.prefixo || "" },
{ id: "sufixo", rotulo: "Sufixo", tipo: "texto", valor: D.sufixo || "" },
{ id: "txt", rotulo: "Texto substituto", tipo: "texto", valor: D.txt || "", dica: "Vazio = o valor medido. <> dentro do texto é o valor (ex.: <> EQ)." },
{ id: "unidade", rotulo: "Unidade", tipo: "lista", valor: D.unidade || "", opcoes: [{ id: "", rotulo: "Do tipo (" + (J.unidade || "m") + ")" }, { id: "m", rotulo: "m" }, { id: "cm", rotulo: "cm" }, { id: "mm", rotulo: "mm" }] },
{ id: "casas", rotulo: "Casas decimais", tipo: "lista", valor: D.casas == null ? "" : String(D.casas), opcoes: [{ id: "", rotulo: "Do tipo (" + (J.casas != null ? J.casas : 2) + ")" }, { id: "0", rotulo: "0" }, { id: "1", rotulo: "1" }, { id: "2", rotulo: "2" }, { id: "3", rotulo: "3" }] }];
var M = e().violacoes ? (C.anot2d && (C.anot2d.orfas || []).indexOf(D.id) >= 0) : false;
if (M) L.unshift({ id: "a7-orfa", rotulo: "Órfã", leitura: true, valor: "a peça a que a cota estava presa foi apagada — Ctrl+Z traz a peça; ou apague a cota" });
if (D.cota === "linear" || D.cota === "alinhada" || D.cota === "coordenada") {
L.push({ id: "travada", rotulo: "Travar", tipo: "sim-nao", valor: !!D.travada });
if (b(D.refs).length >= 3) {
L.push({ id: "eq", rotulo: "Igualdade (EQ)", tipo: "sim-nao", valor: !!D.eq });
L.push({ id: "a7-igualar", rotulo: "Espaçar igual", tipo: "botao", rotuloBotao: "Igualar as referências", fn: function () { A.igualar(z); } });
}
L.push({ id: "off", rotulo: "Deslocamento da linha", unidade: "m", tipo: "numero", passo: 0.05, valor: D.off });
if (D.cota === "linear") L.push({ id: "orient", rotulo: "Direção", tipo: "lista", valor: D.orient || "h", opcoes: [{ id: "h", rotulo: "Horizontal" }, { id: "v", rotulo: "Vertical" }] });
}
var N = a.Desenho2D;
if (N && N.opcoesCor) {
L.push({ id: "cor", rotulo: "Cor", tipo: "lista", valor: D.cor || "", opcoes: [{ id: "", rotulo: "Do tipo / da vista" }].concat(N.opcoesCor(D.cor).filter(function (S) { return S.id !== ""; })) });
L.push({ id: "a7-cor-outra", rotulo: "Outra cor", tipo: "botao", rotuloBotao: "Escolher outra cor…", fn: function () { N.escolherCor(D.cor, function (S) { F({ cor: S }); }); } });
L.push({ id: "a7-cor-todas", rotulo: "Cotas da vista", tipo: "botao", rotuloBotao: "Aplicar esta cor a todas as cotas da vista", fn: function () {
B.itensDaVista(A.estado(), D.vista).forEach(function (S) { if (S.tipo === "cota") A._op({ op: "anot2dAjustar", id: S.id, campos: { cor: D.cor || null } }); });
h("Cor aplicada a todas as cotas desta vista (Ctrl+Z desfaz uma a uma).");
} });
}
L.push(G);
E.push({ nome: "Cota", params: L });
H = { prefixo: "texto", sufixo: "texto", travada: "trava", eq: "bool", off: "num", orient: "texto", tipoCota: "texto", txt: "texto", unidade: "opcional", casas: "opcionalNum", cor: "opcional" };
} else if (D.tipo === "texto") {
var O = B.tipoTextoDe(C, D);
E.push({ nome: "Tipo", params: [
{ id: "tipoTexto", rotulo: "Tipo", tipo: "lista", valor: O.id, opcoes: B.tiposTexto(C).map(function (S) { return { id: S.id, rotulo: S.nome }; }) },
{ id: "a7-editar-tipo", rotulo: "Tipo de texto", tipo: "botao", rotuloBotao: "Editar tipo…", fn: function () { A.editarTipo("texto", O.id, z); } }] });
E.push({ nome: "Texto", params: [
{ id: "texto", rotulo: "Texto", tipo: "texto", valor: String(D.texto || "").replace(/\n/g, " / ") },
{ id: "a7-editar-texto", rotulo: "Várias linhas", tipo: "botao", rotuloBotao: "Editar texto…", fn: function () { A._pedirTexto("Editar texto", D.texto, function (S) { F({ texto: S }); }); } },
{ id: "alinhH", rotulo: "Alinhar na horizontal", tipo: "lista", valor: D.alinhH || "Esquerda", opcoes: ["Esquerda", "Centro", "Direita"].map(function (S) { return { id: S, rotulo: S }; }) },
{ id: "rot", rotulo: "Rotação", unidade: "°", tipo: "numero", passo: 15, valor: D.rot || 0 },
{ id: "comLider", rotulo: "Chamada (seta)", leitura: true, valor: !!D.comLider }, G] });
H = { tipoTexto: "texto", texto: "textoMulti", alinhH: "texto", rot: "num" };
} else if (D.tipo === "simbolo") {
E.push({ nome: "Símbolo", params: [
{ id: "simbolo", rotulo: "Símbolo", tipo: "lista", valor: D.simbolo, opcoes: Object.keys(B.SIMBOLOS).map(function (S) { return { id: S, rotulo: B.SIMBOLOS[S].nome }; }) },
{ id: "rot", rotulo: "Rotação", unidade: "°", tipo: "numero", passo: 15, valor: D.rot || 0 }, G] });
H = { simbolo: "texto", rot: "num" };
} else if (D.tipo === "nivelCota") {
E.push({ nome: "Nível de cota", params: [
{ id: "nomeNivel", rotulo: "Nome", tipo: "texto", valor: D.nomeNivel || "" },
{ id: "cotaZ", rotulo: "Cota", unidade: "m", tipo: "numero", passo: 0.01, valor: D.cotaZ },
{ id: "lado", rotulo: "Texto", tipo: "lista", valor: D.lado || "dir", opcoes: [{ id: "dir", rotulo: "À direita" }, { id: "esq", rotulo: "À esquerda" }] },
{ id: "niv-so-desenho", rotulo: "Vínculo", leitura: true, valor: "só desenho — não muda o modelo" }, G] });
H = { nomeNivel: "texto", cotaZ: "num", lado: "texto" };
} else if (D.tipo === "notaChave") {
E.push({ nome: "Nota-chave", params: [{ id: "chave", rotulo: "Chave", tipo: "texto", valor: D.chave }, { id: "texto", rotulo: "Texto", tipo: "texto", valor: D.texto || "" }, G] });
H = { chave: "texto", texto: "texto" };
} else if (D.tipo === "nuvem") {
var P = B.revisoes(C), Q = P.filter(function (S) { return S.id === D.revisao; })[0] || {};
E.push({ nome: "Revisão", params: [
{ id: "revisao", rotulo: "Revisão", tipo: "lista", valor: D.revisao, opcoes: P.map(function (S) { return { id: S.id, rotulo: S.numero + (S.descricao ? " — " + S.descricao : "") }; }) },
{ id: "rv-data", rotulo: "Data", leitura: true, valor: Q.data || "—" },
{ id: "rv-desc", rotulo: "Descrição", leitura: true, valor: Q.descricao || "—" },
{ id: "rv-por", rotulo: "Emitido por", leitura: true, valor: Q.emitidoPor || "—" },
{ id: "a7-revisoes", rotulo: "Revisões", tipo: "botao", rotuloBotao: "Revisões do projeto…", fn: function () { A.dialogoRevisoes(); } }, G] });
H = { revisao: "texto" };
} else if (D.tipo === "linha") {
E.push({ nome: "Linha de detalhe", params: [{ id: "estilo", rotulo: "Estilo de linha", tipo: "lista", valor: D.estilo, opcoes: B.estilosLinha(C).filter(function (S) { return !S.invisivel; }).map(function (S) { return { id: S.id, rotulo: S.nome }; }) }, G] });
H = { estilo: "texto" };
} else if (D.tipo === "regiao") {
var R = [];
if (!D.mascara) R.push({ id: "padrao", rotulo: "Padrão de preenchimento", tipo: "lista", valor: D.padrao, opcoes: Object.keys(B.PADROES).map(function (S) { return { id: S, rotulo: S }; }) });
else R.push({ id: "masc", rotulo: "Mascaramento", leitura: true, valor: "esconde o modelo por baixo" });
R.push({ id: "estilo", rotulo: "Estilo da borda", tipo: "lista", valor: D.estilo, opcoes: B.estilosLinha(C).map(function (S) { return { id: S.id, rotulo: S.nome }; }) });
R.push(G);
E.push({ nome: D.mascara ? "Região de mascaramento" : "Região preenchida", params: R });
H = { padrao: "texto", estilo: "texto" };
} else if (D.tipo === "componente") {
E.push({ nome: "Componente de detalhe", params: [
{ id: "comp", rotulo: "Componente", tipo: "lista", valor: D.comp, opcoes: Object.keys(B.COMPONENTES).map(function (S) { return { id: S, rotulo: B.COMPONENTES[S].nome }; }) },
{ id: "larg", rotulo: "Largura", unidade: "m", tipo: "numero", passo: 0.01, valor: D.larg },
{ id: "alt", rotulo: "Altura", unidade: "m", tipo: "numero", passo: 0.01, valor: D.alt },
{ id: "rot", rotulo: "Rotação", unidade: "°", tipo: "numero", passo: 15, valor: D.rot || 0 }, G] });
H = { comp: "texto", larg: "num", alt: "num", rot: "num" };
} else if (D.tipo === "legenda") {
E.push({ nome: "Legenda", params: [{ id: "titulo", rotulo: "Título", tipo: "texto", valor: D.titulo || "LEGENDA" }, G] });
H = { titulo: "texto" };
}
return { daVista: false, semEditarTipo: true, titulo: n[D.tipo] || "Anotação", icone: D.tipo === "cota" ? "regua" : D.tipo === "nuvem" ? "nuvem" : "editar", secoes: E,
onMudar: function (S, T) {
var U = H[S]; if (!U) return null;
if (U === "trava") { var V = B.opTravar(A.estado(), z, !!T); if (!V.ok) i(V.motivo, "aviso"); else A._op(V.op); return null; }
var W = {};
W[S] = U === "num" ? d(T, 0) : U === "bool" ? !!T : U === "textoMulti" ? String(T).replace(/\s+\/\s+/g, "\n") :
U === "opcionalNum" ? (T === "" || T == null ? null : d(T, 0)) : U === "opcional" ? (T === "" || T == null ? null : String(T)) : String(T);
F(W);
return null;
} };
},
igualar: function (z) {
var A = e().opsIgualar(this.estado(), z), B = this;
if (!A.ok) { i(A.motivo, "aviso"); return false; }
if (!A.ops.length) { h("As referências já estão igualmente espaçadas."); return true; }
A.ops.forEach(function (C) { B._op(C); });
this._op({ op: "anot2dAjustar", id: z, campos: { eq: true } });
h("EQ: " + A.ops.length + " peça(s) movida(s) para espaçamento igual (Ctrl+Z volta).");
return true;
},
_pedirTexto: function (z, A, B) {
if (!a.UI || !a.UI.modal) { var C = a.prompt ? a.prompt(z, A || "") : null; if (C) B(C); return; }
a.UI.modal(z, '<textarea id="a7-texto" rows="4" style="width:100%" placeholder="Uma linha por linha do texto">' + j(A || "") + "</textarea>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Colocar", classe: "primary", onClick: function () { var D = (document.getElementById("a7-texto") || {}).value || ""; a.UI.fecharModal(); if (D.trim()) B(D.replace(/\s+$/, "")); } }
]);
setTimeout(function () { var D = document.getElementById("a7-texto"); if (D) D.focus(); }, 30);
},
_pedirNota: function (z) {
a.UI.modal("Nota-chave", '<label>Chave<br><input id="a7-chave" type="text" placeholder="ex.: 02.01" style="width:100%"></label><br><label>Texto<br><input id="a7-chave-tx" type="text" placeholder="ex.: Bloco cerâmico 14×19" style="width:100%"></label>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Colocar", classe: "primary", onClick: function () { var A = (document.getElementById("a7-chave") || {}).value || "", B = (document.getElementById("a7-chave-tx") || {}).value || ""; a.UI.fecharModal(); if (A.trim()) z(A.trim(), B.trim()); } }
]);
},
editarTipo: function (z, A, B) {
var C = this, D = e(), E = this.estado(), F = z === "cota" ? D.tiposCota(E) : D.tiposTexto(E), G = F.filter(function (K) { return K.id === A; })[0];
if (!G || !a.UI) return false;
var H = z === "cota" ? D.PARAMS_TIPO_COTA : D.PARAMS_TIPO_TEXTO, I = !!G.ra;
var J = '<p class="fraco">' + (I ? "O tipo da RA não muda: gravar cria um tipo do projeto com estes valores." : "Muda todas as " + (z === "cota" ? "cotas" : "notas") + " deste tipo.") + '</p><table class="tbl"><tbody>' +
'<tr><td>Nome do tipo</td><td><input data-a7t="nome" type="text" value="' + j(I ? G.nome + " (projeto)" : G.nome) + '"></td></tr>' +
H.map(function (K) {
var L = G[K.campo], M;
if (K.dado === "simnao") M = '<input data-a7t="' + K.campo + '" type="checkbox"' + (L ? " checked" : "") + ">";
else if (K.opcoes) M = '<select data-a7t="' + K.campo + '">' + K.opcoes.map(function (N) { return '<option value="' + j(N) + '"' + (String(L) === N ? " selected" : "") + ">" + j((D.MARCAS[N] || D.SETAS[N] || N)) + "</option>"; }).join("") + "</select>";
else M = '<input data-a7t="' + K.campo + '" type="' + (K.dado === "numero" || K.dado === "pena" ? "number" : "text") + '" step="any" value="' + j(L == null ? "" : L) + '">';
return "<tr><td>" + j(K.nome) + (K.un ? " (" + K.un + ")" : "") + "</td><td>" + M + "</td></tr>";
}).join("") + "</tbody></table>";
a.UI.modal("Editar tipo — " + G.nome, J, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Gravar tipo", classe: "primary", onClick: function () {
var K = {}, L = G.nome;
Array.prototype.forEach.call(document.querySelectorAll("[data-a7t]"), function (O) {
var P = O.getAttribute("data-a7t"); if (P === "nome") { L = O.value; return; }
var Q = H.filter(function (R) { return R.campo === P; })[0] || {};
K[P] = O.type === "checkbox" ? O.checked : (Q.dado === "numero" || Q.dado === "pena") ? d(O.value, G[P]) : O.value;
});
a.UI.fecharModal();
var M = I ? "tp" + Date.now().toString(36) : G.id;
if (C._op({ op: "anot2dTipo", id: M, cat: z, nome: L || G.nome, base: G.id, valores: K }) && I && B) {
var N = {}; N[z === "cota" ? "tipoCota" : "tipoTexto"] = M; C._op({ op: "anot2dAjustar", id: B, campos: N });
}
} }
]);
return true;
},
_pedirNome: function (z, A, B, C) {
if (!a.UI || !a.UI.modal) return false;
a.UI.modal(z, '<label>Nome<br><input id="a7-nome-novo" type="text" style="width:100%" value="' + j(A || "") + '"></label>', [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); if (C) C(); } },
{ texto: "OK", classe: "primary", onClick: function () { var D = (document.getElementById("a7-nome-novo") || {}).value || ""; a.UI.fecharModal(); B(D); } }
]);
setTimeout(function () { var D = document.getElementById("a7-nome-novo"); if (D) { D.focus(); D.select(); } }, 30);
return true;
},
_pedirSubstituto: function (z, A, B, C, D) {
if (!a.UI || !a.UI.modal) return false;
a.UI.modal(z, '<p>' + j(A) + '</p><label>Substituto<br><select id="a7-subst" style="width:100%">' + B.map(function (E) { return '<option value="' + j(E.id) + '">' + j(E.rotulo) + "</option>"; }).join("") + "</select></label>", [
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); if (D) D(); } },
{ texto: "Excluir e substituir", classe: "primary", onClick: function () { var E = (document.getElementById("a7-subst") || {}).value || ""; a.UI.fecharModal(); C(E); } }
]);
return true;
},
_amostraLinha: function (z, A, B, C) {
if (C) return '<span class="fraco">invisível</span>';
var D = e(), E = 96 / 25.4, F = Math.max(1, Math.round((D.PENAS_RA[A] || 0.13) * E * 2) / 2);
var G = (z && z.length) ? ' stroke-dasharray="' + z.map(function (H) { return Math.max(0.6, Math.round(H * E * 10) / 10); }).join(" ") + '"' : "";
return '<svg width="130" height="12" aria-hidden="true"><line x1="2" y1="6" x2="128" y2="6" stroke="' + j(B || "#111") + '" stroke-width="' + F + '"' + G + "/></svg>";
},
_nomeUnico: function (z, A) { var B = z, C = 2; while (A(B)) { B = z + " " + C; C++; } return B; },
_padraoDeTraco: function (z, A) {
var B = e(), C = B.padroesLinha(A); if (!z || !z.length) return "continua";
for (var D = 0; D < C.length; D++) if (C[D].mm.length === z.length && C[D].mm.every(function (E, F) { return Math.abs(E - z[F]) < 1e-6; })) return C[D].id;
return "continua";
},
dialogoEstilosLinha: function (z) {
var A = this, B = e(), C = this.estado(); if (!B || !a.UI) return false;
var D = B.estilosLinha(C), E = B.padroesLinha(C);
var F = D.filter(function (N) { return N.id === z; })[0] || D[0];
var G = function (N) { return String(B.PENAS_RA[N]).replace(".", ",") + " mm"; };
var H = Object.keys(B.PENAS_RA).map(Number).sort(function (N, O) { return B.PENAS_RA[N] - B.PENAS_RA[O] || N - O; });
var I = F.ra ? " disabled" : "";
var J = '<p class="fraco">Os 9 estilos da RA são fixos (só leitura); os do projeto ficam salvos no projeto e valem para as linhas de detalhe e as bordas de região. Excluir um estilo em uso pede o estilo que fica no lugar.</p>' +
'<table class="tbl" id="a7-est-tab" style="margin-bottom:10px"><thead><tr><th>Nome</th><th>Espessura</th><th>Padrão</th><th>Origem</th></tr></thead><tbody>' +
D.map(function (N) {
return '<tr data-a7-est="' + j(N.id) + '" style="cursor:pointer' + (N.id === F.id ? ";background:rgba(26,108,181,.14)" : "") + '"><td>' + j(N.nome) + "</td><td>" + G(N.pena) + " (pena " + N.pena + ")</td><td>" + A._amostraLinha(N.traco, N.pena, N.cor, N.invisivel) + "</td><td>" + (N.ra ? "RA" : "Projeto") + "</td></tr>";
}).join("") + "</tbody></table>" +
'<table class="tbl"><tbody>' +
'<tr><td>Nome</td><td><input data-a7e="nome" type="text" value="' + j(F.nome) + '"' + I + "></td></tr>" +
'<tr><td>Espessura (pena)</td><td><select data-a7e="pena"' + I + ">" + H.map(function (N) { return '<option value="' + N + '"' + (N === F.pena ? " selected" : "") + ">" + G(N) + " — pena " + N + "</option>"; }).join("") + "</select></td></tr>" +
'<tr><td>Cor</td><td><input data-a7e="cor" type="color" value="' + j(/^#[0-9a-f]{6}$/i.test(F.cor) ? F.cor : "#111111") + '"' + I + '> <label><input data-a7e="semcor" type="checkbox"' + (F.cor ? "" : " checked") + I + "> a tinta do desenho</label></td></tr>" +
'<tr><td>Padrão de linha</td><td><select data-a7e="padrao"' + I + ">" + E.map(function (N) { return '<option value="' + j(N.id) + '"' + ((F.padrao || A._padraoDeTraco(F.traco, C)) === N.id ? " selected" : "") + ">" + j(N.nome) + (N.ra ? "" : " (projeto)") + "</option>"; }).join("") + "</select></td></tr>" +
"</tbody></table>" + (F.ra ? '<p class="fraco">Estilo da RA: só leitura. Use Duplicar para criar um igual e editar.</p>' : "");
function K(N) { a.UI.fecharModal(); A.dialogoEstilosLinha(N); }
function L() {
var N = { id: F.id };
Array.prototype.forEach.call(document.querySelectorAll("[data-a7e]"), function (O) { N[O.getAttribute("data-a7e")] = O.type === "checkbox" ? O.checked : O.value; });
N.pena = +N.pena; N.cor = N.semcor ? "" : N.cor; return N;
}
var M = [
{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Novo", classe: "ghost", onClick: function () {
var N = A._nomeUnico("Novo estilo", function (P) { return !B.nomeEstiloLivre(C, P); }), O = B.opEstilo(C, { nome: N, pena: 2, cor: "", padrao: "continua" });
if (!O.ok) { i(O.motivo, "aviso"); return; }
A._op(O.op); K(O.id);
} },
{ texto: "Duplicar", classe: "ghost", onClick: function () {
var N = F.nome.replace(/[<>]/g, ""), O = A._nomeUnico(N + " (cópia)", function (Q) { return !B.nomeEstiloLivre(C, Q); });
var P = B.opEstilo(C, { nome: O, pena: F.pena, cor: F.cor || "", padrao: F.padrao || A._padraoDeTraco(F.traco, C) });
if (!P.ok) { i(P.motivo, "aviso"); return; }
A._op(P.op); K(P.id);
} }
];
if (!F.ra) {
M.push({ texto: "Renomear", classe: "ghost", onClick: function () {
a.UI.fecharModal();
A._pedirNome("Renomear o estilo de linha", F.nome, function (N) {
var O = B.opEstilo(C, { id: F.id, nome: N, pena: F.pena, cor: F.cor, padrao: F.padrao });
if (!O.ok) { i(O.motivo, "aviso"); A.dialogoEstilosLinha(F.id); return; }
A._op(O.op); A.dialogoEstilosLinha(F.id);
}, function () { A.dialogoEstilosLinha(F.id); });
} });
M.push({ texto: "Excluir", classe: "ghost", onClick: function () {
var N = B.opsEstiloRemover(C, F.id, null);
if (!N.ok && N.emUso) {
a.UI.fecharModal();
A._pedirSubstituto("Excluir o estilo em uso", "O estilo \"" + F.nome + "\" está em uso em " + N.emUso + " linha(s)/região(ões). Qual estilo fica no lugar?",
B.estilosLinha(C).filter(function (O) { return O.id !== F.id && !O.invisivel; }).map(function (O) { return { id: O.id, rotulo: O.nome }; }),
function (O) {
var P = B.opsEstiloRemover(A.estado(), F.id, O);
if (!P.ok) { i(P.motivo, "aviso"); A.dialogoEstilosLinha(F.id); return; }
A._opLote(P.ops, "Excluir o estilo de linha"); h("Estilo excluído; as " + P.emUso + " linha(s) passaram para o substituto (Ctrl+Z volta tudo)."); A.dialogoEstilosLinha();
}, function () { A.dialogoEstilosLinha(F.id); });
return;
}
if (!N.ok) { i(N.motivo, "aviso"); return; }
A._opLote(N.ops, "Excluir o estilo de linha"); K();
} });
M.push({ texto: "Gravar alterações", classe: "primary", onClick: function () {
var N = L(), O = B.opEstilo(C, { id: F.id, nome: N.nome, pena: N.pena, cor: N.cor, padrao: N.padrao });
if (!O.ok) { i(O.motivo, "aviso"); return; }
A._op(O.op); h("Estilo \"" + N.nome + "\" gravado (Ctrl+Z desfaz)."); K(F.id);
} });
}
a.UI.modal("Estilos de linha", J, M);
Array.prototype.forEach.call(document.querySelectorAll("[data-a7-est]"), function (N) {
N.onclick = function () { K(N.getAttribute("data-a7-est")); };
});
return true;
},
dialogoPadroesLinha: function (z) {
var A = this, B = e(), C = this.estado(); if (!B || !a.UI) return false;
var D = B.padroesLinha(C), E = D.filter(function (Q) { return Q.id === z; })[0] || D[0];
var F = function (Q) { return String(Q).replace(".", ","); };
var G = B.sequenciaDe(E.mm.length ? E.mm : [4, 2]), H = E.ra ? " disabled" : "";
function I(Q, R) {
var S = R % 2 === 0;
return '<tr data-a7-seq="' + R + '"><td>' + (R + 1) + "</td><td>" + (S ? '<select data-a7s="k"' + H + '><option value="traco"' + (Q.k === "traco" ? " selected" : "") + '>Traço</option><option value="ponto"' + (Q.k === "ponto" ? " selected" : "") + ">Ponto</option></select>" : 'Espaço<input data-a7s="k" type="hidden" value="espaco">') +
'</td><td><input data-a7s="v" type="text" style="width:5em" value="' + j(F(Q.v)) + '"' + (Q.k === "ponto" ? " disabled" : H) + "> mm</td></tr>";
}
var J = '<p class="fraco">Cada padrão é uma sequência de traço (ou ponto) e espaço, em mm de PAPEL (a folha e o PDF levam o mesmo tracejado, na escala da vista). Os da RA são fixos; crie o seu aqui.</p>' +
'<table class="tbl" id="a7-pad-tab" style="margin-bottom:10px"><thead><tr><th>Nome</th><th>Sequência (mm)</th><th>Amostra</th><th>Origem</th></tr></thead><tbody>' +
D.map(function (Q) {
return '<tr data-a7-pad="' + j(Q.id) + '" style="cursor:pointer' + (Q.id === E.id ? ";background:rgba(26,108,181,.14)" : "") + '"><td>' + j(Q.nome) + "</td><td>" + (Q.mm.length ? Q.mm.map(F).join(" · ") : "contínua") + "</td><td>" + A._amostraLinha(Q.mm, 3, "#111", false) + "</td><td>" + (Q.ra ? "RA" : "Projeto") + "</td></tr>";
}).join("") + "</tbody></table>" +
'<table class="tbl"><tbody><tr><td>Nome</td><td><input data-a7p="nome" type="text" value="' + j(E.nome) + '"' + H + "></td></tr></tbody></table>" +
'<table class="tbl" id="a7-seq-tab"><thead><tr><th>#</th><th>Parte</th><th>Comprimento</th></tr></thead><tbody>' + G.map(I).join("") + "</tbody></table>" +
(E.ra ? '<p class="fraco">Padrão da RA: só leitura. Use Duplicar para criar um igual e editar.</p>' : '<p><button class="btn sm ghost" id="a7-seq-mais">+ Traço e espaço</button> <button class="btn sm ghost" id="a7-seq-menos">− Último par</button></p>');
function K(Q) { a.UI.fecharModal(); A.dialogoPadroesLinha(Q); }
function L() {
var Q = [];
Array.prototype.forEach.call(document.querySelectorAll("#a7-seq-tab tbody tr"), function (R) {
var S = R.querySelector('[data-a7s="k"]'), T = R.querySelector('[data-a7s="v"]');
Q.push({ k: S ? S.value : "", v: T ? T.value : "" });
});
return Q;
}
var M = [
{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Novo", classe: "ghost", onClick: function () {
var Q = A._nomeUnico("Novo padrão", function (S) { return !B.nomePadraoLivre(C, S); });
var R = B.opPadrao(C, { nome: Q, mm: [4, 2] }); if (!R.ok) { i(R.motivo, "aviso"); return; }
A._op(R.op); K(R.id);
} },
{ texto: "Duplicar", classe: "ghost", onClick: function () {
var Q = A._nomeUnico(E.nome + " (cópia)", function (S) { return !B.nomePadraoLivre(C, S); });
var R = B.opPadrao(C, { nome: Q, mm: E.mm.length ? E.mm.slice() : [4, 2] }); if (!R.ok) { i(R.motivo, "aviso"); return; }
A._op(R.op); K(R.id);
} }
];
if (!E.ra) {
M.push({ texto: "Renomear", classe: "ghost", onClick: function () {
a.UI.fecharModal();
A._pedirNome("Renomear o padrão de linha", E.nome, function (Q) {
var R = B.opPadrao(C, { id: E.id, nome: Q, mm: E.mm });
if (!R.ok) { i(R.motivo, "aviso"); A.dialogoPadroesLinha(E.id); return; }
A._op(R.op); A.dialogoPadroesLinha(E.id);
}, function () { A.dialogoPadroesLinha(E.id); });
} });
M.push({ texto: "Excluir", classe: "ghost", onClick: function () {
var Q = B.opPadraoRemover(C, E.id); if (!Q.ok) { i(Q.motivo, "aviso"); return; }
A._op(Q.op); K();
} });
M.push({ texto: "Gravar padrão", classe: "primary", onClick: function () {
var Q = document.querySelector('[data-a7p="nome"]'), R = B.opPadrao(C, { id: E.id, nome: Q ? Q.value : E.nome, sequencia: L() });
if (!R.ok) { i(R.motivo, "aviso"); return; }
A._op(R.op); h("Padrão gravado (Ctrl+Z desfaz). As linhas que usam o padrão já saem com ele."); K(E.id);
} });
}
a.UI.modal("Padrões de linha", J, M);
Array.prototype.forEach.call(document.querySelectorAll("[data-a7-pad]"), function (Q) { Q.onclick = function () { K(Q.getAttribute("data-a7-pad")); }; });
var N = document.getElementById("a7-seq-mais"), O = document.getElementById("a7-seq-menos"), P = document.querySelector("#a7-seq-tab tbody");
if (N && P) N.onclick = function () { var Q = P.querySelectorAll("tr").length; P.insertAdjacentHTML("beforeend", I({ k: "traco", v: 4 }, Q) + I({ k: "espaco", v: 1.5 }, Q + 1)); };
if (O && P) O.onclick = function () { var Q = P.querySelectorAll("tr"); if (Q.length > 2) { P.removeChild(Q[Q.length - 1]); P.removeChild(Q[Q.length - 2]); } };
if (P) P.onchange = function (Q) { var R = Q.target; if (R && R.getAttribute && R.getAttribute("data-a7s") === "k") { var S = R.closest("tr").querySelector('[data-a7s="v"]'); if (S) { S.disabled = R.value === "ponto"; if (R.value === "ponto") S.value = "0,2"; } } };
return true;
},
dialogoTipos: function () {
var z = this, A = e(), B = this.estado(); if (!A || !a.UI) return false;
var C = A.tiposCota(B).map(function (F) { return { cat: "cota", t: F }; }).concat(A.tiposTexto(B).map(function (F) { return { cat: "texto", t: F }; }));
var D = '<p class="fraco">Os tipos da RA são fixos (só leitura): "Duplicar para editar" cria um tipo do projeto igual ao da RA. Nos do projeto: editar, duplicar, renomear e excluir (excluir um tipo em uso pede o tipo que fica no lugar).</p>' +
'<table class="tbl"><thead><tr><th>Categoria</th><th>Tipo</th><th>Texto</th><th>Origem</th><th></th></tr></thead><tbody>' + C.map(function (F, G) {
var H = F.t.ra ? '<button class="btn sm" data-a7-tipo-ac="dup" data-i="' + G + '">Duplicar para editar</button>' :
'<button class="btn sm" data-a7-tipo-ac="edit" data-i="' + G + '">Editar…</button> <button class="btn sm ghost" data-a7-tipo-ac="dup" data-i="' + G + '">Duplicar</button> ' +
'<button class="btn sm ghost" data-a7-tipo-ac="ren" data-i="' + G + '">Renomear</button> <button class="btn sm ghost" data-a7-tipo-ac="exc" data-i="' + G + '">Excluir</button>';
return "<tr><td>" + (F.cat === "cota" ? "Cota (" + j(F.t.estilo) + ")" : "Texto") + "</td><td>" + j(F.t.nome) + "</td><td>" + j(String(F.t.texto).replace(".", ",")) + " mm</td><td>" + (F.t.ra ? "RA" : "Projeto") + "</td><td>" + H + "</td></tr>";
}).join("") + "</tbody></table>";
a.UI.modal("Tipos de cota e de texto", D, [{ texto: "Fechar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } }]);
function E() { a.UI.fecharModal(); z.dialogoTipos(); }
Array.prototype.forEach.call(document.querySelectorAll("[data-a7-tipo-ac]"), function (F) {
F.onclick = function () {
var G = C[+F.getAttribute("data-i")], H = F.getAttribute("data-a7-tipo-ac"), I = G.cat, J = G.t, K = z.estado();
if (H === "edit") { a.UI.fecharModal(); z.editarTipo(I, J.id, null); return; }
if (H === "dup") {
var L = A.opTipoDuplicar(K, I, J.id, null);
if (!L.ok) { i(L.motivo, "aviso"); return; }
z._op(L.op);
if (J.ra) { a.UI.fecharModal(); z.editarTipo(I, L.id, null); } else E();
return;
}
if (H === "ren") {
a.UI.fecharModal();
z._pedirNome("Renomear o tipo", J.nome, function (O) {
var P = A.opTipoRenomear(z.estado(), I, J.id, O);
if (!P.ok) i(P.motivo, "aviso"); else z._op(P.op);
z.dialogoTipos();
}, function () { z.dialogoTipos(); });
return;
}
if (H === "exc") {
var M = A.opsTipoExcluir(K, I, J.id, null);
if (!M.ok && M.emUso) {
a.UI.fecharModal();
var N = (I === "cota" ? A.tiposCota(K) : A.tiposTexto(K)).filter(function (O) { return O.id !== J.id && (I !== "cota" || O.estilo === J.estilo); });
z._pedirSubstituto("Excluir o tipo em uso", "O tipo \"" + J.nome + "\" está em uso em " + M.emUso + " anotação(ões). Qual tipo fica no lugar?", N.map(function (O) { return { id: O.id, rotulo: O.nome + (O.ra ? " (RA)" : "") }; }),
function (O) {
var P = A.opsTipoExcluir(z.estado(), I, J.id, O);
if (!P.ok) i(P.motivo, "aviso"); else { z._opLote(P.ops, "Excluir o tipo"); h("Tipo excluído; as " + M.emUso + " anotação(ões) passaram para o substituto (Ctrl+Z volta tudo)."); }
z.dialogoTipos();
}, function () { z.dialogoTipos(); });
return;
}
if (!M.ok) { i(M.motivo, "aviso"); return; }
z._opLote(M.ops, "Excluir o tipo"); E();
}
};
});
return true;
},
dialogoRevisoes: function () {
var z = this, A = e(), B = this.estado(); if (!A || !a.UI) return false;
var C = A.revisoes(B);
function D(F, G) {
return '<tr data-a7-rv="' + j(F.id) + '"' + (G ? ' data-nova="1"' : "") + '><td><input type="text" data-c="numero" value="' + j(F.numero) + '" style="width:5em"></td><td><input type="text" data-c="data" value="' + j(F.data) + '" style="width:7em"></td>' +
'<td><input type="text" data-c="descricao" value="' + j(F.descricao) + '"></td><td><input type="text" data-c="emitidoPor" value="' + j(F.emitidoPor) + '"></td><td>' + (F.nuvens || 0) + "</td>" +
'<td>' + (G || F.nuvens ? "" : '<button class="btn sm ghost" data-a7-rv-apagar="' + j(F.id) + '">Apagar</button>') + "</td></tr>";
}
var E = '<p class="fraco">A revisão vai para o carimbo das pranchas; a nuvem de revisão marca o que mudou. Revisão com nuvem não se apaga (o histórico da prancha não pode perder o que mudou).</p>' +
'<table class="tbl"><thead><tr><th>Número</th><th>Data</th><th>Descrição</th><th>Emitido por</th><th>Nuvens</th><th></th></tr></thead><tbody id="a7-rv-corpo">' + C.map(function (F) { return D(F, false); }).join("") + "</tbody></table>";
a.UI.modal("Revisões do projeto", E, [
{ texto: "Nova revisão", classe: "ghost", onClick: function () {
var F = document.getElementById("a7-rv-corpo"); if (!F) return;
var G = F.querySelectorAll("tr").length, H = A.proximoNumero(B);
if (G > C.length) { var I = parseInt(H.replace(/\D+/g, ""), 10) + (G - C.length); H = "R" + (I < 10 ? "0" : "") + I; }
F.insertAdjacentHTML("beforeend", D({ id: "rv" + Date.now().toString(36) + G, numero: H, data: l(), descricao: "", emitidoPor: z._usuario(), nuvens: 0 }, true));
} },
{ texto: "Cancelar", classe: "ghost", onClick: function () { a.UI.fecharModal(); } },
{ texto: "Gravar", classe: "primary", onClick: function () {
var F = [];
Array.prototype.forEach.call(document.querySelectorAll("[data-a7-rv]"), function (G) {
var H = { id: G.getAttribute("data-a7-rv") }, I = C.filter(function (K) { return K.id === H.id; })[0];
Array.prototype.forEach.call(G.querySelectorAll("[data-c]"), function (K) { H[K.getAttribute("data-c")] = K.value.trim(); });
if (I && ["numero", "data", "descricao", "emitidoPor"].every(function (K) { return String(I[K] || "") === String(H[K] || ""); })) return;
var J = A.opRevisao(H); if (J.ok) F.push(J.op);
});
a.UI.fecharModal();
F.forEach(function (G) { z._op(G); });
if (F.length) h(F.length + " revisão(ões) gravada(s).");
} }
]);
Array.prototype.forEach.call(document.querySelectorAll("[data-a7-rv-apagar]"), function (F) {
F.onclick = function () { var G = F.getAttribute("data-a7-rv-apagar"); if (z._op({ op: "apagar", id: G })) { var H = F.closest("tr"); if (H) H.parentNode.removeChild(H); } };
});
return true;
}
};
var p = o.aposRebuild;
o.aposRebuild = function (z) { this._snapAnt = this._snap; return p.call(this, z); };
function q(z, A, B) {
var C = a.BimBarraOpcoes; if (!z || !A || !C || !C.travar) return A;
var D = C.travar({ x: z.x, z: z.y }, { x: A.x, z: A.y }, { shift: !!(B && B.shiftKey) });
return D && D.travado ? { x: D.p.x, y: D.p.z } : A;
}
var r = { st: null, id: null, geo: null };
function s(z, A, B, C) {
var D = a.BimPrecisao, E = a.BimBarraOpcoes;
if (!D || !D.geoDeLinhas || !E || !E.snapLigado || !E.snapLigado(null)) return null;
var F = z.estado();
if (r.st !== F || r.id !== A) {
var G = ((F && F.anot2d && F.anot2d.itens) || []).filter(function (J) { return J && J.vista === A && (J.tipo === "linha" || J.tipo === "regiao"); });
r = { st: F, id: A, geo: D.geoDeLinhas(G.map(function (J) {
return J.arco ? { id: J.id, circ: { c: { x: +J.arco.cx, z: +J.arco.cy }, r: +J.arco.r, a0: J.arco.a0, a1: J.arco.a1 } }
: { id: J.id, pts: (J.pts || []).map(function (K) { return { x: +K.x, z: +K.y }; }), fechado: J.tipo === "regiao" };
})) };
}
var H = {}; D.TIPOS.forEach(function (J) { H[J] = E.snapLigado(J); });
var I = [90]; try { I = E.precisao().inc; } catch (J) {}
return D.snap({ x: B[0], z: B[1] }, r.geo, { tol: z._tol(A, 12), tipos: H, ref: C ? { x: C.x, z: C.y } : null, grade: 0, incs: I });
}
function t(z, A, B, C) {
var D = z._f; if (!D || !D.def || !C || (D.vista && D.vista !== A)) return C;
var E = D.def, F = z.opcoes ? z.opcoes() : {};
if (E.k === "linha" || E.k === "regiao" || E.k === "nuvem") {
var G = D.pts && D.pts.length && D.vista === A ? D.pts[D.pts.length - 1] : null, H = null;
try { H = s(z, A, C, G); } catch (Q) { H = null; }
z._snap2d = H ? { p: { x: H.p.x, y: H.p.z }, tipo: H.tipo } : null;
var I = H ? { x: H.p.x, y: H.p.z } : { x: C[0], y: C[1] }, J = a.BimPrecisao;
var K = !!(H && J && (J.CLASSE[H.sub || H.tipo] <= 1 || H.tipo === "paralelo" || H.tipo === "rastreamento"));
if (G && !K && !(E.k === "linha" && /^(circulo|arco)$/.test(F.forma || ""))) I = q(G, I, B);
return [I.x, I.y];
}
if (E.k === "cota" && (E.cota === "linear" || E.cota === "coordenada") && D.refs && D.refs.length === 1) {
var L = e(), M = z.estado(), N = /^d2c-/.test(A);
if (!L || z._acharCota(M, C, z._tol(A), A, N, null)) return C;
var O = L.resolverRef(L.indice(M), D.refs[0], { corte: N, vista: A }); if (!O || !O.ok) return C;
var P = q({ x: O.p[0], y: O.p[1] }, { x: C[0], y: C[1] }, B); return [P.x, P.y];
}
return C;
}
var u = o.clique2d;
o.clique2d = function (z, A, B) { try { if (this.ativo()) B = t(this, z, A, B); } catch (C) {} return u.call(this, z, A, B); };
var v = o.mover2d;
o.mover2d = function (z, A, B) {
try { B = t(this, z, A, B); } catch (D) {}
var C = v.call(this, z, A, B);
try { x(this, z); } catch (D) {}
return C;
};
var w = o._limparPrevia;
o._limparPrevia = function () {
var z = w.apply(this, arguments);
try { Array.prototype.forEach.call(document.querySelectorAll(".a7-snap2d"), function (A) { A.parentNode.removeChild(A); }); } catch (A) {}
this._snap2d = null;
return z;
};
function x(z, A) {
var B = a.Bim2D, C = B && B._cache ? B._cache[A] : null, D = z._f; if (!C || !C.svg) return;
var E = "http://www.w3.org/2000/svg", F = C.svg.querySelector(".a7-snap2d"), G = z._snap2d, H = a.BimPrecisao;
if (!D || !D.def || D.def.k === "cota" || !G || !G.tipo || G.tipo === "grade") { if (F) F.parentNode.removeChild(F); return; }
if (!F) { F = document.createElementNS(E, "g"); F.setAttribute("class", "a7-snap2d"); F.setAttribute("pointer-events", "none"); C.svg.appendChild(F); }
var I = z._tol(A, 1), J = 14 * I;
F.setAttribute("data-tipo", G.tipo);
F.setAttribute("transform", "translate(" + (G.p.x - J / 2) + " " + (G.p.y - J / 2) + ") scale(" + (J / 16) + ")");
var K = H && H.GLIFO && H.GLIFO[G.tipo] ? H.GLIFO[G.tipo] : '<circle cx="8" cy="8" r="5.5"/>';
F.innerHTML = '<g fill="none" stroke="var(--d2-sel, #1f6fb2)" stroke-width="2">' + K + "</g>" +
'<text x="19" y="5" font-size="11" fill="var(--d2-sel, #1f6fb2)" stroke="none">' + String((H && H.ROTULO && H.ROTULO[G.tipo]) || G.tipo).replace(/[<&]/g, "") + "</text>";
}
var y = o._acharCota;
o._acharCota = function () { var z = a.BimBarraOpcoes; if (z && z.snapLigado && !z.snapLigado(null)) return null; return y.apply(this, arguments); };
a.BimAnot2DUI = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
